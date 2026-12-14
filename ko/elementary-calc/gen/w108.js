// ---- w108
if(!CALLS['w108']){CALLS['w108']=1;try{
function svgOpenW108(w, h) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" xmlns="http://www.w3.org/2000/svg">';
}

function escW108(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function boxValW108(x, y, w, h, val, bg) {
  const fill = bg || '#FFFFFF';
  let out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>';
  if (val !== undefined && val !== null && val !== '' && val !== '□') {
    const cx = x + w / 2, cy = y + h / 2 + 6;
    out += '<text x="' + cx + '" y="' + cy + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + escW108(val) + '</text>';
  }
  return out;
}

function arrowLineW108(pts, color) {
  const c = color || '#ED764B';
  let d = 'M ' + pts[0][0] + ' ' + pts[0][1];
  for (let i = 1; i < pts.length; i++) d += ' L ' + pts[i][0] + ' ' + pts[i][1];
  const p1 = pts[pts.length - 2], p2 = pts[pts.length - 1];
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const bx = p2[0] - ux * 7, by = p2[1] - uy * 7;
  const wx = -uy * 4, wy = ux * 4;
  return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="1.8"/>' +
    '<polygon points="' + p2[0] + ',' + p2[1] + ' ' + (bx + wx).toFixed(1) + ',' + (by + wy).toFixed(1) + ' ' + (bx - wx).toFixed(1) + ',' + (by - wy).toFixed(1) + '" fill="' + c + '"/>';
}

function colorHexW108(name) {
  const M = {
    '빨강': '#E2553A', '주황': '#F59E0B', '노랑': '#FBBF24', '초록': '#22C55E',
    '파랑': '#3B82F6', '보라': '#A855F7', '분홍': '#EC4899', '하늘': '#38BDF8', '연두': '#84CC16'
  };
  return M[name] || name || '#3B82F6';
}

function miniIconW108(kind, cx, cy, r, colName) {
  const col = colorHexW108(colName);
  if (kind === '별') {
    let pts = '';
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i * Math.PI / 5;
      const rad = i % 2 === 0 ? r : r * 0.44;
      pts += (i ? ' ' : '') + (cx + Math.cos(ang) * rad).toFixed(1) + ',' + (cy + Math.sin(ang) * rad).toFixed(1);
    }
    return '<polygon points="' + pts + '" fill="' + (colName ? col : '#FBBF24') + '" stroke="#1B3A5B" stroke-width="1"/>';
  }
  if (kind === '세모') {
    const h = r * 1.65;
    return '<polygon points="' + cx + ',' + (cy - r) + ' ' + (cx - r) + ',' + (cy - r + h).toFixed(1) + ' ' + (cx + r) + ',' + (cy - r + h).toFixed(1) + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="1"/>';
  }
  if (kind === '네모') {
    const s = r * 1.6;
    return '<rect x="' + (cx - s / 2).toFixed(1) + '" y="' + (cy - s / 2).toFixed(1) + '" width="' + s.toFixed(1) + '" height="' + s.toFixed(1) + '" rx="2" fill="' + col + '" stroke="#1B3A5B" stroke-width="1"/>';
  }
  if (kind === '동그라미' || kind === '구슬') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="1"/>' +
      '<circle cx="' + (cx - r * 0.3).toFixed(1) + '" cy="' + (cy - r * 0.3).toFixed(1) + '" r="' + (r * 0.22).toFixed(1) + '" fill="#FFFFFF" opacity="0.7"/>';
  }
  if (kind === '단추') {
    const d = r * 0.34;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="1.2"/>' +
      '<circle cx="' + (cx - d).toFixed(1) + '" cy="' + (cy - d).toFixed(1) + '" r="1.2" fill="#1B3A5B"/>' +
      '<circle cx="' + (cx + d).toFixed(1) + '" cy="' + (cy - d).toFixed(1) + '" r="1.2" fill="#1B3A5B"/>' +
      '<circle cx="' + (cx - d).toFixed(1) + '" cy="' + (cy + d).toFixed(1) + '" r="1.2" fill="#1B3A5B"/>' +
      '<circle cx="' + (cx + d).toFixed(1) + '" cy="' + (cy + d).toFixed(1) + '" r="1.2" fill="#1B3A5B"/>';
  }
  if (kind === '하트') {
    const c = colName ? col : '#EC4899';
    return '<path d="M ' + cx + ' ' + (cy + r * 0.85).toFixed(1) +
      ' C ' + (cx - r * 1.3).toFixed(1) + ' ' + (cy + r * 0.1).toFixed(1) + ' ' + (cx - r * 1.1).toFixed(1) + ' ' + (cy - r * 0.95).toFixed(1) + ' ' + cx + ' ' + (cy - r * 0.3).toFixed(1) +
      ' C ' + (cx + r * 1.1).toFixed(1) + ' ' + (cy - r * 0.95).toFixed(1) + ' ' + (cx + r * 1.3).toFixed(1) + ' ' + (cy + r * 0.1).toFixed(1) + ' ' + cx + ' ' + (cy + r * 0.85).toFixed(1) + ' Z" fill="' + c + '" stroke="#1B3A5B" stroke-width="0.9"/>';
  }
  if (kind === '풍선') {
    return '<ellipse cx="' + cx + '" cy="' + (cy - 2) + '" rx="' + (r * 0.82).toFixed(1) + '" ry="' + r + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="1"/>' +
      '<polygon points="' + cx + ',' + (cy + r - 2) + ' ' + (cx - 3) + ',' + (cy + r + 2) + ' ' + (cx + 3) + ',' + (cy + r + 2) + '" fill="' + col + '"/>' +
      '<path d="M ' + cx + ' ' + (cy + r + 2) + ' Q ' + (cx + 3) + ' ' + (cy + r + 6) + ' ' + cx + ' ' + (cy + r + 10) + '" fill="none" stroke="#1B3A5B" stroke-width="1"/>';
  }
  if (kind === '사과') {
    const ac = colName ? col : '#E2553A';
    return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="' + (r * 0.9).toFixed(1) + '" fill="' + ac + '" stroke="#1B3A5B" stroke-width="1"/>' +
      '<line x1="' + cx + '" y1="' + (cy - r * 0.7).toFixed(1) + '" x2="' + cx + '" y2="' + (cy - r * 1.1).toFixed(1) + '" stroke="#78350F" stroke-width="1.5"/>' +
      '<ellipse cx="' + (cx + 3) + '" cy="' + (cy - r * 0.95).toFixed(1) + '" rx="3.5" ry="1.8" fill="#22C55E"/>';
  }
  if (kind === '귤') {
    return '<ellipse cx="' + cx + '" cy="' + (cy + 1) + '" rx="' + r + '" ry="' + (r * 0.85).toFixed(1) + '" fill="#F59E0B" stroke="#1B3A5B" stroke-width="1"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - r * 0.55).toFixed(1) + '" r="2.2" fill="#22C55E"/>';
  }
  if (kind === '딸기') {
    return '<path d="M ' + (cx - r * 0.85).toFixed(1) + ' ' + (cy - r * 0.35).toFixed(1) +
      ' Q ' + cx + ' ' + (cy - r * 0.85).toFixed(1) + ' ' + (cx + r * 0.85).toFixed(1) + ' ' + (cy - r * 0.35).toFixed(1) +
      ' Q ' + (cx + r * 0.75).toFixed(1) + ' ' + (cy + r * 0.65).toFixed(1) + ' ' + cx + ' ' + (cy + r * 0.95).toFixed(1) +
      ' Q ' + (cx - r * 0.75).toFixed(1) + ' ' + (cy + r * 0.65).toFixed(1) + ' ' + (cx - r * 0.85).toFixed(1) + ' ' + (cy - r * 0.35).toFixed(1) + ' Z" fill="#E2553A" stroke="#1B3A5B" stroke-width="1"/>' +
      '<polygon points="' + (cx - 4) + ',' + (cy - r * 0.55).toFixed(1) + ' ' + cx + ',' + (cy - r * 0.95).toFixed(1) + ' ' + (cx + 4) + ',' + (cy - r * 0.55).toFixed(1) + '" fill="#22C55E"/>';
  }
  if (kind === '빵' || kind === '만두' || kind === '송편') {
    const bc = kind === '송편' ? '#86EFAC' : kind === '만두' ? '#FEF3C7' : '#F59E0B';
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 0.72).toFixed(1) + '" fill="' + bc + '" stroke="#92400E" stroke-width="1.1"/>' +
      '<line x1="' + (cx - r * 0.4).toFixed(1) + '" y1="' + (cy - 2) + '" x2="' + (cx - r * 0.1).toFixed(1) + '" y2="' + (cy + 2) + '" stroke="#92400E" stroke-width="1"/>' +
      '<line x1="' + (cx + r * 0.1).toFixed(1) + '" y1="' + (cy - 2) + '" x2="' + (cx + r * 0.4).toFixed(1) + '" y2="' + (cy + 2) + '" stroke="#92400E" stroke-width="1"/>';
  }
  if (kind === '도넛') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#F472B6" stroke="#92400E" stroke-width="1.1"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.36).toFixed(1) + '" fill="#FFFFFF" stroke="#92400E" stroke-width="1"/>';
  }
  if (kind === '사탕' || kind === '쿠키') {
    const cc = kind === '쿠키' ? '#D97706' : (colName ? col : '#A855F7');
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.85).toFixed(1) + '" fill="' + cc + '" stroke="#1B3A5B" stroke-width="1"/>' +
      '<circle cx="' + (cx - 2) + '" cy="' + (cy - 2) + '" r="1.4" fill="#FFFFFF"/>' +
      '<circle cx="' + (cx + 2.5) + '" cy="' + (cy + 2) + '" r="1.4" fill="#FFFFFF"/>';
  }
  if (kind === '암탉') {
    return '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="' + (r * 0.9) + '" ry="' + (r * 0.7) + '" fill="#F1F5F9" stroke="#1B3A5B" stroke-width="1.1"/>' +
      '<circle cx="' + (cx - r * 0.55).toFixed(1) + '" cy="' + (cy - r * 0.35).toFixed(1) + '" r="' + (r * 0.42).toFixed(1) + '" fill="#F1F5F9" stroke="#1B3A5B" stroke-width="1"/>' +
      '<circle cx="' + (cx - r * 0.6).toFixed(1) + '" cy="' + (cy - r * 0.82).toFixed(1) + '" r="2.2" fill="#E2553A"/>' +
      '<polygon points="' + (cx - r * 0.95).toFixed(1) + ',' + (cy - r * 0.35).toFixed(1) + ' ' + (cx - r * 1.2).toFixed(1) + ',' + (cy - r * 0.25).toFixed(1) + ' ' + (cx - r * 0.95).toFixed(1) + ',' + (cy - r * 0.15).toFixed(1) + '" fill="#F59E0B"/>';
  }
  if (kind === '병아리') {
    return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="' + (r * 0.75).toFixed(1) + '" fill="#FDE047" stroke="#CA8A04" stroke-width="1"/>' +
      '<circle cx="' + (cx - 2) + '" cy="' + cy + '" r="1.2" fill="#1B3A5B"/>' +
      '<polygon points="' + (cx - r * 0.75).toFixed(1) + ',' + cy + ' ' + (cx - r * 1.05).toFixed(1) + ',' + (cy + 1.5) + ' ' + (cx - r * 0.75).toFixed(1) + ',' + (cy + 3) + '" fill="#F97316"/>';
  }
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="1"/>';
}

