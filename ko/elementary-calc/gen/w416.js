// ---- w416
if(!CALLS['w416']){CALLS['w416']=1;try{
/**
 * drawUnitOneTablew416(input) : 합이 1이 되는 분수 막대 표를 그린다.
 * 필드:
 *   - rows: { cells: ({ n: string|number, d: string|number } | string)[] }[]
 * 예시: { rows: [{ cells: [{n:2,d:5}, {n:3,d:5}] }, { cells: [{n:3,d:8}, '㉠'] }, { cells: [{n:1,d:7}, '㉡', {n:3,d:7}] }] }
 */
function drawUnitOneTablew416(input) {
  const rows = input.rows || [];
  const W = 310, x0 = 15, y0 = 10, tw = 280, headH = 34, rowH = 54;
  const H = y0 * 2 + headH + rows.length * rowH;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="${x0}" y="${y0}" width="${tw}" height="${headH}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="${x0 + tw / 2}" y="${y0 + 23}" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">1</text>`;

  function drawCellItem(cx, cy, item) {
    if (typeof item === 'string') {
      s += `<text x="${cx}" y="${cy + 6}" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${item}</text>`;
    } else if (item && typeof item === 'object') {
      s += `<text x="${cx}" y="${cy - 6}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${item.n}</text>`;
      s += `<line x1="${cx - 12}" y1="${cy}" x2="${cx + 12}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.5"/>`;
      s += `<text x="${cx}" y="${cy + 16}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${item.d}</text>`;
    }
  }

  for (let r = 0; r < rows.length; r++) {
    const cells = rows[r].cells || [];
    const ry = y0 + headH + r * rowH;
    const cw = tw / cells.length;
    for (let c = 0; c < cells.length; c++) {
      const cx = x0 + c * cw;
      s += `<rect x="${cx}" y="${ry}" width="${cw}" height="${rowH}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
      drawCellItem(cx + cw / 2, ry + rowH / 2, cells[c]);
    }
  }
  s += `</svg>`;
  return s;
}

/**
 * drawPolyAddw416(input) : 정다각형(또는 원) 분수 덧셈 그림과 아래 등식을 그린다.
 * 필드:
 *   - shape: 'circle' | 'pentagon' | 'hexagon' | 'square'
 *   - den: number (등분 수)
 *   - n1: number, n2: number (색칠 칸 수)
 *   - mode: 'direct' | 'improper' (식 형태)
 * 예시: { shape: 'pentagon', den: 5, n1: 4, n2: 2, mode: 'improper' }
 */
function drawPolyAddw416(input) {
  const den = input.den || 5;
  const n1 = input.n1 || 3;
  const n2 = input.n2 || 2;
  const mode = input.mode || 'direct';
  const W = 330, H = 195;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function pt(cx, cy, r, idx) {
    const ang = -Math.PI / 2 + (2 * Math.PI * idx) / den;
    return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  }

  function drawShape(cx, cy, r, colors) {
    for (let i = 0; i < den; i++) {
      const [x1, y1] = pt(cx, cy, r, i);
      const [x2, y2] = pt(cx, cy, r, i + 1);
      const fill = colors[i] || '#FFFFFF';
      if (input.shape === 'circle') {
        const large = den === 1 ? 1 : 0;
        s += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="#176E5C" stroke-width="1.5"/>`;
      } else {
        s += `<polygon points="${cx},${cy} ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="${fill}" stroke="#176E5C" stroke-width="1.5"/>`;
      }
    }
  }

  const c1 = '#D9F0E9', c2 = '#ED764B';
  const colA = Array.from({ length: den }, (_, i) => (i < n1 ? c1 : '#FFFFFF'));
  const colB = Array.from({ length: den }, (_, i) => (i < n2 ? c2 : '#FFFFFF'));
  const total = n1 + n2;
  const colC = Array.from({ length: den }, (_, i) => (i < n1 ? c1 : i < total ? c2 : '#FFFFFF'));
  const colD = Array.from({ length: den }, (_, i) => (i < total - den ? c2 : '#FFFFFF'));

  const cy = 48, r = 32;
  drawShape(44, cy, r, colA);
  drawShape(114, cy, r, colB);
  s += `<path d="M 155 ${cy - 5} L 167 ${cy - 5} L 167 ${cy - 10} L 177 ${cy} L 167 ${cy + 10} L 167 ${cy + 5} L 155 ${cy + 5} Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  drawShape(216, cy, r, colC);
  drawShape(286, cy, r, colD);

  function drawBox(x, y, label) {
    s += `<rect x="${x - 13}" y="${y - 13}" width="26" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${x}" y="${y + 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${label}</text>`;
  }

  function drawFrac(x, y, n, d, boxN) {
    if (boxN) {
      drawBox(x, y - 16, n);
    } else {
      s += `<text x="${x}" y="${y - 7}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${n}</text>`;
    }
    s += `<line x1="${x - 15}" y1="${y}" x2="${x + 15}" y2="${y}" stroke="#1B3A5B" stroke-width="1.5"/>`;
    s += `<text x="${x}" y="${y + 18}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${d}</text>`;
  }

  const ey = 148;
  if (mode === 'direct') {
    drawFrac(65, ey, n1, den, false);
    s += `<text x="95" y="${ey + 5}" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">+</text>`;
    drawFrac(125, ey, n2, den, false);
    s += `<text x="158" y="${ey + 5}" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">=</text>`;
    drawBox(190, ey, '㉠');
    drawFrac(222, ey, '㉡', den, true);
  } else {
    drawFrac(40, ey, n1, den, false);
    s += `<text x="68" y="${ey + 5}" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">+</text>`;
    drawFrac(96, ey, n2, den, false);
    s += `<text x="126" y="${ey + 5}" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">=</text>`;
    drawFrac(158, ey, '㉠', den, true);
    s += `<text x="190" y="${ey + 5}" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">=</text>`;
    drawBox(222, ey, '㉡');
    drawFrac(254, ey, '㉢', den, true);
  }

  s += `</svg>`;
  return s;
}

/**
 * drawUnitSubLinew416(input) : 1 - 진분수의 수직선과 아래 등식을 그린다.
 * 필드:
 *   - den: number (분모)
 *   - num: number (빼는 분자)
 *   - mode: 'six' | 'three' (빈칸 개수 형태)
 * 예시: { den: 7, num: 2, mode: 'six' }
 */
