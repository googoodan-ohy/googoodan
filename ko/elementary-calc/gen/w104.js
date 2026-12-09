// ---- w104
if(!CALLS['w104']){CALLS['w104']=1;try{
function escXmlw104(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function itemColorHexw104(c) {
  const M = {
    '빨강': '#E2553A', '주황': '#F08A38', '노랑': '#F2C138', '초록': '#3BA368',
    '파랑': '#3E82D8', '보라': '#8C62C8', '분홍': '#EC769A', '갈색': '#A86B43', '회색': '#90A4AE'
  };
  return M[c] || '#ED764B';
}

function drawMiniIconw104(kind, colorName, cx, cy, r) {
  const col = itemColorHexw104(colorName);
  const x = cx, y = cy;
  if (kind === '사과') {
    return '<circle cx="' + x + '" cy="' + (y + 1) + '" r="' + r + '" fill="#E2553A" stroke="#B53822" stroke-width="1.2"/>' +
      '<path d="M' + x + ' ' + (y - r + 2) + ' Q' + (x + 4) + ' ' + (y - r - 4) + ' ' + (x + 7) + ' ' + (y - r) + '" fill="none" stroke="#2E8B57" stroke-width="1.8" stroke-linecap="round"/>';
  }
  if (kind === '귤') {
    return '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="' + (r * 1.05) + '" ry="' + (r * 0.9) + '" fill="#F59331" stroke="#C86D18" stroke-width="1.2"/>' +
      '<circle cx="' + x + '" cy="' + (y - r * 0.55) + '" r="2.2" fill="#3BA368"/>';
  }
  if (kind === '딸기') {
    const rr = r * 0.98;
    return '<path d="M' + (x - rr) + ' ' + (y - rr * 0.35) + ' Q' + x + ' ' + (y - rr * 0.9) + ' ' + (x + rr) + ' ' + (y - rr * 0.35) + ' Q' + (x + rr * 0.8) + ' ' + (y + rr * 0.85) + ' ' + x + ' ' + (y + rr * 1.05) + ' Q' + (x - rr * 0.8) + ' ' + (y + rr * 0.85) + ' ' + (x - rr) + ' ' + (y - rr * 0.35) + ' Z" fill="#E64A56" stroke="#B62D38" stroke-width="1.1"/>' +
      '<path d="M' + (x - rr * 0.55) + ' ' + (y - rr * 0.55) + ' L' + x + ' ' + (y - rr * 0.25) + ' L' + (x + rr * 0.55) + ' ' + (y - rr * 0.55) + '" fill="none" stroke="#3BA368" stroke-width="2" stroke-linecap="round"/>';
  }
  if (kind === '복숭아') {
    return '<circle cx="' + x + '" cy="' + (y + 1) + '" r="' + r + '" fill="#F89CA8" stroke="#D46A7A" stroke-width="1.2"/>' +
      '<path d="M' + x + ' ' + (y - r + 1) + ' Q' + (x + 2) + ' ' + y + ' ' + x + ' ' + (y + r - 2) + '" fill="none" stroke="#DF7484" stroke-width="1.1"/>';
  }
  if (kind === '레몬') {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (r * 1.08) + '" ry="' + (r * 0.78) + '" transform="rotate(-22 ' + x + ' ' + y + ')" fill="#F7D53B" stroke="#C9A518" stroke-width="1.2"/>';
  }
  if (kind === '참외') {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (r * 0.88) + '" ry="' + (r * 1.08) + '" fill="#F4C93B" stroke="#C5981A" stroke-width="1.2"/>' +
      '<line x1="' + (x - r * 0.35) + '" y1="' + (y - r * 0.85) + '" x2="' + (x - r * 0.35) + '" y2="' + (y + r * 0.85) + '" stroke="#FFF6CC" stroke-width="1.3"/>' +
      '<line x1="' + (x + r * 0.35) + '" y1="' + (y - r * 0.85) + '" x2="' + (x + r * 0.35) + '" y2="' + (y + r * 0.85) + '" stroke="#FFF6CC" stroke-width="1.3"/>';
  }
  if (kind === '토마토') {
    return '<circle cx="' + x + '" cy="' + (y + 1) + '" r="' + r + '" fill="#E84C3D" stroke="#B63225" stroke-width="1.2"/>' +
      '<path d="M' + (x - 4) + ' ' + (y - r + 2) + ' L' + (x + 4) + ' ' + (y - r + 2) + ' M' + x + ' ' + (y - r - 1) + ' L' + x + ' ' + (y - r + 4) + '" stroke="#2E8B57" stroke-width="1.8" stroke-linecap="round"/>';
  }
  if (kind === '별') {
    let pts = '';
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r * 1.08 : r * 0.48;
      pts += (i ? ' ' : '') + (x + Math.cos(ang) * rad).toFixed(1) + ',' + (y + Math.sin(ang) * rad).toFixed(1);
    }
    return '<polygon points="' + pts + '" fill="' + col + '" stroke="#C28D1B" stroke-width="1.1"/>';
  }
  if (kind === '과자') {
    const s = r * 1.65;
    return '<rect x="' + (x - s / 2) + '" y="' + (y - s / 2) + '" width="' + s + '" height="' + s + '" rx="2.5" fill="' + col + '" stroke="#9C6A28" stroke-width="1.2"/>' +
      '<circle cx="' + (x - s * 0.2) + '" cy="' + (y - s * 0.2) + '" r="1.1" fill="#FFF5D6"/>' +
      '<circle cx="' + (x + s * 0.2) + '" cy="' + (y + s * 0.2) + '" r="1.1" fill="#FFF5D6"/>';
  }
  if (kind === '사탕') {
    const cr = r * 0.62;
    return '<polygon points="' + (x - r * 1.1) + ',' + (y - r * 0.45) + ' ' + (x - cr) + ',' + y + ' ' + (x - r * 1.1) + ',' + (y + r * 0.45) + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="0.9"/>' +
      '<polygon points="' + (x + r * 1.1) + ',' + (y - r * 0.45) + ' ' + (x + cr) + ',' + y + ' ' + (x + r * 1.1) + ',' + (y + r * 0.45) + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="0.9"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + cr + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="1"/>';
  }
  if (kind === '막대사탕' || kind === '아이스크림') {
    return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + r * 1.15) + '" stroke="#B8834B" stroke-width="2.2" stroke-linecap="round"/>' +
      '<rect x="' + (x - r * 0.62) + '" y="' + (y - r * 1.05) + '" width="' + (r * 1.24) + '" height="' + (r * 1.45) + '" rx="' + (r * 0.55) + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="1"/>';
  }
  if (kind === '자동차') {
    const w = r * 2.1, h = r * 1.05;
    return '<rect x="' + (x - w * 0.5) + '" y="' + (y - h * 0.1) + '" width="' + w + '" height="' + (h * 0.65) + '" rx="3" fill="' + col + '" stroke="#1B3A5B" stroke-width="1.1"/>' +
      '<path d="M' + (x - w * 0.3) + ' ' + (y - h * 0.1) + ' L' + (x - w * 0.16) + ' ' + (y - h * 0.62) + ' L' + (x + w * 0.2) + ' ' + (y - h * 0.62) + ' L' + (x + w * 0.34) + ' ' + (y - h * 0.1) + ' Z" fill="#D9F0E9" stroke="#1B3A5B" stroke-width="1"/>' +
      '<circle cx="' + (x - w * 0.26) + '" cy="' + (y + h * 0.58) + '" r="2.8" fill="#1B3A5B"/>' +
      '<circle cx="' + (x + w * 0.26) + '" cy="' + (y + h * 0.58) + '" r="2.8" fill="#1B3A5B"/>';
  }
  if (kind === '버스') {
    const w = r * 2.2, h = r * 1.3;
    return '<rect x="' + (x - w * 0.5) + '" y="' + (y - h * 0.55) + '" width="' + w + '" height="' + h + '" rx="3" fill="' + col + '" stroke="#1B3A5B" stroke-width="1.1"/>' +
      '<rect x="' + (x - w * 0.38) + '" y="' + (y - h * 0.38) + '" width="' + (w * 0.76) + '" height="' + (h * 0.36) + '" rx="1.5" fill="#D9F0E9"/>' +
      '<circle cx="' + (x - w * 0.28) + '" cy="' + (y + h * 0.5) + '" r="2.8" fill="#1B3A5B"/>' +
      '<circle cx="' + (x + w * 0.28) + '" cy="' + (y + h * 0.5) + '" r="2.8" fill="#1B3A5B"/>';
  }
  if (kind === '배구공') {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#F5F8FA" stroke="#1B3A5B" stroke-width="1.2"/>' +
      '<path d="M' + (x - r * 0.7) + ' ' + (y - r * 0.65) + ' Q' + x + ' ' + y + ' ' + (x + r * 0.7) + ' ' + (y - r * 0.65) + '" fill="none" stroke="#1B3A5B" stroke-width="1"/>' +
      '<path d="M' + (x - r * 0.7) + ' ' + (y + r * 0.65) + ' Q' + x + ' ' + y + ' ' + (x + r * 0.7) + ' ' + (y + r * 0.65) + '" fill="none" stroke="#1B3A5B" stroke-width="1"/>';
  }
  if (kind === '농구공') {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#E8833A" stroke="#8C4212" stroke-width="1.2"/>' +
      '<line x1="' + (x - r) + '" y1="' + y + '" x2="' + (x + r) + '" y2="' + y + '" stroke="#8C4212" stroke-width="1"/>' +
      '<line x1="' + x + '" y1="' + (y - r) + '" x2="' + x + '" y2="' + (y + r) + '" stroke="#8C4212" stroke-width="1"/>';
  }
  if (kind === '세모') {
    return '<polygon points="' + x + ',' + (y - r * 0.95) + ' ' + (x - r) + ',' + (y + r * 0.85) + ' ' + (x + r) + ',' + (y + r * 0.85) + '" fill="' + col + '" stroke="#176E5C" stroke-width="1.4"/>';
  }
  if (kind === '네모') {
    const s = r * 1.7;
    return '<rect x="' + (x - s / 2) + '" y="' + (y - s / 2) + '" width="' + s + '" height="' + s + '" fill="' + col + '" stroke="#176E5C" stroke-width="1.4"/>';
  }
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="1.1"/>' +
    '<circle cx="' + (x - r * 0.32) + '" cy="' + (y - r * 0.32) + '" r="' + (r * 0.24) + '" fill="#FFFFFF" opacity="0.65"/>';
}

function drawValueBoxw104(x, y, w, h, val, fontSize) {
  const s = String(val);
  const fs = fontSize || 17;
  if (s === '□') {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  }
  const isCircled = /^[㉠-㉯]$/.test(s);
  const fill = isCircled ? '#FFFFFF' : '#D9F0E9';
  const strokeW = isCircled ? 2 : 1.8;
  const textCol = isCircled ? '#E2553A' : '#1B3A5B';
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="#176E5C" stroke-width="' + strokeW + '"/>' +
    '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + fs * 0.35) + '" text-anchor="middle" font-size="' + fs + '" font-weight="bold" fill="' + textCol + '" font-family="sans-serif">' + escXmlw104(s) + '</text>';
}

function drawArrowLinew104(x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const ux = dx / len, uy = dy / len;
  const ah = 7.5, aw = 4.6;
  const bx = x2 - ux * ah, by = y2 - uy * ah;
  const p1x = bx - uy * aw, p1y = by + ux * aw;
  const p2x = bx + uy * aw, p2y = by - ux * aw;
  return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#ED764B" stroke-width="2.2" stroke-linecap="round"/>' +
    '<polygon points="' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' ' + p1x.toFixed(1) + ',' + p1y.toFixed(1) + ' ' + p2x.toFixed(1) + ',' + p2y.toFixed(1) + '" fill="#ED764B"/>';
}

/**
 * drawBoardItemsw104(input) : 게시판이나 벽면에 넓이가 서로 다른 5가지 물건을 배치해 그린다.
 * 필드: scene?: 'board'|'wall', items: [{ label: string, w: number, h: number, tint?: boolean }][] (길이 5)
 * 예시: { scene: 'board', items: [{label:'시간표',w:108,h:104},{label:'신문',w:92,h:76},{label:'그림',w:82,h:60},{label:'알림판',w:72,h:48},{label:'사진',w:62,h:36}] }
 */
function drawBoardItemsw104(input) {
  const W = 338, H = 228;
  const items = input.items || [];
  const row1 = items.slice(0, 3);
  const row2 = items.slice(3, 5);
  const bgFill = input.scene === 'wall' ? '#F3FAF7' : '#D9F0E9';
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="10" y="10" width="' + (W - 20) + '" height="' + (H - 20) + '" rx="8" fill="' + bgFill + '" stroke="#176E5C" stroke-width="3"/>';

  const r1H = Math.max.apply(null, row1.map(function (it) { return it.h; }));
  const r2H = Math.max.apply(null, row2.map(function (it) { return it.h; }));
  const innerW = W - 28;
  const innerH = H - 28;
  const vGap = Math.max(8, (innerH - r1H - r2H) / 3);

  function renderRow(arr, topY, rowMaxH) {
    const sumW = arr.reduce(function (s, it) { return s + it.w; }, 0);
    const hGap = (innerW - sumW) / (arr.length + 1);
    let curX = 14 + hGap;
    for (let i = 0; i < arr.length; i++) {
      const it = arr[i];
      const iy = topY + (rowMaxH - it.h) / 2;
      const cardFill = i % 2 === 0 ? '#FFFFFF' : '#AEDDCF';
      out += '<rect x="' + curX.toFixed(1) + '" y="' + iy.toFixed(1) + '" width="' + it.w + '" height="' + it.h + '" rx="4" fill="' + cardFill + '" stroke="#176E5C" stroke-width="1.8"/>';
      if (input.scene !== 'wall') {
        out += '<circle cx="' + (curX + it.w / 2).toFixed(1) + '" cy="' + (iy + 6).toFixed(1) + '" r="2.6" fill="#ED764B"/>';
      }
      out += '<text x="' + (curX + it.w / 2).toFixed(1) + '" y="' + (iy + it.h / 2 + 5.5).toFixed(1) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">' + escXmlw104(it.label) + '</text>';
      curX += it.w + hGap;
    }
  }
  renderRow(row1, 14 + vGap, r1H);
  renderRow(row2, 14 + vGap * 2 + r1H, r2H);
  out += '</svg>';
  return out;
}

/**
 * drawTenCountw104(input) : 바구니+10칸 판 수 세기 그림(basketFrame) 또는 상자 안 물건 세기 그림(itemBox)을 그린다.
 * 필드: mode: 'basketFrame'|'itemBox', kind: string, color?: string, count: number, blank: string
 * 예시: { mode: 'basketFrame', kind: '참외', count: 10, blank: '□' }
 */
function drawTenCountw104(input) {
  const count = input.count || 10;
  const kind = input.kind || '참외';
  const color = input.color || '주황';
  const blank = input.blank || '□';
  if (input.mode === 'basketFrame') {
    const W = 324, H = 188;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    out += '<ellipse cx="162" cy="54" rx="116" ry="38" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
    out += '<ellipse cx="162" cy="52" rx="102" ry="29" fill="#FFFFFF" stroke="#AEDDCF" stroke-width="1.4"/>';
    const topN = Math.ceil(count / 2), botN = count - topN;
    for (let i = 0; i < topN; i++) {
      const cx = 162 - ((topN - 1) * 28) / 2 + i * 28;
      out += drawMiniIconw104(kind, color, cx, 41, 10);
    }
    for (let i = 0; i < botN; i++) {
      const cx = 162 - ((botN - 1) * 28) / 2 + i * 28;
      out += drawMiniIconw104(kind, color, cx, 64, 10);
    }
    const fx = 20, fy = 108, cw = 34, ch = 32;
    out += '<rect x="' + fx + '" y="' + fy + '" width="' + (cw * 5) + '" height="' + (ch * 2) + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    for (let c = 1; c < 5; c++) {
      out += '<line x1="' + (fx + c * cw) + '" y1="' + fy + '" x2="' + (fx + c * cw) + '" y2="' + (fy + ch * 2) + '" stroke="#176E5C" stroke-width="1.3"/>';
    }
    out += '<line x1="' + fx + '" y1="' + (fy + ch) + '" x2="' + (fx + cw * 5) + '" y2="' + (fy + ch) + '" stroke="#176E5C" stroke-width="1.3"/>';
    for (let i = 0; i < count; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      const cx = fx + c * cw + cw / 2, cy = fy + r * ch + ch / 2;
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="9.5" fill="none" stroke="#ED764B" stroke-width="2.2"/>';
    }
    out += drawArrowLinew104(204, 140, 238, 140);
    out += drawValueBoxw104(248, 118, 54, 44, blank, 18);
    out += '</svg>';
    return out;
  }
  const W = 320, H = 132;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="14" y="14" width="224" height="104" rx="10" fill="#F6FBF9" stroke="#176E5C" stroke-width="2"/>';
  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / 5), c = i % 5;
    const cx = 42 + c * 42, cy = 44 + r * 44;
    out += drawMiniIconw104(kind, color, cx, cy, 12);
  }
  out += drawValueBoxw104(252, 44, 54, 44, blank, 18);
  out += '</svg>';
  return out;
}

