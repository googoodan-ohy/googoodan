// ---- w106
if(!CALLS['w106']){CALLS['w106']=1;try{
/** drawBundleFooterw106(input) : 10개씩 묶음(색연필 상자, 꽃병, 풍선 다발, 사탕 봉지)과 낱개 그림 및 하단 빈칸 문장·쓰기/읽기를 그린다. input: { style:'crayonPack'|'vase'|'balloon'|'candyBag', tens:5..9, ones:1..9, unit?:'개'|'자루'|'송이', footer:'sentence'|'writeRead2'|'writeRead1' } */
function drawBundleFooterw106(input) {
  const style = input.style || 'crayonPack';
  const tens = input.tens || 6;
  const ones = input.ones || 4;
  const unit = input.unit || '개';
  const footer = input.footer || 'sentence';
  const W = 320;
  const H = footer === 'writeRead1' ? 198 : 224;
  const cols = ['#E2553A', '#ED764B', '#F6C844', '#48A868', '#4A90E2', '#8C6BB1'];
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="10" width="300" height="130" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';

  function drawBundle(cx, cy) {
    let b = '';
    if (style === 'crayonPack') {
      for (let i = 0; i < 10; i++) {
        const x = cx - 13.5 + i * 2.8;
        const c = cols[i % cols.length];
        b += '<rect x="' + x.toFixed(1) + '" y="' + (cy - 18) + '" width="2.3" height="12" fill="' + c + '"/>';
        b += '<polygon points="' + x.toFixed(1) + ',' + (cy - 18) + ' ' + (x + 1.15).toFixed(1) + ',' + (cy - 22) + ' ' + (x + 2.3).toFixed(1) + ',' + (cy - 18) + '" fill="' + c + '"/>';
      }
      b += '<rect x="' + (cx - 15) + '" y="' + (cy - 7) + '" width="30" height="25" rx="2" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>';
      b += '<text x="' + cx + '" y="' + (cy + 11) + '" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">10</text>';
    } else if (style === 'vase') {
      const pts = [[-11, -18], [-4, -20], [4, -20], [11, -18], [-8, -11], [0, -12], [8, -11], [-5, -4], [0, -5], [5, -4]];
      for (let i = 0; i < 10; i++) {
        const fx = cx + pts[i][0], fy = cy + pts[i][1];
        b += '<line x1="' + fx + '" y1="' + fy + '" x2="' + cx + '" y2="' + (cy + 4) + '" stroke="#3B9E5A" stroke-width="1.1"/>';
        b += '<circle cx="' + fx + '" cy="' + fy + '" r="3.1" fill="#E2553A"/>';
      }
      b += '<path d="M' + (cx - 6) + ',' + (cy + 2) + ' L' + (cx + 6) + ',' + (cy + 2) + ' L' + (cx + 10) + ',' + (cy + 19) + ' Q' + cx + ',' + (cy + 23) + ' ' + (cx - 10) + ',' + (cy + 19) + ' Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>';
    } else if (style === 'balloon') {
      const pts = [[-9, -18], [0, -20], [9, -18], [-12, -10], [-4, -11], [4, -11], [12, -10], [-8, -2], [0, -3], [8, -2]];
      for (let i = 0; i < 10; i++) {
        const bx = cx + pts[i][0], by = cy + pts[i][1];
        b += '<line x1="' + bx + '" y1="' + (by + 3) + '" x2="' + cx + '" y2="' + (cy + 18) + '" stroke="#1B3A5B" stroke-width="0.8"/>';
        b += '<ellipse cx="' + bx + '" cy="' + by + '" rx="3.6" ry="4.4" fill="' + cols[i % cols.length] + '"/>';
      }
    } else {
      b += '<path d="M' + (cx - 14) + ',' + (cy - 10) + ' Q' + (cx - 16) + ',' + (cy + 19) + ' ' + cx + ',' + (cy + 20) + ' Q' + (cx + 16) + ',' + (cy + 19) + ' ' + (cx + 14) + ',' + (cy - 10) + ' Z" fill="#EBF7F4" stroke="#176E5C" stroke-width="1.3"/>';
      b += '<polygon points="' + (cx - 6) + ',' + (cy - 17) + ' ' + (cx + 6) + ',' + (cy - 17) + ' ' + (cx + 3) + ',' + (cy - 10) + ' ' + (cx - 3) + ',' + (cy - 10) + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.1"/>';
      for (let i = 0; i < 10; i++) {
        const sx = cx - 6 + (i % 2) * 12;
        const sy = cy - 5 + Math.floor(i / 2) * 5.2;
        b += '<circle cx="' + sx + '" cy="' + sy.toFixed(1) + '" r="2.5" fill="' + cols[i % cols.length] + '"/>';
      }
    }
    return b;
  }

  function drawLoose(lx, ly, idx) {
    const c = cols[idx % cols.length];
    if (style === 'crayonPack') {
      return '<rect x="' + (lx - 2) + '" y="' + (ly - 7) + '" width="4" height="16" fill="' + c + '"/><polygon points="' + (lx - 2) + ',' + (ly - 7) + ' ' + lx + ',' + (ly - 12) + ' ' + (lx + 2) + ',' + (ly - 7) + '" fill="' + c + '"/>';
    }
    if (style === 'vase') {
      return '<line x1="' + lx + '" y1="' + (ly - 4) + '" x2="' + lx + '" y2="' + (ly + 9) + '" stroke="#3B9E5A" stroke-width="1.5"/><circle cx="' + lx + '" cy="' + (ly - 5) + '" r="4" fill="#E2553A"/>';
    }
    if (style === 'balloon') {
      return '<line x1="' + lx + '" y1="' + (ly - 1) + '" x2="' + lx + '" y2="' + (ly + 10) + '" stroke="#1B3A5B" stroke-width="1"/><ellipse cx="' + lx + '" cy="' + (ly - 4) + '" rx="4.2" ry="5.2" fill="' + c + '"/>';
    }
    return '<circle cx="' + lx + '" cy="' + ly + '" r="4.5" fill="' + c + '" stroke="#1B3A5B" stroke-width="0.8"/>';
  }

  for (let i = 0; i < tens; i++) {
    const r = Math.floor(i / 5), col = i % 5;
    s += drawBundle(38 + col * 42, r === 0 ? 44 : 104);
  }
  for (let i = 0; i < ones; i++) {
    const r = Math.floor(i / 3), col = i % 3;
    s += drawLoose(246 + col * 24, 38 + r * 34, i);
  }

  function box(x, y, w, h, label) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5.5) + '" font-size="16" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + label + '</text>';
  }

  if (footer === 'sentence') {
    const josa = unit === '개' || unit === '송이' || unit === '자루' ? '는' : '은';
    s += '<text x="152" y="170" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="end">10' + unit + '씩 묶음</text>';
    s += box(158, 150, 34, 28, '㉠');
    s += '<text x="198" y="170" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="start">개와</text>';
    s += '<text x="72" y="206" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="end">낱개</text>';
    s += box(78, 186, 34, 28, '㉡');
    s += '<text x="118" y="206" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="start">' + unit + josa + '</text>';
    s += box(172, 186, 44, 28, '㉢');
    s += '<text x="222" y="206" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="start">입니다.</text>';
  } else if (footer === 'writeRead2') {
    s += '<text x="76" y="171" font-size="16" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="end">[쓰기]</text>';
    s += box(86, 151, 56, 28, '㉠');
    s += '<text x="76" y="207" font-size="16" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="end">[읽기]</text>';
    s += box(86, 187, 84, 28, '㉡');
    s += '<text x="176" y="207" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">,</text>';
    s += box(186, 187, 84, 28, '㉢');
  } else {
    s += '<text x="64" y="176" font-size="16" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="end">[쓰기]</text>';
    s += box(72, 156, 56, 28, '㉠');
    s += '<text x="196" y="176" font-size="16" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="end">[읽기]</text>';
    s += box(204, 156, 92, 28, '㉡');
  }
  s += '</svg>';
  return s;
}

/** drawClusterTablew106(input) : 두 색이 번갈아 묶인 10개씩 무리와 낱개 물건 및 하단 [10개씩 묶음 | 낱개] -> [㉢] 표를 그린다. input: { theme:'stone'|'bell'|'marble', tens:5..8, ones:2..9 } */
function drawClusterTablew106(input) {
  const theme = input.theme || 'stone';
  const tens = input.tens || 7;
  const ones = input.ones || 8;
  const W = 320, H = 226;
  const palette = theme === 'stone'
    ? ['#2D3748', '#F7FAFC']
    : (theme === 'bell' ? ['#F49AC1', '#7CC6FE'] : ['#68C478', '#F6D04D']);
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="10" width="300" height="132" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';

  const pts = [[-9, -9], [0, -10], [9, -9], [-14, 0], [-5, 0], [5, 0], [14, 0], [-9, 9], [0, 10], [9, 9]];
  function itemDot(x, y, fill) {
    let d = '<circle cx="' + x + '" cy="' + y + '" r="3.9" fill="' + fill + '" stroke="#1B3A5B" stroke-width="1"/>';
    if (theme === 'bell') {
      d += '<circle cx="' + x + '" cy="' + (y + 1) + '" r="1" fill="#1B3A5B"/>';
    }
    return d;
  }

  for (let i = 0; i < tens; i++) {
    const r = Math.floor(i / 4), col = i % 4;
    const cx = 44 + col * 54, cy = r === 0 ? 44 : 104;
    const c = palette[i % 2];
    for (let k = 0; k < 10; k++) {
      s += itemDot(cx + pts[k][0], cy + pts[k][1], c);
    }
  }
  const looseColor = palette[tens % 2];
  for (let i = 0; i < ones; i++) {
    const r = Math.floor(i / 3), col = i % 3;
    s += itemDot(254 + col * 19, 40 + r * 24, looseColor);
  }

  s += '<rect x="44" y="154" width="154" height="60" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<path d="M44,184 L198,184 M138,154 L138,214" stroke="#176E5C" stroke-width="1.4"/>';
  s += '<rect x="45" y="155" width="92" height="28" fill="#AEDDCF"/>';
  s += '<rect x="139" y="155" width="58" height="28" fill="#AEDDCF"/>';
  s += '<text x="91" y="174" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">10개씩 묶음</text>';
  s += '<text x="168" y="174" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">낱개</text>';
  s += '<text x="91" y="205" font-size="16" font-family="sans-serif" font-weight="bold" fill="#E2553A" text-anchor="middle">㉠</text>';
  s += '<text x="168" y="205" font-size="16" font-family="sans-serif" font-weight="bold" fill="#E2553A" text-anchor="middle">㉡</text>';

  s += '<line x1="206" y1="184" x2="226" y2="184" stroke="#ED764B" stroke-width="2.5"/>';
  s += '<polygon points="224,178 233,184 224,190" fill="#ED764B"/>';
  s += '<rect x="238" y="166" width="50" height="36" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<text x="263" y="190" font-size="16" font-family="sans-serif" font-weight="bold" fill="#E2553A" text-anchor="middle">㉢</text>';
  s += '</svg>';
  return s;
}