function drawUnitSubLinew416(input) {
  const den = input.den || 7;
  const num = input.num || 2;
  const rem = den - num;
  const mode = input.mode || 'six';
  const W = 335, H = 215;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const x0 = 25, x1 = 310, yLine = 72, span = x1 - x0;

  function drawBox(x, y, label, sz = 24) {
    const h = sz / 2;
    s += `<rect x="${x - h}" y="${y - h}" width="${sz}" height="${sz}" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${x}" y="${y + 5}" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${label}</text>`;
  }

  function drawFrac(x, y, n, d, boxN) {
    if (boxN) {
      drawBox(x, y - 14, n, 22);
    } else {
      s += `<text x="${x}" y="${y - 6}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${n}</text>`;
    }
    s += `<line x1="${x - 13}" y1="${y}" x2="${x + 13}" y2="${y}" stroke="#1B3A5B" stroke-width="1.5"/>`;
    s += `<text x="${x}" y="${y + 16}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${d}</text>`;
  }

  // Top arc (0 to 1)
  const midTop = (x0 + x1) / 2;
  s += `<path d="M ${x0} ${yLine} Q ${midTop} ${yLine - 34} ${x1} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,2"/>`;
  drawFrac(midTop, 28, '㉠', den, true);

  // Number line
  s += `<line x1="${x0}" y1="${yLine}" x2="${x1}" y2="${yLine}" stroke="#1B3A5B" stroke-width="1.8"/>`;
  for (let i = 0; i <= den; i++) {
    const tx = x0 + (span * i) / den;
    const th = i === 0 || i === den ? 7 : 4;
    s += `<line x1="${tx.toFixed(1)}" y1="${yLine - th}" x2="${tx.toFixed(1)}" y2="${yLine + th}" stroke="#1B3A5B" stroke-width="1.5"/>`;
  }
  s += `<text x="${x0}" y="${yLine + 22}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">0</text>`;
  s += `<text x="${x1}" y="${yLine + 22}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">1</text>`;

  // Bottom arcs
  const xSplit = x0 + (span * rem) / den;
  const midLeft = (x0 + xSplit) / 2;
  const midRight = (xSplit + x1) / 2;

  if (mode === 'six') {
    s += `<path d="M ${x0} ${yLine} Q ${midLeft.toFixed(1)} ${yLine + 28} ${xSplit.toFixed(1)} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>`;
    drawFrac(midLeft, yLine + 40, '㉡', den, true);
    s += `<path d="M ${x1} ${yLine} Q ${midRight.toFixed(1)} ${yLine + 28} ${xSplit.toFixed(1)} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.5"/>`;
    s += `<polygon points="${xSplit.toFixed(1)},${yLine} ${(xSplit + 6).toFixed(1)},${yLine + 2} ${(xSplit + 3).toFixed(1)},${yLine + 7}" fill="#ED764B"/>`;
    drawFrac(midRight, yLine + 40, '㉢', den, true);

    const ey = 178;
    s += `<text x="22" y="${ey + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">1 −</text>`;
    drawFrac(50, ey, num, den, false);
    s += `<text x="73" y="${ey + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">=</text>`;
    drawFrac(98, ey, '㉣', den, true);
    s += `<text x="122" y="${ey + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">−</text>`;
    drawFrac(145, ey, num, den, false);
    s += `<text x="169" y="${ey + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">=</text>`;
    drawBox(202, ey - 14, '㉤', 22);
    s += `<text x="232" y="${ey - 8}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">− ${num}</text>`;
    s += `<line x1="186" y1="${ey}" x2="248" y2="${ey}" stroke="#1B3A5B" stroke-width="1.5"/>`;
    s += `<text x="217" y="${ey + 16}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${den}</text>`;
    s += `<text x="266" y="${ey + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">=</text>`;
    drawFrac(295, ey, '㉥', den, true);
  } else {
    s += `<path d="M ${x1} ${yLine} Q ${midRight.toFixed(1)} ${yLine + 28} ${xSplit.toFixed(1)} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,2"/>`;
    drawFrac(midRight, yLine + 36, num, den, false);

    const ey = 175;
    s += `<text x="58" y="${ey + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">1 −</text>`;
    drawFrac(90, ey, num, den, false);
    s += `<text x="120" y="${ey + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">=</text>`;
    drawFrac(152, ey, '㉡', den, true);
    s += `<text x="182" y="${ey + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">−</text>`;
    drawFrac(212, ey, num, den, false);
    s += `<text x="242" y="${ey + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">=</text>`;
    drawFrac(274, ey, '㉢', den, true);
  }

  s += `</svg>`;
  return s;
}

/**
 * drawMixedAddLinew416(input) : 대분수 + 진분수의 수직선과 아래 세 줄 풀이 식을 그린다.
 * 필드:
 *   - den: number (분모)
 *   - w1: number, n1: number (앞 대분수)
 *   - n2: number (뒤 진분수 분자)
 * 예시: { den: 5, w1: 1, n1: 3, n2: 4 }
 */