function kidFaceW108(cx, cy, girl) {
  let s = '';
  if (girl) {
    s += '<path d="M ' + (cx - 18) + ' ' + (cy - 4) + ' Q ' + cx + ' ' + (cy - 26) + ' ' + (cx + 18) + ' ' + (cy - 4) + ' L ' + (cx + 20) + ' ' + (cy + 10) + ' L ' + (cx - 20) + ' ' + (cy + 10) + ' Z" fill="#92400E"/>';
  }
  s += '<path d="M ' + (cx - 15) + ' ' + (cy + 18) + ' Q ' + cx + ' ' + (cy + 12) + ' ' + (cx + 15) + ' ' + (cy + 18) + ' L ' + (cx + 18) + ' ' + (cy + 34) + ' L ' + (cx - 18) + ' ' + (cy + 34) + ' Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="#FDE68A" stroke="#1B3A5B" stroke-width="1.3"/>';
  s += '<path d="M ' + (cx - 14) + ' ' + (cy - 3) + ' Q ' + cx + ' ' + (cy - 19) + ' ' + (cx + 14) + ' ' + (cy - 3) + ' Z" fill="#78350F"/>';
  s += '<circle cx="' + (cx - 5) + '" cy="' + (cy + 1) + '" r="1.6" fill="#1B3A5B"/>';
  s += '<circle cx="' + (cx + 5) + '" cy="' + (cy + 1) + '" r="1.6" fill="#1B3A5B"/>';
  s += '<path d="M ' + (cx - 4) + ' ' + (cy + 6) + ' Q ' + cx + ' ' + (cy + 10) + ' ' + (cx + 4) + ' ' + (cy + 6) + '" fill="none" stroke="#E2553A" stroke-width="1.4"/>';
  return s;
}

/** drawStepCalcw108(input) : 세 수의 덧셈·뺄셈 단계 상자, 순서 트리, 접시 덧셈, 타원 합, 두 가지 순서 트리를 그린다.
 * 필드: mode('plates'|'box'|'tree'|'ovalBox'|'dualTree'), a, b, c, op('+'|'−'), kind, b1..b6, top, left, right, blank
 * 예시: { mode:'box', a:6, b:1, c:2, op:'+', b1:'㉠', b2:'㉡', b3:'㉢', b4:'㉣' } */
function drawStepCalcw108(input) {
  const mode = input.mode || 'box';
  const op = input.op === '-' ? '−' : (input.op || '+');
  if (mode === 'plates') {
    const W = 320, H = 136, counts = [input.a, input.b, input.c], kind = input.kind || '만두';
    let s = svgOpenW108(W, H);
    s += '<rect x="10" y="8" width="300" height="68" rx="8" fill="#F8FCFB" stroke="#176E5C" stroke-width="1.5"/>';
    for (let g = 0; g < 3; g++) {
      const px = 62 + g * 98, py = 48, n = counts[g];
      s += '<ellipse cx="' + px + '" cy="' + (py + 6) + '" rx="38" ry="13" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
      s += '<ellipse cx="' + px + '" cy="' + (py + 5) + '" rx="28" ry="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>';
      for (let i = 0; i < n; i++) {
        const ix = px - (n - 1) * 7.5 + i * 15, iy = py - (i % 2) * 4;
        s += miniIconW108(kind, ix, iy, 7.5);
      }
    }
    const yEq = 92;
    s += boxValW108(38, yEq, 34, 32, input.b1);
    s += '<text x="86" y="' + (yEq + 22) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';
    s += boxValW108(100, yEq, 34, 32, input.b2);
    s += '<text x="148" y="' + (yEq + 22) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';
    s += boxValW108(162, yEq, 34, 32, input.b3);
    s += '<text x="212" y="' + (yEq + 22) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">=</text>';
    s += boxValW108(228, yEq, 38, 32, input.b4);
    return s + '</svg>';
  }
  if (mode === 'box') {
    const W = 260, H = 194;
    let s = svgOpenW108(W, H);
    s += '<text x="112" y="34" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + input.a + ' ' + op + ' ' + input.b + ' ' + op + ' ' + input.c + ' =</text>';
    s += boxValW108(176, 12, 36, 32, input.b4);
    s += '<rect x="36" y="54" width="188" height="128" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="108" y="86" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + input.a + ' ' + op + ' ' + input.b + ' =</text>';
    s += boxValW108(152, 64, 36, 32, input.b1);
    s += '<path d="M 170 98 C 170 116 74 112 74 130" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<polygon points="74,134 70,127 78,127" fill="#ED764B"/>';
    s += boxValW108(56, 136, 36, 32, input.b2);
    s += '<text x="128" y="158" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + op + ' ' + input.c + ' =</text>';
    s += boxValW108(164, 136, 36, 32, input.b3);
    return s + '</svg>';
  }
  if (mode === 'tree') {
    const W = 260, H = 192;
    let s = svgOpenW108(W, H);
    const xa = 48, xb = 96, xc = 144;
    s += '<text x="' + xa + '" y="35" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + input.a + '</text>';
    s += '<text x="72" y="35" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">' + op + '</text>';
    s += '<text x="' + xb + '" y="35" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + input.b + '</text>';
    s += '<text x="120" y="35" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">' + op + '</text>';
    s += '<text x="' + xc + '" y="35" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + input.c + '</text>';
    s += '<text x="172" y="35" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">=</text>';
    s += boxValW108(190, 13, 38, 34, input.b3);
    s += '<path d="M ' + xa + ' 44 L ' + xa + ' 56 L ' + xb + ' 56 L ' + xb + ' 44 M 72 56 L 72 68" fill="none" stroke="#176E5C" stroke-width="1.6"/>';
    s += boxValW108(54, 68, 36, 32, input.b1);
    s += '<path d="M 72 100 L 72 116 L ' + xc + ' 116 L ' + xc + ' 44 M 108 116 L 108 130" fill="none" stroke="#176E5C" stroke-width="1.6"/>';
    s += boxValW108(90, 130, 36, 32, input.b2);
    s += arrowLineW108([[126, 146], [209, 146], [209, 51]], '#ED764B');
    return s + '</svg>';
  }
  if (mode === 'ovalBox') {
    const W = 260, H = 126;
    let s = svgOpenW108(W, H);
    s += '<ellipse cx="94" cy="63" rx="68" ry="48" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
    s += '<text x="94" y="45" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + input.top + '</text>';
    s += '<text x="64" y="86" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + input.left + '</text>';
    s += '<text x="124" y="86" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + input.right + '</text>';
    s += '<line x1="162" y1="63" x2="194" y2="63" stroke="#176E5C" stroke-width="2"/>';
    s += boxValW108(194, 44, 44, 38, input.blank || '□');
    return s + '</svg>';
  }
  const W = 336, H = 216, kind = input.kind || '단추';
  const cols = [input.c1 || '노랑', input.c2 || '분홍', input.c3 || '보라'];
  const nums = [input.a, input.b, input.c];
  let s = svgOpenW108(W, H);
  for (let side = 0; side < 2; side++) {
    const ox = side === 0 ? 10 : 174;
    s += '<rect x="' + ox + '" y="8" width="152" height="58" rx="6" fill="#F8FCFB" stroke="#176E5C" stroke-width="1.2"/>';
    const hx = side === 0 ? ox + 5 : ox + 53;
    s += '<rect x="' + hx + '" y="12" width="94" height="50" rx="6" fill="#D9F0E9" stroke="#ED764B" stroke-width="1.5"/>';
    for (let g = 0; g < 3; g++) {
      const gx = ox + 10 + g * 48, n = nums[g];
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / 3), c = i % 3;
        s += miniIconW108(kind, gx + c * 13 + 6, 21 + r * 14, 4.8, cols[g]);
      }
    }
    const xa = ox + 14, xb = ox + 50, xc = ox + 86;
    s += '<text x="' + xa + '" y="96" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + input.a + '</text>';
    s += '<text x="' + (ox + 32) + '" y="96" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">+</text>';
    s += '<text x="' + xb + '" y="96" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + input.b + '</text>';
    s += '<text x="' + (ox + 68) + '" y="96" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">+</text>';
    s += '<text x="' + xc + '" y="96" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + input.c + '</text>';
    s += '<text x="' + (ox + 104) + '" y="96" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">=</text>';
    s += boxValW108(ox + 116, 76, 30, 28, side === 0 ? input.b3 : input.b6);
    if (side === 0) {
      s += '<path d="M ' + xa + ' 103 L ' + xa + ' 112 L ' + xb + ' 112 L ' + xb + ' 103 M ' + (ox + 32) + ' 112 L ' + (ox + 32) + ' 122" fill="none" stroke="#176E5C" stroke-width="1.4"/>';
      s += boxValW108(ox + 17, 122, 30, 28, input.b1);
      s += '<path d="M ' + (ox + 32) + ' 150 L ' + (ox + 32) + ' 160 L ' + xc + ' 160 L ' + xc + ' 103 M ' + (ox + 59) + ' 160 L ' + (ox + 59) + ' 170" fill="none" stroke="#176E5C" stroke-width="1.4"/>';
      s += boxValW108(ox + 44, 170, 30, 28, input.b2);
      s += arrowLineW108([[ox + 74, 184], [ox + 131, 184], [ox + 131, 108]], '#ED764B');
    } else {
      s += '<path d="M ' + xb + ' 103 L ' + xb + ' 112 L ' + xc + ' 112 L ' + xc + ' 103 M ' + (ox + 68) + ' 112 L ' + (ox + 68) + ' 122" fill="none" stroke="#176E5C" stroke-width="1.4"/>';
      s += boxValW108(ox + 53, 122, 30, 28, input.b4);
      s += '<path d="M ' + xa + ' 103 L ' + xa + ' 160 L ' + (ox + 68) + ' 160 L ' + (ox + 68) + ' 150 M ' + (ox + 41) + ' 160 L ' + (ox + 41) + ' 170" fill="none" stroke="#176E5C" stroke-width="1.4"/>';
      s += boxValW108(ox + 26, 170, 30, 28, input.b5);
      s += arrowLineW108([[ox + 56, 184], [ox + 131, 184], [ox + 131, 108]], '#ED764B');
    }
  }
  return s + '</svg>';
}

/** drawSubScenew108(input) : 세 수의 뺄셈 상황 그림(펭귄, 꽃병, 촛불, 간식 쟁반)과 뺄셈식을 그린다.
 * 필드: theme('penguin'|'flower'|'candle'|'snack'), total, sub1, sub2, b1, b2
 * 예시: { theme:'penguin', total:5, sub1:1, sub2:1, b1:'㉠', b2:'㉡' } */
