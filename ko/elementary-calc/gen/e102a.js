// ---- e102a
if(!CALLS['e102a']){CALLS['e102a']=1;try{
function drawItemIcone102a(kind, cx, cy, s, color) {
  const C = {
    '빨강': ['#ff5a5a', '#c92a2a'],
    '주황': ['#ff922b', '#d9480f'],
    '노랑': ['#ffd43b', '#f08c00'],
    '초록': ['#51cf66', '#2b8a3e'],
    '파랑': ['#4dabf7', '#1864ab'],
    '분홍': ['#f783ac', '#a61e4d'],
    '보라': ['#cc5de8', '#862e9c'],
    '갈색': ['#c08552', '#7f4f24']
  }[color] || ['#ff6b6b', '#c92a2a'];
  const f = C[0], st = C[1];
  if (kind === '사과') {
    return `<circle cx="${cx}" cy="${cy + 1}" r="${s}" fill="${f}" stroke="${st}" stroke-width="1.2"/>` +
      `<path d="M${cx} ${cy - s + 2} Q${cx + 3} ${cy - s - 4} ${cx + 6} ${cy - s - 1}" stroke="#2b8a3e" stroke-width="1.5" fill="none"/>`;
  }
  if (kind === '귤') {
    return `<ellipse cx="${cx}" cy="${cy + 1}" rx="${s * 1.1}" ry="${s * 0.9}" fill="#ff922b" stroke="#d9480f" stroke-width="1.2"/>` +
      `<circle cx="${cx}" cy="${cy - s * 0.7}" r="2.2" fill="#51cf66"/>`;
  }
  if (kind === '풍선') {
    return `<path d="M${cx - s} ${cy - s * 0.4} Q${cx} ${cy - s} ${cx + s} ${cy - s * 0.4} Q${cx + s * 0.8} ${cy + s} ${cx} ${cy + s * 1.1} Q${cx - s * 0.8} ${cy + s} ${cx - s} ${cy - s * 0.4} Z" fill="#ff5a5a" stroke="#c92a2a" stroke-width="1.2"/>` +
      `<ellipse cx="${cx}" cy="${cy - s * 0.7}" rx="${s * 0.6}" ry="2.2" fill="#40c057"/>`;
  }
  if (kind === '별') {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? s * 1.15 : s * 0.5;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="#ffd43b" stroke="#f08c00" stroke-width="1.2"/>`;
  }
  if (kind === '클로버') {
    const r = s * 0.52;
    return `<circle cx="${cx - r * 0.8}" cy="${cy - r * 0.5}" r="${r}" fill="#51cf66" stroke="#2b8a3e" stroke-width="1"/>` +
      `<circle cx="${cx + r * 0.8}" cy="${cy - r * 0.5}" r="${r}" fill="#51cf66" stroke="#2b8a3e" stroke-width="1"/>` +
      `<circle cx="${cx}" cy="${cy + r * 0.6}" r="${r}" fill="#51cf66" stroke="#2b8a3e" stroke-width="1"/>` +
      `<path d="M${cx} ${cy + r * 0.9} L${cx + 2} ${cy + s * 1.2}" stroke="#2b8a3e" stroke-width="1.5"/>`;
  }
  if (kind === '달') {
    return `<path d="M${cx + s * 0.3} ${cy - s} A${s} ${s} 0 1 0 ${cx + s * 0.3} ${cy + s} A${s * 0.75} ${s * 0.75} 0 1 1 ${cx + s * 0.3} ${cy - s} Z" fill="#ffe066" stroke="#f08c00" stroke-width="1.2"/>`;
  }
  if (kind === '도넛') {
    return `<circle cx="${cx}" cy="${cy}" r="${s}" fill="#e6a15c" stroke="#9c5a25" stroke-width="1.2"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${s * 0.38}" fill="#ffffff" stroke="#9c5a25" stroke-width="1.1"/>`;
  }
  if (kind === '풍선') {
    return `<ellipse cx="${cx}" cy="${cy - 1}" rx="${s * 0.85}" ry="${s}" fill="${f}" stroke="${st}" stroke-width="1.2"/>` +
      `<path d="M${cx} ${cy + s - 1} L${cx - 2} ${cy + s + 5}" stroke="${st}" stroke-width="1.1"/>`;
  }
  if (kind === '자동차') {
    return `<rect x="${cx - s * 1.1}" y="${cy - s * 0.35}" width="${s * 2.2}" height="${s * 0.85}" rx="3" fill="${f}" stroke="${st}" stroke-width="1.1"/>` +
      `<path d="M${cx - s * 0.7} ${cy - s * 0.35} L${cx - s * 0.4} ${cy - s * 0.85} L${cx + s * 0.4} ${cy - s * 0.85} L${cx + s * 0.7} ${cy - s * 0.35} Z" fill="#a5d8ff" stroke="${st}" stroke-width="1"/>` +
      `<circle cx="${cx - s * 0.6}" cy="${cy + s * 0.55}" r="${s * 0.3}" fill="#495057"/>` +
      `<circle cx="${cx + s * 0.6}" cy="${cy + s * 0.55}" r="${s * 0.3}" fill="#495057"/>`;
  }
  if (kind === '컵케이크') {
    return `<path d="M${cx - s * 0.7} ${cy} L${cx - s * 0.5} ${cy + s * 0.9} L${cx + s * 0.5} ${cy + s * 0.9} L${cx + s * 0.7} ${cy} Z" fill="#e6a15c" stroke="#8d5524" stroke-width="1.1"/>` +
      `<path d="M${cx - s * 0.85} ${cy} Q${cx} ${cy - s * 1.15} ${cx + s * 0.85} ${cy} Z" fill="${f}" stroke="${st}" stroke-width="1.1"/>`;
  }
  if (kind === '아이스크림') {
    return `<polygon points="${cx - s * 0.55},${cy - 1} ${cx + s * 0.55},${cy - 1} ${cx},${cy + s * 1.15}" fill="#e6a15c" stroke="#9c5a25" stroke-width="1.1"/>` +
      `<circle cx="${cx}" cy="${cy - s * 0.35}" r="${s * 0.62}" fill="#f783ac" stroke="#a61e4d" stroke-width="1.1"/>`;
  }
  if (kind === '햄버거') {
    return `<path d="M${cx - s} ${cy - 1} Q${cx} ${cy - s * 1.1} ${cx + s} ${cy - 1} Z" fill="#e6a15c" stroke="#8d5524" stroke-width="1.1"/>` +
      `<rect x="${cx - s}" y="${cy - 1}" width="${s * 2}" height="${s * 0.38}" rx="1.5" fill="#51cf66"/>` +
      `<rect x="${cx - s * 0.95}" y="${cy + s * 0.25}" width="${s * 1.9}" height="${s * 0.45}" rx="2" fill="#e6a15c" stroke="#8d5524" stroke-width="1.1"/>`;
  }
  if (kind === '피자') {
    return `<polygon points="${cx},${cy - s * 0.95} ${cx - s * 0.85},${cy + s * 0.85} ${cx + s * 0.85},${cy + s * 0.85}" fill="#ffd43b" stroke="#d9480f" stroke-width="1.1"/>` +
      `<circle cx="${cx}" cy="${cy + 2}" r="2.2" fill="#e03131"/>`;
  }
  if (kind === '자전거') {
    return `<circle cx="${cx - s * 0.55}" cy="${cy + s * 0.3}" r="${s * 0.42}" fill="none" stroke="#495057" stroke-width="1.4"/>` +
      `<circle cx="${cx + s * 0.55}" cy="${cy + s * 0.3}" r="${s * 0.42}" fill="none" stroke="#495057" stroke-width="1.4"/>` +
      `<path d="M${cx - s * 0.55} ${cy + s * 0.3} L${cx} ${cy - s * 0.35} L${cx + s * 0.55} ${cy + s * 0.3}" fill="none" stroke="${st}" stroke-width="1.4"/>`;
  }
  if (kind === '숟가락') {
    return `<ellipse cx="${cx}" cy="${cy - s * 0.45}" rx="${s * 0.45}" ry="${s * 0.6}" fill="#74c0fc" stroke="#1c7ed6" stroke-width="1.1"/>` +
      `<rect x="${cx - 1.6}" y="${cy + 1}" width="3.2" height="${s * 0.95}" rx="1.2" fill="#74c0fc" stroke="#1c7ed6" stroke-width="1"/>`;
  }
  if (kind === '피망') {
    return `<rect x="${cx - s * 0.75}" y="${cy - s * 0.55}" width="${s * 1.5}" height="${s * 1.4}" rx="4" fill="#51cf66" stroke="#2b8a3e" stroke-width="1.2"/>` +
      `<path d="M${cx} ${cy - s * 0.55} L${cx} ${cy - s * 0.95}" stroke="#2b8a3e" stroke-width="1.8"/>`;
  }
  return `<circle cx="${cx}" cy="${cy}" r="${s}" fill="${f}" stroke="${st}" stroke-width="1.2"/>`;
}

function layoutGridPos102a(count, x, y, w, h) {
  const cols = count <= 3 ? count : count === 4 ? 2 : 3;
  const rows = Math.ceil(count / cols);
  const pts = [];
  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const colsInRow = r === rows - 1 && count % cols !== 0 ? count % cols : cols;
    const px = x + ((c + 1) * w) / (colsInRow + 1);
    const py = y + ((r + 1) * h) / (rows + 1);
    pts.push([px, py]);
  }
  return pts;
}

/** drawAddTwoBoxesWS102a(input) : 왼쪽·오른쪽 두 묶음 상자와 아래 덧셈식을 그린다 (1쪽)
 *  input: { kind:'사과', color:'빨강', left:2, right:1, eq:['2','+','1','=','□'] } */
function drawAddTwoBoxesWS102a(input) {
  const { kind = '사과', color = '빨강', left = 2, right = 1, eq = [] } = input;
  const W = 300, H = 152;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="14" y="10" width="272" height="92" rx="14" fill="#fffdf9" stroke="#e5a97c" stroke-width="2"/>`;
  out += `<rect x="26" y="20" width="118" height="72" rx="8" fill="#fdebd0"/>`;
  out += `<rect x="156" y="20" width="118" height="72" rx="8" fill="#fdebd0"/>`;
  for (const [px, py] of layoutGridPos102a(left, 26, 20, 118, 72)) {
    out += drawItemIcone102a(kind, px, py, 10, color);
  }
  for (const [px, py] of layoutGridPos102a(right, 156, 20, 118, 72)) {
    out += drawItemIcone102a(kind, px, py, 10, color);
  }
  if (eq.length === 5) {
    const xs = [90, 118, 146, 174, 208];
    for (let i = 0; i < 5; i++) {
      const tok = String(eq[i]);
      if (tok === '□' || tok === '' || /^[㉠-㉭]$/.test(tok)) {
        out += `<rect x="${xs[i] - 16}" y="110" width="32" height="32" rx="4" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>`;
        if (/^[㉠-㉭]$/.test(tok)) {
          out += `<text x="${xs[i]}" y="132" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#333">${tok}</text>`;
        }
      } else {
        out += `<text x="${xs[i]}" y="132" font-size="19" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${tok}</text>`;
      }
    }
  }
  out += `</svg>`;
  return out;
}

