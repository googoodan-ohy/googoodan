// ---- w204
if(!CALLS['w204']){CALLS['w204']=1;try{
function svgBoxW204(x, y, w, h, label, fill) {
  const bg = fill || '#D9F0E9';
  let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + bg + '" stroke="#176E5C" stroke-width="1.6"/>';
  if (label && label !== '□') {
    s += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5.5) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + label + '</text>';
  }
  return s;
}

/**
 * drawCountFramesw204(input) : 이어 세기·거꾸로 세기 수 배열과 10칸 수판을 함께 그린다.
 * 필드: mode('add'|'sub'), a(시작 수), b(더하거나 빼는 수), blanks(['㉠','㉡','㉢'])
 * 예시: { mode: 'add', a: 17, b: 5, blanks: ['㉠','㉡','㉢'] }
 */
function drawCountFramesw204(input) {
  const mode = input.mode || 'add';
  const a = input.a;
  const b = input.b;
  const blanks = input.blanks || ['㉠', '㉡', '㉢'];
  const nItems = b + 1;
  const W = 336;
  const frames = Math.ceil((mode === 'add' ? a + b : a) / 10);
  const fRows = Math.ceil(frames / 2);
  const H = 82 + fRows * 58 + 8;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  const span = Math.min(284, (nItems - 1) * 40);
  const dx = span / (nItems - 1);
  const x0 = (W - span) / 2;
  const cy = 28;

  for (let i = 0; i < nItems; i++) {
    const cx = x0 + i * dx;
    if (mode === 'add') {
      const bi = i - (nItems - blanks.length);
      if (bi >= 0) {
        out += svgBoxW204(cx - 15, cy - 14, 30, 28, blanks[bi]);
      } else {
        out += '<text x="' + cx + '" y="' + (cy + 5.5) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + (a + i) + '</text>';
      }
    } else {
      if (i < blanks.length) {
        out += svgBoxW204(cx - 15, cy - 14, 30, 28, blanks[i]);
      } else {
        const val = a - b + i;
        out += '<text x="' + cx + '" y="' + (cy + 5.5) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + val + '</text>';
      }
    }
  }

  const ay = 48;
  for (let i = 0; i < nItems - 1; i++) {
    const x1 = x0 + i * dx + 3;
    const x2 = x0 + (i + 1) * dx - 3;
    const mx = (x1 + x2) / 2;
    out += '<path d="M ' + x1 + ' ' + ay + ' Q ' + mx + ' ' + (ay + 13) + ' ' + x2 + ' ' + ay + '" fill="none" stroke="#ED764B" stroke-width="1.6"/>';
    if (mode === 'add') {
      out += '<polygon points="' + x2 + ',' + ay + ' ' + (x2 - 6) + ',' + (ay + 1) + ' ' + (x2 - 3) + ',' + (ay + 6) + '" fill="#ED764B"/>';
    } else {
      out += '<polygon points="' + x1 + ',' + ay + ' ' + (x1 + 6) + ',' + (ay + 1) + ' ' + (x1 + 3) + ',' + (ay + 6) + '" fill="#ED764B"/>';
    }
  }

  const cell = 24;
  let rem = a;
  for (let f = 0; f < frames; f++) {
    const r = Math.floor(f / 2);
    const c = f % 2;
    const fx = c === 0 ? 32 : 184;
    const fy = 78 + r * 58;
    out += '<rect x="' + fx + '" y="' + fy + '" width="' + (cell * 5) + '" height="' + (cell * 2) + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    for (let k = 1; k < 5; k++) {
      out += '<line x1="' + (fx + k * cell) + '" y1="' + fy + '" x2="' + (fx + k * cell) + '" y2="' + (fy + cell * 2) + '" stroke="#176E5C" stroke-width="1.1"/>';
    }
    out += '<line x1="' + fx + '" y1="' + (fy + cell) + '" x2="' + (fx + cell * 5) + '" y2="' + (fy + cell) + '" stroke="#176E5C" stroke-width="1.1"/>';
    const put = Math.min(10, rem);
    rem -= put;
    for (let m = 0; m < put; m++) {
      const mr = Math.floor(m / 5);
      const mc = m % 5;
      const ccx = fx + mc * cell + cell / 2;
      const ccy = fy + mr * cell + cell / 2;
      out += '<circle cx="' + ccx + '" cy="' + ccy + '" r="7.5" fill="#D9F0E9" stroke="#1B3A5B" stroke-width="1.5"/>';
    }
  }

  out += '</svg>';
  return out;
}

/**
 * drawHorizAndVertw204(input) : 가로셈과 세로셈을 나란히 그린다.
 * 필드: a(앞 수), b(뒤 수), op('+'|'−')
 * 예시: { a: 25, b: 8, op: '−' }
 */
function drawHorizAndVertw204(input) {
  const a = String(input.a);
  const b = String(input.b);
  const op = input.op === '-' ? '−' : (input.op || '−');
  const W = 300;
  const H = 98;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="8" y="8" width="284" height="82" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  out += '<text x="78" y="54" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + a + ' ' + op + ' ' + b + '</text>';

  const onesX = 252;
  const tensX = 224;
  const opX = 192;
  if (a.length >= 2) {
    out += '<text x="' + tensX + '" y="38" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + a[a.length - 2] + '</text>';
  }
  out += '<text x="' + onesX + '" y="38" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + a[a.length - 1] + '</text>';

  out += '<text x="' + opX + '" y="66" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + op + '</text>';
  if (b.length >= 2) {
    out += '<text x="' + tensX + '" y="66" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + b[b.length - 2] + '</text>';
  }
  out += '<text x="' + onesX + '" y="66" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + b[b.length - 1] + '</text>';
  out += '<line x1="178" y1="76" x2="268" y2="76" stroke="#1B3A5B" stroke-width="1.8"/>';
  out += '</svg>';
  return out;
}

/**
 * drawBeadTubsw204(input) : 두 통에 담긴 색 구슬을 개수에 맞게 그린다.
 * 필드: count1(왼쪽 개수), color1(왼쪽 색 이름), count2(오른쪽 개수), color2(오른쪽 색 이름)
 * 예시: { count1: 15, color1: '파란색', count2: 9, color2: '빨간색' }
 */
function drawBeadTubsw204(input) {
  const cmap = {
    '파란색': '#4A90E2',
    '빨간색': '#E2553A',
    '노란색': '#F2C94C',
    '초록색': '#4CAF50',
    '보라색': '#9B6DD7'
  };
  const c1 = cmap[input.color1] || '#4A90E2';
  const c2 = cmap[input.color2] || '#E2553A';
  const W = 300;
  const H = 128;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="10" y="8" width="280" height="112" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';

  function drawTub(cx, cnt, col) {
    let s = '';
    s += '<polygon points="' + (cx - 48) + ',56 ' + (cx + 48) + ',56 ' + (cx + 36) + ',108 ' + (cx - 36) + ',108" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    for (let i = 0; i < cnt; i++) {
      const r = Math.floor(i / 5);
      const c = i % 5;
      const bx = cx - 26 + c * 13 + (r % 2 === 1 ? 2 : -2);
      const by = 96 - r * 12;
      s += '<circle cx="' + bx + '" cy="' + by + '" r="6" fill="' + col + '" stroke="#1B3A5B" stroke-width="1.2"/>';
    }
    s += '<path d="M ' + (cx - 48) + ' 56 L ' + (cx + 48) + ' 56" stroke="#176E5C" stroke-width="2"/>';
    return s;
  }

  out += drawTub(88, input.count1, c1);
  out += drawTub(212, input.count2, c2);
  out += '</svg>';
  return out;
}

