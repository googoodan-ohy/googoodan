// ---- w105
if(!CALLS['w105']){CALLS['w105']=1;try{
/**
 * drawScatteredItemsw105(input) : 상자 안에 흩어져 있는 물건(딱지·구슬·별·단추·꽃·사탕)을 겹치지 않게 그린다.
 * 필드: { count: number, kind?: '딱지'|'구슬'|'별'|'단추'|'꽃'|'사탕', variant?: number }
 * 예시: { count: 30, kind: '딱지', variant: 2 }
 */
function drawScatteredItemsw105(input) {
  const count = Math.max(1, Number(input && input.count) || 30);
  const kind = (input && input.kind) || '딱지';
  const v = Number(input && input.variant) || 1;
  const cols = 10;
  const rows = Math.ceil(count / cols);
  const cw = 28, ch = 32;
  const W = 320;
  const boxX = 10, boxY = 10, boxW = 300, boxH = rows * ch + 24;
  const H = boxH + 20;
  const palette = ['#E2553A', '#ED764B', '#4CAF7D', '#5B9BD5', '#F2C94C'];
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="' + boxX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / cols), c = i % cols;
    const jx = ((i * 37 + v * 13) % 7) - 3;
    const jy = ((i * 53 + v * 29) % 9) - 4;
    const cx = boxX + 10 + c * cw + cw / 2 + jx;
    const cy = boxY + 12 + r * ch + ch / 2 + jy;
    const col = palette[(i * 3 + v) % palette.length];
    const ang = ((i * 23 + v * 17) % 5 - 2) * 14;
    if (kind === '딱지') {
      const s = 7.5;
      out += '<g transform="translate(' + cx + ',' + cy + ') rotate(' + ang + ')">';
      out += '<rect x="' + (-s) + '" y="' + (-s) + '" width="' + (s * 2) + '" height="' + (s * 2) + '" rx="1.5" fill="' + col + '" stroke="#1B3A5B" stroke-width="1.1"/>';
      out += '<line x1="' + (-s) + '" y1="' + (-s) + '" x2="' + s + '" y2="' + s + '" stroke="#1B3A5B" stroke-width="0.9"/>';
      out += '<line x1="' + s + '" y1="' + (-s) + '" x2="' + (-s) + '" y2="' + s + '" stroke="#1B3A5B" stroke-width="0.9"/>';
      out += '</g>';
    } else if (kind === '구슬') {
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="' + col + '" stroke="#1B3A5B" stroke-width="1.1"/>';
      out += '<circle cx="' + (cx - 2.5) + '" cy="' + (cy - 2.5) + '" r="2.2" fill="#FFFFFF" opacity="0.8"/>';
    } else if (kind === '별') {
      let pts = '';
      for (let k = 0; k < 10; k++) {
        const rad = k % 2 === 0 ? 8.8 : 4.1;
        const a = (Math.PI / 5) * k - Math.PI / 2;
        pts += (k ? ' ' : '') + (cx + Math.cos(a) * rad).toFixed(1) + ',' + (cy + Math.sin(a) * rad).toFixed(1);
      }
      out += '<polygon points="' + pts + '" fill="' + col + '" stroke="#1B3A5B" stroke-width="1"/>';
    } else if (kind === '단추') {
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="' + col + '" stroke="#1B3A5B" stroke-width="1.1"/>';
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="5.5" fill="none" stroke="#1B3A5B" stroke-width="0.8"/>';
      out += '<circle cx="' + (cx - 2) + '" cy="' + cy + '" r="1.1" fill="#1B3A5B"/>';
      out += '<circle cx="' + (cx + 2) + '" cy="' + cy + '" r="1.1" fill="#1B3A5B"/>';
    } else if (kind === '사탕') {
      out += '<g transform="translate(' + cx + ',' + cy + ') rotate(' + ang + ')">';
      out += '<polygon points="-10,-4 -5,0 -10,4" fill="' + col + '" stroke="#1B3A5B" stroke-width="0.9"/>';
      out += '<polygon points="10,-4 5,0 10,4" fill="' + col + '" stroke="#1B3A5B" stroke-width="0.9"/>';
      out += '<circle cx="0" cy="0" r="6" fill="' + col + '" stroke="#1B3A5B" stroke-width="1.1"/>';
      out += '</g>';
    } else {
      for (let k = 0; k < 5; k++) {
        const a = (Math.PI * 2 / 5) * k - Math.PI / 2;
        out += '<circle cx="' + (cx + Math.cos(a) * 4.5).toFixed(1) + '" cy="' + (cy + Math.sin(a) * 4.5).toFixed(1) + '" r="3.6" fill="' + col + '" stroke="#1B3A5B" stroke-width="0.8"/>';
      }
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="2.8" fill="#F2C94C" stroke="#1B3A5B" stroke-width="0.8"/>';
    }
  }
  out += '</svg>';
  return out;
}

/**
 * drawPlaceSplitBoxw105(input) : 두 자리 수를 10개씩 묶음과 낱개 표로 나타내는 그림을 그린다.
 * 필드: { num: number, leftBlank?: string, rightBlank?: string }
 * 예시: { num: 26, leftBlank: '㉠', rightBlank: '㉡' }
 */
function drawPlaceSplitBoxw105(input) {
  const num = Number(input && input.num) || 26;
  const lb = (input && input.leftBlank) || '㉠';
  const rb = (input && input.rightBlank) || '㉡';
  const W = 330, H = 124;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="10" y="42" width="52" height="40" rx="20" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  out += '<text x="36" y="62" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + num + '</text>';
  out += '<path d="M68 58 H81 V52 L92 62 L81 72 V66 H68 Z" fill="#ED764B"/>';
  out += '<rect x="98" y="12" width="222" height="100" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  out += '<path d="M98 20 Q98 12 106 12 H312 Q320 12 320 20 V72 H98 Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
  out += '<line x1="209" y1="12" x2="209" y2="112" stroke="#176E5C" stroke-width="1.4"/>';
  const rx0 = 114, ry0 = 20, rw = 80, rh = 13;
  out += '<rect x="' + rx0 + '" y="' + ry0 + '" width="' + rw + '" height="' + rh + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>';
  for (let i = 1; i < 10; i++) {
    const lx = rx0 + i * (rw / 10);
    out += '<line x1="' + lx + '" y1="' + ry0 + '" x2="' + lx + '" y2="' + (ry0 + rh) + '" stroke="#176E5C" stroke-width="0.9"/>';
  }
  out += '<text x="153.5" y="54" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">10개씩 묶음</text>';
  out += '<rect x="258" y="20" width="13" height="13" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/>';
  out += '<text x="264.5" y="54" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">낱개</text>';
  function drawCellVal(cx, cy, val) {
    if (val === '□') {
      return '<rect x="' + (cx - 15) + '" y="' + (cy - 14) + '" width="30" height="28" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    }
    let s = '<rect x="' + (cx - 15) + '" y="' + (cy - 14) + '" width="30" height="28" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="' + cx + '" y="' + cy + '" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + val + '</text>';
    return s;
  }
  out += drawCellVal(153.5, 92, lb);
  out += drawCellVal(264.5, 92, rb);
  out += '</svg>';
  return out;
}

/**
 * drawStudBlocksw105(input) : 돌기가 있는 정사각형 조립 블록 모양을 그린다.
 * 필드: { cells: [number, number][], color?: '초록'|'다홍'|'파랑'|'노랑'|'보라' }
 * 예시: { cells: [[0,1],[1,0],[1,1],[1,2]], color: '초록' }
 */
function drawStudBlocksw105(input) {
  const cells = (input && input.cells) || [[0, 0]];
  const colorName = (input && input.color) || '초록';
  const cmap = {
    '초록': { fill: '#4CAF7D', stud: '#79CEA1', stroke: '#176E5C' },
    '다홍': { fill: '#ED764B', stud: '#F59B7A', stroke: '#9E3A1E' },
    '파랑': { fill: '#5B9BD5', stud: '#88BCE8', stroke: '#1B3A5B' },
    '노랑': { fill: '#F2C94C', stud: '#F8DF88', stroke: '#8C6D1F' },
    '보라': { fill: '#9B7EDE', stud: '#B9A3EC', stroke: '#4A357A' }
  };
  const theme = cmap[colorName] || cmap['초록'];
  let minR = 999, maxR = -999, minC = 999, maxC = -999;
  for (let i = 0; i < cells.length; i++) {
    const r = cells[i][0], c = cells[i][1];
    if (r < minR) minR = r;
    if (r > maxR) maxR = r;
    if (c < minC) minC = c;
    if (c > maxC) maxC = c;
  }
  const rCount = maxR - minR + 1;
  const cCount = maxC - minC + 1;
  const S = 24;
  const W = Math.max(180, cCount * S + 32);
  const H = rCount * S + 28;
  const ox = (W - cCount * S) / 2;
  const oy = 14;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < cells.length; i++) {
    const x = ox + (cells[i][1] - minC) * S;
    const y = oy + (cells[i][0] - minR) * S;
    out += '<rect x="' + x + '" y="' + y + '" width="' + S + '" height="' + S + '" fill="' + theme.fill + '" stroke="' + theme.stroke + '" stroke-width="1.3"/>';
    out += '<circle cx="' + (x + S / 2) + '" cy="' + (y + S / 2) + '" r="5.2" fill="' + theme.stud + '" stroke="' + theme.stroke + '" stroke-width="1"/>';
  }
  out += '</svg>';
  return out;
}

/**
 * drawSeatMapw105(input) : 공연장(순방향 격자) 또는 유람선·기차(통로 및 역방향 배열) 좌석 배치도를 그린다.
 * 필드: { mode: 'stage'|'aisle', banner?: string, rows: number, cols?: number, shownMax?: number, leftCols?: number, rightCols?: number, shownRows?: number, marks: Record<number, string> }
 * 예시: { mode: 'stage', banner: '무대', rows: 4, cols: 10, shownMax: 16, marks: { 27: '가', 38: '나', 39: '다', 40: '라', 30: '마' } }
 */
function drawSeatMapw105(input) {
  const mode = (input && input.mode) || 'stage';
  const marks = (input && input.marks) || {};
  if (mode === 'stage') {
    const banner = (input && input.banner) || '무대';
    const rows = Number(input && input.rows) || 4;
    const cols = Number(input && input.cols) || 10;
    const shownMax = Number(input && input.shownMax) || 16;
    const cw = 30, ch = 28;
    const W = 332;
    const tableW = cols * cw;
    const ox = (W - tableW) / 2;
    const oy = 50;
    const H = oy + rows * ch + 14;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    out += '<rect x="86" y="10" width="160" height="28" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
    out += '<line x1="46" y1="45" x2="86" y2="38" stroke="#176E5C" stroke-width="1.4"/>';
    out += '<line x1="286" y1="45" x2="246" y2="38" stroke="#176E5C" stroke-width="1.4"/>';
    out += '<text x="166" y="24" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + banner + '</text>';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const num = r * cols + c + 1;
        const x = ox + c * cw, y = oy + r * ch;
        const mk = marks[num];
        const fill = mk ? '#AEDDCF' : '#FFFFFF';
        out += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.2"/>';
        if (mk) {
          out += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2) + '" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + mk + '</text>';
        } else if (num <= shownMax) {
          out += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2) + '" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#1B3A5B">' + num + '</text>';
        }
      }
    }
    out += '</svg>';
    return out;
  }
  const banner = (input && input.banner) || '앞쪽';
  const rows = Number(input && input.rows) || 5;
  const leftCols = Number(input && input.leftCols) || 4;
  const rightCols = Number(input && input.rightCols) || 5;
  const shownRows = Number(input && input.shownRows) || 3;
  const rowTotal = leftCols + rightCols;
  const cw = 30, ch = 26, gap = 2, aisleW = 18, rowStep = 32;
  const totalW = leftCols * (cw + gap) - gap + aisleW + rightCols * (cw + gap) - gap;
  const W = 332;
  const ox = (W - totalW) / 2;
  const oy = 46;
  const H = oy + rows * rowStep + 12;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="106" y="10" width="120" height="26" rx="13" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  out += '<text x="166" y="23" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + banner + '</text>';
  for (let r = 0; r < rows; r++) {
    for (let vc = 0; vc < rowTotal; vc++) {
      const num = r * rowTotal + (rowTotal - vc);
      const x = ox + vc * (cw + gap) + (vc >= leftCols ? aisleW - gap : 0);
      const y = oy + r * rowStep;
      const mk = marks[num];
      const fill = mk ? '#AEDDCF' : (r < shownRows ? '#D9F0E9' : '#FFFFFF');
      const st = mk ? '#E2553A' : '#176E5C';
      out += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" rx="4" fill="' + fill + '" stroke="' + st + '" stroke-width="' + (mk ? '1.6' : '1.2') + '"/>';
      if (mk) {
        out += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2) + '" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + mk + '</text>';
      } else if (r < shownRows) {
        out += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2) + '" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#1B3A5B">' + num + '</text>';
      }
    }
  }
  out += '</svg>';
  return out;
}

