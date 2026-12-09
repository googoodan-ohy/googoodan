// ---- w111
if(!CALLS['w111']){CALLS['w111']=1;try{
function escW111(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function boxBlankW111(x, y, w, h, label, fill) {
  const bg = fill || '#FFFFFF';
  let out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + bg + '" stroke="#176E5C" stroke-width="1.8"/>';
  if (label && label !== '□') {
    out += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 1) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(label) + '</text>';
  }
  return out;
}

/** drawPatternSubW111(input) : 규칙적인 뺄셈식 묶음(가운데 빈칸 또는 오른쪽 차의 규칙)을 그린다.
 * 필드: mode('subMidBox'|'subDiffRule'), rows([{a, b, c}]), stepLabel('㉣')
 * 예시: { mode: 'subMidBox', rows: [{a:14,b:'6',c:8},{a:14,b:'㉠',c:7},{a:14,b:'㉡',c:6},{a:14,b:'㉢',c:5}] }
 */
function drawPatternSubW111(input) {
  if (input.mode === 'subMidBox') {
    const rows = input.rows || [];
    const W = 240, H = rows.length * 42 + 24;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="10" y="10" width="' + (W - 20) + '" height="' + (H - 20) + '" rx="8" fill="#D9F0E9" fill-opacity="0.35" stroke="#176E5C" stroke-width="1.5"/>';
    for (let i = 0; i < rows.length; i++) {
      const cy = 34 + i * 42;
      const r = rows[i];
      s += '<text x="72" y="' + cy + '" font-size="18" fill="#1B3A5B" text-anchor="end" dominant-baseline="central">' + r.a + ' \u2212</text>';
      s += boxBlankW111(80, cy - 15, 34, 30, String(r.b), /^[0-9]+$/.test(String(r.b)) ? '#D9F0E9' : '#FFFFFF');
      s += '<text x="124" y="' + cy + '" font-size="18" fill="#1B3A5B" text-anchor="start" dominant-baseline="central">= ' + r.c + '</text>';
    }
    return s + '</svg>';
  }
  const rows = input.rows || [];
  const W = 310, H = 148;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="10" width="144" height="128" rx="6" fill="#D9F0E9" fill-opacity="0.4" stroke="#176E5C" stroke-width="1.6"/>';
  for (let i = 0; i < rows.length; i++) {
    const cy = 34 + i * 40;
    const r = rows[i];
    s += '<text x="104" y="' + cy + '" font-size="16" fill="#1B3A5B" text-anchor="end" dominant-baseline="central">' + r.a + ' \u2212 ' + r.b + ' =</text>';
    s += boxBlankW111(110, cy - 14, 32, 28, String(r.c), '#FFFFFF');
  }
  s += '<line x1="162" y1="74" x2="180" y2="74" stroke="#ED764B" stroke-width="2.5"/>';
  s += '<polygon points="186,74 178,69 178,79" fill="#ED764B"/>';
  s += '<text x="194" y="58" font-size="15" fill="#1B3A5B" dominant-baseline="central">차가</text>';
  s += boxBlankW111(230, 44, 30, 28, input.stepLabel || '㉣', '#FFFFFF');
  s += '<text x="264" y="58" font-size="15" fill="#1B3A5B" dominant-baseline="central">씩</text>';
  s += '<text x="194" y="92" font-size="15" fill="#1B3A5B" dominant-baseline="central">작아집니다.</text>';
  return s + '</svg>';
}

/** drawDiamondEqGridW111(input) : 마름모 모양(1-3-5-3-1칸)의 뺄셈식 격자표를 그린다.
 * 필드: grid(5x5 문자열 또는 null 배열)
 * 예시: { grid: [[null,null,'11\u22126',null,null], [null,'12\u22125','12\u22126','12\u22127',null], ...] }
 */
function drawDiamondEqGridW111(input) {
  const cw = 56, ch = 32, x0 = 15, y0 = 10;
  const W = x0 * 2 + cw * 5, H = y0 * 2 + ch * 5;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  const g = input.grid || [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const val = g[r] && g[r][c];
      if (!val) continue;
      const x = x0 + c * cw, y = y0 + r * ch;
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" fill-opacity="0.45" stroke="#176E5C" stroke-width="1.5"/>';
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 1) + '" font-size="15" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(val) + '</text>';
    }
  }
  return s + '</svg>';
}

/** drawWrongVerticalW111(input) : 자릿값을 잘못 맞춘 세로셈과 오른쪽 고침 상자를 그린다.
 * 필드: topT, topO, botT, botO, resT, resO, op('+'|'\u2212'), blank('□'|'㉡')
 * 예시: { topT:'2', topO:'', botT:'5', botO:'4', resT:'7', resO:'4', op:'+', blank:'□' }
 */
function drawWrongVerticalW111(input) {
  const W = 312, H = 128;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="12" y="10" width="136" height="108" rx="6" fill="#D9F0E9" fill-opacity="0.35" stroke="#176E5C" stroke-width="1.6"/>';
  if (input.topT) s += '<text x="80" y="34" font-size="18" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(input.topT) + '</text>';
  if (input.topO) s += '<text x="112" y="34" font-size="18" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(input.topO) + '</text>';
  s += '<text x="44" y="62" font-size="18" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(input.op) + '</text>';
  if (input.botT) s += '<text x="80" y="62" font-size="18" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(input.botT) + '</text>';
  if (input.botO) s += '<text x="112" y="62" font-size="18" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(input.botO) + '</text>';
  s += '<line x1="32" y1="78" x2="130" y2="78" stroke="#1B3A5B" stroke-width="1.6"/>';
  if (input.resT) s += '<text x="80" y="96" font-size="18" fill="#E2553A" font-weight="bold" text-anchor="middle" dominant-baseline="central">' + escW111(input.resT) + '</text>';
  if (input.resO) s += '<text x="112" y="96" font-size="18" fill="#E2553A" font-weight="bold" text-anchor="middle" dominant-baseline="central">' + escW111(input.resO) + '</text>';
  s += '<line x1="158" y1="64" x2="180" y2="64" stroke="#ED764B" stroke-width="3"/>';
  s += '<polygon points="188,64 178,58 178,70" fill="#ED764B"/>';
  s += boxBlankW111(198, 10, 102, 108, input.blank || '□', '#FFFFFF');
  return s + '</svg>';
}

/** drawShapeNumsW111(input) : 6개의 입체도형(정육면체, 원기둥, 구)에 적힌 수와 아래 빈칸을 그린다.
 * 필드: items([{type:'cube'|'cylinder'|'sphere', num}]), labels(['㉠','㉡','㉢'])
 * 예시: { items: [{type:'cube',num:12},{type:'cylinder',num:13},...], labels: ['㉠','㉡','㉢'] }
 */
function drawShapeNumsW111(input) {
  function shapeSvg(type, cx, cy, sc, num) {
    let p = '';
    if (type === 'cube') {
      const a = 18 * sc, dx = 8 * sc, dy = 7 * sc;
      const x = cx - a - dx / 2, y = cy - a + dy / 2;
      p += '<rect x="' + x + '" y="' + y + '" width="' + (2 * a) + '" height="' + (2 * a) + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
      p += '<polygon points="' + x + ',' + y + ' ' + (x + dx) + ',' + (y - dy) + ' ' + (x + 2 * a + dx) + ',' + (y - dy) + ' ' + (x + 2 * a) + ',' + y + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
      p += '<polygon points="' + (x + 2 * a) + ',' + y + ' ' + (x + 2 * a + dx) + ',' + (y - dy) + ' ' + (x + 2 * a + dx) + ',' + (y + 2 * a - dy) + ' ' + (x + 2 * a) + ',' + (y + 2 * a) + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
      if (num !== null) p += '<text x="' + (x + a) + '" y="' + (y + a + 1) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + num + '</text>';
    } else if (type === 'cylinder') {
      const rw = 19 * sc, hh = 17 * sc, ry = 6 * sc;
      p += '<path d="M ' + (cx - rw) + ' ' + (cy - hh + 3) + ' L ' + (cx - rw) + ' ' + (cy + hh) + ' A ' + rw + ' ' + ry + ' 0 0 0 ' + (cx + rw) + ' ' + (cy + hh) + ' L ' + (cx + rw) + ' ' + (cy - hh + 3) + ' Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
      p += '<ellipse cx="' + cx + '" cy="' + (cy - hh + 3) + '" rx="' + rw + '" ry="' + ry + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
      if (num !== null) p += '<text x="' + cx + '" y="' + (cy + 5) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + num + '</text>';
    } else {
      const r = 20 * sc;
      p += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
      p += '<circle cx="' + (cx - r * 0.28) + '" cy="' + (cy - r * 0.28) + '" r="' + (r * 0.25) + '" fill="#FFFFFF" fill-opacity="0.55"/>';
      if (num !== null) p += '<text x="' + cx + '" y="' + (cy + 1) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + num + '</text>';
    }
    return p;
  }
  const W = 316, H = 192;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="10" width="296" height="126" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  const items = input.items || [];
  for (let i = 0; i < items.length; i++) {
    const col = i % 3, row = Math.floor(i / 3);
    const cx = 62 + col * 96, cy = 45 + row * 58;
    s += shapeSvg(items[i].type, cx, cy, 1, items[i].num);
  }
  const types = ['cube', 'cylinder', 'sphere'];
  const lbs = input.labels || ['㉠', '㉡', '㉢'];
  for (let k = 0; k < 3; k++) {
    const bx = 24 + k * 96;
    s += shapeSvg(types[k], bx + 14, 164, 0.62, null);
    s += boxBlankW111(bx + 34, 149, 36, 30, lbs[k], '#FFFFFF');
    if (k < 2) s += '<text x="' + (bx + 78) + '" y="170" font-size="16" fill="#1B3A5B">,</text>';
  }
  return s + '</svg>';
}

