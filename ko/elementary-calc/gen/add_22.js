// ---- add_22
if(!CALLS['add_22']){CALLS['add_22']=1;
const gen=(function(){var window=Object.create(self),document=undefined;
return (function(globalThis,self){
var window = globalThis, self = globalThis;

/* === pt_runtime_2-2.js === */
/* Unified Picture_Tool Runtime for 초2 2학기 (IMG_0235 ~ IMG_0310) */
(function (root) {
  "use strict";

  function loadCore(fn) {
    const mod = { exports: {} };
    const fakeRoot = {};
    fn(mod, mod.exports, fakeRoot);
    return (mod.exports && Object.keys(mod.exports).length) ? mod.exports : (fakeRoot.PT || fakeRoot.PictureTool || fakeRoot);
  }

  const PT_B4 = loadCore(function(module, exports, globalThis) {
/* Picture_Tool Core Library for Elementary Grade 2 Math (Batch 4: IMG_0187~IMG_0248) */
(function (root, hostModule) {
  'use strict';

  const FONT_SANS = "'Noto Sans CJK KR', 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif";
  const FONT_SERIF = "'Noto Serif CJK KR', 'Batang', serif";

  function fmt(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) return '0';
    const r = Math.round(n * 100) / 100;
    return Object.is(r, -0) ? '0' : String(r);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function text(x, y, content, opts) {
    const o = opts || {};
    const fs = o.size || 14;
    const fill = o.fill || '#1e293b';
    const anchor = o.anchor || 'middle';
    const weight = o.weight || 'normal';
    const family = o.family || FONT_SANS;
    const baseline = o.baseline || 'central';
    return `<text x="${fmt(x)}" y="${fmt(y)}" font-family="${family}" font-size="${fmt(fs)}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="${baseline}">${esc(content)}</text>`;
  }

  // WeasyPrint-safe halo text: dual-layer <text> (white stroke underneath + colored fill on top, NO paint-order)
  function haloText(x, y, content, opts) {
    const o = opts || {};
    const fs = o.size || 14;
    const fill = o.fill || '#1e293b';
    const stroke = o.haloColor || '#ffffff';
    const sw = o.haloWidth || 3.6;
    const anchor = o.anchor || 'middle';
    const weight = o.weight || 'bold';
    const family = o.family || FONT_SANS;
    const baseline = o.baseline || 'central';
    const c = esc(content);
    return (
      `<text x="${fmt(x)}" y="${fmt(y)}" font-family="${family}" font-size="${fmt(fs)}" font-weight="${weight}" fill="${stroke}" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linejoin="round" text-anchor="${anchor}" dominant-baseline="${baseline}">${c}</text>` +
      `<text x="${fmt(x)}" y="${fmt(y)}" font-family="${family}" font-size="${fmt(fs)}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="${baseline}">${c}</text>`
    );
  }

  function svgWrap(w, h, body, opts) {
    const o = opts || {};
    const bg = o.bg || '#ffffff';
    const bgRect = o.transparent ? '' : `<rect x="0" y="0" width="${fmt(w)}" height="${fmt(h)}" fill="${bg}" />`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(w)} ${fmt(h)}" width="${fmt(w)}" height="${fmt(h)}">${bgRect}${body}</svg>`;
  }

  function starPoints(cx, cy, rOuter, rInner, pts) {
    const n = pts || 5;
    const arr = [];
    for (let i = 0; i < n * 2; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / n;
      const r = i % 2 === 0 ? rOuter : rInner;
      arr.push(`${fmt(cx + r * Math.cos(a))},${fmt(cy + r * Math.sin(a))}`);
    }
    return arr.join(' ');
  }

  function polyPoints(cx, cy, r, sides, rotDeg) {
    const rot = ((rotDeg == null ? -90 : rotDeg) * Math.PI) / 180;
    const arr = [];
    for (let i = 0; i < sides; i++) {
      const a = rot + (i * 2 * Math.PI) / sides;
      arr.push(`${fmt(cx + r * Math.cos(a))},${fmt(cy + r * Math.sin(a))}`);
    }
    return arr.join(' ');
  }

  // Geometric animal silhouette badge (copyright-safe B_기하단순화 for IMG_0187, IMG_0188)
  function drawAnimalIcon(kind, cx, cy, sz, opts) {
    const o = opts || {};
    const c1 = o.color || '#f8fafc';
    const c2 = o.accent || '#cbd5e1';
    const st = '#1e293b';
    const sw = 2;
    const s = sz / 100;
    let g = '';
    if (kind === 'dog') {
      // Clean geometric 4-legged dog silhouette
      g += `<rect x="${fmt(cx - 28 * s)}" y="${fmt(cy - 6 * s)}" width="${fmt(46 * s)}" height="${fmt(24 * s)}" rx="${fmt(10 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      // 4 legs
      g += `<rect x="${fmt(cx - 23 * s)}" y="${fmt(cy + 14 * s)}" width="${fmt(8 * s)}" height="${fmt(22 * s)}" rx="${fmt(3 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<rect x="${fmt(cx - 11 * s)}" y="${fmt(cy + 14 * s)}" width="${fmt(8 * s)}" height="${fmt(22 * s)}" rx="${fmt(3 * s)}" fill="${c2}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<rect x="${fmt(cx + 3 * s)}" y="${fmt(cy + 14 * s)}" width="${fmt(8 * s)}" height="${fmt(22 * s)}" rx="${fmt(3 * s)}" fill="${c2}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<rect x="${fmt(cx + 12 * s)}" y="${fmt(cy + 14 * s)}" width="${fmt(8 * s)}" height="${fmt(22 * s)}" rx="${fmt(3 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      // tail
      g += `<path d="M ${fmt(cx - 28 * s)} ${fmt(cy)} Q ${fmt(cx - 42 * s)} ${fmt(cy - 14 * s)} ${fmt(cx - 34 * s)} ${fmt(cy - 22 * s)}" fill="none" stroke="${st}" stroke-width="${fmt(5 * s)}" stroke-linecap="round" />`;
      // head & snout
      g += `<circle cx="${fmt(cx + 22 * s)}" cy="${fmt(cy - 18 * s)}" r="${fmt(14 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<rect x="${fmt(cx + 28 * s)}" y="${fmt(cy - 20 * s)}" width="${fmt(12 * s)}" height="${fmt(9 * s)}" rx="${fmt(4 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      // ear & eye & nose
      g += `<ellipse cx="${fmt(cx + 15 * s)}" cy="${fmt(cy - 14 * s)}" rx="${fmt(5 * s)}" ry="${fmt(10 * s)}" fill="${c2}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<circle cx="${fmt(cx + 27 * s)}" cy="${fmt(cy - 21 * s)}" r="${fmt(2.2 * s)}" fill="${st}" />`;
      g += `<circle cx="${fmt(cx + 39 * s)}" cy="${fmt(cy - 17 * s)}" r="${fmt(2.5 * s)}" fill="${st}" />`;
    } else if (kind === 'cat') {
      g += `<rect x="${fmt(cx - 25 * s)}" y="${fmt(cy - 4 * s)}" width="${fmt(42 * s)}" height="${fmt(22 * s)}" rx="${fmt(10 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<rect x="${fmt(cx - 20 * s)}" y="${fmt(cy + 14 * s)}" width="${fmt(7 * s)}" height="${fmt(20 * s)}" rx="${fmt(3 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<rect x="${fmt(cx - 9 * s)}" y="${fmt(cy + 14 * s)}" width="${fmt(7 * s)}" height="${fmt(20 * s)}" rx="${fmt(3 * s)}" fill="${c2}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<rect x="${fmt(cx + 4 * s)}" y="${fmt(cy + 14 * s)}" width="${fmt(7 * s)}" height="${fmt(20 * s)}" rx="${fmt(3 * s)}" fill="${c2}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<rect x="${fmt(cx + 12 * s)}" y="${fmt(cy + 14 * s)}" width="${fmt(7 * s)}" height="${fmt(20 * s)}" rx="${fmt(3 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<path d="M ${fmt(cx - 25 * s)} ${fmt(cy + 2 * s)} Q ${fmt(cx - 42 * s)} ${fmt(cy - 18 * s)} ${fmt(cx - 28 * s)} ${fmt(cy - 28 * s)}" fill="none" stroke="${st}" stroke-width="${fmt(4.5 * s)}" stroke-linecap="round" />`;
      g += `<polygon points="${fmt(cx + 12 * s)},${fmt(cy - 26 * s)} ${fmt(cx + 15 * s)},${fmt(cy - 38 * s)} ${fmt(cx + 22 * s)},${fmt(cy - 28 * s)}" fill="${c2}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<polygon points="${fmt(cx + 24 * s)},${fmt(cy - 28 * s)} ${fmt(cx + 31 * s)},${fmt(cy - 38 * s)} ${fmt(cx + 33 * s)},${fmt(cy - 25 * s)}" fill="${c2}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<circle cx="${fmt(cx + 23 * s)}" cy="${fmt(cy - 18 * s)}" r="${fmt(13 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<circle cx="${fmt(cx + 27 * s)}" cy="${fmt(cy - 20 * s)}" r="${fmt(2.2 * s)}" fill="${st}" />`;
    } else if (kind === 'ostrich' || kind === 'bird') {
      // Clean geometric 2-legged ostrich/bird
      g += `<ellipse cx="${fmt(cx + 4 * s)}" cy="${fmt(cy + 2 * s)}" rx="${fmt(24 * s)}" ry="${fmt(16 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      // wing
      g += `<path d="M ${fmt(cx - 6 * s)} ${fmt(cy - 2 * s)} Q ${fmt(cx + 14 * s)} ${fmt(cy - 8 * s)} ${fmt(cx + 26 * s)} ${fmt(cy + 6 * s)} Q ${fmt(cx + 8 * s)} ${fmt(cy + 12 * s)} ${fmt(cx - 6 * s)} ${fmt(cy - 2 * s)} Z" fill="${c2}" stroke="${st}" stroke-width="1.6" />`;
      // 2 long legs
      g += `<line x1="${fmt(cx - 2 * s)}" y1="${fmt(cy + 16 * s)}" x2="${fmt(cx - 6 * s)}" y2="${fmt(cy + 40 * s)}" stroke="#d97706" stroke-width="${fmt(3.5 * s)}" stroke-linecap="round" />`;
      g += `<line x1="${fmt(cx + 10 * s)}" y1="${fmt(cy + 16 * s)}" x2="${fmt(cx + 14 * s)}" y2="${fmt(cy + 40 * s)}" stroke="#d97706" stroke-width="${fmt(3.5 * s)}" stroke-linecap="round" />`;
      g += `<line x1="${fmt(cx - 12 * s)}" y1="${fmt(cy + 40 * s)}" x2="${fmt(cx - 2 * s)}" y2="${fmt(cy + 40 * s)}" stroke="#d97706" stroke-width="${fmt(3 * s)}" stroke-linecap="round" />`;
      g += `<line x1="${fmt(cx + 8 * s)}" y1="${fmt(cy + 40 * s)}" x2="${fmt(cx + 19 * s)}" y2="${fmt(cy + 40 * s)}" stroke="#d97706" stroke-width="${fmt(3 * s)}" stroke-linecap="round" />`;
      // long neck & head
      g += `<line x1="${fmt(cx - 14 * s)}" y1="${fmt(cy - 4 * s)}" x2="${fmt(cx - 18 * s)}" y2="${fmt(cy - 34 * s)}" stroke="${c1}" stroke-width="${fmt(7 * s)}" stroke-linecap="round" />`;
      g += `<line x1="${fmt(cx - 14 * s)}" y1="${fmt(cy - 4 * s)}" x2="${fmt(cx - 18 * s)}" y2="${fmt(cy - 34 * s)}" stroke="${st}" stroke-width="1.5" />`;
      g += `<circle cx="${fmt(cx - 18 * s)}" cy="${fmt(cy - 35 * s)}" r="${fmt(8 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      // beak & eye
      g += `<polygon points="${fmt(cx - 25 * s)},${fmt(cy - 37 * s)} ${fmt(cx - 35 * s)},${fmt(cy - 34 * s)} ${fmt(cx - 25 * s)},${fmt(cy - 31 * s)}" fill="#f59e0b" stroke="${st}" stroke-width="1.4" />`;
      g += `<circle cx="${fmt(cx - 20 * s)}" cy="${fmt(cy - 36 * s)}" r="${fmt(1.8 * s)}" fill="${st}" />`;
    } else if (kind === 'duck') {
      g += `<ellipse cx="${fmt(cx + 4 * s)}" cy="${fmt(cy + 6 * s)}" rx="${fmt(22 * s)}" ry="${fmt(14 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<circle cx="${fmt(cx - 14 * s)}" cy="${fmt(cy - 14 * s)}" r="${fmt(11 * s)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      g += `<polygon points="${fmt(cx - 24 * s)},${fmt(cy - 16 * s)} ${fmt(cx - 35 * s)},${fmt(cy - 12 * s)} ${fmt(cx - 24 * s)},${fmt(cy - 9 * s)}" fill="#f59e0b" stroke="${st}" stroke-width="1.5" />`;
      g += `<line x1="${fmt(cx - 2 * s)}" y1="${fmt(cy + 19 * s)}" x2="${fmt(cx - 2 * s)}" y2="${fmt(cy + 36 * s)}" stroke="#d97706" stroke-width="${fmt(3.2 * s)}" />`;
      g += `<line x1="${fmt(cx + 10 * s)}" y1="${fmt(cy + 19 * s)}" x2="${fmt(cx + 10 * s)}" y2="${fmt(cy + 36 * s)}" stroke="#d97706" stroke-width="${fmt(3.2 * s)}" />`;
      g += `<circle cx="${fmt(cx - 17 * s)}" cy="${fmt(cy - 16 * s)}" r="${fmt(2 * s)}" fill="${st}" />`;
    }
    return g;
  }

  // Clean geometric pair of boots (short or tall, parameterized color) for IMG_0190~0195
  function drawBootPair(cx, cy, opts) {
    const o = opts || {};
    const tall = o.height === 'tall';
    const color = o.color || '#facc15';
    const sole = o.sole || '#334155';
    const cuff = o.cuff || '#1e293b';
    const shaftH = tall ? 78 : 34;
    const shaftW = 34;
    const footW = 24;
    const footH = 22;
    const totalH = shaftH + footH;
    const topY = cy - totalH / 2;
    const botY = topY + totalH;

    function oneBoot(bx, dir) {
      // dir = -1 (toe left), +1 (toe right)
      const xShaft = dir === -1 ? bx : bx - shaftW;
      let d = '';
      if (dir === -1) {
        // Left boot: toe points left
        d = `M ${fmt(xShaft)} ${fmt(topY)} L ${fmt(xShaft + shaftW)} ${fmt(topY)} ` +
            `L ${fmt(xShaft + shaftW)} ${fmt(botY - 6)} ` +
            `Q ${fmt(xShaft + shaftW)} ${fmt(botY)} ${fmt(xShaft + shaftW - 6)} ${fmt(botY)} ` +
            `L ${fmt(xShaft - footW + 8)} ${fmt(botY)} ` +
            `Q ${fmt(xShaft - footW)} ${fmt(botY)} ${fmt(xShaft - footW)} ${fmt(botY - 10)} ` +
            `Q ${fmt(xShaft - footW)} ${fmt(botY - footH)} ${fmt(xShaft)} ${fmt(botY - footH)} Z`;
      } else {
        // Right boot: toe points right
        d = `M ${fmt(xShaft)} ${fmt(topY)} L ${fmt(xShaft + shaftW)} ${fmt(topY)} ` +
            `L ${fmt(xShaft + shaftW)} ${fmt(botY - footH)} ` +
            `Q ${fmt(xShaft + shaftW + footW)} ${fmt(botY - footH)} ${fmt(xShaft + shaftW + footW)} ${fmt(botY - 10)} ` +
            `Q ${fmt(xShaft + shaftW + footW)} ${fmt(botY)} ${fmt(xShaft + shaftW + footW - 8)} ${fmt(botY)} ` +
            `L ${fmt(xShaft + 6)} ${fmt(botY)} ` +
            `Q ${fmt(xShaft)} ${fmt(botY)} ${fmt(xShaft)} ${fmt(botY - 6)} Z`;
      }
      const soleX = dir === -1 ? xShaft - footW + 2 : xShaft + 2;
      const soleW = shaftW + footW - 4;
      return (
        `<path d="${d}" fill="${color}" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />` +
        `<rect x="${fmt(soleX)}" y="${fmt(botY - 5)}" width="${fmt(soleW)}" height="6" rx="2.5" fill="${sole}" stroke="#1e293b" stroke-width="1.4" />` +
        `<ellipse cx="${fmt(xShaft + shaftW / 2)}" cy="${fmt(topY)}" rx="${fmt(shaftW / 2)}" ry="5" fill="${cuff}" stroke="#1e293b" stroke-width="1.8" />`
      );
    }

    return oneBoot(cx - 44, -1) + oneBoot(cx + 44, 1);
  }

  // Clean geometric produce/food icons (IMG_0196~0199)
  function drawFoodIcon(kind, cx, cy, sz, opts) {
    const o = opts || {};
    const st = '#1e293b';
    const s = sz / 100;
    if (kind === 'cucumber') {
      const c = o.color || '#22c55e';
      return (
        `<rect x="${fmt(cx - 12 * s)}" y="${fmt(cy - 44 * s)}" width="${fmt(24 * s)}" height="${fmt(88 * s)}" rx="${fmt(12 * s)}" fill="${c}" stroke="${st}" stroke-width="2" />` +
        `<line x1="${fmt(cx - 4 * s)}" y1="${fmt(cy - 34 * s)}" x2="${fmt(cx - 4 * s)}" y2="${fmt(cy + 34 * s)}" stroke="#15803d" stroke-width="1.6" stroke-dasharray="6,6" />` +
        `<line x1="${fmt(cx + 4 * s)}" y1="${fmt(cy - 30 * s)}" x2="${fmt(cx + 4 * s)}" y2="${fmt(cy + 30 * s)}" stroke="#15803d" stroke-width="1.6" stroke-dasharray="5,7" />` +
        `<path d="M ${fmt(cx)} ${fmt(cy - 44 * s)} Q ${fmt(cx + 4 * s)} ${fmt(cy - 52 * s)} ${fmt(cx + 10 * s)} ${fmt(cy - 50 * s)}" fill="none" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />`
      );
    }
    if (kind === 'carrot') {
      const c = o.color || '#f97316';
      return (
        `<polygon points="${fmt(cx - 16 * s)},${fmt(cy - 32 * s)} ${fmt(cx + 16 * s)},${fmt(cy - 32 * s)} ${fmt(cx)},${fmt(cy + 42 * s)}" fill="${c}" stroke="${st}" stroke-width="2" stroke-linejoin="round" />` +
        `<line x1="${fmt(cx - 8 * s)}" y1="${fmt(cy - 14 * s)}" x2="${fmt(cx + 4 * s)}" y2="${fmt(cy - 14 * s)}" stroke="#c2410c" stroke-width="1.8" />` +
        `<line x1="${fmt(cx - 4 * s)}" y1="${fmt(cy + 4 * s)}" x2="${fmt(cx + 6 * s)}" y2="${fmt(cy + 4 * s)}" stroke="#c2410c" stroke-width="1.8" />` +
        `<path d="M ${fmt(cx)} ${fmt(cy - 32 * s)} L ${fmt(cx - 10 * s)} ${fmt(cy - 48 * s)} M ${fmt(cx)} ${fmt(cy - 32 * s)} L ${fmt(cx)} ${fmt(cy - 50 * s)} M ${fmt(cx)} ${fmt(cy - 32 * s)} L ${fmt(cx + 10 * s)} ${fmt(cy - 48 * s)}" stroke="#16a34a" stroke-width="2.8" stroke-linecap="round" />`
      );
    }
    if (kind === 'corn') {
      const c = o.color || '#facc15';
      let g = `<ellipse cx="${fmt(cx)}" cy="${fmt(cy - 4 * s)}" rx="${fmt(16 * s)}" ry="${fmt(36 * s)}" fill="${c}" stroke="${st}" stroke-width="2" />`;
      for (let ry = -24; ry <= 16; ry += 10) {
        g += `<line x1="${fmt(cx - 12 * s)}" y1="${fmt(cy + ry * s)}" x2="${fmt(cx + 12 * s)}" y2="${fmt(cy + ry * s)}" stroke="#ca8a04" stroke-width="1.2" />`;
      }
      g += `<line x1="${fmt(cx - 5 * s)}" y1="${fmt(cy - 34 * s)}" x2="${fmt(cx - 5 * s)}" y2="${fmt(cy + 26 * s)}" stroke="#ca8a04" stroke-width="1.2" />`;
      g += `<line x1="${fmt(cx + 5 * s)}" y1="${fmt(cy - 34 * s)}" x2="${fmt(cx + 5 * s)}" y2="${fmt(cy + 26 * s)}" stroke="#ca8a04" stroke-width="1.2" />`;
      // husks
      g += `<path d="M ${fmt(cx - 4 * s)} ${fmt(cy + 34 * s)} Q ${fmt(cx - 28 * s)} ${fmt(cy + 16 * s)} ${fmt(cx - 22 * s)} ${fmt(cy - 18 * s)} Q ${fmt(cx - 12 * s)} ${fmt(cy + 14 * s)} ${fmt(cx)} ${fmt(cy + 32 * s)} Z" fill="#22c55e" stroke="${st}" stroke-width="1.6" />`;
      g += `<path d="M ${fmt(cx + 4 * s)} ${fmt(cy + 34 * s)} Q ${fmt(cx + 28 * s)} ${fmt(cy + 16 * s)} ${fmt(cx + 22 * s)} ${fmt(cy - 18 * s)} Q ${fmt(cx + 12 * s)} ${fmt(cy + 14 * s)} ${fmt(cx)} ${fmt(cy + 32 * s)} Z" fill="#16a34a" stroke="${st}" stroke-width="1.6" />`;
      return g;
    }
    if (kind === 'sweet_potato') {
      const c = o.color || '#9a3412';
      return (
        `<path d="M ${fmt(cx)} ${fmt(cy - 44 * s)} C ${fmt(cx + 22 * s)} ${fmt(cy - 22 * s)}, ${fmt(cx + 22 * s)} ${fmt(cy + 22 * s)}, ${fmt(cx)} ${fmt(cy + 44 * s)} C ${fmt(cx - 22 * s)} ${fmt(cy + 22 * s)}, ${fmt(cx - 22 * s)} ${fmt(cy - 22 * s)}, ${fmt(cx)} ${fmt(cy - 44 * s)} Z" fill="${c}" stroke="${st}" stroke-width="2" />` +
        `<ellipse cx="${fmt(cx - 5 * s)}" cy="${fmt(cy - 12 * s)}" rx="${fmt(3 * s)}" ry="${fmt(10 * s)}" fill="#c2410c" opacity="0.6" />`
      );
    }
    if (kind === 'eggplant') {
      const c = o.color || '#7e22ce';
      return (
        `<ellipse cx="${fmt(cx)}" cy="${fmt(cy + 6 * s)}" rx="${fmt(18 * s)}" ry="${fmt(34 * s)}" fill="${c}" stroke="${st}" stroke-width="2" />` +
        `<path d="M ${fmt(cx - 14 * s)} ${fmt(cy - 22 * s)} Q ${fmt(cx)} ${fmt(cy - 34 * s)} ${fmt(cx + 14 * s)} ${fmt(cy - 22 * s)} L ${fmt(cx + 6 * s)} ${fmt(cy - 16 * s)} L ${fmt(cx)} ${fmt(cy - 22 * s)} L ${fmt(cx - 6 * s)} ${fmt(cy - 16 * s)} Z" fill="#16a34a" stroke="${st}" stroke-width="1.6" />` +
        `<line x1="${fmt(cx)}" y1="${fmt(cy - 28 * s)}" x2="${fmt(cx + 4 * s)}" y2="${fmt(cy - 40 * s)}" stroke="#15803d" stroke-width="3" stroke-linecap="round" />`
      );
    }
    if (kind === 'milk_carton') {
      const c = o.color || '#78350f';
      const label = o.label || '초코';
      const w = 52 * s, h = 64 * s;
      const x0 = cx - w / 2, y0 = cy - h / 2 + 10 * s;
      return (
        // gable top
        `<polygon points="${fmt(x0)},${fmt(y0)} ${fmt(x0 + w * 0.25)},${fmt(y0 - 20 * s)} ${fmt(x0 + w * 0.75)},${fmt(y0 - 20 * s)} ${fmt(x0 + w)},${fmt(y0)}" fill="${c}" stroke="${st}" stroke-width="2" stroke-linejoin="round" />` +
        `<rect x="${fmt(x0 + w * 0.25)}" y="${fmt(y0 - 28 * s)}" width="${fmt(w * 0.5)}" height="${fmt(8 * s)}" fill="#f8fafc" stroke="${st}" stroke-width="1.8" />` +
        // body
        `<rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(h)}" rx="3" fill="#ffffff" stroke="${st}" stroke-width="2" />` +
        `<rect x="${fmt(x0)}" y="${fmt(y0 + h * 0.42)}" width="${fmt(w)}" height="${fmt(h * 0.58)}" fill="${c}" opacity="0.88" stroke="${st}" stroke-width="1.5" />` +
        `<rect x="${fmt(x0 + 6 * s)}" y="${fmt(y0 + 8 * s)}" width="${fmt(w - 12 * s)}" height="${fmt(22 * s)}" rx="4" fill="#fef3c7" stroke="${c}" stroke-width="1.4" />` +
        text(cx, y0 + 19 * s, label, { size: 12 * s, weight: 'bold', fill: '#1e293b' })
      );
    }
    return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(30 * s)}" fill="#94a3b8" stroke="${st}" stroke-width="2" />`;
  }

  // Geometric countable item icons for multiplication grids & groups (IMG_0200~0234)
  function drawItemIcon(kind, cx, cy, sz, opts) {
    const o = opts || {};
    const st = '#1e293b';
    const r = sz / 2;
    switch (kind) {
      case 'persimmon': {
        const c = o.color || '#ea580c';
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.08)}" r="${fmt(r * 0.76)}" fill="${c}" stroke="${st}" stroke-width="1.4" />` +
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy - r * 0.55)}" rx="${fmt(r * 0.34)}" ry="${fmt(r * 0.16)}" fill="#16a34a" stroke="${st}" stroke-width="1" />`
        );
      }
      case 'pencil': {
        const c = o.color || '#facc15';
        const pw = sz * 0.22;
        const ph = sz * 0.86;
        return (
          `<rect x="${fmt(cx - pw / 2)}" y="${fmt(cy - ph * 0.35)}" width="${fmt(pw)}" height="${fmt(ph * 0.75)}" fill="${c}" stroke="${st}" stroke-width="1.2" />` +
          `<polygon points="${fmt(cx - pw / 2)},${fmt(cy - ph * 0.35)} ${fmt(cx + pw / 2)},${fmt(cy - ph * 0.35)} ${fmt(cx)},${fmt(cy - ph * 0.62)}" fill="#fde68a" stroke="${st}" stroke-width="1.2" />` +
          `<polygon points="${fmt(cx - pw * 0.2)},${fmt(cy - ph * 0.51)} ${fmt(cx + pw * 0.2)},${fmt(cy - ph * 0.51)} ${fmt(cx)},${fmt(cy - ph * 0.62)}" fill="${st}" />` +
          `<rect x="${fmt(cx - pw / 2)}" y="${fmt(cy + ph * 0.4)}" width="${fmt(pw)}" height="${fmt(ph * 0.16)}" rx="1.5" fill="#f472b6" stroke="${st}" stroke-width="1.1" />`
        );
      }
      case 'marble': {
        const c = o.color || '#60a5fa';
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.76)}" fill="${c}" stroke="${st}" stroke-width="1.4" />` +
          `<ellipse cx="${fmt(cx - r * 0.22)}" cy="${fmt(cy - r * 0.24)}" rx="${fmt(r * 0.22)}" ry="${fmt(r * 0.14)}" fill="#ffffff" opacity="0.75" />`
        );
      }
      case 'umbrella': {
        const c = o.color || '#3b82f6';
        // Folded umbrella upright/slightly tilted
        return (
          `<polygon points="${fmt(cx)},${fmt(cy + r * 0.82)} ${fmt(cx - r * 0.32)},${fmt(cy - r * 0.42)} ${fmt(cx + r * 0.32)},${fmt(cy - r * 0.42)}" fill="${c}" stroke="${st}" stroke-width="1.2" stroke-linejoin="round" />` +
          `<path d="M ${fmt(cx)} ${fmt(cy - r * 0.42)} L ${fmt(cx)} ${fmt(cy - r * 0.78)} Q ${fmt(cx)} ${fmt(cy - r * 0.92)} ${fmt(cx + r * 0.26)} ${fmt(cy - r * 0.84)}" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round" />`
        );
      }
      case 'lollipop': {
        const c = o.color || '#fb923c';
        return (
          `<line x1="${fmt(cx)}" y1="${fmt(cy + r * 0.15)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.88)}" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.24)}" r="${fmt(r * 0.56)}" fill="${c}" stroke="${st}" stroke-width="1.3" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.24)}" r="${fmt(r * 0.28)}" fill="none" stroke="#ffffff" stroke-width="1.6" />`
        );
      }
      case 'pen': {
        const c = o.color || '#38bdf8';
        return (
          `<g transform="rotate(-25 ${fmt(cx)} ${fmt(cy)})">` +
          `<rect x="${fmt(cx - r * 0.72)}" y="${fmt(cy - r * 0.22)}" width="${fmt(r * 1.15)}" height="${fmt(r * 0.44)}" rx="2" fill="${c}" stroke="${st}" stroke-width="1.2" />` +
          `<polygon points="${fmt(cx + r * 0.43)},${fmt(cy - r * 0.22)} ${fmt(cx + r * 0.84)},${fmt(cy)} ${fmt(cx + r * 0.43)},${fmt(cy + r * 0.22)}" fill="#cbd5e1" stroke="${st}" stroke-width="1.1" />` +
          `</g>`
        );
      }
      case 'apple': {
        const c = o.color || '#ef4444';
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.1)}" r="${fmt(r * 0.72)}" fill="${c}" stroke="${st}" stroke-width="1.4" />` +
          `<line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.58)}" x2="${fmt(cx)}" y2="${fmt(cy - r * 0.88)}" stroke="#78350f" stroke-width="2" stroke-linecap="round" />` +
          `<ellipse cx="${fmt(cx + r * 0.24)}" cy="${fmt(cy - r * 0.68)}" rx="${fmt(r * 0.24)}" ry="${fmt(r * 0.12)}" fill="#22c55e" stroke="${st}" stroke-width="0.9" />`
        );
      }
      case 'car': {
        const c = o.color || '#38bdf8';
        return (
          `<rect x="${fmt(cx - r * 0.88)}" y="${fmt(cy - r * 0.12)}" width="${fmt(r * 1.76)}" height="${fmt(r * 0.62)}" rx="5" fill="${c}" stroke="${st}" stroke-width="1.4" />` +
          `<path d="M ${fmt(cx - r * 0.55)} ${fmt(cy - r * 0.12)} L ${fmt(cx - r * 0.32)} ${fmt(cy - r * 0.6)} L ${fmt(cx + r * 0.32)} ${fmt(cy - r * 0.6)} L ${fmt(cx + r * 0.55)} ${fmt(cy - r * 0.12)} Z" fill="#e0f2fe" stroke="${st}" stroke-width="1.3" />` +
          `<circle cx="${fmt(cx - r * 0.48)}" cy="${fmt(cy + r * 0.52)}" r="${fmt(r * 0.24)}" fill="#334155" stroke="#ffffff" stroke-width="1.2" />` +
          `<circle cx="${fmt(cx + r * 0.48)}" cy="${fmt(cy + r * 0.52)}" r="${fmt(r * 0.24)}" fill="#334155" stroke="#ffffff" stroke-width="1.2" />`
        );
      }
      case 'button': {
        const c = o.color || '#ef4444';
        const d = r * 0.22;
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.82)}" fill="${c}" stroke="${st}" stroke-width="1.5" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.62)}" fill="none" stroke="#ffffff" stroke-width="1.1" opacity="0.6" />` +
          `<circle cx="${fmt(cx - d)}" cy="${fmt(cy - d)}" r="${fmt(r * 0.09)}" fill="#ffffff" />` +
          `<circle cx="${fmt(cx + d)}" cy="${fmt(cy - d)}" r="${fmt(r * 0.09)}" fill="#ffffff" />` +
          `<circle cx="${fmt(cx - d)}" cy="${fmt(cy + d)}" r="${fmt(r * 0.09)}" fill="#ffffff" />` +
          `<circle cx="${fmt(cx + d)}" cy="${fmt(cy + d)}" r="${fmt(r * 0.09)}" fill="#ffffff" />`
        );
      }
      case 'balloon': {
        const c = o.color || '#f87171';
        return (
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy - r * 0.14)}" rx="${fmt(r * 0.62)}" ry="${fmt(r * 0.72)}" fill="${c}" stroke="${st}" stroke-width="1.3" />` +
          `<polygon points="${fmt(cx)},${fmt(cy + r * 0.58)} ${fmt(cx - r * 0.18)},${fmt(cy + r * 0.74)} ${fmt(cx + r * 0.18)},${fmt(cy + r * 0.74)}" fill="${c}" stroke="${st}" stroke-width="1" />` +
          `<line x1="${fmt(cx)}" y1="${fmt(cy + r * 0.74)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.96)}" stroke="#64748b" stroke-width="1.2" />`
        );
      }
      case 'star': {
        const c = o.color || '#a3e635';
        return `<polygon points="${starPoints(cx, cy, r * 0.84, r * 0.4, 5)}" fill="${c}" stroke="${st}" stroke-width="1.3" stroke-linejoin="round" />`;
      }
      case 'strawberry': {
        const c = o.color || '#ef4444';
        return (
          `<path d="M ${fmt(cx)} ${fmt(cy + r * 0.78)} C ${fmt(cx - r * 0.75)} ${fmt(cy + r * 0.15)}, ${fmt(cx - r * 0.65)} ${fmt(cy - r * 0.55)}, ${fmt(cx)} ${fmt(cy - r * 0.48)} C ${fmt(cx + r * 0.65)} ${fmt(cy - r * 0.55)}, ${fmt(cx + r * 0.75)} ${fmt(cy + r * 0.15)}, ${fmt(cx)} ${fmt(cy + r * 0.78)} Z" fill="${c}" stroke="${st}" stroke-width="1.3" />` +
          `<polygon points="${fmt(cx - r * 0.42)},${fmt(cy - r * 0.45)} ${fmt(cx)},${fmt(cy - r * 0.78)} ${fmt(cx + r * 0.42)},${fmt(cy - r * 0.45)}" fill="#22c55e" stroke="${st}" stroke-width="1" />`
        );
      }
      case 'tangerine': {
        const c = o.color || '#fb923c';
        return (
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy + r * 0.06)}" rx="${fmt(r * 0.78)}" ry="${fmt(r * 0.64)}" fill="${c}" stroke="${st}" stroke-width="1.3" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.54)}" r="${fmt(r * 0.14)}" fill="#16a34a" />`
        );
      }
      case 'cookie': {
        const c = o.color || '#fcd34d';
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.78)}" fill="${c}" stroke="#b45309" stroke-width="1.4" />` +
          `<circle cx="${fmt(cx - r * 0.28)}" cy="${fmt(cy - r * 0.18)}" r="${fmt(r * 0.08)}" fill="#92400e" />` +
          `<circle cx="${fmt(cx + r * 0.26)}" cy="${fmt(cy - r * 0.14)}" r="${fmt(r * 0.08)}" fill="#92400e" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.24)}" r="${fmt(r * 0.08)}" fill="#92400e" />`
        );
      }
      case 'sweet_potato_sm': {
        const c = o.color || '#b91c1c';
        return `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r * 0.84)}" ry="${fmt(r * 0.42)}" transform="rotate(-25 ${fmt(cx)} ${fmt(cy)})" fill="${c}" stroke="${st}" stroke-width="1.2" />`;
      }
      case 'eraser': {
        const c = o.color || '#60a5fa';
        return (
          `<g transform="rotate(-20 ${fmt(cx)} ${fmt(cy)})">` +
          `<rect x="${fmt(cx - r * 0.72)}" y="${fmt(cy - r * 0.36)}" width="${fmt(r * 1.44)}" height="${fmt(r * 0.72)}" rx="2" fill="#f8fafc" stroke="${st}" stroke-width="1.3" />` +
          `<rect x="${fmt(cx - r * 0.72)}" y="${fmt(cy - r * 0.36)}" width="${fmt(r * 0.84)}" height="${fmt(r * 0.72)}" rx="2" fill="${c}" stroke="${st}" stroke-width="1.2" />` +
          `</g>`
        );
      }
      case 'banana_bunch': {
        const cnt = o.perBunch || 3;
        const c = o.color || '#fde047';
        let g = '';
        for (let k = 0; k < cnt; k++) {
          const dx = (k - (cnt - 1) / 2) * r * 0.42;
          g += `<path d="M ${fmt(cx + dx - r * 0.4)} ${fmt(cy - r * 0.55)} Q ${fmt(cx + dx + r * 0.45)} ${fmt(cy + r * 0.05)} ${fmt(cx + dx - r * 0.25)} ${fmt(cy + r * 0.7)} Q ${fmt(cx + dx + r * 0.12)} ${fmt(cy + r * 0.05)} ${fmt(cx + dx - r * 0.4)} ${fmt(cy - r * 0.55)} Z" fill="${c}" stroke="${st}" stroke-width="1.2" />`;
        }
        return g;
      }
      case 'soccer': {
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.8)}" fill="#ffffff" stroke="${st}" stroke-width="1.5" />` +
          `<polygon points="${polyPoints(cx, cy, r * 0.36, 5)}" fill="#1e293b" />`
        );
      }
      case 'bun': {
        const c = o.color || '#d97706';
        return (
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy + r * 0.1)}" rx="${fmt(r * 0.8)}" ry="${fmt(r * 0.56)}" fill="${c}" stroke="${st}" stroke-width="1.3" />` +
          `<path d="M ${fmt(cx - r * 0.36)} ${fmt(cy - r * 0.08)} Q ${fmt(cx)} ${fmt(cy - r * 0.26)} ${fmt(cx + r * 0.36)} ${fmt(cy - r * 0.08)}" fill="none" stroke="#fef3c7" stroke-width="1.6" stroke-linecap="round" />`
        );
      }
      case 'cap': {
        const c = o.color || '#f43f5e';
        return (
          `<path d="M ${fmt(cx - r * 0.65)} ${fmt(cy + r * 0.15)} A ${fmt(r * 0.65)} ${fmt(r * 0.62)} 0 0 1 ${fmt(cx + r * 0.65)} ${fmt(cy + r * 0.15)} Z" fill="${c}" stroke="${st}" stroke-width="1.3" />` +
          `<ellipse cx="${fmt(cx + r * 0.28)}" cy="${fmt(cy + r * 0.2)}" rx="${fmt(r * 0.56)}" ry="${fmt(r * 0.18)}" fill="#ffffff" stroke="${st}" stroke-width="1.2" />`
        );
      }
      default:
        return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.72)}" fill="${o.color || '#60a5fa'}" stroke="${st}" stroke-width="1.4" />`;
    }
  }

  // Structured speech/statement cards for Strategy A (NO cartoon characters!)
  function drawSpeechCards(items, opts) {
    const o = opts || {};
    const layout = o.layout || 'row'; // 'row' or 'stack'
    const pad = 16;
    const gap = 14;
    if (layout === 'stack') {
      const cardW = o.cardW || 340;
      const cardH = o.cardH || 54;
      const w = cardW + pad * 2;
      const h = pad * 2 + items.length * cardH + Math.max(0, items.length - 1) * gap;
      let body = '';
      items.forEach((it, i) => {
        const y = pad + i * (cardH + gap);
        const badgeColor = it.color || (i % 2 === 0 ? '#3b82f6' : '#10b981');
        body += `<rect x="${fmt(pad)}" y="${fmt(y)}" width="${fmt(cardW)}" height="${fmt(cardH)}" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6" />`;
        body += `<rect x="${fmt(pad + 10)}" y="${fmt(y + 12)}" width="62" height="30" rx="15" fill="${badgeColor}" />`;
        body += text(pad + 41, y + 27, it.speaker || '', { size: 13, weight: 'bold', fill: '#ffffff' });
        body += text(pad + 86, y + 27, it.text || '', { size: 13.5, anchor: 'start', fill: '#0f172a', weight: '600' });
      });
      return svgWrap(w, h, body);
    } else {
      const cardW = o.cardW || 156;
      const cardH = o.cardH || 106;
      const w = pad * 2 + items.length * cardW + Math.max(0, items.length - 1) * gap;
      const h = cardH + pad * 2;
      const palette = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
      let body = '';
      items.forEach((it, i) => {
        const x = pad + i * (cardW + gap);
        const col = it.color || palette[i % palette.length];
        body += `<rect x="${fmt(x)}" y="${fmt(pad)}" width="${fmt(cardW)}" height="${fmt(cardH)}" rx="10" fill="#f8fafc" stroke="${col}" stroke-width="2" />`;
        body += `<rect x="${fmt(x)}" y="${fmt(pad)}" width="${fmt(cardW)}" height="30" rx="8" fill="${col}" />`;
        body += `<rect x="${fmt(x)}" y="${fmt(pad + 18)}" width="${fmt(cardW)}" height="12" fill="${col}" />`;
        body += text(x + cardW / 2, pad + 15, it.speaker || '', { size: 13.5, weight: 'bold', fill: '#ffffff' });
        const lines = Array.isArray(it.lines) ? it.lines : String(it.text || '').split('\n');
        const lineH = 20;
        const startY = pad + 30 + (cardH - 30) / 2 - ((lines.length - 1) * lineH) / 2;
        lines.forEach((ln, li) => {
          body += text(x + cardW / 2, startY + li * lineH, ln, { size: o.fontSize || 13, weight: o.textWeight || '600', fill: '#0f172a' });
        });
      });
      return svgWrap(w, h, body);
    }
  }

  // Isometric cube helper (for IMG_0201 & IMG_0238)
  function drawIsoCube(x, y, sz, dx, dy, colors) {
    const c = colors || { front: '#7dd3fc', top: '#bae6fd', side: '#38bdf8' };
    const st = '#0f172a';
    return (
      `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(sz)}" height="${fmt(sz)}" fill="${c.front}" stroke="${st}" stroke-width="1.4" />` +
      `<polygon points="${fmt(x)},${fmt(y)} ${fmt(x + dx)},${fmt(y - dy)} ${fmt(x + sz + dx)},${fmt(y - dy)} ${fmt(x + sz)},${fmt(y)}" fill="${c.top}" stroke="${st}" stroke-width="1.4" stroke-linejoin="round" />` +
      `<polygon points="${fmt(x + sz)},${fmt(y)} ${fmt(x + sz + dx)},${fmt(y - dy)} ${fmt(x + sz + dx)},${fmt(y + sz - dy)} ${fmt(x + sz)},${fmt(y + sz)}" fill="${c.side}" stroke="${st}" stroke-width="1.4" stroke-linejoin="round" />`
    );
  }

  // Number line (IMG_0214, IMG_0235)
  function drawNumberLine(opts) {
    const o = opts || {};
    const min = o.min != null ? o.min : 0;
    const max = o.max != null ? o.max : 20;
    const step = o.step || 1;
    const labelStep = o.labelStep || 5;
    const w = o.w || 460;
    const h = o.h || 110;
    const padX = 28;
    const lineY = o.jumps && o.jumps.length ? 64 : 50;
    const span = max - min || 1;
    const px = (v) => padX + ((v - min) / span) * (w - padX * 2);

    let body = `<line x1="${fmt(padX)}" y1="${fmt(lineY)}" x2="${fmt(w - padX)}" y2="${fmt(lineY)}" stroke="#1e293b" stroke-width="2" />`;
    for (let v = min; v <= max + 1e-6; v += step) {
      const x = px(v);
      const isMajor = Math.abs((v - min) % labelStep) < 1e-6;
      const tickH = isMajor ? 10 : 6;
      body += `<line x1="${fmt(x)}" y1="${fmt(lineY - (o.tickBoth ? tickH / 2 : 0))}" x2="${fmt(x)}" y2="${fmt(lineY + tickH)}" stroke="#1e293b" stroke-width="${isMajor ? 1.8 : 1.2}" />`;
      if (isMajor) {
        body += text(x, lineY + 24, String(Math.round(v)), { size: o.fontSize || 13, weight: 'bold', fill: '#0f172a' });
      }
    }
    if (o.jumps && o.jumps.length) {
      o.jumps.forEach((j) => {
        const x1 = px(j.from);
        const x2 = px(j.to);
        const xm = (x1 + x2) / 2;
        const archH = o.archH || 34;
        body += `<path d="M ${fmt(x1)} ${fmt(lineY - 2)} Q ${fmt(xm)} ${fmt(lineY - archH * 2)} ${fmt(x2)} ${fmt(lineY - 2)}" fill="none" stroke="#2563eb" stroke-width="1.8" />`;
        // small arrowhead at x2
        body += `<polygon points="${fmt(x2)},${fmt(lineY - 2)} ${fmt(x2 - 6)},${fmt(lineY - 10)} ${fmt(x2 + 2)},${fmt(lineY - 11)}" fill="#2563eb" />`;
      });
    }
    return svgWrap(w, h, body);
  }

  // Colored number cards (IMG_0239, IMG_0243, IMG_0247)
  function drawNumberCards(digits, opts) {
    const o = opts || {};
    const colors = o.colors || ['#bbf7d0', '#fef08a', '#d8b4fe', '#fbcfe8'];
    const borders = o.borders || ['#16a34a', '#ca8a04', '#9333ea', '#db2777'];
    const cw = o.cardW || 56;
    const ch = o.cardH || 66;
    const gap = o.gap || 16;
    const pad = 16;
    const w = pad * 2 + digits.length * cw + Math.max(0, digits.length - 1) * gap;
    const h = pad * 2 + ch;
    let body = '';
    digits.forEach((d, i) => {
      const x = pad + i * (cw + gap);
      body += `<rect x="${fmt(x)}" y="${fmt(pad)}" width="${fmt(cw)}" height="${fmt(ch)}" rx="7" fill="${colors[i % colors.length]}" stroke="${borders[i % borders.length]}" stroke-width="2.2" />`;
      body += text(x + cw / 2, pad + ch / 2 + 1, String(d), { size: 30, weight: 'bold', fill: '#0f172a' });
    });
    return svgWrap(w, h, body);
  }

  // Schematic 1000-won bill & coins (IMG_0242, IMG_0245) — copyright-safe schematic play money
  function drawBill(x, y, w, h, denom) {
    const d = denom || 1000;
    const bg = d === 1000 ? '#dbeafe' : d === 5000 ? '#ffedd5' : '#dcfce7';
    const bd = d === 1000 ? '#2563eb' : d === 5000 ? '#ea580c' : '#16a34a';
    return (
      `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="4" fill="${bg}" stroke="${bd}" stroke-width="1.6" />` +
      `<rect x="${fmt(x + 4)}" y="${fmt(y + 4)}" width="${fmt(w - 8)}" height="${fmt(h - 8)}" rx="2" fill="none" stroke="${bd}" stroke-width="0.9" stroke-dasharray="3,2" />` +
      `<circle cx="${fmt(x + w * 0.72)}" cy="${fmt(y + h / 2)}" r="${fmt(h * 0.28)}" fill="#ffffff" stroke="${bd}" stroke-width="1.2" />` +
      text(x + w * 0.34, y + h / 2, String(d), { size: Math.min(13, h * 0.42), weight: 'bold', fill: '#1e3a8a' }) +
      text(x + w * 0.72, y + h / 2, '원', { size: Math.min(10, h * 0.34), weight: 'bold', fill: '#1e3a8a' })
    );
  }

  function drawCoin(cx, cy, r, denom) {
    const d = denom || 100;
    const bg = d >= 100 ? '#e2e8f0' : '#fde68a';
    const bd = d >= 100 ? '#64748b' : '#b45309';
    return (
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${bg}" stroke="${bd}" stroke-width="1.5" />` +
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.78)}" fill="none" stroke="${bd}" stroke-width="0.8" />` +
      text(cx, cy + 0.5, String(d), { size: r * 0.78, weight: 'bold', fill: '#0f172a' })
    );
  }

  // Base-10 blocks (1000-cube, 100-flat, 10-rod, 1-unit) for IMG_0238, IMG_0240
  function drawBase10Block(type, x, y, scale) {
    const s = scale || 1;
    const st = '#0369a1';
    if (type === 1000) {
      const sz = 44 * s, dx = 12 * s, dy = 10 * s;
      let g = drawIsoCube(x, y + dy, sz, dx, dy, { front: '#7dd3fc', top: '#bae6fd', side: '#38bdf8' });
      // subtle 5x5 grid lines on front
      for (let i = 1; i < 5; i++) {
        const f = (i / 5) * sz;
        g += `<line x1="${fmt(x + f)}" y1="${fmt(y + dy)}" x2="${fmt(x + f)}" y2="${fmt(y + dy + sz)}" stroke="${st}" stroke-width="0.6" opacity="0.55" />`;
        g += `<line x1="${fmt(x)}" y1="${fmt(y + dy + f)}" x2="${fmt(x + sz)}" y2="${fmt(y + dy + f)}" stroke="${st}" stroke-width="0.6" opacity="0.55" />`;
      }
      return g;
    }
    if (type === 100) {
      const sz = 44 * s;
      let g = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(sz)}" height="${fmt(sz)}" fill="#7dd3fc" stroke="${st}" stroke-width="1.3" />`;
      for (let i = 1; i < 5; i++) {
        const f = (i / 5) * sz;
        g += `<line x1="${fmt(x + f)}" y1="${fmt(y)}" x2="${fmt(x + f)}" y2="${fmt(y + sz)}" stroke="${st}" stroke-width="0.7" opacity="0.6" />`;
        g += `<line x1="${fmt(x)}" y1="${fmt(y + f)}" x2="${fmt(x + sz)}" y2="${fmt(y + f)}" stroke="${st}" stroke-width="0.7" opacity="0.6" />`;
      }
      return g;
    }
    if (type === 10) {
      const w = 7 * s, h = 44 * s;
      let g = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" fill="#38bdf8" stroke="${st}" stroke-width="1.1" />`;
      for (let i = 1; i < 5; i++) {
        const f = (i / 5) * h;
        g += `<line x1="${fmt(x)}" y1="${fmt(y + f)}" x2="${fmt(x + w)}" y2="${fmt(y + f)}" stroke="${st}" stroke-width="0.6" opacity="0.65" />`;
      }
      return g;
    }
    // 1-unit
    const sz = 8 * s;
    return `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(sz)}" height="${fmt(sz)}" fill="#38bdf8" stroke="${st}" stroke-width="1.1" />`;
  }

  const PT = Object.assign(root.PT || {}, {
    FONT_SANS,
    FONT_SERIF,
    fmt,
    esc,
    text,
    haloText,
    svgWrap,
    starPoints,
    polyPoints,
    drawAnimalIcon,
    drawBootPair,
    drawFoodIcon,
    drawItemIcon,
    drawSpeechCards,
    drawIsoCube,
    drawNumberLine,
    drawNumberCards,
    drawBill,
    drawCoin,
    drawBase10Block
  });

  root.PT = PT;
  if (hostModule) hostModule.exports = PT;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });

  const PT_B5 = loadCore(function(module, exports, globalThis) {
/* Picture_Tool Core for Elementary Grade 2 (초2) Parameterized Templates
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
    const ff = o.mono ? FONT_MONO : (o.serif ? FONT_SERIF : (o.fontFamily || FONT_SANS));
    const fs = o.fontSize || 15;
    const fill = o.fill || '#111827';
    const halo = o.haloColor || '#ffffff';
    const haloW = o.haloWidth || 4.5;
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

  function polyPoints(cx, cy, r, sides, rotDeg) {
    const pts = [];
    const rot = ((rotDeg !== undefined ? rotDeg : -90) * Math.PI) / 180;
    for (let i = 0; i < sides; i++) {
      const a = rot + (i * 2 * Math.PI) / sides;
      pts.push(`${fmt(cx + r * Math.cos(a))},${fmt(cy + r * Math.sin(a))}`);
    }
    return pts.join(' ');
  }

  function drawCard(x, y, w, h, label, opts) {
    const o = opts || {};
    const rx = o.rx !== undefined ? o.rx : 5;
    const fill = o.fill || '#ffffff';
    const stroke = o.stroke || '#334155';
    const sw = o.strokeWidth || 1.8;
    let out = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="${fmt(rx)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
    if (label !== '' && label !== undefined && label !== null) {
      out += text(x + w / 2, y + h / 2, String(label), {
        fontSize: o.fontSize || 18,
        weight: o.weight || 'bold',
        fill: o.textFill || '#111827',
        serif: o.serif
      });
    }
    return out;
  }

  // Clean copyright-safe geometric avatar badge for Strategy A (Theme Swap)
  function drawAvatar(cx, cy, r, opts) {
    const o = opts || {};
    const shirt = o.shirt || '#60a5fa';
    const hair = o.hair || '#475569';
    const skin = o.skin || '#fde68a';
    const sw = 1.6;
    let out = '';
    // Shoulders
    out += `<path d="M${fmt(cx - r * 1.15)} ${fmt(cy + r * 1.45)} Q${fmt(cx - r * 1.15)} ${fmt(cy + r * 0.65)} ${fmt(cx)} ${fmt(cy + r * 0.65)} Q${fmt(cx + r * 1.15)} ${fmt(cy + r * 0.65)} ${fmt(cx + r * 1.15)} ${fmt(cy + r * 1.45)} Z" fill="${shirt}" stroke="#334155" stroke-width="${sw}" />`;
    // Head
    out += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.72)}" fill="${skin}" stroke="#334155" stroke-width="${sw}" />`;
    // Simple geometric hair cap
    out += `<path d="M${fmt(cx - r * 0.72)} ${fmt(cy - r * 0.08)} A${fmt(r * 0.72)} ${fmt(r * 0.72)} 0 0 1 ${fmt(cx + r * 0.72)} ${fmt(cy - r * 0.08)} Q${fmt(cx)} ${fmt(cy - r * 0.42)} ${fmt(cx - r * 0.72)} ${fmt(cy - r * 0.08)} Z" fill="${hair}" />`;
    // Eyes & smile
    out += `<circle cx="${fmt(cx - r * 0.24)}" cy="${fmt(cy + r * 0.04)}" r="${fmt(r * 0.08)}" fill="#1e293b" />`;
    out += `<circle cx="${fmt(cx + r * 0.24)}" cy="${fmt(cy + r * 0.04)}" r="${fmt(r * 0.08)}" fill="#1e293b" />`;
    out += `<path d="M${fmt(cx - r * 0.2)} ${fmt(cy + r * 0.28)} Q${fmt(cx)} ${fmt(cy + r * 0.44)} ${fmt(cx + r * 0.2)} ${fmt(cy + r * 0.28)}" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-linecap="round" />`;
    if (o.name) {
      out += text(cx, cy + r * 1.95, o.name, { fontSize: o.nameSize || 13, weight: 'bold', fill: '#1e293b' });
    }
    return out;
  }

  function drawSpeechBubble(cx, yTop, w, h, lines, opts) {
    const o = opts || {};
    const x = cx - w / 2;
    const rx = o.rx !== undefined ? o.rx : 10;
    const fill = o.fill || '#ffffff';
    const stroke = o.stroke || '#475569';
    const tailX = o.tailX !== undefined ? o.tailX : cx;
    const tailDir = o.tailDir || 'down';
    let out = '';
    out += `<rect x="${fmt(x)}" y="${fmt(yTop)}" width="${fmt(w)}" height="${fmt(h)}" rx="${fmt(rx)}" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />`;
    if (tailDir === 'down') {
      out += `<polygon points="${fmt(tailX - 6)},${fmt(yTop + h - 1)} ${fmt(tailX + 6)},${fmt(yTop + h - 1)} ${fmt(tailX)},${fmt(yTop + h + 9)}" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round" />`;
      out += `<line x1="${fmt(tailX - 5)}" y1="${fmt(yTop + h - 1)}" x2="${fmt(tailX + 5)}" y2="${fmt(yTop + h - 1)}" stroke="${fill}" stroke-width="2.4" />`;
    }
    out += multilineText(cx, yTop + h / 2, lines, {
      fontSize: o.fontSize || 13,
      weight: o.weight || 'normal',
      fill: '#111827',
      lineHeight: o.lineHeight || 17
    });
    return out;
  }

  // Precise Analog Clock (supports mirror, sector highlight, full face tint)
  function drawAnalogClock(cx, cy, r, hour, minute, opts) {
    const o = opts || {};
    const rimOuter = o.rimColor || '#ec4899';
    const rimInner = o.rimLight || '#fbcfe8';
    const faceFill = o.faceFill || '#ffffff';
    let inner = '';

    // Outer & inner rim
    inner += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${rimInner}" stroke="${rimOuter}" stroke-width="2.2" />`;
    const fr = r * 0.86;
    inner += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(fr)}" fill="${faceFill}" stroke="#334155" stroke-width="1.4" />`;

    // Optional shaded sector (for elapsed time, e.g. 0 to 20 min)
    if (o.sector) {
      const sMin = o.sector.startMin || 0;
      const eMin = o.sector.endMin || 0;
      const a1 = ((sMin * 6 - 90) * Math.PI) / 180;
      const a2 = ((eMin * 6 - 90) * Math.PI) / 180;
      const diff = (eMin - sMin + 60) % 60;
      const largeArc = diff > 30 ? 1 : 0;
      const x1 = cx + fr * Math.cos(a1), y1 = cy + fr * Math.sin(a1);
      const x2 = cx + fr * Math.cos(a2), y2 = cy + fr * Math.sin(a2);
      inner += `<path d="M${fmt(cx)} ${fmt(cy)} L${fmt(x1)} ${fmt(y1)} A${fmt(fr)} ${fmt(fr)} 0 ${largeArc} 1 ${fmt(x2)} ${fmt(y2)} Z" fill="${o.sector.fill || '#fde68a'}" />`;
    }

    // 60 minute ticks
    for (let i = 0; i < 60; i++) {
      const a = ((i * 6 - 90) * Math.PI) / 180;
      const isMajor = i % 5 === 0;
      const r1 = fr * (isMajor ? 0.85 : 0.91);
      const r2 = fr * 0.98;
      inner += `<line x1="${fmt(cx + r1 * Math.cos(a))}" y1="${fmt(cy + r1 * Math.sin(a))}" x2="${fmt(cx + r2 * Math.cos(a))}" y2="${fmt(cy + r2 * Math.sin(a))}" stroke="#1e293b" stroke-width="${isMajor ? 2.0 : 1.0}" />`;
    }

    // Hour numbers 1..12
    const numR = fr * 0.71;
    const numFs = Math.max(8, Math.round(r * 0.19));
    for (let h = 1; h <= 12; h++) {
      const a = ((h * 30 - 90) * Math.PI) / 180;
      inner += text(cx + numR * Math.cos(a), cy + numR * Math.sin(a), String(h), {
        fontSize: numFs,
        weight: 'bold',
        fill: '#1e293b'
      });
    }

    // Hands: minute (red, long), hour (green, short & thicker)
    const minAng = ((minute * 6 - 90) * Math.PI) / 180;
    const hrAng = ((((hour % 12) + minute / 60) * 30 - 90) * Math.PI) / 180;

    // Minute hand
    const mLen = fr * 0.48;
    inner += `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(cx + mLen * Math.cos(minAng))}" y2="${fmt(cy + mLen * Math.sin(minAng))}" stroke="${o.minColor || '#dc2626'}" stroke-width="${fmt(Math.max(2, r * 0.045))}" stroke-linecap="round" />`;

    // Hour hand (tapered leaf/thick bar)
    const hLen = fr * 0.34;
    inner += `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(cx + hLen * Math.cos(hrAng))}" y2="${fmt(cy + hLen * Math.sin(hrAng))}" stroke="${o.hourColor || '#15803d'}" stroke-width="${fmt(Math.max(3.2, r * 0.085))}" stroke-linecap="round" />`;

    // Center cap
    inner += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(Math.max(3, r * 0.075))}" fill="#ffffff" stroke="#1e293b" stroke-width="1.6" />`;

    if (o.mirror) {
      return `<g transform="translate(${fmt(cx * 2)},0) scale(-1,1)">${inner}</g>`;
    }
    return inner;
  }

  // Digital LCD Clock
  function drawDigitalClock(x, y, w, h, timeStr, opts) {
    const o = opts || {};
    const bodyCol = o.bodyColor || '#84cc16';
    const strokeCol = o.stroke || '#4d7c0f';
    let out = '';
    // Top button
    out += `<rect x="${fmt(x + w * 0.36)}" y="${fmt(y - 5)}" width="${fmt(w * 0.28)}" height="6" rx="2" fill="${bodyCol}" stroke="${strokeCol}" stroke-width="1.2" />`;
    // Feet
    out += `<rect x="${fmt(x + w * 0.14)}" y="${fmt(y + h - 2)}" width="12" height="5" rx="2" fill="${strokeCol}" />`;
    out += `<rect x="${fmt(x + w * 0.86 - 12)}" y="${fmt(y + h - 2)}" width="12" height="5" rx="2" fill="${strokeCol}" />`;
    // Outer body
    out += `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="10" fill="${bodyCol}" stroke="${strokeCol}" stroke-width="1.8" />`;
    // Inner LCD screen
    const pad = 7;
    out += `<rect x="${fmt(x + pad)}" y="${fmt(y + pad)}" width="${fmt(w - pad * 2)}" height="${fmt(h - pad * 2)}" rx="4" fill="#f7fee7" stroke="#3f6212" stroke-width="1.2" />`;
    out += text(x + w / 2, y + h / 2 + 1, timeStr, {
      mono: true,
      fontSize: o.fontSize || Math.round(h * 0.48),
      weight: 'bold',
      fill: '#1a2e05'
    });
    return out;
  }

  // Dashed quadratic dimension arc with optional haloText or blank box
  function drawDashedArc(x1, y1, x2, y2, bulge, label, opts) {
    const o = opts || {};
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 + bulge;
    const color = o.stroke || '#334155';
    let out = `<path d="M${fmt(x1)} ${fmt(y1)} Q${fmt(mx)} ${fmt(my)} ${fmt(x2)} ${fmt(y2)}" fill="none" stroke="${color}" stroke-width="${o.strokeWidth || 1.3}" stroke-dasharray="${o.dash || '4,3'}" />`;
    // Midpoint on quadratic Bezier at t=0.5: 0.25*P0 + 0.5*P1 + 0.25*P2
    const lx = mx;
    const ly = 0.25 * y1 + 0.5 * my + 0.25 * y2 + (o.labelDy || 0);
    if (label) {
      out += haloText(lx, ly, label, {
        fontSize: o.fontSize || 13,
        weight: o.weight || 'bold',
        fill: o.textFill || '#111827',
        haloWidth: 5
      });
    }
    return out;
  }

  // Horizontal Ruler / Tape Measure
  function drawRuler(x, y, w, h, opts) {
    const o = opts || {};
    const min = o.min !== undefined ? o.min : 0;
    const max = o.max !== undefined ? o.max : 100;
    const major = o.majorStep || 10;
    const minor = o.minorStep || 5;
    const span = max - min;
    const padL = o.padL !== undefined ? o.padL : 10;
    const padR = o.padR !== undefined ? o.padR : 10;
    const usableW = w - padL - padR;
    let out = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" fill="${o.fill || '#f8fafc'}" stroke="#334155" stroke-width="1.4" />`;
    const numSteps = Math.round(span / minor);
    for (let i = 0; i <= numSteps; i++) {
      const val = min + i * minor;
      const tx = x + padL + ((val - min) / span) * usableW;
      const isMajor = Math.abs((val - min) % major) < 1e-6;
      const tickH = isMajor ? h * 0.42 : h * 0.24;
      out += `<line x1="${fmt(tx)}" y1="${fmt(y)}" x2="${fmt(tx)}" y2="${fmt(y + tickH)}" stroke="#1e293b" stroke-width="${isMajor ? 1.3 : 0.8}" />`;
      if (isMajor && (!o.labelEvery || (i % o.labelEvery === 0))) {
        out += text(tx, y + h * 0.72, String(val), { fontSize: o.fontSize || 9, fill: '#1e293b' });
      }
    }
    if (o.coil) {
      const cx = x + w + 16;
      const cy = y + h * 0.9;
      out += `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="18" ry="11" fill="#f1f5f9" stroke="#334155" stroke-width="1.4" />`;
      out += `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="11" ry="6.5" fill="#ffffff" stroke="#64748b" stroke-width="1.1" />`;
      out += `<path d="M${fmt(x + w)} ${fmt(y)} Q${fmt(cx + 12)} ${fmt(y)} ${fmt(cx + 18)} ${fmt(cy)}" fill="none" stroke="#334155" stroke-width="1.4" />`;
    }
    return out;
  }

  // Cabinet-projection 3D wooden unit cube (front face + top parallelogram + right parallelogram)
  function drawIsoCube(x, y, s, opts) {
    const o = opts || {};
    const dx = s * 0.36;
    const dy = -s * 0.28;
    const front = o.front || '#e7c697';
    const top = o.top || '#f5dfb8';
    const right = o.right || '#cfa36e';
    const stroke = o.stroke || '#78552b';
    const sw = o.strokeWidth || 1.2;
    let out = '';
    // Top face
    out += `<polygon points="${fmt(x)},${fmt(y)} ${fmt(x + dx)},${fmt(y + dy)} ${fmt(x + s + dx)},${fmt(y + dy)} ${fmt(x + s)},${fmt(y)}" fill="${top}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
    // Right face
    out += `<polygon points="${fmt(x + s)},${fmt(y)} ${fmt(x + s + dx)},${fmt(y + dy)} ${fmt(x + s + dx)},${fmt(y + s + dy)} ${fmt(x + s)},${fmt(y + s)}" fill="${right}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
    // Front face
    out += `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(s)}" height="${fmt(s)}" fill="${front}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
    return out;
  }

  // Draw a 1D column array of stacked cubes (heights[c] = number of cubes stacked in col c)
  function drawCubeRow(x0, yBase, heights, s, opts) {
    let out = '';
    // Draw left-to-right, bottom-to-top so occlusion is clean for right-up cabinet projection
    for (let c = 0; c < heights.length; c++) {
      const h = heights[c];
      for (let level = 0; level < h; level++) {
        out += drawIsoCube(x0 + c * s, yBase - (level + 1) * s, s, opts);
      }
    }
    return out;
  }

  // Geometric icon library for Grade 2 templates
  function drawIcon(kind, cx, cy, size, opts) {
    const o = opts || {};
    const r = size / 2;
    const c1 = o.color || '#3b82f6';
    const c2 = o.color2 || '#facc15';
    const st = o.stroke || '#1e293b';
    const sw = o.strokeWidth || 1.5;

    switch (kind) {
      case 'shoe_pair': {
        // Two clean geometric rounded-shoe/slipper silhouettes (Strategy B)
        const w = size * 0.42, h = size * 0.24;
        const y1 = cy - r * 0.22, y2 = cy + r * 0.26;
        let s = '';
        s += `<rect x="${fmt(cx - w - 2)}" y="${fmt(y1 - h / 2)}" width="${fmt(w * 2)}" height="${fmt(h)}" rx="${fmt(h / 2)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
        s += `<rect x="${fmt(cx - w + 4)}" y="${fmt(y2 - h / 2)}" width="${fmt(w * 2)}" height="${fmt(h)}" rx="${fmt(h / 2)}" fill="${c2}" stroke="${st}" stroke-width="${sw}" />`;
        return s;
      }
      case 'citrus': {
        return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.84)}" fill="${c1 || '#fb923c'}" stroke="#9a3412" stroke-width="${sw}" />` +
               `<ellipse cx="${fmt(cx + r * 0.22)}" cy="${fmt(cy - r * 0.72)}" rx="${fmt(r * 0.22)}" ry="${fmt(r * 0.12)}" transform="rotate(-25 ${fmt(cx + r * 0.22)} ${fmt(cy - r * 0.72)})" fill="#22c55e" stroke="#166534" stroke-width="1" />`;
      }
      case 'apple': {
        return `<circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.08)}" r="${fmt(r * 0.78)}" fill="${c1 || '#ef4444'}" stroke="#991b1b" stroke-width="${sw}" />` +
               `<line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.65)}" x2="${fmt(cx)}" y2="${fmt(cy - r * 0.95)}" stroke="#78350f" stroke-width="1.8" stroke-linecap="round" />` +
               `<ellipse cx="${fmt(cx + r * 0.26)}" cy="${fmt(cy - r * 0.78)}" rx="${fmt(r * 0.22)}" ry="${fmt(r * 0.11)}" fill="#22c55e" />`;
      }
      case 'strawberry': {
        return `<polygon points="${fmt(cx)},${fmt(cy + r * 0.82)} ${fmt(cx - r * 0.68)},${fmt(cy - r * 0.28)} ${fmt(cx + r * 0.68)},${fmt(cy - r * 0.28)}" fill="${c1 || '#ef4444'}" stroke="#991b1b" stroke-width="${sw}" stroke-linejoin="round" />` +
               `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.12)}" r="${fmt(r * 0.56)}" fill="${c1 || '#ef4444'}" />` +
               `<polygon points="${fmt(cx - r * 0.52)},${fmt(cy - r * 0.45)} ${fmt(cx + r * 0.52)},${fmt(cy - r * 0.45)} ${fmt(cx)},${fmt(cy - r * 0.78)}" fill="#22c55e" stroke="#166534" stroke-width="1.1" />`;
      }
      case 'clover4': {
        const pr = r * 0.34;
        const off = r * 0.33;
        const col = c1 || '#4ade80';
        const sc = '#15803d';
        return `<line x1="${fmt(cx)}" y1="${fmt(cy + off)}" x2="${fmt(cx + r * 0.18)}" y2="${fmt(cy + r * 0.92)}" stroke="${sc}" stroke-width="2" stroke-linecap="round" />` +
               `<circle cx="${fmt(cx - off)}" cy="${fmt(cy - off)}" r="${fmt(pr)}" fill="${col}" stroke="${sc}" stroke-width="1.3" />` +
               `<circle cx="${fmt(cx + off)}" cy="${fmt(cy - off)}" r="${fmt(pr)}" fill="${col}" stroke="${sc}" stroke-width="1.3" />` +
               `<circle cx="${fmt(cx - off)}" cy="${fmt(cy + off)}" r="${fmt(pr)}" fill="${col}" stroke="${sc}" stroke-width="1.3" />` +
               `<circle cx="${fmt(cx + off)}" cy="${fmt(cy + off)}" r="${fmt(pr)}" fill="${col}" stroke="${sc}" stroke-width="1.3" />` +
               `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.12)}" fill="#166534" />`;
      }
      case 'bicycle': {
        // Clean geometric 2-wheel bicycle
        const wr = r * 0.32;
        const lx = cx - r * 0.52, rx = cx + r * 0.52, wy = cy + r * 0.34;
        const fc = c1 || '#ef4444';
        return `<circle cx="${fmt(lx)}" cy="${fmt(wy)}" r="${fmt(wr)}" fill="#ffffff" stroke="#334155" stroke-width="2" />` +
               `<circle cx="${fmt(rx)}" cy="${fmt(wy)}" r="${fmt(wr)}" fill="#ffffff" stroke="#334155" stroke-width="2" />` +
               `<circle cx="${fmt(lx)}" cy="${fmt(wy)}" r="2" fill="#334155" /><circle cx="${fmt(rx)}" cy="${fmt(wy)}" r="2" fill="#334155" />` +
               `<polyline points="${fmt(lx)},${fmt(wy)} ${fmt(cx - r * 0.12)},${fmt(cy - r * 0.18)} ${fmt(rx - r * 0.14)},${fmt(cy - r * 0.18)} ${fmt(rx)},${fmt(wy)}" fill="none" stroke="${fc}" stroke-width="2.2" stroke-linejoin="round" />` +
               `<line x1="${fmt(cx - r * 0.12)}" y1="${fmt(cy - r * 0.18)}" x2="${fmt(cx)}" y2="${fmt(wy)}" stroke="${fc}" stroke-width="2" />` +
               `<line x1="${fmt(cx - r * 0.24)}" y1="${fmt(cy - r * 0.24)}" x2="${fmt(cx + r * 0.02)}" y2="${fmt(cy - r * 0.24)}" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round" />` +
               `<line x1="${fmt(rx - r * 0.18)}" y1="${fmt(cy - r * 0.34)}" x2="${fmt(rx + r * 0.04)}" y2="${fmt(cy - r * 0.34)}" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" />` +
               `<line x1="${fmt(rx - r * 0.14)}" y1="${fmt(cy - r * 0.18)}" x2="${fmt(rx - r * 0.08)}" y2="${fmt(cy - r * 0.34)}" stroke="${fc}" stroke-width="2" />`;
      }
      case 'heart': {
        const s = r * 0.82;
        return `<path d="M${fmt(cx)} ${fmt(cy + s * 0.85)} C${fmt(cx - s * 1.1)} ${fmt(cy + s * 0.1)} ${fmt(cx - s * 1.05)} ${fmt(cy - s * 0.85)} ${fmt(cx)} ${fmt(cy - s * 0.32)} C${fmt(cx + s * 1.05)} ${fmt(cy - s * 0.85)} ${fmt(cx + s * 1.1)} ${fmt(cy + s * 0.1)} ${fmt(cx)} ${fmt(cy + s * 0.85)} Z" fill="${c1 || '#fb7185'}" stroke="${o.stroke || '#be123c'}" stroke-width="${sw}" />`;
      }
      case 'star': {
        return `<polygon points="${starPoints(cx, cy, r * 0.86, r * 0.38, 5, -90)}" fill="${c1 || '#facc15'}" stroke="${o.stroke || '#a16207'}" stroke-width="${sw}" stroke-linejoin="round" />`;
      }
      case 'flag': {
        const col = c1 || '#f97316';
        return `<line x1="${fmt(cx - r * 0.3)}" y1="${fmt(cy - r * 0.85)}" x2="${fmt(cx - r * 0.3)}" y2="${fmt(cy + r * 0.85)}" stroke="#334155" stroke-width="2" />` +
               `<polygon points="${fmt(cx - r * 0.3)},${fmt(cy - r * 0.82)} ${fmt(cx + r * 0.72)},${fmt(cy - r * 0.42)} ${fmt(cx - r * 0.3)},${fmt(cy - r * 0.02)}" fill="${col}" stroke="#9a3412" stroke-width="1.2" />`;
      }
      case 'triangle_token': {
        return `<polygon points="${polyPoints(cx, cy + r * 0.12, r * 0.82, 3, -90)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" />`;
      }
      case 'square_token': {
        const s = r * 1.38;
        return `<rect x="${fmt(cx - s / 2)}" y="${fmt(cy - s / 2)}" width="${fmt(s)}" height="${fmt(s)}" rx="2" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      }
      case 'circle_token':
      default: {
        return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.74)}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />`;
      }
    }
  }

  const PT = Object.assign(root.PT || {}, {
    FONT_SANS,
    FONT_SERIF,
    FONT_MONO,
    fmt,
    esc,
    text,
    haloText,
    multilineText,
    svgWrap,
    starPoints,
    polyPoints,
    drawCard,
    drawAvatar,
    drawSpeechBubble,
    drawAnalogClock,
    drawDigitalClock,
    drawDashedArc,
    drawRuler,
    drawIsoCube,
    drawCubeRow,
    drawIcon
  });

  root.PT = PT;
  if (hostModule) hostModule.exports = PT;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });

  const REGISTRY = {};
  function registerTpl(batch, fn) {
    const mod = { exports: {} };
    const fakeRoot = { PT_TEMPLATES: {} };
    fn(mod, mod.exports, fakeRoot);
    const tpl = mod.exports && mod.exports.id ? mod.exports : Object.values(fakeRoot.PT_TEMPLATES)[0];
    if (tpl && tpl.id) {
      const imgId = tpl.id.replace(/^TPL_/, "");
      REGISTRY[imgId] = { batch, tpl, PT: batch === "B4" ? PT_B4 : PT_B5 };
      REGISTRY[tpl.id] = REGISTRY[imgId];
    }
  }

  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0235 (STD / STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0235',
    img_ids: ['IMG_0235'],
    classification: 'STD',
    strategy: 'STD',
    defaultParams: {"min": 0, "max": 1000, "step": 100, "labelStep": 100, "tickBoth": true, "w": 480, "h": 92, "fontSize": 11.5},
    variationParams: {"min": 0, "max": 5000, "step": 500, "labelStep": 500, "tickBoth": true, "w": 480, "h": 92, "fontSize": 11},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    return PT.drawNumberLine(params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0236 (UNIQUE / B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0236',
    img_ids: ['IMG_0236'],
    classification: 'UNIQUE',
    strategy: 'B_기하단순화',
    defaultParams: {"count": 7, "denom": 100},
    variationParams: {"count": 6, "denom": 100},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const count = params.count || 7;
    const denom = params.denom || 100;
    const w = 190, h = 156;
    const cx = w / 2;
    let body = '';
    // Geometric drawstring pouch
    body += `<polygon points="${cx - 18},30 ${cx - 28},14 ${cx + 28},14 ${cx + 18},30" fill="#fda4af" stroke="#be123c" stroke-width="1.8" stroke-linejoin="round" />`;
    body += `<path d="M ${cx - 18} 30 C ${cx - 72} 44, ${cx - 76} 138, ${cx} 142 C ${cx + 76} 138, ${cx + 72} 44, ${cx + 18} 30 Z" fill="#ffe4e6" stroke="#be123c" stroke-width="2" />`;
    body += `<line x1="${cx - 22}" y1="30" x2="${cx + 22}" y2="30" stroke="#9f1239" stroke-width="3.2" stroke-linecap="round" />`;
    // Arrange coins cleanly inside pouch
    const r = count <= 7 ? 15 : 13;
    const topN = Math.ceil(count / 2);
    const botN = count - topN;
    for (let i = 0; i < topN; i++) {
      const x = cx + (i - (topN - 1) / 2) * (r * 2.15);
      body += PT.drawCoin(x, 76, r, denom);
    }
    for (let i = 0; i < botN; i++) {
      const x = cx + (i - (botN - 1) / 2) * (r * 2.15);
      body += PT.drawCoin(x, 112, r, denom);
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
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0237 (UNIQUE / B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0237',
    img_ids: ['IMG_0237'],
    classification: 'UNIQUE',
    strategy: 'B_기하단순화',
    defaultParams: {"count": 3, "label": "1000"},
    variationParams: {"count": 4, "label": "1000"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const count = params.count || 3;
    const label = params.label || '1000';
    const bw = 92, bh = 54, dx = 18, dy = 16;
    const gap = 22;
    const pad = 20;
    const w = pad * 2 + count * (bw + dx) + Math.max(0, count - 1) * gap;
    const h = 112;
    const y0 = 36;
    const dotCols = ['#f472b6', '#60a5fa', '#4ade80', '#facc15', '#c084fc'];
    let body = '';
    for (let i = 0; i < count; i++) {
      const x = pad + i * (bw + dx + gap);
      // Top opening filled with geometric tokens
      body += `<polygon points="${x},${y0} ${x + dx},${y0 - dy} ${x + bw + dx},${y0 - dy} ${x + bw},${y0}" fill="#f1f5f9" stroke="#334155" stroke-width="1.6" stroke-linejoin="round" />`;
      for (let d = 0; d < 7; d++) {
        const tx = x + 16 + d * 11;
        const ty = y0 - 4 - (d % 2) * 6;
        body += `<circle cx="${PT.fmt(tx)}" cy="${PT.fmt(ty)}" r="3.6" fill="${dotCols[(i + d) % 5]}" stroke="#1e293b" stroke-width="0.7" />`;
      }
      // Front face
      body += `<rect x="${x}" y="${y0}" width="${bw}" height="${bh}" fill="#ffffff" stroke="#334155" stroke-width="1.8" />`;
      // Side face
      body += `<polygon points="${x + bw},${y0} ${x + bw + dx},${y0 - dy} ${x + bw + dx},${y0 + bh - dy} ${x + bw},${y0 + bh}" fill="#e2e8f0" stroke="#334155" stroke-width="1.6" stroke-linejoin="round" />`;
      // Label badge
      body += `<rect x="${x + 14}" y="${y0 + 13}" width="${bw - 28}" height="28" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4" />`;
      body += PT.text(x + bw / 2, y0 + 27, String(label), { size: 15, weight: 'bold', fill: '#1e3a8a' });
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
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0238 (STD / STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0238',
    img_ids: ['IMG_0238'],
    classification: 'STD',
    strategy: 'STD',
    defaultParams: {"thousands": 4, "hundreds": 5, "tens": 7, "ones": 3},
    variationParams: {"thousands": 3, "hundreds": 4, "tens": 6, "ones": 5},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const th = params.thousands || 0;
    const hu = params.hundreds || 0;
    const te = params.tens || 0;
    const on = params.ones || 0;
    const pad = 18;
    const row1W = th * 64;
    const row2W = hu * 54;
    const row3W = te * 14 + (on > 0 ? 24 + on * 15 : 0);
    const w = Math.max(260, pad * 2 + Math.max(row1W, row2W, row3W));
    let y = pad;
    let body = '';
    if (th > 0) {
      for (let i = 0; i < th; i++) {
        body += PT.drawBase10Block(1000, pad + i * 64, y, 0.95);
      }
      y += 66;
    }
    if (hu > 0) {
      for (let i = 0; i < hu; i++) {
        body += PT.drawBase10Block(100, pad + i * 54, y, 0.95);
      }
      y += 56;
    }
    if (te > 0 || on > 0) {
      let x = pad;
      for (let i = 0; i < te; i++) {
        body += PT.drawBase10Block(10, x, y, 0.95);
        x += 13;
      }
      if (te > 0 && on > 0) x += 22;
      for (let i = 0; i < on; i++) {
        body += PT.drawBase10Block(1, x, y + 32, 1.0);
        x += 14;
      }
      y += 52;
    }
    const h = y + 8;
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
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0239 (STD / STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0239',
    img_ids: ['IMG_0239'],
    classification: 'STD',
    strategy: 'STD',
    defaultParams: {"digits": [7, 0, 5, 2]},
    variationParams: {"digits": [8, 0, 3, 6]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    return PT.drawNumberCards(params.digits || [7, 0, 5, 2], params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0240 (STD / STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0240',
    img_ids: ['IMG_0240'],
    classification: 'STD',
    strategy: 'STD',
    defaultParams: {"rows": 2, "cols": 5},
    variationParams: {"rows": 2, "cols": 4},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const rows = params.rows || 2;
    const cols = params.cols || 5;
    const pad = 16, gap = 12, sz = 44;
    const w = pad * 2 + cols * sz + (cols - 1) * gap;
    const h = pad * 2 + rows * sz + (rows - 1) * gap;
    let body = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        body += PT.drawBase10Block(100, pad + c * (sz + gap), pad + r * (sz + gap), 1.0);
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
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0241 (STD / STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0241',
    img_ids: ['IMG_0241'],
    classification: 'STD',
    strategy: 'STD',
    defaultParams: {"thousands": 2, "hundreds": 9, "tens": 1, "ones": 7},
    variationParams: {"thousands": 3, "hundreds": 6, "tens": 2, "ones": 5},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const th = params.thousands || 2;
    const hu = params.hundreds || 9;
    const te = params.tens || 1;
    const on = params.ones || 7;
    const huStart = Math.max(176, 38 + th * 50 + 22);
    const huTop = Math.min(5, hu);
    const huBot = Math.max(0, hu - 5);
    const onStartW = Math.max(166, 48 + Math.max(te - 1, 0) * 36 + 44);
    const w = Math.max(440, huStart + Math.max(huTop - 1, 0) * 44 + 36, onStartW + Math.max(Math.ceil(on / 2) - 1, 0) * 32 + 48), h = 190;
    let body = '';

    function drawB(cx, cy, rx, ry, col, label, fs) {
      return (
        `<line x1="${PT.fmt(cx)}" y1="${PT.fmt(cy + ry)}" x2="${PT.fmt(cx)}" y2="${PT.fmt(cy + ry + 14)}" stroke="#64748b" stroke-width="1.2" />` +
        `<ellipse cx="${PT.fmt(cx)}" cy="${PT.fmt(cy)}" rx="${rx}" ry="${ry}" fill="${col}" stroke="#1e293b" stroke-width="1.3" />` +
        PT.haloText(cx, cy, String(label), { size: fs, fill: '#0f172a', haloColor: '#ffffff', haloWidth: 2.6 })
      );
    }

    // 1000s (red, top-left)
    for (let i = 0; i < th; i++) {
      body += drawB(38 + i * 50, 46, 22, 26, '#f87171', '1000', 11.5);
    }
    // 100s (green, top-right, 2 rows of up to 5)
    for (let i = 0; i < huTop; i++) {
      body += drawB(huStart + i * 44, 42, 18, 22, '#4ade80', '100', 11);
    }
    for (let i = 0; i < huBot; i++) {
      body += drawB(huStart + 22 + i * 44, 88, 18, 22, '#4ade80', '100', 11);
    }
    // 10s (yellow, bottom-left)
    for (let i = 0; i < te; i++) {
      body += drawB(48 + i * 36, 134, 15, 19, '#facc15', '10', 11);
    }
    // 1s (sky blue, bottom-center, 2 rows)
    const onStart = Math.max(166, 48 + Math.max(te - 1, 0) * 36 + 44);
    const onTop = Math.ceil(on / 2);
    const onBot = on - onTop;
    for (let i = 0; i < onTop; i++) {
      body += drawB(onStart + i * 32, 134, 13, 16, '#60a5fa', '1', 11);
    }
    for (let i = 0; i < onBot; i++) {
      body += drawB(onStart + 16 + i * 32, 164, 13, 16, '#60a5fa', '1', 11);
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
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0242 (STD / STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0242',
    img_ids: ['IMG_0242'],
    classification: 'STD',
    strategy: 'STD',
    defaultParams: {"bills1000": 5, "coins100": 8, "coins10": 2, "billsPerRow": 3},
    variationParams: {"bills1000": 4, "coins100": 6, "coins10": 5, "billsPerRow": 3},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const b1000 = params.bills1000 || 0;
    const c100 = params.coins100 || 0;
    const c10 = params.coins10 || 0;
    const billW = 86, billH = 38, gapX = 12, gapY = 10, pad = 16;
    const billsPerRow = params.billsPerRow || 3;
    const billRows = Math.ceil(b1000 / billsPerRow);
    const coinW = Math.max(c100, c10) * 32;
    const w = Math.max(pad * 2 + billsPerRow * billW + (billsPerRow - 1) * gapX, pad * 2 + coinW);
    let y = pad;
    let body = '';
    for (let i = 0; i < b1000; i++) {
      const r = Math.floor(i / billsPerRow);
      const c = i % billsPerRow;
      body += PT.drawBill(pad + c * (billW + gapX), y + r * (billH + gapY), billW, billH, 1000);
    }
    if (billRows > 0) y += billRows * (billH + gapY) + 6;
    if (c100 > 0) {
      for (let i = 0; i < c100; i++) {
        body += PT.drawCoin(pad + 15 + i * 32, y + 14, 14, 100);
      }
      y += 38;
    }
    if (c10 > 0) {
      for (let i = 0; i < c10; i++) {
        body += PT.drawCoin(pad + 13 + i * 28, y + 12, 12, 10);
      }
      y += 32;
    }
    return PT.svgWrap(w, y + 8, body);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0243 (STD / STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0243',
    img_ids: ['IMG_0243'],
    classification: 'STD',
    strategy: 'STD',
    defaultParams: {"digits": [4, 3, 1, 8], "colors": ["#d8b4fe", "#fbcfe8", "#86efac", "#93c5fd"], "borders": ["#9333ea", "#db2777", "#16a34a", "#2563eb"]},
    variationParams: {"digits": [6, 2, 9, 5], "colors": ["#d8b4fe", "#fbcfe8", "#86efac", "#93c5fd"], "borders": ["#9333ea", "#db2777", "#16a34a", "#2563eb"]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    return PT.drawNumberCards(params.digits || [7, 0, 5, 2], params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0244 (UNIQUE / A_텍스트구조화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0244',
    img_ids: ['IMG_0244'],
    classification: 'UNIQUE',
    strategy: 'A_텍스트구조화',
    defaultParams: {"layout": "row", "cardW": 168, "cardH": 96, "fontSize": 18, "textWeight": "bold", "items": [{"speaker": "재경", "color": "#3b82f6", "lines": ["팔천육백칠"]}, {"speaker": "민호", "color": "#f97316", "lines": ["8067"]}]},
    variationParams: {"layout": "row", "cardW": 168, "cardH": 96, "fontSize": 18, "textWeight": "bold", "items": [{"speaker": "수아", "color": "#10b981", "lines": ["칠천사백구"]}, {"speaker": "현우", "color": "#8b5cf6", "lines": ["7049"]}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    return PT.drawSpeechCards(params.items || [], {
      layout: params.layout || 'row',
      cardW: params.cardW,
      cardH: params.cardH,
      fontSize: params.fontSize,
      textWeight: params.textWeight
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
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0245 (STD / STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0245',
    img_ids: ['IMG_0245'],
    classification: 'STD',
    strategy: 'STD',
    defaultParams: {"bills1000": 6, "coins100": 0, "coins10": 0, "billsPerRow": 3},
    variationParams: {"bills1000": 4, "coins100": 0, "coins10": 0, "billsPerRow": 2},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const b1000 = params.bills1000 || 0;
    const c100 = params.coins100 || 0;
    const c10 = params.coins10 || 0;
    const billW = 86, billH = 38, gapX = 12, gapY = 10, pad = 16;
    const billsPerRow = params.billsPerRow || 3;
    const billRows = Math.ceil(b1000 / billsPerRow);
    const coinW = Math.max(c100, c10) * 32;
    const w = Math.max(pad * 2 + billsPerRow * billW + (billsPerRow - 1) * gapX, pad * 2 + coinW);
    let y = pad;
    let body = '';
    for (let i = 0; i < b1000; i++) {
      const r = Math.floor(i / billsPerRow);
      const c = i % billsPerRow;
      body += PT.drawBill(pad + c * (billW + gapX), y + r * (billH + gapY), billW, billH, 1000);
    }
    if (billRows > 0) y += billRows * (billH + gapY) + 6;
    if (c100 > 0) {
      for (let i = 0; i < c100; i++) {
        body += PT.drawCoin(pad + 15 + i * 32, y + 14, 14, 100);
      }
      y += 38;
    }
    if (c10 > 0) {
      for (let i = 0; i < c10; i++) {
        body += PT.drawCoin(pad + 13 + i * 28, y + 12, 12, 10);
      }
      y += 32;
    }
    return PT.svgWrap(w, y + 8, body);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0246 (UNIQUE / A_텍스트구조화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0246',
    img_ids: ['IMG_0246'],
    classification: 'UNIQUE',
    strategy: 'A_텍스트구조화',
    defaultParams: {"layout": "row", "cardW": 142, "cardH": 92, "fontSize": 16, "textWeight": "bold", "items": [{"speaker": "진희", "color": "#ec4899", "lines": ["구천일백사"]}, {"speaker": "재영", "color": "#3b82f6", "lines": ["구천백영사"]}, {"speaker": "민혜", "color": "#10b981", "lines": ["구천백사"]}]},
    variationParams: {"layout": "row", "cardW": 142, "cardH": 92, "fontSize": 16, "textWeight": "bold", "items": [{"speaker": "지민", "color": "#f59e0b", "lines": ["육천일백삼"]}, {"speaker": "서준", "color": "#6366f1", "lines": ["육천백영삼"]}, {"speaker": "하린", "color": "#14b8a6", "lines": ["육천백삼"]}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    return PT.drawSpeechCards(params.items || [], {
      layout: params.layout || 'row',
      cardW: params.cardW,
      cardH: params.cardH,
      fontSize: params.fontSize,
      textWeight: params.textWeight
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
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0247 (STD / STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0247',
    img_ids: ['IMG_0247'],
    classification: 'STD',
    strategy: 'STD',
    defaultParams: {"digits": [4, 0, 7, 3]},
    variationParams: {"digits": [5, 0, 8, 2]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    return PT.drawNumberCards(params.digits || [7, 0, 5, 2], params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B4", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0248 (STD / STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0248',
    img_ids: ['IMG_0248'],
    classification: 'STD',
    strategy: 'STD',
    defaultParams: {"values": [3750, 3850, 3950, 4050, null, 4250, 4350, 4450]},
    variationParams: {"values": [5120, 5220, null, 5420, 5520, 5620, 5720, 5820]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [3750, 3850, 3950, 4050, null, 4250, 4350, 4450];
    // 8 positions around a rectangle (clockwise from top-center):
    // 0: top, 1: top-right, 2: right, 3: bot-right, 4: bot, 5: bot-left, 6: left, 7: top-left
    const w = 310, h = 210;
    const cw = 64, ch = 36;
    const pos = [
      [155, 34],   // 0 top
      [230, 56],   // 1 top-right
      [256, 105],  // 2 right
      [230, 154],  // 3 bot-right
      [155, 176],  // 4 bot
      [80, 154],   // 5 bot-left
      [54, 105],   // 6 left
      [80, 56]     // 7 top-left
    ];
    let body = `<ellipse cx="155" cy="105" rx="102" ry="70" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,4" />`;
    vals.slice(0, 8).forEach((v, i) => {
      const [cx, cy] = pos[i];
      const isBlank = v === null || v === '';
      body += `<rect x="${PT.fmt(cx - cw / 2)}" y="${PT.fmt(cy - ch / 2)}" width="${cw}" height="${ch}" rx="6" fill="${isBlank ? '#fef9c3' : '#f1f5f9'}" stroke="${isBlank ? '#ca8a04' : '#475569'}" stroke-width="${isBlank ? 2.2 : 1.5}" />`;
      if (isBlank) {
        body += PT.text(cx, cy, '?', { size: 17, weight: 'bold', fill: '#a16207' });
      } else {
        body += PT.text(cx, cy, String(v), { size: 14, weight: 'bold', fill: '#0f172a' });
      }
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0249 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0249",
    img_ids: ["IMG_0249"],
    strategy: "B_기하단순화",
    defaultParams: {"pairs":4,"color1":"#facc15","color2":"#fde047"},
    variationParams: {"pairs":5,"color1":"#38bdf8","color2":"#7dd3fc"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const pairs = params.pairs || 4;
      const cw = 64, gap = 14, pad = 16;
      const w = pad * 2 + pairs * cw + (pairs - 1) * gap;
      const h = 84;
      let body = '';
      for (let i = 0; i < pairs; i++) {
        const cx = pad + i * (cw + gap) + cw / 2;
        body += '<rect x="' + PT.fmt(cx - 28) + '" y="14" width="56" height="56" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />';
        body += PT.drawIcon('shoe_pair', cx, 42, 46, { color: params.color1, color2: params.color2 });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0250 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0250",
    img_ids: ["IMG_0250"],
    strategy: "B_기하단순화",
    defaultParams: {"groups":4,"perGroup":6,"color":"#fb923c"},
    variationParams: {"groups":3,"perGroup":6,"color":"#facc15"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const groups = params.groups || 4;
      const per = params.perGroup || 6;
      const colsPerRow = per;
      const sz = 22, gapX = 4, blockGapX = 24, gapY = 12;
      const groupW = colsPerRow * sz + (colsPerRow - 1) * gapX;
      const blockCols = Math.min(2, groups);
      const blockRows = Math.ceil(groups / blockCols);
      const pad = 16;
      const w = pad * 2 + blockCols * groupW + (blockCols - 1) * blockGapX;
      const h = pad * 2 + blockRows * (sz + 6) + (blockRows - 1) * gapY;
      let body = '';
      for (let g = 0; g < groups; g++) {
        const br = Math.floor(g / blockCols);
        const bc = g % blockCols;
        const x0 = pad + bc * (groupW + blockGapX);
        const cy = pad + br * (sz + 6 + gapY) + (sz + 6) / 2;
        for (let i = 0; i < per; i++) {
          body += PT.drawIcon('citrus', x0 + i * (sz + gapX) + sz / 2, cy, sz, { color: params.color });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0251 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0251",
    img_ids: ["IMG_0251"],
    strategy: "STD",
    defaultParams: {"bundles":7,"perBundle":4,"fill":"#facc15"},
    variationParams: {"bundles":5,"perBundle":4,"fill":"#4ade80"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const bundles = params.bundles || 7;
      const per = params.perBundle || 4;
      const barW = 9, barH = 56, bGap = 10, pad = 14;
      const bw = per * barW + 4;
      const w = pad * 2 + bundles * bw + (bundles - 1) * bGap;
      const h = barH + pad * 2 + 12;
      let body = '';
      for (let b = 0; b < bundles; b++) {
        const x0 = pad + b * (bw + bGap);
        for (let i = 0; i < per; i++) {
          const x = x0 + 2 + i * barW;
          const y = pad + i * 2;
          body += '<rect x="' + PT.fmt(x) + '" y="' + PT.fmt(y) + '" width="' + barW + '" height="' + barH + '" rx="1.5" fill="#fefce8" stroke="#64748b" stroke-width="1" />';
          body += '<rect x="' + PT.fmt(x + 1) + '" y="' + PT.fmt(y + 8) + '" width="' + (barW - 2) + '" height="' + (barH - 12) + '" fill="' + (params.fill || '#facc15') + '" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0252 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0252",
    img_ids: ["IMG_0252"],
    strategy: "B_기하단순화",
    defaultParams: {"rows":4,"cols":6,"color":"#ef4444"},
    variationParams: {"rows":3,"cols":6,"color":"#f97316"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const rows = params.rows || 4, cols = params.cols || 6;
      const sz = 28, gap = 6, innerPad = 14, frame = 10;
      const iw = cols * sz + (cols - 1) * gap + innerPad * 2;
      const ih = rows * sz + (rows - 1) * gap + innerPad * 2;
      const w = iw + frame * 2 + 16, h = ih + frame * 2 + 16;
      const ox = 8, oy = 8;
      let body = '';
      body += '<rect x="' + ox + '" y="' + oy + '" width="' + PT.fmt(iw + frame * 2) + '" height="' + PT.fmt(ih + frame * 2) + '" rx="4" fill="#e7c697" stroke="#92400e" stroke-width="1.8" />';
      body += '<rect x="' + (ox + frame) + '" y="' + (oy + frame) + '" width="' + PT.fmt(iw) + '" height="' + PT.fmt(ih) + '" fill="#fef3c7" stroke="#b45309" stroke-width="1.2" />';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = ox + frame + innerPad + c * (sz + gap) + sz / 2;
          const cy = oy + frame + innerPad + r * (sz + gap) + sz / 2;
          body += PT.drawIcon('apple', cx, cy, sz, { color: params.color });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0253 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0253",
    img_ids: ["IMG_0253"],
    strategy: "B_기하단순화",
    defaultParams: {"pods":3,"perPod":7,"podFill":"#dcfce7","peaFill":"#22c55e"},
    variationParams: {"pods":4,"perPod":6,"podFill":"#e0f2fe","peaFill":"#0284c7"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const pods = params.pods || 3, per = params.perPod || 7;
      const r = 7, gap = 3, podPad = 10;
      const podW = per * (r * 2) + (per - 1) * gap + podPad * 2;
      const podH = r * 2 + 14;
      const podGap = 14, pad = 16;
      const w = pad * 2 + pods * podW + (pods - 1) * podGap;
      const h = podH + pad * 2 + 16;
      let body = '';
      for (let p = 0; p < pods; p++) {
        const x0 = pad + p * (podW + podGap);
        const y0 = pad + 8;
        body += '<rect x="' + PT.fmt(x0) + '" y="' + PT.fmt(y0) + '" width="' + PT.fmt(podW) + '" height="' + PT.fmt(podH) + '" rx="' + PT.fmt(podH / 2) + '" fill="' + params.podFill + '" stroke="#15803d" stroke-width="1.8" />';
        for (let i = 0; i < per; i++) {
          const cx = x0 + podPad + r + i * (r * 2 + gap);
          const cy = y0 + podH / 2;
          body += '<circle cx="' + PT.fmt(cx) + '" cy="' + PT.fmt(cy) + '" r="' + r + '" fill="' + params.peaFill + '" stroke="#166534" stroke-width="1.2" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0254 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0254",
    img_ids: ["IMG_0254"],
    strategy: "B_기하단순화",
    defaultParams: {"plates":3,"perPlate":2,"color":"#ef4444"},
    variationParams: {"plates":4,"perPlate":2,"color":"#ec4899"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const plates = params.plates || 3, per = params.perPlate || 2;
      const pr = 42, gap = 16, pad = 16;
      const w = pad * 2 + plates * (pr * 2) + (plates - 1) * gap;
      const h = pr * 2 + pad * 2;
      let body = '';
      for (let p = 0; p < plates; p++) {
        const cx = pad + pr + p * (pr * 2 + gap);
        const cy = pad + pr;
        body += '<ellipse cx="' + PT.fmt(cx) + '" cy="' + PT.fmt(cy + 4) + '" rx="' + pr + '" ry="' + PT.fmt(pr * 0.72) + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8" />';
        body += '<ellipse cx="' + PT.fmt(cx) + '" cy="' + PT.fmt(cy + 4) + '" rx="' + PT.fmt(pr * 0.74) + '" ry="' + PT.fmt(pr * 0.52) + '" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2" />';
        const step = per > 1 ? 26 : 0;
        const sx = cx - ((per - 1) * step) / 2;
        for (let i = 0; i < per; i++) {
          body += PT.drawIcon('strawberry', sx + i * step, cy + 2, 24, { color: params.color });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0255 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0255",
    img_ids: ["IMG_0255"],
    strategy: "B_기하단순화",
    defaultParams: {"rows":2,"cols":4,"color":"#ef4444"},
    variationParams: {"rows":2,"cols":3,"color":"#2563eb"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const rows = params.rows || 2, cols = params.cols || 4;
      const sz = 64, gapX = 16, gapY = 14, pad = 14;
      const w = pad * 2 + cols * sz + (cols - 1) * gapX;
      const h = pad * 2 + rows * (sz * 0.78) + (rows - 1) * gapY;
      let body = '';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = pad + c * (sz + gapX) + sz / 2;
          const cy = pad + r * (sz * 0.78 + gapY) + sz * 0.39;
          body += PT.drawIcon('bicycle', cx, cy, sz, { color: params.color });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0256 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0256",
    img_ids: ["IMG_0256"],
    strategy: "STD",
    defaultParams: {"step":5,"jumps":6,"hideLast":true},
    variationParams: {"step":4,"jumps":6,"hideLast":true},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const step = params.step || 5, jumps = params.jumps || 6;
      const unit = 46, padL = 26, padR = 32;
      const w = padL + jumps * unit + padR;
      const h = 92;
      const yLine = 48;
      let body = '<line x1="' + padL + '" y1="' + yLine + '" x2="' + (padL + jumps * unit) + '" y2="' + yLine + '" stroke="#1e293b" stroke-width="1.8" />';
      for (let i = 0; i <= jumps; i++) {
        const x = padL + i * unit;
        body += '<line x1="' + x + '" y1="' + (yLine - 6) + '" x2="' + x + '" y2="' + (yLine + 6) + '" stroke="#1e293b" stroke-width="1.6" />';
        if (i < jumps) {
          body += PT.drawDashedArc(x, yLine - 6, x + unit, yLine - 6, -28, '', { stroke: '#475569', dash: '3,3' });
        }
        if (i === jumps && params.hideLast) {
          body += PT.drawCard(x - 16, yLine + 12, 32, 24, '', { fill: '#ffffff', stroke: '#475569', rx: 2 });
        } else {
          body += PT.text(x, yLine + 22, String(i * step), { fontSize: 13, weight: 'bold' });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0257 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0257",
    img_ids: ["IMG_0257"],
    strategy: "B_기하단순화",
    defaultParams: {"count":6,"color":"#4ade80"},
    variationParams: {"count":5,"color":"#22c55e"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const count = params.count || 6;
      const sz = 42, gap = 12, pad = 16;
      const w = pad * 2 + count * sz + (count - 1) * gap;
      const h = sz + pad * 2;
      let body = '';
      for (let i = 0; i < count; i++) {
        const cx = pad + i * (sz + gap) + sz / 2;
        body += PT.drawIcon('clover4', cx, pad + sz / 2, sz, { color: params.color });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0258 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0258",
    img_ids: ["IMG_0258"],
    strategy: "A_테마교체",
    defaultParams: {"people":[{"name":"수연","expr":"3 × 6","shirt":"#f472b6"},{"name":"현우","expr":"3 × 4","shirt":"#60a5fa"},{"name":"민지","expr":"6 × 3","shirt":"#4ade80"}]},
    variationParams: {"people":[{"name":"지민","expr":"4 × 6","shirt":"#a78bfa"},{"name":"도윤","expr":"4 × 5","shirt":"#fbbf24"},{"name":"서연","expr":"6 × 4","shirt":"#38bdf8"}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const people = params.people || [];
      const colW = 100, pad = 14;
      const w = pad * 2 + people.length * colW;
      const h = 132;
      let body = '';
      people.forEach((p, i) => {
        const cx = pad + i * colW + colW / 2;
        body += PT.drawAvatar(cx, 32, 18, { shirt: p.shirt });
        body += PT.drawCard(cx - 32, 58, 64, 30, p.expr, { fill: '#ffffff', stroke: '#334155', rx: 5, fontSize: 15 });
        body += PT.text(cx, 108, p.name, { fontSize: 14, weight: 'bold', fill: '#1e293b' });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0259 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0259",
    img_ids: ["IMG_0259"],
    strategy: "B_기하단순화",
    defaultParams: {"cups":5,"perCup":5},
    variationParams: {"cups":4,"perCup":6},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const cups = params.cups || 5, per = params.perCup || 5;
      const cupW = 54, gap = 16, pad = 16;
      const w = pad * 2 + cups * cupW + (cups - 1) * gap;
      const h = 106;
      const pCols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
      let body = '';
      for (let c = 0; c < cups; c++) {
        const x0 = pad + c * (cupW + gap);
        const step = (cupW - 14) / Math.max(1, per - 1);
        for (let i = 0; i < per; i++) {
          const px = x0 + 7 + (per === 1 ? (cupW - 14) / 2 : i * step);
          const col = pCols[i % pCols.length];
          body += '<rect x="' + PT.fmt(px - 3) + '" y="22" width="6" height="36" fill="' + col + '" stroke="#334155" stroke-width="0.9" />';
          body += '<polygon points="' + PT.fmt(px - 3) + ',22 ' + PT.fmt(px + 3) + ',22 ' + PT.fmt(px) + ',13" fill="#fde68a" stroke="#334155" stroke-width="0.9" />';
        }
        // Geometric cup body
        body += '<polygon points="' + PT.fmt(x0) + ',48 ' + PT.fmt(x0 + cupW) + ',48 ' + PT.fmt(x0 + cupW - 6) + ',90 ' + PT.fmt(x0 + 6) + ',90" fill="#fbbf24" stroke="#b45309" stroke-width="1.6" />';
        body += '<line x1="' + PT.fmt(x0 + 2) + '" y1="56" x2="' + PT.fmt(x0 + cupW - 2) + '" y2="56" stroke="#d97706" stroke-width="1.2" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0260 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0260",
    img_ids: ["IMG_0260"],
    strategy: "B_기하단순화",
    defaultParams: {"label":"180 cm","barFill":"#d4a373","barStroke":"#78350f"},
    variationParams: {"label":"160 cm","barFill":"#93c5fd","barStroke":"#1e40af"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 340, h = 92;
      let body = '';
      body += PT.drawDashedArc(24, 52, 316, 52, -42, params.label, { fontSize: 15 });
      body += '<rect x="24" y="52" width="292" height="22" rx="3" fill="' + params.barFill + '" stroke="' + params.barStroke + '" stroke-width="1.8" />';
      body += '<line x1="28" y1="60" x2="312" y2="60" stroke="' + params.barStroke + '" stroke-width="0.8" opacity="0.4" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0261 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0261",
    img_ids: ["IMG_0261"],
    strategy: "A_테마교체",
    defaultParams: {"people":[{"name":"수진","text":"4 m 71 cm","shirt":"#f472b6"},{"name":"태민","text":"480 cm","shirt":"#60a5fa"},{"name":"연희","text":"4 m 59 cm","shirt":"#fbbf24"}]},
    variationParams: {"people":[{"name":"지호","text":"3 m 85 cm","shirt":"#34d399"},{"name":"민서","text":"390 cm","shirt":"#a78bfa"},{"name":"유진","text":"3 m 78 cm","shirt":"#fb923c"}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const people = params.people || [];
      const colW = 114, pad = 12;
      const w = pad * 2 + people.length * colW;
      const h = 148;
      let body = '';
      people.forEach((p, i) => {
        const cx = pad + i * colW + colW / 2;
        body += PT.drawSpeechBubble(cx, 12, 96, 36, [p.text], { fontSize: 14, weight: 'bold', rx: 16 });
        body += PT.drawAvatar(cx, 82, 18, { shirt: p.shirt, name: p.name });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0262 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0262",
    img_ids: ["IMG_0262"],
    strategy: "STD",
    defaultParams: {"rulerMax":10,"tapeColor":"#818cf8"},
    variationParams: {"rulerMax":15,"tapeColor":"#34d399"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 320, h = 100;
      let body = '';
      // Left: short 10cm ruler
      const rMax = params.rulerMax || 10;
      body += PT.drawRuler(14, 38, 144, 26, { min: 0, max: rMax, majorStep: 1, minorStep: 1, fontSize: rMax > 12 ? 6.5 : 8, padL: 6, padR: 6 });
      body += PT.text(83, 82, '㉠', { fontSize: 14, weight: 'bold' });
      // Right: coiled tape measure
      const cx = 214, cy = 50;
      body += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="26" ry="18" fill="' + params.tapeColor + '" stroke="#334155" stroke-width="1.8" />';
      body += '<ellipse cx="' + cx + '" cy="' + (cy - 3) + '" rx="12" ry="8" fill="#ffffff" stroke="#334155" stroke-width="1.4" />';
      body += '<path d="M' + (cx + 22) + ' ' + (cy - 8) + ' Q' + (cx + 50) + ' ' + (cy - 18) + ' ' + (cx + 78) + ' ' + (cy + 2) + ' L' + (cx + 74) + ' ' + (cy + 12) + ' Q' + (cx + 48) + ' ' + (cy - 6) + ' ' + (cx + 22) + ' ' + (cy + 4) + ' Z" fill="#fef3c7" stroke="#334155" stroke-width="1.3" />';
      for (let i = 0; i < 6; i++) {
        const tx = cx + 28 + i * 8;
        const ty = cy - 6 + i * 1.4;
        body += '<line x1="' + PT.fmt(tx) + '" y1="' + PT.fmt(ty) + '" x2="' + PT.fmt(tx - 1) + '" y2="' + PT.fmt(ty + 5) + '" stroke="#334155" stroke-width="1" />';
      }
      body += PT.text(236, 82, '㉡', { fontSize: 14, weight: 'bold' });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0263 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0263",
    img_ids: ["IMG_0263"],
    strategy: "B_기하단순화",
    defaultParams: {"objLen":110,"maxScale":120,"objColor":"#059669"},
    variationParams: {"objLen":130,"maxScale":140,"objColor":"#2563eb"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const maxS = params.maxScale || 120;
      const objLen = params.objLen || 110;
      const rx = 18, rw = 290, padL = 10, padR = 10;
      const usable = rw - padL - padR;
      const x0 = rx + padL;
      const xEnd = x0 + (objLen / maxS) * usable;
      const w = 360, h = 112;
      let body = '';
      // Simplified geometric umbrella / pointer rod aligned at 0 to objLen
      const tipX = x0 + 18;
      const handleStart = xEnd - 24;
      body += '<line x1="' + PT.fmt(x0) + '" y1="34" x2="' + PT.fmt(xEnd - 8) + '" y2="34" stroke="#334155" stroke-width="3" />';
      body += '<polygon points="' + PT.fmt(tipX) + ',34 ' + PT.fmt(handleStart) + ',20 ' + PT.fmt(handleStart) + ',48" fill="' + params.objColor + '" stroke="#1e293b" stroke-width="1.5" stroke-linejoin="round" />';
      body += '<path d="M' + PT.fmt(handleStart) + ' 34 L' + PT.fmt(xEnd - 8) + ' 34 A8 8 0 0 0 ' + PT.fmt(xEnd) + ' 26 A6 6 0 0 0 ' + PT.fmt(xEnd - 12) + ' 26" fill="none" stroke="#f97316" stroke-width="3.5" stroke-linecap="round" />';
      // Guide dashed lines at 0 and objLen
      body += '<line x1="' + PT.fmt(x0) + '" y1="36" x2="' + PT.fmt(x0) + '" y2="58" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,2" />';
      body += '<line x1="' + PT.fmt(xEnd) + '" y1="34" x2="' + PT.fmt(xEnd) + '" y2="58" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,2" />';
      // Tape measure
      body += PT.drawRuler(rx, 58, rw, 30, { min: 0, max: maxS, majorStep: 10, minorStep: 5, fontSize: 8.5, padL, padR, coil: true });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0264 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0264",
    img_ids: ["IMG_0264"],
    strategy: "B_기하단순화",
    defaultParams: {"len1":150,"len2":120,"label1":"1 m 50 cm","label2":"1 m 20 cm","maxScale":300},
    variationParams: {"len1":130,"len2":110,"label1":"1 m 30 cm","label2":"1 m 10 cm","maxScale":280},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const maxS = params.maxScale || 300;
      const rx = 16, rw = 304, padL = 10, padR = 10;
      const usable = rw - padL - padR;
      const x0 = rx + padL;
      const x1 = x0 + (params.len1 / maxS) * usable;
      const x2 = x0 + ((params.len1 + params.len2) / maxS) * usable;
      const w = 368, h = 128;
      let body = '';
      body += PT.drawDashedArc(x0, 44, x1, 44, -36, params.label1, { fontSize: 12 });
      body += PT.drawDashedArc(x1, 44, x2, 44, -36, params.label2, { fontSize: 12 });
      body += '<rect x="' + PT.fmt(x0) + '" y="46" width="' + PT.fmt(x1 - x0) + '" height="20" fill="#fde047" stroke="#ca8a04" stroke-width="1.4" />';
      body += '<rect x="' + PT.fmt(x1) + '" y="46" width="' + PT.fmt(x2 - x1) + '" height="20" fill="#a3e635" stroke="#4d7c0f" stroke-width="1.4" />';
      body += PT.drawRuler(rx, 74, rw, 30, { min: 0, max: maxS, majorStep: 20, minorStep: 10, fontSize: 8, padL, padR, coil: true });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0265 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0265",
    img_ids: ["IMG_0265"],
    strategy: "STD",
    defaultParams: {"values":[2,5,8]},
    variationParams: {"values":[3,6,9]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const vals = params.values || [2, 5, 8];
      const cw = 46, ch = 58, gap = 14, pad = 18;
      const fills = ['#fef08a', '#bfdbfe', '#bbf7d0'];
      const strokes = ['#eab308', '#2563eb', '#16a34a'];
      const w = pad * 2 + vals.length * cw + (vals.length - 1) * gap;
      const h = ch + pad * 2;
      let body = '';
      vals.forEach((v, i) => {
        body += PT.drawCard(pad + i * (cw + gap), pad, cw, ch, v, {
          fill: fills[i % fills.length], stroke: strokes[i % strokes.length], fontSize: 26, rx: 5
        });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0266 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0266",
    img_ids: ["IMG_0266"],
    strategy: "B_기하단순화",
    defaultParams: {"steps":2,"label":"1 m"},
    variationParams: {"steps":3,"label":"1 m"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const steps = params.steps || 2;
      const stepW = 54, x0 = 36, yLine = 112;
      const w = x0 * 2 + steps * stepW;
      const h = 152;
      let body = '';
      // Clean geometric walker silhouette taking first step
      const wx = x0 + stepW * 0.5;
      body += '<circle cx="' + PT.fmt(wx) + '" cy="28" r="11" fill="#fde68a" stroke="#334155" stroke-width="1.8" />';
      body += '<rect x="' + PT.fmt(wx - 9) + '" y="42" width="18" height="32" rx="6" fill="#fb923c" stroke="#334155" stroke-width="1.6" />';
      body += '<line x1="' + PT.fmt(wx - 4) + '" y1="74" x2="' + PT.fmt(x0 + 4) + '" y2="' + (yLine - 4) + '" stroke="#334155" stroke-width="4" stroke-linecap="round" />';
      body += '<line x1="' + PT.fmt(wx + 4) + '" y1="74" x2="' + PT.fmt(x0 + stepW - 4) + '" y2="' + (yLine - 4) + '" stroke="#334155" stroke-width="4" stroke-linecap="round" />';
      // Baseline with step ticks
      body += '<line x1="' + (x0 - 10) + '" y1="' + yLine + '" x2="' + (x0 + steps * stepW + 10) + '" y2="' + yLine + '" stroke="#ef4444" stroke-width="2" />';
      for (let i = 0; i <= steps; i++) {
        const tx = x0 + i * stepW;
        body += '<line x1="' + tx + '" y1="' + (yLine - 6) + '" x2="' + tx + '" y2="' + (yLine + 6) + '" stroke="#ef4444" stroke-width="2" />';
      }
      body += PT.drawDashedArc(x0, yLine + 6, x0 + steps * stepW, yLine + 6, 32, params.label, { stroke: '#2563eb', fontSize: 15 });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0267 (C_동형오리지널) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0267",
    img_ids: ["IMG_0267"],
    strategy: "C_동형오리지널",
    defaultParams: {"items":[{"tag":"㉠","name":"책장","val":150,"min":140,"max":160,"hPx":82,"fill":"#fde68a"},{"tag":"㉡","name":"출입문","val":200,"min":190,"max":210,"hPx":108,"fill":"#fed7aa"}]},
    variationParams: {"items":[{"tag":"㉠","name":"책장","val":160,"min":150,"max":170,"hPx":86,"fill":"#bae6fd"},{"tag":"㉡","name":"출입문","val":200,"min":190,"max":210,"hPx":108,"fill":"#bbf7d0"}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const items = params.items || [];
      const w = 380, h = 154;
      let body = '';
      items.forEach((it, idx) => {
        const bx = 20 + idx * 188;
        const yBot = 128;
        const yTop = yBot - it.hPx;
        // Clean geometric cabinet/panel
        body += '<rect x="' + bx + '" y="' + yTop + '" width="56" height="' + it.hPx + '" rx="2" fill="' + it.fill + '" stroke="#78350f" stroke-width="1.8" />';
        if (idx === 0) {
          body += '<line x1="' + bx + '" y1="' + PT.fmt(yTop + it.hPx * 0.35) + '" x2="' + (bx + 56) + '" y2="' + PT.fmt(yTop + it.hPx * 0.35) + '" stroke="#78350f" stroke-width="1.2" />';
          body += '<line x1="' + bx + '" y1="' + PT.fmt(yTop + it.hPx * 0.68) + '" x2="' + (bx + 56) + '" y2="' + PT.fmt(yTop + it.hPx * 0.68) + '" stroke="#78350f" stroke-width="1.2" />';
        } else {
          body += '<circle cx="' + (bx + 12) + '" cy="' + PT.fmt(yTop + it.hPx * 0.55) + '" r="3.5" fill="#78350f" />';
        }
        // Vertical tape beside cabinet
        const tx = bx + 60;
        body += '<rect x="' + tx + '" y="' + (yTop - 10) + '" width="8" height="' + (it.hPx + 10) + '" fill="#f8fafc" stroke="#334155" stroke-width="1.1" />';
        body += '<circle cx="' + (tx + 4) + '" cy="' + yTop + '" r="10" fill="none" stroke="#ef4444" stroke-width="1.4" />';
        // Magnifier circle
        const mcx = bx + 124, mcy = 68, mr = 38;
        const clipId = 'clip_267_' + idx + '_' + it.val;
        body += '<line x1="' + (tx + 14) + '" y1="' + yTop + '" x2="' + (mcx - mr) + '" y2="' + mcy + '" stroke="#64748b" stroke-width="1.2" />';
        body += '<defs><clipPath id="' + clipId + '"><circle cx="' + mcx + '" cy="' + mcy + '" r="' + mr + '" /></clipPath></defs>';
        body += '<circle cx="' + mcx + '" cy="' + mcy + '" r="' + mr + '" fill="#ffffff" stroke="#334155" stroke-width="1.6" />';
        let zoom = '';
        // Object edge inside zoom
        zoom += '<rect x="' + (mcx - mr) + '" y="' + mcy + '" width="' + (mr - 8) + '" height="' + mr + '" fill="' + it.fill + '" stroke="#78350f" stroke-width="1.3" />';
        // Zoomed vertical ruler strip
        const rx0 = mcx - 8;
        zoom += '<rect x="' + rx0 + '" y="' + (mcy - mr) + '" width="34" height="' + (mr * 2) + '" fill="#f8fafc" stroke="#334155" stroke-width="1.2" />';
        const span = it.max - it.min;
        for (let v = it.min; v <= it.max; v += 2) {
          const yy = mcy + ((it.val - v) / (span / 2)) * (mr * 0.65);
          const isMaj = v % 10 === 0;
          const isMid = v % 5 === 0;
          const tw = isMaj ? 11 : (isMid ? 8 : 5);
          zoom += '<line x1="' + rx0 + '" y1="' + PT.fmt(yy) + '" x2="' + (rx0 + tw) + '" y2="' + PT.fmt(yy) + '" stroke="#1e293b" stroke-width="' + (isMaj ? 1.4 : 0.8) + '" />';
          if (isMaj) {
            zoom += PT.text(rx0 + 22, yy, String(v), { fontSize: 10, weight: 'bold' });
          }
        }
        zoom += '<line x1="' + (mcx - mr) + '" y1="' + mcy + '" x2="' + rx0 + '" y2="' + mcy + '" stroke="#ef4444" stroke-width="1.4" />';
        body += '<g clip-path="url(#' + clipId + ')">' + zoom + '</g>';
        body += '<circle cx="' + mcx + '" cy="' + mcy + '" r="' + mr + '" fill="none" stroke="#334155" stroke-width="1.6" />';
        body += PT.text(bx + 28, 144, it.tag + ' ' + it.name, { fontSize: 12, weight: 'bold' });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0268 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0268",
    img_ids: ["IMG_0268"],
    strategy: "STD",
    defaultParams: {"m1":1,"cm1":30,"m2":1,"cm2":40},
    variationParams: {"m1":1,"cm1":20,"m2":1,"cm2":50},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const total = (params.m1 * 100 + params.cm1) + (params.m2 * 100 + params.cm2);
      const x0 = 20, totalW = 300;
      const scale = totalW / total;
      const w1 = (params.m1 * 100 + params.cm1) * scale;
      const w2 = (params.m2 * 100 + params.cm2) * scale;
      const wm1 = params.m1 * 100 * scale;
      const wm2 = params.m2 * 100 * scale;
      const wc1 = params.cm1 * scale;
      const wc2 = params.cm2 * scale;
      const w = 340, h = 178;
      let body = '';
      // Row 1
      body += PT.drawDashedArc(x0, 40, x0 + w1, 40, -34, params.m1 + ' m ' + params.cm1 + ' cm', { fontSize: 12, stroke: '#2563eb' });
      body += PT.drawDashedArc(x0 + w1, 40, x0 + totalW, 40, -34, params.m2 + ' m ' + params.cm2 + ' cm', { fontSize: 12, stroke: '#2563eb' });
      body += '<rect x="' + x0 + '" y="42" width="' + PT.fmt(w1) + '" height="22" fill="#fde047" stroke="#334155" stroke-width="1.3" />';
      body += '<rect x="' + PT.fmt(x0 + w1) + '" y="42" width="' + PT.fmt(w2) + '" height="22" fill="#a3e635" stroke="#334155" stroke-width="1.3" />';
      // Row 2
      const y2 = 114;
      body += PT.drawDashedArc(x0, y2, x0 + wm1, y2, -32, params.m1 + ' m', { fontSize: 12, stroke: '#2563eb' });
      body += PT.drawDashedArc(x0 + wm1, y2, x0 + wm1 + wm2, y2, -32, params.m2 + ' m', { fontSize: 12, stroke: '#2563eb' });
      body += PT.drawDashedArc(x0 + wm1 + wm2, y2, x0 + wm1 + wm2 + wc1, y2, -26, params.cm1 + ' cm', { fontSize: 10.5, stroke: '#2563eb' });
      body += PT.drawDashedArc(x0 + wm1 + wm2 + wc1, y2 + 24, x0 + totalW, y2 + 24, 26, params.cm2 + ' cm', { fontSize: 10.5, stroke: '#2563eb' });
      body += '<rect x="' + x0 + '" y="' + (y2 + 2) + '" width="' + PT.fmt(wm1) + '" height="22" fill="#fde047" stroke="#334155" stroke-width="1.3" />';
      body += '<rect x="' + PT.fmt(x0 + wm1) + '" y="' + (y2 + 2) + '" width="' + PT.fmt(wm2) + '" height="22" fill="#a3e635" stroke="#334155" stroke-width="1.3" />';
      body += '<rect x="' + PT.fmt(x0 + wm1 + wm2) + '" y="' + (y2 + 2) + '" width="' + PT.fmt(wc1) + '" height="22" fill="#fb923c" stroke="#334155" stroke-width="1.3" />';
      body += '<rect x="' + PT.fmt(x0 + wm1 + wm2 + wc1) + '" y="' + (y2 + 2) + '" width="' + PT.fmt(wc2) + '" height="22" fill="#ec4899" stroke="#334155" stroke-width="1.3" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0269 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0269",
    img_ids: ["IMG_0269"],
    strategy: "STD",
    defaultParams: {"len1":153,"label1":"1 m 53 cm","len2":260,"label2":"2 m 60 cm"},
    variationParams: {"len1":145,"label1":"1 m 45 cm","len2":230,"label2":"2 m 30 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const maxL = Math.max(params.len1, params.len2);
      const scale = 210 / maxL;
      const w = 340, h = 92;
      const drawRope = (y, len, col, lbl) => {
        const rw = len * scale;
        let s = '';
        s += '<rect x="18" y="' + (y - 4) + '" width="22" height="8" rx="3" fill="' + col + '" stroke="#1e293b" stroke-width="1.2" />';
        s += '<line x1="40" y1="' + y + '" x2="' + PT.fmt(40 + rw - 44) + '" y2="' + y + '" stroke="' + col + '" stroke-width="3" />';
        s += '<rect x="' + PT.fmt(40 + rw - 44) + '" y="' + (y - 4) + '" width="22" height="8" rx="3" fill="' + col + '" stroke="#1e293b" stroke-width="1.2" />';
        s += PT.text(260, y, lbl, { fontSize: 13, weight: 'bold', anchor: 'start' });
        return s;
      };
      let body = drawRope(28, params.len1, '#22c55e', params.label1) + drawRope(64, params.len2, '#3b82f6', params.label2);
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0270 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0270",
    img_ids: ["IMG_0270"],
    strategy: "A_테마교체",
    defaultParams: {"names":["현우","소진","아현"]},
    variationParams: {"names":["민준","서윤","지우"]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const names = params.names || ['현우', '소진', '아현'];
      const w = 348, h = 136;
      const shirts = ['#94a3b8', '#38bdf8', '#facc15'];
      let body = '';
      // Person 0: hand-to-body short span
      const cx0 = 58;
      body += PT.drawAvatar(cx0, 34, 18, { shirt: shirts[0], name: names[0] });
      body += '<line x1="' + (cx0 - 30) + '" y1="62" x2="' + (cx0 - 12) + '" y2="48" stroke="#ef4444" stroke-width="2.2" />';
      body += '<line x1="' + (cx0 - 34) + '" y1="58" x2="' + (cx0 - 26) + '" y2="66" stroke="#ef4444" stroke-width="2" />';
      body += '<line x1="' + (cx0 - 16) + '" y1="44" x2="' + (cx0 - 8) + '" y2="52" stroke="#ef4444" stroke-width="2" />';
      // Person 1: full arm span (~1 m)
      const cx1 = 174;
      body += '<line x1="' + (cx1 - 46) + '" y1="54" x2="' + (cx1 + 46) + '" y2="54" stroke="#38bdf8" stroke-width="8" stroke-linecap="round" />';
      body += PT.drawAvatar(cx1, 34, 18, { shirt: shirts[1], name: names[1] });
      body += '<line x1="' + (cx1 - 48) + '" y1="54" x2="' + (cx1 + 48) + '" y2="54" stroke="#ef4444" stroke-width="2.2" />';
      body += '<line x1="' + (cx1 - 48) + '" y1="48" x2="' + (cx1 - 48) + '" y2="60" stroke="#ef4444" stroke-width="2" />';
      body += '<line x1="' + (cx1 + 48) + '" y1="48" x2="' + (cx1 + 48) + '" y2="60" stroke="#ef4444" stroke-width="2" />';
      // Person 2: tiny hand span
      const cx2 = 290;
      body += PT.drawAvatar(cx2, 34, 18, { shirt: shirts[2], name: names[2] });
      body += '<line x1="' + (cx2 + 24) + '" y1="42" x2="' + (cx2 + 38) + '" y2="42" stroke="#ef4444" stroke-width="2.2" />';
      body += '<line x1="' + (cx2 + 24) + '" y1="36" x2="' + (cx2 + 24) + '" y2="48" stroke="#ef4444" stroke-width="2" />';
      body += '<line x1="' + (cx2 + 38) + '" y1="36" x2="' + (cx2 + 38) + '" y2="48" stroke="#ef4444" stroke-width="2" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0271 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0271",
    img_ids: ["IMG_0271"],
    strategy: "B_기하단순화",
    defaultParams: {"units":4,"unitLabel":"1 m","barFill":"#86efac"},
    variationParams: {"units":5,"unitLabel":"1 m","barFill":"#93c5fd"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const units = params.units || 4;
      const uw = 68, x0 = 20;
      const w = x0 * 2 + units * uw;
      const h = 108;
      let body = '';
      // Reference 1 m geometric rod above first unit
      body += '<rect x="' + x0 + '" y="16" width="' + uw + '" height="14" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4" />';
      body += PT.text(x0 + uw / 2, 23, params.unitLabel || '1 m', { fontSize: 10, weight: 'bold', fill: '#ffffff' });
      // Target geometric bar spanning N units
      body += '<rect x="' + x0 + '" y="46" width="' + (units * uw) + '" height="24" rx="10" fill="' + params.barFill + '" stroke="#15803d" stroke-width="1.8" />';
      // Baseline with unit ticks
      body += '<line x1="' + x0 + '" y1="86" x2="' + (x0 + units * uw) + '" y2="86" stroke="#78350f" stroke-width="1.6" />';
      for (let i = 0; i <= units; i++) {
        const tx = x0 + i * uw;
        body += '<line x1="' + tx + '" y1="79" x2="' + tx + '" y2="93" stroke="#78350f" stroke-width="1.6" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0272 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0272",
    img_ids: ["IMG_0272"],
    strategy: "B_기하단순화",
    defaultParams: {"label":"190 cm","color":"#d97706"},
    variationParams: {"label":"175 cm","color":"#0284c7"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 340, h = 88;
      let body = '';
      body += PT.drawDashedArc(22, 54, 318, 54, -40, params.label, { fontSize: 15, stroke: '#2563eb' });
      body += '<rect x="22" y="54" width="296" height="12" rx="6" fill="#fef3c7" stroke="' + params.color + '" stroke-width="1.8" />';
      for (let x = 32; x < 312; x += 14) {
        body += '<line x1="' + x + '" y1="54" x2="' + (x + 6) + '" y2="66" stroke="' + params.color + '" stroke-width="1.4" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0273 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0273",
    img_ids: ["IMG_0273"],
    strategy: "A_테마교체",
    defaultParams: {"people":[{"name":"아진","text":"805 cm","shirt":"#f472b6"},{"name":"현민","text":"7 m 92 cm","shirt":"#60a5fa"}]},
    variationParams: {"people":[{"name":"서진","text":"615 cm","shirt":"#34d399"},{"name":"우진","text":"6 m 8 cm","shirt":"#fbbf24"}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const people = params.people || [];
      const colW = 148, pad = 16;
      const w = pad * 2 + people.length * colW;
      const h = 148;
      let body = '';
      people.forEach((p, i) => {
        const cx = pad + i * colW + colW / 2;
        body += PT.drawSpeechBubble(cx, 12, 114, 38, [p.text], { fontSize: 15, weight: 'bold', rx: 18 });
        body += PT.drawAvatar(cx, 82, 19, { shirt: p.shirt, name: p.name });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0274 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0274",
    img_ids: ["IMG_0274"],
    strategy: "B_기하단순화",
    defaultParams: {"totalVal":215,"segments":[{"len":70,"fill":"#fde047","label":"책"},{"len":80,"fill":"#818cf8","label":"우산"},{"len":65,"fill":"#f9a8d4","label":"가방"}]},
    variationParams: {"totalVal":185,"segments":[{"len":55,"fill":"#86efac","label":"책"},{"len":75,"fill":"#38bdf8","label":"우산"},{"len":55,"fill":"#fdba74","label":"가방"}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const segs = params.segments || [];
      const total = params.totalVal || 215;
      const rx = 18, rw = 290, padL = 10, padR = 26;
      const usable = rw - padL - padR;
      const x0 = rx + padL;
      const xEnd = x0 + usable;
      const w = 360, h = 114;
      let body = '';
      let curX = x0;
      segs.forEach((sg) => {
        const sw = (sg.len / total) * usable;
        body += '<rect x="' + PT.fmt(curX) + '" y="22" width="' + PT.fmt(sw) + '" height="30" rx="4" fill="' + sg.fill + '" stroke="#334155" stroke-width="1.5" />';
        body += PT.text(curX + sw / 2, 37, sg.label, { fontSize: 11, weight: 'bold' });
        curX += sw;
      });
      // Tape measure strip with 0 and totalVal ticks
      body += '<rect x="' + rx + '" y="58" width="' + rw + '" height="28" fill="#f8fafc" stroke="#334155" stroke-width="1.4" />';
      const nTicks = 24;
      for (let i = 0; i <= nTicks; i++) {
        const tx = x0 + (i / nTicks) * (usable + 16);
        const maj = i % 4 === 0;
        body += '<line x1="' + PT.fmt(tx) + '" y1="58" x2="' + PT.fmt(tx) + '" y2="' + (maj ? 70 : 65) + '" stroke="#1e293b" stroke-width="' + (maj ? 1.3 : 0.8) + '" />';
      }
      body += '<line x1="' + PT.fmt(x0) + '" y1="52" x2="' + PT.fmt(x0) + '" y2="72" stroke="#dc2626" stroke-width="1.4" />';
      body += '<line x1="' + PT.fmt(xEnd) + '" y1="52" x2="' + PT.fmt(xEnd) + '" y2="72" stroke="#dc2626" stroke-width="1.4" />';
      body += PT.text(x0, 78, '0', { fontSize: 10, weight: 'bold' });
      body += PT.text(xEnd, 78, String(total), { fontSize: 10, weight: 'bold', fill: '#dc2626' });
      // Coil on right
      body += '<ellipse cx="' + (rx + rw + 16) + '" cy="80" rx="18" ry="11" fill="#f1f5f9" stroke="#334155" stroke-width="1.4" />';
      body += '<ellipse cx="' + (rx + rw + 16) + '" cy="80" rx="10" ry="6" fill="#ffffff" stroke="#64748b" stroke-width="1.1" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0275 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0275",
    img_ids: ["IMG_0275"],
    strategy: "STD",
    defaultParams: {"leftLabel":"13 m 8 cm","rightLabel":"14 m 21 cm"},
    variationParams: {"leftLabel":"12 m 15 cm","rightLabel":"15 m 32 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 340, h = 114;
      const x0 = 20, xm = 166, x1 = 320, y = 56;
      let body = '';
      body += PT.drawDashedArc(x0, y, xm, y, -38, params.leftLabel, { fontSize: 13 });
      body += PT.drawDashedArc(xm, y, x1, y, -38, params.rightLabel, { fontSize: 13 });
      body += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="#1e293b" stroke-width="2" />';
      body += '<line x1="' + x0 + '" y1="' + (y - 5) + '" x2="' + x0 + '" y2="' + (y + 5) + '" stroke="#1e293b" stroke-width="1.6" />';
      body += '<line x1="' + xm + '" y1="' + (y - 5) + '" x2="' + xm + '" y2="' + (y + 5) + '" stroke="#1e293b" stroke-width="1.6" />';
      body += '<line x1="' + x1 + '" y1="' + (y - 5) + '" x2="' + x1 + '" y2="' + (y + 5) + '" stroke="#1e293b" stroke-width="1.6" />';
      // Bottom total dashed arc + blank boxes
      body += '<path d="M' + x0 + ' ' + y + ' Q170 116 ' + x1 + ' ' + y + '" fill="none" stroke="#334155" stroke-width="1.3" stroke-dasharray="4,3" />';
      body += '<rect x="108" y="76" width="124" height="28" fill="#ffffff" />';
      body += PT.drawCard(112, 78, 30, 24, '', { rx: 2, stroke: '#334155' });
      body += PT.text(154, 90, 'm', { fontSize: 14, weight: 'bold' });
      body += PT.drawCard(168, 78, 30, 24, '', { rx: 2, stroke: '#334155' });
      body += PT.text(214, 90, 'cm', { fontSize: 14, weight: 'bold' });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0276 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0276",
    img_ids: ["IMG_0276"],
    strategy: "B_기하단순화",
    defaultParams: {"intervals":10,"unitIntervals":2,"unitLabel":"1 m"},
    variationParams: {"intervals":8,"unitIntervals":2,"unitLabel":"1 m"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.intervals || 10;
      const u = params.unitIntervals || 2;
      const x0 = 32, x1 = 328, yLine = 68;
      const step = (x1 - x0) / n;
      const w = 360, h = 110;
      let body = '';
      // Flags at start and end
      body += PT.drawIcon('flag', x0, 46, 30, { color: '#f97316' });
      body += PT.drawIcon('flag', x1, 46, 30, { color: '#f97316' });
      // Geometric walker on first interval
      const wx = x0 + step * 0.9;
      body += '<circle cx="' + PT.fmt(wx) + '" cy="28" r="7" fill="#fde68a" stroke="#334155" stroke-width="1.4" />';
      body += '<rect x="' + PT.fmt(wx - 5) + '" y="36" width="10" height="16" rx="3" fill="#38bdf8" stroke="#334155" stroke-width="1.3" />';
      body += '<line x1="' + PT.fmt(wx - 2) + '" y1="52" x2="' + PT.fmt(x0 + 4) + '" y2="' + (yLine - 2) + '" stroke="#334155" stroke-width="2.4" stroke-linecap="round" />';
      body += '<line x1="' + PT.fmt(wx + 2) + '" y1="52" x2="' + PT.fmt(x0 + step) + '" y2="' + (yLine - 2) + '" stroke="#334155" stroke-width="2.4" stroke-linecap="round" />';
      // Baseline + ticks
      body += '<line x1="' + x0 + '" y1="' + yLine + '" x2="' + x1 + '" y2="' + yLine + '" stroke="#334155" stroke-width="1.8" />';
      for (let i = 0; i <= n; i++) {
        const tx = x0 + i * step;
        body += '<line x1="' + PT.fmt(tx) + '" y1="' + (yLine - 5) + '" x2="' + PT.fmt(tx) + '" y2="' + (yLine + 5) + '" stroke="#334155" stroke-width="1.4" />';
      }
      body += PT.drawDashedArc(x0, yLine + 6, x0 + u * step, yLine + 6, 26, params.unitLabel, { fontSize: 12, stroke: '#2563eb' });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0277 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0277",
    img_ids: ["IMG_0277"],
    strategy: "B_기하단순화",
    defaultParams: {"heightVal":180,"minZoom":170,"maxZoom":190},
    variationParams: {"heightVal":175,"minZoom":165,"maxZoom":185},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 260, h = 176;
      const bx = 24, by = 28, bw = 82, bh = 132;
      let body = '';
      // Clean geometric wardrobe
      body += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="3" fill="#fde68a" stroke="#92400e" stroke-width="2" />';
      body += '<line x1="' + (bx + bw / 2) + '" y1="' + by + '" x2="' + (bx + bw / 2) + '" y2="' + (by + bh - 26) + '" stroke="#92400e" stroke-width="1.4" />';
      body += '<line x1="' + bx + '" y1="' + (by + bh - 26) + '" x2="' + (bx + bw) + '" y2="' + (by + bh - 26) + '" stroke="#92400e" stroke-width="1.4" />';
      body += '<circle cx="' + (bx + bw / 2 - 7) + '" cy="' + (by + 56) + '" r="3" fill="#78350f" />';
      body += '<circle cx="' + (bx + bw / 2 + 7) + '" cy="' + (by + 56) + '" r="3" fill="#78350f" />';
      // Vertical tape
      const tx = bx + bw + 6;
      body += '<rect x="' + tx + '" y="' + (by - 12) + '" width="10" height="' + (bh + 12) + '" fill="#f8fafc" stroke="#334155" stroke-width="1.2" />';
      body += '<circle cx="' + (tx + 5) + '" cy="' + by + '" r="10" fill="none" stroke="#ef4444" stroke-width="1.5" />';
      // Magnifier
      const mcx = 196, mcy = 68, mr = 46;
      const clipId = 'clip_277_' + params.heightVal;
      body += '<line x1="' + (tx + 15) + '" y1="' + by + '" x2="' + (mcx - mr) + '" y2="' + mcy + '" stroke="#64748b" stroke-width="1.3" />';
      body += '<defs><clipPath id="' + clipId + '"><circle cx="' + mcx + '" cy="' + mcy + '" r="' + mr + '" /></clipPath></defs>';
      body += '<circle cx="' + mcx + '" cy="' + mcy + '" r="' + mr + '" fill="#ffffff" stroke="#334155" stroke-width="1.8" />';
      let zoom = '';
      zoom += '<rect x="' + (mcx - mr) + '" y="' + mcy + '" width="' + (mr - 10) + '" height="' + mr + '" fill="#fde68a" stroke="#92400e" stroke-width="1.5" />';
      const rx0 = mcx - 10;
      zoom += '<rect x="' + rx0 + '" y="' + (mcy - mr) + '" width="42" height="' + (mr * 2) + '" fill="#f8fafc" stroke="#334155" stroke-width="1.3" />';
      const span = params.maxZoom - params.minZoom;
      for (let v = params.minZoom; v <= params.maxZoom; v += 1) {
        const yy = mcy + ((params.heightVal - v) / (span / 2)) * (mr * 0.72);
        const isMaj = v % 10 === 0;
        const isMid = v % 5 === 0;
        const tw = isMaj ? 14 : (isMid ? 10 : 6);
        zoom += '<line x1="' + rx0 + '" y1="' + PT.fmt(yy) + '" x2="' + (rx0 + tw) + '" y2="' + PT.fmt(yy) + '" stroke="#1e293b" stroke-width="' + (isMaj ? 1.5 : 0.8) + '" />';
        if (isMaj) {
          zoom += PT.text(rx0 + 28, yy, String(v), { fontSize: 11, weight: 'bold' });
        }
      }
      zoom += '<line x1="' + (mcx - mr) + '" y1="' + mcy + '" x2="' + rx0 + '" y2="' + mcy + '" stroke="#ef4444" stroke-width="1.5" />';
      body += '<g clip-path="url(#' + clipId + ')">' + zoom + '</g>';
      body += '<circle cx="' + mcx + '" cy="' + mcy + '" r="' + mr + '" fill="none" stroke="#334155" stroke-width="1.8" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0278 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0278",
    img_ids: ["IMG_0278"],
    strategy: "B_기하단순화",
    defaultParams: {"seg1":"10 m 54 cm","seg2":"8 m 23 cm"},
    variationParams: {"seg1":"12 m 35 cm","seg2":"7 m 42 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 340, h = 136;
      const p0 = [48, 102], p1 = [188, 76], p2 = [286, 26];
      let body = '';
      // Start hoop circle + stick
      body += '<circle cx="' + p0[0] + '" cy="' + (p0[1] - 16) + '" r="16" fill="none" stroke="#3b82f6" stroke-width="3" />';
      body += '<line x1="' + (p0[0] - 24) + '" y1="' + (p0[1] - 28) + '" x2="' + (p0[0] + 4) + '" y2="' + (p0[1] - 12) + '" stroke="#64748b" stroke-width="2.2" />';
      // Path segments
      body += '<polyline points="' + p0.join(',') + ' ' + p1.join(',') + ' ' + p2.join(',') + '" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="5,4" />';
      body += '<circle cx="' + p0[0] + '" cy="' + p0[1] + '" r="3.5" fill="#1e293b" />';
      body += '<circle cx="' + p1[0] + '" cy="' + p1[1] + '" r="3.5" fill="#1e293b" />';
      body += '<circle cx="' + p2[0] + '" cy="' + p2[1] + '" r="3.5" fill="#1e293b" />';
      body += PT.drawIcon('flag', p2[0] + 8, p2[1] - 10, 26, { color: '#ef4444' });
      body += PT.haloText(124, 108, params.seg1, { fontSize: 13, weight: 'bold' });
      body += PT.haloText(256, 66, params.seg2, { fontSize: 13, weight: 'bold' });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0279 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0279",
    img_ids: ["IMG_0279"],
    strategy: "STD",
    defaultParams: {"leftVal":235,"totalVal":570,"leftLabel":"2 m 35 cm","totalLabel":"5 m 70 cm"},
    variationParams: {"leftVal":245,"totalVal":680,"leftLabel":"2 m 45 cm","totalLabel":"6 m 80 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const x0 = 20, totalW = 300;
      const w1 = (params.leftVal / params.totalVal) * totalW;
      const w = 340, h = 132;
      let body = '';
      // Top arcs
      body += PT.drawDashedArc(x0, 48, x0 + w1, 48, -32, params.leftLabel, { fontSize: 13, stroke: '#2563eb' });
      // Right blank box label above right segment
      const rmx = x0 + w1 + (totalW - w1) / 2;
      body += PT.drawDashedArc(x0 + w1, 48, x0 + totalW, 48, -28, '', { stroke: '#2563eb' });
      body += PT.drawCard(rmx - 56, 12, 26, 22, '', { rx: 2, stroke: '#475569' });
      body += PT.text(rmx - 18, 23, 'm', { fontSize: 13, weight: 'bold' });
      body += PT.drawCard(rmx - 4, 12, 26, 22, '', { rx: 2, stroke: '#475569' });
      body += PT.text(rmx + 36, 23, 'cm', { fontSize: 13, weight: 'bold' });
      // Bars
      body += '<rect x="' + x0 + '" y="50" width="' + PT.fmt(w1) + '" height="24" fill="#fde047" stroke="#334155" stroke-width="1.4" />';
      body += '<rect x="' + PT.fmt(x0 + w1) + '" y="50" width="' + PT.fmt(totalW - w1) + '" height="24" fill="#a3e635" stroke="#334155" stroke-width="1.4" />';
      // Bottom total arc
      body += PT.drawDashedArc(x0, 76, x0 + totalW, 76, 44, params.totalLabel, { fontSize: 14, stroke: '#2563eb' });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0280 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0280",
    img_ids: ["IMG_0280"],
    strategy: "STD",
    defaultParams: {"clocks":[{"h":3,"m":40},{"h":4,"m":40}]},
    variationParams: {"clocks":[{"h":2,"m":35},{"h":3,"m":35}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const clocks = params.clocks || [];
      const r = 56, gap = 28, pad = 16;
      const w = pad * 2 + clocks.length * (r * 2) + (clocks.length - 1) * gap;
      const h = r * 2 + pad * 2;
      let body = '';
      clocks.forEach((c, i) => {
        const cx = pad + r + i * (r * 2 + gap);
        body += PT.drawAnalogClock(cx, pad + r, r, c.h, c.m);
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0281 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0281",
    img_ids: ["IMG_0281"],
    strategy: "STD",
    defaultParams: {"digital":"12:46","h":5,"m":52},
    variationParams: {"digital":"11:38","h":4,"m":47},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 310, h = 136;
      let body = '';
      body += PT.drawDigitalClock(16, 40, 126, 56, params.digital);
      body += PT.drawAnalogClock(232, 68, 56, params.h, params.m);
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0282 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0282",
    img_ids: ["IMG_0282"],
    strategy: "A_테마교체",
    defaultParams: {"people":[{"name":"희진","lines":["긴바늘은 4에서 작은","눈금 1칸을 더 간 곳을","가리키고 있어."],"shirt":"#f472b6"},{"name":"찬영","lines":["짧은바늘은 9와 10","사이를 가리키고 있네."],"shirt":"#60a5fa"}]},
    variationParams: {"people":[{"name":"유나","lines":["긴바늘은 7에서 작은","눈금 2칸을 더 간 곳을","가리키고 있어."],"shirt":"#a78bfa"},{"name":"민재","lines":["짧은바늘은 3과 4","사이를 가리키고 있네."],"shirt":"#34d399"}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const people = params.people || [];
      const colW = 166, pad = 12;
      const w = pad * 2 + people.length * colW;
      const h = 178;
      let body = '';
      people.forEach((p, i) => {
        const cx = pad + i * colW + colW / 2;
        body += PT.drawSpeechBubble(cx, 10, 152, 66, p.lines, { fontSize: 12, lineHeight: 16 });
        body += PT.drawAvatar(cx, 114, 18, { shirt: p.shirt, name: p.name });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0283 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0283",
    img_ids: ["IMG_0283"],
    strategy: "STD",
    defaultParams: {"h":4,"m":50},
    variationParams: {"h":7,"m":45},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 60, pad = 14;
      return PT.svgWrap(r * 2 + pad * 2, r * 2 + pad * 2, PT.drawAnalogClock(pad + r, pad + r, r, params.h, params.m));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0284 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0284",
    img_ids: ["IMG_0284"],
    strategy: "STD",
    defaultParams: {"c1":{"h":1,"m":0},"c2":{"h":2,"m":0},"c3":{"h":2,"m":20}},
    variationParams: {"c1":{"h":3,"m":0},"c2":{"h":4,"m":0},"c3":{"h":4,"m":25}},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 46, gap = 42, pad = 14;
      const w = pad * 2 + 3 * (r * 2) + 2 * gap;
      const h = r * 2 + pad * 2;
      const cy = pad + r;
      let body = '';
      const xs = [pad + r, pad + r * 3 + gap, pad + r * 5 + gap * 2];
      body += PT.drawAnalogClock(xs[0], cy, r, params.c1.h, params.c1.m);
      body += PT.drawAnalogClock(xs[1], cy, r, params.c2.h, params.c2.m, { faceFill: '#fca5a5' });
      body += PT.drawAnalogClock(xs[2], cy, r, params.c3.h, params.c3.m, { sector: { startMin: 0, endMin: params.c3.m, fill: '#fde68a' } });
      // Arrows
      [xs[0] + r + 8, xs[1] + r + 8].forEach((ax) => {
        body += '<polygon points="' + ax + ',' + (cy - 5) + ' ' + (ax + 15) + ',' + (cy - 5) + ' ' + (ax + 15) + ',' + (cy - 10) + ' ' + (ax + 26) + ',' + cy + ' ' + (ax + 15) + ',' + (cy + 10) + ' ' + (ax + 15) + ',' + (cy + 5) + ' ' + ax + ',' + (cy + 5) + '" fill="#94a3b8" stroke="#334155" stroke-width="1.2" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0285 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0285",
    img_ids: ["IMG_0285"],
    strategy: "STD",
    defaultParams: {"h":3,"m":51},
    variationParams: {"h":6,"m":42},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 60, pad = 14;
      return PT.svgWrap(r * 2 + pad * 2, r * 2 + pad * 2, PT.drawAnalogClock(pad + r, pad + r, r, params.h, params.m));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0286 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0286",
    img_ids: ["IMG_0286"],
    strategy: "STD",
    defaultParams: {"digital":"2:55","h":10,"m":20},
    variationParams: {"digital":"4:45","h":8,"m":15},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 310, h = 136;
      let body = '';
      body += PT.drawDigitalClock(16, 40, 126, 56, params.digital);
      body += PT.drawAnalogClock(232, 68, 56, params.h, params.m);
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0287 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0287",
    img_ids: ["IMG_0287"],
    strategy: "STD",
    defaultParams: {"h":6,"m":17},
    variationParams: {"h":4,"m":23},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 64, pad = 14;
      return PT.svgWrap(r * 2 + pad * 2, r * 2 + pad * 2, PT.drawAnalogClock(pad + r, pad + r, r, params.h, params.m, { mirror: true }));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0288 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0288",
    img_ids: ["IMG_0288"],
    strategy: "STD",
    defaultParams: {"h":6,"m":45},
    variationParams: {"h":8,"m":50},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 60, pad = 14;
      return PT.svgWrap(r * 2 + pad * 2, r * 2 + pad * 2, PT.drawAnalogClock(pad + r, pad + r, r, params.h, params.m));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0289 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0289",
    img_ids: ["IMG_0289"],
    strategy: "A_테마교체",
    defaultParams: {"people":[{"name":"민희","lines":["나는 오늘 아침 8시","5분 전에 일어났어."],"shirt":"#f9a8d4"},{"name":"승원","lines":["나는 오늘 아침 7시","50분에 일어났어."],"shirt":"#4ade80"}]},
    variationParams: {"people":[{"name":"지아","lines":["나는 오늘 아침 7시","10분 전에 일어났어."],"shirt":"#fbbf24"},{"name":"도현","lines":["나는 오늘 아침 6시","45분에 일어났어."],"shirt":"#60a5fa"}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const people = params.people || [];
      const colW = 162, pad = 12;
      const w = pad * 2 + people.length * colW;
      const h = 166;
      let body = '';
      people.forEach((p, i) => {
        const cx = pad + i * colW + colW / 2;
        body += PT.drawSpeechBubble(cx, 10, 148, 54, p.lines, { fontSize: 12.5, lineHeight: 17 });
        body += PT.drawAvatar(cx, 102, 18, { shirt: p.shirt, name: p.name });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0290 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0290",
    img_ids: ["IMG_0290"],
    strategy: "STD",
    defaultParams: {"clocks":[{"h":2,"m":25},{"h":4,"m":20}]},
    variationParams: {"clocks":[{"h":1,"m":15},{"h":3,"m":30}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const clocks = params.clocks || [];
      const r = 56, gap = 28, pad = 16;
      const w = pad * 2 + clocks.length * (r * 2) + (clocks.length - 1) * gap;
      const h = r * 2 + pad * 2;
      let body = '';
      clocks.forEach((c, i) => {
        const cx = pad + r + i * (r * 2 + gap);
        body += PT.drawAnalogClock(cx, pad + r, r, c.h, c.m);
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0291 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0291",
    img_ids: ["IMG_0291"],
    strategy: "B_기하단순화",
    defaultParams: {"slices":[{"start":22,"end":8,"label":["잠"],"fill":"#c4b5fd"},{"start":8,"end":10,"label":["세수 및","아침"],"fill":"#fde68a","outside":true},{"start":10,"end":12,"label":["운동"],"fill":"#7dd3fc"},{"start":12,"end":13,"label":["점심"],"fill":"#fda4af"},{"start":13,"end":18,"label":["미술관","관람"],"fill":"#fcd34d"},{"start":18,"end":20,"label":["저녁 및","휴식"],"fill":"#fca5a5"},{"start":20,"end":22,"label":["독서"],"fill":"#bef264"}]},
    variationParams: {"slices":[{"start":22,"end":7,"label":["잠"],"fill":"#ddd6fe"},{"start":7,"end":9,"label":["아침"],"fill":"#fde68a"},{"start":9,"end":12,"label":["공부"],"fill":"#93c5fd"},{"start":12,"end":13,"label":["점심"],"fill":"#fda4af"},{"start":13,"end":17,"label":["공원","산책"],"fill":"#bbf7d0"},{"start":17,"end":20,"label":["저녁 및","휴식"],"fill":"#fed7aa"},{"start":20,"end":22,"label":["독서"],"fill":"#a5f3fc"}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const cx = 132, cy = 126, r = 92;
      const w = 286, h = 252;
      let body = '';
      const ang = (hr) => ((hr * 15 - 90) * Math.PI) / 180;
      (params.slices || []).forEach((s) => {
        const span = (s.end - s.start + 24) % 24 || 24;
        const a1 = ang(s.start), a2 = ang(s.start + span);
        const large = span > 12 ? 1 : 0;
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        body += '<path d="M' + cx + ' ' + cy + ' L' + PT.fmt(x1) + ' ' + PT.fmt(y1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + PT.fmt(x2) + ' ' + PT.fmt(y2) + ' Z" fill="' + s.fill + '" stroke="#475569" stroke-width="1.2" />';
        const midA = ang(s.start + span / 2);
        if (s.outside) {
          const sx = cx + r * 0.72 * Math.cos(midA), sy = cy + r * 0.72 * Math.sin(midA);
          const ox = cx + (r + 38) * Math.cos(midA), oy = cy + (r + 30) * Math.sin(midA);
          body += '<line x1="' + PT.fmt(sx) + '" y1="' + PT.fmt(sy) + '" x2="' + PT.fmt(ox - 16) + '" y2="' + PT.fmt(oy) + '" stroke="#334155" stroke-width="1.3" />';
          body += PT.multilineText(ox + 12, oy, s.label, { fontSize: 11, weight: 'bold', lineHeight: 13 });
        } else {
          const dist = span <= 1.5 ? r * 0.72 : (span <= 2.5 ? r * 0.65 : r * 0.56);
          const lx = cx + dist * Math.cos(midA), ly = cy + dist * Math.sin(midA);
          const lblLines = (span <= 1.5 && s.label.length === 1 && s.label[0].length === 2) ? [s.label[0][0], s.label[0][1]] : s.label;
          body += PT.multilineText(lx, ly, lblLines, { fontSize: span <= 1.5 ? 10 : 12.5, weight: 'bold', lineHeight: span <= 1.5 ? 12 : 14 });
        }
      });
      body += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#1e293b" />';
      // 24 hour labels around outside (12 at top, 1..12 right, 1..11 left)
      for (let hr = 0; hr < 24; hr++) {
        const a = ang(hr);
        const lbl = hr % 12 === 0 ? 12 : (hr % 12);
        const lx = cx + (r + 14) * Math.cos(a), ly = cy + (r + 14) * Math.sin(a);
        body += PT.text(lx, ly, String(lbl), { fontSize: 10.5, weight: hr % 6 === 0 ? 'bold' : 'normal', fill: '#334155' });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0292 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0292",
    img_ids: ["IMG_0292"],
    strategy: "STD",
    defaultParams: {"h":1,"m":35},
    variationParams: {"h":2,"m":40},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 60, pad = 14;
      return PT.svgWrap(r * 2 + pad * 2, r * 2 + pad * 2, PT.drawAnalogClock(pad + r, pad + r, r, params.h, params.m));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0293 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0293",
    img_ids: ["IMG_0293"],
    strategy: "STD",
    defaultParams: {"h":7,"m":10},
    variationParams: {"h":8,"m":15},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 60, pad = 14;
      return PT.svgWrap(r * 2 + pad * 2, r * 2 + pad * 2, PT.drawAnalogClock(pad + r, pad + r, r, params.h, params.m));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0294 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0294",
    img_ids: ["IMG_0294"],
    strategy: "STD",
    defaultParams: {"h":5,"m":50},
    variationParams: {"h":9,"m":55},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 60, pad = 14;
      return PT.svgWrap(r * 2 + pad * 2, r * 2 + pad * 2, PT.drawAnalogClock(pad + r, pad + r, r, params.h, params.m));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0295 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0295",
    img_ids: ["IMG_0295"],
    strategy: "B_기하단순화",
    defaultParams: {"h":6,"m":5,"trainColor":"#2563eb"},
    variationParams: {"h":8,"m":10,"trainColor":"#059669"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 310, h = 144;
      let body = '';
      // Clean geometric high-speed train silhouette (no trademark/brand)
      body += '<rect x="14" y="108" width="168" height="8" rx="3" fill="#cbd5e1" />';
      body += '<path d="M24 106 Q28 74 68 72 L176 72 L176 106 Z" fill="#f8fafc" stroke="#334155" stroke-width="1.8" />';
      body += '<path d="M36 92 L176 92 L176 100 L30 100 Z" fill="' + params.trainColor + '" />';
      body += '<polygon points="48,76 72,76 68,86 42,86" fill="#38bdf8" stroke="#334155" stroke-width="1.2" />';
      for (let i = 0; i < 4; i++) {
        body += '<rect x="' + (82 + i * 22) + '" y="78" width="16" height="10" rx="2" fill="#bae6fd" stroke="#334155" stroke-width="1.1" />';
      }
      // Analog clock on right
      body += PT.drawAnalogClock(242, 72, 54, params.h, params.m);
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0296 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0296",
    img_ids: ["IMG_0296"],
    strategy: "STD",
    defaultParams: {"h":4,"m":10},
    variationParams: {"h":5,"m":5},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 60, pad = 14;
      return PT.svgWrap(r * 2 + pad * 2, r * 2 + pad * 2, PT.drawAnalogClock(pad + r, pad + r, r, params.h, params.m));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0297 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0297",
    img_ids: ["IMG_0297"],
    strategy: "STD",
    defaultParams: {"values":["6","12","","","30","36","","","54"],"fills":["#fdba74","#d6c29f","#ffffff","#ffffff","#fde047","#0ea5e9","#ffffff","#ffffff","#a8a29e"]},
    variationParams: {"values":["7","14","","","35","42","","","63"],"fills":["#fca5a5","#fde68a","#ffffff","#ffffff","#86efac","#38bdf8","#ffffff","#ffffff","#c4b5fd"]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const vals = params.values || [];
      const fills = params.fills || [];
      const n = vals.length || 9;
      const cx = 110, cy = 118, r = 86;
      const w = 220, h = 218;
      let body = '';
      // Top clockwise curved arrow
      body += '<path d="M90 18 Q110 10 132 19" fill="none" stroke="#db2777" stroke-width="2.6" />';
      body += '<polygon points="138,22 127,13 128,24" fill="#db2777" />';
      for (let i = 0; i < n; i++) {
        const a1 = ((-90 + i * (360 / n)) * Math.PI) / 180;
        const a2 = ((-90 + (i + 1) * (360 / n)) * Math.PI) / 180;
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        body += '<path d="M' + cx + ' ' + cy + ' L' + PT.fmt(x1) + ' ' + PT.fmt(y1) + ' A' + r + ' ' + r + ' 0 0 1 ' + PT.fmt(x2) + ' ' + PT.fmt(y2) + ' Z" fill="' + (fills[i] || '#ffffff') + '" stroke="#334155" stroke-width="1.3" />';
        if (vals[i] !== '') {
          const mid = (a1 + a2) / 2;
          body += PT.text(cx + r * 0.68 * Math.cos(mid), cy + r * 0.68 * Math.sin(mid), String(vals[i]), { fontSize: 16, weight: 'bold' });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0298 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0298",
    img_ids: ["IMG_0298"],
    strategy: "STD",
    defaultParams: {"op":"×","size":7,"zoomSize":5},
    variationParams: {"op":"×","size":7,"zoomSize":4},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.size || 7;
      const op = params.op || '×';
      const hlSet = new Set((params.highlight || []).map(p => p[0] + ',' + p[1]));
      const zCell = 25;
      const zGrid = (params.zoomSize + 1) * zCell;
      const inset = 6 + Math.ceil(zGrid * (Math.SQRT1_2 - 0.5));
      const cell = 24, ox = inset, oy = inset;
      const baseOx = Math.ceil((ox - 2 + zGrid / 2) + (zGrid * Math.SQRT1_2 + 2) + 16);
      const baseOy = oy;
      const w = baseOx + (n + 1) * cell + 8;
      const h = oy * 2 + (n + 1) * cell + 8;
      let body = '';
      for (let r = 0; r <= n; r++) {
        for (let c = 0; c <= n; c++) {
          const x = baseOx + c * cell, y = baseOy + r * cell;
          body += '<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell + '" fill="#ffffff" stroke="#d9f99d" stroke-width="1" />';
          const v = (r === 0 && c === 0) ? op : (r === 0 ? c : (c === 0 ? r : (op === '+' ? r + c : r * c)));
          body += PT.text(x + cell / 2, y + cell / 2, String(v), { fontSize: 11, fill: '#94a3b8' });
        }
      }
      const zcx = ox - 2 + zGrid / 2;
      const zcy = oy - 2 + zGrid / 2;
      const zr = zGrid * Math.SQRT1_2 + 2;
      const clipId = 'clip_298_' + params.zoomSize + '_' + (params.highlight ? 'hl' : 'std');
      body += '<defs><clipPath id="' + clipId + '"><circle cx="' + PT.fmt(zcx) + '" cy="' + PT.fmt(zcy) + '" r="' + PT.fmt(zr) + '" /></clipPath></defs>';
      let inner = '<circle cx="' + PT.fmt(zcx) + '" cy="' + PT.fmt(zcy) + '" r="' + PT.fmt(zr) + '" fill="#ffffff" />';
      for (let r = 0; r <= params.zoomSize; r++) {
        for (let c = 0; c <= params.zoomSize; c++) {
          const x = ox - 2 + c * zCell, y = oy - 2 + r * zCell;
          const isHdr = (r === 0 || c === 0);
          const isHl = hlSet.has(r + ',' + c);
          const fillCol = isHdr ? '#bef264' : (isHl ? '#fef08a' : '#ffffff');
          inner += '<rect x="' + x + '" y="' + y + '" width="' + zCell + '" height="' + zCell + '" fill="' + fillCol + '" stroke="#84cc16" stroke-width="1" />';
          const v = (r === 0 && c === 0) ? op : (r === 0 ? c : (c === 0 ? r : (op === '+' ? r + c : r * c)));
          inner += PT.text(x + zCell / 2, y + zCell / 2, String(v), { fontSize: 13, weight: (isHdr || isHl) ? 'bold' : 'normal', fill: '#111827' });
        }
      }
      body += '<g clip-path="url(#' + clipId + ')">' + inner + '</g>';
      body += '<circle cx="' + PT.fmt(zcx) + '" cy="' + PT.fmt(zcy) + '" r="' + PT.fmt(zr) + '" fill="none" stroke="#14b8a6" stroke-width="3.5" />';
      body += '<circle cx="' + PT.fmt(zcx) + '" cy="' + PT.fmt(zcy) + '" r="' + PT.fmt(zr - 3) + '" fill="none" stroke="#ffffff" stroke-width="1" />';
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0299 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0299",
    img_ids: ["IMG_0299"],
    strategy: "STD",
    defaultParams: {"kindA":"heart","colorA":"#fb7185","kindB":"star","colorB":"#facc15","repeats":3},
    variationParams: {"kindA":"circle_token","colorA":"#38bdf8","kindB":"triangle_token","colorB":"#4ade80","repeats":3},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const reps = params.repeats || 3;
      const totalItems = reps * 2 + 2; // reps full 2-item cycles + 2 blanks
      const stepX = 28, pad = 20;
      const w = pad * 2 + (totalItems - 1) * stepX + 16;
      const h = 84;
      const ys = [28, 56];
      let pts = [];
      for (let i = 0; i < totalItems; i++) {
        pts.push([pad + i * stepX, ys[i % 2]]);
      }
      let body = '<polyline points="' + pts.map(p => p.join(',')).join(' ') + '" fill="none" stroke="#94a3b8" stroke-width="1.5" />';
      pts.forEach(([x, y], i) => {
        if (i >= totalItems - 2) {
          body += PT.drawCard(x - 10, y - 10, 20, 20, '', { fill: '#ffffff', stroke: '#475569', rx: 2 });
        } else if (i % 2 === 0) {
          body += PT.drawIcon(params.kindA, x, y, 22, { color: params.colorA });
        } else {
          body += PT.drawIcon(params.kindB, x, y, 22, { color: params.colorB });
        }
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0300 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0300",
    img_ids: ["IMG_0300"],
    strategy: "STD",
    defaultParams: {"heights":[2,1,2,1,2]},
    variationParams: {"heights":[3,1,3,1,3]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const hs = params.heights || [2, 1, 2, 1, 2];
      const maxH = Math.max.apply(null, hs);
      const s = 34, pad = 18;
      const w = pad * 2 + hs.length * s + s * 0.45;
      const h = pad * 2 + maxH * s + s * 0.35;
      return PT.svgWrap(w, h, PT.drawCubeRow(pad, h - pad, hs, s));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0301 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0301",
    img_ids: ["IMG_0301"],
    strategy: "STD",
    defaultParams: {"heights":[4,3,2,1]},
    variationParams: {"heights":[3,2,1]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const hs = params.heights || [4, 3, 2, 1];
      const maxH = Math.max.apply(null, hs);
      const s = 30, pad = 18;
      const w = pad * 2 + hs.length * s + s * 0.45;
      const h = pad * 2 + maxH * s + s * 0.35;
      return PT.svgWrap(w, h, PT.drawCubeRow(pad, h - pad, hs, s));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0302 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0302",
    img_ids: ["IMG_0302"],
    strategy: "STD",
    defaultParams: {"times":["3:00","3:30","4:00","4:30"]},
    variationParams: {"times":["1:00","1:30","2:00","2:30"]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const times = params.times || [];
      const cw = 76, ch = 36, gap = 12, pad = 14;
      const w = pad * 2 + times.length * cw + (times.length - 1) * gap;
      const h = ch + pad * 2 + 8;
      let body = '';
      times.forEach((t, i) => {
        body += PT.drawDigitalClock(pad + i * (cw + gap), pad + 4, cw, ch, t, { fontSize: 16 });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0303 (C_동형오리지널) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0303",
    img_ids: ["IMG_0303"],
    strategy: "C_동형오리지널",
    defaultParams: {"rows":["가열","나열","다열","라열"],"cols":10,"shownRow1":5,"shownRow2":2},
    variationParams: {"rows":["가열","나열","다열","라열"],"cols":8,"shownRow1":4,"shownRow2":2},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const rows = params.rows || ['가열', '나열', '다열', '라열'];
      const cols = params.cols || 10;
      const cw = 26, ch = 22, gx = 4, gy = 6;
      const ox = 48, oy = 32;
      const w = ox + cols * (cw + gx) + 16;
      const h = oy + rows.length * (ch + gy) + 14;
      let body = '';
      const colHdrs = ['첫째', '둘째', '셋째', '넷째', '다섯째'];
      for (let c = 0; c < Math.min(3, cols); c++) {
        body += PT.text(ox + c * (cw + gx) + cw / 2, 16, colHdrs[c], { fontSize: 10, weight: 'bold', fill: '#475569' });
      }
      body += PT.text(ox + 3.5 * (cw + gx), 16, '…', { fontSize: 12, fill: '#475569' });
      rows.forEach((rName, r) => {
        const y = oy + r * (ch + gy);
        body += PT.text(24, y + ch / 2, rName, { fontSize: 11, weight: 'bold', fill: '#1e293b' });
        for (let c = 0; c < cols; c++) {
          const x = ox + c * (cw + gx);
          const num = r * cols + c + 1;
          const show = (r === 0 && c < params.shownRow1) || (r === 1 && c < params.shownRow2);
          body += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" rx="4" fill="' + (show ? '#fca5a5' : '#fee2e2') + '" stroke="#b91c1c" stroke-width="1.2" />';
          if (show) {
            body += PT.text(x + cw / 2, y + ch / 2, String(num), { fontSize: 11, weight: 'bold', fill: '#111827' });
          }
        }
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0304 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0304",
    img_ids: ["IMG_0304"],
    strategy: "A_테마교체",
    defaultParams: {"people":[{"name":"혜진","lines":["같은 줄에서 아래쪽으","로 갈수록 2씩 커져"],"shirt":"#fb923c"},{"name":"도영","lines":["↘ 방향으로 3씩 커","지는 규칙이 있어."],"shirt":"#4ade80"}]},
    variationParams: {"people":[{"name":"지민","lines":["같은 줄에서 오른쪽으","로 갈수록 3씩 커져"],"shirt":"#60a5fa"},{"name":"서준","lines":["↘ 방향으로 4씩 커","지는 규칙이 있어."],"shirt":"#a78bfa"}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const people = params.people || [];
      const colW = 166, pad = 12;
      const w = pad * 2 + people.length * colW;
      const h = 166;
      let body = '';
      people.forEach((p, i) => {
        const cx = pad + i * colW + colW / 2;
        body += PT.drawSpeechBubble(cx, 10, 152, 54, p.lines, { fontSize: 12, lineHeight: 17 });
        body += PT.drawAvatar(cx, 102, 18, { shirt: p.shirt, name: p.name });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0305 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0305",
    img_ids: ["IMG_0305"],
    strategy: "STD",
    defaultParams: {"left":[4,1,1],"right":[3,1,1,1]},
    variationParams: {"left":[3,1],"right":[2,1,1]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const s = 24, pad = 22, gap = 54;
      const maxH = Math.max(Math.max.apply(null, params.left), Math.max.apply(null, params.right));
      const lw = params.left.length * s + s * 0.4;
      const rw = params.right.length * s + s * 0.4;
      const w = pad * 2 + lw + gap + rw + 20;
      const h = pad * 2 + maxH * s + 16;
      const yBase = h - 18;
      let body = '';
      body += PT.text(pad - 6, 26, '㉠', { fontSize: 15, weight: 'bold' });
      body += PT.drawCubeRow(pad + 12, yBase, params.left, s);
      const rx = pad + 12 + lw + gap;
      body += PT.text(rx - 18, 26, '㉡', { fontSize: 15, weight: 'bold' });
      body += PT.drawCubeRow(rx, yBase, params.right, s);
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0306 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0306",
    img_ids: ["IMG_0306"],
    strategy: "STD",
    defaultParams: {"floors":[1,2,3]},
    variationParams: {"floors":[1,2,3,4]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const floors = params.floors || [1, 2, 3];
      const s = 20, gap = 32, pad = 16;
      let maxF = Math.max.apply(null, floors);
      let totalW = pad * 2;
      floors.forEach((fl, i) => {
        totalW += fl * s + s * 0.45 + (i < floors.length - 1 ? gap : 0);
      });
      const h = pad * 2 + maxF * s + 12;
      const yBase = h - 14;
      let body = '', curX = pad;
      floors.forEach((fl, i) => {
        // Draw centered brick pyramid: row r=0 (bottom, fl cubes) up to r=fl-1 (top, 1 cube)
        for (let r = 0; r < fl; r++) {
          const cnt = fl - r;
          const rowX = curX + (r * s) / 2;
          const rowY = yBase - (r + 1) * s;
          for (let c = 0; c < cnt; c++) {
            body += PT.drawIsoCube(rowX + c * s, rowY, s);
          }
        }
        const bw = fl * s + s * 0.45;
        if (i < floors.length - 1) {
          const ax = curX + bw + 6, ay = yBase - 14;
          body += '<polygon points="' + PT.fmt(ax) + ',' + (ay - 3) + ' ' + PT.fmt(ax + 10) + ',' + (ay - 3) + ' ' + PT.fmt(ax + 10) + ',' + (ay - 7) + ' ' + PT.fmt(ax + 18) + ',' + ay + ' ' + PT.fmt(ax + 10) + ',' + (ay + 7) + ' ' + PT.fmt(ax + 10) + ',' + (ay + 3) + ' ' + PT.fmt(ax) + ',' + (ay + 3) + '" fill="#cbd5e1" stroke="#334155" stroke-width="1" />';
        }
        curX += bw + gap;
      });
      return PT.svgWrap(totalW, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0307 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0307",
    img_ids: ["IMG_0307"],
    strategy: "STD",
    defaultParams: {"steps":[[2,1,2],[2,1,1,1,2],[2,1,1,1,1,1,2]]},
    variationParams: {"steps":[[2,1,2],[2,1,1,2],[2,1,1,1,2]]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const steps = params.steps || [];
      const s = 18, gap = 28, pad = 14;
      let maxH = 2, totalW = pad * 2;
      steps.forEach((st, i) => {
        maxH = Math.max(maxH, Math.max.apply(null, st));
        totalW += st.length * s + s * 0.4 + (i < steps.length - 1 ? gap : 0);
      });
      const h = pad * 2 + maxH * s + 12;
      const yBase = h - 14;
      let body = '', curX = pad;
      steps.forEach((st, i) => {
        body += PT.drawCubeRow(curX, yBase, st, s);
        const bw = st.length * s + s * 0.4;
        if (i < steps.length - 1) {
          const ax = curX + bw + 5, ay = yBase - 14;
          body += '<polygon points="' + PT.fmt(ax) + ',' + (ay - 3) + ' ' + PT.fmt(ax + 8) + ',' + (ay - 3) + ' ' + PT.fmt(ax + 8) + ',' + (ay - 6) + ' ' + PT.fmt(ax + 15) + ',' + ay + ' ' + PT.fmt(ax + 8) + ',' + (ay + 6) + ' ' + PT.fmt(ax + 8) + ',' + (ay + 3) + ' ' + PT.fmt(ax) + ',' + (ay + 3) + '" fill="#cbd5e1" stroke="#334155" stroke-width="1" />';
        }
        curX += bw + gap;
      });
      return PT.svgWrap(totalW, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0308 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0308",
    img_ids: ["IMG_0308"],
    strategy: "STD",
    defaultParams: {"steps":[[1],[1,2,1],[1,1,3,1,1]]},
    variationParams: {"steps":[[1],[1,2,1],[1,2,3,2,1]]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const steps = params.steps || [];
      const s = 20, gap = 30, pad = 14;
      let maxH = 1, totalW = pad * 2;
      steps.forEach((st, i) => {
        maxH = Math.max(maxH, Math.max.apply(null, st));
        totalW += st.length * s + s * 0.4 + (i < steps.length - 1 ? gap : 0);
      });
      const h = pad * 2 + maxH * s + 12;
      const yBase = h - 14;
      let body = '', curX = pad;
      steps.forEach((st, i) => {
        body += PT.drawCubeRow(curX, yBase, st, s);
        const bw = st.length * s + s * 0.4;
        if (i < steps.length - 1) {
          const ax = curX + bw + 6, ay = yBase - 14;
          body += '<polygon points="' + PT.fmt(ax) + ',' + (ay - 3) + ' ' + PT.fmt(ax + 9) + ',' + (ay - 3) + ' ' + PT.fmt(ax + 9) + ',' + (ay - 6) + ' ' + PT.fmt(ax + 16) + ',' + ay + ' ' + PT.fmt(ax + 9) + ',' + (ay + 6) + ' ' + PT.fmt(ax + 9) + ',' + (ay + 3) + ' ' + PT.fmt(ax) + ',' + (ay + 3) + '" fill="#cbd5e1" stroke="#334155" stroke-width="1" />';
        }
        curX += bw + gap;
      });
      return PT.svgWrap(totalW, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0309 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0309",
    img_ids: ["IMG_0309"],
    strategy: "A_테마교체",
    defaultParams: {"people":[{"name":"연우","text":"3시","shirt":"#f59e0b"},{"name":"승진","text":"6시","shirt":"#60a5fa"},{"name":"해영","text":"9시","shirt":"#f472b6"},{"name":"재호","text":"?","shirt":"#4ade80"}]},
    variationParams: {"people":[{"name":"지우","text":"2시","shirt":"#a78bfa"},{"name":"민호","text":"4시","shirt":"#38bdf8"},{"name":"서아","text":"6시","shirt":"#fb7185"},{"name":"태윤","text":"?","shirt":"#34d399"}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const people = params.people || [];
      const colW = 86, pad = 12;
      const w = pad * 2 + people.length * colW;
      const h = 140;
      let body = '';
      people.forEach((p, i) => {
        const cx = pad + i * colW + colW / 2;
        body += PT.drawCard(cx - 34, 12, 68, 30, p.text, { fill: '#ffffff', stroke: '#475569', rx: 4, fontSize: 15 });
        body += PT.drawAvatar(cx, 76, 17, { shirt: p.shirt, name: p.name });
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
  registerTpl("B5", function(module, exports, globalThis) {
/* Parameterized Picture_Tool Template: TPL_IMG_0310 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_0310",
    img_ids: ["IMG_0310"],
    strategy: "STD",
    defaultParams: {"rows":4,"cols":6,"showMax":14,"starRow":1,"starCol":1},
    variationParams: {"rows":4,"cols":5,"showMax":10,"starRow":2,"starCol":1},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const rows = params.rows || 4, cols = params.cols || 6;
      const cw = 48, ch = 26, pad = 14;
      const w = pad * 2 + cols * cw;
      const h = pad * 2 + rows * ch + 10;
      let body = '';
      // Outer orange locker cabinet
      body += '<polygon points="' + pad + ',' + (pad + 10) + ' ' + (pad + 8) + ',' + pad + ' ' + (pad + cols * cw - 8) + ',' + pad + ' ' + (pad + cols * cw) + ',' + (pad + 10) + '" fill="#fb923c" stroke="#9a3412" stroke-width="1.5" />';
      body += '<rect x="' + pad + '" y="' + (pad + 10) + '" width="' + (cols * cw) + '" height="' + (rows * ch) + '" fill="#f97316" stroke="#9a3412" stroke-width="1.6" />';
      for (let c = 0; c < cols; c++) {
        // Serpentine numbering from right col (cols-1) to left col (0)
        const colIdxFromRight = cols - 1 - c;
        for (let r = 0; r < rows; r++) {
          const x = pad + c * cw, y = pad + 10 + r * ch;
          body += '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="' + (cw - 4) + '" height="' + (ch - 4) + '" rx="2" fill="#fed7aa" stroke="#c2410c" stroke-width="1.1" />';
          // Small locker handle on left
          body += '<rect x="' + (x + 5) + '" y="' + (y + 8) + '" width="3" height="10" rx="1" fill="#ffffff" stroke="#9a3412" stroke-width="0.8" />';
          const isUp = colIdxFromRight % 2 === 0;
          const posInCol = isUp ? (rows - 1 - r) : r;
          const num = colIdxFromRight * rows + posInCol + 1;
          if (r === params.starRow && c === params.starCol) {
            body += PT.text(x + cw / 2 + 3, y + ch / 2, '★', { fontSize: 14, weight: 'bold', fill: '#111827' });
          } else if (num <= (params.showMax || 14)) {
            body += PT.text(x + cw / 2 + 3, y + ch / 2, String(num), { fontSize: 12, weight: 'bold', fill: '#111827' });
          }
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

  function renderTemplate(id, params) {
    const entry = REGISTRY[id];
    if (!entry) throw new Error("Unknown template id: " + id);
    const svg = entry.tpl.render(params || {}, entry.PT);
    if (typeof svg !== "string" || !svg.includes("<svg")) {
      throw new Error("Invalid SVG output from " + id);
    }
    return svg;
  }

  function getTemplateMeta(id) {
    const entry = REGISTRY[id];
    if (!entry) return null;
    return {
      id: entry.tpl.id,
      batch: entry.batch,
      strategy: entry.tpl.strategy || entry.tpl.classification || "",
      defaultParams: entry.tpl.defaultParams,
      variationParams: entry.tpl.variationParams
    };
  }

  const API = { PT_B4, PT_B5, REGISTRY, renderTemplate, getTemplateMeta };
  root.PT_RUNTIME_2_2 = API;
  if (typeof module === "object" && module && module.exports) module.exports = API;
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));


/* === shared_utils.js === */
/* Shared utilities for 초2 2학기 dynamic math problem generators */
(function (root) {
  'use strict';

  const CIRCLED = ['①', '②', '③', '④', '⑤'];

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function createRng(seed, salt) {
    let a = ((Number(seed) || 1) * 2654435761) ^ hashStr(salt || '');
    a = (a >>> 0) || 1;
    return function rng() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randInt(rng, min, max) {
    return Math.floor(rng() * (max - min + 1)) + min;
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

  function pickN(rng, arr, n) {
    return shuffle(rng, arr).slice(0, n);
  }

  // Korean batchim check for Hangul syllables and trailing digits
  function hasBatchim(word) {
    const s = String(word || '').trim();
    if (!s) return false;
    const last = s[s.length - 1];
    const code = last.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) {
      return ((code - 0xAC00) % 28) !== 0;
    }
    if (last >= '0' && last <= '9') {
      // 0(영), 1(일), 3(삼), 6(육), 7(칠), 8(팔) have batchim; 2,4,5,9 do not
      return '013678'.includes(last);
    }
    if (last === 'm' || last === 'M') return true; // 미터? Actually cm/m -> 미터 (no batchim!)
    return false;
  }

  function josa(word, pair) {
    const s = String(word || '');
    const [withB, withoutB] = pair.split('/');
    // Special case: cm, m end in 터 (no batchim)
    if (/(cm|m)$/i.test(s.trim())) return s + withoutB;
    return s + (hasBatchim(s) ? withB : withoutB);
  }

  // 초2 standard Korean number reading (1 ~ 9999)
  const DIGITS_KO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  function numToHangul(n) {
    n = Math.floor(Number(n));
    if (n === 0) return '영';
    const d1000 = Math.floor(n / 1000) % 10;
    const d100 = Math.floor(n / 100) % 10;
    const d10 = Math.floor(n / 10) % 10;
    const d1 = n % 10;
    let res = '';
    if (d1000 > 0) res += (d1000 === 1 ? '' : DIGITS_KO[d1000]) + '천';
    if (d100 > 0) res += (d100 === 1 ? '' : DIGITS_KO[d100]) + '백';
    if (d10 > 0) res += (d10 === 1 ? '' : DIGITS_KO[d10]) + '십';
    if (d1 > 0) res += DIGITS_KO[d1];
    return res;
  }

  function normChoice(s) {
    return String(s).replace(/\s+/g, '').replace(/,/g, '').trim();
  }

  function makeMC(rng, correctVal, distractors) {
    const correctStr = String(correctVal).trim();
    const seen = new Set([normChoice(correctStr)]);
    const pool = [correctStr];
    for (const d of distractors) {
      if (d === null || d === undefined) continue;
      const ds = String(d).trim();
      if (!ds) continue;
      const nk = normChoice(ds);
      if (!seen.has(nk)) {
        seen.add(nk);
        pool.push(ds);
      }
      if (pool.length === 5) break;
    }
    if (pool.length < 5) {
      throw new Error('Not enough unique distractors for MC: ' + JSON.stringify(pool));
    }
    const shuffled = shuffle(rng, pool);
    const idx = shuffled.indexOf(correctStr);
    return {
      choices: shuffled,
      answer: CIRCLED[idx],
      answerType: 'mc',
      answerIndex: idx,
      answerText: correctStr
    };
  }

  function makeShort(ans) {
    const s = String(ans).trim();
    if (s.length === 0 || s.length > 5) {
      throw new Error('Short answer out of 1~5 char bound: "' + s + '" (len=' + s.length + ')');
    }
    return {
      choices: null,
      answer: s,
      answerType: 'short'
    };
  }

  // Generate numeric distractors around a numeric answer
  function numDistractors(rng, ans, offsets, minVal, maxVal, fmt) {
    const f = fmt || (x => String(x));
    const list = [];
    const cand = shuffle(rng, offsets);
    for (const off of cand) {
      const v = ans + off;
      if (v !== ans && (minVal === undefined || v >= minVal) && (maxVal === undefined || v <= maxVal)) {
        list.push(f(v));
      }
    }
    let step = 1;
    while (list.length < 8) {
      const v1 = ans + step;
      const v2 = ans - step;
      if ((maxVal === undefined || v1 <= maxVal) && v1 !== ans) list.push(f(v1));
      if ((minVal === undefined || v2 >= minVal) && v2 !== ans) list.push(f(v2));
      step++;
    }
    return list;
  }

  // Clean SVG table renderer for Unit 5 (표와 그래프) & general tabular stems
  function renderSimpleTableSVG(title, headers, rows, opts) {
    opts = opts || {};
    const colW = opts.colW || 72;
    const firstColW = opts.firstColW || 92;
    const rowH = opts.rowH || 30;
    const titleH = title ? 28 : 8;
    const pad = 12;
    const numCols = headers.length;
    const totalW = firstColW + (numCols - 1) * colW;
    const w = totalW + pad * 2;
    const h = titleH + (rows.length + 1) * rowH + pad + 4;
    let body = '';
    if (title) {
      body += `<text x="${w / 2}" y="20" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="13" font-weight="700" fill="#1e293b">${escXml(title)}</text>`;
    }
    const y0 = titleH;
    // Header row
    let x = pad;
    for (let c = 0; c < numCols; c++) {
      const cw = c === 0 ? firstColW : colW;
      body += `<rect x="${x}" y="${y0}" width="${cw}" height="${rowH}" fill="#eff6ff" stroke="#64748b" stroke-width="1.2"/>`;
      body += `<text x="${x + cw / 2}" y="${y0 + rowH / 2 + 5}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12" font-weight="700" fill="#1e293b">${escXml(headers[c])}</text>`;
      x += cw;
    }
    // Data rows
    for (let r = 0; r < rows.length; r++) {
      const ry = y0 + (r + 1) * rowH;
      x = pad;
      for (let c = 0; c < numCols; c++) {
        const cw = c === 0 ? firstColW : colW;
        const fill = c === 0 ? '#f8fafc' : '#ffffff';
        body += `<rect x="${x}" y="${ry}" width="${cw}" height="${rowH}" fill="${fill}" stroke="#64748b" stroke-width="1.1"/>`;
        body += `<text x="${x + cw / 2}" y="${ry + rowH / 2 + 5}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12" font-weight="${c === 0 ? '600' : '500'}" fill="#0f172a">${escXml(rows[r][c])}</text>`;
        x += cw;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:100%;height:auto;background:#fff">${body}</svg>`;
  }

  // Clean SVG dot/circle graph renderer for Unit 5 (초2 2학기 그래프: ○로 나타낸 그래프)
  function renderDotGraphSVG(title, categories, counts, unitLabel, maxRows) {
    const maxC = maxRows || Math.max(...counts, 5);
    const colW = 68;
    const leftW = 54;
    const cellH = 22;
    const titleH = 28;
    const botH = 30;
    const pad = 12;
    const w = pad * 2 + leftW + categories.length * colW;
    const h = titleH + maxC * cellH + botH + pad;
    let body = '';
    body += `<text x="${w / 2}" y="20" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="13" font-weight="700" fill="#1e293b">${escXml(title)}</text>`;
    const y0 = titleH;
    // Grid
    for (let r = 0; r < maxC; r++) {
      const val = maxC - r;
      const ry = y0 + r * cellH;
      body += `<rect x="${pad}" y="${ry}" width="${leftW}" height="${cellH}" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>`;
      body += `<text x="${pad + leftW / 2}" y="${ry + cellH / 2 + 4}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="11" fill="#334155">${val}</text>`;
      for (let c = 0; c < categories.length; c++) {
        const cx = pad + leftW + c * colW;
        body += `<rect x="${cx}" y="${ry}" width="${colW}" height="${cellH}" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>`;
        if (counts[c] >= val) {
          body += `<circle cx="${cx + colW / 2}" cy="${ry + cellH / 2}" r="6.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>`;
        }
      }
    }
    // Bottom label row
    const by = y0 + maxC * cellH;
    body += `<rect x="${pad}" y="${by}" width="${leftW}" height="${botH}" fill="#eff6ff" stroke="#64748b" stroke-width="1.2"/>`;
    body += `<text x="${pad + leftW / 2}" y="${by + botH / 2 + 4}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="10.5" font-weight="700" fill="#1e293b">${escXml(unitLabel || '수(명)')}</text>`;
    for (let c = 0; c < categories.length; c++) {
      const cx = pad + leftW + c * colW;
      body += `<rect x="${cx}" y="${by}" width="${colW}" height="${botH}" fill="#eff6ff" stroke="#64748b" stroke-width="1.2"/>`;
      body += `<text x="${cx + colW / 2}" y="${by + botH / 2 + 4}" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">${escXml(categories[c])}</text>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:100%;height:auto;background:#fff">${body}</svg>`;
  }

  function escXml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  const NAMES = [
    '민수', '지민', '서연', '하준', '도윤', '서윤', '지호', '예은', '시우', '수아',
    '유준', '채원', '은우', '지유', '건우', '다은', '현서', '주원', '소율', '연우'
  ];

  const UTILS = {
    CIRCLED, createRng, randInt, pick, shuffle, pickN,
    hasBatchim, josa, numToHangul, normChoice,
    makeMC, makeShort, numDistractors,
    renderSimpleTableSVG, renderDotGraphSVG, escXml, NAMES
  };

  root.MATH22_UTILS = UTILS;
  if (typeof module === 'object' && module && module.exports) module.exports = UTILS;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));


/* === gen_unit1.js === */
/* 초2 2학기 1단원 (네 자리 수) 동적 문항 생성기 - 57문항 */
(function (root) {
  'use strict';

  const U = (typeof module === 'object' && module.exports) ? require('./shared_utils.js') : root.MATH22_UTILS;
  const PT = (typeof module === 'object' && module.exports) ? require('./pt_runtime_2-2.js') : root.PT_RUNTIME_2_2;
  const UNIT = '1단원';

  function makeGen(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed) {
        const rng = U.createRng(seed, sourceId);
        const res = fn(rng);
        return {
          stem: res.stem,
          choices: res.choices || null,
          answer: res.answer,
          answerType: res.answerType,
          solution: res.solution,
          svg: res.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: res.params || {}
        };
      }
    };
  }

  function make4Digit(rng, allowZero) {
    const a = U.randInt(rng, 1, 9);
    const b = allowZero ? U.randInt(rng, 0, 9) : U.randInt(rng, 1, 9);
    const c = allowZero ? U.randInt(rng, 0, 9) : U.randInt(rng, 1, 9);
    const d = allowZero ? U.randInt(rng, 0, 9) : U.randInt(rng, 1, 9);
    return a * 1000 + b * 100 + c * 10 + d;
  }

  function distinctDigits(rng, count, allowZero) {
    const pool = allowZero ? [0,1,2,3,4,5,6,7,8,9] : [1,2,3,4,5,6,7,8,9];
    return U.pickN(rng, pool, count);
  }

  const GENERATORS = [
    // [1/57] 2-2_수학_1단원_기본1_Q01 (diff 1, IMG_0235)
    makeGen('2-2_수학_1단원_기본1_Q01', 1, (rng) => {
      const k = U.pick(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
      const target = k * 1000;
      const step = 100;
      const base = target - step;
      const svg = PT.renderTemplate('IMG_0235', {
        min: target - 1000, max: target, step: 100, labelStep: 100, tickBoth: true, w: 480, h: 92, fontSize: 11
      });
      return {
        stem: `수직선을 보고 □ 안에 알맞은 수를 써넣으세요.\n${base}보다 ${step} 큰 수는 □입니다.`,
        ...U.makeShort(target),
        solution: `수직선에서 눈금 한 칸은 ${step}을 나타냅니다. ${base}보다 ${step} 큰 수는 ${target}입니다.`,
        svg,
        params: { base, step, target }
      };
    }),

    // [2/57] 2-2_수학_1단원_기본1_Q02 (diff 3, IMG_0236)
    makeGen('2-2_수학_1단원_기본1_Q02', 3, (rng) => {
      const count = U.randInt(rng, 2, 9);
      const have = count * 100;
      const need = 1000 - have;
      const svg = PT.renderTemplate('IMG_0236', { count, denom: 100 });
      return {
        stem: `그림의 동전에 얼마가 더 있으면 1000원이 될까요? (단위: 원 없이 숫자만 쓰세요)`,
        ...U.makeShort(need),
        solution: `100원짜리 동전이 ${count}개 있으므로 ${have}원입니다. 1000원이 되려면 1000 - ${have} = ${need}(원)이 더 필요합니다.`,
        svg,
        params: { count, have, need }
      };
    }),

    // [3/57] 2-2_수학_1단원_기본1_Q03 (diff 1, IMG_0237) - 변형: 쓰기/읽기 -> 단답 쓰기 또는 객관식
    makeGen('2-2_수학_1단원_기본1_Q03', 1, (rng) => {
      const count = U.randInt(rng, 2, 8);
      const ans = count * 1000;
      const ko = U.numToHangul(ans);
      const svg = PT.renderTemplate('IMG_0237', { count, label: '1000' });
      const mc = U.makeMC(rng, `${ans}, ${ko}`, [
        `${count * 100}, ${U.numToHangul(count * 100)}`,
        `${(count + 1) * 1000}, ${U.numToHangul((count + 1) * 1000)}`,
        `${(count - 1) * 1000}, ${U.numToHangul((count - 1) * 1000)}`,
        `${ans}, 일${ko}`
      ]);
      return {
        stem: `그림의 구슬은 모두 몇 개인지 수를 바르게 쓰고 읽은 것을 고르세요.`,
        ...mc,
        solution: `1000개씩 ${count}묶음이므로 ${ans}이라 쓰고 ${ko}이라고 읽습니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { count, ans, ko }
      };
    }),

    // [4/57] 2-2_수학_1단원_기본1_Q04 (diff 5)
    makeGen('2-2_수학_1단원_기본1_Q04', 5, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const target = k * 1000;
      const wrong = k * 100;
      const opts = U.shuffle(rng, [
        { text: `10이 ${k * 100}인 수`, ok: true },
        { text: `1000이 ${k}인 수`, ok: true },
        { text: `${k * 10}이 10인 수`, ok: false }
      ]);
      const tags = ['㉠', '㉡', '㉢'];
      const wrongIdx = opts.findIndex(o => !o.ok);
      const ans = tags[wrongIdx];
      return {
        stem: `나타내는 수가 나머지와 다른 하나를 찾아 기호를 쓰세요.\n${tags.map((t, i) => `${t} ${opts[i].text}`).join('   ')}`,
        ...U.makeShort(ans),
        solution: `10이 ${k * 100}인 수와 1000이 ${k}인 수는 모두 ${target}이지만, ${k * 10}이 10인 수는 ${wrong}입니다. 따라서 다른 하나는 ${ans}입니다.`,
        params: { k, target, wrong, ans }
      };
    }),

    // [5/57] 2-2_수학_1단원_기본1_Q05 (diff 1, IMG_0238)
    makeGen('2-2_수학_1단원_기본1_Q05', 1, (rng) => {
      const th = U.randInt(rng, 1, 6);
      const hu = U.randInt(rng, 1, 8);
      const te = U.randInt(rng, 1, 8);
      const on = U.randInt(rng, 1, 8);
      const ans = th * 1000 + hu * 100 + te * 10 + on;
      const svg = PT.renderTemplate('IMG_0238', { thousands: th, hundreds: hu, tens: te, ones: on });
      return {
        stem: `수 모형을 보고 □ 안에 알맞은 수를 써넣으세요.\n1000이 ${th}, 100이 ${hu}, 10이 ${te}, 1이 ${on}이면 □입니다.`,
        ...U.makeShort(ans),
        solution: `1000이 ${th}, 100이 ${hu}, 10이 ${te}, 1이 ${on}인 수는 ${ans}입니다.`,
        svg,
        params: { th, hu, te, on, ans }
      };
    }),

    // [6/57] 2-2_수학_1단원_기본1_Q06 (diff 2) - 변형: 2소문항 -> 1개 단답
    makeGen('2-2_수학_1단원_기본1_Q06', 2, (rng) => {
      const th = U.randInt(rng, 2, 9);
      const hu = U.randInt(rng, 1, 9);
      const te = U.pick(rng, [0, 2, 3, 4, 5, 6, 7, 8, 9]);
      const on = U.randInt(rng, 1, 9);
      const ans = th * 1000 + hu * 100 + te * 10 + on;
      const ko = U.numToHangul(ans);
      return {
        stem: `다음 수를 숫자로 써 보세요.\n[ ${ko} ]`,
        ...U.makeShort(ans),
        solution: `${ko}${U.josa(ko, '은/는').slice(ko.length)} 천의 자리가 ${th}, 백의 자리가 ${hu}, 십의 자리가 ${te}, 일의 자리가 ${on}이므로 ${ans}입니다.`,
        params: { ans, ko }
      };
    }),

    // [7/57] 2-2_수학_1단원_기본1_Q07 (diff 3) - 변형: 4빈칸 -> 1핵심 빈칸
    makeGen('2-2_수학_1단원_기본1_Q07', 3, (rng) => {
      const [th, hu, te, on] = distinctDigits(rng, 4, false);
      const n = th * 1000 + hu * 100 + te * 10 + on;
      const askIdx = U.randInt(rng, 0, 3);
      const vals = [th, hu, te, on];
      const places = ['1000', '100', '10', '1'];
      const parts = places.map((p, i) => i === askIdx ? `${p}이 □` : `${p}이 ${vals[i]}`);
      const ans = vals[askIdx];
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n${n}은 ${parts.join(', ')}인 수입니다.`,
        ...U.makeShort(ans),
        solution: `${n}은 1000이 ${th}, 100이 ${hu}, 10이 ${te}, 1이 ${on}인 수이므로 □ 안에 들어갈 수는 ${ans}입니다.`,
        params: { n, askPlace: places[askIdx], ans }
      };
    }),

    // [8/57] 2-2_수학_1단원_기본1_Q08 (diff 4)
    makeGen('2-2_수학_1단원_기본1_Q08', 4, (rng) => {
      const placeIdx = U.pick(rng, [0, 1, 2, 3]);
      const placeNames = ['천의 자리', '백의 자리', '십의 자리', '일의 자리'];
      const targetDigit = U.randInt(rng, 2, 9);
      const makeNum = (putAt) => {
        const ds = [];
        for (let i = 0; i < 4; i++) {
          if (i === putAt) ds.push(targetDigit);
          else {
            let d;
            do { d = U.randInt(rng, i === 0 ? 1 : 0, 9); } while (d === targetDigit);
            ds.push(d);
          }
        }
        return ds[0] * 1000 + ds[1] * 100 + ds[2] * 10 + ds[3];
      };
      const correct = makeNum(placeIdx);
      const otherPlaces = [0, 1, 2, 3].filter(p => p !== placeIdx);
      const dists = [makeNum(otherPlaces[0]), makeNum(otherPlaces[1]), makeNum(otherPlaces[2]), makeNum(otherPlaces[0])];
      // ensure distinct
      while (new Set([correct, ...dists]).size < 5) dists[3] = makeNum(otherPlaces[1]);
      const mc = U.makeMC(rng, correct, dists);
      return {
        stem: `${placeNames[placeIdx]} 숫자가 ${targetDigit}인 수를 찾아보세요.`,
        ...mc,
        solution: `${correct}의 ${placeNames[placeIdx]} 숫자가 ${targetDigit}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { place: placeNames[placeIdx], targetDigit, correct }
      };
    }),

    // [9/57] 2-2_수학_1단원_기본1_Q09 (diff 4)
    makeGen('2-2_수학_1단원_기본1_Q09', 4, (rng) => {
      const digit = U.randInt(rng, 2, 9);
      const placeIdx = U.pick(rng, [0, 1, 2]); // 1000, 100, 10
      const mult = [1000, 100, 10, 1][placeIdx];
      const targetVal = digit * mult;
      const makeNum = (putAt) => {
        const ds = [];
        for (let i = 0; i < 4; i++) {
          if (i === putAt) ds.push(digit);
          else {
            let d;
            do { d = U.randInt(rng, i === 0 ? 1 : 0, 9); } while (d === digit);
            ds.push(d);
          }
        }
        return ds[0] * 1000 + ds[1] * 100 + ds[2] * 10 + ds[3];
      };
      const correct = makeNum(placeIdx);
      const otherPlaces = [0, 1, 2, 3].filter(p => p !== placeIdx);
      const dists = [makeNum(otherPlaces[0]), makeNum(otherPlaces[1]), makeNum(otherPlaces[2]), makeNum(otherPlaces[2])];
      while (new Set([correct, ...dists]).size < 5) dists[3] = makeNum(otherPlaces[0]);
      const mc = U.makeMC(rng, correct, dists);
      return {
        stem: `숫자 ${digit}${U.josa(digit, '이/가').slice(1)} ${targetVal}을 나타내는 수는 어느 것인가요?`,
        ...mc,
        solution: `숫자 ${digit}${U.josa(digit, '이/가').slice(1)} ${targetVal}을 나타내려면 ${['천', '백', '십', '일'][placeIdx]}의 자리에 있어야 합니다. ${correct}에서 숫자 ${digit}은 ${targetVal}을 나타내므로 정답은 ${mc.answer}입니다.`,
        params: { digit, targetVal, correct }
      };
    }),

    // [10/57] 2-2_수학_1단원_기본1_Q10 (diff 8) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_1단원_기본1_Q10', 8, (rng) => {
      const rep = U.randInt(rng, 2, 9);
      const d1 = U.randInt(rng, 1, 9);
      let d2 = U.randInt(rng, 1, 9);
      if (d2 === rep) d2 = (rep % 9) + 1;
      const mode = U.pick(rng, ['ten_one', 'hun_ten']);
      let num, valA, valB, diff;
      if (mode === 'ten_one') {
        num = d1 * 1000 + d2 * 100 + rep * 10 + rep;
        valA = rep * 10; valB = rep; diff = valA - valB;
        return {
          stem: `네 자리 수 ${num}에서 십의 자리 숫자 ${rep}(㉠)이 나타내는 값과 일의 자리 숫자 ${rep}(㉡)이 나타내는 값의 차는 얼마인가요?`,
          ...U.makeShort(diff),
          solution: `㉠은 십의 자리이므로 ${valA}을 나타내고, ㉡은 일의 자리이므로 ${valB}을 나타냅니다. 두 값의 차는 ${valA} - ${valB} = ${diff}입니다.`,
          params: { num, rep, valA, valB, diff }
        };
      } else {
        num = d1 * 1000 + rep * 100 + rep * 10 + d2;
        valA = rep * 100; valB = rep * 10; diff = valA - valB;
        return {
          stem: `네 자리 수 ${num}에서 백의 자리 숫자 ${rep}(㉠)이 나타내는 값과 십의 자리 숫자 ${rep}(㉡)이 나타내는 값의 차는 얼마인가요?`,
          ...U.makeShort(diff),
          solution: `㉠은 백의 자리이므로 ${valA}을 나타내고, ㉡은 십의 자리이므로 ${valB}을 나타냅니다. 두 값의 차는 ${valA} - ${valB} = ${diff}입니다.`,
          params: { num, rep, valA, valB, diff }
        };
      }
    }),

    // [11/57] 2-2_수학_1단원_기본1_Q11 (diff 8, IMG_0239)
    makeGen('2-2_수학_1단원_기본1_Q11', 8, (rng) => {
      const nonZero = U.pickN(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const hasZero = U.pick(rng, [true, false]);
      const cards = hasZero ? U.shuffle(rng, [...nonZero, 0]) : U.shuffle(rng, U.pickN(rng, [1,2,3,4,5,6,7,8,9], 4));
      const nzCards = cards.filter(c => c !== 0);
      const fixedH = nzCards[0];
      const fixedO = nzCards[1];
      const rem = cards.filter(c => c !== fixedH && c !== fixedO);
      // Valid 4-digit numbers: thousands digit cannot be 0
      let validCount = 0;
      const made = [];
      for (const [t, te] of [[rem[0], rem[1]], [rem[1], rem[0]]]) {
        if (t !== 0) {
          validCount++;
          made.push(`${t}${fixedH}${te}${fixedO}`);
        }
      }
      const svg = PT.renderTemplate('IMG_0239', { digits: cards });
      const mc = U.makeMC(rng, `${validCount}개`, ['1개', '2개', '3개', '4개', '5개'].filter(x => x !== `${validCount}개`));
      return {
        stem: `4장의 수 카드를 한 번씩 사용하여 만들 수 있는 네 자리 수 중에서 백의 자리 숫자가 ${fixedH}, 일의 자리 숫자가 ${fixedO}인 수는 모두 몇 개인가요?`,
        ...mc,
        solution: `남은 수 카드는 ${rem[0]}, ${rem[1]}입니다. 천의 자리에는 0이 올 수 없으므로 만들 수 있는 네 자리 수는 ${made.join(', ')}로 모두 ${validCount}개입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { cards, fixedH, fixedO, validCount, made }
      };
    }),

    // [12/57] 2-2_수학_1단원_기본1_Q12 (diff 1) - 변형: 복수 빈칸 -> 1개 단답
    makeGen('2-2_수학_1단원_기본1_Q12', 1, (rng) => {
      const start = U.randInt(rng, 1, 5) * 1000;
      const ans = start + 3000;
      return {
        stem: `1000씩 뛰어 셀 때 □ 안에 알맞은 수를 써넣으세요.\n${start} - ${start + 1000} - ${start + 2000} - □`,
        ...U.makeShort(ans),
        solution: `1000씩 커지므로 ${start + 2000}보다 1000 큰 수는 ${ans}입니다.`,
        params: { start, ans }
      };
    }),

    // [13/57] 2-2_수학_1단원_기본1_Q13 (diff 4)
    makeGen('2-2_수학_1단원_기본1_Q13', 4, (rng) => {
      const th = U.randInt(rng, 1, 8);
      const hu = U.randInt(rng, 1, 8);
      const on = U.randInt(rng, 1, 9);
      const start = th * 1000 + hu * 100 + 70 + on; // crosses hundred!
      const ans = start + 30;
      const mc = U.makeMC(rng, ans, [ans - 100, ans - 9, ans + 10, ans + 1000]);
      return {
        stem: `수를 10씩 뛰어 세었을 때 □ 안에 들어갈 수는 얼마인가요?\n${start} - ${start + 10} - ${start + 20} - □`,
        ...mc,
        solution: `${start + 20}에서 10씩 뛰어 세면 십의 자리가 9에서 0으로 바뀌고 백의 자리가 1 커져 ${ans}이 됩니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { start, ans }
      };
    }),

    // [14/57] 2-2_수학_1단원_기본1_Q14 (diff 4)
    makeGen('2-2_수학_1단원_기본1_Q14', 4, (rng) => {
      const step = U.pick(rng, [10, 100, 1000]);
      const base = step === 1000
        ? U.randInt(rng, 1, 5) * 1000 + U.randInt(rng, 1, 9) * 100 + U.randInt(rng, 0, 9) * 10
        : U.randInt(rng, 1, 8) * 1000 + U.randInt(rng, 1, 5) * 100 + U.randInt(rng, 1, 5) * 10;
      const seq = [base, base + step, base + 2 * step, base + 3 * step];
      return {
        stem: `다음 수들은 몇씩 뛰어 세었는지 구해 보세요.\n${seq.join(' - ')}`,
        ...U.makeShort(step),
        solution: `${seq[0]}에서 ${seq[1]}로 ${step}씩 커지고 있으므로 ${step}씩 뛰어 센 것입니다.`,
        params: { seq, step }
      };
    }),

    // [15/57] 2-2_수학_1단원_기본1_Q15 (diff 6) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_1단원_기본1_Q15', 6, (rng) => {
      const step = U.pick(rng, [10, 100]);
      const times = U.randInt(rng, 3, 6);
      const start = U.randInt(rng, 2, 7) * 1000 + U.randInt(rng, 1, 8) * 100 + U.randInt(rng, 6, 9) * 10 + U.randInt(rng, 1, 9);
      const ans = start + step * times;
      return {
        stem: `${start}부터 ${step}씩 ${times}번 뛰어 센 수는 얼마인가요?`,
        ...U.makeShort(ans),
        solution: `${start}부터 ${step}씩 ${times}번 뛰어 세면 ${step * times}만큼 커지므로 ${start} + ${step * times} = ${ans}입니다.`,
        params: { start, step, times, ans }
      };
    }),

    // [16/57] 2-2_수학_1단원_기본1_Q16 (diff 8)
    makeGen('2-2_수학_1단원_기본1_Q16', 8, (rng) => {
      const step = U.pick(rng, [100, 1000]);
      const times = U.randInt(rng, 3, 5);
      const ans = step === 1000
        ? U.randInt(rng, 1, 4) * 1000 + U.randInt(rng, 100, 999)
        : U.randInt(rng, 2, 7) * 1000 + U.randInt(rng, 5, 9) * 100 + U.randInt(rng, 11, 99);
      const end = ans + step * times;
      const mc = U.makeMC(rng, ans, [ans - step, ans + step, ans + step * 2, end - times * 10]);
      return {
        stem: `어떤 수부터 ${step}씩 ${times}번 뛰어 센 수가 ${end}이었다면, 어떤 수는 얼마인가요?`,
        ...mc,
        solution: `${end}에서 거꾸로 ${step}씩 ${times}번 뛰면 ${end} - ${step * times} = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { step, times, end, ans }
      };
    }),

    // [17/57] 2-2_수학_1단원_기본1_Q17 (diff 3) - 변형: 2소문항 -> 1개 단답(> 또는 <)
    makeGen('2-2_수학_1단원_기본1_Q17', 3, (rng) => {
      const a = make4Digit(rng, true);
      let b;
      do { b = make4Digit(rng, true); } while (b === a);
      const ans = a > b ? '>' : '<';
      return {
        stem: `두 수의 크기를 비교하여 ○ 안에 > 또는 <를 알맞게 써넣으세요.\n${a} ○ ${b}`,
        ...U.makeShort(ans),
        solution: `천의 자리부터 차례로 비교하면 ${a}${a > b ? '이(가) 더 크므로' : '이(가) 더 작으므로'} 알맞은 기호는 ${ans}입니다.`,
        params: { a, b, ans }
      };
    }),

    // [18/57] 2-2_수학_1단원_기본1_Q18 (diff 5) - 변형: ○/△표 -> 객관식
    makeGen('2-2_수학_1단원_기본1_Q18', 5, (rng) => {
      const th = U.randInt(rng, 2, 8);
      const ds = U.pickN(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const nums = [
        th * 1000 + ds[0] * 100 + ds[1] * 10 + ds[2],
        th * 1000 + ds[1] * 100 + ds[2] * 10 + ds[0],
        th * 1000 + ds[2] * 100 + ds[0] * 10 + ds[1]
      ];
      const maxN = Math.max(...nums);
      const minN = Math.min(...nums);
      const midN = nums.find(x => x !== maxN && x !== minN);
      const mc = U.makeMC(rng, `가장 큰 수: ${maxN}, 가장 작은 수: ${minN}`, [
        `가장 큰 수: ${maxN}, 가장 작은 수: ${midN}`,
        `가장 큰 수: ${midN}, 가장 작은 수: ${minN}`,
        `가장 큰 수: ${minN}, 가장 작은 수: ${maxN}`,
        `가장 큰 수: ${midN}, 가장 작은 수: ${maxN}`
      ]);
      return {
        stem: `다음 세 수 중에서 가장 큰 수와 가장 작은 수를 바르게 짝지은 것을 고르세요.\n[ ${nums.join(' ,  ')} ]`,
        ...mc,
        solution: `세 수의 크기를 비교하면 ${maxN} > ${midN} > ${minN}입니다. 따라서 가장 큰 수는 ${maxN}, 가장 작은 수는 ${minN}이므로 정답은 ${mc.answer}입니다.`,
        params: { nums, maxN, minN }
      };
    }),

    // [19/57] 2-2_수학_1단원_기본1_Q19 (diff 5)
    makeGen('2-2_수학_1단원_기본1_Q19', 5, (rng) => {
      const ref = U.randInt(rng, 2000, 7999);
      const k = U.randInt(rng, 1, 3);
      const smaller = [], larger = [];
      for (let i = 0; i < k; i++) smaller.push(ref - U.randInt(rng, 5, 400) - i * 11);
      for (let i = 0; i < 4 - k; i++) larger.push(ref + U.randInt(rng, 5, 400) + i * 13);
      const list = U.shuffle(rng, [...smaller, ...larger]);
      const mc = U.makeMC(rng, `${k}개`, ['0개', '1개', '2개', '3개', '4개'].filter(x => x !== `${k}개`));
      return {
        stem: `다음 중 ${ref}보다 작은 수는 모두 몇 개인가요?\n[ ${list.join(' ,  ')} ]`,
        ...mc,
        solution: `${ref}보다 작은 수는 ${smaller.sort((a,b)=>a-b).join(', ')}로 모두 ${k}개입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { ref, list, k }
      };
    }),

    // [20/57] 2-2_수학_1단원_기본1_Q20 (diff 9)
    makeGen('2-2_수학_1단원_기본1_Q20', 9, (rng) => {
      const th = U.randInt(rng, 2, 8);
      const h2 = U.randInt(rng, 2, 7);
      const t1 = U.randInt(rng, 1, 4);
      const t2 = U.randInt(rng, 5, 9);
      const o1 = U.randInt(rng, 1, 9);
      const o2 = U.randInt(rng, 1, 9);
      // Since t1 < t2, for th_□_t1_o1 > th_h2_t2_o2, □ must be > h2, so smallest is h2 + 1
      const ans = h2 + 1;
      const right = th * 1000 + h2 * 100 + t2 * 10 + o2;
      return {
        stem: `1부터 9까지의 수 중에서 □ 안에 들어갈 수 있는 가장 작은 수를 구하세요.\n${th}□${t1}${o1} > ${right}`,
        ...U.makeShort(ans),
        solution: `천의 자리 숫자가 ${th}로 같고, 십의 자리 숫자는 ${t1} < ${t2}이므로 백의 자리 숫자 □는 ${h2}보다 커야 합니다. 따라서 들어갈 수 있는 가장 작은 수는 ${ans}입니다.`,
        params: { th, h2, t1, o1, right, ans }
      };
    }),

    // [21/57] 2-2_수학_1단원_기본2_Q01 (diff 1, IMG_0240) - 변형: 복수 빈칸 -> 객관식
    makeGen('2-2_수학_1단원_기본2_Q01', 1, (rng) => {
      const mode = U.pick(rng, ['write', 'read']);
      const rows = 2, cols = 5;
      const svg = PT.renderTemplate('IMG_0240', { rows, cols });
      if (mode === 'write') {
        const mc = U.makeMC(rng, '1000, 천', ['100, 백', '1000, 일천', '10000, 만', '1000, 십백']);
        return {
          stem: `수 모형을 보고 100이 10인 수를 바르게 쓰고 읽은 것을 고르세요.`,
          ...mc,
          solution: `100 모형이 10개이면 1000이라 쓰고 천이라고 읽습니다. 따라서 정답은 ${mc.answer}입니다.`,
          svg,
          params: { rows, cols, mode }
        };
      } else {
        const mc = U.makeMC(rng, '1000', ['100', '1010', '10000', '900']);
        return {
          stem: `그림의 100 모형 10개가 나타내는 수는 얼마인가요?`,
          ...mc,
          solution: `100이 10이면 1000입니다. 따라서 정답은 ${mc.answer}입니다.`,
          svg,
          params: { rows, cols, mode }
        };
      }
    }),

    // [22/57] 2-2_수학_1단원_기본2_Q03 (diff 1) - 변형: 2소문항 -> 1개 단답
    makeGen('2-2_수학_1단원_기본2_Q03', 1, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const ans = k * 1000;
      const ko = U.numToHangul(ans);
      return {
        stem: `'${ko}'을 숫자로 써 보세요.`,
        ...U.makeShort(ans),
        solution: `${ko}은 1000이 ${k}인 수이므로 ${ans}이라고 씁니다.`,
        params: { k, ko, ans }
      };
    }),

    // [23/57] 2-2_수학_1단원_기본2_Q04 (diff 5)
    makeGen('2-2_수학_1단원_기본2_Q04', 5, (rng) => {
      const k = U.randInt(rng, 2, 8);
      const wrongK = k + 1;
      const opts = U.shuffle(rng, [
        { text: `100이 ${k * 10}인 수`, ok: true },
        { text: `1000이 ${wrongK}인 수`, ok: false },
        { text: U.numToHangul(k * 1000), ok: true }
      ]);
      const tags = ['㉠', '㉡', '㉢'];
      const ans = tags[opts.findIndex(o => !o.ok)];
      return {
        stem: `나타내는 수가 나머지와 다른 하나를 찾아 기호를 쓰세요.\n${tags.map((t, i) => `${t} ${opts[i].text}`).join('   ')}`,
        ...U.makeShort(ans),
        solution: `100이 ${k * 10}인 수와 ${U.numToHangul(k * 1000)}은 모두 ${k * 1000}이지만, 1000이 ${wrongK}인 수는 ${wrongK * 1000}입니다. 따라서 다른 하나는 ${ans}입니다.`,
        params: { k, wrongK, ans }
      };
    }),

    // [24/57] 2-2_수학_1단원_기본2_Q05 (diff 3)
    makeGen('2-2_수학_1단원_기본2_Q05', 3, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const item = U.pick(rng, ['꽃', '공책', '연필 묶음', '과자']);
      const unitW = item === '꽃' ? '송이' : item === '공책' ? '권' : item === '연필 묶음' ? '묶음' : '봉지';
      const cnt = U.randInt(rng, 3, 9);
      const ans = cnt * 1000;
      return {
        stem: `${U.josa(name, '은/는')} 한 ${unitW}에 1000원인 ${item}을 ${cnt}${unitW} 샀습니다. ${U.josa(name, '이/가')} 낸 돈은 모두 몇 원인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `1000원짜리 ${cnt}${unitW}이므로 1000이 ${cnt}인 수인 ${ans}원입니다.`,
        params: { name, item, cnt, ans }
      };
    }),

    // [25/57] 2-2_수학_1단원_기본2_Q06 (diff 2, IMG_0241) - 변형: 쓰기/읽기 -> 단답 쓰기
    makeGen('2-2_수학_1단원_기본2_Q06', 2, (rng) => {
      const th = U.randInt(rng, 1, 5);
      const hu = U.randInt(rng, 1, 9);
      const te = U.randInt(rng, 1, 9);
      const on = U.randInt(rng, 1, 9);
      const ans = th * 1000 + hu * 100 + te * 10 + on;
      const svg = PT.renderTemplate('IMG_0241', { thousands: th, hundreds: hu, tens: te, ones: on });
      return {
        stem: `그림의 수 모형이 나타내는 네 자리 수를 숫자로 써 보세요.`,
        ...U.makeShort(ans),
        solution: `1000 모형이 ${th}개, 100 모형이 ${hu}개, 10 모형이 ${te}개, 1 모형이 ${on}개이므로 ${ans}(${U.numToHangul(ans)})입니다.`,
        svg,
        params: { th, hu, te, on, ans }
      };
    }),

    // [26/57] 2-2_수학_1단원_기본2_Q07 (diff 2)
    makeGen('2-2_수학_1단원_기본2_Q07', 2, (rng) => {
      const th = U.randInt(rng, 1, 9);
      const hu = 0;
      const te = U.randInt(rng, 1, 9);
      const on = U.randInt(rng, 1, 9);
      const ans = th * 1000 + hu * 100 + te * 10 + on;
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n1000이 ${th}, 100이 ${hu}, 10이 ${te}, 1이 ${on}이면 □입니다.`,
        ...U.makeShort(ans),
        solution: `백의 자리가 0이므로 빈자리에 0을 써서 ${ans}이 됩니다.`,
        params: { th, hu, te, on, ans }
      };
    }),

    // [27/57] 2-2_수학_1단원_기본2_Q08 (diff 4, IMG_0242)
    makeGen('2-2_수학_1단원_기본2_Q08', 4, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const b = U.randInt(rng, 2, 6);
      const c100 = U.randInt(rng, 1, 8);
      const c10 = U.randInt(rng, 1, 8);
      const ans = b * 1000 + c100 * 100 + c10 * 10;
      const svg = PT.renderTemplate('IMG_0242', { bills1000: b, coins100: c100, coins10: c10, billsPerRow: 3 });
      const mc = U.makeMC(rng, `${ans}원`, [
        `${b * 1000 + c100 * 10 + c10}원`,
        `${b * 1000 + c10 * 100 + c100 * 10}원`,
        `${c100 * 1000 + b * 100 + c10 * 10}원`,
        `${ans + 100}원`,
        `${ans - 10}원`,
        `${ans + 10}원`,
        `${ans - 100}원`
      ]);
      return {
        stem: `${U.josa(name, '이/가')} 저금통에 모은 돈입니다. 모두 얼마인가요?`,
        ...mc,
        solution: `1000원짜리 ${b}장(${b * 1000}원), 100원짜리 ${c100}개(${c100 * 100}원), 10원짜리 ${c10}개(${c10 * 10}원)이므로 모두 ${ans}원입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, b, c100, c10, ans }
      };
    }),

    // [28/57] 2-2_수학_1단원_기본2_Q09 (diff 2) - 변형: 3빈칸 -> 1핵심 빈칸
    makeGen('2-2_수학_1단원_기본2_Q09', 2, (rng) => {
      const [th, hu, te, on] = distinctDigits(rng, 4, false);
      const n = th * 1000 + hu * 100 + te * 10 + on;
      const idx = U.pick(rng, [0, 1, 2]);
      const pNames = ['천의 자리', '백의 자리', '십의 자리'];
      const digs = [th, hu, te];
      const vals = [th * 1000, hu * 100, te * 10];
      const ans = vals[idx];
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n${n}에서 ${pNames[idx]} 숫자 ${digs[idx]}${U.josa(digs[idx], '은/는').slice(1)} □을 나타냅니다.`,
        ...U.makeShort(ans),
        solution: `${n}에서 ${pNames[idx]} 숫자 ${digs[idx]}${U.josa(digs[idx], '은/는').slice(1)} ${ans}을 나타냅니다.`,
        params: { n, place: pNames[idx], digit: digs[idx], ans }
      };
    }),

    // [29/57] 2-2_수학_1단원_기본2_Q10 (diff 5) - 변형: △표 -> 객관식
    makeGen('2-2_수학_1단원_기본2_Q10', 5, (rng) => {
      const d = U.randInt(rng, 1, 9);
      const makeAt = (pos) => {
        const arr = [];
        for (let i = 0; i < 4; i++) {
          if (i === pos) arr.push(d);
          else {
            let x;
            do { x = U.randInt(rng, i === 0 ? 1 : 0, 9); } while (x === d);
            arr.push(x);
          }
        }
        return arr[0] * 1000 + arr[1] * 100 + arr[2] * 10 + arr[3];
      };
      const correct = makeAt(3); // 일의 자리 -> 가장 작은 값
      const dists = [makeAt(0), makeAt(1), makeAt(2), makeAt(1)];
      while (new Set([correct, ...dists]).size < 5) dists[3] = makeAt(0);
      const mc = U.makeMC(rng, correct, dists);
      return {
        stem: `다음 수 중에서 숫자 ${d}${U.josa(d, '이/가').slice(1)} 나타내는 값이 가장 작은 수를 고르세요.`,
        ...mc,
        solution: `숫자 ${d}${U.josa(d, '이/가').slice(1)} 일의 자리에 있을 때 나타내는 값이 ${d}로 가장 작습니다. ${correct}에서 숫자 ${d}은 일의 자리이므로 정답은 ${mc.answer}입니다.`,
        params: { d, correct }
      };
    }),

    // [30/57] 2-2_수학_1단원_기본2_Q11 (diff 6) - 변형: ○/△표 -> 객관식
    makeGen('2-2_수학_1단원_기본2_Q11', 6, (rng) => {
      const d = U.randInt(rng, 2, 9);
      const makeAt = (pos) => {
        const arr = [];
        for (let i = 0; i < 4; i++) {
          if (i === pos) arr.push(d);
          else {
            let x;
            do { x = U.randInt(rng, i === 0 ? 1 : 0, 9); } while (x === d);
            arr.push(x);
          }
        }
        return arr[0] * 1000 + arr[1] * 100 + arr[2] * 10 + arr[3];
      };
      const n0 = makeAt(0), n1 = makeAt(1), n2 = makeAt(2), n3 = makeAt(3);
      const shown = U.shuffle(rng, [n0, n1, n2, n3]);
      const mc = U.makeMC(rng, `가장 큰 수: ${n0}, 가장 작은 수: ${n3}`, [
        `가장 큰 수: ${n0}, 가장 작은 수: ${n2}`,
        `가장 큰 수: ${n1}, 가장 작은 수: ${n3}`,
        `가장 큰 수: ${n3}, 가장 작은 수: ${n0}`,
        `가장 큰 수: ${n1}, 가장 작은 수: ${n2}`
      ]);
      return {
        stem: `다음 네 수 중에서 숫자 ${d}${U.josa(d, '이/가').slice(1)} 나타내는 값이 가장 큰 수와 가장 작은 수를 바르게 짝지은 것을 고르세요.\n[ ${shown.join(' ,  ')} ]`,
        ...mc,
        solution: `숫자 ${d}은 천의 자리에 있는 ${n0}에서 ${d * 1000}으로 가장 크고, 일의 자리에 있는 ${n3}에서 ${d}로 가장 작습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { d, n0, n3 }
      };
    }),

    // [31/57] 2-2_수학_1단원_기본2_Q12 (diff 8, IMG_0243)
    makeGen('2-2_수학_1단원_기본2_Q12', 8, (rng) => {
      const cards = U.shuffle(rng, distinctDigits(rng, 4, false));
      const fixedTh = U.pick(rng, cards);
      const rem = cards.filter(c => c !== fixedTh).sort((a, b) => b - a);
      const ans = fixedTh * 1000 + rem[0] * 100 + rem[1] * 10 + rem[2];
      const svg = PT.renderTemplate('IMG_0243', {
        digits: cards,
        colors: ['#d8b4fe', '#fbcfe8', '#86efac', '#93c5fd'],
        borders: ['#9333ea', '#db2777', '#16a34a', '#2563eb']
      });
      return {
        stem: `4장의 수 카드를 한 번씩 사용하여 만들 수 있는 네 자리 수 중에서 천의 자리 숫자가 ${fixedTh}인 가장 큰 수는 얼마인가요?`,
        ...U.makeShort(ans),
        solution: `천의 자리에 ${fixedTh}를 놓고, 남은 숫자 ${rem.join(', ')}을 큰 수부터 백·십·일의 자리에 놓으면 가장 큰 수는 ${ans}입니다.`,
        svg,
        params: { cards, fixedTh, ans }
      };
    }),

    // [32/57] 2-2_수학_1단원_기본2_Q13 (diff 2) - 변형: 복수 빈칸 -> 1핵심 빈칸
    makeGen('2-2_수학_1단원_기본2_Q13', 2, (rng) => {
      const th = U.randInt(rng, 2, 8);
      const start = th * 1000 + U.randInt(rng, 1, 4) * 100;
      const ans = start + 200;
      return {
        stem: `100씩 뛰어 셀 때 □ 안에 알맞은 수를 써넣으세요.\n${start} - ${start + 100} - □ - ${start + 300} - ${start + 400}`,
        ...U.makeShort(ans),
        solution: `100씩 뛰어 세면 ${start + 100} 다음 수는 ${ans}입니다.`,
        params: { start, ans }
      };
    }),

    // [33/57] 2-2_수학_1단원_기본2_Q14 (diff 4)
    makeGen('2-2_수학_1단원_기본2_Q14', 4, (rng) => {
      const step = U.pick(rng, [1, 10, 100, 1000]);
      const base = step === 1000
        ? U.randInt(rng, 1, 5) * 1000 + U.randInt(rng, 111, 888)
        : U.randInt(rng, 2, 7) * 1000 + U.randInt(rng, 2, 6) * 100 + U.randInt(rng, 2, 6) * 10 + U.randInt(rng, 1, 5);
      const seq = [base, base + step, base + 2 * step, base + 3 * step];
      const mc = U.makeMC(rng, String(step), ['1', '10', '50', '100', '1000'].filter(x => x !== String(step)));
      return {
        stem: `다음 수들은 몇씩 뛰어 센 것인가요?\n${seq.join(' - ')}`,
        ...mc,
        solution: `앞의 수에서 ${step}씩 커지고 있으므로 ${step}씩 뛰어 센 것입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { seq, step }
      };
    }),

    // [34/57] 2-2_수학_1단원_기본2_Q15 (diff 7) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_1단원_기본2_Q15', 7, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const startMonth = U.randInt(rng, 3, 7);
      const months = U.randInt(rng, 3, 5);
      const endMonth = startMonth + months;
      const startMoney = U.randInt(rng, 1, 4) * 1000 + U.randInt(rng, 1, 9) * 100 + U.randInt(rng, 1, 9) * 10;
      const ans = startMoney + months * 1000;
      return {
        stem: `${name}의 통장에는 ${startMonth}월 현재 ${startMoney}원이 들어 있습니다. 한 달에 1000원씩 계속 저금한다면 ${endMonth}월에는 모두 몇 원이 될까요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `${startMonth}월부터 ${endMonth}월까지는 ${months}개월이므로 1000원씩 ${months}번 뛰어 세면 ${startMoney} + ${months * 1000} = ${ans}(원)입니다.`,
        params: { name, startMonth, endMonth, startMoney, ans }
      };
    }),

    // [35/57] 2-2_수학_1단원_기본2_Q17 (diff 5, IMG_0244 - Strategy A!)
    makeGen('2-2_수학_1단원_기본2_Q17', 5, (rng) => {
      const [n1, n2] = U.pickN(rng, U.NAMES, 2);
      const th = U.randInt(rng, 3, 9);
      const hu = U.randInt(rng, 2, 9);
      const on = U.randInt(rng, 1, 9);
      const big = th * 1000 + hu * 100 + on; // e.g. 8607
      const small = th * 1000 + hu * 10 + on; // e.g. 8067
      const firstIsBig = U.pick(rng, [true, false]);
      const v1 = firstIsBig ? big : small;
      const v2 = firstIsBig ? small : big;
      const ans = firstIsBig ? n1 : n2;
      const svg = PT.renderTemplate('IMG_0244', {
        layout: 'row', cardW: 168, cardH: 96, fontSize: 17, textWeight: 'bold',
        items: [
          { speaker: n1, color: '#3b82f6', lines: [U.numToHangul(v1)] },
          { speaker: n2, color: '#f97316', lines: [String(v2)] }
        ]
      });
      return {
        stem: `그림에서 더 큰 수를 가지고 있는 사람은 누구인가요?`,
        ...U.makeShort(ans),
        solution: `${U.josa(n1, '이/가')} 가진 수 '${U.numToHangul(v1)}'은 ${v1}이고, ${U.josa(n2, '이/가')} 가진 수는 ${v2}입니다. ${big} > ${small}이므로 더 큰 수를 가진 사람은 ${ans}입니다.`,
        svg,
        params: { n1, n2, v1, v2, ans }
      };
    }),

    // [36/57] 2-2_수학_1단원_기본2_Q18 (diff 4)
    makeGen('2-2_수학_1단원_기본2_Q18', 4, (rng) => {
      const base = U.randInt(rng, 2000, 5000);
      const ans = base;
      const dists = [base + U.randInt(rng, 100, 900), base + U.randInt(rng, 1000, 1900), base + U.randInt(rng, 2000, 2900), base + U.randInt(rng, 3000, 4500)];
      const mc = U.makeMC(rng, ans, dists);
      return {
        stem: `다음 중에서 가장 작은 수를 찾아보세요.`,
        ...mc,
        solution: `천의 자리 숫자부터 차례로 비교하면 가장 작은 수는 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { ans, dists }
      };
    }),

    // [37/57] 2-2_수학_1단원_기본2_Q19 (diff 9)
    makeGen('2-2_수학_1단원_기본2_Q19', 9, (rng) => {
      const th = U.randInt(rng, 2, 8);
      const hu = U.randInt(rng, 2, 8);
      const te = U.randInt(rng, 2, 6);
      const o1 = U.randInt(rng, 1, 4);
      const o2 = U.randInt(rng, 6, 9);
      // th_hu_te_o1 > th_hu_□_o2  (since o1 < o2, □ must be < te, so 1..(te-1) -> count = te - 1)
      const left = th * 1000 + hu * 100 + te * 10 + o1;
      const ansCount = te - 1;
      const validList = [];
      for (let d = 1; d < te; d++) validList.push(d);
      const mc = U.makeMC(rng, `${ansCount}개`, ['1개', '2개', '3개', '4개', '5개', '6개'].filter(x => x !== `${ansCount}개`));
      return {
        stem: `1부터 9까지의 수 중에서 □ 안에 들어갈 수 있는 수는 모두 몇 개인가요?\n${left} > ${th}${hu}□${o2}`,
        ...mc,
        solution: `천의 자리(${th})와 백의 자리(${hu})가 같고, 일의 자리는 ${o1} < ${o2}이므로 십의 자리 숫자 □는 ${te}보다 작아야 합니다. 1부터 9까지의 수 중 ${validList.join(', ')}로 모두 ${ansCount}개입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { left, th, hu, o2, ansCount }
      };
    }),

    // [38/57] 2-2_수학_1단원_기본2_Q20 (diff 7) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_1단원_기본2_Q20', 7, (rng) => {
      const [n1, n2] = U.pickN(rng, U.NAMES, 2);
      const b1 = U.randInt(rng, 5, 9), c1 = U.randInt(rng, 1, 8), d1 = U.randInt(rng, 1, 9);
      const b2 = b1 - 1, c2 = U.randInt(rng, 5, 9), d2 = U.randInt(rng, 1, 9);
      const swap = U.pick(rng, [true, false]);
      const p1 = swap ? [b2, c2, d2] : [b1, c1, d1];
      const p2 = swap ? [b1, c1, d1] : [b2, c2, d2];
      const m1 = p1[0] * 1000 + p1[1] * 100 + p1[2] * 10;
      const m2 = p2[0] * 1000 + p2[1] * 100 + p2[2] * 10;
      const ans = m1 > m2 ? n1 : n2;
      const svg = U.renderSimpleTableSVG('모은 돈', ['이름', '1000원', '100원', '10원'], [
        [n1, `${p1[0]}장`, `${p1[1]}개`, `${p1[2]}개`],
        [n2, `${p2[0]}장`, `${p2[1]}개`, `${p2[2]}개`]
      ]);
      return {
        stem: `표를 보고 저금통에 돈을 더 많이 모은 사람은 누구인지 쓰세요.`,
        ...U.makeShort(ans),
        solution: `${U.josa(n1, '은/는')} ${m1}원, ${U.josa(n2, '은/는')} ${m2}원을 모았습니다. ${Math.max(m1, m2)} > ${Math.min(m1, m2)}이므로 더 많이 모은 사람은 ${ans}입니다.`,
        svg,
        params: { n1, n2, m1, m2, ans }
      };
    }),

    // [39/57] 2-2_수학_1단원_기본3_Q01 (diff 2) - 변형: 2빈칸 -> 1빈칸
    makeGen('2-2_수학_1단원_기본3_Q01', 2, (rng) => {
      const diff = U.pick(rng, [1, 10, 20, 50, 100, 200, 300, 400]);
      const base = 1000 - diff;
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n1000은 ${base}보다 □ 큰 수입니다.`,
        ...U.makeShort(diff),
        solution: `1000 - ${base} = ${diff}이므로 1000은 ${base}보다 ${diff} 큰 수입니다.`,
        params: { base, diff }
      };
    }),

    // [40/57] 2-2_수학_1단원_기본3_Q02 (diff 1, IMG_0245)
    makeGen('2-2_수학_1단원_기본3_Q02', 1, (rng) => {
      const b = U.randInt(rng, 2, 9);
      const ans = b * 1000;
      const svg = PT.renderTemplate('IMG_0245', { bills1000: b, coins100: 0, coins10: 0, billsPerRow: 3 });
      return {
        stem: `그림을 보고 □ 안에 알맞은 수를 써넣으세요.\n1000이 ${b}이면 □입니다.`,
        ...U.makeShort(ans),
        solution: `1000원짜리 지폐가 ${b}장이므로 ${ans}입니다.`,
        svg,
        params: { b, ans }
      };
    }),

    // [41/57] 2-2_수학_1단원_기본3_Q03 (diff 4)
    makeGen('2-2_수학_1단원_기본3_Q03', 4, (rng) => {
      const item = U.pick(rng, ['감자', '사과', '귤', '배', '고구마']);
      const boxes = U.pick(rng, [20, 30, 40, 50, 60, 70, 80, 90]);
      const ans = boxes * 100;
      return {
        stem: `${U.josa(item, '이/가')} 한 상자에 100개씩 들어 있다면 ${boxes}상자에 들어 있는 ${U.josa(item, '은/는')} 모두 몇 개인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `100개씩 10상자면 1000개이므로 ${boxes}상자는 1000이 ${boxes / 10}인 수인 ${ans}개입니다.`,
        params: { item, boxes, ans }
      };
    }),

    // [42/57] 2-2_수학_1단원_기본3_Q04 (diff 6, IMG_0246 - Strategy A!)
    makeGen('2-2_수학_1단원_기본3_Q04', 6, (rng) => {
      const [n1, n2, n3] = U.pickN(rng, U.NAMES, 3);
      const th = U.randInt(rng, 2, 9);
      const on = U.randInt(rng, 1, 9);
      const num = th * 1000 + 100 + on; // e.g. 9104 -> 구천백사 (not 구천일백사, not 구천백영사)
      const correctKo = U.numToHangul(num);
      const wrong1 = U.numToHangul(th * 1000) + '일백' + U.numToHangul(on);
      const wrong2 = U.numToHangul(th * 1000) + '백영' + U.numToHangul(on);
      const cards = U.shuffle(rng, [
        { speaker: n1, color: '#ec4899', lines: [wrong1], ok: false },
        { speaker: n2, color: '#3b82f6', lines: [wrong2], ok: false },
        { speaker: n3, color: '#10b981', lines: [correctKo], ok: true }
      ]);
      const ans = cards.find(c => c.ok).speaker;
      const svg = PT.renderTemplate('IMG_0246', {
        layout: 'row', cardW: 146, cardH: 92, fontSize: 15.5, textWeight: 'bold',
        items: cards.map(({ speaker, color, lines }) => ({ speaker, color, lines }))
      });
      return {
        stem: `수 ${num}을 바르게 읽은 사람은 누구인가요?`,
        ...U.makeShort(ans),
        solution: `${num}에서 백의 자리 1은 '일'을 읽지 않고, 십의 자리 0은 읽지 않으므로 '${correctKo}'라고 읽습니다. 따라서 바르게 읽은 사람은 ${ans}입니다.`,
        svg,
        params: { num, correctKo, ans }
      };
    }),

    // [43/57] 2-2_수학_1단원_기본3_Q05 (diff 3) - 변형: 2빈칸 -> 1빈칸
    makeGen('2-2_수학_1단원_기본3_Q05', 3, (rng) => {
      const th = U.randInt(rng, 1, 9);
      const te = U.randInt(rng, 1, 9);
      const on = U.randInt(rng, 1, 9);
      const n = th * 1000 + te * 10 + on;
      const ans = te * 10;
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n${n} = ${th * 1000} + □ + ${on}`,
        ...U.makeShort(ans),
        solution: `${n}은 ${th * 1000}과 ${ans}과 ${on}의 합이므로 □ 안에 알맞은 수는 ${ans}입니다.`,
        params: { n, ans }
      };
    }),

    // [44/57] 2-2_수학_1단원_기본3_Q06 (diff 3)
    makeGen('2-2_수학_1단원_기본3_Q06', 3, (rng) => {
      const [a, b, c, d] = distinctDigits(rng, 4, false);
      const ans = a * 1000 + b * 100 + c * 10 + d;
      const dists = [
        b * 1000 + a * 100 + c * 10 + d,
        a * 1000 + c * 100 + b * 10 + d,
        a * 1000 + b * 100 + d * 10 + c,
        d * 1000 + c * 100 + b * 10 + a
      ];
      const mc = U.makeMC(rng, ans, dists);
      return {
        stem: `천의 자리 숫자가 ${a}, 백의 자리 숫자가 ${b}, 십의 자리 숫자가 ${c}, 일의 자리 숫자가 ${d}인 네 자리 수를 찾아보세요.`,
        ...mc,
        solution: `각 자리의 숫자를 차례대로 쓰면 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { a, b, c, d, ans }
      };
    }),

    // [45/57] 2-2_수학_1단원_기본3_Q07 (diff 5)
    makeGen('2-2_수학_1단원_기본3_Q07', 5, (rng) => {
      const d = U.randInt(rng, 1, 9);
      const makeAt = (pos) => {
        const arr = [];
        for (let i = 0; i < 4; i++) {
          if (i === pos) arr.push(d);
          else {
            let x;
            do { x = U.randInt(rng, i === 0 ? 1 : 0, 9); } while (x === d);
            arr.push(x);
          }
        }
        return arr[0] * 1000 + arr[1] * 100 + arr[2] * 10 + arr[3];
      };
      const correct = makeAt(0);
      const dists = [makeAt(1), makeAt(2), makeAt(3), makeAt(2)];
      while (new Set([correct, ...dists]).size < 5) dists[3] = makeAt(1);
      const mc = U.makeMC(rng, correct, dists);
      return {
        stem: `숫자 ${d}${U.josa(d, '이/가').slice(1)} 나타내는 값이 가장 큰 수를 찾아보세요.`,
        ...mc,
        solution: `숫자 ${d}${U.josa(d, '이/가').slice(1)} 천의 자리에 있을 때 ${d * 1000}으로 가장 큽니다. ${correct}의 천의 자리 숫자가 ${d}이므로 정답은 ${mc.answer}입니다.`,
        params: { d, correct }
      };
    }),

    // [46/57] 2-2_수학_1단원_기본3_Q08 (diff 5)
    makeGen('2-2_수학_1단원_기본3_Q08', 5, (rng) => {
      const th = U.randInt(rng, 1, 7);
      const te = U.randInt(rng, 1, 9);
      const on = U.randInt(rng, 1, 9);
      const start = th * 1000 + 700 + te * 10 + on;
      const ans = start + 300; // crosses thousand
      const mc = U.makeMC(rng, ans, [ans - 100, ans - 90, ans + 100, ans + 200]);
      return {
        stem: `수를 100씩 뛰어 세었을 때 ★에 들어갈 수는 얼마인가요?\n${start} - ${start + 100} - ${start + 200} - ★`,
        ...mc,
        solution: `${start + 200}에서 100씩 뛰어 세면 백의 자리가 9에서 0이 되고 천의 자리가 1 커져 ${ans}이 됩니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { start, ans }
      };
    }),

    // [47/57] 2-2_수학_1단원_기본3_Q09 (diff 7) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_1단원_기본3_Q09', 7, (rng) => {
      const th = U.randInt(rng, 2, 8);
      const times = U.randInt(rng, 4, 7);
      const start = th * 1000 - times * 10;
      const ans = th * 1000;
      return {
        stem: `${start}부터 10씩 ${times}번 뛰어 센 수는 얼마인가요?`,
        ...U.makeShort(ans),
        solution: `${start}부터 10씩 ${times}번 뛰어 세면 ${times * 10}만큼 커지므로 ${start} + ${times * 10} = ${ans}입니다.`,
        params: { start, times, ans }
      };
    }),

    // [48/57] 2-2_수학_1단원_기본3_Q10 (diff 6)
    makeGen('2-2_수학_1단원_기본3_Q10', 6, (rng) => {
      const ref = U.randInt(rng, 3000, 8000);
      const k = U.randInt(rng, 1, 3);
      const larger = [], smaller = [];
      for (let i = 0; i < k; i++) larger.push(ref + U.randInt(rng, 10, 600) + i * 17);
      for (let i = 0; i < 4 - k; i++) smaller.push(ref - U.randInt(rng, 10, 600) - i * 19);
      const list = U.shuffle(rng, [...larger, ...smaller]);
      const mc = U.makeMC(rng, `${k}개`, ['0개', '1개', '2개', '3개', '4개'].filter(x => x !== `${k}개`));
      return {
        stem: `다음 중 ${ref}보다 큰 수는 모두 몇 개인가요?\n[ ${list.join(' ,  ')} ]`,
        ...mc,
        solution: `${ref}보다 큰 수는 ${larger.sort((a,b)=>a-b).join(', ')}로 모두 ${k}개입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { ref, list, k }
      };
    }),

    // [49/57] 2-2_수학_1단원_기본4_Q01 (diff 2)
    makeGen('2-2_수학_1단원_기본4_Q01', 2, (rng) => {
      const a = U.randInt(rng, 1, 9);
      const b = U.pick(rng, [20, 30, 40, 50, 60, 70, 80]);
      const c = U.pick(rng, [200, 300, 400, 500]);
      const wrongBase = U.pick(rng, [700, 800, 600]);
      const wrongAdd = 100;
      const wrongChoice = `${wrongBase}보다 ${wrongAdd} 큰 수`;
      const mc = U.makeMC(rng, wrongChoice, [
        `${1000 - a}보다 ${a} 큰 수`,
        `${1000 - b}보다 ${b} 큰 수`,
        `${1000 - c}보다 ${c} 큰 수`,
        `100개씩 10묶음인 수`
      ]);
      return {
        stem: `1000을 나타내는 수가 아닌 것은 어느 것인가요?`,
        ...mc,
        solution: `${wrongBase}보다 ${wrongAdd} 큰 수는 ${wrongBase + wrongAdd}이므로 1000이 아닙니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { wrongBase, wrongAdd }
      };
    }),

    // [50/57] 2-2_수학_1단원_기본4_Q03 (diff 3)
    makeGen('2-2_수학_1단원_기본4_Q03', 3, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const item = U.pick(rng, ['음료수', '공책', '필통', '주스']);
      const cnt = U.randInt(rng, 3, 8);
      const money = cnt * 1000;
      const mc = U.makeMC(rng, `${cnt}개`, U.numDistractors(rng, cnt, [-2, -1, 1, 2, 3], 1, 10, x => `${x}개`));
      return {
        stem: `${U.josa(name, '이/가')} 가지고 있는 돈이 ${money}원이라면, 한 개에 1000원인 ${U.josa(item, '을/를')} 몇 개까지 살 수 있을까요?`,
        ...mc,
        solution: `${money}원은 1000원이 ${cnt}개이므로 ${cnt}개까지 살 수 있습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { name, item, money, cnt }
      };
    }),

    // [51/57] 2-2_수학_1단원_기본4_Q04 (diff 2) - 변형: 복수 소문항 -> 객관식
    makeGen('2-2_수학_1단원_기본4_Q04', 2, (rng) => {
      const [th, hu, te, on] = distinctDigits(rng, 4, false);
      const n = th * 1000 + hu * 100 + te * 10 + on;
      const ko = U.numToHangul(n);
      const mc = U.makeMC(rng, ko, [
        U.numToHangul(th * 1000 + te * 100 + hu * 10 + on),
        U.numToHangul(th * 1000 + hu * 100 + on * 10 + te),
        U.numToHangul(hu * 1000 + th * 100 + te * 10 + on),
        U.numToHangul(th * 1000 + hu * 100 + te * 10)
      ]);
      return {
        stem: `네 자리 수 ${n}을 바르게 읽은 것을 고르세요.`,
        ...mc,
        solution: `${n}은 1000이 ${th}, 100이 ${hu}, 10이 ${te}, 1이 ${on}인 수이므로 '${ko}'라고 읽습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { n, ko }
      };
    }),

    // [52/57] 2-2_수학_1단원_기본4_Q05 (diff 3)
    makeGen('2-2_수학_1단원_기본4_Q05', 3, (rng) => {
      const [a, b, c, d] = distinctDigits(rng, 4, false);
      const n = a * 1000 + b * 100 + c * 10 + d;
      const idx = U.randInt(rng, 0, 3);
      const target = [a, b, c, d][idx];
      const ans = ['천의 자리', '백의 자리', '십의 자리', '일의 자리'][idx];
      return {
        stem: `네 자리 수 ${n}에서 숫자 ${target}${U.josa(target, '은/는').slice(1)} 어느 자리 숫자인가요?`,
        ...U.makeShort(ans),
        solution: `${n}에서 숫자 ${target}${U.josa(target, '은/는').slice(1)} ${ans} 숫자입니다.`,
        params: { n, target, ans }
      };
    }),

    // [53/57] 2-2_수학_1단원_기본4_Q06 (diff 7) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_1단원_기본4_Q06', 7, (rng) => {
      const d = U.randInt(rng, 2, 9);
      const makeAt = (pos) => {
        const arr = [];
        for (let i = 0; i < 4; i++) {
          if (i === pos) arr.push(d);
          else {
            let x;
            do { x = U.randInt(rng, i === 0 ? 1 : 0, 9); } while (x === d);
            arr.push(x);
          }
        }
        return arr[0] * 1000 + arr[1] * 100 + arr[2] * 10 + arr[3];
      };
      const nH = makeAt(1), nT = makeAt(2), nO = makeAt(3);
      const list = U.shuffle(rng, [nH, nT, nO]);
      return {
        stem: `다음 세 수 중에서 숫자 ${d}${U.josa(d, '이/가').slice(1)} 나타내는 값이 가장 작은 수는 얼마인가요?\n[ ${list.join(' ,  ')} ]`,
        ...U.makeShort(nO),
        solution: `${nH}에서 ${d}은 ${d * 100}, ${nT}에서 ${d}은 ${d * 10}, ${nO}에서 ${d}은 ${d}을 나타냅니다. 따라서 가장 작은 수는 ${nO}입니다.`,
        params: { d, list, ans: nO }
      };
    }),

    // [54/57] 2-2_수학_1단원_기본4_Q07 (diff 9, IMG_0247)
    makeGen('2-2_수학_1단원_기본4_Q07', 9, (rng) => {
      const nz = U.pickN(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => a - b);
      const cards = U.shuffle(rng, [0, ...nz]);
      // Smallest 4-digit number: nz[0], 0, nz[1], nz[2]
      const ans = nz[0] * 1000 + 0 * 100 + nz[1] * 10 + nz[2];
      const svg = PT.renderTemplate('IMG_0247', { digits: cards });
      return {
        stem: `4장의 수 카드를 한 번씩 사용하여 만들 수 있는 네 자리 수 중에서 가장 작은 수는 얼마인가요?`,
        ...U.makeShort(ans),
        solution: `천의 자리에는 0이 올 수 없으므로 0을 제외한 가장 작은 수 ${nz[0]}을 천의 자리에 놓고, 나머지를 작은 수부터 놓으면 ${ans}입니다.`,
        svg,
        params: { cards, ans }
      };
    }),

    // [55/57] 2-2_수학_1단원_기본4_Q08 (diff 6, IMG_0248)
    makeGen('2-2_수학_1단원_기본4_Q08', 6, (rng) => {
      const start = U.randInt(rng, 1, 7) * 1000 + U.randInt(rng, 1, 5) * 100 + U.pick(rng, [10, 20, 30, 50, 70]);
      const blankIdx = U.randInt(rng, 2, 6);
      const values = [];
      for (let i = 0; i < 8; i++) values.push(i === blankIdx ? null : start + i * 100);
      const ans = start + blankIdx * 100;
      const svg = PT.renderTemplate('IMG_0248', { values });
      return {
        stem: `${start}부터 100씩 커지는 수 카드가 차례대로 놓여 있습니다. 빈 곳에 알맞은 수를 써넣으세요.`,
        ...U.makeShort(ans),
        solution: `100씩 커지는 규칙이므로 ${ans - 100}보다 100 큰 수인 ${ans}이 빈 곳에 들어갑니다.`,
        svg,
        params: { start, blankIdx, ans }
      };
    }),

    // [56/57] 2-2_수학_1단원_기본4_Q09 (diff 4)
    makeGen('2-2_수학_1단원_기본4_Q09', 4, (rng) => {
      const step = U.pick(rng, [10, 100, 1000]);
      const base = step === 1000
        ? U.randInt(rng, 1, 5) * 1000 + U.randInt(rng, 123, 876)
        : U.randInt(rng, 2, 7) * 1000 + U.randInt(rng, 1, 5) * 100 + U.randInt(rng, 1, 5) * 10 + U.randInt(rng, 1, 9);
      const seq = [base, base + step, base + 2 * step, base + 3 * step];
      return {
        stem: `주어진 수들은 얼마씩 뛰어 센 것인지 구해 보세요.\n${seq.join(' - ')}`,
        ...U.makeShort(step),
        solution: `${seq[0]}에서 ${seq[1]}로 ${step}씩 커지고 있으므로 ${step}씩 뛰어 센 것입니다.`,
        params: { seq, step }
      };
    }),

    // [57/57] 2-2_수학_1단원_기본4_Q10 (diff 5)
    makeGen('2-2_수학_1단원_기본4_Q10', 5, (rng) => {
      const th = U.randInt(rng, 5, 9);
      const ans = th * 1000 + U.randInt(rng, 6, 9) * 100 + U.randInt(rng, 10, 99);
      const dists = [
        th * 1000 + U.randInt(rng, 1, 5) * 100 + U.randInt(rng, 10, 99),
        th * 1000 + U.randInt(rng, 0, 4) * 100 + U.randInt(rng, 10, 99),
        (th - 1) * 1000 + U.randInt(rng, 6, 9) * 100 + U.randInt(rng, 10, 99),
        (th - 1) * 1000 + U.randInt(rng, 1, 5) * 100 + U.randInt(rng, 10, 99)
      ];
      const mc = U.makeMC(rng, ans, dists);
      return {
        stem: `다음 중에서 가장 큰 수를 찾아보세요.`,
        ...mc,
        solution: `천의 자리와 백의 자리 숫자를 차례로 비교하면 가장 큰 수는 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { ans, dists }
      };
    })
  ];

  root.MATH22_UNIT1 = GENERATORS;
  if (typeof module === 'object' && module && module.exports) module.exports = GENERATORS;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));


/* === gen_unit2.js === */
/* 초2 2학기 2단원 (곱셈구구) 동적 문항 생성기 - 57문항 */
(function (root) {
  'use strict';

  const U = (typeof module === 'object' && module.exports) ? require('./shared_utils.js') : root.MATH22_UTILS;
  const PT = (typeof module === 'object' && module.exports) ? require('./pt_runtime_2-2.js') : root.PT_RUNTIME_2_2;
  const UNIT = '2단원';

  function makeGen(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed) {
        const rng = U.createRng(seed, sourceId);
        const res = fn(rng);
        return {
          stem: res.stem,
          choices: res.choices || null,
          answer: res.answer,
          answerType: res.answerType,
          solution: res.solution,
          svg: res.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: res.params || {}
        };
      }
    };
  }

  const GENERATORS = [
    // [1/57] 2-2_수학_2단원_기본1_Q01 (diff 1, IMG_0249) - 변형: 복수 빈칸 -> 1빈칸
    makeGen('2-2_수학_2단원_기본1_Q01', 1, (rng) => {
      const pairs = U.randInt(rng, 3, 7);
      const ans = 2 * pairs;
      const svg = PT.renderTemplate('IMG_0249', { pairs, color1: '#facc15', color2: '#fde047' });
      const adds = Array(pairs).fill('2').join(' + ');
      return {
        stem: `그림을 보고 신발은 모두 몇 짝인지 □ 안에 알맞은 수를 써넣으세요.\n${adds} = 2 × ${pairs} = □`,
        ...U.makeShort(ans),
        solution: `신발이 2짝씩 ${pairs}켤레 있으므로 2 × ${pairs} = ${ans}(짝)입니다.`,
        svg,
        params: { pairs, ans }
      };
    }),

    // [2/57] 2-2_수학_2단원_기본1_Q02 (diff 4)
    makeGen('2-2_수학_2단원_기본1_Q02', 4, (rng) => {
      const dan = U.pick(rng, [2, 3, 5]);
      const mults = U.pickN(rng, [2, 3, 4, 5, 6, 7, 8, 9], 4).map(k => dan * k);
      let wrong;
      do { wrong = U.randInt(rng, dan * 2, dan * 9); } while (wrong % dan === 0);
      const mc = U.makeMC(rng, String(wrong), mults.map(String));
      return {
        stem: `${dan}단 곱셈구구의 값이 아닌 것은 어느 것인가요?`,
        ...mc,
        solution: `${dan}단 곱셈구구의 값은 모두 ${dan}의 배수입니다. ${wrong}${U.josa(wrong, '은/는').slice(String(wrong).length)} ${dan}단 곱셈구구의 값이 아니므로 정답은 ${mc.answer}입니다.`,
        params: { dan, wrong, mults }
      };
    }),

    // [3/57] 2-2_수학_2단원_기본1_Q03 (diff 2) - 변형: 그리기+계산 -> 단답
    makeGen('2-2_수학_2단원_기본1_Q03', 2, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const ans = 5 * k;
      return {
        stem: `5씩 ${k}묶음으로 나타내어 계산할 때, 5 × ${k}의 값은 얼마인가요?`,
        ...U.makeShort(ans),
        solution: `5를 ${k}번 더하면 ${ans}이므로 5 × ${k} = ${ans}입니다.`,
        params: { k, ans }
      };
    }),

    // [4/57] 2-2_수학_2단원_기본1_Q04 (diff 1) - 변형: 2빈칸 -> 1빈칸
    makeGen('2-2_수학_2단원_기본1_Q04', 1, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const ans = 5 * k;
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n5 × ${k} = □`,
        ...U.makeShort(ans),
        solution: `5단 곱셈구구에서 5 × ${k} = ${ans}입니다.`,
        params: { k, ans }
      };
    }),

    // [5/57] 2-2_수학_2단원_기본1_Q05 (diff 3)
    makeGen('2-2_수학_2단원_기본1_Q05', 3, (rng) => {
      const plates = U.randInt(rng, 4, 9);
      const item = U.pick(rng, ['떡', '만두', '쿠키', '방울토마토']);
      const ans = 5 * plates;
      const mc = U.makeMC(rng, `${ans}개`, U.numDistractors(rng, ans, [-15, -10, -5, 5, 10, 15], 5, 60, x => `${x}개`));
      return {
        stem: `접시 한 개에 ${U.josa(item, '이/가')} 5개씩 놓여 있습니다. 접시 ${plates}개에 놓여 있는 ${U.josa(item, '은/는')} 모두 몇 개인가요?`,
        ...mc,
        solution: `5개씩 ${plates}접시이므로 5 × ${plates} = ${ans}(개)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { item, plates, ans }
      };
    }),

    // [6/57] 2-2_수학_2단원_기본1_Q06 (diff 4)
    makeGen('2-2_수학_2단원_기본1_Q06', 4, (rng) => {
      const dan = U.pick(rng, [3, 4, 6]);
      const ks = U.pickN(rng, [2, 3, 4, 5, 6, 7, 8, 9], 5);
      const badK = ks[0];
      const badVal = dan * badK + U.pick(rng, [-2, -1, 1, 2]);
      const wrongExpr = `${dan} × ${badK} = ${badVal}`;
      const okExprs = ks.slice(1).map(k => `${dan} × ${k} = ${dan * k}`);
      const mc = U.makeMC(rng, wrongExpr, okExprs);
      return {
        stem: `${dan}단 곱셈구구가 잘못된 것을 찾아보세요.`,
        ...mc,
        solution: `${dan} × ${badK} = ${dan * badK}이므로 '${wrongExpr}'은 잘못되었습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { dan, badK, badVal }
      };
    }),

    // [7/57] 2-2_수학_2단원_기본1_Q07 (diff 2) - 변형: 3빈칸 -> 1핵심 빈칸
    makeGen('2-2_수학_2단원_기본1_Q07', 2, (rng) => {
      const dan = U.pick(rng, [6, 7, 8]);
      const k = U.randInt(rng, 3, 8);
      const prev = dan * k;
      const ans = dan * (k + 1);
      return {
        stem: `${dan} × ${k + 1}을 계산하는 방법입니다. □ 안에 알맞은 수를 써넣으세요.\n${dan} × ${k} = ${prev}에 ${dan}을 더하면 ${dan} × ${k + 1} = □입니다.`,
        ...U.makeShort(ans),
        solution: `${dan} × ${k + 1}은 ${dan} × ${k}(=${prev})보다 ${dan} 더 크므로 ${prev} + ${dan} = ${ans}입니다.`,
        params: { dan, k, prev, ans }
      };
    }),

    // [8/57] 2-2_수학_2단원_기본1_Q08 (diff 3, IMG_0250) - 변형: 2빈칸 -> 객관식
    makeGen('2-2_수학_2단원_기본1_Q08', 3, (rng) => {
      const groups = U.randInt(rng, 3, 6);
      const perGroup = 6;
      const ans = perGroup * groups;
      const svg = PT.renderTemplate('IMG_0250', { groups, perGroup, color: '#fb923c' });
      const mc = U.makeMC(rng, `6 × ${groups} = ${ans}`, [
        `6 × ${groups - 1} = ${6 * (groups - 1)}`,
        `6 × ${groups + 1} = ${6 * (groups + 1)}`,
        `6 × ${groups} = ${ans + 6}`,
        `5 × ${groups} = ${5 * groups}`
      ]);
      return {
        stem: `그림의 귤은 모두 몇 개인지 바른 곱셈식을 고르세요.`,
        ...mc,
        solution: `귤이 6개씩 ${groups}묶음이므로 6 × ${groups} = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { groups, perGroup, ans }
      };
    }),

    // [9/57] 2-2_수학_2단원_기본1_Q09 (diff 4) - 변형: ○표 -> 객관식
    makeGen('2-2_수학_2단원_기본1_Q09', 4, (rng) => {
      const pairs = [
        [3, U.randInt(rng, 4, 9)],
        [6, U.randInt(rng, 2, 7)],
        [4, U.randInt(rng, 3, 8)],
        [5, U.randInt(rng, 2, 7)],
        [7, U.randInt(rng, 2, 6)]
      ];
      // ensure unique maximum
      const vals = pairs.map(([a, b]) => a * b);
      let maxV = Math.max(...vals);
      // force unique max by boosting index 0
      const maxA = 6, maxB = U.randInt(rng, 6, 9);
      maxV = maxA * maxB;
      const exprs = [`${maxA} × ${maxB}`];
      const used = new Set([maxV]);
      for (const [a, b] of [[3, 5], [3, 7], [6, 3], [3, 8], [6, 4], [3, 9], [6, 5]]) {
        if (a * b < maxV && !used.has(a * b)) {
          used.add(a * b);
          exprs.push(`${a} × ${b}`);
        }
        if (exprs.length === 5) break;
      }
      const mc = U.makeMC(rng, exprs[0], exprs.slice(1));
      return {
        stem: `다음 중에서 곱이 가장 큰 식을 고르세요.`,
        ...mc,
        solution: `${exprs[0]} = ${maxV}로 나머지 식의 곱보다 가장 큽니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { best: exprs[0], maxV }
      };
    }),

    // [10/57] 2-2_수학_2단원_기본1_Q10 (diff 2, IMG_0251) - 변형: 2빈칸 -> 단답
    makeGen('2-2_수학_2단원_기본1_Q10', 2, (rng) => {
      const bundles = U.randInt(rng, 4, 8);
      const perBundle = 4;
      const ans = perBundle * bundles;
      const svg = PT.renderTemplate('IMG_0251', { bundles, perBundle, fill: '#facc15' });
      return {
        stem: `그림을 보고 바나나는 모두 몇 개인지 구하세요.\n4 × ${bundles} = □`,
        ...U.makeShort(ans),
        solution: `4개씩 ${bundles}묶음이므로 4 × ${bundles} = ${ans}(개)입니다.`,
        svg,
        params: { bundles, perBundle, ans }
      };
    }),

    // [11/57] 2-2_수학_2단원_기본1_Q12 (diff 7, IMG_0252) - 변형: 4개 곱셈식 -> 객관식
    makeGen('2-2_수학_2단원_기본1_Q12', 7, (rng) => {
      const cfg = U.pick(rng, [
        { rows: 4, cols: 6, total: 24, valid: ['3 × 8', '4 × 6', '6 × 4', '8 × 3'], wrong: '4 × 7' },
        { rows: 3, cols: 6, total: 18, valid: ['2 × 9', '3 × 6', '6 × 3', '9 × 2'], wrong: '4 × 5' },
        { rows: 4, cols: 4, total: 16, valid: ['2 × 8', '4 × 4', '8 × 2', '16 × 1'], wrong: '3 × 6' },
        { rows: 3, cols: 4, total: 12, valid: ['2 × 6', '3 × 4', '4 × 3', '6 × 2'], wrong: '3 × 5' }
      ]);
      const svg = PT.renderTemplate('IMG_0252', { rows: cfg.rows, cols: cfg.cols, color: '#ef4444' });
      const mc = U.makeMC(rng, cfg.wrong, cfg.valid);
      return {
        stem: `상자에 들어 있는 사과의 수를 나타낸 곱셈식으로 알맞지 않은 것을 고르세요.`,
        ...mc,
        solution: `상자 안의 사과는 ${cfg.rows} × ${cfg.cols} = ${cfg.total}(개)입니다. '${cfg.wrong}'은 곱이 ${cfg.total}이 아니므로 정답은 ${mc.answer}입니다.`,
        svg,
        params: cfg
      };
    }),

    // [12/57] 2-2_수학_2단원_기본1_Q13 (diff 2, IMG_0253)
    makeGen('2-2_수학_2단원_기본1_Q13', 2, (rng) => {
      const pods = U.randInt(rng, 2, 6);
      const perPod = 7;
      const ans = perPod * pods;
      const correct = `7 × ${pods} = ${ans}`;
      const dists = [2, 3, 4, 5, 6, 7, 8].filter(p => p !== pods).slice(0, 4).map(p => `7 × ${p} = ${7 * p}`);
      const svg = PT.renderTemplate('IMG_0253', { pods, perPod, podFill: '#dcfce7', peaFill: '#22c55e' });
      const mc = U.makeMC(rng, correct, dists);
      return {
        stem: `그림을 보고 완두콩의 수를 곱셈식으로 바르게 나타낸 것을 고르세요.`,
        ...mc,
        solution: `완두콩이 7개씩 ${pods}꼬투리 있으므로 ${correct}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { pods, perPod, ans }
      };
    }),

    // [13/57] 2-2_수학_2단원_기본1_Q14 (diff 1) - 변형: 2소문항 -> 1단답
    makeGen('2-2_수학_2단원_기본1_Q14', 1, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const ans = 9 * k;
      return {
        stem: `다음을 계산하세요.\n9 × ${k} = □`,
        ...U.makeShort(ans),
        solution: `9단 곱셈구구에서 9 × ${k} = ${ans}입니다.`,
        params: { k, ans }
      };
    }),

    // [14/57] 2-2_수학_2단원_기본1_Q15 (diff 9) - 변형: 서술형+복수답 -> 최대/개수 단답
    makeGen('2-2_수학_2단원_기본1_Q15', 9, (rng) => {
      const dan = U.pick(rng, [7, 8, 9]);
      const maxK = U.randInt(rng, 3, 7);
      const limit = dan * maxK + U.randInt(rng, 1, dan - 1);
      const valid = [];
      for (let i = 1; i <= maxK; i++) valid.push(i);
      return {
        stem: `1부터 9까지의 수 중에서 □ 안에 들어갈 수 있는 수는 모두 몇 개인가요?\n${limit} > ${dan} × □`,
        ...U.makeShort(maxK),
        solution: `${dan} × ${maxK} = ${dan * maxK} < ${limit}이고, ${dan} × ${maxK + 1} = ${dan * (maxK + 1)} > ${limit}입니다. 따라서 □ 안에 들어갈 수 있는 수는 ${valid.join(', ')}로 모두 ${maxK}개입니다.`,
        params: { dan, limit, maxK }
      };
    }),

    // [15/57] 2-2_수학_2단원_기본1_Q16 (diff 3) - 변형: 복수 빈칸 -> 1핵심 빈칸
    makeGen('2-2_수학_2단원_기본1_Q16', 3, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const svg = U.renderSimpleTableSVG('1단 곱셈표', ['×', '1', '2', String(k), '9'], [['1', '1', '2', '□', '9']]);
      return {
        stem: `1단 곱셈표의 □ 안에 알맞은 수를 써넣으세요.`,
        ...U.makeShort(k),
        solution: `1에 어떤 수를 곱하면 항상 그 수 자신이 되므로 1 × ${k} = ${k}입니다.`,
        svg,
        params: { k }
      };
    }),

    // [16/57] 2-2_수학_2단원_기본1_Q17 (diff 5)
    makeGen('2-2_수학_2단원_기본1_Q17', 5, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const correct = `${k} × 1`;
      const ns = U.pickN(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const dists = [`0 × ${ns[0]}`, `${ns[1]} × 0`, `0 × ${ns[2]}`, `${ns[3]} × 0`];
      const mc = U.makeMC(rng, correct, dists);
      return {
        stem: `계산 결과가 나머지와 다른 하나는 어느 것인가요?`,
        ...mc,
        solution: `어떤 수에 0을 곱하면 항상 0이지만, ${correct} = ${k}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { k, correct }
      };
    }),

    // [17/57] 2-2_수학_2단원_기본1_Q18 (diff 4)
    makeGen('2-2_수학_2단원_기본1_Q18', 4, (rng) => {
      const dan = U.randInt(rng, 2, 9);
      const dists = [2, 3, 4, 5, 6, 7, 8, 9].filter(d => d !== dan);
      const mc = U.makeMC(rng, `${dan}단`, U.pickN(rng, dists, 4).map(d => `${d}단`));
      return {
        stem: `곱하는 수가 1씩 커질 때마다 곱이 ${dan}씩 커지는 곱셈구구는 몇 단인가요?`,
        ...mc,
        solution: `${dan}단 곱셈구구는 곱이 ${dan}씩 커집니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { dan }
      };
    }),

    // [18/57] 2-2_수학_2단원_기본1_Q19 (diff 5)
    makeGen('2-2_수학_2단원_기본1_Q19', 5, (rng) => {
      const a = U.randInt(rng, 2, 8);
      let b;
      do { b = U.randInt(rng, 2, 9); } while (b === a);
      const ans = `${b}×${a}`;
      return {
        stem: `곱셈표에서 ${a}×${b}와 두 수의 순서를 바꾸어 곱이 같은 곱셈구구를 써 보세요. (예: 9×5)`,
        ...U.makeShort(ans),
        solution: `두 수의 순서를 바꾸어 곱해도 곱은 같으므로 ${a}×${b} = ${b}×${a} = ${a * b}입니다.`,
        params: { a, b, ans }
      };
    }),

    // [19/57] 2-2_수학_2단원_기본1_Q20 (diff 8) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_2단원_기본1_Q20', 8, (rng) => {
      const a1 = U.randInt(rng, 3, 8), b1 = U.randInt(rng, 3, 6);
      const a2 = U.randInt(rng, 3, 8), b2 = U.randInt(rng, 2, 6);
      const ans = a1 * b1 + a2 * b2;
      return {
        stem: `책꽂이에 동화책과 위인전이 꽂혀 있습니다. 동화책은 한 칸에 ${a1}권씩 ${b1}칸에 꽂혀 있고, 위인전은 한 칸에 ${a2}권씩 ${b2}칸에 꽂혀 있다면, 책꽂이에 꽂혀 있는 책은 모두 몇 권인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `동화책은 ${a1} × ${b1} = ${a1 * b1}(권), 위인전은 ${a2} × ${b2} = ${a2 * b2}(권)이므로 모두 ${a1 * b1} + ${a2 * b2} = ${ans}(권)입니다.`,
        params: { a1, b1, a2, b2, ans }
      };
    }),

    // [20/57] 2-2_수학_2단원_기본2_Q01 (diff 1, IMG_0254) - 변형: 2빈칸 -> 1단답
    makeGen('2-2_수학_2단원_기본2_Q01', 1, (rng) => {
      const plates = U.randInt(rng, 3, 7);
      const ans = 2 * plates;
      const svg = PT.renderTemplate('IMG_0254', { plates, perPlate: 2, color: '#ef4444' });
      return {
        stem: `접시 한 개에 딸기가 2개씩 있습니다. 접시 ${plates}개에 있는 딸기는 모두 몇 개인지 구하세요.\n2 × ${plates} = □`,
        ...U.makeShort(ans),
        solution: `2개씩 ${plates}접시이므로 2 × ${plates} = ${ans}(개)입니다.`,
        svg,
        params: { plates, ans }
      };
    }),

    // [21/57] 2-2_수학_2단원_기본2_Q02 (diff 2, IMG_0255)
    makeGen('2-2_수학_2단원_기본2_Q02', 2, (rng) => {
      const rows = U.pick(rng, [2, 3]);
      const cols = U.randInt(rng, 2, 4);
      const bikes = rows * cols;
      const ans = bikes * 2;
      const svg = PT.renderTemplate('IMG_0255', { rows, cols, color: '#ef4444' });
      const mc = U.makeMC(rng, `${ans}개`, U.numDistractors(rng, ans, [-6, -4, -2, 2, 4, 6], 4, 30, x => `${x}개`));
      return {
        stem: `그림의 두발자전거의 바퀴는 모두 몇 개인가요?`,
        ...mc,
        solution: `두발자전거가 ${bikes}대 있고 한 대에 바퀴가 2개씩이므로 2 × ${bikes} = ${ans}(개)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { rows, cols, bikes, ans }
      };
    }),

    // [22/57] 2-2_수학_2단원_기본2_Q03 (diff 3, IMG_0256)
    makeGen('2-2_수학_2단원_기본2_Q03', 3, (rng) => {
      const step = U.pick(rng, [3, 4, 5]);
      const jumps = U.randInt(rng, 4, 7);
      const ans = step * jumps;
      const svg = PT.renderTemplate('IMG_0256', { step, jumps, hideLast: true });
      return {
        stem: `수직선을 보고 □ 안에 알맞은 수를 써넣으세요.\n${step} × ${jumps} = □`,
        ...U.makeShort(ans),
        solution: `${step}씩 ${jumps}번 뛰어 세면 ${ans}이므로 ${step} × ${jumps} = ${ans}입니다.`,
        svg,
        params: { step, jumps, ans }
      };
    }),

    // [23/57] 2-2_수학_2단원_기본2_Q04 (diff 5)
    makeGen('2-2_수학_2단원_기본2_Q04', 5, (rng) => {
      const dan = 5;
      const lim = U.pick(rng, [20, 25, 30, 35]);
      const smallK = lim / 5 - U.randInt(rng, 1, 2);
      const big1 = lim / 5 + 1;
      const big2 = lim / 5 + 2;
      const items = U.shuffle(rng, [
        { expr: `${dan} × ${smallK}`, ok: true },
        { expr: `${dan} × ${big1}`, ok: false },
        { expr: `${dan} × ${big2}`, ok: false }
      ]);
      const tags = ['㉠', '㉡', '㉢'];
      const ans = tags[items.findIndex(x => x.ok)];
      return {
        stem: `곱이 ${lim}보다 작은 것을 찾아 기호를 쓰세요.\n${tags.map((t, i) => `${t} ${items[i].expr}`).join('   ')}`,
        ...U.makeShort(ans),
        solution: `${dan} × ${smallK} = ${dan * smallK}로 ${lim}보다 작습니다. 따라서 정답은 ${ans}입니다.`,
        params: { lim, smallK, ans }
      };
    }),

    // [24/57] 2-2_수학_2단원_기본2_Q05 (diff 1) - 변형: 복수 빈칸 -> 1핵심 빈칸
    makeGen('2-2_수학_2단원_기본2_Q05', 1, (rng) => {
      const dan = U.pick(rng, [3, 4, 6]);
      const k = U.randInt(rng, 3, 7);
      const ans = dan * k;
      const adds = Array(k).fill(String(dan)).join(' + ');
      return {
        stem: `${dan} × ${k}을 계산하는 방법입니다. □ 안에 알맞은 수를 써넣으세요.\n${dan}씩 ${k}번 더하면 ${adds} = □입니다.`,
        ...U.makeShort(ans),
        solution: `${dan}을 ${k}번 더하면 ${dan} × ${k} = ${ans}입니다.`,
        params: { dan, k, ans }
      };
    }),

    // [25/57] 2-2_수학_2단원_기본2_Q06 (diff 2) - 변형: 2소문항 -> 1단답
    makeGen('2-2_수학_2단원_기본2_Q06', 2, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const ans = 6 * k;
      return {
        stem: `다음을 계산하세요.\n6 × ${k} = □`,
        ...U.makeShort(ans),
        solution: `6단 곱셈구구에서 6 × ${k} = ${ans}입니다.`,
        params: { k, ans }
      };
    }),

    // [26/57] 2-2_수학_2단원_기본2_Q07 (diff 4) - 변형: △표 -> 객관식
    makeGen('2-2_수학_2단원_기본2_Q07', 4, (rng) => {
      const minA = 3, minB = U.randInt(rng, 2, 5);
      const minV = minA * minB;
      const exprs = [`${minA} × ${minB}`];
      const used = new Set([minV]);
      for (const [a, b] of [[6, 3], [3, 7], [6, 4], [3, 9], [6, 5], [6, 6], [6, 7]]) {
        if (a * b > minV && !used.has(a * b)) {
          used.add(a * b);
          exprs.push(`${a} × ${b}`);
        }
        if (exprs.length === 5) break;
      }
      const mc = U.makeMC(rng, exprs[0], exprs.slice(1));
      return {
        stem: `다음 중에서 곱이 가장 작은 식을 고르세요.`,
        ...mc,
        solution: `${exprs[0]} = ${minV}로 가장 작습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { minExpr: exprs[0], minV }
      };
    }),

    // [27/57] 2-2_수학_2단원_기본2_Q08 (diff 2, IMG_0257)
    makeGen('2-2_수학_2단원_기본2_Q08', 2, (rng) => {
      const count = U.randInt(rng, 3, 8);
      const ans = 4 * count;
      const svg = PT.renderTemplate('IMG_0257', { count, color: '#4ade80' });
      const mc = U.makeMC(rng, `${ans}장`, U.numDistractors(rng, ans, [-12, -8, -4, 4, 8, 12], 4, 44, x => `${x}장`));
      return {
        stem: `그림의 네잎클로버의 잎은 모두 몇 장인가요?`,
        ...mc,
        solution: `잎이 4장씩 ${count}개 있으므로 4 × ${count} = ${ans}(장)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { count, ans }
      };
    }),

    // [28/57] 2-2_수학_2단원_기본2_Q09 (diff 3) - 변형: 복수 빈칸 -> 1핵심 빈칸
    makeGen('2-2_수학_2단원_기본2_Q09', 3, (rng) => {
      const start = U.randInt(rng, 2, 5);
      const blankPos = U.randInt(rng, 1, 3);
      const cols = [start, start + 1, start + 2, start + 3];
      const vals = cols.map((c, i) => i === blankPos ? '□' : String(8 * c));
      const ans = 8 * cols[blankPos];
      const svg = U.renderSimpleTableSVG('8단 곱셈표', ['×', ...cols.map(String)], [['8', ...vals]]);
      return {
        stem: `8단 곱셈표의 □ 안에 알맞은 수를 써넣으세요.`,
        ...U.makeShort(ans),
        solution: `8 × ${cols[blankPos]} = ${ans}이므로 □ 안에 들어갈 수는 ${ans}입니다.`,
        svg,
        params: { cols, blankPos, ans }
      };
    }),

    // [29/57] 2-2_수학_2단원_기본2_Q10 (diff 9)
    makeGen('2-2_수학_2단원_기본2_Q10', 9, (rng) => {
      const pair = U.pick(rng, [
        { a: 8, b: 4, common: [8, 16, 24, 32] },
        { a: 6, b: 3, common: [6, 12, 18, 24] },
        { a: 6, b: 2, common: [6, 12, 18] },
        { a: 9, b: 3, common: [9, 18, 27] },
        { a: 4, b: 2, common: [4, 8, 12, 16] }
      ]);
      const ans = pair.common.length;
      const mc = U.makeMC(rng, `${ans}개`, ['2개', '3개', '4개', '5개', '6개', '7개'].filter(x => x !== `${ans}개`));
      return {
        stem: `${pair.a}단 곱셈구구(1~9까지 곱한 수)이면서 ${pair.b}단 곱셈구구에도 있는 수는 모두 몇 개인가요?`,
        ...mc,
        solution: `${pair.a}단과 ${pair.b}단 곱셈구구에 공통으로 있는 수는 ${pair.common.join(', ')}로 모두 ${ans}개입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { ...pair, ans }
      };
    }),

    // [30/57] 2-2_수학_2단원_기본2_Q11 (diff 4)
    makeGen('2-2_수학_2단원_기본2_Q11', 4, (rng) => {
      const dan = U.pick(rng, [7, 8, 9]);
      const ks = U.pickN(rng, [2, 3, 4, 5, 6, 7, 8, 9], 5);
      const okExpr = `${dan} × ${ks[0]} = ${dan * ks[0]}`;
      const badExprs = ks.slice(1).map((k, idx) => `${dan} × ${k} = ${dan * k + (idx % 2 === 0 ? -1 : 2)}`);
      const mc = U.makeMC(rng, okExpr, badExprs);
      return {
        stem: `${dan}단 곱셈구구를 바르게 계산한 식을 찾아보세요.`,
        ...mc,
        solution: `${okExpr}만 바르게 계산되었습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { dan, okExpr }
      };
    }),

    // [31/57] 2-2_수학_2단원_기본2_Q12 (diff 7) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_2단원_기본2_Q12', 7, (rng) => {
      const cap = U.randInt(rng, 6, 9);
      const rides = U.randInt(rng, 4, 9);
      const ans = cap * rides;
      return {
        stem: `한 대에 ${cap}명씩 탈 수 있는 놀이기구가 있습니다. 놀이기구가 모두 ${rides}대라면 한 번에 탈 수 있는 사람은 모두 몇 명인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `${cap}명씩 ${rides}대이므로 ${cap} × ${rides} = ${ans}(명)입니다.`,
        params: { cap, rides, ans }
      };
    }),

    // [32/57] 2-2_수학_2단원_기본2_Q13 (diff 5)
    makeGen('2-2_수학_2단원_기본2_Q13', 5, (rng) => {
      const [n1, n2, n3] = U.pickN(rng, U.NAMES, 3);
      const ks = U.pickN(rng, [2, 3, 4, 5, 6, 7, 8, 9], 3);
      const wrongIdx = U.randInt(rng, 0, 2);
      const names = [n1, n2, n3];
      const lines = ks.map((k, i) => {
        const val = i === wrongIdx ? 9 * k + U.pick(rng, [-2, 2, -1, 1]) : 9 * k;
        return `${names[i]}: "9 × ${k} = ${val}"`;
      });
      const ans = names[wrongIdx];
      return {
        stem: `9단 곱셈구구를 잘못 말한 사람은 누구인가요?\n${lines.join('\n')}`,
        ...U.makeShort(ans),
        solution: `9 × ${ks[wrongIdx]} = ${9 * ks[wrongIdx]}이므로 잘못 말한 사람은 ${ans}입니다.`,
        params: { names, ks, wrongIdx, ans }
      };
    }),

    // [33/57] 2-2_수학_2단원_기본2_Q14 (diff 3)
    makeGen('2-2_수학_2단원_기본2_Q14', 3, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const ans = 9 * k;
      return {
        stem: `빈 곳에 알맞은 수를 써넣으세요.\n9  —( × ${k} )→  □`,
        ...U.makeShort(ans),
        solution: `9 × ${k} = ${ans}입니다.`,
        params: { k, ans }
      };
    }),

    // [34/57] 2-2_수학_2단원_기본2_Q15 (diff 5)
    makeGen('2-2_수학_2단원_기본2_Q15', 5, (rng) => {
      const [a, b, c] = U.pickN(rng, [2, 3, 4, 5, 6, 7, 8, 9], 3);
      const mc = U.makeMC(rng, '1', ['0', '2', '3', '5']);
      return {
        stem: `□ 안에 공통으로 들어갈 수는 얼마인가요?\n${a} × □ = ${a},   □ × ${b} = ${b},   ${c} × □ = ${c}`,
        ...mc,
        solution: `어떤 수에 1을 곱하면 항상 그 수 자신이 되므로 □ 안에 공통으로 들어갈 수는 1입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { a, b, c }
      };
    }),

    // [35/57] 2-2_수학_2단원_기본2_Q16 (diff 5)
    makeGen('2-2_수학_2단원_기본2_Q16', 5, (rng) => {
      const [a, b] = U.pickN(rng, [3, 4, 5, 6, 7, 8, 9], 2);
      const mc = U.makeMC(rng, '0', ['1', '2', String(a), String(b)]);
      return {
        stem: `${a}, ${b}와 같은 어떤 수와 곱했을 때 곱의 값이 항상 0이 되는 수는 얼마인가요?`,
        ...mc,
        solution: `어떤 수와 0을 곱하면 항상 0이 됩니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { a, b }
      };
    }),

    // [36/57] 2-2_수학_2단원_기본2_Q17 (diff 7) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_2단원_기본2_Q17', 7, (rng) => {
      const c0 = U.randInt(rng, 2, 6);
      const c1 = U.randInt(rng, 2, 6);
      const c2 = U.randInt(rng, 1, 5);
      const ans = 0 * c0 + 1 * c1 + 2 * c2;
      return {
        stem: `공 꺼내기 놀이에서 0점짜리 공 ${c0}개, 1점짜리 공 ${c1}개, 2점짜리 공 ${c2}개를 꺼냈습니다. 꺼낸 공의 점수는 모두 몇 점인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `0 × ${c0} = 0, 1 × ${c1} = ${c1}, 2 × ${c2} = ${2 * c2}이므로 모두 ${c1} + ${2 * c2} = ${ans}(점)입니다.`,
        params: { c0, c1, c2, ans }
      };
    }),

    // [37/57] 2-2_수학_2단원_기본2_Q20 (diff 8)
    makeGen('2-2_수학_2단원_기본2_Q20', 8, (rng) => {
      const b2 = U.randInt(rng, 4, 9);
      const b3 = U.randInt(rng, 3, 8);
      const ans = b2 * 2 + b3 * 3;
      const mc = U.makeMC(rng, `${ans}개`, U.numDistractors(rng, ans, [-10, -5, -2, 2, 4, 6], 10, 80, x => `${x}개`));
      return {
        stem: `두발자전거가 ${b2}대, 세발자전거가 ${b3}대 있습니다. 자전거의 바퀴는 모두 몇 개인가요?`,
        ...mc,
        solution: `두발자전거 바퀴는 2 × ${b2} = ${2 * b2}(개), 세발자전거 바퀴는 3 × ${b3} = ${3 * b3}(개)이므로 모두 ${2 * b2} + ${3 * b3} = ${ans}(개)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { b2, b3, ans }
      };
    }),

    // [38/57] 2-2_수학_2단원_기본3_Q01 (diff 4) - 변형: 그리기 -> 단답
    makeGen('2-2_수학_2단원_기본3_Q01', 4, (rng) => {
      const dan = U.pick(rng, [2, 3, 4, 5]);
      const a = U.randInt(rng, 2, 5);
      const diffK = U.randInt(rng, 2, 4);
      const b = a + diffK;
      const ans = dan * diffK;
      return {
        stem: `${dan} × ${b}은 ${dan} × ${a}보다 얼마 더 큰가요?`,
        ...U.makeShort(ans),
        solution: `${dan} × ${b} = ${dan * b}이고 ${dan} × ${a} = ${dan * a}이므로 ${dan * b} - ${dan * a} = ${ans}만큼 더 큽니다.`,
        params: { dan, a, b, ans }
      };
    }),

    // [39/57] 2-2_수학_2단원_기본3_Q02 (diff 1, IMG_0259 — 올바른 그림 매핑!) - 변형: 복수 빈칸 -> 1단답
    makeGen('2-2_수학_2단원_기본3_Q02', 1, (rng) => {
      const cups = U.randInt(rng, 3, 7);
      const ans = 5 * cups;
      const svg = PT.renderTemplate('IMG_0259', { cups, perCup: 5 });
      const adds = Array(cups).fill('5').join(' + ');
      return {
        stem: `그림을 보고 연필은 모두 몇 자루인지 □ 안에 알맞은 수를 써넣으세요.\n${adds} = 5 × ${cups} = □`,
        ...U.makeShort(ans),
        solution: `5자루씩 ${cups}통이므로 5 × ${cups} = ${ans}(자루)입니다.`,
        svg,
        params: { cups, ans }
      };
    }),

    // [40/57] 2-2_수학_2단원_기본3_Q03 (diff 6, IMG_0258 — Strategy A, 올바른 그림 매핑!)
    makeGen('2-2_수학_2단원_기본3_Q03', 6, (rng) => {
      const [n1, n2, n3] = U.pickN(rng, U.NAMES, 3);
      const cfg = U.pick(rng, [
        { same1: '3 × 6', same2: '6 × 3', val: 18, diff: '3 × 4', diffVal: 12 },
        { same1: '3 × 4', same2: '6 × 2', val: 12, diff: '3 × 5', diffVal: 15 },
        { same1: '6 × 4', same2: '3 × 8', val: 24, diff: '6 × 3', diffVal: 18 },
        { same1: '2 × 9', same2: '3 × 6', val: 18, diff: '3 × 7', diffVal: 21 }
      ]);
      const shirts = ['#f472b6', '#60a5fa', '#4ade80'];
      const people = U.shuffle(rng, [
        { name: n1, expr: cfg.same1, ok: true },
        { name: n2, expr: cfg.diff, ok: false },
        { name: n3, expr: cfg.same2, ok: true }
      ]).map((p, i) => ({ ...p, shirt: shirts[i] }));
      const ans = people.find(p => !p.ok).name;
      const svg = PT.renderTemplate('IMG_0258', {
        people: people.map(({ name, expr, shirt }) => ({ name, expr, shirt }))
      });
      return {
        stem: `들고 있는 곱셈구구의 값이 나머지와 다른 사람은 누구인가요?`,
        ...U.makeShort(ans),
        solution: `${cfg.same1} = ${cfg.val}, ${cfg.same2} = ${cfg.val}이지만 ${cfg.diff} = ${cfg.diffVal}입니다. 따라서 다른 사람은 ${ans}입니다.`,
        svg,
        params: { people: people.map(p => ({ name: p.name, expr: p.expr })), ans }
      };
    }),

    // [41/57] 2-2_수학_2단원_기본3_Q04 (diff 3)
    makeGen('2-2_수학_2단원_기본3_Q04', 3, (rng) => {
      const dan = U.pick(rng, [4, 6, 7]);
      const k = U.randInt(rng, 4, 8);
      const prod = dan * k;
      const ks = [2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== k);
      const dists = U.pickN(rng, ks, 4).map(x => `${dan} × ${x}`);
      const mc = U.makeMC(rng, `${dan} × ${k}`, dists);
      return {
        stem: `곱이 ${prod}인 곱셈구구를 찾아보세요.`,
        ...mc,
        solution: `${dan} × ${k} = ${prod}이므로 정답은 ${mc.answer}입니다.`,
        params: { dan, k, prod }
      };
    }),

    // [42/57] 2-2_수학_2단원_기본3_Q05 (diff 3)
    makeGen('2-2_수학_2단원_기본3_Q05', 3, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const ans = 8 * k;
      return {
        stem: `빈 곳에 알맞은 수를 써넣으세요.\n8  —( × ${k} )→  □`,
        ...U.makeShort(ans),
        solution: `8 × ${k} = ${ans}입니다.`,
        params: { k, ans }
      };
    }),

    // [43/57] 2-2_수학_2단원_기본3_Q06 (diff 2) - 변형: 2빈칸 -> 1단답
    makeGen('2-2_수학_2단원_기본3_Q06', 2, (rng) => {
      const k = U.randInt(rng, 3, 8);
      const ans = 7 * k;
      return {
        stem: `구슬이 한 상자에 7개씩 ${k}상자 있습니다. 구슬은 모두 몇 개인가요?\n7 × ${k} = □`,
        ...U.makeShort(ans),
        solution: `7개씩 ${k}상자이므로 7 × ${k} = ${ans}(개)입니다.`,
        params: { k, ans }
      };
    }),

    // [44/57] 2-2_수학_2단원_기본3_Q07 (diff 4)
    makeGen('2-2_수학_2단원_기본3_Q07', 4, (rng) => {
      const a = U.randInt(rng, 2, 9);
      let b;
      do { b = U.randInt(rng, 2, 9); } while (b === a);
      const left = 9 * a, right = b * 9;
      const ans = left > right ? '>' : '<';
      return {
        stem: `곱의 크기를 비교하여 ○ 안에 > 또는 <를 알맞게 써넣으세요.\n9 × ${a} ○ ${b} × 9`,
        ...U.makeShort(ans),
        solution: `9 × ${a} = ${left}, ${b} × 9 = ${right}이므로 ${left} ${ans} ${right}입니다.`,
        params: { a, b, left, right, ans }
      };
    }),

    // [45/57] 2-2_수학_2단원_기본3_Q08 (diff 8) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_2단원_기본3_Q08', 8, (rng) => {
      const c0 = U.randInt(rng, 1, 5);
      const c1 = U.randInt(rng, 2, 6);
      const c2 = U.randInt(rng, 0, 3);
      const c3 = U.randInt(rng, 1, 4);
      const ans = 0 * c0 + 1 * c1 + 2 * c2 + 3 * c3;
      const svg = U.renderSimpleTableSVG('공 꺼내기 놀이', ['공에 적힌 수', '0', '1', '2', '3'], [
        ['꺼낸 횟수(번)', String(c0), String(c1), String(c2), String(c3)]
      ]);
      return {
        stem: `공에 적힌 수만큼 점수를 얻는 놀이를 하였습니다. 표를 보고 얻은 점수는 모두 몇 점인지 구하세요. (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `0×${c0} + 1×${c1} + 2×${c2} + 3×${c3} = 0 + ${c1} + ${2 * c2} + ${3 * c3} = ${ans}(점)입니다.`,
        svg,
        params: { c0, c1, c2, c3, ans }
      };
    }),

    // [46/57] 2-2_수학_2단원_기본3_Q09 (diff 6)
    makeGen('2-2_수학_2단원_기본3_Q09', 6, (rng) => {
      const r = U.randInt(rng, 6, 9);
      const c = U.randInt(rng, 6, 9);
      const ans = r * c;
      const cols = [5, 6, 7, 8, 9];
      const rows = [r - 1, r];
      const tableRows = rows.map(rv => [
        String(rv),
        ...cols.map(cv => (rv === r && cv === c) ? '★' : String(rv * cv))
      ]);
      const svg = U.renderSimpleTableSVG('곱셈표의 일부분', ['×', ...cols.map(String)], tableRows);
      const mc = U.makeMC(rng, String(ans), U.numDistractors(rng, ans, [-9, -8, -7, 7, 8, 9], 25, 90, String));
      return {
        stem: `곱셈표에서 ★에 들어갈 수는 얼마인가요?`,
        ...mc,
        solution: `★는 ${r}단과 ${c}가 만나는 자리이므로 ${r} × ${c} = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { r, c, ans }
      };
    }),

    // [47/57] 2-2_수학_2단원_기본3_Q10 (diff 7) - 변형: ㉠,㉡ 동시 -> 합 또는 객관식
    makeGen('2-2_수학_2단원_기본3_Q10', 7, (rng) => {
      const a = U.randInt(rng, 3, 9);
      let b;
      do { b = U.randInt(rng, 3, 9); } while (b === a);
      const prod = a * b;
      const mc = U.makeMC(rng, `㉠ ${a}, ㉡ ${prod}`, [
        `㉠ ${b}, ㉡ ${prod}`,
        `㉠ ${a}, ㉡ ${prod + a}`,
        `㉠ ${a}, ㉡ ${prod - b}`,
        `㉠ ${a + 1}, ㉡ ${prod}`,
        `㉠ ${a - 1}, ㉡ ${prod}`,
        `㉠ ${b}, ㉡ ${prod + b}`
      ]);
      return {
        stem: `곱셈식에서 ㉠과 ㉡에 알맞은 수를 바르게 짝지은 것을 고르세요.\n${a} × ${b} = ${b} × ㉠ = ㉡`,
        ...mc,
        solution: `두 수의 순서를 바꾸어 곱해도 곱이 같으므로 ㉠ = ${a}, ㉡ = ${a} × ${b} = ${prod}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { a, b, prod }
      };
    }),

    // [48/57] 2-2_수학_2단원_기본4_Q01 (diff 1)
    makeGen('2-2_수학_2단원_기본4_Q01', 1, (rng) => {
      const bags = U.randInt(rng, 3, 9);
      const ans = 2 * bags;
      const mc = U.makeMC(rng, `${ans}개`, U.numDistractors(rng, ans, [-6, -4, -2, 2, 4, 6], 2, 24, x => `${x}개`));
      return {
        stem: `사과가 한 봉지에 2개씩 들어 있습니다. ${bags}봉지에 들어 있는 사과는 모두 몇 개인가요?`,
        ...mc,
        solution: `2개씩 ${bags}봉지이므로 2 × ${bags} = ${ans}(개)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { bags, ans }
      };
    }),

    // [49/57] 2-2_수학_2단원_기본4_Q02 (diff 5)
    makeGen('2-2_수학_2단원_기본4_Q02', 5, (rng) => {
      const k = U.randInt(rng, 2, 4);
      const goods = U.pickN(rng, [5, 10, 15, 20, 25, 30, 35, 40, 45], k);
      const bads = U.pickN(rng, [12, 14, 18, 24, 27, 32, 36, 42, 48], 5 - k);
      const nums = U.shuffle(rng, [...goods, ...bads]);
      const mc = U.makeMC(rng, `${k}개`, ['1개', '2개', '3개', '4개', '5개'].filter(x => x !== `${k}개`));
      return {
        stem: `다음 수 중에서 5단 곱셈구구의 곱은 모두 몇 개인가요?\n[ ${nums.join(' ,  ')} ]`,
        ...mc,
        solution: `5단 곱셈구구의 곱은 일의 자리가 0 또는 5인 수이므로 ${goods.sort((a,b)=>a-b).join(', ')}로 모두 ${k}개입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { nums, goods, k }
      };
    }),

    // [50/57] 2-2_수학_2단원_기본4_Q03 (diff 2) - 변형: 2소문항 -> 1단답
    makeGen('2-2_수학_2단원_기본4_Q03', 2, (rng) => {
      const dan = U.pick(rng, [3, 6]);
      const k = U.randInt(rng, 2, 9);
      const ans = dan * k;
      return {
        stem: `다음을 계산하세요.\n${dan} × ${k} = □`,
        ...U.makeShort(ans),
        solution: `${dan} × ${k} = ${ans}입니다.`,
        params: { dan, k, ans }
      };
    }),

    // [51/57] 2-2_수학_2단원_기본4_Q04 (diff 6)
    makeGen('2-2_수학_2단원_기본4_Q04', 6, (rng) => {
      const limit = U.pick(rng, [30, 35, 40]);
      const bigK = Math.floor(limit / 8) + 1;
      const cands = U.shuffle(rng, [
        { expr: `8 × ${bigK}`, val: 8 * bigK, ok: true },
        { expr: `4 × ${Math.min(9, Math.floor(limit / 4) - 1)}`, val: 4 * Math.min(9, Math.floor(limit / 4) - 1), ok: false },
        { expr: `8 × ${Math.max(2, bigK - 2)}`, val: 8 * Math.max(2, bigK - 2), ok: false },
        { expr: `4 × ${Math.max(3, Math.floor(limit / 4) - 2)}`, val: 4 * Math.max(3, Math.floor(limit / 4) - 2), ok: false }
      ]);
      const tags = ['㉠', '㉡', '㉢', '㉣'];
      const ans = tags[cands.findIndex(c => c.ok)];
      return {
        stem: `곱이 ${limit}보다 큰 것을 찾아 기호를 써 보세요.\n${tags.map((t, i) => `${t} ${cands[i].expr}`).join('   ')}`,
        ...U.makeShort(ans),
        solution: `8 × ${bigK} = ${8 * bigK}로 ${limit}보다 큽니다. 따라서 정답은 ${ans}입니다.`,
        params: { limit, bigK, ans }
      };
    }),

    // [52/57] 2-2_수학_2단원_기본4_Q05 (diff 2) - 변형: 3빈칸 -> 1단답
    makeGen('2-2_수학_2단원_기본4_Q05', 2, (rng) => {
      const k = U.randInt(rng, 3, 8);
      const ans = 7 * k;
      const adds = Array(k).fill('7').join(' + ');
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n${adds} = 7 × ${k} = □`,
        ...U.makeShort(ans),
        solution: `7을 ${k}번 더한 값은 7 × ${k} = ${ans}입니다.`,
        params: { k, ans }
      };
    }),

    // [53/57] 2-2_수학_2단원_기본4_Q06 (diff 6) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_2단원_기본4_Q06', 6, (rng) => {
      const a = U.randInt(rng, 2, 6);
      const b = U.randInt(rng, a + 1, 9);
      const ans = 9 * b - 9 * a;
      return {
        stem: `㉠과 ㉡의 차는 얼마인가요?\n㉠ 9 × ${a}     ㉡ 9 × ${b}`,
        ...U.makeShort(ans),
        solution: `㉠ = ${9 * a}, ㉡ = ${9 * b}이므로 두 수의 차는 ${9 * b} - ${9 * a} = ${ans}입니다.`,
        params: { a, b, ans }
      };
    }),

    // [54/57] 2-2_수학_2단원_기본4_Q07 (diff 4) - 변형: ○표 -> 객관식
    makeGen('2-2_수학_2단원_기본4_Q07', 4, (rng) => {
      const k = U.randInt(rng, 2, 9);
      const correct = `1 × ${k}`;
      const ns = U.pickN(rng, [2, 3, 4, 5, 6, 7, 8, 9], 4);
      const dists = [`${ns[0]} × 0`, `0 × ${ns[1]}`, `${ns[2]} × 0`, `0 × ${ns[3]}`];
      const mc = U.makeMC(rng, correct, dists);
      return {
        stem: `다음 중에서 곱이 가장 큰 식을 고르세요.`,
        ...mc,
        solution: `0을 곱한 식의 값은 모두 0이고, ${correct} = ${k}이므로 가장 큽니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { k, correct }
      };
    }),

    // [55/57] 2-2_수학_2단원_기본4_Q08 (diff 5) - 변형: 복수 빈칸 -> 1핵심 빈칸
    makeGen('2-2_수학_2단원_기본4_Q08', 5, (rng) => {
      const r = U.pick(rng, [5, 6, 7]);
      const c = U.pick(rng, [4, 5, 6]);
      const ans = r * c;
      const cols = [3, 4, 5, 6];
      const rows = [5, 6, 7];
      const tableRows = rows.map(rv => [
        String(rv),
        ...cols.map(cv => (rv === r && cv === c) ? '□' : String(rv * cv))
      ]);
      const svg = U.renderSimpleTableSVG('곱셈표', ['×', ...cols.map(String)], tableRows);
      return {
        stem: `곱셈표의 □ 안에 알맞은 수를 써넣으세요.`,
        ...U.makeShort(ans),
        solution: `${r} × ${c} = ${ans}이므로 □ 안에 들어갈 수는 ${ans}입니다.`,
        svg,
        params: { r, c, ans }
      };
    }),

    // [56/57] 2-2_수학_2단원_기본4_Q09 (diff 6)
    makeGen('2-2_수학_2단원_기본4_Q09', 6, (rng) => {
      const a = U.randInt(rng, 3, 8);
      let b;
      do { b = U.randInt(rng, 3, 9); } while (b === a);
      const item = U.pick(rng, ['사과', '귤', '사탕', '쿠키']);
      const mc = U.makeMC(rng, `${a}묶음`, U.numDistractors(rng, a, [-2, -1, 1, 2, 3], 1, 10, x => `${x}묶음`));
      return {
        stem: `${item} ${a}개씩 ${b}묶음은 ${item} ${b}개씩 몇 묶음과 같나요?`,
        ...mc,
        solution: `${a} × ${b} = ${b} × ${a} = ${a * b}이므로 ${b}개씩 ${a}묶음과 같습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { item, a, b }
      };
    }),

    // [57/57] 2-2_수학_2단원_기본4_Q10 (diff 9)
    makeGen('2-2_수학_2단원_기본4_Q10', 9, (rng) => {
      const a1 = U.randInt(rng, 3, 7), b1 = U.randInt(rng, 4, 9);
      const a2 = U.randInt(rng, 4, 8), b2 = U.randInt(rng, 2, 6);
      const ans = a1 * b1 + a2 * b2;
      const mc = U.makeMC(rng, `${ans}자루`, U.numDistractors(rng, ans, [-10, -5, -3, 2, 4, 8], 10, 120, x => `${x}자루`));
      return {
        stem: `빨간색 색연필이 ${a1}자루씩 ${b1}묶음, 파란색 색연필이 ${a2}자루씩 ${b2}묶음 있습니다. 색연필은 모두 몇 자루인가요?`,
        ...mc,
        solution: `빨간색 색연필은 ${a1} × ${b1} = ${a1 * b1}(자루), 파란색 색연필은 ${a2} × ${b2} = ${a2 * b2}(자루)이므로 모두 ${a1 * b1} + ${a2 * b2} = ${ans}(자루)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { a1, b1, a2, b2, ans }
      };
    })
  ];

  root.MATH22_UNIT2 = GENERATORS;
  if (typeof module === 'object' && module && module.exports) module.exports = GENERATORS;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));


/* === gen_unit3.js === */
/* 초2 2학기 3단원 (길이 재기) 동적 문항 생성기 - 59문항 */
(function (root) {
  'use strict';

  const U = (typeof module === 'object' && module.exports) ? require('./shared_utils.js') : root.MATH22_UTILS;
  const PT = (typeof module === 'object' && module.exports) ? require('./pt_runtime_2-2.js') : root.PT_RUNTIME_2_2;
  const UNIT = '3단원';

  function makeGen(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed) {
        const rng = U.createRng(seed, sourceId);
        const res = fn(rng);
        return {
          stem: res.stem,
          choices: res.choices || null,
          answer: res.answer,
          answerType: res.answerType,
          solution: res.solution,
          svg: res.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: res.params || {}
        };
      }
    };
  }

  function fmtLen(totalCm) {
    const m = Math.floor(totalCm / 100);
    const cm = totalCm % 100;
    if (m === 0) return `${cm} cm`;
    if (cm === 0) return `${m} m`;
    return `${m} m ${cm} cm`;
  }

  const SHORT_ITEMS = ['크레파스의 길이', '지우개의 길이', '연필의 길이', '숟가락의 길이', '가위의 길이', '필통의 길이', '젓가락의 길이', '색연필의 길이', '빨대의 길이'];
  const LONG_ITEMS = ['트럭의 길이', '기차의 길이', '버스의 길이', '교실문의 높이', '아파트의 높이', '전봇대의 높이', '칠판의 긴 쪽의 길이', '대문의 높이', '첨성대의 높이'];

  const GENERATORS = [
    // [1/59] 2-2_수학_3단원_기본1_Q01 (diff 1)
    makeGen('2-2_수학_3단원_기본1_Q01', 1, (rng) => {
      const m = U.randInt(rng, 1, 9);
      const cm = m * 100;
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n${cm} cm는 □ m와 같습니다.`,
        ...U.makeShort(m),
        solution: `100 cm = 1 m이므로 ${cm} cm = ${m} m입니다.`,
        params: { m, cm }
      };
    }),

    // [2/59] 2-2_수학_3단원_기본1_Q02 (diff 2, IMG_0260)
    makeGen('2-2_수학_3단원_기본1_Q02', 2, (rng) => {
      const extra = U.pick(rng, [20, 30, 40, 50, 60, 70, 80, 90]);
      const total = 100 + extra;
      const svg = PT.renderTemplate('IMG_0260', { label: `${total} cm`, barFill: '#d4a373', barStroke: '#78350f' });
      return {
        stem: `그림의 막대의 길이는 1 m보다 몇 cm 더 긴가요? (숫자만 쓰세요)`,
        ...U.makeShort(extra),
        solution: `1 m = 100 cm이므로 ${total} cm는 1 m보다 ${total} - 100 = ${extra}(cm) 더 깁니다.`,
        svg,
        params: { total, extra }
      };
    }),

    // [3/59] 2-2_수학_3단원_기본1_Q03 (diff 3) - 변형: 6자 이상 단답 -> 객관식
    makeGen('2-2_수학_3단원_기본1_Q03', 3, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const cm = U.randInt(rng, 11, 59);
      const total = 100 + cm;
      const ans = `1 m ${cm} cm`;
      const mc = U.makeMC(rng, ans, [
        `1 m ${cm + 10} cm`,
        `1 m ${Math.max(1, cm - 10)} cm`,
        `10 m ${cm} cm`,
        `${cm} m 1 cm`
      ]);
      return {
        stem: `${name}의 키는 ${total} cm입니다. ${name}의 키는 몇 m 몇 cm인가요?`,
        ...mc,
        solution: `100 cm = 1 m이므로 ${total} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { name, total, ans }
      };
    }),

    // [4/59] 2-2_수학_3단원_기본1_Q05 (diff 4) - 변형: ○표 -> 객관식
    makeGen('2-2_수학_3단원_기본1_Q05', 4, (rng) => {
      const target = U.pick(rng, SHORT_ITEMS);
      const dists = U.pickN(rng, LONG_ITEMS, 4);
      const mc = U.makeMC(rng, target, dists);
      return {
        stem: `길이를 나타내는 단위로 cm가 가장 알맞은 것을 고르세요.`,
        ...mc,
        solution: `${target}${U.josa(target, '은/는').slice(target.length)} 1 m보다 짧은 물건이므로 cm로 나타내는 것이 알맞습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { target }
      };
    }),

    // [5/59] 2-2_수학_3단원_기본1_Q06 (diff 5)
    makeGen('2-2_수학_3단원_기본1_Q06', 5, (rng) => {
      const k = U.randInt(rng, 1, 3);
      const longs = U.pickN(rng, LONG_ITEMS, k);
      const shorts = U.pickN(rng, SHORT_ITEMS, 4 - k);
      const list = U.shuffle(rng, [...longs, ...shorts]);
      const mc = U.makeMC(rng, `${k}개`, ['0개', '1개', '2개', '3개', '4개'].filter(x => x !== `${k}개`));
      return {
        stem: `다음 중 길이를 나타내는 단위로 m가 알맞은 것은 모두 몇 개인가요?\n[ ${list.join(' ,  ')} ]`,
        ...mc,
        solution: `m가 알맞은 것은 ${longs.join(', ')}로 모두 ${k}개입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { list, longs, k }
      };
    }),

    // [6/59] 2-2_수학_3단원_기본1_Q07 (diff 5, IMG_0261 - Strategy A!)
    makeGen('2-2_수학_3단원_기본1_Q07', 5, (rng) => {
      const [n1, n2, n3] = U.pickN(rng, U.NAMES, 3);
      const baseM = U.randInt(rng, 3, 7);
      const c1 = baseM * 100 + U.randInt(rng, 40, 65);
      const c2 = baseM * 100 + U.randInt(rng, 70, 95); // longest
      const c3 = baseM * 100 + U.randInt(rng, 10, 35);
      const shirts = ['#f472b6', '#60a5fa', '#fbbf24'];
      const people = U.shuffle(rng, [
        { name: n1, text: fmtLen(c1), val: c1 },
        { name: n2, text: `${c2} cm`, val: c2 },
        { name: n3, text: fmtLen(c3), val: c3 }
      ]).map((p, i) => ({ ...p, shirt: shirts[i] }));
      const ans = people.find(p => p.val === c2).name;
      const svg = PT.renderTemplate('IMG_0261', {
        people: people.map(({ name, text, shirt }) => ({ name, text, shirt }))
      });
      return {
        stem: `그림에서 말한 길이가 가장 긴 사람은 누구인가요?`,
        ...U.makeShort(ans),
        solution: `모두 cm로 바꾸어 비교하면 ${c2} cm > ${c1} cm > ${c3} cm이므로 가장 긴 길이를 말한 사람은 ${ans}입니다.`,
        svg,
        params: { people: people.map(p => ({ name: p.name, text: p.text })), ans }
      };
    }),

    // [7/59] 2-2_수학_3단원_기본1_Q08 (diff 2, IMG_0262)
    makeGen('2-2_수학_3단원_기본1_Q08', 2, (rng) => {
      const askLong = U.pick(rng, [true, false]);
      const obj = askLong ? U.pick(rng, ['칠판의 긴 쪽', '교실 바닥의 가로', '복도', '책장의 높이']) : U.pick(rng, ['지우개', '클립', '연필깎이']);
      const rulerMax = U.pick(rng, [10, 15]);
      const tapeColor = U.pick(rng, ['#818cf8', '#34d399', '#f472b6']);
      const ans = askLong ? '㉡' : '㉠';
      const svg = PT.renderTemplate('IMG_0262', { rulerMax, tapeColor });
      return {
        stem: `${obj}의 길이를 재는 데 더 알맞은 자를 찾아 기호를 쓰세요.`,
        ...U.makeShort(ans),
        solution: askLong
          ? `${obj}은 길이가 길므로 긴 길이를 잴 수 있는 줄자(${ans})가 알맞습니다.`
          : `${obj}은 길이가 짧으므로 짧은 ${rulerMax} cm 자(${ans})가 알맞습니다.`,
        svg,
        params: { obj, askLong, rulerMax, ans }
      };
    }),

    // [8/59] 2-2_수학_3단원_기본1_Q09 (diff 3, IMG_0263) - 변형: 복수 빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본1_Q09', 3, (rng) => {
      const objLen = U.pick(rng, [105, 110, 115, 120, 125, 130]);
      const maxScale = objLen + 10;
      const svg = PT.renderTemplate('IMG_0263', { objLen, maxScale, objColor: '#059669' });
      const ans = `${objLen} cm, ${fmtLen(objLen)}`;
      const mc = U.makeMC(rng, ans, [
        `${objLen - 10} cm, ${fmtLen(objLen - 10)}`,
        `${objLen + 10} cm, ${fmtLen(objLen + 10)}`,
        `${objLen} cm, 1 m ${objLen % 100 + 5} cm`,
        `${objLen - 5} cm, ${fmtLen(objLen - 5)}`
      ]);
      return {
        stem: `자로 우산의 길이를 재었습니다. 우산의 길이를 두 가지 방법으로 바르게 나타낸 것을 고르세요.`,
        ...mc,
        solution: `눈금이 ${objLen} cm를 가리키므로 ${objLen} cm이고, 100 cm = 1 m이므로 ${fmtLen(objLen)}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { objLen, maxScale }
      };
    }),

    // [9/59] 2-2_수학_3단원_기본1_Q10 (diff 2, IMG_0264) - 변형: 2빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본1_Q10', 2, (rng) => {
      const len1 = U.pick(rng, [110, 120, 130, 140, 150]);
      const len2 = U.pick(rng, [110, 120, 130, 140]);
      const sum = len1 + len2;
      const svg = PT.renderTemplate('IMG_0264', { len1, len2, label1: fmtLen(len1), label2: fmtLen(len2), maxScale: 300 });
      const ans = fmtLen(sum);
      const mc = U.makeMC(rng, ans, [fmtLen(sum - 10), fmtLen(sum + 10), fmtLen(sum - 20), fmtLen(sum + 100)]);
      return {
        stem: `그림의 두 막대를 이어 놓은 전체 길이는 얼마인가요?`,
        ...mc,
        solution: `${fmtLen(len1)} + ${fmtLen(len2)} = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { len1, len2, sum }
      };
    }),

    // [10/59] 2-2_수학_3단원_기본1_Q11 (diff 1) - 변형: 2소문항 -> 객관식
    makeGen('2-2_수학_3단원_기본1_Q11', 1, (rng) => {
      const m1 = U.randInt(rng, 1, 5), c1 = U.randInt(rng, 10, 45);
      const m2 = U.randInt(rng, 1, 4), c2 = U.randInt(rng, 10, 49);
      const sum = (m1 + m2) * 100 + (c1 + c2);
      const ans = fmtLen(sum);
      const mc = U.makeMC(rng, ans, [fmtLen(sum - 10), fmtLen(sum + 10), fmtLen(sum + 100), fmtLen(sum - 100)]);
      return {
        stem: `다음을 계산한 결과는 얼마인가요?\n${m1} m ${c1} cm + ${m2} m ${c2} cm`,
        ...mc,
        solution: `m끼리 더하면 ${m1 + m2} m, cm끼리 더하면 ${c1 + c2} cm이므로 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { m1, c1, m2, c2, ans }
      };
    }),

    // [11/59] 2-2_수학_3단원_기본1_Q12 (diff 4) - 변형: 7자 단답 -> 객관식
    makeGen('2-2_수학_3단원_기본1_Q12', 4, (rng) => {
      const m1 = U.randInt(rng, 3, 9), c1 = U.randInt(rng, 12, 48);
      const m2 = U.randInt(rng, 4, 12), c2 = U.randInt(rng, 11, 49);
      const sum = (m1 + m2) * 100 + (c1 + c2);
      const ans = fmtLen(sum);
      const mc = U.makeMC(rng, ans, [fmtLen(sum + 10), fmtLen(sum - 10), fmtLen(sum + 100), fmtLen(sum - 1)]);
      return {
        stem: `빈칸에 알맞은 길이를 고르세요.\n${m1} m ${c1} cm  —( + ${m2} m ${c2} cm )→  □`,
        ...mc,
        solution: `${m1} m ${c1} cm + ${m2} m ${c2} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { m1, c1, m2, c2, ans }
      };
    }),

    // [12/59] 2-2_수학_3단원_기본1_Q13 (diff 8) - 변형: 서술형+장문답 -> 객관식
    makeGen('2-2_수학_3단원_기본1_Q13', 8, (rng) => {
      const baseM = U.randInt(rng, 2, 5);
      const s = baseM * 100 + U.randInt(rng, 5, 25);
      const mid = baseM * 100 + U.randInt(rng, 35, 55);
      const l = baseM * 100 + U.randInt(rng, 65, 85);
      const sum = s + l;
      const ans = fmtLen(sum);
      const shown = U.shuffle(rng, [`${s} cm`, fmtLen(l), `${mid} cm`]);
      const mc = U.makeMC(rng, ans, [fmtLen(s + mid), fmtLen(mid + l), fmtLen(sum - 10), fmtLen(sum + 10)]);
      return {
        stem: `다음 세 길이 중에서 가장 긴 길이와 가장 짧은 길이의 합은 얼마인가요?\n[ ${shown.join(' ,  ')} ]`,
        ...mc,
        solution: `가장 긴 길이는 ${fmtLen(l)}(${l} cm), 가장 짧은 길이는 ${fmtLen(s)}(${s} cm)입니다. 합은 ${l} + ${s} = ${sum} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { s, mid, l, sum }
      };
    }),

    // [13/59] 2-2_수학_3단원_기본1_Q14 (diff 1) - 변형: 2소문항 -> 객관식
    makeGen('2-2_수학_3단원_기본1_Q14', 1, (rng) => {
      const m1 = U.randInt(rng, 5, 9), c1 = U.randInt(rng, 45, 89);
      const m2 = U.randInt(rng, 1, m1 - 1), c2 = U.randInt(rng, 10, c1 - 5);
      const diff = (m1 - m2) * 100 + (c1 - c2);
      const ans = fmtLen(diff);
      const mc = U.makeMC(rng, ans, [fmtLen(diff + 10), fmtLen(diff - 10), fmtLen(diff + 100), fmtLen(diff - 100)]);
      return {
        stem: `다음을 계산한 결과는 얼마인가요?\n${m1} m ${c1} cm - ${m2} m ${c2} cm`,
        ...mc,
        solution: `m끼리 빼면 ${m1 - m2} m, cm끼리 빼면 ${c1 - c2} cm이므로 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { m1, c1, m2, c2, diff }
      };
    }),

    // [14/59] 2-2_수학_3단원_기본1_Q15 (diff 6)
    makeGen('2-2_수학_3단원_기본1_Q15', 6, (rng) => {
      const items = U.shuffle(rng, [
        { expr: '8 m 43 cm - 4 m 40 cm', val: 403 },
        { expr: '6 m 96 cm - 1 m 53 cm', val: 543 },
        { expr: '7 m 38 cm - 5 m 25 cm', val: 213 }
      ]);
      const shift = U.randInt(rng, 0, 3);
      const shifted = items.map(it => {
        const parts = it.expr.match(/(\d+) m (\d+) cm - (\d+) m (\d+) cm/);
        const m1 = Number(parts[1]) + shift, c1 = Number(parts[2]);
        const m2 = Number(parts[3]) + shift, c2 = Number(parts[4]);
        return { expr: `${m1} m ${c1} cm - ${m2} m ${c2} cm`, val: (m1 - m2) * 100 + (c1 - c2) };
      });
      const tags = ['㉠', '㉡', '㉢'];
      let bestIdx = 0;
      for (let i = 1; i < 3; i++) if (shifted[i].val > shifted[bestIdx].val) bestIdx = i;
      const ans = tags[bestIdx];
      return {
        stem: `길이의 차가 가장 큰 것을 찾아 기호를 써 보세요.\n${tags.map((t, i) => `${t} ${shifted[i].expr}`).join('\n')}`,
        ...U.makeShort(ans),
        solution: `각 식의 차는 ${tags.map((t, i) => `${t} ${fmtLen(shifted[i].val)}`).join(', ')}이므로 가장 큰 것은 ${ans}입니다.`,
        params: { shift, bestIdx, ans }
      };
    }),

    // [15/59] 2-2_수학_3단원_기본1_Q16 (diff 9, IMG_0265) - 변형: 4빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본1_Q16', 9, (rng) => {
      const ds = U.pickN(rng, [2, 3, 4, 5, 6, 7, 8, 9], 3);
      const sorted = ds.slice().sort((a, b) => b - a);
      const maxLen = sorted[0] * 100 + sorted[1] * 10 + sorted[2];
      const subM = U.randInt(rng, 1, sorted[0] - 1);
      const subC = U.randInt(rng, 11, sorted[1] * 10 + sorted[2] - 1);
      const subLen = subM * 100 + subC;
      const diff = maxLen - subLen;
      const ans = fmtLen(diff);
      const svg = PT.renderTemplate('IMG_0265', { values: ds });
      const mc = U.makeMC(rng, ans, [fmtLen(diff + 10), fmtLen(diff - 10), fmtLen(diff + 100), fmtLen(diff + 1)]);
      return {
        stem: `주어진 3장의 수 카드를 한 번씩 사용하여 만들 수 있는 가장 긴 길이(□ m □□ cm)와 ${fmtLen(subLen)}의 차는 얼마인가요?`,
        ...mc,
        solution: `가장 긴 길이는 ${fmtLen(maxLen)}이고, ${fmtLen(maxLen)} - ${fmtLen(subLen)} = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { ds, maxLen, subLen, diff }
      };
    }),

    // [16/59] 2-2_수학_3단원_기본1_Q17 (diff 1, IMG_0266)
    makeGen('2-2_수학_3단원_기본1_Q17', 1, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const steps = U.randInt(rng, 2, 5);
      const svg = PT.renderTemplate('IMG_0266', { steps, label: '1 m' });
      return {
        stem: `그림을 보고 1 m는 ${name}의 걸음으로 약 몇 걸음인지 구하세요. (숫자만 쓰세요)`,
        ...U.makeShort(steps),
        solution: `1 m 구간 안에 발자국 간격이 ${steps}번 있으므로 약 ${steps}걸음입니다.`,
        svg,
        params: { name, steps }
      };
    }),

    // [17/59] 2-2_수학_3단원_기본1_Q18 (diff 3)
    makeGen('2-2_수학_3단원_기본1_Q18', 3, (rng) => {
      const ans = U.pick(rng, LONG_ITEMS);
      const dists = U.pickN(rng, SHORT_ITEMS, 4);
      const mc = U.makeMC(rng, ans, dists);
      return {
        stem: `다음 중에서 길이가 1 m보다 긴 것은 어느 것인가요?`,
        ...mc,
        solution: `${ans}${U.josa(ans, '은/는').slice(ans.length)} 1 m보다 깁니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { ans }
      };
    }),

    // [18/59] 2-2_수학_3단원_기본1_Q19 (diff 3) - 변형: 2빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본1_Q19', 3, (rng) => {
      const cfg = U.pick(rng, [
        { item: '전봇대의 높이', ans: '약 5 m', dists: ['약 5 cm', '약 50 cm', '약 15 cm', '약 30 cm'] },
        { item: '숟가락의 길이', ans: '약 18 cm', dists: ['약 18 m', '약 2 m', '약 1 m 80 cm', '약 5 m'] },
        { item: '교실 출입문의 높이', ans: '약 2 m', dists: ['약 2 cm', '약 20 cm', '약 20 m', '약 50 cm'] },
        { item: '연필 한 자루의 길이', ans: '약 15 cm', dists: ['약 15 m', '약 1 m 50 cm', '약 3 m', '약 1 m'] }
      ]);
      const mc = U.makeMC(rng, cfg.ans, cfg.dists);
      return {
        stem: `다음 중 '${cfg.item}'로 가장 알맞은 어림 길이를 고르세요.`,
        ...mc,
        solution: `${cfg.item}로 가장 알맞은 길이는 ${cfg.ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: cfg
      };
    }),

    // [19/59] 2-2_수학_3단원_기본1_Q20 (diff 8) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_3단원_기본1_Q20', 8, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const span = U.pick(rng, [100, 120, 150]);
      const times = span === 120 ? 5 : (span === 150 ? U.pick(rng, [4, 6]) : U.randInt(rng, 4, 8));
      const ansM = (span * times) / 100;
      return {
        stem: `${U.josa(name, '이/가')} 양팔을 벌린 길이는 ${span} cm입니다. 양팔을 이용해 교실의 긴 쪽의 길이를 재었더니 약 ${times}번이었다면 교실의 긴 쪽의 길이는 약 몇 m인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ansM),
        solution: `${span} cm씩 ${times}번이면 ${span * times} cm = ${ansM} m이므로 약 ${ansM} m입니다.`,
        params: { name, span, times, ansM }
      };
    }),

    // [20/59] 2-2_수학_3단원_기본2_Q01 (diff 1) - 변형: 2소문항 -> 1빈칸
    makeGen('2-2_수학_3단원_기본2_Q01', 1, (rng) => {
      const cfg = U.pick(rng, [
        { m: 1, unit: 1, ans: 100 },
        { m: 1, unit: 10, ans: 10 },
        { m: 2, unit: 10, ans: 20 },
        { m: 3, unit: 10, ans: 30 },
        { m: 2, unit: 1, ans: 200 }
      ]);
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n${cfg.m} m는 ${cfg.unit} cm를 □번 이은 것과 같습니다.`,
        ...U.makeShort(cfg.ans),
        solution: `${cfg.m} m = ${cfg.m * 100} cm이므로 ${cfg.unit} cm를 ${cfg.ans}번 이은 것과 같습니다.`,
        params: cfg
      };
    }),

    // [21/59] 2-2_수학_3단원_기본2_Q02 (diff 1) - 변형: 9자 단답 -> 객관식
    makeGen('2-2_수학_3단원_기본2_Q02', 1, (rng) => {
      const m = U.randInt(rng, 2, 9);
      const cm = U.randInt(rng, 12, 85);
      const ans = `${m} 미터 ${cm} 센티미터`;
      const mc = U.makeMC(rng, ans, [
        `${m} 센티미터 ${cm} 미터`,
        `${cm} 미터 ${m} 센티미터`,
        `${m} 미터 ${cm + 10} 센티미터`,
        `${m + 1} 미터 ${cm} 센티미터`
      ]);
      return {
        stem: `길이 '${m} m ${cm} cm'를 바르게 읽은 것을 고르세요.`,
        ...mc,
        solution: `m는 '미터', cm는 '센티미터'라고 읽으므로 '${ans}'입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { m, cm, ans }
      };
    }),

    // [22/59] 2-2_수학_3단원_기본2_Q03 (diff 4) - 변형: ○표 -> 객관식
    makeGen('2-2_수학_3단원_기본2_Q03', 4, (rng) => {
      const m = U.randInt(rng, 2, 8), cm = U.pick(rng, [10, 20, 30, 40, 50, 60, 70, 80]);
      const ok = `${m * 100 + cm} cm = ${m} m ${cm} cm`;
      const m2 = U.randInt(rng, 2, 7), s = U.randInt(rng, 2, 9);
      const mc = U.makeMC(rng, ok, [
        `${m2} m ${s} cm = ${m2 * 100 + s * 10} cm`,
        `${m2 * 100 + s} cm = ${m2} m ${s * 10} cm`,
        `${m} m ${cm} cm = ${m * 10 + cm} cm`,
        `${m2 + 1} m = ${(m2 + 1) * 10} cm`
      ]);
      return {
        stem: `길이를 바르게 나타낸 것을 고르세요.`,
        ...mc,
        solution: `1 m = 100 cm이므로 '${ok}'만 바르게 나타냈습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { ok }
      };
    }),

    // [23/59] 2-2_수학_3단원_기본2_Q04 (diff 2) - 변형: 2소문항 -> 1빈칸 단답(cm 또는 m)
    makeGen('2-2_수학_3단원_기본2_Q04', 2, (rng) => {
      const cfg = U.pick(rng, [
        { text: '연필의 길이는 약 15 □입니다.', ans: 'cm' },
        { text: '버스의 길이는 약 10 □입니다.', ans: 'm' },
        { text: '지우개의 길이는 약 4 □입니다.', ans: 'cm' },
        { text: '교실의 길이는 약 8 □입니다.', ans: 'm' },
        { text: '공책의 긴 쪽의 길이는 약 25 □입니다.', ans: 'cm' }
      ]);
      return {
        stem: `cm와 m 중 알맞은 단위를 써넣으세요.\n${cfg.text}`,
        ...U.makeShort(cfg.ans),
        solution: `물건의 실제 크기를 생각하면 알맞은 단위는 ${cfg.ans}입니다.`,
        params: cfg
      };
    }),

    // [24/59] 2-2_수학_3단원_기본2_Q05 (diff 5)
    makeGen('2-2_수학_3단원_기본2_Q05', 5, (rng) => {
      const base = U.randInt(rng, 5, 9) * 100;
      const shortest = base + U.randInt(rng, 10, 45);
      const ans = fmtLen(shortest);
      const dists = [
        `${shortest + 25} cm`,
        fmtLen(shortest + 120),
        `${base + 200} cm`,
        fmtLen(base + 305)
      ];
      const mc = U.makeMC(rng, ans, dists);
      return {
        stem: `다음 중에서 길이가 가장 짧은 것은 어느 것인가요?`,
        ...mc,
        solution: `모두 cm로 바꾸어 비교하면 ${shortest} cm(= ${ans})가 가장 짧습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { shortest, ans }
      };
    }),

    // [25/59] 2-2_수학_3단원_기본2_Q06 (diff 2) - 변형: 2빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본2_Q06', 2, (rng) => {
      const obj = U.pick(rng, ['사물함', '책상', '칠판', '신발장']);
      const ok = `${obj}의 한끝을 줄자의 눈금 0에 맞춘다.`;
      const mc = U.makeMC(rng, ok, [
        `${obj}의 다른 쪽 끝에 있는 줄자의 눈금을 먼저 읽는다.`,
        `줄자를 구부려서 ${obj} 위에 올려놓는다.`,
        `줄자의 눈금 10에 ${obj}의 한끝을 맞춘다.`,
        `${obj}의 길이를 어림하고 끝낸다.`
      ]);
      return {
        stem: `줄자를 사용하여 ${obj}의 길이를 잴 때 가장 먼저 해야 할 일은 무엇인가요?`,
        ...mc,
        solution: `자로 길이를 잴 때는 먼저 물건의 한끝을 눈금 0에 맞춰야 합니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { obj }
      };
    }),

    // [26/59] 2-2_수학_3단원_기본2_Q07 (diff 5, IMG_0267 - Strategy C!)
    makeGen('2-2_수학_3단원_기본2_Q07', 5, (rng) => {
      const swap = U.pick(rng, [true, false]);
      const targetM = 2;
      const itemA = { name: '책장', val: 150, min: 140, max: 160, hPx: 82, fill: '#fde68a' };
      const itemB = { name: '출입문', val: 200, min: 190, max: 210, hPx: 108, fill: '#fed7aa' };
      const pair = swap ? [itemB, itemA] : [itemA, itemB];
      const items = [
        { tag: '㉠', ...pair[0] },
        { tag: '㉡', ...pair[1] }
      ];
      const askTall = U.pick(rng, [true, false]);
      const targetObj = askTall ? items.find(it => it.val === 200) : items.find(it => it.val === 150);
      const targetLabel = askTall ? `${targetM} m` : '1 m 50 cm';
      const ans = targetObj.tag;
      const svg = PT.renderTemplate('IMG_0267', { items });
      return {
        stem: `그림을 보고 높이가 ${targetLabel}인 물건을 찾아 기호를 쓰세요.`,
        ...U.makeShort(ans),
        solution: `${targetLabel} = ${targetObj.val} cm입니다. 눈금이 ${targetObj.val} cm를 가리키는 물건은 ${ans}(${targetObj.name})입니다.`,
        svg,
        params: { swap, askTall, ans, name: targetObj.name }
      };
    }),

    // [27/59] 2-2_수학_3단원_기본2_Q08 (diff 2, IMG_0268) - 변형: 2빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본2_Q08', 2, (rng) => {
      const m1 = U.randInt(rng, 1, 3), cm1 = U.pick(rng, [20, 30, 40, 50]);
      const m2 = U.randInt(rng, 1, 3), cm2 = U.pick(rng, [10, 20, 30, 40]);
      const sum = (m1 + m2) * 100 + (cm1 + cm2);
      const ans = fmtLen(sum);
      const svg = PT.renderTemplate('IMG_0268', { m1, cm1, m2, cm2 });
      const mc = U.makeMC(rng, ans, [fmtLen(sum - 10), fmtLen(sum + 10), fmtLen(sum + 100), fmtLen(sum - 100)]);
      return {
        stem: `그림을 보고 두 길이의 합을 구하세요.`,
        ...mc,
        solution: `${m1} m ${cm1} cm + ${m2} m ${cm2} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { m1, cm1, m2, cm2, sum }
      };
    }),

    // [28/59] 2-2_수학_3단원_기본2_Q09 (diff 1) - 변형: 2빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본2_Q09', 1, (rng) => {
      const m1 = U.randInt(rng, 1, 4), c1 = U.randInt(rng, 15, 55);
      const m2 = U.randInt(rng, 1, 4), c2 = U.randInt(rng, 10, 40);
      const sum = (m1 + m2) * 100 + (c1 + c2);
      const ans = fmtLen(sum);
      const mc = U.makeMC(rng, ans, [fmtLen(sum + 10), fmtLen(sum - 10), fmtLen(sum + 100), fmtLen(sum - 100)]);
      return {
        stem: `다음을 계산하세요.\n${m1} m ${c1} cm + ${m2} m ${c2} cm`,
        ...mc,
        solution: `m끼리 더하면 ${m1 + m2} m, cm끼리 더하면 ${c1 + c2} cm이므로 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { m1, c1, m2, c2, sum }
      };
    }),

    // [29/59] 2-2_수학_3단원_기본2_Q10 (diff 4)
    makeGen('2-2_수학_3단원_기본2_Q10', 4, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const c1 = U.randInt(rng, 25, 48);
      const c2 = U.randInt(rng, 12, 45);
      const sum = 200 + c1 + c2;
      const ans = fmtLen(sum);
      const mc = U.makeMC(rng, ans, [fmtLen(sum - 10), fmtLen(sum + 10), fmtLen(sum - 20), fmtLen(sum + 20)]);
      return {
        stem: `${name}의 키는 1 m ${c1} cm입니다. 타조의 키는 ${name}의 키보다 1 m ${c2} cm 더 클 때, 타조의 키는 얼마인가요?`,
        ...mc,
        solution: `1 m ${c1} cm + 1 m ${c2} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { name, c1, c2, sum }
      };
    }),

    // [30/59] 2-2_수학_3단원_기본2_Q11 (diff 5)
    makeGen('2-2_수학_3단원_기본2_Q11', 5, (rng) => {
      const m1 = U.randInt(rng, 3, 5), c1 = U.randInt(rng, 20, 45);
      const m2 = U.randInt(rng, 2, 4), c2 = U.randInt(rng, 25, 49);
      const sA = (m1 + m2) * 100 + (c1 + c2);
      const diffCm = U.pick(rng, [-6, -4, -2, 2, 4, 6]);
      const c3 = Math.max(10, c1 + diffCm), c4 = c2;
      const sB = (m1 + m2) * 100 + (c3 + c4);
      const ans = sA > sB ? '㉠' : '㉡';
      return {
        stem: `계산 결과가 더 큰 쪽의 기호를 쓰세요.\n㉠ ${m1} m ${c1} cm + ${m2} m ${c2} cm\n㉡ ${m2} m ${c3} cm + ${m1} m ${c4} cm`,
        ...U.makeShort(ans),
        solution: `㉠ = ${fmtLen(sA)}, ㉡ = ${fmtLen(sB)}이므로 더 큰 쪽은 ${ans}입니다.`,
        params: { sA, sB, ans }
      };
    }),

    // [31/59] 2-2_수학_3단원_기본2_Q12 (diff 4) - 변형: 6자 단답 -> 객관식
    makeGen('2-2_수학_3단원_기본2_Q12', 4, (rng) => {
      const m1 = U.randInt(rng, 6, 9), c1 = U.randInt(rng, 55, 95);
      const m2 = U.randInt(rng, 2, 4), c2 = U.randInt(rng, 12, 48);
      const diff = (m1 - m2) * 100 + (c1 - c2);
      const ans = fmtLen(diff);
      const mc = U.makeMC(rng, ans, [fmtLen(diff + 10), fmtLen(diff - 10), fmtLen(diff + 100), fmtLen(diff - 100)]);
      return {
        stem: `빈칸에 알맞은 길이를 고르세요.\n${m1} m ${c1} cm  —( - ${m2} m ${c2} cm )→  □`,
        ...mc,
        solution: `${m1} m ${c1} cm - ${m2} m ${c2} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { m1, c1, m2, c2, diff }
      };
    }),

    // [32/59] 2-2_수학_3단원_기본2_Q13 (diff 6, IMG_0269)
    makeGen('2-2_수학_3단원_기본2_Q13', 6, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const len1 = U.randInt(rng, 130, 165);
      const len2 = U.randInt(rng, 240, 285);
      const diff = len2 - len1;
      const ans = fmtLen(diff);
      const svg = PT.renderTemplate('IMG_0269', { len1, label1: fmtLen(len1), len2, label2: fmtLen(len2) });
      const mc = U.makeMC(rng, ans, [fmtLen(diff + 10), fmtLen(diff - 6), fmtLen(diff + 20), fmtLen(diff + 100)]);
      return {
        stem: `${name}의 줄넘기(${fmtLen(len1)})는 아버지의 줄넘기(${fmtLen(len2)})보다 얼마나 더 짧은가요?`,
        ...mc,
        solution: `${fmtLen(len2)} - ${fmtLen(len1)} = ${ans}만큼 더 짧습니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, len1, len2, diff }
      };
    }),

    // [33/59] 2-2_수학_3단원_기본2_Q14 (diff 7) - 변형: 서술형+장문답 -> 객관식
    makeGen('2-2_수학_3단원_기본2_Q14', 7, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const m1 = U.randInt(rng, 6, 9), c1 = U.randInt(rng, 55, 90);
      const m2 = U.randInt(rng, 2, 4), c2 = U.randInt(rng, 15, 45);
      const diff = (m1 - m2) * 100 + (c1 - c2);
      const ans = fmtLen(diff);
      const mc = U.makeMC(rng, ans, [fmtLen(diff + 10), fmtLen(diff - 10), fmtLen(diff + 100), fmtLen(diff - 100)]);
      return {
        stem: `${U.josa(name, '은/는')} 길이가 ${m1} m ${c1} cm인 리본을 가지고 있었습니다. 선물을 포장하는 데 ${m2} m ${c2} cm를 사용했다면 남은 리본은 얼마인가요?`,
        ...mc,
        solution: `${m1} m ${c1} cm - ${m2} m ${c2} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { name, m1, c1, m2, c2, diff }
      };
    }),

    // [34/59] 2-2_수학_3단원_기본2_Q15 (diff 7) - 변형: 6자 단답 -> 객관식
    makeGen('2-2_수학_3단원_기본2_Q15', 7, (rng) => {
      const m1 = U.randInt(rng, 7, 9), c1 = U.randInt(rng, 50, 95);
      const mR = U.randInt(rng, 2, 5), cR = U.randInt(rng, 10, 45);
      const diff = (m1 - mR) * 100 + (c1 - cR);
      const ans = fmtLen(diff);
      const mc = U.makeMC(rng, ans, [fmtLen(diff + 10), fmtLen(diff - 10), fmtLen(diff + 100), fmtLen(diff - 100)]);
      return {
        stem: `□ 안에 들어갈 알맞은 길이를 고르세요.\n${m1} m ${c1} cm - □ = ${mR} m ${cR} cm`,
        ...mc,
        solution: `□ = ${m1} m ${c1} cm - ${mR} m ${cR} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { m1, c1, mR, cR, diff }
      };
    }),

    // [35/59] 2-2_수학_3단원_기본2_Q16 (diff 9) - 변형: 서술형+장문답 -> 객관식
    makeGen('2-2_수학_3단원_기본2_Q16', 9, (rng) => {
      const a = U.randInt(rng, 8, 12) * 100 + U.randInt(rng, 15, 40);
      const b = U.randInt(rng, 5, 8) * 100 + U.randInt(rng, 20, 45);
      const val1 = a + b;
      const c = U.randInt(rng, 18, 25) * 100 + U.randInt(rng, 45, 75);
      const d = U.randInt(rng, 10, 14) * 100 + U.randInt(rng, 10, 35);
      const val2 = c - d;
      const diff = Math.abs(val1 - val2);
      const ans = fmtLen(diff);
      const mc = U.makeMC(rng, ans, [fmtLen(diff + 10), fmtLen(diff - 10), fmtLen(diff + 100), fmtLen(Math.max(10, diff - 100))]);
      return {
        stem: `㉠과 ㉡의 차는 얼마인가요?\n㉠ ${fmtLen(a)} + ${fmtLen(b)}\n㉡ ${fmtLen(c)} - ${fmtLen(d)}`,
        ...mc,
        solution: `㉠ = ${fmtLen(val1)}, ㉡ = ${fmtLen(val2)}이므로 두 길이의 차는 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { a, b, c, d, val1, val2, diff }
      };
    }),

    // [36/59] 2-2_수학_3단원_기본2_Q17 (diff 2, IMG_0270 - Strategy A!)
    makeGen('2-2_수학_3단원_기본2_Q17', 2, (rng) => {
      const names = U.pickN(rng, U.NAMES, 3);
      const ans = names[1];
      const svg = PT.renderTemplate('IMG_0270', { names });
      return {
        stem: `몸에서 길이가 약 1 m인 부분을 바르게 찾은 사람은 누구인가요?`,
        ...U.makeShort(ans),
        solution: `양팔을 옆으로 쭉 벌린 길이가 약 1 m이므로 바르게 찾은 사람은 ${ans}입니다.`,
        svg,
        params: { names, ans }
      };
    }),

    // [37/59] 2-2_수학_3단원_기본2_Q18 (diff 3)
    makeGen('2-2_수학_3단원_기본2_Q18', 3, (rng) => {
      const ans = U.pick(rng, LONG_ITEMS);
      const dists = U.pickN(rng, SHORT_ITEMS, 4);
      const mc = U.makeMC(rng, ans, dists);
      return {
        stem: `길이가 1 m보다 긴 것은 어느 것인가요?`,
        ...mc,
        solution: `${ans}${U.josa(ans, '은/는').slice(ans.length)} 1 m보다 깁니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { ans }
      };
    }),

    // [38/59] 2-2_수학_3단원_기본2_Q19 (diff 3, IMG_0271)
    makeGen('2-2_수학_3단원_기본2_Q19', 3, (rng) => {
      const units = U.randInt(rng, 2, 6);
      const svg = PT.renderTemplate('IMG_0271', { units, unitLabel: '1 m', barFill: '#86efac' });
      const mc = U.makeMC(rng, `약 ${units} m`, [2, 3, 4, 5, 6, 7].filter(u => u !== units).slice(0, 4).map(u => `약 ${u} m`));
      return {
        stem: `우산 한 개의 길이가 1 m라면 그림의 막대(악어 모형)의 길이는 약 몇 m인가요?`,
        ...mc,
        solution: `1 m가 ${units}번 들어가므로 길이는 약 ${units} m입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { units }
      };
    }),

    // [39/59] 2-2_수학_3단원_기본2_Q20 (diff 6)
    makeGen('2-2_수학_3단원_기본2_Q20', 6, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const stepCm = 50;
      const steps = U.pick(rng, [6, 8, 10, 12, 14]);
      const ansM = (stepCm * steps) / 100;
      const mc = U.makeMC(rng, `약 ${ansM} m`, U.numDistractors(rng, ansM, [-2, -1, 1, 2, 3], 1, 15, x => `약 ${x} m`));
      return {
        stem: `${name}의 한 걸음은 약 ${stepCm} cm입니다. ${U.josa(name, '이/가')} 걸음으로 축구 골대의 길이를 재었더니 ${steps}걸음이었다면 축구 골대의 길이는 약 몇 m인가요?`,
        ...mc,
        solution: `2걸음이 약 100 cm = 1 m이므로 ${steps}걸음은 약 ${ansM} m입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { name, stepCm, steps, ansM }
      };
    }),

    // [40/59] 2-2_수학_3단원_기본3_Q01 (diff 1, IMG_0272)
    makeGen('2-2_수학_3단원_기본3_Q01', 1, (rng) => {
      const extra = U.pick(rng, [15, 25, 35, 45, 55, 65, 75, 85, 90]);
      const total = 100 + extra;
      const svg = PT.renderTemplate('IMG_0272', { label: `${total} cm`, color: '#d97706' });
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n그림의 밧줄의 길이는 1 m보다 □ cm 더 깁니다.`,
        ...U.makeShort(extra),
        solution: `1 m = 100 cm이므로 ${total} cm는 1 m보다 ${extra} cm 더 깁니다.`,
        svg,
        params: { total, extra }
      };
    }),

    // [41/59] 2-2_수학_3단원_기본3_Q02 (diff 3) - 변형: 2소문항 -> 1빈칸
    makeGen('2-2_수학_3단원_기본3_Q02', 3, (rng) => {
      const cfg = U.pick(rng, [
        { text: '칠판의 긴 쪽의 길이는 약 3 □입니다.', ans: 'm' },
        { text: '목걸이의 길이는 약 27 □입니다.', ans: 'cm' },
        { text: '수영장의 길이는 약 25 □입니다.', ans: 'm' },
        { text: '필통의 길이는 약 20 □입니다.', ans: 'cm' }
      ]);
      return {
        stem: `cm와 m 중 알맞은 단위를 써넣으세요.\n${cfg.text}`,
        ...U.makeShort(cfg.ans),
        solution: `알맞은 단위는 ${cfg.ans}입니다.`,
        params: cfg
      };
    }),

    // [42/59] 2-2_수학_3단원_기본3_Q03 (diff 5, IMG_0273 - Strategy A!)
    makeGen('2-2_수학_3단원_기본3_Q03', 5, (rng) => {
      const [n1, n2] = U.pickN(rng, U.NAMES, 2);
      const baseM = U.randInt(rng, 4, 8);
      const big = baseM * 100 + U.randInt(rng, 5, 30);
      const small = (baseM - 1) * 100 + U.randInt(rng, 70, 95);
      const firstBig = U.pick(rng, [true, false]);
      const p1 = firstBig ? { name: n1, text: `${big} cm`, val: big, shirt: '#f472b6' } : { name: n1, text: fmtLen(small), val: small, shirt: '#f472b6' };
      const p2 = firstBig ? { name: n2, text: fmtLen(small), val: small, shirt: '#60a5fa' } : { name: n2, text: `${big} cm`, val: big, shirt: '#60a5fa' };
      const ans = p1.val > p2.val ? n1 : n2;
      const svg = PT.renderTemplate('IMG_0273', { people: [p1, p2] });
      return {
        stem: `그림에서 말한 길이가 더 긴 사람은 누구인가요?`,
        ...U.makeShort(ans),
        solution: `${big} cm = ${fmtLen(big)}이고 ${fmtLen(small)} = ${small} cm입니다. ${big} cm > ${small} cm이므로 더 긴 사람은 ${ans}입니다.`,
        svg,
        params: { n1, n2, big, small, ans }
      };
    }),

    // [43/59] 2-2_수학_3단원_기본3_Q04 (diff 5, IMG_0274) - 변형: 2빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본3_Q04', 5, (rng) => {
      const l1 = U.pick(rng, [60, 65, 70, 75]);
      const l2 = U.pick(rng, [70, 75, 80, 85]);
      const l3 = U.pick(rng, [55, 60, 65, 70]);
      const totalVal = l1 + l2 + l3;
      const ans = fmtLen(totalVal);
      const svg = PT.renderTemplate('IMG_0274', {
        totalVal,
        segments: [
          { len: l1, fill: '#fde047', label: '책' },
          { len: l2, fill: '#818cf8', label: '우산' },
          { len: l3, fill: '#f9a8d4', label: '가방' }
        ]
      });
      const mc = U.makeMC(rng, ans, [fmtLen(totalVal - 10), fmtLen(totalVal + 10), fmtLen(totalVal - 5), fmtLen(totalVal + 5)]);
      return {
        stem: `세 물건을 이어서 자로 길이를 재었습니다. 전체 길이는 얼마인가요?`,
        ...mc,
        solution: `${l1} + ${l2} + ${l3} = ${totalVal} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { l1, l2, l3, totalVal }
      };
    }),

    // [44/59] 2-2_수학_3단원_기본3_Q05 (diff 4, IMG_0275) - 변형: 2빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본3_Q05', 4, (rng) => {
      const m1 = U.randInt(rng, 8, 15), c1 = U.randInt(rng, 5, 40);
      const m2 = U.randInt(rng, 8, 15), c2 = U.randInt(rng, 10, 45);
      const sum = (m1 + m2) * 100 + (c1 + c2);
      const ans = fmtLen(sum);
      const svg = PT.renderTemplate('IMG_0275', { leftLabel: `${m1} m ${c1} cm`, rightLabel: `${m2} m ${c2} cm` });
      const mc = U.makeMC(rng, ans, [fmtLen(sum + 10), fmtLen(sum - 10), fmtLen(sum + 100), fmtLen(sum - 100)]);
      return {
        stem: `그림의 두 길이를 더한 값은 얼마인가요?`,
        ...mc,
        solution: `${m1} m ${c1} cm + ${m2} m ${c2} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { m1, c1, m2, c2, sum }
      };
    }),

    // [45/59] 2-2_수학_3단원_기본3_Q06 (diff 8) - 변형: 서술형+장문답 -> 객관식
    makeGen('2-2_수학_3단원_기본3_Q06', 8, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const cm1 = U.randInt(rng, 120, 189);
      const m2 = U.randInt(rng, 1, 3), c2 = U.randInt(rng, 10, 99 - (cm1 % 100));
      const sum = cm1 + m2 * 100 + c2;
      const ans = fmtLen(sum);
      const mc = U.makeMC(rng, ans, [fmtLen(sum + 10), fmtLen(sum - 10), fmtLen(sum + 100), fmtLen(sum - 100)]);
      return {
        stem: `${U.josa(name, '은/는')} 빨간색 테이프 ${cm1} cm와 파란색 테이프 ${m2} m ${c2} cm를 가지고 있습니다. 두 테이프를 겹치는 부분 없이 이어 붙인 길이는 얼마인가요?`,
        ...mc,
        solution: `${cm1} cm = ${fmtLen(cm1)}이므로 ${fmtLen(cm1)} + ${m2} m ${c2} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { name, cm1, m2, c2, sum }
      };
    }),

    // [46/59] 2-2_수학_3단원_기본3_Q07 (diff 2) - 변형: 2소문항 -> 객관식
    makeGen('2-2_수학_3단원_기본3_Q07', 2, (rng) => {
      const m1 = U.randInt(rng, 5, 9), c1 = U.randInt(rng, 45, 95);
      const m2 = U.randInt(rng, 1, m1 - 1), c2 = U.randInt(rng, 10, c1 - 5);
      const diff = (m1 - m2) * 100 + (c1 - c2);
      const ans = fmtLen(diff);
      const mc = U.makeMC(rng, ans, [fmtLen(diff + 10), fmtLen(diff - 10), fmtLen(diff + 100), fmtLen(diff - 100)]);
      return {
        stem: `다음을 계산하세요.\n${m1} m ${c1} cm - ${m2} m ${c2} cm`,
        ...mc,
        solution: `m끼리 빼면 ${m1 - m2} m, cm끼리 빼면 ${c1 - c2} cm이므로 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { m1, c1, m2, c2, diff }
      };
    }),

    // [47/59] 2-2_수학_3단원_기본3_Q08 (diff 6) - 변형: 2빈칸 -> 최종 결과 객관식
    makeGen('2-2_수학_3단원_기본3_Q08', 6, (rng) => {
      const start = U.randInt(rng, 6, 9) * 100 + U.randInt(rng, 15, 35);
      const add = U.randInt(rng, 1, 3) * 100 + U.randInt(rng, 30, 55);
      const mid = start + add;
      const sub = U.randInt(rng, 2, 4) * 100 + U.randInt(rng, 15, 35);
      const fin = mid - sub;
      const ans = fmtLen(fin);
      const mc = U.makeMC(rng, ans, [fmtLen(fin + 10), fmtLen(fin - 10), fmtLen(fin + 100), fmtLen(mid)]);
      return {
        stem: `차례대로 계산할 때 ★에 알맞은 길이는 얼마인가요?\n${fmtLen(start)}  —( + ${fmtLen(add)} )→  ○  —( - ${fmtLen(sub)} )→  ★`,
        ...mc,
        solution: `먼저 ${fmtLen(start)} + ${fmtLen(add)} = ${fmtLen(mid)}이고, ${fmtLen(mid)} - ${fmtLen(sub)} = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { start, add, sub, mid, fin }
      };
    }),

    // [48/59] 2-2_수학_3단원_기본3_Q09 (diff 7)
    makeGen('2-2_수학_3단원_기본3_Q09', 7, (rng) => {
      const [n1, n2, n3] = U.pickN(rng, U.NAMES, 3);
      const targetM = U.pick(rng, [3, 4, 5]);
      const targetCm = targetM * 100;
      const dBest = U.randInt(rng, 2, 6);
      const dMid = dBest + U.randInt(rng, 4, 8);
      const dFar = dMid + U.randInt(rng, 6, 15);
      const people = U.shuffle(rng, [
        { name: n1, val: targetCm + dMid, label: fmtLen(targetCm + dMid), dist: dMid },
        { name: n2, val: targetCm - dFar, label: `${targetCm - dFar} cm`, dist: dFar },
        { name: n3, val: targetCm - dBest, label: fmtLen(targetCm - dBest), dist: dBest }
      ]);
      const ans = people.find(p => p.dist === dBest).name;
      const svg = U.renderSimpleTableSVG('자른 끈의 길이', ['이름', ...people.map(p => p.name)], [['끈의 길이', ...people.map(p => p.label)]]);
      return {
        stem: `세 사람이 각자 어림하여 ${targetM} m가 되도록 끈을 잘랐습니다. 자른 끈의 길이가 ${targetM} m에 가장 가까운 사람은 누구인가요?`,
        ...U.makeShort(ans),
        solution: `${targetM} m(= ${targetCm} cm)와의 차를 구하면 ${people.map(p => `${p.name} ${p.dist} cm`).join(', ')}입니다. 차가 가장 작은 사람은 ${ans}입니다.`,
        svg,
        params: { targetM, people: people.map(p => ({ name: p.name, label: p.label })), ans }
      };
    }),

    // [49/59] 2-2_수학_3단원_기본3_Q10 (diff 4, IMG_0276)
    makeGen('2-2_수학_3단원_기본3_Q10', 4, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const ansM = U.randInt(rng, 3, 6);
      const intervals = ansM * 2;
      const svg = PT.renderTemplate('IMG_0276', { intervals, unitIntervals: 2, unitLabel: '1 m' });
      return {
        stem: `${name}의 두 걸음이 1 m라면 그림에서 깃발 사이의 거리는 약 몇 m인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ansM),
        solution: `전체가 ${intervals}걸음이고 2걸음이 1 m이므로 깃발 사이의 거리는 약 ${ansM} m입니다.`,
        svg,
        params: { name, intervals, ansM }
      };
    }),

    // [50/59] 2-2_수학_3단원_기본4_Q01 (diff 1)
    makeGen('2-2_수학_3단원_기본4_Q01', 1, (rng) => {
      const m = U.randInt(rng, 3, 9);
      const cm = m * 100;
      return {
        stem: `높이가 ${cm} cm인 건물이 있습니다. 이 건물의 높이는 몇 m인가요? (숫자만 쓰세요)`,
        ...U.makeShort(m),
        solution: `100 cm = 1 m이므로 ${cm} cm = ${m} m입니다.`,
        params: { cm, m }
      };
    }),

    // [51/59] 2-2_수학_3단원_기본4_Q02 (diff 3)
    makeGen('2-2_수학_3단원_기본4_Q02', 3, (rng) => {
      const ans = U.pick(rng, LONG_ITEMS);
      const dists = U.pickN(rng, SHORT_ITEMS, 4);
      const mc = U.makeMC(rng, ans, dists);
      return {
        stem: `길이를 나타내는 단위로 m가 가장 알맞은 것은 어느 것인가요?`,
        ...mc,
        solution: `${ans}${U.josa(ans, '은/는').slice(ans.length)} 길이가 길므로 m로 나타내는 것이 알맞습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { ans }
      };
    }),

    // [52/59] 2-2_수학_3단원_기본4_Q03 (diff 4)
    makeGen('2-2_수학_3단원_기본4_Q03', 4, (rng) => {
      const h1 = U.randInt(rng, 165, 195);
      let h2;
      do { h2 = U.randInt(rng, 155, 190); } while (h2 === h1);
      const ans = h1 > h2 ? '냉장고' : '책장';
      return {
        stem: `냉장고의 높이는 ${fmtLen(h1)}이고, 책장의 높이는 ${h2} cm입니다. 높이가 더 높은 쪽은 어느 것인가요? (냉장고 또는 책장)`,
        ...U.makeShort(ans),
        solution: `냉장고는 ${h1} cm, 책장은 ${h2} cm이므로 더 높은 쪽은 ${ans}입니다.`,
        params: { h1, h2, ans }
      };
    }),

    // [53/59] 2-2_수학_3단원_기본4_Q04 (diff 4, IMG_0277) - 변형: 3빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본4_Q04', 4, (rng) => {
      const heightVal = U.pick(rng, [165, 170, 175, 180, 185, 190]);
      const svg = PT.renderTemplate('IMG_0277', { heightVal, minZoom: heightVal - 10, maxZoom: heightVal + 10 });
      const ans = `${heightVal} cm, ${fmtLen(heightVal)}`;
      const mc = U.makeMC(rng, ans, [
        `${heightVal - 5} cm, ${fmtLen(heightVal - 5)}`,
        `${heightVal + 5} cm, ${fmtLen(heightVal + 5)}`,
        `${heightVal - 10} cm, ${fmtLen(heightVal - 10)}`,
        `${heightVal + 10} cm, ${fmtLen(heightVal + 10)}`
      ]);
      return {
        stem: `그림을 보고 옷장의 높이를 두 가지 방법으로 바르게 나타낸 것을 고르세요.`,
        ...mc,
        solution: `눈금이 ${heightVal} cm를 가리키므로 ${heightVal} cm이고, ${fmtLen(heightVal)}와 같습니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { heightVal }
      };
    }),

    // [54/59] 2-2_수학_3단원_기본4_Q05 (diff 5, IMG_0278)
    makeGen('2-2_수학_3단원_기본4_Q05', 5, (rng) => {
      const m1 = U.randInt(rng, 7, 14), c1 = U.randInt(rng, 20, 55);
      const m2 = U.randInt(rng, 5, 11), c2 = U.randInt(rng, 15, 40);
      const sum = (m1 + m2) * 100 + (c1 + c2);
      const ans = fmtLen(sum);
      const svg = PT.renderTemplate('IMG_0278', { seg1: `${m1} m ${c1} cm`, seg2: `${m2} m ${c2} cm` });
      const mc = U.makeMC(rng, ans, [fmtLen(sum - 9), fmtLen(sum + 10), fmtLen(sum + 100), fmtLen(sum - 100)]);
      return {
        stem: `그림에서 굴렁쇠가 굴러간 전체 거리는 얼마인가요?`,
        ...mc,
        solution: `${m1} m ${c1} cm + ${m2} m ${c2} cm = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { m1, c1, m2, c2, sum }
      };
    }),

    // [55/59] 2-2_수학_3단원_기본4_Q06 (diff 7) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_3단원_기본4_Q06', 7, (rng) => {
      const base = U.randInt(rng, 7, 11);
      const items = U.shuffle(rng, [
        { expr: `${base - 3} m 22 cm + 3 m 47 cm`, val: base * 100 + 69 },
        { expr: `1 m 80 cm + ${base} m 14 cm`, val: (base + 1) * 100 + 94 },
        { expr: `2 m 31 cm + ${base - 2} m 56 cm`, val: base * 100 + 87 }
      ]);
      const tags = ['㉠', '㉡', '㉢'];
      let best = 0;
      for (let i = 1; i < 3; i++) if (items[i].val > items[best].val) best = i;
      const ans = tags[best];
      return {
        stem: `길이의 합이 가장 큰 식의 기호는 무엇인가요?\n${tags.map((t, i) => `${t} ${items[i].expr}`).join('\n')}`,
        ...U.makeShort(ans),
        solution: `각 식의 합은 ${tags.map((t, i) => `${t} ${fmtLen(items[i].val)}`).join(', ')}이므로 가장 큰 식은 ${ans}입니다.`,
        params: { base, ans }
      };
    }),

    // [56/59] 2-2_수학_3단원_기본4_Q07 (diff 6, IMG_0279) - 변형: 2빈칸 -> 객관식
    makeGen('2-2_수학_3단원_기본4_Q07', 6, (rng) => {
      const leftVal = U.randInt(rng, 2, 4) * 100 + U.randInt(rng, 15, 40);
      const rightVal = U.randInt(rng, 2, 4) * 100 + U.randInt(rng, 15, 45);
      const totalVal = leftVal + rightVal;
      const ans = fmtLen(rightVal);
      const svg = PT.renderTemplate('IMG_0279', {
        leftVal, totalVal, leftLabel: fmtLen(leftVal), totalLabel: fmtLen(totalVal)
      });
      const mc = U.makeMC(rng, ans, [fmtLen(rightVal + 10), fmtLen(rightVal - 10), fmtLen(rightVal + 100), fmtLen(rightVal - 100)]);
      return {
        stem: `그림을 보고 나머지 부분의 길이를 구하세요.`,
        ...mc,
        solution: `${fmtLen(totalVal)} - ${fmtLen(leftVal)} = ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { leftVal, totalVal, rightVal }
      };
    }),

    // [57/59] 2-2_수학_3단원_기본4_Q08 (diff 6)
    makeGen('2-2_수학_3단원_기본4_Q08', 6, (rng) => {
      const [n1, n2] = U.pickN(rng, U.NAMES, 2);
      const m = U.randInt(rng, 2, 4);
      const c1 = U.randInt(rng, 20, 60);
      const diff = U.randInt(rng, 12, 35);
      const l1 = m * 100 + c1;
      const l2 = l1 + diff;
      const mc = U.makeMC(rng, `${diff} cm`, U.numDistractors(rng, diff, [-10, -5, 6, 12, 20], 5, 90, x => `${x} cm`));
      return {
        stem: `${U.josa(n1, '이/가')} 가지고 있는 리본의 길이는 ${l1} cm이고, ${U.josa(n2, '이/가')} 가지고 있는 리본의 길이는 ${fmtLen(l2)}입니다. ${n1}의 리본은 ${n2}의 리본보다 얼마나 더 짧은가요?`,
        ...mc,
        solution: `${fmtLen(l2)} = ${l2} cm이므로 ${l2} - ${l1} = ${diff}(cm) 더 짧습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { n1, n2, l1, l2, diff }
      };
    }),

    // [58/59] 2-2_수학_3단원_기본4_Q09 (diff 2)
    makeGen('2-2_수학_3단원_기본4_Q09', 2, (rng) => {
      const cfg = U.pick(rng, [
        { times: '10번', ans: '뼘', desc: '한 뼘은 약 10 cm이므로 10번쯤이면 약 1 m입니다.' },
        { times: '2걸음', ans: '걸음', desc: '한 걸음은 약 50 cm이므로 2걸음쯤이면 약 1 m입니다.' },
        { times: '1번', ans: '양팔', desc: '양팔을 벌린 길이는 약 1 m이므로 1번쯤이면 약 1 m입니다.' }
      ]);
      return {
        stem: `<보기>에서 알맞은 말을 찾아 □ 안에 써넣으세요.\n<보기: 뼘, 걸음, 양팔>\n1 m는 내 □(으)로 ${cfg.times}쯤 됩니다.`,
        ...U.makeShort(cfg.ans),
        solution: cfg.desc,
        params: cfg
      };
    }),

    // [59/59] 2-2_수학_3단원_기본4_Q10 (diff 9)
    makeGen('2-2_수학_3단원_기본4_Q10', 9, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const steps = U.pick(rng, [40, 60, 80, 100, 120]);
      const ansM = (steps * 50) / 100;
      return {
        stem: `체육관의 긴 쪽의 길이는 ${name}의 걸음으로 ${steps}걸음입니다. ${name}의 한 걸음이 약 50 cm일 때, 체육관의 긴 쪽의 길이는 약 몇 m인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ansM),
        solution: `2걸음이 약 100 cm = 1 m이므로 ${steps}걸음은 약 ${ansM} m입니다.`,
        params: { name, steps, ansM }
      };
    })
  ];

  root.MATH22_UNIT3 = GENERATORS;
  if (typeof module === 'object' && module && module.exports) module.exports = GENERATORS;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));


/* === gen_unit4.js === */
/* 초2 2학기 4단원 (시각과 시간) 동적 문항 생성기 - 53문항 */
(function (root) {
  'use strict';

  const U = (typeof module === 'object' && module.exports) ? require('./shared_utils.js') : root.MATH22_UTILS;
  const PT = (typeof module === 'object' && module.exports) ? require('./pt_runtime_2-2.js') : root.PT_RUNTIME_2_2;
  const UNIT = '4단원';

  function makeGen(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed) {
        const rng = U.createRng(seed, sourceId);
        const res = fn(rng);
        return {
          stem: res.stem,
          choices: res.choices || null,
          answer: res.answer,
          answerType: res.answerType,
          solution: res.solution,
          svg: res.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: res.params || {}
        };
      }
    };
  }

  function fmtTime(h, m) {
    if (m === 0) return `${h}시`;
    return `${h}시 ${m}분`;
  }

  function fmtDur(totalMin) {
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    if (h === 0) return `${m}분`;
    if (m === 0) return `${h}시간`;
    return `${h}시간 ${m}분`;
  }

  function addTime(h, m, addMin) {
    let total = ((h % 12) * 60 + m + addMin) % (12 * 60);
    if (total < 0) total += 12 * 60;
    let nh = Math.floor(total / 60);
    if (nh === 0) nh = 12;
    return { h: nh, m: total % 60 };
  }

  const DAYS_IN_MONTH = { 1: 31, 2: 28, 3: 31, 4: 30, 5: 31, 6: 30, 7: 31, 8: 31, 9: 30, 10: 31, 11: 30, 12: 31 };
  const WEEKDAYS = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  const WEEK_SHORT = ['일', '월', '화', '수', '목', '금', '토'];

  function renderCalendarSVG(month, startDow, days) {
    const rows = [];
    let cur = [];
    for (let i = 0; i < startDow; i++) cur.push('');
    for (let d = 1; d <= days; d++) {
      cur.push(String(d));
      if (cur.length === 7) { rows.push(cur); cur = []; }
    }
    if (cur.length > 0) {
      while (cur.length < 7) cur.push('');
      rows.push(cur);
    }
    return U.renderSimpleTableSVG(`${month}월 달력`, WEEK_SHORT, rows, { colW: 44, firstColW: 44, rowH: 26 });
  }

  const GENERATORS = [
    // [1/53] 2-2_수학_4단원_기본1_Q01 (diff 1) - 변형: 2소문항 -> 1빈칸
    makeGen('2-2_수학_4단원_기본1_Q01', 1, (rng) => {
      const n = U.randInt(rng, 2, 11);
      const mins = n * 5;
      const askMin = U.pick(rng, [true, false]);
      if (askMin) {
        return {
          stem: `□ 안에 알맞은 수를 써넣으세요.\n시계의 긴바늘이 ${n}${U.josa(n, '을/를').slice(String(n).length)} 가리키면 □분을 나타냅니다.`,
          ...U.makeShort(mins),
          solution: `긴바늘이 숫자 1칸을 갈 때마다 5분이므로 ${n} × 5 = ${mins}(분)입니다.`,
          params: { n, mins, askMin }
        };
      } else {
        return {
          stem: `□ 안에 알맞은 수를 써넣으세요.\n시계의 긴바늘이 □을(를) 가리키면 ${mins}분을 나타냅니다.`,
          ...U.makeShort(n),
          solution: `5 × ${n} = ${mins}이므로 긴바늘은 ${n}을(를) 가리킵니다.`,
          params: { n, mins, askMin }
        };
      }
    }),

    // [2/53] 2-2_수학_4단원_기본1_Q02 (diff 2, IMG_0280) - 변형: ○표 -> 객관식
    makeGen('2-2_수학_4단원_기본1_Q02', 2, (rng) => {
      const h = U.randInt(rng, 1, 10);
      const m = U.pick(rng, [20, 25, 35, 40, 45, 50]);
      const leftIsAns = U.pick(rng, [true, false]);
      const cA = leftIsAns ? { h, m } : { h: (h % 12) + 1, m };
      const cB = leftIsAns ? { h: (h % 12) + 1, m } : { h, m };
      const svg = PT.renderTemplate('IMG_0280', { clocks: [cA, cB] });
      const ans = leftIsAns ? '왼쪽 시계' : '오른쪽 시계';
      const mc = U.makeMC(rng, ans, [
        leftIsAns ? '오른쪽 시계' : '왼쪽 시계',
        '두 시계 모두 맞다',
        '두 시계 모두 아니다',
        '알 수 없다'
      ]);
      return {
        stem: `그림의 두 시계 중에서 ${fmtTime(h, m)}을 나타내는 시계는 어느 것인가요?`,
        ...mc,
        solution: `왼쪽 시계는 ${fmtTime(cA.h, cA.m)}, 오른쪽 시계는 ${fmtTime(cB.h, cB.m)}을 나타냅니다. 따라서 ${fmtTime(h, m)}은 ${ans}이므로 정답은 ${mc.answer}입니다.`,
        svg,
        params: { h, m, leftIsAns }
      };
    }),

    // [3/53] 2-2_수학_4단원_기본1_Q04 (diff 1)
    makeGen('2-2_수학_4단원_기본1_Q04', 1, (rng) => {
      const k = U.randInt(rng, 1, 4);
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n시계에서 긴바늘이 가리키는 작은 눈금 ${k}칸은 □분을 나타냅니다.`,
        ...U.makeShort(k),
        solution: `작은 눈금 한 칸은 1분을 나타내므로 ${k}칸은 ${k}분입니다.`,
        params: { k }
      };
    }),

    // [4/53] 2-2_수학_4단원_기본1_Q05 (diff 3, IMG_0281) - 변형: 2소문항 -> 아날로그 시계 시각 객관식
    makeGen('2-2_수학_4단원_기본1_Q05', 3, (rng) => {
      const dh = U.randInt(rng, 1, 12), dm = U.randInt(rng, 11, 58);
      const h = U.randInt(rng, 1, 11);
      const m = U.pick(rng, [12, 17, 23, 28, 34, 41, 47, 52, 56]);
      const svg = PT.renderTemplate('IMG_0281', { digital: `${dh}:${String(dm).padStart(2, '0')}`, h, m });
      const ans = fmtTime(h, m);
      const mc = U.makeMC(rng, ans, [
        fmtTime((h % 12) + 1, m),
        fmtTime(h, Math.max(1, m - 5)),
        fmtTime(h, Math.min(59, m + 5)),
        fmtTime(h, Math.max(1, m - 1))
      ]);
      return {
        stem: `그림의 오른쪽 아날로그 시계가 나타내는 시각은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `짧은바늘은 ${h}와 ${(h % 12) + 1} 사이에 있고, 긴바늘은 ${m}분을 가리키므로 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { dh, dm, h, m }
      };
    }),

    // [5/53] 2-2_수학_4단원_기본1_Q06 (diff 5, IMG_0282 - Strategy A!)
    makeGen('2-2_수학_4단원_기본1_Q06', 5, (rng) => {
      const [n1, n2] = U.pickN(rng, U.NAMES, 2);
      const h = U.randInt(rng, 1, 11);
      const nextH = (h % 12) + 1;
      const big = U.randInt(rng, 2, 10);
      const small = U.randInt(rng, 1, 4);
      const m = big * 5 + small;
      const ans = fmtTime(h, m);
      const svg = PT.renderTemplate('IMG_0282', {
        people: [
          { name: n1, lines: [`긴바늘은 ${big}에서 작은`, `눈금 ${small}칸을 더 간 곳을`, '가리키고 있어.'], shirt: '#f472b6' },
          { name: n2, lines: [`짧은바늘은 ${h}와 ${nextH}`, '사이를 가리키고 있네.'], shirt: '#60a5fa' }
        ]
      });
      const mc = U.makeMC(rng, ans, [
        fmtTime(nextH, m),
        fmtTime(h, big * 5),
        fmtTime(h, big + small),
        fmtTime(h, m + 5 <= 59 ? m + 5 : m - 5)
      ]);
      return {
        stem: `${U.josa(n1, '와/과')} ${U.josa(n2, '이/가')} 본 시각은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `짧은바늘이 ${h}와 ${nextH} 사이이므로 ${h}시이고, 긴바늘이 ${big}에서 ${small}칸 더 갔으므로 ${big * 5} + ${small} = ${m}분입니다. 따라서 ${ans}이며 정답은 ${mc.answer}입니다.`,
        svg,
        params: { n1, n2, h, big, small, m }
      };
    }),

    // [6/53] 2-2_수학_4단원_기본1_Q07 (diff 2)
    makeGen('2-2_수학_4단원_기본1_Q07', 2, (rng) => {
      const h = U.randInt(rng, 2, 12);
      const before = U.pick(rng, [5, 10, 15, 20, 25]);
      const t = addTime(h, 0, -before);
      const ans = fmtTime(t.h, t.m);
      const mc = U.makeMC(rng, ans, [
        fmtTime(h, before),
        fmtTime(addTime(t.h, t.m, 10).h, addTime(t.h, t.m, 10).m),
        fmtTime(h, 0),
        fmtTime(addTime(t.h, t.m, -10).h, addTime(t.h, t.m, -10).m),
        fmtTime(addTime(t.h, t.m, -5).h, addTime(t.h, t.m, -5).m),
        fmtTime(addTime(t.h, t.m, 5).h, addTime(t.h, t.m, 5).m)
      ]);
      return {
        stem: `${h}시 ${before}분 전은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `${h}시에서 ${before}분 전은 ${t.h}시 ${60 - before}분(= ${ans})입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { h, before, ans }
      };
    }),

    // [7/53] 2-2_수학_4단원_기본1_Q08 (diff 4, IMG_0283) - 변형: 2가지 읽기 -> '몇 시 몇 분 전' 객관식
    makeGen('2-2_수학_4단원_기본1_Q08', 4, (rng) => {
      const h = U.randInt(rng, 1, 11);
      const m = U.pick(rng, [45, 50, 55]);
      const nextH = (h % 12) + 1;
      const before = 60 - m;
      const svg = PT.renderTemplate('IMG_0283', { h, m });
      const ans = `${nextH}시 ${before}분 전`;
      const mc = U.makeMC(rng, ans, [
        `${h}시 ${before}분 전`,
        `${nextH}시 ${m}분 전`,
        `${h}시 ${before + 5}분 전`,
        `${nextH}시 ${before + 5}분 전`
      ]);
      return {
        stem: `그림의 시계가 나타내는 시각을 '몇 시 몇 분 전'으로 바르게 읽은 것을 고르세요.`,
        ...mc,
        solution: `시계는 ${fmtTime(h, m)}을 가리키며, ${nextH}시가 되려면 ${before}분 남았으므로 '${ans}'입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { h, m, nextH, before }
      };
    }),

    // [8/53] 2-2_수학_4단원_기본1_Q10 (diff 5, IMG_0284) - 변형: 3빈칸 -> 몇 분 단답
    makeGen('2-2_수학_4단원_기본1_Q10', 5, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const startH = U.randInt(rng, 1, 8);
      const extraM = U.pick(rng, [10, 15, 20, 25, 30, 35, 40]);
      const totalMin = 60 + extraM;
      const svg = PT.renderTemplate('IMG_0284', {
        c1: { h: startH, m: 0 },
        c2: { h: startH + 1, m: 0 },
        c3: { h: startH + 1, m: extraM }
      });
      return {
        stem: `그림은 ${U.josa(name, '이/가')} 수영을 시작한 시각(${startH}시)부터 끝낸 시각(${startH + 1}시 ${extraM}분)까지를 나타낸 것입니다. 수영을 한 시간은 모두 몇 분인가요? (숫자만 쓰세요)`,
        ...U.makeShort(totalMin),
        solution: `1시간은 60분이므로 1시간 ${extraM}분 = 60 + ${extraM} = ${totalMin}(분)입니다.`,
        svg,
        params: { name, startH, extraM, totalMin }
      };
    }),

    // [9/53] 2-2_수학_4단원_기본1_Q12 (diff 4, IMG_0285)
    makeGen('2-2_수학_4단원_기본1_Q12', 4, (rng) => {
      const h = U.randInt(rng, 1, 10);
      const m = U.pick(rng, [11, 18, 24, 33, 42, 51]);
      const next = addTime(h, m, 60);
      const ans = fmtTime(next.h, next.m);
      const svg = PT.renderTemplate('IMG_0285', { h, m });
      const mc = U.makeMC(rng, ans, [
        fmtTime(h, m),
        fmtTime(next.h, Math.min(59, m + 5)),
        fmtTime((next.h % 12) + 1, m),
        fmtTime(next.h, Math.max(1, m - 5))
      ]);
      return {
        stem: `그림의 모형 시계에서 긴바늘을 시계 방향으로 한 바퀴 돌렸을 때 나타내는 시각은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `긴바늘이 한 바퀴 돌면 1시간이 지나므로 ${fmtTime(h, m)}에서 1시간 뒤인 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { h, m, next }
      };
    }),

    // [10/53] 2-2_수학_4단원_기본1_Q13 (diff 8) - 변형: 서술형 제거 -> 객관식
    makeGen('2-2_수학_4단원_기본1_Q13', 8, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const endH = U.randInt(rng, 3, 9);
      const endM = U.pick(rng, [15, 20, 25, 30]);
      const durH = 1, durM = U.pick(rng, [35, 40, 45, 50]);
      const start = addTime(endH, endM, -(durH * 60 + durM));
      const ans = fmtTime(start.h, start.m);
      const mc = U.makeMC(rng, ans, [
        fmtTime(addTime(start.h, start.m, 60).h, addTime(start.h, start.m, 60).m),
        fmtTime(addTime(start.h, start.m, -10).h, addTime(start.h, start.m, -10).m),
        fmtTime(addTime(start.h, start.m, 10).h, addTime(start.h, start.m, 10).m),
        fmtTime(addTime(start.h, start.m, -60).h, addTime(start.h, start.m, -60).m),
        fmtTime(addTime(start.h, start.m, 30).h, addTime(start.h, start.m, 30).m)
      ]);
      return {
        stem: `${U.josa(name, '은/는')} ${durH}시간 ${durM}분 동안 만화 영화를 보았습니다. 영화가 끝난 시각이 ${fmtTime(endH, endM)}이라면 시작한 시각은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `${fmtTime(endH, endM)}에서 ${durH}시간 ${durM}분 전은 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { name, endH, endM, durH, durM, start }
      };
    }),

    // [11/53] 2-2_수학_4단원_기본1_Q14 (diff 1) - 변형: ○표 -> 단답(오전/오후)
    makeGen('2-2_수학_4단원_기본1_Q14', 1, (rng) => {
      const cfg = U.pick(rng, [
        { desc: '새벽 4시', ans: '오전' },
        { desc: '아침 8시', ans: '오전' },
        { desc: '낮 2시', ans: '오후' },
        { desc: '저녁 7시', ans: '오후' },
        { desc: '밤 10시', ans: '오후' }
      ]);
      return {
        stem: `오전과 오후 중 알맞은 말을 써넣으세요.\n${cfg.desc}는 □입니다.`,
        ...U.makeShort(cfg.ans),
        solution: `밤 12시부터 낮 12시까지는 오전, 낮 12시부터 밤 12시까지는 오후이므로 ${cfg.desc}는 ${cfg.ans}입니다.`,
        params: cfg
      };
    }),

    // [12/53] 2-2_수학_4단원_기본1_Q15 (diff 6)
    makeGen('2-2_수학_4단원_기본1_Q15', 6, (rng) => {
      const d = U.randInt(rng, 1, 3);
      const h = U.randInt(rng, 2, 15);
      const total = d * 24 + h;
      const ok = `${d}일 ${h}시간 = ${total}시간`;
      const mc = U.makeMC(rng, ok, [
        `1일 14시간 = 40시간`,
        `2일 9시간 = 58시간`,
        `50시간 = 1일 23시간`,
        `65시간 = 2일 15시간`
      ]);
      return {
        stem: `하루가 24시간임을 이용하여 시간을 바르게 나타낸 것을 고르세요.`,
        ...mc,
        solution: `1일 = 24시간이므로 ${d}일 ${h}시간 = ${d * 24} + ${h} = ${total}시간입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { d, h, total }
      };
    }),

    // [13/53] 2-2_수학_4단원_기본1_Q16 (diff 8) - 변형: 서술형+장문답 -> 객관식
    makeGen('2-2_수학_4단원_기본1_Q16', 8, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const startH = U.pick(rng, [10, 11]);
      const startM = U.pick(rng, [15, 20, 30, 40]);
      const endH = U.pick(rng, [1, 2]); // 오후
      const totalMin = (12 + endH) * 60 - (startH * 60 + startM);
      const ans = fmtDur(totalMin);
      const mc = U.makeMC(rng, ans, [fmtDur(totalMin + 30), fmtDur(totalMin - 30), fmtDur(totalMin + 60), fmtDur(totalMin - 10)]);
      return {
        stem: `${U.josa(name, '은/는')} 오전 ${startH}시 ${startM}분부터 오후 ${endH}시까지 책을 읽었습니다. 책을 읽은 시간은 몇 시간 몇 분인가요?`,
        ...mc,
        solution: `오전 ${startH}시 ${startM}분부터 낮 12시까지는 ${12 * 60 - (startH * 60 + startM)}분, 낮 12시부터 오후 ${endH}시까지는 ${endH}시간이므로 모두 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { name, startH, startM, endH, totalMin }
      };
    }),

    // [14/53] 2-2_수학_4단원_기본1_Q17 (diff 2) - 변형: 복수 빈칸 -> 1핵심 달 날수 단답
    makeGen('2-2_수학_4단원_기본1_Q17', 2, (rng) => {
      const m = U.pick(rng, [1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      const ans = DAYS_IN_MONTH[m];
      return {
        stem: `달력에서 ${m}월은 모두 며칠까지 있나요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `큰달(1, 3, 5, 7, 8, 10, 12월)은 31일, 작은달(4, 6, 9, 11월)은 30일이므로 ${m}월은 ${ans}일까지 있습니다.`,
        params: { m, ans }
      };
    }),

    // [15/53] 2-2_수학_4단원_기본1_Q18 (diff 3)
    makeGen('2-2_수학_4단원_기본1_Q18', 3, (rng) => {
      const day = U.randInt(rng, 5, 20);
      const weeks = U.pick(rng, [1, 2]);
      const ans = day + weeks * 7;
      const svg = renderCalendarSVG(8, 2, 31);
      return {
        stem: `8월 ${day}일로부터 ${weeks}주일 후는 8월 며칠인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `1주일은 7일이므로 ${weeks}주일은 ${weeks * 7}일입니다. ${day} + ${weeks * 7} = ${ans}(일)입니다.`,
        svg,
        params: { day, weeks, ans }
      };
    }),

    // [16/53] 2-2_수학_4단원_기본1_Q19 (diff 5)
    makeGen('2-2_수학_4단원_기본1_Q19', 5, (rng) => {
      const month = U.pick(rng, [5, 7, 8, 10]);
      const startDow = U.randInt(rng, 0, 6);
      const targetDow = U.randInt(rng, 0, 6);
      const nth = U.pick(rng, [2, 3]);
      let firstDate = 1 + ((targetDow - startDow + 7) % 7);
      const ans = firstDate + (nth - 1) * 7;
      const svg = renderCalendarSVG(month, startDow, DAYS_IN_MONTH[month]);
      return {
        stem: `달력을 보고 ${month}월의 ${nth === 2 ? '둘째' : '셋째'} ${WEEKDAYS[targetDow]}은 며칠인지 구하세요. (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `첫째 ${WEEKDAYS[targetDow]}은 ${firstDate}일이므로 ${nth === 2 ? '둘째' : '셋째'} ${WEEKDAYS[targetDow]}은 ${firstDate} + ${(nth - 1) * 7} = ${ans}(일)입니다.`,
        svg,
        params: { month, startDow, targetDow, nth, ans }
      };
    }),

    // [17/53] 2-2_수학_4단원_기본1_Q20 (diff 7)
    makeGen('2-2_수학_4단원_기본1_Q20', 7, (rng) => {
      const month = U.pick(rng, [4, 6, 9, 11]); // 30 days
      const startDate = U.randInt(rng, 1, 5);
      const startDow = U.randInt(rng, 0, 6);
      const lastDate = 30;
      const lastDow = (startDow + (lastDate - startDate)) % 7;
      const ans = WEEKDAYS[lastDow];
      return {
        stem: `어느 해 ${month}월 ${startDate}일은 ${WEEKDAYS[startDow]}입니다. 같은 해 ${month}월의 마지막 날(30일)은 무슨 요일인가요?`,
        ...U.makeShort(ans),
        solution: `${startDate}일부터 7일씩 더하면 ${startDate + 21}일, ${startDate + 28 <= 30 ? startDate + 28 + '일' : ''}이 ${WEEKDAYS[startDow]}입니다. 차례로 세면 30일은 ${ans}입니다.`,
        params: { month, startDate, startDow, lastDow, ans }
      };
    }),

    // [18/53] 2-2_수학_4단원_기본2_Q01 (diff 1)
    makeGen('2-2_수학_4단원_기본2_Q01', 1, (rng) => {
      const h = U.randInt(rng, 1, 11);
      const n = U.randInt(rng, 2, 11);
      const m = n * 5;
      const mc = U.makeMC(rng, String(n), U.numDistractors(rng, n, [-2, -1, 1, 2, 3], 1, 12, String));
      return {
        stem: `어떤 시계가 나타내는 시각은 ${h}시 ${m}분입니다. 이 시계의 긴바늘이 가리키는 수는 얼마인가요?`,
        ...mc,
        solution: `긴바늘이 가리키는 수에 5를 곱하면 분이 되므로 5 × ${n} = ${m}에서 긴바늘은 ${n}을 가리킵니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { h, n, m }
      };
    }),

    // [19/53] 2-2_수학_4단원_기본2_Q02 (diff 3, IMG_0286) - 변형: 2소문항 -> 아날로그 시계 객관식
    makeGen('2-2_수학_4단원_기본2_Q02', 3, (rng) => {
      const dh = U.randInt(rng, 1, 12), dm = U.pick(rng, [15, 25, 35, 45, 55]);
      const h = U.randInt(rng, 1, 11);
      const m = U.pick(rng, [10, 15, 20, 25, 35, 40, 45, 50]);
      const svg = PT.renderTemplate('IMG_0286', { digital: `${dh}:${String(dm).padStart(2, '0')}`, h, m });
      const ans = fmtTime(h, m);
      const mc = U.makeMC(rng, ans, [
        fmtTime((h % 12) + 1, m),
        fmtTime(h, (m + 5) % 60 || 5),
        fmtTime(h, Math.max(5, m - 5)),
        fmtTime(dh, dm)
      ]);
      return {
        stem: `그림의 오른쪽 아날로그 시계가 나타내는 시각은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `오른쪽 아날로그 시계는 짧은바늘이 ${h}와 ${(h % 12) + 1} 사이, 긴바늘이 ${m / 5}에 있으므로 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { dh, dm, h, m }
      };
    }),

    // [20/53] 2-2_수학_4단원_기본2_Q04 (diff 2) - 변형: 2소문항 -> 1빈칸
    makeGen('2-2_수학_4단원_기본2_Q04', 2, (rng) => {
      const big = U.randInt(rng, 2, 10);
      const small = U.randInt(rng, 1, 4);
      const ans = big * 5 + small;
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n시계의 긴바늘이 ${big}에서 작은 눈금 ${small}칸 더 간 곳을 가리키면 □분을 나타냅니다.`,
        ...U.makeShort(ans),
        solution: `긴바늘이 ${big}에 있으면 ${big * 5}분이고 작은 눈금 ${small}칸을 더 갔으므로 ${big * 5} + ${small} = ${ans}(분)입니다.`,
        params: { big, small, ans }
      };
    }),

    // [21/53] 2-2_수학_4단원_기본2_Q05 (diff 5)
    makeGen('2-2_수학_4단원_기본2_Q05', 5, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const h = U.randInt(rng, 1, 10);
      const big = U.randInt(rng, 3, 10);
      const small = U.randInt(rng, 1, 4);
      const m = big * 5 + small;
      const ans = fmtTime(h, m);
      const mc = U.makeMC(rng, ans, [
        fmtTime(h + 1, m),
        fmtTime(h, big + small),
        fmtTime(h, big * 5 - small),
        fmtTime(h + 1, big + small)
      ]);
      return {
        stem: `${U.josa(name, '이/가')} 시계를 보았더니 짧은바늘은 ${h}와 ${h + 1} 사이를 가리키고, 긴바늘은 ${big}에서 작은 눈금 ${small}칸 더 간 곳을 가리키고 있습니다. ${U.josa(name, '이/가')} 본 시각은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `짧은바늘이 ${h}와 ${h + 1} 사이이므로 ${h}시, 긴바늘은 ${big * 5} + ${small} = ${m}분이므로 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { name, h, big, small, m }
      };
    }),

    // [22/53] 2-2_수학_4단원_기본2_Q06 (diff 7, IMG_0287 - 거울 시계!)
    makeGen('2-2_수학_4단원_기본2_Q06', 7, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const h = U.randInt(rng, 2, 10);
      const m = U.pick(rng, [12, 17, 23, 28, 37, 42, 48]);
      const ans = fmtTime(h, m);
      const svg = PT.renderTemplate('IMG_0287', { h, m });
      const mc = U.makeMC(rng, ans, [
        fmtTime(12 - h, 60 - m),
        fmtTime(h, Math.min(59, m + 5)),
        fmtTime((h % 12) + 1, m),
        fmtTime(h, Math.max(1, m - 5))
      ]);
      return {
        stem: `${U.josa(name, '이/가')} 거울에 비친 시계를 보았습니다. 이 시계가 실제로 나타내는 시각은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `거울에 비친 시계는 좌우가 반대로 보이므로 바로 읽으면 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, h, m }
      };
    }),

    // [23/53] 2-2_수학_4단원_기본2_Q07 (diff 4, IMG_0288) - 변형: 2빈칸 -> 몇 분 전 단답
    makeGen('2-2_수학_4단원_기본2_Q07', 4, (rng) => {
      const h = U.randInt(rng, 1, 11);
      const before = U.pick(rng, [5, 10, 15, 20]);
      const m = 60 - before;
      const nextH = (h % 12) + 1;
      const svg = PT.renderTemplate('IMG_0288', { h, m });
      return {
        stem: `그림의 시계가 나타내는 시각은 ${nextH}시 □분 전입니다. □ 안에 알맞은 수를 써넣으세요.`,
        ...U.makeShort(before),
        solution: `시계가 나타내는 시각은 ${fmtTime(h, m)}이므로 ${nextH}시 ${before}분 전입니다.`,
        svg,
        params: { h, m, nextH, before }
      };
    }),

    // [24/53] 2-2_수학_4단원_기본2_Q08 (diff 5, IMG_0289 - Strategy A!)
    makeGen('2-2_수학_4단원_기본2_Q08', 5, (rng) => {
      const [n1, n2] = U.pickN(rng, U.NAMES, 2);
      const baseH = U.pick(rng, [7, 8]);
      const before = U.pick(rng, [5, 10]); // baseH시 before분 전 = (baseH-1)시 (60-before)분
      const t1 = (baseH - 1) * 60 + (60 - before);
      const m2 = U.pick(rng, [40, 45, 50]);
      const t2 = (baseH - 1) * 60 + m2;
      // ensure t1 !== t2
      const adjM2 = (t1 === t2) ? m2 - 5 : m2;
      const realT2 = (baseH - 1) * 60 + adjM2;
      const ans = t1 < realT2 ? n1 : n2;
      const svg = PT.renderTemplate('IMG_0289', {
        people: [
          { name: n1, lines: [`나는 오늘 아침 ${baseH}시`, `${before}분 전에 일어났어.`], shirt: '#f9a8d4' },
          { name: n2, lines: [`나는 오늘 아침 ${baseH - 1}시`, `${adjM2}분에 일어났어.`], shirt: '#4ade80' }
        ]
      });
      return {
        stem: `그림을 보고 더 일찍 일어난 사람은 누구인가요?`,
        ...U.makeShort(ans),
        solution: `${U.josa(n1, '은/는')} ${baseH - 1}시 ${60 - before}분, ${U.josa(n2, '은/는')} ${baseH - 1}시 ${adjM2}분에 일어났으므로 더 일찍 일어난 사람은 ${ans}입니다.`,
        svg,
        params: { n1, n2, t1, realT2, ans }
      };
    }),

    // [25/53] 2-2_수학_4단원_기본2_Q10 (diff 6, IMG_0290) - 변형: 6자 단답 -> 객관식
    makeGen('2-2_수학_4단원_기본2_Q10', 6, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const sh = U.randInt(rng, 1, 5), sm = U.pick(rng, [10, 15, 20, 25]);
      const dur = U.pick(rng, [75, 80, 95, 110, 115]);
      const end = addTime(sh, sm, dur);
      const ans = fmtDur(dur);
      const svg = PT.renderTemplate('IMG_0290', { clocks: [{ h: sh, m: sm }, { h: end.h, m: end.m }] });
      const mc = U.makeMC(rng, ans, [fmtDur(dur + 10), fmtDur(dur - 10), fmtDur(dur + 60), fmtDur(dur - 15)]);
      return {
        stem: `${U.josa(name, '이/가')} 그림 그리기를 시작한 시각(왼쪽)과 끝낸 시각(오른쪽)입니다. 그림 그리기를 한 시간은 몇 시간 몇 분인가요?`,
        ...mc,
        solution: `${fmtTime(sh, sm)}부터 ${fmtTime(end.h, end.m)}까지는 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, sh, sm, end, dur }
      };
    }),

    // [26/53] 2-2_수학_4단원_기본2_Q11 (diff 7) - 변형: 서술형 제거 -> 객관식 (시계 IMG_0285 바인딩)
    makeGen('2-2_수학_4단원_기본2_Q11', 7, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const sh = U.randInt(rng, 1, 6), sm = U.pick(rng, [35, 40, 45, 50]);
      const durH = 1, durM = U.pick(rng, [20, 25, 30, 35]);
      const end = addTime(sh, sm, durH * 60 + durM);
      const ans = fmtTime(end.h, end.m);
      const svg = PT.renderTemplate('IMG_0285', { h: sh, m: sm });
      const mc = U.makeMC(rng, ans, [
        fmtTime(addTime(end.h, end.m, 10).h, addTime(end.h, end.m, 10).m),
        fmtTime(addTime(end.h, end.m, -10).h, addTime(end.h, end.m, -10).m),
        fmtTime(addTime(end.h, end.m, 60).h, addTime(end.h, end.m, 60).m),
        fmtTime(addTime(end.h, end.m, -60).h, addTime(end.h, end.m, -60).m),
        fmtTime(addTime(end.h, end.m, 20).h, addTime(end.h, end.m, 20).m)
      ]);
      return {
        stem: `${U.josa(name, '은/는')} 그림의 시각에 숙제를 시작하여 ${durH}시간 ${durM}분이 걸렸습니다. 숙제를 끝낸 시각은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `시작한 시각은 ${fmtTime(sh, sm)}이고 ${durH}시간 ${durM}분 뒤는 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, sh, sm, durH, durM, end }
      };
    }),

    // [27/53] 2-2_수학_4단원_기본2_Q12 (diff 1) - 변형: 2소문항 -> 1빈칸
    makeGen('2-2_수학_4단원_기본2_Q12', 1, (rng) => {
      const isAm = U.pick(rng, [true, false]);
      const ans = isAm ? '오전' : '오후';
      const period = isAm ? '전날 밤 12시부터 낮 12시까지' : '낮 12시부터 밤 12시까지';
      return {
        stem: `<보기>에서 알맞은 말을 골라 □ 안에 써넣으세요.\n<보기: 오전, 오후>\n${period}를 □(이)라고 합니다.`,
        ...U.makeShort(ans),
        solution: `${period}를 ${ans}이라고 합니다.`,
        params: { isAm, ans }
      };
    }),

    // [28/53] 2-2_수학_4단원_기본2_Q13 (diff 5, IMG_0291 - 생활 계획표!) - 변형: 6자 단답 -> 객관식
    makeGen('2-2_수학_4단원_기본2_Q13', 5, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const artStart = U.pick(rng, [13, 14]);
      const artEnd = U.pick(rng, [17, 18]);
      const durH = artEnd - artStart;
      const slices = [
        { start: 22, end: 8, label: ['잠'], fill: '#c4b5fd' },
        { start: 8, end: 10, label: ['세수 및', '아침'], fill: '#fde68a', outside: true },
        { start: 10, end: 12, label: ['운동'], fill: '#7dd3fc' },
        { start: 12, end: artStart, label: ['점심'], fill: '#fda4af' },
        { start: artStart, end: artEnd, label: ['미술관', '관람'], fill: '#fcd34d' },
        { start: artEnd, end: 20, label: ['저녁 및', '휴식'], fill: '#fca5a5' },
        { start: 20, end: 22, label: ['독서'], fill: '#bef264' }
      ];
      const svg = PT.renderTemplate('IMG_0291', { slices });
      const mc = U.makeMC(rng, `${durH}시간`, U.numDistractors(rng, durH, [-2, -1, 1, 2, 3], 1, 8, x => `${x}시간`));
      return {
        stem: `${name}의 일요일 생활 계획표입니다. 미술관을 관람한 시간은 모두 몇 시간인가요?`,
        ...mc,
        solution: `미술관 관람은 오후 ${artStart - 12}시부터 오후 ${artEnd - 12}시까지이므로 ${artEnd} - ${artStart} = ${durH}(시간)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, artStart, artEnd, durH }
      };
    }),

    // [29/53] 2-2_수학_4단원_기본2_Q14 (diff 1)
    makeGen('2-2_수학_4단원_기본2_Q14', 1, (rng) => {
      const days = U.pick(rng, [1, 2, 3]);
      const ans = days * 24;
      return {
        stem: `${days === 1 ? '하루는' : days + '일은'} 모두 몇 시간인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `하루는 24시간이므로 ${days}일은 24 × ${days} = ${ans}(시간)입니다.`,
        params: { days, ans }
      };
    }),

    // [30/53] 2-2_수학_4단원_기본2_Q15 (diff 5, IMG_0291) - 변형: 복수 선택 -> 단일 선택 객관식
    makeGen('2-2_수학_4단원_기본2_Q15', 5, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const askAm = U.pick(rng, [true, false]);
      const slices = [
        { start: 22, end: 8, label: ['잠'], fill: '#c4b5fd' },
        { start: 8, end: 10, label: ['아침'], fill: '#fde68a', outside: true },
        { start: 10, end: 12, label: ['운동'], fill: '#7dd3fc' },
        { start: 12, end: 13, label: ['점심'], fill: '#fda4af' },
        { start: 13, end: 18, label: ['미술관', '관람'], fill: '#fcd34d' },
        { start: 18, end: 20, label: ['저녁', '및', '휴식'], fill: '#fca5a5' },
        { start: 20, end: 22, label: ['독서'], fill: '#bef264' }
      ];
      const svg = PT.renderTemplate('IMG_0291', { slices });
      if (askAm) {
        const mc = U.makeMC(rng, '운동', ['점심', '미술관 관람', '저녁 및 휴식', '독서']);
        return {
          stem: `${name}의 일요일 생활 계획표를 보고 오전에 한 일을 고르세요.`,
          ...mc,
          solution: `운동은 오전 10시~낮 12시에 하므로 오전에 한 일입니다. 따라서 정답은 ${mc.answer}입니다.`,
          svg,
          params: { name, askAm }
        };
      } else {
        const mc = U.makeMC(rng, '아침', ['점심', '미술관 관람', '저녁 및 휴식', '독서']);
        return {
          stem: `${name}의 일요일 생활 계획표를 보고 오후에 한 일이 아닌 것을 고르세요.`,
          ...mc,
          solution: `아침은 오전 8시~10시에 하므로 오후에 한 일이 아닙니다. 따라서 정답은 ${mc.answer}입니다.`,
          svg,
          params: { name, askAm }
        };
      }
    }),

    // [31/53] 2-2_수학_4단원_기본2_Q16 (diff 9) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_4단원_기본2_Q16', 9, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const startAm = U.randInt(rng, 6, 10);
      const endPm = U.randInt(rng, 3, 8);
      // Day 1 startAm -> Day 2 startAm = 24h; Day 2 startAm -> Day 2 (12 + endPm) = (12 + endPm - startAm)
      const ans = 24 + (12 + endPm - startAm);
      return {
        stem: `${U.josa(name, '은/는')} 토요일 오전 ${startAm}시부터 일요일 오후 ${endPm}시까지 할아버지 댁에 다녀왔습니다. 할아버지 댁에 다녀온 시간은 모두 몇 시간인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `토요일 오전 ${startAm}시부터 일요일 오전 ${startAm}시까지 24시간이고, 일요일 오전 ${startAm}시부터 오후 ${endPm}시까지는 ${12 + endPm - startAm}시간이므로 모두 24 + ${12 + endPm - startAm} = ${ans}(시간)입니다.`,
        params: { name, startAm, endPm, ans }
      };
    }),

    // [32/53] 2-2_수학_4단원_기본2_Q17 (diff 2)
    makeGen('2-2_수학_4단원_기본2_Q17', 2, (rng) => {
      const month = U.pick(rng, [3, 5, 7, 10]);
      const startDow = U.randInt(rng, 0, 6);
      const date = U.randInt(rng, 10, 25);
      const dow = (startDow + date - 1) % 7;
      const ans = WEEKDAYS[dow];
      const svg = renderCalendarSVG(month, startDow, DAYS_IN_MONTH[month]);
      const mc = U.makeMC(rng, ans, WEEKDAYS.filter(w => w !== ans).slice(0, 4));
      return {
        stem: `달력을 보고 ${month}월 ${date}일은 무슨 요일인지 고르세요.`,
        ...mc,
        solution: `달력에서 ${date}일이 있는 세로줄을 확인하면 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { month, startDow, date, ans }
      };
    }),

    // [33/53] 2-2_수학_4단원_기본2_Q18 (diff 2)
    makeGen('2-2_수학_4단원_기본2_Q18', 2, (rng) => {
      const month = U.pick(rng, [4, 5, 6, 9]);
      const startDow = U.randInt(rng, 0, 5);
      const targetDow = 6; // 토요일
      const date = 1 + ((targetDow - startDow + 7) % 7);
      const svg = renderCalendarSVG(month, startDow, DAYS_IN_MONTH[month]);
      return {
        stem: `달력을 보고 ${month}월의 첫째 주 토요일은 ${month}월 며칠인지 구하세요. (숫자만 쓰세요)`,
        ...U.makeShort(date),
        solution: `달력에서 첫째 주 토요일은 ${month}월 ${date}일입니다.`,
        svg,
        params: { month, startDow, date }
      };
    }),

    // [34/53] 2-2_수학_4단원_기본2_Q19 (diff 3)
    makeGen('2-2_수학_4단원_기본2_Q19', 3, (rng) => {
      const start = U.randInt(rng, 3, 12);
      const weeks = U.pick(rng, [2, 3]);
      const ans = start + weeks * 7;
      const mc = U.makeMC(rng, `${ans}일`, U.numDistractors(rng, ans, [-7, -2, -1, 1, 7], 1, 31, x => `${x}일`));
      return {
        stem: `${start}일에서 ${weeks}주일 후는 며칠인가요?`,
        ...mc,
        solution: `1주일은 7일이므로 ${weeks}주일은 ${weeks * 7}일입니다. ${start} + ${weeks * 7} = ${ans}(일)이므로 정답은 ${mc.answer}입니다.`,
        params: { start, weeks, ans }
      };
    }),

    // [35/53] 2-2_수학_4단원_기본2_Q20 (diff 7)
    makeGen('2-2_수학_4단원_기본2_Q20', 7, (rng) => {
      const bigMonths = [1, 3, 5, 7, 8, 10, 12];
      const smallMonths = [4, 6, 9, 11];
      const [b1, b2] = U.pickN(rng, bigMonths, 2).sort((a, b) => a - b);
      const ok = `${b1}월, ${b2}월`;
      const bads = [
        `${U.pick(rng, bigMonths)}월, ${U.pick(rng, smallMonths)}월`,
        `${U.pick(rng, smallMonths)}월, ${U.pick(rng, bigMonths)}월`,
        `2월, ${U.pick(rng, smallMonths)}월`,
        `2월, ${U.pick(rng, bigMonths)}월`
      ];
      const mc = U.makeMC(rng, ok, bads);
      return {
        stem: `한 달의 날수가 같은 달끼리 짝지은 것은 어느 것인가요?`,
        ...mc,
        solution: `${b1}월과 ${b2}월은 모두 31일로 날수가 같습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { b1, b2 }
      };
    }),

    // [36/53] 2-2_수학_4단원_기본3_Q01 (diff 3, IMG_0292)
    makeGen('2-2_수학_4단원_기본3_Q01', 3, (rng) => {
      const h = U.randInt(rng, 1, 9);
      const m = U.pick(rng, [5, 15, 25, 35, 45, 55]);
      const svg = PT.renderTemplate('IMG_0292', { h, m });
      const ans = fmtTime(h, m);
      const mc = U.makeMC(rng, ans, [
        fmtTime(addTime(h, m, 60).h, addTime(h, m, 60).m),
        fmtTime(addTime(h, m, 5).h, addTime(h, m, 5).m),
        fmtTime(addTime(h, m, -5).h, addTime(h, m, -5).m),
        fmtTime(addTime(h, m, 10).h, addTime(h, m, 10).m),
        fmtTime(addTime(h, m, -10).h, addTime(h, m, -10).m)
      ]);
      return {
        stem: `그림의 시계가 나타내는 시각은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `짧은바늘은 ${h}와 ${h + 1} 사이, 긴바늘은 ${m / 5}을 가리키므로 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { h, m }
      };
    }),

    // [37/53] 2-2_수학_4단원_기본3_Q02 (diff 2, IMG_0293) - 변형: 2빈칸 -> 1빈칸
    makeGen('2-2_수학_4단원_기본3_Q02', 2, (rng) => {
      const h = U.randInt(rng, 1, 10);
      const big = U.randInt(rng, 2, 9);
      const small = U.randInt(rng, 1, 4);
      const m = big * 5 + small;
      const svg = PT.renderTemplate('IMG_0293', { h, m });
      return {
        stem: `그림의 시계에서 짧은바늘이 ${h}와 ${h + 1} 사이에 있고, 긴바늘이 ${big}에서 작은 눈금 □칸 더 간 곳을 가리키고 있습니다. □ 안에 알맞은 수를 써넣으세요.`,
        ...U.makeShort(small),
        solution: `시계가 ${fmtTime(h, m)}을 가리키므로 긴바늘은 ${big}(${big * 5}분)에서 작은 눈금 ${small}칸 더 간 곳에 있습니다.`,
        svg,
        params: { h, big, small, m }
      };
    }),

    // [38/53] 2-2_수학_4단원_기본3_Q03 (diff 4, IMG_0293)
    makeGen('2-2_수학_4단원_기본3_Q03', 4, (rng) => {
      const h = U.randInt(rng, 1, 10);
      const big = U.randInt(rng, 2, 10);
      const small = U.randInt(rng, 1, 4);
      const m = big * 5 + small;
      const ans = fmtTime(h, m);
      const svg = PT.renderTemplate('IMG_0293', { h, m });
      const mc = U.makeMC(rng, ans, [
        fmtTime(h, big * 5),
        fmtTime(addTime(h, m, 60).h, addTime(h, m, 60).m),
        fmtTime(big, h * 5),
        fmtTime(addTime(h, m, 2).h, addTime(h, m, 2).m),
        fmtTime(addTime(h, m, -2).h, addTime(h, m, -2).m),
        fmtTime(addTime(h, m, 5).h, addTime(h, m, 5).m)
      ]);
      return {
        stem: `그림의 시계가 나타내는 시각은 무엇인가요?`,
        ...mc,
        solution: `짧은바늘은 ${h}와 ${h + 1} 사이, 긴바늘은 ${big}에서 작은 눈금 ${small}칸 더 간 ${m}분을 가리키므로 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { h, m }
      };
    }),

    // [39/53] 2-2_수학_4단원_기본3_Q04 (diff 5, IMG_0294)
    makeGen('2-2_수학_4단원_기본3_Q04', 5, (rng) => {
      const h = U.randInt(rng, 1, 11);
      const before = U.pick(rng, [5, 10, 15]);
      const m = 60 - before;
      const nextH = (h % 12) + 1;
      const svg = PT.renderTemplate('IMG_0294', { h, m });
      const opts = U.shuffle(rng, [
        { text: `${h}시 ${m / 5}분입니다.`, ok: false },
        { text: `${nextH}시 ${m}분입니다.`, ok: false },
        { text: `${nextH}시 ${before}분 전입니다.`, ok: true }
      ]);
      const tags = ['㉠', '㉡', '㉢'];
      const ans = tags[opts.findIndex(o => o.ok)];
      return {
        stem: `시계를 보고 바르게 설명한 것을 찾아 기호를 쓰세요.\n${tags.map((t, i) => `${t} ${opts[i].text}`).join('\n')}`,
        ...U.makeShort(ans),
        solution: `시계가 나타내는 시각은 ${fmtTime(h, m)}이며 ${nextH}시 ${before}분 전과 같습니다. 따라서 정답은 ${ans}입니다.`,
        svg,
        params: { h, m, nextH, before, ans }
      };
    }),

    // [40/53] 2-2_수학_4단원_기본3_Q05 (diff 3) - 변형: △표 -> 객관식
    makeGen('2-2_수학_4단원_기본3_Q05', 3, (rng) => {
      const badM = U.pick(rng, [20, 30, 40, 50]);
      const wrong = `1시간 ${badM}분 = ${60 + badM + 10}분`;
      const mc = U.makeMC(rng, wrong, [
        '1시간 15분 = 75분',
        '1시간 25분 = 85분',
        '2시간 = 120분',
        '90분 = 1시간 30분'
      ]);
      return {
        stem: `시간을 잘못 나타낸 것을 고르세요.`,
        ...mc,
        solution: `1시간 ${badM}분 = ${60 + badM}분이므로 '${wrong}'은 잘못되었습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { badM }
      };
    }),

    // [41/53] 2-2_수학_4단원_기본3_Q07 (diff 2) - 변형: ○표 -> 단답(오전/오후)
    makeGen('2-2_수학_4단원_기본3_Q07', 2, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const cfg = U.pick(rng, [
        { act: '피아노 학원에 갔습니다', time: '1시 30분', ans: '오후' },
        { act: '학교에 등교했습니다', time: '8시 30분', ans: '오전' },
        { act: '저녁을 먹었습니다', time: '6시 30분', ans: '오후' },
        { act: '아침 운동을 했습니다', time: '7시 20분', ans: '오전' }
      ]);
      return {
        stem: `오전과 오후 중 알맞은 말을 써넣으세요.\n${U.josa(name, '은/는')} □ ${cfg.time}에 ${cfg.act}.`,
        ...U.makeShort(cfg.ans),
        solution: `하루 일과를 생각하면 알맞은 말은 ${cfg.ans}입니다.`,
        params: { name, ...cfg }
      };
    }),

    // [42/53] 2-2_수학_4단원_기본3_Q08 (diff 6)
    makeGen('2-2_수학_4단원_기본3_Q08', 6, (rng) => {
      const dayH = U.randInt(rng, 10, 15);
      const nightH = 24 - dayH;
      const mc = U.makeMC(rng, `${nightH}시간`, U.numDistractors(rng, nightH, [-2, -1, 1, 2, 3], 6, 18, x => `${x}시간`));
      return {
        stem: `하루는 낮과 밤으로 이루어져 있습니다. 어느 날 낮의 길이가 ${dayH}시간일 때, 이 날의 밤의 길이는 몇 시간인가요?`,
        ...mc,
        solution: `하루는 24시간이므로 밤의 길이는 24 - ${dayH} = ${nightH}(시간)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { dayH, nightH }
      };
    }),

    // [43/53] 2-2_수학_4단원_기본3_Q09 (diff 4)
    makeGen('2-2_수학_4단원_기본3_Q09', 4, (rng) => {
      const big = U.pick(rng, [1, 3, 5, 7, 8, 10, 12]);
      const mc = U.makeMC(rng, `${big}월`, ['4월', '6월', '9월', '11월']);
      return {
        stem: `한 달의 날수가 30일이 아닌 달을 찾아보세요.`,
        ...mc,
        solution: `4월, 6월, 9월, 11월은 30일까지 있고, ${big}월은 31일까지 있습니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { big }
      };
    }),

    // [44/53] 2-2_수학_4단원_기본3_Q10 (diff 9) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_4단원_기본3_Q10', 9, (rng) => {
      const month = U.pick(rng, [3, 5, 8, 10, 12]);
      const givenDate = U.randInt(rng, 3, 7);
      const givenDow = U.randInt(rng, 0, 6);
      const startDow = (givenDow - (givenDate - 1) + 14) % 7;
      const targetDow = (givenDow + U.pick(rng, [3, 4, 5])) % 7;
      const firstTarget = 1 + ((targetDow - startDow + 7) % 7);
      const ans = firstTarget + 21; // 넷째 주
      return {
        stem: `어느 해 ${month}월 ${givenDate}일은 ${WEEKDAYS[givenDow]}입니다. 같은 달의 넷째 ${WEEKDAYS[targetDow]}은 며칠인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `${month}월 1일은 ${WEEKDAYS[startDow]}이고, 첫째 ${WEEKDAYS[targetDow]}은 ${firstTarget}일입니다. 따라서 넷째 ${WEEKDAYS[targetDow]}은 ${firstTarget} + 21 = ${ans}(일)입니다.`,
        params: { month, givenDate, givenDow, targetDow, ans }
      };
    }),

    // [45/53] 2-2_수학_4단원_기본4_Q01 (diff 2)
    makeGen('2-2_수학_4단원_기본4_Q01', 2, (rng) => {
      const n = U.randInt(rng, 2, 11);
      const ans = n * 5;
      const mc = U.makeMC(rng, `${ans}분`, [
        `${n}분`, `${n * 2}분`, `${Math.max(5, ans - 5)}분`, `${Math.min(55, ans + 5)}분`, `${n * 4}분`
      ]);
      return {
        stem: `시계의 긴바늘이 ${n}${U.josa(n, '을/를').slice(String(n).length)} 가리키면 몇 분을 나타내나요?`,
        ...mc,
        solution: `긴바늘이 숫자 ${n}에 있으면 5 × ${n} = ${ans}(분)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { n, ans }
      };
    }),

    // [46/53] 2-2_수학_4단원_기본4_Q02 (diff 3, IMG_0295)
    makeGen('2-2_수학_4단원_기본4_Q02', 3, (rng) => {
      const h = U.randInt(rng, 1, 11);
      const m = U.pick(rng, [5, 10, 15, 20, 25, 35, 40, 45]);
      const ans = fmtTime(h, m);
      const svg = PT.renderTemplate('IMG_0295', { h, m, trainColor: '#2563eb' });
      const mc = U.makeMC(rng, ans, [
        fmtTime(addTime(h, m, 60).h, addTime(h, m, 60).m),
        fmtTime(addTime(h, m, 5).h, addTime(h, m, 5).m),
        fmtTime(addTime(h, m, -5).h, addTime(h, m, -5).m),
        fmtTime(addTime(h, m, 10).h, addTime(h, m, 10).m),
        fmtTime(addTime(h, m, -10).h, addTime(h, m, -10).m)
      ]);
      return {
        stem: `그림의 시계를 보고 기차가 출발한 시각은 몇 시 몇 분인지 고르세요.`,
        ...mc,
        solution: `시계가 가리키는 시각은 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { h, m }
      };
    }),

    // [47/53] 2-2_수학_4단원_기본4_Q04 (diff 2)
    makeGen('2-2_수학_4단원_기본4_Q04', 2, (rng) => {
      const h = U.randInt(rng, 1, 11);
      const before = U.pick(rng, [5, 10, 15, 20, 25]);
      const m = 60 - before;
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n${h}시 ${m}분은 ${h + 1}시 □분 전입니다.`,
        ...U.makeShort(before),
        solution: `60 - ${m} = ${before}이므로 ${h + 1}시 ${before}분 전입니다.`,
        params: { h, m, before }
      };
    }),

    // [48/53] 2-2_수학_4단원_기본4_Q05 (diff 6, IMG_0296) - 변형: 서술형 제거 -> 객관식
    makeGen('2-2_수학_4단원_기본4_Q05', 6, (rng) => {
      const h = U.randInt(rng, 2, 11);
      const m = U.pick(rng, [5, 10, 15]);
      const sub = U.pick(rng, [15, 20, 25]);
      const prev = addTime(h, m, -sub);
      const ans = fmtTime(prev.h, prev.m);
      const svg = PT.renderTemplate('IMG_0296', { h, m });
      const mc = U.makeMC(rng, ans, [
        fmtTime(addTime(h, m, sub).h, addTime(h, m, sub).m),
        fmtTime(addTime(prev.h, prev.m, 5).h, addTime(prev.h, prev.m, 5).m),
        fmtTime(addTime(prev.h, prev.m, -5).h, addTime(prev.h, prev.m, -5).m),
        fmtTime(addTime(prev.h, prev.m, 60).h, addTime(prev.h, prev.m, 60).m),
        fmtTime(addTime(prev.h, prev.m, 10).h, addTime(prev.h, prev.m, 10).m),
        fmtTime(addTime(prev.h, prev.m, -10).h, addTime(prev.h, prev.m, -10).m)
      ]);
      return {
        stem: `그림의 시계가 나타내는 시각에서 ${sub}분 전은 몇 시 몇 분인가요?`,
        ...mc,
        solution: `시계는 ${fmtTime(h, m)}을 가리키고, ${sub}분 전은 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { h, m, sub, prev }
      };
    }),

    // [49/53] 2-2_수학_4단원_기본4_Q06 (diff 6)
    makeGen('2-2_수학_4단원_기본4_Q06', 6, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const h = U.randInt(rng, 2, 5);
      const m = U.pick(rng, [10, 15, 20, 25, 30, 40]);
      const ans = h * 60 + m;
      const mc = U.makeMC(rng, `${ans}분`, [
        `${h * 100 + m}분`, `${ans - 10}분`, `${ans + 20}분`, `${ans - 20}분`
      ]);
      return {
        stem: `${U.josa(name, '은/는')} 주말에 ${h}시간 ${m}분 동안 봉사활동을 하였습니다. 봉사활동을 한 시간은 모두 몇 분인가요?`,
        ...mc,
        solution: `1시간 = 60분이므로 ${h}시간 ${m}분 = ${h * 60} + ${m} = ${ans}(분)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { name, h, m, ans }
      };
    }),

    // [50/53] 2-2_수학_4단원_기본4_Q07 (diff 7)
    makeGen('2-2_수학_4단원_기본4_Q07', 7, (rng) => {
      const a = U.randInt(rng, 1, 5);
      const diff = U.randInt(rng, 3, 6);
      const b = a + diff;
      const mc = U.makeMC(rng, `${diff}바퀴`, U.numDistractors(rng, diff, [-2, -1, 1, 2, 3], 1, 12, x => `${x}바퀴`));
      return {
        stem: `시계의 짧은바늘이 ${a}에서 ${b}까지 가는 동안 긴바늘은 모두 몇 바퀴를 돌게 되나요?`,
        ...mc,
        solution: `짧은바늘이 1칸(1시간) 갈 때 긴바늘은 1바퀴 돕니다. ${b} - ${a} = ${diff}(시간)이므로 ${diff}바퀴 돕니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { a, b, diff }
      };
    }),

    // [51/53] 2-2_수학_4단원_기본4_Q08 (diff 1) - 변형: 2소문항 ○표 -> 객관식
    makeGen('2-2_수학_4단원_기본4_Q08', 1, (rng) => {
      const cfg = U.pick(rng, [
        { text: '아침 7시, 밤 11시', ans: '오전, 오후' },
        { text: '낮 3시, 새벽 5시', ans: '오후, 오전' },
        { text: '아침 9시, 저녁 6시', ans: '오전, 오후' },
        { text: '오후 2시, 밤 9시', ans: '오후, 오후' }
      ]);
      const mc = U.makeMC(rng, cfg.ans, ['오전, 오전', '오전, 오후', '오후, 오전', '오후, 오후', '정오, 자정'].filter(x => x !== cfg.ans));
      return {
        stem: `두 시각을 오전과 오후로 차례대로 바르게 나타낸 것을 고르세요.\n( ${cfg.text} )`,
        ...mc,
        solution: `${cfg.text}는 차례대로 '${cfg.ans}'입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: cfg
      };
    }),

    // [52/53] 2-2_수학_4단원_기본4_Q09 (diff 8)
    makeGen('2-2_수학_4단원_기본4_Q09', 8, (rng) => {
      const pmH = U.randInt(rng, 4, 9);
      const amH = U.randInt(rng, 7, 11);
      const ans = (12 - pmH) + amH;
      const mc = U.makeMC(rng, `${ans}시간`, U.numDistractors(rng, ans, [-3, -2, -1, 1, 2], 8, 23, x => `${x}시간`));
      return {
        stem: `오늘 오후 ${pmH}시부터 내일 오전 ${amH}시까지는 모두 몇 시간인가요?`,
        ...mc,
        solution: `오늘 오후 ${pmH}시부터 밤 12시까지 ${12 - pmH}시간, 밤 12시부터 내일 오전 ${amH}시까지 ${amH}시간이므로 모두 ${12 - pmH} + ${amH} = ${ans}(시간)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { pmH, amH, ans }
      };
    }),

    // [53/53] 2-2_수학_4단원_기본4_Q10 (diff 9) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_4단원_기본4_Q10', 9, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const startM = U.pick(rng, [3, 4, 5, 6, 7, 8, 9, 10]);
      const m1 = startM, m2 = startM + 1, m3 = startM + 2;
      const ans = DAYS_IN_MONTH[m1] + DAYS_IN_MONTH[m2] + DAYS_IN_MONTH[m3];
      return {
        stem: `${U.josa(name, '은/는')} ${m1}월, ${m2}월, ${m3}월 동안 매일 수영을 배웠습니다. 수영을 배운 날은 모두 며칠인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `${m1}월은 ${DAYS_IN_MONTH[m1]}일, ${m2}월은 ${DAYS_IN_MONTH[m2]}일, ${m3}월은 ${DAYS_IN_MONTH[m3]}일이므로 모두 ${DAYS_IN_MONTH[m1]} + ${DAYS_IN_MONTH[m2]} + ${DAYS_IN_MONTH[m3]} = ${ans}(일)입니다.`,
        params: { name, m1, m2, m3, ans }
      };
    })
  ];

  root.MATH22_UNIT4 = GENERATORS;
  if (typeof module === 'object' && module && module.exports) module.exports = GENERATORS;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));


/* === gen_unit5.js === */
/* 초2 2학기 5단원 (표와 그래프) 동적 문항 생성기 - 33문항 */
(function (root) {
  'use strict';

  const U = (typeof module === 'object' && module.exports) ? require('./shared_utils.js') : root.MATH22_UTILS;
  const UNIT = '5단원';

  function makeGen(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed) {
        const rng = U.createRng(seed, sourceId);
        const res = fn(rng);
        return {
          stem: res.stem,
          choices: res.choices || null,
          answer: res.answer,
          answerType: res.answerType,
          solution: res.solution,
          svg: res.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: res.params || {}
        };
      }
    };
  }

  function makeSurveyData(rng, cats, count) {
    const names = U.pickN(rng, U.NAMES, count);
    const records = names.map((n, i) => ({
      name: n,
      val: i < cats.length ? cats[i] : U.pick(rng, cats)
    }));
    return U.shuffle(rng, records);
  }

  function renderSurveyTable(title, records) {
    const half = Math.ceil(records.length / 2);
    const rows = [];
    for (let i = 0; i < half; i++) {
      const a = records[i];
      const b = records[i + half];
      rows.push([a.name, a.val, b ? b.name : '', b ? b.val : '']);
    }
    return U.renderSimpleTableSVG(title, ['이름', '조사 내용', '이름', '조사 내용'], rows, { firstColW: 64, colW: 78, rowH: 26 });
  }

  const GENERATORS = [
    // [1/33] 2-2_수학_5단원_기본1_Q01 (diff 1) - 변형: 복수 분류 -> 특정 항목 학생 수 단답
    makeGen('2-2_수학_5단원_기본1_Q01', 1, (rng) => {
      const cats = ['토끼', '강아지', '고양이', '거북'];
      const recs = makeSurveyData(rng, cats, 8);
      const target = U.pick(rng, cats);
      const ans = recs.filter(r => r.val === target).length;
      const svg = renderSurveyTable('키우는 애완동물 조사', recs);
      return {
        stem: `조사한 자료를 보고 ${U.josa(target, '을/를')} 키우는 학생은 모두 몇 명인지 구하세요. (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `표에서 ${U.josa(target, '을/를')} 키우는 학생을 세어 보면 모두 ${ans}명입니다.`,
        svg,
        params: { target, ans }
      };
    }),

    // [2/33] 2-2_수학_5단원_기본1_Q03 (diff 2) - 변형: ○표 -> 단답(표)
    makeGen('2-2_수학_5단원_기본1_Q03', 2, (rng) => {
      const topic = U.pick(rng, ['애완동물별 학생 수', '좋아하는 과일별 학생 수', '좋아하는 운동별 학생 수', '계절별 학생 수']);
      const mc = U.makeMC(rng, '표', ['조사한 자료', '이름 목록', '일기장', '달력']);
      return {
        stem: `${topic}와 전체 합계를 한눈에 알아보기 가장 쉬운 것은 어느 것인가요?`,
        ...mc,
        solution: `항목별 수와 합계를 한눈에 알아보기 쉬운 것은 표입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: { topic }
      };
    }),

    // [3/33] 2-2_수학_5단원_기본1_Q05 (diff 2)
    makeGen('2-2_수학_5단원_기본1_Q05', 2, (rng) => {
      const cfg = U.pick(rng, [
        { x: '책의 종류', ans: '책 수' },
        { x: '과일의 종류', ans: '학생 수' },
        { x: '동물의 종류', ans: '동물 수' },
        { x: '장난감의 종류', ans: '장난감 수' }
      ]);
      return {
        stem: `표를 보고 그래프로 나타낼 때, 가로에는 '${cfg.x}'를 넣는다면 세로에는 어떤 내용을 넣어야 할까요? (예: 책 수)`,
        ...U.makeShort(cfg.ans),
        solution: `가로에 종류를 나타내면 세로에는 그 수량인 '${cfg.ans}'를 나타냅니다.`,
        params: cfg
      };
    }),

    // [4/33] 2-2_수학_5단원_기본1_Q08 (diff 1)
    makeGen('2-2_수학_5단원_기본1_Q08', 1, (rng) => {
      const cats = ['박물관', '동물원', '식물원', '농장', '과학관'];
      const counts = cats.map(() => U.randInt(rng, 2, 8));
      const idx = U.randInt(rng, 0, cats.length - 1);
      const ans = counts[idx];
      const svg = U.renderDotGraphSVG('가고 싶은 장소별 학생 수', cats, counts, '학생 수(명)', 8);
      return {
        stem: `그래프를 보고 ${cats[idx]}에 가고 싶은 학생은 몇 명인지 구하세요. (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `그래프에서 ${cats[idx]}에 그려진 ○는 ${ans}개이므로 ${ans}명입니다.`,
        svg,
        params: { cats, counts, target: cats[idx], ans }
      };
    }),

    // [5/33] 2-2_수학_5단원_기본1_Q09 (diff 3)
    makeGen('2-2_수학_5단원_기본1_Q09', 3, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const cats = ['박물관', '동물원', '식물원', '농장', '과학관'];
      const counts = cats.map(() => U.randInt(rng, 2, 7));
      const total = counts.reduce((a, b) => a + b, 0);
      const svg = U.renderDotGraphSVG(`${name}네 반 가고 싶은 장소`, cats, counts, '학생 수(명)', 8);
      const mc = U.makeMC(rng, `${total}명`, U.numDistractors(rng, total, [-3, -2, -1, 1, 2, 3], 10, 40, x => `${x}명`));
      return {
        stem: `그래프를 보고 ${name}네 반 학생은 모두 몇 명인지 고르세요.`,
        ...mc,
        solution: `각 장소의 학생 수를 모두 더하면 ${counts.join(' + ')} = ${total}(명)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, counts, total }
      };
    }),

    // [6/33] 2-2_수학_5단원_기본1_Q11 (diff 3)
    makeGen('2-2_수학_5단원_기본1_Q11', 3, (rng) => {
      const cats = ['박물관', '동물원', '식물원', '농장', '과학관'];
      const counts = U.shuffle(rng, [2, 4, 5, 6, 8]);
      const maxIdx = counts.indexOf(8);
      const ans = cats[maxIdx];
      const svg = U.renderDotGraphSVG('가고 싶은 장소별 학생 수', cats, counts, '학생 수(명)', 8);
      const mc = U.makeMC(rng, ans, cats.filter(c => c !== ans));
      return {
        stem: `그래프를 보고 가장 많은 학생이 가고 싶은 장소는 어디인지 고르세요.`,
        ...mc,
        solution: `○가 8개로 가장 많이 그려진 곳은 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { cats, counts, ans }
      };
    }),

    // [7/33] 2-2_수학_5단원_기본1_Q12 (diff 7) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_5단원_기본1_Q12', 7, (rng) => {
      const cats = ['박물관', '동물원', '식물원', '농장', '과학관'];
      const minV = U.randInt(rng, 1, 3);
      const maxV = U.randInt(rng, 6, 9);
      const counts = U.shuffle(rng, [minV, maxV, U.randInt(rng, minV + 1, maxV - 1), U.randInt(rng, minV + 1, maxV - 1), U.randInt(rng, minV + 1, maxV - 1)]);
      const diff = maxV - minV;
      const svg = U.renderDotGraphSVG('가고 싶은 장소별 학생 수', cats, counts, '학생 수(명)', maxV);
      return {
        stem: `그래프에서 가고 싶은 학생이 가장 많은 장소의 학생 수와 가장 적은 장소의 학생 수의 차는 몇 명인가요? (숫자만 쓰세요)`,
        ...U.makeShort(diff),
        solution: `가장 많은 학생 수는 ${maxV}명, 가장 적은 학생 수는 ${minV}명이므로 차는 ${maxV} - ${minV} = ${diff}(명)입니다.`,
        svg,
        params: { counts, maxV, minV, diff }
      };
    }),

    // [8/33] 2-2_수학_5단원_기본1_Q14 (diff 5) - 변형: ○/×표 -> 객관식
    makeGen('2-2_수학_5단원_기본1_Q14', 5, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const cats = ['티셔츠', '바지', '치마', '외투'];
      const counts = U.shuffle(rng, [2, 3, 4, 6]);
      const maxCat = cats[counts.indexOf(6)];
      const minCat = cats[counts.indexOf(2)];
      const total = counts.reduce((a, b) => a + b, 0);
      const svg = U.renderDotGraphSVG(`${name}의 종류별 옷의 수`, cats, counts, '벌 수', 6);
      const ok = `${U.josa(name, '이/가')} 가장 많이 가지고 있는 옷은 ${maxCat}입니다.`;
      const mc = U.makeMC(rng, ok, [
        `${U.josa(name, '은/는')} 빨간색 ${minCat}를 가지고 있습니다.`,
        `${U.josa(name, '이/가')} 가장 적게 가지고 있는 옷은 ${maxCat}입니다.`,
        `${name}의 옷은 모두 ${total + 3}벌입니다.`,
        `${maxCat}의 수는 ${minCat}의 수보다 2벌 더 많습니다.`
      ]);
      return {
        stem: `그래프를 보고 바르게 설명한 것을 고르세요.`,
        ...mc,
        solution: `그래프에서 ${maxCat}가 6벌로 가장 많습니다. 옷의 색깔은 그래프만 보고 알 수 없습니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, cats, counts, maxCat }
      };
    }),

    // [9/33] 2-2_수학_5단원_기본1_Q17 (diff 4) - 변형: 표 3빈칸 -> 1핵심 빈칸 단답
    makeGen('2-2_수학_5단원_기본1_Q17', 4, (rng) => {
      const cats = ['빨강', '노랑', '초록', '분홍'];
      const counts = cats.map(() => U.randInt(rng, 2, 5));
      const total = counts.reduce((a, b) => a + b, 0);
      const blankIdx = U.randInt(rng, 0, 3);
      const ans = counts[blankIdx];
      const rowVals = counts.map((c, i) => i === blankIdx ? '□' : String(c));
      const svg = U.renderSimpleTableSVG('좋아하는 색깔별 학생 수', ['색깔', ...cats, '합계'], [['학생 수(명)', ...rowVals, String(total)]], { firstColW: 84, colW: 54 });
      return {
        stem: `표의 합계를 보고 □ 안에 알맞은 수를 써넣으세요.`,
        ...U.makeShort(ans),
        solution: `전체 학생 수가 ${total}명이므로 □ = ${total} - (${counts.filter((_, i) => i !== blankIdx).join(' + ')}) = ${ans}입니다.`,
        svg,
        params: { cats, counts, blankIdx, total, ans }
      };
    }),

    // [10/33] 2-2_수학_5단원_기본1_Q18 (diff 2)
    makeGen('2-2_수학_5단원_기본1_Q18', 2, (rng) => {
      const cats = ['빨강', '노랑', '초록', '파랑'];
      const recs = makeSurveyData(rng, cats, 8);
      const target = U.pick(rng, recs);
      const svg = renderSurveyTable('좋아하는 색깔 조사', recs);
      return {
        stem: `조사한 자료를 보고 ${U.josa(target.name, '이/가')} 좋아하는 색깔은 무엇인지 쓰세요.`,
        ...U.makeShort(target.val),
        solution: `자료에서 ${target.name} 옆에 적힌 색깔은 ${target.val}입니다.`,
        svg,
        params: { name: target.name, ans: target.val }
      };
    }),

    // [11/33] 2-2_수학_5단원_기본1_Q20 (diff 6) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_5단원_기본1_Q20', 6, (rng) => {
      const cats = ['빨강', '노랑', '초록', '분홍'];
      const cA = U.randInt(rng, 5, 8);
      const cB = U.randInt(rng, 1, cA - 1);
      const counts = [U.randInt(rng, 2, 6), U.randInt(rng, 2, 6), cA, cB];
      const diff = cA - cB;
      const svg = U.renderDotGraphSVG('좋아하는 색깔별 학생 수', cats, counts, '학생 수(명)', 8);
      return {
        stem: `그래프를 보고 초록을 좋아하는 학생은 분홍을 좋아하는 학생보다 몇 명 더 많은지 구하세요. (숫자만 쓰세요)`,
        ...U.makeShort(diff),
        solution: `초록을 좋아하는 학생은 ${cA}명, 분홍을 좋아하는 학생은 ${cB}명이므로 ${cA} - ${cB} = ${diff}(명) 더 많습니다.`,
        svg,
        params: { cA, cB, diff }
      };
    }),

    // [12/33] 2-2_수학_5단원_기본2_Q01 (diff 1)
    makeGen('2-2_수학_5단원_기본2_Q01', 1, (rng) => {
      const cats = ['봄', '여름', '가을', '겨울'];
      const recs = makeSurveyData(rng, cats, 8);
      const target = U.pick(rng, recs);
      const svg = renderSurveyTable('좋아하는 계절 조사', recs);
      return {
        stem: `조사한 자료를 보고 ${U.josa(target.name, '이/가')} 좋아하는 계절은 무엇인지 쓰세요.`,
        ...U.makeShort(target.val),
        solution: `표에서 ${U.josa(target.name, '이/가')} 좋아하는 계절은 ${target.val}입니다.`,
        svg,
        params: { name: target.name, ans: target.val }
      };
    }),

    // [13/33] 2-2_수학_5단원_기본2_Q02 (diff 3)
    makeGen('2-2_수학_5단원_기본2_Q02', 3, (rng) => {
      const cats = ['봄', '여름', '가을', '겨울'];
      const names = U.pickN(rng, U.NAMES, 6);
      const baseSeason = U.pick(rng, cats);
      const otherSeason = U.pick(rng, cats.filter(c => c !== baseSeason));
      const refName = names[0];
      const diffName = names[1];
      const sameNames = names.slice(2);
      const recs = U.shuffle(rng, [
        { name: refName, val: baseSeason },
        { name: diffName, val: otherSeason },
        ...sameNames.map(n => ({ name: n, val: baseSeason }))
      ]);
      const svg = renderSurveyTable('좋아하는 계절 조사', recs);
      const mc = U.makeMC(rng, diffName, sameNames);
      return {
        stem: `조사한 자료를 보고 좋아하는 계절이 ${U.josa(refName, '와/과')} 다른 학생을 고르세요.`,
        ...mc,
        solution: `${U.josa(refName, '은/는')} ${baseSeason}을 좋아하고, ${U.josa(diffName, '은/는')} ${otherSeason}을 좋아합니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { refName, diffName, baseSeason, otherSeason }
      };
    }),

    // [14/33] 2-2_수학_5단원_기본2_Q04 (diff 3)
    makeGen('2-2_수학_5단원_기본2_Q04', 3, (rng) => {
      const target = U.pick(rng, ['전체 학생 수', '항목별 합계', '가장 많은 항목의 수']);
      return {
        stem: `조사한 자료와 표 중에서 '${target}'를 더 쉽게 알 수 있는 것은 어느 것인가요? (조사한 자료 또는 표)`,
        ...U.makeShort('표'),
        solution: `표는 항목별 수와 합계가 숫자로 정리되어 있어 '${target}'를 쉽게 알 수 있습니다.`,
        params: { target }
      };
    }),

    // [15/33] 2-2_수학_5단원_기본2_Q06 (diff 2)
    makeGen('2-2_수학_5단원_기본2_Q06', 2, (rng) => {
      const cfg = U.pick(rng, [
        { title: '혈액형별 학생 수', cats: ['A형', 'B형', 'O형', 'AB형'], ans: '혈액형' },
        { title: '계절별 학생 수', cats: ['봄', '여름', '가을', '겨울'], ans: '계절' },
        { title: '과일별 학생 수', cats: ['사과', '배', '포도', '딸기'], ans: '과일' }
      ]);
      const counts = cfg.cats.map(() => U.randInt(rng, 2, 6));
      const svg = U.renderDotGraphSVG(cfg.title, cfg.cats, counts, '학생 수(명)', 6);
      return {
        stem: `그래프의 가로에 나타낸 것은 무엇인가요? (예: 혈액형, 계절, 과일)`,
        ...U.makeShort(cfg.ans),
        solution: `그래프의 가로에 ${cfg.cats.join(', ')}이(가) 적혀 있으므로 나타낸 것은 '${cfg.ans}'입니다.`,
        svg,
        params: cfg
      };
    }),

    // [16/33] 2-2_수학_5단원_기본2_Q09 (diff 4)
    makeGen('2-2_수학_5단원_기본2_Q09', 4, (rng) => {
      const cats = ['A형', 'B형', 'O형'];
      const maxVal = U.randInt(rng, 5, 9);
      const counts = U.shuffle(rng, [maxVal, U.randInt(rng, 2, maxVal - 1), U.randInt(rng, 2, maxVal - 1)]);
      const total = counts.reduce((a, b) => a + b, 0);
      const svg = U.renderSimpleTableSVG('혈액형별 학생 수', ['혈액형', ...cats, '합계'], [['학생 수(명)', ...counts.map(String), String(total)]], { firstColW: 84, colW: 58 });
      return {
        stem: `표를 보고 그래프를 그릴 때, 세로는 최소 몇 칸 이상으로 그려야 하나요? (숫자만 쓰세요)`,
        ...U.makeShort(maxVal),
        solution: `가장 많은 학생 수가 ${maxVal}명이므로 세로는 최소 ${maxVal}칸 이상으로 그려야 합니다.`,
        svg,
        params: { counts, maxVal }
      };
    }),

    // [17/33] 2-2_수학_5단원_기본2_Q11 (diff 1)
    makeGen('2-2_수학_5단원_기본2_Q11', 1, (rng) => {
      const cats = ['독서', '운동', '악기 연주', '그림 그리기'];
      const counts = cats.map(() => U.randInt(rng, 2, 7));
      const idx = U.randInt(rng, 0, cats.length - 1);
      const ans = counts[idx];
      const svg = U.renderDotGraphSVG('취미별 학생 수', cats, counts, '학생 수(명)', 7);
      return {
        stem: `그래프를 보고 취미가 '${cats[idx]}'인 학생은 몇 명인지 구하세요. (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `'${cats[idx]}' 칸에 ○가 ${ans}개 그려져 있으므로 ${ans}명입니다.`,
        svg,
        params: { target: cats[idx], ans }
      };
    }),

    // [18/33] 2-2_수학_5단원_기본2_Q12 (diff 3)
    makeGen('2-2_수학_5단원_기본2_Q12', 3, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const cats = ['독서', '운동', '악기 연주', '그림 그리기'];
      const counts = cats.map(() => U.randInt(rng, 2, 6));
      const total = counts.reduce((a, b) => a + b, 0);
      const svg = U.renderDotGraphSVG(`${name}네 모둠 취미`, cats, counts, '학생 수(명)', 6);
      const mc = U.makeMC(rng, `${total}명`, U.numDistractors(rng, total, [-2, -1, 1, 2, 3], 8, 30, x => `${x}명`));
      return {
        stem: `그래프를 보고 ${name}네 모둠 학생은 모두 몇 명인지 고르세요.`,
        ...mc,
        solution: `모두 더하면 ${counts.join(' + ')} = ${total}(명)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, counts, total }
      };
    }),

    // [19/33] 2-2_수학_5단원_기본2_Q14 (diff 4)
    makeGen('2-2_수학_5단원_기본2_Q14', 4, (rng) => {
      const cats = ['독서', '운동', '음악', '그림'];
      const counts = U.shuffle(rng, [2, 3, 5, 7]);
      const ans = cats[counts.indexOf(7)];
      const svg = U.renderDotGraphSVG('좋아하는 취미별 학생 수', cats, counts, '학생 수(명)', 7);
      return {
        stem: `그래프를 보고 가장 많은 학생이 좋아하는 취미는 무엇인지 쓰세요.`,
        ...U.makeShort(ans),
        solution: `○가 7개로 가장 많은 취미는 '${ans}'입니다.`,
        svg,
        params: { cats, counts, ans }
      };
    }),

    // [20/33] 2-2_수학_5단원_기본2_Q16 (diff 5)
    makeGen('2-2_수학_5단원_기본2_Q16', 5, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const cats = ['강아지', '고양이', '토끼', '판다'];
      const counts = cats.map(() => U.randInt(rng, 4, 8));
      const total = counts.reduce((a, b) => a + b, 0);
      const svg = U.renderSimpleTableSVG(`${name}네 반 좋아하는 동물`, ['동물', ...cats], [['학생 수(명)', ...counts.map(String)]]);
      const mc = U.makeMC(rng, `${total}명`, U.numDistractors(rng, total, [-3, -2, -1, 1, 2, 3], 15, 35, x => `${x}명`));
      return {
        stem: `표를 보고 ${name}네 반 학생은 모두 몇 명인지 고르세요.`,
        ...mc,
        solution: `${counts.join(' + ')} = ${total}(명)입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, counts, total }
      };
    }),

    // [21/33] 2-2_수학_5단원_기본2_Q18 (diff 7) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_5단원_기본2_Q18', 7, (rng) => {
      const cats = ['강아지', '고양이', '토끼', '판다'];
      const minV = U.randInt(rng, 2, 4);
      const maxV = U.randInt(rng, 7, 10);
      const counts = U.shuffle(rng, [minV, maxV, U.randInt(rng, minV + 1, maxV - 1), U.randInt(rng, minV + 1, maxV - 1)]);
      const diff = maxV - minV;
      const svg = U.renderSimpleTableSVG('좋아하는 동물별 학생 수', ['동물', ...cats], [['학생 수(명)', ...counts.map(String)]]);
      return {
        stem: `표에서 좋아하는 학생 수가 가장 많은 동물은 가장 적은 동물보다 몇 명 더 많은가요? (숫자만 쓰세요)`,
        ...U.makeShort(diff),
        solution: `가장 많은 동물은 ${maxV}명, 가장 적은 동물은 ${minV}명이므로 ${maxV} - ${minV} = ${diff}(명) 더 많습니다.`,
        svg,
        params: { counts, maxV, minV, diff }
      };
    }),

    // [22/33] 2-2_수학_5단원_기본2_Q19 (diff 9) - 변형: 2빈칸 -> 1핵심 빈칸 단답
    makeGen('2-2_수학_5단원_기본2_Q19', 9, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const san = U.randInt(rng, 3, 6);
      const park = U.randInt(rng, 4, 7);
      const sea = U.randInt(rng, 3, 6);
      const extra = U.pick(rng, [2, 4, 6]);
      const pool = sea + extra;
      const total = san + sea + park + pool;
      const svg = U.renderSimpleTableSVG(`${name}네 반 여행 가고 싶은 장소`, ['장소', '산', '바다', '놀이공원', '수영장', '합계'], [
        ['학생 수(명)', String(san), '□', String(park), '★', String(total)]
      ], { firstColW: 84, colW: 54 });
      return {
        stem: `수영장에 가고 싶은 학생 수(★)가 바다에 가고 싶은 학생 수(□)보다 ${extra}명 더 많을 때, 수영장에 가고 싶은 학생은 몇 명인가요? (숫자만 쓰세요)`,
        ...U.makeShort(pool),
        solution: `바다와 수영장의 합은 ${total} - (${san} + ${park}) = ${sea + pool}(명)입니다. 수영장이 바다보다 ${extra}명 더 많으므로 바다는 ${sea}명, 수영장은 ${pool}명입니다.`,
        svg,
        params: { name, san, sea, park, pool, extra, total }
      };
    }),

    // [23/33] 2-2_수학_5단원_기본3_Q01 (diff 1)
    makeGen('2-2_수학_5단원_기본3_Q01', 1, (rng) => {
      const cats = ['야구', '축구', '농구', '수영'];
      const recs = makeSurveyData(rng, cats, 8);
      const target = U.pick(rng, recs);
      const svg = renderSurveyTable('좋아하는 운동 조사', recs);
      return {
        stem: `조사한 자료를 보고 ${U.josa(target.name, '이/가')} 좋아하는 운동은 무엇인지 쓰세요.`,
        ...U.makeShort(target.val),
        solution: `표에서 ${U.josa(target.name, '이/가')} 좋아하는 운동은 ${target.val}입니다.`,
        svg,
        params: { name: target.name, ans: target.val }
      };
    }),

    // [24/33] 2-2_수학_5단원_기본3_Q02 (diff 2) - 변형: 이름 모두 쓰기 -> 학생 수 단답
    makeGen('2-2_수학_5단원_기본3_Q02', 2, (rng) => {
      const cats = ['야구', '축구', '농구', '수영'];
      const recs = makeSurveyData(rng, cats, 8);
      const target = U.pick(rng, cats);
      const matched = recs.filter(r => r.val === target).map(r => r.name);
      const svg = renderSurveyTable('좋아하는 운동 조사', recs);
      return {
        stem: `조사한 자료를 보고 ${U.josa(target, '을/를')} 좋아하는 학생은 모두 몇 명인가요? (숫자만 쓰세요)`,
        ...U.makeShort(matched.length),
        solution: `${U.josa(target, '을/를')} 좋아하는 학생은 ${matched.join(', ')}로 모두 ${matched.length}명입니다.`,
        svg,
        params: { target, matched }
      };
    }),

    // [25/33] 2-2_수학_5단원_기본3_Q06 (diff 6) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_5단원_기본3_Q06', 6, (rng) => {
      const cats = ['장미', '튤립', '수국', '벚꽃', '목련'];
      const rose = U.randInt(rng, 6, 11);
      const others = [U.randInt(rng, 3, 6), U.randInt(rng, 3, 6), U.randInt(rng, 2, 5), U.randInt(rng, 3, 6)];
      const total = rose + others.reduce((a, b) => a + b, 0);
      const svg = U.renderSimpleTableSVG('좋아하는 꽃별 학생 수', ['꽃', ...cats, '합계'], [
        ['학생 수(명)', '□', ...others.map(String), String(total)]
      ], { firstColW: 82, colW: 48 });
      return {
        stem: `표의 합계를 보고 장미를 좋아하는 학생은 몇 명인지 구하세요. (숫자만 쓰세요)`,
        ...U.makeShort(rose),
        solution: `전체 ${total}명에서 나머지 꽃의 학생 수를 빼면 ${total} - (${others.join(' + ')}) = ${rose}(명)입니다.`,
        svg,
        params: { rose, others, total }
      };
    }),

    // [26/33] 2-2_수학_5단원_기본3_Q08 (diff 6)
    makeGen('2-2_수학_5단원_기본3_Q08', 6, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const m = U.randInt(rng, 3, 5);
      const rose = m * 2;
      const tulip = U.randInt(rng, 4, 7);
      const su = U.randInt(rng, 4, 6);
      const cherry = 2;
      const total = rose + tulip + su + cherry + m;
      const svg = U.renderSimpleTableSVG(`${name}네 반 좋아하는 꽃`, ['꽃', '장미', '튤립', '수국', '벚꽃', '목련', '합계'], [
        ['학생 수', String(rose), String(tulip), String(su), String(cherry), String(m), String(total)]
      ], { firstColW: 66, colW: 48 });
      const unknown = `${U.josa(name, '이/가')} 좋아하는 꽃은 튤립입니다.`;
      const mc = U.makeMC(rng, unknown, [
        `${name}네 반 학생은 모두 ${total}명입니다.`,
        `수국을 좋아하는 학생은 ${su}명입니다.`,
        `좋아하는 학생이 가장 적은 꽃은 벚꽃입니다.`,
        `장미를 좋아하는 학생 수는 목련을 좋아하는 학생 수의 2배입니다.`
      ]);
      return {
        stem: `표를 보고 알 수 없는 내용은 어느 것인가요?`,
        ...mc,
        solution: `표에는 꽃별 학생 수만 나타나 있으므로 개인(${name})이 어떤 꽃을 좋아하는지는 알 수 없습니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name, total, rose, tulip, su, cherry, m }
      };
    }),

    // [27/33] 2-2_수학_5단원_기본3_Q09 (diff 8) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_5단원_기본3_Q09', 8, (rng) => {
      const base = U.randInt(rng, 2, 4);
      const mult = U.pick(rng, [2, 3]);
      const ans = base * mult;
      const cats = ['2권', '4권', '6권', '8권'];
      const counts = [ans, U.randInt(rng, 3, 6), U.randInt(rng, 3, 6), base];
      const svg = U.renderSimpleTableSVG('일주일 동안 읽은 책 수', ['책 수', ...cats], [['학생 수(명)', '□', String(counts[1]), String(counts[2]), String(base)]]);
      return {
        stem: `책을 2권 읽은 학생 수(□)는 8권을 읽은 학생 수(${base}명)의 ${mult}배입니다. 책을 2권 읽은 학생은 몇 명인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `${base}의 ${mult}배는 ${base} × ${mult} = ${ans}(명)입니다.`,
        svg,
        params: { base, mult, ans }
      };
    }),

    // [28/33] 2-2_수학_5단원_기본3_Q10 (diff 8)
    makeGen('2-2_수학_5단원_기본3_Q10', 8, (rng) => {
      const cats = ['2권', '4권', '6권', '8권'];
      const cMin = U.randInt(rng, 2, 5);
      const cMax = U.randInt(rng, 2, 6);
      const adjMax = cMax === cMin ? cMax + 1 : cMax;
      const counts = [cMin, U.randInt(rng, 3, 7), U.randInt(rng, 3, 7), adjMax];
      const diff = Math.abs(adjMax - cMin);
      const svg = U.renderDotGraphSVG('일주일 동안 읽은 책 수별 학생 수', cats, counts, '학생 수(명)', 8);
      return {
        stem: `그래프에서 책을 가장 많이(8권) 읽은 학생 수와 가장 적게(2권) 읽은 학생 수의 차는 몇 명인가요? (숫자만 쓰세요)`,
        ...U.makeShort(diff),
        solution: `8권 읽은 학생은 ${adjMax}명, 2권 읽은 학생은 ${cMin}명이므로 차는 ${Math.max(adjMax, cMin)} - ${Math.min(adjMax, cMin)} = ${diff}(명)입니다.`,
        svg,
        params: { cMin, adjMax, diff }
      };
    }),

    // [29/33] 2-2_수학_5단원_기본4_Q01 (diff 1)
    makeGen('2-2_수학_5단원_기본4_Q01', 1, (rng) => {
      const cats = ['빨간색', '노란색', '파란색', '초록색', '보라색'];
      const recs = makeSurveyData(rng, cats, 8);
      const target = U.pick(rng, recs);
      const svg = renderSurveyTable('좋아하는 색깔 조사', recs);
      const mc = U.makeMC(rng, target.val, cats.filter(c => c !== target.val));
      return {
        stem: `조사한 자료를 보고 ${U.josa(target.name, '이/가')} 좋아하는 색깔을 고르세요.`,
        ...mc,
        solution: `자료에서 ${U.josa(target.name, '이/가')} 좋아하는 색깔은 ${target.val}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { name: target.name, ans: target.val }
      };
    }),

    // [30/33] 2-2_수학_5단원_기본4_Q02 (diff 2) - 변형: 이름 모두 쓰기 -> 학생 수 단답
    makeGen('2-2_수학_5단원_기본4_Q02', 2, (rng) => {
      const cats = ['빨간색', '노란색', '파란색', '초록색'];
      const recs = makeSurveyData(rng, cats, 10);
      const target = U.pick(rng, cats);
      const matched = recs.filter(r => r.val === target).map(r => r.name);
      const svg = renderSurveyTable('좋아하는 색깔 조사', recs);
      return {
        stem: `조사한 자료를 보고 ${U.josa(target, '을/를')} 좋아하는 학생은 모두 몇 명인가요? (숫자만 쓰세요)`,
        ...U.makeShort(matched.length),
        solution: `${U.josa(target, '을/를')} 좋아하는 학생은 ${matched.join(', ')}로 모두 ${matched.length}명입니다.`,
        svg,
        params: { target, matched }
      };
    }),

    // [31/33] 2-2_수학_5단원_기본4_Q05 (diff 4)
    makeGen('2-2_수학_5단원_기본4_Q05', 4, (rng) => {
      const cats = ['피자', '치킨', '햄버거', '떡볶이'];
      const counts = cats.map(() => U.randInt(rng, 2, 7));
      const idx = U.randInt(rng, 0, 3);
      const ans = counts[idx];
      const svg = U.renderDotGraphSVG('좋아하는 간식별 학생 수', cats, counts, '학생 수(명)', 7);
      const mc = U.makeMC(rng, `${ans}명`, U.numDistractors(rng, ans, [-2, -1, 1, 2, 3], 1, 10, x => `${x}명`));
      return {
        stem: `그래프를 보고 ${U.josa(cats[idx], '을/를')} 좋아하는 학생은 몇 명인지 고르세요.`,
        ...mc,
        solution: `${cats[idx]} 칸의 ○는 ${ans}개이므로 ${ans}명입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { target: cats[idx], ans }
      };
    }),

    // [32/33] 2-2_수학_5단원_기본4_Q08 (diff 9) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_5단원_기본4_Q08', 9, (rng) => {
      const each = U.randInt(rng, 5, 9);
      const doc = U.randInt(rng, 3, 7);
      const tea = U.randInt(rng, 3, 7);
      const total = each * 2 + doc + tea;
      const svg = U.renderSimpleTableSVG('장래 희망별 학생 수', ['장래 희망', '경찰관', '야구 선수', '의사', '선생님', '합계'], [
        ['학생 수(명)', '□', '□', String(doc), String(tea), String(total)]
      ], { firstColW: 84, colW: 56 });
      return {
        stem: `경찰관이 되고 싶은 학생 수와 야구 선수가 되고 싶은 학생 수가 같습니다. 표를 보고 장래 희망이 경찰관인 학생은 몇 명인지 구하세요. (숫자만 쓰세요)`,
        ...U.makeShort(each),
        solution: `경찰관과 야구 선수의 합은 ${total} - (${doc} + ${tea}) = ${each * 2}(명)이고 두 수가 같으므로 경찰관은 ${each}명입니다.`,
        svg,
        params: { each, doc, tea, total }
      };
    }),

    // [33/33] 2-2_수학_5단원_기본4_Q10 (diff 5)
    makeGen('2-2_수학_5단원_기본4_Q10', 5, (rng) => {
      const a = U.randInt(rng, 6, 10);
      const b = U.randInt(rng, 1, a - 2);
      const diff = a - b;
      const counts = [U.randInt(rng, 3, 8), a, U.randInt(rng, 3, 8), b];
      const svg = U.renderSimpleTableSVG('장래 희망별 학생 수', ['장래 희망', '경찰관', '야구 선수', '의사', '선생님'], [
        ['학생 수(명)', ...counts.map(String)]
      ], { firstColW: 84, colW: 62 });
      const mc = U.makeMC(rng, String(diff), U.numDistractors(rng, diff, [-2, -1, 1, 2, 3], 1, 10, String));
      return {
        stem: `표를 보고 장래 희망이 야구 선수인 학생 수와 선생님인 학생 수의 차는 얼마인지 고르세요.`,
        ...mc,
        solution: `야구 선수는 ${a}명, 선생님은 ${b}명이므로 차는 ${a} - ${b} = ${diff}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { a, b, diff }
      };
    })
  ];

  root.MATH22_UNIT5 = GENERATORS;
  if (typeof module === 'object' && module && module.exports) module.exports = GENERATORS;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));


/* === gen_unit6.js === */
/* 초2 2학기 6단원 (규칙 찾기) 동적 문항 생성기 - 39문항 */
(function (root) {
  'use strict';

  const U = (typeof module === 'object' && module.exports) ? require('./shared_utils.js') : root.MATH22_UTILS;
  const PT = (typeof module === 'object' && module.exports) ? require('./pt_runtime_2-2.js') : root.PT_RUNTIME_2_2;
  const UNIT = '6단원';

  function makeGen(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed) {
        const rng = U.createRng(seed, sourceId);
        const res = fn(rng);
        return {
          stem: res.stem,
          choices: res.choices || null,
          answer: res.answer,
          answerType: res.answerType,
          solution: res.solution,
          svg: res.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: res.params || {}
        };
      }
    };
  }

  function renderAddTable(step, size) {
    const headers = ['+'];
    for (let i = 1; i <= size; i++) headers.push(String(i * step));
    const rows = [];
    for (let r = 1; r <= size; r++) {
      const row = [String(r * step)];
      for (let c = 1; c <= size; c++) row.push(String((r + c) * step));
      rows.push(row);
    }
    return U.renderSimpleTableSVG('덧셈표', headers, rows, { firstColW: 44, colW: 44, rowH: 26 });
  }

  function renderMulTable(vals, hideSet) {
    const headers = ['×', ...vals.map(String)];
    const rows = vals.map(r => [
      String(r),
      ...vals.map(c => {
        const key = `${r},${c}`;
        if (hideSet && hideSet[key]) return hideSet[key];
        return String(r * c);
      })
    ]);
    return U.renderSimpleTableSVG('곱셈표', headers, rows, { firstColW: 44, colW: 44, rowH: 26 });
  }

  const GENERATORS = [
    // [1/39] 2-2_수학_6단원_기본1_Q01 (diff 1)
    makeGen('2-2_수학_6단원_기본1_Q01', 1, (rng) => {
      const step = U.pick(rng, [1, 2, 3, 4]);
      const svg = renderAddTable(step, 5);
      return {
        stem: `덧셈표에서 같은 줄을 따라 오른쪽으로 갈수록 몇씩 커지나요? (숫자만 쓰세요)`,
        ...U.makeShort(step),
        solution: `덧셈표의 각 줄에서 오른쪽으로 한 칸 갈 때마다 ${step}씩 커집니다.`,
        svg,
        params: { step }
      };
    }),

    // [2/39] 2-2_수학_6단원_기본1_Q02 (diff 1)
    makeGen('2-2_수학_6단원_기본1_Q02', 1, (rng) => {
      const step = U.pick(rng, [1, 2, 3, 4]);
      const svg = renderAddTable(step, 5);
      return {
        stem: `덧셈표에서 같은 줄을 따라 위쪽으로 갈수록 몇씩 작아지나요? (숫자만 쓰세요)`,
        ...U.makeShort(step),
        solution: `아래쪽으로 갈수록 ${step}씩 커지므로 위쪽으로 갈수록 ${step}씩 작아집니다.`,
        svg,
        params: { step }
      };
    }),

    // [3/39] 2-2_수학_6단원_기본1_Q05 (diff 2)
    makeGen('2-2_수학_6단원_기본1_Q05', 2, (rng) => {
      const swap = U.pick(rng, [true, false]);
      const sym = '× | 1, 3, 5, 7 (가로와 세로가 같은 곱셈표)';
      const asym = '× | 가로: 1, 2, 3, 4 / 세로: 2, 4, 6, 8 (가로와 세로가 다른 곱셈표)';
      const ans = swap ? '㉠' : '㉡';
      return {
        stem: `다음 규칙에 알맞은 곱셈표를 찾아 기호를 쓰세요.\n[규칙: → 방향에 있는 수들은 반드시 ↓ 방향에도 똑같이 있습니다.]\n㉠ ${swap ? sym : asym}\n㉡ ${swap ? asym : sym}`,
        ...U.makeShort(ans),
        solution: `가로와 세로에 같은 수가 차례로 놓인 곱셈표(${ans})에서 → 방향과 ↓ 방향의 수가 대칭으로 똑같이 나타납니다.`,
        params: { swap, ans }
      };
    }),

    // [4/39] 2-2_수학_6단원_기본1_Q06 (diff 1) - 변형: ○표 -> 단답(같습니다/다릅니다)
    makeGen('2-2_수학_6단원_기본1_Q06', 1, (rng) => {
      const vals = U.pick(rng, [[1, 3, 5, 7], [2, 4, 6, 8], [1, 2, 3, 4]]);
      const svg = renderMulTable(vals);
      return {
        stem: `곱셈표를 대각선(↘)을 따라 접었을 때 겹쳐지는 두 수는 서로 어떠한가요? (같습니다 또는 다릅니다)`,
        ...U.makeShort('같습니다'),
        solution: `곱셈은 두 수의 순서를 바꾸어도 곱이 같으므로 대각선(↘)을 따라 접었을 때 만나는 두 수는 서로 같습니다.`,
        svg,
        params: { vals }
      };
    }),

    // [5/39] 2-2_수학_6단원_기본1_Q07 (diff 4)
    makeGen('2-2_수학_6단원_기본1_Q07', 4, (rng) => {
      const vals = [1, 3, 5, 7];
      const pair = U.pick(rng, [[3, 5], [3, 7], [5, 7]]);
      const ans = pair[0] * pair[1];
      const hide = {};
      hide[`${pair[0]},${pair[1]}`] = '□';
      hide[`${pair[1]},${pair[0]}`] = '□';
      const svg = renderMulTable(vals, hide);
      return {
        stem: `곱셈표에서 두 빈칸(□)에 똑같이 들어갈 수는 얼마인가요?`,
        ...U.makeShort(ans),
        solution: `${pair[0]} × ${pair[1]} = ${pair[1]} × ${pair[0]} = ${ans}이므로 두 빈칸에 똑같이 들어갈 수는 ${ans}입니다.`,
        svg,
        params: { pair, ans }
      };
    }),

    // [6/39] 2-2_수학_6단원_기본1_Q08 (diff 5, IMG_0297) - 변형: 4빈칸 -> 1핵심 빈칸 단답
    makeGen('2-2_수학_6단원_기본1_Q08', 5, (rng) => {
      const dan = U.pick(rng, [3, 4, 6, 7, 8]);
      const blankIdx = U.pick(rng, [2, 3, 6, 7]); // 0-based in 1..9
      const values = [];
      for (let i = 1; i <= 9; i++) {
        values.push(i - 1 === blankIdx ? '?' : String(dan * i));
      }
      const fills = ['#fdba74', '#d6c29f', '#ffffff', '#ffffff', '#fde047', '#0ea5e9', '#ffffff', '#ffffff', '#a8a29e'];
      const ans = dan * (blankIdx + 1);
      const svg = PT.renderTemplate('IMG_0297', { values, fills });
      return {
        stem: `곱셈 규칙을 찾아 ? 자리에 알맞은 수를 써넣으세요.`,
        ...U.makeShort(ans),
        solution: `${dan}씩 커지는 ${dan}단 곱셈구구 규칙이므로 ${dan} × ${blankIdx + 1} = ${ans}입니다.`,
        svg,
        params: { dan, blankIdx, ans }
      };
    }),

    // [7/39] 2-2_수학_6단원_기본1_Q09 (diff 8, IMG_0298) - 변형: 4빈칸 -> 핵심 1개 단답
    makeGen('2-2_수학_6단원_기본1_Q09', 8, (rng) => {
      const r = U.randInt(rng, 6, 9);
      const c = U.randInt(rng, 6, 9);
      const ans = r * c;
      const svg = PT.renderTemplate('IMG_0298', { op: '×', size: 7, zoomSize: 5 });
      return {
        stem: `곱셈표의 규칙을 이용할 때, ${r}단 가로줄과 ${c}의 세로줄이 만나는 칸에 들어갈 수는 얼마인가요?`,
        ...U.makeShort(ans),
        solution: `곱셈표에서 ${r}단과 ${c}가 만나는 칸의 수는 ${r} × ${c} = ${ans}입니다.`,
        svg,
        params: { r, c, ans }
      };
    }),

    // [8/39] 2-2_수학_6단원_기본1_Q10 (diff 1, IMG_0299)
    makeGen('2-2_수학_6단원_기본1_Q10', 1, (rng) => {
      const swap = U.pick(rng, [true, false]);
      const svg = PT.renderTemplate('IMG_0299', {
        kindA: swap ? 'star' : 'heart', colorA: swap ? '#facc15' : '#fb7185',
        kindB: swap ? 'heart' : 'star', colorB: swap ? '#fb7185' : '#facc15',
        repeats: U.pick(rng, [3, 4])
      });
      const okText = swap ? '★, ♥이 반복되는 규칙입니다.' : '♥, ★이 반복되는 규칙입니다.';
      const badText = swap ? '★, ♥, ★이 반복되는 규칙입니다.' : '♥, ★, ♥이 반복되는 규칙입니다.';
      const optFirst = U.pick(rng, [true, false]);
      const ans = optFirst ? '㉠' : '㉡';
      return {
        stem: `그림의 무늬에 알맞은 규칙을 찾아 기호를 쓰세요.\n㉠ ${optFirst ? okText : badText}\n㉡ ${optFirst ? badText : okText}`,
        ...U.makeShort(ans),
        solution: `두 모양이 번갈아 반복되므로 알맞은 규칙은 ${ans}입니다.`,
        svg,
        params: { swap, optFirst, ans }
      };
    }),

    // [9/39] 2-2_수학_6단원_기본1_Q14 (diff 3) - 변형: 3빈칸 -> 1핵심 빈칸 단답
    makeGen('2-2_수학_6단원_기본1_Q14', 3, (rng) => {
      const unitPat = U.pick(rng, [['가', '나', '다'], ['가', '다', '나'], ['나', '가', '다']]);
      const seq = [...unitPat, ...unitPat, ...unitPat];
      const askPos = U.randInt(rng, 4, 8); // 0-based
      const ans = seq[askPos];
      const shown = seq.map((v, i) => i === askPos ? '□' : v);
      return {
        stem: `규칙을 찾아 □ 안에 알맞은 글자를 써넣으세요.\n${shown.join(' - ')}`,
        ...U.makeShort(ans),
        solution: `'${unitPat.join(', ')}'가 반복되는 규칙이므로 □ 안에 알맞은 글자는 '${ans}'입니다.`,
        params: { unitPat, askPos, ans }
      };
    }),

    // [10/39] 2-2_수학_6단원_기본1_Q17 (diff 2, IMG_0300)
    makeGen('2-2_수학_6단원_기본1_Q17', 2, (rng) => {
      const b = U.randInt(rng, 2, 4);
      const heights = [1, b, 1, b, 1];
      const svg = PT.renderTemplate('IMG_0300', { heights });
      return {
        stem: `그림을 보고 □ 안에 알맞은 수를 써넣으세요.\n쌓기나무 1개, □개가 반복되는 규칙입니다.`,
        ...U.makeShort(b),
        solution: `쌓기나무가 1개, ${b}개씩 번갈아 반복되므로 □ 안에 알맞은 수는 ${b}입니다.`,
        svg,
        params: { heights, b }
      };
    }),

    // [11/39] 2-2_수학_6단원_기본1_Q18 (diff 6, IMG_0301)
    makeGen('2-2_수학_6단원_기본1_Q18', 6, (rng) => {
      const layers = U.pick(rng, [4, 5, 6]);
      const ans = (layers * (layers + 1)) / 2;
      const svg = PT.renderTemplate('IMG_0301', { heights: [4, 3, 2, 1] });
      const mc = U.makeMC(rng, `${ans}개`, U.numDistractors(rng, ans, [-2, -1, 1, 2, 3], 6, 30, x => `${x}개`));
      return {
        stem: `그림의 규칙에 따라 상자를 계단 모양으로 쌓을 때, 상자를 ${layers}층으로 쌓으려면 모두 몇 개가 필요할까요?`,
        ...mc,
        solution: `1층부터 ${layers}층까지 1 + 2 + ... + ${layers} = ${ans}(개)가 필요합니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { layers, ans }
      };
    }),

    // [12/39] 2-2_수학_6단원_기본1_Q19 (diff 5, IMG_0302)
    makeGen('2-2_수학_6단원_기본1_Q19', 5, (rng) => {
      const startH = U.randInt(rng, 1, 6);
      const times = [
        `${startH}:00`,
        `${startH}:30`,
        `${startH + 1}:00`,
        `${startH + 1}:30`
      ];
      const ans = `${startH + 2}시`;
      const svg = PT.renderTemplate('IMG_0302', { times });
      return {
        stem: `규칙을 찾아 다음에 올 시각을 써 보세요. (예: 5시)`,
        ...U.makeShort(ans),
        solution: `30분씩 늘어나는 규칙이므로 ${startH + 1}시 30분 다음 시각은 ${ans}입니다.`,
        svg,
        params: { startH, times, ans }
      };
    }),

    // [13/39] 2-2_수학_6단원_기본1_Q20 (diff 9, IMG_0303 - Strategy C!) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_6단원_기본1_Q20', 9, (rng) => {
      const name = U.pick(rng, U.NAMES);
      const rows = ['가열', '나열', '다열', '라열'];
      const rowIdx = U.pick(rng, [2, 3]); // 다열(2), 라열(3)
      const colPos = U.randInt(rng, 3, 9);
      const ans = rowIdx * 10 + colPos;
      const svg = PT.renderTemplate('IMG_0303', { rows, cols: 10, shownRow1: 5, shownRow2: 2 });
      const ordKo = ['', '첫', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'][colPos];
      return {
        stem: `어느 공연장의 자리를 나타낸 그림입니다. 각 열에는 10개의 자리가 차례대로 번호가 붙어 있습니다. ${name}의 자리가 ${rows[rowIdx]} ${ordKo} 번째일 때, ${U.josa(name, '이/가')} 앉을 의자는 몇 번인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `가열은 1~10번, 나열은 11~20번, 다열은 21~30번, 라열은 31~40번입니다. ${rows[rowIdx]} ${ordKo} 번째 자리는 ${ans}번입니다.`,
        svg,
        params: { name, row: rows[rowIdx], colPos, ans }
      };
    }),

    // [14/39] 2-2_수학_6단원_기본2_Q01 (diff 2)
    makeGen('2-2_수학_6단원_기본2_Q01', 2, (rng) => {
      const step = U.pick(rng, [1, 2, 3, 4, 5]);
      const svg = renderAddTable(step, 4);
      const mc = U.makeMC(rng, String(step), ['1', '2', '3', '4', '5'].filter(x => x !== String(step)));
      return {
        stem: `덧셈표에서 같은 줄을 따라 오른쪽으로 갈수록 몇씩 커지는 규칙이 있나요?`,
        ...mc,
        solution: `오른쪽으로 한 칸 갈 때마다 ${step}씩 커집니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { step }
      };
    }),

    // [15/39] 2-2_수학_6단원_기본2_Q02 (diff 5, IMG_0304 - Strategy A!)
    makeGen('2-2_수학_6단원_기본2_Q02', 5, (rng) => {
      const [n1, n2] = U.pickN(rng, U.NAMES, 2);
      const step = U.pick(rng, [1, 2]);
      const diagStep = step * 2;
      const firstOk = U.pick(rng, [true, false]);
      const okLines = [`↘ 방향으로 ${diagStep}씩 커`, '지는 규칙이 있어.'];
      const badLines = [`같은 줄에서 아래쪽으`, `로 갈수록 ${step + 2}씩 커져`];
      const people = [
        { name: n1, lines: firstOk ? okLines : badLines, shirt: '#fb923c' },
        { name: n2, lines: firstOk ? badLines : okLines, shirt: '#4ade80' }
      ];
      const ans = firstOk ? n1 : n2;
      const svg = PT.renderTemplate('IMG_0304', { people });
      return {
        stem: `가로와 세로가 ${step}씩 커지는 덧셈표에서 규칙을 바르게 말한 사람은 누구인가요?`,
        ...U.makeShort(ans),
        solution: `가로·세로가 각각 ${step}씩 커지는 덧셈표에서는 ↘ 방향으로 ${step} + ${step} = ${diagStep}씩 커집니다. 따라서 바르게 말한 사람은 ${ans}입니다.`,
        svg,
        params: { n1, n2, step, diagStep, ans }
      };
    }),

    // [16/39] 2-2_수학_6단원_기본2_Q03 (diff 4) - 변형: ㉠,㉡ 동시 -> ㉠+㉡ 또는 객관식
    makeGen('2-2_수학_6단원_기본2_Q03', 4, (rng) => {
      const a = U.randInt(rng, 5, 9), b = U.randInt(rng, 4, 8);
      const c = U.randInt(rng, 6, 9), d = U.randInt(rng, 3, 7);
      const v1 = a + b, v2 = c + d;
      const ans = `㉠ ${v1}, ㉡ ${v2}`;
      const mc = U.makeMC(rng, ans, [
        `㉠ ${v1 + 1}, ㉡ ${v2}`,
        `㉠ ${v1}, ㉡ ${v2 - 1}`,
        `㉠ ${v1 - 1}, ㉡ ${v2 + 1}`,
        `㉠ ${v2}, ㉡ ${v1}`,
        `㉠ ${v1 - 1}, ㉡ ${v2}`,
        `㉠ ${v1}, ㉡ ${v2 + 1}`
      ]);
      const svg = U.renderSimpleTableSVG('덧셈표의 일부분', ['+', String(b), String(d)], [
        [String(a), '㉠', String(a + d)],
        [String(c), String(c + b), '㉡']
      ], { firstColW: 52, colW: 56 });
      return {
        stem: `덧셈표에서 ㉠과 ㉡에 알맞은 수를 바르게 짝지은 것을 고르세요.`,
        ...mc,
        solution: `㉠ = ${a} + ${b} = ${v1}, ㉡ = ${c} + ${d} = ${v2}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { a, b, c, d, v1, v2 }
      };
    }),

    // [17/39] 2-2_수학_6단원_기본2_Q05 (diff 3) - 변형: 장문 서술 -> 단답(몇씩 커지는지)
    makeGen('2-2_수학_6단원_기본2_Q05', 3, (rng) => {
      const dan = U.randInt(rng, 3, 9);
      const seq = [1, 2, 3, 4, 5].map(k => dan * k);
      const cellW = 56, rowH = 36, x0 = 18, y0 = 14;
      let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 354 98" width="354" height="98"><rect width="354" height="98" fill="#fff"/>`;
      const cells = [['단', '×1', '×2', '×3', '×4', '×5'], [`${dan}단`, ...seq]];
      cells.forEach((row, r) => row.forEach((value, c) => {
        const x = x0 + c * cellW, y = y0 + r * rowH;
        const fill = r === 0 ? '#e8eef5' : (c === 0 ? '#f3f4f6' : '#fff2b2');
        svg += `<rect x="${x}" y="${y}" width="${cellW}" height="${rowH}" fill="${fill}" stroke="#64748b" stroke-width="1.2"/>`;
        svg += `<text x="${x + cellW / 2}" y="${y + 23}" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#172033">${value}</text>`;
      }));
      svg += '</svg>';
      return {
        stem: `곱셈표에서 색칠한 수들은 차례대로 몇씩 커지는 규칙이 있나요? (숫자만 쓰세요)`,
        ...U.makeShort(dan),
        solution: `${dan}단 곱셈구구의 수들이므로 ${dan}씩 커지는 규칙이 있습니다.`,
        svg,
        params: { dan, seq }
      };
    }),

    // [18/39] 2-2_수학_6단원_기본2_Q08 (diff 2) - 변형: ○표 -> 객관식
    makeGen('2-2_수학_6단원_기본2_Q08', 2, (rng) => {
      const cfg = U.pick(rng, [
        { seq: '◎ - ▣ - ◎ - ▣ - ◎ - ▣', ans: '◎, ▣가 반복되는 규칙' },
        { seq: '▲ - ● - ▲ - ● - ▲ - ●', ans: '▲, ●가 반복되는 규칙' },
        { seq: '★ - ◆ - ★ - ◆ - ★ - ◆', ans: '★, ◆가 반복되는 규칙' }
      ]);
      const mc = U.makeMC(rng, cfg.ans, [
        '같은 모양이 3번씩 반복되는 규칙',
        '모양이 1개씩 늘어나는 규칙',
        '모양이 2개씩 줄어드는 규칙',
        '규칙이 없이 놓여 있는 배열'
      ]);
      return {
        stem: `다음 무늬에서 찾을 수 있는 규칙을 고르세요.\n${cfg.seq}`,
        ...mc,
        solution: `두 모양이 번갈아 나오므로 '${cfg.ans}'입니다. 따라서 정답은 ${mc.answer}입니다.`,
        params: cfg
      };
    }),

    // [19/39] 2-2_수학_6단원_기본2_Q09 (diff 3) - 변형: 3빈칸 -> 1핵심 빈칸 객관식
    makeGen('2-2_수학_6단원_기본2_Q09', 3, (rng) => {
      const pair = U.pick(rng, [['◎', '▣'], ['★', '●'], ['▲', '◆']]);
      const askIdx = U.pick(rng, [4, 5, 6]);
      const arr = [pair[0], pair[1], pair[0], pair[1], pair[0], pair[1], pair[0]];
      const ans = arr[askIdx];
      const shown = arr.map((v, i) => i === askIdx ? '□' : v);
      return {
        stem: `규칙을 찾아 □ 안에 알맞은 모양을 고르세요. (${pair[0]} 또는 ${pair[1]})\n${shown.join(' - ')}`,
        ...U.makeShort(ans),
        solution: `${pair[0]}, ${pair[1]}가 번갈아 반복되므로 □ 안에 알맞은 모양은 ${ans}입니다.`,
        params: { pair, askIdx, ans }
      };
    }),

    // [20/39] 2-2_수학_6단원_기본2_Q12 (diff 3)
    makeGen('2-2_수학_6단원_기본2_Q12', 3, (rng) => {
      const swap = U.pick(rng, [true, false]);
      const ok = 'ㄱ, ㄴ, ㄷ이 반복되고 흰색과 검은색이 반복되는 규칙입니다.';
      const bad = 'ㄱ, ㄴ, ㄷ이 반복되고 흰색, 흰색, 검은색이 반복되는 규칙입니다.';
      const ans = swap ? '㉠' : '㉡';
      return {
        stem: `카드를 [ㄱ(흰), ㄴ(검), ㄷ(흰), ㄱ(검), ㄴ(흰), ㄷ(검)] 순서로 놓았습니다. 알맞은 규칙의 기호를 쓰세요.\n㉠ ${swap ? ok : bad}\n㉡ ${swap ? bad : ok}`,
        ...U.makeShort(ans),
        solution: `글자는 ㄱ, ㄴ, ㄷ(3개 주기), 색깔은 흰색, 검은색(2개 주기)이 반복되므로 알맞은 규칙은 ${ans}입니다.`,
        params: { swap, ans }
      };
    }),

    // [21/39] 2-2_수학_6단원_기본2_Q13 (diff 4) - 변형: 3빈칸 -> 1핵심 빈칸 단답
    makeGen('2-2_수학_6단원_기본2_Q13', 4, (rng) => {
      const pat = U.pick(rng, [['ㄱ', 'ㄴ', 'ㄷ'], ['ㄱ', 'ㄷ', 'ㄴ'], ['ㄴ', 'ㄷ', 'ㄱ']]);
      const seq = [...pat, ...pat, ...pat];
      const pos = U.randInt(rng, 4, 8);
      const ans = seq[pos];
      const shown = seq.map((v, i) => i === pos ? '□' : v);
      return {
        stem: `규칙에 맞게 □ 안에 알맞은 자음을 써넣으세요.\n${shown.join(' - ')}`,
        ...U.makeShort(ans),
        solution: `${pat.join(', ')}이 반복되므로 □ 안에 알맞은 자음은 ${ans}입니다.`,
        params: { pat, pos, ans }
      };
    }),

    // [22/39] 2-2_수학_6단원_기본2_Q16 (diff 2) - 변형: ○표 -> 단답(위쪽/오른쪽)
    makeGen('2-2_수학_6단원_기본2_Q16', 2, (rng) => {
      const isRight = U.pick(rng, [true, false]);
      const ans = isRight ? '오른쪽' : '위쪽';
      const desc = isRight ? '가로로 1칸씩 길어지는 모양' : '세로로 1층씩 높아지는 모양';
      return {
        stem: `쌓기나무가 ${desc}으로 쌓여 있습니다. 쌓기나무가 어느 쪽으로 1개씩 늘어나는 규칙인가요? (위쪽 또는 오른쪽)`,
        ...U.makeShort(ans),
        solution: `${desc}이므로 ${ans}에 1개씩 늘어나는 규칙입니다.`,
        params: { isRight, ans }
      };
    }),

    // [23/39] 2-2_수학_6단원_기본2_Q17 (diff 5, IMG_0305)
    makeGen('2-2_수학_6단원_기본2_Q17', 5, (rng) => {
      const swap = U.pick(rng, [true, false]);
      const left = swap ? [3, 1, 1, 1] : [4, 1, 1];
      const right = swap ? [4, 1, 1] : [3, 1, 1, 1];
      const ans = swap ? '㉠' : '㉡';
      const svg = PT.renderTemplate('IMG_0305', { left, right });
      return {
        stem: `쌓기나무가 첫째 기둥은 3개 그대로이고 오른쪽 바닥에 1개씩 늘어나는 규칙으로 [3], [3,1], [3,1,1]을 쌓았습니다. 다음에 올 쌓기나무를 그림에서 찾아 기호를 쓰세요.`,
        ...U.makeShort(ans),
        solution: `오른쪽에 1개씩 늘어나므로 다음 모양은 [3, 1, 1, 1]인 ${ans}입니다.`,
        svg,
        params: { swap, ans }
      };
    }),

    // [24/39] 2-2_수학_6단원_기본2_Q18 (diff 6, IMG_0306)
    makeGen('2-2_수학_6단원_기본2_Q18', 6, (rng) => {
      const targetFloor = U.pick(rng, [4, 5, 6]);
      const ans = (targetFloor * (targetFloor + 1)) / 2;
      const svg = PT.renderTemplate('IMG_0306', { floors: [1, 2, 3] });
      const mc = U.makeMC(rng, `${ans}개`, U.numDistractors(rng, ans, [-2, -1, 1, 2, 3], 6, 30, x => `${x}개`));
      return {
        stem: `그림의 규칙에 따라 쌓기나무를 쌓았습니다. 쌓기나무를 ${targetFloor}층으로 쌓으려면 필요한 쌓기나무는 모두 몇 개인가요?`,
        ...mc,
        solution: `1 + 2 + ... + ${targetFloor} = ${ans}(개)가 필요합니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { targetFloor, ans }
      };
    }),

    // [25/39] 2-2_수학_6단원_기본3_Q02 (diff 3, IMG_0298)
    makeGen('2-2_수학_6단원_기본3_Q02', 3, (rng) => {
      const step = U.pick(rng, [2, 3, 4, 5]);
      const svg = PT.renderTemplate('IMG_0298', { op: '×', size: 7, zoomSize: 5, highlight: [[step, 1], [step, 2], [step, 3], [step, 4]] });
      const seq = [1, 2, 3, 4].map(k => k * step);
      const mc = U.makeMC(rng, String(step), ['1', '2', '3', '4', '5'].filter(x => x !== String(step)));
      return {
        stem: `곱셈표에서 색칠한 수(${seq.join(', ')})는 몇씩 커지는 규칙이 있나요?`,
        ...mc,
        solution: `${seq[0]}, ${seq[1]}, ${seq[2]}, ${seq[3]}은 ${step}씩 커집니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { step, seq }
      };
    }),

    // [26/39] 2-2_수학_6단원_기본3_Q03 (diff 4)
    makeGen('2-2_수학_6단원_기본3_Q03', 4, (rng) => {
      const dan = U.randInt(rng, 3, 9);
      const vals = [4, 5, 6, 7];
      const svg = U.renderSimpleTableSVG(`${dan}단 곱셈표`, ['×', ...vals.map(String)], [[String(dan), ...vals.map(v => String(dan * v))]]);
      return {
        stem: `곱셈표에서 가로줄의 수는 왼쪽으로 갈수록 몇씩 작아지고 있나요? (숫자만 쓰세요)`,
        ...U.makeShort(dan),
        solution: `${dan}단 가로줄은 오른쪽으로 갈수록 ${dan}씩 커지므로 왼쪽으로 갈수록 ${dan}씩 작아집니다.`,
        svg,
        params: { dan }
      };
    }),

    // [27/39] 2-2_수학_6단원_기본3_Q04 (diff 4)
    makeGen('2-2_수학_6단원_기본3_Q04', 4, (rng) => {
      const col = U.randInt(rng, 2, 8);
      const rows = [3, 4, 5, 6].map(r => [String(r), String(r * col)]);
      const svg = U.renderSimpleTableSVG('곱셈표의 세로줄', ['×', String(col)], rows, { firstColW: 54, colW: 64 });
      return {
        stem: `곱셈표의 세로줄에 있는 수들은 아래쪽으로 갈수록 몇씩 커지고 있나요? (숫자만 쓰세요)`,
        ...U.makeShort(col),
        solution: `${col}의 세로줄은 아래쪽으로 갈수록 ${col}씩 커집니다.`,
        svg,
        params: { col }
      };
    }),

    // [28/39] 2-2_수학_6단원_기본3_Q05 (diff 5) - 변형: ㉠,㉡ 동시 -> 객관식
    makeGen('2-2_수학_6단원_기본3_Q05', 5, (rng) => {
      const [r1, r2] = U.shuffle(rng, [3, 4, 5, 6, 7, 8]).slice(0, 2).sort((a, b) => a - b);
      const [c1, c2] = U.shuffle(rng, [5, 6, 7, 8, 9]).slice(0, 2).sort((a, b) => a - b);
      const v1 = r1 * c1, v2 = r2 * c2;
      const ans = `㉠ ${v1}, ㉡ ${v2}`;
      const mc = U.makeMC(rng, ans, [
        `㉠ ${v1 + r1}, ㉡ ${v2}`,
        `㉠ ${v1}, ㉡ ${v2 - r2}`,
        `㉠ ${v1 - r1}, ㉡ ${v2 + r2}`,
        `㉠ ${v1 + 2}, ㉡ ${v2 - 2}`
      ]);
      const svg = U.renderSimpleTableSVG('곱셈표의 일부분', ['×', String(c1), String(c2)], [
        [String(r1), '㉠', String(r1 * c2)],
        [String(r2), String(r2 * c1), '㉡']
      ], { firstColW: 52, colW: 56 });
      return {
        stem: `곱셈표에서 ㉠과 ㉡에 알맞은 수를 바르게 짝지은 것을 고르세요.`,
        ...mc,
        solution: `㉠ = ${r1} × ${c1} = ${v1}, ㉡ = ${r2} × ${c2} = ${v2}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { r1, c1, r2, c2, v1, v2 }
      };
    }),

    // [29/39] 2-2_수학_6단원_기본3_Q06 (diff 7) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_6단원_기본3_Q06', 7, (rng) => {
      const shapes = U.shuffle(rng, ['◆', '★', '●']);
      const targetPos = U.randInt(rng, 7, 11); // 1-based
      const ans = shapes[(targetPos - 1) % 3];
      const shown = [];
      for (let i = 0; i < 6; i++) shown.push(shapes[i % 3]);
      return {
        stem: `다음 규칙에 따라 모양을 계속 늘어놓을 때, ${targetPos}번째(㉠)에 올 모양은 무엇인가요?\n${shown.join(' - ')} - ...`,
        ...U.makeShort(ans),
        solution: `${shapes.join(', ')}의 3개 모양이 반복되므로 ${targetPos}번째에 올 모양은 ${ans}입니다.`,
        params: { shapes, targetPos, ans }
      };
    }),

    // [30/39] 2-2_수학_6단원_기본3_Q08 (diff 7, IMG_0307)
    makeGen('2-2_수학_6단원_기본3_Q08', 7, (rng) => {
      const stepIdx = U.pick(rng, [4, 5]); // 4th shape has 2+5+2=9 -> wait: step1=[2,1,2](5), step2=[2,1,1,1,2](7), step3=[2,1,1,1,1,1,2](9), step4=11, step5=13!
      const ans = 5 + (stepIdx - 1) * 2;
      const svg = PT.renderTemplate('IMG_0307', { steps: [[2, 1, 2], [2, 1, 1, 1, 2], [2, 1, 1, 1, 1, 1, 2]] });
      const mc = U.makeMC(rng, `${ans}개`, U.numDistractors(rng, ans, [-2, -1, 1, 2, 3], 7, 20, x => `${x}개`));
      return {
        stem: `그림의 규칙에 따라 쌓기나무를 차례대로 쌓았습니다(첫째 5개, 둘째 7개, 셋째 9개). ${stepIdx === 4 ? '넷째' : '다섯째'} 모양에 쌓을 쌓기나무는 모두 몇 개인가요?`,
        ...mc,
        solution: `가운데 1층 쌓기나무가 2개씩 늘어나므로 5, 7, 9, 11, 13 순서입니다. 따라서 ${stepIdx === 4 ? '넷째' : '다섯째'} 모양은 ${ans}개이며 정답은 ${mc.answer}입니다.`,
        svg,
        params: { stepIdx, ans }
      };
    }),

    // [31/39] 2-2_수학_6단원_기본3_Q10 (diff 7) - 변형: 7자 단답 -> 객관식
    makeGen('2-2_수학_6단원_기본3_Q10', 7, (rng) => {
      const stepMin = U.pick(rng, [30, 40, 50]);
      const startTotal = 10 * 60 + U.pick(rng, [15, 25, 35, 45]);
      const fmt24 = (tot) => {
        const h24 = Math.floor(tot / 60);
        const m = tot % 60;
        const ap = h24 < 12 ? '오전' : '오후';
        const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
        return m === 0 ? `${ap} ${h12}시` : `${ap} ${h12}시 ${m}분`;
      };
      const t1 = fmt24(startTotal);
      const t2 = fmt24(startTotal + stepMin);
      const t3 = fmt24(startTotal + stepMin * 2);
      const t5Val = startTotal + stepMin * 4;
      const ans = fmt24(t5Val);
      const svg = U.renderSimpleTableSVG('기차 출발 시각', ['순서', '1회', '2회', '3회'], [['시각', t1, t2, t3]], { firstColW: 54, colW: 96 });
      const mc = U.makeMC(rng, ans, [fmt24(t5Val - stepMin), fmt24(t5Val + stepMin), fmt24(t5Val - 10), fmt24(t5Val + 10)]);
      return {
        stem: `표를 보고 규칙을 찾아 5회 기차가 출발하는 시각을 고르세요.`,
        ...mc,
        solution: `${stepMin}분 간격으로 출발하므로 4회는 ${fmt24(startTotal + stepMin * 3)}, 5회는 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { stepMin, t1, t2, t3, ans }
      };
    }),

    // [32/39] 2-2_수학_6단원_기본4_Q01 (diff 1)
    makeGen('2-2_수학_6단원_기본4_Q01', 1, (rng) => {
      const step = U.pick(rng, [1, 2, 3, 4, 5]);
      const svg = renderAddTable(step, 4);
      const mc = U.makeMC(rng, String(step), ['1', '2', '3', '4', '5'].filter(x => x !== String(step)));
      return {
        stem: `덧셈표에서 오른쪽으로 갈수록 몇씩 커지는 규칙이 있나요?`,
        ...mc,
        solution: `오른쪽으로 갈수록 ${step}씩 커집니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { step }
      };
    }),

    // [33/39] 2-2_수학_6단원_기본4_Q02 (diff 3)
    makeGen('2-2_수학_6단원_기본4_Q02', 3, (rng) => {
      const a = U.randInt(rng, 5, 9), b = U.randInt(rng, 4, 9);
      const ans = a + b;
      const svg = U.renderSimpleTableSVG('덧셈표의 일부분', ['+', String(b - 1), String(b)], [
        [String(a - 1), String(a + b - 2), String(a + b - 1)],
        [String(a), String(a + b - 1), '㉠']
      ], { firstColW: 50, colW: 54 });
      return {
        stem: `덧셈표에서 ㉠에 알맞은 수는 얼마인가요?`,
        ...U.makeShort(ans),
        solution: `㉠ = ${a} + ${b} = ${ans}입니다.`,
        svg,
        params: { a, b, ans }
      };
    }),

    // [34/39] 2-2_수학_6단원_기본4_Q03 (diff 2)
    makeGen('2-2_수학_6단원_기본4_Q03', 2, (rng) => {
      const col = U.randInt(rng, 3, 9);
      const rows = [1, 2, 3, 4].map(r => [String(r), String(r * col)]);
      const svg = U.renderSimpleTableSVG('곱셈표의 세로줄', ['×', String(col)], rows, { firstColW: 54, colW: 64 });
      return {
        stem: `□ 안에 알맞은 수를 써넣으세요.\n곱셈표에서 색칠한 세로줄의 수들은 아래쪽으로 갈수록 □씩 커지는 규칙이 있습니다.`,
        ...U.makeShort(col),
        solution: `${col}의 세로줄은 아래쪽으로 갈수록 ${col}씩 커집니다.`,
        svg,
        params: { col }
      };
    }),

    // [35/39] 2-2_수학_6단원_기본4_Q04 (diff 2)
    makeGen('2-2_수학_6단원_기본4_Q04', 2, (rng) => {
      const dan = U.pick(rng, [5, 6, 7, 8, 9]);
      const cols = [2, 3, 4, 5];
      const svg = U.renderSimpleTableSVG('곱셈표의 가로줄', ['×', ...cols.map(String)], [[String(dan), ...cols.map(c => String(dan * c))]]);
      const mc = U.makeMC(rng, String(dan), ['5', '6', '7', '8', '9'].filter(x => x !== String(dan)));
      return {
        stem: `곱셈표에서 색칠한 가로줄의 수들은 오른쪽으로 갈수록 몇씩 커지는 규칙이 있나요?`,
        ...mc,
        solution: `${dan}단 가로줄이므로 오른쪽으로 갈수록 ${dan}씩 커집니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { dan }
      };
    }),

    // [36/39] 2-2_수학_6단원_기본4_Q07 (diff 8, IMG_0308) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_6단원_기본4_Q07', 8, (rng) => {
      // steps: [1](1), [1,2,1](4), [1,1,3,1,1](7) -> +3 each step! 4th=10, 5th=13, 6th=16
      const nth = U.pick(rng, [4, 5, 6]);
      const ans = 1 + (nth - 1) * 3;
      const svg = PT.renderTemplate('IMG_0308', { steps: [[1], [1, 2, 1], [1, 1, 3, 1, 1]] });
      const ord = nth === 4 ? '넷째' : nth === 5 ? '다섯째' : '여섯째';
      return {
        stem: `그림의 규칙에 따라 쌓기나무를 쌓았습니다(첫째 1개, 둘째 4개, 셋째 7개). ${ord} 모양에 쌓을 쌓기나무는 모두 몇 개인가요? (숫자만 쓰세요)`,
        ...U.makeShort(ans),
        solution: `쌓기나무가 3개씩 늘어나는 규칙(1, 4, 7, 10, 13, 16)이므로 ${ord} 모양은 ${ans}개입니다.`,
        svg,
        params: { nth, ans }
      };
    }),

    // [37/39] 2-2_수학_6단원_기본4_Q08 (diff 5) - 변형: ○/×표 -> 객관식
    makeGen('2-2_수학_6단원_기본4_Q08', 5, (rng) => {
      const start = U.pick(rng, [1, 2, 3]);
      const rows = [
        [start + 16, start + 17, start + 18, start + 19, start + 20, start + 21, start + 22, start + 23].map(String),
        [start + 8, start + 9, start + 10, start + 11, start + 12, start + 13, start + 14, start + 15].map(String),
        [start, start + 1, start + 2, start + 3, start + 4, start + 5, start + 6, start + 7].map(String)
      ];
      const svg = U.renderSimpleTableSVG('수 배열표', ['1열', '2열', '3열', '4열', '5열', '6열', '7열', '8열'], rows, { firstColW: 40, colW: 40, rowH: 26 });
      const ok = '왼쪽으로 갈수록 1씩 작아지고, 위쪽으로 갈수록 8씩 커집니다.';
      const mc = U.makeMC(rng, ok, [
        '왼쪽으로 갈수록 1씩 커지고, 위쪽으로 갈수록 8씩 커집니다.',
        '왼쪽으로 갈수록 1씩 작아지고, 위쪽으로 갈수록 7씩 커집니다.',
        '오른쪽으로 갈수록 2씩 커지고, 아래쪽으로 갈수록 8씩 커집니다.',
        '오른쪽으로 갈수록 1씩 작아지고, 위쪽으로 갈수록 8씩 작아집니다.'
      ]);
      return {
        stem: `수 배열표를 보고 규칙을 바르게 설명한 것을 고르세요.`,
        ...mc,
        solution: `표에서 왼쪽으로 가면 1씩 작아지고, 위쪽으로 올라가면 8씩 커집니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { start }
      };
    }),

    // [38/39] 2-2_수학_6단원_기본4_Q09 (diff 6, IMG_0309 - Strategy A!) - 변형: 서술형 제거 -> 단답
    makeGen('2-2_수학_6단원_기본4_Q09', 6, (rng) => {
      const [n1, n2, n3, n4] = U.pickN(rng, U.NAMES, 4);
      const step = U.pick(rng, [2, 3]);
      const start = step === 3 ? 3 : U.pick(rng, [2, 4]);
      const h1 = start, h2 = start + step, h3 = start + step * 2, h4 = start + step * 3;
      const ans = `${h4}시`;
      const svg = PT.renderTemplate('IMG_0309', {
        people: [
          { name: n1, text: `${h1}시`, shirt: '#f59e0b' },
          { name: n2, text: `${h2}시`, shirt: '#60a5fa' },
          { name: n3, text: `${h3}시`, shirt: '#f472b6' },
          { name: n4, text: '?', shirt: '#4ade80' }
        ]
      });
      return {
        stem: `${U.josa(n1, '와/과')} 친구들이 규칙에 따라 시각을 말했습니다. ${U.josa(n4, '이/가')} 말할 시각은 몇 시인가요? (예: 12시)`,
        ...U.makeShort(ans),
        solution: `${h1}시, ${h2}시, ${h3}시로 ${step}시간씩 커지는 규칙이므로 ${U.josa(n4, '이/가')} 말할 시각은 ${ans}입니다.`,
        svg,
        params: { names: [n1, n2, n3, n4], step, start, ans }
      };
    }),

    // [39/39] 2-2_수학_6단원_기본4_Q10 (diff 9, IMG_0310)
    makeGen('2-2_수학_6단원_기본4_Q10', 9, (rng) => {
      const rows = 4;
      const cols = U.pick(rng, [5, 6]);
      const showMax = cols === 6 ? 14 : 10;
      const starCol = U.pick(rng, [0, 1]);
      const starRow = U.randInt(rng, 0, rows - 1);
      const colIdxFromRight = cols - 1 - starCol;
      const isUp = colIdxFromRight % 2 === 0;
      const posInCol = isUp ? (rows - 1 - starRow) : starRow;
      const ans = colIdxFromRight * rows + posInCol + 1;
      const svg = PT.renderTemplate('IMG_0310', { rows, cols, showMax, starRow, starCol });
      const mc = U.makeMC(rng, String(ans), U.numDistractors(rng, ans, [-2, -1, 1, 2, 3], 11, rows * cols, String));
      return {
        stem: `사물함에 쓰여 있는 수의 규칙을 찾아 ★에 알맞은 수를 구하세요.`,
        ...mc,
        solution: `오른쪽 끝 줄 아래에서 위로 1~4, 다음 줄 위에서 아래로 5~8처럼 지그재그(뱀 모양)로 1씩 커지는 규칙입니다. 차례대로 세면 ★ 자리는 ${ans}입니다. 따라서 정답은 ${mc.answer}입니다.`,
        svg,
        params: { rows, cols, showMax, starRow, starCol, ans }
      };
    })
  ];

  root.MATH22_UNIT6 = GENERATORS;
  if (typeof module === 'object' && module && module.exports) module.exports = GENERATORS;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));


/* === generators_2-2.js === */
/* 초2 2학기 전체 단원 통합 동적 문항 생성기 (298문항) */
(function (root) {
  'use strict';

  const isNode = typeof module === 'object' && module && module.exports;
  const U = isNode ? require('./shared_utils.js') : root.MATH22_UTILS;
  const PT = isNode ? require('./pt_runtime_2-2.js') : root.PT_RUNTIME_2_2;
  const u1 = isNode ? require('./gen_unit1.js') : root.MATH22_UNIT1;
  const u2 = isNode ? require('./gen_unit2.js') : root.MATH22_UNIT2;
  const u3 = isNode ? require('./gen_unit3.js') : root.MATH22_UNIT3;
  const u4 = isNode ? require('./gen_unit4.js') : root.MATH22_UNIT4;
  const u5 = isNode ? require('./gen_unit5.js') : root.MATH22_UNIT5;
  const u6 = isNode ? require('./gen_unit6.js') : root.MATH22_UNIT6;

  const UNIT_META = {
    '1단원': '네 자리 수',
    '2단원': '곱셈구구',
    '3단원': '길이 재기',
    '4단원': '시각과 시간',
    '5단원': '표와 그래프',
    '6단원': '규칙 찾기'
  };

  const BY_UNIT = {
    '1단원': u1,
    '2단원': u2,
    '3단원': u3,
    '4단원': u4,
    '5단원': u5,
    '6단원': u6
  };

  const ALL = [...u1, ...u2, ...u3, ...u4, ...u5, ...u6];
  const BY_ID = {};
  for (const g of ALL) BY_ID[g.sourceId] = g;

  function generateById(sourceId, seed) {
    const g = BY_ID[sourceId];
    if (!g) throw new Error('Unknown sourceId: ' + sourceId);
    return g.generate(seed);
  }

  function generateByUnitAndTier(unit, difficulty, seed) {
    const pool = ALL.filter(g => (!unit || g.unit === unit) && (!difficulty || g.difficulty === difficulty));
    if (!pool.length) return null;
    const rng = U.createRng(seed, `${unit}_${difficulty}`);
    const picked = U.pick(rng, pool);
    return picked.generate(seed);
  }

  const API = {
    semester: '2학기',
    grade: '초2',
    totalCount: ALL.length,
    UNIT_META,
    BY_UNIT,
    BY_ID,
    ALL,
    PT,
    UTILS: U,
    generateById,
    generateByUnitAndTier
  };

  root.GENERATORS_2_2 = API;
  if (isNode) module.exports = API;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));


;(function(){
  var api = globalThis["GENERATORS_2_2"], map = null;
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
MORE_REGISTER(gen,{"i2201001":"2-2_수학_1단원_기본1_Q01","i2201002":"2-2_수학_1단원_기본1_Q02","i2201003":"2-2_수학_1단원_기본1_Q03","i2201004":"2-2_수학_1단원_기본1_Q04","i2201005":"2-2_수학_1단원_기본1_Q05","i2201006":"2-2_수학_1단원_기본1_Q06","i2201007":"2-2_수학_1단원_기본1_Q07","i2201008":"2-2_수학_1단원_기본1_Q08","i2201009":"2-2_수학_1단원_기본1_Q09","i2201010":"2-2_수학_1단원_기본1_Q10","i2201011":"2-2_수학_1단원_기본1_Q11","i2201012":"2-2_수학_1단원_기본1_Q12","i2201013":"2-2_수학_1단원_기본1_Q13","i2201014":"2-2_수학_1단원_기본1_Q14","i2201015":"2-2_수학_1단원_기본1_Q15","i2201016":"2-2_수학_1단원_기본1_Q16","i2201017":"2-2_수학_1단원_기본1_Q17","i2201018":"2-2_수학_1단원_기본1_Q18","i2201019":"2-2_수학_1단원_기본1_Q19","i2201020":"2-2_수학_1단원_기본1_Q20","i2201021":"2-2_수학_1단원_기본2_Q01","i2201022":"2-2_수학_1단원_기본2_Q03","i2201023":"2-2_수학_1단원_기본2_Q04","i2201024":"2-2_수학_1단원_기본2_Q05","i2201025":"2-2_수학_1단원_기본2_Q06","i2201026":"2-2_수학_1단원_기본2_Q07","i2201027":"2-2_수학_1단원_기본2_Q08","i2201028":"2-2_수학_1단원_기본2_Q09","i2201029":"2-2_수학_1단원_기본2_Q10","i2201030":"2-2_수학_1단원_기본2_Q11","i2201031":"2-2_수학_1단원_기본2_Q12","i2201032":"2-2_수학_1단원_기본2_Q13","i2201033":"2-2_수학_1단원_기본2_Q14","i2201034":"2-2_수학_1단원_기본2_Q15","i2201035":"2-2_수학_1단원_기본2_Q17","i2201036":"2-2_수학_1단원_기본2_Q18","i2201037":"2-2_수학_1단원_기본2_Q19","i2201038":"2-2_수학_1단원_기본2_Q20","i2201039":"2-2_수학_1단원_기본3_Q01","i2201040":"2-2_수학_1단원_기본3_Q02","i2201041":"2-2_수학_1단원_기본3_Q03","i2201042":"2-2_수학_1단원_기본3_Q04","i2201043":"2-2_수학_1단원_기본3_Q05","i2201044":"2-2_수학_1단원_기본3_Q06","i2201045":"2-2_수학_1단원_기본3_Q07","i2201046":"2-2_수학_1단원_기본3_Q08","i2201047":"2-2_수학_1단원_기본3_Q09","i2201048":"2-2_수학_1단원_기본3_Q10","i2201049":"2-2_수학_1단원_기본4_Q01","i2201050":"2-2_수학_1단원_기본4_Q03","i2201051":"2-2_수학_1단원_기본4_Q04","i2201052":"2-2_수학_1단원_기본4_Q05","i2201053":"2-2_수학_1단원_기본4_Q06","i2201054":"2-2_수학_1단원_기본4_Q07","i2201055":"2-2_수학_1단원_기본4_Q08","i2201056":"2-2_수학_1단원_기본4_Q09","i2201057":"2-2_수학_1단원_기본4_Q10","i2202001":"2-2_수학_2단원_기본1_Q01","i2202002":"2-2_수학_2단원_기본1_Q02","i2202003":"2-2_수학_2단원_기본1_Q03","i2202004":"2-2_수학_2단원_기본1_Q04","i2202005":"2-2_수학_2단원_기본1_Q05","i2202006":"2-2_수학_2단원_기본1_Q06","i2202007":"2-2_수학_2단원_기본1_Q07","i2202008":"2-2_수학_2단원_기본1_Q08","i2202009":"2-2_수학_2단원_기본1_Q09","i2202010":"2-2_수학_2단원_기본1_Q10","i2202011":"2-2_수학_2단원_기본1_Q12","i2202012":"2-2_수학_2단원_기본1_Q13","i2202013":"2-2_수학_2단원_기본1_Q14","i2202014":"2-2_수학_2단원_기본1_Q15","i2202015":"2-2_수학_2단원_기본1_Q16","i2202016":"2-2_수학_2단원_기본1_Q17","i2202017":"2-2_수학_2단원_기본1_Q18","i2202018":"2-2_수학_2단원_기본1_Q19","i2202019":"2-2_수학_2단원_기본1_Q20","i2202020":"2-2_수학_2단원_기본2_Q01","i2202021":"2-2_수학_2단원_기본2_Q02","i2202022":"2-2_수학_2단원_기본2_Q03","i2202023":"2-2_수학_2단원_기본2_Q04","i2202024":"2-2_수학_2단원_기본2_Q05","i2202025":"2-2_수학_2단원_기본2_Q06","i2202026":"2-2_수학_2단원_기본2_Q07","i2202027":"2-2_수학_2단원_기본2_Q08","i2202028":"2-2_수학_2단원_기본2_Q09","i2202029":"2-2_수학_2단원_기본2_Q10","i2202030":"2-2_수학_2단원_기본2_Q11","i2202031":"2-2_수학_2단원_기본2_Q12","i2202032":"2-2_수학_2단원_기본2_Q13","i2202033":"2-2_수학_2단원_기본2_Q14","i2202034":"2-2_수학_2단원_기본2_Q15","i2202035":"2-2_수학_2단원_기본2_Q16","i2202036":"2-2_수학_2단원_기본2_Q17","i2202037":"2-2_수학_2단원_기본2_Q20","i2202038":"2-2_수학_2단원_기본3_Q01","i2202039":"2-2_수학_2단원_기본3_Q02","i2202040":"2-2_수학_2단원_기본3_Q03","i2202041":"2-2_수학_2단원_기본3_Q04","i2202042":"2-2_수학_2단원_기본3_Q05","i2202043":"2-2_수학_2단원_기본3_Q06","i2202044":"2-2_수학_2단원_기본3_Q07","i2202045":"2-2_수학_2단원_기본3_Q08","i2202046":"2-2_수학_2단원_기본3_Q09","i2202047":"2-2_수학_2단원_기본3_Q10","i2202048":"2-2_수학_2단원_기본4_Q01","i2202049":"2-2_수학_2단원_기본4_Q02","i2202050":"2-2_수학_2단원_기본4_Q03","i2202051":"2-2_수학_2단원_기본4_Q04","i2202052":"2-2_수학_2단원_기본4_Q05","i2202053":"2-2_수학_2단원_기본4_Q06","i2202054":"2-2_수학_2단원_기본4_Q07","i2202055":"2-2_수학_2단원_기본4_Q08","i2202056":"2-2_수학_2단원_기본4_Q09","i2202057":"2-2_수학_2단원_기본4_Q10","i2203001":"2-2_수학_3단원_기본1_Q01","i2203002":"2-2_수학_3단원_기본1_Q02","i2203003":"2-2_수학_3단원_기본1_Q03","i2203004":"2-2_수학_3단원_기본1_Q05","i2203005":"2-2_수학_3단원_기본1_Q06","i2203006":"2-2_수학_3단원_기본1_Q07","i2203007":"2-2_수학_3단원_기본1_Q08","i2203008":"2-2_수학_3단원_기본1_Q09","i2203009":"2-2_수학_3단원_기본1_Q10","i2203010":"2-2_수학_3단원_기본1_Q11","i2203011":"2-2_수학_3단원_기본1_Q12","i2203012":"2-2_수학_3단원_기본1_Q13","i2203013":"2-2_수학_3단원_기본1_Q14","i2203014":"2-2_수학_3단원_기본1_Q15","i2203015":"2-2_수학_3단원_기본1_Q16","i2203016":"2-2_수학_3단원_기본1_Q17","i2203017":"2-2_수학_3단원_기본1_Q18","i2203018":"2-2_수학_3단원_기본1_Q19","i2203019":"2-2_수학_3단원_기본1_Q20","i2203020":"2-2_수학_3단원_기본2_Q01","i2203021":"2-2_수학_3단원_기본2_Q02","i2203022":"2-2_수학_3단원_기본2_Q03","i2203023":"2-2_수학_3단원_기본2_Q04","i2203024":"2-2_수학_3단원_기본2_Q05","i2203025":"2-2_수학_3단원_기본2_Q06","i2203026":"2-2_수학_3단원_기본2_Q07","i2203027":"2-2_수학_3단원_기본2_Q08","i2203028":"2-2_수학_3단원_기본2_Q09","i2203029":"2-2_수학_3단원_기본2_Q10","i2203030":"2-2_수학_3단원_기본2_Q11","i2203031":"2-2_수학_3단원_기본2_Q12","i2203032":"2-2_수학_3단원_기본2_Q13","i2203033":"2-2_수학_3단원_기본2_Q14","i2203034":"2-2_수학_3단원_기본2_Q15","i2203035":"2-2_수학_3단원_기본2_Q16","i2203036":"2-2_수학_3단원_기본2_Q17","i2203037":"2-2_수학_3단원_기본2_Q18","i2203038":"2-2_수학_3단원_기본2_Q19","i2203039":"2-2_수학_3단원_기본2_Q20","i2203040":"2-2_수학_3단원_기본3_Q01","i2203041":"2-2_수학_3단원_기본3_Q02","i2203042":"2-2_수학_3단원_기본3_Q03","i2203043":"2-2_수학_3단원_기본3_Q04","i2203044":"2-2_수학_3단원_기본3_Q05","i2203045":"2-2_수학_3단원_기본3_Q06","i2203046":"2-2_수학_3단원_기본3_Q07","i2203047":"2-2_수학_3단원_기본3_Q08","i2203048":"2-2_수학_3단원_기본3_Q09","i2203049":"2-2_수학_3단원_기본3_Q10","i2203050":"2-2_수학_3단원_기본4_Q01","i2203051":"2-2_수학_3단원_기본4_Q02","i2203052":"2-2_수학_3단원_기본4_Q03","i2203053":"2-2_수학_3단원_기본4_Q04","i2203054":"2-2_수학_3단원_기본4_Q05","i2203055":"2-2_수학_3단원_기본4_Q06","i2203056":"2-2_수학_3단원_기본4_Q07","i2203057":"2-2_수학_3단원_기본4_Q08","i2203058":"2-2_수학_3단원_기본4_Q09","i2203059":"2-2_수학_3단원_기본4_Q10","i2204001":"2-2_수학_4단원_기본1_Q01","i2204002":"2-2_수학_4단원_기본1_Q02","i2204003":"2-2_수학_4단원_기본1_Q04","i2204004":"2-2_수학_4단원_기본1_Q05","i2204005":"2-2_수학_4단원_기본1_Q06","i2204006":"2-2_수학_4단원_기본1_Q07","i2204007":"2-2_수학_4단원_기본1_Q08","i2204008":"2-2_수학_4단원_기본1_Q10","i2204009":"2-2_수학_4단원_기본1_Q12","i2204010":"2-2_수학_4단원_기본1_Q13","i2204011":"2-2_수학_4단원_기본1_Q14","i2204012":"2-2_수학_4단원_기본1_Q15","i2204013":"2-2_수학_4단원_기본1_Q16","i2204014":"2-2_수학_4단원_기본1_Q17","i2204015":"2-2_수학_4단원_기본1_Q18","i2204016":"2-2_수학_4단원_기본1_Q19","i2204017":"2-2_수학_4단원_기본1_Q20","i2204018":"2-2_수학_4단원_기본2_Q01","i2204019":"2-2_수학_4단원_기본2_Q02","i2204020":"2-2_수학_4단원_기본2_Q04","i2204021":"2-2_수학_4단원_기본2_Q05","i2204022":"2-2_수학_4단원_기본2_Q06","i2204023":"2-2_수학_4단원_기본2_Q07","i2204024":"2-2_수학_4단원_기본2_Q08","i2204025":"2-2_수학_4단원_기본2_Q10","i2204026":"2-2_수학_4단원_기본2_Q11","i2204027":"2-2_수학_4단원_기본2_Q12","i2204028":"2-2_수학_4단원_기본2_Q13","i2204029":"2-2_수학_4단원_기본2_Q14","i2204030":"2-2_수학_4단원_기본2_Q15","i2204031":"2-2_수학_4단원_기본2_Q16","i2204032":"2-2_수학_4단원_기본2_Q17","i2204033":"2-2_수학_4단원_기본2_Q18","i2204034":"2-2_수학_4단원_기본2_Q19","i2204035":"2-2_수학_4단원_기본2_Q20","i2204036":"2-2_수학_4단원_기본3_Q01","i2204037":"2-2_수학_4단원_기본3_Q02","i2204038":"2-2_수학_4단원_기본3_Q03","i2204039":"2-2_수학_4단원_기본3_Q04","i2204040":"2-2_수학_4단원_기본3_Q05","i2204041":"2-2_수학_4단원_기본3_Q07","i2204042":"2-2_수학_4단원_기본3_Q08","i2204043":"2-2_수학_4단원_기본3_Q09","i2204044":"2-2_수학_4단원_기본3_Q10","i2204045":"2-2_수학_4단원_기본4_Q01","i2204046":"2-2_수학_4단원_기본4_Q02","i2204047":"2-2_수학_4단원_기본4_Q04","i2204048":"2-2_수학_4단원_기본4_Q05","i2204049":"2-2_수학_4단원_기본4_Q06","i2204050":"2-2_수학_4단원_기본4_Q07","i2204051":"2-2_수학_4단원_기본4_Q08","i2204052":"2-2_수학_4단원_기본4_Q09","i2204053":"2-2_수학_4단원_기본4_Q10","i2205001":"2-2_수학_5단원_기본1_Q01","i2205002":"2-2_수학_5단원_기본1_Q03","i2205003":"2-2_수학_5단원_기본1_Q05","i2205004":"2-2_수학_5단원_기본1_Q08","i2205005":"2-2_수학_5단원_기본1_Q09","i2205006":"2-2_수학_5단원_기본1_Q11","i2205007":"2-2_수학_5단원_기본1_Q12","i2205008":"2-2_수학_5단원_기본1_Q14","i2205009":"2-2_수학_5단원_기본1_Q17","i2205010":"2-2_수학_5단원_기본1_Q18","i2205011":"2-2_수학_5단원_기본1_Q20","i2205012":"2-2_수학_5단원_기본2_Q01","i2205013":"2-2_수학_5단원_기본2_Q02","i2205014":"2-2_수학_5단원_기본2_Q04","i2205015":"2-2_수학_5단원_기본2_Q06","i2205016":"2-2_수학_5단원_기본2_Q09","i2205017":"2-2_수학_5단원_기본2_Q11","i2205018":"2-2_수학_5단원_기본2_Q12","i2205019":"2-2_수학_5단원_기본2_Q14","i2205020":"2-2_수학_5단원_기본2_Q16","i2205021":"2-2_수학_5단원_기본2_Q18","i2205022":"2-2_수학_5단원_기본2_Q19","i2205023":"2-2_수학_5단원_기본3_Q01","i2205024":"2-2_수학_5단원_기본3_Q02","i2205025":"2-2_수학_5단원_기본3_Q06","i2205026":"2-2_수학_5단원_기본3_Q08","i2205027":"2-2_수학_5단원_기본3_Q09","i2205028":"2-2_수학_5단원_기본3_Q10","i2205029":"2-2_수학_5단원_기본4_Q01","i2205030":"2-2_수학_5단원_기본4_Q02","i2205031":"2-2_수학_5단원_기본4_Q05","i2205032":"2-2_수학_5단원_기본4_Q08","i2205033":"2-2_수학_5단원_기본4_Q10","i2206001":"2-2_수학_6단원_기본1_Q01","i2206002":"2-2_수학_6단원_기본1_Q02","i2206003":"2-2_수학_6단원_기본1_Q05","i2206004":"2-2_수학_6단원_기본1_Q06","i2206005":"2-2_수학_6단원_기본1_Q07","i2206006":"2-2_수학_6단원_기본1_Q08","i2206007":"2-2_수학_6단원_기본1_Q09","i2206008":"2-2_수학_6단원_기본1_Q10","i2206009":"2-2_수학_6단원_기본1_Q14","i2206010":"2-2_수학_6단원_기본1_Q17","i2206011":"2-2_수학_6단원_기본1_Q18","i2206012":"2-2_수학_6단원_기본1_Q19","i2206013":"2-2_수학_6단원_기본1_Q20","i2206014":"2-2_수학_6단원_기본2_Q01","i2206015":"2-2_수학_6단원_기본2_Q02","i2206016":"2-2_수학_6단원_기본2_Q03","i2206017":"2-2_수학_6단원_기본2_Q05","i2206018":"2-2_수학_6단원_기본2_Q08","i2206019":"2-2_수학_6단원_기본2_Q09","i2206020":"2-2_수학_6단원_기본2_Q12","i2206021":"2-2_수학_6단원_기본2_Q13","i2206022":"2-2_수학_6단원_기본2_Q16","i2206023":"2-2_수학_6단원_기본2_Q17","i2206024":"2-2_수학_6단원_기본2_Q18","i2206025":"2-2_수학_6단원_기본3_Q02","i2206026":"2-2_수학_6단원_기본3_Q03","i2206027":"2-2_수학_6단원_기본3_Q04","i2206028":"2-2_수학_6단원_기본3_Q05","i2206029":"2-2_수학_6단원_기본3_Q06","i2206030":"2-2_수학_6단원_기본3_Q08","i2206031":"2-2_수학_6단원_기본3_Q10","i2206032":"2-2_수학_6단원_기본4_Q01","i2206033":"2-2_수학_6단원_기본4_Q02","i2206034":"2-2_수학_6단원_기본4_Q03","i2206035":"2-2_수학_6단원_기본4_Q04","i2206036":"2-2_수학_6단원_기본4_Q07","i2206037":"2-2_수학_6단원_기본4_Q08","i2206038":"2-2_수학_6단원_기본4_Q09","i2206039":"2-2_수학_6단원_기본4_Q10"});}
