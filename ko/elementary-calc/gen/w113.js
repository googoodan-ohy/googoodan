// ---- w113
if(!CALLS['w113']){CALLS['w113']=1;try{
/**
 * drawNumChartw113(input) : 수 배열표(일반·찢어진 표·가로세로 점선·음영·규칙 상자) 및 좌우 이중 3x3 수 배열표를 그린다.
 * 필드:
 *  - dual?: [ (number|string)[][], (number|string)[][] ]  (3x3 표 2개 나란히)
 *  - rows?: (number|string|null)[][]  (단일 표, null은 찢어진 빈자리, ''는 빈 격자, '□'는 빈칸 상자)
 *  - shaded?: [number, number, number][]  ([r, c, tone], tone 1:#D9F0E9, 2:#AEDDCF, 3:#AEDDCF+강조점)
 *  - hLine?: { row: number, label?: string }
 *  - vLine?: { col: number, label?: string }
 *  - ruleLines?: string[]  (하단 규칙 상자 문장 배열, '□'는 빈 상자로 표시)
 * 예시: { rows:[[21,22,23],[31,32,33]], shaded:[[0,1,2]], ruleLines:["22부터 시작하여 □씩 커집니다."] }
 */
function drawNumChartw113(input) {
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function textWidth(s, fs) {
    let w = 0;
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i);
      if (s[i] === ' ') w += fs * 0.35;
      else if (code < 128) w += fs * 0.62;
      else w += fs * 0.96;
    }
    return w;
  }

  if (input.dual) {
    const W = 324, H = 136;
    const cw = 40, ch = 36;
    const xs = [20, 184], y0 = 14;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    for (let g = 0; g < 2; g++) {
      const grid = input.dual[g];
      const gx = xs[g];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const val = grid[r][c];
          const x = gx + c * cw, y = y0 + r * ch;
          const isSym = typeof val === 'string' && /[㉠㉡㉢㉣]/.test(val);
          const fill = isSym ? '#D9F0E9' : '#FFFFFF';
          out += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.5"/>';
          if (val === '□') {
            out += '<rect x="' + (x + 9) + '" y="' + (y + 7) + '" width="22" height="22" rx="3" fill="#FFFFFF" stroke="#E2553A" stroke-width="1.8"/>';
          } else if (val !== '' && val !== null && val !== undefined) {
            const col = isSym ? '#E2553A' : '#1B3A5B';
            const fw = isSym ? 'bold' : 'normal';
            out += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 5.5) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="' + fw + '" fill="' + col + '">' + esc(val) + '</text>';
          }
        }
      }
    }
    out += '</svg>';
    return out;
  }

  const rows = input.rows || [];
  const R_cnt = rows.length;
  const C_cnt = rows[0] ? rows[0].length : 10;
  const hasH = !!input.hLine;
  const hasV = !!input.vLine;
  const ruleLines = input.ruleLines || [];

  const W = 338;
  const padL = hasH ? 38 : Math.max(10, Math.floor((W - Math.min(316, C_cnt * 36)) / 2));
  const cw = hasH ? Math.floor((W - padL - 10) / C_cnt) : Math.min(36, Math.floor((W - 20) / C_cnt));
  const tableW = cw * C_cnt;
  const startX = hasH ? padL : Math.floor((W - tableW) / 2);
  const startY = hasV ? 38 : 12;
  const ch = 32;
  const tableH = R_cnt * ch;

  const ruleBoxH = ruleLines.length > 0 ? (ruleLines.length * 28 + 14) : 0;
  const H = startY + tableH + (ruleBoxH > 0 ? ruleBoxH + 18 : 12);

  const shadeMap = {};
  if (input.shaded) {
    for (let i = 0; i < input.shaded.length; i++) {
      const s = input.shaded[i];
      shadeMap[s[0] + ',' + s[1]] = s[2] || 1;
    }
  }

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  for (let r = 0; r < R_cnt; r++) {
    for (let c = 0; c < C_cnt; c++) {
      const val = rows[r][c];
      if (val === null || val === undefined) continue;
      const x = startX + c * cw, y = startY + r * ch;
      const tone = shadeMap[r + ',' + c] || 0;
      const isSym = typeof val === 'string' && /[㉠㉡㉢㉣]/.test(val);
      let fill = '#FFFFFF';
      if (tone === 1 || (isSym && tone === 0)) fill = '#D9F0E9';
      else if (tone === 2 || tone === 3 || val === '□') fill = '#AEDDCF';
      out += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.2"/>';
      if (tone === 3) {
        out += '<circle cx="' + (x + 5.5) + '" cy="' + (y + 5.5) + '" r="2.6" fill="#E2553A"/>';
      }
    }
  }

  if (hasH) {
    const hr = input.hLine.row;
    const hy = startY + hr * ch + ch / 2;
    const lbl = input.hLine.label || '가';
    out += '<rect x="8" y="' + (hy - 11) + '" width="24" height="22" rx="6" fill="#ED764B"/>';
    out += '<text x="20" y="' + (hy + 5.5) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#FFFFFF">' + esc(lbl) + '</text>';
    out += '<line x1="' + (startX - 4) + '" y1="' + hy + '" x2="' + (startX + tableW + 2) + '" y2="' + hy + '" stroke="#ED764B" stroke-width="2" stroke-dasharray="4,3"/>';
  }

  if (hasV) {
    const vc = input.vLine.col;
    const vx = startX + vc * cw + cw / 2;
    const lbl = input.vLine.label || '나';
    out += '<rect x="' + (vx - 12) + '" y="8" width="24" height="22" rx="6" fill="#E2553A"/>';
    out += '<text x="' + vx + '" y="24.5" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#FFFFFF">' + esc(lbl) + '</text>';
    let maxR = R_cnt - 1;
    while (maxR >= 0 && (rows[maxR][vc] === null || rows[maxR][vc] === undefined)) maxR--;
    const vy2 = startY + (maxR + 1) * ch + 2;
    out += '<line x1="' + vx + '" y1="' + (startY - 4) + '" x2="' + vx + '" y2="' + vy2 + '" stroke="#E2553A" stroke-width="2" stroke-dasharray="4,3"/>';
  }

  for (let r = 0; r < R_cnt; r++) {
    for (let c = 0; c < C_cnt; c++) {
      const val = rows[r][c];
      if (val === null || val === undefined || val === '') continue;
      const x = startX + c * cw, y = startY + r * ch;
      if (val === '□') {
        const bw = Math.min(20, cw - 8), bh = 20;
        out += '<rect x="' + (x + (cw - bw) / 2) + '" y="' + (y + (ch - bh) / 2) + '" width="' + bw + '" height="' + bh + '" rx="2.5" fill="#FFFFFF" stroke="#E2553A" stroke-width="1.8"/>';
      } else {
        const isSym = typeof val === 'string' && /[㉠㉡㉢㉣]/.test(val);
        const col = isSym ? '#E2553A' : '#1B3A5B';
        const fw = isSym ? 'bold' : 'normal';
        if ((hasH && input.hLine.row === r) || (hasV && input.vLine.col === c)) {
          out += '<rect x="' + (x + 4) + '" y="' + (y + 5) + '" width="' + (cw - 8) + '" height="' + (ch - 10) + '" rx="3" fill="#FFFFFF" fill-opacity="0.82"/>';
        }
        out += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 5.2) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="' + fw + '" fill="' + col + '">' + esc(val) + '</text>';
      }
    }
  }

  if (ruleLines.length > 0) {
    const ry = startY + tableH + 8;
    out += '<rect x="10" y="' + ry + '" width="' + (W - 20) + '" height="' + ruleBoxH + '" rx="7" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>';
    for (let i = 0; i < ruleLines.length; i++) {
      const line = ruleLines[i];
      const ly = ry + 12 + i * 28;
      let tx = 18;
      if (i === 0 && ruleLines.length === 1) {
        out += '<rect x="18" y="' + (ly - 3) + '" width="44" height="22" rx="5" fill="#176E5C"/>';
        out += '<text x="40" y="' + (ly + 13.5) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#FFFFFF">규칙</text>';
        tx = 70;
      }
      const idx = line.indexOf('□');
      if (idx >= 0) {
        const pre = line.slice(0, idx);
        const post = line.slice(idx + 1);
        if (pre) {
          out += '<text x="' + tx + '" y="' + (ly + 13.5) + '" font-family="sans-serif" font-size="15" fill="#1B3A5B">' + esc(pre) + '</text>';
          tx += textWidth(pre, 15) + 4;
        }
        out += '<rect x="' + tx + '" y="' + (ly - 3) + '" width="22" height="22" rx="3" fill="#FFFFFF" stroke="#E2553A" stroke-width="1.8"/>';
        tx += 26;
        if (post) {
          out += '<text x="' + tx + '" y="' + (ly + 13.5) + '" font-family="sans-serif" font-size="15" fill="#1B3A5B">' + esc(post) + '</text>';
        }
      } else {
        out += '<text x="' + tx + '" y="' + (ly + 13.5) + '" font-family="sans-serif" font-size="15" fill="#1B3A5B">' + esc(line) + '</text>';
      }
    }
  }

  out += '</svg>';
  return out;
}