/** drawTenFramesCalcW111(input) : 10칸 배열판을 이용한 덧셈·비교뺄셈·지우기뺄셈 그림을 그린다.
 * 필드: mode('twoGroupsAdd'|'compareRowsSub'|'crossTensSub'), a, b, aTens, bTens, c1, c2, eq([왼,기호,오,등호,답])
 * 예시: { mode: 'crossTensSub', aTens: 6, bTens: 3, c1: '#ED764B', eq: ['60', '\u2212', '30', '=', '□'] }
 */
function drawTenFramesCalcW111(input) {
  const colorHex = {
    '파랑': '#3B82F6', '초록': '#16A34A', '빨강': '#EF4444', '노랑': '#FACC15',
    '분홍': '#EC4899', '보라': '#8B5CF6', '주황': '#F97316', '흰색': '#FFFFFF', '검정': '#1E293B'
  };
  function drawEqRow(eq, cx, y) {
    let out = '';
    const step = 36, startX = cx - ((eq.length - 1) * step) / 2;
    for (let i = 0; i < eq.length; i++) {
      const tok = String(eq[i]), tx = startX + i * step;
      if (tok === '□' || tok === '㉠' || tok === '㉡') {
        out += boxBlankW111(tx - 17, y - 15, 34, 30, tok, '#FFFFFF');
      } else {
        out += '<text x="' + tx + '" y="' + y + '" font-size="18" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(tok) + '</text>';
      }
    }
    return out;
  }
  if (input.mode === 'twoGroupsAdd') {
    const W = 304, H = 176;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    const counts = [input.a, input.b];
    const cols = [colorHex[input.c1] || '#3B82F6', colorHex[input.c2] || '#16A34A'];
    for (let g = 0; g < 2; g++) {
      const gx = 16 + g * 144;
      let rem = counts[g];
      for (let b = 0; b < 2; b++) {
        const by = 12 + b * 54;
        s += '<rect x="' + gx + '" y="' + by + '" width="128" height="46" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
        for (let i = 0; i < 10; i++) {
          const r = Math.floor(i / 5), c = i % 5;
          const ix = gx + 14 + c * 25, iy = by + 13 + r * 20;
          s += '<circle cx="' + ix + '" cy="' + (iy - 5) + '" r="1.5" fill="#176E5C"/>';
          if (rem > 0) {
            s += '<path d="M ' + (ix - 7) + ' ' + (iy + 4) + ' A 7 7 0 0 1 ' + (ix + 7) + ' ' + (iy + 4) + ' Z" fill="' + cols[g] + '" stroke="#1B3A5B" stroke-width="1"/>';
            s += '<rect x="' + (ix - 8) + '" y="' + (iy + 3) + '" width="16" height="3" rx="1" fill="' + cols[g] + '" stroke="#1B3A5B" stroke-width="0.8"/>';
            rem--;
          }
        }
      }
    }
    s += drawEqRow(input.eq, W / 2, 146);
    return s + '</svg>';
  }
  if (input.mode === 'compareRowsSub') {
    const n = input.aTens, m = input.bTens;
    const cell = 15, fw = cell * 5, fh = cell * 2, gap = 7;
    const totalW = n * fw + (n - 1) * gap;
    const W = Math.max(240, totalW + 24), H = 148;
    const x0 = (W - totalW) / 2;
    const fill1 = colorHex[input.c1] || '#FFFFFF', fill2 = colorHex[input.c2] || '#1E293B';
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    for (let row = 0; row < 2; row++) {
      const fy = 12 + row * (fh + 12);
      for (let f = 0; f < n; f++) {
        const fx = x0 + f * (fw + gap);
        s += '<rect x="' + fx + '" y="' + fy + '" width="' + fw + '" height="' + fh + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.3"/>';
        for (let k = 1; k < 5; k++) s += '<line x1="' + (fx + k * cell) + '" y1="' + fy + '" x2="' + (fx + k * cell) + '" y2="' + (fy + fh) + '" stroke="#176E5C" stroke-width="0.9"/>';
        s += '<line x1="' + fx + '" y1="' + (fy + cell) + '" x2="' + (fx + fw) + '" y2="' + (fy + cell) + '" stroke="#176E5C" stroke-width="0.9"/>';
        const hasStone = row === 0 || f < m;
        if (hasStone) {
          for (let i = 0; i < 10; i++) {
            const cx = fx + (i % 5) * cell + cell / 2, cy = fy + Math.floor(i / 5) * cell + cell / 2;
            s += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + (row === 0 ? fill1 : fill2) + '" stroke="#1B3A5B" stroke-width="1.1"/>';
          }
        }
      }
    }
    s += drawEqRow(input.eq, W / 2, 120);
    return s + '</svg>';
  }
  const n = input.aTens, sub = input.bTens;
  const perRow = 3, rowsCnt = Math.ceil(n / perRow);
  const cell = 17, fw = cell * 5, fh = cell * 2, gapX = 10, gapY = 10;
  const colsUsed = Math.min(n, perRow);
  const totalW = colsUsed * fw + (colsUsed - 1) * gapX;
  const W = Math.max(240, totalW + 24), H = rowsCnt * (fh + gapY) + 56;
  const x0 = (W - totalW) / 2;
  const fill = colorHex[input.c1] || '#ED764B';
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let f = 0; f < n; f++) {
    const r = Math.floor(f / perRow), c = f % perRow;
    const fx = x0 + c * (fw + gapX), fy = 12 + r * (fh + gapY);
    s += '<rect x="' + fx + '" y="' + fy + '" width="' + fw + '" height="' + fh + '" rx="3" fill="#D9F0E9" fill-opacity="0.4" stroke="#176E5C" stroke-width="1.3"/>';
    for (let k = 1; k < 5; k++) s += '<line x1="' + (fx + k * cell) + '" y1="' + fy + '" x2="' + (fx + k * cell) + '" y2="' + (fy + fh) + '" stroke="#176E5C" stroke-width="0.9"/>';
    s += '<line x1="' + fx + '" y1="' + (fy + cell) + '" x2="' + (fx + fw) + '" y2="' + (fy + cell) + '" stroke="#176E5C" stroke-width="0.9"/>';
    for (let i = 0; i < 10; i++) {
      const cx = fx + (i % 5) * cell + cell / 2, cy = fy + Math.floor(i / 5) * cell + cell / 2;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="5.5" fill="' + fill + '" stroke="#1B3A5B" stroke-width="1"/>';
    }
    if (f >= n - sub) {
      s += '<line x1="' + (fx + 4) + '" y1="' + (fy + fh - 3) + '" x2="' + (fx + fw - 4) + '" y2="' + (fy + 3) + '" stroke="#E2553A" stroke-width="2.6"/>';
    }
  }
  s += drawEqRow(input.eq, W / 2, H - 24);
  return s + '</svg>';
}

/** drawSceneInfoW111(input) : 운동하는 아이, 두 과일 바구니, 알림 칠판, 가게 진열대 그림을 그린다.
 * 필드: mode('kidActivity'|'twoBaskets'|'board'|'bakeryShelf'), title, line1, line2, label1, label2, c1, c2
 * 예시: { mode: 'board', title: '<아침활동>', line1: '· 달리기 13명: 운동장에 모이기', line2: '· 나머지 학생: 교실에서 책 읽기' }
 */
