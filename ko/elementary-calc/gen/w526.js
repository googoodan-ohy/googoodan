// ---- w526
if(!CALLS['w526']){CALLS['w526']=1;try{
/**
 * drawClockFracw526(input)
 * 아날로그 시계(12시에서 지정한 분까지 점선 및 부채꼴 표시)와 아래쪽 분수 시간 -> 분 변환식을 그린다.
 * input: { minutes: 45, num: 3, den: 4, blank: '□' }
 */
function drawClockFracw526(input) {
  const min = input.minutes || 45;
  const num = input.num || 3;
  const den = input.den || 4;
  const blank = input.blank || '□';
  const W = 240, H = 220;
  const cx = 120, cy = 85, r = 68;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 시계 외곽원
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 5) + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="2.5"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';

  // 부채꼴 (12시 방향부터 시계방향으로 min분 만큼 연하게 채움)
  const endAng = (min / 60) * 360;
  const rad = (endAng - 90) * Math.PI / 180;
  const ex = cx + r * Math.cos(rad);
  const ey = cy + r * Math.sin(rad);
  const largeArc = min > 30 ? 1 : 0;
  s += '<path d="M ' + cx + ' ' + cy + ' L ' + cx + ' ' + (cy - r) + ' A ' + r + ' ' + r + ' 0 ' + largeArc + ' 1 ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ' Z" fill="#D9F0E9"/>';

  // 등분 점선
  for (let k = 1; k <= den; k++) {
    const a = ((k / den) * 360 - 90) * Math.PI / 180;
    const lx = cx + r * Math.cos(a);
    const ly = cy + r * Math.sin(a);
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + lx.toFixed(1) + '" y2="' + ly.toFixed(1) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,3"/>';
  }

  // 눈금 및 숫자
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 - 90) * Math.PI / 180;
    const isHour = i % 5 === 0;
    const r1 = isHour ? r - 7 : r - 4;
    const x1 = cx + r1 * Math.cos(a), y1 = cy + r1 * Math.sin(a);
    const x2 = cx + r * Math.cos(a), y2 = cy + r * Math.sin(a);
    s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#1B3A5B" stroke-width="' + (isHour ? 2 : 1) + '"/>';
  }
  for (let h = 1; h <= 12; h++) {
    const a = (h * 30 - 90) * Math.PI / 180;
    const nr = r - 18;
    const nx = cx + nr * Math.cos(a);
    const ny = cy + nr * Math.sin(a) + 5;
    s += '<text x="' + nx.toFixed(1) + '" y="' + ny.toFixed(1) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + h + '</text>';
  }

  // 바늘 (12시 방향 화살표 + 중심점)
  s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - 44) + '" stroke="#176E5C" stroke-width="3.5" stroke-linecap="round"/>';
  s += '<polygon points="' + cx + ',' + (cy - 52) + ' ' + (cx - 5) + ',' + (cy - 40) + ' ' + (cx + 5) + ',' + (cy - 40) + '" fill="#176E5C"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#E2553A"/>';

  // 하단 식: num/den 시간 -> [□] 분
  const by = 190;
  s += '<text x="58" y="' + (by - 10) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + num + '</text>';
  s += '<line x1="46" y1="' + (by - 5) + '" x2="70" y2="' + (by - 5) + '" stroke="#1B3A5B" stroke-width="1.8"/>';
  s += '<text x="58" y="' + (by + 13) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + den + '</text>';
  s += '<text x="92" y="' + (by + 1) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">시간</text>';

  // 화살표
  s += '<line x1="115" y1="' + (by - 4) + '" x2="132" y2="' + (by - 4) + '" stroke="#ED764B" stroke-width="3"/>';
  s += '<polygon points="138,' + (by - 4) + ' 129,' + (by - 10) + ' 129,' + (by + 2) + '" fill="#ED764B"/>';

  // 빈칸 상자
  s += '<rect x="145" y="' + (by - 20) + '" width="38" height="32" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  if (blank && blank !== '□') {
    s += '<text x="164" y="' + (by + 2) + '" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + blank + '</text>';
  }
  s += '<text x="196" y="' + (by + 1) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">분</text>';

  s += '</svg>';
  return s;
}

/**
 * drawTapeMixedMulw526(input)
 * 자연수 × 대분수 수직선 테이프 모형과 아래 계산식을 그린다.
 * input: { unit: 9, w: 1, n: 2, d: 3, max: 18, mode: 'steps' | 'simple' }
 */
function drawTapeMixedMulw526(input) {
  const unit = input.unit || 9;
  const w = input.w || 1;
  const n = input.n || 2;
  const d = input.d || 3;
  const maxUnits = w + 1;
  const totalCells = maxUnits * d;
  const shadedCells = w * d + n;
  const mode = input.mode || 'steps';
  const W = 336, H = mode === 'steps' ? 195 : 135;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  const x0 = 20, y0 = 28, bw = 296, bh = 22;
  const cw = bw / totalCells;

  // 채움 칸
  for (let i = 0; i < totalCells; i++) {
    const cx = x0 + i * cw;
    const fill = i < shadedCells ? (i < w * d ? '#AEDDCF' : '#D9F0E9') : '#FFFFFF';
    s += '<rect x="' + cx.toFixed(1) + '" y="' + y0 + '" width="' + cw.toFixed(1) + '" height="' + bh + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1"/>';
  }
  // 굵은 단위 구분선 및 눈금 숫자
  for (let u = 0; u <= maxUnits; u++) {
    const ux = x0 + u * d * cw;
    s += '<line x1="' + ux.toFixed(1) + '" y1="' + (y0 - 3) + '" x2="' + ux.toFixed(1) + '" y2="' + (y0 + bh + 3) + '" stroke="#1B3A5B" stroke-width="2"/>';
    s += '<text x="' + ux.toFixed(1) + '" y="' + (y0 - 7) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + (u * unit) + '</text>';
  }

  // 아래 점선 호: unit의 w n/d
  const sx = x0 + shadedCells * cw;
  const mx = (x0 + sx) / 2;
  s += '<path d="M ' + x0 + ' ' + (y0 + bh + 4) + ' Q ' + mx.toFixed(1) + ' ' + (y0 + bh + 36) + ' ' + sx.toFixed(1) + ' ' + (y0 + bh + 4) + '" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,3"/>';
  s += '<rect x="' + (mx - 38).toFixed(1) + '" y="' + (y0 + bh + 8) + '" width="76" height="32" fill="#FFFFFF"/>';
  s += '<text x="' + (mx - 12).toFixed(1) + '" y="' + (y0 + bh + 28) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="end">' + unit + '의 ' + w + '</text>';
  s += '<text x="' + (mx - 2).toFixed(1) + '" y="' + (y0 + bh + 19) + '" font-size="13" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + n + '</text>';
  s += '<line x1="' + (mx - 9).toFixed(1) + '" y1="' + (y0 + bh + 22) + '" x2="' + (mx + 5).toFixed(1) + '" y2="' + (y0 + bh + 22) + '" stroke="#1B3A5B" stroke-width="1.5"/>';
  s += '<text x="' + (mx - 2).toFixed(1) + '" y="' + (y0 + bh + 34) + '" font-size="13" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + d + '</text>';

  function drawBox(bx, by, label) {
    s += '<rect x="' + bx + '" y="' + by + '" width="26" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    if (label && label !== '□') {
      s += '<text x="' + (bx + 13) + '" y="' + (by + 17) + '" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">' + label + '</text>';
    }
  }

  if (mode === 'simple') {
    const ey = 112;
    s += '<text x="130" y="' + ey + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="end">' + unit + ' × ' + w + '</text>';
    s += '<text x="140" y="' + (ey - 10) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + n + '</text>';
    s += '<line x1="132" y1="' + (ey - 6) + '" x2="148" y2="' + (ey - 6) + '" stroke="#1B3A5B" stroke-width="1.5"/>';
    s += '<text x="140" y="' + (ey + 9) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + d + '</text>';
    s += '<text x="162" y="' + ey + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>';
    drawBox(174, ey - 17, '□');
  } else {
    // 1줄: unit × w n/d = (unit × [㉠]) + (unit × [㉡]/d)
    const y1 = 122;
    s += '<text x="56" y="' + y1 + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="end">' + unit + ' × ' + w + '</text>';
    s += '<text x="66" y="' + (y1 - 10) + '" font-size="13" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + n + '</text>';
    s += '<line x1="59" y1="' + (y1 - 6) + '" x2="73" y2="' + (y1 - 6) + '" stroke="#1B3A5B" stroke-width="1.5"/>';
    s += '<text x="66" y="' + (y1 + 8) + '" font-size="13" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + d + '</text>';
    s += '<text x="132" y="' + y1 + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="end">= (' + unit + ' ×</text>';
    drawBox(137, y1 - 17, '㉠');
    s += '<text x="225" y="' + y1 + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="end">) + (' + unit + ' ×</text>';
    drawBox(232, y1 - 30, '㉡');
    s += '<line x1="230" y1="' + (y1 - 3) + '" x2="260" y2="' + (y1 - 3) + '" stroke="#1B3A5B" stroke-width="1.5"/>';
    s += '<text x="245" y="' + (y1 + 13) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + d + '</text>';
    s += '<text x="268" y="' + y1 + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="start">)</text>';

    // 2줄: = [㉢] + [㉣] = [㉤]
    const y2 = 172;
    s += '<text x="92" y="' + y2 + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>';
    drawBox(104, y2 - 17, '㉢');
    s += '<text x="142" y="' + y2 + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>';
    drawBox(154, y2 - 17, '㉣');
    s += '<text x="192" y="' + y2 + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>';
    drawBox(204, y2 - 17, '㉤');
  }

  s += '</svg>';
  return s;
}

/**
 * drawParallelogramw526(input)
 * 밑변과 높이가 표시된 평행사변형을 그린다.
 * input: { base: '6 cm', heightW: 2, heightN: 1, heightD: 5 }
 */