/** drawAddTableArrowWS102a(input) : 위쪽에 +k 화살표가 달린 2열 덧셈 표를 그린다 (4쪽)
 *  input: { add:3, rows:[['4','㉠'],['6','㉡'],['3','㉢'],['1','㉣']] } */
function drawAddTableArrowWS102a(input) {
  const { add = 1, rows = [] } = input;
  const W = 220, rowH = 34, topY = 54;
  const H = topY + rows.length * rowH + 14;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<path d="M 66 52 Q 110 8 152 48" fill="none" stroke="#f0b04a" stroke-width="3.5"/>`;
  out += `<polygon points="155,52 145,48 153,40" fill="#f0b04a"/>`;
  out += `<ellipse cx="110" cy="26" rx="22" ry="13" fill="#ffffff" stroke="#a8c97f" stroke-width="1.8"/>`;
  out += `<text x="110" y="32" font-size="16" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">+${add}</text>`;
  for (let r = 0; r < rows.length; r++) {
    const y = topY + r * rowH;
    const leftVal = String(rows[r][0]);
    const rightVal = String(rows[r][1]);
    out += `<rect x="30" y="${y}" width="80" height="${rowH}" fill="#d8e6eb" stroke="#6aa5b8" stroke-width="1.5"/>`;
    out += `<rect x="110" y="${y}" width="80" height="${rowH}" fill="#ffffff" stroke="#6aa5b8" stroke-width="1.5"/>`;
    out += `<text x="70" y="${y + 23}" font-size="17" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${leftVal}</text>`;
    if (rightVal && rightVal !== '□') {
      out += `<text x="150" y="${y + 23}" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#333">${rightVal}</text>`;
    }
  }
  out += `</svg>`;
  return out;
}

