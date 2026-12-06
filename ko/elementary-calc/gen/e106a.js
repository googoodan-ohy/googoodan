// ---- e106a
if(!CALLS['e106a']){CALLS['e106a']=1;try{
function _palettee106a(color) {
  const M = {
    '빨강': { fill: '#f26d6d', stroke: '#b83232', hi: '#fab1b1' },
    '주황': { fill: '#f79c42', stroke: '#c26510', hi: '#fcd09b' },
    '노랑': { fill: '#f7d147', stroke: '#c49b12', hi: '#fcee9f' },
    '초록': { fill: '#63c76a', stroke: '#2c8a32', hi: '#b5ebb8' },
    '파랑': { fill: '#5ea5f5', stroke: '#2668b5', hi: '#b4d6fc' },
    '보라': { fill: '#a975f5', stroke: '#6934b5', hi: '#dac2fc' },
    '분홍': { fill: '#f57eb6', stroke: '#b83d76', hi: '#fcc2de' },
    '갈색': { fill: '#b88256', stroke: '#7a4f2b', hi: '#dfc2a8' }
  };
  return M[color] || M['빨강'];
}

function _drawIteme106a(kind, cx, cy, r, color) {
  const P = _palettee106a(color);
  if (kind === '사과') {
    return `<path d="M${cx - 1},${cy - r * 0.65} C${cx - r * 0.8},${cy - r * 0.9} ${cx - r},${cy + r * 0.6} ${cx},${cy + r * 0.85} C${cx + r},${cy + r * 0.6} ${cx + r * 0.8},${cy - r * 0.9} ${cx + 1},${cy - r * 0.65} Z" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>` +
      `<path d="M${cx},${cy - r * 0.65} Q${cx + 2},${cy - r * 1.05} ${cx + 4},${cy - r * 0.95}" fill="none" stroke="#6b4423" stroke-width="1.6" stroke-linecap="round"/>` +
      `<path d="M${cx + 1},${cy - r * 0.82} Q${cx + r * 0.55},${cy - r * 1.05} ${cx + r * 0.45},${cy - r * 0.65} Z" fill="#5dbb63"/>`;
  }
  if (kind === '도넛') {
    return `<circle cx="${cx}" cy="${cy}" r="${r * 0.88}" fill="#f5c37e" stroke="#b37b34" stroke-width="1.4"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r * 0.68}" fill="${P.fill}" opacity="0.85"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r * 0.28}" fill="#fff" stroke="#b37b34" stroke-width="1.2"/>` +
      `<circle cx="${cx - r * 0.35}" cy="${cy - r * 0.35}" r="1.3" fill="#fff"/>` +
      `<circle cx="${cx + r * 0.35}" cy="${cy - r * 0.25}" r="1.3" fill="#fff36b"/>` +
      `<circle cx="${cx + r * 0.2}" cy="${cy + r * 0.4}" r="1.3" fill="#7ce8ff"/>`;
  }
  if (kind === '머핀') {
    return `<path d="M${cx - r * 0.65},${cy} L${cx - r * 0.48},${cy + r * 0.8} L${cx + r * 0.48},${cy + r * 0.8} L${cx + r * 0.65},${cy} Z" fill="#e6b88a" stroke="#9c6c3b" stroke-width="1.3"/>` +
      `<path d="M${cx - r * 0.78},${cy + 1} C${cx - r * 0.85},${cy - r * 0.65} ${cx - r * 0.25},${cy - r * 0.85} ${cx},${cy - r * 0.75} C${cx + r * 0.25},${cy - r * 0.85} ${cx + r * 0.85},${cy - r * 0.65} ${cx + r * 0.78},${cy + 1} Z" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>`;
  }
  if (kind === '물감') {
    return `<rect x="${cx - r * 0.32}" y="${cy - r * 0.9}" width="${r * 0.64}" height="${r * 0.24}" rx="1.5" fill="#777"/>` +
      `<polygon points="${cx - r * 0.48},${cy - r * 0.62} ${cx + r * 0.48},${cy - r * 0.62} ${cx + r * 0.6},${cy + r * 0.85} ${cx - r * 0.6},${cy + r * 0.85}" fill="#f4f4f4" stroke="#888" stroke-width="1.2"/>` +
      `<rect x="${cx - r * 0.52}" y="${cy - r * 0.25}" width="${r * 1.04}" height="${r * 0.65}" fill="${P.fill}"/>`;
  }
  if (kind === '별') {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i * Math.PI / 5;
      const rad = (i % 2 === 0) ? r * 0.9 : r * 0.42;
      pts.push(`${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.2"/>`;
  }
  if (kind === '하트') {
    const s = r * 0.85;
    return `<path d="M${cx},${cy + s * 0.85} C${cx - s * 1.2},${cy + s * 0.1} ${cx - s * 0.95},${cy - s * 0.85} ${cx},${cy - s * 0.3} C${cx + s * 0.95},${cy - s * 0.85} ${cx + s * 1.2},${cy + s * 0.1} ${cx},${cy + s * 0.85} Z" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>`;
  }
  if (kind === '마름모') {
    const s = r * 0.85;
    return `<polygon points="${cx},${cy - s} ${cx + s},${cy} ${cx},${cy + s} ${cx - s},${cy}" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>`;
  }
  if (kind === '세모') {
    const s = r * 0.85;
    return `<polygon points="${cx},${cy - s * 0.9} ${cx + s * 0.95},${cy + s * 0.78} ${cx - s * 0.95},${cy + s * 0.78}" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>`;
  }
  if (kind === '네모') {
    const s = r * 0.72;
    return `<rect x="${cx - s}" y="${cy - s}" width="${s * 2}" height="${s * 2}" rx="2" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>`;
  }
  if (kind === '꽃') {
    let g = '';
    for (let i = 0; i < 5; i++) {
      const a = i * 2 * Math.PI / 5 - Math.PI / 2;
      const px = (cx + Math.cos(a) * r * 0.48).toFixed(1);
      const py = (cy + Math.sin(a) * r * 0.48).toFixed(1);
      g += `<circle cx="${px}" cy="${py}" r="${r * 0.36}" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1"/>`;
    }
    g += `<circle cx="${cx}" cy="${cy}" r="${r * 0.28}" fill="#ffdf4d" stroke="#c49b12" stroke-width="1"/>`;
    return g;
  }
  return `<circle cx="${cx}" cy="${cy}" r="${r * 0.8}" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>` +
    `<path d="M${cx - r * 0.35},${cy - r * 0.25} A${r * 0.45},${r * 0.45} 0 0 1 ${cx + r * 0.15},${cy - r * 0.48}" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>`;
}

function _drawBlankBoxe106a(x, y, w, h, label) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="#777" stroke-width="1.3"/>`;
  if (label && label !== '□') {
    s += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#333">${label}</text>`;
  }
  return s;
}

/** drawThreeNumStepse106a(input) : 세 수의 덧셈·뺄셈 단계별 가로식과 두 단계 세로셈을 나란히 그린다 (1, 3, 5, 7쪽)
 *  input: { a:3, b:2, c:4, op:'+'|'-', blanks:['㉠','㉡','㉢','㉣','㉤','㉥'] } */
function drawThreeNumStepse106a(input) {
  const a = input.a, b = input.b, c = input.c, op = input.op || '+';
  const B = input.blanks || ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
  const W = 336, H = 152;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<defs><marker id="arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#c73285"/></marker></defs>`;

  // 왼쪽 가로식: a op b op c = [B2]
  const yEq = 32;
  const xA = 18, xOp1 = 34, xB = 50, xOp2 = 67, xC = 84, xEq = 102;
  svg += `<text x="${xA}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${a}</text>`;
  svg += `<text x="${xOp1}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${op}</text>`;
  svg += `<text x="${xB}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${b}</text>`;
  svg += `<text x="${xOp2}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${op}</text>`;
  svg += `<text x="${xC}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${c}</text>`;
  svg += `<text x="${xEq}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">=</text>`;
  svg += _drawBlankBoxe106a(114, yEq - 20, 30, 30, B[2]);

  // 첫 번째 묶음선 (a와 b 아래) -> B[0] 상자
  svg += `<path d="M${xA},${yEq + 6} L${xA},${yEq + 12} L${xB},${yEq + 12} L${xB},${yEq + 6}" fill="none" stroke="#444" stroke-width="1.2"/>`;
  svg += _drawBlankBoxe106a(19, yEq + 17, 30, 30, B[0]);

  // 두 번째 묶음선 (B[0]와 c 연결) -> B[1] 상자
  svg += `<path d="M34,${yEq + 47} L34,${yEq + 56} L${xC},${yEq + 56} L${xC},${yEq + 6}" fill="none" stroke="#444" stroke-width="1.2"/>`;
  svg += _drawBlankBoxe106a(44, yEq + 61, 30, 30, B[1]);

  // B[1] -> B[2] 분홍 화살표
  svg += `<path d="M74,${yEq + 76} L129,${yEq + 76} L129,${yEq + 14}" fill="none" stroke="#c73285" stroke-width="1.3" marker-end="url(#arr)"/>`;

  // 오른쪽 첫 번째 세로셈: a / op b / [B3]
  const v1x = 205;
  svg += `<text x="${v1x}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${a}</text>`;
  svg += `<text x="${v1x - 24}" y="${yEq + 28}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${op}</text>`;
  svg += `<text x="${v1x}" y="${yEq + 28}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${b}</text>`;
  svg += `<line x1="${v1x - 36}" y1="${yEq + 36}" x2="${v1x + 18}" y2="${yEq + 36}" stroke="#333" stroke-width="1.3"/>`;
  svg += _drawBlankBoxe106a(v1x - 15, yEq + 43, 30, 30, B[3]);

  // 오른쪽 두 번째 세로셈: [B4] / op c / [B5]
  const v2x = 295;
  svg += _drawBlankBoxe106a(v2x - 15, yEq - 20, 30, 30, B[4]);
  svg += `<text x="${v2x - 24}" y="${yEq + 28}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${op}</text>`;
  svg += `<text x="${v2x}" y="${yEq + 28}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${c}</text>`;
  svg += `<line x1="${v2x - 36}" y1="${yEq + 36}" x2="${v2x + 18}" y2="${yEq + 36}" stroke="#333" stroke-width="1.3"/>`;
  svg += _drawBlankBoxe106a(v2x - 15, yEq + 43, 30, 30, B[5]);

  // B[3] -> B[4] 휜 분홍 화살표
  svg += `<path d="M${v1x + 15},${yEq + 58} C${v1x + 42},${yEq + 58} ${v2x - 45},${yEq - 5} ${v2x - 18},${yEq - 5}" fill="none" stroke="#c73285" stroke-width="1.3" marker-end="url(#arr)"/>`;

  svg += `</svg>`;
  return svg;
}

/** drawMakeTenPicse106a(input) : 10이 되는 더하기 그림(두 칸 상자, 10칸 배열판, 10칸 판으로 옮겨 담기)과 아래 덧셈식을 그린다 (9쪽)
 *  input: { mode:'twoBoxes'|'tenFrame'|'moveIntoFrame', a:4, b:6, kind1:'사과', color1:'빨강', kind2:'사과', color2:'초록', eq:['4','+','□','=','10'] } */
function drawMakeTenPicse106a(input) {
  const mode = input.mode || 'twoBoxes';
  const a = input.a, b = input.b !== undefined ? input.b : (10 - a);
  const kind1 = input.kind1 || '사과', color1 = input.color1 || '빨강';
  const kind2 = input.kind2 || kind1, color2 = input.color2 || '초록';
  const eq = input.eq || [String(a), '+', '□', '=', '10'];

  function renderEq(cx, y) {
    const gap = 28;
    const startX = cx - ((eq.length - 1) * gap) / 2;
    let out = '';
    for (let i = 0; i < eq.length; i++) {
      const tok = String(eq[i]);
      const tx = startX + i * gap;
      if (tok === '□' || /^[㉠-㉭]$/.test(tok)) {
        out += _drawBlankBoxe106a(tx - 15, y - 20, 30, 30, tok);
      } else {
        out += `<text x="${tx}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${tok}</text>`;
      }
    }
    return out;
  }

  if (mode === 'twoBoxes') {
    const W = 320, H = 148;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const bx = 16, by = 12, bw = 288, bh = 84;
    const splitX = bx + Math.max(54, Math.min(bw - 54, Math.round((a / 10) * bw)));
    svg += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="8" fill="#fff" stroke="#6d9eeb" stroke-width="1.6"/>`;
    svg += `<line x1="${splitX}" y1="${by}" x2="${splitX}" y2="${by + bh}" stroke="#6d9eeb" stroke-width="1.4"/>`;

    function placeItems(x0, x1, cnt, knd, clr) {
      const w = x1 - x0;
      const cols = cnt <= 3 ? cnt : Math.ceil(cnt / 2);
      const rows = cnt <= 3 ? 1 : 2;
      let g = '';
      for (let i = 0; i < cnt; i++) {
        const r = rows === 1 ? 0 : Math.floor(i / cols);
        const c = rows === 1 ? i : (i % cols);
        const rowCols = (rows === 2 && r === 1) ? (cnt - cols) : cols;
        const cx = x0 + (w / (rowCols + 1)) * (c + 1);
        const cy = rows === 1 ? (by + bh / 2) : (by + 24 + r * 36);
        g += _drawIteme106a(knd, cx, cy, 13, clr);
      }
      return g;
    }
    svg += placeItems(bx, splitX, a, kind1, color1);
    svg += placeItems(splitX, bx + bw, b, kind2, color2);
    svg += renderEq(W / 2, 130);
    svg += `</svg>`;
    return svg;
  }

  if (mode === 'tenFrame') {
    const W = 300, H = 148;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const fx = 30, fy = 12, cw = 48, ch = 38;
    svg += `<rect x="${fx}" y="${fy}" width="${cw * 5}" height="${ch * 2}" fill="#fff" stroke="#5b92e5" stroke-width="1.6"/>`;
    for (let c = 1; c < 5; c++) {
      svg += `<line x1="${fx + c * cw}" y1="${fy}" x2="${fx + c * cw}" y2="${fy + ch * 2}" stroke="#5b92e5" stroke-width="1.3"/>`;
    }
    svg += `<line x1="${fx}" y1="${fy + ch}" x2="${fx + cw * 5}" y2="${fy + ch}" stroke="#5b92e5" stroke-width="1.3"/>`;
    for (let i = 0; i < 10; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      const cx = fx + c * cw + cw / 2, cy = fy + r * ch + ch / 2;
      if (i < a) svg += _drawIteme106a(kind1, cx, cy, 13, color1);
      else svg += _drawIteme106a(kind2, cx, cy, 13, color2);
    }
    svg += renderEq(W / 2, 130);
    svg += `</svg>`;
    return svg;
  }

  // mode === 'moveIntoFrame'
  const W = 310, H = 188;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // 위쪽 작은 상자 (b개)
  const colsTop = Math.ceil(b / 2);
  const tw = Math.max(84, colsTop * 24 + 16), th = 50;
  const tx = 175, ty = 8;
  svg += `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="6" fill="#fff" stroke="#888" stroke-width="1.3"/>`;
  for (let i = 0; i < b; i++) {
    // b가 3 이하면 한 줄에 나란히(두 줄로 나누면 겹쳐 하나로 보인다)
    const oneRow = b <= 3;
    const r = oneRow ? 0 : (i < colsTop ? 0 : 1);
    const c = oneRow ? i : (i < colsTop ? i : (i - colsTop));
    const cx = tx + 16 + c * 22;
    const cy = ty + (oneRow ? 25 : (15 + r * 21));
    svg += _drawIteme106a(kind1, cx, cy, 9, color1);
  }
  // 화살표 (작은 상자 -> 10칸 배열판)
  svg += `<path d="M${tx - 4},${ty + 26} Q${tx - 30},${ty + 28} ${tx - 32},${ty + 54}" fill="none" stroke="#9ab3d9" stroke-width="2.2"/>`;
  svg += `<polygon points="${tx - 32},${ty + 58} ${tx - 37},${ty + 49} ${tx - 27},${ty + 49}" fill="#9ab3d9"/>`;

  // 아래 10칸 배열판 (a개만 채워짐)
  const fx = 35, fy = 66, cw = 46, ch = 35;
  svg += `<rect x="${fx}" y="${fy}" width="${cw * 5}" height="${ch * 2}" fill="#fff" stroke="#5b92e5" stroke-width="1.6"/>`;
  for (let c = 1; c < 5; c++) {
    svg += `<line x1="${fx + c * cw}" y1="${fy}" x2="${fx + c * cw}" y2="${fy + ch * 2}" stroke="#5b92e5" stroke-width="1.3"/>`;
  }
  svg += `<line x1="${fx}" y1="${fy + ch}" x2="${fx + cw * 5}" y2="${fy + ch}" stroke="#5b92e5" stroke-width="1.3"/>`;
  for (let i = 0; i < a; i++) {
    const r = (i < Math.ceil(a / 2)) ? 0 : 1;
    const c = (i < Math.ceil(a / 2)) ? i : (i - Math.ceil(a / 2));
    const cx = fx + c * cw + cw / 2, cy = fy + r * ch + ch / 2;
    svg += _drawIteme106a(kind1, cx, cy, 12, color1);
  }
  svg += renderEq(W / 2, 172);
  svg += `</svg>`;
  return svg;
}

/** drawMakeTenNumLinee106a(input) : 0~10 수직선 위 두 번의 점선 호 화살표와 아래 10이 되는 덧셈식을 그린다 (11쪽)
 *  input: { a:3, blankWhich:'second'|'first', labels:['㉠','㉡'] } */
function drawMakeTenNumLinee106a(input) {
  const a = input.a, b = 10 - a;
  const blankWhich = input.blankWhich || 'second';
  const L = input.labels || ['㉠', '㉡'];
  const W = 320, H = 138;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const x0 = 25, x10 = 295, step = (x10 - x0) / 10, yLine = 62;
  svg += `<line x1="${x0 - 8}" y1="${yLine}" x2="${x10 + 8}" y2="${yLine}" stroke="#333" stroke-width="1.4"/>`;
  for (let i = 0; i <= 10; i++) {
    const x = x0 + i * step;
    svg += `<line x1="${x}" y1="${yLine - 6}" x2="${x}" y2="${yLine + 6}" stroke="#333" stroke-width="1.3"/>`;
    svg += `<text x="${x}" y="${yLine + 22}" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#222">${i}</text>`;
  }

  const xa = x0 + a * step;
  const mid1 = (x0 + xa) / 2, mid2 = (xa + x10) / 2;
  // 첫 번째 호: 0 -> a
  svg += `<path d="M${x0},${yLine - 4} Q${mid1},${yLine - 42} ${xa - 2},${yLine - 5}" fill="none" stroke="#4ba3e3" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  svg += `<polygon points="${xa},${yLine - 3} ${xa - 7},${yLine - 8} ${xa - 2},${yLine - 12}" fill="#4ba3e3"/>`;
  // 두 번째 호: a -> 10
  svg += `<path d="M${xa},${yLine - 4} Q${mid2},${yLine - 42} ${x10 - 2},${yLine - 5}" fill="none" stroke="#4ba3e3" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  svg += `<polygon points="${x10},${yLine - 3} ${x10 - 7},${yLine - 8} ${x10 - 2},${yLine - 12}" fill="#4ba3e3"/>`;

  if (blankWhich === 'second') {
    svg += `<rect x="${mid1 - 12}" y="${yLine - 36}" width="24" height="20" fill="#fff"/>`;
    svg += `<text x="${mid1}" y="${yLine - 21}" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#222">${a}</text>`;
    svg += _drawBlankBoxe106a(mid2 - 14, yLine - 46, 28, 28, L[0]);
    // 아래 식: a + [L1] = 10
    svg += `<text x="112" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${a}</text>`;
    svg += `<text x="132" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">+</text>`;
    svg += _drawBlankBoxe106a(144, 102, 28, 28, L[1]);
    svg += `<text x="186" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">=</text>`;
    svg += `<text x="210" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">10</text>`;
  } else {
    svg += _drawBlankBoxe106a(mid1 - 14, yLine - 46, 28, 28, L[0]);
    svg += `<rect x="${mid2 - 12}" y="${yLine - 36}" width="24" height="20" fill="#fff"/>`;
    svg += `<text x="${mid2}" y="${yLine - 21}" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#222">${b}</text>`;
    // 아래 식: [L1] + b = 10
    svg += _drawBlankBoxe106a(100, 102, 28, 28, L[1]);
    svg += `<text x="142" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">+</text>`;
    svg += `<text x="162" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${b}</text>`;
    svg += `<text x="184" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">=</text>`;
    svg += `<text x="208" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">10</text>`;
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawThreeNumStepse106a: function (input) { return drawThreeNumStepse106a(input); },
  drawMakeTenPicse106a: function (input) { return drawMakeTenPicse106a(input); },
  drawMakeTenNumLinee106a: function (input) { return drawMakeTenNumLinee106a(input); }
};

REGISTER((function (H) {
  const T = [];

  // 1, 3쪽: 세 수의 덧셈 단계별 빈칸 채우기
  T.push({
    id: 'e106a01',
    name: '세 수의 덧셈 - 단계별 계산 과정',
    pages: [1, 3],
    level: 2,
    gen(R) {
      const a = R.int(1, 6);
      const b = R.int(1, 7 - a);
      const c = R.int(1, 9 - a - b);
      const s1 = a + b;
      const s2 = s1 + c;
      const correct = `$${s1}$, $${s2}$`;
      const cand = [
        `$${s1}$, $${s1}$`,
        `$${b + c}$, $${s2}$`,
        `$${a + c}$, $${s2}$`,
        `$${s1}$, $${s2 - 1}$`,
        `$${s1}$, $${s2 + 1}$`,
        `$${s1 + 1}$, $${s2 + 1}$`,
        `$${s2}$, $${s1}$`
      ];
      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: '세 수의 덧셈을 차례로 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawThreeNumStepse106a',
          input: { a, b, c, op: '+', blanks: ['㉠', '㉡', '㉡', '㉠', '㉠', '㉡'] }
        },
        choices,
        answer,
        solution: `앞의 두 수를 먼저 더하면 $${a}+${b}=${s1}$이므로 ㉠은 $${s1}$이고, 여기에 $${c}$${H.josa(c, '을를')} 더하면 $${s1}+${c}=${s2}$이므로 ㉡은 $${s2}$이다.`
      };
    }
  });

  // 2, 4쪽: 세 수의 덧셈식 계산하기
  T.push({
    id: 'e106a02',
    name: '세 수의 덧셈식 계산하기',
    pages: [2, 4],
    level: 1,
    gen(R) {
      const a = R.int(1, 7);
      const b = R.int(1, 8 - a);
      const c = R.int(1, 9 - a - b);
      const s1 = a + b;
      const ans = s1 + c;
      return {
        question: `$${a}+${b}+${c}$${H.josa(c, '을를')} 계산하세요.`,
        answer: ans,
        solution: `앞에서부터 차례로 더하면 $${a}+${b}=${s1}$, $${s1}+${c}=${ans}$이다.`
      };
    }
  });

  // 5, 7쪽: 세 수의 뺄셈 단계별 빈칸 채우기
  T.push({
    id: 'e106a03',
    name: '세 수의 뺄셈 - 단계별 계산 과정',
    pages: [5, 7],
    level: 2,
    gen(R) {
      const a = R.int(5, 9);
      const b = R.int(1, a - 2);
      const c = R.int(1, a - b - 1);
      const s1 = a - b;
      const s2 = s1 - c;
      const correct = `$${s1}$, $${s2}$`;
      const cand = [
        `$${s1}$, $${s1}$`,
        `$${s1}$, $${s2 + 1}$`,
        `$${s1 + 1}$, $${s2}$`,
        `$${a - c}$, $${s2}$`,
        `$${b + c}$, $${s2}$`,
        `$${s2}$, $${s1}$`,
        `$${s1 - 1}$, $${Math.max(0, s2 - 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: '세 수의 뺄셈을 차례로 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawThreeNumStepse106a',
          input: { a, b, c, op: '-', blanks: ['㉠', '㉡', '㉡', '㉠', '㉠', '㉡'] }
        },
        choices,
        answer,
        solution: `앞의 두 수를 먼저 빼면 $${a}-${b}=${s1}$이므로 ㉠은 $${s1}$이고, 여기서 $${c}$${H.josa(c, '을를')} 빼면 $${s1}-${c}=${s2}$이므로 ㉡은 $${s2}$이다.`
      };
    }
  });

  // 6, 8쪽: 세 수의 뺄셈식 계산하기
  T.push({
    id: 'e106a04',
    name: '세 수의 뺄셈식 계산하기',
    pages: [6, 8],
    level: 1,
    gen(R) {
      const a = R.int(4, 9);
      const b = R.int(1, a - 2);
      const c = R.int(1, a - b - 1);
      const s1 = a - b;
      const ans = s1 - c;
      return {
        question: `$${a}-${b}-${c}$${H.josa(c, '을를')} 계산하세요.`,
        answer: ans,
        solution: `앞에서부터 차례로 빼면 $${a}-${b}=${s1}$, $${s1}-${c}=${ans}$이다.`
      };
    }
  });

  // 9쪽 (1)~(2): 두 묶음 그림을 보고 □ + □ = 10 완성하기
  T.push({
    id: 'e106a05',
    name: '10이 되는 더하기 - 두 묶음 그림과 덧셈식',
    pages: [9],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      const b = 10 - a;
      const pair = R.pick([
        { k1: '사과', c1: '빨강', k2: '사과', c2: '초록' },
        { k1: '물감', c1: '파랑', k2: '물감', c2: '빨강' },
        { k1: '도넛', c1: '노랑', k2: '머핀', c2: '갈색' },
        { k1: '별', c1: '노랑', k2: '별', c2: '주황' },
        { k1: '하트', c1: '분홍', k2: '하트', c2: '보라' },
        { k1: '꽃', c1: '분홍', k2: '꽃', c2: '노랑' }
      ]);
      const correct = `$${a}$, $${b}$`;
      const cand = [
        `$${b}$, $${a}$`,
        `$${a}$, $${10 - a + 1}$`,
        `$${a + 1}$, $${b}$`,
        `$${a - 1 || 2}$, $${b}$`,
        `$${a}$, $${Math.max(1, b - 1)}$`,
        `$${b}$, $${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMakeTenPicse106a',
          input: {
            mode: 'twoBoxes',
            a, b,
            kind1: pair.k1, color1: pair.c1,
            kind2: pair.k2, color2: pair.c2,
            eq: ['㉠', '+', '㉡', '=', '10']
          }
        },
        choices,
        answer,
        solution: `왼쪽에 $${a}$개, 오른쪽에 $${b}$개가 있으므로 $${a}+${b}=10$이다. 따라서 ㉠은 $${a}$, ㉡은 $${b}$이다.`
      };
    }
  });

  // 9쪽 (3)~(4): 10칸 배열판의 두 모양 그림을 보고 덧셈식 빈칸 채우기
  T.push({
    id: 'e106a06',
    name: '10이 되는 더하기 - 10칸 배열판 그림',
    pages: [9],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      const b = 10 - a;
      const blankLeft = R.int(0, 1) === 0;
      const pair = R.pick([
        { k1: '마름모', c1: '노랑', k2: '하트', c2: '분홍' },
        { k1: '세모', c1: '초록', k2: '구슬', c2: '파랑' },
        { k1: '별', c1: '주황', k2: '하트', c2: '빨강' },
        { k1: '네모', c1: '보라', k2: '세모', c2: '노랑' },
        { k1: '꽃', c1: '분홍', k2: '구슬', c2: '초록' }
      ]);
      const eq = blankLeft ? ['□', '+', String(b), '=', '10'] : [String(a), '+', '□', '=', '10'];
      const ans = blankLeft ? a : b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawMakeTenPicse106a',
          input: {
            mode: 'tenFrame',
            a, b,
            kind1: pair.k1, color1: pair.c1,
            kind2: pair.k2, color2: pair.c2,
            eq
          }
        },
        answer: ans,
        solution: `${pair.k1}${H.josa(pair.k1, '이가')} $${a}$개, ${pair.k2}${H.josa(pair.k2, '이가')} $${b}$개이므로 $${a}+${b}=10$이다. 따라서 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 9쪽 (5)~(6): 10칸 배열판에 옮겨 담아 10 만들기
  T.push({
    id: 'e106a07',
    name: '10이 되는 더하기 - 10칸 배열판 채우기',
    pages: [9],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      const b = 10 - a;
      const blankLeft = R.int(0, 1) === 0;
      const item = R.pick([
        { k: '구슬', c: '초록' },
        { k: '별', c: '주황' },
        { k: '하트', c: '분홍' },
        { k: '사과', c: '빨강' },
        { k: '꽃', c: '노랑' },
        { k: '구슬', c: '파랑' }
      ]);
      const eq = blankLeft ? ['□', '+', String(b), '=', '10'] : [String(a), '+', '□', '=', '10'];
      const ans = blankLeft ? a : b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawMakeTenPicse106a',
          input: {
            mode: 'moveIntoFrame',
            a, b,
            kind1: item.k, color1: item.c,
            eq
          }
        },
        answer: ans,
        solution: `아래 판에 $${a}$개가 있고 위 상자에서 $${b}$개를 옮겨 담으면 모두 $10$개가 되므로 $${a}+${b}=10$이다. 따라서 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 10, 12쪽 (앞부분): 합이 10인 두 수의 덧셈 (a + b = □)
  T.push({
    id: 'e106a08',
    name: '10이 되는 더하기 - 합 구하기',
    pages: [10, 12],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      const b = 10 - a;
      const useColor = R.pick(['사과', '구슬', '별', '연필', '사탕', '블록', '꽃', '딸기']);
      const mode = R.int(0, 2);
      if (mode === 0) {
        return {
          question: `$${a}+${b}=$ □에서 □ 안에 알맞은 수를 구하세요.`,
          answer: 10,
          solution: `$${a}$에 $${b}$${H.josa(b, '을를')} 더하면 $10$이 되므로 $${a}+${b}=10$이다.`
        };
      }
      if (mode === 1) {
        return {
          question: `다음 덧셈식에서 □ 안에 알맞은 수를 구하세요.`,
          figure: {
            tool: 'drawLinesWS',
            input: { lines: [[String(a), '+', String(b), '=', '□']] }
          },
          answer: 10,
          solution: `$${a}+${b}=10$이므로 □ 안에 알맞은 수는 $10$이다.`
        };
      }
      return {
        question: `${useColor} $${a}$개와 $${b}$개를 더하면 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawLinesWS',
          input: { lines: [[String(a), '+', String(b), '=', '□']] }
        },
        answer: 10,
        solution: `$${a}+${b}=10$이므로 모두 $10$개이다.`
      };
    }
  });

  // 10, 12쪽 (뒷부분): 10이 되는 덧셈식에서 더하는 수 구하기 (a + □ = 10, □ + b = 10)
  T.push({
    id: 'e106a09',
    name: '10이 되는 더하기 - 빠진 수 찾기',
    pages: [10, 12],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      const b = 10 - a;
      const blankFirst = R.int(0, 1) === 0;
      const style = R.int(0, 1);
      const tokens = blankFirst ? ['□', '+', String(b), '=', '10'] : [String(a), '+', '□', '=', '10'];
      const eqTex = blankFirst ? `□ $+${b}=10$` : `$${a}+$ □ $=10$`;
      const given = blankFirst ? b : a;
      const ans = blankFirst ? a : b;
      if (style === 0) {
        return {
          question: `${eqTex}에서 □ 안에 알맞은 수를 구하세요.`,
          answer: ans,
          solution: `$${given}$에 $${ans}$${H.josa(ans, '을를')} 더하면 $10$이 되므로 □ 안에 알맞은 수는 $${ans}$이다.`
        };
      }
      return {
        question: '다음 덧셈식에서 □ 안에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawLinesWS',
          input: { lines: [tokens] }
        },
        answer: ans,
        solution: `$${a}+${b}=10$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 11쪽: 수직선을 보고 10이 되는 더하기
  T.push({
    id: 'e106a10',
    name: '10이 되는 더하기 - 수직선',
    pages: [11],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      const b = 10 - a;
      const blankWhich = R.pick(['second', 'first']);
      const ans = blankWhich === 'second' ? b : a;
      const given = blankWhich === 'second' ? a : b;
      return {
        question: '수직선을 보고 ㉠에 공통으로 들어갈 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawMakeTenNumLinee106a',
          input: { a, blankWhich, labels: ['㉠', '㉠'] }
        },
        answer: ans,
        solution: `수직선에서 $${given}$만큼 간 뒤 $${ans}$만큼 더 가면 $10$이 되므로 $${a}+${b}=10$이다. 따라서 ㉠에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 13쪽 (1)~(2): 10개에서 덜어 내기 그림과 뺄셈식
  T.push({
    id: 'e106a11',
    name: '10에서 빼기 - 덜어 내기 그림',
    pages: [13],
    level: 1,
    gen(R) {
      const sub = R.int(1, 9);
      const ans = 10 - sub;
      const item = R.pick([
        { k: '별', c: '주황' },
        { k: '하트', c: '분홍' },
        { k: '사과', c: '빨강' },
        { k: '귤', c: '주황' },
        { k: '구슬', c: '파랑' },
        { k: '딸기', c: '빨강' }
      ]);
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawSubPictureWS102a',
          input: {
            mode: 'takeAway',
            kind: item.k,
            color: item.c,
            total: 10,
            sub,
            eq: ['10', '-', String(sub), '=', '□']
          }
        },
        answer: ans,
        solution: `$10$개 중에서 $${sub}$개를 덜어 내면 $${ans}$개가 남으므로 $10-${sub}=${ans}$이다.`
      };
    }
  });

  // 13쪽 (3)~(4): 10개에서 지우기 그림과 뺄셈식
  T.push({
    id: 'e106a12',
    name: '10에서 빼기 - 지우기 그림',
    pages: [13],
    level: 1,
    gen(R) {
      const sub = R.int(1, 9);
      const ans = 10 - sub;
      const item = R.pick([
        { k: '축구공', c: '파랑' },
        { k: '농구공', c: '주황' },
        { k: '사과', c: '빨강' },
        { k: '구슬', c: '초록' },
        { k: '별', c: '노랑' },
        { k: '하트', c: '분홍' }
      ]);
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawSubPictureWS102a',
          input: {
            mode: 'crossOut',
            kind: item.k,
            color: item.c,
            total: 10,
            sub,
            eq: ['10', '-', String(sub), '=', '□']
          }
        },
        answer: ans,
        solution: `$10$개 중에서 $${sub}$개를 지우면 $${ans}$개가 남으므로 $10-${sub}=${ans}$이다.`
      };
    }
  });

  // 13쪽 (5)~(6): 10개와 짝짓기 비교 그림을 보고 10 - □ = □ 완성하기
  T.push({
    id: 'e106a13',
    name: '10에서 빼기 - 비교하기 그림',
    pages: [13],
    level: 2,
    gen(R) {
      const sub = R.int(1, 9);
      const diff = 10 - sub;
      const pair = R.pick([
        { k1: '구슬', c: '파랑', k2: '구슬' },
        { k1: '구슬', c: '초록', k2: '별' },
        { k1: '사과', c: '빨강', k2: '귤' },
        { k1: '별', c: '노랑', k2: '하트' },
        { k1: '하트', c: '분홍', k2: '구슬' }
      ]);
      const correct = `$${sub}$, $${diff}$`;
      const cand = [
        `$${diff}$, $${sub}$`,
        `$${sub}$, $${diff + 1}$`,
        `$${sub + 1}$, $${diff}$`,
        `$${sub}$, $${Math.max(1, diff - 1)}$`,
        `$10$, $${diff}$`,
        `$${sub}$, $10$`
      ];
      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubPictureWS102a',
          input: {
            mode: 'compare',
            kind: pair.k1,
            color: pair.c,
            kind2: pair.k2,
            total: 10,
            sub,
            eq: ['10', '-', '㉠', '=', '㉡']
          }
        },
        choices,
        answer,
        solution: `윗줄의 $10$개와 아랫줄의 $${sub}$개를 하나씩 짝 지으면 $${diff}$개가 남으므로 $10-${sub}=${diff}$이다. 따라서 ㉠은 $${sub}$, ㉡은 $${diff}$이다.`
      };
    }
  });

  // 14쪽 (왼쪽 열): 10 - a = □ 계산하기
  T.push({
    id: 'e106a14',
    name: '10에서 빼기 - 차 구하기',
    pages: [14],
    level: 1,
    gen(R) {
      const a = R.int(0, 9);
      const ans = 10 - a;
      const mode = R.int(0, 2);
      const item = R.pick(['사과', '구슬', '사탕', '연필', '딸기', '쿠키', '풍선']);
      if (mode === 0) {
        return {
          question: `$10-${a}=$ □에서 □ 안에 알맞은 수를 구하세요.`,
          answer: ans,
          solution: `$10$에서 $${a}$${H.josa(a, '을를')} 빼면 $${ans}$이므로 $10-${a}=${ans}$이다.`
        };
      }
      if (mode === 1) {
        return {
          question: '다음 뺄셈식에서 □ 안에 알맞은 수를 구하세요.',
          figure: {
            tool: 'drawLinesWS',
            input: { lines: [['10', '-', String(a), '=', '□']] }
          },
          answer: ans,
          solution: `$10-${a}=${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
        };
      }
      return {
        question: `${item} $10$개 중에서 $${a}$개를 빼면 몇 개가 남는지 구하세요.`,
        figure: {
          tool: 'drawLinesWS',
          input: { lines: [['10', '-', String(a), '=', '□']] }
        },
        answer: ans,
        solution: `$10-${a}=${ans}$이므로 $${ans}$개가 남는다.`
      };
    }
  });

  // 14쪽 (오른쪽 열): 10 - □ = b 에서 빠진 수 구하기
  T.push({
    id: 'e106a15',
    name: '10에서 빼기 - 빠진 수 찾기',
    pages: [14],
    level: 2,
    gen(R) {
      const b = R.int(0, 9);
      const ans = 10 - b;
      const style = R.int(0, 2);
      if (style === 0) {
        return {
          question: `$10-$ □ $=${b}$에서 □ 안에 알맞은 수를 구하세요.`,
          answer: ans,
          solution: `$10$에서 $${ans}$${H.josa(ans, '을를')} 빼면 $${b}$${H.josa(b, '이가')} 되므로 □ 안에 알맞은 수는 $${ans}$이다.`
        };
      }
      if (style === 1) {
        return {
          question: '다음 뺄셈식에서 □ 안에 알맞은 수를 구하세요.',
          figure: {
            tool: 'drawLinesWS',
            input: { lines: [['10', '-', '□', '=', String(b)]] }
          },
          answer: ans,
          solution: `$10-${ans}=${b}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
        };
      }
      const item = R.pick(['쿠키', '귤', '구슬', '색종이', '도토리', '밤']);
      return {
        question: `${item} $10$개 중에서 몇 개를 덜어 내었더니 $${b}$개가 남았습니다. □ 안에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawLinesWS',
          input: { lines: [['10', '-', '□', '=', String(b)]] }
        },
        answer: ans,
        solution: `$10-${ans}=${b}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  return {
    unit: 'e106a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e106a',e)}}
