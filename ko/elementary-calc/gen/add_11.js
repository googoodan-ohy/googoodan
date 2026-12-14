// ---- add_11
if(!CALLS['add_11']){CALLS['add_11']=1;
const gen=(function(){var window=Object.create(self),document=undefined;
return (function(globalThis,self){
var window = globalThis, self = globalThis;

/* Common deterministic RNG, Korean josa, MCQ builder, and number-reading utilities (Node + Browser UMD) */
(function (root) {
  'use strict';

  const CIRCLED = ['①', '②', '③', '④', '⑤'];
  const NAMES = ['민수', '지유', '하준', '서연', '도윤', '서아', '시우', '하은', '지호', '수아', '예준', '지민'];
  const KOR_SINO = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const KOR_NATIVE = ['영', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
  const KOR_ORDINAL = ['', '첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째'];
  const TENS_SINO = ['', '십', '이십', '삼십', '사십', '오십'];
  const TENS_NATIVE = ['', '열', '스물', '서른', '마흔', '쉰'];

  function hashSeed(seed) {
    if (typeof seed === 'number' && Number.isFinite(seed)) {
      return (seed >>> 0) || 0x9e3779b9;
    }
    const s = String(seed == null ? 1 : seed);
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 0x9e3779b9;
  }

  function makeRng(seed) {
    let a = hashSeed(seed);
    function next() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    return {
      next,
      int(min, max) {
        return min + Math.floor(next() * (max - min + 1));
      },
      pick(arr) {
        return arr[Math.floor(next() * arr.length)];
      },
      shuffle(arr) {
        const res = arr.slice();
        for (let i = res.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          const tmp = res[i]; res[i] = res[j]; res[j] = tmp;
        }
        return res;
      },
      sample(arr, k) {
        return this.shuffle(arr).slice(0, k);
      }
    };
  }

  function hasBatchim(word) {
    const s = String(word || '').trim().replace(/[)\]}>'".,?!\s]+$/g, '');
    if (!s) return false;
    const ch = s[s.length - 1];
    const code = ch.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) {
      return ((code - 0xAC00) % 28) !== 0;
    }
    // Digits: 0(영), 1(일), 3(삼), 6(육), 7(칠), 8(팔) have batchim; 2,4,5,9 do not.
    if (/[013678]/.test(ch)) return true;
    if (/[2459]/.test(ch)) return false;
    // English letters
    if (/[lmnrLMNR]/.test(ch)) return true;
    return false;
  }

  function isRieulBatchim(word) {
    const s = String(word || '').trim().replace(/[)\]}>'".,?!\s]+$/g, '');
    if (!s) return false;
    const ch = s[s.length - 1];
    const code = ch.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) {
      return ((code - 0xAC00) % 28) === 8;
    }
    if (/[178]/.test(ch)) return true;
    return false;
  }

  function josa(word, pair) {
    const b = hasBatchim(word);
    if (pair === '은/는') return word + (b ? '은' : '는');
    if (pair === '이/가') return word + (b ? '이' : '가');
    if (pair === '을/를') return word + (b ? '을' : '를');
    if (pair === '과/와') return word + (b ? '과' : '와');
    if (pair === '으로/로') return word + (b && !isRieulBatchim(word) ? '으로' : '로');
    if (pair === '아/야') return word + (b ? '아' : '야');
    return word;
  }

  function readSino50(n) {
    if (n === 0) return '영';
    if (n < 10) return KOR_SINO[n];
    const t = Math.floor(n / 10);
    const o = n % 10;
    return TENS_SINO[t] + (o ? KOR_SINO[o] : '');
  }

  function readNative50(n) {
    if (n === 0) return '영';
    if (n < 10) return KOR_NATIVE[n];
    const t = Math.floor(n / 10);
    const o = n % 10;
    return TENS_NATIVE[t] + (o ? KOR_NATIVE[o] : '');
  }

  function normChoice(s) {
    return String(s).replace(/\s+/g, '').trim();
  }

  function makeMCQ(rng, correctStr, distractors, opts) {
    const o = opts || {};
    const cStr = String(correctStr).trim();
    const seen = new Set([normChoice(cStr)]);
    const pool = [];
    for (const d of (distractors || [])) {
      const ds = String(d).trim();
      const k = normChoice(ds);
      if (ds && !seen.has(k)) {
        seen.add(k);
        pool.push(ds);
      }
      if (pool.length === 4) break;
    }
    if (pool.length < 4) {
      throw new Error('makeMCQ needs 4 unique distractors, got ' + pool.length + ' for ' + cStr);
    }
    const items = o.keepOrder ? [cStr, ...pool] : rng.shuffle([cStr, ...pool]);
    const idx = items.indexOf(cStr);
    return {
      choices: items.map((t, i) => CIRCLED[i] + ' ' + t),
      answer: CIRCLED[idx],
      answerIndex: idx,
      answerText: cStr,
      answerType: 'mcq'
    };
  }

  // Ordered MCQ (e.g., sorted numbers or fixed choices ①~⑤)
  function makeOrderedMCQ(items, correctIdx) {
    if (items.length !== 5) throw new Error('makeOrderedMCQ requires 5 items');
    const seen = new Set(items.map(normChoice));
    if (seen.size !== 5) throw new Error('Duplicate choices in makeOrderedMCQ: ' + JSON.stringify(items));
    return {
      choices: items.map((t, i) => CIRCLED[i] + ' ' + String(t).trim()),
      answer: CIRCLED[correctIdx],
      answerIndex: correctIdx,
      answerText: String(items[correctIdx]).trim(),
      answerType: 'mcq'
    };
  }

  function pickDistinctInts(rng, min, max, count, exclude) {
    const ex = new Set(exclude || []);
    const avail = [];
    for (let v = min; v <= max; v++) {
      if (!ex.has(v)) avail.push(v);
    }
    return rng.sample(avail, count);
  }

  function numDistractors(rng, ans, min, max, count) {
    const near = [];
    for (let d = 1; d <= 5; d++) {
      if (ans - d >= min) near.push(ans - d);
      if (ans + d <= max) near.push(ans + d);
    }
    const uniq = Array.from(new Set(near));
    if (uniq.length >= (count || 4)) {
      return rng.sample(uniq, count || 4);
    }
    return pickDistinctInts(rng, min, max, count || 4, [ans]);
  }

  const UTILS = {
    CIRCLED,
    NAMES,
    KOR_SINO,
    KOR_NATIVE,
    KOR_ORDINAL,
    TENS_SINO,
    TENS_NATIVE,
    makeRng,
    hasBatchim,
    josa,
    readSino50,
    readNative50,
    makeMCQ,
    makeOrderedMCQ,
    pickDistinctInts,
    numDistractors
  };

  root.GEN_UTILS = UTILS;
  if (typeof module === 'object' && module && module.exports) {
    module.exports = UTILS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);


;

/* Unified Picture_Tool Runtime + 178 Verified Templates (1-1 Units 1~5) */
(function(root) {
  'use strict';
  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  // --- B1 Core ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Picture_Tool Core for Elementary Grade 1 (초1) Parameterized Templates
 * IIFE specification: registers window.PT / globalThis.PT and module.exports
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

  function text(x, y, content, opts) {
    const o = opts || {};
    const ff = o.serif ? FONT_SERIF : (o.fontFamily || FONT_SANS);
    const fs = o.fontSize || 16;
    const fill = o.fill || '#111827';
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const weight = o.weight || 'normal';
    return `<text x="${fmt(x)}" y="${fmt(y)}" font-family="${ff}" font-size="${fs}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="${baseline}">${esc(content)}</text>`;
  }

  function haloText(x, y, content, opts) {
    const o = opts || {};
    const ff = o.serif ? FONT_SERIF : (o.fontFamily || FONT_SANS);
    const fs = o.fontSize || 16;
    const fill = o.fill || '#111827';
    const halo = o.haloColor || '#ffffff';
    const haloW = o.haloWidth || 4;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const weight = o.weight || 'normal';
    const s = esc(content);
    const attrs = `x="${fmt(x)}" y="${fmt(y)}" font-family="${ff}" font-size="${fs}" font-weight="${weight}" text-anchor="${anchor}" dominant-baseline="${baseline}"`;
    return (
      `<text ${attrs} fill="none" stroke="${halo}" stroke-width="${haloW}" stroke-linejoin="round">${s}</text>` +
      `<text ${attrs} fill="${fill}">${s}</text>`
    );
  }

  function svgWrap(w, h, body, opts) {
    const o = opts || {};
    const bg = o.bg ? `<rect x="0" y="0" width="${fmt(w)}" height="${fmt(h)}" fill="${o.bg}" />` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${fmt(w)}" height="${fmt(h)}" viewBox="0 0 ${fmt(w)} ${fmt(h)}">${bg}${body}</svg>`;
  }

  // Regular polygon / star points
  function starPoints(cx, cy, outerR, innerR, points, rotDeg) {
    const pts = [];
    const rot = ((rotDeg || -90) * Math.PI) / 180;
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = rot + (i * Math.PI) / points;
      pts.push(`${fmt(cx + r * Math.cos(a))},${fmt(cy + r * Math.sin(a))}`);
    }
    return pts.join(' ');
  }

  function polyPoints(cx, cy, r, sides, rotDeg) {
    const pts = [];
    const rot = ((rotDeg || -90) * Math.PI) / 180;
    for (let i = 0; i < sides; i++) {
      const a = rot + (i * 2 * Math.PI) / sides;
      pts.push(`${fmt(cx + r * Math.cos(a))},${fmt(cy + r * Math.sin(a))}`);
    }
    return pts.join(' ');
  }

  // Flat square die face (1..6)
  function drawDieFace(x, y, size, val, opts) {
    const o = opts || {};
    const bg = o.bg || '#ffffff';
    const stroke = o.stroke || '#1e293b';
    const pipColor = o.pipColor || '#1e293b';
    const sw = o.strokeWidth || 2;
    const rx = o.rx !== undefined ? o.rx : size * 0.14;
    const pr = o.pipRadius || size * 0.085;
    const d = size * 0.24;
    const cx = x + size / 2;
    const cy = y + size / 2;
    const map = {
      1: [[0, 0]],
      2: [[-1, -1], [1, 1]],
      3: [[-1, -1], [0, 0], [1, 1]],
      4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
      5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
      6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]
    };
    const coords = map[val] || map[1];
    let out = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(size)}" height="${fmt(size)}" rx="${fmt(rx)}" fill="${bg}" stroke="${stroke}" stroke-width="${sw}" />`;
    for (const [dx, dy] of coords) {
      out += `<circle cx="${fmt(cx + dx * d)}" cy="${fmt(cy + dy * d)}" r="${fmt(pr)}" fill="${pipColor}" />`;
    }
    return out;
  }

  // Standard Domino
  function drawDomino(x, y, w, h, leftVal, rightVal, opts) {
    const o = opts || {};
    const stroke = o.stroke || '#1e293b';
    const bg = o.bg || '#ffffff';
    const half = w / 2;
    let out = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="6" fill="${bg}" stroke="${stroke}" stroke-width="2" />`;
    out += `<line x1="${fmt(x + half)}" y1="${fmt(y + 6)}" x2="${fmt(x + half)}" y2="${fmt(y + h - 6)}" stroke="${stroke}" stroke-width="1.8" />`;
    const s = Math.min(half, h) * 0.85;
    out += drawDieFace(x + (half - s) / 2, y + (h - s) / 2, s, leftVal, { bg: 'none', stroke: 'none', pipRadius: s * 0.095 });
    out += drawDieFace(x + half + (half - s) / 2, y + (h - s) / 2, s, rightVal, { bg: 'none', stroke: 'none', pipRadius: s * 0.095 });
    return out;
  }

  // Number / letter card
  function drawCard(x, y, w, h, label, opts) {
    const o = opts || {};
    const fill = o.fill || '#f8fafc';
    const stroke = o.stroke || '#64748b';
    const rx = o.rx !== undefined ? o.rx : 6;
    const sw = o.strokeWidth || 1.8;
    const fs = o.fontSize || Math.round(h * 0.48);
    const textFill = o.textFill || '#111827';
    let out = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="${fmt(rx)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
    if (label !== '' && label !== null && label !== undefined) {
      out += text(x + w / 2, y + h / 2, String(label), { fontSize: fs, fill: textFill, weight: o.weight || 'bold' });
    }
    return out;
  }

  // Copyright-safe clean vector icon library
  function drawIcon(kind, cx, cy, size, opts) {
    const o = opts || {};
    const c1 = o.color || '#3b82f6';
    const c2 = o.color2 || '#f59e0b';
    const stroke = o.stroke || '#1e293b';
    const r = size * 0.44;
    const sw = Math.max(1.2, size * 0.04);

    switch (kind) {
      case 'drum': {
        const w = size * 0.78, h = size * 0.56;
        const x = cx - w / 2, y = cy - h / 2 + size * 0.05;
        return (
          `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="6" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<ellipse cx="${fmt(cx)}" cy="${fmt(y)}" rx="${fmt(w / 2)}" ry="${fmt(h * 0.24)}" fill="#fef3c7" stroke="${stroke}" stroke-width="${sw}" />` +
          `<path d="M${fmt(x + w * 0.15)} ${fmt(y + h * 0.18)} L${fmt(x + w * 0.35)} ${fmt(y + h * 0.92)} L${fmt(x + w * 0.55)} ${fmt(y + h * 0.18)} L${fmt(x + w * 0.75)} ${fmt(y + h * 0.92)} L${fmt(x + w * 0.9)} ${fmt(y + h * 0.25)}" fill="none" stroke="#ffffff" stroke-width="${sw}" />`
        );
      }
      case 'cymbal': {
        return (
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy + r * 0.1)}" rx="${fmt(r * 0.95)}" ry="${fmt(r * 0.38)}" fill="#fde047" stroke="${stroke}" stroke-width="${sw}" />` +
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy + r * 0.02)}" rx="${fmt(r * 0.32)}" ry="${fmt(r * 0.14)}" fill="#facc15" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx - r * 0.08)}" y="${fmt(cy - r * 0.35)}" width="${fmt(r * 0.16)}" height="${fmt(r * 0.36)}" rx="2" fill="#92400e" stroke="${stroke}" stroke-width="${sw * 0.8}" />`
        );
      }
      case 'recorder': {
        const w = size * 0.18, h = size * 0.84;
        return (
          `<g transform="rotate(30 ${fmt(cx)} ${fmt(cy)})">` +
          `<rect x="${fmt(cx - w / 2)}" y="${fmt(cy - h / 2)}" width="${fmt(w)}" height="${fmt(h)}" rx="4" fill="#fef3c7" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx - w / 2)}" y="${fmt(cy - h / 2)}" width="${fmt(w)}" height="${fmt(h * 0.2)}" rx="3" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - h * 0.08)}" r="${fmt(w * 0.2)}" fill="${stroke}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + h * 0.12)}" r="${fmt(w * 0.2)}" fill="${stroke}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + h * 0.32)}" r="${fmt(w * 0.2)}" fill="${stroke}" />` +
          `</g>`
        );
      }
      case 'bell': {
        return (
          `<path d="M${fmt(cx - r * 0.65)} ${fmt(cy + r * 0.45)} Q${fmt(cx - r * 0.55)} ${fmt(cy - r * 0.65)} ${fmt(cx)} ${fmt(cy - r * 0.65)} Q${fmt(cx + r * 0.55)} ${fmt(cy - r * 0.65)} ${fmt(cx + r * 0.65)} ${fmt(cy + r * 0.45)} Z" fill="#fbbf24" stroke="${stroke}" stroke-width="${sw}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.6)}" r="${fmt(r * 0.18)}" fill="#d97706" stroke="${stroke}" stroke-width="${sw}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.72)}" r="${fmt(r * 0.14)}" fill="#fbbf24" stroke="${stroke}" stroke-width="${sw}" />`
        );
      }
      case 'ruler': {
        const w = size * 0.28, h = size * 0.86;
        const x = cx - w / 2, y = cy - h / 2;
        let ticks = '';
        for (let i = 1; i <= 6; i++) {
          const ty = y + (h * i) / 7;
          ticks += `<line x1="${fmt(x)}" y1="${fmt(ty)}" x2="${fmt(x + w * (i % 2 === 0 ? 0.45 : 0.3))}" y2="${fmt(ty)}" stroke="${stroke}" stroke-width="${sw * 0.8}" />`;
        }
        return `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="3" fill="#fde047" stroke="${stroke}" stroke-width="${sw}" />${ticks}`;
      }
      case 'eraser': {
        const w = size * 0.42, h = size * 0.72;
        const x = cx - w / 2, y = cy - h / 2;
        return (
          `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="4" fill="#ffffff" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(x)}" y="${fmt(y + h * 0.35)}" width="${fmt(w)}" height="${fmt(h * 0.65)}" rx="3" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />`
        );
      }
      case 'stool': {
        return (
          `<rect x="${fmt(cx - r * 0.75)}" y="${fmt(cy - r * 0.35)}" width="${fmt(r * 1.5)}" height="${fmt(r * 0.25)}" rx="4" fill="${c2}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<line x1="${fmt(cx - r * 0.52)}" y1="${fmt(cy - r * 0.1)}" x2="${fmt(cx - r * 0.65)}" y2="${fmt(cy + r * 0.8)}" stroke="${stroke}" stroke-width="${sw * 1.6}" stroke-linecap="round" />` +
          `<line x1="${fmt(cx + r * 0.52)}" y1="${fmt(cy - r * 0.1)}" x2="${fmt(cx + r * 0.65)}" y2="${fmt(cy + r * 0.8)}" stroke="${stroke}" stroke-width="${sw * 1.6}" stroke-linecap="round" />` +
          `<line x1="${fmt(cx - r * 0.55)}" y1="${fmt(cy + r * 0.38)}" x2="${fmt(cx + r * 0.55)}" y2="${fmt(cy + r * 0.38)}" stroke="${stroke}" stroke-width="${sw * 1.2}" />`
        );
      }
      case 'speaker': {
        const w = size * 0.56, h = size * 0.76;
        return (
          `<rect x="${fmt(cx - w / 2)}" y="${fmt(cy - h / 2)}" width="${fmt(w)}" height="${fmt(h)}" rx="6" fill="#94a3b8" stroke="${stroke}" stroke-width="${sw}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - h * 0.2)}" r="${fmt(w * 0.18)}" fill="#334155" stroke="${stroke}" stroke-width="${sw * 0.8}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + h * 0.18)}" r="${fmt(w * 0.3)}" fill="#475569" stroke="${stroke}" stroke-width="${sw * 0.8}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + h * 0.18)}" r="${fmt(w * 0.12)}" fill="#1e293b" />`
        );
      }
      case 'tablet': {
        const w = size * 0.72, h = size * 0.58;
        return (
          `<rect x="${fmt(cx - w / 2)}" y="${fmt(cy - h / 2)}" width="${fmt(w)}" height="${fmt(h)}" rx="6" fill="#334155" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx - w * 0.42)}" y="${fmt(cy - h * 0.38)}" width="${fmt(w * 0.84)}" height="${fmt(h * 0.76)}" rx="2" fill="#bae6fd" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + h * 0.44)}" r="${fmt(size * 0.025)}" fill="#e2e8f0" />`
        );
      }
      case 'hat': {
        return (
          `<path d="M${fmt(cx - r * 0.65)} ${fmt(cy + r * 0.25)} Q${fmt(cx - r * 0.6)} ${fmt(cy - r * 0.6)} ${fmt(cx)} ${fmt(cy - r * 0.6)} Q${fmt(cx + r * 0.6)} ${fmt(cy - r * 0.6)} ${fmt(cx + r * 0.65)} ${fmt(cy + r * 0.25)} Z" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy + r * 0.28)}" rx="${fmt(r * 0.92)}" ry="${fmt(r * 0.22)}" fill="${c2}" stroke="${stroke}" stroke-width="${sw}" />`
        );
      }
      case 'magnifier': {
        return (
          `<line x1="${fmt(cx + r * 0.25)}" y1="${fmt(cy + r * 0.25)}" x2="${fmt(cx + r * 0.8)}" y2="${fmt(cy + r * 0.8)}" stroke="#92400e" stroke-width="${sw * 2.2}" stroke-linecap="round" />` +
          `<circle cx="${fmt(cx - r * 0.12)}" cy="${fmt(cy - r * 0.12)}" r="${fmt(r * 0.56)}" fill="#e0f2fe" stroke="${stroke}" stroke-width="${sw * 1.4}" />` +
          `<path d="M${fmt(cx - r * 0.35)} ${fmt(cy - r * 0.35)} A${fmt(r * 0.35)} ${fmt(r * 0.35)} 0 0 1 ${fmt(cx + r * 0.05)} ${fmt(cy - r * 0.42)}" fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linecap="round" />`
        );
      }
      case 'mug': {
        const w = size * 0.54, h = size * 0.58;
        return (
          `<path d="M${fmt(cx + w / 2)} ${fmt(cy - h * 0.22)} C${fmt(cx + w * 0.9)} ${fmt(cy - h * 0.22)} ${fmt(cx + w * 0.9)} ${fmt(cy + h * 0.28)} ${fmt(cx + w / 2)} ${fmt(cy + h * 0.28)}" fill="none" stroke="${stroke}" stroke-width="${sw * 1.4}" />` +
          `<rect x="${fmt(cx - w / 2)}" y="${fmt(cy - h / 2 + size * 0.06)}" width="${fmt(w)}" height="${fmt(h)}" rx="6" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy - h / 2 + size * 0.06)}" rx="${fmt(w / 2)}" ry="${fmt(h * 0.16)}" fill="#fef3c7" stroke="${stroke}" stroke-width="${sw}" />`
        );
      }
      case 'potted_plant': {
        return (
          `<polygon points="${fmt(cx - r * 0.48)},${fmt(cy + r * 0.1)} ${fmt(cx + r * 0.48)},${fmt(cy + r * 0.1)} ${fmt(cx + r * 0.34)},${fmt(cy + r * 0.8)} ${fmt(cx - r * 0.34)},${fmt(cy + r * 0.8)}" fill="#ea580c" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx - r * 0.54)}" y="${fmt(cy)}" width="${fmt(r * 1.08)}" height="${fmt(r * 0.18)}" rx="3" fill="#f97316" stroke="${stroke}" stroke-width="${sw}" />` +
          `<ellipse cx="${fmt(cx - r * 0.3)}" cy="${fmt(cy - r * 0.35)}" rx="${fmt(r * 0.24)}" ry="${fmt(r * 0.4)}" transform="rotate(-25 ${fmt(cx - r * 0.3)} ${fmt(cy - r * 0.35)})" fill="#22c55e" stroke="${stroke}" stroke-width="${sw}" />` +
          `<ellipse cx="${fmt(cx + r * 0.3)}" cy="${fmt(cy - r * 0.35)}" rx="${fmt(r * 0.24)}" ry="${fmt(r * 0.4)}" transform="rotate(25 ${fmt(cx + r * 0.3)} ${fmt(cy - r * 0.35)})" fill="#22c55e" stroke="${stroke}" stroke-width="${sw}" />` +
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy - r * 0.52)}" rx="${fmt(r * 0.22)}" ry="${fmt(r * 0.42)}" fill="#4ade80" stroke="${stroke}" stroke-width="${sw}" />`
        );
      }
      case 'tumbler': {
        const w = size * 0.42, h = size * 0.72;
        return (
          `<polygon points="${fmt(cx - w * 0.52)},${fmt(cy - h * 0.38)} ${fmt(cx + w * 0.52)},${fmt(cy - h * 0.38)} ${fmt(cx + w * 0.4)},${fmt(cy + h * 0.48)} ${fmt(cx - w * 0.4)},${fmt(cy + h * 0.48)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx - w * 0.56)}" y="${fmt(cy - h * 0.48)}" width="${fmt(w * 1.12)}" height="${fmt(h * 0.14)}" rx="3" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}" />` +
          `<line x1="${fmt(cx + w * 0.18)}" y1="${fmt(cy - h * 0.48)}" x2="${fmt(cx + w * 0.35)}" y2="${fmt(cy - h * 0.7)}" stroke="${stroke}" stroke-width="${sw * 1.2}" stroke-linecap="round" />`
        );
      }
      case 'plate_flat': {
        return (
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r * 0.98)}" ry="${fmt(r * 0.66)}" fill="#f8fafc" stroke="${stroke}" stroke-width="${sw}" />` +
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r * 0.65)}" ry="${fmt(r * 0.42)}" fill="#e2e8f0" stroke="#94a3b8" stroke-width="${sw * 0.8}" />`
        );
      }
      case 'star_badge': {
        return `<polygon points="${starPoints(cx, cy, r, r * 0.44, 5)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
      }
      case 'marble': {
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.82)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<ellipse cx="${fmt(cx - r * 0.28)}" cy="${fmt(cy - r * 0.28)}" rx="${fmt(r * 0.22)}" ry="${fmt(r * 0.12)}" transform="rotate(-35 ${fmt(cx - r * 0.28)} ${fmt(cy - r * 0.28)})" fill="#ffffff" opacity="0.7" />`
        );
      }
      case 'gem': {
        const pts = `${fmt(cx)},${fmt(cy - r * 0.85)} ${fmt(cx + r * 0.72)},${fmt(cy)} ${fmt(cx)},${fmt(cy + r * 0.85)} ${fmt(cx - r * 0.72)},${fmt(cy)}`;
        return (
          `<polygon points="${pts}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />` +
          `<line x1="${fmt(cx - r * 0.72)}" y1="${fmt(cy)}" x2="${fmt(cx + r * 0.72)}" y2="${fmt(cy)}" stroke="#ffffff" stroke-width="${sw * 0.7}" opacity="0.7" />`
        );
      }
      case 'acorn': {
        return (
          `<path d="M${fmt(cx - r * 0.52)} ${fmt(cy - r * 0.1)} Q${fmt(cx - r * 0.52)} ${fmt(cy + r * 0.72)} ${fmt(cx)} ${fmt(cy + r * 0.85)} Q${fmt(cx + r * 0.52)} ${fmt(cy + r * 0.72)} ${fmt(cx + r * 0.52)} ${fmt(cy - r * 0.1)} Z" fill="#d97706" stroke="${stroke}" stroke-width="${sw}" />` +
          `<path d="M${fmt(cx - r * 0.62)} ${fmt(cy - r * 0.05)} Q${fmt(cx)} ${fmt(cy - r * 0.75)} ${fmt(cx + r * 0.62)} ${fmt(cy - r * 0.05)} Z" fill="#78350f" stroke="${stroke}" stroke-width="${sw}" />` +
          `<line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.42)}" x2="${fmt(cx + r * 0.12)}" y2="${fmt(cy - r * 0.75)}" stroke="#78350f" stroke-width="${sw * 1.4}" stroke-linecap="round" />`
        );
      }
      case 'leaf': {
        return (
          `<path d="M${fmt(cx - r * 0.7)} ${fmt(cy + r * 0.5)} Q${fmt(cx - r * 0.5)} ${fmt(cy - r * 0.6)} ${fmt(cx + r * 0.7)} ${fmt(cy - r * 0.6)} Q${fmt(cx + r * 0.5)} ${fmt(cy + r * 0.6)} ${fmt(cx - r * 0.7)} ${fmt(cy + r * 0.5)} Z" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<line x1="${fmt(cx - r * 0.75)}" y1="${fmt(cy + r * 0.55)}" x2="${fmt(cx + r * 0.4)}" y2="${fmt(cy - r * 0.35)}" stroke="${stroke}" stroke-width="${sw * 0.8}" />`
        );
      }
      case 'clover': {
        const cr = r * 0.34;
        return (
          `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(cx + r * 0.15)}" y2="${fmt(cy + r * 0.85)}" stroke="#15803d" stroke-width="${sw * 1.3}" stroke-linecap="round" />` +
          `<circle cx="${fmt(cx - cr * 0.85)}" cy="${fmt(cy - cr * 0.4)}" r="${fmt(cr)}" fill="#4ade80" stroke="${stroke}" stroke-width="${sw}" />` +
          `<circle cx="${fmt(cx + cr * 0.85)}" cy="${fmt(cy - cr * 0.4)}" r="${fmt(cr)}" fill="#4ade80" stroke="${stroke}" stroke-width="${sw}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - cr * 1.1)}" r="${fmt(cr)}" fill="#22c55e" stroke="${stroke}" stroke-width="${sw}" />`
        );
      }
      case 'pinwheel': {
        return (
          `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.9)}" stroke="#92400e" stroke-width="${sw * 1.3}" stroke-linecap="round" />` +
          `<polygon points="${fmt(cx)},${fmt(cy - r * 0.15)} ${fmt(cx)},${fmt(cy - r * 0.75)} ${fmt(cx + r * 0.45)},${fmt(cy - r * 0.45)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw * 0.9}" />` +
          `<polygon points="${fmt(cx)},${fmt(cy - r * 0.15)} ${fmt(cx + r * 0.6)},${fmt(cy - r * 0.15)} ${fmt(cx + r * 0.3)},${fmt(cy + r * 0.3)}" fill="${c2}" stroke="${stroke}" stroke-width="${sw * 0.9}" />` +
          `<polygon points="${fmt(cx)},${fmt(cy - r * 0.15)} ${fmt(cx)},${fmt(cy + r * 0.45)} ${fmt(cx - r * 0.45)},${fmt(cy + r * 0.15)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw * 0.9}" />` +
          `<polygon points="${fmt(cx)},${fmt(cy - r * 0.15)} ${fmt(cx - r * 0.6)},${fmt(cy - r * 0.15)} ${fmt(cx - r * 0.3)},${fmt(cy - r * 0.6)}" fill="${c2}" stroke="${stroke}" stroke-width="${sw * 0.9}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.15)}" r="${fmt(r * 0.1)}" fill="#ffffff" stroke="${stroke}" stroke-width="${sw * 0.8}" />`
        );
      }
      case 'kite': {
        const pts = `${fmt(cx)},${fmt(cy - r * 0.85)} ${fmt(cx + r * 0.6)},${fmt(cy - r * 0.15)} ${fmt(cx)},${fmt(cy + r * 0.6)} ${fmt(cx - r * 0.6)},${fmt(cy - r * 0.15)}`;
        return (
          `<polygon points="${pts}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.85)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.6)}" stroke="${stroke}" stroke-width="${sw * 0.8}" />` +
          `<line x1="${fmt(cx - r * 0.6)}" y1="${fmt(cy - r * 0.15)}" x2="${fmt(cx + r * 0.6)}" y2="${fmt(cy - r * 0.15)}" stroke="${stroke}" stroke-width="${sw * 0.8}" />` +
          `<path d="M${fmt(cx)} ${fmt(cy + r * 0.6)} Q${fmt(cx + r * 0.25)} ${fmt(cy + r * 0.78)} ${fmt(cx - r * 0.1)} ${fmt(cy + r * 0.92)}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.9}" />`
        );
      }
      case 'cookie': {
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.78)}" fill="#f59e0b" stroke="${stroke}" stroke-width="${sw}" />` +
          `<circle cx="${fmt(cx - r * 0.25)}" cy="${fmt(cy - r * 0.2)}" r="${fmt(r * 0.1)}" fill="#78350f" />` +
          `<circle cx="${fmt(cx + r * 0.28)}" cy="${fmt(cy - r * 0.15)}" r="${fmt(r * 0.1)}" fill="#78350f" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.28)}" r="${fmt(r * 0.1)}" fill="#78350f" />` +
          `<circle cx="${fmt(cx - r * 0.28)}" cy="${fmt(cy + r * 0.22)}" r="${fmt(r * 0.08)}" fill="#78350f" />`
        );
      }
      case 'orange': {
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.08)}" r="${fmt(r * 0.74)}" fill="#fb923c" stroke="${stroke}" stroke-width="${sw}" />` +
          `<ellipse cx="${fmt(cx + r * 0.18)}" cy="${fmt(cy - r * 0.68)}" rx="${fmt(r * 0.24)}" ry="${fmt(r * 0.12)}" transform="rotate(-25 ${fmt(cx + r * 0.18)} ${fmt(cy - r * 0.68)})" fill="#22c55e" stroke="${stroke}" stroke-width="${sw * 0.8}" />`
        );
      }
      case 'macaron': {
        return (
          `<rect x="${fmt(cx - r * 0.72)}" y="${fmt(cy - r * 0.12)}" width="${fmt(r * 1.44)}" height="${fmt(r * 0.24)}" rx="3" fill="#fef3c7" stroke="${stroke}" stroke-width="${sw * 0.8}" />` +
          `<path d="M${fmt(cx - r * 0.72)} ${fmt(cy - r * 0.12)} Q${fmt(cx)} ${fmt(cy - r * 0.75)} ${fmt(cx + r * 0.72)} ${fmt(cy - r * 0.12)} Z" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<path d="M${fmt(cx - r * 0.72)} ${fmt(cy + r * 0.12)} Q${fmt(cx)} ${fmt(cy + r * 0.65)} ${fmt(cx + r * 0.72)} ${fmt(cy + r * 0.12)} Z" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />`
        );
      }
      case 'lollipop': {
        return (
          `<line x1="${fmt(cx)}" y1="${fmt(cy + r * 0.2)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.92)}" stroke="#94a3b8" stroke-width="${sw * 1.5}" stroke-linecap="round" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.18)}" r="${fmt(r * 0.56)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.18)}" r="${fmt(r * 0.28)}" fill="none" stroke="#ffffff" stroke-width="${sw * 1.1}" />`
        );
      }
      case 'tulip': {
        return (
          `<line x1="${fmt(cx)}" y1="${fmt(cy + r * 0.05)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.88)}" stroke="#16a34a" stroke-width="${sw * 1.4}" stroke-linecap="round" />` +
          `<path d="M${fmt(cx - r * 0.45)} ${fmt(cy - r * 0.55)} L${fmt(cx - r * 0.2)} ${fmt(cy - r * 0.25)} L${fmt(cx)} ${fmt(cy - r * 0.6)} L${fmt(cx + r * 0.2)} ${fmt(cy - r * 0.25)} L${fmt(cx + r * 0.45)} ${fmt(cy - r * 0.55)} Q${fmt(cx + r * 0.5)} ${fmt(cy + r * 0.15)} ${fmt(cx)} ${fmt(cy + r * 0.15)} Q${fmt(cx - r * 0.5)} ${fmt(cy + r * 0.15)} ${fmt(cx - r * 0.45)} ${fmt(cy - r * 0.55)} Z" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />`
        );
      }
      case 'paper_boat': {
        return (
          `<polygon points="${fmt(cx - r * 0.85)},${fmt(cy + r * 0.1)} ${fmt(cx + r * 0.85)},${fmt(cy + r * 0.1)} ${fmt(cx + r * 0.55)},${fmt(cy + r * 0.55)} ${fmt(cx - r * 0.55)},${fmt(cy + r * 0.55)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<polygon points="${fmt(cx)},${fmt(cy - r * 0.65)} ${fmt(cx + r * 0.42)},${fmt(cy + r * 0.1)} ${fmt(cx - r * 0.42)},${fmt(cy + r * 0.1)}" fill="#ffffff" stroke="${stroke}" stroke-width="${sw}" />`
        );
      }
      case 'scooter': {
        return (
          `<circle cx="${fmt(cx - r * 0.58)}" cy="${fmt(cy + r * 0.52)}" r="${fmt(r * 0.22)}" fill="#475569" stroke="${stroke}" stroke-width="${sw}" />` +
          `<circle cx="${fmt(cx + r * 0.58)}" cy="${fmt(cy + r * 0.52)}" r="${fmt(r * 0.22)}" fill="#475569" stroke="${stroke}" stroke-width="${sw}" />` +
          `<line x1="${fmt(cx - r * 0.58)}" y1="${fmt(cy + r * 0.42)}" x2="${fmt(cx + r * 0.48)}" y2="${fmt(cy + r * 0.42)}" stroke="${c1}" stroke-width="${sw * 2}" stroke-linecap="round" />` +
          `<line x1="${fmt(cx + r * 0.48)}" y1="${fmt(cy + r * 0.42)}" x2="${fmt(cx + r * 0.35)}" y2="${fmt(cy - r * 0.58)}" stroke="${stroke}" stroke-width="${sw * 1.4}" stroke-linecap="round" />` +
          `<line x1="${fmt(cx + r * 0.18)}" y1="${fmt(cy - r * 0.58)}" x2="${fmt(cx + r * 0.52)}" y2="${fmt(cy - r * 0.58)}" stroke="${stroke}" stroke-width="${sw * 1.5}" stroke-linecap="round" />`
        );
      }
      case 'bulb_on': {
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.15)}" r="${fmt(r * 0.52)}" fill="#fde047" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx - r * 0.24)}" y="${fmt(cy + r * 0.32)}" width="${fmt(r * 0.48)}" height="${fmt(r * 0.34)}" rx="3" fill="#94a3b8" stroke="${stroke}" stroke-width="${sw}" />` +
          `<line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.85)}" x2="${fmt(cx)}" y2="${fmt(cy - r * 0.98)}" stroke="#eab308" stroke-width="${sw * 1.2}" stroke-linecap="round" />` +
          `<line x1="${fmt(cx - r * 0.62)}" y1="${fmt(cy - r * 0.55)}" x2="${fmt(cx - r * 0.78)}" y2="${fmt(cy - r * 0.68)}" stroke="#eab308" stroke-width="${sw * 1.2}" stroke-linecap="round" />` +
          `<line x1="${fmt(cx + r * 0.62)}" y1="${fmt(cy - r * 0.55)}" x2="${fmt(cx + r * 0.78)}" y2="${fmt(cy - r * 0.68)}" stroke="#eab308" stroke-width="${sw * 1.2}" stroke-linecap="round" />`
        );
      }
      case 'bulb_off': {
        return (
          `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.15)}" r="${fmt(r * 0.52)}" fill="#e2e8f0" stroke="#64748b" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx - r * 0.24)}" y="${fmt(cy + r * 0.32)}" width="${fmt(r * 0.48)}" height="${fmt(r * 0.34)}" rx="3" fill="#94a3b8" stroke="#64748b" stroke-width="${sw}" />` +
          `<line x1="${fmt(cx - r * 0.22)}" y1="${fmt(cy - r * 0.35)}" x2="${fmt(cx + r * 0.22)}" y2="${fmt(cy + r * 0.05)}" stroke="#94a3b8" stroke-width="${sw}" />`
        );
      }
      case 'balloon': {
        return (
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy - r * 0.15)}" rx="${fmt(r * 0.56)}" ry="${fmt(r * 0.66)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />` +
          `<polygon points="${fmt(cx)},${fmt(cy + r * 0.5)} ${fmt(cx - r * 0.12)},${fmt(cy + r * 0.66)} ${fmt(cx + r * 0.12)},${fmt(cy + r * 0.66)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw * 0.8}" />` +
          `<path d="M${fmt(cx)} ${fmt(cy + r * 0.66)} Q${fmt(cx - r * 0.18)} ${fmt(cy + r * 0.85)} ${fmt(cx + r * 0.1)} ${fmt(cy + r * 0.98)}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.9}" />`
        );
      }
      case 'hand_rock': {
        return (
          `<rect x="${fmt(cx - r * 0.52)}" y="${fmt(cy - r * 0.32)}" width="${fmt(r * 1.04)}" height="${fmt(r * 0.85)}" rx="${fmt(r * 0.32)}" fill="#fde68a" stroke="${stroke}" stroke-width="${sw}" />` +
          `<line x1="${fmt(cx - r * 0.24)}" y1="${fmt(cy - r * 0.32)}" x2="${fmt(cx - r * 0.24)}" y2="${fmt(cy + r * 0.08)}" stroke="${stroke}" stroke-width="${sw * 0.9}" />` +
          `<line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.32)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.08)}" stroke="${stroke}" stroke-width="${sw * 0.9}" />` +
          `<line x1="${fmt(cx + r * 0.24)}" y1="${fmt(cy - r * 0.32)}" x2="${fmt(cx + r * 0.24)}" y2="${fmt(cy + r * 0.08)}" stroke="${stroke}" stroke-width="${sw * 0.9}" />`
        );
      }
      case 'hand_paper': {
        const fw = r * 0.22;
        return (
          `<rect x="${fmt(cx - r * 0.45)}" y="${fmt(cy - r * 0.12)}" width="${fmt(r * 0.9)}" height="${fmt(r * 0.72)}" rx="${fmt(r * 0.24)}" fill="#fde68a" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx - r * 0.45)}" y="${fmt(cy - r * 0.68)}" width="${fmt(fw)}" height="${fmt(r * 0.65)}" rx="${fmt(fw / 2)}" fill="#fde68a" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx - r * 0.18)}" y="${fmt(cy - r * 0.82)}" width="${fmt(fw)}" height="${fmt(r * 0.78)}" rx="${fmt(fw / 2)}" fill="#fde68a" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx + r * 0.08)}" y="${fmt(cy - r * 0.76)}" width="${fmt(fw)}" height="${fmt(r * 0.72)}" rx="${fmt(fw / 2)}" fill="#fde68a" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx + r * 0.33)}" y="${fmt(cy - r * 0.56)}" width="${fmt(fw)}" height="${fmt(r * 0.54)}" rx="${fmt(fw / 2)}" fill="#fde68a" stroke="${stroke}" stroke-width="${sw}" />` +
          `<rect x="${fmt(cx - r * 0.75)}" y="${fmt(cy + r * 0.04)}" width="${fmt(r * 0.42)}" height="${fmt(fw)}" rx="${fmt(fw / 2)}" transform="rotate(-30 ${fmt(cx - r * 0.55)} ${fmt(cy + r * 0.12)})" fill="#fde68a" stroke="${stroke}" stroke-width="${sw}" />`
        );
      }
      case 'circle_token': {
        return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.72)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />`;
      }
      case 'triangle_token': {
        return `<polygon points="${polyPoints(cx, cy + r * 0.08, r * 0.82, 3)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
      }
      case 'square_token': {
        const s = r * 1.3;
        return `<rect x="${fmt(cx - s / 2)}" y="${fmt(cy - s / 2)}" width="${fmt(s)}" height="${fmt(s)}" rx="4" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />`;
      }
      case 'diamond_token': {
        return `<polygon points="${polyPoints(cx, cy, r * 0.85, 4, 0)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
      }
      case 'pentagon_token': {
        return `<polygon points="${polyPoints(cx, cy, r * 0.82, 5)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
      }
      case 'hexagon_token': {
        return `<polygon points="${polyPoints(cx, cy, r * 0.82, 6, 0)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
      }
      default: {
        return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.72)}" fill="${c1}" stroke="${stroke}" stroke-width="${sw}" />`;
      }
    }
  }

  // Clean original geometric animal/creature badge for C_동형오리지널 (IMG_0038 etc.)
  function drawAnimalBadge(cx, cy, size, animalKind, color) {
    const r = size * 0.36;
    const sw = 1.6;
    const c = color || '#e0f2fe';
    let ears = '';
    if (animalKind === 'mouse' || animalKind === 'bear') {
      ears = `<circle cx="${fmt(cx - r * 0.72)}" cy="${fmt(cy - r * 0.72)}" r="${fmt(r * 0.34)}" fill="${c}" stroke="#1e293b" stroke-width="${sw}" />` +
             `<circle cx="${fmt(cx + r * 0.72)}" cy="${fmt(cy - r * 0.72)}" r="${fmt(r * 0.34)}" fill="${c}" stroke="#1e293b" stroke-width="${sw}" />`;
    } else if (animalKind === 'rabbit') {
      ears = `<ellipse cx="${fmt(cx - r * 0.38)}" cy="${fmt(cy - r * 1.15)}" rx="${fmt(r * 0.22)}" ry="${fmt(r * 0.5)}" fill="${c}" stroke="#1e293b" stroke-width="${sw}" />` +
             `<ellipse cx="${fmt(cx + r * 0.38)}" cy="${fmt(cy - r * 1.15)}" rx="${fmt(r * 0.22)}" ry="${fmt(r * 0.5)}" fill="${c}" stroke="#1e293b" stroke-width="${sw}" />`;
    } else if (animalKind === 'cow' || animalKind === 'dragon') {
      ears = `<polygon points="${fmt(cx - r * 0.75)},${fmt(cy - r * 0.5)} ${fmt(cx - r * 0.95)},${fmt(cy - r * 1.1)} ${fmt(cx - r * 0.4)},${fmt(cy - r * 0.8)}" fill="#fde047" stroke="#1e293b" stroke-width="${sw}" />` +
             `<polygon points="${fmt(cx + r * 0.75)},${fmt(cy - r * 0.5)} ${fmt(cx + r * 0.95)},${fmt(cy - r * 1.1)} ${fmt(cx + r * 0.4)},${fmt(cy - r * 0.8)}" fill="#fde047" stroke="#1e293b" stroke-width="${sw}" />`;
    } else if (animalKind === 'tiger' || animalKind === 'horse' || animalKind === 'fox') {
      ears = `<polygon points="${fmt(cx - r * 0.8)},${fmt(cy - r * 0.45)} ${fmt(cx - r * 0.75)},${fmt(cy - r * 1.08)} ${fmt(cx - r * 0.25)},${fmt(cy - r * 0.82)}" fill="${c}" stroke="#1e293b" stroke-width="${sw}" />` +
             `<polygon points="${fmt(cx + r * 0.8)},${fmt(cy - r * 0.45)} ${fmt(cx + r * 0.75)},${fmt(cy - r * 1.08)} ${fmt(cx + r * 0.25)},${fmt(cy - r * 0.82)}" fill="${c}" stroke="#1e293b" stroke-width="${sw}" />`;
    }
    return (
      ears +
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${c}" stroke="#1e293b" stroke-width="${sw}" />` +
      `<circle cx="${fmt(cx - r * 0.3)}" cy="${fmt(cy - r * 0.12)}" r="${fmt(r * 0.1)}" fill="#1e293b" />` +
      `<circle cx="${fmt(cx + r * 0.3)}" cy="${fmt(cy - r * 0.12)}" r="${fmt(r * 0.1)}" fill="#1e293b" />` +
      `<ellipse cx="${fmt(cx)}" cy="${fmt(cy + r * 0.2)}" rx="${fmt(r * 0.18)}" ry="${fmt(r * 0.12)}" fill="#f472b6" />`
    );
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
    drawDieFace,
    drawDomino,
    drawCard,
    drawIcon,
    drawAnimalBadge
  });

  root.PT = PT;
  if (hostModule) hostModule.exports = PT;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    root.PT = Object.assign(root.PT || {}, m.exports);
  })();
  // --- B2 Core ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Picture_Tool Core Primitives for Elementary 1-1 Batch 2 (Units 2 & 5)
 * PT IIFE specification compliant. WeasyPrint safe (2-layer text halo, no paint-order).
 */
(function(root, hostModule) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function haloText(x, y, text, opts) {
    const o = opts || {};
    const fs = o.fontSize || 14;
    const fw = o.fontWeight || '700';
    const ff = o.fontFamily || "'Noto Sans KR', 'NanumGothic', sans-serif";
    const fill = o.fill || '#1e293b';
    const halo = o.haloColor || '#ffffff';
    const sw = o.haloWidth != null ? o.haloWidth : 3.2;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const common = `x="${x}" y="${y}" font-family="${ff}" font-size="${fs}" font-weight="${fw}" text-anchor="${anchor}" dominant-baseline="${baseline}"`;
    return `<text ${common} fill="none" stroke="${halo}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round">${esc(text)}</text>\n` +
           `<text ${common} fill="${fill}">${esc(text)}</text>`;
  }

  function wrapSvg(w, h, body, bg) {
    const bgRect = bg ? `<rect x="0" y="0" width="${w}" height="${h}" fill="${bg}" />` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">\n${bgRect}\n${body}\n</svg>`;
  }

  // Oblique 3D Box: front face at (x, y, w, h), depth offset (dx, dy) where dy < 0 goes up-right
  function box3D(x, y, w, h, dx, dy, colors, sw) {
    const c = colors || { front: '#7dd3fc', top: '#bae6fd', side: '#38bdf8', stroke: '#0f172a' };
    const stroke = c.stroke || '#0f172a';
    const wStroke = sw != null ? sw : 1.6;
    const x2 = x + w, y2 = y + h;
    const front = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c.front}" stroke="${stroke}" stroke-width="${wStroke}" stroke-linejoin="round" />`;
    const top = `<polygon points="${x},${y} ${x + dx},${y + dy} ${x2 + dx},${y + dy} ${x2},${y}" fill="${c.top}" stroke="${stroke}" stroke-width="${wStroke}" stroke-linejoin="round" />`;
    const side = `<polygon points="${x2},${y} ${x2 + dx},${y + dy} ${x2 + dx},${y2 + dy} ${x2},${y2}" fill="${c.side}" stroke="${stroke}" stroke-width="${wStroke}" stroke-linejoin="round" />`;
    return `${top}\n${side}\n${front}`;
  }

  // Upright 3D Cylinder: center cx, top ellipse center at (cx, topY), rx, ry, body height h
  function cylV3D(cx, topY, rx, ry, h, colors, sw) {
    const c = colors || { body: '#facc15', top: '#fef08a', stroke: '#0f172a' };
    const stroke = c.stroke || '#0f172a';
    const wStroke = sw != null ? sw : 1.6;
    const botY = topY + h;
    const bodyPath = `M ${cx - rx} ${topY} L ${cx - rx} ${botY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${botY} L ${cx + rx} ${topY} Z`;
    const body = `<path d="${bodyPath}" fill="${c.body}" stroke="${stroke}" stroke-width="${wStroke}" stroke-linejoin="round" />`;
    const top = `<ellipse cx="${cx}" cy="${topY}" rx="${rx}" ry="${ry}" fill="${c.top}" stroke="${stroke}" stroke-width="${wStroke}" />`;
    return `${body}\n${top}`;
  }

  // Horizontal 3D Cylinder: left cap center at (x, cy), length len, cap radii (rx, ry)
  function cylH3D(x, cy, len, rx, ry, colors, sw) {
    const c = colors || { body: '#fde68a', cap: '#fef3c7', stroke: '#0f172a' };
    const stroke = c.stroke || '#0f172a';
    const wStroke = sw != null ? sw : 1.6;
    const x2 = x + len;
    const bodyPath = `M ${x} ${cy - ry} L ${x2} ${cy - ry} A ${rx} ${ry} 0 0 1 ${x2} ${cy + ry} L ${x} ${cy + ry} A ${rx} ${ry} 0 0 1 ${x} ${cy - ry} Z`;
    const body = `<path d="${bodyPath}" fill="${c.body}" stroke="${stroke}" stroke-width="${wStroke}" stroke-linejoin="round" />`;
    const cap = `<ellipse cx="${x}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c.cap}" stroke="${stroke}" stroke-width="${wStroke}" />`;
    return `${body}\n${cap}`;
  }

  // Sphere with clean geometric shading
  function sphere3D(cx, cy, r, colors, sw) {
    const c = colors || { fill: '#4ade80', hi: '#bbf7d0', stroke: '#0f172a' };
    const stroke = c.stroke || '#0f172a';
    const wStroke = sw != null ? sw : 1.6;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c.fill}" stroke="${stroke}" stroke-width="${wStroke}" />\n` +
           `<ellipse cx="${cx - r * 0.32}" cy="${cy - r * 0.32}" rx="${r * 0.24}" ry="${r * 0.14}" transform="rotate(-35 ${cx - r * 0.32} ${cy - r * 0.32})" fill="${c.hi || '#ffffff'}" opacity="0.65" />`;
  }

  // Clean flat-geometric icons for B_기하단순화, A_테마교체, C_동형오리지널
  function flatIcon(kind, cx, cy, s, opts) {
    const o = opts || {};
    const st = o.stroke || '#1e293b';
    const sw = o.sw || 1.5;
    const r = s * 0.42;

    switch (kind) {
      case 'beachball': {
        const c1 = o.c1 || '#fde047', c2 = o.c2 || '#f472b6', c3 = o.c3 || '#ffffff';
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />` +
               `<path d="M ${cx} ${cy - r} A ${r * 0.55} ${r} 0 0 0 ${cx} ${cy + r} A ${r} ${r} 0 0 1 ${cx} ${cy - r} Z" fill="${c2}" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<path d="M ${cx} ${cy - r} A ${r * 0.55} ${r} 0 0 1 ${cx} ${cy + r}" fill="none" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<circle cx="${cx}" cy="${cy - r * 0.72}" r="${r * 0.16}" fill="${c3}" stroke="${st}" stroke-width="${sw * 0.7}" />`;
      }
      case 'soccerball': {
        const pr = r * 0.36;
        let pts = [];
        let lines = '';
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          const px = cx + pr * Math.cos(a), py = cy + pr * Math.sin(a);
          const ox = cx + r * Math.cos(a), oy = cy + r * Math.sin(a);
          pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
          lines += `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${ox.toFixed(1)}" y2="${oy.toFixed(1)}" stroke="${st}" stroke-width="${sw * 0.85}" />`;
        }
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${st}" stroke-width="${sw}" />` +
               lines + `<polygon points="${pts.join(' ')}" fill="#1e293b" />`;
      }
      case 'basketball': {
        const c1 = o.c1 || '#fb923c';
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />` +
               `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<path d="M ${cx - r * 0.65} ${cy - r * 0.75} Q ${cx - r * 0.2} ${cy} ${cx - r * 0.65} ${cy + r * 0.75}" fill="none" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<path d="M ${cx + r * 0.65} ${cy - r * 0.75} Q ${cx + r * 0.2} ${cy} ${cx + r * 0.65} ${cy + r * 0.75}" fill="none" stroke="${st}" stroke-width="${sw * 0.8}" />`;
      }
      case 'baseball': {
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${st}" stroke-width="${sw}" />` +
               `<path d="M ${cx - r * 0.55} ${cy - r * 0.82} Q ${cx - r * 0.15} ${cy} ${cx - r * 0.55} ${cy + r * 0.82}" fill="none" stroke="#ef4444" stroke-width="${sw}" stroke-dasharray="3,2" />` +
               `<path d="M ${cx + r * 0.55} ${cy - r * 0.82} Q ${cx + r * 0.15} ${cy} ${cx + r * 0.55} ${cy + r * 0.82}" fill="none" stroke="#ef4444" stroke-width="${sw}" stroke-dasharray="3,2" />`;
      }
      case 'bowlingball': {
        const c1 = o.c1 || '#2dd4bf';
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />` +
               `<circle cx="${cx - r * 0.22}" cy="${cy - r * 0.35}" r="${r * 0.11}" fill="#0f172a" />` +
               `<circle cx="${cx + r * 0.08}" cy="${cy - r * 0.42}" r="${r * 0.11}" fill="#0f172a" />` +
               `<circle cx="${cx - r * 0.05}" cy="${cy - r * 0.16}" r="${r * 0.11}" fill="#0f172a" />`;
      }
      case 'tennisball': {
        const c1 = o.c1 || '#a3e635';
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />` +
               `<path d="M ${cx - r * 0.6} ${cy - r * 0.78} Q ${cx - r * 0.1} ${cy} ${cx - r * 0.6} ${cy + r * 0.78}" fill="none" stroke="#ffffff" stroke-width="${sw * 1.1}" />` +
               `<path d="M ${cx + r * 0.6} ${cy - r * 0.78} Q ${cx + r * 0.1} ${cy} ${cx + r * 0.6} ${cy + r * 0.78}" fill="none" stroke="#ffffff" stroke-width="${sw * 1.1}" />`;
      }
      case 'volleyball': {
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="${st}" stroke-width="${sw}" />` +
               `<path d="M ${cx - r * 0.85} ${cy - r * 0.4} Q ${cx} ${cy - r * 0.1} ${cx + r * 0.85} ${cy - r * 0.4}" fill="none" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<path d="M ${cx - r * 0.85} ${cy + r * 0.4} Q ${cx} ${cy + r * 0.1} ${cx + r * 0.85} ${cy + r * 0.4}" fill="none" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="${st}" stroke-width="${sw * 0.8}" />`;
      }
      case 'watermelon': {
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#22c55e" stroke="${st}" stroke-width="${sw}" />` +
               `<path d="M ${cx - r * 0.35} ${cy - r * 0.9} Q ${cx - r * 0.55} ${cy} ${cx - r * 0.35} ${cy + r * 0.9}" fill="none" stroke="#14532d" stroke-width="${sw * 1.4}" />` +
               `<path d="M ${cx + r * 0.35} ${cy - r * 0.9} Q ${cx + r * 0.55} ${cy} ${cx + r * 0.35} ${cy + r * 0.9}" fill="none" stroke="#14532d" stroke-width="${sw * 1.4}" />` +
               `<line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="#14532d" stroke-width="${sw * 1.4}" />`;
      }
      case 'marble': {
        const c1 = o.c1 || '#60a5fa';
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c1}" stroke="${st}" stroke-width="${sw}" />` +
               `<path d="M ${cx - r * 0.4} ${cy - r * 0.45} A ${r * 0.65} ${r * 0.65} 0 0 1 ${cx + r * 0.45} ${cy + r * 0.35}" fill="none" stroke="#dbeafe" stroke-width="${sw * 1.6}" stroke-linecap="round" />`;
      }
      case 'globe': {
        const gr = r * 0.78;
        const gy = cy - r * 0.12;
        return `<path d="M ${cx - gr * 0.55} ${gy + gr * 0.85} L ${cx + gr * 0.55} ${gy + gr * 0.85} L ${cx + gr * 0.35} ${gy + gr * 1.15} L ${cx - gr * 0.35} ${gy + gr * 1.15} Z" fill="#94a3b8" stroke="${st}" stroke-width="${sw * 0.85}" />` +
               `<line x1="${cx}" y1="${gy + gr * 0.7}" x2="${cx}" y2="${gy + gr * 0.9}" stroke="${st}" stroke-width="${sw}" />` +
               `<circle cx="${cx}" cy="${gy}" r="${gr}" fill="#38bdf8" stroke="${st}" stroke-width="${sw}" />` +
               `<path d="M ${cx - gr * 0.5} ${gy - gr * 0.3} Q ${cx - gr * 0.1} ${gy - gr * 0.5} ${cx + gr * 0.15} ${gy - gr * 0.1} Q ${cx - gr * 0.2} ${gy + gr * 0.3} ${cx - gr * 0.5} ${gy - gr * 0.3} Z" fill="#4ade80" stroke="none" />` +
               `<path d="M ${cx + gr * 0.2} ${gy + gr * 0.1} Q ${cx + gr * 0.65} ${gy + gr * 0.05} ${cx + gr * 0.55} ${gy + gr * 0.55} Q ${cx + gr * 0.2} ${gy + gr * 0.45} ${cx + gr * 0.2} ${gy + gr * 0.1} Z" fill="#4ade80" stroke="none" />`;
      }
      case 'wheel': {
        let spokes = '';
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          spokes += `<line x1="${(cx + r * 0.2 * Math.cos(a)).toFixed(1)}" y1="${(cy + r * 0.2 * Math.sin(a)).toFixed(1)}" x2="${(cx + r * 0.82 * Math.cos(a)).toFixed(1)}" y2="${(cy + r * 0.82 * Math.sin(a)).toFixed(1)}" stroke="#92400e" stroke-width="${sw * 0.9}" />`;
        }
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#b45309" stroke="${st}" stroke-width="${sw}" />` +
               `<circle cx="${cx}" cy="${cy}" r="${r * 0.8}" fill="#fef3c7" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               spokes +
               `<circle cx="${cx}" cy="${cy}" r="${r * 0.2}" fill="#b45309" stroke="${st}" stroke-width="${sw * 0.8}" />`;
      }
      // Cylinders
      case 'gluestick': {
        const w = s * 0.28, h = s * 0.76;
        const x = cx - w / 2, y = cy - h / 2;
        return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#22c55e" stroke="${st}" stroke-width="${sw}" />` +
               `<rect x="${x}" y="${y}" width="${w}" height="${h * 0.24}" rx="3" fill="#fde047" stroke="${st}" stroke-width="${sw}" />` +
               `<rect x="${x}" y="${y + h * 0.82}" width="${w}" height="${h * 0.18}" rx="2" fill="#fde047" stroke="${st}" stroke-width="${sw}" />` +
               `<rect x="${x + 2}" y="${y + h * 0.34}" width="${w - 4}" height="${h * 0.34}" fill="#ffffff" opacity="0.85" />`;
      }
      case 'toiletpaper': {
        const rx = s * 0.32, ry = s * 0.11, h = s * 0.56;
        const ty = cy - h * 0.42;
        return cylV3D(cx, ty, rx, ry, h, { body: '#ffffff', top: '#f1f5f9', stroke: st }, sw) +
               `<ellipse cx="${cx}" cy="${ty}" rx="${rx * 0.34}" ry="${ry * 0.36}" fill="#cbd5e1" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<line x1="${cx - rx * 0.3}" y1="${ty + ry * 0.9}" x2="${cx - rx * 0.3}" y2="${ty + h + ry * 0.8}" stroke="#ef4444" stroke-width="${sw * 0.85}" stroke-dasharray="3,2" />`;
      }
      case 'cup': {
        const rx = s * 0.28, ry = s * 0.09, h = s * 0.56;
        return cylV3D(cx, cy - h * 0.42, rx, ry, h, { body: o.c1 || '#38bdf8', top: o.c2 || '#bae6fd', stroke: st }, sw);
      }
      case 'drum': {
        const rx = s * 0.4, ry = s * 0.12, h = s * 0.38;
        const ty = cy - h * 0.4;
        return cylV3D(cx, ty, rx, ry, h, { body: o.c1 || '#dc2626', top: '#f8fafc', stroke: st }, sw) +
               `<polyline points="${cx - rx},${ty + 2} ${cx - rx * 0.5},${ty + h} ${cx},${ty + 2} ${cx + rx * 0.5},${ty + h} ${cx + rx},${ty + 2}" fill="none" stroke="#fef08a" stroke-width="${sw * 0.85}" />`;
      }
      case 'can_red': {
        const rx = s * 0.22, ry = s * 0.08, h = s * 0.58;
        const ty = cy - h * 0.42;
        return cylV3D(cx, ty, rx, ry, h, { body: o.c1 || '#ef4444', top: '#e2e8f0', stroke: st }, sw) +
               `<rect x="${cx - rx}" y="${ty + h * 0.28}" width="${rx * 2}" height="${h * 0.24}" fill="#ffffff" opacity="0.8" />`;
      }
      case 'can_fruit': {
        const rx = s * 0.28, ry = s * 0.09, h = s * 0.5;
        const ty = cy - h * 0.42;
        return cylV3D(cx, ty, rx, ry, h, { body: o.c1 || '#93c5fd', top: '#e2e8f0', stroke: st }, sw) +
               `<circle cx="${cx}" cy="${ty + h * 0.55}" r="${rx * 0.42}" fill="#f87171" stroke="${st}" stroke-width="${sw * 0.6}" />`;
      }
      case 'can_tuna': {
        const rx = s * 0.34, ry = s * 0.11, h = s * 0.28;
        return cylV3D(cx, cy - h * 0.35, rx, ry, h, { body: o.c1 || '#60a5fa', top: '#e2e8f0', stroke: st }, sw);
      }
      case 'battery': {
        const rx = s * 0.2, ry = s * 0.07, h = s * 0.54;
        const ty = cy - h * 0.4;
        return cylV3D(cx, ty, rx, ry, h, { body: '#334155', top: '#cbd5e1', stroke: st }, sw) +
               `<rect x="${cx - rx}" y="${ty + h * 0.55}" width="${rx * 2}" height="${h * 0.35}" fill="#f59e0b" stroke="${st}" stroke-width="${sw * 0.7}" />` +
               `<rect x="${cx - rx * 0.35}" y="${ty - ry * 1.1}" width="${rx * 0.7}" height="${ry * 1.1}" rx="2" fill="#94a3b8" stroke="${st}" stroke-width="${sw * 0.7}" />`;
      }
      case 'cake': {
        const rx = s * 0.38, ry = s * 0.12, h = s * 0.36;
        const ty = cy - h * 0.3;
        return cylV3D(cx, ty, rx, ry, h, { body: '#fbcfe8', top: '#fff1f2', stroke: st }, sw) +
               `<circle cx="${cx - rx * 0.35}" cy="${ty}" r="${s * 0.045}" fill="#ef4444" />` +
               `<circle cx="${cx}" cy="${ty - ry * 0.2}" r="${s * 0.045}" fill="#ef4444" />` +
               `<circle cx="${cx + rx * 0.35}" cy="${ty}" r="${s * 0.045}" fill="#ef4444" />`;
      }
      case 'bottle': {
        const rx = s * 0.18, ry = s * 0.06, h = s * 0.62;
        const ty = cy - h * 0.42;
        return cylV3D(cx, ty, rx, ry, h, { body: o.c1 || '#fca5a5', top: '#e2e8f0', stroke: st }, sw) +
               `<rect x="${cx - rx}" y="${ty}" width="${rx * 2}" height="${h * 0.2}" fill="#94a3b8" stroke="${st}" stroke-width="${sw * 0.7}" />`;
      }
      case 'log': {
        const rx = s * 0.2, ry = s * 0.07, h = s * 0.64;
        return cylV3D(cx, cy - h * 0.42, rx, ry, h, { body: '#fb923c', top: '#fed7aa', stroke: st }, sw);
      }
      // Boxes
      case 'die': {
        const u = s * 0.52, dx = s * 0.16, dy = -s * 0.14;
        const x = cx - (u + dx) / 2, y = cy - (u + dy) / 2;
        const b = box3D(x, y, u, u, dx, dy, { front: '#fef9c3', top: '#fefce8', side: '#fde68a', stroke: st }, sw);
        const dot = (px, py) => `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(u * 0.08).toFixed(1)}" fill="#0f172a" />`;
        return b +
          dot(x + u * 0.5, y + u * 0.5) +
          dot(x + u * 0.28, y + u * 0.28) +
          dot(x + u * 0.72, y + u * 0.72) +
          dot(x + u * 0.5 + dx * 0.5, y + dy * 0.5);
      }
      case 'giftbox': {
        const w = s * 0.56, h = s * 0.36, dx = s * 0.18, dy = -s * 0.15;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        const b = box3D(x, y, w, h, dx, dy, { front: o.c1 || '#fbbf24', top: o.c2 || '#fde047', side: o.c3 || '#f59e0b', stroke: st }, sw);
        const rib = `<line x1="${x + w * 0.5}" y1="${y}" x2="${x + w * 0.5}" y2="${y + h}" stroke="#2563eb" stroke-width="${sw * 1.8}" />` +
                    `<line x1="${x + w * 0.5}" y1="${y}" x2="${x + w * 0.5 + dx}" y2="${y + dy}" stroke="#2563eb" stroke-width="${sw * 1.8}" />` +
                    `<line x1="${x + dx * 0.5}" y1="${y + dy * 0.5}" x2="${x + w + dx * 0.5}" y2="${y + dy * 0.5}" stroke="#2563eb" stroke-width="${sw * 1.6}" />`;
        return b + rib;
      }
      case 'eraser': {
        const w = s * 0.54, h = s * 0.22, dx = s * 0.16, dy = -s * 0.14;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        return box3D(x, y, w, h, dx, dy, { front: '#93c5fd', top: '#dbeafe', side: '#60a5fa', stroke: st }, sw) +
               `<rect x="${x}" y="${y}" width="${w * 0.38}" height="${h}" fill="#f8fafc" stroke="${st}" stroke-width="${sw * 0.7}" />`;
      }
      case 'pencilcase': {
        const w = s * 0.64, h = s * 0.24, dx = s * 0.18, dy = -s * 0.14;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        return box3D(x, y, w, h, dx, dy, { front: '#4ade80', top: '#86efac', side: '#22c55e', stroke: st }, sw);
      }
      case 'tissuebox': {
        const w = s * 0.58, h = s * 0.28, dx = s * 0.16, dy = -s * 0.14;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        return box3D(x, y, w, h, dx, dy, { front: '#fbcfe8', top: '#fce7f3', side: '#f472b6', stroke: st }, sw) +
               `<ellipse cx="${x + w * 0.5 + dx * 0.5}" cy="${y + dy * 0.5}" rx="${w * 0.22}" ry="${Math.abs(dy) * 0.22}" fill="#ffffff" stroke="${st}" stroke-width="${sw * 0.6}" />`;
      }
      case 'book': {
        const w = s * 0.52, h = s * 0.16, dx = s * 0.22, dy = -s * 0.2;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        return box3D(x, y, w, h, dx, dy, { front: '#f8fafc', top: o.c1 || '#a78bfa', side: '#e2e8f0', stroke: st }, sw);
      }
      case 'notebook': {
        const w = s * 0.52, h = s * 0.1, dx = s * 0.2, dy = -s * 0.18;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        return box3D(x, y, w, h, dx, dy, { front: '#f8fafc', top: o.c1 || '#86efac', side: '#e2e8f0', stroke: st }, sw);
      }
      case 'drawer': {
        const w = s * 0.46, h = s * 0.56, dx = s * 0.18, dy = -s * 0.14;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        let d = box3D(x, y, w, h, dx, dy, { front: '#e2e8f0', top: '#f8fafc', side: '#cbd5e1', stroke: st }, sw);
        for (let i = 1; i <= 2; i++) {
          d += `<line x1="${x}" y1="${y + (h * i) / 3}" x2="${x + w}" y2="${y + (h * i) / 3}" stroke="${st}" stroke-width="${sw * 0.8}" />`;
        }
        for (let i = 0; i < 3; i++) {
          d += `<rect x="${x + w * 0.38}" y="${y + (h * (i + 0.42)) / 3}" width="${w * 0.24}" height="${h * 0.05}" fill="#64748b" />`;
        }
        return d;
      }
      case 'microwave': {
        const w = s * 0.62, h = s * 0.36, dx = s * 0.16, dy = -s * 0.12;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        return box3D(x, y, w, h, dx, dy, { front: '#fed7aa', top: '#ffedd5', side: '#fdba74', stroke: st }, sw) +
               `<rect x="${x + w * 0.08}" y="${y + h * 0.16}" width="${w * 0.62}" height="${h * 0.68}" fill="#38bdf8" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<circle cx="${x + w * 0.84}" cy="${y + h * 0.35}" r="${w * 0.05}" fill="#475569" />` +
               `<circle cx="${x + w * 0.84}" cy="${y + h * 0.62}" r="${w * 0.05}" fill="#475569" />`;
      }
      case 'fridge': {
        const w = s * 0.44, h = s * 0.68, dx = s * 0.14, dy = -s * 0.12;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        return box3D(x, y, w, h, dx, dy, { front: '#f1f5f9', top: '#ffffff', side: '#cbd5e1', stroke: st }, sw) +
               `<line x1="${x}" y1="${y + h * 0.38}" x2="${x + w}" y2="${y + h * 0.38}" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<line x1="${x + w * 0.5}" y1="${y}" x2="${x + w * 0.5}" y2="${y + h}" stroke="${st}" stroke-width="${sw * 0.8}" />`;
      }
      case 'smartphone': {
        const w = s * 0.34, h = s * 0.58;
        const x = cx - w / 2, y = cy - h / 2;
        return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#1e293b" stroke="${st}" stroke-width="${sw}" />` +
               `<rect x="${x + 4}" y="${y + 7}" width="${w - 8}" height="${h - 16}" fill="#e2e8f0" />` +
               `<circle cx="${cx}" cy="${y + h - 4.5}" r="2.2" fill="#94a3b8" />`;
      }
      case 'applebox': {
        const w = s * 0.6, h = s * 0.38, dx = s * 0.16, dy = -s * 0.14;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        return box3D(x, y, w, h, dx, dy, { front: '#fed7aa', top: '#ffedd5', side: '#fdba74', stroke: st }, sw) +
               `<circle cx="${x + w * 0.25}" cy="${y + h * 0.5}" r="${h * 0.18}" fill="#ef4444" />`;
      }
      case 'bookshelf': {
        const w = s * 0.62, h = s * 0.52, dx = s * 0.14, dy = -s * 0.12;
        const x = cx - (w + dx) / 2, y = cy - (h + dy) / 2;
        let b = box3D(x, y, w, h, dx, dy, { front: '#fde68a', top: '#fef3c7', side: '#f59e0b', stroke: st }, sw);
        b += `<rect x="${x + 4}" y="${y + 5}" width="${w - 8}" height="${h - 10}" fill="#fffbeb" stroke="${st}" stroke-width="${sw * 0.7}" />`;
        const bcols = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#06b6d4'];
        const bw = (w - 12) / 6;
        for (let i = 0; i < 6; i++) {
          b += `<rect x="${x + 6 + i * bw}" y="${y + 8}" width="${bw - 1}" height="${h - 14}" fill="${bcols[i]}" stroke="${st}" stroke-width="${sw * 0.5}" />`;
        }
        return b;
      }
      case 'tri2d': {
        const h = s * 0.66, w = s * 0.72;
        return `<polygon points="${cx},${cy - h * 0.52} ${cx - w / 2},${cy + h * 0.45} ${cx + w / 2},${cy + h * 0.45}" fill="${o.c1 || '#a3e635'}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" />`;
      }
      case 'sq2d': {
        const w = s * 0.62;
        return `<rect x="${cx - w / 2}" y="${cy - w / 2}" width="${w}" height="${w}" fill="${o.c1 || '#fdba74'}" stroke="${st}" stroke-width="${sw}" />`;
      }
      // Unit 5 Theme-Swap clean icons (A_테마교체)
      case 'star': {
        const R = s * 0.44, ri = R * 0.45;
        let pts = [];
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const rad = i % 2 === 0 ? R : ri;
          pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="${o.c1 || '#fde047'}" stroke="${st}" stroke-width="${sw * 0.9}" stroke-linejoin="round" />`;
      }
      case 'moon': {
        const R = s * 0.42;
        return `<path d="M ${cx + R * 0.25} ${cy - R * 0.85} A ${R} ${R} 0 1 0 ${cx + R * 0.25} ${cy + R * 0.85} A ${R * 0.72} ${R * 0.72} 0 1 1 ${cx + R * 0.25} ${cy - R * 0.85} Z" fill="${o.c1 || '#93c5fd'}" stroke="${st}" stroke-width="${sw * 0.9}" stroke-linejoin="round" />`;
      }
      case 'flower': {
        const pr = s * 0.16;
        let petals = '';
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          petals += `<circle cx="${(cx + pr * 1.15 * Math.cos(a)).toFixed(1)}" cy="${(cy + pr * 1.15 * Math.sin(a)).toFixed(1)}" r="${pr.toFixed(1)}" fill="${o.c1 || '#f9a8d4'}" stroke="${st}" stroke-width="${sw * 0.8}" />`;
        }
        return petals + `<circle cx="${cx}" cy="${cy}" r="${(pr * 0.85).toFixed(1)}" fill="#fde047" stroke="${st}" stroke-width="${sw * 0.8}" />`;
      }
      case 'leaf': {
        const w = s * 0.42, h = s * 0.28;
        return `<path d="M ${cx - w} ${cy + h * 0.4} Q ${cx} ${cy - h * 1.4} ${cx + w} ${cy - h * 0.3} Q ${cx} ${cy + h * 1.3} ${cx - w} ${cy + h * 0.4} Z" fill="${o.c1 || '#4ade80'}" stroke="${st}" stroke-width="${sw * 0.9}" />` +
               `<line x1="${cx - w * 0.8}" y1="${cy + h * 0.3}" x2="${cx + w * 0.7}" y2="${cy - h * 0.2}" stroke="${st}" stroke-width="${sw * 0.7}" />`;
      }
      case 'crayon': {
        const w = s * 0.16, h = s * 0.68;
        return `<g transform="rotate(35 ${cx} ${cy})">` +
               `<rect x="${cx - w / 2}" y="${cy - h * 0.35}" width="${w}" height="${h * 0.75}" fill="${o.c1 || '#60a5fa'}" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<polygon points="${cx - w / 2},${cy - h * 0.35} ${cx},${cy - h * 0.58} ${cx + w / 2},${cy - h * 0.35}" fill="${o.c1 || '#3b82f6'}" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `</g>`;
      }
      case 'candy': {
        const r1 = s * 0.24;
        return `<polygon points="${cx - r1 * 1.6},${cy - r1 * 0.65} ${cx - r1 * 0.7},${cy} ${cx - r1 * 1.6},${cy + r1 * 0.65}" fill="${o.c1 || '#fb7185'}" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<polygon points="${cx + r1 * 1.6},${cy - r1 * 0.65} ${cx + r1 * 0.7},${cy} ${cx + r1 * 1.6},${cy + r1 * 0.65}" fill="${o.c1 || '#fb7185'}" stroke="${st}" stroke-width="${sw * 0.8}" />` +
               `<circle cx="${cx}" cy="${cy}" r="${r1}" fill="${o.c2 || '#fda4af'}" stroke="${st}" stroke-width="${sw * 0.9}" />`;
      }
      case 'kite': {
        const rx = s * 0.34, ry = s * 0.42;
        return `<polygon points="${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}" fill="${o.c1 || '#fbbf24'}" stroke="${st}" stroke-width="${sw * 0.9}" />` +
               `<line x1="${cx}" y1="${cy - ry}" x2="${cx}" y2="${cy + ry}" stroke="${st}" stroke-width="${sw * 0.7}" />` +
               `<line x1="${cx - rx}" y1="${cy}" x2="${cx + rx}" y2="${cy}" stroke="${st}" stroke-width="${sw * 0.7}" />`;
      }
      case 'flag': {
        const w = s * 0.56, h = s * 0.36;
        return `<line x1="${cx - w * 0.45}" y1="${cy - h * 0.8}" x2="${cx - w * 0.45}" y2="${cy + h * 0.9}" stroke="${st}" stroke-width="${sw * 1.1}" stroke-linecap="round" />` +
               `<polygon points="${cx - w * 0.45},${cy - h * 0.8} ${cx + w * 0.55},${cy - h * 0.35} ${cx - w * 0.45},${cy + h * 0.1}" fill="${o.c1 || '#38bdf8'}" stroke="${st}" stroke-width="${sw * 0.85}" stroke-linejoin="round" />`;
      }
      default:
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#cbd5e1" stroke="${st}" stroke-width="${sw}" />`;
    }
  }

  // Base-10 blocks (수모형)
  function tenRod(x, y, u, color) {
    const c = color || { front: '#3b82f6', top: '#93c5fd', side: '#1d4ed8', stroke: '#0f172a' };
    let out = box3D(x, y, u, u * 10, u * 0.35, -u * 0.3, c, 1.1);
    for (let i = 1; i < 10; i++) {
      out += `<line x1="${x}" y1="${y + i * u}" x2="${x + u}" y2="${y + i * u}" stroke="${c.stroke}" stroke-width="0.9" />`;
      out += `<line x1="${x + u}" y1="${y + i * u}" x2="${x + u * 1.35}" y2="${y + i * u - u * 0.3}" stroke="${c.stroke}" stroke-width="0.9" />`;
    }
    return out;
  }

  function unitCube(x, y, u, color) {
    const c = color || { front: '#ef4444', top: '#fca5a5', side: '#b91c1c', stroke: '#0f172a' };
    return box3D(x, y, u, u, u * 0.35, -u * 0.3, c, 1.1);
  }

  function beadNecklace(cx, cy, R, count, colors) {
    const cols = colors || ['#f87171', '#fb923c', '#facc15', '#4ade80', '#60a5fa', '#a78bfa'];
    let out = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#475569" stroke-width="1.3" />`;
    out += `<path d="M ${cx - 4} ${cy - R - 11} Q ${cx} ${cy - R - 5} ${cx + 4} ${cy - R - 11}" fill="none" stroke="#475569" stroke-width="1.3" />`;
    const br = Math.max(3.6, R * 0.18);
    for (let i = 0; i < count; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / count;
      const bx = cx + R * Math.cos(a), by = cy + R * Math.sin(a);
      out += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${br.toFixed(1)}" fill="${cols[i % cols.length]}" stroke="#1e293b" stroke-width="1.1" />`;
    }
    return out;
  }

  function goStone(cx, cy, r, color) {
    const isBlack = color !== 'white';
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${isBlack ? '#1e293b' : '#f8fafc'}" stroke="#0f172a" stroke-width="1.2" />` +
           `<ellipse cx="${cx - r * 0.28}" cy="${cy - r * 0.28}" rx="${r * 0.25}" ry="${r * 0.14}" transform="rotate(-30 ${cx - r * 0.28} ${cy - r * 0.28})" fill="#ffffff" opacity="${isBlack ? 0.45 : 0.9}" />`;
  }

  const B2Core = {
    esc, haloText, wrapSvg,
    box3D, cylV3D, cylH3D, sphere3D,
    flatIcon, tenRod, unitCube, beadNecklace, goStone
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  api._b2 = B2Core;
  root.PT = api;
  if (hostModule) hostModule.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    root.PT = root.PT || {};
    root.PT.manifest = root.PT.manifest || Object.create(null);
    root.PT.tools = root.PT.tools || Object.create(null);
    root.PT.aliases = root.PT.aliases || Object.create(null);
  })();
  // --- TPL_IMG_0001 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0001 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0001',
    img_ids: ['IMG_0001'],
    strategy: 'A_테마교체',
    defaultParams: { items: [{kind:'drum',color:'#ef4444'},{kind:'cymbal'},{kind:'recorder',color:'#3b82f6'},{kind:'drum',color:'#ef4444'},{kind:'cymbal'},{kind:'drum',color:'#ef4444'}] },
    variationParams: { items: [{kind:'bell'},{kind:'drum',color:'#10b981'},{kind:'bell'},{kind:'cymbal'},{kind:'bell'}] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const items = params.items || [];
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + items.length * sz + Math.max(0, items.length - 1) * gap;
    const h = pad * 2 + sz;
    let body = '';
    items.forEach((it, i) => {
      const cx = pad + i * (sz + gap) + sz / 2;
      const cy = pad + sz / 2;
      body += PT.drawIcon(it.kind, cx, cy, sz, { color: it.color, color2: it.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0002 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0002 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0002',
    img_ids: ['IMG_0002'],
    strategy: 'B_기하단순화',
    defaultParams: { values: [5, 5, 5, 5, 5], size: 46, bg: '#f8fafc' },
    variationParams: { values: [3, 3, 3, 3], size: 46, bg: '#fef9c3' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [];
    const sz = params.size || 46;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + vals.length * sz + Math.max(0, vals.length - 1) * gap;
    const h = pad * 2 + sz;
    let body = '';
    vals.forEach((v, i) => {
      const x = pad + i * (sz + gap);
      body += PT.drawDieFace(x, pad, sz, v, {
        bg: params.bg || '#ffffff',
        stroke: params.stroke || '#1e293b',
        pipColor: params.pipColor || '#1e293b'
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0003 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0003 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0003',
    img_ids: ['IMG_0003'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'ruler', size: 86 },
    variationParams: { kind: 'eraser', color: '#3b82f6', size: 86 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const sz = params.size || 88;
    const pad = 18;
    const w = sz + pad * 2;
    const h = sz + pad * 2;
    const body = PT.drawIcon(params.kind, w / 2, h / 2, sz, { color: params.color, color2: params.color2 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0004 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0004 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0004',
    img_ids: ['IMG_0004'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'stool', color2: '#f59e0b', size: 88 },
    variationParams: { kind: 'stool', color2: '#38bdf8', size: 88 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const sz = params.size || 88;
    const pad = 18;
    const w = sz + pad * 2;
    const h = sz + pad * 2;
    const body = PT.drawIcon(params.kind, w / 2, h / 2, sz, { color: params.color, color2: params.color2 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0005 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0005 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0005',
    img_ids: ['IMG_0005'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'speaker', size: 88 },
    variationParams: { kind: 'bell', size: 88 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const sz = params.size || 88;
    const pad = 18;
    const w = sz + pad * 2;
    const h = sz + pad * 2;
    const body = PT.drawIcon(params.kind, w / 2, h / 2, sz, { color: params.color, color2: params.color2 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0006 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0006 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0006',
    img_ids: ['IMG_0006'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'tablet', size: 88 },
    variationParams: { kind: 'ruler', size: 88 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const sz = params.size || 88;
    const pad = 18;
    const w = sz + pad * 2;
    const h = sz + pad * 2;
    const body = PT.drawIcon(params.kind, w / 2, h / 2, sz, { color: params.color, color2: params.color2 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0007 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0007 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0007',
    img_ids: ['IMG_0007'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'hat', color: '#38bdf8', color2: '#0284c7', size: 88 },
    variationParams: { kind: 'hat', color: '#f472b6', color2: '#db2777', size: 88 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const sz = params.size || 88;
    const pad = 18;
    const w = sz + pad * 2;
    const h = sz + pad * 2;
    const body = PT.drawIcon(params.kind, w / 2, h / 2, sz, { color: params.color, color2: params.color2 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0008 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0008 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0008',
    img_ids: ['IMG_0008'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'magnifier', size: 88 },
    variationParams: { kind: 'pinwheel', color: '#3b82f6', color2: '#facc15', size: 88 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const sz = params.size || 88;
    const pad = 18;
    const w = sz + pad * 2;
    const h = sz + pad * 2;
    const body = PT.drawIcon(params.kind, w / 2, h / 2, sz, { color: params.color, color2: params.color2 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0009 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0009 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0009',
    img_ids: ['IMG_0009'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'mug', color: '#f97316', size: 88 },
    variationParams: { kind: 'mug', color: '#10b981', size: 88 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const sz = params.size || 88;
    const pad = 18;
    const w = sz + pad * 2;
    const h = sz + pad * 2;
    const body = PT.drawIcon(params.kind, w / 2, h / 2, sz, { color: params.color, color2: params.color2 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0010 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0010 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0010',
    img_ids: ['IMG_0010'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'potted_plant', size: 88 },
    variationParams: { kind: 'tulip', color: '#ec4899', size: 88 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const sz = params.size || 88;
    const pad = 18;
    const w = sz + pad * 2;
    const h = sz + pad * 2;
    const body = PT.drawIcon(params.kind, w / 2, h / 2, sz, { color: params.color, color2: params.color2 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0011 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0011 (C_동형오리지널) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0011',
    img_ids: ['IMG_0011'],
    strategy: 'C_동형오리지널',
    defaultParams: { cars: 9, firstIdx: 0, numbers: ['','','','','','','','',''], label: '첫째' },
    variationParams: { cars: 7, firstIdx: 0, numbers: [5,7,3,8,1,4,9], label: '첫째' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const cars = params.cars || 9;
    const cw = 36, ch = 26, gap = 6;
    const w = 52 + cars * (cw + gap) + 16;
    const h = 88;
    let body = '';
    // Original geometric tram/locomotive head on left
    body += `<rect x="12" y="34" width="34" height="28" rx="6" fill="#334155" stroke="#0f172a" stroke-width="1.8" />`;
    body += `<rect x="18" y="40" width="14" height="10" rx="2" fill="#bae6fd" />`;
    body += `<circle cx="20" cy="66" r="5" fill="#475569" /><circle cx="38" cy="66" r="5" fill="#475569" />`;
    const palette = ['#86efac', '#fca5a5', '#93c5fd', '#e9d5ff', '#fdba74', '#fde047'];
    for (let i = 0; i < cars; i++) {
      const x = 52 + i * (cw + gap);
      body += `<line x1="${x - gap}" y1="50" x2="${x}" y2="50" stroke="#475569" stroke-width="2" />`;
      body += `<rect x="${x}" y="36" width="${cw}" height="${ch}" rx="4" fill="${palette[i % palette.length]}" stroke="#334155" stroke-width="1.5" />`;
      body += `<circle cx="${x + 9}" cy="66" r="4.5" fill="#475569" /><circle cx="${x + cw - 9}" cy="66" r="4.5" fill="#475569" />`;
      const num = params.numbers && params.numbers[i] !== undefined ? params.numbers[i] : '';
      if (num !== '') body += PT.text(x + cw / 2, 49, String(num), { fontSize: 14, weight: 'bold' });
      if (i === (params.firstIdx || 0)) {
        const cx = x + cw / 2;
        body += PT.text(cx, 14, params.label || '첫째', { fontSize: 13, weight: 'bold' });
        body += `<line x1="${cx}" y1="22" x2="${cx}" y2="33" stroke="#1e293b" stroke-width="1.5" />`;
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0012 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0012 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0012',
    img_ids: ['IMG_0012'],
    strategy: 'STD',
    defaultParams: { values: ['ㅁ','ㄴ','ㅇ','ㄹ','ㅎ','ㅋ','ㅌ'], cardW: 36, cardH: 36, gap: 6, fontSize: 18, rx: 3, fills: ['#dcfce7','#dbeafe','#fce7f3','#fef3c7','#e0e7ff','#fef9c3','#f3e8ff'], strokes: ['#4ade80','#60a5fa','#f472b6','#fbbf24','#818cf8','#facc15','#c084fc'] },
    variationParams: { values: ['ㄱ','ㄷ','ㅂ','ㅅ','ㅈ','ㅊ','ㅍ'], cardW: 36, cardH: 36, gap: 6, fontSize: 18, rx: 3, fills: ['#fef3c7','#dcfce7','#e0e7ff','#fce7f3','#dbeafe','#f3e8ff','#fef9c3'], strokes: ['#f59e0b','#22c55e','#6366f1','#ec4899','#3b82f6','#a855f7','#eab308'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [];
    const cw = params.cardW || 44;
    const ch = params.cardH || 54;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + vals.length * cw + Math.max(0, vals.length - 1) * gap;
    const h = pad * 2 + ch;
    const fills = params.fills || ['#fef08a', '#e9d5ff', '#a5f3fc', '#bfdbfe'];
    const strokes = params.strokes || ['#eab308', '#a855f7', '#06b6d4', '#3b82f6'];
    let body = '';
    vals.forEach((v, i) => {
      const x = pad + i * (cw + gap);
      body += PT.drawCard(x, pad, cw, ch, v, {
        fill: fills[i % fills.length],
        stroke: strokes[i % strokes.length],
        fontSize: params.fontSize || 24,
        rx: params.rx !== undefined ? params.rx : 6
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0013 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0013 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0013',
    img_ids: ['IMG_0013'],
    strategy: 'STD',
    defaultParams: { values: [3, 4, '', '', 7, '', 9] },
    variationParams: { values: [2, '', 4, 5, '', 7, ''] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [];
    const bw = 32, bh = 30, gap = 14;
    const w = 24 + vals.length * bw + (vals.length - 1) * gap;
    const h = 76;
    let body = `<line x1="20" y1="48" x2="${w - 20}" y2="48" stroke="#64748b" stroke-width="1.5" />`;
    vals.forEach((v, i) => {
      const x = 12 + i * (bw + gap);
      const pts = `${x},32 ${x + bw / 2},18 ${x + bw},32 ${x + bw},62 ${x},62`;
      body += `<polygon points="${pts}" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`;
      if (v !== '') body += PT.text(x + bw / 2, 47, String(v), { fontSize: 16, weight: 'bold' });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0014 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0014 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0014',
    img_ids: ['IMG_0014'],
    strategy: 'STD',
    defaultParams: { nums: [5, 7, 9, 6, 8], edges: [[0, 2]] },
    variationParams: { nums: [1, 3, 5, 2, 4], edges: [[0, 3], [3, 1]] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const w = 240, h = 210;
    const pts = [[120, 32], [196, 92], [164, 178], [76, 178], [44, 92]];
    const labelOffsets = [[0, -16], [18, 0], [16, 10], [-16, 10], [-18, 0]];
    let body = '';
    (params.edges || []).forEach(([a, b]) => {
      body += `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="#1e293b" stroke-width="1.8" />`;
    });
    pts.forEach(([x, y], i) => {
      body += `<circle cx="${x}" cy="${y}" r="3.5" fill="#111827" />`;
      const [ox, oy] = labelOffsets[i];
      body += PT.text(x + ox, y + oy, String(params.nums[i]), { fontSize: 18, serif: true });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0015 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0015 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0015',
    img_ids: ['IMG_0015'],
    strategy: 'STD',
    defaultParams: { stroke: '#1e293b', fill: 'none' },
    variationParams: { stroke: '#2563eb', fill: '#eff6ff' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const w = 240, h = 230;
    const st = params.stroke || '#1e293b';
    const fl = params.fill || 'none';
    const sw = 1.6;
    function penta(cx, cy, r) { return PT.polyPoints(cx, cy, r, 5, -90); }
    let body = '';
    // 1. Top center pentagon
    body += `<polygon points="${penta(120, 42, 28)}" fill="${fl}" stroke="${st}" stroke-width="${sw}" />`;
    // 2. Mid left pentagon with horizontal midline
    body += `<polygon points="${penta(64, 114, 28)}" fill="${fl}" stroke="${st}" stroke-width="${sw}" />`;
    body += `<line x1="37" y1="105" x2="91" y2="105" stroke="${st}" stroke-width="${sw}" />`;
    // 3. Mid right pentagon with diagonal
    body += `<polygon points="${penta(176, 114, 28)}" fill="${fl}" stroke="${st}" stroke-width="${sw}" />`;
    body += `<line x1="176" y1="86" x2="159" y2="137" stroke="${st}" stroke-width="${sw}" />`;
    body += `<line x1="176" y1="86" x2="193" y2="137" stroke="${st}" stroke-width="${sw}" />`;
    // 4. Bottom left 5-point star
    body += `<polygon points="${PT.starPoints(64, 188, 28, 11, 5, -90)}" fill="${fl}" stroke="${st}" stroke-width="${sw}" />`;
    // 5. Bottom right pentagon with inner triangle
    const p5 = [];
    for (let i = 0; i < 5; i++) {
      const a = (-90 + i * 72) * Math.PI / 180;
      p5.push([176 + 28 * Math.cos(a), 188 + 28 * Math.sin(a)]);
    }
    body += `<polygon points="${p5.map(p => p.map(PT.fmt).join(',')).join(' ')}" fill="${fl}" stroke="${st}" stroke-width="${sw}" />`;
    body += `<polygon points="${PT.fmt(p5[0][0])},${PT.fmt(p5[0][1])} ${PT.fmt(p5[2][0])},${PT.fmt(p5[2][1])} ${PT.fmt(p5[3][0])},${PT.fmt(p5[3][1])}" fill="none" stroke="${st}" stroke-width="${sw}" />`;
    body += `<line x1="${PT.fmt(p5[4][0])}" y1="${PT.fmt(p5[4][1])}" x2="${PT.fmt(p5[1][0])}" y2="${PT.fmt(p5[1][1])}" stroke="${st}" stroke-width="${sw}" />`;
    return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0016 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0016 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0016',
    img_ids: ['IMG_0016'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'tumbler', count: 3, color: '#38bdf8', size: 56 },
    variationParams: { kind: 'tumbler', count: 5, color: '#a78bfa', size: 52 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0017 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0017 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0017',
    img_ids: ['IMG_0017'],
    strategy: 'B_기하단순화',
    defaultParams: { kind: 'plate_flat', count: 1, size: 96 },
    variationParams: { kind: 'plate_flat', count: 2, size: 74 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0018 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0018 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0018',
    img_ids: ['IMG_0018'],
    strategy: 'A_테마교체',
    defaultParams: { leftKind: 'star_badge', leftColor: '#facc15', leftCount: 5, rightKind: 'marble', rightColor: '#38bdf8', rightCount: 10 },
    variationParams: { leftKind: 'star_badge', leftColor: '#fb7185', leftCount: 4, rightKind: 'marble', rightColor: '#4ade80', rightCount: 8 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const lCnt = params.leftCount || 5;
    const rCnt = params.rightCount || 10;
    const rCols = Math.ceil(rCnt / 2);
    const w = 16 + lCnt * 36 + 24 + rCols * 28 + 16;
    const h = 84;
    let body = '';
    for (let i = 0; i < lCnt; i++) {
      body += PT.drawIcon(params.leftKind, 34 + i * 36, 42, 32, { color: params.leftColor });
    }
    const rx0 = 16 + lCnt * 36 + 24;
    for (let i = 0; i < rCnt; i++) {
      const r = Math.floor(i / rCols);
      const c = i % rCols;
      body += PT.drawIcon(params.rightKind, rx0 + c * 28 + 12, 27 + r * 30, 24, { color: params.rightColor });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0019 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0019 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0019',
    img_ids: ['IMG_0019'],
    strategy: 'A_테마교체',
    defaultParams: { kindA: 'leaf', colorA: '#22c55e', countA: 8, kindB: 'acorn', countB: 6 },
    variationParams: { kindA: 'clover', countA: 5, kindB: 'gem', colorB: '#38bdf8', countB: 7 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const total = (params.countA || 8) + (params.countB || 6);
    const cols = 7;
    const w = 290, h = 110;
    const slots = [];
    for (let i = 0; i < 14; i++) {
      const r = Math.floor(i / cols), c = i % cols;
      slots.push([30 + c * 38 + ((r % 2) * 10 - 5), 32 + r * 44 + ((c % 2) * 8 - 4)]);
    }
    // Deterministic interleave
    const kinds = [];
    let a = params.countA || 8, b = params.countB || 6;
    while (a > 0 || b > 0) {
      if (a > 0) { kinds.push('A'); a--; }
      if (b > 0) { kinds.push('B'); b--; }
    }
    let body = '';
    kinds.forEach((k, i) => {
      if (i >= slots.length) return;
      const [cx, cy] = slots[i];
      if (k === 'A') body += PT.drawIcon(params.kindA, cx, cy, 34, { color: params.colorA });
      else body += PT.drawIcon(params.kindB, cx, cy, 34, { color: params.colorB });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0020 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0020 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0020',
    img_ids: ['IMG_0020'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'pinwheel', count: 2, colors: ['#22c55e', '#f97316'], color2: '#facc15', size: 58 },
    variationParams: { kind: 'pinwheel', count: 3, colors: ['#3b82f6', '#ec4899', '#10b981'], color2: '#fde047', size: 54 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0021 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0021 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0021',
    img_ids: ['IMG_0021'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'pinwheel', count: 4, colors: ['#f97316', '#22c55e'], color2: '#facc15', size: 52 },
    variationParams: { kind: 'kite', count: 5, colors: ['#3b82f6', '#f59e0b'], size: 48 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0022 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0022 (C_동형오리지널) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0022',
    img_ids: ['IMG_0022'],
    strategy: 'C_동형오리지널',
    defaultParams: { pairs: [{top:'일곱',bot:'7'},{top:'넷',bot:'4'},{top:'여덟',bot:'㉠'},{top:'하나',bot:'1'}] },
    variationParams: { pairs: [{top:'다섯',bot:'5'},{top:'아홉',bot:'9'},{top:'셋',bot:'㉠'},{top:'둘',bot:'2'}] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const pairs = params.pairs || [];
    const cw = 58, gap = 12;
    const w = 24 + pairs.length * cw + (pairs.length - 1) * gap;
    const h = 112;
    let body = '';
    pairs.forEach((p, i) => {
      const x = 12 + i * (cw + gap);
      body += PT.drawCard(x, 14, cw, 34, p.top, { fill: '#fef3c7', stroke: '#d97706', fontSize: 15 });
      body += `<line x1="${x + cw / 2}" y1="48" x2="${x + cw / 2}" y2="62" stroke="#94a3b8" stroke-width="1.5" />`;
      body += PT.drawCard(x + 11, 62, 36, 36, p.bot, { fill: '#ffffff', stroke: '#475569', fontSize: 16 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0023 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0023 (C_동형오리지널) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0023',
    img_ids: ['IMG_0023'],
    strategy: 'C_동형오리지널',
    defaultParams: { names: ['형석','소연','민호','정우','경희','서준','철우','고은','상민'] },
    variationParams: { names: ['지민','하은','도윤','서연','시우','지아','예준'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const names = params.names || [];
    const cw = 34, gap = 4;
    const w = 20 + names.length * cw + (names.length - 1) * gap;
    const h = 84;
    const colors = ['#93c5fd','#fbcfe8','#a7f3d0','#fde047','#ddd6fe','#fed7aa'];
    let body = '';
    names.forEach((nm, i) => {
      const cx = 10 + i * (cw + gap) + cw / 2;
      const col = colors[i % colors.length];
      // Clean geometric mini-avatar (circle head + rounded shoulders)
      body += `<circle cx="${cx}" cy="22" r="9" fill="${col}" stroke="#334155" stroke-width="1.4" />`;
      body += `<path d="M${cx - 11} 48 Q${cx - 11} 33 ${cx} 33 Q${cx + 11} 33 ${cx + 11} 48 Z" fill="${col}" stroke="#334155" stroke-width="1.4" />`;
      body += PT.text(cx, 66, nm, { fontSize: 11, weight: 'bold' });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0024 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0024 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0024',
    img_ids: ['IMG_0024'],
    strategy: 'A_테마교체',
    defaultParams: { items: [{kind:'star_badge',label:'별',color:'#facc15'},{kind:'marble',label:'구슬',color:'#f472b6'},{kind:'gem',label:'보석',color:'#38bdf8'},{kind:'clover',label:'네잎',color:'#4ade80'},{kind:'tulip',label:'튤립',color:'#fb7185'},{kind:'acorn',label:'도토리'},{kind:'leaf',label:'나뭇잎',color:'#22c55e'}], size: 38, gap: 10 },
    variationParams: { items: [{kind:'cookie',label:'쿠키'},{kind:'macaron',label:'마카롱',color:'#ec4899'},{kind:'lollipop',label:'사탕',color:'#ef4444'},{kind:'orange',label:'오렌지'},{kind:'bell',label:'방울'},{kind:'pinwheel',label:'바람개비',color:'#3b82f6'}], size: 40, gap: 12 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const items = params.items || [];
    const sz = params.size || 44;
    const gap = params.gap || 16;
    const pad = 18;
    const w = pad * 2 + items.length * sz + Math.max(0, items.length - 1) * gap;
    const h = pad * 2 + sz + 24;
    let body = '';
    items.forEach((it, i) => {
      const cx = pad + i * (sz + gap) + sz / 2;
      const cy = pad + sz / 2;
      body += PT.drawIcon(it.kind, cx, cy, sz, { color: it.color, color2: it.color2 });
      body += PT.text(cx, pad + sz + 14, it.label, { fontSize: 13, weight: 'bold' });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0025 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0025 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0025',
    img_ids: ['IMG_0025'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'ruler', count: 9, size: 32, gap: 6 },
    variationParams: { kind: 'eraser', count: 7, color: '#a78bfa', size: 36, gap: 8 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0026 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0026 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0026',
    img_ids: ['IMG_0026'],
    strategy: 'STD',
    defaultParams: { center: 5 },
    variationParams: { center: 7 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const w = 260, h = 105;
    let body = '';
    body += PT.text(50, 22, '1 작은 수', { fontSize: 14, weight: 'bold' });
    body += PT.text(210, 22, '1 큰 수', { fontSize: 14, weight: 'bold' });
    body += `<line x1="72" y1="62" x2="112" y2="62" stroke="#475569" stroke-width="1.8" />`;
    body += `<line x1="148" y1="62" x2="188" y2="62" stroke="#475569" stroke-width="1.8" />`;
    body += PT.drawCard(28, 40, 44, 44, params.leftText || '', { fill: '#ffffff', stroke: '#334155', rx: 4 });
    body += PT.drawCard(112, 44, 36, 36, params.center, { fill: '#f8fafc', stroke: '#334155', rx: 4, fontSize: 18 });
    body += PT.drawCard(188, 40, 44, 44, params.rightText || '', { fill: '#ffffff', stroke: '#334155', rx: 4 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0027 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0027 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0027',
    img_ids: ['IMG_0027'],
    strategy: 'STD',
    defaultParams: { center: 8 },
    variationParams: { center: 4 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const w = 260, h = 105;
    let body = '';
    body += PT.text(50, 22, '1 작은 수', { fontSize: 14, weight: 'bold' });
    body += PT.text(210, 22, '1 큰 수', { fontSize: 14, weight: 'bold' });
    body += `<line x1="72" y1="62" x2="112" y2="62" stroke="#475569" stroke-width="1.8" />`;
    body += `<line x1="148" y1="62" x2="188" y2="62" stroke="#475569" stroke-width="1.8" />`;
    body += PT.drawCard(28, 40, 44, 44, params.leftText || '', { fill: '#ffffff', stroke: '#334155', rx: 4 });
    body += PT.drawCard(112, 44, 36, 36, params.center, { fill: '#f8fafc', stroke: '#334155', rx: 4, fontSize: 18 });
    body += PT.drawCard(188, 40, 44, 44, params.rightText || '', { fill: '#ffffff', stroke: '#334155', rx: 4 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0028 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0028 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0028',
    img_ids: ['IMG_0028'],
    strategy: 'STD',
    defaultParams: { values: [4, 1, 6, 0, 5, 8, 3, 2], cardW: 28, cardH: 38, gap: 6, fontSize: 17, rx: 2, fills: ['#ffffff'], strokes: ['#475569'] },
    variationParams: { values: [9, 2, 7, 1, 4, 0, 6, 3], cardW: 28, cardH: 38, gap: 6, fontSize: 17, rx: 2, fills: ['#f8fafc'], strokes: ['#2563eb'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [];
    const cw = params.cardW || 44;
    const ch = params.cardH || 54;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + vals.length * cw + Math.max(0, vals.length - 1) * gap;
    const h = pad * 2 + ch;
    const fills = params.fills || ['#fef08a', '#e9d5ff', '#a5f3fc', '#bfdbfe'];
    const strokes = params.strokes || ['#eab308', '#a855f7', '#06b6d4', '#3b82f6'];
    let body = '';
    vals.forEach((v, i) => {
      const x = pad + i * (cw + gap);
      body += PT.drawCard(x, pad, cw, ch, v, {
        fill: fills[i % fills.length],
        stroke: strokes[i % strokes.length],
        fontSize: params.fontSize || 24,
        rx: params.rx !== undefined ? params.rx : 6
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0029 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0029 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0029',
    img_ids: ['IMG_0029'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'orange', count: 6, size: 44, gap: 8 },
    variationParams: { kind: 'cookie', count: 8, size: 40, gap: 8 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0030 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0030 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0030',
    img_ids: ['IMG_0030'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'paper_boat', count: 7, cols: 4, color: '#38bdf8', size: 48, gap: 10 },
    variationParams: { kind: 'paper_boat', count: 9, cols: 5, color: '#f472b6', size: 44, gap: 8 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0031 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0031 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0031',
    img_ids: ['IMG_0031'],
    strategy: 'A_테마교체',
    defaultParams: { items: [{kind:'cookie',label:'쿠키'},{kind:'orange',label:'오렌지'},{kind:'macaron',label:'마카롱',color:'#f472b6'},{kind:'lollipop',label:'사탕',color:'#ef4444'},{kind:'tulip',label:'꽃',color:'#fb7185'},{kind:'clover',label:'풀'},{kind:'gem',label:'보석',color:'#38bdf8'}], size: 38, gap: 10 },
    variationParams: { items: [{kind:'gem',label:'보석',color:'#a855f7'},{kind:'clover',label:'풀'},{kind:'tulip',label:'꽃',color:'#f59e0b'},{kind:'lollipop',label:'사탕',color:'#3b82f6'},{kind:'macaron',label:'마카롱',color:'#22c55e'},{kind:'orange',label:'오렌지'},{kind:'cookie',label:'쿠키'}], size: 38, gap: 10 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const items = params.items || [];
    const sz = params.size || 44;
    const gap = params.gap || 16;
    const pad = 18;
    const w = pad * 2 + items.length * sz + Math.max(0, items.length - 1) * gap;
    const h = pad * 2 + sz + 24;
    let body = '';
    items.forEach((it, i) => {
      const cx = pad + i * (sz + gap) + sz / 2;
      const cy = pad + sz / 2;
      body += PT.drawIcon(it.kind, cx, cy, sz, { color: it.color, color2: it.color2 });
      body += PT.text(cx, pad + sz + 14, it.label, { fontSize: 13, weight: 'bold' });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0032 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0032 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0032',
    img_ids: ['IMG_0032'],
    strategy: 'STD',
    defaultParams: { values: [3, 4, '', 6, '', 8] },
    variationParams: { values: [2, '', 4, 5, '', 7] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [];
    const sz = 34, gap = 10;
    const w = 24 + vals.length * sz + (vals.length - 1) * gap;
    const h = 64;
    let body = `<line x1="20" y1="32" x2="${w - 20}" y2="32" stroke="#64748b" stroke-width="1.5" />`;
    vals.forEach((v, i) => {
      const x = 12 + i * (sz + gap);
      body += PT.drawCard(x, 15, sz, sz, v, { fill: '#ffffff', stroke: '#475569', rx: 2, fontSize: 16 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0033 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0033 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0033',
    img_ids: ['IMG_0033'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'clover', count: 10, cols: 5, size: 42, gap: 10 },
    variationParams: { kind: 'tulip', count: 8, cols: 4, color: '#ec4899', size: 44, gap: 10 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0034 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0034 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0034',
    img_ids: ['IMG_0034'],
    strategy: 'STD',
    defaultParams: { values: [5, 4, 7, 1, 9] },
    variationParams: { values: [2, 8, 3, 6, 4] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [];
    const r = 18, gap = 14;
    const w = 24 + vals.length * r * 2 + (vals.length - 1) * gap;
    const h = 64;
    let body = '';
    vals.forEach((v, i) => {
      const cx = 12 + r + i * (r * 2 + gap);
      body += `<circle cx="${cx}" cy="32" r="${r}" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />`;
      body += PT.text(cx, 32, String(v), { fontSize: 17, serif: true, weight: 'bold' });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0035 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0035 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0035',
    img_ids: ['IMG_0035'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'scooter', count: 2, colors: ['#10b981', '#8b5cf6'], size: 68, gap: 20 },
    variationParams: { kind: 'scooter', count: 3, colors: ['#ef4444', '#3b82f6', '#f59e0b'], size: 60, gap: 16 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0036 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0036 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0036',
    img_ids: ['IMG_0036'],
    strategy: 'STD',
    defaultParams: { kind: 'star_badge', count: 4, color: '#fef08a', size: 52, gap: 12 },
    variationParams: { kind: 'star_badge', count: 6, color: '#7dd3fc', size: 44, gap: 10 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0037 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0037 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0037',
    img_ids: ['IMG_0037'],
    strategy: 'STD',
    defaultParams: { items: [{num:4,ord:'넷째'},{num:5,ord:''},{num:6,ord:'여섯째'},{num:7,ord:''}] },
    variationParams: { items: [{num:2,ord:'둘째'},{num:3,ord:''},{num:4,ord:'넷째'},{num:5,ord:''}] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const items = params.items || [];
    const bw = 54, gap = 14;
    const w = 24 + items.length * bw + (items.length - 1) * gap;
    const h = 92;
    let body = '';
    items.forEach((it, i) => {
      const x = 12 + i * (bw + gap);
      // Flagpole + triangle flag
      body += `<line x1="${x + 12}" y1="12" x2="${x + 12}" y2="48" stroke="#334155" stroke-width="1.8" />`;
      body += `<polygon points="${x + 12},12 ${x + 48},24 ${x + 12},36" fill="#cbd5e1" stroke="#334155" stroke-width="1.3" />`;
      body += PT.text(x + 25, 24, String(it.num), { fontSize: 13, weight: 'bold' });
      body += PT.drawCard(x, 48, bw, 30, it.ord, { fill: '#ffffff', stroke: '#475569', rx: 2, fontSize: 13 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0038 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0038 (C_동형오리지널) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0038',
    img_ids: ['IMG_0038'],
    strategy: 'C_동형오리지널',
    defaultParams: { items: [{animal:'mouse',name:'쥐',color:'#cbd5e1'},{animal:'cow',name:'소',color:'#fed7aa'},{animal:'tiger',name:'호랑이',color:'#fde047'},{animal:'rabbit',name:'토끼',color:'#fbcfe8'},{animal:'dragon',name:'용',color:'#a7f3d0'},{animal:'bear',name:'뱀',color:'#bef264'},{animal:'horse',name:'말',color:'#fca5a5'}] },
    variationParams: { items: [{animal:'rabbit',name:'토끼',color:'#fbcfe8'},{animal:'tiger',name:'호랑이',color:'#fde047'},{animal:'cow',name:'소',color:'#fed7aa'},{animal:'mouse',name:'쥐',color:'#cbd5e1'},{animal:'horse',name:'말',color:'#fca5a5'},{animal:'dragon',name:'용',color:'#a7f3d0'},{animal:'bear',name:'뱀',color:'#bef264'}] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const items = params.items || [];
    const sz = 40, gap = 8;
    const w = 24 + items.length * sz + (items.length - 1) * gap;
    const h = 88;
    let body = '';
    items.forEach((it, i) => {
      const cx = 12 + i * (sz + gap) + sz / 2;
      body += PT.drawAnimalBadge(cx, 34, sz, it.animal, it.color);
      body += PT.text(cx, 72, it.name, { fontSize: 12, weight: 'bold' });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0039 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0039 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0039',
    img_ids: ['IMG_0039'],
    strategy: 'A_테마교체',
    defaultParams: { kind: 'lollipop', count: 6, color: '#ef4444', size: 46, gap: 10 },
    variationParams: { kind: 'macaron', count: 8, color: '#ec4899', size: 40, gap: 8 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const n = params.count || 1;
    const cols = params.cols || n;
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const rows = Math.ceil(n / cols);
    const w = pad * 2 + cols * sz + Math.max(0, cols - 1) * gap;
    const h = pad * 2 + rows * sz + Math.max(0, rows - 1) * gap;
    let body = '';
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const itemsInRow = (r === rows - 1 && n % cols !== 0) ? (n % cols) : cols;
      const rowOffset = ((cols - itemsInRow) * (sz + gap)) / 2;
      const cx = pad + rowOffset + c * (sz + gap) + sz / 2;
      const cy = pad + r * (sz + gap) + sz / 2;
      const col = Array.isArray(params.colors) ? params.colors[i % params.colors.length] : params.color;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: col, color2: params.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0089 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0089 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0089',
    img_ids: ['IMG_0089'],
    strategy: 'A_테마교체',
    defaultParams: { total: 8, left: 6, right: '', kind: 'tulip', color: '#ec4899' },
    variationParams: { total: 9, left: 4, right: '', kind: 'circle_token', color: '#3b82f6' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const total = params.total || 8;
    const w = Math.max(240, total * 28 + 30);
    const h = 140;
    const cx = w / 2;
    let body = '';
    const startX = cx - (total * 24) / 2 + 12;
    for (let i = 0; i < total; i++) {
      body += PT.drawIcon(params.kind, startX + i * 24, 24, 22, { color: params.color });
    }
    // Number bond split
    body += `<line x1="${cx}" y1="62" x2="${cx - 48}" y2="96" stroke="#38bdf8" stroke-width="2" />`;
    body += `<line x1="${cx}" y1="62" x2="${cx + 48}" y2="96" stroke="#38bdf8" stroke-width="2" />`;
    body += `<circle cx="${cx}" cy="54" r="14" fill="#ffffff" stroke="#38bdf8" stroke-width="2" />`;
    body += PT.text(cx, 54, String(total), { fontSize: 15, weight: 'bold' });
    body += PT.drawCard(cx - 72, 92, 48, 32, params.left, { fill: '#ffffff', stroke: '#bae6fd', rx: 6, fontSize: 16 });
    body += PT.drawCard(cx + 24, 92, 48, 32, params.right, { fill: '#ffffff', stroke: '#bae6fd', rx: 6, fontSize: 16 });
    return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0090 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0090 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0090',
    img_ids: ['IMG_0090'],
    strategy: 'A_테마교체',
    defaultParams: { leftCount: 3, rightCount: 6, kind: 'star_badge', leftColor: '#ffffff', rightColor: '#1e293b' },
    variationParams: { leftCount: 4, rightCount: 5, kind: 'square_token', leftColor: '#ffffff', rightColor: '#1e293b' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const w = 300, h = 110;
    let body = '';
    body += `<rect x="10" y="14" width="132" height="82" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.6" />`;
    body += `<rect x="158" y="14" width="132" height="82" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.6" />`;
    const drawBox = (cnt, bx, col) => {
      const cols = 3;
      const rows = Math.ceil(cnt / cols);
      for (let i = 0; i < cnt; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        const inRow = (r === rows - 1 && cnt % cols !== 0) ? (cnt % cols) : cols;
        const ox = ((cols - inRow) * 38) / 2;
        const cx = bx + 28 + ox + c * 38;
        const cy = rows === 1 ? 55 : (37 + r * 36);
        body += PT.drawIcon(params.kind, cx, cy, 30, { color: col });
      }
    };
    drawBox(params.leftCount || 3, 10, params.leftColor);
    drawBox(params.rightCount || 6, 158, params.rightColor);
    return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0091 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0091 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0091',
    img_ids: ['IMG_0091'],
    strategy: 'STD',
    defaultParams: { left: 5, right: 2 },
    variationParams: { left: 4, right: 3 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    return PT.svgWrap(220, 100, PT.drawDomino(20, 16, 180, 68, params.left, params.right));
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0092 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0092 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0092',
    img_ids: ['IMG_0092'],
    strategy: 'A_테마교체',
    defaultParams: { total: 9, take: 5, kind: 'marble', color: '#38bdf8' },
    variationParams: { total: 8, take: 3, kind: 'star_badge', color: '#facc15' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const total = params.total || 9;
    const take = params.take || 5;
    const sz = 36;
    const gap = 8;
    const padX = 24;
    const innerW = total * sz + (total - 1) * gap;
    const w = innerW + padX * 2 + 20;
    const h = 110;
    const boxY = 42;
    let body = `<rect x="14" y="${boxY}" width="${PT.fmt(innerW + 24)}" height="52" rx="10" fill="#ffffff" stroke="#38bdf8" stroke-width="2" />`;
    for (let i = 0; i < total; i++) {
      const cx = 26 + i * (sz + gap) + sz / 2;
      const cy = boxY + 26;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: params.color, color2: params.color2 });
    }
    const takeStart = total - take;
    const tx = 26 + takeStart * (sz + gap) - 4;
    const tw = take * sz + (take - 1) * gap + 8;
    body += `<rect x="${PT.fmt(tx)}" y="${boxY + 4}" width="${PT.fmt(tw)}" height="44" rx="12" fill="none" stroke="#0284c7" stroke-width="2.2" />`;
    const ax = tx + tw / 2;
    body += `<path d="M${PT.fmt(ax)} ${boxY + 4} Q${PT.fmt(ax + 6)} 18 ${PT.fmt(ax + 24)} 12" fill="none" stroke="#0284c7" stroke-width="2.2" />`;
    body += `<polygon points="${PT.fmt(ax + 28)},10 ${PT.fmt(ax + 18)},8 ${PT.fmt(ax + 22)},18" fill="#0284c7" />`;
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0093 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0093 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0093',
    img_ids: ['IMG_0093'],
    strategy: 'STD',
    defaultParams: { start: 8, op1: '- 3', op2: '- 2', mid: '', end: '' },
    variationParams: { start: 9, op1: '- 4', op2: '- 3', mid: '', end: '' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const w = 310, h = 110;
    let body = '';
    const boxW = 54, boxH = 38;
    const xs = [20, 128, 236];
    const yBox = 56;
    // Curved arrows with operation ovals
    const ops = [
      { x1: xs[0] + boxW / 2, x2: xs[1] + boxW / 2, label: params.op1 },
      { x1: xs[1] + boxW / 2, x2: xs[2] + boxW / 2, label: params.op2 }
    ];
    ops.forEach((op) => {
      const mx = (op.x1 + op.x2) / 2;
      body += `<path d="M${PT.fmt(op.x1)} ${PT.fmt(yBox)} Q${PT.fmt(mx)} 12 ${PT.fmt(op.x2 - 4)} ${PT.fmt(yBox - 6)}" fill="none" stroke="#84cc16" stroke-width="2.2" />`;
      body += `<polygon points="${PT.fmt(op.x2 - 4)},${PT.fmt(yBox - 2)} ${PT.fmt(op.x2 - 11)},${PT.fmt(yBox - 10)} ${PT.fmt(op.x2 - 1)},${PT.fmt(yBox - 12)}" fill="#84cc16" />`;
      body += `<ellipse cx="${PT.fmt(mx)}" cy="26" rx="28" ry="14" fill="#fecdd3" stroke="#f43f5e" stroke-width="1.2" />`;
      body += PT.text(mx, 26, op.label, { fontSize: 15, weight: 'bold', fill: '#1e293b' });
    });
    body += PT.drawCard(xs[0], yBox, boxW, boxH, params.start, { fill: '#ffffff', stroke: '#f59e0b', rx: 4, fontSize: 18 });
    body += PT.drawCard(xs[1], yBox, boxW, boxH, params.mid || '', { fill: '#ffffff', stroke: '#3b82f6', rx: 4, fontSize: 18 });
    body += PT.drawCard(xs[2], yBox, boxW, boxH, params.end || '', { fill: '#ffffff', stroke: '#3b82f6', rx: 4, fontSize: 18 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0094 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0094 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0094',
    img_ids: ['IMG_0094'],
    strategy: 'A_테마교체',
    defaultParams: { top: 3, bot: 4, kind: 'paper_boat', color: '#38bdf8' },
    variationParams: { top: 2, bot: 5, kind: 'leaf', color: '#22c55e' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const top = params.top || 3, bot = params.bot || 4, sum = top + bot;
    const w = 356, h = 130;
    let body = '';
    // Left top box
    body += `<rect x="12" y="16" width="110" height="40" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`;
    for (let i = 0; i < top; i++) body += PT.drawIcon(params.kind, 28 + i * 22, 36, 20, { color: params.color });
    body += PT.drawCard(122, 16, 30, 40, top, { fill: '#f8fafc', stroke: '#334155', rx: 0, fontSize: 16 });
    // Left bot box
    body += `<rect x="12" y="74" width="110" height="40" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`;
    for (let i = 0; i < bot; i++) body += PT.drawIcon(params.kind, 28 + i * 22, 94, 20, { color: params.color });
    body += PT.drawCard(122, 74, 30, 40, bot, { fill: '#f8fafc', stroke: '#334155', rx: 0, fontSize: 16 });
    // Arrows
    body += `<line x1="152" y1="36" x2="196" y2="62" stroke="#1e293b" stroke-width="1.5" />`;
    body += `<line x1="152" y1="94" x2="196" y2="68" stroke="#1e293b" stroke-width="1.5" />`;
    body += `<polygon points="200,65 190,59 192,69" fill="#1e293b" />`;
    // Right combined box + blank card
    body += `<rect x="200" y="34" width="110" height="62" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`;
    for (let i = 0; i < sum; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      body += PT.drawIcon(params.kind, 214 + c * 20, 50 + r * 28, 18, { color: params.color });
    }
    body += PT.drawCard(310, 34, 34, 62, '□', { fill: '#fef9c3', stroke: '#334155', rx: 0, fontSize: 18 });
    return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0095 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0095 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0095',
    img_ids: ['IMG_0095'],
    strategy: 'A_테마교체',
    defaultParams: { total: 6, left: 3, right: 3, kind: 'leaf', color: '#22c55e' },
    variationParams: { total: 8, left: 4, right: 4, kind: 'gem', color: '#38bdf8' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const total = params.total || 6, left = params.left || 3, right = params.right || 3;
    const w = 310, h = 135;
    let body = '';
    // Left side: object split
    body += `<rect x="44" y="12" width="96" height="44" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`;
    for (let i = 0; i < total; i++) {
      const r = Math.floor(i / 4), c = i % 4;
      body += PT.drawIcon(params.kind, 60 + c * 20, 24 + r * 20, 18, { color: params.color });
    }
    body += `<line x1="76" y1="56" x2="48" y2="82" stroke="#1e293b" stroke-width="1.5" />`;
    body += `<line x1="108" y1="56" x2="136" y2="82" stroke="#1e293b" stroke-width="1.5" />`;
    body += `<rect x="8" y="82" width="78" height="44" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`;
    for (let i = 0; i < left; i++) {
      const r = Math.floor(i / 4), c = i % 4;
      body += PT.drawIcon(params.kind, 20 + c * 18, 94 + r * 19, 15, { color: params.color });
    }
    body += `<rect x="98" y="82" width="78" height="44" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`;
    for (let i = 0; i < right; i++) {
      const r = Math.floor(i / 4), c = i % 4;
      body += PT.drawIcon(params.kind, 110 + c * 18, 94 + r * 19, 15, { color: params.color });
    }
    // Right side: number split
    body += PT.drawCard(226, 16, 36, 36, total, { fill: '#ffffff', stroke: '#334155', rx: 2, fontSize: 18 });
    body += `<line x1="236" y1="52" x2="212" y2="82" stroke="#1e293b" stroke-width="1.5" />`;
    body += `<line x1="252" y1="52" x2="276" y2="82" stroke="#1e293b" stroke-width="1.5" />`;
    body += PT.drawCard(194, 82, 36, 36, params.leftLabel || '', { fill: '#ffffff', stroke: '#334155', rx: 2 });
    body += PT.drawCard(258, 82, 36, 36, params.rightLabel || '', { fill: '#ffffff', stroke: '#334155', rx: 2 });
    return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0096 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0096 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0096',
    img_ids: ['IMG_0096'],
    strategy: 'A_테마교체',
    defaultParams: { counts: [2, 2], kind: 'acorn' },
    variationParams: { counts: [1, 3], kind: 'cookie' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const counts = params.counts || [2, 2];
    const w = 260, h = 135;
    let body = '';
    counts.forEach((cnt, idx) => {
      const bx = 20 + idx * 120;
      // Clean geometric basket/tray
      body += `<path d="M${bx} 36 L${bx + 100} 36 L${bx + 88} 122 Q${bx + 50} 130 ${bx + 12} 122 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />`;
      body += `<rect x="${bx - 4}" y="28" width="108" height="9" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" />`;
      const sz = 22;
      for (let i = 0; i < cnt; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const colsInRow = (cnt === 1 || (cnt % 2 === 1 && row === Math.floor(cnt / 2))) ? 1 : 2;
        const cx = bx + 50 + (colsInRow === 1 ? 0 : (col === 0 ? -16 : 16));
        const cy = 104 - row * 24;
        body += PT.drawIcon(params.kind, cx, cy, sz, { color: params.color });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0097 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0097 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0097',
    img_ids: ['IMG_0097'],
    strategy: 'A_테마교체',
    defaultParams: { counts: [1, 3], kind: 'acorn' },
    variationParams: { counts: [2, 2], kind: 'cookie' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const counts = params.counts || [2, 2];
    const w = 260, h = 135;
    let body = '';
    counts.forEach((cnt, idx) => {
      const bx = 20 + idx * 120;
      // Clean geometric basket/tray
      body += `<path d="M${bx} 36 L${bx + 100} 36 L${bx + 88} 122 Q${bx + 50} 130 ${bx + 12} 122 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />`;
      body += `<rect x="${bx - 4}" y="28" width="108" height="9" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" />`;
      const sz = 22;
      for (let i = 0; i < cnt; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const colsInRow = (cnt === 1 || (cnt % 2 === 1 && row === Math.floor(cnt / 2))) ? 1 : 2;
        const cx = bx + 50 + (colsInRow === 1 ? 0 : (col === 0 ? -16 : 16));
        const cy = 104 - row * 24;
        body += PT.drawIcon(params.kind, cx, cy, sz, { color: params.color });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0098 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0098 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0098',
    img_ids: ['IMG_0098'],
    strategy: 'A_테마교체',
    defaultParams: { counts: [3, 3], kind: 'acorn' },
    variationParams: { counts: [2, 4], kind: 'cookie' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const counts = params.counts || [2, 2];
    const w = 260, h = 135;
    let body = '';
    counts.forEach((cnt, idx) => {
      const bx = 20 + idx * 120;
      // Clean geometric basket/tray
      body += `<path d="M${bx} 36 L${bx + 100} 36 L${bx + 88} 122 Q${bx + 50} 130 ${bx + 12} 122 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />`;
      body += `<rect x="${bx - 4}" y="28" width="108" height="9" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" />`;
      const sz = 22;
      for (let i = 0; i < cnt; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const colsInRow = (cnt === 1 || (cnt % 2 === 1 && row === Math.floor(cnt / 2))) ? 1 : 2;
        const cx = bx + 50 + (colsInRow === 1 ? 0 : (col === 0 ? -16 : 16));
        const cy = 104 - row * 24;
        body += PT.drawIcon(params.kind, cx, cy, sz, { color: params.color });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0099 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0099 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0099',
    img_ids: ['IMG_0099'],
    strategy: 'A_테마교체',
    defaultParams: { items: [{kind:'tulip',color:'#ec4899'},{kind:'tulip',color:'#ec4899'},{kind:'tulip',color:'#ec4899'},{kind:'clover'},{kind:'clover'},{kind:'clover'},{kind:'clover'},{kind:'clover'}], size: 36, gap: 6 },
    variationParams: { items: [{kind:'tulip',color:'#3b82f6'},{kind:'tulip',color:'#3b82f6'},{kind:'tulip',color:'#3b82f6'},{kind:'tulip',color:'#3b82f6'},{kind:'clover'},{kind:'clover'},{kind:'clover'}], size: 36, gap: 6 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const items = params.items || [];
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + items.length * sz + Math.max(0, items.length - 1) * gap;
    const h = pad * 2 + sz;
    let body = '';
    items.forEach((it, i) => {
      const cx = pad + i * (sz + gap) + sz / 2;
      const cy = pad + sz / 2;
      body += PT.drawIcon(it.kind, cx, cy, sz, { color: it.color, color2: it.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0100 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0100 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0100',
    img_ids: ['IMG_0100'],
    strategy: 'STD',
    defaultParams: { values: [5, 3, 1, 6], size: 48, bg: '#ea580c', stroke: '#c2410c', pipColor: '#ffffff' },
    variationParams: { values: [4, 2, 6, 3], size: 48, bg: '#2563eb', stroke: '#1d4ed8', pipColor: '#ffffff' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [];
    const sz = params.size || 46;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + vals.length * sz + Math.max(0, vals.length - 1) * gap;
    const h = pad * 2 + sz;
    let body = '';
    vals.forEach((v, i) => {
      const x = pad + i * (sz + gap);
      body += PT.drawDieFace(x, pad, sz, v, {
        bg: params.bg || '#ffffff',
        stroke: params.stroke || '#1e293b',
        pipColor: params.pipColor || '#1e293b'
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0101 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0101 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0101',
    img_ids: ['IMG_0101'],
    strategy: 'A_테마교체',
    defaultParams: { total: 5, take: 2, kind: 'gem', color: '#a855f7' },
    variationParams: { total: 6, take: 2, kind: 'gem', color: '#38bdf8' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const total = params.total || 9;
    const take = params.take || 5;
    const sz = 36;
    const gap = 8;
    const padX = 24;
    const innerW = total * sz + (total - 1) * gap;
    const w = innerW + padX * 2 + 20;
    const h = 110;
    const boxY = 42;
    let body = `<rect x="14" y="${boxY}" width="${PT.fmt(innerW + 24)}" height="52" rx="10" fill="#ffffff" stroke="#38bdf8" stroke-width="2" />`;
    for (let i = 0; i < total; i++) {
      const cx = 26 + i * (sz + gap) + sz / 2;
      const cy = boxY + 26;
      body += PT.drawIcon(params.kind, cx, cy, sz, { color: params.color, color2: params.color2 });
    }
    const takeStart = total - take;
    const tx = 26 + takeStart * (sz + gap) - 4;
    const tw = take * sz + (take - 1) * gap + 8;
    body += `<rect x="${PT.fmt(tx)}" y="${boxY + 4}" width="${PT.fmt(tw)}" height="44" rx="12" fill="none" stroke="#0284c7" stroke-width="2.2" />`;
    const ax = tx + tw / 2;
    body += `<path d="M${PT.fmt(ax)} ${boxY + 4} Q${PT.fmt(ax + 6)} 18 ${PT.fmt(ax + 24)} 12" fill="none" stroke="#0284c7" stroke-width="2.2" />`;
    body += `<polygon points="${PT.fmt(ax + 28)},10 ${PT.fmt(ax + 18)},8 ${PT.fmt(ax + 22)},18" fill="#0284c7" />`;
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0102 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0102 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0102',
    img_ids: ['IMG_0102'],
    strategy: 'A_테마교체',
    defaultParams: { visible: 8, kind: 'marble', color: '#4ade80' },
    variationParams: { visible: 6, kind: 'marble', color: '#38bdf8' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vis = params.visible || 8;
    const w = 120 + vis * 24;
    const h = 90;
    let body = '';
    // String
    body += `<line x1="90" y1="50" x2="${w - 16}" y2="50" stroke="#94a3b8" stroke-width="1.8" />`;
    // Clean geometric pouch on left
    body += `<path d="M22 28 Q54 18 82 32 L98 28 L98 68 L82 64 Q54 78 22 68 Q12 48 22 28 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.8" />`;
    body += `<line x1="78" y1="30" x2="78" y2="66" stroke="#b45309" stroke-width="2.5" />`;
    for (let i = 0; i < vis; i++) {
      body += PT.drawIcon(params.kind, 108 + i * 24, 50, 20, { color: params.color });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0103 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0103 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0103',
    img_ids: ['IMG_0103'],
    strategy: 'STD',
    defaultParams: { values: [2, 5], size: 54, bg: '#1e3a5f', stroke: '#0f172a', pipColor: '#ffffff', gap: 18 },
    variationParams: { values: [4, 3], size: 54, bg: '#0f766e', stroke: '#134e4a', pipColor: '#ffffff', gap: 18 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [];
    const sz = params.size || 46;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + vals.length * sz + Math.max(0, vals.length - 1) * gap;
    const h = pad * 2 + sz;
    let body = '';
    vals.forEach((v, i) => {
      const x = pad + i * (sz + gap);
      body += PT.drawDieFace(x, pad, sz, v, {
        bg: params.bg || '#ffffff',
        stroke: params.stroke || '#1e293b',
        pipColor: params.pipColor || '#1e293b'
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0104 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0104 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0104',
    img_ids: ['IMG_0104'],
    strategy: 'STD',
    defaultParams: { start: 2, op1: '+ 6', op2: '- 4', mid: '', end: '' },
    variationParams: { start: 3, op1: '+ 5', op2: '- 2', mid: '', end: '' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const w = 310, h = 110;
    let body = '';
    const boxW = 54, boxH = 38;
    const xs = [20, 128, 236];
    const yBox = 56;
    // Curved arrows with operation ovals
    const ops = [
      { x1: xs[0] + boxW / 2, x2: xs[1] + boxW / 2, label: params.op1 },
      { x1: xs[1] + boxW / 2, x2: xs[2] + boxW / 2, label: params.op2 }
    ];
    ops.forEach((op) => {
      const mx = (op.x1 + op.x2) / 2;
      body += `<path d="M${PT.fmt(op.x1)} ${PT.fmt(yBox)} Q${PT.fmt(mx)} 12 ${PT.fmt(op.x2 - 4)} ${PT.fmt(yBox - 6)}" fill="none" stroke="#84cc16" stroke-width="2.2" />`;
      body += `<polygon points="${PT.fmt(op.x2 - 4)},${PT.fmt(yBox - 2)} ${PT.fmt(op.x2 - 11)},${PT.fmt(yBox - 10)} ${PT.fmt(op.x2 - 1)},${PT.fmt(yBox - 12)}" fill="#84cc16" />`;
      body += `<ellipse cx="${PT.fmt(mx)}" cy="26" rx="28" ry="14" fill="#fecdd3" stroke="#f43f5e" stroke-width="1.2" />`;
      body += PT.text(mx, 26, op.label, { fontSize: 15, weight: 'bold', fill: '#1e293b' });
    });
    body += PT.drawCard(xs[0], yBox, boxW, boxH, params.start, { fill: '#ffffff', stroke: '#f59e0b', rx: 4, fontSize: 18 });
    body += PT.drawCard(xs[1], yBox, boxW, boxH, params.mid || '', { fill: '#ffffff', stroke: '#3b82f6', rx: 4, fontSize: 18 });
    body += PT.drawCard(xs[2], yBox, boxW, boxH, params.end || '', { fill: '#ffffff', stroke: '#3b82f6', rx: 4, fontSize: 18 });
    return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0105 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0105 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0105',
    img_ids: ['IMG_0105'],
    strategy: 'A_테마교체',
    defaultParams: { left: 2, right: 3, kind: 'pinwheel', color: '#38bdf8', color2: '#facc15' },
    variationParams: { left: 4, right: 2, kind: 'bell', color: '#f59e0b' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const l = params.left || 2, r = params.right || 3, sum = l + r;
    const w = 310, h = 135;
    let body = '';
    // Left side: object gather
    body += `<rect x="12" y="14" width="70" height="40" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`;
    for (let i = 0; i < l; i++) body += PT.drawIcon(params.kind, 28 + i * 20, 34, 18, { color: params.color, color2: params.color2 });
    body += `<rect x="102" y="14" width="70" height="40" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`;
    for (let i = 0; i < r; i++) body += PT.drawIcon(params.kind, 118 + i * 20, 34, 18, { color: params.color, color2: params.color2 });
    body += `<line x1="47" y1="54" x2="78" y2="82" stroke="#1e293b" stroke-width="1.5" />`;
    body += `<line x1="137" y1="54" x2="106" y2="82" stroke="#1e293b" stroke-width="1.5" />`;
    const botW = Math.max(116, sum * 20 + 18);
    const botX = Math.max(12, 92 - botW / 2);
    body += `<rect x="${PT.fmt(botX)}" y="82" width="${PT.fmt(botW)}" height="42" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`;
    for (let i = 0; i < sum; i++) body += PT.drawIcon(params.kind, botX + 16 + i * 20, 103, 18, { color: params.color, color2: params.color2 });
    // Right side: number gather
    body += PT.drawCard(194, 16, 36, 36, l, { fill: '#ffffff', stroke: '#334155', rx: 2, fontSize: 18 });
    body += PT.drawCard(258, 16, 36, 36, r, { fill: '#ffffff', stroke: '#334155', rx: 2, fontSize: 18 });
    body += `<line x1="212" y1="52" x2="236" y2="82" stroke="#1e293b" stroke-width="1.5" />`;
    body += `<line x1="276" y1="52" x2="252" y2="82" stroke="#1e293b" stroke-width="1.5" />`;
    body += PT.drawCard(226, 82, 36, 36, params.sumLabel || '', { fill: '#ffffff', stroke: '#334155', rx: 2 });
    return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0106 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0106 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0106',
    img_ids: ['IMG_0106'],
    strategy: 'A_테마교체',
    defaultParams: { left: 6, add: 2, kind: 'circle_token', leftColor: '#ffffff', addColor: '#f59e0b' },
    variationParams: { left: 5, add: 4, kind: 'star_badge', leftColor: '#e0f2fe', addColor: '#f43f5e' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const l = params.left || 6, a = params.add || 2;
    const w = 310, h = 90;
    let body = '';
    const draw2Rows = (cnt, x0, col) => {
      const cols = Math.ceil(cnt / 2);
      for (let i = 0; i < cnt; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        body += PT.drawIcon(params.kind, x0 + c * 22, 30 + r * 26, 20, { color: col });
      }
      return cols * 22;
    };
    const w1 = draw2Rows(l, 22, params.leftColor);
    const w2 = draw2Rows(a, 22 + w1 + 16, params.addColor);
    const ax = 22 + w1 + 16 + w2 + 8;
    body += PT.text(ax + 12, 43, '⇨', { fontSize: 22, weight: 'bold', fill: '#334155' });
    const rx = ax + 34;
    const w3 = draw2Rows(a, rx, params.addColor);
    draw2Rows(l, rx + w3 + 4, params.leftColor);
    return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0107 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0107 (B_기하단순화) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0107',
    img_ids: ['IMG_0107'],
    strategy: 'B_기하단순화',
    defaultParams: { left: 'hand_rock', right: 'hand_paper' },
    variationParams: { left: 'hand_paper', right: 'hand_rock' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const w = 220, h = 96;
    let body = '';
    body += PT.drawIcon(params.left, 64, 48, 66);
    body += PT.drawIcon(params.right, 156, 48, 66);
    return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0108 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0108 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0108',
    img_ids: ['IMG_0108'],
    strategy: 'STD',
    defaultParams: { values: [9, 5, 3, 4], cardW: 44, cardH: 54, gap: 12, fontSize: 24 },
    variationParams: { values: [8, 2, 6, 1], cardW: 44, cardH: 54, gap: 12, fontSize: 24 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [];
    const cw = params.cardW || 44;
    const ch = params.cardH || 54;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + vals.length * cw + Math.max(0, vals.length - 1) * gap;
    const h = pad * 2 + ch;
    const fills = params.fills || ['#fef08a', '#e9d5ff', '#a5f3fc', '#bfdbfe'];
    const strokes = params.strokes || ['#eab308', '#a855f7', '#06b6d4', '#3b82f6'];
    let body = '';
    vals.forEach((v, i) => {
      const x = pad + i * (cw + gap);
      body += PT.drawCard(x, pad, cw, ch, v, {
        fill: fills[i % fills.length],
        stroke: strokes[i % strokes.length],
        fontSize: params.fontSize || 24,
        rx: params.rx !== undefined ? params.rx : 6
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0109 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0109 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0109',
    img_ids: ['IMG_0109'],
    strategy: 'A_테마교체',
    defaultParams: { left: 4, right: 2, kind: 'marble', leftColor: '#f472b6', rightColor: '#38bdf8' },
    variationParams: { left: 3, right: 5, kind: 'star_badge', leftColor: '#facc15', rightColor: '#a855f7' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const w = 260, h = 115;
    let body = '';
    const drawJar = (cnt, x0, col) => {
      body += `<rect x="${x0}" y="22" width="100" height="78" rx="18" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2" />`;
      body += `<rect x="${x0 + 22}" y="14" width="56" height="10" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5" />`;
      const cols = Math.min(cnt, 3);
      for (let i = 0; i < cnt; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        const cx = x0 + 50 + (c - (cols - 1) / 2) * 26;
        const cy = 50 + r * 26;
        body += PT.drawIcon(params.kind, cx, cy, 22, { color: col });
      }
    };
    drawJar(params.left || 4, 18, params.leftColor);
    drawJar(params.right || 2, 142, params.rightColor);
    return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0110 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0110 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0110',
    img_ids: ['IMG_0110'],
    strategy: 'A_테마교체',
    defaultParams: { items: [{kind:'balloon',color:'#fb7185'},{kind:'balloon',color:'#fb7185'},{kind:'balloon',color:'#a3e635'},{kind:'balloon',color:'#fb7185'},{kind:'balloon',color:'#a3e635'},{kind:'balloon',color:'#fb7185'},{kind:'balloon',color:'#a3e635'}], size: 38, gap: 8 },
    variationParams: { items: [{kind:'balloon',color:'#38bdf8'},{kind:'balloon',color:'#38bdf8'},{kind:'balloon',color:'#facc15'},{kind:'balloon',color:'#38bdf8'},{kind:'balloon',color:'#facc15'},{kind:'balloon',color:'#facc15'}], size: 40, gap: 10 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const items = params.items || [];
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + items.length * sz + Math.max(0, items.length - 1) * gap;
    const h = pad * 2 + sz;
    let body = '';
    items.forEach((it, i) => {
      const cx = pad + i * (sz + gap) + sz / 2;
      const cy = pad + sz / 2;
      body += PT.drawIcon(it.kind, cx, cy, sz, { color: it.color, color2: it.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0111 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0111 (A_테마교체) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0111',
    img_ids: ['IMG_0111'],
    strategy: 'A_테마교체',
    defaultParams: { items: [{kind:'bulb_on'},{kind:'bulb_on'},{kind:'bulb_on'},{kind:'bulb_on'},{kind:'bulb_on'},{kind:'bulb_off'},{kind:'bulb_off'}], size: 38, gap: 8 },
    variationParams: { items: [{kind:'bulb_on'},{kind:'bulb_on'},{kind:'bulb_on'},{kind:'bulb_on'},{kind:'bulb_off'},{kind:'bulb_off'},{kind:'bulb_off'}], size: 38, gap: 8 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const items = params.items || [];
    const sz = params.size || 48;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + items.length * sz + Math.max(0, items.length - 1) * gap;
    const h = pad * 2 + sz;
    let body = '';
    items.forEach((it, i) => {
      const cx = pad + i * (sz + gap) + sz / 2;
      const cy = pad + sz / 2;
      body += PT.drawIcon(it.kind, cx, cy, sz, { color: it.color, color2: it.color2 });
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0112 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_0112 (STD) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: 'TPL_IMG_0112',
    img_ids: ['IMG_0112'],
    strategy: 'STD',
    defaultParams: { values: [3, 5, 7, 9], cardW: 44, cardH: 54, gap: 12, fontSize: 24, fills: ['#a5f3fc','#e9d5ff','#fecdd3','#fef08a'], strokes: ['#06b6d4','#a855f7','#f43f5e','#eab308'] },
    variationParams: { values: [1, 4, 6, 8], cardW: 44, cardH: 54, gap: 12, fontSize: 24, fills: ['#fef08a','#a5f3fc','#e9d5ff','#fecdd3'], strokes: ['#eab308','#06b6d4','#a855f7','#f43f5e'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

    const vals = params.values || [];
    const cw = params.cardW || 44;
    const ch = params.cardH || 54;
    const gap = params.gap || 12;
    const pad = 16;
    const w = pad * 2 + vals.length * cw + Math.max(0, vals.length - 1) * gap;
    const h = pad * 2 + ch;
    const fills = params.fills || ['#fef08a', '#e9d5ff', '#a5f3fc', '#bfdbfe'];
    const strokes = params.strokes || ['#eab308', '#a855f7', '#06b6d4', '#3b82f6'];
    let body = '';
    vals.forEach((v, i) => {
      const x = pad + i * (cw + gap);
      body += PT.drawCard(x, pad, cw, ch, v, {
        fill: fills[i % fills.length],
        stroke: strokes[i % strokes.length],
        fontSize: params.fontSize || 24,
        rx: params.rx !== undefined ? params.rx : 6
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

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0040 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0040 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0040',
    img_ids: ['IMG_0040'],
    strategy: 'B_기하단순화',
    defaultParams: {"kind": "beachball", "size": 86, "c1": "#fde047", "c2": "#f472b6", "c3": "#ffffff"},
    variationParams: {"kind": "beachball", "size": 86, "c1": "#93c5fd", "c2": "#fb923c", "c3": "#ffffff"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 120, h = 120;
      const body = C.flatIcon(p.kind, w / 2, h / 2, p.size || 86, { c1: p.c1, c2: p.c2, c3: p.c3 });
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0040'] = { name: 'draw_IMG_0040', version: 'draw_IMG_0040', caller: 'draw_IMG_0040', tplId: 'TPL_IMG_0040' };
  api.tools['draw_IMG_0040'] = fn;
  api['draw_IMG_0040'] = fn;
  api['TPL_IMG_0040'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0041 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0041 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0041',
    img_ids: ['IMG_0041'],
    strategy: 'STD',
    defaultParams: {"u": 64, "front": "#67e8f9", "top": "#a5f3fc", "side": "#22d3ee"},
    variationParams: {"u": 64, "front": "#93c5fd", "top": "#dbeafe", "side": "#60a5fa"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const u = p.u || 64, dx = u * 0.3, dy = -u * 0.25;
      const w = Math.round(u + dx + 36), h = Math.round(u - dy + 32);
      const x = 18, y = Math.round(16 - dy);
      const body = C.box3D(x, y, u, u, dx, dy, { front: p.front, top: p.top, side: p.side, stroke: '#0f172a' }, 1.8);
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0041'] = { name: 'draw_IMG_0041', version: 'draw_IMG_0041', caller: 'draw_IMG_0041', tplId: 'TPL_IMG_0041' };
  api.tools['draw_IMG_0041'] = fn;
  api['draw_IMG_0041'] = fn;
  api['TPL_IMG_0041'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0042 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0042 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0042',
    img_ids: ['IMG_0042'],
    strategy: 'STD',
    defaultParams: {"rx": 36, "ry": 11, "h": 58, "body": "#facc15", "top": "#fef08a"},
    variationParams: {"rx": 36, "ry": 11, "h": 58, "body": "#f472b6", "top": "#fbcfe8"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const rx = p.rx || 36, ry = p.ry || 11, ch = p.h || 58;
      const w = rx * 2 + 36, h = ch + ry * 2 + 32;
      const body = C.cylV3D(w / 2, 16 + ry, rx, ry, ch, { body: p.body, top: p.top, stroke: '#0f172a' }, 1.8);
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0042'] = { name: 'draw_IMG_0042', version: 'draw_IMG_0042', caller: 'draw_IMG_0042', tplId: 'TPL_IMG_0042' };
  api.tools['draw_IMG_0042'] = fn;
  api['draw_IMG_0042'] = fn;
  api['TPL_IMG_0042'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0043 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0043 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0043',
    img_ids: ['IMG_0043'],
    strategy: 'STD',
    defaultParams: {"r": 42, "fill": "#4ade80", "hi": "#dcfce7"},
    variationParams: {"r": 42, "fill": "#fb923c", "hi": "#ffedd5"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const r = p.r || 42, w = r * 2 + 32, h = r * 2 + 32;
      const body = C.sphere3D(w / 2, h / 2, r, { fill: p.fill, hi: p.hi, stroke: '#0f172a' }, 1.8);
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0043'] = { name: 'draw_IMG_0043', version: 'draw_IMG_0043', caller: 'draw_IMG_0043', tplId: 'TPL_IMG_0043' };
  api.tools['draw_IMG_0043'] = fn;
  api['draw_IMG_0043'] = fn;
  api['TPL_IMG_0043'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0044 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0044 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0044',
    img_ids: ['IMG_0044'],
    strategy: 'B_기하단순화',
    defaultParams: {"kind": "soccerball", "size": 90},
    variationParams: {"kind": "soccerball", "size": 82},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 120, h = 120;
      const body = C.flatIcon(p.kind, w / 2, h / 2, p.size || 86, { c1: p.c1, c2: p.c2, c3: p.c3 });
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0044'] = { name: 'draw_IMG_0044', version: 'draw_IMG_0044', caller: 'draw_IMG_0044', tplId: 'TPL_IMG_0044' };
  api.tools['draw_IMG_0044'] = fn;
  api['draw_IMG_0044'] = fn;
  api['TPL_IMG_0044'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0045 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0045 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0045',
    img_ids: ['IMG_0045'],
    strategy: 'B_기하단순화',
    defaultParams: {"kind": "gluestick", "size": 94},
    variationParams: {"kind": "gluestick", "size": 86},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 120, h = 120;
      const body = C.flatIcon(p.kind, w / 2, h / 2, p.size || 86, { c1: p.c1, c2: p.c2, c3: p.c3 });
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0045'] = { name: 'draw_IMG_0045', version: 'draw_IMG_0045', caller: 'draw_IMG_0045', tplId: 'TPL_IMG_0045' };
  api.tools['draw_IMG_0045'] = fn;
  api['draw_IMG_0045'] = fn;
  api['TPL_IMG_0045'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0046 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0046 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0046',
    img_ids: ['IMG_0046'],
    strategy: 'B_기하단순화',
    defaultParams: {"kind": "die", "size": 88},
    variationParams: {"kind": "die", "size": 80},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 120, h = 120;
      const body = C.flatIcon(p.kind, w / 2, h / 2, p.size || 86, { c1: p.c1, c2: p.c2, c3: p.c3 });
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0046'] = { name: 'draw_IMG_0046', version: 'draw_IMG_0046', caller: 'draw_IMG_0046', tplId: 'TPL_IMG_0046' };
  api.tools['draw_IMG_0046'] = fn;
  api['draw_IMG_0046'] = fn;
  api['TPL_IMG_0046'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0047 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0047 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0047',
    img_ids: ['IMG_0047'],
    strategy: 'B_기하단순화',
    defaultParams: {"kind": "toiletpaper", "size": 90},
    variationParams: {"kind": "toiletpaper", "size": 82},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 120, h = 120;
      const body = C.flatIcon(p.kind, w / 2, h / 2, p.size || 86, { c1: p.c1, c2: p.c2, c3: p.c3 });
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0047'] = { name: 'draw_IMG_0047', version: 'draw_IMG_0047', caller: 'draw_IMG_0047', tplId: 'TPL_IMG_0047' };
  api.tools['draw_IMG_0047'] = fn;
  api['draw_IMG_0047'] = fn;
  api['TPL_IMG_0047'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0048 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0048 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0048',
    img_ids: ['IMG_0048'],
    strategy: 'B_기하단순화',
    defaultParams: {"kind": "marble", "size": 84, "c1": "#60a5fa"},
    variationParams: {"kind": "marble", "size": 84, "c1": "#34d399"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 120, h = 120;
      const body = C.flatIcon(p.kind, w / 2, h / 2, p.size || 86, { c1: p.c1, c2: p.c2, c3: p.c3 });
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0048'] = { name: 'draw_IMG_0048', version: 'draw_IMG_0048', caller: 'draw_IMG_0048', tplId: 'TPL_IMG_0048' };
  api.tools['draw_IMG_0048'] = fn;
  api['draw_IMG_0048'] = fn;
  api['TPL_IMG_0048'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0049 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0049 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0049',
    img_ids: ['IMG_0049'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["microwave", "basketball", "fridge", "can_red", "drawer"], "cell": 74, "iconSize": 60},
    variationParams: {"items": ["fridge", "basketball", "drawer", "can_fruit", "microwave"], "cell": 74, "iconSize": 60},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0049'] = { name: 'draw_IMG_0049', version: 'draw_IMG_0049', caller: 'draw_IMG_0049', tplId: 'TPL_IMG_0049' };
  api.tools['draw_IMG_0049'] = fn;
  api['draw_IMG_0049'] = fn;
  api['TPL_IMG_0049'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0050 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0050 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0050',
    img_ids: ['IMG_0050'],
    strategy: 'STD',
    defaultParams: {"items": ["tallBox", "cylV", "thinBox", "flatBox", "tallBox"], "boxColor": {"front": "#4ade80", "top": "#86efac", "side": "#22c55e"}, "cylColor": {"body": "#f472b6", "top": "#fbcfe8"}},
    variationParams: {"items": ["flatBox", "tallBox", "cylV", "tallBox", "thinBox"], "boxColor": {"front": "#60a5fa", "top": "#93c5fd", "side": "#3b82f6"}, "cylColor": {"body": "#facc15", "top": "#fef08a"}},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const cell = 64, pad = 14;
      const w = pad * 2 + items.length * cell, h = 96;
      const bc = p.boxColor, cc = p.cylColor;
      const els = items.map((t, i) => {
        const cx = pad + cell * (i + 0.5), bot = h - 14;
        if (t === 'tallBox') return C.box3D(cx - 14, bot - 54, 24, 54, 8, -7, bc, 1.5);
        if (t === 'thinBox') return C.box3D(cx - 10, bot - 58, 16, 58, 7, -6, bc, 1.5);
        if (t === 'flatBox') return C.box3D(cx - 24, bot - 20, 42, 20, 10, -8, bc, 1.5);
        return C.cylV3D(cx, bot - 48, 16, 6, 46, cc, 1.5);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0050'] = { name: 'draw_IMG_0050', version: 'draw_IMG_0050', caller: 'draw_IMG_0050', tplId: 'TPL_IMG_0050' };
  api.tools['draw_IMG_0050'] = fn;
  api['draw_IMG_0050'] = fn;
  api['TPL_IMG_0050'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0051 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0051 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0051',
    img_ids: ['IMG_0051'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["globe", "cup", "drum", "volleyball", "giftbox"], "cell": 72, "iconSize": 58},
    variationParams: {"items": ["volleyball", "cup", "giftbox", "drum", "globe"], "cell": 72, "iconSize": 58},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0051'] = { name: 'draw_IMG_0051', version: 'draw_IMG_0051', caller: 'draw_IMG_0051', tplId: 'TPL_IMG_0051' };
  api.tools['draw_IMG_0051'] = fn;
  api['draw_IMG_0051'] = fn;
  api['TPL_IMG_0051'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0052 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0052 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0052',
    img_ids: ['IMG_0052'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["die", "book", "drawer", "notebook"], "cell": 76, "iconSize": 60},
    variationParams: {"items": ["book", "drawer", "die", "notebook"], "cell": 76, "iconSize": 60},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0052'] = { name: 'draw_IMG_0052', version: 'draw_IMG_0052', caller: 'draw_IMG_0052', tplId: 'TPL_IMG_0052' };
  api.tools['draw_IMG_0052'] = fn;
  api['draw_IMG_0052'] = fn;
  api['TPL_IMG_0052'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0053 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0053 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0053',
    img_ids: ['IMG_0053'],
    strategy: 'B_기하단순화',
    defaultParams: {"rows": [["book", "watermelon", "can_fruit", "bowlingball"], ["can_red", "drum", "die", "can_tuna"]], "cell": 74, "iconSize": 56},
    variationParams: {"rows": [["die", "can_red", "watermelon", "drum"], ["bowlingball", "book", "can_tuna", "can_fruit"]], "cell": 74, "iconSize": 56},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const rows = p.rows || [];
      const cell = p.cell || 74, pad = 12;
      const cols = rows[0] ? rows[0].length : 4;
      const w = pad * 2 + cols * cell, h = pad * 2 + rows.length * cell;
      const els = [];
      rows.forEach((row, r) => row.forEach((k, c) => {
        els.push(C.flatIcon(k, pad + cell * (c + 0.5), pad + cell * (r + 0.5), p.iconSize || 56));
      }));
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0053'] = { name: 'draw_IMG_0053', version: 'draw_IMG_0053', caller: 'draw_IMG_0053', tplId: 'TPL_IMG_0053' };
  api.tools['draw_IMG_0053'] = fn;
  api['draw_IMG_0053'] = fn;
  api['TPL_IMG_0053'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0054 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0054 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0054',
    img_ids: ['IMG_0054'],
    strategy: 'STD',
    defaultParams: {"cylColor": {"body": "#fde68a", "top": "#fef3c7", "cap": "#fef3c7"}, "boxColor": {"front": "#fde68a", "top": "#fef3c7", "side": "#fcd34d"}},
    variationParams: {"cylColor": {"body": "#bae6fd", "top": "#e0f2fe", "cap": "#e0f2fe"}, "boxColor": {"front": "#bae6fd", "top": "#e0f2fe", "side": "#7dd3fc"}},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 240, h = 150;
      const cc = p.cylColor, bc = p.boxColor;
      const els = [
        C.cylV3D(45, 34, 18, 7, 86, cc, 1.5),
        C.cylH3D(98, 42, 92, 8, 17, cc, 1.5),
        C.box3D(104, 96, 72, 26, 16, -12, bc, 1.5)
      ];
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0054'] = { name: 'draw_IMG_0054', version: 'draw_IMG_0054', caller: 'draw_IMG_0054', tplId: 'TPL_IMG_0054' };
  api.tools['draw_IMG_0054'] = fn;
  api['draw_IMG_0054'] = fn;
  api['TPL_IMG_0054'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0055 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0055 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0055',
    img_ids: ['IMG_0055'],
    strategy: 'STD',
    defaultParams: {"radii": [34, 14, 24], "fill": "#86efac", "hi": "#f0fdf4"},
    variationParams: {"radii": [28, 18, 36], "fill": "#93c5fd", "hi": "#eff6ff"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const rs = p.radii || [34, 14, 24];
      const w = 200, h = 140;
      const pos = [[54, 66], [148, 42], [136, 98]];
      const els = rs.map((r, i) => C.sphere3D(pos[i][0], pos[i][1], r, { fill: p.fill, hi: p.hi, stroke: '#0f172a' }, 1.5));
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0055'] = { name: 'draw_IMG_0055', version: 'draw_IMG_0055', caller: 'draw_IMG_0055', tplId: 'TPL_IMG_0055' };
  api.tools['draw_IMG_0055'] = fn;
  api['draw_IMG_0055'] = fn;
  api['TPL_IMG_0055'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0056 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0056 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0056',
    img_ids: ['IMG_0056'],
    strategy: 'STD',
    defaultParams: {"color": {"front": "#fde68a", "top": "#fef3c7", "side": "#fcd34d"}},
    variationParams: {"color": {"front": "#a7f3d0", "top": "#d1fae5", "side": "#6ee7b7"}},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 240, h = 150;
      const c = p.color;
      const els = [
        C.box3D(24, 34, 34, 88, 12, -10, c, 1.5),
        C.box3D(98, 34, 96, 22, 14, -10, c, 1.5),
        C.box3D(118, 92, 50, 32, 14, -10, c, 1.5)
      ];
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0056'] = { name: 'draw_IMG_0056', version: 'draw_IMG_0056', caller: 'draw_IMG_0056', tplId: 'TPL_IMG_0056' };
  api.tools['draw_IMG_0056'] = fn;
  api['draw_IMG_0056'] = fn;
  api['TPL_IMG_0056'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0057 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0057 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0057',
    img_ids: ['IMG_0057'],
    strategy: 'STD',
    defaultParams: {"items": ["box", "cyl", "sphere"], "ringColor": "#22d3ee"},
    variationParams: {"items": ["sphere", "box", "cyl"], "ringColor": "#818cf8"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || ['box', 'cyl', 'sphere'];
      const R = 30, gap = 12, w = 96, h = items.length * (R * 2 + gap) + gap;
      const els = items.map((t, i) => {
        const cx = w / 2, cy = gap + R + i * (R * 2 + gap);
        const cid = `clip_57_${i}`;
        let inner = '';
        if (t === 'box') inner = C.box3D(cx - 28, cy - 10, 30, 30, 12, -10, { front: '#22c55e', top: '#86efac', side: '#15803d' }, 1.4);
        else if (t === 'cyl') inner = C.cylV3D(cx - 6, cy + 4, 18, 6, 32, { body: '#f472b6', top: '#fbcfe8' }, 1.4);
        else inner = C.sphere3D(cx - 10, cy + 8, 28, { fill: '#facc15', hi: '#fef08a' }, 1.4);
        return `<defs><clipPath id="${cid}"><circle cx="${cx}" cy="${cy}" r="${R}" /></clipPath></defs>` +
               `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffffff" stroke="${p.ringColor}" stroke-width="2" />` +
               `<g clip-path="url(#${cid})">${inner}</g>` +
               `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.ringColor}" stroke-width="2" />`;
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0057'] = { name: 'draw_IMG_0057', version: 'draw_IMG_0057', caller: 'draw_IMG_0057', tplId: 'TPL_IMG_0057' };
  api.tools['draw_IMG_0057'] = fn;
  api['draw_IMG_0057'] = fn;
  api['TPL_IMG_0057'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0058 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0058 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0058',
    img_ids: ['IMG_0058'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": [{"kind": "cup", "c1": "#facc15", "c2": "#fef08a"}, {"kind": "beachball", "c1": "#facc15", "c2": "#eab308"}, "eraser", "tennisball", "can_red"], "cell": 70, "iconSize": 56},
    variationParams: {"items": ["eraser", "tennisball", "can_red", {"kind": "cup", "c1": "#60a5fa", "c2": "#bfdbfe"}, {"kind": "beachball", "c1": "#f472b6", "c2": "#fb7185"}], "cell": 70, "iconSize": 56},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0058'] = { name: 'draw_IMG_0058', version: 'draw_IMG_0058', caller: 'draw_IMG_0058', tplId: 'TPL_IMG_0058' };
  api.tools['draw_IMG_0058'] = fn;
  api['draw_IMG_0058'] = fn;
  api['TPL_IMG_0058'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0059 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0059 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0059',
    img_ids: ['IMG_0059'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["bowlingball", "pencilcase", "toiletpaper"], "cell": 82, "iconSize": 62},
    variationParams: {"items": ["pencilcase", "toiletpaper", "bowlingball"], "cell": 82, "iconSize": 62},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0059'] = { name: 'draw_IMG_0059', version: 'draw_IMG_0059', caller: 'draw_IMG_0059', tplId: 'TPL_IMG_0059' };
  api.tools['draw_IMG_0059'] = fn;
  api['draw_IMG_0059'] = fn;
  api['TPL_IMG_0059'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0060 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0060 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0060',
    img_ids: ['IMG_0060'],
    strategy: 'STD',
    defaultParams: {"legColor": {"body": "#f43f5e", "top": "#fda4af"}, "topColor": {"front": "#34d399", "top": "#6ee7b7", "side": "#10b981"}, "ballColor": {"fill": "#2563eb", "hi": "#93c5fd"}, "hammerColor": {"body": "#ef4444", "top": "#fca5a5", "cap": "#fca5a5"}, "ballOnRight": true},
    variationParams: {"legColor": {"body": "#8b5cf6", "top": "#c4b5fd"}, "topColor": {"front": "#fbbf24", "top": "#fde68a", "side": "#f59e0b"}, "ballColor": {"fill": "#10b981", "hi": "#a7f3d0"}, "hammerColor": {"body": "#f97316", "top": "#fed7aa", "cap": "#fed7aa"}, "ballOnRight": false},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 180, h = 160;
      const lc = p.legColor, tc = p.topColor, bc = p.ballColor, hc = p.hammerColor;
      const els = [
        C.cylV3D(64, 92, 8, 3, 34, lc, 1.4),
        C.cylV3D(128, 92, 8, 3, 34, lc, 1.4),
        C.cylV3D(46, 108, 8, 3, 38, lc, 1.4),
        C.cylV3D(112, 108, 8, 3, 38, lc, 1.4),
        C.box3D(36, 94, 88, 16, 26, -20, tc, 1.5)
      ];
      const bx = p.ballOnRight ? 106 : 66;
      const hx = p.ballOnRight ? 74 : 112;
      els.push(C.cylV3D(hx, 50, 8, 3, 36, hc, 1.4));
      els.push(C.cylH3D(hx - 24, 50, 26, 4, 8, hc, 1.4));
      els.push(C.sphere3D(bx, 76, 11, bc, 1.4));
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0060'] = { name: 'draw_IMG_0060', version: 'draw_IMG_0060', caller: 'draw_IMG_0060', tplId: 'TPL_IMG_0060' };
  api.tools['draw_IMG_0060'] = fn;
  api['draw_IMG_0060'] = fn;
  api['TPL_IMG_0060'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0061 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0061 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0061',
    img_ids: ['IMG_0061'],
    strategy: 'STD',
    defaultParams: {"wheelColor": {"body": "#f472b6", "cap": "#fbcfe8"}, "bodyColor": {"front": "#4ade80", "top": "#86efac", "side": "#22c55e"}, "smallCount": 2},
    variationParams: {"wheelColor": {"body": "#fbbf24", "cap": "#fef08a"}, "bodyColor": {"front": "#60a5fa", "top": "#93c5fd", "side": "#3b82f6"}, "smallCount": 1},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 240, h = 150;
      const wc = p.wheelColor, bc = p.bodyColor;
      const els = [
        C.cylH3D(32, 118, 22, 7, 13, wc, 1.4),
        C.cylH3D(88, 118, 22, 7, 13, wc, 1.4),
        C.cylH3D(144, 118, 22, 7, 13, wc, 1.4),
        C.box3D(24, 80, 148, 30, 36, -26, bc, 1.5),
        C.box3D(138, 48, 34, 32, 36, -26, bc, 1.5),
        C.box3D(48, 62, 24, 12, 14, -10, bc, 1.4)
      ];
      if ((p.smallCount || 2) >= 2) {
        els.push(C.box3D(90, 62, 24, 12, 14, -10, bc, 1.4));
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0061'] = { name: 'draw_IMG_0061', version: 'draw_IMG_0061', caller: 'draw_IMG_0061', tplId: 'TPL_IMG_0061' };
  api.tools['draw_IMG_0061'] = fn;
  api['draw_IMG_0061'] = fn;
  api['TPL_IMG_0061'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0062 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0062 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0062',
    img_ids: ['IMG_0062'],
    strategy: 'STD',
    defaultParams: {"baseColor": {"front": "#34d399", "top": "#6ee7b7", "side": "#10b981"}, "diskColor": {"body": "#facc15", "top": "#fef08a"}, "pillarColor": {"body": "#ef4444", "top": "#fca5a5"}, "ballColor": {"fill": "#2563eb", "hi": "#93c5fd"}, "pillars": 4, "balls": 2},
    variationParams: {"baseColor": {"front": "#93c5fd", "top": "#bfdbfe", "side": "#60a5fa"}, "diskColor": {"body": "#fb923c", "top": "#fed7aa"}, "pillarColor": {"body": "#a855f7", "top": "#e9d5ff"}, "ballColor": {"fill": "#ef4444", "hi": "#fecaca"}, "pillars": 3, "balls": 2},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 180, h = 150;
      const els = [
        C.box3D(26, 98, 92, 20, 34, -22, p.baseColor, 1.5),
        C.cylV3D(90, 74, 32, 10, 16, p.diskColor, 1.5)
      ];
      const nP = p.pillars || 4;
      const startX = 90 - (nP - 1) * 7;
      for (let i = 0; i < nP; i++) {
        els.push(C.cylV3D(startX + i * 14, 42, 4.5, 2, 28, p.pillarColor, 1.3));
      }
      els.push(C.sphere3D(52, 86, 8, p.ballColor, 1.3));
      if ((p.balls || 2) >= 2) els.push(C.sphere3D(124, 80, 8, p.ballColor, 1.3));
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0062'] = { name: 'draw_IMG_0062', version: 'draw_IMG_0062', caller: 'draw_IMG_0062', tplId: 'TPL_IMG_0062' };
  api.tools['draw_IMG_0062'] = fn;
  api['draw_IMG_0062'] = fn;
  api['TPL_IMG_0062'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0063 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0063 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0063',
    img_ids: ['IMG_0063'],
    strategy: 'B_기하단순화',
    defaultParams: {"kind": "beachball", "size": 102, "c1": "#fde047", "c2": "#f472b6", "c3": "#ffffff"},
    variationParams: {"kind": "beachball", "size": 96, "c1": "#4ade80", "c2": "#38bdf8", "c3": "#ffffff"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 120, h = 120;
      const body = C.flatIcon(p.kind, w / 2, h / 2, p.size || 86, { c1: p.c1, c2: p.c2, c3: p.c3 });
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0063'] = { name: 'draw_IMG_0063', version: 'draw_IMG_0063', caller: 'draw_IMG_0063', tplId: 'TPL_IMG_0063' };
  api.tools['draw_IMG_0063'] = fn;
  api['draw_IMG_0063'] = fn;
  api['TPL_IMG_0063'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0064 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0064 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0064',
    img_ids: ['IMG_0064'],
    strategy: 'STD',
    defaultParams: {"order": ["cyl", "sphere", "cube", "tri", "sq"]},
    variationParams: {"order": ["cube", "tri", "cyl", "sq", "sphere"]},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const order = p.order || ['cyl', 'sphere', 'cube', 'tri', 'sq'];
      const cell = 64, pad = 12, w = pad * 2 + order.length * cell, h = 84;
      const els = order.map((t, i) => {
        const cx = pad + cell * (i + 0.5), cy = h / 2;
        if (t === 'cyl') return C.cylV3D(cx, cy - 14, 18, 6, 30, { body: '#facc15', top: '#fef08a' }, 1.5);
        if (t === 'sphere') return C.sphere3D(cx, cy, 20, { fill: '#4ade80', hi: '#dcfce7' }, 1.5);
        if (t === 'cube') return C.box3D(cx - 18, cy - 12, 28, 28, 10, -8, { front: '#60a5fa', top: '#bae6fd', side: '#3b82f6' }, 1.5);
        if (t === 'tri') return C.flatIcon('tri2d', cx, cy, 52, { c1: '#a3e635' });
        return C.flatIcon('sq2d', cx, cy, 48, { c1: '#fdba74' });
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0064'] = { name: 'draw_IMG_0064', version: 'draw_IMG_0064', caller: 'draw_IMG_0064', tplId: 'TPL_IMG_0064' };
  api.tools['draw_IMG_0064'] = fn;
  api['draw_IMG_0064'] = fn;
  api['TPL_IMG_0064'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0065 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0065 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0065',
    img_ids: ['IMG_0065'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["eraser", "gluestick", "tissuebox", "pencilcase", "die"], "cell": 70, "iconSize": 56},
    variationParams: {"items": ["die", "pencilcase", "gluestick", "tissuebox", "eraser"], "cell": 70, "iconSize": 56},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0065'] = { name: 'draw_IMG_0065', version: 'draw_IMG_0065', caller: 'draw_IMG_0065', tplId: 'TPL_IMG_0065' };
  api.tools['draw_IMG_0065'] = fn;
  api['draw_IMG_0065'] = fn;
  api['TPL_IMG_0065'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0066 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0066 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0066',
    img_ids: ['IMG_0066'],
    strategy: 'B_기하단순화',
    defaultParams: {"kind": "drum", "size": 96, "c1": "#dc2626"},
    variationParams: {"kind": "drum", "size": 92, "c1": "#2563eb"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 120, h = 120;
      const body = C.flatIcon(p.kind, w / 2, h / 2, p.size || 86, { c1: p.c1, c2: p.c2, c3: p.c3 });
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0066'] = { name: 'draw_IMG_0066', version: 'draw_IMG_0066', caller: 'draw_IMG_0066', tplId: 'TPL_IMG_0066' };
  api.tools['draw_IMG_0066'] = fn;
  api['draw_IMG_0066'] = fn;
  api['TPL_IMG_0066'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0067 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0067 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0067',
    img_ids: ['IMG_0067'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["wheel", "can_fruit", "toiletpaper", "can_red", "baseball"], "cell": 68, "iconSize": 54},
    variationParams: {"items": ["baseball", "can_red", "wheel", "toiletpaper", "can_fruit"], "cell": 68, "iconSize": 54},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0067'] = { name: 'draw_IMG_0067', version: 'draw_IMG_0067', caller: 'draw_IMG_0067', tplId: 'TPL_IMG_0067' };
  api.tools['draw_IMG_0067'] = fn;
  api['draw_IMG_0067'] = fn;
  api['TPL_IMG_0067'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0068 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0068 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0068',
    img_ids: ['IMG_0068'],
    strategy: 'B_기하단순화',
    defaultParams: {"kind": "basketball", "size": 86, "c1": "#fb923c"},
    variationParams: {"kind": "basketball", "size": 76, "c1": "#f59e0b"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 120, h = 120;
      const body = C.flatIcon(p.kind, w / 2, h / 2, p.size || 86, { c1: p.c1, c2: p.c2, c3: p.c3 });
      return C.wrapSvg(w, h, body, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0068'] = { name: 'draw_IMG_0068', version: 'draw_IMG_0068', caller: 'draw_IMG_0068', tplId: 'TPL_IMG_0068' };
  api.tools['draw_IMG_0068'] = fn;
  api['draw_IMG_0068'] = fn;
  api['TPL_IMG_0068'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0069 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0069 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0069',
    img_ids: ['IMG_0069'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["eraser", "can_tuna", "globe"], "cell": 80, "iconSize": 60},
    variationParams: {"items": ["globe", "eraser", "can_tuna"], "cell": 80, "iconSize": 60},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0069'] = { name: 'draw_IMG_0069', version: 'draw_IMG_0069', caller: 'draw_IMG_0069', tplId: 'TPL_IMG_0069' };
  api.tools['draw_IMG_0069'] = fn;
  api['draw_IMG_0069'] = fn;
  api['TPL_IMG_0069'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0070 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0070 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0070',
    img_ids: ['IMG_0070'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["drum", "beachball", "eraser"], "cell": 80, "iconSize": 60},
    variationParams: {"items": ["eraser", "drum", "beachball"], "cell": 80, "iconSize": 60},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0070'] = { name: 'draw_IMG_0070', version: 'draw_IMG_0070', caller: 'draw_IMG_0070', tplId: 'TPL_IMG_0070' };
  api.tools['draw_IMG_0070'] = fn;
  api['draw_IMG_0070'] = fn;
  api['TPL_IMG_0070'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0071 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0071 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0071',
    img_ids: ['IMG_0071'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["cake", "bottle", "giftbox", "cup"], "cell": 76, "iconSize": 58},
    variationParams: {"items": ["giftbox", "cake", "cup", "bottle"], "cell": 76, "iconSize": 58},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0071'] = { name: 'draw_IMG_0071', version: 'draw_IMG_0071', caller: 'draw_IMG_0071', tplId: 'TPL_IMG_0071' };
  api.tools['draw_IMG_0071'] = fn;
  api['draw_IMG_0071'] = fn;
  api['TPL_IMG_0071'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0072 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0072 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0072',
    img_ids: ['IMG_0072'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["eraser", "applebox", "basketball", "log", "baseball"], "cell": 70, "iconSize": 56},
    variationParams: {"items": ["basketball", "log", "applebox", "baseball", "eraser"], "cell": 70, "iconSize": 56},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0072'] = { name: 'draw_IMG_0072', version: 'draw_IMG_0072', caller: 'draw_IMG_0072', tplId: 'TPL_IMG_0072' };
  api.tools['draw_IMG_0072'] = fn;
  api['draw_IMG_0072'] = fn;
  api['TPL_IMG_0072'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0073 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0073 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0073',
    img_ids: ['IMG_0073'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["drum", "giftbox", "bowlingball", "battery", "smartphone"], "cell": 70, "iconSize": 56},
    variationParams: {"items": ["smartphone", "bowlingball", "drum", "battery", "giftbox"], "cell": 70, "iconSize": 56},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0073'] = { name: 'draw_IMG_0073', version: 'draw_IMG_0073', caller: 'draw_IMG_0073', tplId: 'TPL_IMG_0073' };
  api.tools['draw_IMG_0073'] = fn;
  api['draw_IMG_0073'] = fn;
  api['TPL_IMG_0073'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0074 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0074 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0074',
    img_ids: ['IMG_0074'],
    strategy: 'STD',
    defaultParams: {"color": {"front": "#4ade80", "top": "#86efac", "side": "#22c55e"}, "hasTopBeam": true},
    variationParams: {"color": {"front": "#60a5fa", "top": "#93c5fd", "side": "#3b82f6"}, "hasTopBeam": true},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 240, h = 150;
      const c = p.color;
      const els = [
        C.box3D(102, 74, 24, 46, 16, -12, c, 1.5),
        C.box3D(44, 84, 24, 48, 16, -12, c, 1.5),
        C.box3D(164, 84, 24, 48, 16, -12, c, 1.5),
        C.box3D(24, 62, 162, 22, 30, -20, c, 1.5),
        C.box3D(24, 42, 44, 20, 30, -20, c, 1.5),
        C.box3D(142, 42, 44, 20, 30, -20, c, 1.5)
      ];
      if (p.hasTopBeam) {
        els.push(C.box3D(68, 22, 84, 16, 22, -16, c, 1.5));
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0074'] = { name: 'draw_IMG_0074', version: 'draw_IMG_0074', caller: 'draw_IMG_0074', tplId: 'TPL_IMG_0074' };
  api.tools['draw_IMG_0074'] = fn;
  api['draw_IMG_0074'] = fn;
  api['TPL_IMG_0074'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0075 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0075 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0075',
    img_ids: ['IMG_0075'],
    strategy: 'STD',
    defaultParams: {"boxColor": {"front": "#86efac", "top": "#bbf7d0", "side": "#4ade80"}, "wheelColor": {"body": "#f472b6", "cap": "#fbcfe8"}, "ballColor": {"fill": "#4ade80", "hi": "#dcfce7"}},
    variationParams: {"boxColor": {"front": "#93c5fd", "top": "#bfdbfe", "side": "#60a5fa"}, "wheelColor": {"body": "#fbbf24", "cap": "#fef08a"}, "ballColor": {"fill": "#60a5fa", "hi": "#dbeafe"}},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 290, h = 135;
      const bc = p.boxColor, wc = p.wheelColor, sc = p.ballColor;
      const els = [
        // Left cart
        C.cylH3D(28, 102, 16, 6, 11, wc, 1.3),
        C.cylH3D(78, 102, 16, 6, 11, wc, 1.3),
        C.box3D(20, 74, 80, 22, 24, -18, bc, 1.4),
        C.box3D(24, 54, 34, 20, 18, -14, bc, 1.4),
        C.sphere3D(88, 52, 12, sc, 1.4),
        // Right stepped
        C.box3D(156, 86, 98, 20, 22, -16, bc, 1.4),
        C.box3D(202, 70, 52, 16, 22, -16, bc, 1.4),
        C.sphere3D(180, 68, 9, sc, 1.3),
        C.sphere3D(214, 52, 9, sc, 1.3),
        C.sphere3D(238, 52, 9, sc, 1.3)
      ];
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0075'] = { name: 'draw_IMG_0075', version: 'draw_IMG_0075', caller: 'draw_IMG_0075', tplId: 'TPL_IMG_0075' };
  api.tools['draw_IMG_0075'] = fn;
  api['draw_IMG_0075'] = fn;
  api['TPL_IMG_0075'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0076 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0076 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0076',
    img_ids: ['IMG_0076'],
    strategy: 'STD',
    defaultParams: {"diskColor": {"body": "#fde047", "top": "#fef08a"}, "cubeColor": {"front": "#3b82f6", "top": "#93c5fd", "side": "#1d4ed8"}, "cylColor": {"body": "#ef4444", "top": "#fca5a5"}, "ball1": {"fill": "#22c55e", "hi": "#bbf7d0"}, "ball2": {"fill": "#2563eb", "hi": "#93c5fd"}},
    variationParams: {"diskColor": {"body": "#fdba74", "top": "#ffedd5"}, "cubeColor": {"front": "#10b981", "top": "#6ee7b7", "side": "#059669"}, "cylColor": {"body": "#8b5cf6", "top": "#c4b5fd"}, "ball1": {"fill": "#f59e0b", "hi": "#fef3c7"}, "ball2": {"fill": "#ef4444", "hi": "#fecaca"}},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 160, h = 150;
      const els = [
        C.cylV3D(80, 102, 42, 14, 18, p.diskColor, 1.5),
        C.box3D(50, 74, 24, 24, 8, -7, p.cubeColor, 1.4),
        C.sphere3D(64, 62, 10, p.ball1, 1.3),
        C.cylV3D(98, 46, 9, 3.5, 48, p.cylColor, 1.4),
        C.sphere3D(98, 36, 10, p.ball2, 1.3)
      ];
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0076'] = { name: 'draw_IMG_0076', version: 'draw_IMG_0076', caller: 'draw_IMG_0076', tplId: 'TPL_IMG_0076' };
  api.tools['draw_IMG_0076'] = fn;
  api['draw_IMG_0076'] = fn;
  api['TPL_IMG_0076'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0077 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0077 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0077',
    img_ids: ['IMG_0077'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["gluestick", "book", "battery", "soccerball", "pencilcase", "giftbox"], "cell": 64, "iconSize": 52},
    variationParams: {"items": ["giftbox", "soccerball", "gluestick", "pencilcase", "battery", "book"], "cell": 64, "iconSize": 52},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0077'] = { name: 'draw_IMG_0077', version: 'draw_IMG_0077', caller: 'draw_IMG_0077', tplId: 'TPL_IMG_0077' };
  api.tools['draw_IMG_0077'] = fn;
  api['draw_IMG_0077'] = fn;
  api['TPL_IMG_0077'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0078 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0078 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0078',
    img_ids: ['IMG_0078'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["toiletpaper", {"kind": "cup", "c1": "#facc15", "c2": "#fef08a"}, "baseball", "can_fruit", "can_red"], "cell": 70, "iconSize": 56},
    variationParams: {"items": ["can_red", "baseball", "toiletpaper", "can_fruit", {"kind": "cup", "c1": "#60a5fa", "c2": "#bfdbfe"}], "cell": 70, "iconSize": 56},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0078'] = { name: 'draw_IMG_0078', version: 'draw_IMG_0078', caller: 'draw_IMG_0078', tplId: 'TPL_IMG_0078' };
  api.tools['draw_IMG_0078'] = fn;
  api['draw_IMG_0078'] = fn;
  api['TPL_IMG_0078'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0079 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0079 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0079',
    img_ids: ['IMG_0079'],
    strategy: 'STD',
    defaultParams: {"cells": [[0, 0], [1, 0], [2, 0], [1, 1], [2, 1], [3, 1], [2, 2], [3, 2]], "color": {"front": "#7dd3fc", "top": "#bae6fd", "side": "#38bdf8"}},
    variationParams: {"cells": [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2], [2, 2]], "color": {"front": "#86efac", "top": "#bbf7d0", "side": "#4ade80"}},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const cells = p.cells || [];
      const u = 28, dx = 14, dy = -16;
      const ox = 28, oy = 72;
      // Sort back-to-front by (r - c) or (r, -c) depending on projection (+dx right, +dy up)
      // Here +c goes right (+u, 0), +r goes down-left (-dx, -dy) -> draw smaller r first?
      // Wait: if +c is (+u, 0) and +r is (-dx, -dy) = (-14, +12), then back is smaller r, smaller c.
      const sorted = cells.slice().sort((a, b) => (a[1] - b[1]) || (a[0] - b[0]));
      const w = 240, h = 130;
      const els = sorted.map(([c, r]) => {
        const x = ox + c * u + (2 - r) * dx;
        const y = oy + r * (-dy);
        return C.box3D(x, y, u, 14, dx, dy, p.color, 1.4);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0079'] = { name: 'draw_IMG_0079', version: 'draw_IMG_0079', caller: 'draw_IMG_0079', tplId: 'TPL_IMG_0079' };
  api.tools['draw_IMG_0079'] = fn;
  api['draw_IMG_0079'] = fn;
  api['TPL_IMG_0079'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0080 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0080 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0080',
    img_ids: ['IMG_0080'],
    strategy: 'STD',
    defaultParams: {"wheelColor": {"body": "#f472b6", "cap": "#fbcfe8"}, "boxColor": {"front": "#86efac", "top": "#bbf7d0", "side": "#4ade80"}, "ballColor": {"fill": "#4ade80", "hi": "#dcfce7"}},
    variationParams: {"wheelColor": {"body": "#60a5fa", "cap": "#bfdbfe"}, "boxColor": {"front": "#fde047", "top": "#fef08a", "side": "#eab308"}, "ballColor": {"fill": "#f472b6", "hi": "#fbcfe8"}},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 220, h = 155;
      const els = [
        C.cylH3D(34, 124, 18, 6, 11, p.wheelColor, 1.4),
        C.cylH3D(84, 124, 18, 6, 11, p.wheelColor, 1.4),
        C.cylH3D(134, 124, 18, 6, 11, p.wheelColor, 1.4),
        C.box3D(24, 86, 134, 30, 36, -24, p.boxColor, 1.5),
        C.box3D(42, 60, 40, 22, 20, -14, p.boxColor, 1.4),
        C.box3D(104, 60, 40, 22, 20, -14, p.boxColor, 1.4),
        C.sphere3D(68, 38, 15, p.ballColor, 1.4),
        C.sphere3D(130, 38, 15, p.ballColor, 1.4)
      ];
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0080'] = { name: 'draw_IMG_0080', version: 'draw_IMG_0080', caller: 'draw_IMG_0080', tplId: 'TPL_IMG_0080' };
  api.tools['draw_IMG_0080'] = fn;
  api['draw_IMG_0080'] = fn;
  api['TPL_IMG_0080'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0081 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0081 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0081',
    img_ids: ['IMG_0081'],
    strategy: 'STD',
    defaultParams: {"legColor": {"body": "#d946ef", "top": "#f0abfc"}, "topColor": {"front": "#86efac", "top": "#bbf7d0", "side": "#4ade80"}, "ballColor": {"fill": "#4ade80", "hi": "#dcfce7"}},
    variationParams: {"legColor": {"body": "#3b82f6", "top": "#93c5fd"}, "topColor": {"front": "#fde047", "top": "#fef08a", "side": "#eab308"}, "ballColor": {"fill": "#f472b6", "hi": "#fbcfe8"}},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 230, h = 160;
      const lc = p.legColor, tc = p.topColor, bc = p.ballColor;
      const els = [
        C.cylV3D(54, 92, 10, 3.5, 42, lc, 1.4),
        C.cylV3D(168, 92, 10, 3.5, 42, lc, 1.4),
        C.cylV3D(38, 106, 10, 3.5, 42, lc, 1.4),
        C.cylV3D(152, 106, 10, 3.5, 42, lc, 1.4),
        C.box3D(24, 80, 148, 18, 32, -22, tc, 1.5),
        C.box3D(36, 56, 30, 18, 16, -12, tc, 1.4),
        C.box3D(46, 44, 16, 10, 8, -6, tc, 1.3),
        C.sphere3D(42, 46, 6.5, bc, 1.2),
        C.sphere3D(64, 46, 6.5, bc, 1.2),
        C.cylV3D(162, 34, 8, 3, 34, lc, 1.4)
      ];
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0081'] = { name: 'draw_IMG_0081', version: 'draw_IMG_0081', caller: 'draw_IMG_0081', tplId: 'TPL_IMG_0081' };
  api.tools['draw_IMG_0081'] = fn;
  api['draw_IMG_0081'] = fn;
  api['TPL_IMG_0081'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0082 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0082 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0082',
    img_ids: ['IMG_0082'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["beachball", "giftbox", "battery", "tissuebox", "gluestick"], "cell": 70, "iconSize": 56},
    variationParams: {"items": ["gluestick", "tissuebox", "beachball", "battery", "giftbox"], "cell": 70, "iconSize": 56},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0082'] = { name: 'draw_IMG_0082', version: 'draw_IMG_0082', caller: 'draw_IMG_0082', tplId: 'TPL_IMG_0082' };
  api.tools['draw_IMG_0082'] = fn;
  api['draw_IMG_0082'] = fn;
  api['TPL_IMG_0082'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0083 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0083 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0083',
    img_ids: ['IMG_0083'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["can_red", "drum", "toiletpaper"], "cell": 80, "iconSize": 60},
    variationParams: {"items": ["toiletpaper", "can_red", "drum"], "cell": 80, "iconSize": 60},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0083'] = { name: 'draw_IMG_0083', version: 'draw_IMG_0083', caller: 'draw_IMG_0083', tplId: 'TPL_IMG_0083' };
  api.tools['draw_IMG_0083'] = fn;
  api['draw_IMG_0083'] = fn;
  api['TPL_IMG_0083'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0084 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0084 (C_동형오리지널) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0084',
    img_ids: ['IMG_0084'],
    strategy: 'C_동형오리지널',
    defaultParams: {"titles": ["별빛 탐험", "구름 기차", "달님 편지", "숲속 음악", "작은 씨앗", "파란 우산", "무지개"], "frameColor": "#fde68a"},
    variationParams: {"titles": ["하늘 고래", "도토리 집", "바람 노래", "연못 친구", "노란 버스", "눈꽃 여행", "종이배"], "frameColor": "#fed7aa"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const titles = p.titles || [];
      const n = titles.length || 7;
      const w = 260, h = 160;
      let out = C.box3D(24, 30, 196, 114, 18, -14, { front: p.frameColor, top: '#fef3c7', side: '#f59e0b' }, 1.6);
      out += `<rect x="34" y="40" width="176" height="94" fill="#fffbeb" stroke="#78350f" stroke-width="1.4" />`;
      const bw = 164 / n;
      const bcols = ['#fca5a5', '#93c5fd', '#86efac', '#fde047', '#c4b5fd', '#fdba74', '#67e8f9'];
      titles.forEach((t, i) => {
        const bx = 40 + i * bw, bh = 82 - (i % 2) * 6, by = 132 - bh;
        out += `<rect x="${bx.toFixed(1)}" y="${by}" width="${(bw - 2).toFixed(1)}" height="${bh}" fill="${bcols[i % bcols.length]}" stroke="#334155" stroke-width="1.2" />`;
        const cx = bx + (bw - 2) / 2, cy = by + bh / 2;
        out += `<text x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" transform="rotate(-90 ${cx.toFixed(1)} ${cy.toFixed(1)})" font-family="'Noto Sans KR', 'NanumGothic', sans-serif" font-size="9.5" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">${C.esc(t)}</text>`;
      });
      return C.wrapSvg(w, h, out, '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0084'] = { name: 'draw_IMG_0084', version: 'draw_IMG_0084', caller: 'draw_IMG_0084', tplId: 'TPL_IMG_0084' };
  api.tools['draw_IMG_0084'] = fn;
  api['draw_IMG_0084'] = fn;
  api['TPL_IMG_0084'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0085 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0085 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0085',
    img_ids: ['IMG_0085'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": ["bookshelf", "can_fruit", "bowlingball"], "cell": 82, "iconSize": 62},
    variationParams: {"items": ["bowlingball", "bookshelf", "can_fruit"], "cell": 82, "iconSize": 62},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const n = items.length || 1;
      const cell = p.cell || 72;
      const pad = 12;
      const w = pad * 2 + n * cell;
      const h = pad * 2 + cell;
      const els = items.map((it, i) => {
        const cx = pad + cell * (i + 0.5);
        const cy = h / 2;
        const kind = typeof it === 'string' ? it : it.kind;
        const opts = typeof it === 'string' ? {} : it;
        return C.flatIcon(kind, cx, cy, p.iconSize || 58, opts);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0085'] = { name: 'draw_IMG_0085', version: 'draw_IMG_0085', caller: 'draw_IMG_0085', tplId: 'TPL_IMG_0085' };
  api.tools['draw_IMG_0085'] = fn;
  api['draw_IMG_0085'] = fn;
  api['TPL_IMG_0085'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0086 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0086 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0086',
    img_ids: ['IMG_0086'],
    strategy: 'B_기하단순화',
    defaultParams: {"items": [{"label": "㉠", "kind": "volleyball"}, {"label": "㉡", "kind": "can_tuna"}, {"label": "㉢", "kind": "globe"}, {"label": "㉣", "kind": "cup", "c1": "#facc15", "c2": "#fef08a"}, {"label": "㉤", "kind": "microwave"}, {"label": "㉥", "kind": "die"}]},
    variationParams: {"items": [{"label": "㉠", "kind": "die"}, {"label": "㉡", "kind": "globe"}, {"label": "㉢", "kind": "can_tuna"}, {"label": "㉣", "kind": "microwave"}, {"label": "㉤", "kind": "volleyball"}, {"label": "㉥", "kind": "cup", "c1": "#60a5fa", "c2": "#bfdbfe"}]},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const items = p.items || [];
      const cw = 92, ch = 82, pad = 12;
      const w = pad * 2 + 3 * cw, h = pad * 2 + 2 * ch;
      const els = items.map((it, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const x = pad + col * cw, y = pad + row * ch;
        return C.haloText(x + 14, y + 16, it.label, { fontSize: 13, fill: '#1e293b' }) +
               C.flatIcon(it.kind, x + cw * 0.54, y + ch * 0.56, 54, it);
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0086'] = { name: 'draw_IMG_0086', version: 'draw_IMG_0086', caller: 'draw_IMG_0086', tplId: 'TPL_IMG_0086' };
  api.tools['draw_IMG_0086'] = fn;
  api['draw_IMG_0086'] = fn;
  api['TPL_IMG_0086'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0087 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0087 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0087',
    img_ids: ['IMG_0087'],
    strategy: 'STD',
    defaultParams: {"boxColor": {"front": "#4ade80", "top": "#86efac", "side": "#22c55e"}, "ballColor": {"fill": "#4ade80", "hi": "#dcfce7"}},
    variationParams: {"boxColor": {"front": "#60a5fa", "top": "#93c5fd", "side": "#3b82f6"}, "ballColor": {"fill": "#facc15", "hi": "#fef08a"}},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 240, h = 160;
      const bc = p.boxColor, sc = p.ballColor;
      const els = [
        C.box3D(40, 96, 28, 42, 14, -10, bc, 1.5),
        C.box3D(104, 96, 28, 42, 14, -10, bc, 1.5),
        C.box3D(168, 96, 28, 42, 14, -10, bc, 1.5),
        C.box3D(28, 76, 86, 24, 34, -22, bc, 1.5),
        C.box3D(114, 76, 86, 24, 34, -22, bc, 1.5),
        C.box3D(28, 44, 22, 32, 34, -22, bc, 1.5),
        C.box3D(178, 44, 22, 32, 34, -22, bc, 1.5),
        C.sphere3D(82, 58, 12, sc, 1.4),
        C.sphere3D(152, 58, 12, sc, 1.4)
      ];
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0087'] = { name: 'draw_IMG_0087', version: 'draw_IMG_0087', caller: 'draw_IMG_0087', tplId: 'TPL_IMG_0087' };
  api.tools['draw_IMG_0087'] = fn;
  api['draw_IMG_0087'] = fn;
  api['TPL_IMG_0087'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0088 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0088 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0088',
    img_ids: ['IMG_0088'],
    strategy: 'STD',
    defaultParams: {"carCount": 3, "boxColor": {"front": "#86efac", "top": "#bbf7d0", "side": "#4ade80"}, "cylColor": {"body": "#f472b6", "top": "#fbcfe8", "cap": "#fbcfe8"}},
    variationParams: {"carCount": 2, "boxColor": {"front": "#93c5fd", "top": "#bfdbfe", "side": "#60a5fa"}, "cylColor": {"body": "#fbbf24", "top": "#fef08a", "cap": "#fef08a"}},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const n = p.carCount || 3;
      const w = 40 + n * 78, h = 140;
      const bc = p.boxColor, cc = p.cylColor;
      const els = [];
      for (let i = 0; i < n; i++) {
        const x = 18 + i * 76;
        if (i > 0) els.push(C.cylH3D(x - 16, 88, 18, 4, 6, cc, 1.3));
        els.push(C.cylH3D(x + 8, 108, 14, 5, 9, cc, 1.3));
        els.push(C.cylH3D(x + 36, 108, 14, 5, 9, cc, 1.3));
        els.push(C.box3D(x, 72, 52, 28, 18, -14, bc, 1.4));
      }
      els.push(C.cylV3D(40, 32, 6, 2.5, 32, cc, 1.3));
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0088'] = { name: 'draw_IMG_0088', version: 'draw_IMG_0088', caller: 'draw_IMG_0088', tplId: 'TPL_IMG_0088' };
  api.tools['draw_IMG_0088'] = fn;
  api['draw_IMG_0088'] = fn;
  api['TPL_IMG_0088'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0164 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0164 (A_테마교체) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0164',
    img_ids: ['IMG_0164'],
    strategy: 'A_테마교체',
    defaultParams: {"kindA": "star", "countA": 12, "kindB": "moon", "countB": 16, "cA": "#fde047", "cB": "#93c5fd"},
    variationParams: {"kindA": "flower", "countA": 14, "kindB": "leaf", "countB": 12, "cA": "#f9a8d4", "cB": "#4ade80"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const nA = p.countA || 12, nB = p.countB || 16;
      const cols = 8, sz = 30;
      const rowsA = Math.ceil(nA / cols), rowsB = Math.ceil(nB / cols);
      const w = 24 + cols * sz, h = 28 + (rowsA + rowsB) * sz;
      const els = [];
      for (let i = 0; i < nA; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        els.push(C.flatIcon(p.kindA, 12 + sz * (c + 0.5), 10 + sz * (r + 0.5), 26, { c1: p.cA }));
      }
      const offY = 18 + rowsA * sz;
      for (let i = 0; i < nB; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        els.push(C.flatIcon(p.kindB, 12 + sz * (c + 0.5), offY + sz * (r + 0.5), 26, { c1: p.cB }));
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0164'] = { name: 'draw_IMG_0164', version: 'draw_IMG_0164', caller: 'draw_IMG_0164', tplId: 'TPL_IMG_0164' };
  api.tools['draw_IMG_0164'] = fn;
  api['draw_IMG_0164'] = fn;
  api['TPL_IMG_0164'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0165 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0165 (A_테마교체) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0165',
    img_ids: ['IMG_0165'],
    strategy: 'A_테마교체',
    defaultParams: {"kindA": "crayon", "countA": 8, "kindB": "candy", "countB": 5, "cA": "#60a5fa", "cB": "#fb7185"},
    variationParams: {"kindA": "crayon", "countA": 9, "kindB": "candy", "countB": 6, "cA": "#34d399", "cB": "#f59e0b"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const nA = p.countA || 8, nB = p.countB || 5;
      const startB = 28 + nA * 23 + 18;
      const colsB = Math.ceil(nB / 2);
      const w = Math.max(340, startB + colsB * 32 + 12), h = 100;
      const els = [];
      for (let i = 0; i < nA; i++) {
        els.push(C.flatIcon(p.kindA, 24 + i * 23, 52, 40, { c1: p.cA }));
      }
      for (let i = 0; i < nB; i++) {
        const r = Math.floor(i / colsB), c = i % colsB;
        els.push(C.flatIcon(p.kindB, startB + c * 32, 34 + r * 34, 28, { c1: p.cB }));
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0165'] = { name: 'draw_IMG_0165', version: 'draw_IMG_0165', caller: 'draw_IMG_0165', tplId: 'TPL_IMG_0165' };
  api.tools['draw_IMG_0165'] = fn;
  api['draw_IMG_0165'] = fn;
  api['TPL_IMG_0165'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0166 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0166 (A_테마교체) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0166',
    img_ids: ['IMG_0166'],
    strategy: 'A_테마교체',
    defaultParams: {"trays": 4, "perTray": 10, "kind": "star", "c1": "#fde047"},
    variationParams: {"trays": 3, "perTray": 10, "kind": "flower", "c1": "#f9a8d4"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const trays = p.trays || 4, per = p.perTray || 10;
      const tw = 74, gap = 10, pad = 12;
      const w = pad * 2 + trays * tw + (trays - 1) * gap, h = 84;
      const els = [];
      for (let t = 0; t < trays; t++) {
        const tx = pad + t * (tw + gap), ty = 14;
        els.push(`<rect x="${tx}" y="${ty}" width="${tw}" height="56" rx="12" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5" />`);
        for (let i = 0; i < per; i++) {
          const r = Math.floor(i / 5), c = i % 5;
          els.push(C.flatIcon(p.kind, tx + 11 + c * 13, ty + 18 + r * 20, 12, { c1: p.c1, sw: 0.9 }));
        }
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0166'] = { name: 'draw_IMG_0166', version: 'draw_IMG_0166', caller: 'draw_IMG_0166', tplId: 'TPL_IMG_0166' };
  api.tools['draw_IMG_0166'] = fn;
  api['draw_IMG_0166'] = fn;
  api['TPL_IMG_0166'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0167 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0167 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0167',
    img_ids: ['IMG_0167'],
    strategy: 'STD',
    defaultParams: {"values": [27, 28, "", "", 31, 32, ""]},
    variationParams: {"values": [36, 37, "", 39, "", 41, ""]},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const vals = p.values || [27, 28, '', '', 31, 32, ''];
      const n = vals.length, step = 42, pad = 26;
      const w = pad * 2 + (n - 1) * step, h = 92;
      const els = [`<line x1="${pad}" y1="18" x2="${w - pad}" y2="18" stroke="#334155" stroke-width="1.8" />`];
      vals.forEach((v, i) => {
        const cx = pad + i * step, cy = 54;
        els.push(`<line x1="${cx}" y1="18" x2="${cx}" y2="${cy - 17}" stroke="#334155" stroke-width="1.3" />`);
        els.push(`<circle cx="${cx}" cy="${cy}" r="17" fill="#ffffff" stroke="#334155" stroke-width="1.5" />`);
        if (v !== '' && v != null) {
          els.push(C.haloText(cx, cy, String(v), { fontSize: 13, fill: '#0f172a' }));
        }
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0167'] = { name: 'draw_IMG_0167', version: 'draw_IMG_0167', caller: 'draw_IMG_0167', tplId: 'TPL_IMG_0167' };
  api.tools['draw_IMG_0167'] = fn;
  api['draw_IMG_0167'] = fn;
  api['TPL_IMG_0167'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0168 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0168 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0168',
    img_ids: ['IMG_0168'],
    strategy: 'STD',
    defaultParams: {"leftTens": 3, "leftOnes": 0, "rightTens": 2, "rightOnes": 8},
    variationParams: {"leftTens": 2, "leftOnes": 4, "rightTens": 3, "rightOnes": 1},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      function drawGroup(ox, tens, ones) {
        let s = '';
        const u = 11;
        for (let i = 0; i < tens; i++) s += C.tenRod(ox + i * 20, 22, u);
        const onesX = ox + tens * 20 + (tens > 0 ? 8 : 0);
        for (let i = 0; i < ones; i++) {
          const r = i % 5, c = Math.floor(i / 5);
          s += C.unitCube(onesX + c * 20, 22 + r * 22, u);
        }
        return s;
      }
      const w = 270, h = 150;
      const els = [
        drawGroup(18, p.leftTens || 0, p.leftOnes || 0),
        `<line x1="135" y1="14" x2="135" y2="136" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4,3" />`,
        drawGroup(152, p.rightTens || 0, p.rightOnes || 0)
      ];
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0168'] = { name: 'draw_IMG_0168', version: 'draw_IMG_0168', caller: 'draw_IMG_0168', tplId: 'TPL_IMG_0168' };
  api.tools['draw_IMG_0168'] = fn;
  api['draw_IMG_0168'] = fn;
  api['TPL_IMG_0168'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0169 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0169 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0169',
    img_ids: ['IMG_0169'],
    strategy: 'STD',
    defaultParams: {"cards": [29, 18, 40, 30, 39, 24]},
    variationParams: {"cards": [15, 33, 42, 27, 38, 19]},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const cards = p.cards || [29, 18, 40, 30, 39, 24];
      const cw = 42, ch = 50, gap = 8, pad = 12;
      const w = pad * 2 + cards.length * cw + (cards.length - 1) * gap, h = ch + pad * 2;
      const fills = ['#bbf7d0', '#fef08a', '#e9d5ff', '#fbcfe8', '#99f6e4', '#bfdbfe'];
      const borders = ['#16a34a', '#ca8a04', '#9333ea', '#db2777', '#0d9488', '#2563eb'];
      const els = cards.map((num, i) => {
        const x = pad + i * (cw + gap), y = pad;
        return `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="4" fill="${fills[i % fills.length]}" stroke="${borders[i % borders.length]}" stroke-width="2" />` +
               C.haloText(x + cw / 2, y + ch / 2, String(num), { fontSize: 18, fill: '#0f172a' });
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0169'] = { name: 'draw_IMG_0169', version: 'draw_IMG_0169', caller: 'draw_IMG_0169', tplId: 'TPL_IMG_0169' };
  api.tools['draw_IMG_0169'] = fn;
  api['draw_IMG_0169'] = fn;
  api['TPL_IMG_0169'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0170 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0170 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0170',
    img_ids: ['IMG_0170'],
    strategy: 'B_기하단순화',
    defaultParams: {"showBeads": true, "sticks": 10, "rods": 1},
    variationParams: {"showBeads": true, "sticks": 10, "rods": 2},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const w = 260, h = 110;
      const els = [];
      if (p.showBeads) els.push(C.beadNecklace(44, 56, 26, 10));
      const nS = p.sticks || 10;
      for (let i = 0; i < nS; i++) {
        const x = 96 + i * 8;
        els.push(`<line x1="${x + 6}" y1="22" x2="${x}" y2="88" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" />`);
        els.push(`<circle cx="${x + 6}" cy="22" r="2" fill="#facc15" />`);
      }
      const nR = p.rods || 1;
      for (let i = 0; i < nR; i++) {
        els.push(C.tenRod(204 + i * 20, 22, 7.5));
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0170'] = { name: 'draw_IMG_0170', version: 'draw_IMG_0170', caller: 'draw_IMG_0170', tplId: 'TPL_IMG_0170' };
  api.tools['draw_IMG_0170'] = fn;
  api['draw_IMG_0170'] = fn;
  api['TPL_IMG_0170'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0171 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0171 (A_테마교체) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0171',
    img_ids: ['IMG_0171'],
    strategy: 'A_테마교체',
    defaultParams: {"trayCount": 10, "looseCount": 5, "fillColor": "#93c5fd", "strokeColor": "#1d4ed8"},
    variationParams: {"trayCount": 10, "looseCount": 7, "fillColor": "#fda4af", "strokeColor": "#be123c"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const loose = p.looseCount || 5;
      const u = 24, gap = 3, pad = 12;
      const w = pad * 2 + 10 * (u + gap), h = pad * 2 + u * 2 + 14;
      const els = [];
      for (let i = 0; i < (p.trayCount || 10); i++) {
        const x = pad + i * (u + gap), y = pad;
        els.push(`<rect x="${x}" y="${y}" width="${u}" height="${u}" rx="4" fill="${p.fillColor}" stroke="${p.strokeColor}" stroke-width="1.5" />`);
        els.push(`<circle cx="${x + u / 2}" cy="${y + u / 2}" r="5" fill="#ffffff" opacity="0.65" />`);
      }
      for (let i = 0; i < loose; i++) {
        const x = pad + i * (u + gap), y = pad + u + 12;
        els.push(`<rect x="${x}" y="${y}" width="${u}" height="${u}" rx="4" fill="${p.fillColor}" stroke="${p.strokeColor}" stroke-width="1.5" />`);
        els.push(`<circle cx="${x + u / 2}" cy="${y + u / 2}" r="5" fill="#ffffff" opacity="0.65" />`);
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0171'] = { name: 'draw_IMG_0171', version: 'draw_IMG_0171', caller: 'draw_IMG_0171', tplId: 'TPL_IMG_0171' };
  api.tools['draw_IMG_0171'] = fn;
  api['draw_IMG_0171'] = fn;
  api['TPL_IMG_0171'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0172 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0172 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0172',
    img_ids: ['IMG_0172'],
    strategy: 'STD',
    defaultParams: {"tens": 2, "ones": 5},
    variationParams: {"tens": 3, "ones": 7},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const tens = p.tens || 2, ones = p.ones || 5, u = 11;
      const w = 40 + tens * 22 + Math.ceil(ones / 5) * 22, h = 148;
      const els = [];
      for (let i = 0; i < tens; i++) els.push(C.tenRod(18 + i * 22, 22, u));
      const ox = 24 + tens * 22;
      for (let i = 0; i < ones; i++) {
        const r = i % 5, c = Math.floor(i / 5);
        els.push(C.unitCube(ox + c * 22, 22 + r * 22, u));
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0172'] = { name: 'draw_IMG_0172', version: 'draw_IMG_0172', caller: 'draw_IMG_0172', tplId: 'TPL_IMG_0172' };
  api.tools['draw_IMG_0172'] = fn;
  api['draw_IMG_0172'] = fn;
  api['TPL_IMG_0172'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0173 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0173 (B_기하단순화) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0173',
    img_ids: ['IMG_0173'],
    strategy: 'B_기하단순화',
    defaultParams: {"g1": 7, "g2": 3, "bundles": 1, "color": "#ef4444"},
    variationParams: {"g1": 6, "g2": 4, "bundles": 1, "color": "#2563eb"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const g1 = p.g1 || 7, g2 = p.g2 || 3, nb = p.bundles || 1;
      const w = 260, h = 110;
      const els = [];
      for (let i = 0; i < g1; i++) {
        els.push(`<rect x="${16 + i * 10}" y="20" width="4.5" height="68" rx="2" fill="${p.color}" stroke="#7f1d1d" stroke-width="0.9" />`);
      }
      const x2 = 16 + g1 * 10 + 18;
      for (let i = 0; i < g2; i++) {
        els.push(`<rect x="${x2 + i * 10}" y="20" width="4.5" height="68" rx="2" fill="${p.color}" stroke="#7f1d1d" stroke-width="0.9" />`);
      }
      const xb = x2 + g2 * 10 + 22;
      for (let b = 0; b < nb; b++) {
        const bx = xb + b * 36;
        for (let k = 0; k < 5; k++) {
          els.push(`<rect x="${bx + k * 4}" y="18" width="4.5" height="72" rx="2" fill="${p.color}" stroke="#7f1d1d" stroke-width="0.9" />`);
        }
        els.push(`<ellipse cx="${bx + 10}" cy="54" rx="14" ry="7" fill="#fef08a" stroke="#ca8a04" stroke-width="1.3" />`);
        if (p.showBundleLabel !== false) els.push(C.haloText(bx + 10, 54, '10', { fontSize: 10, fill: '#0f172a' }));
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0173'] = { name: 'draw_IMG_0173', version: 'draw_IMG_0173', caller: 'draw_IMG_0173', tplId: 'TPL_IMG_0173' };
  api.tools['draw_IMG_0173'] = fn;
  api['draw_IMG_0173'] = fn;
  api['TPL_IMG_0173'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0174 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0174 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0174',
    img_ids: ['IMG_0174'],
    strategy: 'STD',
    defaultParams: {"cells": [[0, 0], [0, 3], [1, 0], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3], [3, 0], [3, 3], [4, 0], [4, 1], [4, 2], [4, 3]]},
    variationParams: {"cells": [[0, 0], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 3], [3, 0], [3, 1], [3, 2], [3, 3], [4, 0], [4, 3]]},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const cells = p.cells || [];
      const u = 34, pad = 14;
      const w = pad * 2 + 4 * u, h = pad * 2 + 5 * u;
      const els = cells.map(([r, c]) => `<rect x="${pad + c * u + 1}" y="${pad + r * u + 1}" width="${u - 2}" height="${u - 2}" rx="2" fill="#dbeafe" stroke="#1e293b" stroke-width="1.8" />`);
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0174'] = { name: 'draw_IMG_0174', version: 'draw_IMG_0174', caller: 'draw_IMG_0174', tplId: 'TPL_IMG_0174' };
  api.tools['draw_IMG_0174'] = fn;
  api['draw_IMG_0174'] = fn;
  api['TPL_IMG_0174'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0175 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0175 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0175',
    img_ids: ['IMG_0175'],
    strategy: 'STD',
    defaultParams: {"tens": 3, "ones": 4},
    variationParams: {"tens": 4, "ones": 2},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const tens = p.tens || 3, ones = p.ones || 4, u = 11;
      const w = 40 + tens * 22 + Math.ceil(ones / 5) * 22, h = 148;
      const els = [];
      for (let i = 0; i < tens; i++) els.push(C.tenRod(18 + i * 22, 22, u));
      const ox = 24 + tens * 22;
      for (let i = 0; i < ones; i++) {
        const r = i % 5, c = Math.floor(i / 5);
        els.push(C.unitCube(ox + c * 22, 22 + r * 22, u));
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0175'] = { name: 'draw_IMG_0175', version: 'draw_IMG_0175', caller: 'draw_IMG_0175', tplId: 'TPL_IMG_0175' };
  api.tools['draw_IMG_0175'] = fn;
  api['draw_IMG_0175'] = fn;
  api['TPL_IMG_0175'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0176 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0176 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0176',
    img_ids: ['IMG_0176'],
    strategy: 'STD',
    defaultParams: {"leftNecklaces": 2, "leftLoose": 8, "rightNecklaces": 3, "rightLoose": 2},
    variationParams: {"leftNecklaces": 1, "leftLoose": 9, "rightNecklaces": 2, "rightLoose": 5},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      function drawBeadGroup(ox, neck, loose) {
        let s = '';
        for (let i = 0; i < neck; i++) s += C.beadNecklace(ox + i * 38, 56, 15, 10);
        const lx = ox + neck * 38 - 4;
        for (let i = 0; i < loose; i++) {
          const r = i % 3, c = Math.floor(i / 3);
          s += `<circle cx="${lx + c * 13}" cy="${40 + r * 14}" r="4.5" fill="${i % 2 === 0 ? '#4ade80' : '#facc15'}" stroke="#1e293b" stroke-width="1" />`;
        }
        return s;
      }
      const w = 420, h = 108;
      const els = [
        drawBeadGroup(26, p.leftNecklaces || 2, p.leftLoose || 8),
        `<line x1="196" y1="14" x2="196" y2="94" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4,3" />`,
        drawBeadGroup(222, p.rightNecklaces || 3, p.rightLoose || 2)
      ];
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0176'] = { name: 'draw_IMG_0176', version: 'draw_IMG_0176', caller: 'draw_IMG_0176', tplId: 'TPL_IMG_0176' };
  api.tools['draw_IMG_0176'] = fn;
  api['draw_IMG_0176'] = fn;
  api['TPL_IMG_0176'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0177 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0177 (A_테마교체) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0177',
    img_ids: ['IMG_0177'],
    strategy: 'A_테마교체',
    defaultParams: {"kindA": "kite", "countA": 10, "kindB": "flag", "countB": 8, "cA": "#fbbf24", "cB": "#38bdf8"},
    variationParams: {"kindA": "star", "countA": 10, "kindB": "moon", "countB": 6, "cA": "#fde047", "cB": "#818cf8"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const nA = p.countA || 10, nB = p.countB || 8;
      const w = 340, h = 92;
      const els = [];
      for (let i = 0; i < nA; i++) {
        const r = Math.floor(i / 5), c = i % 5;
        els.push(C.flatIcon(p.kindA, 24 + c * 30, 28 + r * 34, 26, { c1: p.cA }));
      }
      for (let i = 0; i < nB; i++) {
        const colsB = p.colsB || 4;
        const r = Math.floor(i / colsB), c = i % colsB;
        els.push(C.flatIcon(p.kindB, (p.xB == null ? 196 : p.xB) + c * (p.gapXB || 32), (p.yB == null ? 28 : p.yB) + r * (p.gapYB || 34), 26, { c1: p.cB }));
      }
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0177'] = { name: 'draw_IMG_0177', version: 'draw_IMG_0177', caller: 'draw_IMG_0177', tplId: 'TPL_IMG_0177' };
  api.tools['draw_IMG_0177'] = fn;
  api['draw_IMG_0177'] = fn;
  api['TPL_IMG_0177'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0178 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
/* TPL_IMG_0178 (STD) - Parameterized Picture_Tool Template */
(function(root, hostModule) {
  'use strict';
  const tpl = {
    id: 'TPL_IMG_0178',
    img_ids: ['IMG_0178'],
    strategy: 'STD',
    defaultParams: {"groups": [10, 10, 8], "color": "black"},
    variationParams: {"groups": [10, 10, 6], "color": "black"},
    render(params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const C = (PT && PT._b2) ? PT._b2 : (root.PT && root.PT._b2);
      if (!C) throw new Error('PT._b2 core not loaded');
      const groups = p.groups || [10, 10, 8];
      const w = 330, h = 124;
      const els = [];
      const origins = [[20, 22], [122, 22], [224, 22], [20, 76], [122, 76]];
      groups.forEach((cnt, gi) => {
        const [ox, oy] = origins[gi] || [22, 24];
        for (let i = 0; i < cnt; i++) {
          const r = Math.floor(i / 5), c = i % 5;
          els.push(C.goStone(ox + c * 17, oy + r * 17, 7, p.color));
        }
      });
      return C.wrapSvg(w, h, els.join('\n'), '#ffffff');
    }
  };

  const previous = root.PT;
  const api = previous || Object.create(null);
  if (!previous) {
    Object.defineProperty(api, '__pictureToolBundle', { value: 1 });
    api.manifest = Object.create(null);
    api.tools = Object.create(null);
    api.aliases = Object.create(null);
    api.render = function(version, input) {
      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);
      return api.tools[version](input);
    };
  }
  const fn = function(input) { return tpl.render(input, api); };
  api.manifest['draw_IMG_0178'] = { name: 'draw_IMG_0178', version: 'draw_IMG_0178', caller: 'draw_IMG_0178', tplId: 'TPL_IMG_0178' };
  api.tools['draw_IMG_0178'] = fn;
  api['draw_IMG_0178'] = fn;
  api['TPL_IMG_0178'] = tpl;
  root.PT = api;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0113 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 180, H = 170;
    const mood = p.mood || 'curious';
    const shirt = p.shirtColor || '#60a5fa';
    const hair = p.hairColor || '#334155';
    const badge = p.badge || '?';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Body
    s += `<path d="M 62,155 L 68,112 Q 90,104 112,112 L 118,155 Z" fill="${shirt}" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>`;
    s += `<path d="M 76,110 Q 90,120 104,110" fill="none" stroke="#ffffff" stroke-width="2.2"/>`;
    // Neck & Head
    s += `<rect x="84" y="96" width="12" height="14" rx="4" fill="#fde68a" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `<circle cx="90" cy="68" r="30" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>`;
    // Hair cap
    s += `<path d="M 60,64 Q 62,34 90,34 Q 118,34 120,64 Q 108,52 90,54 Q 72,52 60,64 Z" fill="${hair}" stroke="#1e293b" stroke-width="1.8"/>`;
    // Eyes
    s += `<circle cx="79" cy="70" r="3" fill="#1e293b"/><circle cx="101" cy="70" r="3" fill="#1e293b"/>`;
    // Mouth
    if (mood === 'happy') {
      s += `<path d="M 82,81 Q 90,89 98,81" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>`;
    } else {
      s += `<circle cx="90" cy="83" r="3.5" fill="none" stroke="#1e293b" stroke-width="1.8"/>`;
    }
    // Thought badge
    s += `<circle cx="136" cy="36" r="14" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>`;
    s += textHalo(136, 36, badge, { fontSize: 15, fill: '#1d4ed8', fontWeight: '700' });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0113',
    img_ids: ['IMG_0113'],
    strategy: 'C_동형오리지널',
    defaultParams: { mood: 'curious', shirtColor: '#60a5fa', hairColor: '#334155', badge: '?' },
    variationParams: { mood: 'happy', shirtColor: '#34d399', hairColor: '#475569', badge: '!' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0113'] = draw;
  api['TPL_IMG_0113'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0114 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 280, H = 120;
    const lengths = p.lengths || [130, 210];
    const colors = p.colors || ['#f59e0b', '#3b82f6'];
    const theme = p.theme || 'brush';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    const x0 = 28;
    lengths.forEach((len, idx) => {
      const y = 34 + idx * 48;
      const c = colors[idx % colors.length];
      if (theme === 'ribbon') {
        s += `<path d="M ${x0},${y - 9} L ${x0 + len},${y - 9} L ${x0 + len - 12},${y} L ${x0 + len},${y + 9} L ${x0},${y + 9} Z" fill="${c}" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>`;
        s += `<line x1="${x0 + 8}" y1="${y}" x2="${x0 + len - 18}" y2="${y}" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="4,3"/>`;
      } else {
        // Paintbrush
        const handleW = len - 32;
        s += `<rect x="${x0}" y="${y - 6}" width="${handleW}" height="12" rx="4" fill="${c}" stroke="#1e293b" stroke-width="1.8"/>`;
        s += `<rect x="${x0 + handleW}" y="${y - 7}" width="12" height="14" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>`;
        s += `<path d="M ${x0 + handleW + 12},${y - 6} Q ${x0 + len + 4},${y} ${x0 + handleW + 12},${y + 6} Z" fill="#fef08a" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>`;
      }
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0114',
    img_ids: ['IMG_0114'],
    strategy: 'A_테마교체',
    defaultParams: { theme: 'brush', lengths: [130, 210], colors: ['#f59e0b', '#3b82f6'] },
    variationParams: { theme: 'ribbon', lengths: [200, 115], colors: ['#ec4899', '#10b981'] },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0114'] = draw;
  api['TPL_IMG_0114'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0115 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 260, H = 130;
    const lengths = p.lengths || [160, 120, 195];
    const color = p.color || '#cbd5e1';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    const x0 = 26;
    lengths.forEach((len, idx) => {
      const y = 26 + idx * 38;
      // Pin head
      s += `<rect x="${x0}" y="${y - 11}" width="8" height="22" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>`;
      // Pin shaft + tapered tip
      s += `<polygon points="${x0 + 8},${y - 5} ${x0 + 8 + len - 14},${y - 5} ${x0 + 8 + len},${y} ${x0 + 8 + len - 14},${y + 5} ${x0 + 8},${y + 5}" fill="${color}" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>`;
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0115',
    img_ids: ['IMG_0115'],
    strategy: 'B_기하단순화',
    defaultParams: { lengths: [160, 120, 195], color: '#cbd5e1' },
    variationParams: { lengths: [110, 185, 145], color: '#bfdbfe' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0115'] = draw;
  api['TPL_IMG_0115'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0116 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 280, H = 120;
    const L = p.leftItem || 'train';
    const R = p.rightItem || 'dragonfly';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Left large vehicle
    if (L === 'ship') {
      s += `<polygon points="24,72 132,72 118,92 38,92" fill="#3b82f6" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>`;
      s += `<rect x="46" y="48" width="54" height="24" rx="3" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.8"/>`;
      s += `<rect x="64" y="34" width="12" height="14" fill="#ef4444" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<circle cx="62" cy="60" r="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>`;
      s += `<circle cx="82" cy="60" r="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>`;
    } else {
      // Train
      s += `<rect x="26" y="48" width="96" height="34" rx="6" fill="#60a5fa" stroke="#1e293b" stroke-width="1.8"/>`;
      s += `<rect x="34" y="54" width="18" height="14" rx="2" fill="#eff6ff" stroke="#1e293b" stroke-width="1.4"/>`;
      s += `<rect x="58" y="54" width="18" height="14" rx="2" fill="#eff6ff" stroke="#1e293b" stroke-width="1.4"/>`;
      s += `<rect x="82" y="54" width="18" height="14" rx="2" fill="#eff6ff" stroke="#1e293b" stroke-width="1.4"/>`;
      s += `<rect x="102" y="36" width="12" height="12" fill="#f59e0b" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<circle cx="44" cy="86" r="8" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<circle cx="74" cy="86" r="8" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<circle cx="104" cy="86" r="8" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>`;
    }
    // Right small insect
    if (R === 'ladybug') {
      s += `<circle cx="215" cy="66" r="16" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"/>`;
      s += `<path d="M 204,54 Q 215,44 226,54 Z" fill="#1e293b"/>`;
      s += `<line x1="215" y1="50" x2="215" y2="82" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<circle cx="208" cy="64" r="2.5" fill="#1e293b"/><circle cx="222" cy="64" r="2.5" fill="#1e293b"/>`;
      s += `<circle cx="209" cy="74" r="2.5" fill="#1e293b"/><circle cx="221" cy="74" r="2.5" fill="#1e293b"/>`;
    } else {
      // Dragonfly (4 clear wings)
      s += `<ellipse cx="198" cy="56" rx="16" ry="5.5" transform="rotate(-15 198 56)" fill="#bae6fd" stroke="#1e293b" stroke-width="1.4"/>`;
      s += `<ellipse cx="232" cy="56" rx="16" ry="5.5" transform="rotate(15 232 56)" fill="#bae6fd" stroke="#1e293b" stroke-width="1.4"/>`;
      s += `<ellipse cx="200" cy="67" rx="13" ry="4.5" transform="rotate(12 200 67)" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.4"/>`;
      s += `<ellipse cx="230" cy="67" rx="13" ry="4.5" transform="rotate(-12 230 67)" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.4"/>`;
      s += `<rect x="212.5" y="52" width="5" height="32" rx="2.5" fill="#f59e0b" stroke="#1e293b" stroke-width="1.5"/>`;
      s += `<circle cx="215" cy="49" r="5" fill="#fbbf24" stroke="#1e293b" stroke-width="1.5"/>`;
    }
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0116',
    img_ids: ['IMG_0116'],
    strategy: 'A_테마교체',
    defaultParams: { leftItem: 'train', rightItem: 'dragonfly' },
    variationParams: { leftItem: 'ship', rightItem: 'ladybug' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0116'] = draw;
  api['TPL_IMG_0116'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0117 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 280, H = 120;
    const L = p.leftItem || 'scooter';
    const R = p.rightItem || 'truck';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Left small item
    if (L === 'skateboard') {
      s += `<rect x="28" y="76" width="68" height="8" rx="4" fill="#f97316" stroke="#1e293b" stroke-width="1.8"/>`;
      s += `<circle cx="42" cy="89" r="6" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<circle cx="82" cy="89" r="6" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>`;
    } else {
      // Scooter
      s += `<line x1="74" y1="36" x2="82" y2="82" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>`;
      s += `<line x1="66" y1="36" x2="80" y2="36" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>`;
      s += `<rect x="34" y="78" width="48" height="7" rx="3" fill="#3b82f6" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<circle cx="38" cy="88" r="7" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<circle cx="82" cy="88" r="7" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>`;
    }
    // Right large vehicle
    if (R === 'bus') {
      s += `<rect x="132" y="34" width="126" height="52" rx="8" fill="#facc15" stroke="#1e293b" stroke-width="2"/>`;
      for (let i = 0; i < 4; i++) {
        s += `<rect x="${142 + i * 28}" y="44" width="22" height="18" rx="2" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.4"/>`;
      }
      s += `<circle cx="160" cy="88" r="10" fill="#334155" stroke="#1e293b" stroke-width="1.8"/>`;
      s += `<circle cx="228" cy="88" r="10" fill="#334155" stroke="#1e293b" stroke-width="1.8"/>`;
    } else {
      // Truck
      s += `<rect x="134" y="36" width="84" height="48" rx="4" fill="#10b981" stroke="#1e293b" stroke-width="2"/>`;
      s += `<path d="M 218,48 L 244,48 L 254,66 L 254,84 L 218,84 Z" fill="#34d399" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>`;
      s += `<polygon points="224,53 241,53 248,66 224,66" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.4"/>`;
      s += `<circle cx="158" cy="87" r="10" fill="#334155" stroke="#1e293b" stroke-width="1.8"/>`;
      s += `<circle cx="236" cy="87" r="10" fill="#334155" stroke="#1e293b" stroke-width="1.8"/>`;
    }
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0117',
    img_ids: ['IMG_0117'],
    strategy: 'A_테마교체',
    defaultParams: { leftItem: 'scooter', rightItem: 'truck' },
    variationParams: { leftItem: 'skateboard', rightItem: 'bus' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0117'] = draw;
  api['TPL_IMG_0117'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0118 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 240, H = 130;
    const heights = p.heights || [88, 52];
    const barC = p.barColor || '#3b82f6';
    const postC = p.postColor || '#10b981';
    const baseY = 112;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += `<line x1="20" y1="${baseY}" x2="${W - 20}" y2="${baseY}" stroke="#94a3b8" stroke-width="1.5"/>`;
    // Frame 1: x=42..112, Frame 2: x=112..182 (shared or separate posts)
    const h1 = heights[0], h2 = heights[1];
    // Left frame
    s += `<line x1="46" y1="${baseY - h1 + 6}" x2="114" y2="${baseY - h1 + 6}" stroke="${barC}" stroke-width="4" stroke-linecap="round"/>`;
    s += `<rect x="44" y="${baseY - h1}" width="6" height="${h1}" rx="2" fill="${postC}" stroke="#1e293b" stroke-width="1.4"/>`;
    // Middle shared/tall post
    const hMid = Math.max(h1, h2);
    s += `<line x1="114" y1="${baseY - h2 + 6}" x2="182" y2="${baseY - h2 + 6}" stroke="${barC}" stroke-width="4" stroke-linecap="round"/>`;
    s += `<rect x="111" y="${baseY - hMid}" width="6" height="${hMid}" rx="2" fill="${postC}" stroke="#1e293b" stroke-width="1.4"/>`;
    s += `<rect x="179" y="${baseY - h2}" width="6" height="${h2}" rx="2" fill="${postC}" stroke="#1e293b" stroke-width="1.4"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0118',
    img_ids: ['IMG_0118'],
    strategy: 'B_기하단순화',
    defaultParams: { heights: [88, 52], barColor: '#3b82f6', postColor: '#10b981' },
    variationParams: { heights: [54, 92], barColor: '#f97316', postColor: '#6366f1' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0118'] = draw;
  api['TPL_IMG_0118'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0119 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawPerson(cx, baseY, h, shirtColor, hairColor) {
    const headR = 10;
    const headY = baseY - h + headR;
    const bodyTop = headY + headR + 1;
    const legTop = baseY - h * 0.34;
    const bodyH = Math.max(12, legTop - bodyTop);
    let g = '';
    // Legs
    g += `<line x1="${cx - 4}" y1="${fmt(legTop)}" x2="${cx - 4}" y2="${baseY}" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>`;
    g += `<line x1="${cx + 4}" y1="${fmt(legTop)}" x2="${cx + 4}" y2="${baseY}" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>`;
    // Torso
    g += `<rect x="${cx - 9}" y="${fmt(bodyTop)}" width="18" height="${fmt(bodyH)}" rx="4" fill="${shirtColor}" stroke="#1e293b" stroke-width="1.5"/>`;
    // Head
    g += `<circle cx="${cx}" cy="${fmt(headY)}" r="${headR}" fill="#fef3c7" stroke="#1e293b" stroke-width="1.5"/>`;
    g += `<path d="M ${cx - headR},${fmt(headY - 2)} Q ${cx},${fmt(headY - headR - 5)} ${cx + headR},${fmt(headY - 2)} Z" fill="${hairColor}" stroke="#1e293b" stroke-width="1.3"/>`;
    g += `<circle cx="${cx - 3.5}" cy="${fmt(headY + 1)}" r="1.2" fill="#1e293b"/><circle cx="${cx + 3.5}" cy="${fmt(headY + 1)}" r="1.2" fill="#1e293b"/>`;
    return g;
  }
  function draw(p) {
    const W = 320, H = 140;
    const heights = p.heights || [76, 66, 98, 90, 64, 60];
    const names = p.names || ['윤서', '', '', '', '', ''];
    const colors = p.colors || ['#60a5fa','#a78bfa','#34d399','#fbbf24','#38bdf8','#f472b6'];
    const hairs = ['#1e293b','#475569','#334155','#1e293b','#475569','#334155'];
    const baseY = 112;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += `<rect x="14" y="${baseY}" width="${W - 28}" height="8" rx="2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>`;
    heights.forEach((h, i) => {
      const cx = 36 + i * 49;
      s += drawPerson(cx, baseY, h, colors[i % colors.length], hairs[i % hairs.length]);
      if (names[i]) {
        s += textHalo(cx, baseY + 18, names[i], { fontSize: 12, fill: '#1e293b' });
      }
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0119',
    img_ids: ['IMG_0119'],
    strategy: 'C_동형오리지널',
    defaultParams: { heights: [76, 66, 98, 90, 64, 60], names: ['윤서', '', '', '', '', ''], colors: ['#60a5fa','#a78bfa','#34d399','#fbbf24','#38bdf8','#f472b6'] },
    variationParams: { heights: [72, 92, 65, 96, 86, 62], names: ['윤서', '', '', '', '', ''], colors: ['#f472b6','#34d399','#fbbf24','#60a5fa','#a78bfa','#38bdf8'] },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0119'] = draw;
  api['TPL_IMG_0119'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0120 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 240, H = 145;
    const tilt = p.tilt || 'left';
    const dy = tilt === 'left' ? 14 : (tilt === 'right' ? -14 : 0);
    const lx = 58, rx = 182;
    const ly = 54 + dy, ry = 54 - dy;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Stand
    s += `<rect x="78" y="122" width="84" height="10" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `<rect x="116" y="54" width="8" height="68" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>`;
    // Beam
    s += `<line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>`;
    s += `<circle cx="120" cy="54" r="5" fill="#f59e0b" stroke="#1e293b" stroke-width="1.6"/>`;
    // Left pan & item
    s += `<line x1="${lx}" y1="${ly}" x2="${lx - 18}" y2="${ly + 24}" stroke="#64748b" stroke-width="1.4"/>`;
    s += `<line x1="${lx}" y1="${ly}" x2="${lx + 18}" y2="${ly + 24}" stroke="#64748b" stroke-width="1.4"/>`;
    s += `<path d="M ${lx - 24},${ly + 24} Q ${lx},${ly + 32} ${lx + 24},${ly + 24} Z" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>`;
    s += `<circle cx="${lx}" cy="${ly + 14}" r="12" fill="${p.leftColor || '#86efac'}" stroke="#1e293b" stroke-width="1.6"/>`;
    s += textHalo(lx, ly + 42, p.leftLabel || '멜론', { fontSize: 12 });
    // Right pan & item
    s += `<line x1="${rx}" y1="${ry}" x2="${rx - 18}" y2="${ry + 24}" stroke="#64748b" stroke-width="1.4"/>`;
    s += `<line x1="${rx}" y1="${ry}" x2="${rx + 18}" y2="${ry + 24}" stroke="#64748b" stroke-width="1.4"/>`;
    s += `<path d="M ${rx - 24},${ry + 24} Q ${rx},${ry + 32} ${rx + 24},${ry + 24} Z" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>`;
    s += `<circle cx="${rx}" cy="${ry + 14}" r="11" fill="${p.rightColor || '#fde047'}" stroke="#1e293b" stroke-width="1.6"/>`;
    s += textHalo(rx, ry + 42, p.rightLabel || '배', { fontSize: 12 });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0120',
    img_ids: ['IMG_0120'],
    strategy: 'B_기하단순화',
    defaultParams: { leftLabel: '멜론', rightLabel: '배', leftColor: '#86efac', rightColor: '#fde047', tilt: 'left' },
    variationParams: { leftLabel: '참외', rightLabel: '수박', leftColor: '#fde047', rightColor: '#4ade80', tilt: 'right' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0120'] = draw;
  api['TPL_IMG_0120'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0121 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawFruit(kind, cx, cy) {
    if (kind === 'pineapple') {
      return `<path d="M ${cx - 8},${cy - 22} L ${cx},${cy - 38} L ${cx + 8},${cy - 22} Z" fill="#22c55e" stroke="#1e293b" stroke-width="1.6"/>` +
             `<ellipse cx="${cx}" cy="${cy + 2}" rx="20" ry="26" fill="#fbbf24" stroke="#1e293b" stroke-width="1.8"/>` +
             `<line x1="${cx - 12}" y1="${cy - 10}" x2="${cx + 12}" y2="${cy + 14}" stroke="#d97706" stroke-width="1.2"/>` +
             `<line x1="${cx + 12}" y1="${cy - 10}" x2="${cx - 12}" y2="${cy + 14}" stroke="#d97706" stroke-width="1.2"/>`;
    }
    if (kind === 'pumpkin') {
      return `<rect x="${cx - 3}" y="${cy - 30}" width="6" height="9" fill="#15803d" stroke="#1e293b" stroke-width="1.4"/>` +
             `<ellipse cx="${cx}" cy="${cy + 2}" rx="26" ry="22" fill="#f97316" stroke="#1e293b" stroke-width="1.8"/>` +
             `<ellipse cx="${cx}" cy="${cy + 2}" rx="12" ry="22" fill="none" stroke="#c2410c" stroke-width="1.3"/>`;
    }
    if (kind === 'cherry' || kind === 'blueberry') {
      const col = kind === 'cherry' ? '#ef4444' : '#3b82f6';
      return `<path d="M ${cx},${cy + 8} Q ${cx + 2},${cy - 4} ${cx + 6},${cy - 6}" fill="none" stroke="#15803d" stroke-width="1.6"/>` +
             `<circle cx="${cx}" cy="${cy + 14}" r="8" fill="${col}" stroke="#1e293b" stroke-width="1.6"/>`;
    }
    if (kind === 'apple') {
      return `<rect x="${cx - 2}" y="${cy - 20}" width="4" height="8" fill="#78350f"/>` +
             `<circle cx="${cx}" cy="${cy + 4}" r="16" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"/>`;
    }
    // orange
    return `<circle cx="${cx}" cy="${cy + 4}" r="16" fill="#fb923c" stroke="#1e293b" stroke-width="1.8"/>` +
           `<ellipse cx="${cx + 4}" cy="${cy - 14}" rx="6" ry="3" fill="#22c55e" stroke="#1e293b" stroke-width="1.2"/>`;
  }
  function draw(p) {
    const W = 260, H = 110;
    const items = p.items || ['pineapple', 'cherry', 'orange'];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    [52, 130, 208].forEach((cx, i) => {
      s += drawFruit(items[i], cx, 58);
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0121',
    img_ids: ['IMG_0121'],
    strategy: 'A_테마교체',
    defaultParams: { items: ['pineapple', 'cherry', 'orange'] },
    variationParams: { items: ['pumpkin', 'blueberry', 'apple'] },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0121'] = draw;
  api['TPL_IMG_0121'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0122 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawMiniKid(cx, cy, shirt) {
    return `<rect x="${cx - 7}" y="${fmt(cy - 18)}" width="14" height="16" rx="3" fill="${shirt}" stroke="#1e293b" stroke-width="1.5"/>` +
           `<circle cx="${cx}" cy="${fmt(cy - 27)}" r="8.5" fill="#fef3c7" stroke="#1e293b" stroke-width="1.5"/>` +
           `<path d="M ${cx - 8.5},${fmt(cy - 29)} Q ${cx},${fmt(cy - 38)} ${cx + 8.5},${fmt(cy - 29)} Z" fill="#334155"/>`;
  }
  function draw(p) {
    const W = 310, H = 135;
    const seesaws = p.seesaws || [
      { left: '현준', right: '민서', tilt: 'left' },
      { left: '현준', right: '수아', tilt: 'left' }
    ];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    const shirts = ['#60a5fa', '#f472b6', '#34d399', '#fbbf24'];
    seesaws.forEach((sw, idx) => {
      const cx = idx === 0 ? 80 : 230;
      const baseY = 98;
      const dy = sw.tilt === 'left' ? 11 : -11;
      const lx = cx - 48, rx = cx + 48;
      const ly = baseY - 18 + dy, ry = baseY - 18 - dy;
      // Fulcrum
      s += `<polygon points="${cx},${baseY - 18} ${cx - 12},${baseY} ${cx + 12},${baseY}" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>`;
      // Plank
      s += `<line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>`;
      s += drawMiniKid(lx + 8, ly - 2, shirts[(idx * 2) % 4]);
      s += drawMiniKid(rx - 8, ry - 2, shirts[(idx * 2 + 1) % 4]);
      s += textHalo(lx + 8, baseY + 18, sw.left, { fontSize: 12 });
      s += textHalo(rx - 8, baseY + 18, sw.right, { fontSize: 12 });
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0122',
    img_ids: ['IMG_0122'],
    strategy: 'C_동형오리지널',
    defaultParams: { seesaws: [{ left: '현준', right: '민서', tilt: 'left' }, { left: '현준', right: '수아', tilt: 'left' }] },
    variationParams: { seesaws: [{ left: '민준', right: '서연', tilt: 'right' }, { left: '서연', right: '지우', tilt: 'left' }] },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0122'] = draw;
  api['TPL_IMG_0122'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0123 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 240, H = 210;
    const pairs = p.pairs || [];
    const pos = [[24, 14], [130, 14], [24, 78], [130, 78], [24, 144]];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    pairs.forEach((pr, i) => {
      const [ox, oy] = pos[i] || [24, 14];
      const yShift = pr.dy < 0 ? -pr.dy : 0;
      s += `<rect x="${ox}" y="${oy + yShift}" width="${pr.w1}" height="${pr.h1}" fill="#fef3c7" stroke="#475569" stroke-width="1.3"/>`;
      s += `<rect x="${ox + pr.dx}" y="${oy + yShift + pr.dy}" width="${pr.w2}" height="${pr.h2}" fill="#fecdd3" fill-opacity="0.88" stroke="#be123c" stroke-width="1.3"/>`;
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0123',
    img_ids: ['IMG_0123'],
    strategy: 'STD',
    defaultParams: { pairs: [{w1:36,h1:48,w2:26,h2:26,dx:0,dy:22},{w1:48,h1:32,w2:28,h2:20,dx:0,dy:12},{w1:32,h1:44,w2:20,h2:26,dx:0,dy:18},{w1:38,h1:30,w2:34,h2:20,dx:18,dy:0},{w1:44,h1:30,w2:28,h2:24,dx:8,dy:-10}] },
    variationParams: { pairs: [{w1:42,h1:36,w2:22,h2:24,dx:0,dy:12},{w1:36,h1:44,w2:24,h2:20,dx:16,dy:24},{w1:46,h1:34,w2:30,h2:22,dx:0,dy:12},{w1:32,h1:46,w2:20,h2:30,dx:0,dy:16},{w1:40,h1:32,w2:26,h2:22,dx:0,dy:10}] },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0123'] = draw;
  api['TPL_IMG_0123'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0124 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 280, H = 105;
    const rects = p.rects || [];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    rects.forEach((r, i) => {
      const cx = 54 + i * 86;
      const cy = 52;
      const x = cx - r.w / 2, y = cy - r.h / 2;
      s += `<rect x="${fmt(x)}" y="${fmt(y)}" width="${r.w}" height="${r.h}" fill="${r.fill}" stroke="${r.stroke}" stroke-width="1.8"/>`;
      if (r.inner === 'frame') {
        s += `<rect x="${fmt(x + 5)}" y="${fmt(y + 5)}" width="${r.w - 10}" height="${r.h - 10}" fill="#ffffff" stroke="${r.stroke}" stroke-width="1"/>`;
      } else if (r.inner === 'stamp') {
        s += `<rect x="${fmt(x + 3)}" y="${fmt(y + 3)}" width="${r.w - 6}" height="${r.h - 6}" fill="none" stroke="${r.stroke}" stroke-width="0.9" stroke-dasharray="2,2"/>`;
      }
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0124',
    img_ids: ['IMG_0124'],
    strategy: 'B_기하단순화',
    defaultParams: { rects: [{w:64,h:64,fill:'#fce7f3',stroke:'#db2777',inner:'none'},{w:18,h:22,fill:'#f1f5f9',stroke:'#64748b',inner:'stamp'},{w:44,h:34,fill:'#fef3c7',stroke:'#d97706',inner:'frame'}] },
    variationParams: { rects: [{w:24,h:28,fill:'#f1f5f9',stroke:'#64748b',inner:'stamp'},{w:68,h:54,fill:'#dbeafe',stroke:'#2563eb',inner:'frame'},{w:46,h:46,fill:'#dcfce7',stroke:'#16a34a',inner:'none'}] },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0124'] = draw;
  api['TPL_IMG_0124'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0125 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawFlask(cx, baseY, sc, fill, stroke) {
    const nw = 10 * sc, bw = 32 * sc, h = 76 * sc, neckY = baseY - h, shY = baseY - h * 0.66;
    const d = `M ${fmt(cx - nw - 3)},${fmt(neckY)} L ${fmt(cx - nw)},${fmt(neckY + 6)} L ${fmt(cx - nw)},${fmt(shY)} L ${fmt(cx - bw)},${fmt(baseY - 6)} Q ${fmt(cx - bw)},${baseY} ${fmt(cx - bw + 6)},${baseY} L ${fmt(cx + bw - 6)},${baseY} Q ${fmt(cx + bw)},${baseY} ${fmt(cx + bw)},${fmt(baseY - 6)} L ${fmt(cx + nw)},${fmt(shY)} L ${fmt(cx + nw)},${fmt(neckY + 6)} L ${fmt(cx + nw + 3)},${fmt(neckY)} Z`;
    return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="1.7" stroke-linejoin="round"/>`;
  }
  function draw(p) {
    const W = 220, H = 120;
    const scales = p.scales || [1.0, 0.65];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += drawFlask(68, 102, scales[0], p.fill || '#eff6ff', p.stroke || '#64748b');
    s += drawFlask(156, 102, scales[1], p.fill || '#eff6ff', p.stroke || '#64748b');
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0125',
    img_ids: ['IMG_0125'],
    strategy: 'B_기하단순화',
    defaultParams: { scales: [1.0, 0.65], fill: '#eff6ff', stroke: '#64748b' },
    variationParams: { scales: [0.62, 1.02], fill: '#ecfeff', stroke: '#475569' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0125'] = draw;
  api['TPL_IMG_0125'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0126 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawVessel(kind, cx, baseY) {
    if (kind === 'kettle') {
      return `<path d="M ${cx - 18},${baseY - 46} Q ${cx},${baseY - 68} ${cx + 18},${baseY - 46}" fill="none" stroke="#b91c1c" stroke-width="3.5" stroke-linecap="round"/>` +
             `<path d="M ${cx - 26},${baseY - 12} L ${cx - 34},${baseY - 26} L ${cx - 24},${baseY - 22}" fill="#e2e8f0" stroke="#334155" stroke-width="1.6" stroke-linejoin="round"/>` +
             `<ellipse cx="${cx}" cy="${baseY - 22}" rx="26" ry="22" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>` +
             `<rect x="${cx - 12}" y="${baseY - 46}" width="24" height="6" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>`;
    }
    if (kind === 'bottle') {
      return `<rect x="${cx - 6}" y="${baseY - 52}" width="12" height="10" rx="2" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>` +
             `<path d="M ${cx - 6},${baseY - 42} L ${cx - 14},${baseY - 30} L ${cx - 14},${baseY} L ${cx + 14},${baseY} L ${cx + 14},${baseY - 30} L ${cx + 6},${baseY - 42} Z" fill="#f1f5f9" stroke="#334155" stroke-width="1.7" stroke-linejoin="round"/>`;
    }
    // cup
    return `<polygon points="${cx - 10},${baseY - 22} ${cx + 10},${baseY - 22} ${cx + 7},${baseY} ${cx - 7},${baseY}" fill="#bae6fd" stroke="#334155" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  function draw(p) {
    const W = 260, H = 105;
    const order = p.order || ['bottle', 'kettle', 'cup'];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    order.forEach((k, i) => {
      s += drawVessel(k, 48 + i * 82, 88);
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0126',
    img_ids: ['IMG_0126'],
    strategy: 'B_기하단순화',
    defaultParams: { order: ['bottle', 'kettle', 'cup'] },
    variationParams: { order: ['cup', 'kettle', 'bottle'] },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0126'] = draw;
  api['TPL_IMG_0126'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0127 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const beakers = p.beakers || [{label:'',fillRatio:0.65},{label:'',fillRatio:0.28},{label:'',fillRatio:0.85}];
    const bw = 54, bh = 72, gap = 24, padX = 24;
    const totalW = padX * 2 + beakers.length * bw + (beakers.length - 1) * gap;
    const H = 110;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${H}" width="${totalW}" height="${H}">`;
    s += `<rect width="${totalW}" height="${H}" fill="#ffffff"/>`;
    beakers.forEach((b, i) => {
      const x = padX + i * (bw + gap), y = 18;
      const r = Math.max(0, Math.min(0.9, Number(b.fillRatio || 0)));
      if (r > 0) {
        const lh = bh * r, ly = y + bh - lh;
        s += `<rect x="${x + 1}" y="${fmt(ly)}" width="${bw - 2}" height="${fmt(lh)}" fill="#bbdefb"/>`;
        s += `<ellipse cx="${x + bw / 2}" cy="${fmt(ly)}" rx="${bw / 2 - 1}" ry="4" fill="#e3f2fd" stroke="#0d47a1" stroke-width="1"/>`;
      }
      s += `<path d="M ${x - 3},${y} L ${x},${y + 4} L ${x},${y + bh - 4} Q ${x},${y + bh} ${x + 6},${y + bh} L ${x + bw - 6},${y + bh} Q ${x + bw},${y + bh} ${x + bw},${y + bh - 4} L ${x + bw},${y + 4} L ${x + bw + 3},${y}" fill="none" stroke="#475569" stroke-width="1.6"/>`;
      s += `<ellipse cx="${x + bw / 2}" cy="${y}" rx="${bw / 2 + 2}" ry="4.5" fill="none" stroke="#475569" stroke-width="1.3"/>`;
      if (b.label) s += textHalo(x + bw / 2, y + bh + 13, b.label, { fontSize: 13, fontWeight: '700' });
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0127',
    img_ids: ['IMG_0127'],
    strategy: 'STD',
    defaultParams: { beakers: [{label: '', fillRatio: 0.65}, {label: '', fillRatio: 0.28}, {label: '', fillRatio: 0.85}], liquidColor: '파랑' },
    variationParams: { beakers: [{label: '', fillRatio: 0.82}, {label: '', fillRatio: 0.48}, {label: '', fillRatio: 0.22}], liquidColor: '초록' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return PT && PT.drawBeakersN ? PT.drawBeakersN(p) : draw(p);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0127'] = draw;
  api['TPL_IMG_0127'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0128 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 140, H = 120;
    const c = p.color || '#3b82f6', rc = p.rimColor || '#1d4ed8';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += `<path d="M 38,38 Q 70,10 102,38" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>`;
    s += `<polygon points="38,38 102,38 92,98 48,98" fill="${c}" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>`;
    s += `<rect x="34" y="34" width="72" height="9" rx="4" fill="${rc}" stroke="#1e293b" stroke-width="1.8"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0128',
    img_ids: ['IMG_0128'],
    strategy: 'B_기하단순화',
    defaultParams: { color: '#3b82f6', rimColor: '#1d4ed8' },
    variationParams: { color: '#10b981', rimColor: '#047857' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0128'] = draw;
  api['TPL_IMG_0128'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0129 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 260, H = 135;
    const cups = p.cups || [];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    cups.forEach(c => {
      const topW = c.w, botW = c.w * 0.78, h = c.h;
      const x0 = c.x - topW / 2, x1 = c.x + topW / 2;
      const bx0 = c.x - botW / 2, bx1 = c.x + botW / 2;
      const y0 = c.y - h, y1 = c.y;
      const lh = h * (c.r || 0.65);
      const ly = y1 - lh;
      const lw = botW + (topW - botW) * (c.r || 0.65);
      s += `<polygon points="${fmt(c.x - lw / 2)},${fmt(ly)} ${fmt(c.x + lw / 2)},${fmt(ly)} ${fmt(bx1)},${fmt(y1)} ${fmt(bx0)},${fmt(y1)}" fill="#bae6fd"/>`;
      s += `<polygon points="${fmt(x0)},${fmt(y0)} ${fmt(x1)},${fmt(y0)} ${fmt(bx1)},${fmt(y1)} ${fmt(bx0)},${fmt(y1)}" fill="none" stroke="#334155" stroke-width="1.6" stroke-linejoin="round"/>`;
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0129',
    img_ids: ['IMG_0129'],
    strategy: 'B_기하단순화',
    defaultParams: { cups: [{x:50,y:45,w:26,h:28,r:0.65},{x:50,y:112,w:42,h:46,r:0.75},{x:135,y:50,w:32,h:34,r:0.65},{x:135,y:112,w:28,h:32,r:0.7},{x:215,y:52,w:18,h:20,r:0.6}] },
    variationParams: { cups: [{x:50,y:112,w:20,h:22,r:0.6},{x:110,y:52,w:38,h:40,r:0.7},{x:110,y:112,w:28,h:30,r:0.65},{x:195,y:52,w:30,h:36,r:0.75},{x:195,y:112,w:44,h:46,r:0.7}] },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0129'] = draw;
  api['TPL_IMG_0129'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0130 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function unitBar(x, y, len, deg, col) {
    return `<g transform="translate(${fmt(x)},${fmt(y)}) rotate(${deg})">` +
           `<rect x="0" y="-4.5" width="${len}" height="9" rx="2" fill="${col}" stroke="#1e293b" stroke-width="1.4"/>` +
           `<rect x="${len - 8}" y="-4.5" width="8" height="9" rx="1" fill="#fde047" stroke="#1e293b" stroke-width="1.2"/>` +
           `</g>`;
  }
  function draw(p) {
    const W = 280, H = 105;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Left group
    (p.leftRows || []).forEach(seg => { s += unitBar(18 + seg[0], 24, seg[1] - seg[0], 0, '#60a5fa'); });
    (p.leftMid || []).forEach(seg => { s += unitBar(18 + seg[0], 48, seg[1] - seg[0], 0, '#60a5fa'); });
    (p.leftBot || []).forEach(seg => { s += unitBar(18 + seg[0], 72, seg[1] - seg[0], 0, '#60a5fa'); });
    // Right group
    (p.rightTop || []).forEach(b => { s += unitBar(152 + b.x, 32 + b.y, 54, b.deg, '#34d399'); });
    (p.rightBot || []).forEach(b => { s += unitBar(152 + b.x, 54 + b.y, 54, b.deg, '#34d399'); });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0130',
    img_ids: ['IMG_0130'],
    strategy: 'B_기하단순화',
    defaultParams: { leftRows: [[0,54],[56,110]], leftMid: [[0,42],[44,86]], leftBot: [[0,54],[56,110]], rightTop: [{x:0,y:0,deg:0},{x:58,y:0,deg:0}], rightBot: [{x:0,y:22,deg:0},{x:58,y:16,deg:14}] },
    variationParams: { leftRows: [[0,50],[52,102]], leftMid: [[0,50],[60,110]], leftBot: [[0,50],[52,102]], rightTop: [{x:0,y:0,deg:0},{x:54,y:6,deg:-10}], rightBot: [{x:0,y:24,deg:0},{x:54,y:24,deg:0}] },
    render: function(params, PT) {
      const p = Object.assign({}, template.defaultParams, params || {});
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0130'] = draw;
  api['TPL_IMG_0130'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0131 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function bar(x, y, w, deg, c) {
    return `<g transform="translate(${fmt(x)},${fmt(y)}) rotate(${deg})"><rect x="0" y="-4" width="${w}" height="8" rx="2" fill="${c}" stroke="#1e293b" stroke-width="1.4"/></g>`;
  }
  function draw(p) {
    const W = 280, H = 95;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += bar(16, 22, p.topLen / 2, 0, '#60a5fa') + bar(18 + p.topLen / 2, 22, p.topLen / 2, 0, '#60a5fa');
    s += bar(16, 46, p.midLen, 0, '#93c5fd');
    s += bar(16, 70, p.botLen / 2, 0, '#60a5fa') + bar(18 + p.botLen / 2, 70, p.botLen / 2, 0, '#60a5fa');
    const d1 = p.rightAngled ? 12 : 0;
    s += bar(154, 30, 52, 0, '#38bdf8') + bar(208, 30, 52, d1, '#38bdf8');
    s += bar(154, 62, 52, 0, '#38bdf8') + bar(208, 62, 52, -d1, '#38bdf8');
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0131',
    img_ids: ['IMG_0131'],
    strategy: 'B_기하단순화',
    defaultParams: { topLen: 112, midLen: 92, botLen: 112, rightAngled: true },
    variationParams: { topLen: 100, midLen: 116, botLen: 100, rightAngled: false },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0131'] = draw;
  api['TPL_IMG_0131'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0132 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 270, H = 195;
    const items = p.items || [];
    const x0 = 66;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += `<line x1="${x0 - 4}" y1="12" x2="${x0 - 4}" y2="182" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="3,2"/>`;
    items.forEach((it, i) => {
      const y = 26 + i * 36;
      s += textHalo(32, y, it.name, { fontSize: 12 });
      if (it.kind === 'scissors') {
        s += `<circle cx="${x0 + 10}" cy="${y - 6}" r="6" fill="none" stroke="#ef4444" stroke-width="2.5"/>`;
        s += `<circle cx="${x0 + 10}" cy="${y + 6}" r="6" fill="none" stroke="#ef4444" stroke-width="2.5"/>`;
        s += `<polygon points="${x0 + 18},${y - 4} ${x0 + it.len},${y} ${x0 + 18},${y + 4}" fill="#cbd5e1" stroke="#334155" stroke-width="1.4"/>`;
      } else if (it.kind === 'pencil') {
        s += `<rect x="${x0}" y="${y - 5}" width="${it.len - 16}" height="10" fill="#fbbf24" stroke="#334155" stroke-width="1.5"/>`;
        s += `<polygon points="${x0 + it.len - 16},${y - 5} ${x0 + it.len},${y} ${x0 + it.len - 16},${y + 5}" fill="#fef3c7" stroke="#334155" stroke-width="1.4"/>`;
      } else if (it.kind === 'clip') {
        s += `<rect x="${x0}" y="${y - 5}" width="${it.len}" height="10" rx="5" fill="none" stroke="#64748b" stroke-width="2"/>`;
      } else if (it.kind === 'glue') {
        s += `<rect x="${x0}" y="${y - 8}" width="${it.len}" height="16" rx="3" fill="#22c55e" stroke="#334155" stroke-width="1.5"/>`;
        s += `<rect x="${x0 + it.len - 16}" y="${y - 8}" width="16" height="16" rx="2" fill="#facc15" stroke="#334155" stroke-width="1.5"/>`;
      } else {
        s += `<rect x="${x0}" y="${y - 7}" width="${it.len}" height="14" rx="2" fill="#f97316" stroke="#334155" stroke-width="1.5"/>`;
        s += `<rect x="${x0 + it.len * 0.65}" y="${y - 7}" width="${it.len * 0.35}" height="14" rx="2" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>`;
      }
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0132',
    img_ids: ['IMG_0132'],
    strategy: 'B_기하단순화',
    defaultParams: { items: [{name:'가위',len:120,kind:'scissors'},{name:'연필',len:145,kind:'pencil'},{name:'클립',len:38,kind:'clip'},{name:'딱풀',len:72,kind:'glue'},{name:'지우개',len:50,kind:'eraser'}] },
    variationParams: { items: [{name:'가위',len:135,kind:'scissors'},{name:'연필',len:118,kind:'pencil'},{name:'클립',len:42,kind:'clip'},{name:'딱풀',len:86,kind:'glue'},{name:'지우개',len:56,kind:'eraser'}] },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0132'] = draw;
  api['TPL_IMG_0132'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0133 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 240, H = 130;
    const baseY = 114;
    const lh = p.leftH || 38, rh = p.rightH || 102;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += `<line x1="20" y1="${baseY}" x2="${W - 20}" y2="${baseY}" stroke="#cbd5e1" stroke-width="1.5"/>`;
    if (p.theme === 'cactus') {
      // Left tall saguaro, right small mushroom/sprout
      s += `<rect x="64" y="${baseY - lh}" width="16" height="${lh}" rx="8" fill="#22c55e" stroke="#1e293b" stroke-width="1.8"/>`;
      s += `<path d="M 64,${baseY - lh * 0.5} L 50,${baseY - lh * 0.5} L 50,${baseY - lh * 0.72}" fill="none" stroke="#22c55e" stroke-width="8" stroke-linecap="round"/>`;
      s += `<rect x="166" y="${baseY - rh * 0.5}" width="12" height="${rh * 0.5}" fill="#fef3c7" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<path d="M 152,${baseY - rh * 0.5} Q 172,${baseY - rh - 10} 192,${baseY - rh * 0.5} Z" fill="#ef4444" stroke="#1e293b" stroke-width="1.6"/>`;
    } else {
      // Desk lamp (short) vs streetlamp (tall)
      s += `<rect x="52" y="${baseY - 6}" width="32" height="6" rx="2" fill="#475569"/>`;
      s += `<line x1="68" y1="${baseY - 6}" x2="68" y2="${baseY - lh + 10}" stroke="#64748b" stroke-width="3.5"/>`;
      s += `<polygon points="54,${baseY - lh + 12} 82,${baseY - lh + 12} 76,${baseY - lh} 60,${baseY - lh}" fill="#fde047" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<rect x="160" y="${baseY - 8}" width="24" height="8" rx="2" fill="#334155"/>`;
      s += `<rect x="169" y="${baseY - rh}" width="6" height="${rh - 8}" fill="#475569" stroke="#1e293b" stroke-width="1.4"/>`;
      s += `<circle cx="172" cy="${baseY - rh - 4}" r="11" fill="#fef08a" stroke="#1e293b" stroke-width="1.8"/>`;
    }
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0133',
    img_ids: ['IMG_0133'],
    strategy: 'A_테마교체',
    defaultParams: { leftH: 38, rightH: 102, theme: 'lamp' },
    variationParams: { leftH: 96, rightH: 42, theme: 'cactus' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0133'] = draw;
  api['TPL_IMG_0133'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0134 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawKid(cx, baseY, h, shirt) {
    const hr = 11, hy = baseY - h + hr;
    const bt = hy + hr + 2, lt = baseY - h * 0.35;
    return `<line x1="${cx - 5}" y1="${fmt(lt)}" x2="${cx - 5}" y2="${baseY}" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>` +
           `<line x1="${cx + 5}" y1="${fmt(lt)}" x2="${cx + 5}" y2="${baseY}" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>` +
           `<rect x="${cx - 11}" y="${fmt(bt)}" width="22" height="${fmt(Math.max(12, lt - bt))}" rx="5" fill="${shirt}" stroke="#1e293b" stroke-width="1.6"/>` +
           `<circle cx="${cx}" cy="${fmt(hy)}" r="${hr}" fill="#fef3c7" stroke="#1e293b" stroke-width="1.6"/>` +
           `<path d="M ${cx - hr},${fmt(hy - 2)} Q ${cx},${fmt(hy - hr - 5)} ${cx + hr},${fmt(hy - 2)} Z" fill="#334155"/>` +
           `<circle cx="${cx - 3.5}" cy="${fmt(hy + 1)}" r="1.4" fill="#1e293b"/><circle cx="${cx + 3.5}" cy="${fmt(hy + 1)}" r="1.4" fill="#1e293b"/>`;
  }
  function draw(p) {
    const W = 250, H = 135;
    const heights = p.heights || [72, 102, 86];
    const colors = p.colors || ['#f472b6', '#60a5fa', '#a78bfa'];
    const baseY = 120;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += `<line x1="20" y1="${baseY}" x2="${W - 20}" y2="${baseY}" stroke="#cbd5e1" stroke-width="1.5"/>`;
    heights.forEach((h, i) => {
      s += drawKid(52 + i * 73, baseY, h, colors[i % colors.length]);
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0134',
    img_ids: ['IMG_0134'],
    strategy: 'C_동형오리지널',
    defaultParams: { heights: [72, 102, 86], colors: ['#f472b6', '#60a5fa', '#a78bfa'] },
    variationParams: { heights: [98, 68, 84], colors: ['#34d399', '#fbbf24', '#60a5fa'] },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0134'] = draw;
  api['TPL_IMG_0134'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0135 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 280, H = 100;
    const items = p.items || [];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    let x = 22;
    items.forEach(it => {
      const cy = 52;
      if (it.kind === 'scissors') {
        s += `<circle cx="${x + 10}" cy="${cy - 7}" r="7" fill="none" stroke="#ef4444" stroke-width="2.5"/>`;
        s += `<circle cx="${x + 10}" cy="${cy + 7}" r="7" fill="none" stroke="#ef4444" stroke-width="2.5"/>`;
        s += `<polygon points="${x + 18},${cy - 4} ${x + it.len},${cy} ${x + 18},${cy + 4}" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>`;
      } else if (it.kind === 'case') {
        s += `<rect x="${x}" y="${cy - 18}" width="${it.len}" height="36" rx="5" fill="#4ade80" stroke="#1e293b" stroke-width="1.8"/>`;
        s += `<line x1="${x}" y1="${cy - 4}" x2="${x + it.len}" y2="${cy - 4}" stroke="#15803d" stroke-width="1.4"/>`;
      } else {
        s += `<rect x="${x}" y="${cy - 9}" width="${it.len}" height="18" rx="3" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>`;
      }
      x += it.len + 18;
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0135',
    img_ids: ['IMG_0135'],
    strategy: 'B_기하단순화',
    defaultParams: { items: [{kind:'scissors',len:78},{kind:'case',len:106},{kind:'eraser',len:34}] },
    variationParams: { items: [{kind:'eraser',len:36},{kind:'scissors',len:74},{kind:'case',len:112}] },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0135'] = draw;
  api['TPL_IMG_0135'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0136 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 250, H = 105;
    const lc = p.leftColor || '#94a3b8', rc = p.rightColor || '#cbd5e1';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Whole disc/cylinder (left)
    s += `<path d="M 28,46 L 28,68 A 46,14 0 0 0 120,68 L 120,46 Z" fill="${lc}" stroke="#1e293b" stroke-width="1.8"/>`;
    s += `<ellipse cx="74" cy="46" rx="46" ry="14" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>`;
    // Wedge slice (right)
    s += `<polygon points="154,54 214,44 214,72 154,72" fill="${rc}" stroke="#1e293b" stroke-width="1.7" stroke-linejoin="round"/>`;
    s += `<polygon points="154,54 192,38 214,44" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.7" stroke-linejoin="round"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0136',
    img_ids: ['IMG_0136'],
    strategy: 'B_기하단순화',
    defaultParams: { leftColor: '#94a3b8', rightColor: '#cbd5e1' },
    variationParams: { leftColor: '#fcd34d', rightColor: '#fde68a' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0136'] = draw;
  api['TPL_IMG_0136'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0137 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 230, H = 145;
    const dy = p.tilt === 'left' ? 14 : -14;
    const lx = 56, rx = 174, ly = 44 + dy, ry = 44 - dy;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += `<rect x="75" y="122" width="80" height="10" rx="3" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `<rect x="111" y="44" width="8" height="78" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `<line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#1e293b" stroke-width="3"/>`;
    s += `<circle cx="115" cy="44" r="5" fill="#64748b" stroke="#1e293b" stroke-width="1.5"/>`;
    // Left pan + apple-like circle
    s += `<line x1="${lx}" y1="${ly}" x2="${lx - 16}" y2="${ly + 24}" stroke="#64748b" stroke-width="1.4"/>`;
    s += `<line x1="${lx}" y1="${ly}" x2="${lx + 16}" y2="${ly + 24}" stroke="#64748b" stroke-width="1.4"/>`;
    s += `<path d="M ${lx - 22},${ly + 24} L ${lx + 22},${ly + 24} L ${lx + 16},${ly + 32} L ${lx - 16},${ly + 32} Z" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`;
    s += `<circle cx="${lx}" cy="${ly + 14}" r="11" fill="${p.leftColor || '#ef4444'}" stroke="#1e293b" stroke-width="1.6"/>`;
    // Right pan + rect bar
    s += `<line x1="${rx}" y1="${ry}" x2="${rx - 16}" y2="${ry + 24}" stroke="#64748b" stroke-width="1.4"/>`;
    s += `<line x1="${rx}" y1="${ry}" x2="${rx + 16}" y2="${ry + 24}" stroke="#64748b" stroke-width="1.4"/>`;
    s += `<path d="M ${rx - 22},${ry + 24} L ${rx + 22},${ry + 24} L ${rx + 16},${ry + 32} L ${rx - 16},${ry + 32} Z" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`;
    s += `<rect x="${rx - 13}" y="${ry + 11}" width="26" height="12" rx="2" fill="${p.rightColor || '#78350f'}" stroke="#1e293b" stroke-width="1.5"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0137',
    img_ids: ['IMG_0137'],
    strategy: 'B_기하단순화',
    defaultParams: { tilt: 'left', leftColor: '#ef4444', rightColor: '#78350f' },
    variationParams: { tilt: 'right', leftColor: '#f59e0b', rightColor: '#78350f' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0137'] = draw;
  api['TPL_IMG_0137'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0138 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawInst(kind, cx, cy) {
    if (kind === 'triangle') {
      return `<polygon points="${cx},${cy - 18} ${cx - 18},${cy + 14} ${cx + 18},${cy + 14}" fill="none" stroke="#64748b" stroke-width="3.2" stroke-linejoin="round"/>`;
    }
    if (kind === 'drum') {
      return `<ellipse cx="${cx}" cy="${cy + 14}" rx="28" ry="9" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>` +
             `<rect x="${cx - 28}" y="${cy - 16}" width="56" height="30" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"/>` +
             `<ellipse cx="${cx}" cy="${cy - 16}" rx="28" ry="9" fill="#fef3c7" stroke="#1e293b" stroke-width="1.8"/>`;
    }
    // xylophone
    let g = `<rect x="${cx - 26}" y="${cy - 12}" width="52" height="24" rx="3" fill="#fef3c7" stroke="#1e293b" stroke-width="1.6"/>`;
    const cols = ['#ef4444','#f59e0b','#22c55e','#3b82f6'];
    for (let i = 0; i < 4; i++) {
      g += `<rect x="${cx - 21 + i * 11}" y="${cy - 8}" width="8" height="${16 - i * 2}" rx="1.5" fill="${cols[i]}" stroke="#1e293b" stroke-width="1.2"/>`;
    }
    return g;
  }
  function draw(p) {
    const W = 280, H = 110;
    const items = p.items || [];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    items.forEach((it, i) => {
      const cx = 50 + i * 90;
      s += drawInst(it.kind, cx, 46);
      s += textHalo(cx, 88, it.label, { fontSize: 12 });
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0138',
    img_ids: ['IMG_0138'],
    strategy: 'A_테마교체',
    defaultParams: { items: [{kind:'xylophone',label:'실로폰'},{kind:'triangle',label:'트라이앵글'},{kind:'drum',label:'큰북'}] },
    variationParams: { items: [{kind:'drum',label:'큰북'},{kind:'triangle',label:'트라이앵글'},{kind:'xylophone',label:'실로폰'}] },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0138'] = draw;
  api['TPL_IMG_0138'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0139 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 250, H = 120;
    const bw = p.bookW || 38, bh = p.bookH || 48;
    const tw = p.tvW || 112, th = p.tvH || 74;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Book (left)
    const bx = 54 - bw / 2, by = 60 - bh / 2;
    s += `<rect x="${fmt(bx)}" y="${fmt(by)}" width="${bw}" height="${bh}" rx="2" fill="${p.bookColor || '#bae6fd'}" stroke="#1e293b" stroke-width="1.8"/>`;
    s += `<line x1="${fmt(bx + 7)}" y1="${fmt(by)}" x2="${fmt(bx + 7)}" y2="${fmt(by + bh)}" stroke="#1e293b" stroke-width="1.2"/>`;
    // Monitor (right)
    const tx = 168 - tw / 2, ty = 52 - th / 2;
    s += `<rect x="${fmt(tx)}" y="${fmt(ty)}" width="${tw}" height="${th}" rx="4" fill="#1e293b"/>`;
    s += `<rect x="${fmt(tx + 6)}" y="${fmt(ty + 6)}" width="${tw - 12}" height="${th - 12}" fill="${p.tvColor || '#334155'}"/>`;
    s += `<rect x="${168 - 10}" y="${fmt(ty + th)}" width="20" height="8" fill="#475569"/>`;
    s += `<rect x="${168 - 26}" y="${fmt(ty + th + 8)}" width="52" height="5" rx="2" fill="#334155"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0139',
    img_ids: ['IMG_0139'],
    strategy: 'B_기하단순화',
    defaultParams: { bookW: 38, bookH: 48, tvW: 112, tvH: 74, bookColor: '#bae6fd', tvColor: '#334155' },
    variationParams: { bookW: 44, bookH: 56, tvW: 96, tvH: 64, bookColor: '#fde68a', tvColor: '#475569' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0139'] = draw;
  api['TPL_IMG_0139'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0140 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawFlower(cx, cy, petals, fill) {
    let g = `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + 34}" stroke="#334155" stroke-width="1.5"/>`;
    if (petals === 1) {
      g += `<circle cx="${cx}" cy="${cy - 8}" r="8" fill="${fill}" stroke="#334155" stroke-width="1.4"/>`;
    } else if (petals === 2) {
      g += `<circle cx="${cx - 8}" cy="${cy - 6}" r="8" fill="${fill}" stroke="#334155" stroke-width="1.4"/>`;
      g += `<circle cx="${cx + 8}" cy="${cy - 6}" r="8" fill="${fill}" stroke="#334155" stroke-width="1.4"/>`;
    } else {
      const r = 10;
      for (let i = 0; i < petals; i++) {
        const a = (i * 2 * Math.PI) / petals - Math.PI / 2;
        const px = cx + Math.cos(a) * r;
        const py = (cy - 10) + Math.sin(a) * r;
        g += `<circle cx="${fmt(px)}" cy="${fmt(py)}" r="7.5" fill="${fill}" stroke="#334155" stroke-width="1.4"/>`;
      }
    }
    return g;
  }
  function draw(p) {
    const W = 310, H = 95;
    const counts = p.counts || [2, 4, 3, 1, 5, 2];
    const fill = p.fill || '#e2e8f0';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    counts.forEach((cnt, i) => {
      const cx = 28 + i * 50;
      s += drawFlower(cx, 44, cnt, fill);
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0140',
    img_ids: ['IMG_0140'],
    strategy: 'STD',
    defaultParams: { counts: [2, 4, 3, 1, 5, 2], fill: '#e2e8f0' },
    variationParams: { counts: [3, 2, 5, 4, 1, 3], fill: '#fef08a' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0140'] = draw;
  api['TPL_IMG_0140'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0141 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 220, H = 120;
    const sx = p.swap ? 156 : 64, lx = p.swap ? 64 : 156;
    const baseY = 104;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Small bottle
    s += `<rect x="${sx - 8}" y="${baseY - 30}" width="16" height="30" rx="4" fill="${p.smallColor || '#fde68a'}" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `<rect x="${sx - 6}" y="${baseY - 36}" width="12" height="6" rx="1" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>`;
    // Large bottle
    s += `<path d="M ${lx - 8},${baseY - 82} L ${lx + 8},${baseY - 82} L ${lx + 8},${baseY - 68} L ${lx + 16},${baseY - 56} L ${lx + 16},${baseY} L ${lx - 16},${baseY} L ${lx - 16},${baseY - 56} L ${lx - 8},${baseY - 68} Z" fill="${p.largeColor || '#38bdf8'}" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>`;
    s += `<rect x="${lx - 9}" y="${baseY - 88}" width="18" height="6" rx="2" fill="#1e293b"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0141',
    img_ids: ['IMG_0141'],
    strategy: 'A_테마교체',
    defaultParams: { smallColor: '#fde68a', largeColor: '#38bdf8', swap: false },
    variationParams: { smallColor: '#fbcfe8', largeColor: '#4ade80', swap: true },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0141'] = draw;
  api['TPL_IMG_0141'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0142 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawTank(x, y, w, h, ratio, col) {
    const dx = 12, dy = -10;
    const lh = h * Math.max(0.05, Math.min(0.92, ratio));
    const ly = y + h - lh;
    let g = '';
    // Back edges
    g += `<polyline points="${x + dx},${y + dy} ${x + dx},${y + h + dy} ${x + w + dx},${y + h + dy}" fill="none" stroke="#94a3b8" stroke-width="1.1"/>`;
    // Water volume
    g += `<rect x="${x}" y="${fmt(ly)}" width="${w}" height="${fmt(lh)}" fill="${col}" fill-opacity="0.55"/>`;
    g += `<polygon points="${x},${fmt(ly)} ${x + dx},${fmt(ly + dy)} ${x + w + dx},${fmt(ly + dy)} ${x + w},${fmt(ly)}" fill="${col}" fill-opacity="0.75" stroke="#2563eb" stroke-width="1"/>`;
    g += `<polygon points="${x + w},${fmt(ly)} ${x + w + dx},${fmt(ly + dy)} ${x + w + dx},${y + h + dy} ${x + w},${y + h}" fill="${col}" fill-opacity="0.4"/>`;
    // Tank wireframe
    g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#334155" stroke-width="1.5"/>`;
    g += `<polygon points="${x},${y} ${x + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w},${y}" fill="none" stroke="#334155" stroke-width="1.5"/>`;
    g += `<line x1="${x + w + dx}" y1="${y + dy}" x2="${x + w + dx}" y2="${y + h + dy}" stroke="#334155" stroke-width="1.5"/>`;
    g += `<line x1="${x + w}" y1="${y + h}" x2="${x + w + dx}" y2="${y + h + dy}" stroke="#334155" stroke-width="1.5"/>`;
    return g;
  }
  function draw(p) {
    const W = 220, H = 115;
    const lv = p.levels || [0.68, 0.38];
    const col = p.color || '#60a5fa';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += drawTank(36, 30, 52, 64, lv[0], col);
    s += drawTank(124, 30, 52, 64, lv[1], col);
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0142',
    img_ids: ['IMG_0142'],
    strategy: 'STD',
    defaultParams: { levels: [0.68, 0.38], color: '#60a5fa' },
    variationParams: { levels: [0.32, 0.78], color: '#38bdf8' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0142'] = draw;
  api['TPL_IMG_0142'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0143 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const beakers = p.beakers || [{label:'',fillRatio:0.72},{label:'',fillRatio:0.25},{label:'',fillRatio:0.56}];
    const bw = 54, bh = 72, gap = 24, padX = 24;
    const totalW = padX * 2 + beakers.length * bw + (beakers.length - 1) * gap;
    const H = 110;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${H}" width="${totalW}" height="${H}">`;
    s += `<rect width="${totalW}" height="${H}" fill="#ffffff"/>`;
    beakers.forEach((b, i) => {
      const x = padX + i * (bw + gap), y = 18;
      const r = Math.max(0, Math.min(0.9, Number(b.fillRatio || 0)));
      if (r > 0) {
        const lh = bh * r, ly = y + bh - lh;
        s += `<rect x="${x + 1}" y="${fmt(ly)}" width="${bw - 2}" height="${fmt(lh)}" fill="#bbdefb"/>`;
        s += `<ellipse cx="${x + bw / 2}" cy="${fmt(ly)}" rx="${bw / 2 - 1}" ry="4" fill="#e3f2fd" stroke="#0d47a1" stroke-width="1"/>`;
      }
      s += `<path d="M ${x - 3},${y} L ${x},${y + 4} L ${x},${y + bh - 4} Q ${x},${y + bh} ${x + 6},${y + bh} L ${x + bw - 6},${y + bh} Q ${x + bw},${y + bh} ${x + bw},${y + bh - 4} L ${x + bw},${y + 4} L ${x + bw + 3},${y}" fill="none" stroke="#475569" stroke-width="1.6"/>`;
      s += `<ellipse cx="${x + bw / 2}" cy="${y}" rx="${bw / 2 + 2}" ry="4.5" fill="none" stroke="#475569" stroke-width="1.3"/>`;
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0143',
    img_ids: ['IMG_0143'],
    strategy: 'STD',
    defaultParams: { beakers: [{label: '', fillRatio: 0.72}, {label: '', fillRatio: 0.25}, {label: '', fillRatio: 0.56}], liquidColor: '파랑' },
    variationParams: { beakers: [{label: '', fillRatio: 0.30}, {label: '', fillRatio: 0.80}, {label: '', fillRatio: 0.50}], liquidColor: '노랑' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return PT && PT.drawBeakersN ? PT.drawBeakersN(p) : draw(p);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0143'] = draw;
  api['TPL_IMG_0143'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0144 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 250, H = 105;
    const bc = p.boxColor || '#38bdf8', cc = p.cylColor || '#bae6fd';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Square box (left)
    s += `<rect x="28" y="42" width="58" height="36" fill="${bc}" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `<polygon points="28,42 46,28 104,28 86,42" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>`;
    s += `<polygon points="86,42 104,28 104,64 86,78" fill="${bc}" fill-opacity="0.7" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>`;
    // Cylinder (right)
    s += `<path d="M 148,40 L 148,72 A 34,11 0 0 0 216,72 L 216,40 Z" fill="${cc}" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `<ellipse cx="182" cy="40" rx="34" ry="11" fill="#f0f9ff" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0144',
    img_ids: ['IMG_0144'],
    strategy: 'STD',
    defaultParams: { boxColor: '#38bdf8', cylColor: '#bae6fd' },
    variationParams: { boxColor: '#a78bfa', cylColor: '#ddd6fe' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0144'] = draw;
  api['TPL_IMG_0144'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0145 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 250, H = 125;
    const cups = p.cups || [];
    const col = p.liquidColor || '#fb923c';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    cups.forEach((c, i) => {
      const cx = 48 + i * 77;
      const topW = 36, botW = 26, h = 64, y0 = 24, y1 = y0 + h;
      const r = Math.max(0.05, Math.min(0.92, c.fillRatio));
      const lh = h * r, ly = y1 - lh;
      const lw = botW + (topW - botW) * r;
      s += `<polygon points="${fmt(cx - lw / 2)},${fmt(ly)} ${fmt(cx + lw / 2)},${fmt(ly)} ${fmt(cx + botW / 2)},${y1} ${fmt(cx - botW / 2)},${y1}" fill="${col}" fill-opacity="0.82"/>`;
      s += `<polygon points="${fmt(cx - topW / 2)},${y0} ${fmt(cx + topW / 2)},${y0} ${fmt(cx + botW / 2)},${y1} ${fmt(cx - botW / 2)},${y1}" fill="none" stroke="#334155" stroke-width="1.7" stroke-linejoin="round"/>`;
      // Graduation ticks
      for (let t = 1; t <= 3; t++) {
        const ty = y1 - h * (t / 4);
        s += `<line x1="${fmt(cx - 10)}" y1="${fmt(ty)}" x2="${fmt(cx - 4)}" y2="${fmt(ty)}" stroke="#475569" stroke-width="1.2"/>`;
      }
      s += textHalo(cx, y1 + 18, c.name, { fontSize: 12 });
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0145',
    img_ids: ['IMG_0145'],
    strategy: 'B_기하단순화',
    defaultParams: { cups: [{name:'승훈',fillRatio:0.42},{name:'태주',fillRatio:0.65},{name:'현성',fillRatio:0.25}], liquidColor: '#fb923c' },
    variationParams: { cups: [{name:'민준',fillRatio:0.75},{name:'서준',fillRatio:0.30},{name:'도윤',fillRatio:0.52}], liquidColor: '#f87171' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0145'] = draw;
  api['TPL_IMG_0145'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0146 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 180, H = 100;
    const ew = p.eraserW || 34, cw = p.caseW || 112;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Eraser on top
    s += `<rect x="28" y="22" width="${ew}" height="14" rx="2" fill="#fde047" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `<rect x="28" y="22" width="${ew * 0.4}" height="14" rx="2" fill="#f8fafc" stroke="#1e293b" stroke-width="1.6"/>`;
    // Pencil case below
    s += `<rect x="28" y="50" width="${cw}" height="28" rx="4" fill="${p.caseColor || '#f472b6'}" stroke="#1e293b" stroke-width="1.8"/>`;
    s += `<line x1="28" y1="60" x2="${28 + cw}" y2="60" stroke="#1e293b" stroke-width="1.2"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0146',
    img_ids: ['IMG_0146'],
    strategy: 'B_기하단순화',
    defaultParams: { eraserW: 34, caseW: 112, caseColor: '#f472b6' },
    variationParams: { eraserW: 40, caseW: 98, caseColor: '#60a5fa' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0146'] = draw;
  api['TPL_IMG_0146'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0147 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 260, H = 135;
    const span = p.span || 200;
    const x0 = (W - span) / 2, x1 = x0 + span;
    const col = p.color || '#1e293b';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Coiled loop line
    let dLoop = `M ${x0},32 `;
    const loops = 4, seg = span / (loops + 0.5);
    for (let i = 0; i < loops; i++) {
      const cx = x0 + (i + 0.75) * seg;
      dLoop += `C ${fmt(cx + 12)},32 ${fmt(cx + 14)},12 ${fmt(cx)},12 C ${fmt(cx - 14)},12 ${fmt(cx - 12)},32 ${fmt(cx + seg * 0.5)},32 `;
    }
    dLoop += `L ${x1},32`;
    s += `<path d="${dLoop}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`;
    // Straight line
    s += `<line x1="${x0}" y1="68" x2="${x1}" y2="68" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`;
    // Wavy line
    let dWave = `M ${x0},106 `;
    const waves = 4, wseg = span / waves;
    for (let i = 0; i < waves; i++) {
      const wx = x0 + i * wseg;
      dWave += `Q ${fmt(wx + wseg * 0.25)},92 ${fmt(wx + wseg * 0.5)},106 T ${fmt(wx + wseg)},106 `;
    }
    s += `<path d="${dWave}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0147',
    img_ids: ['IMG_0147'],
    strategy: 'STD',
    defaultParams: { span: 200, color: '#1e293b' },
    variationParams: { span: 180, color: '#2563eb' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0147'] = draw;
  api['TPL_IMG_0147'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0148 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 210, H = 60;
    const len = p.length || 145;
    const x0 = (W - len) / 2, y = 30;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += `<rect x="${x0}" y="${y - 6}" width="${len - 20}" height="12" rx="2" fill="${p.color || '#3b82f6'}" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `<polygon points="${x0 + len - 20},${y - 6} ${x0 + len},${y} ${x0 + len - 20},${y + 6}" fill="#fef3c7" stroke="#1e293b" stroke-width="1.5"/>`;
    s += `<polygon points="${x0 + len - 6},${y - 2} ${x0 + len},${y} ${x0 + len - 6},${y + 2}" fill="#1e293b"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0148',
    img_ids: ['IMG_0148'],
    strategy: 'A_테마교체',
    defaultParams: { length: 145, color: '#3b82f6' },
    variationParams: { length: 120, color: '#10b981' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0148'] = draw;
  api['TPL_IMG_0148'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0149 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 310, H = 152;
    const maxCm = p.maxCm || 16;
    const x0 = 32, pxPerCm = (W - 48) / maxCm;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    const items = p.items || [];
    const syms = ['㉠', '㉡', '㉢', '㉣'];
    items.forEach((it, idx) => {
      const x = x0 + it.x * pxPerCm, w = it.w * pxPerCm;
      const ry0 = 12 + idx * 22;
      s += textHalo(16, ry0 + 8, syms[idx] || '', { fontSize: 11, fill: '#1e293b', strokeWidth: 2 });
      if (it.kind === 'clip') {
        s += `<rect x="${fmt(x)}" y="${ry0 + 2}" width="${fmt(w)}" height="11" rx="5.5" fill="none" stroke="#64748b" stroke-width="2.2"/>`;
      } else if (it.kind === 'eraser') {
        s += `<rect x="${fmt(x)}" y="${ry0}" width="${fmt(w)}" height="15" rx="2" fill="#f97316" stroke="#1e293b" stroke-width="1.4"/>`;
        s += `<rect x="${fmt(x)}" y="${ry0}" width="${fmt(w * 0.45)}" height="15" rx="2" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>`;
      } else if (it.kind === 'crayon') {
        s += `<rect x="${fmt(x)}" y="${ry0 + 1}" width="${fmt(w - 10)}" height="13" fill="#84cc16" stroke="#1e293b" stroke-width="1.4"/>`;
        s += `<polygon points="${fmt(x + w - 10)},${ry0 + 1} ${fmt(x + w)},${ry0 + 7.5} ${fmt(x + w - 10)},${ry0 + 14}" fill="#65a30d" stroke="#1e293b" stroke-width="1.4"/>`;
      } else if (it.kind === 'glue') {
        s += `<rect x="${fmt(x)}" y="${ry0}" width="${fmt(w)}" height="16" rx="3" fill="#22c55e" stroke="#1e293b" stroke-width="1.5"/>`;
        s += `<rect x="${fmt(x + w - 18)}" y="${ry0}" width="18" height="16" rx="2" fill="#facc15" stroke="#1e293b" stroke-width="1.5"/>`;
      }
    });
    // Ruler
    const ry = 104;
    s += `<rect x="${x0 - 6}" y="${ry}" width="${W - 48 + 12}" height="32" rx="2" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>`;
    for (let cm = 0; cm <= maxCm; cm++) {
      const tx = x0 + cm * pxPerCm;
      s += `<line x1="${fmt(tx)}" y1="${ry}" x2="${fmt(tx)}" y2="${ry + 11}" stroke="#1e293b" stroke-width="1.3"/>`;
      if (cm % 2 === 0) {
        s += textHalo(tx, ry + 22, String(cm), { fontSize: 10, fill: '#1e293b', strokeWidth: 2 });
      }
    }
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0149',
    img_ids: ['IMG_0149'],
    strategy: 'B_기하단순화',
    defaultParams: { items: [{kind:'clip',x:1,w:2.2},{kind:'eraser',x:4.5,w:2.8},{kind:'crayon',x:8.5,w:6},{kind:'glue',x:0,w:9.5}], maxCm: 16 },
    variationParams: { items: [{kind:'clip',x:2,w:2.5},{kind:'eraser',x:6,w:3.2},{kind:'crayon',x:10,w:5},{kind:'glue',x:1,w:8}], maxCm: 16 },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0149'] = draw;
  api['TPL_IMG_0149'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0150 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 220, H = 105;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    if (p.leftItem === 'marble') {
      s += `<circle cx="62" cy="54" r="14" fill="#64748b" stroke="#1e293b" stroke-width="1.8"/>`;
      s += `<circle cx="57" cy="49" r="3.5" fill="#cbd5e1"/>`;
    } else {
      // Bowling ball
      s += `<circle cx="62" cy="54" r="20" fill="#334155" stroke="#1e293b" stroke-width="1.8"/>`;
      s += `<circle cx="57" cy="46" r="2.5" fill="#94a3b8"/><circle cx="65" cy="46" r="2.5" fill="#94a3b8"/><circle cx="61" cy="53" r="2.5" fill="#94a3b8"/>`;
    }
    if (p.rightItem === 'feather') {
      s += `<path d="M 136,72 Q 158,34 184,26 Q 178,56 144,72 Z" fill="#fef08a" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<line x1="132" y1="78" x2="178" y2="32" stroke="#475569" stroke-width="1.5"/>`;
    } else {
      // Beachball
      s += `<circle cx="158" cy="54" r="24" fill="#fde047" stroke="#1e293b" stroke-width="1.8"/>`;
      s += `<path d="M 158,30 A 24,24 0 0 1 182,54 L 158,54 Z" fill="#ef4444" stroke="#1e293b" stroke-width="1.2"/>`;
      s += `<path d="M 158,78 A 24,24 0 0 1 134,54 L 158,54 Z" fill="#3b82f6" stroke="#1e293b" stroke-width="1.2"/>`;
    }
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0150',
    img_ids: ['IMG_0150'],
    strategy: 'A_테마교체',
    defaultParams: { leftItem: 'bowling', rightItem: 'beachball' },
    variationParams: { leftItem: 'marble', rightItem: 'feather' },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0150'] = draw;
  api['TPL_IMG_0150'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0151 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawMiniKid(cx, cy, shirt) {
    return `<rect x="${cx - 7}" y="${fmt(cy - 18)}" width="14" height="16" rx="3" fill="${shirt}" stroke="#1e293b" stroke-width="1.5"/>` +
           `<circle cx="${cx}" cy="${fmt(cy - 27)}" r="8.5" fill="#fef3c7" stroke="#1e293b" stroke-width="1.5"/>` +
           `<path d="M ${cx - 8.5},${fmt(cy - 29)} Q ${cx},${fmt(cy - 38)} ${cx + 8.5},${fmt(cy - 29)} Z" fill="#334155"/>`;
  }
  function draw(p) {
    const W = 310, H = 135;
    const seesaws = p.seesaws || [];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    const shirts = ['#fbbf24', '#f472b6', '#60a5fa', '#fbbf24'];
    seesaws.forEach((sw, idx) => {
      const cx = idx === 0 ? 80 : 230, baseY = 98;
      const dy = sw.tilt === 'left' ? 11 : -11;
      const lx = cx - 48, rx = cx + 48, ly = baseY - 18 + dy, ry = baseY - 18 - dy;
      s += `<polygon points="${cx},${baseY - 18} ${cx - 12},${baseY} ${cx + 12},${baseY}" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>`;
      s += `<line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>`;
      s += drawMiniKid(lx + 8, ly - 2, shirts[(idx * 2) % 4]);
      s += drawMiniKid(rx - 8, ry - 2, shirts[(idx * 2 + 1) % 4]);
      s += textHalo(lx + 8, baseY + 18, sw.left, { fontSize: 12 });
      s += textHalo(rx - 8, baseY + 18, sw.right, { fontSize: 12 });
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0151',
    img_ids: ['IMG_0151'],
    strategy: 'C_동형오리지널',
    defaultParams: { seesaws: [{ left: '세윤', right: '지현', tilt: 'left' }, { left: '현수', right: '세윤', tilt: 'left' }] },
    variationParams: { seesaws: [{ left: '지민', right: '하준', tilt: 'right' }, { left: '하준', right: '수빈', tilt: 'right' }] },
    render: function(params, PT) {
      const p = params || template.defaultParams;
      return draw(p, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0151'] = draw;
  api['TPL_IMG_0151'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0152 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawBook(cx, cy, w, h, col, isSketch) {
    const x = cx - w / 2, y = cy - h / 2;
    let g = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${w}" height="${h}" rx="2" fill="${col}" stroke="#1e293b" stroke-width="1.8"/>`;
    if (isSketch) {
      for (let sx = x + 8; sx < x + w - 4; sx += 10) {
        g += `<line x1="${fmt(sx)}" y1="${fmt(y - 4)}" x2="${fmt(sx)}" y2="${fmt(y + 3)}" stroke="#475569" stroke-width="1.5" stroke-linecap="round"/>`;
      }
    } else {
      g += `<line x1="${fmt(x + 7)}" y1="${fmt(y)}" x2="${fmt(x + 7)}" y2="${fmt(y + h)}" stroke="#1e293b" stroke-width="1.2"/>`;
    }
    return g;
  }
  function draw(p) {
    const W = 250, H = 115;
    const lw = p.leftW || 44, lh = p.leftH || 54;
    const rw = p.rightW || 96, rh = p.rightH || 68;
    const side = p.sketchSide || 'right';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += drawBook(64, 58, lw, lh, p.leftColor || '#fde68a', side === 'left');
    s += drawBook(176, 58, rw, rh, p.rightColor || '#f8fafc', side === 'right');
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0152',
    img_ids: ['IMG_0152'],
    strategy: 'B_기하단순화',
    defaultParams: { leftW: 44, leftH: 54, rightW: 96, rightH: 68, leftColor: '#fde68a', rightColor: '#f8fafc', sketchSide: 'right' },
    variationParams: { leftW: 88, leftH: 64, rightW: 42, rightH: 52, leftColor: '#f8fafc', rightColor: '#bae6fd', sketchSide: 'left' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0152'] = draw;
  api['TPL_IMG_0152'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0153 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 250, H = 105;
    const rects = p.rects || [];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    rects.forEach((r, i) => {
      const cx = 48 + i * 77, cy = 52;
      const x = cx - r.w / 2, y = cy - r.h / 2;
      s += `<rect x="${fmt(x)}" y="${fmt(y)}" width="${r.w}" height="${r.h}" fill="${r.fill}" stroke="${r.stroke}" stroke-width="1.7"/>`;
      if (r.kind === 'book') {
        s += `<line x1="${fmt(x + 8)}" y1="${fmt(y)}" x2="${fmt(x + 8)}" y2="${fmt(y + r.h)}" stroke="${r.stroke}" stroke-width="1.3"/>`;
      } else if (r.kind === 'stamp') {
        s += `<rect x="${fmt(x + 3)}" y="${fmt(y + 3)}" width="${r.w - 6}" height="${r.h - 6}" fill="none" stroke="${r.stroke}" stroke-width="0.9" stroke-dasharray="2,2"/>`;
      }
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0153',
    img_ids: ['IMG_0153'],
    strategy: 'B_기하단순화',
    defaultParams: { rects: [{w:18,h:22,fill:'#f1f5f9',stroke:'#64748b',kind:'stamp'},{w:44,h:62,fill:'#fde047',stroke:'#1e293b',kind:'book'},{w:40,h:40,fill:'#bef264',stroke:'#4d7c0f',kind:'note'}] },
    variationParams: { rects: [{w:42,h:42,fill:'#fde68a',stroke:'#b45309',kind:'note'},{w:20,h:24,fill:'#f1f5f9',stroke:'#64748b',kind:'stamp'},{w:48,h:66,fill:'#93c5fd',stroke:'#1d4ed8',kind:'book'}] },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0153'] = draw;
  api['TPL_IMG_0153'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0154 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 310, H = 95;
    const shapes = p.shapes || [];
    const u = 14;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    shapes.forEach((cells, idx) => {
      const ox = 20 + idx * 58, oy = 24;
      cells.forEach(([c, r]) => {
        s += `<rect x="${ox + c * u}" y="${oy + r * u}" width="${u}" height="${u}" fill="${p.fill || '#f8fafc'}" stroke="#334155" stroke-width="1.4"/>`;
      });
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0154',
    img_ids: ['IMG_0154'],
    strategy: 'STD',
    defaultParams: { shapes: [[[0,0],[0,1],[0,2]], [[1,0],[0,1],[1,1],[2,1]], [[0,0],[2,0],[0,1],[1,1],[2,1]], [[0,0],[1,0],[0,1],[1,1]], [[0,0],[1,0],[2,0],[1,1],[1,2]]], fill: '#f8fafc' },
    variationParams: { shapes: [[[0,0],[1,0],[0,1],[0,2]], [[0,0],[1,0],[2,0],[1,1]], [[0,0],[1,0],[2,0],[2,1],[2,2]], [[0,0],[1,0],[1,1],[2,1]], [[0,0],[0,1],[1,1],[1,2],[2,2]]], fill: '#e0f2fe' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0154'] = draw;
  api['TPL_IMG_0154'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0155 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawCup(cx, y0, ratio, col) {
    const topW = 46, botW = 34, h = 60, y1 = y0 + h;
    const r = Math.max(0.05, Math.min(0.92, ratio));
    const lh = h * r, ly = y1 - lh, lw = botW + (topW - botW) * r;
    let g = `<polygon points="${fmt(cx - lw / 2)},${fmt(ly)} ${fmt(cx + lw / 2)},${fmt(ly)} ${fmt(cx + botW / 2)},${y1} ${fmt(cx - botW / 2)},${y1}" fill="${col}" fill-opacity="0.75"/>`;
    g += `<ellipse cx="${cx}" cy="${fmt(ly)}" rx="${fmt(lw / 2)}" ry="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1"/>`;
    g += `<polygon points="${fmt(cx - topW / 2)},${y0} ${fmt(cx + topW / 2)},${y0} ${fmt(cx + botW / 2)},${y1} ${fmt(cx - botW / 2)},${y1}" fill="none" stroke="#475569" stroke-width="1.6" stroke-linejoin="round"/>`;
    g += `<ellipse cx="${cx}" cy="${y0}" rx="${topW / 2}" ry="4.5" fill="none" stroke="#475569" stroke-width="1.3"/>`;
    return g;
  }
  function draw(p) {
    const W = 210, H = 105;
    const lv = p.levels || [0.68, 0.35];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    s += drawCup(62, 22, lv[0], p.color || '#7dd3fc');
    s += drawCup(148, 22, lv[1], p.color || '#7dd3fc');
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0155',
    img_ids: ['IMG_0155'],
    strategy: 'STD',
    defaultParams: { levels: [0.68, 0.35], color: '#7dd3fc' },
    variationParams: { levels: [0.28, 0.78], color: '#93c5fd' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0155'] = draw;
  api['TPL_IMG_0155'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0156 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 250, H = 110;
    const bottles = p.bottles || [];
    const baseY = 92;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    bottles.forEach((b, i) => {
      const cx = 50 + i * 75;
      const hw = b.w / 2, nw = 6, bodyH = b.h * 0.65, neckY = baseY - b.h;
      const d = `M ${cx - nw},${neckY} L ${cx + nw},${neckY} L ${cx + nw},${fmt(neckY + 12)} L ${cx + hw},${fmt(baseY - bodyH)} L ${cx + hw},${baseY - 4} Q ${cx + hw},${baseY} ${cx + hw - 4},${baseY} L ${cx - hw + 4},${baseY} Q ${cx - hw},${baseY} ${cx - hw},${baseY - 4} L ${cx - hw},${fmt(baseY - bodyH)} L ${cx - nw},${fmt(neckY + 12)} Z`;
      s += `<path d="${d}" fill="${p.fill || '#e0f2fe'}" stroke="#475569" stroke-width="1.6" stroke-linejoin="round"/>`;
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0156',
    img_ids: ['IMG_0156'],
    strategy: 'B_기하단순화',
    defaultParams: { bottles: [{w:42,h:64},{w:24,h:52},{w:36,h:60}], fill: '#e0f2fe' },
    variationParams: { bottles: [{w:26,h:54},{w:44,h:68},{w:34,h:58}], fill: '#dbeafe' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0156'] = draw;
  api['TPL_IMG_0156'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0157 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 270, H = 115;
    const lengths = p.lengths || [210, 72, 152];
    const align = p.align || 'right';
    const col = p.color || '#cbd5e1';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    lengths.forEach((len, i) => {
      const y = 20 + i * 32;
      const x = align === 'right' ? (242 - len) : 26;
      s += `<rect x="${x}" y="${y}" width="${len}" height="16" fill="${col}" stroke="#1e293b" stroke-width="1.6"/>`;
      s += `<polygon points="${x},${y} ${x + 6},${y - 5} ${x + len + 6},${y - 5} ${x + len},${y}" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.4" stroke-linejoin="round"/>`;
      s += `<polygon points="${x + len},${y} ${x + len + 6},${y - 5} ${x + len + 6},${y + 11} ${x + len},${y + 16}" fill="#94a3b8" stroke="#1e293b" stroke-width="1.4" stroke-linejoin="round"/>`;
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0157',
    img_ids: ['IMG_0157'],
    strategy: 'STD',
    defaultParams: { lengths: [210, 72, 152], align: 'right', color: '#cbd5e1' },
    variationParams: { lengths: [130, 205, 86], align: 'left', color: '#bfdbfe' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0157'] = draw;
  api['TPL_IMG_0157'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0158 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawKid(cx, baseY, h, shirt) {
    const hr = 10, hy = baseY - h + hr;
    const bt = hy + hr + 1, lt = baseY - h * 0.34;
    return `<line x1="${cx - 4}" y1="${fmt(lt)}" x2="${cx - 4}" y2="${baseY}" stroke="#334155" stroke-width="3" stroke-linecap="round"/>` +
           `<line x1="${cx + 4}" y1="${fmt(lt)}" x2="${cx + 4}" y2="${baseY}" stroke="#334155" stroke-width="3" stroke-linecap="round"/>` +
           `<rect x="${cx - 9}" y="${fmt(bt)}" width="18" height="${fmt(Math.max(10, lt - bt))}" rx="4" fill="${shirt}" stroke="#1e293b" stroke-width="1.5"/>` +
           `<circle cx="${cx}" cy="${fmt(hy)}" r="${hr}" fill="#fef3c7" stroke="#1e293b" stroke-width="1.5"/>` +
           `<path d="M ${cx - hr},${fmt(hy - 2)} Q ${cx},${fmt(hy - hr - 4)} ${cx + hr},${fmt(hy - 2)} Z" fill="#334155"/>`;
  }
  function draw(p) {
    const W = 290, H = 135;
    const pairs = p.pairs || [];
    const baseY = 108;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    pairs.forEach((pr, idx) => {
      const ox = idx === 0 ? 54 : 184;
      s += `<line x1="${ox - 24}" y1="${baseY}" x2="${ox + 68}" y2="${baseY}" stroke="#cbd5e1" stroke-width="1.4"/>`;
      s += drawKid(ox, baseY, pr.h1, pr.c1);
      s += drawKid(ox + 38, baseY, pr.h2, pr.c2);
      s += textHalo(ox, baseY + 16, pr.n1, { fontSize: 12 });
      s += textHalo(ox + 38, baseY + 16, pr.n2, { fontSize: 12 });
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0158',
    img_ids: ['IMG_0158'],
    strategy: 'C_동형오리지널',
    defaultParams: { pairs: [{n1:'현지',h1:74,n2:'철호',h2:88,c1:'#f472b6',c2:'#60a5fa'},{n1:'현지',h1:74,n2:'재희',h2:64,c1:'#f472b6',c2:'#fbbf24'}] },
    variationParams: { pairs: [{n1:'서윤',h1:80,n2:'민호',h2:68,c1:'#a78bfa',c2:'#34d399'},{n1:'서윤',h1:80,n2:'지아',h2:92,c1:'#a78bfa',c2:'#f97316'}] },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0158'] = draw;
  api['TPL_IMG_0158'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0159 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 250, H = 110;
    const bw = p.boardW || 118, bh = p.boardH || 68;
    const nw = p.bookW || 26, nh = p.bookH || 34;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Chalkboard
    const bx = 82 - bw / 2, by = 55 - bh / 2;
    s += `<rect x="${fmt(bx)}" y="${fmt(by)}" width="${bw}" height="${bh}" fill="${p.boardColor || '#166534'}" stroke="#b45309" stroke-width="4"/>`;
    // Notebook
    const nx = 196 - nw / 2, ny = 55 - nh / 2;
    s += `<rect x="${fmt(nx)}" y="${fmt(ny)}" width="${nw}" height="${nh}" rx="2" fill="${p.bookColor || '#fde047'}" stroke="#1e293b" stroke-width="1.6"/>`;
    s += `<line x1="${fmt(nx + 6)}" y1="${fmt(ny)}" x2="${fmt(nx + 6)}" y2="${fmt(ny + nh)}" stroke="#1e293b" stroke-width="1.1"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0159',
    img_ids: ['IMG_0159'],
    strategy: 'B_기하단순화',
    defaultParams: { boardW: 118, boardH: 68, bookW: 26, bookH: 34, boardColor: '#166534', bookColor: '#fde047' },
    variationParams: { boardW: 106, boardH: 60, bookW: 34, bookH: 44, boardColor: '#1e40af', bookColor: '#86efac' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0159'] = draw;
  api['TPL_IMG_0159'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0160 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 310, H = 95;
    const sc = p.scales || [26, 11, 19];
    const erx = p.ellipseRx || 12, ery = p.ellipseRy || 25, sr = p.semiR || 16;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    const gap = 16;
    let x = 18;
    sc.forEach(r => {
      s += `<circle cx="${x + r}" cy="48" r="${r}" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>`;
      x += 2 * r + gap;
    });
    s += `<ellipse cx="${x + erx}" cy="48" rx="${erx}" ry="${ery}" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>`;
    x += 2 * erx + gap;
    s += `<path d="M ${x},56 A ${sr},${sr} 0 0 1 ${x + 2 * sr},56 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0160',
    img_ids: ['IMG_0160'],
    strategy: 'STD',
    defaultParams: { scales: [26, 11, 19], ellipseRx: 12, ellipseRy: 25, semiR: 16 },
    variationParams: { scales: [13, 27, 20], ellipseRx: 13, ellipseRy: 24, semiR: 19 },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0160'] = draw;
  api['TPL_IMG_0160'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0161 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 220, H = 105;
    const cs = p.cupScale || 0.7, kc = p.kettleColor || '#ef4444';
    const baseY = 88;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    // Small cup (left)
    const cw = 20 * cs, ch = 32 * cs;
    s += `<polygon points="${fmt(60 - cw)},${fmt(baseY - ch)} ${fmt(60 + cw)},${fmt(baseY - ch)} ${fmt(60 + cw * 0.8)},${baseY} ${fmt(60 - cw * 0.8)},${baseY}" fill="#bae6fd" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>`;
    // Kettle (right)
    const kx = 152;
    s += `<path d="M ${kx - 16},${baseY - 40} Q ${kx},${baseY - 62} ${kx + 16},${baseY - 40}" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>`;
    s += `<path d="M ${kx + 22},${baseY - 12} L ${kx + 34},${baseY - 26} L ${kx + 20},${baseY - 24}" fill="${kc}" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>`;
    s += `<ellipse cx="${kx}" cy="${baseY - 20}" rx="24" ry="20" fill="${kc}" stroke="#1e293b" stroke-width="1.8"/>`;
    s += `<rect x="${kx - 10}" y="${baseY - 43}" width="20" height="6" rx="2" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0161',
    img_ids: ['IMG_0161'],
    strategy: 'B_기하단순화',
    defaultParams: { cupScale: 0.7, kettleColor: '#ef4444' },
    variationParams: { cupScale: 0.85, kettleColor: '#3b82f6' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0161'] = draw;
  api['TPL_IMG_0161'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0162 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function drawCyl(cx, y0, ratio, col) {
    const rx = 24, ry = 8, h = 58, y1 = y0 + h;
    const r = Math.max(0.05, Math.min(0.92, ratio));
    const lh = h * r, ly = y1 - lh;
    let g = `<path d="M ${cx - rx},${fmt(ly)} L ${cx - rx},${y1} A ${rx},${ry} 0 0 0 ${cx + rx},${y1} L ${cx + rx},${fmt(ly)} Z" fill="${col}" fill-opacity="0.72"/>`;
    g += `<ellipse cx="${cx}" cy="${fmt(ly)}" rx="${rx}" ry="${ry}" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.1"/>`;
    g += `<path d="M ${cx - rx},${y0} L ${cx - rx},${y1} A ${rx},${ry} 0 0 0 ${cx + rx},${y1} L ${cx + rx},${y0}" fill="none" stroke="#475569" stroke-width="1.6"/>`;
    g += `<ellipse cx="${cx}" cy="${y0}" rx="${rx}" ry="${ry}" fill="none" stroke="#475569" stroke-width="1.5"/>`;
    return g;
  }
  function draw(p) {
    const W = 240, H = 105;
    const lv = p.levels || [0.35, 0.72, 0.52];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    lv.forEach((r, i) => {
      s += drawCyl(50 + i * 70, 22, r, p.color || '#7dd3fc');
    });
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0162',
    img_ids: ['IMG_0162'],
    strategy: 'STD',
    defaultParams: { levels: [0.35, 0.72, 0.52], color: '#7dd3fc' },
    variationParams: { levels: [0.78, 0.28, 0.56], color: '#93c5fd' },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0162'] = draw;
  api['TPL_IMG_0162'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();
  // --- TPL_IMG_0163 ---
  (function() {
    const m = { exports: {} };
    (function(module, exports) {
(function(root, hostModule) {
  'use strict';
  function fmt(n) { return Number(Number(n).toFixed(2)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function textHalo(x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const fill = o.fill || '#1e293b';
    const ff = o.fontFamily || "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fw = o.fontWeight || '600';
    const sw = o.strokeWidth || 3.4;
    const t = esc(txt);
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${ff}" font-size="${fs}" font-weight="${fw}"`;
    return `<text ${common} fill="none" stroke="#ffffff" stroke-width="${sw}" stroke-linejoin="round">${t}</text>` +
           `<text ${common} fill="${fill}">${t}</text>`;
  }

  function draw(p) {
    const W = 130, H = 110;
    const fill = p.fill || '#e0f2fe';
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
    s += `<rect width="${W}" height="${H}" fill="#ffffff"/>`;
    if (p.handle !== false) {
      s += `<path d="M 83,38 C 98,38 98,74 80,74" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>`;
    }
    s += `<polygon points="42,26 86,26 80,88 48,88" fill="${fill}" stroke="#334155" stroke-width="1.8" stroke-linejoin="round"/>`;
    s += `<ellipse cx="64" cy="26" rx="22" ry="5" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`;
    s += `</svg>`;
    return s;
  }

  const template = {
    id: 'TPL_IMG_0163',
    img_ids: ['IMG_0163'],
    strategy: 'B_기하단순화',
    defaultParams: { fill: '#e0f2fe', handle: true },
    variationParams: { fill: '#fef3c7', handle: false },
    render: function(params, PT) {
      return draw(params || template.defaultParams, PT);
    }
  };
  const api = (root.PT && typeof root.PT === 'object') ? root.PT : { tools: {}, manifest: {}, aliases: {} };
  api.tools['TPL_IMG_0163'] = draw;
  api['TPL_IMG_0163'] = draw;
  if (typeof api.render !== 'function') {
    api.render = function(name, input) {
      if (!api.tools[name]) throw new Error('Unknown tool: ' + name);
      return api.tools[name](input);
    };
  }
  root.PT = api;
  if (hostModule) {
    hostModule.exports = template;
    hostModule.exports.PT = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    })(m, m.exports);
    if (m.exports && m.exports.id) root.PT_TEMPLATES[m.exports.id] = m.exports;
  })();

  function parseSvgBox(svgStr) {
    const vb = svgStr.match(/viewBox\s*=\s*["']([^"']+)["']/i);
    let x = 0, y = 0, w = 200, h = 150;
    if (vb) {
      const nums = vb[1].trim().split(/[\s,]+/).map(Number);
      if (nums.length === 4 && nums.every(n => !Number.isNaN(n))) {
        [x, y, w, h] = nums;
      }
    } else {
      const wm = svgStr.match(/width\s*=\s*["']([\d.]+)/i);
      const hm = svgStr.match(/height\s*=\s*["']([\d.]+)/i);
      if (wm) w = Number(wm[1]);
      if (hm) h = Number(hm[1]);
    }
    const inner = svgStr
      .replace(/^\s*<[?]xml[^>]*[?]>/i, '')
      .replace(/^\s*<svg[^>]*>/i, '')
      .replace(/<\/svg>\s*$/i, '');
    return { x, y, w: Math.max(1, w), h: Math.max(1, h), inner };
  }

  function renderTemplate(tplId, params) {
    const tpl = root.PT_TEMPLATES[tplId];
    if (!tpl) throw new Error('Missing template: ' + tplId);
    return tpl.render(params, root.PT);
  }

  function escXml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Compose multiple SVG strings into one clean standalone <svg>
  function composeSvgs(items, opts) {
    const o = opts || {};
    const cols = o.cols || items.length;
    const gap = o.gap != null ? o.gap : 14;
    const pad = o.pad != null ? o.pad : 12;
    const targetH = o.targetH || 110;
    const labelH = o.labels ? 22 : 0;
    const boxes = items.map(s => parseSvgBox(s));
    const scaled = boxes.map(b => {
      const sc = o.maxW ? Math.min(targetH / b.h, o.maxW / b.w) : (targetH / b.h);
      return { ...b, sc, sw: b.w * sc, sh: b.h * sc };
    });

    const rows = Math.ceil(scaled.length / cols);
    const colWidths = new Array(cols).fill(0);
    const rowHeights = new Array(rows).fill(0);
    scaled.forEach((b, i) => {
      const r = Math.floor(i / cols), c = i % cols;
      colWidths[c] = Math.max(colWidths[c], b.sw + (o.box ? 14 : 0));
      rowHeights[r] = Math.max(rowHeights[r], b.sh + labelH + (o.box ? 14 : 0));
    });

    const totalW = Math.ceil(pad * 2 + colWidths.reduce((a, b) => a + b, 0) + Math.max(0, cols - 1) * gap);
    const totalH = Math.ceil(pad * 2 + rowHeights.reduce((a, b) => a + b, 0) + Math.max(0, rows - 1) * gap);

    let body = '<rect width="' + totalW + '" height="' + totalH + '" fill="#ffffff"/>';
    scaled.forEach((b, i) => {
      const r = Math.floor(i / cols), c = i % cols;
      let gx = pad;
      for (let cc = 0; cc < c; cc++) gx += colWidths[cc] + gap;
      let gy = pad;
      for (let rr = 0; rr < r; rr++) gy += rowHeights[rr] + gap;
      const cw = colWidths[c], ch = rowHeights[r];
      if (o.box) {
        body += '<rect x="' + gx.toFixed(1) + '" y="' + gy.toFixed(1) + '" width="' + cw.toFixed(1) + '" height="' + ch.toFixed(1) + '" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>';
      }
      const ox = gx + (cw - b.sw) / 2;
      const oy = gy + labelH + (ch - labelH - b.sh) / 2;
      if (o.labels && o.labels[i] != null) {
        const lx = gx + cw / 2;
        const ly = gy + 14;
        body += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" dominant-baseline="central" font-family="Noto Sans KR, Malgun Gothic, sans-serif" font-size="' + (o.labelFontSize || 13) + '" font-weight="700" fill="#1e293b">' + escXml(o.labels[i]) + '</text>';
      }
      // Namespace clipPath/gradient ids per cell to avoid collisions
      const uid = 'c' + i + '_';
      const safeInner = b.inner
        .replace(/id="([^"]+)"/g, 'id="' + uid + '$1"')
        .replace(/url\(#([^)]+)\)/g, 'url(#' + uid + '$1)');
      body += '<g transform="translate(' + ox.toFixed(2) + ',' + oy.toFixed(2) + ') scale(' + b.sc.toFixed(4) + ') translate(' + (-b.x).toFixed(2) + ',' + (-b.y).toFixed(2) + ')">' + safeInner + '</g>';
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + totalW + ' ' + totalH + '" width="' + totalW + '" height="' + totalH + '">' + body + '</svg>';
  }

  root.PT_RUNTIME = {
    PT: root.PT,
    templates: root.PT_TEMPLATES,
    renderTemplate: renderTemplate,
    composeSvgs: composeSvgs
  };
  if (typeof module === 'object' && module && module.exports) {
    module.exports = root.PT_RUNTIME;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);


;

/* Unit 1 (1-1 1단원: 9까지의 수) - 53 Dynamic Problem Generators */
(function (root) {
  'use strict';

  const U = root.GEN_UTILS || (typeof require === 'function' ? require('./gen_utils.js') : null);
  const PT_RT = root.PT_RUNTIME || (typeof require === 'function' ? require('./pt_bundle_1-1.js') : null);

  function render(tplId, params) {
    return PT_RT.renderTemplate(tplId, params);
  }
  function compose(svgs, opts) {
    return PT_RT.composeSvgs(svgs, opts);
  }

  function makeItem(sourceId, difficulty, res) {
    return {
      stem: res.stem,
      choices: res.choices || null,
      answer: String(res.answer),
      answerType: res.answerType,
      solution: res.solution,
      svg: res.svg || null,
      difficulty: difficulty,
      unit: '1단원',
      sourceId: sourceId,
      params: res.params || {}
    };
  }

  const GENERATORS = [
    // [1] 1-1_1단원_기본1_Q01 (하 -> 1) TPL_IMG_0001 (A_테마교체: 악기)
    {
      sourceId: '1-1_1단원_기본1_Q01',
      unit: '1단원',
      difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pool = [
          { kind: 'drum', name: '북', color: '#ef4444' },
          { kind: 'cymbal', name: '심벌즈', color: '#f59e0b' },
          { kind: 'recorder', name: '리코더', color: '#3b82f6' },
          { kind: 'bell', name: '종', color: '#10b981' }
        ];
        const picked = rng.sample(pool, 3);
        const target = picked[0];
        const ans = rng.int(1, 5);
        const others = rng.int(2, 4);
        const items = [];
        for (let i = 0; i < ans; i++) items.push({ kind: target.kind, color: target.color });
        for (let i = 0; i < others; i++) {
          const o = picked[1 + (i % 2)];
          items.push({ kind: o.kind, color: o.color });
        }
        const shuffled = rng.shuffle(items);
        const svg = render('TPL_IMG_0001', { items: shuffled, size: 46, gap: 10 });
        const mcq = U.makeOrderedMCQ(['1', '2', '3', '4', '5'], ans - 1);
        return makeItem('1-1_1단원_기본1_Q01', 1, {
          stem: `그림에서 ${target.name}의 수를 세어 보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `그림에서 ${U.josa(target.name, '을/를')} 하나씩 세어 보면 모두 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { target: target.name, ans, total: shuffled.length }
        });
      }
    },

    // [2] 1-1_1단원_기본1_Q02 (하 -> 2) TPL_IMG_0002 + TPL_IMG_0003
    {
      sourceId: '1-1_1단원_기본1_Q02',
      unit: '1단원',
      difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const target = rng.int(1, 5);
        const dieSvg = render('TPL_IMG_0002', { values: [target], size: 54, bg: '#f8fafc' });
        const counts = rng.shuffle([1, 2, 3, 4, 5]);
        const ansIdx = counts.indexOf(target);
        const optionSvgs = counts.map(c => {
          const rulers = [];
          for (let i = 0; i < c; i++) rulers.push(render('TPL_IMG_0003', { kind: 'ruler', size: 60 }));
          return compose(rulers, { cols: c, gap: 4, pad: 6, targetH: 52 });
        });
        const svg = compose([dieSvg, ...optionSvgs], {
          cols: 3,
          gap: 10,
          pad: 10,
          targetH: 64,
          box: true,
          labels: ['주사위', '①', '②', '③', '④', '⑤']
        });
        const mcq = U.makeOrderedMCQ(counts.map((_, i) => `그림 ${U.CIRCLED[i]}`), ansIdx);
        return makeItem('1-1_1단원_기본1_Q02', 2, {
          stem: `주사위의 눈의 수와 자의 수가 같은 그림을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `주사위의 눈은 ${target}입니다. 자가 ${target}개 있는 그림은 ${mcq.answer}입니다.`,
          svg,
          params: { target, counts }
        });
      }
    },

    // [3] 1-1_1단원_기본1_Q04 (중 -> 4) 변형: 두 가지 읽기 짝 고르기 객관식
    {
      sourceId: '1-1_1단원_기본1_Q04',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const n = rng.int(6, 9);
        const correct = `${U.KOR_NATIVE[n]}, ${U.KOR_SINO[n]}`;
        const distractors = [];
        for (let k = 1; k <= 9; k++) {
          if (k !== n) {
            distractors.push(`${U.KOR_NATIVE[k]}, ${U.KOR_SINO[n]}`);
            distractors.push(`${U.KOR_NATIVE[n]}, ${U.KOR_SINO[k]}`);
            distractors.push(`${U.KOR_NATIVE[k]}, ${U.KOR_SINO[k]}`);
          }
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(distractors));
        return makeItem('1-1_1단원_기본1_Q04', 4, {
          stem: `수 ${n}${U.josa(String(n), '을/를').slice(String(n).length)} 두 가지 방법으로 바르게 읽은 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `${U.josa(String(n), '은/는')} '${U.KOR_NATIVE[n]}' 또는 '${U.KOR_SINO[n]}'(이)라고 읽습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { n }
        });
      }
    },

    // [4] 1-1_1단원_기본1_Q05 (중 -> 5) 단답(이름)
    {
      sourceId: '1-1_1단원_기본1_Q05',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const names = rng.sample(U.NAMES, 4);
        const mainN = rng.int(6, 9);
        const diffN = rng.pick([6, 7, 8, 9].filter(x => x !== mainN));
        const oddIdx = rng.int(0, 3);
        const reps = rng.shuffle([String(mainN), U.KOR_NATIVE[mainN], U.KOR_SINO[mainN]]);
        const oddRep = rng.pick([U.KOR_NATIVE[diffN], U.KOR_SINO[diffN]]);
        const cards = [];
        let ri = 0;
        for (let i = 0; i < 4; i++) {
          cards.push({ name: names[i], val: i === oddIdx ? oddRep : reps[ri++] });
        }
        const tableStr = cards.map(c => `${c.name}: ${c.val}`).join(' / ');
        const ansName = names[oddIdx];
        return makeItem('1-1_1단원_기본1_Q05', 5, {
          stem: `친구들이 각각 수를 하나씩 썼습니다. 다른 친구들과 다른 수를 쓴 사람은 누구인가요? (이름만 쓰세요)\n[${tableStr}]`,
          answer: ansName,
          answerType: 'short',
          solution: `세 친구는 모두 ${mainN}(${U.KOR_NATIVE[mainN]}, ${U.KOR_SINO[mainN]})을 썼지만, ${U.josa(ansName, '은/는')} ${diffN}(${oddRep})을 썼습니다. 따라서 정답은 ${ansName}입니다.`,
          params: { mainN, diffN, cards }
        });
      }
    },

    // [5] 1-1_1단원_기본1_Q06 (하 -> 2) TPL_IMG_0004~0010 (7층 건물)
    {
      sourceId: '1-1_1단원_기본1_Q06',
      unit: '1단원',
      difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shops = [
          { tpl: 'TPL_IMG_0004', name: '의자 가게', params: { kind: 'stool', color2: '#f59e0b', size: 64 } },
          { tpl: 'TPL_IMG_0005', name: '음향 가게', params: { kind: 'speaker', size: 64 } },
          { tpl: 'TPL_IMG_0006', name: '전자 가게', params: { kind: 'tablet', size: 64 } },
          { tpl: 'TPL_IMG_0007', name: '모자 가게', params: { kind: 'hat', color: '#38bdf8', color2: '#0284c7', size: 64 } },
          { tpl: 'TPL_IMG_0008', name: '안경 가게', params: { kind: 'magnifier', size: 64 } },
          { tpl: 'TPL_IMG_0009', name: '찻집', params: { kind: 'mug', color: '#f97316', size: 64 } },
          { tpl: 'TPL_IMG_0010', name: '화분 가게', params: { kind: 'potted_plant', size: 64 } }
        ];
        const order = rng.shuffle(shops); // index 0 = 1층(가장 아래), index 6 = 7층(가장 위)
        const targetPos = rng.int(2, 6); // 1-based from bottom
        const ansShop = order[targetPos - 1];
        // Display top-down (7층 -> 1층)
        const topDown = order.slice().reverse();
        const svgs = topDown.map(s => render(s.tpl, s.params));
        const labels = topDown.map((s, i) => `${7 - i}층 ${s.name}`);
        const svg = compose(svgs, { cols: 7, gap: 6, pad: 8, targetH: 58, box: true, labels, labelFontSize: 8 });
        const distractors = order.filter(s => s.name !== ansShop.name).map(s => s.name);
        const mcq = U.makeMCQ(rng, ansShop.name, distractors);
        return makeItem('1-1_1단원_기본1_Q06', 2, {
          stem: `그림의 건물(1층이 가장 아래층)에서 아래에서 ${U.KOR_ORDINAL[targetPos]}에 있는 가게를 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `1층부터 위로 세면 아래에서 ${U.KOR_ORDINAL[targetPos]}(${targetPos}층)에 있는 가게는 ${ansShop.name}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { targetPos, ans: ansShop.name }
        });
      }
    },

    // [6] 1-1_1단원_기본1_Q07 (중 -> 4) TPL_IMG_0004~0010 (위에서 몇째)
    {
      sourceId: '1-1_1단원_기본1_Q07',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shops = [
          { tpl: 'TPL_IMG_0004', name: '의자 가게', params: { kind: 'stool', color2: '#f59e0b', size: 64 } },
          { tpl: 'TPL_IMG_0005', name: '음향 가게', params: { kind: 'speaker', size: 64 } },
          { tpl: 'TPL_IMG_0006', name: '전자 가게', params: { kind: 'tablet', size: 64 } },
          { tpl: 'TPL_IMG_0007', name: '모자 가게', params: { kind: 'hat', color: '#38bdf8', color2: '#0284c7', size: 64 } },
          { tpl: 'TPL_IMG_0008', name: '안경 가게', params: { kind: 'magnifier', size: 64 } },
          { tpl: 'TPL_IMG_0009', name: '찻집', params: { kind: 'mug', color: '#f97316', size: 64 } },
          { tpl: 'TPL_IMG_0010', name: '화분 가게', params: { kind: 'potted_plant', size: 64 } }
        ];
        const topDown = rng.shuffle(shops); // index 0 = 7층(가장 위)
        const fromTop = rng.int(2, 6); // 1-based from top
        const targetShop = topDown[fromTop - 1];
        const svgs = topDown.map(s => render(s.tpl, s.params));
        const labels = topDown.map((s, i) => `${7 - i}층 ${s.name}`);
        const svg = compose(svgs, { cols: 7, gap: 6, pad: 8, targetH: 58, box: true, labels, labelFontSize: 8 });
        const ansWord = U.KOR_ORDINAL[fromTop];
        const distractors = [1, 2, 3, 4, 5, 6, 7].filter(k => k !== fromTop).map(k => U.KOR_ORDINAL[k]);
        const mcq = U.makeMCQ(rng, ansWord, rng.shuffle(distractors));
        return makeItem('1-1_1단원_기본1_Q07', 4, {
          stem: `그림의 건물(7층이 가장 위층)에서 ${U.josa(targetShop.name, '은/는')} 위에서 몇째에 있나요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `가장 위인 7층부터 아래로 세어 보면 ${U.josa(targetShop.name, '은/는')} 위에서 ${ansWord}에 있습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { target: targetShop.name, fromTop }
        });
      }
    },

    // [7] 1-1_1단원_기본1_Q08 (중 -> 4) TPL_IMG_0011 (기차 칸)
    {
      sourceId: '1-1_1단원_기본1_Q08',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const nums = U.pickDistinctInts(rng, 1, 9, 7);
        const pos = rng.int(3, 7); // 1-based
        const ans = nums[pos - 1];
        const svg = render('TPL_IMG_0011', { cars: 7, firstIdx: 0, numbers: nums.map(String), label: '첫째' });
        const d = nums.filter(x => x !== ans).slice(0, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_1단원_기본1_Q08', 4, {
          stem: `그림에서 첫째 칸부터 차례로 셀 때, ${U.KOR_ORDINAL[pos]} 칸에 쓰여 있는 수는 얼마인가요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `첫째 칸부터 차례로 세면 ${U.KOR_ORDINAL[pos]} 칸에 쓰여 있는 수는 ${ans}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { nums, pos, ans }
        });
      }
    },

    // [8] 1-1_1단원_기본1_Q09 (중 -> 5) TPL_IMG_0012 (자음 카드)
    {
      sourceId: '1-1_1단원_기본1_Q09',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const letters = rng.sample(['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'], 7);
        const pos = rng.int(2, 7);
        const target = letters[pos - 1];
        const svg = render('TPL_IMG_0012', { values: letters });
        const ansWord = U.KOR_ORDINAL[pos];
        const distractors = [1, 2, 3, 4, 5, 6, 7].filter(k => k !== pos).map(k => U.KOR_ORDINAL[k]);
        const mcq = U.makeMCQ(rng, ansWord, rng.shuffle(distractors));
        return makeItem('1-1_1단원_기본1_Q09', 5, {
          stem: `'${target}'이(가) 쓰여 있는 카드는 왼쪽에서부터 몇째에 있나요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `왼쪽부터 차례로 세어 보면 '${target}' 카드는 ${ansWord}에 있습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { letters, target, pos }
        });
      }
    },

    // [9] 1-1_1단원_기본1_Q10 (하 -> 3) TPL_IMG_0013 변형: 빈칸 중 하나(㉠) 구하기
    {
      sourceId: '1-1_1단원_기본1_Q10',
      unit: '1단원',
      difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(1, 3);
        const seq = [];
        for (let i = 0; i < 7; i++) seq.push(start + i);
        const blankIdx = rng.int(2, 5);
        const ans = seq[blankIdx];
        const display = seq.map((v, i) => (i === blankIdx ? '㉠' : (i === blankIdx - 1 ? '' : v)));
        const svg = render('TPL_IMG_0013', { values: display });
        return makeItem('1-1_1단원_기본1_Q10', 3, {
          stem: `수의 순서에 알맞게 빈칸을 채울 때, ㉠에 들어갈 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans),
          answerType: 'short',
          solution: `${start}부터 1씩 커지는 순서이므로 ${seq.join(', ')}입니다. 따라서 ㉠에 들어갈 수는 ${ans}입니다.`,
          svg,
          params: { start, blankIdx, ans }
        });
      }
    },

    // [10] 1-1_1단원_기본1_Q11 (상 -> 7) 변형: 거꾸로 놓은 수에서 k째 수 단답
    {
      sourceId: '1-1_1단원_기본1_Q11',
      unit: '1단원',
      difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(8, 9);
        const pos = rng.int(4, start - 1);
        const ans = start - pos + 1;
        return makeItem('1-1_1단원_기본1_Q11', 7, {
          stem: `순서를 거꾸로 하여 ${start}부터 1까지의 수를 차례로 놓았습니다. 앞에서부터 ${U.KOR_ORDINAL[pos]}에 놓인 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans),
          answerType: 'short',
          solution: `${start}부터 거꾸로 쓰면 ${Array.from({ length: start }, (_, i) => start - i).join(', ')}입니다. 앞에서부터 ${U.KOR_ORDINAL[pos]}에 놓인 수는 ${ans}입니다.`,
          params: { start, pos, ans }
        });
      }
    },

    // [11] 1-1_1단원_기본1_Q12 (하 -> 3) TPL_IMG_0014 + TPL_IMG_0015 (수 순서대로 잇기 -> 별 모양)
    {
      sourceId: '1-1_1단원_기본1_Q12',
      unit: '1단원',
      difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const base = rng.int(1, 5); // 5 consecutive numbers: base .. base+4
        // In TPL_IMG_0014, star vertices are ordered so connecting base -> base+1 -> ... -> base+4 draws a star
        const nums = [base, base + 2, base + 4, base + 1, base + 3];
        const svg = render('TPL_IMG_0014', { nums, edges: [[0, 3]] });
        const mcq = U.makeMCQ(rng, '별 모양', ['동그라미 모양', '세모 모양', '네모 모양', '달 모양']);
        return makeItem('1-1_1단원_기본1_Q12', 3, {
          stem: `그림의 점에 쓰인 수를 ${base}부터 ${base + 4}까지 순서대로 선으로 이으면 어떤 모양이 되나요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `${base}→${base + 1}→${base + 2}→${base + 3}→${base + 4} 순서대로 선을 이으면 별 모양이 됩니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { base, nums }
        });
      }
    },

    // [12] 1-1_1단원_기본1_Q13 (중 -> 4) TPL_IMG_0016 (A_테마교체: 텀블러)
    {
      sourceId: '1-1_1단원_기본1_Q13',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const count = rng.int(2, 7);
        const ans = count + 1;
        const color = rng.pick(['#38bdf8', '#f472b6', '#34d399', '#fbbf24']);
        const svg = render('TPL_IMG_0016', { kind: 'tumbler', count, color, size: 48 });
        const d = U.numDistractors(rng, ans, 1, 9, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_1단원_기본1_Q13', 4, {
          stem: `그림의 텀블러 수보다 1 큰 수를 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `텀블러는 모두 ${count}개입니다. ${count}보다 1 큰 수는 ${ans}이므로 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { count, ans }
        });
      }
    },

    // [13] 1-1_1단원_기본1_Q14 (중 -> 4) 변형: 1 작은 수 단일 단답
    {
      sourceId: '1-1_1단원_기본1_Q14',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const n = rng.int(2, 9);
        const ans = n - 1;
        return makeItem('1-1_1단원_기본1_Q14', 4, {
          stem: `${n}보다 1 작은 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans),
          answerType: 'short',
          solution: `${n}보다 1 작은 수는 ${ans}입니다.`,
          params: { n, ans }
        });
      }
    },

    // [14] 1-1_1단원_기본1_Q15 (중 -> 5) TPL_IMG_0017 (B_기하단순화: 빈 접시)
    {
      sourceId: '1-1_1단원_기본1_Q15',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const fruit = rng.pick(['자두', '딸기', '포도', '귤', '체리']);
        const wrong = rng.pick(['1보다 1 큰 수', '2보다 1 작은 수', '하나']);
        const rights = ['영', '0', '1보다 1 작은 수', '아무것도 없는 수'];
        const svg = render('TPL_IMG_0017', { kind: 'plate_flat', count: 1, size: 92 });
        const mcq = U.makeMCQ(rng, wrong, rights);
        return makeItem('1-1_1단원_기본1_Q15', 5, {
          stem: `접시 위에 있던 ${U.josa(fruit, '을/를')} ${U.josa(name, '이/가')} 모두 먹었습니다. 남은 ${fruit}의 수를 잘못 나타낸 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `모두 먹어서 접시에 아무것도 남지 않았으므로 남은 수는 0(영, 1보다 1 작은 수)입니다. '${wrong}'은(는) 0을 나타낸 것이 아니므로 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { name, fruit, wrong }
        });
      }
    },

    // [15] 1-1_1단원_기본1_Q16 (중 -> 5) TPL_IMG_0018 (A_테마교체: 별 배지 vs 구슬)
    {
      sourceId: '1-1_1단원_기본1_Q16',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [a, b] = U.pickDistinctInts(rng, 3, 9, 2);
        const big = Math.max(a, b), small = Math.min(a, b);
        const svg = render('TPL_IMG_0018', {
          leftKind: 'star_badge', leftColor: '#facc15', leftCount: a,
          rightKind: 'marble', rightColor: '#38bdf8', rightCount: b
        });
        const correct = `${big}은(는) ${small}보다 큽니다.`;
        const distractors = [
          `${small}은(는) ${big}보다 큽니다.`,
          `${big}은(는) ${small}보다 작습니다.`,
          `${a}과(와) ${b}은(는) 같습니다.`,
          `${small}은(는) ${small + 1}보다 큽니다.`,
          `${big}은(는) ${big + 1}보다 큽니다.`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_1단원_기본1_Q16', 5, {
          stem: `그림의 별 배지와 구슬의 수를 세어 보고 두 수의 크기를 바르게 비교한 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `별 배지는 ${a}개, 구슬은 ${b}개이므로 ${big}이(가) ${small}보다 큽니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { a, b, big, small }
        });
      }
    },

    // [16] 1-1_1단원_기본1_Q17 (중 -> 4) TPL_IMG_0019 (A_테마교체: 나뭇잎 vs 도토리)
    {
      sourceId: '1-1_1단원_기본1_Q17',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [a, b] = U.pickDistinctInts(rng, 3, 7, 2);
        const askMore = rng.int(0, 1) === 1;
        const svg = render('TPL_IMG_0019', { kindA: 'leaf', colorA: '#22c55e', countA: a, kindB: 'acorn', countB: b });
        const ans = askMore ? (a > b ? '나뭇잎' : '도토리') : (a < b ? '나뭇잎' : '도토리');
        const word = askMore ? '많은' : '적은';
        return makeItem('1-1_1단원_기본1_Q17', 4, {
          stem: `그림의 나뭇잎과 도토리 중 수가 더 ${word} 것은 무엇인가요? (나뭇잎 또는 도토리로 쓰세요)`,
          answer: ans,
          answerType: 'short',
          solution: `나뭇잎은 ${a}개, 도토리는 ${b}개이므로 수가 더 ${word} 것은 ${ans}입니다.`,
          svg,
          params: { a, b, askMore, ans }
        });
      }
    },

    // [17] 1-1_1단원_기본1_Q18 (중 -> 4) 단답(이름)
    {
      sourceId: '1-1_1단원_기본1_Q18',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const [a, b] = U.pickDistinctInts(rng, 2, 9, 2);
        const askMore = rng.int(0, 1) === 1;
        const ans = askMore ? (a > b ? n1 : n2) : (a < b ? n1 : n2);
        const word = askMore ? '많이' : '적게';
        return makeItem('1-1_1단원_기본1_Q18', 4, {
          stem: `한 달 동안 일기를 ${U.josa(n1, '은/는')} ${a}번, ${U.josa(n2, '은/는')} ${b}번 썼습니다. 두 사람 중 일기를 더 ${word} 쓴 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans,
          answerType: 'short',
          solution: `${a}와 ${b}의 크기를 비교하면 일기를 더 ${word} 쓴 사람은 ${ans}입니다.`,
          params: { n1, n2, a, b, askMore, ans }
        });
      }
    },

    // [18] 1-1_1단원_기본1_Q19 (상 -> 7) 변형: 메달 3종 크기 비교 단답
    {
      sourceId: '1-1_1단원_기본1_Q19',
      unit: '1단원',
      difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [g, s, b] = U.pickDistinctInts(rng, 1, 9, 3);
        const arr = [{ name: '금메달', v: g }, { name: '은메달', v: s }, { name: '동메달', v: b }];
        const askMax = rng.int(0, 1) === 1;
        arr.sort((x, y) => askMax ? y.v - x.v : x.v - y.v);
        const ans = arr[0].name;
        const word = askMax ? '가장 많이' : '가장 적게';
        return makeItem('1-1_1단원_기본1_Q19', 7, {
          stem: `어느 수영 선수가 대회에서 금메달 ${g}개, 은메달 ${s}개, 동메달 ${b}개를 땄습니다. 이 선수가 ${word} 딴 메달은 무엇인가요? (예: 금메달)`,
          answer: ans,
          answerType: 'short',
          solution: `금메달 ${g}개, 은메달 ${s}개, 동메달 ${b}개를 비교하면 ${word} 딴 메달은 ${ans}(${arr[0].v}개)입니다.`,
          params: { g, s, b, askMax, ans }
        });
      }
    },

    // [19] 1-1_1단원_기본1_Q20 (상 -> 8) 혼합 표기 수 크기 비교 객관식
    {
      sourceId: '1-1_1단원_기본1_Q20',
      unit: '1단원',
      difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const names = rng.sample(U.NAMES, 5);
        const vals = U.pickDistinctInts(rng, 0, 9, 5);
        const formats = vals.map(v => {
          if (v === 0) return rng.pick(['0', '영']);
          return rng.pick([String(v), U.KOR_NATIVE[v], U.KOR_SINO[v]]);
        });
        const maxVal = Math.max(...vals);
        const ansIdx = vals.indexOf(maxVal);
        const listStr = names.map((n, i) => `${n}: ${formats[i]}`).join(' / ');
        const mcq = U.makeOrderedMCQ(names, ansIdx);
        return makeItem('1-1_1단원_기본1_Q20', 8, {
          stem: `다음 중 가장 큰 수를 말한 사람은 누구인가요?\n[${listStr}]`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `각각의 수를 숫자로 나타내면 ${names.map((n, i) => `${n}(${vals[i]})`).join(', ')}입니다. 가장 큰 수는 ${maxVal}이므로 정답은 ${mcq.answer}(${names[ansIdx]})입니다.`,
          params: { names, vals, formats, ans: names[ansIdx] }
        });
      }
    },

    // [20] 1-1_1단원_기본2_Q02 (하 -> 1) TPL_IMG_0020 + TPL_IMG_0021 (A_테마교체: 바람개비)
    {
      sourceId: '1-1_1단원_기본2_Q02',
      unit: '1단원',
      difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [a, b] = U.pickDistinctInts(rng, 1, 5, 2);
        const s1 = render('TPL_IMG_0020', { kind: 'pinwheel', count: a, colors: ['#22c55e', '#f97316'], color2: '#facc15', size: 52 });
        const s2 = render('TPL_IMG_0021', { kind: 'pinwheel', count: b, colors: ['#f97316', '#3b82f6'], color2: '#facc15', size: 52 });
        const svg = compose([s1, s2], { cols: 2, gap: 16, pad: 10, targetH: 64, box: true, labels: ['(가)', '(나)'] });
        const correct = `(가) ${a}개, (나) ${b}개`;
        const distractors = [];
        for (let i = 1; i <= 5; i++) for (let j = 1; j <= 5; j++) {
          if (i !== a || j !== b) distractors.push(`(가) ${i}개, (나) ${j}개`);
        }
        const shDist = rng.shuffle(distractors);
        const mcq = U.makeMCQ(rng, correct, shDist);
        return makeItem('1-1_1단원_기본2_Q02', 1, {
          stem: `(가)와 (나)에 있는 바람개비의 수를 바르게 센 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `(가)의 바람개비는 ${a}개, (나)의 바람개비는 ${b}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { a, b }
        });
      }
    },

    // [21] 1-1_1단원_기본2_Q03 (중 -> 4) 1~5 잘못 읽은 것 찾기
    {
      sourceId: '1-1_1단원_기본2_Q03',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const nums = rng.shuffle([1, 2, 3, 4, 5]);
        const wrongN = nums[0];
        const wrongReadN = rng.pick([1, 2, 3, 4, 5].filter(x => x !== wrongN));
        const wrongChoice = `${wrongN} - ${rng.pick([U.KOR_SINO[wrongReadN], U.KOR_NATIVE[wrongReadN]])}`;
        const rights = nums.slice(1).map(k => `${k} - ${rng.pick([U.KOR_SINO[k], U.KOR_NATIVE[k]])}`);
        const mcq = U.makeMCQ(rng, wrongChoice, rights);
        return makeItem('1-1_1단원_기본2_Q03', 4, {
          stem: `수를 잘못 읽은 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `${U.josa(String(wrongN), '은/는')} '${U.KOR_NATIVE[wrongN]}' 또는 '${U.KOR_SINO[wrongN]}'(이)라고 읽어야 합니다. 잘못 읽은 것은 ${mcq.answer}(${wrongChoice})입니다.`,
          params: { wrongN, wrongChoice }
        });
      }
    },

    // [22] 1-1_1단원_기본2_Q04 (중 -> 4) TPL_IMG_0022 (C_동형오리지널: 짝짓기 표)
    {
      sourceId: '1-1_1단원_기본2_Q04',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const nums = U.pickDistinctInts(rng, 1, 9, 4);
        const blankPos = rng.int(0, 3);
        const ans = nums[blankPos];
        const pairs = nums.map((n, i) => ({
          top: U.KOR_NATIVE[n],
          bot: i === blankPos ? '㉠' : String(n)
        }));
        const svg = render('TPL_IMG_0022', { pairs });
        const d = U.numDistractors(rng, ans, 1, 9, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_1단원_기본2_Q04', 4, {
          stem: `그림에서 ㉠에 알맞은 수는 얼마인가요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `위와 아래가 같은 수를 나타내므로 '${U.KOR_NATIVE[ans]}'에 알맞은 수는 ${ans}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { nums, blankPos, ans }
        });
      }
    },

    // [23] 1-1_1단원_기본2_Q06 (중 -> 5) 같은 수 짝지어지지 않은 것
    {
      sourceId: '1-1_1단원_기본2_Q06',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const nums = U.pickDistinctInts(rng, 1, 9, 5);
        const w1 = nums[0];
        const w2 = rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== w1));
        const wrong = `${U.KOR_NATIVE[w1]} - ${U.KOR_SINO[w2]}`;
        const rights = nums.slice(1).map(k => `${U.KOR_NATIVE[k]} - ${U.KOR_SINO[k]}`);
        const mcq = U.makeMCQ(rng, wrong, rights);
        return makeItem('1-1_1단원_기본2_Q06', 5, {
          stem: `같은 수끼리 짝지어지지 않은 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `'${U.KOR_NATIVE[w1]}'은 ${w1}(${U.KOR_SINO[w1]})이고 '${U.KOR_SINO[w2]}'은 ${w2}이므로 같은 수가 아닙니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { w1, w2, wrong }
        });
      }
    },

    // [24] 1-1_1단원_기본2_Q07 (중 -> 5) TPL_IMG_0023 (C_동형오리지널: 9명 줄 서기)
    {
      sourceId: '1-1_1단원_기본2_Q07',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const names = rng.sample(U.NAMES, 9);
        const pos = rng.int(2, 8);
        const ans = names[pos - 1];
        const svg = render('TPL_IMG_0023', { names });
        const distractors = names.filter(n => n !== ans);
        const mcq = U.makeMCQ(rng, ans, rng.shuffle(distractors));
        return makeItem('1-1_1단원_기본2_Q07', 5, {
          stem: `그림에서 앞에서부터 ${U.KOR_ORDINAL[pos]}로 서 있는 사람은 누구인가요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `앞에서부터 차례로 세어 보면 ${U.KOR_ORDINAL[pos]}로 서 있는 사람은 ${ans}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { names, pos, ans }
        });
      }
    },

    // [25] 1-1_1단원_기본2_Q08 (중 -> 5) TPL_IMG_0023 (앞에서 몇째)
    {
      sourceId: '1-1_1단원_기본2_Q08',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const names = rng.sample(U.NAMES, 9);
        const pos = rng.int(3, 9);
        const target = names[pos - 1];
        const svg = render('TPL_IMG_0023', { names });
        const ansWord = U.KOR_ORDINAL[pos];
        const distractors = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(k => k !== pos).map(k => U.KOR_ORDINAL[k]);
        const mcq = U.makeMCQ(rng, ansWord, rng.shuffle(distractors));
        return makeItem('1-1_1단원_기본2_Q08', 5, {
          stem: `그림에서 ${U.josa(target, '은/는')} 앞에서부터 몇째에 서 있나요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `앞에서부터 차례로 세어 보면 ${U.josa(target, '은/는')} ${ansWord}에 서 있습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { names, target, pos }
        });
      }
    },

    // [26] 1-1_1단원_기본2_Q10 (상 -> 8) TPL_IMG_0024 (A_테마교체: 물건 사이 개수)
    {
      sourceId: '1-1_1단원_기본2_Q10',
      unit: '1단원',
      difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pool = [
          { kind: 'star_badge', label: '별', color: '#facc15' },
          { kind: 'marble', label: '구슬', color: '#f472b6' },
          { kind: 'gem', label: '보석', color: '#38bdf8' },
          { kind: 'clover', label: '네잎', color: '#4ade80' },
          { kind: 'tulip', label: '튤립', color: '#fb7185' },
          { kind: 'acorn', label: '도토리', color: '#a16207' },
          { kind: 'leaf', label: '나뭇잎', color: '#22c55e' }
        ];
        const items = rng.shuffle(pool);
        const p1 = rng.int(1, 3);
        const p2 = rng.int(p1 + 2, 7);
        const ans = p2 - p1 - 1;
        const svg = render('TPL_IMG_0024', { items, size: 38, gap: 10 });
        return makeItem('1-1_1단원_기본2_Q10', 8, {
          stem: `왼쪽부터 ${U.KOR_ORDINAL[p1]}와 ${U.KOR_ORDINAL[p2]} 사이에 있는 물건은 모두 몇 개인가요? (숫자만 쓰세요)`,
          answer: String(ans),
          answerType: 'short',
          solution: `왼쪽부터 ${U.KOR_ORDINAL[p1]}와 ${U.KOR_ORDINAL[p2]} 사이에 있는 물건은 ${p1 + 1}째부터 ${p2 - 1}째까지 모두 ${ans}개입니다.`,
          svg,
          params: { p1, p2, ans }
        });
      }
    },

    // [27] 1-1_1단원_기본2_Q11 (하 -> 3) 순서 잘못된 곳 기호 찾기 -> 객관식
    {
      sourceId: '1-1_1단원_기본2_Q11',
      unit: '1단원',
      difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(1, 3);
        const seq = Array.from({ length: 7 }, (_, i) => start + i);
        const badIdx = rng.int(1, 5); // positions 1..5 mapped to ㉠..㉤
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤'];
        const wrongVal = rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== seq[badIdx]));
        const shown = seq.slice();
        shown[badIdx] = wrongVal;
        const tagged = shown.map((v, i) => (i >= 1 && i <= 5) ? `${v}(${syms[i - 1]})` : String(v)).join(' - ');
        const mcq = U.makeOrderedMCQ(syms, badIdx - 1);
        return makeItem('1-1_1단원_기본2_Q11', 3, {
          stem: `${start}부터 ${start + 6}까지 순서대로 수를 늘어놓았습니다. 잘못 놓인 곳을 찾아보세요.\n[${tagged}]`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `${start}부터 순서대로 놓으면 ${seq.join(', ')}입니다. ${syms[badIdx - 1]} 자리에 ${seq[badIdx]} 대신 ${wrongVal}이(가) 있으므로 정답은 ${mcq.answer}(${syms[badIdx - 1]})입니다.`,
          params: { start, badIdx, wrongVal }
        });
      }
    },

    // [28] 1-1_1단원_기본2_Q12 (하 -> 2) 순서대로 바르게 쓴 사람 단답
    {
      sourceId: '1-1_1단원_기본2_Q12',
      unit: '1단원',
      difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const s1 = rng.int(1, 5);
        const s2 = rng.int(1, 5);
        const goodSeq = Array.from({ length: 5 }, (_, i) => s1 + i);
        const badSeq = Array.from({ length: 5 }, (_, i) => s2 + i);
        const sw = rng.int(1, 3);
        const tmp = badSeq[sw]; badSeq[sw] = badSeq[sw + 1]; badSeq[sw + 1] = tmp;
        const firstIsGood = rng.int(0, 1) === 0;
        const ans = firstIsGood ? n1 : n2;
        const line1 = `${n1}: ${(firstIsGood ? goodSeq : badSeq).join('  ')}`;
        const line2 = `${n2}: ${(firstIsGood ? badSeq : goodSeq).join('  ')}`;
        return makeItem('1-1_1단원_기본2_Q12', 2, {
          stem: `수를 순서대로 바르게 쓴 사람은 누구인가요? (이름만 쓰세요)\n· ${line1}\n· ${line2}`,
          answer: ans,
          answerType: 'short',
          solution: `1씩 커지는 순서로 바르게 쓴 사람은 ${ans}(${goodSeq.join(', ')})입니다.`,
          params: { n1, n2, ans }
        });
      }
    },

    // [29] 1-1_1단원_기본2_Q13 (중 -> 4) TPL_IMG_0025 (A_테마교체: 자)
    {
      sourceId: '1-1_1단원_기본2_Q13',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const count = rng.int(3, 9);
        const ans = count - 1;
        const svg = render('TPL_IMG_0025', { kind: 'ruler', count, size: 32, gap: 6 });
        const d = U.numDistractors(rng, ans, 1, 9, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_1단원_기본2_Q13', 4, {
          stem: `그림의 자의 수보다 1 작은 수는 얼마입니까?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `그림의 자는 모두 ${count}개입니다. ${count}보다 1 작은 수는 ${ans}이므로 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { count, ans }
        });
      }
    },

    // [30] 1-1_1단원_기본2_Q14 (중 -> 5) 공통 □ 수 찾기
    {
      sourceId: '1-1_1단원_기본2_Q14',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(2, 8);
        const b = rng.pick([2, 3, 4, 5, 6, 7, 8].filter(x => x !== a));
        const mcq = U.makeMCQ(rng, '1', U.pickDistinctInts(rng, 2, 9, 4).map(String));
        return makeItem('1-1_1단원_기본2_Q14', 5, {
          stem: `□ 안에 공통으로 들어갈 수를 찾아보세요.\n· ${U.josa(String(a), '은/는')} ${a + 1}보다 □ 작은 수입니다.\n· ${U.josa(String(b + 1), '은/는')} ${b}보다 □ 큰 수입니다.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `${U.josa(String(a), '은/는')} ${a + 1}보다 1 작은 수이고, ${U.josa(String(b + 1), '은/는')} ${b}보다 1 큰 수입니다. 따라서 □ 안에 들어갈 수는 1이며 정답은 ${mcq.answer}입니다.`,
          params: { a, b, ans: 1 }
        });
      }
    },

    // [31] 1-1_1단원_기본2_Q15 (중 -> 6) TPL_IMG_0026 + TPL_IMG_0027 변형: 1 작은 수와 1 큰 수 짝 고르기
    {
      sourceId: '1-1_1단원_기본2_Q15',
      unit: '1단원',
      difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const c = rng.int(2, 8);
        const svg = render('TPL_IMG_0026', { center: c });
        const correct = `${c - 1}, ${c + 1}`;
        const distractors = [
          `${c + 1}, ${c - 1}`,
          `${Math.max(0, c - 2)}, ${c + 1}`,
          `${c - 1}, ${c + 2}`,
          `${c}, ${c + 1}`,
          `${c - 1}, ${c}`,
          `${c - 2 < 0 ? 0 : c - 2}, ${c}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_1단원_기본2_Q15', 6, {
          stem: `그림의 왼쪽 빈칸에는 ${c}보다 1 작은 수, 오른쪽 빈칸에는 ${c}보다 1 큰 수를 써넣으려고 합니다. 왼쪽부터 차례로 알맞게 짝지은 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `${c}보다 1 작은 수는 ${c - 1}, ${c}보다 1 큰 수는 ${c + 1}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { c }
        });
      }
    },

    // [32] 1-1_1단원_기본2_Q16 (중 -> 5) 0 설명 -> 쓰기와 읽기 짝 고르기
    {
      sourceId: '1-1_1단원_기본2_Q16',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const hint = rng.pick(['아무것도 없는 수입니다.', '비어 있는 상태를 나타내는 수입니다.']);
        const mcq = U.makeMCQ(rng, '0, 영', ['1, 일', '0, 하나', '1, 영', '2, 이']);
        return makeItem('1-1_1단원_기본2_Q16', 5, {
          stem: `다음 설명에 알맞은 수를 쓰고 읽은 것을 바르게 짝지은 것은 어느 것인가요?\n· ${hint}\n· 1보다 1 작은 수입니다.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `아무것도 없는 수이자 1보다 1 작은 수는 0이며 '영'이라고 읽습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { hint }
        });
      }
    },

    // [33] 1-1_1단원_기본2_Q17 (하 -> 1) 변형: 두 수 중 더 큰(작은) 수 단답
    {
      sourceId: '1-1_1단원_기본2_Q17',
      unit: '1단원',
      difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [a, b] = U.pickDistinctInts(rng, 1, 9, 2);
        const askBig = rng.int(0, 1) === 1;
        const ans = askBig ? Math.max(a, b) : Math.min(a, b);
        const word = askBig ? '큰' : '작은';
        return makeItem('1-1_1단원_기본2_Q17', 1, {
          stem: `${a}와 ${b} 중 더 ${word} 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans),
          answerType: 'short',
          solution: `${a}와 ${b}의 크기를 비교하면 더 ${word} 수는 ${ans}입니다.`,
          params: { a, b, askBig, ans }
        });
      }
    },

    // [34] 1-1_1단원_기본2_Q18 (상 -> 7) 기준 수보다 큰 수로만 짝지어진 것
    {
      sourceId: '1-1_1단원_기본2_Q18',
      unit: '1단원',
      difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pivot = rng.int(4, 6);
        const bigs = [];
        for (let k = pivot + 1; k <= 9; k++) bigs.push(k);
        const smalls = [];
        for (let k = 0; k <= pivot; k++) smalls.push(k);
        const fmt = v => (v === 0 ? rng.pick(['0', '영']) : rng.pick([String(v), U.KOR_NATIVE[v], U.KOR_SINO[v]]));
        const [b1, b2] = rng.sample(bigs, 2);
        const correct = `${fmt(b1)}, ${fmt(b2)}`;
        const distractors = [];
        for (let i = 0; i < 6; i++) {
          const s1 = rng.pick(smalls);
          const o2 = i % 2 === 0 ? rng.pick(bigs) : rng.pick(smalls.filter(x => x !== s1));
          distractors.push(`${fmt(s1)}, ${fmt(o2)}`);
        }
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_1단원_기본2_Q18', 7, {
          stem: `${pivot}보다 큰 수로만 짝지어진 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `${pivot}보다 큰 수는 ${bigs.join(', ')}입니다. 두 수 모두 ${pivot}보다 큰 것은 ${b1}, ${b2}이므로 정답은 ${mcq.answer}입니다.`,
          params: { pivot, b1, b2 }
        });
      }
    },

    // [35] 1-1_1단원_기본2_Q19 (상 -> 7) 한글 수 읽기 + 크기 비교 단답
    {
      sourceId: '1-1_1단원_기본2_Q19',
      unit: '1단원',
      difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const [a, b] = U.pickDistinctInts(rng, 2, 9, 2);
        const ans = a > b ? n1 : n2;
        return makeItem('1-1_1단원_기본2_Q19', 7, {
          stem: `줄넘기를 ${U.josa(n1, '은/는')} ${U.KOR_NATIVE[a]} 번, ${U.josa(n2, '은/는')} ${U.KOR_NATIVE[b]} 번 했습니다. 줄넘기를 더 많이 한 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans,
          answerType: 'short',
          solution: `'${U.KOR_NATIVE[a]}'은 ${a}, '${U.KOR_NATIVE[b]}'은 ${b}입니다. ${Math.max(a, b)}이(가) 더 크므로 줄넘기를 더 많이 한 사람은 ${ans}입니다.`,
          params: { n1, n2, a, b, ans }
        });
      }
    },

    // [36] 1-1_1단원_기본2_Q20 (상 -> 8) TPL_IMG_0028 (가장 큰 수 위치)
    {
      sourceId: '1-1_1단원_기본2_Q20',
      unit: '1단원',
      difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const vals = U.pickDistinctInts(rng, 0, 9, 8);
        const maxV = Math.max(...vals);
        const pos = vals.indexOf(maxV) + 1;
        const svg = render('TPL_IMG_0028', { values: vals });
        const ansWord = U.KOR_ORDINAL[pos];
        const distractors = [1, 2, 3, 4, 5, 6, 7, 8].filter(k => k !== pos).map(k => U.KOR_ORDINAL[k]);
        const mcq = U.makeMCQ(rng, ansWord, rng.shuffle(distractors));
        return makeItem('1-1_1단원_기본2_Q20', 8, {
          stem: `그림의 수 카드 중 가장 큰 수는 왼쪽부터 몇째에 있나요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `가장 큰 수는 ${maxV}이고, 왼쪽부터 세어 보면 ${ansWord}에 있습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { vals, maxV, pos }
        });
      }
    },

    // [37] 1-1_1단원_기본3_Q02 (하 -> 2) TPL_IMG_0029 (A_테마교체: 오렌지 묶고 남은 수)
    {
      sourceId: '1-1_1단원_기본3_Q02',
      unit: '1단원',
      difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(5, 9);
        const bundle = rng.int(2, total - 1);
        const ans = total - bundle;
        const svg = render('TPL_IMG_0029', { kind: 'orange', count: total, size: 42, gap: 8 });
        const d = U.numDistractors(rng, ans, 1, 7, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_1단원_기본3_Q02', 2, {
          stem: `그림의 오렌지를 ${bundle}개만큼 묶으면 남은 오렌지는 몇 개인가요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `오렌지는 모두 ${total}개입니다. ${bundle}개를 묶으면 ${total} - ${bundle} = ${ans}개가 남습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { total, bundle, ans }
        });
      }
    },

    // [38] 1-1_1단원_기본3_Q03 (중 -> 6) TPL_IMG_0030 (A_테마교체: 종이배, 복수정답->짝 객관식)
    {
      sourceId: '1-1_1단원_기본3_Q03',
      unit: '1단원',
      difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const count = rng.int(6, 9);
        const svg = render('TPL_IMG_0030', { kind: 'paper_boat', count, cols: 4, color: '#38bdf8', size: 46, gap: 10 });
        const correct = `${U.KOR_NATIVE[count]}, ${U.KOR_SINO[count]}`;
        const distractors = [];
        for (let k = 5; k <= 9; k++) {
          if (k !== count) {
            distractors.push(`${U.KOR_NATIVE[k]}, ${U.KOR_SINO[k]}`);
            distractors.push(`${U.KOR_NATIVE[count]}, ${U.KOR_SINO[k]}`);
          }
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(distractors));
        return makeItem('1-1_1단원_기본3_Q03', 6, {
          stem: `그림의 종이배의 수를 세어 보고 두 가지 방법으로 바르게 읽은 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `종이배는 모두 ${count}개이므로 '${U.KOR_NATIVE[count]}' 또는 '${U.KOR_SINO[count]}'(이)라고 읽습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { count }
        });
      }
    },

    // [39] 1-1_1단원_기본3_Q05 (중 -> 5) TPL_IMG_0031 (A_테마교체: 7가지 물건)
    {
      sourceId: '1-1_1단원_기본3_Q05',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pool = [
          { kind: 'cookie', label: '쿠키' },
          { kind: 'orange', label: '오렌지' },
          { kind: 'macaron', label: '마카롱', color: '#f472b6' },
          { kind: 'lollipop', label: '사탕', color: '#ef4444' },
          { kind: 'tulip', label: '꽃', color: '#fb7185' },
          { kind: 'clover', label: '클로버', color: '#22c55e' },
          { kind: 'gem', label: '보석', color: '#38bdf8' }
        ];
        const items = rng.shuffle(pool);
        const pos = rng.int(2, 6);
        const ans = items[pos - 1].label;
        const svg = render('TPL_IMG_0031', { items, size: 38, gap: 10 });
        const distractors = items.filter(x => x.label !== ans).map(x => x.label);
        const mcq = U.makeMCQ(rng, ans, rng.shuffle(distractors));
        return makeItem('1-1_1단원_기본3_Q05', 5, {
          stem: `그림에서 왼쪽에서부터 ${U.KOR_ORDINAL[pos]}에 있는 것은 무엇인가요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `왼쪽에서부터 차례로 세면 ${U.KOR_ORDINAL[pos]}에 있는 것은 ${ans}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { pos, ans }
        });
      }
    },

    // [40] 1-1_1단원_기본3_Q06 (하 -> 3) TPL_IMG_0032 변형: 빈칸 중 ㉠ 구하기
    {
      sourceId: '1-1_1단원_기본3_Q06',
      unit: '1단원',
      difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(1, 4);
        const seq = Array.from({ length: 6 }, (_, i) => start + i);
        const blankIdx = rng.int(2, 4);
        const ans = seq[blankIdx];
        const values = seq.map((v, i) => i === blankIdx ? '㉠' : (i === 1 ? '' : v));
        const svg = render('TPL_IMG_0032', { values });
        return makeItem('1-1_1단원_기본3_Q06', 3, {
          stem: `수의 순서에 알맞게 빈칸을 채울 때, ㉠에 들어갈 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans),
          answerType: 'short',
          solution: `${start}부터 1씩 커지는 순서로 ${seq.join(', ')}입니다. 따라서 ㉠에 들어갈 수는 ${ans}입니다.`,
          svg,
          params: { start, blankIdx, ans }
        });
      }
    },

    // [41] 1-1_1단원_기본3_Q07 (중 -> 5) 한글 수보다 1 큰(작은) 수
    {
      sourceId: '1-1_1단원_기본3_Q07',
      unit: '1단원',
      difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const isMore = rng.int(0, 1) === 1;
        const n = isMore ? rng.int(2, 8) : rng.int(2, 9);
        const ans = isMore ? n + 1 : n - 1;
        const word = isMore ? '큰' : '작은';
        const d = U.numDistractors(rng, ans, 1, 9, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_1단원_기본3_Q07', 5, {
          stem: `'${U.KOR_NATIVE[n]}'보다 1 ${word} 수는 얼마인가요?`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `'${U.KOR_NATIVE[n]}'은 ${n}입니다. ${n}보다 1 ${word} 수는 ${ans}이므로 정답은 ${mcq.answer}입니다.`,
          params: { n, isMore, ans }
        });
      }
    },

    // [42] 1-1_1단원_기본3_Q08 (중 -> 6) TPL_IMG_0033 (A_테마교체: 네잎클로버)
    {
      sourceId: '1-1_1단원_기본3_Q08',
      unit: '1단원',
      difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const count = rng.int(4, 9);
        const ans = count - 1;
        const svg = render('TPL_IMG_0033', { kind: 'clover', count, cols: 5, size: 42, gap: 10 });
        return makeItem('1-1_1단원_기본3_Q08', 6, {
          stem: `그림의 네잎클로버 수보다 1 작은 수를 쓰세요. (숫자만 쓰세요)`,
          answer: String(ans),
          answerType: 'short',
          solution: `네잎클로버는 모두 ${count}개입니다. ${count}보다 1 작은 수는 ${ans}입니다.`,
          svg,
          params: { count, ans }
        });
      }
    },

    // [43] 1-1_1단원_기본3_Q09 (중 -> 6) 귤 먹은 수 비교 단답
    {
      sourceId: '1-1_1단원_기본3_Q09',
      unit: '1단원',
      difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const [a, b] = U.pickDistinctInts(rng, 2, 9, 2);
        const fruit = rng.pick(['귤', '딸기', '사과', '포도알']);
        const ans = a > b ? n1 : n2;
        return makeItem('1-1_1단원_기본3_Q09', 6, {
          stem: `어머니가 사 오신 ${U.josa(fruit, '을/를')} ${U.josa(n1, '은/는')} ${a}개, ${U.josa(n2, '은/는')} ${b}개 먹었습니다. 누가 더 많이 먹었을까요? (이름만 쓰세요)`,
          answer: ans,
          answerType: 'short',
          solution: `${a}와 ${b} 중 더 큰 수는 ${Math.max(a, b)}이므로 더 많이 먹은 사람은 ${ans}입니다.`,
          params: { n1, n2, a, b, fruit, ans }
        });
      }
    },

    // [44] 1-1_1단원_기본3_Q10 (상 -> 8) TPL_IMG_0034 (기준 수보다 큰 수 개수)
    {
      sourceId: '1-1_1단원_기본3_Q10',
      unit: '1단원',
      difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const vals = U.pickDistinctInts(rng, 1, 9, 5);
        const pivot = rng.int(3, 6);
        const bigs = vals.filter(v => v > pivot);
        const ans = bigs.length;
        const svg = render('TPL_IMG_0034', { values: vals });
        return makeItem('1-1_1단원_기본3_Q10', 8, {
          stem: `그림의 수 중에서 ${pivot}보다 큰 수는 모두 몇 개인가요? (숫자만 쓰세요)`,
          answer: String(ans),
          answerType: 'short',
          solution: `${pivot}보다 큰 수는 ${bigs.length ? bigs.join(', ') : '없음'}(으)로 모두 ${ans}개입니다.`,
          svg,
          params: { vals, pivot, ans }
        });
      }
    },

    // [45] 1-1_1단원_기본4_Q01 (하 -> 1) TPL_IMG_0035 (A_테마교체: 킥보드)
    {
      sourceId: '1-1_1단원_기본4_Q01',
      unit: '1단원',
      difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const count = rng.int(1, 5);
        const svg = render('TPL_IMG_0035', { kind: 'scooter', count, colors: ['#10b981', '#8b5cf6', '#f97316', '#3b82f6', '#ef4444'], size: 58, gap: 14 });
        const mcq = U.makeOrderedMCQ(['1', '2', '3', '4', '5'], count - 1);
        return makeItem('1-1_1단원_기본4_Q01', 1, {
          stem: `그림의 킥보드의 수를 세어 보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `킥보드를 하나씩 세어 보면 모두 ${count}대입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { count }
        });
      }
    },

    // [46] 1-1_1단원_기본4_Q02 (중 -> 4) TPL_IMG_0036 (별 수 읽기)
    {
      sourceId: '1-1_1단원_기본4_Q02',
      unit: '1단원',
      difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const count = rng.int(1, 5);
        const svg = render('TPL_IMG_0036', { kind: 'star_badge', count, color: '#fef08a', size: 50, gap: 12 });
        const mcq = U.makeOrderedMCQ(['하나', '둘', '셋', '넷', '다섯'], count - 1);
        return makeItem('1-1_1단원_기본4_Q02', 4, {
          stem: `별의 수를 세어 바르게 읽은 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `별은 모두 ${count}개이므로 '${U.KOR_NATIVE[count]}'(이)라고 읽습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { count }
        });
      }
    },

    // [47] 1-1_1단원_기본4_Q03 (중 -> 6) 9까지의 수 잘못 읽은 것 찾기
    {
      sourceId: '1-1_1단원_기본4_Q03',
      unit: '1단원',
      difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const nums = U.pickDistinctInts(rng, 1, 9, 5);
        const wN = nums[0];
        const wOther = rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== wN));
        const wrong = `${wN} - ${rng.pick([U.KOR_NATIVE[wOther], U.KOR_SINO[wOther]])}`;
        const rights = nums.slice(1).map(k => `${k} - ${rng.pick([U.KOR_NATIVE[k], U.KOR_SINO[k]])}`);
        const mcq = U.makeMCQ(rng, wrong, rights);
        return makeItem('1-1_1단원_기본4_Q03', 6, {
          stem: `왼쪽 수를 잘못 읽은 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `${U.josa(String(wN), '은/는')} '${U.KOR_NATIVE[wN]}' 또는 '${U.KOR_SINO[wN]}'(이)라고 읽어야 합니다. 잘못 읽은 것은 ${mcq.answer}(${wrong})입니다.`,
          params: { wN, wrong }
        });
      }
    },

    // [48] 1-1_1단원_기본4_Q05 (중 -> 6) TPL_IMG_0037 (빈칸 서수 짝 고르기)
    {
      sourceId: '1-1_1단원_기본4_Q05',
      unit: '1단원',
      difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(2, 6);
        const items = [
          { num: start, ord: U.KOR_ORDINAL[start] },
          { num: start + 1, ord: '㉠' },
          { num: start + 2, ord: U.KOR_ORDINAL[start + 2] },
          { num: start + 3, ord: '㉡' }
        ];
        const svg = render('TPL_IMG_0037', { items });
        const o1 = U.KOR_ORDINAL[start + 1], o2 = U.KOR_ORDINAL[start + 3];
        const correct = `${o1}, ${o2}`;
        const distractors = [
          `${o2}, ${o1}`,
          `${U.KOR_ORDINAL[start]}, ${o2}`,
          `${o1}, ${U.KOR_ORDINAL[start + 2]}`,
          `${U.KOR_ORDINAL[Math.max(1, start - 1)]}, ${o1}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_1단원_기본4_Q05', 6, {
          stem: `그림의 ㉠과 ㉡에 알맞은 말을 차례로 짝지은 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `${start + 1}은 '${o1}', ${start + 3}은 '${o2}'입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg,
          params: { start, o1, o2 }
        });
      }
    },

    // [49] 1-1_1단원_기본4_Q06 (상 -> 9) TPL_IMG_0038 (C_동형오리지널: 7마리 동물 좌우 순서)
    {
      sourceId: '1-1_1단원_기본4_Q06',
      unit: '1단원',
      difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pool = [
          { animal: 'mouse', name: '쥐', color: '#cbd5e1' },
          { animal: 'cow', name: '소', color: '#fed7aa' },
          { animal: 'tiger', name: '호랑이', color: '#fde047' },
          { animal: 'rabbit', name: '토끼', color: '#fbcfe8' },
          { animal: 'dragon', name: '용', color: '#a7f3d0' },
          { animal: 'bear', name: '곰', color: '#bef264' },
          { animal: 'horse', name: '말', color: '#fca5a5' }
        ];
        const items = rng.shuffle(pool);
        const fromLeft = rng.int(2, 6);
        const fromRight = 7 - fromLeft + 1;
        const ans = U.KOR_ORDINAL[fromRight];
        const svg = render('TPL_IMG_0038', { items });
        return makeItem('1-1_1단원_기본4_Q06', 9, {
          stem: `그림에서 왼쪽에서 ${U.KOR_ORDINAL[fromLeft]}에 있는 동물은 오른쪽에서 몇째인가요? (예: 셋째)`,
          answer: ans,
          answerType: 'short',
          solution: `왼쪽에서 ${U.KOR_ORDINAL[fromLeft]}에 있는 동물은 ${items[fromLeft - 1].name}입니다. 모두 7마리이므로 오른쪽에서 세어 보면 ${ans}입니다.`,
          svg,
          params: { fromLeft, fromRight, animal: items[fromLeft - 1].name }
        });
      }
    },

    // [50] 1-1_1단원_기본4_Q07 (중 -> 6) □보다 1 작은(큰) 수
    {
      sourceId: '1-1_1단원_기본4_Q07',
      unit: '1단원',
      difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const isSmall = rng.int(0, 1) === 1;
        const n = isSmall ? rng.int(2, 8) : rng.int(2, 9);
        const ans = isSmall ? n + 1 : n - 1;
        const word = isSmall ? '작은' : '큰';
        const d = U.numDistractors(rng, ans, 1, 9, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_1단원_기본4_Q07', 6, {
          stem: `□ 안에 알맞은 수는 얼마인가요?\n[ ${U.josa(String(n), '은/는')} □보다 1 ${word} 수입니다. ]`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `${U.josa(String(n), '은/는')} ${ans}보다 1 ${word} 수입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { n, isSmall, ans }
        });
      }
    },

    // [51] 1-1_1단원_기본4_Q08 (하 -> 2) TPL_IMG_0039 (A_테마교체: 사탕)
    {
      sourceId: '1-1_1단원_기본4_Q08',
      unit: '1단원',
      difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const count = rng.int(3, 6);
        const ans = count + 1;
        const svg = render('TPL_IMG_0039', { kind: 'lollipop', count, color: '#ef4444', size: 46, gap: 10 });
        const d = U.numDistractors(rng, ans, 2, 8, 4);
        const mcq = U.makeMCQ(rng, '●'.repeat(ans), d.map(k => '●'.repeat(k)));
        return makeItem('1-1_1단원_기본4_Q08', 2, {
          stem: `그림의 사탕의 수보다 1 큰 수를 나타낸 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `사탕은 ${count}개이므로 1 큰 수는 ${ans}입니다. ●가 ${ans}개인 ${mcq.answer}이(가) 정답입니다.`,
          svg,
          params: { count, ans }
        });
      }
    },

    // [52] 1-1_1단원_기본4_Q09 (하 -> 1) 0의 의미 단답
    {
      sourceId: '1-1_1단원_기본4_Q09',
      unit: '1단원',
      difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const phr = rng.pick([
          '아무것도 없는 것을 나타내는 수는 얼마입니까?',
          '접시에 과자가 하나도 없을 때, 과자의 수를 나타내는 수는 얼마입니까?',
          '1보다 1 작은 수는 얼마입니까?'
        ]);
        return makeItem('1-1_1단원_기본4_Q09', 1, {
          stem: `${phr} (숫자만 쓰세요)`,
          answer: '0',
          answerType: 'short',
          solution: `아무것도 없는 것을 나타내는 수(1보다 1 작은 수)는 0입니다.`,
          params: { phr }
        });
      }
    },

    // [53] 1-1_1단원_기본4_Q10 (상 -> 9) 3명 수 크기 순서대로 나열 -> 객관식
    {
      sourceId: '1-1_1단원_기본4_Q10',
      unit: '1단원',
      difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2, n3] = rng.sample(U.NAMES, 3);
        const [a, b, c] = U.pickDistinctInts(rng, 2, 9, 3);
        const arr = [{ name: n1, v: a }, { name: n2, v: b }, { name: n3, v: c }];
        const sorted = arr.slice().sort((x, y) => y.v - x.v);
        const correct = sorted.map(x => x.name).join(', ');
        const perms = [
          [sorted[0].name, sorted[2].name, sorted[1].name].join(', '),
          [sorted[1].name, sorted[0].name, sorted[2].name].join(', '),
          [sorted[1].name, sorted[2].name, sorted[0].name].join(', '),
          [sorted[2].name, sorted[1].name, sorted[0].name].join(', '),
          [sorted[2].name, sorted[0].name, sorted[1].name].join(', ')
        ];
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(perms));
        return makeItem('1-1_1단원_기본4_Q10', 9, {
          stem: `풍선을 ${U.josa(n1, '은/는')} ${a}개, ${U.josa(n2, '은/는')} ${b}개, ${U.josa(n3, '은/는')} ${c}개 가지고 있습니다. 풍선을 가장 많이 가지고 있는 사람부터 차례로 바르게 쓴 것을 찾아보세요.`,
          choices: mcq.choices,
          answer: mcq.answer,
          answerType: 'mcq',
          solution: `풍선의 수를 큰 수부터 비교하면 ${sorted.map(x => `${x.name}(${x.v}개)`).join(' > ')}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { arr, correct }
        });
      }
    }
  ];

  root.UNIT1_GENERATORS = GENERATORS;
  if (typeof module === 'object' && module && module.exports) {
    module.exports = GENERATORS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);


;

/* Unit 2 (1-1 2단원: 여러 가지 모양) - 54 Dynamic Problem Generators */
(function (root) {
  'use strict';

  const U = root.GEN_UTILS || (typeof require === 'function' ? require('./gen_utils.js') : null);
  const PT_RT = root.PT_RUNTIME || (typeof require === 'function' ? require('./pt_bundle_1-1.js') : null);

  function render(tplId, params) { return PT_RT.renderTemplate(tplId, params); }
  function compose(svgs, opts) { return PT_RT.composeSvgs(svgs, opts); }

  const SHAPE_META = {
    box: { name: '상자 모양', tpl: 'TPL_IMG_0041', def: { u: 60, front: '#67e8f9', top: '#a5f3fc', side: '#22d3ee' } },
    cyl: { name: '둥근 기둥 모양', tpl: 'TPL_IMG_0042', def: { rx: 34, ry: 10, h: 54, body: '#facc15', top: '#fef08a' } },
    sphere: { name: '공 모양', tpl: 'TPL_IMG_0043', def: { r: 38, fill: '#4ade80', hi: '#dcfce7' } }
  };

  const BOX_ITEMS = ['microwave', 'fridge', 'drawer', 'die', 'book', 'notebook', 'giftbox', 'eraser', 'tissuebox', 'pencilcase', 'applebox', 'smartphone', 'bookshelf'];
  const CYL_ITEMS = ['can_red', 'can_fruit', 'can_tuna', 'gluestick', 'toiletpaper', 'cup', 'drum', 'wheel', 'battery', 'log'];
  const SPH_ITEMS = ['beachball', 'soccerball', 'marble', 'basketball', 'globe', 'volleyball', 'watermelon', 'bowlingball', 'tennisball', 'baseball'];
  const POOL_BY_SHAPE = { box: BOX_ITEMS, cyl: CYL_ITEMS, sphere: SPH_ITEMS };

  const ITEM_KOR = {
    microwave: '전자레인지', fridge: '냉장고', drawer: '서랍장', die: '주사위', book: '책',
    notebook: '공책', giftbox: '선물 상자', eraser: '지우개', tissuebox: '각티슈', pencilcase: '필통',
    applebox: '상자', smartphone: '스마트폰', bookshelf: '책장',
    can_red: '음료수 캔', can_fruit: '통조림', can_tuna: '참치 캔', gluestick: '딱풀',
    toiletpaper: '두루마리 휴지', cup: '컵', drum: '북', wheel: '타이어', battery: '건전지', log: '통나무',
    beachball: '비치볼', soccerball: '축구공', marble: '구슬', basketball: '농구공', globe: '지구본',
    volleyball: '배구공', watermelon: '수박', bowlingball: '볼링공', tennisball: '테니스공', baseball: '야구공',
    cake: '케이크', bottle: '물병'
  };

  function makeItem(sourceId, difficulty, res) {
    return {
      stem: res.stem,
      choices: res.choices || null,
      answer: String(res.answer),
      answerType: res.answerType,
      solution: res.solution,
      svg: res.svg || null,
      difficulty: difficulty,
      unit: '2단원',
      sourceId: sourceId,
      params: res.params || {}
    };
  }

  function renderShape(shapeKey, colorIdx) {
    const palettes = {
      box: [
        { u: 56, front: '#67e8f9', top: '#a5f3fc', side: '#22d3ee' },
        { u: 56, front: '#86efac', top: '#bbf7d0', side: '#4ade80' },
        { u: 56, front: '#fda4af', top: '#fecdd3', side: '#fb7185' }
      ],
      cyl: [
        { rx: 32, ry: 10, h: 52, body: '#facc15', top: '#fef08a' },
        { rx: 32, ry: 10, h: 52, body: '#f472b6', top: '#fbcfe8' },
        { rx: 32, ry: 10, h: 52, body: '#60a5fa', top: '#bfdbfe' }
      ],
      sphere: [
        { r: 36, fill: '#4ade80', hi: '#dcfce7' },
        { r: 36, fill: '#60a5fa', hi: '#dbeafe' },
        { r: 36, fill: '#fb923c', hi: '#ffedd5' }
      ]
    };
    const p = palettes[shapeKey][(colorIdx || 0) % 3];
    return render(SHAPE_META[shapeKey].tpl, p);
  }

  const GENERATORS = [
    // [1] 1-1_2단원_기본1_Q02 (하 -> 1) TPL_IMG_0040 + 0041~0043
    {
      sourceId: '1-1_2단원_기본1_Q02', unit: '2단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['box', 'cyl', 'sphere']);
        const item = rng.pick(POOL_BY_SHAPE[shape]);
        const itemSvg = render('TPL_IMG_0040', { kind: item, size: 84, c1: '#fde047', c2: '#f472b6', c3: '#ffffff' });
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const svgs = [itemSvg, ...order.map((s, i) => renderShape(s, i))];
        const svg = compose(svgs, { cols: 4, gap: 10, pad: 10, targetH: 80, box: true, labels: ['물건', '㉠', '㉡', '㉢'] });
        const syms = ['㉠', '㉡', '㉢'];
        const ansSym = syms[order.indexOf(shape)];
        const mcq = U.makeMCQ(rng, `${ansSym} (${SHAPE_META[shape].name})`, [
          `${syms[(order.indexOf(shape) + 1) % 3]} (${SHAPE_META[order[(order.indexOf(shape) + 1) % 3]].name})`,
          `${syms[(order.indexOf(shape) + 2) % 3]} (${SHAPE_META[order[(order.indexOf(shape) + 2) % 3]].name})`,
          '모두 다릅니다',
          '알 수 없습니다'
        ]);
        return makeItem('1-1_2단원_기본1_Q02', 1, {
          stem: `주어진 물건(${ITEM_KOR[item]})과 같은 모양을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${U.josa(ITEM_KOR[item], '은/는')} ${SHAPE_META[shape].name}이므로 ${ansSym}과 같습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape, item, ansSym }
        });
      }
    },

    // [2] 1-1_2단원_기본1_Q03 (중 -> 4) TPL_IMG_0042 + 0044~0048 (복수정답 -> 짝 객관식)
    {
      sourceId: '1-1_2단원_기본1_Q03', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['cyl', 'box', 'sphere']);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== shape);
        const good2 = rng.sample(POOL_BY_SHAPE[shape], 2);
        const bad3 = [rng.pick(POOL_BY_SHAPE[others[0]]), rng.pick(POOL_BY_SHAPE[others[1]]), rng.pick(POOL_BY_SHAPE[others[0]])];
        const all5 = rng.shuffle([
          { k: good2[0], ok: true }, { k: good2[1], ok: true },
          { k: bad3[0], ok: false }, { k: bad3[1], ok: false }, { k: bad3[2], ok: false }
        ]);
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤'];
        const ansSyms = all5.map((x, i) => x.ok ? syms[i] : null).filter(Boolean);
        const targetSvg = renderShape(shape, rng.int(0, 2));
        const itemSvgs = all5.map((x, i) => render(['TPL_IMG_0044','TPL_IMG_0045','TPL_IMG_0046','TPL_IMG_0047','TPL_IMG_0048'][i], { kind: x.k, size: 84 }));
        const svg = compose([targetSvg, ...itemSvgs], { cols: 6, gap: 8, pad: 8, targetH: 72, box: true, labels: ['보기 모양', ...syms] });
        const correct = `${ansSyms[0]}, ${ansSyms[1]}`;
        const pairs = [];
        for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
          const s = `${syms[i]}, ${syms[j]}`;
          if (s !== correct) pairs.push(s);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_2단원_기본1_Q03', 4, {
          stem: `보기 모양(${SHAPE_META[shape].name})과 같은 모양의 물건을 모두 바르게 짝지은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${SHAPE_META[shape].name}인 물건은 ${ansSyms[0]}(${ITEM_KOR[all5[syms.indexOf(ansSyms[0])].k]})과 ${ansSyms[1]}(${ITEM_KOR[all5[syms.indexOf(ansSyms[1])].k]})입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape, ansSyms }
        });
      }
    },

    // [3] 1-1_2단원_기본1_Q04 (중 -> 4) TPL_IMG_0041 + TPL_IMG_0049
    {
      sourceId: '1-1_2단원_기본1_Q04', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['box', 'cyl', 'sphere']);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== shape);
        const ans = rng.int(1, 4);
        const chosen = rng.sample(POOL_BY_SHAPE[shape], ans);
        const rest = [];
        for (let i = 0; i < 5 - ans; i++) rest.push(rng.pick(POOL_BY_SHAPE[others[i % 2]]));
        const items = rng.shuffle([...chosen, ...rest]);
        const svg = compose([renderShape(shape, rng.int(0, 2)), render('TPL_IMG_0049', { items, cell: 72, iconSize: 56 })],
          { cols: 2, gap: 12, pad: 8, targetH: 78, box: true, labels: ['찾을 모양', '물건들'] });
        const mcq = U.makeOrderedMCQ(['1개', '2개', '3개', '4개', '5개'], ans - 1);
        return makeItem('1-1_2단원_기본1_Q04', 4, {
          stem: `그림에서 찾을 모양(${SHAPE_META[shape].name})은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${SHAPE_META[shape].name}인 물건은 모두 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape, items, ans }
        });
      }
    },

    // [4] 1-1_2단원_기본1_Q05 (하 -> 1) TPL_IMG_0050 (모양이 다른 하나)
    {
      sourceId: '1-1_2단원_기본1_Q05', unit: '2단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const oddIdx = rng.int(0, 4);
        const boxVariants = ['tallBox', 'thinBox', 'flatBox', 'tallBox'];
        const items = [];
        let bi = 0;
        for (let i = 0; i < 5; i++) {
          items.push(i === oddIdx ? 'cylV' : boxVariants[bi++]);
        }
        const svg = render('TPL_IMG_0050', { items });
        const mcq = U.makeOrderedMCQ(['①', '②', '③', '④', '⑤'].map((c, i) => `왼쪽에서 ${U.KOR_ORDINAL[i + 1]} 모양`), oddIdx);
        return makeItem('1-1_2단원_기본1_Q05', 1, {
          stem: `그림에서 모양이 나머지와 다른 하나를 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `나머지 4개는 모두 상자 모양이지만 왼쪽에서 ${U.KOR_ORDINAL[oddIdx + 1]} 모양은 둥근 기둥 모양입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { oddIdx, items }
        });
      }
    },

    // [5] 1-1_2단원_기본1_Q06 (중 -> 4) TPL_IMG_0051 (음료수 캔과 같은 모양 짝)
    {
      sourceId: '1-1_2단원_기본1_Q06', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const refShape = rng.pick(['cyl', 'box', 'sphere']);
        const refName = refShape === 'cyl' ? '음료수 캔' : (refShape === 'box' ? '선물 상자' : '축구공');
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== refShape);
        const good2 = rng.sample(POOL_BY_SHAPE[refShape], 2);
        const bad3 = [rng.pick(POOL_BY_SHAPE[others[0]]), rng.pick(POOL_BY_SHAPE[others[1]]), rng.pick(POOL_BY_SHAPE[others[0]])];
        const all5 = rng.shuffle([
          { k: good2[0], ok: true }, { k: good2[1], ok: true },
          { k: bad3[0], ok: false }, { k: bad3[1], ok: false }, { k: bad3[2], ok: false }
        ]);
        const svg = render('TPL_IMG_0051', { items: all5.map(x => x.k), cell: 72, iconSize: 56 });
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤'];
        const ansSyms = all5.map((x, i) => x.ok ? syms[i] : null).filter(Boolean);
        const correct = `${ansSyms[0]}, ${ansSyms[1]}`;
        const pairs = [];
        for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
          const s = `${syms[i]}, ${syms[j]}`;
          if (s !== correct) pairs.push(s);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_2단원_기본1_Q06', 4, {
          stem: `그림의 물건(왼쪽부터 ㉠, ㉡, ㉢, ㉣, ㉤) 중에서 ${U.josa(refName, '과/와')} 같은 모양의 물건을 모두 바르게 짝지은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${U.josa(refName, '은/는')} ${SHAPE_META[refShape].name}입니다. 같은 모양은 ${ansSyms[0]}과 ${ansSyms[1]}이므로 정답은 ${mcq.answer}입니다.`,
          svg, params: { refShape, ansSyms }
        });
      }
    },

    // [6] 1-1_2단원_기본1_Q07 (중 -> 4) TPL_IMG_0052 + 0041~0043
    {
      sourceId: '1-1_2단원_기본1_Q07', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['box', 'cyl', 'sphere']);
        const groupItems = rng.sample(POOL_BY_SHAPE[shape], 4);
        const groupSvg = render('TPL_IMG_0052', { items: groupItems, cell: 72, iconSize: 56 });
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const syms = ['㉠', '㉡', '㉢'];
        const ansSym = syms[order.indexOf(shape)];
        const svg = compose([groupSvg, ...order.map((s, i) => renderShape(s, i))],
          { cols: 4, gap: 10, pad: 10, targetH: 76, box: true, labels: ['모은 물건', ...syms] });
        const mcq = U.makeMCQ(rng, `${ansSym} (${SHAPE_META[shape].name})`, [
          `${syms[(order.indexOf(shape) + 1) % 3]} (${SHAPE_META[order[(order.indexOf(shape) + 1) % 3]].name})`,
          `${syms[(order.indexOf(shape) + 2) % 3]} (${SHAPE_META[order[(order.indexOf(shape) + 2) % 3]].name})`,
          '모두 다릅니다',
          '알 수 없습니다'
        ]);
        return makeItem('1-1_2단원_기본1_Q07', 4, {
          stem: `모아 놓은 물건들과 같은 모양을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `모아 놓은 물건들은 모두 ${SHAPE_META[shape].name}이므로 ${ansSym}과 같습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape, groupItems, ansSym }
        });
      }
    },

    // [7] 1-1_2단원_기본1_Q08 (중 -> 5) TPL_IMG_0053 + TPL_IMG_0043 (2x4 격자에서 특정 모양 세기)
    {
      sourceId: '1-1_2단원_기본1_Q08', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const target = rng.pick(['sphere', 'box', 'cyl']);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== target);
        const ans = rng.int(1, 4);
        const arr = [...rng.sample(POOL_BY_SHAPE[target], ans)];
        for (let i = ans; i < 8; i++) arr.push(rng.pick(POOL_BY_SHAPE[others[i % 2]]));
        const sh = rng.shuffle(arr);
        const rows = [sh.slice(0, 4), sh.slice(4, 8)];
        const svg = compose([renderShape(target, 0), render('TPL_IMG_0053', { rows, cell: 68, iconSize: 52 })],
          { cols: 2, gap: 12, pad: 8, targetH: 110, box: true, labels: ['찾을 모양', '물건 그림'] });
        const mcq = U.makeOrderedMCQ(['0개', '1개', '2개', '3개', '4개'], ans);
        return makeItem('1-1_2단원_기본1_Q08', 5, {
          stem: `물건 그림에서 찾을 모양(${SHAPE_META[target].name})은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${SHAPE_META[target].name}인 물건을 세어 보면 모두 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { target, ans }
        });
      }
    },

    // [8] 1-1_2단원_기본1_Q09 (중 -> 6) TPL_IMG_0053 + 0041 + 0042 (두 모양 개수 차)
    {
      sourceId: '1-1_2단원_기본1_Q09', unit: '2단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const nCyl = rng.int(4, 5);
        const nBox = rng.int(1, 3);
        const nSph = 8 - nCyl - nBox;
        const arr = [
          ...rng.sample(CYL_ITEMS, nCyl),
          ...rng.sample(BOX_ITEMS, nBox),
          ...rng.sample(SPH_ITEMS, Math.max(0, nSph))
        ];
        const sh = rng.shuffle(arr);
        const rows = [sh.slice(0, 4), sh.slice(4, 8)];
        const diff = nCyl - nBox;
        const svg = compose([render('TPL_IMG_0053', { rows, cell: 68, iconSize: 52 })], { cols: 1, pad: 8, targetH: 120, box: true });
        const mcq = U.makeOrderedMCQ(['0개', '1개', '2개', '3개', '4개'], diff);
        return makeItem('1-1_2단원_기본1_Q09', 6, {
          stem: `그림에서 둥근 기둥 모양은 상자 모양보다 몇 개 더 많은가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `둥근 기둥 모양은 ${nCyl}개, 상자 모양은 ${nBox}개이므로 ${nCyl} - ${nBox} = ${diff}개 더 많습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { nCyl, nBox, diff }
        });
      }
    },

    // [9] 1-1_2단원_기본1_Q10 (상 -> 7) TPL_IMG_0054, 0055, 0056 (잘못 모은 기호)
    {
      sourceId: '1-1_2단원_기본1_Q10', unit: '2단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const entries = rng.shuffle([
          { tpl: 'TPL_IMG_0054', bad: true },
          { tpl: 'TPL_IMG_0055', bad: false },
          { tpl: 'TPL_IMG_0056', bad: false }
        ]);
        const syms = ['㉠', '㉡', '㉢'];
        const badIdx = entries.findIndex(e => e.bad);
        const ans = syms[badIdx];
        const svg = compose(entries.map(e => render(e.tpl, {})), { cols: 3, gap: 10, pad: 8, targetH: 96, box: true, labels: syms });
        return makeItem('1-1_2단원_기본1_Q10', 7, {
          stem: `같은 모양끼리 잘못 모은 것의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `${ans}에는 둥근 기둥 모양과 상자 모양이 섞여 있으므로 같은 모양끼리 잘못 모은 것은 ${ans}입니다.`,
          svg, params: { badIdx, ans }
        });
      }
    },

    // [10] 1-1_2단원_기본1_Q12 (중 -> 5) TPL_IMG_0057 + TPL_IMG_0058 (복수정답 -> 짝 객관식)
    {
      sourceId: '1-1_2단원_기본1_Q12', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['cyl', 'box', 'sphere']);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== shape);
        const good2 = rng.sample(POOL_BY_SHAPE[shape], 2);
        const bad3 = [rng.pick(POOL_BY_SHAPE[others[0]]), rng.pick(POOL_BY_SHAPE[others[1]]), rng.pick(POOL_BY_SHAPE[others[1]])];
        const all5 = rng.shuffle([
          { k: good2[0], ok: true }, { k: good2[1], ok: true },
          { k: bad3[0], ok: false }, { k: bad3[1], ok: false }, { k: bad3[2], ok: false }
        ]);
        const s1 = render('TPL_IMG_0057', { items: [shape], ringColor: '#22d3ee' });
        const s2 = render('TPL_IMG_0058', { items: all5.map(x => x.k), cell: 70, iconSize: 54 });
        const svg = compose([s1, s2], { cols: 2, gap: 12, pad: 8, targetH: 82, box: true, labels: ['보이는 모양', '㉠~㉤ 물건'] });
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤'];
        const ansSyms = all5.map((x, i) => x.ok ? syms[i] : null).filter(Boolean);
        const correct = `${ansSyms[0]}, ${ansSyms[1]}`;
        const pairs = [];
        for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
          const s = `${syms[i]}, ${syms[j]}`;
          if (s !== correct) pairs.push(s);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_2단원_기본1_Q12', 5, {
          stem: `왼쪽 동그라미 안에 보이는 모양(${SHAPE_META[shape].name})에 알맞은 물건을 오른쪽(왼쪽부터 ㉠~㉤)에서 모두 찾아 바르게 짝지은 것을 고르세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `보이는 모양은 ${SHAPE_META[shape].name}이므로 알맞은 물건은 ${ansSyms[0]}과 ${ansSyms[1]}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape, ansSyms }
        });
      }
    },

    // [11] 1-1_2단원_기본1_Q13 (하 -> 2) TPL_IMG_0041~0043 (모든 부분이 둥근 모양)
    {
      sourceId: '1-1_2단원_기본1_Q13', unit: '2단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const props = [
          { desc: '모든 부분이 둥근 모양', shape: 'sphere' },
          { desc: '둥근 부분이 전혀 없고 평평한 부분만 있는 모양', shape: 'box' },
          { desc: '둥근 부분과 평평한 부분이 모두 있는 모양', shape: 'cyl' }
        ];
        const chosen = rng.pick(props);
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const syms = ['㉠', '㉡', '㉢'];
        const ansSym = syms[order.indexOf(chosen.shape)];
        const svg = compose(order.map((s, i) => renderShape(s, i)), { cols: 3, gap: 12, pad: 8, targetH: 82, box: true, labels: syms });
        return makeItem('1-1_2단원_기본1_Q13', 2, {
          stem: `그림에서 ${chosen.desc}의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ansSym, answerType: 'short',
          solution: `${chosen.desc}은 ${SHAPE_META[chosen.shape].name}이므로 기호는 ${ansSym}입니다.`,
          svg, params: { chosen, order, ansSym }
        });
      }
    },

    // [12] 1-1_2단원_기본1_Q14 (중 -> 4) TPL_IMG_0059 (굴렸을 때 성질)
    {
      sourceId: '1-1_2단원_기본1_Q14', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const cases = [
          { desc: '굴렸을 때 모든 방향으로 잘 굴러갑니다.', shape: 'sphere' },
          { desc: '굴렸을 때 한 방향으로만 잘 굴러갑니다.', shape: 'cyl' },
          { desc: '굴러가지 않고 높이 쌓기 쉽습니다.', shape: 'box' }
        ];
        const c = rng.pick(cases);
        const picks = rng.shuffle([
          { s: 'sphere', k: rng.pick(SPH_ITEMS) },
          { s: 'box', k: rng.pick(BOX_ITEMS) },
          { s: 'cyl', k: rng.pick(CYL_ITEMS) }
        ]);
        const syms = ['㉠', '㉡', '㉢'];
        const ansSym = syms[picks.findIndex(p => p.s === c.shape)];
        const svg = render('TPL_IMG_0059', { items: picks.map(p => p.k), cell: 82, iconSize: 62 });
        return makeItem('1-1_2단원_기본1_Q14', 4, {
          stem: `다음 설명에 알맞은 물건을 그림(왼쪽부터 ㉠, ㉡, ㉢)에서 찾아 기호를 쓰세요.\n[ ${c.desc} ]`,
          answer: ansSym, answerType: 'short',
          solution: `설명에 알맞은 모양은 ${SHAPE_META[c.shape].name}이므로 정답은 ${ansSym}입니다.`,
          svg, params: { c, picks, ansSym }
        });
      }
    },

    // [13] 1-1_2단원_기본1_Q15 (상 -> 7) TPL_IMG_0041 + 0042 (두 모양의 다른 점 객관식 전환)
    {
      sourceId: '1-1_2단원_기본1_Q15', unit: '2단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const s1 = renderShape('box', rng.int(0, 2));
        const s2 = renderShape('cyl', rng.int(0, 2));
        const svg = compose([s1, s2], { cols: 2, gap: 18, pad: 10, targetH: 80, box: true, labels: ['(가) 상자 모양', '(나) 둥근 기둥 모양'], labelFontSize: 8 });
        const correct = rng.pick([
          '(가)는 굴러가지 않지만 (나)는 눕히면 굴러갑니다.',
          '(가)에는 뾰족한 부분이 있지만 (나)에는 뾰족한 부분이 없습니다.'
        ]);
        const mcq = U.makeMCQ(rng, correct, [
          '(가)와 (나)는 모두 평평한 부분이 없습니다.',
          '(가)는 모든 방향으로 굴러가고 (나)는 굴러가지 않습니다.',
          '(가)와 (나)는 모두 둥근 부분이 없습니다.',
          '(나)는 위로 쌓을 수 없습니다.'
        ]);
        return makeItem('1-1_2단원_기본1_Q15', 7, {
          stem: `(가) 모양과 (나) 모양의 다른 점을 바르게 설명한 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `상자 모양(가)은 뾰족한 부분이 있고 굴러가지 않지만, 둥근 기둥 모양(나)은 둥근 부분이 있어 눕히면 굴러갑니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { correct }
        });
      }
    },

    // [14] 1-1_2단원_기본1_Q16 (중 -> 4) TPL_IMG_0041~0043 (물건 올려놓을 수 없는 모양)
    {
      sourceId: '1-1_2단원_기본1_Q16', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const syms = ['㉠', '㉡', '㉢'];
        const ansSym = syms[order.indexOf('sphere')];
        const svg = compose(order.map((s, i) => renderShape(s, i)), { cols: 3, gap: 12, pad: 8, targetH: 80, box: true, labels: syms });
        return makeItem('1-1_2단원_기본1_Q16', 4, {
          stem: `평평한 부분이 없어 위에 물건을 올려놓을 수 없는 모양의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ansSym, answerType: 'short',
          solution: `공 모양은 평평한 부분이 없어 물건을 올려놓을 수 없습니다. 따라서 정답은 ${ansSym}입니다.`,
          svg, params: { order, ansSym }
        });
      }
    },

    // [15] 1-1_2단원_기본1_Q17 (중 -> 5) TPL_IMG_0060 + TPL_IMG_0041 (모양 만들기: 상자/공 개수)
    {
      sourceId: '1-1_2단원_기본1_Q17', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const ballOnRight = rng.int(0, 1) === 1;
        const askShape = rng.pick(['box', 'sphere']);
        const ans = 1; // TPL_IMG_0060 has 1 box, 1 sphere, 6 cyls
        const svg = compose([render('TPL_IMG_0060', { ballOnRight }), renderShape(askShape, 0)],
          { cols: 2, gap: 12, pad: 8, targetH: 108, box: true, labels: ['만든 모양', '찾을 모양'] });
        const mcq = U.makeOrderedMCQ(['0개', '1개', '2개', '3개', '4개'], ans);
        return makeItem('1-1_2단원_기본1_Q17', 5, {
          stem: `왼쪽 모양을 만드는 데 이용한 ${SHAPE_META[askShape].name}은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `그림에서 ${SHAPE_META[askShape].name}은 ${ans}개 사용되었습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { ballOnRight, askShape, ans }
        });
      }
    },

    // [16] 1-1_2단원_기본1_Q18 (중 -> 5) TPL_IMG_0060 + TPL_IMG_0042 (둥근 기둥 개수 = 6)
    {
      sourceId: '1-1_2단원_기본1_Q18', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const ballOnRight = rng.int(0, 1) === 1;
        const colors = rng.pick([
          { body: '#f43f5e', top: '#fda4af' },
          { body: '#f59e0b', top: '#fde68a' },
          { body: '#8b5cf6', top: '#ddd6fe' }
        ]);
        const svg = compose([render('TPL_IMG_0060', { ballOnRight, legColor: colors }), renderShape('cyl', 0)],
          { cols: 2, gap: 12, pad: 8, targetH: 108, box: true, labels: ['만든 모양', '둥근 기둥 모양'] });
        const mcq = U.makeOrderedMCQ(['3개', '4개', '5개', '6개', '7개'], 3);
        return makeItem('1-1_2단원_기본1_Q18', 5, {
          stem: `왼쪽 모양을 만드는 데 이용한 둥근 기둥 모양은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `다리 4개와 위쪽 기둥 2개를 합하면 둥근 기둥 모양은 모두 6개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { ballOnRight, ans: 6 }
        });
      }
    },

    // [17] 1-1_2단원_기본1_Q19 (중 -> 5) TPL_IMG_0061 + 0041~0043 (찾을 수 없는 모양 = 공 모양)
    {
      sourceId: '1-1_2단원_기본1_Q19', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const smallCount = rng.int(1, 2);
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const syms = ['㉠', '㉡', '㉢'];
        const ansSym = syms[order.indexOf('sphere')];
        const svg = compose([render('TPL_IMG_0061', { smallCount }), ...order.map((s, i) => renderShape(s, i))],
          { cols: 4, gap: 10, pad: 8, targetH: 88, box: true, labels: ['만든 모양', ...syms] });
        return makeItem('1-1_2단원_기본1_Q19', 5, {
          stem: `왼쪽 만든 모양에서 찾을 수 없는 모양의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ansSym, answerType: 'short',
          solution: `상자 모양(${smallCount === 2 ? 4 : 3}개)과 둥근 기둥 모양(3개)은 있지만 공 모양은 없습니다. 따라서 정답은 ${ansSym}입니다.`,
          svg, params: { smallCount, order, ansSym }
        });
      }
    },

    // [18] 1-1_2단원_기본1_Q20 (상 -> 8) TPL_IMG_0062 (가장 많이 이용한 모양)
    {
      sourceId: '1-1_2단원_기본1_Q20', unit: '2단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pillars = rng.int(3, 5); // total cyls = 1 + pillars (4~6)
        const balls = rng.int(1, 2);   // spheres = 1~2, box = 1
        const totalCyl = 1 + pillars;
        const svg = render('TPL_IMG_0062', { pillars, balls });
        const mcq = U.makeMCQ(rng, '둥근 기둥 모양', ['상자 모양', '공 모양', '세모 모양', '모두 같습니다']);
        return makeItem('1-1_2단원_기본1_Q20', 8, {
          stem: `그림의 모양을 만드는 데 상자 모양, 둥근 기둥 모양, 공 모양 중에서 가장 많이 이용한 모양은 무엇인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `상자 모양 1개, 공 모양 ${balls}개, 둥근 기둥 모양 ${totalCyl}개이므로 가장 많이 이용한 모양은 둥근 기둥 모양입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { pillars, balls, totalCyl }
        });
      }
    },

    // [19] 1-1_2단원_기본2_Q01 (하 -> 1) TPL_IMG_0063 + TPL_IMG_0064
    {
      sourceId: '1-1_2단원_기본2_Q01', unit: '2단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['sphere', 'cyl', 'box']);
        const item = rng.pick(POOL_BY_SHAPE[shape]);
        const targetKey = shape === 'box' ? 'cube' : shape;
        const order = rng.shuffle(['cyl', 'sphere', 'cube', 'tri', 'sq']);
        const ansIdx = order.indexOf(targetKey);
        const s1 = render('TPL_IMG_0063', { kind: item, size: 92, c1: '#fde047', c2: '#f472b6', c3: '#ffffff' });
        const s2 = render('TPL_IMG_0064', { order });
        const svg = compose([s1, s2], { cols: 2, gap: 12, pad: 8, targetH: 78, box: true, labels: ['물건', '①~⑤ 모양'] });
        const mcq = U.makeOrderedMCQ(['왼쪽 첫째', '왼쪽 둘째', '왼쪽 셋째', '왼쪽 넷째', '왼쪽 다섯째'], ansIdx);
        return makeItem('1-1_2단원_기본2_Q01', 1, {
          stem: `왼쪽 물건(${ITEM_KOR[item]})과 같은 모양을 오른쪽에서 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${U.josa(ITEM_KOR[item], '은/는')} ${SHAPE_META[shape].name}이므로 오른쪽에서 ${U.KOR_ORDINAL[ansIdx + 1]} 모양(${mcq.answer})과 같습니다.`,
          svg, params: { shape, item, ansIdx }
        });
      }
    },

    // [20] 1-1_2단원_기본2_Q03 (하 -> 2) TPL_IMG_0086 + TPL_IMG_0041 (상자 모양 짝 찾기)
    {
      sourceId: '1-1_2단원_기본2_Q03', unit: '2단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const good2 = rng.sample(BOX_ITEMS, 2);
        const bad4 = [...rng.sample(CYL_ITEMS, 2), ...rng.sample(SPH_ITEMS, 2)];
        const sh = rng.shuffle([...good2.map(k => ({ k, ok: true })), ...bad4.map(k => ({ k, ok: false }))]);
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
        const items = sh.map((x, i) => ({ label: syms[i], kind: x.k }));
        const ansSyms = sh.map((x, i) => x.ok ? syms[i] : null).filter(Boolean);
        const svg = compose([renderShape('box', 0), render('TPL_IMG_0086', { items })],
          { cols: 2, gap: 10, pad: 8, targetH: 104, box: true, labels: ['상자 모양', '물건들'] });
        const correct = `${ansSyms[0]}, ${ansSyms[1]}`;
        const pairs = [];
        for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
          const s = `${syms[i]}, ${syms[j]}`;
          if (s !== correct) pairs.push(s);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_2단원_기본2_Q03', 2, {
          stem: `그림에서 상자 모양을 모두 찾아 바르게 짝지은 것을 고르세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `상자 모양은 ${ansSyms[0]}과 ${ansSyms[1]}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { ansSyms }
        });
      }
    },

    // [21] 1-1_2단원_기본2_Q04 (하 -> 3) TPL_IMG_0086 + TPL_IMG_0042 (둥근 기둥 모양 2개 짝)
    {
      sourceId: '1-1_2단원_기본2_Q04', unit: '2단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const good2 = rng.sample(CYL_ITEMS, 2);
        const bad4 = [...rng.sample(BOX_ITEMS, 2), ...rng.sample(SPH_ITEMS, 2)];
        const sh = rng.shuffle([...good2.map(k => ({ k, ok: true })), ...bad4.map(k => ({ k, ok: false }))]);
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
        const items = sh.map((x, i) => ({ label: syms[i], kind: x.k }));
        const ansSyms = sh.map((x, i) => x.ok ? syms[i] : null).filter(Boolean);
        const svg = compose([renderShape('cyl', 0), render('TPL_IMG_0086', { items })],
          { cols: 2, gap: 10, pad: 8, targetH: 104, box: true, labels: ['둥근 기둥 모양', '물건들'] });
        const correct = `${ansSyms[0]}, ${ansSyms[1]}`;
        const pairs = [];
        for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
          const s = `${syms[i]}, ${syms[j]}`;
          if (s !== correct) pairs.push(s);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_2단원_기본2_Q04', 3, {
          stem: `그림에서 둥근 기둥 모양을 모두 찾아 바르게 짝지은 것을 고르세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `둥근 기둥 모양은 ${ansSyms[0]}과 ${ansSyms[1]}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { ansSyms }
        });
      }
    },

    // [22] 1-1_2단원_기본2_Q05 (하 -> 2) TPL_IMG_0086 + TPL_IMG_0043 (공 모양 1개 기호)
    {
      sourceId: '1-1_2단원_기본2_Q05', unit: '2단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const good1 = rng.pick(SPH_ITEMS);
        const bad5 = [...rng.sample(BOX_ITEMS, 3), ...rng.sample(CYL_ITEMS, 2)];
        const sh = rng.shuffle([{ k: good1, ok: true }, ...bad5.map(k => ({ k, ok: false }))]);
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
        const items = sh.map((x, i) => ({ label: syms[i], kind: x.k }));
        const ans = syms[sh.findIndex(x => x.ok)];
        const svg = compose([renderShape('sphere', 0), render('TPL_IMG_0086', { items })],
          { cols: 2, gap: 10, pad: 8, targetH: 104, box: true, labels: ['공 모양', '물건들'] });
        return makeItem('1-1_2단원_기본2_Q05', 2, {
          stem: `그림에서 공 모양을 찾아 기호를 쓰세요. (㉠~㉥ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `공 모양인 물건은 ${ans}(${ITEM_KOR[good1]})입니다.`,
          svg, params: { good1, ans }
        });
      }
    },

    // [23] 1-1_2단원_기본2_Q06 (중 -> 4) TPL_IMG_0041 + TPL_IMG_0065 (상자 모양이 아닌 것)
    {
      sourceId: '1-1_2단원_기본2_Q06', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['box', 'cyl']);
        const other = shape === 'box' ? 'cyl' : 'sphere';
        const good4 = rng.sample(POOL_BY_SHAPE[shape], 4);
        const bad1 = rng.pick(POOL_BY_SHAPE[other]);
        const sh = rng.shuffle([...good4.map(k => ({ k, odd: false })), { k: bad1, odd: true }]);
        const oddIdx = sh.findIndex(x => x.odd);
        const svg = compose([renderShape(shape, 0), render('TPL_IMG_0065', { items: sh.map(x => x.k), cell: 70, iconSize: 54 })],
          { cols: 2, gap: 10, pad: 8, targetH: 78, box: true, labels: ['기준 모양', '①~⑤ 물건'] });
        const mcq = U.makeOrderedMCQ(sh.map(x => ITEM_KOR[x.k]), oddIdx);
        return makeItem('1-1_2단원_기본2_Q06', 4, {
          stem: `그림에서 기준 모양(${SHAPE_META[shape].name})이 아닌 물건을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${U.josa(ITEM_KOR[bad1], '은/는')} ${SHAPE_META[other].name}이므로 ${SHAPE_META[shape].name}이 아닙니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape, bad1, oddIdx }
        });
      }
    },

    // [24] 1-1_2단원_기본2_Q07 (중 -> 4) TPL_IMG_0066 + TPL_IMG_0067 (나머지와 모양이 다른 하나)
    {
      sourceId: '1-1_2단원_기본2_Q07', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const main = rng.pick(['cyl', 'box', 'sphere']);
        const odd = rng.pick(['box', 'cyl', 'sphere'].filter(s => s !== main));
        const good4 = rng.sample(POOL_BY_SHAPE[main], 4);
        const bad1 = rng.pick(POOL_BY_SHAPE[odd]);
        const sh = rng.shuffle([...good4.map(k => ({ k, odd: false })), { k: bad1, odd: true }]);
        const oddIdx = sh.findIndex(x => x.odd);
        const svg = render('TPL_IMG_0067', { items: sh.map(x => x.k), cell: 68, iconSize: 54 });
        const mcq = U.makeOrderedMCQ(sh.map(x => ITEM_KOR[x.k]), oddIdx);
        return makeItem('1-1_2단원_기본2_Q07', 4, {
          stem: `그림의 물건 중 모양이 나머지와 다른 하나를 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `나머지 4개는 모두 ${SHAPE_META[main].name}이지만 ${U.josa(ITEM_KOR[bad1], '은/는')} ${SHAPE_META[odd].name}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { main, odd, bad1, oddIdx }
        });
      }
    },

    // [25] 1-1_2단원_기본2_Q08 (중 -> 4) TPL_IMG_0048 + 0068 + 0069
    {
      sourceId: '1-1_2단원_기본2_Q08', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['sphere', 'box', 'cyl']);
        const ref2 = rng.sample(POOL_BY_SHAPE[shape], 2);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== shape);
        const opts = rng.shuffle([
          { k: rng.pick(POOL_BY_SHAPE[shape].filter(x => !ref2.includes(x))), ok: true },
          { k: rng.pick(POOL_BY_SHAPE[others[0]]), ok: false },
          { k: rng.pick(POOL_BY_SHAPE[others[1]]), ok: false }
        ]);
        const syms = ['㉠', '㉡', '㉢'];
        const ans = syms[opts.findIndex(o => o.ok)];
        const sRef = compose([render('TPL_IMG_0048', { kind: ref2[0], size: 78 }), render('TPL_IMG_0068', { kind: ref2[1], size: 78 })], { cols: 2, gap: 6, pad: 4, targetH: 72 });
        const sOpt = render('TPL_IMG_0069', { items: opts.map(o => o.k), cell: 80, iconSize: 58 });
        const svg = compose([sRef, sOpt], { cols: 2, gap: 14, pad: 8, targetH: 78, box: true, labels: ['왼쪽 물건', '㉠, ㉡, ㉢'] });
        return makeItem('1-1_2단원_기본2_Q08', 4, {
          stem: `왼쪽 두 물건과 같은 모양을 오른쪽(왼쪽부터 ㉠, ㉡, ㉢)에서 찾아 기호를 쓰세요.`,
          answer: ans, answerType: 'short',
          solution: `왼쪽 두 물건은 모두 ${SHAPE_META[shape].name}이므로 같은 모양은 ${ans}입니다.`,
          svg, params: { shape, ans }
        });
      }
    },

    // [26] 1-1_2단원_기본2_Q09 (중 -> 5) TPL_IMG_0070 (세 물건 모양 순서대로 짝짓기)
    {
      sourceId: '1-1_2단원_기본2_Q09', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const sh = rng.shuffle([
          { sym: '□', shape: 'box', k: rng.pick(BOX_ITEMS) },
          { sym: '△', shape: 'cyl', k: rng.pick(CYL_ITEMS) },
          { sym: '○', shape: 'sphere', k: rng.pick(SPH_ITEMS) }
        ]);
        const svg = render('TPL_IMG_0070', { items: sh.map(x => x.k), cell: 80, iconSize: 60 });
        const correct = sh.map(x => x.sym).join(', ');
        const perms = ['□, △, ○', '□, ○, △', '△, □, ○', '△, ○, □', '○, □, △', '○, △, □'].filter(p => p !== correct);
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(perms));
        return makeItem('1-1_2단원_기본2_Q09', 5, {
          stem: `상자 모양은 □, 둥근 기둥 모양은 △, 공 모양은 ○로 나타낼 때, 그림의 물건을 왼쪽부터 차례로 바르게 나타낸 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `왼쪽부터 ${sh.map(x => `${ITEM_KOR[x.k]}(${x.sym})`).join(', ')}이므로 차례로 쓰면 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { sh, correct }
        });
      }
    },

    // [27] 1-1_2단원_기본2_Q10 (상 -> 7) TPL_IMG_0071 (같은 모양끼리 모은 사람 단답)
    {
      sourceId: '1-1_2단원_기본2_Q10', unit: '2단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const goodItems = rng.sample(CYL_ITEMS, 2);
        const badItems = [rng.pick(BOX_ITEMS), rng.pick(SPH_ITEMS)];
        const firstIsGood = rng.int(0, 1) === 0;
        const left = firstIsGood ? goodItems : badItems;
        const right = firstIsGood ? badItems : goodItems;
        const ans = firstIsGood ? n1 : n2;
        const s1 = render('TPL_IMG_0071', { items: left, cell: 72, iconSize: 54 });
        const s2 = render('TPL_IMG_0071', { items: right, cell: 72, iconSize: 54 });
        const svg = compose([s1, s2], { cols: 2, gap: 14, pad: 8, targetH: 80, box: true, labels: [n1, n2] });
        return makeItem('1-1_2단원_기본2_Q10', 7, {
          stem: `그림에서 같은 모양끼리 바르게 모은 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `${U.josa(ans, '은/는')} 모두 둥근 기둥 모양으로 모았고, 다른 친구는 서로 다른 모양이 섞여 있습니다. 따라서 정답은 ${ans}입니다.`,
          svg, params: { n1, n2, ans }
        });
      }
    },

    // [28] 1-1_2단원_기본2_Q11 (중 -> 5) TPL_IMG_0057 + TPL_IMG_0072 (복수정답 -> 짝 객관식)
    {
      sourceId: '1-1_2단원_기본2_Q11', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['box', 'sphere', 'cyl']);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== shape);
        const good2 = rng.sample(POOL_BY_SHAPE[shape], 2);
        const bad3 = [rng.pick(POOL_BY_SHAPE[others[0]]), rng.pick(POOL_BY_SHAPE[others[1]]), rng.pick(POOL_BY_SHAPE[others[0]])];
        const all5 = rng.shuffle([
          { k: good2[0], ok: true }, { k: good2[1], ok: true },
          { k: bad3[0], ok: false }, { k: bad3[1], ok: false }, { k: bad3[2], ok: false }
        ]);
        const s1 = render('TPL_IMG_0057', { items: [shape], ringColor: '#22d3ee' });
        const s2 = render('TPL_IMG_0072', { items: all5.map(x => x.k), cell: 70, iconSize: 54 });
        const svg = compose([s1, s2], { cols: 2, gap: 12, pad: 8, targetH: 82, box: true, labels: ['보이는 모양', '㉠~㉤ 물건'] });
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤'];
        const ansSyms = all5.map((x, i) => x.ok ? syms[i] : null).filter(Boolean);
        const correct = `${ansSyms[0]}, ${ansSyms[1]}`;
        const pairs = [];
        for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
          const s = `${syms[i]}, ${syms[j]}`;
          if (s !== correct) pairs.push(s);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_2단원_기본2_Q11', 5, {
          stem: `보이는 모양(${SHAPE_META[shape].name})과 같은 모양의 물건을 오른쪽(왼쪽부터 ㉠~㉤)에서 모두 찾아 바르게 짝지은 것을 고르세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${SHAPE_META[shape].name}과 같은 물건은 ${ansSyms[0]}과 ${ansSyms[1]}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape, ansSyms }
        });
      }
    },

    // [29] 1-1_2단원_기본2_Q12 (중 -> 5) TPL_IMG_0041~0043 (두 조건 만족 모양 기호)
    {
      sourceId: '1-1_2단원_기본2_Q12', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const cases = [
          { c1: '평평한 부분이 없습니다.', c2: '모든 방향으로 잘 굴러갑니다.', shape: 'sphere' },
          { c1: '둥근 부분이 없습니다.', c2: '뾰족한 부분이 있고 쉽게 쌓을 수 있습니다.', shape: 'box' },
          { c1: '평평한 부분과 둥근 부분이 모두 있습니다.', c2: '눕히면 한 방향으로만 잘 굴러갑니다.', shape: 'cyl' }
        ];
        const chosen = rng.pick(cases);
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const syms = ['㉠', '㉡', '㉢'];
        const ans = syms[order.indexOf(chosen.shape)];
        const svg = compose(order.map((s, i) => renderShape(s, i)), { cols: 3, gap: 12, pad: 8, targetH: 80, box: true, labels: syms });
        return makeItem('1-1_2단원_기본2_Q12', 5, {
          stem: `다음 두 설명에 모두 알맞은 모양의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)\n· ${chosen.c1}\n· ${chosen.c2}`,
          answer: ans, answerType: 'short',
          solution: `설명에 알맞은 모양은 ${SHAPE_META[chosen.shape].name}이므로 정답은 ${ans}입니다.`,
          svg, params: { chosen, ans }
        });
      }
    },

    // [30] 1-1_2단원_기본2_Q13 (중 -> 5) TPL_IMG_0073 (한 방향으로만 굴러가는 물건 짝)
    {
      sourceId: '1-1_2단원_기본2_Q13', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const good2 = rng.sample(CYL_ITEMS, 2);
        const bad3 = [rng.pick(BOX_ITEMS), rng.pick(SPH_ITEMS), rng.pick(BOX_ITEMS)];
        const all5 = rng.shuffle([
          { k: good2[0], ok: true }, { k: good2[1], ok: true },
          { k: bad3[0], ok: false }, { k: bad3[1], ok: false }, { k: bad3[2], ok: false }
        ]);
        const svg = render('TPL_IMG_0073', { items: all5.map(x => x.k), cell: 70, iconSize: 54 });
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤'];
        const ansSyms = all5.map((x, i) => x.ok ? syms[i] : null).filter(Boolean);
        const correct = `${ansSyms[0]}, ${ansSyms[1]}`;
        const pairs = [];
        for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
          const s = `${syms[i]}, ${syms[j]}`;
          if (s !== correct) pairs.push(s);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_2단원_기본2_Q13', 5, {
          stem: `그림(왼쪽부터 ㉠~㉤)에서 굴렸을 때 한 방향으로만 잘 굴러가는 모양을 모두 찾아 바르게 짝지은 것을 고르세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `한 방향으로만 잘 굴러가는 모양은 둥근 기둥 모양이므로 ${ansSyms[0]}과 ${ansSyms[1]}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { ansSyms }
        });
      }
    },

    // [31] 1-1_2단원_기본2_Q14 (중 -> 4) TPL_IMG_0041 (모양에 대한 잘못된 설명)
    {
      sourceId: '1-1_2단원_기본2_Q14', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['box', 'sphere']);
        const svg = renderShape(shape, rng.int(0, 2));
        let wrong, rights;
        if (shape === 'box') {
          wrong = '둥근 부분이 있습니다.';
          rights = ['뾰족한 부분이 있습니다.', '쉽게 쌓을 수 있습니다.', '굴러가지 않습니다.', '평평한 부분이 있습니다.'];
        } else {
          wrong = '평평한 부분이 있습니다.';
          rights = ['모든 부분이 둥급니다.', '여러 방향으로 잘 굴러갑니다.', '뾰족한 부분이 없습니다.', '위로 높이 쌓기 어렵습니다.'];
        }
        const mcq = U.makeMCQ(rng, wrong, rights);
        return makeItem('1-1_2단원_기본2_Q14', 4, {
          stem: `그림의 모양(${SHAPE_META[shape].name})에 대한 설명으로 잘못된 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${SHAPE_META[shape].name}에 대해 '${wrong}'은(는) 잘못된 설명입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape, wrong }
        });
      }
    },

    // [32] 1-1_2단원_기본2_Q15 (중 -> 4) TPL_IMG_0041~0043 (자동차 바퀴로 알맞지 않은 모양)
    {
      sourceId: '1-1_2단원_기본2_Q15', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const syms = ['㉠', '㉡', '㉢'];
        const ans = syms[order.indexOf('box')];
        const svg = compose(order.map((s, i) => renderShape(s, i)), { cols: 3, gap: 12, pad: 8, targetH: 80, box: true, labels: syms });
        return makeItem('1-1_2단원_기본2_Q15', 4, {
          stem: `굴러가지 않아 자동차 바퀴로 사용하기에 알맞지 않은 모양의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `상자 모양은 굴러가지 않으므로 자동차 바퀴로 알맞지 않습니다. 따라서 정답은 ${ans}입니다.`,
          svg, params: { order, ans }
        });
      }
    },

    // [33] 1-1_2단원_기본2_Q17 (중 -> 6) TPL_IMG_0074 (상자 모양 개수: hasTopBeam true=7, false=6)
    {
      sourceId: '1-1_2단원_기본2_Q17', unit: '2단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const hasTopBeam = rng.int(0, 1) === 1;
        const ans = hasTopBeam ? 7 : 6;
        const svg = compose([render('TPL_IMG_0074', { hasTopBeam }), renderShape('box', 1)],
          { cols: 2, gap: 12, pad: 8, targetH: 108, box: true, labels: ['만든 모양', '상자 모양'] });
        const mcq = U.makeOrderedMCQ(['3개', '4개', '5개', '6개', '7개'], ans - 3);
        return makeItem('1-1_2단원_기본2_Q17', 6, {
          stem: `왼쪽 모양을 만드는 데 이용한 상자 모양은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `기둥 3개, 가운데 받침 1개, 위쪽 양옆 2개${hasTopBeam ? ', 맨 위 가로 막대 1개' : ''}를 모두 세면 상자 모양은 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { hasTopBeam, ans }
        });
      }
    },

    // [34] 1-1_2단원_기본2_Q18 (중 -> 6) TPL_IMG_0075 (둥근 기둥 이용하지 않은 쪽)
    {
      sourceId: '1-1_2단원_기본2_Q18', unit: '2단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const c = rng.pick([
          { front: '#86efac', top: '#bbf7d0', side: '#4ade80' },
          { front: '#93c5fd', top: '#bfdbfe', side: '#60a5fa' },
          { front: '#fde047', top: '#fef08a', side: '#eab308' }
        ]);
        const svg = compose([render('TPL_IMG_0075', { boxColor: c }), renderShape('cyl', 1)],
          { cols: 2, gap: 12, pad: 8, targetH: 100, box: true, labels: ['왼쪽(㉠) / 오른쪽(㉡)', '둥근 기둥 모양'] });
        return makeItem('1-1_2단원_기본2_Q18', 6, {
          stem: `왼쪽 그림에서 ㉠(왼쪽 모양)과 ㉡(오른쪽 모양) 중 둥근 기둥 모양을 이용하지 않은 쪽의 기호를 쓰세요. (㉠ 또는 ㉡)`,
          answer: '㉡', answerType: 'short',
          solution: `㉠에는 바퀴로 둥근 기둥 모양 2개를 사용했지만, ㉡에는 상자 모양과 공 모양만 사용했습니다. 따라서 정답은 ㉡입니다.`,
          svg, params: { color: c.front, ans: '㉡' }
        });
      }
    },

    // [35] 1-1_2단원_기본2_Q19 (상 -> 8) TPL_IMG_0075 (공 모양 더 많이/적게 사용한 쪽)
    {
      sourceId: '1-1_2단원_기본2_Q19', unit: '2단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const askMore = rng.int(0, 1) === 1;
        const ans = askMore ? '㉡' : '㉠';
        const word = askMore ? '많이' : '적게';
        const svg = compose([render('TPL_IMG_0075', {}), renderShape('sphere', 0)],
          { cols: 2, gap: 12, pad: 8, targetH: 100, box: true, labels: ['왼쪽(㉠) / 오른쪽(㉡)', '공 모양'] });
        return makeItem('1-1_2단원_기본2_Q19', 8, {
          stem: `왼쪽 그림의 ㉠(왼쪽 모양)과 ㉡(오른쪽 모양) 중에서 공 모양을 더 ${word} 사용한 쪽의 기호를 쓰세요. (㉠ 또는 ㉡)`,
          answer: ans, answerType: 'short',
          solution: `공 모양은 ㉠에 1개, ㉡에 3개 사용되었으므로 더 ${word} 사용한 쪽은 ${ans}입니다.`,
          svg, params: { askMore, ans }
        });
      }
    },

    // [36] 1-1_2단원_기본2_Q20 (상 -> 8) TPL_IMG_0076 (특정 모양 개수)
    {
      sourceId: '1-1_2단원_기본2_Q20', unit: '2단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const q = rng.pick([
          { shape: 'box', ans: 1 },
          { shape: 'cyl', ans: 2 },
          { shape: 'sphere', ans: 2 }
        ]);
        const svg = compose([render('TPL_IMG_0076', {}), renderShape(q.shape, 0)],
          { cols: 2, gap: 12, pad: 8, targetH: 108, box: true, labels: ['만들 모양', SHAPE_META[q.shape].name] });
        const mcq = U.makeOrderedMCQ(['0개', '1개', '2개', '3개', '4개'], q.ans);
        return makeItem('1-1_2단원_기본2_Q20', 8, {
          stem: `${U.josa(name, '이/가')} 왼쪽 모양을 만들려면 필요한 ${SHAPE_META[q.shape].name}은 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `그림에는 상자 모양 1개, 둥근 기둥 모양 2개, 공 모양 2개가 들어 있습니다. 따라서 ${SHAPE_META[q.shape].name}은 ${q.ans}개이며 정답은 ${mcq.answer}입니다.`,
          svg, params: { name, q }
        });
      }
    },

    // [37] 1-1_2단원_기본3_Q02 (중 -> 5) TPL_IMG_0077 + TPL_IMG_0043
    {
      sourceId: '1-1_2단원_기본3_Q02', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const target = rng.pick(['sphere', 'cyl', 'box']);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== target);
        const ans = rng.int(1, 4);
        const items = rng.shuffle([
          ...rng.sample(POOL_BY_SHAPE[target], ans),
          ...Array.from({ length: 6 - ans }, (_, i) => rng.pick(POOL_BY_SHAPE[others[i % 2]]))
        ]);
        const svg = compose([renderShape(target, 0), render('TPL_IMG_0077', { items, cell: 64, iconSize: 50 })],
          { cols: 2, gap: 10, pad: 8, targetH: 74, box: true, labels: ['찾을 모양', '물건들'] });
        const mcq = U.makeOrderedMCQ(['0개', '1개', '2개', '3개', '4개'], ans);
        return makeItem('1-1_2단원_기본3_Q02', 5, {
          stem: `그림에서 찾을 모양(${SHAPE_META[target].name})은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${SHAPE_META[target].name}인 물건을 세어 보면 모두 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { target, ans }
        });
      }
    },

    // [38] 1-1_2단원_기본3_Q03 (하 -> 3) TPL_IMG_0078 (나머지와 모양이 다른 하나)
    {
      sourceId: '1-1_2단원_기본3_Q03', unit: '2단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const main = rng.pick(['cyl', 'sphere', 'box']);
        const odd = rng.pick(['box', 'cyl', 'sphere'].filter(s => s !== main));
        const good4 = rng.sample(POOL_BY_SHAPE[main], 4);
        const bad1 = rng.pick(POOL_BY_SHAPE[odd]);
        const sh = rng.shuffle([...good4.map(k => ({ k, odd: false })), { k: bad1, odd: true }]);
        const oddIdx = sh.findIndex(x => x.odd);
        const svg = render('TPL_IMG_0078', { items: sh.map(x => x.k), cell: 70, iconSize: 54 });
        const mcq = U.makeOrderedMCQ(sh.map(x => ITEM_KOR[x.k]), oddIdx);
        return makeItem('1-1_2단원_기본3_Q03', 3, {
          stem: `그림에서 모양이 나머지와 다른 하나를 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${U.josa(ITEM_KOR[bad1], '은/는')} ${SHAPE_META[odd].name}이고 나머지는 모두 ${SHAPE_META[main].name}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { main, odd, bad1, oddIdx }
        });
      }
    },

    // [39] 1-1_2단원_기본3_Q04 (중 -> 5) TPL_IMG_0057 + 0041~0043
    {
      sourceId: '1-1_2단원_기본3_Q04', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['box', 'cyl', 'sphere']);
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const syms = ['㉠', '㉡', '㉢'];
        const ans = syms[order.indexOf(shape)];
        const s1 = render('TPL_IMG_0057', { items: [shape], ringColor: '#22d3ee' });
        const svg = compose([s1, ...order.map((s, i) => renderShape(s, i))],
          { cols: 4, gap: 10, pad: 8, targetH: 80, box: true, labels: ['보이는 모양', ...syms] });
        return makeItem('1-1_2단원_기본3_Q04', 5, {
          stem: `동그라미 안에 일부가 보이는 모양과 같은 모양의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `동그라미 안에 보이는 모양은 ${SHAPE_META[shape].name}이므로 정답은 ${ans}입니다.`,
          svg, params: { shape, ans }
        });
      }
    },

    // [40] 1-1_2단원_기본3_Q05 (중 -> 6) TPL_IMG_0043 (복수정답 -> 알맞은 설명 1개 객관식)
    {
      sourceId: '1-1_2단원_기본3_Q05', unit: '2단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['sphere', 'cyl', 'box']);
        const svg = renderShape(shape, rng.int(0, 2));
        let correct, distractors;
        if (shape === 'sphere') {
          correct = '둥근 부분이 있고 여러 방향으로 잘 굴러갑니다.';
          distractors = ['뾰족한 부분이 있습니다.', '평평한 부분이 있습니다.', '한 방향으로만 굴러갑니다.', '위로 높이 쌓을 수 있습니다.'];
        } else if (shape === 'cyl') {
          correct = '평평한 부분과 둥근 부분이 모두 있습니다.';
          distractors = ['여러 개의 뾰족한 부분이 있습니다.', '모든 방향으로 굴러갑니다.', '평평한 부분이 전혀 없습니다.', '어느 방향으로도 굴러가지 않습니다.'];
        } else {
          correct = '평평한 부분과 뾰족한 부분이 있습니다.';
          distractors = ['둥근 부분이 있습니다.', '여러 방향으로 잘 굴러갑니다.', '한 방향으로만 잘 굴러갑니다.', '위로 쌓을 수 없습니다.'];
        }
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_2단원_기본3_Q05', 6, {
          stem: `그림의 모양(${SHAPE_META[shape].name})에 대한 설명으로 알맞은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${SHAPE_META[shape].name}은 '${correct}'의 성질을 가집니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape }
        });
      }
    },

    // [41] 1-1_2단원_기본3_Q06 (중 -> 5) 순수 텍스트(모양 성질 -> 물건 찾기)
    {
      sourceId: '1-1_2단원_기본3_Q06', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const cases = [
          { desc: '한 방향으로만 잘 굴러가는 것', shape: 'cyl' },
          { desc: '모든 방향으로 잘 굴러가는 것', shape: 'sphere' },
          { desc: '굴러가지 않고 뾰족한 부분이 있는 것', shape: 'box' }
        ];
        const c = rng.pick(cases);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== c.shape);
        const ansItem = rng.pick(POOL_BY_SHAPE[c.shape]);
        const dItems = [...rng.sample(POOL_BY_SHAPE[others[0]], 2), ...rng.sample(POOL_BY_SHAPE[others[1]], 2)];
        const mcq = U.makeMCQ(rng, ITEM_KOR[ansItem], dItems.map(k => ITEM_KOR[k]));
        return makeItem('1-1_2단원_기본3_Q06', 5, {
          stem: `다음 중 ${c.desc}은 어느 것인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${c.desc}은 ${SHAPE_META[c.shape].name}인 ${ITEM_KOR[ansItem]}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { c, ansItem }
        });
      }
    },

    // [42] 1-1_2단원_기본3_Q07 (중 -> 5) TPL_IMG_0079 + 0041~0043 (이용한 모양 찾기 = 상자)
    {
      sourceId: '1-1_2단원_기본3_Q07', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const cellSets = [
          [[0,0],[1,0],[2,0],[1,1],[2,1],[3,1]],
          [[0,0],[1,0],[2,0],[1,1],[2,1],[3,1],[2,2]],
          [[0,0],[1,0],[2,0],[1,1],[2,1],[3,1],[2,2],[3,2]]
        ];
        const cells = rng.pick(cellSets);
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const syms = ['㉠', '㉡', '㉢'];
        const ans = syms[order.indexOf('box')];
        const svg = compose([render('TPL_IMG_0079', { cells }), ...order.map((s, i) => renderShape(s, i))],
          { cols: 4, gap: 10, pad: 8, targetH: 84, box: true, labels: ['만든 모양', ...syms] });
        return makeItem('1-1_2단원_기본3_Q07', 5, {
          stem: `왼쪽 모양을 만드는 데 이용한 모양의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `왼쪽 모양은 상자 모양만 이용하여 만들었습니다. 따라서 정답은 ${ans}입니다.`,
          svg, params: { count: cells.length, ans }
        });
      }
    },

    // [43] 1-1_2단원_기본3_Q08 (중 -> 6) TPL_IMG_0079 (사용한 상자 개수 동적 5~9개)
    {
      sourceId: '1-1_2단원_기본3_Q08', unit: '2단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const base = [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[2,2],[3,2]];
        const count = rng.int(5, 9);
        const cells = base.slice(0, count);
        const svg = render('TPL_IMG_0079', { cells });
        const mcq = U.makeOrderedMCQ(['5개', '6개', '7개', '8개', '9개'], count - 5);
        return makeItem('1-1_2단원_기본3_Q08', 6, {
          stem: `그림의 모양을 만드는 데 사용한 상자 모양은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `쌓인 상자 모양을 하나씩 세어 보면 모두 ${count}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { count }
        });
      }
    },

    // [44] 1-1_2단원_기본3_Q09 (상 -> 7) TPL_IMG_0080 (세 모양 개수 짝 고르기)
    {
      sourceId: '1-1_2단원_기본3_Q09', unit: '2단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const colors = rng.pick([
          { front: '#86efac', top: '#bbf7d0', side: '#4ade80' },
          { front: '#93c5fd', top: '#bfdbfe', side: '#60a5fa' },
          { front: '#fca5a5', top: '#fecaca', side: '#ef4444' }
        ]);
        const svg = render('TPL_IMG_0080', { boxColor: colors }); // box=3, cyl=3, sphere=2
        const correct = '상자 3개, 둥근 기둥 3개, 공 2개';
        const mcq = U.makeMCQ(rng, correct, [
          '상자 3개, 둥근 기둥 2개, 공 2개',
          '상자 2개, 둥근 기둥 3개, 공 2개',
          '상자 3개, 둥근 기둥 3개, 공 3개',
          '상자 4개, 둥근 기둥 2개, 공 2개'
        ]);
        return makeItem('1-1_2단원_기본3_Q09', 7, {
          stem: `그림의 모양을 만드는 데 사용한 상자 모양, 둥근 기둥 모양, 공 모양의 수를 바르게 센 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `상자 모양 3개, 바퀴로 쓰인 둥근 기둥 모양 3개, 위쪽 공 모양 2개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { color: colors.front }
        });
      }
    },

    // [45] 1-1_2단원_기본3_Q10 (상 -> 9) TPL_IMG_0081 (가장 많이 이용한 모양의 개수 = 5)
    {
      sourceId: '1-1_2단원_기본3_Q10', unit: '2단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const askMax = rng.int(0, 1) === 1;
        // TPL_IMG_0081: box=3, cyl=5, sphere=2
        const ans = askMax ? 5 : 2;
        const word = askMax ? '가장 많이' : '가장 적게';
        const svg = render('TPL_IMG_0081', {});
        return makeItem('1-1_2단원_기본3_Q10', 9, {
          stem: `그림의 모양을 만드는 데 ${word} 이용한 모양은 몇 개를 이용했나요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `상자 모양 3개, 둥근 기둥 모양 5개, 공 모양 2개입니다. ${word} 이용한 모양은 ${ans}개입니다.`,
          svg, params: { askMax, ans }
        });
      }
    },

    // [46] 1-1_2단원_기본4_Q02 (하 -> 2) TPL_IMG_0043 + TPL_IMG_0082
    {
      sourceId: '1-1_2단원_기본4_Q02', unit: '2단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const target = rng.pick(['sphere', 'cyl', 'box']);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== target);
        const good1 = rng.pick(POOL_BY_SHAPE[target]);
        const bad4 = [...rng.sample(POOL_BY_SHAPE[others[0]], 2), ...rng.sample(POOL_BY_SHAPE[others[1]], 2)];
        const sh = rng.shuffle([{ k: good1, ok: true }, ...bad4.map(k => ({ k, ok: false }))]);
        const ansIdx = sh.findIndex(x => x.ok);
        const svg = compose([renderShape(target, 0), render('TPL_IMG_0082', { items: sh.map(x => x.k), cell: 70, iconSize: 54 })],
          { cols: 2, gap: 10, pad: 8, targetH: 78, box: true, labels: ['찾을 모양', '①~⑤ 물건'] });
        const mcq = U.makeOrderedMCQ(sh.map(x => ITEM_KOR[x.k]), ansIdx);
        return makeItem('1-1_2단원_기본4_Q02', 2, {
          stem: `그림에서 찾을 모양(${SHAPE_META[target].name})과 같은 물건을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${SHAPE_META[target].name}인 물건은 ${ITEM_KOR[good1]}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { target, good1, ansIdx }
        });
      }
    },

    // [47] 1-1_2단원_기본4_Q03 (중 -> 4) TPL_IMG_0083 + 0041~0043
    {
      sourceId: '1-1_2단원_기본4_Q03', unit: '2단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['cyl', 'box', 'sphere']);
        const group = rng.sample(POOL_BY_SHAPE[shape], 3);
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const syms = ['㉠', '㉡', '㉢'];
        const ans = syms[order.indexOf(shape)];
        const svg = compose([render('TPL_IMG_0083', { items: group, cell: 76, iconSize: 56 }), ...order.map((s, i) => renderShape(s, i))],
          { cols: 4, gap: 10, pad: 8, targetH: 78, box: true, labels: ['모은 물건', ...syms] });
        return makeItem('1-1_2단원_기본4_Q03', 4, {
          stem: `모아 놓은 세 물건과 같은 모양의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `세 물건은 모두 ${SHAPE_META[shape].name}이므로 정답은 ${ans}입니다.`,
          svg, params: { shape, ans }
        });
      }
    },

    // [48] 1-1_2단원_기본4_Q04 (중 -> 6) TPL_IMG_0085 (책장/통조림/볼링공 기호 순서)
    {
      sourceId: '1-1_2단원_기본4_Q04', unit: '2단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const sh = rng.shuffle([
          { sym: '□', k: rng.pick(['bookshelf', 'drawer', 'fridge']) },
          { sym: '△', k: rng.pick(['can_fruit', 'drum', 'toiletpaper']) },
          { sym: '○', k: rng.pick(['bowlingball', 'basketball', 'soccerball']) }
        ]);
        const svg = render('TPL_IMG_0085', { items: sh.map(x => x.k), cell: 82, iconSize: 60 });
        const correct = sh.map(x => x.sym).join(', ');
        const perms = ['□, △, ○', '□, ○, △', '△, □, ○', '△, ○, □', '○, □, △', '○, △, □'].filter(p => p !== correct);
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(perms));
        return makeItem('1-1_2단원_기본4_Q04', 6, {
          stem: `상자 모양은 □, 둥근 기둥 모양은 △, 공 모양은 ○로 나타낼 때, 그림의 물건을 왼쪽부터 차례로 바르게 나타낸 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `왼쪽부터 ${sh.map(x => `${ITEM_KOR[x.k]}(${x.sym})`).join(', ')}이므로 정답은 ${mcq.answer}입니다.`,
          svg, params: { sh, correct }
        });
      }
    },

    // [49] 1-1_2단원_기본4_Q05 (중 -> 5) TPL_IMG_0086 + TPL_IMG_0041 (6개 중 상자 모양 2개 짝)
    {
      sourceId: '1-1_2단원_기본4_Q05', unit: '2단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const good2 = rng.sample(BOX_ITEMS, 2);
        const bad4 = [...rng.sample(CYL_ITEMS, 2), ...rng.sample(SPH_ITEMS, 2)];
        const sh = rng.shuffle([...good2.map(k => ({ k, ok: true })), ...bad4.map(k => ({ k, ok: false }))]);
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
        const items = sh.map((x, i) => ({ label: syms[i], kind: x.k }));
        const ansSyms = sh.map((x, i) => x.ok ? syms[i] : null).filter(Boolean);
        const svg = compose([renderShape('box', 2), render('TPL_IMG_0086', { items })],
          { cols: 2, gap: 10, pad: 8, targetH: 104, box: true, labels: ['상자 모양', '물건들'] });
        const correct = `${ansSyms[0]}, ${ansSyms[1]}`;
        const pairs = [];
        for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
          const s = `${syms[i]}, ${syms[j]}`;
          if (s !== correct) pairs.push(s);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_2단원_기본4_Q05', 5, {
          stem: `그림에서 상자 모양을 모두 찾아 바르게 짝지은 것을 고르세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `상자 모양은 ${ansSyms[0]}과 ${ansSyms[1]}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { ansSyms }
        });
      }
    },

    // [50] 1-1_2단원_기본4_Q06 (중 -> 6) TPL_IMG_0057 + TPL_IMG_0086 (보이는 모양과 같은 2개 짝)
    {
      sourceId: '1-1_2단원_기본4_Q06', unit: '2단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['cyl', 'sphere', 'box']);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== shape);
        const good2 = rng.sample(POOL_BY_SHAPE[shape], 2);
        const bad4 = [...rng.sample(POOL_BY_SHAPE[others[0]], 2), ...rng.sample(POOL_BY_SHAPE[others[1]], 2)];
        const sh = rng.shuffle([...good2.map(k => ({ k, ok: true })), ...bad4.map(k => ({ k, ok: false }))]);
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
        const items = sh.map((x, i) => ({ label: syms[i], kind: x.k }));
        const ansSyms = sh.map((x, i) => x.ok ? syms[i] : null).filter(Boolean);
        const svg = compose([render('TPL_IMG_0057', { items: [shape], ringColor: '#22d3ee' }), render('TPL_IMG_0086', { items })],
          { cols: 2, gap: 10, pad: 8, targetH: 104, box: true, labels: ['보이는 모양', '물건들'] });
        const correct = `${ansSyms[0]}, ${ansSyms[1]}`;
        const pairs = [];
        for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
          const s = `${syms[i]}, ${syms[j]}`;
          if (s !== correct) pairs.push(s);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_2단원_기본4_Q06', 6, {
          stem: `왼쪽 동그라미 안에 보이는 모양(${SHAPE_META[shape].name})과 같은 물건을 모두 찾아 바르게 짝지은 것을 고르세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `보이는 모양은 ${SHAPE_META[shape].name}이므로 같은 물건은 ${ansSyms[0]}과 ${ansSyms[1]}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape, ansSyms }
        });
      }
    },

    // [51] 1-1_2단원_기본4_Q07 (중 -> 6) TPL_IMG_0057 + TPL_IMG_0086 (보이는 모양 개수)
    {
      sourceId: '1-1_2단원_기본4_Q07', unit: '2단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const shape = rng.pick(['sphere', 'cyl', 'box']);
        const others = ['box', 'cyl', 'sphere'].filter(s => s !== shape);
        const ans = rng.int(1, 4);
        const arr = [...rng.sample(POOL_BY_SHAPE[shape], ans)];
        for (let i = ans; i < 6; i++) arr.push(rng.pick(POOL_BY_SHAPE[others[i % 2]]));
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
        const items = rng.shuffle(arr).map((k, i) => ({ label: syms[i], kind: k }));
        const svg = compose([render('TPL_IMG_0057', { items: [shape], ringColor: '#22d3ee' }), render('TPL_IMG_0086', { items })],
          { cols: 2, gap: 10, pad: 8, targetH: 104, box: true, labels: ['보이는 모양', '물건들'] });
        const mcq = U.makeOrderedMCQ(['1개', '2개', '3개', '4개', '5개'], ans - 1);
        return makeItem('1-1_2단원_기본4_Q07', 6, {
          stem: `왼쪽 동그라미 안에 보이는 모양(${SHAPE_META[shape].name})은 오른쪽 물건들 중 모두 몇 개일까요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${SHAPE_META[shape].name}인 물건은 모두 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { shape, ans }
        });
      }
    },

    // [52] 1-1_2단원_기본4_Q08 (중 -> 6) TPL_IMG_0041~0043 (자동차 바퀴로 알맞은 한 방향 모양)
    {
      sourceId: '1-1_2단원_기본4_Q08', unit: '2단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const order = rng.shuffle(['box', 'cyl', 'sphere']);
        const syms = ['㉠', '㉡', '㉢'];
        const ans = syms[order.indexOf('cyl')];
        const svg = compose(order.map((s, i) => renderShape(s, i)), { cols: 3, gap: 12, pad: 8, targetH: 80, box: true, labels: syms });
        return makeItem('1-1_2단원_기본4_Q08', 6, {
          stem: `${U.josa(name, '은/는')} 자동차 모형을 만들면서 한 방향으로만 잘 굴러가는 모양을 바퀴로 사용하려고 합니다. 알맞은 모양의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `한 방향으로만 잘 굴러가는 모양은 둥근 기둥 모양이므로 정답은 ${ans}입니다.`,
          svg, params: { name, order, ans }
        });
      }
    },

    // [53] 1-1_2단원_기본4_Q09 (상 -> 8) TPL_IMG_0087 + TPL_IMG_0041 (상자/공 개수)
    {
      sourceId: '1-1_2단원_기본4_Q09', unit: '2단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const ask = rng.pick([
          { shape: 'box', ans: 7 },
          { shape: 'sphere', ans: 2 }
        ]);
        const svg = compose([render('TPL_IMG_0087', {}), renderShape(ask.shape, 0)],
          { cols: 2, gap: 12, pad: 8, targetH: 108, box: true, labels: ['만든 모양', SHAPE_META[ask.shape].name] });
        const d = U.numDistractors(rng, ask.ans, 0, 9, 4).map(x => `${x}개`);
        const mcq = U.makeMCQ(rng, `${ask.ans}개`, d);
        return makeItem('1-1_2단원_기본4_Q09', 8, {
          stem: `왼쪽 모양을 보고 찾을 수 있는 ${SHAPE_META[ask.shape].name}은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `그림에는 상자 모양 7개와 공 모양 2개가 들어 있습니다. 따라서 ${SHAPE_META[ask.shape].name}은 ${ask.ans}개이며 정답은 ${mcq.answer}입니다.`,
          svg, params: { ask }
        });
      }
    },

    // [54] 1-1_2단원_기본4_Q10 (상 -> 9) TPL_IMG_0088 (기차: 둥근 기둥 - 상자 차이 = 2 * carCount)
    {
      sourceId: '1-1_2단원_기본4_Q10', unit: '2단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const carCount = rng.int(2, 4);
        const nBox = carCount;
        const nCyl = 3 * carCount; // (carCount-1) links + 2*carCount wheels + 1 chimney
        const diff = nCyl - nBox;
        const svg = render('TPL_IMG_0088', { carCount });
        return makeItem('1-1_2단원_기본4_Q10', 9, {
          stem: `그림에서 둥근 기둥 모양은 상자 모양보다 몇 개 더 많은가요? (숫자만 쓰세요)`,
          answer: String(diff), answerType: 'short',
          solution: `상자 모양은 ${nBox}개이고, 둥근 기둥 모양은 바퀴 ${2 * carCount}개, 연결 부분 ${carCount - 1}개, 굴뚝 1개로 모두 ${nCyl}개입니다. 따라서 ${nCyl} - ${nBox} = ${diff}개 더 많습니다.`,
          svg, params: { carCount, nBox, nCyl, diff }
        });
      }
    }
  ];

  root.UNIT2_GENERATORS = GENERATORS;
  if (typeof module === 'object' && module && module.exports) {
    module.exports = GENERATORS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);


;

/* Unit 3 (1-1 3단원: 덧셈과 뺄셈) - 55 Dynamic Problem Generators */
(function (root) {
  'use strict';

  const U = root.GEN_UTILS || (typeof require === 'function' ? require('./gen_utils.js') : null);
  const PT_RT = root.PT_RUNTIME || (typeof require === 'function' ? require('./pt_bundle_1-1.js') : null);

  function render(tplId, params) { return PT_RT.renderTemplate(tplId, params); }
  function compose(svgs, opts) { return PT_RT.composeSvgs(svgs, opts); }

  function makeItem(sourceId, difficulty, res) {
    return {
      stem: res.stem,
      choices: res.choices || null,
      answer: String(res.answer),
      answerType: res.answerType,
      solution: res.solution,
      svg: res.svg || null,
      difficulty: difficulty,
      unit: '3단원',
      sourceId: sourceId,
      params: res.params || {}
    };
  }

  const GENERATORS = [
    // [1] 1-1_3단원_기본1_Q02 (하 -> 1) TPL_IMG_0089 (튤립 가르기)
    {
      sourceId: '1-1_3단원_기본1_Q02', unit: '3단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(5, 9);
        const left = rng.int(1, total - 1);
        const ans = total - left;
        const svg = render('TPL_IMG_0089', { total, left, right: '', kind: 'tulip', color: '#ec4899' });
        const d = U.numDistractors(rng, ans, 1, 8, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_3단원_기본1_Q02', 1, {
          stem: `그림의 튤립 가르기를 보고 빈 곳에 알맞은 수를 구하세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${total}을(를) ${left}과(와) ${ans}(으)로 가를 수 있으므로 빈 곳에 알맞은 수는 ${ans}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { total, left, ans }
        });
      }
    },

    // [2] 1-1_3단원_기본1_Q03 (중 -> 4) 두 수 모으기
    {
      sourceId: '1-1_3단원_기본1_Q03', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(2, 6);
        const b = rng.int(1, 9 - a);
        const ans = a + b;
        const d = U.numDistractors(rng, ans, 2, 9, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_3단원_기본1_Q03', 4, {
          stem: `${U.josa(String(a), '과/와')} ${b}${U.josa(String(b), '을/를').slice(1)} 모으면 얼마인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${a}와 ${b}를 모으면 ${a} + ${b} = ${ans}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { a, b, ans }
        });
      }
    },

    // [3] 1-1_3단원_기본1_Q04 (중 -> 4) 가르기 표 빈칸(㉠) 구하기
    {
      sourceId: '1-1_3단원_기본1_Q04', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(6, 9);
        const a = rng.int(1, total - 1);
        const ans = total - a;
        return makeItem('1-1_3단원_기본1_Q04', 4, {
          stem: `${U.josa(String(total), '을/를')} 두 수 ${U.josa(String(a), '과/와')} ㉠으로 가르기할 때, ㉠에 알맞은 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `${total}을(를) ${a}와(과) ${ans}(으)로 가르기할 수 있으므로 ㉠은 ${ans}입니다.`,
          params: { total, a, ans }
        });
      }
    },

    // [4] 1-1_3단원_기본1_Q05 (하 -> 1) 덧셈식 읽기 알맞은 말 짝
    {
      sourceId: '1-1_3단원_기본1_Q05', unit: '3단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(2, 5);
        const b = rng.int(1, 9 - a);
        const c = a + b;
        const mcq = U.makeMCQ(rng, '더하기, 합', ['빼기, 합', '더하기, 차', '빼기, 차', '모으기, 차']);
        return makeItem('1-1_3단원_기본1_Q05', 1, {
          stem: `덧셈식 ${a} + ${b} = ${c}를 바르게 읽을 때, ㉠과 ㉡에 들어갈 말을 차례로 짝지은 것을 찾아보세요.\n· ${a} ( ㉠ ) ${U.josa(String(b), '은/는')} ${U.josa(String(c), '과/와')} 같습니다.\n· ${U.josa(String(a), '과/와')} ${b}의 ( ㉡ )은(는) ${c}입니다.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `덧셈식 ${a} + ${b} = ${c}는 '${a} 더하기 ${b}는 ${c}과(와) 같습니다' 또는 '${a}와 ${b}의 합은 ${c}입니다'라고 읽습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { a, b, c }
        });
      }
    },

    // [5] 1-1_3단원_기본1_Q06 (중 -> 4) TPL_IMG_0090 (흰 별 + 검은 별 덧셈식)
    {
      sourceId: '1-1_3단원_기본1_Q06', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(2, 5);
        const b = rng.int(2, 9 - a);
        const c = a + b;
        const svg = render('TPL_IMG_0090', { leftCount: a, rightCount: b, kind: 'star_badge', leftColor: '#ffffff', rightColor: '#1e293b' });
        const correct = `${a} + ${b} = ${c}`;
        const distractors = [
          `${a} + ${b} = ${c === 9 ? 8 : c + 1}`,
          `${a + 1} + ${b} = ${Math.min(9, c + 1)}`,
          `${Math.max(1, a - 1)} + ${b} = ${c - 1}`,
          `${c} - ${b} = ${a}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_3단원_기본1_Q06', 4, {
          stem: `그림의 흰 별 배지와 검은 별 배지의 수를 보고 알맞은 덧셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `흰 별 배지 ${a}개와 검은 별 배지 ${b}개를 더하면 모두 ${c}개이므로 덧셈식은 ${a} + ${b} = ${c}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { a, b, c }
        });
      }
    },

    // [6] 1-1_3단원_기본1_Q07 (중 -> 4) TPL_IMG_0091 (모눈/블록 덧셈식)
    {
      sourceId: '1-1_3단원_기본1_Q07', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(2, 6);
        const b = rng.int(1, 9 - a);
        const c = a + b;
        const svg = render('TPL_IMG_0091', { left: a, right: b });
        const correct = `${a} + ${b} = ${c}`;
        const distractors = [
          `${a} + ${b + 1} = ${c + 1}`,
          `${a + 1} + ${b} = ${c + 1}`,
          `${a} + ${b === 1 ? 3 : b - 1} = ${b === 1 ? a + 3 : c - 1}`,
          `${a === 1 ? 3 : a - 1} + ${b} = ${a === 1 ? b + 3 : c - 1}`,
          `${a} + ${b} = ${c === 9 ? 8 : c + 1}`,
          `${c} - ${b} = ${a}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_3단원_기본1_Q07', 4, {
          stem: `그림을 보고 알맞은 덧셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `왼쪽 ${a}개와 오른쪽 ${b}개를 더하면 ${c}개이므로 덧셈식은 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { a, b, c }
        });
      }
    },

    // [7] 1-1_3단원_기본1_Q09 (상 -> 7) 3수 중 가장 큰 수 + 가장 작은 수
    {
      sourceId: '1-1_3단원_기본1_Q09', unit: '3단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const minV = rng.int(1, 3);
        const maxV = rng.int(minV + 3, 9 - minV);
        const midV = rng.int(minV + 1, maxV - 1);
        const nums = rng.shuffle([minV, midV, maxV]);
        const ans = minV + maxV;
        return makeItem('1-1_3단원_기본1_Q09', 7, {
          stem: `세 수 [${nums.join(', ')}] 중에서 가장 큰 수와 가장 작은 수의 합은 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `가장 큰 수는 ${maxV}, 가장 작은 수는 ${minV}이므로 합은 ${maxV} + ${minV} = ${ans}입니다.`,
          params: { nums, minV, maxV, ans }
        });
      }
    },

    // [8] 1-1_3단원_기본1_Q10 (하 -> 2) 뺄셈식 쓰기 (5자 이하 단답: 예 7-4=3)
    {
      sourceId: '1-1_3단원_기본1_Q10', unit: '3단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(4, 9);
        const b = rng.int(1, a - 1);
        const c = a - b;
        const ans = `${a}-${b}=${c}`;
        return makeItem('1-1_3단원_기본1_Q10', 2, {
          stem: `다음 문장을 뺄셈식으로 쓰세요. (띄어쓰기 없이 쓰세요. 예: 5-2=3)\n[ ${a} 빼기 ${U.josa(String(b), '은/는')} ${U.josa(String(c), '과/와')} 같습니다. ]`,
          answer: ans, answerType: 'short',
          solution: `'${a} 빼기 ${b}는 ${c}과 같습니다'를 뺄셈식으로 쓰면 ${ans}입니다.`,
          params: { a, b, c, ans }
        });
      }
    },

    // [9] 1-1_3단원_기본1_Q11 (중 -> 4) 가르기 -> 뺄셈식 빈칸
    {
      sourceId: '1-1_3단원_기본1_Q11', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(5, 9);
        const part = rng.int(1, total - 1);
        const ans = total - part;
        return makeItem('1-1_3단원_기본1_Q11', 4, {
          stem: `${U.josa(String(total), '을/를')} ${U.josa(String(part), '과/와')} □로 가르기할 때, ${total} - ${part} = □입니다. □ 안에 들어갈 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `${total}에서 ${part}을(를) 빼면 ${total} - ${part} = ${ans}입니다.`,
          params: { total, part, ans }
        });
      }
    },

    // [10] 1-1_3단원_기본1_Q12 (중 -> 5) TPL_IMG_0092 (구슬 뺄셈, 복수정답 -> 단일 객관식)
    {
      sourceId: '1-1_3단원_기본1_Q12', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(5, 9);
        const take = rng.int(2, total - 1);
        const rem = total - take;
        const svg = render('TPL_IMG_0092', { total, take, kind: 'marble', color: '#38bdf8' });
        const correct = `${total} - ${take} = ${rem}`;
        const distractors = [
          `${take} + ${rem} = ${total}`,
          `${total} - ${take} = ${rem === 1 ? 2 : rem - 1}`,
          `${take} - ${rem} = ${Math.abs(take - rem)}`,
          `${total} - ${rem === take ? take - 1 : rem} = ${rem === take ? rem + 1 : take}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_3단원_기본1_Q12', 5, {
          stem: `그림에서 전체 구슬 ${total}개 중 ${take}개를 덜어 내고 남은 구슬을 구하는 뺄셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `전체 ${total}개에서 ${take}개를 덜어 내면 ${rem}개가 남으므로 뺄셈식은 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { total, take, rem }
        });
      }
    },

    // [11] 1-1_3단원_기본1_Q13 (중 -> 5) 계산 결과가 나머지와 다른 하나
    {
      sourceId: '1-1_3단원_기본1_Q13', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const targetDiff = rng.int(2, 4);
        const oddDiff = targetDiff === 2 ? 3 : targetDiff - 1;
        const same = [];
        for (let b = 1; b <= 5; b++) {
          if (b + targetDiff <= 9) same.push(`${b + targetDiff} - ${b}`);
        }
        const four = rng.sample(same, 4);
        const oddB = rng.int(1, 9 - oddDiff);
        const oddExpr = `${oddB + oddDiff} - ${oddB}`;
        const mcq = U.makeMCQ(rng, oddExpr, four);
        return makeItem('1-1_3단원_기본1_Q13', 5, {
          stem: `계산 결과가 나머지와 다른 하나는 어느 것인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `나머지 네 식의 계산 결과는 모두 ${targetDiff}이지만, ${oddExpr}의 결과는 ${oddDiff}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { targetDiff, oddDiff, oddExpr }
        });
      }
    },

    // [12] 1-1_3단원_기본1_Q14 (중 -> 5) TPL_IMG_0093 (연속 뺄셈 마지막 칸)
    {
      sourceId: '1-1_3단원_기본1_Q14', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(7, 9);
        const sub1 = rng.int(2, 4);
        const mid = start - sub1;
        const sub2 = rng.int(1, mid - 1);
        const ans = mid - sub2;
        const svg = render('TPL_IMG_0093', { start, op1: `- ${sub1}`, op2: `- ${sub2}`, mid: '', end: '㉠' });
        return makeItem('1-1_3단원_기본1_Q14', 5, {
          stem: `그림의 순서대로 뺄셈을 할 때, ㉠에 알맞은 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `${start} - ${sub1} = ${mid}이고, ${mid} - ${sub2} = ${ans}이므로 ㉠은 ${ans}입니다.`,
          svg, params: { start, sub1, sub2, mid, ans }
        });
      }
    },

    // [13] 1-1_3단원_기본1_Q15 (중 -> 5) 색종이 남은 장수 단답
    {
      sourceId: '1-1_3단원_기본1_Q15', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const total = rng.int(6, 9);
        const used = rng.int(2, total - 1);
        const ans = total - used;
        return makeItem('1-1_3단원_기본1_Q15', 5, {
          stem: `${U.josa(name, '은/는')} 색종이 ${total}장을 가지고 있었습니다. 그중 ${used}장을 사용하여 종이접기를 했다면 남은 색종이는 몇 장인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `남은 색종이는 ${total} - ${used} = ${ans}(장)입니다.`,
          params: { name, total, used, ans }
        });
      }
    },

    // [14] 1-1_3단원_기본1_Q16 (하 -> 2) 0을 더하거나 빼기 가장 작은 식
    {
      sourceId: '1-1_3단원_기본1_Q16', unit: '3단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const vals = U.pickDistinctInts(rng, 1, 9, 5);
        const minV = Math.min(...vals);
        const exprs = vals.map(v => rng.pick([`${v} + 0`, `${v} - 0`, `0 + ${v}`]));
        const minExpr = exprs[vals.indexOf(minV)];
        const others = exprs.filter((_, i) => i !== vals.indexOf(minV));
        const mcq = U.makeMCQ(rng, minExpr, others);
        return makeItem('1-1_3단원_기본1_Q16', 2, {
          stem: `계산 결과가 가장 작은 식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `어떤 수에 0을 더하거나 빼면 그대로 그 수가 됩니다. 가장 작은 수는 ${minV}이므로 정답은 ${mcq.answer}(${minExpr})입니다.`,
          params: { vals, minV }
        });
      }
    },

    // [15] 1-1_3단원_기본1_Q17 (중 -> 4) ♥+a=a, b-♥=b
    {
      sourceId: '1-1_3단원_기본1_Q17', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [a, b] = U.pickDistinctInts(rng, 2, 9, 2);
        const mcq = U.makeMCQ(rng, '0', U.pickDistinctInts(rng, 1, 9, 4).map(String));
        return makeItem('1-1_3단원_기본1_Q17', 4, {
          stem: `두 식을 모두 만족하는 ♥에 알맞은 수는 얼마인가요?\n[ ♥ + ${a} = ${a},   ${b} - ♥ = ${b} ]`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `어떤 수에 0을 더하거나 빼면 처음 수와 같으므로 ♥ = 0입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { a, b }
        });
      }
    },

    // [16] 1-1_3단원_기본1_Q18 (상 -> 7) 두 사람의 합 비교 단답(이름)
    {
      sourceId: '1-1_3단원_기본1_Q18', unit: '3단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const a1 = rng.int(2, 5), b1 = rng.int(1, 9 - a1);
        let a2 = rng.int(2, 5), b2 = rng.int(1, 9 - a2);
        if (a1 + b1 === a2 + b2) b2 = b2 === 1 ? 2 : b2 - 1;
        const s1 = a1 + b1, s2 = a2 + b2;
        const ans = s1 > s2 ? n1 : n2;
        return makeItem('1-1_3단원_기본1_Q18', 7, {
          stem: `${U.josa(n1, '은/는')} 매미 ${a1}마리와 잠자리 ${b1}마리를, ${U.josa(n2, '은/는')} 매미 ${a2}마리와 잠자리 ${b2}마리를 잡았습니다. 곤충을 더 많이 잡은 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `${U.josa(n1, '은/는')} ${a1} + ${b1} = ${s1}(마리), ${U.josa(n2, '은/는')} ${a2} + ${b2} = ${s2}(마리)를 잡았으므로 더 많이 잡은 사람은 ${ans}입니다.`,
          params: { n1, n2, s1, s2, ans }
        });
      }
    },

    // [17] 1-1_3단원_기본1_Q19 (상 -> 8) 버스 연속 뺄셈
    {
      sourceId: '1-1_3단원_기본1_Q19', unit: '3단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(7, 9);
        const d1 = rng.int(1, 3);
        const d2 = rng.int(1, total - d1 - 1);
        const ans = total - d1 - d2;
        const d = U.numDistractors(rng, ans, 1, 7, 4).map(x => `${x}명`);
        const mcq = U.makeMCQ(rng, `${ans}명`, d);
        return makeItem('1-1_3단원_기본1_Q19', 8, {
          stem: `버스에 ${total}명이 타고 있었습니다. 첫 번째 정류장에서 ${d1}명이 내리고, 두 번째 정류장에서 ${d2}명이 내렸습니다. 지금 버스에 타고 있는 사람은 몇 명인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${total} - ${d1} = ${total - d1}(명), ${total - d1} - ${d2} = ${ans}(명)입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { total, d1, d2, ans }
        });
      }
    },

    // [18] 1-1_3단원_기본1_Q20 (상 -> 9) 두 사람의 사탕 합(조건형)
    {
      sourceId: '1-1_3단원_기본1_Q20', unit: '3단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const a = rng.int(3, 5);
        const diff = rng.int(1, 2);
        const b = a - diff;
        const ans = a + b;
        const d = U.numDistractors(rng, ans, 2, 9, 4).map(x => `${x}개`);
        const mcq = U.makeMCQ(rng, `${ans}개`, d);
        return makeItem('1-1_3단원_기본1_Q20', 9, {
          stem: `사탕을 ${U.josa(n1, '은/는')} ${a}개 가지고 있고, ${U.josa(n2, '은/는')} ${n1}보다 ${diff}개 적게 가지고 있습니다. 두 사람이 가지고 있는 사탕은 모두 몇 개일까요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${U.josa(n2, '은/는')} ${a} - ${diff} = ${b}(개) 가지고 있으므로 두 사람의 사탕은 모두 ${a} + ${b} = ${ans}(개)입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { n1, n2, a, b, diff, ans }
        });
      }
    },

    // [19] 1-1_3단원_기본2_Q01 (하 -> 1) TPL_IMG_0094 (종이배 모으기)
    {
      sourceId: '1-1_3단원_기본2_Q01', unit: '3단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const top = rng.int(1, 5);
        const bot = rng.int(1, 9 - top);
        const ans = top + bot;
        const svg = render('TPL_IMG_0094', { top, bot, kind: 'paper_boat', color: '#38bdf8' });
        const d = U.numDistractors(rng, ans, 1, 9, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_3단원_기본2_Q01', 1, {
          stem: `그림의 종이배를 모았을 때 빈 곳에 알맞은 수는 얼마인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${top}개와 ${bot}개를 모으면 ${top} + ${bot} = ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { top, bot, ans }
        });
      }
    },

    // [20] 1-1_3단원_기본2_Q02 (하 -> 2) TPL_IMG_0095 (나뭇잎 가르기)
    {
      sourceId: '1-1_3단원_기본2_Q02', unit: '3단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(5, 9);
        const left = rng.int(1, total - 1);
        const right = total - left;
        const svg = render('TPL_IMG_0095', { total, left, right, kind: 'leaf', color: '#22c55e' });
        const correct = `${left}, ${right}`;
        const distractors = [];
        for (let i = 1; i <= 8; i++) for (let j = 1; j <= 8; j++) {
          if (i !== left || j !== right) distractors.push(`${i}, ${j}`);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(distractors));
        return makeItem('1-1_3단원_기본2_Q02', 2, {
          stem: `그림의 나뭇잎 ${total}개를 왼쪽과 오른쪽으로 가르기 했습니다. 왼쪽, 오른쪽 빈칸에 알맞은 수를 차례로 짝지은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `나뭇잎 ${total}개를 왼쪽 ${left}개, 오른쪽 ${right}개로 가르기 했습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { total, left, right }
        });
      }
    },

    // [21] 1-1_3단원_기본2_Q03 (중 -> 4) TPL_IMG_0096~0098 (도토리 바르게 가르기)
    {
      sourceId: '1-1_3단원_기본2_Q03', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const target = rng.int(4, 7);
        const goodL = rng.int(1, target - 1);
        const goodR = target - goodL;
        const bad1 = [goodL, Math.min(6, goodR + 1)];
        const bad2 = [Math.max(1, goodL - 1), goodR];
        if (bad2[0] + bad2[1] === target) bad2[0] = Math.min(6, goodL + 2);
        const entries = rng.shuffle([
          { tpl: 'TPL_IMG_0096', counts: [goodL, goodR], ok: true },
          { tpl: 'TPL_IMG_0097', counts: bad1, ok: false },
          { tpl: 'TPL_IMG_0098', counts: bad2, ok: false }
        ]);
        const syms = ['㉠', '㉡', '㉢'];
        const ans = syms[entries.findIndex(e => e.ok)];
        const svg = compose(entries.map(e => render(e.tpl, { counts: e.counts, kind: 'acorn' })),
          { cols: 3, gap: 10, pad: 8, targetH: 80, box: true, labels: syms });
        return makeItem('1-1_3단원_기본2_Q03', 4, {
          stem: `도토리 ${target}개를 두 봉지에 나누어 담았습니다. 바르게 가르기 한 것의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `${goodL} + ${goodR} = ${target}이므로 바르게 가르기 한 것은 ${ans}입니다.`,
          svg, params: { target, goodL, goodR, ans }
        });
      }
    },

    // [22] 1-1_3단원_기본2_Q06 (하 -> 2) TPL_IMG_0099 (튤립 + 클로버 덧셈)
    {
      sourceId: '1-1_3단원_기본2_Q06', unit: '3단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(2, 5);
        const b = rng.int(2, 9 - a);
        const c = a + b;
        const items = [
          ...Array.from({ length: a }, () => ({ kind: 'tulip', color: '#ec4899' })),
          ...Array.from({ length: b }, () => ({ kind: 'clover' }))
        ];
        const svg = render('TPL_IMG_0099', { items, size: 36, gap: 6 });
        const correct = `${a} + ${b} = ${c}`;
        const distractors = [
          `${a} + ${b} = ${c === 9 ? 8 : c + 1}`,
          `${a + 1} + ${b} = ${c + 1}`,
          `${a} + ${b - 1} = ${c - 1}`,
          `${c} - ${b} = ${a}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_3단원_기본2_Q06', 2, {
          stem: `그림의 튤립과 네잎클로버를 모두 합한 수를 나타내는 덧셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `튤립 ${a}개와 네잎클로버 ${b}개를 더하면 ${c}개이므로 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { a, b, c }
        });
      }
    },

    // [23] 1-1_3단원_기본2_Q07 (중 -> 4) 계산 결과가 가장 작은 덧셈식
    {
      sourceId: '1-1_3단원_기본2_Q07', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const sums = U.pickDistinctInts(rng, 4, 9, 5);
        const minS = Math.min(...sums);
        const exprs = sums.map(s => {
          const a = rng.int(1, s - 1);
          return `${a} + ${s - a}`;
        });
        const minIdx = sums.indexOf(minS);
        const mcq = U.makeMCQ(rng, exprs[minIdx], exprs.filter((_, i) => i !== minIdx));
        return makeItem('1-1_3단원_기본2_Q07', 4, {
          stem: `다음 중 계산 결과가 가장 작은 덧셈식은 어느 것인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `각 식의 합 중 가장 작은 값은 ${minS}(${exprs[minIdx]})입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { sums, minS }
        });
      }
    },

    // [24] 1-1_3단원_기본2_Q08 (상 -> 7) 합이 같은 두 식 ㉠ 구하기
    {
      sourceId: '1-1_3단원_기본2_Q08', unit: '3단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const sum = rng.int(6, 9);
        const a = rng.int(2, sum - 2);
        const b = sum - a;
        const c = rng.pick([1, 2, 3, 4, 5, 6, 7].filter(x => x < sum && x !== a && x !== b));
        const ans = sum - c;
        const d = U.numDistractors(rng, ans, 1, 8, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_3단원_기본2_Q08', 7, {
          stem: `두 덧셈식의 합이 같을 때, ㉠에 알맞은 수는 얼마인가요?\n[ ${a} + ${b}  =  ${c} + ㉠ ]`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${a} + ${b} = ${sum}이므로 ${c} + ㉠ = ${sum}에서 ㉠ = ${ans}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { a, b, c, sum, ans }
        });
      }
    },

    // [25] 1-1_3단원_기본2_Q09 (중 -> 4) 모둠 남학생+여학생 합
    {
      sourceId: '1-1_3단원_기본2_Q09', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const boys = rng.int(2, 5);
        const girls = rng.int(2, 9 - boys);
        const ans = boys + girls;
        const d = U.numDistractors(rng, ans, 3, 9, 4).map(x => `${x}명`);
        const mcq = U.makeMCQ(rng, `${ans}명`, d);
        return makeItem('1-1_3단원_기본2_Q09', 4, {
          stem: `${name}네 모둠은 남학생이 ${boys}명, 여학생이 ${girls}명입니다. ${name}네 모둠의 학생은 모두 몇 명인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${boys} + ${girls} = ${ans}(명)입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { name, boys, girls, ans }
        });
      }
    },

    // [26] 1-1_3단원_기본2_Q10 (상 -> 8) TPL_IMG_0100 (주사위 2개 합 비교)
    {
      sourceId: '1-1_3단원_기본2_Q10', unit: '3단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const a1 = rng.int(1, 6), b1 = rng.int(1, 6);
        let a2 = rng.int(1, 6), b2 = rng.int(1, 6);
        if (a1 + b1 === a2 + b2) b2 = b2 === 6 ? 5 : b2 + 1;
        const s1 = a1 + b1, s2 = a2 + b2;
        const ans = s1 > s2 ? n1 : n2;
        const sLeft = render('TPL_IMG_0100', { values: [a1, b1], size: 46, bg: '#ea580c', stroke: '#c2410c', pipColor: '#ffffff' });
        const sRight = render('TPL_IMG_0100', { values: [a2, b2], size: 46, bg: '#2563eb', stroke: '#1d4ed8', pipColor: '#ffffff' });
        const svg = compose([sLeft, sRight], { cols: 2, gap: 16, pad: 8, targetH: 74, box: true, labels: [n1, n2] });
        return makeItem('1-1_3단원_기본2_Q10', 8, {
          stem: `${U.josa(n1, '과/와')} ${U.josa(n2, '이/가')} 주사위 2개를 던져 나온 눈의 수의 합이 큰 사람이 이기는 게임을 했습니다. 이긴 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `${U.josa(n1, '은/는')} ${a1} + ${b1} = ${s1}, ${U.josa(n2, '은/는')} ${a2} + ${b2} = ${s2}이므로 합이 더 큰 ${ans}이(가) 이겼습니다.`,
          svg, params: { n1, n2, a1, b1, a2, b2, ans }
        });
      }
    },

    // [27] 1-1_3단원_기본2_Q11 (중 -> 5) TPL_IMG_0101 (보석 뺄셈식)
    {
      sourceId: '1-1_3단원_기본2_Q11', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(5, 9);
        const take = rng.int(1, total - 1);
        const rem = total - take;
        const svg = render('TPL_IMG_0101', { total, take, kind: 'gem', color: '#a855f7' });
        const correct = `${total} - ${take} = ${rem}`;
        const distractors = [
          `${total} - ${take} = ${rem === 1 ? 2 : rem - 1}`,
          `${total} - ${rem === take ? take - 1 : rem} = ${rem === take ? rem + 1 : take}`,
          `${take} + ${rem} = ${total}`,
          `${total - 1} - ${take} = ${Math.max(0, rem - 1)}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_3단원_기본2_Q11', 5, {
          stem: `그림에서 전체 보석 ${total}개 중 ${take}개를 지웠습니다. 알맞은 뺄셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `보석 ${total}개에서 ${take}개를 빼면 ${rem}개가 남으므로 뺄셈식은 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { total, take, rem }
        });
      }
    },

    // [28] 1-1_3단원_기본2_Q12 (중 -> 5) 잘못 계산한 뺄셈식
    {
      sourceId: '1-1_3단원_기본2_Q12', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pairs = rng.sample([[6,5],[8,2],[7,4],[5,2],[9,3],[8,5],[9,4],[7,2]], 5);
        const [wa, wb] = pairs[0];
        const real = wa - wb;
        const fake = real === 1 ? 2 : real - 1;
        const wrong = `${wa} - ${wb} = ${fake}`;
        const rights = pairs.slice(1).map(([a, b]) => `${a} - ${b} = ${a - b}`);
        const mcq = U.makeMCQ(rng, wrong, rights);
        return makeItem('1-1_3단원_기본2_Q12', 5, {
          stem: `잘못 계산한 뺄셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${wa} - ${wb} = ${real}이므로 ${wrong}은(는) 잘못 계산했습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { wa, wb, real, fake }
        });
      }
    },

    // [29] 1-1_3단원_기본2_Q13 (중 -> 5) 차가 같은 뺄셈식 찾기
    {
      sourceId: '1-1_3단원_기본2_Q13', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const diff = rng.int(2, 4);
        const b1 = rng.int(1, 9 - diff);
        const a1 = b1 + diff;
        const b2 = rng.pick([1, 2, 3, 4, 5].filter(x => x !== b1 && x + diff <= 9));
        const correct = `${b2 + diff} - ${b2}`;
        const distractors = [];
        for (let k = 1; k <= 7; k++) {
          if (k !== diff) {
            const bb = rng.int(1, 9 - k);
            distractors.push(`${bb + k} - ${bb}`);
          }
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(distractors));
        return makeItem('1-1_3단원_기본2_Q13', 5, {
          stem: `다음 식과 차가 같은 식을 찾아보세요.\n[ ${a1} - ${b1} ]`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${a1} - ${b1} = ${diff}입니다. 계산 결과가 ${diff}인 식은 ${correct}이므로 정답은 ${mcq.answer}입니다.`,
          params: { a1, b1, diff, correct }
        });
      }
    },

    // [30] 1-1_3단원_기본2_Q14 (중 -> 6) TPL_IMG_0102 (구슬 주머니 안에 들어있는 수)
    {
      sourceId: '1-1_3단원_기본2_Q14', unit: '3단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(7, 9);
        const visible = rng.int(3, total - 1);
        const hidden = total - visible;
        const svg = render('TPL_IMG_0102', { visible, kind: 'marble', color: '#4ade80' });
        const d = U.numDistractors(rng, hidden, 1, 6, 4).map(x => `${x}개`);
        const mcq = U.makeMCQ(rng, `${hidden}개`, d);
        return makeItem('1-1_3단원_기본2_Q14', 6, {
          stem: `목걸이를 만들기 위해 실에 구슬을 모두 ${total}개 꿰었습니다. 그림에서 주머니 밖에 보이는 구슬을 보고, 주머니 안에 들어 있는 구슬은 몇 개인지 구하세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `전체 ${total}개 중 밖에 보이는 구슬이 ${visible}개이므로 주머니 안에 들어 있는 구슬은 ${total} - ${visible} = ${hidden}(개)입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { total, visible, hidden }
        });
      }
    },

    // [31] 1-1_3단원_기본2_Q15 (상 -> 8) 둘째로 큰 수 - 가장 작은 수
    {
      sourceId: '1-1_3단원_기본2_Q15', unit: '3단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const vals = U.pickDistinctInts(rng, 1, 9, 5);
        const sorted = vals.slice().sort((x, y) => x - y);
        const secondMax = sorted[3];
        const minV = sorted[0];
        const ans = secondMax - minV;
        return makeItem('1-1_3단원_기본2_Q15', 8, {
          stem: `다음 5개의 수 중에서 둘째로 큰 수와 가장 작은 수의 차는 얼마인가요? (숫자만 쓰세요)\n[ ${vals.join('   ')} ]`,
          answer: String(ans), answerType: 'short',
          solution: `작은 수부터 늘어놓으면 ${sorted.join(', ')}입니다. 둘째로 큰 수는 ${secondMax}, 가장 작은 수는 ${minV}이므로 차는 ${secondMax} - ${minV} = ${ans}입니다.`,
          params: { vals, secondMax, minV, ans }
        });
      }
    },

    // [32] 1-1_3단원_기본2_Q16 (하 -> 1) 0을 더하는 덧셈 단답
    {
      sourceId: '1-1_3단원_기본2_Q16', unit: '3단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const n = rng.int(1, 9);
        const expr = rng.int(0, 1) === 0 ? `${n} + 0` : `0 + ${n}`;
        return makeItem('1-1_3단원_기본2_Q16', 1, {
          stem: `덧셈을 해 보세요. (숫자만 쓰세요)\n[ ${expr} = □ ]`,
          answer: String(n), answerType: 'short',
          solution: `어떤 수에 0을 더하면 그대로 그 수가 되므로 ${expr} = ${n}입니다.`,
          params: { n, expr }
        });
      }
    },

    // [33] 1-1_3단원_기본2_Q17 (중 -> 5) TPL_IMG_0103 (주사위 합 - 0 뺄셈)
    {
      sourceId: '1-1_3단원_기본2_Q17', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(1, 5);
        const b = rng.int(1, Math.min(6, 9 - a));
        const total = a + b;
        const svg = render('TPL_IMG_0103', { values: [a, b], size: 52, bg: '#1e3a5f', stroke: '#0f172a', pipColor: '#ffffff', gap: 16 });
        const ans = `${total}-0=${total}`;
        return makeItem('1-1_3단원_기본2_Q17', 5, {
          stem: `그림의 두 주사위 눈의 수의 합에서 0을 빼는 뺄셈식을 쓰세요. (띄어쓰기 없이 쓰세요. 예: 3-0=3)`,
          answer: ans, answerType: 'short',
          solution: `두 주사위 눈의 수의 합은 ${a} + ${b} = ${total}이고, 0을 빼면 그대로 ${total}이므로 ${ans}입니다.`,
          svg, params: { a, b, total, ans }
        });
      }
    },

    // [34] 1-1_3단원_기본2_Q18 (중 -> 6) TPL_IMG_0104 (덧셈 후 뺄셈 연쇄)
    {
      sourceId: '1-1_3단원_기본2_Q18', unit: '3단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(2, 4);
        const add = rng.int(2, 9 - start);
        const mid = start + add;
        const sub = rng.int(1, mid - 1);
        const ans = mid - sub;
        const svg = render('TPL_IMG_0104', { start, op1: `+ ${add}`, op2: `- ${sub}`, mid: '', end: '㉠' });
        const d = U.numDistractors(rng, ans, 1, 8, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_3단원_기본2_Q18', 6, {
          stem: `그림의 화살표 순서대로 계산할 때, ㉠에 알맞은 수는 얼마인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${start} + ${add} = ${mid}이고, ${mid} - ${sub} = ${ans}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { start, add, sub, mid, ans }
        });
      }
    },

    // [35] 1-1_3단원_기본2_Q19 (중 -> 5) 놀이터 뺄셈식 고르기
    {
      sourceId: '1-1_3단원_기본2_Q19', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(5, 9);
        const left = rng.int(1, total - 2);
        const rem = total - left;
        const correct = `${total} - ${left} = ${rem}`;
        const distractors = [
          `${total} - ${rem === left ? left + 1 : rem} = ${rem === left ? rem - 1 : left}`,
          `${total} - ${left} = ${rem + 1}`,
          `${rem} - ${Math.min(left, rem - 1)} = ${rem - Math.min(left, rem - 1)}`,
          `${left} + ${rem} = ${total}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_3단원_기본2_Q19', 5, {
          stem: `놀이터에 어린이 ${total}명이 있었습니다. 그중에서 ${left}명이 집으로 돌아갔습니다. 남아 있는 어린이는 몇 명인지 구하는 뺄셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${total}명 중 ${left}명이 돌아갔으므로 남은 어린이를 구하는 식은 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { total, left, rem }
        });
      }
    },

    // [36] 1-1_3단원_기본2_Q20 (중 -> 4) 놀이터 남은 어린이 수 단답
    {
      sourceId: '1-1_3단원_기본2_Q20', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(5, 9);
        const gone = rng.int(1, total - 1);
        const ans = total - gone;
        return makeItem('1-1_3단원_기본2_Q20', 4, {
          stem: `놀이터에 어린이 ${total}명이 있었습니다. 그중에서 ${gone}명이 집으로 돌아갔다면 놀이터에 남아 있는 어린이는 몇 명인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `${total} - ${gone} = ${ans}(명)입니다.`,
          params: { total, gone, ans }
        });
      }
    },

    // [37] 1-1_3단원_기본3_Q01 (하 -> 1) TPL_IMG_0105 (바람개비 모으기)
    {
      sourceId: '1-1_3단원_기본3_Q01', unit: '3단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const left = rng.int(1, 5);
        const right = rng.int(1, 9 - left);
        const ans = left + right;
        const svg = render('TPL_IMG_0105', { left, right, kind: 'pinwheel', color: '#38bdf8', color2: '#facc15' });
        return makeItem('1-1_3단원_기본3_Q01', 1, {
          stem: `그림의 바람개비를 모았을 때 □ 안에 알맞은 수를 쓰세요. (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `왼쪽 ${left}개와 오른쪽 ${right}개를 모으면 ${left} + ${right} = ${ans}입니다.`,
          svg, params: { left, right, ans }
        });
      }
    },

    // [38] 1-1_3단원_기본3_Q02 (하 -> 3) 두 수로 바르게 가르기 한 것 (복수정답 -> 단일 객관식)
    {
      sourceId: '1-1_3단원_기본3_Q02', unit: '3단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(6, 9);
        const a = rng.int(1, total - 1);
        const correct = `(${a}, ${total - a})`;
        const distractors = [];
        for (let i = 1; i <= 7; i++) {
          for (let j = 1; j <= 7; j++) {
            if (i + j !== total && Math.abs(i + j - total) <= 2) distractors.push(`(${i}, ${j})`);
          }
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(distractors));
        return makeItem('1-1_3단원_기본3_Q02', 3, {
          stem: `${U.josa(String(total), '을/를')} 두 수로 바르게 가르기 한 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${a} + ${total - a} = ${total}이므로 바르게 가르기 한 것은 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { total, a }
        });
      }
    },

    // [39] 1-1_3단원_기본3_Q03 (상 -> 7) N개를 두 수로 가르기 방법 수 (N-1가지)
    {
      sourceId: '1-1_3단원_기본3_Q03', unit: '3단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const n = rng.int(4, 9);
        const ans = n - 1;
        const item = rng.pick(['사탕', '구슬', '바둑돌', '연필']);
        return makeItem('1-1_3단원_기본3_Q03', 7, {
          stem: `${item} ${n}개를 1 이상의 두 수로 가르기 하는 방법은 모두 몇 가지인가요? (순서가 다르면 다른 방법으로 셉니다. 숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `(1, ${n - 1}), (2, ${n - 2}), …, (${n - 1}, 1)로 모두 ${ans}가지입니다.`,
          params: { n, item, ans }
        });
      }
    },

    // [40] 1-1_3단원_기본3_Q04 (하 -> 3) TPL_IMG_0106 (토큰 덧셈식)
    {
      sourceId: '1-1_3단원_기본3_Q04', unit: '3단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const left = rng.int(2, 6);
        const add = rng.int(1, 9 - left);
        const total = left + add;
        const svg = render('TPL_IMG_0106', { left, add, kind: 'circle_token', leftColor: '#ffffff', addColor: '#f59e0b' });
        const correct = `${left} + ${add} = ${total}`;
        const distractors = [
          `${left} + ${add} = ${total === 9 ? 8 : total + 1}`,
          `${left} - ${add} = ${Math.abs(left - add)}`,
          `${left - 1} + ${add} = ${total - 1}`,
          `${left} + ${add + 1} = ${total + 1}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_3단원_기본3_Q04', 3, {
          stem: `그림을 보고 알맞은 덧셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `처음 ${left}개에 ${add}개를 더하면 모두 ${total}개이므로 덧셈식은 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { left, add, total }
        });
      }
    },

    // [41] 1-1_3단원_기본3_Q05 (중 -> 4) 기본 덧셈 단답
    {
      sourceId: '1-1_3단원_기본3_Q05', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(1, 6);
        const b = rng.int(1, 9 - a);
        const ans = a + b;
        return makeItem('1-1_3단원_기본3_Q05', 4, {
          stem: `□ 안에 알맞은 수를 쓰세요. (숫자만 쓰세요)\n[ ${a} + ${b} = □ ]`,
          answer: String(ans), answerType: 'short',
          solution: `${a} + ${b} = ${ans}입니다.`,
          params: { a, b, ans }
        });
      }
    },

    // [42] 1-1_3단원_기본3_Q06 (중 -> 5) 계산 결과가 K가 아닌 뺄셈식
    {
      sourceId: '1-1_3단원_기본3_Q06', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const target = rng.int(3, 5);
        const goods = [];
        for (let b = 0; b <= 9 - target; b++) goods.push(`${b + target} - ${b}`);
        const four = rng.sample(goods, 4);
        const wrongDiff = target === 3 ? 4 : target - 1;
        const wb = rng.int(1, 9 - wrongDiff);
        const wrong = `${wb + wrongDiff} - ${wb}`;
        const mcq = U.makeMCQ(rng, wrong, four);
        return makeItem('1-1_3단원_기본3_Q06', 5, {
          stem: `계산 결과가 ${U.josa(String(target), '이/가')} 아닌 뺄셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${wrong} = ${wrongDiff}이므로 계산 결과가 ${target}이(가) 아닙니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { target, wrong, wrongDiff }
        });
      }
    },

    // [43] 1-1_3단원_기본3_Q07 (중 -> 6) 덧셈·뺄셈 혼합 중 결과가 가장 큰 식
    {
      sourceId: '1-1_3단원_기본3_Q07', unit: '3단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const vals = U.pickDistinctInts(rng, 2, 9, 5);
        const maxV = Math.max(...vals);
        const exprs = vals.map((v, i) => {
          if (i % 2 === 0 && v >= 2) {
            const a = rng.int(1, v - 1);
            return `${a} + ${v - a}`;
          }
          const b = rng.int(0, 9 - v);
          return `${v + b} - ${b}`;
        });
        const maxIdx = vals.indexOf(maxV);
        const mcq = U.makeMCQ(rng, exprs[maxIdx], exprs.filter((_, i) => i !== maxIdx));
        return makeItem('1-1_3단원_기본3_Q07', 6, {
          stem: `다음 중 계산 결과가 가장 큰 식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `계산 결과가 가장 큰 식은 ${exprs[maxIdx]} = ${maxV}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { vals, maxV }
        });
      }
    },

    // [44] 1-1_3단원_기본3_Q09 (중 -> 6) TPL_IMG_0107 (가위바위보 펼친 손가락 수의 차)
    {
      sourceId: '1-1_3단원_기본3_Q09', unit: '3단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const hands = [
          { key: 'hand_rock', name: '바위', fingers: 0 },
          { key: 'hand_scissors', name: '가위', fingers: 2 },
          { key: 'hand_paper', name: '보', fingers: 5 }
        ];
        const [h1, h2] = rng.sample(hands, 2);
        const ans = Math.abs(h1.fingers - h2.fingers);
        const svg = render('TPL_IMG_0107', { left: h1.key, right: h2.key });
        const mcq = U.makeOrderedMCQ(['0', '1', '2', '3', '5'], [0, 1, 2, 3, 5].indexOf(ans));
        return makeItem('1-1_3단원_기본3_Q09', 6, {
          stem: `${U.josa(n1, '과/와')} ${U.josa(n2, '이/가')} 가위바위보를 했습니다. 두 사람이 펼친 손가락 수의 차는 얼마인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${U.josa(n1, '은/는')} ${h1.name}(${h1.fingers}개), ${U.josa(n2, '은/는')} ${h2.name}(${h2.fingers}개)를 냈으므로 차는 ${Math.max(h1.fingers, h2.fingers)} - ${Math.min(h1.fingers, h2.fingers)} = ${ans}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { n1, n2, h1: h1.name, h2: h2.name, ans }
        });
      }
    },

    // [45] 1-1_3단원_기본3_Q10 (상 -> 8) 두 식의 +, - 기호 짝
    {
      sourceId: '1-1_3단원_기본3_Q10', unit: '3단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const op1 = rng.pick(['+', '-']);
        const op2 = op1 === '+' ? '-' : '+';
        const makeEq = (op) => {
          if (op === '+') {
            const a = rng.int(2, 5), b = rng.int(1, 9 - a);
            return `${a} □ ${b} = ${a + b}`;
          }
          const a = rng.int(4, 9), b = rng.int(1, a - 1);
          return `${a} □ ${b} = ${a - b}`;
        };
        const eq1 = makeEq(op1), eq2 = makeEq(op2);
        const correct = `(가) ${op1}, (나) ${op2}`;
        const mcq = U.makeMCQ(rng, correct, [
          `(가) ${op2}, (나) ${op1}`,
          `(가) +, (나) +`,
          `(가) -, (나) -`,
          `(가) =, (나) +`
        ]);
        return makeItem('1-1_3단원_기본3_Q10', 8, {
          stem: `(가)와 (나)의 □ 안에 알맞은 기호(+, -)를 차례로 바르게 짝지은 것을 찾아보세요.\n(가) ${eq1}\n(나) ${eq2}`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `(가)에는 ${op1}, (나)에는 ${op2}가 들어가야 식이 성립합니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { eq1, eq2, op1, op2 }
        });
      }
    },

    // [46] 1-1_3단원_기본4_Q01 (하 -> 2) 모으기 단답
    {
      sourceId: '1-1_3단원_기본4_Q01', unit: '3단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(1, 6);
        const b = rng.int(1, 9 - a);
        const ans = a + b;
        return makeItem('1-1_3단원_기본4_Q01', 2, {
          stem: `${U.josa(String(a), '과/와')} ${b}${U.josa(String(b), '을/를').slice(1)} 모으면 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `${a}와 ${b}를 모으면 ${ans}입니다.`,
          params: { a, b, ans }
        });
      }
    },

    // [47] 1-1_3단원_기본4_Q02 (하 -> 3) 가르기 단답
    {
      sourceId: '1-1_3단원_기본4_Q02', unit: '3단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const total = rng.int(4, 9);
        const part = rng.int(1, total - 1);
        const ans = total - part;
        return makeItem('1-1_3단원_기본4_Q02', 3, {
          stem: `${U.josa(String(total), '을/를')} ${U.josa(String(part), '과/와')} □로 가르기할 때, □ 안에 알맞은 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `${total}을(를) ${part}와(과) ${ans}(으)로 가르기할 수 있으므로 □는 ${ans}입니다.`,
          params: { total, part, ans }
        });
      }
    },

    // [48] 1-1_3단원_기본4_Q03 (하 -> 3) TPL_IMG_0108 (두 수를 모아 target 만들기)
    {
      sourceId: '1-1_3단원_기본4_Q03', unit: '3단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const target = rng.int(7, 9);
        const a = rng.int(2, Math.floor((target - 1) / 2));
        const b = target - a;
        const others0 = U.pickDistinctInts(rng, 1, 9, 1, [a, b])[0];
        const others1 = U.pickDistinctInts(rng, 1, 9, 1, [a, b, others0, target - others0])[0];
        const others = [others0, others1];
        const cards = rng.shuffle([a, b, others[0], others[1]]);
        const svg = render('TPL_IMG_0108', { values: cards, cardW: 44, cardH: 54, gap: 12, fontSize: 24 });
        const correct = `${a}와(과) ${b}`;
        const distractors = [];
        for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
          if (cards[i] + cards[j] !== target) distractors.push(`${cards[i]}와(과) ${cards[j]}`);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(distractors));
        return makeItem('1-1_3단원_기본4_Q03', 3, {
          stem: `주어진 숫자 카드 중에서 두 수를 모아 ${U.josa(String(target), '을/를')} 만들려고 합니다. 필요한 두 수를 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${a} + ${b} = ${target}이므로 필요한 두 수는 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { target, cards, a, b }
        });
      }
    },

    // [49] 1-1_3단원_기본4_Q04 (중 -> 5) TPL_IMG_0109 (분홍/파란 구슬 덧셈식 쓰기 5자 단답)
    {
      sourceId: '1-1_3단원_기본4_Q04', unit: '3단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const left = rng.int(2, 5);
        const right = rng.int(1, 9 - left);
        const total = left + right;
        const svg = render('TPL_IMG_0109', { left, right, kind: 'marble', leftColor: '#f472b6', rightColor: '#38bdf8' });
        const ans = `${left}+${right}=${total}`;
        return makeItem('1-1_3단원_기본4_Q04', 5, {
          stem: `그림의 분홍 구슬과 파란 구슬을 모두 합하는 덧셈식을 쓰세요. (띄어쓰기 없이 쓰세요. 예: 4+2=6)`,
          answer: ans, answerType: 'short',
          solution: `분홍 구슬 ${left}개와 파란 구슬 ${right}개를 더하면 ${total}개이므로 덧셈식은 ${ans}입니다.`,
          svg, params: { left, right, total, ans }
        });
      }
    },

    // [50] 1-1_3단원_기본4_Q05 (중 -> 6) TPL_IMG_0110 (분홍/연두 풍선 덧셈식)
    {
      sourceId: '1-1_3단원_기본4_Q05', unit: '3단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(2, 5);
        const b = rng.int(2, 9 - a);
        const total = a + b;
        const items = rng.shuffle([
          ...Array.from({ length: a }, () => ({ kind: 'balloon', color: '#fb7185' })),
          ...Array.from({ length: b }, () => ({ kind: 'balloon', color: '#a3e635' }))
        ]);
        const svg = render('TPL_IMG_0110', { items, size: 38, gap: 8 });
        const correct = `${a} + ${b} = ${total}`;
        const distractors = [
          `${a + 1} + ${b} = ${total + 1}`,
          `${a} + ${b + 1} = ${total + 1}`,
          `${a - 1} + ${b} = ${total - 1}`,
          `${total} - ${a} = ${b}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_3단원_기본4_Q05', 6, {
          stem: `그림에서 분홍 풍선과 연두 풍선의 수를 보고 알맞은 덧셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `분홍 풍선 ${a}개와 연두 풍선 ${b}개를 더하면 모두 ${total}개이므로 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { a, b, total }
        });
      }
    },

    // [51] 1-1_3단원_기본4_Q06 (중 -> 4) 놀이터 어린이 덧셈
    {
      sourceId: '1-1_3단원_기본4_Q06', unit: '3단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(3, 6);
        const b = rng.int(1, 9 - a);
        const ans = a + b;
        const d = U.numDistractors(rng, ans, 2, 9, 4).map(x => `${x}명`);
        const mcq = U.makeMCQ(rng, `${ans}명`, d);
        return makeItem('1-1_3단원_기본4_Q06', 4, {
          stem: `${a}명의 어린이가 놀이터에 있었습니다. ${b}명의 어린이가 더 왔다면 지금 놀이터에 있는 어린이는 모두 몇 명인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${a} + ${b} = ${ans}(명)입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { a, b, ans }
        });
      }
    },

    // [52] 1-1_3단원_기본4_Q07 (중 -> 6) TPL_IMG_0111 (A_테마교체: 켜진 전구/꺼진 전구 뺄셈식)
    {
      sourceId: '1-1_3단원_기본4_Q07', unit: '3단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const on = rng.int(2, 6);
        const off = rng.int(1, 9 - on);
        const total = on + off;
        const items = [
          ...Array.from({ length: on }, () => ({ kind: 'bulb_on' })),
          ...Array.from({ length: off }, () => ({ kind: 'bulb_off' }))
        ];
        const svg = render('TPL_IMG_0111', { items, size: 38, gap: 8 });
        const correct = `${total} - ${off} = ${on}`;
        const distractors = [
          `${total} - ${on === off ? off + 1 : on} = ${on === off ? on - 1 : off}`,
          `${on} - ${Math.min(off, on - 1)} = ${on - Math.min(off, on - 1)}`,
          `${total} - ${off} = ${on === 1 ? 2 : on - 1}`,
          `${on} + ${off} = ${total}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_3단원_기본4_Q07', 6, {
          stem: `그림의 전구 ${total}개 중에서 불이 꺼진 전구 ${off}개를 빼고 불이 켜진 전구는 몇 개인지 구하는 뺄셈식을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `전체 전구 ${total}개에서 꺼진 전구 ${off}개를 빼면 켜진 전구는 ${on}개이므로 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { total, off, on }
        });
      }
    },

    // [53] 1-1_3단원_기본4_Q08 (중 -> 6) 계산 결과가 가장 작은 식
    {
      sourceId: '1-1_3단원_기본4_Q08', unit: '3단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const vals = U.pickDistinctInts(rng, 1, 8, 5);
        const minV = Math.min(...vals);
        const exprs = vals.map((v, i) => {
          if (i % 2 === 0) {
            const b = rng.int(0, 9 - v);
            return `${v + b} - ${b}`;
          }
          const a = rng.int(0, v);
          return `${a} + ${v - a}`;
        });
        const minIdx = vals.indexOf(minV);
        const mcq = U.makeMCQ(rng, exprs[minIdx], exprs.filter((_, i) => i !== minIdx));
        return makeItem('1-1_3단원_기본4_Q08', 6, {
          stem: `다음 중 계산 결과가 가장 작은 식은 어느 것인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `계산 결과가 가장 작은 식은 ${exprs[minIdx]} = ${minV}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { vals, minV }
        });
      }
    },

    // [54] 1-1_3단원_기본4_Q09 (상 -> 9) +, - 알맞은 기호가 나머지와 다른 하나
    {
      sourceId: '1-1_3단원_기본4_Q09', unit: '3단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const oddIsMinus = rng.int(0, 1) === 1;
        const makePlus = () => { const a = rng.int(1, 5), b = rng.int(1, 9 - a); return `${a} □ ${b} = ${a + b}`; };
        const makeMinus = () => { const a = rng.int(3, 9), b = rng.int(1, a - 1); return `${a} □ ${b} = ${a - b}`; };
        const syms = ['㉠', '㉡', '㉢', '㉣'];
        const oddIdx = rng.int(0, 3);
        const eqs = syms.map((s, i) => {
          const isOdd = i === oddIdx;
          const expr = (isOdd ? oddIsMinus : !oddIsMinus) ? makeMinus() : makePlus();
          return `${s} ${expr}`;
        });
        const ans = syms[oddIdx];
        return makeItem('1-1_3단원_기본4_Q09', 9, {
          stem: `+, - 중에서 □ 안에 알맞은 기호가 나머지와 다른 하나를 찾아 기호를 쓰세요. (㉠~㉣ 중 하나)\n${eqs.join(' / ')}`,
          answer: ans, answerType: 'short',
          solution: `나머지 세 식은 ${oddIsMinus ? '+' : '-'}가 들어가지만 ${ans}에는 ${oddIsMinus ? '-' : '+'}가 들어갑니다. 따라서 정답은 ${ans}입니다.`,
          params: { eqs, oddIdx, ans }
        });
      }
    },

    // [55] 1-1_3단원_기본4_Q10 (상 -> 9) TPL_IMG_0112 (차가 가장 큰 뺄셈식 5자 단답)
    {
      sourceId: '1-1_3단원_기본4_Q10', unit: '3단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const cards = U.pickDistinctInts(rng, 1, 9, 4);
        const maxV = Math.max(...cards);
        const minV = Math.min(...cards);
        const diff = maxV - minV;
        const ans = `${maxV}-${minV}=${diff}`;
        const svg = render('TPL_IMG_0112', { values: cards, cardW: 44, cardH: 54, gap: 12, fontSize: 24 });
        return makeItem('1-1_3단원_기본4_Q10', 9, {
          stem: `그림의 4장의 숫자 카드 중 2장을 골라 두 수의 차가 가장 큰 뺄셈식을 만드세요. (띄어쓰기 없이 쓰세요. 예: 9-3=6)`,
          answer: ans, answerType: 'short',
          solution: `가장 큰 수 ${maxV}에서 가장 작은 수 ${minV}을(를) 빼야 차가 가장 크므로 뺄셈식은 ${ans}입니다.`,
          svg, params: { cards, maxV, minV, diff, ans }
        });
      }
    }
  ];

  root.UNIT3_GENERATORS = GENERATORS;
  if (typeof module === 'object' && module && module.exports) {
    module.exports = GENERATORS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);


;

/* Unit 4 (1-1 4단원: 비교하기) - 57 Dynamic Problem Generators */
(function (root) {
  'use strict';

  const U = root.GEN_UTILS || (typeof require === 'function' ? require('./gen_utils.js') : null);
  const PT_RT = root.PT_RUNTIME || (typeof require === 'function' ? require('./pt_bundle_1-1.js') : null);

  function render(tplId, params) { return PT_RT.renderTemplate(tplId, params); }
  function compose(svgs, opts) { return PT_RT.composeSvgs(svgs, opts); }

  function makeItem(sourceId, difficulty, res) {
    return {
      stem: res.stem,
      choices: res.choices || null,
      answer: String(res.answer),
      answerType: res.answerType,
      solution: res.solution,
      svg: res.svg || null,
      difficulty: difficulty,
      unit: '4단원',
      sourceId: sourceId,
      params: res.params || {}
    };
  }

  const GENERATORS = [
    // [1] 1-1_4단원_기본1_Q01 (하 -> 1) TPL_IMG_0114 (A_테마교체: 붓 길이 비교)
    {
      sourceId: '1-1_4단원_기본1_Q01', unit: '4단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const topLonger = rng.int(0, 1) === 1;
        const lengths = topLonger ? [210, 130] : [130, 210];
        const askLong = rng.int(0, 1) === 1;
        const ans = askLong ? (topLonger ? '위' : '아래') : (topLonger ? '아래' : '위');
        const word = askLong ? '긴' : '짧은';
        const svg = render('TPL_IMG_0114', { theme: 'brush', lengths, colors: ['#f59e0b', '#3b82f6'] });
        return makeItem('1-1_4단원_기본1_Q01', 1, {
          stem: `그림의 위쪽 붓과 아래쪽 붓 중에서 더 ${word} 쪽은 어느 쪽인가요? (위 또는 아래로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `두 붓의 길이를 비교하면 더 ${word} 붓은 ${ans}쪽입니다.`,
          svg, params: { topLonger, askLong, ans }
        });
      }
    },

    // [2] 1-1_4단원_기본1_Q02 (중 -> 4) TPL_IMG_0115 (3개 길이 비교)
    {
      sourceId: '1-1_4단원_기본1_Q02', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const lens = rng.shuffle([115, 160, 200]);
        const askShort = rng.int(0, 1) === 1;
        const target = askShort ? Math.min(...lens) : Math.max(...lens);
        const syms = ['㉠', '㉡', '㉢'];
        const ans = syms[lens.indexOf(target)];
        const word = askShort ? '가장 짧은' : '가장 긴';
        const svg = render('TPL_IMG_0115', { lengths: lens, color: '#cbd5e1' });
        return makeItem('1-1_4단원_기본1_Q02', 4, {
          stem: `그림의 세 막대(위에서부터 ㉠, ㉡, ㉢) 중에서 ${word} 것의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `위에서부터 길이를 비교하면 ${word} 막대는 ${ans}입니다.`,
          svg, params: { lens, askShort, ans }
        });
      }
    },

    // [3] 1-1_4단원_기본1_Q03 (하 -> 1) TPL_IMG_0116 (A_테마교체: 기차 vs 잠자리)
    {
      sourceId: '1-1_4단원_기본1_Q03', unit: '4단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const useTrain = rng.int(0, 1) === 0;
        const svg = useTrain
          ? render('TPL_IMG_0116', { leftItem: 'train', rightItem: 'dragonfly' })
          : render('TPL_IMG_0117', { leftItem: 'scooter', rightItem: 'truck' });
        const [a, b, ans] = useTrain
          ? (rng.int(0, 1) === 0 ? ['기차', '잠자리', '깁니다'] : ['잠자리', '기차', '짧습니다'])
          : (rng.int(0, 1) === 0 ? ['트럭', '킥보드', '깁니다'] : ['킥보드', '트럭', '짧습니다']);
        return makeItem('1-1_4단원_기본1_Q03', 1, {
          stem: `그림을 보고 알맞은 말을 쓰세요. (깁니다 또는 짧습니다)\n[ ${a}의 길이는 ${b}의 길이보다 더 (        ). ]`,
          answer: ans, answerType: 'short',
          solution: `${a}의 길이는 ${b}의 길이보다 더 ${ans}.`,
          svg, params: { a, b, ans }
        });
      }
    },

    // [4] 1-1_4단원_기본1_Q04 (하 -> 1) TPL_IMG_0118 (높이 비교)
    {
      sourceId: '1-1_4단원_기본1_Q04', unit: '4단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const leftHigher = rng.int(0, 1) === 1;
        const heights = leftHigher ? [88, 50] : [50, 88];
        const askLow = rng.int(0, 1) === 1;
        const ans = askLow ? (leftHigher ? '오른쪽' : '왼쪽') : (leftHigher ? '왼쪽' : '오른쪽');
        const word = askLow ? '낮은' : '높은';
        const svg = render('TPL_IMG_0118', { heights, barColor: '#3b82f6', postColor: '#10b981' });
        return makeItem('1-1_4단원_기본1_Q04', 1, {
          stem: `그림의 왼쪽 기둥과 오른쪽 기둥 중에서 더 ${word} 쪽은 어느 쪽인가요? (왼쪽 또는 오른쪽으로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `높이를 비교하면 더 ${word} 쪽은 ${ans}입니다.`,
          svg, params: { heights, askLow, ans }
        });
      }
    },

    // [5] 1-1_4단원_기본1_Q05 (중 -> 4) TPL_IMG_0119 (키가 더 큰 사람 수)
    {
      sourceId: '1-1_4단원_기본1_Q05', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const allH = [60, 66, 74, 82, 90, 98];
        const tallerCount = rng.int(1, 4);
        const myH = allH[5 - tallerCount];
        const others = rng.shuffle(allH.filter(h => h !== myH));
        const heights = [myH, ...others];
        const svg = render('TPL_IMG_0119', { heights, names: [name, '', '', '', '', ''] });
        const mcq = U.makeOrderedMCQ(['1명', '2명', '3명', '4명', '5명'], tallerCount - 1);
        return makeItem('1-1_4단원_기본1_Q05', 4, {
          stem: `그림에서 ${name}보다 키가 더 큰 사람은 모두 몇 명인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${name}보다 키가 더 큰 사람은 모두 ${tallerCount}명입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { name, tallerCount }
        });
      }
    },

    // [6] 1-1_4단원_기본1_Q06 (상 -> 7) 세 산의 높이 비교 (추론)
    {
      sourceId: '1-1_4단원_기본1_Q06', unit: '4단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const mountainHeight = { '한라산': 1950, '지리산': 1915, '설악산': 1708, '금강산': 1638, '태백산': 1567, '북한산': 836 };
        const [m1, m2, m3] = rng.sample(Object.keys(mountainHeight), 3)
          .sort((a, b) => mountainHeight[b] - mountainHeight[a]);
        // order: m1 > m2 > m3
        const askRank = rng.pick(['가장 높은', '둘째로 높은', '가장 낮은']);
        const ans = askRank === '가장 높은' ? m1 : (askRank === '둘째로 높은' ? m2 : m3);
        return makeItem('1-1_4단원_기본1_Q06', 7, {
          stem: `다음 설명을 보고 ${askRank} 산의 이름을 쓰세요.\n· ${U.josa(m1, '은/는')} ${m3}보다 높습니다.\n· ${U.josa(m2, '은/는')} ${m3}보다 높습니다.\n· ${U.josa(m1, '은/는')} ${m2}보다 높습니다.`,
          answer: ans, answerType: 'short',
          solution: `높은 산부터 차례로 쓰면 ${m1} > ${m2} > ${m3}입니다. 따라서 ${askRank} 산은 ${ans}입니다.`,
          params: { m1, m2, m3, askRank, ans }
        });
      }
    },

    // [7] 1-1_4단원_기본1_Q07 (하 -> 1) TPL_IMG_0120 (시소 무게 비교)
    {
      sourceId: '1-1_4단원_기본1_Q07', unit: '4단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pairs = [['멜론', '배'], ['수박', '사과'], ['파인애플', '귤'], ['호박', '딸기']];
        const [f1, f2] = rng.pick(pairs);
        const leftHeavy = rng.int(0, 1) === 1;
        const leftLabel = leftHeavy ? f1 : f2;
        const rightLabel = leftHeavy ? f2 : f1;
        const tilt = leftHeavy ? 'left' : 'right';
        const askLight = rng.int(0, 1) === 1;
        const ans = askLight ? f2 : f1;
        const word = askLight ? '가벼운' : '무거운';
        const svg = render('TPL_IMG_0120', { leftLabel, rightLabel, tilt, leftColor: '#86efac', rightColor: '#fde047' });
        return makeItem('1-1_4단원_기본1_Q07', 1, {
          stem: `그림을 보고 더 ${word} 과일의 이름을 쓰세요.`,
          answer: ans, answerType: 'short',
          solution: `저울이 ${leftHeavy ? '왼쪽' : '오른쪽'}(${f1})으로 기울었으므로 ${U.josa(f1, '이/가')} 더 무겁고 ${U.josa(f2, '이/가')} 더 가볍습니다. 따라서 정답은 ${ans}입니다.`,
          svg, params: { leftLabel, rightLabel, tilt, askLight, ans }
        });
      }
    },

    // [8] 1-1_4단원_기본1_Q09 (중 -> 5) TPL_IMG_0121 (A_테마교체: 파인애플·오렌지·체리 무게 비교)
    {
      sourceId: '1-1_4단원_기본1_Q09', unit: '4단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const items = rng.shuffle(['pineapple', 'cherry', 'orange']);
        const svg = render('TPL_IMG_0121', { items });
        const mcq = U.makeMCQ(rng, '체리, 파인애플', [
          '파인애플, 체리',
          '오렌지, 체리',
          '파인애플, 오렌지',
          '체리, 오렌지'
        ]);
        return makeItem('1-1_4단원_기본1_Q09', 5, {
          stem: `그림의 세 과일(파인애플, 오렌지, 체리)의 무게를 비교할 때, ㉠과 ㉡에 들어갈 말을 차례로 바르게 짝지은 것을 찾아보세요.\n[ 오렌지는 ( ㉠ )보다 무겁고, ( ㉡ )보다 가볍습니다. ]`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `무게는 파인애플 > 오렌지 > 체리 순서이므로 오렌지는 체리보다 무겁고 파인애플보다 가볍습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { items }
        });
      }
    },

    // [9] 1-1_4단원_기본1_Q10 (상 -> 7) TPL_IMG_0122 (시소 2개 -> 가장 무거운 사람)
    {
      sourceId: '1-1_4단원_기본1_Q10', unit: '4단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [heavy, n2, n3] = rng.sample(U.NAMES, 3);
        const seesaws = [
          { left: heavy, right: n2, tilt: 'left' },
          { left: n3, right: heavy, tilt: 'right' }
        ];
        const svg = render('TPL_IMG_0122', { seesaws });
        return makeItem('1-1_4단원_기본1_Q10', 7, {
          stem: `그림의 시소를 보고 가장 무거운 사람의 이름을 쓰세요. (이름만 쓰세요)`,
          answer: heavy, answerType: 'short',
          solution: `${U.josa(heavy, '은/는')} ${n2}보다 무겁고 ${n3}보다도 무거우므로 가장 무거운 사람은 ${heavy}입니다.`,
          svg, params: { heavy, n2, n3 }
        });
      }
    },

    // [10] 1-1_4단원_기본1_Q11 (중 -> 5) TPL_IMG_0123 (두 종이 넓이 바르게 비교한 것 = 맞대어 겹친 것)
    {
      sourceId: '1-1_4단원_기본1_Q11', unit: '4단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const good = { w1: 48, h1: 32, w2: 28, h2: 20, dx: 0, dy: 12 }; // 모서리 맞대기
        const bads = [
          { w1: 36, h1: 48, w2: 26, h2: 26, dx: 12, dy: 24 },
          { w1: 32, h1: 44, w2: 20, h2: 26, dx: 18, dy: 18 },
          { w1: 38, h1: 30, w2: 34, h2: 20, dx: 18, dy: 0 },
          { w1: 44, h1: 30, w2: 28, h2: 24, dx: 8, dy: -10 }
        ];
        const idx = rng.int(0, 4);
        const pairs = bads.slice();
        pairs.splice(idx, 0, good);
        const svg = render('TPL_IMG_0123', { pairs });
        const mcq = U.makeOrderedMCQ(['그림 ①', '그림 ②', '그림 ③', '그림 ④', '그림 ⑤'], idx);
        return makeItem('1-1_4단원_기본1_Q11', 5, {
          stem: `그림에서 두 종이를 맞대어 넓이를 바르게 비교한 것을 찾아보세요. (왼쪽 위부터 ①, ②, ③, ④, ⑤)`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `두 종이의 끝을 맞추어 완전히 겹쳐 놓아야 넓이를 바르게 비교할 수 있습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { idx }
        });
      }
    },

    // [11] 1-1_4단원_기본1_Q13 (중 -> 4) TPL_IMG_0124 (3개 직사각형 넓이 순서)
    {
      sourceId: '1-1_4단원_기본1_Q13', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pool = [
          { w: 64, h: 64, fill: '#fce7f3', stroke: '#db2777', inner: 'none', area: 64 * 64 },
          { w: 44, h: 34, fill: '#fef3c7', stroke: '#d97706', inner: 'frame', area: 44 * 34 },
          { w: 18, h: 22, fill: '#f1f5f9', stroke: '#64748b', inner: 'stamp', area: 18 * 22 }
        ];
        const rects = rng.shuffle(pool);
        const syms = ['㉠', '㉡', '㉢'];
        const sorted = rects.map((r, i) => ({ sym: syms[i], area: r.area })).sort((a, b) => b.area - a.area);
        const correct = sorted.map(x => x.sym).join(', ');
        const perms = ['㉠, ㉡, ㉢', '㉠, ㉢, ㉡', '㉡, ㉠, ㉢', '㉡, ㉢, ㉠', '㉢, ㉠, ㉡', '㉢, ㉡, ㉠'].filter(p => p !== correct);
        const svg = render('TPL_IMG_0124', { rects });
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(perms));
        return makeItem('1-1_4단원_기본1_Q13', 4, {
          stem: `그림의 세 물건(왼쪽부터 ㉠, ㉡, ㉢)을 가장 넓은 것부터 차례로 바르게 나열한 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `가장 넓은 것부터 차례로 나열하면 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { correct }
        });
      }
    },

    // [12] 1-1_4단원_기본1_Q14 (중 -> 5) 5개 조각 넓이 비교 (TPL_IMG_0140 활용)
    {
      sourceId: '1-1_4단원_기본1_Q14', unit: '4단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const counts = rng.shuffle([1, 2, 3, 4, 5]);
        const askMin = rng.int(0, 1) === 1;
        const target = askMin ? 1 : 5;
        const syms = ['㉠', '㉡', '㉢', '㉣', '㉤'];
        const ans = syms[counts.indexOf(target)];
        const word = askMin ? '가장 좁은' : '가장 넓은';
        const gridShape = (n, x0) => {
          let g = '';
          for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
            const idx = r * 3 + c;
            const on = idx < n;
            g += `<rect x="${x0 + c * 16}" y="${18 + r * 16}" width="16" height="16" fill="${on ? '#7dd3fc' : '#ffffff'}" stroke="#475569" stroke-width="1.2"/>`;
          }
          return g;
        };
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 76" width="360" height="76"><rect width="360" height="76" fill="#ffffff"/>` +
          counts.map((n, i) => {
            const x0 = 12 + i * 70;
            return gridShape(n, x0) + `<text x="${x0 + 24}" y="64" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="12" font-weight="700" fill="#1e293b">${syms[i]}</text>`;
          }).join('') + `</svg>`;
        return makeItem('1-1_4단원_기본1_Q14', 5, {
          stem: `오른쪽 5개의 색칠한 모양(왼쪽부터 ㉠, ㉡, ㉢, ㉣, ㉤) 중에서 ${word} 것의 기호를 쓰세요.`,
          answer: ans, answerType: 'short',
          solution: `칸 수를 세어 비교하면 ${word} 것은 ${target}칸인 ${ans}입니다.`,
          svg, params: { counts, askMin, ans }
        });
      }
    },

    // [13] 1-1_4단원_기본1_Q15 (상 -> 7) 색칠된 부분 넓이 비교 (가 vs 나)
    {
      sourceId: '1-1_4단원_기본1_Q15', unit: '4단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [a, b] = U.pickDistinctInts(rng, 2, 6, 2);
        const ans = a > b ? '가' : '나';
        const grid2 = (n, x0, lbl) => {
          let g = '';
          for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
            const on = (r * 3 + c) < n;
            g += `<rect x="${x0 + c * 22}" y="${16 + r * 22}" width="22" height="22" fill="${on ? '#86efac' : '#ffffff'}" stroke="#334155" stroke-width="1.4"/>`;
          }
          g += `<text x="${x0 + 33}" y="74" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-size="13" font-weight="700" fill="#1e293b">${lbl}</text>`;
          return g;
        };
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 86" width="210" height="86"><rect width="210" height="86" fill="#ffffff"/>` +
          grid2(a, 20, '가') + grid2(b, 124, '나') + `</svg>`;
        return makeItem('1-1_4단원_기본1_Q15', 7, {
          stem: `크기가 같은 모눈종이 가(왼쪽)와 나(오른쪽) 중에서 색칠된 부분의 넓이가 더 넓은 쪽은 어느 쪽인가요? (가 또는 나로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `색칠된 칸 수는 가가 ${a}칸, 나가 ${b}칸이므로 더 넓은 쪽은 ${ans}입니다.`,
          svg, params: { a, b, ans }
        });
      }
    },

    // [14] 1-1_4단원_기본1_Q16 (하 -> 2) TPL_IMG_0125 (물 더 많이 담을 수 있는 컵)
    {
      sourceId: '1-1_4단원_기본1_Q16', unit: '4단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const leftBig = rng.int(0, 1) === 1;
        const scales = leftBig ? [1, 0.62] : [0.62, 1];
        const ans = leftBig ? '왼쪽' : '오른쪽';
        const svg = render('TPL_IMG_0125', { scales, fill: '#eff6ff', stroke: '#64748b' });
        return makeItem('1-1_4단원_기본1_Q16', 2, {
          stem: `그림의 두 컵 중에서 물을 더 많이 담을 수 있는 쪽은 어느 쪽인가요? (왼쪽 또는 오른쪽으로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `크기가 더 큰 ${ans} 컵에 물을 더 많이 담을 수 있습니다.`,
          svg, params: { leftBig, ans }
        });
      }
    },

    // [15] 1-1_4단원_기본1_Q17 (중 -> 4) TPL_IMG_0126 (물병·주전자·컵 양 비교)
    {
      sourceId: '1-1_4단원_기본1_Q17', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const order = rng.shuffle(['bottle', 'kettle', 'cup']);
        const cap = { kettle: 3, bottle: 2, cup: 1 };
        const syms = ['㉠', '㉡', '㉢'];
        const [i1, i2] = rng.sample([0, 1, 2], 2);
        const ans = cap[order[i1]] > cap[order[i2]] ? '많습니다' : '적습니다';
        const svg = render('TPL_IMG_0126', { order });
        return makeItem('1-1_4단원_기본1_Q17', 4, {
          stem: `그림(왼쪽부터 ㉠, ㉡, ㉢)을 보고 빈칸에 알맞은 말을 쓰세요. (많습니다 또는 적습니다)\n[ ${syms[i1]}은(는) ${syms[i2]}보다 담을 수 있는 물의 양이 더 (        ). ]`,
          answer: ans, answerType: 'short',
          solution: `주전자 > 물병 > 컵 순서로 물을 많이 담을 수 있으므로 ${syms[i1]}은(는) ${syms[i2]}보다 더 ${ans}.`,
          svg, params: { order, i1, i2, ans }
        });
      }
    },

    // [16] 1-1_4단원_기본1_Q18 (중 -> 5) TPL_IMG_0126 (담을 수 있는 양 순서 객관식)
    {
      sourceId: '1-1_4단원_기본1_Q18', unit: '4단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const order = rng.shuffle(['bottle', 'kettle', 'cup']);
        const cap = { kettle: 3, bottle: 2, cup: 1 };
        const syms = ['㉠', '㉡', '㉢'];
        const sorted = order.map((k, i) => ({ sym: syms[i], v: cap[k] })).sort((a, b) => b.v - a.v);
        const correct = sorted.map(x => x.sym).join(', ');
        const perms = ['㉠, ㉡, ㉢', '㉠, ㉢, ㉡', '㉡, ㉠, ㉢', '㉡, ㉢, ㉠', '㉢, ㉠, ㉡', '㉢, ㉡, ㉠'].filter(p => p !== correct);
        const svg = render('TPL_IMG_0126', { order });
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(perms));
        return makeItem('1-1_4단원_기본1_Q18', 5, {
          stem: `그림(왼쪽부터 ㉠, ㉡, ㉢)에서 담을 수 있는 물의 양이 가장 많은 것부터 차례로 바르게 쓴 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `주전자 > 물병 > 컵 순서이므로 많은 것부터 쓰면 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { order, correct }
        });
      }
    },

    // [17] 1-1_4단원_기본1_Q19 (중 -> 4) TPL_IMG_0127 (세 통에 담긴 물의 양 비교)
    {
      sourceId: '1-1_4단원_기본1_Q19', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const ratios = rng.shuffle([0.28, 0.58, 0.86]);
        const syms = ['㉠', '㉡', '㉢'];
        const askMax = rng.int(0, 1) === 1;
        const target = askMax ? 0.86 : 0.28;
        const ans = syms[ratios.indexOf(target)];
        const word = askMax ? '가장 많이' : '가장 적게';
        const svg = render('TPL_IMG_0127', {
          beakers: ratios.map((r, i) => ({ label: syms[i], fillRatio: r })),
          liquidColor: '파랑'
        });
        return makeItem('1-1_4단원_기본1_Q19', 4, {
          stem: `세 통에 담긴 물의 양을 비교하여 ${word} 담긴 통의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `물의 높이를 비교하면 ${word} 담긴 통은 ${ans}입니다.`,
          svg, params: { ratios, askMax, ans }
        });
      }
    },

    // [18] 1-1_4단원_기본1_Q20 (상 -> 8) TPL_IMG_0128 + TPL_IMG_0129 (가장 적은 횟수로 채울 수 있는 컵 = 가장 큰 컵)
    {
      sourceId: '1-1_4단원_기본1_Q20', unit: '4단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const sizes = rng.shuffle([
          { w: 44, h: 48, r: 0.75, rank: 5 },
          { w: 34, h: 36, r: 0.68, rank: 4 },
          { w: 28, h: 31, r: 0.65, rank: 3 },
          { w: 23, h: 26, r: 0.62, rank: 2 },
          { w: 17, h: 20, r: 0.60, rank: 1 }
        ]);
        const coords = [[50, 50], [135, 50], [215, 50], [90, 118], [180, 118]];
        const cups = sizes.map((s, i) => ({ x: coords[i][0], y: coords[i][1], w: s.w, h: s.h, r: s.r }));
        const maxIdx = sizes.findIndex(s => s.rank === 5);
        const svg = compose([render('TPL_IMG_0128', { color: '#3b82f6', rimColor: '#1d4ed8' }), render('TPL_IMG_0129', { cups })],
          { cols: 2, gap: 12, pad: 8, targetH: 108, box: true, labels: ['양동이', '컵 ①~⑤ (윗줄 ①②③, 아랫줄 ④⑤)'] });
        const mcq = U.makeOrderedMCQ(['컵 ①', '컵 ②', '컵 ③', '컵 ④', '컵 ⑤'], maxIdx);
        return makeItem('1-1_4단원_기본1_Q20', 8, {
          stem: `컵을 이용하여 양동이에 물을 가득 채우려고 합니다. 가장 적은 횟수로 채울 수 있는 컵은 어느 것인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `가장 큰 컵을 써야 가장 적은 횟수로 양동이를 채울 수 있으므로 정답은 ${mcq.answer}입니다.`,
          svg, params: { maxIdx }
        });
      }
    },

    // [19] 1-1_4단원_기본2_Q01 (하 -> 2) TPL_IMG_0130 + TPL_IMG_0131 (길이 바르게 비교한 것)
    {
      sourceId: '1-1_4단원_기본2_Q01', unit: '4단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const alignedFirst = rng.int(0, 1) === 0;
        const sGood = render('TPL_IMG_0131', { topLen: 112, midLen: 92, botLen: 112, rightAngled: false });
        const sBad = render('TPL_IMG_0130', {});
        const svgs = alignedFirst ? [sGood, sBad] : [sBad, sGood];
        const ans = alignedFirst ? '㉠' : '㉡';
        const svg = compose(svgs, { cols: 2, gap: 14, pad: 8, targetH: 90, box: true, labels: ['㉠', '㉡'] });
        return makeItem('1-1_4단원_기본2_Q01', 2, {
          stem: `막대를 곧게 펴고 한쪽 끝을 맞추어 길이를 바르게 비교한 쪽의 기호를 쓰세요. (㉠ 또는 ㉡)`,
          answer: ans, answerType: 'short',
          solution: `길이를 비교할 때는 막대를 곧게 펴고 한쪽 끝을 맞추어야 합니다. 따라서 정답은 ${ans}입니다.`,
          svg, params: { alignedFirst, ans }
        });
      }
    },

    // [20] 1-1_4단원_기본2_Q02 (중 -> 4) TPL_IMG_0132 (5개 학용품 중 가장 긴/짧은 것)
    {
      sourceId: '1-1_4단원_기본2_Q02', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const lens = rng.shuffle([38, 56, 78, 118, 148]);
        const base = [
          { name: '가위', kind: 'scissors' },
          { name: '연필', kind: 'pencil' },
          { name: '클립', kind: 'clip' },
          { name: '딱풀', kind: 'glue' },
          { name: '지우개', kind: 'eraser' }
        ];
        const items = base.map((b, i) => ({ ...b, len: lens[i] }));
        const askLong = rng.int(0, 1) === 1;
        const targetLen = askLong ? 148 : 38;
        const ansIdx = items.findIndex(it => it.len === targetLen);
        const word = askLong ? '가장 긴' : '가장 짧은';
        const svg = render('TPL_IMG_0132', { items });
        const mcq = U.makeOrderedMCQ(items.map(it => it.name), ansIdx);
        return makeItem('1-1_4단원_기본2_Q02', 4, {
          stem: `그림의 학용품 중에서 ${word} 물건은 어느 것인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `길이를 비교하면 ${word} 물건은 ${items[ansIdx].name}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { askLong, ans: items[ansIdx].name }
        });
      }
    },

    // [21] 1-1_4단원_기본2_Q03 (중 -> 5) TPL_IMG_0132 (특정 학용품보다 짧은 물건 개수)
    {
      sourceId: '1-1_4단원_기본2_Q03', unit: '4단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const lens = rng.shuffle([38, 56, 80, 116, 146]);
        const base = [
          { name: '가위', kind: 'scissors' },
          { name: '연필', kind: 'pencil' },
          { name: '클립', kind: 'clip' },
          { name: '딱풀', kind: 'glue' },
          { name: '지우개', kind: 'eraser' }
        ];
        const items = base.map((b, i) => ({ ...b, len: lens[i] }));
        const refIdx = rng.int(0, 4);
        const ref = items[refIdx];
        const shorterCount = items.filter(it => it.len < ref.len).length;
        const svg = render('TPL_IMG_0132', { items });
        const mcq = U.makeOrderedMCQ(['0개', '1개', '2개', '3개', '4개'], shorterCount);
        return makeItem('1-1_4단원_기본2_Q03', 5, {
          stem: `그림에서 ${ref.name}보다 짧은 물건은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${ref.name}보다 길이가 짧은 물건은 모두 ${shorterCount}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { ref: ref.name, shorterCount }
        });
      }
    },

    // [22] 1-1_4단원_기본2_Q04 (하 -> 1) TPL_IMG_0133 (A_테마교체: 가로등/스탠드 높이)
    {
      sourceId: '1-1_4단원_기본2_Q04', unit: '4단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const leftTall = rng.int(0, 1) === 1;
        const svg = render('TPL_IMG_0133', { leftH: leftTall ? 102 : 40, rightH: leftTall ? 40 : 102, theme: 'lamp' });
        const askHigh = rng.int(0, 1) === 1;
        const ans = askHigh ? (leftTall ? '왼쪽' : '오른쪽') : (leftTall ? '오른쪽' : '왼쪽');
        const word = askHigh ? '높은' : '낮은';
        return makeItem('1-1_4단원_기본2_Q04', 1, {
          stem: `그림의 두 스탠드 중에서 더 ${word} 쪽은 어느 쪽인가요? (왼쪽 또는 오른쪽으로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `높이를 비교하면 더 ${word} 스탠드는 ${ans}에 있습니다.`,
          svg, params: { leftTall, askHigh, ans }
        });
      }
    },

    // [23] 1-1_4단원_기본2_Q05 (중 -> 4) TPL_IMG_0134 (세 사람 키 순서)
    {
      sourceId: '1-1_4단원_기본2_Q05', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const heights = rng.shuffle([70, 86, 104]);
        const syms = ['㉠', '㉡', '㉢'];
        const sorted = heights.map((h, i) => ({ sym: syms[i], h })).sort((a, b) => b.h - a.h);
        const correct = sorted.map(x => x.sym).join(', ');
        const perms = ['㉠, ㉡, ㉢', '㉠, ㉢, ㉡', '㉡, ㉠, ㉢', '㉡, ㉢, ㉠', '㉢, ㉠, ㉡', '㉢, ㉡, ㉠'].filter(p => p !== correct);
        const svg = render('TPL_IMG_0134', { heights, colors: ['#f472b6', '#60a5fa', '#a78bfa'] });
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(perms));
        return makeItem('1-1_4단원_기본2_Q05', 4, {
          stem: `그림의 세 사람(왼쪽부터 ㉠, ㉡, ㉢)을 키가 가장 큰 사람부터 차례로 바르게 나열한 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `키가 큰 순서대로 쓰면 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { heights, correct }
        });
      }
    },

    // [24] 1-1_4단원_기본2_Q06 (상 -> 7) TPL_IMG_0135 (필통·가위·지우개 가장 긴 것)
    {
      sourceId: '1-1_4단원_기본2_Q06', unit: '4단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const sh = rng.shuffle([
          { kind: 'case', name: '필통', len: 106 },
          { kind: 'scissors', name: '가위', len: 76 },
          { kind: 'eraser', name: '지우개', len: 34 }
        ]);
        const svg = render('TPL_IMG_0135', { items: sh.map(x => ({ kind: x.kind, len: x.len })) });
        return makeItem('1-1_4단원_기본2_Q06', 7, {
          stem: `${U.josa(name, '은/는')} 필통 속에 가위와 지우개를 모두 넣으려고 합니다. 세 물건 중 가장 길어야 하는 것은 무엇인가요? (필통, 가위, 지우개 중 하나)`,
          answer: '필통', answerType: 'short',
          solution: `가위와 지우개가 모두 들어가려면 필통이 가장 길어야 합니다.`,
          svg, params: { name, order: sh.map(x => x.name) }
        });
      }
    },

    // [25] 1-1_4단원_기본2_Q07 (하 -> 2) TPL_IMG_0136 (더 무거운 것)
    {
      sourceId: '1-1_4단원_기본2_Q07', unit: '4단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const askHeavy = rng.int(0, 1) === 1;
        const ans = askHeavy ? '왼쪽' : '오른쪽';
        const word = askHeavy ? '무거운' : '가벼운';
        const svg = render('TPL_IMG_0136', { leftColor: '#94a3b8', rightColor: '#cbd5e1' });
        return makeItem('1-1_4단원_기본2_Q07', 2, {
          stem: `그림의 두 물건 중에서 더 ${word} 쪽은 어느 쪽인가요? (왼쪽 또는 오른쪽으로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `왼쪽 물건이 더 크고 무거우므로 더 ${word} 쪽은 ${ans}입니다.`,
          svg, params: { askHeavy, ans }
        });
      }
    },

    // [26] 1-1_4단원_기본2_Q08 (중 -> 4) TPL_IMG_0137 (양팔저울 기울기)
    {
      sourceId: '1-1_4단원_기본2_Q08', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const tilt = rng.pick(['left', 'right']);
        const askLight = rng.int(0, 1) === 1;
        const ans = askLight ? (tilt === 'left' ? '오른쪽' : '왼쪽') : (tilt === 'left' ? '왼쪽' : '오른쪽');
        const word = askLight ? '가벼운' : '무거운';
        const svg = render('TPL_IMG_0137', { tilt, leftColor: '#ef4444', rightColor: '#78350f' });
        return makeItem('1-1_4단원_기본2_Q08', 4, {
          stem: `그림의 양팔저울을 보고 더 ${word} 쪽은 어느 쪽인가요? (왼쪽 또는 오른쪽으로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `저울이 ${tilt === 'left' ? '왼쪽' : '오른쪽'}으로 내려갔으므로 더 ${word} 쪽은 ${ans}입니다.`,
          svg, params: { tilt, askLight, ans }
        });
      }
    },

    // [27] 1-1_4단원_기본2_Q09 (중 -> 5) TPL_IMG_0138 (A_테마교체: 실로폰·트라이앵글·큰북)
    {
      sourceId: '1-1_4단원_기본2_Q09', unit: '4단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const items = rng.shuffle([
          { kind: 'xylophone', label: '실로폰' },
          { kind: 'triangle', label: '트라이앵글' },
          { kind: 'drum', label: '큰북' }
        ]);
        const svg = render('TPL_IMG_0138', { items });
        const mcq = U.makeMCQ(rng, '큰북, 트라이앵글', [
          '트라이앵글, 큰북',
          '실로폰, 트라이앵글',
          '큰북, 실로폰',
          '실로폰, 큰북'
        ]);
        return makeItem('1-1_4단원_기본2_Q09', 5, {
          stem: `그림의 세 악기 중에서 가장 무거운 것과 가장 가벼운 것을 차례로 바르게 짝지은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `가장 무거운 악기는 큰북이고 가장 가벼운 악기는 트라이앵글입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { order: items.map(x => x.label) }
        });
      }
    },

    // [28] 1-1_4단원_기본2_Q10 (상 -> 8) 세 사람의 대화 무게 추론
    {
      sourceId: '1-1_4단원_기본2_Q10', unit: '4단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [light, mid, heavy] = rng.sample(U.NAMES, 3);
        const askLight = rng.int(0, 1) === 1;
        const ans = askLight ? light : heavy;
        const word = askLight ? '가장 가벼운' : '가장 무거운';
        return makeItem('1-1_4단원_기본2_Q10', 8, {
          stem: `친구들의 이야기를 읽고 ${word} 사람의 이름을 쓰세요. (이름만 쓰세요)\n· ${light}: ${U.josa(mid, '은/는')} 나보다 더 무거워.\n· ${mid}: ${U.josa(heavy, '은/는')} 나보다 더 무거워.`,
          answer: ans, answerType: 'short',
          solution: `무거운 순서대로 쓰면 ${heavy} > ${mid} > ${light}이므로 ${word} 사람은 ${ans}입니다.`,
          params: { light, mid, heavy, askLight, ans }
        });
      }
    },

    // [29] 1-1_4단원_기본2_Q11 (하 -> 2) TPL_IMG_0139 (교과서 vs 모니터 넓이)
    {
      sourceId: '1-1_4단원_기본2_Q11', unit: '4단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const bookFirst = rng.int(0, 1) === 0;
        const [a, b, ans] = bookFirst ? ['교과서', '모니터', '좁습니다'] : ['모니터', '교과서', '넓습니다'];
        const svg = render('TPL_IMG_0139', { bookW: 38, bookH: 48, tvW: 112, tvH: 74 });
        return makeItem('1-1_4단원_기본2_Q11', 2, {
          stem: `그림을 보고 빈칸에 알맞은 말을 쓰세요. (넓습니다 또는 좁습니다)\n[ ${U.josa(a, '은/는')} ${b}보다 더 (        ). ]`,
          answer: ans, answerType: 'short',
          solution: `모니터가 교과서보다 넓으므로 ${U.josa(a, '은/는')} ${b}보다 더 ${ans}.`,
          svg, params: { a, b, ans }
        });
      }
    },

    // [30] 1-1_4단원_기본2_Q12 (중 -> 4) 밭의 채소 넓이 비교 (TPL_IMG_0140 활용)
    {
      sourceId: '1-1_4단원_기본2_Q12', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const vegs = ['오이', '토마토', '가지', '감자', '고추'];
        const areas = rng.shuffle([2, 3, 4, 5, 6]);
        const maxIdx = areas.indexOf(6);
        const ans = vegs[maxIdx];
        const svg = render('TPL_IMG_0140', { counts: [3, ...areas], fill: '#bbf7d0' });
        const listStr = vegs.map((v, i) => `${v}(${areas[i]}칸)`).join(', ');
        return makeItem('1-1_4단원_기본2_Q12', 4, {
          stem: `밭에 여러 가지 채소를 심었습니다. 심은 넓이가 가장 넓은 채소는 무엇인가요?\n[ ${listStr} ]`,
          answer: ans, answerType: 'short',
          solution: `각 채소가 차지한 칸 수를 비교하면 6칸인 ${ans}의 넓이가 가장 넓습니다.`,
          svg: '', params: { vegs, areas, ans }
        });
      }
    },

    // [31] 1-1_4단원_기본2_Q13 (중 -> 5) TPL_IMG_0140 (기준 모양보다 더 넓은 것 개수)
    {
      sourceId: '1-1_4단원_기본2_Q13', unit: '4단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const ref = rng.int(2, 3);
        const ans = rng.int(1, 4);
        const others = [];
        for (let i = 0; i < ans; i++) others.push(rng.int(ref + 1, 6));
        for (let i = ans; i < 5; i++) others.push(rng.int(1, ref));
        const counts = [ref, ...rng.shuffle(others)];
        const svg = render('TPL_IMG_0140', { counts, fill: '#e2e8f0' });
        const mcq = U.makeOrderedMCQ(['1개', '2개', '3개', '4개', '5개'], ans - 1);
        return makeItem('1-1_4단원_기본2_Q13', 5, {
          stem: `맨 왼쪽 모양(${ref}칸)보다 색칠한 부분이 더 넓은 모양은 오른쪽 5개 중 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${ref}칸보다 칸 수가 많은 모양은 모두 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { ref, counts, ans }
        });
      }
    },

    // [32] 1-1_4단원_기본2_Q14 (상 -> 7) 대화 보고 가장 넓은 물건 추론
    {
      sourceId: '1-1_4단원_기본2_Q14', unit: '4단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2, n3, n4] = rng.sample(U.NAMES, 4);
        const sets = [
          { big: '도화지', mid: '손수건', small: '공책' },
          { big: '신문지', mid: '스케치북', small: '수첩' },
          { big: '식탁보', mid: '색종이', small: '우표' }
        ];
        const s = rng.pick(sets);
        return makeItem('1-1_4단원_기본2_Q14', 7, {
          stem: `대화를 읽고 넓이가 가장 넓은 물건을 쓰세요.\n· ${n1}: 가장 넓은 것은 ${s.mid}이지?\n· ${n2}: 아니, ${s.big}의 넓이가 더 넓어.\n· ${n3}: 그럼 ${U.josa(s.small, '은/는')} ${s.mid}보다 넓어?\n· ${n4}: 아니, ${s.small}의 넓이는 더 좁아.`,
          answer: s.big, answerType: 'short',
          solution: `넓이 순서는 ${s.big} > ${s.mid} > ${s.small}이므로 가장 넓은 물건은 ${s.big}입니다.`,
          params: { s }
        });
      }
    },

    // [33] 1-1_4단원_기본2_Q15 (상 -> 7) 대화 보고 가장 좁은 물건 추론
    {
      sourceId: '1-1_4단원_기본2_Q15', unit: '4단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2, n3, n4] = rng.sample(U.NAMES, 4);
        const sets = [
          { big: '도화지', mid: '손수건', small: '공책' },
          { big: '신문지', mid: '스케치북', small: '수첩' },
          { big: '식탁보', mid: '색종이', small: '우표' }
        ];
        const s = rng.pick(sets);
        return makeItem('1-1_4단원_기본2_Q15', 7, {
          stem: `대화를 읽고 ${s.mid}, ${s.big}, ${s.small} 중에서 넓이가 가장 좁은 물건을 쓰세요.\n· ${n1}: 가장 넓은 것은 ${s.mid}이지?\n· ${n2}: 아니, ${s.big}의 넓이가 더 넓어.\n· ${n3}: 그럼 ${U.josa(s.small, '은/는')} ${s.mid}보다 넓어?\n· ${n4}: 아니, ${s.small}의 넓이는 더 좁아.`,
          answer: s.small, answerType: 'short',
          solution: `넓이 순서는 ${s.big} > ${s.mid} > ${s.small}이므로 가장 좁은 물건은 ${s.small}입니다.`,
          params: { s }
        });
      }
    },

    // [34] 1-1_4단원_기본2_Q16 (하 -> 2) TPL_IMG_0141 (A_테마교체: 작은 병 vs 큰 병)
    {
      sourceId: '1-1_4단원_기본2_Q16', unit: '4단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const swap = rng.int(0, 1) === 1; // swap=false -> right is large; swap=true -> left is large
        const ans = swap ? '왼쪽' : '오른쪽';
        const svg = render('TPL_IMG_0141', { smallColor: '#fde68a', largeColor: '#38bdf8', swap });
        return makeItem('1-1_4단원_기본2_Q16', 2, {
          stem: `그림의 두 병 중에서 음료수를 더 많이 담을 수 있는 쪽은 어느 쪽인가요? (왼쪽 또는 오른쪽으로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `더 큰 ${ans} 병에 음료수를 더 많이 담을 수 있습니다.`,
          svg, params: { swap, ans }
        });
      }
    },

    // [35] 1-1_4단원_기본2_Q17 (하 -> 2) TPL_IMG_0142 (물이 더 많이 담긴 컵)
    {
      sourceId: '1-1_4단원_기본2_Q17', unit: '4단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const leftMore = rng.int(0, 1) === 1;
        const levels = leftMore ? [0.72, 0.34] : [0.34, 0.72];
        const ans = leftMore ? '왼쪽' : '오른쪽';
        const svg = render('TPL_IMG_0142', { levels, color: '#60a5fa' });
        return makeItem('1-1_4단원_기본2_Q17', 2, {
          stem: `그림에서 물이 더 많이 담긴 컵은 어느 쪽인가요? (왼쪽 또는 오른쪽으로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `물의 높이가 더 높은 ${ans} 컵에 물이 더 많이 담겨 있습니다.`,
          svg, params: { leftMore, ans }
        });
      }
    },

    // [36] 1-1_4단원_기본2_Q18 (중 -> 5) TPL_IMG_0143 (가장 많이/적게 담긴 것 짝)
    {
      sourceId: '1-1_4단원_기본2_Q18', unit: '4단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const ratios = rng.shuffle([0.24, 0.54, 0.78]);
        const syms = ['㉠', '㉡', '㉢'];
        const maxSym = syms[ratios.indexOf(0.78)];
        const minSym = syms[ratios.indexOf(0.24)];
        const svg = render('TPL_IMG_0143', {
          beakers: ratios.map((r, i) => ({ label: syms[i], fillRatio: r })),
          liquidColor: '파랑'
        });
        const correct = `${maxSym}, ${minSym}`;
        const pairs = ['㉠, ㉡', '㉠, ㉢', '㉡, ㉠', '㉡, ㉢', '㉢, ㉠', '㉢, ㉡'].filter(p => p !== correct);
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_4단원_기본2_Q18', 5, {
          stem: `그림의 세 컵에서 물이 가장 많이 들어 있는 것과 가장 적게 들어 있는 것을 차례로 바르게 짝지은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `가장 많이 들어 있는 것은 ${maxSym}, 가장 적게 들어 있는 것은 ${minSym}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { ratios, maxSym, minSym }
        });
      }
    },

    // [37] 1-1_4단원_기본2_Q19 (중 -> 6) TPL_IMG_0144 (같은 컵으로 부어 비교)
    {
      sourceId: '1-1_4단원_기본2_Q19', unit: '4단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [a, b] = U.pickDistinctInts(rng, 3, 8, 2);
        const ans = a > b ? '가' : '나';
        const svg = render('TPL_IMG_0144', { boxColor: '#38bdf8', cylColor: '#bae6fd' });
        return makeItem('1-1_4단원_기본2_Q19', 6, {
          stem: `같은 컵으로 가 그릇에 ${a}컵, 나 그릇에 ${b}컵을 부었더니 가득 찼습니다. 물을 더 많이 담을 수 있는 그릇은 어느 것인가요? (가 또는 나로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `더 많은 컵(${Math.max(a, b)}컵)을 부어야 가득 차는 ${ans} 그릇에 물을 더 많이 담을 수 있습니다.`,
          svg, params: { a, b, ans }
        });
      }
    },

    // [38] 1-1_4단원_기본2_Q20 (상 -> 9) TPL_IMG_0145 (남은 양 보고 가장 많이 마신 사람 추론)
    {
      sourceId: '1-1_4단원_기본2_Q20', unit: '4단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2, n3] = rng.sample(U.NAMES, 3);
        const ratios = rng.shuffle([0.22, 0.48, 0.74]);
        const cups = [
          { name: n1, fillRatio: ratios[0] },
          { name: n2, fillRatio: ratios[1] },
          { name: n3, fillRatio: ratios[2] }
        ];
        const minIdx = ratios.indexOf(0.22);
        const ans = cups[minIdx].name;
        const svg = render('TPL_IMG_0145', { cups, liquidColor: '#fb923c' });
        return makeItem('1-1_4단원_기본2_Q20', 9, {
          stem: `똑같은 양의 주스가 담긴 컵이 있었습니다. 세 사람이 각각 마시고 남은 주스의 양이 그림과 같을 때, 가장 많이 마신 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `남은 주스의 양이 가장 적은 사람이 가장 많이 마신 것이므로 정답은 ${ans}입니다.`,
          svg, params: { cups, ans }
        });
      }
    },

    // [39] 1-1_4단원_기본3_Q01 (하 -> 3) TPL_IMG_0146 (지우개 vs 필통 길이)
    {
      sourceId: '1-1_4단원_기본3_Q01', unit: '4단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const eraserFirst = rng.int(0, 1) === 0;
        const [a, b, ans] = eraserFirst ? ['지우개', '필통', '짧습니다'] : ['필통', '지우개', '깁니다'];
        const svg = render('TPL_IMG_0146', { eraserW: 34, caseW: 112, caseColor: '#f472b6' });
        return makeItem('1-1_4단원_기본3_Q01', 3, {
          stem: `그림의 두 물건의 길이를 비교하여 빈칸에 알맞은 말을 쓰세요. (깁니다 또는 짧습니다)\n[ ${U.josa(a, '이/가')} ${b}보다 더 (        ). ]`,
          answer: ans, answerType: 'short',
          solution: `필통이 지우개보다 길므로 ${U.josa(a, '이/가')} ${b}보다 더 ${ans}.`,
          svg, params: { a, b, ans }
        });
      }
    },

    // [40] 1-1_4단원_기본3_Q02 (중 -> 6) TPL_IMG_0147 (꼬인 줄·직선·구불구불한 줄 비교)
    {
      sourceId: '1-1_4단원_기본3_Q02', unit: '4단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const span = rng.int(180, 210);
        const svg = render('TPL_IMG_0147', { span, color: '#1e293b' });
        const askShort = rng.int(0, 1) === 1;
        // TPL_IMG_0147 draws: top=coiled loop (longest), middle=straight line (shortest), bottom=wavy
        const ans = askShort ? '㉡' : '㉠';
        const word = askShort ? '가장 짧은' : '가장 긴';
        return makeItem('1-1_4단원_기본3_Q02', 6, {
          stem: `그림의 세 줄(위에서부터 ㉠, ㉡, ㉢)을 똑바로 폈을 때 ${word} 줄의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `양 끝 위치가 같으므로 곧게 뻗은 ㉡이 가장 짧고, 여러 번 감긴 ㉠이 가장 깁니다. 따라서 정답은 ${ans}입니다.`,
          svg, params: { span, askShort, ans }
        });
      }
    },

    // [41] 1-1_4단원_기본3_Q03 (중 -> 6) TPL_IMG_0148 + TPL_IMG_0149 (연필보다 더 긴 물건)
    {
      sourceId: '1-1_4단원_기본3_Q03', unit: '4단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const refCm = rng.int(7, 8);
        const glueW = rng.int(refCm + 2, 12);
        const items = [
          { kind: 'clip', x: 1, w: 2.2, name: '클립' },
          { kind: 'eraser', x: 4.5, w: 2.8, name: '지우개' },
          { kind: 'crayon', x: 8.5, w: 5.5, name: '크레파스' },
          { kind: 'glue', x: 0, w: glueW, name: '풀' }
        ];
        const pColor = rng.pick(['#3b82f6', '#10b981', '#f59e0b']);
        const svg = compose([render('TPL_IMG_0148', { length: refCm * 18, color: pColor }), render('TPL_IMG_0149', { items, maxCm: 16 })],
          { cols: 2, gap: 10, pad: 8, targetH: 100, box: true, labels: [`기준 연필(${refCm}cm)`, '물건들(㉠~㉣)'] });
        return makeItem('1-1_4단원_기본3_Q03', 6, {
          stem: `그림에서 기준 연필(${refCm}cm)보다 길이가 더 긴 물건의 기호를 쓰세요. (위에서부터 ㉠ 클립, ㉡ 지우개, ㉢ 크레파스, ㉣ 풀)`,
          answer: '㉣', answerType: 'short',
          solution: `자 눈금으로 길이를 비교하면 ${refCm}cm보다 긴 물건은 ${glueW}cm인 ㉣(풀)입니다.`,
          svg, params: { refCm, glueW, ans: '㉣' }
        });
      }
    },

    // [42] 1-1_4단원_기본3_Q04 (하 -> 3) TPL_IMG_0150 (A_테마교체: 볼링공/비치볼 또는 쇠구슬/깃털)
    {
      sourceId: '1-1_4단원_기본3_Q04', unit: '4단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const mode = rng.int(0, 1);
        const leftItem = mode === 0 ? 'bowling' : 'marble';
        const rightItem = mode === 0 ? 'beachball' : 'feather';
        const leftName = mode === 0 ? '볼링공' : '쇠구슬';
        const rightName = mode === 0 ? '비치볼' : '깃털';
        const askHeavy = rng.int(0, 1) === 1;
        const ans = askHeavy ? leftName : rightName;
        const word = askHeavy ? '무거운' : '가벼운';
        const svg = render('TPL_IMG_0150', { leftItem, rightItem });
        return makeItem('1-1_4단원_기본3_Q04', 3, {
          stem: `그림의 ${U.josa(leftName, '과/와')} ${rightName} 중에서 더 ${word} 것은 무엇인가요? (${leftName} 또는 ${rightName}로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `${U.josa(leftName, '이/가')} ${rightName}보다 무거우므로 더 ${word} 것은 ${ans}입니다.`,
          svg, params: { mode, askHeavy, ans }
        });
      }
    },

    // [43] 1-1_4단원_기본3_Q05 (상 -> 8) TPL_IMG_0151 (시소 연쇄 추론)
    {
      sourceId: '1-1_4단원_기본3_Q05', unit: '4단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [heavy, mid, light] = rng.sample(U.NAMES, 3);
        const seesaws = [
          { left: mid, right: light, tilt: 'left' },
          { left: heavy, right: mid, tilt: 'left' }
        ];
        const askHeavy = rng.int(0, 1) === 1;
        const ans = askHeavy ? heavy : light;
        const word = askHeavy ? '가장 무거운' : '가장 가벼운';
        const svg = render('TPL_IMG_0151', { seesaws });
        return makeItem('1-1_4단원_기본3_Q05', 8, {
          stem: `그림의 두 시소를 보고 ${word} 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `첫째 시소에서 ${mid} > ${light}, 둘째 시소에서 ${heavy} > ${mid}이므로 ${heavy} > ${mid} > ${light}입니다. 따라서 ${word} 사람은 ${ans}입니다.`,
          svg, params: { heavy, mid, light, askHeavy, ans }
        });
      }
    },

    // [44] 1-1_4단원_기본3_Q06 (하 -> 3) TPL_IMG_0152 (더 넓은 쪽)
    {
      sourceId: '1-1_4단원_기본3_Q06', unit: '4단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const rightBig = rng.int(0, 1) === 1;
        const svg = render('TPL_IMG_0152', {
          leftW: rightBig ? 44 : 96, leftH: rightBig ? 54 : 68,
          rightW: rightBig ? 96 : 44, rightH: rightBig ? 68 : 54,
          sketchSide: rightBig ? 'right' : 'left'
        });
        const ans = rightBig ? '오른쪽' : '왼쪽';
        return makeItem('1-1_4단원_기본3_Q06', 3, {
          stem: `그림의 두 종이 중에서 더 넓은 쪽은 어느 쪽인가요? (왼쪽 또는 오른쪽으로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `크기를 비교하면 ${ans} 종이가 더 넓습니다.`,
          svg, params: { rightBig, ans }
        });
      }
    },

    // [45] 1-1_4단원_기본3_Q07 (중 -> 4) TPL_IMG_0153 (우표·공책·색종이 넓이)
    {
      sourceId: '1-1_4단원_기본3_Q07', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const rects = rng.shuffle([
          { w: 18, h: 22, fill: '#f1f5f9', stroke: '#64748b', kind: 'stamp' },
          { w: 44, h: 62, fill: '#fde047', stroke: '#1e293b', kind: 'book' },
          { w: 40, h: 40, fill: '#bef264', stroke: '#4d7c0f', kind: 'note' }
        ]);
        const askMin = rng.int(0, 1) === 1;
        const ans = askMin ? '우표' : '공책';
        const word = askMin ? '가장 좁은' : '가장 넓은';
        const svg = render('TPL_IMG_0153', { rects });
        return makeItem('1-1_4단원_기본3_Q07', 4, {
          stem: `그림의 우표, 공책, 색종이 중에서 ${word} 것은 어느 것인가요? (우표, 공책, 색종이 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `넓이는 공책 > 색종이 > 우표 순서이므로 ${word} 것은 ${ans}입니다.`,
          svg, params: { askMin, ans }
        });
      }
    },

    // [46] 1-1_4단원_기본3_Q08 (중 -> 6) TPL_IMG_0154 (모눈 도형 5개 중 둘째로 넓은 것)
    {
      sourceId: '1-1_4단원_기본3_Q08', unit: '4단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const bank = [
          { cells: [[0,0],[0,1],[0,2]], area: 3 },
          { cells: [[0,0],[1,0],[0,1],[1,1]], area: 4 },
          { cells: [[0,0],[2,0],[0,1],[1,1],[2,1]], area: 5 },
          { cells: [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]], area: 6 },
          { cells: [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[1,2]], area: 7 }
        ];
        const sh = rng.shuffle(bank);
        const secondIdx = sh.findIndex(x => x.area === 6);
        const svg = render('TPL_IMG_0154', { shapes: sh.map(x => x.cells), fill: '#e0f2fe' });
        const mcq = U.makeOrderedMCQ(['모양 ①', '모양 ②', '모양 ③', '모양 ④', '모양 ⑤'], secondIdx);
        return makeItem('1-1_4단원_기본3_Q08', 6, {
          stem: `그림의 다섯 모양(왼쪽부터 ①~⑤) 중에서 둘째로 넓은 것은 어느 것인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `칸 수를 세어 보면 가장 넓은 것은 7칸, 둘째로 넓은 것은 6칸인 ${mcq.answer}입니다.`,
          svg, params: { areas: sh.map(x => x.area), secondIdx }
        });
      }
    },

    // [47] 1-1_4단원_기본3_Q09 (중 -> 4) TPL_IMG_0155 (컵 두 개 물의 양 비교)
    {
      sourceId: '1-1_4단원_기본3_Q09', unit: '4단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const leftMore = rng.int(0, 1) === 1;
        const levels = leftMore ? [0.70, 0.32] : [0.32, 0.70];
        const svg = render('TPL_IMG_0155', { levels, color: '#7dd3fc' });
        const ans = leftMore ? '많습니다' : '적습니다';
        return makeItem('1-1_4단원_기본3_Q09', 4, {
          stem: `그림을 보고 빈칸에 알맞은 말을 쓰세요. (많습니다 또는 적습니다)\n[ 왼쪽 컵은 오른쪽 컵보다 물의 양이 더 (        ). ]`,
          answer: ans, answerType: 'short',
          solution: `왼쪽 컵의 물 높이가 더 ${leftMore ? '높으므로' : '낮으므로'} 물의 양이 더 ${ans}.`,
          svg, params: { leftMore, ans }
        });
      }
    },

    // [48] 1-1_4단원_기본3_Q10 (상 -> 8) TPL_IMG_0156 (병 3개 담을 수 있는 양 순서)
    {
      sourceId: '1-1_4단원_기본3_Q10', unit: '4단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pool = [
          { w: 44, h: 66, vol: 3 },
          { w: 34, h: 58, vol: 2 },
          { w: 22, h: 48, vol: 1 }
        ];
        const bottles = rng.shuffle(pool);
        const syms = ['㉠', '㉡', '㉢'];
        const sorted = bottles.map((b, i) => ({ sym: syms[i], v: b.vol })).sort((a, b) => a.v - b.v);
        const correct = sorted.map(x => x.sym).join(', ');
        const perms = ['㉠, ㉡, ㉢', '㉠, ㉢, ㉡', '㉡, ㉠, ㉢', '㉡, ㉢, ㉠', '㉢, ㉠, ㉡', '㉢, ㉡, ㉠'].filter(p => p !== correct);
        const svg = render('TPL_IMG_0156', { bottles, fill: '#e0f2fe' });
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(perms));
        return makeItem('1-1_4단원_기본3_Q10', 8, {
          stem: `그림의 세 병(왼쪽부터 ㉠, ㉡, ㉢)을 담을 수 있는 양이 가장 적은 것부터 차례로 바르게 쓴 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `가장 작은 병부터 차례로 쓰면 ${correct}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { correct }
        });
      }
    },

    // [49] 1-1_4단원_기본4_Q02 (중 -> 5) TPL_IMG_0157 (오른쪽 정렬 3막대 길이)
    {
      sourceId: '1-1_4단원_기본4_Q02', unit: '4단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const lengths = rng.shuffle([74, 148, 210]);
        const syms = ['㉠', '㉡', '㉢'];
        const ans = syms[lengths.indexOf(210)];
        const svg = render('TPL_IMG_0157', { lengths, align: 'right', color: '#cbd5e1' });
        return makeItem('1-1_4단원_기본4_Q02', 5, {
          stem: `그림의 세 막대(위에서부터 ㉠, ㉡, ㉢) 중에서 가장 긴 것의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 하나)`,
          answer: ans, answerType: 'short',
          solution: `오른쪽 끝을 맞추어 비교하면 가장 긴 막대는 ${ans}입니다.`,
          svg, params: { lengths, ans }
        });
      }
    },

    // [50] 1-1_4단원_기본4_Q03 (중 -> 6) TPL_IMG_0158 (두 쌍 키 비교 -> 가장 큰 사람)
    {
      sourceId: '1-1_4단원_기본4_Q03', unit: '4단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [tall, mid, short] = rng.sample(U.NAMES, 3);
        const pairs = [
          { n1: mid, h1: 74, n2: tall, h2: 90, c1: '#f472b6', c2: '#60a5fa' },
          { n1: mid, h1: 74, n2: short, h2: 60, c1: '#f472b6', c2: '#fbbf24' }
        ];
        const askTall = rng.int(0, 1) === 1;
        const ans = askTall ? tall : short;
        const word = askTall ? '가장 큰' : '가장 작은';
        const svg = render('TPL_IMG_0158', { pairs });
        return makeItem('1-1_4단원_기본4_Q03', 6, {
          stem: `그림을 보고 키가 ${word} 사람의 이름을 쓰세요. (이름만 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `키 순서는 ${tall} > ${mid} > ${short}이므로 키가 ${word} 사람은 ${ans}입니다.`,
          svg, params: { tall, mid, short, askTall, ans }
        });
      }
    },

    // [51] 1-1_4단원_기본4_Q04 (하 -> 3) TPL_IMG_0117 (A_테마교체: 킥보드 vs 트럭 무게)
    {
      sourceId: '1-1_4단원_기본4_Q04', unit: '4단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const scooterLeft = rng.int(0, 1) === 0;
        const svg = render('TPL_IMG_0117', {
          leftItem: scooterLeft ? 'scooter' : 'truck',
          rightItem: scooterLeft ? 'truck' : 'scooter'
        });
        const askLight = rng.int(0, 1) === 1;
        const ans = askLight ? '킥보드' : '트럭';
        const word = askLight ? '가벼운' : '무거운';
        return makeItem('1-1_4단원_기본4_Q04', 3, {
          stem: `그림의 킥보드와 트럭 중에서 더 ${word} 것은 무엇인가요? (킥보드 또는 트럭으로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `트럭이 킥보드보다 무거우므로 더 ${word} 것은 ${ans}입니다.`,
          svg, params: { scooterLeft, askLight, ans }
        });
      }
    },

    // [52] 1-1_4단원_기본4_Q05 (상 -> 9) 두 문장 무게 추론
    {
      sourceId: '1-1_4단원_기본4_Q05', unit: '4단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [heavy, mid, light] = rng.sample(U.NAMES, 3);
        const askHeavy = rng.int(0, 1) === 1;
        const ans = askHeavy ? heavy : light;
        const word = askHeavy ? '가장 무거운' : '가장 가벼운';
        return makeItem('1-1_4단원_기본4_Q05', 9, {
          stem: `다음 설명을 보고 ${word} 사람의 이름을 쓰세요. (이름만 쓰세요)\n· ${U.josa(mid, '은/는')} ${light}보다 더 무겁습니다.\n· ${U.josa(mid, '은/는')} ${heavy}보다 더 가볍습니다.`,
          answer: ans, answerType: 'short',
          solution: `무게 순서는 ${heavy} > ${mid} > ${light}이므로 ${word} 사람은 ${ans}입니다.`,
          params: { heavy, mid, light, askHeavy, ans }
        });
      }
    },

    // [53] 1-1_4단원_기본4_Q06 (하 -> 3) TPL_IMG_0159 (칠판 vs 책 넓이)
    {
      sourceId: '1-1_4단원_기본4_Q06', unit: '4단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const askWide = rng.int(0, 1) === 1;
        const ans = askWide ? '칠판' : '책';
        const word = askWide ? '넓은' : '좁은';
        const svg = render('TPL_IMG_0159', { boardW: 118, boardH: 68, bookW: 26, bookH: 34 });
        return makeItem('1-1_4단원_기본4_Q06', 3, {
          stem: `그림의 칠판과 책 중에서 더 ${word} 것은 무엇인가요? (칠판 또는 책으로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `칠판이 책보다 넓으므로 더 ${word} 것은 ${ans}입니다.`,
          svg, params: { askWide, ans }
        });
      }
    },

    // [54] 1-1_4단원_기본4_Q07 (중 -> 6) TPL_IMG_0160 (원·타원·반원 중 가장 넓은 모양)
    {
      sourceId: '1-1_4단원_기본4_Q07', unit: '4단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const scales = rng.shuffle([26, 11, 18]);
        const maxIdx = scales.indexOf(26);
        const svg = render('TPL_IMG_0160', { scales, ellipseRx: 12, ellipseRy: 22, semiR: 15 });
        const mcq = U.makeOrderedMCQ(['모양 ①', '모양 ②', '모양 ③', '모양 ④', '모양 ⑤'], maxIdx);
        return makeItem('1-1_4단원_기본4_Q07', 6, {
          stem: `그림의 다섯 모양(왼쪽부터 ①~⑤) 중에서 넓이가 가장 넓은 모양을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `가장 큰 원(${mcq.answer})의 넓이가 가장 넓습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { scales, maxIdx }
        });
      }
    },

    // [55] 1-1_4단원_기본4_Q08 (중 -> 5) TPL_IMG_0161 (컵 vs 주전자 담을 수 있는 양)
    {
      sourceId: '1-1_4단원_기본4_Q08', unit: '4단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const askMore = rng.int(0, 1) === 1;
        const ans = askMore ? '주전자' : '컵';
        const word = askMore ? '많이' : '적게';
        const svg = render('TPL_IMG_0161', { cupScale: 0.7, kettleColor: rng.pick(['#ef4444', '#3b82f6', '#10b981']) });
        return makeItem('1-1_4단원_기본4_Q08', 5, {
          stem: `그림의 컵과 주전자 중에서 물을 더 ${word} 담을 수 있는 것은 무엇인가요? (컵 또는 주전자로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `주전자가 컵보다 크므로 물을 더 ${word} 담을 수 있는 것은 ${ans}입니다.`,
          svg, params: { askMore, ans }
        });
      }
    },

    // [56] 1-1_4단원_기본4_Q09 (중 -> 6) TPL_IMG_0162 (세 컵 중 가장 많이/적게 담긴 것 짝)
    {
      sourceId: '1-1_4단원_기본4_Q09', unit: '4단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const levels = rng.shuffle([0.28, 0.52, 0.78]);
        const syms = ['㉠', '㉡', '㉢'];
        const maxS = syms[levels.indexOf(0.78)];
        const minS = syms[levels.indexOf(0.28)];
        const svg = render('TPL_IMG_0162', { levels, color: '#7dd3fc' });
        const correct = `${maxS}, ${minS}`;
        const pairs = ['㉠, ㉡', '㉠, ㉢', '㉡, ㉠', '㉡, ㉢', '㉢, ㉠', '㉢, ㉡'].filter(p => p !== correct);
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(pairs));
        return makeItem('1-1_4단원_기본4_Q09', 6, {
          stem: `그림의 세 컵(왼쪽부터 ㉠, ㉡, ㉢) 중에서 담긴 물의 양이 가장 많은 것과 가장 적은 것을 차례로 바르게 짝지은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `가장 많이 담긴 것은 ${maxS}, 가장 적게 담긴 것은 ${minS}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { levels, maxS, minS }
        });
      }
    },

    // [57] 1-1_4단원_기본4_Q10 (상 -> 9) TPL_IMG_0163 (컵 횟수로 그릇 용량 비교)
    {
      sourceId: '1-1_4단원_기본4_Q10', unit: '4단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [a, b] = U.pickDistinctInts(rng, 2, 7, 2);
        const askMore = rng.int(0, 1) === 1;
        const ans = askMore ? (a > b ? '가' : '나') : (a < b ? '가' : '나');
        const word = askMore ? '많은' : '적은';
        const svg = render('TPL_IMG_0163', { fill: '#e0f2fe', handle: true });
        return makeItem('1-1_4단원_기본4_Q10', 9, {
          stem: `그림의 컵으로 그릇에 물을 가득 채우는 데 가 그릇은 ${a}컵, 나 그릇은 ${b}컵이 필요했습니다. 담을 수 있는 양이 더 ${word} 그릇은 어느 것인가요? (가 또는 나로 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `가 그릇은 ${a}컵, 나 그릇은 ${b}컵이 들어갔으므로 담을 수 있는 양이 더 ${word} 그릇은 ${ans}입니다.`,
          svg, params: { a, b, askMore, ans }
        });
      }
    }
  ];

  root.UNIT4_GENERATORS = GENERATORS;
  if (typeof module === 'object' && module && module.exports) {
    module.exports = GENERATORS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);


;

/* Unit 5 (1-1 5단원: 50까지의 수) - 57 Dynamic Problem Generators */
(function (root) {
  'use strict';

  const U = root.GEN_UTILS || (typeof require === 'function' ? require('./gen_utils.js') : null);
  const PT_RT = root.PT_RUNTIME || (typeof require === 'function' ? require('./pt_bundle_1-1.js') : null);

  function render(tplId, params) { return PT_RT.renderTemplate(tplId, params); }
  function compose(svgs, opts) { return PT_RT.composeSvgs(svgs, opts); }

  function makeItem(sourceId, difficulty, res) {
    return {
      stem: res.stem,
      choices: res.choices || null,
      answer: String(res.answer),
      answerType: res.answerType,
      solution: res.solution,
      svg: res.svg || null,
      difficulty: difficulty,
      unit: '5단원',
      sourceId: sourceId,
      params: res.params || {}
    };
  }

  const GENERATORS = [
    // [1] 1-1_5단원_기본1_Q01 (하 -> 1) 10 알아보기 (9보다 1 큰 수)
    {
      sourceId: '1-1_5단원_기본1_Q01', unit: '5단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const k = rng.int(1, 3);
        const base = 10 - k;
        return makeItem('1-1_5단원_기본1_Q01', 1, {
          stem: `★ ★ ★ ★ ★ ★ ★ ★ ★ ★\n${base}보다 ${k} 큰 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: '10', answerType: 'short',
          solution: `별은 모두 10개이며, ${base}보다 ${k} 큰 수는 10입니다.`,
          params: { base, k }
        });
      }
    },

    // [2] 1-1_5단원_기본1_Q02 (중 -> 4) 10을 나타내는 표현 중 다른 하나
    {
      sourceId: '1-1_5단원_기본1_Q02', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(2, 7);
        const wrong = rng.pick(['9보다 1 작은 수', '8보다 1 큰 수', '6과 3을 모은 수']);
        const rights = [
          '9보다 1 큰 수',
          '8보다 2 큰 수',
          `${a}과(와) ${10 - a}을(를) 모으기 한 수`,
          '10개씩 묶음 1개'
        ];
        const mcq = U.makeMCQ(rng, wrong, rights);
        return makeItem('1-1_5단원_기본1_Q02', 4, {
          stem: `나타내는 수가 나머지와 다른 하나를 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `나머지 넷은 모두 10을 나타내지만 '${wrong}'은(는) 10이 아닙니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { a, wrong }
        });
      }
    },

    // [3] 1-1_5단원_기본1_Q03 (하 -> 1) 십몇 알아보기
    {
      sourceId: '1-1_5단원_기본1_Q03', unit: '5단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const ones = rng.int(1, 9);
        const ans = 10 + ones;
        const sym = rng.pick(['♣', '★', '●', '◆']);
        const row1 = Array(10).fill(sym).join(' ');
        const row2 = Array(ones).fill(sym).join(' ');
        return makeItem('1-1_5단원_기본1_Q03', 1, {
          stem: `${row1}\n${row2}\n10개씩 묶음 1개와 낱개 ${ones}개는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `10개씩 묶음 1개와 낱개 ${ones}개는 ${ans}입니다.`,
          params: { ones, ans, sym }
        });
      }
    },

    // [4] 1-1_5단원_기본1_Q04 (중 -> 4) 십몇 잘못 읽은 것
    {
      sourceId: '1-1_5단원_기본1_Q04', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const nums = U.pickDistinctInts(rng, 11, 19, 5);
        const wN = nums[0];
        const o = wN % 10;
        const wrong = `${wN} - 십${U.KOR_NATIVE[o]}`; // e.g., 19 - 십아홉
        const rights = nums.slice(1).map(n => `${n} - ${rng.pick([U.readSino50(n), U.readNative50(n)])}`);
        const mcq = U.makeMCQ(rng, wrong, rights);
        return makeItem('1-1_5단원_기본1_Q04', 4, {
          stem: `수를 잘못 읽은 것은 어느 것인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${U.josa(String(wN), '은/는')} '${U.readSino50(wN)}' 또는 '${U.readNative50(wN)}'(으)로 읽어야 합니다. 잘못 읽은 것은 ${mcq.answer}(${wrong})입니다.`,
          params: { wN, wrong }
        });
      }
    },

    // [5] 1-1_5단원_기본1_Q05 (중 -> 4) 십몇 나타내는 수가 다른 기호
    {
      sourceId: '1-1_5단원_기본1_Q05', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const main = rng.int(11, 19);
        const odd = rng.pick([11, 12, 13, 14, 15, 16, 17, 18, 19].filter(x => x !== main));
        const oddIdx = rng.int(0, 3);
        const syms = ['㉠', '㉡', '㉢', '㉣'];
        const reps = rng.shuffle([String(main), U.readSino50(main), U.readNative50(main)]);
        let ri = 0;
        const list = syms.map((s, i) => `${s} ${i === oddIdx ? U.readNative50(odd) : reps[ri++]}`);
        const ans = syms[oddIdx];
        return makeItem('1-1_5단원_기본1_Q05', 4, {
          stem: `나타내는 수가 나머지와 다른 하나를 찾아 기호를 쓰세요. (㉠~㉣ 중 하나)\n${list.join(' / ')}`,
          answer: ans, answerType: 'short',
          solution: `나머지 셋은 모두 ${main}을(를) 나타내지만 ${ans}은(는) ${odd}을(를) 나타냅니다. 따라서 정답은 ${ans}입니다.`,
          params: { main, odd, ans }
        });
      }
    },

    // [6] 1-1_5단원_기본1_Q06 (하 -> 2) TPL_IMG_0164 (별과 달 모으기)
    {
      sourceId: '1-1_5단원_기본1_Q06', unit: '5단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(5, 9);
        const b = rng.int(5, 19 - a);
        const total = a + b;
        const svg = render('TPL_IMG_0164', { kindA: 'star', countA: a, kindB: 'moon', countB: b, cA: '#fde047', cB: '#93c5fd' });
        return makeItem('1-1_5단원_기본1_Q06', 2, {
          stem: `그림의 별과 달을 모두 모으면 몇 개인가요? (숫자만 쓰세요)`,
          answer: String(total), answerType: 'short',
          solution: `별 ${a}개와 달 ${b}개를 모으면 ${a} + ${b} = ${total}(개)입니다.`,
          svg, params: { a, b, total }
        });
      }
    },

    // [7] 1-1_5단원_기본1_Q07 (하 -> 2) TPL_IMG_0165 (크레파스와 사탕 가르기)
    {
      sourceId: '1-1_5단원_기본1_Q07', unit: '5단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(5, 9);
        const b = rng.int(4, 18 - a);
        const total = a + b;
        const svg = render('TPL_IMG_0165', { kindA: 'crayon', countA: a, kindB: 'candy', countB: b, cA: '#60a5fa', cB: '#fb7185' });
        const correct = `${total} → ${a}, ${b}`;
        const distractors = [
          `${total} → ${a - 1}, ${b + 1}`,
          `${total} → ${a + 1}, ${b - 1}`,
          `${total - 1} → ${a}, ${b - 1}`,
          `${total + 1} → ${a + 1}, ${b}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_5단원_기본1_Q07', 2, {
          stem: `그림의 전체 물건을 크레파스 수와 사탕 수로 바르게 가르기 한 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `전체 ${total}개를 크레파스 ${a}개와 사탕 ${b}개로 가르기 했으므로 정답은 ${mcq.answer}입니다.`,
          svg, params: { a, b, total }
        });
      }
    },

    // [8] 1-1_5단원_기본1_Q09 (하 -> 1) TPL_IMG_0166 (10씩 묶어 세기)
    {
      sourceId: '1-1_5단원_기본1_Q09', unit: '5단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const trays = rng.int(1, 5);
        const ans = trays * 10;
        const svg = render('TPL_IMG_0166', { trays, perTray: 10, kind: 'star', c1: '#fde047' });
        const mcq = U.makeOrderedMCQ(['10개', '20개', '30개', '40개', '50개'], trays - 1);
        return makeItem('1-1_5단원_기본1_Q09', 1, {
          stem: `그림의 별은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `10개씩 ${trays}묶음이므로 모두 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { trays, ans }
        });
      }
    },

    // [9] 1-1_5단원_기본1_Q10 (중 -> 4) 10씩 묶음 k개 두 가지 읽기 짝
    {
      sourceId: '1-1_5단원_기본1_Q10', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const t = rng.int(2, 5);
        const n = t * 10;
        const correct = `${U.readSino50(n)}, ${U.readNative50(n)}`;
        const distractors = [];
        for (let k = 2; k <= 5; k++) {
          if (k !== t) {
            distractors.push(`${U.readSino50(k * 10)}, ${U.readNative50(k * 10)}`);
            distractors.push(`${U.readSino50(n)}, ${U.readNative50(k * 10)}`);
          }
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(distractors));
        return makeItem('1-1_5단원_기본1_Q10', 4, {
          stem: `'10씩 묶음 ${t}개'를 두 가지 방법으로 바르게 읽은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `10씩 묶음 ${t}개는 ${n}이며 '${U.readSino50(n)}' 또는 '${U.readNative50(n)}'(이)라고 읽습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { t, n }
        });
      }
    },

    // [10] 1-1_5단원_기본1_Q11 (중 -> 4) 10개씩 t줄과 낱개 o개
    {
      sourceId: '1-1_5단원_기본1_Q11', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const t = rng.int(2, 4);
        const o = rng.int(1, 9);
        const ans = t * 10 + o;
        const rev = o <= 4 ? o * 10 + t : ans - 10;
        const cand = Array.from(new Set([rev, 10 + o, 10 + t, ans + 1, ans - 1, ans - 10, ans + 2])).filter(x => x !== ans && x > 0 && x <= 50);
        const mcq = U.makeMCQ(rng, `${ans}개`, rng.sample(cand, 4).map(x => `${x}개`));
        return makeItem('1-1_5단원_기본1_Q11', 4, {
          stem: `곶감이 10개씩 ${t}줄과 낱개로 ${o}개 있습니다. 곶감은 모두 몇 개일까요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `10개씩 ${t}줄은 ${t * 10}개, 낱개 ${o}개를 합하면 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { t, o, ans }
        });
      }
    },

    // [11] 1-1_5단원_기본1_Q12 (중 -> 4) 10개씩 묶음과 낱개 표
    {
      sourceId: '1-1_5단원_기본1_Q12', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const t = rng.int(2, 4);
        const o = rng.int(1, 9);
        const ans = t * 10 + o;
        return makeItem('1-1_5단원_기본1_Q12', 4, {
          stem: `10개씩 묶음이 ${t}개, 낱개가 ${o}개인 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `10개씩 묶음 ${t}개와 낱개 ${o}개는 ${ans}입니다.`,
          params: { t, o, ans }
        });
      }
    },

    // [12] 1-1_5단원_기본1_Q13 (상 -> 7) 고유어 수 -> 10장씩 묶고 남은 장수
    {
      sourceId: '1-1_5단원_기본1_Q13', unit: '5단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const t = rng.int(2, 4);
        const o = rng.int(1, 9);
        const n = t * 10 + o;
        return makeItem('1-1_5단원_기본1_Q13', 7, {
          stem: `색종이가 ${U.readNative50(n)} 장 있습니다. 색종이를 10장씩 묶었을 때, 묶고 남은 색종이는 몇 장인가요? (숫자만 쓰세요)`,
          answer: String(o), answerType: 'short',
          solution: `'${U.readNative50(n)}'은 ${n}입니다. 10장씩 ${t}묶음으로 묶으면 ${o}장이 남습니다.`,
          params: { n, t, o }
        });
      }
    },

    // [13] 1-1_5단원_기본1_Q14 (중 -> 5) TPL_IMG_0167 (수의 순서 빈칸 ㉠)
    {
      sourceId: '1-1_5단원_기본1_Q14', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(18, 42);
        const seq = Array.from({ length: 7 }, (_, i) => start + i);
        const blankIdx = rng.int(2, 5);
        const ans = seq[blankIdx];
        const values = seq.map((v, i) => i === blankIdx ? '㉠' : (i === blankIdx - 1 ? '' : v));
        const svg = render('TPL_IMG_0167', { values });
        return makeItem('1-1_5단원_기본1_Q14', 5, {
          stem: `그림에서 수의 순서에 알맞게 빈칸을 채울 때, ㉠에 들어갈 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `${start}부터 1씩 커지는 순서이므로 ${seq.join(', ')}입니다. 따라서 ㉠은 ${ans}입니다.`,
          svg, params: { start, blankIdx, ans }
        });
      }
    },

    // [14] 1-1_5단원_기본1_Q15 (상 -> 7) 은행 번호표 다음 순서
    {
      sourceId: '1-1_5단원_기본1_Q15', unit: '5단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const num = rng.int(21, 48);
        const askNext = rng.int(0, 1) === 1;
        const ans = askNext ? num + 1 : num - 1;
        const word = askNext ? '다음 순서' : '바로 앞 순서';
        const d = U.numDistractors(rng, ans, Math.max(10, ans - 10), Math.min(50, ans + 10), 4).map(x => `${x}번`);
        const mcq = U.makeMCQ(rng, `${ans}번`, d);
        return makeItem('1-1_5단원_기본1_Q15', 7, {
          stem: `${U.josa(name, '은/는')} 은행에서 ${num}번 번호표를 뽑고 기다리고 있습니다. ${name}의 ${word}인 사람은 몇 번 번호표를 뽑았을까요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${num}의 ${word}는 ${ans}번입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { name, num, askNext, ans }
        });
      }
    },

    // [15] 1-1_5단원_기본1_Q16 (중 -> 5) 10단위 수 배열표에서 위치 찾기
    {
      sourceId: '1-1_5단원_기본1_Q16', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const row = rng.int(1, 4); // 10*row + col
        const col = rng.int(2, 9);
        const target = row * 10 + col;
        const above = target - 10;
        return makeItem('1-1_5단원_기본1_Q16', 5, {
          stem: `1부터 50까지의 수를 한 줄에 10개씩 차례로 쓴 수 배열표에서 ${above}의 바로 아래 칸에 들어갈 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(target), answerType: 'short',
          solution: `한 줄에 10개씩 쓰므로 바로 아래 칸은 10 큰 수인 ${above} + 10 = ${target}입니다.`,
          params: { above, target }
        });
      }
    },

    // [16] 1-1_5단원_기본1_Q17 (중 -> 4) TPL_IMG_0168 (수 모형 두 수 크기 비교)
    {
      sourceId: '1-1_5단원_기본1_Q17', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const lt = rng.int(1, 4), lo = rng.int(0, 9);
        let rt = rng.int(1, 4), ro = rng.int(0, 9);
        if (lt * 10 + lo === rt * 10 + ro) ro = (ro + 2) % 10;
        const lv = lt * 10 + lo, rv = rt * 10 + ro;
        const ans = Math.max(lv, rv);
        const svg = render('TPL_IMG_0168', { leftTens: lt, leftOnes: lo, rightTens: rt, rightOnes: ro });
        return makeItem('1-1_5단원_기본1_Q17', 4, {
          stem: `그림의 두 수(${lv}, ${rv}) 중에서 더 큰 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `${lv}와 ${rv}를 비교하면 더 큰 수는 ${ans}입니다.`,
          svg, params: { lv, rv, ans }
        });
      }
    },

    // [17] 1-1_5단원_기본1_Q18 (상 -> 8) TPL_IMG_0169 (수 카드 중 기준보다 큰 수 개수)
    {
      sourceId: '1-1_5단원_기본1_Q18', unit: '5단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const pivot = rng.int(25, 38);
        const ans = rng.int(1, 4);
        const bigs = U.pickDistinctInts(rng, pivot + 1, 50, ans);
        const smalls = U.pickDistinctInts(rng, 12, pivot, 6 - ans);
        const cards = rng.shuffle([...bigs, ...smalls]);
        const svg = render('TPL_IMG_0169', { cards });
        const mcq = U.makeOrderedMCQ(['1개', '2개', '3개', '4개', '5개'], ans - 1);
        return makeItem('1-1_5단원_기본1_Q18', 8, {
          stem: `그림의 수 카드에 적힌 수 중에서 ${pivot}보다 큰 수는 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${pivot}보다 큰 수는 ${bigs.sort((a, b) => a - b).join(', ')}(으)로 모두 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { pivot, cards, ans }
        });
      }
    },

    // [18] 1-1_5단원_기본1_Q19 (중 -> 4) 두 수 비교 단답(이름)
    {
      sourceId: '1-1_5단원_기본1_Q19', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const [a, b] = U.pickDistinctInts(rng, 21, 50, 2);
        const ans = a > b ? n1 : n2;
        return makeItem('1-1_5단원_기본1_Q19', 4, {
          stem: `${U.josa(n1, '과/와')} ${U.josa(n2, '은/는')} 감자를 캤습니다. ${U.josa(n1, '이/가')} ${a}개, ${U.josa(n2, '이/가')} ${b}개를 캤다면 감자를 더 많이 캔 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `${a}와 ${b}를 비교하면 ${Math.max(a, b)}이(가) 더 크므로 더 많이 캔 사람은 ${ans}입니다.`,
          params: { n1, n2, a, b, ans }
        });
      }
    },

    // [19] 1-1_5단원_기본1_Q20 (상 -> 9) 두 조건 사이 유일한 수 찾기
    {
      sourceId: '1-1_5단원_기본1_Q20', unit: '5단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const ans = rng.int(15, 48);
        const low = ans - 1, high = ans + 1;
        const lt = Math.floor(low / 10), lo = low % 10;
        return makeItem('1-1_5단원_기본1_Q20', 9, {
          stem: `다음 두 조건을 모두 만족하는 수는 얼마인가요? (숫자만 쓰세요)\n· 10개씩 묶음 ${lt}개와 낱개 ${lo}개인 수보다 큰 수\n· ${high}보다 작은 수`,
          answer: String(ans), answerType: 'short',
          solution: `10개씩 묶음 ${lt}개와 낱개 ${lo}개인 수는 ${low}입니다. ${low}보다 크고 ${high}보다 작은 수는 ${ans}입니다.`,
          params: { low, high, ans }
        });
      }
    },

    // [20] 1-1_5단원_기본2_Q01 (중 -> 5) TPL_IMG_0170 (10개인 것 고르기)
    {
      sourceId: '1-1_5단원_기본2_Q01', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const sticks = rng.pick([8, 9, 10]);
        const svg = render('TPL_IMG_0170', { showBeads: true, sticks, rods: 1 });
        const correct = sticks === 10 ? '구슬, 막대, 십 모형 모두 10개' : '구슬과 십 모형만 10개';
        const mcq = U.makeMCQ(rng, correct, [
          sticks === 10 ? '구슬과 십 모형만 10개' : '구슬, 막대, 십 모형 모두 10개',
          '막대만 10개',
          '구슬만 10개',
          '10개인 것이 없음'
        ]);
        return makeItem('1-1_5단원_기본2_Q01', 5, {
          stem: `그림의 구슬, 막대, 십 모형 중에서 10개인 것을 바르게 찾은 것은 어느 것인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `구슬은 10개, 십 모형은 10개, 막대는 ${sticks}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { sticks }
        });
      }
    },

    // [21] 1-1_5단원_기본2_Q02 (중 -> 5) 하나~열 순서 빈칸
    {
      sourceId: '1-1_5단원_기본2_Q02', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const words = ['하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
        const idx = rng.int(3, 9);
        const ans = words[idx];
        const shown = words.map((w, i) => i === idx ? '( ㉠ )' : w).join(' - ');
        return makeItem('1-1_5단원_기본2_Q02', 5, {
          stem: `순서에 알맞게 ㉠에 들어갈 말을 쓰세요.\n[ ${shown} ]`,
          answer: ans, answerType: 'short',
          solution: `하나부터 열까지 차례로 읽으면 ㉠에 알맞은 말은 '${ans}'입니다.`,
          params: { idx, ans }
        });
      }
    },

    // [22] 1-1_5단원_기본2_Q03 (하 -> 1) 10 만들기 보수
    {
      sourceId: '1-1_5단원_기본2_Q03', unit: '5단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(1, 9);
        const ans = 10 - a;
        const d = U.numDistractors(rng, ans, 1, 9, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_5단원_기본2_Q03', 1, {
          stem: `${U.josa(String(a), '과/와')} ㉠을 모으면 10이 됩니다. ㉠에 알맞은 수는 얼마인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${a} + ${ans} = 10이므로 ㉠은 ${ans}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { a, ans }
        });
      }
    },

    // [23] 1-1_5단원_기본2_Q04 (하 -> 2) 십몇의 10개씩 묶음과 낱개
    {
      sourceId: '1-1_5단원_기본2_Q04', unit: '5단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const o = rng.int(1, 9);
        const n = 10 + o;
        const correct = `1묶음, ${o}개`;
        const distractors = [
          `${o}묶음, 1개`,
          `1묶음, ${o === 9 ? 7 : o + 1}개`,
          `2묶음, ${o}개`,
          `1묶음, ${o === 1 ? 3 : o - 1}개`,
          `3묶음, ${o}개`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_5단원_기본2_Q04', 2, {
          stem: `${U.josa(String(n), '은/는')} 10개씩 몇 묶음과 낱개 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${U.josa(String(n), '은/는')} 10개씩 1묶음과 낱개 ${o}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { n, o }
        });
      }
    },

    // [24] 1-1_5단원_기본2_Q06 (상 -> 7) TPL_IMG_0171 (그림보다 k개 더 많은 초콜릿)
    {
      sourceId: '1-1_5단원_기본2_Q06', unit: '5단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const loose = rng.int(2, 7);
        const extra = rng.int(1, 2);
        const picTotal = 10 + loose;
        const ans = picTotal + extra;
        const svg = render('TPL_IMG_0171', { trayCount: 10, looseCount: loose, fillColor: '#93c5fd', strokeColor: '#1d4ed8' });
        return makeItem('1-1_5단원_기본2_Q06', 7, {
          stem: `${U.josa(name, '은/는')} 사각형 블록을 그림보다 ${extra}개 더 가지고 있습니다. ${U.josa(name, '이/가')} 가지고 있는 블록은 모두 몇 개인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `그림에는 10개와 낱개 ${loose}개로 ${picTotal}개가 있습니다. ${extra}개 더 많으므로 ${picTotal} + ${extra} = ${ans}(개)입니다.`,
          svg, params: { name, loose, extra, ans }
        });
      }
    },

    // [25] 1-1_5단원_기본2_Q07 (하 -> 2) 십몇 모으기/가르기 단답
    {
      sourceId: '1-1_5단원_기본2_Q07', unit: '5단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const isSplit = rng.int(0, 1) === 1;
        if (isSplit) {
          const total = rng.int(12, 18);
          const part = rng.int(4, 9);
          const ans = total - part;
          return makeItem('1-1_5단원_기본2_Q07', 2, {
            stem: `${U.josa(String(total), '을/를')} ${U.josa(String(part), '과/와')} □로 가르기할 때, □ 안에 알맞은 수는 얼마인가요? (숫자만 쓰세요)`,
            answer: String(ans), answerType: 'short',
            solution: `${total}을(를) ${part}와(과) ${ans}(으)로 가르기할 수 있으므로 □는 ${ans}입니다.`,
            params: { isSplit, total, part, ans }
          });
        }
        const a = rng.int(4, 9), b = rng.int(5, 9);
        const ans = a + b;
        return makeItem('1-1_5단원_기본2_Q07', 2, {
          stem: `${U.josa(String(a), '과/와')} ${b}${U.josa(String(b), '을/를').slice(1)} 모으면 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `${a}와 ${b}를 모으면 ${ans}입니다.`,
          params: { isSplit, a, b, ans }
        });
      }
    },

    // [26] 1-1_5단원_기본2_Q08 (중 -> 5) 모으기 결과가 나머지와 다른 하나
    {
      sourceId: '1-1_5단원_기본2_Q08', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const target = rng.int(13, 16);
        const goods = [];
        for (let a = 4; a <= 9; a++) {
          const b = target - a;
          if (b >= a && b <= 10) goods.push(`(${a}, ${b})`);
        }
        while (goods.length < 4) {
          const a = rng.int(3, target - 3);
          const s = `(${a}, ${target - a})`;
          if (!goods.includes(s)) goods.push(s);
        }
        const four = rng.sample(goods, 4);
        const oddSum = target === 16 ? 15 : target + 1;
        const oa = rng.int(5, 8);
        const wrong = `(${oa}, ${oddSum - oa})`;
        const mcq = U.makeMCQ(rng, wrong, four);
        return makeItem('1-1_5단원_기본2_Q08', 5, {
          stem: `두 수를 모으기 한 결과가 나머지와 다른 하나를 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `나머지 넷은 모으면 모두 ${target}이지만 ${wrong}은(는) ${oddSum}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { target, oddSum, wrong }
        });
      }
    },

    // [27] 1-1_5단원_기본2_Q09 (하 -> 2) 몇십 두 가지 방법으로 읽기
    {
      sourceId: '1-1_5단원_기본2_Q09', unit: '5단원', difficulty: 2,
      generate(seed) {
        const rng = U.makeRng(seed);
        const t = rng.int(2, 5);
        const n = t * 10;
        const correct = `${U.readSino50(n)}, ${U.readNative50(n)}`;
        const distractors = [];
        for (let k = 2; k <= 5; k++) {
          if (k !== t) {
            distractors.push(`${U.readSino50(k * 10)}, ${U.readNative50(k * 10)}`);
            distractors.push(`${U.readSino50(n)}, ${U.readNative50(k * 10)}`);
          }
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(distractors));
        return makeItem('1-1_5단원_기본2_Q09', 2, {
          stem: `수 ${n}을(를) 두 가지 방법으로 바르게 읽은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${n}은(는) '${U.readSino50(n)}' 또는 '${U.readNative50(n)}'(이)라고 읽습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { n }
        });
      }
    },

    // [28] 1-1_5단원_기본2_Q10 (중 -> 5) 10개씩 묶음 변환 쌍
    {
      sourceId: '1-1_5단원_기본2_Q10', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [t1, t2] = U.pickDistinctInts(rng, 2, 5, 2);
        const correct = `${t1}, ${t2 * 10}`;
        const distractors = [
          `${t1}, ${t2}`,
          `${t1 * 10}, ${t2}`,
          `${t1 * 10}, ${t2 * 10}`,
          `${t2}, ${t1 * 10}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_5단원_기본2_Q10', 5, {
          stem: `㉠과 ㉡에 알맞은 수를 차례로 바르게 짝지은 것을 찾아보세요.\n[ ${t1 * 10}은 10개씩 묶음 ㉠개이고, ㉡은 10개씩 묶음 ${t2}개입니다. ]`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${t1 * 10}은 10개씩 묶음 ${t1}개이고, 10개씩 묶음 ${t2}개는 ${t2 * 10}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { t1, t2 }
        });
      }
    },

    // [29] 1-1_5단원_기본2_Q11 (중 -> 5) TPL_IMG_0172 (수 모형 읽기와 쓰기)
    {
      sourceId: '1-1_5단원_기본2_Q11', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const tens = rng.int(2, 4);
        const ones = rng.int(1, 9);
        const n = tens * 10 + ones;
        const svg = render('TPL_IMG_0172', { tens, ones });
        const correct = `${n} (${U.readNative50(n)})`;
        const alt1 = (tens === 4 ? 3 : tens + 1) * 10 + ones;
        const alt2 = tens * 10 + (ones === 9 ? 7 : ones + 1);
        const alt3 = n - 10;
        const alt4 = n - 1;
        const alt5 = n + 1 <= 50 ? n + 1 : n - 2;
        const distractors = [
          `${n} (${U.readNative50(alt1)})`,
          `${alt2} (${U.readNative50(alt2)})`,
          `${alt3} (${U.readNative50(alt3)})`,
          `${alt4} (${U.readNative50(alt4)})`,
          `${alt5} (${U.readNative50(alt5)})`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_5단원_기본2_Q11', 5, {
          stem: `그림의 수 모형이 나타내는 수와 그 읽기를 바르게 짝지은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `10개씩 묶음 ${tens}개와 낱개 ${ones}개는 ${n}이며 '${U.readNative50(n)}'(이)라고 읽습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { tens, ones, n }
        });
      }
    },

    // [30] 1-1_5단원_기본2_Q12 (중 -> 6) 50까지의 수 잘못 읽은 것
    {
      sourceId: '1-1_5단원_기본2_Q12', unit: '5단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const nums = U.pickDistinctInts(rng, 21, 49, 5).filter(x => x % 10 !== 0);
        while (nums.length < 5) {
          const v = rng.int(21, 49);
          if (v % 10 !== 0 && !nums.includes(v)) nums.push(v);
        }
        const wN = nums[0];
        const wt = Math.floor(wN / 10), wo = wN % 10;
        const fakeT = wt === 4 ? 3 : wt + 1;
        const wrong = `${wN} - ${U.readNative50(fakeT * 10 + wo)}`;
        const rights = nums.slice(1).map(n => `${n} - ${rng.pick([U.readSino50(n), U.readNative50(n)])}`);
        const mcq = U.makeMCQ(rng, wrong, rights);
        return makeItem('1-1_5단원_기본2_Q12', 6, {
          stem: `수를 잘못 읽은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${wN}은(는) '${U.readSino50(wN)}' 또는 '${U.readNative50(wN)}'(으)로 읽어야 합니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { wN, wrong }
        });
      }
    },

    // [31] 1-1_5단원_기본2_Q13 (중 -> 4) 10명씩 줄 세우기
    {
      sourceId: '1-1_5단원_기본2_Q13', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const rows = rng.int(2, 4);
        const rem = rng.int(1, 9);
        const ans = rows * 10 + rem;
        const cand = Array.from(new Set([10 + rows, 10 + rem, ans + 2, ans - 2, ans + 10, rem <= 4 ? rem * 10 + rows : ans - 10])).filter(x => x !== ans && x > 0 && x <= 50);
        const mcq = U.makeMCQ(rng, `${ans}명`, rng.sample(cand, 4).map(x => `${x}명`));
        return makeItem('1-1_5단원_기본2_Q13', 4, {
          stem: `${name}네 반 학생들을 한 줄에 10명씩 세우면 ${rows}줄이 되고 ${rem}명이 남습니다. ${name}네 반 학생은 모두 몇 명일까요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `10명씩 ${rows}줄은 ${rows * 10}명이고 ${rem}명이 남으므로 모두 ${ans}명입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { name, rows, rem, ans }
        });
      }
    },

    // [32] 1-1_5단원_기본2_Q14 (중 -> 6) 5개 수 작은 수부터 나열 -> k째 수
    {
      sourceId: '1-1_5단원_기본2_Q14', unit: '5단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(15, 44);
        const seq = [start, start + 1, start + 2, start + 3, start + 4];
        const shuffled = rng.shuffle(seq);
        const pos = rng.int(2, 4);
        const ans = seq[pos - 1];
        return makeItem('1-1_5단원_기본2_Q14', 6, {
          stem: `주어진 수를 가장 작은 수부터 차례로 썼을 때, ${U.KOR_ORDINAL[pos]}에 오는 수는 얼마인가요? (숫자만 쓰세요)\n[ ${shuffled.join('   ')} ]`,
          answer: String(ans), answerType: 'short',
          solution: `작은 수부터 쓰면 ${seq.join(', ')}이므로 ${U.KOR_ORDINAL[pos]}에 오는 수는 ${ans}입니다.`,
          params: { shuffled, pos, ans }
        });
      }
    },

    // [33] 1-1_5단원_기본2_Q15 (중 -> 5) 1 작은 수와 1 큰 수 짝
    {
      sourceId: '1-1_5단원_기본2_Q15', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const n = rng.pick([20, 30, 40, 29, 39, 49]);
        const correct = `${n - 1}, ${n + 1}`;
        const distractors = [
          `${n + 1}, ${n - 1}`,
          `${n - 2}, ${n + 1}`,
          `${n - 1}, ${n + 2}`,
          `${n - 10}, ${n + 1}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_5단원_기본2_Q15', 5, {
          stem: `${n}보다 1 작은 수와 1 큰 수를 차례로 바르게 짝지은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${n}보다 1 작은 수는 ${n - 1}, 1 큰 수는 ${n + 1}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { n }
        });
      }
    },

    // [34] 1-1_5단원_기본2_Q16 (상 -> 8) 두 번호 사이에 꽂힌 책 권수
    {
      sourceId: '1-1_5단원_기본2_Q16', unit: '5단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(18, 40);
        const ans = rng.int(2, 6);
        const b = a + ans + 1;
        const d = U.numDistractors(rng, ans, 1, 8, 4).map(x => `${x}권`);
        const mcq = U.makeMCQ(rng, `${ans}권`, d);
        return makeItem('1-1_5단원_기본2_Q16', 8, {
          stem: `번호가 쓰인 책을 순서대로 책꽂이에 꽂았습니다. ${a}번 책과 ${b}번 책 사이에 꽂혀 있는 책은 모두 몇 권일까요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${a}번과 ${b}번 사이의 책은 ${a + 1}번부터 ${b - 1}번까지 모두 ${ans}권입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { a, b, ans }
        });
      }
    },

    // [35] 1-1_5단원_기본2_Q17 (하 -> 1) 두 수 중 더 작은 수
    {
      sourceId: '1-1_5단원_기본2_Q17', unit: '5단원', difficulty: 1,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [a, b] = U.pickDistinctInts(rng, 11, 50, 2);
        const askSmall = rng.int(0, 1) === 1;
        const ans = askSmall ? Math.min(a, b) : Math.max(a, b);
        const word = askSmall ? '작은' : '큰';
        return makeItem('1-1_5단원_기본2_Q17', 1, {
          stem: `${a}와 ${b} 중에서 더 ${word} 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `${a}와 ${b}의 크기를 비교하면 더 ${word} 수는 ${ans}입니다.`,
          params: { a, b, askSmall, ans }
        });
      }
    },

    // [36] 1-1_5단원_기본2_Q18 (중 -> 4) 세 수 중 가장 큰 수
    {
      sourceId: '1-1_5단원_기본2_Q18', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const vals = U.pickDistinctInts(rng, 15, 50, 3);
        const askMax = rng.int(0, 1) === 1;
        const ans = askMax ? Math.max(...vals) : Math.min(...vals);
        const word = askMax ? '가장 큰' : '가장 작은';
        return makeItem('1-1_5단원_기본2_Q18', 4, {
          stem: `세 수 [${vals.join('   ')}] 중에서 ${word} 수는 얼마인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `세 수의 크기를 비교하면 ${word} 수는 ${ans}입니다.`,
          params: { vals, askMax, ans }
        });
      }
    },

    // [37] 1-1_5단원_기본2_Q19 (중 -> 4) 종이학 더 많이 접은 사람
    {
      sourceId: '1-1_5단원_기본2_Q19', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const [a, b] = U.pickDistinctInts(rng, 20, 50, 2);
        const ans = a > b ? n1 : n2;
        return makeItem('1-1_5단원_기본2_Q19', 4, {
          stem: `종이학을 ${U.josa(n1, '은/는')} ${a}마리, ${U.josa(n2, '은/는')} ${b}마리 접었습니다. 더 많이 접은 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `${a}와 ${b}를 비교하면 ${Math.max(a, b)}이(가) 더 크므로 더 많이 접은 사람은 ${ans}입니다.`,
          params: { n1, n2, a, b, ans }
        });
      }
    },

    // [38] 1-1_5단원_기본2_Q20 (상 -> 9) 범위 내 조건 만족 수 개수
    {
      sourceId: '1-1_5단원_기본2_Q20', unit: '5단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const tens = rng.int(2, 4);
        const ones = rng.int(3, 8);
        const low = tens * 10;
        const high = (tens + 1) * 10;
        const target = low + ones;
        const ans = ones - 1; // low+1 .. target-1
        return makeItem('1-1_5단원_기본2_Q20', 9, {
          stem: `${low}보다 크고 ${high}보다 작은 수 중에서 '10개씩 묶음 ${tens}개와 낱개 ${ones}개인 수'보다 작은 수는 모두 몇 개인가요? (숫자만 쓰세요)`,
          answer: String(ans), answerType: 'short',
          solution: `주어진 수는 ${target}입니다. ${low}보다 크고 ${target}보다 작은 수는 ${low + 1}부터 ${target - 1}까지 모두 ${ans}개입니다.`,
          params: { low, high, target, ans }
        });
      }
    },

    // [39] 1-1_5단원_기본3_Q01 (중 -> 4) TPL_IMG_0173 (g1보다 g2 큰 수 = 10)
    {
      sourceId: '1-1_5단원_기본3_Q01', unit: '5단원', difficulty: 4,
      generate(seed) {
        const rng = U.makeRng(seed);
        const g1 = rng.int(5, 9);
        const g2 = 10 - g1;
        const svg = render('TPL_IMG_0173', { g1, g2, bundles: 1, color: '#ef4444', showBundleLabel: false });
        return makeItem('1-1_5단원_기본3_Q01', 4, {
          stem: `그림을 보고 □ 안에 알맞은 수를 쓰세요. (숫자만 쓰세요)\n[ ${g1}보다 ${g2} 큰 수는 □입니다. ]`,
          answer: '10', answerType: 'short',
          solution: `${g1}개와 ${g2}개를 모으면 10개씩 묶음 1개, 즉 10이 됩니다.`,
          svg, params: { g1, g2 }
        });
      }
    },

    // [40] 1-1_5단원_기본3_Q03 (중 -> 5) TPL_IMG_0174 (사용된 블록 수 세기)
    {
      sourceId: '1-1_5단원_기본3_Q03', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const full = [[0,0],[0,3],[1,0],[1,3],[2,0],[2,1],[2,2],[2,3],[3,0],[3,3],[4,0],[4,1],[4,2],[4,3],[0,1],[0,2]];
        const count = rng.int(11, 16);
        const cells = full.slice(0, count);
        const svg = render('TPL_IMG_0174', { cells });
        return makeItem('1-1_5단원_기본3_Q03', 5, {
          stem: `그림의 모양을 만드는 데 사용된 블록은 모두 몇 개인가요? (숫자만 쓰세요)`,
          answer: String(count), answerType: 'short',
          solution: `블록을 하나씩 세어 보면 모두 ${count}개입니다.`,
          svg, params: { count }
        });
      }
    },

    // [41] 1-1_5단원_기본3_Q04 (상 -> 8) 모아서 target이 되는 두 수 짝 고르기
    {
      sourceId: '1-1_5단원_기본3_Q04', unit: '5단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const target = rng.int(14, 18);
        const a = rng.int(9, 12);
        const b = target - a;
        const pool = [a, b];
        while (pool.length < 6) {
          const cand = rng.int(2, 13);
          if (!pool.includes(cand) && !pool.some(x => x + cand === target)) pool.push(cand);
        }
        const cards = rng.shuffle(pool);
        const correct = `${a}, ${b}`;
        const distractors = [];
        for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) {
          if (cards[i] + cards[j] !== target) distractors.push(`${cards[i]}, ${cards[j]}`);
        }
        const mcq = U.makeMCQ(rng, correct, rng.shuffle(distractors));
        return makeItem('1-1_5단원_기본3_Q04', 8, {
          stem: `주어진 수 [${cards.join(', ')}] 중에서 모아서 ${U.josa(String(target), '이/가')} 되는 두 수를 바르게 짝지은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${a} + ${b} = ${target}이므로 정답은 ${mcq.answer}(${correct})입니다.`,
          params: { target, cards, a, b }
        });
      }
    },

    // [42] 1-1_5단원_기본3_Q05 (중 -> 6) 10~50 읽기 잘못 짝지어진 것
    {
      sourceId: '1-1_5단원_기본3_Q05', unit: '5단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const tens = [10, 20, 30, 40, 50];
        const wrongIdx = rng.int(0, 4);
        const otherIdx = (wrongIdx + 1) % 5;
        const items = tens.map((v, i) => {
          const read = i === wrongIdx
            ? U.readNative50(tens[otherIdx])
            : rng.pick([U.readSino50(v), U.readNative50(v)]);
          return `${v} - ${read}`;
        });
        const mcq = U.makeOrderedMCQ(items, wrongIdx);
        return makeItem('1-1_5단원_기본3_Q05', 6, {
          stem: `수와 읽는 말이 잘못 짝지어진 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${tens[wrongIdx]}은(는) '${U.readSino50(tens[wrongIdx])}' 또는 '${U.readNative50(tens[wrongIdx])}'(으)로 읽어야 하므로 정답은 ${mcq.answer}입니다.`,
          params: { wrongIdx, items }
        });
      }
    },

    // [43] 1-1_5단원_기본3_Q06 (중 -> 6) TPL_IMG_0175 (나타내는 수가 다른 하나)
    {
      sourceId: '1-1_5단원_기본3_Q06', unit: '5단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const tens = rng.int(2, 4);
        const ones = rng.int(1, 8);
        const n = tens * 10 + ones;
        const wrongN = n - 1;
        const svg = render('TPL_IMG_0175', { tens, ones });
        const wrong = U.readNative50(wrongN);
        const rights = [
          String(n),
          U.readSino50(n),
          `10개씩 묶음 ${tens}개와 낱개 ${ones}개`,
          `그림의 수 모형이 나타내는 수`
        ];
        const mcq = U.makeMCQ(rng, wrong, rights);
        return makeItem('1-1_5단원_기본3_Q06', 6, {
          stem: `그림의 수 모형과 비교할 때, 나타내는 수가 나머지와 다른 하나는 어느 것인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `그림과 나머지 넷은 모두 ${n}을(를) 나타내지만 '${wrong}'은(는) ${wrongN}을(를) 나타냅니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { tens, ones, n, wrongN }
        });
      }
    },

    // [44] 1-1_5단원_기본3_Q07 (하 -> 3) 수의 순서 빈칸 ㉠
    {
      sourceId: '1-1_5단원_기본3_Q07', unit: '5단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(21, 41);
        const seq = Array.from({ length: 7 }, (_, i) => start + i);
        const blankIdx = rng.int(2, 5);
        const ans = seq[blankIdx];
        const shown = seq.map((v, i) => i === blankIdx ? '㉠' : String(v)).join(' - ');
        return makeItem('1-1_5단원_기본3_Q07', 3, {
          stem: `수의 순서를 생각하며 ㉠에 알맞은 수를 쓰세요. (숫자만 쓰세요)\n[ ${shown} ]`,
          answer: String(ans), answerType: 'short',
          solution: `1씩 커지는 순서이므로 ${seq[blankIdx - 1]} 다음 수는 ${ans}입니다.`,
          params: { start, blankIdx, ans }
        });
      }
    },

    // [45] 1-1_5단원_기본3_Q08 (중 -> 5) 1 작은 수와 1 큰 수 짝
    {
      sourceId: '1-1_5단원_기본3_Q08', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const num = rng.int(22, 48);
        const correct = `${num - 1}, ${num + 1}`;
        const distractors = [
          `${num + 1}, ${num - 1}`,
          `${num - 2}, ${num + 1}`,
          `${num - 1}, ${num + 2}`,
          `${num}, ${num + 1}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_5단원_기본3_Q08', 5, {
          stem: `신발장의 열쇠 번호가 ${num}번일 때, 이 번호보다 1 작은 수와 1 큰 수를 차례로 바르게 짝지은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${num}보다 1 작은 수는 ${num - 1}, 1 큰 수는 ${num + 1}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { num }
        });
      }
    },

    // [46] 1-1_5단원_기본3_Q09 (하 -> 3) TPL_IMG_0176 (목걸이 구슬 수 크기 비교)
    {
      sourceId: '1-1_5단원_기본3_Q09', unit: '5단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const lt = rng.int(1, 3), lo = rng.int(1, 9);
        const rt = rng.int(lt + 1, 4), ro = rng.int(1, 9);
        const lv = lt * 10 + lo, rv = rt * 10 + ro;
        const svg = render('TPL_IMG_0176', { leftNecklaces: lt, leftLoose: lo, rightNecklaces: rt, rightLoose: ro });
        return makeItem('1-1_5단원_기본3_Q09', 3, {
          stem: `그림의 왼쪽 구슬은 ${lv}개입니다. 오른쪽 구슬의 수를 세어 빈칸에 알맞은 수를 쓰세요. (숫자만 쓰세요)\n[ ${lv}은(는) □보다 더 작습니다. ]`,
          answer: String(rv), answerType: 'short',
          solution: `오른쪽은 10개씩 목걸이 ${rt}개와 낱개 ${ro}개로 모두 ${rv}개입니다.`,
          svg, params: { lv, rv }
        });
      }
    },

    // [47] 1-1_5단원_기본3_Q10 (상 -> 7) 붙임딱지 크기 비교 (묶음+낱개 vs 숫자)
    {
      sourceId: '1-1_5단원_기본3_Q10', unit: '5단원', difficulty: 7,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const a = rng.int(25, 49);
        let t = rng.int(2, 4), o = rng.int(1, 9);
        if (t * 10 + o === a) o = o === 9 ? 8 : o + 1;
        const b = t * 10 + o;
        const ans = a > b ? n1 : n2;
        return makeItem('1-1_5단원_기본3_Q10', 7, {
          stem: `붙임딱지를 ${U.josa(n1, '은/는')} ${a}개, ${U.josa(n2, '은/는')} 10개씩 묶음 ${t}개와 낱개 ${o}개를 가지고 있습니다. 붙임딱지를 더 많이 가진 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `${U.josa(n2, '은/는')} ${b}개를 가지고 있습니다. ${a}와 ${b}를 비교하면 더 많이 가진 사람은 ${ans}입니다.`,
          params: { n1, n2, a, b, ans }
        });
      }
    },

    // [48] 1-1_5단원_기본4_Q01 (중 -> 6) 10에 대해 바르게 말한 것 찾기
    {
      sourceId: '1-1_5단원_기본4_Q01', unit: '5단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(2, 8);
        const correct = `${a}과(와) ${10 - a}을(를) 모은 수입니다.`;
        const distractors = [
          '7보다 2 큰 수입니다.',
          '9보다 1 작은 수입니다.',
          '8과 3으로 가를 수 있습니다.',
          '6보다 3 큰 수입니다.'
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_5단원_기본4_Q01', 6, {
          stem: `수 10에 대하여 바르게 설명한 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${a} + ${10 - a} = 10이므로 바르게 설명한 것은 ${mcq.answer}입니다.`,
          params: { a }
        });
      }
    },

    // [49] 1-1_5단원_기본4_Q02 (하 -> 3) 10개씩 묶음 1개와 낱개 o개 쓰기/읽기
    {
      sourceId: '1-1_5단원_기본4_Q02', unit: '5단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const o = rng.int(2, 9);
        const n = 10 + o;
        const correct = `${n}, ${U.readSino50(n)}, ${U.readNative50(n)}`;
        const other = o === 9 ? 8 : o + 1;
        const distractors = [
          `${n}, ${U.readSino50(10 + other)}, ${U.readNative50(n)}`,
          `${n}, ${U.readSino50(n)}, ${U.readNative50(10 + other)}`,
          `${10 + other}, ${U.readSino50(10 + other)}, ${U.readNative50(10 + other)}`,
          `${n}, 십${U.KOR_NATIVE[o]}, ${U.readNative50(n)}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_5단원_기본4_Q02', 3, {
          stem: `'10개씩 묶음 1개와 낱개 ${o}개인 수'를 쓰고 두 가지 방법으로 바르게 읽은 것을 찾아보세요.`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `10개씩 묶음 1개와 낱개 ${o}개는 ${n}이며 '${U.readSino50(n)}' 또는 '${U.readNative50(n)}'(이)라고 읽습니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { o, n }
        });
      }
    },

    // [50] 1-1_5단원_기본4_Q03 (중 -> 6) 10~19 수의 순서 빈칸 짝
    {
      sourceId: '1-1_5단원_기본4_Q03', unit: '5단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const start = rng.int(10, 14);
        const a = start + 2, b = start + 3;
        const correct = `${a}, ${b}`;
        const distractors = [
          `${b}, ${a}`,
          `${a - 1}, ${b}`,
          `${a}, ${b + 1}`,
          `${a + 1}, ${b + 1}`
        ];
        const mcq = U.makeMCQ(rng, correct, distractors);
        return makeItem('1-1_5단원_기본4_Q03', 6, {
          stem: `수의 순서에 알맞게 ㉠, ㉡에 들어갈 수를 차례로 바르게 짝지은 것을 찾아보세요.\n[ ${start} - ${start + 1} - ㉠ - ㉡ - ${start + 4} ]`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `1씩 커지는 순서이므로 ㉠은 ${a}, ㉡은 ${b}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { start, a, b }
        });
      }
    },

    // [51] 1-1_5단원_기본4_Q04 (하 -> 3) TPL_IMG_0177 (A_테마교체: 연과 깃발 모으기)
    {
      sourceId: '1-1_5단원_기본4_Q04', unit: '5단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const a = rng.int(7, 10);
        const b = rng.int(4, 19 - a);
        const ans = a + b;
        const svg = render('TPL_IMG_0177', { kindA: 'kite', countA: a, kindB: 'flag', countB: b, cA: '#fbbf24', cB: '#38bdf8', colsB: 5, xB: 184, yB: 10, gapXB: 30, gapYB: 32 });
        const d = U.numDistractors(rng, ans, 11, 19, 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_5단원_기본4_Q04', 3, {
          stem: `그림의 연과 깃발을 모두 모으면 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `연 ${a}개와 깃발 ${b}개를 모으면 ${a} + ${b} = ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { a, b, ans }
        });
      }
    },

    // [52] 1-1_5단원_기본4_Q05 (중 -> 5) 딸기 나누어 먹기 (가르기)
    {
      sourceId: '1-1_5단원_기본4_Q05', unit: '5단원', difficulty: 5,
      generate(seed) {
        const rng = U.makeRng(seed);
        const name = rng.pick(U.NAMES);
        const total = rng.int(14, 19);
        const sib = rng.int(10, total - 2);
        const ans = total - sib;
        const d = U.numDistractors(rng, ans, 1, 9, 4).map(x => `${x}개`);
        const mcq = U.makeMCQ(rng, `${ans}개`, d);
        return makeItem('1-1_5단원_기본4_Q05', 5, {
          stem: `딸기 ${total}개를 ${U.josa(name, '과/와')} 동생이 모두 나누어 먹었습니다. 동생이 먹은 딸기가 ${sib}개라면 ${U.josa(name, '이/가')} 먹은 딸기는 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `${total}을(를) ${sib}와(과) ${ans}(으)로 가르기할 수 있으므로 ${U.josa(name, '이/가')} 먹은 딸기는 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { name, total, sib, ans }
        });
      }
    },

    // [53] 1-1_5단원_기본4_Q06 (상 -> 8) 10개씩 묶음 수가 가장 많은 것
    {
      sourceId: '1-1_5단원_기본4_Q06', unit: '5단원', difficulty: 8,
      generate(seed) {
        const rng = U.makeRng(seed);
        const tens = rng.sample([10, 20, 30, 40, 50], 4);
        const labels = tens.map((v, i) => i % 2 === 0 ? String(v) : U.readNative50(v));
        const maxV = Math.max(...tens);
        const ans = labels[tens.indexOf(maxV)];
        return makeItem('1-1_5단원_기본4_Q06', 8, {
          stem: `다음 중 10개씩 묶음의 수가 가장 많은 것을 그대로 쓰세요.\n[ ${labels.join('   ')} ]`,
          answer: ans, answerType: 'short',
          solution: `각각 숫자로 바꾸면 ${tens.join(', ')}이므로 10개씩 묶음의 수가 가장 많은 것은 ${ans}(${maxV})입니다.`,
          params: { tens, labels, ans }
        });
      }
    },

    // [54] 1-1_5단원_기본4_Q07 (하 -> 3) TPL_IMG_0178 (바둑돌 10씩 묶어 세기)
    {
      sourceId: '1-1_5단원_기본4_Q07', unit: '5단원', difficulty: 3,
      generate(seed) {
        const rng = U.makeRng(seed);
        const tens = rng.int(2, 4);
        const ones = rng.int(2, 9);
        const ans = tens * 10 + ones;
        const groups = [...Array(tens).fill(10), ones];
        const svg = render('TPL_IMG_0178', { groups, color: 'black' });
        const d = U.numDistractors(rng, ans, Math.max(15, ans - 10), Math.min(50, ans + 10), 4).map(String);
        const mcq = U.makeMCQ(rng, String(ans), d);
        return makeItem('1-1_5단원_기본4_Q07', 3, {
          stem: `그림의 바둑돌은 모두 몇 개인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `10개씩 ${tens}묶음과 낱개 ${ones}개이므로 모두 ${ans}개입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          svg, params: { tens, ones, ans }
        });
      }
    },

    // [55] 1-1_5단원_기본4_Q08 (상 -> 9) 몇십보다 1 작은 수
    {
      sourceId: '1-1_5단원_기본4_Q08', unit: '5단원', difficulty: 9,
      generate(seed) {
        const rng = U.makeRng(seed);
        const base = rng.pick([20, 30, 40, 50]);
        const ans = base - 1;
        return makeItem('1-1_5단원_기본4_Q08', 9, {
          stem: `□ 안에 알맞은 수는 얼마인가요? (숫자만 쓰세요)\n[ □는 ${base}보다 1 작은 수입니다. ]`,
          answer: String(ans), answerType: 'short',
          solution: `${base}보다 1 작은 수는 ${ans}입니다.`,
          params: { base, ans }
        });
      }
    },

    // [56] 1-1_5단원_기본4_Q09 (중 -> 6) 다섯 수 중 가장 작은 수
    {
      sourceId: '1-1_5단원_기본4_Q09', unit: '5단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const vals = U.pickDistinctInts(rng, 11, 50, 5);
        const askMin = rng.int(0, 1) === 1;
        const target = askMin ? Math.min(...vals) : Math.max(...vals);
        const word = askMin ? '가장 작은' : '가장 큰';
        const mcq = U.makeOrderedMCQ(vals.map(String), vals.indexOf(target));
        return makeItem('1-1_5단원_기본4_Q09', 6, {
          stem: `다음 중 ${word} 수는 얼마인가요?`,
          choices: mcq.choices, answer: mcq.answer, answerType: 'mcq',
          solution: `다섯 수의 크기를 비교하면 ${word} 수는 ${target}입니다. 따라서 정답은 ${mcq.answer}입니다.`,
          params: { vals, askMin, target }
        });
      }
    },

    // [57] 1-1_5단원_기본4_Q10 (중 -> 6) 고유어 수 크기 비교 단답(이름)
    {
      sourceId: '1-1_5단원_기본4_Q10', unit: '5단원', difficulty: 6,
      generate(seed) {
        const rng = U.makeRng(seed);
        const [n1, n2] = rng.sample(U.NAMES, 2);
        const [a, b] = U.pickDistinctInts(rng, 21, 50, 2);
        const ans = a > b ? n1 : n2;
        return makeItem('1-1_5단원_기본4_Q10', 6, {
          stem: `줄넘기를 ${U.josa(n1, '은/는')} ${U.readNative50(a)} 번, ${U.josa(n2, '은/는')} ${U.readNative50(b)} 번 했습니다. 줄넘기를 더 많이 한 사람은 누구인가요? (이름만 쓰세요)`,
          answer: ans, answerType: 'short',
          solution: `'${U.readNative50(a)}'은 ${a}, '${U.readNative50(b)}'은 ${b}입니다. ${Math.max(a, b)}이(가) 더 크므로 더 많이 한 사람은 ${ans}입니다.`,
          params: { n1, n2, a, b, ans }
        });
      }
    }
  ];

  root.UNIT5_GENERATORS = GENERATORS;
  if (typeof module === 'object' && module && module.exports) {
    module.exports = GENERATORS;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);


;

/* Unified 1-1 (Units 1~5) Dynamic Problem Generators (276 items) - Node + Browser UMD */
(function (root) {
  'use strict';

  if (typeof require === 'function') {
    if (!root.GEN_UTILS) require('./gen_utils.js');
    if (!root.PT_RUNTIME) require('./pt_bundle_1-1.js');
    if (!root.UNIT1_GENERATORS) require('./unit1_generators.js');
    if (!root.UNIT2_GENERATORS) require('./unit2_generators.js');
    if (!root.UNIT3_GENERATORS) require('./unit3_generators.js');
    if (!root.UNIT4_GENERATORS) require('./unit4_generators.js');
    if (!root.UNIT5_GENERATORS) require('./unit5_generators.js');
  }

  const all = [
    ...(root.UNIT1_GENERATORS || []),
    ...(root.UNIT2_GENERATORS || []),
    ...(root.UNIT3_GENERATORS || []),
    ...(root.UNIT4_GENERATORS || []),
    ...(root.UNIT5_GENERATORS || [])
  ];

  const byId = Object.create(null);
  const byUnit = Object.create(null);
  for (const g of all) {
    byId[g.sourceId] = g;
    (byUnit[g.unit] = byUnit[g.unit] || []).push(g);
  }

  const API = {
    semester: '1-1',
    count: all.length,
    generators: all,
    byId: byId,
    byUnit: byUnit,
    generate(sourceId, seed) {
      const g = byId[sourceId];
      if (!g) throw new Error('Unknown generator sourceId: ' + sourceId);
      return g.generate(seed);
    },
    generateAll(seedBase) {
      const base = seedBase == null ? 1 : seedBase;
      return all.map((g, i) => g.generate(`${base}_${i}_${g.sourceId}`));
    }
  };

  root.GENERATORS_1_1 = API;
  if (typeof module === 'object' && module && module.exports) {
    module.exports = API;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);


;(function(){
  var api = globalThis["GENERATORS_1_1"], map = null;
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
MORE_REGISTER(gen,{"i1101001":"1-1_1단원_기본1_Q01","i1101002":"1-1_1단원_기본1_Q02","i1101003":"1-1_1단원_기본1_Q04","i1101004":"1-1_1단원_기본1_Q05","i1101005":"1-1_1단원_기본1_Q06","i1101006":"1-1_1단원_기본1_Q07","i1101007":"1-1_1단원_기본1_Q08","i1101008":"1-1_1단원_기본1_Q09","i1101009":"1-1_1단원_기본1_Q10","i1101010":"1-1_1단원_기본1_Q11","i1101011":"1-1_1단원_기본1_Q12","i1101012":"1-1_1단원_기본1_Q13","i1101013":"1-1_1단원_기본1_Q14","i1101014":"1-1_1단원_기본1_Q15","i1101015":"1-1_1단원_기본1_Q16","i1101016":"1-1_1단원_기본1_Q17","i1101017":"1-1_1단원_기본1_Q18","i1101018":"1-1_1단원_기본1_Q19","i1101019":"1-1_1단원_기본1_Q20","i1101020":"1-1_1단원_기본2_Q02","i1101021":"1-1_1단원_기본2_Q03","i1101022":"1-1_1단원_기본2_Q04","i1101023":"1-1_1단원_기본2_Q06","i1101024":"1-1_1단원_기본2_Q07","i1101025":"1-1_1단원_기본2_Q08","i1101026":"1-1_1단원_기본2_Q10","i1101027":"1-1_1단원_기본2_Q11","i1101028":"1-1_1단원_기본2_Q12","i1101029":"1-1_1단원_기본2_Q13","i1101030":"1-1_1단원_기본2_Q14","i1101031":"1-1_1단원_기본2_Q15","i1101032":"1-1_1단원_기본2_Q16","i1101033":"1-1_1단원_기본2_Q17","i1101034":"1-1_1단원_기본2_Q18","i1101035":"1-1_1단원_기본2_Q19","i1101036":"1-1_1단원_기본2_Q20","i1101037":"1-1_1단원_기본3_Q02","i1101038":"1-1_1단원_기본3_Q03","i1101039":"1-1_1단원_기본3_Q05","i1101040":"1-1_1단원_기본3_Q06","i1101041":"1-1_1단원_기본3_Q07","i1101042":"1-1_1단원_기본3_Q08","i1101043":"1-1_1단원_기본3_Q09","i1101044":"1-1_1단원_기본3_Q10","i1101045":"1-1_1단원_기본4_Q01","i1101046":"1-1_1단원_기본4_Q02","i1101047":"1-1_1단원_기본4_Q03","i1101048":"1-1_1단원_기본4_Q05","i1101049":"1-1_1단원_기본4_Q06","i1101050":"1-1_1단원_기본4_Q07","i1101051":"1-1_1단원_기본4_Q08","i1101052":"1-1_1단원_기본4_Q09","i1101053":"1-1_1단원_기본4_Q10","i1102001":"1-1_2단원_기본1_Q02","i1102002":"1-1_2단원_기본1_Q03","i1102003":"1-1_2단원_기본1_Q04","i1102004":"1-1_2단원_기본1_Q05","i1102005":"1-1_2단원_기본1_Q06","i1102006":"1-1_2단원_기본1_Q07","i1102007":"1-1_2단원_기본1_Q08","i1102008":"1-1_2단원_기본1_Q09","i1102009":"1-1_2단원_기본1_Q10","i1102010":"1-1_2단원_기본1_Q12","i1102011":"1-1_2단원_기본1_Q13","i1102012":"1-1_2단원_기본1_Q14","i1102013":"1-1_2단원_기본1_Q15","i1102014":"1-1_2단원_기본1_Q16","i1102015":"1-1_2단원_기본1_Q17","i1102016":"1-1_2단원_기본1_Q18","i1102017":"1-1_2단원_기본1_Q19","i1102018":"1-1_2단원_기본1_Q20","i1102019":"1-1_2단원_기본2_Q01","i1102020":"1-1_2단원_기본2_Q03","i1102021":"1-1_2단원_기본2_Q04","i1102022":"1-1_2단원_기본2_Q05","i1102023":"1-1_2단원_기본2_Q06","i1102024":"1-1_2단원_기본2_Q07","i1102025":"1-1_2단원_기본2_Q08","i1102026":"1-1_2단원_기본2_Q09","i1102027":"1-1_2단원_기본2_Q10","i1102028":"1-1_2단원_기본2_Q11","i1102029":"1-1_2단원_기본2_Q12","i1102030":"1-1_2단원_기본2_Q13","i1102031":"1-1_2단원_기본2_Q14","i1102032":"1-1_2단원_기본2_Q15","i1102033":"1-1_2단원_기본2_Q17","i1102034":"1-1_2단원_기본2_Q18","i1102035":"1-1_2단원_기본2_Q19","i1102036":"1-1_2단원_기본2_Q20","i1102037":"1-1_2단원_기본3_Q02","i1102038":"1-1_2단원_기본3_Q03","i1102039":"1-1_2단원_기본3_Q04","i1102040":"1-1_2단원_기본3_Q05","i1102041":"1-1_2단원_기본3_Q06","i1102042":"1-1_2단원_기본3_Q07","i1102043":"1-1_2단원_기본3_Q08","i1102044":"1-1_2단원_기본3_Q09","i1102045":"1-1_2단원_기본3_Q10","i1102046":"1-1_2단원_기본4_Q02","i1102047":"1-1_2단원_기본4_Q03","i1102048":"1-1_2단원_기본4_Q04","i1102049":"1-1_2단원_기본4_Q05","i1102050":"1-1_2단원_기본4_Q06","i1102051":"1-1_2단원_기본4_Q07","i1102052":"1-1_2단원_기본4_Q08","i1102053":"1-1_2단원_기본4_Q09","i1102054":"1-1_2단원_기본4_Q10","i1103001":"1-1_3단원_기본1_Q02","i1103002":"1-1_3단원_기본1_Q03","i1103003":"1-1_3단원_기본1_Q04","i1103004":"1-1_3단원_기본1_Q05","i1103005":"1-1_3단원_기본1_Q06","i1103006":"1-1_3단원_기본1_Q07","i1103007":"1-1_3단원_기본1_Q09","i1103008":"1-1_3단원_기본1_Q10","i1103009":"1-1_3단원_기본1_Q11","i1103010":"1-1_3단원_기본1_Q12","i1103011":"1-1_3단원_기본1_Q13","i1103012":"1-1_3단원_기본1_Q14","i1103013":"1-1_3단원_기본1_Q15","i1103014":"1-1_3단원_기본1_Q16","i1103015":"1-1_3단원_기본1_Q17","i1103016":"1-1_3단원_기본1_Q18","i1103017":"1-1_3단원_기본1_Q19","i1103018":"1-1_3단원_기본1_Q20","i1103019":"1-1_3단원_기본2_Q01","i1103020":"1-1_3단원_기본2_Q02","i1103021":"1-1_3단원_기본2_Q03","i1103022":"1-1_3단원_기본2_Q06","i1103023":"1-1_3단원_기본2_Q07","i1103024":"1-1_3단원_기본2_Q08","i1103025":"1-1_3단원_기본2_Q09","i1103026":"1-1_3단원_기본2_Q10","i1103027":"1-1_3단원_기본2_Q11","i1103028":"1-1_3단원_기본2_Q12","i1103029":"1-1_3단원_기본2_Q13","i1103030":"1-1_3단원_기본2_Q14","i1103031":"1-1_3단원_기본2_Q15","i1103032":"1-1_3단원_기본2_Q16","i1103033":"1-1_3단원_기본2_Q17","i1103034":"1-1_3단원_기본2_Q18","i1103035":"1-1_3단원_기본2_Q19","i1103036":"1-1_3단원_기본2_Q20","i1103037":"1-1_3단원_기본3_Q01","i1103038":"1-1_3단원_기본3_Q02","i1103039":"1-1_3단원_기본3_Q03","i1103040":"1-1_3단원_기본3_Q04","i1103041":"1-1_3단원_기본3_Q05","i1103042":"1-1_3단원_기본3_Q06","i1103043":"1-1_3단원_기본3_Q07","i1103044":"1-1_3단원_기본3_Q09","i1103045":"1-1_3단원_기본3_Q10","i1103046":"1-1_3단원_기본4_Q01","i1103047":"1-1_3단원_기본4_Q02","i1103048":"1-1_3단원_기본4_Q03","i1103049":"1-1_3단원_기본4_Q04","i1103050":"1-1_3단원_기본4_Q05","i1103051":"1-1_3단원_기본4_Q06","i1103052":"1-1_3단원_기본4_Q07","i1103053":"1-1_3단원_기본4_Q08","i1103054":"1-1_3단원_기본4_Q09","i1103055":"1-1_3단원_기본4_Q10","i1104001":"1-1_4단원_기본1_Q01","i1104002":"1-1_4단원_기본1_Q02","i1104003":"1-1_4단원_기본1_Q03","i1104004":"1-1_4단원_기본1_Q04","i1104005":"1-1_4단원_기본1_Q05","i1104006":"1-1_4단원_기본1_Q06","i1104007":"1-1_4단원_기본1_Q07","i1104008":"1-1_4단원_기본1_Q09","i1104009":"1-1_4단원_기본1_Q10","i1104010":"1-1_4단원_기본1_Q11","i1104011":"1-1_4단원_기본1_Q13","i1104012":"1-1_4단원_기본1_Q14","i1104013":"1-1_4단원_기본1_Q15","i1104014":"1-1_4단원_기본1_Q16","i1104015":"1-1_4단원_기본1_Q17","i1104016":"1-1_4단원_기본1_Q18","i1104017":"1-1_4단원_기본1_Q19","i1104018":"1-1_4단원_기본1_Q20","i1104019":"1-1_4단원_기본2_Q01","i1104020":"1-1_4단원_기본2_Q02","i1104021":"1-1_4단원_기본2_Q03","i1104022":"1-1_4단원_기본2_Q04","i1104023":"1-1_4단원_기본2_Q05","i1104024":"1-1_4단원_기본2_Q06","i1104025":"1-1_4단원_기본2_Q07","i1104026":"1-1_4단원_기본2_Q08","i1104027":"1-1_4단원_기본2_Q09","i1104028":"1-1_4단원_기본2_Q10","i1104029":"1-1_4단원_기본2_Q11","i1104030":"1-1_4단원_기본2_Q12","i1104031":"1-1_4단원_기본2_Q13","i1104032":"1-1_4단원_기본2_Q14","i1104033":"1-1_4단원_기본2_Q15","i1104034":"1-1_4단원_기본2_Q16","i1104035":"1-1_4단원_기본2_Q17","i1104036":"1-1_4단원_기본2_Q18","i1104037":"1-1_4단원_기본2_Q19","i1104038":"1-1_4단원_기본2_Q20","i1104039":"1-1_4단원_기본3_Q01","i1104040":"1-1_4단원_기본3_Q02","i1104041":"1-1_4단원_기본3_Q03","i1104042":"1-1_4단원_기본3_Q04","i1104043":"1-1_4단원_기본3_Q05","i1104044":"1-1_4단원_기본3_Q06","i1104045":"1-1_4단원_기본3_Q07","i1104046":"1-1_4단원_기본3_Q08","i1104047":"1-1_4단원_기본3_Q09","i1104048":"1-1_4단원_기본3_Q10","i1104049":"1-1_4단원_기본4_Q02","i1104050":"1-1_4단원_기본4_Q03","i1104051":"1-1_4단원_기본4_Q04","i1104052":"1-1_4단원_기본4_Q05","i1104053":"1-1_4단원_기본4_Q06","i1104054":"1-1_4단원_기본4_Q07","i1104055":"1-1_4단원_기본4_Q08","i1104056":"1-1_4단원_기본4_Q09","i1104057":"1-1_4단원_기본4_Q10","i1105001":"1-1_5단원_기본1_Q01","i1105002":"1-1_5단원_기본1_Q02","i1105003":"1-1_5단원_기본1_Q03","i1105004":"1-1_5단원_기본1_Q04","i1105005":"1-1_5단원_기본1_Q05","i1105006":"1-1_5단원_기본1_Q06","i1105007":"1-1_5단원_기본1_Q07","i1105008":"1-1_5단원_기본1_Q09","i1105009":"1-1_5단원_기본1_Q10","i1105010":"1-1_5단원_기본1_Q11","i1105011":"1-1_5단원_기본1_Q12","i1105012":"1-1_5단원_기본1_Q13","i1105013":"1-1_5단원_기본1_Q14","i1105014":"1-1_5단원_기본1_Q15","i1105015":"1-1_5단원_기본1_Q16","i1105016":"1-1_5단원_기본1_Q17","i1105017":"1-1_5단원_기본1_Q18","i1105018":"1-1_5단원_기본1_Q19","i1105019":"1-1_5단원_기본1_Q20","i1105020":"1-1_5단원_기본2_Q01","i1105021":"1-1_5단원_기본2_Q02","i1105022":"1-1_5단원_기본2_Q03","i1105023":"1-1_5단원_기본2_Q04","i1105024":"1-1_5단원_기본2_Q06","i1105025":"1-1_5단원_기본2_Q07","i1105026":"1-1_5단원_기본2_Q08","i1105027":"1-1_5단원_기본2_Q09","i1105028":"1-1_5단원_기본2_Q10","i1105029":"1-1_5단원_기본2_Q11","i1105030":"1-1_5단원_기본2_Q12","i1105032":"1-1_5단원_기본2_Q14","i1105033":"1-1_5단원_기본2_Q15","i1105034":"1-1_5단원_기본2_Q16","i1105035":"1-1_5단원_기본2_Q17","i1105036":"1-1_5단원_기본2_Q18","i1105037":"1-1_5단원_기본2_Q19","i1105038":"1-1_5단원_기본2_Q20","i1105039":"1-1_5단원_기본3_Q01","i1105040":"1-1_5단원_기본3_Q03","i1105041":"1-1_5단원_기본3_Q04","i1105042":"1-1_5단원_기본3_Q05","i1105043":"1-1_5단원_기본3_Q06","i1105044":"1-1_5단원_기본3_Q07","i1105045":"1-1_5단원_기본3_Q08","i1105046":"1-1_5단원_기본3_Q09","i1105047":"1-1_5단원_기본3_Q10","i1105048":"1-1_5단원_기본4_Q01","i1105049":"1-1_5단원_기본4_Q02","i1105050":"1-1_5단원_기본4_Q03","i1105051":"1-1_5단원_기본4_Q04","i1105052":"1-1_5단원_기본4_Q05","i1105053":"1-1_5단원_기본4_Q06","i1105054":"1-1_5단원_기본4_Q07","i1105055":"1-1_5단원_기본4_Q08","i1105056":"1-1_5단원_기본4_Q09","i1105057":"1-1_5단원_기본4_Q10"});}