function drawSubScenew108(input) {
  const W = 320, H = 160;
  const total = input.total, sub1 = input.sub1, sub2 = input.sub2, rem = total - sub1 - sub2;
  const theme = input.theme || 'penguin';
  let s = svgOpenW108(W, H);
  if (theme === 'penguin') {
    s += '<rect x="16" y="10" width="288" height="94" rx="8" fill="#E0F2FE" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<rect x="18" y="68" width="284" height="34" rx="6" fill="#BAE6FD"/>';
    s += '<polygon points="24,68 148,68 158,80 24,80" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>';
    for (let i = 0; i < rem; i++) {
      const px = 42 + i * 24, py = 52;
      s += '<ellipse cx="' + px + '" cy="' + py + '" rx="7" ry="13" fill="#1E293B"/>';
      s += '<ellipse cx="' + px + '" cy="' + (py + 2) + '" rx="4.5" ry="9" fill="#FFFFFF"/>';
      s += '<polygon points="' + (px + 4) + ',' + (py - 8) + ' ' + (px + 9) + ',' + (py - 6) + ' ' + (px + 4) + ',' + (py - 4) + '" fill="#F59E0B"/>';
    }
    for (let i = 0; i < sub1; i++) {
      const px = 172 + i * 26, py = 46 + (i % 2) * 8;
      s += '<path d="M ' + (px - 16) + ' ' + (py + 6) + ' Q ' + (px - 8) + ' ' + (py - 2) + ' ' + (px - 4) + ' ' + py + '" fill="none" stroke="#ED764B" stroke-width="1.4" stroke-dasharray="3,2"/>';
      s += '<ellipse cx="' + px + '" cy="' + py + '" rx="11" ry="6" fill="#1E293B"/>';
      s += '<ellipse cx="' + px + '" cy="' + (py + 2) + '" rx="7" ry="3.5" fill="#FFFFFF"/>';
      s += '<polygon points="' + (px + 10) + ',' + py + ' ' + (px + 15) + ',' + (py + 2) + ' ' + (px + 10) + ',' + (py + 4) + '" fill="#F59E0B"/>';
    }
    for (let i = 0; i < sub2; i++) {
      const px = 242 + i * 22, py = 84 + (i % 2) * 6;
      s += '<circle cx="' + px + '" cy="' + (py - 4) + '" r="6" fill="#1E293B"/>';
      s += '<polygon points="' + (px + 5) + ',' + (py - 5) + ' ' + (px + 9) + ',' + (py - 3) + ' ' + (px + 5) + ',' + (py - 1) + '" fill="#F59E0B"/>';
      s += '<path d="M ' + (px - 9) + ' ' + py + ' Q ' + px + ' ' + (py + 4) + ' ' + (px + 9) + ' ' + py + '" fill="none" stroke="#0284C7" stroke-width="1.4"/>';
    }
  } else if (theme === 'flower') {
    s += '<rect x="16" y="10" width="288" height="94" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    for (let i = 0; i < sub1; i++) {
      const fx = 36 + i * 24, fy = 78 - (i % 2) * 14;
      s += '<line x1="' + fx + '" y1="' + fy + '" x2="' + (fx - 8) + '" y2="' + (fy + 16) + '" stroke="#15803D" stroke-width="2"/>';
      s += '<circle cx="' + fx + '" cy="' + fy + '" r="6.5" fill="#E2553A" stroke="#991B1B" stroke-width="1"/>';
    }
    s += '<path d="M 142 52 L 158 52 L 164 88 Q 150 96 136 88 Z" fill="#F8FAFC" stroke="#176E5C" stroke-width="1.6"/>';
    for (let i = 0; i < rem; i++) {
      const fx = 150 + (i - (rem - 1) / 2) * 13, fy = 32 + (i % 2) * 5;
      s += '<line x1="150" y1="54" x2="' + fx + '" y2="' + fy + '" stroke="#15803D" stroke-width="1.8"/>';
      s += '<circle cx="' + fx + '" cy="' + fy + '" r="6" fill="#E2553A" stroke="#991B1B" stroke-width="1"/>';
    }
    for (let i = 0; i < sub2; i++) {
      const fx = 204 + i * 24, fy = 82 - (i % 2) * 10;
      s += '<line x1="' + (fx - 12) + '" y1="' + (fy + 6) + '" x2="' + fx + '" y2="' + fy + '" stroke="#15803D" stroke-width="2"/>';
      s += '<circle cx="' + fx + '" cy="' + fy + '" r="6.5" fill="#E2553A" stroke="#991B1B" stroke-width="1"/>';
    }
  } else if (theme === 'candle') {
    s += '<rect x="16" y="10" width="288" height="94" rx="8" fill="#FFFBEB" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<rect x="28" y="80" width="264" height="16" rx="3" fill="#D97706" stroke="#92400E" stroke-width="1.2"/>';
    const gap = Math.min(30, Math.floor(236 / total));
    const startX = 160 - ((total - 1) * gap) / 2;
    for (let i = 0; i < total; i++) {
      const cx = startX + i * gap;
      s += '<rect x="' + (cx - 4) + '" y="46" width="8" height="34" rx="2" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.2"/>';
      s += '<line x1="' + cx + '" y1="41" x2="' + cx + '" y2="46" stroke="#1B3A5B" stroke-width="1.3"/>';
      if (i < sub1) {
        s += '<path d="M ' + cx + ' 39 Q ' + (cx - 5) + ' 31 ' + cx + ' 25 Q ' + (cx + 5) + ' 19 ' + cx + ' 14" fill="none" stroke="#94A3B8" stroke-width="1.6"/>';
      } else if (i < sub1 + rem) {
        s += '<path d="M ' + cx + ' 26 Q ' + (cx + 6) + ' 35 ' + cx + ' 41 Q ' + (cx - 6) + ' 35 ' + cx + ' 26 Z" fill="#F97316" stroke="#E2553A" stroke-width="0.8"/>';
      } else {
        s += '<line x1="' + (cx - 5) + '" y1="32" x2="' + (cx + 5) + '" y2="40" stroke="#ED764B" stroke-width="1.6"/>';
      }
    }
  } else {
    s += '<rect x="16" y="10" width="288" height="94" rx="8" fill="#F8FCFB" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<polygon points="94,54 210,54 220,88 84,88" fill="#FEF3C7" stroke="#92400E" stroke-width="1.5"/>';
    for (let i = 0; i < rem; i++) {
      s += miniIconW108('사탕', 112 + i * 20, 72, 7.5, '초록');
    }
    s += '<rect x="26" y="22" width="60" height="26" rx="10" fill="#FDE68A" stroke="#92400E" stroke-width="1.2"/>';
    for (let i = 0; i < sub1; i++) {
      s += miniIconW108('사탕', 38 + i * 15, 35, 6.5, '초록');
    }
    s += '<rect x="228" y="22" width="66" height="28" rx="10" fill="#FDE68A" stroke="#92400E" stroke-width="1.2"/>';
    for (let i = 0; i < sub2; i++) {
      s += miniIconW108('사탕', 240 + (i % 3) * 16, 30 + Math.floor(i / 3) * 13, 6, '초록');
    }
  }
  s += '<text x="108" y="142" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">' + total + ' − ' + sub1 + ' −</text>';
  s += boxValW108(150, 119, 34, 32, input.b1);
  s += '<text x="200" y="142" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">=</text>';
  s += boxValW108(216, 119, 34, 32, input.b2);
  return s + '</svg>';
}

/** drawCountJumpw108(input) : 10개가 되는 두 물건 줄과 1~10 이어 세기 화살표 및 덧셈식을 그린다.
 * 필드: a, b, kind1, color1, kind2, color2, labels(길이 10 배열), ansBox
 * 예시: { a:7, b:3, kind1:'풍선', color1:'파랑', kind2:'풍선', color2:'빨강', labels:[1,2,'㉠',4,5,6,7,'㉡',9,'㉢'], ansBox:'㉣' } */
function drawCountJumpw108(input) {
  const W = 336, H = 170;
  let s = svgOpenW108(W, H);
  for (let i = 0; i < 10; i++) {
    const cx = 24 + i * 32;
    const isFirst = i < input.a;
    s += miniIconW108(isFirst ? input.kind1 : input.kind2, cx, 26, 11, isFirst ? input.color1 : input.color2);
    const lb = input.labels[i];
    if (typeof lb === 'string') {
      s += boxValW108(cx - 13, 56, 26, 26, lb);
    } else {
      s += '<text x="' + cx + '" y="75" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + lb + '</text>';
    }
    if (i < 9) {
      const x1 = cx + 3, x2 = cx + 29, xm = cx + 16;
      s += '<path d="M ' + x1 + ' 90 Q ' + xm + ' 104 ' + x2 + ' 90" fill="none" stroke="#ED764B" stroke-width="1.5"/>';
      s += '<polygon points="' + x2 + ',89 ' + (x2 - 5) + ',92 ' + (x2 - 2) + ',96" fill="#ED764B"/>';
    }
  }
  s += '<text x="144" y="146" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">' + input.a + ' + ' + input.b + ' =</text>';
  s += boxValW108(186, 123, 36, 32, input.ansBox);
  return s + '</svg>';
}

/** drawTenMakew108(input) : 10칸 배열판(색칠, 좌우 묶음, 말풍선 덧셈·뺄셈, 두 줄 비교 뺄셈)을 그린다.
 * 필드: mode('colorFrame'|'splitRow10'|'speechAdd'|'compareSub'|'speechSub'), a, b, color1, color2, shape1, shape2, kind, kind2, b1..b4, girl, endJosa
 * 예시: { mode:'colorFrame', a:3, color1:'초록', color2:'보라', b1:'㉠', b2:'㉡' } */