function drawParallelogramw526(input) {
  const base = input.base || '6';
  const hw = input.heightW || 2;
  const hn = input.heightN || 1;
  const hd = input.heightD || 5;
  const W = 280, H = 135;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 평행사변형 꼭짓점: 좌상(85,20), 우상(235,20), 우하(260,90), 좌하(110,90)
  s += '<polygon points="85,20 235,20 260,90 110,90" fill="#D9F0E9" stroke="#176E5C" stroke-width="2.2"/>';

  // 수선 점선: (85,20) -> (85,90) 및 연장선 (85,90)~(110,90)
  s += '<line x1="85" y1="20" x2="85" y2="90" stroke="#1B3A5B" stroke-width="1.5" stroke-dasharray="3,3"/>';
  s += '<line x1="85" y1="90" x2="110" y2="90" stroke="#1B3A5B" stroke-width="1.5" stroke-dasharray="3,3"/>';
  s += '<polyline points="85,81 94,81 94,90" fill="none" stroke="#1B3A5B" stroke-width="1.5"/>';

  // 높이 치수 (왼쪽)
  const hy = 58;
  if (hw > 0) {
    s += '<text x="26" y="' + hy + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="end">' + hw + '</text>';
  }
  s += '<text x="36" y="' + (hy - 10) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + hn + '</text>';
  s += '<line x1="28" y1="' + (hy - 6) + '" x2="44" y2="' + (hy - 6) + '" stroke="#1B3A5B" stroke-width="1.6"/>';
  s += '<text x="36" y="' + (hy + 10) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + hd + '</text>';
  s += '<text x="62" y="' + hy + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">cm</text>';

  // 밑변 치수 (아래쪽)
  s += '<path d="M 110 94 Q 185 118 260 94" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,3"/>';
  s += '<rect x="160" y="96" width="50" height="22" fill="#FFFFFF"/>';
  s += '<text x="185" y="113" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + base + ' cm</text>';

  s += '</svg>';
  return s;
}

/**
 * drawUnitBarFracw526(input)
 * 자연수 눈금 막대와 자연수의 단위분수·진분수 배 식 2줄을 그린다.
 * input: { total: 8, den: 4, n1: 1, n2: 3 }
 */
function drawUnitBarFracw526(input) {
  const total = input.total || 8;
  const den = input.den || 4;
  const n1 = input.n1 || 1;
  const n2 = input.n2 || 3;
  const W = 310, H = 165;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  const x0 = 22, y0 = 28, bw = 266, bh = 22;
  const cw = bw / den;

  for (let i = 0; i < den; i++) {
    s += '<rect x="' + (x0 + i * cw).toFixed(1) + '" y="' + y0 + '" width="' + cw.toFixed(1) + '" height="' + bh + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  }
  const step = total / den;
  for (let k = 0; k <= total; k++) {
    const kx = x0 + (k / total) * bw;
    s += '<text x="' + kx.toFixed(1) + '" y="' + (y0 - 7) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + k + '</text>';
  }

  function drawLine(y, num, label) {
    s += '<text x="72" y="' + y + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="end">' + total + '의</text>';
    s += '<text x="86" y="' + (y - 10) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + num + '</text>';
    s += '<line x1="78" y1="' + (y - 6) + '" x2="94" y2="' + (y - 6) + '" stroke="#1B3A5B" stroke-width="1.6"/>';
    s += '<text x="86" y="' + (y + 10) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + den + '</text>';

    s += '<line x1="106" y1="' + (y - 5) + '" x2="122" y2="' + (y - 5) + '" stroke="#ED764B" stroke-width="3"/>';
    s += '<polygon points="128,' + (y - 5) + ' 120,' + (y - 10) + ' 120,' + y + '" fill="#ED764B"/>';

    s += '<text x="164" y="' + y + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="end">' + total + ' ×</text>';
    s += '<text x="178" y="' + (y - 10) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + num + '</text>';
    s += '<line x1="170" y1="' + (y - 6) + '" x2="186" y2="' + (y - 6) + '" stroke="#1B3A5B" stroke-width="1.6"/>';
    s += '<text x="178" y="' + (y + 10) + '" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + den + '</text>';
    s += '<text x="200" y="' + y + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>';

    s += '<rect x="214" y="' + (y - 18) + '" width="30" height="26" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="229" y="' + (y + 1) + '" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">' + label + '</text>';
  }

  drawLine(90, n1, '㉠');
  drawLine(140, n2, '㉡');

  s += '</svg>';
  return s;
}

/**
 * drawBallBouncew526(input)
 * 공이 떨어진 높이와 튀어 오른 궤적을 그린다.
 * input: { height: 64 }
 */
function drawBallBouncew526(input) {
  const h = input.height || 64;
  const W = 240, H = 145;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 바닥선
  s += '<line x1="30" y1="125" x2="210" y2="125" stroke="#176E5C" stroke-width="2.5"/>';

  // 수직 기준선 (130, 20) ~ (130, 125)
  s += '<line x1="130" y1="20" x2="130" y2="125" stroke="#1B3A5B" stroke-width="1.8"/>';
  s += '<line x1="125" y1="20" x2="135" y2="20" stroke="#1B3A5B" stroke-width="1.8"/>';
  s += '<line x1="125" y1="72" x2="135" y2="72" stroke="#1B3A5B" stroke-width="1.5"/>';

  // 높이 호 및 치수
  s += '<path d="M 132 20 Q 165 72 132 125" fill="none" stroke="#1B3A5B" stroke-width="1.4" stroke-dasharray="3,3"/>';
  s += '<rect x="142" y="62" width="60" height="22" fill="#FFFFFF"/>';
  s += '<text x="170" y="79" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + h + ' cm</text>';

  // 공이 떨어지고 튀어 오르는 궤적
  s += '<path d="M 130 20 Q 106 60 100 125 Q 92 75 68 52" fill="none" stroke="#ED764B" stroke-width="2"/>';
  s += '<line x1="68" y1="52" x2="130" y2="52" stroke="#176E5C" stroke-width="1.4" stroke-dasharray="3,3"/>';

  // 공
  s += '<circle cx="68" cy="52" r="9" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>';

  s += '</svg>';
  return s;
}

/**
 * drawOverlapAreaMulw526(input)
 * 분수의 곱셈을 왼쪽 세로 분할 사각형 -> 오른쪽 가로·세로 겹침 사각형과 아래 등식으로 그린다.
 * input: { d1: 5, n1: 2, d2: 4, n2: 3 }
 */
function drawOverlapAreaMulw526(input) {
  const d1 = input.d1 || 5;
  const n1 = input.n1 || 2;
  const d2 = input.d2 || 4;
  const n2 = input.n2 || 3;
  const W = 320, H = 195;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  const bw = 110, bh = 95, y0 = 15;
  const x1 = 22, x2 = 188;
  const cw = bw / d1, rh = bh / d2;

  // 왼쪽 사각형 (세로 d1등분 중 n1칸 색칠)
  for (let c = 0; c < d1; c++) {
    const fill = c < n1 ? '#D9F0E9' : '#FFFFFF';
    s += '<rect x="' + (x1 + c * cw).toFixed(1) + '" y="' + y0 + '" width="' + cw.toFixed(1) + '" height="' + bh + '" fill="' + fill + '" stroke="none"/>';
  }
  s += '<rect x="' + x1 + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="#1B3A5B" stroke-width="2"/>';
  for (let c = 1; c < d1; c++) {
    const lx = x1 + c * cw;
    s += '<line x1="' + lx.toFixed(1) + '" y1="' + y0 + '" x2="' + lx.toFixed(1) + '" y2="' + (y0 + bh) + '" stroke="#1B3A5B" stroke-width="1.3" stroke-dasharray="3,3"/>';
  }

  // 가운데 화살표
  s += '<line x1="145" y1="62" x2="167" y2="62" stroke="#ED764B" stroke-width="4"/>';
  s += '<polygon points="175,62 164,54 164,70" fill="#ED764B"/>';

  // 오른쪽 사각형 (세로 d1등분 중 n1칸 + 아래부터 가로 d2등분 중 n2칸 겹침)
  for (let c = 0; c < d1; c++) {
    for (let r = 0; r < d2; r++) {
      const inCol = c < n1;
      const inRow = r >= (d2 - n2);
      const fill = (inCol && inRow) ? '#AEDDCF' : (inCol ? '#D9F0E9' : '#FFFFFF');
      s += '<rect x="' + (x2 + c * cw).toFixed(1) + '" y="' + (y0 + r * rh).toFixed(1) + '" width="' + cw.toFixed(1) + '" height="' + rh.toFixed(1) + '" fill="' + fill + '" stroke="none"/>';
    }
  }
  s += '<rect x="' + x2 + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="#1B3A5B" stroke-width="2"/>';
  for (let c = 1; c < d1; c++) {
    const lx = x2 + c * cw;
    s += '<line x1="' + lx.toFixed(1) + '" y1="' + y0 + '" x2="' + lx.toFixed(1) + '" y2="' + (y0 + bh) + '" stroke="#1B3A5B" stroke-width="1.3" stroke-dasharray="3,3"/>';
  }
  for (let r = 1; r < d2; r++) {
    const ly = y0 + r * rh;
    s += '<line x1="' + x2 + '" y1="' + ly.toFixed(1) + '" x2="' + (x2 + bw) + '" y2="' + ly.toFixed(1) + '" stroke="#1B3A5B" stroke-width="1.3" stroke-dasharray="3,3"/>';
  }
  // 겹친 영역 강조 테두리
  s += '<rect x="' + x2 + '" y="' + (y0 + (d2 - n2) * rh).toFixed(1) + '" width="' + (n1 * cw).toFixed(1) + '" height="' + (n2 * rh).toFixed(1) + '" fill="none" stroke="#E2553A" stroke-width="2.2"/>';

  // 아래 식: n1/d1 × [㉠]/d2 = [㉡]/(d1*d2)
  const ey = 160;
  s += '<text x="95" y="' + (ey - 10) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + n1 + '</text>';
  s += '<line x1="83" y1="' + (ey - 5) + '" x2="107" y2="' + (ey - 5) + '" stroke="#1B3A5B" stroke-width="1.8"/>';
  s += '<text x="95" y="' + (ey + 14) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + d1 + '</text>';

  s += '<text x="120" y="' + ey + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>';

  s += '<rect x="134" y="' + (ey - 30) + '" width="26" height="22" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  s += '<text x="147" y="' + (ey - 14) + '" font-size="14" font-weight="bold" fill="#E2553A" text-anchor="middle">㉠</text>';
  s += '<line x1="132" y1="' + (ey - 5) + '" x2="162" y2="' + (ey - 5) + '" stroke="#1B3A5B" stroke-width="1.8"/>';
  s += '<text x="147" y="' + (ey + 14) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + d2 + '</text>';

  s += '<text x="178" y="' + ey + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>';

  s += '<rect x="196" y="' + (ey - 30) + '" width="26" height="22" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  s += '<text x="209" y="' + (ey - 14) + '" font-size="14" font-weight="bold" fill="#E2553A" text-anchor="middle">㉡</text>';
  s += '<line x1="194" y1="' + (ey - 5) + '" x2="224" y2="' + (ey - 5) + '" stroke="#1B3A5B" stroke-width="1.8"/>';
  s += '<text x="209" y="' + (ey + 14) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + (d1 * d2) + '</text>';

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawClockFracw526: drawClockFracw526,
  drawTapeMixedMulw526: drawTapeMixedMulw526,
  drawParallelogramw526: drawParallelogramw526,
  drawUnitBarFracw526: drawUnitBarFracw526,
  drawBallBouncew526: drawBallBouncew526,
  drawOverlapAreaMulw526: drawOverlapAreaMulw526
};

