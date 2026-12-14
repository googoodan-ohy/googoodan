// ---- add_12
if(!CALLS['add_12']){CALLS['add_12']=1;
const gen=(function(){var window=Object.create(self),document=undefined;
return (function(globalThis,self){
var window = globalThis, self = globalThis;

/* Unified Picture_Tool & Stage-2 Templates Bundle for Grade 1 Semester 2 (162 templates) */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.PT_BUNDLE = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function() {
  'use strict';
  const MODULES = {
    "b4/pt_core.js": (function(module, exports, require, globalThis) {
/* Picture_Tool Core Helpers for Elementary 1-2 Batch 4 (Units 1, 2, 4)
 * PT IIFE specification: exports PT on globalThis and module.exports.
 * WeasyPrint-safe: uses dual-layer <text> halos (never paint-order="stroke").
 */
(function (root, hostModule) {
  'use strict';

  const FONT_SANS = "'Noto Sans KR', 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif";
  const FONT_NUM = "'Noto Sans KR', 'DejaVu Sans', 'Malgun Gothic', sans-serif";

  function fmt(n) {
    return Number(Number(n).toFixed(2));
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function haloText(x, y, text, opts) {
    const o = opts || {};
    const fs = o.fontSize || 14;
    const fw = o.fontWeight || '700';
    const ff = o.fontFamily || FONT_NUM;
    const fill = o.fill || '#111827';
    const halo = o.haloColor || '#ffffff';
    const haloW = o.haloWidth != null ? o.haloWidth : 3.5;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const t = esc(text);
    return (
      `<text x="${fmt(x)}" y="${fmt(y)}" font-family="${ff}" font-size="${fs}" font-weight="${fw}" text-anchor="${anchor}" dominant-baseline="${baseline}" fill="none" stroke="${halo}" stroke-width="${haloW}" stroke-linejoin="round">${t}</text>` +
      `<text x="${fmt(x)}" y="${fmt(y)}" font-family="${ff}" font-size="${fs}" font-weight="${fw}" text-anchor="${anchor}" dominant-baseline="${baseline}" fill="${fill}">${t}</text>`
    );
  }

  function svgWrap(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(w)} ${fmt(h)}" width="${fmt(w)}" height="${fmt(h)}" style="max-width:100%;height:auto;display:block;">${body}</svg>`;
  }

  // Shared geometric object icon renderer centered at (cx, cy) within radius r
  function drawIcon(kind, cx, cy, r, color) {
    const c = color || '#3b82f6';
    switch (kind) {
      case 'tulip': {
        const s = r * 0.85;
        return `<g>
          <path d="M${fmt(cx)} ${fmt(cy + s * 0.1)} L${fmt(cx)} ${fmt(cy + s)}" stroke="#16a34a" stroke-width="${fmt(r * 0.18)}" stroke-linecap="round"/>
          <path d="M${fmt(cx)} ${fmt(cy + s * 0.75)} Q${fmt(cx - s * 0.55)} ${fmt(cy + s * 0.4)} ${fmt(cx - s * 0.45)} ${fmt(cy + s * 0.9)}" fill="#22c55e" stroke="#15803d" stroke-width="0.9"/>
          <path d="M${fmt(cx - s * 0.52)} ${fmt(cy - s * 0.55)} C${fmt(cx - s * 0.6)} ${fmt(cy + s * 0.25)}, ${fmt(cx + s * 0.6)} ${fmt(cy + s * 0.25)}, ${fmt(cx + s * 0.52)} ${fmt(cy - s * 0.55)} L${fmt(cx + s * 0.22)} ${fmt(cy - s * 0.22)} L${fmt(cx)} ${fmt(cy - s * 0.65)} L${fmt(cx - s * 0.22)} ${fmt(cy - s * 0.22)} Z" fill="${c}" stroke="#1f2937" stroke-width="1"/>
        </g>`;
      }
      case 'star': {
        let pts = [];
        for (let i = 0; i < 10; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI) / 5;
          const rr = i % 2 === 0 ? r * 0.92 : r * 0.42;
          pts.push(`${fmt(cx + rr * Math.cos(ang))},${fmt(cy + rr * Math.sin(ang))}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="${c}" stroke="#1f2937" stroke-width="1.1" stroke-linejoin="round"/>`;
      }
      case 'lemon': {
        return `<g>
          <ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r * 0.88)}" ry="${fmt(r * 0.62)}" fill="${c}" stroke="#a16207" stroke-width="1.2"/>
          <circle cx="${fmt(cx - r * 0.88)}" cy="${fmt(cy)}" r="${fmt(r * 0.12)}" fill="${c}" stroke="#a16207" stroke-width="1"/>
          <circle cx="${fmt(cx + r * 0.88)}" cy="${fmt(cy)}" r="${fmt(r * 0.12)}" fill="${c}" stroke="#a16207" stroke-width="1"/>
          <ellipse cx="${fmt(cx + r * 0.25)}" cy="${fmt(cy - r * 0.62)}" rx="${fmt(r * 0.28)}" ry="${fmt(r * 0.14)}" transform="rotate(-25 ${fmt(cx + r * 0.25)} ${fmt(cy - r * 0.62)})" fill="#22c55e" stroke="#15803d" stroke-width="0.9"/>
        </g>`;
      }
      case 'candy': {
        return `<g>
          <polygon points="${fmt(cx - r * 0.55)},${fmt(cy)} ${fmt(cx - r * 0.95)},${fmt(cy - r * 0.35)} ${fmt(cx - r * 0.95)},${fmt(cy + r * 0.35)}" fill="${c}" stroke="#1f2937" stroke-width="1"/>
          <polygon points="${fmt(cx + r * 0.55)},${fmt(cy)} ${fmt(cx + r * 0.95)},${fmt(cy - r * 0.35)} ${fmt(cx + r * 0.95)},${fmt(cy + r * 0.35)}" fill="${c}" stroke="#1f2937" stroke-width="1"/>
          <ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r * 0.58)}" ry="${fmt(r * 0.46)}" fill="${c}" stroke="#1f2937" stroke-width="1.1"/>
          <path d="M${fmt(cx - r * 0.2)} ${fmt(cy - r * 0.35)} Q${fmt(cx)} ${fmt(cy)} ${fmt(cx - r * 0.2)} ${fmt(cy + r * 0.35)}" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
        </g>`;
      }
      case 'cookie': {
        return `<g>
          <circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.82)}" fill="#eab308" stroke="#92400e" stroke-width="1.2"/>
          <circle cx="${fmt(cx - r * 0.28)}" cy="${fmt(cy - r * 0.22)}" r="${fmt(r * 0.12)}" fill="#78350f"/>
          <circle cx="${fmt(cx + r * 0.3)}" cy="${fmt(cy - r * 0.1)}" r="${fmt(r * 0.11)}" fill="#78350f"/>
          <circle cx="${fmt(cx - r * 0.08)}" cy="${fmt(cy + r * 0.3)}" r="${fmt(r * 0.13)}" fill="#78350f"/>
        </g>`;
      }
      case 'muffin': {
        return `<g>
          <polygon points="${fmt(cx - r * 0.65)},${fmt(cy)} ${fmt(cx + r * 0.65)},${fmt(cy)} ${fmt(cx + r * 0.45)},${fmt(cy + r * 0.78)} ${fmt(cx - r * 0.45)},${fmt(cy + r * 0.78)}" fill="#f59e0b" stroke="#78350f" stroke-width="1.1"/>
          <path d="M${fmt(cx - r * 0.75)} ${fmt(cy)} C${fmt(cx - r * 0.8)} ${fmt(cy - r * 0.8)}, ${fmt(cx + r * 0.8)} ${fmt(cy - r * 0.8)}, ${fmt(cx + r * 0.75)} ${fmt(cy)} Z" fill="#f472b6" stroke="#9d174d" stroke-width="1.1"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.65)}" r="${fmt(r * 0.15)}" fill="#ef4444"/>
        </g>`;
      }
      case 'macaron': {
        return `<g>
          <rect x="${fmt(cx - r * 0.78)}" y="${fmt(cy - r * 0.55)}" width="${fmt(r * 1.56)}" height="${fmt(r * 0.42)}" rx="${fmt(r * 0.22)}" fill="${c}" stroke="#1f2937" stroke-width="1"/>
          <rect x="${fmt(cx - r * 0.82)}" y="${fmt(cy - r * 0.13)}" width="${fmt(r * 1.64)}" height="${fmt(r * 0.26)}" rx="${fmt(r * 0.1)}" fill="#fef3c7" stroke="#78350f" stroke-width="0.9"/>
          <rect x="${fmt(cx - r * 0.78)}" y="${fmt(cy + r * 0.13)}" width="${fmt(r * 1.56)}" height="${fmt(r * 0.42)}" rx="${fmt(r * 0.22)}" fill="${c}" stroke="#1f2937" stroke-width="1"/>
        </g>`;
      }
      case 'donut': {
        return `<g>
          <circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.82)}" fill="#f59e0b" stroke="#78350f" stroke-width="1.1"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.72)}" fill="${c}" opacity="0.85"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.28)}" fill="#ffffff" stroke="#78350f" stroke-width="1"/>
        </g>`;
      }
      case 'acorn': {
        return `<g>
          <path d="M${fmt(cx - r * 0.62)} ${fmt(cy - r * 0.1)} C${fmt(cx - r * 0.62)} ${fmt(cy + r * 0.65)}, ${fmt(cx)} ${fmt(cy + r * 0.9)}, ${fmt(cx)} ${fmt(cy + r * 0.9)} C${fmt(cx)} ${fmt(cy + r * 0.9)}, ${fmt(cx + r * 0.62)} ${fmt(cy + r * 0.65)}, ${fmt(cx + r * 0.62)} ${fmt(cy - r * 0.1)} Z" fill="#d97706" stroke="#78350f" stroke-width="1.1"/>
          <path d="M${fmt(cx - r * 0.75)} ${fmt(cy - r * 0.08)} C${fmt(cx - r * 0.75)} ${fmt(cy - r * 0.68)}, ${fmt(cx + r * 0.75)} ${fmt(cy - r * 0.68)}, ${fmt(cx + r * 0.75)} ${fmt(cy - r * 0.08)} Z" fill="#78350f" stroke="#451a03" stroke-width="1.1"/>
          <line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.55)}" x2="${fmt(cx)}" y2="${fmt(cy - r * 0.85)}" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
        </g>`;
      }
      case 'marble': {
        return `<g>
          <circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.78)}" fill="${c}" stroke="#1e293b" stroke-width="1.1"/>
          <ellipse cx="${fmt(cx - r * 0.25)}" cy="${fmt(cy - r * 0.28)}" rx="${fmt(r * 0.24)}" ry="${fmt(r * 0.14)}" transform="rotate(-30 ${fmt(cx - r * 0.25)} ${fmt(cy - r * 0.28)})" fill="#ffffff" opacity="0.7"/>
        </g>`;
      }
      case 'flower': {
        let petals = '';
        for (let i = 0; i < 5; i++) {
          const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          petals += `<circle cx="${fmt(cx + r * 0.44 * Math.cos(a))}" cy="${fmt(cy + r * 0.44 * Math.sin(a))}" r="${fmt(r * 0.34)}" fill="${c}" stroke="#1f2937" stroke-width="0.9"/>`;
        }
        return `<g>${petals}<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.28)}" fill="#facc15" stroke="#1f2937" stroke-width="0.9"/></g>`;
      }
      case 'ladybug': {
        return `<g>
          <circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.45)}" r="${fmt(r * 0.3)}" fill="#111827"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.1)}" r="${fmt(r * 0.65)}" fill="${c}" stroke="#111827" stroke-width="1.1"/>
          <line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.52)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.75)}" stroke="#111827" stroke-width="1.2"/>
          <circle cx="${fmt(cx - r * 0.28)}" cy="${fmt(cy)}" r="${fmt(r * 0.1)}" fill="#111827"/>
          <circle cx="${fmt(cx + r * 0.28)}" cy="${fmt(cy + r * 0.2)}" r="${fmt(r * 0.1)}" fill="#111827"/>
        </g>`;
      }
      case 'juiceBox': {
        return `<g>
          <rect x="${fmt(cx - r * 0.52)}" y="${fmt(cy - r * 0.55)}" width="${fmt(r * 1.04)}" height="${fmt(r * 1.25)}" rx="2" fill="#fb923c" stroke="#9a3412" stroke-width="1.1"/>
          <rect x="${fmt(cx - r * 0.52)}" y="${fmt(cy - r * 0.15)}" width="${fmt(r * 1.04)}" height="${fmt(r * 0.42)}" fill="#fef3c7"/>
          <path d="M${fmt(cx + r * 0.2)} ${fmt(cy - r * 0.55)} L${fmt(cx + r * 0.2)} ${fmt(cy - r * 0.85)} L${fmt(cx + r * 0.55)} ${fmt(cy - r * 0.95)}" fill="none" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round"/>
        </g>`;
      }
      case 'cup': {
        return `<g>
          <polygon points="${fmt(cx - r * 0.55)},${fmt(cy - r * 0.55)} ${fmt(cx + r * 0.55)},${fmt(cy - r * 0.55)} ${fmt(cx + r * 0.4)},${fmt(cy + r * 0.7)} ${fmt(cx - r * 0.4)},${fmt(cy + r * 0.7)}" fill="#38bdf8" stroke="#0369a1" stroke-width="1.1"/>
          <ellipse cx="${fmt(cx)}" cy="${fmt(cy - r * 0.55)}" rx="${fmt(r * 0.55)}" ry="${fmt(r * 0.14)}" fill="#bae6fd" stroke="#0369a1" stroke-width="1"/>
        </g>`;
      }
      case 'bottle': {
        return `<g>
          <rect x="${fmt(cx - r * 0.22)}" y="${fmt(cy - r * 0.85)}" width="${fmt(r * 0.44)}" height="${fmt(r * 0.28)}" rx="1.5" fill="#2563eb" stroke="#1e3a8a" stroke-width="1"/>
          <rect x="${fmt(cx - r * 0.42)}" y="${fmt(cy - r * 0.57)}" width="${fmt(r * 0.84)}" height="${fmt(r * 1.3)}" rx="3" fill="#e0f2fe" stroke="#1e3a8a" stroke-width="1.1"/>
          <rect x="${fmt(cx - r * 0.42)}" y="${fmt(cy - r * 0.1)}" width="${fmt(r * 0.84)}" height="${fmt(r * 0.45)}" fill="#60a5fa"/>
        </g>`;
      }
      case 'marker': {
        return `<g>
          <polygon points="${fmt(cx)},${fmt(cy - r * 0.95)} ${fmt(cx - r * 0.22)},${fmt(cy - r * 0.55)} ${fmt(cx + r * 0.22)},${fmt(cy - r * 0.55)}" fill="${c}" stroke="#1f2937" stroke-width="0.9"/>
          <rect x="${fmt(cx - r * 0.24)}" y="${fmt(cy - r * 0.55)}" width="${fmt(r * 0.48)}" height="${fmt(r * 1.45)}" rx="1.5" fill="${c}" stroke="#1f2937" stroke-width="1"/>
          <rect x="${fmt(cx - r * 0.24)}" y="${fmt(cy + r * 0.55)}" width="${fmt(r * 0.48)}" height="${fmt(r * 0.35)}" fill="#f8fafc" stroke="#1f2937" stroke-width="0.9"/>
        </g>`;
      }
      case 'brush': {
        return `<g>
          <path d="M${fmt(cx)} ${fmt(cy - r * 0.95)} Q${fmt(cx + r * 0.35)} ${fmt(cy - r * 0.55)} ${fmt(cx + r * 0.18)} ${fmt(cy - r * 0.38)} L${fmt(cx - r * 0.18)} ${fmt(cy - r * 0.38)} Q${fmt(cx - r * 0.35)} ${fmt(cy - r * 0.55)} ${fmt(cx)} ${fmt(cy - r * 0.95)} Z" fill="#92400e" stroke="#1f2937" stroke-width="0.9"/>
          <rect x="${fmt(cx - r * 0.18)}" y="${fmt(cy - r * 0.38)}" width="${fmt(r * 0.36)}" height="${fmt(r * 0.25)}" fill="#cbd5e1" stroke="#1f2937" stroke-width="0.8"/>
          <rect x="${fmt(cx - r * 0.15)}" y="${fmt(cy - r * 0.13)}" width="${fmt(r * 0.3)}" height="${fmt(r * 1.05)}" rx="1.5" fill="${c}" stroke="#1f2937" stroke-width="0.9"/>
        </g>`;
      }
      case 'crayon': {
        return `<g>
          <polygon points="${fmt(cx)},${fmt(cy - r * 0.95)} ${fmt(cx - r * 0.25)},${fmt(cy - r * 0.5)} ${fmt(cx + r * 0.25)},${fmt(cy - r * 0.5)}" fill="${c}" stroke="#1f2937" stroke-width="0.9"/>
          <rect x="${fmt(cx - r * 0.25)}" y="${fmt(cy - r * 0.5)}" width="${fmt(r * 0.5)}" height="${fmt(r * 1.4)}" fill="${c}" stroke="#1f2937" stroke-width="0.9"/>
          <rect x="${fmt(cx - r * 0.25)}" y="${fmt(cy - r * 0.25)}" width="${fmt(r * 0.5)}" height="${fmt(r * 0.2)}" fill="#1f2937"/>
          <rect x="${fmt(cx - r * 0.25)}" y="${fmt(cy + r * 0.45)}" width="${fmt(r * 0.5)}" height="${fmt(r * 0.2)}" fill="#1f2937"/>
        </g>`;
      }
      case 'cupcake': {
        return `<g>
          <polygon points="${fmt(cx - r * 0.55)},${fmt(cy + r * 0.05)} ${fmt(cx + r * 0.55)},${fmt(cy + r * 0.05)} ${fmt(cx + r * 0.4)},${fmt(cy + r * 0.8)} ${fmt(cx - r * 0.4)},${fmt(cy + r * 0.8)}" fill="#f472b6" stroke="#9d174d" stroke-width="1"/>
          <path d="M${fmt(cx - r * 0.65)} ${fmt(cy + r * 0.05)} C${fmt(cx - r * 0.7)} ${fmt(cy - r * 0.7)}, ${fmt(cx + r * 0.7)} ${fmt(cy - r * 0.7)}, ${fmt(cx + r * 0.65)} ${fmt(cy + r * 0.05)} Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.55)}" r="${fmt(r * 0.16)}" fill="#ef4444"/>
        </g>`;
      }
      case 'lollipop': {
        return `<g>
          <line x1="${fmt(cx)}" y1="${fmt(cy + r * 0.1)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.92)}" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.2)}" r="${fmt(r * 0.58)}" fill="${c}" stroke="#1f2937" stroke-width="1"/>
          <path d="M${fmt(cx)} ${fmt(cy - r * 0.2)} m-${fmt(r * 0.25)} 0 a${fmt(r * 0.25)} ${fmt(r * 0.25)} 0 1 0 ${fmt(r * 0.5)} 0" fill="none" stroke="#ffffff" stroke-width="1.6"/>
        </g>`;
      }
      case 'strawberry': {
        return `<g>
          <path d="M${fmt(cx - r * 0.65)} ${fmt(cy - r * 0.25)} C${fmt(cx - r * 0.72)} ${fmt(cy + r * 0.35)}, ${fmt(cx)} ${fmt(cy + r * 0.88)}, ${fmt(cx)} ${fmt(cy + r * 0.88)} C${fmt(cx)} ${fmt(cy + r * 0.88)}, ${fmt(cx + r * 0.72)} ${fmt(cy + r * 0.35)}, ${fmt(cx + r * 0.65)} ${fmt(cy - r * 0.25)} C${fmt(cx + r * 0.4)} ${fmt(cy - r * 0.55)}, ${fmt(cx - r * 0.4)} ${fmt(cy - r * 0.55)}, ${fmt(cx - r * 0.65)} ${fmt(cy - r * 0.25)} Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.1"/>
          <path d="M${fmt(cx - r * 0.45)} ${fmt(cy - r * 0.42)} L${fmt(cx)} ${fmt(cy - r * 0.75)} L${fmt(cx + r * 0.45)} ${fmt(cy - r * 0.42)} L${fmt(cx)} ${fmt(cy - r * 0.28)} Z" fill="#22c55e" stroke="#15803d" stroke-width="0.9"/>
          <circle cx="${fmt(cx - r * 0.2)}" cy="${fmt(cy + r * 0.05)}" r="1" fill="#fef08a"/>
          <circle cx="${fmt(cx + r * 0.22)}" cy="${fmt(cy + r * 0.08)}" r="1" fill="#fef08a"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.35)}" r="1" fill="#fef08a"/>
        </g>`;
      }
      case 'kiwi': {
        return `<g>
          <circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.78)}" fill="#84cc16" stroke="#3f6212" stroke-width="1.2"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.32)}" fill="#ecfccb"/>
          <circle cx="${fmt(cx - r * 0.4)}" cy="${fmt(cy)}" r="1" fill="#1f2937"/>
          <circle cx="${fmt(cx + r * 0.4)}" cy="${fmt(cy)}" r="1" fill="#1f2937"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.4)}" r="1" fill="#1f2937"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.4)}" r="1" fill="#1f2937"/>
        </g>`;
      }
      case 'blueberry': {
        return `<g>
          <circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.08)}" r="${fmt(r * 0.72)}" fill="#4f46e5" stroke="#312e81" stroke-width="1.1"/>
          <polygon points="${fmt(cx - r * 0.28)},${fmt(cy - r * 0.62)} ${fmt(cx)},${fmt(cy - r * 0.82)} ${fmt(cx + r * 0.28)},${fmt(cy - r * 0.62)}" fill="#312e81"/>
          <circle cx="${fmt(cx - r * 0.24)}" cy="${fmt(cy - r * 0.15)}" r="${fmt(r * 0.16)}" fill="#818cf8" opacity="0.7"/>
        </g>`;
      }
      case 'can': {
        return `<g>
          <rect x="${fmt(cx - r * 0.48)}" y="${fmt(cy - r * 0.65)}" width="${fmt(r * 0.96)}" height="${fmt(r * 1.35)}" rx="3" fill="${c}" stroke="#1f2937" stroke-width="1.1"/>
          <ellipse cx="${fmt(cx)}" cy="${fmt(cy - r * 0.65)}" rx="${fmt(r * 0.48)}" ry="${fmt(r * 0.14)}" fill="#e2e8f0" stroke="#1f2937" stroke-width="1"/>
          <rect x="${fmt(cx - r * 0.48)}" y="${fmt(cy - r * 0.2)}" width="${fmt(r * 0.96)}" height="${fmt(r * 0.45)}" fill="#fef08a" opacity="0.85"/>
        </g>`;
      }
      case 'glue': {
        return `<g>
          <rect x="${fmt(cx - r * 0.36)}" y="${fmt(cy - r * 0.85)}" width="${fmt(r * 0.72)}" height="${fmt(r * 0.35)}" rx="2" fill="#ef4444" stroke="#1f2937" stroke-width="1"/>
          <rect x="${fmt(cx - r * 0.42)}" y="${fmt(cy - r * 0.5)}" width="${fmt(r * 0.84)}" height="${fmt(r * 1.25)}" rx="2" fill="#fef08a" stroke="#1f2937" stroke-width="1.1"/>
          <rect x="${fmt(cx - r * 0.42)}" y="${fmt(cy + r * 0.45)}" width="${fmt(r * 0.84)}" height="${fmt(r * 0.3)}" fill="#3b82f6" stroke="#1f2937" stroke-width="1"/>
        </g>`;
      }
      case 'pot': {
        return `<g>
          <polygon points="${fmt(cx - r * 0.62)},${fmt(cy - r * 0.2)} ${fmt(cx + r * 0.62)},${fmt(cy - r * 0.2)} ${fmt(cx + r * 0.42)},${fmt(cy + r * 0.82)} ${fmt(cx - r * 0.42)},${fmt(cy + r * 0.82)}" fill="#d97706" stroke="#78350f" stroke-width="1.1"/>
          <rect x="${fmt(cx - r * 0.7)}" y="${fmt(cy - r * 0.38)}" width="${fmt(r * 1.4)}" height="${fmt(r * 0.24)}" rx="2" fill="#b45309" stroke="#78350f" stroke-width="1"/>
        </g>`;
      }
      case 'starfish': {
        let pts = [];
        for (let i = 0; i < 10; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI) / 5;
          const rr = i % 2 === 0 ? r * 0.88 : r * 0.36;
          pts.push(`${fmt(cx + rr * Math.cos(ang))},${fmt(cy + rr * Math.sin(ang))}`);
        }
        return `<polygon points="${pts.join(' ')}" fill="${c}" stroke="#9a3412" stroke-width="1.1" stroke-linejoin="round"/>`;
      }
      case 'boat': {
        return `<g>
          <polygon points="${fmt(cx - r * 0.85)},${fmt(cy + r * 0.15)} ${fmt(cx + r * 0.85)},${fmt(cy + r * 0.15)} ${fmt(cx + r * 0.55)},${fmt(cy + r * 0.65)} ${fmt(cx - r * 0.55)},${fmt(cy + r * 0.65)}" fill="${c}" stroke="#1e293b" stroke-width="1.1"/>
          <polygon points="${fmt(cx)},${fmt(cy - r * 0.75)} ${fmt(cx + r * 0.58)},${fmt(cy + r * 0.1)} ${fmt(cx)},${fmt(cy + r * 0.1)}" fill="#fef3c7" stroke="#1e293b" stroke-width="1"/>
          <line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.75)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.15)}" stroke="#1e293b" stroke-width="1.4"/>
        </g>`;
      }
      case 'bouquet': {
        return `<g>
          <polygon points="${fmt(cx - r * 0.5)},${fmt(cy + r * 0.05)} ${fmt(cx + r * 0.5)},${fmt(cy + r * 0.05)} ${fmt(cx)},${fmt(cy + r * 0.85)}" fill="#fde047" stroke="#a16207" stroke-width="1"/>
          <circle cx="${fmt(cx - r * 0.32)}" cy="${fmt(cy - r * 0.25)}" r="${fmt(r * 0.3)}" fill="#f472b6" stroke="#9d174d" stroke-width="0.9"/>
          <circle cx="${fmt(cx + r * 0.32)}" cy="${fmt(cy - r * 0.25)}" r="${fmt(r * 0.3)}" fill="#a78bfa" stroke="#5b21b6" stroke-width="0.9"/>
          <circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.45)}" r="${fmt(r * 0.32)}" fill="#fb7185" stroke="#9f1239" stroke-width="0.9"/>
        </g>`;
      }
      case 'submarine': {
        return `<g>
          <rect x="${fmt(cx - r * 0.25)}" y="${fmt(cy - r * 0.68)}" width="${fmt(r * 0.5)}" height="${fmt(r * 0.35)}" rx="2" fill="${c}" stroke="#1e293b" stroke-width="1"/>
          <ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r * 0.92)}" ry="${fmt(r * 0.46)}" fill="${c}" stroke="#1e293b" stroke-width="1.2"/>
          <circle cx="${fmt(cx - r * 0.35)}" cy="${fmt(cy)}" r="${fmt(r * 0.16)}" fill="#e0f2fe" stroke="#1e293b" stroke-width="0.9"/>
          <circle cx="${fmt(cx + r * 0.15)}" cy="${fmt(cy)}" r="${fmt(r * 0.16)}" fill="#e0f2fe" stroke="#1e293b" stroke-width="0.9"/>
        </g>`;
      }
      case 'duck': {
        return `<g>
          <ellipse cx="${fmt(cx - r * 0.08)}" cy="${fmt(cy + r * 0.22)}" rx="${fmt(r * 0.68)}" ry="${fmt(r * 0.44)}" fill="#fde047" stroke="#a16207" stroke-width="1.1"/>
          <circle cx="${fmt(cx + r * 0.38)}" cy="${fmt(cy - r * 0.32)}" r="${fmt(r * 0.34)}" fill="#fde047" stroke="#a16207" stroke-width="1.1"/>
          <polygon points="${fmt(cx + r * 0.68)},${fmt(cy - r * 0.34)} ${fmt(cx + r * 0.98)},${fmt(cy - r * 0.26)} ${fmt(cx + r * 0.68)},${fmt(cy - r * 0.18)}" fill="#f97316" stroke="#9a3412" stroke-width="0.9"/>
          <circle cx="${fmt(cx + r * 0.48)}" cy="${fmt(cy - r * 0.38)}" r="${fmt(r * 0.07)}" fill="#111827"/>
        </g>`;
      }
      case 'fish': {
        return `<g>
          <polygon points="${fmt(cx - r * 0.45)},${fmt(cy)} ${fmt(cx - r * 0.92)},${fmt(cy - r * 0.38)} ${fmt(cx - r * 0.92)},${fmt(cy + r * 0.38)}" fill="${c}" stroke="#1e293b" stroke-width="1"/>
          <ellipse cx="${fmt(cx + r * 0.1)}" cy="${fmt(cy)}" rx="${fmt(r * 0.62)}" ry="${fmt(r * 0.42)}" fill="${c}" stroke="#1e293b" stroke-width="1.1"/>
          <circle cx="${fmt(cx + r * 0.4)}" cy="${fmt(cy - r * 0.1)}" r="${fmt(r * 0.08)}" fill="#111827"/>
        </g>`;
      }
      case 'racket': {
        return `<g>
          <rect x="${fmt(cx - r * 0.1)}" y="${fmt(cy + r * 0.15)}" width="${fmt(r * 0.2)}" height="${fmt(r * 0.85)}" rx="2" fill="#92400e" stroke="#451a03" stroke-width="0.9"/>
          <ellipse cx="${fmt(cx)}" cy="${fmt(cy - r * 0.32)}" rx="${fmt(r * 0.46)}" ry="${fmt(r * 0.58)}" fill="#e0f2fe" stroke="${c}" stroke-width="2.2"/>
          <line x1="${fmt(cx - r * 0.25)}" y1="${fmt(cy - r * 0.72)}" x2="${fmt(cx - r * 0.25)}" y2="${fmt(cy + r * 0.08)}" stroke="#94a3b8" stroke-width="0.7"/>
          <line x1="${fmt(cx + r * 0.25)}" y1="${fmt(cy - r * 0.72)}" x2="${fmt(cx + r * 0.25)}" y2="${fmt(cy + r * 0.08)}" stroke="#94a3b8" stroke-width="0.7"/>
          <line x1="${fmt(cx - r * 0.38)}" y1="${fmt(cy - r * 0.32)}" x2="${fmt(cx + r * 0.38)}" y2="${fmt(cy - r * 0.32)}" stroke="#94a3b8" stroke-width="0.7"/>
        </g>`;
      }
      case 'umbrella': {
        return `<g>
          <path d="M${fmt(cx)} ${fmt(cy - r * 0.1)} L${fmt(cx)} ${fmt(cy + r * 0.72)} A${fmt(r * 0.18)} ${fmt(r * 0.18)} 0 0 0 ${fmt(cx + r * 0.34)} ${fmt(cy + r * 0.72)}" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M${fmt(cx - r * 0.82)} ${fmt(cy - r * 0.05)} C${fmt(cx - r * 0.82)} ${fmt(cy - r * 0.92)}, ${fmt(cx + r * 0.82)} ${fmt(cy - r * 0.92)}, ${fmt(cx + r * 0.82)} ${fmt(cy - r * 0.05)} Z" fill="${c}" stroke="#1e293b" stroke-width="1.1"/>
        </g>`;
      }
      default:
        return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.75)}" fill="${c}" stroke="#1f2937" stroke-width="1.1"/>`;
    }
  }

  // Unit cube & ten-rod helper (isometric-style clean 3D block)
  function drawUnitCube(x, y, s, fill) {
    const c = fill || '#2563eb';
    const d = s * 0.32;
    return `<g>
      <rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(s)}" height="${fmt(s)}" fill="${c}" stroke="#1e293b" stroke-width="1"/>
      <polygon points="${fmt(x)},${fmt(y)} ${fmt(x + d)},${fmt(y - d)} ${fmt(x + s + d)},${fmt(y - d)} ${fmt(x + s)},${fmt(y)}" fill="#60a5fa" stroke="#1e293b" stroke-width="0.9" stroke-linejoin="round"/>
      <polygon points="${fmt(x + s)},${fmt(y)} ${fmt(x + s + d)},${fmt(y - d)} ${fmt(x + s + d)},${fmt(y + s - d)} ${fmt(x + s)},${fmt(y + s)}" fill="#1d4ed8" stroke="#1e293b" stroke-width="0.9" stroke-linejoin="round"/>
      <circle cx="${fmt(x + s * 0.5)}" cy="${fmt(y + s * 0.5)}" r="${fmt(s * 0.22)}" fill="none" stroke="#1e293b" stroke-width="0.8"/>
    </g>`;
  }

  function drawTenRodV(x, y, s, fill) {
    const c = fill || '#2563eb';
    const d = s * 0.32;
    let out = `<g>`;
    out += `<polygon points="${fmt(x)},${fmt(y)} ${fmt(x + d)},${fmt(y - d)} ${fmt(x + s + d)},${fmt(y - d)} ${fmt(x + s)},${fmt(y)}" fill="#60a5fa" stroke="#1e293b" stroke-width="0.9" stroke-linejoin="round"/>`;
    out += `<polygon points="${fmt(x + s)},${fmt(y)} ${fmt(x + s + d)},${fmt(y - d)} ${fmt(x + s + d)},${fmt(y + 10 * s - d)} ${fmt(x + s)},${fmt(y + 10 * s)}" fill="#1d4ed8" stroke="#1e293b" stroke-width="0.9" stroke-linejoin="round"/>`;
    for (let i = 0; i < 10; i++) {
      const cy = y + i * s;
      out += `<rect x="${fmt(x)}" y="${fmt(cy)}" width="${fmt(s)}" height="${fmt(s)}" fill="${c}" stroke="#1e293b" stroke-width="0.9"/>`;
      out += `<circle cx="${fmt(x + s * 0.5)}" cy="${fmt(cy + s * 0.5)}" r="${fmt(s * 0.2)}" fill="none" stroke="#1e293b" stroke-width="0.7"/>`;
    }
    return out + `</g>`;
  }

  function drawTenRodH(x, y, s, fill) {
    const c = fill || '#2563eb';
    const d = s * 0.32;
    let out = `<g>`;
    out += `<polygon points="${fmt(x)},${fmt(y)} ${fmt(x + d)},${fmt(y - d)} ${fmt(x + 10 * s + d)},${fmt(y - d)} ${fmt(x + 10 * s)},${fmt(y)}" fill="#60a5fa" stroke="#1e293b" stroke-width="0.9" stroke-linejoin="round"/>`;
    out += `<polygon points="${fmt(x + 10 * s)},${fmt(y)} ${fmt(x + 10 * s + d)},${fmt(y - d)} ${fmt(x + 10 * s + d)},${fmt(y + s - d)} ${fmt(x + 10 * s)},${fmt(y + s)}" fill="#1d4ed8" stroke="#1e293b" stroke-width="0.9" stroke-linejoin="round"/>`;
    for (let i = 0; i < 10; i++) {
      const cx = x + i * s;
      out += `<rect x="${fmt(cx)}" y="${fmt(y)}" width="${fmt(s)}" height="${fmt(s)}" fill="${c}" stroke="#1e293b" stroke-width="0.9"/>`;
      out += `<circle cx="${fmt(cx + s * 0.5)}" cy="${fmt(y + s * 0.5)}" r="${fmt(s * 0.2)}" fill="none" stroke="#1e293b" stroke-width="0.7"/>`;
    }
    return out + `</g>`;
  }

  const PT = {
    fmt,
    esc,
    haloText,
    svgWrap,
    drawIcon,

    // 1. Stick bundles (IMG_0179)
    drawStickBundles(p) {
      const count = p.count || 7;
      const label = p.label || '10';
      const color = p.color || '#f472b6';
      const bw = 34, bh = 104, gap = 14, pad = 20;
      const w = pad * 2 + count * bw + (count - 1) * gap;
      const h = 144;
      let body = '';
      for (let i = 0; i < count; i++) {
        const bx = pad + i * (bw + gap);
        const by = 20;
        for (let k = 0; k < 5; k++) {
          const sx = bx + k * (bw / 5);
          body += `<rect x="${fmt(sx)}" y="${fmt(by)}" width="${fmt(bw / 5)}" height="${fmt(bh)}" rx="2.5" fill="${color}" stroke="#9d174d" stroke-width="1"/>`;
        }
        body += `<rect x="${fmt(bx - 2)}" y="${fmt(by + bh * 0.35)}" width="${fmt(bw + 4)}" height="${fmt(bh * 0.28)}" rx="3" fill="#ffffff" stroke="#374151" stroke-width="1.1"/>`;
        body += haloText(bx + bw / 2, by + bh * 0.49, label, { fontSize: 13, fontWeight: '700' });
      }
      return svgWrap(w, h, body);
    },

    // 2. Item grid / multi-row items (IMG_0180, 0185, 0203, 0205, 0214, 0291)
    drawItemGrid(p) {
      const mode = p.mode || 'single';
      if (mode === 'single') {
        const count = p.count || 52;
        const cols = p.cols || 10;
        const item = p.item || 'tulip';
        const color = p.color || '#f59e0b';
        const r = p.radius || 11;
        const cell = r * 2.55;
        const rows = Math.ceil(count / cols);
        const pad = 16;
        const w = pad * 2 + cols * cell;
        const h = pad * 2 + rows * cell;
        let body = '';
        for (let i = 0; i < count; i++) {
          const row = Math.floor(i / cols);
          const col = i % cols;
          const cx = pad + col * cell + cell / 2;
          const cy = pad + row * cell + cell / 2;
          body += drawIcon(item, cx, cy, r, color);
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'rows') {
        // Each row: { item, count, groupBy10, color }
        const rows = p.rows || [];
        const r = p.radius || 9.5;
        const step = r * 2.25;
        const pad = 16;
        let maxW = 200;
        rows.forEach((row) => {
          const gaps = row.groupBy10 ? Math.floor((row.count - 1) / 10) * 10 : 0;
          maxW = Math.max(maxW, pad * 2 + row.count * step + gaps);
        });
        const rowH = r * 3.4;
        const h = pad * 2 + rows.length * rowH;
        let body = '';
        rows.forEach((row, rIdx) => {
          const cy = pad + rIdx * rowH + rowH / 2;
          for (let i = 0; i < row.count; i++) {
            const extraGap = row.groupBy10 ? Math.floor(i / 10) * 10 : 0;
            const cx = pad + i * step + extraGap + r;
            body += drawIcon(row.item, cx, cy, r, row.color);
          }
        });
        return svgWrap(maxW, h, body);
      }
      if (mode === 'table3') {
        // 3 columns with pill headers (IMG_0214)
        const cols = p.cols || [];
        const r = 10.5;
        const pad = 14;
        const colWidths = cols.map((col) => {
          const perRow = col.perRow || 3;
          return Math.max(82, perRow * 26 + 20);
        });
        const totalW = pad * 2 + colWidths.reduce((a, b) => a + b, 0);
        const maxRows = Math.max(...cols.map((c) => Math.ceil(c.count / (c.perRow || 3))));
        const boxTop = 28;
        const boxH = maxRows * 26 + 20;
        const h = boxTop + boxH + 14;
        let body = `<rect x="${pad}" y="${boxTop}" width="${totalW - pad * 2}" height="${boxH}" rx="8" fill="#ffffff" stroke="#60a5fa" stroke-width="1.5"/>`;
        let curX = pad;
        cols.forEach((col, idx) => {
          const cw = colWidths[idx];
          if (idx > 0) {
            body += `<line x1="${fmt(curX)}" y1="${boxTop}" x2="${fmt(curX)}" y2="${boxTop + boxH}" stroke="#60a5fa" stroke-width="1.2"/>`;
          }
          const pillW = Math.min(cw - 14, 62);
          body += `<rect x="${fmt(curX + (cw - pillW) / 2)}" y="${boxTop - 12}" width="${pillW}" height="22" rx="11" fill="#ffffff" stroke="#60a5fa" stroke-width="1.3"/>`;
          body += haloText(curX + cw / 2, boxTop - 1, col.label, { fontSize: 12, fontFamily: FONT_SANS });
          const perRow = col.perRow || 3;
          const startX = curX + (cw - (perRow - 1) * 25) / 2;
          for (let i = 0; i < col.count; i++) {
            const rr = Math.floor(i / perRow);
            const cc = i % perRow;
            body += drawIcon(col.item, startX + cc * 25, boxTop + 22 + rr * 25, r, col.color);
          }
          curX += cw;
        });
        return svgWrap(totalW, h, body);
      }
      if (mode === 'groups3') {
        // 3 distinct species in one horizontal line/cluster (IMG_0291)
        const groups = p.groups || [];
        const r = 13;
        const pad = 18;
        let curX = pad;
        let body = '';
        const h = 92;
        groups.forEach((g) => {
          const perRow = g.perRow || g.count;
          const rows = Math.ceil(g.count / perRow);
          const cellW = r * 2.3;
          const cellH = r * 2.2;
          const startY = (h - rows * cellH) / 2 + cellH / 2;
          for (let i = 0; i < g.count; i++) {
            const rr = Math.floor(i / perRow);
            const cc = i % perRow;
            body += drawIcon(g.item, curX + cc * cellW + r, startY + rr * cellH, g.radius || r, g.color);
          }
          curX += perRow * cellW + 18;
        });
        return svgWrap(curX + pad - 18, h, body);
      }
      return svgWrap(100, 60, '');
    },

    // 3. Base-ten blocks (IMG_0181, 0182, 0190, 0191, 0202, 0204, 0206, 0210)
    drawBaseTen(p) {
      const mode = p.mode || 'single';
      const color = p.color || '#2563eb';
      if (mode === 'single') {
        const tens = p.tens || 0;
        const ones = p.ones || 0;
        const s = 12;
        const rodGap = 10;
        const oneCols = ones > 5 ? 2 : 1;
        const w = 24 + tens * (s + rodGap) + (ones > 0 ? 14 + oneCols * (s + 8) : 0) + 12;
        const h = 152;
        let body = '';
        for (let i = 0; i < tens; i++) {
          body += drawTenRodV(18 + i * (s + rodGap), 18, s, color);
        }
        const ox0 = 18 + tens * (s + rodGap) + 10;
        for (let i = 0; i < ones; i++) {
          const col = Math.floor(i / 5);
          const row = i % 5;
          body += drawUnitCube(ox0 + col * (s + 8), 18 + row * (s + 10), s, color);
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'pair') {
        const s = 10.5;
        const gap = 8;
        const drawGroup = (g, gx) => {
          let out = '';
          for (let i = 0; i < g.tens; i++) out += drawTenRodV(gx + i * (s + gap), 16, s, color);
          const ox = gx + g.tens * (s + gap) + 8;
          for (let i = 0; i < g.ones; i++) {
            const col = Math.floor(i / 5);
            const row = i % 5;
            out += drawUnitCube(ox + col * (s + 6), 16 + row * (s + 9), s, color);
          }
          return out;
        };
        const gWidth = (g) => g.tens * (s + gap) + (g.ones > 0 ? (g.ones > 5 ? 2 : 1) * (s + 6) + 8 : 0);
        const w1 = gWidth(p.left);
        const w2 = gWidth(p.right);
        const w = 16 + w1 + 26 + w2 + 16;
        const h = 136;
        let body = drawGroup(p.left, 16) + drawGroup(p.right, 16 + w1 + 26);
        return svgWrap(w, h, body);
      }
      if (mode === 'threeRowsH') {
        // IMG_0202: 3 stacked rounded boxes with horizontal ten-rods + unit cubes
        const rows = p.rows || [];
        const s = 10;
        const boxW = 210;
        const rowHeights = rows.map((r) => Math.max(r.tens, Math.ceil(r.ones / 2)) * (s + 5) + 18);
        const totalH = 16 + rowHeights.reduce((a, b) => a + b + 10, 0);
        const w = boxW + 24;
        let body = '';
        let curY = 12;
        rows.forEach((r, idx) => {
          const bh = rowHeights[idx];
          body += `<rect x="12" y="${fmt(curY)}" width="${boxW}" height="${fmt(bh)}" rx="6" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>`;
          for (let i = 0; i < r.tens; i++) {
            body += drawTenRodH(22, curY + 12 + i * (s + 5), s, color);
          }
          const ox = 152;
          for (let i = 0; i < r.ones; i++) {
            const col = i % 2;
            const row = Math.floor(i / 2);
            body += drawUnitCube(ox + col * (s + 8), curY + 12 + row * (s + 6), s, color);
          }
          curY += bh + 10;
        });
        return svgWrap(w, totalH, body);
      }
      if (mode === 'takeAway') {
        // IMG_0204: Left box (tens + ones, dashed red loop around `sub` ones + arrow out) -> Right box (result)
        const s = 10.5;
        const tens = p.tens || 5;
        const ones = p.ones || 8;
        const sub = p.sub || 4;
        const rem = ones - sub;
        const box1W = tens * (s + 6) + 64;
        const box2W = tens * (s + 6) + (rem > 0 ? 52 : 18);
        const w = 12 + box1W + 24 + box2W + 12;
        const h = 148;
        let body = `<rect x="12" y="14" width="${fmt(box1W)}" height="120" rx="7" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>`;
        for (let i = 0; i < tens; i++) body += drawTenRodV(22 + i * (s + 6), 26, s, color);
        const ox1 = 22 + tens * (s + 6) + 8;
        for (let i = 0; i < ones; i++) {
          const col = Math.floor(i / 5);
          const row = i % 5;
          body += drawUnitCube(ox1 + col * (s + 7), 28 + row * (s + 9), s, color);
        }
        // Dashed red loop around `sub` cubes in col 1 (or bottom of col 0)
        const loopX = ox1 + (ones > 5 ? s + 4 : -3);
        const loopY = 23;
        const loopH = Math.min(sub, 5) * (s + 9) + 6;
        body += `<rect x="${fmt(loopX)}" y="${fmt(loopY)}" width="${fmt(s + 8)}" height="${fmt(loopH)}" rx="6" fill="none" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="3,2"/>`;
        body += `<path d="M${fmt(loopX + s + 8)} ${fmt(loopY + loopH * 0.5)} Q${fmt(loopX + s + 24)} ${fmt(loopY + loopH * 0.35)} ${fmt(loopX + s + 24)} ${fmt(loopY + loopH * 0.15)}" fill="none" stroke="#ef4444" stroke-width="1.8"/>`;
        body += `<polygon points="${fmt(loopX + s + 20)},${fmt(loopY + loopH * 0.2)} ${fmt(loopX + s + 25)},${fmt(loopY + loopH * 0.05)} ${fmt(loopX + s + 29)},${fmt(loopY + loopH * 0.22)}" fill="#ef4444"/>`;

        const b2x = 12 + box1W + 24;
        body += `<rect x="${fmt(b2x)}" y="14" width="${fmt(box2W)}" height="120" rx="7" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>`;
        for (let i = 0; i < tens; i++) body += drawTenRodV(b2x + 10 + i * (s + 6), 26, s, color);
        const ox2 = b2x + 10 + tens * (s + 6) + 8;
        for (let i = 0; i < rem; i++) {
          const col = Math.floor(i / 5);
          const row = i % 5;
          body += drawUnitCube(ox2 + col * (s + 7), 28 + row * (s + 9), s, color);
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'hopRight') {
        // IMG_0206: tens + startOnes, then addOnes cubes spaced right with red hop arrows
        const s = 12;
        const tens = p.tens || 2;
        const startOnes = p.startOnes || 2;
        const addOnes = p.addOnes || 4;
        const hopGap = 42;
        const ox = 18 + tens * (s + 8) + 8;
        const w = ox + addOnes * hopGap + 30;
        const h = 158;
        let body = '';
        for (let i = 0; i < tens; i++) body += drawTenRodV(18 + i * (s + 8), 18, s, color);
        for (let i = 0; i < startOnes; i++) {
          body += drawUnitCube(ox, 114 - i * (s + 8), s, color);
        }
        let prevX = ox + s * 0.5;
        for (let k = 0; k < addOnes; k++) {
          const nx = ox + (k + 1) * hopGap;
          body += drawUnitCube(nx, 114, s, color);
          const mx = (prevX + nx + s * 0.5) / 2;
          body += `<path d="M${fmt(prevX)} 132 Q${fmt(mx)} 150 ${fmt(nx + s * 0.4)} 133" fill="none" stroke="#ef4444" stroke-width="1.6"/>`;
          body += `<polygon points="${fmt(nx + s * 0.2)},132 ${fmt(nx + s * 0.5)},131 ${fmt(nx + s * 0.4)},138" fill="#ef4444"/>`;
          prevX = nx + s * 0.5;
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'addBoxes') {
        // IMG_0210: Box1 (tens) + Box2 (ones) -> Box3 (tens + ones)
        const s = 10.5;
        const tens = p.tens || 4;
        const ones = p.ones || 7;
        const b1w = 18 + tens * (s + 6);
        const b2w = 18 + (ones > 5 ? 2 : 1) * (s + 8);
        const b3w = 18 + tens * (s + 6) + (ones > 5 ? 2 : 1) * (s + 8) + 6;
        const w = 12 + b1w + 10 + b2w + 26 + b3w + 12;
        const h = 144;
        let body = `<rect x="12" y="14" width="${fmt(b1w)}" height="116" rx="7" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>`;
        for (let i = 0; i < tens; i++) body += drawTenRodV(22 + i * (s + 6), 24, s, color);
        const b2x = 12 + b1w + 10;
        body += `<rect x="${fmt(b2x)}" y="14" width="${fmt(b2w)}" height="116" rx="7" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>`;
        for (let i = 0; i < ones; i++) {
          const col = Math.floor(i / 5);
          const row = i % 5;
          body += drawUnitCube(b2x + 10 + col * (s + 8), 26 + row * (s + 9), s, color);
        }
        const ax = b2x + b2w + 6;
        body += `<path d="M${fmt(ax)} 72 L${fmt(ax + 12)} 72" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>`;
        body += `<polygon points="${fmt(ax + 10)},67 ${fmt(ax + 18)},72 ${fmt(ax + 10)},77" fill="#38bdf8"/>`;
        const b3x = ax + 20;
        body += `<rect x="${fmt(b3x)}" y="14" width="${fmt(b3w)}" height="116" rx="7" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>`;
        for (let i = 0; i < tens; i++) body += drawTenRodV(b3x + 10 + i * (s + 6), 24, s, color);
        const ox3 = b3x + 10 + tens * (s + 6) + 8;
        for (let i = 0; i < ones; i++) {
          const col = Math.floor(i / 5);
          const row = i % 5;
          body += drawUnitCube(ox3 + col * (s + 8), 26 + row * (s + 9), s, color);
        }
        return svgWrap(w, h, body);
      }
      return svgWrap(100, 60, '');
    },

    // 4. Original geometric mascot holding number card (IMG_0183)
    drawMascotCard(p) {
      const num = p.num != null ? p.num : 79;
      const mascot = p.mascot || 'robot';
      const accent = p.accent || '#3b82f6';
      const w = 130, h = 130;
      let body = '';
      if (mascot === 'robot') {
        body += `<line x1="65" y1="10" x2="65" y2="24" stroke="#475569" stroke-width="2.5"/>`;
        body += `<circle cx="65" cy="8" r="4" fill="#f59e0b" stroke="#1e293b" stroke-width="1.2"/>`;
        body += `<rect x="38" y="24" width="54" height="36" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>`;
        body += `<circle cx="53" cy="40" r="4.5" fill="${accent}"/>`;
        body += `<circle cx="77" cy="40" r="4.5" fill="${accent}"/>`;
        body += `<rect x="53" y="50" width="24" height="4" rx="2" fill="#475569"/>`;
        body += `<rect x="33" y="62" width="64" height="48" rx="8" fill="${accent}" opacity="0.2" stroke="#1e293b" stroke-width="1.5"/>`;
        body += `<rect x="43" y="68" width="44" height="36" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>`;
        body += haloText(65, 86, String(num), { fontSize: 18, fontWeight: '800' });
        body += `<rect x="44" y="110" width="14" height="12" rx="3" fill="#94a3b8" stroke="#1e293b" stroke-width="1.2"/>`;
        body += `<rect x="72" y="110" width="14" height="12" rx="3" fill="#94a3b8" stroke="#1e293b" stroke-width="1.2"/>`;
      } else {
        // Geometric owl
        body += `<polygon points="40,22 48,34 36,36" fill="${accent}" stroke="#1e293b" stroke-width="1.3"/>`;
        body += `<polygon points="90,22 82,34 94,36" fill="${accent}" stroke="#1e293b" stroke-width="1.3"/>`;
        body += `<ellipse cx="65" cy="64" rx="32" ry="42" fill="${accent}" opacity="0.28" stroke="#1e293b" stroke-width="1.5"/>`;
        body += `<circle cx="52" cy="46" r="10" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>`;
        body += `<circle cx="78" cy="46" r="10" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>`;
        body += `<circle cx="52" cy="46" r="4" fill="#1e293b"/>`;
        body += `<circle cx="78" cy="46" r="4" fill="#1e293b"/>`;
        body += `<polygon points="61,54 69,54 65,61" fill="#f59e0b" stroke="#1e293b" stroke-width="1"/>`;
        body += `<rect x="44" y="66" width="42" height="34" rx="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>`;
        body += haloText(65, 83, String(num), { fontSize: 18, fontWeight: '800' });
      }
      return svgWrap(w, h, body);
    },

    // 5. Original geometric kids + speech bubbles (IMG_0184, 0197, 0213)
    drawDialogueKids(p) {
      const speakers = p.speakers || [];
      const drawKid = (cx, cy, role, shirt) => {
        let g = '';
        // Body
        g += `<path d="M${fmt(cx - 22)} ${fmt(cy + 46)} C${fmt(cx - 22)} ${fmt(cy + 20)}, ${fmt(cx + 22)} ${fmt(cy + 20)}, ${fmt(cx + 22)} ${fmt(cy + 46)} Z" fill="${shirt || '#3b82f6'}" stroke="#1e293b" stroke-width="1.4"/>`;
        // Hair back for girl
        if (role === 'girl') {
          g += `<circle cx="${fmt(cx - 18)}" cy="${fmt(cy - 2)}" r="8" fill="#374151" stroke="#1e293b" stroke-width="1.2"/>`;
          g += `<circle cx="${fmt(cx + 18)}" cy="${fmt(cy - 2)}" r="8" fill="#374151" stroke="#1e293b" stroke-width="1.2"/>`;
        }
        // Head
        g += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="19" fill="#fde68a" stroke="#1e293b" stroke-width="1.4"/>`;
        // Hair top
        g += `<path d="M${fmt(cx - 19)} ${fmt(cy - 3)} C${fmt(cx - 19)} ${fmt(cy - 24)}, ${fmt(cx + 19)} ${fmt(cy - 24)}, ${fmt(cx + 19)} ${fmt(cy - 3)} Q${fmt(cx)} ${fmt(cy - 12)} ${fmt(cx - 19)} ${fmt(cy - 3)} Z" fill="#374151" stroke="#1e293b" stroke-width="1.2"/>`;
        // Eyes + smile
        g += `<circle cx="${fmt(cx - 6.5)}" cy="${fmt(cy)}" r="2" fill="#1e293b"/>`;
        g += `<circle cx="${fmt(cx + 6.5)}" cy="${fmt(cy)}" r="2" fill="#1e293b"/>`;
        g += `<path d="M${fmt(cx - 5)} ${fmt(cy + 7)} Q${fmt(cx)} ${fmt(cy + 11)} ${fmt(cx + 5)} ${fmt(cy + 7)}" fill="none" stroke="#1e293b" stroke-width="1.3" stroke-linecap="round"/>`;
        return g;
      };

      if (speakers.length === 1) {
        const sp = speakers[0];
        const lines = String(sp.text || '').split('\n');
        const maxLen = Math.max(...lines.map((l) => l.length), 10);
        const bw = Math.max(170, Math.min(270, maxLen * 11 + 28));
        const bh = 26 + lines.length * 20;
        const w = 90 + bw + 16;
        const h = Math.max(122, bh + 34);
        let body = drawKid(48, h - 62, sp.role || 'boy', sp.shirt || '#3b82f6');
        body += haloText(48, h - 10, sp.name || '', { fontSize: 12, fontFamily: FONT_SANS });
        const bx = 86, by = 12;
        body += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="14" fill="#ffffff" stroke="#475569" stroke-width="1.4"/>`;
        body += `<polygon points="${bx},${by + bh * 0.65} ${bx - 14},${by + bh * 0.78} ${bx + 2},${by + bh * 0.8}" fill="#ffffff" stroke="#475569" stroke-width="1.3"/>`;
        body += `<line x1="${bx}" y1="${by + bh * 0.66}" x2="${bx + 1}" y2="${by + bh * 0.79}" stroke="#ffffff" stroke-width="2.5"/>`;
        lines.forEach((ln, i) => {
          body += haloText(bx + bw / 2, by + 20 + i * 20, ln, { fontSize: 12.5, fontWeight: '600', fontFamily: FONT_SANS });
        });
        return svgWrap(w, h, body);
      }

      // 2 speakers
      const sp0 = speakers[0] || {};
      const sp1 = speakers[1] || {};
      const l0 = String(sp0.text || '').split('\n');
      const l1 = String(sp1.text || '').split('\n');
      const bw = 156;
      const bh = Math.max(l0.length, l1.length) * 19 + 24;
      const w = 360;
       const h = bh + 100;
      let body = '';
      // Left bubble
      body += `<rect x="14" y="10" width="${bw}" height="${bh}" rx="12" fill="#ffffff" stroke="#475569" stroke-width="1.4"/>`;
      body += `<polygon points="50,${10 + bh} 42,${22 + bh} 62,${10 + bh}" fill="#ffffff" stroke="#475569" stroke-width="1.3"/>`;
      body += `<line x1="51" y1="${10 + bh}" x2="61" y2="${10 + bh}" stroke="#ffffff" stroke-width="2.5"/>`;
      l0.forEach((ln, i) => {
        body += haloText(14 + bw / 2, 26 + i * 19, ln, { fontSize: 12, fontWeight: '600', fontFamily: FONT_SANS });
      });
      // Right bubble
      const rx = w - 14 - bw;
      body += `<rect x="${rx}" y="10" width="${bw}" height="${bh}" rx="12" fill="#ffffff" stroke="#475569" stroke-width="1.4"/>`;
      body += `<polygon points="${w - 50},${10 + bh} ${w - 42},${22 + bh} ${w - 62},${10 + bh}" fill="#ffffff" stroke="#475569" stroke-width="1.3"/>`;
      body += `<line x1="${w - 61}" y1="${10 + bh}" x2="${w - 51}" y2="${10 + bh}" stroke="#ffffff" stroke-width="2.5"/>`;
      l1.forEach((ln, i) => {
        body += haloText(rx + bw / 2, 26 + i * 19, ln, { fontSize: 12, fontWeight: '600', fontFamily: FONT_SANS });
      });
      // Kids
       body += drawKid(48, h - 78, sp0.role || 'girl', sp0.shirt || '#ec4899');
       body += haloText(48, h - 10, sp0.name || '', { fontSize: 12, fontFamily: FONT_SANS });
       body += drawKid(w - 48, h - 78, sp1.role || 'boy', sp1.shirt || '#3b82f6');
       body += haloText(w - 48, h - 10, sp1.name || '', { fontSize: 12, fontFamily: FONT_SANS });
      return svgWrap(w, h, body);
    },

    // 6. Bead rings (IMG_0186, 0200, 0207)
    drawBeadRings(p) {
      const palette = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#38bdf8', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#f97316'];
      const drawRing = (cx, cy, R, n) => {
        let out = `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(R)}" fill="none" stroke="#64748b" stroke-width="1.3"/>`;
        for (let i = 0; i < n; i++) {
          const a = (i * 2 * Math.PI) / n - Math.PI / 2;
          const bx = cx + R * Math.cos(a);
          const by = cy + R * Math.sin(a);
          out += `<circle cx="${fmt(bx)}" cy="${fmt(by)}" r="4.3" fill="${palette[i % palette.length]}" stroke="#1e293b" stroke-width="0.8"/>`;
        }
        return out;
      };
      const rows = p.rows || [{ rings: p.rings || 6, loose: p.loose || 0 }];
      const R = 17;
      const ringStep = 48;
      const maxCols = Math.max(...rows.map((r) => r.rings * ringStep + (r.loose > 0 ? Math.ceil(r.loose / 2) * 16 + 12 : 0)));
      const w = Math.max(160, 28 + maxCols);
      const rowH = 54;
      const h = 16 + rows.length * rowH;
      let body = '';
      rows.forEach((row, rIdx) => {
        const cy = 12 + rIdx * rowH + rowH / 2;
        for (let i = 0; i < row.rings; i++) {
          body += drawRing(34 + i * ringStep, cy, R, 10);
        }
        const lx0 = 34 + row.rings * ringStep - 8;
        for (let j = 0; j < (row.loose || 0); j++) {
           const col = Math.floor(j / 2);
           const rr = j % 2;
          const bx = lx0 + col * 14;
          const by = row.loose > 5 ? cy : cy - 8 + rr * 16;
          body += `<circle cx="${fmt(bx)}" cy="${fmt(by)}" r="4.5" fill="${palette[j % palette.length]}" stroke="#1e293b" stroke-width="0.8"/>`;
        }
      });
      return svgWrap(w, h, body);
    },

    // 7. Tray / Box / Bag / Pair groups (IMG_0187, 0189, 0196, 0199, 0208, 0209, 0288, 0289, 0295)
    drawTrayGroups(p) {
      const mode = p.mode || 'trays';
      if (mode === 'trays') {
        // 10-slot trays (2x5) + loose items (IMG_0187, 0189)
        const trays = p.trays || 6;
        const loose = p.loose || 0;
        const item = p.item || 'cookie';
        const boxColor = p.boxColor || '#e0f2fe';
        const perRow = 3;
        const tw = 96, th = 42, gap = 12;
         const rows = Math.ceil(trays / perRow);
         const looseRows = Math.ceil(loose / 4);
         const w = 24 + perRow * tw + (perRow - 1) * gap;
         const trayBottom = 12 + rows * th + (rows - 1) * gap;
         const h = 12 + trayBottom + (looseRows ? 14 + looseRows * 18 : 0);
        let body = '';
        for (let t = 0; t < trays; t++) {
          const rr = Math.floor(t / perRow);
          const cc = t % perRow;
          const tx = 12 + cc * (tw + gap);
          const ty = 12 + rr * (th + gap);
          body += `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="5" fill="${boxColor}" stroke="#475569" stroke-width="1.2"/>`;
          for (let k = 0; k < 10; k++) {
            const kr = Math.floor(k / 5);
            const kc = k % 5;
            body += drawIcon(item, tx + 13 + kc * 17.5, ty + 12 + kr * 18, 6.5, p.color);
          }
        }
         if (loose > 0) {
           for (let j = 0; j < loose; j++) {
             const row = Math.floor(j / 4);
             const count = Math.min(4, loose - row * 4);
             const col = j % 4;
             const lx = w / 2 - (count - 1) * 9 + col * 18;
             const ly = trayBottom + 14 + row * 18;
             body += drawIcon(item, lx, ly, 7, p.color);
           }
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'bags') {
        // Circular jars/bags of 10 + loose items below (IMG_0196)
        const bags = p.bags || 6;
        const loose = p.loose || 0;
        const item = p.item || 'acorn';
        const r = 24;
        const step = r * 2 + 8;
        const w = 24 + bags * step;
        const h = loose > 0 ? 102 : 76;
        let body = '';
        for (let b = 0; b < bags; b++) {
          const cx = 12 + r + b * step;
          const cy = 36;
          body += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${r}" fill="#fefce8" stroke="#64748b" stroke-width="1.2"/>`;
          body += `<rect x="${fmt(cx - 8)}" y="8" width="16" height="6" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="0.9"/>`;
          for (let k = 0; k < 10; k++) {
            const rr = k < 3 ? 0 : k < 7 ? 1 : 2;
            const idx = k < 3 ? k : k < 7 ? k - 3 : k - 7;
            const nInRow = rr === 1 ? 4 : 3;
            const ix = cx + (idx - (nInRow - 1) / 2) * 10.5;
            const iy = cy - 11 + rr * 11;
            body += drawIcon(item, ix, iy, 4.2, p.color);
          }
        }
        if (loose > 0) {
          for (let j = 0; j < loose; j++) {
            body += drawIcon(item, 22 + j * 18, 82, 6.2, p.color);
          }
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'pairs') {
        // Ovals with 2 items each + optional extra (IMG_0199)
        const pairs = p.pairs || 5;
        const extra = p.extra || 0;
        const item = p.item || 'flower';
        const perRow = 3;
        const ow = 76, oh = 44, gap = 12;
        const totalSlots = pairs + (extra > 0 ? 1 : 0);
        const rows = Math.ceil(totalSlots / perRow);
        const w = 24 + perRow * ow + (perRow - 1) * gap;
        const h = 24 + rows * oh + (rows - 1) * gap;
        let body = '';
        for (let i = 0; i < pairs; i++) {
          const rr = Math.floor(i / perRow);
          const cc = i % perRow;
          const ox = 12 + cc * (ow + gap);
          const oy = 12 + rr * (oh + gap);
          body += `<ellipse cx="${fmt(ox + ow / 2)}" cy="${fmt(oy + oh / 2)}" rx="${ow / 2}" ry="${oh / 2}" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>`;
          body += drawIcon(item, ox + ow * 0.33, oy + oh / 2, 10, p.color);
          body += drawIcon(item, ox + ow * 0.67, oy + oh / 2, 10, p.color);
        }
        if (extra > 0) {
          const rr = Math.floor(pairs / perRow);
          const cc = pairs % perRow;
          const ox = 12 + cc * (ow + gap);
          const oy = 12 + rr * (oh + gap);
          for (let j = 0; j < extra; j++) {
            body += drawIcon(item, ox + 22 + j * 24, oy + oh / 2, 10, p.color);
          }
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'boxOutRows') {
        // 4 rows of 10 items, top `boxedRows` inside blue box with arrow out (IMG_0208)
        const totalRows = p.totalRows || 4;
        const boxedRows = p.boxedRows || 3;
        const perRow = p.perRow || 10;
        const item = p.item || 'cupcake';
        const stepX = 28, stepY = 36;
        const w = 28 + perRow * stepX;
        const h = 34 + totalRows * stepY;
        const boxH = boxedRows * stepY + 8;
        let body = `<rect x="10" y="22" width="${w - 20}" height="${boxH}" rx="8" fill="none" stroke="#38bdf8" stroke-width="1.6"/>`;
        body += `<path d="M${w - 48} 22 Q${w - 38} 8 ${w - 24} 10" fill="none" stroke="#38bdf8" stroke-width="2.2"/>`;
        body += `<polygon points="${w - 28},5 ${w - 18},10 ${w - 27},15" fill="#38bdf8"/>`;
        for (let r = 0; r < totalRows; r++) {
          for (let c = 0; c < perRow; c++) {
            body += drawIcon(item, 28 + c * stepX, 42 + r * stepY, 10.5, p.color);
          }
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'labeledBoxes') {
        // 3 labeled rows of 10-bundles + loose (IMG_0209 replacement)
        const rows = p.rows || [];
        const w = 290;
        const rowH = 38;
        const h = 16 + rows.length * rowH;
        let body = '';
        rows.forEach((row, idx) => {
          const y = 10 + idx * rowH;
          body += `<rect x="10" y="${y}" width="64" height="28" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>`;
          body += haloText(42, y + 14, row.label, { fontSize: 12, fontFamily: FONT_SANS });
          const tens = Math.floor(row.count / 10);
          const ones = row.count % 10;
          let cx = 86;
          for (let t = 0; t < tens; t++) {
            body += `<rect x="${cx}" y="${y + 2}" width="54" height="24" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.1"/>`;
            for (let k = 0; k < 10; k++) {
              body += `<rect x="${cx + 4 + k * 4.6}" y="${y + 5}" width="3.5" height="18" rx="1" fill="${row.color || '#3b82f6'}"/>`;
            }
            cx += 60;
          }
          for (let o = 0; o < ones; o++) {
            body += `<rect x="${cx + o * 5.2}" y="${y + 5}" width="3.8" height="18" rx="1" fill="${row.color || '#3b82f6'}" stroke="#1e293b" stroke-width="0.5"/>`;
          }
        });
        return svgWrap(w, h, body);
      }
      if (mode === 'twoShadedBoxes') {
        // 2 shaded boxes side by side (IMG_0288, IMG_0295)
        const left = p.left || { count: 6, item: 'starfish', bg: '#fce7f3', color: '#f97316' };
        const right = p.right || { count: 4, item: 'starfish', bg: '#fef9c3', color: '#f97316' };
        const step = 28;
        const lw = Math.max(60, left.count * step + 18);
        const rw = Math.max(60, right.count * step + 18);
        const w = 16 + lw + 12 + rw + 16;
        const h = 76;
        let body = `<rect x="16" y="12" width="${lw}" height="52" rx="4" fill="${left.bg}" stroke="#cbd5e1" stroke-width="1"/>`;
        for (let i = 0; i < left.count; i++) {
          body += drawIcon(left.item, 25 + i * step + 12, 38, 10.5, left.color);
        }
        const rx = 16 + lw + 12;
        body += `<rect x="${rx}" y="12" width="${rw}" height="52" rx="4" fill="${right.bg}" stroke="#cbd5e1" stroke-width="1"/>`;
        for (let i = 0; i < right.count; i++) {
          body += drawIcon(right.item, rx + 9 + i * step + 12, 38, 10.5, right.color);
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'gridSlash') {
        // 2x5 box compartments, `slashed` items crossed out with red / (IMG_0289)
        const rows = p.rows || 2;
        const cols = p.cols || 5;
        const total = p.total != null ? p.total : rows * cols;
        const slashed = p.slashed || 3;
        const item = p.item || 'bouquet';
        const cw = 48, ch = 46;
        const w = 24 + cols * cw;
        const h = 24 + rows * ch;
        let body = `<rect x="12" y="12" width="${cols * cw}" height="${rows * ch}" rx="4" fill="#ecfccb" stroke="#65a30d" stroke-width="1.5"/>`;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            const cx = 12 + c * cw;
            const cy = 12 + r * ch;
            body += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="none" stroke="#a3e635" stroke-width="1"/>`;
            if (idx < total) {
              body += drawIcon(item, cx + cw / 2, cy + ch / 2, 14, p.color);
              if (idx >= total - slashed) {
                body += `<line x1="${cx + 8}" y1="${cy + ch - 8}" x2="${cx + cw - 8}" y2="${cy + 8}" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>`;
              }
            }
          }
        }
        return svgWrap(w, h, body);
      }
      return svgWrap(100, 60, '');
    },

    // 8. Number cards & shaped badges (IMG_0188, 0192~0195, 0212, 0216)
    drawNumberBadge(p) {
      const mode = p.mode || 'card';
      if (mode === 'card') {
        const w = 88, h = 112;
        const body = `<rect x="8" y="8" width="72" height="96" rx="6" fill="${p.bg || '#fef9c3'}" stroke="${p.border || '#eab308'}" stroke-width="3.5"/>` +
          haloText(44, 56, String(p.num), { fontSize: 42, fontWeight: '800' });
        return svgWrap(w, h, body);
      }
      if (mode === 'medal') {
        const w = 96, h = 104;
        const c = p.color || '#f59e0b';
        let body = '';
        if (p.shape === 'flag') {
          body += `<line x1="18" y1="14" x2="18" y2="94" stroke="#475569" stroke-width="3" stroke-linecap="round"/>`;
          body += `<polygon points="20,16 84,36 20,56" fill="${c}" stroke="#1e293b" stroke-width="1.5"/>`;
          body += haloText(42, 36, String(p.num), { fontSize: 18, fontWeight: '800' });
        } else {
          body += `<polygon points="36,64 28,96 42,88 48,96 52,64" fill="#ef4444" stroke="#991b1b" stroke-width="1.1"/>`;
          body += `<polygon points="60,64 68,96 54,88 48,96 44,64" fill="#ef4444" stroke="#991b1b" stroke-width="1.1"/>`;
          body += `<circle cx="48" cy="40" r="28" fill="${c}" stroke="#92400e" stroke-width="2"/>`;
          body += `<circle cx="48" cy="40" r="22" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>`;
          body += haloText(48, 40, String(p.num), { fontSize: 20, fontWeight: '800' });
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'shapesRow') {
        const items = p.items || [];
        const step = 64;
        const w = 16 + items.length * step;
        const h = 76;
        let body = '';
        items.forEach((it, idx) => {
          const cx = 8 + idx * step + step / 2;
          const cy = 38;
          if (it.shape === 'heart') {
            body += `<path d="M${cx} ${cy + 20} C${cx - 28} ${cy + 2}, ${cx - 26} ${cy - 22}, ${cx - 10} ${cy - 22} C${cx - 3} ${cy - 22}, ${cx} ${cy - 15}, ${cx} ${cy - 13} C${cx} ${cy - 15}, ${cx + 3} ${cy - 22}, ${cx + 10} ${cy - 22} C${cx + 26} ${cy - 22}, ${cx + 28} ${cy + 2}, ${cx} ${cy + 20} Z" fill="${it.color}" stroke="#1e293b" stroke-width="1.4"/>`;
          } else if (it.shape === 'star') {
            let pts = [];
            for (let i = 0; i < 10; i++) {
              const ang = -Math.PI / 2 + (i * Math.PI) / 5;
              const rr = i % 2 === 0 ? 25 : 12;
              pts.push(`${fmt(cx + rr * Math.cos(ang))},${fmt(cy + rr * Math.sin(ang))}`);
            }
            body += `<polygon points="${pts.join(' ')}" fill="${it.color}" stroke="#1e293b" stroke-width="1.4" stroke-linejoin="round"/>`;
          } else if (it.shape === 'diamond') {
            body += `<polygon points="${cx},${cy - 24} ${cx + 25},${cy} ${cx},${cy + 24} ${cx - 25},${cy}" fill="${it.color}" stroke="#1e293b" stroke-width="1.4"/>`;
          } else {
            body += `<circle cx="${cx}" cy="${cy}" r="22" fill="${it.color}" stroke="#1e293b" stroke-width="1.4"/>`;
          }
          body += haloText(cx, cy, String(it.num), { fontSize: 14, fontWeight: '800', haloWidth: 3 });
        });
        return svgWrap(w, h, body);
      }
      if (mode === 'cardRow') {
        const items = p.items || [];
        const cw = 44, ch = 56, gap = 12;
        const w = 24 + items.length * cw + (items.length - 1) * gap;
        const h = 80;
        let body = '';
        items.forEach((it, idx) => {
          const x = 12 + idx * (cw + gap);
          body += `<rect x="${x}" y="12" width="${cw}" height="${ch}" rx="4" fill="${it.bg}" stroke="${it.border}" stroke-width="2.5"/>`;
          body += haloText(x + cw / 2, 12 + ch / 2, String(it.num), { fontSize: 22, fontWeight: '800' });
        });
        return svgWrap(w, h, body);
      }
      return svgWrap(100, 60, '');
    },

    // 9. Connected circular sequence diagram (IMG_0198)
    drawSeqNodes(p) {
      const items = p.items || [];
      const r = 17;
      const step = 36;
      const w = 24 + items.length * step;
      const h = 64;
      const cy = 32;
      let body = `<line x1="${12 + r}" y1="${cy}" x2="${12 + (items.length - 1) * step + r}" y2="${cy}" stroke="#64748b" stroke-width="2.5"/>`;
      items.forEach((txt, i) => {
        const cx = 12 + r + i * step;
        const isBlank = /[㉠-㉤□]/.test(String(txt));
        body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${isBlank ? '#ecfdf5' : '#ffffff'}" stroke="#0f766e" stroke-width="1.6"/>`;
        body += haloText(cx, cy, String(txt), { fontSize: 13.5, fontWeight: '700' });
      });
      return svgWrap(w, h, body);
    },

    // 10. Part-whole arc / tape diagram (IMG_0201, 0215)
    drawTapeArc(p) {
      const mode = p.mode || 'lineArc';
      const w = 280, h = 96;
      const x0 = 24, x1 = 256;
      const ratio = p.ratio != null ? p.ratio : 0.48;
      const xm = x0 + (x1 - x0) * ratio;
      if (mode === 'lineArc') {
        const y = 48;
        let body = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#1f2937" stroke-width="1.6"/>`;
        body += `<line x1="${x0}" y1="${y - 6}" x2="${x0}" y2="${y + 6}" stroke="#1f2937" stroke-width="1.5"/>`;
        body += `<line x1="${xm}" y1="${y - 6}" x2="${xm}" y2="${y + 6}" stroke="#1f2937" stroke-width="1.5"/>`;
        body += `<line x1="${x1}" y1="${y - 6}" x2="${x1}" y2="${y + 6}" stroke="#1f2937" stroke-width="1.5"/>`;
        body += `<path d="M${x0} ${y} Q${(x0 + xm) / 2} ${y - 34} ${xm} ${y}" fill="none" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,2.5"/>`;
        body += `<path d="M${xm} ${y} Q${(xm + x1) / 2} ${y - 34} ${x1} ${y}" fill="none" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,2.5"/>`;
        body += `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + 44} ${x1} ${y}" fill="none" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,2.5"/>`;
        body += haloText((x0 + xm) / 2, y - 18, p.leftLabel, { fontSize: 13.5 });
        body += haloText((xm + x1) / 2, y - 18, p.rightLabel, { fontSize: 13.5 });
        body += haloText((x0 + x1) / 2, y + 23, p.totalLabel, { fontSize: 14 });
        return svgWrap(w, h, body);
      }
      // tape mode (IMG_0215)
      const ty = 36, th = 22;
      let body = `<rect x="${x0}" y="${ty}" width="${xm - x0}" height="${th}" fill="${p.leftColor || '#fde047'}" stroke="#1f2937" stroke-width="1.3"/>`;
      body += `<rect x="${xm}" y="${ty}" width="${x1 - xm}" height="${th}" fill="${p.rightColor || '#7dd3fc'}" stroke="#1f2937" stroke-width="1.3"/>`;
      body += `<path d="M${x0} ${ty} Q${(x0 + xm) / 2} ${ty - 28} ${xm} ${ty}" fill="none" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,2.5"/>`;
      body += `<path d="M${xm} ${ty} Q${(xm + x1) / 2} ${ty - 28} ${x1} ${ty}" fill="none" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,2.5"/>`;
      body += `<path d="M${x0} ${ty + th} Q${(x0 + x1) / 2} ${ty + th + 32} ${x1} ${ty + th}" fill="none" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,2.5"/>`;
      body += haloText((x0 + xm) / 2, ty - 14, p.leftLabel, { fontSize: 13.5 });
      body += haloText((xm + x1) / 2, ty - 14, p.rightLabel, { fontSize: 13.5 });
      body += haloText((x0 + x1) / 2, ty + th + 17, p.totalLabel, { fontSize: 13.5 });
      return svgWrap(w, h, body);
    },

    // 11. Arrow operator flow (IMG_0211, 0294)
    drawArrowFlow(p) {
      if (p.mode === 'twoRows') {
        const rows = p.rows || [];
        const w = 240, h = 18 + rows.length * 56;
        let body = '';
        rows.forEach((r, idx) => {
          const y = 16 + idx * 56;
          body += `<rect x="16" y="${y + 10}" width="52" height="28" rx="3" fill="#ffffff" stroke="#374151" stroke-width="1.3"/>`;
          body += haloText(42, y + 24, String(r.start), { fontSize: 14 });
          body += `<path d="M74 ${y + 20} Q120 ${y - 2} 166 ${y + 18}" fill="none" stroke="#374151" stroke-width="1.3"/>`;
          body += `<polygon points="163,${y + 14} 170,${y + 20} 161,${y + 21}" fill="#374151"/>`;
          body += `<ellipse cx="120" cy="${y + 6}" rx="20" ry="11" fill="#ffffff" stroke="#374151" stroke-width="1.1"/>`;
          body += haloText(120, y + 6, String(r.op), { fontSize: 12.5 });
          body += `<rect x="172" y="${y + 10}" width="52" height="28" rx="3" fill="#ffffff" stroke="#374151" stroke-width="1.3"/>`;
          if (r.end) body += haloText(198, y + 24, String(r.end), { fontSize: 14 });
        });
        return svgWrap(w, h, body);
      }
      // chain2 (IMG_0294)
      const w = 260, h = 86;
      let body = '';
      body += `<rect x="14" y="42" width="54" height="30" rx="4" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>`;
      body += haloText(41, 57, String(p.start), { fontSize: 15 });
      body += `<path d="M44 40 Q88 12 128 38" fill="none" stroke="#3b82f6" stroke-width="1.5"/>`;
      body += `<polygon points="124,35 132,40 123,41" fill="#3b82f6"/>`;
      body += `<ellipse cx="86" cy="22" rx="22" ry="12" fill="#e0f2fe" stroke="#3b82f6" stroke-width="1.3"/>`;
      body += haloText(86, 22, String(p.op1), { fontSize: 13 });
      body += `<circle cx="132" cy="57" r="14" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3"/>`;
      body += `<path d="M134 42 Q178 12 216 38" fill="none" stroke="#3b82f6" stroke-width="1.5"/>`;
      body += `<polygon points="212,35 220,40 211,41" fill="#3b82f6"/>`;
      body += `<ellipse cx="176" cy="22" rx="22" ry="12" fill="#e0f2fe" stroke="#3b82f6" stroke-width="1.3"/>`;
      body += haloText(176, 22, String(p.op2), { fontSize: 13 });
      body += `<rect x="194" y="42" width="54" height="30" rx="4" fill="#fefce8" stroke="#eab308" stroke-width="1.5" stroke-dasharray="3,2"/>`;
      if (p.end) body += haloText(221, 57, String(p.end), { fontSize: 15 });
      return svgWrap(w, h, body);
    },

    // 12. Ten-frame strip & boxed take-away (IMG_0280, 0281, 0286)
    drawTenFrameStrip(p) {
      const mode = p.mode || 'strip';
      if (mode === 'strip') {
        const items = p.items || [];
        const cw = 30, ch = 30;
        const w = 24 + 10 * cw;
        const h = 54;
        let body = `<rect x="12" y="12" width="${10 * cw}" height="${ch}" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>`;
        let idx = 0;
        items.forEach((grp) => {
          for (let k = 0; k < grp.count; k++) {
            if (idx < 10) {
              body += drawIcon(grp.item, 12 + idx * cw + cw / 2, 12 + ch / 2, 10, grp.color);
            }
            idx++;
          }
        });
        for (let i = 1; i < 10; i++) {
          body += `<line x1="${12 + i * cw}" y1="12" x2="${12 + i * cw}" y2="${12 + ch}" stroke="#475569" stroke-width="1"/>`;
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'box2rowLoop') {
        // IMG_0281: 2 rows (5 + 4), last `take` circled in pink + arrow out
        const total = p.total || 9;
        const take = p.take || 2;
        const item = p.item || 'glue';
        const cw = 38, ch = 50;
        const w = 24 + 5 * cw + 26;
        const h = 24 + 2 * ch + 14;
        let body = `<rect x="12" y="16" width="${5 * cw}" height="${2 * ch + 6}" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>`;
        for (let i = 0; i < total; i++) {
          const rr = Math.floor(i / 5);
          const cc = i % 5;
          const cx = 12 + cc * cw + cw / 2;
          const cy = 22 + rr * ch + ch / 2;
          body += drawIcon(item, cx, cy, 12.5, p.color);
          if (i >= total - take) {
            body += `<rect x="${cx - 13}" y="${cy - 16}" width="26" height="32" rx="5" fill="none" stroke="#ec4899" stroke-width="1.6"/>`;
            body += `<path d="M${cx + 2} ${cy - 16} Q${cx + 10} ${cy - 23} ${cx + 18} ${cy - 22}" fill="none" stroke="#ec4899" stroke-width="1.7"/>`;
            body += `<polygon points="${cx + 15},${cy - 25} ${cx + 22},${cy - 22} ${cx + 16},${cy - 18}" fill="#ec4899"/>`;
          }
        }
        return svgWrap(w, h, body);
      }
      if (mode === 'rowTakeGroups') {
        // IMG_0286: single row of `total` items in a frame, `take1` and `take2` grouped in pink boxes with arrows out
        const total = p.total || 9;
        const take1 = p.take1 || 4;
        const take2 = p.take2 || 3;
        const item = p.item || 'marker';
        const step = 28;
        const w = 24 + total * step;
        const h = 104;
        let body = `<rect x="12" y="24" width="${total * step}" height="68" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>`;
        for (let i = 0; i < total; i++) {
          body += drawIcon(item, 12 + i * step + step / 2, 58, 16, p.color);
        }
        const rem = total - take1 - take2;
        const g1x = 12 + rem * step + 2;
        const g1w = take1 * step - 4;
        body += `<rect x="${g1x}" y="27" width="${g1w}" height="62" rx="4" fill="none" stroke="#ec4899" stroke-width="1.6"/>`;
        body += `<path d="M${g1x + g1w * 0.55} 27 Q${g1x + g1w * 0.65} 12 ${g1x + g1w * 0.85} 12" fill="none" stroke="#ec4899" stroke-width="2"/>`;
        body += `<polygon points="${g1x + g1w * 0.8},8 ${g1x + g1w * 0.94},12 ${g1x + g1w * 0.8},16" fill="#ec4899"/>`;

        const g2x = 12 + (rem + take1) * step + 2;
        const g2w = take2 * step - 4;
        body += `<rect x="${g2x}" y="27" width="${g2w}" height="62" rx="4" fill="none" stroke="#ec4899" stroke-width="1.6"/>`;
        body += `<path d="M${g2x + g2w * 0.55} 27 Q${g2x + g2w * 0.65} 12 ${g2x + g2w * 0.85} 12" fill="none" stroke="#ec4899" stroke-width="2"/>`;
        body += `<polygon points="${g2x + g2w * 0.8},8 ${g2x + g2w * 0.94},12 ${g2x + g2w * 0.8},16" fill="#ec4899"/>`;
        return svgWrap(w, h, body);
      }
      return svgWrap(100, 60, '');
    },

    // 13. Number line 0..max with dotted arcs (IMG_0282, 0285)
    drawNumberLineArcs(p) {
      const maxVal = p.max || 10;
      const arcs = p.arcs || [];
      const x0 = 24, x1 = 304;
      const step = (x1 - x0) / maxVal;
      const y = 78;
      const w = 330, h = 110;
      let body = `<line x1="${x0}" y1="${y}" x2="${x1 + 10}" y2="${y}" stroke="#1f2937" stroke-width="1.4"/>`;
      for (let i = 0; i <= maxVal; i++) {
        const tx = x0 + i * step;
        const th = i === 0 || i === maxVal ? 8 : 5;
        body += `<line x1="${fmt(tx)}" y1="${y - th}" x2="${fmt(tx)}" y2="${y + th}" stroke="#1f2937" stroke-width="1.3"/>`;
        body += haloText(tx, y + 18, String(i), { fontSize: 12.5, fontWeight: '600' });
      }
      arcs.forEach((a) => {
        const sx = x0 + a.from * step;
        const ex = x0 + a.to * step;
        const mx = (sx + ex) / 2;
        const lift = a.height || Math.max(24, Math.abs(ex - sx) * 0.34);
        const cy = y - lift;
        const col = a.color || '#ef4444';
        body += `<path d="M${fmt(sx)} ${y} Q${fmt(mx)} ${fmt(cy)} ${fmt(ex)} ${y}" fill="none" stroke="${col}" stroke-width="1.5" stroke-dasharray="3,2.5"/>`;
        // Arrowhead at ex
        const dir = ex >= sx ? 1 : -1;
        body += `<polygon points="${fmt(ex)},${y} ${fmt(ex - dir * 7)},${y - 6} ${fmt(ex - dir * 3)},${y - 9}" fill="${col}"/>`;
        body += haloText(mx, y - lift * 0.52, String(a.label), { fontSize: 13, fontWeight: '700', haloWidth: 4 });
      });
      return svgWrap(w, h, body);
    },

    // 14. Count-on blocks / marbles (IMG_0283, 0287)
    drawCountOnBlocks(p) {
      const mode = p.mode || 'blocks';
      const base = p.base || 8;
      const add = p.add || 4;
      if (mode === 'blocks') {
        const s = 15;
        const x0 = 16;
        const w = 16 + (base + add) * (s + 8) + 20;
        const h = 92;
        let body = '';
        // Connected bar of `base` cubes
        for (let i = 0; i < base; i++) {
          body += drawUnitCube(x0 + i * s, 26, s, p.color || '#d97706');
        }
        const ax = x0 + base * s + 12;
        for (let j = 0; j < add; j++) {
          body += drawUnitCube(ax + j * (s + 12), 26, s, p.color || '#d97706');
        }
        // Labels: base, base+1, boxes...
        const pts = [];
        pts.push({ x: x0 + base * s - s / 2, txt: String(base) });
        for (let j = 0; j < add; j++) {
          pts.push({ x: ax + j * (s + 12) + s / 2, txt: j === 0 ? String(base + 1) : '' });
        }
        pts.forEach((pt, idx) => {
          if (pt.txt) {
            body += haloText(pt.x, 58, pt.txt, { fontSize: 13 });
          } else {
            body += `<rect x="${fmt(pt.x - 10)}" y="48" width="20" height="20" rx="3" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>`;
          }
          if (idx < pts.length - 1) {
            const nx = pts[idx + 1].x;
            body += `<path d="M${fmt(pt.x + 4)} 72 Q${fmt((pt.x + nx) / 2)} 84 ${fmt(nx - 4)} 72" fill="none" stroke="#475569" stroke-width="1.1"/>`;
            body += `<polygon points="${fmt(nx - 6)},71 ${fmt(nx - 2)},72 ${fmt(nx - 5)},76" fill="#475569"/>`;
          }
        });
        return svgWrap(w, h, body);
      }
      // marbles mode (IMG_0287)
      const w = 290, h = 96;
      let body = `<rect x="12" y="14" width="112" height="50" rx="5" fill="#ecfeff" stroke="#a5f3fc" stroke-width="1.2"/>`;
      for (let i = 0; i < base; i++) {
        const r = Math.floor(i / 4);
        const c = i % 4;
        body += drawIcon('marble', 30 + c * 24, 29 + r * 20, 8, p.color || '#10b981');
      }
      const pts = [{ x: 112, txt: String(base) }];
      for (let j = 0; j < add; j++) {
        const mx = 148 + j * 34;
        body += drawIcon('marble', mx, 28, 8, p.color || '#10b981');
        pts.push({ x: mx, txt: j < add - 1 ? String(base + j + 1) : '' });
      }
      pts.forEach((pt, idx) => {
        if (pt.txt) {
          body += haloText(pt.x, 60, pt.txt, { fontSize: 13 });
        } else {
          body += `<rect x="${fmt(pt.x - 10)}" y="50" width="20" height="20" rx="3" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>`;
        }
        if (idx < pts.length - 1) {
          const nx = pts[idx + 1].x;
          body += `<path d="M${fmt(pt.x + 4)} 74 Q${fmt((pt.x + nx) / 2)} 86 ${fmt(nx - 4)} 74" fill="none" stroke="#475569" stroke-width="1.1"/>`;
          body += `<polygon points="${fmt(nx - 6)},73 ${fmt(nx - 2)},74 ${fmt(nx - 5)},78" fill="#475569"/>`;
        }
      });
      return svgWrap(w, h, body);
    },

    // 15. One-to-one matching (IMG_0284)
    drawOneToOneMatch(p) {
      const topCount = p.topCount || 10;
      const bottomCount = p.bottomCount || 4;
      const step = 24;
      const w = 24 + topCount * step;
      const h = 92;
      let body = '';
      for (let i = 0; i < topCount; i++) {
        body += drawIcon(p.topItem || 'flower', 12 + i * step + 12, 22, 8.5, p.topColor || '#f97316');
      }
      for (let j = 0; j < bottomCount; j++) {
        const x = 12 + j * step + 12;
        body += `<line x1="${x}" y1="34" x2="${x}" y2="50" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2,2"/>`;
        body += drawIcon(p.bottomItem || 'pot', x, 68, 10, p.bottomColor || '#d97706');
      }
      return svgWrap(w, h, body);
    },

    // 16. Dice row (IMG_0290, 0293)
    drawDiceRow(p) {
      const faces = p.faces || [4, 6, 5];
      const s = 44, gap = 14;
      const w = 24 + faces.length * s + (faces.length - 1) * gap;
      const h = 68;
      const pipPos = {
        1: [[0.5, 0.5]],
        2: [[0.28, 0.28], [0.72, 0.72]],
        3: [[0.28, 0.28], [0.5, 0.5], [0.72, 0.72]],
        4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
        5: [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]],
        6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]],
      };
      let body = '';
      faces.forEach((f, idx) => {
        const x = 12 + idx * (s + gap);
        const y = 12;
        body += `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="6" fill="${p.bg || '#d9f99d'}" stroke="#4d7c0f" stroke-width="1.5"/>`;
        (pipPos[f] || []).forEach(([px, py]) => {
          body += `<circle cx="${fmt(x + px * s)}" cy="${fmt(y + py * s)}" r="3.4" fill="#1e293b"/>`;
        });
      });
      return svgWrap(w, h, body);
    },

    // 17. Original geometric flat-vector hands showing fingers (IMG_0292)
    drawHandFingers(p) {
      const hands = p.hands || [];
      const step = 88;
      const w = 24 + hands.length * step;
      const h = 114;
      let body = '';
      hands.forEach((hd, idx) => {
        const cx = 12 + idx * step + step / 2;
        const cuff = hd.cuff || '#34d399';
        const f = hd.fingers; // 5, 2, 0, etc.
        // Wrist + cuff
        body += `<rect x="${cx - 12}" y="72" width="24" height="14" rx="2" fill="${cuff}" stroke="#1e293b" stroke-width="1.2"/>`;
        // Palm
        body += `<rect x="${cx - 15}" y="44" width="30" height="28" rx="9" fill="#fde68a" stroke="#1e293b" stroke-width="1.2"/>`;
        // 4 vertical fingers (index, middle, ring, pinky) + thumb
        const fingerSpecs = [
          { dx: -11, len: 22, up: f >= 1 },
          { dx: -3.5, len: 26, up: f >= 2 },
          { dx: 4, len: 24, up: f >= 3 },
          { dx: 11.5, len: 19, up: f >= 4 },
        ];
        fingerSpecs.forEach((fs) => {
          if (fs.up) {
            body += `<rect x="${fmt(cx + fs.dx - 3.2)}" y="${fmt(46 - fs.len)}" width="6.4" height="${fs.len + 4}" rx="3.2" fill="#fde68a" stroke="#1e293b" stroke-width="1.1"/>`;
          } else {
            body += `<rect x="${fmt(cx + fs.dx - 3.2)}" y="42" width="6.4" height="12" rx="3" fill="#fcd34d" stroke="#1e293b" stroke-width="1.1"/>`;
          }
        });
        // Thumb
        if (f >= 5) {
          body += `<rect x="${cx - 22}" y="48" width="12" height="6.5" rx="3.2" transform="rotate(-25 ${cx - 16} 51)" fill="#fde68a" stroke="#1e293b" stroke-width="1.1"/>`;
        } else {
          body += `<rect x="${cx - 14}" y="53" width="13" height="6.5" rx="3.2" fill="#fcd34d" stroke="#1e293b" stroke-width="1.1"/>`;
        }
        body += haloText(cx, 100, hd.name || '', { fontSize: 13, fontFamily: FONT_SANS });
      });
      return svgWrap(w, h, body);
    },
  };

  root.PT = PT;
  if (hostModule) hostModule.exports = PT;
})(typeof globalThis !== 'undefined' ? globalThis : this, typeof module === 'object' && module && module.exports ? module : null);

}),
    "b4/u1_templates.js": (function(module, exports, require, globalThis) {
/* Grade 1-2 Unit 1 (100까지의 수) Parameterized Templates: IMG_0179 ~ IMG_0199 (21 items) */
'use strict';

module.exports = [
  {
    id: 'TPL_IMG_0179',
    img_ids: ['IMG_0179'],
    strategy: 'STD',
    defaultParams: { count: 7, label: '10', color: '#f472b6' },
    variationParams: { count: 8, label: '10', color: '#60a5fa' },
    render: (p, PT) => PT.drawStickBundles(p),
  },
  {
    id: 'TPL_IMG_0180',
    img_ids: ['IMG_0180'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'single', count: 52, cols: 10, item: 'tulip', color: '#f59e0b', radius: 10 },
    variationParams: { mode: 'single', count: 64, cols: 10, item: 'star', color: '#3b82f6', radius: 10 },
    render: (p, PT) => PT.drawItemGrid(p),
  },
  {
    id: 'TPL_IMG_0181',
    img_ids: ['IMG_0181'],
    strategy: 'STD',
    defaultParams: { mode: 'single', tens: 6, ones: 7, color: '#2563eb' },
    variationParams: { mode: 'single', tens: 7, ones: 4, color: '#0ea5e9' },
    render: (p, PT) => PT.drawBaseTen(p),
  },
  {
    id: 'TPL_IMG_0182',
    img_ids: ['IMG_0182'],
    strategy: 'STD',
    defaultParams: { mode: 'pair', left: { tens: 5, ones: 8 }, right: { tens: 6, ones: 5 }, color: '#2563eb' },
    variationParams: { mode: 'pair', left: { tens: 7, ones: 3 }, right: { tens: 5, ones: 9 }, color: '#0284c7' },
    render: (p, PT) => PT.drawBaseTen(p),
  },
  {
    id: 'TPL_IMG_0183',
    img_ids: ['IMG_0183'],
    strategy: 'C_동형오리지널',
    defaultParams: { num: 79, mascot: 'robot', accent: '#3b82f6' },
    variationParams: { num: 84, mascot: 'owl', accent: '#10b981' },
    render: (p, PT) => PT.drawMascotCard(p),
  },
  {
    id: 'TPL_IMG_0184',
    img_ids: ['IMG_0184'],
    strategy: 'C_동형오리지널',
    defaultParams: {
      speakers: [{ name: '준호', role: 'boy', shirt: '#3b82f6', text: '우리 할아버지는 연세가 일흔일곱이시고\n우리 할머니는 연세가 예순여덟이셔.' }],
    },
    variationParams: {
      speakers: [{ name: '민준', role: 'boy', shirt: '#10b981', text: '우리 외할아버지는 연세가 여든셋이시고\n우리 외할머니는 연세가 일흔아홉이셔.' }],
    },
    render: (p, PT) => PT.drawDialogueKids(p),
  },
  {
    id: 'TPL_IMG_0185',
    img_ids: ['IMG_0185'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'single', count: 14, cols: 7, item: 'lemon', color: '#facc15', radius: 13 },
    variationParams: { mode: 'single', count: 17, cols: 7, item: 'candy', color: '#ec4899', radius: 13 },
    render: (p, PT) => PT.drawItemGrid(p),
  },
  {
    id: 'TPL_IMG_0186',
    img_ids: ['IMG_0186'],
    strategy: 'STD',
    defaultParams: { rows: [{ rings: 6, loose: 0 }] },
    variationParams: { rows: [{ rings: 8, loose: 0 }] },
    render: (p, PT) => PT.drawBeadRings(p),
  },
  {
    id: 'TPL_IMG_0187',
    img_ids: ['IMG_0187'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'trays', trays: 6, loose: 2, item: 'cookie', boxColor: '#fef3c7', color: '#d97706' },
    variationParams: { mode: 'trays', trays: 7, loose: 5, item: 'muffin', boxColor: '#fce7f3', color: '#f472b6' },
    render: (p, PT) => PT.drawTrayGroups(p),
  },
  {
    id: 'TPL_IMG_0188',
    img_ids: ['IMG_0188'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'medal', num: 77, shape: 'medal', color: '#f59e0b' },
    variationParams: { mode: 'medal', num: 68, shape: 'flag', color: '#3b82f6' },
    render: (p, PT) => PT.drawNumberBadge(p),
  },
  {
    id: 'TPL_IMG_0189',
    img_ids: ['IMG_0189'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'trays', trays: 6, loose: 0, item: 'macaron', boxColor: '#e0f2fe', color: '#ec4899' },
    variationParams: { mode: 'trays', trays: 7, loose: 0, item: 'donut', boxColor: '#fef9c3', color: '#f472b6' },
    render: (p, PT) => PT.drawTrayGroups(p),
  },
  {
    id: 'TPL_IMG_0190',
    img_ids: ['IMG_0190'],
    strategy: 'STD',
    defaultParams: { mode: 'single', tens: 9, ones: 5, color: '#2563eb' },
    variationParams: { mode: 'single', tens: 8, ones: 6, color: '#0ea5e9' },
    render: (p, PT) => PT.drawBaseTen(p),
  },
  {
    id: 'TPL_IMG_0191',
    img_ids: ['IMG_0191'],
    strategy: 'STD',
    defaultParams: { mode: 'single', tens: 5, ones: 8, color: '#38bdf8' },
    variationParams: { mode: 'single', tens: 6, ones: 9, color: '#2563eb' },
    render: (p, PT) => PT.drawBaseTen(p),
  },
  {
    id: 'TPL_IMG_0192',
    img_ids: ['IMG_0192'],
    strategy: 'STD',
    defaultParams: { mode: 'card', num: 7, bg: '#fef9c3', border: '#eab308' },
    variationParams: { mode: 'card', num: 8, bg: '#fef9c3', border: '#eab308' },
    render: (p, PT) => PT.drawNumberBadge(p),
  },
  {
    id: 'TPL_IMG_0193',
    img_ids: ['IMG_0193'],
    strategy: 'STD',
    defaultParams: { mode: 'card', num: 4, bg: '#dbeafe', border: '#2563eb' },
    variationParams: { mode: 'card', num: 5, bg: '#dbeafe', border: '#2563eb' },
    render: (p, PT) => PT.drawNumberBadge(p),
  },
  {
    id: 'TPL_IMG_0194',
    img_ids: ['IMG_0194'],
    strategy: 'STD',
    defaultParams: { mode: 'card', num: 1, bg: '#dcfce7', border: '#16a34a' },
    variationParams: { mode: 'card', num: 2, bg: '#dcfce7', border: '#16a34a' },
    render: (p, PT) => PT.drawNumberBadge(p),
  },
  {
    id: 'TPL_IMG_0195',
    img_ids: ['IMG_0195'],
    strategy: 'STD',
    defaultParams: { mode: 'card', num: 9, bg: '#fee2e2', border: '#ef4444' },
    variationParams: { mode: 'card', num: 6, bg: '#fee2e2', border: '#ef4444' },
    render: (p, PT) => PT.drawNumberBadge(p),
  },
  {
    id: 'TPL_IMG_0196',
    img_ids: ['IMG_0196'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'bags', bags: 6, loose: 6, item: 'acorn', color: '#d97706' },
    variationParams: { mode: 'bags', bags: 7, loose: 3, item: 'marble', color: '#0284c7' },
    render: (p, PT) => PT.drawTrayGroups(p),
  },
  {
    id: 'TPL_IMG_0197',
    img_ids: ['IMG_0197'],
    strategy: 'C_동형오리지널',
    defaultParams: {
      speakers: [
        { name: '재연', role: 'girl', shirt: '#ec4899', text: '밤이 모두\n65개야!' },
        { name: '지호', role: 'boy', shirt: '#3b82f6', text: '밤이 일흔여섯 개\n있어!' },
      ],
    },
    variationParams: {
      speakers: [
        { name: '서윤', role: 'girl', shirt: '#8b5cf6', text: '도토리가 모두\n73개야!' },
        { name: '도현', role: 'boy', shirt: '#10b981', text: '도토리가 예순셋 개\n있어!' },
      ],
    },
    render: (p, PT) => PT.drawDialogueKids(p),
  },
  {
    id: 'TPL_IMG_0198',
    img_ids: ['IMG_0198'],
    strategy: 'C_동형오리지널',
    defaultParams: { items: ['65', '66', '㉠', '㉡', '㉢', '㉣', '㉤', '72', '73'] },
    variationParams: { items: ['74', '75', '㉠', '㉡', '㉢', '㉣', '㉤', '81', '82'] },
    render: (p, PT) => PT.drawSeqNodes(p),
  },
  {
    id: 'TPL_IMG_0199',
    img_ids: ['IMG_0199'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'pairs', pairs: 5, extra: 1, item: 'flower', color: '#ec4899' },
    variationParams: { mode: 'pairs', pairs: 6, extra: 0, item: 'ladybug', color: '#ef4444' },
    render: (p, PT) => PT.drawTrayGroups(p),
  },
];

}),
    "b4/u2_templates.js": (function(module, exports, require, globalThis) {
/* Grade 1-2 Unit 2 (덧셈과 뺄셈(1)) Parameterized Templates: IMG_0200 ~ IMG_0216 (17 items) */
'use strict';

module.exports = [
  {
    id: 'TPL_IMG_0200',
    img_ids: ['IMG_0200'],
    strategy: 'STD',
    defaultParams: { rows: [{ rings: 4, loose: 5 }] },
    variationParams: { rows: [{ rings: 5, loose: 3 }] },
    render: (p, PT) => PT.drawBeadRings(p),
  },
  {
    id: 'TPL_IMG_0201',
    img_ids: ['IMG_0201'],
    strategy: 'STD',
    defaultParams: { mode: 'lineArc', leftLabel: '40', rightLabel: '50', totalLabel: '㉠', ratio: 0.48 },
    variationParams: { mode: 'lineArc', leftLabel: '30', rightLabel: '40', totalLabel: '㉠', ratio: 0.45 },
    render: (p, PT) => PT.drawTapeArc(p),
  },
  {
    id: 'TPL_IMG_0202',
    img_ids: ['IMG_0202'],
    strategy: 'STD',
    defaultParams: {
      mode: 'threeRowsH',
      color: '#2563eb',
      rows: [
        { tens: 3, ones: 6 },
        { tens: 2, ones: 2 },
        { tens: 5, ones: 8 },
      ],
    },
    variationParams: {
      mode: 'threeRowsH',
      color: '#0ea5e9',
      rows: [
        { tens: 4, ones: 3 },
        { tens: 2, ones: 5 },
        { tens: 6, ones: 8 },
      ],
    },
    render: (p, PT) => PT.drawBaseTen(p),
  },
  {
    id: 'TPL_IMG_0203',
    img_ids: ['IMG_0203'],
    strategy: 'A_테마교체',
    defaultParams: {
      mode: 'rows',
      radius: 8,
      rows: [
        { item: 'juiceBox', count: 22, groupBy10: true, color: '#fb923c' },
        { item: 'cup', count: 15, groupBy10: true, color: '#38bdf8' },
        { item: 'bottle', count: 13, groupBy10: true, color: '#60a5fa' },
      ],
    },
    variationParams: {
      mode: 'rows',
      radius: 8,
      rows: [
        { item: 'candy', count: 24, groupBy10: true, color: '#ec4899' },
        { item: 'cookie', count: 16, groupBy10: true, color: '#d97706' },
        { item: 'lemon', count: 12, groupBy10: true, color: '#facc15' },
      ],
    },
    render: (p, PT) => PT.drawItemGrid(p),
  },
  {
    id: 'TPL_IMG_0204',
    img_ids: ['IMG_0204'],
    strategy: 'STD',
    defaultParams: { mode: 'takeAway', tens: 5, ones: 8, sub: 4, color: '#2563eb' },
    variationParams: { mode: 'takeAway', tens: 4, ones: 7, sub: 3, color: '#0284c7' },
    render: (p, PT) => PT.drawBaseTen(p),
  },
  {
    id: 'TPL_IMG_0205',
    img_ids: ['IMG_0205'],
    strategy: 'A_테마교체',
    defaultParams: {
      mode: 'rows',
      radius: 7.5,
      rows: [
        { item: 'marker', count: 5, groupBy10: false, color: '#ef4444' },
        { item: 'brush', count: 15, groupBy10: true, color: '#6366f1' },
        { item: 'crayon', count: 27, groupBy10: true, color: '#10b981' },
      ],
    },
    variationParams: {
      mode: 'rows',
      radius: 7.5,
      rows: [
        { item: 'crayon', count: 6, groupBy10: false, color: '#f59e0b' },
        { item: 'marker', count: 14, groupBy10: true, color: '#3b82f6' },
        { item: 'brush', count: 23, groupBy10: true, color: '#ec4899' },
      ],
    },
    render: (p, PT) => PT.drawItemGrid(p),
  },
  {
    id: 'TPL_IMG_0206',
    img_ids: ['IMG_0206'],
    strategy: 'STD',
    defaultParams: { mode: 'hopRight', tens: 2, startOnes: 2, addOnes: 4, color: '#2563eb' },
    variationParams: { mode: 'hopRight', tens: 3, startOnes: 3, addOnes: 5, color: '#0ea5e9' },
    render: (p, PT) => PT.drawBaseTen(p),
  },
  {
    id: 'TPL_IMG_0207',
    img_ids: ['IMG_0207'],
    strategy: 'STD',
    defaultParams: { rows: [{ rings: 3, loose: 2 }, { rings: 2, loose: 7 }] },
    variationParams: { rows: [{ rings: 4, loose: 3 }, { rings: 3, loose: 5 }] },
    render: (p, PT) => PT.drawBeadRings(p),
  },
  {
    id: 'TPL_IMG_0208',
    img_ids: ['IMG_0208'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'boxOutRows', totalRows: 4, boxedRows: 3, perRow: 10, item: 'cupcake', color: '#f472b6' },
    variationParams: { mode: 'boxOutRows', totalRows: 5, boxedRows: 3, perRow: 10, item: 'lollipop', color: '#fb7185' },
    render: (p, PT) => PT.drawTrayGroups(p),
  },
  {
    id: 'TPL_IMG_0209',
    img_ids: ['IMG_0209'],
    strategy: 'A_테마교체',
    defaultParams: {
      mode: 'labeledBoxes',
      rows: [
        { label: '역사책', count: 27, color: '#3b82f6' },
        { label: '동화책', count: 24, color: '#22c55e' },
        { label: '과학책', count: 13, color: '#ec4899' },
      ],
    },
    variationParams: {
      mode: 'labeledBoxes',
      rows: [
        { label: '동화책', count: 25, color: '#3b82f6' },
        { label: '위인전', count: 18, color: '#22c55e' },
        { label: '만화책', count: 12, color: '#f59e0b' },
      ],
    },
    render: (p, PT) => PT.drawTrayGroups(p),
  },
  {
    id: 'TPL_IMG_0210',
    img_ids: ['IMG_0210'],
    strategy: 'STD',
    defaultParams: { mode: 'addBoxes', tens: 4, ones: 7, color: '#2563eb' },
    variationParams: { mode: 'addBoxes', tens: 5, ones: 6, color: '#0284c7' },
    render: (p, PT) => PT.drawBaseTen(p),
  },
  {
    id: 'TPL_IMG_0211',
    img_ids: ['IMG_0211'],
    strategy: 'STD',
    defaultParams: { mode: 'twoRows', rows: [{ start: 60, op: '+3', end: '' }, { start: 30, op: '+20', end: '' }] },
    variationParams: { mode: 'twoRows', rows: [{ start: 50, op: '+6', end: '' }, { start: 40, op: '+30', end: '' }] },
    render: (p, PT) => PT.drawArrowFlow(p),
  },
  {
    id: 'TPL_IMG_0212',
    img_ids: ['IMG_0212'],
    strategy: 'STD',
    defaultParams: {
      mode: 'shapesRow',
      items: [
        { shape: 'heart', color: '#ef4444', num: 54 },
        { shape: 'star', color: '#38bdf8', num: 17 },
        { shape: 'heart', color: '#fde047', num: 21 },
        { shape: 'diamond', color: '#4ade80', num: 45 },
      ],
    },
    variationParams: {
      mode: 'shapesRow',
      items: [
        { shape: 'heart', color: '#ef4444', num: 62 },
        { shape: 'star', color: '#38bdf8', num: 24 },
        { shape: 'heart', color: '#fde047', num: 15 },
        { shape: 'diamond', color: '#4ade80', num: 37 },
      ],
    },
    render: (p, PT) => PT.drawNumberBadge(p),
  },
  {
    id: 'TPL_IMG_0213',
    img_ids: ['IMG_0213'],
    strategy: 'C_동형오리지널',
    defaultParams: {
      speakers: [
        { name: '소연', role: 'girl', shirt: '#f97316', text: '난 빨간 고추 12개와\n파란 고추 32개를 땄어.' },
        { name: '수민', role: 'boy', shirt: '#38bdf8', text: '난 빨간 고추 21개와\n파란 고추 17개를 땄어.' },
      ],
    },
    variationParams: {
      speakers: [
        { name: '지우', role: 'girl', shirt: '#ec4899', text: '난 빨간 고추 15개와\n파란 고추 24개를 땄어.' },
        { name: '현우', role: 'boy', shirt: '#3b82f6', text: '난 빨간 고추 23개와\n파란 고추 14개를 땄어.' },
      ],
    },
    render: (p, PT) => PT.drawDialogueKids(p),
  },
  {
    id: 'TPL_IMG_0214',
    img_ids: ['IMG_0214'],
    strategy: 'A_테마교체',
    defaultParams: {
      mode: 'table3',
      cols: [
        { label: '딸기', item: 'strawberry', count: 15, perRow: 3, color: '#ef4444' },
        { label: '키위', item: 'kiwi', count: 10, perRow: 2, color: '#84cc16' },
        { label: '블루베리', item: 'blueberry', count: 19, perRow: 4, color: '#4f46e5' },
      ],
    },
    variationParams: {
      mode: 'table3',
      cols: [
        { label: '레몬', item: 'lemon', count: 12, perRow: 3, color: '#facc15' },
        { label: '사탕', item: 'candy', count: 14, perRow: 3, color: '#ec4899' },
        { label: '쿠키', item: 'cookie', count: 17, perRow: 4, color: '#d97706' },
      ],
    },
    render: (p, PT) => PT.drawItemGrid(p),
  },
  {
    id: 'TPL_IMG_0215',
    img_ids: ['IMG_0215'],
    strategy: 'STD',
    defaultParams: { mode: 'tape', leftLabel: '㉠', rightLabel: '8', totalLabel: '19', ratio: 0.56, leftColor: '#fde047', rightColor: '#7dd3fc' },
    variationParams: { mode: 'tape', leftLabel: '㉠', rightLabel: '7', totalLabel: '24', ratio: 0.62, leftColor: '#fde047', rightColor: '#7dd3fc' },
    render: (p, PT) => PT.drawTapeArc(p),
  },
  {
    id: 'TPL_IMG_0216',
    img_ids: ['IMG_0216'],
    strategy: 'STD',
    defaultParams: {
      mode: 'cardRow',
      items: [
        { num: 4, bg: '#dcfce7', border: '#22c55e' },
        { num: 6, bg: '#fef9c3', border: '#eab308' },
        { num: 2, bg: '#dbeafe', border: '#3b82f6' },
        { num: 8, bg: '#ede9fe', border: '#8b5cf6' },
      ],
    },
    variationParams: {
      mode: 'cardRow',
      items: [
        { num: 3, bg: '#dcfce7', border: '#22c55e' },
        { num: 7, bg: '#fef9c3', border: '#eab308' },
        { num: 1, bg: '#dbeafe', border: '#3b82f6' },
        { num: 9, bg: '#ede9fe', border: '#8b5cf6' },
      ],
    },
    render: (p, PT) => PT.drawNumberBadge(p),
  },
];

}),
    "b4/u4_templates.js": (function(module, exports, require, globalThis) {
/* Grade 1-2 Unit 4 (덧셈과 뺄셈(2)) Parameterized Templates: IMG_0280 ~ IMG_0295 (16 items) */
'use strict';

module.exports = [
  {
    id: 'TPL_IMG_0280',
    img_ids: ['IMG_0280'],
    strategy: 'A_테마교체',
    defaultParams: {
      mode: 'strip',
      items: [
        { item: 'strawberry', count: 3, color: '#ef4444' },
        { item: 'lemon', count: 2, color: '#facc15' },
        { item: 'blueberry', count: 4, color: '#4f46e5' },
      ],
    },
    variationParams: {
      mode: 'strip',
      items: [
        { item: 'kiwi', count: 2, color: '#84cc16' },
        { item: 'candy', count: 3, color: '#ec4899' },
        { item: 'cookie', count: 3, color: '#d97706' },
      ],
    },
    render: (p, PT) => PT.drawTenFrameStrip(p),
  },
  {
    id: 'TPL_IMG_0281',
    img_ids: ['IMG_0281'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'box2rowLoop', total: 9, take: 2, item: 'glue', color: '#f59e0b' },
    variationParams: { mode: 'box2rowLoop', total: 9, take: 3, item: 'can', color: '#38bdf8' },
    render: (p, PT) => PT.drawTenFrameStrip(p),
  },
  {
    id: 'TPL_IMG_0282',
    img_ids: ['IMG_0282'],
    strategy: 'STD',
    defaultParams: {
      max: 10,
      arcs: [
        { from: 0, to: 8, label: '8', color: '#0ea5e9', height: 50 },
        { from: 8, to: 5, label: '3', color: '#ef4444', height: 26 },
        { from: 5, to: 2, label: '3', color: '#ef4444', height: 26 },
      ],
    },
    variationParams: {
      max: 10,
      arcs: [
        { from: 0, to: 9, label: '9', color: '#0ea5e9', height: 52 },
        { from: 9, to: 7, label: '2', color: '#ef4444', height: 24 },
        { from: 7, to: 3, label: '4', color: '#ef4444', height: 28 },
      ],
    },
    render: (p, PT) => PT.drawNumberLineArcs(p),
  },
  {
    id: 'TPL_IMG_0283',
    img_ids: ['IMG_0283'],
    strategy: 'STD',
    defaultParams: { mode: 'blocks', base: 8, add: 4, color: '#d97706' },
    variationParams: { mode: 'blocks', base: 7, add: 5, color: '#0284c7' },
    render: (p, PT) => PT.drawCountOnBlocks(p),
  },
  {
    id: 'TPL_IMG_0284',
    img_ids: ['IMG_0284'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'oneToOneMatch', topCount: 10, bottomCount: 4, topItem: 'flower', topColor: '#f97316', bottomItem: 'pot', bottomColor: '#d97706' },
    variationParams: { mode: 'oneToOneMatch', topCount: 10, bottomCount: 6, topItem: 'star', topColor: '#facc15', bottomItem: 'cup', bottomColor: '#38bdf8' },
    render: (p, PT) => PT.drawOneToOneMatch(p),
  },
  {
    id: 'TPL_IMG_0285',
    img_ids: ['IMG_0285'],
    strategy: 'STD',
    defaultParams: {
      max: 10,
      arcs: [
        { from: 0, to: 3, label: '3', color: '#ef4444', height: 28 },
        { from: 3, to: 4, label: '1', color: '#ef4444', height: 18 },
        { from: 4, to: 8, label: '4', color: '#ef4444', height: 32 },
      ],
    },
    variationParams: {
      max: 10,
      arcs: [
        { from: 0, to: 2, label: '2', color: '#ef4444', height: 24 },
        { from: 2, to: 5, label: '3', color: '#ef4444', height: 28 },
        { from: 5, to: 9, label: '4', color: '#ef4444', height: 32 },
      ],
    },
    render: (p, PT) => PT.drawNumberLineArcs(p),
  },
  {
    id: 'TPL_IMG_0286',
    img_ids: ['IMG_0286'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'rowTakeGroups', total: 9, take1: 4, take2: 3, item: 'marker', color: '#22c55e' },
    variationParams: { mode: 'rowTakeGroups', total: 9, take1: 3, take2: 2, item: 'crayon', color: '#3b82f6' },
    render: (p, PT) => PT.drawTenFrameStrip(p),
  },
  {
    id: 'TPL_IMG_0287',
    img_ids: ['IMG_0287'],
    strategy: 'STD',
    defaultParams: { mode: 'marbles', base: 7, add: 4, color: '#10b981' },
    variationParams: { mode: 'marbles', base: 6, add: 5, color: '#3b82f6' },
    render: (p, PT) => PT.drawCountOnBlocks(p),
  },
  {
    id: 'TPL_IMG_0288',
    img_ids: ['IMG_0288'],
    strategy: 'A_테마교체',
    defaultParams: {
      mode: 'twoShadedBoxes',
      left: { count: 6, item: 'starfish', bg: '#fce7f3', color: '#f97316' },
      right: { count: 4, item: 'starfish', bg: '#fef9c3', color: '#f97316' },
    },
    variationParams: {
      mode: 'twoShadedBoxes',
      left: { count: 5, item: 'boat', bg: '#e0f2fe', color: '#3b82f6' },
      right: { count: 5, item: 'boat', bg: '#dcfce7', color: '#16a34a' },
    },
    render: (p, PT) => PT.drawTrayGroups(p),
  },
  {
    id: 'TPL_IMG_0289',
    img_ids: ['IMG_0289'],
    strategy: 'A_테마교체',
    defaultParams: { mode: 'gridSlash', rows: 2, cols: 5, total: 10, slashed: 3, item: 'bouquet', color: '#f472b6' },
    variationParams: { mode: 'gridSlash', rows: 2, cols: 5, total: 10, slashed: 4, item: 'donut', color: '#ec4899' },
    render: (p, PT) => PT.drawTrayGroups(p),
  },
  {
    id: 'TPL_IMG_0290',
    img_ids: ['IMG_0290'],
    strategy: 'STD',
    defaultParams: { faces: [4, 6, 5], bg: '#d9f99d' },
    variationParams: { faces: [3, 5, 6], bg: '#fef08a' },
    render: (p, PT) => PT.drawDiceRow(p),
  },
  {
    id: 'TPL_IMG_0291',
    img_ids: ['IMG_0291'],
    strategy: 'A_테마교체',
    defaultParams: {
      mode: 'groups3',
      groups: [
        { item: 'submarine', count: 1, perRow: 1, color: '#3b82f6', radius: 17 },
        { item: 'duck', count: 5, perRow: 3, color: '#fde047', radius: 12 },
        { item: 'fish', count: 3, perRow: 3, color: '#f97316', radius: 11 },
      ],
    },
    variationParams: {
      mode: 'groups3',
      groups: [
        { item: 'boat', count: 2, perRow: 2, color: '#0ea5e9', radius: 14 },
        { item: 'starfish', count: 4, perRow: 2, color: '#f59e0b', radius: 12 },
        { item: 'fish', count: 3, perRow: 3, color: '#ec4899', radius: 11 },
      ],
    },
    render: (p, PT) => PT.drawItemGrid(p),
  },
  {
    id: 'TPL_IMG_0292',
    img_ids: ['IMG_0292'],
    strategy: 'C_동형오리지널',
    defaultParams: {
      hands: [
        { name: '다은', fingers: 5, cuff: '#34d399' },
        { name: '지호', fingers: 5, cuff: '#f472b6' },
        { name: '민우', fingers: 2, cuff: '#60a5fa' },
      ],
    },
    variationParams: {
      hands: [
        { name: '서아', fingers: 2, cuff: '#a78bfa' },
        { name: '준서', fingers: 5, cuff: '#38bdf8' },
        { name: '하윤', fingers: 2, cuff: '#fb923c' },
      ],
    },
    render: (p, PT) => PT.drawHandFingers(p),
  },
  {
    id: 'TPL_IMG_0293',
    img_ids: ['IMG_0293'],
    strategy: 'STD',
    defaultParams: { faces: [3, 4, 1], bg: '#d9f99d' },
    variationParams: { faces: [2, 6, 4], bg: '#fef08a' },
    render: (p, PT) => PT.drawDiceRow(p),
  },
  {
    id: 'TPL_IMG_0294',
    img_ids: ['IMG_0294'],
    strategy: 'STD',
    defaultParams: { mode: 'chain2', start: 8, op1: '-1', op2: '-5', end: '' },
    variationParams: { mode: 'chain2', start: 9, op1: '-2', op2: '-4', end: '' },
    render: (p, PT) => PT.drawArrowFlow(p),
  },
  {
    id: 'TPL_IMG_0295',
    img_ids: ['IMG_0295'],
    strategy: 'A_테마교체',
    defaultParams: {
      mode: 'twoShadedBoxes',
      left: { count: 4, item: 'racket', bg: '#bbf7d0', color: '#16a34a' },
      right: { count: 6, item: 'racket', bg: '#bbf7d0', color: '#16a34a' },
    },
    variationParams: {
      mode: 'twoShadedBoxes',
      left: { count: 3, item: 'umbrella', bg: '#dbeafe', color: '#2563eb' },
      right: { count: 7, item: 'umbrella', bg: '#dbeafe', color: '#2563eb' },
    },
    render: (p, PT) => PT.drawTrayGroups(p),
  },
];

}),
    "b4/index.js": (function(module, exports, require, globalThis) {
'use strict';
const PT = require('./pt_core.js');
const u1 = require('./u1_templates.js');
const u2 = require('./u2_templates.js');
const u4 = require('./u4_templates.js');

const allTemplates = [...u1, ...u2, ...u4];
const byImgId = Object.create(null);
allTemplates.forEach((t) => {
  t.img_ids.forEach((id) => {
    byImgId[id] = t;
  });
});

module.exports = { PT, templates: allTemplates, byImgId };

}),
    "b5/pt_core.js": (function(module, exports, require, globalThis) {
/* Picture_Tool Core Helper IIFE (WeasyPrint-compatible, Browser & Node) */
(function (root, hostModule) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmt(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) throw new Error('Non-finite coordinate/number: ' + v);
    return String(Math.round(n * 100) / 100);
  }

  function ptsStr(pts) {
    return pts.map(p => fmt(p[0]) + ',' + fmt(p[1])).join(' ');
  }

  const FONT_SANS = "'Noto Sans KR', 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif";

  // WeasyPrint-safe 2-layer halo text (white stroke underneath, colored fill on top)
  function haloText(x, y, text, opts) {
    const o = opts || {};
    const fs = o.fontSize || 14;
    const fill = o.fill || '#111827';
    const stroke = o.haloColor || '#ffffff';
    const sw = o.haloWidth != null ? o.haloWidth : 3.5;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const weight = o.weight || '700';
    const family = o.fontFamily || FONT_SANS;
    const common = `x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${family}" font-size="${fmt(fs)}" font-weight="${weight}"`;
    const back = sw > 0
      ? `<text ${common} fill="none" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linejoin="round">${esc(text)}</text>`
      : '';
    const front = `<text ${common} fill="${fill}">${esc(text)}</text>`;
    return back + front;
  }

  function text(x, y, str, opts) {
    const o = opts || {};
    const fs = o.fontSize || 14;
    const fill = o.fill || '#111827';
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const weight = o.weight || '600';
    const family = o.fontFamily || FONT_SANS;
    return `<text x="${fmt(x)}" y="${fmt(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-family="${family}" font-size="${fmt(fs)}" font-weight="${weight}" fill="${fill}">${esc(str)}</text>`;
  }

  function svgWrap(w, h, body, opts) {
    const o = opts || {};
    const bg = o.bg ? `<rect x="0" y="0" width="${fmt(w)}" height="${fmt(h)}" fill="${o.bg}"/>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(w)} ${fmt(h)}" width="${fmt(w)}" height="${fmt(h)}" style="max-width:100%;height:auto;display:block;">${bg}<g stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  }

  function rect(x, y, w, h, opts) {
    const o = opts || {};
    const rx = o.rx ? ` rx="${fmt(o.rx)}"` : '';
    const fill = o.fill != null ? o.fill : '#9ca3af';
    const stroke = o.stroke != null ? o.stroke : '#1f2937';
    const sw = o.sw != null ? o.sw : 2;
    const tr = o.transform ? ` transform="${o.transform}"` : '';
    return `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}"${rx} fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}"${tr}/>`;
  }

  function circle(cx, cy, r, opts) {
    const o = opts || {};
    const fill = o.fill != null ? o.fill : '#9ca3af';
    const stroke = o.stroke != null ? o.stroke : '#1f2937';
    const sw = o.sw != null ? o.sw : 2;
    return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}"/>`;
  }

  function poly(pts, opts) {
    const o = opts || {};
    const fill = o.fill != null ? o.fill : '#9ca3af';
    const stroke = o.stroke != null ? o.stroke : '#1f2937';
    const sw = o.sw != null ? o.sw : 2;
    const tr = o.transform ? ` transform="${o.transform}"` : '';
    return `<polygon points="${ptsStr(pts)}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}"${tr}/>`;
  }

  function line(x1, y1, x2, y2, opts) {
    const o = opts || {};
    const stroke = o.stroke != null ? o.stroke : '#1f2937';
    const sw = o.sw != null ? o.sw : 2;
    const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
    return `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${stroke}" stroke-width="${fmt(sw)}"${dash}/>`;
  }

  function path(d, opts) {
    const o = opts || {};
    const fill = o.fill != null ? o.fill : 'none';
    const stroke = o.stroke != null ? o.stroke : '#1f2937';
    const sw = o.sw != null ? o.sw : 2;
    const tr = o.transform ? ` transform="${o.transform}"` : '';
    return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}"${tr}/>`;
  }

  // Equilateral or general triangle centered around (cx, cy)
  function eqTri(cx, cy, side, opts) {
    const h = side * Math.sqrt(3) / 2;
    const pts = [
      [cx, cy - h * 0.58],
      [cx - side / 2, cy + h * 0.42],
      [cx + side / 2, cy + h * 0.42]
    ];
    return poly(pts, opts);
  }

  // Cuboid (isometric/oblique box)
  function cuboid(x, y, w, h, dx, dy, opts) {
    const o = opts || {};
    const fFront = o.front || '#9ca3af';
    const fTop = o.top || '#b4bac4';
    const fSide = o.side || '#7d8590';
    const stroke = o.stroke || '#1f2937';
    const sw = o.sw != null ? o.sw : 2;
    const front = poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { fill: fFront, stroke, sw });
    const top = poly([[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]], { fill: fTop, stroke, sw });
    const side = poly([[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]], { fill: fSide, stroke, sw });
    return top + side + front;
  }

  // Analog Clock
  function analogClock(cx, cy, r, hour, minute, opts) {
    const o = opts || {};
    const rimColor = o.rimColor || '#84cc16';
    const faceColor = o.faceColor || '#ffffff';
    let s = '';
    s += circle(cx, cy, r, { fill: rimColor, stroke: '#1f2937', sw: 2 });
    s += circle(cx, cy, r * 0.86, { fill: faceColor, stroke: '#1f2937', sw: 1.5 });
    for (let i = 0; i < 60; i++) {
      const ang = (i * 6 - 90) * Math.PI / 180;
      const isHour = i % 5 === 0;
      const r1 = r * (isHour ? 0.76 : 0.81);
      const r2 = r * 0.85;
      s += line(cx + r1 * Math.cos(ang), cy + r1 * Math.sin(ang), cx + r2 * Math.cos(ang), cy + r2 * Math.sin(ang), {
        stroke: '#374151',
        sw: isHour ? 1.8 : 0.8
      });
    }
    if (o.showNumbers !== false) {
      const nr = r * 0.65;
      const fs = Math.max(8, r * 0.16);
      for (let h = 1; h <= 12; h++) {
        const ang = (h * 30 - 90) * Math.PI / 180;
        s += text(cx + nr * Math.cos(ang), cy + nr * Math.sin(ang), String(h), {
          fontSize: fs, weight: '700', fill: '#111827'
        });
      }
    }
    const hAng = (((hour % 12) + minute / 60) * 30 - 90) * Math.PI / 180;
    const mAng = (minute * 6 - 90) * Math.PI / 180;
    s += line(cx, cy, cx + r * 0.36 * Math.cos(hAng), cy + r * 0.36 * Math.sin(hAng), { stroke: '#7c3aed', sw: Math.max(2.5, r * 0.06) });
    s += line(cx, cy, cx + r * 0.48 * Math.cos(mAng), cy + r * 0.48 * Math.sin(mAng), { stroke: '#16a34a', sw: Math.max(2, r * 0.045) });
    s += circle(cx, cy, Math.max(2.5, r * 0.05), { fill: '#1f2937', stroke: '#1f2937', sw: 1 });
    return s;
  }

  // Round fruit tart / citrus wheel (copyright-safe replacement for pizza)
  function fruitTart(cx, cy, r, slices, opts) {
    const o = opts || {};
    const crust = o.crust || '#d97706';
    const cream = o.cream || '#fef3c7';
    const accent1 = o.accent1 || '#ef4444';
    const accent2 = o.accent2 || '#22c55e';
    let s = '';
    s += circle(cx, cy, r, { fill: crust, stroke: '#78350f', sw: 2 });
    s += circle(cx, cy, r * 0.88, { fill: cream, stroke: '#b45309', sw: 1.5 });
    for (let i = 0; i < slices; i++) {
      const a0 = (i * 360 / slices - 90) * Math.PI / 180;
      const aMid = ((i + 0.5) * 360 / slices - 90) * Math.PI / 180;
      s += line(cx, cy, cx + r * 0.88 * Math.cos(a0), cy + r * 0.88 * Math.sin(a0), { stroke: '#92400e', sw: 1.8 });
      // Geometric fruit slices (berry + kiwi/leaf wedge)
      const fx1 = cx + r * 0.52 * Math.cos(aMid - 0.14);
      const fy1 = cy + r * 0.52 * Math.sin(aMid - 0.14);
      const fx2 = cx + r * 0.62 * Math.cos(aMid + 0.16);
      const fy2 = cy + r * 0.62 * Math.sin(aMid + 0.16);
      const fx3 = cx + r * 0.30 * Math.cos(aMid);
      const fy3 = cy + r * 0.30 * Math.sin(aMid);
      s += circle(fx1, fy1, r * 0.08, { fill: accent1, stroke: '#991b1b', sw: 1 });
      s += circle(fx2, fy2, r * 0.065, { fill: accent2, stroke: '#166534', sw: 1 });
      s += circle(fx3, fy3, r * 0.05, { fill: '#f59e0b', stroke: '#92400e', sw: 0.8 });
    }
    return s;
  }

  const api = {
    esc, fmt, ptsStr, haloText, text, svgWrap,
    rect, circle, poly, line, path, eqTri, cuboid,
    analogClock, fruitTart,
    FONT_SANS,
    tools: {},
    manifest: {},
    aliases: {}
  };

  root.PT = api;
  if (hostModule) hostModule.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

}),
    "b5/batch_01_0217_0232.js": (function(module, exports, require, globalThis) {
/* Batch 5 Templates: IMG_0217 ~ IMG_0232 */
(function (root) {
  'use strict';

  const templates = [
    {
      id: 'TPL_IMG_0217',
      img_ids: ['IMG_0217'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937', size: 68, gap: 30, order: ['sq', 'tri', 'cir'] },
      variationParams: { fill: '#93c5fd', stroke: '#1e3a8a', size: 62, gap: 26, order: ['tri', 'cir', 'sq'] },
      render(p, PT) {
        const W = 320, H = 120;
        const s = p.size, g = p.gap;
        const total = s * 3 + g * 2;
        const x0 = (W - total) / 2;
        const cy = H / 2 + 4;
        let body = '';
        p.order.forEach((kind, idx) => {
          const cx = x0 + idx * (s + g) + s / 2;
          if (kind === 'sq') body += PT.rect(cx - s / 2, cy - s / 2, s, s, { fill: p.fill, stroke: p.stroke, sw: 2 });
          else if (kind === 'tri') body += PT.eqTri(cx, cy + 4, s * 1.08, { fill: p.fill, stroke: p.stroke, sw: 2 });
          else body += PT.circle(cx, cy, s * 0.48, { fill: p.fill, stroke: p.stroke, sw: 2 });
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0218',
      img_ids: ['IMG_0218'],
      strategy: 'B_기하단순화',
      defaultParams: { bookTitle: '동화책', bookColor: '#fde68a', rulerColor: '#dbeafe', plateColor: '#e0f2fe' },
      variationParams: { bookTitle: '그림책', bookColor: '#fbcfe8', rulerColor: '#dcfce7', plateColor: '#fef3c7' },
      render(p, PT) {
        const W = 320, H = 130;
        let body = '';
        // 1. Flat Book (rectangle)
        body += PT.rect(20, 22, 68, 86, { rx: 3, fill: p.bookColor, stroke: '#1f2937', sw: 2 });
        body += PT.line(30, 22, 30, 108, { stroke: '#78350f', sw: 1.5 });
        body += PT.rect(36, 48, 44, 34, { rx: 2, fill: '#ffffff', stroke: '#92400e', sw: 1.2 });
        body += PT.text(58, 36, p.bookTitle, { fontSize: 11, weight: '700', fill: '#1f2937' });
        // 2. Flat Set Square (triangle)
        body += PT.poly([[116, 106], [116, 26], [196, 106]], { fill: p.rulerColor, stroke: '#1f2937', sw: 2 });
        body += PT.poly([[128, 94], [128, 54], [168, 94]], { fill: '#ffffff', stroke: '#475569', sw: 1.4 });
        // 3. Flat Plate (circle)
        body += PT.circle(260, 65, 42, { fill: '#ffffff', stroke: '#1f2937', sw: 2 });
        body += PT.circle(260, 65, 29, { fill: p.plateColor, stroke: '#475569', sw: 1.5 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0219',
      img_ids: ['IMG_0219'],
      strategy: 'A_테마교체',
      defaultParams: { slices: 6, crust: '#d97706', cream: '#fef3c7', accent1: '#ef4444', accent2: '#22c55e' },
      variationParams: { slices: 8, crust: '#b45309', cream: '#fffbeb', accent1: '#f97316', accent2: '#8b5cf6' },
      render(p, PT) {
        const W = 220, H = 220;
        const body = PT.fruitTart(110, 110, 92, p.slices, p);
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0220',
      img_ids: ['IMG_0220'],
      strategy: 'B_기하단순화',
      defaultParams: { title: '수학', cover: '#f8fafc', spine: '#86efac', accent: '#4ade80' },
      variationParams: { title: '국어', cover: '#eff6ff', spine: '#93c5fd', accent: '#3b82f6' },
      render(p, PT) {
        const W = 200, H = 220;
        let body = '';
        body += PT.rect(36, 18, 128, 184, { rx: 4, fill: p.cover, stroke: '#1f2937', sw: 2 });
        body += PT.rect(36, 18, 16, 184, { rx: 2, fill: p.spine, stroke: '#1f2937', sw: 2 });
        body += PT.circle(108, 122, 34, { fill: p.accent, stroke: '#1f2937', sw: 1.5 });
        body += PT.circle(108, 122, 18, { fill: p.cover, stroke: '#1f2937', sw: 1.2 });
        body += PT.text(108, 52, p.title, { fontSize: 22, weight: '800', fill: '#111827' });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0221',
      img_ids: ['IMG_0221'],
      strategy: 'B_기하단순화',
      defaultParams: { bg: '#fde047', border: '#dc2626', barCount: 4 },
      variationParams: { bg: '#fef08a', border: '#ea580c', barCount: 3 },
      render(p, PT) {
        const W = 220, H = 200;
        let body = '';
        // Outer rounded-feel triangle
        body += PT.poly([[110, 16], [16, 180], [204, 180]], { fill: p.border, stroke: '#1f2937', sw: 2 });
        body += PT.poly([[110, 38], [36, 168], [184, 168]], { fill: p.bg, stroke: '#1f2937', sw: 1.5 });
        // Simple geometric crosswalk bars
        const n = p.barCount;
        const bw = 14, gap = 8;
        const total = n * bw + (n - 1) * gap;
        const sx = 110 - total / 2;
        for (let i = 0; i < n; i++) {
          body += PT.rect(sx + i * (bw + gap), 144, bw, 14, { fill: '#111827', stroke: 'none', sw: 0 });
        }
        // Minimal geometric pedestrian icon
        body += PT.circle(110, 86, 8, { fill: '#111827', stroke: 'none', sw: 0 });
        body += PT.line(110, 94, 110, 120, { stroke: '#111827', sw: 5 });
        body += PT.line(110, 102, 95, 114, { stroke: '#111827', sw: 3.5 });
        body += PT.line(110, 102, 125, 114, { stroke: '#111827', sw: 3.5 });
        body += PT.line(110, 120, 98, 138, { stroke: '#111827', sw: 4 });
        body += PT.line(110, 120, 122, 138, { stroke: '#111827', sw: 4 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0222',
      img_ids: ['IMG_0222'],
      strategy: 'B_기하단순화',
      defaultParams: { frameColor: '#b45309', w: 200, h: 150, thick: 20 },
      variationParams: { frameColor: '#0f766e', w: 170, h: 165, thick: 18 },
      render(p, PT) {
        const W = 240, H = 190;
        const x = (W - p.w) / 2, y = (H - p.h) / 2, t = p.thick;
        let body = '';
        body += PT.rect(x, y, p.w, p.h, { fill: p.frameColor, stroke: '#1f2937', sw: 2 });
        body += PT.rect(x + t, y + t, p.w - 2 * t, p.h - 2 * t, { fill: '#ffffff', stroke: '#1f2937', sw: 2 });
        body += PT.line(x, y, x + t, y + t, { stroke: '#1f2937', sw: 1.5 });
        body += PT.line(x + p.w, y, x + p.w - t, y + t, { stroke: '#1f2937', sw: 1.5 });
        body += PT.line(x, y + p.h, x + t, y + p.h - t, { stroke: '#1f2937', sw: 1.5 });
        body += PT.line(x + p.w, y + p.h, x + p.w - t, y + p.h - t, { stroke: '#1f2937', sw: 1.5 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0223',
      img_ids: ['IMG_0223'],
      strategy: 'B_기하단순화',
      defaultParams: { hour: 4, minute: 15, rimColor: '#84cc16' },
      variationParams: { hour: 9, minute: 10, rimColor: '#38bdf8' },
      render(p, PT) {
        const W = 200, H = 200;
        return PT.svgWrap(W, H, PT.analogClock(100, 100, 84, p.hour, p.minute, { rimColor: p.rimColor }));
      }
    },
    {
      id: 'TPL_IMG_0224',
      img_ids: ['IMG_0224'],
      strategy: 'B_기하단순화',
      defaultParams: { coinVal: '100', caseColor: '#a3e635', hangerColor: '#e5e7eb' },
      variationParams: { coinVal: '500', caseColor: '#93c5fd', hangerColor: '#fde68a' },
      render(p, PT) {
        const W = 320, H = 130;
        let body = '';
        // 1. Flat Hanger (triangle + hook)
        body += PT.path('M 55 44 L 55 34 A 8 8 0 1 1 65 28', { stroke: '#475569', sw: 2.5 });
        body += PT.poly([[55, 44], [14, 88], [96, 88]], { fill: p.hangerColor, stroke: '#1f2937', sw: 2 });
        // 2. Flat Coin (circle + value)
        body += PT.circle(155, 68, 30, { fill: '#e5e7eb', stroke: '#1f2937', sw: 2 });
        body += PT.circle(155, 68, 24, { fill: '#f9fafb', stroke: '#6b7280', sw: 1.2 });
        body += PT.text(155, 68, p.coinVal, { fontSize: 16, weight: '800', fill: '#111827' });
        // 3. Flat Pencil Case (rectangle)
        body += PT.rect(225, 22, 62, 92, { rx: 6, fill: p.caseColor, stroke: '#1f2937', sw: 2 });
        body += PT.rect(235, 32, 42, 72, { rx: 3, fill: '#ffffff', stroke: '#475569', sw: 1.2 });
        body += PT.circle(256, 68, 10, { fill: p.caseColor, stroke: '#1f2937', sw: 1.2 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0225',
      img_ids: ['IMG_0225'],
      strategy: 'B_기하단순화',
      defaultParams: { padColor: '#ffffff', monitorBezel: '#4b5563', phoneColor: '#1f2937' },
      variationParams: { padColor: '#fef9c3', monitorBezel: '#1e3a8a', phoneColor: '#374151' },
      render(p, PT) {
        const W = 320, H = 120;
        let body = '';
        // 1. Flat Sketchbook
        body += PT.rect(14, 30, 84, 64, { rx: 2, fill: p.padColor, stroke: '#1f2937', sw: 2 });
        for (let i = 0; i < 8; i++) {
          body += PT.circle(22 + i * 9.5, 28, 3, { fill: '#9ca3af', stroke: '#1f2937', sw: 1 });
        }
        // 2. Flat Monitor
        body += PT.rect(118, 24, 98, 60, { rx: 2, fill: p.monitorBezel, stroke: '#1f2937', sw: 2 });
        body += PT.rect(124, 30, 86, 48, { fill: '#e5e7eb', stroke: '#1f2937', sw: 1 });
        body += PT.rect(159, 84, 16, 12, { fill: '#6b7280', stroke: '#1f2937', sw: 1.5 });
        body += PT.rect(145, 96, 44, 6, { rx: 2, fill: '#4b5563', stroke: '#1f2937', sw: 1.5 });
        // 3. Flat Smartphone
        body += PT.rect(244, 20, 52, 86, { rx: 6, fill: p.phoneColor, stroke: '#111827', sw: 2 });
        body += PT.rect(250, 30, 40, 62, { fill: '#e5e7eb', stroke: '#4b5563', sw: 1 });
        body += PT.circle(270, 99, 3.5, { fill: '#9ca3af', stroke: '#4b5563', sw: 1 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0226',
      img_ids: ['IMG_0226'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937', size: 64, gap: 28 },
      variationParams: { fill: '#a78bfa', stroke: '#4c1d95', size: 58, gap: 34 },
      render(p, PT) {
        const W = 320, H = 120;
        const s = p.size, g = p.gap;
        const x0 = (W - (s * 3 + g * 2)) / 2;
        const cy = H / 2 + 4;
        let body = '';
        body += PT.rect(x0, cy - s / 2, s, s, { fill: p.fill, stroke: p.stroke, sw: 2 });
        body += PT.eqTri(x0 + s + g + s / 2, cy + 4, s * 1.06, { fill: p.fill, stroke: p.stroke, sw: 2 });
        body += PT.circle(x0 + (s + g) * 2 + s / 2, cy, s * 0.48, { fill: p.fill, stroke: p.stroke, sw: 2 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0227',
      img_ids: ['IMG_0227'],
      strategy: 'STD',
      defaultParams: { frontFill: '#dbeafe', sideFill: '#ffffff', stroke: '#1f2937' },
      variationParams: { frontFill: '#fef3c7', sideFill: '#f8fafc', stroke: '#1e293b' },
      render(p, PT) {
        const W = 280, H = 160;
        const A = [24, 134], B = [124, 138], C = [72, 60];
        const dx = 115, dy = -40;
        const C2 = [C[0] + dx, C[1] + dy];
        const B2 = [B[0] + dx, B[1] + dy];
        let body = '';
        body += PT.poly([C, C2, B2, B], { fill: p.sideFill, stroke: p.stroke, sw: 2.2 });
        body += PT.poly([A, B, C], { fill: p.frontFill, stroke: p.stroke, sw: 2.2 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0228',
      img_ids: ['IMG_0228'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#fca5a5', stroke: '#7f1d1d' },
      render(p, PT) {
        const W = 320, H = 110;
        let body = '';
        // 1. Right triangle
        body += PT.poly([[18, 86], [56, 86], [56, 36]], { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        // 2. Quadrilateral (4-sided distractor)
        body += PT.poly([[74, 86], [156, 86], [138, 34], [100, 42]], { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        // 3. Inverted triangle
        body += PT.poly([[170, 36], [234, 36], [202, 86]], { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        // 4. Obtuse/right triangle
        body += PT.poly([[248, 86], [304, 86], [304, 32]], { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0229',
      img_ids: ['IMG_0229'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937', angle: 45 },
      variationParams: { fill: '#86efac', stroke: '#14532d', angle: 35 },
      render(p, PT) {
        const W = 320, H = 170;
        let body = '';
        // 1. Square
        body += PT.rect(28, 22, 54, 48, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        // 2. Tall rectangle
        body += PT.rect(116, 12, 38, 72, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        // 3. Rotated square
        body += PT.rect(206, 24, 48, 48, { fill: p.fill, stroke: p.stroke, sw: 1.8, transform: `rotate(${p.angle} 230 48)` });
        // 4. Wide rectangle
        body += PT.rect(18, 108, 92, 42, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        // 5. Irregular quadrilateral
        body += PT.poly([[168, 100], [234, 108], [250, 154], [148, 154]], { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0230',
      img_ids: ['IMG_0230'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#93c5fd', stroke: '#1e3a8a' },
      render(p, PT) {
        const W = 320, H = 130;
        let body = '';
        // Row 1: circle, tri, diamond, circle, wide rect
        body += PT.circle(32, 38, 18, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.eqTri(84, 40, 42, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[140, 20], [162, 38], [140, 56], [118, 38]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(194, 38, 17, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.rect(230, 24, 68, 28, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        // Row 2: square, long tri, thin rect, right tri, circle
        body += PT.rect(26, 76, 30, 30, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[74, 92], [148, 82], [148, 102]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.rect(164, 72, 12, 42, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[198, 76], [198, 108], [234, 108]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(272, 92, 17, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0231',
      img_ids: ['IMG_0231'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#fde047', stroke: '#713f12' },
      render(p, PT) {
        const W = 320, H = 90;
        let body = '';
        body += PT.poly([[18, 68], [66, 68], [66, 26]], { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.poly([[88, 34], [156, 44], [88, 56]], { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.poly([[176, 32], [220, 32], [220, 68]], { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.poly([[248, 28], [302, 28], [248, 72]], { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0232',
      img_ids: ['IMG_0232'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', centerFill: '#9ca3af', stroke: '#1f2937', side: 200 },
      variationParams: { fill: '#cbd5e1', centerFill: '#60a5fa', stroke: '#1e293b', side: 184 },
      render(p, PT) {
        const W = 260, H = 220;
        const s = p.side;
        const h = s * Math.sqrt(3) / 2;
        const cx = W / 2, topY = (H - h) / 2;
        const A = [cx, topY];
        const B = [cx - s / 2, topY + h];
        const C = [cx + s / 2, topY + h];
        const M1 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        const M2 = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
        const M3 = [(C[0] + A[0]) / 2, (C[1] + A[1]) / 2];
        let body = '';
        body += PT.poly([A, B, C], { fill: p.fill, stroke: p.stroke, sw: 2 });
        body += PT.poly([M1, M2, M3], { fill: p.centerFill, stroke: p.stroke, sw: 2 });
        return PT.svgWrap(W, H, body);
      }
    }
  ];

  root.PT_BATCH_1 = templates;
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b5/batch_02_0233_0248.js": (function(module, exports, require, globalThis) {
/* Batch 5 Templates: IMG_0233 ~ IMG_0248 */
(function (root) {
  'use strict';

  const templates = [
    {
      id: 'TPL_IMG_0233',
      img_ids: ['IMG_0233'],
      strategy: 'STD',
      defaultParams: { front: '#9ca3af', top: '#a8afb8', side: '#868e96', stroke: '#1f2937' },
      variationParams: { front: '#93c5fd', top: '#bfdbfe', side: '#60a5fa', stroke: '#1e3a8a' },
      render(p, PT) {
        const W = 280, H = 190;
        const body = PT.cuboid(24, 96, 150, 62, 82, -68, {
          front: p.front, top: p.top, side: p.side, stroke: p.stroke, sw: 2
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0234',
      img_ids: ['IMG_0234'],
      strategy: 'STD',
      defaultParams: { boxSize: 170, arcR: 54, startDeg: 55, endDeg: 305, stroke: '#1f2937' },
      variationParams: { boxSize: 164, arcR: 50, startDeg: 130, endDeg: 385, stroke: '#1d4ed8' },
      render(p, PT) {
        const W = 220, H = 220;
        const x0 = (W - p.boxSize) / 2, y0 = (H - p.boxSize) / 2;
        const cx = W / 2 + 4, cy = H / 2;
        const a1 = (p.startDeg * Math.PI) / 180;
        const a2 = (p.endDeg * Math.PI) / 180;
        const x1 = cx + p.arcR * Math.cos(a1), y1 = cy + p.arcR * Math.sin(a1);
        const x2 = cx + p.arcR * Math.cos(a2), y2 = cy + p.arcR * Math.sin(a2);
        const largeArc = Math.abs(p.endDeg - p.startDeg) > 180 ? 1 : 0;
        let body = '';
        body += PT.rect(x0, y0, p.boxSize, p.boxSize, { fill: '#ffffff', stroke: '#1f2937', sw: 2 });
        body += PT.path(`M ${PT.fmt(x1)} ${PT.fmt(y1)} A ${PT.fmt(p.arcR)} ${PT.fmt(p.arcR)} 0 ${largeArc} 1 ${PT.fmt(x2)} ${PT.fmt(y2)}`, {
          fill: 'none', stroke: p.stroke, sw: 2.2
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0235',
      img_ids: ['IMG_0235'],
      strategy: 'STD',
      defaultParams: { top: '#7dd3fc', front: '#38bdf8', side: '#0ea5e9', stroke: '#7f1d1d' },
      variationParams: { top: '#fde68a', front: '#fbbf24', side: '#f59e0b', stroke: '#1f2937' },
      render(p, PT) {
        const W = 220, H = 220;
        // Isometric-like cube
        const cx = 104, cy = 78;
        const T = [cx, 20], R = [174, 44], L = [38, 52], M = [110, 78];
        const B = [110, 198], BL = [38, 166], BR = [174, 158];
        let body = '';
        body += PT.poly([T, R, M, L], { fill: p.top, stroke: p.stroke, sw: 2.2 });
        body += PT.poly([L, M, B, BL], { fill: p.front, stroke: p.stroke, sw: 2.2 });
        body += PT.poly([M, R, BR, B], { fill: p.side, stroke: p.stroke, sw: 2.2 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0236',
      img_ids: ['IMG_0236'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#a5b4fc', stroke: '#312e81' },
      render(p, PT) {
        const W = 300, H = 160;
        let body = '';
        // Diamond head + inner circle
        body += PT.poly([[56, 36], [96, 76], [56, 116], [16, 76]], { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.circle(56, 76, 11, { fill: '#6b7280', stroke: p.stroke, sw: 1.5 });
        // Top & bottom bars + circles
        body += PT.rect(84, 34, 62, 10, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(158, 39, 7, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.rect(84, 108, 62, 10, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(158, 113, 7, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        // Tail sequence: circle, rect, circle, rect
        body += PT.circle(124, 76, 12, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.rect(146, 69, 44, 14, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.circle(210, 76, 12, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.rect(232, 68, 42, 16, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0237',
      img_ids: ['IMG_0237'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#fda4af', stroke: '#881337' },
      render(p, PT) {
        const W = 220, H = 220;
        let body = '';
        // Hat
        body += PT.poly([[110, 14], [90, 42], [130, 42]], { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        // Head
        body += PT.circle(110, 62, 20, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        // Body
        body += PT.circle(110, 120, 34, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        // Left arm
        body += PT.rect(50, 96, 30, 10, { fill: p.fill, stroke: p.stroke, sw: 1.6, transform: 'rotate(28 65 101)' });
        body += PT.circle(44, 88, 7, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.circle(32, 78, 6, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        // Right arm
        body += PT.rect(140, 96, 30, 10, { fill: p.fill, stroke: p.stroke, sw: 1.6, transform: 'rotate(-28 155 101)' });
        body += PT.circle(176, 88, 7, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        // Legs
        body += PT.rect(92, 160, 12, 34, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.rect(116, 160, 12, 34, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0238',
      img_ids: ['IMG_0238'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937', cars: 2 },
      variationParams: { fill: '#6ee7b7', stroke: '#064e3b', cars: 2 },
      render(p, PT) {
        const W = 310, H = 160;
        let body = '';
        // Smoke circles
        body += PT.circle(84, 30, 7, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(98, 20, 5, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        // Chimney
        body += PT.rect(72, 46, 12, 22, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        // Engine
        body += PT.poly([[20, 104], [46, 68], [46, 104]], { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.rect(48, 68, 48, 36, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        // Cars
        for (let i = 0; i < p.cars; i++) {
          const cx = 114 + i * 70;
          body += PT.rect(cx - 16, 82, 14, 6, { fill: p.fill, stroke: p.stroke, sw: 1.4 });
          body += PT.rect(cx, 68, 52, 36, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        }
        // Coupling & front tri
        body += PT.poly([[244, 74], [244, 98], [268, 86]], { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        // Wheels
        [58, 84, 128, 152, 198, 222].forEach(wx => {
          body += PT.circle(wx, 118, 9, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0239',
      img_ids: ['IMG_0239'],
      strategy: 'A_테마교체',
      defaultParams: { slices: 6, crust: '#b45309', cream: '#fef9c3', accent1: '#f43f5e', accent2: '#10b981' },
      variationParams: { slices: 4, crust: '#92400e', cream: '#fef3c7', accent1: '#fb923c', accent2: '#3b82f6' },
      render(p, PT) {
        const W = 220, H = 220;
        return PT.svgWrap(W, H, PT.fruitTart(110, 110, 92, p.slices, p));
      }
    },
    {
      id: 'TPL_IMG_0240',
      img_ids: ['IMG_0240'],
      strategy: 'B_기하단순화',
      defaultParams: { outerR: 88, innerR: 58, rimFill: '#ffffff', innerFill: '#e0f2fe' },
      variationParams: { outerR: 84, innerR: 50, rimFill: '#fefce8', innerFill: '#fde68a' },
      render(p, PT) {
        const W = 220, H = 220;
        let body = '';
        body += PT.circle(110, 110, p.outerR, { fill: p.rimFill, stroke: '#1f2937', sw: 2 });
        body += PT.circle(110, 110, p.innerR, { fill: p.innerFill, stroke: '#475569', sw: 1.8 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0241',
      img_ids: ['IMG_0241'],
      strategy: 'B_기하단순화',
      defaultParams: { bodyColor: '#4b5563', btnColor: '#d1d5db' },
      variationParams: { bodyColor: '#1e293b', btnColor: '#93c5fd' },
      render(p, PT) {
        const W = 140, H = 220;
        let body = '';
        body += PT.rect(38, 14, 64, 192, { rx: 10, fill: p.bodyColor, stroke: '#111827', sw: 2 });
        body += PT.circle(54, 30, 5, { fill: '#ef4444', stroke: '#111827', sw: 1.2 });
        const dots = ['#ef4444', '#22c55e', '#eab308', '#3b82f6'];
        dots.forEach((c, i) => {
          body += PT.circle(50 + i * 13, 46, 3.5, { fill: c, stroke: '#111827', sw: 0.8 });
        });
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 3; c++) {
            body += PT.rect(48 + c * 16, 60 + r * 16, 12, 11, { rx: 2, fill: p.btnColor, stroke: '#1f2937', sw: 1 });
          }
        }
        body += PT.rect(48, 134, 14, 28, { rx: 2, fill: p.btnColor, stroke: '#1f2937', sw: 1 });
        body += PT.rect(78, 134, 14, 28, { rx: 2, fill: p.btnColor, stroke: '#1f2937', sw: 1 });
        body += PT.circle(70, 182, 10, { fill: p.btnColor, stroke: '#1f2937', sw: 1.2 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0242',
      img_ids: ['IMG_0242'],
      strategy: 'B_기하단순화',
      defaultParams: { value: '10', coinColor: '#fbbf24', innerColor: '#fde68a' },
      variationParams: { value: '50', coinColor: '#cbd5e1', innerColor: '#f1f5f9' },
      render(p, PT) {
        const W = 200, H = 200;
        let body = '';
        body += PT.circle(100, 100, 82, { fill: p.coinColor, stroke: '#78350f', sw: 2.2 });
        body += PT.circle(100, 100, 70, { fill: p.innerColor, stroke: '#92400e', sw: 1.5 });
        body += PT.text(100, 100, p.value, { fontSize: 52, weight: '800', fill: '#78350f' });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0243',
      img_ids: ['IMG_0243'],
      strategy: 'B_기하단순화',
      defaultParams: { discColor: '#dbeafe', ringColor: '#f8fafc' },
      variationParams: { discColor: '#ede9fe', ringColor: '#ffffff' },
      render(p, PT) {
        const W = 200, H = 200;
        let body = '';
        body += PT.circle(100, 100, 84, { fill: p.discColor, stroke: '#1f2937', sw: 2 });
        body += PT.circle(100, 100, 28, { fill: p.ringColor, stroke: '#64748b', sw: 1.4 });
        body += PT.circle(100, 100, 11, { fill: '#ffffff', stroke: '#1f2937', sw: 1.8 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0244',
      img_ids: ['IMG_0244'],
      strategy: 'B_기하단순화',
      defaultParams: { cover: '#ffffff', ringCount: 15, ringColor: '#0f766e' },
      variationParams: { cover: '#fefce8', ringCount: 12, ringColor: '#1d4ed8' },
      render(p, PT) {
        const W = 260, H = 190;
        let body = '';
        body += PT.rect(22, 26, 216, 144, { rx: 3, fill: p.cover, stroke: '#374151', sw: 2 });
        const step = 200 / p.ringCount;
        for (let i = 0; i < p.ringCount; i++) {
          const rx = 30 + i * step;
          body += PT.circle(rx, 26, 4.5, { fill: p.ringColor, stroke: '#1f2937', sw: 1.2 });
        }
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0245',
      img_ids: ['IMG_0245'],
      strategy: 'B_기하단순화',
      defaultParams: { outerR: 84, innerR: 68, colors: ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'] },
      variationParams: { outerR: 80, innerR: 60, colors: ['#06b6d4', '#3b82f6', '#6366f1', '#ec4899', '#f43f5e', '#f59e0b'] },
      render(p, PT) {
        const W = 200, H = 200;
        const cx = 100, cy = 100;
        const n = p.colors.length;
        let body = '';
        for (let i = 0; i < n; i++) {
          const a1 = (i * 360 / n - 90) * Math.PI / 180;
          const a2 = ((i + 1) * 360 / n - 90) * Math.PI / 180;
          const x1o = cx + p.outerR * Math.cos(a1), y1o = cy + p.outerR * Math.sin(a1);
          const x2o = cx + p.outerR * Math.cos(a2), y2o = cy + p.outerR * Math.sin(a2);
          const x2i = cx + p.innerR * Math.cos(a2), y2i = cy + p.innerR * Math.sin(a2);
          const x1i = cx + p.innerR * Math.cos(a1), y1i = cy + p.innerR * Math.sin(a1);
          const d = `M ${PT.fmt(x1o)} ${PT.fmt(y1o)} A ${PT.fmt(p.outerR)} ${PT.fmt(p.outerR)} 0 0 1 ${PT.fmt(x2o)} ${PT.fmt(y2o)} L ${PT.fmt(x2i)} ${PT.fmt(y2i)} A ${PT.fmt(p.innerR)} ${PT.fmt(p.innerR)} 0 0 0 ${PT.fmt(x1i)} ${PT.fmt(y1i)} Z`;
          body += PT.path(d, { fill: p.colors[i], stroke: '#1f2937', sw: 1.4 });
        }
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0246',
      img_ids: ['IMG_0246'],
      strategy: 'B_기하단순화',
      defaultParams: { fill: '#dbeafe', stroke: '#1e3a8a', ticks: 12 },
      variationParams: { fill: '#dcfce7', stroke: '#14532d', ticks: 10 },
      render(p, PT) {
        const W = 240, H = 170;
        let body = '';
        body += PT.poly([[120, 20], [22, 148], [218, 148]], { fill: p.fill, stroke: p.stroke, sw: 2 });
        body += PT.poly([[120, 56], [66, 128], [174, 128]], { fill: '#ffffff', stroke: p.stroke, sw: 1.6 });
        for (let i = 1; i < p.ticks; i++) {
          const x = 22 + (196 * i) / p.ticks;
          body += PT.line(x, 148, x, i % 2 === 0 ? 140 : 143, { stroke: p.stroke, sw: 1.2 });
        }
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0247',
      img_ids: ['IMG_0247'],
      strategy: 'B_기하단순화',
      defaultParams: { label: '위험', sub: 'DANGER', bg: '#fde047', border: '#dc2626' },
      variationParams: { label: '주의', sub: 'CAUTION', bg: '#fef08a', border: '#ea580c' },
      render(p, PT) {
        const W = 220, H = 200;
        let body = '';
        body += PT.poly([[110, 16], [16, 180], [204, 180]], { fill: p.border, stroke: '#1f2937', sw: 2 });
        body += PT.poly([[110, 38], [36, 168], [184, 168]], { fill: p.bg, stroke: '#1f2937', sw: 1.5 });
        body += PT.text(110, 118, p.label, { fontSize: 24, weight: '800', fill: '#111827' });
        body += PT.text(110, 148, p.sub, { fontSize: 15, weight: '700', fill: '#b91c1c' });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0248',
      img_ids: ['IMG_0248'],
      strategy: 'B_기하단순화',
      defaultParams: { hangerColor: '#e5e7eb', kimbapColor: '#f8fafc', triColor: '#cbd5e1' },
      variationParams: { hangerColor: '#fde68a', kimbapColor: '#fef9c3', triColor: '#93c5fd' },
      render(p, PT) {
        const W = 320, H = 120;
        let body = '';
        // 1. Flat Hanger
        body += PT.path('M 54 44 L 54 34 A 7 7 0 1 1 63 29', { stroke: '#475569', sw: 2.2 });
        body += PT.poly([[54, 44], [14, 84], [94, 84]], { fill: p.hangerColor, stroke: '#1f2937', sw: 1.8 });
        // 2. Flat Triangular Rice Ball
        body += PT.poly([[158, 30], [122, 92], [194, 92]], { fill: p.kimbapColor, stroke: '#1f2937', sw: 2 });
        body += PT.rect(144, 72, 28, 20, { fill: '#1f2937', stroke: '#1f2937', sw: 1 });
        // 3. Musical Triangle + beater
        body += PT.poly([[264, 30], [230, 90], [298, 90]], { fill: 'none', stroke: '#475569', sw: 4 });
        body += PT.line(214, 96, 250, 56, { stroke: '#92400e', sw: 4 });
        return PT.svgWrap(W, H, body);
      }
    }
  ];

  root.PT_BATCH_2 = templates;
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b5/batch_03_0249_0264.js": (function(module, exports, require, globalThis) {
/* Batch 5 Templates: IMG_0249 ~ IMG_0264 */
(function (root) {
  'use strict';

  const templates = [
    {
      id: 'TPL_IMG_0249',
      img_ids: ['IMG_0249'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#c4b5fd', stroke: '#4c1d95' },
      render(p, PT) {
        const W = 280, H = 200;
        let body = '';
        body += PT.circle(58, 56, 36, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.circle(136, 54, 18, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.circle(218, 48, 32, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.circle(92, 148, 34, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.eqTri(206, 144, 84, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0250',
      img_ids: ['IMG_0250'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#93c5fd', stroke: '#1e3a8a' },
      render(p, PT) {
        const W = 320, H = 130;
        let body = '';
        // Left cluster: 4 circles + 1 tri
        body += PT.circle(30, 44, 15, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(60, 56, 8, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(94, 42, 15, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(40, 88, 15, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.eqTri(82, 86, 30, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        // Right cluster: 5 quads
        body += PT.rect(170, 34, 24, 34, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.rect(210, 26, 20, 46, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.rect(250, 36, 26, 26, { fill: p.fill, stroke: p.stroke, sw: 1.5, transform: 'rotate(45 263 49)' });
        body += PT.rect(162, 84, 48, 22, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.rect(226, 82, 26, 24, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0251',
      img_ids: ['IMG_0251'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937', petals: 5 },
      variationParams: { fill: '#fbcfe8', stroke: '#831843', petals: 6 },
      render(p, PT) {
        const W = 220, H = 220;
        const cx = 110, cy = 110;
        let body = '';
        body += PT.circle(cx, cy, 42, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        for (let i = 0; i < p.petals; i++) {
          const ang = (i * 360 / p.petals - 90) * Math.PI / 180;
          const px = cx + 68 * Math.cos(ang);
          const py = cy + 68 * Math.sin(ang);
          body += PT.circle(px, py, 20, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        }
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0252',
      img_ids: ['IMG_0252'],
      strategy: 'C_동형오리지널',
      defaultParams: { name: '은민', skin: '#fde68a', cuff: '#38bdf8' },
      variationParams: { name: '민준', skin: '#fed7aa', cuff: '#4ade80' },
      render(p, PT) {
        const W = 240, H = 200;
        let body = '';
        // Target rectangle guide (subtle dashed)
        body += PT.rect(74, 52, 92, 68, { fill: 'none', stroke: '#94a3b8', sw: 1.5 });
        // Left L-hand (forming left & bottom)
        body += PT.rect(18, 92, 34, 24, { rx: 4, fill: p.cuff, stroke: '#1f2937', sw: 1.8 });
        body += PT.poly([[52, 92], [74, 92], [74, 50], [88, 50], [88, 108], [134, 108], [134, 122], [52, 122]], {
          fill: p.skin, stroke: '#1f2937', sw: 1.8
        });
        // Right L-hand (forming top & right)
        body += PT.rect(188, 56, 34, 24, { rx: 4, fill: p.cuff, stroke: '#1f2937', sw: 1.8 });
        body += PT.poly([[188, 56], [106, 56], [106, 42], [166, 42], [166, 118], [152, 118], [152, 74], [188, 74]], {
          fill: p.skin, stroke: '#1f2937', sw: 1.8
        });
        body += PT.text(120, 166, p.name, { fontSize: 18, weight: '700', fill: '#111827' });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0253',
      img_ids: ['IMG_0253'],
      strategy: 'C_동형오리지널',
      defaultParams: { name: '찬우', skin: '#fde68a', cuff: '#fb923c' },
      variationParams: { name: '서연', skin: '#fed7aa', cuff: '#a78bfa' },
      render(p, PT) {
        const W = 240, H = 200;
        let body = '';
        // Subtle triangle guide
        body += PT.poly([[120, 34], [64, 126], [176, 126]], { fill: 'none', stroke: '#94a3b8', sw: 1.5 });
        // Left angled hand
        body += PT.rect(18, 108, 32, 24, { rx: 4, fill: p.cuff, stroke: '#1f2937', sw: 1.8 });
        body += PT.poly([[50, 112], [108, 28], [120, 36], [72, 116], [116, 116], [116, 130], [50, 130]], {
          fill: p.skin, stroke: '#1f2937', sw: 1.8
        });
        // Right angled hand
        body += PT.rect(190, 108, 32, 24, { rx: 4, fill: p.cuff, stroke: '#1f2937', sw: 1.8 });
        body += PT.poly([[190, 112], [132, 28], [120, 36], [168, 116], [124, 116], [124, 130], [190, 130]], {
          fill: p.skin, stroke: '#1f2937', sw: 1.8
        });
        body += PT.text(120, 166, p.name, { fontSize: 18, weight: '700', fill: '#111827' });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0254',
      img_ids: ['IMG_0254'],
      strategy: 'C_동형오리지널',
      defaultParams: { name: '영호', line1: '뾰족한 곳이', line2: '없는 모양이야.', shirt: '#4ade80', cap: '#3b82f6' },
      variationParams: { name: '지후', line1: '둥근 부분이', line2: '있는 모양이야.', shirt: '#60a5fa', cap: '#f59e0b' },
      render(p, PT) {
        const W = 320, H = 180;
        let body = '';
        // Original minimal geometric avatar
        body += PT.path('M 30 144 C 30 116 86 116 86 144 Z', { fill: p.shirt, stroke: '#1f2937', sw: 2 });
        body += PT.circle(58, 82, 26, { fill: '#fde68a', stroke: '#1f2937', sw: 2 });
        body += PT.path('M 32 76 C 32 48 84 48 84 76 Z', { fill: p.cap, stroke: '#1f2937', sw: 2 });
        body += PT.rect(52, 68, 36, 7, { rx: 3, fill: p.cap, stroke: '#1f2937', sw: 1.6 });
        body += PT.circle(48, 86, 2.5, { fill: '#111827', stroke: 'none', sw: 0 });
        body += PT.circle(68, 86, 2.5, { fill: '#111827', stroke: 'none', sw: 0 });
        body += PT.path('M 52 96 Q 58 102 64 96', { fill: 'none', stroke: '#111827', sw: 1.8 });
        body += PT.text(58, 162, p.name, { fontSize: 15, weight: '700', fill: '#111827' });
        // Speech bubble
        body += PT.rect(112, 34, 190, 82, { rx: 16, fill: '#ffffff', stroke: '#1f2937', sw: 2 });
        body += PT.poly([[114, 82], [96, 90], [116, 98]], { fill: '#ffffff', stroke: '#1f2937', sw: 2 });
        body += PT.line(113, 83, 115, 97, { stroke: '#ffffff', sw: 3 });
        body += PT.text(207, 64, p.line1, { fontSize: 16, weight: '700', fill: '#111827' });
        body += PT.text(207, 88, p.line2, { fontSize: 16, weight: '700', fill: '#111827' });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0255',
      img_ids: ['IMG_0255'],
      strategy: 'B_기하단순화',
      defaultParams: { cupColor: '#fbcfe8', pencilColor: '#ef4444' },
      variationParams: { cupColor: '#bfdbfe', pencilColor: '#2563eb' },
      render(p, PT) {
        const W = 220, H = 200;
        let body = '';
        // Pencil tracing along base
        body += PT.rect(36, 40, 12, 118, { fill: p.pencilColor, stroke: '#1f2937', sw: 1.8, transform: 'rotate(-22 42 100)' });
        body += PT.poly([[54, 152], [68, 146], [66, 168]], { fill: '#fde68a', stroke: '#1f2937', sw: 1.5 });
        // Flat Cylinder Cup
        body += PT.poly([[88, 44], [176, 44], [164, 168], [100, 168]], { fill: p.cupColor, stroke: '#1f2937', sw: 2 });
        body += PT.path('M 88 44 A 44 12 0 1 0 176 44 A 44 12 0 1 0 88 44 Z', { fill: '#ffffff', stroke: '#1f2937', sw: 2 });
        body += PT.path('M 100 168 A 32 8 0 0 0 164 168', { fill: 'none', stroke: '#1f2937', sw: 2 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0256',
      img_ids: ['IMG_0256'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#fcd34d', stroke: '#78350f' },
      render(p, PT) {
        const W = 300, H = 190;
        let body = '';
        // Left: Sun/Flower
        const fx = 76, fy = 74;
        body += PT.circle(fx, fy, 28, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        for (let i = 0; i < 6; i++) {
          const a = (i * 60 - 90) * Math.PI / 180;
          const tip = [fx + 52 * Math.cos(a), fy + 52 * Math.sin(a)];
          const b1 = [fx + 32 * Math.cos(a - 0.25), fy + 32 * Math.sin(a - 0.25)];
          const b2 = [fx + 32 * Math.cos(a + 0.25), fy + 32 * Math.sin(a + 0.25)];
          body += PT.poly([tip, b1, b2], { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        }
        body += PT.rect(72, 126, 8, 52, { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        body += PT.poly([[70, 146], [36, 136], [52, 168]], { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        body += PT.poly([[82, 146], [116, 136], [100, 168]], { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        // Right: Butterfly
        body += PT.circle(210, 62, 5, { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        body += PT.circle(226, 62, 5, { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        body += PT.rect(213, 74, 10, 74, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[208, 86], [168, 66], [168, 108]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[228, 86], [268, 66], [268, 108]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[208, 122], [176, 114], [192, 154]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[228, 122], [260, 114], [244, 154]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0257',
      img_ids: ['IMG_0257'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#93c5fd', stroke: '#1e3a8a' },
      render(p, PT) {
        const W = 260, H = 200;
        let body = '';
        // Base bar
        body += PT.rect(36, 124, 188, 28, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        // 4 wheels
        [58, 102, 158, 202].forEach(wx => {
          body += PT.circle(wx, 170, 14, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        });
        // 3 towers
        body += PT.rect(50, 56, 22, 68, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.poly([[61, 20], [42, 56], [80, 56]], { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.rect(119, 64, 22, 60, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.circle(130, 38, 18, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.rect(188, 56, 22, 68, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.poly([[199, 20], [180, 56], [218, 56]], { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0258',
      img_ids: ['IMG_0258'],
      strategy: 'B_기하단순화',
      defaultParams: { bagColor: '#fda4af', shapeFill: '#ffffff' },
      variationParams: { bagColor: '#bae6fd', shapeFill: '#fef9c3' },
      render(p, PT) {
        const W = 200, H = 220;
        let body = '';
        // Handles
        body += PT.path('M 76 58 A 24 28 0 0 1 124 58', { fill: 'none', stroke: '#1f2937', sw: 2.4 });
        // Flat bag body
        body += PT.rect(42, 58, 116, 138, { rx: 4, fill: p.bagColor, stroke: '#1f2937', sw: 2 });
        // 3x3 pattern of circle, tri, square
        const grid = [
          ['cir', 'tri', 'cir'],
          ['tri', 'cir', 'tri'],
          ['cir', 'tri', 'cir']
        ];
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const cx = 68 + c * 32, cy = 92 + r * 36;
            if (grid[r][c] === 'cir') body += PT.circle(cx, cy, 11, { fill: p.shapeFill, stroke: '#1f2937', sw: 1.5 });
            else body += PT.eqTri(cx, cy + 2, 23, { fill: p.shapeFill, stroke: '#1f2937', sw: 1.5 });
          }
        }
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0259',
      img_ids: ['IMG_0259'],
      strategy: 'B_기하단순화',
      defaultParams: { dieColor: '#cffafe', mirrorColor: '#bae6fd', rimColor: '#b45309' },
      variationParams: { dieColor: '#fef3c7', mirrorColor: '#e0e7ff', rimColor: '#0f766e' },
      render(p, PT) {
        const W = 320, H = 120;
        let body = '';
        // 1. Triangle instrument
        body += PT.poly([[54, 28], [22, 86], [86, 86]], { fill: 'none', stroke: '#475569', sw: 4 });
        body += PT.line(12, 92, 42, 54, { stroke: '#92400e', sw: 3.5 });
        // 2. Flat Cube Die
        body += PT.cuboid(128, 44, 48, 48, 18, -14, { front: p.dieColor, top: '#ecfeff', side: '#a5f3fc', stroke: '#1f2937', sw: 1.8 });
        body += PT.circle(142, 58, 3.5, { fill: '#111827', stroke: 'none', sw: 0 });
        body += PT.circle(162, 78, 3.5, { fill: '#111827', stroke: 'none', sw: 0 });
        // 3. Flat Hand Mirror (circle)
        body += PT.circle(260, 62, 34, { fill: p.rimColor, stroke: '#1f2937', sw: 2 });
        body += PT.circle(260, 62, 25, { fill: p.mirrorColor, stroke: '#1f2937', sw: 1.4 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0260',
      img_ids: ['IMG_0260'],
      strategy: 'B_기하단순화',
      defaultParams: { envColor: '#fef9c3', stampColor: '#fde047' },
      variationParams: { envColor: '#e0f2fe', stampColor: '#93c5fd' },
      render(p, PT) {
        const W = 280, H = 180;
        let body = '';
        body += PT.rect(16, 20, 248, 140, { rx: 3, fill: p.envColor, stroke: '#78350f', sw: 2 });
        // Stamp box
        body += PT.rect(218, 32, 32, 38, { fill: p.stampColor, stroke: '#92400e', sw: 1.4 });
        body += PT.text(234, 51, '우표', { fontSize: 10, weight: '700', fill: '#78350f' });
        // Address lines
        body += PT.line(28, 42, 130, 42, { stroke: '#92400e', sw: 1.4 });
        for (let i = 0; i < 6; i++) {
          const bx = 28 + i * 16 + (i >= 3 ? 8 : 0);
          body += PT.rect(bx, 50, 12, 14, { fill: '#ffffff', stroke: '#b45309', sw: 1.2 });
        }
        body += PT.line(146, 114, 246, 114, { stroke: '#92400e', sw: 1.4 });
        for (let i = 0; i < 6; i++) {
          const bx = 146 + i * 16 + (i >= 3 ? 8 : 0);
          body += PT.rect(bx, 124, 12, 14, { fill: '#ffffff', stroke: '#b45309', sw: 1.2 });
        }
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0261',
      img_ids: ['IMG_0261'],
      strategy: 'B_기하단순화',
      defaultParams: { ballColor: '#ea580c', seamColor: '#1f2937' },
      variationParams: { ballColor: '#f59e0b', seamColor: '#111827' },
      render(p, PT) {
        const W = 200, H = 200;
        let body = '';
        body += PT.circle(100, 100, 82, { fill: p.ballColor, stroke: p.seamColor, sw: 2.2 });
        body += PT.line(18, 100, 182, 100, { stroke: p.seamColor, sw: 2 });
        body += PT.line(100, 18, 100, 182, { stroke: p.seamColor, sw: 2 });
        body += PT.path('M 42 42 Q 86 100 42 158', { fill: 'none', stroke: p.seamColor, sw: 2 });
        body += PT.path('M 158 42 Q 114 100 158 158', { fill: 'none', stroke: p.seamColor, sw: 2 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0262',
      img_ids: ['IMG_0262'],
      strategy: 'B_기하단순화',
      defaultParams: { envColor: '#fef9c3', ballColor: '#ea580c', rulerColor: '#dbeafe', caseColor: '#4ade80' },
      variationParams: { envColor: '#e0f2fe', ballColor: '#f59e0b', rulerColor: '#dcfce7', caseColor: '#60a5fa' },
      render(p, PT) {
        const W = 320, H = 90;
        let body = '';
        // 1. Envelope
        body += PT.rect(10, 26, 62, 38, { fill: p.envColor, stroke: '#1f2937', sw: 1.5 });
        body += PT.rect(58, 30, 10, 12, { fill: '#fde047', stroke: '#1f2937', sw: 1 });
        // 2. Basketball
        body += PT.circle(110, 45, 24, { fill: p.ballColor, stroke: '#1f2937', sw: 1.6 });
        body += PT.line(86, 45, 134, 45, { stroke: '#1f2937', sw: 1.2 });
        body += PT.line(110, 21, 110, 69, { stroke: '#1f2937', sw: 1.2 });
        // 3. Set Square
        body += PT.poly([[184, 24], [150, 66], [218, 66]], { fill: p.rulerColor, stroke: '#1f2937', sw: 1.6 });
        body += PT.poly([[184, 38], [166, 60], [202, 60]], { fill: '#ffffff', stroke: '#475569', sw: 1.2 });
        // 4. Flat Pencil Case
        body += PT.cuboid(240, 42, 48, 22, 16, -12, { front: p.caseColor, top: '#86efac', side: '#22c55e', stroke: '#1f2937', sw: 1.5 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0263',
      img_ids: ['IMG_0263'],
      strategy: 'B_기하단순화',
      defaultParams: { top: '#86efac', front: '#4ade80', side: '#22c55e' },
      variationParams: { top: '#93c5fd', front: '#60a5fa', side: '#3b82f6' },
      render(p, PT) {
        const W = 260, H = 180;
        let body = PT.cuboid(30, 80, 140, 56, 62, -46, {
          top: p.top, front: p.front, side: p.side, stroke: '#1f2937', sw: 2
        });
        // Clasp detail
        body += PT.rect(86, 98, 24, 14, { rx: 2, fill: '#d1d5db', stroke: '#1f2937', sw: 1.6 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0264',
      img_ids: ['IMG_0264'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#a7f3d0', stroke: '#065f46' },
      render(p, PT) {
        const W = 320, H = 130;
        let body = '';
        // Row 1: circle, square, triangle, small circle
        body += PT.circle(44, 42, 26, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.rect(92, 26, 26, 26, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.eqTri(158, 40, 38, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(206, 36, 9, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        // Row 2: wide rect, right tri, diamond, large right tri
        body += PT.rect(24, 82, 54, 22, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[102, 74], [102, 108], [140, 108]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[176, 72], [198, 92], [176, 112], [154, 92]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[222, 66], [282, 22], [282, 110]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        return PT.svgWrap(W, H, body);
      }
    }
  ];

  root.PT_BATCH_3 = templates;
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b5/batch_04_0265_0279.js": (function(module, exports, require, globalThis) {
/* Batch 5 Templates: IMG_0265 ~ IMG_0279 */
(function (root) {
  'use strict';

  const templates = [
    {
      id: 'TPL_IMG_0265',
      img_ids: ['IMG_0265'],
      strategy: 'C_동형오리지널',
      defaultParams: { skin: '#fde68a', cuff: '#60a5fa', circleGuide: true },
      variationParams: { skin: '#fed7aa', cuff: '#34d399', circleGuide: true },
      render(p, PT) {
        const W = 200, H = 220;
        let body = '';
        // Wrist cuff
        body += PT.rect(76, 172, 48, 30, { rx: 4, fill: p.cuff, stroke: '#1f2937', sw: 2 });
        // Extended 3 fingers (clean geometric capsules)
        body += PT.rect(58, 42, 14, 72, { rx: 7, fill: p.skin, stroke: '#1f2937', sw: 1.8, transform: 'rotate(-16 65 78)' });
        body += PT.rect(82, 22, 15, 86, { rx: 7, fill: p.skin, stroke: '#1f2937', sw: 1.8, transform: 'rotate(-4 89 65)' });
        body += PT.rect(108, 30, 14, 78, { rx: 7, fill: p.skin, stroke: '#1f2937', sw: 1.8, transform: 'rotate(8 115 69)' });
        // Palm
        body += PT.rect(72, 98, 56, 76, { rx: 18, fill: p.skin, stroke: '#1f2937', sw: 2 });
        // O-shape ring (thumb + index finger)
        body += PT.circle(136, 108, 34, { fill: 'none', stroke: '#1f2937', sw: 14 });
        body += PT.circle(136, 108, 34, { fill: 'none', stroke: p.skin, sw: 10 });
        if (p.circleGuide) {
          body += PT.circle(136, 108, 22, { fill: 'none', stroke: '#94a3b8', sw: 1.4 });
        }
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0266',
      img_ids: ['IMG_0266'],
      strategy: 'B_기하단순화',
      defaultParams: { eraserColor: '#fef9c3', sleeveColor: '#fca5a5', sleeveTop: '#fecaca', sleeveSide: '#f87171' },
      variationParams: { eraserColor: '#ffffff', sleeveColor: '#93c5fd', sleeveTop: '#bfdbfe', sleeveSide: '#60a5fa' },
      render(p, PT) {
        const W = 240, H = 190;
        let body = '';
        // Paper sleeve (back-right, collinear along (60, -50))
        body += PT.cuboid(84, 72, 86, 46, 56, -46, {
          front: p.sleeveColor, top: p.sleeveTop, side: p.sleeveSide, stroke: '#1f2937', sw: 2
        });
        // Eraser tip (front-left, collinear along (60, -50))
        body += PT.cuboid(24, 122, 86, 46, 60, -50, {
          front: p.eraserColor, top: '#ffffff', side: '#fef08a', stroke: '#1f2937', sw: 2
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0267',
      img_ids: ['IMG_0267'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#93c5fd', stroke: '#1e3a8a' },
      render(p, PT) {
        const W = 310, H = 170;
        let body = '';
        // Top cab + window
        body += PT.rect(24, 24, 52, 48, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        body += PT.rect(34, 34, 18, 18, { fill: '#cbd5e1', stroke: p.stroke, sw: 1.4 });
        // 4 body squares
        [24, 84, 144, 204].forEach(bx => {
          body += PT.rect(bx, 78, 52, 52, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        });
        // 4 wheels
        [50, 110, 170, 230].forEach(wx => {
          body += PT.circle(wx, 146, 12, { fill: p.fill, stroke: p.stroke, sw: 1.8 });
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0268',
      img_ids: ['IMG_0268'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#fca5a5', stroke: '#7f1d1d' },
      render(p, PT) {
        const W = 320, H = 150;
        let body = '';
        // Left: Fish
        body += PT.poly([[14, 52], [14, 98], [36, 75]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[68, 42], [102, 75], [68, 108], [34, 75]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(68, 75, 11, { fill: '#6b7280', stroke: p.stroke, sw: 1.4 });
        body += PT.poly([[110, 75], [134, 52], [134, 98]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.circle(144, 75, 8, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        // Right: Crab
        body += PT.rect(206, 56, 46, 46, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[206, 48], [190, 24], [218, 36]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[252, 48], [268, 24], [240, 36]], { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.poly([[222, 54], [214, 34], [228, 44]], { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        body += PT.poly([[236, 54], [244, 34], [230, 44]], { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        [62, 78, 94].forEach(ly => {
          body += PT.rect(176, ly, 26, 8, { fill: p.fill, stroke: p.stroke, sw: 1.3 });
          body += PT.rect(256, ly, 26, 8, { fill: p.fill, stroke: p.stroke, sw: 1.3 });
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0269',
      img_ids: ['IMG_0269'],
      strategy: 'B_기하단순화',
      defaultParams: { bezel: '#374151', screen: '#d1d5db' },
      variationParams: { bezel: '#1e293b', screen: '#bae6fd' },
      render(p, PT) {
        const W = 260, H = 190;
        let body = '';
        body += PT.rect(18, 22, 224, 128, { rx: 6, fill: p.bezel, stroke: '#111827', sw: 2 });
        body += PT.rect(26, 30, 208, 108, { fill: p.screen, stroke: '#1f2937', sw: 1.2 });
        body += PT.rect(114, 150, 32, 16, { fill: '#4b5563', stroke: '#111827', sw: 1.8 });
        body += PT.rect(78, 166, 104, 10, { rx: 3, fill: '#374151', stroke: '#111827', sw: 1.8 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0270',
      img_ids: ['IMG_0270'],
      strategy: 'B_기하단순화',
      defaultParams: { btnColor: '#38bdf8', rimColor: '#84cc16', hour: 10, minute: 10, coinVal: '100' },
      variationParams: { btnColor: '#f472b6', rimColor: '#fb923c', hour: 3, minute: 20, coinVal: '500' },
      render(p, PT) {
        const W = 320, H = 120;
        let body = '';
        // 1. 4-hole Button
        body += PT.circle(54, 60, 34, { fill: p.btnColor, stroke: '#1f2937', sw: 2 });
        body += PT.circle(54, 60, 24, { fill: p.btnColor, stroke: '#0284c7', sw: 1.2 });
        [[46, 52], [62, 52], [46, 68], [62, 68]].forEach(pt => {
          body += PT.circle(pt[0], pt[1], 3.5, { fill: '#ffffff', stroke: '#1f2937', sw: 1 });
        });
        // 2. Clock
        body += PT.analogClock(160, 60, 35, p.hour, p.minute, { rimColor: p.rimColor, showNumbers: false });
        // 3. Coin
        body += PT.circle(266, 60, 34, { fill: '#e5e7eb', stroke: '#1f2937', sw: 2 });
        body += PT.circle(266, 60, 26, { fill: '#f9fafb', stroke: '#6b7280', sw: 1.2 });
        body += PT.text(266, 60, p.coinVal, { fontSize: 18, weight: '800', fill: '#111827' });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0271',
      img_ids: ['IMG_0271'],
      strategy: 'B_기하단순화',
      defaultParams: { speed1: '60', speed2: '30', pLabel: '주차' },
      variationParams: { speed1: '80', speed2: '50', pLabel: '주차장' },
      render(p, PT) {
        const W = 300, H = 190;
        let body = '';
        // 1. Speed 60 (circle)
        body += PT.circle(52, 48, 34, { fill: '#ffffff', stroke: '#dc2626', sw: 6 });
        body += PT.text(52, 48, p.speed1, { fontSize: 22, weight: '800', fill: '#111827' });
        // 2. Yield (inverted triangle)
        body += PT.poly([[114, 16], [186, 16], [150, 80]], { fill: '#ffffff', stroke: '#dc2626', sw: 5 });
        body += PT.text(150, 34, '양보', { fontSize: 12, weight: '700', fill: '#111827' });
        // 3. No entry / prohibition (circle + diagonal bar)
        body += PT.circle(246, 48, 34, { fill: '#ffffff', stroke: '#dc2626', sw: 6 });
        body += PT.circle(234, 54, 8, { fill: 'none', stroke: '#111827', sw: 2 });
        body += PT.circle(258, 54, 8, { fill: 'none', stroke: '#111827', sw: 2 });
        body += PT.line(234, 54, 246, 42, { stroke: '#111827', sw: 2 });
        body += PT.line(246, 42, 258, 54, { stroke: '#111827', sw: 2 });
        body += PT.line(224, 26, 268, 70, { stroke: '#dc2626', sw: 4 });
        // 4. Speed 30 (circle)
        body += PT.circle(52, 138, 34, { fill: '#ffffff', stroke: '#dc2626', sw: 6 });
        body += PT.text(52, 138, p.speed2, { fontSize: 22, weight: '800', fill: '#111827' });
        // 5. Crosswalk (triangle)
        body += PT.poly([[150, 102], [112, 170], [188, 170]], { fill: '#fde047', stroke: '#dc2626', sw: 5 });
        body += PT.circle(150, 128, 4.5, { fill: '#111827', stroke: 'none', sw: 0 });
        body += PT.line(150, 133, 150, 148, { stroke: '#111827', sw: 3.5 });
        body += PT.line(150, 148, 142, 160, { stroke: '#111827', sw: 3 });
        body += PT.line(150, 148, 158, 160, { stroke: '#111827', sw: 3 });
        // 6. Parking P (blue square)
        body += PT.rect(212, 104, 68, 68, { rx: 6, fill: '#2563eb', stroke: '#1e3a8a', sw: 2 });
        body += PT.text(246, 122, p.pLabel, { fontSize: 13, weight: '700', fill: '#ffffff' });
        body += PT.text(246, 150, 'P', { fontSize: 28, weight: '800', fill: '#ffffff' });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0272',
      img_ids: ['IMG_0272'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937', base: 170, height: 155 },
      variationParams: { fill: '#93c5fd', stroke: '#1e3a8a', base: 150, height: 165 },
      render(p, PT) {
        const W = 220, H = 200;
        const x0 = (W - p.base) / 2, y1 = (H + p.height) / 2;
        const body = PT.poly([[W / 2, y1 - p.height], [x0, y1], [x0 + p.base, y1]], {
          fill: p.fill, stroke: p.stroke, sw: 2
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0273',
      img_ids: ['IMG_0273'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937', w: 170, h: 155 },
      variationParams: { fill: '#fde68a', stroke: '#78350f', w: 150, h: 165 },
      render(p, PT) {
        const W = 220, H = 200;
        const x0 = (W - p.w) / 2, y1 = (H + p.h) / 2;
        const body = PT.poly([[x0, y1 - p.h], [x0, y1], [x0 + p.w, y1]], {
          fill: p.fill, stroke: p.stroke, sw: 2
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0274',
      img_ids: ['IMG_0274'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937', size: 112, angle: 45 },
      variationParams: { fill: '#c4b5fd', stroke: '#4c1d95', size: 100, angle: 45 },
      render(p, PT) {
        const W = 200, H = 200;
        const s = p.size;
        const body = PT.rect((W - s) / 2, (H - s) / 2, s, s, {
          fill: p.fill, stroke: p.stroke, sw: 2, transform: `rotate(${p.angle} ${W / 2} ${H / 2})`
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0275',
      img_ids: ['IMG_0275'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937', w: 165, h: 165 },
      variationParams: { fill: '#6ee7b7', stroke: '#064e3b', w: 150, h: 150 },
      render(p, PT) {
        const W = 220, H = 200;
        const x0 = (W - p.w) / 2, y0 = (H - p.h) / 2;
        const body = PT.poly([[x0, y0], [x0 + p.w, y0 + p.h * 0.25], [x0, y0 + p.h]], {
          fill: p.fill, stroke: p.stroke, sw: 2
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0276',
      img_ids: ['IMG_0276'],
      strategy: 'B_기하단순화',
      defaultParams: { stickColor: '#d97706', tipColor: '#dc2626' },
      variationParams: { stickColor: '#0284c7', tipColor: '#f59e0b' },
      render(p, PT) {
        const W = 240, H = 200;
        const T1 = [52, 26], Tm = [120, 26], T2 = [188, 26];
        const M1 = [82, 92], M2 = [158, 92];
        const B1 = [42, 174], B2 = [198, 174];
        const segs = [
          [T1, T2], [T1, M1], [M1, Tm], [Tm, M2], [T2, M2],
          [M1, M2], [M1, B1], [M2, B2], [B1, B2]
        ];
        let body = '';
        segs.forEach(([a, b]) => {
          body += PT.line(a[0], a[1], b[0], b[1], { stroke: p.stickColor, sw: 6 });
          body += PT.circle(b[0], b[1], 5.5, { fill: p.tipColor, stroke: '#1f2937', sw: 1.2 });
        });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0277',
      img_ids: ['IMG_0277'],
      strategy: 'C_동형오리지널',
      defaultParams: { handleColor: '#8b5cf6', faceColor: '#f8fafc', motifColor: '#7c3aed', label: '참 잘했어요' },
      variationParams: { handleColor: '#0ea5e9', faceColor: '#fffbeb', motifColor: '#0284c7', label: '최고예요' },
      render(p, PT) {
        const W = 220, H = 200;
        let body = '';
        // Angled handle (top-right to center)
        body += PT.path('M 76 112 L 154 32 A 22 22 0 1 1 184 62 L 104 140 Z', {
          fill: p.handleColor, stroke: '#1f2937', sw: 2
        });
        // Round stamp base
        body += PT.circle(78, 128, 54, { fill: '#cbd5e1', stroke: '#1f2937', sw: 2 });
        body += PT.circle(78, 128, 46, { fill: p.faceColor, stroke: p.motifColor, sw: 2.2 });
        // Original geometric star/flower emblem inside stamp
        for (let i = 0; i < 6; i++) {
          const ang = (i * 60 - 90) * Math.PI / 180;
          body += PT.circle(78 + 16 * Math.cos(ang), 120 + 16 * Math.sin(ang), 6.5, {
            fill: p.motifColor, stroke: '#1f2937', sw: 1
          });
        }
        body += PT.circle(78, 120, 7, { fill: '#fde047', stroke: '#1f2937', sw: 1.2 });
        body += PT.text(78, 152, p.label, { fontSize: 10, weight: '800', fill: p.motifColor });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0278',
      img_ids: ['IMG_0278'],
      strategy: 'STD',
      defaultParams: { fill: '#9ca3af', stroke: '#1f2937' },
      variationParams: { fill: '#fed7aa', stroke: '#7c2d12' },
      render(p, PT) {
        const W = 310, H = 180;
        let body = '';
        // Base bar
        body += PT.rect(18, 134, 240, 26, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.circle(32, 122, 10, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.circle(244, 122, 10, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        // Left house
        body += PT.rect(54, 88, 50, 46, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.poly([[79, 44], [42, 88], [116, 88]], { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        // Right house + chimney + smoke
        body += PT.rect(198, 46, 12, 26, { fill: p.fill, stroke: p.stroke, sw: 1.5 });
        body += PT.rect(158, 88, 50, 46, { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.poly([[183, 44], [146, 88], [220, 88]], { fill: p.fill, stroke: p.stroke, sw: 1.6 });
        body += PT.circle(220, 38, 6, { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        body += PT.circle(236, 30, 6, { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        body += PT.circle(254, 26, 6, { fill: p.fill, stroke: p.stroke, sw: 1.4 });
        return PT.svgWrap(W, H, body);
      }
    },
    {
      id: 'TPL_IMG_0279',
      img_ids: ['IMG_0279'],
      strategy: 'B_기하단순화',
      defaultParams: { hatColor: '#d97706', brimColor: '#b45309', patchColor: '#78350f' },
      variationParams: { hatColor: '#60a5fa', brimColor: '#2563eb', patchColor: '#1e3a8a' },
      render(p, PT) {
        const W = 260, H = 180;
        let body = '';
        // Flat hat brim & crown
        body += PT.path('M 22 134 Q 130 164 238 134 Q 242 114 202 104 L 58 104 Q 18 114 22 134 Z', {
          fill: p.brimColor, stroke: '#1f2937', sw: 2
        });
        body += PT.path('M 60 112 L 74 36 Q 130 22 186 36 L 200 112 Z', {
          fill: p.hatColor, stroke: '#1f2937', sw: 2
        });
        // Geometric shape patches (circles, squares, triangles)
        body += PT.circle(92, 74, 11, { fill: p.patchColor, stroke: '#1f2937', sw: 1.2 });
        body += PT.rect(128, 48, 22, 22, { fill: p.patchColor, stroke: '#1f2937', sw: 1.2 });
        body += PT.rect(80, 102, 22, 20, { fill: p.patchColor, stroke: '#1f2937', sw: 1.2 });
        body += PT.eqTri(138, 112, 28, { fill: p.patchColor, stroke: '#1f2937', sw: 1.2 });
        body += PT.circle(176, 116, 11, { fill: p.patchColor, stroke: '#1f2937', sw: 1.2 });
        return PT.svgWrap(W, H, body);
      }
    }
  ];

  root.PT_BATCH_4 = templates;
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b5/index.js": (function(module, exports, require, globalThis) {
/* Unified Index for Batch 5 (1-2 3단원, 63 Templates) */
(function (root, hostModule) {
  'use strict';
  if (typeof require === 'function') {
    require('./pt_core.js');
    require('./batch_01_0217_0232.js');
    require('./batch_02_0233_0248.js');
    require('./batch_03_0249_0264.js');
    require('./batch_04_0265_0279.js');
  }
  const PT = root.PT;
  const templates = [].concat(
    root.PT_BATCH_1 || [],
    root.PT_BATCH_2 || [],
    root.PT_BATCH_3 || [],
    root.PT_BATCH_4 || []
  );
  const byImgId = Object.create(null);
  templates.forEach(tpl => {
    (tpl.img_ids || []).forEach(id => {
      byImgId[id] = tpl;
    });
    const fnName = 'draw' + tpl.id.replace(/^TPL_/, '');
    PT.tools[fnName] = function (params) {
      return tpl.render(params || tpl.defaultParams, PT);
    };
    PT[fnName] = PT.tools[fnName];
  });

  const exported = { PT, templates, byImgId };
  root.PT_B5 = exported;
  if (hostModule) hostModule.exports = exported;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

}),
    "b6/pt_core.js": (function(module, exports, require, globalThis) {
/* pt_core.js — 초1 수학 2단계 Batch 6 공용 Picture_Tool (PT) 코어 번들 (IIFE) */
(function (root, hostModule) {
  const PT = Object.create(null);

  PT.FONT = "'Noto Sans KR', 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif";
  PT.NUM_FONT = "'Times New Roman', 'Noto Serif KR', Georgia, serif";

  PT.PAL = {
    green: '#70C143',
    greenDark: '#4D9426',
    greenLight: '#D9F2C7',
    orange: '#F58220',
    orangeDark: '#C9610B',
    orangeLight: '#FDE1C3',
    blue: '#4A90E2',
    blueDark: '#2B6CB0',
    blueLight: '#D6E9FC',
    pink: '#F472B6',
    pinkLight: '#FCE7F3',
    red: '#E53E3E',
    redLight: '#FED7D7',
    yellow: '#F6C324',
    yellowLight: '#FEF3C7',
    purple: '#8B5CF6',
    purpleLight: '#EDE9FE',
    teal: '#14B8A6',
    tealLight: '#CCFBF1',
    gray: '#9CA3AF',
    grayLight: '#E5E7EB',
    ink: '#1F2937'
  };

  function fmt(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) return '0';
    return String(Number(n.toFixed(2)));
  }
  PT.fmt = fmt;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  PT.esc = esc;

  PT.svgWrap = function (w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(w)} ${fmt(h)}" width="${fmt(w)}" height="${fmt(h)}" style="max-width:100%;height:auto;display:block;margin:0 auto;font-family:${PT.FONT};">${body}</svg>`;
  };

  /* WeasyPrint 호환 2단 레이어 텍스트 (paint-order 미사용) */
  PT.haloText = function (x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 14;
    const fill = o.fill || PT.PAL.ink;
    const anchor = o.anchor || 'middle';
    const weight = o.weight || '700';
    const ff = o.fontFamily || PT.FONT;
    const sw = o.haloWidth || 3.5;
    const halo = o.haloColor || '#FFFFFF';
    const common = `x="${fmt(x)}" y="${fmt(y)}" font-family="${ff}" font-size="${fmt(fs)}" font-weight="${weight}" text-anchor="${anchor}" dominant-baseline="central"`;
    return `<text ${common} fill="none" stroke="${halo}" stroke-width="${fmt(sw)}" stroke-linejoin="round">${esc(txt)}</text>` +
           `<text ${common} fill="${fill}">${esc(txt)}</text>`;
  };

  PT.text = function (x, y, txt, opts) {
    const o = opts || {};
    const fs = o.fontSize || 14;
    const fill = o.fill || PT.PAL.ink;
    const anchor = o.anchor || 'middle';
    const weight = o.weight || '600';
    const ff = o.fontFamily || PT.FONT;
    return `<text x="${fmt(x)}" y="${fmt(y)}" font-family="${ff}" font-size="${fmt(fs)}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central">${esc(txt)}</text>`;
  };

  /* 1. 아날로그 시계 (초록/주황 등 테두리 + 짧은바늘 초록 / 긴바늘 빨강 / 독립 각도 지원) */
  PT.drawClock = function (cx, cy, r, opts) {
    const o = opts || {};
    const border = o.borderColor || PT.PAL.green;
    const borderDark = o.borderDark || (border === PT.PAL.orange ? PT.PAL.orangeDark : PT.PAL.greenDark);
    const showHands = o.showHands !== false;
    const hourColor = o.hourColor || '#2E8B57';
    const minColor = o.minColor || '#E53E3E';
    let s = '';
    // 바깥 링 + 입체 하이라이트
    s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${border}" stroke="${borderDark}" stroke-width="1.8"/>`;
    s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.85)}" fill="#FFFFFF" stroke="${borderDark}" stroke-width="1.4"/>`;
    // 눈금 60개
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 - 90) * Math.PI / 180;
      const isHour = i % 5 === 0;
      const r1 = r * (isHour ? 0.74 : 0.79);
      const r2 = r * 0.83;
      s += `<line x1="${fmt(cx + Math.cos(a) * r1)}" y1="${fmt(cy + Math.sin(a) * r1)}" x2="${fmt(cx + Math.cos(a) * r2)}" y2="${fmt(cy + Math.sin(a) * r2)}" stroke="#374151" stroke-width="${isHour ? 1.5 : 0.7}"/>`;
    }
    // 숫자 1~12
    const numR = r * 0.62;
    const numFs = Math.max(8, r * 0.19);
    for (let n = 1; n <= 12; n++) {
      const a = (n * 30 - 90) * Math.PI / 180;
      s += PT.text(cx + Math.cos(a) * numR, cy + Math.sin(a) * numR, String(n), {
        fontSize: numFs,
        weight: '700',
        fill: '#111827'
      });
    }
    // 바늘
    if (showHands) {
      const hourVal = typeof o.hour === 'number' ? o.hour : 12;
      const minVal = typeof o.min === 'number' ? o.min : 0;
      const hDeg = typeof o.hourDeg === 'number' ? o.hourDeg : ((hourVal % 12) + minVal / 60) * 30 - 90;
      const mDeg = typeof o.minDeg === 'number' ? o.minDeg : minVal * 6 - 90;
      const hRad = hDeg * Math.PI / 180;
      const mRad = mDeg * Math.PI / 180;
      const hLen = r * 0.36;
      const mLen = r * 0.48;
      // 긴바늘 (분침 - 빨강)
      s += `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(cx + Math.cos(mRad) * mLen)}" y2="${fmt(cy + Math.sin(mRad) * mLen)}" stroke="${minColor}" stroke-width="${fmt(Math.max(1.8, r * 0.045))}" stroke-linecap="round"/>`;
      // 짧은바늘 (시침 - 초록)
      s += `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(cx + Math.cos(hRad) * hLen)}" y2="${fmt(cy + Math.sin(hRad) * hLen)}" stroke="${hourColor}" stroke-width="${fmt(Math.max(2.4, r * 0.065))}" stroke-linecap="round"/>`;
    }
    s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(Math.max(2.2, r * 0.055))}" fill="#111827"/>`;
    return s;
  };

  /* 2. 디지털 시계 */
  PT.drawDigitalClock = function (cx, cy, w, h, timeStr, opts) {
    const o = opts || {};
    const bodyColor = o.bodyColor || '#EF5350';
    const x = cx - w / 2;
    const y = cy - h / 2;
    let s = '';
    s += `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="${fmt(h * 0.35)}" fill="${bodyColor}" stroke="#B71C1C" stroke-width="1.6"/>`;
    s += `<rect x="${fmt(x + w * 0.14)}" y="${fmt(y + h * 0.18)}" width="${fmt(w * 0.72)}" height="${fmt(h * 0.64)}" rx="5" fill="#F3F4F6" stroke="#4B5563" stroke-width="1.2"/>`;
    s += PT.text(cx, cy + 1, timeStr, {
      fontSize: h * 0.42,
      weight: '700',
      fill: '#1F2937',
      fontFamily: "'Courier New', monospace"
    });
    return s;
  };

  /* 3. 바둑돌 */
  PT.drawStone = function (cx, cy, r, type) {
    if (type === 'B' || type === 'black') {
      return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="#1F2937" stroke="#111827" stroke-width="1.2"/>` +
             `<ellipse cx="${fmt(cx - r * 0.28)}" cy="${fmt(cy - r * 0.28)}" rx="${fmt(r * 0.22)}" ry="${fmt(r * 0.14)}" fill="#6B7280" opacity="0.65"/>`;
    }
    if (type === 'G' || type === 'gray') {
      return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="#D1D5DB" stroke="#4B5563" stroke-width="1.2"/>` +
             `<ellipse cx="${fmt(cx - r * 0.28)}" cy="${fmt(cy - r * 0.28)}" rx="${fmt(r * 0.22)}" ry="${fmt(r * 0.14)}" fill="#FFFFFF" opacity="0.7"/>`;
    }
    // white
    return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="#F9FAFB" stroke="#6B7280" stroke-width="1.2"/>` +
           `<ellipse cx="${fmt(cx - r * 0.28)}" cy="${fmt(cy - r * 0.28)}" rx="${fmt(r * 0.25)}" ry="${fmt(r * 0.16)}" fill="#FFFFFF"/>`;
  };

  /* 4. 10칸 판 (2행 5열) */
  PT.drawTenFrame = function (x, y, cellSize, items, opts) {
    const o = opts || {};
    const cols = o.cols || 5;
    const rows = o.rows || 2;
    const w = cols * cellSize;
    const h = rows * cellSize;
    let s = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" fill="#FFFFFF" stroke="#4B5563" stroke-width="1.4"/>`;
    for (let c = 1; c < cols; c++) {
      s += `<line x1="${fmt(x + c * cellSize)}" y1="${fmt(y)}" x2="${fmt(x + c * cellSize)}" y2="${fmt(y + h)}" stroke="#6B7280" stroke-width="1"/>`;
    }
    for (let r = 1; r < rows; r++) {
      s += `<line x1="${fmt(x)}" y1="${fmt(y + r * cellSize)}" x2="${fmt(x + w)}" y2="${fmt(y + r * cellSize)}" stroke="#6B7280" stroke-width="1"/>`;
    }
    (items || []).forEach((it, idx) => {
      if (!it || idx >= cols * rows) return;
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const cx = x + (c + 0.5) * cellSize;
      const cy = y + (r + 0.5) * cellSize;
      const rad = cellSize * 0.36;
      if (it === 'W' || it === 'B' || it === 'G') {
        s += PT.drawStone(cx, cy, rad, it);
      } else if (it === 'block') {
        const bw = cellSize * 0.68;
        s += `<rect x="${fmt(cx - bw / 2)}" y="${fmt(cy - bw / 2)}" width="${fmt(bw)}" height="${fmt(bw)}" rx="2.5" fill="#2563EB" stroke="#1E3A8A" stroke-width="1.1"/>`;
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(bw * 0.18)}" fill="#93C5FD" stroke="#1E3A8A" stroke-width="0.8"/>`;
      } else if (it === 'heart') {
        const sc = cellSize * 0.032;
        s += `<path d="M ${fmt(cx)} ${fmt(cy + 7 * sc)} C ${fmt(cx - 10 * sc)} ${fmt(cy - 1 * sc)}, ${fmt(cx - 10 * sc)} ${fmt(cy - 9 * sc)}, ${fmt(cx)} ${fmt(cy - 3 * sc)} C ${fmt(cx + 10 * sc)} ${fmt(cy - 9 * sc)}, ${fmt(cx + 10 * sc)} ${fmt(cy - 1 * sc)}, ${fmt(cx)} ${fmt(cy + 7 * sc)} Z" fill="#FBCFE8" stroke="#DB2777" stroke-width="1.2"/>`;
      } else if (it === 'tri') {
        const rr = cellSize * 0.34;
        s += `<polygon points="${fmt(cx)},${fmt(cy - rr)} ${fmt(cx - rr * 0.92)},${fmt(cy + rr * 0.75)} ${fmt(cx + rr * 0.92)},${fmt(cy + rr * 0.75)}" fill="#F9A8D4" stroke="#9D174D" stroke-width="1.2"/>`;
      } else if (it === 'circleMint') {
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rad)}" fill="#6EE7B7" stroke="#047857" stroke-width="1.2"/>`;
      } else if (it === 'starGold') {
        s += PT.drawStar(cx, cy, rad * 1.05, rad * 0.45, '#FBBF24', '#B45309');
      }
    });
    return s;
  };

  /* 빼기 빨간 테두리 + 화살표 */
  PT.drawTakeAwayBox = function (x, y, w, h, arrowDir) {
    let s = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="3" fill="none" stroke="#EF4444" stroke-width="1.6"/>`;
    if (arrowDir === 'down') {
      const ax = x + w - 4;
      const ay = y + h;
      s += `<path d="M ${fmt(ax)} ${fmt(ay)} Q ${fmt(ax + 6)} ${fmt(ay + 8)} ${fmt(ax + 12)} ${fmt(ay + 12)}" fill="none" stroke="#EF4444" stroke-width="1.6"/>`;
      s += `<polygon points="${fmt(ax + 14)},${fmt(ay + 13)} ${fmt(ax + 7)},${fmt(ay + 14)} ${fmt(ax + 10)},${fmt(ay + 8)}" fill="#EF4444"/>`;
    } else if (arrowDir === 'up') {
      const ax = x + w * 0.5;
      const ay = y;
      s += `<path d="M ${fmt(ax)} ${fmt(ay)} Q ${fmt(ax + 4)} ${fmt(ay - 10)} ${fmt(ax + 12)} ${fmt(ay - 13)}" fill="none" stroke="#EF4444" stroke-width="1.6"/>`;
      s += `<polygon points="${fmt(ax + 14)},${fmt(ay - 14)} ${fmt(ax + 7)},${fmt(ay - 15)} ${fmt(ax + 10)},${fmt(ay - 9)}" fill="#EF4444"/>`;
    }
    return s;
  };

  /* 5. 주사위 */
  PT.drawDice = function (x, y, size, val) {
    const r = size * 0.14;
    let s = `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(size)}" height="${fmt(size)}" rx="${fmt(r)}" fill="#FFFFFF" stroke="#374151" stroke-width="1.5"/>`;
    const cx = x + size / 2;
    const cy = y + size / 2;
    const d = size * 0.25;
    const pr = size * 0.085;
    const map = {
      1: [[0, 0]],
      2: [[-1, -1], [1, 1]],
      3: [[-1, -1], [0, 0], [1, 1]],
      4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
      5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
      6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]
    };
    (map[val] || []).forEach(([dx, dy]) => {
      s += `<circle cx="${fmt(cx + dx * d)}" cy="${fmt(cy + dy * d)}" r="${fmt(pr)}" fill="#111827"/>`;
    });
    return s;
  };

  /* 6. 별 그리기 */
  PT.drawStar = function (cx, cy, outerR, innerR, fill, stroke) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * 36 - 90) * Math.PI / 180;
      const r = i % 2 === 0 ? outerR : innerR;
      pts.push(`${fmt(cx + Math.cos(a) * r)},${fmt(cy + Math.sin(a) * r)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${fill || '#FACC15'}" stroke="${stroke || '#CA8A04'}" stroke-width="1.4" stroke-linejoin="round"/>`;
  };

  /* 7. 오리지널 대화 캐릭터 + 말풍선 (C_동형오리지널) */
  PT.drawKidSpeech = function (cx, cy, opts) {
    const o = opts || {};
    const side = o.side || 'left'; // 'left' or 'right'
    const name = o.name || '민수';
    const text = o.text || '';
    const shirt = o.shirt || '#3B82F6';
    const hair = o.hair || '#374151';
    const style = o.style || 'boy'; // 'boy' or 'girl'
    let s = '';
    // 캐릭터 몸 + 머리
    const dir = side === 'left' ? 1 : -1;
    // 몸통
    s += `<path d="M ${fmt(cx - 18)} ${fmt(cy + 36)} Q ${fmt(cx - 18)} ${fmt(cy + 12)} ${fmt(cx)} ${fmt(cy + 12)} Q ${fmt(cx + 18)} ${fmt(cy + 12)} ${fmt(cx + 18)} ${fmt(cy + 36)} Z" fill="${shirt}" stroke="#1F2937" stroke-width="1.4"/>`;
    // 손 (가리키는 팔)
    s += `<line x1="${fmt(cx + dir * 14)}" y1="${fmt(cy + 22)}" x2="${fmt(cx + dir * 28)}" y2="${fmt(cy + 8)}" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/>`;
    s += `<circle cx="${fmt(cx + dir * 29)}" cy="${fmt(cy + 7)}" r="4" fill="#FDE68A" stroke="#1F2937" stroke-width="1"/>`;
    // 얼굴
    if (style === 'girl') {
      s += `<circle cx="${fmt(cx - 15)}" cy="${fmt(cy - 6)}" r="7" fill="${hair}" stroke="#1F2937" stroke-width="1.2"/>`;
      s += `<circle cx="${fmt(cx + 15)}" cy="${fmt(cy - 6)}" r="7" fill="${hair}" stroke="#1F2937" stroke-width="1.2"/>`;
    }
    s += `<circle cx="${fmt(cx)}" cy="${fmt(cy - 4)}" r="15" fill="#FDE68A" stroke="#1F2937" stroke-width="1.4"/>`;
    // 머리카락 앞머리
    s += `<path d="M ${fmt(cx - 15)} ${fmt(cy - 6)} Q ${fmt(cx - 8)} ${fmt(cy - 22)} ${fmt(cx)} ${fmt(cy - 20)} Q ${fmt(cx + 10)} ${fmt(cy - 22)} ${fmt(cx + 15)} ${fmt(cy - 6)} Q ${fmt(cx + 5)} ${fmt(cy - 12)} ${fmt(cx)} ${fmt(cy - 10)} Q ${fmt(cx - 7)} ${fmt(cy - 12)} ${fmt(cx - 15)} ${fmt(cy - 6)} Z" fill="${hair}" stroke="#1F2937" stroke-width="1.1"/>`;
    // 눈, 입
    s += `<circle cx="${fmt(cx - 5)}" cy="${fmt(cy - 3)}" r="1.6" fill="#1F2937"/>`;
    s += `<circle cx="${fmt(cx + 5)}" cy="${fmt(cy - 3)}" r="1.6" fill="#1F2937"/>`;
    s += `<path d="M ${fmt(cx - 4)} ${fmt(cy + 3)} Q ${fmt(cx)} ${fmt(cy + 7)} ${fmt(cx + 4)} ${fmt(cy + 3)}" fill="none" stroke="#1F2937" stroke-width="1.3" stroke-linecap="round"/>`;
    // 이름
    s += PT.text(cx, cy + 48, name, { fontSize: 13, weight: '700', fill: '#111827' });
    // 말풍선
    const bx = side === 'left' ? cx + 82 : cx - 82;
    const by = cy - 28;
    const bw = 128;
    const bh = 52;
    s += `<rect x="${fmt(bx - bw / 2)}" y="${fmt(by - bh / 2)}" width="${fmt(bw)}" height="${fmt(bh)}" rx="14" fill="#FFFFFF" stroke="#374151" stroke-width="1.4"/>`;
    const tx = side === 'left' ? bx - bw / 2 + 12 : bx + bw / 2 - 12;
    const tipX = side === 'left' ? cx + 24 : cx - 24;
    s += `<polygon points="${fmt(tx)},${fmt(by + bh / 2 - 2)} ${fmt(tx + dir * 10)},${fmt(by + bh / 2 - 2)} ${fmt(tipX)},${fmt(by + bh / 2 + 10)}" fill="#FFFFFF" stroke="#374151" stroke-width="1.3"/>`;
    s += `<line x1="${fmt(tx + (dir > 0 ? 1 : -1))}" y1="${fmt(by + bh / 2 - 2)}" x2="${fmt(tx + dir * 9)}" y2="${fmt(by + bh / 2 - 2)}" stroke="#FFFFFF" stroke-width="2.5"/>`;

    const lines = String(text).split('\n');
    const lineH = 14;
    const startY = by - ((lines.length - 1) * lineH) / 2;
    lines.forEach((ln, idx) => {
      s += PT.text(bx, startY + idx * lineH, ln, { fontSize: 10.5, weight: '600', fill: '#1F2937' });
    });
    return s;
  };

  /* 8. 다양한 테마/표준 아이콘 라이브러리 (A_테마교체, B_기하단순화, STD 공용) */
  PT.drawIcon = function (kind, cx, cy, r, opts) {
    const o = opts || {};
    let s = '';
    switch (kind) {
      /* --- 탈것 (배/기차/헬리콥터/로켓/버스) --- */
      case 'ship': {
        s += `<polygon points="${fmt(cx - r * 0.85)},${fmt(cy + r * 0.15)} ${fmt(cx + r * 0.85)},${fmt(cy + r * 0.15)} ${fmt(cx + r * 0.6)},${fmt(cy + r * 0.65)} ${fmt(cx - r * 0.6)},${fmt(cy + r * 0.65)}" fill="#3B82F6" stroke="#1E3A8A" stroke-width="1.4"/>`;
        s += `<rect x="${fmt(cx - r * 0.45)}" y="${fmt(cy - r * 0.25)}" width="${fmt(r * 0.9)}" height="${fmt(r * 0.4)}" rx="3" fill="#F9FAFB" stroke="#1E3A8A" stroke-width="1.3"/>`;
        s += `<rect x="${fmt(cx - r * 0.12)}" y="${fmt(cy - r * 0.65)}" width="${fmt(r * 0.24)}" height="${fmt(r * 0.4)}" fill="#EF4444" stroke="#991B1B" stroke-width="1.2"/>`;
        break;
      }
      case 'train': {
        s += `<rect x="${fmt(cx - r * 0.75)}" y="${fmt(cy - r * 0.35)}" width="${fmt(r * 1.5)}" height="${fmt(r * 0.75)}" rx="5" fill="#10B981" stroke="#065F46" stroke-width="1.4"/>`;
        s += `<rect x="${fmt(cx - r * 0.55)}" y="${fmt(cy - r * 0.18)}" width="${fmt(r * 0.4)}" height="${fmt(r * 0.32)}" rx="2" fill="#E0F2FE" stroke="#065F46" stroke-width="1"/>`;
        s += `<rect x="${fmt(cx + r * 0.05)}" y="${fmt(cy - r * 0.18)}" width="${fmt(r * 0.4)}" height="${fmt(r * 0.32)}" rx="2" fill="#E0F2FE" stroke="#065F46" stroke-width="1"/>`;
        s += `<circle cx="${fmt(cx - r * 0.4)}" cy="${fmt(cy + r * 0.52)}" r="${fmt(r * 0.18)}" fill="#374151"/>`;
        s += `<circle cx="${fmt(cx + r * 0.4)}" cy="${fmt(cy + r * 0.52)}" r="${fmt(r * 0.18)}" fill="#374151"/>`;
        break;
      }
      case 'rocket': {
        s += `<path d="M ${fmt(cx)} ${fmt(cy - r * 0.85)} Q ${fmt(cx + r * 0.45)} ${fmt(cy - r * 0.2)} ${fmt(cx + r * 0.3)} ${fmt(cy + r * 0.45)} L ${fmt(cx - r * 0.3)} ${fmt(cy + r * 0.45)} Q ${fmt(cx - r * 0.45)} ${fmt(cy - r * 0.2)} ${fmt(cx)} ${fmt(cy - r * 0.85)} Z" fill="#F59E0B" stroke="#92400E" stroke-width="1.4"/>`;
        s += `<polygon points="${fmt(cx - r * 0.3)},${fmt(cy + r * 0.15)} ${fmt(cx - r * 0.65)},${fmt(cy + r * 0.55)} ${fmt(cx - r * 0.28)},${fmt(cy + r * 0.45)}" fill="#EF4444" stroke="#991B1B" stroke-width="1.2"/>`;
        s += `<polygon points="${fmt(cx + r * 0.3)},${fmt(cy + r * 0.15)} ${fmt(cx + r * 0.65)},${fmt(cy + r * 0.55)} ${fmt(cx + r * 0.28)},${fmt(cy + r * 0.45)}" fill="#EF4444" stroke="#991B1B" stroke-width="1.2"/>`;
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.15)}" r="${fmt(r * 0.18)}" fill="#DBEAFE" stroke="#1E40AF" stroke-width="1.2"/>`;
        break;
      }
      /* --- 동물 원형 배지 / 동물 (고양이/꿀벌/개구리/오리/거북이/무당벌레) --- */
      case 'cat': {
        s += `<polygon points="${fmt(cx - r * 0.6)},${fmt(cy - r * 0.2)} ${fmt(cx - r * 0.55)},${fmt(cy - r * 0.78)} ${fmt(cx - r * 0.12)},${fmt(cy - r * 0.45)}" fill="#FDE68A" stroke="#92400E" stroke-width="1.3"/>`;
        s += `<polygon points="${fmt(cx + r * 0.6)},${fmt(cy - r * 0.2)} ${fmt(cx + r * 0.55)},${fmt(cy - r * 0.78)} ${fmt(cx + r * 0.12)},${fmt(cy - r * 0.45)}" fill="#FDE68A" stroke="#92400E" stroke-width="1.3"/>`;
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.05)}" r="${fmt(r * 0.58)}" fill="#FEF3C7" stroke="#92400E" stroke-width="1.4"/>`;
        s += `<circle cx="${fmt(cx - r * 0.2)}" cy="${fmt(cy - r * 0.02)}" r="${fmt(r * 0.07)}" fill="#1F2937"/>`;
        s += `<circle cx="${fmt(cx + r * 0.2)}" cy="${fmt(cy - r * 0.02)}" r="${fmt(r * 0.07)}" fill="#1F2937"/>`;
        s += `<polygon points="${fmt(cx - r * 0.08)},${fmt(cy + r * 0.1)} ${fmt(cx + r * 0.08)},${fmt(cy + r * 0.1)} ${fmt(cx)},${fmt(cy + r * 0.18)}" fill="#F472B6"/>`;
        break;
      }
      case 'ladybug': {
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.08)}" r="${fmt(r * 0.58)}" fill="#EF4444" stroke="#7F1D1D" stroke-width="1.4"/>`;
        s += `<path d="M ${fmt(cx - r * 0.42)} ${fmt(cy - r * 0.35)} A ${fmt(r * 0.45)} ${fmt(r * 0.4)} 0 0 1 ${fmt(cx + r * 0.42)} ${fmt(cy - r * 0.35)} Z" fill="#1F2937"/>`;
        s += `<line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.35)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.66)}" stroke="#1F2937" stroke-width="1.4"/>`;
        s += `<circle cx="${fmt(cx - r * 0.25)}" cy="${fmt(cy + r * 0.05)}" r="${fmt(r * 0.09)}" fill="#1F2937"/>`;
        s += `<circle cx="${fmt(cx + r * 0.25)}" cy="${fmt(cy + r * 0.05)}" r="${fmt(r * 0.09)}" fill="#1F2937"/>`;
        s += `<circle cx="${fmt(cx - r * 0.22)}" cy="${fmt(cy + r * 0.35)}" r="${fmt(r * 0.08)}" fill="#1F2937"/>`;
        s += `<circle cx="${fmt(cx + r * 0.22)}" cy="${fmt(cy + r * 0.35)}" r="${fmt(r * 0.08)}" fill="#1F2937"/>`;
        break;
      }
      case 'frog': {
        s += `<circle cx="${fmt(cx - r * 0.35)}" cy="${fmt(cy - r * 0.42)}" r="${fmt(r * 0.22)}" fill="#4ADE80" stroke="#166534" stroke-width="1.3"/>`;
        s += `<circle cx="${fmt(cx + r * 0.35)}" cy="${fmt(cy - r * 0.42)}" r="${fmt(r * 0.22)}" fill="#4ADE80" stroke="#166534" stroke-width="1.3"/>`;
        s += `<ellipse cx="${fmt(cx)}" cy="${fmt(cy + r * 0.08)}" rx="${fmt(r * 0.65)}" ry="${fmt(r * 0.5)}" fill="#4ADE80" stroke="#166534" stroke-width="1.4"/>`;
        s += `<circle cx="${fmt(cx - r * 0.35)}" cy="${fmt(cy - r * 0.42)}" r="${fmt(r * 0.08)}" fill="#111827"/>`;
        s += `<circle cx="${fmt(cx + r * 0.35)}" cy="${fmt(cy - r * 0.42)}" r="${fmt(r * 0.08)}" fill="#111827"/>`;
        s += `<path d="M ${fmt(cx - r * 0.25)} ${fmt(cy + r * 0.18)} Q ${fmt(cx)} ${fmt(cy + r * 0.35)} ${fmt(cx + r * 0.25)} ${fmt(cy + r * 0.18)}" fill="none" stroke="#166534" stroke-width="1.4"/>`;
        break;
      }
      case 'duck': {
        s += `<ellipse cx="${fmt(cx + r * 0.08)}" cy="${fmt(cy + r * 0.22)}" rx="${fmt(r * 0.56)}" ry="${fmt(r * 0.36)}" fill="#FDE047" stroke="#A16207" stroke-width="1.3"/>`;
        s += `<circle cx="${fmt(cx - r * 0.25)}" cy="${fmt(cy - r * 0.25)}" r="${fmt(r * 0.32)}" fill="#FDE047" stroke="#A16207" stroke-width="1.3"/>`;
        s += `<polygon points="${fmt(cx - r * 0.55)},${fmt(cy - r * 0.25)} ${fmt(cx - r * 0.85)},${fmt(cy - r * 0.18)} ${fmt(cx - r * 0.52)},${fmt(cy - r * 0.12)}" fill="#F97316" stroke="#9A3412" stroke-width="1"/>`;
        s += `<circle cx="${fmt(cx - r * 0.32)}" cy="${fmt(cy - r * 0.3)}" r="${fmt(r * 0.06)}" fill="#111827"/>`;
        break;
      }
      case 'turtle': {
        s += `<ellipse cx="${fmt(cx - r * 0.08)}" cy="${fmt(cy + r * 0.15)}" rx="${fmt(r * 0.55)}" ry="${fmt(r * 0.4)}" fill="#22C55E" stroke="#14532D" stroke-width="1.4"/>`;
        s += `<circle cx="${fmt(cx + r * 0.56)}" cy="${fmt(cy + r * 0.08)}" r="${fmt(r * 0.22)}" fill="#86EFAC" stroke="#14532D" stroke-width="1.3"/>`;
        s += `<circle cx="${fmt(cx + r * 0.62)}" cy="${fmt(cy + r * 0.04)}" r="${fmt(r * 0.05)}" fill="#111827"/>`;
        s += `<rect x="${fmt(cx - r * 0.4)}" y="${fmt(cy + r * 0.48)}" width="${fmt(r * 0.2)}" height="${fmt(r * 0.2)}" rx="2" fill="#86EFAC" stroke="#14532D" stroke-width="1.1"/>`;
        s += `<rect x="${fmt(cx + r * 0.1)}" y="${fmt(cy + r * 0.48)}" width="${fmt(r * 0.2)}" height="${fmt(r * 0.2)}" rx="2" fill="#86EFAC" stroke="#14532D" stroke-width="1.1"/>`;
        break;
      }
      case 'butterfly': {
        s += `<ellipse cx="${fmt(cx - r * 0.35)}" cy="${fmt(cy - r * 0.15)}" rx="${fmt(r * 0.35)}" ry="${fmt(r * 0.42)}" fill="#A78BFA" stroke="#5B21B6" stroke-width="1.3"/>`;
        s += `<ellipse cx="${fmt(cx + r * 0.35)}" cy="${fmt(cy - r * 0.15)}" rx="${fmt(r * 0.35)}" ry="${fmt(r * 0.42)}" fill="#A78BFA" stroke="#5B21B6" stroke-width="1.3"/>`;
        s += `<ellipse cx="${fmt(cx - r * 0.25)}" cy="${fmt(cy + r * 0.32)}" rx="${fmt(r * 0.25)}" ry="${fmt(r * 0.28)}" fill="#C4B5FD" stroke="#5B21B6" stroke-width="1.3"/>`;
        s += `<ellipse cx="${fmt(cx + r * 0.25)}" cy="${fmt(cy + r * 0.32)}" rx="${fmt(r * 0.25)}" ry="${fmt(r * 0.28)}" fill="#C4B5FD" stroke="#5B21B6" stroke-width="1.3"/>`;
        s += `<ellipse cx="${fmt(cx)}" cy="${fmt(cy + r * 0.05)}" rx="${fmt(r * 0.1)}" ry="${fmt(r * 0.5)}" fill="#374151"/>`;
        break;
      }
      /* --- 꽃/식물 (튤립/해바라기) --- */
      case 'tulip': {
        s += `<line x1="${fmt(cx)}" y1="${fmt(cy + r * 0.15)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.85)}" stroke="#16A34A" stroke-width="2.5" stroke-linecap="round"/>`;
        s += `<path d="M ${fmt(cx - r * 0.42)} ${fmt(cy - r * 0.45)} L ${fmt(cx - r * 0.2)} ${fmt(cy - r * 0.2)} L ${fmt(cx)} ${fmt(cy - r * 0.5)} L ${fmt(cx + r * 0.2)} ${fmt(cy - r * 0.2)} L ${fmt(cx + r * 0.42)} ${fmt(cy - r * 0.45)} C ${fmt(cx + r * 0.45)} ${fmt(cy + r * 0.25)} ${fmt(cx - r * 0.45)} ${fmt(cy + r * 0.25)} ${fmt(cx - r * 0.42)} ${fmt(cy - r * 0.45)} Z" fill="#F43F5E" stroke="#9F1239" stroke-width="1.3"/>`;
        break;
      }
      case 'sunflower': {
        s += `<line x1="${fmt(cx)}" y1="${fmt(cy + r * 0.2)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.85)}" stroke="#16A34A" stroke-width="2.5" stroke-linecap="round"/>`;
        for (let i = 0; i < 10; i++) {
          const a = (i * 36) * Math.PI / 180;
          s += `<ellipse cx="${fmt(cx + Math.cos(a) * r * 0.4)}" cy="${fmt(cy - r * 0.1 + Math.sin(a) * r * 0.4)}" rx="${fmt(r * 0.18)}" ry="${fmt(r * 0.12)}" transform="rotate(${i * 36} ${fmt(cx + Math.cos(a) * r * 0.4)} ${fmt(cy - r * 0.1 + Math.sin(a) * r * 0.4)})" fill="#FACC15" stroke="#CA8A04" stroke-width="1"/>`;
        }
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.1)}" r="${fmt(r * 0.25)}" fill="#78350F" stroke="#451A03" stroke-width="1.2"/>`;
        break;
      }
      /* --- 날씨/표준 아이콘 (해/별/구름/우산) --- */
      case 'sun': {
        for (let i = 0; i < 12; i++) {
          const a = (i * 30) * Math.PI / 180;
          s += `<line x1="${fmt(cx + Math.cos(a) * r * 0.56)}" y1="${fmt(cy + Math.sin(a) * r * 0.56)}" x2="${fmt(cx + Math.cos(a) * r * 0.88)}" y2="${fmt(cy + Math.sin(a) * r * 0.88)}" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round"/>`;
        }
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.46)}" fill="#EF4444" stroke="#B91C1C" stroke-width="1.2"/>`;
        break;
      }
      case 'star': {
        s += PT.drawStar(cx, cy, r * 0.82, r * 0.38, '#FACC15', '#CA8A04');
        break;
      }
      case 'cloud': {
        s += `<path d="M ${fmt(cx - r * 0.5)} ${fmt(cy + r * 0.35)} Q ${fmt(cx - r * 0.78)} ${fmt(cy + r * 0.35)} ${fmt(cx - r * 0.72)} ${fmt(cy + r * 0.05)} Q ${fmt(cx - r * 0.68)} ${fmt(cy - r * 0.25)} ${fmt(cx - r * 0.35)} ${fmt(cy - r * 0.22)} Q ${fmt(cx - r * 0.15)} ${fmt(cy - r * 0.52)} ${fmt(cx + r * 0.2)} ${fmt(cy - r * 0.38)} Q ${fmt(cx + r * 0.52)} ${fmt(cy - r * 0.38)} ${fmt(cx + r * 0.55)} ${fmt(cy - r * 0.05)} Q ${fmt(cx + r * 0.78)} ${fmt(cy + r * 0.02)} ${fmt(cx + r * 0.72)} ${fmt(cy + r * 0.35)} Z" fill="#93C5FD" stroke="#1D4ED8" stroke-width="1.4"/>`;
        break;
      }
      case 'umbrella': {
        s += `<path d="M ${fmt(cx - r * 0.72)} ${fmt(cy + r * 0.08)} A ${fmt(r * 0.72)} ${fmt(r * 0.65)} 0 0 1 ${fmt(cx + r * 0.72)} ${fmt(cy + r * 0.08)} Z" fill="#F43F5E" stroke="#9F1239" stroke-width="1.4"/>`;
        s += `<path d="M ${fmt(cx)} ${fmt(cy + r * 0.08)} L ${fmt(cx)} ${fmt(cy + r * 0.65)} A ${fmt(r * 0.14)} ${fmt(r * 0.14)} 0 0 0 ${fmt(cx + r * 0.28)} ${fmt(cy + r * 0.65)}" fill="none" stroke="#374151" stroke-width="2.2" stroke-linecap="round"/>`;
        break;
      }
      /* --- 공/스포츠 (농구공/테니스공/탁구채/탁구공) --- */
      case 'basketball': {
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.72)}" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>`;
        s += `<line x1="${fmt(cx - r * 0.72)}" y1="${fmt(cy)}" x2="${fmt(cx + r * 0.72)}" y2="${fmt(cy)}" stroke="#7C2D12" stroke-width="1.3"/>`;
        s += `<line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.72)}" x2="${fmt(cx)}" y2="${fmt(cy + r * 0.72)}" stroke="#7C2D12" stroke-width="1.3"/>`;
        s += `<path d="M ${fmt(cx - r * 0.45)} ${fmt(cy - r * 0.56)} Q ${fmt(cx - r * 0.15)} ${fmt(cy)} ${fmt(cx - r * 0.45)} ${fmt(cy + r * 0.56)}" fill="none" stroke="#7C2D12" stroke-width="1.2"/>`;
        s += `<path d="M ${fmt(cx + r * 0.45)} ${fmt(cy - r * 0.56)} Q ${fmt(cx + r * 0.15)} ${fmt(cy)} ${fmt(cx + r * 0.45)} ${fmt(cy + r * 0.56)}" fill="none" stroke="#7C2D12" stroke-width="1.2"/>`;
        break;
      }
      case 'tennisball': {
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.72)}" fill="#A3E635" stroke="#3F6212" stroke-width="1.5"/>`;
        s += `<path d="M ${fmt(cx - r * 0.45)} ${fmt(cy - r * 0.55)} Q ${fmt(cx - r * 0.1)} ${fmt(cy)} ${fmt(cx - r * 0.45)} ${fmt(cy + r * 0.55)}" fill="none" stroke="#FFFFFF" stroke-width="2"/>`;
        s += `<path d="M ${fmt(cx + r * 0.45)} ${fmt(cy - r * 0.55)} Q ${fmt(cx + r * 0.1)} ${fmt(cy)} ${fmt(cx + r * 0.45)} ${fmt(cy + r * 0.55)}" fill="none" stroke="#FFFFFF" stroke-width="2"/>`;
        break;
      }
      case 'paddle': {
        s += `<rect x="${fmt(cx - r * 0.12)}" y="${fmt(cy + r * 0.18)}" width="${fmt(r * 0.24)}" height="${fmt(r * 0.62)}" rx="3" fill="#D97706" stroke="#78350F" stroke-width="1.2"/>`;
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy - r * 0.18)}" r="${fmt(r * 0.56)}" fill="#EF4444" stroke="#991B1B" stroke-width="1.4"/>`;
        break;
      }
      case 'pingpong': {
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.58)}" fill="#FDE047" stroke="#A16207" stroke-width="1.4"/>`;
        s += `<circle cx="${fmt(cx - r * 0.18)}" cy="${fmt(cy - r * 0.18)}" r="${fmt(r * 0.14)}" fill="#FFFFFF" opacity="0.7"/>`;
        break;
      }
      /* --- 과일 (배/딸기) --- */
      case 'pear': {
        s += `<path d="M ${fmt(cx)} ${fmt(cy - r * 0.58)} C ${fmt(cx + r * 0.3)} ${fmt(cy - r * 0.58)} ${fmt(cx + r * 0.32)} ${fmt(cy - r * 0.1)} ${fmt(cx + r * 0.55)} ${fmt(cy + r * 0.25)} C ${fmt(cx + r * 0.68)} ${fmt(cy + r * 0.65)} ${fmt(cx - r * 0.68)} ${fmt(cy + r * 0.65)} ${fmt(cx - r * 0.55)} ${fmt(cy + r * 0.25)} C ${fmt(cx - r * 0.32)} ${fmt(cy - r * 0.1)} ${fmt(cx - r * 0.3)} ${fmt(cy - r * 0.58)} ${fmt(cx)} ${fmt(cy - r * 0.58)} Z" fill="#FBBF24" stroke="#92400E" stroke-width="1.4"/>`;
        s += `<line x1="${fmt(cx)}" y1="${fmt(cy - r * 0.58)}" x2="${fmt(cx + r * 0.08)}" y2="${fmt(cy - r * 0.82)}" stroke="#78350F" stroke-width="2" stroke-linecap="round"/>`;
        break;
      }
      case 'strawberry': {
        s += `<path d="M ${fmt(cx - r * 0.52)} ${fmt(cy - r * 0.28)} Q ${fmt(cx)} ${fmt(cy - r * 0.42)} ${fmt(cx + r * 0.52)} ${fmt(cy - r * 0.28)} Q ${fmt(cx + r * 0.56)} ${fmt(cy + r * 0.32)} ${fmt(cx)} ${fmt(cy + r * 0.72)} Q ${fmt(cx - r * 0.56)} ${fmt(cy + r * 0.32)} ${fmt(cx - r * 0.52)} ${fmt(cy - r * 0.28)} Z" fill="#EF4444" stroke="#991B1B" stroke-width="1.4"/>`;
        s += `<polygon points="${fmt(cx - r * 0.38)},${fmt(cy - r * 0.3)} ${fmt(cx)},${fmt(cy - r * 0.65)} ${fmt(cx + r * 0.38)},${fmt(cy - r * 0.3)}" fill="#22C55E" stroke="#166534" stroke-width="1.2"/>`;
        s += `<circle cx="${fmt(cx - r * 0.18)}" cy="${fmt(cy)}" r="${fmt(r * 0.05)}" fill="#FEF08A"/>`;
        s += `<circle cx="${fmt(cx + r * 0.18)}" cy="${fmt(cy)}" r="${fmt(r * 0.05)}" fill="#FEF08A"/>`;
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy + r * 0.28)}" r="${fmt(r * 0.05)}" fill="#FEF08A"/>`;
        break;
      }
      /* --- 의류 (티셔츠/바지/양말) --- */
      case 'tshirt': {
        s += `<path d="M ${fmt(cx - r * 0.32)} ${fmt(cy - r * 0.58)} L ${fmt(cx - r * 0.78)} ${fmt(cy - r * 0.22)} L ${fmt(cx - r * 0.55)} ${fmt(cy + r * 0.05)} L ${fmt(cx - r * 0.4)} ${fmt(cy - r * 0.1)} L ${fmt(cx - r * 0.4)} ${fmt(cy + r * 0.65)} L ${fmt(cx + r * 0.4)} ${fmt(cy + r * 0.65)} L ${fmt(cx + r * 0.4)} ${fmt(cy - r * 0.1)} L ${fmt(cx + r * 0.55)} ${fmt(cy + r * 0.05)} L ${fmt(cx + r * 0.78)} ${fmt(cy - r * 0.22)} L ${fmt(cx + r * 0.32)} ${fmt(cy - r * 0.58)} Q ${fmt(cx)} ${fmt(cy - r * 0.35)} ${fmt(cx - r * 0.32)} ${fmt(cy - r * 0.58)} Z" fill="#60A5FA" stroke="#1E40AF" stroke-width="1.4"/>`;
        break;
      }
      case 'pants': {
        s += `<polygon points="${fmt(cx - r * 0.45)},${fmt(cy - r * 0.58)} ${fmt(cx + r * 0.45)},${fmt(cy - r * 0.58)} ${fmt(cx + r * 0.55)},${fmt(cy + r * 0.65)} ${fmt(cx + r * 0.15)},${fmt(cy + r * 0.65)} ${fmt(cx)},${fmt(cy - r * 0.05)} ${fmt(cx - r * 0.15)},${fmt(cy + r * 0.65)} ${fmt(cx - r * 0.55)},${fmt(cy + r * 0.65)}" fill="#3B82F6" stroke="#1E3A8A" stroke-width="1.4"/>`;
        break;
      }
      case 'socks': {
        s += `<path d="M ${fmt(cx - r * 0.28)} ${fmt(cy - r * 0.6)} L ${fmt(cx + r * 0.18)} ${fmt(cy - r * 0.6)} L ${fmt(cx + r * 0.18)} ${fmt(cy + r * 0.2)} L ${fmt(cx + r * 0.52)} ${fmt(cy + r * 0.42)} A ${fmt(r * 0.22)} ${fmt(r * 0.22)} 0 0 1 ${fmt(cx + r * 0.32)} ${fmt(cy + r * 0.72)} L ${fmt(cx - r * 0.28)} ${fmt(cy + r * 0.45)} Z" fill="#F472B6" stroke="#9D174D" stroke-width="1.4"/>`;
        break;
      }
      /* --- 학용품 (지우개/자/크레파스) --- */
      case 'eraser': {
        s += `<rect x="${fmt(cx - r * 0.42)}" y="${fmt(cy - r * 0.55)}" width="${fmt(r * 0.84)}" height="${fmt(r * 1.1)}" rx="3" fill="#F9FAFB" stroke="#374151" stroke-width="1.4"/>`;
        s += `<rect x="${fmt(cx - r * 0.42)}" y="${fmt(cy - r * 0.1)}" width="${fmt(r * 0.84)}" height="${fmt(r * 0.65)}" rx="2" fill="#3B82F6" stroke="#1E3A8A" stroke-width="1.2"/>`;
        break;
      }
      case 'ruler': {
        s += `<rect x="${fmt(cx - r * 0.78)}" y="${fmt(cy - r * 0.25)}" width="${fmt(r * 1.56)}" height="${fmt(r * 0.5)}" rx="2" fill="#FDE047" stroke="#A16207" stroke-width="1.4"/>`;
        for (let i = -3; i <= 3; i++) {
          s += `<line x1="${fmt(cx + i * r * 0.2)}" y1="${fmt(cy - r * 0.25)}" x2="${fmt(cx + i * r * 0.2)}" y2="${fmt(cy - r * 0.05)}" stroke="#713F12" stroke-width="1.1"/>`;
        }
        break;
      }
      case 'crayon': {
        s += `<rect x="${fmt(cx - r * 0.22)}" y="${fmt(cy - r * 0.25)}" width="${fmt(r * 0.44)}" height="${fmt(r * 0.9)}" fill="#4ADE80" stroke="#166534" stroke-width="1.3"/>`;
        s += `<polygon points="${fmt(cx - r * 0.22)},${fmt(cy - r * 0.25)} ${fmt(cx + r * 0.22)},${fmt(cy - r * 0.25)} ${fmt(cx)},${fmt(cy - r * 0.75)}" fill="#22C55E" stroke="#166534" stroke-width="1.3"/>`;
        break;
      }
      /* --- 표준 입체도형 (직육면체/원기둥/구) --- */
      case 'box3d': {
        const w = r * 0.95, h = r * 0.85, dx = r * 0.35, dy = r * 0.28;
        s += `<polygon points="${fmt(cx - w / 2)},${fmt(cy - h / 2)} ${fmt(cx - w / 2 + dx)},${fmt(cy - h / 2 - dy)} ${fmt(cx + w / 2 + dx)},${fmt(cy - h / 2 - dy)} ${fmt(cx + w / 2)},${fmt(cy - h / 2)}" fill="#A5B4FC" stroke="#312E81" stroke-width="1.3"/>`;
        s += `<polygon points="${fmt(cx + w / 2)},${fmt(cy - h / 2)} ${fmt(cx + w / 2 + dx)},${fmt(cy - h / 2 - dy)} ${fmt(cx + w / 2 + dx)},${fmt(cy + h / 2 - dy)} ${fmt(cx + w / 2)},${fmt(cy + h / 2)}" fill="#6366F1" stroke="#312E81" stroke-width="1.3"/>`;
        s += `<rect x="${fmt(cx - w / 2)}" y="${fmt(cy - h / 2)}" width="${fmt(w)}" height="${fmt(h)}" fill="#818CF8" stroke="#312E81" stroke-width="1.3"/>`;
        break;
      }
      case 'cylinder3d': {
        const rx = r * 0.5, ry = r * 0.18, h = r * 0.95;
        s += `<path d="M ${fmt(cx - rx)} ${fmt(cy - h / 2)} L ${fmt(cx - rx)} ${fmt(cy + h / 2)} A ${fmt(rx)} ${fmt(ry)} 0 0 0 ${fmt(cx + rx)} ${fmt(cy + h / 2)} L ${fmt(cx + rx)} ${fmt(cy - h / 2)} Z" fill="#BEF264" stroke="#365314" stroke-width="1.3"/>`;
        s += `<ellipse cx="${fmt(cx)}" cy="${fmt(cy - h / 2)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#D9F99D" stroke="#365314" stroke-width="1.3"/>`;
        break;
      }
      case 'sphere3d': {
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.68)}" fill="#FDA4AF" stroke="#881337" stroke-width="1.4"/>`;
        s += `<ellipse cx="${fmt(cx - r * 0.22)}" cy="${fmt(cy - r * 0.22)}" rx="${fmt(r * 0.18)}" ry="${fmt(r * 0.11)}" fill="#FFFFFF" opacity="0.65"/>`;
        break;
      }
      /* --- 상태 변화 아이콘 (온전한 방울 vs 터진 방울 / 켜진 전구 vs 꺼진 전구) --- */
      case 'bubble_ok': {
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.72)}" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.4"/>`;
        s += `<ellipse cx="${fmt(cx - r * 0.22)}" cy="${fmt(cy - r * 0.25)}" rx="${fmt(r * 0.2)}" ry="${fmt(r * 0.12)}" fill="#FFFFFF" opacity="0.75"/>`;
        break;
      }
      case 'bubble_pop': {
        for (let i = 0; i < 8; i++) {
          const a = (i * 45) * Math.PI / 180;
          s += `<line x1="${fmt(cx + Math.cos(a) * r * 0.35)}" y1="${fmt(cy + Math.sin(a) * r * 0.35)}" x2="${fmt(cx + Math.cos(a) * r * 0.75)}" y2="${fmt(cy + Math.sin(a) * r * 0.75)}" stroke="#EF4444" stroke-width="1.8" stroke-linecap="round"/>`;
        }
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.24)}" fill="none" stroke="#93C5FD" stroke-width="1.4" stroke-dasharray="2,2"/>`;
        break;
      }
      /* --- B_기하단순화: 플랫 가위/바위/보 손 아이콘 --- */
      case 'hand_rock': {
        s += `<rect x="${fmt(cx - r * 0.45)}" y="${fmt(cy - r * 0.25)}" width="${fmt(r * 0.9)}" height="${fmt(r * 0.72)}" rx="${fmt(r * 0.25)}" fill="#FDE68A" stroke="#78350F" stroke-width="1.5"/>`;
        for (let i = -1; i <= 1; i++) {
          s += `<line x1="${fmt(cx + i * r * 0.22)}" y1="${fmt(cy - r * 0.25)}" x2="${fmt(cx + i * r * 0.22)}" y2="${fmt(cy + r * 0.05)}" stroke="#78350F" stroke-width="1.2"/>`;
        }
        break;
      }
      case 'hand_paper': {
        s += `<rect x="${fmt(cx - r * 0.36)}" y="${fmt(cy - r * 0.05)}" width="${fmt(r * 0.72)}" height="${fmt(r * 0.58)}" rx="${fmt(r * 0.18)}" fill="#FDE68A" stroke="#78350F" stroke-width="1.5"/>`;
        [-0.28, -0.1, 0.1, 0.28].forEach((dx, idx) => {
          const fh = idx === 0 || idx === 3 ? 0.55 : 0.65;
          s += `<rect x="${fmt(cx + dx * r - r * 0.08)}" y="${fmt(cy - r * fh)}" width="${fmt(r * 0.16)}" height="${fmt(r * 0.65)}" rx="${fmt(r * 0.08)}" fill="#FDE68A" stroke="#78350F" stroke-width="1.3"/>`;
        });
        s += `<rect x="${fmt(cx - r * 0.58)}" y="${fmt(cy + r * 0.05)}" width="${fmt(r * 0.26)}" height="${fmt(r * 0.15)}" rx="3" fill="#FDE68A" stroke="#78350F" stroke-width="1.2"/>`;
        break;
      }
      case 'hand_scissors': {
        s += `<rect x="${fmt(cx - r * 0.36)}" y="${fmt(cy - r * 0.02)}" width="${fmt(r * 0.72)}" height="${fmt(r * 0.55)}" rx="${fmt(r * 0.18)}" fill="#FDE68A" stroke="#78350F" stroke-width="1.5"/>`;
        s += `<rect x="${fmt(cx - r * 0.24)}" y="${fmt(cy - r * 0.7)}" width="${fmt(r * 0.17)}" height="${fmt(r * 0.72)}" rx="${fmt(r * 0.08)}" transform="rotate(-12 ${fmt(cx - r * 0.15)} ${fmt(cy)})" fill="#FDE68A" stroke="#78350F" stroke-width="1.3"/>`;
        s += `<rect x="${fmt(cx + r * 0.06)}" y="${fmt(cy - r * 0.7)}" width="${fmt(r * 0.17)}" height="${fmt(r * 0.72)}" rx="${fmt(r * 0.08)}" transform="rotate(12 ${fmt(cx + r * 0.15)} ${fmt(cy)})" fill="#FDE68A" stroke="#78350F" stroke-width="1.3"/>`;
        break;
      }
      default: {
        s += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.6)}" fill="${o.color || '#93C5FD'}" stroke="#1E3A8A" stroke-width="1.4"/>`;
      }
    }
    return s;
  };

  root.PT = PT;
  if (hostModule) hostModule.exports = PT;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

}),
    "b6/index.js": (function(module, exports, require, globalThis) {
const PT = require('./pt_core.js');
const templates = Object.create(null);
templates['IMG_0296'] = require('./IMG_0296.js');
templates['IMG_0297'] = require('./IMG_0297.js');
templates['IMG_0298'] = require('./IMG_0298.js');
templates['IMG_0299'] = require('./IMG_0299.js');
templates['IMG_0300'] = require('./IMG_0300.js');
templates['IMG_0301'] = require('./IMG_0301.js');
templates['IMG_0302'] = require('./IMG_0302.js');
templates['IMG_0303'] = require('./IMG_0303.js');
templates['IMG_0304'] = require('./IMG_0304.js');
templates['IMG_0305'] = require('./IMG_0305.js');
templates['IMG_0306'] = require('./IMG_0306.js');
templates['IMG_0307'] = require('./IMG_0307.js');
templates['IMG_0308'] = require('./IMG_0308.js');
templates['IMG_0309'] = require('./IMG_0309.js');
templates['IMG_0310'] = require('./IMG_0310.js');
templates['IMG_0311'] = require('./IMG_0311.js');
templates['IMG_0312'] = require('./IMG_0312.js');
templates['IMG_0313'] = require('./IMG_0313.js');
templates['IMG_0314'] = require('./IMG_0314.js');
templates['IMG_0315'] = require('./IMG_0315.js');
templates['IMG_0316'] = require('./IMG_0316.js');
templates['IMG_0317'] = require('./IMG_0317.js');
templates['IMG_0318'] = require('./IMG_0318.js');
templates['IMG_0319'] = require('./IMG_0319.js');
templates['IMG_0320'] = require('./IMG_0320.js');
templates['IMG_0321'] = require('./IMG_0321.js');
templates['IMG_0322'] = require('./IMG_0322.js');
templates['IMG_0323'] = require('./IMG_0323.js');
templates['IMG_0324'] = require('./IMG_0324.js');
templates['IMG_0325'] = require('./IMG_0325.js');
templates['IMG_0326'] = require('./IMG_0326.js');
templates['IMG_0327'] = require('./IMG_0327.js');
templates['IMG_0328'] = require('./IMG_0328.js');
templates['IMG_0329'] = require('./IMG_0329.js');
templates['IMG_0330'] = require('./IMG_0330.js');
templates['IMG_0331'] = require('./IMG_0331.js');
templates['IMG_0332'] = require('./IMG_0332.js');
templates['IMG_0333'] = require('./IMG_0333.js');
templates['IMG_0334'] = require('./IMG_0334.js');
templates['IMG_0335'] = require('./IMG_0335.js');
templates['IMG_0336'] = require('./IMG_0336.js');
templates['IMG_0337'] = require('./IMG_0337.js');
templates['IMG_0338'] = require('./IMG_0338.js');
templates['IMG_0339'] = require('./IMG_0339.js');
templates['IMG_0340'] = require('./IMG_0340.js');
module.exports = { PT, templates };

}),
    "b6/IMG_0296.js": (function(module, exports, require, globalThis) {
/* IMG_0296.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0296',
    img_ids: ['IMG_0296'],
    strategy: 'STD',
    defaultParams: { hour: 8, min: 0, borderColor: '#70C143' },
    variationParams: { hour: 4, min: 0, borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 160, h = 160;
      const body = PT.drawClock(w / 2, h / 2, 62, {
        hour: p.hour,
        min: p.min,
        borderColor: p.borderColor
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0297.js": (function(module, exports, require, globalThis) {
/* IMG_0297.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0297',
    img_ids: ['IMG_0297'],
    strategy: 'STD',
    defaultParams: { clocks: [{ hour: 2, min: 0 }, { hourDeg: -90, minDeg: 120 }, { hourDeg: 90, minDeg: -105 }], borderColor: '#70C143' },
    variationParams: { clocks: [{ hourDeg: -90, minDeg: 30 }, { hour: 7, min: 0 }, { hourDeg: 180, minDeg: -120 }], borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 310, h = 120;
      let body = '';
      p.clocks.forEach((c, i) => {
        body += PT.drawClock(55 + i * 100, 60, 42, Object.assign({ borderColor: p.borderColor }, c));
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0298.js": (function(module, exports, require, globalThis) {
/* IMG_0298.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0298',
    img_ids: ['IMG_0298'],
    strategy: 'STD',
    defaultParams: { hour: 1, min: 30, borderColor: '#70C143' },
    variationParams: { hour: 5, min: 30, borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 160, h = 160;
      const body = PT.drawClock(w / 2, h / 2, 62, {
        hour: p.hour,
        min: p.min,
        borderColor: p.borderColor
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0299.js": (function(module, exports, require, globalThis) {
/* IMG_0299.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0299',
    img_ids: ['IMG_0299'],
    strategy: 'STD',
    defaultParams: { hour: 10, min: 30, borderColor: '#70C143' },
    variationParams: { hour: 6, min: 30, borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 160, h = 160;
      const body = PT.drawClock(w / 2, h / 2, 62, {
        hour: p.hour,
        min: p.min,
        borderColor: p.borderColor
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0300.js": (function(module, exports, require, globalThis) {
/* IMG_0300.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0300',
    img_ids: ['IMG_0300'],
    strategy: 'STD',
    defaultParams: { clocks: [{ hour: 6, min: 0 }, { hour: 12, min: 30 }, { hour: 12, min: 15 }], borderColor: '#70C143' },
    variationParams: { clocks: [{ hour: 12, min: 30 }, { hour: 6, min: 30 }, { hour: 3, min: 0 }], borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 310, h = 120;
      let body = '';
      p.clocks.forEach((c, i) => {
        body += PT.drawClock(55 + i * 100, 60, 42, Object.assign({ borderColor: p.borderColor }, c));
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0301.js": (function(module, exports, require, globalThis) {
/* IMG_0301.js — C_동형오리지널 */
(function (root) {
  const tpl = {
    id: 'IMG_0301',
    img_ids: ['IMG_0301'],
    strategy: 'C_동형오리지널',
    defaultParams: { hour: 9, min: 30, sceneTitle: '잠자는 시각' },
    variationParams: { hour: 10, min: 30, sceneTitle: '잠자는 시각' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 290, h = 165;
      let body = '';
      // 배경 카드
      body += `<rect x="12" y="18" width="210" height="132" rx="14" fill="#FEF9C3" stroke="#CA8A04" stroke-width="1.5"/>`;
      // 창문 (밤: 초승달 + 별)
      body += `<rect x="28" y="32" width="54" height="44" rx="4" fill="#1E3A8A" stroke="#78350F" stroke-width="1.8"/>`;
      body += `<circle cx="48" cy="52" r="10" fill="#FDE047"/>`;
      body += `<circle cx="53" cy="49" r="9" fill="#1E3A8A"/>`;
      body += PT.drawStar(68, 44, 4.5, 2, '#FEF08A', '#FEF08A');
      // 간이 침대 + 베개 + 이불 도식
      body += `<rect x="34" y="102" width="146" height="30" rx="6" fill="#93C5FD" stroke="#1E40AF" stroke-width="1.5"/>`;
      body += `<rect x="34" y="122" width="146" height="14" rx="3" fill="#D97706" stroke="#78350F" stroke-width="1.3"/>`;
      body += `<rect x="42" y="92" width="32" height="14" rx="5" fill="#FFFFFF" stroke="#64748B" stroke-width="1.3"/>`;
      body += `<path d="M 76 102 L 176 102 Q 180 102 180 122 L 76 122 Z" fill="#60A5FA" stroke="#1E40AF" stroke-width="1.3"/>`;
      // 시계 (우측 상단)
      body += PT.drawClock(234, 62, 42, { hour: p.hour, min: p.min, borderColor: '#70C143' });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0302.js": (function(module, exports, require, globalThis) {
/* IMG_0302.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0302',
    img_ids: ['IMG_0302'],
    strategy: 'A_테마교체',
    defaultParams: { seq: ['ship', 'train', 'rocket', 'ship', 'train', 'rocket', 'ship'], labels: { ship: '배', train: '기차', rocket: '로켓' } },
    variationParams: { seq: ['train', 'rocket', 'ship', 'train', 'rocket', 'ship', 'train'], labels: { ship: '배', train: '기차', rocket: '로켓' } },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 350, h = 95;
      let body = '';
      p.seq.forEach((k, i) => {
        const cx = 28 + i * 48;
        body += PT.drawIcon(k, cx, 36, 18);
        body += PT.text(cx, 72, p.labels[k] || k, { fontSize: 11, weight: '600' });
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0303.js": (function(module, exports, require, globalThis) {
/* IMG_0303.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0303',
    img_ids: ['IMG_0303'],
    strategy: 'A_테마교체',
    defaultParams: { badges: [{ kind: 'cat', bg: '#FCE7F3', bd: '#DB2777' }, { kind: 'ladybug', bg: '#ECFCCB', bd: '#65A30D' }, { kind: 'frog', bg: '#E0F2FE', bd: '#0284C7' }] },
    variationParams: { badges: [{ kind: 'duck', bg: '#FEF3C7', bd: '#D97706' }, { kind: 'butterfly', bg: '#EDE9FE', bd: '#7C3AED' }, { kind: 'turtle', bg: '#DCFCE7', bd: '#16A34A' }] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 290, h = 110;
      let body = '';
      p.badges.forEach((b, i) => {
        const cx = 52 + i * 93;
        body += `<circle cx="${cx}" cy="55" r="36" fill="${b.bg}" stroke="${b.bd}" stroke-width="2"/>`;
        body += PT.drawIcon(b.kind, cx, 55, 24);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0304.js": (function(module, exports, require, globalThis) {
/* IMG_0304.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0304',
    img_ids: ['IMG_0304'],
    strategy: 'A_테마교체',
    defaultParams: { items: ['tulip', 'sunflower'] },
    variationParams: { items: ['sunflower', 'tulip'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 220, h = 110;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 65 + i * 90, 52, 32);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0305.js": (function(module, exports, require, globalThis) {
/* IMG_0305.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0305',
    img_ids: ['IMG_0305'],
    strategy: 'A_테마교체',
    defaultParams: { seq: ['ladybug', 'butterfly', 'butterfly', 'ladybug', 'butterfly', 'butterfly'] },
    variationParams: { seq: ['frog', 'duck', 'duck', 'frog', 'duck', 'duck'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 320, h = 85;
      let body = '';
      p.seq.forEach((k, i) => {
        body += PT.drawIcon(k, 32 + i * 51, 42, 20);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0306.js": (function(module, exports, require, globalThis) {
/* IMG_0306.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0306',
    img_ids: ['IMG_0306'],
    strategy: 'A_테마교체',
    defaultParams: { items: ['cloud', 'umbrella'] },
    variationParams: { items: ['umbrella', 'sun'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 220, h = 110;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 65 + i * 90, 55, 32);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0307.js": (function(module, exports, require, globalThis) {
/* IMG_0307.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0307',
    img_ids: ['IMG_0307'],
    strategy: 'A_테마교체',
    defaultParams: { items: ['basketball', 'tennisball'] },
    variationParams: { items: ['tennisball', 'pingpong'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 220, h = 110;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 65 + i * 90, 55, 32);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0308.js": (function(module, exports, require, globalThis) {
/* IMG_0308.js — C_동형오리지널 */
(function (root) {
  const tpl = {
    id: 'IMG_0308',
    img_ids: ['IMG_0308'],
    strategy: 'C_동형오리지널',
    defaultParams: { left: { name: '민준', style: 'boy', shirt: '#3B82F6', text: '1씩 커지는\n규칙이야' }, right: { name: '지우', style: 'girl', shirt: '#EC4899', text: '10씩 커지는\n규칙이야' } },
    variationParams: { left: { name: '도윤', style: 'boy', shirt: '#10B981', text: '2씩 커지는\n규칙이야' }, right: { name: '하은', style: 'girl', shirt: '#F59E0B', text: '5씩 커지는\n규칙이야' } },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 360, h = 140;
      let body = '';
      body += PT.drawKidSpeech(46, 72, Object.assign({ side: 'left' }, p.left));
      body += PT.drawKidSpeech(314, 72, Object.assign({ side: 'right' }, p.right));
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0309.js": (function(module, exports, require, globalThis) {
/* IMG_0309.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0309',
    img_ids: ['IMG_0309'],
    strategy: 'STD',
    defaultParams: { hour: 3, min: 0, borderColor: '#70C143' },
    variationParams: { hour: 9, min: 0, borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 160, h = 160;
      const body = PT.drawClock(w / 2, h / 2, 62, {
        hour: p.hour,
        min: p.min,
        borderColor: p.borderColor
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0310.js": (function(module, exports, require, globalThis) {
/* IMG_0310.js — C_동형오리지널 */
(function (root) {
  const tpl = {
    id: 'IMG_0310',
    img_ids: ['IMG_0310'],
    strategy: 'C_동형오리지널',
    defaultParams: { hour: 10, min: 0, laneColor: '#38BDF8' },
    variationParams: { hour: 2, min: 30, laneColor: '#38BDF8' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 290, h = 165;
      let body = '';
      // 수영장 배경
      body += `<rect x="12" y="18" width="210" height="132" rx="14" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>`;
      body += `<rect x="12" y="66" width="210" height="84" rx="12" fill="${p.laneColor}" stroke="#0284C7" stroke-width="1.4"/>`;
      // 레인선
      body += `<line x1="16" y1="68" x2="218" y2="68" stroke="#FACC15" stroke-width="4" stroke-dasharray="10,4"/>`;
      // 물결 도식 + 수모/수경 아이콘
      body += `<path d="M 32 108 Q 52 98 72 108 T 112 108 T 152 108 T 192 108" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>`;
      body += `<circle cx="96" cy="96" r="14" fill="#0EA5E9" stroke="#0369A1" stroke-width="1.4"/>`;
      body += `<rect x="85" y="92" width="9" height="6" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="1"/>`;
      body += `<rect x="98" y="92" width="9" height="6" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="1"/>`;
      // 시계 (우측 상단)
      body += PT.drawClock(234, 62, 42, { hour: p.hour, min: p.min, borderColor: '#70C143' });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0311.js": (function(module, exports, require, globalThis) {
/* IMG_0311.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0311',
    img_ids: ['IMG_0311'],
    strategy: 'STD',
    defaultParams: { clocks: [{ hour: 7, min: 0 }, { hour: 12, min: 35 }, { hour: 7, min: 30 }], borderColor: '#70C143' },
    variationParams: { clocks: [{ hour: 4, min: 30 }, { hour: 4, min: 0 }, { hour: 12, min: 20 }], borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 310, h = 120;
      let body = '';
      p.clocks.forEach((c, i) => {
        body += PT.drawClock(55 + i * 100, 60, 42, Object.assign({ borderColor: p.borderColor }, c));
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0312.js": (function(module, exports, require, globalThis) {
/* IMG_0312.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0312',
    img_ids: ['IMG_0312'],
    strategy: 'STD',
    defaultParams: { clocks: [{ hour: 9, min: 0 }, { hour: 3, min: 30 }, { hour: 6, min: 15 }], borderColor: '#70C143' },
    variationParams: { clocks: [{ hour: 5, min: 30 }, { hour: 11, min: 0 }, { hour: 6, min: 25 }], borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 310, h = 120;
      let body = '';
      p.clocks.forEach((c, i) => {
        body += PT.drawClock(55 + i * 100, 60, 42, Object.assign({ borderColor: p.borderColor }, c));
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0313.js": (function(module, exports, require, globalThis) {
/* IMG_0313.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0313',
    img_ids: ['IMG_0313'],
    strategy: 'A_테마교체',
    defaultParams: { items: ['pear', 'strawberry'] },
    variationParams: { items: ['strawberry', 'pear'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 220, h = 110;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 65 + i * 90, 55, 32);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0314.js": (function(module, exports, require, globalThis) {
/* IMG_0314.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0314',
    img_ids: ['IMG_0314'],
    strategy: 'A_테마교체',
    defaultParams: { items: ['tshirt', 'pants', 'socks'] },
    variationParams: { items: ['socks', 'tshirt', 'pants'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 290, h = 105;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 52 + i * 93, 52, 28);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0315.js": (function(module, exports, require, globalThis) {
/* IMG_0315.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0315',
    img_ids: ['IMG_0315'],
    strategy: 'STD',
    defaultParams: { items: ['star', 'sun'] },
    variationParams: { items: ['sun', 'star'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 220, h = 110;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 65 + i * 90, 55, 32);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0316.js": (function(module, exports, require, globalThis) {
/* IMG_0316.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0316',
    img_ids: ['IMG_0316'],
    strategy: 'A_테마교체',
    defaultParams: { items: ['duck', 'turtle'] },
    variationParams: { items: ['cat', 'frog'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 220, h = 110;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 65 + i * 90, 55, 32);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0317.js": (function(module, exports, require, globalThis) {
/* IMG_0317.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0317',
    img_ids: ['IMG_0317'],
    strategy: 'STD',
    defaultParams: { hour: 6, min: 0, borderColor: '#70C143' },
    variationParams: { hour: 11, min: 0, borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 160, h = 160;
      const body = PT.drawClock(w / 2, h / 2, 62, {
        hour: p.hour,
        min: p.min,
        borderColor: p.borderColor
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0318.js": (function(module, exports, require, globalThis) {
/* IMG_0318.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0318',
    img_ids: ['IMG_0318'],
    strategy: 'STD',
    defaultParams: { clocks: [{ hour: 9, min: 30 }, { hourDeg: 180, minDeg: 90 }], borderColor: '#70C143' },
    variationParams: { clocks: [{ hourDeg: 30, minDeg: 90 }, { hour: 4, min: 30 }], borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 260, h = 135;
      let body = '';
      p.clocks.forEach((c, i) => {
        body += PT.drawClock(70 + i * 120, 68, 50, Object.assign({ borderColor: p.borderColor }, c));
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0319.js": (function(module, exports, require, globalThis) {
/* IMG_0319.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0319',
    img_ids: ['IMG_0319'],
    strategy: 'STD',
    defaultParams: { left: { hour: 6, min: 30 }, center: '7:00', right: { hour: 7, min: 30 }, borderColor: '#70C143' },
    variationParams: { left: { hour: 8, min: 0 }, center: '8:30', right: { hour: 9, min: 0 }, borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 320, h = 120;
      let body = '';
      body += PT.drawClock(52, 60, 40, Object.assign({ borderColor: p.borderColor }, p.left));
      body += PT.drawDigitalClock(160, 60, 86, 46, p.center);
      body += PT.drawClock(268, 60, 40, Object.assign({ borderColor: p.borderColor }, p.right));
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0320.js": (function(module, exports, require, globalThis) {
/* IMG_0320.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0320',
    img_ids: ['IMG_0320'],
    strategy: 'STD',
    defaultParams: { items: ['box3d', 'cylinder3d', 'sphere3d'] },
    variationParams: { items: ['cylinder3d', 'sphere3d', 'box3d'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 290, h = 105;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 52 + i * 93, 55, 28);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0321.js": (function(module, exports, require, globalThis) {
/* IMG_0321.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0321',
    img_ids: ['IMG_0321'],
    strategy: 'A_테마교체',
    defaultParams: { items: ['eraser', 'ruler', 'crayon'] },
    variationParams: { items: ['crayon', 'eraser', 'ruler'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 290, h = 105;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 52 + i * 93, 52, 28);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0322.js": (function(module, exports, require, globalThis) {
/* IMG_0322.js — B_기하단순화 */
(function (root) {
  const tpl = {
    id: 'IMG_0322',
    img_ids: ['IMG_0322'],
    strategy: 'B_기하단순화',
    defaultParams: { items: ['hand_rock', 'hand_paper', 'hand_scissors'] },
    variationParams: { items: ['hand_scissors', 'hand_rock', 'hand_paper'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 290, h = 105;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 52 + i * 93, 55, 28);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0323.js": (function(module, exports, require, globalThis) {
/* IMG_0323.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0323',
    img_ids: ['IMG_0323'],
    strategy: 'STD',
    defaultParams: { hour: 3, min: 30, borderColor: '#70C143' },
    variationParams: { hour: 7, min: 30, borderColor: '#70C143' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 160, h = 160;
      const body = PT.drawClock(w / 2, h / 2, 62, {
        hour: p.hour,
        min: p.min,
        borderColor: p.borderColor
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0324.js": (function(module, exports, require, globalThis) {
/* IMG_0324.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0324',
    img_ids: ['IMG_0324'],
    strategy: 'STD',
    defaultParams: { stones: ['W', 'B', 'W', 'B', 'W', 'B', 'W', 'B'] },
    variationParams: { stones: ['W', 'W', 'B', 'W', 'W', 'B', 'W', 'W'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 310, h = 70;
      let body = '';
      p.stones.forEach((st, i) => {
        body += PT.drawStone(28 + i * 36, 35, 13, st);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0325.js": (function(module, exports, require, globalThis) {
/* IMG_0325.js — C_동형오리지널 */
(function (root) {
  const tpl = {
    id: 'IMG_0325',
    img_ids: ['IMG_0325'],
    strategy: 'C_동형오리지널',
    defaultParams: { left: { name: '준호', style: 'boy', shirt: '#EF4444', text: '흰색과 검은색\n바둑돌이 1개씩\n반복돼' }, right: { name: '수아', style: 'girl', shirt: '#22C55E', text: '검은색 바둑돌 1개와\n흰색 바둑돌 2개가\n반복돼' } },
    variationParams: { left: { name: '시우', style: 'boy', shirt: '#6366F1', text: '흰색 바둑돌 2개와\n검은색 1개가\n반복돼' }, right: { name: '서윤', style: 'girl', shirt: '#F97316', text: '검은색과 흰색이\n2개씩 번갈아\n반복돼' } },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 360, h = 140;
      let body = '';
      body += PT.drawKidSpeech(46, 72, Object.assign({ side: 'left' }, p.left));
      body += PT.drawKidSpeech(314, 72, Object.assign({ side: 'right' }, p.right));
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0326.js": (function(module, exports, require, globalThis) {
/* IMG_0326.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0326',
    img_ids: ['IMG_0326'],
    strategy: 'STD',
    defaultParams: { clocks: [{ hour: 5, min: 30 }, { hour: 6, min: 0 }, { showHands: false }, { hour: 7, min: 0 }], borderColor: '#F58220' },
    variationParams: { clocks: [{ hour: 2, min: 0 }, { hour: 2, min: 30 }, { showHands: false }, { hour: 3, min: 30 }], borderColor: '#F58220' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 320, h = 100;
      let body = '';
      p.clocks.forEach((c, i) => {
        body += PT.drawClock(42 + i * 78, 50, 33, Object.assign({ borderColor: p.borderColor }, c));
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0327.js": (function(module, exports, require, globalThis) {
/* IMG_0327.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0327',
    img_ids: ['IMG_0327'],
    strategy: 'A_테마교체',
    defaultParams: { items: ['paddle', 'pingpong'] },
    variationParams: { items: ['basketball', 'tennisball'] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 220, h = 110;
      let body = '';
      p.items.forEach((k, i) => {
        body += PT.drawIcon(k, 65 + i * 90, 55, 32);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0328.js": (function(module, exports, require, globalThis) {
/* IMG_0328.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0328',
    img_ids: ['IMG_0328'],
    strategy: 'STD',
    defaultParams: { dice: [1, 3, 5] },
    variationParams: { dice: [2, 4, 6] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 270, h = 95;
      let body = '';
      p.dice.forEach((v, i) => {
        body += PT.drawDice(26 + i * 84, 20, 54, v);
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0329.js": (function(module, exports, require, globalThis) {
/* IMG_0329.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0329',
    img_ids: ['IMG_0329'],
    strategy: 'STD',
    defaultParams: { rows: [['64','65','66','','68',''],['72','73','','75','76','77'],['80','','82','83','','㉠']] },
    variationParams: { rows: [['31','32','','34','35',''],['41','','43','44','45','46'],['51','52','53','','55','㉠']] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 320, h = 130;
      const cw = 44, ch = 34, x0 = 20, y0 = 14;
      const rows = p.rows;
      const cols = rows[0].length;
      let body = '';
      // 찢어진 오른쪽 면 포함 배경
      const rx = x0 + cols * cw;
      const by = y0 + rows.length * ch;
      let zig = `M ${rx} ${y0}`;
      for (let k = 0; k < 6; k++) {
        const yy1 = y0 + (k + 0.5) * (rows.length * ch / 6);
        const yy2 = y0 + (k + 1) * (rows.length * ch / 6);
        zig += ` L ${rx + 10} ${yy1} L ${rx} ${yy2}`;
      }
      body += `<path d="M ${x0} ${y0} L ${rx} ${y0} ${zig.slice(zig.indexOf('L'))} L ${x0} ${by} Z" fill="#FFFFFF" stroke="#374151" stroke-width="1.4"/>`;
      for (let c = 1; c < cols; c++) {
        body += `<line x1="${x0 + c * cw}" y1="${y0}" x2="${x0 + c * cw}" y2="${by}" stroke="#4B5563" stroke-width="1.1"/>`;
      }
      for (let r = 1; r < rows.length; r++) {
        body += `<line x1="${x0}" y1="${y0 + r * ch}" x2="${rx + 4}" y2="${y0 + r * ch}" stroke="#4B5563" stroke-width="1.1"/>`;
      }
      rows.forEach((row, r) => {
        row.forEach((val, c) => {
          if (!val) return;
          const cx = x0 + (c + 0.5) * cw;
          const cy = y0 + (r + 0.5) * ch;
          if (val === '㉠') {
            body += `<circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="#1F2937" stroke-width="1.2"/>`;
            body += PT.text(cx, cy, 'ㄱ', { fontSize: 13, weight: '700' });
          } else {
            body += PT.text(cx, cy, val, { fontSize: 14, weight: '600' });
          }
        });
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0330.js": (function(module, exports, require, globalThis) {
/* IMG_0330.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0330',
    img_ids: ['IMG_0330'],
    strategy: 'STD',
    defaultParams: { a: 7, b: 5 },
    variationParams: { a: 8, b: 6 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 310, h = 155;
      const cs = 23;
      const topL = Array(p.a).fill('W');
      const topR = Array(p.b).fill('B');
      const botL = Array(p.a).fill('W').concat(Array(10 - p.a).fill('B'));
      const botR = Array(p.a + p.b - 10).fill('B');
      let body = '';
      body += PT.drawTenFrame(20, 14, cs, topL);
      body += PT.drawTenFrame(175, 14, cs, topR);
      // 아래 화살표
      body += `<line x1="155" y1="68" x2="155" y2="83" stroke="#1F2937" stroke-width="2.5"/>`;
      body += `<polygon points="155,89 150,81 160,81" fill="#1F2937"/>`;
      body += PT.drawTenFrame(20, 96, cs, botL);
      body += PT.drawTenFrame(175, 96, cs, botR);
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0331.js": (function(module, exports, require, globalThis) {
/* IMG_0331.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0331',
    img_ids: ['IMG_0331'],
    strategy: 'STD',
    defaultParams: { a: 7, b: 8 },
    variationParams: { a: 6, b: 9 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 300, h = 80;
      const cs = 24;
      let body = '';
      body += PT.drawTenFrame(18, 16, cs, Array(p.a).fill('block'));
      body += PT.drawTenFrame(162, 16, cs, Array(p.b).fill('block'));
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0332.js": (function(module, exports, require, globalThis) {
/* IMG_0332.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0332',
    img_ids: ['IMG_0332'],
    strategy: 'STD',
    defaultParams: { leftName: '기범', leftCards: [6, 7], rightName: '영수', rightCards: [9, 5] },
    variationParams: { leftName: '민수', leftCards: [8, 4], rightName: '지영', rightCards: [7, 8] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 310, h = 120;
      let body = '';
      function drawPair(x0, name, cards, c1, c2) {
        let s = '';
        s += `<rect x="${x0}" y="14" width="34" height="44" rx="4" fill="${c1}" stroke="#9CA3AF" stroke-width="1.3"/>`;
        s += PT.text(x0 + 17, 36, String(cards[0]), { fontSize: 22, weight: '700' });
        s += `<rect x="${x0 + 44}" y="14" width="34" height="44" rx="4" fill="${c2}" stroke="#9CA3AF" stroke-width="1.3"/>`;
        s += PT.text(x0 + 61, 36, String(cards[1]), { fontSize: 22, weight: '700' });
        s += PT.text(x0 + 39, 86, '<' + name + '>', { fontSize: 16, weight: '600' });
        return s;
      }
      body += drawPair(28, p.leftName, p.leftCards, '#FBCFE8', '#FED7AA');
      body += drawPair(200, p.rightName, p.rightCards, '#FEF08A', '#DDD6FE');
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0333.js": (function(module, exports, require, globalThis) {
/* IMG_0333.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0333',
    img_ids: ['IMG_0333'],
    strategy: 'STD',
    defaultParams: { total: 15, sub: 9 },
    variationParams: { total: 14, sub: 8 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 300, h = 95;
      const cs = 24;
      const rightCount = p.total - 10;
      const leftSub = p.sub - rightCount;
      let body = '';
      body += PT.drawTenFrame(18, 22, cs, Array(10).fill('G'));
      body += PT.drawTenFrame(162, 22, cs, Array(rightCount).fill('G'));
      // 왼쪽 아래줄에서 leftSub개 빨간 박스
       if (leftSub > 0) {
         const bottomCount = Math.min(5, leftSub);
         const bx = 18 + (5 - bottomCount) * cs + 2;
         body += PT.drawTakeAwayBox(bx, 22 + cs + 2, bottomCount * cs - 4, cs - 4, 'down');
         const topCount = leftSub - 5;
         if (topCount > 0) {
           const tx = 18 + (5 - topCount) * cs + 2;
           body += PT.drawTakeAwayBox(tx, 22 + 2, topCount * cs - 4, cs - 4, 'down');
         }
       }
      // 오른쪽 윗줄 rightCount개 빨간 박스
       if (rightCount > 0) {
         const topCount = Math.min(5, rightCount);
         body += PT.drawTakeAwayBox(162 + 2, 22 + 2, topCount * cs - 4, cs - 4, 'up');
         const bottomCount = rightCount - 5;
         if (bottomCount > 0) {
           body += PT.drawTakeAwayBox(162 + 2, 22 + cs + 2, bottomCount * cs - 4, cs - 4, 'up');
         }
      }
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0334.js": (function(module, exports, require, globalThis) {
/* IMG_0334.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0334',
    img_ids: ['IMG_0334'],
    strategy: 'STD',
    defaultParams: { a: 9, b: 6 },
    variationParams: { a: 8, b: 7 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 310, h = 155;
      const cs = 23;
      const topL = Array(p.a).fill('W');
      const topR = Array(p.b).fill('B');
      const botL = Array(p.a).fill('W').concat(Array(10 - p.a).fill('B'));
      const botR = Array(p.a + p.b - 10).fill('B');
      let body = '';
      body += PT.drawTenFrame(20, 14, cs, topL);
      body += PT.drawTenFrame(175, 14, cs, topR);
      body += `<line x1="155" y1="68" x2="155" y2="83" stroke="#1F2937" stroke-width="2.5"/>`;
      body += `<polygon points="155,89 150,81 160,81" fill="#1F2937"/>`;
      body += PT.drawTenFrame(20, 96, cs, botL);
      body += PT.drawTenFrame(175, 96, cs, botR);
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0335.js": (function(module, exports, require, globalThis) {
/* IMG_0335.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0335',
    img_ids: ['IMG_0335'],
    strategy: 'A_테마교체',
    defaultParams: { count: 15, item: 'circleMint' },
    variationParams: { count: 14, item: 'starGold' },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 310, h = 145;
      let body = '';
      // 왼쪽 상자 (3열 x 5행)
      body += `<rect x="18" y="14" width="96" height="116" fill="#FFFFFF" stroke="#374151" stroke-width="1.6"/>`;
      body += `<rect x="22" y="18" width="88" height="108" fill="none" stroke="#9CA3AF" stroke-width="1"/>`;
      for (let i = 0; i < p.count; i++) {
        const r = Math.floor(i / 3);
        const c = i % 3;
        const cx = 37 + c * 29;
        const cy = 29 + r * 21.5;
        if (p.item === 'starGold') {
          body += PT.drawStar(cx, cy, 9, 4, '#FBBF24', '#B45309');
        } else {
          body += `<circle cx="${cx}" cy="${cy}" r="8.5" fill="#6EE7B7" stroke="#047857" stroke-width="1.2"/>`;
        }
      }
      // 오른쪽 빈 10칸 판
      body += PT.drawTenFrame(142, 42, 29, []);
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0336.js": (function(module, exports, require, globalThis) {
/* IMG_0336.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0336',
    img_ids: ['IMG_0336'],
    strategy: 'STD',
    defaultParams: { total: 13, sub: 6 },
    variationParams: { total: 14, sub: 7 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 300, h = 95;
      const cs = 24;
      const rightCount = p.total - 10;
      const leftSub = p.sub - rightCount;
      let body = '';
      body += PT.drawTenFrame(18, 22, cs, Array(10).fill('heart'));
      body += PT.drawTenFrame(162, 22, cs, Array(rightCount).fill('heart'));
      if (leftSub > 0) {
        const l2 = Math.min(5, leftSub);
        body += PT.drawTakeAwayBox(18 + (5 - l2) * cs + 2, 22 + cs + 2, l2 * cs - 4, cs - 4, 'down');
        if (leftSub > 5) {
          const l1 = leftSub - 5;
          body += PT.drawTakeAwayBox(18 + (5 - l1) * cs + 2, 22 + 2, l1 * cs - 4, cs - 4, 'up');
        }
      }
      if (rightCount > 0) {
        const r1 = Math.min(5, rightCount);
        body += PT.drawTakeAwayBox(162 + 2, 22 + 2, r1 * cs - 4, cs - 4, 'up');
        if (rightCount > 5) {
          const r2 = rightCount - 5;
          body += PT.drawTakeAwayBox(162 + 2, 22 + cs + 2, r2 * cs - 4, cs - 4, 'down');
        }
      }
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0337.js": (function(module, exports, require, globalThis) {
/* IMG_0337.js — A_테마교체 */
(function (root) {
  const tpl = {
    id: 'IMG_0337',
    img_ids: ['IMG_0337'],
    strategy: 'A_테마교체',
    defaultParams: { ok: 8, pop: 5 },
    variationParams: { ok: 9, pop: 4 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 330, h = 80;
      let body = '';
      const total = p.ok + p.pop;
      const step = Math.min(23, 300 / Math.max(1, total));
      for (let i = 0; i < p.ok; i++) {
        body += PT.drawIcon('bubble_ok', 22 + i * step, 40, 11);
      }
      for (let j = 0; j < p.pop; j++) {
        body += PT.drawIcon('bubble_pop', 22 + (p.ok + j) * step + 8, 40, 11);
      }
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0338.js": (function(module, exports, require, globalThis) {
/* IMG_0338.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0338',
    img_ids: ['IMG_0338'],
    strategy: 'STD',
    defaultParams: { total: 17, sub: 8 },
    variationParams: { total: 16, sub: 9 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 300, h = 95;
      const cs = 24;
      const x0 = 18, y0 = 22;
      const rightCount = p.total - 10;
      let body = '';
      body += PT.drawTenFrame(x0, y0, cs, Array(10).fill('tri'));
      body += PT.drawTenFrame(162, y0, cs, Array(rightCount).fill('tri'));
      // 10에서 정확히 p.sub개(위줄부터 채우거나 열 단위) 빨간 테두리
      const sub = Math.max(1, Math.min(10, p.sub));
      if (sub % 2 === 0) {
        const colsBox = sub / 2;
        body += PT.drawTakeAwayBox(x0 + 2, y0 + 2, colsBox * cs - 4, 2 * cs - 4, 'up');
      } else {
        // 홀수개: 윗줄 ceil(sub/2)칸, 아랫줄 floor(sub/2)칸을 계단형 다각형으로 감쌈
        const topC = Math.ceil(sub / 2);
        const botC = Math.floor(sub / 2);
        const pad = 2;
        const xL = x0 + pad;
        const yT = y0 + pad;
        const xTopR = x0 + topC * cs - pad;
        const xBotR = x0 + botC * cs - pad;
        const yM = y0 + cs;
        const yB = y0 + 2 * cs - pad;
        const pts = botC === 0
          ? `${xL},${yT} ${xTopR},${yT} ${xTopR},${yM - pad} ${xL},${yM - pad}`
          : `${xL},${yT} ${xTopR},${yT} ${xTopR},${yM - pad} ${xBotR},${yM - pad} ${xBotR},${yB} ${xL},${yB}`;
        body += `<polygon points="${pts}" fill="none" stroke="#EF4444" stroke-width="1.6" stroke-linejoin="round"/>`;
        const ax = (xL + xTopR) / 2;
        body += `<path d="M ${ax} ${yT} Q ${ax + 4} ${yT - 10} ${ax + 12} ${yT - 13}" fill="none" stroke="#EF4444" stroke-width="1.6"/>`;
        body += `<polygon points="${ax + 14},${yT - 14} ${ax + 7},${yT - 15} ${ax + 10},${yT - 9}" fill="#EF4444"/>`;
      }
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0339.js": (function(module, exports, require, globalThis) {
/* IMG_0339.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0339',
    img_ids: ['IMG_0339'],
    strategy: 'STD',
    defaultParams: { boxes: [{ start: 14, op: '-7' }, { start: 12, op: '-4' }] },
    variationParams: { boxes: [{ start: 15, op: '-8' }, { start: 13, op: '-6' }] },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 300, h = 115;
      let body = '';
      p.boxes.forEach((b, idx) => {
        const x0 = 26 + idx * 145;
        // 상자 본체
        body += `<rect x="${x0}" y="30" width="90" height="44" fill="#FFFFFF" stroke="#374151" stroke-width="1.3"/>`;
        body += PT.text(x0 + 45, 52, b.op, { fontSize: 15, weight: '600' });
        // 위쪽 입력 깔때기 + 수
        body += `<polyline points="${x0 + 10},16 ${x0 + 18},30 ${x0 + 30},30 ${x0 + 38},16" fill="#FFFFFF" stroke="#374151" stroke-width="1.2"/>`;
        body += `<line x1="${x0 + 19}" y1="30" x2="${x0 + 29}" y2="30" stroke="#FFFFFF" stroke-width="2.5"/>`;
        body += PT.text(x0 + 24, 10, String(b.start), { fontSize: 13, weight: '600' });
        body += `<line x1="${x0 + 24}" y1="18" x2="${x0 + 24}" y2="27" stroke="#374151" stroke-width="1.1"/>`;
        body += `<polygon points="${x0 + 24},29 ${x0 + 21},24 ${x0 + 27},24" fill="#374151"/>`;
        // 아래쪽 출력 깔때기 + 빈칸
        body += `<polyline points="${x0 + 56},74 ${x0 + 62},86 ${x0 + 76},86 ${x0 + 82},74" fill="#FFFFFF" stroke="#374151" stroke-width="1.2"/>`;
        body += `<line x1="${x0 + 63}" y1="74" x2="${x0 + 75}" y2="74" stroke="#FFFFFF" stroke-width="2.5"/>`;
        body += `<line x1="${x0 + 69}" y1="76" x2="${x0 + 69}" y2="84" stroke="#374151" stroke-width="1.1"/>`;
        body += `<polygon points="${x0 + 69},86 ${x0 + 66},81 ${x0 + 72},81" fill="#374151"/>`;
        body += `<rect x="${x0 + 54}" y="87" width="30" height="18" fill="#FFFFFF" stroke="#374151" stroke-width="1.2"/>`;
      });
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
    "b6/IMG_0340.js": (function(module, exports, require, globalThis) {
/* IMG_0340.js — STD */
(function (root) {
  const tpl = {
    id: 'IMG_0340',
    img_ids: ['IMG_0340'],
    strategy: 'STD',
    defaultParams: { total: 13, sub: 4 },
    variationParams: { total: 15, sub: 6 },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const w = 300, h = 95;
      const cs = 24;
      const rightCount = p.total - 10;
      const leftSub = p.sub - rightCount;
      let body = '';
      body += PT.drawTenFrame(18, 22, cs, Array(10).fill('block'));
      body += PT.drawTenFrame(162, 22, cs, Array(rightCount).fill('block'));
       if (leftSub > 0) {
         const bottomCount = Math.min(5, leftSub);
         const bx = 18 + (5 - bottomCount) * cs + 2;
         body += PT.drawTakeAwayBox(bx, 22 + cs + 2, bottomCount * cs - 4, cs - 4, 'down');
         const topCount = leftSub - 5;
         if (topCount > 0) {
           const tx = 18 + (5 - topCount) * cs + 2;
           body += PT.drawTakeAwayBox(tx, 22 + 2, topCount * cs - 4, cs - 4, 'down');
         }
       }
       if (rightCount > 0) {
         const topCount = Math.min(5, rightCount);
         body += PT.drawTakeAwayBox(162 + 2, 22 + 2, topCount * cs - 4, cs - 4, 'up');
         const bottomCount = rightCount - 5;
         if (bottomCount > 0) {
           body += PT.drawTakeAwayBox(162 + 2, 22 + cs + 2, bottomCount * cs - 4, cs - 4, 'up');
         }
      }
      return PT.svgWrap(w, h, body);
    }
  };
  if (typeof module === 'object' && module && module.exports) module.exports = tpl;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || Object.create(null);
    root.PT_TEMPLATES[tpl.id] = tpl;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);

}),
  };
  function loadBatch(prefix) {
    const cache = Object.create(null);
    const sandboxGlobal = Object.create(typeof globalThis !== 'undefined' ? globalThis : {});
    function localRequire(req) {
      const clean = req.replace(/^\.\//, '');
      const key = prefix + '/' + clean;
      if (cache[key]) return cache[key].exports;
      const fn = MODULES[key];
      if (!fn) throw new Error('Missing bundled module: ' + key);
      const m = { exports: {} };
      cache[key] = m;
      fn(m, m.exports, localRequire, sandboxGlobal);
      return m.exports;
    }
    return localRequire('./index.js');
  }
  const b4 = loadBatch('b4');
  const b5 = loadBatch('b5');
  const b6 = loadBatch('b6');
  const byId = Object.create(null);
  const byImgId = Object.create(null);
  function register(mod, batchName) {
    const arr = Array.isArray(mod.templates) ? mod.templates : Object.values(mod.templates);
    for (const tpl of arr) {
      const entry = { id: tpl.id, batch: batchName, tpl, PT: mod.PT };
      byId[tpl.id] = entry;
      const ids = tpl.img_ids || [tpl.id.replace(/^TPL_/, '')];
      for (const imgId of ids) {
        byImgId[imgId] = entry;
        byId['TPL_' + imgId] = entry;
      }
    }
  }
  register(b4, 'b4');
  register(b5, 'b5');
  register(b6, 'b6');
  function getEntry(id) {
    return byId[id] || byImgId[id] || null;
  }
  function renderTemplate(id, params) {
    const e = getEntry(id);
    if (!e) throw new Error('Unknown template: ' + id);
    const merged = params ? Object.assign({}, e.tpl.defaultParams, params) : e.tpl.defaultParams;
    return e.tpl.render(merged, e.PT);
  }
  function getTemplate(id) {
    const e = getEntry(id);
    return e ? e.tpl : null;
  }
  function listTemplateIds() {
    return Object.keys(byId).filter(k => k.startsWith('TPL_') && byId[k].id === k);
  }
  return { b4, b5, b6, renderTemplate, getTemplate, listTemplateIds };
});

;
/* Shared Deterministic PRNG, Korean Grammar, Choice Builder & SVG Combiner (UMD) */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.PRNG_UTILS = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function () {
  'use strict';

  const CIRCLES = ['①', '②', '③', '④', '⑤'];
  const NAMES = ['민준', '서연', '지호', '하윤', '도윤', '수아', '예준', '지아', '시우', '서윤', '유준', '채원', '현우', '지유'];
  const ITEMS_FRUIT = ['사과', '배', '귤', '복숭아', '딸기', '참외', '자두', '감'];
  const ITEMS_STATIONERY = ['연필', '지우개', '색연필', '공책', '자', '크레파스'];
  const ITEMS_SNACK = ['사탕', '초콜릿', '과자', '쿠키', '젤리', '빵'];
  const ITEMS_TOY = ['구슬', '블록', '딱지', '공', '인형', '자동차'];

  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function createRng(seed, salt) {
    let s = (typeof seed === 'number' ? seed : hashString(String(seed || 1))) >>> 0;
    if (salt) s = (s ^ hashString(String(salt))) >>> 0;
    if (s === 0) s = 0x9e3779b9;
    function next() {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    return {
      next,
      int(min, max) {
        if (max <= min) return min;
        return min + Math.floor(next() * (max - min + 1));
      },
      pick(arr) {
        return arr[Math.floor(next() * arr.length)];
      },
      bool(p = 0.5) {
        return next() < p;
      },
      shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          const tmp = a[i];
          a[i] = a[j];
          a[j] = tmp;
        }
        return a;
      },
      sample(arr, n) {
        return this.shuffle(arr).slice(0, n);
      },
    };
  }

  function hasBatchim(word) {
    if (!word) return false;
    const s = String(word).trim().replace(/[)"'》」』\]]+$/, '');
    if (!s) return false;
    const last = s[s.length - 1];
    const code = last.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      return (code - 0xac00) % 28 !== 0;
    }
    if (last >= '0' && last <= '9') {
      // 0(영),1(일),3(삼),6(육),7(칠),8(팔) have batchim; 2(이),4(사),5(오),9(구) do not.
      // Exception: multi-digit ending in 0 like 10, 20, 30... -> 십 (has batchim), 100 -> 백 (has batchim)
      return '013678'.includes(last);
    }
    return false;
  }

  function isRieulBatchim(word) {
    const s = String(word).trim();
    if (!s) return false;
    const last = s[s.length - 1];
    const code = last.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      return (code - 0xac00) % 28 === 8;
    }
    return '178'.includes(last);
  }

  function josa(word, pair) {
    const [withB, withoutB] = pair.split('/');
    if (pair === '으로/로') {
      return (!hasBatchim(word) || isRieulBatchim(word)) ? word + '로' : word + '으로';
    }
    return hasBatchim(word) ? word + withB : word + withoutB;
  }

  const SINO_ONES = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const NATIVE_TENS = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];
  const NATIVE_ONES = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];

  function numToSino(n) {
    if (n === 0) return '영';
    if (n === 100) return '백';
    const t = Math.floor(n / 10);
    const o = n % 10;
    let res = '';
    if (t === 1) res += '십';
    else if (t > 1) res += SINO_ONES[t] + '십';
    if (o > 0) res += SINO_ONES[o];
    return res;
  }

  function numToNative(n) {
    if (n === 0) return '영';
    const t = Math.floor(n / 10);
    const o = n % 10;
    return NATIVE_TENS[t] + NATIVE_ONES[o];
  }

  function normalizeChoiceKey(val) {
    const s = String(val).trim().replace(/\s+/g, ' ');
    // If pure arithmetic expression like "3 + 5", keep string; if numeric string, canonicalize number
    if (/^-?\d+$/.test(s)) return 'NUM:' + Number(s);
    return 'STR:' + s;
  }

  function buildChoices(correctVal, candidateDistractors, rng, fallbackFn) {
    const correctStr = String(correctVal).trim();
    const seen = new Set([normalizeChoiceKey(correctStr)]);
    const picked = [];
    for (const d of candidateDistractors) {
      if (d === null || d === undefined) continue;
      const ds = String(d).trim();
      if (!ds) continue;
      const k = normalizeChoiceKey(ds);
      if (!seen.has(k)) {
        seen.add(k);
        picked.push(ds);
        if (picked.length === 4) break;
      }
    }
    let guard = 0;
    while (picked.length < 4 && guard < 100) {
      guard++;
      let cand;
      if (fallbackFn) {
        cand = fallbackFn(guard);
      } else if (/^\d+$/.test(correctStr)) {
        const base = Number(correctStr);
        const delta = (guard % 2 === 0 ? 1 : -1) * Math.ceil(guard / 2);
        cand = base + delta >= 0 ? String(base + delta) : String(base + guard + 5);
      } else if (/\d+/.test(correctStr)) {
        const matches = [...correctStr.matchAll(/\d+/g)];
        const m = matches[(guard - 1) % matches.length];
        const step = Math.ceil(guard / matches.length);
        const delta = (step % 2 === 1 ? 1 : -1) * Math.ceil(step / 2);
        const origNum = Number(m[0]);
        const newNum = origNum + delta >= 0 ? origNum + delta : origNum + step + 2;
        cand = correctStr.slice(0, m.index) + String(newNum) + correctStr.slice(m.index + m[0].length);
      } else {
        cand = correctStr + ' (' + guard + ')';
      }
      const cs = String(cand).trim();
      const k = normalizeChoiceKey(cs);
      if (cs && !seen.has(k)) {
        seen.add(k);
        picked.push(cs);
      }
    }
    const all = rng.shuffle([correctStr, ...picked.slice(0, 4)]);
    const idx = all.indexOf(correctStr);
    return {
      choices: all,
      answer: CIRCLES[idx],
      answerIndex: idx,
      answerValue: correctStr,
    };
  }

  function parseViewBox(svgStr) {
    const m = /viewBox="([^"]+)"/.exec(svgStr);
    if (m) {
      const parts = m[1].trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && parts.every(Number.isFinite)) {
        return { x: parts[0], y: parts[1], w: parts[2], h: parts[3] };
      }
    }
    return { x: 0, y: 0, w: 200, h: 150 };
  }

  function extractSvgInner(svgStr) {
    const openEnd = svgStr.indexOf('>');
    const closeStart = svgStr.lastIndexOf('</svg>');
    if (openEnd === -1 || closeStart === -1) return svgStr;
    return svgStr.slice(openEnd + 1, closeStart);
  }

  function combineSvgs(svgList, opts = {}) {
    const cols = opts.cols || Math.min(svgList.length, 3);
    const cellW = opts.cellW || 170;
    const cellH = opts.cellH || 130;
    const pad = opts.pad || 12;
    const labelH = opts.labels ? 22 : 0;
    const rows = Math.ceil(svgList.length / cols);
    const totalW = cols * cellW + (cols + 1) * pad;
    const totalH = rows * (cellH + labelH) + (rows + 1) * pad;
    let body = `<rect x="0" y="0" width="${totalW}" height="${totalH}" fill="#ffffff" rx="8"/>`;
    svgList.forEach((svgStr, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const x = pad + c * (cellW + pad);
      const y = pad + r * (cellH + labelH + pad);
      const vb = parseViewBox(svgStr);
      const inner = extractSvgInner(svgStr);
      if (opts.labels && opts.labels[idx]) {
        body += `<text x="${x + cellW / 2}" y="${y + 15}" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#1e293b">${opts.labels[idx]}</text>`;
      }
      body += `<rect x="${x}" y="${y + labelH}" width="${cellW}" height="${cellH}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" rx="6"/>`;
      body += `<svg x="${x + 4}" y="${y + labelH + 4}" width="${cellW - 8}" height="${cellH - 8}" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}">${body}</svg>`;
  }

  function assignDifficulty(origDiff, idxInUnit, hasFigure, isTransformed) {
    // Map 하 -> 1..3, 중 -> 4..6, 상 -> 7..9 smoothly
    const base = origDiff === '하' ? 1 : origDiff === '중' ? 4 : 7;
    const offset = (idxInUnit + (hasFigure ? 1 : 0) + (isTransformed ? 1 : 0)) % 3;
    return base + offset;
  }

  return {
    CIRCLES,
    NAMES,
    ITEMS_FRUIT,
    ITEMS_STATIONERY,
    ITEMS_SNACK,
    ITEMS_TOY,
    createRng,
    josa,
    numToSino,
    numToNative,
    buildChoices,
    combineSvgs,
    assignDifficulty,
  };
});

;
/* Grade 1 Semester 2 - Unit 1 (100까지의 수) Dynamic Generators (55 items) */
(function (root, factory) {
  const PT = (typeof require === 'function') ? require('./pt_bundle.js') : root.PT_BUNDLE;
  const U = (typeof require === 'function') ? require('./prng_utils.js') : root.PRNG_UTILS;
  const api = factory(PT, U);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.UNIT1_GENERATORS = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (PT, U) {
  'use strict';

  const UNIT = '1단원';
  const render = (id, params) => PT.renderTemplate(id, params);

  function def(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed = 1) {
        const rng = U.createRng(seed, sourceId);
        const r = fn(rng);
        return {
          stem: r.stem,
          choices: r.choices || [],
          answer: String(r.answer),
          answerType: r.answerType,
          solution: r.solution,
          svg: r.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: r.params || {},
        };
      },
    };
  }

  const GENERATORS = [
    // 01. 1-2_1단원_기본1_Q01 (하 -> 1) TPL_IMG_0179
    def('1-2_1단원_기본1_Q01', 1, (rng) => {
      const count = rng.int(5, 9);
      const color = rng.pick(['#f472b6', '#60a5fa', '#34d399', '#fbbf24']);
      const total = count * 10;
      const svg = render('TPL_IMG_0179', { count, label: '10', color });
      return {
        stem: `그림을 보고 10개씩 묶음이 모두 몇 개인지 세어 전체 수를 쓰세요.`,
        answerType: 'short',
        answer: String(total),
        solution: `10개씩 묶음이 ${count}개이므로 전체 수는 ${total}입니다.`,
        svg,
        params: { count, color, total },
      };
    }),

    // 02. 1-2_1단원_기본1_Q03 (하 -> 1) 몇십 순서
    def('1-2_1단원_기본1_Q03', 1, (rng) => {
      const start = rng.pick([20, 30, 40, 50]);
      const blankIdx = rng.int(1, 3);
      const seq = [0, 1, 2, 3, 4].map(i => start + i * 10);
      const ans = seq[blankIdx];
      const disp = seq.map((v, i) => (i === blankIdx ? '□' : String(v))).join(' - ');
      const c = U.buildChoices(String(ans), [ans - 10, ans + 10, ans - 20, ans + 20, 10, 90].filter(v => v >= 10 && v <= 90), rng);
      return {
        stem: `수의 순서에 맞게 □ 안에 들어갈 알맞은 수는 얼마인가요?\n[ ${disp} ]`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `10씩 커지는 수의 순서이므로 □ 안에 들어갈 수는 ${ans}입니다. 따라서 정답은 ${c.answer}입니다.`,
        params: { start, blankIdx, ans },
      };
    }),

    // 03. 1-2_1단원_기본1_Q04 (중 -> 4) TPL_IMG_0180 (A_테마교체: 장미 -> 튤립/별)
    def('1-2_1단원_기본1_Q04', 4, (rng) => {
      const tens = rng.int(5, 7);
      const ones = rng.int(2, 8);
      const count = tens * 10 + ones;
      const theme = rng.pick([
        { item: 'tulip', name: '튤립', color: '#f59e0b' },
        { item: 'star', name: '별 스티커', color: '#3b82f6' },
      ]);
      const svg = render('TPL_IMG_0180', { mode: 'single', count, cols: 10, item: theme.item, color: theme.color, radius: 10 });
      const ans = `${tens}개, ${ones}개`;
      const c = U.buildChoices(ans, [
        `${ones}개, ${tens}개`,
        `${tens}개, ${ones + 1 <= 9 ? ones + 1 : ones - 1}개`,
        `${tens - 1}개, ${ones}개`,
        `${tens + 1}개, ${ones}개`,
      ], rng);
      return {
        stem: `그림의 ${U.josa(theme.name, '을/를')} 세어 10개씩 묶음과 낱개의 수를 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `10개씩 ${tens}줄과 낱개 ${ones}개이므로 10개씩 묶음 ${tens}개와 낱개 ${ones}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { tens, ones, count, theme: theme.item },
      };
    }),

    // 04. 1-2_1단원_기본1_Q05 (중 -> 4) TPL_IMG_0180 (A_테마교체: 장미 -> 튤립/별)
    def('1-2_1단원_기본1_Q05', 4, (rng) => {
      const tens = rng.int(5, 7);
      const ones = rng.int(2, 8);
      const count = tens * 10 + ones;
      const theme = rng.pick([
        { item: 'tulip', name: '튤립', unit: '송이', color: '#f59e0b' },
        { item: 'star', name: '별', unit: '개', color: '#3b82f6' },
      ]);
      const svg = render('TPL_IMG_0180', { mode: 'single', count, cols: 10, item: theme.item, color: theme.color, radius: 10 });
      const c = U.buildChoices(`${count}${theme.unit}`, [
        `${tens * 10}${theme.unit}`,
        `${count + 4}${theme.unit}`,
        `${count - 2}${theme.unit}`,
        `${(tens + 1) * 10 + ones}${theme.unit}`,
      ], rng);
      return {
        stem: `그림의 ${U.josa(theme.name, '은/는')} 모두 몇 ${theme.unit}일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `10개씩 묶음 ${tens}개와 낱개 ${ones}개이므로 모두 ${count}${theme.unit}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { tens, ones, count, theme: theme.item },
      };
    }),

    // 05. 1-2_1단원_기본1_Q06 (중 -> 5) TPL_IMG_0181
    def('1-2_1단원_기본1_Q06', 5, (rng) => {
      const tens = rng.int(5, 9);
      const ones = rng.int(1, 9);
      const n = tens * 10 + ones;
      const color = rng.pick(['#2563eb', '#0ea5e9', '#10b981']);
      const svg = render('TPL_IMG_0181', { mode: 'single', tens, ones, color });
      const correct = `${U.numToSino(n)}, ${U.numToNative(n)}`;
      const swap = ones * 10 + tens;
      const alt1 = n + (ones < 9 ? 1 : -1);
      const alt2 = n + (tens < 9 ? 10 : -10);
      const c = U.buildChoices(correct, [
        `${U.numToSino(swap)}, ${U.numToNative(swap)}`,
        `${U.numToSino(alt1)}, ${U.numToNative(alt1)}`,
        `${U.numToSino(alt2)}, ${U.numToNative(alt2)}`,
        `${U.numToSino(tens * 10)}${U.numToNative(ones)}, ${U.numToNative(tens * 10)}${U.numToSino(ones)}`,
        `${U.numToSino(n + (ones > 1 ? -1 : 2))}, ${U.numToNative(n + (ones > 1 ? -1 : 2))}`,
      ], rng);
      return {
        stem: `수 모형이 나타내는 수를 두 가지 방법으로 바르게 읽은 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `십 모형 ${tens}개와 일 모형 ${ones}개이므로 ${n}이며, '${U.numToSino(n)}' 또는 '${U.numToNative(n)}'이라고 읽습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { tens, ones, n },
      };
    }),

    // 06. 1-2_1단원_기본1_Q07 (하 -> 2)
    def('1-2_1단원_기본1_Q07', 2, (rng) => {
      const tens = rng.int(5, 9);
      const ones = rng.int(1, 9);
      const n = tens * 10 + ones;
      const c = U.buildChoices(String(n), [
        String(tens + ones),
        String(ones * 10),
        String(ones * 10 + tens),
        String(tens * 10),
      ], rng);
      return {
        stem: `10개씩 묶음 ${tens}개와 낱개 ${ones}개가 나타내는 수는 얼마인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `10개씩 묶음 ${tens}개는 ${tens * 10}, 낱개 ${ones}개는 ${ones}이므로 나타내는 수는 ${n}입니다. 정답은 ${c.answer}입니다.`,
        params: { tens, ones, n },
      };
    }),

    // 07. 1-2_1단원_기본1_Q08 (중 -> 5)
    def('1-2_1단원_기본1_Q08', 5, (rng) => {
      const tensList = rng.sample([5, 6, 7, 8, 9], 5);
      const nums = tensList.map(t => t * 10 + rng.int(1, 9));
      const good = nums[0];
      const useNative = rng.bool();
      const correctStr = `${good} - ${useNative ? U.numToNative(good) : U.numToSino(good)}`;
      const wrongs = nums.slice(1).map((v, i) => {
        const t = Math.floor(v / 10), o = v % 10;
        if (i % 2 === 0) return `${v} - ${U.numToNative(t * 10)}${U.numToSino(o)}`;
        return `${v} - ${U.numToSino(t * 10)}${U.numToNative(o)}`;
      });
      const c = U.buildChoices(correctStr, wrongs, rng);
      return {
        stem: `수를 바르게 읽은 것은 어느 것일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${good}은 '${U.numToSino(good)}' 또는 '${U.numToNative(good)}'으로 읽습니다. 따라서 바르게 읽은 것은 ${c.answer}입니다.`,
        params: { good, useNative },
      };
    }),

    // 08. 1-2_1단원_기본1_Q09 (상 -> 7) 서술형->단답전환
    def('1-2_1단원_기본1_Q09', 7, (rng) => {
      const name = rng.pick(U.NAMES);
      const item = rng.pick(['풍선', '구슬', '사탕', '스티커']);
      const bags = rng.int(5, 8);
      const loose = rng.int(11, 18);
      const total = bags * 10 + loose;
      return {
        stem: `${U.josa(name, '은/는')} ${U.josa(item, '을/를')} 10개씩 ${bags}봉지와 낱개 ${loose}개를 가지고 있습니다. ${U.josa(name, '이/가')} 가진 ${U.josa(item, '은/는')} 모두 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(total),
        solution: `낱개 ${loose}개는 10개씩 1봉지와 낱개 ${loose - 10}개이므로 10개씩 묶음이 모두 ${bags + 1}봉지, 낱개가 ${loose - 10}개입니다. 따라서 모두 ${total}개입니다.`,
        params: { name, item, bags, loose, total },
      };
    }),

    // 09. 1-2_1단원_기본1_Q10 (중 -> 4)
    def('1-2_1단원_기본1_Q10', 4, (rng) => {
      const n = rng.int(52, 98);
      const ans = `${n - 1}, ${n + 1}`;
      const c = U.buildChoices(ans, [
        `${n - 10}, ${n + 10}`,
        `${n + 1}, ${n - 1}`,
        `${n - 2}, ${n + 1}`,
        `${n - 1}, ${n + 2}`,
      ], rng);
      return {
        stem: `${n}보다 1 작은 수와 1 큰 수를 차례로 바르게 쓴 것은 어느 것일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${n}보다 1 작은 수는 ${n - 1}, 1 큰 수는 ${n + 1}입니다. 정답은 ${c.answer}입니다.`,
        params: { n },
      };
    }),

    // 10. 1-2_1단원_기본1_Q11 (중 -> 5) 다중빈칸->객관식
    def('1-2_1단원_기본1_Q11', 5, (rng) => {
      const a = rng.int(55, 78);
      const b = rng.int(81, 95);
      const ans = `${a + 1}, ${b + 1}`;
      const c = U.buildChoices(ans, [
        `${a - 1}, ${b + 1}`,
        `${a + 1}, ${b - 1}`,
        `${a + 2}, ${b + 1}`,
        `${a + 1}, ${b + 2}`,
      ], rng);
      return {
        stem: `수의 순서에 맞게 ㉠과 ㉡에 들어갈 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n(가) ${a} - ㉠ - ${a + 2}\n(나) ${b} - ㉡ - ${b + 2}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${a}와 ${a + 2} 사이의 수 ㉠은 ${a + 1}, ${b}와 ${b + 2} 사이의 수 ㉡은 ${b + 1}입니다. 정답은 ${c.answer}입니다.`,
        params: { a, b },
      };
    }),

    // 11. 1-2_1단원_기본1_Q12 (하 -> 2)
    def('1-2_1단원_기본1_Q12', 2, (rng) => {
      const mode = rng.pick([
        { stem: '99보다 1 큰 수를 숫자로 쓰세요.', ans: '100', sol: '99보다 1 큰 수는 100입니다.' },
        { stem: '99보다 1 큰 수를 한글로 어떻게 읽나요?', ans: '백', sol: '99보다 1 큰 수는 100이고, 백이라고 읽습니다.' },
        { stem: '90보다 10 큰 수를 숫자로 쓰세요.', ans: '100', sol: '90보다 10 큰 수는 100입니다.' },
      ]);
      return {
        stem: mode.stem,
        answerType: 'short',
        answer: mode.ans,
        solution: mode.sol,
        params: { mode: mode.ans },
      };
    }),

    // 12. 1-2_1단원_기본1_Q13 (중 -> 4)
    def('1-2_1단원_기본1_Q13', 4, (rng) => {
      const mid = rng.int(53, 97);
      const c = U.buildChoices(String(mid), [mid - 2, mid + 2, mid + 4, mid - 1, mid + 10].filter(v => v >= 50 && v <= 99), rng);
      return {
        stem: `□ 안에 알맞은 수는 얼마인가요?\n[ ${U.josa(mid - 1, '과/와')} ${mid + 1} 사이에 있는 수는 □입니다. ]`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(mid - 1, '과/와')} ${mid + 1} 사이에 있는 수는 ${mid}입니다. 정답은 ${c.answer}입니다.`,
        params: { mid },
      };
    }),

    // 13. 1-2_1단원_기본1_Q14 (상 -> 8) 서술형->단답
    def('1-2_1단원_기본1_Q14', 8, (rng) => {
      const low = rng.int(65, 82);
      const high = low + rng.int(7, 10);
      const insideCount = rng.int(2, 4);
      const inside = rng.sample(Array.from({ length: high - low - 1 }, (_, i) => low + 1 + i), insideCount);
      const outside = [low - rng.int(3, 9), high + rng.int(2, 6)].filter(v => v <= 99);
      const cards = rng.shuffle([low, high, ...inside, ...outside]);
      return {
        stem: `주어진 수 중에서 ${U.josa(low, '과/와')} ${high} 사이에 있는 수는 모두 몇 개인지 수만 쓰세요.\n[ ${cards.join('   ')} ]`,
        answerType: 'short',
        answer: String(insideCount),
        solution: `수를 작은 수부터 차례로 쓰면 ${cards.slice().sort((a, b) => a - b).join(', ')}입니다. ${U.josa(low, '과/와')} ${high} 사이에 있는 수는 ${inside.slice().sort((a, b) => a - b).join(', ')}로 모두 ${insideCount}개입니다.`,
        params: { low, high, cards, insideCount },
      };
    }),

    // 14. 1-2_1단원_기본1_Q15 (중 -> 5) TPL_IMG_0182
    def('1-2_1단원_기본1_Q15', 5, (rng) => {
      let lt = rng.int(5, 8), lo = rng.int(1, 9);
      let rt = rng.int(5, 8), ro = rng.int(1, 9);
      let L = lt * 10 + lo, R = rt * 10 + ro;
      if (L === R) { rt = lt < 8 ? lt + 1 : lt - 1; R = rt * 10 + ro; }
      const color = rng.pick(['#2563eb', '#0284c7', '#16a34a']);
      const svg = render('TPL_IMG_0182', { mode: 'pair', left: { tens: lt, ones: lo }, right: { tens: rt, ones: ro }, color });
      const askSmall = rng.bool();
      const target = askSmall ? Math.min(L, R) : Math.max(L, R);
      return {
        stem: `그림의 두 수 모형이 나타내는 수를 각각 구하고, 더 ${askSmall ? '작은' : '큰'} 수를 쓰세요.`,
        answerType: 'short',
        answer: String(target),
        solution: `왼쪽은 ${L}, 오른쪽은 ${R}입니다. 두 수를 비교하면 더 ${askSmall ? '작은' : '큰'} 수는 ${target}입니다.`,
        svg,
        params: { L, R, askSmall, target },
      };
    }),

    // 15. 1-2_1단원_기본1_Q16 (중 -> 4)
    def('1-2_1단원_기본1_Q16', 4, (rng) => {
      const a = rng.int(51, 95);
      let b = rng.int(51, 95);
      if (a === b) b = a < 95 ? a + 3 : a - 3;
      const ans = a > b ? '큽니다' : '작습니다';
      return {
        stem: `두 수의 크기를 비교하여 빈칸에 알맞은 말('큽니다' 또는 '작습니다')을 쓰세요.\n${U.josa(a, '은/는')} ${b}보다 (      ).`,
        answerType: 'short',
        answer: ans,
        solution: `${U.josa(a, '과/와')} ${b}의 크기를 비교하면 ${a} ${a > b ? '>' : '<'} ${b}이므로 ${ans}.`,
        params: { a, b, ans },
      };
    }),

    // 16. 1-2_1단원_기본1_Q17 (중 -> 6) TPL_IMG_0183 (C_동형오리지널: 토끼 -> 로봇/부엉이)
    def('1-2_1단원_기본1_Q17', 6, (rng) => {
      const base = rng.int(65, 84);
      const mascotInfo = rng.pick([
        { mascot: 'robot', name: '로봇', accent: '#3b82f6' },
        { mascot: 'owl', name: '부엉이', accent: '#10b981' },
      ]);
      const svg = render('TPL_IMG_0183', { num: base, mascot: mascotInfo.mascot, accent: mascotInfo.accent });
      const biggerCnt = rng.int(2, 4);
      const bigger = rng.sample(Array.from({ length: 99 - base }, (_, i) => base + 1 + i), biggerCnt);
      const smaller = rng.sample(Array.from({ length: base - 50 }, (_, i) => 50 + i), 6 - biggerCnt);
      const cards = rng.shuffle([...bigger, ...smaller]);
      const ansStr = bigger.slice().sort((a, b) => a - b).join(', ');
      const c = U.buildChoices(ansStr, [
        smaller.slice().sort((a, b) => a - b).join(', '),
        [...bigger.slice(0, biggerCnt - 1), smaller[0]].sort((a, b) => a - b).join(', '),
        [...bigger, smaller[0]].sort((a, b) => a - b).join(', '),
        [base, ...bigger.slice(0, biggerCnt - 1)].sort((a, b) => a - b).join(', '),
      ], rng);
      return {
        stem: `${U.josa(mascotInfo.name, '이/가')} 들고 있는 숫자 카드의 수보다 큰 수를 모두 바르게 고른 것은 어느 것인가요?\n[ ${cards.join('   ')} ]`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(mascotInfo.name, '이/가')} 들고 있는 수는 ${base}입니다. ${base}보다 큰 수는 ${ansStr}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { base, mascot: mascotInfo.mascot, cards, bigger },
      };
    }),

    // 17. 1-2_1단원_기본1_Q18 (상 -> 7) TPL_IMG_0184 (C_동형오리지널)
    def('1-2_1단원_기본1_Q18', 7, (rng) => {
      const name = rng.pick(['준호', '민준', '서연', '지호']);
      const ageA = rng.int(65, 88);
      let ageB = rng.int(65, 88);
      if (ageA === ageB) ageB = ageA < 85 ? ageA + 4 : ageA - 4;
      const svg = render('TPL_IMG_0184', {
        speakers: [{
          name,
          role: name === '서연' ? 'girl' : 'boy',
          shirt: rng.pick(['#3b82f6', '#10b981', '#ec4899']),
          text: `우리 할아버지는 연세가 ${U.numToNative(ageA)}이시고\n우리 할머니는 연세가 ${U.numToNative(ageB)}이셔.`,
        }],
      });
      const ans = ageA > ageB ? '할아버지' : '할머니';
      return {
        stem: `${name}의 할아버지와 할머니 중에서 연세가 더 많은 분은 누구인지 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `할아버지는 ${ageA}세, 할머니는 ${ageB}세이므로 연세가 더 많은 분은 ${ans}입니다.`,
        svg,
        params: { name, ageA, ageB, ans },
      };
    }),

    // 18. 1-2_1단원_기본1_Q19 (하 -> 1)
    def('1-2_1단원_기본1_Q19', 1, (rng) => {
      const isEven = rng.bool();
      const nums = isEven ? '2, 4, 6, 8, 10' : '1, 3, 5, 7, 9';
      const ans = isEven ? '짝수' : '홀수';
      return {
        stem: `빈칸에 알맞은 말('짝수' 또는 '홀수')을 쓰세요.\n${nums}과 같이 둘씩 짝을 지을 수 ${isEven ? '있는' : '없는'} 수를 (      )라고 합니다.`,
        answerType: 'short',
        answer: ans,
        solution: `둘씩 짝을 지을 수 ${isEven ? '있는' : '없는'} 수를 ${ans}라고 합니다.`,
        params: { isEven, ans },
      };
    }),

    // 19. 1-2_1단원_기본1_Q20 (중 -> 5) TPL_IMG_0185 (A_테마교체: 감 -> 레몬/사탕)
    def('1-2_1단원_기본1_Q20', 5, (rng) => {
      const count = rng.int(11, 20);
      const theme = rng.pick([
        { item: 'lemon', name: '레몬', color: '#facc15' },
        { item: 'candy', name: '사탕', color: '#ec4899' },
      ]);
      const svg = render('TPL_IMG_0185', { mode: 'single', count, cols: 7, item: theme.item, color: theme.color, radius: 13 });
      const parity = count % 2 === 0 ? '짝수' : '홀수';
      const other = count % 2 === 0 ? '홀수' : '짝수';
      const correct = `${count}, ${parity}`;
      const c = U.buildChoices(correct, [
        `${count}, ${other}`,
        `${count + 2}, ${parity}`,
        `${count + 1}, ${other}`,
        `${count - 2}, ${parity}`,
      ], rng);
      return {
        stem: `그림 속 ${theme.name}의 수와 짝수, 홀수를 바르게 말한 것은 어느 것일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(theme.name, '은/는')} 모두 ${count}개이고, 둘씩 짝을 지을 수 ${count % 2 === 0 ? '있으므로 짝수' : '없으므로 홀수'}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { count, theme: theme.item, parity },
      };
    }),

    // 20. 1-2_1단원_기본2_Q01 (하 -> 2) TPL_IMG_0186
    def('1-2_1단원_기본2_Q01', 2, (rng) => {
      const rings = rng.int(5, 9);
      const total = rings * 10;
      const svg = render('TPL_IMG_0186', { rows: [{ rings, loose: 0 }] });
      const c = U.buildChoices(`${total}개`, [50, 60, 70, 80, 90, 40].filter(v => v !== total).map(v => `${v}개`), rng);
      return {
        stem: `10개씩 꿰어진 구슬 고리를 보고, 구슬은 모두 몇 개인지 고르세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `10개씩 꿰어진 구슬 고리가 ${rings}개이므로 모두 ${total}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { rings, total },
      };
    }),

    // 21. 1-2_1단원_기본2_Q02 (중 -> 4)
    def('1-2_1단원_기본2_Q02', 4, (rng) => {
      const target = rng.pick([60, 70, 80, 90]);
      const diff = rng.pick([50, 60, 70, 80, 90].filter(v => v !== target));
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const items = rng.shuffle([
        { text: U.numToNative(target), isDiff: false },
        { text: String(target), isDiff: false },
        { text: U.numToSino(target), isDiff: false },
        { text: rng.bool() ? U.numToNative(diff) : U.numToSino(diff), isDiff: true },
      ]);
      const ansIdx = items.findIndex(x => x.isDiff);
      const ans = labels[ansIdx];
      const disp = items.map((x, i) => `${labels[i]} ${x.text}`).join('   ');
      return {
        stem: `나타내는 수가 나머지와 다른 하나를 찾아 기호를 쓰세요.\n${disp}`,
        answerType: 'short',
        answer: ans,
        solution: `나머지는 모두 ${target}이지만 ${ans}은 ${diff}을 나타냅니다. 따라서 정답은 ${ans}입니다.`,
        params: { target, diff, ans },
      };
    }),

    // 22. 1-2_1단원_기본2_Q04 (중 -> 5) TPL_IMG_0187 (A_테마교체: 달걀 -> 쿠키/머핀)
    def('1-2_1단원_기본2_Q04', 5, (rng) => {
      const trays = rng.int(5, 8);
      const loose = rng.int(1, 8);
      const total = trays * 10 + loose;
      const theme = rng.pick([
        { item: 'cookie', name: '쿠키', boxColor: '#fef3c7', color: '#d97706' },
        { item: 'muffin', name: '머핀', boxColor: '#fce7f3', color: '#f472b6' },
      ]);
      const svg = render('TPL_IMG_0187', { mode: 'trays', trays, loose, item: theme.item, boxColor: theme.boxColor, color: theme.color });
      return {
        stem: `그림의 ${U.josa(theme.name, '은/는')} 10개씩 묶음과 낱개를 합하여 모두 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(total),
        solution: `10개씩 들어 있는 상자가 ${trays}개, 낱개가 ${loose}개이므로 모두 ${total}개입니다.`,
        svg,
        params: { trays, loose, total, theme: theme.item },
      };
    }),

    // 23. 1-2_1단원_기본2_Q05 (하 -> 3)
    def('1-2_1단원_기본2_Q05', 3, (rng) => {
      const t = rng.int(5, 9), o = rng.int(1, 9);
      const n = t * 10 + o;
      const correct = U.numToNative(n);
      const c = U.buildChoices(correct, [
        `${U.numToSino(t * 10)}${U.numToNative(o)}`,
        `${U.numToNative(t * 10)}${U.numToSino(o)}`,
        U.numToNative(o * 10 + t),
        U.numToSino(o * 10 + t),
        U.numToNative(n + (o < 9 ? 1 : -1)),
        U.numToNative(n + (t < 9 ? 10 : -10)),
      ], rng);
      return {
        stem: `수 ${U.josa(n, '을/를')} 바르게 읽은 것은 어느 것일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(n, '은/는')} '${U.numToSino(n)}' 또는 '${U.numToNative(n)}'이라고 읽습니다. 정답은 ${c.answer}입니다.`,
        params: { n, correct },
      };
    }),

    // 24. 1-2_1단원_기본2_Q07 (중 -> 5)
    def('1-2_1단원_기본2_Q07', 5, (rng) => {
      const targetT = rng.int(5, 9);
      const targetO = rng.int(1, 9);
      const target = targetT * 10 + targetO;
      const otherT = rng.pick([5, 6, 7, 8, 9].filter(v => v !== targetT));
      const labels = ['㉠', '㉡', '㉢'];
      const entries = rng.shuffle([
        { text: U.numToNative(targetT * 10 + ((targetO % 9) + 1)), ok: true },
        { text: U.numToSino(otherT * 10 + targetO), ok: false },
        { text: `10개씩 묶음 ${otherT}개와 낱개 ${targetO}개`, ok: false },
      ]);
      const ans = labels[entries.findIndex(e => e.ok)];
      return {
        stem: `다음 중 10개씩 묶음의 수가 ${U.josa(target, '과/와')} 같은 수를 찾아 기호를 쓰세요.\n${entries.map((e, i) => `${labels[i]} ${e.text}`).join('\n')}`,
        answerType: 'short',
        answer: ans,
        solution: `${U.josa(target, '은/는')} 10개씩 묶음이 ${targetT}개인 수입니다. 10개씩 묶음이 ${targetT}개인 것은 ${ans}입니다.`,
        params: { target, targetT, ans },
      };
    }),

    // 25. 1-2_1단원_기본2_Q08 (상 -> 7) 서술형->단답
    def('1-2_1단원_기본2_Q08', 7, (rng) => {
      const tens = rng.int(6, 9);
      const ones = rng.int(2, 9);
      const total = tens * 10 + ones;
      return {
        stem: `운동장에서 어린이 ${total}명이 짝짓기 놀이를 하고 있습니다. 10명씩 짝을 지으면 짝을 짓지 못하는 어린이는 몇 명인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ones),
        solution: `${total}명은 10명씩 ${tens}모둠과 낱개 ${ones}명이므로 짝을 짓지 못하는 어린이는 ${ones}명입니다.`,
        params: { total, tens, ones },
      };
    }),

    // 26. 1-2_1단원_기본2_Q09 (하 -> 1)
    def('1-2_1단원_기본2_Q09', 1, (rng) => {
      const n = rng.int(55, 98);
      const askBig = rng.bool();
      const ans = askBig ? n + 1 : n - 1;
      const c = U.buildChoices(String(ans), [n - 10, n + 10, n - 1, n + 1, n + 2, n - 2].filter(v => v !== ans && v >= 40 && v <= 100), rng);
      return {
        stem: `${n}보다 1 ${askBig ? '큰' : '작은'} 수는 얼마인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${n}보다 1 ${askBig ? '큰' : '작은'} 수는 ${ans}입니다. 정답은 ${c.answer}입니다.`,
        params: { n, askBig, ans },
      };
    }),

    // 27. 1-2_1단원_기본2_Q10 (중 -> 4)
    def('1-2_1단원_기본2_Q10', 4, (rng) => {
      const s = rng.int(55, 92);
      const correct = `${s} - ${s + 1} - ${s + 2} - ${s + 3}`;
      const c = U.buildChoices(correct, [
        `${s} - ${s + 2} - ${s + 1} - ${s + 3}`,
        `${s + 1} - ${s} - ${s + 2} - ${s + 3}`,
        `${s} - ${s + 1} - ${s + 3} - ${s + 2}`,
        `${s - 1} - ${s + 1} - ${s + 2} - ${s + 4}`,
      ], rng);
      return {
        stem: `수를 1씩 커지는 순서대로 알맞게 쓴 것은 어느 것일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${s}부터 1씩 커지는 순서대로 쓰면 ${correct}입니다. 정답은 ${c.answer}입니다.`,
        params: { s },
      };
    }),

    // 28. 1-2_1단원_기본2_Q11 (중 -> 5)
    def('1-2_1단원_기본2_Q11', 5, (rng) => {
      const labels = ['㉠', '㉡', '㉢'];
      const wrongStmt = rng.pick([
        '99보다 1 작은 수입니다.',
        '90보다 1 큰 수입니다.',
        '10개씩 묶음 9개인 수입니다.',
      ]);
      const entries = rng.shuffle([
        { text: wrongStmt, wrong: true },
        { text: '90보다 10 큰 수입니다.', wrong: false },
        { text: '백이라고 읽습니다.', wrong: false },
      ]);
      const ans = labels[entries.findIndex(e => e.wrong)];
      return {
        stem: `100에 대해 잘못 설명한 것을 찾아 기호를 쓰세요.\n${entries.map((e, i) => `${labels[i]} ${e.text}`).join('\n')}`,
        answerType: 'short',
        answer: ans,
        solution: `100은 99보다 1 큰 수이자 90보다 10 큰 수이며 백이라고 읽습니다. 따라서 잘못 설명한 것은 ${ans}입니다.`,
        params: { wrongStmt, ans },
      };
    }),

    // 29. 1-2_1단원_기본2_Q12 (중 -> 6)
    def('1-2_1단원_기본2_Q12', 6, (rng) => {
      const start = rng.int(61, 75);
      const g1 = start + rng.int(3, 6);
      const g2 = g1 + rng.int(8, 12);
      const ans = `${g1}, ${g2}`;
      const c = U.buildChoices(ans, [
        `${g1 - 1}, ${g2}`,
        `${g1 + 1}, ${g2}`,
        `${g1}, ${g2 - 1}`,
        `${g1}, ${g2 + 1}`,
      ], rng);
      return {
        stem: `수를 순서대로 쓸 때, ㉠과 ㉡에 알맞은 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n(가) ${g1 - 2}, ${g1 - 1}, ㉠, ${g1 + 1}\n(나) ${g2 - 2}, ${g2 - 1}, ㉡, ${g2 + 1}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `1씩 커지는 수의 순서에 따라 ㉠은 ${g1}, ㉡은 ${g2}입니다. 정답은 ${c.answer}입니다.`,
        params: { g1, g2 },
      };
    }),

    // 30. 1-2_1단원_기본2_Q13 (상 -> 8)
    def('1-2_1단원_기본2_Q13', 8, (rng) => {
      const low = rng.int(62, 88);
      const high = low + 3;
      const ans = `${U.numToSino(low + 1)}, ${U.numToNative(low + 2)}`;
      const c = U.buildChoices(ans, [
        `${U.numToSino(low)}, ${U.numToNative(low + 1)}`,
        `${U.numToSino(low + 2)}, ${U.numToNative(high)}`,
        `${U.numToSino(low - 1)}, ${U.numToNative(low + 1)}`,
        `${U.numToSino(low + 1)}, ${U.numToNative(high + 1)}`,
      ], rng);
      return {
        stem: `${U.josa(low, '과/와')} ${high} 사이에 있는 수를 모두 바르게 고른 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(low, '과/와')} ${high} 사이에 있는 수는 ${low + 1}(${U.numToSino(low + 1)})과 ${low + 2}(${U.numToNative(low + 2)})입니다. 정답은 ${c.answer}입니다.`,
        params: { low, high },
      };
    }),

    // 31. 1-2_1단원_기본2_Q14 (중 -> 4)
    def('1-2_1단원_기본2_Q14', 4, (rng) => {
      const a = rng.int(51, 96);
      let b = rng.int(51, 96);
      if (a === b) b = a < 90 ? a + 5 : a - 5;
      const sign = a > b ? '>' : '<';
      return {
        stem: `두 수의 크기를 비교하여 ○ 안에 알맞은 부등호(>, <)를 쓰세요.\n${a} ○ ${b}`,
        answerType: 'short',
        answer: sign,
        solution: `${a} ${sign} ${b}이므로 ○ 안에 들어갈 기호는 ${sign}입니다.`,
        params: { a, b, sign },
      };
    }),

    // 32. 1-2_1단원_기본2_Q15 (중 -> 5) TPL_IMG_0188 (A_테마교체: 풍선 -> 메달/깃발)
    def('1-2_1단원_기본2_Q15', 5, (rng) => {
      const base = rng.int(65, 82);
      const theme = rng.pick([
        { shape: 'medal', name: '메달', color: '#f59e0b' },
        { shape: 'flag', name: '깃발', color: '#3b82f6' },
      ]);
      const svg = render('TPL_IMG_0188', { mode: 'medal', num: base, shape: theme.shape, color: theme.color });
      const bigCnt = rng.int(1, 4);
      const bigger = rng.sample(Array.from({ length: 99 - base }, (_, i) => base + 1 + i), bigCnt);
      const smaller = rng.sample(Array.from({ length: base - 50 }, (_, i) => 50 + i), 5 - bigCnt);
      const list = rng.shuffle([...bigger, ...smaller]);
      const c = U.buildChoices(`${bigCnt}개`, ['1개', '2개', '3개', '4개', '5개'].filter(x => x !== `${bigCnt}개`), rng);
      return {
        stem: `${theme.name}에 쓰여 있는 수보다 큰 수는 모두 몇 개일까요?\n[ ${list.join('   ')} ]`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${theme.name}에 쓰여 있는 수는 ${base}이고, ${base}보다 큰 수는 ${bigger.sort((a, b) => a - b).join(', ')}로 모두 ${bigCnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { base, shape: theme.shape, list, bigCnt },
      };
    }),

    // 33. 1-2_1단원_기본2_Q16 (중 -> 6)
    def('1-2_1단원_기본2_Q16', 6, (rng) => {
      const nums = rng.sample([64, 72, 78, 84, 91, 95], 3);
      const minVal = Math.min(...nums);
      const labels = ['㉠', '㉡', '㉢'];
      const reps = [
        { val: nums[0], text: String(nums[0]) },
        { val: nums[1], text: U.numToNative(nums[1]) },
        { val: nums[2], text: `10개씩 묶음 ${Math.floor(nums[2] / 10)}개와 낱개 ${nums[2] % 10}개` },
      ];
      const shuffled = rng.shuffle(reps);
      const ans = labels[shuffled.findIndex(r => r.val === minVal)];
      return {
        stem: `가장 작은 수를 찾아 기호를 쓰세요.\n${shuffled.map((r, i) => `${labels[i]} ${r.text}`).join('\n')}`,
        answerType: 'short',
        answer: ans,
        solution: `세 수는 각각 ${shuffled.map((r, i) => `${labels[i]} ${r.val}`).join(', ')}이므로 가장 작은 수는 ${ans}(${minVal})입니다.`,
        params: { nums, minVal, ans },
      };
    }),

    // 34. 1-2_1단원_기본2_Q17 (상 -> 9)
    def('1-2_1단원_기본2_Q17', 9, (rng) => {
      const tens = rng.int(5, 7);
      const leftOnes = rng.int(1, 4);
      const rightOnes = rng.int(leftOnes + 1, 9);
      const valid = [];
      for (let d = tens; d <= 9; d++) valid.push(d);
      const ans = valid.join(', ');
      const c = U.buildChoices(ans, [
        valid.slice(1).join(', '),
        [tens - 1, ...valid].join(', '),
        valid.slice(0, -1).join(', '),
        [tens - 1, ...valid.slice(0, -1)].join(', '),
      ], rng);
      return {
        stem: `1에서 9까지의 수 중에서 □ 안에 들어갈 수 있는 수를 모두 바르게 고른 것은 어느 것인가요?\n[ ${tens * 10 + leftOnes} < □${rightOnes} ]`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `일의 자리 ${leftOnes}보다 ${rightOnes}이 크므로 십의 자리 □에는 ${tens}부터 9까지 들어갈 수 있습니다. 따라서 ${ans}이며 정답은 ${c.answer}입니다.`,
        params: { tens, leftOnes, rightOnes, valid },
      };
    }),

    // 35. 1-2_1단원_기본2_Q18 (상 -> 7) 서술형->단답
    def('1-2_1단원_기본2_Q18', 7, (rng) => {
      const names = rng.sample(U.NAMES, 3);
      const item = rng.pick(['옥수수', '고구마', '사과', '귤']);
      const counts = rng.sample([58, 63, 69, 75, 81, 87], 3);
      const maxVal = Math.max(...counts);
      const winner = names[counts.indexOf(maxVal)];
      return {
        stem: `세 명의 어린이가 주말 농장에서 ${U.josa(item, '을/를')} 땄습니다. ${U.josa(item, '을/를')} 가장 많이 딴 어린이는 누구인지 이름을 쓰세요.\n${names.map((n, i) => `${n}: ${counts[i]}개`).join(' / ')}`,
        answerType: 'short',
        answer: winner,
        solution: `세 수 ${counts.join(', ')} 중에서 가장 큰 수는 ${maxVal}이므로 가장 많이 딴 어린이는 ${winner}입니다.`,
        params: { names, item, counts, winner },
      };
    }),

    // 36. 1-2_1단원_기본2_Q19 (하 -> 2)
    def('1-2_1단원_기본2_Q19', 2, (rng) => {
      const askOdd = rng.bool();
      const nums = askOdd ? '11, 13, 15, 17' : '12, 14, 16, 18';
      const ans = askOdd ? '홀수' : '짝수';
      return {
        stem: `빈칸에 알맞은 말('짝수' 또는 '홀수')을 쓰세요.\n${nums}과 같이 둘씩 짝을 지을 수 ${askOdd ? '없는' : '있는'} 수를 (      )라고 합니다.`,
        answerType: 'short',
        answer: ans,
        solution: `둘씩 짝을 지을 수 ${askOdd ? '없는' : '있는'} 수는 ${ans}입니다.`,
        params: { askOdd, ans },
      };
    }),

    // 37. 1-2_1단원_기본2_Q20 (중 -> 5)
    def('1-2_1단원_기본2_Q20', 5, (rng) => {
      const askOdd = rng.bool();
      const evens = rng.sample([12, 14, 16, 18, 22, 24], 2);
      const odds = rng.sample([11, 13, 17, 21, 25, 29], 2);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const arr = rng.shuffle([
        ...evens.map(v => ({ v, isOdd: false })),
        ...odds.map(v => ({ v, isOdd: true })),
      ]);
      const goodLabels = arr.map((x, i) => (x.isOdd === askOdd ? labels[i] : null)).filter(Boolean);
      const badLabels = labels.filter(l => !goodLabels.includes(l));
      const ans = goodLabels.join(', ');
      const c = U.buildChoices(ans, [
        badLabels.join(', '),
        `${goodLabels[0]}, ${badLabels[0]}`,
        `${goodLabels[1]}, ${badLabels[1]}`,
        `${goodLabels[0]}, ${badLabels[1]}`,
      ], rng);
      return {
        stem: `다음 중 ${U.josa(askOdd ? '홀수' : '짝수', '을/를')} 모두 찾아 바르게 짝지은 것은 어느 것인가요?\n${arr.map((x, i) => `${labels[i]} ${x.v}`).join('   ')}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${askOdd ? '홀수' : '짝수'}는 ${goodLabels.map(l => `${l}(${arr[labels.indexOf(l)].v})`).join(', ')}입니다. 정답은 ${c.answer}입니다.`,
        params: { askOdd, arr: arr.map(x => x.v), ans },
      };
    }),

    // 38. 1-2_1단원_기본3_Q01 (하 -> 2) TPL_IMG_0189 (A_테마교체: 초콜릿 -> 마카롱/도넛)
    def('1-2_1단원_기본3_Q01', 2, (rng) => {
      const trays = rng.int(5, 8);
      const total = trays * 10;
      const theme = rng.pick([
        { item: 'macaron', name: '마카롱', boxColor: '#e0f2fe', color: '#ec4899' },
        { item: 'donut', name: '도넛', boxColor: '#fef9c3', color: '#f472b6' },
      ]);
      const svg = render('TPL_IMG_0189', { mode: 'trays', trays, loose: 0, item: theme.item, boxColor: theme.boxColor, color: theme.color });
      const c = U.buildChoices(`${total}개`, [
        `${trays}개`, `${10 + trays}개`, `${total - 10}개`, `${total + 10}개`,
      ], rng);
      return {
        stem: `${U.josa(theme.name, '이/가')} 1상자에 10개씩 들어 있습니다. ${U.josa(theme.name, '은/는')} 모두 몇 개일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `10개씩 ${trays}상자이므로 모두 ${total}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { trays, total, theme: theme.item },
      };
    }),

    // 39. 1-2_1단원_기본3_Q03 (중 -> 4) TPL_IMG_0190
    def('1-2_1단원_기본3_Q03', 4, (rng) => {
      const tens = rng.int(6, 9);
      const ones = rng.int(1, 9);
      const n = tens * 10 + ones;
      const color = rng.pick(['#2563eb', '#0ea5e9', '#6366f1']);
      const svg = render('TPL_IMG_0190', { mode: 'single', tens, ones, color });
      return {
        stem: `그림의 수 모형이 나타내는 수를 숫자로 쓰세요.`,
        answerType: 'short',
        answer: String(n),
        solution: `십 모형 ${tens}개와 일 모형 ${ones}개이므로 나타내는 수는 ${n}입니다.`,
        svg,
        params: { tens, ones, n },
      };
    }),

    // 40. 1-2_1단원_기본3_Q04 (하 -> 3)
    def('1-2_1단원_기본3_Q04', 3, (rng) => {
      const n = rng.int(51, 99);
      const read = rng.bool() ? U.numToSino(n) : U.numToNative(n);
      return {
        stem: `다음을 숫자로 써 보세요.\n[ ${read} ]`,
        answerType: 'short',
        answer: String(n),
        solution: `'${read}'을 숫자로 쓰면 ${n}입니다.`,
        params: { n, read },
      };
    }),

    // 41. 1-2_1단원_기본3_Q05 (중 -> 5) TPL_IMG_0191
    def('1-2_1단원_기본3_Q05', 5, (rng) => {
      const tens = rng.int(5, 8);
      const ones = rng.int(2, 9);
      const n = tens * 10 + ones;
      const color = rng.pick(['#38bdf8', '#2563eb', '#0ea5e9']);
      const svg = render('TPL_IMG_0191', { mode: 'single', tens, ones, color });
      const correct = U.numToSino(n);
      const c = U.buildChoices(correct, [
        `${U.numToSino(tens)}${U.numToSino(ones)}`,
        U.numToSino(n - 10),
        U.numToNative(n - 1),
        U.numToNative(n + 10 <= 99 ? n + 10 : n - 20),
      ], rng);
      return {
        stem: `그림의 수 모형이 나타내는 수를 바르게 읽은 것은 어느 것일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `십 모형 ${tens}개와 일 모형 ${ones}개는 ${n}이고, '${correct}'이라고 읽습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { tens, ones, n, correct },
      };
    }),

    // 42. 1-2_1단원_기본3_Q06 (중 -> 6)
    def('1-2_1단원_기본3_Q06', 6, (rng) => {
      const a = rng.int(55, 78);
      const b = rng.int(80, 96);
      const ans = `${a - 1}, ${b + 1}`;
      const c = U.buildChoices(ans, [
        `${a + 1}, ${b - 1}`,
        `${a - 1}, ${b - 1}`,
        `${a + 1}, ${b + 1}`,
        `${a - 2}, ${b + 1}`,
      ], rng);
      return {
        stem: `${a}보다 1 작은 수와 ${b}보다 1 큰 수를 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${a}보다 1 작은 수는 ${a - 1}, ${b}보다 1 큰 수는 ${b + 1}입니다. 정답은 ${c.answer}입니다.`,
        params: { a, b },
      };
    }),

    // 43. 1-2_1단원_기본3_Q07 (상 -> 8)
    def('1-2_1단원_기본3_Q07', 8, (rng) => {
      const low = rng.int(65, 80);
      const high = low + rng.int(7, 10);
      const insideCnt = rng.int(2, 4);
      const inside = rng.sample(Array.from({ length: high - low - 1 }, (_, i) => low + 1 + i), insideCnt);
      const outside = rng.sample([low - 12, low - 5, high + 4, high + 9].filter(v => v >= 50 && v <= 99), 6 - insideCnt);
      const cards = rng.shuffle([...inside, ...outside]);
      return {
        stem: `주어진 수를 순서대로 썼을 때 ${U.josa(low, '과/와')} ${high} 사이에 있는 수는 모두 몇 개인지 수만 쓰세요.\n[ ${cards.join('   ')} ]`,
        answerType: 'short',
        answer: String(insideCnt),
        solution: `${U.josa(low, '과/와')} ${high} 사이에 있는 수는 ${inside.sort((a, b) => a - b).join(', ')}로 모두 ${insideCnt}개입니다.`,
        params: { low, high, cards, insideCnt },
      };
    }),

    // 44. 1-2_1단원_기본3_Q08 (하 -> 3)
    def('1-2_1단원_기본3_Q08', 3, (rng) => {
      const a1 = rng.int(55, 92), b1 = rng.pick([a1 + 7, a1 - 6].filter(v => v >= 50 && v <= 99));
      const a2 = rng.int(55, 92), b2 = rng.pick([a2 + 8, a2 - 5].filter(v => v >= 50 && v <= 99));
      const s1 = a1 > b1 ? '>' : '<';
      const s2 = a2 > b2 ? '>' : '<';
      const ans = `${s1}, ${s2}`;
      const c = U.buildChoices(ans, ['>, >', '<, <', '>, <', '<, >', '=, >'].filter(x => x !== ans), rng);
      return {
        stem: `(1)과 (2)의 ○ 안에 들어갈 부등호를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${a1} ○ ${b1}\n(2) ${a2} ○ ${b2}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `(1) ${a1} ${s1} ${b1}, (2) ${a2} ${s2} ${b2}이므로 차례로 ${ans}입니다. 정답은 ${c.answer}입니다.`,
        params: { a1, b1, a2, b2, ans },
      };
    }),

    // 45. 1-2_1단원_기본3_Q09 (상 -> 9) TPL_IMG_0192..0195
    def('1-2_1단원_기본3_Q09', 9, (rng) => {
      const digits = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const sorted = digits.slice().sort((a, b) => a - b);
      const maxNum = sorted[3] * 10 + sorted[2];
      const minNum = sorted[0] * 10 + sorted[1];
      const svgs = [
        render('TPL_IMG_0192', { mode: 'card', num: digits[0], bg: '#fef9c3', border: '#eab308' }),
        render('TPL_IMG_0193', { mode: 'card', num: digits[1], bg: '#dbeafe', border: '#2563eb' }),
        render('TPL_IMG_0194', { mode: 'card', num: digits[2], bg: '#dcfce7', border: '#16a34a' }),
        render('TPL_IMG_0195', { mode: 'card', num: digits[3], bg: '#fee2e2', border: '#ef4444' }),
      ];
      const svg = U.combineSvgs(svgs, { cols: 4, cellW: 90, cellH: 100 });
      const ans = `${maxNum}, ${minNum}`;
      const c = U.buildChoices(ans, [
        `${sorted[3] * 10 + sorted[1]}, ${minNum}`,
        `${maxNum}, ${sorted[1] * 10 + sorted[0]}`,
        `${sorted[2] * 10 + sorted[3]}, ${minNum}`,
        `${maxNum}, ${sorted[0] * 10 + sorted[2]}`,
      ], rng);
      return {
        stem: `주어진 4장의 숫자 카드 중에서 2장을 뽑아 두 자리 수를 만들려고 합니다. 만들 수 있는 가장 큰 수와 가장 작은 수를 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `가장 큰 수는 가장 큰 두 숫자 ${sorted[3]}, ${sorted[2]}로 만든 ${maxNum}이고, 가장 작은 수는 가장 작은 두 숫자 ${sorted[0]}, ${sorted[1]}로 만든 ${minNum}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { digits, maxNum, minNum },
      };
    }),

    // 46. 1-2_1단원_기본3_Q10 (중 -> 5)
    def('1-2_1단원_기본3_Q10', 5, (rng) => {
      const evenCnt = rng.int(1, 5);
      const evens = rng.sample([2, 6, 10, 14, 20, 28, 34], evenCnt);
      const odds = rng.sample([3, 7, 11, 15, 21, 29, 33], 6 - evenCnt);
      const list = rng.shuffle([...evens, ...odds]);
      const c = U.buildChoices(`${evenCnt}개`, ['1개', '2개', '3개', '4개', '5개', '6개'].filter(x => x !== `${evenCnt}개`), rng);
      return {
        stem: `다음 중 짝수는 모두 몇 개일까요?\n[ ${list.join('   ')} ]`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `짝수는 ${evens.sort((a, b) => a - b).join(', ')}로 모두 ${evenCnt}개입니다. 정답은 ${c.answer}입니다.`,
        params: { list, evenCnt },
      };
    }),

    // 47. 1-2_1단원_기본4_Q01 (하 -> 3)
    def('1-2_1단원_기본4_Q01', 3, (rng) => {
      const t = rng.int(6, 9);
      const n = t * 10;
      const ans = `${n}, ${U.numToNative(n)}`;
      const c = U.buildChoices(ans, [
        `${n}, ${U.numToNative(n - 10)}`,
        `${n - 10}, ${U.numToNative(n)}`,
        `${n}, ${U.numToNative(t < 9 ? n + 10 : 50)}`,
        `${t}, ${U.numToNative(n)}`,
      ], rng);
      return {
        stem: `㉠과 ㉡에 들어갈 수와 말을 차례로 바르게 나타낸 것은 어느 것인가요?\n[ 10개씩 묶음 ${t}개를 ㉠이라 쓰고 ${U.numToSino(n)} 또는 ㉡이라고 읽습니다. ]`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `10개씩 묶음 ${t}개는 ${n}이라 쓰고 ${U.numToSino(n)} 또는 ${U.numToNative(n)}이라고 읽습니다. 정답은 ${c.answer}입니다.`,
        params: { t, n },
      };
    }),

    // 48. 1-2_1단원_기본4_Q02 (중 -> 4)
    def('1-2_1단원_기본4_Q02', 4, (rng) => {
      const t = rng.pick([5, 6, 7, 8, 9]);
      const n = t * 10;
      const ans = `${U.numToSino(n)}, ${U.numToNative(n)}`;
      const others = [50, 60, 70, 80, 90].filter(v => v !== n);
      const c = U.buildChoices(ans, [
        `${U.numToSino(n)}, ${U.numToNative(others[0])}`,
        `${U.numToSino(others[1])}, ${U.numToNative(n)}`,
        `${U.numToSino(others[0])}, ${U.numToNative(others[0])}`,
        `${U.numToSino(n)}, ${U.numToNative(others[2])}`,
      ], rng);
      return {
        stem: `수 ${U.josa(n, '을/를')} 두 가지 방법으로 바르게 읽은 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(n, '은/는')} '${U.numToSino(n)}' 또는 '${U.numToNative(n)}'이라고 읽습니다. 정답은 ${c.answer}입니다.`,
        params: { n },
      };
    }),

    // 49. 1-2_1단원_기본4_Q04 (중 -> 6) TPL_IMG_0196 + TPL_IMG_0197 (A_테마교체 + C_동형오리지널)
    def('1-2_1단원_기본4_Q04', 6, (rng) => {
      const bags = rng.int(5, 8);
      const loose = rng.int(2, 8);
      const total = bags * 10 + loose;
      const wrongTotal = total + (rng.bool() ? 10 : -10);
      const theme = rng.pick([
        { item: 'acorn', name: '도토리', color: '#d97706' },
        { item: 'marble', name: '구슬', color: '#0284c7' },
      ]);
      const [n1, n2] = rng.sample(['서윤', '도현', '지호', '하윤', '민준', '수아'], 2);
      const firstCorrect = rng.bool();
      const s1 = render('TPL_IMG_0196', { mode: 'bags', bags, loose, item: theme.item, color: theme.color });
      const s2 = render('TPL_IMG_0197', {
        speakers: [
          { name: n1, role: 'girl', shirt: '#ec4899', text: `${U.josa(theme.name, '이/가')} 모두\n${firstCorrect ? total : wrongTotal}개야!` },
          { name: n2, role: 'boy', shirt: '#3b82f6', text: `${U.josa(theme.name, '이/가')} ${U.numToNative(firstCorrect ? wrongTotal : total)} 개\n있어!` },
        ],
      });
      const svg = U.combineSvgs([s1, s2], { cols: 1, cellW: 360, cellH: 155 });
      const winner = firstCorrect ? n1 : n2;
      return {
        stem: `그림을 보고 ${theme.name}의 수를 바르게 말한 사람은 누구인지 이름을 쓰세요.`,
        answerType: 'short',
        answer: winner,
        solution: `${U.josa(theme.name, '은/는')} 10개씩 ${bags}봉지와 낱개 ${loose}개로 모두 ${total}개입니다. 따라서 바르게 말한 사람은 ${winner}입니다.`,
        svg,
        params: { bags, loose, total, winner, theme: theme.item },
      };
    }),

    // 50. 1-2_1단원_기본4_Q05 (상 -> 7) 서술형->단답
    def('1-2_1단원_기본4_Q05', 7, (rng) => {
      const item = rng.pick(U.ITEMS_STATIONERY);
      const boxes = rng.int(5, 9);
      const loose = rng.int(1, 9);
      const total = boxes * 10 + loose;
      return {
        stem: `${U.josa(item, '이/가')} 10개씩 ${boxes}상자와 낱개 ${loose}개가 있다면 모두 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(total),
        solution: `10개씩 ${boxes}상자는 ${boxes * 10}개이고 낱개가 ${loose}개이므로 모두 ${total}개입니다.`,
        params: { item, boxes, loose, total },
      };
    }),

    // 51. 1-2_1단원_기본4_Q06 (중 -> 4)
    def('1-2_1단원_기본4_Q06', 4, (rng) => {
      const [n1, n2] = rng.sample(U.NAMES, 2);
      const base = rng.pick([79, 89, 99]);
      const ans = base + 1;
      const c = U.buildChoices(`${ans}번`, [base - 1, base - 10, base - 5, 10, base + 2].filter(v => v <= 100 && v !== ans).map(v => `${v}번`), rng);
      return {
        stem: `${U.josa(n1, '은/는')} 줄넘기를 ${base}번 넘었고 ${U.josa(n2, '은/는')} ${n1}보다 1번 더 넘었습니다. ${U.josa(n2, '이/가')} 넘은 횟수는 몇 번인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${base}보다 1 큰 수는 ${ans}이므로 ${U.josa(n2, '이/가')} 넘은 횟수는 ${ans}번입니다. 정답은 ${c.answer}입니다.`,
        params: { n1, n2, base, ans },
      };
    }),

    // 52. 1-2_1단원_기본4_Q07 (상 -> 8) TPL_IMG_0198 (C_동형오리지널)
    def('1-2_1단원_기본4_Q07', 8, (rng) => {
      const start = rng.int(61, 85);
      const labels = ['㉠', '㉡', '㉢', '㉣', '㉤'];
      const items = [String(start), String(start + 1), ...labels, String(start + 7), String(start + 8)];
      const svg = render('TPL_IMG_0198', { items });
      const idx = rng.int(0, 4);
      const targetNum = start + 2 + idx;
      const ans = labels[idx];
      return {
        stem: `그림의 수 배열에서 수 ${U.josa(targetNum, '이/가')} 들어갈 알맞은 자리를 찾아 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `${start}, ${start + 1} 다음부터 1씩 커지므로 ${labels.map((l, i) => `${l}=${start + 2 + i}`).join(', ')}입니다. 따라서 ${U.josa(targetNum, '이/가')} 들어갈 자리는 ${ans}입니다.`,
        svg,
        params: { start, targetNum, ans },
      };
    }),

    // 53. 1-2_1단원_기본4_Q08 (중 -> 5)
    def('1-2_1단원_기본4_Q08', 5, (rng) => {
      const a = rng.int(55, 95);
      let b = rng.int(55, 95);
      if (a === b) b = a < 90 ? a + 4 : a - 4;
      const sign = a > b ? '>' : '<';
      const useWord = rng.bool();
      const dispA = useWord ? U.numToNative(a) : String(a);
      const dispB = useWord ? U.numToNative(b) : U.numToSino(b);
      return {
        stem: `두 수의 크기를 비교하여 ○ 안에 알맞은 부등호(>, <)를 쓰세요.\n${dispA} ○ ${dispB}`,
        answerType: 'short',
        answer: sign,
        solution: `${dispA}(${a})와 ${dispB}(${b})를 비교하면 ${a} ${sign} ${b}이므로 정답은 ${sign}입니다.`,
        params: { a, b, sign },
      };
    }),

    // 54. 1-2_1단원_기본4_Q09 (중 -> 6)
    def('1-2_1단원_기본4_Q09', 6, (rng) => {
      const [n1, n2] = rng.sample(U.NAMES, 2);
      const a = rng.int(55, 92);
      let b = rng.int(55, 92);
      if (a === b) b = a < 88 ? a + 5 : a - 5;
      const winner = a > b ? n1 : n2;
      return {
        stem: `${U.josa(n1, '과/와')} ${U.josa(n2, '은/는')} 색종이로 개구리를 접었습니다. 더 많이 접은 어린이는 누구인지 이름을 쓰세요.\n${n1}: 난 ${U.numToNative(a)} 마리 접었어.\n${n2}: 난 ${U.numToNative(b)} 마리 접었어.`,
        answerType: 'short',
        answer: winner,
        solution: `${U.josa(n1, '은/는')} ${a}마리, ${U.josa(n2, '은/는')} ${b}마리를 접었으므로 더 많이 접은 어린이는 ${winner}입니다.`,
        params: { n1, n2, a, b, winner },
      };
    }),

    // 55. 1-2_1단원_기본4_Q10 (하 -> 2) TPL_IMG_0199 (A_테마교체: 나비 -> 꽃/무당벌레)
    def('1-2_1단원_기본4_Q10', 2, (rng) => {
      const pairs = rng.int(4, 7);
      const extra = rng.bool() ? 1 : 0;
      const total = pairs * 2 + extra;
      const theme = rng.pick([
        { item: 'flower', name: '꽃', color: '#ec4899' },
        { item: 'ladybug', name: '무당벌레', color: '#ef4444' },
      ]);
      const svg = render('TPL_IMG_0199', { mode: 'pairs', pairs, extra, item: theme.item, color: theme.color });
      const ans = extra === 0 ? '짝수' : '홀수';
      return {
        stem: `그림의 ${theme.name} ${total}개를 둘씩 짝을 지어 보고, ${U.josa(total, '은/는')} '짝수'인지 '홀수'인지 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `${total}개는 둘씩 짝을 지으면 ${pairs}묶음${extra ? '과 1개가 남으므로 홀수' : '으로 딱 맞아떨어지므로 짝수'}입니다.`,
        svg,
        params: { pairs, extra, total, ans, theme: theme.item },
      };
    }),
  ];

  return GENERATORS;
});

;
/* Grade 1 Semester 2 - Unit 2 (덧셈과 뺄셈(1), 받아올림/받아내림 없음) Dynamic Generators (56 items) */
(function (root, factory) {
  const PT = (typeof require === 'function') ? require('./pt_bundle.js') : root.PT_BUNDLE;
  const U = (typeof require === 'function') ? require('./prng_utils.js') : root.PRNG_UTILS;
  const api = factory(PT, U);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.UNIT2_GENERATORS = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (PT, U) {
  'use strict';

  const UNIT = '2단원';
  const render = (id, params) => PT.renderTemplate(id, params);

  function def(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed = 1) {
        const rng = U.createRng(seed, sourceId);
        const r = fn(rng);
        return {
          stem: r.stem,
          choices: r.choices || [],
          answer: String(r.answer),
          answerType: r.answerType,
          solution: r.solution,
          svg: r.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: r.params || {},
        };
      },
    };
  }

  // Helpers for no-carry add and no-borrow sub
  function randAddNoCarry(rng, minT = 1, maxT = 8) {
    const t1 = rng.int(minT, Math.min(maxT, 7));
    const t2 = rng.int(1, 9 - t1);
    const o1 = rng.int(1, 7);
    const o2 = rng.int(1, 9 - o1);
    return [t1 * 10 + o1, t2 * 10 + o2];
  }
  function randSubNoBorrow(rng) {
    const t1 = rng.int(3, 9);
    const t2 = rng.int(1, t1 - 1);
    const o1 = rng.int(2, 9);
    const o2 = rng.int(1, o1 - 1);
    return [t1 * 10 + o1, t2 * 10 + o2];
  }

  const GENERATORS = [
    // 01. 1-2_2단원_기본1_Q01 (하 -> 1) TPL_IMG_0200
    def('1-2_2단원_기본1_Q01', 1, (rng) => {
      const rings = rng.int(3, 7);
      const loose = rng.int(2, 8);
      const ans = rings * 10 + loose;
      const svg = render('TPL_IMG_0200', { rows: [{ rings, loose }] });
      return {
        stem: `그림을 보고 □ 안에 알맞은 수를 쓰세요.\n${rings * 10} + ${loose} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `10개씩 ${rings}묶음(${rings * 10})과 낱개 ${loose}개를 더하면 ${ans}입니다.`,
        svg,
        params: { rings, loose, ans },
      };
    }),

    // 02. 1-2_2단원_기본1_Q02 (중 -> 4)
    def('1-2_2단원_기본1_Q02', 4, (rng) => {
      const t1 = rng.int(2, 6), o1 = rng.int(1, 5), d1 = rng.int(1, 9 - o1);
      const t2 = rng.int(4, 8), o2 = rng.int(1, 5), d2 = rng.int(1, 9 - o2);
      const a1 = t1 * 10 + o1, r1 = a1 + d1;
      const a2 = t2 * 10 + o2, r2 = a2 + d2;
      const ans = `${r1}, ${r2}`;
      const c = U.buildChoices(ans, [
        `${r1 + 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1 - 1}, ${r2}`, `${r1 + 10}, ${r2}`,
      ], rng);
      return {
        stem: `두 덧셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${a1} + ${d1}\n(2) ${a2} + ${d2}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `(1) ${a1} + ${d1} = ${r1}, (2) ${a2} + ${d2} = ${r2}입니다. 정답은 ${c.answer}입니다.`,
        params: { a1, d1, r1, a2, d2, r2 },
      };
    }),

    // 03. 1-2_2단원_기본1_Q03 (하 -> 1) TPL_IMG_0201
    def('1-2_2단원_기본1_Q03', 1, (rng) => {
      const l = rng.pick([20, 30, 40, 50]);
      const r = rng.pick([20, 30, 40].filter(v => l + v <= 90));
      const ans = l + r;
      const svg = render('TPL_IMG_0201', { mode: 'lineArc', leftLabel: String(l), rightLabel: String(r), totalLabel: '㉠', ratio: l / ans });
      const c = U.buildChoices(String(ans), [ans - 20, ans - 10, ans + 10, ans + 20, 40, 50, 60, 70, 80, 90].filter(v => v >= 20 && v <= 90 && v !== ans), rng);
      return {
        stem: `그림에서 ㉠에 알맞은 수는 얼마인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${l} + ${r} = ${ans}이므로 ㉠은 ${ans}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { l, r, ans },
      };
    }),

    // 04. 1-2_2단원_기본1_Q04 (중 -> 4)
    def('1-2_2단원_기본1_Q04', 4, (rng) => {
      const a = rng.int(2, 4), b = rng.int(4, 5);
      const labels = ['㉠', '㉡', '㉢'];
      const items = rng.shuffle([
        { expr: `${a * 10} + ${b}`, val: a * 10 + b },
        { expr: `${a} + ${b * 10}`, val: a + b * 10 },
        { expr: `${b * 10} + ${a * 10}`, val: (a + b) * 10 },
      ]);
      const maxVal = Math.max(...items.map(x => x.val));
      const ans = labels[items.findIndex(x => x.val === maxVal)];
      return {
        stem: `계산 결과가 가장 큰 계산식을 찾아 기호를 쓰세요.\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'short',
        answer: ans,
        solution: `${items.map((x, i) => `${labels[i]} ${x.expr}=${x.val}`).join(', ')}이므로 가장 큰 것은 ${ans}입니다.`,
        params: { items, ans },
      };
    }),

    // 05. 1-2_2단원_기본1_Q05 (하 -> 2) TPL_IMG_0202
    def('1-2_2단원_기본1_Q05', 2, (rng) => {
      const [a, b] = randAddNoCarry(rng, 2, 5);
      const ans = a + b;
      const color = rng.pick(['#2563eb', '#0ea5e9', '#16a34a']);
      const svg = render('TPL_IMG_0202', {
        mode: 'threeRowsH',
        color,
        rows: [
          { tens: Math.floor(a / 10), ones: a % 10 },
          { tens: Math.floor(b / 10), ones: b % 10 },
          { tens: Math.floor(ans / 10), ones: ans % 10 },
        ],
      });
      return {
        stem: `그림의 수 모형을 보고 □ 안에 알맞은 수를 쓰세요.\n${a} + ${b} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `십 모형 ${Math.floor(a / 10)}개와 ${Math.floor(b / 10)}개를 합하면 ${Math.floor(ans / 10)}개, 일 모형 ${a % 10}개와 ${b % 10}개를 합하면 ${ans % 10}개이므로 ${a} + ${b} = ${ans}입니다.`,
        svg,
        params: { a, b, ans },
      };
    }),

    // 06. 1-2_2단원_기본1_Q06 (중 -> 5)
    def('1-2_2단원_기본1_Q06', 5, (rng) => {
      const [a, b] = randAddNoCarry(rng, 2, 5);
      const target = a + b;
      const correct = `${a} + ${b}`;
      const wrongs = [
        `${a - 10} + ${b}`,
        `${a} + ${b + 10 <= 89 ? b + 10 : b - 10}`,
        `${Math.floor(target / 10) * 10} + ${(target % 10) === 9 ? 8 : (target % 10) + 1}`,
        `${a + 1} + ${b}`,
      ];
      const c = U.buildChoices(correct, wrongs, rng);
      return {
        stem: `계산 결과가 ${target}인 식을 찾아보세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${a} + ${b} = ${target}입니다. 정답은 ${c.answer}입니다.`,
        params: { a, b, target },
      };
    }),

    // 07. 1-2_2단원_기본1_Q07 (중 -> 5)
    def('1-2_2단원_기본1_Q07', 5, (rng) => {
      const [a1, b1] = randAddNoCarry(rng, 2, 5);
      let [a2, b2] = randAddNoCarry(rng, 2, 5);
      if (a1 + b1 === a2 + b2) a2 += (a2 % 10 < 8 ? 1 : -1);
      const s1 = a1 + b1, s2 = a2 + b2;
      const sign = s1 > s2 ? '>' : '<';
      return {
        stem: `계산 결과의 크기를 비교하여 ○ 안에 알맞은 부등호(>, <)를 쓰세요.\n${a1} + ${b1} ○ ${a2} + ${b2}`,
        answerType: 'short',
        answer: sign,
        solution: `${a1} + ${b1} = ${s1}, ${a2} + ${b2} = ${s2}이고 ${s1} ${sign} ${s2}이므로 정답은 ${sign}입니다.`,
        params: { a1, b1, a2, b2, s1, s2, sign },
      };
    }),

    // 08. 1-2_2단원_기본1_Q08 (상 -> 7) 서술형->단답
    def('1-2_2단원_기본1_Q08', 7, (rng) => {
      const [a, b] = randAddNoCarry(rng, 2, 5);
      const ans = a + b;
      const pair = rng.pick([
        ['장난감 기차', '장난감 자동차', '대'],
        ['빨간 블록', '파란 블록', '개'],
        ['종이비행기', '종이배', '개'],
      ]);
      return {
        stem: `${U.josa(pair[0], '이/가')} ${a}${pair[2]}, ${U.josa(pair[1], '이/가')} ${b}${pair[2]} 있습니다. ${U.josa(pair[0], '과/와')} ${U.josa(pair[1], '은/는')} 모두 몇 ${pair[2]}인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `${a} + ${b} = ${ans}이므로 모두 ${ans}${pair[2]}입니다.`,
        params: { a, b, ans, pair },
      };
    }),

    // 09. 1-2_2단원_기본1_Q09 (중 -> 5) TPL_IMG_0203 (A_테마교체: 주스/컵/물병 or 사탕/쿠키/레몬)
    def('1-2_2단원_기본1_Q09', 5, (rng) => {
      const c1 = rng.int(21, 25);
      const c2 = rng.int(12, 16);
      const c3 = rng.int(11, 14);
      const theme = rng.pick([
        [
          { item: 'juiceBox', name: '주스', color: '#fb923c' },
          { item: 'cup', name: '종이컵', color: '#38bdf8' },
          { item: 'bottle', name: '물병', color: '#60a5fa' },
        ],
        [
          { item: 'candy', name: '사탕', color: '#ec4899' },
          { item: 'cookie', name: '쿠키', color: '#d97706' },
          { item: 'lemon', name: '레몬', color: '#facc15' },
        ],
      ]);
      // Ensure no-carry for c1 + c3
      const o1 = c1 % 10, o3 = Math.min(c3 % 10, 9 - o1);
      const n1 = Math.floor(c1 / 10) * 10 + o1;
      const n3 = Math.floor(c3 / 10) * 10 + (o3 === 0 ? 1 : o3);
      const ans = n1 + n3;
      const svg = render('TPL_IMG_0203', {
        mode: 'rows',
        radius: 8,
        rows: [
          { item: theme[0].item, count: n1, groupBy10: true, color: theme[0].color },
          { item: theme[1].item, count: c2, groupBy10: true, color: theme[1].color },
          { item: theme[2].item, count: n3, groupBy10: true, color: theme[2].color },
        ],
      });
      return {
        stem: `그림을 보고 ${U.josa(theme[0].name, '과/와')} ${U.josa(theme[2].name, '은/는')} 모두 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `${U.josa(theme[0].name, '은/는')} ${n1}개, ${U.josa(theme[2].name, '은/는')} ${n3}개이므로 모두 ${n1} + ${n3} = ${ans}개입니다.`,
        svg,
        params: { n1, c2, n3, ans },
      };
    }),

    // 10. 1-2_2단원_기본1_Q10 (중 -> 5) TPL_IMG_0203 (A_테마교체)
    def('1-2_2단원_기본1_Q10', 5, (rng) => {
      const n1 = rng.int(21, 25);
      const o2 = rng.int(2, 5), o3 = rng.int(1, 9 - o2);
      const n2 = 10 + o2, n3 = 10 + o3;
      const ans = n2 + n3;
      const theme = rng.pick([
        [
          { item: 'juiceBox', name: '주스', color: '#fb923c' },
          { item: 'cup', name: '종이컵', color: '#38bdf8' },
          { item: 'bottle', name: '물병', color: '#60a5fa' },
        ],
        [
          { item: 'candy', name: '사탕', color: '#ec4899' },
          { item: 'cookie', name: '쿠키', color: '#d97706' },
          { item: 'lemon', name: '레몬', color: '#facc15' },
        ],
      ]);
      const svg = render('TPL_IMG_0203', {
        mode: 'rows',
        radius: 8,
        rows: [
          { item: theme[0].item, count: n1, groupBy10: true, color: theme[0].color },
          { item: theme[1].item, count: n2, groupBy10: true, color: theme[1].color },
          { item: theme[2].item, count: n3, groupBy10: true, color: theme[2].color },
        ],
      });
      const c = U.buildChoices(`${ans}개`, [`${ans - 3}개`, `${ans - 1}개`, `${ans + 2}개`, `${ans + 5}개`], rng);
      return {
        stem: `그림을 보고 ${U.josa(theme[1].name, '과/와')} ${U.josa(theme[2].name, '은/는')} 모두 몇 개인지 고르세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(theme[1].name, '은/는')} ${n2}개, ${U.josa(theme[2].name, '은/는')} ${n3}개이므로 ${n2} + ${n3} = ${ans}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { n1, n2, n3, ans },
      };
    }),

    // 11. 1-2_2단원_기본1_Q11 (하 -> 1) TPL_IMG_0204
    def('1-2_2단원_기본1_Q11', 1, (rng) => {
      const tens = rng.int(3, 6);
      const ones = rng.int(5, 9);
      const sub = rng.int(2, ones - 1);
      const total = tens * 10 + ones;
      const ans = total - sub;
      const svg = render('TPL_IMG_0204', { mode: 'takeAway', tens, ones, sub, color: rng.pick(['#2563eb', '#0284c7']) });
      return {
        stem: `그림을 보고 □ 안에 알맞은 수를 쓰세요.\n${total} - ${sub} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `일 모형 ${ones}개에서 ${sub}개를 덜어내면 ${ones - sub}개가 남으므로 ${total} - ${sub} = ${ans}입니다.`,
        svg,
        params: { total, sub, ans },
      };
    }),

    // 12. 1-2_2단원_기본1_Q12 (중 -> 4)
    def('1-2_2단원_기본1_Q12', 4, (rng) => {
      const t1 = rng.int(3, 6), o1 = rng.int(5, 9), s1 = rng.int(2, o1 - 1);
      const t2 = rng.int(6, 9), o2 = rng.int(4, 9), s2 = o2;
      const a1 = t1 * 10 + o1, r1 = a1 - s1;
      const a2 = t2 * 10 + o2, r2 = a2 - s2;
      const ans = `${r1}, ${r2}`;
      const c = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1 - 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1 + 10}, ${r2}`], rng);
      return {
        stem: `두 뺄셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${a1} - ${s1}\n(2) ${a2} - ${s2}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `(1) ${a1} - ${s1} = ${r1}, (2) ${a2} - ${s2} = ${r2}입니다. 정답은 ${c.answer}입니다.`,
        params: { a1, s1, r1, a2, s2, r2 },
      };
    }),

    // 13. 1-2_2단원_기본1_Q14 (상 -> 7) 서술형->단답
    def('1-2_2단원_기본1_Q14', 7, (rng) => {
      const name = rng.pick(U.NAMES);
      const total = rng.pick([60, 70, 80, 90]);
      const put = rng.pick([20, 30, 40, 50].filter(v => v < total));
      const ans = total - put;
      return {
        stem: `${U.josa(name, '은/는')} 100원짜리 동전 ${total}개를 가지고 있습니다. 그중에서 ${put}개를 저금통에 넣었다면, 남은 동전은 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `${total} - ${put} = ${ans}이므로 남은 동전은 ${ans}개입니다.`,
        params: { name, total, put, ans },
      };
    }),

    // 14. 1-2_2단원_기본1_Q15 (중 -> 5)
    def('1-2_2단원_기본1_Q15', 5, (rng) => {
      const [a1, b1] = randSubNoBorrow(rng);
      let [a2, b2] = randSubNoBorrow(rng);
      if (a1 - b1 === a2 - b2) a2 += (a2 % 10 < 9 ? 1 : -1);
      const r1 = a1 - b1, r2 = a2 - b2;
      const sign = r1 > r2 ? '>' : '<';
      return {
        stem: `계산 결과의 크기를 비교하여 ○ 안에 알맞은 부등호(>, <)를 쓰세요.\n${a1} - ${b1} ○ ${a2} - ${b2}`,
        answerType: 'short',
        answer: sign,
        solution: `${a1} - ${b1} = ${r1}, ${a2} - ${b2} = ${r2}이고 ${r1} ${sign} ${r2}이므로 정답은 ${sign}입니다.`,
        params: { a1, b1, a2, b2, r1, r2, sign },
      };
    }),

    // 15. 1-2_2단원_기본1_Q17 (중 -> 5)
    def('1-2_2단원_기본1_Q17', 5, (rng) => {
      const [n1, n2] = rng.sample(U.NAMES, 2);
      const [a, b] = randSubNoBorrow(rng);
      const diff = a - b;
      const c = U.buildChoices(`${diff}번`, [`${diff - 10}번`, `${diff + 10}번`, `${diff - 2}번`, `${diff + 4}번`].filter(x => !x.startsWith('-')), rng);
      return {
        stem: `줄넘기를 ${U.josa(n1, '은/는')} ${a}번, ${U.josa(n2, '은/는')} ${b}번 넘었습니다. ${U.josa(n1, '은/는')} ${n2}보다 몇 번 더 많이 넘었을까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${a} - ${b} = ${diff}이므로 ${diff}번 더 많이 넘었습니다. 정답은 ${c.answer}입니다.`,
        params: { n1, n2, a, b, diff },
      };
    }),

    // 16. 1-2_2단원_기본1_Q18 (상 -> 8)
    def('1-2_2단원_기본1_Q18', 8, (rng) => {
      const [a, b] = randSubNoBorrow(rng);
      const diff = a - b;
      const pool = [a, b];
      while (pool.length < 5) {
        const cand = rng.int(21, 89);
        if (!pool.includes(cand) && pool.every(x => Math.abs(x - cand) !== diff)) pool.push(cand);
      }
      const cards = rng.shuffle(pool);
      const correct = `${a} - ${b} = ${diff}`;
      const c = U.buildChoices(correct, [
        `${cards[0]} - ${cards[1]} = ${diff}`,
        `${cards[2]} - ${cards[3]} = ${diff}`,
        `${a} - ${b - 1} = ${diff}`,
        `${a + 1} - ${b} = ${diff}`,
      ].filter(x => x !== correct), rng);
      return {
        stem: `주어진 수 중에서 두 수를 골라 차가 ${diff}가 되도록 바르게 만든 뺄셈식은 어느 것인가요?\n[ ${cards.join('   ')} ]`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${a} - ${b} = ${diff}입니다. 정답은 ${c.answer}입니다.`,
        params: { a, b, diff, cards },
      };
    }),

    // 17. 1-2_2단원_기본1_Q19 (중 -> 5) TPL_IMG_0205 (A_테마교체: 마커/붓/크레파스)
    def('1-2_2단원_기본1_Q19', 5, (rng) => {
      const c1 = rng.int(4, 7);
      const c2 = rng.int(15, 19);
      const c3 = rng.int(26, 29);
      // Ensure no-borrow c2 - c1
      const n1 = Math.min(c1, c2 % 10);
      const diff = c2 - n1;
      const svg = render('TPL_IMG_0205', {
        mode: 'rows',
        radius: 7.5,
        rows: [
          { item: 'marker', count: n1, groupBy10: false, color: '#ef4444' },
          { item: 'brush', count: c2, groupBy10: true, color: '#6366f1' },
          { item: 'crayon', count: c3, groupBy10: true, color: '#10b981' },
        ],
      });
      const c = U.buildChoices(`${diff}자루`, [`${diff - 2}자루`, `${diff - 1}자루`, `${diff + 1}자루`, `${diff + 2}자루`], rng);
      return {
        stem: `그림을 보고 붓(가운데 줄)은 마커(첫째 줄)보다 몇 자루 더 많은지 고르세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `붓은 ${c2}자루, 마커는 ${n1}자루이므로 ${c2} - ${n1} = ${diff}자루 더 많습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { n1, c2, c3, diff },
      };
    }),

    // 18. 1-2_2단원_기본1_Q20 (중 -> 6) TPL_IMG_0205 (A_테마교체)
    def('1-2_2단원_기본1_Q20', 6, (rng) => {
      const n1 = rng.int(4, 6);
      const o2 = rng.int(2, 5);
      const o3 = rng.int(o2 + 1, 9);
      const n2 = 10 + o2;
      const n3 = 20 + o3;
      const diff = n3 - n2;
      const svg = render('TPL_IMG_0205', {
        mode: 'rows',
        radius: 7.5,
        rows: [
          { item: 'marker', count: n1, groupBy10: false, color: '#ef4444' },
          { item: 'brush', count: n2, groupBy10: true, color: '#6366f1' },
          { item: 'crayon', count: n3, groupBy10: true, color: '#10b981' },
        ],
      });
      const c = U.buildChoices(`${diff}자루`, [`${diff - 2}자루`, `${diff + 1}자루`, `${diff + 3}자루`, `${diff + 5}자루`], rng);
      return {
        stem: `그림을 보고 크레파스(셋째 줄)는 붓(가운데 줄)보다 몇 자루 더 많은지 고르세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `크레파스는 ${n3}자루, 붓은 ${n2}자루이므로 ${n3} - ${n2} = ${diff}자루 더 많습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { n1, n2, n3, diff },
      };
    }),

    // 19. 1-2_2단원_기본2_Q01 (하 -> 1) TPL_IMG_0206
    def('1-2_2단원_기본2_Q01', 1, (rng) => {
      const tens = rng.int(2, 5);
      const startOnes = rng.int(1, 4);
      const addOnes = rng.int(2, 9 - startOnes);
      const a = tens * 10 + startOnes;
      const ans = a + addOnes;
      const svg = render('TPL_IMG_0206', { mode: 'hopRight', tens, startOnes, addOnes, color: rng.pick(['#2563eb', '#0ea5e9']) });
      return {
        stem: `그림을 보고 □ 안에 알맞은 수를 쓰세요.\n${a} + ${addOnes} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `${a}에 ${addOnes}를 더하면 ${ans}입니다.`,
        svg,
        params: { tens, startOnes, addOnes, ans },
      };
    }),

    // 20. 1-2_2단원_기본2_Q03 (하 -> 2)
    def('1-2_2단원_기본2_Q03', 2, (rng) => {
      const target = rng.pick([50, 60, 70, 80]);
      const pairs = [];
      for (let a = 10; a < target; a += 10) pairs.push(`${a} + ${target - a}`);
      const four = rng.sample(pairs, 4);
      const wrongSum = target === 80 ? 70 : target + 10;
      const wrongExpr = `${wrongSum - 20} + 20`;
      const c = U.buildChoices(wrongExpr, four, rng);
      return {
        stem: `계산 결과가 나머지와 다른 하나는 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `나머지 네 식의 계산 결과는 모두 ${target}이지만 ${c.answer} ${wrongExpr} = ${wrongSum}입니다. 정답은 ${c.answer}입니다.`,
        params: { target, wrongSum, wrongExpr },
      };
    }),

    // 21. 1-2_2단원_기본2_Q04 (하 -> 2)
    def('1-2_2단원_기본2_Q04', 2, (rng) => {
      const name = rng.pick(U.NAMES);
      const a = rng.pick([30, 40, 50, 60]);
      const b = rng.pick([10, 20, 30].filter(v => a + v <= 90));
      const ans = a + b;
      const c = U.buildChoices(`${ans}쪽`, [ans - 20, ans - 10, ans + 10, ans + 20, 40, 50, 60, 70, 80, 90].filter(v => v >= 20 && v <= 90 && v !== ans).map(v => `${v}쪽`), rng);
      return {
        stem: `${U.josa(name, '은/는')} 동화책을 어제는 ${a}쪽, 오늘은 ${b}쪽 읽었습니다. ${U.josa(name, '이/가')} 어제와 오늘 읽은 동화책은 모두 몇 쪽일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${a} + ${b} = ${ans}이므로 모두 ${ans}쪽입니다. 정답은 ${c.answer}입니다.`,
        params: { name, a, b, ans },
      };
    }),

    // 22. 1-2_2단원_기본2_Q05 (중 -> 4) TPL_IMG_0207
    def('1-2_2단원_기본2_Q05', 4, (rng) => {
      const [n1, n2] = rng.sample(U.NAMES, 2);
      const [a, b] = randAddNoCarry(rng, 2, 5);
      const ans = a + b;
      const svg = render('TPL_IMG_0207', {
        rows: [
          { rings: Math.floor(a / 10), loose: a % 10 },
          { rings: Math.floor(b / 10), loose: b % 10 },
        ],
      });
      const c = U.buildChoices(`${ans}개`, [`${ans - 2}개`, `${ans - 1}개`, `${ans + 1}개`, `${ans + 2}개`], rng);
      return {
        stem: `${U.josa(n1, '과/와')} ${U.josa(n2, '이/가')} 가지고 있는 구슬은 그림과 같습니다. 두 사람의 구슬은 모두 몇 개일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(n1, '은/는')} ${a}개, ${U.josa(n2, '은/는')} ${b}개이므로 모두 ${a} + ${b} = ${ans}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { n1, n2, a, b, ans },
      };
    }),

    // 23. 1-2_2단원_기본2_Q06 (중 -> 5)
    def('1-2_2단원_기본2_Q06', 5, (rng) => {
      const [a1, b1] = randAddNoCarry(rng, 2, 5);
      const [a2, b2] = randAddNoCarry(rng, 2, 5);
      const r1 = a1 + b1, r2 = a2 + b2;
      const ans = `${r1}, ${r2}`;
      const c = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1}, ${r2 - 1}`, `${r1 - 10}, ${r2}`, `${r1}, ${r2 + 10}`], rng);
      return {
        stem: `빈 곳에 들어갈 두 덧셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(가) ${a1} + ${b1}\n(나) ${a2} + ${b2}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `(가) ${a1} + ${b1} = ${r1}, (나) ${a2} + ${b2} = ${r2}입니다. 정답은 ${c.answer}입니다.`,
        params: { a1, b1, r1, a2, b2, r2 },
      };
    }),

    // 24. 1-2_2단원_기본2_Q07 (중 -> 6)
    def('1-2_2단원_기본2_Q07', 6, (rng) => {
      const thr = rng.int(65, 76);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const big1 = [Math.floor((thr + 3) / 10) * 10 - 20 + 2, 20 + ((thr + 3) % 10 > 2 ? (thr + 3) % 10 - 2 : 5)];
      // Directly pick clean no-carry pairs above/below thr
      const pickPair = (wantBig) => {
        for (let i = 0; i < 200; i++) {
          const [a, b] = randAddNoCarry(rng, 2, 6);
          const s = a + b;
          if (wantBig ? (s > thr && s <= 98) : (s < thr && s >= 45)) return { expr: `${a} + ${b}`, s, big: wantBig };
        }
        return wantBig ? { expr: '52 + 34', s: 86, big: true } : { expr: '21 + 32', s: 53, big: false };
      };
      const items = rng.shuffle([pickPair(true), pickPair(true), pickPair(false), pickPair(false)]);
      const good = items.map((x, i) => x.big ? labels[i] : null).filter(Boolean);
      const bad = labels.filter(l => !good.includes(l));
      const ans = good.join(', ');
      const c = U.buildChoices(ans, [
        bad.join(', '),
        `${good[0]}, ${bad[0]}`,
        `${good[1]}, ${bad[1]}`,
        `${good[0]}, ${bad[1]}`,
      ], rng);
      return {
        stem: `계산 결과가 ${thr}보다 큰 것을 모두 찾아 바르게 짝지은 것은 어느 것인가요?\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${items.map((x, i) => `${labels[i]}=${x.s}`).join(', ')}이므로 ${thr}보다 큰 것은 ${ans}입니다. 정답은 ${c.answer}입니다.`,
        params: { thr, items, ans },
      };
    }),

    // 25. 1-2_2단원_기본2_Q08 (상 -> 8) 서술형->단답
    def('1-2_2단원_기본2_Q08', 8, (rng) => {
      const [a, b] = randAddNoCarry(rng, 2, 5);
      const sum = a + b;
      const smallCnt = rng.int(2, 5);
      const smalls = rng.sample(Array.from({ length: Math.max(6, sum - 35) }, (_, i) => sum - 1 - i).filter(v => v >= 20), smallCnt);
      const bigs = rng.sample(Array.from({ length: Math.max(6, 98 - sum) }, (_, i) => sum + 1 + i).filter(v => v <= 99), 8 - smallCnt);
      const list = rng.shuffle([...smalls, ...bigs]);
      return {
        stem: `주어진 수 중에서 ${a} + ${b}보다 작은 수는 모두 몇 개인지 수만 쓰세요.\n[ ${list.join('   ')} ]`,
        answerType: 'short',
        answer: String(smallCnt),
        solution: `${a} + ${b} = ${sum}이고, ${sum}보다 작은 수는 ${smalls.sort((x, y) => x - y).join(', ')}로 모두 ${smallCnt}개입니다.`,
        params: { a, b, sum, list, smallCnt },
      };
    }),

    // 26. 1-2_2단원_기본2_Q09 (하 -> 3)
    def('1-2_2단원_기본2_Q09', 3, (rng) => {
      const t1 = rng.int(3, 6), o1 = rng.int(5, 9), s1 = rng.int(2, o1 - 1);
      const t2 = rng.int(5, 9), o2 = rng.int(4, 9), s2 = rng.int(1, o2 - 1);
      const a1 = t1 * 10 + o1, r1 = a1 - s1;
      const a2 = t2 * 10 + o2, r2 = a2 - s2;
      const ans = `${r1}, ${r2}`;
      const c = U.buildChoices(ans, [`${r1 - 1}, ${r2}`, `${r1 + 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1}, ${r2 - 1}`], rng);
      return {
        stem: `두 뺄셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${a1} - ${s1}\n(2) ${a2} - ${s2}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `(1) ${a1} - ${s1} = ${r1}, (2) ${a2} - ${s2} = ${r2}입니다. 정답은 ${c.answer}입니다.`,
        params: { a1, s1, r1, a2, s2, r2 },
      };
    }),

    // 27. 1-2_2단원_기본2_Q10 (중 -> 4)
    def('1-2_2단원_기본2_Q10', 4, (rng) => {
      const name = rng.pick(U.NAMES);
      const t = rng.int(3, 7), o = rng.int(5, 9), use = rng.int(2, o - 1);
      const total = t * 10 + o, ans = total - use;
      const c = U.buildChoices(`${ans}장`, [`${ans - 2}장`, `${ans - 1}장`, `${ans + 1}장`, `${ans + 2}장`], rng);
      return {
        stem: `${U.josa(name, '은/는')} 색종이를 ${total}장 가지고 있었습니다. 그중 종이학을 접는 데 ${use}장을 사용하였다면 남은 색종이는 모두 몇 장인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${total} - ${use} = ${ans}이므로 남은 색종이는 ${ans}장입니다. 정답은 ${c.answer}입니다.`,
        params: { name, total, use, ans },
      };
    }),

    // 28. 1-2_2단원_기본2_Q11 (하 -> 2) TPL_IMG_0208 (A_테마교체: 아이스크림 -> 컵케이크/막대사탕)
    def('1-2_2단원_기본2_Q11', 2, (rng) => {
      const totalRows = rng.int(4, 6);
      const boxedRows = rng.int(2, totalRows - 1);
      const left = (totalRows - boxedRows) * 10;
      const theme = rng.pick([
        { item: 'cupcake', name: '컵케이크', color: '#f472b6' },
        { item: 'lollipop', name: '막대사탕', color: '#fb7185' },
      ]);
      const svg = render('TPL_IMG_0208', { mode: 'boxOutRows', totalRows, boxedRows, perRow: 10, item: theme.item, color: theme.color });
      return {
        stem: `그림의 ${theme.name} ${totalRows * 10}개에서 묶어 뺀 ${boxedRows * 10}개를 빼면 몇 개가 남는지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(left),
        solution: `${totalRows * 10} - ${boxedRows * 10} = ${left}이므로 ${left}개가 남습니다.`,
        svg,
        params: { totalRows, boxedRows, left, theme: theme.item },
      };
    }),

    // 29. 1-2_2단원_기본2_Q12 (중 -> 4)
    def('1-2_2단원_기본2_Q12', 4, (rng) => {
      const item = rng.pick(U.ITEMS_FRUIT);
      const total = rng.pick([60, 70, 80, 90]);
      const sold = rng.pick([10, 20, 30, 40].filter(v => v < total));
      const ans = total - sold;
      const c = U.buildChoices(`${ans}개`, [10, 20, 30, 40, 50, 60, 70].filter(v => v !== ans).map(v => `${v}개`), rng);
      return {
        stem: `가게에 있던 ${item} ${total}개 중 ${sold}개가 팔렸다면 남은 ${U.josa(item, '은/는')} 몇 개인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${total} - ${sold} = ${ans}이므로 남은 ${U.josa(item, '은/는')} ${ans}개입니다. 정답은 ${c.answer}입니다.`,
        params: { item, total, sold, ans },
      };
    }),

    // 30. 1-2_2단원_기본2_Q13 (중 -> 5)
    def('1-2_2단원_기본2_Q13', 5, (rng) => {
      const [a1, b1] = randSubNoBorrow(rng);
      const [a2, b2] = randSubNoBorrow(rng);
      const r1 = a1 - b1, r2 = a2 - b2;
      const ans = `${r1}, ${r2}`;
      const c = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1 - 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1}, ${r2 - 1}`], rng);
      return {
        stem: `두 뺄셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${a1} - ${b1}\n(2) ${a2} - ${b2}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `(1) ${a1} - ${b1} = ${r1}, (2) ${a2} - ${b2} = ${r2}입니다. 정답은 ${c.answer}입니다.`,
        params: { a1, b1, r1, a2, b2, r2 },
      };
    }),

    // 31. 1-2_2단원_기본2_Q14 (중 -> 6)
    def('1-2_2단원_기본2_Q14', 6, (rng) => {
      const labels = ['㉠', '㉡', '㉢'];
      const vals = rng.sample([12, 23, 33, 41, 52, 61], 3);
      const mkSub = (v) => {
        const b = rng.int(11, Math.min(35, 98 - v));
        // ensure no borrow: (v+b) ones >= b ones -> v ones + b ones <= 9
        const bo = rng.int(1, Math.max(1, 9 - (v % 10)));
        const bt = rng.int(1, Math.max(1, 8 - Math.floor(v / 10)));
        const bNum = bt * 10 + bo;
        return { expr: `${v + bNum} - ${bNum}`, v };
      };
      const items = rng.shuffle(vals.map(mkSub));
      const order = items.map((x, i) => ({ label: labels[i], v: x.v })).sort((a, b) => b.v - a.v).map(x => x.label);
      const ans = order.join(', ');
      const perms = [
        [order[0], order[2], order[1]].join(', '),
        [order[1], order[0], order[2]].join(', '),
        [order[2], order[1], order[0]].join(', '),
        [order[1], order[2], order[0]].join(', '),
      ];
      const c = U.buildChoices(ans, perms, rng);
      return {
        stem: `계산 결과가 가장 큰 것부터 차례로 기호를 바르게 나열한 것은 어느 것인가요?\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${items.map((x, i) => `${labels[i]}=${x.v}`).join(', ')}이므로 큰 것부터 차례로 쓰면 ${ans}입니다. 정답은 ${c.answer}입니다.`,
        params: { items, ans },
      };
    }),

    // 32. 1-2_2단원_기본2_Q15 (상 -> 7) 서술형->단답
    def('1-2_2단원_기본2_Q15', 7, (rng) => {
      const [n1, n2] = rng.sample(U.NAMES, 2);
      const item = rng.pick(['고추', '방울토마토', '딸기', '오이']);
      const t = rng.int(4, 7), o1 = rng.int(5, 9), o2 = rng.int(1, o1 - 1);
      const a = t * 10 + o1, b = t * 10 + o2;
      const diff = a - b;
      return {
        stem: `${U.josa(n1, '과/와')} ${U.josa(n2, '은/는')} 주말 농장 체험을 했습니다. ${U.josa(item, '을/를')} ${U.josa(n1, '은/는')} ${a}개, ${U.josa(n2, '은/는')} ${b}개 땄다면 ${U.josa(n1, '은/는')} ${n2}보다 몇 개 더 땄는지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(diff),
        solution: `${a} - ${b} = ${diff}이므로 ${diff}개 더 땄습니다.`,
        params: { n1, n2, item, a, b, diff },
      };
    }),

    // 33. 1-2_2단원_기본2_Q16 (상 -> 8)
    def('1-2_2단원_기본2_Q16', 8, (rng) => {
      const base = rng.int(55, 72);
      const big = base + rng.int(5, 10);
      const mkAdd = (s) => {
        const t1 = rng.int(1, Math.floor(s / 10) - 1);
        const o1 = rng.int(0, s % 10);
        return `${t1 * 10 + o1} + ${s - (t1 * 10 + o1)}`;
      };
      const mkSub = (s) => {
        const bt = rng.int(1, Math.min(2, 9 - Math.floor(s / 10)));
        const bo = rng.int(0, 9 - (s % 10));
        const b = bt * 10 + bo;
        return `${s + b} - ${b}`;
      };
      const correct = mkSub(big);
      const wrongs = [mkAdd(base), mkAdd(base - 4), mkSub(base - 2), mkSub(base - 6)];
      const c = U.buildChoices(correct, wrongs, rng);
      return {
        stem: `계산 결과가 가장 큰 식을 찾아보세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${correct}의 계산 결과가 ${big}로 가장 큽니다. 정답은 ${c.answer}입니다.`,
        params: { big, correct },
      };
    }),

    // 34. 1-2_2단원_기본2_Q17 (중 -> 6)
    def('1-2_2단원_기본2_Q17', 6, (rng) => {
      const minO = rng.int(1, 4), maxO = rng.int(minO + 1, 9);
      const minV = rng.int(1, 3) * 10 + minO;
      const maxV = rng.int(6, 9) * 10 + maxO;
      const m1 = rng.int(minV + 5, maxV - 10);
      const m2 = rng.int(minV + 5, maxV - 10);
      const list = rng.shuffle([minV, maxV, m1, m2 === m1 ? m1 + 2 : m2]);
      const diff = maxV - minV;
      const c = U.buildChoices(String(diff), [diff - 10, diff + 10, diff - 2, maxV - m1].filter(v => v > 0 && v !== diff), rng);
      return {
        stem: `주어진 수 중 가장 큰 수와 가장 작은 수의 차는 얼마인가요?\n[ ${list.join('   ')} ]`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `가장 큰 수는 ${maxV}, 가장 작은 수는 ${minV}이므로 차는 ${maxV} - ${minV} = ${diff}입니다. 정답은 ${c.answer}입니다.`,
        params: { list, maxV, minV, diff },
      };
    }),

    // 35. 1-2_2단원_기본2_Q18 (중 -> 5) TPL_IMG_0209 (A_테마교체)
    def('1-2_2단원_기본2_Q18', 5, (rng) => {
      const o1 = rng.int(5, 9), o2 = rng.int(1, o1 - 1), o3 = rng.int(1, o2);
      const c1 = 20 + o1, c2 = 20 + o2, c3 = 10 + o3;
      const diff = c1 - c2;
      const svg = render('TPL_IMG_0209', {
        mode: 'labeledBoxes',
        rows: [
          { label: '역사책', count: c1, color: '#3b82f6' },
          { label: '동화책', count: c2, color: '#22c55e' },
          { label: '과학책', count: c3, color: '#ec4899' },
        ],
      });
      return {
        stem: `그림을 보고 역사책은 동화책보다 몇 권 더 많은지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(diff),
        solution: `역사책은 ${c1}권, 동화책은 ${c2}권이므로 ${c1} - ${c2} = ${diff}권 더 많습니다.`,
        svg,
        params: { c1, c2, c3, diff },
      };
    }),

    // 36. 1-2_2단원_기본2_Q19 (중 -> 5) TPL_IMG_0209
    def('1-2_2단원_기본2_Q19', 5, (rng) => {
      const o1 = rng.int(5, 9), o2 = rng.int(2, o1 - 1), o3 = rng.int(1, o1 - 2);
      const c1 = 20 + o1, c2 = 20 + o2, c3 = 10 + o3;
      const diff = c1 - c3;
      const svg = render('TPL_IMG_0209', {
        mode: 'labeledBoxes',
        rows: [
          { label: '역사책', count: c1, color: '#3b82f6' },
          { label: '동화책', count: c2, color: '#22c55e' },
          { label: '과학책', count: c3, color: '#ec4899' },
        ],
      });
      const c = U.buildChoices(`${diff}권`, [`${diff - 2}권`, `${diff - 1}권`, `${diff + 1}권`, `${diff + 2}권`], rng);
      return {
        stem: `그림을 보고 역사책은 과학책보다 몇 권 더 많은지 고르세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `역사책은 ${c1}권, 과학책은 ${c3}권이므로 ${c1} - ${c3} = ${diff}권 더 많습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { c1, c2, c3, diff },
      };
    }),

    // 37. 1-2_2단원_기본2_Q20 (상 -> 9) TPL_IMG_0209 서술형->단답
    def('1-2_2단원_기본2_Q20', 9, (rng) => {
      const o2 = rng.int(2, 5), o3 = rng.int(2, 9 - o2);
      const sum23 = 30 + o2 + o3;
      const o1 = rng.int(1, o2 + o3 - 1);
      const c1 = 20 + o1, c2 = 20 + o2, c3 = 10 + o3;
      const diff = sum23 - c1;
      const svg = render('TPL_IMG_0209', {
        mode: 'labeledBoxes',
        rows: [
          { label: '역사책', count: c1, color: '#3b82f6' },
          { label: '동화책', count: c2, color: '#22c55e' },
          { label: '과학책', count: c3, color: '#ec4899' },
        ],
      });
      return {
        stem: `그림에서 동화책과 과학책의 수의 합은 역사책보다 몇 권 더 많은지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(diff),
        solution: `동화책과 과학책의 합은 ${c2} + ${c3} = ${sum23}권이고, 역사책은 ${c1}권이므로 ${sum23} - ${c1} = ${diff}권 더 많습니다.`,
        svg,
        params: { c1, c2, c3, sum23, diff },
      };
    }),

    // 38. 1-2_2단원_기본3_Q01 (하 -> 1) TPL_IMG_0210
    def('1-2_2단원_기본3_Q01', 1, (rng) => {
      const tens = rng.int(3, 7);
      const ones = rng.int(2, 9);
      const ans = tens * 10 + ones;
      const svg = render('TPL_IMG_0210', { mode: 'addBoxes', tens, ones, color: rng.pick(['#2563eb', '#0284c7']) });
      return {
        stem: `그림을 보고 □ 안에 알맞은 수를 쓰세요.\n${tens * 10} + ${ones} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `${tens * 10} + ${ones} = ${ans}입니다.`,
        svg,
        params: { tens, ones, ans },
      };
    }),

    // 39. 1-2_2단원_기본3_Q02 (하 -> 3) TPL_IMG_0211
    def('1-2_2단원_기본3_Q02', 3, (rng) => {
      const s1 = rng.pick([40, 50, 60, 70]), d1 = rng.int(2, 9);
      const s2 = rng.pick([20, 30, 40]), d2 = rng.pick([20, 30, 40]);
      const r1 = s1 + d1, r2 = s2 + d2;
      const svg = render('TPL_IMG_0211', {
        mode: 'twoRows',
        rows: [
          { start: s1, op: `+${d1}`, end: '' },
          { start: s2, op: `+${d2}`, end: '' },
        ],
      });
      const ans = `${r1}, ${r2}`;
      const c = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1}, ${r2 + 10}`, `${r1 - 1}, ${r2}`, `${r1}, ${r2 - 10}`], rng);
      return {
        stem: `그림의 빈칸에 알맞은 두 수를 위에서부터 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${s1} + ${d1} = ${r1}, ${s2} + ${d2} = ${r2}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { s1, d1, r1, s2, d2, r2 },
      };
    }),

    // 40. 1-2_2단원_기본3_Q03 (중 -> 5)
    def('1-2_2단원_기본3_Q03', 5, (rng) => {
      const [a, b] = randAddNoCarry(rng, 4, 6);
      const best = a + b;
      const correct = `${a} + ${b}`;
      const wrongs = [];
      for (let i = 0; i < 4; i++) {
        const s = best - (i + 1) * 5 - rng.int(1, 3);
        const t1 = Math.max(1, Math.floor(s / 20));
        const o1 = Math.floor((s % 10) / 2);
        const x = t1 * 10 + o1;
        wrongs.push(`${x} + ${s - x}`);
      }
      const c = U.buildChoices(correct, wrongs, rng);
      return {
        stem: `계산 결과가 가장 큰 식을 찾아보세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${a} + ${b} = ${best}로 가장 큽니다. 정답은 ${c.answer}입니다.`,
        params: { a, b, best },
      };
    }),

    // 41. 1-2_2단원_기본3_Q04 (중 -> 6) TPL_IMG_0212
    def('1-2_2단원_기본3_Q04', 6, (rng) => {
      const [a, b] = randAddNoCarry(rng, 2, 5);
      const ans = a + b;
      const d1 = rng.int(12, 35), d2 = rng.int(22, 48);
      const svg = render('TPL_IMG_0212', {
        mode: 'shapesRow',
        items: [
          { shape: 'heart', color: '#ef4444', num: a },
          { shape: 'star', color: '#38bdf8', num: d1 },
          { shape: 'heart', color: '#fde047', num: b },
          { shape: 'diamond', color: '#4ade80', num: d2 },
        ],
      });
      const c = U.buildChoices(String(ans), [a + d1, b + d2, ans - 10, ans + 10].filter(v => v > 0 && v !== ans && v <= 99), rng);
      return {
        stem: `그림에서 같은 모양(하트) 안에 있는 두 수의 합은 얼마인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `하트 모양에 있는 두 수는 ${a}와 ${b}이므로 합은 ${a} + ${b} = ${ans}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { a, b, ans },
      };
    }),

    // 42. 1-2_2단원_기본3_Q05 (상 -> 8) TPL_IMG_0213 (C_동형오리지널)
    def('1-2_2단원_기본3_Q05', 8, (rng) => {
      const [n1, n2] = rng.sample(['소연', '수민', '지우', '현우', '하윤', '민준'], 2);
      const [a1, b1] = randAddNoCarry(rng, 1, 4);
      let [a2, b2] = randAddNoCarry(rng, 1, 4);
      if (a1 + b1 === a2 + b2) a2 += (a2 % 10 < 8 ? 1 : -1);
      const s1 = a1 + b1, s2 = a2 + b2;
      const svg = render('TPL_IMG_0213', {
        speakers: [
          { name: n1, role: 'girl', shirt: '#f97316', text: `난 빨간 고추 ${a1}개와\n파란 고추 ${b1}개를 땄어.` },
          { name: n2, role: 'boy', shirt: '#38bdf8', text: `난 빨간 고추 ${a2}개와\n파란 고추 ${b2}개를 땄어.` },
        ],
      });
      const winner = s1 > s2 ? n1 : n2;
      return {
        stem: `그림을 보고 고추를 더 많이 딴 사람은 누구인지 이름을 쓰세요.`,
        answerType: 'short',
        answer: winner,
        solution: `${U.josa(n1, '은/는')} ${a1} + ${b1} = ${s1}개, ${U.josa(n2, '은/는')} ${a2} + ${b2} = ${s2}개를 땄으므로 더 많이 딴 사람은 ${winner}입니다.`,
        svg,
        params: { n1, n2, s1, s2, winner },
      };
    }),

    // 43. 1-2_2단원_기본3_Q07 (상 -> 7)
    def('1-2_2단원_기본3_Q07', 7, (rng) => {
      const labels = ['㉠', '㉡', '㉢'];
      const vals = rng.sample([11, 14, 21, 25, 32, 41], 3);
      const mkSub = (v) => {
        const bt = rng.int(1, Math.max(1, 8 - Math.floor(v / 10)));
        const bo = rng.int(1, Math.max(1, 9 - (v % 10)));
        const b = bt * 10 + bo;
        return { expr: `${v + b} - ${b}`, v };
      };
      const items = rng.shuffle(vals.map(mkSub));
      const minV = Math.min(...items.map(x => x.v));
      const ans = labels[items.findIndex(x => x.v === minV)];
      return {
        stem: `계산 결과가 가장 작은 것의 기호를 쓰세요.\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'short',
        answer: ans,
        solution: `${items.map((x, i) => `${labels[i]}=${x.v}`).join(', ')}이므로 가장 작은 것은 ${ans}(${minV})입니다.`,
        params: { items, ans },
      };
    }),

    // 44. 1-2_2단원_기본3_Q08 (중 -> 4)
    def('1-2_2단원_기본3_Q08', 4, (rng) => {
      const b = rng.int(11, 15);
      const diff = rng.int(1, Math.min(4, 9 - (b % 10)));
      const a = b + diff;
      const c = U.buildChoices(`${diff}일`, ['1일', '2일', '3일', '4일', '5일'].filter(x => x !== `${diff}일`), rng);
      return {
        stem: `지난달에 비가 온 날은 ${a}일이었고 안 온 날은 ${b}일이었습니다. 비가 온 날은 안 온 날보다 며칠 더 많았을까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${a} - ${b} = ${diff}이므로 ${diff}일 더 많았습니다. 정답은 ${c.answer}입니다.`,
        params: { a, b, diff },
      };
    }),

    // 45. 1-2_2단원_기본3_Q09 (중 -> 5) TPL_IMG_0214 (A_테마교체: 딸기/키위/블루베리 or 레몬/사탕/쿠키)
    def('1-2_2단원_기본3_Q09', 5, (rng) => {
      const o1 = rng.int(2, 5), o2 = rng.int(0, 9 - o1);
      const n1 = 10 + o1, n2 = 10 + o2, n3 = rng.int(16, 19);
      const ans = n1 + n2;
      const theme = rng.pick([
        [
          { label: '딸기', item: 'strawberry', color: '#ef4444' },
          { label: '키위', item: 'kiwi', color: '#84cc16' },
          { label: '블루베리', item: 'blueberry', color: '#4f46e5' },
        ],
        [
          { label: '레몬', item: 'lemon', color: '#facc15' },
          { label: '사탕', item: 'candy', color: '#ec4899' },
          { label: '쿠키', item: 'cookie', color: '#d97706' },
        ],
      ]);
      const svg = render('TPL_IMG_0214', {
        mode: 'table3',
        cols: [
          { label: theme[0].label, item: theme[0].item, count: n1, perRow: 3, color: theme[0].color },
          { label: theme[1].label, item: theme[1].item, count: n2, perRow: 3, color: theme[1].color },
          { label: theme[2].label, item: theme[2].item, count: n3, perRow: 4, color: theme[2].color },
        ],
      });
      return {
        stem: `그림을 보고 ${U.josa(theme[0].label, '과/와')} ${U.josa(theme[1].label, '은/는')} 모두 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `${U.josa(theme[0].label, '은/는')} ${n1}개, ${U.josa(theme[1].label, '은/는')} ${n2}개이므로 모두 ${n1} + ${n2} = ${ans}개입니다.`,
        svg,
        params: { n1, n2, n3, ans },
      };
    }),

    // 46. 1-2_2단원_기본3_Q10 (중 -> 5) TPL_IMG_0214 (A_테마교체)
    def('1-2_2단원_기본3_Q10', 5, (rng) => {
      const o1 = rng.int(2, 5);
      const diff = rng.int(1, 9 - o1);
      const n1 = 10 + o1, n2 = 10 + rng.int(0, 4), n3 = n1 + diff;
      const theme = rng.pick([
        [
          { label: '딸기', item: 'strawberry', color: '#ef4444' },
          { label: '키위', item: 'kiwi', color: '#84cc16' },
          { label: '블루베리', item: 'blueberry', color: '#4f46e5' },
        ],
        [
          { label: '레몬', item: 'lemon', color: '#facc15' },
          { label: '사탕', item: 'candy', color: '#ec4899' },
          { label: '쿠키', item: 'cookie', color: '#d97706' },
        ],
      ]);
      const svg = render('TPL_IMG_0214', {
        mode: 'table3',
        cols: [
          { label: theme[0].label, item: theme[0].item, count: n1, perRow: 3, color: theme[0].color },
          { label: theme[1].label, item: theme[1].item, count: n2, perRow: 3, color: theme[1].color },
          { label: theme[2].label, item: theme[2].item, count: n3, perRow: 4, color: theme[2].color },
        ],
      });
      const c = U.buildChoices(`${diff}개`, [1, 2, 3, 4, 5, 6].filter(v => v !== diff).map(v => `${v}개`), rng);
      return {
        stem: `그림을 보고 ${U.josa(theme[2].label, '은/는')} ${theme[0].label}보다 몇 개 더 많은지 고르세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(theme[2].label, '은/는')} ${n3}개, ${U.josa(theme[0].label, '은/는')} ${n1}개이므로 ${n3} - ${n1} = ${diff}개 더 많습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { n1, n2, n3, diff },
      };
    }),

    // 47. 1-2_2단원_기본4_Q01 (하 -> 3)
    def('1-2_2단원_기본4_Q01', 3, (rng) => {
      const d = rng.int(2, 6), t1 = rng.int(3, 7), o1 = rng.int(1, 9 - d);
      const a1 = t1 * 10 + o1, r1 = d + a1;
      const t2 = rng.pick([30, 40, 50]), t3 = rng.pick([20, 30, 40]);
      const r2 = t2 + t3;
      const ans = `${r1}, ${r2}`;
      const c = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1 - 1}, ${r2}`, `${r1}, ${r2 + 10}`, `${r1}, ${r2 - 10}`], rng);
      return {
        stem: `두 덧셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${d} + ${a1}\n(2) ${t2} + ${t3}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `(1) ${d} + ${a1} = ${r1}, (2) ${t2} + ${t3} = ${r2}입니다. 정답은 ${c.answer}입니다.`,
        params: { d, a1, r1, t2, t3, r2 },
      };
    }),

    // 48. 1-2_2단원_기본4_Q02 (중 -> 5)
    def('1-2_2단원_기본4_Q02', 5, (rng) => {
      const base = rng.pick([11, 12, 21, 22, 31]);
      const a1 = rng.int(3, 9 - (base % 10));
      const a2 = rng.pick([20, 30, 40]);
      const a3 = rng.int(4, 6) * 10 + rng.int(1, 9 - (base % 10));
      const r1 = base + a1, r2 = base + a2, r3 = base + a3;
      const ans = `${r1}, ${r2}, ${r3}`;
      const c = U.buildChoices(ans, [
        `${r1 + 1}, ${r2}, ${r3}`,
        `${r1}, ${r2 + 10}, ${r3}`,
        `${r1}, ${r2}, ${r3 - 1}`,
        `${r1 - 1}, ${r2}, ${r3}`,
      ], rng);
      return {
        stem: `${base}에 각각 ${a1}, ${a2}, ${U.josa(a3, '을/를')} 더한 값을 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${base}+${a1}=${r1}, ${base}+${a2}=${r2}, ${base}+${a3}=${r3}입니다. 정답은 ${c.answer}입니다.`,
        params: { base, a1, a2, a3, r1, r2, r3 },
      };
    }),

    // 49. 1-2_2단원_기본4_Q03 (중 -> 5)
    def('1-2_2단원_기본4_Q03', 5, (rng) => {
      const [a, b] = randAddNoCarry(rng, 2, 5);
      const sum = a + b;
      const correct = `${Math.floor(sum / 10) * 10} + ${sum % 10}`;
      const wrongs = [
        `${Math.floor(sum / 10) * 10 - 10} + ${sum % 10 + 1 <= 9 ? sum % 10 + 1 : 0}`,
        `${a + 10} + ${b}`,
        `${a} + ${b - 1}`,
        `${a - 1} + ${b + 2}`,
      ];
      const c = U.buildChoices(correct, wrongs, rng);
      return {
        stem: `주어진 식과 계산 결과가 같은 식을 찾아보세요.\n[ ${a} + ${b} ]`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${a} + ${b} = ${sum}이고, ${correct} = ${sum}입니다. 정답은 ${c.answer}입니다.`,
        params: { a, b, sum, correct },
      };
    }),

    // 50. 1-2_2단원_기본4_Q04 (상 -> 9) 서술형->객관식
    def('1-2_2단원_기본4_Q04', 9, (rng) => {
      const g1 = rng.int(3, 6), g2 = rng.int(2, 6);
      const o1 = rng.int(1, 9 - g2), t2 = rng.int(1, 9 - g1);
      const sumT = g1 + t2, sumO = o1 + g2;
      const ans = `㉠ ${g1}, ㉡ ${g2}`;
      const c = U.buildChoices(ans, [
        `㉠ ${g1 + 1}, ㉡ ${g2}`,
        `㉠ ${g1}, ㉡ ${g2 + 1}`,
        `㉠ ${g2}, ㉡ ${g1}`,
        `㉠ ${g1 - 1}, ㉡ ${g2}`,
      ], rng);
      return {
        stem: `덧셈식 (㉠${o1}) + (${t2}㉡) = ${sumT * 10 + sumO}에서 ㉠과 ㉡에 들어갈 숫자를 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `일의 자리 ${o1} + ㉡ = ${sumO}이므로 ㉡ = ${g2}, 십의 자리 ㉠ + ${t2} = ${sumT}이므로 ㉠ = ${g1}입니다. 정답은 ${c.answer}입니다.`,
        params: { g1, g2, o1, t2, sumT, sumO },
      };
    }),

    // 51. 1-2_2단원_기본4_Q05 (중 -> 4)
    def('1-2_2단원_기본4_Q05', 4, (rng) => {
      const name = rng.pick(U.NAMES);
      const o1 = rng.int(1, 5), o2 = rng.int(1, 9 - o1);
      const boys = 10 + o1, girls = 10 + o2, total = boys + girls;
      const c = U.buildChoices(`${total}명`, [`${total - 2}명`, `${total - 1}명`, `${total + 1}명`, `${total + 2}명`], rng);
      return {
        stem: `${name}네 반 남학생은 ${boys}명이고 여학생은 ${girls}명입니다. ${name}네 반 학생은 모두 몇 명일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${boys} + ${girls} = ${total}이므로 모두 ${total}명입니다. 정답은 ${c.answer}입니다.`,
        params: { name, boys, girls, total },
      };
    }),

    // 52. 1-2_2단원_기본4_Q06 (하 -> 2) TPL_IMG_0215
    def('1-2_2단원_기본4_Q06', 2, (rng) => {
      const total = rng.int(16, 29);
      const right = rng.int(2, Math.min(8, total % 10));
      const left = total - right;
      const svg = render('TPL_IMG_0215', {
        mode: 'tape',
        leftLabel: '㉠',
        rightLabel: String(right),
        totalLabel: String(total),
        ratio: Math.max(0.35, Math.min(0.7, left / total)),
        leftColor: '#fde047',
        rightColor: '#7dd3fc',
      });
      const c = U.buildChoices(String(left), [left - 2, left - 1, left + 1, left + 2], rng);
      return {
        stem: `그림에서 ㉠에 알맞은 수는 얼마인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${total} - ${right} = ${left}이므로 ㉠은 ${left}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { total, right, left },
      };
    }),

    // 53. 1-2_2단원_기본4_Q07 (중 -> 6)
    def('1-2_2단원_기본4_Q07', 6, (rng) => {
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const vals = [30, 40, 50, 60];
      const items = rng.shuffle(vals.map(v => {
        const b = rng.pick([10, 20, 30].filter(x => v + x <= 90));
        return { expr: `${v + b} - ${b}`, v };
      }));
      const order = items.map((x, i) => ({ l: labels[i], v: x.v })).sort((a, b) => b.v - a.v).map(x => x.l);
      const ans = order.join(', ');
      const c = U.buildChoices(ans, [
        [order[0], order[1], order[3], order[2]].join(', '),
        [order[0], order[2], order[1], order[3]].join(', '),
        [order[1], order[0], order[2], order[3]].join(', '),
        [order[3], order[2], order[1], order[0]].join(', '),
      ], rng);
      return {
        stem: `계산 결과가 가장 큰 것부터 차례로 기호를 바르게 나열한 것은 어느 것인가요?\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${items.map((x, i) => `${labels[i]}=${x.v}`).join(', ')}이므로 큰 것부터 쓰면 ${ans}입니다. 정답은 ${c.answer}입니다.`,
        params: { items, ans },
      };
    }),

    // 54. 1-2_2단원_기본4_Q08 (중 -> 4)
    def('1-2_2단원_기본4_Q08', 4, (rng) => {
      const [a, b] = randSubNoBorrow(rng);
      const diff = a - b;
      return {
        stem: `두 수 ${U.josa(a, '과/와')} ${b}의 차를 구하여 쓰세요.`,
        answerType: 'short',
        answer: String(diff),
        solution: `${a} - ${b} = ${diff}입니다.`,
        params: { a, b, diff },
      };
    }),

    // 55. 1-2_2단원_기본4_Q09 (중 -> 6)
    def('1-2_2단원_기본4_Q09', 6, (rng) => {
      const name = rng.pick(U.NAMES);
      const o1 = rng.int(5, 9), o2 = rng.int(1, o1 - 1);
      const grand = rng.pick([60, 70, 80]) + o1;
      const kid = 10 + o2;
      const diff = grand - kid;
      const c = U.buildChoices(`${diff}살`, [`${diff + 4}살`, `${diff + 10}살`, `${diff - 10}살`, `${diff - 2}살`].filter(x => !x.startsWith('-')), rng);
      return {
        stem: `할아버지의 연세는 ${U.numToNative(grand)} 살이고 ${U.josa(name, '은/는')} ${U.numToNative(kid)} 살입니다. 할아버지는 ${name}보다 몇 살이 더 많을까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `할아버지는 ${grand}살, ${U.josa(name, '은/는')} ${kid}살이므로 ${grand} - ${kid} = ${diff}살 더 많습니다. 정답은 ${c.answer}입니다.`,
        params: { name, grand, kid, diff },
      };
    }),

    // 56. 1-2_2단원_기본4_Q10 (상 -> 9) TPL_IMG_0216
    def('1-2_2단원_기본4_Q10', 9, (rng) => {
      const digits = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const sorted = digits.slice().sort((a, b) => a - b);
      // Max difference: (d3*10 + d2) - (d0*10 + d1) -> note d2 > d1 always, so no borrow!
      const big = sorted[3] * 10 + sorted[2];
      const small = sorted[0] * 10 + sorted[1];
      const diff = big - small;
      const svg = render('TPL_IMG_0216', {
        mode: 'cardRow',
        items: [
          { num: digits[0], bg: '#dcfce7', border: '#22c55e' },
          { num: digits[1], bg: '#fef9c3', border: '#eab308' },
          { num: digits[2], bg: '#dbeafe', border: '#3b82f6' },
          { num: digits[3], bg: '#ede9fe', border: '#8b5cf6' },
        ],
      });
      const c = U.buildChoices(String(diff), [
        (sorted[3] * 10 + sorted[1]) - (sorted[0] * 10 + sorted[2]),
        (sorted[3] * 10 + sorted[2]) - (sorted[1] * 10 + sorted[0]),
        diff + 2,
        diff - 2,
      ].filter(v => v > 0 && v !== diff), rng);
      return {
        stem: `그림의 수 카드 4장을 한 번씩 사용하여 차가 가장 큰 두 자리 수의 뺄셈식을 만들고 계산한 값은 얼마인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `가장 큰 수 ${big}에서 가장 작은 수 ${small}을 빼면 ${big} - ${small} = ${diff}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { digits, big, small, diff },
      };
    }),
  ];

  return GENERATORS;
});

;
/* Grade 1 Semester 2 - Unit 3 (여러 가지 모양) Dynamic Generators (56 items) */
(function (root, factory) {
  const PT = (typeof require === 'function') ? require('./pt_bundle.js') : root.PT_BUNDLE;
  const U = (typeof require === 'function') ? require('./prng_utils.js') : root.PRNG_UTILS;
  const api = factory(PT, U);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.UNIT3_GENERATORS = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (PT, U) {
  'use strict';

  const UNIT = '3단원';
  const render = (id, params) => PT.renderTemplate(id, params);

  const PALETTES = [
    { fill: '#9ca3af', stroke: '#1f2937' },
    { fill: '#93c5fd', stroke: '#1e3a8a' },
    { fill: '#a7f3d0', stroke: '#065f46' },
    { fill: '#fde68a', stroke: '#78350f' },
    { fill: '#fbcfe8', stroke: '#831843' },
    { fill: '#c4b5fd', stroke: '#4c1d95' },
  ];

  function def(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed = 1) {
        const rng = U.createRng(seed, sourceId);
        const r = fn(rng);
        return {
          stem: r.stem,
          choices: r.choices || [],
          answer: String(r.answer),
          answerType: r.answerType,
          solution: r.solution,
          svg: r.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: r.params || {},
        };
      },
    };
  }

  const GENERATORS = [
    // 01. 1-2_3단원_기본1_Q01 (하 -> 1) TPL_IMG_0218 (1.책=□, 2.삼각자=△, 3.접시=○)
    def('1-2_3단원_기본1_Q01', 1, (rng) => {
      const bookTitle = rng.pick(['동화책', '그림책', '수학책', '이야기책']);
      const svg = render('TPL_IMG_0218', {
        bookTitle,
        bookColor: rng.pick(['#fde68a', '#fbcfe8', '#bfdbfe']),
        rulerColor: rng.pick(['#dbeafe', '#dcfce7', '#fef3c7']),
        plateColor: rng.pick(['#e0f2fe', '#fef3c7', '#f3e8ff']),
      });
      const ask = rng.pick([
        { shape: '□', item: bookTitle, idx: '첫째' },
        { shape: '△', item: '삼각자', idx: '둘째' },
        { shape: '○', item: '접시', idx: '셋째' },
      ]);
      return {
        stem: `그림의 세 물건(${bookTitle}, 삼각자, 접시) 중에서 ${ask.shape} 모양의 물건 이름을 쓰세요.`,
        answerType: 'short',
        answer: ask.item,
        solution: `${bookTitle}은 □ 모양, 삼각자는 △ 모양, 접시는 ○ 모양이므로 ${ask.shape} 모양의 물건은 ${ask.item}입니다.`,
        svg,
        params: { bookTitle, ask: ask.shape, ans: ask.item },
      };
    }),

    // 02. 1-2_3단원_기본1_Q02 (하 -> 2) TPL_IMG_0219..0223 (피자=○, 책=□, 표지판=△, 액자=□, 시계=○)
    def('1-2_3단원_기본1_Q02', 2, (rng) => {
      const bookTitle = rng.pick(['수학', '국어', '미술']);
      const objs = [
        { name: '피자', shape: '○', svg: render('TPL_IMG_0219', { slices: rng.pick([6, 8]), crust: '#d97706', cream: '#fef3c7', accent1: '#ef4444', accent2: '#22c55e' }) },
        { name: `${bookTitle}책`, shape: '□', svg: render('TPL_IMG_0220', { title: bookTitle, cover: '#f8fafc', spine: '#86efac', accent: '#4ade80' }) },
        { name: '횡단보도 표지판', shape: '△', svg: render('TPL_IMG_0221', { bg: '#fde047', border: '#dc2626', barCount: rng.pick([3, 4]) }) },
        { name: '액자', shape: '□', svg: render('TPL_IMG_0222', { frameColor: rng.pick(['#b45309', '#0f766e']), w: 190, h: 150, thick: 18 }) },
        { name: '벽시계', shape: '○', svg: render('TPL_IMG_0223', { hour: rng.int(1, 11), minute: rng.pick([10, 15, 20]), rimColor: rng.pick(['#84cc16', '#38bdf8']) }) },
      ];
      const shuffled = rng.shuffle(objs);
      const triIdx = shuffled.findIndex(o => o.shape === '△');
      const labels = ['①', '②', '③', '④', '⑤'];
      const svg = U.combineSvgs(shuffled.map(o => o.svg), { cols: 5, cellW: 115, cellH: 110, labels });
      return {
        stem: `그림의 다섯 물건 중에서 △ 모양과 같은 모양의 물건은 어느 것일까요?`,
        answerType: 'choice',
        choices: shuffled.map(o => o.name),
        answer: labels[triIdx],
        solution: `횡단보도 표지판이 뾰족한 곳이 3군데인 △ 모양입니다. 정답은 ${labels[triIdx]}입니다.`,
        svg,
        params: { bookTitle, triIdx },
      };
    }),

    // 03. 1-2_3단원_기본1_Q03 (하 -> 1) TPL_IMG_0224 (1.옷걸이=△, 2.동전=○, 3.필통=□)
    def('1-2_3단원_기본1_Q03', 1, (rng) => {
      const coinVal = rng.pick(['100', '500']);
      const svg = render('TPL_IMG_0224', {
        coinVal,
        caseColor: rng.pick(['#a3e635', '#93c5fd', '#fca5a5']),
        hangerColor: rng.pick(['#e5e7eb', '#fde68a']),
      });
      const ask = rng.pick([
        { shape: '△', item: '옷걸이' },
        { shape: '○', item: '동전' },
        { shape: '□', item: '필통' },
      ]);
      return {
        stem: `그림의 세 물건(옷걸이, 동전, 필통) 중에서 ${ask.shape} 모양의 물건 이름을 쓰세요.`,
        answerType: 'short',
        answer: ask.item,
        solution: `옷걸이는 △ 모양, 동전은 ○ 모양, 필통은 □ 모양이므로 ${ask.shape} 모양은 ${ask.item}입니다.`,
        svg,
        params: { coinVal, ask: ask.shape, ans: ask.item },
      };
    }),

    // 04. 1-2_3단원_기본1_Q05 (중 -> 4) TPL_IMG_0225 (스케치북, 모니터, 스마트폰 -> 모두 □)
    def('1-2_3단원_기본1_Q05', 4, (rng) => {
      const svg = render('TPL_IMG_0225', {
        padColor: rng.pick(['#ffffff', '#fef9c3', '#e0f2fe']),
        monitorBezel: rng.pick(['#4b5563', '#1e3a8a']),
        phoneColor: rng.pick(['#1f2937', '#374151']),
      });
      const ask = rng.pick([
        { q: '그림의 세 물건에서 모두 찾을 수 있는 모양은 어느 것인가요?', ans: '□ 모양' },
        { q: '스케치북, 모니터, 스마트폰에서 공통으로 찾을 수 있는 모양은 어느 것인가요?', ans: '□ 모양' },
      ]);
      const c = U.buildChoices(ask.ans, ['△ 모양', '○ 모양', '별 모양', '하트 모양'], rng);
      return {
        stem: ask.q,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `스케치북, 모니터, 스마트폰은 모두 곧은 선 4개로 둘러싸인 □ 모양을 찾을 수 있습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { q: ask.q },
      };
    }),

    // 05. 1-2_3단원_기본1_Q06 (상 -> 7) TPL_IMG_0227 (삼각기둥: □와 △는 있고 ○는 없음)
    def('1-2_3단원_기본1_Q06', 7, (rng) => {
      const svg = render('TPL_IMG_0227', {
        frontFill: rng.pick(['#dbeafe', '#fef3c7', '#dcfce7']),
        sideFill: '#ffffff',
        stroke: '#1f2937',
      });
      const askNot = rng.bool();
      const ans = askNot ? '○ 모양' : '□ 모양, △ 모양';
      const c = askNot
        ? U.buildChoices('○ 모양', ['□ 모양', '△ 모양', '별 모양', '하트 모양'], rng)
        : U.buildChoices('□ 모양, △ 모양', ['□ 모양, ○ 모양', '△ 모양, ○ 모양', '○ 모양만', '△ 모양만'], rng);
      return {
        stem: askNot
          ? `그림의 물건에서 찾을 수 없는 모양은 어느 것인가요?`
          : `그림의 물건에서 찾을 수 있는 모양을 모두 고른 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `그림의 삼각기둥 모양 물건에는 △ 모양과 □ 모양이 있고, 둥근 ○ 모양은 찾을 수 없습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { askNot },
      };
    }),

    // 06. 1-2_3단원_기본1_Q07 (하 -> 2) TPL_IMG_0228 (1.직각△, 2.사각형, 3.거꾸로△, 4.둔각△ -> ㉡)
    def('1-2_3단원_기본1_Q07', 2, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0228', pal);
      const askReason = rng.bool();
      return {
        stem: askReason
          ? `왼쪽부터 차례로 ㉠, ㉡, ㉢, ㉣일 때, 모양이 나머지와 다른 하나의 기호를 쓰세요.`
          : `네 도형을 왼쪽부터 ㉠, ㉡, ㉢, ㉣이라고 할 때, △ 모양이 아닌 도형의 기호를 쓰세요.`,
        answerType: 'short',
        answer: '㉡',
        solution: `㉠, ㉢, ㉣은 뾰족한 곳이 3군데인 △ 모양이지만 ㉡은 뾰족한 곳이 4군데인 □ 모양입니다. 따라서 정답은 ㉡입니다.`,
        svg,
        params: { pal, askReason },
      };
    }),

    // 07. 1-2_3단원_기본1_Q08 (중 -> 4) TPL_IMG_0230 (circle=3, tri=3, quad=4)
    def('1-2_3단원_기본1_Q08', 4, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0230', pal);
      const ask = rng.pick([
        { shape: '□', cnt: 4 },
        { shape: '△', cnt: 3 },
        { shape: '○', cnt: 3 },
      ]);
      const c = U.buildChoices(`${ask.cnt}개`, [1, 2, 3, 4, 5].filter(v => v !== ask.cnt).map(v => `${v}개`), rng);
      return {
        stem: `그림에서 ${ask.shape} 모양은 모두 몇 개일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `그림에서 ${ask.shape} 모양을 세어 보면 모두 ${ask.cnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 08. 1-2_3단원_기본1_Q09 (중 -> 4) TPL_IMG_0231 (모두 △)
    def('1-2_3단원_기본1_Q09', 4, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0231', pal);
      const ans = rng.bool() ? '세모' : '△';
      return {
        stem: `그림은 □, △, ○ 모양 중 어떤 모양을 모아 놓은 것인가요? (${ans === '세모' ? "'네모', '세모', '동그라미' 중 하나로" : "'□', '△', '○' 중 하나로"} 쓰세요.)`,
        answerType: 'short',
        answer: ans,
        solution: `모두 곧은 선 3개와 뾰족한 곳 3군데가 있는 △(세모) 모양을 모아 놓은 것입니다. 정답은 ${ans}입니다.`,
        svg,
        params: { pal, ans },
      };
    }),

    // 09. 1-2_3단원_기본1_Q10 (상 -> 8) TPL_IMG_0232 (크고 작은 △ = 5개)
    def('1-2_3단원_기본1_Q10', 8, (rng) => {
      const pal = rng.pick(PALETTES);
      const side = rng.pick([184, 192, 200]);
      const svg = render('TPL_IMG_0232', { fill: pal.fill, centerFill: rng.pick([pal.fill, '#60a5fa', '#fbbf24']), stroke: pal.stroke, side });
      const askSmall = rng.bool();
      const ans = askSmall ? 4 : 5;
      return {
        stem: askSmall
          ? `그림에서 찾을 수 있는 가장 작은 크기의 △ 모양은 모두 몇 개인지 수만 쓰세요.`
          : `주어진 그림에서 찾을 수 있는 크고 작은 △ 모양은 모두 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: askSmall
          ? `작은 △ 모양이 위쪽 1개, 가운데 1개, 아래 왼쪽·오른쪽 2개로 모두 4개입니다.`
          : `작은 △ 모양 4개와 전체를 둘러싼 큰 △ 모양 1개를 합하여 모두 5개입니다.`,
        svg,
        params: { side, askSmall, ans },
      };
    }),

    // 10. 1-2_3단원_기본1_Q11 (중 -> 4) TPL_IMG_0233 (상자 -> □)
    def('1-2_3단원_기본1_Q11', 4, (rng) => {
      const colors = rng.pick([
        { front: '#9ca3af', top: '#a8afb8', side: '#868e96', stroke: '#1f2937' },
        { front: '#93c5fd', top: '#bfdbfe', side: '#60a5fa', stroke: '#1e3a8a' },
        { front: '#fcd34d', top: '#fef08a', side: '#f59e0b', stroke: '#78350f' },
      ]);
      const svg = render('TPL_IMG_0233', colors);
      const c = U.buildChoices('□ 모양', ['△ 모양', '○ 모양', '별 모양', '반원 모양'], rng);
      return {
        stem: `그림의 상자 모양 물건을 종이에 대고 본뜨면 어떤 모양이 나올까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `상자의 평평한 면을 본뜨면 곧은 선 4개로 이루어진 □ 모양이 나옵니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { colors },
      };
    }),

    // 11. 1-2_3단원_기본1_Q12 (중 -> 5)
    def('1-2_3단원_기본1_Q12', 5, (rng) => {
      const ask = rng.pick([
        { shape: '○', good: rng.pick(['딱풀', '종이컵', '동전']), bads: ['삼각자', '책', '트라이앵글', '노트북'] },
        { shape: '△', good: rng.pick(['삼각자', '트라이앵글', '삼각김밥']), bads: ['딱풀', '책', '동전', '노트북'] },
        { shape: '□', good: rng.pick(['책', '노트북', '공책']), bads: ['딱풀', '삼각자', '동전', '트라이앵글'] },
      ]);
      const c = U.buildChoices(ask.good, ask.bads, rng);
      return {
        stem: `다음 중 본뜬 모양이 ${ask.shape} 모양인 것을 찾아보세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(ask.good, '을/를')} 본뜨면 ${ask.shape} 모양이 됩니다. 정답은 ${c.answer}입니다.`,
        params: { ask },
      };
    }),

    // 12. 1-2_3단원_기본1_Q13 (중 -> 4) TPL_IMG_0226
    def('1-2_3단원_기본1_Q13', 4, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0226', { fill: pal.fill, stroke: pal.stroke, size: 62, gap: 28 });
      const ask = rng.pick([
        { desc: '뾰족한 곳이 3군데가 있습니다.', ans: '△' },
        { desc: '뾰족한 곳이 4군데가 있습니다.', ans: '□' },
        { desc: '뾰족한 곳이 없고 둥근 모양입니다.', ans: '○' },
      ]);
      return {
        stem: `설명을 보고 알맞은 모양 기호('□', '△', '○' 중 하나)를 쓰세요.\n[ ${ask.desc} ]`,
        answerType: 'short',
        answer: ask.ans,
        solution: `${ask.desc}에 알맞은 모양은 ${ask.ans} 모양입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 13. 1-2_3단원_기본1_Q14 (중 -> 5) TPL_IMG_0234 (원의 일부분 -> ○)
    def('1-2_3단원_기본1_Q14', 5, (rng) => {
      const startDeg = rng.pick([45, 55, 120, 130]);
      const svg = render('TPL_IMG_0234', {
        boxSize: 168,
        arcR: rng.pick([50, 54]),
        startDeg,
        endDeg: startDeg + 250,
        stroke: rng.pick(['#1f2937', '#1d4ed8', '#0f766e']),
      });
      const c = U.buildChoices('○ 모양', ['□ 모양', '△ 모양', '별 모양', '하트 모양'], rng);
      return {
        stem: `그림은 어떤 모양의 일부분을 나타낸 것입니다. 원래의 알맞은 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `구부러진 둥근 선으로 이루어져 있으므로 원래 모양은 ○ 모양입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { startDeg },
      };
    }),

    // 14. 1-2_3단원_기본1_Q15 (중 -> 5) TPL_IMG_0235 (정육면체 -> □)
    def('1-2_3단원_기본1_Q15', 5, (rng) => {
      const colors = rng.pick([
        { top: '#7dd3fc', front: '#38bdf8', side: '#0ea5e9', stroke: '#1f2937' },
        { top: '#fde68a', front: '#fbbf24', side: '#f59e0b', stroke: '#1f2937' },
        { top: '#a7f3d0', front: '#34d399', side: '#10b981', stroke: '#064e3b' },
      ]);
      const svg = render('TPL_IMG_0235', colors);
      const c = U.buildChoices('□ 모양', ['△ 모양', '○ 모양', '별 모양', '둥근 모양'], rng);
      return {
        stem: `그림의 블록에 물감을 묻혀 종이에 찍기를 할 때 나올 수 있는 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `상자 모양 블록의 모든 면은 □ 모양이므로 찍기를 하면 □ 모양이 나옵니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { colors },
      };
    }),

    // 15. 1-2_3단원_기본1_Q16 (하 -> 2) TPL_IMG_0236 (○=5, □=5, △=0)
    def('1-2_3단원_기본1_Q16', 2, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0236', pal);
      const ask = rng.pick([{ shape: '○', cnt: 5 }, { shape: '□', cnt: 5 }]);
      const c = U.buildChoices(`${ask.cnt}개`, ['2개', '3개', '4개', '6개', '7개'], rng);
      return {
        stem: `그림을 만드는 데 사용한 ${ask.shape} 모양은 모두 몇 개일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `그림에서 ${ask.shape} 모양을 하나씩 세어 보면 모두 ${ask.cnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 16. 1-2_3단원_기본1_Q17 (중 -> 4) TPL_IMG_0236 (△=0개)
    def('1-2_3단원_기본1_Q17', 4, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0236', pal);
      const c = U.buildChoices('0개', ['1개', '2개', '3개', '4개'], rng);
      return {
        stem: `그림을 만드는 데 사용한 △ 모양은 모두 몇 개일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `그림은 □ 모양과 ○ 모양으로만 이루어져 있으므로 △ 모양은 0개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal },
      };
    }),

    // 17. 1-2_3단원_기본1_Q18 (중 -> 5) TPL_IMG_0236 (○+□=10개 또는 ○-△=5개)
    def('1-2_3단원_기본1_Q18', 5, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0236', pal);
      const mode = rng.pick([
        { q: `그림에서 ○ 모양은 △ 모양보다 몇 개 더 많을까요?`, ans: 5, sol: '○ 모양 5개, △ 모양 0개이므로 5 - 0 = 5개 더 많습니다.' },
        { q: `그림에서 □ 모양과 ○ 모양은 모두 합쳐 몇 개일까요?`, ans: 10, sol: '□ 모양 5개, ○ 모양 5개이므로 모두 5 + 5 = 10개입니다.' },
      ]);
      const c = U.buildChoices(`${mode.ans}개`, [mode.ans - 2, mode.ans - 1, mode.ans + 1, mode.ans + 2].map(v => `${v}개`), rng);
      return {
        stem: mode.q,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${mode.sol} 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ans: mode.ans },
      };
    }),

    // 18. 1-2_3단원_기본1_Q19 (중 -> 4) TPL_IMG_0237 (○=5, □=4, △=1)
    def('1-2_3단원_기본1_Q19', 4, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0237', pal);
      const ask = rng.pick([
        { obj: '동전', shape: '○', cnt: 5 },
        { obj: '공책', shape: '□', cnt: 4 },
        { obj: '삼각자', shape: '△', cnt: 1 },
      ]);
      const c = U.buildChoices(`${ask.cnt}개`, [1, 2, 3, 4, 5, 6].filter(v => v !== ask.cnt).map(v => `${v}개`), rng);
      return {
        stem: `그림에서 ${U.josa(ask.obj, '과/와')} 같은 모양(${ask.shape})을 찾아 수를 세어 보세요.`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(ask.obj, '과/와')} 같은 모양은 ${ask.shape} 모양이고 그림에 모두 ${ask.cnt}개 있습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 19. 1-2_3단원_기본1_Q20 (상 -> 7) TPL_IMG_0238 (○=8, □=6, △=2)
    def('1-2_3단원_기본1_Q20', 7, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0238', { fill: pal.fill, stroke: pal.stroke, cars: 2 });
      const askMost = rng.bool();
      const ans = askMost ? '○' : '△';
      return {
        stem: `기차 그림에서 가장 ${askMost ? '많이' : '적게'} 사용한 모양을 '□', '△', '○' 중에서 골라 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `○ 모양 8개, □ 모양 6개, △ 모양 2개이므로 가장 ${askMost ? '많이 사용한 모양은 ○' : '적게 사용한 모양은 △'}입니다.`,
        svg,
        params: { pal, askMost, ans },
      };
    }),

    // 20. 1-2_3단원_기본2_Q01 (하 -> 2) TPL_IMG_0230 (□ 개수)
    def('1-2_3단원_기본2_Q01', 2, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0230', pal);
      const ask = rng.pick([
        { shape: '□', cnt: 4 },
        { shape: '△', cnt: 3 },
        { shape: '○', cnt: 3 },
      ]);
      return {
        stem: `그림에서 ${ask.shape} 모양은 모두 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ask.cnt),
        solution: `그림에서 ${ask.shape} 모양은 모두 ${ask.cnt}개입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 21. 1-2_3단원_기본2_Q02 (하 -> 2) TPL_IMG_0264 (○=2, □=3, △=3)
    def('1-2_3단원_기본2_Q02', 2, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0264', pal);
      const ask = rng.pick([
        { shape: '○', cnt: 2 },
        { shape: '□', cnt: 3 },
        { shape: '△', cnt: 3 },
      ]);
      return {
        stem: `그림에서 ${ask.shape} 모양은 모두 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ask.cnt),
        solution: `그림에서 ${ask.shape} 모양을 세어 보면 모두 ${ask.cnt}개입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 22. 1-2_3단원_기본2_Q03 (하 -> 3) TPL_IMG_0217
    def('1-2_3단원_기본2_Q03', 3, (rng) => {
      const pal = rng.pick(PALETTES);
      const orders = [
        ['sq', 'tri', 'cir'],
        ['tri', 'cir', 'sq'],
        ['cir', 'sq', 'tri'],
      ];
      const order = rng.pick(orders);
      const svg = render('TPL_IMG_0217', { fill: pal.fill, stroke: pal.stroke, size: 64, gap: 28, order });
      const mapName = { sq: '□', tri: '△', cir: '○' };
      const pos = rng.int(0, 2);
      const posName = ['첫째', '둘째', '셋째'][pos];
      const ans = mapName[order[pos]];
      return {
        stem: `그림에서 왼쪽에서 ${posName}에 있는 모양 기호('□', '△', '○' 중 하나)를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `왼쪽부터 차례로 ${order.map(k => mapName[k]).join(', ')} 모양이므로 ${posName} 모양은 ${ans}입니다.`,
        svg,
        params: { order, pos, ans },
      };
    }),

    // 23. 1-2_3단원_기본2_Q05 (하 -> 1) TPL_IMG_0239 (피자=○)
    def('1-2_3단원_기본2_Q05', 1, (rng) => {
      const slices = rng.pick([4, 6, 8]);
      const svg = render('TPL_IMG_0239', { slices, crust: '#b45309', cream: '#fef9c3', accent1: '#f43f5e', accent2: '#10b981' });
      const c = U.buildChoices('○ 모양', ['□ 모양', '△ 모양', '별 모양', '하트 모양'], rng);
      return {
        stem: `그림의 피자와 같은 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `피자는 둥근 ○ 모양입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { slices },
      };
    }),

    // 24. 1-2_3단원_기본2_Q06 (중 -> 5) TPL_IMG_0240..0243 (접시=○, 계산기=□, 동전=○, CD=○)
    def('1-2_3단원_기본2_Q06', 5, (rng) => {
      const items = [
        { name: '접시', isCir: true, svg: render('TPL_IMG_0240', { outerR: 86, innerR: 54, rimFill: '#ffffff', innerFill: rng.pick(['#e0f2fe', '#fde68a']) }) },
        { name: '계산기', isCir: false, svg: render('TPL_IMG_0241', { bodyColor: rng.pick(['#4b5563', '#1e293b']), btnColor: '#d1d5db' }) },
        { name: '동전', isCir: true, svg: render('TPL_IMG_0242', { value: rng.pick(['10', '50', '100']), coinColor: '#fbbf24', innerColor: '#fde68a' }) },
        { name: 'CD', isCir: true, svg: render('TPL_IMG_0243', { discColor: rng.pick(['#dbeafe', '#ede9fe']), ringColor: '#ffffff' }) },
      ];
      const shuffled = rng.shuffle(items);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const ans = labels[shuffled.findIndex(x => !x.isCir)];
      const svg = U.combineSvgs(shuffled.map(x => x.svg), { cols: 4, cellW: 120, cellH: 115, labels });
      return {
        stem: `그림의 네 물건 중에서 ○ 모양이 아닌 물건을 찾아 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `접시, 동전, CD는 ○ 모양이고 계산기(${ans})는 □ 모양입니다. 따라서 정답은 ${ans}입니다.`,
        svg,
        params: { ans },
      };
    }),

    // 25. 1-2_3단원_기본2_Q07 (중 -> 5) TPL_IMG_0244..0247 (공책=□, 훌라후프=○, 삼각자=△, 표지판=△)
    def('1-2_3단원_기본2_Q07', 5, (rng) => {
      const items = [
        { name: '공책', shape: '□', svg: render('TPL_IMG_0244', { cover: '#ffffff', ringCount: rng.pick([12, 15]), ringColor: rng.pick(['#0f766e', '#1d4ed8']) }) },
        { name: '훌라후프', shape: '○', svg: render('TPL_IMG_0245', { outerR: 82, innerR: 64, colors: ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'] }) },
        { name: '삼각자', shape: '△', svg: render('TPL_IMG_0246', { fill: rng.pick(['#dbeafe', '#dcfce7']), stroke: '#1e3a8a', ticks: 10 }) },
        { name: '주의 표지판', shape: '△', svg: render('TPL_IMG_0247', { label: rng.pick(['위험', '주의']), sub: 'CAUTION', bg: '#fde047', border: '#dc2626' }) },
      ];
      const shuffled = rng.shuffle(items);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const askShape = rng.pick(['□', '○']);
      const ans = labels[shuffled.findIndex(x => x.shape === askShape)];
      const svg = U.combineSvgs(shuffled.map(x => x.svg), { cols: 4, cellW: 120, cellH: 115, labels });
      return {
        stem: `그림의 네 물건 중에서 ${askShape} 모양의 물건을 찾아 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `공책은 □ 모양, 훌라후프는 ○ 모양, 삼각자와 표지판은 △ 모양이므로 ${askShape} 모양은 ${ans}입니다.`,
        svg,
        params: { askShape, ans },
      };
    }),

    // 26. 1-2_3단원_기본2_Q08 (중 -> 4) TPL_IMG_0248 (옷걸이, 삼각김밥, 트라이앵글 -> 모두 △)
    def('1-2_3단원_기본2_Q08', 4, (rng) => {
      const svg = render('TPL_IMG_0248', {
        hangerColor: rng.pick(['#e5e7eb', '#fde68a']),
        kimbapColor: rng.pick(['#f8fafc', '#fef9c3']),
        triColor: rng.pick(['#cbd5e1', '#93c5fd']),
      });
      const c = U.buildChoices('△ 모양', ['□ 모양', '○ 모양', '별 모양', '하트 모양'], rng);
      return {
        stem: `그림의 세 물건(옷걸이, 삼각김밥, 트라이앵글)에서 모두 찾을 수 있는 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `옷걸이, 삼각김밥, 트라이앵글은 모두 △ 모양을 찾을 수 있습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { v: rng.int(1, 9) },
      };
    }),

    // 27. 1-2_3단원_기본2_Q09 (상 -> 8) TPL_IMG_0250 (왼쪽: ○4+△1 섞임, 오른쪽: □5 같은 모양끼리)
    def('1-2_3단원_기본2_Q09', 8, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0250', pal);
      const askSame = rng.bool();
      const ans = askSame ? '㉡' : '㉠';
      return {
        stem: askSame
          ? `왼쪽 모둠을 ㉠, 오른쪽 모둠을 ㉡이라고 할 때, 같은 모양끼리만 바르게 모은 쪽의 기호를 쓰세요.`
          : `왼쪽 모둠을 ㉠, 오른쪽 모둠을 ㉡이라고 할 때, 서로 다른 모양이 섞여 있는 쪽의 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `㉠에는 ○ 모양과 △ 모양이 섞여 있고, ㉡에는 □ 모양만 모여 있습니다. 따라서 정답은 ${ans}입니다.`,
        svg,
        params: { pal, askSame, ans },
      };
    }),

    // 28. 1-2_3단원_기본2_Q10 (중 -> 4) TPL_IMG_0251 (꽃잎 모양 = 모두 ○)
    def('1-2_3단원_기본2_Q10', 4, (rng) => {
      const pal = rng.pick(PALETTES);
      const petals = rng.pick([5, 6]);
      const svg = render('TPL_IMG_0251', { fill: pal.fill, stroke: pal.stroke, petals });
      const c = U.buildChoices('○ 모양', ['□ 모양', '△ 모양', '별 모양', '하트 모양'], rng);
      return {
        stem: `그림의 꽃 모양을 만드는 데 사용한 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `꽃의 가운데와 꽃잎 ${petals}개 모두 둥근 ○ 모양을 사용하여 만들었습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { petals, pal },
      };
    }),

    // 29. 1-2_3단원_기본2_Q11 (하 -> 2) TPL_IMG_0252(□) + TPL_IMG_0253(△) (C_동형오리지널)
    def('1-2_3단원_기본2_Q11', 2, (rng) => {
      const [n1, n2] = rng.sample(['은민', '찬우', '민준', '서연', '지호', '하윤'], 2);
      const s1 = render('TPL_IMG_0252', { name: n1, skin: '#fde68a', cuff: '#38bdf8' });
      const s2 = render('TPL_IMG_0253', { name: n2, skin: '#fed7aa', cuff: '#fb923c' });
      const swap = rng.bool();
      const svg = U.combineSvgs(swap ? [s2, s1] : [s1, s2], { cols: 2, cellW: 185, cellH: 155 });
      const askSq = rng.bool();
      const ans = askSq ? n1 : n2;
      return {
        stem: `그림을 보고 손으로 ${askSq ? '□' : '△'} 모양을 만든 어린이의 이름을 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `${U.josa(n1, '은/는')} □ 모양, ${U.josa(n2, '은/는')} △ 모양을 손으로 만들었습니다. 따라서 정답은 ${ans}입니다.`,
        svg,
        params: { n1, n2, askSq, ans },
      };
    }),

    // 30. 1-2_3단원_기본2_Q13 (중 -> 5) TPL_IMG_0254 (C_동형오리지널)
    def('1-2_3단원_기본2_Q13', 5, (rng) => {
      const name = rng.pick(['영호', '지후', '민준', '서연']);
      const mode = rng.pick([
        { line1: '뾰족한 곳이', line2: '없는 모양이야.', ans: '○ 모양' },
        { line1: '둥근 부분이', line2: '있는 모양이야.', ans: '○ 모양' },
        { line1: '뾰족한 곳이', line2: '3군데인 모양이야.', ans: '△ 모양' },
        { line1: '뾰족한 곳이', line2: '4군데인 모양이야.', ans: '□ 모양' },
      ]);
      const svg = render('TPL_IMG_0254', {
        name,
        line1: mode.line1,
        line2: mode.line2,
        shirt: rng.pick(['#4ade80', '#60a5fa', '#f472b6']),
        cap: rng.pick(['#3b82f6', '#f59e0b']),
      });
      const c = U.buildChoices(mode.ans, ['□ 모양', '△ 모양', '○ 모양', '별 모양', '하트 모양'].filter(x => x !== mode.ans), rng);
      return {
        stem: `${U.josa(name, '이/가')} 이야기하는 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `"${mode.line1} ${mode.line2}"에 해당하는 모양은 ${mode.ans}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { name, mode },
      };
    }),

    // 31. 1-2_3단원_기본2_Q14 (상 -> 7)
    def('1-2_3단원_기본2_Q14', 7, (rng) => {
      const ask = rng.pick([
        { desc: '뾰족한 곳이 4군데인 모양(□)', good: rng.pick(['병뚜껑', '동전', '접시']), bads: ['책상', '게시판', '창문', '공책'] },
        { desc: '둥근 모양(○)', good: rng.pick(['공책', '창문', '칠판']), bads: ['병뚜껑', '동전', '시계', '접시'] },
      ]);
      const c = U.buildChoices(ask.good, ask.bads, rng);
      return {
        stem: `${U.josa(ask.desc, '을/를')} 찾을 수 없는 물건은 무엇인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `나머지 물건에서는 ${U.josa(ask.desc, '을/를')} 찾을 수 있지만, ${U.josa(ask.good, '은/는')} 찾을 수 없습니다. 정답은 ${c.answer}입니다.`,
        params: { ask },
      };
    }),

    // 32. 1-2_3단원_기본2_Q15 (중 -> 5) TPL_IMG_0255 (원기둥 컵 바닥 본뜨기 -> ○)
    def('1-2_3단원_기본2_Q15', 5, (rng) => {
      const svg = render('TPL_IMG_0255', {
        cupColor: rng.pick(['#fbcfe8', '#bfdbfe', '#fde68a']),
        pencilColor: rng.pick(['#ef4444', '#2563eb', '#16a34a']),
      });
      const c = U.buildChoices('○ 모양', ['□ 모양', '△ 모양', '별 모양', '하트 모양'], rng);
      return {
        stem: `그림과 같이 컵의 바닥을 연필로 본뜨면 어떤 모양이 나올까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `둥근 기둥 모양 컵의 바닥은 ○ 모양이므로 본뜨면 ○ 모양이 나옵니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { v: rng.int(1, 9) },
      };
    }),

    // 33. 1-2_3단원_기본2_Q16 (중 -> 4) TPL_IMG_0256 (꽃: ○1, □1, △8 / 나비: ○2, □1, △4)
    def('1-2_3단원_기본2_Q16', 4, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0256', pal);
      const ask = rng.pick([
        { part: '꽃(왼쪽)', shape: '○', cnt: 1 },
        { part: '꽃(왼쪽)', shape: '□', cnt: 1 },
        { part: '나비(오른쪽)', shape: '○', cnt: 2 },
      ]);
      const c = U.buildChoices(`${ask.cnt}개`, [1, 2, 3, 4, 5].filter(v => v !== ask.cnt).map(v => `${v}개`), rng);
      return {
        stem: `그림에서 ${U.josa(ask.part, '을/를')} 만드는 데 사용한 ${ask.shape} 모양은 모두 몇 개인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(ask.part, '을/를')} 만드는 데 사용한 ${ask.shape} 모양은 ${ask.cnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 34. 1-2_3단원_기본2_Q17 (중 -> 5) TPL_IMG_0256 (나비 △=4개)
    def('1-2_3단원_기본2_Q17', 5, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0256', pal);
      const ask = rng.pick([
        { part: '나비(오른쪽)', shape: '△', cnt: 4 },
        { part: '나비(오른쪽)', shape: '□', cnt: 1 },
        { part: '전체 그림', shape: '○', cnt: 3 },
      ]);
      const c = U.buildChoices(`${ask.cnt}개`, [1, 2, 3, 4, 5].filter(v => v !== ask.cnt).map(v => `${v}개`), rng);
      return {
        stem: `그림에서 ${U.josa(ask.part, '을/를')} 만드는 데 사용한 ${ask.shape} 모양은 모두 몇 개인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${ask.part}에 사용된 ${ask.shape} 모양은 모두 ${ask.cnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 35. 1-2_3단원_기본2_Q18 (중 -> 6) TPL_IMG_0257 (○=5, □=4, △=2)
    def('1-2_3단원_기본2_Q18', 6, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0257', pal);
      const ask = rng.pick([
        { a: '□', b: '△', ca: 4, cb: 2, diff: 2 },
        { a: '○', b: '△', ca: 5, cb: 2, diff: 3 },
        { a: '○', b: '□', ca: 5, cb: 4, diff: 1 },
      ]);
      const c = U.buildChoices(`${ask.diff}개`, [1, 2, 3, 4, 5].filter(v => v !== ask.diff).map(v => `${v}개`), rng);
      return {
        stem: `그림에서 ${ask.a} 모양은 ${ask.b} 모양보다 몇 개 더 많이 사용했을까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${ask.a} 모양은 ${ask.ca}개, ${ask.b} 모양은 ${ask.cb}개이므로 ${ask.ca} - ${ask.cb} = ${ask.diff}개 더 많이 사용했습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 36. 1-2_3단원_기본2_Q19 (상 -> 7) TPL_IMG_0257 (○=5, □=4, △=2)
    def('1-2_3단원_기본2_Q19', 7, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0257', pal);
      const askMost = rng.bool();
      const ans = askMost ? '○' : '△';
      return {
        stem: `그림에서 □, △, ○ 모양 중에서 가장 ${askMost ? '많이' : '적게'} 사용한 모양 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `○ 모양 5개, □ 모양 4개, △ 모양 2개이므로 가장 ${askMost ? '많이 사용한 모양은 ○' : '적게 사용한 모양은 △'}입니다.`,
        svg,
        params: { pal, askMost, ans },
      };
    }),

    // 37. 1-2_3단원_기본2_Q20 (중 -> 5) TPL_IMG_0258 (가방 꾸미기: ○, △ 사용, □ 미사용)
    def('1-2_3단원_기본2_Q20', 5, (rng) => {
      const svg = render('TPL_IMG_0258', {
        bagColor: rng.pick(['#fda4af', '#bae6fd', '#fde68a']),
        shapeFill: rng.pick(['#ffffff', '#fef9c3']),
      });
      const c = U.buildChoices('□ 모양', ['△ 모양', '○ 모양', '별 모양', '하트 모양'], rng);
      return {
        stem: `주어진 종이 가방을 꾸밀 때 사용하지 않은 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `종이 가방의 무늬에는 ○ 모양과 △ 모양만 있고 □ 모양은 사용하지 않았습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { v: rng.int(1, 9) },
      };
    }),

    // 38. 1-2_3단원_기본3_Q01 (하 -> 1) TPL_IMG_0259 (1.트라이앵글=△, 2.주사위=□, 3.손거울=○)
    def('1-2_3단원_기본3_Q01', 1, (rng) => {
      const svg = render('TPL_IMG_0259', {
        dieColor: rng.pick(['#cffafe', '#fef3c7']),
        mirrorColor: rng.pick(['#bae6fd', '#e0e7ff']),
        rimColor: rng.pick(['#b45309', '#0f766e']),
      });
      const ask = rng.pick([
        { shape: '○', item: '손거울' },
        { shape: '□', item: '주사위' },
        { shape: '△', item: '트라이앵글' },
      ]);
      return {
        stem: `그림의 세 물건(트라이앵글, 주사위, 손거울) 중에서 ${ask.shape} 모양의 물건 이름을 쓰세요.`,
        answerType: 'short',
        answer: ask.item,
        solution: `트라이앵글은 △ 모양, 주사위는 □ 모양, 손거울은 ○ 모양이므로 ${ask.shape} 모양은 ${ask.item}입니다.`,
        svg,
        params: { ask },
      };
    }),

    // 39. 1-2_3단원_기본3_Q02 (중 -> 5) TPL_IMG_0260(편지봉투=□), 0261(농구공=○), 0263(필통=□)
    def('1-2_3단원_기본3_Q02', 5, (rng) => {
      const left = render('TPL_IMG_0260', { envColor: rng.pick(['#fef9c3', '#e0f2fe']), stampColor: '#fde047' });
      const opts = rng.shuffle([
        { name: '농구공', ok: false, svg: render('TPL_IMG_0261', { ballColor: '#ea580c', seamColor: '#1f2937' }) },
        { name: '삼각자', ok: false, svg: render('TPL_IMG_0246', { fill: '#dbeafe', stroke: '#1e3a8a', ticks: 10 }) },
        { name: '상자', ok: true, svg: render('TPL_IMG_0263', { top: '#86efac', front: '#4ade80', side: '#22c55e' }) },
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[opts.findIndex(o => o.ok)];
      const svg = U.combineSvgs([left, ...opts.map(o => o.svg)], { cols: 4, cellW: 120, cellH: 115, labels: ['보기', ...labels] });
      return {
        stem: `'보기'의 편지봉투와 같은 모양(□)을 찾을 수 있는 물건의 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `편지봉투는 □ 모양이고, 보기 중 □ 모양을 찾을 수 있는 것은 상자(${ans})입니다.`,
        svg,
        params: { ans },
      };
    }),

    // 40. 1-2_3단원_기본3_Q03 (중 -> 4) TPL_IMG_0264 (○=2, □=3, △=3)
    def('1-2_3단원_기본3_Q03', 4, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0264', pal);
      const ask = rng.pick([{ shape: '△', cnt: 3 }, { shape: '□', cnt: 3 }, { shape: '○', cnt: 2 }]);
      const c = U.buildChoices(`${ask.cnt}개`, [1, 2, 3, 4, 5].filter(v => v !== ask.cnt).map(v => `${v}개`), rng);
      return {
        stem: `그림에서 ${ask.shape} 모양은 모두 몇 개일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `그림에서 ${ask.shape} 모양을 모두 세어 보면 ${ask.cnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 41. 1-2_3단원_기본3_Q04 (중 -> 4) TPL_IMG_0226
    def('1-2_3단원_기본3_Q04', 4, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0226', { fill: pal.fill, stroke: pal.stroke, size: 62, gap: 28 });
      const ask = rng.pick([
        { obj: '주사위', ans: '□ 모양' },
        { obj: '삼각자', ans: '△ 모양' },
        { obj: '동전', ans: '○ 모양' },
      ]);
      const c = U.buildChoices(ask.ans, ['□ 모양', '△ 모양', '○ 모양', '별 모양', '하트 모양'].filter(x => x !== ask.ans), rng);
      return {
        stem: `${U.josa(ask.obj, '을/를')} 본뜬 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${U.josa(ask.obj, '을/를')} 본뜨면 ${ask.ans}이 나옵니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { ask },
      };
    }),

    // 42. 1-2_3단원_기본3_Q05 (하 -> 2) TPL_IMG_0265 (손으로 만든 ○ 모양)
    def('1-2_3단원_기본3_Q05', 2, (rng) => {
      const name = rng.pick(['준기', '민준', '지호', '서연']);
      const svg = render('TPL_IMG_0265', {
        skin: rng.pick(['#fde68a', '#fed7aa']),
        cuff: rng.pick(['#60a5fa', '#34d399', '#f472b6']),
        circleGuide: true,
      });
      const c = U.buildChoices('○ 모양', ['□ 모양', '△ 모양', '별 모양', '하트 모양'], rng);
      return {
        stem: `${U.josa(name, '이/가')} 그림과 같이 손으로 만든 모양은 어떤 모양인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `양손을 둥글게 모아 만든 모양은 ○ 모양입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { name },
      };
    }),

    // 43. 1-2_3단원_기본3_Q06 (중 -> 5) TPL_IMG_0266 (지우개 찍기 -> □)
    def('1-2_3단원_기본3_Q06', 5, (rng) => {
      const svg = render('TPL_IMG_0266', {
        eraserColor: rng.pick(['#fef9c3', '#ffffff']),
        sleeveColor: rng.pick(['#fca5a5', '#93c5fd', '#86efac']),
        sleeveTop: '#fecaca',
        sleeveSide: '#f87171',
      });
      const c = U.buildChoices('□ 모양', ['△ 모양', '○ 모양', '별 모양', '둥근 모양'], rng);
      return {
        stem: `그림의 지우개에 물감을 묻혀 찍기를 할 때 나올 수 있는 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `지우개의 면은 모두 □ 모양이므로 찍기를 하면 □ 모양이 나옵니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { v: rng.int(1, 9) },
      };
    }),

    // 44. 1-2_3단원_기본3_Q08 (하 -> 2) TPL_IMG_0267 (○=4, □=6, △=0)
    def('1-2_3단원_기본3_Q08', 2, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0267', pal);
      const ask = rng.pick([{ shape: '○', cnt: 4 }, { shape: '□', cnt: 6 }]);
      const c = U.buildChoices(`${ask.cnt}개`, [1, 2, 3, 4, 5, 6, 7].filter(v => v !== ask.cnt).map(v => `${v}개`), rng);
      return {
        stem: `그림의 모양을 만드는 데 사용한 ${ask.shape} 모양은 몇 개인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `그림에서 ${ask.shape} 모양을 세어 보면 모두 ${ask.cnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 45. 1-2_3단원_기본3_Q09 (중 -> 5) TPL_IMG_0268 (물고기+게: △=6, ○=2, □=8)
    def('1-2_3단원_기본3_Q09', 5, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0268', pal);
      const ask = rng.pick([
        { shape: '△', cnt: 6 },
        { shape: '○', cnt: 2 },
        { shape: '□', cnt: 8 },
      ]);
      const c = U.buildChoices(`${ask.cnt}개`, [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => v !== ask.cnt).map(v => `${v}개`), rng);
      return {
        stem: `그림 전체에서 사용한 ${ask.shape} 모양은 모두 몇 개인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `그림 전체에서 ${ask.shape} 모양을 세어 보면 모두 ${ask.cnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 46. 1-2_3단원_기본3_Q10 (상 -> 8) TPL_IMG_0268 (□=8, △=6, ○=2 -> 차)
    def('1-2_3단원_기본3_Q10', 8, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0268', pal);
      const ask = rng.pick([
        { a: '□', b: '○', ca: 8, cb: 2, diff: 6 },
        { a: '△', b: '○', ca: 6, cb: 2, diff: 4 },
        { a: '□', b: '△', ca: 8, cb: 6, diff: 2 },
      ]);
      return {
        stem: `그림을 만드는 데 사용한 ${ask.a} 모양과 ${ask.b} 모양의 수의 차는 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ask.diff),
        solution: `${ask.a} 모양은 ${ask.ca}개, ${ask.b} 모양은 ${ask.cb}개이므로 차는 ${ask.ca} - ${ask.cb} = ${ask.diff}개입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 47. 1-2_3단원_기본4_Q01 (하 -> 1) TPL_IMG_0269 (텔레비전=□)
    def('1-2_3단원_기본4_Q01', 1, (rng) => {
      const svg = render('TPL_IMG_0269', {
        bezel: rng.pick(['#374151', '#1e293b', '#475569']),
        screen: rng.pick(['#d1d5db', '#bae6fd', '#e0f2fe']),
      });
      const c = U.buildChoices('□ 모양', ['△ 모양', '○ 모양', '별 모양', '둥근 모양'], rng);
      return {
        stem: `그림의 텔레비전에서 찾을 수 있는 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `텔레비전의 화면과 테두리는 모두 □ 모양입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { v: rng.int(1, 9) },
      };
    }),

    // 48. 1-2_3단원_기본4_Q02 (중 -> 4) TPL_IMG_0270 (단추, 시계, 동전 -> 모두 ○)
    def('1-2_3단원_기본4_Q02', 4, (rng) => {
      const svg = render('TPL_IMG_0270', {
        btnColor: rng.pick(['#38bdf8', '#f472b6', '#a78bfa']),
        rimColor: rng.pick(['#84cc16', '#fb923c']),
        hour: rng.int(1, 11),
        minute: rng.pick([10, 20, 30]),
        coinVal: rng.pick(['100', '500']),
      });
      const c = U.buildChoices('○ 모양', ['□ 모양', '△ 모양', '별 모양', '하트 모양'], rng);
      return {
        stem: `그림의 세 물건(단추, 시계, 동전)에서 모두 찾을 수 있는 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `단추, 시계, 동전은 모두 둥근 ○ 모양을 찾을 수 있습니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { v: rng.int(1, 9) },
      };
    }),

    // 49. 1-2_3단원_기본4_Q03 (하 -> 3) TPL_IMG_0271 (표지판: ○=2개, △=2개, □=1개)
    def('1-2_3단원_기본4_Q03', 3, (rng) => {
      const svg = render('TPL_IMG_0271', {
        speed1: rng.pick(['60', '80']),
        speed2: rng.pick(['30', '50']),
        pLabel: rng.pick(['주차', '주차장']),
      });
      const ask = rng.pick([
        { shape: '○', cnt: 2 },
        { shape: '△', cnt: 2 },
        { shape: '□', cnt: 1 },
      ]);
      const c = U.buildChoices(`${ask.cnt}개`, [1, 2, 3, 4, 5].filter(v => v !== ask.cnt).map(v => `${v}개`), rng);
      return {
        stem: `그림의 표지판 중에서 ${ask.shape} 모양의 표지판은 모두 몇 개일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `표지판 중 ${ask.shape} 모양은 모두 ${ask.cnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { ask },
      };
    }),

    // 50. 1-2_3단원_기본4_Q04 (중 -> 6) TPL_IMG_0272(△), 0273(□), 0274(회전□), 0275(정사각□)
    def('1-2_3단원_기본4_Q04', 6, (rng) => {
      const pal = rng.pick(PALETTES);
      const items = rng.shuffle([
        { isOdd: false, svg: render('TPL_IMG_0272', { fill: pal.fill, stroke: pal.stroke, base: 160, height: 155 }) },
        { isOdd: false, svg: render('TPL_IMG_0273', { fill: pal.fill, stroke: pal.stroke, w: 165, h: 155 }) },
        { isOdd: true, svg: render('TPL_IMG_0274', { fill: pal.fill, stroke: pal.stroke, size: 108, angle: 45 }) },
        { isOdd: false, svg: render('TPL_IMG_0275', { fill: pal.fill, stroke: pal.stroke, w: 155, h: 155 }) },
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const ans = labels[items.findIndex(x => x.isOdd)];
      const svg = U.combineSvgs(items.map(x => x.svg), { cols: 4, cellW: 120, cellH: 115, labels });
      return {
        stem: `그림의 네 도형 중에서 나머지와 모양이 다른 하나를 찾아 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `나머지 셋은 모두 뾰족한 곳이 3군데인 △ 모양이고, ${ans}만 뾰족한 곳이 4군데인 □ 모양입니다. 정답은 ${ans}입니다.`,
        svg,
        params: { pal, ans },
      };
    }),

    // 51. 1-2_3단원_기본4_Q05 (상 -> 9) TPL_IMG_0276 (성냥개비 △ = 작은 3 + 큰 1 = 4개)
    def('1-2_3단원_기본4_Q05', 9, (rng) => {
      const svg = render('TPL_IMG_0276', {
        stickColor: rng.pick(['#d97706', '#0284c7', '#16a34a']),
        tipColor: rng.pick(['#dc2626', '#f59e0b']),
      });
      const cnt = 4;
      const c = U.buildChoices(`${cnt}개`, [1, 2, 3, 4, 5].filter(v => v !== cnt).map(v => `${v}개`), rng);
      return {
        stem: `성냥개비로 만든 그림에서 찾을 수 있는 △ 모양은 모두 몇 개일까요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `위쪽의 작은 △ 모양 3개와 전체를 이루는 큰 △ 모양 1개를 찾을 수 있습니다. 따라서 모두 ${cnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { cnt },
      };
    }),

    // 52. 1-2_3단원_기본4_Q06 (중 -> 5) TPL_IMG_0277 (둥근 도장 -> ○)
    def('1-2_3단원_기본4_Q06', 5, (rng) => {
      const label = rng.pick(['참 잘했어요', '최고예요', '훌륭해요']);
      const svg = render('TPL_IMG_0277', {
        handleColor: rng.pick(['#8b5cf6', '#0ea5e9', '#ec4899']),
        faceColor: '#f8fafc',
        motifColor: '#7c3aed',
        label,
      });
      const c = U.buildChoices('○ 모양', ['□ 모양', '△ 모양', '별 모양', '하트 모양'], rng);
      return {
        stem: `그림의 둥근 도장에 물감을 묻혀 찍기를 할 때 나올 수 있는 모양은 어느 것인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `도장의 바닥면이 둥근 ○ 모양이므로 찍기를 하면 ○ 모양이 나옵니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { label },
      };
    }),

    // 53. 1-2_3단원_기본4_Q07 (중 -> 4) TPL_IMG_0226
    def('1-2_3단원_기본4_Q07', 4, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0226', { fill: pal.fill, stroke: pal.stroke, size: 62, gap: 28 });
      const ask = rng.pick([
        { q: '뾰족한 곳이 3군데인 모양은 어느 것인가요?', ans: '△ 모양' },
        { q: '곧은 선이 4개인 모양은 어느 것인가요?', ans: '□ 모양' },
        { q: '구부러진 선으로 이루어진 모양은 어느 것인가요?', ans: '○ 모양' },
      ]);
      const c = U.buildChoices(ask.ans, ['□ 모양', '△ 모양', '○ 모양', '별 모양', '하트 모양'].filter(x => x !== ask.ans), rng);
      return {
        stem: ask.q,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${ask.q.replace('은 어느 것인가요?', '은')} ${ask.ans}입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 54. 1-2_3단원_기본4_Q08 (하 -> 3) TPL_IMG_0278 (○=5, □=4, △=2)
    def('1-2_3단원_기본4_Q08', 3, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0278', pal);
      const ask = rng.pick([{ shape: '□', cnt: 4 }, { shape: '○', cnt: 5 }, { shape: '△', cnt: 2 }]);
      const c = U.buildChoices(`${ask.cnt}개`, [1, 2, 3, 4, 5].filter(v => v !== ask.cnt).map(v => `${v}개`), rng);
      return {
        stem: `그림을 만드는 데 사용한 ${ask.shape} 모양은 모두 몇 개인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `그림에서 ${ask.shape} 모양을 세어 보면 ${ask.cnt}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 55. 1-2_3단원_기본4_Q09 (중 -> 6) TPL_IMG_0278 (○=5, □=4, △=2)
    def('1-2_3단원_기본4_Q09', 6, (rng) => {
      const pal = rng.pick(PALETTES);
      const svg = render('TPL_IMG_0278', pal);
      const ask = rng.pick([
        { a: '○', b: '△', ca: 5, cb: 2, sum: 7 },
        { a: '□', b: '△', ca: 4, cb: 2, sum: 6 },
        { a: '○', b: '□', ca: 5, cb: 4, sum: 9 },
      ]);
      const c = U.buildChoices(`${ask.sum}개`, [3, 4, 5, 6, 7, 8, 9, 10].filter(v => v !== ask.sum).map(v => `${v}개`), rng);
      return {
        stem: `그림에서 사용한 ${ask.a} 모양과 ${ask.b} 모양의 합은 모두 몇 개인가요?`,
        answerType: 'choice',
        choices: c.choices,
        answer: c.answer,
        solution: `${ask.a} 모양 ${ask.ca}개와 ${ask.b} 모양 ${ask.cb}개를 합하면 ${ask.ca} + ${ask.cb} = ${ask.sum}개입니다. 정답은 ${c.answer}입니다.`,
        svg,
        params: { pal, ask },
      };
    }),

    // 56. 1-2_3단원_기본4_Q10 (상 -> 8) TPL_IMG_0279 (모자 꾸미기: ○=2, □=2, △=1)
    def('1-2_3단원_기본4_Q10', 8, (rng) => {
      const svg = render('TPL_IMG_0279', {
        hatColor: rng.pick(['#d97706', '#60a5fa', '#10b981']),
        brimColor: rng.pick(['#b45309', '#2563eb', '#059669']),
        patchColor: '#78350f',
      });
      const ask = rng.pick([
        { q: '여러 가지 모양으로 꾸민 모자에서 ○ 모양은 △ 모양보다 몇 개 더 많이 사용했는지 수만 쓰세요.', ans: 1, sol: '○ 모양 2개, △ 모양 1개이므로 2 - 1 = 1개 더 많습니다.' },
        { q: '여러 가지 모양으로 꾸민 모자에서 사용한 ○ 모양과 △ 모양은 모두 몇 개인지 수만 쓰세요.', ans: 3, sol: '○ 모양 2개와 △ 모양 1개를 합하여 모두 3개입니다.' },
      ]);
      return {
        stem: ask.q,
        answerType: 'short',
        answer: String(ask.ans),
        solution: ask.sol,
        svg,
        params: { ans: ask.ans },
      };
    }),
  ];

  return GENERATORS;
});

;
/* Grade 1 Semester 2 - Unit 4 (덧셈과 뺄셈(2)) Dynamic Generators (55 items) */
(function (root, factory) {
  const PT = (typeof require === 'function') ? require('./pt_bundle.js') : root.PT_BUNDLE;
  const U = (typeof require === 'function') ? require('./prng_utils.js') : root.PRNG_UTILS;
  const api = factory(PT, U);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.UNIT4_GENERATORS = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (PT, U) {
  'use strict';

  const UNIT = '4단원';
  const render = (id, params) => PT.renderTemplate(id, params);

  function def(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed = 1) {
        const rng = U.createRng(seed, sourceId);
        const r = fn(rng);
        return {
          stem: r.stem,
          choices: r.choices || [],
          answer: String(r.answer),
          answerType: r.answerType,
          solution: r.solution,
          svg: r.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: r.params || {},
        };
      },
    };
  }

  const GENERATORS = [
    // 01. 1-2_4단원_기본1_Q01 (하 -> 1) TPL_IMG_0280 (A_테마교체)
    def('1-2_4단원_기본1_Q01', 1, (rng) => {
      const a = rng.int(1, 3), b = rng.int(2, 4), c0 = rng.int(1, Math.min(4, 9 - a - b));
      const ans = a + b + c0;
      const theme = rng.pick([
        [
          { item: 'strawberry', name: '딸기', color: '#ef4444' },
          { item: 'lemon', name: '레몬', color: '#facc15' },
          { item: 'blueberry', name: '블루베리', color: '#4f46e5' },
        ],
        [
          { item: 'kiwi', name: '키위', color: '#84cc16' },
          { item: 'candy', name: '사탕', color: '#ec4899' },
          { item: 'cookie', name: '쿠키', color: '#d97706' },
        ],
      ]);
      const svg = render('TPL_IMG_0280', {
        mode: 'strip',
        items: [
          { item: theme[0].item, count: a, color: theme[0].color },
          { item: theme[1].item, count: b, color: theme[1].color },
          { item: theme[2].item, count: c0, color: theme[2].color },
        ],
      });
      const ch = U.buildChoices(String(ans), [ans - 2, ans - 1, ans + 1, ans + 2].filter(v => v >= 3 && v <= 10), rng);
      return {
        stem: `그림의 ${theme[0].name}, ${theme[1].name}, ${U.josa(theme[2].name, '은/는')} 모두 몇 개인지 덧셈을 해 보세요.\n${a} + ${b} + ${c0} = □`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${a + b}, ${a + b} + ${c0} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { a, b, c0, ans },
      };
    }),

    // 02. 1-2_4단원_기본1_Q02 (중 -> 4)
    def('1-2_4단원_기본1_Q02', 4, (rng) => {
      const a = rng.int(2, 5), b = rng.int(1, 3), c0 = rng.int(1, 9 - a - b);
      const mid = a + b, ans = mid + c0;
      return {
        stem: `세 수의 덧셈을 차례로 계산하여 □ 안에 알맞은 수를 쓰세요.\n${a} + ${b} + ${c0} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `앞의 두 수부터 더하면 ${a} + ${b} = ${mid}, ${mid} + ${c0} = ${ans}입니다.`,
        params: { a, b, c0, ans },
      };
    }),

    // 03. 1-2_4단원_기본1_Q04 (하 -> 2) TPL_IMG_0281 (A_테마교체: 딱풀/캔)
    def('1-2_4단원_기본1_Q04', 2, (rng) => {
      const total = rng.int(8, 10);
      const take = rng.int(2, 4);
      const theme = rng.pick([
        { item: 'glue', name: '딱풀', color: '#f59e0b' },
        { item: 'can', name: '음료 캔', color: '#38bdf8' },
      ]);
      const svg = render('TPL_IMG_0281', { mode: 'box2rowLoop', total, take, item: theme.item, color: theme.color });
      const ans = total - take;
      const ch = U.buildChoices(`${total} - ${take} = ${ans}`, [
        `${total} - ${take + 1} = ${total - take - 1}`,
        `${total} - ${take - 1} = ${total - take + 1}`,
        `${total - 1} - ${take} = ${total - 1 - take}`,
        `${total} + ${take} = ${total + take}`,
      ], rng);
      return {
        stem: `그림의 ${theme.name} ${total}개에서 묶어 뺀 것을 나타내는 알맞은 뺄셈식은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체 ${total}개에서 ${take}개를 뺐으므로 알맞은 식은 ${total} - ${take} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { total, take, ans },
      };
    }),

    // 04. 1-2_4단원_기본1_Q05 (중 -> 4) TPL_IMG_0282
    def('1-2_4단원_기본1_Q05', 4, (rng) => {
      const start = rng.int(7, 10);
      const s1 = rng.int(2, 4);
      const s2 = rng.int(1, start - s1 - 1);
      const ans = start - s1 - s2;
      const svg = render('TPL_IMG_0282', {
        max: 10,
        arcs: [
          { from: 0, to: start, label: String(start), color: '#0ea5e9', height: 50 },
          { from: start, to: start - s1, label: String(s1), color: '#ef4444', height: 26 },
          { from: start - s1, to: ans, label: String(s2), color: '#ef4444', height: 26 },
        ],
      });
      const ch = U.buildChoices(String(ans), [0, 1, 2, 3, 4, 5, 6].filter(v => v !== ans).map(String), rng);
      return {
        stem: `수직선 그림을 보고 뺄셈을 해 보세요.\n${start} - ${s1} - ${s2} = □`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${start} - ${s1} = ${start - s1}, ${start - s1} - ${s2} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { start, s1, s2, ans },
      };
    }),

    // 05. 1-2_4단원_기본1_Q06 (상 -> 7) 서술형->단답
    def('1-2_4단원_기본1_Q06', 7, (rng) => {
      const [n1, n2] = rng.sample(U.NAMES, 2);
      const total = rng.pick([8, 9, 10]);
      const e1 = rng.int(2, 4);
      const e2 = rng.int(2, total - e1 - 1);
      const ans = total - e1 - e2;
      return {
        stem: `피자 한 판을 ${total}조각으로 나누어 ${U.josa(n1, '이/가')} ${e1}조각, ${U.josa(n2, '이/가')} ${e2}조각을 먹었습니다. 남은 피자는 몇 조각인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `${total} - ${e1} - ${e2} = ${ans}이므로 남은 피자는 ${ans}조각입니다.`,
        params: { n1, n2, total, e1, e2, ans },
      };
    }),

    // 06. 1-2_4단원_기본1_Q07 (하 -> 1) TPL_IMG_0283
    def('1-2_4단원_기본1_Q07', 1, (rng) => {
      const base = rng.int(6, 9);
      const add = rng.int(11 - base, 6);
      const ans = base + add;
      const svg = render('TPL_IMG_0283', { mode: 'blocks', base, add, color: rng.pick(['#d97706', '#0284c7', '#16a34a']) });
      return {
        stem: `그림을 보고 이어 세기를 하여 □ 안에 알맞은 수를 쓰세요.\n${base} + ${add} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `${base}에서 ${add}만큼 이어 세면 ${ans}입니다.`,
        svg,
        params: { base, add, ans },
      };
    }),

    // 07. 1-2_4단원_기본1_Q08 (중 -> 4)
    def('1-2_4단원_기본1_Q08', 4, (rng) => {
      const a = rng.int(6, 9);
      const b = rng.int(11 - a, 8);
      const ans = a + b;
      const animal = rng.pick(['개구리', '오리', '금붕어']);
      const ch = U.buildChoices(`${ans}마리`, [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `${v}마리`), rng);
      return {
        stem: `연못 속에 ${animal} ${a}마리가 있었습니다. ${b}마리가 연못 속으로 더 들어왔다면 연못 속의 ${U.josa(animal, '은/는')} 모두 몇 마리인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${ans}이므로 모두 ${ans}마리입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, ans, animal },
      };
    }),

    // 08. 1-2_4단원_기본1_Q09 (중 -> 5)
    def('1-2_4단원_기본1_Q09', 5, (rng) => {
      const a = rng.int(4, 8), b = rng.int(4, 9);
      const bb = a === b ? b + 1 : b;
      const sum = a + bb;
      const correct = `${a} + ${bb}, ${bb} + ${a}`;
      const ch = U.buildChoices(correct, [
        `${a} + ${bb}, ${a} + ${bb - 1}`,
        `${a - 1} + ${bb}, ${bb} + ${a}`,
        `${a} + ${bb + 1}, ${bb} + ${a}`,
        `${a - 1} + ${bb - 1}, ${bb} + ${a}`,
      ], rng);
      return {
        stem: `덧셈의 계산 결과가 서로 같은 두 식을 바르게 짝지은 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${bb} = ${sum}이고 ${bb} + ${a} = ${sum}으로 같습니다. 정답은 ${ch.answer}입니다.`,
        params: { a, bb, sum },
      };
    }),

    // 09. 1-2_4단원_기본1_Q10 (하 -> 1)
    def('1-2_4단원_기본1_Q10', 1, (rng) => {
      const a = rng.int(2, 8);
      const b = 10 - a;
      const hearts = '♡ '.repeat(a).trim();
      const stars = '☆ '.repeat(b).trim();
      return {
        stem: `모양을 보고 □ 안에 알맞은 수를 쓰세요.\n${hearts}  ${stars}\n${a} + □ = 10`,
        answerType: 'short',
        answer: String(b),
        solution: `♡ ${a}개와 ☆ ${b}개를 합하면 10개이므로 □ = ${b}입니다.`,
        params: { a, b },
      };
    }),

    // 10. 1-2_4단원_기본1_Q12 (중 -> 4)
    def('1-2_4단원_기본1_Q12', 4, (rng) => {
      const goodPairs = rng.sample([[1, 9], [2, 8], [3, 7], [4, 6], [5, 5], [6, 4], [7, 3], [8, 2], [9, 1]], 4);
      const wA = rng.int(1, 8);
      const wB = rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => wA + v !== 10));
      const wrong = `${wA} + ${wB} = 10`;
      const ch = U.buildChoices(wrong, goodPairs.map(([x, y]) => `${x} + ${y} = 10`), rng);
      return {
        stem: `주어진 덧셈식 중 잘못 계산한 것을 찾아보세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${wA} + ${wB} = ${wA + wB}이므로 10이 아닙니다. 정답은 ${ch.answer}입니다.`,
        params: { wA, wB },
      };
    }),

    // 11. 1-2_4단원_기본1_Q13 (하 -> 1) TPL_IMG_0284 (A_테마교체)
    def('1-2_4단원_기본1_Q13', 1, (rng) => {
      const sub = rng.int(2, 8);
      const ans = 10 - sub;
      const theme = rng.pick([
        { topItem: 'flower', topColor: '#f97316', bottomItem: 'pot', bottomColor: '#d97706', tName: '꽃', bName: '화분' },
        { topItem: 'star', topColor: '#facc15', bottomItem: 'cup', bottomColor: '#38bdf8', tName: '별', bName: '컵' },
      ]);
      const svg = render('TPL_IMG_0284', {
        mode: 'oneToOneMatch',
        topCount: 10,
        bottomCount: sub,
        topItem: theme.topItem,
        topColor: theme.topColor,
        bottomItem: theme.bottomItem,
        bottomColor: theme.bottomColor,
      });
      return {
        stem: `그림을 보고 ${U.josa(theme.tName, '은/는')} ${theme.bName}보다 몇 개 더 많은지 □ 안에 알맞은 수를 쓰세요.\n10 - ${sub} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `10 - ${sub} = ${ans}입니다.`,
        svg,
        params: { sub, ans },
      };
    }),

    // 12. 1-2_4단원_기본1_Q14 (상 -> 7)
    def('1-2_4단원_기본1_Q14', 7, (rng) => {
      const a = rng.int(2, 8);
      const x1 = 10 - a;
      let b = rng.int(2, 8);
      if (10 - b === x1) b = b < 8 ? b + 1 : b - 1;
      const x2 = 10 - b;
      const ans = x1 > x2 ? '㉠' : '㉡';
      return {
        stem: `□ 안에 알맞은 수가 더 큰 쪽의 기호를 쓰세요.\n㉠ ${a} + □ = 10     ㉡ 10 - □ = ${b}`,
        answerType: 'short',
        answer: ans,
        solution: `㉠의 □는 ${x1}, ㉡의 □는 ${x2}이므로 더 큰 쪽은 ${ans}입니다.`,
        params: { a, b, x1, x2, ans },
      };
    }),

    // 13. 1-2_4단원_기본1_Q15 (중 -> 4)
    def('1-2_4단원_기본1_Q15', 4, (rng) => {
      const item = rng.pick(U.ITEMS_FRUIT);
      const ate = rng.int(2, 8);
      const ans = 10 - ate;
      const ch = U.buildChoices(`${ans}개`, [1, 2, 3, 4, 5, 6, 7, 8].filter(v => v !== ans).map(v => `${v}개`), rng);
      return {
        stem: `${U.josa(item, '이/가')} 10개 있습니다. 그중 ${ate}개를 친구들끼리 나누어 먹었다면 먹고 남은 ${U.josa(item, '은/는')} 몇 개인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `10 - ${ate} = ${ans}이므로 남은 ${U.josa(item, '은/는')} ${ans}개입니다. 정답은 ${ch.answer}입니다.`,
        params: { item, ate, ans },
      };
    }),

    // 14. 1-2_4단원_기본1_Q16 (중 -> 5)
    def('1-2_4단원_기본1_Q16', 5, (rng) => {
      const a = rng.int(1, 9);
      const b = 10 - a;
      const c0 = rng.int(2, 9);
      const ch = U.buildChoices('10', ['8', '9', '11', '12'], rng);
      return {
        stem: `10을 만들어 세 수를 더할 때, □ 안에 들어갈 알맞은 수는 얼마인가요?\n${a} + ${b} + ${c0} = □ + ${c0} = ${10 + c0}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = 10이므로 □ 안에 들어갈 수는 10입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, c0 },
      };
    }),

    // 15. 1-2_4단원_기본1_Q17 (중 -> 5)
    def('1-2_4단원_기본1_Q17', 5, (rng) => {
      const a1 = rng.int(2, 8), b1 = 10 - a1, c1 = rng.int(2, 8);
      const a2 = rng.int(2, 8), b2 = 10 - a2, c2 = rng.int(2, 9);
      const r1 = 10 + c1, r2 = 10 + c2;
      const ans = `${r1}, ${r2}`;
      const ch = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1 - 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1}, ${r2 - 1}`], rng);
      return {
        stem: `더해서 10이 되는 두 수를 먼저 계산하여 두 식의 합을 차례로 바르게 구한 것은 어느 것인가요?\n(1) ${a1} + ${b1} + ${c1}\n(2) ${a2} + ${b2} + ${c2}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) (${a1}+${b1})+${c1} = 10+${c1} = ${r1}, (2) (${a2}+${b2})+${c2} = 10+${c2} = ${r2}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a1, b1, c1, a2, b2, c2 },
      };
    }),

    // 16. 1-2_4단원_기본1_Q18 (중 -> 6)
    def('1-2_4단원_기본1_Q18', 6, (rng) => {
      const c1 = rng.int(2, 8);
      let c2 = rng.int(2, 8);
      if (c1 === c2) c2 = c1 < 8 ? c1 + 1 : c1 - 1;
      const a1 = rng.int(2, 8), b1 = 10 - a1;
      const a2 = rng.int(2, 8), b2 = 10 - a2;
      const s1 = 10 + c1, s2 = 10 + c2;
      const ans = s1 < s2 ? '㉠' : '㉡';
      return {
        stem: `계산 결과의 크기를 비교하여 더 작은 쪽의 기호를 쓰세요.\n㉠ ${c1} + ${a1} + ${b1}     ㉡ ${c2} + ${a2} + ${b2}`,
        answerType: 'short',
        answer: ans,
        solution: `㉠ = ${s1}, ㉡ = ${s2}이므로 더 작은 쪽은 ${ans}입니다.`,
        params: { s1, s2, ans },
      };
    }),

    // 17. 1-2_4단원_기본1_Q19 (중 -> 5)
    def('1-2_4단원_기본1_Q19', 5, (rng) => {
      const [n1, n2, n3] = rng.sample(U.NAMES, 3);
      const a = rng.int(2, 8), b = 10 - a, c0 = rng.int(2, 9);
      const ans = 10 + c0;
      const ch = U.buildChoices(`${ans}개`, [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `${v}개`), rng);
      return {
        stem: `${n1}, ${n2}, ${U.josa(n3, '이/가')} 모은 붙임 딱지가 각각 ${c0}개, ${a}개, ${b}개입니다. 세 사람이 모은 붙임 딱지는 모두 몇 개인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = 10이고 10 + ${c0} = ${ans}이므로 모두 ${ans}개입니다. 정답은 ${ch.answer}입니다.`,
        params: { n1, n2, n3, a, b, c0, ans },
      };
    }),

    // 18. 1-2_4단원_기본1_Q20 (상 -> 8) 서술형->단답
    def('1-2_4단원_기본1_Q20', 8, (rng) => {
      const [n1, n2] = rng.sample(U.NAMES, 2);
      const a1 = rng.int(2, 8), b1 = 10 - a1, c1 = rng.int(2, 7);
      const a2 = rng.int(2, 8), b2 = 10 - a2, c2 = rng.int(2, 8);
      const firstWrong = rng.bool();
      const s1 = 10 + c1, s2 = 10 + c2;
      const disp1 = firstWrong ? s1 + rng.pick([2, 3]) : s1;
      const disp2 = firstWrong ? s2 : s2 + rng.pick([2, 3]);
      const ans = firstWrong ? n1 : n2;
      return {
        stem: `다음 중 계산을 잘못한 사람은 누구인지 이름을 쓰세요.\n${n1} : ${c1} + ${a1} + ${b1} = ${disp1}\n${n2} : ${a2} + ${b2} + ${c2} = ${disp2}`,
        answerType: 'short',
        answer: ans,
        solution: `${c1} + ${a1} + ${b1} = ${s1}, ${a2} + ${b2} + ${c2} = ${s2}이므로 잘못 계산한 사람은 ${ans}입니다.`,
        params: { n1, n2, ans },
      };
    }),

    // 19. 1-2_4단원_기본2_Q01 (하 -> 2) TPL_IMG_0285
    def('1-2_4단원_기본2_Q01', 2, (rng) => {
      const a = rng.int(2, 4), b = rng.int(1, 3), c0 = rng.int(2, 10 - a - b);
      const ans = a + b + c0;
      const svg = render('TPL_IMG_0285', {
        max: 10,
        arcs: [
          { from: 0, to: a, label: String(a), color: '#ef4444', height: 26 },
          { from: a, to: a + b, label: String(b), color: '#ef4444', height: 22 },
          { from: a + b, to: ans, label: String(c0), color: '#ef4444', height: 32 },
        ],
      });
      return {
        stem: `수직선 그림을 보고 세 수의 합을 구하여 쓰세요.\n${a} + ${b} + ${c0} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `0에서 ${a}, ${b}, ${c0}만큼 차례로 가면 ${ans}에 도착하므로 ${a} + ${b} + ${c0} = ${ans}입니다.`,
        svg,
        params: { a, b, c0, ans },
      };
    }),

    // 20. 1-2_4단원_기본2_Q02 (중 -> 4)
    def('1-2_4단원_기본2_Q02', 4, (rng) => {
      const s1 = rng.int(6, 9);
      let s2 = rng.int(6, 9);
      if (s1 === s2) s2 = s1 < 9 ? s1 + 1 : s1 - 1;
      const mk3 = (s) => {
        const a = rng.int(2, s - 3), b = rng.int(1, s - a - 1);
        return `${a} + ${b} + ${s - a - b}`;
      };
      const e1 = mk3(s1), e2 = mk3(s2);
      const ans = s1 > s2 ? '㉠' : '㉡';
      return {
        stem: `계산 결과의 크기를 비교하여 더 큰 쪽의 기호를 쓰세요.\n㉠ ${e1}     ㉡ ${e2}`,
        answerType: 'short',
        answer: ans,
        solution: `㉠ = ${s1}, ㉡ = ${s2}이므로 더 큰 쪽은 ${ans}입니다.`,
        params: { e1, e2, s1, s2, ans },
      };
    }),

    // 21. 1-2_4단원_기본2_Q03 (중 -> 4)
    def('1-2_4단원_기본2_Q03', 4, (rng) => {
      const [n1, n2, n3] = rng.sample(U.NAMES, 3);
      const a = rng.int(2, 4), b = rng.int(1, 3), c0 = rng.int(2, 10 - a - b);
      const ans = a + b + c0;
      const ch = U.buildChoices(`${ans}개`, [ans - 2, ans - 1, ans + 1, ans + 2].filter(v => v >= 3).map(v => `${v}개`), rng);
      return {
        stem: `${U.josa(n1, '은/는')} 종이비행기를 ${a}개 가지고 있었습니다. ${U.josa(n2, '이/가')} ${b}개를 주고, ${U.josa(n3, '이/가')} ${c0}개를 더 주었다면 ${U.josa(n1, '이/가')} 가진 종이비행기는 모두 몇 개인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} + ${c0} = ${ans}이므로 모두 ${ans}개입니다. 정답은 ${ch.answer}입니다.`,
        params: { n1, n2, n3, a, b, c0, ans },
      };
    }),

    // 22. 1-2_4단원_기본2_Q04 (하 -> 2) TPL_IMG_0286 (A_테마교체: 마커/크레파스)
    def('1-2_4단원_기본2_Q04', 2, (rng) => {
      const total = rng.pick([8, 9]);
      const take1 = rng.int(2, 4);
      const take2 = rng.int(2, total - take1 - 1);
      const ans = total - take1 - take2;
      const theme = rng.pick([
        { item: 'marker', name: '마커', color: '#22c55e' },
        { item: 'crayon', name: '크레파스', color: '#3b82f6' },
      ]);
      const svg = render('TPL_IMG_0286', { mode: 'rowTakeGroups', total, take1, take2, item: theme.item, color: theme.color });
      const ch = U.buildChoices(String(ans), [1, 2, 3, 4, 5].filter(v => v !== ans).map(String), rng);
      return {
        stem: `그림의 ${U.josa(theme.name, '을/를')} 보고 □ 안에 알맞은 수를 고르세요.\n${total} - ${take1} - ${take2} = □`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${total} - ${take1} = ${total - take1}, ${total - take1} - ${take2} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { total, take1, take2, ans },
      };
    }),

    // 23. 1-2_4단원_기본2_Q05 (중 -> 4)
    def('1-2_4단원_기본2_Q05', 4, (rng) => {
      const a = rng.int(7, 9), b = rng.int(2, 5), c0 = rng.int(1, a - b - 1);
      const ans = a - b - c0;
      return {
        stem: `세 수의 뺄셈을 차례로 계산하여 □ 안에 알맞은 수를 쓰세요.\n${a} - ${b} - ${c0} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `${a} - ${b} = ${a - b}, ${a - b} - ${c0} = ${ans}입니다.`,
        params: { a, b, c0, ans },
      };
    }),

    // 24. 1-2_4단원_기본2_Q06 (상 -> 8) 서술형->단답
    def('1-2_4단원_기본2_Q06', 8, (rng) => {
      const maxV = rng.int(8, 9);
      const b = rng.int(1, 3);
      const c0 = rng.int(b + 1, maxV - b - 1);
      const ans = maxV - b - c0;
      const cards = rng.shuffle([maxV, b, c0]);
      return {
        stem: `주어진 세 수 중 가장 큰 수에서 나머지 두 수를 뺀 값은 얼마인지 수만 쓰세요.\n[ ${cards.join('   ')} ]`,
        answerType: 'short',
        answer: String(ans),
        solution: `가장 큰 수는 ${maxV}이므로 ${maxV} - ${b} - ${c0} = ${ans}입니다.`,
        params: { cards, maxV, b, c0, ans },
      };
    }),

    // 25. 1-2_4단원_기본2_Q07 (중 -> 4) TPL_IMG_0287
    def('1-2_4단원_기본2_Q07', 4, (rng) => {
      const base = rng.int(6, 8);
      const add = rng.int(11 - base, 6);
      const ans = base + add;
      const svg = render('TPL_IMG_0287', { mode: 'marbles', base, add, color: rng.pick(['#10b981', '#3b82f6', '#f59e0b']) });
      return {
        stem: `그림의 구슬을 보고 □ 안에 알맞은 수를 쓰세요.\n${base} + ${add} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `구슬 ${base}개와 ${add}개를 더하면 모두 ${ans}개입니다.`,
        svg,
        params: { base, add, ans },
      };
    }),

    // 26. 1-2_4단원_기본2_Q08 (중 -> 5)
    def('1-2_4단원_기본2_Q08', 5, (rng) => {
      const a1 = rng.int(6, 9), b1 = rng.int(11 - a1, 7);
      const a2 = rng.int(6, 9), b2 = rng.int(11 - a2, 7);
      const r1 = a1 + b1, r2 = a2 + b2;
      const ans = `${r1}, ${r2}`;
      const ch = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1 - 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1}, ${r2 - 1}`], rng);
      return {
        stem: `두 덧셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${a1} + ${b1}\n(2) ${a2} + ${b2}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) ${a1} + ${b1} = ${r1}, (2) ${a2} + ${b2} = ${r2}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a1, b1, r1, a2, b2, r2 },
      };
    }),

    // 27. 1-2_4단원_기본2_Q10 (하 -> 1) TPL_IMG_0288 (A_테마교체: 불가사리/배)
    def('1-2_4단원_기본2_Q10', 1, (rng) => {
      const left = rng.int(3, 7);
      const right = 10 - left;
      const theme = rng.pick([
        { item: 'starfish', name: '불가사리', bg1: '#fce7f3', bg2: '#fef9c3', c1: '#f97316', c2: '#f97316' },
        { item: 'boat', name: '배', bg1: '#e0f2fe', bg2: '#dcfce7', c1: '#3b82f6', c2: '#16a34a' },
      ]);
      const svg = render('TPL_IMG_0288', {
        mode: 'twoShadedBoxes',
        left: { count: left, item: theme.item, bg: theme.bg1, color: theme.c1 },
        right: { count: right, item: theme.item, bg: theme.bg2, color: theme.c2 },
      });
      const ch = U.buildChoices('10', ['9', '11', '12', '13'], rng);
      return {
        stem: `그림의 ${U.josa(theme.name, '을/를')} 보고 □ 안에 알맞은 수를 고르세요.\n${left} + ${right} = □`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${left} + ${right} = 10입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { left, right },
      };
    }),

    // 28. 1-2_4단원_기본2_Q11 (중 -> 5)
    def('1-2_4단원_기본2_Q11', 5, (rng) => {
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const good = rng.sample([[1, 9], [2, 8], [3, 7], [4, 6], [6, 4], [7, 3], [8, 2]], 2);
      const bad = [[4, 5], [1, 8], [3, 6], [2, 7]];
      const pickedBad = rng.sample(bad, 2);
      const items = rng.shuffle([
        ...good.map(([a, b]) => ({ expr: `${a} + ${b}`, ok: true })),
        ...pickedBad.map(([a, b]) => ({ expr: `${a} + ${b}`, ok: false })),
      ]);
      const gL = items.map((x, i) => x.ok ? labels[i] : null).filter(Boolean);
      const bL = labels.filter(l => !gL.includes(l));
      const ans = gL.join(', ');
      const ch = U.buildChoices(ans, [
        bL.join(', '), `${gL[0]}, ${bL[0]}`, `${gL[1]}, ${bL[1]}`, `${gL[0]}, ${bL[1]}`,
      ], rng);
      return {
        stem: `더해서 10이 되는 식을 모두 찾아 바르게 짝지은 것은 어느 것인가요?\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `합이 10이 되는 식은 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { items, ans },
      };
    }),

    // 29. 1-2_4단원_기본2_Q12 (상 -> 7) 서술형->단답
    def('1-2_4단원_기본2_Q12', 7, (rng) => {
      const name = rng.pick(U.NAMES);
      const a = rng.int(3, 7);
      const b = 10 - a;
      return {
        stem: `${U.josa(name, '은/는')} 수학 문제집을 어제 ${a}쪽 풀고 오늘 ${b}쪽을 풀었습니다. 어제와 오늘 푼 수학 문제집은 모두 몇 쪽인지 수만 쓰세요.`,
        answerType: 'short',
        answer: '10',
        solution: `${a} + ${b} = 10이므로 모두 10쪽입니다.`,
        params: { name, a, b },
      };
    }),

    // 30. 1-2_4단원_기본2_Q13 (하 -> 1) TPL_IMG_0289 (A_테마교체: 꽃다발/도넛)
    def('1-2_4단원_기본2_Q13', 1, (rng) => {
      const slashed = rng.int(2, 7);
      const ans = 10 - slashed;
      const theme = rng.pick([
        { item: 'bouquet', name: '꽃다발', color: '#f472b6' },
        { item: 'donut', name: '도넛', color: '#ec4899' },
      ]);
      const svg = render('TPL_IMG_0289', { mode: 'gridSlash', rows: 2, cols: 5, total: 10, slashed, item: theme.item, color: theme.color });
      return {
        stem: `그림의 ${theme.name} 10개 중 지워진 ${slashed}개를 빼면 몇 개가 남는지 쓰세요.\n10 - ${slashed} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `10 - ${slashed} = ${ans}입니다.`,
        svg,
        params: { slashed, ans },
      };
    }),

    // 31. 1-2_4단원_기본2_Q14 (중 -> 4)
    def('1-2_4단원_기본2_Q14', 4, (rng) => {
      const target = rng.int(2, 7);
      const sub = 10 - target;
      const correct = `10 - ${sub}`;
      const wrongs = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => v !== sub).slice(0, 4).map(v => `10 - ${v}`);
      const ch = U.buildChoices(correct, wrongs, rng);
      return {
        stem: `뺄셈 결과가 ${target}가 되는 식을 찾아보세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `10 - ${sub} = ${target}입니다. 정답은 ${ch.answer}입니다.`,
        params: { target, sub },
      };
    }),

    // 32. 1-2_4단원_기본2_Q15 (상 -> 8)
    def('1-2_4단원_기본2_Q15', 8, (rng) => {
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const subs = rng.sample([1, 2, 3, 4, 6, 7, 8, 9], 4);
      const items = subs.map((s, i) => ({ label: labels[i], expr: `10 - ${s}`, val: 10 - s }));
      const order = items.slice().sort((a, b) => a.val - b.val).map(x => x.label);
      const ans = order.join(', ');
      const ch = U.buildChoices(ans, [
        [order[0], order[2], order[1], order[3]].join(', '),
        [order[1], order[0], order[2], order[3]].join(', '),
        [order[0], order[1], order[3], order[2]].join(', '),
        [order[3], order[2], order[1], order[0]].join(', '),
      ], rng);
      return {
        stem: `차가 가장 작은 것부터 순서대로 기호를 바르게 나열한 것은 어느 것인가요?\n${items.map(x => `${x.label} ${x.expr}`).join('   ')}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${items.map(x => `${x.label}=${x.val}`).join(', ')}이므로 작은 것부터 쓰면 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { subs, ans },
      };
    }),

    // 33. 1-2_4단원_기본2_Q16 (중 -> 5) TPL_IMG_0290
    def('1-2_4단원_기본2_Q16', 5, (rng) => {
      const pair = rng.pick([[4, 6], [5, 5], [6, 4]]);
      const third = rng.int(1, 6);
      const faces = rng.shuffle([pair[0], pair[1], third]);
      const ans = 10 + third;
      const svg = render('TPL_IMG_0290', { faces, bg: rng.pick(['#d9f99d', '#fef08a', '#bae6fd']) });
      const ch = U.buildChoices(String(ans), [ans - 2, ans - 1, ans + 1, ans + 2].map(String), rng);
      return {
        stem: `그림의 주사위 3개의 눈의 수의 합은 얼마인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `주사위 눈은 ${faces.join(', ')}이고 ${pair[0]} + ${pair[1]} = 10이므로 10 + ${third} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { faces, ans },
      };
    }),

    // 34. 1-2_4단원_기본2_Q17 (중 -> 4)
    def('1-2_4단원_기본2_Q17', 4, (rng) => {
      const a = rng.int(1, 9), b = 10 - a, c0 = rng.int(2, 9);
      const ans = 10 + c0;
      return {
        stem: `세 수의 합을 구하여 쓰세요.\n[ ${a}   ${b}   ${c0} ]`,
        answerType: 'short',
        answer: String(ans),
        solution: `${a} + ${b} = 10, 10 + ${c0} = ${ans}입니다.`,
        params: { a, b, c0, ans },
      };
    }),

    // 35. 1-2_4단원_기본2_Q18 (중 -> 5)
    def('1-2_4단원_기본2_Q18', 5, (rng) => {
      const a = rng.int(2, 8), b = 10 - a, c0 = rng.int(2, 9);
      const ans = 10 + c0;
      return {
        stem: `10을 만들어 세 수를 더한 값을 쓰세요.\n${c0} + ${a} + ${b} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `${a} + ${b} = 10이고 ${c0} + 10 = ${ans}입니다.`,
        params: { c0, a, b, ans },
      };
    }),

    // 36. 1-2_4단원_기본2_Q20 (중 -> 5)
    def('1-2_4단원_기본2_Q20', 5, (rng) => {
      const name = rng.pick(U.NAMES);
      const a = rng.int(2, 8), b = 10 - a, c0 = rng.int(2, 7);
      const ans = 10 + c0;
      const ch = U.buildChoices(`${ans}권`, [ans - 1, ans + 1, ans + 2, ans + 3].map(v => `${v}권`), rng);
      return {
        stem: `${U.josa(name, '은/는')} 지난주에 동화책 ${a}권, 위인전 ${b}권, 만화책 ${c0}권을 읽었습니다. 지난주에 읽은 책은 모두 몇 권인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = 10, 10 + ${c0} = ${ans}이므로 모두 ${ans}권입니다. 정답은 ${ch.answer}입니다.`,
        params: { name, a, b, c0, ans },
      };
    }),

    // 37. 1-2_4단원_기본3_Q01 (하 -> 2) TPL_IMG_0291 (A_테마교체)
    def('1-2_4단원_기본3_Q01', 2, (rng) => {
      const a = rng.int(1, 2), b = rng.int(3, 5), c0 = rng.int(2, Math.min(4, 10 - a - b));
      const ans = a + b + c0;
      const theme = rng.pick([
        [
          { item: 'submarine', name: '잠수함', color: '#3b82f6' },
          { item: 'duck', name: '오리', color: '#fde047' },
          { item: 'fish', name: '물고기', color: '#f97316' },
        ],
        [
          { item: 'boat', name: '배', color: '#0ea5e9' },
          { item: 'starfish', name: '불가사리', color: '#f59e0b' },
          { item: 'fish', name: '물고기', color: '#ec4899' },
        ],
      ]);
      const svg = render('TPL_IMG_0291', {
        mode: 'groups3',
        groups: [
          { item: theme[0].item, count: a, perRow: 2, color: theme[0].color, radius: 15 },
          { item: theme[1].item, count: b, perRow: 3, color: theme[1].color, radius: 12 },
          { item: theme[2].item, count: c0, perRow: 3, color: theme[2].color, radius: 11 },
        ],
      });
      return {
        stem: `그림의 ${theme[0].name}, ${theme[1].name}, ${U.josa(theme[2].name, '은/는')} 모두 몇 개인지 □ 안에 알맞은 수를 쓰세요.\n${a} + ${b} + ${c0} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `${a} + ${b} + ${c0} = ${ans}입니다.`,
        svg,
        params: { a, b, c0, ans },
      };
    }),

    // 38. 1-2_4단원_기본3_Q02 (중 -> 4)
    def('1-2_4단원_기본3_Q02', 4, (rng) => {
      const a1 = rng.int(7, 9), b1 = rng.int(1, 3), c1 = rng.int(1, a1 - b1 - 1);
      const a2 = rng.int(7, 9), b2 = rng.int(2, 4), c2 = rng.int(1, a2 - b2 - 1);
      const r1 = a1 - b1 - c1, r2 = a2 - b2 - c2;
      const ans = `${r1}, ${r2}`;
      const ch = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1 - 1}, ${r2}`, `${r1 + 1}, ${r2 + 1}`], rng);
      return {
        stem: `두 세 수의 뺄셈 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${a1} - ${b1} - ${c1}\n(2) ${a2} - ${b2} - ${c2}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) ${a1}-${b1}-${c1}=${r1}, (2) ${a2}-${b2}-${c2}=${r2}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a1, b1, c1, r1, a2, b2, c2, r2 },
      };
    }),

    // 39. 1-2_4단원_기본3_Q03 (중 -> 6)
    def('1-2_4단원_기본3_Q03', 6, (rng) => {
      const labels = ['㉠', '㉡', '㉢'];
      const v1 = rng.int(7, 8), v2 = rng.int(4, 6), v3 = 9;
      const items = rng.shuffle([
        { expr: `2 + 3 + ${v1 - 5}`, val: v1 },
        { expr: `9 - 1 - ${8 - v2}`, val: v2 },
        { expr: `3 + 3 + 3`, val: v3 },
      ]);
      const ans = labels[items.findIndex(x => x.val === v3)];
      return {
        stem: `계산 결과가 가장 큰 식을 찾아 기호를 쓰세요.\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'short',
        answer: ans,
        solution: `${items.map((x, i) => `${labels[i]}=${x.val}`).join(', ')}이므로 가장 큰 것은 ${ans}(9)입니다.`,
        params: { items, ans },
      };
    }),

    // 40. 1-2_4단원_기본3_Q04 (중 -> 4)
    def('1-2_4단원_기본3_Q04', 4, (rng) => {
      const a = rng.int(6, 8), b = rng.int(11 - a, 7);
      const ans = a + b;
      const ch = U.buildChoices(`${ans}개`, [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `${v}개`), rng);
      return {
        stem: `다람쥐가 아침에 도토리 ${a}개를 먹고 저녁에 ${b}개를 먹었습니다. 다람쥐가 아침과 저녁에 먹은 도토리는 모두 몇 개인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${ans}이므로 모두 ${ans}개입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, ans },
      };
    }),

    // 41. 1-2_4단원_기본3_Q05 (중 -> 5)
    def('1-2_4단원_기본3_Q05', 5, (rng) => {
      const goods = rng.sample(['1, 9', '2, 8', '3, 7', '4, 6', '5, 5'], 4);
      const wrong = rng.pick(['8, 4', '7, 4', '6, 3', '9, 2']);
      const ch = U.buildChoices(wrong, goods, rng);
      return {
        stem: `더해서 10이 되는 두 수가 아닌 것을 찾아보세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${wrong}의 합은 10이 아닙니다. 정답은 ${ch.answer}입니다.`,
        params: { wrong },
      };
    }),

    // 42. 1-2_4단원_기본3_Q06 (하 -> 3)
    def('1-2_4단원_기본3_Q06', 3, (rng) => {
      const a1 = rng.int(2, 8);
      let a2 = rng.int(2, 8);
      if (a1 === a2) a2 = a1 < 8 ? a1 + 1 : a1 - 1;
      const b1 = 10 - a1, b2 = 10 - a2;
      const ans = `${b1}, ${b2}`;
      const ch = U.buildChoices(ans, [`${b1 + 1}, ${b2}`, `${b1 - 1}, ${b2}`, `${b1}, ${b2 + 1}`, `${b2}, ${b1}`], rng);
      return {
        stem: `(1)과 (2)의 □ 안에 알맞은 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${a1} + □ = 10\n(2) ${a2} + □ = 10`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) ${a1}+${b1}=10, (2) ${a2}+${b2}=10이므로 차례로 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a1, a2, b1, b2 },
      };
    }),

    // 43. 1-2_4단원_기본3_Q07 (중 -> 5)
    def('1-2_4단원_기본3_Q07', 5, (rng) => {
      const subs = rng.sample([1, 2, 3, 4, 6, 7, 8, 9], 5);
      const wSub = subs[0];
      const wRes = 10 - wSub + (wSub < 8 ? -1 : 1);
      const wrong = `10 - ${wSub} = ${wRes}`;
      const goods = subs.slice(1).map(s => `10 - ${s} = ${10 - s}`);
      const ch = U.buildChoices(wrong, goods, rng);
      return {
        stem: `다음 중 잘못 계산한 식을 찾아보세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `10 - ${wSub} = ${10 - wSub}이므로 ${wrong}은 잘못 계산했습니다. 정답은 ${ch.answer}입니다.`,
        params: { wSub, wRes },
      };
    }),

    // 44. 1-2_4단원_기본3_Q08 (중 -> 6)
    def('1-2_4단원_기본3_Q08', 6, (rng) => {
      const a = rng.int(3, 8);
      const b = 10 - a;
      const c0 = rng.int(3, 9);
      const ans = `${b}, ${10 + c0}`;
      const ch = U.buildChoices(ans, [
        `${b + 1}, ${10 + c0}`,
        `${b}, ${10 + c0 - 1}`,
        `${b - 1}, ${10 + c0}`,
        `${b}, ${10 + c0 + 1}`,
      ], rng);
      return {
        stem: `10을 만들어 더할 때, ㉠과 ㉡에 들어갈 알맞은 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n[ ${a} + ㉠ = 10,   ${a} + ㉠ + ${c0} = ㉡ ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = 10이므로 ㉠ = ${b}, 10 + ${c0} = ${10 + c0}이므로 ㉡ = ${10 + c0}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, c0 },
      };
    }),

    // 45. 1-2_4단원_기본3_Q10 (상 -> 8) TPL_IMG_0292 (C_동형오리지널)
    def('1-2_4단원_기본3_Q10', 8, (rng) => {
      const names = rng.sample(['다은', '지호', '민우', '서아', '준서', '하윤'], 3);
      const f3 = rng.pick([2, 5]);
      const hands = rng.shuffle([
        { name: names[0], fingers: 5, cuff: '#34d399' },
        { name: names[1], fingers: 5, cuff: '#f472b6' },
        { name: names[2], fingers: f3, cuff: '#60a5fa' },
      ]);
      const ans = 10 + f3;
      const svg = render('TPL_IMG_0292', { hands });
      return {
        stem: `세 사람이 가위바위보를 하였습니다. 그림에서 세 사람이 펼친 손가락의 수는 모두 몇 개인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `펼친 손가락은 ${hands.map(h => `${h.name} ${h.fingers}개`).join(', ')}이므로 모두 5 + 5 + ${f3} = ${ans}개입니다.`,
        svg,
        params: { hands, ans },
      };
    }),

    // 46. 1-2_4단원_기본4_Q01 (하 -> 2) TPL_IMG_0293
    def('1-2_4단원_기본4_Q01', 2, (rng) => {
      const a = rng.int(1, 4), b = rng.int(1, 5), c0 = rng.int(1, Math.min(5, 10 - a - b));
      const faces = [a, b, c0];
      const ans = a + b + c0;
      const svg = render('TPL_IMG_0293', { faces, bg: rng.pick(['#d9f99d', '#fef08a']) });
      const ch = U.buildChoices(String(ans), [ans - 2, ans - 1, ans + 1, ans + 2].filter(v => v >= 3).map(String), rng);
      return {
        stem: `주사위를 세 번 굴려서 나온 눈의 수의 합은 얼마인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} + ${c0} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { faces, ans },
      };
    }),

    // 47. 1-2_4단원_기본4_Q02 (중 -> 4)
    def('1-2_4단원_기본4_Q02', 4, (rng) => {
      const name = rng.pick(U.NAMES);
      const a = rng.int(1, 3), b = rng.int(2, 4), c0 = rng.int(2, 10 - a - b);
      const ans = a + b + c0;
      const ch = U.buildChoices(`${ans}개`, [ans - 2, ans - 1, ans + 1, ans + 2].filter(v => v >= 3).map(v => `${v}개`), rng);
      return {
        stem: `${U.josa(name, '은/는')} 고기 만두 ${a}개, 김치 만두 ${b}개, 군만두 ${c0}개를 먹었습니다. ${U.josa(name, '이/가')} 먹은 만두는 모두 몇 개인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} + ${c0} = ${ans}이므로 모두 ${ans}개입니다. 정답은 ${ch.answer}입니다.`,
        params: { name, a, b, c0, ans },
      };
    }),

    // 48. 1-2_4단원_기본4_Q03 (중 -> 5) TPL_IMG_0294
    def('1-2_4단원_기본4_Q03', 5, (rng) => {
      const start = rng.int(7, 9);
      const s1 = rng.int(1, 3);
      const s2 = rng.int(2, start - s1 - 1);
      const ans = start - s1 - s2;
      const svg = render('TPL_IMG_0294', { mode: 'chain2', start, op1: `-${s1}`, op2: `-${s2}`, end: '' });
      return {
        stem: `그림의 화살표를 따라 계산할 때 마지막 빈칸에 알맞은 수를 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `${start} - ${s1} = ${start - s1}, ${start - s1} - ${s2} = ${ans}입니다.`,
        svg,
        params: { start, s1, s2, ans },
      };
    }),

    // 49. 1-2_4단원_기본4_Q04 (중 -> 5)
    def('1-2_4단원_기본4_Q04', 5, (rng) => {
      const name = rng.pick(U.NAMES);
      const a = rng.int(6, 9), b = rng.int(11 - a, 7);
      const ans = a + b;
      const ch = U.buildChoices(`${ans}개`, [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `${v}개`), rng);
      return {
        stem: `${U.josa(name, '이/가')} 지금까지 징검다리 ${a}개를 건넜습니다. ${b}개를 더 건너면 모두 몇 개를 건너게 되나요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${ans}이므로 모두 ${ans}개를 건너게 됩니다. 정답은 ${ch.answer}입니다.`,
        params: { name, a, b, ans },
      };
    }),

    // 50. 1-2_4단원_기본4_Q05 (하 -> 2) TPL_IMG_0295 (A_테마교체: 라켓/우산)
    def('1-2_4단원_기본4_Q05', 2, (rng) => {
      const left = rng.int(2, 7);
      const right = 10 - left;
      const theme = rng.pick([
        { item: 'racket', name: '라켓', bg: '#bbf7d0', color: '#16a34a' },
        { item: 'umbrella', name: '우산', bg: '#dbeafe', color: '#2563eb' },
      ]);
      const svg = render('TPL_IMG_0295', {
        mode: 'twoShadedBoxes',
        left: { count: left, item: theme.item, bg: theme.bg, color: theme.color },
        right: { count: right, item: theme.item, bg: theme.bg, color: theme.color },
      });
      const correct = `${left} + ${right} = 10`;
      const ch = U.buildChoices(correct, [
        `${left} + ${right - 1} = ${left + right - 1}`,
        `${left + 1} + ${right - 1} = 10`,
        `${left} + 2 = ${left + 2}`,
        `${right} + 2 = ${right + 2}`,
      ].filter(x => x !== correct), rng);
      return {
        stem: `그림의 ${U.josa(theme.name, '을/를')} 보고 알맞은 덧셈식을 찾아보세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `왼쪽 ${left}개와 오른쪽 ${right}개를 더하면 10개이므로 알맞은 식은 ${correct}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { left, right },
      };
    }),

    // 51. 1-2_4단원_기본4_Q06 (중 -> 6)
    def('1-2_4단원_기본4_Q06', 6, (rng) => {
      const v1 = rng.int(2, 6);
      let v2 = rng.int(1, 5);
      if (v1 === v2) v2 = v1 > 2 ? v1 - 1 : v1 + 1;
      const s1 = 10 - v1;
      const k1 = rng.int(2, 9 - v2 - 1), k2 = 9 - v2 - k1;
      const ans = v1 > v2 ? '㉠' : '㉡';
      return {
        stem: `계산 결과가 더 큰 쪽의 기호를 쓰세요.\n㉠ 10 - ${s1}     ㉡ 9 - ${k1} - ${k2}`,
        answerType: 'short',
        answer: ans,
        solution: `㉠ = ${v1}, ㉡ = ${v2}이므로 더 큰 쪽은 ${ans}입니다.`,
        params: { v1, v2, ans },
      };
    }),

    // 52. 1-2_4단원_기본4_Q07 (상 -> 7) 서술형->단답
    def('1-2_4단원_기본4_Q07', 7, (rng) => {
      const rem = rng.int(2, 8);
      const ans = 10 - rem;
      return {
        stem: `10에서 어떤 수를 빼면 ${rem}이 됩니다. 어떤 수는 얼마인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `10 - □ = ${rem}이므로 어떤 수는 10 - ${rem} = ${ans}입니다.`,
        params: { rem, ans },
      };
    }),

    // 53. 1-2_4단원_기본4_Q08 (중 -> 5)
    def('1-2_4단원_기본4_Q08', 5, (rng) => {
      const [n1, n2, n3] = rng.sample(U.NAMES, 3);
      const a = rng.int(2, 8), b = 10 - a, c0 = rng.int(2, 8);
      const ans = 10 + c0;
      const ch = U.buildChoices(`${ans}번`, [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `${v}번`), rng);
      return {
        stem: `${n1}, ${n2}, ${U.josa(n3, '이/가')} 동전 던지기를 하여 성공한 횟수가 각각 ${a}번, ${b}번, ${c0}번입니다. 세 사람이 성공한 횟수는 모두 몇 번인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = 10, 10 + ${c0} = ${ans}이므로 모두 ${ans}번입니다. 정답은 ${ch.answer}입니다.`,
        params: { n1, n2, n3, a, b, c0, ans },
      };
    }),

    // 54. 1-2_4단원_기본4_Q09 (하 -> 3)
    def('1-2_4단원_기본4_Q09', 3, (rng) => {
      const a = rng.int(2, 8), b = 10 - a, c0 = rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => v !== a && v !== b));
      const correct = `${a} + ${b}`;
      const ch = U.buildChoices(correct, [`${c0} + ${a}`, `${c0} + ${b}`, `${a} + ${c0}`, `${b} + ${c0}`], rng);
      return {
        stem: `10을 만들어 세 수 '${c0} + ${a} + ${b}'를 더하려고 합니다. 먼저 계산해야 하는 두 수의 덧셈은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `더해서 10이 되는 두 수는 ${a}와 ${b}이므로 ${correct}를 먼저 계산합니다. 정답은 ${ch.answer}입니다.`,
        params: { c0, a, b },
      };
    }),

    // 55. 1-2_4단원_기본4_Q10 (상 -> 9)
    def('1-2_4단원_기본4_Q10', 9, (rng) => {
      const a = rng.int(6, 9);
      const b = 10 - a;
      const c0 = rng.int(2, 8);
      const cVal = c0 === b ? (c0 < 8 ? c0 + 1 : c0 - 1) : c0;
      const target = 10 + cVal;
      const ans = `${b}, ${cVal}`;
      const ch = U.buildChoices(ans, [
        `${b}, ${cVal + 1}`,
        `${b + 1}, ${cVal}`,
        `${b}, ${cVal - 1}`,
        `${cVal}, ${b + 1}`,
      ], rng);
      return {
        stem: `10을 만들어 세 수를 더한 값이 ${target}가 되도록 ㉠과 ㉡에 알맞은 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n[ ${a} + ㉠ + ㉡ = ${target} (단, ${a} + ㉠ = 10) ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ㉠ = 10이므로 ㉠ = ${b}, 10 + ㉡ = ${target}이므로 ㉡ = ${cVal}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, cVal, target },
      };
    }),
  ];

  return GENERATORS;
});

;
/* Grade 1 Semester 2 - Unit 5 (시계 보기와 규칙 찾기) Dynamic Generators (56 items) */
(function (root, factory) {
  const PT = (typeof require === 'function') ? require('./pt_bundle.js') : root.PT_BUNDLE;
  const U = (typeof require === 'function') ? require('./prng_utils.js') : root.PRNG_UTILS;
  const api = factory(PT, U);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.UNIT5_GENERATORS = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (PT, U) {
  'use strict';

  const UNIT = '5단원';
  const render = (id, params) => PT.renderTemplate(id, params);

  function def(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed = 1) {
        const rng = U.createRng(seed, sourceId);
        const r = fn(rng);
        return {
          stem: r.stem,
          choices: r.choices || [],
          answer: String(r.answer),
          answerType: r.answerType,
          solution: r.solution,
          svg: r.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: r.params || {},
        };
      },
    };
  }

  const GENERATORS = [
    // 01. 1-2_5단원_기본1_Q01 (하 -> 1) IMG_0296
    def('1-2_5단원_기본1_Q01', 1, (rng) => {
      const hour = rng.int(1, 11);
      const svg = render('IMG_0296', { hour, min: 0, borderColor: rng.pick(['#70C143', '#38BDF8', '#F59E0B']) });
      const ch = U.buildChoices(`${hour}시`, [12, 2, 4, 8, 9, 5, 7].filter(v => v !== hour).map(v => `${v}시`), rng);
      return {
        stem: `시계가 나타내는 시각은 몇 시인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `짧은바늘이 ${hour}, 긴바늘이 12를 가리키므로 ${hour}시입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { hour },
      };
    }),

    // 02. 1-2_5단원_기본1_Q02 (중 -> 4)
    def('1-2_5단원_기본1_Q02', 4, (rng) => {
      const hour = rng.int(2, 11);
      const ch = U.buildChoices(`${hour}시`, [
        `${hour}시 30분`,
        `12시`,
        `${hour === 1 ? 2 : hour - 1}시`,
        `${hour}시 40분`,
      ], rng);
      return {
        stem: `시계의 짧은바늘이 ${U.josa(hour, '을/를')} 정확히 가리키고 긴바늘이 12를 가리키는 시각은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `짧은바늘이 ${hour}, 긴바늘이 12를 가리키는 시각은 ${hour}시입니다. 정답은 ${ch.answer}입니다.`,
        params: { hour },
      };
    }),

    // 03. 1-2_5단원_기본1_Q03 (하 -> 2) IMG_0297
    def('1-2_5단원_기본1_Q03', 2, (rng) => {
      const h = rng.pick([2, 4, 7, 9, 10]);
      const labels = ['㉠', '㉡', '㉢'];
      const correctIdx = rng.int(0, 2);
      const clocks = [0, 1, 2].map(i => (i === correctIdx
        ? { hour: h, min: 0 }
        : { hourDeg: i === 0 ? -90 : 90, minDeg: i === 0 ? 120 : -105 }));
      const svg = render('IMG_0297', { clocks, borderColor: '#70C143' });
      const ans = labels[correctIdx];
      return {
        stem: `왼쪽부터 ㉠, ㉡, ㉢ 시계 중 ${h}시를 바르게 나타낸 시계의 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `짧은바늘이 ${h}, 긴바늘이 12를 가리키는 시계는 ${ans}입니다.`,
        svg,
        params: { h, correctIdx, ans },
      };
    }),

    // 04. 1-2_5단원_기본1_Q04 (하 -> 2) IMG_0298
    def('1-2_5단원_기본1_Q04', 2, (rng) => {
      const hour = rng.int(1, 11);
      const nextH = hour === 12 ? 1 : hour + 1;
      const svg = render('IMG_0298', { hour, min: 30, borderColor: '#70C143' });
      const ans = `${hour}시 30분`;
      const ch = U.buildChoices(ans, [`${hour}시`, `${nextH}시 30분`, `${hour}시 6분`, `${nextH}시`], rng);
      return {
        stem: `시계 그림에서 짧은바늘이 ${U.josa(hour, '과/와')} ${nextH} 사이에 있고 긴바늘이 6을 가리킬 때, 시각은 몇 시 몇 분인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `짧은바늘이 ${hour}와 ${nextH} 사이, 긴바늘이 6을 가리키므로 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { hour },
      };
    }),

    // 05. 1-2_5단원_기본1_Q05 (중 -> 4) IMG_0299
    def('1-2_5단원_기본1_Q05', 4, (rng) => {
      const h = rng.pick([2, 4, 6, 8, 10]);
      const others = [2, 4, 6, 8, 10].filter(v => v !== h);
      const picked = rng.sample(others, 2);
      const labels = ['㉠', '㉡', '㉢'];
      const arr = rng.shuffle([h, ...picked]);
      const ans = labels[arr.indexOf(h)];
      const svg = render('IMG_0299', { hour: h, min: 30, borderColor: '#70C143' });
      return {
        stem: `시계가 나타내는 시각을 찾아 기호를 쓰세요.\n${arr.map((v, i) => `${labels[i]} ${v}시 30분`).join('   ')}`,
        answerType: 'short',
        answer: ans,
        solution: `짧은바늘이 ${h}와 ${h + 1} 사이, 긴바늘이 6을 가리키므로 ${h}시 30분(${ans})입니다.`,
        svg,
        params: { h, ans },
      };
    }),

    // 06. 1-2_5단원_기본1_Q06 (중 -> 5) IMG_0300
    def('1-2_5단원_기본1_Q06', 5, (rng) => {
      const targetH = rng.pick([3, 6, 9, 12]);
      const labels = ['㉠', '㉡', '㉢'];
      const opts = rng.shuffle([
        { hour: targetH, min: 30, ok: true },
        { hour: targetH, min: 0, ok: false },
        { hour: targetH, min: 15, ok: false },
      ]);
      const ans = labels[opts.findIndex(o => o.ok)];
      const svg = render('IMG_0300', { clocks: opts.map(({ hour, min }) => ({ hour, min })), borderColor: '#70C143' });
      return {
        stem: `왼쪽부터 ㉠, ㉡, ㉢ 시계 중 ${targetH}시 30분을 나타내는 시계의 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `긴바늘이 6을 가리키고 짧은바늘이 ${targetH}와 ${targetH === 12 ? 1 : targetH + 1} 사이를 가리키는 시계는 ${ans}입니다.`,
        svg,
        params: { targetH, ans },
      };
    }),

    // 07. 1-2_5단원_기본1_Q07 (중 -> 4) IMG_0301 (C_동형오리지널)
    def('1-2_5단원_기본1_Q07', 4, (rng) => {
      const name = rng.pick(U.NAMES);
      const hour = rng.pick([8, 9, 10]);
      const svg = render('IMG_0301', { hour, min: 30, sceneTitle: '잠자는 시각' });
      const ans = `${hour}시 30분`;
      const ch = U.buildChoices(ans, [`${hour}시`, `${hour + 1}시 30분`, `${hour - 1}시 30분`, `${hour + 1}시`], rng);
      return {
        stem: `그림의 시계를 보고 ${U.josa(name, '이/가')} 침대에 누운 시각을 고르세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `시계가 ${hour}시 30분을 가리키므로 정답은 ${ch.answer}입니다.`,
        svg,
        params: { name, hour },
      };
    }),

    // 08. 1-2_5단원_기본1_Q08 (하 -> 2) IMG_0302 (A_테마교체: 배/기차/로켓)
    def('1-2_5단원_기본1_Q08', 2, (rng) => {
      const base = rng.shuffle(['ship', 'train', 'rocket']);
      const labels = { ship: '배', train: '기차', rocket: '로켓' };
      const seq = [base[0], base[1], base[2], base[0], base[1], base[2], base[0]];
      const svg = render('IMG_0302', { seq, labels });
      const ans = `${labels[base[0]]} - ${labels[base[1]]} - ${labels[base[2]]}`;
      const ch = U.buildChoices(ans, [
        `${labels[base[0]]} - ${labels[base[2]]} - ${labels[base[1]]}`,
        `${labels[base[1]]} - ${labels[base[0]]} - ${labels[base[2]]}`,
        `${labels[base[2]]} - ${labels[base[1]]} - ${labels[base[0]]}`,
        `${labels[base[0]]} - ${labels[base[1]]} - ${labels[base[1]]}`,
      ], rng);
      return {
        stem: `그림에서 반복되는 규칙을 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${ans} 순서로 반복되는 규칙입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { base },
      };
    }),

    // 09. 1-2_5단원_기본1_Q09 (중 -> 5) IMG_0303 (A_테마교체)
    def('1-2_5단원_기본1_Q09', 5, (rng) => {
      const set = rng.pick([
        [
          { kind: 'cat', name: '고양이', bg: '#FCE7F3', bd: '#DB2777' },
          { kind: 'ladybug', name: '무당벌레', bg: '#ECFCCB', bd: '#65A30D' },
          { kind: 'frog', name: '개구리', bg: '#DBEAFE', bd: '#2563EB' },
        ],
        [
          { kind: 'duck', name: '오리', bg: '#FEF3C7', bd: '#D97706' },
          { kind: 'butterfly', name: '나비', bg: '#EDE9FE', bd: '#7C3AED' },
          { kind: 'turtle', name: '거북이', bg: '#DCFCE7', bd: '#16A34A' },
        ],
      ]);
      const svg = render('IMG_0303', { badges: set.map(({ kind, bg, bd }) => ({ kind, bg, bd })) });
      const ans = `${set[0].name}, ${set[1].name}`;
      const ch = U.buildChoices(ans, [
        `${set[1].name}, ${set[2].name}`,
        `${set[2].name}, ${set[0].name}`,
        `${set[1].name}, ${set[0].name}`,
        `${set[0].name}, ${set[2].name}`,
      ], rng);
      return {
        stem: `그림의 세 배지가 왼쪽 순서대로 반복될 때, 4번째와 5번째에 올 모양을 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${set[0].name}-${set[1].name}-${set[2].name}이 반복되므로 4번째는 ${set[0].name}, 5번째는 ${set[1].name}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { names: set.map(x => x.name) },
      };
    }),

    // 10. 1-2_5단원_기본1_Q10 (중 -> 4) IMG_0304 (A_테마교체: 튤립/해바라기)
    def('1-2_5단원_기본1_Q10', 4, (rng) => {
      const order = rng.bool() ? ['tulip', 'sunflower'] : ['sunflower', 'tulip'];
      const map = { tulip: '튤립', sunflower: '해바라기' };
      const svg = render('IMG_0304', { items: order });
      const a = map[order[0]], b = map[order[1]];
      return {
        stem: `그림의 두 꽃이 번갈아 놓여 있습니다. 규칙에 따라 빈칸에 알맞은 꽃의 이름을 쓰세요.\n${a} - ${b} - ${a} - ${b} - ${a} - ${b} - (      )`,
        answerType: 'short',
        answer: a,
        solution: `${a}와 ${b}가 번갈아 반복되므로 7번째 빈칸에는 ${a}이 들어갑니다.`,
        svg,
        params: { order, ans: a },
      };
    }),

    // 11. 1-2_5단원_기본1_Q11 (중 -> 5) IMG_0305 (A_테마교체: A-B-B-A-B-B)
    def('1-2_5단원_기본1_Q11', 5, (rng) => {
      const pair = rng.pick([['ladybug', 'butterfly'], ['frog', 'duck']]);
      const abb = rng.bool();
      const seq = abb
        ? [pair[0], pair[1], pair[1], pair[0], pair[1], pair[1]]
        : [pair[0], pair[1], pair[0], pair[1], pair[0], pair[1]];
      const svg = render('IMG_0305', { seq });
      const ans = abb ? '㉠' : '㉡';
      return {
        stem: `그림의 규칙을 ●과 ■으로 바르게 나타낸 것의 기호를 쓰세요.\n㉠ ● ■ ■ ● ■ ■     ㉡ ● ■ ● ■ ● ■`,
        answerType: 'short',
        answer: ans,
        solution: `그림은 ${abb ? '1개-2개씩 반복되므로 ● ■ ■ ● ■ ■(㉠)' : '1개씩 번갈아 반복되므로 ● ■ ● ■ ● ■(㉡)'}입니다.`,
        svg,
        params: { pair, abb, ans },
      };
    }),

    // 12. 1-2_5단원_기본1_Q12 (중 -> 5) IMG_0306 (A_테마교체)
    def('1-2_5단원_기본1_Q12', 5, (rng) => {
      const items = rng.pick([['cloud', 'umbrella'], ['umbrella', 'sun']]);
      const svg = render('IMG_0306', { items });
      const a = rng.int(1, 3), b = rng.int(4, 7);
      const ch = U.buildChoices(String(b), [a, b + 1, b - 1, b + 2].filter(v => v !== b).map(String), rng);
      return {
        stem: `그림의 두 모양을 수 ${a}, ${b}로 바꾸어 규칙을 나타내었습니다. □ 안에 알맞은 수는 얼마일까요?\n[ ${a} - ${b} - ${a} - ${b} - ${a} - □ ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a}와 ${b}가 번갈아 반복되므로 □ 안에 들어갈 수는 ${b}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { items, a, b },
      };
    }),

    // 13. 1-2_5단원_기본1_Q13 (상 -> 7) IMG_0307 (A_테마교체)
    def('1-2_5단원_기본1_Q13', 7, (rng) => {
      const items = rng.pick([['basketball', 'tennisball'], ['tennisball', 'pingpong']]);
      const svg = render('IMG_0307', { items });
      const a = rng.int(2, 5), b = rng.int(6, 9);
      const ans = a + b;
      return {
        stem: `그림의 두 공을 각각 수 ${a}, ${b}로 나타내어 규칙을 만들었습니다. 규칙에 따라 ㉠ + ㉡의 값을 쓰세요.\n[ ${a} - ${b} - ${a} - ${b} - ㉠ - ㉡ ]`,
        answerType: 'short',
        answer: String(ans),
        solution: `㉠ = ${a}, ㉡ = ${b}이므로 ㉠ + ㉡ = ${a} + ${b} = ${ans}입니다.`,
        svg,
        params: { items, a, b, ans },
      };
    }),

    // 14. 1-2_5단원_기본1_Q15 (중 -> 4)
    def('1-2_5단원_기본1_Q15', 4, (rng) => {
      const start = rng.pick([20, 30, 40, 50]);
      const step = rng.pick([5, 4, 3]);
      const seq = Array.from({ length: 7 }, (_, i) => start + i * step);
      const g1 = seq[3], g2 = seq[5];
      const ans = `${g1}, ${g2}`;
      const ch = U.buildChoices(ans, [
        `${g1 + 1}, ${g2}`, `${g1}, ${g2 + 1}`, `${g1 - step}, ${g2}`, `${g1}, ${g2 + step}`,
      ], rng);
      return {
        stem: `규칙에 따라 ㉠과 ㉡에 알맞은 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n[ ${seq[0]} - ${seq[1]} - ${seq[2]} - ㉠ - ${seq[4]} - ㉡ - ${seq[6]} ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${start}부터 ${step}씩 커지는 규칙이므로 ㉠ = ${g1}, ㉡ = ${g2}입니다. 정답은 ${ch.answer}입니다.`,
        params: { start, step, g1, g2 },
      };
    }),

    // 15. 1-2_5단원_기본1_Q16 (중 -> 5)
    def('1-2_5단원_기본1_Q16', 5, (rng) => {
      const start = rng.pick([52, 62, 72, 82]);
      const step = 2;
      const seq = [start, start + 2, start + 4, start + 6];
      const firstGood = rng.bool();
      const goodText = `${start}부터 시작하여 ${step}씩 커지는 규칙입니다.`;
      const badText = `${seq[3]} 다음의 수는 ${seq[3] + 1}입니다.`;
      const ans = firstGood ? '㉠' : '㉡';
      return {
        stem: `규칙에 따라 수를 써넣었습니다. 옳은 설명을 찾아 기호를 쓰세요.\n[ ${seq.join(' - ')} ]\n㉠ ${firstGood ? goodText : badText}\n㉡ ${firstGood ? badText : goodText}`,
        answerType: 'short',
        answer: ans,
        solution: `${start}부터 2씩 커지므로 ${seq[3]} 다음의 수는 ${seq[3] + 2}입니다. 따라서 옳은 설명은 ${ans}입니다.`,
        params: { start, ans },
      };
    }),

    // 16. 1-2_5단원_기본1_Q17 (상 -> 8) 서술형->단답
    def('1-2_5단원_기본1_Q17', 8, (rng) => {
      const aStart = rng.int(35, 42);
      const aAns = aStart - 4;
      const bStart = rng.int(26, 33);
      const bAns = bStart + 8;
      const ans = aAns < bAns ? '㉠' : '㉡';
      return {
        stem: `규칙에 따라 빈칸에 알맞은 수를 넣을 때, 빈칸의 수가 더 작은 쪽의 기호를 쓰세요.\n㉠ ${aStart} - ${aStart - 1} - ${aStart - 2} - ${aStart - 3} - □\n㉡ ${bStart} - ${bStart + 2} - ${bStart + 4} - ${bStart + 6} - □`,
        answerType: 'short',
        answer: ans,
        solution: `㉠의 빈칸은 1씩 작아지므로 ${aAns}, ㉡의 빈칸은 2씩 커지므로 ${bAns}입니다. 더 작은 쪽은 ${ans}입니다.`,
        params: { aAns, bAns, ans },
      };
    }),

    // 17. 1-2_5단원_기본1_Q18 (하 -> 3)
    def('1-2_5단원_기본1_Q18', 3, (rng) => {
      const start = rng.int(41, 75);
      const ans = `${start + 1}, ${start + 2}, ${start + 3}`;
      const ch = U.buildChoices(ans, [
        `${start + 2}, ${start + 3}, ${start + 4}`,
        `${start + 1}, ${start + 3}, ${start + 5}`,
        `${start}, ${start + 1}, ${start + 2}`,
        `${start + 1}, ${start + 2}, ${start + 4}`,
      ], rng);
      return {
        stem: `수 배열표에서 가로(→) 방향으로 1씩 커질 때, ${start} 다음의 세 빈칸에 들어갈 수를 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `1씩 커지므로 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { start },
      };
    }),

    // 18. 1-2_5단원_기본1_Q19 (중 -> 6) IMG_0308 (C_동형오리지널)
    def('1-2_5단원_기본1_Q19', 6, (rng) => {
      const [n1, n2] = rng.sample(['민준', '지우', '도윤', '하은', '서연', '지호'], 2);
      const step = rng.pick([10, 11]);
      const start = rng.int(12, 25);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      const leftCorrect = rng.bool();
      const goodMsg = `${step}씩 커지는\n규칙이야`;
      const badMsg = `1씩 커지는\n규칙이야`;
      const svg = render('IMG_0308', {
        left: { name: n1, style: 'boy', shirt: '#3B82F6', text: leftCorrect ? goodMsg : badMsg },
        right: { name: n2, style: 'girl', shirt: '#EC4899', text: leftCorrect ? badMsg : goodMsg },
      });
      const ans = leftCorrect ? n1 : n2;
      return {
        stem: `수 배열 [ ${seq.join(' - ')} ]의 규칙을 옳게 이야기한 친구의 이름을 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `${seq.join(', ')}은 ${step}씩 커지는 규칙이므로 옳게 말한 친구는 ${ans}입니다.`,
        svg,
        params: { seq, step, ans },
      };
    }),

    // 19. 1-2_5단원_기본1_Q20 (상 -> 7)
    def('1-2_5단원_기본1_Q20', 7, (rng) => {
      const start = rng.int(11, 39);
      const seq = [start, start + 10, start + 20];
      const ans = start + 30;
      const ch = U.buildChoices(String(ans), [ans + 10, ans + 20, ans - 10, ans + 1].filter(v => v <= 99 && v !== ans).map(String), rng);
      return {
        stem: `수 배열표에서 아래쪽(↓)으로 10씩 커지는 규칙에 따라 수를 늘어놓았을 때, ㉠에 알맞은 수는 얼마인가요?\n[ ${seq[0]} - ${seq[1]} - ${seq[2]} - ㉠ ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `10씩 커지므로 ${seq[2]} + 10 = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { start, ans },
      };
    }),

    // 20. 1-2_5단원_기본2_Q01 (하 -> 1) IMG_0309
    def('1-2_5단원_기본2_Q01', 1, (rng) => {
      const hour = rng.int(1, 11);
      const svg = render('IMG_0309', { hour, min: 0, borderColor: '#70C143' });
      return {
        stem: `시계를 보고 몇 시인지 수만 쓰세요. (예: 3시 → 3)`,
        answerType: 'short',
        answer: String(hour),
        solution: `짧은바늘이 ${hour}, 긴바늘이 12를 가리키므로 ${hour}시입니다.`,
        svg,
        params: { hour },
      };
    }),

    // 21. 1-2_5단원_기본2_Q03 (하 -> 2) IMG_0310 (C_동형오리지널)
    def('1-2_5단원_기본2_Q03', 2, (rng) => {
      const name = rng.pick(U.NAMES);
      const hour = rng.pick([2, 3, 4, 5, 10, 11]);
      const svg = render('IMG_0310', { hour, min: 0, laneColor: '#38BDF8' });
      return {
        stem: `그림을 보고 ${U.josa(name, '이/가')} 토요일마다 몇 시에 수영을 하는지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(hour),
        solution: `시계가 ${hour}시를 가리키므로 ${hour}시에 수영을 합니다.`,
        svg,
        params: { name, hour },
      };
    }),

    // 22. 1-2_5단원_기본2_Q04 (하 -> 2) IMG_0311
    def('1-2_5단원_기본2_Q04', 2, (rng) => {
      const h = rng.pick([4, 5, 7, 8]);
      const labels = ['㉠', '㉡', '㉢'];
      const opts = rng.shuffle([
        { hour: h, min: 30, ok: true },
        { hour: h, min: 0, ok: false },
        { hour: 12, min: 35, ok: false },
      ]);
      const ans = labels[opts.findIndex(o => o.ok)];
      const svg = render('IMG_0311', { clocks: opts.map(({ hour, min }) => ({ hour, min })), borderColor: '#70C143' });
      return {
        stem: `왼쪽부터 ㉠, ㉡, ㉢ 시계 중 ${h}시 30분을 나타내는 시계의 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `${h}시 30분을 나타내는 시계는 ${ans}입니다.`,
        svg,
        params: { h, ans },
      };
    }),

    // 23. 1-2_5단원_기본2_Q05 (중 -> 5) IMG_0299
    def('1-2_5단원_기본2_Q05', 5, (rng) => {
      const h1 = rng.pick([2, 4, 6, 8, 10]);
      const h2 = rng.pick([1, 3, 5, 7, 9, 11]);
      const s1 = render('IMG_0299', { hour: h1, min: 30, borderColor: '#70C143' });
      const s2 = render('IMG_0299', { hour: h2, min: 30, borderColor: '#38BDF8' });
      const svg = U.combineSvgs([s1, s2], { cols: 2, cellW: 165, cellH: 165, labels: ['(1)', '(2)'] });
      const ans = `${h1}시 30분, ${h2}시 30분`;
      const ch = U.buildChoices(ans, [
        `${h1}시, ${h2}시 30분`,
        `${h1}시 30분, ${h2}시`,
        `${h1 + 1}시 30분, ${h2}시 30분`,
        `${h1}시 30분, ${h2 + 1}시 30분`,
      ], rng);
      return {
        stem: `두 시계가 나타내는 시각을 (1), (2) 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1)은 ${h1}시 30분, (2)는 ${h2}시 30분입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { h1, h2 },
      };
    }),

    // 24. 1-2_5단원_기본2_Q06 (상 -> 7) IMG_0296 + IMG_0299
    def('1-2_5단원_기본2_Q06', 7, (rng) => {
      const [n1, n2] = rng.sample(U.NAMES, 2);
      const t1 = rng.pick([{ h: 7, m: 0 }, { h: 7, m: 30 }, { h: 8, m: 0 }]);
      const t2 = rng.pick([{ h: 6, m: 30 }, { h: 7, m: 0 }, { h: 7, m: 30 }, { h: 8, m: 30 }].filter(t => t.h !== t1.h || t.m !== t1.m));
      const s1 = render('IMG_0296', { hour: t1.h, min: t1.m, borderColor: '#70C143' });
      const s2 = render('IMG_0299', { hour: t2.h, min: t2.m, borderColor: '#38BDF8' });
      const svg = U.combineSvgs([s1, s2], { cols: 2, cellW: 165, cellH: 165, labels: [n1, n2] });
      const v1 = t1.h * 60 + t1.m, v2 = t2.h * 60 + t2.m;
      const winner = v1 < v2 ? n1 : n2;
      const fmt = t => t.m === 0 ? `${t.h}시` : `${t.h}시 30분`;
      return {
        stem: `${U.josa(n1, '과/와')} ${U.josa(n2, '이/가')} 아침에 일어난 시각입니다. 더 먼저 일어난 어린이는 누구인지 이름을 쓰세요.`,
        answerType: 'short',
        answer: winner,
        solution: `${U.josa(n1, '은/는')} ${fmt(t1)}, ${U.josa(n2, '은/는')} ${fmt(t2)}에 일어났으므로 더 먼저 일어난 어린이는 ${winner}입니다.`,
        svg,
        params: { n1, n2, t1, t2, winner },
      };
    }),

    // 25. 1-2_5단원_기본2_Q07 (중 -> 5) IMG_0312
    def('1-2_5단원_기본2_Q07', 5, (rng) => {
      const name = rng.pick(U.NAMES);
      const h = rng.pick([3, 5, 7, 9]);
      const labels = ['㉠', '㉡', '㉢'];
      const opts = rng.shuffle([
        { hour: h, min: 30, ok: true },
        { hour: h + 2 <= 12 ? h + 2 : 2, min: 0, ok: false },
        { hour: 6, min: 15, ok: false },
      ]);
      const ans = labels[opts.findIndex(o => o.ok)];
      const svg = render('IMG_0312', { clocks: opts.map(({ hour, min }) => ({ hour, min })), borderColor: '#70C143' });
      return {
        stem: `${U.josa(name, '은/는')} ${h}시 30분에 공부를 시작하기로 했습니다. 왼쪽부터 ㉠, ㉡, ㉢ 중 시각을 바르게 나타낸 시계의 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `${h}시 30분을 바르게 나타낸 시계는 ${ans}입니다.`,
        svg,
        params: { name, h, ans },
      };
    }),

    // 26. 1-2_5단원_기본2_Q08 (하 -> 2) IMG_0313 (A_테마교체: 배/딸기)
    def('1-2_5단원_기본2_Q08', 2, (rng) => {
      const order = rng.bool() ? ['pear', 'strawberry'] : ['strawberry', 'pear'];
      const map = { pear: '배', strawberry: '딸기' };
      const svg = render('IMG_0313', { items: order });
      const a = map[order[0]], b = map[order[1]];
      const ans = `${a} - ${b} - ${a}`;
      const ch = U.buildChoices(ans, [
        `${b} - ${a} - ${b}`,
        `${a} - ${a} - ${b}`,
        `${b} - ${b} - ${a}`,
        `${a} - ${b} - ${b}`,
      ], rng);
      return {
        stem: `그림의 두 과일이 왼쪽부터 번갈아 놓여 있습니다. 처음 세 개의 순서를 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a}와 ${b}가 번갈아 놓여 있으므로 처음 세 개는 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { order },
      };
    }),

    // 27. 1-2_5단원_기본2_Q09 (상 -> 7) IMG_0314 (A_테마교체: 티셔츠/바지/양말)
    def('1-2_5단원_기본2_Q09', 7, (rng) => {
      const order = rng.shuffle(['tshirt', 'pants', 'socks']);
      const map = { tshirt: '티셔츠', pants: '바지', socks: '양말' };
      const svg = render('IMG_0314', { items: order });
      const ans = `${map[order[1]]}, ${map[order[2]]}`;
      const ch = U.buildChoices(ans, [
        `${map[order[0]]}, ${map[order[1]]}`,
        `${map[order[2]]}, ${map[order[0]]}`,
        `${map[order[1]]}, ${map[order[0]]}`,
        `${map[order[2]]}, ${map[order[1]]}`,
      ], rng);
      return {
        stem: `그림의 세 옷이 왼쪽 순서대로 반복될 때, 5번째와 6번째에 올 것을 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${map[order[0]]}-${map[order[1]]}-${map[order[2]]}이 반복되므로 5번째는 ${map[order[1]]}, 6번째는 ${map[order[2]]}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { order },
      };
    }),

    // 28. 1-2_5단원_기본2_Q10 (중 -> 4)
    def('1-2_5단원_기본2_Q10', 4, (rng) => {
      const shapes = rng.shuffle(['■', '●', '▲']);
      const seq = [shapes[0], shapes[1], shapes[2], shapes[0], shapes[1], shapes[2], '□', shapes[1]];
      return {
        stem: `규칙에 따라 □ 안에 알맞은 모양 기호('■', '●', '▲' 중 하나)를 쓰세요.\n[ ${seq.join('  ')} ]`,
        answerType: 'short',
        answer: shapes[0],
        solution: `${shapes.join('-')}이 반복되므로 □ 안에 들어갈 모양은 ${shapes[0]}입니다.`,
        params: { shapes },
      };
    }),

    // 29. 1-2_5단원_기본2_Q11 (중 -> 5) IMG_0315
    def('1-2_5단원_기본2_Q11', 5, (rng) => {
      const order = rng.bool() ? ['star', 'sun'] : ['sun', 'star'];
      const svg = render('IMG_0315', { items: order });
      const syms = rng.bool() ? ['?', '!'] : ['○', '△'];
      return {
        stem: `그림의 규칙을 기호로 나타내었습니다. 빈칸(□)에 알맞은 기호를 쓰세요.\n[ ${syms[0]}  ${syms[1]}  ${syms[0]}  ${syms[1]}  □  ${syms[1]} ]`,
        answerType: 'short',
        answer: syms[0],
        solution: `${syms[0]}와 ${syms[1]}가 번갈아 반복되므로 □ 안에 들어갈 기호는 ${syms[0]}입니다.`,
        svg,
        params: { order, syms },
      };
    }),

    // 30. 1-2_5단원_기본2_Q12 (중 -> 6) IMG_0316 (A_테마교체)
    def('1-2_5단원_기본2_Q12', 6, (rng) => {
      const items = rng.pick([['duck', 'turtle'], ['cat', 'frog']]);
      const svg = render('IMG_0316', { items });
      const a = rng.int(1, 4), b = rng.int(5, 9);
      const ans = `${a}, ${a}, ${b}`;
      const ch = U.buildChoices(ans, [
        `${a}, ${b}, ${a}`, `${b}, ${a}, ${a}`, `${b}, ${b}, ${a}`, `${a}, ${b}, ${b}`,
      ], rng);
      return {
        stem: `그림의 규칙을 수 ${a}, ${b}로 나타내었습니다. 빈칸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n[ ${a} - ${a} - ${b} - ${a} - ${a} - ${b} - ㉠ - ㉡ - ㉢ ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a}, ${a}, ${b}가 반복되므로 ㉠, ㉡, ㉢은 차례로 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { items, a, b },
      };
    }),

    // 31. 1-2_5단원_기본2_Q13 (중 -> 5)
    def('1-2_5단원_기본2_Q13', 5, (rng) => {
      const words = rng.pick([['쿵', '짝'], ['똑', '딱'], ['하나', '둘']]);
      const ans = `${words[0]}, ${words[0]}, ${words[1]}`;
      const ch = U.buildChoices(ans, [
        `${words[0]}, ${words[1]}, ${words[0]}`,
        `${words[1]}, ${words[0]}, ${words[0]}`,
        `${words[1]}, ${words[1]}, ${words[0]}`,
        `${words[0]}, ${words[1]}, ${words[1]}`,
      ], rng);
      return {
        stem: `소리의 규칙에 따라 ㉠, ㉡, ㉢에 알맞은 말을 차례로 바르게 나타낸 것은 어느 것인가요?\n[ ${words[0]} - ${words[0]} - ${words[1]} - ${words[0]} - ${words[0]} - ${words[1]} - ㉠ - ㉡ - ㉢ ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `'${words[0]}-${words[0]}-${words[1]}'이 반복되므로 ㉠, ㉡, ㉢은 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { words },
      };
    }),

    // 32. 1-2_5단원_기본2_Q15 (중 -> 5)
    def('1-2_5단원_기본2_Q15', 5, (rng) => {
      const start = rng.pick([42, 46, 50, 54]);
      const step = rng.pick([3, 4]);
      const seq = Array.from({ length: 7 }, (_, i) => start - i * step);
      const ans = seq[3];
      const ch = U.buildChoices(String(ans), [ans - 2, ans - 1, ans + 1, ans + 2].map(String), rng);
      return {
        stem: `규칙에 따라 □ 안에 알맞은 수를 찾아보세요.\n[ ${seq[0]} - ${seq[1]} - ${seq[2]} - □ - ${seq[4]} - ${seq[5]} - ${seq[6]} ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${start}부터 ${step}씩 작아지는 규칙이므로 ${seq[2]} - ${step} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { start, step, ans },
      };
    }),

    // 33. 1-2_5단원_기본2_Q16 (중 -> 4)
    def('1-2_5단원_기본2_Q16', 4, (rng) => {
      const step = rng.pick([2, 3]);
      const start = step;
      const seq = Array.from({ length: 10 }, (_, i) => start + i * step);
      const ans = `${seq[3]}, ${seq[5]}, ${seq[8]}`;
      const ch = U.buildChoices(ans, [
        `${seq[3] + 1}, ${seq[5]}, ${seq[8]}`,
        `${seq[3]}, ${seq[5] + 1}, ${seq[8]}`,
        `${seq[3]}, ${seq[5]}, ${seq[8] - 1}`,
        `${seq[3] - 1}, ${seq[5]}, ${seq[8]}`,
      ], rng);
      return {
        stem: `규칙에 따라 ㉠, ㉡, ㉢에 알맞은 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n[ ${seq[0]} - ${seq[1]} - ${seq[2]} - ㉠ - ${seq[4]} - ㉡ - ${seq[6]} - ${seq[7]} - ㉢ - ${seq[9]} ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${step}씩 커지는 규칙이므로 ㉠=${seq[3]}, ㉡=${seq[5]}, ㉢=${seq[8]}입니다. 정답은 ${ch.answer}입니다.`,
        params: { step, ans },
      };
    }),

    // 34. 1-2_5단원_기본2_Q17 (상 -> 9) 서술형->단답
    def('1-2_5단원_기본2_Q17', 9, (rng) => {
      const start = rng.int(11, 25);
      const step = rng.pick([4, 5]);
      const g1 = start + step * 2;
      const g2 = start + step * 4;
      const ans = g1 + g2;
      return {
        stem: `${start}부터 시작하여 ${step}씩 커지는 규칙으로 수를 쓸 때, 3번째 수(㉠)와 5번째 수(㉡)의 합을 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `수는 ${start}, ${start + step}, ${g1}, ${start + step * 3}, ${g2}이므로 ㉠=${g1}, ㉡=${g2}이고 합은 ${g1} + ${g2} = ${ans}입니다.`,
        params: { start, step, g1, g2, ans },
      };
    }),

    // 35. 1-2_5단원_기본2_Q18 (하 -> 3)
    def('1-2_5단원_기본2_Q18', 3, (rng) => {
      const base = rng.int(42, 65);
      const ans = base + 1;
      const ch = U.buildChoices(String(ans), [ans + 1, ans + 2, ans + 10, ans - 2].map(String), rng);
      return {
        stem: `100까지의 수 배열표에서 ${base}의 바로 오른쪽 칸에 있는 수는 얼마인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `수 배열표에서 오른쪽으로 한 칸 가면 1씩 커지므로 ${base} + 1 = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { base, ans },
      };
    }),

    // 36. 1-2_5단원_기본2_Q19 (중 -> 6)
    def('1-2_5단원_기본2_Q19', 6, (rng) => {
      const start = rng.int(42, 58);
      const step = 8;
      const a1 = start + step, a2 = start + step * 2, a3 = start + step * 3;
      const ans = `${a1}, ${a2}, ${a3}`;
      const ch = U.buildChoices(ans, [
        `${a1 + 1}, ${a2}, ${a3}`,
        `${a1}, ${a2 + 2}, ${a3}`,
        `${a1}, ${a2}, ${a3 + 2}`,
        `${a1 - 1}, ${a2 - 1}, ${a3 - 1}`,
      ], rng);
      return {
        stem: `수 배열표에서 ${start}부터 시작하여 ${step}씩 커지는 규칙으로 빈칸 3개를 채울 때, 알맞은 수를 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${start}부터 ${step}씩 커지면 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { start, step, ans },
      };
    }),

    // 37. 1-2_5단원_기본2_Q20 (중 -> 6)
    def('1-2_5단원_기본2_Q20', 6, (rng) => {
      const step = rng.pick([6, 7, 8, 9]);
      const start = rng.int(35, 55);
      const seq = [start, start + step, start + step * 2];
      return {
        stem: `수 배열표의 대각선(↙) 방향 수 [ ${seq.join(' - ')} ]은 ${start}부터 시작하여 몇씩 커지는지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(step),
        solution: `${seq[1]} - ${seq[0]} = ${step}이므로 ${step}씩 커지는 규칙입니다.`,
        params: { start, step },
      };
    }),

    // 38. 1-2_5단원_기본3_Q01 (하 -> 1) IMG_0317
    def('1-2_5단원_기본3_Q01', 1, (rng) => {
      const hour = rng.int(1, 11);
      const svg = render('IMG_0317', { hour, min: 0, borderColor: '#70C143' });
      const ans = `${hour}, 12, ${hour}`;
      const ch = U.buildChoices(ans, [
        `12, ${hour}, ${hour}`,
        `${hour}, 6, ${hour}`,
        `${hour + 1}, 12, ${hour + 1}`,
        `${hour}, 12, 12`,
      ], rng);
      return {
        stem: `시계를 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n[ 짧은바늘이 ㉠, 긴바늘이 ㉡을 가리키므로 ㉢시입니다. ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `짧은바늘이 ${hour}, 긴바늘이 12를 가리키므로 ${hour}시입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { hour },
      };
    }),

    // 39. 1-2_5단원_기본3_Q02 (중 -> 5) IMG_0318
    def('1-2_5단원_기본3_Q02', 5, (rng) => {
      const h = rng.pick([4, 6, 9, 10]);
      const firstGood = rng.bool();
      const good = { hour: h, min: 30 };
      const bad = { hourDeg: 180, minDeg: 90 };
      const svg = render('IMG_0318', { clocks: firstGood ? [good, bad] : [bad, good], borderColor: '#70C143' });
      const ans = firstGood ? '㉠' : '㉡';
      return {
        stem: `왼쪽 시계를 ㉠, 오른쪽 시계를 ㉡이라고 할 때, ${h}시 30분을 바르게 나타낸 시계의 기호를 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `짧은바늘이 ${h}와 ${h + 1} 사이, 긴바늘이 6을 가리키는 시계는 ${ans}입니다.`,
        svg,
        params: { h, ans },
      };
    }),

    // 40. 1-2_5단원_기본3_Q03 (중 -> 6) IMG_0319
    def('1-2_5단원_기본3_Q03', 6, (rng) => {
      const [n1, n2, n3] = rng.sample(U.NAMES, 3);
      const baseH = rng.pick([6, 7, 8]);
      const svg = render('IMG_0319', {
        left: { hour: baseH, min: 30 },
        center: `${baseH + 1}:00`,
        right: { hour: baseH + 1, min: 30 },
        borderColor: '#70C143',
      });
      const ans = `${n1}, ${n2}, ${n3}`;
      const ch = U.buildChoices(ans, [
        `${n1}, ${n3}, ${n2}`,
        `${n2}, ${n1}, ${n3}`,
        `${n3}, ${n2}, ${n1}`,
        `${n2}, ${n3}, ${n1}`,
      ], rng);
      return {
        stem: `왼쪽부터 차례로 ${n1}, ${n2}, ${U.josa(n3, '이/가')} 일어난 시각입니다. 가장 먼저 일어난 어린이부터 차례로 이름을 바르게 나열한 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${n1}(${baseH}시 30분), ${n2}(${baseH + 1}시), ${n3}(${baseH + 1}시 30분)이므로 차례로 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { n1, n2, n3, baseH },
      };
    }),

    // 41. 1-2_5단원_기본3_Q04 (하 -> 2) IMG_0320
    def('1-2_5단원_기본3_Q04', 2, (rng) => {
      const order = rng.shuffle(['box3d', 'cylinder3d', 'sphere3d']);
      const map = { box3d: '상자', cylinder3d: '둥근기둥', sphere3d: '공' };
      const svg = render('IMG_0320', { items: order });
      const ans = `${map[order[0]]} - ${map[order[1]]} - ${map[order[2]]}`;
      const ch = U.buildChoices(ans, [
        `${map[order[0]]} - ${map[order[2]]} - ${map[order[1]]}`,
        `${map[order[1]]} - ${map[order[0]]} - ${map[order[2]]}`,
        `${map[order[2]]} - ${map[order[1]]} - ${map[order[0]]}`,
        `${map[order[0]]} - ${map[order[0]]} - ${map[order[1]]}`,
      ], rng);
      return {
        stem: `그림의 세 입체 모양이 반복될 때, 반복되는 규칙을 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${ans} 순서로 반복됩니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { order },
      };
    }),

    // 42. 1-2_5단원_기본3_Q05 (중 -> 4)
    def('1-2_5단원_기본3_Q05', 4, (rng) => {
      const pair = rng.pick([['⇧', '⇦'], ['⇨', '⇩'], ['▲', '●']]);
      const ans = `${pair[0]}, ${pair[0]}`;
      const ch = U.buildChoices(ans, [
        `${pair[0]}, ${pair[1]}`,
        `${pair[1]}, ${pair[0]}`,
        `${pair[1]}, ${pair[1]}`,
        `${pair[0]}, ★`,
      ], rng);
      return {
        stem: `규칙에 따라 ㉠과 ㉡에 알맞은 그림을 차례로 바르게 나타낸 것은 어느 것인가요?\n[ ${pair[0]}  ${pair[1]}  ${pair[0]}  ${pair[1]}  ㉠  ${pair[1]}  ㉡  ${pair[1]} ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${pair[0]}와 ${pair[1]}가 번갈아 반복되므로 ㉠과 ㉡ 모두 ${pair[0]}입니다. 정답은 ${ch.answer}입니다.`,
        params: { pair },
      };
    }),

    // 43. 1-2_5단원_기본3_Q06 (중 -> 5) IMG_0321 (A_테마교체: 지우개/자/크레파스)
    def('1-2_5단원_기본3_Q06', 5, (rng) => {
      const order = rng.shuffle(['eraser', 'ruler', 'crayon']);
      const svg = render('IMG_0321', { items: order });
      const syms = rng.shuffle(['♡', '☆', '□']);
      const ans = `${syms[0]}, ${syms[1]}`;
      const ch = U.buildChoices(ans, [
        `${syms[0]}, ${syms[2]}`,
        `${syms[1]}, ${syms[2]}`,
        `${syms[2]}, ${syms[0]}`,
        `${syms[1]}, ${syms[0]}`,
      ], rng);
      return {
        stem: `그림의 세 학용품을 차례로 ${syms[0]}, ${syms[1]}, ${syms[2]}로 바꾸어 반복할 때, 4번째와 5번째에 올 기호를 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${syms.join('-')}이 반복되므로 4번째는 ${syms[0]}, 5번째는 ${syms[1]}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { order, syms },
      };
    }),

    // 44. 1-2_5단원_기본3_Q07 (상 -> 8) IMG_0322 (B_기하단순화: 가위/바위/보)
    def('1-2_5단원_기본3_Q07', 8, (rng) => {
      const order = rng.shuffle(['hand_rock', 'hand_paper', 'hand_scissors']);
      const svg = render('IMG_0322', { items: order });
      const nums = rng.shuffle([1, 2, 3]);
      const askIdx = rng.pick([6, 7, 8]); // 1-indexed: 7th, 8th, 9th
      const ans = nums[askIdx % 3];
      return {
        stem: `그림의 세 손 모양을 차례로 ${nums[0]}, ${nums[1]}, ${nums[2]}로 나타내어 반복할 때, ${askIdx + 1}번째에 오는 수를 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `${nums.join('-')}이 반복되므로 ${askIdx + 1}번째 수는 ${ans}입니다.`,
        svg,
        params: { order, nums, askIdx, ans },
      };
    }),

    // 45. 1-2_5단원_기본3_Q08 (중 -> 4)
    def('1-2_5단원_기본3_Q08', 4, (rng) => {
      const step = rng.int(4, 9);
      const seq = [1, 2, 3, 4, 5].map(i => i * step);
      return {
        stem: `수 배열을 보고 □ 안에 알맞은 수를 쓰세요.\n[ ${seq.join(' - ')} ]\n${step}부터 시작하여 □씩 커집니다.`,
        answerType: 'short',
        answer: String(step),
        solution: `${seq[1]} - ${seq[0]} = ${step}이므로 ${step}씩 커집니다.`,
        params: { step },
      };
    }),

    // 46. 1-2_5단원_기본3_Q09 (중 -> 5)
    def('1-2_5단원_기본3_Q09', 5, (rng) => {
      const start = rng.int(38, 55);
      const step = rng.pick([3, 4]);
      const seq = [start, start - step, start - step * 2, start - step * 3, start - step * 4];
      const ans = seq[3];
      const ch = U.buildChoices(String(ans), [ans - 2, ans - 1, ans + 1, ans + 2].map(String), rng);
      return {
        stem: `${start}부터 시작하여 ${step}씩 작아지는 규칙으로 수를 늘어놓을 때, ㉠에 알맞은 수는 얼마인가요?\n[ ${seq[0]} - ${seq[1]} - ${seq[2]} - ㉠ - ${seq[4]} ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${seq[2]} - ${step} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { start, step, ans },
      };
    }),

    // 47. 1-2_5단원_기본3_Q10 (중 -> 6)
    def('1-2_5단원_기본3_Q10', 6, (rng) => {
      const step = rng.pick([10, 11]);
      const start = rng.int(31, 45);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      const firstGood = rng.bool();
      const good = `${start}부터 시작하여 ${step}씩 커집니다.`;
      const bad = `${start}부터 시작하여 ${step - 1}씩 커집니다.`;
      const ans = firstGood ? '㉠' : '㉡';
      return {
        stem: `수 배열표에서 색칠한 수 [ ${seq.join(', ')} ]의 규칙을 바르게 설명한 기호를 쓰세요.\n㉠ ${firstGood ? good : bad}\n㉡ ${firstGood ? bad : good}`,
        answerType: 'short',
        answer: ans,
        solution: `${seq[1]} - ${seq[0]} = ${step}이므로 바르게 설명한 것은 ${ans}입니다.`,
        params: { start, step, ans },
      };
    }),

    // 48. 1-2_5단원_기본4_Q02 (하 -> 2) IMG_0323
    def('1-2_5단원_기본4_Q02', 2, (rng) => {
      const name = rng.pick(U.NAMES);
      const hour = rng.pick([2, 3, 4, 5, 7]);
      const svg = render('IMG_0323', { hour, min: 30, borderColor: '#70C143' });
      const ans = `${hour}시 30분`;
      const ch = U.buildChoices(ans, [`${hour}시`, `${hour + 1}시 30분`, `${hour - 1}시 30분`, `${hour + 1}시`], rng);
      return {
        stem: `시계를 보고 ${U.josa(name, '이/가')} 축구를 한 시각을 고르세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `시계가 ${ans}을 가리키므로 정답은 ${ch.answer}입니다.`,
        svg,
        params: { name, hour },
      };
    }),

    // 49. 1-2_5단원_기본4_Q03 (중 -> 4)
    def('1-2_5단원_기본4_Q03', 4, (rng) => {
      const h = rng.int(2, 10);
      const firstGood = rng.bool();
      const good = `긴바늘은 6을 가리킵니다.`;
      const bad = `짧은바늘은 정확히 ${U.josa(h, '을/를')} 가리킵니다.`;
      const ans = firstGood ? '㉠' : '㉡';
      return {
        stem: `${h}시 30분에 대해 바르게 이야기한 쪽의 기호를 쓰세요.\n㉠ ${firstGood ? good : bad}\n㉡ ${firstGood ? bad : good}`,
        answerType: 'short',
        answer: ans,
        solution: `${h}시 30분은 짧은바늘이 ${h}와 ${h + 1} 사이에 있고 긴바늘이 6을 가리킵니다. 따라서 정답은 ${ans}입니다.`,
        params: { h, ans },
      };
    }),

    // 50. 1-2_5단원_기본4_Q04 (중 -> 6) IMG_0324 + IMG_0325 (C_동형오리지널)
    def('1-2_5단원_기본4_Q04', 6, (rng) => {
      const [n1, n2] = rng.sample(['준호', '수아', '시우', '서윤', '민준', '하윤'], 2);
      const mode = rng.bool();
      const stones = mode ? ['W', 'B', 'W', 'B', 'W', 'B', 'W', 'B'] : ['W', 'W', 'B', 'W', 'W', 'B', 'W', 'W'];
      const goodMsg = mode ? '흰색과 검은색\n바둑돌이 1개씩\n반복돼' : '흰색 바둑돌 2개와\n검은색 1개가\n반복돼';
      const badMsg = mode ? '흰색 바둑돌 2개와\n검은색 1개가\n반복돼' : '흰색과 검은색\n바둑돌이 1개씩\n반복돼';
      const leftGood = rng.bool();
      const s1 = render('IMG_0324', { stones });
      const s2 = render('IMG_0325', {
        left: { name: n1, style: 'boy', shirt: '#EF4444', text: leftGood ? goodMsg : badMsg },
        right: { name: n2, style: 'girl', shirt: '#3B82F6', text: leftGood ? badMsg : goodMsg },
      });
      const svg = U.combineSvgs([s1, s2], { cols: 1, cellW: 360, cellH: 145 });
      const ans = leftGood ? n1 : n2;
      return {
        stem: `바둑돌의 규칙을 알맞게 말한 사람을 찾아 이름을 쓰세요.`,
        answerType: 'short',
        answer: ans,
        solution: `바둑돌은 ${mode ? '흰색 1개, 검은색 1개가 반복' : '흰색 2개, 검은색 1개가 반복'}되므로 옳게 말한 사람은 ${ans}입니다.`,
        svg,
        params: { mode, ans },
      };
    }),

    // 51. 1-2_5단원_기본4_Q05 (중 -> 6) IMG_0326
    def('1-2_5단원_기본4_Q05', 6, (rng) => {
      const startH = rng.pick([2, 3, 4, 5, 6]);
      const startM = rng.pick([0, 30]);
      const add30 = (h, m, steps) => {
        const tot = h * 60 + m + steps * 30;
        const nh = Math.floor(tot / 60);
        const nm = tot % 60;
        return { hour: nh, min: nm };
      };
      const c0 = add30(startH, startM, 0);
      const c1 = add30(startH, startM, 1);
      const c2 = add30(startH, startM, 2);
      const c3 = add30(startH, startM, 3);
      const svg = render('IMG_0326', { clocks: [c0, c1, { showHands: false }, c3], borderColor: '#F58220' });
      const fmt = t => t.min === 0 ? `${t.hour}시` : `${t.hour}시 30분`;
      const ans = fmt(c2);
      const ch = U.buildChoices(ans, [fmt(c0), fmt(c1), fmt(c3), fmt(add30(startH, startM, 4))], rng);
      return {
        stem: `시계의 시각이 일정한 규칙으로 변할 때, 빈 시계에 알맞은 시각은 어느 것일까요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `30분씩 늦어지는 규칙이므로 빈 시계에 알맞은 시각은 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { c0, c1, c2, c3 },
      };
    }),

    // 52. 1-2_5단원_기본4_Q06 (하 -> 3) IMG_0327 (A_테마교체)
    def('1-2_5단원_기본4_Q06', 3, (rng) => {
      const items = rng.pick([['paddle', 'pingpong'], ['basketball', 'tennisball']]);
      const svg = render('IMG_0327', { items });
      const pat = rng.bool();
      const seq = pat ? '○ □ □ ○ □' : '□ ○ ○ □ ○';
      const ans = pat ? '□' : '○';
      return {
        stem: `그림의 규칙을 모양으로 나타내었습니다. 마지막 빈칸에 알맞은 모양 기호('○' 또는 '□')를 쓰세요.\n[ ${seq}  (   ) ]`,
        answerType: 'short',
        answer: ans,
        solution: `${pat ? '○ □ □' : '□ ○ ○'}이 반복되므로 마지막 빈칸에는 ${ans}가 들어갑니다.`,
        svg,
        params: { items, pat, ans },
      };
    }),

    // 53. 1-2_5단원_기본4_Q07 (중 -> 5) IMG_0328
    def('1-2_5단원_기본4_Q07', 5, (rng) => {
      const dice = rng.pick([[1, 3, 5], [2, 4, 6], [1, 2, 4], [2, 3, 5]]);
      const svg = render('IMG_0328', { dice });
      const ans = dice[2];
      const ch = U.buildChoices(String(ans), [1, 2, 3, 4, 5, 6].filter(v => v !== ans).map(String), rng);
      return {
        stem: `주사위 눈의 수가 그림과 같은 규칙으로 반복될 때, 6번째 빈 곳에 알맞은 수는 얼마인가요?\n[ ${dice[0]} - ${dice[1]} - ${dice[2]} - ${dice[0]} - ${dice[1]} - □ ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${dice.join('-')}가 반복되므로 6번째 수는 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { dice, ans },
      };
    }),

    // 54. 1-2_5단원_기본4_Q08 (중 -> 5)
    def('1-2_5단원_기본4_Q08', 5, (rng) => {
      const start = rng.int(21, 45);
      const step = rng.pick([4, 5, 6]);
      const seq = [0, 1, 2, 3, 4].map(i => start + i * step);
      const ans = `${start}, 커집니다`;
      const ch = U.buildChoices(ans, [
        `${start}, 작아집니다`,
        `${seq[1]}, 커집니다`,
        `${seq[4]}, 커집니다`,
        `${seq[4]}, 작아집니다`,
      ], rng);
      return {
        stem: `수 배열을 보고 ㉠과 ㉡에 알맞은 것을 차례로 바르게 나타낸 것은 어느 것인가요?\n[ ${seq.join(' - ')} ]\n( ㉠ )부터 시작하여 ${step}씩 ( ㉡ ).`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${start}부터 시작하여 ${step}씩 커집니다. 정답은 ${ch.answer}입니다.`,
        params: { start, step },
      };
    }),

    // 55. 1-2_5단원_기본4_Q09 (중 -> 5)
    def('1-2_5단원_기본4_Q09', 5, (rng) => {
      const a = rng.int(2, 5), b = rng.int(6, 9);
      const firstRepeat = rng.bool();
      const rep = `${a} - ${b} - ${a} - ${b} - ${a} - ${b}`;
      const inc = `15 - 18 - 21 - 24 - 27 - 30`;
      const ans = firstRepeat ? '㉠' : '㉡';
      return {
        stem: `일정한 수가 반복되는 규칙에 따라 늘어놓은 것을 찾아 기호를 쓰세요.\n㉠ ${firstRepeat ? rep : inc}\n㉡ ${firstRepeat ? inc : rep}`,
        answerType: 'short',
        answer: ans,
        solution: `${rep}은 ${a}와 ${b}가 반복되는 규칙입니다. 정답은 ${ans}입니다.`,
        params: { a, b, ans },
      };
    }),

    // 56. 1-2_5단원_기본4_Q10 (상 -> 9) IMG_0329
    def('1-2_5단원_기본4_Q10', 9, (rng) => {
      const r0 = rng.pick([31, 41, 54, 64]);
      const rowStep = rng.pick([8, 10]);
      const rows = [
        [String(r0), String(r0 + 1), String(r0 + 2), '', String(r0 + 4), ''],
        [String(r0 + rowStep), String(r0 + rowStep + 1), '', String(r0 + rowStep + 3), String(r0 + rowStep + 4), String(r0 + rowStep + 5)],
        [String(r0 + rowStep * 2), '', String(r0 + rowStep * 2 + 2), String(r0 + rowStep * 2 + 3), '', '㉠'],
      ];
      const ans = r0 + rowStep * 2 + 5;
      const svg = render('IMG_0329', { rows });
      return {
        stem: `수 배열표의 규칙을 찾아 ㉠에 알맞은 수를 쓰세요.`,
        answerType: 'short',
        answer: String(ans),
        solution: `오른쪽으로 1씩, 아래쪽으로 ${rowStep}씩 커지는 규칙이므로 ㉠ = ${r0 + rowStep * 2 + 3} + 2 = ${ans}입니다.`,
        svg,
        params: { r0, rowStep, ans },
      };
    }),
  ];

  return GENERATORS;
});

;
/* Grade 1 Semester 2 - Unit 6 (덧셈과 뺄셈(3), 받아올림·받아내림) Dynamic Generators (58 items) */
(function (root, factory) {
  const PT = (typeof require === 'function') ? require('./pt_bundle.js') : root.PT_BUNDLE;
  const U = (typeof require === 'function') ? require('./prng_utils.js') : root.PRNG_UTILS;
  const api = factory(PT, U);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.UNIT6_GENERATORS = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (PT, U) {
  'use strict';

  const UNIT = '6단원';
  const render = (id, params) => PT.renderTemplate(id, params);

  function def(sourceId, difficulty, fn) {
    return {
      sourceId,
      unit: UNIT,
      difficulty,
      generate(seed = 1) {
        const rng = U.createRng(seed, sourceId);
        const r = fn(rng);
        return {
          stem: r.stem,
          choices: r.choices || [],
          answer: String(r.answer),
          answerType: r.answerType,
          solution: r.solution,
          svg: r.svg || null,
          difficulty,
          unit: UNIT,
          sourceId,
          params: r.params || {},
        };
      },
    };
  }

  function randCarryAdd(rng) {
    const a = rng.int(4, 9);
    const b = rng.int(11 - a, 9);
    return [a, b];
  }
  function randBorrowSub(rng) {
    const total = rng.int(11, 18);
    const sub = rng.int(total - 9, 9);
    return [total, sub];
  }

  const GENERATORS = [
    // 01. 1-2_6단원_기본1_Q01 (하 -> 1) IMG_0330
    def('1-2_6단원_기본1_Q01', 1, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const sum = a + b, rem = sum - 10;
      const svg = render('IMG_0330', { a, b });
      const ans = `${sum}, ${rem}`;
      const ch = U.buildChoices(ans, [`${sum}, ${rem + 1}`, `${sum - 1}, ${rem}`, `${sum + 1}, ${rem}`, `${sum}, ${rem - 1 > 0 ? rem - 1 : rem + 2}`], rng);
      return {
        stem: `그림을 보고 ${a}와 ${b}를 모은 수(㉠)와 10으로 가르고 남은 수(㉡)를 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${sum}이고, ${sum}은 10과 ${rem}로 가를 수 있습니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { a, b, sum, rem },
      };
    }),

    // 02. 1-2_6단원_기본1_Q02 (중 -> 4)
    def('1-2_6단원_기본1_Q02', 4, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const sum = a + b, rem = sum - 10;
      const ch = U.buildChoices(String(sum), [10, sum - 2, sum - 1, sum + 1].filter(v => v !== sum).map(String), rng);
      return {
        stem: `${a}와 ${b}를 모은 수이면서, 10과 ${rem}로 가를 수 있는 수는 얼마인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${sum}, 10 + ${rem} = ${sum}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, sum, rem },
      };
    }),

    // 03. 1-2_6단원_기본1_Q03 (중 -> 4)
    def('1-2_6단원_기본1_Q03', 4, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const sum = a + b, rem = sum - 10;
      const ans = `${sum}, ${rem}`;
      const ch = U.buildChoices(ans, [`${sum + 1}, ${rem}`, `${sum}, ${rem + 1}`, `${sum - 1}, ${rem}`, `${sum}, ${rem === 1 ? 2 : rem - 1}`], rng);
      return {
        stem: `10을 이용하여 모으기와 가르기를 할 때, ㉠과 ㉡에 알맞은 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n[ ${a}와 ${b}를 모으면 ㉠이고, ㉠은 10과 ㉡으로 가를 수 있습니다. ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${sum}이므로 ㉠=${sum}, ㉡=${rem}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, sum, rem },
      };
    }),

    // 04. 1-2_6단원_기본1_Q04 (하 -> 1) IMG_0331
    def('1-2_6단원_기본1_Q04', 1, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const ans = a + b;
      const svg = render('IMG_0331', { a, b });
      const ch = U.buildChoices(String(ans), [ans - 2, ans - 1, ans + 1, ans + 2].filter(v => v >= 11 && v <= 18).map(String), rng);
      return {
        stem: `그림을 보고 □ 안에 알맞은 수를 찾아보세요.\n${a} + ${b} = □`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { a, b, ans },
      };
    }),

    // 05. 1-2_6단원_기본1_Q05 (중 -> 5)
    def('1-2_6단원_기본1_Q05', 5, (rng) => {
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const sums = rng.sample([11, 12, 13, 14, 15, 16], 4);
      const minS = Math.min(...sums);
      const items = sums.map(s => {
        const a = rng.int(Math.max(2, s - 9), Math.min(9, s - 2));
        return { expr: `${a} + ${s - a}`, s };
      });
      const ans = labels[items.findIndex(x => x.s === minS)];
      return {
        stem: `두 수의 합이 가장 작은 식을 찾아 기호를 쓰세요.\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'short',
        answer: ans,
        solution: `${items.map((x, i) => `${labels[i]}=${x.s}`).join(', ')}이므로 가장 작은 것은 ${ans}(${minS})입니다.`,
        params: { items, ans },
      };
    }),

    // 06. 1-2_6단원_기본1_Q06 (중 -> 4)
    def('1-2_6단원_기본1_Q06', 4, (rng) => {
      const a = rng.int(7, 9);
      const b = rng.int(11 - a, 8);
      const need = 10 - a, rem = b - need, sum = a + b;
      const ans = `${rem}, ${sum}`;
      const ch = U.buildChoices(ans, [`${rem + 1}, ${sum}`, `${rem}, ${sum + 1}`, `${need}, ${sum}`, `${rem}, ${sum - 1}`], rng);
      return {
        stem: `${a} + ${b}를 계산할 때 ${b}를 ${need}과 ㉠으로 가르면 합은 ㉡입니다. ㉠, ㉡에 알맞은 수를 차례로 고르세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${b}를 ${need}과 ${rem}로 가르면 (${a}+${need})+${rem} = 10+${rem} = ${sum}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, need, rem, sum },
      };
    }),

    // 07. 1-2_6단원_기본1_Q07 (중 -> 5)
    def('1-2_6단원_기본1_Q07', 5, (rng) => {
      const a = rng.int(3, 7);
      const b = rng.int(Math.max(11 - a, 7), 9);
      const need = 10 - b;
      const rem = a - need;
      const ch = U.buildChoices(String(need), [1, 2, 3, 4, 5].filter(v => v !== need).map(String), rng);
      return {
        stem: `${a} + ${b}에서 뒤의 수 ${b}를 10으로 만들기 위해 ${a}를 ㉠과 ${rem}으로 갈랐습니다. ㉠에 알맞은 수는 얼마인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${b}와 더해서 10이 되는 수는 ${need}이므로 ㉠ = ${need}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, need, rem },
      };
    }),

    // 08. 1-2_6단원_기본1_Q08 (중 -> 5)
    def('1-2_6단원_기본1_Q08', 5, (rng) => {
      const a = rng.int(5, 8);
      const b = rng.int(11 - a, 6);
      const ans = a + b + 2;
      return {
        stem: `규칙을 보고 □ 안에 알맞은 수를 쓰세요.\n${a} + ${b} = ${a + b}\n${a} + ${b + 1} = ${a + b + 1}\n${a} + ${b + 2} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `더하는 수가 1씩 커지면 합도 1씩 커지므로 ${a} + ${b + 2} = ${ans}입니다.`,
        params: { a, b, ans },
      };
    }),

    // 09. 1-2_6단원_기본1_Q10 (중 -> 5)
    def('1-2_6단원_기본1_Q10', 5, (rng) => {
      const add = rng.int(6, 9);
      const s = rng.int(11 - add, 7);
      const r1 = s + add, r2 = s + 1 + add, r3 = s + 2 + add;
      const ans = `${r2}, ${r3}`;
      const ch = U.buildChoices(ans, [`${r2 + 1}, ${r3}`, `${r2}, ${r3 + 1}`, `${r2 - 1}, ${r3}`, `${r2 + 1}, ${r3 + 2}`], rng);
      return {
        stem: `각 수에 ${add}를 더할 때, 빈 곳에 알맞은 두 수를 차례로 바르게 나타낸 것은 어느 것인가요?\n[ ${s} + ${add} = ${r1},   ${s + 1} + ${add} = ㉠,   ${s + 2} + ${add} = ㉡ ]`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${s + 1}+${add}=${r2}, ${s + 2}+${add}=${r3}입니다. 정답은 ${ch.answer}입니다.`,
        params: { add, s, r2, r3 },
      };
    }),

    // 10. 1-2_6단원_기본1_Q11 (상 -> 7) IMG_0332
    def('1-2_6단원_기본1_Q11', 7, (rng) => {
      const [n1, n2] = rng.sample(['기범', '영수', '민수', '지영', '하윤', '민준'], 2);
      const [a1, b1] = randCarryAdd(rng);
      let [a2, b2] = randCarryAdd(rng);
      if (a1 + b1 === a2 + b2) a2 = a2 < 9 ? a2 + 1 : a2 - 1;
      const s1 = a1 + b1, s2 = a2 + b2;
      const svg = render('IMG_0332', { leftName: n1, leftCards: [a1, b1], rightName: n2, rightCards: [a2, b2] });
      const winner = s1 > s2 ? n1 : n2;
      return {
        stem: `그림에서 두 수 카드의 합이 더 큰 사람은 누구인지 이름을 쓰세요.`,
        answerType: 'short',
        answer: winner,
        solution: `${U.josa(n1, '은/는')} ${a1}+${b1}=${s1}, ${U.josa(n2, '은/는')} ${a2}+${b2}=${s2}이므로 합이 더 큰 사람은 ${winner}입니다.`,
        svg,
        params: { n1, n2, s1, s2, winner },
      };
    }),

    // 11. 1-2_6단원_기본1_Q12 (하 -> 2)
    def('1-2_6단원_기본1_Q12', 2, (rng) => {
      const [total, sub] = randBorrowSub(rng);
      const ans = total - sub;
      const correct = `${total} - ${sub} = ${ans}`;
      const ch = U.buildChoices(correct, [
        `${total} - ${sub - 1} = ${total - sub + 1}`,
        `${total} - ${sub + 1 <= 9 ? sub + 1 : sub - 2} = ${total - (sub + 1 <= 9 ? sub + 1 : sub - 2)}`,
        `${total - 1} - ${sub} = ${total - 1 - sub}`,
        `${total} - ${sub} = ${ans + 1}`,
      ], rng);
      return {
        stem: `동그라미 ${total}개에서 ${sub}개를 덜어낸 것을 바르게 나타낸 뺄셈식은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${total}개에서 ${sub}개를 덜어내면 ${total} - ${sub} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { total, sub, ans },
      };
    }),

    // 12. 1-2_6단원_기본1_Q13 (하 -> 1) IMG_0333
    def('1-2_6단원_기본1_Q13', 1, (rng) => {
      const [total, sub] = randBorrowSub(rng);
      const ans = total - sub;
      const svg = render('IMG_0333', { total, sub });
      const ch = U.buildChoices(String(ans), [ans - 2, ans - 1, ans + 1, ans + 2].filter(v => v >= 2 && v <= 9).map(String), rng);
      return {
        stem: `그림을 보고 □ 안에 알맞은 수를 찾아보세요.\n${total} - ${sub} = □`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${total} - ${sub} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { total, sub, ans },
      };
    }),

    // 13. 1-2_6단원_기본1_Q14 (중 -> 6)
    def('1-2_6단원_기본1_Q14', 6, (rng) => {
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const vals = rng.sample([4, 5, 6, 7, 8, 9], 4);
      const items = vals.map((v, i) => {
        const sub = rng.int(Math.max(4, 11 - v), 9);
        return { label: labels[i], expr: `${v + sub} - ${sub}`, v };
      });
      const order = items.slice().sort((a, b) => b.v - a.v).map(x => x.label);
      const ans = order.join(', ');
      const ch = U.buildChoices(ans, [
        [order[0], order[2], order[1], order[3]].join(', '),
        [order[1], order[0], order[2], order[3]].join(', '),
        [order[0], order[1], order[3], order[2]].join(', '),
        [order[3], order[2], order[1], order[0]].join(', '),
      ], rng);
      return {
        stem: `두 수의 차가 가장 큰 것부터 차례로 기호를 바르게 나열한 것은 어느 것인가요?\n${items.map(x => `${x.label} ${x.expr}`).join('   ')}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${items.map(x => `${x.label}=${x.v}`).join(', ')}이므로 큰 것부터 쓰면 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { items, ans },
      };
    }),

    // 14. 1-2_6단원_기본1_Q15 (하 -> 2)
    def('1-2_6단원_기본1_Q15', 2, (rng) => {
      const [total, sub] = randBorrowSub(rng);
      const ones = total - 10;
      const ans = total - sub;
      const res = `${ones}, ${ans}`;
      const ch = U.buildChoices(res, [`${ones + 1}, ${ans}`, `${ones}, ${ans + 1}`, `${ones}, ${ans - 1}`, `${10 - sub}, ${ans}`], rng);
      return {
        stem: `${total}을 10과 ㉠으로 갈라 ${total} - ${sub} = ㉡을 계산할 때, ㉠과 ㉡에 알맞은 수를 차례로 고르세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${total}은 10과 ${ones}로 가르고, 10 - ${sub} = ${10 - sub}에 ${ones}를 더하면 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { total, sub, ones, ans },
      };
    }),

    // 15. 1-2_6단원_기본1_Q16 (중 -> 4)
    def('1-2_6단원_기본1_Q16', 4, (rng) => {
      const [total, sub] = randBorrowSub(rng);
      const ans = total - sub;
      return {
        stem: `${total}을 10과 ${total - 10}으로 갈라 뺄셈한 값을 쓰세요.\n${total} - ${sub} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `(10 - ${sub}) + ${total - 10} = ${10 - sub} + ${total - 10} = ${ans}입니다.`,
        params: { total, sub, ans },
      };
    }),

    // 16. 1-2_6단원_기본1_Q17 (중 -> 4)
    def('1-2_6단원_기본1_Q17', 4, (rng) => {
      const [t1, s1] = randBorrowSub(rng);
      const [t2, s2] = randBorrowSub(rng);
      const r1 = t1 - s1, r2 = t2 - s2;
      const ans = `${r1}, ${r2}`;
      const ch = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1 - 1}, ${r2}`, `${r1}, ${r2 - 1}`], rng);
      return {
        stem: `두 뺄셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${t1} - ${s1}\n(2) ${t2} - ${s2}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) ${t1}-${s1}=${r1}, (2) ${t2}-${s2}=${r2}입니다. 정답은 ${ch.answer}입니다.`,
        params: { t1, s1, r1, t2, s2, r2 },
      };
    }),

    // 17. 1-2_6단원_기본1_Q18 (중 -> 4)
    def('1-2_6단원_기본1_Q18', 4, (rng) => {
      const target = rng.int(4, 8);
      const sub1 = rng.int(Math.max(4, 11 - target), 9);
      const t1 = target + sub1;
      const sub2 = rng.int(5, 9);
      const t2 = target + 1 + sub2 <= 18 ? target + 1 + sub2 : target - 1 + sub2;
      const firstGood = rng.bool();
      const ans = firstGood ? '㉠' : '㉡';
      return {
        stem: `계산 결과가 ${target}인 식의 기호를 쓰세요.\n㉠ ${firstGood ? `${t1} - ${sub1}` : `${t2} - ${sub2}`}     ㉡ ${firstGood ? `${t2} - ${sub2}` : `${t1} - ${sub1}`}`,
        answerType: 'short',
        answer: ans,
        solution: `${t1} - ${sub1} = ${target}이므로 정답은 ${ans}입니다.`,
        params: { target, t1, sub1, ans },
      };
    }),

    // 18. 1-2_6단원_기본1_Q19 (중 -> 6)
    def('1-2_6단원_기본1_Q19', 6, (rng) => {
      const target = rng.int(5, 8);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const subs = rng.sample([4, 5, 6, 7, 8, 9].filter(s => target + s >= 11 && target + s <= 18), 2);
      const badTarget = target < 8 ? target + 1 : target - 1;
      const bSubs = rng.sample([5, 6, 7, 8, 9].filter(s => badTarget + s >= 11 && badTarget + s <= 18), 2);
      const items = rng.shuffle([
        { expr: `${target + subs[0]} - ${subs[0]}`, ok: true },
        { expr: `${target + subs[1]} - ${subs[1]}`, ok: true },
        { expr: `${badTarget + bSubs[0]} - ${bSubs[0]}`, ok: false },
        { expr: `${badTarget + bSubs[1]} - ${bSubs[1]}`, ok: false },
      ]);
      const gL = items.map((x, i) => x.ok ? labels[i] : null).filter(Boolean);
      const bL = labels.filter(l => !gL.includes(l));
      const ans = gL.join(', ');
      const ch = U.buildChoices(ans, [
        bL.join(', '), `${gL[0]}, ${bL[0]}`, `${gL[1]}, ${bL[1]}`, `${gL[0]}, ${bL[1]}`,
      ], rng);
      return {
        stem: `계산 결과가 ${target}인 뺄셈식을 모두 찾아 바르게 짝지은 것은 어느 것인가요?\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `계산 결과가 ${target}인 식은 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { target, ans },
      };
    }),

    // 19. 1-2_6단원_기본1_Q20 (상 -> 8) 서술형->단답
    def('1-2_6단원_기본1_Q20', 8, (rng) => {
      const [maxV, minV] = randBorrowSub(rng);
      const mids = rng.sample(Array.from({ length: maxV - minV - 1 }, (_, i) => minV + 1 + i), 3);
      const list = rng.shuffle([maxV, minV, ...mids]);
      const ans = maxV - minV;
      return {
        stem: `주어진 수 중에서 가장 큰 수와 가장 작은 수의 차는 얼마인지 수만 쓰세요.\n[ ${list.join('   ')} ]`,
        answerType: 'short',
        answer: String(ans),
        solution: `가장 큰 수는 ${maxV}, 가장 작은 수는 ${minV}이므로 차는 ${maxV} - ${minV} = ${ans}입니다.`,
        params: { list, maxV, minV, ans },
      };
    }),

    // 20. 1-2_6단원_기본2_Q01 (하 -> 1) IMG_0334
    def('1-2_6단원_기본2_Q01', 1, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const sum = a + b, rem = sum - 10;
      const svg = render('IMG_0334', { a, b });
      return {
        stem: `그림에서 ${a}와 ${b}를 모은 수는 10과 몇으로 가를 수 있는지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(rem),
        solution: `${a} + ${b} = ${sum}이고, ${sum}은 10과 ${rem}로 가를 수 있습니다.`,
        svg,
        params: { a, b, sum, rem },
      };
    }),

    // 21. 1-2_6단원_기본2_Q02 (중 -> 4)
    def('1-2_6단원_기본2_Q02', 4, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const sum1 = a + b;
      const total2 = rng.int(12, 18);
      const rem2 = total2 - 10;
      const ans = `${sum1}, ${rem2}`;
      const ch = U.buildChoices(ans, [`${sum1 + 1}, ${rem2}`, `${sum1}, ${rem2 + 1}`, `${sum1 - 1}, ${rem2}`, `${sum1}, ${rem2 - 1}`], rng);
      return {
        stem: `(1) ${a}와 ${b}를 모은 수와 (2) ${total2}를 10과 가른 나머지 수를 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) ${a}+${b}=${sum1}, (2) ${total2}-10=${rem2}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, sum1, total2, rem2 },
      };
    }),

    // 22. 1-2_6단원_기본2_Q03 (중 -> 4) IMG_0335 (A_테마교체: 떡 -> 민트 구슬/별 스티커)
    def('1-2_6단원_기본2_Q03', 4, (rng) => {
      const count = rng.int(12, 17);
      const rem = count - 10;
      const theme = rng.pick([
        { item: 'circleMint', name: '민트 구슬' },
        { item: 'starGold', name: '별 스티커' },
      ]);
      const svg = render('IMG_0335', { count, item: theme.item });
      const ch = U.buildChoices(`${rem}개`, [1, 2, 3, 4, 5, 6, 7].filter(v => v !== rem).map(v => `${v}개`), rng);
      return {
        stem: `${U.josa(theme.name, '이/가')} ${count}개 있습니다. 10칸짜리 상자에 한 칸씩 담고 남은 ${U.josa(theme.name, '은/는')} 몇 개일까요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${count}는 10과 ${rem}로 가를 수 있으므로 상자에 담고 남은 것은 ${rem}개입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { count, rem, item: theme.item },
      };
    }),

    // 23. 1-2_6단원_기본2_Q04 (중 -> 4)
    def('1-2_6단원_기본2_Q04', 4, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const ans = a + b;
      const ch = U.buildChoices(String(ans), [10, ans - 2, ans + 1, ans + 2].filter(v => v !== ans && v >= 10).map(String), rng);
      return {
        stem: `10을 만들어 덧셈을 할 때 □ 안에 알맞은 수는 얼마인가요?\n${a} + ${b} = □`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, ans },
      };
    }),

    // 24. 1-2_6단원_기본2_Q05 (중 -> 5)
    def('1-2_6단원_기본2_Q05', 5, (rng) => {
      const [a1, b1] = randCarryAdd(rng);
      let [a2, b2] = randCarryAdd(rng);
      if (a1 + b1 === a2 + b2) a2 = a2 < 9 ? a2 + 1 : a2 - 1;
      const s1 = a1 + b1, s2 = a2 + b2;
      const ans = s1 > s2 ? '㉠' : '㉡';
      return {
        stem: `두 수의 합이 더 큰 쪽의 기호를 쓰세요.\n㉠ ${a1} + ${b1}     ㉡ ${a2} + ${b2}`,
        answerType: 'short',
        answer: ans,
        solution: `㉠ = ${s1}, ㉡ = ${s2}이므로 더 큰 쪽은 ${ans}입니다.`,
        params: { a1, b1, a2, b2, ans },
      };
    }),

    // 25. 1-2_6단원_기본2_Q06 (중 -> 5)
    def('1-2_6단원_기본2_Q06', 5, (rng) => {
      const a = rng.int(3, 6), b = rng.int(11 - a, 9);
      const need = 10 - b, rem = a - need, sum = a + b;
      const ans = `${rem}, ${sum}`;
      const ch = U.buildChoices(ans, [`${rem + 1}, ${sum}`, `${rem}, ${sum + 1}`, `${need}, ${sum}`, `${rem}, ${sum - 1}`], rng);
      return {
        stem: `${a} + ${b}를 계산할 때 ${a}를 ㉠과 ${need}으로 가르면 합은 ㉡입니다. ㉠과 ㉡을 차례로 고르세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a}를 ${rem}과 ${need}으로 가르면 ${rem} + (${need} + ${b}) = ${rem} + 10 = ${sum}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, need, rem, sum },
      };
    }),

    // 26. 1-2_6단원_기본2_Q07 (중 -> 6)
    def('1-2_6단원_기본2_Q07', 6, (rng) => {
      const a = rng.int(6, 9), b = rng.int(6, 9);
      const sum = a + b;
      const remB = b - (10 - a);
      const remA = a - (10 - b);
      const ans = `${remB}, ${remA}, ${sum}`;
      const ch = U.buildChoices(ans, [
        `${remA}, ${remB}, ${sum}`,
        `${remB}, ${remA}, ${sum + 1}`,
        `${10 - a}, ${10 - b}, ${sum}`,
        `${remB + 1}, ${remA}, ${sum}`,
      ].filter(x => x !== ans), rng);
      return {
        stem: `${a} + ${b}를 두 가지 방법으로 10을 만들어 계산할 때, ㉠(${b}에서 ${10 - a}을 빼고 남은 수), ㉡(${a}에서 ${10 - b}을 빼고 남은 수), ㉢(합)을 차례로 고르세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠=${remB}, ㉡=${remA}, ㉢=${sum}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, remB, remA, sum },
      };
    }),

    // 27. 1-2_6단원_기본2_Q08 (하 -> 2)
    def('1-2_6단원_기본2_Q08', 2, (rng) => {
      const a = rng.int(6, 9), b = rng.int(11 - a, 7);
      const ans = a + b + 1;
      return {
        stem: `규칙을 보고 □ 안에 알맞은 수를 쓰세요.\n${a} + ${b} = ${a + b}\n${a} + ${b + 1} = □\n${a} + ${b + 2} = ${a + b + 2}`,
        answerType: 'short',
        answer: String(ans),
        solution: `${a} + ${b + 1} = ${ans}입니다.`,
        params: { a, b, ans },
      };
    }),

    // 28. 1-2_6단원_기본2_Q09 (중 -> 4)
    def('1-2_6단원_기본2_Q09', 4, (rng) => {
      const [a1, b1] = randCarryAdd(rng);
      const [a2, b2] = randCarryAdd(rng);
      const r1 = a1 + b1, r2 = a2 + b2;
      const ans = `${r1}, ${r2}`;
      const ch = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1 - 1}, ${r2}`, `${r1}, ${r2 - 1}`], rng);
      return {
        stem: `두 덧셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${a1} + ${b1}\n(2) ${a2} + ${b2}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) ${a1}+${b1}=${r1}, (2) ${a2}+${b2}=${r2}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a1, b1, r1, a2, b2, r2 },
      };
    }),

    // 29. 1-2_6단원_기본2_Q10 (상 -> 8) 서술형->단답
    def('1-2_6단원_기본2_Q10', 8, (rng) => {
      const target = rng.int(13, 16);
      const goodCnt = rng.int(1, 3);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const goods = [];
      for (let a = target - 9; a <= 9; a++) {
        if (a >= 2 && target - a <= 9) goods.push(`${a} + ${target - a}`);
      }
      const pickedG = rng.sample(goods, goodCnt);
      const bads = [];
      while (bads.length < 4 - goodCnt) {
        const [x, y] = randCarryAdd(rng);
        if (x + y !== target) bads.push(`${x} + ${y}`);
      }
      const all = rng.shuffle([...pickedG, ...bads]);
      return {
        stem: `합이 ${target}인 덧셈식은 모두 몇 개인지 수만 쓰세요.\n${all.map((e, i) => `${labels[i]} ${e}`).join('   ')}`,
        answerType: 'short',
        answer: String(goodCnt),
        solution: `합이 ${target}인 식은 ${pickedG.join(', ')}로 모두 ${goodCnt}개입니다.`,
        params: { target, all, goodCnt },
      };
    }),

    // 30. 1-2_6단원_기본2_Q11 (중 -> 4)
    def('1-2_6단원_기본2_Q11', 4, (rng) => {
      const name = rng.pick(U.NAMES);
      const [a, b] = randCarryAdd(rng);
      const ans = a + b;
      const ch = U.buildChoices(`${ans}명`, [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `${v}명`), rng);
      return {
        stem: `${name}네 반에서 안경을 쓴 남학생은 ${a}명이고 여학생은 ${b}명입니다. 안경을 쓴 학생은 모두 몇 명인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${ans}이므로 모두 ${ans}명입니다. 정답은 ${ch.answer}입니다.`,
        params: { name, a, b, ans },
      };
    }),

    // 31. 1-2_6단원_기본2_Q12 (하 -> 2) IMG_0336
    def('1-2_6단원_기본2_Q12', 2, (rng) => {
      const [total, sub] = randBorrowSub(rng);
      const ans = total - sub;
      const svg = render('IMG_0336', { total, sub });
      return {
        stem: `그림을 보고 뺄셈을 하여 □ 안에 알맞은 수를 쓰세요.\n${total} - ${sub} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `${total} - ${sub} = ${ans}입니다.`,
        svg,
        params: { total, sub, ans },
      };
    }),

    // 32. 1-2_6단원_기본2_Q13 (하 -> 2) IMG_0337 (A_테마교체)
    def('1-2_6단원_기본2_Q13', 2, (rng) => {
      const ok = rng.int(5, 9);
      const pop = rng.int(Math.max(3, 11 - ok), 8);
      const total = ok + pop;
      const svg = render('IMG_0337', { ok, pop });
      const correct = `${total} - ${pop} = ${ok}`;
      const ch = U.buildChoices(correct, [
        `${total} - ${pop + 1} = ${ok - 1}`,
        `${total} - ${ok} = ${pop}`,
        `${total - 1} - ${pop} = ${ok - 1}`,
        `${total} - ${pop - 1} = ${ok + 1}`,
      ].filter(x => x !== correct), rng);
      return {
        stem: `그림에서 전체 ${total}개 중 터진 ${pop}개를 빼는 알맞은 뺄셈식은 어느 것일까요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체 ${total}개에서 ${pop}개가 터졌으므로 남은 개수는 ${total} - ${pop} = ${ok}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { total, pop, ok },
      };
    }),

    // 33. 1-2_6단원_기본2_Q14 (중 -> 6)
    def('1-2_6단원_기본2_Q14', 6, (rng) => {
      const total = rng.int(12, 16);
      const sub = rng.int(total - 8, 9);
      const ones = total - 10;
      const g1 = sub - ones; // 빼는 수 가르기: ones와 g1
      const g2 = ones;       // total 가르기: 10과 ones
      const ans = g1 === g2 ? '같다' : (g1 > g2 ? '㉠' : '㉡');
      // Avoid tie
      const tSafe = g1 === g2 ? (total < 16 ? total + 1 : total - 1) : total;
      const oSafe = tSafe - 10;
      const sSafe = Math.max(tSafe - 8, Math.min(9, sub));
      const x1 = sSafe - oSafe;
      const x2 = oSafe;
      const finalAns = x1 > x2 ? '㉠' : '㉡';
      return {
        stem: `${tSafe} - ${sSafe}를 두 가지 방법으로 계산할 때, ㉠과 ㉡ 중 더 큰 쪽의 기호를 쓰세요.\n㉠ ${sSafe}을 ${oSafe}와 ㉠으로 가르기\n㉡ ${tSafe}을 10과 ㉡으로 가르기`,
        answerType: 'short',
        answer: finalAns,
        solution: `㉠ = ${x1}, ㉡ = ${x2}이므로 더 큰 쪽은 ${finalAns}입니다.`,
        params: { tSafe, sSafe, x1, x2, finalAns },
      };
    }),

    // 34. 1-2_6단원_기본2_Q15 (하 -> 1) IMG_0338
    def('1-2_6단원_기본2_Q15', 1, (rng) => {
      const [total, sub] = randBorrowSub(rng);
      const ans = total - sub;
      const svg = render('IMG_0338', { total, sub });
      return {
        stem: `그림을 보고 뺄셈을 하여 □ 안에 알맞은 수를 쓰세요.\n${total} - ${sub} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `${total} - ${sub} = ${ans}입니다.`,
        svg,
        params: { total, sub, ans },
      };
    }),

    // 35. 1-2_6단원_기본2_Q16 (중 -> 5)
    def('1-2_6단원_기본2_Q16', 5, (rng) => {
      const [t1, s1] = randBorrowSub(rng);
      let [t2, s2] = randBorrowSub(rng);
      if (t1 - s1 === t2 - s2) s2 = s2 < 9 ? s2 + 1 : s2 - 1;
      const r1 = t1 - s1, r2 = t2 - s2;
      const sign = r1 > r2 ? '>' : '<';
      return {
        stem: `계산 결과의 크기를 비교하여 ○ 안에 알맞은 부등호(>, <)를 쓰세요.\n${t1} - ${s1} ○ ${t2} - ${s2}`,
        answerType: 'short',
        answer: sign,
        solution: `${t1}-${s1}=${r1}, ${t2}-${s2}=${r2}이고 ${r1} ${sign} ${r2}이므로 정답은 ${sign}입니다.`,
        params: { t1, s1, t2, s2, sign },
      };
    }),

    // 36. 1-2_6단원_기본2_Q17 (중 -> 4)
    def('1-2_6단원_기본2_Q17', 4, (rng) => {
      const t = rng.int(13, 17);
      const s = rng.int(t - 8, 8);
      const r1 = t - s, r2 = t - (s - 1);
      const ans = `${r1}, ${r2}`;
      const ch = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1 - 1}, ${r2}`, `${r2}, ${r1}`], rng);
      return {
        stem: `두 뺄셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${t} - ${s}\n(2) ${t} - ${s - 1}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) ${t}-${s}=${r1}, (2) ${t}-${s - 1}=${r2}입니다. 정답은 ${ch.answer}입니다.`,
        params: { t, s, r1, r2 },
      };
    }),

    // 37. 1-2_6단원_기본2_Q18 (중 -> 5) IMG_0339
    def('1-2_6단원_기본2_Q18', 5, (rng) => {
      const [t1, s1] = randBorrowSub(rng);
      const [t2, s2] = randBorrowSub(rng);
      const r1 = t1 - s1, r2 = t2 - s2;
      const svg = render('IMG_0339', { boxes: [{ start: t1, op: `-${s1}` }, { start: t2, op: `-${s2}` }] });
      const ans = `${r1}, ${r2}`;
      const ch = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1 - 1}, ${r2}`, `${r1}, ${r2 - 1}`], rng);
      return {
        stem: `그림의 두 빈 곳에 들어갈 알맞은 수를 왼쪽부터 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${t1}-${s1}=${r1}, ${t2}-${s2}=${r2}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { t1, s1, r1, t2, s2, r2 },
      };
    }),

    // 38. 1-2_6단원_기본2_Q19 (중 -> 6)
    def('1-2_6단원_기본2_Q19', 6, (rng) => {
      const target = rng.int(5, 8);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const subs = rng.sample([4, 5, 6, 7, 8, 9].filter(s => target + s >= 11 && target + s <= 18), 3);
      const diffV = target < 8 ? target + 1 : target - 1;
      const dSub = rng.int(Math.max(4, 11 - diffV), 9);
      const items = rng.shuffle([
        ...subs.map(s => ({ expr: `${target + s} - ${s}`, isDiff: false })),
        { expr: `${diffV + dSub} - ${dSub}`, isDiff: true },
      ]);
      const ans = labels[items.findIndex(x => x.isDiff)];
      return {
        stem: `계산 결과가 나머지와 다른 하나를 찾아 기호를 쓰세요.\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'short',
        answer: ans,
        solution: `나머지는 모두 ${target}이지만 ${ans}의 결과는 ${diffV}입니다. 정답은 ${ans}입니다.`,
        params: { target, diffV, ans },
      };
    }),

    // 39. 1-2_6단원_기본2_Q20 (상 -> 8) 서술형->단답
    def('1-2_6단원_기본2_Q20', 8, (rng) => {
      const [total, added] = randBorrowSub(rng);
      const init = total - added;
      return {
        stem: `어항 속에 금붕어 ${added}마리를 더 넣었더니 금붕어가 모두 ${total}마리가 되었습니다. 처음 어항에 있던 금붕어는 몇 마리인지 수만 쓰세요.`,
        answerType: 'short',
        answer: String(init),
        solution: `${total} - ${added} = ${init}이므로 처음에 있던 금붕어는 ${init}마리입니다.`,
        params: { total, added, init },
      };
    }),

    // 40. 1-2_6단원_기본3_Q01 (하 -> 1)
    def('1-2_6단원_기본3_Q01', 1, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const ans = a + b;
      return {
        stem: `그림을 보고 두 수를 모은 값을 쓰세요.\n${'○ '.repeat(a).trim()}  ${'● '.repeat(b).trim()}\n${a}와 ${b}를 모으면 □`,
        answerType: 'short',
        answer: String(ans),
        solution: `${a} + ${b} = ${ans}입니다.`,
        params: { a, b, ans },
      };
    }),

    // 41. 1-2_6단원_기본3_Q02 (중 -> 4)
    def('1-2_6단원_기본3_Q02', 4, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const sum = a + b;
      const total = rng.int(12, 18);
      const rem = total - 10;
      const ans = `${sum}, 10`;
      const ch = U.buildChoices(ans, [`${sum + 1}, 10`, `${sum}, ${rem}`, `${sum - 1}, 10`, `${sum}, 9`], rng);
      return {
        stem: `(1) ${a}와 ${b}를 모은 수(㉠)와 (2) ${total}를 ${rem}와 ㉡으로 가를 때 ㉡에 알맞은 수를 차례로 고르세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) ${a}+${b}=${sum}, (2) ${total}은 ${rem}와 10으로 가릅니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, sum, total, rem },
      };
    }),

    // 42. 1-2_6단원_기본3_Q03 (중 -> 5)
    def('1-2_6단원_기본3_Q03', 5, (rng) => {
      const labels = ['㉠', '㉡', '㉢'];
      const vals = rng.sample([11, 12, 13, 14, 15, 16], 3);
      const minV = Math.min(...vals);
      const items = vals.map(v => {
        const a = rng.int(Math.max(3, v - 9), Math.min(9, v - 3));
        return { expr: `${a} + ${v - a}`, v };
      });
      const ans = labels[items.findIndex(x => x.v === minV)];
      return {
        stem: `합이 가장 작은 식의 기호를 쓰세요.\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'short',
        answer: ans,
        solution: `${items.map((x, i) => `${labels[i]}=${x.v}`).join(', ')}이므로 가장 작은 것은 ${ans}(${minV})입니다.`,
        params: { items, ans },
      };
    }),

    // 43. 1-2_6단원_기본3_Q04 (중 -> 5)
    def('1-2_6단원_기본3_Q04', 5, (rng) => {
      const a = rng.int(6, 9), b = rng.int(11 - a, 7);
      const need = 10 - a, sum = a + b;
      const ans = `${need}, ${sum}`;
      const ch = U.buildChoices(ans, [`${need + 1}, ${sum}`, `${need}, ${sum + 1}`, `${b - need}, ${sum}`, `${need}, ${sum - 1}`], rng);
      return {
        stem: `${a} + ${b}를 계산할 때 ${b}를 ㉠과 ${b - need}로 갈라 10을 만들면 합은 ㉡입니다. ㉠과 ㉡을 차례로 고르세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${need} = 10이므로 ㉠=${need}, ㉡=${sum}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, need, sum },
      };
    }),

    // 44. 1-2_6단원_기본3_Q05 (중 -> 5)
    def('1-2_6단원_기본3_Q05', 5, (rng) => {
      const a = rng.int(5, 8), b = rng.int(11 - a, 6);
      const step = rng.pick([1, 2]);
      const ch = U.buildChoices(String(step), [1, 2, 3, 4, 5].filter(v => v !== step).map(String), rng);
      return {
        stem: `규칙에 따라 덧셈식의 합이 얼마씩 커지는지 고르세요.\n${a} + ${b} = ${a + b}\n${a} + ${b + step} = ${a + b + step}\n${a} + ${b + step * 2} = ${a + b + step * 2}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `더하는 수가 ${step}씩 커지므로 합도 ${step}씩 커집니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, step },
      };
    }),

    // 45. 1-2_6단원_기본3_Q06 (중 -> 4)
    def('1-2_6단원_기본3_Q06', 4, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const sum = a + b;
      const ch = U.buildChoices(String(b), [b - 2, b - 1, b + 1, b + 2].filter(v => v >= 1 && v <= 9 && v !== b).map(String), rng);
      return {
        stem: `${U.josa(a, '과/와')} 더해서 ${sum}이 되는 수를 찾아보세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${sum}이므로 찾는 수는 ${b}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, sum },
      };
    }),

    // 46. 1-2_6단원_기본3_Q07 (중 -> 5)
    def('1-2_6단원_기본3_Q07', 5, (rng) => {
      const [students, have] = randBorrowSub(rng);
      const need = students - have;
      const item = rng.pick(U.ITEMS_SNACK);
      const ch = U.buildChoices(`${need}개`, [need - 2, need - 1, need + 1, need + 2].filter(v => v >= 1).map(v => `${v}개`), rng);
      return {
        stem: `학생 ${students}명에게 ${U.josa(item, '을/를')} 한 개씩 나누어 주려고 합니다. 가지고 있는 ${U.josa(item, '이/가')} ${have}개라면 몇 개가 더 필요할까요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${students} - ${have} = ${need}이므로 ${need}개가 더 필요합니다. 정답은 ${ch.answer}입니다.`,
        params: { students, have, need, item },
      };
    }),

    // 47. 1-2_6단원_기본3_Q08 (하 -> 3)
    def('1-2_6단원_기본3_Q08', 3, (rng) => {
      const [total, sub] = randBorrowSub(rng);
      const ones = total - 10;
      const ans = total - sub;
      return {
        stem: `${total}을 10과 ${ones}로 갈라 뺄셈을 계산하세요.\n${total} - ${sub} = □`,
        answerType: 'short',
        answer: String(ans),
        solution: `(10 - ${sub}) + ${ones} = ${10 - sub} + ${ones} = ${ans}입니다.`,
        params: { total, sub, ones, ans },
      };
    }),

    // 48. 1-2_6단원_기본3_Q09 (중 -> 5)
    def('1-2_6단원_기본3_Q09', 5, (rng) => {
      const diff = rng.int(5, 8);
      const s = rng.int(Math.max(4, 11 - diff), 7);
      const ans = `${diff}, ${diff}, ${diff}`;
      const ch = U.buildChoices(ans, [
        `${diff}, ${diff + 1}, ${diff + 2}`,
        `${diff - 1}, ${diff}, ${diff + 1}`,
        `${diff + 1}, ${diff + 1}, ${diff + 1}`,
        `${diff - 1}, ${diff - 1}, ${diff - 1}`,
      ], rng);
      return {
        stem: `세 뺄셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${diff + s} - ${s}\n(2) ${diff + s + 1} - ${s + 1}\n(3) ${diff + s + 2} - ${s + 2}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `세 식 모두 계산 결과가 ${diff}로 같습니다. 정답은 ${ch.answer}입니다.`,
        params: { diff, s },
      };
    }),

    // 49. 1-2_6단원_기본3_Q10 (상 -> 7) 서술형->단답
    def('1-2_6단원_기본3_Q10', 7, (rng) => {
      const [t0, s0] = randBorrowSub(rng);
      const target = t0 - s0;
      const labels = ['㉠', '㉡', '㉢'];
      const goodSubs = [4, 5, 6, 7, 8, 9].filter(s => s !== s0 && target + s >= 11 && target + s <= 18);
      const goodSub = rng.pick(goodSubs.length ? goodSubs : [s0]);
      const b1 = target < 8 ? target + 2 : target - 2;
      const b2 = target < 8 ? target + 1 : target - 1;
      const bs1 = rng.int(Math.max(4, 11 - b1), 9);
      const bs2 = rng.int(Math.max(4, 11 - b2), 9);
      const items = rng.shuffle([
        { expr: `${target + goodSub} - ${goodSub}`, ok: true },
        { expr: `${b1 + bs1} - ${bs1}`, ok: false },
        { expr: `${b2 + bs2} - ${bs2}`, ok: false },
      ]);
      const ans = labels[items.findIndex(x => x.ok)];
      return {
        stem: `${t0} - ${s0}과 계산 결과가 같은 식의 기호를 쓰세요.\n${items.map((x, i) => `${labels[i]} ${x.expr}`).join('   ')}`,
        answerType: 'short',
        answer: ans,
        solution: `${t0} - ${s0} = ${target}이고, 계산 결과가 ${target}인 식은 ${ans}입니다.`,
        params: { t0, s0, target, ans },
      };
    }),

    // 50. 1-2_6단원_기본4_Q01 (하 -> 2)
    def('1-2_6단원_기본4_Q01', 2, (rng) => {
      const total = rng.int(12, 19);
      const rem = total - 10;
      return {
        stem: `별 ${total}개를 10과 몇으로 가를 수 있는지 수만 쓰세요.\n${'★ '.repeat(total).trim()}`,
        answerType: 'short',
        answer: String(rem),
        solution: `${total}은 10과 ${rem}로 가를 수 있습니다.`,
        params: { total, rem },
      };
    }),

    // 51. 1-2_6단원_기본4_Q02 (중 -> 4)
    def('1-2_6단원_기본4_Q02', 4, (rng) => {
      const [a, b] = randCarryAdd(rng);
      const sum = a + b, rem = sum - 10;
      const ans = `${sum}, ${rem}`;
      const ch = U.buildChoices(ans, [`${sum + 1}, ${rem}`, `${sum}, ${rem + 1}`, `${sum - 1}, ${rem}`, `${sum}, ${rem === 1 ? 2 : rem - 1}`], rng);
      return {
        stem: `${a}와 ${b}를 모은 수(㉠)를 10과 ㉡으로 가를 때, ㉠과 ㉡을 차례로 바르게 나타낸 것은 어느 것인가요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} + ${b} = ${sum}이고 10과 ${rem}로 가를 수 있으므로 정답은 ${ch.answer}입니다.`,
        params: { a, b, sum, rem },
      };
    }),

    // 52. 1-2_6단원_기본4_Q03 (중 -> 5)
    def('1-2_6단원_기본4_Q03', 5, (rng) => {
      const [ga, gb] = randCarryAdd(rng);
      const correct = `${ga} + ${gb} = ${ga + gb}`;
      const wrongs = [];
      while (wrongs.length < 4) {
        const [a, b] = randCarryAdd(rng);
        const w = `${a} + ${b} = ${a + b + rng.pick([-2, -1, 1, 2])}`;
        if (w !== correct && !wrongs.includes(w)) wrongs.push(w);
      }
      const ch = U.buildChoices(correct, wrongs, rng);
      return {
        stem: `바르게 계산한 식을 찾아보세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${correct}이 바르게 계산한 식입니다. 정답은 ${ch.answer}입니다.`,
        params: { ga, gb },
      };
    }),

    // 53. 1-2_6단원_기본4_Q04 (중 -> 6)
    def('1-2_6단원_기본4_Q04', 6, (rng) => {
      const a = rng.int(5, 8), b = rng.int(Math.max(11 - a, 6), 9);
      const sum = a + b;
      const remA = a - (10 - b);
      const ans = `${remA}, ${sum}`;
      const ch = U.buildChoices(ans, [`${remA + 1}, ${sum}`, `${remA}, ${sum + 1}`, `${10 - b}, ${sum}`, `${remA}, ${sum - 1}`], rng);
      return {
        stem: `${a} + ${b}에서 ${a}를 ${10 - b}과 ㉠으로 갈라 10을 만들면 합은 ㉡입니다. ㉠과 ㉡을 차례로 고르세요.`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a}를 ${10 - b}과 ${remA}로 가르면 10 + ${remA} = ${sum}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, remA, sum },
      };
    }),

    // 54. 1-2_6단원_기본4_Q05 (중 -> 5)
    def('1-2_6단원_기본4_Q05', 5, (rng) => {
      const a = rng.int(5, 7);
      const b = 11 - a;
      const vals = [0, 1, 2, 3].map(i => a + b + i);
      const ans = vals.join(', ');
      const ch = U.buildChoices(ans, [
        vals.map(v => v + 1).join(', '),
        [vals[0], vals[1], vals[2], vals[3] + 1].join(', '),
        [vals[0], vals[1] + 1, vals[2], vals[3]].join(', '),
        [vals[0] - 1, vals[1], vals[2], vals[3]].join(', '),
      ], rng);
      return {
        stem: `네 덧셈의 결과를 차례로 바르게 나타낸 것은 어느 것인가요?\n${[0, 1, 2, 3].map(i => `${a} + ${b + i}`).join('  /  ')}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `차례로 ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        params: { a, b, vals },
      };
    }),

    // 55. 1-2_6단원_기본4_Q07 (하 -> 2) IMG_0340
    def('1-2_6단원_기본4_Q07', 2, (rng) => {
      const [total, sub] = randBorrowSub(rng);
      const ans = total - sub;
      const svg = render('IMG_0340', { total, sub });
      const ch = U.buildChoices(String(ans), [ans - 2, ans - 1, ans + 1, ans + 2].filter(v => v >= 2 && v <= 9).map(String), rng);
      return {
        stem: `그림을 보고 □ 안에 알맞은 수를 찾아보세요.\n${total} - ${sub} = □`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${total} - ${sub} = ${ans}입니다. 정답은 ${ch.answer}입니다.`,
        svg,
        params: { total, sub, ans },
      };
    }),

    // 56. 1-2_6단원_기본4_Q08 (중 -> 6)
    def('1-2_6단원_기본4_Q08', 6, (rng) => {
      const [t1, s1] = randBorrowSub(rng);
      const [t2, s2] = randBorrowSub(rng);
      const r1 = t1 - s1, r2 = t2 - s2;
      const ans = `${r1}, ${r2}`;
      const ch = U.buildChoices(ans, [`${r1 + 1}, ${r2}`, `${r1}, ${r2 + 1}`, `${r1 - 1}, ${r2}`, `${r1}, ${r2 - 1}`], rng);
      return {
        stem: `10을 이용하여 두 뺄셈을 계산한 값을 차례로 바르게 나타낸 것은 어느 것인가요?\n(1) ${t1} - ${s1}\n(2) ${t2} - ${s2}`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) ${t1}-${s1}=${r1}, (2) ${t2}-${s2}=${r2}입니다. 정답은 ${ch.answer}입니다.`,
        params: { t1, s1, r1, t2, s2, r2 },
      };
    }),

    // 57. 1-2_6단원_기본4_Q09 (중 -> 5)
    def('1-2_6단원_기본4_Q09', 5, (rng) => {
      const [n1, n2] = rng.sample(U.NAMES, 2);
      const [a, b] = randBorrowSub(rng);
      const diff = a - b;
      const ch = U.buildChoices(`${diff}살`, [diff - 2, diff - 1, diff + 1, diff + 2].filter(v => v >= 1).map(v => `${v}살`), rng);
      return {
        stem: `${U.josa(n1, '은/는')} ${a}살이고 ${U.josa(n2, '은/는')} ${b}살입니다. ${U.josa(n1, '은/는')} ${n2}보다 몇 살 더 많을까요?`,
        answerType: 'choice',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${a} - ${b} = ${diff}이므로 ${diff}살 더 많습니다. 정답은 ${ch.answer}입니다.`,
        params: { n1, n2, a, b, diff },
      };
    }),

    // 58. 1-2_6단원_기본4_Q10 (상 -> 9) 서술형->단답
    def('1-2_6단원_기본4_Q10', 9, (rng) => {
      const [n1, n2] = rng.sample(U.NAMES, 2);
      const [t1, s1] = randBorrowSub(rng);
      const [t2, s2] = randBorrowSub(rng);
      const firstGood = rng.bool();
      const goodRes1 = t1 - s1;
      const badRes2 = (t2 - s2) + rng.pick([-1, 1]);
      const e1 = firstGood ? `${t1} - ${s1} = ${goodRes1}` : `${t2} - ${s2} = ${badRes2}`;
      const e2 = firstGood ? `${t2} - ${s2} = ${badRes2}` : `${t1} - ${s1} = ${goodRes1}`;
      const winner = firstGood ? n1 : n2;
      return {
        stem: `다음 중 계산을 바르게 한 사람은 누구인지 이름을 쓰세요.\n${n1}: ${e1}\n${n2}: ${e2}`,
        answerType: 'short',
        answer: winner,
        solution: `${t1} - ${s1} = ${goodRes1}은 바르고, ${t2} - ${s2} = ${t2 - s2}이므로 바르게 계산한 사람은 ${winner}입니다.`,
        params: { n1, n2, winner },
      };
    }),
  ];

  return GENERATORS;
});

;
/* Unified Grade 1 Semester 2 (1-2 Units 1~6) Dynamic Math Problem Generators (336 items) */
(function (root, factory) {
  const isNode = (typeof require === 'function' && typeof module === 'object' && module.exports);
  const u1 = isNode ? require('./unit1_generators.js') : root.UNIT1_GENERATORS;
  const u2 = isNode ? require('./unit2_generators.js') : root.UNIT2_GENERATORS;
  const u3 = isNode ? require('./unit3_generators.js') : root.UNIT3_GENERATORS;
  const u4 = isNode ? require('./unit4_generators.js') : root.UNIT4_GENERATORS;
  const u5 = isNode ? require('./unit5_generators.js') : root.UNIT5_GENERATORS;
  const u6 = isNode ? require('./unit6_generators.js') : root.UNIT6_GENERATORS;
  const api = factory([u1, u2, u3, u4, u5, u6]);
  if (isNode) module.exports = api;
  if (root) root.GENERATORS_1_2 = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function (unitLists) {
  'use strict';

  const ALL_GENERATORS = [].concat(...unitLists);
  const BY_ID = Object.create(null);
  const BY_UNIT = Object.create(null);

  for (const g of ALL_GENERATORS) {
    BY_ID[g.sourceId] = g;
    if (!BY_UNIT[g.unit]) BY_UNIT[g.unit] = [];
    BY_UNIT[g.unit].push(g);
  }

  function generateById(sourceId, seed = 1) {
    const g = BY_ID[sourceId];
    if (!g) throw new Error('Unknown generator sourceId: ' + sourceId);
    return g.generate(seed);
  }

  function generateAll(seed = 1) {
    return ALL_GENERATORS.map(g => g.generate(seed));
  }

  return {
    semester: '1-2',
    count: ALL_GENERATORS.length,
    ALL_GENERATORS,
    BY_ID,
    BY_UNIT,
    generateById,
    generateAll,
  };
});


;(function(){
  var api = globalThis["GENERATORS_1_2"], map = null;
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
MORE_REGISTER(gen,{"i1201001":"1-2_1단원_기본1_Q01","i1201002":"1-2_1단원_기본1_Q03","i1201003":"1-2_1단원_기본1_Q04","i1201004":"1-2_1단원_기본1_Q05","i1201005":"1-2_1단원_기본1_Q06","i1201006":"1-2_1단원_기본1_Q07","i1201007":"1-2_1단원_기본1_Q08","i1201008":"1-2_1단원_기본1_Q09","i1201009":"1-2_1단원_기본1_Q10","i1201010":"1-2_1단원_기본1_Q11","i1201011":"1-2_1단원_기본1_Q12","i1201012":"1-2_1단원_기본1_Q13","i1201013":"1-2_1단원_기본1_Q14","i1201014":"1-2_1단원_기본1_Q15","i1201015":"1-2_1단원_기본1_Q16","i1201016":"1-2_1단원_기본1_Q17","i1201017":"1-2_1단원_기본1_Q18","i1201018":"1-2_1단원_기본1_Q19","i1201019":"1-2_1단원_기본1_Q20","i1201020":"1-2_1단원_기본2_Q01","i1201021":"1-2_1단원_기본2_Q02","i1201022":"1-2_1단원_기본2_Q04","i1201023":"1-2_1단원_기본2_Q05","i1201024":"1-2_1단원_기본2_Q07","i1201025":"1-2_1단원_기본2_Q08","i1201026":"1-2_1단원_기본2_Q09","i1201027":"1-2_1단원_기본2_Q10","i1201028":"1-2_1단원_기본2_Q11","i1201029":"1-2_1단원_기본2_Q12","i1201030":"1-2_1단원_기본2_Q13","i1201031":"1-2_1단원_기본2_Q14","i1201032":"1-2_1단원_기본2_Q15","i1201033":"1-2_1단원_기본2_Q16","i1201034":"1-2_1단원_기본2_Q17","i1201035":"1-2_1단원_기본2_Q18","i1201036":"1-2_1단원_기본2_Q19","i1201037":"1-2_1단원_기본2_Q20","i1201038":"1-2_1단원_기본3_Q01","i1201039":"1-2_1단원_기본3_Q03","i1201040":"1-2_1단원_기본3_Q04","i1201041":"1-2_1단원_기본3_Q05","i1201042":"1-2_1단원_기본3_Q06","i1201043":"1-2_1단원_기본3_Q07","i1201044":"1-2_1단원_기본3_Q08","i1201045":"1-2_1단원_기본3_Q09","i1201046":"1-2_1단원_기본3_Q10","i1201047":"1-2_1단원_기본4_Q01","i1201048":"1-2_1단원_기본4_Q02","i1201049":"1-2_1단원_기본4_Q04","i1201050":"1-2_1단원_기본4_Q05","i1201051":"1-2_1단원_기본4_Q06","i1201052":"1-2_1단원_기본4_Q07","i1201053":"1-2_1단원_기본4_Q08","i1201054":"1-2_1단원_기본4_Q09","i1201055":"1-2_1단원_기본4_Q10","i1202001":"1-2_3단원_기본1_Q01","i1202002":"1-2_3단원_기본1_Q02","i1202003":"1-2_3단원_기본1_Q03","i1202004":"1-2_3단원_기본1_Q05","i1202005":"1-2_3단원_기본1_Q06","i1202006":"1-2_3단원_기본1_Q07","i1202007":"1-2_3단원_기본1_Q08","i1202008":"1-2_3단원_기본1_Q09","i1202009":"1-2_3단원_기본1_Q10","i1202010":"1-2_3단원_기본1_Q11","i1202011":"1-2_3단원_기본1_Q12","i1202012":"1-2_3단원_기본1_Q13","i1202013":"1-2_3단원_기본1_Q14","i1202014":"1-2_3단원_기본1_Q15","i1202015":"1-2_3단원_기본1_Q16","i1202016":"1-2_3단원_기본1_Q17","i1202017":"1-2_3단원_기본1_Q18","i1202018":"1-2_3단원_기본1_Q19","i1202019":"1-2_3단원_기본1_Q20","i1202020":"1-2_3단원_기본2_Q01","i1202021":"1-2_3단원_기본2_Q02","i1202022":"1-2_3단원_기본2_Q03","i1202023":"1-2_3단원_기본2_Q05","i1202024":"1-2_3단원_기본2_Q06","i1202025":"1-2_3단원_기본2_Q07","i1202026":"1-2_3단원_기본2_Q08","i1202027":"1-2_3단원_기본2_Q09","i1202028":"1-2_3단원_기본2_Q10","i1202029":"1-2_3단원_기본2_Q11","i1202030":"1-2_3단원_기본2_Q13","i1202031":"1-2_3단원_기본2_Q14","i1202032":"1-2_3단원_기본2_Q15","i1202033":"1-2_3단원_기본2_Q16","i1202034":"1-2_3단원_기본2_Q17","i1202035":"1-2_3단원_기본2_Q18","i1202036":"1-2_3단원_기본2_Q19","i1202037":"1-2_3단원_기본2_Q20","i1202038":"1-2_3단원_기본3_Q01","i1202039":"1-2_3단원_기본3_Q02","i1202040":"1-2_3단원_기본3_Q03","i1202041":"1-2_3단원_기본3_Q04","i1202042":"1-2_3단원_기본3_Q05","i1202043":"1-2_3단원_기본3_Q06","i1202044":"1-2_3단원_기본3_Q08","i1202045":"1-2_3단원_기본3_Q09","i1202046":"1-2_3단원_기본3_Q10","i1202047":"1-2_3단원_기본4_Q01","i1202048":"1-2_3단원_기본4_Q02","i1202049":"1-2_3단원_기본4_Q03","i1202050":"1-2_3단원_기본4_Q04","i1202051":"1-2_3단원_기본4_Q05","i1202052":"1-2_3단원_기본4_Q06","i1202053":"1-2_3단원_기본4_Q07","i1202054":"1-2_3단원_기본4_Q08","i1202055":"1-2_3단원_기본4_Q09","i1202056":"1-2_3단원_기본4_Q10","i1203001":"1-2_2단원_기본1_Q01","i1203002":"1-2_2단원_기본1_Q02","i1203003":"1-2_2단원_기본1_Q03","i1203004":"1-2_2단원_기본1_Q04","i1203005":"1-2_2단원_기본1_Q05","i1203006":"1-2_2단원_기본1_Q06","i1203007":"1-2_2단원_기본1_Q07","i1203008":"1-2_2단원_기본1_Q08","i1203009":"1-2_2단원_기본1_Q09","i1203010":"1-2_2단원_기본1_Q10","i1203011":"1-2_2단원_기본1_Q11","i1203012":"1-2_2단원_기본1_Q12","i1203013":"1-2_2단원_기본1_Q14","i1203014":"1-2_2단원_기본1_Q15","i1203015":"1-2_2단원_기본1_Q17","i1203016":"1-2_2단원_기본1_Q18","i1203017":"1-2_2단원_기본1_Q19","i1203018":"1-2_2단원_기본1_Q20","i1203019":"1-2_2단원_기본2_Q01","i1203020":"1-2_2단원_기본2_Q03","i1203021":"1-2_2단원_기본2_Q04","i1203022":"1-2_2단원_기본2_Q05","i1203023":"1-2_2단원_기본2_Q06","i1203024":"1-2_2단원_기본2_Q07","i1203025":"1-2_2단원_기본2_Q08","i1203026":"1-2_2단원_기본2_Q09","i1203027":"1-2_2단원_기본2_Q10","i1203028":"1-2_2단원_기본2_Q11","i1203029":"1-2_2단원_기본2_Q12","i1203030":"1-2_2단원_기본2_Q13","i1203031":"1-2_2단원_기본2_Q14","i1203032":"1-2_2단원_기본2_Q15","i1203033":"1-2_2단원_기본2_Q16","i1203034":"1-2_2단원_기본2_Q17","i1203035":"1-2_2단원_기본2_Q18","i1203036":"1-2_2단원_기본2_Q19","i1203037":"1-2_2단원_기본2_Q20","i1203038":"1-2_2단원_기본3_Q01","i1203039":"1-2_2단원_기본3_Q02","i1203040":"1-2_2단원_기본3_Q03","i1203041":"1-2_2단원_기본3_Q04","i1203042":"1-2_2단원_기본3_Q05","i1203043":"1-2_2단원_기본3_Q07","i1203044":"1-2_2단원_기본3_Q08","i1203045":"1-2_2단원_기본3_Q09","i1203046":"1-2_2단원_기본3_Q10","i1203047":"1-2_2단원_기본4_Q01","i1203048":"1-2_2단원_기본4_Q02","i1203049":"1-2_2단원_기본4_Q03","i1203050":"1-2_2단원_기본4_Q04","i1203051":"1-2_2단원_기본4_Q05","i1203052":"1-2_2단원_기본4_Q06","i1203053":"1-2_2단원_기본4_Q07","i1203054":"1-2_2단원_기본4_Q08","i1203055":"1-2_2단원_기본4_Q09","i1203056":"1-2_2단원_기본4_Q10","i1204001":"1-2_5단원_기본1_Q01","i1204002":"1-2_5단원_기본1_Q02","i1204003":"1-2_5단원_기본1_Q03","i1204004":"1-2_5단원_기본1_Q04","i1204005":"1-2_5단원_기본1_Q05","i1204006":"1-2_5단원_기본1_Q06","i1204007":"1-2_5단원_기본1_Q07","i1204008":"1-2_5단원_기본2_Q01","i1204009":"1-2_5단원_기본2_Q03","i1204010":"1-2_5단원_기본2_Q04","i1204011":"1-2_5단원_기본2_Q05","i1204012":"1-2_5단원_기본2_Q06","i1204013":"1-2_5단원_기본2_Q07","i1204014":"1-2_5단원_기본3_Q01","i1204015":"1-2_5단원_기본3_Q02","i1204016":"1-2_5단원_기본3_Q03","i1204017":"1-2_5단원_기본4_Q02","i1204018":"1-2_5단원_기본4_Q03","i1205001":"1-2_4단원_기본1_Q01","i1205002":"1-2_4단원_기본1_Q02","i1205003":"1-2_4단원_기본1_Q04","i1205004":"1-2_4단원_기본1_Q05","i1205005":"1-2_4단원_기본1_Q06","i1205006":"1-2_4단원_기본1_Q07","i1205007":"1-2_4단원_기본1_Q08","i1205008":"1-2_4단원_기본1_Q09","i1205009":"1-2_4단원_기본1_Q10","i1205010":"1-2_4단원_기본1_Q12","i1205011":"1-2_4단원_기본1_Q13","i1205012":"1-2_4단원_기본1_Q14","i1205013":"1-2_4단원_기본1_Q15","i1205014":"1-2_4단원_기본1_Q16","i1205015":"1-2_4단원_기본1_Q17","i1205016":"1-2_4단원_기본1_Q18","i1205017":"1-2_4단원_기본1_Q19","i1205018":"1-2_4단원_기본1_Q20","i1205019":"1-2_4단원_기본2_Q01","i1205020":"1-2_4단원_기본2_Q02","i1205021":"1-2_4단원_기본2_Q03","i1205022":"1-2_4단원_기본2_Q04","i1205023":"1-2_4단원_기본2_Q05","i1205024":"1-2_4단원_기본2_Q06","i1205025":"1-2_4단원_기본2_Q07","i1205026":"1-2_4단원_기본2_Q08","i1205027":"1-2_4단원_기본2_Q10","i1205028":"1-2_4단원_기본2_Q11","i1205029":"1-2_4단원_기본2_Q12","i1205030":"1-2_4단원_기본2_Q13","i1205031":"1-2_4단원_기본2_Q14","i1205032":"1-2_4단원_기본2_Q15","i1205033":"1-2_4단원_기본2_Q16","i1205034":"1-2_4단원_기본2_Q17","i1205035":"1-2_4단원_기본2_Q18","i1205036":"1-2_4단원_기본2_Q20","i1205037":"1-2_4단원_기본3_Q01","i1205038":"1-2_4단원_기본3_Q02","i1205039":"1-2_4단원_기본3_Q03","i1205040":"1-2_4단원_기본3_Q04","i1205041":"1-2_4단원_기본3_Q05","i1205042":"1-2_4단원_기본3_Q06","i1205043":"1-2_4단원_기본3_Q07","i1205044":"1-2_4단원_기본3_Q08","i1205045":"1-2_4단원_기본3_Q10","i1205046":"1-2_4단원_기본4_Q01","i1205047":"1-2_4단원_기본4_Q02","i1205048":"1-2_4단원_기본4_Q03","i1205049":"1-2_4단원_기본4_Q04","i1205050":"1-2_4단원_기본4_Q05","i1205051":"1-2_4단원_기본4_Q06","i1205052":"1-2_4단원_기본4_Q07","i1205053":"1-2_4단원_기본4_Q08","i1205054":"1-2_4단원_기본4_Q09","i1205055":"1-2_4단원_기본4_Q10","i1205056":"1-2_6단원_기본1_Q01","i1205057":"1-2_6단원_기본1_Q02","i1205058":"1-2_6단원_기본1_Q03","i1205059":"1-2_6단원_기본1_Q04","i1205060":"1-2_6단원_기본1_Q05","i1205061":"1-2_6단원_기본1_Q06","i1205062":"1-2_6단원_기본1_Q07","i1205063":"1-2_6단원_기본1_Q08","i1205064":"1-2_6단원_기본1_Q10","i1205065":"1-2_6단원_기본1_Q11","i1205066":"1-2_6단원_기본1_Q12","i1205067":"1-2_6단원_기본1_Q13","i1205068":"1-2_6단원_기본1_Q14","i1205069":"1-2_6단원_기본1_Q15","i1205070":"1-2_6단원_기본1_Q16","i1205071":"1-2_6단원_기본1_Q17","i1205072":"1-2_6단원_기본1_Q18","i1205073":"1-2_6단원_기본1_Q19","i1205074":"1-2_6단원_기본1_Q20","i1205075":"1-2_6단원_기본2_Q01","i1205076":"1-2_6단원_기본2_Q02","i1205077":"1-2_6단원_기본2_Q03","i1205078":"1-2_6단원_기본2_Q04","i1205079":"1-2_6단원_기본2_Q05","i1205080":"1-2_6단원_기본2_Q06","i1205081":"1-2_6단원_기본2_Q07","i1205082":"1-2_6단원_기본2_Q08","i1205083":"1-2_6단원_기본2_Q09","i1205084":"1-2_6단원_기본2_Q10","i1205085":"1-2_6단원_기본2_Q11","i1205086":"1-2_6단원_기본2_Q12","i1205087":"1-2_6단원_기본2_Q13","i1205088":"1-2_6단원_기본2_Q14","i1205089":"1-2_6단원_기본2_Q15","i1205090":"1-2_6단원_기본2_Q16","i1205091":"1-2_6단원_기본2_Q17","i1205092":"1-2_6단원_기본2_Q18","i1205093":"1-2_6단원_기본2_Q19","i1205094":"1-2_6단원_기본2_Q20","i1205095":"1-2_6단원_기본3_Q01","i1205096":"1-2_6단원_기본3_Q02","i1205097":"1-2_6단원_기본3_Q03","i1205098":"1-2_6단원_기본3_Q04","i1205099":"1-2_6단원_기본3_Q05","i1205100":"1-2_6단원_기본3_Q06","i1205101":"1-2_6단원_기본3_Q07","i1205102":"1-2_6단원_기본3_Q08","i1205103":"1-2_6단원_기본3_Q09","i1205104":"1-2_6단원_기본3_Q10","i1205105":"1-2_6단원_기본4_Q01","i1205106":"1-2_6단원_기본4_Q02","i1205107":"1-2_6단원_기본4_Q03","i1205108":"1-2_6단원_기본4_Q04","i1205109":"1-2_6단원_기본4_Q05","i1205110":"1-2_6단원_기본4_Q07","i1205111":"1-2_6단원_기본4_Q08","i1205112":"1-2_6단원_기본4_Q09","i1205113":"1-2_6단원_기본4_Q10","i1206001":"1-2_5단원_기본1_Q08","i1206002":"1-2_5단원_기본1_Q09","i1206003":"1-2_5단원_기본1_Q10","i1206004":"1-2_5단원_기본1_Q11","i1206005":"1-2_5단원_기본1_Q12","i1206006":"1-2_5단원_기본1_Q13","i1206007":"1-2_5단원_기본1_Q15","i1206008":"1-2_5단원_기본1_Q16","i1206009":"1-2_5단원_기본1_Q17","i1206010":"1-2_5단원_기본1_Q18","i1206011":"1-2_5단원_기본1_Q19","i1206012":"1-2_5단원_기본1_Q20","i1206013":"1-2_5단원_기본2_Q08","i1206014":"1-2_5단원_기본2_Q09","i1206015":"1-2_5단원_기본2_Q10","i1206016":"1-2_5단원_기본2_Q11","i1206017":"1-2_5단원_기본2_Q12","i1206018":"1-2_5단원_기본2_Q13","i1206019":"1-2_5단원_기본2_Q15","i1206020":"1-2_5단원_기본2_Q16","i1206021":"1-2_5단원_기본2_Q17","i1206022":"1-2_5단원_기본2_Q18","i1206023":"1-2_5단원_기본2_Q19","i1206024":"1-2_5단원_기본2_Q20","i1206025":"1-2_5단원_기본3_Q04","i1206026":"1-2_5단원_기본3_Q05","i1206027":"1-2_5단원_기본3_Q06","i1206028":"1-2_5단원_기본3_Q07","i1206029":"1-2_5단원_기본3_Q08","i1206030":"1-2_5단원_기본3_Q09","i1206031":"1-2_5단원_기본3_Q10","i1206032":"1-2_5단원_기본4_Q04","i1206033":"1-2_5단원_기본4_Q05","i1206034":"1-2_5단원_기본4_Q06","i1206035":"1-2_5단원_기본4_Q07","i1206036":"1-2_5단원_기본4_Q08","i1206037":"1-2_5단원_기본4_Q09","i1206038":"1-2_5단원_기본4_Q10"});}