/**
 * drawTenRodsComparew105(input) : 십 모형 두 묶음과 아래 수 빈칸, 크기 비교 문장 상자를 그린다.
 * 필드: { leftTens: number, rightTens: number, b1?: string, b2?: string, firstNum: number, firstWord: string, secondWord: string }
 * 예시: { leftTens: 3, rightTens: 4, b1: '㉠', b2: '㉡', firstNum: 40, firstWord: '큽니다.', secondWord: '작습니다.' }
 */
function drawTenRodsComparew105(input) {
  const lt = Number(input && input.leftTens) || 3;
  const rt = Number(input && input.rightTens) || 4;
  const b1 = (input && input.b1) || '㉠';
  const b2 = (input && input.b2) || '㉡';
  const firstNum = Number(input && input.firstNum) || 40;
  const firstWord = (input && input.firstWord) || '큽니다.';
  const secondWord = (input && input.secondWord) || '작습니다.';
  const W = 320, H = 252;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="12" y="10" width="296" height="142" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  function drawRods(cx, count, fillCol) {
    const rw = 13, rh = 80, sp = 19, y0 = 24;
    const totalW = (count - 1) * sp + rw;
    const sx = cx - totalW / 2;
    let s = '';
    for (let i = 0; i < count; i++) {
      const x = sx + i * sp;
      s += '<rect x="' + x + '" y="' + y0 + '" width="' + rw + '" height="' + rh + '" fill="' + fillCol + '" stroke="#176E5C" stroke-width="1.2"/>';
      for (let k = 1; k < 10; k++) {
        const ly = y0 + k * (rh / 10);
        s += '<line x1="' + x + '" y1="' + ly + '" x2="' + (x + rw) + '" y2="' + ly + '" stroke="#176E5C" stroke-width="0.8"/>';
      }
    }
    return s;
  }
  function drawBlank(cx, cy, sym) {
    let s = '<rect x="' + (cx - 17) + '" y="' + (cy - 13) + '" width="34" height="26" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.4"/>';
    if (sym !== '□') {
      s += '<text x="' + cx + '" y="' + cy + '" dy="0.35em" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + sym + '</text>';
    }
    return s;
  }
  out += drawRods(88, lt, '#AEDDCF');
  out += drawRods(232, rt, '#F7DC7F');
  out += drawBlank(88, 127, b1);
  out += drawBlank(232, 127, b2);
  out += '<rect x="12" y="162" width="296" height="80" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  out += '<circle cx="26" cy="184" r="2.5" fill="#1B3A5B"/>';
  out += '<text x="36" y="184" dy="0.35em" text-anchor="start" font-family="sans-serif" font-size="16" fill="#1B3A5B">' + firstNum + '은</text>';
  out += drawBlank(92, 184, '㉢');
  out += '<text x="114" y="184" dy="0.35em" text-anchor="start" font-family="sans-serif" font-size="16" fill="#1B3A5B">보다 ' + firstWord + '</text>';
  out += '<circle cx="26" cy="220" r="2.5" fill="#1B3A5B"/>';
  out += drawBlank(53, 220, '㉣');
  out += '<text x="75" y="220" dy="0.35em" text-anchor="start" font-family="sans-serif" font-size="16" fill="#1B3A5B">은</text>';
  out += drawBlank(114, 220, '㉤');
  out += '<text x="136" y="220" dy="0.35em" text-anchor="start" font-family="sans-serif" font-size="16" fill="#1B3A5B">보다 ' + secondWord + '</text>';
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawScatteredItemsw105: function (input) { return drawScatteredItemsw105(input); },
  drawPlaceSplitBoxw105: function (input) { return drawPlaceSplitBoxw105(input); },
  drawStudBlocksw105: function (input) { return drawStudBlocksw105(input); },
  drawSeatMapw105: function (input) { return drawSeatMapw105(input); },
  drawTenRodsComparew105: function (input) { return drawTenRodsComparew105(input); }
};