/** drawBoxPyramidw106(input) : 3층(3개, 5개, 7개)으로 쌓은 수 상자 피라미드를 그린다. input: { cells:(number|string)[] } (길이 15) */
function drawBoxPyramidw106(input) {
  const cells = input.cells || [];
  const W = 328, H = 148;
  const bw = 40, bh = 32, dx = 5, dy = 5;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  const rows = [
    { startIdx: 0, len: 3, y: 22 },
    { startIdx: 3, len: 5, y: 59 },
    { startIdx: 8, len: 7, y: 96 }
  ];
  for (let r = 0; r < rows.length; r++) {
    const info = rows[r];
    const startX = (W - info.len * bw - dx) / 2;
    for (let c = 0; c < info.len; c++) {
      const x = startX + c * bw, y = info.y;
      const val = String(cells[info.startIdx + c] || '');
      const isBlank = /^[㉠-㉯]$/.test(val);
      s += '<polygon points="' + x + ',' + y + ' ' + (x + dx) + ',' + (y - dy) + ' ' + (x + bw + dx) + ',' + (y - dy) + ' ' + (x + bw) + ',' + y + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>';
      s += '<polygon points="' + (x + bw) + ',' + y + ' ' + (x + bw + dx) + ',' + (y - dy) + ' ' + (x + bw + dx) + ',' + (y + bh - dy) + ' ' + (x + bw) + ',' + (y + bh) + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>';
      s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="' + (isBlank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.4"/>';
      s += '<text x="' + (x + bw / 2) + '" y="' + (y + 22) + '" font-size="16" font-family="sans-serif" font-weight="bold" fill="' + (isBlank ? '#E2553A' : '#1B3A5B') + '" text-anchor="middle">' + val + '</text>';
    }
  }
  s += '</svg>';
  return s;
}

/** drawArchTilesw106(input) : 위에 제시된 세 수 카드와 아래 두 개의 10칸 계단식 수 타일 배열을 그린다. input: { targets:number[], tiles:(number|string)[] } (tiles 길이 20) */
function drawArchTilesw106(input) {
  const targets = input.targets || [57, 62, 68];
  const tiles = input.tiles || [];
  const W = 320, H = 228;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < targets.length; i++) {
    const cx = 82 + i * 78;
    s += '<rect x="' + (cx - 26) + '" y="10" width="52" height="30" rx="15" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<text x="' + cx + '" y="31" font-size="16" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + targets[i] + '</text>';
  }
  const tw = 34, th = 25;
  for (let arch = 0; arch < 2; arch++) {
    const base = arch === 0 ? 24 : 174;
    for (let k = 0; k < 10; k++) {
      let x, y;
      if (k < 5) {
        x = base + k * 6;
        y = 186 - k * 30;
      } else {
        const m = k - 5;
        x = base + 64 + m * 6;
        y = 66 + m * 30;
      }
      const v = String(tiles[arch * 10 + k] === undefined ? '' : tiles[arch * 10 + k]);
      const isKor = /^[가-하]$/.test(v);
      const fill = isKor ? '#FFFFFF' : (v ? '#AEDDCF' : '#D9F0E9');
      s += '<rect x="' + x + '" y="' + y + '" width="' + tw + '" height="' + th + '" rx="4" fill="' + fill + '" stroke="#176E5C" stroke-width="1.4"/>';
      if (v) {
        s += '<text x="' + (x + tw / 2) + '" y="' + (y + 18) + '" font-size="15" font-family="sans-serif" font-weight="bold" fill="' + (isKor ? '#E2553A' : '#1B3A5B') + '" text-anchor="middle">' + v + '</text>';
      }
    }
  }
  s += '</svg>';
  return s;
}

/** drawTwoItemCountBoxesw106(input) : 가로 10개씩 줄 또는 세로 10개씩 줄로 배열한 두 물건 상자를 그린다. input: { dir:'rows'|'cols', item:'딸기'|'사과'|'귤'|'달걀'|'밤', left:number, right:number, showLabels?:boolean } */
function drawTwoItemCountBoxesw106(input) {
  const dir = input.dir || 'rows';
  const item = input.item || '딸기';
  const left = input.left || 65;
  const right = input.right || 67;
  const showLabels = !!input.showLabels;
  const W = 324, H = showLabels ? 202 : 164;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  function drawOne(x, y) {
    if (item === '딸기') {
      return '<circle cx="' + x + '" cy="' + (y + 0.8) + '" r="4.1" fill="#E2553A"/><path d="M' + (x - 3) + ',' + (y - 3) + ' L' + x + ',' + (y - 1.5) + ' L' + (x + 3) + ',' + (y - 3) + '" stroke="#3B9E5A" stroke-width="1.5" fill="none"/>';
    }
    if (item === '사과') {
      return '<circle cx="' + x + '" cy="' + (y + 0.8) + '" r="4.1" fill="#E84A4A"/><line x1="' + x + '" y1="' + (y - 4.2) + '" x2="' + (x + 1) + '" y2="' + (y - 2.5) + '" stroke="#3B9E5A" stroke-width="1.4"/>';
    }
    if (item === '귤') {
      return '<circle cx="' + x + '" cy="' + y + '" r="4.1" fill="#F59E0B"/><circle cx="' + x + '" cy="' + (y - 3.2) + '" r="1.2" fill="#3B9E5A"/>';
    }
    if (item === '달걀') {
      return '<ellipse cx="' + x + '" cy="' + y + '" rx="3.8" ry="4.8" fill="#F3CCA0" stroke="#B77946" stroke-width="0.9"/>';
    }
    return '<path d="M' + (x - 4) + ',' + (y + 1) + ' Q' + x + ',' + (y - 5.5) + ' ' + (x + 4) + ',' + (y + 1) + ' Q' + x + ',' + (y + 5) + ' ' + (x - 4) + ',' + (y + 1) + ' Z" fill="#9C5A2E"/>';
  }

  const counts = [left, right];
  for (let b = 0; b < 2; b++) {
    const bx = b === 0 ? 10 : 168;
    s += '<rect x="' + bx + '" y="10" width="146" height="142" rx="7" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    const n = counts[b];
    for (let i = 0; i < n; i++) {
      let ix, iy;
      if (dir === 'rows') {
        const r = Math.floor(i / 10), c = i % 10;
        ix = bx + 14 + c * 13.1;
        iy = 24 + r * 13.5;
      } else {
        const c = Math.floor(i / 10), r = i % 10;
        ix = bx + 16 + c * 14.2;
        iy = 138 - r * 13.1;
      }
      s += drawOne(+ix.toFixed(1), +iy.toFixed(1));
    }
    if (showLabels) {
      const lx = bx + 49;
      s += '<rect x="' + lx + '" y="160" width="48" height="32" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
      s += '<text x="' + (lx + 24) + '" y="182" font-size="16" font-family="sans-serif" font-weight="bold" fill="#E2553A" text-anchor="middle">' + (b === 0 ? '㉠' : '㉡') + '</text>';
    }
  }
  s += '</svg>';
  return s;
}

/** drawPairableItemsw106(input) : 둘씩 짝지어 세기 좋게 두 줄로 배열된 물건 그림을 그린다. input: { item:'막대사탕'|'사과'|'방울', count:5..14 } */
function drawPairableItemsw106(input) {
  const item = input.item || '막대사탕';
  const count = input.count || 7;
  const cols = Math.ceil(count / 2);
  const topN = Math.floor(count / 2);
  const botN = count - topN;
  const W = Math.max(220, Math.min(330, cols * 38 + 44));
  const H = 142;
  const step = (W - 44) / cols;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="10" width="' + (W - 20) + '" height="122" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';

  function drawOne(cx, cy) {
    if (item === '막대사탕') {
      return '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy + 20) + '" stroke="#D9A066" stroke-width="2.4"/>' +
        '<circle cx="' + cx + '" cy="' + (cy - 4) + '" r="9.5" fill="#E85D9E" stroke="#1B3A5B" stroke-width="1.1"/>' +
        '<ellipse cx="' + cx + '" cy="' + (cy - 4) + '" rx="11" ry="2.6" fill="#F49AC1"/>';
    }
    if (item === '사과') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#E2553A" stroke="#1B3A5B" stroke-width="1"/>' +
        '<path d="M' + cx + ',' + (cy - 10) + ' Q' + (cx + 4) + ',' + (cy - 15) + ' ' + (cx + 7) + ',' + (cy - 12) + '" stroke="#3B9E5A" stroke-width="2" fill="none"/>';
    }
    return '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#F6C844" stroke="#176E5C" stroke-width="1.2"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 3) + '" r="2.2" fill="#1B3A5B"/>' +
      '<line x1="' + cx + '" y1="' + (cy + 5) + '" x2="' + cx + '" y2="' + (cy + 9) + '" stroke="#1B3A5B" stroke-width="1.4"/>';
  }

  for (let i = 0; i < topN; i++) {
    s += drawOne(22 + step * (i + 0.5), 46);
  }
  for (let i = 0; i < botN; i++) {
    s += drawOne(22 + step * (i + 0.5), 96);
  }
  s += '</svg>';
  return s;
}

