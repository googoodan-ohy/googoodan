// ---- w110
if(!CALLS['w110']){CALLS['w110']=1;try{
/**
 * drawSceneCalcW110(input) : 덧셈·뺄셈 상황 그림(두 줄 물건과 말풍선, 더 오는 장면과 식, 구슬과 막대, 뛰어넘기, 먹고 남기, 두 줄 비교, 식탁 간식, 색깔 과일과 접시)을 그린다.
 * - mode: 'twoRowsSpeech' | 'addMoreScene' | 'beadsStick' | 'jumpAhead' | 'eatRemain' | 'compareTwoRows' | 'tableSnacks' | 'colorPlates'
 * - 예시: { mode: 'twoRowsSpeech', kind: '사탕', c1: '노란', c2: '빨간', hex1: '#F6C945', hex2: '#E85D4A', a: 8, b: 7, bottomJosa: '은' }
 */
function drawSceneCalcW110(input) {
  const BDR = '#176E5C', FILL = '#D9F0E9', DARK = '#AEDDCF', ACC = '#ED764B', EMP = '#E2553A', TXT = '#1B3A5B';
  const mode = input.mode || 'twoRowsSpeech';

  function blankBox(cx, cy, w, h, label) {
    let s = '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="5" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="2"/>';
    if (label && label !== '□') {
      s += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">' + label + '</text>';
    }
    return s;
  }

  function drawIcon(kind, cx, cy, r, hex) {
    const c = hex || '#E2553A';
    if (kind === '사탕') {
      return '<polygon points="' + (cx - r * 1.15) + ',' + (cy - r * 0.55) + ' ' + (cx - r * 0.5) + ',' + cy + ' ' + (cx - r * 1.15) + ',' + (cy + r * 0.55) + '" fill="' + c + '" stroke="' + TXT + '" stroke-width="1.2"/>' +
        '<polygon points="' + (cx + r * 1.15) + ',' + (cy - r * 0.55) + ' ' + (cx + r * 0.5) + ',' + cy + ' ' + (cx + r * 1.15) + ',' + (cy + r * 0.55) + '" fill="' + c + '" stroke="' + TXT + '" stroke-width="1.2"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.65) + '" fill="' + c + '" stroke="' + TXT + '" stroke-width="1.3"/>';
    }
    if (kind === '꽃') {
      let p = '';
      for (let i = 0; i < 5; i++) {
        const ang = (i * 72 - 90) * Math.PI / 180;
        p += '<circle cx="' + (cx + Math.cos(ang) * r * 0.52) + '" cy="' + (cy + Math.sin(ang) * r * 0.52) + '" r="' + (r * 0.38) + '" fill="' + c + '" stroke="' + TXT + '" stroke-width="1"/>';
      }
      return p + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.3) + '" fill="#FFF3B0" stroke="' + TXT + '" stroke-width="1"/>';
    }
    if (kind === '개미') {
      return '<line x1="' + (cx - 4) + '" y1="' + (cy + 2) + '" x2="' + (cx - 7) + '" y2="' + (cy + 8) + '" stroke="' + TXT + '" stroke-width="1.3"/>' +
        '<line x1="' + cx + '" y1="' + (cy + 2) + '" x2="' + cx + '" y2="' + (cy + 8) + '" stroke="' + TXT + '" stroke-width="1.3"/>' +
        '<line x1="' + (cx + 4) + '" y1="' + (cy + 2) + '" x2="' + (cx + 7) + '" y2="' + (cy + 8) + '" stroke="' + TXT + '" stroke-width="1.3"/>' +
        '<circle cx="' + (cx - 6) + '" cy="' + cy + '" r="3.5" fill="#4A5568"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#4A5568"/>' +
        '<circle cx="' + (cx + 6) + '" cy="' + (cy + 1) + '" r="4.2" fill="#4A5568"/>';
    }
    if (kind === '물고기') {
      return '<polygon points="' + (cx + 6) + ',' + cy + ' ' + (cx + 12) + ',' + (cy - 5) + ' ' + (cx + 12) + ',' + (cy + 5) + '" fill="' + ACC + '" stroke="' + TXT + '" stroke-width="1"/>' +
        '<ellipse cx="' + (cx - 1) + '" cy="' + cy + '" rx="8" ry="5" fill="#F6AD55" stroke="' + TXT + '" stroke-width="1.2"/>' +
        '<circle cx="' + (cx - 5) + '" cy="' + (cy - 1) + '" r="1.3" fill="' + TXT + '"/>';
    }
    if (kind === '병아리') {
      return '<polygon points="' + (cx - 9) + ',' + cy + ' ' + (cx - 5) + ',' + (cy - 2.5) + ' ' + (cx - 5) + ',' + (cy + 2.5) + '" fill="' + ACC + '"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="6.5" fill="#F6E05E" stroke="' + TXT + '" stroke-width="1.2"/>' +
        '<circle cx="' + (cx - 2.5) + '" cy="' + (cy - 1.5) + '" r="1.3" fill="' + TXT + '"/>';
    }
    if (kind === '귤') {
      return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="' + (r * 0.82) + '" fill="#F59B38" stroke="' + TXT + '" stroke-width="1.2"/>' +
        '<ellipse cx="' + (cx + 2) + '" cy="' + (cy - r * 0.72) + '" rx="3.5" ry="2" fill="#48BB78"/>';
    }
    if (kind === '사과') {
      return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="' + (r * 0.82) + '" fill="#E85D4A" stroke="' + TXT + '" stroke-width="1.2"/>' +
        '<line x1="' + cx + '" y1="' + (cy - r * 0.7) + '" x2="' + cx + '" y2="' + (cy - r * 1.05) + '" stroke="#5C3A21" stroke-width="1.5"/>' +
        '<ellipse cx="' + (cx + 3) + '" cy="' + (cy - r * 0.85) + '" rx="3.2" ry="1.8" fill="#48BB78"/>';
    }
    if (kind === '마카롱') {
      return '<ellipse cx="' + cx + '" cy="' + (cy + 3) + '" rx="' + (r * 0.85) + '" ry="' + (r * 0.42) + '" fill="#E85D4A" stroke="' + TXT + '" stroke-width="1.1"/>' +
        '<rect x="' + (cx - r * 0.85) + '" y="' + (cy - 2) + '" width="' + (r * 1.7) + '" height="4" rx="2" fill="#FFF8E7" stroke="' + TXT + '" stroke-width="0.9"/>' +
        '<ellipse cx="' + cx + '" cy="' + (cy - 3) + '" rx="' + (r * 0.85) + '" ry="' + (r * 0.45) + '" fill="#E85D4A" stroke="' + TXT + '" stroke-width="1.1"/>';
    }
    if (kind === '쿠키') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.82) + '" fill="#E6AD65" stroke="' + TXT + '" stroke-width="1.2"/>' +
        '<circle cx="' + (cx - 3) + '" cy="' + (cy - 2) + '" r="1.4" fill="#5C3A21"/>' +
        '<circle cx="' + (cx + 3) + '" cy="' + (cy - 1) + '" r="1.4" fill="#5C3A21"/>' +
        '<circle cx="' + cx + '" cy="' + (cy + 3) + '" r="1.4" fill="#5C3A21"/>';
    }
    if (kind === '초콜릿') {
      return '<rect x="' + (cx - r * 0.75) + '" y="' + (cy - r * 0.65) + '" width="' + (r * 1.5) + '" height="' + (r * 1.3) + '" rx="2" fill="#8B5A2B" stroke="' + TXT + '" stroke-width="1.2"/>' +
        '<line x1="' + cx + '" y1="' + (cy - r * 0.65) + '" x2="' + cx + '" y2="' + (cy + r * 0.65) + '" stroke="#5C3A21" stroke-width="1"/>';
    }
    if (kind === '튜브') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.78) + '" fill="none" stroke="#4A90E2" stroke-width="4"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.78) + '" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="3 5"/>';
    }
    if (kind === '구명조끼') {
      return '<path d="M' + (cx - 6) + ',' + (cy - 6) + ' L' + (cx - 2) + ',' + (cy - 6) + ' L' + cx + ',' + (cy - 2) + ' L' + (cx + 2) + ',' + (cy - 6) + ' L' + (cx + 6) + ',' + (cy - 6) + ' L' + (cx + 6) + ',' + (cy + 6) + ' L' + (cx - 6) + ',' + (cy + 6) + ' Z" fill="#ED764B" stroke="' + TXT + '" stroke-width="1.1"/>';
    }
    if (kind === '호박') {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (r * 0.55) + '" ry="' + (r * 0.85) + '" transform="rotate(20 ' + cx + ' ' + cy + ')" fill="#68B66B" stroke="' + TXT + '" stroke-width="1.1"/>';
    }
    if (kind === '가지') {
      return '<ellipse cx="' + cx + '" cy="' + (cy + 1) + '" rx="' + (r * 0.52) + '" ry="' + (r * 0.8) + '" fill="#7E4A9E" stroke="' + TXT + '" stroke-width="1.1"/>' +
        '<polygon points="' + (cx - 3) + ',' + (cy - 5) + ' ' + (cx + 3) + ',' + (cy - 5) + ' ' + cx + ',' + (cy - 2) + '" fill="#48BB78"/>';
    }
    if (kind === '나비') {
      return '<ellipse cx="' + (cx - 4) + '" cy="' + cy + '" rx="4" ry="5.5" fill="#F6C945" stroke="' + TXT + '" stroke-width="1"/>' +
        '<ellipse cx="' + (cx + 4) + '" cy="' + cy + '" rx="4" ry="5.5" fill="#F6C945" stroke="' + TXT + '" stroke-width="1"/>' +
        '<line x1="' + cx + '" y1="' + (cy - 5) + '" x2="' + cx + '" y2="' + (cy + 5) + '" stroke="' + TXT + '" stroke-width="1.6"/>';
    }
    if (kind === '벌') {
      return '<ellipse cx="' + cx + '" cy="' + (cy - 4) + '" rx="3.5" ry="2.5" fill="#EBF8FF" stroke="' + TXT + '" stroke-width="0.9"/>' +
        '<ellipse cx="' + cx + '" cy="' + (cy + 1) + '" rx="5.5" ry="4" fill="#F6C945" stroke="' + TXT + '" stroke-width="1.1"/>' +
        '<line x1="' + cx + '" y1="' + (cy - 3) + '" x2="' + cx + '" y2="' + (cy + 5) + '" stroke="' + TXT + '" stroke-width="1.5"/>';
    }
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.78) + '" fill="' + c + '" stroke="' + TXT + '" stroke-width="1.3"/>' +
      '<circle cx="' + (cx - r * 0.25) + '" cy="' + (cy - r * 0.25) + '" r="' + (r * 0.2) + '" fill="#FFFFFF" opacity="0.7"/>';
  }

  if (mode === 'twoRowsSpeech') {
    const W = 320, H = 204;
    const a = input.a, b = input.b, kind = input.kind || '사탕';
    let body = '';
    const sp1 = 28, x1 = 160 - (a - 1) * sp1 / 2;
    for (let i = 0; i < a; i++) body += drawIcon(kind, x1 + i * sp1, 26, 10, input.hex1 || '#F6C945');
    const x2 = 160 - (b - 1) * sp1 / 2;
    for (let i = 0; i < b; i++) body += drawIcon(kind, x2 + i * sp1, 62, 10, input.hex2 || '#E85D4A');
    body += '<rect x="34" y="86" width="252" height="58" rx="8" fill="' + FILL + '" stroke="' + BDR + '" stroke-width="1.8"/>';
    body += '<text x="160" y="110" text-anchor="middle" font-size="16" fill="' + TXT + '">' + input.c1 + ' ' + kind + '이 ' + a + '개,</text>';
    body += '<text x="160" y="134" text-anchor="middle" font-size="16" fill="' + TXT + '">' + input.c2 + ' ' + kind + '이 ' + b + '개야.</text>';
    const bj = input.bottomJosa || '은';
    body += '<text x="114" y="182" text-anchor="end" font-size="17" font-weight="bold" fill="' + TXT + '">' + kind + bj + ' 모두</text>';
    body += blankBox(142, 176, 36, 32, '□');
    body += '<text x="168" y="182" text-anchor="start" font-size="17" font-weight="bold" fill="' + TXT + '">개입니다.</text>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  if (mode === 'addMoreScene') {
    const W = 320, H = 168;
    const a = input.a, b = input.b, kind = input.kind || '개미';
    let body = '<rect x="10" y="10" width="300" height="102" rx="10" fill="' + FILL + '" stroke="' + BDR + '" stroke-width="1.8"/>';
    const r1 = Math.ceil(a / 2);
    for (let i = 0; i < a; i++) {
      const col = i < r1 ? i : i - r1;
      const row = i < r1 ? 0 : 1;
      body += drawIcon(kind, 34 + col * 30, 42 + row * 38, 10);
    }
    body += '<line x1="208" y1="60" x2="180" y2="60" stroke="' + ACC + '" stroke-width="2.5"/>';
    body += '<polygon points="180,60 189,54 189,66" fill="' + ACC + '"/>';
    const r2 = Math.ceil(b / 2);
    for (let i = 0; i < b; i++) {
      const row = i < r2 ? 0 : 1;
      const count = row === 0 ? r2 : b - r2;
      const col = row === 0 ? i : i - r2;
      const cx = 246 - (count - 1) * 11 + col * 22;
      body += drawIcon(kind, cx, 42 + row * 38, 9);
    }
    body += '<text x="102" y="148" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + a + ' +</text>';
    body += blankBox(146, 142, 36, 32, input.l1 || '㉠');
    body += '<text x="180" y="148" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">=</text>';
    body += blankBox(216, 142, 38, 32, input.l2 || '㉡');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  if (mode === 'beadsStick') {
    const W = 320, H = 148;
    const a = input.a, b = input.b, hex = input.hex || '#E85D4A';
    let body = '<rect x="20" y="46" width="240" height="88" rx="8" fill="' + FILL + '" stroke="' + BDR + '" stroke-width="1.8"/>';
    const r1 = Math.ceil(a / 2);
    for (let i = 0; i < a; i++) {
      const col = i < r1 ? i : i - r1;
      const row = i < r1 ? 0 : 1;
      body += drawIcon('구슬', 48 + col * 28, 74 + row * 32, 10, hex);
    }
    body += '<rect x="276" y="118" width="36" height="6" rx="2" fill="' + BDR + '"/>';
    body += '<line x1="294" y1="14" x2="294" y2="118" stroke="' + BDR + '" stroke-width="3"/>';
    for (let i = 0; i < b; i++) {
      body += drawIcon('구슬', 294, 110 - i * 11, 7.2, hex);
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  if (mode === 'jumpAhead') {
    const W = 320, H = 118;
    const rem = input.remain, kind = input.kind || '고리', name = input.name || '연수';
    const cols = ['#E85D4A', '#F59B38', '#F6C945', '#68B66B', '#4A90E2', '#9B6ADE', '#F279A6', '#38B2AC'];
    let body = '<rect x="10" y="10" width="300" height="98" rx="10" fill="' + FILL + '" stroke="' + BDR + '" stroke-width="1.8"/>';
    body += '<circle cx="44" cy="40" r="11" fill="#FAD6B8" stroke="' + TXT + '" stroke-width="1.5"/>';
    body += '<path d="M33,38 Q44,24 55,38 Z" fill="' + TXT + '"/>';
    body += '<rect x="36" y="52" width="16" height="20" rx="4" fill="#4A90E2" stroke="' + TXT + '" stroke-width="1.3"/>';
    body += '<text x="44" y="94" text-anchor="middle" font-size="15" font-weight="bold" fill="' + TXT + '">' + name + '</text>';
    const dx = Math.min(32, Math.floor(206 / rem));
    for (let i = 0; i < rem; i++) {
      const cx = 92 + i * dx, c = cols[i % cols.length];
      if (kind === '고리') {
        body += '<ellipse cx="' + cx + '" cy="68" rx="11" ry="6.5" fill="none" stroke="' + c + '" stroke-width="3"/>';
      } else {
        body += '<rect x="' + (cx - 8) + '" y="46" width="16" height="36" rx="3" fill="' + c + '" stroke="' + TXT + '" stroke-width="1.2"/>';
      }
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  if (mode === 'eatRemain') {
    const W = 320, H = 208;
    const total = input.total, eat = input.eat, kind = input.kind || '귤', bj = input.bottomJosa || '은';
    let body = '<rect x="14" y="10" width="292" height="88" rx="8" fill="' + FILL + '" stroke="' + BDR + '" stroke-width="1.8"/>';
    const r1 = Math.ceil(total / 2), r2 = total - r1;
    const x1 = 160 - (r1 - 1) * 29 / 2;
    for (let i = 0; i < r1; i++) body += drawIcon(kind, x1 + i * 29, 36, 10);
    const x2 = 160 - (r2 - 1) * 29 / 2;
    for (let i = 0; i < r2; i++) body += drawIcon(kind, x2 + i * 29, 72, 10);
    body += '<rect x="22" y="108" width="276" height="42" rx="8" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="1.8"/>';
    body += '<text x="160" y="135" text-anchor="middle" font-size="16" fill="' + TXT + '">' + kind + ' ' + total + '개 중 ' + eat + '개를 먹어야지.</text>';
    body += '<text x="122" y="186" text-anchor="end" font-size="17" font-weight="bold" fill="' + TXT + '">남는 ' + kind + bj + '</text>';
    body += blankBox(150, 180, 36, 32, '□');
    body += '<text x="176" y="186" text-anchor="start" font-size="17" font-weight="bold" fill="' + TXT + '">개입니다.</text>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  if (mode === 'compareTwoRows') {
    const W = 336, H = 178;
    const c1 = input.count1, c2 = input.count2, unit = input.unit || '개';
    let body = '<text x="16" y="24" font-size="15" font-weight="bold" fill="' + TXT + '">' + input.label1 + '</text>';
    for (let i = 0; i < c1; i++) body += drawIcon(input.k1, 24 + i * 20, 46, 8);
    for (let i = 0; i < c2; i++) body += drawIcon(input.k2, 24 + i * 20, 82, 8);
    body += '<text x="16" y="114" font-size="15" font-weight="bold" fill="' + TXT + '">' + input.label2 + '</text>';
    body += blankBox(64, 150, 36, 32, '㉠');
    body += '<text x="108" y="156" text-anchor="middle" font-size="16" fill="' + TXT + '">이/가</text>';
    body += blankBox(152, 150, 36, 32, '㉡');
    body += '<text x="176" y="156" text-anchor="start" font-size="16" fill="' + TXT + '">' + unit + ' 더 많습니다.</text>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  if (mode === 'tableSnacks') {
    const W = 280, H = 128;
    const total = input.total, kind = input.kind || '사탕';
    let body = '<rect x="38" y="102" width="12" height="16" fill="' + BDR + '"/>';
    body += '<rect x="230" y="102" width="12" height="16" fill="' + BDR + '"/>';
    body += '<rect x="18" y="14" width="244" height="90" rx="10" fill="' + DARK + '" stroke="' + BDR + '" stroke-width="2"/>';
    const r1 = Math.ceil(total / 2), r2 = total - r1;
    const x1 = 140 - (r1 - 1) * 26 / 2;
    for (let i = 0; i < r1; i++) body += drawIcon(kind, x1 + i * 26, 40, 9.5, '#F6C945');
    const x2 = 140 - (r2 - 1) * 26 / 2;
    for (let i = 0; i < r2; i++) body += drawIcon(kind, x2 + i * 26, 76, 9.5, '#E85D4A');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  if (mode === 'colorPlates') {
    const W = 320, H = 192;
    const fruits = input.fruits || [];
    const plateHex = { 빨강: '#F28B82', 노랑: '#FDE293', 초록: '#81C995' };
    let body = '<rect x="18" y="10" width="284" height="114" rx="8" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="1.8"/>';
    const xs = [74, 160, 246], ys = [42, 92];
    for (let i = 0; i < 6; i++) {
      const f = fruits[i], cx = xs[i % 3], cy = ys[Math.floor(i / 3)];
      const ph = plateHex[f.color] || '#FDE293';
      body += '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="' + ph + '" stroke="' + TXT + '" stroke-width="1.5"/>';
      body += '<ellipse cx="' + cx + '" cy="' + (cy - 18) + '" rx="5" ry="2.5" fill="#48BB78"/>';
      body += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="' + TXT + '">' + f.num + '</text>';
    }
    const pLabels = ['㉠', '㉡', '㉢'], pCols = ['빨강', '노랑', '초록'], pXs = [62, 160, 258];
    for (let i = 0; i < 3; i++) {
      const px = pXs[i], ph = plateHex[pCols[i]];
      body += '<ellipse cx="' + px + '" cy="158" rx="40" ry="22" fill="' + ph + '" stroke="' + TXT + '" stroke-width="1.5"/>';
      body += '<ellipse cx="' + px + '" cy="158" rx="22" ry="13" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="1.2"/>';
      body += '<text x="' + px + '" y="164" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">' + pLabels[i] + '</text>';
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  return '<svg viewBox="0 0 100 40" width="100" height="40" xmlns="http://www.w3.org/2000/svg"></svg>';
}

/**
 * drawSplitCalcW110(input) : 수 가르기 덧셈 도식, <보기>+수 가르기 덧셈, 가/나 수 카드 모둠, 글·식 상자를 그린다.
 * - mode: 'speechSplitAdd' | 'exampleSplitAdd' | 'twoCardGroups' | 'textBox'
 * - 예시: { mode: 'exampleSplitAdd', exA: 7, exB: 5, exL: 2, exR: 5, exSum: 12, a: 4, b: 8, l1: '㉠', l2: '㉡', l3: '㉢' }
 */
function drawSplitCalcW110(input) {
  const BDR = '#176E5C', FILL = '#D9F0E9', DARK = '#AEDDCF', ACC = '#ED764B', TXT = '#1B3A5B';
  const mode = input.mode || 'textBox';

  function cell(cx, cy, w, h, val, boxed) {
    if (!boxed) {
      return '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="' + TXT + '">' + val + '</text>';
    }
    let s = '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="5" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="2"/>';
    if (val && val !== '□') {
      s += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">' + val + '</text>';
    }
    return s;
  }

  if (mode === 'speechSplitAdd') {
    const W = 310, H = 168;
    const a = input.a, b = input.b, way = input.way || 1;
    let body = '<rect x="16" y="10" width="278" height="44" rx="10" fill="' + FILL + '" stroke="' + BDR + '" stroke-width="1.8"/>';
    body += '<text x="155" y="38" text-anchor="middle" font-size="15" font-weight="bold" fill="' + TXT + '">' + input.speech + '</text>';
    if (way === 1) {
      body += '<text x="96" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + a + '</text>';
      body += '<text x="128" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">+</text>';
      body += '<text x="160" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + b + '</text>';
      body += '<text x="194" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">=</text>';
      body += cell(234, 84, 40, 32, input.l1 || '㉠', true);
      body += '<line x1="160" y1="96" x2="138" y2="118" stroke="' + ACC + '" stroke-width="2"/>';
      body += '<line x1="160" y1="96" x2="182" y2="118" stroke="' + ACC + '" stroke-width="2"/>';
      body += cell(138, 138, 34, 32, String(10 - a), false);
      body += cell(182, 138, 34, 32, input.l2 || '㉡', true);
    } else if (way === 2) {
      body += '<text x="110" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + a + '</text>';
      body += '<text x="146" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">+</text>';
      body += '<text x="180" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + b + '</text>';
      body += '<text x="212" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">=</text>';
      body += cell(250, 84, 40, 32, input.l1 || '㉠', true);
      body += '<line x1="110" y1="96" x2="88" y2="118" stroke="' + ACC + '" stroke-width="2"/>';
      body += '<line x1="110" y1="96" x2="132" y2="118" stroke="' + ACC + '" stroke-width="2"/>';
      body += cell(88, 138, 34, 32, input.l2 || '㉡', true);
      body += cell(132, 138, 34, 32, String(10 - b), false);
    } else {
      body += '<text x="76" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + a + '</text>';
      body += '<text x="128" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">+</text>';
      body += '<text x="180" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + b + '</text>';
      body += '<text x="220" y="90" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">=</text>';
      body += cell(260, 84, 40, 32, input.l1 || '㉠', true);
      body += '<line x1="76" y1="96" x2="54" y2="118" stroke="' + ACC + '" stroke-width="2"/>';
      body += '<line x1="76" y1="96" x2="98" y2="118" stroke="' + ACC + '" stroke-width="2"/>';
      body += '<line x1="180" y1="96" x2="158" y2="118" stroke="' + ACC + '" stroke-width="2"/>';
      body += '<line x1="180" y1="96" x2="202" y2="118" stroke="' + ACC + '" stroke-width="2"/>';
      body += cell(54, 138, 34, 32, '5', false);
      body += cell(98, 138, 34, 32, String(a - 5), false);
      body += cell(158, 138, 34, 32, '5', false);
      body += cell(202, 138, 34, 32, input.l2 || '㉡', true);
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  if (mode === 'exampleSplitAdd') {
    const W = 310, H = 236;
    let body = '<rect x="16" y="10" width="278" height="114" rx="6" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="1.8"/>';
    body += '<text x="28" y="32" font-size="15" font-weight="bold" fill="' + BDR + '">&lt;보기&gt;</text>';
    body += '<polygon points="124,114 152,114 192,40 166,40" fill="' + FILL + '"/>';
    body += '<text x="116" y="54" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + input.exA + '</text>';
    body += '<text x="148" y="54" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">+</text>';
    body += '<text x="180" y="54" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + input.exB + '</text>';
    body += '<text x="210" y="54" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">=</text>';
    body += cell(248, 48, 42, 30, String(input.exSum), true);
    body += '<line x1="116" y1="60" x2="94" y2="82" stroke="' + ACC + '" stroke-width="1.8"/>';
    body += '<line x1="116" y1="60" x2="138" y2="82" stroke="' + ACC + '" stroke-width="1.8"/>';
    body += cell(94, 98, 32, 28, String(input.exL), true);
    body += cell(138, 98, 32, 28, String(input.exR), true);

    body += '<polygon points="124,224 152,224 192,146 166,146" fill="' + FILL + '"/>';
    body += '<text x="116" y="160" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + input.a + '</text>';
    body += '<text x="148" y="160" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">+</text>';
    body += '<text x="180" y="160" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + input.b + '</text>';
    body += '<text x="210" y="160" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">=</text>';
    body += cell(248, 154, 40, 32, input.l1 || '㉠', true);
    body += '<line x1="116" y1="166" x2="94" y2="190" stroke="' + ACC + '" stroke-width="1.8"/>';
    body += '<line x1="116" y1="166" x2="138" y2="190" stroke="' + ACC + '" stroke-width="1.8"/>';
    body += cell(94, 208, 34, 32, input.l2 || '㉡', true);
    body += cell(138, 208, 34, 32, input.l3 || '㉢', true);
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  if (mode === 'twoCardGroups') {
    const W = 332, H = 132;
    const cA = input.cardsA || [], cB = input.cardsB || [];
    let body = '<text x="14" y="30" font-size="16" font-weight="bold" fill="' + TXT + '">가</text>';
    body += '<rect x="36" y="12" width="122" height="108" rx="6" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="1.8"/>';
    body += '<text x="174" y="30" font-size="16" font-weight="bold" fill="' + TXT + '">나</text>';
    body += '<rect x="196" y="12" width="122" height="108" rx="6" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="1.8"/>';
    const pos = [[25, 40], [61, 40], [97, 40], [43, 88], [79, 88]];
    for (let i = 0; i < 5; i++) {
      const xA = 36 + pos[i][0], yA = pos[i][1];
      body += '<rect x="' + (xA - 15) + '" y="' + (yA - 18) + '" width="30" height="36" rx="5" fill="' + FILL + '" stroke="' + BDR + '" stroke-width="1.5"/>';
      body += '<text x="' + xA + '" y="' + (yA + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">' + cA[i] + '</text>';
      const xB = 196 + pos[i][0], yB = pos[i][1];
      body += '<rect x="' + (xB - 15) + '" y="' + (yB - 18) + '" width="30" height="36" rx="5" fill="' + DARK + '" stroke="' + BDR + '" stroke-width="1.5"/>';
      body += '<text x="' + xB + '" y="' + (yB + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">' + cB[i] + '</text>';
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  const lines = input.lines || [];
  const W = 324, H = Math.max(66, 28 + lines.length * 38);
  let body = '<rect x="10" y="10" width="304" height="' + (H - 20) + '" rx="8" fill="' + FILL + '" stroke="' + BDR + '" stroke-width="1.8"/>';
  if (lines.length === 1) {
    body += '<text x="162" y="' + (H / 2 + 6) + '" text-anchor="middle" font-size="20" font-weight="bold" fill="' + TXT + '">' + lines[0] + '</text>';
  } else {
    for (let i = 0; i < lines.length; i++) {
      const cy = 38 + i * 38;
      const m = lines[i].match(/^(.*)\[(.+)\]\s*$/);
      if (m) {
        body += '<text x="58" y="' + (cy + 6) + '" font-size="18" font-weight="bold" fill="' + TXT + '">' + m[1] + '</text>';
        body += cell(204, cy, 38, 30, m[2], true);
      } else {
        body += '<text x="24" y="' + (cy + 6) + '" font-size="15.5" fill="' + TXT + '">' + lines[i] + '</text>';
      }
    }
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/**
 * drawTenSubW110(input) : 수 모형 3단계 받아내림 뺄셈과 10칸 배열판 뺄셈(방법 1·2)을 그린다.
 * - mode: 'cubeSubSteps' | 'tenFrameMethod'
 * - 예시: { mode: 'cubeSubSteps', a: 15, b: 6, l1: '㉠', l2: '㉡' }
 */
function drawTenSubW110(input) {
  const BDR = '#176E5C', FILL = '#D9F0E9', DARK = '#AEDDCF', ACC = '#ED764B', EMP = '#E2553A', TXT = '#1B3A5B';
  const mode = input.mode || 'cubeSubSteps';

  function numJosa(n, t) {
    const d = Math.abs(n) % 10;
    const f = (d === 0 || d === 3 || d === 6) ? 'o' : (d === 1 || d === 7 || d === 8) ? 'r' : '';
    if (t === '을를') return f ? '을' : '를';
    if (t === '과와') return f ? '과' : '와';
    if (t === '으로') return f === 'o' ? '으로' : '로';
    return '';
  }

  function blankBox(cx, cy, w, h, label) {
    let s = '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="5" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="2"/>';
    if (label && label !== '□') {
      s += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">' + label + '</text>';
    }
    return s;
  }

  function downArrow(cx, y1, y2) {
    return '<line x1="' + cx + '" y1="' + y1 + '" x2="' + cx + '" y2="' + (y2 - 5) + '" stroke="' + ACC + '" stroke-width="2.2"/>' +
      '<polygon points="' + cx + ',' + y2 + ' ' + (cx - 5) + ',' + (y2 - 6) + ' ' + (cx + 5) + ',' + (y2 - 6) + '" fill="' + ACC + '"/>';
  }

  if (mode === 'cubeSubSteps') {
    const W = 310, H = 276;
    const a = input.a, b = input.b, ones = a - 10, rem = b - ones;
    let body = '';
    const ys = [10, 72, 134];
    for (let s = 0; s < 3; s++) {
      const by = ys[s];
      body += '<rect x="10" y="' + by + '" width="290" height="42" rx="6" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="1.6"/>';
      for (let i = 0; i < 10; i++) {
        const cx = 20 + i * 12;
        const hi = s === 2 && i >= 10 - rem;
        body += '<rect x="' + cx + '" y="' + (by + 12) + '" width="12" height="18" fill="' + (hi ? FILL : DARK) + '" stroke="' + BDR + '" stroke-width="1.2"/>';
      }
      if (s < 2) {
        for (let i = 0; i < ones; i++) {
          const ux = 152 + i * 16;
          body += '<rect x="' + ux + '" y="' + (by + 12) + '" width="12" height="18" fill="' + DARK + '" stroke="' + BDR + '" stroke-width="1.2"/>';
        }
      }
      if (s === 1) {
        const gw = (ones - 1) * 16 + 18;
        body += '<rect x="149" y="' + (by + 9) + '" width="' + gw + '" height="24" rx="3" fill="none" stroke="' + ACC + '" stroke-width="2"/>';
      }
      if (s === 2) {
        const rx = 20 + (10 - rem) * 12 - 2, rw = rem * 12 + 4;
        body += '<rect x="' + rx + '" y="' + (by + 9) + '" width="' + rw + '" height="24" rx="3" fill="none" stroke="' + EMP + '" stroke-width="2"/>';
      }
    }
    body += downArrow(155, 54, 70);
    body += downArrow(155, 116, 132);
    body += '<text x="98" y="210" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + a + '</text>';
    body += '<text x="128" y="210" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">−</text>';
    body += '<text x="156" y="210" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + b + '</text>';
    body += '<text x="186" y="210" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">=</text>';
    body += blankBox(224, 204, 38, 32, input.l1 || '㉠');
    body += '<line x1="156" y1="216" x2="134" y2="236" stroke="' + ACC + '" stroke-width="1.8"/>';
    body += '<line x1="156" y1="216" x2="178" y2="236" stroke="' + ACC + '" stroke-width="1.8"/>';
    body += '<circle cx="134" cy="252" r="13" fill="' + FILL + '"/>';
    body += '<text x="134" y="258" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">' + ones + '</text>';
    body += blankBox(178, 252, 34, 30, input.l2 || '㉡');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  const W = 324, H = 286;
  const a = input.a, b = input.b, ones = a - 10, rem = b - ones;
  const method = input.method || 1, item = input.item || '동그라미';

  function drawToken(cx, cy) {
    if (item === '고리') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="6.5" fill="none" stroke="#3E9B52" stroke-width="2.2"/>';
    }
    if (item === '사과') {
      return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="6.2" fill="#48BB78" stroke="' + TXT + '" stroke-width="1"/>' +
        '<line x1="' + cx + '" y1="' + (cy - 5) + '" x2="' + cx + '" y2="' + (cy - 7.5) + '" stroke="' + TXT + '" stroke-width="1.2"/>';
    }
    if (item === '귤') {
      return '<circle cx="' + cx + '" cy="' + (cy + 0.5) + '" r="6.2" fill="#F59B38" stroke="' + TXT + '" stroke-width="1"/>';
    }
    if (item === '블록') {
      return '<rect x="' + (cx - 6) + '" y="' + (cy - 6) + '" width="12" height="12" rx="2" fill="#48BB78" stroke="' + TXT + '" stroke-width="1.1"/>';
    }
    return '<circle cx="' + cx + '" cy="' + cy + '" r="6.5" fill="#3E9B52"/>';
  }

  function tenFrames(fy, crossMode) {
    let s = '';
    const fxs = [30, 174];
    for (let f = 0; f < 2; f++) {
      const fx = fxs[f];
      s += '<rect x="' + fx + '" y="' + fy + '" width="120" height="40" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="1.4"/>';
      s += '<line x1="' + fx + '" y1="' + (fy + 20) + '" x2="' + (fx + 120) + '" y2="' + (fy + 20) + '" stroke="' + BDR + '" stroke-width="1"/>';
      for (let c = 1; c < 5; c++) {
        s += '<line x1="' + (fx + c * 24) + '" y1="' + fy + '" x2="' + (fx + c * 24) + '" y2="' + (fy + 40) + '" stroke="' + BDR + '" stroke-width="1"/>';
      }
    }
    for (let idx = 0; idx < a; idx++) {
      const f = idx < 10 ? 0 : 1;
      const k = idx < 10 ? idx : idx - 10;
      const col = k % 5, row = Math.floor(k / 5);
      const cx = fxs[f] + col * 24 + 12, cy = fy + row * 20 + 10;
      s += drawToken(cx, cy);
      let crossed = false, strokeC = EMP;
      if (crossMode === 1) {
        if (idx >= 10) { crossed = true; strokeC = ACC; }
        else if (idx >= 10 - rem) { crossed = true; strokeC = EMP; }
      } else if (crossMode === 2) {
        if (idx < b) { crossed = true; strokeC = EMP; }
      }
      if (crossed) {
        s += '<line x1="' + (cx - 7) + '" y1="' + (cy + 7) + '" x2="' + (cx + 7) + '" y2="' + (cy - 7) + '" stroke="' + strokeC + '" stroke-width="2.2"/>';
      }
    }
    return s;
  }

  let body = '<rect x="8" y="8" width="308" height="270" rx="8" fill="#FFFFFF" stroke="' + BDR + '" stroke-width="1.8"/>';
  body += '<rect x="18" y="16" width="58" height="24" rx="12" fill="' + FILL + '" stroke="' + BDR + '" stroke-width="1.4"/>';
  body += '<text x="47" y="33" text-anchor="middle" font-size="15" font-weight="bold" fill="' + TXT + '">방법 ' + method + '</text>';
  if (method === 1) {
    body += '<text x="84" y="33" font-size="15" fill="' + TXT + '">' + a + '에서 ' + ones + numJosa(ones, '을를') + ' 빼고, 10에서 ' + rem + ' 빼기</text>';
  } else {
    body += '<text x="84" y="31" font-size="15" fill="' + TXT + '">' + a + numJosa(a, '을를') + ' 10과 ' + ones + numJosa(ones, '으로') + ' 가르고,</text>';
    body += '<text x="20" y="53" font-size="15" fill="' + TXT + '">10에서 ' + b + numJosa(b, '을를') + ' 빼고 ' + (10 - b) + numJosa(10 - b, '과와') + ' ' + ones + ' 더하기</text>';
  }
  body += tenFrames(64, 0);
  body += downArrow(162, 108, 124);
  body += tenFrames(128, method);
  body += '<text x="104" y="210" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + a + '</text>';
  body += '<text x="138" y="210" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">−</text>';
  body += '<text x="172" y="210" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">' + b + '</text>';
  body += '<text x="204" y="210" text-anchor="middle" font-size="18" font-weight="bold" fill="' + TXT + '">=</text>';
  body += blankBox(242, 204, 38, 32, input.ans || '□');
  if (method === 1) {
    body += '<line x1="172" y1="216" x2="152" y2="238" stroke="' + ACC + '" stroke-width="1.8"/>';
    body += '<line x1="172" y1="216" x2="192" y2="238" stroke="' + ACC + '" stroke-width="1.8"/>';
    body += '<text x="152" y="258" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">' + ones + '</text>';
    body += '<text x="192" y="258" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">' + rem + '</text>';
  } else {
    body += '<line x1="104" y1="216" x2="84" y2="238" stroke="' + ACC + '" stroke-width="1.8"/>';
    body += '<line x1="104" y1="216" x2="124" y2="238" stroke="' + ACC + '" stroke-width="1.8"/>';
    body += '<text x="84" y="258" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">10</text>';
    body += '<text x="124" y="258" text-anchor="middle" font-size="16" font-weight="bold" fill="' + TXT + '">' + ones + '</text>';
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

const NEW_TOOLS = {
  drawSceneCalcW110: drawSceneCalcW110,
  drawSplitCalcW110: drawSplitCalcW110,
  drawTenSubW110: drawTenSubW110
};

REGISTER((function (H) {
  const T = [];

  const ADD_PAIRS = [];
  for (let a = 2; a <= 9; a++) {
    for (let b = 2; b <= 9; b++) {
      if (a + b >= 11) ADD_PAIRS.push([a, b]);
    }
  }

  const SUB_PAIRS = [];
  for (let a = 11; a <= 18; a++) {
    for (let b = 2; b <= 9; b++) {
      if (a - 10 < b) SUB_PAIRS.push([a, b]);
    }
  }

  const NAMES_NO_BATCHIM = ['연수', '지호', '서아', '시우', '민서', '주하', '도하', '유나'];

  // 묶음 1 (번호 1)
  T.push({
    id: 'w11001',
    name: '연결 큐브를 보고 합 구하기',
    pages: [1],
    level: 2,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS);
      const [c1, c2] = R.pick([['파랑', '빨강'], ['초록', '노랑'], ['주황', '파랑'], ['빨강', '노랑'], ['분홍', '초록']]);
      const sum = a + b;
      return {
        question: '그림을 보고 블록은 모두 몇 개인지 구하세요.',
        figure: { tool: 'drawTenCalcE26H', input: { mode: 'blocksTwo', a, b, color1: c1, color2: c2 } },
        answer: sum,
        solution: c1 + ' 블록 $' + a + '$개와 ' + c2 + ' 블록 $' + b + '$개를 더하면 $' + a + '+' + b + '=' + sum + '$이므로 모두 $' + sum + '$개이다.'
      };
    }
  });

  // 묶음 1 (번호 2)
  T.push({
    id: 'w11002',
    name: '그림을 보고 덧셈식 완성하기',
    pages: [2],
    level: 2,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS.filter(([x, y]) => x >= 3 && y >= 3));
      const [kind, color] = R.pick([['사과', '빨강'], ['귤', '주황'], ['별', '노랑'], ['구슬', '파랑'], ['사탕', '분홍']]);
      const sum = a + b;
      const correct = '$' + b + '$, $' + sum + '$';
      const wrongs = [
        '$' + b + '$, $' + (sum - 1) + '$',
        '$' + b + '$, $' + (sum + 1) + '$',
        '$' + (b - 1) + '$, $' + (sum - 1) + '$',
        '$' + (b + 1) + '$, $' + sum + '$',
        '$' + a + '$, $' + sum + '$',
        '$' + (b - 1) + '$, $' + sum + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBundleMathE21H', input: { mode: 'bundles', kind, color, tens1: 0, ones1: a, tens2: 0, ones2: b, eq: [String(a), '+', '㉠', '=', '㉡'] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '왼쪽에 $' + a + '$개, 오른쪽에 $' + b + '$개가 있으므로 $' + a + '+' + b + '=' + sum + '$이다. 따라서 ㉠은 $' + b + '$, ㉡은 $' + sum + '$이다.'
      };
    }
  });

  // 묶음 2 (번호 3)
  T.push({
    id: 'w11003',
    name: '두 상자의 공의 수 더하기',
    pages: [3],
    level: 2,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS.filter(([x, y]) => x >= 4 && y >= 4 && Math.min(x, y) <= 6 && Math.max(x, y) <= 8));
      const [k1, k2] = a <= b ? ['주황공', '야구공'] : ['야구공', '주황공'];
      const sum = a + b;
      return {
        question: R.pick(['그림을 보고 공은 모두 몇 개인지 구하세요.', '두 상자에 있는 공은 모두 몇 개인지 구하세요.']),
        figure: { tool: 'drawItemsSceneE26H', input: { mode: 'twoBoxes', kind1: k1, count1: a, kind2: k2, count2: b } },
        answer: sum,
        solution: '왼쪽 상자에 $' + a + '$개, 오른쪽 상자에 $' + b + '$개가 있으므로 공은 모두 $' + a + '+' + b + '=' + sum + '$(개)이다.'
      };
    }
  });

  // 묶음 2 (번호 4)
  T.push({
    id: 'w11004',
    name: '두 줄의 물건과 말풍선을 보고 합 구하기',
    pages: [4],
    level: 2,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS.filter(([x, y]) => x >= 4 && y >= 4));
      const item = R.pick([
        { kind: '사탕', c1: '노란', c2: '빨간', hex1: '#F6C945', hex2: '#E85D4A' },
        { kind: '구슬', c1: '파란', c2: '분홍', hex1: '#4A90E2', hex2: '#F279A6' },
        { kind: '꽃', c1: '노란', c2: '보라', hex1: '#F6C945', hex2: '#9B6ADE' }
      ]);
      const sum = a + b;
      const bj = H.josa(item.kind, '은는');
      return {
        question: item.kind + bj + ' 모두 몇 개인지 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawSceneCalcW110', input: { mode: 'twoRowsSpeech', kind: item.kind, c1: item.c1, c2: item.c2, hex1: item.hex1, hex2: item.hex2, a, b, bottomJosa: bj } },
        answer: sum,
        solution: item.c1 + ' ' + item.kind + ' $' + a + '$개와 ' + item.c2 + ' ' + item.kind + ' $' + b + '$개를 더하면 $' + a + '+' + b + '=' + sum + '$(개)이다.'
      };
    }
  });

  // 묶음 3 (번호 5, 6)
  T.push({
    id: 'w11005',
    name: '그림 상황을 보고 덧셈식 세우기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS.filter(([x, y]) => x >= 5 && y >= 3));
      const sc = R.pick([
        { kind: '개미', q: (x, y) => '꽃 아래에 개미가 $' + x + '$마리 있습니다. $' + y + '$마리가 더 온다면 개미는 모두 몇 마리인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.' },
        { kind: '물고기', q: (x, y) => '어항에 물고기가 $' + x + '$마리 있습니다. $' + y + '$마리를 더 넣으면 물고기는 모두 몇 마리인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.' },
        { kind: '병아리', q: (x, y) => '마당에 병아리가 $' + x + '$마리 있습니다. $' + y + '$마리가 더 온다면 병아리는 모두 몇 마리인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.' }
      ]);
      const sum = a + b;
      const correct = '$' + b + '$, $' + sum + '$';
      const wrongs = [
        '$' + b + '$, $' + (sum - 1) + '$',
        '$' + b + '$, $' + (sum + 1) + '$',
        '$' + (b - 1) + '$, $' + (sum - 1) + '$',
        '$' + (b + 1) + '$, $' + (sum + 1) + '$',
        '$' + a + '$, $' + sum + '$',
        '$' + (b - 1) + '$, $' + sum + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: sc.q(a, b),
        figure: { tool: 'drawSceneCalcW110', input: { mode: 'addMoreScene', kind: sc.kind, a, b, l1: '㉠', l2: '㉡' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '처음 $' + a + '$마리에 $' + b + '$마리가 늘어났으므로 $' + a + '+' + b + '=' + sum + '$이다. 따라서 ㉠은 $' + b + '$, ㉡은 $' + sum + '$이다.'
      };
    }
  });

  // 묶음 4 (번호 7, 8)
  T.push({
    id: 'w11006',
    name: '같은 수만큼 모은 물건의 합 구하기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const a = R.int(6, 9);
      const [n1, n2] = R.sample(NAMES_NO_BATCHIM, 2);
      const obj = R.pick([
        { item: '구슬', unit: '개' },
        { item: '지우개', unit: '개' },
        { item: '사탕', unit: '개' },
        { item: '딱지', unit: '장' },
        { item: '색종이', unit: '장' }
      ]);
      const sum = a + a;
      const lines = [
        n1 + ': ' + obj.item + ' ' + a + obj.unit + H.josa(obj.unit, '을를') + ' 모았어. 너는?',
        n2 + ': 나도 너와 같은 수로 모았어.'
      ];
      return {
        question: n1 + '와 ' + n2 + '가 모은 ' + obj.item + H.josa(obj.item, '은는') + ' 모두 몇 ' + obj.unit + '인지 구하세요.',
        figure: { tool: 'drawSplitCalcW110', input: { mode: 'textBox', lines } },
        answer: sum,
        solution: '두 사람이 각각 $' + a + '$' + obj.unit + '씩 모았으므로 $' + a + '+' + a + '=' + sum + '$(' + obj.unit + ')이다.'
      };
    }
  });

  // 묶음 5 (번호 9, 10)
  T.push({
    id: 'w11007',
    name: '10을 만들어 여러 가지 방법으로 덧셈하기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const a = R.int(6, 9), b = R.int(6, 9);
      const way = R.int(1, 3);
      const sum = a + b;
      let speech = '', v2 = 1;
      if (way === 1) {
        const p = 10 - a;
        v2 = b - p;
        speech = a + H.josa(a, '과와') + ' ' + p + H.josa(p, '으로') + ' 10 만들기!';
      } else if (way === 2) {
        const p = 10 - b;
        v2 = a - p;
        speech = b + H.josa(b, '과와') + ' ' + p + H.josa(p, '으로') + ' 10 만들기!';
      } else {
        v2 = b - 5;
        speech = '5와 5로 10 만들기!';
      }
      const correct = '$' + sum + '$, $' + v2 + '$';
      const wrongs = [
        '$' + (sum - 1) + '$, $' + v2 + '$',
        '$' + (sum + 1) + '$, $' + v2 + '$',
        '$' + sum + '$, $' + (v2 + 1) + '$',
        '$' + sum + '$, $' + Math.max(1, v2 - 1) + '$',
        '$' + (sum - 1) + '$, $' + (v2 + 1) + '$',
        '$' + (sum + 1) + '$, $' + Math.max(1, v2 - 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림과 같이 10을 만들어 덧셈할 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawSplitCalcW110', input: { mode: 'speechSplitAdd', a, b, way, speech, l1: '㉠', l2: '㉡' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$을 만들어 더하면 $' + a + '+' + b + '=' + sum + '$이므로 ㉠은 $' + sum + '$, 남는 수 ㉡은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 6 (번호 11, 12)
  T.push({
    id: 'w11008',
    name: '보기와 같이 앞 수를 갈라 덧셈하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const pool = ADD_PAIRS.filter(([x, y]) => x >= 3 && y >= 3);
      const [[exA, exB], [a, b]] = R.sample(pool, 2);
      const exR = 10 - exB, exL = exA - exR, exSum = exA + exB;
      const r = 10 - b, l = a - r, sum = a + b;
      const correct = '$' + sum + '$, $' + l + '$, $' + r + '$';
      const wrongs = [
        '$' + sum + '$, $' + r + '$, $' + l + '$',
        '$' + (sum - 1) + '$, $' + Math.max(1, l - 1) + '$, $' + r + '$',
        '$' + (sum + 1) + '$, $' + (l + 1) + '$, $' + r + '$',
        '$' + sum + '$, $' + (l + 1) + '$, $' + Math.max(1, r - 1) + '$',
        '$' + sum + '$, $' + Math.max(1, l - 1) + '$, $' + (r + 1) + '$',
        '$' + (sum + 1) + '$, $' + l + '$, $' + (r + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같이 계산할 때 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawSplitCalcW110', input: { mode: 'exampleSplitAdd', exA, exB, exL, exR, exSum, a, b, l1: '㉠', l2: '㉡', l3: '㉢' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(a, '을를') + ' $' + l + '$' + H.josa(l, '과와') + ' $' + r + '$' + H.josa(r, '으로') + ' 가르면 $' + r + '+' + b + '=10$이고, $10+' + l + '=' + sum + '$이므로 ㉠은 $' + sum + '$, ㉡은 $' + l + '$, ㉢은 $' + r + '$이다.'
      };
    }
  });

  // 묶음 7 (번호 13, 14)
  T.push({
    id: 'w11009',
    name: '받아올림이 있는 (몇)+(몇) 계산하기',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS);
      const sum = a + b;
      return {
        question: '덧셈을 하여 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawDiagramE26H', input: { mode: 'singleEq', eq: a + ' + ' + b + ' = □', boxed: false } },
        answer: sum,
        solution: '$' + a + '+' + b + '=' + sum + '$이다.'
      };
    }
  });

  // 묶음 8 (번호 15)
  T.push({
    id: 'w11010',
    name: '그림을 보고 구슬의 합 구하기',
    pages: [15],
    level: 4,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS.filter(([x, y]) => x >= 4 && y >= 3));
      const hex = R.pick(['#E85D4A', '#4A90E2', '#48BB78', '#9B6ADE']);
      const sum = a + b;
      return {
        question: '구슬 $' + a + '$개가 있었는데 $' + b + '$개를 더 가져왔습니다. 구슬은 모두 몇 개인지 구하세요.',
        figure: { tool: 'drawSceneCalcW110', input: { mode: 'beadsStick', a, b, hex } },
        answer: sum,
        solution: '구슬 $' + a + '$개에 $' + b + '$개를 더하면 $' + a + '+' + b + '=' + sum + '$(개)이다.'
      };
    }
  });

  // 묶음 8 (번호 16)
  T.push({
    id: 'w11011',
    name: '받아올림이 있는 덧셈 문장제',
    pages: [16],
    level: 4,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS);
      const sum = a + b;
      const sc = R.pick([
        { unit: '마리', q: '물고기 $' + a + '$마리가 있는 어항에 물고기 $' + b + '$마리를 더 넣었습니다. 어항에 있는 물고기는 모두 몇 마리인지 구하세요.' },
        { unit: '개', q: '바구니에 사과가 $' + a + '$개 있었는데 $' + b + '$개를 더 담았습니다. 바구니에 있는 사과는 모두 몇 개인지 구하세요.' },
        { unit: '마리', q: '꽃밭에 나비가 $' + a + '$마리 있었는데 $' + b + '$마리가 더 날아왔습니다. 꽃밭에 있는 나비는 모두 몇 마리인지 구하세요.' },
        { unit: '자루', q: '필통에 연필이 $' + a + '$자루 있었는데 $' + b + '$자루를 더 넣었습니다. 필통에 있는 연필은 모두 몇 자루인지 구하세요.' }
      ]);
      return {
        question: sc.q,
        answer: sum,
        solution: '$' + a + '+' + b + '=' + sum + '$이므로 모두 $' + sum + '$' + sc.unit + '이다.'
      };
    }
  });

  // 묶음 9 (번호 17, 18)
  T.push({
    id: 'w11012',
    name: '뛰어넘은 개수의 합 구하기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS.filter(([x, y]) => x >= 5 && y >= 4 && y <= 8));
      const kind = R.pick(['고리', '디딤판']);
      const name = R.pick(NAMES_NO_BATCHIM);
      const sum = a + b;
      return {
        question: name + '는 지금까지 ' + kind + H.josa(kind, '을를') + ' $' + a + '$개 뛰어넘었습니다. ' + name + '가 $' + b + '$개를 더 뛰어넘으면 ' + kind + H.josa(kind, '을를') + ' 모두 몇 개 뛰어넘는 것인지 구하세요.',
        figure: { tool: 'drawSceneCalcW110', input: { mode: 'jumpAhead', kind, name, remain: b } },
        answer: sum,
        solution: '지금까지 뛰어넘은 $' + a + '$개와 더 뛰어넘을 $' + b + '$개를 더하면 $' + a + '+' + b + '=' + sum + '$(개)이다.'
      };
    }
  });

  // 묶음 10 (번호 19, 20)
  T.push({
    id: 'w11013',
    name: '같은 색끼리 두 수의 합 구하기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const [[a1, b1], [a2, b2], [a3, b3]] = R.sample(ADD_PAIRS, 3);
      const s1 = a1 + b1, s2 = a2 + b2, s3 = a3 + b3;
      const useButterfly = R.int(0, 1) === 0;
      const correct = '$' + s1 + '$, $' + s2 + '$, $' + s3 + '$';
      const wrongs = [
        '$' + (s1 + 1) + '$, $' + s2 + '$, $' + s3 + '$',
        '$' + s1 + '$, $' + (s2 - 1) + '$, $' + s3 + '$',
        '$' + s1 + '$, $' + s2 + '$, $' + (s3 + 1) + '$',
        '$' + (s1 - 1) + '$, $' + (s2 + 1) + '$, $' + s3 + '$',
        '$' + s2 + '$, $' + s1 + '$, $' + s3 + '$',
        '$' + s1 + '$, $' + (s2 + 1) + '$, $' + (s3 - 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      if (useButterfly) {
        const butterflies = R.shuffle([
          { color: '분홍', num: a1 }, { color: '분홍', num: b1 },
          { color: '노랑', num: a2 }, { color: '노랑', num: b2 },
          { color: '파랑', num: a3 }, { color: '파랑', num: b3 }
        ]);
        const flowers = [{ color: '분홍', label: '㉠' }, { color: '노랑', label: '㉡' }, { color: '파랑', label: '㉢' }];
        return {
          question: '같은 색의 나비끼리 합을 구하여 같은 색의 꽃에 쓰려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: { tool: 'drawCalcVisualE231H', input: { mode: 'butterflyFlower', butterflies, flowers } },
          choices: ch.choices,
          answer: ch.answer,
          solution: '분홍 나비의 합은 $' + a1 + '+' + b1 + '=' + s1 + '$, 노랑 나비의 합은 $' + a2 + '+' + b2 + '=' + s2 + '$, 파랑 나비의 합은 $' + a3 + '+' + b3 + '=' + s3 + '$이다.'
        };
      }
      const fruits = R.shuffle([
        { color: '빨강', num: a1 }, { color: '빨강', num: b1 },
        { color: '노랑', num: a2 }, { color: '노랑', num: b2 },
        { color: '초록', num: a3 }, { color: '초록', num: b3 }
      ]);
      return {
        question: '같은 색의 과일끼리 합을 구하여 같은 색의 접시에 쓰려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawSceneCalcW110', input: { mode: 'colorPlates', fruits } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '빨간 과일의 합은 $' + a1 + '+' + b1 + '=' + s1 + '$, 노란 과일의 합은 $' + a2 + '+' + b2 + '=' + s2 + '$, 초록 과일의 합은 $' + a3 + '+' + b3 + '=' + s3 + '$이다.'
      };
    }
  });

  // 묶음 11 (번호 21, 22)
  T.push({
    id: 'w11014',
    name: '두 모둠에서 수 카드를 골라 가장 큰 합 구하기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const m1 = R.int(5, 9), m2 = R.int(6, 9);
      let cardsA = [m1 - 4, m1 - 3, m1 - 2, m1 - 1, m1];
      let cardsB = [m2 - 4, m2 - 3, m2 - 2, m2 - 1, m2];
      if (R.int(0, 1) === 1) cardsA = cardsA.slice().reverse();
      if (R.int(0, 1) === 1) cardsB = cardsB.slice().reverse();
      const sum = m1 + m2;
      return {
        question: '가와 나에서 각각 수 카드를 한 장씩 골라 두 수의 합을 구하려고 합니다. 합이 가장 클 때의 합은 얼마인지 구하세요.',
        figure: { tool: 'drawSplitCalcW110', input: { mode: 'twoCardGroups', cardsA, cardsB } },
        answer: sum,
        solution: '가에서 가장 큰 수는 $' + m1 + '$이고 나에서 가장 큰 수는 $' + m2 + '$이므로 합이 가장 클 때는 $' + m1 + '+' + m2 + '=' + sum + '$이다.'
      };
    }
  });

  // 묶음 12 (번호 23)
  T.push({
    id: 'w11015',
    name: '덧셈식의 규칙 찾기',
    pages: [23],
    level: 3,
    gen(R) {
      const a = R.pick([8, 9]);
      const b = R.int(a === 9 ? 5 : 6, 9);
      const dec = R.int(0, 1) === 0;
      const firstChanges = R.int(0, 1) === 0;
      const nums = dec ? [a, a - 1, a - 2, a - 3] : [a - 3, a - 2, a - 1, a];
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const lines = nums.map((x, idx) => (firstChanges ? x + ' + ' + b : b + ' + ' + x) + ' = ' + labels[idx]);
      const vals = nums.map((x) => x + b);
      const startWord = dec ? '1씩 작아지는' : '1씩 커지는';
      const ansWord = dec ? '작아집니다' : '커집니다';
      const oppWord = dec ? '커집니다' : '작아집니다';
      const correct = '$' + vals[0] + '$, $' + vals[1] + '$, $' + vals[2] + '$, $' + vals[3] + '$, ' + ansWord;
      const wrongs = [
        '$' + vals[0] + '$, $' + vals[1] + '$, $' + vals[2] + '$, $' + vals[3] + '$, ' + oppWord,
        '$' + (vals[0] + 1) + '$, $' + (vals[1] + 1) + '$, $' + (vals[2] + 1) + '$, $' + (vals[3] + 1) + '$, ' + ansWord,
        '$' + (vals[0] - 1) + '$, $' + (vals[1] - 1) + '$, $' + (vals[2] - 1) + '$, $' + (vals[3] - 1) + '$, ' + ansWord,
        '$' + vals[3] + '$, $' + vals[2] + '$, $' + vals[1] + '$, $' + vals[0] + '$, ' + oppWord,
        '$' + (vals[0] + 1) + '$, $' + (vals[1] + 1) + '$, $' + (vals[2] + 1) + '$, $' + (vals[3] + 1) + '$, ' + oppWord
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '덧셈식의 규칙을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수와 ㉤에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTextBoxE26H', input: { mode: 'eqList', lines, bottom: startWord + ' 수에 같은 수를 더하면 합은 ( ㉤ ).' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '합은 차례로 $' + vals.join('$, $') + '$이므로 ' + startWord + ' 수에 같은 수를 더하면 합은 $1$씩 ' + (dec ? '작아진다.' : '커진다.')
      };
    }
  });
T.push({
    id: 'w11016',
    name: '두 수를 바꾸어 더하는 규칙 알기',
    pages: [24],
    level: 3,
    gen(R) {
      const b = R.int(6, 9);
      const [a, c] = R.sample([3, 4, 5, 6, 7, 8, 9].filter((x) => x !== b && x + b >= 11), 2);
      const s1 = a + b, s2 = b + c;
      const lines = [
        a + ' + ' + b + ' = ㉠',
        b + ' + ' + a + ' = ㉡',
        b + ' + ' + c + ' = ㉢',
        c + ' + ' + b + ' = ㉣'
      ];
      const correct = '$' + s1 + '$, $' + s1 + '$, $' + s2 + '$, $' + s2 + '$, 같습니다';
      const wrongs = [
        '$' + s1 + '$, $' + s1 + '$, $' + s2 + '$, $' + s2 + '$, 다릅니다',
        '$' + (s1 + 1) + '$, $' + s1 + '$, $' + s2 + '$, $' + (s2 - 1) + '$, 다릅니다',
        '$' + (s1 - 1) + '$, $' + (s1 - 1) + '$, $' + s2 + '$, $' + s2 + '$, 같습니다',
        '$' + s1 + '$, $' + s1 + '$, $' + (s2 + 1) + '$, $' + (s2 + 1) + '$, 같습니다',
        '$' + (s1 + 1) + '$, $' + (s1 + 1) + '$, $' + (s2 - 1) + '$, $' + (s2 - 1) + '$, 같습니다'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '덧셈식을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수와 ㉤에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTextBoxE26H', input: { mode: 'eqList', lines, bottom: '두 수를 서로 바꾸어 더해도 합은 ( ㉤ ).' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '+' + b + '=' + s1 + '$, $' + b + '+' + a + '=' + s1 + '$이고 $' + b + '+' + c + '=' + s2 + '$, $' + c + '+' + b + '=' + s2 + '$이므로 두 수를 바꾸어 더해도 합은 같다.'
      };
    }
  });

  // 묶음 13 (번호 25, 26)
  T.push({
    id: 'w11017',
    name: '덧셈식의 계산 결과 크기 비교하기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const sums = R.sample([12, 13, 14, 15, 16, 17], 3);
      const labels = ['가', '나', '다'];
      const items = sums.map((s, idx) => {
        const [a, b] = R.pick(ADD_PAIRS.filter(([x, y]) => x + y === s));
        return { label: labels[idx], a, b, sum: s };
      });
      const desc = R.int(0, 1) === 0;
      const sorted = items.slice().sort((p, q) => (desc ? q.sum - p.sum : p.sum - q.sum));
      const correct = sorted.map((x) => x.label).join(', ');
      const allOrders = ['가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'];
      const ch = H.choices(R, correct, allOrders.filter((x) => x !== correct));
      return {
        question: '계산 결과가 ' + (desc ? '큰' : '작은') + ' 것부터 차례로 기호를 바르게 쓴 것을 고르세요.',
        figure: {
          tool: 'drawSplitCalcW110',
          input: { mode: 'textBox', lines: items.map((x) => x.label + '. ' + x.a + ' + ' + x.b) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가는 $' + items[0].a + '+' + items[0].b + '=' + items[0].sum + '$, 나는 $' + items[1].a + '+' + items[1].b + '=' + items[1].sum + '$, 다는 $' + items[2].a + '+' + items[2].b + '=' + items[2].sum + '$이므로 ' + (desc ? '큰' : '작은') + ' 것부터 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 14 (번호 27, 28)
  T.push({
    id: 'w11018',
    name: '그림과 말풍선을 보고 남는 수 구하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS.filter(([x]) => x <= 17));
      const kind = R.pick(['귤', '마카롱', '사과', '쿠키']);
      const bj = H.josa(kind, '은는');
      const diff = a - b;
      return {
        question: '남는 ' + kind + bj + ' 몇 개인지 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawSceneCalcW110', input: { mode: 'eatRemain', kind, total: a, eat: b, bottomJosa: bj } },
        answer: diff,
        solution: kind + ' $' + a + '$개 중에서 $' + b + '$개를 먹으면 $' + a + '-' + b + '=' + diff + '$(개)가 남는다.'
      };
    }
  });

  // 묶음 15 (번호 29, 30, 31, 32)
  T.push({
    id: 'w11019',
    name: '두 물건의 수를 비교하여 몇 개 더 많은지 구하기',
    pages: [29, 30, 31, 32],
    level: 4,
    gen(R) {
      const [big, small] = R.pick(SUB_PAIRS.filter(([x, y]) => x <= 15 && y >= 4 && x - y >= 2));
      const pair = R.pick([
        { n1: '튜브', n2: '구명조끼', k1: '튜브', k2: '구명조끼', unit: '개' },
        { n1: '호박', n2: '가지', k1: '호박', k2: '가지', unit: '개' },
        { n1: '나비', n2: '벌', k1: '나비', k2: '벌', unit: '마리' },
        { n1: '사과', n2: '귤', k1: '사과', k2: '귤', unit: '개' }
      ]);
      const firstMore = R.int(0, 1) === 0;
      const count1 = firstMore ? big : small;
      const count2 = firstMore ? small : big;
      const moreName = firstMore ? pair.n1 : pair.n2;
      const lessName = firstMore ? pair.n2 : pair.n1;
      const diff = big - small;
      const correct = moreName + ', $' + diff + '$';
      const wrongs = [
        lessName + ', $' + diff + '$',
        moreName + ', $' + (diff + 1) + '$',
        lessName + ', $' + (diff + 1) + '$',
        moreName + ', $' + (diff - 1) + '$',
        lessName + ', $' + (diff - 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠에 알맞은 말과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSceneCalcW110',
          input: { mode: 'compareTwoRows', label1: pair.n1, k1: pair.k1, count1, label2: pair.n2, k2: pair.k2, count2, unit: pair.unit }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: pair.n1 + H.josa(pair.n1, '은는') + ' $' + count1 + '$' + pair.unit + ', ' + pair.n2 + H.josa(pair.n2, '은는') + ' $' + count2 + '$' + pair.unit + '이므로 ' + moreName + H.josa(moreName, '이가') + ' $' + big + '-' + small + '=' + diff + '$(' + pair.unit + ') 더 많다.'
      };
    }
  });

  // 묶음 16 (번호 33, 34)
  T.push({
    id: 'w11020',
    name: '대화를 읽고 남는 물건의 수 구하기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS.filter(([x, y]) => x <= 17 && y >= 3));
      const [n1, n2] = R.sample(NAMES_NO_BATCHIM, 2);
      const sc = R.pick([
        { item: '빵', l1: '빵이 모두 ' + a + '개 있어.', l2: '상한 빵 ' + b + '개는 버려야지.' },
        { item: '접시', l1: '접시가 모두 ' + a + '개 있어.', l2: '깨진 접시 ' + b + '개는 치워야지.' },
        { item: '달걀', l1: '달걀이 모두 ' + a + '개 있어.', l2: '깨진 달걀 ' + b + '개는 버려야지.' },
        { item: '풍선', l1: '풍선이 모두 ' + a + '개 있어.', l2: '터진 풍선 ' + b + '개는 치워야지.' }
      ]);
      const diff = a - b;
      return {
        question: '대화를 읽고 남는 ' + sc.item + '의 수를 구하세요.',
        figure: { tool: 'drawSplitCalcW110', input: { mode: 'textBox', lines: [n1 + ': ' + sc.l1, n2 + ': ' + sc.l2] } },
        answer: diff,
        solution: '모두 $' + a + '$개에서 $' + b + '$개를 빼면 남는 ' + sc.item + H.josa(sc.item, '은는') + ' $' + a + '-' + b + '=' + diff + '$(개)이다.'
      };
    }
  });

  // 묶음 17 (번호 35, 36)
  T.push({
    id: 'w11021',
    name: '수 모형을 보고 받아내림 뺄셈하기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS);
      const ones = a - 10, rem = b - ones, diff = a - b;
      const correct = diff + ', ' + rem;
      const wrongs = [
        (diff + 1) + ', ' + rem,
        Math.max(1, diff - 1) + ', ' + rem,
        diff + ', ' + (rem + 1),
        diff + ', ' + Math.max(1, rem === 1 ? 3 : rem - 1),
        rem + ', ' + diff,
        (diff + 1) + ', ' + (rem + 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림에서 받아내림을 계산한 결과, ㉠과 ㉡에 들어갈 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTenSubW110', input: { mode: 'cubeSubSteps', a, b, l1: '㉠', l2: '㉡' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(b, '을를') + ' $' + ones + '$' + H.josa(ones, '과와') + ' $' + rem + '$' + H.josa(rem, '으로') + ' 가르고 차례로 빼면 $10-' + rem + '=' + diff + '$이므로 ㉠은 $' + diff + '$, ㉡은 $' + rem + '$이다.'
      };
    }
  });

  // 묶음 18 (번호 37)
  T.push({
    id: 'w11022',
    name: '받아내림이 있는 (십몇)−(몇) 계산하기',
    pages: [37],
    level: 1,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS);
      const diff = a - b;
      return {
        question: '뺄셈을 하여 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawDiagramE26H', input: { mode: 'singleEq', eq: a + ' − ' + b + ' = □', boxed: true } },
        answer: diff,
        solution: '$' + a + '-' + b + '=' + diff + '$이다.'
      };
    }
  });

  // 묶음 19 (번호 38)
  T.push({
    id: 'w11023',
    name: '10이 되는 뺄셈과 받아내림이 있는 뺄셈하기',
    pages: [38],
    level: 2,
    gen(R) {
      const c = R.int(1, 9);
      const [a, b] = R.pick(SUB_PAIRS.filter(([x]) => x !== 10 + c));
      const diff = a - b;
      const correct = '$10$, $' + diff + '$';
      const wrongs = [
        '$10$, $' + (diff + 1) + '$',
        '$10$, $' + Math.max(1, diff - 1) + '$',
        '$9$, $' + diff + '$',
        '$11$, $' + diff + '$',
        '$9$, $' + (diff + 1) + '$',
        '$' + c + '$, $' + diff + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '뺄셈을 하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSplitCalcW110',
          input: { mode: 'textBox', lines: ['(1) ' + (10 + c) + ' − ' + c + ' = [㉠]', '(2) ' + a + ' − ' + b + ' = [㉡]'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + (10 + c) + '-' + c + '=10$이고 $' + a + '-' + b + '=' + diff + '$이므로 ㉠은 $10$, ㉡은 $' + diff + '$이다.'
      };
    }
  });

  // 묶음 20 (번호 39, 40)
  T.push({
    id: 'w11024',
    name: '10칸 배열판(동그라미)으로 뺄셈하기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS);
      const method = R.int(1, 2);
      const item = R.pick(['동그라미', '고리']);
      const diff = a - b, ones = a - 10, rem = b - ones;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawTenSubW110', input: { mode: 'tenFrameMethod', a, b, method, item, ans: '□' } },
        answer: diff,
        solution: method === 1
          ? '$' + a + '$에서 $' + ones + '$' + H.josa(ones, '을를') + ' 빼서 $10$을 만들고, $10$에서 $' + rem + '$' + H.josa(rem, '을를') + ' 빼면 $' + diff + '$이다.'
          : '$10$에서 $' + b + '$' + H.josa(b, '을를') + ' 빼면 $' + (10 - b) + '$이고, 남은 $' + ones + '$' + H.josa(ones, '과와') + ' 더하면 $' + diff + '$이다.'
      };
    }
  });

  // 묶음 21 (번호 41, 42)
  T.push({
    id: 'w11025',
    name: '10칸 배열판(그림)으로 뺄셈하기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS);
      const method = R.int(1, 2);
      const item = R.pick(['사과', '블록', '귤']);
      const diff = a - b, ones = a - 10, rem = b - ones;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawTenSubW110', input: { mode: 'tenFrameMethod', a, b, method, item, ans: '□' } },
        answer: diff,
        solution: method === 1
          ? '$' + a + '$에서 $' + ones + '$' + H.josa(ones, '을를') + ' 빼고 남은 $10$에서 $' + rem + '$' + H.josa(rem, '을를') + ' 빼면 $' + diff + '$이다.'
          : '$10$에서 $' + b + '$' + H.josa(b, '을를') + ' 빼고 남은 $' + (10 - b) + '$' + H.josa(10 - b, '과와') + ' $' + ones + '$' + H.josa(ones, '을를') + ' 더하면 $' + diff + '$이다.'
      };
    }
  });

  // 묶음 22 (번호 43, 44)
  T.push({
    id: 'w11026',
    name: '차가 같은 뺄셈식 찾기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const diff = R.int(4, 9);
      const samePool = SUB_PAIRS.filter(([x, y]) => x - y === diff);
      const [[a, b], [c, d]] = R.sample(samePool, 2);
      const otherDiffs = R.sample([2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== diff), 5);
      const wrongs = otherDiffs.map((v) => {
        const [x, y] = R.pick(SUB_PAIRS.filter(([p, q]) => p - q === v));
        return '$' + x + ' - ' + y + '$';
      });
      const correct = '$' + c + ' - ' + d + '$';
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 뺄셈식과 차가 같은 뺄셈식을 고르세요.',
        figure: { tool: 'drawSplitCalcW110', input: { mode: 'textBox', lines: [a + ' − ' + b] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '-' + b + '=' + diff + '$이고 $' + c + '-' + d + '=' + diff + '$이므로 차가 같은 식은 $' + c + '-' + d + '$이다.'
      };
    }
  });

  // 묶음 23 (번호 45)
  T.push({
    id: 'w11027',
    name: '그림을 보고 남은 간식의 수 구하기',
    pages: [45],
    level: 4,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS.filter(([x, y]) => x <= 16 && y >= 3));
      const kind = R.pick(['사탕', '쿠키', '초콜릿']);
      const name = R.pick(NAMES_NO_BATCHIM);
      const diff = a - b;
      return {
        question: name + '는 ' + kind + ' $' + a + '$개 중에서 $' + b + '$개를 먹었습니다. 남은 ' + kind + H.josa(kind, '은는') + ' 몇 개인지 구하세요.',
        figure: { tool: 'drawSceneCalcW110', input: { mode: 'tableSnacks', kind, total: a } },
        answer: diff,
        solution: kind + ' $' + a + '$개에서 먹은 $' + b + '$개를 빼면 $' + a + '-' + b + '=' + diff + '$(개)가 남는다.'
      };
    }
  });

  // 묶음 23 (번호 46)
  T.push({
    id: 'w11028',
    name: '받아내림이 있는 뺄셈 문장제',
    pages: [46],
    level: 4,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS.filter(([, y]) => y >= 3));
      const name = R.pick(NAMES_NO_BATCHIM);
      const sc = R.pick([
        { item: '색종이', unit: '장', verb: '사용했습니다' },
        { item: '스티커', unit: '장', verb: '붙였습니다' },
        { item: '도화지', unit: '장', verb: '사용했습니다' },
        { item: '구슬', unit: '개', verb: '친구에게 주었습니다' }
      ]);
      const diff = a - b;
      return {
        question: name + '는 ' + sc.item + ' $' + a + '$' + sc.unit + ' 중에서 $' + b + '$' + sc.unit + H.josa(sc.unit, '을를') + ' ' + sc.verb + '. 남은 ' + sc.item + H.josa(sc.item, '은는') + ' 몇 ' + sc.unit + '인지 구하세요.',
        answer: diff,
        solution: '$' + a + '-' + b + '=' + diff + '$이므로 남은 ' + sc.item + H.josa(sc.item, '은는') + ' $' + diff + '$' + sc.unit + '이다.'
      };
    }
  });

  // 묶음 24 (번호 47, 48)
  T.push({
    id: 'w11029',
    name: '더 필요한 물건의 수 구하기',
    pages: [47, 48],
    level: 4,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS.filter(([, y]) => y >= 3));
      const name = R.pick(NAMES_NO_BATCHIM);
      const diff = a - b;
      const sc = R.pick([
        { unit: '자루', q: '어린이 $' + a + '$명에게 연필을 한 자루씩 나누어 주려고 합니다. 연필이 $' + b + '$자루 있다면 연필은 몇 자루 더 필요한지 구하세요.' },
        { unit: '봉지', q: name + '가 다니는 학교의 한 학년에 있는 $' + a + '$개 반에 사탕을 한 봉지씩 나누어 주려고 합니다. 사탕이 $' + b + '$봉지 있다면 사탕은 몇 봉지 더 필요한지 구하세요.' },
        { unit: '권', q: '학생 $' + a + '$명에게 공책을 한 권씩 나누어 주려고 합니다. 공책이 $' + b + '$권 있다면 공책은 몇 권 더 필요한지 구하세요.' },
        { unit: '개', q: '친구 $' + a + '$명에게 우유를 한 개씩 나누어 주려고 합니다. 우유가 $' + b + '$개 있다면 우유는 몇 개 더 필요한지 구하세요.' }
      ]);
      return {
        question: sc.q,
        answer: diff,
        solution: '$' + a + '-' + b + '=' + diff + '$이므로 $' + diff + '$' + sc.unit + ' 더 필요하다.'
      };
    }
  });

  return {
    unit: 'w110',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w110',e)}}