function drawSceneInfoW111(input) {
  if (input.mode === 'kidActivity') {
    const W = 180, H = 132;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<path d="M 48 76 C 36 14, 144 14, 132 76" fill="none" stroke="#ED764B" stroke-width="2.2"/>';
    s += '<path d="M 48 76 C 54 122, 126 122, 132 76" fill="none" stroke="#ED764B" stroke-width="2.2" stroke-dasharray="4,3"/>';
    s += '<circle cx="90" cy="46" r="16" fill="#FDE68A" stroke="#1B3A5B" stroke-width="1.6"/>';
    s += '<path d="M 74 42 Q 90 24 106 42 Z" fill="#1B3A5B"/>';
    s += '<circle cx="84" cy="46" r="1.8" fill="#1B3A5B"/><circle cx="96" cy="46" r="1.8" fill="#1B3A5B"/>';
    s += '<path d="M 85 53 Q 90 57 95 53" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>';
    s += '<rect x="76" y="63" width="28" height="28" rx="6" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<line x1="76" y1="68" x2="50" y2="76" stroke="#1B3A5B" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<line x1="104" y1="68" x2="130" y2="76" stroke="#1B3A5B" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<line x1="83" y1="91" x2="80" y2="112" stroke="#1B3A5B" stroke-width="2.8" stroke-linecap="round"/>';
    s += '<line x1="97" y1="91" x2="100" y2="112" stroke="#1B3A5B" stroke-width="2.8" stroke-linecap="round"/>';
    return s + '</svg>';
  }
  if (input.mode === 'twoBaskets') {
    const W = 268, H = 120;
    const cols = [input.c1 || '#EF4444', input.c2 || '#F97316'];
    const lbs = [input.label1 || '', input.label2 || ''];
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    for (let k = 0; k < 2; k++) {
      const cx = 72 + k * 124;
      for (let i = -2; i <= 2; i++) s += '<circle cx="' + (cx + i * 11) + '" cy="42" r="9" fill="' + cols[k] + '" stroke="#1B3A5B" stroke-width="1.1"/>';
      for (let i = -1; i <= 1; i++) s += '<circle cx="' + (cx + i * 12) + '" cy="31" r="9" fill="' + cols[k] + '" stroke="#1B3A5B" stroke-width="1.1"/>';
      s += '<polygon points="' + (cx - 42) + ',46 ' + (cx + 42) + ',46 ' + (cx + 32) + ',102 ' + (cx - 32) + ',102" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
      s += '<rect x="' + (cx - 45) + '" y="44" width="90" height="9" rx="4" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
      if (lbs[k]) {
        s += '<rect x="' + (cx - 28) + '" y="62" width="56" height="26" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.3"/>';
        s += '<text x="' + cx + '" y="76" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(lbs[k]) + '</text>';
      }
    }
    return s + '</svg>';
  }
  if (input.mode === 'bakeryShelf') {
    const W = 260, H = 122;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="30" y="14" width="200" height="96" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<rect x="30" y="14" width="200" height="28" rx="6" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="130" y="29" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(input.title || '빵집') + '</text>';
    s += '<rect x="52" y="54" width="156" height="40" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.4"/>';
    s += '<text x="130" y="75" font-size="16" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(input.label1 || '') + '</text>';
    return s + '</svg>';
  }
  const W = 328, H = 116;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="10" width="308" height="96" rx="6" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>';
  s += '<rect x="16" y="16" width="296" height="84" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>';
  s += '<text x="28" y="34" font-size="15" font-weight="bold" fill="#1B3A5B" dominant-baseline="central">' + escW111(input.title) + '</text>';
  s += '<text x="28" y="60" font-size="15" fill="#1B3A5B" dominant-baseline="central">' + escW111(input.line1) + '</text>';
  s += '<text x="28" y="84" font-size="15" fill="#1B3A5B" dominant-baseline="central">' + escW111(input.line2) + '</text>';
  return s + '</svg>';
}

/** drawRuleStripsW111(input) : 규칙에 따라 수를 놓은 3칸짜리 수 띠 4개(2x2 배치)를 그린다.
 * 필드: strips([[a,b,c], [d,e,f], [g,h,i], [j,k,l]])
 * 예시: { strips: [[24,12,'㉠'], [35,12,47], [53,12,65], ['㉡',12,54]] }
 */
function drawRuleStripsW111(input) {
  const cw = 42, ch = 36, W = 308, H = 104;
  const fills = ['#D9F0E9', '#AEDDCF', '#FFFFFF'];
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  const st = input.strips || [];
  for (let i = 0; i < 4; i++) {
    const col = i % 2, row = Math.floor(i / 2);
    const sx = 14 + col * 154, sy = 12 + row * 46;
    const arr = st[i] || [];
    for (let j = 0; j < 3; j++) {
      const x = sx + j * cw;
      const val = String(arr[j]);
      const isSym = val === '㉠' || val === '㉡';
      s += '<rect x="' + x + '" y="' + sy + '" width="' + cw + '" height="' + ch + '" fill="' + (isSym ? '#FFFFFF' : fills[j]) + '" stroke="#176E5C" stroke-width="1.5"/>';
      s += '<text x="' + (x + cw / 2) + '" y="' + (sy + ch / 2 + 1) + '" font-size="16" font-weight="' + (isSym ? 'bold' : 'normal') + '" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(val) + '</text>';
    }
  }
  return s + '</svg>';
}

/** drawPouchesBogieW111(input) : 두 주머니의 수, <보기> 상자의 식 3개, 아래 뺄셈식 빈칸을 그린다.
 * 필드: leftNums(number[]), rightNums(number[]), bogie(string[]), labels(['㉠','㉡','㉢'])
 * 예시: { leftNums:[67,48,87,79], rightNums:[14,21,13,15], bogie:['48\u221216','67\u221221','87\u221267'], labels:['㉠','㉡','㉢'] }
 */
function drawPouchesBogieW111(input) {
  const W = 324, H = 242;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  const bags = [input.leftNums || [], input.rightNums || []];
  for (let b = 0; b < 2; b++) {
    const cx = 86 + b * 152;
    s += '<path d="M ' + (cx - 24) + ' 26 C ' + (cx - 24) + ' 8, ' + (cx + 24) + ' 8, ' + (cx + 24) + ' 26" fill="none" stroke="#176E5C" stroke-width="3"/>';
    s += '<rect x="' + (cx - 58) + '" y="26" width="116" height="84" rx="16" fill="' + (b === 0 ? '#D9F0E9' : '#AEDDCF') + '" stroke="#176E5C" stroke-width="1.8"/>';
    const nums = bags[b];
    const pos = nums.length === 4
      ? [[-26, 48], [26, 48], [-26, 86], [26, 86]]
      : [[-32, 48], [0, 48], [32, 48], [-20, 86], [20, 86]];
    for (let i = 0; i < nums.length; i++) {
      const px = cx + pos[i][0], py = pos[i][1];
      s += '<circle cx="' + px + '" cy="' + py + '" r="15" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.3"/>';
      s += '<text x="' + px + '" y="' + (py + 1) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + nums[i] + '</text>';
    }
  }
  s += '<rect x="14" y="130" width="296" height="48" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.4"/>';
  s += '<rect x="24" y="120" width="54" height="20" rx="3" fill="#FFFFFF"/>';
  s += '<text x="51" y="130" font-size="15" font-weight="bold" fill="#176E5C" text-anchor="middle" dominant-baseline="central">&lt;보기&gt;</text>';
  const bg = input.bogie || [];
  for (let i = 0; i < bg.length; i++) {
    const bx = 66 + i * 96;
    s += '<text x="' + bx + '" y="156" font-size="16" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">' + escW111(bg[i]) + '</text>';
  }
  const lbs = input.labels || ['㉠', '㉡', '㉢'];
  s += boxBlankW111(68, 194, 44, 34, lbs[0], '#D9F0E9');
  s += '<text x="128" y="211" font-size="18" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">\u2212</text>';
  s += boxBlankW111(144, 194, 44, 34, lbs[1], '#AEDDCF');
  s += '<text x="204" y="211" font-size="18" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">=</text>';
  s += boxBlankW111(220, 194, 44, 34, lbs[2], '#FFFFFF');
  return s + '</svg>';
}