/** drawMissingAddPictureWS102a(input) : 빈 상자가 포함된 왼쪽 상자 → 오른쪽 전체 상자와 덧셈식을 그린다 (7쪽)
 *  input: { kind:'클로버', color:'초록', given:3, total:4, blankPos:'right'|'left', eq:['3','+','□','=','4'] } */
function drawMissingAddPictureWS102a(input) {
  const { kind = '클로버', color = '초록', given = 3, total = 4, blankPos = 'right', eq = [] } = input;
  const W = 320, H = 152;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="12" y="10" width="132" height="92" rx="10" fill="#fdebd0" stroke="#e5a97c" stroke-width="2"/>`;
  if (blankPos === 'right') {
    for (const [px, py] of layoutGridPos102a(given, 16, 16, 74, 80)) {
      out += drawItemIcone102a(kind, px, py, 9, color);
    }
    out += `<rect x="92" y="20" width="44" height="72" rx="7" fill="#ffffff" stroke="#e5a97c" stroke-width="1.8"/>`;
  } else {
    out += `<rect x="20" y="20" width="44" height="72" rx="7" fill="#ffffff" stroke="#e5a97c" stroke-width="1.8"/>`;
    for (const [px, py] of layoutGridPos102a(given, 66, 16, 74, 80)) {
      out += drawItemIcone102a(kind, px, py, 9, color);
    }
  }
  out += `<path d="M 149 56 L 167 56" stroke="#6aa5b8" stroke-width="3.5" stroke-linecap="round"/>`;
  out += `<polygon points="171,56 162,50 162,62" fill="#6aa5b8"/>`;
  out += `<rect x="176" y="10" width="132" height="92" rx="10" fill="#fdebd0" stroke="#e5a97c" stroke-width="2"/>`;
  for (const [px, py] of layoutGridPos102a(total, 182, 16, 120, 80)) {
    out += drawItemIcone102a(kind, px, py, 9, color);
  }
  if (eq.length === 5) {
    const xs = [98, 128, 158, 188, 218];
    for (let i = 0; i < 5; i++) {
      const tok = String(eq[i]);
      if (tok === '□' || tok === '' || /^[㉠-㉭]$/.test(tok)) {
        out += `<rect x="${xs[i] - 16}" y="110" width="32" height="32" rx="4" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>`;
        if (/^[㉠-㉭]$/.test(tok)) {
          out += `<text x="${xs[i]}" y="132" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#333">${tok}</text>`;
        }
      } else {
        out += `<text x="${xs[i]}" y="132" font-size="19" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${tok}</text>`;
      }
    }
  }
  out += `</svg>`;
  return out;
}