function drawTenMakew108(input) {
  const mode = input.mode || 'colorFrame';
  if (mode === 'colorFrame') {
    const W = 280, H = 152;
    let s = svgOpenW108(W, H);
    const ox = 45, oy = 12, cw = 38;
    s += '<rect x="' + ox + '" y="' + oy + '" width="190" height="76" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    for (let i = 0; i < 10; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      const x = ox + c * cw, y = oy + r * cw;
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + cw + '" fill="none" stroke="#176E5C" stroke-width="1.2"/>';
      const fill = colorHexW108(i < input.a ? input.color1 : input.color2);
      s += '<rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="26" height="26" rx="3" fill="' + fill + '" opacity="0.82" stroke="#1B3A5B" stroke-width="1"/>';
    }
    s += boxValW108(68, 106, 34, 32, input.b1);
    s += '<text x="116" y="128" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">+</text>';
    s += boxValW108(130, 106, 34, 32, input.b2);
    s += '<text x="194" y="128" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">= 10</text>';
    return s + '</svg>';
  }
  if (mode === 'splitRow10') {
    const W = 336, H = 122, a = input.a, b = 10 - a;
    let s = svgOpenW108(W, H);
    s += '<rect x="10" y="12" width="316" height="46" rx="6" fill="#F8FCFB" stroke="#176E5C" stroke-width="1.6"/>';
    const w1 = a * 29, w2 = b * 29;
    s += '<rect x="16" y="18" width="' + w1 + '" height="34" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.3"/>';
    for (let i = 0; i < a; i++) s += miniIconW108(input.kind, 30.5 + i * 29, 35, 9.5, input.color1);
    const x2 = 28 + w1;
    s += '<rect x="' + x2 + '" y="18" width="' + w2 + '" height="34" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.3"/>';
    for (let i = 0; i < b; i++) s += miniIconW108(input.kind, x2 + 14.5 + i * 29, 35, 9.5, input.color1);
    s += boxValW108(96, 76, 34, 32, input.b1);
    s += '<text x="144" y="98" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">+</text>';
    s += boxValW108(158, 76, 34, 32, input.b2);
    s += '<text x="222" y="98" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">= 10</text>';
    return s + '</svg>';
  }
  if (mode === 'compareSub') {
    const W = 320, H = 156;
    let s = svgOpenW108(W, H);
    s += '<rect x="14" y="10" width="292" height="84" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    for (let i = 0; i < 10; i++) {
      s += miniIconW108(input.kind, 34 + i * 28, 33, 9.5, input.color1);
    }
    for (let i = 0; i < input.b; i++) {
      s += miniIconW108(input.kind2 || input.kind, 34 + i * 28, 70, 8.5, input.color2);
    }
    s += '<text x="134" y="132" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">10 − ' + input.b + ' =</text>';
    s += boxValW108(184, 109, 38, 34, input.b1 || '□');
    return s + '</svg>';
  }
  const W = 324, H = 232, ox = 72, oy = 10, cw = 34;
  let s = svgOpenW108(W, H);
  s += '<rect x="' + ox + '" y="' + oy + '" width="170" height="68" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  for (let i = 0; i < 10; i++) {
    const r = Math.floor(i / 5), c = i % 5;
    const x = ox + c * cw, y = oy + r * cw;
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + cw + '" fill="none" stroke="#176E5C" stroke-width="1.1"/>';
    if (mode === 'speechAdd') {
      const first = i < input.a;
      s += miniIconW108(first ? input.shape1 : input.shape2, x + 17, y + 17, 10, first ? input.color1 : input.color2);
    } else {
      s += miniIconW108(input.kind, x + 17, y + 17, 10, input.color1);
      if (i >= 10 - input.b) {
        s += '<line x1="' + (x + 6) + '" y1="' + (y + 28) + '" x2="' + (x + 28) + '" y2="' + (y + 6) + '" stroke="#E2553A" stroke-width="2.4"/>';
      }
    }
  }
  s += '<path d="M 14 92 L 248 92 L 248 160 L 268 172 L 248 180 L 248 218 L 14 218 Z" fill="#F8FCFB" stroke="#176E5C" stroke-width="1.5"/>';
  s += kidFaceW108(294, 174, input.girl);
  if (mode === 'speechAdd') {
    s += '<text x="34" y="122" font-size="15" font-weight="bold" fill="#1B3A5B">나는</text>';
    s += miniIconW108(input.shape1, 78, 117, 8.5, input.color1);
    s += '<text x="94" y="122" font-size="15" font-weight="bold" fill="#1B3A5B">모양</text>';
    s += boxValW108(128, 102, 28, 26, input.b1);
    s += '<text x="162" y="122" font-size="15" font-weight="bold" fill="#1B3A5B">개와</text>';
    s += miniIconW108(input.shape2, 62, 155, 8.5, input.color2);
    s += '<text x="78" y="160" font-size="15" font-weight="bold" fill="#1B3A5B">모양</text>';
    s += boxValW108(112, 140, 28, 26, input.b2);
    s += '<text x="146" y="160" font-size="15" font-weight="bold" fill="#1B3A5B">개로</text>';
    s += boxValW108(24, 180, 28, 26, input.b3);
    s += '<text x="62" y="199" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">+</text>';
    s += boxValW108(72, 180, 28, 26, input.b4);
    s += '<text x="106" y="199" font-size="15" font-weight="bold" fill="#1B3A5B">= 10을 만들었어.</text>';
  } else {
    s += miniIconW108(input.kind, 48, 117, 8.5, input.color1);
    s += '<text x="64" y="122" font-size="15" font-weight="bold" fill="#1B3A5B">모양</text>';
    s += boxValW108(98, 102, 28, 26, input.b1);
    s += '<text x="132" y="122" font-size="15" font-weight="bold" fill="#1B3A5B">개에서</text>';
    s += boxValW108(68, 140, 28, 26, input.b2);
    s += '<text x="102" y="160" font-size="15" font-weight="bold" fill="#1B3A5B">개를 빼면</text>';
    s += '<text x="36" y="199" font-size="15" font-weight="bold" fill="#1B3A5B">10 −</text>';
    s += boxValW108(76, 180, 28, 26, input.b3);
    s += '<text x="115" y="199" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">=</text>';
    s += boxValW108(126, 180, 28, 26, input.b4);
    s += '<text x="158" y="199" font-size="15" font-weight="bold" fill="#1B3A5B">' + escW108(input.endJosa || '이야.') + '</text>';
  }
  return s + '</svg>';
}

/** drawTenWheelw108(input) : 합이 10이 되는 덧셈 바퀴(8칸) 또는 4칸 타원을 그린다.
 * 필드: mode('wheel'|'oval4'), sectors([{left, right}])
 * 예시: { mode:'oval4', sectors:[{left:7,right:'㉠'},{left:'㉡',right:6},{left:'㉢',right:4},{left:8,right:'㉣'}] } */
function drawTenWheelw108(input) {
  function drawSectorExpr(cx, cy, left, right) {
    let out = '';
    if (typeof left === 'string') {
      out += boxValW108(cx - 26, cy - 13, 25, 25, left);
      out += '<text x="' + (cx + 14) + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">+' + right + '</text>';
    } else if (typeof right === 'string') {
      out += '<text x="' + (cx - 14) + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + left + '+</text>';
      out += boxValW108(cx + 2, cy - 13, 25, 25, right);
    } else {
      out += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + left + '+' + right + '</text>';
    }
    return out;
  }
  if (input.mode === 'oval4') {
    const W = 290, H = 172, cx = 145, cy = 86;
    let s = svgOpenW108(W, H);
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="128" ry="72" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<line x1="17" y1="' + cy + '" x2="273" y2="' + cy + '" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<line x1="' + cx + '" y1="14" x2="' + cx + '" y2="158" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="23" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + cx + '" y="' + (cy + 7) + '" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">10</text>';
    const pos = [[86, 52], [204, 52], [86, 120], [204, 120]];
    for (let i = 0; i < 4; i++) s += drawSectorExpr(pos[i][0], pos[i][1], input.sectors[i].left, input.sectors[i].right);
    return s + '</svg>';
  }
  const W = 304, H = 296, cx = 152, cy = 148, ro = 136, ri = 28;
  let s = svgOpenW108(W, H);
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + ro + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  for (let k = 0; k < 8; k++) {
    const ang = -Math.PI / 2 + k * Math.PI / 4;
    s += '<line x1="' + (cx + Math.cos(ang) * ri).toFixed(1) + '" y1="' + (cy + Math.sin(ang) * ri).toFixed(1) +
      '" x2="' + (cx + Math.cos(ang) * ro).toFixed(1) + '" y2="' + (cy + Math.sin(ang) * ro).toFixed(1) + '" stroke="#176E5C" stroke-width="1.4"/>';
    const mid = ang + Math.PI / 8;
    const sx = Math.round(cx + Math.cos(mid) * 90), sy = Math.round(cy + Math.sin(mid) * 90);
    s += drawSectorExpr(sx, sy, input.sectors[k].left, input.sectors[k].right);
  }
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + ri + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>';
  s += '<text x="' + cx + '" y="' + (cy + 7) + '" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">10</text>';
  return s + '</svg>';
}

/** drawShapeSubw108(input) : 네모·동그라미·세모 모양의 생활 물건 상자와 뺄셈식을 그린다.
 * 필드: items([{shape:'네모'|'동그라미'|'세모', sub:number}]), b1, b2, b3
 * 예시: { items:[{shape:'네모',sub:0},{shape:'동그라미',sub:1}], b1:'㉠', b2:'㉡', b3:'㉢' } */
function drawShapeSubw108(input) {
  const W = 320, H = 224;
  let s = svgOpenW108(W, H);
  s += '<rect x="12" y="10" width="296" height="160" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  const pal = ['#FDE68A', '#BAE6FD', '#BBF7D0', '#FBCFE8', '#DDD6FE', '#FED7AA'];
  for (let i = 0; i < input.items.length; i++) {
    const r = Math.floor(i / 6), c = i % 6;
    const cx = 41 + c * 47, cy = 38 + r * 52;
    const it = input.items[i], fill = pal[(it.sub + i) % pal.length];
    if (it.shape === '네모') {
      if (it.sub % 3 === 0) {
        s += '<rect x="' + (cx - 16) + '" y="' + (cy - 13) + '" width="32" height="26" fill="' + fill + '" stroke="#1B3A5B" stroke-width="1.5"/>';
        s += '<line x1="' + cx + '" y1="' + (cy - 13) + '" x2="' + cx + '" y2="' + (cy + 13) + '" stroke="#1B3A5B" stroke-width="1"/>';
        s += '<line x1="' + (cx - 16) + '" y1="' + cy + '" x2="' + (cx + 16) + '" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1"/>';
      } else if (it.sub % 3 === 1) {
        s += '<rect x="' + (cx - 13) + '" y="' + (cy - 16) + '" width="26" height="32" fill="' + fill + '" stroke="#1B3A5B" stroke-width="1.5"/>';
        s += '<rect x="' + (cx - 8) + '" y="' + (cy - 10) + '" width="16" height="8" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1"/>';
      } else {
        s += '<rect x="' + (cx - 17) + '" y="' + (cy - 11) + '" width="34" height="22" fill="' + fill + '" stroke="#1B3A5B" stroke-width="1.5"/>';
        s += '<polyline points="' + (cx - 17) + ',' + (cy - 11) + ' ' + cx + ',' + (cy + 1) + ' ' + (cx + 17) + ',' + (cy - 11) + '" fill="none" stroke="#1B3A5B" stroke-width="1.1"/>';
      }
    } else if (it.shape === '동그라미') {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="15" fill="' + fill + '" stroke="#1B3A5B" stroke-width="1.5"/>';
      if (it.sub % 2 === 0) {
        s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - 9) + '" stroke="#1B3A5B" stroke-width="1.4"/>';
        s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 7) + '" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1.4"/>';
      } else {
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1"/>';
      }
    } else {
      s += '<polygon points="' + cx + ',' + (cy - 16) + ' ' + (cx - 17) + ',' + (cy + 14) + ' ' + (cx + 17) + ',' + (cy + 14) + '" fill="' + fill + '" stroke="#1B3A5B" stroke-width="1.5"/>';
      if (it.sub % 2 === 0) {
        s += '<polygon points="' + cx + ',' + (cy - 5) + ' ' + (cx - 7) + ',' + (cy + 9) + ' ' + (cx + 7) + ',' + (cy + 9) + '" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1"/>';
      }
    }
  }
  s += boxValW108(78, 182, 34, 32, input.b1);
  s += '<text x="128" y="204" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">−</text>';
  s += boxValW108(144, 182, 34, 32, input.b2);
  s += '<text x="194" y="204" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">=</text>';
  s += boxValW108(210, 182, 34, 32, input.b3);
  return s + '</svg>';
}

/** drawThreeGroupw108(input) : 세 묶음 물건(구슬 줄, 화살, 자동차)과 빈 10칸 배열판 2개 및 덧셈식을 그린다.
 * 필드: style('beads'|'darts'|'cars'), counts([a,b,c]), colors([c1,c2,c3]), b1, b2, b3
 * 예시: { style:'beads', counts:[4,6,3], colors:['빨강','파랑','초록'], b1:'㉠', b2:'㉡', b3:'㉢' } */