/**
 * drawTwoWaysAddw204(input) : 두 자리 수의 덧셈을 두 가지 방법(㉠, ㉡, ㉢)으로 나타낸 식을 그린다.
 * 필드: subMode('makeTen'|'tensFirst'), a, b
 * 예시: { subMode: 'makeTen', a: 38, b: 27 }
 */
function drawTwoWaysAddw204(input) {
  const a = input.a;
  const b = input.b;
  const d = 10 - (a % 10);
  const aNext = a + d;
  const W = 332;
  const H = 196;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="8" y="8" width="316" height="180" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';

  if (input.subMode === 'makeTen') {
    const b1 = Math.floor(b / 10) * 10 + d;
    const b2 = b - b1;
    out += '<text x="18" y="40" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">(1)</text>';
    out += '<text x="236" y="40" text-anchor="end" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + a + ' + ' + b + ' = ' + a + ' + ' + b1 + ' +</text>';
    out += svgBoxW204(242, 20, 38, 28, '㉠');

    out += '<text x="196" y="78" text-anchor="end" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">= ' + (a + b1) + ' + ' + b2 + ' =</text>';
    out += svgBoxW204(202, 58, 42, 28, '㉢');

    out += '<line x1="18" y1="100" x2="314" y2="100" stroke="#AEDDCF" stroke-width="1.4"/>';

    out += '<text x="18" y="132" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">(2)</text>';
    out += '<text x="236" y="132" text-anchor="end" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + a + ' + ' + b + ' = ' + aNext + ' + ' + b + ' −</text>';
    out += svgBoxW204(242, 112, 38, 28, '㉡');

    out += '<text x="196" y="170" text-anchor="end" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">= ' + (aNext + b) + ' − ' + d + ' =</text>';
    out += svgBoxW204(202, 150, 42, 28, '㉢');
  } else {
    const bTens = Math.floor(b / 10) * 10;
    const bOnes = b % 10;
    out += '<text x="18" y="40" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">(1)</text>';
    out += '<text x="170" y="40" text-anchor="end" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + a + ' + ' + b + ' = ' + a + ' +</text>';
    out += svgBoxW204(176, 20, 42, 28, '㉠');
    out += '<text x="224" y="40" text-anchor="start" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">+ ' + bOnes + '</text>';

    out += '<text x="196" y="78" text-anchor="end" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">= ' + (a + bTens) + ' + ' + bOnes + ' =</text>';
    out += svgBoxW204(202, 58, 42, 28, '㉢');

    out += '<line x1="18" y1="100" x2="314" y2="100" stroke="#AEDDCF" stroke-width="1.4"/>';

    out += '<text x="18" y="132" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">(2)</text>';
    out += '<text x="50" y="132" text-anchor="start" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + a + ' + ' + b + ' = ' + aNext + ' + ' + b + ' − ' + d + '</text>';

    out += '<text x="114" y="170" text-anchor="end" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">=</text>';
    out += svgBoxW204(120, 150, 42, 28, '㉡');
    out += '<text x="191" y="170" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">− ' + d + ' =</text>';
    out += svgBoxW204(220, 150, 42, 28, '㉢');
  }

  out += '</svg>';
  return out;
}

/**
 * drawBase10Addw204(input) : 두 상자의 십 모형·일 모형과 아래 덧셈식(□)을 그린다.
 * 필드: a(왼쪽 두 자리 수), b(오른쪽 두 자리 수), blank('□')
 * 예시: { a: 95, b: 34, blank: '□' }
 */