/**
 * drawWordChainw104(input) : 1부터 10까지 수 읽기 말 사슬(일~십 또는 하나~열)을 두 줄로 그린다.
 * 필드: items: string[] (길이 10)
 * 예시: { items: ['일','이','㉠','사','㉡','육','칠','팔','㉢','㉣'] }
 */
function drawWordChainw104(input) {
  const W = 336, H = 122;
  const items = input.items || [];
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="8" y="8" width="' + (W - 16) + '" height="' + (H - 16) + '" rx="8" fill="#F6FBF9" stroke="#AEDDCF" stroke-width="1.5"/>';
  for (let row = 0; row < 2; row++) {
    const cy = row === 0 ? 40 : 84;
    if (row === 1) {
      out += '<line x1="18" y1="' + cy + '" x2="30" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1.8"/>';
    }
    for (let col = 0; col < 5; col++) {
      const idx = row * 5 + col;
      const val = String(items[idx] || '');
      const cx = 54 + col * 59;
      if (/^[㉠-㉯□]$/.test(val)) {
        out += drawValueBoxw104(cx - 19, cy - 16, 38, 32, val, 16);
      } else {
        out += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">' + escXmlw104(val) + '</text>';
      }
      if (col < 4) {
        out += '<line x1="' + (cx + 22) + '" y1="' + cy + '" x2="' + (cx + 37) + '" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1.8"/>';
      }
    }
  }
  out += '</svg>';
  return out;
}

/**
 * drawSplitMergew104(input) : 모으기와 가르기 그림 및 수 도식을 그린다.
 * 필드: mode: 'mergeItems'|'splitTenDots'|'itemsAndSplitBond'|'visualMergeBond'|'visualSplitBond'|'pureBond'|'doubleSplit'
 * 예시: { mode: 'pureBond', dir: 'merge', a: 7, b: 12, c: '□' }
 */