function drawThreeGroupw108(input) {
  const W = 320, H = 212;
  const counts = input.counts, cols = input.colors || ['빨강', '파랑', '초록'];
  let s = svgOpenW108(W, H);
  if (input.style === 'beads') {
    s += '<rect x="52" y="12" width="216" height="7" rx="3" fill="#D97706" stroke="#92400E" stroke-width="1.2"/>';
    for (let g = 0; g < 3; g++) {
      const x = 92 + g * 68, n = counts[g];
      s += '<line x1="' + x + '" y1="19" x2="' + x + '" y2="96" stroke="#78350F" stroke-width="1.5"/>';
      for (let i = 0; i < n; i++) {
        s += miniIconW108('구슬', x, 27 + i * 9, 4.4, cols[g]);
      }
    }
  } else {
    for (let g = 0; g < 3; g++) {
      const gx = 16 + g * 100, n = counts[g], hex = colorHexW108(cols[g]);
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / 5), c = i % 5;
        const cx = gx + 10 + c * 18, cy = 28 + r * 32;
        if (input.style === 'cars') {
          s += '<rect x="' + (cx - 7) + '" y="' + cy + '" width="14" height="7" rx="2" fill="' + hex + '" stroke="#1B3A5B" stroke-width="0.9"/>';
          s += '<rect x="' + (cx - 4) + '" y="' + (cy - 4) + '" width="8" height="5" rx="1.5" fill="' + hex + '" stroke="#1B3A5B" stroke-width="0.9"/>';
          s += '<circle cx="' + (cx - 4) + '" cy="' + (cy + 8) + '" r="2" fill="#1B3A5B"/>';
          s += '<circle cx="' + (cx + 4) + '" cy="' + (cy + 8) + '" r="2" fill="#1B3A5B"/>';
        } else {
          s += '<line x1="' + cx + '" y1="' + (cy - 8) + '" x2="' + cx + '" y2="' + (cy + 8) + '" stroke="#1B3A5B" stroke-width="1.3"/>';
          s += '<ellipse cx="' + cx + '" cy="' + (cy - 7) + '" rx="3.2" ry="4.5" fill="' + hex + '"/>';
          s += '<polygon points="' + cx + ',' + (cy + 10) + ' ' + (cx - 2.5) + ',' + (cy + 5) + ' ' + (cx + 2.5) + ',' + (cy + 5) + '" fill="#64748B"/>';
        }
      }
    }
  }
  for (let f = 0; f < 2; f++) {
    const fx = 22 + f * 146, fy = 106;
    s += '<rect x="' + fx + '" y="' + fy + '" width="130" height="52" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    for (let i = 1; i < 5; i++) {
      s += '<line x1="' + (fx + i * 26) + '" y1="' + fy + '" x2="' + (fx + i * 26) + '" y2="' + (fy + 52) + '" stroke="#176E5C" stroke-width="1"/>';
    }
    s += '<line x1="' + fx + '" y1="' + (fy + 26) + '" x2="' + (fx + 130) + '" y2="' + (fy + 26) + '" stroke="#176E5C" stroke-width="1"/>';
  }
  s += '<text x="64" y="194" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">' + counts[0] + ' +</text>';
  s += boxValW108(88, 171, 34, 32, input.b1);
  s += '<text x="136" y="194" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">+</text>';
  s += boxValW108(150, 171, 34, 32, input.b2);
  s += '<text x="200" y="194" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">=</text>';
  s += boxValW108(216, 171, 38, 32, input.b3);
  return s + '</svg>';
}

/** drawListTablew108(input) : 세 칸 분류 목록 표와 세 수의 덧셈식을 그린다.
 * 필드: headers([h1,h2,h3]), cols([arr1,arr2,arr3]), unit, b1..b4
 * 예시: { headers:['동화책','위인전','문제집'], cols:[['어린왕자','백설공주'],['이순신','세종대왕','유관순'],['수학','국어']], unit:'권', b1:'㉠', b2:'㉡', b3:'㉢', b4:'㉣' } */
function drawListTablew108(input) {
  const maxLen = Math.max(input.cols[0].length, input.cols[1].length, input.cols[2].length);
  const bodyH = maxLen * 23 + 14, tableH = 34 + bodyH;
  const W = 324, H = tableH + 68;
  let s = svgOpenW108(W, H);
  s += '<rect x="12" y="10" width="300" height="34" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<rect x="12" y="44" width="300" height="' + bodyH + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<line x1="112" y1="10" x2="112" y2="' + (10 + tableH) + '" stroke="#176E5C" stroke-width="1.4"/>';
  s += '<line x1="212" y1="10" x2="212" y2="' + (10 + tableH) + '" stroke="#176E5C" stroke-width="1.4"/>';
  for (let c = 0; c < 3; c++) {
    const cx = 62 + c * 100;
    s += '<text x="' + cx + '" y="33" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + escW108(input.headers[c]) + '</text>';
    const list = input.cols[c];
    const startY = 44 + (bodyH - list.length * 23) / 2 + 17;
    for (let r = 0; r < list.length; r++) {
      s += '<text x="' + cx + '" y="' + (startY + r * 23).toFixed(1) + '" text-anchor="middle" font-size="15" fill="#1B3A5B">' + escW108(list[r]) + '</text>';
    }
  }
  const ey = 24 + tableH;
  s += boxValW108(32, ey, 32, 30, input.b1);
  s += '<text x="77" y="' + (ey + 21) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';
  s += boxValW108(90, ey, 32, 30, input.b2);
  s += '<text x="135" y="' + (ey + 21) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';
  s += boxValW108(148, ey, 32, 30, input.b3);
  s += '<text x="195" y="' + (ey + 21) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">=</text>';
  s += boxValW108(210, ey, 36, 30, input.b4);
  s += '<text x="252" y="' + (ey + 21) + '" font-size="16" font-weight="bold" fill="#1B3A5B">(' + escW108(input.unit) + ')</text>';
  return s + '</svg>';
}

const NEW_TOOLS = {
  drawStepCalcw108: drawStepCalcw108,
  drawSubScenew108: drawSubScenew108,
  drawCountJumpw108: drawCountJumpw108,
  drawTenMakew108: drawTenMakew108,
  drawTenWheelw108: drawTenWheelw108,
  drawShapeSubw108: drawShapeSubw108,
  drawThreeGroupw108: drawThreeGroupw108,
  drawListTablew108: drawListTablew108
};

