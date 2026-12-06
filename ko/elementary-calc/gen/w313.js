// ---- w313
if(!CALLS['w313']){CALLS['w313']=1;try{
/**
 * drawEqualDivw313(input) : 도형의 똑같이 나누기 문제(물건 분할, 삼각형/원 이등분, 색종이 등분, 다각형 등분, 부분과 전체 짝짓기)를 그린다.
 * 필드:
 * - mode: 'foodSplit' | 'triHalf' | 'circleHalf' | 'paperFold' | 'shapeDivs' | 'partWholePair'
 */
function drawEqualDivw313(input) {
  const mode = input.mode;
  const stroke = '#1B3A5B';
  const border = '#176E5C';
  const fillLight = '#D9F0E9';
  const fillDark = '#AEDDCF';
  const accent = '#ED764B';
  const dash = 'stroke-dasharray="4,3"';

  function renderFood(kind, equal, cx, cy) {
    let s = '';
    if (kind === '과자') {
      s += `<rect x="${cx - 28}" y="${cy - 28}" width="56" height="56" rx="6" fill="#E8C396" stroke="${stroke}" stroke-width="2"/>`;
      for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
          s += `<circle cx="${cx + c * 14}" cy="${cy + r * 14}" r="2" fill="${stroke}"/>`;
        }
      }
      if (equal) {
        s += `<line x1="${cx}" y1="${cy - 30}" x2="${cx}" y2="${cy + 30}" stroke="${accent}" stroke-width="2.5" ${dash}/>`;
      } else {
        s += `<line x1="${cx - 10}" y1="${cy - 30}" x2="${cx - 24}" y2="${cy + 30}" stroke="${accent}" stroke-width="2.5" ${dash}/>`;
      }
    } else if (kind === '피자') {
      s += `<circle cx="${cx}" cy="${cy}" r="30" fill="#F6D58E" stroke="#C87A3B" stroke-width="4"/>`;
      s += `<circle cx="${cx - 12}" cy="${cy - 10}" r="4" fill="#D9534F"/>`;
      s += `<circle cx="${cx + 12}" cy="${cy - 8}" r="4" fill="#D9534F"/>`;
      s += `<circle cx="${cx - 8}" cy="${cy + 12}" r="4" fill="#D9534F"/>`;
      s += `<circle cx="${cx + 10}" cy="${cy + 12}" r="4" fill="#D9534F"/>`;
      s += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#5CB85C"/>`;
      if (equal) {
        s += `<line x1="${cx - 32}" y1="${cy}" x2="${cx + 32}" y2="${cy}" stroke="${accent}" stroke-width="2.2" ${dash}/>`;
        s += `<line x1="${cx}" y1="${cy - 32}" x2="${cx}" y2="${cy + 32}" stroke="${accent}" stroke-width="2.2" ${dash}/>`;
      } else {
        s += `<line x1="${cx - 30}" y1="${cy + 8}" x2="${cx + 30}" y2="${cy + 8}" stroke="${accent}" stroke-width="2.2" ${dash}/>`;
        s += `<line x1="${cx - 6}" y1="${cy - 31}" x2="${cx - 16}" y2="${cy + 8}" stroke="${accent}" stroke-width="2.2" ${dash}/>`;
        s += `<line x1="${cx + 14}" y1="${cy - 28}" x2="${cx + 6}" y2="${cy + 31}" stroke="${accent}" stroke-width="2.2" ${dash}/>`;
      }
    } else if (kind === '초콜릿') {
      s += `<rect x="${cx - 30}" y="${cy - 24}" width="60" height="48" rx="3" fill="#8B5A2B" stroke="${stroke}" stroke-width="2"/>`;
      if (equal) {
        for (let c = 1; c <= 2; c++) {
          const x = cx - 30 + c * 20;
          s += `<line x1="${x}" y1="${cy - 24}" x2="${x}" y2="${cy + 24}" stroke="${fillLight}" stroke-width="2" ${dash}/>`;
        }
        s += `<line x1="${cx - 30}" y1="${cy}" x2="${cx + 30}" y2="${cy}" stroke="${fillLight}" stroke-width="2" ${dash}/>`;
      } else {
        s += `<line x1="${cx - 16}" y1="${cy - 24}" x2="${cx - 16}" y2="${cy + 24}" stroke="${fillLight}" stroke-width="2" ${dash}/>`;
        s += `<line x1="${cx + 12}" y1="${cy - 24}" x2="${cx + 12}" y2="${cy + 24}" stroke="${fillLight}" stroke-width="2" ${dash}/>`;
        s += `<line x1="${cx - 30}" y1="${cy - 8}" x2="${cx + 30}" y2="${cy + 10}" stroke="${fillLight}" stroke-width="2" ${dash}/>`;
      }
    } else if (kind === '김밥') {
      s += `<rect x="${cx - 32}" y="${cy - 14}" width="64" height="28" rx="8" fill="#3B4D3A" stroke="${stroke}" stroke-width="2"/>`;
      s += `<ellipse cx="${cx - 32}" cy="${cy}" rx="6" ry="14" fill="#FFF" stroke="${stroke}" stroke-width="2"/>`;
      s += `<circle cx="${cx - 32}" cy="${cy}" r="3" fill="#ED764B"/>`;
      if (equal) {
        for (let i = 1; i <= 3; i++) {
          const x = cx - 32 + i * 16;
          s += `<line x1="${x}" y1="${cy - 14}" x2="${x}" y2="${cy + 14}" stroke="${accent}" stroke-width="2" ${dash}/>`;
        }
      } else {
        const xs = [cx - 22, cx - 8, cx + 18];
        for (const x of xs) {
          s += `<line x1="${x}" y1="${cy - 14}" x2="${x}" y2="${cy + 14}" stroke="${accent}" stroke-width="2" ${dash}/>`;
        }
      }
    } else if (kind === '수박') {
      s += `<path d="M ${cx - 30} ${cy - 10} A 30 30 0 0 0 ${cx + 30} ${cy - 10} Z" fill="#E2553A" stroke="#2E7D32" stroke-width="4"/>`;
      if (equal) {
        s += `<line x1="${cx}" y1="${cy - 10}" x2="${cx}" y2="${cy + 22}" stroke="${stroke}" stroke-width="2" ${dash}/>`;
      } else {
        s += `<line x1="${cx - 14}" y1="${cy - 10}" x2="${cx - 14}" y2="${cy + 18}" stroke="${stroke}" stroke-width="2" ${dash}/>`;
      }
    }
    return s;
  }

  if (mode === 'foodSplit') {
    const items = input.items || [];
    const W = 320, H = 180;
    let body = '';
    const pos = [[85, 52], [235, 52], [85, 136], [235, 136]];
    items.forEach((it, idx) => {
      const [cx, cy] = pos[idx];
      body += `<text x="${cx - 52}" y="${cy - 22}" font-size="16" font-weight="bold" fill="${stroke}">${it.label}</text>`;
      body += renderFood(it.kind, it.equal, cx + 6, cy);
    });
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  if (mode === 'triHalf') {
    const hasTop = !!input.topPrompt;
    const dir = input.dir || 'right'; // 'right' | 'up'
    const choices = input.choices || [];
    const W = 320;
    const topH = hasTop ? 74 : 0;
    const rows = Math.ceil(choices.length / 2);
    const H = topH + rows * 76 + 10;
    let body = '';

    function drawTri(cx, cy, cutType, scale) {
      const s = scale || 1;
      let pts, lx1, ly1, lx2, ly2, extra = '';
      if (dir === 'right') {
        const xL = cx - 32 * s, xR = cx + 32 * s, yT = cy - 24 * s, yB = cy + 24 * s;
        pts = `${xL},${yT} ${xL},${yB} ${xR},${cy}`;
        if (cutType === 'equal') { lx1 = xL; ly1 = cy; lx2 = xR; ly2 = cy; }
        else if (cutType === 'slantTop') { lx1 = xL; ly1 = yT + 10 * s; lx2 = (xL + xR) / 2 + 8 * s; ly2 = cy - 5 * s; }
        else if (cutType === 'vertMid') { lx1 = cx - 6 * s; ly1 = yT + 10 * s; lx2 = cx - 6 * s; ly2 = yB - 10 * s; }
        else if (cutType === 'cornerSlant') { lx1 = xL; ly1 = yT; lx2 = xL + 14 * s; ly2 = yB - 5 * s; }
        else if (cutType === 'twoLines') {
          lx1 = xL; ly1 = cy; lx2 = xR; ly2 = cy;
          extra = `<line x1="${xL}" y1="${yT + 10 * s}" x2="${cx + 6 * s}" y2="${yB - 8 * s}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        }
      } else {
        const xL = cx - 28 * s, xR = cx + 28 * s, yT = cy - 24 * s, yB = cy + 24 * s;
        pts = `${cx},${yT} ${xL},${yB} ${xR},${yB}`;
        if (cutType === 'equal') { lx1 = cx; ly1 = yT; lx2 = cx; ly2 = yB; }
        else if (cutType === 'slantTop') { lx1 = xL + 6 * s; ly1 = yB - 8 * s; lx2 = xR; ly2 = yB; }
        else if (cutType === 'vertMid') { lx1 = cx - 14 * s; ly1 = cy; lx2 = cx; ly2 = yB; }
        else if (cutType === 'cornerSlant') { lx1 = cx - 10 * s; ly1 = cy - 4 * s; lx2 = xR; ly2 = yB - 6 * s; }
        else if (cutType === 'twoLines') {
          lx1 = cx; ly1 = yT; lx2 = cx; ly2 = yB;
          extra = `<line x1="${cx - 14 * s}" y1="${cy}" x2="${xR - 6 * s}" y2="${cy}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        }
      }
      let out = `<polygon points="${pts}" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
      if (cutType) {
        out += `<line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="${accent}" stroke-width="2" ${dash}/>` + extra;
      }
      return out;
    }

    if (hasTop) {
      body += `<rect x="16" y="8" width="288" height="58" rx="6" fill="none" stroke="${border}" stroke-width="1.8"/>`;
      body += drawTri(160, 37, null, 0.95);
    }
    choices.forEach((ch, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = col === 0 ? 88 : 238;
      const cy = topH + 38 + row * 74;
      body += `<text x="${cx - 56}" y="${cy - 18}" font-size="16" font-weight="bold" fill="${stroke}">${ch.label}</text>`;
      body += drawTri(cx, cy, ch.cut, 0.9);
    });
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  if (mode === 'circleHalf') {
    const choices = input.choices || [];
    const W = 320, H = 290;
    let body = `<circle cx="160" cy="42" r="30" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>`;
    choices.forEach((ch, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = col === 0 ? 85 : 230;
      const cy = 112 + row * 62;
      body += `<text x="${cx - 46}" y="${cy - 14}" font-size="16" font-weight="bold" fill="${stroke}">${ch.label}</text>`;
      const r = 24;
      let path = '';
      if (ch.kind === 'halfRight') {
        path = `M ${cx - 8} ${cy - r} A ${r} ${r} 0 0 1 ${cx - 8} ${cy + r} Z`;
      } else if (ch.kind === 'quarter') {
        path = `M ${cx - 8} ${cy + 10} L ${cx - 8} ${cy - 14} A 24 24 0 0 1 ${cx + 16} ${cy + 10} Z`;
      } else if (ch.kind === 'threeQuarter') {
        path = `M ${cx} ${cy} L ${cx - 18} ${cy - 16} A 24 24 0 1 1 ${cx - 18} ${cy + 16} Z`;
      } else if (ch.kind === 'bite') {
        path = `M ${cx - 12} ${cy - 18} A 22 22 0 1 1 ${cx - 12} ${cy + 18} A 10 10 0 0 0 ${cx - 12} ${cy - 18} Z`;
      } else if (ch.kind === 'bigChunk') {
        path = `M ${cx - 14} ${cy - 22} L ${cx - 14} ${cy + 22} A 24 24 0 1 0 ${cx - 14} ${cy - 22} Z`;
      }
      body += `<path d="${path}" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  if (mode === 'paperFold') {
    const items = input.items || [];
    const W = 330, H = 105;
    let body = '';
    items.forEach((it, idx) => {
      const x0 = 26 + idx * 104;
      const y0 = 20;
      const w = it.rect ? 72 : 64;
      const h = it.rect ? 52 : 64;
      body += `<text x="${x0 - 18}" y="${y0 + 14}" font-size="16" font-weight="bold" fill="${stroke}">${it.label}</text>`;
      body += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>`;
      const cx = x0 + w / 2, cy = y0 + h / 2;
      const pat = it.pattern;
      let lines = '';
      if (pat === 'cross4') {
        lines += `<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${x0}" y1="${cy}" x2="${x0 + w}" y2="${cy}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (pat === 'diag4') {
        lines += `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${x0 + w}" y1="${y0}" x2="${x0}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (pat === 'vert4') {
        for (let i = 1; i <= 3; i++) {
          const lx = x0 + (w * i) / 4;
          lines += `<line x1="${lx}" y1="${y0}" x2="${lx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        }
      } else if (pat === 'vFan4') {
        lines += `<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${x0}" y1="${y0}" x2="${cx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${x0 + w}" y1="${y0}" x2="${cx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (pat === 'wrongCross4') {
        lines += `<line x1="${x0 + w * 0.35}" y1="${y0}" x2="${x0 + w * 0.65}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${x0}" y1="${y0 + h * 0.65}" x2="${x0 + w}" y2="${y0 + h * 0.35}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (pat === 'wrongVert4') {
        for (const r of [0.2, 0.45, 0.8]) {
          const lx = x0 + w * r;
          lines += `<line x1="${lx}" y1="${y0}" x2="${lx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        }
      } else if (pat === 'grid8') {
        for (let i = 1; i <= 3; i++) {
          const lx = x0 + (w * i) / 4;
          lines += `<line x1="${lx}" y1="${y0}" x2="${lx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        }
        lines += `<line x1="${x0}" y1="${cy}" x2="${x0 + w}" y2="${cy}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (pat === 'star8') {
        lines += `<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${x0}" y1="${cy}" x2="${x0 + w}" y2="${cy}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${x0 + w}" y1="${y0}" x2="${x0}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (pat === 'wrong8') {
        lines += `<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${x0}" y1="${y0}" x2="${cx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${cx}" y1="${y0}" x2="${x0}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${cx}" y1="${y0}" x2="${x0 + w}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        lines += `<line x1="${x0 + w}" y1="${y0}" x2="${cx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      }
      body += lines;
    });
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  if (mode === 'shapeDivs') {
    const items = input.items || [];
    const W = 320;
    const rows = Math.ceil(items.length / 2);
    const H = rows * 84 + 12;
    let body = '';

    function drawItem(kind, cx, cy) {
      let s = '';
      if (kind === 'circleV3') {
        s += `<circle cx="${cx}" cy="${cy}" r="28" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
        s += `<line x1="${cx - 10}" y1="${cy - 26}" x2="${cx - 10}" y2="${cy + 26}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        s += `<line x1="${cx + 10}" y1="${cy - 26}" x2="${cx + 10}" y2="${cy + 26}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (kind === 'circle4') {
        s += `<circle cx="${cx}" cy="${cy}" r="28" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
        s += `<line x1="${cx - 28}" y1="${cy}" x2="${cx + 28}" y2="${cy}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        s += `<line x1="${cx}" y1="${cy - 28}" x2="${cx}" y2="${cy + 28}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (kind === 'triCenter3') {
        const yT = cy - 26, yB = cy + 22, xL = cx - 28, xR = cx + 28, cyC = cy + 6;
        s += `<polygon points="${cx},${yT} ${xL},${yB} ${xR},${yB}" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
        s += `<line x1="${cx}" y1="${yT}" x2="${cx}" y2="${cyC}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        s += `<line x1="${xL}" y1="${yB}" x2="${cx}" y2="${cyC}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        s += `<line x1="${xR}" y1="${yB}" x2="${cx}" y2="${cyC}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (kind === 'triMid4') {
        const yT = cy - 26, yB = cy + 22, xL = cx - 28, xR = cx + 28;
        const mxL = (cx + xL) / 2, myL = (yT + yB) / 2, mxR = (cx + xR) / 2, myR = (yT + yB) / 2;
        s += `<polygon points="${cx},${yT} ${xL},${yB} ${xR},${yB}" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
        s += `<polygon points="${mxL},${myL} ${mxR},${myR} ${cx},${yB}" fill="none" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (kind === 'triH3') {
        const yT = cy - 26, yB = cy + 22, xL = cx - 28, xR = cx + 28;
        s += `<polygon points="${cx},${yT} ${xL},${yB} ${xR},${yB}" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
        s += `<line x1="${cx - 9}" y1="${cy - 10}" x2="${cx + 9}" y2="${cy - 10}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        s += `<line x1="${cx - 19}" y1="${cy + 6}" x2="${cx + 19}" y2="${cy + 6}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (kind === 'sqCorner3') {
        const x0 = cx - 25, y0 = cy - 25, w = 50;
        s += `<rect x="${x0}" y="${y0}" width="${w}" height="${w}" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
        s += `<line x1="${x0}" y1="${cy}" x2="${cx}" y2="${y0}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        s += `<line x1="${cx}" y1="${y0 + w}" x2="${x0 + w}" y2="${cy}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (kind === 'sqV3') {
        const x0 = cx - 25, y0 = cy - 25, w = 50;
        s += `<rect x="${x0}" y="${y0}" width="${w}" height="${w}" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
        s += `<line x1="${x0}" y1="${y0}" x2="${cx}" y2="${y0 + w}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        s += `<line x1="${x0 + w}" y1="${y0}" x2="${cx}" y2="${y0 + w}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (kind === 'paraWrong3') {
        const x0 = cx - 22, y0 = cy - 22;
        s += `<polygon points="${x0 + 12},${y0} ${x0 + 54},${y0} ${x0 + 42},${y0 + 44} ${x0},${y0 + 44}" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
        s += `<line x1="${x0 + 12}" y1="${y0}" x2="${x0 + 42}" y2="${y0 + 44}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        s += `<line x1="${x0 + 54}" y1="${y0}" x2="${x0 + 6}" y2="${y0 + 22}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (kind === 'rightTriWrong2') {
        const x0 = cx - 24, y0 = cy - 24;
        s += `<polygon points="${x0},${y0} ${x0},${y0 + 48} ${x0 + 48},${y0 + 48}" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
        s += `<line x1="${x0}" y1="${y0 + 48}" x2="${x0 + 24}" y2="${y0 + 24}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      } else if (kind === 'rectCross4') {
        const x0 = cx - 26, y0 = cy - 22, w = 52, h = 44;
        s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${fillLight}" stroke="${stroke}" stroke-width="2"/>`;
        s += `<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
        s += `<line x1="${x0}" y1="${cy}" x2="${x0 + w}" y2="${cy}" stroke="${stroke}" stroke-width="1.6" ${dash}/>`;
      }
      return s;
    }

    items.forEach((it, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = col === 0 ? 85 : 235;
      const cy = 44 + row * 82;
      body += `<text x="${cx - 56}" y="${cy - 18}" font-size="16" font-weight="bold" fill="${stroke}">${it.label}</text>`;
      body += drawItem(it.kind, cx, cy);
    });
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  if (mode === 'partWholePair') {
    const partKind = input.partKind;
    const choices = input.choices || [];
    const W = 330, H = 195;
    let body = '';

    function drawPartOrWhole(kind, isWhole, cx, cy) {
      let s = '';
      if (kind === 'rectV5_4') {
        const total = isWhole ? 5 : 4;
        const cw = 11, h = 48, x0 = cx - (total * cw) / 2, y0 = cy - h / 2;
        s += `<rect x="${x0}" y="${y0}" width="${total * cw}" height="${h}" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>`;
        for (let i = 1; i < total; i++) {
          s += `<line x1="${x0 + i * cw}" y1="${y0}" x2="${x0 + i * cw}" y2="${y0 + h}" stroke="${stroke}" stroke-width="1.5" ${dash}/>`;
        }
      } else if (kind === 'pent5_4') {
        const r = 27;
        const pts = [];
        for (let i = 0; i < 5; i++) {
          const a = (-90 + i * 72) * Math.PI / 180;
          pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
        const count = isWhole ? 5 : 4;
        for (let i = 0; i < count; i++) {
          const p1 = pts[i], p2 = pts[(i + 1) % 5];
          s += `<polygon points="${cx},${cy} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${fillDark}" stroke="${stroke}" stroke-width="1.6"/>`;
        }
      } else if (kind === 'triStep5_4') {
        const u = 22, x0 = cx - u, y0 = cy - u;
        s += `<polygon points="${x0},${y0} ${x0},${y0 + u} ${x0 + u},${y0 + u}" fill="${fillDark}" stroke="${stroke}" stroke-width="1.6"/>`;
        s += `<polygon points="${x0},${y0 + u} ${x0},${y0 + 2 * u} ${x0 + u},${y0 + 2 * u}" fill="${fillDark}" stroke="${stroke}" stroke-width="1.6"/>`;
        s += `<polygon points="${x0},${y0 + u} ${x0 + u},${y0 + u} ${x0 + u},${y0 + 2 * u}" fill="${fillDark}" stroke="${stroke}" stroke-width="1.6"/>`;
        s += `<polygon points="${x0 + u},${y0 + u} ${x0 + u},${y0 + 2 * u} ${x0 + 2 * u},${y0 + 2 * u}" fill="${fillDark}" stroke="${stroke}" stroke-width="1.6"/>`;
        if (isWhole) {
          s += `<polygon points="${x0},${y0} ${x0 + u},${y0} ${x0 + u},${y0 + u}" fill="${fillDark}" stroke="${stroke}" stroke-width="1.6"/>`;
        }
      } else if (kind === 'grid8_5') {
        const u = 13, x0 = cx - 2 * u, y0 = cy - u;
        const cells = isWhole ? [[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[1,3]] : [[0,0],[0,1],[0,2],[1,0],[1,1]];
        for (const [r, c] of cells) {
          s += `<rect x="${x0 + c * u}" y="${y0 + r * u}" width="${u}" height="${u}" fill="${fillDark}" stroke="${stroke}" stroke-width="1.5"/>`;
        }
      } else if (kind === 'circle8_5') {
        const r = 26;
        const count = isWhole ? 8 : 5;
        for (let i = 0; i < count; i++) {
          const a1 = (-90 + i * 45) * Math.PI / 180;
          const a2 = (-90 + (i + 1) * 45) * Math.PI / 180;
          const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
          s += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fillDark}" stroke="${stroke}" stroke-width="1.5"/>`;
        }
      } else if (kind === 'trap8_5') {
        const u = 15, h = 20, x0 = cx - 2.5 * u, y0 = cy - h;
        const tris = [
          [[u,0],[0,h],[2*u,h]],
          [[u,0],[2*u,h],[3*u,0]],
          [[3*u,0],[2*u,h],[4*u,h]],
          [[u,h],[0,2*h],[2*u,2*h]],
          [[u,h],[2*u,2*h],[3*u,h]],
          [[3*u,h],[2*u,2*h],[4*u,2*h]],
          [[3*u,h],[4*u,2*h],[5*u,h]],
          [[3*u,0],[4*u,h],[5*u,h]]
        ];
        const count = isWhole ? 8 : 5;
        for (let i = 0; i < count; i++) {
          const t = tris[i].map(p => `${x0 + p[0]},${y0 + p[1]}`).join(' ');
          s += `<polygon points="${t}" fill="${fillDark}" stroke="${stroke}" stroke-width="1.5"/>`;
        }
      }
      return s;
    }

    body += `<rect x="24" y="10" width="60" height="24" rx="10" fill="${fillLight}" stroke="${border}" stroke-width="1.5"/>`;
    body += `<text x="54" y="27" font-size="15" font-weight="bold" text-anchor="middle" fill="${stroke}">부분</text>`;
    body += drawPartOrWhole(partKind, false, 54, 72);

    body += `<line x1="106" y1="12" x2="106" y2="182" stroke="${border}" stroke-width="1.5" ${dash}/>`;

    choices.forEach((ch, idx) => {
      const cx = 154 + idx * 74;
      body += `<text x="${cx}" y="27" font-size="15" font-weight="bold" text-anchor="middle" fill="${stroke}">${ch.label}</text>`;
      body += drawPartOrWhole(ch.kind, true, cx, 98);
    });

    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  return '<svg viewBox="0 0 100 40" width="100" height="40" xmlns="http://www.w3.org/2000/svg"></svg>';
}

const NEW_TOOLS = {
  drawEqualDivw313: function (input) { return drawEqualDivw313(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계: 시간의 뺄셈을 잘못 계산한 친구 찾기
  T.push({
    id: 'w31301',
    name: '시간의 뺄셈을 잘못 계산한 친구 찾기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const names = R.sample(['서연', '지민', '희수', '정아', '민준', '하은', '도윤', '수아'], 2);
      const h1 = R.int(4, 11);
      const m1 = R.int(20, 55);
      const m2 = R.int(3, 15);
      const s2 = R.pick([15, 20, 25, 35, 40, 45]);
      const rightH = h1;
      const rightM = m1 - 1 - m2;
      const rightS = 60 - s2;
      const wrongH = h1 - m2 > 0 ? h1 - m2 : h1 - 1;
      const wrongM = m1 >= s2 ? m1 - s2 : m1 + 60 - s2;

      const wrongFirst = R.int(0, 1) === 0;
      const itemWrong = {
        name: names[0],
        r1: [`${h1}시`, `${m1}분`, ''],
        r2: [`${m2}분`, `${s2}초`, ''],
        res: [`${wrongH}시`, `${wrongM}분`, ''],
        op: '-'
      };
      const itemRight = {
        name: names[1],
        r1: [`${h1}시`, `${m1}분`, ''],
        r2: ['', `${m2}분`, `${s2}초`],
        res: [`${rightH}시`, `${rightM}분`, `${rightS}초`],
        op: '-'
      };
      const items = wrongFirst ? [itemWrong, itemRight] : [itemRight, itemWrong];
      const otherNames = ['민호', '유진', '태양', '채원', '준서'].filter(n => !names.includes(n));
      const { choices, answer } = H.choices(R, names[0], [names[1], ...otherNames]);

      return {
        question: '다음 중 잘못 계산한 친구를 찾아 이름을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: { mode: 'twoVertCompare', items }
        },
        choices,
        answer,
        solution: `${names[0]}${H.josa(names[0], '은는')} 시간의 단위를 맞추지 않고 계산했으므로 잘못 계산했다. 바르게 계산하면 $${rightH}$시 $${rightM}$분 $${rightS}$초이다.`
      };
    }
  });

  // 묶음 2-A (번호 3) - 3단계: 똑같이 나누어지지 않은 물건 찾기
  T.push({
    id: 'w31302',
    name: '똑같이 나누어지지 않은 것 고르기',
    pages: [3],
    level: 3,
    gen(R) {
      const kinds = R.sample(['과자', '김밥', '피자', '초콜릿', '수박'], 4);
      const askUnequal = R.int(0, 1) === 0;
      const targetIdx = R.int(0, 3);
      const labels = ['가', '나', '다', '라'];
      const items = kinds.map((k, idx) => ({
        label: labels[idx],
        kind: k,
        equal: askUnequal ? idx !== targetIdx : idx === targetIdx
      }));
      const correct = labels[targetIdx];
      const wrongs = [...labels.filter(l => l !== correct), '가, 나', '나, 다'];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: askUnequal
          ? '다음 중 똑같이 나누어지지 않은 것을 고르세요.'
          : '다음 중 똑같이 나누어진 것을 고르세요.',
        figure: {
          tool: 'drawEqualDivw313',
          input: { mode: 'foodSplit', items }
        },
        choices,
        answer,
        solution: askUnequal
          ? `${correct}는 나누어진 조각의 모양과 크기가 서로 다르므로 똑같이 나누어지지 않았다.`
          : `${correct}는 나누어진 조각의 모양과 크기가 모두 같으므로 똑같이 나누어졌다.`
      };
    }
  });

  // 묶음 2-B (번호 4) - 3단계: 똑같이 나누어진 국기 모두 찾기
  T.push({
    id: 'w31303',
    name: '똑같이 나누어진 국기 모두 찾기',
    pages: [4],
    level: 3,
    gen(R) {
      const equalFlags = ['프랑스', '이탈리아', '벨기에', '우크라이나', '인도네시아', '독일', '네덜란드', '룩셈부르크'];
      const unequalFlags = ['쿠웨이트', '체코', '콜롬비아', '라트비아', '타이', '아랍에미리트'];
      const eq2 = R.sample(equalFlags, 2);
      const uneq2 = R.sample(unequalFlags, 2);
      const four = R.shuffle([...eq2, ...uneq2]);
      const eqInOrder = four.filter(f => eq2.includes(f));
      const correct = `${eqInOrder[0]}, ${eqInOrder[1]}`;
      const pairs = [];
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          const p = `${four[i]}, ${four[j]}`;
          if (p !== correct) pairs.push(p);
        }
      }
      const { choices, answer } = H.choices(R, correct, pairs);
      return {
        question: '여러 나라의 국기입니다. 똑같이 나누어진 국기를 모두 찾은 것을 고르세요.',
        figure: {
          tool: 'drawFlagAndTalkE80H',
          input: { mode: 'flags', flags: four }
        },
        choices,
        answer,
        solution: `나누어진 부분의 모양과 크기가 같은 국기는 ${correct}이다.`
      };
    }
  });

  // 묶음 3 & 묶음 6 (번호 5, 15, 16, 17) - 2단계: 똑같이 둘/셋/넷으로 나누어진 국기 찾기
  T.push({
    id: 'w31304',
    name: '똑같이 나누어진 국기 찾기',
    pages: [5, 15, 16, 17],
    level: 2,
    gen(R) {
      const byParts = {
        2: { word: '둘', flags: ['우크라이나', '인도네시아'] },
        3: { word: '셋', flags: ['프랑스', '이탈리아', '독일', '네덜란드', '룩셈부르크', '벨기에'] },
        4: { word: '넷', flags: ['모리셔스'] }
      };
      const unearned = ['쿠웨이트', '체코', '타이', '아랍에미리트', '콜롬비아', '라트비아'];
      const targetParts = R.pick([2, 3, 4]);
      const targetFlag = R.pick(byParts[targetParts].flags);
      const otherEqualPool = [2, 3, 4]
        .filter(k => k !== targetParts)
        .flatMap(k => byParts[k].flags);
      const distractors = R.sample([...unearned, ...otherEqualPool], 5);
      const sixFlags = R.shuffle([targetFlag, ...distractors]);
      const { choices, answer } = H.choices(R, targetFlag, distractors);
      const word = byParts[targetParts].word;

      return {
        question: `똑같이 ${word}${H.josa(word, '으로')} 나누어진 국기는 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawFlagAndTalkE80H',
          input: { mode: 'flags', flags: sixFlags }
        },
        choices,
        answer,
        solution: `전체가 모양과 크기가 같게 ${word}${H.josa(word, '으로')} 나누어진 국기는 ${targetFlag}이다.`
      };
    }
  });

  // 묶음 3-B (번호 6) - 2단계: 똑같이 나누어진 국기의 개수 구하기
  T.push({
    id: 'w31305',
    name: '똑같이 나누어진 국기의 개수 세기',
    pages: [6],
    level: 2,
    gen(R) {
      const eq3 = ['독일', '프랑스', '이탈리아', '룩셈부르크', '네덜란드', '벨기에'];
      const eq2 = ['우크라이나', '인도네시아'];
      const uneq = ['아랍에미리트', '콜롬비아', '라트비아', '쿠웨이트', '체코', '타이'];
      const targetType = R.pick([2, 3]);
      const word = targetType === 3 ? '셋' : '둘';
      const targetPool = targetType === 3 ? eq3 : eq2;
      const otherPool = targetType === 3 ? [...eq2, ...uneq] : [...eq3, ...uneq];
      const maxCount = Math.min(targetPool.length, 4);
      const count = R.int(1, maxCount);
      const pickedTarget = R.sample(targetPool, count);
      const pickedOther = R.sample(otherPool, 6 - count);
      const sixFlags = R.shuffle([...pickedTarget, ...pickedOther]);

      return {
        question: `똑같이 ${word}${H.josa(word, '으로')} 나누어진 국기는 모두 몇 개인지 쓰세요.`,
        figure: {
          tool: 'drawFlagAndTalkE80H',
          input: { mode: 'flags', flags: sixFlags }
        },
        answer: count,
        solution: `똑같이 ${word}${H.josa(word, '으로')} 나누어진 국기는 ${pickedTarget.join(', ')}${H.josa(pickedTarget[pickedTarget.length - 1], '으로')} 모두 $${count}$개이다.`
      };
    }
  });

  // 묶음 4-A (번호 7, 8, 9) - 2단계: 삼각형을 똑같이 둘로 나눈 것 고르기
  T.push({
    id: 'w31306',
    name: '삼각형을 똑같이 둘로 나눈 것 찾기',
    pages: [7, 8, 9],
    level: 2,
    gen(R) {
      const dir = R.pick(['right', 'up']);
      const topPrompt = R.int(0, 1) === 0;
      const cuts = R.shuffle(['equal', 'slantTop', 'vertMid', 'cornerSlant', 'twoLines']);
      const labels = ['①', '②', '③', '④', '⑤'];
      const choicesFig = cuts.map((c, i) => ({ label: labels[i], cut: c }));
      const ansIdx = cuts.indexOf('equal') + 1;

      return {
        question: topPrompt
          ? '도형을 똑같이 둘로 나눈 것은 어느 것인지 고르세요.'
          : '똑같이 둘로 나누어진 도형은 어느 것인지 고르세요.',
        figure: {
          tool: 'drawEqualDivw313',
          input: { mode: 'triHalf', topPrompt, dir, choices: choicesFig }
        },
        choices: labels,
        answer: ansIdx,
        solution: `나누어진 두 조각의 모양과 크기가 같은 것은 ${labels[ansIdx - 1]}이다.`
      };
    }
  });

  // 묶음 4-B (번호 10) - 2단계: 원을 똑같이 둘로 나눈 조각 고르기
  T.push({
    id: 'w31307',
    name: '도형을 똑같이 둘로 나눈 한 조각 찾기',
    pages: [10],
    level: 2,
    gen(R) {
      const kinds = R.shuffle(['halfRight', 'quarter', 'threeQuarter', 'bite', 'bigChunk']);
      const labels = ['①', '②', '③', '④', '⑤'];
      const choicesFig = kinds.map((k, i) => ({ label: labels[i], kind: k }));
      const ansIdx = kinds.indexOf('halfRight') + 1;

      return {
        question: '다음 도형을 똑같이 둘로 나눈 하나는 어느 것인지 고르세요.',
        figure: {
          tool: 'drawEqualDivw313',
          input: { mode: 'circleHalf', choices: choicesFig }
        },
        choices: labels,
        answer: ansIdx,
        solution: `원을 똑같이 둘로 나누면 반원 모양이 되므로 알맞은 조각은 ${labels[ansIdx - 1]}이다.`
      };
    }
  });

  // 묶음 5 (번호 11, 12, 13, 14) - 3단계: 색종이를 똑같이 넷/여덟으로 나눈 것이 아닌 것 찾기
  T.push({
    id: 'w31308',
    name: '색종이를 똑같이 나눈 것이 아닌 것 찾기',
    pages: [11, 12, 13, 14],
    level: 3,
    gen(R) {
      const isEight = R.int(0, 2) === 0;
      const labels = ['가', '나', '다'];
      let rightPatterns, wrongPattern, shapeName, countWord;
      if (isEight) {
        shapeName = '직사각형';
        countWord = '여덟';
        rightPatterns = ['grid8', 'star8'];
        wrongPattern = 'wrong8';
      } else {
        shapeName = '정사각형';
        countWord = '넷';
        rightPatterns = R.sample(['cross4', 'diag4', 'vert4', 'vFan4'], 2);
        wrongPattern = R.pick(['wrongCross4', 'wrongVert4']);
      }
      const wrongIdx = R.int(0, 2);
      let rIdx = 0;
      const items = labels.map((lb, idx) => ({
        label: lb,
        rect: isEight,
        pattern: idx === wrongIdx ? wrongPattern : rightPatterns[rIdx++]
      }));
      const correct = labels[wrongIdx];
      const { choices, answer } = H.choices(R, correct, ['가', '나', '다', '가, 나', '나, 다']);

      return {
        question: `${shapeName} 모양의 색종이를 똑같이 ${countWord}으로 나눈 것이 아닌 것을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawEqualDivw313',
          input: { mode: 'paperFold', items }
        },
        choices,
        answer,
        solution: `${correct}는 나누어진 조각의 모양과 크기가 서로 다르므로 똑같이 ${countWord}으로 나눈 것이 아니다.`
      };
    }
  });

  // 묶음 7 (번호 18, 19) - 2단계: 똑같이 나누어진 도형 찾기
  T.push({
    id: 'w31309',
    name: '똑같이 나누어진 도형 고르기',
    pages: [18, 19],
    level: 2,
    gen(R) {
      const equalPool = ['circle4', 'triCenter3', 'triMid4', 'rectCross4'];
      const unequalPool = ['circleV3', 'triH3', 'sqCorner3', 'sqV3', 'paraWrong3'];
      const askEqual = R.int(0, 1) === 0;
      const labels = ['①', '②', '③', '④', '⑤'];
      let picked;
      if (askEqual) {
        const eq = R.pick(equalPool);
        const uneqs = R.sample(unequalPool, 4);
        picked = R.shuffle([eq, ...uneqs]);
        const ansIdx = picked.indexOf(eq) + 1;
        return {
          question: '다음 중 똑같이 나누어진 도형은 어느 것인지 고르세요.',
          figure: {
            tool: 'drawEqualDivw313',
            input: { mode: 'shapeDivs', items: picked.map((k, i) => ({ label: labels[i], kind: k })) }
          },
          choices: labels,
          answer: ansIdx,
          solution: `나누어진 조각의 모양과 크기가 모두 같은 도형은 ${labels[ansIdx - 1]}이다.`
        };
      } else {
        const uneq = R.pick(unequalPool);
        const eqs = R.sample(equalPool, 4);
        picked = R.shuffle([uneq, ...eqs]);
        const ansIdx = picked.indexOf(uneq) + 1;
        return {
          question: '다음 중 똑같이 나누어지지 않은 도형은 어느 것인지 고르세요.',
          figure: {
            tool: 'drawEqualDivw313',
            input: { mode: 'shapeDivs', items: picked.map((k, i) => ({ label: labels[i], kind: k })) }
          },
          choices: labels,
          answer: ansIdx,
          solution: `나누어진 조각의 모양과 크기가 서로 다른 도형은 ${labels[ansIdx - 1]}이다.`
        };
      }
    }
  });

  // 묶음 8 (번호 20, 21) - 1단계: 같은 크기의 조각이 몇 개인지 세기
  T.push({
    id: 'w31310',
    name: '같은 크기의 조각 수 세기',
    pages: [20, 21],
    level: 1,
    gen(R) {
      const color = R.pick(['초록', '노랑', '파랑', '분홍', '주황']);
      const type = R.pick(['pizza', 'grid', 'poly']);
      let shape, ans;
      if (type === 'pizza') {
        ans = R.pick([4, 6, 8]);
        shape = { type: 'pizza', n: ans, style: R.pick(['pizza', 'hotteok']) };
      } else if (type === 'grid') {
        const r = R.int(2, 4);
        const c = R.int(2, 4);
        ans = r * c;
        shape = { type: 'rectGrid', rows: r, cols: c, shaded: Array.from({ length: ans }, (_, i) => i), color };
      } else {
        ans = R.pick([3, 4, 5, 6, 8]);
        shape = { type: 'poly', n: ans, shaded: Array.from({ length: ans }, (_, i) => i), color };
      }

      return {
        question: '같은 크기의 조각이 모두 몇 조각인지 구하세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: { mode: 'single', shape }
        },
        answer: ans,
        solution: `전체가 똑같이 $${ans}$조각으로 나누어져 있으므로 같은 크기의 조각은 $${ans}$조각이다.`
      };
    }
  });

  // 묶음 9 (번호 22, 23) - 3단계: 도형을 똑같이 나누었는지 바르게 말한 사람 찾기
  T.push({
    id: 'w31311',
    name: '똑같이 나눈 도형을 바르게 말한 친구 찾기',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const names = R.sample(['은호', '수정', '혜리', '예성', '민준', '서연', '지훈', '하윤'], 2);
      const words = { 3: '셋', 4: '넷', 5: '다섯', 6: '여섯' };
      const rightParts = R.pick([3, 4, 6]);
      const wrongParts = R.pick([3, 4, 5, 6]);
      const rightShape = R.pick([
        { type: 'tri', split: 'center3', parts: 3 },
        { type: 'square', split: 'diagX', parts: 4 },
        { type: 'tri', split: 'mid4', parts: 4 },
        { type: 'circle', parts: rightParts }
      ]);
      const actualRightN = rightShape.parts;
      const wrongShape = R.pick([
        { type: 'circle', unequal: 'v3', parts: 3 },
        { type: 'square', split: 'uneq4', parts: 4 },
        { type: 'tri', split: 'horiz3', parts: 3 }
      ]);
      const actualWrongN = wrongShape.parts || wrongParts;

      const rightFirst = R.int(0, 1) === 0;
      const kidRight = {
        name: names[0],
        role: R.pick(['boy', 'girl']),
        shape: rightShape,
        text: [`똑같이 ${words[actualRightN]}으로`, '나누었어.']
      };
      const kidWrong = {
        name: names[1],
        role: R.pick(['boy', 'girl']),
        shape: wrongShape,
        text: [`똑같이 ${words[actualWrongN]}으로`, '나누었어.']
      };
      const kids = rightFirst ? [kidRight, kidWrong] : [kidWrong, kidRight];
      const extraNames = ['도윤', '수아', '태민', '유나'].filter(n => !names.includes(n));
      const { choices, answer } = H.choices(R, names[0], [names[1], ...extraNames]);

      return {
        question: '바르게 말한 사람을 찾아 이름을 고르세요.',
        figure: {
          tool: 'drawFlagAndTalkE80H',
          input: { mode: 'kidsTalk', layout: 'twoBelow', kids }
        },
        choices,
        answer,
        solution: `${names[0]}의 도형은 나누어진 조각의 모양과 크기가 모두 같으므로 바르게 말했다.`
      };
    }
  });

  // 묶음 10 (번호 24) - 3단계: 피자를 똑같이 n조각으로 나눈 것 찾기
  T.push({
    id: 'w31312',
    name: '피자를 똑같이 나눈 것 찾기',
    pages: [24],
    level: 3,
    gen(R) {
      const targetN = R.pick([4, 6, 8]);
      
      const style = R.pick(['pizza', 'hotteok']);
      const itemName = style === 'pizza' ? '피자' : '호떡';
      const labels = ['가', '나', '다'];
      const correctIdx = R.int(0, 2);
      const rest = R.shuffle([4, 6, 8].filter(v => v !== targetN));
      let k = 0;
      const shapes = labels.map((lb, idx) => ({ label: lb, shape: { type: 'pizza', n: idx === correctIdx ? targetN : rest[k++], style } }));

      const correct = labels[correctIdx];
      const { choices, answer } = H.choices(R, correct, ['가', '나', '다', '가, 나', '나, 다']);

      return {
        question: `${itemName}${H.josa(itemName, '을를')} 똑같이 $${targetN}$조각으로 나눈 것을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawFracChoicesE81H',
          input: { mode: 'wholeFind', items: shapes }
        },
        choices,
        answer,
        solution: `${itemName} 한 판을 똑같이 $${targetN}$조각으로 나눈 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 11 (번호 25) - 4단계: 그림을 보고 분수의 뜻과 분수 나타내기
  T.push({
    id: 'w31313',
    name: '색칠한 부분을 분수로 나타내기 (1)',
    pages: [25],
    level: 4,
    gen(R) {
      const color = R.pick(['파랑', '초록', '분홍', '주황', '보라']);
      const den = R.pick([6, 8, 9, 10]);
      const num = R.int(2, den - 1);
      let shape;
      if (den === 8) {
        shape = { type: 'rectGrid', rows: 2, cols: 4, shaded: Array.from({ length: num }, (_, i) => i), color };
      } else if (den === 6) {
        shape = { type: 'poly', n: 6, shaded: Array.from({ length: num }, (_, i) => i), color };
      } else if (den === 9) {
        shape = { type: 'rectGrid', rows: 3, cols: 3, shaded: Array.from({ length: num }, (_, i) => i), color };
      } else {
        shape = { type: 'rectGrid', rows: 2, cols: 5, shaded: Array.from({ length: num }, (_, i) => i), color };
      }

      const correct = `$${den}$, $${num}$, $\\frac{${num}}{${den}}$`;
      const wrongs = [
        `$${num}$, $${den}$, $\\frac{${num}}{${den}}$`,
        `$${den}$, $${den - num}$, $\\frac{${den - num}}{${den}}$`,
        `$${den}$, $${num}$, $\\frac{${den}}{${num}}$`,
        `$${den - num}$, $${num}$, $\\frac{${num}}{${den}}$`,
        `$${den}$, $${num + 1}$, $\\frac{${num + 1}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: {
            mode: 'single',
            shape,
            footerLines: [
              '색칠한 부분은 전체를 똑같이 [㉠](으)로 나눈',
              '것 중의 [㉡]이고, 분수로 나타내면 [㉢]입니다.'
            ]
          }
        },
        choices,
        answer,
        solution: `전체를 똑같이 $${den}$${H.josa(den, '으로')} 나눈 것 중의 $${num}$이므로 분수로 나타내면 $\\frac{${num}}{${den}}$이다.`
      };
    }
  });

  // 묶음 12 (번호 26) - 2단계: 그림을 보고 분수의 뜻과 분수 나타내기
  T.push({
    id: 'w31314',
    name: '색칠한 부분을 분수로 나타내기 (2)',
    pages: [26],
    level: 2,
    gen(R) {
      const color = R.pick(['파랑', '초록', '분홍', '노랑', '주황']);
      const den = R.pick([3, 4, 5, 6]);
      const num = R.int(1, den - 1);
      const shape = den === 4
        ? { type: 'rectGrid', rows: 2, cols: 2, shaded: Array.from({ length: num }, (_, i) => i), color }
        : { type: 'poly', n: den, shaded: Array.from({ length: num }, (_, i) => i), color };

      const correct = `$${den}$, $${num}$, $\\frac{${num}}{${den}}$`;
      const wrongs = [
        `$${num}$, $${den}$, $\\frac{${num}}{${den}}$`,
        `$${den}$, $${den - num}$, $\\frac{${den - num}}{${den}}$`,
        `$${den}$, $${num}$, $\\frac{${den}}{${num}}$`,
        `$${den + 1}$, $${num}$, $\\frac{${num}}{${den + 1}}$`,
        `$${den - num}$, $${num}$, $\\frac{${num}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: {
            mode: 'single',
            shape,
            footerLines: [
              '색칠한 부분은 전체를 똑같이 [㉠](으)로 나눈',
              '것 중의 [㉡]이고, 분수로 나타내면 [㉢]입니다.'
            ]
          }
        },
        choices,
        answer,
        solution: `전체를 똑같이 $${den}$${H.josa(den, '으로')} 나눈 것 중의 $${num}$이므로 분수로 나타내면 $\\frac{${num}}{${den}}$이다.`
      };
    }
  });

  // 묶음 13 (번호 27, 28) - 3단계: 주어진 분수만큼 색칠한 도형 고르기
  T.push({
    id: 'w31315',
    name: '주어진 분수만큼 색칠한 도형 찾기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const color = R.pick(['초록', '보라', '분홍', '파랑', '주황']);
      const useFour = R.int(0, 1) === 0;
      if (useFour) {
        const num = R.int(1, 3);
        const wrongNum = num === 2 ? 1 : 2;
        const bad = R.int(0, 2);
        const sh1 = R.sample([0, 1, 2, 3], bad === 0 ? wrongNum : num);
        const sh2 = R.sample([0, 1, 2, 3], bad === 1 ? wrongNum : num);
        const sh3 = R.sample([0, 1, 2, 3], bad === 2 ? wrongNum : num);
        const good = ['가', '나', '다'].filter((x, k) => k !== bad).join(', ');
        const items = [
          { label: '가', type: 'diamond4', shaded: sh1, color },
          { label: '나', type: 'tri4', shaded: sh2, color },
          { label: '다', type: 'h4', shaded: sh3, color }
        ];
        const { choices, answer } = H.choices(R, good, ['가', '나', '다', '가, 나', '나, 다', '가, 다'].filter(x => x !== good));
        return {
          question: '분수에 맞게 색칠한 것을 모두 찾은 것을 고르세요.',
          figure: {
            tool: 'drawFracE93H',
            input: { mode: 'ribbon', frac: [num, 4], items }
          },
          choices,
          answer,
          solution: `전체를 똑같이 $4$로 나눈 것 중 $${num}$만큼 색칠한 것은 ${good}이다. ${['가', '나', '다'][bad]}${H.josa(['가', '나', '다'][bad], '은는')} 색칠한 칸 수가 다르다.`
        };
      } else {
        const den = R.pick([6, 8]);
        const num = R.int(2, den - 1);
        const shRight = Array.from({ length: num }, (_, i) => i);
        const shWrong = Array.from({ length: num - 1 }, (_, i) => i);
        const rightShape = den === 8
          ? { type: 'rectGrid', rows: 2, cols: 4, shaded: shRight, color }
          : { type: 'rectGrid', rows: 2, cols: 3, shaded: shRight, color };
        const wrongCircle = { type: 'circle', n: den - 1, shaded: shWrong, color };
        const wrongTri = { type: 'triGrid', rows: 2, shaded: 4 * num === 3 * den ? [0] : [0, 1, 2], color };

        const shapes = [rightShape, wrongCircle, wrongTri];
        const order = R.shuffle([0, 1, 2]);
        const labels = ['가', '나', '다'];
        const items = order.map((idx, i) => ({ label: labels[i], shape: shapes[idx] }));
        const correct = labels[order.indexOf(0)];
        const { choices, answer } = H.choices(R, correct, ['가', '나', '다', '가, 나', '나, 다']);

        return {
          question: '주어진 분수만큼 색칠한 것을 찾아 기호를 고르세요.',
          figure: {
            tool: 'drawFracChoicesE81H',
            input: { mode: 'ribbon', color, prompt: { frac: [num, den] }, items }
          },
          choices,
          answer,
          solution: `전체를 똑같이 $${den}$${H.josa(den, '으로')} 나눈 것 중 $${num}$칸을 색칠한 도형은 ${correct}이다.`
        };
      }
    }
  });

  // 묶음 14 (번호 29, 30, 31) - 2단계: 색칠한 부분을 분수로 쓰고 읽기
  T.push({
    id: 'w31316',
    name: '색칠한 부분을 분수로 나타내고 읽기 (1)',
    pages: [29, 30, 31],
    level: 2,
    gen(R) {
      const color = R.pick(['파랑', '초록', '분홍', '주황', '노랑']);
      const kind = R.pick(['tri4', 'grid6', 'grid8', 'grid10', 'poly5']);
      let den, num, shape;
      if (kind === 'tri4') {
        den = 4;
        num = R.int(1, 3);
        shape = { type: 'triGrid', rows: 2, shaded: R.sample([0, 1, 2, 3], num), color };
      } else if (kind === 'grid6') {
        den = 6;
        num = R.int(1, 5);
        shape = { type: 'rectGrid', rows: 2, cols: 3, shaded: R.sample([0, 1, 2, 3, 4, 5], num), color };
      } else if (kind === 'grid8') {
        den = 8;
        num = R.int(1, 7);
        shape = { type: 'rectGrid', rows: 2, cols: 4, shaded: R.sample([0, 1, 2, 3, 4, 5, 6, 7], num), color };
      } else if (kind === 'grid10') {
        den = 10;
        num = R.int(1, 9);
        shape = { type: 'rectGrid', rows: 2, cols: 5, shaded: R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], num), color };
      } else {
        den = 5;
        num = R.int(1, 4);
        shape = { type: 'poly', n: 5, shaded: R.sample([0, 1, 2, 3, 4], num), color };
      }

      const comp = den - num;
      const correct = `쓰기: $\\frac{${num}}{${den}}$, 읽기: $${den}$분의 $${num}$`;
      const wrongs = [
        `쓰기: $\\frac{${num}}{${den}}$, 읽기: $${num}$분의 $${den}$`,
        `쓰기: $\\frac{${den}}{${num}}$, 읽기: $${den}$분의 $${num}$`,
        `쓰기: $\\frac{${comp}}{${den}}$, 읽기: $${den}$분의 $${comp}$`,
        `쓰기: $\\frac{${comp}}{${den}}$, 읽기: $${comp}$분의 $${den}$`,
        `쓰기: $\\frac{${num}}{${den + 1}}$, 읽기: $${den + 1}$분의 $${num}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '전체에 대하여 색칠한 부분의 크기를 분수로 쓰고 읽은 것으로 바른 것을 고르세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: { mode: 'single', shape }
        },
        choices,
        answer,
        solution: `전체를 똑같이 $${den}$${H.josa(den, '으로')} 나눈 것 중의 $${num}$이므로 $\\frac{${num}}{${den}}$이라 쓰고 $${den}$분의 $${num}$${H.josa(num, '이다') === '이다' ? '이라고' : '라고'} 읽는다.`
      };
    }
  });

  // 묶음 15 (번호 32) - 3단계: 복합 분할 도형에서 색칠한 부분을 분수로 쓰고 읽기
  T.push({
    id: 'w31317',
    name: '색칠한 부분을 분수로 나타내고 읽기 (2)',
    pages: [32],
    level: 3,
    gen(R) {
      const color = R.pick(['초록', '주황', '분홍', '파랑', '보라']);
      const modeKind = R.pick(['tri9', 'diag8', 'hex6']);
      let den, num, shape;
      if (modeKind === 'tri9') {
        den = 9;
        num = R.int(2, 7);
        shape = { type: 'triGrid', rows: 3, shaded: R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8], num), color };
      } else if (modeKind === 'diag8') {
        den = 8;
        num = R.int(3, 7);
        shape = { type: 'rectGrid', rows: 2, cols: 4, shaded: R.sample([0, 1, 2, 3, 4, 5, 6, 7], num), color };
      } else {
        den = 6;
        num = R.int(2, 5);
        shape = { type: 'poly', n: 6, shaded: R.sample([0, 1, 2, 3, 4, 5], num), color };
      }
      const comp = den - num;
      const correct = `쓰기: $\\frac{${num}}{${den}}$, 읽기: $${den}$분의 $${num}$`;
      const wrongs = [
        `쓰기: $\\frac{${num}}{${den}}$, 읽기: $${num}$분의 $${den}$`,
        `쓰기: $\\frac{${den}}{${num}}$, 읽기: $${den}$분의 $${num}$`,
        `쓰기: $\\frac{${comp}}{${den}}$, 읽기: $${den}$분의 $${comp}$`,
        `쓰기: $\\frac{${comp}}{${den}}$, 읽기: $${comp}$분의 $${den}$`,
        `쓰기: $\\frac{${num}}{${den + 1}}$, 읽기: $${den + 1}$분의 $${num}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '다음 그림에서 색칠한 부분은 전체의 얼마인지 분수로 나타내고 읽은 것을 고르세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: { mode: 'single', shape }
        },
        choices,
        answer,
        solution: `전체는 똑같은 크기의 작은 조각 $${den}$개로 이루어져 있고, 그중 $${num}$칸이 색칠되어 있으므로 $\\frac{${num}}{${den}}$이라 쓰고 $${den}$분의 $${num}$${H.josa(num, '이다') === '이다' ? '이라고' : '라고'} 읽는다.`
      };
    }
  });

  // 묶음 16 (번호 33) - 3단계: 남아 있는 피자(호떡)를 분수로 나타내기
  T.push({
    id: 'w31318',
    name: '남아 있는 양을 분수로 나타내기',
    pages: [33],
    level: 3,
    gen(R) {
      const total = R.pick([4, 6, 8]);
      const filled = R.int(1, total - 1);
      const style = R.pick(['pizza', 'hotteok']);
      const foodName = style === 'pizza' ? '피자' : '호떡';
      const eaten = total - filled;

      const correct = `$\\frac{${filled}}{${total}}$`;
      const wrongs = [
        `$\\frac{${eaten}}{${total}}$`,
        `$\\frac{${total}}{${filled}}$`,
        `$\\frac{${filled}}{${total + 1}}$`,
        `$\\frac{${filled + 1 <= total ? filled + 1 : 1}}{${total + 2}}$`,
        `$\\frac{1}{${total + 1}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `남아 있는 ${foodName}는 전체의 얼마인지 그림을 보고 분수로 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawFracShapeE81H',
          input: { mode: 'single', shape: { type: 'pizza', total, filled, style } }
        },
        choices,
        answer,
        solution: `전체를 똑같이 $${total}$조각으로 나눈 것 중 $${filled}$조각이 남아 있으므로 전체의 $\\frac{${filled}}{${total}}$이다.`
      };
    }
  });

  // 묶음 17 (번호 34) - 2단계: 그림을 보고 분수의 분자 구하기
  T.push({
    id: 'w31319',
    name: '그림을 보고 분수의 빈칸 채우기',
    pages: [34],
    level: 2,
    gen(R) {
      const color = R.pick(['초록', '파랑', '분홍', '주황', '노랑']);
      const gridSpec = R.pick([
        { rows: 2, cols: 5, den: 10 },
        { rows: 2, cols: 4, den: 8 },
        { rows: 2, cols: 3, den: 6 },
        { rows: 3, cols: 3, den: 9 }
      ]);
      const den = gridSpec.den;
      const num = R.int(1, den - 1);
      const shaded = Array.from({ length: num }, (_, i) => i);

      return {
        question: '색칠한 부분은 전체의 얼마인지 그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: {
            mode: 'single',
            shape: { type: 'rectGrid', rows: gridSpec.rows, cols: gridSpec.cols, shaded, color },
            footerLines: [`[□/${den}]`]
          }
        },
        answer: num,
        solution: `전체를 똑같이 $${den}$칸으로 나눈 것 중 $${num}$칸에 색칠되어 있으므로 $\\frac{${num}}{${den}}$이다. 따라서 □ 안에 알맞은 수는 $${num}$이다.`
      };
    }
  });

  // 묶음 18 (번호 35, 36) - 3단계: 문장으로 주어진 상황에서 먹은 양을 분수로 나타내기
  T.push({
    id: 'w31320',
    name: '먹은 양을 분수로 나타내기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const name = R.pick(['희영', '인경', '민준', '서연', '하윤', '도윤', '지호', '수아']);
      const food = R.pick([
        { item: '빈대떡', unit: '장' },
        { item: '사과', unit: '개' },
        { item: '피자', unit: '판' },
        { item: '케이크', unit: '개' },
        { item: '김밥', unit: '줄' },
        { item: '초콜릿', unit: '개' }
      ]);
      const den = R.int(4, 10);
      const num = R.int(1, den - 1);
      const left = den - num;

      const correct = `$\\frac{${num}}{${den}}$`;
      const wrongs = [
        `$\\frac{${left}}{${den}}$`,
        `$\\frac{${den}}{${num}}$`,
        `$\\frac{${num}}{${den + 1}}$`,
        `$\\frac{${num + 1}}{${den + 1}}$`,
        `$\\frac{1}{${den + 2}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} ${food.item} 한 ${food.unit}${H.josa(food.unit, '을를')} 똑같이 $${den}$조각으로 나누어 그중 $${num}$조각을 먹었습니다. ${name}${H.josa(name, '은는') === '은' ? '이가' : '가'} 먹은 ${food.item}${H.josa(food.item, '은는')} 전체의 몇 분의 몇인지 고르세요.`,
        choices,
        answer,
        solution: `전체를 똑같이 $${den}$조각으로 나눈 것 중 $${num}$조각을 먹었으므로 전체의 $\\frac{${num}}{${den}}$이다.`
      };
    }
  });

  // 묶음 19 (번호 37, 38, 39, 40, 41, 42) - 2단계: 색칠한 부분과 색칠하지 않은 부분을 분수로 나타내기
  T.push({
    id: 'w31321',
    name: '색칠한 부분과 색칠하지 않은 부분을 분수로 나타내기',
    pages: [37, 38, 39, 40, 41, 42],
    level: 2,
    gen(R) {
      const color = R.pick(['파랑', '초록', '분홍', '주황', '보라']);
      const variant = R.pick(['grid9', 'diag8', 'hex3', 'poly6', 'grid10']);
      let den, num, shape;
      if (variant === 'grid9') {
        den = 9;
        num = R.int(2, 7);
        shape = { type: 'rectGrid', rows: 3, cols: 3, shaded: R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8], num), color };
      } else if (variant === 'diag8') {
        den = 8;
        num = R.int(2, 6);
        shape = { type: 'rectGrid', rows: 2, cols: 4, shaded: R.sample([0, 1, 2, 3, 4, 5, 6, 7], num), color };
      } else if (variant === 'hex3') {
        den = 3;
        num = R.pick([1, 2]);
        shape = { type: 'poly', n: 3, shaded: R.sample([0, 1, 2], num), color };
      } else if (variant === 'poly6') {
        den = 6;
        num = R.int(1, 5);
        shape = { type: 'poly', n: 6, shaded: R.sample([0, 1, 2, 3, 4, 5], num), color };
      } else {
        den = 10;
        num = R.int(2, 8);
        shape = { type: 'rectGrid', rows: 2, cols: 5, shaded: R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], num), color };
      }
      const unshaded = den - num;
      const correct = `㉠ $\\frac{${num}}{${den}}$, ㉡ $\\frac{${unshaded}}{${den}}$`;
      const wrongs = [
        `㉠ $\\frac{${unshaded}}{${den}}$, ㉡ $\\frac{${num}}{${den}}$`,
        `㉠ $\\frac{${num}}{${unshaded}}$, ㉡ $\\frac{${unshaded}}{${num}}$`,
        `㉠ $\\frac{${den}}{${num}}$, ㉡ $\\frac{${den}}{${unshaded}}$`,
        `㉠ $\\frac{${num}}{${den + 1}}$, ㉡ $\\frac{${unshaded}}{${den + 1}}$`,
        `㉠ $\\frac{${num + 1}}{${den}}$, ㉡ $\\frac{${unshaded - 1 > 0 ? unshaded - 1 : 1}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '색칠한 부분(㉠)과 색칠하지 않은 부분(㉡)을 각각 전체의 얼마인지 분수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: {
            mode: 'single',
            shape,
            cards: [{ color, label: '㉠' }, { label: '㉡' }]
          }
        },
        choices,
        answer,
        solution: `전체를 똑같이 $${den}$${H.josa(den, '으로')} 나눈 것 중 색칠한 부분은 $${num}$칸이므로 $\\frac{${num}}{${den}}$이고, 색칠하지 않은 부분은 $${unshaded}$칸이므로 $\\frac{${unshaded}}{${den}}$이다.`
      };
    }
  });

  // 묶음 20 (번호 43, 44, 45, 46) - 3단계: 점판에서 단위분수 부분을 보고 전체를 바르게 그린 것 찾기
  T.push({
    id: 'w31322',
    name: '부분을 보고 전체를 바르게 그린 것 찾기',
    pages: [43, 44, 45, 46],
    level: 3,
    gen(R) {
      const den = R.pick([3, 4, 5]);
      const rightFirst = R.int(0, 1) === 0;
      const color = R.pick(['보라', '초록', '파랑', '주황', '분홍']);
      const wRight = den;
      const wWrong = R.pick([den - 1, den + 1]);
      const part = [[1, 1], [2, 1], [2, 2], [1, 2]];
      const makeRect = (w) => [[1, 1], [1 + w, 1], [1 + w, 2], [1, 2]];

      const boards = [
        {
          label: '가',
          cols: 8,
          rows: 4,
          part,
          color,
          whole: makeRect(rightFirst ? wRight : wWrong),
          frac: [1, den]
        },
        {
          label: '나',
          cols: 8,
          rows: 4,
          part,
          color,
          whole: makeRect(rightFirst ? wWrong : wRight),
          frac: [1, den]
        }
      ];
      const correct = rightFirst ? '가' : '나';
      const { choices, answer } = H.choices(R, correct, ['가', '나', '가, 나', '둘 다 아닙니다', '알 수 없습니다']);

      return {
        question: '색칠한 부분을 보고 전체를 바르게 그린 것을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawFracChoicesE81H',
          input: { mode: 'dotBoard', boards }
        },
        choices,
        answer,
        solution: `색칠한 부분이 전체의 $\\frac{1}{${den}}$이므로 전체는 색칠한 부분과 같은 모양이 $${den}$개 있어야 한다. 따라서 바르게 그린 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 21 (번호 47, 48) - 4단계: 부분을 보고 알맞은 전체 도형 찾기
  T.push({
    id: 'w31323',
    name: '부분을 보고 전체 도형 찾기',
    pages: [47, 48],
    level: 4,
    gen(R) {
      const group5 = [
        { kind: 'rectV5_4', den: 5, num: 4 },
        { kind: 'pent5_4', den: 5, num: 4 },
        { kind: 'triStep5_4', den: 5, num: 4 }
      ];
      const group8 = [
        { kind: 'grid8_5', den: 8, num: 5 },
        { kind: 'circle8_5', den: 8, num: 5 },
        { kind: 'trap8_5', den: 8, num: 5 }
      ];
      const group = R.pick([group5, group8]);
      const target = R.pick(group);
      const shuffled = R.shuffle(group);
      const tp = shuffled.findIndex(g => g.kind === 'trap8_5');
      if (tp === 2) { const k = R.int(0, 1); const t = shuffled[k]; shuffled[k] = shuffled[2]; shuffled[2] = t; }
      const labels = ['가', '나', '다'];
      const choicesFig = shuffled.map((g, i) => ({ label: labels[i], kind: g.kind }));
      const correct = labels[shuffled.findIndex(g => g.kind === target.kind)];
      const { choices, answer } = H.choices(R, correct, ['가', '나', '다', '가, 나', '나, 다']);

      return {
        question: `부분은 전체를 똑같이 $${target.den}$${H.josa(target.den, '으로')} 나눈 것 중의 $${target.num}$입니다. 알맞은 전체 도형을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawEqualDivw313',
          input: { mode: 'partWholePair', partKind: target.kind, choices: choicesFig }
        },
        choices,
        answer,
        solution: `부분이 $${target.num}$조각이므로 크기가 같은 조각 $${target.den - target.num}$개를 더 붙여 전체가 $${target.den}$조각이 되는 도형은 ${correct}이다.`
      };
    }
  });

  // 묶음 22 (번호 49, 50) - 2단계: 주어진 단위분수만큼 색칠한 도형 찾기
  T.push({
    id: 'w31324',
    name: '주어진 단위분수만큼 색칠한 것 찾기',
    pages: [49, 50],
    level: 2,
    gen(R) {
      const color = R.pick(['보라', '파랑', '초록', '분홍', '주황']);
      const spec = R.pick([
        { type: 'circle', n: 4, den: 4 },
        { type: 'circle', n: 6, den: 6 },
        { type: 'circle', n: 8, den: 8 },
        { type: 'rectGrid', rows: 3, cols: 3, den: 9 },
        { type: 'rectGrid', rows: 2, cols: 3, den: 6 },
        { type: 'rectGrid', rows: 2, cols: 4, den: 8 }
      ]);
      const den = spec.den;
      const makeShape = (cnt) => {
        const shaded = R.sample(Array.from({ length: den }, (_, i) => i), cnt);
        if (spec.type === 'circle') return { type: 'circle', n: den, shaded, color };
        return { type: 'rectGrid', rows: spec.rows, cols: spec.cols, shaded, color };
      };
      const counts = R.shuffle([1, 2, 3, 4, Math.min(den, 5)]);
      const choicesFig = counts.map(c => makeShape(c));
      const ansIdx = counts.indexOf(1) + 1;
      const promptShape = spec.type === 'circle'
        ? { type: 'circle', n: den, shaded: [], color }
        : { type: 'rectGrid', rows: spec.rows, cols: spec.cols, shaded: [], color };

      return {
        question: '주어진 단위분수만큼 색칠한 것은 어느 것인지 고르세요.',
        figure: {
          tool: 'drawFracChoicesE81H',
          input: {
            mode: 'choices5',
            prompt: { frac: [1, den], shape: promptShape },
            choices: choicesFig
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx,
        solution: `$\\frac{1}{${den}}$은 전체를 똑같이 $${den}$${H.josa(den, '으로')} 나눈 것 중의 $1$이므로 $1$칸만 색칠한 ${['①', '②', '③', '④', '⑤'][ansIdx - 1]}이다.`
      };
    }
  });

  // 묶음 23 (번호 51, 52) - 2단계: 분수 막대를 보고 단위분수가 몇 개인지 구하기
  T.push({
    id: 'w31325',
    name: '분수 막대를 보고 단위분수의 개수 구하기',
    pages: [51, 52],
    level: 2,
    gen(R) {
      const color = R.pick(['분홍', '파랑', '초록', '주황', '보라']);
      const den = R.int(5, 10);
      const num = R.int(2, den - 1);
      const showThree = R.int(0, 1) === 0;
      let bars;
      if (showThree) {
        const extra = num < den - 1 ? num + 1 : num - 1;
        bars = [
          { frac: [1, den], total: den, filled: 1, color },
          { frac: [num, den], total: den, filled: num, color },
          { frac: [extra, den], total: den, filled: extra, color }
        ];
      } else {
        bars = [
          { frac: [num, den], total: den, filled: num, color },
          { frac: [1, den], total: den, filled: 1, color }
        ];
      }

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: {
            mode: 'bars',
            bars,
            footerLines: [`[${num}/${den}]${H.josa(num, '은는')} [1/${den}]이 [□]개입니다.`]
          }
        },
        answer: num,
        solution: `$\\frac{${num}}{${den}}$${H.josa(num, '은는')} $\\frac{1}{${den}}$이 $${num}$개 모인 수이므로 □ 안에 알맞은 수는 $${num}$이다.`
      };
    }
  });

  // 묶음 24 (번호 53, 54, 55, 56) - 2단계: 단위분수 고르기
  T.push({
    id: 'w31326',
    name: '단위분수 찾기',
    pages: [53, 54, 55, 56],
    level: 2,
    gen(R) {
      const dens = R.sample([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 20], 5);
      const unitDen = dens[0];
      const correct = `$\\frac{1}{${unitDen}}$`;
      const wrongs = dens.slice(1).map(d => {
        const n = R.int(2, d - 1);
        return `$\\frac{${n}}{${d}}$`;
      });
      // 오답 후보 보충
      wrongs.push(`$\\frac{2}{${unitDen + 4}}$`, `$\\frac{3}{${unitDen + 5}}$`, `$\\frac{2}{${unitDen + 1}}$`, `$\\frac{3}{${unitDen + 2}}$`);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '다음 중 단위분수를 고르세요.',
        choices,
        answer,
        solution: `분자가 $1$인 분수를 단위분수라고 하므로 단위분수는 $\\frac{1}{${unitDen}}$이다.`
      };
    }
  });

  // 묶음 25-A (번호 57) - 2단계: 단위분수가 몇 개이면 어떤 분수인지 구하기
  T.push({
    id: 'w31327',
    name: '단위분수의 개수로 분수 나타내기',
    pages: [57],
    level: 2,
    gen(R) {
      const den = R.int(4, 12);
      const num = R.int(2, den - 1);
      const comp = den - num;
      const correct = `$\\frac{${num}}{${den}}$`;
      const wrongs = [
        `$\\frac{1}{${den}}$`,
        `$\\frac{${num}}{${den + 2}}$`,
        `$\\frac{${den}}{${num}}$`,
        `$\\frac{1}{${den + 1}}$`,
        `$\\frac{${comp}}{${den}}$`,
        `$\\frac{${num}}{${den + 1}}$`,
        `$\\frac{${num + 1}}{${den + 2}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠ 안에 알맞은 분수를 고르세요.',
        figure: {
          tool: 'drawFracBoxE81H',
          input: {
            mode: 'lines',
            rounded: true,
            lines: [`[1/${den}]이 ${num}개이면 [㉠]입니다.`]
          }
        },
        choices,
        answer,
        solution: `$\\frac{1}{${den}}$이 $${num}$개이면 $\\frac{${num}}{${den}}$이다.`
      };
    }
  });

  // 묶음 25-B (번호 58) - 2단계: 주어진 분수가 단위분수 몇 개인지 구하기
  T.push({
    id: 'w31328',
    name: '분수가 단위분수 몇 개인지 구하기',
    pages: [58],
    level: 2,
    gen(R) {
      const den = R.int(3, 12);
      const num = R.int(2, den - 1);

      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracBoxE81H',
          input: {
            mode: 'lines',
            rounded: true,
            lines: [`[${num}/${den}]${H.josa(num, '은는')} [1/${den}]이 [□]개입니다.`]
          }
        },
        answer: num,
        solution: `$\\frac{${num}}{${den}}$${H.josa(num, '은는')} $\\frac{1}{${den}}$이 $${num}$개 모인 분수이므로 □ 안에 알맞은 수는 $${num}$이다.`
      };
    }
  });

  // 묶음 26 (번호 59, 60) - 4단계: 조건에 맞는 단위분수 구하기
  T.push({
    id: 'w31329',
    name: '조건에 맞는 단위분수 찾기',
    pages: [59, 60],
    level: 4,
    gen(R) {
      const den = R.int(3, 15);
      const useSum = R.int(0, 1) === 0;
      const val = useSum ? den + 1 : den - 1;
      const condLine = useSum
        ? `• 분자와 분모의 합이 ${val}입니다.`
        : `• 분모와 분자의 차가 ${val}입니다.`;
      const correct = `$\\frac{1}{${den}}$`;
      const wrongs = [
        `$\\frac{1}{${val}}$`,
        `$\\frac{${den}}{1}$`,
        `$\\frac{1}{${den + 1}}$`,
        `$\\frac{2}{${den}}$`,
        `$\\frac{1}{${den > 2 ? den - 1 : den + 2}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '조건에 맞는 분수를 고르세요.',
        figure: {
          tool: 'drawFracBoxE81H',
          input: {
            mode: 'lines',
            rounded: true,
            lines: [
              '• 단위분수입니다.',
              condLine
            ]
          }
        },
        choices,
        answer,
        solution: `단위분수는 분자가 $1$인 분수이다. ${useSum ? `분자와 분모의 합이 $${val}$이므로 분모는 $${val}-1=${den}$` : `분모와 분자의 차가 $${val}$이므로 분모는 $${val}+1=${den}$`}이다. 따라서 조건에 맞는 분수는 $\\frac{1}{${den}}$이다.`
      };
    }
  });

  // 묶음 27 (번호 61, 62) - 2단계: 국기나 모눈 그림을 보고 색칠한 부분을 분수로 나타내기
  T.push({
    id: 'w31330',
    name: '그림을 보고 전체의 얼마인지 분수로 나타내기',
    pages: [61, 62],
    level: 2,
    gen(R) {
      const useFlag = R.int(0, 1) === 0;
      let shape, footerLines, den, num, desc;
      if (useFlag) {
        const flagSpec = R.pick([
          { bands: ['빨강', '흰색', '빨강'], dir: 'h', askColor: '빨간색', num: 2, den: 3 },
          { bands: ['빨강', '흰색', '빨강'], dir: 'h', askColor: '하얀색', num: 1, den: 3 },
          { bands: ['파랑', '흰색', '파랑'], dir: 'h', askColor: '파란색', num: 2, den: 3 },
          { bands: ['초록', '흰색', '초록'], dir: 'v', askColor: '초록색', num: 2, den: 3 },
          { bands: ['초록', '흰색', '초록'], dir: 'v', askColor: '하얀색', num: 1, den: 3 }
        ]);
        den = flagSpec.den;
        num = flagSpec.num;
        desc = `${flagSpec.askColor} 부분`;
        shape = { type: 'flag', bands: flagSpec.bands, dir: flagSpec.dir };
        footerLines = [`${desc}은 전체의 [㉠]입니다.`];
      } else {
        const color = R.pick(['주황', '초록', '파랑', '분홍', '보라']);
        const g = R.pick([
          { r: 3, c: 3, den: 9 },
          { r: 2, c: 4, den: 8 },
          { r: 2, c: 3, den: 6 },
          { r: 2, c: 5, den: 10 }
        ]);
        den = g.den;
        num = R.int(2, den - 1);
        desc = '색칠한 부분';
        const shaded = R.sample(Array.from({ length: den }, (_, i) => i), num);
        shape = { type: 'rectGrid', rows: g.r, cols: g.c, shaded, color };
        footerLines = ['색칠한 부분은 전체의 [㉠]입니다.'];
      }
      const comp = den - num;
      const correct = `$\\frac{${num}}{${den}}$`;
      const wrongs = [
        `$\\frac{${comp}}{${den}}$`,
        `$\\frac{${den}}{${num}}$`,
        `$\\frac{${num}}{${den + 1}}$`,
        `$\\frac{${num + 1}}{${den + 1}}$`,
        `$\\frac{1}{${den + 2}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠ 안에 알맞은 분수를 고르세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: { mode: 'single', shape, footerLines }
        },
        choices,
        answer,
        solution: `전체를 똑같이 $${den}$${H.josa(den, '으로')} 나눈 것 중 ${desc}은 $${num}$칸이므로 전체의 $\\frac{${num}}{${den}}$이다.`
      };
    }
  });

  return {
    unit: 'w313',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w313',e)}}