function drawSplitMergew104(input) {
  function drawItemGridBox(bx, by, bw, bh, list, cols) {
    let s = '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#F6FBF9" stroke="#176E5C" stroke-width="1.8"/>';
    const rows = Math.max(1, Math.ceil(list.length / cols));
    const cellW = (bw - 16) / cols;
    const cellH = (bh - 14) / rows;
    const rad = Math.min(9.5, Math.min(cellW, cellH) * 0.38);
    for (let i = 0; i < list.length; i++) {
      const r = Math.floor(i / cols), c = i % cols;
      const cx = bx + 8 + c * cellW + cellW / 2;
      const cy = by + 7 + r * cellH + cellH / 2;
      s += drawMiniIconw104(list[i].kind, list[i].color, cx, cy, rad);
    }
    return s;
  }

  function makeList(k1, c1, n1, k2, c2, n2) {
    const L = [];
    for (let i = 0; i < n1; i++) L.push({ kind: k1, color: c1 });
    for (let i = 0; i < (n2 || 0); i++) L.push({ kind: k2, color: c2 });
    return L;
  }

  if (input.mode === 'mergeItems') {
    const W = 316, H = 180;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    out += drawItemGridBox(14, 12, 134, 74, makeList(input.kind1, input.color1, input.count1), 5);
    out += drawItemGridBox(168, 12, 134, 74, makeList(input.kind2, input.color2, input.count2), 5);
    out += drawArrowLinew104(82, 90, 142, 122);
    out += drawArrowLinew104(234, 90, 174, 122);
    out += drawValueBoxw104(130, 126, 56, 42, input.bottom, 18);
    out += '</svg>';
    return out;
  }

  if (input.mode === 'splitTenDots') {
    const W = 296, H = 182;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    out += '<rect x="58" y="12" width="180" height="72" rx="8" fill="#F6FBF9" stroke="#176E5C" stroke-width="1.8"/>';
    const c1 = input.count1 || 5;
    for (let i = 0; i < 10; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      const cx = 80 + c * 34, cy = 32 + r * 32;
      const fill = i < c1 ? itemColorHexw104(input.color || '파랑') : '#D9F0E9';
      const stroke = i < c1 ? '#1B3A5B' : '#90A4AE';
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.3"/>';
    }
    out += drawArrowLinew104(134, 88, 86, 122);
    out += drawArrowLinew104(162, 88, 210, 122);
    out += drawValueBoxw104(56, 126, 54, 42, input.left, 18);
    out += drawValueBoxw104(186, 126, 54, 42, input.right, 18);
    out += '</svg>';
    return out;
  }

  if (input.mode === 'itemsAndSplitBond') {
    const W = 296, H = 212;
    const list = makeList(input.kind1, input.color1, input.count1, input.kind2, input.color2, input.count2);
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    out += drawItemGridBox(52, 10, 192, 68, list, 5);
    out += drawValueBoxw104(121, 90, 54, 40, input.top, 18);
    out += drawArrowLinew104(136, 133, 94, 158);
    out += drawArrowLinew104(160, 133, 202, 158);
    out += drawValueBoxw104(64, 162, 54, 40, input.left, 18);
    out += drawValueBoxw104(178, 162, 54, 40, input.right, 18);
    out += '</svg>';
    return out;
  }

  if (input.mode === 'visualMergeBond') {
    const W = 332, H = 286;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    out += drawItemGridBox(12, 10, 146, 62, makeList(input.kind1, input.color1, input.count1), 5);
    out += drawItemGridBox(174, 10, 146, 62, makeList(input.kind2, input.color2, input.count2), 5);
    out += drawArrowLinew104(90, 75, 148, 98);
    out += drawArrowLinew104(242, 75, 184, 98);
    out += drawItemGridBox(46, 102, 240, 68, makeList(input.kind1, input.color1, input.count1, input.kind2, input.color2, input.count2), 10);
    out += drawValueBoxw104(86, 182, 52, 38, input.left, 17);
    out += drawValueBoxw104(194, 182, 52, 38, input.right, 17);
    out += drawArrowLinew104(116, 223, 154, 240);
    out += drawArrowLinew104(216, 223, 178, 240);
    out += drawValueBoxw104(140, 242, 52, 36, input.bottom, 17);
    out += '</svg>';
    return out;
  }

  if (input.mode === 'visualSplitBond') {
    if (input.subMode === 'inBoxes') {
      const W = 332, H = 236;
      let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
      out += '<rect x="50" y="10" width="232" height="96" rx="10" fill="#F6FBF9" stroke="#176E5C" stroke-width="1.8"/>';
      const topL = makeList(input.kind1, input.color1, input.count1, input.kind2, input.color2, input.count2);
      for (let i = 0; i < topL.length; i++) {
        const r = Math.floor(i / 10), c = i % 10;
        out += drawMiniIconw104(topL[i].kind, topL[i].color, 72 + c * 21, 28 + r * 22, 8);
      }
      out += drawValueBoxw104(142, 66, 48, 34, input.top, 16);
      out += drawArrowLinew104(150, 109, 96, 130);
      out += drawArrowLinew104(182, 109, 236, 130);
      out += '<rect x="16" y="133" width="138" height="92" rx="10" fill="#F6FBF9" stroke="#176E5C" stroke-width="1.8"/>';
      const l1 = makeList(input.kind1, input.color1, input.count1);
      for (let i = 0; i < l1.length; i++) {
        const r = Math.floor(i / 5), c = i % 5;
        out += drawMiniIconw104(l1[i].kind, l1[i].color, 37 + c * 24, 150 + r * 21, 8);
      }
      out += drawValueBoxw104(61, 186, 48, 34, input.left, 16);

      out += '<rect x="178" y="133" width="138" height="92" rx="10" fill="#F6FBF9" stroke="#176E5C" stroke-width="1.8"/>';
      const l2 = makeList(input.kind2, input.color2, input.count2);
      for (let i = 0; i < l2.length; i++) {
        const r = Math.floor(i / 5), c = i % 5;
        out += drawMiniIconw104(l2[i].kind, l2[i].color, 199 + c * 24, 150 + r * 21, 8);
      }
      out += drawValueBoxw104(223, 186, 48, 34, input.right, 16);
      out += '</svg>';
      return out;
    }
    const W = 332, H = 286;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    out += drawItemGridBox(46, 10, 240, 68, makeList(input.kind1, input.color1, input.count1, input.kind2, input.color2, input.count2), 10);
    out += drawArrowLinew104(148, 81, 90, 102);
    out += drawArrowLinew104(184, 81, 242, 102);
    out += drawItemGridBox(12, 105, 146, 62, makeList(input.kind1, input.color1, input.count1), 5);
    out += drawItemGridBox(174, 105, 146, 62, makeList(input.kind2, input.color2, input.count2), 5);
    out += drawValueBoxw104(140, 178, 52, 36, input.top, 17);
    out += drawArrowLinew104(154, 217, 114, 238);
    out += drawArrowLinew104(178, 217, 218, 238);
    out += drawValueBoxw104(86, 240, 52, 38, input.left, 17);
    out += drawValueBoxw104(194, 240, 52, 38, input.right, 17);
    out += '</svg>';
    return out;
  }

  if (input.mode === 'doubleSplit') {
    const W = 332, H = 228;
    const total = input.total || 12;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    out += drawItemGridBox(52, 10, 228, 74, makeList(input.kind, input.color, total), total <= 12 ? 6 : 10);
    function drawSubBond(cx, topVal, lVal, rVal) {
      let b = drawValueBoxw104(cx - 26, 98, 52, 38, topVal, 17);
      b += drawArrowLinew104(cx - 10, 139, cx - 38, 168);
      b += drawArrowLinew104(cx + 10, 139, cx + 38, 168);
      b += drawValueBoxw104(cx - 64, 172, 48, 40, lVal, 17);
      b += drawValueBoxw104(cx + 16, 172, 48, 40, rVal, 17);
      return b;
    }
    out += drawSubBond(88, total, input.left1, input.right1);
    out += drawSubBond(244, total, input.left2, input.right2);
    out += '</svg>';
    return out;
  }

  const W = 240, H = 142;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  if (input.dir === 'split') {
    out += drawValueBoxw104(92, 12, 56, 42, input.a, 18);
    out += drawArrowLinew104(108, 58, 66, 84);
    out += drawArrowLinew104(132, 58, 174, 84);
    out += drawValueBoxw104(36, 88, 56, 42, input.b, 18);
    out += drawValueBoxw104(148, 88, 56, 42, input.c, 18);
  } else {
    out += drawValueBoxw104(36, 12, 56, 42, input.a, 18);
    out += drawValueBoxw104(148, 12, 56, 42, input.b, 18);
    out += drawArrowLinew104(66, 58, 108, 84);
    out += drawArrowLinew104(174, 58, 132, 84);
    out += drawValueBoxw104(92, 88, 56, 42, input.c, 18);
  }
  out += '</svg>';
  return out;
}

/**
 * drawCompareTeenw104(input) : 십몇인 두 묶음의 수를 세고 크기를 비교하는 그림과 문장 상자를 그린다.
 * 필드: kind1, color1, count1, kind2, color2, count2, leftVal, rightVal, line1: (string|{box:string})[], line2: (string|{box:string})[]
 * 예시: { kind1:'구슬', color1:'빨강', count1:12, kind2:'구슬', color2:'노랑', count2:16, leftVal:12, rightVal:'㉠', line1:['12는 ',{box:'㉡'},' 보다 작습니다.'], line2:[{box:'㉢'},' 은(는) ',{box:'㉣'},' 보다 큽니다.'] }
 */