/**
 * drawRuleMapTablew113(input) : 위쪽 줄(물건·주사위)과 아래쪽 줄(수·도형 기호)로 이루어진 2행 규칙 대응 표를 그린다.
 * 필드:
 *  - topRow: ({type:'obj', kind:string} | {type:'dice', val:number} | {type:'text', val:string})[]
 *  - botRow: ({type:'text', val:string|number} | {type:'shape', kind:'sq'|'cir'|'tri'})[]
 *  - diceChoices?: {label:string, val:number}[]  (하단 주사위 보기)
 * 예시: { topRow:[{type:'obj',kind:'농구공'},{type:'obj',kind:'축구공'}], botRow:[{type:'text',val:4},{type:'text',val:1}] }
 */
function drawRuleMapTablew113(input) {
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function drawDice(cx, cy, val) {
    const s = 26, x = cx - s / 2, y = cy - s / 2;
    let d = '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
    const pts = {
      1: [[0, 0]],
      2: [[-6, -6], [6, 6]],
      3: [[-6.5, -6.5], [0, 0], [6.5, 6.5]],
      4: [[-6, -6], [6, -6], [-6, 6], [6, 6]],
      5: [[-6, -6], [6, -6], [0, 0], [-6, 6], [6, 6]],
      6: [[-6, -6.5], [6, -6.5], [-6, 0], [6, 0], [-6, 6.5], [6, 6.5]]
    }[val] || [[0, 0]];
    for (let i = 0; i < pts.length; i++) {
      d += '<circle cx="' + (cx + pts[i][0]) + '" cy="' + (cy + pts[i][1]) + '" r="2.3" fill="#1B3A5B"/>';
    }
    return d;
  }
  function drawObj(cx, cy, kind) {
    if (kind === '농구공') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#E8833A" stroke="#1B3A5B" stroke-width="1.2"/>' +
        '<line x1="' + (cx - 11) + '" y1="' + cy + '" x2="' + (cx + 11) + '" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1"/>' +
        '<line x1="' + cx + '" y1="' + (cy - 11) + '" x2="' + cx + '" y2="' + (cy + 11) + '" stroke="#1B3A5B" stroke-width="1"/>';
    }
    if (kind === '축구공') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.3"/>' +
        '<polygon points="' + cx + ',' + (cy - 5) + ' ' + (cx + 4.8) + ',' + (cy - 1.5) + ' ' + (cx + 3) + ',' + (cy + 4.2) + ' ' + (cx - 3) + ',' + (cy + 4.2) + ' ' + (cx - 4.8) + ',' + (cy - 1.5) + '" fill="#1B3A5B"/>';
    }
    if (kind === '오이') {
      return '<g transform="rotate(-35 ' + cx + ' ' + cy + ')"><rect x="' + (cx - 4.5) + '" y="' + (cy - 12) + '" width="9" height="24" rx="4.5" fill="#4C9A4A" stroke="#1B3A5B" stroke-width="1.2"/></g>';
    }
    if (kind === '당근') {
      return '<g transform="rotate(-35 ' + cx + ' ' + cy + ')"><line x1="' + cx + '" y1="' + (cy - 13) + '" x2="' + (cx - 3) + '" y2="' + (cy - 8) + '" stroke="#4C9A4A" stroke-width="2"/><line x1="' + cx + '" y1="' + (cy - 13) + '" x2="' + (cx + 3) + '" y2="' + (cy - 8) + '" stroke="#4C9A4A" stroke-width="2"/><polygon points="' + (cx - 5.5) + ',' + (cy - 8) + ' ' + (cx + 5.5) + ',' + (cy - 8) + ' ' + cx + ',' + (cy + 12) + '" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/></g>';
    }
    if (kind === '참외') {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="9" ry="11" fill="#F4C542" stroke="#1B3A5B" stroke-width="1.2"/>' +
        '<line x1="' + (cx - 3) + '" y1="' + (cy - 10) + '" x2="' + (cx - 3) + '" y2="' + (cy + 10) + '" stroke="#FFF4B8" stroke-width="1.3"/>' +
        '<line x1="' + (cx + 3) + '" y1="' + (cy - 10) + '" x2="' + (cx + 3) + '" y2="' + (cy + 10) + '" stroke="#FFF4B8" stroke-width="1.3"/>';
    }
    if (kind === '포도') {
      let p = '<line x1="' + cx + '" y1="' + (cy - 12) + '" x2="' + cx + '" y2="' + (cy - 8) + '" stroke="#4C9A4A" stroke-width="2"/>';
      const gs = [[-5, -5], [0, -5], [5, -5], [-2.5, 0], [2.5, 0], [0, 5]];
      for (let i = 0; i < gs.length; i++) {
        p += '<circle cx="' + (cx + gs[i][0]) + '" cy="' + (cy + gs[i][1] + 1) + '" r="3.6" fill="#8A56AC" stroke="#1B3A5B" stroke-width="0.9"/>';
      }
      return p;
    }
    if (kind === '사과') {
      return '<line x1="' + cx + '" y1="' + (cy - 12) + '" x2="' + (cx + 2) + '" y2="' + (cy - 8) + '" stroke="#4C9A4A" stroke-width="2"/>' +
        '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="10" fill="#E2553A" stroke="#1B3A5B" stroke-width="1.2"/>';
    }
    if (kind === '귤') {
      return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="10" fill="#F29938" stroke="#1B3A5B" stroke-width="1.2"/>' +
        '<circle cx="' + cx + '" cy="' + (cy - 8) + '" r="2.2" fill="#4C9A4A"/>';
    }
    if (kind === '별') {
      const r1 = 11, r2 = 4.8, pts = [];
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5;
        const r = i % 2 === 0 ? r1 : r2;
        pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
      }
      return '<polygon points="' + pts.join(' ') + '" fill="#F4C542" stroke="#1B3A5B" stroke-width="1.2"/>';
    }
    let f = '';
    for (let i = 0; i < 5; i++) {
      const a = i * 2 * Math.PI / 5 - Math.PI / 2;
      f += '<circle cx="' + (cx + 6 * Math.cos(a)).toFixed(1) + '" cy="' + (cy + 6 * Math.sin(a)).toFixed(1) + '" r="4.5" fill="#F28B9F" stroke="#1B3A5B" stroke-width="0.9"/>';
    }
    f += '<circle cx="' + cx + '" cy="' + cy + '" r="3.8" fill="#F4C542" stroke="#1B3A5B" stroke-width="0.9"/>';
    return f;
  }
  function drawShape(cx, cy, kind) {
    if (kind === 'sq') {
      return '<rect x="' + (cx - 9) + '" y="' + (cy - 9) + '" width="18" height="18" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
    }
    if (kind === 'cir') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="9.5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    }
    return '<polygon points="' + cx + ',' + (cy - 9.5) + ' ' + (cx + 10) + ',' + (cy + 8.5) + ' ' + (cx - 10) + ',' + (cy + 8.5) + '" fill="#ED764B" fill-opacity="0.35" stroke="#E2553A" stroke-width="1.5"/>';
  }

  const topRow = input.topRow || [];
  const botRow = input.botRow || [];
  const cols = topRow.length;
  const W = 336;
  const cw = Math.min(44, Math.floor(316 / cols));
  const tableW = cw * cols;
  const sx = Math.floor((W - tableW) / 2);
  const sy = 12;
  const rh = 38;
  const hasChoices = input.diceChoices && input.diceChoices.length > 0;
  const H = sy + rh * 2 + (hasChoices ? 48 : 12);

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="' + sx + '" y="' + sy + '" width="' + tableW + '" height="' + (rh * 2) + '" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  out += '<line x1="' + sx + '" y1="' + (sy + rh) + '" x2="' + (sx + tableW) + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.3"/>';
  for (let c = 1; c < cols; c++) {
    out += '<line x1="' + (sx + c * cw) + '" y1="' + sy + '" x2="' + (sx + c * cw) + '" y2="' + (sy + rh * 2) + '" stroke="#176E5C" stroke-width="1.1"/>';
  }

  for (let c = 0; c < cols; c++) {
    const cx = sx + c * cw + cw / 2;
    const tItem = topRow[c];
    const cy1 = sy + rh / 2;
    if (tItem) {
      if (tItem.type === 'obj') out += drawObj(cx, cy1, tItem.kind);
      else if (tItem.type === 'dice') out += drawDice(cx, cy1, tItem.val);
      else if (tItem.type === 'text' && tItem.val) {
        const isSym = /[㉠㉡㉢㉣]/.test(String(tItem.val));
        out += '<text x="' + cx + '" y="' + (cy1 + 5.5) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + esc(tItem.val) + '</text>';
      }
    }
    const bItem = botRow[c];
    const cy2 = sy + rh + rh / 2;
    if (bItem) {
      if (bItem.type === 'shape') out += drawShape(cx, cy2, bItem.kind);
      else if (bItem.val === '□') {
        out += '<rect x="' + (cx - 10) + '" y="' + (cy2 - 10) + '" width="20" height="20" rx="2.5" fill="#FFFFFF" stroke="#E2553A" stroke-width="1.8"/>';
      } else if (bItem.val !== '' && bItem.val !== undefined) {
        const sVal = String(bItem.val);
        const isSym = /[㉠㉡㉢㉣]/.test(sVal);
        out += '<text x="' + cx + '" y="' + (cy2 + 5.5) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="' + (isSym ? 'bold' : 'normal') + '" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + esc(sVal) + '</text>';
      }
    }
  }

  if (hasChoices) {
    const cy = sy + rh * 2 + 25;
    out += '<text x="58" y="' + (cy + 5.5) + '" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A">㉠ 보기:</text>';
    for (let i = 0; i < input.diceChoices.length; i++) {
      const dc = input.diceChoices[i];
      const dx = 128 + i * 96;
      out += '<text x="' + dx + '" y="' + (cy + 5.5) + '" font-family="sans-serif" font-size="15" fill="#1B3A5B">' + esc(dc.label) + '</text>';
      out += drawDice(dx + 46, cy, dc.val);
    }
  }

  out += '</svg>';
  return out;
}