REGISTER((function (H) {
  const T = [];

  function fmtMixed(n, d) {
    const g = H.gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return '$' + n + '$';
    const w = Math.floor(n / d), r = n % d;
    return w > 0 ? '$' + w + '\\frac{' + r + '}{' + d + '}$' : '$\\frac{' + r + '}{' + d + '}$';
  }

  function fmtPair(n1, d1, n2, d2) {
    return '㉠ ' + fmtMixed(n1, d1) + ', ㉡ ' + fmtMixed(n2, d2);
  }

  // 묶음 1 (번호 1, 2) - 3단계
  T.push({
    id: 'w52601',
    name: '연속 분수 곱셈 빈칸 채우기 (2단계 화살표)',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const d1 = R.pick([5, 6, 7, 8, 9, 10, 12]);
      const k1 = R.int(3, 6);
      const start = d1 * k1;
      const cop1 = [];
      for (let i = 2; i < d1; i++) if (H.gcd(i, d1) === 1) cop1.push(i);
      const n1 = R.pick(cop1);
      const mid = k1 * n1; // ㉠ (자연수)

      const d2 = R.pick([6, 8, 9, 10, 12, 14, 15]);
      const cop2 = [];
      for (let i = 2; i < d2; i++) if (H.gcd(i, d2) === 1) cop2.push(i);
      const n2 = R.pick(cop2);

      const finalN = mid * n2;
      const finalD = d2;
      const correct = fmtPair(mid, 1, finalN, finalD);

      const wrongs = [
        fmtPair(mid + k1, 1, finalN, finalD),
        fmtPair(mid, 1, finalN + d2, finalD),
        fmtPair(mid, 1, Math.max(1, finalN - n2), finalD),
        fmtPair(Math.max(2, mid - n1), 1, finalN, finalD),
        fmtPair(mid + 2, 1, finalN + n2, finalD),
        fmtPair(mid, 1, finalN + 2, finalD)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE182H',
          input: {
            mode: 'flow',
            start: String(start),
            steps: [
              { op: '× F(' + n1 + ',' + d1 + ')', out: '㉠' },
              { op: '× F(' + n2 + ',' + d2 + ')', out: '㉡' }
            ],
            color: R.pick(['초록', '파랑', '노랑', '분홍'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + start + ' \\times \\frac{' + n1 + '}{' + d1 + '} = ' + mid + '$이고, ㉡은 $' + mid + ' \\times \\frac{' + n2 + '}{' + d2 + '} = ' + fmtMixed(finalN, finalD).slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 2-A (번호 3) - 4단계: 5지선다 중 계산 결과가 가장 큰 것
  T.push({
    id: 'w52602',
    name: '(자연수)×(진분수) 계산 결과 크기 비교',
    pages: [3],
    level: 4,
    gen(R) {
      const pool = [
        [15, 3, 5, 9], [12, 3, 4, 9], [18, 5, 6, 15], [16, 3, 8, 6], [18, 1, 3, 6],
        [20, 3, 4, 15], [14, 5, 7, 10], [21, 5, 7, 15], [24, 3, 8, 9], [24, 5, 6, 20],
        [25, 4, 5, 20], [16, 5, 8, 10], [27, 2, 9, 6], [15, 2, 3, 10], [20, 2, 5, 8],
        [28, 3, 7, 12], [30, 3, 10, 9], [22, 7, 11, 14], [18, 7, 9, 14], [32, 5, 8, 20]
      ];
      const askMax = R.pick([true, false]);
      const shuffled = R.shuffle(pool);
      const picked = [];
      const usedVals = new Set();
      for (const item of shuffled) {
        if (!usedVals.has(item[3])) {
          usedVals.add(item[3]);
          picked.push(item);
        }
        if (picked.length === 5) break;
      }
      picked.sort((a, b) => askMax ? b[3] - a[3] : a[3] - b[3]);
      const best = picked[0];
      const rest = picked.slice(1);
      const expr = (x) => '$' + x[0] + ' \\times \\frac{' + x[1] + '}{' + x[2] + '}$';
      const correct = expr(best);
      const wrongs = rest.map(expr);
      // 추가 오답 후보
      for (const item of shuffled) {
        if (!usedVals.has(item[3])) wrongs.push(expr(item));
      }
      const ch = H.choices(R, correct, wrongs);
      const word = askMax ? '가장 큰 것' : '가장 작은 것';
      return {
        question: '계산 결과가 ' + word + '을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '각 식을 계산하면 ' + expr(best) + ' $= ' + best[3] + '$이므로 계산 결과가 ' + word + '은 ' + expr(best) + '이다.'
      };
    }
  });

  // 묶음 2-B (번호 4) - 4단계: ㄱ, ㄴ, ㄷ 상자에서 계산 결과가 가장 큰 기호 고르기
  T.push({
    id: 'w52603',
    name: 'ㄱ, ㄴ, ㄷ 중 계산 결과가 가장 큰 기호 찾기',
    pages: [4],
    level: 4,
    gen(R) {
      const aD = R.pick([6, 8, 9, 10]);
      const aN = R.pick([3, 4, 5, 7].filter(x => x < aD && H.gcd(x, aD) === 1));
      const aM = R.pick([18, 20, 24, 30].filter(x => x % aD !== 0 && H.gcd(x, aD) > 1));
      const valA = (aN * aM) / aD;

      const bD = R.pick([3, 4, 5, 6]);
      const bN = bD - 1;
      const bM = bD * R.int(5, 7);
      const valB = (bM * bN) / bD;

      const cD = R.pick([4, 5, 6, 8]);
      const cW = R.int(3, 5);
      const cN = 1;
      const cM = R.pick([2, 3]);
      const valC = ((cW * cD + cN) * cM) / cD;

      // 세 값이 모두 다르고 최대값이 유일하도록 보정
      let items = [
        { label: 'ㄱ', line: 'ㄱ. F(' + aN + ',' + aD + ') × ' + aM, val: valA, tex: '$\\frac{' + aN + '}{' + aD + '} \\times ' + aM + '$' },
        { label: 'ㄴ', line: 'ㄴ. ' + bM + ' × F(' + bN + ',' + bD + ')', val: valB, tex: '$' + bM + ' \\times \\frac{' + bN + '}{' + bD + '}$' },
        { label: 'ㄷ', line: 'ㄷ. M(' + cW + ',' + cN + ',' + cD + ') × ' + cM, val: valC, tex: '$' + cW + '\\frac{' + cN + '}{' + cD + '} \\times ' + cM + '$' }
      ];
      if (Math.abs(valA - valB) < 1e-6 || Math.abs(valB - valC) < 1e-6 || Math.abs(valA - valC) < 1e-6) {
        items[1].val += 4;
        const nbM = bM + bD * 2;
        items[1].line = 'ㄴ. ' + nbM + ' × F(' + bN + ',' + bD + ')';
        items[1].tex = '$' + nbM + ' \\times \\frac{' + bN + '}{' + bD + '}$';
      }
      const sorted = items.slice().sort((x, y) => y.val - x.val);
      const bestLabel = sorted[0].label;
      const orderChoices = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ'];
      const ansIdx = orderChoices.indexOf(bestLabel) + 1;

      return {
        question: '계산 결과가 가장 큰 것을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: {
            lines: [items[0].line + '    ' + items[1].line + '    ' + items[2].line],
            cols: 1,
            align: 'center'
          }
        },
        choices: orderChoices,
        answer: ansIdx,
        solution: 'ㄱ, ㄴ, ㄷ의 값을 비교하면 계산 결과가 가장 큰 것은 ' + bestLabel + '이다.'
      };
    }
  });

  // 묶음 3 (번호 5, 6) - 2단계: 분수 시간을 분으로 나타내기 (시계 그림)
  T.push({
    id: 'w52604',
    name: '분수 시간을 분으로 나타내기 (시계 모형)',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const pairs = [
        [1, 2], [1, 3], [2, 3], [1, 4], [3, 4],
        [1, 5], [2, 5], [3, 5], [4, 5],
        [1, 6], [5, 6],
        [1, 10], [3, 10], [7, 10], [9, 10],
        [1, 12], [5, 12], [7, 12], [11, 12],
        [2, 15], [4, 15], [7, 15], [8, 15], [11, 15]
      ];
      const [num, den] = R.pick(pairs);
      const ans = (60 / den) * num;
      return {
        question: '그림을 보고 시간을 분으로 나타내어 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawClockFracw526',
          input: { minutes: ans, num: num, den: den, blank: '□' }
        },
        answer: ans,
        solution: '$1$시간은 $60$분이므로 $\\frac{' + num + '}{' + den + '}$시간은 $60 \\times \\frac{' + num + '}{' + den + '} = ' + ans + '$(분)이다.'
      };
    }
  });

  // 묶음 4-A (번호 7, 9, 10) - 3단계: 자연수 × 대분수 분배법칙 수띠 빈칸 5개
  T.push({
    id: 'w52605',
    name: '(자연수)×(대분수) 수 띠 모형과 계산 과정',
    pages: [7, 9, 10],
    level: 3,
    gen(R) {
      const d = R.pick([3, 4, 5, 6, 7, 8]);
      const k = R.int(2, 4);
      const unit = d * k;
      const w = R.int(1, 2);
      const cop = [];
      for (let i = 1; i < d; i++) if (H.gcd(i, d) === 1) cop.push(i);
      const n = R.pick(cop);

      const p1 = unit * w;
      const p2 = k * n;
      const total = p1 + p2;

      const fmt = (a, b, c, e, f) => '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$, ㉣ $' + e + '$, ㉤ $' + f + '$';
      const correct = fmt(w, n, p1, p2, total);
      const wrongs = [
        fmt(n, w, p1, p2, total),
        fmt(w, n, p1, p2 + k, total + k),
        fmt(w, n, p1 + unit, p2, total + unit),
        fmt(w, d, p1, k * d, p1 + k * d),
        fmt(w, n, p2, p1, total)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTapeMixedMulw526',
          input: { unit: unit, w: w, n: n, d: d, mode: 'steps' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + unit + ' \\times ' + w + '\\frac{' + n + '}{' + d + '} = (' + unit + ' \\times ' + w + ') + (' + unit + ' \\times \\frac{' + n + '}{' + d + '}) = ' + p1 + ' + ' + p2 + ' = ' + total + '$이다.'
      };
    }
  });

  // 묶음 4-B (번호 8) - 3단계: 자연수 × 대분수 수띠 보고 □ 구하기 (단답)
  T.push({
    id: 'w52606',
    name: '(자연수)×(대분수) 수 띠 모형 보고 곱 구하기',
    pages: [8],
    level: 3,
    gen(R) {
      const d = R.pick([3, 4, 5, 6, 7, 8]);
      const k = R.int(1, 3);
      const unit = d * k;
      const w = R.int(1, 2);
      const n = R.int(1, d - 1);
      const ans = unit * w + k * n;

      return {
        question: '그림을 보고 색칠한 부분은 얼마인지 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTapeMixedMulw526',
          input: { unit: unit, w: w, n: n, d: d, mode: 'simple' }
        },
        answer: ans,
        solution: '$' + unit + ' \\times ' + w + '\\frac{' + n + '}{' + d + '} = ' + (unit * w) + ' + ' + (k * n) + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 5 (번호 11, 12) - 3단계: <보기>와 같이 (자연수)×(대분수) 계산하기
  T.push({
    id: 'w52607',
    name: '<보기>와 같이 (자연수)×(대분수) 계산하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const d = R.pick([6, 8, 9, 10, 12, 14, 15]);
      const gList = [];
      for (let g = 2; g < d; g++) if (d % g === 0) gList.push(g);
      const g = R.pick(gList);
      const dBot = d / g;
      const kList = [];
      for (let k = 2; k <= 6; k++) if (H.gcd(k, dBot) === 1) kList.push(k);
      const nTop = R.pick(kList);
      const M = g * nTop;

      const w = R.int(1, 3);
      const cop = [];
      for (let r = 1; r < d; r++) if (H.gcd(r, d) === 1) cop.push(r);
      const r = R.pick(cop);

      const impN = w * d + r;
      const resN = nTop * impN;
      const resD = dBot;
      const correct = fmtMixed(resN, resD);
      const wrongs = [
        fmtMixed(resN + resD, resD),
        fmtMixed(Math.max(1, resN - resD), resD),
        fmtMixed(resN + 1, resD),
        fmtMixed(Math.max(1, resN - 1), resD),
        fmtMixed(resN + 2, resD)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '<보기>와 같은 방법으로 계산한 결과를 고르세요.',
        figure: {
          tool: 'drawFracSlashCalcE181H',
          input: {
            mode: 'exampleBox',
            title: '<보기>',
            steps: [
              '4 × M(2,7,8) =',
              { type: 'num', val: '4', slash: true, top: '1' },
              '×',
              { type: 'frac', n: '23', d: '8', dSlash: true, dBot: '2' },
              '= F(1 × 23,2) = F(23,2) = M(11,1,2)'
            ],
            prob: M + ' × M(' + w + ',' + r + ',' + d + ')'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + M + ' \\times ' + w + '\\frac{' + r + '}{' + d + '} = ' + M + ' \\times \\frac{' + impN + '}{' + d + '} = ' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 6-A (번호 13, 14) - 3단계: 직사각형의 넓이 구하기
  T.push({
    id: 'w52608',
    name: '직사각형의 넓이 구하기 ((자연수)×(대분수))',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const d = R.pick([6, 8, 9, 10, 12, 14, 15, 16]);
      const gList = [];
      for (let g = 2; g < d; g++) if (d % g === 0) gList.push(g);
      const g = R.pick(gList);
      const dBot = d / g;
      const kList = [];
      for (let k = 1; k <= 4; k++) if (H.gcd(k, dBot) === 1) kList.push(k);
      const k = R.pick(kList);
      const width = g * k;

      const w = R.int(3, 10);
      const cop = [];
      for (let r = 1; r < d; r++) if (H.gcd(r, d) === 1) cop.push(r);
      const r = R.pick(cop);

      const resN = k * (w * d + r);
      const resD = dBot;
      const fmtArea = (n, dn) => fmtMixed(n, dn).slice(0, -1) + '\\text{ cm}^2$';
      const correct = fmtArea(resN, resD);
      const wrongs = [
        fmtArea(resN + resD, resD),
        fmtArea(Math.max(1, resN - resD), resD),
        fmtArea(resN + 1, resD),
        fmtArea(Math.max(1, resN - 1), resD),
        fmtArea(resN + 2 * resD, resD)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '직사각형의 넓이는 몇 $\\text{cm}^2$인지 고르세요.',
        figure: {
          tool: 'drawFracGeoE180H',
          input: {
            mode: 'rect',
            orient: 'v',
            color: R.pick(['초록', '파랑', '노랑', '분홍']),
            hPos: 'bottom',
            dimH: width + ' cm',
            dimV: 'M(' + w + ',' + r + ',' + d + ') cm'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '(직사각형의 넓이) $= ' + width + ' \\times ' + w + '\\frac{' + r + '}{' + d + '} = ' + fmtMixed(resN, resD).slice(1, -1) + '(\\text{cm}^2)$이다.'
      };
    }
  });

  // 묶음 6-B (번호 15) - 3단계: 평행사변형의 넓이 구하기
  T.push({
    id: 'w52609',
    name: '평행사변형의 넓이 구하기',
    pages: [15],
    level: 3,
    gen(R) {
      const hd = R.pick([3, 4, 5, 6, 7, 8, 9]);
      const base = R.int(4, 12);
      const hw = R.int(2, 6);
      const cop = [];
      for (let r = 1; r < hd; r++) if (H.gcd(r, hd) === 1) cop.push(r);
      const hn = R.pick(cop);

      const resN = base * (hw * hd + hn);
      const resD = hd;
      const fmtArea = (n, dn) => fmtMixed(n, dn).slice(0, -1) + '\\text{ cm}^2$';
      const correct = fmtArea(resN, resD);
      const wrongs = [
        fmtArea(resN + resD, resD),
        fmtArea(Math.max(1, resN - resD), resD),
        fmtArea(resN + 1, resD),
        fmtArea(Math.max(1, resN - 1), resD),
        fmtArea(resN + 2, resD)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '평행사변형의 넓이는 몇 $\\text{cm}^2$인지 고르세요.',
        figure: {
          tool: 'drawParallelogramw526',
          input: { base: String(base), heightW: hw, heightN: hn, heightD: hd }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '(평행사변형의 넓이) $= ' + base + ' \\times ' + hw + '\\frac{' + hn + '}{' + hd + '} = ' + fmtMixed(resN, resD).slice(1, -1) + '(\\text{cm}^2)$이다.'
      };
    }
  });

  // 묶음 7 (번호 16) - 4단계: 직사각형 모양 장소의 넓이 문장제
  T.push({
    id: 'w52610',
    name: '직사각형 모양 장소의 넓이 구하기 (문장제)',
    pages: [16],
    level: 4,
    gen(R) {
      const places = ['호수', '화단', '텃밭', '꽃밭', '정원', '잔디밭'];
      const place = R.pick(places);
      const d = R.pick([4, 5, 6, 7, 8, 9]);
      const cop = [];
      for (let n = 2; n < d; n++) if (H.gcd(n, d) === 1) cop.push(n);
      const n = R.pick(cop);
      const wList = [];
      for (let w = 4; w <= 13; w++) if (H.gcd(w, d) === 1) wList.push(w);
      const width = R.pick(wList);

      const resN = width * n;
      const resD = d;
      const fmtM2 = (num, den) => fmtMixed(num, den).slice(0, -1) + '\\text{ m}^2$';
      const correct = fmtM2(resN, resD);
      const wrongs = [
        fmtM2(resN + resD, resD),
        fmtM2(Math.max(1, resN - resD), resD),
        fmtM2(resN + 1, resD),
        fmtM2(Math.max(1, resN - 1), resD),
        fmtM2(resN + 2, resD)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '가로가 $' + width + '\\text{ m}$이고 세로가 $\\frac{' + n + '}{' + d + '}\\text{ m}$인 직사각형 모양의 ' + place + H.josa(place, '이가') + ' 있습니다. 이 ' + place + '의 넓이는 몇 $\\text{m}^2$인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '(' + place + '의 넓이) $= ' + width + ' \\times \\frac{' + n + '}{' + d + '} = ' + fmtMixed(resN, resD).slice(1, -1) + '(\\text{m}^2)$이다.'
      };
    }
  });

  // 묶음 8 (번호 17, 18) - 4단계: (자연수)×(대분수) 실생활 문장제 (결과가 자연수)
  T.push({
    id: 'w52611',
    name: '(자연수)×(대분수) 실생활 문장제',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const scenario = R.int(0, 2);
      const d = R.pick([4, 5, 6, 8, 9, 10]);
      const cop = [];
      for (let n = 1; n < d; n++) if (H.gcd(n, d) === 1) cop.push(n);
      const n = R.pick(cop);

      if (scenario === 0) {
        const names = ['현우', '민준', '서연', '지호', '하은', '도윤'];
        const name = R.pick(names);
        const rel = R.pick(['아버지', '삼촌', '형', '오빠']);
        const k = R.int(4, 9);
        const base = d * k;
        const w = R.int(1, 2);
        const ans = k * (w * d + n);
        return {
          question: name + '의 몸무게는 $' + base + '\\text{ kg}$입니다. ' + rel + '의 몸무게는 ' + name + '의 몸무게의 $' + w + '\\frac{' + n + '}{' + d + '}$배라고 합니다. ' + rel + '의 몸무게는 몇 $\\text{kg}$인지 구하세요.',
          answer: ans,
          solution: '(' + rel + '의 몸무게) $= ' + base + ' \\times ' + w + '\\frac{' + n + '}{' + d + '} = ' + ans + '(\\text{kg})$이다.'
        };
      } else if (scenario === 1) {
        const items = ['철판', '나무판', '유리판', '구리판', '고무판'];
        const item = R.pick(items);
        const k = R.int(10, 25);
        const base = d * k;
        const w = R.int(1, 3);
        const ans = k * (w * d + n);
        return {
          question: '$1\\text{ m}^2$의 무게가 $' + base + '\\text{ kg}$인 ' + item + H.josa(item, '이가') + ' 있습니다. 이 ' + item + ' $' + w + '\\frac{' + n + '}{' + d + '}\\text{ m}^2$의 무게는 몇 $\\text{kg}$인지 구하세요.',
          answer: ans,
          solution: '$(' + item + '\\text{의 무게}) = ' + base + ' \\times ' + w + '\\frac{' + n + '}{' + d + '} = ' + ans + '(\\text{kg})$이다.'
        };
      } else {
        const fruits = ['사과', '배', '귤', '감자', '고구마'];
        const fruit = R.pick(fruits);
        const k = R.int(2, 6);
        const base = d * k;
        const w = R.int(2, 4);
        const ans = k * (w * d + n);
        return {
          question: '한 상자의 무게가 $' + base + '\\text{ kg}$인 ' + fruit + H.josa(fruit, '이가') + ' 있습니다. 같은 ' + fruit + ' $' + w + '\\frac{' + n + '}{' + d + '}$상자의 무게는 몇 $\\text{kg}$인지 구하세요.',
          answer: ans,
          solution: '전체 무게는 $' + base + ' \\times ' + w + '\\frac{' + n + '}{' + d + '} = ' + ans + '(\\text{kg})$이다.'
        };
      }
    }
  });

  // 묶음 9 (번호 19, 20) - 2단계: 수 막대를 보고 (자연수)×(분수) 빈칸 채우기
  T.push({
    id: 'w52612',
    name: '그림을 보고 자연수의 분수만큼 구하기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const den = R.pick([3, 4, 5, 6, 7]);
      const kMax = Math.floor(15 / den);
      const k = R.int(2, Math.min(5, kMax));
      const total = den * k;
      const n1 = 1;
      const n2 = R.int(2, den - 1);
      const ans1 = k * n1;
      const ans2 = k * n2;

      const fmt = (a, b) => '㉠ $' + a + '$, ㉡ $' + b + '$';
      const correct = fmt(ans1, ans2);
      const wrongs = [
        fmt(ans2, ans1),
        fmt(ans1, ans2 + k),
        fmt(ans1 + 1, ans2),
        fmt(ans1, Math.max(1, ans2 - k)),
        fmt(den, ans2)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawUnitBarFracw526',
          input: { total: total, den: den, n1: n1, n2: n2 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + total + ' \\times \\frac{1}{' + den + '} = ' + ans1 + '$이고, $' + total + ' \\times \\frac{' + n2 + '}{' + den + '} = ' + ans2 + '$이다.'
      };
    }
  });

  // 묶음 10 (번호 21, 22) - 2단계: 곱셈표 빈칸 채우기
  T.push({
    id: 'w52613',
    name: '(자연수)×(진분수) 곱셈표 빈칸 채우기',
    pages: [21, 22],
    level: 2,
    gen(R) {
      const dPairs = [
        { d: 15, g1: 3, g2: 5 },
        { d: 14, g1: 7, g2: 2 },
        { d: 12, g1: 3, g2: 4 },
        { d: 18, g1: 6, g2: 9 },
        { d: 20, g1: 4, g2: 5 },
        { d: 21, g1: 3, g2: 7 }
      ];
      const item = R.pick(dPairs);
      const d = item.d;
      const cop = [];
      for (let n = 2; n < d; n++) if (H.gcd(n, d) === 1) cop.push(n);
      const n = R.pick(cop);

      const m1List = [];
      for (let k = 2; k <= 7; k++) if (H.gcd(k, d / item.g1) === 1) m1List.push(item.g1 * k);
      const m2List = [];
      for (let k = 2; k <= 7; k++) if (H.gcd(k, d / item.g2) === 1) m2List.push(item.g2 * k);

      const m1 = R.pick(m1List);
      const m2 = R.pick(m2List);

      const correct = fmtPair(m1 * n, d, m2 * n, d);
      const wrongs = [
        fmtPair(m1 * n + d, d, m2 * n, d),
        fmtPair(m1 * n, d, m2 * n + d, d),
        fmtPair(Math.max(1, m1 * n - d), d, m2 * n, d),
        fmtPair(m1 * n, d, Math.max(1, m2 * n - d), d),
        fmtPair(m2 * n, d, m1 * n, d)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE130H',
          input: {
            mode: 'table',
            headers: ['×', 'F(' + n + ',' + d + ')'],
            rows: [
              [String(m1), '㉠'],
              [String(m2), '㉡']
            ],
            headerColor: R.pick(['초록', '파랑', '노랑', '분홍'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠ $= ' + m1 + ' \\times \\frac{' + n + '}{' + d + '} = ' + fmtMixed(m1 * n, d).slice(1, -1) + '$, ㉡ $= ' + m2 + ' \\times \\frac{' + n + '}{' + d + '} = ' + fmtMixed(m2 * n, d).slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 11 (번호 23, 24) - 3단계: 세 곱셈식의 계산 결과 짝 짓기 (선 잇기 대체 객관식)
  T.push({
    id: 'w52614',
    name: '분수의 곱셈 계산 결과 바르게 짝 짓기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      // (1) 진분수 × 자연수 또는 자연수 × 진분수
      const d1 = R.pick([8, 10, 12, 14]);
      const g1 = R.pick([2, 4].filter(g => d1 % g === 0));
      const m1 = g1 * R.pick([3, 5].filter(k => H.gcd(k, d1 / g1) === 1));
      const n1 = R.pick([3, 5, 7, 9].filter(x => x < d1 && H.gcd(x, d1) === 1));

      // (2) 자연수 × 진분수
      const d2 = R.pick([5, 6, 9, 10]);
      const m2 = R.int(11, 19);
      const n2 = R.pick([2, 3, 4, 5].filter(x => x < d2 && H.gcd(x, d2) === 1));

      // (3) 대분수 × 자연수
      const d3 = R.pick([6, 8, 9, 15]);
      const g3 = R.pick([2, 3].filter(g => d3 % g === 0));
      const m3 = g3 * R.pick([2, 3]);
      const w3 = R.int(1, 4);
      const n3 = R.pick([1, 2, 4, 5, 7, 8].filter(x => x < d3 && H.gcd(x, d3) === 1));

      const r1 = fmtMixed(n1 * m1, d1);
      const r2 = fmtMixed(m2 * n2, d2);
      const r3 = fmtMixed((w3 * d3 + n3) * m3, d3);

      const fmt3 = (a, b, c) => '㉠ ' + a + ', ㉡ ' + b + ', ㉢ ' + c;
      const correct = fmt3(r1, r2, r3);
      const wrongs = [
        fmt3(r2, r1, r3),
        fmt3(r1, r3, r2),
        fmt3(r3, r2, r1),
        fmt3(fmtMixed(n1 * m1 + d1, d1), r2, r3),
        fmt3(r1, fmtMixed(m2 * n2 + d2, d2), r3),
        fmt3(r1, r2, fmtMixed((w3 * d3 + n3) * m3 + d3, d3))
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢의 계산 결과를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: {
            lines: [
              '㉠ F(' + n1 + ',' + d1 + ') × ' + m1,
              '㉡ ' + m2 + ' × F(' + n2 + ',' + d2 + ')',
              '㉢ M(' + w3 + ',' + n3 + ',' + d3 + ') × ' + m3
            ],
            cols: 1,
            align: 'left'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠ $= ' + r1.slice(1, -1) + '$, ㉡ $= ' + r2.slice(1, -1) + '$, ㉢ $= ' + r3.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 12 (번호 25, 26) - 4단계: 공이 튀어 오르는 높이 구하기
  T.push({
    id: 'w52615',
    name: '땅에 닿았다가 튀어 오른 공의 높이 구하기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const d = R.pick([4, 5, 6, 8, 9, 10]);
      const cop = [];
      for (let n = 2; n < d; n++) if (H.gcd(n, d) === 1) cop.push(n);
      const n = R.pick(cop);
      const k = R.int(8, 18);
      const h = d * k;
      const ans = k * n;

      return {
        question: '$' + h + '\\text{ cm}$ 높이에서 공을 떨어뜨렸습니다. 공은 땅에 닿으면 떨어진 높이의 $\\frac{' + n + '}{' + d + '}$만큼 튀어 오릅니다. 공이 땅에 한 번 닿았다가 튀어 올랐을 때의 높이는 몇 $\\text{cm}$인지 구하세요.',
        figure: {
          tool: 'drawBallBouncew526',
          input: { height: h }
        },
        answer: ans,
        solution: '공이 한 번 튀어 오른 높이는 $' + h + ' \\times \\frac{' + n + '}{' + d + '} = ' + ans + '(\\text{cm})$이다.'
      };
    }
  });

  // 묶음 13 (번호 27, 28) - 3단계: 등분한 선분의 부분 길이 구하기
  T.push({
    id: 'w52616',
    name: '등분한 선분에서 부분의 길이 구하기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const divs = R.pick([6, 8, 9, 10, 12]);
      const targetIdx = R.int(3, divs - 2);
      const total = R.int(12, 50);

      const resN = total * targetIdx;
      const resD = divs;
      const fmtLen = (n, d) => fmtMixed(n, d).slice(0, -1) + '\\text{ m}$';
      const correct = fmtLen(resN, resD);
      const wrongs = [
        fmtLen(total * (targetIdx + 1), resD),
        fmtLen(total * (targetIdx - 1), resD),
        fmtLen(resN + resD, resD),
        fmtLen(Math.max(1, resN - resD), resD),
        fmtLen(resN + 1, resD)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림은 $' + total + '\\text{ m}$를 똑같이 $' + divs + '$' + H.josa(divs, '으로') + ' 나눈 것입니다. ㉠에 알맞은 길이를 고르세요.',
        figure: {
          tool: 'drawFracFlowWheelE181H',
          input: {
            mode: 'divLine',
            left: '0',
            right: total + ' m',
            divs: divs,
            targetIdx: targetIdx,
            label: '㉠'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '전체 $' + total + '\\text{ m}$의 $\\frac{' + targetIdx + '}{' + divs + '}$이므로 $' + total + ' \\times \\frac{' + targetIdx + '}{' + divs + '} = ' + fmtMixed(resN, resD).slice(1, -1) + '(\\text{m})$이다.'
      };
    }
  });

  // 묶음 14 (번호 29, 30) - 3단계: 단위 변환을 바르게/틀리게 말한 학생 찾기
  T.push({
    id: 'w52617',
    name: '단위와 분수의 곱셈을 바르게(틀리게) 말한 친구 찾기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const names = R.sample(['아린', '서하', '유환', '준오', '태빈', '지아', '민서', '도현', '수빈', '하준'], 5);
      const askRight = R.pick([true, false]);

      const mPool = [
        [1, 2, 50, 20], [1, 4, 25, 40], [3, 4, 75, 65], [1, 5, 20, 25],
        [2, 5, 40, 50], [3, 5, 60, 45], [4, 5, 80, 75], [3, 10, 30, 40], [7, 10, 70, 80]
      ];
      const lPool = [
        [1, 2, 500, 200], [1, 4, 250, 400], [3, 4, 750, 600], [1, 5, 200, 250],
        [2, 5, 400, 500], [3, 5, 600, 300], [4, 5, 800, 700], [3, 10, 300, 600]
      ];
      const hPool = [
        [1, 2, 30, 50], [1, 3, 20, 30], [2, 3, 40, 45], [1, 4, 15, 25],
        [3, 4, 45, 35], [1, 5, 12, 20], [2, 5, 24, 30], [1, 6, 10, 15], [5, 6, 50, 40]
      ];

      const mps = R.sample(mPool, 2), lps = R.sample(lPool, 2), hp = R.pick(hPool);
      const targetIdx = R.int(0, 4);
      const st = [
        { type: 'm', n: mps[0][0], d: mps[0][1], tVal: mps[0][2], fVal: mps[0][3] },
        { type: 'L', n: lps[0][0], d: lps[0][1], tVal: lps[0][2], fVal: lps[0][3] },
        { type: 'h', n: hp[0], d: hp[1], tVal: hp[2], fVal: hp[3] },
        { type: 'm', n: mps[1][0], d: mps[1][1], tVal: mps[1][2], fVal: mps[1][3] },
        { type: 'L', n: lps[1][0], d: lps[1][1], tVal: lps[1][2], fVal: lps[1][3] }
      ];
      const ord = R.shuffle([0, 1, 2, 3, 4]);
      const lines = [];
      for (let k = 0; k < 5; k++) {
        const i = ord[k];
        const isTrue = askRight ? (i === targetIdx) : (i !== targetIdx);
        const val = isTrue ? st[i].tVal : st[i].fVal;
        const josaEun = H.josa(st[i].n, '은는');
        if (st[i].type === 'm') {
          lines.push('· ' + names[k] + ' : 1 m의 F(' + st[i].n + ',' + st[i].d + ')' + josaEun + ' ' + val + ' cm야.');
        } else if (st[i].type === 'L') {
          lines.push('· ' + names[k] + ' : 1 L의 F(' + st[i].n + ',' + st[i].d + ')' + josaEun + ' ' + val + ' mL야.');
        } else {
          lines.push('· ' + names[k] + ' : 1시간의 F(' + st[i].n + ',' + st[i].d + ')' + josaEun + ' ' + val + '분이야.');
        }
      }
      const tName = names[ord.indexOf(targetIdx)];

      const correct = tName;
      const wrongs = names.filter(nm => nm !== tName);
      const ch = H.choices(R, correct, wrongs);
      const word = askRight ? '바르게' : '틀리게';

      return {
        question: '다음 중 ' + word + ' 말한 친구를 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: { lines: lines, cols: 1, align: 'left' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1\\text{ m} = 100\\text{ cm}$, $1\\text{ L} = 1000\\text{ mL}$, $1\\text{시간} = 60\\text{분}$이므로 ' + word + ' 말한 친구는 ' + correct + '이다.'
      };
    }
  });

  // 묶음 15 (번호 31) - 4단계: 가로·세로 곱셈 칸 빈칸 채우기
  T.push({
    id: 'w52618',
    name: '가로·세로 곱셈표에서 ㉠, ㉡에 알맞은 분수 구하기',
    pages: [31],
    level: 4,
    gen(R) {
      const start = R.pick([12, 15, 16, 18, 20, 24]);

      const d1List = [8, 9, 10, 12, 15, 16].filter(d => start % d !== 0 && H.gcd(start, d) > 1);
      const d1 = R.pick(d1List);
      const w1 = R.int(1, 2);
      const cop1 = [];
      for (let r = 1; r < d1; r++) if (H.gcd(r, d1) === 1) cop1.push(r);
      const r1 = R.pick(cop1);

      const d2List = [8, 9, 14, 15, 16, 20, 27].filter(d => d !== d1 && start % d !== 0 && H.gcd(start, d) > 1);
      const d2 = R.pick(d2List);
      const w2 = R.int(1, 2);
      const cop2 = [];
      for (let r = 1; r < d2; r++) if (H.gcd(r, d2) === 1) cop2.push(r);
      const r2 = R.pick(cop2);

      const nA = start * (w1 * d1 + r1);
      const nB = start * (w2 * d2 + r2);

      const correct = fmtPair(nA, d1, nB, d2);
      const wrongs = [
        fmtPair(nA + d1, d1, nB, d2),
        fmtPair(nA, d1, nB + d2, d2),
        fmtPair(Math.max(1, nA - d1), d1, nB, d2),
        fmtPair(nA, d1, Math.max(1, nB - d2), d2),
        fmtPair(nB, d2, nA, d1)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracFlowWheelE181H',
          input: {
            mode: 'mulGrid2x2',
            cells: [
              [String(start), 'M(' + w1 + ',' + r1 + ',' + d1 + ')'],
              ['M(' + w2 + ',' + r2 + ',' + d2 + ')', '']
            ],
            rowRes: ['㉠', ''],
            colRes: ['㉡', ''],
            color: R.pick(['초록', '파랑', '노랑', '분홍'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠ $= ' + start + ' \\times ' + w1 + '\\frac{' + r1 + '}{' + d1 + '} = ' + fmtMixed(nA, d1).slice(1, -1) + '$, ㉡ $= ' + start + ' \\times ' + w2 + '\\frac{' + r2 + '}{' + d2 + '} = ' + fmtMixed(nB, d2).slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 16 (번호 32) - 2단계: 곱셈식과 원래 수의 크기 비교
  T.push({
    id: 'w52619',
    name: '분수의 곱셈 크기 비교 (곱하는 수와 크기의 관계)',
    pages: [32],
    level: 2,
    gen(R) {
      const pool = [];
      for (let m = 2; m <= 6; m++) {
        for (let d = 3; d <= 7; d++) {
          for (let n = 1; n < d; n++) {
            if (H.gcd(n, d) === 1) {
              pool.push({
                L: m + ' \\times 1\\frac{' + n + '}{' + d + '}',
                R: m + '\\frac{' + n + '}{' + d + '}',
                rel: '>'
              });
              pool.push({
                L: m + ' \\times \\frac{' + n + '}{' + d + '}',
                R: String(m),
                rel: '<'
              });
              pool.push({
                L: '1\\frac{' + n + '}{' + d + '} \\times ' + m,
                R: '1\\frac{' + n + '}{' + d + '}',
                rel: '>'
              });
            }
          }
        }
      }
      const picked = R.sample(pool, 5);
      const target = picked[0];
      const flip = (rel) => rel === '>' ? '<' : '>';

      const correct = '$' + target.L + ' ' + target.rel + ' ' + target.R + '$';
      const wrongs = [
        '$' + target.L + ' ' + flip(target.rel) + ' ' + target.R + '$',
        '$' + target.L + ' = ' + target.R + '$',
        '$' + picked[1].L + ' ' + flip(picked[1].rel) + ' ' + picked[1].R + '$',
        '$' + picked[2].L + ' = ' + picked[2].R + '$',
        '$' + picked[3].L + ' ' + flip(picked[3].rel) + ' ' + picked[3].R + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '양변의 값을 계산하여 비교하면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 17 (번호 33) - 4단계: 두 분수 곱셈식의 계산 결과 크기 비교
  T.push({
    id: 'w52620',
    name: '두 분수 곱셈식의 계산 결과 크기 비교',
    pages: [33],
    level: 4,
    gen(R) {
      function makePair(R) {
        const d1 = R.pick([8, 12, 14, 15, 16, 20, 28]);
        const g1 = R.pick([2, 4, 7].filter(g => d1 % g === 0));
        const m1 = g1 * R.int(3, 9);
        const n1 = R.pick([3, 5, 7, 9, 11, 13, 15].filter(x => x < d1 && H.gcd(x, d1) === 1));
        const v1 = (m1 * n1) / d1;

        const d2 = R.pick([6, 8, 9, 10, 12]);
        const m2 = R.int(6, 14);
        const w2 = R.int(1, 2);
        const n2 = R.pick([1, 3, 5, 7].filter(x => x < d2 && H.gcd(x, d2) === 1));
        const v2 = (m2 * (w2 * d2 + n2)) / d2;

        const rel = v1 > v2 ? '>' : (v1 < v2 ? '<' : '=');
        return {
          L: m1 + ' \\times \\frac{' + n1 + '}{' + d1 + '}',
          R: m2 + ' \\times ' + w2 + '\\frac{' + n2 + '}{' + d2 + '}',
          rel: rel
        };
      }

      const items = [];
      while (items.length < 5) {
        const p = makePair(R);
        if (p.rel !== '=') items.push(p);
      }
      const target = items[0];
      const flip = (r) => r === '>' ? '<' : '>';

      const correct = '$' + target.L + ' ' + target.rel + ' ' + target.R + '$';
      const wrongs = [
        '$' + target.L + ' ' + flip(target.rel) + ' ' + target.R + '$',
        '$' + target.L + ' = ' + target.R + '$',
        '$' + items[1].L + ' ' + flip(items[1].rel) + ' ' + items[1].R + '$',
        '$' + items[2].L + ' ' + flip(items[2].rel) + ' ' + items[2].R + '$',
        '$' + items[3].L + ' = ' + items[3].R + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '두 계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '두 곱셈식을 각각 계산하여 비교하면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 18-A (번호 34, 35, 36) - 3단계: 진분수 × 진분수 격자 모형과 계산식 빈칸 4개
  T.push({
    id: 'w52621',
    name: '(진분수)×(진분수) 넓이 모형과 계산 과정',
    pages: [34, 35, 36],
    level: 3,
    gen(R) {
      const cols = R.pick([4, 5, 6, 7, 8]);
      const rows = R.pick([4, 5, 6, 7, 8]);
      const shadeCols = R.int(2, cols - 1);
      const shadeRows = R.int(1, rows - 1);

      const prodN = shadeCols * shadeRows;
      const prodD = cols * rows;

      const fmt4 = (a, b, c, d) => '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$, ㉣ $' + d + '$';
      const correct = fmt4(shadeRows, cols, prodN, prodD);
      const wrongs = [
        fmt4(cols, shadeRows, prodN, prodD),
        fmt4(shadeRows, cols, prodN + shadeCols, prodD),
        fmt4(shadeRows, rows, prodN, rows * rows),
        fmt4(shadeCols, cols, shadeCols * shadeCols, prodD),
        fmt4(shadeRows, cols, prodN, prodD + cols)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracVisualE182H',
          input: {
            mode: 'areaModel',
            cols: cols,
            rows: rows,
            shadeCols: shadeCols,
            shadeRows: shadeRows,
            expr: 'F(' + shadeCols + ',' + cols + ') × F(' + shadeRows + ',' + rows + ') = BIGF(' + shadeCols + ' × [㉠]|' + '[㉡] × ' + rows + ') = F([㉢],[㉣])'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + shadeCols + '}{' + cols + '} \\times \\frac{' + shadeRows + '}{' + rows + '} = \\frac{' + shadeCols + ' \\times ' + shadeRows + '}{' + cols + ' \\times ' + rows + '} = \\frac{' + prodN + '}{' + prodD + '}$이다.'
      };
    }
  });

  // 묶음 18-B (번호 37) - 3단계: 2단계 겹침 넓이 모형과 식 빈칸 2개
  T.push({
    id: 'w52622',
    name: '(진분수)×(진분수) 2단계 색칠 모형 보고 빈칸 채우기',
    pages: [37],
    level: 3,
    gen(R) {
      const d1 = R.pick([3, 4, 5, 6, 7]);
      const n1 = R.int(1, d1 - 1);
      const d2 = R.pick([3, 4, 5, 6]);
      const n2 = R.int(1, d2 - 1);
      const prodN = n1 * n2;

      const fmt2 = (a, b) => '㉠ $' + a + '$, ㉡ $' + b + '$';
      const correct = fmt2(n2, prodN);
      const wrongs = [
        fmt2(n1, prodN),
        fmt2(n2, prodN + n1),
        fmt2(d2 - n2, (d2 - n2) * n1),
        fmt2(n2, n1 + n2),
        fmt2(n2 + 1, prodN + n1)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOverlapAreaMulw526',
          input: { d1: d1, n1: n1, d2: d2, n2: n2 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '색칠한 $\\frac{' + n1 + '}{' + d1 + '}$의 $\\frac{' + n2 + '}{' + d2 + '}$만큼이므로 $\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + prodN + '}{' + (d1 * d2) + '}$이다.'
      };
    }
  });

  // 묶음 19 (번호 38, 39) - 4단계: 대분수 × 대분수 가분수 약분 과정 빈칸 채우기
  T.push({
    id: 'w52623',
    name: '(대분수)×(대분수) 약분 계산 과정 빈칸 채우기',
    pages: [38, 39],
    level: 4,
    gen(R) {
      const isIntCase = R.pick([true, false]);
      if (isIntCase) {
        // 번호 38 꼴: 두 분모가 모두 1로 약분되어 자연수가 되는 경우
        const d1 = R.pick([3, 4, 5, 6, 7]);
        const d2 = R.pick([3, 4, 5, 6, 7].filter(x => x !== d1));
        const a = R.int(2, 4);
        const b = R.int(2, 4);
        const N1 = d2 * a;
        const N2 = d1 * b;
        if (N1 > d1 && N1 % d1 !== 0 && N2 > d2 && N2 % d2 !== 0) {
          const w1 = Math.floor(N1 / d1), r1 = N1 % d1;
          const w2 = Math.floor(N2 / d2), r2 = N2 % d2;
          const prod = a * b;
          const fmt3 = (x, y, z) => '㉠ $' + x + '$, ㉡ $' + y + '$, ㉢ $' + z + '$';
          const correct = fmt3(a, b, prod);
          const wrongs = [
            fmt3(b, a, prod),
            fmt3(a, b, prod + a),
            fmt3(a + 1, b, (a + 1) * b),
            fmt3(a, b + 1, a * (b + 1)),
            fmt3(a, b, a + b)
          ];
          const ch = H.choices(R, correct, wrongs);
          return {
            question: '계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
            figure: {
              tool: 'drawFracSlashCalcE181H',
              input: {
                mode: 'equation',
                steps: [
                  'M(' + w1 + ',' + r1 + ',' + d1 + ') × M(' + w2 + ',' + r2 + ',' + d2 + ') =',
                  { type: 'frac', n: String(N1), d: String(d1), nSlash: true, nTopBox: '㉠', dSlash: true, dBot: '1' },
                  '×',
                  { type: 'frac', n: String(N2), d: String(d2), nSlash: true, nTopBox: '㉡', dSlash: true, dBot: '1' },
                  '= [㉢]'
                ]
              }
            },
            choices: ch.choices,
            answer: ch.answer,
            solution: '$\\frac{' + N1 + '}{' + d1 + '} \\times \\frac{' + N2 + '}{' + d2 + '}$에서 약분하면 ㉠ $= ' + a + '$, ㉡ $= ' + b + '$이고 곱한 값 ㉢ $= ' + prod + '$이다.'
          };
        }
      }

      // 번호 39 꼴: 한쪽은 1, 다른 쪽은 분모가 남아 대분수가 되는 경우
      const d1 = R.pick([3, 5, 7]);
      const bBot = R.pick([2, 3, 4].filter(x => H.gcd(x, d1) === 1));
      const g = R.pick([3, 5, 7, 11].filter(x => x > bBot && x > d1 && x !== d1));
      const N1 = g;
      const d2 = g * bBot;
      const aTop = R.pick([5, 7, 9, 11, 13, 15, 17].filter(x => x > bBot && H.gcd(x, bBot) === 1 && (d1 * x) > d2));
      const N2 = d1 * aTop;

      const w1 = Math.floor(N1 / d1), r1 = N1 % d1;
      const w2 = Math.floor(N2 / d2), r2 = N2 % d2;

      const fmt4 = (a, b, c, mStr) => '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$, ㉣ ' + mStr;
      const correct = fmt4(aTop, bBot, aTop, fmtMixed(aTop, bBot));
      const wrongs = [
        fmt4(bBot, aTop, aTop, fmtMixed(aTop, bBot)),
        fmt4(aTop, bBot, aTop + 1, fmtMixed(aTop + 1, bBot)),
        fmt4(aTop, bBot, aTop, fmtMixed(aTop + bBot, bBot)),
        fmt4(aTop + 1, bBot, aTop + 1, fmtMixed(aTop + 1, bBot)),
        fmt4(aTop, bBot + 1, aTop, fmtMixed(aTop, bBot + 1))
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracSlashCalcE181H',
          input: {
            mode: 'equation',
            steps: [
              'M(' + w1 + ',' + r1 + ',' + d1 + ') × M(' + w2 + ',' + r2 + ',' + d2 + ') =',
              { type: 'frac', n: String(N1), d: String(d1), nSlash: true, nTop: '1', dSlash: true, dBot: '1' },
              '×',
              { type: 'frac', n: String(N2), d: String(d2), nSlash: true, nTopBox: '㉠', dSlash: true, dBotBox: '㉡' },
              '= F([㉢],' + bBot + ') = [㉣]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + N1 + '}{' + d1 + '} \\times \\frac{' + N2 + '}{' + d2 + '} = \\frac{' + aTop + '}{' + bBot + '} = ' + fmtMixed(aTop, bBot).slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 20 (번호 40, 41, 42, 43) - 2단계: 진분수 × 진분수 계산하기
  T.push({
    id: 'w52624',
    name: '(진분수)×(진분수) 계산하기',
    pages: [40, 41, 42, 43],
    level: 2,
    gen(R) {
      const d1 = R.pick([3, 4, 5, 6, 7, 8, 9]);
      const n1 = R.pick([1, 2, 3, 4, 5, 7].filter(x => x < d1 && H.gcd(x, d1) === 1));
      const d2 = R.pick([5, 7, 8, 9, 10, 11, 12, 14]);
      const n2 = R.pick([1, 2, 3, 4, 5, 7, 9].filter(x => x < d2 && H.gcd(x, d2) === 1));

      const resN = n1 * n2;
      const resD = d1 * d2;
      const g = H.gcd(resN, resD);
      const sN = resN / g, sD = resD / g;

      const correct = fmtMixed(sN, sD);
      const wrongs = [
        fmtMixed(sN + 1, sD),
        fmtMixed(Math.max(1, sN - 1), sD),
        fmtMixed(sN, sD + 2),
        fmtMixed(sN + 2, sD),
        fmtMixed(sN, Math.max(2, sD - 1)),
        fmtMixed(sN + 3, sD),
        fmtMixed(sN, sD + 1),
        fmtMixed(sN * 2, sD),
        fmtMixed(sN, sD * 2),
        fmtMixed(sN + 4, sD)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 식을 계산한 결과를 고르세요.\n$$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '}$$'.replace(/\$\$/g, '$'),
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} = ' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 21 (번호 44, 45) - 3단계: 약분이 두 번 이상 되는 진분수 × 진분수
  T.push({
    id: 'w52625',
    name: '약분이 있는 (진분수)×(진분수) 계산하기',
    pages: [44, 45],
    level: 3,
    gen(R) {
      const p1 = R.pick([7, 11, 13, 17, 19]);
      const k1 = R.pick([2, 3]);
      const d2 = p1 * k1; // 33, 39 등

      const g2 = R.pick([4, 5, 6, 8, 9].filter(g => [2, 3, 4].some(x => x < d2 / g && H.gcd(x, k1) === 1)));
      const a = R.pick([2, 3, 4].filter(x => x < d2 / g2 && H.gcd(x, k1) === 1));
      const b = R.pick([3, 4, 5, 7, 9].filter(x => x > a && H.gcd(x, a) === 1));

      const n1 = p1;
      const d1 = g2 * b;
      const n2 = g2 * a;
      // n1/d1 * n2/d2 = (p1 / (g2*b)) * ((g2*a) / (p1*k1)) = a / (b * k1)
      const resN = a;
      const resD = b * k1;

      const correct = fmtMixed(resN, resD);
      const wrongs = [
        fmtMixed(resN + 1, resD),
        fmtMixed(Math.max(1, resN - 1), resD),
        fmtMixed(resN, b),
        fmtMixed(resN + 2, resD),
        fmtMixed(resN, resD + k1),
        fmtMixed(resN + 3, resD),
        fmtMixed(resN, resD + 1),
        fmtMixed(resN * 2, resD),
        fmtMixed(resN, resD * 2),
        fmtMixed(resN + 4, resD),
        fmtMixed(resN * 3, resD),
        fmtMixed(resN + 5, resD),
        fmtMixed(resN, resD + 2),
        fmtMixed(resN, resD + 3)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 식을 계산한 결과를 고르세요.\n$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '}$',
        choices: ch.choices,
        answer: ch.answer,
        solution: '분자와 분모를 약분하여 계산하면 $\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} = ' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 22 (번호 46, 47, 48, 49, 50) - 3단계: 대분수 × 대분수 계산하기
  T.push({
    id: 'w52626',
    name: '(대분수)×(대분수) 계산하기',
    pages: [46, 47, 48, 49, 50],
    level: 3,
    gen(R) {
      const d1 = R.pick([3, 4, 5, 6, 7, 8]);
      const w1 = R.int(1, 4);
      const r1 = R.pick([1, 2, 3, 4, 5, 7].filter(x => x < d1 && H.gcd(x, d1) === 1));

      const d2 = R.pick([4, 5, 6, 7, 9, 10, 12, 15]);
      const w2 = R.int(1, 3);
      const r2 = R.pick([1, 2, 3, 4, 5, 6, 7].filter(x => x < d2 && H.gcd(x, d2) === 1));

      const N1 = w1 * d1 + r1;
      const N2 = w2 * d2 + r2;
      const resN = N1 * N2;
      const resD = d1 * d2;

      const correct = fmtMixed(resN, resD);
      const g = H.gcd(resN, resD);
      const sN = resN / g, sD = resD / g;
      const wrongs = [
        fmtMixed(sN + sD, sD),
        fmtMixed(Math.max(1, sN - sD), sD),
        fmtMixed(sN + 1, sD),
        fmtMixed(Math.max(1, sN - 1), sD),
        fmtMixed(w1 * w2 * d1 * d2 + r1 * r2, d1 * d2)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 식을 계산한 결과를 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: {
            lines: ['M(' + w1 + ',' + r1 + ',' + d1 + ') × M(' + w2 + ',' + r2 + ',' + d2 + ')'],
            cols: 1,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + '\\frac{' + r1 + '}{' + d1 + '} \\times ' + w2 + '\\frac{' + r2 + '}{' + d2 + '} = \\frac{' + N1 + '}{' + d1 + '} \\times \\frac{' + N2 + '}{' + d2 + '} = ' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 23 (번호 51) - 3단계: 세 분수의 곱 구하기
  T.push({
    id: 'w52627',
    name: '세 분수의 곱 구하기',
    pages: [51],
    level: 3,
    gen(R) {
      const d1 = R.pick([6, 8, 9, 10, 12]);
      const n1 = R.pick([1, 3, 5, 7].filter(x => x < d1 && H.gcd(x, d1) === 1));

      const d2 = R.pick([3, 4, 5, 6]);
      const w2 = 1;
      const r2 = R.pick([1, 2, 3, 4, 5].filter(x => x < d2 && H.gcd(x, d2) === 1));
      const N2 = w2 * d2 + r2;

      const d3 = N2; // 약분이 깔끔하게 되도록
      const n3 = R.pick([1, 2, 3, 4].filter(x => x < d3 && H.gcd(x, d3) === 1));

      const resN = n1 * N2 * n3;
      const resD = d1 * d2 * d3;
      const g = H.gcd(resN, resD);
      const sN = resN / g, sD = resD / g;

      const correct = fmtMixed(sN, sD);
      const wrongs = [
        fmtMixed(sN + 1, sD),
        fmtMixed(Math.max(1, sN - 1), sD),
        fmtMixed(sN, sD + d2),
        fmtMixed(sN + 2, sD),
        fmtMixed(sN, Math.max(2, sD - 2)),
        fmtMixed(sN + 3, sD),
        fmtMixed(sN, sD + 1),
        fmtMixed(sN * 2, sD),
        fmtMixed(sN, sD * 2),
        fmtMixed(sN + 4, sD)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '세 분수의 곱을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: {
            lines: ['F(' + n1 + ',' + d1 + ')      M(' + w2 + ',' + r2 + ',' + d2 + ')      F(' + n3 + ',' + d3 + ')'],
            cols: 1,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\times ' + w2 + '\\frac{' + r2 + '}{' + d2 + '} \\times \\frac{' + n3 + '}{' + d3 + '} = \\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + N2 + '}{' + d2 + '} \\times \\frac{' + n3 + '}{' + d3 + '} = ' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 24 (번호 52) - 3단계: ㉠ × ㉡ × ㉢ 구하기
  T.push({
    id: 'w52628',
    name: '세 수 ㉠×㉡×㉢의 값 구하기',
    pages: [52],
    level: 3,
    gen(R) {
      const k = R.pick([2, 3, 4]);
      const c = R.pick([3, 4, 5, 6]); // ㉢ 자연수
      const d1 = c * k; // ㉠의 분모
      const n1 = R.pick([3, 5, 7, 9, 11].filter(x => x < d1 && H.gcd(x, d1) === 1));

      const b = R.pick([2, 3, 4].filter(x => H.gcd(x, n1) === 1));
      const d2 = n1 * b; // ㉡의 분모
      const n2 = R.pick([3, 5, 7, 9, 11, 13].filter(x => x < d2 && H.gcd(x, d2) === 1));

      const resN = n1 * n2 * c;
      const resD = d1 * d2;
      const g = H.gcd(resN, resD);
      const sN = resN / g, sD = resD / g;

      const correct = fmtMixed(sN, sD);
      const wrongs = [
        fmtMixed(sN + sD, sD),
        fmtMixed(sN + 1, sD),
        fmtMixed(Math.max(1, sN - 1), sD),
        fmtMixed(sN + 2, sD),
        fmtMixed(sN, sD + 1),
        fmtMixed(sN + 3, sD),
        fmtMixed(sN, sD + 1),
        fmtMixed(sN * 2, sD),
        fmtMixed(sN, sD * 2),
        fmtMixed(sN + 4, sD)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음에서 ㉠ $\\times$ ㉡ $\\times$ ㉢의 값을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: {
            lines: ['㉠ F(' + n1 + ',' + d1 + ')      ㉡ F(' + n2 + ',' + d2 + ')      ㉢ ' + c],
            cols: 1,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠ $\\times$ ㉡ $\\times$ ㉢ $= \\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} \\times ' + c + ' = ' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  return {
    unit: 'w526',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w526',e)}}