REGISTER((function (H) {
  const T = [];

  function fmtTuple(arr) {
    return arr.map(x => '$' + x + '$').join(', ');
  }

  function tupleChoices(R, ansArr, candArrs) {
    const corr = fmtTuple(ansArr);
    const seen = new Set([corr]);
    const wrongs = [];
    function pushCand(arr) {
      if (!arr.every(v => Number.isInteger(v) && v >= 1)) return;
      const s = fmtTuple(arr);
      if (!seen.has(s)) { seen.add(s); wrongs.push(s); }
    }
    for (const c of candArrs) pushCand(c);
    const deltas = [1, -1, 2, -2, 3, 4];
    for (const d of deltas) {
      for (let i = ansArr.length - 1; i >= 0; i--) {
        const cp = ansArr.slice();
        cp[i] += d;
        pushCand(cp);
      }
      if (wrongs.length >= 6) break;
    }
    return H.choices(R, corr, wrongs);
  }

  function pickAddTriple9(R) {
    const a = R.int(1, 6);
    const b = R.int(1, 8 - a);
    const c = R.int(1, 9 - a - b);
    return [a, b, c];
  }

  function pickSubTriple9(R) {
    const rem = R.int(1, 6);
    const b = R.int(1, 8 - rem);
    const c = R.int(1, 9 - rem - b);
    return [rem + b + c, b, c, rem];
  }

  // 묶음 1 (번호 1, 2, 3) - 3단계
  T.push({
    id: 'w10801',
    name: '그림을 보고 세 수의 덧셈식 만들기 (1)',
    pages: [1, 2, 3],
    level: 3,
    gen(R) {
      const [a, b, c] = pickAddTriple9(R);
      const sum = a + b + c;
      const kinds = R.sample(['사과', '귤', '토마토', '당근', '송편', '별', '축구공', '농구공', '배구공', '야구공'], 3);
      const { choices, answer } = tupleChoices(R, [b, c, sum], [
        [c, b, sum], [b, c, sum + 1], [b, c, sum - 1], [a, b, sum], [b + 1, c, sum + 1]
      ]);
      return {
        question: '그림을 보고 왼쪽부터 차례로 세어 덧셈식을 만들 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$' + a + ' +$ ㉠ $+$ ㉡ $=$ ㉢',
        figure: {
          tool: 'drawItemsE23H',
          input: { mode: 'multiCluster', groups: [{ kind: kinds[0], count: a }, { kind: kinds[1], count: b }, { kind: kinds[2], count: c }] }
        },
        choices,
        answer,
        solution: '왼쪽부터 차례로 세면 $' + a + '$개, $' + b + '$개, $' + c + '$개이므로 $' + a + '+' + b + '+' + c + '=' + sum + '$이다.'
      };
    }
  });

  // 묶음 1 (번호 4) - 3단계
  T.push({
    id: 'w10802',
    name: '그림을 보고 세 수의 덧셈식 만들기 (2)',
    pages: [4],
    level: 3,
    gen(R) {
      const [a, b, c] = pickAddTriple9(R);
      const sum = a + b + c;
      const kind = R.pick(['만두', '송편', '빵', '도넛', '귤', '딸기']);
      const { choices, answer } = tupleChoices(R, [a, b, c, sum], [
        [a, b, c, sum + 1], [a, b, c, sum - 1], [b, a, c, sum], [a, c, b, sum], [a + 1, b, c, sum + 1]
      ]);
      return {
        question: '접시에 담긴 수를 왼쪽부터 차례로 세어 덧셈식을 만들 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepCalcw108',
          input: { mode: 'plates', a, b, c, kind, b1: '㉠', b2: '㉡', b3: '㉢', b4: '㉣' }
        },
        choices,
        answer,
        solution: '세 접시에 각각 $' + a + '$개, $' + b + '$개, $' + c + '$개 있으므로 $' + a + '+' + b + '+' + c + '=' + sum + '$이다.'
      };
    }
  });

  // 묶음 2 (번호 5) - 3단계
  T.push({
    id: 'w10803',
    name: '세 수의 덧셈 합을 차례로 구하기',
    pages: [5],
    level: 3,
    gen(R) {
      const seen = new Set();
      const exprs = [];
      while (exprs.length < 3) {
        const [a, b, c] = pickAddTriple9(R);
        const key = a + '+' + b + '+' + c;
        if (!seen.has(key)) {
          seen.add(key);
          exprs.push({ a, b, c, s: a + b + c });
        }
      }
      const marks = ['㉠', '㉡', '㉢'];
      const lines = exprs.map((e, i) => e.a + ' + ' + e.b + ' + ' + e.c + ' = ' + marks[i]);
      const ans = exprs.map(e => e.s);
      const { choices, answer } = tupleChoices(R, ans, [
        [ans[0] + 1, ans[1], ans[2]],
        [ans[0], ans[1] + 1, ans[2]],
        [ans[0], ans[1], ans[2] + 1],
        [ans[1], ans[0], ans[2]],
        [ans[0] - 1, ans[1] + 1, ans[2]]
      ]);
      return {
        question: '세 수의 합을 각각 구하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTextBoxE26H', input: { mode: 'eqList', lines } },
        choices,
        answer,
        solution: '차례로 더하면 ㉠은 $' + ans[0] + '$, ㉡은 $' + ans[1] + '$, ㉢은 $' + ans[2] + '$이다.'
      };
    }
  });

  // 묶음 3 (번호 6) - 2단계
  T.push({
    id: 'w10804',
    name: '세 수의 덧셈하기',
    pages: [6],
    level: 2,
    gen(R) {
      const [a, b, c] = pickAddTriple9(R);
      const sum = a + b + c;
      return {
        question: '세 수의 합을 구해 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawDiagramE26H', input: { mode: 'singleEq', eq: a + ' + ' + b + ' + ' + c + ' = □', boxed: true } },
        answer: sum,
        solution: '$' + a + '+' + b + '=' + (a + b) + '$이고, $' + (a + b) + '+' + c + '=' + sum + '$이다.'
      };
    }
  });

  // 묶음 4 (번호 7) - 3단계
  T.push({
    id: 'w10805',
    name: '앞에서부터 차례로 세 수 더하기 (상자)',
    pages: [7],
    level: 3,
    gen(R) {
      const [a, b, c] = pickAddTriple9(R);
      const s1 = a + b, sum = s1 + c;
      const { choices, answer } = tupleChoices(R, [s1, s1, sum, sum], [
        [s1, s1 + 1, sum, sum],
        [s1 + 1, s1 + 1, sum + 1, sum + 1],
        [s1, c, sum, sum],
        [sum, s1, s1, sum],
        [s1, s1, sum - 1, sum - 1]
      ]);
      return {
        question: '계산 순서에 맞게 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepCalcw108',
          input: { mode: 'box', a, b, c, op: '+', b1: '㉠', b2: '㉡', b3: '㉢', b4: '㉣' }
        },
        choices,
        answer,
        solution: '$' + a + '+' + b + '=' + s1 + '$이고 $' + s1 + '+' + c + '=' + sum + '$이므로 차례로 $' + s1 + '$, $' + s1 + '$, $' + sum + '$, $' + sum + '$이다.'
      };
    }
  });

  // 묶음 4 (번호 8) - 3단계
  T.push({
    id: 'w10806',
    name: '앞에서부터 차례로 세 수 더하기 (순서도)',
    pages: [8],
    level: 3,
    gen(R) {
      const [a, b, c] = pickAddTriple9(R);
      const s1 = a + b, sum = s1 + c;
      const { choices, answer } = tupleChoices(R, [s1, sum, sum], [
        [b + c, sum, sum],
        [s1 + 1, sum + 1, sum + 1],
        [s1, sum - 1, sum - 1],
        [sum, s1, sum],
        [s1 - 1, sum - 1, sum - 1]
      ]);
      return {
        question: '계산 순서에 맞게 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepCalcw108',
          input: { mode: 'tree', a, b, c, op: '+', b1: '㉠', b2: '㉡', b3: '㉢' }
        },
        choices,
        answer,
        solution: '앞의 두 수를 더하면 ㉠은 $' + s1 + '$이고, 여기에 $' + H.m(c, '을를') + ' 더하면 ㉡과 ㉢은 $' + sum + '$이다.'
      };
    }
  });

  // 묶음 5 (번호 9, 10, 11, 12, 13, 14) - 3단계
  T.push({
    id: 'w10807',
    name: '그림을 보고 세 수의 뺄셈식 만들기',
    pages: [9, 10, 11, 12, 13, 14],
    level: 3,
    gen(R) {
      const [total, sub1, sub2, rem] = pickSubTriple9(R);
      let theme = R.pick(['penguin', 'flower', 'snack']);
      if (theme === 'penguin' && rem > 5) theme = 'snack';
      const { choices, answer } = tupleChoices(R, [sub2, rem], [
        [rem, sub2],
        [sub2, rem + 1],
        [sub2 + 1, rem],
        [sub1, rem],
        [sub2, total - sub1]
      ]);
      return {
        question: '그림의 뺄셈식에서 ㉠과 ㉡에 들어갈 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubScenew108',
          input: { theme, total, sub1, sub2, b1: '㉠', b2: '㉡' }
        },
        choices,
        answer,
        solution: '$' + total + '-' + sub1 + '-' + sub2 + '=' + rem + '$이므로 ㉠은 $' + sub2 + '$, ㉡은 $' + rem + '$이다.'
      };
    }
  });

  // 묶음 6 (번호 15) - 3단계
  T.push({
    id: 'w10808',
    name: '앞에서부터 차례로 세 수 빼기 (상자)',
    pages: [15],
    level: 3,
    gen(R) {
      const [a, b, c, rem] = pickSubTriple9(R);
      const s1 = a - b;
      const { choices, answer } = tupleChoices(R, [s1, s1, rem, rem], [
        [s1 + 1, s1 + 1, rem + 1, rem + 1],
        [s1, s1, rem + 1, rem + 1],
        [rem, s1, s1, rem],
        [s1 - 1, s1 - 1, rem - 1, rem - 1],
        [s1, c, rem, rem]
      ]);
      return {
        question: '계산 순서에 맞게 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepCalcw108',
          input: { mode: 'box', a, b, c, op: '−', b1: '㉠', b2: '㉡', b3: '㉢', b4: '㉣' }
        },
        choices,
        answer,
        solution: '$' + a + '-' + b + '=' + s1 + '$이고 $' + s1 + '-' + c + '=' + rem + '$이므로 차례로 $' + s1 + '$, $' + s1 + '$, $' + rem + '$, $' + rem + '$이다.'
      };
    }
  });

  // 묶음 6 (번호 16) - 3단계
  T.push({
    id: 'w10809',
    name: '앞에서부터 차례로 세 수 빼기 (순서도)',
    pages: [16],
    level: 3,
    gen(R) {
      const [a, b, c, rem] = pickSubTriple9(R);
      const s1 = a - b;
      const { choices, answer } = tupleChoices(R, [s1, rem, rem], [
        [s1 + 1, rem + 1, rem + 1],
        [s1, rem + 1, rem + 1],
        [rem, s1, rem],
        [s1 - 1, rem, rem],
        [a - c, rem, rem]
      ]);
      return {
        question: '계산 순서에 맞게 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepCalcw108',
          input: { mode: 'tree', a, b, c, op: '−', b1: '㉠', b2: '㉡', b3: '㉢' }
        },
        choices,
        answer,
        solution: '앞의 수에서 먼저 빼면 ㉠은 $' + s1 + '$이고, 다시 $' + H.m(c, '을를') + ' 빼면 ㉡과 ㉢은 $' + rem + '$이다.'
      };
    }
  });

  // 묶음 7 (번호 17, 18) - 2단계
  T.push({
    id: 'w10810',
    name: '이어 세어 합이 10이 되는 덧셈하기',
    pages: [17, 18],
    level: 2,
    gen(R) {
      const a = R.int(5, 8), b = 10 - a;
      const itemSet = R.pick([
        { k1: '풍선', c1: '파랑', n1: '파란색 풍선', k2: '풍선', c2: '빨강', n2: '빨간색 풍선' },
        { k1: '풍선', c1: '초록', n1: '초록색 풍선', k2: '풍선', c2: '노랑', n2: '노란색 풍선' },
        { k1: '귤', c1: '주황', n1: '귤', k2: '딸기', c2: '빨강', n2: '딸기' },
        { k1: '사과', c1: '빨강', n1: '사과', k2: '귤', c2: '주황', n2: '귤' },
        { k1: '구슬', c1: '파랑', n1: '파란색 구슬', k2: '구슬', c2: '분홍', n2: '분홍색 구슬' },
        { k1: '별', c1: '노랑', n1: '노란색 별', k2: '별', c2: '초록', n2: '초록색 별' }
      ]);
      const p1 = R.int(2, a - 1);
      const p2 = R.int(p1 + 1, a);
      const p3 = R.int(a + 1, 10);
      const idxs = [p1, p2, p3];
      const labels = [];
      for (let i = 1; i <= 10; i++) labels.push(i);
      labels[p1 - 1] = '㉠';
      labels[p2 - 1] = '㉡';
      labels[p3 - 1] = '㉢';
      const ans = [p1, p2, p3, 10];
      const { choices, answer } = tupleChoices(R, ans, [
        [p1 + 1, p2, p3, 10],
        [p1, p2 + 1, p3, 10],
        [p1, p2, p3 - 1, 10],
        [p1, p2, p3, 9],
        [p1 - 1, p2, p3, 10]
      ]);
      const s1 = itemSet.n1 + H.josa(itemSet.n1, '은는');
      const s2 = itemSet.n2 + H.josa(itemSet.n2, '은는');
      return {
        question: s1 + ' $' + a + '$개, ' + s2 + ' $' + b + '$개 있습니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCountJumpw108',
          input: { a, b, kind1: itemSet.k1, color1: itemSet.c1, kind2: itemSet.k2, color2: itemSet.c2, labels, ansBox: '㉣' }
        },
        choices,
        answer,
        solution: '$1$부터 차례로 이어 세면 ㉠은 $' + idxs[0] + '$, ㉡은 $' + idxs[1] + '$, ㉢은 $' + idxs[2] + '$이고, $' + a + '+' + b + '=10$이므로 ㉣은 $10$이다.'
      };
    }
  });

  // 묶음 8 (번호 19, 20, 21, 22) - 3단계
  T.push({
    id: 'w10811',
    name: '손가락을 세어 합이 10이 되는 덧셈식 만들기',
    pages: [19, 20, 21, 22],
    level: 3,
    gen(R) {
      const lf = R.int(1, 4);
      const rf = R.int(1, 5);
      const openF = lf + rf;
      const foldF = 10 - openF;
      const openFirst = R.int(0, 1) === 0;
      const x = openFirst ? openF : foldF;
      const y = openFirst ? foldF : openF;
      const { choices, answer } = tupleChoices(R, [x, y], [
        [y, x],
        [x + 1, Math.max(1, y - 1)],
        [Math.max(1, x - 1), y + 1],
        [lf, rf],
        [x, y + 1]
      ]);
      const orderText = openFirst ? '펼친 손가락의 수와 접은 손가락의 수' : '접은 손가락의 수와 펼친 손가락의 수';
      return {
        question: orderText + '를 차례로 세어 덧셈식을 만들 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFingerSceneE231H',
          input: { mode: 'twoHands', leftFingers: lf, rightFingers: rf, eq: ['[㉠]', '+', '[㉡]', '=', '10'] }
        },
        choices,
        answer,
        solution: '펼친 손가락은 $' + openF + '$개, 접은 손가락은 $' + foldF + '$개이므로 ㉠은 $' + x + '$, ㉡은 $' + y + '$이다.'
      };
    }
  });

  // 묶음 9 (번호 23) - 3단계
  T.push({
    id: 'w10812',
    name: '10칸 배열판을 보고 합이 10이 되는 덧셈식 만들기',
    pages: [23],
    level: 3,
    gen(R) {
      const small = R.int(1, 4), big = 10 - small;
      const pair = R.pick([['초록', '빨강'], ['빨강', '초록']]);
      const less = R.int(0, 1) === 0;
      const frameFirst = R.int(0, 1) === 0 ? small : big;
      const ans = less ? [small, big] : [big, small];
      const cond = less ? '㉠ $<$ ㉡' : '㉠ $>$ ㉡';
      const { choices, answer } = tupleChoices(R, ans, [
        [ans[1], ans[0]],
        [small + 1, big - 1 === small + 1 ? big : Math.max(1, big - 1)],
        [Math.max(1, ans[0] - 1), ans[1] + 1],
        [ans[0], ans[1] + 1],
        [5, 5]
      ]);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요. (단, ' + cond + '입니다.)',
        figure: {
          tool: 'drawTenMakew108',
          input: { mode: 'colorFrame', a: frameFirst, color1: pair[0], color2: pair[1], b1: '㉠', b2: '㉡' }
        },
        choices,
        answer,
        solution: '두 색의 칸 수는 $' + small + '$칸과 $' + big + '$칸이고 ' + cond + '이므로 ㉠은 $' + ans[0] + '$, ㉡은 $' + ans[1] + '$이다.'
      };
    }
  });

  // 묶음 10 (번호 24) - 2단계
  T.push({
    id: 'w10813',
    name: '두 묶음을 세어 합이 10이 되는 덧셈식 만들기',
    pages: [24],
    level: 2,
    gen(R) {
      const a = R.int(1, 9), b = 10 - a;
      const kind = R.pick(['딸기', '사과', '귤', '별', '하트', '사탕', '도넛', '구슬']);
      const { choices, answer } = tupleChoices(R, [a, b], [
        [b, a],
        [Math.min(9, a + 1), Math.max(1, b - 1)],
        [Math.max(1, a - 1), Math.min(9, b + 1)],
        [a, b + 1],
        [a + 1, b]
      ]);
      return {
        question: '왼쪽 상자와 오른쪽 상자의 물건 수를 차례로 세어 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTenMakew108',
          input: { mode: 'splitRow10', a, kind, color1: '파랑', b1: '㉠', b2: '㉡' }
        },
        choices,
        answer,
        solution: '왼쪽에 $' + a + '$개, 오른쪽에 $' + b + '$개 있으므로 $' + a + '+' + b + '=10$이다.'
      };
    }
  });

  // 묶음 11 (번호 25, 26, 27, 28) - 2단계
  T.push({
    id: 'w10814',
    name: '두 가지 모양으로 10 만들기',
    pages: [25, 26, 27, 28],
    level: 2,
    gen(R) {
      const a = R.int(1, 9), b = 10 - a;
      const sp = R.pick([
        { s1: '별', c1: '빨강', s2: '세모', c2: '파랑' },
        { s1: '별', c1: '파랑', s2: '세모', c2: '노랑' },
        { s1: '세모', c1: '빨강', s2: '동그라미', c2: '파랑' },
        { s1: '동그라미', c1: '주황', s2: '네모', c2: '초록' },
        { s1: '하트', c1: '분홍', s2: '별', c2: '노랑' },
        { s1: '네모', c1: '보라', s2: '세모', c2: '초록' }
      ]);
      const girl = R.int(0, 1) === 0;
      const ans = [a, b, a, b];
      const { choices, answer } = tupleChoices(R, ans, [
        [b, a, b, a],
        [a, b, b, a],
        [Math.min(9, a + 1), Math.max(1, b - 1), Math.min(9, a + 1), Math.max(1, b - 1)],
        [Math.max(1, a - 1), Math.min(9, b + 1), Math.max(1, a - 1), Math.min(9, b + 1)],
        [a, b + 1, a, b + 1]
      ]);
      return {
        question: '그림을 보고 덧셈식을 만들 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요. ㉢에는 첫째 모양의 수, ㉣에는 둘째 모양의 수를 넣습니다.',
        figure: {
          tool: 'drawTenMakew108',
          input: { mode: 'speechAdd', a, shape1: sp.s1, color1: sp.c1, shape2: sp.s2, color2: sp.c2, b1: '㉠', b2: '㉡', b3: '㉢', b4: '㉣', girl }
        },
        choices,
        answer,
        solution: sp.s1 + ' 모양 $' + a + '$개와 ' + sp.s2 + ' 모양 $' + b + '$개로 $' + a + '+' + b + '=10$을 만들었다.'
      };
    }
  });

  // 묶음 12 (번호 29) - 3단계
  T.push({
    id: 'w10815',
    name: '합이 10이 되도록 빈칸 채우기 (바퀴)',
    pages: [29],
    level: 3,
    gen(R) {
      const nums = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 8);
      const blankIdxs = R.sample([0, 1, 2, 3, 4, 5, 6, 7], 6).sort((x, y) => x - y);
      const marks = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
      const sectors = [];
      const ans = [];
      let mIdx = 0;
      for (let i = 0; i < 8; i++) {
        const a = nums[i], b = 10 - a;
        if (blankIdxs.includes(i)) {
          const mark = marks[mIdx++];
          if (R.int(0, 1) === 0) {
            sectors.push({ left: mark, right: b });
            ans.push(a);
          } else {
            sectors.push({ left: a, right: mark });
            ans.push(b);
          }
        } else {
          sectors.push({ left: a, right: b });
        }
      }
      const { choices, answer } = tupleChoices(R, ans, [
        [ans[0] + 1, ans[1], ans[2], ans[3], ans[4], ans[5]],
        [ans[0], ans[1] + 1, ans[2], ans[3], ans[4], ans[5]],
        [ans[0], ans[1], ans[2], ans[3] + 1, ans[4], ans[5]],
        [ans[1], ans[0], ans[2], ans[3], ans[4], ans[5]],
        [ans[0], ans[1], ans[2], ans[3], ans[5], ans[4]]
      ]);
      return {
        question: '합이 $10$이 되도록 할 때, ㉠, ㉡, ㉢, ㉣, ㉤, ㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTenWheelw108', input: { mode: 'wheel', sectors } },
        choices,
        answer,
        solution: '두 수의 합이 각각 $10$이 되어야 하므로 차례로 ' + fmtTuple(ans) + '이다.'
      };
    }
  });

  // 묶음 12 (번호 30) - 3단계
  T.push({
    id: 'w10816',
    name: '합이 10이 되도록 빈칸 채우기 (타원)',
    pages: [30],
    level: 3,
    gen(R) {
      const nums = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const marks = ['㉠', '㉡', '㉢', '㉣'];
      const sectors = [], ans = [];
      for (let i = 0; i < 4; i++) {
        const a = nums[i], b = 10 - a;
        if (R.int(0, 1) === 0) {
          sectors.push({ left: a, right: marks[i] });
          ans.push(b);
        } else {
          sectors.push({ left: marks[i], right: b });
          ans.push(a);
        }
      }
      const { choices, answer } = tupleChoices(R, ans, [
        [ans[0] + 1, ans[1], ans[2], ans[3]],
        [ans[0], ans[1] + 1, ans[2], ans[3]],
        [ans[1], ans[0], ans[2], ans[3]],
        [ans[0], ans[1], ans[3], ans[2]],
        [ans[0], ans[1], ans[2] + 1, ans[3]]
      ]);
      return {
        question: '합이 $10$이 되도록 할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTenWheelw108', input: { mode: 'oval4', sectors } },
        choices,
        answer,
        solution: '$10$이 되는 짝을 찾으면 ㉠은 $' + ans[0] + '$, ㉡은 $' + ans[1] + '$, ㉢은 $' + ans[2] + '$, ㉣은 $' + ans[3] + '$이다.'
      };
    }
  });

  // 묶음 13 (번호 31, 32) - 2단계
  T.push({
    id: 'w10817',
    name: '그림을 보고 10에서 빼기',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const b = R.int(1, 9), diff = 10 - b;
      const pair = R.pick([
        { k1: '암탉', c1: '하늘', k2: '병아리', c2: '노랑' },
        { k1: '별', c1: '노랑', k2: '별', c2: '초록' },
        { k1: '사과', c1: '빨강', k2: '사과', c2: '초록' },
        { k1: '하트', c1: '분홍', k2: '하트', c2: '보라' },
        { k1: '구슬', c1: '파랑', k2: '구슬', c2: '주황' },
        { k1: '풍선', c1: '빨강', k2: '풍선', c2: '파랑' }
      ]);
      return {
        question: '그림을 보고 뺄셈을 하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTenMakew108',
          input: { mode: 'compareSub', b, kind: pair.k1, color1: pair.c1, kind2: pair.k2, color2: pair.c2, b1: '□' }
        },
        answer: diff,
        solution: '$10$개와 $' + b + '$개를 비교하면 $10-' + b + '=' + diff + '$이다.'
      };
    }
  });

  // 묶음 14 (번호 33, 34) - 3단계
  T.push({
    id: 'w10818',
    name: '10개에서 지운 수만큼 뺄셈식 만들기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const b = R.int(1, 9), diff = 10 - b;
      const kind = R.pick(['하트', '빵', '사과', '별', '도넛', '사탕', '쿠키']);
      const girl = R.int(0, 1) === 0;
      const endJosa = H.josa(diff, '이다').replace('다', '야.');
      const ans = [10, b, b, diff];
      const { choices, answer } = tupleChoices(R, ans, [
        [10, diff, diff, b],
        [10, b, diff, b],
        [10, b + 1, b + 1, Math.max(1, diff - 1)],
        [9, b, b, Math.max(1, 9 - b)],
        [10, b, b, diff + 1]
      ]);
      return {
        question: '그림을 보고 뺄셈식을 만들 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTenMakew108',
          input: { mode: 'speechSub', b, kind, color1: '분홍', b1: '㉠', b2: '㉡', b3: '㉢', b4: '㉣', girl, endJosa }
        },
        choices,
        answer,
        solution: '$' + 10 + '$개에서 $' + b + '$개를 빼면 $10-' + b + '=' + diff + '$이다.'
      };
    }
  });

  // 묶음 15 (번호 35, 36) - 4단계
  T.push({
    id: 'w10819',
    name: '10과 몇의 크기를 비교해 차 구하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const b = R.int(2, 9), diff = 10 - b;
      const isAge = R.int(0, 1) === 0;
      const tenFirst = R.int(0, 1) === 0;
      let question, line, moreName, lessName, unit;
      if (!isAge) {
        const pair = R.pick([
          ['초콜릿', '사탕', '이'],
          ['구슬', '연필', '이'],
          ['귤', '밤', '이'],
          ['사과', '바나나', '가'],
          ['딸기', '참외', '가'],
          ['지우개', '공책', null]
        ]);
        let wMore = pair[0], wLess = pair[1], j = pair[2];
        if (j === null) { wMore = '지우개'; wLess = '자'; j = '가'; }
        if (R.int(0, 1) === 0) { const t = wMore; wMore = wLess; wLess = t; }
        moreName = wMore; lessName = wLess; unit = '개';
        const firstW = tenFirst ? wMore : wLess, firstN = tenFirst ? 10 : b;
        const secW = tenFirst ? wLess : wMore, secN = tenFirst ? b : 10;
        question = '상자에 ' + firstW + H.josa(firstW, '이가') + ' $' + firstN + '$개, ' + secW + H.josa(secW, '이가') + ' $' + secN + '$개 들어 있습니다. ㉠에 알맞은 말과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        line = '㉠이(가) ㉡개 더 많습니다.';
      } else {
        const pair = R.pick([
          ['승민', '유정', '이가'],
          ['도윤', '하은', '이가'],
          ['지민', '현준', '이가'],
          ['민수', '지호', '가'],
          ['서아', '주하', '가']
        ]);
        let wMore = pair[0], wLess = pair[1];
        if (R.int(0, 1) === 0) { const t = wMore; wMore = wLess; wLess = t; }
        moreName = wMore; lessName = wLess; unit = '살';
        const suf = pair[2] === '이가' ? '이는' : '는';
        const firstW = tenFirst ? wMore : wLess, firstN = tenFirst ? 10 : b;
        const secW = tenFirst ? wLess : wMore, secN = tenFirst ? b : 10;
        question = firstW + suf + ' $' + firstN + '$살, ' + secW + suf + ' $' + secN + '$살입니다. ㉠에 알맞은 이름과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        line = '㉠이(가) ㉡살 더 많습니다.';
      }
      const corr = moreName + ', $' + diff + '$';
      const wList = [
        lessName + ', $' + diff + '$',
        moreName + ', $' + b + '$',
        lessName + ', $' + b + '$',
        moreName + ', $' + (diff + 1) + '$',
        lessName + ', $' + (diff + 1) + '$',
        moreName + ', $' + Math.max(1, diff - 1) + '$'
      ];
      const { choices, answer } = H.choices(R, corr, wList);
      return {
        question,
        figure: { tool: 'drawTextBoxE26H', input: { mode: 'eqList', lines: [line] } },
        choices,
        answer,
        solution: '$10-' + b + '=' + diff + '$이므로 ' + moreName + (unit === '살' && moreName ? H.josa(moreName, '이가') : H.josa(moreName, '이가')) + ' $' + diff + '$' + unit + ' 더 많다.'
      };
    }
  });

  // 묶음 16 (번호 37, 38) - 3단계
  T.push({
    id: 'w10820',
    name: '물건의 모양별 수를 세어 10에서 빼기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const shapes = R.sample(['네모', '동그라미', '세모'], 2);
      const sMore = shapes[0], sLess = shapes[1];
      const b = R.int(2, 8), diff = 10 - b;
      const raw = [];
      for (let i = 0; i < 10; i++) raw.push({ shape: sMore, sub: i });
      for (let i = 0; i < b; i++) raw.push({ shape: sLess, sub: i });
      const items = R.shuffle(raw);
      const ans = [10, b, diff];
      const { choices, answer } = tupleChoices(R, ans, [
        [10, diff, b],
        [10, b + 1, Math.max(1, diff - 1)],
        [10, Math.max(1, b - 1), diff + 1],
        [9, b, Math.max(1, 9 - b)],
        [10, b, diff + 1]
      ]);
      return {
        question: sMore + ' 모양의 물건이 ' + sLess + ' 모양의 물건보다 몇 개 더 많은지 뺄셈식으로 나타낼 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawShapeSubw108', input: { items, b1: '㉠', b2: '㉡', b3: '㉢' } },
        choices,
        answer,
        solution: sMore + ' 모양의 물건은 $10$개, ' + sLess + ' 모양의 물건은 $' + b + '$개이므로 $10-' + b + '=' + diff + '$이다.'
      };
    }
  });

  // 묶음 17, 18 (번호 39, 40, 41, 42) - 4단계
  T.push({
    id: 'w10821',
    name: '10을 만들어 세 수의 덧셈식 완성하기',
    pages: [39, 40, 41, 42],
    level: 4,
    gen(R) {
      const a = R.int(3, 8), comp = 10 - a;
      const cOpts = [];
      for (let k = 1; k <= 8; k++) if (k !== comp) cOpts.push(k);
      const c = R.pick(cOpts);
      const sum = 10 + c;
      const style = Math.max(a, comp, c) <= 7 ? R.pick(['beads', 'darts', 'cars']) : R.pick(['darts', 'cars']);
      const swapMidRight = R.int(0, 1) === 0;
      const counts = swapMidRight ? [a, c, comp] : [a, comp, c];
      const colors = R.sample(['빨강', '파랑', '초록', '보라', '주황'], 3);
      const cond = comp > c ? '㉠ $>$ ㉡' : '㉠ $<$ ㉡';
      const ans = [comp, c, sum];
      const { choices, answer } = tupleChoices(R, ans, [
        [c, comp, sum],
        [comp, c, sum + 1],
        [comp, c, sum - 1],
        [comp + 1, c, sum + 1],
        [a, comp, sum]
      ]);
      return {
        question: '물건의 수에 알맞게 덧셈식을 만들 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요. (단, ' + cond + '입니다.)',
        figure: {
          tool: 'drawThreeGroupw108',
          input: { style, counts, colors, b1: '㉠', b2: '㉡', b3: '㉢' }
        },
        choices,
        answer,
        solution: cond + '이므로 ㉠은 $' + comp + '$, ㉡은 $' + c + '$이고, $' + a + '+' + comp + '=10$에 $' + H.m(c, '을를') + ' 더하면 ㉢은 $' + sum + '$이다.'
      };
    }
  });