/** drawOddEvenTreew106(input) : 왼쪽에는 빨간 열매 10개(짝수), 오른쪽에는 초록 열매 10개(홀수)가 달린 나무를 그린다. input: { leftNums:number[], rightNums:number[] } */
function drawOddEvenTreew106(input) {
  const leftNums = input.leftNums || [];
  const rightNums = input.rightNums || [];
  const W = 330, H = 262;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="14" y="8" width="302" height="28" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>';
  s += '<circle cx="52" cy="22" r="7" fill="#E2553A"/><text x="65" y="27" font-size="15" font-family="sans-serif" fill="#1B3A5B">: 짝수</text>';
  s += '<circle cx="192" cy="22" r="7" fill="#7BC96F" stroke="#176E5C" stroke-width="1"/><text x="205" y="27" font-size="15" font-family="sans-serif" fill="#1B3A5B">: 홀수</text>';

  s += '<path d="M154,254 L158,170 L172,170 L176,254 Z" fill="#A47148"/>';
  s += '<ellipse cx="165" cy="142" rx="152" ry="96" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  s += '<line x1="165" y1="50" x2="165" y2="234" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="4,4"/>';

  const lPos = [[60, 74], [114, 74], [36, 116], [84, 116], [132, 116], [56, 158], [112, 158], [38, 200], [86, 200], [134, 200]];
  const rPos = [[212, 74], [266, 74], [194, 116], [242, 116], [290, 116], [214, 158], [270, 158], [194, 200], [242, 200], [290, 200]];

  for (let i = 0; i < 10; i++) {
    const lx = lPos[i][0], ly = lPos[i][1];
    s += '<circle cx="' + lx + '" cy="' + ly + '" r="16" fill="#E2553A" stroke="#1B3A5B" stroke-width="1.1"/>';
    s += '<circle cx="' + lx + '" cy="' + ly + '" r="11.5" fill="#FFFFFF"/>';
    s += '<text x="' + lx + '" y="' + (ly + 5.5) + '" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + leftNums[i] + '</text>';

    const rx = rPos[i][0], ry = rPos[i][1];
    s += '<circle cx="' + rx + '" cy="' + ry + '" r="16" fill="#7BC96F" stroke="#176E5C" stroke-width="1.2"/>';
    s += '<circle cx="' + rx + '" cy="' + ry + '" r="11.5" fill="#FFFFFF"/>';
    s += '<text x="' + rx + '" y="' + (ry + 5.5) + '" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + rightNums[i] + '</text>';
  }
  s += '</svg>';
  return s;
}

/** drawOddEvenFlowersw106(input) : 왼쪽 분홍 꽃 5송이(짝수)와 오른쪽 노란 꽃 5송이(홀수)가 있는 꽃밭을 그린다. input: { leftNums:number[], rightNums:number[] } */
function drawOddEvenFlowersw106(input) {
  const leftNums = input.leftNums || [];
  const rightNums = input.rightNums || [];
  const W = 330, H = 192;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="14" y="8" width="302" height="28" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>';
  s += '<circle cx="48" cy="22" r="7" fill="#F49AC1" stroke="#1B3A5B" stroke-width="0.9"/><text x="61" y="27" font-size="15" font-family="sans-serif" fill="#1B3A5B">: 짝수</text>';
  s += '<circle cx="188" cy="22" r="7" fill="#F6D04D" stroke="#1B3A5B" stroke-width="0.9"/><text x="201" y="27" font-size="15" font-family="sans-serif" fill="#1B3A5B">: 홀수</text>';

  s += '<rect x="10" y="46" width="310" height="136" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  s += '<line x1="165" y1="54" x2="165" y2="174" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="4,4"/>';

  function flower(cx, cy, petalFill, val) {
    let f = '<line x1="' + cx + '" y1="' + (cy + 12) + '" x2="' + cx + '" y2="' + (cy + 26) + '" stroke="#3B9E5A" stroke-width="2.2"/>';
    for (let a = 0; a < 5; a++) {
      const rad = (a * 72 - 90) * Math.PI / 180;
      const px = cx + Math.cos(rad) * 11, py = cy + Math.sin(rad) * 11;
      f += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="8" fill="' + petalFill + '" stroke="#1B3A5B" stroke-width="0.8"/>';
    }
    f += '<circle cx="' + cx + '" cy="' + cy + '" r="12" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.1"/>';
    f += '<text x="' + cx + '" y="' + (cy + 5.5) + '" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + val + '</text>';
    return f;
  }

  const lPos = [[38, 86], [88, 86], [138, 86], [63, 140], [113, 140]];
  const rPos = [[192, 86], [242, 86], [292, 86], [217, 140], [267, 140]];
  for (let i = 0; i < 5; i++) {
    s += flower(lPos[i][0], lPos[i][1], '#F49AC1', leftNums[i]);
    s += flower(rPos[i][0], rPos[i][1], '#F6D04D', rightNums[i]);
  }
  s += '</svg>';
  return s;
}

/** drawClassroomParityw106(input) : 둘씩 짝지은 교실 책상과 앉아 있는 학생들을 그린다. input: { rows:2..4, pairCols:2..4, extraDesk:0|1, students:number } */
function drawClassroomParityw106(input) {
  const rows = input.rows || 3;
  const pairCols = input.pairCols || 3;
  const extraDesk = input.extraDesk || 0;
  const students = input.students || 17;
  const W = 324, H = 44 + rows * 44 + (extraDesk ? 42 : 8);
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="8" width="304" height="' + (H - 16) + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<rect x="92" y="14" width="140" height="16" rx="3" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>';

  const totalSlots = rows * pairCols * 2 + extraDesk;
  const pairW = 56, gapX = 14;
  const rowW = pairCols * pairW + (pairCols - 1) * gapX;
  const startX = (W - rowW) / 2;

  function seat(x, y, hasKid) {
    let g = '';
    if (hasKid) {
      g += '<path d="M' + (x + 5) + ',' + (y + 16) + ' Q' + (x + 13) + ',' + (y + 8) + ' ' + (x + 21) + ',' + (y + 16) + '" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.1"/>';
      g += '<circle cx="' + (x + 13) + '" cy="' + (y + 5) + '" r="6" fill="#FCE2C4" stroke="#1B3A5B" stroke-width="1.1"/>';
      g += '<path d="M' + (x + 7) + ',' + (y + 4) + ' Q' + (x + 13) + ',' + (y - 3) + ' ' + (x + 19) + ',' + (y + 4) + '" fill="#1B3A5B"/>';
    }
    g += '<rect x="' + x + '" y="' + (y + 15) + '" width="26" height="14" rx="2" fill="#E8C396" stroke="#176E5C" stroke-width="1.2"/>';
    return g;
  }

  let idx = 0;
  for (let r = 0; r < rows; r++) {
    const y = 42 + r * 42;
    for (let p = 0; p < pairCols; p++) {
      const px = startX + p * (pairW + gapX);
      s += seat(px, y, idx < students); idx++;
      s += seat(px + 28, y, idx < students); idx++;
    }
  }
  if (extraDesk) {
    const y = 42 + rows * 42;
    s += seat(startX, y, idx < students);
  }
  s += '</svg>';
  return s;
}