/** drawJumpArrowAddWS102a(input) : 두 수 상자와 위쪽 휜 덧셈 화살표를 그린다 (10쪽)
 *  input: { left:'5', right:'7', top:'+□' } */
function drawJumpArrowAddWS102a(input) {
  const { left = '', right = '', top = '+' } = input;
  const W = 240, H = 112;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<path d="M 65 56 Q 120 8 173 52" fill="none" stroke="#9cc4cc" stroke-width="4"/>`;
  out += `<polygon points="177,56 165,52 174,43" fill="#9cc4cc"/>`;
  out += `<ellipse cx="120" cy="27" rx="30" ry="15" fill="#ffffff" stroke="#b2d8a3" stroke-width="1.8"/>`;
  out += `<text x="120" y="33" font-size="17" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${top}</text>`;
  const drawBox = (x, val) => {
    const isBlank = val === '' || val === '□' || /^[㉠-㉭]$/.test(String(val));
    out += `<rect x="${x}" y="58" width="66" height="40" rx="9" fill="${isBlank ? '#ffffff' : '#fdebd0'}" stroke="#f0b04a" stroke-width="2"/>`;
    if (val && val !== '□') {
      out += `<text x="${x + 33}" y="84" font-size="18" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${val}</text>`;
    }
  };
  drawBox(32, String(left));
  drawBox(142, String(right));
  out += `</svg>`;
  return out;
}

/** drawSubPictureWS102a(input) : 덜어내기·지우기·짝짓기 뺄셈 그림과 아래 뺄셈식을 그린다 (13쪽)
 *  input: { mode:'takeAway'|'crossOut'|'compare', kind:'사과', color:'빨강', kind2?:'피자', total:5, sub:4, eq:['5','-','4','=','□'] } */
function drawSubPictureWS102a(input) {
  const { mode = 'takeAway', kind = '사과', color = '빨강', kind2 = '피자', total = 5, sub = 2, eq = [] } = input;
  const W = 310, H = 162;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="14" y="18" width="282" height="90" rx="12" fill="#fffdf9" stroke="#9cc4cc" stroke-width="2"/>`;
  if (mode === 'takeAway') {
    const remain = total - sub;
    const step = 250 / (total + 0.5);
    const boxX = 28 + remain * step;
    const boxW = sub * step + 10;
    out += `<rect x="${boxX}" y="28" width="${boxW}" height="70" rx="8" fill="#d9edf7"/>`;
    out += `<path d="M ${boxX + boxW / 2} 28 Q ${boxX + boxW / 2 + 14} 8 ${boxX + boxW / 2 + 34} 10" fill="none" stroke="#d6336c" stroke-width="3"/>`;
    out += `<polygon points="${boxX + boxW / 2 + 38},10 ${boxX + boxW / 2 + 29},5 ${boxX + boxW / 2 + 30},16" fill="#d6336c"/>`;
    for (let i = 0; i < total; i++) {
      const cx = 42 + i * step;
      out += drawItemIcone102a(kind, cx, 63, 10, color);
    }
  } else if (mode === 'crossOut') {
    const pts = layoutGridPos102a(total, 22, 24, 266, 78);
    for (let i = 0; i < total; i++) {
      const [px, py] = pts[i];
      out += drawItemIcone102a(kind, px, py, 10, color);
      if (i >= total - sub) {
        out += `<line x1="${px + 10}" y1="${py - 12}" x2="${px - 10}" y2="${py + 12}" stroke="#e03131" stroke-width="2.4"/>`;
      }
    }
  } else {
    const step = 252 / (total + 0.5);
    for (let i = 0; i < total; i++) {
      const cx = 38 + i * step;
      out += drawItemIcone102a(kind, cx, 42, 9, color);
      if (i < sub) {
        out += `<line x1="${cx}" y1="54" x2="${cx}" y2="70" stroke="#adb5bd" stroke-width="1.5" stroke-dasharray="2,2"/>`;
        out += drawItemIcone102a(kind2, cx, 84, 9, '노랑');
      }
    }
  }
  if (eq.length === 5) {
    const xs = [95, 123, 151, 179, 213];
    for (let i = 0; i < 5; i++) {
      const tok = String(eq[i]);
      if (tok === '□' || tok === '' || /^[㉠-㉭]$/.test(tok)) {
        out += `<rect x="${xs[i] - 16}" y="118" width="32" height="32" rx="4" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>`;
        if (/^[㉠-㉭]$/.test(tok)) {
          out += `<text x="${xs[i]}" y="140" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#333">${tok}</text>`;
        }
      } else {
        out += `<text x="${xs[i]}" y="140" font-size="19" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${tok}</text>`;
      }
    }
  }
  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawAddTwoBoxesWS102a,
  drawAddTableArrowWS102a,
  drawMissingAddPictureWS102a,
  drawJumpArrowAddWS102a,
  drawSubPictureWS102a
};