function drawBase10Addw204(input) {
  if (input && (input.mode === 'potatoField' || input.leftCount != null || input.rightCount != null || input.leftName != null)) {
    const leftName = String(input.leftName || '시우');
    const rightName = String(input.rightName || '도희');
    const leftCount = Math.max(0, Math.min(100, Math.floor(Number(input.leftCount != null ? input.leftCount : (input.a != null ? input.a : 0)))));
    const rightCount = Math.max(0, Math.min(100, Math.floor(Number(input.rightCount != null ? input.rightCount : (input.b != null ? input.b : 0)))));
    const INK = '#2e2f3e';
    const W = 460, H = 264;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="8" y="8" width="' + (W - 16) + '" height="' + (H - 16) + '" rx="14" fill="#edd3b0" stroke="#d4b48c" stroke-width="2"/>';
    for (let i = 0; i < 7; i++) {
      const px = 46 + i * 61;
      s += '<line x1="' + px + '" y1="42" x2="' + px + '" y2="20" stroke="#3a9a4a" stroke-width="2.6"/>';
      s += '<ellipse cx="' + (px - 9) + '" cy="26" rx="9" ry="4.5" fill="#5cc46a" stroke="' + INK + '" stroke-width="1.4"/>';
      s += '<ellipse cx="' + (px + 9) + '" cy="29" rx="9" ry="4.5" fill="#5cc46a" stroke="' + INK + '" stroke-width="1.4"/>';
    }
    function drawSack(cx, cy) {
      let b = '<path d="M' + (cx - 6) + ',' + (cy - 13) + ' L' + (cx + 6) + ',' + (cy - 13) + ' L' + (cx + 4) + ',' + (cy - 8) + ' L' + (cx - 4) + ',' + (cy - 8) + ' Z" fill="#b8864b" stroke="' + INK + '" stroke-width="1.4"/>';
      b += '<rect x="' + (cx - 14) + '" y="' + (cy - 9) + '" width="28" height="23" rx="8" fill="#c89a64" stroke="' + INK + '" stroke-width="1.6"/>';
      b += '<line x1="' + (cx - 7) + '" y1="' + (cy - 9) + '" x2="' + (cx + 7) + '" y2="' + (cy - 9) + '" stroke="#7a5230" stroke-width="2.2"/>';
      b += '<rect x="' + (cx - 10) + '" y="' + (cy - 4) + '" width="20" height="14" rx="4" fill="#fff8ee" stroke="#9c7a56" stroke-width="1"/>';
      b += '<text x="' + cx + '" y="' + (cy + 7) + '" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="' + INK + '">10</text>';
      return b;
    }
    function drawPotato(cx, cy) {
      let p = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="9.5" ry="6" fill="#d9a86c" stroke="' + INK + '" stroke-width="1.5"/>';
      p += '<circle cx="' + (cx - 3.5) + '" cy="' + (cy - 1) + '" r="0.9" fill="#8b5a2b"/>';
      p += '<circle cx="' + (cx + 3) + '" cy="' + (cy + 1.5) + '" r="0.9" fill="#8b5a2b"/>';
      return p;
    }
    function drawKid(cx, cy, shirt) {
      let k = '<circle cx="' + cx + '" cy="' + (cy - 18) + '" r="11" fill="#ffe0c2" stroke="' + INK + '" stroke-width="1.6"/>';
      k += '<path d="M' + (cx - 11) + ',' + (cy - 20) + ' Q' + cx + ',' + (cy - 33) + ' ' + (cx + 11) + ',' + (cy - 20) + ' Z" fill="#4a3728"/>';
      k += '<circle cx="' + (cx - 3.5) + '" cy="' + (cy - 17) + '" r="1.3" fill="' + INK + '"/><circle cx="' + (cx + 3.5) + '" cy="' + (cy - 17) + '" r="1.3" fill="' + INK + '"/>';
      k += '<path d="M' + (cx - 11) + ',' + (cy - 6) + ' Q' + cx + ',' + (cy - 9) + ' ' + (cx + 11) + ',' + (cy - 6) + ' L' + (cx + 13) + ',' + (cy + 10) + ' L' + (cx - 13) + ',' + (cy + 10) + ' Z" fill="' + shirt + '" stroke="' + INK + '" stroke-width="1.6"/>';
      return k;
    }
    function drawSide(x0, w, name, shirt, count) {
      let g = '';
      const cx = x0 + w / 2;
      g += drawKid(x0 + 46, 86, shirt);
      g += '<rect x="' + (x0 + 82) + '" y="62" width="106" height="30" rx="15" fill="#fff8ee" stroke="#c8a278" stroke-width="1.6"/>';
      g += '<text x="' + (x0 + 135) + '" y="82" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + INK + '">' + name + '</text>';
      const matY = 104, matH = 140;
      g += '<rect x="' + x0 + '" y="' + matY + '" width="' + w + '" height="' + matH + '" rx="10" fill="#fff8ee" stroke="#c8a278" stroke-width="1.6"/>';
      const tens = Math.floor(count / 10), ones = count % 10;
      const tenRows = tens > 5 ? 2 : (tens > 0 ? 1 : 0);
      const oneRows = ones > 5 ? 2 : (ones > 0 ? 1 : 0);
      let curY = tenRows === 1 && oneRows <= 1 ? matY + 34 : matY + 24;
      for (let i = 0; i < tens; i++) {
        const r = Math.floor(i / 5), c = i % 5, rowCnt = r === 0 ? Math.min(5, tens) : tens - 5;
        g += drawSack(cx - ((rowCnt - 1) * 37) / 2 + c * 37, curY + r * 35);
      }
      if (tens > 0 && ones > 0) {
        const divY = curY + (tenRows - 1) * 35 + 21;
        g += '<line x1="' + (x0 + 12) + '" y1="' + divY + '" x2="' + (x0 + w - 12) + '" y2="' + divY + '" stroke="#e2ccb0" stroke-width="1.2" stroke-dasharray="4,3"/>';
      }
      const oneStartY = tens === 0 ? (matY + (oneRows === 1 ? 70 : 54)) : (curY + (tenRows - 1) * 35 + (tenRows === 2 ? 36 : 42));
      const oneGapY = tenRows === 2 && oneRows === 2 ? 20 : 24;
      for (let i = 0; i < ones; i++) {
        const r = Math.floor(i / 5), c = i % 5, rowCnt = r === 0 ? Math.min(5, ones) : ones - 5;
        g += drawPotato(cx - ((rowCnt - 1) * 28) / 2 + c * 28, oneStartY + r * oneGapY);
      }
      return g;
    }
    s += drawSide(18, 206, leftName, '#f05454', leftCount);
    s += '<line x1="230" y1="54" x2="230" y2="242" stroke="#d4b48c" stroke-width="1.5" stroke-dasharray="4,4"/>';
    s += drawSide(236, 206, rightName, '#ff85b8', rightCount);
    s += '</svg>';
    return s;
  }
  const a = input.a;
  const b = input.b;
  const blank = input.blank || '□';
  const aT = Math.floor(a / 10), aO = a % 10;
  const bT = Math.floor(b / 10), bO = b % 10;
  const aCols = aT + (aO > 0 ? (aO > 5 ? 2 : 1) : 0);
  const bCols = bT + (bO > 0 ? (bO > 5 ? 2 : 1) : 0);
  const w1 = aCols * 11 + 16;
  const w2 = bCols * 11 + 16;
  const gap = 14;
  const W = 336;
  const H = 138;
  const x1 = Math.floor((W - (w1 + gap + w2)) / 2);
  const x2 = x1 + w1 + gap;

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  function drawBlocksBox(bx, bw, tens, ones) {
    let s = '<rect x="' + bx + '" y="8" width="' + bw + '" height="76" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    const sx = bx + 9;
    for (let t = 0; t < tens; t++) {
      const rx = sx + t * 11;
      s += '<rect x="' + rx + '" y="16" width="8" height="60" fill="#AEDDCF" stroke="#176E5C" stroke-width="1"/>';
      for (let k = 1; k < 10; k++) {
        s += '<line x1="' + rx + '" y1="' + (16 + k * 6) + '" x2="' + (rx + 8) + '" y2="' + (16 + k * 6) + '" stroke="#176E5C" stroke-width="0.7"/>';
      }
    }
    for (let u = 0; u < ones; u++) {
      const uc = Math.floor(u / 5);
      const ur = u % 5;
      const ux = sx + (tens + uc) * 11;
      const uy = 68 - ur * 11;
      s += '<rect x="' + ux + '" y="' + uy + '" width="8" height="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1"/>';
    }
    return s;
  }

  out += drawBlocksBox(x1, w1, aT, aO);
  out += drawBlocksBox(x2, w2, bT, bO);

  out += '<text x="172" y="118" text-anchor="end" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + a + ' + ' + b + ' =</text>';
  out += svgBoxW204(180, 96, 54, 32, blank);
  out += '</svg>';
  return out;
}

/**
 * drawWrongAddw204(input) : 잘못 계산한 덧셈 세로셈과 고쳐 쓰는 세로셈(㉠), 이유 상자(㉡)를 그린다.
 * 필드: a, b, wrongSum
 * 예시: { a: 56, b: 74, wrongSum: 120 }
 */
function drawWrongAddw204(input) {
  const a = String(input.a);
  const b = String(input.b);
  const ws = String(input.wrongSum);
  const W = 328;
  const H = 194;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  out += '<rect x="16" y="10" width="118" height="106" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  out += '<text x="86" y="38" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">' + a[0] + '</text>';
  out += '<text x="110" y="38" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">' + a[1] + '</text>';
  out += '<text x="38" y="66" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">+</text>';
  out += '<text x="86" y="66" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">' + b[0] + '</text>';
  out += '<text x="110" y="66" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">' + b[1] + '</text>';
  out += '<line x1="28" y1="76" x2="122" y2="76" stroke="#1B3A5B" stroke-width="1.6"/>';
  for (let i = 0; i < ws.length; i++) {
    const dx = 110 - (ws.length - 1 - i) * 24;
    out += '<text x="' + dx + '" y="103" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#E2553A">' + ws[i] + '</text>';
  }

  out += '<line x1="144" y1="63" x2="174" y2="63" stroke="#ED764B" stroke-width="2.5"/>';
  out += '<polygon points="182,63 172,57 172,69" fill="#ED764B"/>';

  out += '<rect x="192" y="10" width="120" height="106" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  out += '<text x="262" y="38" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">' + a[0] + '</text>';
  out += '<text x="286" y="38" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">' + a[1] + '</text>';
  out += '<text x="214" y="66" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">+</text>';
  out += '<text x="262" y="66" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">' + b[0] + '</text>';
  out += '<text x="286" y="66" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">' + b[1] + '</text>';
  out += '<line x1="204" y1="76" x2="298" y2="76" stroke="#1B3A5B" stroke-width="1.6"/>';
  out += svgBoxW204(220, 82, 74, 28, '㉠');

  out += '<rect x="12" y="126" width="304" height="58" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
  out += '<text x="20" y="150" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">[이유] 받아올림을</text>';
  out += svgBoxW204(142, 132, 28, 25, '㉡', '#FFFFFF');
  out += '<text x="176" y="150" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">(해서, 하지 않아서)</text>';
  out += '<text x="20" y="175" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">잘못 계산하였습니다.</text>';

  out += '</svg>';
  return out;
}