T.push({
    id: 'w10822',
    name: '10을 만들어 더할 수 있는 식 찾기',
    pages: [43, 44],
    level: 2,
    gen(R) {
      const p1 = R.int(1, 9), p2 = 10 - p1, p3 = R.int(1, 9);
      const cNums = R.shuffle([p1, p2, p3]);
      const corrRaw = cNums[0] + ' + ' + cNums[1] + ' + ' + cNums[2];
      const corrTex = '$' + corrRaw + '$';
      const used = new Set([corrRaw]);
      const wRaws = [], wTexs = [];
      while (wRaws.length < 5) {
        const x = R.int(2, 8), y = R.int(2, 8), z = R.int(2, 8);
        if (x + y === 10 || y + z === 10 || x + z === 10) continue;
        if (x + y + z < 11 || x + y + z > 19) continue;
        const raw = x + ' + ' + y + ' + ' + z;
        if (!used.has(raw)) {
          used.add(raw);
          wRaws.push(raw);
          wTexs.push('$' + raw + '$');
        }
      }
      const boxLines = R.shuffle([corrRaw, wRaws[0], wRaws[1], wRaws[2], wRaws[3]]);
      const { choices, answer } = H.choices(R, corrTex, wTexs);
      return {
        question: '세 수의 덧셈에서 두 수를 먼저 더하여 $10$을 만들 수 있는 식을 고르세요.',
        figure: { tool: 'drawTextBoxE26H', input: { mode: 'eqList', lines: boxLines } },
        choices,
        answer,
        solution: corrTex + '에서 $' + p1 + '+' + p2 + '=10$이므로 $10$을 만들어 더할 수 있다.'
      };
    }
  });

  // 묶음 20 (번호 45, 46) - 4단계
  T.push({
    id: 'w10823',
    name: '합이 10이 되는 두 수를 이용해 세 수 더하기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const p1 = R.int(1, 9), p2 = 10 - p1, c = R.int(1, 9);
      const sum = 10 + c;
      const arr = R.shuffle([p1, p2, c]);
      return {
        question: '합이 $10$이 되는 두 수를 먼저 더하여 세 수의 합을 구해 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawStepCalcw108',
          input: { mode: 'ovalBox', top: arr[0], left: arr[1], right: arr[2], blank: '□' }
        },
        answer: sum,
        solution: '$' + p1 + '+' + p2 + '=10$이고, $10+' + c + '=' + sum + '$이므로 세 수의 합은 $' + sum + '$이다.'
      };
    }
  });

  // 묶음 21 (번호 47, 48) - 3단계
  T.push({
    id: 'w10824',
    name: '두 가지 순서로 세 수 더하기',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const b = R.int(2, 8), c = 10 - b;
      const aOpts = [];
      for (let k = 1; k <= 8; k++) if (k !== c) aOpts.push(k);
      const a = R.pick(aOpts);
      const s1 = a + b, sum = a + 10;
      const kind = R.pick(['단추', '별', '구슬', '하트', '사탕']);
      const cols = R.sample(['노랑', '분홍', '보라', '초록', '파랑', '주황'], 3);
      const ans = [s1, sum, sum, 10, sum, sum];
      const { choices, answer } = tupleChoices(R, ans, [
        [10, sum, sum, s1, sum, sum],
        [s1, sum + 1, sum + 1, 10, sum + 1, sum + 1],
        [s1 + 1, sum, sum, 10, sum, sum],
        [s1, sum - 1, sum - 1, 10, sum - 1, sum - 1],
        [s1, sum, sum, 9, sum, sum]
      ]);
      return {
        question: '그림을 보고 두 가지 방법으로 계산할 때, ㉠, ㉡, ㉢, ㉣, ㉤, ㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepCalcw108',
          input: { mode: 'dualTree', a, b, c, kind, c1: cols[0], c2: cols[1], c3: cols[2], b1: '㉠', b2: '㉡', b3: '㉢', b4: '㉣', b5: '㉤', b6: '㉥' }
        },
        choices,
        answer,
        solution: '앞의 두 수를 먼저 더하면 $' + a + '+' + b + '=' + s1 + '$, $' + s1 + '+' + c + '=' + sum + '$이고, 뒤의 두 수를 먼저 더하면 $' + b + '+' + c + '=10$, $' + a + '+10=' + sum + '$이다.'
      };
    }
  });

  // 묶음 22 (번호 49, 50) - 4단계
  T.push({
    id: 'w10825',
    name: '표를 보고 세 수의 덧셈으로 해결하기',
    pages: [49, 50],
    level: 4,
    gen(R) {
      const themes = [
        {
          q: (nm) => nm + ' 책장에 있는 책을 종류별로 썼습니다. 책은 모두 몇 권인지 구할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          headers: ['동화책', '위인전', '문제집'],
          unit: '권',
          pools: [
            ['어린왕자', '피노키오', '콩쥐팥쥐', '백설공주', '흥부놀부', '심청전', '선녀와나무꾼'],
            ['광개토대왕', '세종대왕', '이순신', '신사임당', '김유신', '안중근', '유관순'],
            ['국어 문제집', '수학 문제집', '바른생활', '슬기로운생활', '즐거운생활', '받아쓰기', '연산책']
          ]
        },
        {
          q: (nm) => nm + H.josa(nm, '이가') + ' 금요일, 토요일, 일요일에 먹은 간식을 썼습니다. 간식은 모두 몇 가지인지 구할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          headers: ['금요일', '토요일', '일요일'],
          unit: '가지',
          pools: [
            ['귤', '호떡', '떡볶이', '사과', '배', '식혜', '약과'],
            ['핫바', '초콜릿', '호두과자', '딸기', '바나나', '사탕', '햄버거'],
            ['옥수수', '치킨', '붕어빵', '만두', '우유', '감자', '고구마']
          ]
        },
        {
          q: (nm) => nm + '가 가지고 있는 학용품을 나누어 썼습니다. 학용품은 모두 몇 개인지 구할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          headers: ['쓰기 도구', '만들기 도구', '그리기 도구'],
          unit: '개',
          pools: [
            ['연필', '지우개', '샤프', '볼펜', '네임펜', '형광펜', '색연필'],
            ['가위', '풀', '테이프', '색종이', '찰흙', '자', '클립'],
            ['크레파스', '물감', '붓', '팔레트', '사인펜', '스케치북', '도화지']
          ]
        },
        {
          q: (nm) => nm + '네 가족이 고른 과일을 나누어 썼습니다. 과일은 모두 몇 가지인지 구할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          headers: ['아침', '점심', '저녁'],
          unit: '가지',
          pools: [
            ['사과', '배', '귤', '감', '포도', '복숭아', '자두'],
            ['딸기', '바나나', '수박', '참외', '멜론', '키위', '체리'],
            ['오렌지', '망고', '파인애플', '블루베리', '살구', '석류', '레몬']
          ]
        }
      ];
      const th = R.pick(themes);
      const name = R.pick(['지호', '민수', '서아', '주하', '도윤', '하은']);
      const x = R.int(3, 7), y = 10 - x, z = R.int(2, 7);
      const cnts = R.shuffle([x, y, z]);
      const sum = 10 + z;
      const cols = [
        R.sample(th.pools[0], cnts[0]),
        R.sample(th.pools[1], cnts[1]),
        R.sample(th.pools[2], cnts[2])
      ];
      const ans = [cnts[0], cnts[1], cnts[2], sum];
      const { choices, answer } = tupleChoices(R, ans, [
        [cnts[0], cnts[1], cnts[2], sum + 1],
        [cnts[0], cnts[1], cnts[2], sum - 1],
        [cnts[1], cnts[0], cnts[2], sum],
        [cnts[0] + 1, cnts[1], cnts[2], sum + 1],
        [cnts[0], cnts[2], cnts[1], sum]
      ]);
      return {
        question: th.q(name),
        figure: {
          tool: 'drawListTablew108',
          input: { headers: th.headers, cols, unit: th.unit, b1: '㉠', b2: '㉡', b3: '㉢', b4: '㉣' }
        },
        choices,
        answer,
        solution: '각 칸의 수는 $' + cnts[0] + '$, $' + cnts[1] + '$, $' + cnts[2] + '$이므로 모두 더하면 $' + cnts[0] + '+' + cnts[1] + '+' + cnts[2] + '=' + sum + '$이다.'
      };
    }
  });

  return {
    unit: 'w108',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w108',e)}}