REGISTER((function (H) {
  const T = [];

  const SINO_TENS = { 2: '이십', 3: '삼십', 4: '사십', 5: '오십' };
  const KOR_TENS = { 2: '스물', 3: '서른', 4: '마흔', 5: '쉰' };
  const SINO_ONES = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const KOR_ONES = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
  const sinoRead = (t, o) => SINO_TENS[t] + (o ? SINO_ONES[o] : '');
  const korRead = (t, o) => KOR_TENS[t] + (o ? KOR_ONES[o] : '');

  const BUNDLE_KINDS_E09 = ['사과', '딸기', '귤', '복숭아', '토마토', '피망', '감', '레몬', '구슬', '사탕', '아이스크림', '달걀'];
  const GRID_KINDS_E10 = ['사과', '바나나', '딸기', '귤', '당근', '피망', '밤', '구슬', '숟가락', '정육면체'];
  const KIDS = ['경진', '민서', '지호', '서연', '하준', '도윤', '수아', '유진'];

  // 묶음 1 (문항 1, 2) - 3단계
  T.push({
    id: 'w10501',
    name: '10개씩 묶음으로 몇십 알아보기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const k = R.int(2, 5);
      const num = k * 10;
      const kind = R.pick(BUNDLE_KINDS_E09);
      const correct = '$' + k + '$, $' + num + '$';
      const altK = k === 5 ? 3 : k + 1;
      const wrongs = [
        '$' + num + '$, $' + k + '$',
        '$' + k + '$, $' + k + '$',
        '$' + num + '$, $' + num + '$',
        '$' + altK + '$, $' + (altK * 10) + '$',
        '$' + (k - 1) + '$, $' + ((k - 1) * 10) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$10$개씩 묶음이 ㉠개이면 물건은 모두 ㉡개입니다.',
        figure: { tool: 'drawObjectBundleE09H', input: { mode: 'tensOnes', style: 'items', kind, tens: k, ones: 0, bundleBorder: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음 $' + k + '$개는 ' + H.m(num, '이다') + '. 따라서 ㉠은 $' + k + '$, ㉡은 ' + H.m(num, '이다') + '.'
      };
    }
  });

  // 묶음 2 (문항 3) - 2단계
  T.push({
    id: 'w10502',
    name: '줄 맞춰 놓인 몇십 세어 쓰기',
    pages: [3],
    level: 2,
    gen(R) {
      const k = R.int(2, 5);
      const num = k * 10;
      const kind = R.pick(GRID_KINDS_E10);
      return {
        question: '그림을 보고 ' + kind + '의 수를 세어 쓰세요.',
        figure: { tool: 'drawCountGroupE10H', input: { mode: 'grid', kind, count: num, cols: 10 } },
        answer: num,
        solution: '한 줄에 $10$개씩 $' + k + '$줄이므로 모두 ' + H.m(num, '이다') + '.'
      };
    }
  });

  // 묶음 3 (문항 4) - 3단계
  T.push({
    id: 'w10503',
    name: '흩어진 물건 10개씩 묶어 세기',
    pages: [4],
    level: 3,
    gen(R) {
      const k = R.int(2, 5);
      const num = k * 10;
      const kind = R.pick(['딱지', '구슬', '별', '단추', '꽃', '사탕']);
      const variant = R.int(1, 20);
      return {
        question: '상자 안의 ' + kind + '의 수를 세어 쓰세요.',
        figure: { tool: 'drawScatteredItemsw105', input: { count: num, kind, variant } },
        answer: num,
        solution: '$10$개씩 묶어 세면 $10$개씩 묶음이 $' + k + '$개이므로 모두 ' + H.m(num, '이다') + '.'
      };
    }
  });

  // 묶음 4 (문항 5, 6) - 3단계
  T.push({
    id: 'w10504',
    name: '몇십을 세어 쓰고 두 가지로 읽기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const k = R.int(2, 5);
      const num = k * 10;
      const kind = R.pick(GRID_KINDS_E10);
      const askKor = R.int(0, 1) === 0;
      const sRead = SINO_TENS[k];
      const kRead = KOR_TENS[k];
      const readLine = askKor ? ('· 읽기: ' + sRead + ', ㉡') : ('· 읽기: ㉡, ' + kRead);
      const ansWord = askKor ? kRead : sRead;
      const correct = '$' + num + '$, ' + ansWord;
      const otherKs = [2, 3, 4, 5].filter(x => x !== k);
      const k2 = otherKs[0], k3 = otherKs[1];
      const wrongs = [
        '$' + k + '$, ' + ansWord,
        '$' + num + '$, ' + (askKor ? KOR_TENS[k2] : SINO_TENS[k2]),
        '$' + num + '$, ' + (askKor ? KOR_TENS[k3] : SINO_TENS[k3]),
        '$' + (k2 * 10) + '$, ' + (askKor ? KOR_TENS[k2] : SINO_TENS[k2]),
        '$' + (k3 * 10) + '$, ' + (askKor ? KOR_TENS[k3] : SINO_TENS[k3])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 수를 세어 ㉠, ㉡에 알맞은 수와 말을 차례로 짝 지은 것을 고르세요.\n· 쓰기: ㉠\n' + readLine,
        figure: { tool: 'drawCountGroupE10H', input: { mode: 'grid', kind, count: num, cols: 10 } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음이 $' + k + '$개이므로 ' + H.m(num, '으로') + ' 쓰고, ' + sRead + ' 또는 ' + kRead + H.josa(kRead, '으로') + ' 읽는다.'
      };
    }
  });

  // 묶음 5 (문항 7) - 2단계
  T.push({
    id: 'w10505',
    name: '수 모형을 보고 두 수의 크기 비교 말 고르기 (1)',
    pages: [7],
    level: 2,
    gen(R) {
      const t1 = R.int(1, 4);
      const others = [1, 2, 3, 4].filter(x => x !== t1);
      const t2 = R.pick(others);
      const a = t1 * 10 + R.int(1, 9);
      const b = t2 * 10 + R.int(1, 9);
      const correct = a > b ? '큽니다, 작습니다' : '작습니다, 큽니다';
      const pool = [
        '큽니다, 작습니다',
        '작습니다, 큽니다',
        '큽니다, 큽니다',
        '작습니다, 작습니다',
        '같습니다, 같습니다',
        '같습니다, 큽니다'
      ].filter(x => x !== correct);
      const ch = H.choices(R, correct, pool);
      const w1 = a > b ? '크고' : '작고';
      const w2 = a > b ? '작다' : '크다';
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n· ' + H.m(a, '은는') + ' $' + b + '$보다 ㉠.\n· ' + H.m(b, '은는') + ' $' + a + '$보다 ㉡.',
        figure: { tool: 'drawGridBlocksE10H', input: { mode: 'compareBlocks', left: a, right: b, showNumbers: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음의 수를 비교하면 ' + H.m(a, '은는') + ' $' + b + '$보다 ' + w1 + ', ' + H.m(b, '은는') + ' $' + a + '$보다 ' + w2 + '.'
      };
    }
  });

  // 묶음 6 (문항 8) - 3단계
  T.push({
    id: 'w10506',
    name: '수 모형을 보고 두 수의 크기 비교 문장 완성하기',
    pages: [8],
    level: 3,
    gen(R) {
      const t1 = R.int(1, 4);
      const t2 = R.pick([1, 2, 3, 4].filter(x => x !== t1));
      const o1 = R.int(1, 9);
      const o2 = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== o1));
      const a = t1 * 10 + o1;
      const b = t2 * 10 + o2;
      const askSmall = R.int(0, 1) === 0;
      const first = askSmall ? Math.min(a, b) : Math.max(a, b);
      const second = askSmall ? Math.max(a, b) : Math.min(a, b);
      const pred = askSmall ? '작습니다.' : '큽니다.';
      const correct = '$' + first + '$, $' + second + '$';
      const wrongs = [
        '$' + second + '$, $' + first + '$',
        '$' + t1 + '$, $' + t2 + '$',
        '$' + t2 + '$, $' + t1 + '$',
        '$' + o1 + '$, $' + o2 + '$',
        '$' + o2 + '$, $' + o1 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n㉠은 ㉡보다 ' + pred,
        figure: { tool: 'drawGridBlocksE10H', input: { mode: 'compareBlocks', left: a, right: b, showNumbers: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(first, '은는') + ' $' + second + '$보다 ' + (askSmall ? '작으므로' : '크므로') + ' ㉠은 $' + first + '$, ㉡은 ' + H.m(second, '이다') + '.'
      };
    }
  });

  // 묶음 7 (문항 9, 10) - 2단계
  T.push({
    id: 'w10507',
    name: '두 자리 수의 10개씩 묶음과 낱개 알아보기',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const t = R.int(2, 4);
      const o = R.int(1, 9);
      const num = t * 10 + o;
      const correct = '$' + t + '$, $' + o + '$';
      const altT = t === 4 ? 2 : t + 1;
      const altO = o === 9 ? 7 : o + 1;
      const wrongs = [
        '$' + o + '$, $' + t + '$',
        '$' + (t * 10) + '$, $' + o + '$',
        '$' + t + '$, $' + (o * 10) + '$',
        '$' + (t * 10) + '$, $' + (o * 10) + '$',
        '$' + altT + '$, $' + o + '$',
        '$' + t + '$, $' + altO + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수를 보고 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawPlaceSplitBoxw105', input: { num, leftBlank: '㉠', rightBlank: '㉡' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(num, '은는') + ' $10$개씩 묶음 $' + t + '$개와 낱개 $' + o + '$개이므로 ㉠은 $' + t + '$, ㉡은 ' + H.m(o, '이다') + '.'
      };
    }
  });

  // 묶음 8 (문항 11, 12) - 3단계
  T.push({
    id: 'w10508',
    name: '몇십몇을 세어 쓰고 두 가지로 읽기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const t = R.int(2, 4);
      const o = R.int(1, 9);
      const num = t * 10 + o;
      const kind = R.pick(GRID_KINDS_E10);
      const askKor = R.int(0, 1) === 0;
      const sRead = sinoRead(t, o);
      const kRead = korRead(t, o);
      const ansWord = askKor ? kRead : sRead;
      const readLine = askKor ? ('· 읽기: ' + sRead + ' 또는 ㉡') : ('· 읽기: ㉡ 또는 ' + kRead);
      const correct = '$' + num + '$, ' + ansWord;
      const altT = t === 4 ? 2 : t + 1;
      const altO = o === 9 ? 7 : o + 1;
      const fn = askKor ? korRead : sinoRead;
      const wrongs = [
        '$' + (o * 10 + t) + '$, ' + ansWord,
        '$' + num + '$, ' + fn(altT, o),
        '$' + num + '$, ' + fn(t, altO),
        '$' + (altT * 10 + o) + '$, ' + fn(altT, o),
        '$' + (t * 10 + altO) + '$, ' + fn(t, altO)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 수를 세어 ㉠, ㉡에 알맞은 수와 말을 차례로 짝 지은 것을 고르세요.\n· 쓰기: ㉠\n' + readLine,
        figure: { tool: 'drawCountGroupE10H', input: { mode: 'grid', kind, count: num, cols: 10 } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 $' + t + '$줄과 낱개 $' + o + '$개이므로 ' + H.m(num, '으로') + ' 쓰고, ' + sRead + ' 또는 ' + kRead + H.josa(kRead, '으로') + ' 읽는다.'
      };
    }
  });

  // 묶음 9 (문항 13, 14) - 2단계
  const BLOCK_PATTERNS = [
    [1, 3, 5, 7, 5],
    [2, 4, 6, 10],
    [1, 3, 5, 7, 7],
    [2, 4, 6, 6, 6],
    [1, 3, 5, 7, 9],
    [2, 4, 6, 8, 6],
    [3, 5, 7, 7, 5],
    [2, 4, 6, 8, 8],
    [2, 3, 5, 8, 11],
    [1, 3, 5, 7, 9, 6],
    [2, 4, 6, 8, 8, 4],
    [3, 5, 7, 9, 9],
    [2, 6, 8, 10, 8],
    [3, 5, 7, 9, 7, 4],
    [2, 4, 6, 8, 10, 6],
    [1, 3, 5, 7, 9, 7, 5],
    [2, 6, 8, 10, 8, 4],
    [3, 5, 7, 9, 7, 5, 3],
    [1, 5, 7, 9, 9, 7, 3],
    [2, 4, 6, 8, 10, 8, 4],
    [3, 5, 7, 9, 9, 7, 3],
    [4, 6, 8, 8, 8, 6, 4],
    [3, 5, 7, 9, 9, 7, 5],
    [2, 6, 8, 10, 10, 6, 4],
    [3, 7, 9, 9, 9, 7, 3],
    [4, 6, 8, 10, 10, 6, 4]
  ];
  T.push({
    id: 'w10509',
    name: '블록 모양의 수 세어 쓰기',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const pat = R.pick(BLOCK_PATTERNS);
      const color = R.pick(['초록', '다홍', '파랑', '노랑', '보라']);
      const maxW = Math.max(...pat);
      const cells = [];
      for (let r = 0; r < pat.length; r++) {
        const w = pat[r];
        const startC = Math.floor((maxW - w) / 2);
        for (let c = 0; c < w; c++) cells.push([r, startC + c]);
      }
      const total = cells.length;
      const sumStr = pat.join(', ');
      return {
        question: '그림의 블록은 모두 몇 개인지 세어 쓰세요.',
        figure: { tool: 'drawStudBlocksw105', input: { cells, color } },
        answer: total,
        solution: '위 줄부터 차례로 세면 $' + sumStr + '$개이므로 블록은 모두 $' + total + '$개이다.'
      };
    }
  });

  // 묶음 10-1 (문항 15) - 4단계: 공연장 좌석표
  T.push({
    id: 'w10510',
    name: '수 배열 규칙으로 공연장 자리 기호 찾기',
    pages: [15],
    level: 4,
    gen(R) {
      const name = R.pick(KIDS);
      const place = R.pick([
        { venue: '공연장', banner: '무대' },
        { venue: '영화관', banner: '스크린' }
      ]);
      const rows = R.pick([4, 5]);
      const cols = 10;
      const shownMax = R.int(14, 18);
      const cand = [];
      for (let n = 22; n <= rows * cols; n++) cand.push(n);
      const picked = R.sample(cand, 5).sort((a, b) => a - b);
      const syms = ['가', '나', '다', '라', '마'];
      const marks = {};
      for (let i = 0; i < 5; i++) marks[picked[i]] = syms[i];
      const idx = R.int(0, 4);
      const targetNum = picked[idx];
      const ansSym = syms[idx];
      const ch = H.choices(R, ansSym, syms.filter(s => s !== ansSym));
      const rowNo = Math.floor((targetNum - 1) / cols) + 1;
      const colNo = ((targetNum - 1) % cols) + 1;
      return {
        question: name + '이의 자리 번호는 $' + targetNum + '$번입니다. ' + place.venue + '에서 ' + name + '이의 자리의 기호를 고르세요.',
        figure: { tool: 'drawSeatMapw105', input: { mode: 'stage', banner: place.banner, rows, cols, shownMax, marks } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '한 줄에 $10$칸씩 왼쪽에서 오른쪽으로 커지므로 $' + targetNum + '$번은 위에서 $' + rowNo + '$째 줄 왼쪽에서 $' + colNo + '$째 칸인 ' + ansSym + '이다.'
      };
    }
  });

  // 묶음 10-2 (문항 16) - 4단계: 유람선·기차 통로 좌석표 (오른쪽→왼쪽 배열)
  T.push({
    id: 'w10511',
    name: '수 배열 규칙으로 통로 좌석 기호 찾기',
    pages: [16],
    level: 4,
    gen(R) {
      const name = R.pick(KIDS);
      const vehicle = R.pick(['유람선', '기차']);
      const cfg = R.pick([
        { leftCols: 4, rightCols: 5 },
        { leftCols: 4, rightCols: 4 },
        { leftCols: 5, rightCols: 4 }
      ]);
      const rows = 5, shownRows = 3;
      const rowTotal = cfg.leftCols + cfg.rightCols;
      const cand = [];
      for (let n = shownRows * rowTotal + 1; n <= rows * rowTotal; n++) cand.push(n);
      const picked = R.sample(cand, 5).sort((a, b) => a - b);
      const sortedDesc = [];
      for (let r = shownRows; r < rows; r++) {
        for (let vc = 0; vc < rowTotal; vc++) {
          const num = r * rowTotal + (rowTotal - vc);
          if (picked.includes(num)) sortedDesc.push(num);
        }
      }
      const syms = ['가', '나', '다', '라', '마'];
      const marks = {};
      for (let i = 0; i < 5; i++) marks[sortedDesc[i]] = syms[i];
      const idx = R.int(0, 4);
      const targetNum = sortedDesc[idx];
      const ansSym = syms[idx];
      const ch = H.choices(R, ansSym, syms.filter(s => s !== ansSym));
      const rowNo = Math.floor((targetNum - 1) / rowTotal) + 1;
      const rightIdx = ((targetNum - 1) % rowTotal) + 1;
      return {
        question: name + '의 자리 번호는 $' + targetNum + '$번입니다. ' + vehicle + '에서 ' + name + '의 자리의 기호를 고르세요.',
        figure: { tool: 'drawSeatMapw105', input: { mode: 'aisle', banner: '앞쪽', rows, leftCols: cfg.leftCols, rightCols: cfg.rightCols, shownRows, marks } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '오른쪽에서 왼쪽으로 한 줄에 $' + rowTotal + '$씩 커지므로 $' + targetNum + '$번은 $' + rowNo + '$째 줄 오른쪽에서 $' + rightIdx + '$째 자리인 ' + ansSym + '이다.'
      };
    }
  });

  // 묶음 11·13 번호판 (문항 17, 21) - 2단계
  T.push({
    id: 'w10512',
    name: '번호판에서 빠진 수 찾기',
    pages: [17, 21],
    level: 2,
    gen(R) {
      const rows = R.pick([3, 4, 5]);
      const cols = R.pick([6, 7]);
      const total = rows * cols;
      const pool = [];
      for (let n = 2; n < total; n++) pool.push(n);
      const pair = R.sample(pool, 2).sort((x, y) => x - y);
      const a = pair[0], b = pair[1];
      const overrides = {};
      overrides[String(a)] = '㉠';
      overrides[String(b)] = '㉡';
      const correct = '$' + a + '$, $' + b + '$';
      const wrongs = [
        '$' + b + '$, $' + a + '$',
        '$' + (a - 1) + '$, $' + b + '$',
        '$' + (a + 1) + '$, $' + b + '$',
        '$' + a + '$, $' + (b + 1) + '$',
        '$' + (a + 1) + '$, $' + (b + 1) + '$',
        '$' + (a - 1) + '$, $' + (b - 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '번호판의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawGridTableE08H', input: { mode: 'numberPad', rows, cols, overrides } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1$부터 차례로 수를 세어 보면 ㉠은 $' + a + '$, ㉡은 ' + H.m(b, '이다') + '.'
      };
    }
  });

  // 묶음 11·13 엘리베이터 버튼 (문항 18, 22) - 2단계
  T.push({
    id: 'w10513',
    name: '엘리베이터 버튼에서 빠진 수 찾기',
    pages: [18, 22],
    level: 2,
    gen(R) {
      const pool = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
      const pair = R.sample(pool, 2).sort((x, y) => x - y);
      const a = pair[0], b = pair[1];
      const blanks = {};
      blanks[a] = '㉠';
      blanks[b] = '㉡';
      const correct = '$' + a + '$, $' + b + '$';
      const wrongs = [
        '$' + b + '$, $' + a + '$',
        '$' + (a - 1) + '$, $' + b + '$',
        '$' + (a + 1) + '$, $' + b + '$',
        '$' + a + '$, $' + (b === 12 ? b - 1 : b + 1) + '$',
        '$' + (a + 1) + '$, $' + (b === 12 ? 11 : b + 1) + '$',
        '$' + (a - 1) + '$, $' + (b - 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '엘리베이터 버튼의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumberCardsE10H', input: { mode: 'elevator', blanks } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '수의 순서에 따라 빈칸을 채우면 ㉠은 $' + a + '$, ㉡은 ' + H.m(b, '이다') + '.'
      };
    }
  });

  // 묶음 12-1 수직선 (문항 19) - 2단계
  T.push({
    id: 'w10514',
    name: '수직선에서 수의 순서 알아보기',
    pages: [19],
    level: 2,
    gen(R) {
      const s = R.int(15, 44);
      const idxs = R.sample([1, 2, 3, 4, 5], 2).sort((x, y) => x - y);
      const values = [];
      for (let i = 0; i < 6; i++) {
        if (i === idxs[0]) values.push('㉠');
        else if (i === idxs[1]) values.push('㉡');
        else values.push(s + i);
      }
      const a = s + idxs[0], b = s + idxs[1];
      const correct = '$' + a + '$, $' + b + '$';
      const wrongs = [
        '$' + b + '$, $' + a + '$',
        '$' + (a - 1) + '$, $' + b + '$',
        '$' + (a + 1) + '$, $' + b + '$',
        '$' + a + '$, $' + (b + 1) + '$',
        '$' + (a + 1) + '$, $' + (b + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumberDiagramE08H', input: { mode: 'numberLine', values } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '오른쪽으로 $1$씩 커지는 수의 순서이므로 ㉠은 $' + a + '$, ㉡은 ' + H.m(b, '이다') + '.'
      };
    }
  });

  // 묶음 12-2 연결 상자 (문항 20) - 2단계
  T.push({
    id: 'w10515',
    name: '이어진 수 상자에서 수의 순서 알아보기',
    pages: [20],
    level: 2,
    gen(R) {
      const s = R.int(11, 46);
      const pat = R.pick([
        [1, 2],
        [0, 2],
        [1, 3],
        [2, 3]
      ]);
      const items = [];
      for (let i = 0; i < 4; i++) {
        if (i === pat[0]) items.push({ value: '㉠' });
        else if (i === pat[1]) items.push({ value: '㉡' });
        else items.push({ value: s + i });
      }
      const a = s + pat[0], b = s + pat[1];
      const correct = '$' + a + '$, $' + b + '$';
      const wrongs = [
        '$' + b + '$, $' + a + '$',
        '$' + (a - 1) + '$, $' + b + '$',
        '$' + (a + 1) + '$, $' + b + '$',
        '$' + a + '$, $' + (b + 1) + '$',
        '$' + (a + 1) + '$, $' + (b + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawSequenceGraphE09H', input: { mode: 'boxLine', items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1$씩 커지는 수의 순서이므로 ㉠은 $' + a + '$, ㉡은 ' + H.m(b, '이다') + '.'
      };
    }
  });

  // 묶음 14 (문항 23) - 3단계
  T.push({
    id: 'w10516',
    name: '수 모형을 보고 두 수의 크기 비교 말 고르기 (2)',
    pages: [23],
    level: 3,
    gen(R) {
      const sameTens = R.int(0, 2) === 0;
      let a, b;
      if (sameTens) {
        const t = R.int(2, 4);
        const o1 = R.int(1, 9);
        const o2 = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== o1));
        a = t * 10 + o1;
        b = t * 10 + o2;
      } else {
        const t1 = R.int(1, 4);
        const t2 = R.pick([1, 2, 3, 4].filter(x => x !== t1));
        a = t1 * 10 + R.int(1, 9);
        b = t2 * 10 + R.int(1, 9);
      }
      const correct = a > b ? '큽니다, 작습니다' : '작습니다, 큽니다';
      const pool = [
        '큽니다, 작습니다',
        '작습니다, 큽니다',
        '큽니다, 큽니다',
        '작습니다, 작습니다',
        '같습니다, 같습니다',
        '같습니다, 작습니다'
      ].filter(x => x !== correct);
      const ch = H.choices(R, correct, pool);
      const reason = sameTens ? '$10$개씩 묶음의 수가 같으므로 낱개의 수를 비교하면 ' : '$10$개씩 묶음의 수를 비교하면 ';
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n· ' + H.m(a, '은는') + ' $' + b + '$보다 ㉠.\n· ' + H.m(b, '은는') + ' $' + a + '$보다 ㉡.',
        figure: { tool: 'drawGridBlocksE10H', input: { mode: 'compareBlocks', left: a, right: b, showNumbers: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: reason + H.m(a, '은는') + ' $' + b + '$보다 ' + (a > b ? '크고' : '작고') + ', ' + H.m(b, '은는') + ' $' + a + '$보다 ' + (a > b ? '작다' : '크다') + '.'
      };
    }
  });

  // 묶음 15 (문항 24) - 4단계
  T.push({
    id: 'w10517',
    name: '십 모형을 보고 몇십의 크기 비교하기',
    pages: [24],
    level: 4,
    gen(R) {
      const lt = R.int(1, 5);
      const rt = R.pick([1, 2, 3, 4, 5].filter(x => x !== lt));
      const L = lt * 10, Rnum = rt * 10;
      const big = Math.max(L, Rnum), small = Math.min(L, Rnum);
      const firstBig = R.int(0, 1) === 0;
      const secondSmall = R.int(0, 1) === 0;
      const firstNum = firstBig ? big : small;
      const firstWord = firstBig ? '큽니다.' : '작습니다.';
      const c3 = firstBig ? small : big;
      const secondWord = secondSmall ? '작습니다.' : '큽니다.';
      const c4 = secondSmall ? small : big;
      const c5 = secondSmall ? big : small;
      const fmt = (x1, x2, x3, x4, x5) => '$' + x1 + '$, $' + x2 + '$, $' + x3 + '$, $' + x4 + '$, $' + x5 + '$';
      const correct = fmt(L, Rnum, c3, c4, c5);
      const wrongs = [
        fmt(lt, rt, c3, c4, c5),
        fmt(lt, rt, c3 / 10, c4 / 10, c5 / 10),
        fmt(L, Rnum, c3, c5, c4),
        fmt(Rnum, L, c3, c4, c5),
        fmt(L, Rnum, c3 === big ? small : big, c5, c4)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림의 두 수를 보고 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTenRodsComparew105', input: { leftTens: lt, rightTens: rt, b1: '㉠', b2: '㉡', firstNum, firstWord, secondWord } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '두 수는 $' + L + '$, ' + H.m(Rnum, '이고') + ' ' + H.m(big, '은는') + ' $' + small + '$보다 크고 ' + H.m(small, '은는') + ' $' + big + '$보다 작다.'
      };
    }
  });

  // 묶음 16 (문항 25, 26) - 2단계
  T.push({
    id: 'w10518',
    name: '두 수 중에서 더 큰 수 쓰기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const sameTens = R.int(0, 1) === 0;
      let a, b;
      if (sameTens) {
        const t = R.int(1, 4);
        const o1 = R.int(1, 9);
        const o2 = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== o1));
        a = t * 10 + o1;
        b = t * 10 + o2;
      } else {
        const t1 = R.int(1, 4);
        const t2 = R.pick([1, 2, 3, 4].filter(x => x !== t1));
        a = t1 * 10 + R.int(1, 9);
        b = t2 * 10 + R.int(1, 9);
      }
      const big = Math.max(a, b);
      const small = Math.min(a, b);
      return {
        question: '두 수 중에서 더 큰 수를 쓰세요.',
        figure: { tool: 'drawCardLayoutE09H', input: { mode: 'cardsRow', cards: [a, b], outerBox: true } },
        answer: big,
        solution: H.m(big, '이가') + ' $' + small + '$보다 더 큰 수이다.'
      };
    }
  });

  // 묶음 17 (문항 27) - 3단계
  T.push({
    id: 'w10519',
    name: '세 수를 큰 수부터 차례로 쓰기',
    pages: [27],
    level: 3,
    gen(R) {
      const pool = [];
      for (let n = 11; n <= 49; n++) if (n % 10 !== 0) pool.push(n);
      const picked = R.sample(pool, 3);
      const sorted = picked.slice().sort((x, y) => y - x);
      const x = sorted[0], y = sorted[1], z = sorted[2];
      let shown = R.shuffle(picked);
      if (shown[0] === x && shown[1] === y && shown[2] === z) shown = [y, z, x];
      const fmt = (p, q, r) => '$' + p + '$, $' + q + '$, $' + r + '$';
      const correct = fmt(x, y, z);
      const wrongs = [
        fmt(z, y, x),
        fmt(x, z, y),
        fmt(y, x, z),
        fmt(y, z, x),
        fmt(z, x, y)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세 수를 큰 수부터 차례로 바르게 쓴 것을 고르세요.',
        figure: { tool: 'drawCardLayoutE09H', input: { mode: 'cardsRow', cards: shown, outerBox: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '세 수의 크기를 비교하면 $' + x + ' > ' + y + ' > ' + z + '$이므로 큰 수부터 쓰면 $' + x + '$, $' + y + '$, ' + H.m(z, '이다') + '.'
      };
    }
  });

  // 묶음 18 (문항 28) - 2단계
  T.push({
    id: 'w10520',
    name: '세 수 중에서 가장 작은 수 쓰기',
    pages: [28],
    level: 2,
    gen(R) {
      const pool = [];
      for (let n = 11; n <= 49; n++) if (n % 10 !== 0) pool.push(n);
      const shown = R.sample(pool, 3);
      const sorted = shown.slice().sort((x, y) => x - y);
      const minVal = sorted[0];
      return {
        question: '세 수 중에서 가장 작은 수를 쓰세요.',
        figure: { tool: 'drawCardLayoutE09H', input: { mode: 'cardsRow', cards: shown, tinted: true } },
        answer: minVal,
        solution: '세 수의 크기를 비교하면 $' + sorted[0] + ' < ' + sorted[1] + ' < ' + sorted[2] + '$이므로 가장 작은 수는 ' + H.m(minVal, '이다') + '.'
      };
    }
  });

  return {
    unit: 'w105',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w105',e)}}