/**
 * drawFingerRoww113(input) : 펼친 손가락 개수(0~5) 또는 빈칸('blank')이 늘어선 규칙 표를 그린다.
 * 필드:
 *  - cells: (0|1|2|3|4|5|'blank')[]
 * 예시: { cells: [2, 2, 5, 2, 2, 5, 2, 'blank', 'blank'] }
 */
function drawFingerRoww113(input) {
  function drawHand(cx, cy, cnt) {
    const up = {
      0: [0, 0, 0, 0, 0],
      1: [0, 1, 0, 0, 0],
      2: [0, 1, 1, 0, 0],
      3: [0, 1, 1, 1, 0],
      4: [0, 1, 1, 1, 1],
      5: [1, 1, 1, 1, 1]
    }[cnt] || [0, 0, 0, 0, 0];
    let g = '';
    const offsets = [-9, -4.5, 0, 4.5, 9];
    const lens = [9, 14, 15.5, 14, 11];
    for (let i = 0; i < 5; i++) {
      const fx = cx + offsets[i];
      if (up[i]) {
        const fy = cy + 2 - lens[i];
        g += '<rect x="' + (fx - 1.9) + '" y="' + fy + '" width="3.8" height="' + (lens[i] + 3) + '" rx="1.9" fill="#FAD7B8" stroke="#1B3A5B" stroke-width="1.1"/>';
      }
    }
    g += '<rect x="' + (cx - 10) + '" y="' + (cy + 1) + '" width="20" height="13" rx="5" fill="#FAD7B8" stroke="#1B3A5B" stroke-width="1.2"/>';
    for (let i = 0; i < 5; i++) {
      if (!up[i]) {
        const fx = cx + offsets[i];
        g += '<rect x="' + (fx - 1.9) + '" y="' + (cy - 1.5) + '" width="3.8" height="6" rx="1.9" fill="#F3C299" stroke="#1B3A5B" stroke-width="1"/>';
      }
    }
    g += '<rect x="' + (cx - 7.5) + '" y="' + (cy + 14) + '" width="15" height="5" rx="2" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.1"/>';
    return g;
  }

  const cells = input.cells || [];
  const cols = cells.length;
  const W = 336;
  const cw = Math.floor(316 / cols);
  const tableW = cw * cols;
  const sx = Math.floor((W - tableW) / 2);
  const sy = 10, ch = 54, H = 74;

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="' + sx + '" y="' + sy + '" width="' + tableW + '" height="' + ch + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  for (let c = 0; c < cols; c++) {
    const x = sx + c * cw;
    if (cells[c] === 'blank') {
      out += '<rect x="' + (x + 1) + '" y="' + (sy + 1) + '" width="' + (cw - 2) + '" height="' + (ch - 2) + '" fill="#D9F0E9"/>';
    }
  }
  for (let c = 1; c < cols; c++) {
    out += '<line x1="' + (sx + c * cw) + '" y1="' + sy + '" x2="' + (sx + c * cw) + '" y2="' + (sy + ch) + '" stroke="#176E5C" stroke-width="1.2"/>';
  }
  for (let c = 0; c < cols; c++) {
    if (cells[c] !== 'blank') {
      out += drawHand(sx + c * cw + cw / 2, sy + 28, cells[c]);
    }
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawNumChartw113: drawNumChartw113,
  drawRuleMapTablew113: drawRuleMapTablew113,
  drawFingerRoww113: drawFingerRoww113
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1): 기차 수 배열에서 반복되는 수 찾기 (3빈칸)
  T.push({
    id: 'w11301',
    name: '반복되는 수의 규칙 찾기 (기차 배열)',
    pages: [1],
    level: 2,
    gen(R) {
      const nums = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const a = nums[0], b = nums[1];
      const patType = R.int(0, 2);
      const unit = patType === 0 ? [a, b] : patType === 1 ? [a, a, b] : [a, b, b];
      const len = patType === 0 ? 8 : 9;
      const seq = [];
      for (let i = 0; i < len; i++) seq.push(unit[i % unit.length]);

      const blankSets = len === 8 ? [[4, 6, 7], [3, 5, 7], [4, 5, 7]] : [[5, 7, 8], [4, 6, 8], [6, 7, 8]];
      const idxs = R.pick(blankSets);
      const values = seq.slice();
      values[idxs[0]] = '㉠';
      values[idxs[1]] = '㉡';
      values[idxs[2]] = '㉢';

      const ansVals = [seq[idxs[0]], seq[idxs[1]], seq[idxs[2]]];
      const correct = '$' + ansVals[0] + '$, $' + ansVals[1] + '$, $' + ansVals[2] + '$';
      const cand = [
        [b, a, b], [a, b, a], [a, a, b], [b, b, a], [a, a, a], [b, b, b], [b, a, a], [a, b, b]
      ].map(arr => '$' + arr[0] + '$, $' + arr[1] + '$, $' + arr[2] + '$').filter(s => s !== correct);

      const ch = H.choices(R, correct, cand);
      const unitStr = unit.map(x => '$' + x + '$').join(', ');
      return {
        question: '규칙에 따라 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumberPatternE27H', input: { mode: 'seq', style: 'train', values: values } },
        choices: ch.choices,
        answer: ch.answer,
        solution: unitStr + H.josa(String(unit[unit.length - 1]), '이가') + ' 반복되는 규칙이므로 ㉠은 $' + ansVals[0] + '$, ㉡은 $' + ansVals[1] + '$, ㉢은 $' + ansVals[2] + '$이다.'
      };
    }
  });

  // 묶음 1 (문항 2): 상자 수 배열에서 반복되는 수 찾기 (2빈칸)
  T.push({
    id: 'w11302',
    name: '반복되는 수의 규칙 찾기 (상자 배열)',
    pages: [2],
    level: 2,
    gen(R) {
      const nums = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const a = nums[0], b = nums[1];
      const patType = R.int(0, 1);
      const unit = patType === 0 ? [a, b] : [a, b, b];
      const len = patType === 0 ? 8 : 9;
      const seq = [];
      for (let i = 0; i < len; i++) seq.push(unit[i % unit.length]);

      const blankSets = len === 8 ? [[4, 7], [5, 6], [4, 5], [5, 7]] : [[6, 8], [5, 7], [6, 7]];
      const idxs = R.pick(blankSets);
      const values = seq.slice();
      values[idxs[0]] = '㉠';
      values[idxs[1]] = '㉡';

      const v1 = seq[idxs[0]], v2 = seq[idxs[1]];
      const correct = '$' + v1 + '$, $' + v2 + '$';
      const other = [1, 2, 3, 4, 5, 6, 7, 8, 9].find(x => x !== a && x !== b);
      const cand = [
        [a, a], [b, b], [a, b], [b, a], [v1, other], [other, v2]
      ].map(arr => '$' + arr[0] + '$, $' + arr[1] + '$').filter(s => s !== correct);

      const style = R.pick(['card', 'train']);
      const ch = H.choices(R, correct, cand);
      const unitStr = unit.map(x => '$' + x + '$').join(', ');
      return {
        question: '규칙에 따라 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumberPatternE28H', input: { mode: 'sequence', style: style, values: values } },
        choices: ch.choices,
        answer: ch.answer,
        solution: unitStr + H.josa(String(unit[unit.length - 1]), '이가') + ' 반복되는 규칙이므로 ㉠은 $' + v1 + '$, ㉡은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 2 (문항 3, 4): 일정하게 커지는 수 배열에서 빈칸 찾기
  T.push({
    id: 'w11303',
    name: '일정하게 커지는 수 배열에서 빈칸 찾기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const d = R.int(2, 6);
      const start = R.int(1, 10);
      const seq = [];
      for (let i = 0; i < 8; i++) seq.push(start + i * d);

      const idxs = R.pick([[3, 7], [4, 6], [3, 6], [4, 7], [2, 5]]);
      const values = seq.slice();
      values[idxs[0]] = '㉠';
      values[idxs[1]] = '㉡';

      const v1 = seq[idxs[0]], v2 = seq[idxs[1]];
      const correct = '$' + v1 + '$, $' + v2 + '$';
      const cand = [
        '$' + (v1 + 1) + '$, $' + (v2 + 1) + '$',
        '$' + (v1 - 1) + '$, $' + (v2 - 1) + '$',
        '$' + (v1 + d) + '$, $' + v2 + '$',
        '$' + v1 + '$, $' + (v2 - 1) + '$',
        '$' + (v1 + 2) + '$, $' + (v2 + 2) + '$',
        '$' + v2 + '$, $' + v1 + '$'
      ].filter(s => s !== correct);

      const style = 'box';
      const ch = H.choices(R, correct, cand);
      return {
        question: '규칙에 따라 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumberPatternE27H', input: { mode: 'seq', style: style, values: values } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + start + '$부터 시작하여 $' + d + '$씩 커지는 규칙이므로 ㉠은 $' + v1 + '$, ㉡은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 3 (문항 5, 6): 숫자판에서 수 배열의 규칙 찾기
  T.push({
    id: 'w11304',
    name: '숫자판에서 수 배열의 규칙 찾기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const stepH = R.pick([1, 2]);
      const stepV = stepH * 3;
      const base = R.int(1, 12);
      const rows = [];
      for (let r = 0; r < 3; r++) {
        const row = [];
        for (let c = 0; c < 3; c++) row.push(base + r * stepV + c * stepH);
        rows.push(row);
      }

      const mode = R.int(0, 3);
      let startVal, dirText, diffVal, wordAns;
      if (mode === 0) {
        const r = R.int(0, 2);
        startVal = rows[r][0];
        dirText = '오른쪽으로';
        diffVal = stepH;
        wordAns = '커집니다';
      } else if (mode === 1) {
        const c = R.int(0, 2);
        startVal = rows[0][c];
        dirText = '아래쪽으로';
        diffVal = stepV;
        wordAns = '커집니다';
      } else if (mode === 2) {
        const r = R.int(0, 2);
        startVal = rows[r][2];
        dirText = '왼쪽으로';
        diffVal = stepH;
        wordAns = '작아집니다';
      } else {
        const c = R.int(0, 2);
        startVal = rows[2][c];
        dirText = '위쪽으로';
        diffVal = stepV;
        wordAns = '작아집니다';
      }

      const oppWord = wordAns === '커집니다' ? '작아집니다' : '커집니다';
      const alt1 = diffVal === stepH ? stepV : stepH;
      const alt2 = [1, 2, 3, 4, 5, 10].find(x => x !== diffVal && x !== alt1);
      const correct = '$' + diffVal + '$, ' + wordAns;
      const wrongs = [
        '$' + diffVal + '$, ' + oppWord,
        '$' + alt1 + '$, ' + wordAns,
        '$' + alt1 + '$, ' + oppWord,
        '$' + alt2 + '$, ' + wordAns,
        '$' + alt2 + '$, ' + oppWord
      ];

      const footer = startVal + '부터 ' + dirText + ' ㉠씩 ㉡.';
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 수 배열에서 규칙을 찾아 ㉠, ㉡에 알맞은 수와 말을 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumberPatternE28H', input: { mode: 'keypad', rows: rows, footer: footer } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + startVal + '$부터 ' + dirText + ' 한 칸씩 갈 때마다 $' + diffVal + '$씩 ' + (wordAns === '커집니다' ? '커진다' : '작아진다') + '.'
      };
    }
  });

  // 묶음 4 (문항 7, 8): 수 배열표에서 가로·세로 점선의 규칙 고르기
  T.push({
    id: 'w11305',
    name: '수 배열표에서 가로·세로 점선의 규칙 고르기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const startRowVal = R.pick([1, 11, 21, 31, 41, 51]);
      const rows = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let c = 0; c < 10; c++) row.push(startRowVal + r * 10 + c);
        rows.push(row);
      }

      const hr = R.int(0, 3);
      const vc = R.int(1, 8);
      const goRight = R.int(0, 1) === 0;
      const hStart = goRight ? rows[hr][0] : rows[hr][9];
      const hDir = goRight ? '오른쪽으로' : '왼쪽으로';
      const wordAns = goRight ? '커집니다' : '작아집니다';
      const oppWord = goRight ? '작아집니다' : '커집니다';

      const goDown = R.int(0, 1) === 0;
      const vStart = goDown ? rows[0][vc] : rows[3][vc];
      const vDir = goDown ? '아래쪽으로' : '위쪽으로';
      const vWord = goDown ? '커집니다.' : '작아집니다.';

      const ruleLines = [
        '가: ' + hStart + '부터 ' + hDir + ' 1씩 ㉠.',
        '나: ' + vStart + '부터 ' + vDir + ' ㉡씩 ' + vWord
      ];

      const correct = wordAns + ', $10$';
      const wrongs = [
        oppWord + ', $10$',
        wordAns + ', $1$',
        oppWord + ', $1$',
        wordAns + ', $2$',
        oppWord + ', $2$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수 배열표의 규칙을 보고 ㉠, ㉡에 알맞은 말과 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumChartw113',
          input: { rows: rows, hLine: { row: hr, label: '가' }, vLine: { col: vc, label: '나' }, ruleLines: ruleLines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가의 수는 ' + hDir + ' 갈 때마다 $1$씩 ' + (goRight ? '커지고' : '작아지고') + ', 나의 수는 ' + vDir + ' 갈 때마다 $10$씩 ' + (goDown ? '커진다' : '작아진다') + '.'
      };
    }
  });

  // 묶음 5 (문항 9): 찢어진 수 배열표에서 가로·세로 규칙의 수 찾기
  T.push({
    id: 'w11306',
    name: '일부가 없는 수 배열표에서 가로·세로 규칙 찾기',
    pages: [9],
    level: 4,
    gen(R) {
      const startVal = R.pick([1, 11, 21, 31, 41]);
      const lastCols = R.int(4, 8);
      const rows = [];
      for (let r = 0; r < 6; r++) {
        const row = [];
        for (let c = 0; c < 10; c++) {
          if (r === 5 && c >= lastCols) row.push(null);
          else row.push(startVal + r * 10 + c);
        }
        rows.push(row);
      }

      const hr = R.int(1, 4);
      const vc = R.int(1, lastCols - 1);
      const hStart = rows[hr][0];
      const vStart = rows[0][vc];

      const ruleLines = [
        '가: ' + hStart + '부터 오른쪽으로 ㉠씩 커집니다.',
        '나: ㉡부터 아래쪽으로 10씩 커집니다.'
      ];

      const correct = '$1$, $' + vStart + '$';
      const wrongs = [
        '$10$, $' + vStart + '$',
        '$1$, $' + (vStart + 10) + '$',
        '$1$, $' + rows[5][vc] + '$',
        '$10$, $' + (vStart + 1) + '$',
        '$2$, $' + vStart + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수 배열표를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumChartw113',
          input: { rows: rows, hLine: { row: hr, label: '가' }, vLine: { col: vc, label: '나' }, ruleLines: ruleLines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가의 수는 오른쪽으로 한 칸 갈 때마다 $1$씩 커지고, 나의 수는 $' + vStart + '$부터 시작하여 아래쪽으로 한 칸 갈 때마다 $10$씩 커진다.'
      };
    }
  });

  // 묶음 6 (문항 10): 수 배열표에서 가로·세로 줄이 커지는 수 찾기
  T.push({
    id: 'w11307',
    name: '수 배열표에서 가로·세로 줄이 커지는 수 찾기',
    pages: [10],
    level: 4,
    gen(R) {
      const startVal = R.pick([1, 11, 21, 31, 41, 51, 61]);
      const rows = [];
      for (let r = 0; r < 3; r++) {
        const row = [];
        for (let c = 0; c < 10; c++) row.push(startVal + r * 10 + c);
        rows.push(row);
      }

      const hr = R.int(0, 2);
      const vc = R.int(1, 8);
      const inc = R.int(0, 1) === 0;

      const hFrom = inc ? rows[hr][0] : rows[hr][9];
      const hTo = inc ? rows[hr][9] : rows[hr][0];
      const vFrom = inc ? rows[0][vc] : rows[2][vc];
      const vTo = inc ? rows[2][vc] : rows[0][vc];
      const verb = inc ? '커집니다.' : '작아집니다.';

      const ruleLines = [
        '가: ' + hFrom + '부터 ' + hTo + '까지 ㉠씩 ' + verb,
        '나: ' + vFrom + '부터 ' + vTo + '까지 ㉡씩 ' + verb
      ];

      const correct = '$1$, $10$';
      const wrongs = [
        '$10$, $1$',
        '$1$, $1$',
        '$10$, $10$',
        '$2$, $10$',
        '$1$, $20$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수 배열표를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumChartw113',
          input: { rows: rows, hLine: { row: hr, label: '가' }, vLine: { col: vc, label: '나' }, ruleLines: ruleLines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가의 수는 $1$씩 ' + (inc ? '커지고' : '작아지고') + ', 나의 수는 $10$씩 ' + (inc ? '커지므로' : '작아지므로') + ' ㉠은 $1$, ㉡은 $10$이다.'
      };
    }
  });

  // 묶음 7 (문항 11): 수 배열표에서 연속된 네 빈칸의 수 찾기
  T.push({
    id: 'w11308',
    name: '수 배열표에서 색칠된 네 칸의 수 찾기',
    pages: [11],
    level: 4,
    gen(R) {
      const startVal = R.pick([11, 21, 31, 41, 51, 61]);
      const targetR = R.pick([0, 3]);
      const startC = R.int(4, 6);
      const hr = targetR === 3 ? 2 : 1;
      const vc = startC - 1;

      const rows = [];
      const shaded = [];
      const syms = ['㉠', '㉡', '㉢', '㉣'];
      const ans = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let c = 0; c < 10; c++) {
          const val = startVal + r * 10 + c;
          if (r === targetR && c >= startC && c < startC + 4) {
            row.push(syms[c - startC]);
            shaded.push([r, c, 2]);
            ans.push(val);
          } else {
            row.push(val);
          }
        }
        rows.push(row);
      }

      const fmt = arr => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(ans);
      const wrongs = [
        fmt(ans.map(x => x + 1)),
        fmt(ans.map(x => x - 1)),
        fmt(ans.map(x => x - 10)),
        fmt(ans.map((x, i) => ans[0] + i * 2)),
        fmt([ans[3], ans[2], ans[1], ans[0]])
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수 배열표의 규칙에 따라 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumChartw113',
          input: { rows: rows, shaded: shaded, hLine: { row: hr, label: '가' }, vLine: { col: vc, label: '나' } }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '오른쪽으로 한 칸 갈 때마다 $1$씩 커지고 아래쪽으로 한 칸 갈 때마다 $10$씩 커지므로 차례로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 8 (문항 12): 수 배열표에서 연속된 세 빈칸의 수 찾기
  T.push({
    id: 'w11309',
    name: '수 배열표에서 색칠된 세 칸의 수 찾기',
    pages: [12],
    level: 2,
    gen(R) {
      const startVal = R.pick([1, 11, 21, 31, 41, 51, 61]);
      const targetR = R.int(0, 2);
      const startC = R.int(2, 6);

      const rows = [];
      const shaded = [];
      const syms = ['㉠', '㉡', '㉢'];
      const ans = [];
      for (let r = 0; r < 3; r++) {
        const row = [];
        for (let c = 0; c < 10; c++) {
          const val = startVal + r * 10 + c;
          if (r === targetR && c >= startC && c < startC + 3) {
            row.push(syms[c - startC]);
            shaded.push([r, c, 2]);
            ans.push(val);
          } else {
            row.push(val);
          }
        }
        rows.push(row);
      }

      const fmt = arr => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(ans);
      const wrongs = [
        fmt(ans.map(x => x + 1)),
        fmt(ans.map(x => x - 1)),
        fmt(ans.map(x => x + 10)),
        fmt([ans[0], ans[0] + 2, ans[0] + 4]),
        fmt([ans[2], ans[1], ans[0]])
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수 배열표의 규칙에 따라 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumChartw113', input: { rows: rows, shaded: shaded } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + (ans[0] - 1) + '$부터 오른쪽으로 $1$씩 커지므로 ㉠은 $' + ans[0] + '$, ㉡은 $' + ans[1] + '$, ㉢은 $' + ans[2] + '$이다.'
      };
    }
  });

  // 묶음 9 (문항 13): 일부만 수가 적힌 수 배열표에서 색칠한 칸의 수 찾기
  T.push({
    id: 'w11310',
    name: '일부만 보이는 수 배열표에서 색칠한 칸의 수 찾기',
    pages: [13],
    level: 4,
    gen(R) {
      const startVal = R.pick([1, 11, 21, 31, 41, 51]);
      const colPatterns = [
        [[0, 3, 6, 9], [2, 5, 8], [1, 4, 7], [0, 3, 6, 9]],
        [[0, 3, 6, 9], [1, 4, 7], [2, 5, 8], [0, 3, 6, 9]],
        [[1, 3, 5, 7], [0, 2, 4, 6, 8], [1, 3, 5, 7, 9], [0, 3, 6, 9]]
      ];
      const pat = R.pick(colPatterns);
      const askLast = R.int(0, 1) === 0;
      const targetR = askLast ? 3 : 0;
      const targetCols = [0, 3, 6, 9];

      const rows = [];
      const shaded = [];
      const syms = ['㉠', '㉡', '㉢', '㉣'];
      const ans = [];

      for (let r = 0; r < 4; r++) {
        const row = [];
        const vis = r === targetR ? targetCols : pat[r];
        for (let c = 0; c < 10; c++) {
          const val = startVal + r * 10 + c;
          if (r === targetR && targetCols.indexOf(c) >= 0) {
            const idx = targetCols.indexOf(c);
            row.push(syms[idx]);
            shaded.push([r, c, 2]);
            ans.push(val);
          } else if (vis.indexOf(c) >= 0) {
            row.push(val);
          } else {
            row.push('');
          }
        }
        rows.push(row);
      }

      const fmt = arr => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(ans);
      const wrongs = [
        fmt(ans.map(x => x + 1)),
        fmt([ans[0], ans[0] + 1, ans[0] + 2, ans[0] + 3]),
        fmt([ans[0], ans[0] + 2, ans[0] + 4, ans[0] + 6]),
        fmt(ans.map(x => x + 10)),
        fmt([ans[0] + 1, ans[1] + 1, ans[2] + 1, ans[3] - 1])
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수 배열표의 규칙에 따라 색칠한 칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumChartw113', input: { rows: rows, shaded: shaded } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '오른쪽으로 한 칸 갈 때마다 $1$씩 커지고 아래쪽으로 한 칸 갈 때마다 $10$씩 커지는 수 배열표이므로 차례로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 10 (문항 14): 수 배열표에서 색칠한 수의 대각선 규칙으로 빈칸 구하기
  T.push({
    id: 'w11311',
    name: '수 배열표에서 색칠한 수의 규칙으로 빈칸 구하기',
    pages: [14],
    level: 3,
    gen(R) {
      const cols = R.pick([7, 8]);
      const start = R.int(15, 58);
      const c0 = R.int(0, 1);
      const gap = 4;

      const rows = [];
      const shaded = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let c = 0; c < cols; c++) row.push('');
        rows.push(row);
      }

      const coords = [
        [0, c0], [0, c0 + gap],
        [1, c0 + 1], [1, c0 + 1 + gap],
        [2, c0 + 2],
        [3, c0 - 1 >= 0 ? c0 - 1 : 0], [3, c0 + 3]
      ];
      if (c0 === 0) {
        coords[5] = [2, c0 + 2 + gap < cols ? c0 + 2 + gap : cols - 1];
      }

      for (let i = 0; i < coords.length; i++) {
        const r = coords[i][0], c = coords[i][1];
        if (c >= 0 && c < cols) {
          const val = start + r * cols + c;
          if (r === 3 && c === c0 + 3) {
            rows[r][c] = '□';
          } else {
            rows[r][c] = val;
          }
          shaded.push([r, c, 2]);
        }
      }

      const diagStep = cols + 1;
      const firstDiag = start + c0;
      const ans = start + 3 * cols + (c0 + 3);

      return {
        question: '수 배열표에서 색칠한 수의 규칙을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawNumChartw113', input: { rows: rows, shaded: shaded } },
        answer: ans,
        solution: '$' + firstDiag + '$부터 오른쪽 아래 대각선으로 한 칸씩 갈 때마다 $' + diagStep + '$씩 커지므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // 묶음 11 (문항 15): 수 배열표에서 건너뛰며 색칠한 수의 규칙 찾기
  T.push({
    id: 'w11312',
    name: '수 배열표에서 건너뛰며 색칠한 수의 규칙 찾기',
    pages: [15],
    level: 2,
    gen(R) {
      const startVal = R.pick([1, 11, 21, 31, 41, 51, 61]);
      const rows = [];
      for (let r = 0; r < 3; r++) {
        const row = [];
        for (let c = 0; c < 10; c++) row.push(startVal + r * 10 + c);
        rows.push(row);
      }

      const step = R.pick([2, 3, 4, 5]);
      const targetR = R.int(0, 2);
      const offsetC = step === 2 ? R.int(0, 1) : step === 3 ? R.int(0, 2) : R.int(0, 1);

      const shaded = [];
      for (let c = offsetC; c < 10; c += step) {
        shaded.push([targetR, c, 2]);
      }
      const firstShaded = rows[targetR][offsetC];
      const ruleLines = [firstShaded + '부터 시작하여 □씩 커집니다.'];

      return {
        question: '수 배열표에서 색칠된 수가 일정하게 커지는 규칙을 찾아 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawNumChartw113', input: { rows: rows, shaded: shaded, ruleLines: ruleLines } },
        answer: step,
        solution: '색칠한 수는 $' + firstShaded + '$부터 시작하여 $' + step + '$씩 커진다.'
      };
    }
  });

  // 묶음 11 (문항 16): 수 배열표에서 대각선으로 색칠한 수의 규칙 찾기
  T.push({
    id: 'w11313',
    name: '수 배열표에서 대각선으로 색칠한 수의 규칙 찾기',
    pages: [16],
    level: 2,
    gen(R) {
      const startVal = R.pick([1, 11, 21, 31, 41, 51]);
      const rows = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let c = 0; c < 10; c++) row.push(startVal + r * 10 + c);
        rows.push(row);
      }

      const cLeft = R.int(0, 2);
      const cRight = R.int(7, 9);
      const askRightDown = R.int(0, 1) === 0;

      const shaded = [];
      for (let r = 0; r < 4; r++) {
        shaded.push([r, cLeft + r, askRightDown ? 3 : 1]);
        shaded.push([r, cRight - r, askRightDown ? 1 : 3]);
      }

      const firstNum = askRightDown ? rows[0][cLeft] : rows[0][cRight];
      const ans = askRightDown ? 11 : 9;
      const ruleLines = ['점 찍힌 칸: ' + firstNum + '부터 □씩 커집니다.'];

      return {
        question: '수 배열표에서 대각선으로 색칠된 수가 일정하게 커지는 규칙을 찾아 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawNumChartw113', input: { rows: rows, shaded: shaded, ruleLines: ruleLines } },
        answer: ans,
        solution: '점 찍힌 칸: $' + firstNum + '$부터 시작하여 $' + ans + '$씩 커진다.'
      };
    }
  });

  // 묶음 12 (문항 17, 18): 두 수 배열표에서 서로 다른 규칙의 빈칸 찾기
  T.push({
    id: 'w11314',
    name: '두 수 배열표에서 서로 다른 규칙의 빈칸 찾기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const s1 = R.int(1, 5);
      const d1 = R.pick([1, 2]);
      const g1 = [];
      for (let r = 0; r < 3; r++) {
        const row = [];
        for (let c = 0; c < 3; c++) row.push(s1 + (r * 3 + c) * d1);
        g1.push(row);
      }

      const s2 = R.int(1, 5);
      const d2 = R.pick([1, 2]);
      const mode2 = R.int(0, 1);
      const g2 = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          if (mode2 === 0) {
            g2[2 - r][c] = s2 + (c * 3 + r) * d2;
          } else {
            g2[2 - r][c] = s2 + (r * 3 + c) * d2;
          }
        }
      }

      const p1 = R.pick([[[1, 2], [2, 1]], [[1, 1], [2, 1]], [[0, 2], [2, 0]]]);
      const p2 = R.pick([[[2, 1], [0, 2]], [[1, 2], [0, 0]], [[2, 2], [0, 1]]]);

      const ans = [
        g1[p1[0][0]][p1[0][1]],
        g1[p1[1][0]][p1[1][1]],
        g2[p2[0][0]][p2[0][1]],
        g2[p2[1][0]][p2[1][1]]
      ];

      g1[p1[0][0]][p1[0][1]] = '㉠';
      g1[p1[1][0]][p1[1][1]] = '㉡';
      g2[p2[0][0]][p2[0][1]] = '㉢';
      g2[p2[1][0]][p2[1][1]] = '㉣';

      const fmt = arr => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(ans);
      const wrongs = [
        fmt([ans[0], ans[1], ans[3], ans[2]]),
        fmt([ans[1], ans[0], ans[2], ans[3]]),
        fmt([ans[0] + d1, ans[1] + d1, ans[2], ans[3]]),
        fmt([ans[0], ans[1], ans[2] + d2, ans[3] + d2]),
        fmt([ans[0] + 1, ans[1] + 1, ans[2] + 1, ans[3] + 1])
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '두 수 배열표에 서로 다른 규칙이 나타나도록 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumChartw113', input: { dual: [g1, g2] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '왼쪽 표와 오른쪽 표의 수 배열 규칙에 따라 빈칸을 채우면 차례로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 13 (문항 19): 두 물건의 반복 규칙을 수로 나타내기
  T.push({
    id: 'w11315',
    name: '물건의 반복 규칙을 수로 나타내기 (두 개 반복)',
    pages: [19],
    level: 2,
    gen(R) {
      const pairs = [['농구공', '축구공'], ['사과', '귤'], ['참외', '포도'], ['별', '꽃'], ['오이', '당근']];
      const pair = R.pick(pairs);
      const nums = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const a = nums[0], b = nums[1];

      const topRow = [];
      const seqNum = [];
      for (let i = 0; i < 8; i++) {
        topRow.push({ type: 'obj', kind: i % 2 === 0 ? pair[0] : pair[1] });
        seqNum.push(i % 2 === 0 ? a : b);
      }

      const botRow = [];
      for (let i = 0; i < 5; i++) botRow.push({ type: 'text', val: seqNum[i] });
      botRow.push({ type: 'text', val: '㉠' });
      botRow.push({ type: 'text', val: '㉡' });
      botRow.push({ type: 'text', val: '㉢' });

      const ans = [seqNum[5], seqNum[6], seqNum[7]];
      const correct = '$' + ans[0] + '$, $' + ans[1] + '$, $' + ans[2] + '$';
      const wrongs = [
        '$' + a + '$, $' + b + '$, $' + a + '$',
        '$' + a + '$, $' + a + '$, $' + b + '$',
        '$' + b + '$, $' + b + '$, $' + a + '$',
        '$' + b + '$, $' + a + '$, $' + a + '$',
        '$' + a + '$, $' + b + '$, $' + b + '$'
      ].filter(s => s !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '규칙에 따라 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawRuleMapTablew113', input: { topRow: topRow, botRow: botRow } },
        choices: ch.choices,
        answer: ch.answer,
        solution: pair[0] + H.josa(pair[0], '은는') + ' $' + a + '$, ' + pair[1] + H.josa(pair[1], '은는') + ' $' + b + '$이므로 ㉠은 $' + ans[0] + '$, ㉡은 $' + ans[1] + '$, ㉢은 $' + ans[2] + '$이다.'
      };
    }
  });

  // 묶음 14 (문항 20): 세 개 마디 물건의 반복 규칙을 수로 나타내기
  T.push({
    id: 'w11316',
    name: '물건의 반복 규칙을 수로 나타내기 (세 개 마디)',
    pages: [20],
    level: 3,
    gen(R) {
      const pairs = [['오이', '당근'], ['사과', '귤'], ['농구공', '축구공'], ['참외', '포도'], ['별', '꽃']];
      const pair = R.pick(pairs);
      const nums = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const a = nums[0], b = nums[1];

      const patIdx = R.pick([[0, 1, 0], [0, 0, 1], [0, 1, 1]]);
      const topRow = [];
      const seqNum = [];
      for (let i = 0; i < 8; i++) {
        const idx = patIdx[i % 3];
        topRow.push({ type: 'obj', kind: pair[idx] });
        seqNum.push(idx === 0 ? a : b);
      }

      const botRow = [];
      for (let i = 0; i < 6; i++) botRow.push({ type: 'text', val: seqNum[i] });
      botRow.push({ type: 'text', val: '㉠' });
      botRow.push({ type: 'text', val: '㉡' });

      const v1 = seqNum[6], v2 = seqNum[7];
      const correct = '$' + v1 + '$, $' + v2 + '$';
      const other = [1, 2, 3, 4, 5, 6, 7, 8, 9].find(x => x !== a && x !== b);
      const wrongs = [
        '$' + a + '$, $' + a + '$',
        '$' + b + '$, $' + b + '$',
        '$' + a + '$, $' + b + '$',
        '$' + b + '$, $' + a + '$',
        '$' + v1 + '$, $' + other + '$',
        '$' + other + '$, $' + v2 + '$'
      ].filter(s => s !== correct);
      const ch = H.choices(R, correct, wrongs);

      const unitStr = patIdx.map(idx => '$' + (idx === 0 ? a : b) + '$').join(', ');
      return {
        question: '규칙에 따라 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawRuleMapTablew113', input: { topRow: topRow, botRow: botRow } },
        choices: ch.choices,
        answer: ch.answer,
        solution: unitStr + H.josa(String(patIdx[2] === 0 ? a : b), '이가') + ' 반복되는 규칙이므로 ㉠은 $' + v1 + '$, ㉡은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 15 (문항 21, 22): 물건의 반복 규칙을 도형 기호로 나타내기
  T.push({
    id: 'w11317',
    name: '물건의 반복 규칙을 모양 기호로 나타내기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const pairs = [['참외', '포도'], ['사과', '귤'], ['농구공', '축구공'], ['별', '꽃'], ['오이', '당근']];
      const pair = R.pick(pairs);
      const shapeDefs = [
        { kind: 'cir', sym: '○' },
        { kind: 'tri', sym: '△' }
      ];
      const pickedShapes = R.sample(shapeDefs, 2);
      const s0 = pickedShapes[0], s1 = pickedShapes[1];

      const patIdx = R.pick([[0, 1, 1], [0, 0, 1], [0, 1, 0]]);
      const totalCols = R.pick([6, 9]);

      const topRow = [];
      const botRow = [];
      for (let i = 0; i < totalCols; i++) {
        const idx = patIdx[i % 3];
        topRow.push({ type: 'obj', kind: pair[idx] });
        if (i < totalCols - 3) {
          botRow.push({ type: 'shape', kind: idx === 0 ? s0.kind : s1.kind });
        }
      }
      botRow.push({ type: 'text', val: '㉠' });
      botRow.push({ type: 'text', val: '㉡' });
      botRow.push({ type: 'text', val: '㉢' });

      const ansSyms = patIdx.map(idx => idx === 0 ? s0.sym : s1.sym);
      const correct = ansSyms.join(', ');

      const allCombs = [];
      const two = [s0.sym, s1.sym];
      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
          for (let k = 0; k < 2; k++) {
            const str = two[i] + ', ' + two[j] + ', ' + two[k];
            if (str !== correct) allCombs.push(str);
          }
        }
      }
      const ch = H.choices(R, correct, allCombs);

      return {
        question: '규칙에 따라 빈칸을 ' + s0.sym + H.josa(s0.sym === '□' ? '네모' : s0.sym === '○' ? '동그라미' : '세모', '과와') + ' ' + s1.sym + ' 모양으로 나타낼 때 ㉠, ㉡, ㉢에 알맞은 모양을 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawRuleMapTablew113', input: { topRow: topRow, botRow: botRow } },
        choices: ch.choices,
        answer: ch.answer,
        solution: pair[0] + H.josa(pair[0], '은는') + ' ' + s0.sym + ', ' + pair[1] + H.josa(pair[1], '은는') + ' ' + s1.sym + ' 모양으로 나타내므로 차례로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 16 (문항 23, 24): 주사위와 수의 반복 규칙 찾기
  T.push({
    id: 'w11318',
    name: '주사위와 수의 반복 규칙 찾기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const pair = R.sample([1, 2, 3, 4, 5, 6], 2);
      const a = Math.min(pair[0], pair[1]);
      const b = Math.max(pair[0], pair[1]);

      const patIdx = R.pick([[0, 1, 1], [1, 0, 1], [0, 0, 1], [1, 1, 0]]);
      const seq = [];
      for (let i = 0; i < 9; i++) seq.push(patIdx[i % 3] === 0 ? a : b);

      const diceBlankPos = R.pick([6, 7, 8]);
      const topRow = [];
      const botRow = [];
      for (let i = 0; i < 9; i++) {
        if (i < 6) {
          topRow.push({ type: 'dice', val: seq[i] });
          botRow.push({ type: 'text', val: seq[i] });
        } else {
          topRow.push({ type: 'text', val: i === diceBlankPos ? '㉠' : '' });
        }
      }
      botRow.push({ type: 'text', val: '㉡' });
      botRow.push({ type: 'text', val: '㉢' });
      botRow.push({ type: 'text', val: '㉣' });

      const diceChoices = [{ label: '(가)', val: a }, { label: '(나)', val: b }];
      const ansDiceVal = seq[diceBlankPos];
      const ansLabel = ansDiceVal === a ? '(가)' : '(나)';
      const wrgLabel = ansDiceVal === a ? '(나)' : '(가)';

      const correct = ansLabel + ', $' + seq[6] + '$, $' + seq[7] + '$, $' + seq[8] + '$';
      const allCand = [];
      const twoNums = [a, b];
      for (const lbl of [ansLabel, wrgLabel]) {
        for (let i = 0; i < 2; i++) {
          for (let j = 0; j < 2; j++) {
            for (let k = 0; k < 2; k++) {
              const str = lbl + ', $' + twoNums[i] + '$, $' + twoNums[j] + '$, $' + twoNums[k] + '$';
              if (str !== correct) allCand.push(str);
            }
          }
        }
      }
      const ch = H.choices(R, correct, allCand);

      return {
        question: '규칙에 따라 ㉠에 알맞은 주사위 기호와 ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawRuleMapTablew113', input: { topRow: topRow, botRow: botRow, diceChoices: diceChoices } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + seq[0] + '$, $' + seq[1] + '$, $' + seq[2] + '$' + H.josa(String(seq[2]), '이가') + ' 반복되므로 ㉠은 ' + ansLabel + '이고 ㉡, ㉢, ㉣은 차례로 $' + seq[6] + '$, $' + seq[7] + '$, $' + seq[8] + '$이다.'
      };
    }
  });

  // 묶음 17 (문항 25, 26): 손가락 규칙에 따라 빈칸에 들어갈 펼친 손가락 수 구하기
  T.push({
    id: 'w11319',
    name: '손가락 규칙에서 빈칸의 펼친 손가락 수 구하기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const useThree = R.int(0, 1) === 0;
      let unit;
      if (useThree) {
        const picked = R.sample([0, 1, 2, 3, 4, 5], 3);
        if (picked[0] + picked[1] === 0 || picked[1] + picked[2] === 0 || picked[0] + picked[2] === 0) {
          picked[0] = 2;
        }
        unit = picked;
      } else {
        const picked = R.sample([1, 2, 3, 4, 5], 2);
        unit = R.int(0, 1) === 0 ? [picked[0], picked[0], picked[1]] : [picked[0], picked[1], picked[1]];
      }

      const mode = R.int(0, 1);
      const totalCols = mode === 0 ? 9 : 8;
      const bIdx = mode === 0 ? [7, 8] : [5, 6];

      const seq = [];
      const cells = [];
      for (let i = 0; i < totalCols; i++) {
        const v = unit[i % 3];
        seq.push(v);
        cells.push(bIdx.indexOf(i) >= 0 ? 'blank' : v);
      }

      const v1 = seq[bIdx[0]], v2 = seq[bIdx[1]];
      const ans = v1 + v2;

      return {
        question: '규칙에 따라 두 빈칸에 들어갈 펼친 손가락은 모두 몇 개인지 구하세요.',
        figure: { tool: 'drawFingerRoww113', input: { cells: cells } },
        answer: ans,
        solution: '펼친 손가락의 수가 $' + unit[0] + '$, $' + unit[1] + '$, $' + unit[2] + '$개씩 반복되므로 빈칸에 들어갈 펼친 손가락은 $' + v1 + '+' + v2 + '=' + ans + '$(개)이다.'
      };
    }
  });

  return {
    unit: 'w113',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w113',e)}}