/** drawTransferClassw106(input) : 전학 온 새 친구 1명과 둘씩 짝지어 앉아 있는 학생들의 교실 장면을 그린다. input: { beforeStudents:6..25 } */
function drawTransferClassw106(input) {
  const before = input.beforeStudents || 6;
  const pairs = Math.ceil(before / 2);
  const cols = pairs <= 4 ? 2 : (pairs <= 9 ? 3 : 4);
  const rows = Math.ceil(pairs / cols);
  const W = 324, H = 82 + rows * 42;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="8" width="304" height="' + (H - 16) + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';

  s += '<circle cx="48" cy="32" r="8" fill="#FCE2C4" stroke="#1B3A5B" stroke-width="1.2"/>';
  s += '<path d="M38,54 Q48,40 58,54" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>';
  s += '<circle cx="78" cy="36" r="7" fill="#FCE2C4" stroke="#E2553A" stroke-width="1.4"/>';
  s += '<path d="M70,54 Q78,43 86,54" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/>';

  s += '<rect x="98" y="18" width="204" height="32" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
  s += '<text x="200" y="39" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">새 친구 1명이 전학을 왔어요.</text>';

  const pairW = 56, gapX = 14;
  const rowW = cols * pairW + (cols - 1) * gapX;
  const startX = (W - rowW) / 2;

  function seat(x, y, hasKid) {
    let g = '';
    if (hasKid) {
      g += '<path d="M' + (x + 5) + ',' + (y + 16) + ' Q' + (x + 13) + ',' + (y + 8) + ' ' + (x + 21) + ',' + (y + 16) + '" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="1.1"/>';
      g += '<circle cx="' + (x + 13) + '" cy="' + (y + 5) + '" r="6" fill="#FCE2C4" stroke="#1B3A5B" stroke-width="1.1"/>';
    }
    g += '<rect x="' + x + '" y="' + (y + 15) + '" width="26" height="14" rx="2" fill="#E8C396" stroke="#176E5C" stroke-width="1.2"/>';
    return g;
  }

  let placed = 0;
  for (let i = 0; i < pairs; i++) {
    const r = Math.floor(i / cols), c = i % cols;
    const px = startX + c * (pairW + gapX), py = 68 + r * 42;
    s += seat(px, py, placed < before); placed++;
    s += seat(px + 28, py, placed < before); placed++;
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawBundleFooterw106: drawBundleFooterw106,
  drawClusterTablew106: drawClusterTablew106,
  drawBoxPyramidw106: drawBoxPyramidw106,
  drawArchTilesw106: drawArchTilesw106,
  drawTwoItemCountBoxesw106: drawTwoItemCountBoxesw106,
  drawPairableItemsw106: drawPairableItemsw106,
  drawOddEvenTreew106: drawOddEvenTreew106,
  drawOddEvenFlowersw106: drawOddEvenFlowersw106,
  drawClassroomParityw106: drawClassroomParityw106,
  drawTransferClassw106: drawTransferClassw106
};

REGISTER((function (H) {
  const T = [];
  const SINO_TENS = { 1: '십', 2: '이십', 3: '삼십', 4: '사십', 5: '오십', 6: '육십', 7: '칠십', 8: '팔십', 9: '구십' };
  const SINO_ONES = { 1: '일', 2: '이', 3: '삼', 4: '사', 5: '오', 6: '육', 7: '칠', 8: '팔', 9: '구' };
  const NAT_TENS = { 1: '열', 2: '스물', 3: '서른', 4: '마흔', 5: '쉰', 6: '예순', 7: '일흔', 8: '여든', 9: '아흔' };
  const NAT_ONES = { 1: '하나', 2: '둘', 3: '셋', 4: '넷', 5: '다섯', 6: '여섯', 7: '일곱', 8: '여덟', 9: '아홉' };
  const KIDS = ['현준', '지윤', '윤호', '유진', '정민', '지호', '성민', '민정', '지운', '승우', '아진', '서연', '민수', '하은'];

  function readSino(n) {
    const t = Math.floor(n / 10), o = n % 10;
    return (t ? SINO_TENS[t] : '') + (o ? SINO_ONES[o] : '');
  }
  function readNat(n) {
    const t = Math.floor(n / 10), o = n % 10;
    return (t ? NAT_TENS[t] : '') + (o ? NAT_ONES[o] : '');
  }

  // 묶음 1: 10개씩 묶음으로 몇십 알아보기 [1, 2]
  T.push({
    id: 'w10601',
    name: '10개씩 묶음으로 몇십 알아보기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const items = [
        { mode: 'skewers', kind: '밤', name: '밤' },
        { mode: 'clusters', clusterStyle: 'bag', kind: '사탕', name: '사탕' },
        { mode: 'clusters', clusterStyle: 'balloonCluster', kind: '풍선', name: '풍선' }
      ];
      const it = R.pick(items);
      const tens = R.int(3, 9);
      const total = tens * 10;
      const alt1 = tens === 9 ? 8 : tens + 1;
      const alt2 = tens - 1;
      const figInput = {
        mode: it.mode,
        kind: it.kind,
        tens: tens,
        footer: { type: 'sentence', template: 'tens_only', blanks: ['㉠', '㉡'] }
      };
      if (it.clusterStyle) figInput.clusterStyle = it.clusterStyle;

      const correct = '$' + tens + '$, $' + total + '$';
      const wrongs = [
        '$' + total + '$, $' + tens + '$',
        '$' + tens + '$, $' + tens + '$',
        '$' + alt1 + '$, $' + (alt1 * 10) + '$',
        '$' + alt2 + '$, $' + (alt2 * 10) + '$',
        '$' + tens + '$, $' + (alt1 * 10) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBundleGroupE16H', input: figInput },
        choices: ch.choices,
        answer: ch.answer,
        solution: it.name + H.josa(it.name, '이가') + ' $10$개씩 묶음 $' + tens + '$개이므로 $' + total + '$개이다.'
      };
    }
  });

  // 묶음 2: 몇십을 두 가지 방법으로 읽기 [3, 4]
  T.push({
    id: 'w10602',
    name: '몇십을 두 가지 방법으로 읽기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const tens = R.int(5, 9);
      const prefixes = ['', '사과 ', '구슬 ', '밤 ', '딸기 ', '사탕 '];
      const pref = R.pick(prefixes);
      const label = pref + '10개씩 묶음 ' + tens + '개';
      const others = [5, 6, 7, 8, 9].filter(x => x !== tens);
      const o1 = others[0], o2 = others[1], o3 = others[2];

      const correct = SINO_TENS[tens] + ', ' + NAT_TENS[tens];
      const wrongs = [
        SINO_TENS[tens] + ', ' + NAT_TENS[o1],
        SINO_TENS[o1] + ', ' + NAT_TENS[tens],
        SINO_TENS[o1] + ', ' + NAT_TENS[o1],
        SINO_TENS[o2] + ', ' + NAT_TENS[o2],
        SINO_TENS[tens] + ', ' + NAT_TENS[o3]
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '상자 안의 수를 읽는 말 두 가지를 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawCardLayoutE09H', input: { mode: 'textBox', lines: [label] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음 $' + tens + '$개는 $' + (tens * 10) + '$이며, ' + SINO_TENS[tens] + ' 또는 ' + NAT_TENS[tens] + H.josa(NAT_TENS[tens], '으로') + ' 읽는 수이다.'
      };
    }
  });

  // 묶음 3: 몇십이 되려면 더 필요한 10개씩 묶음 수 구하기 [5]
  T.push({
    id: 'w10603',
    name: '몇십이 되려면 더 필요한 10개씩 묶음 수 구하기',
    pages: [5],
    level: 4,
    gen(R) {
      const kinds = ['사탕'];
      const kind = R.pick(kinds);
      const targetTens = R.int(6, 9);
      const have = R.int(2, targetTens - 1);
      const need = targetTens - have;
      const target = targetTens * 10;
      return {
        question: '그림과 같이 ' + kind + H.josa(kind, '이가') + ' 있습니다. ' + kind + H.josa(kind, '이가') + ' $' + target + '$개가 되려면 $10$개씩 묶음 몇 개가 더 있어야 하는지 구하세요.',
        figure: { tool: 'drawBundleGroupE16H', input: { mode: 'clusters', clusterStyle: 'bag', kind: kind, tens: have } },
        answer: need,
        solution: '현재 $10$개씩 묶음이 $' + have + '$개 있고 $' + target + '$개는 $10$개씩 묶음 $' + targetTens + '$개이므로 $' + need + '$개가 더 있어야 하는 수이다.'
      };
    }
  });

  // 묶음 4: 10개씩 묶음과 낱개로 두 자리 수 알아보기 [6, 7]
  T.push({
    id: 'w10604',
    name: '10개씩 묶음과 낱개로 두 자리 수 알아보기',
    pages: [6, 7],
    level: 3,
    gen(R) {
      const styles = [
        { style: 'crayonPack', unit: '자루', name: '색연필' },
        { style: 'vase', unit: '송이', name: '꽃' },
        { style: 'balloon', unit: '개', name: '풍선' },
        { style: 'candyBag', unit: '개', name: '사탕' }
      ];
      const st = R.pick(styles);
      const tens = R.int(5, 9);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const tAlt = tens === 9 ? 8 : tens + 1;
      const oAlt = ones === 9 ? 8 : ones + 1;

      const correct = '$' + tens + '$, $' + ones + '$, $' + num + '$';
      const wrongs = [
        '$' + tens + '$, $' + ones + '$, $' + (ones * 10 + tens) + '$',
        '$' + ones + '$, $' + tens + '$, $' + (ones * 10 + tens) + '$',
        '$' + tAlt + '$, $' + ones + '$, $' + (tAlt * 10 + ones) + '$',
        '$' + tens + '$, $' + oAlt + '$, $' + (tens * 10 + oAlt) + '$',
        '$' + (tens - 1) + '$, $' + ones + '$, $' + ((tens - 1) * 10 + ones) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBundleFooterw106', input: { style: st.style, tens: tens, ones: ones, unit: st.unit, footer: 'sentence' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$' + st.unit + '씩 묶음 $' + tens + '$개와 낱개 $' + ones + '$' + st.unit + '는 $' + num + '$이다.'
      };
    }
  });

  // 묶음 5: 두 자리 수 쓰고 두 가지 방법으로 읽기 [8, 9]
  T.push({
    id: 'w10605',
    name: '두 자리 수 쓰고 두 가지 방법으로 읽기',
    pages: [8, 9],
    level: 3,
    gen(R) {
      const tens = R.int(6, 9);
      let ones = R.int(1, 9);
      while (ones === tens) ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const sino = readSino(num);
      const nat = readNat(num);
      const t2 = tens === 9 ? 8 : tens + 1;
      const o2 = ones === 9 ? 8 : ones + 1;
      const rev = ones * 10 + tens;

      const correct = '$' + num + '$, ' + nat;
      const wrongNums = [];
      const candidates = [rev, num + 10, num - 10, num + 1, num - 1, num + 2, num - 2, num + 3, num - 3];
      for (const n of candidates) {
        if (n >= 60 && n <= 99 && n !== num && !wrongNums.includes(n)) wrongNums.push(n);
      }
      if (wrongNums.length < 4) {
        const remaining = [];
        for (let n = 60; n <= 99; n++) if (n !== num && !wrongNums.includes(n)) remaining.push(n);
        wrongNums.push(...R.sample(remaining, 4 - wrongNums.length));
      }
      const wrongs = wrongNums.slice(0, 4).map(n => '$' + n + '$, ' + readNat(n));
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '상자 안의 말을 수로 쓰고 다른 방법으로 읽은 것을 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawCardLayoutE09H', input: { mode: 'textBox', lines: [sino] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: sino + H.josa(sino, '은는') + ' 수로 $' + num + '$이라 쓰고 ' + nat + H.josa(nat, '으로') + ' 읽는 수이다.'
      };
    }
  });

  // 묶음 6: 물건 수를 세어 10개씩 묶음과 낱개 표 완성하기 [10, 11]
  T.push({
    id: 'w10606',
    name: '물건 수를 세어 10개씩 묶음과 낱개 표 완성하기',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const themes = [
        { theme: 'stone', name: '바둑돌' },
        { theme: 'bell', name: '방울' },
        { theme: 'marble', name: '구슬' }
      ];
      const th = R.pick(themes);
      const tens = R.int(5, 8);
      const ones = R.int(2, 9);
      const num = tens * 10 + ones;
      const tAlt = tens + 1;
      const oAlt = ones === 9 ? 8 : ones + 1;

      const correct = '$' + tens + '$, $' + ones + '$, $' + num + '$';
      const wrongs = [
        '$' + ones + '$, $' + tens + '$, $' + (ones * 10 + tens) + '$',
        '$' + tens + '$, $' + ones + '$, $' + (ones * 10 + tens) + '$',
        '$' + tAlt + '$, $' + ones + '$, $' + (tAlt * 10 + ones) + '$',
        '$' + tens + '$, $' + oAlt + '$, $' + (tens * 10 + oAlt) + '$',
        '$' + (tens - 1) + '$, $' + ones + '$, $' + ((tens - 1) * 10 + ones) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: th.name + '의 수를 세어 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawClusterTablew106', input: { theme: th.theme, tens: tens, ones: ones } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음이 $' + tens + '$개, 낱개가 $' + ones + '$개이므로 모두 $' + num + '$이다.'
      };
    }
  });

  // 묶음 7a: 물건 수를 세어 쓰고 두 가지 방법으로 읽기 [12]
  T.push({
    id: 'w10607',
    name: '물건 수를 세어 쓰고 두 가지 방법으로 읽기',
    pages: [12],
    level: 3,
    gen(R) {
      const styles = [
        { style: 'balloon', name: '풍선' },
        { style: 'candyBag', name: '사탕' },
        { style: 'vase', name: '꽃' },
        { style: 'crayonPack', name: '색연필' }
      ];
      const st = R.pick(styles);
      const tens = R.int(5, 9);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const sino = readSino(num);
      const nat = readNat(num);
      const t2 = tens === 9 ? 8 : tens + 1;
      const o2 = ones === 9 ? 8 : ones + 1;
      const n2 = tens * 10 + o2;
      const n3 = t2 * 10 + ones;

      const correct = '$' + num + '$, ' + sino + ', ' + nat;
      const wrongs = [
        '$' + num + '$, ' + sino + ', ' + NAT_TENS[t2] + NAT_ONES[ones],
        '$' + num + '$, ' + readSino(n2) + ', ' + nat,
        '$' + n2 + '$, ' + readSino(n2) + ', ' + readNat(n2),
        '$' + n3 + '$, ' + readSino(n3) + ', ' + readNat(n3),
        '$' + (ones * 10 + tens) + '$, ' + readSino(ones * 10 + tens) + ', ' + readNat(ones * 10 + tens)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: st.name + '의 수를 세어 보고 ㉠, ㉡, ㉢에 알맞은 수와 말을 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBundleFooterw106', input: { style: st.style, tens: tens, ones: ones, footer: 'writeRead2' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음 $' + tens + '$개와 낱개 $' + ones + '$개이므로 $' + num + '$이라 쓰고, ' + sino + ', ' + nat + H.josa(nat, '으로') + ' 읽는 수이다.'
      };
    }
  });

  // 묶음 7b: 물건 수를 세어 쓰고 바르게 읽은 것 고르기 [13]
  T.push({
    id: 'w10608',
    name: '물건 수를 세어 쓰고 바르게 읽은 것 고르기',
    pages: [13],
    level: 3,
    gen(R) {
      const styles = [
        { style: 'candyBag', name: '사탕' },
        { style: 'balloon', name: '풍선' },
        { style: 'crayonPack', name: '색연필' },
        { style: 'vase', name: '꽃' }
      ];
      const st = R.pick(styles);
      const tens = R.int(5, 9);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const sino = readSino(num);
      const o2 = ones === 9 ? 8 : ones + 1;
      const t2 = tens === 9 ? 8 : tens + 1;
      const n2 = tens * 10 + o2;
      const n3 = t2 * 10 + ones;
      const rev = ones * 10 + tens;

      const correct = '$' + num + '$, ' + sino;
      const wrongs = [
        '$' + num + '$, ' + readSino(n2),
        '$' + n2 + '$, ' + readSino(n2),
        '$' + n3 + '$, ' + readSino(n3),
        '$' + rev + '$, ' + readSino(rev),
        '$' + num + '$, ' + readSino(n3)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: st.name + '의 수를 세어 보고 ㉠, ㉡에 알맞은 수와 말을 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBundleFooterw106', input: { style: st.style, tens: tens, ones: ones, footer: 'writeRead1' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음 $' + tens + '$개와 낱개 $' + ones + '$개이므로 $' + num + '$이라 쓰고 ' + sino + H.josa(sino, '으로') + ' 읽는 수이다.'
      };
    }
  });

  // 묶음 8: 수 모형으로 1만큼 더 작은 수와 1만큼 더 큰 수 구하기 [14, 15]
  T.push({
    id: 'w10609',
    name: '1만큼 더 작은 수와 1만큼 더 큰 수 구하기',
    pages: [14, 15],
    level: 3,
    gen(R) {
      const tens = R.int(5, 8);
      const ones = R.int(2, 8);
      const n = tens * 10 + ones;
      const prev = n - 1, next = n + 1;

      const correct = '$' + prev + '$, $' + next + '$, $' + prev + '$, $' + next + '$';
      const wrongs = [
        '$' + next + '$, $' + prev + '$, $' + next + '$, $' + prev + '$',
        '$' + prev + '$, $' + next + '$, $' + next + '$, $' + prev + '$',
        '$' + (n - 2) + '$, $' + (n + 2) + '$, $' + (n - 2) + '$, $' + (n + 2) + '$',
        '$' + (n - 10) + '$, $' + (n + 10) + '$, $' + (n - 10) + '$, $' + (n + 10) + '$',
        '$' + next + '$, $' + prev + '$, $' + prev + '$, $' + next + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수 모형을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCubeAndLineE18H',
          input: {
            mode: 'cubeSequence',
            counts: [prev, n, next],
            labels: ['㉠', n, '㉡'],
            sentence: [n + '보다 1만큼 더 작은 수는 ㉢이고,', '1만큼 더 큰 수는 ㉣입니다.']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + n + '$보다 $1$만큼 더 작은 수는 $' + prev + '$이고, $1$만큼 더 큰 수는 $' + next + '$이다.'
      };
    }
  });

  // 묶음 9: 수의 순서에 맞게 빈칸 채우기 [16, 17]
  T.push({
    id: 'w10610',
    name: '수의 순서에 맞게 빈칸 채우기',
    pages: [16, 17],
    level: 2,
    gen(R) {
      const len = R.pick([4, 5]);
      const start = R.int(51, 100 - len);
      const patterns = len === 4 ? [[1, 3], [0, 2], [1, 2]] : [[2, 4], [1, 3], [0, 3]];
      const pat = R.pick(patterns);
      const i1 = pat[0], i2 = pat[1];
      const items = [];
      for (let i = 0; i < len; i++) {
        if (i === i1) items.push({ value: '㉠' });
        else if (i === i2) items.push({ value: '㉡' });
        else items.push({ value: start + i });
      }
      const v1 = start + i1, v2 = start + i2;
      const correct = '$' + v1 + '$, $' + v2 + '$';
      const wrongs = [
        '$' + v2 + '$, $' + v1 + '$',
        '$' + (v1 - 1) + '$, $' + (v2 - 1) + '$',
        '$' + (v1 + 1) + '$, $' + (v2 + 1) + '$',
        '$' + v1 + '$, $' + (v2 + 1) + '$',
        '$' + (v1 - 1) + '$, $' + v2 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수의 순서에 맞게 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumberDiagramE08H', input: { mode: 'beadChain', shape: 'rect', items: items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + start + '$부터 $1$씩 커지는 수의 순서이므로 ㉠은 $' + v1 + '$, ㉡은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 10a: 징검다리 수의 순서 알아보기 [18]
  T.push({
    id: 'w10611',
    name: '징검다리 수의 순서 알아보기',
    pages: [18],
    level: 3,
    gen(R) {
      const start = R.int(50, 70);
      const p1 = R.pick([8, 9, 10]);
      const p2 = R.pick([14, 15, 16]);
      const p3 = R.pick([20, 21, 22]);
      const p4 = R.pick([26, 28, 30]);
      const emptySet = new Set([4, 13, 19, 25, 27].filter(x => x !== p1 && x !== p2 && x !== p3 && x !== p4));

      const lens = [7, 5, 7, 5, 7];
      const rows = [];
      let cur = 0;
      for (let r = 0; r < lens.length; r++) {
        const row = [];
        for (let c = 0; c < lens[r]; c++) {
          if (cur === p1) row.push('㉠');
          else if (cur === p2) row.push('㉡');
          else if (cur === p3) row.push('㉢');
          else if (cur === p4) row.push('㉣');
          else if (emptySet.has(cur)) row.push('');
          else row.push(start + cur);
          cur++;
        }
        rows.push(row);
      }
      const a = start + p1, b = start + p2, c = start + p3, d = start + p4;
      const correct = '$' + a + '$, $' + b + '$, $' + c + '$, $' + d + '$';
      const wrongs = [
        '$' + (a - 1) + '$, $' + b + '$, $' + c + '$, $' + d + '$',
        '$' + a + '$, $' + (b + 1) + '$, $' + c + '$, $' + d + '$',
        '$' + a + '$, $' + b + '$, $' + (c - 1) + '$, $' + d + '$',
        '$' + a + '$, $' + b + '$, $' + c + '$, $' + (d - 1) + '$',
        '$' + (a + 1) + '$, $' + (b - 1) + '$, $' + c + '$, $' + d + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '징검다리에 적힌 수의 순서를 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumberPathE17H', input: { mode: 'steppingStones', rows: rows } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + start + '$부터 순서대로 이어지므로 ㉠은 $' + a + '$, ㉡은 $' + b + '$, ㉢은 $' + c + '$, ㉣은 $' + d + '$이다.'
      };
    }
  });

  // 묶음 10b: 쌓은 상자에서 수의 순서 알아보기 [19]
  T.push({
    id: 'w10612',
    name: '쌓은 상자에서 수의 순서 알아보기',
    pages: [19],
    level: 3,
    gen(R) {
      const start = R.int(51, 86);
      const midPats = [[4, 5], [4, 6], [5, 6], [3, 5]];
      const botPats = [[9, 10, 13], [9, 11, 13], [10, 11, 14], [8, 10, 13]];
      const mp = R.pick(midPats), bp = R.pick(botPats);
      const idxs = [mp[0], mp[1], bp[0], bp[1], bp[2]];
      const syms = ['㉠', '㉡', '㉢', '㉣', '㉤'];

      const cells = [];
      for (let i = 0; i < 15; i++) {
        const at = idxs.indexOf(i);
        cells.push(at >= 0 ? syms[at] : start + i);
      }
      const vals = idxs.map(i => start + i);
      const fmt = arr => arr.map(v => '$' + v + '$').join(', ');
      const correct = fmt(vals);
      const wrongs = [
        fmt([vals[0] + 1, vals[1], vals[2], vals[3], vals[4]]),
        fmt([vals[0], vals[1] + 1, vals[2], vals[3], vals[4]]),
        fmt([vals[0], vals[1], vals[2] - 1, vals[3], vals[4]]),
        fmt([vals[0], vals[1], vals[2], vals[3] + 1, vals[4]]),
        fmt([vals[0], vals[1], vals[2], vals[3], vals[4] - 1])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '쌓은 상자에 순서대로 번호를 붙였습니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBoxPyramidw106', input: { cells: cells } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '위층 왼쪽 $' + start + '$부터 오른쪽으로 $1$씩 커지므로 차례로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 11: 수 타일의 규칙에 따라 알맞은 자리 찾기 [20, 21]
  T.push({
    id: 'w10613',
    name: '수 타일의 규칙에 따라 알맞은 자리 찾기',
    pages: [20, 21],
    level: 4,
    gen(R) {
      const base = R.pick([51, 61, 71, 81]);
      const fixed = new Set([0, 4, 5, 9, 10, 14, 15, 19]);
      const exOff = R.pick([1, 2, 3]);
      fixed.add(exOff);

      const candidates = [];
      for (let i = 0; i < 20; i++) {
        if (!fixed.has(i)) candidates.push(i);
      }
      const skip = R.sample(candidates, 2);
      const skipSet = new Set(skip);
      const labeled = candidates.filter(x => !skipSet.has(x));
      const kor = ['가', '나', '다', '라', '마', '바', '사', '아', '자'];

      const tiles = [];
      const posToKor = {};
      let ki = 0;
      for (let i = 0; i < 20; i++) {
        if (fixed.has(i)) tiles.push(base + i);
        else if (skipSet.has(i)) tiles.push('');
        else {
          posToKor[i] = kor[ki];
          tiles.push(kor[ki]);
          ki++;
        }
      }

      const picked = R.sample(labeled, 3).sort((a, b) => a - b);
      const targets = picked.map(p => base + p);
      const ansKor = picked.map(p => posToKor[p]);
      const restKor = kor.filter(k => ansKor.indexOf(k) < 0);

      const correct = ansKor.join(', ');
      const wrongs = [
        [ansKor[1], ansKor[0], ansKor[2]].join(', '),
        [ansKor[0], ansKor[2], ansKor[1]].join(', '),
        [restKor[0], ansKor[1], ansKor[2]].join(', '),
        [ansKor[0], restKor[1], ansKor[2]].join(', '),
        [ansKor[0], ansKor[1], restKor[2]].join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '아래 수 타일의 규칙을 보고 $' + targets[0] + '$, $' + targets[1] + '$, $' + targets[2] + '$' + H.josa(targets[2], '이가') + ' 들어갈 자리의 기호를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawArchTilesw106', input: { targets: targets, tiles: tiles } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + base + '$부터 수의 순서대로 $1$씩 커지므로 $' + targets[0] + '$, $' + targets[1] + '$, $' + targets[2] + '$의 자리는 차례로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 12a: 십의 자리 숫자가 같은 두 수 모형 세어 작은 수 찾기 [22]
  T.push({
    id: 'w10614',
    name: '십의 자리 숫자가 같은 두 수 모형 비교하기',
    pages: [22],
    level: 3,
    gen(R) {
      const tens = R.int(5, 8);
      const pair = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const o1 = pair[0], o2 = pair[1];
      const a = tens * 10 + o1, b = tens * 10 + o2;
      const mn = Math.min(a, b), mx = Math.max(a, b);
      const a2 = o1 === 9 ? a - 1 : a + 1;

      const correct = '$' + a + '$, $' + b + '$, $' + mn + '$';
      const wrongs = [
        '$' + a + '$, $' + b + '$, $' + mx + '$',
        '$' + b + '$, $' + a + '$, $' + mn + '$',
        '$' + b + '$, $' + a + '$, $' + mx + '$',
        '$' + a2 + '$, $' + b + '$, $' + Math.min(a2, b) + '$',
        '$' + (tens - 1) * 10 + o1 + '$, $' + b + '$, $' + ((tens - 1) * 10 + o1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수 모형을 세어 ㉠, ㉡에 알맞은 수와 두 수 중 더 작은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBlocksAndCompareE17H',
          input: { mode: 'twoBlocks', left: { tens: tens, ones: o1, label: '㉠' }, right: { tens: tens, ones: o2, label: '㉡' } }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + a + '$, ㉡은 $' + b + '$이고, 두 수 중 더 작은 수는 $' + mn + '$이다.'
      };
    }
  });

  // 묶음 12b: 십의 자리 숫자가 같은 두 묶음 그림 세어 큰 수 찾기 [23]
  T.push({
    id: 'w10615',
    name: '십의 자리 숫자가 같은 두 묶음 그림 비교하기',
    pages: [23],
    level: 3,
    gen(R) {
      const item = R.pick(['딸기', '사과', '귤']);
      const tens = R.int(5, 8);
      const pair = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const o1 = pair[0], o2 = pair[1];
      const a = tens * 10 + o1, b = tens * 10 + o2;
      const mn = Math.min(a, b), mx = Math.max(a, b);
      const b2 = o2 === 9 ? b - 1 : b + 1;

      const correct = '$' + a + '$, $' + b + '$, $' + mx + '$';
      const wrongs = [
        '$' + a + '$, $' + b + '$, $' + mn + '$',
        '$' + b + '$, $' + a + '$, $' + mx + '$',
        '$' + b + '$, $' + a + '$, $' + mn + '$',
        '$' + a + '$, $' + b2 + '$, $' + Math.max(a, b2) + '$',
        '$' + ((tens + 1) * 10 + o1) + '$, $' + b + '$, $' + ((tens + 1) * 10 + o1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: item + '의 수를 세어 ㉠, ㉡에 알맞은 수와 두 수 중 더 큰 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTwoItemCountBoxesw106', input: { dir: 'rows', item: item, left: a, right: b, showLabels: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + a + '$, ㉡은 $' + b + '$이고, 두 수 중 더 큰 수는 $' + mx + '$이다.'
      };
    }
  });

  // 묶음 13: 십의 자리 숫자가 다른 두 수 모형 세어 큰 수 찾기 [24]
  T.push({
    id: 'w10616',
    name: '십의 자리 숫자가 다른 두 수 모형 비교하기',
    pages: [24],
    level: 2,
    gen(R) {
      const tPair = R.sample([5, 6, 7, 8], 2);
      const t1 = tPair[0], t2 = tPair[1];
      const o1 = R.int(1, 9), o2 = R.int(1, 9);
      const a = t1 * 10 + o1, b = t2 * 10 + o2;
      const mn = Math.min(a, b), mx = Math.max(a, b);
      const a2 = o1 === 9 ? a - 1 : a + 1;

      const correct = '$' + a + '$, $' + b + '$, $' + mx + '$';
      const wrongs = [
        '$' + a + '$, $' + b + '$, $' + mn + '$',
        '$' + b + '$, $' + a + '$, $' + mx + '$',
        '$' + b + '$, $' + a + '$, $' + mn + '$',
        '$' + a2 + '$, $' + b + '$, $' + Math.max(a2, b) + '$',
        '$' + a + '$, $' + (t2 * 10 + (o2 === 9 ? 8 : o2 + 1)) + '$, $' + mn + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수 모형을 세어 ㉠, ㉡에 알맞은 수와 두 수 중 더 큰 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBlocksAndCompareE17H',
          input: { mode: 'twoBlocks', left: { tens: t1, ones: o1, label: '㉠' }, right: { tens: t2, ones: o2, label: '㉡' } }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + a + '$, ㉡은 $' + b + '$이고, 십의 자리 숫자를 비교하면 더 큰 수는 $' + mx + '$이다.'
      };
    }
  });

  // 묶음 14: 그림을 세어 부등호로 두 수의 크기 비교하기 [25]
  T.push({
    id: 'w10617',
    name: '그림을 세어 두 수의 크기 비교하기',
    pages: [25],
    level: 3,
    gen(R) {
      const item = R.pick(['달걀', '밤', '귤', '사과']);
      let a = R.int(5, 8) * 10 + R.int(1, 9);
      let b = R.int(5, 8) * 10 + R.int(1, 9);
      while (a === b) b = R.int(5, 8) * 10 + R.int(1, 9);

      let correct, wrongs;
      if (a < b) {
        correct = '$' + a + ' < ' + b + '$';
        wrongs = [
          '$' + a + ' > ' + b + '$',
          '$' + a + ' = ' + b + '$',
          '$' + b + ' < ' + a + '$',
          '$' + (a - 1) + ' > ' + b + '$',
          '$' + a + ' > ' + (b + 1) + '$'
        ];
      } else {
        correct = '$' + a + ' > ' + b + '$';
        wrongs = [
          '$' + a + ' < ' + b + '$',
          '$' + a + ' = ' + b + '$',
          '$' + b + ' > ' + a + '$',
          '$' + (a + 1) + ' < ' + b + '$',
          '$' + a + ' < ' + (b - 1) + '$'
        ];
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림의 ' + item + ' 수를 각각 세어 보고, 두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: { tool: 'drawTwoItemCountBoxesw106', input: { dir: 'cols', item: item, left: a, right: b, showLabels: false } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '왼쪽은 $' + a + '$개, 오른쪽은 $' + b + '$개이므로 바르게 비교한 식은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 15: 부등호를 사용하여 두 수의 크기 비교하기 [26, 27]
  T.push({
    id: 'w10618',
    name: '두 자리 수의 크기 비교하기',
    pages: [26, 27],
    level: 2,
    gen(R) {
      let a, b;
      if (R.int(0, 1) === 0) {
        const tp = R.sample([5, 6, 7, 8, 9], 2);
        a = tp[0] * 10;
        b = tp[1] * 10;
      } else {
        a = R.int(51, 99);
        b = R.int(51, 99);
        while (a === b) b = R.int(51, 99);
      }
      const op = a > b ? '>' : '<';
      const badOp = a > b ? '<' : '>';
      const correct = '$' + a + ' ' + op + ' ' + b + '$';
      const wrongs = [
        '$' + a + ' ' + badOp + ' ' + b + '$',
        '$' + a + ' = ' + b + '$',
        '$' + b + ' ' + op + ' ' + a + '$',
        '$' + b + ' = ' + a + '$',
        a > b ? '$' + (a + 1) + ' < ' + b + '$' : '$' + (a - 1) + ' > ' + b + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: { tool: 'drawKidsAndCardsE17H', input: { mode: 'compareBox', exprs: [a + ' ○ ' + b] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$' + H.josa(a, '과와') + ' $' + b + '$의 크기를 비교하면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 16a: 세 친구가 말한 수의 크기 비교하기 [28, 30]
  T.push({
    id: 'w10619',
    name: '세 친구가 말한 수의 크기 비교하기',
    pages: [28, 30],
    level: 2,
    gen(R) {
      const names = R.sample(KIDS, 3);
      const pool = [];
      for (let i = 51; i <= 99; i++) pool.push(i);
      const vals = R.sample(pool, 3);
      const idx = [0, 1, 2].sort((x, y) => vals[y] - vals[x]);
      const best = idx[0], mid = idx[1], low = idx[2];

      const correct = names[best] + ', $' + vals[best] + '$';
      const wrongs = [
        names[mid] + ', $' + vals[mid] + '$',
        names[low] + ', $' + vals[low] + '$',
        names[mid] + ', $' + vals[best] + '$',
        names[best] + ', $' + vals[mid] + '$',
        names[low] + ', $' + vals[best] + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '가장 큰 수를 말한 친구와 그 수를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSceneAndPathE18H',
          input: {
            mode: 'kidsSpeech',
            kids: [
              { name: names[0], text: String(vals[0]) },
              { name: names[1], text: String(vals[1]) },
              { name: names[2], text: String(vals[2]) }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '세 수 중 가장 큰 수는 $' + vals[best] + '$이므로 가장 큰 수를 말한 친구는 ' + names[best] + '이다.'
      };
    }
  });

  // 묶음 16b: 세 수의 크기를 비교하여 가장 작은 수 찾기 [29, 31]
  T.push({
    id: 'w10620',
    name: '세 수 중 가장 작은 수 찾기',
    pages: [29, 31],
    level: 2,
    gen(R) {
      let vals;
      const mode = R.int(0, 2);
      if (mode === 0) {
        const t = R.int(5, 9);
        vals = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).map(o => t * 10 + o);
      } else if (mode === 1) {
        const o = R.int(1, 9);
        vals = R.sample([5, 6, 7, 8, 9], 3).map(t => t * 10 + o);
      } else {
        const pool = [];
        for (let i = 51; i <= 99; i++) pool.push(i);
        vals = R.sample(pool, 3);
      }
      const mn = Math.min(vals[0], vals[1], vals[2]);
      return {
        question: '상자 안의 세 수 중에서 가장 작은 수를 찾아 구하세요.',
        figure: {
          tool: 'drawCardLayoutE09H',
          input: { mode: 'textBox', lines: [vals[0] + '     ' + vals[1] + '     ' + vals[2]] }
        },
        answer: mn,
        solution: '$' + vals[0] + '$, $' + vals[1] + '$, $' + vals[2] + '$ 중에서 가장 작은 수는 $' + mn + '$이다.'
      };
    }
  });

  // 묶음 17: 표를 보고 가장 큰 수 찾기 [32, 33]
  T.push({
    id: 'w10621',
    name: '기록표를 보고 가장 큰 수 찾기',
    pages: [32, 33],
    level: 3,
    gen(R) {
      const names = R.sample(KIDS, 4);
      const pool = [];
      for (let i = 51; i <= 99; i++) pool.push(i);
      const vals = R.sample(pool, 4);
      const idx = [0, 1, 2, 3].sort((x, y) => vals[y] - vals[x]);
      const b0 = idx[0], b1 = idx[1], b2 = idx[2], b3 = idx[3];

      const correct = names[b0] + ', $' + vals[b0] + '$번';
      const wrongs = [
        names[b1] + ', $' + vals[b1] + '$번',
        names[b2] + ', $' + vals[b2] + '$번',
        names[b3] + ', $' + vals[b3] + '$번',
        names[b1] + ', $' + vals[b0] + '$번',
        names[b0] + ', $' + vals[b1] + '$번'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음은 줄넘기 횟수를 나타낸 기록표입니다. 줄넘기를 가장 많이 한 학생에게 상을 주려고 할 때, 상을 받을 학생과 줄넘기 횟수를 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawNumberDiagramE08H', input: { mode: 'table', headers: names, rows: [vals] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '네 수 중 가장 큰 수는 $' + vals[b0] + '$이므로 상을 받을 학생은 ' + names[b0] + '이다.'
      };
    }
  });

  // 묶음 18: 둘씩 짝을 지어 짝수와 홀수 알아보기 [34, 35]
  T.push({
    id: 'w10622',
    name: '둘씩 짝을 지어 짝수와 홀수 알아보기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const n = R.int(5, 14);
      const useCups = R.int(0, 1) === 0;
      let figure, itemName;
      if (useCups) {
        const col = R.pick(['파랑', '초록', '노랑', '분홍', '주황']);
        itemName = '컵';
        figure = { tool: 'drawObjectCountE18H', input: { mode: 'cups', count: n, color: col, cols: Math.ceil(n / 2) } };
      } else {
        itemName = R.pick(['막대사탕', '사과', '방울']);
        figure = { tool: 'drawPairableItemsw106', input: { item: itemName, count: n } };
      }
      const p = n % 2 === 0 ? '짝수' : '홀수';
      const op = n % 2 === 0 ? '홀수' : '짝수';

      const correct = '$' + n + '$개, ' + p;
      const wrongs = [
        '$' + n + '$개, ' + op,
        '$' + (n - 1) + '$개, ' + op,
        '$' + (n + 1) + '$개, ' + op,
        '$' + (n + 1) + '$개, ' + p,
        '$' + (n - 1) + '$개, ' + p
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림의 ' + itemName + H.josa(itemName, '을를') + ' 둘씩 짝 지어 보고, 전체 개수와 짝수·홀수를 바르게 짝 지은 것을 고르세요.',
        figure: figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: itemName + '의 수는 $' + n + '$개이며, 둘씩 짝을 지었을 때 ' + (n % 2 === 0 ? '남는 것이 없으므로 짝수이다.' : '$1$개가 남으므로 홀수이다.')
      };
    }
  });

  // 묶음 19: 짝수 또는 홀수를 따라 길 찾기 [36, 37]
  T.push({
    id: 'w10623',
    name: '짝수 또는 홀수를 따라 길 찾기',
    pages: [36, 37],
    level: 2,
    gen(R) {
      const pair = R.pick([
        { animal: '토끼', goal: '당근' },
        { animal: '원숭이', goal: '바나나' }
      ]);
      const wantEven = R.int(0, 1) === 0;
      const word = wantEven ? '짝수' : '홀수';
      const ranges = [[2, 11], [12, 21], [22, 33]];
      const stages = [];
      const ans = [];
      const bad = [];

      for (let s = 0; s < 3; s++) {
        const lo = ranges[s][0], hi = ranges[s][1];
        const goodPool = [], badPool = [];
        for (let v = lo; v <= hi; v++) {
          if ((v % 2 === 0) === wantEven) goodPool.push(v);
          else badPool.push(v);
        }
        const g = R.pick(goodPool);
        const bCount = s === 2 && R.int(0, 1) === 0 ? 2 : 1;
        const bs = R.sample(badPool, bCount);
        ans.push(g);
        bad.push(bs[0]);
        stages.push(R.shuffle([g].concat(bs)));
      }

      const fmt = arr => '$' + arr[0] + '$, $' + arr[1] + '$, $' + arr[2] + '$';
      const correct = fmt(ans);
      const wrongs = [
        fmt([bad[0], ans[1], ans[2]]),
        fmt([ans[0], bad[1], ans[2]]),
        fmt([ans[0], ans[1], bad[2]]),
        fmt([bad[0], bad[1], ans[2]]),
        fmt([bad[0], bad[1], bad[2]])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: pair.animal + H.josa(pair.animal, '이가') + ' ' + word + '만 따라 ' + pair.goal + H.josa(pair.goal, '이가') + ' 있는 곳으로 가려고 합니다. 지나가는 수를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawSceneAndPathE18H', input: { mode: 'animalMaze', animal: pair.animal, goal: pair.goal, stages: stages } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '각 갈림길에서 ' + word + '만 차례로 고르면 ' + correct + '이다.'
      };
    }
  });
T.push({
    id: 'w10624',
    name: '나무 그림에서 잘못 쓰인 짝수와 홀수 찾기',
    pages: [38],
    level: 4,
    gen(R) {
      const start = R.pick([11, 21, 31]);
      const end = start + 19;
      const evens = [], odds = [];
      for (let v = start; v <= end; v++) {
        if (v % 2 === 0) evens.push(v);
        else odds.push(v);
      }
      const ie = R.int(0, 9), io = R.int(0, 9);
      const badE = evens[ie], badO = odds[io];
      evens[ie] = badO;
      odds[io] = badE;

      const mn = Math.min(badE, badO), mx = Math.max(badE, badO);
      const otherE = evens[(ie + 1) % 10], otherO = odds[(io + 1) % 10];
      const otherE2 = evens[(ie + 2) % 10];

      const correct = '$' + mn + '$, $' + mx + '$';
      const wrongs = [
        '$' + mx + '$, $' + mn + '$',
        '$' + Math.min(badE, otherO) + '$, $' + Math.max(badE, otherO) + '$',
        '$' + Math.min(otherE, badO) + '$, $' + Math.max(otherE, badO) + '$',
        '$' + Math.min(otherE, otherO) + '$, $' + Math.max(otherE, otherO) + '$',
        '$' + Math.min(otherE2, badO) + '$, $' + Math.max(otherE2, badO) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '$' + start + '$부터 $' + end + '$까지의 수를 짝수는 빨간 열매에, 홀수는 초록 열매에 써넣은 것입니다. 잘못 써넣은 두 수를 찾아 작은 수부터 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawOddEvenTreew106', input: { leftNums: R.shuffle(evens), rightNums: R.shuffle(odds) } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '빨간 열매에 홀수인 $' + badO + '$' + H.josa(badO, '이가') + ', 초록 열매에 짝수인 $' + badE + '$' + H.josa(badE, '이가') + ' 잘못 쓰여 있으므로 작은 수부터 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 21: 꽃밭 그림에서 잘못 쓰인 짝수와 홀수 찾기 [39]
  T.push({
    id: 'w10625',
    name: '꽃밭 그림에서 잘못 쓰인 짝수와 홀수 찾기',
    pages: [39],
    level: 3,
    gen(R) {
      const start = R.pick([11, 21, 31, 41]);
      const end = start + 9;
      const evens = [], odds = [];
      for (let v = start; v <= end; v++) {
        if (v % 2 === 0) evens.push(v);
        else odds.push(v);
      }
      const ie = R.int(0, 4), io = R.int(0, 4);
      const badE = evens[ie], badO = odds[io];
      evens[ie] = badO;
      odds[io] = badE;

      const mn = Math.min(badE, badO), mx = Math.max(badE, badO);
      const otherE = evens[(ie + 1) % 5], otherO = odds[(io + 1) % 5];
      const otherE2 = evens[(ie + 2) % 5];

      const correct = '$' + mn + '$, $' + mx + '$';
      const wrongs = [
        '$' + mx + '$, $' + mn + '$',
        '$' + Math.min(badE, otherO) + '$, $' + Math.max(badE, otherO) + '$',
        '$' + Math.min(otherE, badO) + '$, $' + Math.max(otherE, badO) + '$',
        '$' + Math.min(otherE, otherO) + '$, $' + Math.max(otherE, otherO) + '$',
        '$' + Math.min(otherE2, badO) + '$, $' + Math.max(otherE2, badO) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '$' + start + '$부터 $' + end + '$까지의 수를 짝수는 분홍 꽃에, 홀수는 노란 꽃에 써넣은 것입니다. 잘못 써넣은 두 수를 찾아 작은 수부터 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawOddEvenFlowersw106', input: { leftNums: R.shuffle(evens), rightNums: R.shuffle(odds) } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '분홍 꽃에 홀수인 $' + badO + '$' + H.josa(badO, '이가') + ', 노란 꽃에 짝수인 $' + badE + '$' + H.josa(badE, '이가') + ' 잘못 쓰여 있으므로 작은 수부터 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 22: 짝수가 아닌 수 또는 홀수가 아닌 수 찾기 [40, 41]
  T.push({
    id: 'w10626',
    name: '짝수가 아닌 수 또는 홀수가 아닌 수 찾기',
    pages: [40, 41],
    level: 2,
    gen(R) {
      const askNotEven = R.int(0, 1) === 0;
      const evens = [], odds = [];
      for (let v = 11; v <= 50; v++) {
        if (v % 2 === 0) evens.push(v);
        else odds.push(v);
      }
      let target, rest;
      if (askNotEven) {
        target = R.pick(odds);
        rest = R.sample(evens, 5);
      } else {
        target = R.pick(evens);
        rest = R.sample(odds, 5);
      }
      const correct = '$' + target + '$';
      const wrongs = rest.map(x => '$' + x + '$');
      const ch = H.choices(R, correct, wrongs);
      const qWord = askNotEven ? '짝수' : '홀수';
      const ansWord = askNotEven ? '홀수' : '짝수';
      return {
        question: '다음 중에서 ' + qWord + '가 아닌 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + target + '$' + H.josa(target, '은는') + ' 일의 자리 숫자가 $' + (target % 10) + '$이므로 ' + ansWord + '이다.'
      };
    }
  });

  // 묶음 23a: 교실 그림을 보고 학생 수와 책상 수의 짝수·홀수 알아보기 [42]
  T.push({
    id: 'w10627',
    name: '학생 수와 책상 수의 짝수·홀수 알아보기',
    pages: [42],
    level: 4,
    gen(R) {
      const rows = R.int(2, 4);
      const pairCols = R.int(2, 4);
      const extraDesk = rows === 4 ? 0 : R.int(0, 1);
      const totalDesks = rows * pairCols * 2 + extraDesk;
      const emptyDesks = R.int(0, Math.min(3, totalDesks - 6));
      const students = totalDesks - emptyDesks;

      const sp = students % 2 === 0 ? '짝수' : '홀수';
      const so = students % 2 === 0 ? '홀수' : '짝수';
      const dp = totalDesks % 2 === 0 ? '짝수' : '홀수';
      const do_ = totalDesks % 2 === 0 ? '홀수' : '짝수';

      const correct = '$' + students + '$명, ' + sp + ', ' + dp;
      const altN = totalDesks === students ? students - 1 : totalDesks;
      const altP = altN % 2 === 0 ? '짝수' : '홀수';
      const wrongs = [
        '$' + students + '$명, ' + so + ', ' + dp,
        '$' + students + '$명, ' + sp + ', ' + do_,
        '$' + students + '$명, ' + so + ', ' + do_,
        '$' + altN + '$명, ' + altP + ', ' + dp,
        '$' + (students + 1) + '$명, ' + so + ', ' + do_
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '교실 그림을 보고 학생 수(㉠), 학생 수의 짝수·홀수(㉡), 책상 수의 짝수·홀수(㉢)를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawClassroomParityw106', input: { rows: rows, pairCols: pairCols, extraDesk: extraDesk, students: students } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '학생은 $' + students + '$명이므로 ' + sp + '이고, 책상은 $' + totalDesks + '$개이므로 ' + dp + '이다.'
      };
    }
  });

  // 묶음 23b: 전학 오기 전과 후 학생 수의 짝수·홀수 알아보기 [43]
  T.push({
    id: 'w10628',
    name: '전학 오기 전과 후 학생 수의 짝수·홀수 알아보기',
    pages: [43],
    level: 4,
    gen(R) {
      const before = R.int(6, 25);
      const after = before + 1;
      const bp = before % 2 === 0 ? '짝수' : '홀수';
      const bo = before % 2 === 0 ? '홀수' : '짝수';
      const ap = after % 2 === 0 ? '짝수' : '홀수';

      const correct = '$' + before + '$명, ' + bp + ', ' + ap;
      const wrongs = [
        '$' + before + '$명, ' + bo + ', ' + bp,
        '$' + before + '$명, ' + bp + ', ' + bp,
        '$' + before + '$명, ' + bo + ', ' + bo,
        '$' + after + '$명, ' + ap + ', ' + bp,
        '$' + (before - 1) + '$명, ' + bo + ', ' + bp
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '교실 그림을 보고 전학을 오기 전 앉아 있던 학생 수(㉠), 전학 오기 전 학생 수의 짝수·홀수(㉡), 새 친구 $1$명이 전학을 온 후 전체 학생 수의 짝수·홀수(㉢)를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTransferClassw106', input: { beforeStudents: before } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '전학을 오기 전 앉아 있던 학생은 $' + before + '$명이므로 ' + bp + '이고, 새 친구 $1$명이 전학을 온 후에는 $' + after + '$명이 되어 ' + ap + '이다.'
      };
    }
  });

  return {
    unit: 'w106',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w106',e)}}