const NEW_TOOLS = {
  drawPatternSubW111: function (input) { return drawPatternSubW111(input); },
  drawDiamondEqGridW111: function (input) { return drawDiamondEqGridW111(input); },
  drawWrongVerticalW111: function (input) { return drawWrongVerticalW111(input); },
  drawShapeNumsW111: function (input) { return drawShapeNumsW111(input); },
  drawTenFramesCalcW111: function (input) { return drawTenFramesCalcW111(input); },
  drawSceneInfoW111: function (input) { return drawSceneInfoW111(input); },
  drawRuleStripsW111: function (input) { return drawRuleStripsW111(input); },
  drawPouchesBogieW111: function (input) { return drawPouchesBogieW111(input); }
};

REGISTER((function (H) {
  const T = [];

  const BUNDLE_ITEMS = [
    ['사과', '빨강'], ['귤', '주황'], ['별', '노랑'],
    ['구슬', '파랑'], ['사탕', '분홍'], ['초콜릿', '보라']
  ];
  const KIDS = ['민기', '세준', '수정', '지우', '하은', '도윤', '서연', '은혁'];

  // 묶음 1 (문항 1, 2) - 3단계
  T.push({
    id: 'w11101',
    name: '규칙적인 뺄셈식에서 빼는 수 구하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const pool = [];
      for (let A = 11; A <= 15; A++) {
        for (let s0 = Math.max(2, A - 9); s0 <= Math.min(6, A - 5); s0++) {
          pool.push([A, s0, 1]);
          pool.push([A, s0 + 3, -1]);
        }
      }
      const [A, sStart, dir] = R.pick(pool);
      const subs = [0, 1, 2, 3].map(i => sStart + dir * i);
      const diffs = subs.map(s => A - s);
      const rows = [
        { a: A, b: String(subs[0]), c: diffs[0] },
        { a: A, b: '㉠', c: diffs[1] },
        { a: A, b: '㉡', c: diffs[2] },
        { a: A, b: '㉢', c: diffs[3] }
      ];
      const fmt = (x, y, z) => '$' + x + '$, $' + y + '$, $' + z + '$';
      const correct = fmt(subs[1], subs[2], subs[3]);
      const wrongs = [
        fmt(subs[1] + 1, subs[2] + 1, subs[3] + 1),
        fmt(subs[1] - 1, subs[2] - 1, subs[3] - 1),
        fmt(subs[3], subs[2], subs[1]),
        fmt(diffs[1], diffs[2], diffs[3]),
        fmt(subs[0], subs[1], subs[2])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '식에서 규칙을 찾아 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawPatternSubW111', input: { mode: 'subMidBox', rows } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + A + '-' + subs[1] + '=' + diffs[1] + '$, $' + A + '-' + subs[2] + '=' + diffs[2] + '$, $' + A + '-' + subs[3] + '=' + diffs[3] + '$이므로 ㉠은 $' + subs[1] + '$, ㉡은 $' + subs[2] + '$, ㉢은 $' + subs[3] + '$이다.'
      };
    }
  });

  // 묶음 2 (문항 3, 4) - 4단계
  T.push({
    id: 'w11102',
    name: '마름모 표에서 차가 같은 뺄셈식 모두 찾기',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const combos = [];
      for (let m0 = 11; m0 <= 14; m0++) {
        for (let sC = 4; sC <= 7; sC++) {
          for (const off of [-2, 0, 2]) {
            const targetD = m0 - sC + 2 + off;
            if (targetD >= 4 && targetD <= 9) {
              combos.push([m0, sC, off, 1]);
              combos.push([m0, sC, off, -1]);
            }
          }
        }
      }
      const [m0, sC, off, dirC] = R.pick(combos);
      const targetD = m0 - sC + 2 + off;
      const grid = [];
      const texAt = [];
      const matchList = [];
      for (let r = 0; r < 5; r++) {
        grid[r] = [];
        texAt[r] = [];
        for (let c = 0; c < 5; c++) {
          if (Math.abs(r - 2) + Math.abs(c - 2) <= 2) {
            const m = m0 + r, s = sC + dirC * (c - 2);
            grid[r][c] = m + '\u2212' + s;
            texAt[r][c] = '$' + m + '-' + s + '$';
            if (m - s === targetD) matchList.push(texAt[r][c]);
          } else {
            grid[r][c] = null;
            texAt[r][c] = null;
          }
        }
      }
      const diagGroup = (dOff) => {
        const dVal = m0 - sC + 2 + dOff;
        const arr = [];
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 5; c++) {
            if (texAt[r][c]) {
              const m = m0 + r, s = sC + dirC * (c - 2);
              if (m - s === dVal) arr.push(texAt[r][c]);
            }
          }
        }
        return arr.join(', ');
      };
      const correct = matchList.join(', ');
      const otherOffs = [-2, 0, 2].filter(x => x !== off);
      const wrongs = [
        diagGroup(otherOffs[0]),
        diagGroup(otherOffs[1]),
        [texAt[1][2], texAt[2][2], texAt[3][2]].join(', '),
        [texAt[2][1], texAt[2][2], texAt[2][3]].join(', '),
        [texAt[0][2], texAt[2][2], texAt[4][2]].join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '표에서 차가 $' + targetD + '$인 뺄셈식을 모두 찾아 색칠하려고 합니다. 색칠해야 하는 칸의 식을 모두 짝 지은 것을 고르세요.',
        figure: { tool: 'drawDiamondEqGridW111', input: { grid } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '차가 $' + targetD + '$인 뺄셈식은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 3-1 (문항 5) - 2단계 (단답)
  T.push({
    id: 'w11103',
    name: '묶음 그림을 보고 (몇십)+(몇)의 합 구하기',
    pages: [5],
    level: 2,
    gen(R) {
      const [kind, color] = R.pick(BUNDLE_ITEMS);
      const tens = R.int(1, 8);
      const ones = R.int(1, 9);
      const a = tens * 10, ans = a + ones;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawBundleMathE21H',
          input: { mode: 'bundles', kind, color, tens1: tens, ones1: 0, tens2: 0, ones2: ones, eq: [String(a), '+', String(ones), '=', '□'] }
        },
        answer: ans,
        solution: '$10$개씩 묶음 $' + tens + '$개와 낱개 $' + ones + '$개이므로 $' + a + '+' + ones + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 3-2 (문항 6) - 2단계 (객관식)
  T.push({
    id: 'w11104',
    name: '묶음 그림을 보고 (몇십)+(몇) 덧셈식 완성하기',
    pages: [6],
    level: 2,
    gen(R) {
      const [kind, color] = R.pick(BUNDLE_ITEMS);
      const tens = R.int(1, 8);
      const ones = R.int(1, 9);
      const a = tens * 10, ans = a + ones;
      const fmt = (x, y) => '$' + x + '$, $' + y + '$';
      const correct = fmt(ones, ans);
      const wrongs = [
        fmt(ones, ones * 10 + tens),
        fmt(ones * 10, a + ones * 10 <= 99 ? a + ones * 10 : ans + 10),
        fmt(ones, tens + ones),
        fmt(ones === 9 ? 8 : ones + 1, ans === 99 ? 98 : ans + 1),
        fmt(tens, ans)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBundleMathE21H',
          input: { mode: 'bundles', kind, color, tens1: tens, ones1: 0, tens2: 0, ones2: ones, eq: [String(a), '+', '㉠', '=', '㉡'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '낱개는 $' + ones + '$개이므로 $' + a + '+' + ones + '=' + ans + '$이다. 따라서 ㉠은 $' + ones + '$, ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // 묶음 4-1 (문항 7, 9, 10, 12) - 4단계 (그림 있는 활동 문장제)
  T.push({
    id: 'w11105',
    name: '운동 횟수의 합 구하기 문장제',
    pages: [7, 9, 10, 12],
    level: 4,
    gen(R) {
      const name = R.pick(KIDS);
      const acts = [
        ['줄넘기', '아침', '저녁', '오늘'],
        ['줄넘기', '오전', '오후', '오늘'],
        ['줄넘기', '어제', '오늘', '어제와 오늘']
      ];
      const [act, tA, tB, tAll] = R.pick(acts);
      const t1 = R.int(1, 5), t2 = R.int(1, 9 - t1);
      const o1 = R.int(1, 8), o2 = R.int(1, 9 - o1);
      const a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a + b;
      const nSub = name + H.josa(name, '이는');
      const actObj = act + H.josa(act, '을를');
      return {
        question: nSub + ' ' + (tA === '어제' ? '어제 ' : tA + '에 ') + actObj + ' $' + a + '$번, ' + (tB === '오늘' ? '오늘은 ' : tB + '에는 ') + '$' + b + '$번 했습니다. ' + nSub + ' ' + tAll + ' ' + actObj + ' 모두 몇 번 했는지 구하세요.',
        figure: { tool: 'drawSceneInfoW111', input: { mode: 'kidActivity' } },
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이므로 모두 $' + ans + '$번 했다.'
      };
    }
  });

  // 묶음 4-2 (문항 8, 11, 13) - 4단계 (생활 속 합 구하기 문장제)
  T.push({
    id: 'w11106',
    name: '두 자리 수 덧셈 문장제',
    pages: [8, 11, 13],
    level: 4,
    gen(R) {
      const name = R.pick(KIDS);
      const t1 = R.int(1, 5), t2 = R.int(1, 9 - t1);
      const o1 = R.int(1, 8), o2 = R.int(1, 9 - o1);
      const a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a + b;
      const kind = R.int(1, 4);
      let q = '', unit = '개';
      if (kind === 1) {
        q = name + H.josa(name, '이는') + ' 가게에서 빵 $' + a + '$개와 음료수 $' + b + '$개를 샀습니다. 산 빵과 음료수는 모두 몇 개인지 구하세요.';
      } else if (kind === 2) {
        q = '인형 가게에 곰 인형이 $' + a + '$개, 토끼 인형이 $' + b + '$개 있습니다. 곰 인형과 토끼 인형은 모두 몇 개인지 구하세요.';
      } else if (kind === 3) {
        unit = '명';
        q = name + '네 반 남학생은 $' + a + '$명이고, 여학생은 $' + b + '$명입니다. ' + name + '네 반 학생은 모두 몇 명인지 구하세요.';
      } else {
        unit = '송이';
        q = '꽃집에 장미가 $' + a + '$송이, 튤립이 $' + b + '$송이 있습니다. 장미와 튤립은 모두 몇 송이인지 구하세요.';
      }
      return {
        question: q,
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이므로 모두 $' + ans + '$' + unit + '이다.'
      };
    }
  });

  // 묶음 5 (문항 14, 15) - 3단계
  T.push({
    id: 'w11107',
    name: '합이 같은 두 자리 수 덧셈식 찾기',
    pages: [14, 15],
    level: 3,
    gen(R) {
      const Tsum = R.int(4, 8), Osum = R.int(4, 9);
      const S = Tsum * 10 + Osum;
      const pairs = [];
      for (let t = 1; t < Tsum; t++) {
        for (let o = 1; o < Osum; o++) {
          pairs.push([t * 10 + o, (Tsum - t) * 10 + (Osum - o)]);
        }
      }
      const picked = R.sample(pairs, 2);
      const [a1, b1] = picked[0];
      let [a2, b2] = picked[1];
      if (a2 === b1 && b2 === a1 && pairs.length >= 3) {
        for (const p of pairs) {
          if (p[0] !== a1 && p[0] !== b1) { a2 = p[0]; b2 = p[1]; break; }
        }
      }
      const makeSumExpr = (target) => {
        const tt = Math.floor(target / 10), oo = target % 10;
        const x = R.int(1, Math.max(1, tt - 1)) * 10 + R.int(1, Math.max(1, oo - 1));
        return '$' + x + ' + ' + (target - x) + '$';
      };
      const correct = '$' + a2 + ' + ' + b2 + '$';
      const candTargets = [S - 10, S + 10, S - 1, S + 1, S - 11, S + 11].filter(v => v >= 22 && v <= 99 && v % 10 >= 2);
      const wrongs = candTargets.map(makeSumExpr);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식과 합이 같은 덧셈식을 고르세요.',
        figure: { tool: 'drawDiagramE26H', input: { mode: 'singleEq', eq: a1 + ' + ' + b1, boxed: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a1 + '+' + b1 + '=' + S + '$이고, $' + a2 + '+' + b2 + '=' + S + '$이므로 합이 같은 식은 $' + a2 + '+' + b2 + '$이다.'
      };
    }
  });

  // 묶음 6 (문항 16, 17) - 3단계
  T.push({
    id: 'w11108',
    name: '자릿값을 잘못 맞춘 (몇)+(몇십몇) 바르게 고쳐 계산하기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const a = R.int(2, 7);
      const t = R.int(1, 9 - a);
      const o = R.int(1, 9 - a);
      const b = t * 10 + o;
      const ans = a + b;
      return {
        question: H.m(a + '+' + b, '을를') + ' 다음과 같이 잘못 계산했습니다. 바르게 고쳐 계산한 값을 쓰세요.',
        figure: {
          tool: 'drawWrongVerticalW111',
          input: { topT: String(a), topO: '', botT: String(t), botO: String(o), resT: String(a + t), resO: String(o), op: '+', blank: '□' }
        },
        answer: ans,
        solution: '낱개의 수 $' + a + '$' + H.josa(a, '은는') + ' 일의 자리에 맞추어 더해야 하므로 $' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 7 (문항 18, 19) - 3단계
  T.push({
    id: 'w11109',
    name: '같은 모양 입체도형에 적힌 수의 합 구하기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      function mkPair() {
        const t1 = R.int(1, 6), t2 = R.int(1, 9 - t1);
        const isZeroOne = R.int(0, 2) === 0;
        const o1 = isZeroOne ? 0 : R.int(1, 7);
        const o2 = R.int(1, 9 - o1);
        return [t1 * 10 + o1, t2 * 10 + o2];
      }
      const pCube = mkPair(), pCyl = mkPair(), pSph = mkPair();
      const sCube = pCube[0] + pCube[1], sCyl = pCyl[0] + pCyl[1], sSph = pSph[0] + pSph[1];
      const items = R.shuffle([
        { type: 'cube', num: pCube[0] }, { type: 'cube', num: pCube[1] },
        { type: 'cylinder', num: pCyl[0] }, { type: 'cylinder', num: pCyl[1] },
        { type: 'sphere', num: pSph[0] }, { type: 'sphere', num: pSph[1] }
      ]);
      const fmt = (x, y, z) => '$' + x + '$, $' + y + '$, $' + z + '$';
      const correct = fmt(sCube, sCyl, sSph);
      const wrongs = [
        fmt(sCube + 10 <= 99 ? sCube + 10 : sCube - 10, sCyl, sSph),
        fmt(sCube, sCyl + 1 <= 99 ? sCyl + 1 : sCyl - 1, sSph),
        fmt(sCyl, sCube, sSph === sCyl && sCube === sCyl ? sSph - 1 : sSph),
        fmt(sCube, sSph, sCyl === sSph ? sCyl - 1 : sCyl),
        fmt(sCube - 1, sCyl - 1, sSph - 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '같은 모양에 적힌 수의 합을 구하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawShapeNumsW111', input: { items, labels: ['㉠', '㉡', '㉢'] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + pCube[0] + '+' + pCube[1] + '=' + sCube + '$, ㉡은 $' + pCyl[0] + '+' + pCyl[1] + '=' + sCyl + '$, ㉢은 $' + pSph[0] + '+' + pSph[1] + '=' + sSph + '$이다.'
      };
    }
  });

  // 묶음 8 (문항 20) - 2단계
  T.push({
    id: 'w11110',
    name: '묶음 그림을 보고 (몇십몇)+(몇십몇) 덧셈식 완성하기',
    pages: [20],
    level: 2,
    gen(R) {
      const [kind, color] = R.pick(BUNDLE_ITEMS);
      const t1 = R.int(1, 5), o1 = R.int(1, 8);
      const t2 = R.int(1, 8 - t1), o2 = R.int(1, 9 - o1);
      const a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a + b;
      const fmt = (x, y) => '$' + x + '$, $' + y + '$';
      const correct = fmt(b, ans);
      const wrongs = [
        fmt(b, ans + 10 <= 99 ? ans + 10 : ans - 10),
        fmt(o2 * 10 + t2, a + o2 * 10 + t2 <= 99 ? a + o2 * 10 + t2 : ans - 1),
        fmt(b, ans - 1),
        fmt(b + 1, ans + 1),
        fmt(t2 * 10, a + t2 * 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBundleMathE21H',
          input: { mode: 'bundles', kind, color, tens1: t1, ones1: o1, tens2: t2, ones2: o2, eq: [String(a), '+', '㉠', '=', '㉡'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '오른쪽 그림의 수는 $' + b + '$이므로 $' + a + '+' + b + '=' + ans + '$이다. 따라서 ㉠은 $' + b + '$, ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // 묶음 9 (문항 21) - 4단계
  T.push({
    id: 'w11111',
    name: '걸이판 그림을 보고 두 모자의 수 덧셈식 완성하기',
    pages: [21],
    level: 4,
    gen(R) {
      const colorPairs = [
        ['파랑', '초록', '파란색', '초록색'],
        ['빨강', '노랑', '빨간색', '노란색'],
        ['분홍', '파랑', '분홍색', '파란색'],
        ['보라', '주황', '보라색', '주황색']
      ];
      const [c1, c2, w1, w2] = R.pick(colorPairs);
      const o1 = R.int(1, 8);
      const a = 10 + o1;
      const bOpts = [10, 20];
      for (let o2 = 1; o2 <= 9 - o1; o2++) bOpts.push(10 + o2);
      const b = R.pick(bOpts);
      const ans = a + b;
      const fmt = (x, y) => '$' + x + '$, $' + y + '$';
      const correct = fmt(b, ans);
      const wrongs = [
        fmt(b, ans + 10),
        fmt(b, ans - 10),
        fmt(b === 20 ? 10 : b + 1, ans + 1),
        fmt(a, a + a <= 99 ? a + a : ans + 2),
        fmt(b - 1, ans - 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: w1 + ' 모자와 ' + w2 + ' 모자는 모두 몇 개인지 덧셈식을 쓰려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTenFramesCalcW111',
          input: { mode: 'twoGroupsAdd', a, b, c1, c2, eq: [String(a), '+', '㉠', '=', '㉡'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: w1 + ' 모자는 $' + a + '$개, ' + w2 + ' 모자는 $' + b + '$개이므로 $' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 10 (문항 22) - 3단계
  T.push({
    id: 'w11112',
    name: '10칸 판 그림을 보고 (몇십)-(몇십) 비교 식 완성하기',
    pages: [22],
    level: 3,
    gen(R) {
      const pairs = [
        ['흰색', '검정', '흰색 바둑돌', '검은색 바둑돌'],
        ['파랑', '빨강', '파란색 바둑돌', '빨간색 바둑돌'],
        ['노랑', '초록', '노란색 구슬', '초록색 구슬'],
        ['분홍', '보라', '분홍색 구슬', '보라색 구슬'],
        ['주황', '파랑', '주황색 단추', '파란색 단추']
      ];
      const [c1, c2, name1, name2] = R.pick(pairs);
      const aTens = R.int(2, 4);
      const bTens = R.int(1, aTens - 1);
      const a = aTens * 10, b = bTens * 10, ans = a - b;
      const fmt = (x, y) => '$' + x + '$, $' + y + '$';
      const correct = fmt(b, ans);
      const wrongs = [
        fmt(b, a + b),
        fmt(bTens, aTens - bTens),
        fmt(b + 10, ans + 10),
        fmt(ans, ans === b ? b + 10 : b),
        fmt(b, ans + 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: name1 + H.josa(name1, '은는') + ' ' + name2 + '보다 몇 개 더 많은지 알아보려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTenFramesCalcW111',
          input: { mode: 'compareRowsSub', aTens, bTens, c1, c2, eq: [String(a), '\u2212', '㉠', '=', '㉡'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: name1 + H.josa(name1, '은는') + ' $' + a + '$개, ' + name2 + H.josa(name2, '은는') + ' $' + b + '$개이므로 $' + a + '-' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 11 (문항 23) - 2단계
  T.push({
    id: 'w11113',
    name: '묶음 지우기 그림을 보고 (몇십)-(몇십) 계산하기',
    pages: [23],
    level: 2,
    gen(R) {
      const items = [
        ['공깃돌', '주황'], ['구슬', '파랑'], ['바둑돌', '분홍'], ['단추', '초록']
      ];
      const [item, c1] = R.pick(items);
      const aTens = R.int(2, 9);
      const bTens = R.int(1, aTens - 1);
      const a = aTens * 10, b = bTens * 10, ans = a - b;
      return {
        question: '남은 ' + item + H.josa(item, '은는') + ' 몇 개인지 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTenFramesCalcW111',
          input: { mode: 'crossTensSub', aTens, bTens, c1, eq: [String(a), '\u2212', String(b), '=', '□'] }
        },
        answer: ans,
        solution: '$' + a + '$개에서 $' + b + '$개를 지웠으므로 남은 ' + item + H.josa(item, '은는') + ' $' + a + '-' + b + '=' + ans + '$개이다.'
      };
    }
  });

  // 묶음 12-1 (문항 24, 26, 27) - 4단계 (두 바구니 그림 비교 문장제)
  T.push({
    id: 'w11114',
    name: '두 바구니 과일 수 비교하기 문장제',
    pages: [24, 26, 27],
    level: 4,
    gen(R) {
      const fruits = [
        ['사과', '#EF4444', '귤', '#F97316'],
        ['딸기', '#EC4899', '레몬', '#FACC15'],
        ['자두', '#8B5CF6', '살구', '#F97316'],
        ['사과', '#EF4444', '참외', '#FACC15']
      ];
      const [f1, col1, f2, col2] = R.pick(fruits);
      const t2 = R.int(1, 6), t1 = R.int(t2 + 1, 9);
      const o2 = R.int(1, 7), o1 = R.int(o2 + 1, 9);
      const small = t2 * 10 + o2, large = t1 * 10 + o1, ans = large - small;
      return {
        question: f1 + H.josa(f1, '이가') + ' $' + small + '$개, ' + f2 + H.josa(f2, '이가') + ' $' + large + '$개 있습니다. ' + f2 + H.josa(f2, '은는') + ' ' + f1 + '보다 몇 개 더 많은지 구하세요.',
        figure: {
          tool: 'drawSceneInfoW111',
          input: { mode: 'twoBaskets', c1: col1, c2: col2, label1: small + '개', label2: large + '개' }
        },
        answer: ans,
        solution: '$' + large + '-' + small + '=' + ans + '$이므로 $' + ans + '$개 더 많다.'
      };
    }
  });

  // 묶음 12-2 (문항 25, 28) - 4단계 (비교 문장제)
  T.push({
    id: 'w11115',
    name: '두 자리 수 크기 비교 뺄셈 문장제',
    pages: [25, 28],
    level: 4,
    gen(R) {
      const name = R.pick(KIDS);
      const t2 = R.int(1, 6), t1 = R.int(t2 + 1, 9);
      const o2 = R.int(1, 7), o1 = R.int(o2 + 1, 9);
      const a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a - b;
      const sc = R.int(1, 4);
      let q = '', unit = '개';
      if (sc === 1) {
        unit = '자루';
        q = name + H.josa(name, '이는') + ' 연필을 $' + a + '$자루, 색연필을 $' + b + '$자루 가지고 있습니다. 연필을 색연필보다 몇 자루 더 많이 가지고 있는지 구하세요.';
      } else if (sc === 2) {
        unit = '마리';
        q = '농장에 닭이 $' + a + '$마리, 오리가 $' + b + '$마리 있습니다. 닭은 오리보다 몇 마리 더 많은지 구하세요.';
      } else if (sc === 3) {
        unit = '권';
        q = '학급 문고에 동화책이 $' + a + '$권, 위인전이 $' + b + '$권 있습니다. 동화책은 위인전보다 몇 권 더 많은지 구하세요.';
      } else {
        unit = '장';
        q = name + H.josa(name, '이는') + ' 파란색 색종이를 $' + a + '$장, 노란색 색종이를 $' + b + '$장 가지고 있습니다. 파란색 색종이는 노란색 색종이보다 몇 장 더 많은지 구하세요.';
      }
      return {
        question: q,
        answer: ans,
        solution: '$' + a + '-' + b + '=' + ans + '$이므로 $' + ans + '$' + unit + ' 더 많다.'
      };
    }
  });

  // 묶음 13 (문항 29, 30) - 4단계
  T.push({
    id: 'w11116',
    name: '알림 칠판을 보고 나머지 학생 수 구하기',
    pages: [29, 30],
    level: 4,
    gen(R) {
      const t2 = R.int(1, 2), t1 = R.int(t2 + 1, 4);
      const o2 = R.int(1, 7), o1 = R.int(o2 + 1, 9);
      const total = t1 * 10 + o1, sub = t2 * 10 + o2, ans = total - sub;
      const boards = [
        ['<아침활동>', '· 달리기 ' + sub + '명: 운동장에 모이기', '· 나머지 학생: 교실에서 책 읽기', '아침활동 시간에 교실에서 책을 읽는'],
        ['<체육 시간>', '· 줄넘기 ' + sub + '명: 강당에 모이기', '· 나머지 학생: 운동장에서 공놀이', '체육 시간에 운동장에서 공놀이를 하는'],
        ['<방과후 활동>', '· 합창부 ' + sub + '명: 음악실에 모이기', '· 나머지 학생: 교실에서 그림 그리기', '방과후 활동 시간에 교실에서 그림을 그리는'],
        ['<독서 시간>', '· 도서부 ' + sub + '명: 도서관에 모이기', '· 나머지 학생: 교실에서 동화 읽기', '독서 시간에 교실에서 동화를 읽는']
      ];
      const [title, line1, line2, askPart] = R.pick(boards);
      return {
        question: '우리 반 학생은 모두 $' + total + '$명입니다. ' + askPart + ' 학생은 몇 명인지 구하세요.',
        figure: { tool: 'drawSceneInfoW111', input: { mode: 'board', title, line1, line2 } },
        answer: ans,
        solution: '전체 학생 $' + total + '$명에서 $' + sub + '$명을 빼면 $' + total + '-' + sub + '=' + ans + '$명이다.'
      };
    }
  });

  // 묶음 14 (문항 31, 32, 33, 34) - 3단계
  T.push({
    id: 'w11117',
    name: '덧셈식과 계산 결과가 같은 뺄셈식 찾기',
    pages: [31, 32, 33, 34],
    level: 3,
    gen(R) {
      const addType = R.int(1, 3);
      let a1, b1, V;
      if (addType === 1) {
        const t = R.int(2, 6), o = R.int(2, 7);
        a1 = t * 10; b1 = o; V = a1 + b1;
      } else if (addType === 2) {
        const t1 = R.int(1, 4), t2 = R.int(1, 7 - t1);
        a1 = t1 * 10; b1 = t2 * 10; V = a1 + b1;
      } else {
        const t1 = R.int(1, 4), t2 = R.int(1, 7 - t1);
        const o1 = R.int(1, 5), o2 = R.int(1, 7 - o1);
        a1 = t1 * 10 + o1; b1 = t2 * 10 + o2; V = a1 + b1;
      }
      function makeSubFor(val) {
        const vt = Math.floor(val / 10), vo = val % 10;
        if (vo === 0) {
          const dt = R.int(1, 9 - vt);
          return '$' + ((vt + dt) * 10) + ' - ' + (dt * 10) + '$';
        }
        const subKind = R.int(1, 3);
        if (subKind === 1 && vt <= 8) {
          const dt = R.int(1, 9 - vt);
          return '$' + ((vt + dt) * 10 + vo) + ' - ' + (dt * 10) + '$';
        }
        if (subKind === 2 && vo <= 8) {
          const do1 = R.int(1, 9 - vo);
          return '$' + (vt * 10 + vo + do1) + ' - ' + do1 + '$';
        }
        const dt = R.int(1, 9 - vt), do1 = R.int(1, 9 - vo);
        return '$' + ((vt + dt) * 10 + vo + do1) + ' - ' + (dt * 10 + do1) + '$';
      }
      const correct = makeSubFor(V);
      const deltas = [-10, 10, -20, 20, -2, 2, 11, -11];
      const wrongs = [];
      for (const d of deltas) {
        const wv = V + d;
        if (wv >= 20 && wv <= 78 && wv % 10 <= 8) wrongs.push(makeSubFor(wv));
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식과 계산 결과가 같은 뺄셈식을 고르세요.',
        figure: { tool: 'drawDiagramE26H', input: { mode: 'singleEq', eq: a1 + ' + ' + b1, boxed: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a1 + '+' + b1 + '=' + V + '$이고, 계산 결과가 $' + V + '$인 뺄셈식은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 15 (문항 35) - 4단계
  T.push({
    id: 'w11118',
    name: '잘못 계산한 (몇십몇)-(몇)의 이유와 바른 값 찾기',
    pages: [35],
    level: 4,
    gen(R) {
      const name = R.pick(KIDS);
      const t = R.int(3, 9), o = R.int(2, 9);
      const b = R.int(1, Math.min(t - 1, o - 1));
      const a = t * 10 + o;
      const wrongAns = (t - b) * 10 + o;
      const rightAns = a - b;
      const correct = '낱개의 수, $' + rightAns + '$';
      const wrongs = [
        '낱개의 수, $' + wrongAns + '$',
        '낱개의 수, $' + (a + b <= 99 ? a + b : rightAns - 1) + '$',
        '$10$개씩 묶음의 수, $' + rightAns + '$',
        '$10$개씩 묶음의 수, $' + wrongAns + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: name + H.josa(name, '이가') + ' ' + H.m(a + '-' + b, '을를') + ' 다음과 같이 잘못 계산했습니다. 잘못된 이유의 ㉠과 바르게 고쳐 계산한 값 ㉡을 차례로 짝 지은 것을 고르세요.\n[이유] 빼는 수 $' + b + '$' + H.josa(b, '은는') + ' ( ㉠ )이므로 같은 자리끼리 맞추어 빼야 합니다.',
        figure: {
          tool: 'drawWrongVerticalW111',
          input: { topT: String(t), topO: String(o), botT: String(b), botO: '', resT: String(t - b), resO: String(o), op: '\u2212', blank: '㉡' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + b + '$' + H.josa(b, '은는') + ' 낱개의 수이므로 낱개의 수끼리 자리를 맞추어 빼면 $' + a + '-' + b + '=' + rightAns + '$이다.'
      };
    }
  });

  // 묶음 16 (문항 36) - 3단계
  T.push({
    id: 'w11119',
    name: '자릿값을 잘못 맞춘 (몇십몇)-(몇) 바르게 고쳐 계산하기',
    pages: [36],
    level: 3,
    gen(R) {
      const t = R.int(3, 9), o = R.int(2, 9);
      const b = R.int(1, Math.min(t - 1, o - 1));
      const a = t * 10 + o;
      const ans = a - b;
      return {
        question: H.m(a + '-' + b, '을를') + ' 다음과 같이 잘못 계산했습니다. 바르게 고쳐 계산한 값을 쓰세요.',
        figure: {
          tool: 'drawWrongVerticalW111',
          input: { topT: String(t), topO: String(o), botT: String(b), botO: '', resT: String(t - b), resO: String(o), op: '\u2212', blank: '□' }
        },
        answer: ans,
        solution: '빼는 수 $' + b + '$' + H.josa(b, '을를') + ' 일의 자리에 맞추어 빼면 $' + a + '-' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 17 (문항 37, 38) - 4단계
  T.push({
    id: 'w11120',
    name: '수 띠의 규칙을 찾아 두 빈칸의 합 구하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const mode = R.int(1, 2);
      const tk = R.int(1, 2), ok = R.int(1, 3);
      const k = tk * 10 + ok;
      const t1 = R.int(1, 5 - tk), t4 = R.int(1, 9 - tk - t1);
      const o1 = R.int(1, 6 - ok), o4 = R.int(1, 9 - ok - o1);
      const a1 = t1 * 10 + o1, a4 = t4 * 10 + o4;
      const cand = [];
      for (let tt = 1; tt <= 9 - tk; tt++) {
        for (let oo = 1; oo <= 9 - ok; oo++) {
          const v = tt * 10 + oo;
          if (v !== a1 && v !== a4) cand.push(v);
        }
      }
      const [a2, a3] = R.sample(cand, 2);
      let strips, ansA, ansB, solText;
      if (mode === 1) {
        ansA = a1 + k;
        ansB = a4;
        strips = [
          [a1, k, '㉠'],
          [a2, k, a2 + k],
          [a3, k, a3 + k],
          ['㉡', k, a4 + k]
        ];
        solText = '첫째 수와 둘째 수를 더하면 셋째 수가 된다. ㉠$=' + a1 + '+' + k + '=' + ansA + '$, ㉡$=' + (a4 + k) + '-' + k + '=' + ansB + '$이므로 합은 $' + (ansA + ansB) + '$이다.';
      } else {
        ansA = a1 + k;
        ansB = a4;
        strips = [
          [k, '㉠', a1],
          [k, a2 + k, a2],
          [k, a3 + k, a3],
          [k, a4 + k, '㉡']
        ];
        solText = '둘째 수에서 첫째 수를 빼면 셋째 수가 된다. ㉠$=' + k + '+' + a1 + '=' + ansA + '$, ㉡$=' + (a4 + k) + '-' + k + '=' + ansB + '$이므로 합은 $' + (ansA + ansB) + '$이다.';
      }
      return {
        question: '규칙에 따라 수를 놓았습니다. ㉠과 ㉡에 알맞은 수의 합을 구하세요.',
        figure: { tool: 'drawRuleStripsW111', input: { strips } },
        answer: ansA + ansB,
        solution: solText
      };
    }
  });

  // 묶음 18-1 (문항 39) - 4단계 (가게 그림 있는 남은 수 문장제)
  T.push({
    id: 'w11121',
    name: '가게에 남아 있는 빵의 수 구하기 문장제',
    pages: [39],
    level: 4,
    gen(R) {
      const items = ['식빵', '도넛', '머핀', '단팥빵', '샌드위치'];
      const item = R.pick(items);
      const t = R.int(2, 8), o = R.int(3, 9);
      const a = t * 10 + o, b = R.int(1, o - 1), ans = a - b;
      return {
        question: '빵집에 ' + item + H.josa(item, '이가') + ' $' + a + '$개 있었는데 그중에서 $' + b + '$개를 팔았습니다. 빵집에 남아 있는 ' + item + H.josa(item, '은는') + ' 몇 개인지 구하세요.',
        figure: {
          tool: 'drawSceneInfoW111',
          input: { mode: 'bakeryShelf', title: '빵집 진열대', label1: '처음 ' + item + ': ' + a + '개' }
        },
        answer: ans,
        solution: '$' + a + '-' + b + '=' + ans + '$이므로 남아 있는 ' + item + H.josa(item, '은는') + ' $' + ans + '$개이다.'
      };
    }
  });

  // 묶음 18-2 (문항 40) - 4단계 (남은 수 문장제)
  T.push({
    id: 'w11122',
    name: '팔고 남은 물건의 수 구하기 문장제',
    pages: [40],
    level: 4,
    gen(R) {
      const list = [
        ['문구점', '실내화', '켤레'],
        ['문구점', '공책', '권'],
        ['문구점', '연필', '자루'],
        ['가게', '모자', '개'],
        ['꽃집', '화분', '개']
      ];
      const [place, item, unit] = R.pick(list);
      const t = R.int(3, 9), o = R.int(3, 9);
      const a = t * 10 + o, b = R.int(1, o - 1), ans = a - b;
      return {
        question: place + '에 ' + item + H.josa(item, '이가') + ' $' + a + '$' + unit + ' 있었는데 그중에서 $' + b + '$' + unit + H.josa(unit, '을를') + ' 팔았습니다. ' + place + '에 남아 있는 ' + item + H.josa(item, '은는') + ' 몇 ' + unit + '인지 구하세요.',
        answer: ans,
        solution: '$' + a + '-' + b + '=' + ans + '$이므로 남아 있는 ' + item + H.josa(item, '은는') + ' $' + ans + '$' + unit + '이다.'
      };
    }
  });

  // 묶음 19 (문항 41, 42, 43, 44) - 4단계
  T.push({
    id: 'w11123',
    name: '뺄셈을 해 보고 차의 규칙 찾기',
    pages: [41, 42, 43, 44],
    level: 4,
    gen(R) {
      const step = R.pick([1, 10]);
      let a0, sub;
      if (step === 1) {
        const t2 = R.int(1, 6), o2 = R.int(1, 6);
        const t1 = R.int(t2 + 1, 9), o1 = R.int(o2 + 3, 9);
        sub = t2 * 10 + o2;
        a0 = t1 * 10 + o1;
      } else {
        const t2 = R.int(1, 5), o2 = R.int(1, 8);
        const t1 = R.int(t2 + 3, 9), o1 = R.int(o2 + 1, 9);
        sub = t2 * 10 + o2;
        a0 = t1 * 10 + o1;
      }
      const d0 = a0 - sub, d1 = d0 - step, d2 = d0 - step * 2;
      const rows = [
        { a: a0, b: sub, c: '㉠' },
        { a: a0 - step, b: sub, c: '㉡' },
        { a: a0 - step * 2, b: sub, c: '㉢' }
      ];
      const otherStep = step === 1 ? 10 : 1;
      const fmt = (x, y, z, w) => '$' + x + '$, $' + y + '$, $' + z + '$, $' + w + '$';
      const correct = fmt(d0, d1, d2, step);
      const wrongs = [
        fmt(d0, d1, d2, otherStep),
        fmt(d0, d0 + step, d0 + step * 2, step),
        fmt(d2, d1, d0, step),
        fmt(d0 + 1, d1 + 1, d2 + 1, step),
        fmt(d0, d1, d2, 2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '뺄셈을 해 보고 알게 된 점을 찾으려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawPatternSubW111', input: { mode: 'subDiffRule', rows, stepLabel: '㉣' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '빼지는 수가 $' + step + '$씩 작아지면 차도 $' + step + '$씩 작아지므로 ㉠$=' + d0 + '$, ㉡$=' + d1 + '$, ㉢$=' + d2 + '$, ㉣$=' + step + '$이다.'
      };
    }
  });

  // 묶음 20 (문항 45, 46) - 3단계
  T.push({
    id: 'w11124',
    name: '두 주머니에서 수를 하나씩 골라 뺄셈식 만들고 계산하기',
    pages: [45, 46],
    level: 3,
    gen(R) {
      const cnt = R.pick([4, 5]);
      const rPool = [];
      for (let t = 1; t <= 3; t++) {
        for (let o = 1; o <= 5; o++) rPool.push(t * 10 + o);
      }
      const rightAndFake = R.sample(rPool, cnt + 1);
      const rightNums = rightAndFake.slice(0, cnt);
      const fakeR = rightAndFake[cnt];
      const R0 = rightNums[0];
      const rT = Math.floor(R0 / 10), rO = R0 % 10;

      const lValidPool = [];
      for (let t = 5; t <= 9; t++) {
        for (let o = rO + 1; o <= 9; o++) lValidPool.push(t * 10 + o);
      }
      const leftNums = R.sample(lValidPool, cnt);
      const L0 = leftNums[0];
      const L1 = leftNums[1];
      const pairL = leftNums[2] > leftNums[3] ? [leftNums[2], leftNums[3]] : [leftNums[3], leftNums[2]];

      const shuffledLeft = R.shuffle(leftNums);
      const shuffledRight = R.shuffle(rightNums);
      const bogie = R.shuffle([
        L0 + ' \u2212 ' + R0,
        L1 + ' \u2212 ' + fakeR,
        pairL[0] + ' \u2212 ' + pairL[1]
      ]);
      const ans = L0 - R0;
      const fmt = (x, y, z) => '$' + x + '$, $' + y + '$, $' + z + '$';
      const correct = fmt(L0, R0, ans);
      const wrongs = [
        fmt(L1, fakeR, L1 - fakeR),
        fmt(pairL[0], pairL[1], Math.abs(pairL[0] - pairL[1]) || 10),
        fmt(L0, R0, ans + 10 <= 99 ? ans + 10 : ans - 10),
        fmt(L0, R0, ans + 1),
        fmt(R0, L0, ans)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 주머니에서 수를 하나씩 골라 만들 수 있는 뺄셈식을 <보기>에서 찾아 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPouchesBogieW111',
          input: { leftNums: shuffledLeft, rightNums: shuffledRight, bogie, labels: ['㉠', '㉡', '㉢'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '왼쪽 주머니의 $' + L0 + '$' + H.josa(L0, '과와') + ' 오른쪽 주머니의 $' + R0 + '$' + H.josa(R0, '을를') + ' 골라 만든 식은 $' + L0 + '-' + R0 + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 21 (문항 47) - 3단계
  T.push({
    id: 'w11125',
    name: '두 색깔 물건의 수 비교하기 (객관식)',
    pages: [47],
    level: 3,
    gen(R) {
      const sets = [
        ['노란색 구슬', '파란색 구슬', '개'],
        ['빨간색 구슬', '초록색 구슬', '개'],
        ['흰색 바둑돌', '검은색 바둑돌', '개'],
        ['분홍색 색종이', '하늘색 색종이', '장'],
        ['주황색 블록', '보라색 블록', '개']
      ];
      const [item1, item2, unit] = R.pick(sets);
      const t2 = R.int(2, 6), t1 = R.int(t2 + 1, 9);
      const o2 = R.int(1, 7), o1 = R.int(o2 + 1, 9);
      const a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a - b;
      const fmt = (v) => '$' + v + '$' + unit;
      const correct = fmt(ans);
      const wrongs = [
        fmt(ans - 3 >= 1 ? ans - 3 : ans + 3),
        fmt(ans - 2 >= 1 ? ans - 2 : ans + 4),
        fmt(ans - 1),
        fmt(ans + 1),
        fmt(ans + 2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: item1 + H.josa(item1, '이가') + ' $' + a + '$' + unit + ', ' + item2 + H.josa(item2, '이가') + ' $' + b + '$' + unit + ' 있습니다. ' + item1 + H.josa(item1, '은는') + ' ' + item2 + '보다 몇 ' + unit + ' 더 많은지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '-' + b + '=' + ans + '$이므로 $' + ans + '$' + unit + ' 더 많다.'
      };
    }
  });

  return {
    unit: 'w111',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w111',e)}}