function drawMixedAddLinew416(input) {
  const den = input.den || 5;
  const w1 = input.w1 || 1;
  const n1 = input.n1 || 3;
  const n2 = input.n2 || 4;
  const max = 3;
  const W = 335, H = 225;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const x0 = 20, x1 = 315, yLine = 54, span = x1 - x0;
  const totalTicks = max * den;

  function drawBox(x, y, label, sz = 22) {
    const h = sz / 2;
    s += `<rect x="${x - h}" y="${y - h}" width="${sz}" height="${sz}" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${x}" y="${y + 5}" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${label}</text>`;
  }

  function drawFrac(x, y, n, d, boxN) {
    if (boxN) {
      drawBox(x, y - 14, n, 22);
    } else {
      s += `<text x="${x}" y="${y - 6}" font-family="sans-serif" font-size="14" fill="#1B3A5B" text-anchor="middle">${n}</text>`;
    }
    s += `<line x1="${x - 12}" y1="${y}" x2="${x + 12}" y2="${y}" stroke="#1B3A5B" stroke-width="1.5"/>`;
    s += `<text x="${x}" y="${y + 15}" font-family="sans-serif" font-size="14" fill="#1B3A5B" text-anchor="middle">${d}</text>`;
  }

  function drawMixed(x, y, w, n, d, boxW, boxN) {
    if (boxW) {
      drawBox(x - 16, y, w, 22);
    } else {
      s += `<text x="${x - 13}" y="${y + 5}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${w}</text>`;
    }
    drawFrac(x + 6, y, n, d, boxN);
  }

  const p1 = w1 * den + n1;
  const p2 = p1 + n2;
  const xp0 = x0;
  const xp1 = x0 + (span * p1) / totalTicks;
  const xp2 = x0 + (span * p2) / totalTicks;

  // Arcs on number line
  const mid1 = (xp0 + xp1) / 2;
  const mid2 = (xp1 + xp2) / 2;
  s += `<path d="M ${xp0} ${yLine} Q ${mid1.toFixed(1)} ${yLine - 28} ${xp1.toFixed(1)} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>`;
  drawMixed(mid1, yLine - 26, w1, n1, den, false, false);
  s += `<path d="M ${xp1.toFixed(1)} ${yLine} Q ${mid2.toFixed(1)} ${yLine - 28} ${xp2.toFixed(1)} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,2"/>`;
  drawFrac(mid2, yLine - 26, n2, den, false);

  // Number line
  s += `<line x1="${x0}" y1="${yLine}" x2="${x1}" y2="${yLine}" stroke="#1B3A5B" stroke-width="1.8"/>`;
  for (let i = 0; i <= totalTicks; i++) {
    const tx = x0 + (span * i) / totalTicks;
    const isMajor = i % den === 0;
    const th = isMajor ? 7 : 4;
    s += `<line x1="${tx.toFixed(1)}" y1="${yLine - th}" x2="${tx.toFixed(1)}" y2="${yLine + th}" stroke="#1B3A5B" stroke-width="1.5"/>`;
    if (isMajor) {
      s += `<text x="${tx.toFixed(1)}" y="${yLine + 22}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${i / den}</text>`;
    }
  }

  // Equations below
  const ey1 = 118, ey2 = 188;
  drawMixed(38, ey1, w1, n1, den, false, false);
  s += `<text x="66" y="${ey1 + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">+</text>`;
  drawFrac(90, ey1, n2, den, false);
  s += `<text x="115" y="${ey1 + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">=</text>`;
  drawMixed(145, ey1, w1, n1, den, false, false);
  s += `<text x="174" y="${ey1 + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">+</text>`;
  drawFrac(200, ey1, '㉠', den, true);
  s += `<text x="226" y="${ey1 + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">+</text>`;
  drawFrac(252, ey1, '㉡', den, true);

  // Bracket joining 1 n1/den and [㉠]/den down to 2
  const bx1 = 148, bx2 = 200, byTop = ey1 + 20, byMid = ey1 + 30;
  s += `<path d="M ${bx1} ${byTop} L ${bx1} ${byMid} L ${bx2} ${byMid} L ${bx2} ${byTop}" fill="none" stroke="#176E5C" stroke-width="1.3"/>`;
  s += `<line x1="${(bx1 + bx2) / 2}" y1="${byMid}" x2="${(bx1 + bx2) / 2}" y2="${ey2 - 12}" stroke="#176E5C" stroke-width="1.3"/>`;
  s += `<polygon points="${(bx1 + bx2) / 2},${ey2 - 10} ${(bx1 + bx2) / 2 - 3},${ey2 - 16} ${(bx1 + bx2) / 2 + 3},${ey2 - 16}" fill="#176E5C"/>`;

  s += `<text x="155" y="${ey2 + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">= ${w1 + 1} +</text>`;
  drawFrac(200, ey2, '㉢', den, true);
  s += `<text x="228" y="${ey2 + 5}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">=</text>`;
  drawMixed(266, ey2, '㉣', '㉤', den, true, true);

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawUnitOneTablew416: function (input) { return drawUnitOneTablew416(input); },
  drawPolyAddw416: function (input) { return drawPolyAddw416(input); },
  drawUnitSubLinew416: function (input) { return drawUnitSubLinew416(input); },
  drawMixedAddLinew416: function (input) { return drawMixedAddLinew416(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2, 3, 4, 5, 6) - 단계 3
  T.push({
    id: 'w41601',
    name: '합이 1이 되는 분수 표 채우기',
    pages: [1, 2, 3, 4, 5, 6],
    level: 3,
    gen(R) {
      const d1 = R.int(3, 7);
      const a1 = R.int(1, d1 - 1);
      const b1 = d1 - a1;

      const d2 = R.int(8, 12);
      const a2 = R.int(1, d2 - 1);
      const b2 = d2 - a2;
      const blankLeft2 = R.int(0, 1) === 0;

      const d3 = R.int(13, 21);
      const a3 = R.int(1, Math.floor(d3 / 3));
      const c3 = R.int(1, Math.floor(d3 / 3));
      const b3 = d3 - a3 - c3;

      const ans1 = `\\frac{${b2}}{${d2}}`;
      const ans2 = `\\frac{${b3}}{${d3}}`;
      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;

      const w1List = [
        `\\frac{${Math.max(1, b2 - 1)}}{${d2}}`,
        `\\frac{${Math.min(d2 - 1, b2 + 1)}}{${d2}}`,
        `\\frac{${a2}}{${d2}}`
      ];
      const w2List = [
        `\\frac{${Math.max(1, b3 - 1)}}{${d3}}`,
        `\\frac{${Math.min(d3 - 1, b3 + 1)}}{${d3}}`,
        `\\frac{${a3 + c3}}{${d3}}`
      ];

      const wrongs = [];
      for (const x of w1List) {
        for (const y of w2List) {
          const s = `㉠ $${x}$, ㉡ $${y}$`;
          if (s !== correct) wrongs.push(s);
        }
      }
      wrongs.push(`㉠ $${ans2}$, ㉡ $${ans1}$`);

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '표의 각 줄에 있는 분수의 합이 $1$이 되도록 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawUnitOneTablew416',
          input: {
            rows: [
              { cells: [{ n: a1, d: d1 }, { n: b1, d: d1 }] },
              { cells: blankLeft2 ? ['㉠', { n: a2, d: d2 }] : [{ n: a2, d: d2 }, '㉠'] },
              { cells: [{ n: a3, d: d3 }, '㉡', { n: c3, d: d3 }] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1 - \\frac{${a2}}{${d2}} = \\frac{${b2}}{${d2}}$이므로 ㉠은 $\\frac{${b2}}{${d2}}$이고, $1 - \\frac{${a3}}{${d3}} - \\frac{${c3}}{${d3}} = \\frac{${b3}}{${d3}}$이므로 ㉡은 $\\frac{${b3}}{${d3}}$이다.`
      };
    }
  });

  // 묶음 2 (번호 7, 8) - 단계 3
  T.push({
    id: 'w41602',
    name: '진분수의 덧셈 계산 결과 찾기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const den = R.int(5, 13);
      const a = R.int(2, den - 1);
      const b = R.int(den - a + 1, den - 1);
      const sum = a + b;
      const w = Math.floor(sum / den);
      const r = sum % den;

      const correct = `$${w}\\frac{${r}}{${den}}$`;
      const wrongs = [
        `$\\frac{${sum}}{${den * 2}}$`,
        `$${w}\\frac{${Math.min(den - 1, r + 1)}}{${den}}$`,
        `$${w}\\frac{${Math.max(1, r - 1)}}{${den}}$`,
        `$\\frac{${Math.max(1, Math.abs(a - b))}}{${den}}$`,
        `$${w + 1}\\frac{${r}}{${den}}$`,
        `$1\\frac{${Math.min(den - 1, r + 2)}}{${den}}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식을 계산한 값으로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE134H',
          input: {
            mode: 'lines',
            lines: [`F(${a},${den}) + F(${b},${den})`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${a}}{${den}} + \\frac{${b}}{${den}} = \\frac{${sum}}{${den}} = ${w}\\frac{${r}}{${den}}$이다.`
      };
    }
  });

  // 묶음 3 (번호 9, 10) - 단계 3
  T.push({
    id: 'w41603',
    name: '도형 그림을 보고 진분수의 덧셈하기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const configs = [
        { shape: 'circle', den: 3 },
        { shape: 'circle', den: 4 },
        { shape: 'square', den: 4 },
        { shape: 'pentagon', den: 5 },
        { shape: 'circle', den: 5 },
        { shape: 'hexagon', den: 6 },
        { shape: 'circle', den: 6 },
        { shape: 'circle', den: 7 },
        { shape: 'circle', den: 8 }
      ];
      const cfg = R.pick(configs);
      const den = cfg.den;
      const n1 = R.int(2, den - 1);
      const n2 = R.int(den - n1 + 1, den - 1);
      const sum = n1 + n2;
      const w = 1;
      const rem = sum - den;
      const mode = R.pick(['direct', 'improper']);

      if (mode === 'direct') {
        const correct = `㉠ $${w}$, ㉡ $${rem}$`;
        const wrongs = [
          `㉠ $${w}$, ㉡ $${sum}$`,
          `㉠ $${w}$, ㉡ $${Math.min(den - 1, rem + 1)}$`,
          `㉠ $${w}$, ㉡ $${Math.max(1, rem - 1)}$`,
          `㉠ $2$, ㉡ $${rem}$`,
          `㉠ $2$, ㉡ $${sum}$`,
          `㉠ $${rem}$, ㉡ $${w}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawPolyAddw416',
            input: { shape: cfg.shape, den, n1, n2, mode: 'direct' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${n1}}{${den}} + \\frac{${n2}}{${den}} = \\frac{${sum}}{${den}} = 1\\frac{${rem}}{${den}}$이므로 ㉠은 $1$, ㉡은 $${rem}$이다.`
        };
      } else {
        const correct = `㉠ $${sum}$, ㉡ $${w}$, ㉢ $${rem}$`;
        const wrongs = [
          `㉠ $${sum}$, ㉡ $${w}$, ㉢ $${Math.min(den - 1, rem + 1)}$`,
          `㉠ $${sum - 1}$, ㉡ $${w}$, ㉢ $${rem}$`,
          `㉠ $${sum + 1}$, ㉡ $${w}$, ㉢ $${rem}$`,
          `㉠ $${sum}$, ㉡ $2$, ㉢ $${rem}$`,
          `㉠ $${rem}$, ㉡ $${w}$, ㉢ $${sum}$`,
          `㉠ $${sum}$, ㉡ $${w}$, ㉢ $${Math.max(1, rem - 1)}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawPolyAddw416',
            input: { shape: cfg.shape, den, n1, n2, mode: 'improper' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${n1}}{${den}} + \\frac{${n2}}{${den}} = \\frac{${sum}}{${den}} = 1\\frac{${rem}}{${den}}$이므로 ㉠은 $${sum}$, ㉡은 $1$, ㉢은 $${rem}$이다.`
        };
      }
    }
  });

  // 묶음 4, 5, 11 (번호 11, 12, 13, 14, 15, 16, 17, 28) - 단계 1
  T.push({
    id: 'w41604',
    name: '합이나 차가 진분수인 분수의 덧셈과 뺄셈',
    pages: [11, 12, 13, 14, 15, 16, 17, 28],
    level: 1,
    gen(R) {
      const den = R.int(5, 15);
      const isAdd = R.int(0, 1) === 0;
      let a, b, res, op;
      if (isAdd) {
        a = R.int(1, den - 2);
        b = R.int(1, den - 1 - a);
        res = a + b;
        op = '+';
      } else {
        a = R.int(2, den - 1);
        b = R.int(1, a - 1);
        res = a - b;
        op = '-';
      }

      const correct = `$\\frac{${res}}{${den}}$`;
      const wrongs = [
        `$\\frac{${res}}{${den * 2}}$`,
        `$\\frac{${Math.min(den - 1, res + 1)}}{${den}}$`,
        `$\\frac{${Math.max(1, res - 1)}}{${den}}$`,
        `$\\frac{${Math.min(den + 3, res + 2)}}{${den}}$`,
        `$\\frac{${a + b}}{${den * 2}}$`,
        `$1\\frac{${res}}{${den}}$`
      ];
      if (!isAdd && a + b < den) wrongs.unshift(`$\\frac{${a + b}}{${den}}$`);
      if (isAdd && a !== b) wrongs.unshift(`$\\frac{${Math.abs(a - b)}}{${den}}$`);

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값으로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE134H',
          input: {
            mode: 'lines',
            lines: [`F(${a},${den}) ${op} F(${b},${den})`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${a}}{${den}} ${op} \\frac{${b}}{${den}} = \\frac{${a} ${op} ${b}}{${den}} = \\frac{${res}}{${den}}$이다.`
      };
    }
  });

  // 묶음 6 (번호 18, 19) - 단계 2
  T.push({
    id: 'w41605',
    name: '합이 대분수가 되는 진분수의 덧셈',
    pages: [18, 19],
    level: 2,
    gen(R) {
      const den = R.int(4, 12);
      const a = R.int(2, den - 1);
      const b = R.int(den - a + 1, den - 1);
      const sum = a + b;
      const rem = sum - den;

      const correct = `$1\\frac{${rem}}{${den}}$`;
      const wrongs = [
        `$\\frac{${sum}}{${den * 2}}$`,
        `$1\\frac{${Math.min(den - 1, rem + 1)}}{${den}}$`,
        `$1\\frac{${Math.max(1, rem - 1)}}{${den}}$`,
        `$2\\frac{${rem}}{${den}}$`,
        `$\\frac{${rem}}{${den}}$`,
        `$1\\frac{${Math.min(den - 1, rem + 2)}}{${den}}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값으로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE134H',
          input: {
            mode: 'lines',
            lines: [`F(${a},${den}) + F(${b},${den})`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${a}}{${den}} + \\frac{${b}}{${den}} = \\frac{${sum}}{${den}} = 1\\frac{${rem}}{${den}}$이다.`
      };
    }
  });

  // 묶음 7 (번호 20, 21) - 단계 3
  T.push({
    id: 'w41606',
    name: '진분수의 덧셈과 대분수의 크기 비교',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const den = R.int(5, 13);
      const a = R.int(2, den - 1);
      const b = R.int(den - a + 1, den + 3);
      const sum1 = a + b;

      const diff = R.pick([-3, -2, -1, 0, 1, 2, 3]);
      let sum2 = sum1 + diff;
      if (sum2 <= den || sum2 % den === 0) sum2 = sum1 + 1;
      if (sum2 % den === 0) sum2 += 1;

      const w = Math.floor(sum2 / den);
      const r = sum2 % den;
      const swap = R.int(0, 1) === 0;

      const leftTex = swap ? `${w}\\frac{${r}}{${den}}` : `\\frac{${a}}{${den}} + \\frac{${b}}{${den}}`;
      const rightTex = swap ? `\\frac{${a}}{${den}} + \\frac{${b}}{${den}}` : `${w}\\frac{${r}}{${den}}`;
      const leftFig = swap ? `${w} F(${r},${den})` : `F(${a},${den}) + F(${b},${den})`;
      const rightFig = swap ? `F(${a},${den}) + F(${b},${den})` : `${w} F(${r},${den})`;

      const vLeft = swap ? sum2 : sum1;
      const vRight = swap ? sum1 : sum2;
      const sign = vLeft > vRight ? '>' : vLeft < vRight ? '<' : '=';

      const correct = `$${leftTex} ${sign} ${rightTex}$`;
      const otherSigns = ['>', '=', '<'].filter(s => s !== sign);

      const altW = w + 1;
      const altLeft1 = swap ? `${altW}\\frac{${r}}{${den}}` : `\\frac{${a}}{${den}} + \\frac{${b}}{${den}}`;
      const altRight1 = swap ? `\\frac{${a}}{${den}} + \\frac{${b}}{${den}}` : `${altW}\\frac{${r}}{${den}}`;
      const altSign1 = swap ? '<' : '>';

      const altR = r === 1 ? 2 : r - 1;
      const altLeft2 = swap ? `${w}\\frac{${altR}}{${den}}` : `\\frac{${a}}{${den}} + \\frac{${b}}{${den}}`;
      const altRight2 = swap ? `\\frac{${a}}{${den}} + \\frac{${b}}{${den}}` : `${w}\\frac{${altR}}{${den}}`;
      const vAlt2L = swap ? w * den + altR : sum1;
      const vAlt2R = swap ? sum1 : w * den + altR;
      const wrongSign2 = vAlt2L >= vAlt2R ? '<' : '>';

      const wrongs = [
        `$${leftTex} ${otherSigns[0]} ${rightTex}$`,
        `$${leftTex} ${otherSigns[1]} ${rightTex}$`,
        `$${altLeft1} ${altSign1} ${altRight1}$`,
        `$${altLeft1} = ${altRight1}$`,
        `$${altLeft2} ${wrongSign2} ${altRight2}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE134H',
          input: {
            mode: 'lines',
            lines: [`${leftFig} (O) ${rightFig}`],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${a}}{${den}} + \\frac{${b}}{${den}} = \\frac{${sum1}}{${den}}$이고, $${w}\\frac{${r}}{${den}} = \\frac{${sum2}}{${den}}$이므로 $${leftTex} ${sign} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 8 (번호 22, 23) - 단계 4
  T.push({
    id: 'w41607',
    name: '진분수의 덧셈 문장제',
    pages: [22, 23],
    level: 4,
    gen(R) {
      const den = R.int(5, 13);
      const a = R.int(2, den - 1);
      const b = R.int(den - a + 1, den - 1);
      const sum = a + b;
      const rem = sum - den;

      const scenario = R.pick(['ribbon', 'walk', 'paint']);
      let question, figure;
      if (scenario === 'ribbon') {
        const name = R.pick(['준희', '민서', '지호', '하은', '도윤']);
        const color1 = R.pick(['파랑', '초록', '주황', '보라']);
        const color2 = R.pick(['분홍', '갈색']);
        question = `${name}${H.josa(name, '은는')} 선물을 포장하는 데 체크무늬 리본 $\\frac{${a}}{${den}}\\text{ m}$와 줄무늬 리본 $\\frac{${b}}{${den}}\\text{ m}$를 사용했습니다. ${name}${H.josa(name, '이가')} 사용한 리본은 모두 몇 $\\text{m}$인지 고르세요.`;
        figure = {
          tool: 'drawFracVisualE133H',
          input: {
            mode: 'woodBars',
            items: [
              { label: `F(${a},${den}) m`, ratio: Number((a / den).toFixed(2)), color: color1 },
              { label: `F(${b},${den}) m`, ratio: Number((b / den).toFixed(2)), color: color2 }
            ]
          }
        };
      } else if (scenario === 'walk') {
        const pairs = [['유미', '석호'], ['서준', '하린'], ['지민', '현우'], ['수아', '태민']];
        const [p1, p2] = R.pick(pairs);
        const places = R.pick([['집', '공원', '도서관'], ['학교', '우체국', '박물관'], ['집', '문구점', '놀이터']]);
        question = `${p1}${H.josa(p1, '은는')} ${places[0]}에서 ${places[1]}까지 $\\frac{${a}}{${den}}\\text{ km}$를 걸었고, ${p2}${H.josa(p2, '은는')} ${places[1]}에서 ${places[2]}까지 $\\frac{${b}}{${den}}\\text{ km}$를 걸었습니다. 두 사람이 걸은 거리는 모두 몇 $\\text{km}$인지 고르세요.`;
        figure = {
          tool: 'drawFracSceneE132H',
          input: {
            mode: 'mapLine',
            places,
            dists: [`F(${a},${den}) km`, `F(${b},${den}) km`]
          }
        };
      } else {
        const name = R.pick(['다은', '시우', '예은', '건우']);
        question = `${name}${H.josa(name, '은는')} 벽을 칠하는 데 오전에 페인트 $\\frac{${a}}{${den}}\\text{ L}$를 사용하고, 오후에 $\\frac{${b}}{${den}}\\text{ L}$를 사용했습니다. 사용한 페인트는 모두 몇 $\\text{L}$인지 고르세요.`;
        figure = {
          tool: 'drawFracVisualE133H',
          input: {
            mode: 'woodBars',
            items: [
              { label: `F(${a},${den}) L`, ratio: Number((a / den).toFixed(2)), color: '파랑' },
              { label: `F(${b},${den}) L`, ratio: Number((b / den).toFixed(2)), color: '주황' }
            ]
          }
        };
      }

      const correct = `$1\\frac{${rem}}{${den}}$`;
      const wrongs = [
        `$\\frac{${sum}}{${den * 2}}$`,
        `$1\\frac{${Math.min(den - 1, rem + 1)}}{${den}}$`,
        `$1\\frac{${Math.max(1, rem - 1)}}{${den}}$`,
        `$2\\frac{${rem}}{${den}}$`,
        `$\\frac{${Math.max(1, Math.abs(a - b))}}{${den}}$`,
        `$1\\frac{${Math.min(den - 1, rem + 2)}}{${den}}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${a}}{${den}} + \\frac{${b}}{${den}} = \\frac{${sum}}{${den}} = 1\\frac{${rem}}{${den}}$이다.`
      };
    }
  });

  // 묶음 9 (번호 24, 25) - 단계 4
  T.push({
    id: 'w41608',
    name: '분모가 같은 진분수의 덧셈 원리 설명하기',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const name = R.pick(['세진', '윤호', '민아', '지아', '현우', '서연']);
      const den = R.int(5, 15);
      const a = R.int(2, den - 2);
      const b = R.int(1, den - 1 - a);
      const sum = a + b;
      const den2 = den * 2;

      const fSum = `\\frac{${sum}}{${den}}`;
      const fWrong = `\\frac{${sum}}{${den2}}`;
      const josaWrong = H.josa(fWrong, '이가');

      const correct = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${sum}$, ㉣ $${fSum}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${sum}$, ㉣ $${fWrong}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${den}$, ㉣ $${fSum}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${sum}$, ㉣ $${fWrong}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${Math.abs(a - b) || 1}$, ㉣ $\\frac{${Math.abs(a - b) || 1}}{${den}}$`,
        `㉠ $${den}$, ㉡ $${den}$, ㉢ $${den2}$, ㉣ $${fWrong}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${name}이의 질문에 대한 답에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracExplainE133H',
          input: {
            mode: 'kidAndBox',
            name,
            speech: [
              '분수를 더할 때 왜 분모는 그대로 둘까?',
              `F(${a},${den}) + F(${b},${den})은 F(${sum},${den2})${josaWrong} 아닐까?`
            ],
            lines: [
              `F(${a},${den})은 F(1,${den})이 [㉠]개, F(${b},${den})은 F(1,${den})이 [㉡]개이므로`,
              `F(${a},${den}) + F(${b},${den})은 F(1,${den})이 [㉢]개가 되어 [㉣]입니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{1}{${den}}$이 $${a}$개와 $${b}$개이면 모두 $${a} + ${b} = ${sum}$개이므로 $\\frac{${sum}}{${den}}$이다.`
      };
    }
  });

  // 묶음 10 - 유형 A (번호 26) - 단계 4
  T.push({
    id: 'w41609',
    name: '수직선을 이용하여 1 − 진분수 계산하기 (1)',
    pages: [26],
    level: 4,
    gen(R) {
      const den = R.int(4, 12);
      const num = R.int(1, den - 1);
      const rem = den - num;

      const correct = `㉠ $${den}$, ㉡ $${rem}$, ㉢ $${num}$, ㉣ $${den}$, ㉤ $${den}$, ㉥ $${rem}$`;
      const wrongs = [
        `㉠ $${den}$, ㉡ $${num}$, ㉢ $${rem}$, ㉣ $${den}$, ㉤ $${den}$, ㉥ $${rem}$`,
        `㉠ $${den}$, ㉡ $${rem}$, ㉢ $${num}$, ㉣ $${den}$, ㉤ $${den}$, ㉥ $${num}$`,
        `㉠ $${rem}$, ㉡ $${rem}$, ㉢ $${num}$, ㉣ $${rem}$, ㉤ $${rem}$, ㉥ $${num}$`,
        `㉠ $${den}$, ㉡ $${rem + 1}$, ㉢ $${num}$, ㉣ $${den}$, ㉤ $${den}$, ㉥ $${rem + 1}$`,
        `㉠ $${den}$, ㉡ $${rem}$, ㉢ $${num}$, ㉣ $${num}$, ㉤ $${den}$, ㉥ $${rem}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: `수직선을 보고 $1 - \\frac{${num}}{${den}}$을 계산하는 과정에서 ㉠~㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawUnitSubLinew416',
          input: { den, num, mode: 'six' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1 = \\frac{${den}}{${den}}$이므로 $1 - \\frac{${num}}{${den}} = \\frac{${den}}{${den}} - \\frac{${num}}{${den}} = \\frac{${den} - ${num}}{${den}} = \\frac{${rem}}{${den}}$이다.`
      };
    }
  });

  // 묶음 10 - 유형 B (번호 27) - 단계 4
  T.push({
    id: 'w41610',
    name: '수직선을 이용하여 1 − 진분수 계산하기 (2)',
    pages: [27],
    level: 4,
    gen(R) {
      const den = R.int(4, 13);
      const num = R.int(1, den - 1);
      const rem = den - num;

      const correct = `㉠ $${den}$, ㉡ $${den}$, ㉢ $${rem}$`;
      const wrongs = [
        `㉠ $${den}$, ㉡ $${den}$, ㉢ $${num}$`,
        `㉠ $${den}$, ㉡ $${rem}$, ㉢ $${rem}$`,
        `㉠ $${rem}$, ㉡ $${den}$, ㉢ $${rem}$`,
        `㉠ $${den}$, ㉡ $${den}$, ㉢ $${Math.min(den - 1, rem + 1)}$`,
        `㉠ $${den}$, ㉡ $${num}$, ㉢ $${rem}$`,
        `㉠ $${num}$, ㉡ $${num}$, ㉢ $${rem}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawUnitSubLinew416',
          input: { den, num, mode: 'three' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1 = \\frac{${den}}{${den}}$이므로 $1 - \\frac{${num}}{${den}} = \\frac{${den}}{${den}} - \\frac{${num}}{${den}} = \\frac{${rem}}{${den}}$이다. 따라서 ㉠은 $${den}$, ㉡은 $${den}$, ㉢은 $${rem}$이다.`
      };
    }
  });

  // 묶음 12 (번호 29, 30) - 단계 2
  T.push({
    id: 'w41611',
    name: '1에서 진분수 빼기',
    pages: [29, 30],
    level: 2,
    gen(R) {
      const den = R.int(3, 15);
      const num = R.int(1, den - 1);
      const rem = den - num;

      const correct = `$\\frac{${rem}}{${den}}$`;
      const wrongs = [
        `$\\frac{${num}}{${den}}$`,
        `$1\\frac{${rem}}{${den}}$`,
        `$1\\frac{${num}}{${den}}$`,
        `$\\frac{${Math.max(1, num - 1)}}{${den}}$`,
        `$\\frac{${Math.min(den - 1, rem + 1)}}{${den}}$`,
        `$\\frac{1}{${den}}$`,
        `$2\\frac{${rem}}{${den}}$`,
        `$\\frac{${rem}}{${den + 1}}$`,
        `$\\frac{${rem}}{${den + 2}}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값으로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE134H',
          input: {
            mode: 'lines',
            lines: [`1 - F(${num},${den})`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1 = \\frac{${den}}{${den}}$이므로 $1 - \\frac{${num}}{${den}} = \\frac{${den}}{${den}} - \\frac{${num}}{${den}} = \\frac{${rem}}{${den}}$이다.`
      };
    }
  });

  // 묶음 13 (번호 31, 32) - 단계 3
  T.push({
    id: 'w41612',
    name: '자연수에서 진분수 빼기 (화살표 연산)',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const n = R.int(2, 6);
      const den = R.int(5, 15);
      const num = R.int(1, den - 1);
      const rem = den - num;
      const w = n - 1;

      const correct = `$${w}\\frac{${rem}}{${den}}$`;
      const wrongs = [
        `$${n}\\frac{${rem}}{${den}}$`,
        `$${w}\\frac{${num}}{${den}}$`,
        `$${n}\\frac{${num}}{${den}}$`,
        `$\\frac{${rem}}{${den}}$`,
        `$${Math.max(1, w - 1)}\\frac{${rem}}{${den}}$`,
        `$${w}\\frac{${Math.max(1, num - 1)}}{${den}}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracDiagramE135H',
          input: {
            mode: 'flow',
            left: `${n}`,
            op: `-${num}/${den}`,
            right: ''
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n} - \\frac{${num}}{${den}} = ${w}\\frac{${den}}{${den}} - \\frac{${num}}{${den}} = ${w}\\frac{${rem}}{${den}}$이다.`
      };
    }
  });

  // 묶음 14 (번호 33, 34) - 단계 4
  T.push({
    id: 'w41613',
    name: '1 − 진분수의 계산 결과 크기 비교',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const d1 = R.int(7, 25);
      const d2 = d1 + R.int(1, 4);
      const a1 = R.int(2, d1 - 2);
      const a2 = R.int(a1 + 1, d1 - 1);
      const a3 = d2 - 1;

      const exprs = [
        { tex: `1 - \\frac{${a1}}{${d1}}`, fig: `1 - F(${a1},${d1})`, val: (d1 - a1) / d1 },
        { tex: `1 - \\frac{${a2}}{${d1}}`, fig: `1 - F(${a2},${d1})`, val: (d1 - a2) / d1 },
        { tex: `1 - \\frac{${a3}}{${d2}}`, fig: `1 - F(${a3},${d2})`, val: 1 / d2 }
      ];
      const shuffled = R.shuffle(exprs);
      const labels = ['가', '나', '다'];
      const items = shuffled.map((e, i) => `${labels[i]}. ${e.fig}`);

      let maxIdx = 0;
      for (let i = 1; i < 3; i++) {
        if (shuffled[i].val > shuffled[maxIdx].val) maxIdx = i;
      }

      const order = shuffled.map((e, i) => i).sort((i, j) => shuffled[j].val - shuffled[i].val).map(i => labels[i]).join(', ');
      const perms = ['가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'];
      const ch = H.choices(R, order, R.shuffle(perms.filter(x => x !== order)));
      return {
        question: '계산 결과가 큰 것부터 차례로 기호를 쓴 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE131H',
          input: {
            mode: 'list',
            boxed: true,
            cols: 3,
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1$에서 빼는 분수가 작을수록 계산 결과가 크다. 세 식을 계산하면 각각 $\\frac{${d1 - a1}}{${d1}}$, $\\frac{${d1 - a2}}{${d1}}$, $\\frac{1}{${d2}}$이므로 계산 결과가 큰 것부터 차례로 쓰면 ${order}이다.`
      };
    }
  });

  // 묶음 15 (번호 35, 36) - 단계 4
  T.push({
    id: 'w41614',
    name: '누가 전체의 얼마만큼 더 많이 했는지 구하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const den = R.int(5, 16);
      const a = R.int(1, den - 2);
      const b = R.int(a + 1, den - 1);
      const swap = R.int(0, 1) === 0;
      const n1 = swap ? b : a;
      const n2 = swap ? a : b;

      const pairs = [
        ['지석', '현아'],
        ['준기', '소라'],
        ['서준', '하은'],
        ['도윤', '지우'],
        ['민준', '서연']
      ];
      const [p1, p2] = R.pick(pairs);
      const winner = n1 > n2 ? p1 : p2;
      const loser = n1 > n2 ? p2 : p1;
      const diff = Math.abs(n1 - n2);
      const sum = n1 + n2;

      const kind = R.pick(['book', 'juice']);
      const t1 = H.josa(p1, '이가') === '이' ? p1 + '이' : p1;
      const t2 = H.josa(p2, '이가') === '이' ? p2 + '이' : p2;
      const question = kind === 'book'
        ? `과학책을 ${t1}는 전체의 $\\frac{${n1}}{${den}}$만큼 읽었고, ${t2}는 전체의 $\\frac{${n2}}{${den}}$만큼 읽었습니다. 누가 전체의 얼마만큼 더 많이 읽었는지 바르게 짝 지은 것을 고르세요.`
        : `같은 양의 주스를 ${t1}는 전체의 $\\frac{${n1}}{${den}}$만큼 마셨고, ${t2}는 전체의 $\\frac{${n2}}{${den}}$만큼 마셨습니다. 두 사람 중 누가 더 많이 마셨는지와, 더 많이 마신 양이 전체의 얼마인지 바르게 짝 지은 것을 고르세요.`;

      const c1 = R.pick(['파랑', '보라', '초록']);
      const c2 = R.pick(['주황', '분홍']);

      const correct = `${winner}, $\\frac{${diff}}{${den}}$`;
      const altDiff = diff === 1 ? 2 : diff - 1;
      const wrongs = [
        `${loser}, $\\frac{${diff}}{${den}}$`,
        `${winner}, $\\frac{${sum}}{${den}}$`,
        `${loser}, $\\frac{${sum}}{${den}}$`,
        `${winner}, $\\frac{${altDiff}}{${den}}$`,
        `${loser}, $\\frac{${altDiff}}{${den}}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure: {
          tool: 'drawFracModelE134H',
          input: {
            mode: 'bars',
            bars: [
              { label: p1, parts: den, shaded: n1, color: c1, unitLabel: ' ' },
              { label: p2, parts: den, shaded: n2, color: c2, unitLabel: ' ' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${Math.max(n1, n2)}}{${den}} > \\frac{${Math.min(n1, n2)}}{${den}}$이므로 ${winner}${H.josa(winner, '이가')} $\\frac{${Math.max(n1, n2)}}{${den}} - \\frac{${Math.min(n1, n2)}}{${den}} = \\frac{${diff}}{${den}}$만큼 더 많다.`
      };
    }
  });

  // 묶음 16 (번호 37, 38) - 단계 4
  T.push({
    id: 'w41615',
    name: '잘못된 풀이를 보고 1 − 진분수 바르게 계산하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const name = R.pick(['민주', '지훈', '수빈', '태윤', '예린']);
      const den = R.int(5, 16);
      const num = R.int(2, den - 1);
      const wrongNum = num - 1;
      const rem = den - num;

      const fNum = `\\frac{${num}}{${den}}`;
      const fWrong = `\\frac{${wrongNum}}{${den}}`;
      const josaExpr = H.josa(fNum, '은는');
      const josaNum = H.josa(String(num), '을를');

      const correct = `$\\frac{${rem}}{${den}}$`;
      const wrongs = [
        `$${fWrong}$`,
        `$${fNum}$`,
        `$1\\frac{${rem}}{${den}}$`,
        `$\\frac{${Math.min(den - 1, rem + 1)}}{${den}}$`,
        `$\\frac{${Math.max(1, rem - 1)}}{${den}}$`,
        `$1\\frac{${wrongNum}}{${den}}$`,
        `$2\\frac{${rem}}{${den}}$`,
        `$\\frac{${rem}}{${den + 1}}$`,
        `$\\frac{${rem}}{${den + 2}}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${name}의 풀이와 설명을 보고 잘못된 부분을 찾아 $1 - \\frac{${num}}{${den}}$을 바르게 계산한 값을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE134H',
          input: {
            mode: 'lines',
            align: 'left',
            lines: [
              `[${name}의 풀이]`,
              `1 - F(${num},${den}) = F(${num}-1,${den}) = F(${wrongNum},${den})`,
              `[${name}의 설명]`,
              `1 - F(${num},${den})${josaExpr} 1에서 ${num}${josaNum} 뺄 수 없습니다.`,
              `${num}에서 1을 빼면 계산 결과는 F(${wrongNum},${den})입니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1$을 $\\frac{${den}}{${den}}$로 바꾸어 계산해야 하므로 $1 - \\frac{${num}}{${den}} = \\frac{${den}}{${den}} - \\frac{${num}}{${den}} = \\frac{${rem}}{${den}}$이다.`
      };
    }
  });

  // 묶음 17 (번호 39, 40) - 단계 3
  T.push({
    id: 'w41616',
    name: '수직선을 이용하여 대분수 + 진분수 계산하기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const den = R.int(4, 11);
      const w1 = 1;
      const n1 = R.int(2, den - 1);
      const n2 = R.int(den - n1 + 1, den - 1);

      const a = den - n1; // ㉠
      const b = n2 - a;   // ㉡, ㉢, ㉤
      const w2 = 2;       // ㉣

      const correct = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${b}$, ㉣ $${w2}$, ㉤ $${b}$`;
      const wrongs = [
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${a}$, ㉣ $${w2}$, ㉤ $${a}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${b}$, ㉣ $1$, ㉤ $${b}$`,
        `㉠ $${a}$, ㉡ $${n2}$, ㉢ $${n2}$, ㉣ $${w2}$, ㉤ $${n2}$`,
        `㉠ $${n1}$, ㉡ $${b}$, ㉢ $${b}$, ㉣ $${w2}$, ㉤ $${b}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${a}$, ㉣ $${w2}$, ㉤ $${a}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 ㉠~㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMixedAddLinew416',
          input: { den, w1, n1, n2 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\frac{${n1}}{${den}}$에 $\\frac{${a}}{${den}}$를 더하면 $2$가 되고, 남은 $\\frac{${b}}{${den}}$를 더하면 $2\\frac{${b}}{${den}}$이 된다.`
      };
    }
  });

  return {
    unit: 'w416',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w416',e)}}
