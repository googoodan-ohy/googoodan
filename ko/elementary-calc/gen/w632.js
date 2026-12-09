// ---- w632
if(!CALLS['w632']){CALLS['w632']=1;try{
/**
 * drawViewTableChoicew632(input) : 입체도형을 위, 앞, 옆에서 본 모양 표와 보기(단일 도형 또는 짝지은 도형)를 그린다.
 * 필드:
 *   - rows: [{ type: 'cyl'|'cone'|'sphere'|'prism3'|'cuboid', color?: string, cells: [string, string, string] }]
 *   - choices?: [{ label: string, shapes: ('rect'|'tri'|'circle')[] }]
 * 예시: { rows: [{ type:'cyl', color:'노랑', cells:['㉠','',''] }, { type:'sphere', color:'노랑', cells:['','','㉡'] }], choices: [{ label:'①', shapes:['rect','tri'] }] }
 */
function drawViewTableChoicew632(input) {
  const PAL = {
    '빨강': ['#FADBD8', '#E74C3C'],
    '주황': ['#FDEBD0', '#F39C12'],
    '노랑': ['#FCF3CF', '#F1C40F'],
    '초록': ['#D9F0E9', '#176E5C'],
    '파랑': ['#D6EAF8', '#2980B9'],
    '보라': ['#EBDEF0', '#8E44AD'],
    '분홍': ['#FADBD8', '#D98880'],
    '청록': ['#D9F0E9', '#176E5C']
  };
  const getCol = (c) => PAL[c] || PAL['노랑'];
  const rows = input.rows || [];
  const choices = input.choices || [];
  const W = 330;
  const rowH = 52;
  const headH = 38;
  const tblTop = 10;
  const tblH = headH + rows.length * rowH;
  const chRows = choices.length === 3 ? 1 : (choices.length > 0 ? 3 : 0);
  const chH = chRows === 1 ? 66 : (chRows > 0 ? chRows * 52 + 10 : 0);
  const H = tblTop + tblH + (chH ? chH + 14 : 12);

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const x0 = 12, cW = [66, 80, 80, 80];
  const xs = [x0, x0 + cW[0], x0 + cW[0] + cW[1], x0 + cW[0] + cW[1] + cW[2], x0 + cW[0] + cW[1] + cW[2] + cW[3]];

  s += `<rect x="${xs[0]}" y="${tblTop}" width="${xs[4] - xs[0]}" height="${headH}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<rect x="${xs[0]}" y="${tblTop + headH}" width="${xs[4] - xs[0]}" height="${rows.length * rowH}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;

  for (let i = 1; i < 4; i++) {
    s += `<line x1="${xs[i]}" y1="${tblTop}" x2="${xs[i]}" y2="${tblTop + tblH}" stroke="#176E5C" stroke-width="1.2"/>`;
  }
  for (let r = 1; r < rows.length; r++) {
    const y = tblTop + headH + r * rowH;
    s += `<line x1="${xs[0]}" y1="${y}" x2="${xs[4]}" y2="${y}" stroke="#176E5C" stroke-width="1.2"/>`;
  }

  const headers = [['도형'], ['위에서 본', '모양'], ['앞에서 본', '모양'], ['옆에서 본', '모양']];
  for (let i = 0; i < 4; i++) {
    const cx = (xs[i] + xs[i + 1]) / 2;
    const hLines = headers[i];
    if (hLines.length === 1) {
      s += `<text x="${cx}" y="${tblTop + 24}" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${hLines[0]}</text>`;
    } else {
      s += `<text x="${cx}" y="${tblTop + 16}" font-size="13" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${hLines[0]}</text>`;
      s += `<text x="${cx}" y="${tblTop + 32}" font-size="13" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${hLines[1]}</text>`;
    }
  }

  function drawMiniSolid(type, cx, cy, colName) {
    const [fill, stroke] = getCol(colName);
    let g = '';
    if (type === 'cyl') {
      g += `<path d="M ${cx - 14} ${cy - 12} L ${cx - 14} ${cy + 12} A 14 5 0 0 0 ${cx + 14} ${cy + 12} L ${cx + 14} ${cy - 12} Z" fill="${fill}" stroke="#1B3A5B" stroke-width="1.3"/>`;
      g += `<ellipse cx="${cx}" cy="${cy - 12}" rx="14" ry="5" fill="${fill}" stroke="#1B3A5B" stroke-width="1.3"/>`;
      g += `<path d="M ${cx - 14} ${cy + 12} A 14 5 0 0 1 ${cx + 14} ${cy + 12}" fill="none" stroke="#1B3A5B" stroke-width="1.1" stroke-dasharray="2.5,2"/>`;
    } else if (type === 'cone') {
      g += `<path d="M ${cx} ${cy - 16} L ${cx - 15} ${cy + 12} A 15 5 0 0 0 ${cx + 15} ${cy + 12} Z" fill="${fill}" stroke="#1B3A5B" stroke-width="1.3" stroke-linejoin="round"/>`;
      g += `<path d="M ${cx - 15} ${cy + 12} A 15 5 0 0 1 ${cx + 15} ${cy + 12}" fill="none" stroke="#1B3A5B" stroke-width="1.1" stroke-dasharray="2.5,2"/>`;
    } else if (type === 'sphere') {
      g += `<circle cx="${cx}" cy="${cy}" r="16" fill="${fill}" stroke="#1B3A5B" stroke-width="1.3"/>`;
      g += `<path d="M ${cx - 16} ${cy} A 16 5 0 0 0 ${cx + 16} ${cy}" fill="none" stroke="#1B3A5B" stroke-width="1.1"/>`;
      g += `<path d="M ${cx - 16} ${cy} A 16 5 0 0 1 ${cx + 16} ${cy}" fill="none" stroke="#1B3A5B" stroke-width="1.1" stroke-dasharray="2.5,2"/>`;
    }
    return g;
  }

  function draw2D(sh, cx, cy, sz, colName) {
    const [fill] = getCol(colName);
    if (sh === 'rect') {
      return `<rect x="${cx - sz * 0.45}" y="${cy - sz * 0.5}" width="${sz * 0.9}" height="${sz}" fill="${fill}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    }
    if (sh === 'tri') {
      return `<polygon points="${cx},${cy - sz * 0.52} ${cx - sz * 0.52},${cy + sz * 0.48} ${cx + sz * 0.52},${cy + sz * 0.48}" fill="${fill}" stroke="#1B3A5B" stroke-width="1.4" stroke-linejoin="round"/>`;
    }
    if (sh === 'circle') {
      return `<circle cx="${cx}" cy="${cy}" r="${sz * 0.48}" fill="${fill}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    }
    return '';
  }

  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    const cy = tblTop + headH + r * rowH + rowH / 2;
    const cx0 = (xs[0] + xs[1]) / 2;
    s += drawMiniSolid(row.type, cx0, cy, row.color);
    const cells = row.cells || ['', '', ''];
    for (let c = 0; c < 3; c++) {
      const cx = (xs[c + 1] + xs[c + 2]) / 2;
      const val = cells[c] || '';
      if (val === 'rect' || val === 'tri' || val === 'circle') {
        s += draw2D(val, cx, cy, 28, row.color);
      } else if (val) {
        s += `<text x="${cx}" y="${cy + 6}" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${val}</text>`;
      }
    }
  }

  if (choices.length > 0) {
    const baseY = tblTop + tblH + 16;
    const colName = (rows[0] && rows[0].color) || '노랑';
    if (choices.length === 3) {
      for (let i = 0; i < 3; i++) {
        const ch = choices[i];
        const bx = 24 + i * 102;
        const by = baseY;
        s += `<text x="${bx}" y="${by + 16}" font-size="15" font-weight="bold" fill="#1B3A5B">${ch.label}</text>`;
        s += draw2D(ch.shapes[0], bx + 38, by + 28, 36, colName);
      }
    } else {
      for (let i = 0; i < choices.length; i++) {
        const ch = choices[i];
        const col = i % 2;
        const row = Math.floor(i / 2);
        const bx = col === 0 ? 18 : 178;
        const by = baseY + row * 50;
        s += `<text x="${bx}" y="${by + 18}" font-size="15" font-weight="bold" fill="#1B3A5B">${ch.label}</text>`;
        if (ch.shapes.length === 1) {
          s += draw2D(ch.shapes[0], bx + 42, by + 24, 32, colName);
        } else {
          s += draw2D(ch.shapes[0], bx + 36, by + 24, 30, colName);
          s += `<text x="${bx + 59}" y="${by + 38}" font-size="15" font-weight="bold" fill="#1B3A5B">,</text>`;
          s += draw2D(ch.shapes[1], bx + 84, by + 24, 30, colName);
        }
      }
    }
  }

  s += `</svg>`;
  return s;
}

/**
 * drawRotateChoicesw632(input) : 목표 회전 입체도형(또는 회전 전 평면도형 1~3개)과 회전축에 붙은 평면도형 보기를 그린다.
 * 필드:
 *   - mode: 'targetAndChoices' | 'threeShapes'
 *   - target?: 'cyl' | 'cone' | 'sphere' | 'frustum'
 *   - color?: string
 *   - choices?: [{ label: string, shape: 'rect'|'rectGap'|'tri'|'semi'|'trap'|'invTri' }]
 *   - shapes?: ('rect'|'tri'|'semi'|'trap')[]
 * 예시: { mode:'targetAndChoices', target:'cyl', color:'파랑', choices:[{label:'①',shape:'rect'},{label:'②',shape:'rectGap'},{label:'③',shape:'tri'},{label:'④',shape:'semi'}] }
 */
function drawRotateChoicesw632(input) {
  const PAL = {
    '파랑': '#AEDDCF',
    '초록': '#D9F0E9',
    '노랑': '#FCF3CF',
    '분홍': '#FADBD8',
    '보라': '#EBDEF0',
    '주황': '#FDEBD0'
  };
  const fill = PAL[input.color] || '#AEDDCF';

  function drawAxisShape(sh, ax, ay) {
    let g = '';
    g += `<line x1="${ax}" y1="${ay - 30}" x2="${ax}" y2="${ay + 30}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    g += `<path d="M ${ax - 6} ${ay - 22} A 8 4 0 1 1 ${ax + 6} ${ay - 22}" fill="none" stroke="#ED764B" stroke-width="1.4"/>`;
    g += `<polygon points="${ax + 7},${ay - 22} ${ax + 3},${ay - 25} ${ax + 4},${ay - 19}" fill="#ED764B"/>`;

    if (sh === 'rect') {
      g += `<rect x="${ax - 22}" y="${ay - 14}" width="22" height="32" fill="${fill}" stroke="#176E5C" stroke-width="1.4"/>`;
    } else if (sh === 'rectGap') {
      g += `<rect x="${ax - 28}" y="${ay - 14}" width="20" height="32" fill="${fill}" stroke="#176E5C" stroke-width="1.4"/>`;
    } else if (sh === 'tri') {
      g += `<polygon points="${ax},${ay - 15} ${ax - 22},${ay + 18} ${ax},${ay + 18}" fill="${fill}" stroke="#176E5C" stroke-width="1.4" stroke-linejoin="round"/>`;
    } else if (sh === 'invTri') {
      g += `<polygon points="${ax - 22},${ay - 14} ${ax},${ay - 14} ${ax},${ay + 18}" fill="${fill}" stroke="#176E5C" stroke-width="1.4" stroke-linejoin="round"/>`;
    } else if (sh === 'semi') {
      g += `<path d="M ${ax} ${ay - 16} A 16 16 0 0 0 ${ax} ${ay + 16} Z" fill="${fill}" stroke="#176E5C" stroke-width="1.4"/>`;
    } else if (sh === 'trap') {
      g += `<polygon points="${ax - 13},${ay - 14} ${ax},${ay - 14} ${ax},${ay + 18} ${ax - 22},${ay + 18}" fill="${fill}" stroke="#176E5C" stroke-width="1.4" stroke-linejoin="round"/>`;
    }
    return g;
  }

  if (input.mode === 'threeShapes') {
    const shapes = input.shapes || ['rect', 'semi', 'tri'];
    const W = 320, H = 96;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const labels = ['(1)', '(2)', '(3)'];
    for (let i = 0; i < shapes.length; i++) {
      const bx = 55 + i * 105;
      s += `<text x="${bx - 36}" y="24" font-size="15" font-weight="bold" fill="#1B3A5B">${labels[i] || ''}</text>`;
      s += drawAxisShape(shapes[i], bx + 8, 52);
    }
    s += `</svg>`;
    return s;
  }

  const choices = input.choices || [];
  const rows = Math.ceil(choices.length / 2);
  const W = 300;
  const topH = 74;
  const H = topH + rows * 70 + 8;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const cx = W / 2, cy = 38;
  const t = input.target || 'cyl';
  if (t === 'cyl') {
    s += `<path d="M ${cx - 22} ${cy - 16} L ${cx - 22} ${cy + 18} A 22 7 0 0 0 ${cx + 22} ${cy + 18} L ${cx + 22} ${cy - 16} Z" fill="${fill}" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<ellipse cx="${cx}" cy="${cy - 16}" rx="22" ry="7" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<path d="M ${cx - 22} ${cy + 18} A 22 7 0 0 1 ${cx + 22} ${cy + 18}" fill="none" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  } else if (t === 'cone') {
    s += `<path d="M ${cx} ${cy - 22} L ${cx - 22} ${cy + 18} A 22 7 0 0 0 ${cx + 22} ${cy + 18} Z" fill="${fill}" stroke="#176E5C" stroke-width="1.5" stroke-linejoin="round"/>`;
    s += `<path d="M ${cx - 22} ${cy + 18} A 22 7 0 0 1 ${cx + 22} ${cy + 18}" fill="none" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  } else if (t === 'sphere') {
    s += `<circle cx="${cx}" cy="${cy}" r="23" fill="${fill}" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<path d="M ${cx - 23} ${cy} A 23 7 0 0 0 ${cx + 23} ${cy}" fill="none" stroke="#176E5C" stroke-width="1.2"/>`;
    s += `<path d="M ${cx - 23} ${cy} A 23 7 0 0 1 ${cx + 23} ${cy}" fill="none" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  } else if (t === 'frustum') {
    s += `<path d="M ${cx - 13} ${cy - 16} L ${cx - 23} ${cy + 18} A 23 7 0 0 0 ${cx + 23} ${cy + 18} L ${cx + 13} ${cy - 16} Z" fill="${fill}" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<ellipse cx="${cx}" cy="${cy - 16}" rx="13" ry="4.5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<path d="M ${cx - 23} ${cy + 18} A 23 7 0 0 1 ${cx + 23} ${cy + 18}" fill="none" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  }

  for (let i = 0; i < choices.length; i++) {
    const ch = choices[i];
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = col === 0 ? 75 : 215;
    const by = topH + row * 70 + 32;
    s += `<text x="${bx - 48}" y="${by - 12}" font-size="15" font-weight="bold" fill="#1B3A5B">${ch.label}</text>`;
    s += drawAxisShape(ch.shape, bx + 6, by);
  }

  s += `</svg>`;
  return s;
}

/**
 * drawCompoundToyw632(input) : 원기둥, 원뿔, 구로 만든 장난감/조형물 모양과 개수 빈칸(선택)을 그린다.
 * 필드:
 *   - preset: 'cylSphereTop'|'cylHSphere'|'tower212'|'train312'|'arch312'|'castle321'|'table323'|'pagoda233'|'tower222'
 *   - showBlanks?: boolean
 * 예시: { preset: 'tower212', showBlanks: true }
 */
function drawCompoundToyw632(input) {
  const preset = input.preset || 'tower212';
  const showBlanks = !!input.showBlanks;
  const W = 280;
  const drawH = 175;
  const H = showBlanks ? drawH + 100 : drawH;

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function cylV(cx, yTop, yBot, rx, ry, fillTop, fillSide) {
    let g = '';
    g += `<path d="M ${cx - rx} ${yTop} L ${cx - rx} ${yBot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${yBot} L ${cx + rx} ${yTop} Z" fill="${fillSide}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    g += `<ellipse cx="${cx}" cy="${yTop}" rx="${rx}" ry="${ry}" fill="${fillTop}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    g += `<path d="M ${cx - rx} ${yBot} A ${rx} ${ry} 0 0 1 ${cx + rx} ${yBot}" fill="none" stroke="#1B3A5B" stroke-width="1.1" stroke-dasharray="3,2"/>`;
    return g;
  }

  function cylH(xLeft, xRight, cy, rx, ry, fillSide, fillRight) {
    let g = '';
    g += `<path d="M ${xLeft} ${cy - ry} L ${xRight} ${cy - ry} A ${rx} ${ry} 0 0 1 ${xRight} ${cy + ry} L ${xLeft} ${cy + ry} A ${rx} ${ry} 0 0 1 ${xLeft} ${cy - ry} Z" fill="${fillSide}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    g += `<path d="M ${xLeft} ${cy - ry} A ${rx} ${ry} 0 0 1 ${xLeft} ${cy + ry}" fill="none" stroke="#1B3A5B" stroke-width="1.1" stroke-dasharray="3,2"/>`;
    g += `<ellipse cx="${xRight}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fillRight}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    return g;
  }

  function coneUp(cx, yApex, yBase, rx, ry, fill) {
    let g = '';
    g += `<path d="M ${cx} ${yApex} L ${cx - rx} ${yBase} A ${rx} ${ry} 0 0 0 ${cx + rx} ${yBase} Z" fill="${fill}" stroke="#1B3A5B" stroke-width="1.4" stroke-linejoin="round"/>`;
    g += `<path d="M ${cx - rx} ${yBase} A ${rx} ${ry} 0 0 1 ${cx + rx} ${yBase}" fill="none" stroke="#1B3A5B" stroke-width="1.1" stroke-dasharray="3,2"/>`;
    return g;
  }

  function coneDown(cx, yBase, yApex, rx, ry, fill) {
    let g = '';
    g += `<path d="M ${cx - rx} ${yBase} L ${cx} ${yApex} L ${cx + rx} ${yBase} Z" fill="${fill}" stroke="#1B3A5B" stroke-width="1.4" stroke-linejoin="round"/>`;
    g += `<ellipse cx="${cx}" cy="${yBase}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    return g;
  }

  function sphere(cx, cy, r, fill) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#1B3A5B" stroke-width="1.4"/>`;
  }

  if (preset === 'cylSphereTop') {
    s += cylV(140, 75, 145, 28, 9, '#FCF3CF', '#F9E79F');
    s += sphere(140, 52, 21, '#AEDDCF');
  } else if (preset === 'cylHSphere') {
    s += cylH(65, 160, 95, 11, 34, '#FADBD8', '#F5B7B1');
    s += sphere(192, 95, 34, '#D6EAF8');
  } else if (preset === 'tower212') {
    s += cylV(140, 112, 152, 54, 11, '#D6EAF8', '#AED6F1');
    s += sphere(102, 92, 19, '#FCF3CF');
    s += cylV(140, 66, 112, 15, 5, '#FCF3CF', '#F9E79F');
    s += sphere(178, 92, 19, '#FADBD8');
    s += coneUp(140, 18, 66, 24, 6, '#FADBD8');
  } else if (preset === 'tower222') {
    s += cylV(140, 114, 152, 56, 11, '#D9F0E9', '#AEDDCF');
    s += sphere(98, 95, 17, '#FCF3CF');
    s += sphere(182, 95, 17, '#FCF3CF');
    s += cylV(140, 68, 114, 16, 5, '#FADBD8', '#F5B7B1');
    s += coneUp(140, 22, 68, 23, 6, '#D6EAF8');
    s += coneUp(98, 52, 78, 13, 4, '#EBDEF0');
  } else if (preset === 'train312') {
    s += sphere(146, 108, 22, '#FADBD8');
    s += cylH(112, 178, 128, 6, 17, '#D9F0E9', '#AEDDCF');
    s += cylV(96, 76, 142, 16, 5, '#D9F0E9', '#AEDDCF');
    s += coneUp(96, 22, 76, 25, 7, '#FADBD8');
    s += cylV(194, 92, 142, 16, 5, '#D9F0E9', '#AEDDCF');
    s += sphere(194, 68, 21, '#EBDEF0');
  } else if (preset === 'arch312') {
    s += cylV(140, 122, 152, 64, 11, '#D6EAF8', '#AED6F1');
    s += sphere(86, 106, 16, '#EBDEF0');
    s += sphere(194, 106, 16, '#FADBD8');
    s += cylV(114, 74, 122, 13, 4, '#FCF3CF', '#F9E79F');
    s += cylV(166, 74, 122, 13, 4, '#FCF3CF', '#F9E79F');
    s += coneUp(140, 24, 74, 52, 9, '#FDEBD0');
  } else if (preset === 'castle321') {
    s += sphere(140, 74, 21, '#D9F0E9');
    s += cylV(140, 96, 150, 34, 8, '#D6EAF8', '#AED6F1');
    s += cylV(88, 92, 148, 16, 5, '#FCF3CF', '#F9E79F');
    s += coneUp(88, 34, 92, 24, 6, '#FADBD8');
    s += cylV(192, 92, 148, 16, 5, '#FCF3CF', '#F9E79F');
    s += coneUp(192, 34, 92, 24, 6, '#EBDEF0');
  } else if (preset === 'table323') {
    s += cylV(104, 86, 152, 14, 4, '#FCF3CF', '#F9E79F');
    s += cylV(176, 86, 152, 14, 4, '#FCF3CF', '#F9E79F');
    s += cylV(140, 62, 88, 66, 11, '#D6EAF8', '#AED6F1');
    s += coneUp(92, 16, 62, 17, 5, '#FCF3CF');
    s += coneUp(188, 16, 62, 17, 5, '#FCF3CF');
    s += sphere(123, 45, 14, '#FADBD8');
    s += sphere(157, 45, 14, '#D9F0E9');
    s += sphere(140, 49, 14, '#EBDEF0');
  } else if (preset === 'pagoda233') {
    s += coneDown(108, 124, 158, 11, 3, '#D6EAF8');
    s += coneDown(172, 124, 158, 11, 3, '#D6EAF8');
    s += cylV(140, 102, 124, 56, 9, '#FDEBD0', '#F8C471');
    s += sphere(106, 86, 12, '#D9F0E9');
    s += sphere(140, 86, 12, '#FADBD8');
    s += sphere(174, 86, 12, '#EBDEF0');
    s += cylV(140, 56, 74, 56, 9, '#D6EAF8', '#AED6F1');
    s += coneUp(140, 16, 56, 44, 8, '#FCF3CF');
  }

  if (showBlanks) {
    const items = [['원기둥', '㉠'], ['원뿔', '㉡'], ['구', '㉢']];
    for (let i = 0; i < 3; i++) {
      const y = drawH + 10 + i * 30;
      s += `<text x="118" y="${y + 17}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="end">${items[i][0]}</text>`;
      s += `<rect x="126" y="${y}" width="26" height="24" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.4"/>`;
      s += `<text x="139" y="${y + 17}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${items[i][1]}</text>`;
      s += `<text x="158" y="${y + 17}" font-size="15" font-weight="bold" fill="#1B3A5B">개</text>`;
    }
  }

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawViewTableChoicew632: function (input) { return drawViewTableChoicew632(input); },
  drawRotateChoicesw632: function (input) { return drawRotateChoicesw632(input); },
  drawCompoundToyw632: function (input) { return drawCompoundToyw632(input); }
};

REGISTER((function (H) {
  // FIXQ: 수식 밖 분수·\, 간격·=$ 꼴 보정 (검증 병렬 B)
  function FIXQ(q) {
    const fx = s => {
      if (typeof s !== 'string') return s;
      s = s.replace(/\\,\\text\{ ?/g, '\\text{ ').replace(/\\,/g, ' ').replace(/\\;/g, ' ').replace(/\\!/g, '');
      s = s.replace(/=\$ (\d*(?:\\frac\{\d+\}\{\d+\})?)/g, '= $1$');
      const p = s.split('$');
      if (p.length % 2 === 1) for (let i = 0; i < p.length; i += 2) p[i] = p[i].replace(/(\d*\\frac\{\d+\}\{\d+\})/g, '$$$1$$');
      return p.join('$');
    };
    q.question = fx(q.question); q.solution = fx(q.solution);
    if (q.choices) q.choices = q.choices.map(fx);
    return q;
  }

  const T = [];
  const COLORS = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];

  // 묶음 1 (문항 1, 단계 1) : 입체도형 그림에서 구(또는 원기둥, 원뿔) 고르기
  T.push({
    id: 'w63201',
    name: '입체도형 보고 알맞은 도형 찾기 (1단계)',
    pages: [1],
    level: 1,
    gen(R) {
      const targetInfo = R.pick([
        { name: '구', type: 'sphere', desc: '공 모양의 입체도형' },
        { name: '원기둥', type: 'cylinder', desc: '서로 평행하고 합동인 두 원이 밑면인 기둥 모양의 입체도형' },
        { name: '원뿔', type: 'cone', desc: '밑면이 원이고 옆면이 굽은 면인 뿔 모양의 입체도형' }
      ]);
      const pool = ['cylinder', 'cone', 'sphere', 'cuboid', 'pyramid4', 'prism3', 'prism5', 'frustumCone'].filter(x => x !== targetInfo.type);
      const others = R.sample(pool, 4);
      const allTypes = R.shuffle([targetInfo.type, ...others]);
      const ansIdx = allTypes.indexOf(targetInfo.type) + 1;
      const colMode = R.pick(['same', 'diff']);
      const baseCol = R.pick(COLORS);
      const labels = ['①', '②', '③', '④', '⑤'];
      const items = allTypes.map((tp, idx) => ({
        label: labels[idx],
        type: tp,
        color: colMode === 'same' ? baseCol : COLORS[(idx + R.int(0, 6)) % COLORS.length]
      }));

      return {
        question: `다음 중 ${targetInfo.name}${H.josa(targetInfo.name, '은는')} 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 3, items }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx,
        solution: `${targetInfo.desc}인 ${targetInfo.name}${H.josa(targetInfo.name, '은는')} ${labels[ansIdx - 1]}이다.`
      };
    }
  });

  // 묶음 2, 12(문항 18) (문항 2, 18, 단계 2) : 가~바 상자에서 구(또는 원기둥, 원뿔) 찾아 기호 고르기
  T.push({
    id: 'w63202',
    name: '상자 속 입체도형에서 구·원뿔·원기둥 찾기 (2단계)',
    pages: [2, 18],
    level: 2,
    gen(R) {
      const targetInfo = R.pick([
        { name: '구', type: 'sphere' },
        { name: '원뿔', type: 'cone' },
        { name: '원기둥', type: 'cylinder' }
      ]);
      const distractors = {
        sphere: ['cuboid', 'cylinder', 'cone', 'pyramid4', 'frustumCone', 'prism3'],
        cone: ['cuboid', 'cylinder', 'sphere', 'pyramid4', 'frustumCone', 'prism5'],
        cylinder: ['cuboid', 'cone', 'sphere', 'pyramid4', 'frustumCone', 'prism6']
      }[targetInfo.type];

      const pickedOthers = R.sample(distractors, 5);
      const list = R.shuffle([targetInfo.type, ...pickedOthers]);
      const korLabels = ['가', '나', '다', '라', '마', '바'];
      const ansChar = korLabels[list.indexOf(targetInfo.type)];
      const color = R.pick(COLORS);
      const lyingIdx = R.int(0, 5);

      const items = list.map((tp, i) => ({
        label: korLabels[i],
        type: tp,
        color,
        lying: i === lyingIdx && (tp === 'cylinder' || tp === 'cone')
      }));

      const ch = H.choices(R, ansChar, korLabels.filter(x => x !== ansChar));
      return {
        question: `${targetInfo.name}${H.josa(targetInfo.name, '을를')} 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 3, boxed: true, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 입체도형 중 ${targetInfo.name}${H.josa(targetInfo.name, '은는')} ${ansChar}이다.`
      };
    }
  });

  // 묶음 3, 20 (문항 3, 4, 34, 35, 단계 2) : 반원을 한 바퀴 돌려 만든 구의 반지름 또는 지름 구하기
  T.push({
    id: 'w63203',
    name: '반원을 돌려 만든 구의 반지름 구하기',
    pages: [3, 4, 34, 35],
    level: 2,
    gen(R) {
      const r = R.int(2, 24);
      const d = r * 2;
      const color = R.pick(COLORS);
      const style = R.int(1, 4);
      const askType = R.pick(['radius', 'radius', 'diam']);

      if (askType === 'radius') {
        if (style === 1) {
          return {
            question: `다음 반원을 지름을 축으로 하여 한 바퀴 돌려 만든 구의 반지름은 몇 $\\text{cm}$인지 구하세요.`,
            figure: {
              tool: 'drawSphereE230H',
              input: { mode: 'rotateSemi', color, diamLabel: `${d} cm`, showResult: false }
            },
            answer: r,
            solution: `반원의 지름이 $${d}\\text{ cm}$이므로 만든 구의 반지름은 $${d} \\div 2 = ${r}(\\text{cm})$이다.`
          };
        } else if (style === 2) {
          return {
            question: `지름이 $${d}\\text{ cm}$인 반원 모양의 종이를 빨대에 붙여서 한 바퀴 돌리면 구 모양이 만들어집니다. 만들어진 구의 반지름은 몇 $\\text{cm}$인지 구하세요.`,
            figure: {
              tool: 'drawSphereE230H',
              input: { mode: 'rotateSemi', color, diamLabel: '', showResult: false }
            },
            answer: r,
            solution: `만들어진 구의 반지름은 반원의 반지름과 같으므로 $${d} \\div 2 = ${r}(\\text{cm})$이다.`
          };
        } else {
          return {
            question: `반원 모양의 종이를 지름을 기준으로 한 바퀴 돌려 구를 만들었습니다. □ 안에 알맞은 수를 쓰세요.`,
            figure: {
              tool: 'drawSphereE230H',
              input: { mode: 'rotateSemi', color, diamLabel: `${d} cm`, boxLabel: '□', showResult: true }
            },
            answer: r,
            solution: `구의 반지름은 반원의 반지름과 같으므로 $${d} \\div 2 = ${r}$이다.`
          };
        }
      } else {
        return {
          question: `반지름이 $${r}\\text{ cm}$인 반원 모양의 종이를 지름을 축으로 하여 한 바퀴 돌려 만든 구의 지름은 몇 $\\text{cm}$인지 구하세요.`,
          figure: {
            tool: 'drawSphereE230H',
            input: { mode: 'rotateSemi', color, diamLabel: '', showResult: false }
          },
          answer: d,
          solution: `반원의 반지름이 $${r}\\text{ cm}$이므로 만든 구의 지름은 $${r} \\times 2 = ${d}(\\text{cm})$이다.`
        };
      }
    }
  });

  // 묶음 4 (문항 5, 단계 2) : 구의 구성 요소 (구의 중심, 구의 반지름)
  T.push({
    id: 'w63204',
    name: '구의 구성 요소 이름 찾기',
    pages: [5],
    level: 2,
    gen(R) {
      const color = R.pick(COLORS);
      const swap = R.int(0, 1) === 1;
      const labels = swap ? ['㉡', '㉠'] : ['㉠', '㉡'];
      const correct = swap
        ? '㉠ 구의 중심, ㉡ 구의 반지름'
        : '㉠ 구의 반지름, ㉡ 구의 중심';
      const wrongPool = [
        '㉠ 구의 지름, ㉡ 구의 중심',
        '㉠ 구의 반지름, ㉡ 구의 꼭짓점',
        '㉠ 구의 모선, ㉡ 구의 중심',
        '㉠ 구의 중심, ㉡ 구의 모선',
        '㉠ 구의 반지름, ㉡ 구의 지름',
        '㉠ 구의 지름, ㉡ 구의 반지름',
        '㉠ 구의 중심, ㉡ 구의 지름',
        '㉠ 구의 꼭짓점, ㉡ 구의 중심',
        '㉠ 구의 겉면, ㉡ 구의 반지름'
      ].filter(x => x !== correct);
      const wrongs = [
        swap ? '㉠ 구의 반지름, ㉡ 구의 중심' : '㉠ 구의 중심, ㉡ 구의 반지름',
        ...R.sample(wrongPool, 4)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림의 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSphereE230H',
          input: {
            mode: 'parts',
            color,
            labels,
            bogi: ['• 구의 중심', '• 구의 반지름']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `구의 가장 안쪽에 있는 중심은 구의 중심이고, 구의 중심에서 구의 겉면의 한 점을 이은 선분은 구의 반지름이므로 ${correct}이다.`
      };
    }
  });

  // 묶음 5 (문항 6, 단계 4) : 원기둥, 원뿔, 구를 위, 앞, 옆에서 본 모양 표 (㉠, ㉡ 짝짓기)
  T.push({
    id: 'w63205',
    name: '입체도형을 위·앞·옆에서 본 모양 짝짓기 (4단계)',
    pages: [6],
    level: 4,
    gen(R) {
      const color = R.pick(['노랑', '초록', '파랑', '분홍', '보라', '주황']);
      const solidDefs = [
        { type: 'cyl', views: ['circle', 'rect', 'rect'], name: '원기둥' },
        { type: 'cone', views: ['circle', 'tri', 'tri'], name: '원뿔' },
        { type: 'sphere', views: ['circle', 'circle', 'circle'], name: '구' }
      ];
      const order = R.shuffle([0, 1, 2]);
      const pickedRows = R.sample([0, 1, 2], 2).sort((a, b) => a - b);
      const colA = R.int(0, 2);
      const colB = R.int(0, 2);

      const sA = solidDefs[order[pickedRows[0]]];
      const sB = solidDefs[order[pickedRows[1]]];
      const ansA = sA.views[colA];
      const ansB = sB.views[colB];

      const allPairs = [
        ['rect', 'tri'], ['tri', 'circle'], ['rect', 'circle'],
        ['circle', 'circle'], ['tri', 'rect'], ['circle', 'tri'],
        ['circle', 'rect'], ['rect', 'rect'], ['tri', 'tri']
      ];
      const otherPairs = R.shuffle(allPairs.filter(p => !(p[0] === ansA && p[1] === ansB))).slice(0, 4);
      const fivePairs = R.shuffle([[ansA, ansB], ...otherPairs]);
      const ansIdx = fivePairs.findIndex(p => p[0] === ansA && p[1] === ansB) + 1;

      const rows = order.map((idx, rIdx) => {
        const cells = ['', '', ''];
        if (rIdx === pickedRows[0]) cells[colA] = '㉠';
        if (rIdx === pickedRows[1]) cells[colB] = '㉡';
        return { type: solidDefs[idx].type, color, cells };
      });

      const labels = ['①', '②', '③', '④', '⑤'];
      const choicesFig = fivePairs.map((p, i) => ({ label: labels[i], shapes: p }));
      const shapeKor = { circle: '원', rect: '직사각형', tri: '이등변삼각형' };
      const dirKor = ['위', '앞', '옆'];

      return {
        question: `다음 입체도형을 위, 앞, 옆에서 본 모양을 알아보려고 합니다. ㉠, ㉡에 알맞은 모양을 차례로 고른 것은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawViewTableChoicew632',
          input: { rows, choices: choicesFig }
        },
        choices: labels,
        answer: ansIdx,
        solution: `㉠은 ${sA.name}을 ${dirKor[colA]}에서 본 모양이므로 ${shapeKor[ansA]}이고, ㉡은 ${sB.name}을 ${dirKor[colB]}에서 본 모양이므로 ${shapeKor[ansB]}이다.`
      };
    }
  });

  // 묶음 6 (문항 7, 단계 3) : 원기둥, 원뿔을 위, 앞, 옆에서 본 모양 표 (㉠ 하나 고르기)
  T.push({
    id: 'w63206',
    name: '입체도형을 위·앞·옆에서 본 모양 찾기 (3단계)',
    pages: [7],
    level: 3,
    gen(R) {
      const color = R.pick(['분홍', '초록', '파랑', '노랑', '보라', '주황']);
      const solidPool = [
        { type: 'cyl', views: ['circle', 'rect', 'rect'], name: '원기둥' },
        { type: 'cone', views: ['circle', 'tri', 'tri'], name: '원뿔' },
        { type: 'sphere', views: ['circle', 'circle', 'circle'], name: '구' }
      ];
      const pair = R.sample(solidPool, 2);
      const targetRow = R.int(0, 1);
      const targetCol = R.int(0, 2);
      const targetSolid = pair[targetRow];
      const ansShape = targetSolid.views[targetCol];

      const rows = pair.map((s, rIdx) => {
        const cells = ['', '', ''];
        if (rIdx === targetRow) cells[targetCol] = '㉠';
        return { type: s.type, color, cells };
      });

      const shapeKor = { rect: '직사각형', tri: '이등변삼각형', circle: '원' };
      const dirKor = ['위', '앞', '옆'];
      const correctText = shapeKor[ansShape];
      const wrongs = ['직사각형', '이등변삼각형', '원', '오각형', '육각형', '사다리꼴'].filter(x => x !== correctText);
      const ch = H.choices(R, correctText, wrongs);

      return {
        question: `다음 입체도형을 위, 앞, 옆에서 본 모양을 알아보려고 합니다. ㉠에 알맞은 도형의 모양을 고르세요.`,
        figure: {
          tool: 'drawViewTableChoicew632',
          input: { rows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠은 ${targetSolid.name}을 ${dirKor[targetCol]}에서 본 모양이므로 ${correctText}이다.`
      };
    }
  });

  // 묶음 7 (문항 8, 9, 10, 11, 단계 2) : 어느 방향에서 보아도 모양이 같은 입체도형 찾기
  T.push({
    id: 'w63207',
    name: '방향에 따른 입체도형의 본 모양으로 도형 찾기',
    pages: [8, 9, 10, 11],
    level: 2,
    gen(R) {
      const color = R.pick(COLORS);
      const qType = R.pick([
        {
          q: '어느 방향에서 보아도 모양이 같은 입체도형을 찾아 기호를 고르세요.',
          q2: '어느 방향에서 보아도 원으로 모양이 같은 입체도형을 찾아 기호를 고르세요.',
          target: 'sphere',
          sol: '구는 어느 방향에서 보아도 항상 원으로 모양이 같다.'
        },
        {
          q: '위에서 본 모양은 원이고, 앞과 옆에서 본 모양은 삼각형인 입체도형을 찾아 기호를 고르세요.',
          q2: '앞에서 본 모양이 삼각형인 입체도형을 찾아 기호를 고르세요.',
          target: 'cone',
          sol: '원뿔은 위에서 본 모양이 원이고 앞과 옆에서 본 모양이 이등변삼각형이다.'
        },
        {
          q: '위에서 본 모양은 원이고, 앞과 옆에서 본 모양은 직사각형인 입체도형을 찾아 기호를 고르세요.',
          q2: '앞에서 본 모양이 직사각형이고 밑면이 원 모양인 입체도형을 찾아 기호를 고르세요.',
          target: 'cyl',
          sol: '원기둥은 위에서 본 모양이 원이고 앞과 옆에서 본 모양이 직사각형이다.'
        }
      ]);

      const cylVariant = R.pick(['cylV', 'cylH']);
      const coneVariant = R.pick(['cone', 'coneDown']);
      const trio = R.shuffle([
        { key: 'sphere', type: 'sphere' },
        { key: 'cone', type: coneVariant },
        { key: 'cyl', type: cylVariant }
      ]);

      const kor = ['가', '나', '다'];
      const items = trio.map((t, idx) => ({ label: kor[idx], type: t.type }));
      const ansChar = kor[trio.findIndex(t => t.key === qType.target)];
      const ch = H.choices(R, ansChar, ['가', '나', '다', '가, 나', '나, 다', '가, 다'].filter(x => x !== ansChar));

      return {
        question: R.pick([qType.q, qType.q2]),
        figure: {
          tool: 'drawConeGridTableE227H',
          input: { mode: 'solids', color, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${qType.sol} 따라서 알맞은 입체도형은 ${ansChar}이다.`
      };
    }
  });

  // 묶음 8 (문항 12, 단계 3) : 원기둥(또는 원뿔)을 모두 고르기 (3단계)
  T.push({
    id: 'w63208',
    name: '원기둥 모두 찾기 (3단계)',
    pages: [12],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const cylPair = R.sample(['cylV', 'cylTilt', 'cylH', 'cylShort'], 2);
      const nonCyls = R.sample(['bipyramid', 'cone', 'cuboid', 'frustum', 'prism3', 'prism5', 'prism6'], 3);
      const all = R.shuffle([
        { isTarget: true, type: cylPair[0] },
        { isTarget: true, type: cylPair[1] },
        { isTarget: false, type: nonCyls[0] },
        { isTarget: false, type: nonCyls[1] },
        { isTarget: false, type: nonCyls[2] }
      ]);

      const numLabels = ['①', '②', '③', '④', '⑤'];
      const items = all.map((it, i) => ({ label: numLabels[i], type: it.type, color }));
      const ansIndices = [];
      all.forEach((it, i) => { if (it.isTarget) ansIndices.push(numLabels[i]); });
      const correctStr = `${ansIndices[0]}, ${ansIndices[1]}`;

      const allPairs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = `${numLabels[i]}, ${numLabels[j]}`;
          if (s !== correctStr) allPairs.push(s);
        }
      }
      const ch = H.choices(R, correctStr, R.shuffle(allPairs));

      return {
        question: `다음 입체도형 중에서 원기둥을 모두 고른 것을 찾으세요.`,
        figure: {
          tool: 'drawCylinderE224H',
          input: { mode: 'choices5', items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `서로 평행하고 합동인 두 밑면이 원이고 옆면이 굽은 면인 기둥 모양의 입체도형은 ${correctStr}이다.`
      };
    }
  });

  // 묶음 9 (문항 13, 단계 2) : 원기둥을 모두 고르기 (2단계)
  T.push({
    id: 'w63209',
    name: '원기둥 모두 찾기 (2단계)',
    pages: [13],
    level: 2,
    gen(R) {
      const color = R.pick(COLORS);
      const nonCyls = R.sample(['pyramid4', 'prism5', 'prism3', 'cuboid', 'cone', 'prism6'], 3);
      const all = R.shuffle([
        { isTarget: true, type: 'cylinder', lying: true },
        { isTarget: true, type: 'cylinder', lying: false },
        { isTarget: false, type: nonCyls[0], lying: false },
        { isTarget: false, type: nonCyls[1], lying: false },
        { isTarget: false, type: nonCyls[2], lying: false }
      ]);

      const numLabels = ['①', '②', '③', '④', '⑤'];
      const items = all.map((it, i) => ({
        label: numLabels[i],
        type: it.type,
        color,
        lying: it.lying
      }));

      const ansIndices = [];
      all.forEach((it, i) => { if (it.isTarget) ansIndices.push(numLabels[i]); });
      const correctStr = `${ansIndices[0]}, ${ansIndices[1]}`;

      const allPairs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = `${numLabels[i]}, ${numLabels[j]}`;
          if (s !== correctStr) allPairs.push(s);
        }
      }
      const ch = H.choices(R, correctStr, R.shuffle(allPairs));

      return {
        question: `다음에서 원기둥을 모두 고른 것을 찾으세요.`,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 3, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 밑면이 서로 평행하고 합동인 원으로 이루어진 원기둥은 ${correctStr}이다.`
      };
    }
  });

  // 묶음 10, 12(문항 16, 17) (문항 14, 16, 17, 단계 2) : ①~⑤ 그림에서 원뿔 또는 구 고르기 (2단계)
  T.push({
    id: 'w63210',
    name: '보기 그림에서 원뿔 또는 구 고르기 (2단계)',
    pages: [14, 16, 17],
    level: 2,
    gen(R) {
      const targetInfo = R.pick([
        { name: '원뿔', type: 'cone', desc: '밑면이 원이고 옆면이 굽은 면인 뿔 모양의 입체도형' },
        { name: '구', type: 'sphere', desc: '어느 방향에서 보아도 원 모양인 공 모양의 입체도형' }
      ]);

      const pool = ['cuboid', 'pyramid4', 'cylinder', 'cone', 'sphere', 'frustumCone', 'prism3', 'prism5'].filter(x => x !== targetInfo.type);
      const others = R.sample(pool, 4);
      const list = R.shuffle([targetInfo.type, ...others]);
      const ansIdx = list.indexOf(targetInfo.type) + 1;
      const numLabels = ['①', '②', '③', '④', '⑤'];
      const multiColor = R.int(0, 1) === 1;
      const baseCol = R.pick(COLORS);

      const items = list.map((tp, i) => ({
        label: numLabels[i],
        type: tp,
        color: multiColor ? COLORS[(i + R.int(0, 6)) % COLORS.length] : baseCol,
        lying: i === 4 && (tp === 'frustumCone' || tp === 'cylinder')
      }));

      return {
        question: `다음 중 ${targetInfo.name}${H.josa(targetInfo.name, '은는')} 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 2, items }
        },
        choices: numLabels,
        answer: ansIdx,
        solution: `${targetInfo.desc}인 ${targetInfo.name}${H.josa(targetInfo.name, '은는')} ${numLabels[ansIdx - 1]}이다.`
      };
    }
  });

  // 묶음 11 (문항 15, 단계 3) : 여러 입체도형 중에서 원뿔(또는 원기둥) 모두 고르기
  T.push({
    id: 'w63211',
    name: '여러 가지 입체도형에서 원뿔 모두 고르기 (3단계)',
    pages: [15],
    level: 3,
    gen(R) {
      const targetMode = R.pick([
        { name: '원뿔', targetType: 'cone', otherTypes: ['cylinder', 'pyramid4', 'prism3', 'frustumCone', 'cuboid', 'prism5'] },
        { name: '원기둥', targetType: 'cylinder', otherTypes: ['cone', 'pyramid4', 'prism3', 'frustumCone', 'cuboid', 'prism5'] }
      ]);

      const others = R.sample(targetMode.otherTypes, 6);
      const list = R.shuffle([
        { isTarget: true, type: targetMode.targetType, lying: false },
        { isTarget: true, type: targetMode.targetType, lying: true },
        ...others.map((tp, idx) => ({ isTarget: false, type: tp, lying: idx === 0 && (tp === 'cylinder' || tp === 'cone') }))
      ]);

      const kor = ['가', '나', '다', '라', '마', '바', '사', '아'];
      const items = list.map((it, i) => ({
        label: kor[i],
        type: it.type,
        color: COLORS[i % COLORS.length],
        lying: it.lying
      }));

      const ansChars = [];
      list.forEach((it, i) => { if (it.isTarget) ansChars.push(kor[i]); });
      const correctStr = `${ansChars[0]}, ${ansChars[1]}`;

      const wrongPairs = [];
      for (let i = 0; i < 8; i++) {
        for (let j = i + 1; j < 8; j++) {
          const s = `${kor[i]}, ${kor[j]}`;
          if (s !== correctStr) wrongPairs.push(s);
        }
      }
      const ch = H.choices(R, correctStr, R.shuffle(wrongPairs));

      return {
        question: `다음에서 ${targetMode.name}${H.josa(targetMode.name, '을를')} 모두 고른 것은 어느 것인지 찾으세요.`,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 4, boxed: true, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 입체도형 중에서 ${targetMode.name}${H.josa(targetMode.name, '은는')} ${correctStr}이다.`
      };
    }
  });

  // 묶음 13 (문항 19, 단계 3) : 가~바 중에서 구(또는 원뿔, 원기둥) 찾아 기호 고르기 (3단계)
  T.push({
    id: 'w63212',
    name: '비슷한 입체도형 중에서 구·원뿔·원기둥 찾기 (3단계)',
    pages: [19],
    level: 3,
    gen(R) {
      const targetInfo = R.pick([
        { name: '구', type: 'sphere' },
        { name: '원뿔', type: 'cone' }
      ]);
      const color = R.pick(COLORS);
      const list = R.shuffle([
        { key: 'sphere', type: 'sphere', lying: false },
        { key: 'cone', type: 'cone', lying: true },
        { key: 'cylH', type: 'cylinder', lying: true },
        { key: 'cuboid', type: 'cuboid', lying: false },
        { key: 'frustum', type: 'frustumCone', lying: false },
        { key: 'prism', type: 'prism5', lying: false }
      ]);

      const kor = ['가', '나', '다', '라', '마', '바'];
      const items = list.map((it, i) => ({
        label: kor[i],
        type: it.type,
        color,
        lying: it.lying
      }));
      const ansChar = kor[list.findIndex(it => it.key === targetInfo.type)];
      const ch = H.choices(R, ansChar, kor.filter(x => x !== ansChar));

      return {
        question: `다음 입체도형 중에서 ${targetInfo.name}${H.josa(targetInfo.name, '을를')} 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 3, boxed: true, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 입체도형 중에서 ${targetInfo.name}${H.josa(targetInfo.name, '은는')} ${ansChar}이다.`
      };
    }
  });

  // 묶음 14 (문항 20, 21, 단계 4) : 원기둥의 전개도에서 옆면의 가로와 세로 각각 구하기
  T.push({
    id: 'w63213',
    name: '원기둥의 전개도에서 옆면의 가로와 세로 구하기',
    pages: [20, 21],
    level: 4,
    gen(R) {
      const r = R.int(2, 15);
      const h = R.int(5, 25);
      const pi = R.pick([3.14, 3.1, 3]);
      const garoNum = Number((2 * r * pi).toFixed(2));
      const garoStr = String(garoNum);
      const color = R.pick(COLORS);
      const topPos = R.pick(['left', 'mid', 'right']);
      const botPos = R.pick(['left', 'mid', 'right']);

      const correct = `㉠ ${garoStr} cm, ㉡ ${h} cm`;
      const wrong1 = `㉠ ${Number((r * pi).toFixed(2))} cm, ㉡ ${h} cm`;
      const wrong2 = `㉠ ${h} cm, ㉡ ${garoStr} cm`;
      const wrong3 = `㉠ ${Number((r * r * pi).toFixed(2))} cm, ㉡ ${h} cm`;
      const wrong4 = `㉠ ${garoStr} cm, ㉡ ${r * 2} cm`;
      const wrong5 = `㉠ ${Number((2 * (r + 1) * pi).toFixed(2))} cm, ㉡ ${h} cm`;

      const ch = H.choices(R, correct, [wrong1, wrong2, wrong3, wrong4, wrong5]);

      return {
        question: `원기둥을 펼쳐 전개도를 만들었을 때 옆면의 가로 ㉠과 세로 ㉡은 각각 몇 $\\text{cm}$인지 차례로 짝 지은 것을 고르세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCylinderNetE224H',
          input: {
            orient: 'h',
            topPos,
            botPos,
            color,
            wLabel: '㉠',
            hLabel: '㉡',
            leftCyl: { rLabel: `${r} cm`, hLabel: `${h} cm`, color }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `옆면의 가로는 밑면의 둘레와 같으므로 $${r} \\times 2 \\times ${pi} = ${garoStr}(\\text{cm})$이고, 옆면의 세로는 원기둥의 높이와 같으므로 $${h}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 15 (문항 22, 23, 24, 25, 단계 4) : 원기둥과 전개도를 보고 □ 안에 알맞은 수 구하기
  T.push({
    id: 'w63214',
    name: '원기둥의 전개도에서 옆면의 가로 길이 구하기',
    pages: [22, 23, 24, 25],
    level: 4,
    gen(R) {
      const r = R.int(2, 15);
      const h = R.int(4, 20);
      const pi = R.pick([3.14, 3.1, 3]);
      const garo = Number((2 * r * pi).toFixed(2));
      const color = R.pick(COLORS);
      const topPos = R.pick(['left', 'mid', 'right']);
      const botPos = R.pick(['left', 'mid', 'right']);

      return {
        question: `원기둥과 원기둥의 전개도를 보고 □ 안에 알맞은 수를 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCylinderNetE224H',
          input: {
            orient: 'h',
            topPos,
            botPos,
            color,
            rLabel: `${r} cm`,
            hLabel: `${h} cm`,
            blankW: '□',
            leftCyl: { rLabel: `${r} cm`, hLabel: `${h} cm`, color }
          }
        },
        answer: garo,
        solution: `전개도에서 옆면의 가로는 밑면인 원의 둘레와 같으므로 $${r} \\times 2 \\times ${pi} = ${garo}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 16 (문항 26, 27, 단계 4) : 직각삼각형 모양의 종이를 한 바퀴 돌려 만든 입체도형의 밑면의 지름과 높이
  T.push({
    id: 'w63215',
    name: '직각삼각형을 돌려 만든 원뿔의 밑면의 지름과 높이 구하기',
    pages: [26, 27],
    level: 4,
    gen(R) {
      const r = R.int(3, 18);
      const h = R.int(4, 22);
      const d = r * 2;
      const color = R.pick(COLORS);
      const invert = R.int(0, 1) === 1;

      const correct = `㉠ ${d} cm, ㉡ ${h} cm`;
      const wrongs = [
        `㉠ ${r} cm, ㉡ ${h} cm`,
        `㉠ ${h} cm, ㉡ ${d} cm`,
        `㉠ ${d} cm, ㉡ ${h * 2} cm`,
        `㉠ ${r} cm, ㉡ ${h * 2} cm`,
        `㉠ ${h * 2} cm, ㉡ ${r} cm`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `직각삼각형 모양의 종이를 한 변을 기준으로 한 바퀴 돌려 만든 입체도형의 밑면의 지름 ㉠과 높이 ㉡은 각각 몇 $\\text{cm}$인지 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawConeCylE227H',
          input: {
            mode: 'rotate',
            color,
            axis: 'right',
            invert,
            wLabel: `${r} cm`,
            hLabel: `${h} cm`,
            noResult: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `만들어진 원뿔의 밑면의 반지름이 $${r}\\text{ cm}$이므로 밑면의 지름 ㉠은 $${r} \\times 2 = ${d}(\\text{cm})$이고, 높이 ㉡은 $${h}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 17 (문항 28, 29, 단계 4) : 구의 반지름과 내부 선분이 주어질 때 구의 지름 구하기
  T.push({
    id: 'w63216',
    name: '구의 그림을 보고 구의 지름 구하기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const r = R.int(3, 18);
      const d = r * 2;
      const c1 = r + R.int(1, 3);
      const c2 = d - R.int(1, 3);
      const color = R.pick(COLORS);

      return {
        question: `그림을 보고 구의 지름은 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawSphereE230H',
          input: {
            mode: 'chords',
            color,
            rLabel: `${r} cm`,
            chord1Label: `${c1} cm`,
            chord2Label: `${c2} cm`
          }
        },
        answer: d,
        solution: `구의 중심에서 구의 겉면의 한 점을 이은 선분인 반지름이 $${r}\\text{ cm}$이므로 구의 지름은 $${r} \\times 2 = ${d}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 18 (문항 30, 31, 단계 3) : 회전하여 주어진 입체도형을 만들 수 있는 평면도형 고르기
  T.push({
    id: 'w63217',
    name: '돌려서 입체도형을 만들 수 있는 평면도형 찾기',
    pages: [30, 31],
    level: 3,
    gen(R) {
      const name = R.pick(['지윤', '세준', '민서', '하준', '서연', '도윤', '지호', '수아']);
      const targetDef = R.pick([
        { target: 'cyl', ansShape: 'rect', solidName: '원기둥', shapeName: '회전축에 붙은 직사각형' },
        { target: 'sphere', ansShape: 'semi', solidName: '구', shapeName: '반원' },
        { target: 'cone', ansShape: 'tri', solidName: '원뿔', shapeName: '회전축에 붙은 직각삼각형' }
      ]);

      const distractorPool = ['rect', 'rectGap', 'tri', 'semi', 'trap', 'invTri'].filter(s => s !== targetDef.ansShape);
      const pickedOthers = R.sample(distractorPool, 4);
      const allShapes = R.shuffle([targetDef.ansShape, ...pickedOthers]);
      const ansIdx = allShapes.indexOf(targetDef.ansShape) + 1;
      const numLabels = ['①', '②', '③', '④', '⑤'];
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '보라', '주황']);

      const choicesFig = allShapes.map((sh, i) => ({ label: numLabels[i], shape: sh }));

      return {
        question: `${name}이는 평면도형을 한 바퀴 돌려서 다음과 같은 입체도형을 만들려고 합니다. ${name}이가 돌려야 하는 평면도형은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawRotateChoicesw632',
          input: {
            mode: 'targetAndChoices',
            target: targetDef.target,
            color,
            choices: choicesFig
          }
        },
        choices: numLabels,
        answer: ansIdx,
        solution: `${targetDef.solidName}${H.josa(targetDef.solidName, '을를')} 만들려면 ${targetDef.shapeName} 모양인 ${numLabels[ansIdx - 1]}을 돌려야 한다.`
      };
    }
  });

  // 묶음 19 (문항 32, 33, 단계 3) : 구의 그림을 보고 구의 반지름 구하기
  T.push({
    id: 'w63218',
    name: '구의 그림을 보고 구의 반지름 구하기',
    pages: [32, 33],
    level: 3,
    gen(R) {
      const r = R.int(3, 18);
      const d = r * 2;
      const c1 = r + R.int(1, 2);
      const c2 = d - R.int(1, 3);
      const color = R.pick(COLORS);

      return {
        question: `그림을 보고 구의 반지름은 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawSphereE230H',
          input: {
            mode: 'chords',
            color,
            rLabel: `${r} cm`,
            chord1Label: `${c1} cm`,
            chord2Label: `${c2} cm`
          }
        },
        answer: r,
        solution: `구의 중심에서 구의 겉면의 한 점을 이은 선분이 구의 반지름이므로 구의 반지름은 $${r}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 21 (문항 36, 단계 2) : 입체도형의 성질 비교 (공통점·특징)
  T.push({
    id: 'w63219',
    name: '원기둥, 원뿔, 구의 성질 비교하기',
    pages: [36],
    level: 2,
    gen(R) {
      const bank = [
        {
          q: '다음 중 원기둥과 원뿔이 공통으로 같은 것은 어느 것인지 고르세요.',
          ans: '밑면의 모양',
          wrongs: ['밑면의 개수', '꼭짓점의 개수', '옆면의 넓이', '전개도의 옆면 모양', '앞에서 본 모양'],
          sol: '원기둥과 원뿔은 밑면의 모양이 모두 원으로 같다.'
        },
        {
          q: '다음 중 원기둥과 구를 위에서 본 모양으로 공통인 것은 어느 것인지 고르세요.',
          ans: '원',
          wrongs: ['직사각형', '이등변삼각형', '사다리꼴', '정사각형', '오각형'],
          sol: '원기둥과 구를 위에서 본 모양은 모두 원이다.'
        },
        {
          q: '다음 중 원기둥, 원뿔, 구의 공통점으로 알맞은 것은 어느 것인지 고르세요.',
          ans: '위에서 본 모양이 원입니다.',
          wrongs: ['밑면이 모두 2개입니다.', '뾰족한 꼭짓점이 있습니다.', '앞에서 본 모양이 직사각형입니다.', '평평한 면이 있습니다.'],
          sol: '원기둥, 원뿔, 구는 모두 위에서 본 모양이 원이고 굽은 면이 있다.'
        },
        {
          q: '다음 중 원뿔에는 있고 원기둥에는 없는 것은 어느 것인지 고르세요.',
          ans: '꼭짓점',
          wrongs: ['원 모양의 밑면', '굽은 옆면', '높이', '모선'],
          sol: '원뿔에는 원뿔의 꼭짓점이 1개 있지만 원기둥에는 꼭짓점이 없다.'
        },
        {
          q: '다음 중 원기둥과 원뿔을 앞에서 본 모양을 차례로 바르게 짝 지은 것은 어느 것인지 고르세요.',
          ans: '직사각형, 이등변삼각형',
          wrongs: ['원, 이등변삼각형', '직사각형, 원', '이등변삼각형, 직사각형', '원, 직사각형'],
          sol: '원기둥을 앞에서 본 모양은 직사각형이고, 원뿔을 앞에서 본 모양은 이등변삼각형이다.'
        },
        {
          q: '다음 중 구의 성질로 바른 것은 어느 것인지 고르세요.',
          ans: '어느 방향에서 보아도 모양이 원입니다.',
          wrongs: ['밑면이 1개 있습니다.', '꼭짓점이 1개 있습니다.', '평평한 면이 있습니다.', '앞에서 본 모양이 삼각형입니다.'],
          sol: '구는 어느 방향에서 보아도 항상 원 모양이다.'
        }
      ];

      bank.push({
        q: '다음 중 원뿔과 구의 공통점으로 알맞은 것은 어느 것인지 고르세요.',
        ans: '굽은 면이 있습니다.',
        wrongs: ['밑면이 있습니다.', '꼭짓점이 있습니다.', '옆면이 평평합니다.', '앞에서 본 모양이 삼각형입니다.', '밑면이 원 모양입니다.'],
        sol: '원뿔의 옆면과 구의 겉면은 굽은 면이다.'
      }, {
        q: '다음 중 원기둥에 대한 설명으로 바른 것은 어느 것인지 고르세요.',
        ans: '서로 평행한 두 밑면은 합동입니다.',
        wrongs: ['꼭짓점이 1개 있습니다.', '밑면이 1개 있습니다.', '옆면이 평평한 면입니다.', '앞에서 본 모양이 삼각형입니다.', '밑면이 삼각형입니다.'],
        sol: '원기둥의 두 밑면은 서로 평행하고 합동인 원이다.'
      }, {
        q: '다음 중 원뿔에 대한 설명으로 바른 것은 어느 것인지 고르세요.',
        ans: '밑면은 원 모양이고 1개입니다.',
        wrongs: ['밑면이 2개입니다.', '앞에서 본 모양이 직사각형입니다.', '꼭짓점이 없습니다.', '옆면이 평평한 면입니다.', '밑면이 삼각형입니다.'],
        sol: '원뿔의 밑면은 원 모양이고 1개이다.'
      }, {
        q: '다음 중 구에 없는 것은 어느 것인지 고르세요.',
        ans: '밑면',
        wrongs: ['중심', '반지름', '굽은 면', '지름', '위에서 본 모양'],
        sol: '구에는 밑면이 없고, 중심과 반지름이 있다.'
      });
      const item = R.pick(bank);
      const ch = H.choices(R, item.ans, R.sample(item.wrongs, Math.min(4, item.wrongs.length)));
      return {
        question: item.q,
        choices: ch.choices,
        answer: ch.answer,
        solution: item.sol
      };
    }
  });

  // 묶음 22 (문항 37, 38, 단계 2) : 모양에서 찾을 수 있는 입체도형의 이름 모두 고르기
  T.push({
    id: 'w63220',
    name: '모양에서 찾을 수 있는 입체도형의 이름 찾기',
    pages: [37, 38],
    level: 2,
    gen(R) {
      const poolTwo = ['원기둥, 원뿔', '사각기둥, 구', '원뿔, 구', '삼각뿔, 원기둥', '사각기둥, 원뿔', '삼각뿔, 구', '사각기둥, 삼각뿔', '원기둥, 직육면체', '직육면체, 구'];
      const poolThree = ['원기둥, 사각기둥, 구', '원뿔, 삼각뿔, 구', '원기둥, 원뿔, 사각뿔', '사각기둥, 삼각뿔, 구', '원기둥, 사각뿔, 구', '삼각기둥, 원뿔, 구', '원기둥, 원뿔, 직육면체', '사각기둥, 원뿔, 구', '원기둥, 삼각기둥, 구'];
      const pick0 = R.pick([
        { preset: 'cylSphereTop', ans: '원기둥, 구', pool: poolTwo },
        { preset: 'cylHSphere', ans: '원기둥, 구', pool: poolTwo },
        { preset: 'tower212', ans: '원기둥, 원뿔, 구', pool: poolThree },
        { preset: 'arch312', ans: '원기둥, 원뿔, 구', pool: poolThree },
        { preset: 'tower222', ans: '원기둥, 원뿔, 구', pool: poolThree },
        { preset: 'castle321', ans: '원기둥, 원뿔, 구', pool: poolThree },
        { preset: 'table323', ans: '원기둥, 원뿔, 구', pool: poolThree },
        { preset: 'pagoda233', ans: '원기둥, 원뿔, 구', pool: poolThree },
        { preset: 'train312', ans: '원기둥, 원뿔, 구', pool: poolThree }
      ]);
      const presetInfo = { preset: pick0.preset, ans: pick0.ans, wrongs: R.sample(pick0.pool, 4) };

      const ch = H.choices(R, presetInfo.ans, presetInfo.wrongs);
      return {
        question: `다음 모양에서 찾을 수 있는 입체도형의 이름을 모두 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCompoundToyw632',
          input: { preset: presetInfo.preset, showBlanks: false }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 모양에서 사용된 입체도형은 ${presetInfo.ans}이다.`
      };
    }
  });

  // 묶음 23, 25 (문항 39, 40, 43, 44, 45, 단계 3) : 모양에서 각 입체도형이 몇 개씩 사용되었는지 구하기 (3단계)
  T.push({
    id: 'w63221',
    name: '모양에 사용된 원기둥, 원뿔, 구의 개수 세기 (3단계)',
    pages: [39, 40, 43, 44, 45],
    level: 3,
    gen(R) {
      const presets = [
        { preset: 'tower212', cyl: 2, cone: 1, sph: 2 },
        { preset: 'train312', cyl: 3, cone: 1, sph: 2 },
        { preset: 'arch312', cyl: 3, cone: 1, sph: 2 },
        { preset: 'castle321', cyl: 3, cone: 2, sph: 1 },
        { preset: 'table323', cyl: 3, cone: 2, sph: 3 },
        { preset: 'pagoda233', cyl: 2, cone: 3, sph: 3 },
        { preset: 'tower222', cyl: 2, cone: 2, sph: 2 }
      ];
      const p = R.pick(presets);
      const qMode = R.pick(['pair', 'singleCyl', 'singleCone', 'singleSph', 'sum']);

      if (qMode === 'pair') {
        const correct = `㉠ ${p.cyl}, ㉡ ${p.cone}, ㉢ ${p.sph}`;
        const wrongs = [
          `㉠ ${p.cyl + 1}, ㉡ ${p.cone}, ㉢ ${p.sph}`,
          `㉠ ${p.cyl}, ㉡ ${p.sph}, ㉢ ${p.cone}`,
          `㉠ ${p.cone}, ㉡ ${p.cyl}, ㉢ ${p.sph}`,
          `㉠ ${p.cyl}, ㉡ ${p.cone + 1}, ㉢ ${p.sph}`,
          `㉠ ${Math.max(1, p.cyl - 1)}, ㉡ ${p.cone}, ㉢ ${p.sph + 1}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 모양에서 각 입체도형이 몇 개씩 사용되었는지 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawCompoundToyw632',
            input: { preset: p.preset, showBlanks: true }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `사용된 입체도형은 원기둥이 $${p.cyl}$개, 원뿔이 $${p.cone}$개, 구가 $${p.sph}$개이다.`
        };
      } else if (qMode === 'singleCyl') {
        return {
          question: `다음 모양에서 원기둥은 모두 몇 개 사용되었는지 구하세요.`,
          figure: {
            tool: 'drawCompoundToyw632',
            input: { preset: p.preset, showBlanks: false }
          },
          answer: p.cyl,
          solution: `주어진 모양에서 원기둥은 $${p.cyl}$개 사용되었다.`
        };
      } else if (qMode === 'singleCone') {
        return {
          question: `다음 모양에서 원뿔은 모두 몇 개 사용되었는지 구하세요.`,
          figure: {
            tool: 'drawCompoundToyw632',
            input: { preset: p.preset, showBlanks: false }
          },
          answer: p.cone,
          solution: `주어진 모양에서 원뿔은 $${p.cone}$개 사용되었다.`
        };
      } else if (qMode === 'singleSph') {
        return {
          question: `다음 모양에서 구는 모두 몇 개 사용되었는지 구하세요.`,
          figure: {
            tool: 'drawCompoundToyw632',
            input: { preset: p.preset, showBlanks: false }
          },
          answer: p.sph,
          solution: `주어진 모양에서 구는 $${p.sph}$개 사용되었다.`
        };
      } else {
        const tot = p.cyl + p.cone + p.sph;
        return {
          question: `다음 모양에서 원기둥, 원뿔, 구는 모두 합하여 몇 개 사용되었는지 구하세요.`,
          figure: {
            tool: 'drawCompoundToyw632',
            input: { preset: p.preset, showBlanks: false }
          },
          answer: tot,
          solution: `원기둥 $${p.cyl}$개, 원뿔 $${p.cone}$개, 구 $${p.sph}$개가 사용되었으므로 모두 $${p.cyl} + ${p.cone} + ${p.sph} = ${tot}$(개)이다.`
        };
      }
    }
  });

  // 묶음 24 (문항 41, 42, 단계 4) : 여러 가지 도형으로 만든 모양에서 두 입체도형의 개수 차 구하기
  T.push({
    id: 'w63222',
    name: '모양에 사용된 입체도형의 개수 비교하기 (4단계)',
    pages: [41, 42],
    level: 4,
    gen(R) {
      const CN = { tower212: [2, 1, 2], train312: [3, 1, 2], arch312: [3, 1, 2], castle321: [3, 2, 1], table323: [3, 2, 3], pagoda233: [2, 3, 3] };
      const KN = ['원기둥', '원뿔', '구'];
      const cases = [];
      for (const pk of Object.keys(CN)) for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) if (CN[pk][x] > CN[pk][y]) cases.push({ preset: pk, more: KN[x], less: KN[y], cMore: CN[pk][x], cLess: CN[pk][y] });
      const c = R.pick(cases);
      const diff = c.cMore - c.cLess;
      const fewer = R.int(0, 1) === 1;

      return {
        question: fewer ? `여러 가지 도형으로 만든 모양입니다. ${c.less}${H.josa(c.less, '은는')} ${c.more}보다 몇 개 더 적게 사용했는지 구하세요.` : `여러 가지 도형으로 만든 모양입니다. ${c.more}${H.josa(c.more, '은는')} ${c.less}보다 몇 개 더 많이 사용했는지 구하세요.`,
        figure: {
          tool: 'drawCompoundToyw632',
          input: { preset: c.preset, showBlanks: false }
        },
        answer: diff,
        solution: fewer ? `${c.less}${H.josa(c.less, '은는')} $${c.cLess}$개, ${c.more}${H.josa(c.more, '은는')} $${c.cMore}$개 사용했으므로 $${c.cMore} - ${c.cLess} = ${diff}$(개) 더 적게 사용했다.` : `${c.more}${H.josa(c.more, '은는')} $${c.cMore}$개, ${c.less}${H.josa(c.less, '은는')} $${c.cLess}$개 사용했으므로 $${c.cMore} - ${c.cLess} = ${diff}$(개) 더 많이 사용했다.`
      };
    }
  });

  // 묶음 26 (문항 46, 47, 단계 3) : 입체도형을 원기둥, 원뿔, 구로 분류하기
  T.push({
    id: 'w63223',
    name: '입체도형을 원기둥, 원뿔, 구로 분류하기',
    pages: [46, 47],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const counts = R.pick([
        ['cyl', 'cyl', 'cyl', 'cone', 'cone', 'sphere'],
        ['cyl', 'cone', 'cone', 'cone', 'sphere', 'sphere'],
        ['cyl', 'cyl', 'cone', 'cone', 'sphere', 'sphere']
      ]);
      const shuffled = R.shuffle(counts);
      const kor = ['가', '나', '다', '라', '마', '바'];

      const cylVars = ['cylV', 'cylH', 'cylShortH'];
      const coneVars = ['cone', 'coneTilt', 'coneDown'];
      const items = shuffled.map((cat, i) => {
        let tp = 'sphere';
        if (cat === 'cyl') tp = cylVars[i % cylVars.length];
        if (cat === 'cone') tp = coneVars[i % coneVars.length];
        return { label: kor[i], type: tp };
      });

      const gCyl = [], gCone = [], gSph = [];
      shuffled.forEach((cat, i) => {
        if (cat === 'cyl') gCyl.push(kor[i]);
        else if (cat === 'cone') gCone.push(kor[i]);
        else gSph.push(kor[i]);
      });

      const askTarget = R.pick([
        { name: '원기둥', arr: gCyl },
        { name: '원뿔', arr: gCone },
        { name: '구', arr: gSph }
      ]);

      const correct = askTarget.arr.join(', ');
      const otherPool = [
        gCyl.join(', '),
        gCone.join(', '),
        gSph.join(', '),
        [gCyl[0], gCone[0]].join(', '),
        [gCone[0], gSph[0]].join(', '),
        [gCyl[0], gSph[0]].join(', '),
        [gCyl[0], gCone[0], gSph[0]].join(', ')
      ].filter(s => s !== correct);

      const ch = H.choices(R, correct, otherPool);

      return {
        question: `다음 입체도형을 원기둥, 원뿔, 구로 분류할 때 ${askTarget.name}에 해당하는 기호를 모두 고른 것을 찾으세요.`,
        figure: {
          tool: 'drawConeGridTableE227H',
          input: { mode: 'solids', color, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `원기둥은 ${gCyl.join(', ')}, 원뿔은 ${gCone.join(', ')}, 구는 ${gSph.join(', ')}이므로 ${askTarget.name}에 해당하는 기호는 ${correct}이다.`
      };
    }
  });

  // 묶음 27 (문항 48, 49, 단계 3) : 평면도형을 한 바퀴 돌렸을 때 만들어지는 입체도형 찾기
  T.push({
    id: 'w63224',
    name: '평면도형을 한 바퀴 돌렸을 때 만들어지는 입체도형',
    pages: [48, 49],
    level: 3,
    gen(R) {
      const defs = [
        { sh: 'rect', pName: '직사각형', sName: '원기둥' },
        { sh: 'tri', pName: '직각삼각형', sName: '원뿔' },
        { sh: 'semi', pName: '반원', sName: '구' }
      ];
      const order = R.shuffle([0, 1, 2]);
      const d1 = defs[order[0]], d2 = defs[order[1]], d3 = defs[order[2]];
      const correct = `(1) ${d1.sName}, (2) ${d2.sName}, (3) ${d3.sName}`;

      const perms = [
        [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]
      ];
      const wrongs = perms.map(p => `(1) ${defs[order[p[0]]].sName}, (2) ${defs[order[p[1]]].sName}, (3) ${defs[order[p[2]]].sName}`);
      const ch = H.choices(R, correct, wrongs);
      const useFig = R.int(0, 1) === 1;
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '보라', '주황']);

      if (useFig) {
        return {
          question: `다음 평면도형을 회전축을 중심으로 하여 한 바퀴 돌렸을 때 얻는 입체도형의 이름을 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawRotateChoicesw632',
            input: {
              mode: 'threeShapes',
              color,
              shapes: [d1.sh, d2.sh, d3.sh]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${d1.pName}을 돌리면 ${d1.sName}, ${d2.pName}을 돌리면 ${d2.sName}, ${d3.pName}을 돌리면 ${d3.sName}${H.josa(d3.sName, '이가')} 만들어진다.`
        };
      } else {
        return {
          question: `평면도형을 한 바퀴 돌렸을 때 만들어지는 입체도형의 이름을 차례로 바르게 짝 지은 것을 고르세요.\n(1) ${d1.pName}   (2) ${d2.pName}   (3) ${d3.pName}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${d1.pName}을 돌리면 ${d1.sName}, ${d2.pName}을 돌리면 ${d2.sName}, ${d3.pName}을 돌리면 ${d3.sName}${H.josa(d3.sName, '이가')} 만들어진다.`
        };
      }
    }
  });

  // 묶음 28 (문항 50, 단계 4) : 원기둥, 원뿔, 구에 대해 잘못 이야기한 사람 찾기
  T.push({
    id: 'w63225',
    name: '원기둥, 원뿔, 구에 대해 잘못 설명한 사람 찾기',
    pages: [50],
    level: 4,
    gen(R) {
      const names = R.sample(['동원', '수민', '하영', '지민', '서준', '민재', '유진', '현우'], 4);
      const trueStatements = [
        '원뿔은 뿔 모양이고 구는 공 모양이야.',
        '원기둥과 구는 모두 굽은 면이 있어.',
        '원기둥, 원뿔, 구를 위에서 본 모양은 모두 원이야.',
        '원기둥의 두 밑면은 서로 평행하고 합동인 원이야.',
        '원뿔에는 꼭짓점이 1개 있지만 구에는 꼭짓점이 없어.',
        '구는 어느 방향에서 보아도 모양이 항상 원이야.',
        '원기둥을 앞에서 본 모양은 직사각형이고 원뿔을 앞에서 본 모양은 이등변삼각형이야.'
      ];
      const falseStatements = [
        { text: '원기둥은 밑면이 1개이고 원뿔은 밑면이 1개야.', reason: '원기둥의 밑면은 2개이고 원뿔의 밑면은 1개이다.' },
        { text: '원기둥과 원뿔은 모두 꼭짓점이 1개씩 있어.', reason: '원뿔의 꼭짓점은 1개이지만 원기둥에는 꼭짓점이 없다.' },
        { text: '원기둥, 원뿔, 구는 모두 앞에서 본 모양이 원이야.', reason: '앞에서 본 모양은 원기둥이 직사각형, 원뿔이 이등변삼각형, 구가 원이다.' },
        { text: '원뿔의 높이는 모선의 길이보다 항상 더 길어.', reason: '원뿔의 모선의 길이는 높이보다 항상 더 길다.' },
        { text: '구는 반원을 한 바퀴 돌려서 만들 수 없고 원을 돌려야만 만들 수 있어.', reason: '구는 반원의 지름을 회전축으로 하여 한 바퀴 돌려서 만들 수 있다.' },
        { text: '원기둥의 전개도에서 옆면의 가로는 밑면의 지름과 같아.', reason: '원기둥의 전개도에서 옆면의 가로는 밑면의 둘레(원주)와 같다.' }
      ];

      const pickedTrues = R.sample(trueStatements, 3);
      const pickedFalse = R.pick(falseStatements);
      const wrongPersonIdx = R.int(0, 3);

      const lines = [];
      let tCursor = 0;
      for (let i = 0; i < 4; i++) {
        const stmt = (i === wrongPersonIdx) ? pickedFalse.text : pickedTrues[tCursor++];
        lines.push(`• ${names[i]} : ${stmt}`);
      }

      const ansName = names[wrongPersonIdx];
      const extraName = R.pick(['태윤', '예은', '시우']);
      const ch = H.choices(R, ansName, [...names.filter(n => n !== ansName), extraName]);

      return {
        question: `원기둥, 원뿔, 구에 대해 잘못 이야기한 사람은 누구인지 고르세요.`,
        figure: {
          tool: 'drawBoxTextNetE230H',
          input: { mode: 'box', lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${pickedFalse.reason} 따라서 잘못 이야기한 사람은 ${ansName}이다.`
      };
    }
  });

  // 묶음 29 (문항 51, 단계 2) : 모양에서 각 입체도형이 몇 개씩 사용되었는지 구하기 (2단계)
  T.push({
    id: 'w63226',
    name: '모양에 사용된 원기둥, 원뿔, 구의 개수 세기 (2단계)',
    pages: [51],
    level: 2,
    gen(R) {
      const presets = [
        { preset: 'tower212', cyl: 2, cone: 1, sph: 2 },
        { preset: 'train312', cyl: 3, cone: 1, sph: 2 },
        { preset: 'arch312', cyl: 3, cone: 1, sph: 2 },
        { preset: 'castle321', cyl: 3, cone: 2, sph: 1 },
        { preset: 'table323', cyl: 3, cone: 2, sph: 3 },
        { preset: 'pagoda233', cyl: 2, cone: 3, sph: 3 },
        { preset: 'tower222', cyl: 2, cone: 2, sph: 2 }
      ];
      const p = R.pick(presets);
      const correct = `㉠ ${p.cyl}, ㉡ ${p.cone}, ㉢ ${p.sph}`;
      const wrongs = [
        `㉠ ${p.cyl + 1}, ㉡ ${p.cone}, ㉢ ${p.sph}`,
        `㉠ ${p.cyl}, ㉡ ${p.sph}, ㉢ ${p.cone}`,
        `㉠ ${p.cone}, ㉡ ${p.cyl}, ㉢ ${p.sph}`,
        `㉠ ${p.cyl}, ㉡ ${p.cone + 1}, ㉢ ${p.sph}`,
        `㉠ ${Math.max(1, p.cyl - 1)}, ㉡ ${p.cone}, ㉢ ${p.sph + 1}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `다음 모양에서 각 입체도형이 몇 개씩 사용되었는지 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCompoundToyw632',
          input: { preset: p.preset, showBlanks: true }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 모양에서 원기둥은 $${p.cyl}$개, 원뿔은 $${p.cone}$개, 구는 $${p.sph}$개 사용되었다.`
      };
    }
  });

  return {
    unit: 'w632',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w632',e)}}
