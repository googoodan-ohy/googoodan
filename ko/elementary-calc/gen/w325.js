// ---- w325
if(!CALLS['w325']){CALLS['w325']=1;try{
/**
 * drawRulerObjw325(input) : 눈금자 위에 물건(지우개, 나무막대, 크레파스, 연필)을 올려 길이를 재는 그림을 그린다.
 * 필드: { maxCm: number, lengthMm: number, kind: '지우개'|'나무막대'|'크레파스'|'연필', eqText?: string }
 * 예시: { maxCm: 7, lengthMm: 43, kind: '지우개' }
 */
function drawRulerObjw325(input) {
  const maxCm = input.maxCm || 7;
  const lenMm = input.lengthMm || 43;
  const kind = input.kind || '지우개';
  const eqText = input.eqText || '';
  const W = 330, H = eqText ? 155 : 120;
  const x0 = 24, x1 = W - 24;
  const cmW = (x1 - x0) / maxCm;
  const objW = (lenMm / 10) * cmW;
  const rY = 58, rH = 38;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">';
  // 물건
  const oY = 20, oH = 36;
  if (kind === '지우개') {
    const sleeveW = objW * 0.65;
    s += '<rect x="' + x0 + '" y="' + oY + '" width="' + objW.toFixed(1) + '" height="' + oH + '" rx="4" fill="#F8F9FA" stroke="#1B3A5B" stroke-width="1.5"/>';
    s += '<rect x="' + (x0 + objW * 0.17).toFixed(1) + '" y="' + oY + '" width="' + sleeveW.toFixed(1) + '" height="' + oH + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="' + (x0 + objW * 0.5).toFixed(1) + '" y="' + (oY + 24) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">지우개</text>';
  } else if (kind === '나무막대') {
    s += '<rect x="' + x0 + '" y="' + (oY + 8) + '" width="' + objW.toFixed(1) + '" height="26" fill="#D4A373" stroke="#1B3A5B" stroke-width="1.5"/>';
    s += '<line x1="' + (x0 + 6) + '" y1="' + (oY + 16) + '" x2="' + (x0 + objW - 6).toFixed(1) + '" y2="' + (oY + 16) + '" stroke="#A97142" stroke-width="1.2"/>';
    s += '<line x1="' + (x0 + 12) + '" y1="' + (oY + 25) + '" x2="' + (x0 + objW - 10).toFixed(1) + '" y2="' + (oY + 25) + '" stroke="#A97142" stroke-width="1.2"/>';
  } else if (kind === '크레파스') {
    const tip = Math.min(18, objW * 0.2);
    const bodyW = objW - tip;
    s += '<rect x="' + x0 + '" y="' + (oY + 10) + '" width="' + bodyW.toFixed(1) + '" height="24" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.5"/>';
    s += '<rect x="' + (x0 + bodyW * 0.2).toFixed(1) + '" y="' + (oY + 10) + '" width="' + (bodyW * 0.55).toFixed(1) + '" height="24" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>';
    s += '<polygon points="' + (x0 + bodyW).toFixed(1) + ',' + (oY + 10) + ' ' + (x0 + objW).toFixed(1) + ',' + (oY + 22) + ' ' + (x0 + bodyW).toFixed(1) + ',' + (oY + 34) + '" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.5"/>';
  } else {
    const tip = Math.min(18, objW * 0.2);
    const bodyW = objW - tip;
    s += '<rect x="' + x0 + '" y="' + (oY + 11) + '" width="' + bodyW.toFixed(1) + '" height="22" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<polygon points="' + (x0 + bodyW).toFixed(1) + ',' + (oY + 11) + ' ' + (x0 + objW).toFixed(1) + ',' + (oY + 22) + ' ' + (x0 + bodyW).toFixed(1) + ',' + (oY + 33) + '" fill="#F3D5B5" stroke="#1B3A5B" stroke-width="1.5"/>';
  }
  // 점선 안내선
  s += '<line x1="' + x0 + '" y1="' + oY + '" x2="' + x0 + '" y2="' + rY + '" stroke="#E2553A" stroke-width="1.3" stroke-dasharray="3,2"/>';
  s += '<line x1="' + (x0 + objW).toFixed(1) + '" y1="' + oY + '" x2="' + (x0 + objW).toFixed(1) + '" y2="' + rY + '" stroke="#E2553A" stroke-width="1.3" stroke-dasharray="3,2"/>';
  // 자 몸체
  s += '<rect x="12" y="' + rY + '" width="' + (W - 24) + '" height="' + rH + '" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  const totalMm = maxCm * 10;
  for (let m = 0; m <= totalMm; m++) {
    const tx = x0 + (m / 10) * cmW;
    const isCm = m % 10 === 0;
    const isHalf = m % 5 === 0 && !isCm;
    const tLen = isCm ? 13 : isHalf ? 9 : 6;
    s += '<line x1="' + tx.toFixed(1) + '" y1="' + rY + '" x2="' + tx.toFixed(1) + '" y2="' + (rY + tLen) + '" stroke="#1B3A5B" stroke-width="' + (isCm ? 1.5 : 1) + '"/>';
    if (isCm) {
      s += '<text x="' + tx.toFixed(1) + '" y="' + (rY + 30) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">' + (m / 10) + '</text>';
    }
  }
  if (eqText) {
    const parts = eqText.split('□');
    if (parts.length === 2) {
      const cy = 132;
      s += '<text x="' + (W / 2 - 42) + '" y="' + cy + '" font-size="16" fill="#1B3A5B" text-anchor="end">' + parts[0] + '</text>';
      s += '<rect x="' + (W / 2 - 36) + '" y="' + (cy - 20) + '" width="54" height="28" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
      s += '<text x="' + (W / 2 + 24) + '" y="' + cy + '" font-size="16" fill="#1B3A5B" text-anchor="start">' + parts[1] + '</text>';
    } else {
      s += '<text x="' + (W / 2) + '" y="132" font-size="16" fill="#1B3A5B" text-anchor="middle">' + eqText + '</text>';
    }
  }
  s += '</svg>';
  return s;
}

/**
 * drawDecTapeLinew325(input) : 0.1 간격으로 나눈 색칠 띠와 수직선(선택)을 그린다.
 * 필드: { max: number, shaded: number, showLine?: boolean }
 * 예시: { max: 3, shaded: 23, showLine: true }
 */
function drawDecTapeLinew325(input) {
  const max = input.max || 3;
  const shaded = input.shaded || 18;
  const showLine = !!input.showLine;
  const W = 330, H = showLine ? 105 : 68;
  const x0 = 20, x1 = W - 20;
  const totalTicks = max * 10;
  const step = (x1 - x0) / totalTicks;
  const tY = 14, tH = 22;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">';
  // 색칠 영역
  s += '<rect x="' + x0 + '" y="' + tY + '" width="' + (shaded * step).toFixed(1) + '" height="' + tH + '" fill="#AEDDCF"/>';
  s += '<rect x="' + x0 + '" y="' + tY + '" width="' + (x1 - x0) + '" height="' + tH + '" fill="none" stroke="#176E5C" stroke-width="1.6"/>';
  for (let i = 1; i < totalTicks; i++) {
    const tx = x0 + i * step;
    const isWhole = i % 10 === 0;
    s += '<line x1="' + tx.toFixed(1) + '" y1="' + tY + '" x2="' + tx.toFixed(1) + '" y2="' + (tY + tH) + '" stroke="#176E5C" stroke-width="' + (isWhole ? 1.6 : 0.9) + '"/>';
  }
  for (let w = 0; w <= max; w++) {
    const wx = x0 + w * 10 * step;
    s += '<text x="' + wx.toFixed(1) + '" y="' + (tY + tH + 17) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">' + w + '</text>';
  }
  if (showLine) {
    const lY = 70;
    s += '<line x1="' + x0 + '" y1="' + lY + '" x2="' + x1 + '" y2="' + lY + '" stroke="#1B3A5B" stroke-width="1.6"/>';
    s += '<line x1="' + x0 + '" y1="' + lY + '" x2="' + (x0 + shaded * step).toFixed(1) + '" y2="' + lY + '" stroke="#E2553A" stroke-width="3.2"/>';
    for (let i = 0; i <= totalTicks; i++) {
      const tx = x0 + i * step;
      const isWhole = i % 10 === 0;
      const h = isWhole ? 7 : 4;
      s += '<line x1="' + tx.toFixed(1) + '" y1="' + (lY - h) + '" x2="' + tx.toFixed(1) + '" y2="' + (lY + h) + '" stroke="#1B3A5B" stroke-width="' + (isWhole ? 1.6 : 1) + '"/>';
    }
    for (let w = 0; w <= max; w++) {
      const wx = x0 + w * 10 * step;
      s += '<text x="' + wx.toFixed(1) + '" y="' + (lY + 23) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">' + w + '</text>';
    }
  }
  s += '</svg>';
  return s;
}

/**
 * drawDecComparew325(input) : 두 소수(0.1~0.9)를 10등분 원 또는 직사각형으로 비교하여 그린다.
 * 필드: { shape: 'circle'|'grid', left: number, right: number }
 * 예시: { shape: 'circle', left: 5, right: 6 }
 */
function drawDecComparew325(input) {
  const shape = input.shape || 'circle';
  const left = input.left || 5;
  const right = input.right || 6;
  const W = 320, H = shape === 'circle' ? 148 : 118;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">';
  if (shape === 'circle') {
    const drawC = (cx, cy, r, cnt) => {
      for (let i = 0; i < 10; i++) {
        const a1 = (-90 + i * 36) * Math.PI / 180;
        const a2 = (-90 + (i + 1) * 36) * Math.PI / 180;
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        const fill = i < cnt ? '#AEDDCF' : '#FFFFFF';
        s += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + fill + '" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="2,1"/>';
      }
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#1B3A5B" stroke-width="1.6"/>';
    };
    drawC(85, 56, 44, left);
    drawC(235, 56, 44, right);
    s += '<rect x="53" y="110" width="64" height="28" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>';
    s += '<text x="85" y="130" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">0.' + left + '</text>';
    s += '<circle cx="160" cy="124" r="13" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.4"/>';
    s += '<rect x="203" y="110" width="64" height="28" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>';
    s += '<text x="235" y="130" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">0.' + right + '</text>';
  } else {
    const drawG = (x0, y0, cnt) => {
      const cw = 21, ch = 36;
      for (let i = 0; i < 10; i++) {
        const r = i < 5 ? 0 : 1;
        const c = i < 5 ? i : i - 5;
        const fill = i < cnt ? '#AEDDCF' : '#FFFFFF';
        s += '<rect x="' + (x0 + c * cw) + '" y="' + (y0 + r * ch) + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="2,1"/>';
      }
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (5 * cw) + '" height="' + (2 * ch) + '" fill="none" stroke="#1B3A5B" stroke-width="1.6"/>';
    };
    drawG(10, 22, left);
    drawG(205, 22, right);
    s += '<text x="134" y="64" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">0.' + left + '</text>';
    s += '<circle cx="160" cy="58" r="12" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.4"/>';
    s += '<text x="186" y="64" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">0.' + right + '</text>';
  }
  s += '</svg>';
  return s;
}

/**
 * drawDecNumberLinew325(input) : 자연수 n부터 n+1까지의 소수 수직선과 두 소수 위치를 표시한다.
 * 필드: { start: number, pos1: number, pos2: number } (pos1, pos2 는 1~9)
 * 예시: { start: 4, pos1: 2, pos2: 6 }
 */
function drawDecNumberLinew325(input) {
  const start = input.start || 3;
  const p1 = input.pos1 || 2;
  const p2 = input.pos2 || 6;
  const W = 320, H = 92;
  const x0 = 28, x1 = W - 28;
  const step = (x1 - x0) / 10;
  const lY = 26;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">';
  s += '<line x1="' + x0 + '" y1="' + lY + '" x2="' + x1 + '" y2="' + lY + '" stroke="#1B3A5B" stroke-width="1.8"/>';
  for (let i = 0; i <= 10; i++) {
    const tx = x0 + i * step;
    const isBig = i === 0 || i === 5 || i === 10;
    const h = isBig ? 8 : 5;
    s += '<line x1="' + tx.toFixed(1) + '" y1="' + (lY - h) + '" x2="' + tx.toFixed(1) + '" y2="' + (lY + h) + '" stroke="#1B3A5B" stroke-width="' + (isBig ? 1.8 : 1.2) + '"/>';
  }
  s += '<text x="' + x0 + '" y="' + (lY + 26) + '" font-size="16" fill="#1B3A5B" text-anchor="middle">' + start + '</text>';
  s += '<text x="' + x1 + '" y="' + (lY + 26) + '" font-size="16" fill="#1B3A5B" text-anchor="middle">' + (start + 1) + '</text>';
  const drawMark = (p) => {
    const mx = x0 + p * step;
    s += '<line x1="' + mx.toFixed(1) + '" y1="' + (lY + 6) + '" x2="' + mx.toFixed(1) + '" y2="' + (lY + 34) + '" stroke="#ED764B" stroke-width="1.6"/>';
    s += '<text x="' + mx.toFixed(1) + '" y="' + (lY + 52) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + start + '.' + p + '</text>';
  };
  drawMark(p1);
  drawMark(p2);
  s += '</svg>';
  return s;
}

/**
 * drawDecCardsBlankw325(input) : 수 카드 3장과 화살표 뒤 소수 한 자리 수 빈칸(□.□)을 그린다.
 * 필드: { cards: number[] }
 * 예시: { cards: [3, 6, 8] }
 */
function drawDecCardsBlankw325(input) {
  const cards = input.cards || [3, 6, 8];
  const W = 310, H = 68;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">';
  const fills = ['#D9F0E9', '#AEDDCF', '#D9F0E9'];
  for (let i = 0; i < cards.length; i++) {
    const cx = 22 + i * 44;
    s += '<rect x="' + cx + '" y="14" width="34" height="40" rx="5" fill="' + fills[i % 3] + '" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<text x="' + (cx + 17) + '" y="41" font-size="20" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + cards[i] + '</text>';
  }
  s += '<text x="172" y="40" font-size="20" font-weight="bold" fill="#ED764B" text-anchor="middle">⇨</text>';
  s += '<rect x="198" y="14" width="36" height="40" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<circle cx="243" cy="50" r="2.5" fill="#1B3A5B"/>';
  s += '<rect x="252" y="14" width="36" height="40" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  s += '</svg>';
  return s;
}

/**
 * drawMixedToImpVisualw325(input) : 대분수 도형(정사각형 격자 또는 원)과 오른쪽에 대분수=가분수 빈칸 식을 그린다.
 * 필드: { shape: 'square'|'circle', wholes: number, den: number, num: number, mode: 'numOnly'|'both' }
 * 예시: { shape: 'square', wholes: 1, den: 4, num: 3, mode: 'numOnly' }
 */
function drawMixedToImpVisualw325(input) {
  const shape = input.shape || 'circle';
  const wholes = input.wholes || 2;
  const den = input.den || 4;
  const num = input.num || 3;
  const mode = input.mode || 'numOnly';
  const count = wholes + 1;
  const totalShaded = wholes * den + num;
  const W = 330, H = 162;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">';
  const gap = Math.min(72, (W - 36) / count);
  const startX = (W - (count - 1) * gap) / 2;
  const cy = 44;
  for (let k = 0; k < count; k++) {
    const cx = startX + k * gap;
    const sh = Math.max(0, Math.min(den, totalShaded - k * den));
    if (shape === 'square' && den === 4) {
      const sz = 25;
      const cells = [[-sz, -sz], [0, -sz], [-sz, 0], [0, 0]];
      for (let i = 0; i < 4; i++) {
        const fill = i < sh ? '#AEDDCF' : '#FFFFFF';
        s += '<rect x="' + (cx + cells[i][0]).toFixed(1) + '" y="' + (cy + cells[i][1]).toFixed(1) + '" width="' + sz + '" height="' + sz + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.4"/>';
      }
      s += '<rect x="' + (cx - sz).toFixed(1) + '" y="' + (cy - sz).toFixed(1) + '" width="' + (sz * 2) + '" height="' + (sz * 2) + '" fill="none" stroke="#1B3A5B" stroke-width="1.6"/>';
    } else {
      const r = 26;
      for (let i = 0; i < den; i++) {
        const a1 = (-90 + i * (360 / den)) * Math.PI / 180;
        const a2 = (-90 + (i + 1) * (360 / den)) * Math.PI / 180;
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        const fill = i < sh ? '#AEDDCF' : '#FFFFFF';
        s += '<path d="M ' + cx.toFixed(1) + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + fill + '" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="2,1"/>';
      }
      s += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#1B3A5B" stroke-width="1.6"/>';
    }
  }
  // 하단 식: wholes (num/den) = [□ or ㉠] / [den or ㉡]
  const eqY = 122;
  const ex = 115;
  s += '<text x="' + ex + '" y="' + (eqY + 6) + '" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + wholes + '</text>';
  s += '<text x="' + (ex + 18) + '" y="' + (eqY - 6) + '" font-size="16" fill="#1B3A5B" text-anchor="middle">' + num + '</text>';
  s += '<line x1="' + (ex + 8) + '" y1="' + eqY + '" x2="' + (ex + 28) + '" y2="' + eqY + '" stroke="#1B3A5B" stroke-width="1.6"/>';
  s += '<text x="' + (ex + 18) + '" y="' + (eqY + 18) + '" font-size="16" fill="#1B3A5B" text-anchor="middle">' + den + '</text>';
  s += '<text x="' + (ex + 42) + '" y="' + (eqY + 6) + '" font-size="18" fill="#1B3A5B" text-anchor="middle">=</text>';
  const rx = ex + 76;
  if (mode === 'numOnly') {
    s += '<rect x="' + (rx - 15) + '" y="' + (eqY - 28) + '" width="30" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<line x1="' + (rx - 18) + '" y1="' + eqY + '" x2="' + (rx + 18) + '" y2="' + eqY + '" stroke="#1B3A5B" stroke-width="1.6"/>';
    s += '<text x="' + rx + '" y="' + (eqY + 20) + '" font-size="16" fill="#1B3A5B" text-anchor="middle">' + den + '</text>';
  } else {
    s += '<rect x="' + (rx - 16) + '" y="' + (eqY - 29) + '" width="32" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<text x="' + rx + '" y="' + (eqY - 11) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">㉠</text>';
    s += '<line x1="' + (rx - 20) + '" y1="' + eqY + '" x2="' + (rx + 20) + '" y2="' + eqY + '" stroke="#1B3A5B" stroke-width="1.6"/>';
    s += '<rect x="' + (rx - 16) + '" y="' + (eqY + 5) + '" width="32" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<text x="' + rx + '" y="' + (eqY + 23) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">㉡</text>';
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawRulerObjw325: function (input) { return drawRulerObjw325(input); },
  drawDecTapeLinew325: function (input) { return drawDecTapeLinew325(input); },
  drawDecComparew325: function (input) { return drawDecComparew325(input); },
  drawDecNumberLinew325: function (input) { return drawDecNumberLinew325(input); },
  drawDecCardsBlankw325: function (input) { return drawDecCardsBlankw325(input); },
  drawMixedToImpVisualw325: function (input) { return drawMixedToImpVisualw325(input); }
};

REGISTER((function (H) {
  const T = [];
  const KOR_DIGIT = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const readDec = (w, d) => (w === 0 ? '영' : KOR_DIGIT[w]) + ' 점 ' + KOR_DIGIT[d];

  // 묶음 1 (문항 1, 2) - 단계 3
  T.push({
    id: 'w32501',
    name: '하루 24시간의 분수만큼인 시간 구하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const names = ['우빈', '휘재', '민서', '지훈', '서연', '하준'];
      const acts = ['운동을 했습니다', '책을 읽었습니다', '잠을 잤습니다', '공부를 했습니다', '자전거를 탔습니다'];
      const actShort = ['운동을 한', '책을 읽은', '잠을 잔', '공부를 한', '자전거를 탄'];
      const name = R.pick(names);
      const idx = R.int(0, acts.length - 1);
      const dens = [2, 3, 4, 6, 8, 12];
      const den = R.pick(dens);
      const maxNum = Math.min(den - 1, 5);
      const candNums = [];
      for (let k = 1; k <= maxNum; k++) if (H.gcd(k, den) === 1) candNums.push(k);
      const num = R.pick(candNums);
      const ans = (24 / den) * num;
      const fTex = '\\frac{' + num + '}{' + den + '}';
      return {
        question: '어제 ' + name + '이는 하루 $24$시간의 $' + fTex + '$만큼 ' + acts[idx] + '. ' + name + '이가 ' + actShort[idx] + ' 시간은 몇 시간인지 구하세요.',
        figure: {
          tool: 'drawClockE24H',
          input: { mode: 'single', hour: R.int(1, 12), min: 0, color: R.pick(['파랑', '초록', '보라', '분홍']) }
        },
        answer: ans,
        solution: '$24$시간을 똑같이 $' + den + '$묶음으로 나눈 것 중의 $' + num + '$묶음이므로 $' + ans + '$시간이다.'
      };
    }
  });

  // 묶음 2 (문항 3, 4) - 단계 2
  T.push({
    id: 'w32502',
    name: '자의 눈금을 읽어 cm와 mm를 소수로 나타내기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const kind = R.pick(['지우개', '나무막대', '크레파스', '연필']);
      const cm = R.int(2, 6);
      const mm = R.int(1, 9);
      const maxCm = Math.max(cm + 1, 6);
      const lenMm = cm * 10 + mm;
      const ansStr = '$' + cm + '.' + mm + '$';
      const showEq = R.int(0, 1) === 1;
      const wrongs = [
        '$' + cm + '.' + ((mm % 9) + 1) + '$',
        '$' + (cm + 1) + '.' + mm + '$',
        '$' + mm + '.' + cm + '$',
        '$' + (cm - 1) + '.' + mm + '$',
        '$' + cm + '.' + (((mm + 4) % 9) + 1) + '$',
        '$' + (cm * 10 + mm) + '$'
      ];
      const ch = H.choices(R, ansStr, wrongs);
      const qText = showEq
        ? '그림을 보고 □ 안에 알맞은 소수를 고르세요.'
        : kind + '의 길이는 몇 $\\text{cm}$인지 소수로 나타낸 것을 고르세요.';
      return {
        question: qText,
        figure: {
          tool: 'drawRulerObjw325',
          input: {
            maxCm: maxCm,
            lengthMm: lenMm,
            kind: kind,
            eqText: showEq ? (cm + ' cm ' + mm + ' mm = □ cm') : ''
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$는 $' + cm + '.' + mm + '\\text{ cm}$이다.'
      };
    }
  });

  // 묶음 3 (문항 5, 6) - 단계 3
  T.push({
    id: 'w32503',
    name: '색칠한 띠와 수직선을 보고 소수로 쓰고 읽기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const max = R.pick([2, 3]);
      const w = R.int(1, max - 1);
      const d = R.int(1, 9);
      const shaded = w * 10 + d;
      const showLine = R.int(0, 1) === 1;
      const askCount = R.int(0, 1) === 1;
      if (askCount) {
        const correct = '㉠ $' + w + '.' + d + '$, ㉡ ' + readDec(w, d) + ', ㉢ $' + shaded + '$';
        const d2 = (d % 9) + 1;
        const wrongs = [
          '㉠ $' + w + '.' + d + '$, ㉡ ' + readDec(w, d) + ', ㉢ $' + d + '$',
          '㉠ $' + w + '.' + d2 + '$, ㉡ ' + readDec(w, d2) + ', ㉢ $' + (w * 10 + d2) + '$',
          '㉠ $' + (w + 1) + '.' + d + '$, ㉡ ' + readDec(w + 1, d) + ', ㉢ $' + ((w + 1) * 10 + d) + '$',
          '㉠ $' + d + '.' + w + '$, ㉡ ' + readDec(d, w) + ', ㉢ $' + (d * 10 + w) + '$',
          '㉠ $' + w + '.' + d + '$, ㉡ ' + KOR_DIGIT[w] + '십' + KOR_DIGIT[d] + ', ㉢ $' + shaded + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.\n• 색칠한 부분을 소수로 나타내면 ㉠이고, ㉡(이)라고 읽습니다.\n• 색칠한 부분은 $0.1$이 ㉢개입니다.',
          figure: {
            tool: 'drawDecTapeLinew325',
            input: { max: max, shaded: shaded, showLine: showLine }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '색칠한 부분은 $0.1$이 $' + shaded + '$개이므로 $' + w + '.' + d + '$이라 쓰고, ' + readDec(w, d) + '(이)라고 읽는다.'
        };
      } else {
        const correct = '㉠ $' + w + '.' + d + '$, ㉡ ' + readDec(w, d);
        const d2 = (d % 9) + 1;
        const wrongs = [
          '㉠ $' + w + '.' + d2 + '$, ㉡ ' + readDec(w, d2),
          '㉠ $' + (w + 1) + '.' + d + '$, ㉡ ' + readDec(w + 1, d),
          '㉠ $' + d + '.' + w + '$, ㉡ ' + readDec(d, w),
          '㉠ $' + w + '.' + d + '$, ㉡ ' + KOR_DIGIT[w] + '십' + KOR_DIGIT[d],
          '㉠ $' + shaded + '$, ㉡ ' + readDec(w, d)
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '그림을 보고 ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.\n색칠한 부분을 소수로 나타내면 ㉠이라 쓰고, ㉡(이)라고 읽습니다.',
          figure: {
            tool: 'drawDecTapeLinew325',
            input: { max: max, shaded: shaded, showLine: showLine }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '색칠한 부분은 $' + w + '$과 $0.' + d + '$만큼이므로 $' + w + '.' + d + '$이라 쓰고, ' + readDec(w, d) + '(이)라고 읽는다.'
        };
      }
    }
  });

  // 묶음 4 (문항 7) - 단계 2
  T.push({
    id: 'w32504',
    name: '소수는 0.1이 몇 개인지 구하기',
    pages: [7],
    level: 2,
    gen(R) {
      const w = R.int(1, 9);
      const d = R.int(1, 9);
      const ans = w * 10 + d;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: [w + '.' + d + H.josa(d, '은는') + ' 0.1이 [□]개입니다.'] }
        },
        answer: ans,
        solution: '$1$은 $0.1$이 $10$개이므로 $' + w + '.' + d + '$' + H.josa(d, '은는') + ' $0.1$이 $' + ans + '$개이다.'
      };
    }
  });

  // 묶음 5 (문항 8) - 단계 2
  T.push({
    id: 'w32505',
    name: '0.1의 개수로 소수 구하기',
    pages: [8],
    level: 2,
    gen(R) {
      const w = R.int(1, 9);
      const d = R.int(1, 9);
      const cnt = w * 10 + d;
      const ansStr = '$' + w + '.' + d + '$';
      const d2 = (d % 9) + 1;
      const w2 = (w % 9) + 1;
      const wrongs = [
        '$' + d + '.' + w + '$',
        '$' + w + '.' + d2 + '$',
        '$' + w2 + '.' + d + '$',
        '$' + cnt + '$',
        '$' + w2 + '.' + d2 + '$'
      ];
      const ch = H.choices(R, ansStr, wrongs);
      return {
        question: '□ 안에 알맞은 소수를 고르세요.',
        figure: {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: ['0.1이 ' + cnt + '개이면 [□]입니다.'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$0.1$이 $' + cnt + '$개이면 소수로 $' + w + '.' + d + '$이다.'
      };
    }
  });

  // 묶음 6 (문항 9, 10) - 단계 2
  T.push({
    id: 'w32506',
    name: '0.1이 몇 개인 수를 소수로 쓰고 읽기',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const w = R.int(1, 9);
      const d = R.int(1, 9);
      const cnt = w * 10 + d;
      const correct = '쓰기: $' + w + '.' + d + '$, 읽기: ' + readDec(w, d);
      const d2 = (d % 9) + 1;
      const w2 = (w % 9) + 1;
      const wrongs = [
        '쓰기: $' + d + '.' + w + '$, 읽기: ' + readDec(d, w),
        '쓰기: $' + w + '.' + d2 + '$, 읽기: ' + readDec(w, d2),
        '쓰기: $' + w2 + '.' + d + '$, 읽기: ' + readDec(w2, d),
        '쓰기: $' + w + '.' + d + '$, 읽기: ' + KOR_DIGIT[w] + '십' + KOR_DIGIT[d],
        '쓰기: $' + cnt + '$, 읽기: ' + readDec(w, d)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 소수로 바르게 쓰고 읽은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: ['0.1이 ' + cnt + '개인 수'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$0.1$이 $' + cnt + '$개인 수는 $' + w + '.' + d + '$이라 쓰고, ' + readDec(w, d) + '(이)라고 읽는다.'
      };
    }
  });

  // 묶음 7 (문항 11, 12) - 단계 3
  T.push({
    id: 'w32507',
    name: '자연수와 소수만큼인 수를 소수와 읽기로 짝 짓기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const w = R.int(1, 9);
      const d = R.int(1, 9);
      const correct = '$' + w + '.' + d + '$ — ' + readDec(w, d);
      const d2 = (d % 9) + 1;
      const w2 = (w % 9) + 1;
      const wrongs = [
        '$' + d + '.' + w + '$ — ' + readDec(d, w),
        '$' + w + '.' + d2 + '$ — ' + readDec(w, d2),
        '$' + w2 + '.' + d + '$ — ' + readDec(w2, d),
        '$' + w + '.' + d + '$ — ' + KOR_DIGIT[w] + '십' + KOR_DIGIT[d],
        '$' + (w * 10 + d) + '$ — ' + readDec(w, d)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음이 나타내는 소수와 읽기를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: [w + H.josa(w, '과와') + ' 0.' + d + '만큼인 수'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '$' + H.josa(w, '과와') + ' $0.' + d + '$만큼인 수는 $' + w + '.' + d + '$이라 쓰고, ' + readDec(w, d) + '(이)라고 읽는다.'
      };
    }
  });

  // 묶음 8 (문항 13, 14) - 단계 4
  T.push({
    id: 'w32508',
    name: '몇 cm보다 몇 mm 더 짧은 길이를 소수로 나타내기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const item = R.pick(['크레파스', '색연필', '지우개', '연필', '리본', '색테이프']);
      const baseCm = R.int(6, 15);
      const diffMm = R.int(1, 9);
      const resCm = baseCm - 1;
      const resMm = 10 - diffMm;
      const ansStr = '$' + resCm + '.' + resMm + '\\text{ cm}$';
      const wrongs = [
        '$' + baseCm + '.' + diffMm + '\\text{ cm}$',
        '$' + resCm + '.' + diffMm + '\\text{ cm}$',
        '$' + baseCm + '.' + resMm + '\\text{ cm}$',
        '$' + (resCm - 1) + '.' + resMm + '\\text{ cm}$',
        '$' + (baseCm + 1) + '.' + diffMm + '\\text{ cm}$'
      ];
      const ch = H.choices(R, ansStr, wrongs);
      return {
        question: item + '의 길이는 $' + baseCm + '\\text{ cm}$보다 $' + diffMm + '\\text{ mm}$ 더 짧습니다. ' + item + '의 길이는 몇 $\\text{cm}$인지 소수로 나타낸 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + baseCm + '\\text{ cm}$보다 $' + diffMm + '\\text{ mm}$ 더 짧은 길이는 $' + resCm + '\\text{ cm } ' + resMm + '\\text{ mm}$이므로 $' + resCm + '.' + resMm + '\\text{ cm}$이다.'
      };
    }
  });

  // 묶음 9 (문항 15) - 단계 2
  T.push({
    id: 'w32509',
    name: '학용품의 길이(mm)를 cm 단위의 소수로 나타내기',
    pages: [15],
    level: 2,
    gen(R) {
      const name = R.pick(['지혜', '민수', '서준', '하은', '도윤', '수아']);
      const item = R.pick(['자', '연필', '색연필', '볼펜', '크레파스']);
      const cm = R.int(4, 14);
      const mm = R.int(1, 9);
      const totalMm = cm * 10 + mm;
      const ansStr = '$' + cm + '.' + mm + '\\text{ cm}$';
      const d2 = (mm % 9) + 1;
      const wrongs = [
        '$' + cm + '.' + d2 + '\\text{ cm}$',
        '$' + (cm + 1) + '.' + mm + '\\text{ cm}$',
        '$' + mm + '.' + cm + '\\text{ cm}$',
        '$' + (cm - 1) + '.' + mm + '\\text{ cm}$',
        '$' + totalMm + '\\text{ cm}$'
      ];
      const ch = H.choices(R, ansStr, wrongs);
      return {
        question: name + H.josa(name, '이가') + ' 가지고 있는 ' + item + '의 길이는 $' + totalMm + '\\text{ mm}$입니다. ' + item + '의 길이는 몇 $\\text{cm}$인지 소수로 나타낸 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1\\text{ mm}=0.1\\text{ cm}$이므로 $' + totalMm + '\\text{ mm}=' + cm + '.' + mm + '\\text{ cm}$이다.'
      };
    }
  });

  // 묶음 10 (문항 16) - 단계 3
  T.push({
    id: 'w32510',
    name: '실생활 측정값(mm)을 cm 단위의 소수로 나타내기',
    pages: [16],
    level: 3,
    gen(R) {
      const name = R.pick(['태환', '지민', '서윤', '하린', '수빈', '동현']);
      const cm = R.int(1, 8);
      const mm = R.int(1, 9);
      const totalMm = cm * 10 + mm;
      const ansStr = '$' + cm + '.' + mm + '\\text{ cm}$';
      const d2 = (mm % 9) + 1;
      const wrongs = [
        '$' + cm + '.' + d2 + '\\text{ cm}$',
        '$' + (cm + 1) + '.' + mm + '\\text{ cm}$',
        '$' + mm + '.' + cm + '\\text{ cm}$',
        '$' + (cm + 2) + '.' + mm + '\\text{ cm}$',
        '$' + totalMm + '\\text{ cm}$'
      ];
      const ch = H.choices(R, ansStr, wrongs);
      return {
        question: '우량계는 비의 양을 측정하는 도구입니다. 어느 날 ' + name + '이네 동네에 내린 비의 양을 우량계로 알아보니 $' + totalMm + '\\text{ mm}$였습니다. $' + totalMm + '\\text{ mm}$는 몇 $\\text{cm}$인지 소수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: [name + '이네 동네에 내린 비의 양: ' + totalMm + ' mm'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10\\text{ mm}=1\\text{ cm}$이므로 $' + totalMm + '\\text{ mm}=' + cm + '.' + mm + '\\text{ cm}$이다.'
      };
    }
  });

  // 묶음 11 (문항 17, 18) - 단계 3
  T.push({
    id: 'w32511',
    name: '그림을 보고 소수의 크기 비교하기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const shape = R.pick(['circle', 'grid']);
      const a = R.int(1, 9);
      let b = R.int(1, 9);
      while (b === a) b = R.int(1, 9);
      const sign = a < b ? '<' : '>';
      const opp = a < b ? '>' : '<';
      const c1 = ((a + 1) % 9) + 1;
      const c2 = ((b + 2) % 9) + 1;
      const correct = '$0.' + a + ' ' + sign + ' 0.' + b + '$';
      const wrongs = [
        '$' + ('0.' + a) + ' ' + opp + ' ' + ('0.' + b) + '$',
        '$' + ('0.' + a) + ' = ' + ('0.' + b) + '$',
        '$' + ('0.' + b) + ' ' + sign + ' ' + ('0.' + a) + '$',
        '$' + ('0.' + b) + ' = ' + ('0.' + a) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 두 소수의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecComparew325',
          input: { shape: shape, left: a, right: b }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '색칠한 칸 수를 비교하면 $0.' + a + '$는 $' + a + '$칸, $0.' + b + '$는 $' + b + '$칸이므로 $0.' + a + ' ' + sign + ' 0.' + b + '$이다.'
      };
    }
  });

  // 묶음 12 (문항 19, 20) - 단계 2
  T.push({
    id: 'w32512',
    name: '수직선을 보고 소수의 크기 비교하기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const start = R.int(1, 8);
      const p1 = R.int(1, 4);
      const p2 = R.int(5, 9);
      const swap = R.int(0, 1) === 1;
      const leftP = swap ? p2 : p1;
      const rightP = swap ? p1 : p2;
      const sign = leftP > rightP ? '>' : '<';
      const opp = leftP > rightP ? '<' : '>';
      const s1 = start + '.' + leftP;
      const s2 = start + '.' + rightP;
      const correct = '$' + s1 + ' ' + sign + ' ' + s2 + '$';
      const wrongs = [
        '$' + s1 + ' ' + opp + ' ' + s2 + '$',
        '$' + s1 + ' = ' + s2 + '$',
        '$' + s2 + ' ' + sign + ' ' + s1 + '$',
        '$' + s2 + ' = ' + s1 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 두 소수의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecNumberLinew325',
          input: { start: start, pos1: p1, pos2: p2 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '수직선에서 오른쪽에 있는 수가 더 크므로 $' + s1 + ' ' + sign + ' ' + s2 + '$이다.'
      };
    }
  });

  // 묶음 13 (문항 21, 22) - 단계 2
  T.push({
    id: 'w32513',
    name: '두 소수의 크기 비교하기',
    pages: [21, 22],
    level: 2,
    gen(R) {
      const mode = R.int(0, 1);
      let s1, s2, v1, v2;
      if (mode === 0) {
        const d1 = R.int(1, 9);
        let d2 = R.int(1, 9);
        while (d2 === d1) d2 = R.int(1, 9);
        s1 = '0.' + d1;
        s2 = '0.' + d2;
        v1 = d1;
        v2 = d2;
      } else {
        const w = R.int(2, 9);
        const d = R.int(1, 9);
        const swap = R.int(0, 1) === 1;
        s1 = swap ? (w + '.' + d) : String(w);
        s2 = swap ? String(w) : (w + '.' + d);
        v1 = swap ? (w * 10 + d) : (w * 10);
        v2 = swap ? (w * 10) : (w * 10 + d);
      }
      const sign = v1 > v2 ? '>' : '<';
      const opp = v1 > v2 ? '<' : '>';
      const big = v1 > v2 ? s1 : s2;
      const small = v1 > v2 ? s2 : s1;
      const correct = '$' + s1 + ' ' + sign + ' ' + s2 + '$';
      const wrongs = [
        '$' + s1 + ' ' + opp + ' ' + s2 + '$',
        '$' + s1 + ' = ' + s2 + '$',
        '$' + s2 + ' ' + sign + ' ' + s1 + '$',
        '$' + s2 + ' = ' + s1 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 수의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE102H',
          input: { mode: 'boxLines', compare: [s1, s2] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$0.1$의 개수를 비교하면 $' + s1 + ' ' + sign + ' ' + s2 + '$이다.'
      };
    }
  });

  // 묶음 14 (문항 23, 24) - 단계 3
  T.push({
    id: 'w32514',
    name: '실생활에서 세 소수의 크기 비교하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const isDrink = R.int(0, 1) === 1;
      const askMin = R.int(0, 1) === 1;
      if (!isDrink) {
        const pool = ['수미', '경희', '경미', '민호', '지우', '현우'];
        const names = R.sample(pool, 3);
        const vals = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3);
        let targetIdx = 0;
        for (let i = 1; i < 3; i++) {
          if (askMin ? vals[i] < vals[targetIdx] : vals[i] > vals[targetIdx]) targetIdx = i;
        }
        const correct = names[targetIdx];
        const others = pool.filter(x => x !== correct);
        const ch = H.choices(R, correct, others);
        const word = askMin ? '짧게' : '길게';
        return {
          question: names[0] + ', ' + names[1] + ', ' + names[2] + ' 세 사람이 수직선을 그렸습니다. 수직선 한 칸의 길이가 ' +
            names[0] + '는 $0.' + vals[0] + '\\text{ cm}$, ' +
            names[1] + '는 $0.' + vals[1] + '\\text{ cm}$, ' +
            names[2] + '는 $0.' + vals[2] + '\\text{ cm}$였습니다. 수직선 한 칸의 길이를 가장 ' + word + ' 그린 사람을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '세 소수의 크기를 비교하면 ' + (askMin ? '가장 작은' : '가장 큰') + ' 수는 $0.' + vals[targetIdx] + '$이므로 ' + correct + '이다.'
        };
      } else {
        const pool = ['우유', '두유', '생수', '주스', '보리차', '식혜'];
        const items = R.sample(pool, 3);
        const vals = R.sample([12, 15, 18, 21, 23, 27, 31, 34], 3);
        const decs = vals.map(v => Math.floor(v / 10) + '.' + (v % 10));
        let targetIdx = 0;
        for (let i = 1; i < 3; i++) {
          if (askMin ? vals[i] < vals[targetIdx] : vals[i] > vals[targetIdx]) targetIdx = i;
        }
        const correct = items[targetIdx];
        const others = pool.filter(x => x !== correct);
        const ch = H.choices(R, correct, others);
        const word = askMin ? '적게' : '많이';
        return {
          question: '냉장고에 ' + items[0] + H.josa(items[0], '이가') + ' $' + decs[0] + '\\text{ L}$, ' +
            items[1] + H.josa(items[1], '이가') + ' $' + decs[1] + '\\text{ L}$, ' +
            items[2] + H.josa(items[2], '이가') + ' $' + decs[2] + '\\text{ L}$ 있습니다. ' +
            items[0] + ', ' + items[1] + ', ' + items[2] + ' 중에서 가장 ' + word + ' 있는 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '세 소수의 크기를 비교하면 ' + (askMin ? '가장 작은' : '가장 큰') + ' 수는 $' + decs[targetIdx] + '$이므로 ' + correct + '이다.'
        };
      }
    }
  });

  // 묶음 15 (문항 25, 26) - 단계 4
  T.push({
    id: 'w32515',
    name: '수 카드 2장으로 만든 소수는 0.1이 몇 개인지 구하기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const cards = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => a - b);
      const askMax = R.int(0, 1) === 1;
      const ans = askMax ? (cards[2] * 10 + cards[1]) : (cards[0] * 10 + cards[1]);
      const decStr = askMax ? (cards[2] + '.' + cards[1]) : (cards[0] + '.' + cards[1]);
      return {
        question: '수 카드 중에서 $2$장을 한 번씩만 사용하여 소수 한 자리 수를 만들려고 합니다. 만들 수 있는 가장 ' + (askMax ? '큰' : '작은') + ' 소수는 $0.1$이 몇 개인 수인지 구하세요.',
        figure: {
          tool: 'drawDecCardsBlankw325',
          input: { cards: cards }
        },
        answer: ans,
        solution: '만들 수 있는 가장 ' + (askMax ? '큰' : '작은') + ' 소수는 $' + decStr + '$이므로 $0.1$이 $' + ans + '$개인 수이다.'
      };
    }
  });

  // 묶음 16 (문항 27, 28) - 단계 4
  T.push({
    id: 'w32516',
    name: '0.1과 1/10의 개수로 나타낸 수의 크기 비교하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const isFour = R.int(0, 1) === 1;
      const labels = isFour ? ['가', '나', '다', '라', '마'] : ['가', '나', '다'];
      const cnts = R.sample([23, 27, 31, 33, 35, 38, 41, 46, 48, 52, 54, 59, 64, 67], labels.length);
      const lines = [];
      for (let i = 0; i < labels.length; i++) {
        const useFrac = i % 2 === 1;
        lines.push(labels[i] + '. ' + (useFrac ? 'F(1,10)이 ' : '0.1이 ') + cnts[i] + '개인 수');
      }
      let maxIdx = 0, minIdx = 0;
      for (let i = 1; i < cnts.length; i++) {
        if (cnts[i] > cnts[maxIdx]) maxIdx = i;
        if (cnts[i] < cnts[minIdx]) minIdx = i;
      }
      if (!isFour) {
        const midIdx = 3 - maxIdx - minIdx;
        const correct = '㉠ ' + labels[maxIdx] + ', ㉡ ' + labels[minIdx];
        const wrongs = [
          '㉠ ' + labels[minIdx] + ', ㉡ ' + labels[maxIdx],
          '㉠ ' + labels[maxIdx] + ', ㉡ ' + labels[midIdx],
          '㉠ ' + labels[midIdx] + ', ㉡ ' + labels[minIdx],
          '㉠ ' + labels[midIdx] + ', ㉡ ' + labels[maxIdx],
          '㉠ ' + labels[minIdx] + ', ㉡ ' + labels[midIdx]
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '가장 큰 수의 기호 ㉠과 가장 작은 수의 기호 ㉡을 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxSceneE99H',
            input: { mode: 'textBox', lines: lines }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$\\frac{1}{10}$은 $0.1$과 같으므로 $0.1$의 개수가 가장 많은 ' + labels[maxIdx] + '가 가장 크고, 가장 적은 ' + labels[minIdx] + '가 가장 작다.'
        };
      } else {
        const askMax = R.int(0, 1) === 1;
        const target = askMax ? labels[maxIdx] : labels[minIdx];
        const pool = ['가', '나', '다', '라', '마'].filter(x => x !== target);
        const ch = H.choices(R, target, pool);
        return {
          question: '다음에서 가장 ' + (askMax ? '큰' : '작은') + ' 수를 찾아 기호를 고르세요.',
          figure: {
            tool: 'drawFracBoxSceneE99H',
            input: { mode: 'textBox', lines: lines }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$\\frac{1}{10}$은 $0.1$과 같으므로 개수를 비교하면 가장 ' + (askMax ? '큰' : '작은') + ' 수는 ' + target + '이다.'
        };
      }
    }
  });

  // 묶음 17 (문항 29, 30) - 단계 3
  T.push({
    id: 'w32517',
    name: '수직선에서 화살표가 가리키는 분수 찾기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const den = R.pick([4, 5, 6, 7, 8, 9, 10]);
      const tick = R.int(2, 2 * den - 1);
      const correct = '$\\frac{' + tick + '}{' + den + '}$';
      const t2 = tick > 1 ? tick - 1 : tick + 2;
      const t3 = tick < 2 * den - 1 ? tick + 1 : tick - 2;
      const wrongs = [
        '$\\frac{' + t2 + '}{' + den + '}$',
        '$\\frac{' + t3 + '}{' + den + '}$',
        '$\\frac{' + tick + '}{' + (den + 1) + '}$',
        '$\\frac{' + den + '}{' + tick + '}$',
        '$\\frac{' + (tick + 2) + '}{' + den + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 화살표가 가리키는 곳의 분수로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawFracLineE101H',
          input: {
            mode: 'ticks',
            max: 2,
            parts: den,
            shown: [1, 2, den, 2 * den],
            arrows: [{ tick: tick, label: 'F([㉠],[㉡])' }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1$을 똑같이 $' + den + '$칸으로 나눈 것 중 $' + tick + '$칸이므로 $\\frac{' + tick + '}{' + den + '}$이다.'
      };
    }
  });

  // 묶음 18 (문항 31, 32) - 단계 3
  T.push({
    id: 'w32518',
    name: '가분수 찾기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const d1 = R.int(3, 12);
      const isEqual = R.int(0, 1) === 1;
      const n1 = isEqual ? d1 : R.int(d1 + 1, d1 + 7);
      const correct = '$\\frac{' + n1 + '}{' + d1 + '}$';
      const usedD = new Set([d1]);
      const pickD = () => {
        let d = R.int(3, 14);
        while (usedD.has(d)) d = R.int(3, 14);
        usedD.add(d);
        return d;
      };
      const pd1 = pickD(), pd2 = pickD(), pd3 = pickD(), pd4 = pickD(), pd5 = pickD();
      const wrongs = [
        '$\\frac{' + R.int(1, pd1 - 1) + '}{' + pd1 + '}$',
        '$\\frac{' + R.int(1, pd2 - 1) + '}{' + pd2 + '}$',
        '$\\frac{' + R.int(1, pd3 - 1) + '}{' + pd3 + '}$',
        '$' + R.int(1, 3) + '\\frac{' + R.int(1, pd4 - 1) + '}{' + pd4 + '}$',
        '$\\frac{' + R.int(1, pd5 - 1) + '}{' + pd5 + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 가분수를 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '분자가 분모와 같거나 분모보다 큰 분수가 가분수이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 19 (문항 33, 34) - 단계 3
  T.push({
    id: 'w32519',
    name: '진분수가 될 때 분자에 들어갈 수 없는 수 찾기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const den = R.int(6, 15);
      const askCannot = R.int(0, 1) === 1;
      if (askCannot) {
        const correct = R.pick([den, den + 1, den + 2]);
        const pool = [];
        for (let i = 1; i < den; i++) pool.push(i);
        const wrongs = R.sample(pool, 5);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '$\\frac{\\square}{' + den + '}$는 진분수입니다. 다음 중 □ 안에 들어갈 수 없는 수를 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '진분수는 분자가 분모보다 작은 분수이므로 □ 안에는 $' + den + '$보다 작은 자연수가 들어가야 한다.'
        };
      } else {
        const correct = R.int(1, den - 1);
        const wrongs = [den, den + 1, den + 2, den + 3, den + 4];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '$\\frac{\\square}{' + den + '}$는 진분수입니다. 다음 중 □ 안에 들어갈 수 있는 수를 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '진분수는 분자가 분모보다 작은 분수이므로 $' + den + '$보다 작은 $' + correct + '$' + H.josa(correct, '이가') + ' 들어갈 수 있다.'
        };
      }
    }
  });

  // 묶음 20 (문항 35) - 단계 4
  T.push({
    id: 'w32520',
    name: '분수에 대하여 잘못 설명한 친구 찾기',
    pages: [35],
    level: 4,
    gen(R) {
      const names = R.sample(['가민', '민지', '윤찬', '서준', '하은', '도윤'], 3);
      const d1 = R.int(4, 11);
      const n1 = R.int(1, d1 - 1);
      const d2 = R.int(3, 9);
      const n2 = R.int(d2 + 1, d2 + 5);
      const wrongIdx = R.int(0, 2);
      const wrongStatements = [
        '자연수 1과 같은 가분수는 없습니다.',
        'F(' + d1 + ',' + d1 + ')' + H.josa(d1, '은는') + ' 진분수입니다.',
        'F(' + n1 + ',' + d1 + ')' + H.josa(n1, '은는') + ' 가분수입니다.',
        'F(' + n2 + ',' + d2 + ')' + H.josa(n2, '은는') + ' 진분수입니다.'
      ];
      const rightPool = [
        'F(' + n1 + ',' + d1 + ')' + H.josa(n1, '은는') + ' 진분수입니다.',
        'F(' + n2 + ',' + d2 + ')' + H.josa(n2, '은는') + ' 가분수입니다.',
        'F(' + d2 + ',' + d2 + ')' + H.josa(d2, '은는') + ' 가분수입니다.',
        '1 F(' + n1 + ',' + d1 + ')' + H.josa(n1, '은는') + ' 대분수입니다.'
      ];
      const rights = R.sample(rightPool, 2);
      const lines = [];
      let rPtr = 0;
      for (let i = 0; i < 3; i++) {
        if (i === wrongIdx) {
          lines.push(names[i] + ': ' + R.pick(wrongStatements));
        } else {
          lines.push(names[i] + ': ' + rights[rPtr++]);
        }
      }
      const correct = names[wrongIdx];
      const others = ['가민', '민지', '윤찬', '서준', '하은', '도윤'].filter(x => x !== correct);
      const ch = H.choices(R, correct, others);
      return {
        question: '다음 중 분수에 대하여 잘못 설명한 친구를 고르세요.',
        figure: {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: lines.flatMap((x, k) => k ? [' ', x] : [x]).concat(' ') }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '분자가 분모보다 작으면 진분수, 분자가 분모와 같거나 크면 가분수이므로 잘못 설명한 친구는 ' + correct + '이다.'
      };
    }
  });

  // 묶음 21 (문항 36) - 단계 2
  T.push({
    id: 'w32521',
    name: '자연수 1을 가분수로 나타내기 (2단계)',
    pages: [36],
    level: 2,
    gen(R) {
      const dens = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => a - b);
      const [a, b, c] = dens;
      const correct = '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$';
      const wrongs = [
        '㉠ $1$, ㉡ $1$, ㉢ $1$',
        '㉠ $' + (a + 1) + '$, ㉡ $' + (b + 1) + '$, ㉢ $' + (c + 1) + '$',
        '㉠ $' + c + '$, ㉡ $' + b + '$, ㉢ $' + a + '$',
        '㉠ $' + (a * 2) + '$, ㉡ $' + (b * 2) + '$, ㉢ $' + (c * 2) + '$',
        '㉠ $' + a + '$, ㉡ $' + (b + 1) + '$, ㉢ $' + (c + 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '자연수 $1$을 분자와 분모가 같은 분수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxSceneE99H',
          input: {
            mode: 'textBox',
            lines: ['1 = F([㉠],' + a + ')', '1 = F([㉡],' + b + ')', '1 = F([㉢],' + c + ')'].flatMap((x, k) => k ? [' ', x] : [x]).concat(' ')
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '자연수 $1$은 분자와 분모가 같은 분수로 나타낼 수 있으므로 ㉠은 $' + a + '$, ㉡은 $' + b + '$, ㉢은 $' + c + '$이다.'
      };
    }
  });

  // 묶음 22 (문항 37, 38, 39) - 단계 3
  T.push({
    id: 'w32522',
    name: '자연수를 가분수로 나타내기 (3단계)',
    pages: [37, 38, 39],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const d = R.int(2, 9);
        const a = d, b = d * 2, c = d * 3;
        const correct = '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$';
        const wrongs = [
          '㉠ $1$, ㉡ $2$, ㉢ $3$',
          '㉠ $' + d + '$, ㉡ $' + (d + 1) + '$, ㉢ $' + (d + 2) + '$',
          '㉠ $' + (a + 1) + '$, ㉡ $' + (b + 1) + '$, ㉢ $' + (c + 1) + '$',
          '㉠ $' + c + '$, ㉡ $' + b + '$, ㉢ $' + a + '$',
          '㉠ $' + a + '$, ㉡ $' + (b + 2) + '$, ㉢ $' + (c + 2) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '자연수를 가분수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxSceneE99H',
            input: {
              mode: 'textBox',
              lines: ['1 = F([㉠],' + d + ')', '2 = F([㉡],' + d + ')', '3 = F([㉢],' + d + ')'].flatMap((x, k) => k ? [' ', x] : [x]).concat(' ')
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$1=\\frac{' + d + '}{' + d + '}$이므로 $2=\\frac{' + b + '}{' + d + '}$, $3=\\frac{' + c + '}{' + d + '}$이다.'
        };
      } else {
        const dens = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => a - b);
        const [a, b, c] = dens;
        const correct = '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$';
        const wrongs = [
          '㉠ $1$, ㉡ $1$, ㉢ $1$',
          '㉠ $' + (a + 1) + '$, ㉡ $' + (b + 1) + '$, ㉢ $' + (c + 1) + '$',
          '㉠ $' + c + '$, ㉡ $' + b + '$, ㉢ $' + a + '$',
          '㉠ $' + (a * 2) + '$, ㉡ $' + (b * 2) + '$, ㉢ $' + (c * 2) + '$',
          '㉠ $' + a + '$, ㉡ $' + (b + 1) + '$, ㉢ $' + (c + 2) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '자연수 $1$을 분자와 분모가 같은 분수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxSceneE99H',
            input: {
              mode: 'textBox',
              lines: ['1 = F([㉠],' + a + ')', '1 = F([㉡],' + b + ')', '1 = F([㉢],' + c + ')'].flatMap((x, k) => k ? [' ', x] : [x]).concat(' ')
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '자연수 $1$은 분자와 분모가 같은 분수이므로 ㉠은 $' + a + '$, ㉡은 $' + b + '$, ㉢은 $' + c + '$이다.'
        };
      }
    }
  });

  // 묶음 23 (문항 40, 41) - 단계 3
  T.push({
    id: 'w32523',
    name: '진분수와 가분수 조건을 만족하는 공통인 수 찾기',
    pages: [40, 41],
    level: 3,
    gen(R) {
      const a = R.int(2, 6);
      const len = R.pick([2, 3]);
      const low = a + 1;
      const high = a + len;
      const b = high + 1;
      const c = high + R.int(0, 2);
      const ansArr = [];
      for (let x = low; x <= high; x++) ansArr.push('$' + x + '$');
      const correct = ansArr.join(', ');
      const wrongs = [];
      if (len === 2) {
        wrongs.push('$' + a + '$, $' + low + '$');
        wrongs.push('$' + low + '$, $' + high + '$, $' + (high + 1) + '$');
        wrongs.push('$' + (low + 1) + '$, $' + (high + 1) + '$');
        wrongs.push('$' + a + '$, $' + low + '$, $' + high + '$');
        wrongs.push('$' + (high + 1) + '$, $' + (high + 2) + '$');
      } else {
        wrongs.push('$' + a + '$, $' + low + '$, $' + (low + 1) + '$');
        wrongs.push('$' + low + '$, $' + (low + 1) + '$');
        wrongs.push('$' + (low + 1) + '$, $' + high + '$, $' + (high + 1) + '$');
        wrongs.push('$' + low + '$, $' + (low + 1) + '$, $' + high + '$, $' + (high + 1) + '$');
        wrongs.push('$' + (high + 1) + '$, $' + (high + 2) + '$, $' + (high + 3) + '$');
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '□ 안에 공통으로 들어갈 수를 작은 수부터 모두 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxSceneE99H',
          input: {
            mode: 'textBox',
            lines: [
              'F(' + a + ',[□])' + H.josa(a, '과와') + ' F([□],' + b + ')는 진분수이고,',
              'F(' + c + ',[□])' + H.josa(c, '은는') + ' 가분수입니다.'
            ].flatMap((x, k) => k ? [' ', x] : [x]).concat(' ')
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '□는 $' + a + '$보다 크고 $' + b + '$보다 작으며 $' + c + '$보다 작거나 같은 자연수이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 24, 25 (문항 42, 43, 44, 45) - 단계 2
  T.push({
    id: 'w32524',
    name: '<보기>를 보고 피자 그림을 대분수로 나타내기',
    pages: [42, 43, 44, 45],
    level: 2,
    gen(R) {
      const wholes = R.int(1, 3);
      const parts = R.pick([4, 5, 6, 8]);
      const rem = R.int(1, parts - 1);
      const correct = '$' + wholes + '\\frac{' + rem + '}{' + parts + '}$';
      const rem2 = (rem % (parts - 1)) + 1;
      const wrongs = [
        '$' + (wholes + 1) + '\\frac{' + rem + '}{' + parts + '}$',
        '$' + wholes + '\\frac{' + rem2 + '}{' + parts + '}$',
        '$' + wholes + '\\frac{' + (parts - rem) + '}{' + parts + '}$',
        '$\\frac{' + (wholes * parts + rem) + '}{' + (parts + 1) + '}$',
        '$' + (wholes + 1) + '\\frac{' + rem2 + '}{' + parts + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>를 보고 오른쪽 그림을 대분수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracShapeE100H',
          input: {
            mode: 'pizzaExample',
            wholeCount: wholes,
            parts: parts,
            remParts: rem,
            showFracBlank: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '그림은 $1$이 $' + wholes + '$개이고 나머지가 $\\frac{' + rem + '}{' + parts + '}$이므로 대분수로 나타내면 $' + wholes + '\\frac{' + rem + '}{' + parts + '}$이다.'
      };
    }
  });

  // 묶음 26 (문항 46, 47) - 단계 4
  T.push({
    id: 'w32525',
    name: '수직선에 나타낸 분수를 진분수, 가분수, 대분수로 분류하기',
    pages: [46, 47],
    level: 4,
    gen(R) {
      const den = R.pick([5, 6, 7]);
      const max = 3;
      const p1 = R.int(1, den - 1);
      const impTicks = [];
      for (let t = den; t < max * den; t++) {
        if (t % den !== 0) impTicks.push(t);
      }
      let picked = [];
      for (let k = 0; k < 400; k++) {
        picked = R.sample(impTicks, 4).sort((a, b) => a - b);
        if (picked.every((v, i) => v - (i ? picked[i - 1] : p1) >= 2)) break;
      }
      const allTicks = [p1, ...picked];
      const labels = ['가', '나', '다', '라', '마'];
      const types = ['진분수', ...R.shuffle(['가분수', '가분수', '대분수', '대분수'])];
      const items = [];
      const jin = [], ga = [], dae = [];
      for (let i = 0; i < 5; i++) {
        const t = allTicks[i];
        const tp = types[i];
        let fStr = '';
        if (tp === '진분수' || tp === '가분수') {
          fStr = t + '/' + den;
        } else {
          fStr = Math.floor(t / den) + ' ' + (t % den) + '/' + den;
        }
        items.push({ idx: t, label: labels[i], frac: fStr });
        if (tp === '진분수') jin.push(labels[i]);
        else if (tp === '가분수') ga.push(labels[i]);
        else dae.push(labels[i]);
      }
      const askType = R.pick(['가분수', '대분수']);
      const targetArr = askType === '가분수' ? ga : dae;
      const correct = targetArr.join(', ');
      const allPairs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const p = labels[i] + ', ' + labels[j];
          if (p !== correct) allPairs.push(p);
        }
      }
      const wrongs = R.sample(allPairs, 5);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선에 나타낸 분수 중에서 ' + askType + '를 모두 찾아 기호를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE100H',
          input: {
            mode: 'numberLineLabels',
            max: max,
            divs: den,
            items: items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: (askType === '가분수' ? '분자가 분모와 같거나 분모보다 큰 분수' : '자연수와 진분수로 이루어진 분수') + '를 찾으면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 27 (문항 48) - 단계 2
  T.push({
    id: 'w32526',
    name: '대분수가 아닌 것 찾기',
    pages: [48],
    level: 2,
    gen(R) {
      const d0 = R.int(3, 12);
      const isJin = R.int(0, 1) === 1;
      const n0 = isJin ? R.int(1, d0 - 1) : R.int(d0, d0 + 5);
      const correct = '$\\frac{' + n0 + '}{' + d0 + '}$';
      const usedW = new Set();
      const wrongs = [];
      while (wrongs.length < 8) {
        const w = R.int(1, 9);
        const d = R.int(2, 13);
        const n = R.int(1, d - 1);
        const key = w + '_' + n + '_' + d;
        if (!usedW.has(key)) {
          usedW.add(key);
          wrongs.push('$' + w + '\\frac{' + n + '}{' + d + '}$');
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 대분수가 아닌 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '대분수는 자연수와 진분수로 이루어진 분수이므로 ' + correct + H.josa(n0, '은는') + ' 대분수가 아니다.'
      };
    }
  });

  // 묶음 28 (문항 49) - 단계 3
  T.push({
    id: 'w32527',
    name: '대분수로 잘못 나타낸 것 찾기',
    pages: [49],
    level: 3,
    gen(R) {
      const w0 = R.int(1, 9);
      const d0 = R.int(2, 9);
      const n0 = R.int(d0, d0 + 4);
      const correct = '$' + w0 + '\\frac{' + n0 + '}{' + d0 + '}$';
      const wrongs = [];
      const used = new Set();
      while (wrongs.length < 5) {
        const w = R.int(1, 11);
        const d = R.int(2, 10);
        const n = R.int(1, d - 1);
        const key = w + '_' + n + '_' + d;
        if (!used.has(key)) {
          used.add(key);
          wrongs.push('$' + w + '\\frac{' + n + '}{' + d + '}$');
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 대분수로 잘못 나타낸 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '대분수는 자연수와 진분수로 이루어져야 하는데 ' + correct + '에서 $\\frac{' + n0 + '}{' + d0 + '}$' + H.josa(n0, '은는') + ' 가분수이므로 잘못 나타낸 것이다.'
      };
    }
  });

  // 묶음 29 (문항 50, 51, 52, 53) - 단계 4
  T.push({
    id: 'w32528',
    name: '조건을 만족하는 대분수를 분모가 작은 수부터 차례로 구하기',
    pages: [50, 51, 52, 53],
    level: 4,
    gen(R) {
      const w = R.int(1, 5);
      const n = R.int(2, 8);
      const d1 = n + 1;
      const d2 = n + 2;
      const correct = '$' + w + '\\frac{' + n + '}{' + d1 + '}$, $' + w + '\\frac{' + n + '}{' + d2 + '}$';
      const wrongs = [
        '$' + w + '\\frac{' + n + '}{' + n + '}$, $' + w + '\\frac{' + n + '}{' + d1 + '}$',
        '$' + w + '\\frac{' + n + '}{' + (n - 1) + '}$, $' + w + '\\frac{' + n + '}{' + n + '}$',
        '$' + w + '\\frac{' + n + '}{' + d2 + '}$, $' + w + '\\frac{' + n + '}{' + (d2 + 1) + '}$',
        '$' + n + '\\frac{' + w + '}{' + d1 + '}$, $' + n + '\\frac{' + w + '}{' + d2 + '}$',
        '$' + (w + 1) + '\\frac{' + n + '}{' + d1 + '}$, $' + (w + 1) + '\\frac{' + n + '}{' + d2 + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 조건을 만족하는 분수를 분모가 작은 수부터 차례로 $2$개 나열한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxSceneE99H',
          input: {
            mode: 'textBox',
            bullets: true,
            lines: [
              '대분수입니다.',
              '자연수 부분은 ' + w + ', 분자는 ' + n + '입니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '분자가 $' + n + '$인 진분수의 분모는 $' + n + '$보다 커야 하므로 분모가 작은 수부터 차례로 $2$개 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 30 (문항 54, 55) - 단계 2
  T.push({
    id: 'w32529',
    name: '그림을 보고 대분수를 가분수로 나타내기',
    pages: [54, 55],
    level: 2,
    gen(R) {
      const mode = R.pick(['numOnly', 'both']);
      const wholes = R.int(1, 3);
      const isSquare = R.int(0, 1) === 1;
      const den = isSquare ? 4 : R.pick([3, 4, 5, 6]);
      const num = R.int(1, den - 1);
      const impNum = wholes * den + num;
      if (mode === 'numOnly') {
        return {
          question: '그림을 보고 대분수를 가분수로 나타내려고 합니다. □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawMixedToImpVisualw325',
            input: {
              shape: isSquare ? 'square' : 'circle',
              wholes: wholes,
              den: den,
              num: num,
              mode: 'numOnly'
            }
          },
          answer: impNum,
          solution: '$\\frac{1}{' + den + '}$이 모두 $' + impNum + '$개이므로 $' + wholes + '\\frac{' + num + '}{' + den + '}=\\frac{' + impNum + '}{' + den + '}$이다.'
        };
      } else {
        const correct = '㉠ $' + impNum + '$, ㉡ $' + den + '$';
        const wrongs = [
          '㉠ $' + den + '$, ㉡ $' + impNum + '$',
          '㉠ $' + (wholes + num) + '$, ㉡ $' + den + '$',
          '㉠ $' + (impNum + 1) + '$, ㉡ $' + den + '$',
          '㉠ $' + impNum + '$, ㉡ $' + (den + 1) + '$',
          '㉠ $' + (wholes * den) + '$, ㉡ $' + den + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '그림을 보고 대분수를 가분수로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawMixedToImpVisualw325',
            input: {
              shape: isSquare ? 'square' : 'circle',
              wholes: wholes,
              den: den,
              num: num,
              mode: 'both'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$\\frac{1}{' + den + '}$이 $' + impNum + '$개이므로 $' + wholes + '\\frac{' + num + '}{' + den + '}=\\frac{' + impNum + '}{' + den + '}$이다.'
        };
      }
    }
  });

  return {
    unit: 'w325',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w325',e)}}