function drawCompareTeenw104(input) {
  const W = 336, H = 264;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  function drawSideBox(bx, kind, col, count) {
    let s = '<rect x="' + bx + '" y="10" width="148" height="108" rx="8" fill="#F6FBF9" stroke="#176E5C" stroke-width="1.8"/>';
    for (let i = 0; i < count; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      s += drawMiniIconw104(kind, col, bx + 22 + c * 26, 26 + r * 24, 9);
    }
    return s;
  }
  out += drawSideBox(12, input.kind1, input.color1, input.count1);
  out += drawSideBox(176, input.kind2, input.color2, input.count2);

  out += '<rect x="14" y="128" width="308" height="126" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  out += drawMiniIconw104(input.kind1, input.color1, 86, 152, 10);
  if (/^[㉠-㉯□]$/.test(String(input.leftVal))) {
    out += drawValueBoxw104(104, 136, 38, 32, input.leftVal, 16);
  } else {
    out += '<text x="118" y="158" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">' + escXmlw104(input.leftVal) + '</text>';
  }

  out += drawMiniIconw104(input.kind2, input.color2, 198, 152, 10);
  if (/^[㉠-㉯□]$/.test(String(input.rightVal))) {
    out += drawValueBoxw104(216, 136, 38, 32, input.rightVal, 16);
  } else {
    out += '<text x="230" y="158" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">' + escXmlw104(input.rightVal) + '</text>';
  }

  function estTextWidth(str) {
    let w = 0;
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (code >= 0xac00 && code <= 0xd7a3) w += 15.2;
      else if (str[i] === ' ') w += 4.8;
      else if (str[i] === '(' || str[i] === ')' || str[i] === '.') w += 6.2;
      else w += 9.4;
    }
    return w;
  }

  function renderBulletLine(tokens, cy) {
    let s = '<circle cx="30" cy="' + (cy - 5) + '" r="2.6" fill="#1B3A5B"/>';
    let curX = 40;
    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i];
      if (typeof tk === 'string') {
        s += '<text x="' + curX.toFixed(1) + '" y="' + cy + '" font-size="15.5" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">' + escXmlw104(tk) + '</text>';
        curX += estTextWidth(tk);
      } else if (tk && tk.box) {
        s += drawValueBoxw104(curX, cy - 21, 34, 29, tk.box, 15.5);
        curX += 38;
      }
    }
    return s;
  }

  out += renderBulletLine(input.line1 || [], 198);
  out += renderBulletLine(input.line2 || [], 236);
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawBoardItemsw104: drawBoardItemsw104,
  drawTenCountw104: drawTenCountw104,
  drawWordChainw104: drawWordChainw104,
  drawSplitMergew104: drawSplitMergew104,
  drawCompareTeenw104: drawCompareTeenw104
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 1단계
  T.push({
    id: 'w10401',
    name: '두 물건의 길이 비교하기',
    pages: [1, 2],
    level: 1,
    gen(R) {
      const kinds = ['연필', '크레파스', '볼펜', '지우개', '리본'];
      const colors = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
      const [k1, k2] = R.sample(kinds, 2);
      const [c1, c2] = R.sample(colors, 2);
      const shortCm = R.int(4, 7);
      const longCm = shortCm + R.int(3, 5);
      const gaLonger = R.int(0, 1) === 1;
      const cmGa = gaLonger ? longCm : shortCm;
      const cmNa = gaLonger ? shortCm : longCm;
      const win = gaLonger ? '가' : '나';
      const lose = gaLonger ? '나' : '가';
      const figure = {
        tool: 'drawCompareItemsE06H',
        input: {
          mode: 'lengthRow',
          baseline: true,
          labelSide: 'left',
          items: [
            { kind: k1, color: c1, cm: cmGa, label: '가' },
            { kind: k2, color: c2, cm: cmNa, label: '나' }
          ]
        }
      };
      const correct = '더 긴 것은 ' + win + '입니다.';
      const wrongs = [
        '더 긴 것은 ' + lose + '입니다.',
        '더 짧은 것은 ' + win + '입니다.',
        '가와 나의 길이가 같습니다.',
        '어느 것이 더 긴지 비교할 수 없습니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '가와 나의 길이를 비교하여 더 긴 것을 바르게 말한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: win + '가 ' + lose + '보다 더 길므로 더 긴 것은 ' + win + '이다.'
      };
    }
  });

  // 묶음 2 (번호 3, 4, 5) - 2단계
  T.push({
    id: 'w10402',
    name: '길이를 비교하는 말 고르기',
    pages: [3, 4, 5],
    level: 2,
    gen(R) {
      const kinds = ['연필', '볼펜', '지우개', '리본'];
      const colors = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
      const [k1, k2] = R.sample(kinds, 2);
      const [c1, c2] = R.sample(colors, 2);
      const shortCm = R.int(4, 7);
      const longCm = shortCm + R.int(3, 5);
      const firstLonger = R.int(0, 1) === 1;
      const cm1 = firstLonger ? longCm : shortCm;
      const cm2 = firstLonger ? shortCm : longCm;
      const correct = firstLonger ? '깁니다' : '짧습니다';
      const wrongs = [firstLonger ? '짧습니다' : '깁니다', '같습니다', '넓습니다', '좁습니다', '무겁습니다'];
      const figure = {
        tool: 'drawCompareItemsE06H',
        input: {
          mode: 'lengthRow',
          labelSide: 'left',
          items: [
            { kind: k1, color: c1, cm: cm1, label: k1 },
            { kind: k2, color: c2, cm: cm2, label: k2 }
          ]
        }
      };
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 길이를 비교하여 ㉠에 알맞은 말을 고르세요.\n' + k1 + H.josa(k1, '은는') + ' ' + k2 + '보다 더 ㉠.',
        figure,
        choices,
        answer,
        solution: k1 + H.josa(k1, '은는') + ' ' + k2 + '보다 더 ' + (firstLonger ? '길다.' : '짧다.')
      };
    }
  });

  // 묶음 3 (번호 6) - 3단계
  T.push({
    id: 'w10403',
    name: '한쪽 끝을 맞추어 길이 비교하기',
    pages: [6],
    level: 3,
    gen(R) {
      const kinds = ['연필', '자', '크레파스', '리본', '우산'];
      const colors = ['빨강', '노랑', '초록', '파랑', '보라', '분홍'];
      const [k1, k2] = R.sample(kinds, 2);
      const [c1, c2] = R.sample(colors, 2);
      const shortCm = R.int(4, 7);
      const longCm = shortCm + R.int(3, 5);
      const firstLonger = R.int(0, 1) === 1;
      const cm1 = firstLonger ? longCm : shortCm;
      const cm2 = firstLonger ? shortCm : longCm;
      const correct = firstLonger ? '깁니다' : '짧습니다';
      const wrongs = [firstLonger ? '짧습니다' : '깁니다', '같습니다', '넓습니다', '좁습니다', '가볍습니다'];
      const figure = {
        tool: 'drawCompareLengthE14H',
        input: {
          mode: 'horizontal',
          baseline: true,
          items: [
            { label: k1, kind: k1, color: c1, cm: cm1 },
            { label: k2, kind: k2, color: c2, cm: cm2 }
          ]
        }
      };
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: k1 + H.josa(k1, '과와') + ' ' + k2 + '의 길이를 비교하여 ㉠에 알맞은 말을 고르세요.\n' + k1 + H.josa(k1, '은는') + ' ' + k2 + '보다 더 ㉠.',
        figure,
        choices,
        answer,
        solution: '한쪽 끝을 맞추어 비교하면 ' + k1 + H.josa(k1, '은는') + ' ' + k2 + '보다 더 ' + (firstLonger ? '길다.' : '짧다.')
      };
    }
  });