/**
 * drawTwoWaysSubw204(input) : (몇십)−(두 자리 수)를 두 가지 방법(㉠, ㉡, ㉢)으로 계산하는 과정을 그린다.
 * 필드: a(몇십), b(두 자리 수)
 * 예시: { a: 60, b: 14 }
 */
function drawTwoWaysSubw204(input) {
  const a = input.a;
  const b = input.b;
  const bTens = Math.floor(b / 10) * 10;
  const bOnes = b % 10;
  const d = 10 - bOnes;
  const W = 328;
  const H = 282;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="8" y="8" width="312" height="266" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';

  out += '<text x="20" y="34" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">(1)</text>';
  out += '<text x="92" y="34" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + a + '</text>';
  out += '<text x="122" y="34" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">−</text>';
  out += '<text x="152" y="34" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + b + '</text>';

  out += '<line x1="148" y1="40" x2="133" y2="58" stroke="#ED764B" stroke-width="1.6"/>';
  out += '<polygon points="131,61 133,53 139,58" fill="#ED764B"/>';
  out += '<line x1="156" y1="40" x2="171" y2="58" stroke="#ED764B" stroke-width="1.6"/>';
  out += '<polygon points="173,61 165,58 171,53" fill="#ED764B"/>';

  out += '<text x="128" y="77" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + bTens + '</text>';
  out += '<text x="176" y="77" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + bOnes + '</text>';

  out += '<text x="192" y="110" text-anchor="end" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">= ' + a + ' − ' + bTens + ' −</text>';
  out += svgBoxW204(198, 90, 38, 28, '㉠');

  out += '<text x="192" y="146" text-anchor="end" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">= ' + (a - bTens) + ' − ' + bOnes + ' =</text>';
  out += svgBoxW204(198, 126, 42, 28, '㉢');

  out += '<line x1="18" y1="168" x2="310" y2="168" stroke="#AEDDCF" stroke-width="1.4"/>';

  out += '<text x="20" y="196" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">(2)</text>';
  out += '<text x="104" y="196" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + a + '</text>';
  out += '<text x="138" y="196" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">−</text>';
  out += '<text x="172" y="196" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + b + '</text>';

  out += '<text x="96" y="220" text-anchor="end" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A">+' + d + '</text>';
  out += '<line x1="104" y1="203" x2="104" y2="225" stroke="#ED764B" stroke-width="1.6"/>';
  out += '<polygon points="104,230 100,223 108,223" fill="#ED764B"/>';

  out += '<line x1="172" y1="203" x2="172" y2="225" stroke="#ED764B" stroke-width="1.6"/>';
  out += '<polygon points="172,230 168,223 176,223" fill="#ED764B"/>';
  out += '<text x="180" y="220" text-anchor="start" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A">+' + d + '</text>';

  out += '<text x="76" y="255" text-anchor="end" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">=</text>';
  out += svgBoxW204(82, 235, 44, 28, '㉡');
  out += '<text x="138" y="255" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">−</text>';
  out += '<text x="172" y="255" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + (b + d) + '</text>';
  out += '<text x="202" y="255" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">=</text>';
  out += svgBoxW204(216, 235, 44, 28, '㉢');

  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawCountFramesw204: drawCountFramesw204,
  drawHorizAndVertw204: drawHorizAndVertw204,
  drawBeadTubsw204: drawBeadTubsw204,
  drawTwoWaysAddw204: drawTwoWaysAddw204,
  drawBase10Addw204: drawBase10Addw204,
  drawWrongAddw204: drawWrongAddw204,
  drawTwoWaysSubw204: drawTwoWaysSubw204
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계
  T.push({
    id: 'w20401',
    name: '이어 세기와 수판으로 (두 자리 수)+(한 자리 수) 계산하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const tens = R.int(1, 2);
      const ones = R.int(5, 8);
      const a = tens * 10 + ones;
      const minB = Math.max(4, 12 - ones);
      const b = R.int(minB, 8);
      const sum = a + b;
      const n1 = sum - 2, n2 = sum - 1, n3 = sum;
      const correct = n1 + ', ' + n2 + ', ' + n3;
      const wrongs = [
        (n1 - 1) + ', ' + (n2 - 1) + ', ' + (n3 - 1),
        (n1 + 1) + ', ' + (n2 + 1) + ', ' + (n3 + 1),
        (n1 - 1) + ', ' + n2 + ', ' + (n3 + 1),
        n1 + ', ' + n2 + ', ' + (n3 + 1),
        (n1 - 10) + ', ' + (n2 - 10) + ', ' + (n3 - 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ' + H.m(a + '+' + b, '을를') + ' 이어 세기로 계산할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawCountFramesw204', input: { mode: 'add', a: a, b: b, blanks: ['㉠', '㉡', '㉢'] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$에서부터 $' + b + '$만큼 이어 세면 ㉠은 $' + n1 + '$, ㉡은 $' + n2 + '$, ㉢은 $' + n3 + '$이다.'
      };
    }
  });

  // 묶음 2-1 (번호 3, 4) - 2단계
  T.push({
    id: 'w20402',
    name: '(두 자리 수)+(한 자리 수) 가로셈과 세로셈',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const tens = R.int(1, 8);
      const ones = R.int(2, 9);
      const a = tens * 10 + ones;
      const b = R.int(10 - ones, 9);
      const ans = a + b;
      return {
        question: '가로셈과 세로셈을 보고 계산 결과를 구하세요.',
        figure: { tool: 'drawCalcLayoutE35H', input: { mode: 'horizAndVert', layout: 'side', a: a, b: b } },
        answer: ans,
        solution: '일의 자리 수끼리의 합이 $' + (ones + b) + '$이므로 십의 자리에 $1$을 받아올림하여 계산하면 $' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 2-2 (번호 5, 6) - 2단계
  T.push({
    id: 'w20403',
    name: '(두 자리 수)+(두 자리 수) 가로셈과 세로셈',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const t1 = R.int(1, 7);
      const t2 = R.int(1, 8 - t1);
      const o1 = R.int(2, 9);
      const o2 = R.int(10 - o1, 9);
      const a = t1 * 10 + o1;
      const b = t2 * 10 + o2;
      const ans = a + b;
      return {
        question: '가로셈과 세로셈을 보고 계산 결과를 구하세요.',
        figure: { tool: 'drawCalcLayoutE35H', input: { mode: 'horizAndVert', layout: 'side', a: a, b: b } },
        answer: ans,
        solution: '일의 자리에서 받아올림하여 계산하면 $' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 3 (번호 7, 8) - 3단계
  T.push({
    id: 'w20404',
    name: '(두 자리 수)+(한 자리 수)의 크기 비교하기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const baseT = R.int(2, 8);
      const o1 = R.int(3, 9);
      const b1 = R.int(10 - o1, 9);
      const a1 = baseT * 10 + o1;
      const v1 = a1 + b1;

      let a2, b2, v2;
      do {
        const dt = R.pick([-1, 0, 0, 1]);
        const t2 = Math.min(8, Math.max(1, baseT + dt));
        const o2 = R.int(3, 9);
        b2 = R.int(10 - o2, 9);
        a2 = t2 * 10 + o2;
        v2 = a2 + b2;
      } while ((a1 === a2 && b1 === b2) || Math.abs(v1 - v2) > 6);

      const e1 = a1 + '+' + b1;
      const e2 = a2 + '+' + b2;
      let sym, correct, wrongs;
      if (v1 < v2) {
        sym = '<';
        correct = '$' + e1 + ' < ' + e2 + '$';
        wrongs = [
          '$' + e1 + ' > ' + e2 + '$',
          '$' + e1 + ' = ' + e2 + '$',
          '$' + v1 + ' > ' + e2 + '$',
          '$' + e1 + ' > ' + v2 + '$',
          '$' + v1 + ' = ' + e2 + '$'
        ];
      } else if (v1 > v2) {
        sym = '>';
        correct = '$' + e1 + ' > ' + e2 + '$';
        wrongs = [
          '$' + e1 + ' < ' + e2 + '$',
          '$' + e1 + ' = ' + e2 + '$',
          '$' + v1 + ' < ' + e2 + '$',
          '$' + e1 + ' < ' + v2 + '$',
          '$' + v1 + ' = ' + e2 + '$'
        ];
      } else {
        sym = '=';
        correct = '$' + e1 + ' = ' + e2 + '$';
        wrongs = [
          '$' + e1 + ' > ' + e2 + '$',
          '$' + e1 + ' < ' + e2 + '$',
          '$' + v1 + ' > ' + e2 + '$',
          '$' + v1 + ' < ' + e2 + '$',
          '$' + e1 + ' > ' + v2 + '$'
        ];
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: { tool: 'drawMathBoxE36H', input: { mode: 'compareExpr', left: a1 + ' + ' + b1, right: a2 + ' + ' + b2 } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + e1 + '=' + v1 + '$, $' + e2 + '=' + v2 + '$이므로 $' + e1 + ' ' + sym + ' ' + e2 + '$이다.'
      };
    }
  });

  // 묶음 4-1 (번호 9) - 4단계
  T.push({
    id: 'w20405',
    name: '그림을 보고 (두 자리 수)+(한 자리 수) 구하기',
    pages: [9],
    level: 4,
    gen(R) {
      const colors = R.sample(['파란색', '빨간색', '노란색', '초록색', '보라색'], 2);
      const item = R.pick(['구슬', '사탕', '바둑돌']);
      const a = R.int(12, 19);
      const b = R.int(10 - (a % 10), 9);
      const ans = a + b;
      return {
        question: colors[0] + ' ' + item + H.josa(item, '이가') + ' $' + a + '$개, ' + colors[1] + ' ' + item + H.josa(item, '이가') + ' $' + b + '$개 있습니다. ' + item + H.josa(item, '은는') + ' 모두 몇 개인지 구하세요.',
        figure: { tool: 'drawBeadTubsw204', input: { count1: a, color1: colors[0], count2: b, color2: colors[1] } },
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이므로 ' + item + H.josa(item, '은는') + ' 모두 $' + ans + '$개이다.'
      };
    }
  });

  // 묶음 4-2 (번호 10) - 4단계
  T.push({
    id: 'w20406',
    name: '(두 자리 수)+(한 자리 수) 문장제',
    pages: [10],
    level: 4,
    gen(R) {
      const name = R.pick(['세현', '지민', '도윤', '서연', '하은', '민준']);
      const scene = R.pick([
        { k1: '동화책', k2: '과학책', all: '책', unit: '권', v1: '읽었고', v2: '읽었습니다', v3: '읽은' },
        { k1: '별 모양 스티커', k2: '하트 모양 스티커', all: '스티커', unit: '장', v1: '모았고', v2: '모았습니다', v3: '모은' },
        { k1: '노란색 색종이', k2: '초록색 색종이', all: '색종이', unit: '장', v1: '접었고', v2: '접었습니다', v3: '접은' },
        { k1: '사과 맛 젤리', k2: '포도 맛 젤리', all: '젤리', unit: '개', v1: '샀고', v2: '샀습니다', v3: '산' }
      ]);
      const tens = R.int(2, 8);
      const ones = R.int(2, 9);
      const a = tens * 10 + ones;
      const b = R.int(10 - ones, 9);
      const ans = a + b;
      return {
        question: name + '이는 ' + scene.k1 + H.josa(scene.k1, '을를') + ' $' + a + '$' + scene.unit + ' ' + scene.v1 + ', ' + scene.k2 + H.josa(scene.k2, '을를') + ' $' + b + '$' + scene.unit + ' ' + scene.v2 + '. ' + name + '이가 ' + scene.v3 + ' ' + scene.all + H.josa(scene.all, '은는') + ' 모두 몇 ' + scene.unit + '인지 구하세요.',
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이므로 모두 $' + ans + '$' + scene.unit + '이다.'
      };
    }
  });

  // 묶음 5-1 (번호 11) - 3단계
  T.push({
    id: 'w20407',
    name: '몇십을 만들어 더하기와 어림수 이용하여 더하기',
    pages: [11],
    level: 3,
    gen(R) {
      let a, b, d, b1, b2, ans;
      do {
        const t1 = R.int(2, 6);
        const o1 = R.int(6, 9);
        a = t1 * 10 + o1;
        d = 10 - o1;
        const t2 = R.int(1, 8 - t1);
        const o2 = R.int(d + 1, 9);
        b = t2 * 10 + o2;
        b1 = t2 * 10 + d;
        b2 = b - b1;
        ans = a + b;
      } while (b2 === d || ans >= 100);

      const correct = b2 + ', ' + d + ', ' + ans;
      const wrongs = [
        d + ', ' + b2 + ', ' + ans,
        b2 + ', ' + d + ', ' + (ans - 10),
        (b2 + 1) + ', ' + d + ', ' + (ans + 1),
        b2 + ', ' + (d + 1) + ', ' + ans,
        (b % 10) + ', ' + d + ', ' + ans
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림은 ' + H.m(a + '+' + b, '을를') + ' 두 가지 방법으로 계산한 것입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTwoWaysAddw204', input: { subMode: 'makeTen', a: a, b: b } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + b + '$를 $' + b1 + '$과 $' + b2 + '$로 가르면 ㉠은 $' + b2 + '$이고, $' + (a + d) + '$에서 $' + d + '$를 빼면 되므로 ㉡은 $' + d + '$, 계산 결과 ㉢은 $' + ans + '$이다.'
      };
    }
  });

  // 묶음 5-2 (번호 12) - 3단계
  T.push({
    id: 'w20408',
    name: '몇십을 먼저 더하기와 어림수 이용하여 더하기',
    pages: [12],
    level: 3,
    gen(R) {
      const t1 = R.int(1, 6);
      const o1 = R.int(7, 9);
      const a = t1 * 10 + o1;
      const d = 10 - o1;
      const t2 = R.int(1, 8 - t1);
      const o2 = R.int(10 - o1, 9);
      const b = t2 * 10 + o2;
      const bTens = t2 * 10;
      const mid = a + d + b;
      const ans = a + b;

      const correct = bTens + ', ' + mid + ', ' + ans;
      const wrongs = [
        bTens + ', ' + ans + ', ' + mid,
        (bTens + 10) + ', ' + mid + ', ' + ans,
        bTens + ', ' + (mid - 10) + ', ' + (ans - 10),
        bTens + ', ' + (mid - d) + ', ' + ans,
        o2 + ', ' + mid + ', ' + ans
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림은 ' + H.m(a + '+' + b, '을를') + ' 두 가지 방법으로 계산한 것입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTwoWaysAddw204', input: { subMode: 'tensFirst', a: a, b: b } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + b + '$을 $' + bTens + '+' + o2 + '$로 생각하면 ㉠은 $' + bTens + '$이고, $' + (a + d) + '+' + b + '=' + mid + '$이므로 ㉡은 $' + mid + '$, 계산 결과 ㉢은 $' + ans + '$이다.'
      };
    }
  });

  // 묶음 6 (번호 13, 14) - 3단계
  T.push({
    id: 'w20409',
    name: '(두 자리 수)+(두 자리 수)의 알맞은 계산 결과 고르기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const t1 = R.int(1, 6);
      const t2 = R.int(1, 8 - t1);
      const o1 = R.int(4, 9);
      const o2 = R.int(10 - o1, 9);
      const a = t1 * 10 + o1;
      const b = t2 * 10 + o2;
      const ans = a + b;
      const wrongs = [ans - 10, ans + 10, ans - 1, ans + 1, ans - 9];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '상자 안의 식을 바르게 계산한 값을 고르세요.',
        figure: { tool: 'drawDiagramE26H', input: { mode: 'singleEq', eq: a + ' + ' + b, boxed: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '일의 자리에서 받아올림하여 계산하면 $' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 7-1 (번호 15, 17) - 4단계
  T.push({
    id: 'w20410',
    name: '감자 수를 더하는 문장제',
    pages: [15, 17],
    level: 4,
    gen(R) {
      const leftName = R.pick(['정훈', '지호', '민준', '시우', '도현']);
      const rightName = R.pick(['도희', '서아', '하윤', '지우', '수빈']);
      const t1 = R.int(1, 5);
      const t2 = R.int(1, 8 - t1);
      const o1 = R.int(3, 9);
      const o2 = R.int(10 - o1, 9);
      const a = t1 * 10 + o1;
      const b = t2 * 10 + o2;
      const ans = a + b;
      return {
        question: leftName + H.josa(leftName, '은는') + ' 감자를 $' + a + '$개 캤고, ' + rightName + H.josa(rightName, '은는') + ' $' + b + '$개 캤습니다. 두 사람이 캔 감자는 모두 몇 개인지 구하세요.',
        figure: { tool: 'drawSceneE35H', input: { mode: 'potatoField', leftName: leftName, rightName: rightName, leftCount: a, rightCount: b } },
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이므로 두 사람이 캔 감자는 모두 $' + ans + '$개이다.'
      };
    }
  });

  // 묶음 7-2 (번호 16, 18) - 4단계
  T.push({
    id: 'w20411',
    name: '(두 자리 수)+(두 자리 수) 수확 문장제',
    pages: [16, 18],
    level: 4,
    gen(R) {
      const names = R.sample(['승원', '민성', '시현', '도윤', '예준', '서윤', '하린', '주원'], 2);
      const crop = R.pick([
        { item: '당근', v1: '캤습니다', v2: '캔' },
        { item: '토마토', v1: '땄습니다', v2: '딴' },
        { item: '고구마', v1: '캤습니다', v2: '캔' },
        { item: '오이', v1: '땄습니다', v2: '딴' },
        { item: '딸기', v1: '땄습니다', v2: '딴' }
      ]);
      const t1 = R.int(1, 5);
      const t2 = R.int(1, 8 - t1);
      const o1 = R.int(3, 9);
      const o2 = R.int(10 - o1, 9);
      const a = t1 * 10 + o1;
      const b = t2 * 10 + o2;
      const ans = a + b;
      const n1 = names[0] + (H.josa(names[0], '이가') === '이' ? '이' : '');
      const n2 = names[1] + (H.josa(names[1], '이가') === '이' ? '이' : '');
      return {
        question: '밭에서 ' + n1 + '는 ' + crop.item + H.josa(crop.item, '을를') + ' $' + a + '$개, ' + n2 + '는 $' + b + '$개 ' + crop.v1 + '. ' + n1 + H.josa(n1, '과와') + ' ' + n2 + '가 ' + crop.v2 + ' ' + crop.item + H.josa(crop.item, '은는') + ' 모두 몇 개인지 구하세요.',
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이므로 모두 $' + ans + '$개이다.'
      };
    }
  });

  // 묶음 8 (번호 19, 20) - 3단계
  T.push({
    id: 'w20412',
    name: '수 모형을 보고 합이 세 자리 수인 덧셈하기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const t1 = R.int(2, 9);
      const t2 = R.int(10 - t1, 9);
      const o1 = R.int(1, 8);
      const o2 = R.int(1, 9 - o1);
      const a = t1 * 10 + o1;
      const b = t2 * 10 + o2;
      const ans = a + b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawBase10Addw204', input: { a: a, b: b, blank: '□' } },
        answer: ans,
        solution: '십 모형이 $' + (t1 + t2) + '$개, 일 모형이 $' + (o1 + o2) + '$개이므로 $' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 9 (번호 21, 22) - 3단계
  T.push({
    id: 'w20413',
    name: '계산 결과가 같은 두 자리 수의 덧셈식 찾기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      let a, b;
      do {
        const t1 = R.int(3, 9);
        const t2 = R.int(10 - t1, 9);
        const o1 = R.int(3, 9);
        const o2 = R.int(10 - o1, 9);
        a = t1 * 10 + o1;
        b = t2 * 10 + o2;
      } while (a === b);

      const sum = a + b;
      const correct = '$' + b + '+' + a + '$';
      const revB = (b % 10) * 10 + Math.floor(b / 10);
      const revA = (a % 10) * 10 + Math.floor(a / 10);
      const cand = [
        [a, revB],
        [revA, b],
        [b - 10, a],
        [b + 10 <= 99 ? b + 10 : b - 20, a],
        [b, a - 1], [b, a - 2], [b + 3 <= 99 ? b + 3 : b - 3, a],
        [b + 1 <= 99 ? b + 1 : b - 1, a + 1 <= 99 ? a + 1 : a - 2]
      ];
      const wrongs = [];
      for (let i = 0; i < cand.length; i++) {
        const x = cand[i][0], y = cand[i][1];
        if (x >= 11 && y >= 11 && x + y !== sum && !wrongs.some(function (w) { return w.slice(1, -1).split('+').reduce(function (p, q) { return p + +q; }, 0) === x + y; })) {
          wrongs.push('$' + x + '+' + y + '$');
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '상자 안의 식과 계산 결과가 같은 식을 고르세요.',
        figure: { tool: 'drawDiagramE26H', input: { mode: 'singleEq', eq: a + ' + ' + b, boxed: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '두 수를 바꾸어 더해도 합은 같으므로 $' + a + '+' + b + '$와 계산 결과가 같은 식은 $' + b + '+' + a + '$이다.'
      };
    }
  });

  // 묶음 10 (번호 23, 24) - 4단계
  T.push({
    id: 'w20414',
    name: '잘못 계산한 덧셈식 바르게 고치고 이유 찾기',
    pages: [23, 24],
    level: 4,
    gen(R) {
      const forgotCarry = R.int(1, 10) <= 7;
      let a, b, ans, wrongSum, reason, oppReason;
      if (forgotCarry) {
        const t1 = R.int(3, 8);
        const t2 = R.int(10 - t1, 8);
        const o1 = R.int(3, 9);
        const o2 = R.int(10 - o1, 9);
        a = t1 * 10 + o1;
        b = t2 * 10 + o2;
        ans = a + b;
        wrongSum = ans - 10;
        reason = '하지 않아서';
        oppReason = '해서';
      } else {
        const t1 = R.int(3, 8);
        const t2 = R.int(10 - t1, 8);
        const o1 = R.int(1, 7);
        const o2 = R.int(1, 8 - o1);
        a = t1 * 10 + o1;
        b = t2 * 10 + o2;
        ans = a + b;
        wrongSum = ans + 10;
        reason = '해서';
        oppReason = '하지 않아서';
      }

      const correct = ans + ', ' + reason;
      const wrongs = [
        ans + ', ' + oppReason,
        wrongSum + ', ' + reason,
        wrongSum + ', ' + oppReason,
        (ans + (forgotCarry ? 10 : -10)) + ', ' + reason,
        (ans + (forgotCarry ? 10 : -10)) + ', ' + oppReason
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산에서 잘못된 곳을 찾아 바르게 고치고 이유를 완성하려고 합니다. ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawWrongAddw204', input: { a: a, b: b, wrongSum: wrongSum } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '+' + b + '=' + ans + '$인데 받아올림을 ' + reason + ' 잘못 계산하였으므로 ㉠은 $' + ans + '$, ㉡은 ' + reason + '이다.'
      };
    }
  });

  // 묶음 11 (번호 25, 26) - 4단계
  T.push({
    id: 'w20415',
    name: '합이 세 자리 수인 (두 자리 수)+(두 자리 수) 문장제',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const name = R.pick(['소희', '진서', '준서', '유나', '시우', '연우']);
      const tpl = R.pick([
        function (n, x, y) {
          return {
            q: n + '는 줄넘기를 어제는 $' + x + '$번, 오늘은 $' + y + '$번 하였습니다. ' + n + '는 어제와 오늘 줄넘기를 모두 몇 번 하였는지 구하세요.',
            u: '번'
          };
        },
        function (n, x, y) {
          return {
            q: n + '는 줄넘기를 하는 데 두 발 모아 뛰기를 $' + x + '$번, 발 바꿔가며 뛰기를 $' + y + '$번 했습니다. ' + n + '는 줄넘기를 모두 몇 번 하였는지 구하세요.',
            u: '번'
          };
        },
        function (n, x, y) {
          return {
            q: n + '는 훌라후프를 아침에 $' + x + '$번, 저녁에 $' + y + '$번 돌렸습니다. ' + n + '가 돌린 훌라후프는 모두 몇 번인지 구하세요.',
            u: '번'
          };
        },
        function (n, x, y) {
          return {
            q: n + '네 반 학생들이 종이학을 지난주에 $' + x + '$개, 이번 주에 $' + y + '$개 접었습니다. 접은 종이학은 모두 몇 개인지 구하세요.',
            u: '개'
          };
        }
      ]);
      const t1 = R.int(4, 9);
      const t2 = R.int(Math.max(4, 10 - t1), 9);
      const o1 = R.int(4, 9);
      const o2 = R.int(10 - o1, 9);
      const a = t1 * 10 + o1;
      const b = t2 * 10 + o2;
      const ans = a + b;
      const item = tpl(name, a, b);
      return {
        question: item.q,
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이므로 모두 $' + ans + '$' + item.u + '이다.'
      };
    }
  });

  // 묶음 12 (번호 27, 28) - 3단계
  T.push({
    id: 'w20416',
    name: '거꾸로 세기와 수판으로 (두 자리 수)−(한 자리 수) 계산하기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const tens = R.int(2, 3);
      const ones = R.int(1, 5);
      const a = tens * 10 + ones;
      const b = R.int(ones + 3, 8);
      const diff = a - b;
      const n1 = diff, n2 = diff + 1, n3 = diff + 2;
      const correct = n1 + ', ' + n2 + ', ' + n3;
      const wrongs = [
        (n1 - 1) + ', ' + (n2 - 1) + ', ' + (n3 - 1),
        (n1 + 1) + ', ' + (n2 + 1) + ', ' + (n3 + 1),
        n3 + ', ' + n2 + ', ' + n1,
        (n1 + 10) + ', ' + (n2 + 10) + ', ' + (n3 + 10),
        (n1 - 1) + ', ' + n2 + ', ' + (n3 + 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ' + H.m(a + '-' + b, '을를') + ' 거꾸로 세기로 계산할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawCountFramesw204', input: { mode: 'sub', a: a, b: b, blanks: ['㉠', '㉡', '㉢'] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$에서부터 $' + b + '$만큼 거꾸로 세면 ㉢은 $' + n3 + '$, ㉡은 $' + n2 + '$, ㉠은 $' + n1 + '$이다.'
      };
    }
  });

  // 묶음 13-1 (번호 29, 30) - 2단계
  T.push({
    id: 'w20417',
    name: '(두 자리 수)−(한 자리 수) 가로셈과 세로셈',
    pages: [29, 30],
    level: 2,
    gen(R) {
      const tens = R.int(2, 9);
      const ones = R.int(1, 8);
      const a = tens * 10 + ones;
      const b = R.int(ones + 1, 9);
      const ans = a - b;
      return {
        question: '가로셈과 세로셈을 보고 계산 결과를 구하세요.',
        figure: { tool: 'drawHorizAndVertw204', input: { a: a, b: b, op: '−' } },
        answer: ans,
        solution: '십의 자리에서 받아내림하여 계산하면 $' + a + '-' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 13-2 (번호 31, 32) - 2단계
  T.push({
    id: 'w20418',
    name: '(몇십)−(두 자리 수) 가로셈과 세로셈',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const t1 = R.int(2, 9);
      const a = t1 * 10;
      const t2 = R.int(1, t1 - 1);
      const o2 = R.int(1, 9);
      const b = t2 * 10 + o2;
      const ans = a - b;
      return {
        question: '가로셈과 세로셈을 보고 계산 결과를 구하세요.',
        figure: { tool: 'drawHorizAndVertw204', input: { a: a, b: b, op: '−' } },
        answer: ans,
        solution: '십의 자리에서 받아내림하여 계산하면 $' + a + '-' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 14 (번호 33, 34) - 4단계
  T.push({
    id: 'w20419',
    name: '(두 자리 수)−(한 자리 수) 비교 문장제',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const ctx = R.pick([
        { place: '꽃밭에 ', k1: '노랑나비', k2: '호랑나비', unit: '마리' },
        { place: '교실에 ', k1: '파란 색종이', k2: '초록 색종이', unit: '장' },
        { place: '연못에 ', k1: '흰 오리', k2: '갈색 오리', unit: '마리' },
        { place: '바구니에 ', k1: '빨간 공', k2: '노란 공', unit: '개' },
        { place: '필통에 ', k1: '색연필', k2: '사인펜', unit: '자루' }
      ]);
      const tens = R.int(2, 8);
      const ones = R.int(1, 7);
      const a = tens * 10 + ones;
      const b = R.int(ones + 1, 9);
      const ans = a - b;
      return {
        question: ctx.place + ctx.k1 + H.josa(ctx.k1, '은는') + ' $' + a + '$' + ctx.unit + ' 있고, ' + ctx.k2 + H.josa(ctx.k2, '은는') + ' $' + b + '$' + ctx.unit + ' 있습니다. ' + ctx.k1 + H.josa(ctx.k1, '은는') + ' ' + ctx.k2 + '보다 몇 ' + ctx.unit + ' 더 많은지 구하세요.',
        answer: ans,
        solution: '$' + a + '-' + b + '=' + ans + '$이므로 $' + ans + '$' + ctx.unit + ' 더 많다.'
      };
    }
  });

  // 묶음 15 (번호 35, 36) - 3단계
  T.push({
    id: 'w20420',
    name: '(몇십)−(두 자리 수)를 두 가지 방법으로 계산하기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const t1 = R.int(4, 9);
      const a = t1 * 10;
      const t2 = R.int(1, t1 - 2);
      const o2 = R.int(1, 9);
      const b = t2 * 10 + o2;
      const d = 10 - o2;
      const shiftedA = a + d;
      const ans = a - b;

      const correct = o2 + ', ' + shiftedA + ', ' + ans;
      const wrongs = [
        d + ', ' + shiftedA + ', ' + ans,
        o2 + ', ' + (a - d) + ', ' + ans,
        o2 + ', ' + shiftedA + ', ' + (ans + 10),
        o2 + ', ' + (shiftedA + 10) + ', ' + (ans + 10),
        (t2 * 10) + ', ' + shiftedA + ', ' + ans
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림은 ' + H.m(a + '-' + b, '을를') + ' 두 가지 방법으로 계산한 것입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTwoWaysSubw204', input: { a: a, b: b } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + b + '$을 $' + (t2 * 10) + '$과 $' + o2 + '$로 가르면 ㉠은 $' + o2 + '$이고, 두 수에 각각 $' + d + '$를 더하면 ㉡은 $' + shiftedA + '$, 계산 결과 ㉢은 $' + ans + '$이다.'
      };
    }
  });

  // 묶음 16 (번호 37, 38) - 2단계
  T.push({
    id: 'w20421',
    name: '(몇십)−(두 자리 수)에서 기준보다 큰 식 모두 찾기',
    pages: [37, 38],
    level: 2,
    gen(R) {
      const target = R.pick([25, 35, 45, 55]);
      function makePair(wantVal) {
        const tensList = [];
        for (let t = Math.floor((wantVal + 19) / 10); t <= 9; t++) {
          const b = t * 10 - wantVal;
          if (b >= 11 && b <= 89 && b % 10 !== 0) tensList.push([t * 10, b]);
        }
        return R.pick(tensList);
      }

      const hi1 = target + R.int(1, 3);
      let hi2 = target + R.int(1, 3);
      if (hi2 === hi1) hi2 += 1;
      const lo1 = target;
      const lo2 = target - R.int(1, 4);

      const order = R.shuffle([
        { val: hi1, gt: true },
        { val: hi2, gt: true },
        { val: lo1, gt: false },
        { val: lo2, gt: false }
      ]);

      const labels = ['가', '나', '다', '라'];
      const lines = [];
      const ansLabels = [];
      const evalStrs = [];
      for (let i = 0; i < 4; i++) {
        const p = makePair(order[i].val);
        lines.push(labels[i] + '. ' + p[0] + ' − ' + p[1]);
        evalStrs.push(labels[i] + ': $' + p[0] + '-' + p[1] + '=' + order[i].val + '$');
        if (order[i].gt) ansLabels.push(labels[i]);
      }

      const correct = ansLabels.join(', ');
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(function (s) { return s !== correct; });
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과가 $' + target + '$보다 큰 것을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTextBoxE26H', input: { mode: 'eqList', lines: lines } },
        choices: ch.choices,
        answer: ch.answer,
        solution: evalStrs.join(', ') + '이므로 $' + target + '$보다 큰 것은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 17-1 (번호 39) - 4단계
  T.push({
    id: 'w20422',
    name: '남은 꿀벌 수를 구하는 문장제',
    pages: [39],
    level: 4,
    gen(R) {
      const t1 = R.int(4, 9);
      const a = t1 * 10;
      const t2 = R.int(1, t1 - 2);
      const o2 = R.int(1, 9);
      const b = t2 * 10 + o2;
      const ans = a - b;
      return {
        question: '벌집에 꿀벌이 $' + a + '$마리 있었는데 $' + b + '$마리가 날아갔습니다. 벌집에 남아 있는 꿀벌은 몇 마리인지 구하세요.',
        figure: { tool: 'drawSubModelE36H', input: { mode: 'beehive', total: a, flew: b, remain: ans, bees: b } },
        answer: ans,
        solution: '$' + a + '-' + b + '=' + ans + '$이므로 남아 있는 꿀벌은 $' + ans + '$마리이다.'
      };
    }
  });

  // 묶음 17-2 (번호 40) - 4단계
  T.push({
    id: 'w20423',
    name: '(몇십)−(두 자리 수) 문장제',
    pages: [40],
    level: 4,
    gen(R) {
      const ctx = R.pick([
        { place: '공원에', item: '참새', unit: '마리', gone: '날아갔습니다' },
        { place: '운동장에', item: '비둘기', unit: '마리', gone: '날아갔습니다' },
        { place: '연못에', item: '소금쟁이', unit: '마리', gone: '다른 곳으로 갔습니다' },
        { place: '풀밭에', item: '잠자리', unit: '마리', gone: '날아갔습니다' },
        { place: '가게에', item: '풍선', unit: '개', gone: '팔렸습니다' }
      ]);
      const t1 = R.int(4, 9);
      const a = t1 * 10;
      const t2 = R.int(1, t1 - 2);
      const o2 = R.int(1, 9);
      const b = t2 * 10 + o2;
      const ans = a - b;
      return {
        question: ctx.place + ' ' + ctx.item + H.josa(ctx.item, '이가') + ' $' + a + '$' + ctx.unit + ' 있었는데 $' + b + '$' + ctx.unit + '가 ' + ctx.gone + '. ' + ctx.place + ' 남아 있는 ' + ctx.item + H.josa(ctx.item, '은는') + ' 몇 ' + ctx.unit + '인지 구하세요.',
        answer: ans,
        solution: '$' + a + '-' + b + '=' + ans + '$이므로 남아 있는 ' + ctx.item + H.josa(ctx.item, '은는') + ' $' + ans + '$' + ctx.unit + '이다.'
      };
    }
  });

  return {
    unit: 'w204',
    types: T,
    make(typeId, seed) {
      const t = T.find(function (x) { return x.id === typeId; });
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w204',e)}}
