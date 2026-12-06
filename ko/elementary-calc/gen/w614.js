// ---- w614
if(!CALLS['w614']){CALLS['w614']=1;try{
function escW614(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function drawArcDimW614(x1, y1, x2, y2, bulge, label, lx, ly, anchor) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const cx = mx + nx * bulge, cy = my + ny * bulge;
  const tx = lx !== undefined ? lx : mx + nx * (bulge * 0.9 + (bulge >= 0 ? 14 : -14));
  const ty = ly !== undefined ? ly : my + ny * (bulge * 0.9 + (bulge >= 0 ? 14 : -14)) + 5;
  let lblSvg = '';
  if (label === '□ cm' || label === '□ m') {
    const unit = label.slice(2);
    const bx = anchor === 'start' ? tx : anchor === 'end' ? tx - 48 : tx - 24;
    lblSvg = '<rect x="' + bx.toFixed(1) + '" y="' + (ty - 16).toFixed(1) + '" width="22" height="22" rx="3" fill="#fff" stroke="#176E5C" stroke-width="1.5"/>' +
      '<text x="' + (bx + 26).toFixed(1) + '" y="' + ty.toFixed(1) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B">' + escW614(unit) + '</text>';
  } else {
    lblSvg = '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="' + (anchor || 'middle') + '">' + escW614(label) + '</text>';
  }
  return '<path d="M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Q' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ',' + y2.toFixed(1) + '" fill="none" stroke="#ED764B" stroke-width="1.4" stroke-dasharray="3,2"/>' + lblSvg;
}

/**
 * drawCuboidFacesW614(input) : 면 ㉠, ㉡, ㉢이 표시된 직육면체와 아래 빈칸 표를 그린다.
 * 필드: w, d, h, unit('cm'), faceLabels(['㉠','㉡','㉢']), tableRows([[왼쪽글, 오른쪽글], ...])
 * 예시: { w:7, d:4, h:5, unit:'cm', faceLabels:['㉠','㉡','㉢'], tableRows:[['면 ㉠의 넓이(cm²)','㉠'],['면 ㉡의 넓이(cm²)','㉡'],['면 ㉢의 넓이(cm²)','㉢'],['직육면체의 겉넓이(cm²)','㉣']] }
 */
function drawCuboidFacesW614(input) {
  const w = Number(input.w) || 6, d = Number(input.d) || 4, h = Number(input.h) || 5;
  const unit = input.unit || 'cm';
  const fl = input.faceLabels || ['㉠', '㉡', '㉢'];
  const rows = input.tableRows || [];
  const W = 320;
  const maxDim = Math.max(w, d, h, 4);
  const scale = 95 / maxDim;
  const pw = Math.max(55, Math.min(115, w * scale));
  const ph = Math.max(45, Math.min(85, h * scale));
  const pdx = Math.max(25, Math.min(50, d * scale * 0.55));
  const pdy = Math.max(18, Math.min(36, d * scale * 0.38));

  const x0 = Math.round((W - (pw + pdx)) / 2) - 10;
  const y0 = 20 + pdy;

  const F_TL = [x0, y0], F_TR = [x0 + pw, y0], F_BR = [x0 + pw, y0 + ph], F_BL = [x0, y0 + ph];
  const B_TL = [x0 + pdx, y0 - pdy], B_TR = [x0 + pw + pdx, y0 - pdy], B_BR = [x0 + pw + pdx, y0 + ph - pdy], B_BL = [x0 + pdx, y0 + ph - pdy];

  const poly = (pts, fill) => '<polygon points="' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.6" stroke-linejoin="round"/>';
  const dline = (a, b) => '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="#176E5C" stroke-width="1.3" stroke-dasharray="4,3"/>';

  let svg = '';
  svg += poly([B_TL, B_TR, F_TR, F_TL], '#E6F5F0');
  svg += poly([F_TL, F_TR, F_BR, F_BL], '#D9F0E9');
  svg += poly([F_TR, B_TR, B_BR, F_BR], '#AEDDCF');
  svg += dline(B_TL, B_BL) + dline(B_BL, F_BL) + dline(B_BL, B_BR);

  const topC = [(B_TL[0] + F_TR[0]) / 2, (B_TL[1] + F_TR[1]) / 2 + 5];
  const frontC = [(F_TL[0] + F_BR[0]) / 2, (F_TL[1] + F_BR[1]) / 2 + 5];
  const rightC = [(F_TR[0] + B_BR[0]) / 2, (F_TR[1] + B_BR[1]) / 2 + 5];

  svg += '<text x="' + topC[0].toFixed(1) + '" y="' + topC[1].toFixed(1) + '" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + escW614(fl[0]) + '</text>';
  svg += '<text x="' + frontC[0].toFixed(1) + '" y="' + frontC[1].toFixed(1) + '" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + escW614(fl[1]) + '</text>';
  svg += '<text x="' + rightC[0].toFixed(1) + '" y="' + rightC[1].toFixed(1) + '" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + escW614(fl[2]) + '</text>';

  svg += drawArcDimW614(F_BL[0], F_BL[1], F_BR[0], F_BR[1], 16, w + ' ' + unit, (F_BL[0] + F_BR[0]) / 2, F_BL[1] + 22, 'middle');
  svg += drawArcDimW614(F_BR[0], F_BR[1], B_BR[0], B_BR[1], 14, d + ' ' + unit, (F_BR[0] + B_BR[0]) / 2 + 12, (F_BR[1] + B_BR[1]) / 2 + 18, 'start');
  svg += drawArcDimW614(B_TR[0], B_TR[1], B_BR[0], B_BR[1], 16, h + ' ' + unit, B_TR[0] + 14, (B_TR[1] + B_BR[1]) / 2 + 5, 'start');

  let curY = F_BL[1] + 34;
  if (rows.length > 0) {
    const tx = 20, tw = 280, col1 = 185, rh = 30;
    const th = rows.length * rh;
    svg += '<rect x="' + tx + '" y="' + curY + '" width="' + tw + '" height="' + th + '" fill="#fff" stroke="#176E5C" stroke-width="1.5"/>';
    svg += '<rect x="' + tx + '" y="' + curY + '" width="' + col1 + '" height="' + th + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    for (let i = 0; i < rows.length; i++) {
      const ry = curY + i * rh;
      if (i > 0) {
        svg += '<line x1="' + tx + '" y1="' + ry + '" x2="' + (tx + tw) + '" y2="' + ry + '" stroke="#176E5C" stroke-width="1.2"/>';
      }
      svg += '<text x="' + (tx + col1 / 2) + '" y="' + (ry + 20) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + escW614(rows[i][0]) + '</text>';
      svg += '<text x="' + (tx + col1 + (tw - col1) / 2) + '" y="' + (ry + 20) + '" font-size="16" font-weight="bold" font-family="sans-serif" fill="#E2553A" text-anchor="middle">' + escW614(rows[i][1]) + '</text>';
    }
    curY += th + 10;
  } else {
    curY += 6;
  }
  return '<svg viewBox="0 0 ' + W + ' ' + Math.round(curY) + '" width="' + W + '" height="' + Math.round(curY) + '" xmlns="http://www.w3.org/2000/svg">' + svg + '</svg>';
}

/**
 * drawGridNetW614(input) : 왼쪽의 단위 모눈 겨냥도와 오른쪽의 모눈 위 전개도 및 하단 공식 상자를 그린다.
 * 필드: w, d, h, unit('cm'), formulaLines(string[])
 * 예시: { w:3, d:2, h:2, unit:'cm', formulaLines:['(한 꼭짓점에서 만나는 세 면의 넓이의 합) × 2','= (3 × ㉠ + 2 × 2 + 3 × ㉡) × 2','= ㉢ (cm²)'] }
 */
function drawGridNetW614(input) {
  const w = Number(input.w) || 3, d = Number(input.d) || 2, h = Number(input.h) || 2;
  const unit = input.unit || 'cm';
  const lines = input.formulaLines || [];
  const W = 340;

  const netCols = 2 * (w + d) + 2;
  const netRows = 2 * d + h + 2;
  const cell = Math.min(Math.floor(195 / netCols), Math.floor(135 / netRows), 16);
  const gx0 = 128, gy0 = 16;
  const gw = netCols * cell, gh = netRows * cell;

  let svg = '';
  svg += '<rect x="' + gx0 + '" y="' + gy0 + '" width="' + gw + '" height="' + gh + '" fill="#F7FCFA" stroke="#AEDDCF" stroke-width="1"/>';
  for (let c = 1; c < netCols; c++) {
    const x = gx0 + c * cell;
    svg += '<line x1="' + x + '" y1="' + gy0 + '" x2="' + x + '" y2="' + (gy0 + gh) + '" stroke="#AEDDCF" stroke-width="0.9" stroke-dasharray="2,2"/>';
  }
  for (let r = 1; r < netRows; r++) {
    const y = gy0 + r * cell;
    svg += '<line x1="' + gx0 + '" y1="' + y + '" x2="' + (gx0 + gw) + '" y2="' + y + '" stroke="#AEDDCF" stroke-width="0.9" stroke-dasharray="2,2"/>';
  }

  const rx = (c) => gx0 + (c + 1) * cell;
  const ry = (r) => gy0 + (r + 1) * cell;
  const rects = [
    [0, 0, w, d],
    [0, d, w, h],
    [0, d + h, w, d],
    [w, d, d, h],
    [w + d, d, w, h],
    [2 * w + d, d, d, h]
  ];
  for (const [c, r, rw, rh] of rects) {
    svg += '<rect x="' + rx(c) + '" y="' + ry(r) + '" width="' + (rw * cell) + '" height="' + (rh * cell) + '" fill="#D9F0E9" fill-opacity="0.65" stroke="none"/>';
  }
  for (let c = 1; c < netCols; c++) {
    const x = gx0 + c * cell;
    svg += '<line x1="' + x + '" y1="' + gy0 + '" x2="' + x + '" y2="' + (gy0 + gh) + '" stroke="#AEDDCF" stroke-width="0.8" stroke-dasharray="2,2"/>';
  }
  for (let r = 1; r < netRows; r++) {
    const y = gy0 + r * cell;
    svg += '<line x1="' + gx0 + '" y1="' + y + '" x2="' + (gx0 + gw) + '" y2="' + y + '" stroke="#AEDDCF" stroke-width="0.8" stroke-dasharray="2,2"/>';
  }
  for (const [c, r, rw, rh] of rects) {
    svg += '<rect x="' + rx(c) + '" y="' + ry(r) + '" width="' + (rw * cell) + '" height="' + (rh * cell) + '" fill="none" stroke="#176E5C" stroke-width="1.6"/>';
  }

  svg += drawArcDimW614(gx0, gy0, gx0 + cell, gy0, -8, '1 ' + unit, gx0 + cell / 2, gy0 - 6, 'middle');
  svg += drawArcDimW614(gx0, gy0, gx0, gy0 + cell, -8, '1 ' + unit, gx0 - 6, gy0 + cell / 2 + 4, 'end');

  const cs = Math.min(13, Math.floor(55 / Math.max(w, d, h)));
  const dx = cs * 0.55, dy = cs * 0.4;
  const cx0 = 24, cy0 = gy0 + Math.round(gh / 2) - Math.round((h * cs) / 2) + 12;
  const cw = w * cs, ch = h * cs, cdx = d * dx, cdy = d * dy;

  const F_TL = [cx0, cy0], F_TR = [cx0 + cw, cy0], F_BR = [cx0 + cw, cy0 + ch], F_BL = [cx0, cy0 + ch];
  const B_TL = [cx0 + cdx, cy0 - cdy], B_TR = [cx0 + cw + cdx, cy0 - cdy], B_BR = [cx0 + cw + cdx, cy0 + ch - cdy];
  const poly = (pts, fill) => '<polygon points="' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.4" stroke-linejoin="round"/>';
  svg += poly([B_TL, B_TR, F_TR, F_TL], '#E6F5F0');
  svg += poly([F_TL, F_TR, F_BR, F_BL], '#D9F0E9');
  svg += poly([F_TR, B_TR, B_BR, F_BR], '#AEDDCF');

  for (let i = 1; i < w; i++) {
    svg += '<line x1="' + (cx0 + i * cs) + '" y1="' + cy0 + '" x2="' + (cx0 + i * cs) + '" y2="' + (cy0 + ch) + '" stroke="#176E5C" stroke-width="0.8"/>';
    svg += '<line x1="' + (cx0 + i * cs) + '" y1="' + cy0 + '" x2="' + (cx0 + i * cs + cdx) + '" y2="' + (cy0 - cdy) + '" stroke="#176E5C" stroke-width="0.8"/>';
  }
  for (let i = 1; i < h; i++) {
    svg += '<line x1="' + cx0 + '" y1="' + (cy0 + i * cs) + '" x2="' + (cx0 + cw) + '" y2="' + (cy0 + i * cs) + '" stroke="#176E5C" stroke-width="0.8"/>';
    svg += '<line x1="' + (cx0 + cw) + '" y1="' + (cy0 + i * cs) + '" x2="' + (cx0 + cw + cdx) + '" y2="' + (cy0 + i * cs - cdy) + '" stroke="#176E5C" stroke-width="0.8"/>';
  }
  for (let i = 1; i < d; i++) {
    svg += '<line x1="' + (cx0 + i * dx) + '" y1="' + (cy0 - i * dy) + '" x2="' + (cx0 + cw + i * dx) + '" y2="' + (cy0 - i * dy) + '" stroke="#176E5C" stroke-width="0.8"/>';
    svg += '<line x1="' + (cx0 + cw + i * dx) + '" y1="' + (cy0 - i * dy) + '" x2="' + (cx0 + cw + i * dx) + '" y2="' + (cy0 + ch - i * dy) + '" stroke="#176E5C" stroke-width="0.8"/>';
  }
  svg += drawArcDimW614(F_TL[0], F_TL[1], F_TL[0] + cs, F_TL[1], -8, '1 ' + unit, F_TL[0] + cs / 2 - 4, F_TL[1] - 8, 'middle');

  let curY = Math.max(gy0 + gh, cy0 + ch) + 18;
  if (lines.length > 0) {
    const fh = lines.length * 24 + 14;
    svg += '<rect x="12" y="' + curY + '" width="316" height="' + fh + '" rx="6" fill="#F7FCFA" stroke="#176E5C" stroke-width="1.3"/>';
    for (let i = 0; i < lines.length; i++) {
      svg += '<text x="22" y="' + (curY + 23 + i * 24) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B">' + escW614(lines[i]) + '</text>';
    }
    curY += fh + 8;
  }
  return '<svg viewBox="0 0 ' + W + ' ' + Math.round(curY) + '" width="' + W + '" height="' + Math.round(curY) + '" xmlns="http://www.w3.org/2000/svg">' + svg + '</svg>';
}

/**
 * drawCubeNetW614(input) : 정육면체의 다양한 전개도(11종 중 지정 모양)와 한 모서리 치수를 그린다.
 * 필드: cells([[c,r],...]), dimCellIndex(0~5), sideLabel('5 cm')
 * 예시: { cells:[[0,1],[0,2],[1,1],[2,0],[2,1],[3,1]], sideLabel:'5 cm' }
 */
function drawCubeNetW614(input) {
  const cells = input.cells || [[0, 1], [0, 2], [1, 1], [2, 0], [2, 1], [3, 1]];
  const sideLabel = input.sideLabel || '5 cm';
  const W = 320;
  let minC = 99, maxC = -99, minR = 99, maxR = -99;
  for (const [c, r] of cells) {
    if (c < minC) minC = c;
    if (c > maxC) maxC = c;
    if (r < minR) minR = r;
    if (r > maxR) maxR = r;
  }
  const cols = maxC - minC + 1, rows = maxR - minR + 1;
  const s = Math.min(Math.floor(220 / cols), Math.floor(150 / rows), 44);
  const x0 = Math.round((W - cols * s) / 2) - 10;
  const y0 = 16;

  const set = new Set(cells.map(([c, r]) => (c - minC) + ',' + (r - minR)));
  let svg = '';
  for (const [oc, or] of cells) {
    const c = oc - minC, r = or - minR;
    svg += '<rect x="' + (x0 + c * s) + '" y="' + (y0 + r * s) + '" width="' + s + '" height="' + s + '" fill="#D9F0E9" stroke="none"/>';
  }
  const edgeDraw = (x1, y1, x2, y2, shared) =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#176E5C" stroke-width="' + (shared ? '1.3' : '1.7') + '"' + (shared ? ' stroke-dasharray="4,3"' : '') + '/>';

  let botCell = null;
  for (const [oc, or] of cells) {
    const c = oc - minC, r = or - minR;
    const x = x0 + c * s, y = y0 + r * s;
    svg += edgeDraw(x, y, x + s, y, set.has(c + ',' + (r - 1)));
    svg += edgeDraw(x, y + s, x + s, y + s, set.has(c + ',' + (r + 1)));
    svg += edgeDraw(x, y, x, y + s, set.has((c - 1) + ',' + r));
    svg += edgeDraw(x + s, y, x + s, y + s, set.has((c + 1) + ',' + r));
    if (!botCell || r > botCell[1] || (r === botCell[1] && c > botCell[0])) botCell = [c, r];
  }
  const bx = x0 + botCell[0] * s, by = y0 + botCell[1] * s;
  svg += drawArcDimW614(bx, by + s, bx + s, by + s, 14, sideLabel, bx + s / 2, by + s + 22, 'middle');
  const H = y0 + rows * s + 34;
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + svg + '</svg>';
}

/**
 * drawUnitObjectsW614(input) : 부피가 약 1 cm³인 물건 찾기용 3개의 물건 그림(가, 나, 다)을 그린다.
 * 필드: items([{label:'가', kind:'지우개'}, ...])
 * kind: '각설탕'|'주사위'|'지우개'|'큐브'|'냉장고'|'옷장'|'필통'|'사전'
 */
function drawUnitObjectsW614(input) {
  const items = input.items || [
    { label: '가', kind: '지우개' },
    { label: '나', kind: '각설탕' },
    { label: '다', kind: '큐브' }
  ];
  const W = 330, H = 150;
  let svg = '<rect x="8" y="8" width="314" height="134" rx="8" fill="#fff" stroke="#176E5C" stroke-width="1.4"/>';

  const drawKind = (kind, cx, cy) => {
    let g = '';
    if (kind === '각설탕') {
      g += '<polygon points="' + (cx - 10) + ',' + (cy - 4) + ' ' + cx + ',' + (cy - 10) + ' ' + (cx + 12) + ',' + (cy - 6) + ' ' + (cx + 2) + ',' + cy + '" fill="#D7B899" stroke="#8C6239" stroke-width="1.2"/>';
      g += '<polygon points="' + (cx - 10) + ',' + (cy - 4) + ' ' + (cx + 2) + ',' + cy + ' ' + (cx + 2) + ',' + (cy + 12) + ' ' + (cx - 10) + ',' + (cy + 8) + '" fill="#C49A6C" stroke="#8C6239" stroke-width="1.2"/>';
      g += '<polygon points="' + (cx + 2) + ',' + cy + ' ' + (cx + 12) + ',' + (cy - 6) + ' ' + (cx + 12) + ',' + (cy + 6) + ' ' + (cx + 2) + ',' + (cy + 12) + '" fill="#A67C52" stroke="#8C6239" stroke-width="1.2"/>';
    } else if (kind === '주사위') {
      g += '<polygon points="' + (cx - 11) + ',' + (cy - 5) + ' ' + cx + ',' + (cy - 11) + ' ' + (cx + 11) + ',' + (cy - 5) + ' ' + cx + ',' + (cy + 1) + '" fill="#fff" stroke="#1B3A5B" stroke-width="1.3"/>';
      g += '<polygon points="' + (cx - 11) + ',' + (cy - 5) + ' ' + cx + ',' + (cy + 1) + ' ' + cx + ',' + (cy + 13) + ' ' + (cx - 11) + ',' + (cy + 7) + '" fill="#F0F4F8" stroke="#1B3A5B" stroke-width="1.3"/>';
      g += '<polygon points="' + cx + ',' + (cy + 1) + ' ' + (cx + 11) + ',' + (cy - 5) + ' ' + (cx + 11) + ',' + (cy + 7) + ' ' + cx + ',' + (cy + 13) + '" fill="#D9E2EC" stroke="#1B3A5B" stroke-width="1.3"/>';
      g += '<circle cx="' + cx + '" cy="' + (cy - 5) + '" r="1.8" fill="#E2553A"/>';
      g += '<circle cx="' + (cx - 5) + '" cy="' + (cy + 4) + '" r="1.4" fill="#1B3A5B"/>';
      g += '<circle cx="' + (cx + 4) + '" cy="' + (cy + 2) + '" r="1.3" fill="#1B3A5B"/>';
      g += '<circle cx="' + (cx + 7) + '" cy="' + (cy + 6) + '" r="1.3" fill="#1B3A5B"/>';
    } else if (kind === '지우개') {
      g += '<polygon points="' + (cx - 28) + ',' + (cy + 2) + ' ' + (cx + 12) + ',' + (cy - 12) + ' ' + (cx + 26) + ',' + (cy - 4) + ' ' + (cx - 14) + ',' + (cy + 10) + '" fill="#F7A8B8" stroke="#C95B72" stroke-width="1.2"/>';
      g += '<polygon points="' + (cx - 28) + ',' + (cy + 2) + ' ' + (cx - 14) + ',' + (cy + 10) + ' ' + (cx - 14) + ',' + (cy + 18) + ' ' + (cx - 28) + ',' + (cy + 10) + '" fill="#E87A90" stroke="#C95B72" stroke-width="1.2"/>';
      g += '<polygon points="' + (cx - 14) + ',' + (cy + 10) + ' ' + (cx + 26) + ',' + (cy - 4) + ' ' + (cx + 26) + ',' + (cy + 4) + ' ' + (cx - 14) + ',' + (cy + 18) + '" fill="#D96B82" stroke="#C95B72" stroke-width="1.2"/>';
    } else if (kind === '큐브') {
      g += '<polygon points="' + (cx - 22) + ',' + (cy - 10) + ' ' + cx + ',' + (cy - 22) + ' ' + (cx + 22) + ',' + (cy - 10) + ' ' + cx + ',' + (cy + 2) + '" fill="#F6C85F" stroke="#1B3A5B" stroke-width="1.3"/>';
      g += '<polygon points="' + (cx - 22) + ',' + (cy - 10) + ' ' + cx + ',' + (cy + 2) + ' ' + cx + ',' + (cy + 26) + ' ' + (cx - 22) + ',' + (cy + 14) + '" fill="#4DA8DA" stroke="#1B3A5B" stroke-width="1.3"/>';
      g += '<polygon points="' + cx + ',' + (cy + 2) + ' ' + (cx + 22) + ',' + (cy - 10) + ' ' + (cx + 22) + ',' + (cy + 14) + ' ' + cx + ',' + (cy + 26) + '" fill="#E2553A" stroke="#1B3A5B" stroke-width="1.3"/>';
      g += '<line x1="' + (cx - 22) + '" y1="' + (cy - 2) + '" x2="' + cx + '" y2="' + (cy + 10) + '" stroke="#1B3A5B" stroke-width="1"/>';
      g += '<line x1="' + (cx - 22) + '" y1="' + (cy + 6) + '" x2="' + cx + '" y2="' + (cy + 18) + '" stroke="#1B3A5B" stroke-width="1"/>';
      g += '<line x1="' + cx + '" y1="' + (cy + 10) + '" x2="' + (cx + 22) + '" y2="' + (cy - 2) + '" stroke="#1B3A5B" stroke-width="1"/>';
      g += '<line x1="' + cx + '" y1="' + (cy + 18) + '" x2="' + (cx + 22) + '" y2="' + (cy + 6) + '" stroke="#1B3A5B" stroke-width="1"/>';
    } else if (kind === '냉장고') {
      g += '<rect x="' + (cx - 18) + '" y="' + (cy - 32) + '" width="36" height="64" rx="2" fill="#D9E2EC" stroke="#486581" stroke-width="1.4"/>';
      g += '<line x1="' + (cx - 18) + '" y1="' + (cy - 6) + '" x2="' + (cx + 18) + '" y2="' + (cy - 6) + '" stroke="#486581" stroke-width="1.3"/>';
      g += '<line x1="' + cx + '" y1="' + (cy - 32) + '" x2="' + cx + '" y2="' + (cy + 32) + '" stroke="#486581" stroke-width="1.1"/>';
      g += '<line x1="' + (cx - 3) + '" y1="' + (cy - 22) + '" x2="' + (cx - 3) + '" y2="' + (cy - 12) + '" stroke="#1B3A5B" stroke-width="1.5"/>';
      g += '<line x1="' + (cx + 3) + '" y1="' + (cy - 22) + '" x2="' + (cx + 3) + '" y2="' + (cy - 12) + '" stroke="#1B3A5B" stroke-width="1.5"/>';
    } else if (kind === '옷장') {
      g += '<rect x="' + (cx - 20) + '" y="' + (cy - 32) + '" width="40" height="64" rx="1" fill="#C49A6C" stroke="#754C24" stroke-width="1.4"/>';
      g += '<line x1="' + cx + '" y1="' + (cy - 32) + '" x2="' + cx + '" y2="' + (cy + 18) + '" stroke="#754C24" stroke-width="1.2"/>';
      g += '<line x1="' + (cx - 20) + '" y1="' + (cy + 18) + '" x2="' + (cx + 20) + '" y2="' + (cy + 18) + '" stroke="#754C24" stroke-width="1.2"/>';
      g += '<circle cx="' + (cx - 4) + '" cy="' + (cy - 6) + '" r="1.6" fill="#754C24"/>';
      g += '<circle cx="' + (cx + 4) + '" cy="' + (cy - 6) + '" r="1.6" fill="#754C24"/>';
    } else if (kind === '필통') {
      g += '<rect x="' + (cx - 28) + '" y="' + (cy - 10) + '" width="56" height="22" rx="4" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.4"/>';
      g += '<line x1="' + (cx - 20) + '" y1="' + (cy - 2) + '" x2="' + (cx + 20) + '" y2="' + (cy - 2) + '" stroke="#176E5C" stroke-width="1"/>';
    } else {
      g += '<polygon points="' + (cx - 22) + ',' + (cy - 18) + ' ' + (cx + 14) + ',' + (cy - 24) + ' ' + (cx + 22) + ',' + (cy + 14) + ' ' + (cx - 14) + ',' + (cy + 20) + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
      g += '<rect x="' + (cx - 18) + '" y="' + (cy - 12) + '" width="26" height="10" fill="#fff" stroke="#176E5C" stroke-width="1"/>';
    }
    return g;
  };

  for (let i = 0; i < items.length; i++) {
    const cx = 60 + i * 105;
    const cy = 72;
    svg += '<text x="' + (cx - 32) + '" y="32" font-size="16" font-weight="bold" font-family="sans-serif" fill="#1B3A5B">' + escW614(items[i].label) + '</text>';
    svg += drawKind(items[i].kind, cx + 4, cy);
    svg += '<text x="' + (cx + 4) + '" y="128" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + escW614(items[i].kind) + '</text>';
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + svg + '</svg>';
}

const NEW_TOOLS = {
  drawCuboidFacesW614: function (input) { return drawCuboidFacesW614(input); },
  drawGridNetW614: function (input) { return drawGridNetW614(input); },
  drawCubeNetW614: function (input) { return drawCubeNetW614(input); },
  drawUnitObjectsW614: function (input) { return drawUnitObjectsW614(input); }
};

REGISTER((function (H) {
  const T = [];
  const COLORS = ['초록', '노랑', '파랑', '분홍', '보라'];

  // 묶음 1 (번호 1, 3단계) & 묶음 2, 3 (번호 2, 3, 4, 4단계)
  // 묶음 1: 3단계 - 과자 상자의 세 면의 넓이와 겉넓이
  T.push({
    id: 'w61401',
    name: '직육면체의 세 면의 넓이와 겉넓이 구하기 (1)',
    pages: [1],
    level: 3,
    gen(R) {
      const w = R.int(4, 11);
      let d = R.int(3, 9);
      if (d === w) d = d < 9 ? d + 1 : d - 1;
      let h = R.int(3, 10);
      if (h === w || h === d) h = ((h + 2) % 8) + 3;
      const item = R.pick(['과자 상자', '선물 상자', '장난감 상자', '초콜릿 상자', '티슈 상자']);
      const person = R.pick(['민준', '서연', '지호', '하은', '도윤', '수아']);
      const a1 = w * d, a2 = w * h, a3 = d * h;
      const total = (a1 + a2 + a3) * 2;

      const correct = '㉠ $' + a1 + '$, ㉡ $' + a2 + '$, ㉢ $' + a3 + '$, ㉣ $' + total + '$';
      const wrongs = [
        '㉠ $' + a1 + '$, ㉡ $' + a2 + '$, ㉢ $' + a3 + '$, ㉣ $' + (a1 + a2 + a3) + '$',
        '㉠ $' + a2 + '$, ㉡ $' + a1 + '$, ㉢ $' + a3 + '$, ㉣ $' + total + '$',
        '㉠ $' + a1 + '$, ㉡ $' + a3 + '$, ㉢ $' + a2 + '$, ㉣ $' + total + '$',
        '㉠ $' + a1 + '$, ㉡ $' + a2 + '$, ㉢ $' + a3 + '$, ㉣ $' + (total + 20) + '$',
        '㉠ $' + (w + d) + '$, ㉡ $' + (w + h) + '$, ㉢ $' + (d + h) + '$, ㉣ $' + ((w + d + h) * 4) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: person + '이는 직육면체 모양의 ' + item + '의 겉넓이를 구하려고 합니다. 표의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCuboidFacesW614',
          input: {
            w, d, h, unit: 'cm',
            faceLabels: ['ㄱ', 'ㄴ', 'ㄷ'],
            tableRows: [
              ['면 ㄱ의 넓이(cm²)', '㉠'],
              ['면 ㄴ의 넓이(cm²)', '㉡'],
              ['면 ㄷ의 넓이(cm²)', '㉢'],
              ['겉넓이(cm²)', '㉣']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '면 ㄱ의 넓이는 $' + w + '\\times' + d + '=' + a1 + '(\\text{cm}^2)$, 면 ㄴ의 넓이는 $' + w + '\\times' + h + '=' + a2 + '(\\text{cm}^2)$, 면 ㄷ의 넓이는 $' + d + '\\times' + h + '=' + a3 + '(\\text{cm}^2)$이다. 따라서 겉넓이는 $(' + a1 + '+' + a2 + '+' + a3 + ')\\times 2=' + total + '(\\text{cm}^2)$이다.'
      };
    }
  });

  // 묶음 2, 3 (번호 2, 3, 4, 4단계)
  T.push({
    id: 'w61402',
    name: '직육면체의 세 면의 넓이와 겉넓이 구하기 (2)',
    pages: [2, 3, 4],
    level: 4,
    gen(R) {
      const w = R.int(5, 12);
      let d = R.int(3, 10);
      if (d === w) d = d < 10 ? d + 1 : d - 1;
      let h = R.int(4, 11);
      if (h === w || h === d) h = ((h + 3) % 8) + 4;
      const fl = R.pick([['ㄱ', 'ㄴ', 'ㄷ'], ['가', '나', '다']]);
      const a1 = w * d, a2 = w * h, a3 = d * h;
      const total = (a1 + a2 + a3) * 2;

      const correct = '㉠ $' + a1 + '$, ㉡ $' + a2 + '$, ㉢ $' + a3 + '$, ㉣ $' + total + '$';
      const wrongs = [
        '㉠ $' + a1 + '$, ㉡ $' + a2 + '$, ㉢ $' + a3 + '$, ㉣ $' + (a1 + a2 + a3) + '$',
        '㉠ $' + a2 + '$, ㉡ $' + a1 + '$, ㉢ $' + a3 + '$, ㉣ $' + total + '$',
        '㉠ $' + a1 + '$, ㉡ $' + a3 + '$, ㉢ $' + a2 + '$, ㉣ $' + total + '$',
        '㉠ $' + a1 + '$, ㉡ $' + a2 + '$, ㉢ $' + a3 + '$, ㉣ $' + (total - 20) + '$',
        '㉠ $' + a3 + '$, ㉡ $' + a2 + '$, ㉢ $' + a1 + '$, ㉣ $' + (a1 + a2 + a3) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '직육면체의 겉넓이를 구하려고 합니다. 표의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCuboidFacesW614',
          input: {
            w, d, h, unit: 'cm',
            faceLabels: fl,
            tableRows: [
              ['면 ' + fl[0] + '의 넓이(cm²)', '㉠'],
              ['면 ' + fl[1] + '의 넓이(cm²)', '㉡'],
              ['면 ' + fl[2] + '의 넓이(cm²)', '㉢'],
              ['직육면체의 겉넓이(cm²)', '㉣']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '면 ' + fl[0] + '은 $' + w + '\\times' + d + '=' + a1 + '(\\text{cm}^2)$, 면 ' + fl[1] + '은 $' + w + '\\times' + h + '=' + a2 + '(\\text{cm}^2)$, 면 ' + fl[2] + '은 $' + d + '\\times' + h + '=' + a3 + '(\\text{cm}^2)$이므로 직육면체의 겉넓이는 $(' + a1 + '+' + a2 + '+' + a3 + ')\\times 2=' + total + '(\\text{cm}^2)$이다.'
      };
    }
  });

  // 묶음 4 (번호 5, 6, 7, 3단계)
  T.push({
    id: 'w61403',
    name: '직육면체의 겉넓이 구하기 (1)',
    pages: [5, 6, 7],
    level: 3,
    gen(R) {
      const w = R.int(3, 12);
      const d = R.int(2, 10);
      const h = R.int(3, 12);
      const color = R.pick(COLORS);
      const ans = (w * d + w * h + d * h) * 2;
      const leftH = R.int(0, 1) === 0;
      const dims = leftH
        ? { front: w + ' cm', right: d + ' cm', leftHeight: h + ' cm' }
        : { front: w + ' cm', right: d + ' cm', height: h + ' cm' };

      return {
        question: '직육면체의 겉넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{ w, d, h, color, dims }]
          }
        },
        answer: ans,
        solution: '(직육면체의 겉넓이) $=(' + w + '\\times' + d + '+' + w + '\\times' + h + '+' + d + '\\times' + h + ')\\times 2=(' + (w * d) + '+' + (w * h) + '+' + (d * h) + ')\\times 2=' + ans + '(\\text{cm}^2)$이다.'
      };
    }
  });

  // 묶음 5 (번호 8, 4단계)
  T.push({
    id: 'w61404',
    name: '직육면체의 겉넓이 구하기 (2)',
    pages: [8],
    level: 4,
    gen(R) {
      const w = R.int(3, 11);
      const d = R.int(6, 13);
      const h = R.int(2, 9);
      const color = R.pick(COLORS);
      const ans = (w * d + w * h + d * h) * 2;

      return {
        question: '직육면체의 겉넓이는 몇 $\\text{cm}^2$인지 쓰세요.',
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{
              w, d, h, color,
              dims: { front: w + ' cm', right: d + ' cm', height: h + ' cm' }
            }]
          }
        },
        answer: ans,
        solution: '한 꼭짓점에서 만나는 세 면의 넓이의 합은 $' + w + '\\times' + d + '+' + w + '\\times' + h + '+' + d + '\\times' + h + '=' + (w * d + w * h + d * h) + '(\\text{cm}^2)$이므로 직육면체의 겉넓이는 $' + (w * d + w * h + d * h) + '\\times 2=' + ans + '(\\text{cm}^2)$이다.'
      };
    }
  });

  // 묶음 6, 7, 14 (번호 9, 10, 11, 20, 2단계)
  T.push({
    id: 'w61405',
    name: '정육면체의 겉넓이 구하기',
    pages: [9, 10, 11, 20],
    level: 2,
    gen(R) {
      const a = R.int(3, 18);
      const color = R.pick(COLORS);
      const ans = a * a * 6;
      const leftH = R.int(0, 1) === 0;
      const dims = leftH
        ? { front: a + ' cm', right: a + ' cm', leftHeight: a + ' cm' }
        : { front: a + ' cm', right: a + ' cm', height: a + ' cm' };

      return {
        question: '정육면체의 겉넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{ w: a, d: a, h: a, color, dims }]
          }
        },
        answer: ans,
        solution: '(정육면체의 겉넓이) $=$ (한 면의 넓이) $\\times 6=' + a + '\\times' + a + '\\times 6=' + ans + '(\\text{cm}^2)$이다.'
      };
    }
  });

  // 묶음 8 (번호 12, 13, 4단계)
  T.push({
    id: 'w61406',
    name: '정육면체의 겉넓이를 알 때 한 모서리의 길이 구하기',
    pages: [12, 13],
    level: 4,
    gen(R) {
      const a = R.int(3, 16);
      const area = a * a * 6;
      const color = R.pick(COLORS);
      const withFig = R.int(0, 1) === 0;

      if (withFig) {
        return {
          question: '다음 정육면체의 겉넓이가 $' + area + '\\text{ cm}^2$일 때, □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawCuboidE208H',
            input: {
              items: [{
                w: a, d: a, h: a, color,
                dims: { height: '□ cm' }
              }]
            }
          },
          answer: a,
          solution: '정육면체의 한 면의 넓이는 $' + area + '\\div 6=' + (a * a) + '(\\text{cm}^2)$이다. $' + a + '\\times' + a + '=' + (a * a) + '$이므로 한 모서리의 길이는 $' + a + '\\text{ cm}$이다.'
        };
      } else {
        return {
          question: '겉넓이가 $' + area + '\\text{ cm}^2$인 정육면체가 있습니다. 이 정육면체의 한 모서리는 몇 $\\text{cm}$인지 구하세요.',
          answer: a,
          solution: '정육면체의 한 면의 넓이는 $' + area + '\\div 6=' + (a * a) + '(\\text{cm}^2)$이다. $' + a + '\\times' + a + '=' + (a * a) + '$이므로 정육면체의 한 모서리는 $' + a + '\\text{ cm}$이다.'
        };
      }
    }
  });

  // 묶음 9 (번호 14, 15, 4단계)
  T.push({
    id: 'w61407',
    name: '두 상자 중 포장지가 더 많이 필요한 것 찾기',
    pages: [14, 15],
    level: 4,
    gen(R) {
      const w1 = R.int(6, 12), d1 = R.int(5, 10), h1 = R.int(6, 12);
      let a = R.int(6, 11);
      let s1 = (w1 * d1 + w1 * h1 + d1 * h1) * 2;
      let s2 = a * a * 6;
      if (s1 === s2) {
        a = a < 11 ? a + 1 : a - 1;
        s2 = a * a * 6;
      }
      const diff = Math.abs(s1 - s2);
      const win = s1 > s2 ? '가' : '나';
      const lose = s1 > s2 ? '나' : '가';
      const color = R.pick(COLORS);

      const correct = win + ', $' + diff + '\\text{ cm}^2$';
      const wrongs = [
        lose + ', $' + diff + '\\text{ cm}^2$',
        win + ', $' + Math.abs(s1 / 2 - s2 / 2) + '\\text{ cm}^2$',
        lose + ', $' + Math.abs(s1 / 2 - s2 / 2) + '\\text{ cm}^2$',
        win + ', $' + (diff + 12) + '\\text{ cm}^2$',
        lose + ', $' + (diff + 12) + '\\text{ cm}^2$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '가와 나 상자의 겉면에 포장지를 각각 겹치지 않게 빈틈없이 붙이려고 합니다. 포장지가 더 많이 필요한 상자의 기호와 두 상자의 겉넓이의 차를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMultiCuboidE211H',
          input: {
            items: [
              { label: '가', w: w1, d: d1, h: h1, color, dims: { front: w1 + ' cm', right: d1 + ' cm', height: h1 + ' cm' } },
              { label: '나', w: a, d: a, h: a, color, dims: { front: a + ' cm', right: a + ' cm', height: a + ' cm' } }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가의 겉넓이는 $(' + w1 + '\\times' + d1 + '+' + w1 + '\\times' + h1 + '+' + d1 + '\\times' + h1 + ')\\times 2=' + s1 + '(\\text{cm}^2)$이고, 나의 겉넓이는 $' + a + '\\times' + a + '\\times 6=' + s2 + '(\\text{cm}^2)$이다. 따라서 포장지가 더 많이 필요한 것은 ' + win + '이고, 차는 $' + diff + '\\text{ cm}^2$이다.'
      };
    }
  });

  // 묶음 10 (번호 16, 4단계)
  T.push({
    id: 'w61408',
    name: '전개도를 이용하여 직육면체의 겉넓이 구하기',
    pages: [16],
    level: 4,
    gen(R) {
      const w = R.int(4, 9);
      let d = R.int(2, 6);
      if (d === w) d++;
      let h = R.int(3, 8);
      if (h === w || h === d) h = ((h + 2) % 6) + 3;
      const color = R.pick(COLORS);
      const total = (w * d + d * h + w * h) * 2;

      const correct = '㉠ $' + h + '$, ㉡ $' + h + '$, ㉢ $' + total + '$';
      const wrongs = [
        '㉠ $' + d + '$, ㉡ $' + w + '$, ㉢ $' + total + '$',
        '㉠ $' + h + '$, ㉡ $' + h + '$, ㉢ $' + (total / 2) + '$',
        '㉠ $' + w + '$, ㉡ $' + d + '$, ㉢ $' + total + '$',
        '㉠ $' + h + '$, ㉡ $' + d + '$, ㉢ $' + ((w * d + d * h + w * d) * 2) + '$',
        '㉠ $' + h + '$, ㉡ $' + h + '$, ㉢ $' + (total + 10) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '전개도를 이용하여 직육면체의 겉넓이를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNetE208H',
          input: {
            rects: [
              { x: 0, y: 0, w: w, h: d },
              { x: 0, y: d, w: w, h: h },
              { x: 0, y: d + h, w: w, h: d },
              { x: w, y: d, w: d, h: h },
              { x: w + d, y: d, w: w, h: h },
              { x: 2 * w + d, y: d, w: d, h: h }
            ],
            color,
            dims: [
              { x1: 0, y1: 2 * d + h, x2: w, y2: 2 * d + h, label: w + ' cm', side: 'bot' },
              { x1: w, y1: d + h, x2: w, y2: 2 * d + h, label: d + ' cm', side: 'right' },
              { x1: 2 * (w + d), y1: d, x2: 2 * (w + d), y2: d + h, label: h + ' cm', side: 'right' }
            ],
            formula: {
              lines: [
                '(한 꼭짓점에서 만나는 세 면의 넓이의 합) × 2',
                '= (' + w + ' × ' + d + ' + ' + d + ' × [㉠] + ' + w + ' × [㉡]) × 2',
                '= [㉢] (cm²)'
              ]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '(직육면체의 겉넓이) $=(' + w + '\\times' + d + '+' + d + '\\times' + h + '+' + w + '\\times' + h + ')\\times 2=' + total + '(\\text{cm}^2)$이므로 ㉠ $=' + h + '$, ㉡ $=' + h + '$, ㉢ $=' + total + '$이다.'
      };
    }
  });

  // 묶음 11 (번호 17, 3단계)
  T.push({
    id: 'w61409',
    name: '모눈종이 전개도를 이용하여 직육면체의 겉넓이 구하기',
    pages: [17],
    level: 3,
    gen(R) {
      const w = R.int(2, 5);
      const d = R.int(1, 3);
      const h = R.int(2, 4);
      const total = (w * d + d * h + w * h) * 2;

      const correct = '㉠ $' + d + '$, ㉡ $' + h + '$, ㉢ $' + total + '$';
      const wrongs = [
        '㉠ $' + d + '$, ㉡ $' + h + '$, ㉢ $' + (total / 2) + '$',
        '㉠ $' + h + '$, ㉡ $' + d + '$, ㉢ $' + (total / 2) + '$',
        '㉠ $' + w + '$, ㉡ $' + h + '$, ㉢ $' + ((w * w + d * h + w * h) * 2) + '$',
        '㉠ $' + d + '$, ㉡ $' + w + '$, ㉢ $' + ((w * d + d * h + w * w) * 2) + '$',
        '㉠ $' + d + '$, ㉡ $' + h + '$, ㉢ $' + (total + 6) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '모눈종이 위의 전개도를 이용하여 직육면체의 겉넓이를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawGridNetW614',
          input: {
            w, d, h, unit: 'cm',
            formulaLines: [
              '(한 꼭짓점에서 만나는 세 면의 넓이의 합) × 2',
              '= (' + w + ' × ㉠ + ' + d + ' × ' + h + ' + ' + w + ' × ㉡) × 2',
              '= ㉢ (cm²)'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '직육면체의 가로는 $' + w + '\\text{ cm}$, 세로는 $' + d + '\\text{ cm}$, 높이는 $' + h + '\\text{ cm}$이다. 따라서 겉넓이는 $(' + w + '\\times' + d + '+' + d + '\\times' + h + '+' + w + '\\times' + h + ')\\times 2=' + total + '(\\text{cm}^2)$이므로 ㉠ $=' + d + '$, ㉡ $=' + h + '$, ㉢ $=' + total + '$이다.'
      };
    }
  });

  // 묶음 12, 13 (번호 18, 19, 3단계)
  T.push({
    id: 'w61410',
    name: '전개도를 접어서 만든 정육면체의 겉넓이 구하기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      const a = R.int(3, 16);
      const netShapes = [
        [[0, 1], [0, 2], [1, 1], [2, 0], [2, 1], [3, 1]],
        [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]],
        [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1]],
        [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]],
        [[0, 2], [1, 1], [1, 2], [2, 0], [2, 1], [3, 0]],
        [[0, 1], [1, 1], [2, 0], [2, 1], [2, 2], [3, 1]]
      ];
      const cells = R.pick(netShapes);
      const ans = a * a * 6;

      return {
        question: '전개도를 접어서 만든 정육면체의 겉넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: {
          tool: 'drawCubeNetW614',
          input: {
            cells,
            sideLabel: a + ' cm'
          }
        },
        answer: ans,
        solution: '정육면체의 한 면의 넓이는 $' + a + '\\times' + a + '=' + (a * a) + '(\\text{cm}^2)$이고 면이 $6$개이므로 겉넓이는 $' + (a * a) + '\\times 6=' + ans + '(\\text{cm}^2)$이다.'
      };
    }
  });

  // 묶음 15 (번호 21, 22, 4단계)
  T.push({
    id: 'w61411',
    name: '두 사람이 만든 직육면체 상자의 겉넓이 비교하기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const names = R.sample(['보미', '혜진', '현아', '경주', '민준', '서연', '지훈', '수빈'], 2);
      const n1 = names[0], n2 = names[1];
      const w1 = R.int(7, 17), d1 = R.int(5, 11), h1 = R.int(7, 15);
      let w2 = R.int(8, 18), d2 = R.int(5, 11), h2 = R.int(7, 15);
      let s1 = (w1 * d1 + w1 * h1 + d1 * h1) * 2;
      let s2 = (w2 * d2 + w2 * h2 + d2 * h2) * 2;
      if (s1 === s2) {
        h2 += 1;
        s2 = (w2 * d2 + w2 * h2 + d2 * h2) * 2;
      }
      const win = s1 > s2 ? n1 : n2;
      const lose = s1 > s2 ? n2 : n1;
      const diff = Math.abs(s1 - s2);
      const c1 = R.pick(['분홍', '초록', '파랑']);
      const c2 = R.pick(['노랑', '보라']);

      const correct = win + ', $' + diff + '\\text{ cm}^2$';
      const wrongs = [
        lose + ', $' + diff + '\\text{ cm}^2$',
        win + ', $' + (diff / 2) + '\\text{ cm}^2$',
        lose + ', $' + (diff / 2) + '\\text{ cm}^2$',
        win + ', $' + (diff + 14) + '\\text{ cm}^2$',
        lose + ', $' + (diff + 14) + '\\text{ cm}^2$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: n1 + H.josa(n1, '과와') + ' ' + n2 + H.josa(n2, '이가') + ' 각각 직육면체 모양의 상자를 만들었습니다. 누가 만든 상자의 겉넓이가 몇 $\\text{cm}^2$ 더 넓은지 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMultiCuboidE211H',
          input: {
            items: [
              { label: n1, w: w1, d: d1, h: h1, color: c1, dims: { front: w1 + ' cm', right: d1 + ' cm', height: h1 + ' cm' } },
              { label: n2, w: w2, d: d2, h: h2, color: c2, dims: { front: w2 + ' cm', right: d2 + ' cm', height: h2 + ' cm' } }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: n1 + H.josa(n1, '이가') + ' 만든 상자의 겉넓이는 $(' + w1 + '\\times' + d1 + '+' + w1 + '\\times' + h1 + '+' + d1 + '\\times' + h1 + ')\\times 2=' + s1 + '(\\text{cm}^2)$이고, ' + n2 + H.josa(n2, '이가') + ' 만든 상자의 겉넓이는 $(' + w2 + '\\times' + d2 + '+' + w2 + '\\times' + h2 + '+' + d2 + '\\times' + h2 + ')\\times 2=' + s2 + '(\\text{cm}^2)$이다. 따라서 ' + win + H.josa(win, '이가') + ' 만든 상자의 겉넓이가 $' + diff + '\\text{ cm}^2$ 더 넓다.'
      };
    }
  });

  // 묶음 16 (번호 23, 24, 3단계)
  T.push({
    id: 'w61412',
    name: '두 길이의 조건이 같을 때 직육면체의 부피 비교하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const diffIdx = R.int(0, 2); // 0: 가로 다름, 1: 세로 다름, 2: 높이 다름
      const dimNames = ['가로', '세로', '높이'];
      const sameNames = dimNames.filter((_, i) => i !== diffIdx).join('와 ');
      const diffName = dimNames[diffIdx];

      const base = [R.int(4, 10), R.int(3, 8), R.int(3, 9)];
      const aDims = base.slice();
      const bDims = base.slice();
      let otherVal = R.int(3, 11);
      if (otherVal === aDims[diffIdx]) otherVal = otherVal < 11 ? otherVal + 1 : otherVal - 1;
      bDims[diffIdx] = otherVal;

      const win = aDims[diffIdx] > bDims[diffIdx] ? '가' : '나';
      const lose = win === '가' ? '나' : '가';
      const wrongSame = R.pick(['가로와 세로', '가로와 높이', '세로와 높이'].filter(s => s !== sameNames));
      const color = R.pick(COLORS);

      const correct = '㉠ ' + sameNames + ', ㉡ ' + diffName + ', ㉢ ' + win;
      const wrongs = [
        '㉠ ' + sameNames + ', ㉡ ' + diffName + ', ㉢ ' + lose,
        '㉠ ' + wrongSame + ', ㉡ ' + diffName + ', ㉢ ' + win,
        '㉠ ' + wrongSame + ', ㉡ ' + diffName + ', ㉢ ' + lose,
        '㉠ ' + sameNames + ', ㉡ ' + dimNames[(diffIdx + 1) % 3] + ', ㉢ ' + win,
        '㉠ ' + sameNames + ', ㉡ ' + dimNames[(diffIdx + 1) % 3] + ', ㉢ ' + lose
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '두 직육면체의 부피를 비교하려고 합니다. ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n[가와 나는 ( ㉠ )가 같고 ( ㉡ )가 다릅니다. 따라서 부피가 더 큰 것은 ( ㉢ )입니다.]',
        figure: {
          tool: 'drawMultiCuboidE211H',
          input: {
            items: [
              { label: '가', w: aDims[0], d: aDims[1], h: aDims[2], color, dims: { front: aDims[0] + ' cm', right: aDims[1] + ' cm', height: aDims[2] + ' cm' } },
              { label: '나', w: bDims[0], d: bDims[1], h: bDims[2], color, dims: { front: bDims[0] + ' cm', right: bDims[1] + ' cm', height: bDims[2] + ' cm' } }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가와 나는 ' + sameNames + '가 같고 ' + diffName + '가 다르다. 따라서 ' + diffName + '가 더 긴 ' + win + '의 부피가 더 크다.'
      };
    }
  });

  // 묶음 17 (번호 25, 26, 2단계)
  T.push({
    id: 'w61413',
    name: '부피가 약 1 cm³인 물건 찾기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const unitObj = R.pick(['각설탕', '주사위']);
      const others = R.sample(['지우개', '큐브', '냉장고', '옷장', '필통', '사전'], 2);
      const pos = R.int(0, 2);
      const labels = ['가', '나', '다'];
      const list = [];
      let oi = 0;
      for (let i = 0; i < 3; i++) {
        if (i === pos) list.push({ label: labels[i], kind: unitObj });
        else list.push({ label: labels[i], kind: others[oi++] });
      }
      const winLabel = labels[pos];
      const correct = winLabel + ' (' + unitObj + ')';
      const wrongs = [
        list[(pos + 1) % 3].label + ' (' + list[(pos + 1) % 3].kind + ')',
        list[(pos + 2) % 3].label + ' (' + list[(pos + 2) % 3].kind + ')',
        '가, 나',
        '나, 다',
        '가, 다'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 중 부피가 약 $1\\text{ cm}^3$인 물건을 찾아 고르세요.',
        figure: {
          tool: 'drawUnitObjectsW614',
          input: { items: list }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '한 모서리의 길이가 $1\\text{ cm}$인 정육면체의 부피가 $1\\text{ cm}^3$이므로 부피가 약 $1\\text{ cm}^3$인 물건은 ' + winLabel + '(' + unitObj + ')이다.'
      };
    }
  });

  // 묶음 18 (번호 27, 2단계)
  T.push({
    id: 'w61414',
    name: '쌓기나무로 쌓은 직육면체의 부피 구하기 (1)',
    pages: [27],
    level: 2,
    gen(R) {
      const nx = R.int(2, 5);
      const ny = R.int(2, 4);
      const nz = R.int(2, 5);
      const ans = nx * ny * nz;

      return {
        question: '쌓기나무 한 개의 부피가 $1\\text{ cm}^3$일 때, 직육면체의 부피는 몇 $\\text{cm}^3$인지 구하세요.',
        figure: {
          tool: 'drawCubePrismE211H',
          input: {
            items: [{ nx, ny, nz, color: '나무' }]
          }
        },
        answer: ans,
        solution: '쌓기나무가 한 층에 $' + nx + '\\times' + ny + '=' + (nx * ny) + '$(개)씩 $' + nz + '$층이므로 모두 $' + (nx * ny) + '\\times' + nz + '=' + ans + '$(개)이다. 따라서 부피는 $' + ans + '\\text{ cm}^3$이다.'
      };
    }
  });

  // 묶음 19 (번호 28, 3단계)
  T.push({
    id: 'w61415',
    name: '쌓기나무로 쌓은 입체도형의 개수와 부피 구하기',
    pages: [28],
    level: 3,
    gen(R) {
      const nx = R.int(2, 5);
      const ny = R.int(2, 5);
      const nz = R.int(2, 5);
      const ans = nx * ny * nz;
      const shapeName = (nx === ny && ny === nz) ? '정육면체' : '직육면체';
      const askVol = R.int(0, 1) === 0;

      if (askVol) {
        return {
          question: '부피가 $1\\text{ cm}^3$인 쌓기나무로 쌓은 ' + shapeName + '입니다. 이 ' + shapeName + '의 부피는 몇 $\\text{cm}^3$인지 구하세요.',
          figure: {
            tool: 'drawCubePrismE211H',
            input: {
              items: [{ nx, ny, nz, color: '나무' }]
            }
          },
          answer: ans,
          solution: '사용된 쌓기나무의 개수는 $' + nx + '\\times' + ny + '\\times' + nz + '=' + ans + '$(개)이므로 부피는 $' + ans + '\\text{ cm}^3$이다.'
        };
      } else {
        return {
          question: '크기가 같은 쌓기나무로 쌓은 ' + shapeName + '입니다. 사용된 쌓기나무는 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawCubePrismE211H',
            input: {
              items: [{ nx, ny, nz, color: '나무' }]
            }
          },
          answer: ans,
          solution: '한 층에 $' + nx + '\\times' + ny + '=' + (nx * ny) + '$(개)씩 $' + nz + '$층으로 쌓았으므로 사용된 쌓기나무는 모두 $' + (nx * ny) + '\\times' + nz + '=' + ans + '$(개)이다.'
        };
      }
    }
  });

  // 묶음 20 (번호 29, 30, 3단계)
  T.push({
    id: 'w61416',
    name: '크기가 같은 정육면체 모양의 쌓기나무로 쌓은 세 직육면체의 부피 비교하기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const candidates = [
        [2, 2, 3], [2, 2, 4], [2, 3, 3], [4, 3, 2], [3, 3, 2],
        [4, 1, 3], [3, 2, 2], [3, 3, 3], [5, 2, 2], [2, 3, 4], [4, 2, 2]
      ];
      let picked = [];
      for (const c of R.shuffle(candidates)) {
        const v = c[0] * c[1] * c[2];
        if (!picked.some(p => p.v === v)) picked.push({ dims: c, v });
        if (picked.length === 3) break;
      }
      const labels = ['가', '나', '다'];
      const items = picked.map((p, i) => ({
        label: labels[i],
        nx: p.dims[0],
        ny: p.dims[1],
        nz: p.dims[2],
        v: p.v,
        color: R.pick(['초록', '나무'])
      }));
      const edgeLen = R.int(1, 3);
      const objName = R.pick(['상자', '쌓기나무']);

      const sorted = items.slice().sort((a, b) => b.v - a.v).map(x => x.label);
      const correct = sorted.join(' → ');
      const perms = [
        ['가', '나', '다'], ['가', '다', '나'], ['나', '가', '다'],
        ['나', '다', '가'], ['다', '가', '나'], ['다', '나', '가']
      ].map(p => p.join(' → ')).filter(s => s !== correct);
      const ch = H.choices(R, correct, perms);

      return {
        question: '한 모서리의 길이가 $' + edgeLen + '\\text{ cm}$인 정육면체 모양의 ' + objName + '를 그림과 같이 직육면체 모양으로 쌓았습니다. 부피가 큰 것부터 차례로 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawCubePrismE211H',
          input: {
            items: items.map(it => ({ label: it.label, nx: it.nx, ny: it.ny, nz: it.nz, color: it.color }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: objName + '의 개수는 가가 $' + items[0].nx + '\\times' + items[0].ny + '\\times' + items[0].nz + '=' + items[0].v + '$(개), 나가 $' + items[1].nx + '\\times' + items[1].ny + '\\times' + items[1].nz + '=' + items[1].v + '$(개), 다가 $' + items[2].nx + '\\times' + items[2].ny + '\\times' + items[2].nz + '=' + items[2].v + '$(개)이므로 부피가 큰 것부터 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 21 (번호 31, 2단계)
  T.push({
    id: 'w61417',
    name: '쌓기나무로 만든 두 직육면체의 부피 비교하기',
    pages: [31],
    level: 2,
    gen(R) {
      const a1 = R.int(2, 4), b1 = R.int(2, 3), c1 = R.int(3, 5);
      let a2 = R.int(2, 4), b2 = R.int(2, 4), c2 = R.int(2, 4);
      let v1 = a1 * b1 * c1, v2 = a2 * b2 * c2;
      if (v1 === v2) {
        c2 = c2 < 5 ? c2 + 1 : c2 - 1;
        v2 = a2 * b2 * c2;
      }
      const win = v1 > v2 ? '가' : '나';
      const lose = v1 > v2 ? '나' : '가';
      const diff = Math.abs(v1 - v2);

      const correct = win + ', $' + diff + '$개';
      const wrongs = [
        lose + ', $' + diff + '$개',
        win + ', $' + (diff + 2) + '$개',
        lose + ', $' + (diff + 2) + '$개',
        win + ', $' + (v1 + v2) + '$개',
        lose + ', $' + Math.max(1, diff - 1) + '$개'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '크기가 같은 정육면체 모양의 쌓기나무로 만든 두 직육면체 가와 나 중에서 부피가 더 큰 것의 기호와 쌓기나무 개수의 차를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCubePrismE211H',
          input: {
            items: [
              { label: '가', nx: a1, ny: b1, nz: c1, color: '나무' },
              { label: '나', nx: a2, ny: b2, nz: c2, color: '나무' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '쌓기나무의 개수는 가가 $' + a1 + '\\times' + b1 + '\\times' + c1 + '=' + v1 + '$(개), 나가 $' + a2 + '\\times' + b2 + '\\times' + c2 + '=' + v2 + '$(개)이므로 ' + win + '의 부피가 더 크고, 개수의 차는 $' + diff + '$개이다.'
      };
    }
  });

  // 묶음 22 (번호 32, 33, 34, 2단계)
  T.push({
    id: 'w61418',
    name: '직육면체와 정육면체의 부피 구하기 (m³)',
    pages: [32, 33, 34],
    level: 2,
    gen(R) {
      const isCube = R.int(0, 1) === 0;
      const w = R.int(2, 11);
      const d = isCube ? w : R.int(2, 10);
      const h = isCube ? w : R.int(2, 11);
      const color = R.pick(COLORS);
      const ans = w * d * h;

      return {
        question: '직육면체의 부피는 몇 $\\text{m}^3$인지 구하세요.',
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{
              w, d, h, color,
              dims: { front: w + ' m', right: d + ' m', height: h + ' m' }
            }]
          }
        },
        answer: ans,
        solution: '(직육면체의 부피) $=(' + w + '\\times' + d + '\\times' + h + ')=' + ans + '(\\text{m}^3)$이다.'
      };
    }
  });

  return {
    unit: 'w614',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w614',e)}}