T.push({
    id: 'w10404',
    name: '세 물건 중 가장 긴 것 찾기',
    pages: [7],
    level: 2,
    gen(R) {
      const kinds = ['연필', '자', '크레파스', '리본', '우산'];
      const colors = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
      const ks = R.sample(kinds, 3);
      const cs = R.sample(colors, 3);
      const s = R.int(4, 5), m = s + R.int(2, 3), l = m + R.int(2, 4);
      const lens = R.shuffle([s, m, l]);
      const labels = ['가', '나', '다'];
      const maxIdx = lens.indexOf(l);
      const minIdx = lens.indexOf(s);
      const midIdx = lens.indexOf(m);
      const askLong = R.int(0, 1) === 1;
      const target = askLong ? labels[maxIdx] : labels[minIdx];
      const opp = askLong ? labels[minIdx] : labels[maxIdx];
      const mid = labels[midIdx];
      const word = askLong ? '긴' : '짧은';
      const oppWord = askLong ? '짧은' : '긴';
      const figure = {
        tool: 'drawCompareLengthE14H',
        input: {
          mode: 'horizontal',
          baseline: true,
          items: [0, 1, 2].map(i => ({ label: labels[i], kind: ks[i], color: cs[i], cm: lens[i] }))
        }
      };
      const correct = '가장 ' + word + ' 것은 ' + target + '입니다.';
      const wrongs = [
        '가장 ' + word + ' 것은 ' + mid + '입니다.',
        '가장 ' + word + ' 것은 ' + opp + '입니다.',
        '가장 ' + oppWord + ' 것은 ' + target + '입니다.',
        '세 물건의 길이가 모두 같습니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세 물건의 길이를 비교하여 가장 ' + word + ' 것을 바르게 말한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '세 물건의 길이를 비교하면 가장 ' + word + ' 것은 ' + target + '이다.'
      };
    }
  });

  T.push({
    id: 'w10405',
    name: '가장 긴 것과 가장 짧은 것 차례로 찾기',
    pages: [8],
    level: 3,
    gen(R) {
      const kinds = ['국자', '나무막대', '면봉', '우산', '연필'];
      const colors = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
      const ks = R.sample(kinds, 3);
      const cs = R.sample(colors, 3);
      const hs = R.shuffle([R.int(42, 52), R.int(72, 84), R.int(106, 120)]);
      const labels = ['가', '나', '다'];
      const maxL = labels[hs.indexOf(Math.max(...hs))];
      const minL = labels[hs.indexOf(Math.min(...hs))];
      const allPairs = ['가, 나', '가, 다', '나, 가', '나, 다', '다, 가', '다, 나'];
      const correct = maxL + ', ' + minL;
      const wrongs = allPairs.filter(p => p !== correct);
      const figure = {
        tool: 'drawCompareLengthE14H',
        input: {
          mode: 'horizontal',
          baseline: true,
          items: [0, 1, 2].map(i => ({ label: labels[i], kind: ks[i], color: cs[i], cm: Math.round(hs[i] / 10) }))
        }
      };
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '가장 긴 것과 가장 짧은 것의 기호를 차례로 바르게 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '가장 긴 것은 ' + maxL + '이고, 가장 짧은 것은 ' + minL + '이다.'
      };
    }
  });

  T.push({
    id: 'w10406',
    name: '두 물건의 무게 비교하기',
    pages: [9, 10],
    level: 1,
    gen(R) {
      const pairs = [
        ['무', '버섯'], ['수박', '딸기'], ['호박', '고추'], ['자동차', '자전거'],
        ['피아노', '리코더'], ['책상', '지우개'], ['책가방', '풍선'],
        ['텔레비전', '수첩'], ['의자', '사과'], ['수박', '구슬']
      ];
      const [heavyK, lightK] = R.pick(pairs);
      const gaHeavy = R.int(0, 1) === 1;
      const askHeavy = R.int(0, 1) === 1;
      const items = gaHeavy
        ? [{ label: '가', kind: heavyK }, { label: '나', kind: lightK }]
        : [{ label: '가', kind: lightK }, { label: '나', kind: heavyK }];
      const win = (askHeavy ? gaHeavy : !gaHeavy) ? '가' : '나';
      const lose = win === '가' ? '나' : '가';
      const word = askHeavy ? '무거운' : '가벼운';
      const oppWord = askHeavy ? '가벼운' : '무거운';
      const correct = '더 ' + word + ' 것은 ' + win + '입니다.';
      const wrongs = [
        '더 ' + word + ' 것은 ' + lose + '입니다.',
        '더 ' + oppWord + ' 것은 ' + win + '입니다.',
        '가와 나의 무게가 같습니다.',
        '어느 것이 더 ' + word + '지 알 수 없습니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '가와 나의 무게를 비교하여 더 ' + word + ' 것을 바르게 말한 것을 고르세요.',
        figure: { tool: 'drawWeightCompareE14H', input: { mode: 'objects', items } },
        choices,
        answer,
        solution: heavyK + H.josa(heavyK, '이가') + ' ' + lightK + '보다 더 무거우므로 더 ' + word + ' 것은 ' + win + '이다.'
      };
    }
  });

  T.push({
    id: 'w10407',
    name: '두 물건의 무게를 비교하는 말 고르기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const pairs = [
        ['딸기', '수박'], ['풍선', '자동차'], ['리코더', '피아노'], ['지우개', '책상'],
        ['버섯', '무'], ['고추', '호박'], ['사과', '의자'], ['수첩', '텔레비전'],
        ['구슬', '책가방'], ['귤', '서랍장']
      ];
      const [lightK, heavyK] = R.pick(pairs);
      const lightFirst = R.int(0, 1) === 1;
      const n1 = lightFirst ? lightK : heavyK;
      const n2 = lightFirst ? heavyK : lightK;
      const correct = lightFirst ? '가볍습니다, 무겁습니다' : '무겁습니다, 가볍습니다';
      const wrongs = [
        lightFirst ? '무겁습니다, 가볍습니다' : '가볍습니다, 무겁습니다',
        '무겁습니다, 무겁습니다',
        '가볍습니다, 가볍습니다',
        '같습니다, 같습니다',
        '무겁습니다, 같습니다'
      ];
      const figure = {
        tool: 'drawWeightCompareE14H',
        input: {
          mode: 'objects',
          items: [
            { kind: n1, bottomLabel: n1 },
            { kind: n2, bottomLabel: n2 }
          ]
        }
      };
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 물건의 무게를 비교하려고 합니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n• ' +
          n1 + H.josa(n1, '은는') + ' ' + n2 + '보다 더 ㉠.\n• ' +
          n2 + H.josa(n2, '은는') + ' ' + n1 + '보다 더 ㉡.',
        figure,
        choices,
        answer,
        solution: n1 + H.josa(n1, '은는') + ' ' + n2 + '보다 더 ' + (lightFirst ? '가볍고, ' : '무겁고, ') +
          n2 + H.josa(n2, '은는') + ' ' + n1 + '보다 더 ' + (lightFirst ? '무겁다.' : '가볍다.')
      };
    }
  });

  T.push({
    id: 'w10408',
    name: '기준보다 더 무겁거나 가벼운 것의 개수 세기',
    pages: [13, 14, 15, 16],
    level: 3,
    gen(R) {
      const configs = [
        { ref: '의자', light: ['풍선', '딸기', '사과', '당근', '지우개', '구슬'], heavy: ['책상', '서랍장', '자동차', '오토바이', '피아노'] },
        { ref: '수박', light: ['풍선', '딸기', '버섯', '지우개', '구슬', '고추'], heavy: ['서랍장', '책상', '자동차', '오토바이', '피아노'] },
        { ref: '책가방', light: ['풍선', '딸기', '지우개', '구슬', '버섯', '가위'], heavy: ['책상', '서랍장', '자동차', '오토바이', '피아노'] },
        { ref: '책상', light: ['풍선', '사과', '딸기', '지우개', '구슬', '의자'], heavy: ['자동차', '오토바이', '피아노'] }
      ];
      const cfg = R.pick(configs);
      const maxH = Math.min(4, cfg.heavy.length);
      const hCount = R.int(1, maxH);
      const lCount = R.int(Math.max(1, 5 - hCount), Math.min(4, 6 - hCount));
      const pickedH = R.sample(cfg.heavy, hCount);
      const pickedL = R.sample(cfg.light, lCount);
      const all = R.shuffle([cfg.ref, ...pickedH, ...pickedL]);
      const askHeavy = R.int(0, 1) === 1;
      const answer = askHeavy ? hCount : lCount;
      const targets = askHeavy ? pickedH : pickedL;
      const word = askHeavy ? '무거운' : '가벼운';
      const figure = {
        tool: 'drawWeightCompareE14H',
        input: {
          mode: 'objects',
          box: true,
          cols: 4,
          items: all.map(k => ({
            kind: k,
            bottomLabel: k === cfg.ref ? k + ' (기준)' : (pickedH.includes(k) ? '무거운 ' : '가벼운 ') + k
          }))
        }
      };
      return {
        question: '상자 안에서 ' + cfg.ref + '보다 더 ' + word + ' 것은 모두 몇 개인지 쓰세요.',
        figure,
        answer,
        solution: cfg.ref + '보다 더 ' + word + ' 것은 ' + targets.join(', ') + H.josa(targets[targets.length - 1], '으로') + ' 모두 ' + H.m(answer) + '개이다.'
      };
    }
  });

  T.push({
    id: 'w10409',
    name: '여러 가지 물건 중 가장 넓거나 좁은 것 찾기',
    pages: [17, 18],
    level: 2,
    gen(R) {
      const boardPool = ['시간표', '신문', '그림', '사진', '알림판', '식단표', '달력', '자리표'];
      const wallPool = ['거울', '액자', '그림', '달력', '사진', '포스터'];
      const isBoard = R.int(0, 1) === 1;
      const names = R.sample(isBoard ? boardPool : wallPool, 5);
      const sizes = [
        { w: 62, h: 36 },
        { w: 72, h: 48 },
        { w: 82, h: 60 },
        { w: 92, h: 76 },
        { w: 108, h: 104 }
      ];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const items = order.map((sIdx, i) => ({ label: names[i], w: sizes[sIdx].w, h: sizes[sIdx].h }));
      const askWide = R.int(0, 1) === 1;
      const targetSizeIdx = askWide ? 4 : 0;
      const ansPos = order.indexOf(targetSizeIdx);
      const correct = names[ansPos];
      const wrongs = names.filter((_, i) => i !== ansPos);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: (isBoard ? '게시판에서 ' : '다음 물건 중 ') + '가장 ' + (askWide ? '넓은' : '좁은') + ' 것을 고르세요.',
        figure: { tool: 'drawBoardItemsw104', input: { scene: isBoard ? 'board' : 'wall', items } },
        choices,
        answer,
        solution: '크기를 비교하면 가장 ' + (askWide ? '넓은' : '좁은') + ' 것은 ' + correct + H.josa(correct, '이다') + '.'
      };
    }
  });

  T.push({
    id: 'w10410',
    name: '세 물건의 넓이를 비교하는 말 고르기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const smalls = ['엽서', '휴대전화'];
      const mids = ['책', '달력', '액자', '벽시계'];
      const larges = ['신문', '창문', '바둑판', '거울'];
      const kS = R.pick(smalls), kM = R.pick(mids), kL = R.pick(larges);
      const raw = R.shuffle([
        { kind: kS, bottomLabel: kS === '휴대전화' ? '휴대 전화' : kS, w: 34, h: 44, rank: 0 },
        { kind: kM, bottomLabel: kM, w: 60, h: 70, rank: 1 },
        { kind: kL, bottomLabel: kL, w: 96, h: 100, rank: 2 }
      ]);
      const wideName = raw.find(x => x.rank === 2).bottomLabel;
      const narrowName = raw.find(x => x.rank === 0).bottomLabel;
      const wideFirst = R.int(0, 1) === 1;
      const n1 = wideFirst ? wideName : narrowName;
      const n2 = wideFirst ? narrowName : wideName;
      const correct = wideFirst ? '넓습니다, 좁습니다' : '좁습니다, 넓습니다';
      const wrongs = [
        wideFirst ? '좁습니다, 넓습니다' : '넓습니다, 좁습니다',
        '깁니다, 짧습니다',
        '짧습니다, 깁니다',
        '넓습니다, 넓습니다',
        '좁습니다, 좁습니다'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세 물건의 넓이를 비교할 때, ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n• ' +
          n1 + H.josa(n1, '이가') + ' 가장 ㉠.\n• ' +
          n2 + H.josa(n2, '이가') + ' 가장 ㉡.',
        figure: { tool: 'drawCompareAreaE14H', input: { mode: 'objects', items: raw } },
        choices,
        answer,
        solution: wideName + H.josa(wideName, '이가') + ' 가장 넓고, ' + narrowName + H.josa(narrowName, '이가') + ' 가장 좁다.'
      };
    }
  });

  T.push({
    id: 'w10411',
    name: '두 물건의 넓이 비교하기',
    pages: [21, 22],
    level: 2,
    gen(R) {
      const pairs = [
        ['책', '엽서'], ['창문', '거울'], ['신문', '휴대전화'],
        ['바둑판', '액자'], ['문', '벽시계'], ['달력', '엽서']
      ];
      const [wideK, narrowK] = R.pick(pairs);
      const gaWide = R.int(0, 1) === 1;
      const askWide = R.int(0, 1) === 1;
      const items = gaWide
        ? [{ label: '가', kind: wideK, w: 94, h: 98 }, { label: '나', kind: narrowK, w: 38, h: 48 }]
        : [{ label: '가', kind: narrowK, w: 38, h: 48 }, { label: '나', kind: wideK, w: 94, h: 98 }];
      const win = (askWide ? gaWide : !gaWide) ? '가' : '나';
      const lose = win === '가' ? '나' : '가';
      const word = askWide ? '넓은' : '좁은';
      const oppWord = askWide ? '좁은' : '넓은';
      const correct = '더 ' + word + ' 것은 ' + win + '입니다.';
      const wrongs = [
        '더 ' + word + ' 것은 ' + lose + '입니다.',
        '더 ' + oppWord + ' 것은 ' + win + '입니다.',
        '가와 나의 넓이가 같습니다.',
        '어느 것이 더 ' + word + '지 알 수 없습니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '가와 나의 넓이를 비교하여 더 ' + word + ' 것을 바르게 말한 것을 고르세요.',
        figure: { tool: 'drawCompareAreaE14H', input: { mode: 'objects', items } },
        choices,
        answer,
        solution: '두 물건의 넓이를 비교하면 더 ' + word + ' 것은 ' + win + '이다.'
      };
    }
  });

  T.push({
    id: 'w10412',
    name: '두 그릇에 담을 수 있는 양 비교하기',
    pages: [23, 24, 25, 26],
    level: 2,
    gen(R) {
      const gaMore = R.int(0, 1) === 1;
      const askMore = R.int(0, 1) === 1;
      const useBottles = R.int(0, 1) === 1;
      let figure;
      if (useBottles) {
        const k = R.pick(['어항컵', '물통', '유리병', '주전자']);
        const c = R.pick(['파랑', '초록', '노랑', '분홍']);
        figure = {
          tool: 'drawLiquidCompareE14H',
          input: {
            mode: 'bottles',
            items: [
              { label: '가', kind: k, color: c, size: gaMore ? 'large' : 'small', waterLevel: 0 },
              { label: '나', kind: k, color: c, size: gaMore ? 'small' : 'large', waterLevel: 0 }
            ]
          }
        };
      } else {
        const wSmall = R.int(36, 46), wLarge = R.int(76, 90);
        figure = {
          tool: 'drawLiquidMeasureE06H',
          input: {
            mode: 'cylinders',
            items: [
              { label: '가', width: gaMore ? wLarge : wSmall, height: 92, waterLevel: 0 },
              { label: '나', width: gaMore ? wSmall : wLarge, height: 92, waterLevel: 0 }
            ]
          }
        };
      }
      const win = (askMore ? gaMore : !gaMore) ? '가' : '나';
      const lose = win === '가' ? '나' : '가';
      const word = askMore ? '많은' : '적은';
      const oppWord = askMore ? '적은' : '많은';
      const correct = '담을 수 있는 양이 더 ' + word + ' 것은 ' + win + '입니다.';
      const wrongs = [
        '담을 수 있는 양이 더 ' + word + ' 것은 ' + lose + '입니다.',
        '담을 수 있는 양이 더 ' + oppWord + ' 것은 ' + win + '입니다.',
        '가와 나에 담을 수 있는 양이 같습니다.',
        '어느 것에 더 많이 담을 수 있는지 알 수 없습니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '가와 나 중 담을 수 있는 양이 더 ' + word + ' 것을 바르게 말한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '그릇의 크기를 비교하면 담을 수 있는 양이 더 ' + word + ' 것은 ' + win + '이다.'
      };
    }
  });

  T.push({
    id: 'w10413',
    name: '세 그릇에 담긴 물의 양 비교하기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const byWidth = R.int(0, 1) === 1;
      const labels = ['가', '나', '다'];
      const order = R.shuffle([0, 1, 2]);
      const widths = [36, 60, 88];
      const levels = [0.28, 0.56, 0.84];
      const fixedLv = R.pick([0.55, 0.65, 0.72]);
      const fixedW = R.pick([54, 62]);
      const items = [0, 1, 2].map(i => ({
        label: labels[i],
        width: byWidth ? widths[order[i]] : fixedW,
        height: 92,
        waterLevel: byWidth ? fixedLv : levels[order[i]]
      }));
      const askMost = R.int(0, 1) === 1;
      const target = labels[order.indexOf(askMost ? 2 : 0)];
      const mid = labels[order.indexOf(1)];
      const opp = labels[order.indexOf(askMost ? 0 : 2)];
      const word = askMost ? '많은' : '적은';
      const oppWord = askMost ? '적은' : '많은';
      const correct = '담긴 물의 양이 가장 ' + word + ' 것은 ' + target + '입니다.';
      const wrongs = [
        '담긴 물의 양이 가장 ' + word + ' 것은 ' + mid + '입니다.',
        '담긴 물의 양이 가장 ' + word + ' 것은 ' + opp + '입니다.',
        '담긴 물의 양이 가장 ' + oppWord + ' 것은 ' + target + '입니다.',
        '세 그릇에 담긴 물의 양이 모두 같습니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세 그릇에 담긴 물의 양을 비교하여 가장 ' + word + ' 것을 바르게 말한 것을 고르세요.',
        figure: { tool: 'drawLiquidMeasureE06H', input: { mode: 'cylinders', items } },
        choices,
        answer,
        solution: '세 그릇에 담긴 물의 양을 비교하면 가장 ' + word + ' 것은 ' + target + '이다.'
      };
    }
  });

  T.push({
    id: 'w10414',
    name: '세 그릇에 담을 수 있는 양을 비교하는 말 고르기',
    pages: [29, 31],
    level: 3,
    gen(R) {
      const kSmall = R.pick(['컵', '비커']);
      const kMid = R.pick(['물병', '주전자', '유리병']);
      const kLarge = R.pick(['양동이', '대야']);
      const cs = R.sample(['초록', '분홍', '파랑', '노랑', '보라'], 3);
      const raw = R.shuffle([
        { kind: kSmall, label: kSmall, color: cs[0], scale: 0.5, rank: 0 },
        { kind: kMid, label: kMid, color: cs[1], scale: 0.7, rank: 1 },
        { kind: kLarge, label: kLarge, color: cs[2], scale: 0.9, rank: 2 }
      ]);
      const mostFirst = R.int(0, 1) === 1;
      const n1 = mostFirst ? kLarge : kSmall;
      const n2 = mostFirst ? kSmall : kLarge;
      const correct = mostFirst ? '많습니다, 적습니다' : '적습니다, 많습니다';
      const wrongs = [
        mostFirst ? '적습니다, 많습니다' : '많습니다, 적습니다',
        '많습니다, 많습니다',
        '적습니다, 적습니다',
        '넓습니다, 좁습니다',
        '깁니다, 짧습니다'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세 그릇에 담을 수 있는 양을 비교할 때, ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n• ' +
          n1 + H.josa(n1, '이가') + ' 담을 수 있는 양이 가장 ㉠.\n• ' +
          n2 + H.josa(n2, '이가') + ' 담을 수 있는 양이 가장 ㉡.',
        figure: { tool: 'drawCapacityMeasureE15H', input: { mode: 'containersRow', items: raw } },
        choices,
        answer,
        solution: kLarge + H.josa(kLarge, '이가') + ' 담을 수 있는 양이 가장 많고, ' + kSmall + H.josa(kSmall, '이가') + ' 담을 수 있는 양이 가장 적다.'
      };
    }
  });

  T.push({
    id: 'w10415',
    name: '담을 수 있는 양이 가장 많은 그릇과 가장 적은 그릇 찾기',
    pages: [30, 32],
    level: 3,
    gen(R) {
      const kSmall = R.pick(['컵', '비커']);
      const kMid = R.pick(['물병', '주전자', '유리병']);
      const kLarge = R.pick(['양동이', '대야']);
      const cs = R.sample(['초록', '분홍', '파랑', '노랑', '보라'], 3);
      const useSymbols = R.int(0, 1) === 1;
      const order = R.shuffle([0, 1, 2]);
      const kindsByRank = [kSmall, kMid, kLarge];
      const scalesByRank = [0.5, 0.7, 0.9];
      const symLabels = ['가', '나', '다'];
      const items = [0, 1, 2].map(i => {
        const rk = order[i];
        return useSymbols
          ? { label: symLabels[i], kind: kindsByRank[rk], color: cs[i], scale: scalesByRank[rk] }
          : { label: kindsByRank[rk], kind: kindsByRank[rk], color: cs[i], scale: scalesByRank[rk] };
      });
      const names = [0, 1, 2].map(i => (useSymbols ? symLabels[i] : kindsByRank[order[i]]));
      const maxName = names[order.indexOf(2)];
      const minName = names[order.indexOf(0)];
      const allPairs = [];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (i !== j) allPairs.push(names[i] + ', ' + names[j]);
        }
      }
      const correct = maxName + ', ' + minName;
      const wrongs = allPairs.filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세 그릇에 담을 수 있는 양을 비교할 때, ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.\n• ㉠에 담을 수 있는 양이 가장 많습니다.\n• ㉡에 담을 수 있는 양이 가장 적습니다.',
        figure: { tool: 'drawCapacityMeasureE15H', input: { mode: 'containersRow', items } },
        choices,
        answer,
        solution: maxName + '에 담을 수 있는 양이 가장 많고, ' + minName + '에 담을 수 있는 양이 가장 적다.'
      };
    }
  });

  T.push({
    id: 'w10416',
    name: '10칸 판에 ○를 그려 수 알아보기',
    pages: [33],
    level: 2,
    gen(R) {
      const kinds = ['참외', '사과', '귤', '딸기', '복숭아', '토마토'];
      const kind = R.pick(kinds);
      const count = R.int(6, 10);
      return {
        question: kind + '의 수만큼 빈칸에 ○를 그렸습니다. □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawTenCountw104', input: { mode: 'basketFrame', kind, count, blank: '□' } },
        answer: count,
        solution: kind + '의 수를 세면 모두 ' + H.m(count) + '개이다.'
      };
    }
  });

  T.push({
    id: 'w10417',
    name: '물건의 수를 세어 쓰기',
    pages: [34],
    level: 1,
    gen(R) {
      const kinds = ['자동차', '버스', '사과', '귤', '딸기', '사탕', '구슬', '별'];
      const colors = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
      const kind = R.pick(kinds);
      const color = R.pick(colors);
      const count = R.int(6, 10);
      return {
        question: '수를 세어 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawTenCountw104', input: { mode: 'itemBox', kind, color, count, blank: '□' } },
        answer: count,
        solution: '하나씩 차례대로 세어 보면 모두 ' + H.m(count) + '이다.'
      };
    }
  });

  T.push({
    id: 'w10418',
    name: '1부터 10까지 차례대로 읽기',
    pages: [35, 36],
    level: 2,
    gen(R) {
      const sino = ['일', '이', '삼', '사', '오', '육', '칠', '팔', '구', '십'];
      const native = ['하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
      const isSino = R.int(0, 1) === 1;
      const base = isSino ? sino : native;
      const alt = isSino ? native : sino;
      const idxs = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((a, b) => a - b);
      const marks = ['㉠', '㉡', '㉢', '㉣'];
      const items = base.slice();
      idxs.forEach((pos, k) => { items[pos] = marks[k]; });
      const ansWords = idxs.map(p => base[p]);
      const correct = ansWords.join(', ');
      const w1 = [ansWords[1], ansWords[0], ansWords[2], ansWords[3]].join(', ');
      const w2 = [ansWords[0], ansWords[1], ansWords[3], ansWords[2]].join(', ');
      const w3 = idxs.map(p => alt[p]).join(', ');
      const w4 = idxs.map(p => base[(p + 1) % 10]).join(', ');
      const w5 = idxs.map(p => base[(p + 9) % 10]).join(', ');
      const { choices, answer } = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: (isSino ? '일부터 십까지' : '하나부터 열까지') + ' 차례대로 세어 보려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawWordChainw104', input: { items } },
        choices,
        answer,
        solution: '차례대로 세면 빈칸에 알맞은 말은 ' + correct + '이다.'
      };
    }
  });

  T.push({
    id: 'w10419',
    name: '10이 되려면 몇 개 더 필요한지 구하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const names = ['서준', '성민', '지우', '하은', '도윤', '서연', '민준', '수아'];
      const items = [
        { kind: '정육면체', word: '블록', unit: '개', verb: '쌓았습니다', goal: '쌓으려면' },
        { kind: '사과', word: '사과', unit: '개', verb: '가지고 있습니다', goal: '되려면' },
        { kind: '딸기', word: '딸기', unit: '개', verb: '가지고 있습니다', goal: '되려면' },
        { kind: '귤', word: '귤', unit: '개', verb: '가지고 있습니다', goal: '되려면' },
        { kind: '구슬', word: '구슬', unit: '개', verb: '모았습니다', goal: '모으려면' },
        { kind: '숟가락', word: '숟가락', unit: '개', verb: '놓았습니다', goal: '놓으려면' }
      ];
      const name = R.pick(names);
      const it = R.pick(items);
      const color = R.pick(['빨강', '주황', '노랑', '초록', '파랑']);
      const n = R.int(2, 9);
      const ans = 10 - n;
      const q = it.goal === '되려면'
        ? name + '이는 ' + it.word + H.josa(it.word, '을를') + ' $' + n + '$' + it.unit + ' ' + it.verb + '. ' + it.word + H.josa(it.word, '이가') + ' $10$' + it.unit + '가 되려면 몇 개가 더 필요한지 구하세요.'
        : name + '이는 ' + it.word + H.josa(it.word, '을를') + ' $' + n + '$' + it.unit + ' ' + it.verb + '. ' + it.word + H.josa(it.word, '을를') + ' $10$' + it.unit + ' ' + it.goal + ' 몇 개가 더 필요한지 구하세요.';
      return {
        question: q,
        figure: { tool: 'drawCountGroupE10H', input: { mode: 'grid', kind: it.kind, color, count: n, cols: 5 } },
        answer: ans,
        solution: H.m(n) + '과 ' + H.m(ans, '을를') + ' 모으기 하면 $10$이 되므로 ' + H.m(ans) + '개가 더 필요하다.'
      };
    }
  });

  T.push({
    id: 'w10420',
    name: '10개인 것 찾기',
    pages: [39, 40],
    level: 2,
    gen(R) {
      const kinds = ['사과', '딸기', '귤', '복숭아', '토마토', '감', '레몬', '구슬', '사탕', '달걀'];
      const ks = R.sample(kinds, 3);
      const otherCounts = R.sample([7, 8, 9, 11, 12], 2);
      const labels = ['가', '나', '다'];
      const tenPos = R.int(0, 2);
      let oi = 0;
      const counts = [0, 1, 2].map(i => (i === tenPos ? 10 : otherCounts[oi++]));
      const groups = [0, 1, 2].map(i => ({ label: labels[i], kind: ks[i], count: counts[i] }));
      const win = labels[tenPos];
      const others = labels.filter((_, i) => i !== tenPos);
      const correct = '$10$개인 것은 ' + win + '입니다.';
      const wrongs = [
        '$10$개인 것은 ' + others[0] + '입니다.',
        '$10$개인 것은 ' + others[1] + '입니다.',
        '가, 나, 다 모두 $10$개입니다.',
        '$10$개인 것은 없습니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 $10$개인 것을 바르게 말한 것을 고르세요.',
        figure: { tool: 'drawObjectBundleE09H', input: { mode: 'labeledGroups', groups } },
        choices,
        answer,
        solution: '가는 ' + H.m(counts[0]) + '개, 나는 ' + H.m(counts[1]) + '개, 다는 ' + H.m(counts[2]) + '개이므로 $10$개인 것은 ' + win + '이다.'
      };
    }
  });

  T.push({
    id: 'w10421',
    name: '그림을 보고 모으기 하기 (10 이하)',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const pairs = [
        ['자동차', '빨강', '버스', '초록'],
        ['구슬', '회색', '구슬', '파랑'],
        ['사과', '빨강', '귤', '주황'],
        ['딸기', '분홍', '복숭아', '분홍'],
        ['배구공', '파랑', '농구공', '주황'],
        ['사탕', '보라', '별', '노랑']
      ];
      const [k1, c1, k2, c2] = R.pick(pairs);
      const total = R.pick([7, 8, 9, 10, 10]);
      const count1 = R.int(2, total - 2);
      const count2 = total - count1;
      return {
        question: '그림을 보고 모으기를 하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSplitMergew104',
          input: { mode: 'mergeItems', kind1: k1, color1: c1, count1, kind2: k2, color2: c2, count2, bottom: '□' }
        },
        answer: total,
        solution: H.m(count1, '과와') + ' ' + H.m(count2, '을를') + ' 모으기 하면 ' + H.m(total, '이다') + '.'
      };
    }
  });

  T.push({
    id: 'w10422',
    name: '점 그림을 보고 10 가르기 하기',
    pages: [43],
    level: 3,
    gen(R) {
      const count1 = R.int(1, 9);
      const count2 = 10 - count1;
      const blankLeft = R.int(0, 1) === 1;
      const color = R.pick(['파랑', '초록', '보라', '주황', '빨강']);
      const ans = blankLeft ? count1 : count2;
      const given = blankLeft ? count2 : count1;
      return {
        question: '그림을 보고 가르기를 하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSplitMergew104',
          input: {
            mode: 'splitTenDots',
            count1,
            count2,
            color,
            left: blankLeft ? '□' : count1,
            right: blankLeft ? count2 : '□'
          }
        },
        answer: ans,
        solution: '$10$은 ' + H.m(given, '과와') + ' ' + H.m(ans, '으로') + ' 가르기 할 수 있으므로 □ 안에 알맞은 수는 ' + H.m(ans, '이다') + '.'
      };
    }
  });

  T.push({
    id: 'w10423',
    name: '그림과 수로 10 가르기 하기',
    pages: [44],
    level: 2,
    gen(R) {
      const pairs = [
        ['배구공', '파랑', '농구공', '주황'],
        ['사과', '빨강', '귤', '주황'],
        ['딸기', '분홍', '레몬', '노랑'],
        ['구슬', '초록', '구슬', '보라'],
        ['별', '노랑', '과자', '갈색']
      ];
      const [k1, c1, k2, c2] = R.pick(pairs);
      const count1 = R.int(1, 9);
      const count2 = 10 - count1;
      const blankRight = R.int(0, 1) === 1;
      const ans = blankRight ? count2 : count1;
      const given = blankRight ? count1 : count2;
      return {
        question: '그림을 보고 가르기를 하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSplitMergew104',
          input: {
            mode: 'itemsAndSplitBond',
            kind1: k1, color1: c1, count1,
            kind2: k2, color2: c2, count2,
            top: 10,
            left: blankRight ? count1 : '□',
            right: blankRight ? '□' : count2
          }
        },
        answer: ans,
        solution: '$10$을 ' + H.m(given, '과와') + ' ' + H.m(ans, '으로') + ' 가르기 할 수 있으므로 빈칸에 알맞은 수는 ' + H.m(ans, '이다') + '.'
      };
    }
  });

  T.push({
    id: 'w10424',
    name: '10개씩 묶어 십몇 세기',
    pages: [45, 46],
    level: 3,
    gen(R) {
      const kinds = ['구슬', '사과', '딸기', '귤', '당근', '피망', '밤', '바나나', '숟가락'];
      const colors = ['초록', '파랑', '빨강', '주황', '노랑', '보라'];
      const kind = R.pick(kinds);
      const color = R.pick(colors);
      const count = R.int(11, 19);
      return {
        question: '$10$개씩 묶어 세어 보고 ' + kind + H.josa(kind, '이가') + ' 모두 몇 개인지 수로 쓰세요.',
        figure: { tool: 'drawCountGroupE10H', input: { mode: 'grid', kind, color, count, cols: 5 } },
        answer: count,
        solution: '$10$개씩 $1$묶음과 낱개 ' + H.m(count - 10) + '개이므로 모두 ' + H.m(count, '이다') + '.'
      };
    }
  });

  T.push({
    id: 'w10425',
    name: '십몇을 수로 쓰고 읽기',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const reads = ['', '열하나', '열둘', '열셋', '열넷', '열다섯', '열여섯', '열일곱', '열여덟', '열아홉'];
      const wrongTens = ['', '십', '이십', '삼십', '사십', '오십', '육십', '칠십', '팔십', '구십'];
      const ones = R.int(1, 9);
      const num = 10 + ones;
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '주황']);
      const alt1 = ones === 9 ? 8 : ones + 1;
      const alt2 = ones === 1 ? 2 : ones - 1;
      const correct = '$' + num + '$ - ' + reads[ones];
      const wrongs = [
        '$' + num + '$ - ' + wrongTens[ones],
        '$' + (10 + alt1) + '$ - ' + reads[alt1],
        '$' + (10 + alt2) + '$ - ' + reads[alt2],
        '$' + (ones * 10 + 1) + '$ - ' + reads[ones],
        '$' + num + '$ - ' + reads[alt1]
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '수 모형이 나타내는 수와 읽는 말을 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawObjectBundleE09H',
          input: { mode: 'tensOnes', style: 'cubes', tens: 1, ones, color }
        },
        choices,
        answer,
        solution: '$10$개씩 $1$묶음과 낱개 ' + H.m(ones) + '개는 ' + H.m(num, '으로') + ' 쓰고 ' + reads[ones] + H.josa(reads[ones], '이다').slice(0, -1) + '라고 읽는다.'
      };
    }
  });

  T.push({
    id: 'w10426',
    name: '십몇의 크기 비교하기',
    pages: [49, 50, 51, 52],
    level: 3,
    gen(R) {
      const pairs = [
        ['구슬', '빨강', '구슬', '노랑'],
        ['별', '노랑', '과자', '갈색'],
        ['아이스크림', '주황', '사탕', '파랑'],
        ['사과', '빨강', '귤', '주황'],
        ['딸기', '분홍', '레몬', '노랑']
      ];
      const [k1, c1, k2, c2] = R.pick(pairs);
      const [n1, n2] = R.sample([11, 12, 13, 14, 15, 16, 17, 18, 19], 2);
      const blankRight = R.int(0, 1) === 1;
      const line2Big = R.int(0, 1) === 1;
      const big = Math.max(n1, n2), small = Math.min(n1, n2);
      let cA, cB, line1;
      if (blankRight) {
        cA = n2;
        cB = n2;
        line1 = [String(n1) + H.josa(n1, '은는') + ' ', { box: '㉡' }, ' 보다 ' + (n1 < n2 ? '작습니다.' : '큽니다.')];
      } else {
        cA = n1;
        cB = n1;
        line1 = [{ box: '㉡' }, ' 은(는) ' + n2 + '보다 ' + (n1 > n2 ? '큽니다.' : '작습니다.')];
      }
      const cC = line2Big ? big : small;
      const cD = line2Big ? small : big;
      const line2 = [{ box: '㉢' }, ' 은(는) ', { box: '㉣' }, ' 보다 ' + (line2Big ? '큽니다.' : '작습니다.')];

      const fmt = (a, b, c, d) => '$' + a + '$, $' + b + '$, $' + c + '$, $' + d + '$';
      const correct = fmt(cA, cB, cC, cD);
      const altCnt = cA < 19 ? cA + 1 : cA - 1;
      const givenCnt = blankRight ? n1 : n2;
      const wrongs = [
        fmt(cA, cB, cD, cC),
        fmt(altCnt, altCnt, Math.max(altCnt, givenCnt), Math.min(altCnt, givenCnt)),
        fmt(altCnt, altCnt, Math.min(altCnt, givenCnt), Math.max(altCnt, givenCnt)),
        fmt(cA, givenCnt, cC, cD),
        fmt(givenCnt, givenCnt, cC, cD)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCompareTeenw104',
          input: {
            kind1: k1, color1: c1, count1: n1,
            kind2: k2, color2: c2, count2: n2,
            leftVal: blankRight ? n1 : '㉠',
            rightVal: blankRight ? '㉠' : n2,
            line1,
            line2
          }
        },
        choices,
        answer,
        solution: '두 묶음의 수는 ' + H.m(n1, '과와') + ' ' + H.m(n2, '이고') + ', ' + H.m(big, '은는') + ' ' + H.m(small) + '보다 크다.'
      };
    }
  });

  T.push({
    id: 'w10427',
    name: '그림을 보고 모으기 하기 (십몇)',
    pages: [53, 54],
    level: 3,
    gen(R) {
      const pairs = [
        ['막대사탕', '분홍', '사탕', '파랑'],
        ['사과', '빨강', '귤', '주황'],
        ['딸기', '분홍', '레몬', '노랑'],
        ['별', '노랑', '과자', '갈색'],
        ['구슬', '초록', '구슬', '주황']
      ];
      const [k1, c1, k2, c2] = R.pick(pairs);
      const count1 = R.int(4, 9);
      const count2 = R.int(Math.max(3, 11 - count1), 9);
      const sum = count1 + count2;
      const blankRight = R.int(0, 1) === 1;
      const a1 = blankRight ? count2 : count1;
      const a2 = sum;
      const fmt = (x, y) => '$' + x + '$, $' + y + '$';
      const correct = fmt(a1, a2);
      const wrongs = [
        fmt(a1 + 1, a2 + 1),
        fmt(a1 > 2 ? a1 - 1 : a1 + 2, a2 - 1),
        fmt(a1, a2 + 1),
        fmt(a1, a2 - 1),
        fmt(a2, a1)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 모으기를 할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSplitMergew104',
          input: {
            mode: 'visualMergeBond',
            kind1: k1, color1: c1, count1,
            kind2: k2, color2: c2, count2,
            left: blankRight ? count1 : '㉠',
            right: blankRight ? '㉠' : count2,
            bottom: '㉡'
          }
        },
        choices,
        answer,
        solution: H.m(count1, '과와') + ' ' + H.m(count2, '을를') + ' 모으기 하면 ' + H.m(sum, '이다') + '.'
      };
    }
  });

  T.push({
    id: 'w10428',
    name: '그림을 보고 가르기 하기 (십몇)',
    pages: [55, 56],
    level: 3,
    gen(R) {
      const inBoxes = R.int(0, 1) === 1;
      const count1 = R.int(4, 9);
      const count2 = R.int(Math.max(4, 11 - count1), 9);
      const total = count1 + count2;
      if (inBoxes) {
        const shapePairs = [
          ['세모', '초록', '네모', '보라'],
          ['동그라미', '주황', '세모', '파랑'],
          ['별', '노랑', '네모', '분홍'],
          ['동그라미', '초록', '네모', '노랑']
        ];
        const [k1, c1, k2, c2] = R.pick(shapePairs);
        const fmt3 = (x, y, z) => '$' + x + '$, $' + y + '$, $' + z + '$';
        const correct = fmt3(total, count1, count2);
        const wrongs = [
          fmt3(total, count2, count1),
          fmt3(total + 1, count1 + 1, count2),
          fmt3(total - 1, count1, count2 - 1),
          fmt3(total, count1 + 1, count2 - 1),
          fmt3(count1, count2, total)
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '그림을 보고 가르기를 할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawSplitMergew104',
            input: {
              mode: 'visualSplitBond',
              subMode: 'inBoxes',
              kind1: k1, color1: c1, count1,
              kind2: k2, color2: c2, count2,
              top: '㉠', left: '㉡', right: '㉢'
            }
          },
          choices,
          answer,
          solution: '전체 ' + H.m(total) + '개를 ' + H.m(count1) + '개와 ' + H.m(count2) + '개로 가르기 한 것이다.'
        };
      }
      const fruitPairs = [
        ['복숭아', '분홍', '레몬', '노랑'],
        ['사과', '빨강', '귤', '주황'],
        ['딸기', '분홍', '참외', '노랑'],
        ['막대사탕', '분홍', '사탕', '파랑']
      ];
      const [k1, c1, k2, c2] = R.pick(fruitPairs);
      const fmt2 = (x, y) => '$' + x + '$, $' + y + '$';
      const correct = fmt2(total, count2);
      const wrongs = [
        fmt2(total, count1),
        fmt2(total + 1, count2 + 1),
        fmt2(total - 1, count2 - 1),
        fmt2(total, count2 + 1),
        fmt2(count2, total)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 가르기를 할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSplitMergew104',
          input: {
            mode: 'visualSplitBond',
            subMode: 'withBond',
            kind1: k1, color1: c1, count1,
            kind2: k2, color2: c2, count2,
            top: '㉠', left: count1, right: '㉡'
          }
        },
        choices,
        answer,
        solution: '전체 ' + H.m(total, '을를') + ' ' + H.m(count1, '과와') + ' ' + H.m(count2, '으로') + ' 가르기 할 수 있다.'
      };
    }
  });

  T.push({
    id: 'w10429',
    name: '두 수를 모으기 하기 (십몇)',
    pages: [57, 58],
    level: 3,
    gen(R) {
      let a, b;
      if (R.int(0, 1) === 1) {
        const teen = R.int(11, 17);
        const single = R.int(2, 19 - teen);
        if (R.int(0, 1) === 1) { a = single; b = teen; }
        else { a = teen; b = single; }
      } else {
        a = R.int(4, 9);
        b = R.int(11 - a, 9);
      }
      const sum = a + b;
      return {
        question: '모으기를 하여 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawSplitMergew104', input: { mode: 'pureBond', dir: 'merge', a, b, c: '□' } },
        answer: sum,
        solution: H.m(a, '과와') + ' ' + H.m(b, '을를') + ' 모으기 하면 ' + H.m(sum, '이다') + '.'
      };
    }
  });

  T.push({
    id: 'w10430',
    name: '서로 다른 두 가지 방법으로 가르기 하기',
    pages: [59, 60],
    level: 3,
    gen(R) {
      const items = [
        ['구슬', '주황'], ['과자', '노랑'], ['사과', '빨강'],
        ['귤', '주황'], ['별', '노랑'], ['사탕', '분홍']
      ];
      const [kind, color] = R.pick(items);
      const total = R.int(11, 18);
      const pool = [];
      for (let i = 2; i <= total - 2; i++) pool.push(i);
      const [left1, left2] = R.sample(pool, 2);
      const ans1 = total - left1;
      const ans2 = total - left2;
      const fmt = (x, y) => '$' + x + '$, $' + y + '$';
      const correct = fmt(ans1, ans2);
      const wrongs = [
        fmt(ans2, ans1),
        fmt(ans1 + 1, ans2),
        fmt(ans1, ans2 + 1),
        fmt(ans1 - 1, ans2 - 1),
        fmt(left1, left2)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '서로 다른 두 가지 방법으로 가르기를 할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSplitMergew104',
          input: { mode: 'doubleSplit', kind, color, total, left1, right1: '㉠', left2, right2: '㉡' }
        },
        choices,
        answer,
        solution: H.m(total, '은는') + ' ' + H.m(left1, '과와') + ' ' + H.m(ans1) + ', 또 ' + H.m(left2, '과와') + ' ' + H.m(ans2, '으로') + ' 가르기 할 수 있다.'
      };
    }
  });

  return {
    unit: 'w104',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w104',e)}}