REGISTER((function (H) {
  const T = [];

  // 1쪽: 그림을 보고 합이 9까지인 덧셈하기
  T.push({
    id: 'e102a01',
    name: '그림을 보고 덧셈하기 (합이 9까지)',
    pages: [1],
    level: 1,
    gen(R) {
      const items = [
        ['사과', '빨강'],
        ['귤', '주황'],
        ['딸기', '빨강'],
        ['컵케이크', '분홍'],
        ['자동차', '초록'],
        ['딸기', '파랑']
      ];
      const [kind, color] = R.pick(items);
      const a = R.int(1, 7);
      const b = R.int(1, 9 - a);
      const ans = a + b;
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawAddTwoBoxesWS102a',
          input: { kind, color, left: a, right: b, eq: [String(a), '+', String(b), '=', '□'] }
        },
        answer: ans,
        solution: `$${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 2쪽, 3쪽, 5쪽: 합이 9까지인 두 수의 덧셈 (0 포함)
  T.push({
    id: 'e102a02',
    name: '합이 9까지인 두 수의 덧셈',
    pages: [2, 3, 5],
    level: 1,
    gen(R) {
      const pairs = [];
      for (let a = 0; a <= 9; a++) {
        for (let b = 0; b <= 9 - a; b++) {
          if (a + b >= 1) pairs.push([a, b]);
        }
      }
      const [a, b] = R.pick(pairs);
      const ans = a + b;
      return {
        question: `$${a}+${b}=$ □에서 □ 안에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawLinesWS',
          input: { lines: [[String(a), '+', String(b), '=', '□']] }
        },
        answer: ans,
        solution: `$${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 4쪽: 화살표 덧셈 표 완성하기 (+k)
  T.push({
    id: 'e102a03',
    name: '같은 수를 더하는 표 채우기',
    pages: [4],
    level: 2,
    gen(R) {
      const add = R.int(0, 5);
      const pool = [];
      for (let i = 0; i <= 9 - add; i++) pool.push(i);
      const nums = R.sample(pool, 4);
      const ansList = nums.map(x => x + add);
      const correct = ansList.join(', ');
      const wrongs = [
        nums.map((x, i) => (i === 0 ? x + add + 1 : x + add)).join(', '),
        nums.map((x, i) => (i === 1 ? Math.max(0, x + add - 1) : x + add)).join(', '),
        nums.map((x, i) => (i === 2 ? x + add + 1 : x + add)).join(', '),
        nums.map((x, i) => (i === 3 ? Math.max(0, x + add - 1) : x + add)).join(', '),
        nums.map(x => x + add + 1).join(', '),
        nums.slice().reverse().map(x => x + add).join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawAddTableArrowWS102a',
          input: {
            add,
            rows: [
              [String(nums[0]), '㉠'],
              [String(nums[1]), '㉡'],
              [String(nums[2]), '㉢'],
              [String(nums[3]), '㉣']
            ]
          }
        },
        choices,
        answer,
        solution: `왼쪽 수에 각각 $${add}$씩 더하면 ㉠은 $${ansList[0]}$, ㉡은 $${ansList[1]}$, ㉢은 $${ansList[2]}$, ㉣은 $${ansList[3]}$이다.`
      };
    }
  });

  // 6쪽: 가로 덧셈 표 채우기
  T.push({
    id: 'e102a04',
    name: '가로 덧셈 표 채우기',
    pages: [6],
    level: 2,
    gen(R) {
      const add = R.int(0, 5);
      const pool = [];
      for (let i = 0; i <= 9 - add; i++) pool.push(i);
      const cols = R.sample(pool, 4);
      const ansList = cols.map(c => add + c);
      const correct = ansList.join(', ');
      const wrongs = [
        cols.map((c, i) => (i === 0 ? add + c + 1 : add + c)).join(', '),
        cols.map((c, i) => (i === 1 ? Math.max(0, add + c - 1) : add + c)).join(', '),
        cols.map((c, i) => (i === 2 ? add + c + 1 : add + c)).join(', '),
        cols.map((c, i) => (i === 3 ? Math.max(0, add + c - 1) : add + c)).join(', '),
        cols.map(c => add + c + 1).join(', '),
        cols.slice().reverse().map(c => add + c).join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `표의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableWS',
          input: {
            rows: [
              ['+', String(cols[0]), String(cols[1]), String(cols[2]), String(cols[3])],
              [String(add), '㉠', '㉡', '㉢', '㉣']
            ],
            header: 'both',
            cellWidth: 52
          }
        },
        choices,
        answer,
        solution: `$${add}$에 위의 수를 각각 더하면 ㉠은 $${ansList[0]}$, ㉡은 $${ansList[1]}$, ㉢은 $${ansList[2]}$, ㉣은 $${ansList[3]}$이다.`
      };
    }
  });

  // 7쪽: 양쪽의 수가 같아지도록 그림을 보고 □가 있는 덧셈하기
  T.push({
    id: 'e102a05',
    name: '그림을 보고 덧셈식에서 □의 값 구하기',
    pages: [7],
    level: 2,
    gen(R) {
      const items = [
        ['클로버', '초록'],
        ['별', '노랑'],
        ['숟가락', '파랑'],
        ['피망', '초록'],
        ['달', '노랑'],
        ['사과', '빨강']
      ];
      const [kind, color] = R.pick(items);
      const given = R.int(1, 6);
      const ans = R.int(1, 9 - given);
      const total = given + ans;
      const blankPos = R.pick(['right', 'left']);
      const eq = blankPos === 'right'
        ? [String(given), '+', '□', '=', String(total)]
        : ['□', '+', String(given), '=', String(total)];
      const exprStr = blankPos === 'right'
        ? `$${given}+${ans}=${total}$`
        : `$${ans}+${given}=${total}$`;
      return {
        question: `양쪽의 수가 같아지도록 할 때, □ 안에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawMissingAddPictureWS102a',
          input: { kind, color, given, total, blankPos, eq }
        },
        answer: ans,
        solution: `${exprStr}이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 8쪽, 9쪽, 11쪽 (앞부분): a + □ = c 꼴에서 □ 구하기
  T.push({
    id: 'e102a06',
    name: '덧셈식 a + □ = c에서 □의 값 구하기',
    pages: [8, 9, 11],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let a = 0; a <= 8; a++) {
        for (let b = 0; b <= 9 - a; b++) {
          if (a + b >= 2) pairs.push([a, b]);
        }
      }
      const [a, b] = R.pick(pairs);
      const c = a + b;
      return {
        question: `$${a}+$ □ $=${c}$에서 □ 안에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawLinesWS',
          input: { lines: [[String(a), '+', '□', '=', String(c)]] }
        },
        answer: b,
        solution: `$${a}+${b}=${c}$이므로 □ 안에 알맞은 수는 $${b}$이다.`
      };
    }
  });

  // 8쪽, 9쪽, 11쪽 (뒷부분): □ + b = c 꼴에서 □ 구하기
  T.push({
    id: 'e102a07',
    name: '덧셈식 □ + b = c에서 □의 값 구하기',
    pages: [8, 9, 11],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let a = 0; a <= 8; a++) {
        for (let b = 0; b <= 9 - a; b++) {
          if (a + b >= 2) pairs.push([a, b]);
        }
      }
      const [a, b] = R.pick(pairs);
      const c = a + b;
      return {
        question: `□ $+${b}=${c}$에서 □ 안에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawLinesWS',
          input: { lines: [['□', '+', String(b), '=', String(c)]] }
        },
        answer: a,
        solution: `$${a}+${b}=${c}$이므로 □ 안에 알맞은 수는 $${a}$이다.`
      };
    }
  });

  // 10쪽 (1)~(7): 화살표 그림에서 더한 수 구하기
  T.push({
    id: 'e102a08',
    name: '화살표 덧셈 그림에서 더한 수 구하기',
    pages: [10],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let a = 0; a <= 9; a++) {
        for (let b = 0; b <= 9 - a; b++) {
          if (a + b >= 3) pairs.push([a, b]);
        }
      }
      const [a, b] = R.pick(pairs);
      const c = a + b;
      return {
        question: `그림을 보고 ㉠에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawJumpArrowAddWS102a',
          input: { left: String(a), right: String(c), top: '+㉠' }
        },
        answer: b,
        solution: `$${a}+${b}=${c}$이므로 ㉠에 알맞은 수는 $${b}$이다.`
      };
    }
  });

  // 10쪽 (8)~(12): 화살표 그림에서 처음 수 구하기
  T.push({
    id: 'e102a09',
    name: '화살표 덧셈 그림에서 처음 수 구하기',
    pages: [10],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let a = 0; a <= 8; a++) {
        for (let b = 1; b <= 9 - a; b++) {
          if (a + b >= 3) pairs.push([a, b]);
        }
      }
      const [a, b] = R.pick(pairs);
      const c = a + b;
      return {
        question: `그림을 보고 빈칸에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawJumpArrowAddWS102a',
          input: { left: '□', right: String(c), top: '+' + b }
        },
        answer: a,
        solution: `$${a}+${b}=${c}$이므로 빈칸에 알맞은 수는 $${a}$이다.`
      };
    }
  });

  // 12쪽: □ 안의 수가 같은 식 찾기
  T.push({
    id: 'e102a10',
    name: '□ 안의 수가 주어진 수인 덧셈식 찾기',
    pages: [12],
    level: 3,
    gen(R) {
      const target = R.int(1, 6);
      const makeEq = (blankVal) => {
        const other = R.int(0, 9 - blankVal);
        const sum = blankVal + other;
        return R.int(0, 1) === 0
          ? `$${other}+\\text{□}=${sum}$`
          : `$\\text{□}+${other}=${sum}$`;
      };
      const correct = makeEq(target);
      const wrongVals = [];
      for (let v = 0; v <= 8; v++) {
        if (v !== target) wrongVals.push(v);
      }
      const wrongs = R.sample(wrongVals, 6).map(v => makeEq(v));
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `□ 안의 수가 ${H.m(target)}인 덧셈식을 고르세요.`,
        choices,
        answer,
        solution: `${correct}에서 □ 안의 수는 $${target}$이다.`
      };
    }
  });

  // 13쪽: 그림을 보고 차가 9까지인 뺄셈하기
  T.push({
    id: 'e102a11',
    name: '그림을 보고 뺄셈하기 (차가 9까지)',
    pages: [13],
    level: 1,
    gen(R) {
      const configs = [
        { mode: 'takeAway', kind: '사과', color: '빨강' },
        { mode: 'takeAway', kind: '아이스크림', color: '분홍' },
        { mode: 'crossOut', kind: '딸기', color: '분홍' },
        { mode: 'crossOut', kind: '도넛', color: '갈색' },
        { mode: 'compare', kind: '햄버거', color: '갈색', kind2: '피자' },
        { mode: 'compare', kind: '자동차', color: '초록', kind2: '자전거' }
      ];
      const cfg = R.pick(configs);
      const total = R.int(3, 9);
      const sub = R.int(1, total - 1);
      const ans = total - sub;
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawSubPictureWS102a',
          input: {
            mode: 'takeAway',
            kind: cfg.kind,
            color: cfg.color,
            kind2: cfg.kind2 || '피자',
            total,
            sub,
            eq: [String(total), '-', String(sub), '=', '□']
          }
        },
        answer: ans,
        solution: `$${total}-${sub}=${ans}$이다.`
      };
    }
  });

  // 14쪽: 차가 9까지인 두 수의 뺄셈 (0 포함)
  T.push({
    id: 'e102a12',
    name: '차가 9까지인 두 수의 뺄셈',
    pages: [14],
    level: 1,
    gen(R) {
      const pairs = [];
      for (let a = 1; a <= 9; a++) {
        for (let b = 0; b <= a; b++) {
          pairs.push([a, b]);
        }
      }
      const [a, b] = R.pick(pairs);
      const ans = a - b;
      return {
        question: `$${a}-${b}=$ □에서 □ 안에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawLinesWS',
          input: { lines: [[String(a), '-', String(b), '=', '□']] }
        },
        answer: ans,
        solution: `$${a}-${b}=${ans}$이다.`
      };
    }
  });

  return {
    unit: 'e102a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e102a',e)}}
