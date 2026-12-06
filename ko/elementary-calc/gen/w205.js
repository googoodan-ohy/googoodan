// ---- w205
if(!CALLS['w205']){CALLS['w205']=1;try{
function escXmlw205(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function normMinusw205(s) {
  return String(s).replace(/-/g, '\u2212');
}

function renderTokensw205(tokens, cx, cy) {
  const specs = tokens.map(function ( raw ) {
    const t = String(raw);
    if (t === '□' || /^[㉠-㉥]$/.test(t)) return { type: 'box', label: t === '□' ? '' : t, w: 32 };
    if (t === '■') return { type: 'fillSq', w: 22 };
    if (t === '⇨') return { type: 'arrow', w: 24 };
    const txt = normMinusw205(t);
    return { type: 'text', txt: txt, w: Math.max(16, txt.length * 11 + 4) };
  });
  const gap = 5;
  let totalW = 0;
  for (let i = 0; i < specs.length; i++) totalW += specs[i].w + (i > 0 ? gap : 0);
  let x = cx - totalW / 2;
  let out = '';
  for (let i = 0; i < specs.length; i++) {
    const sp = specs[i];
    if (sp.type === 'box') {
      out += '<rect x="' + (x + 1).toFixed(1) + '" y="' + (cy - 14).toFixed(1) + '" width="30" height="28" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
      if (sp.label) {
        out += '<text x="' + (x + 16).toFixed(1) + '" y="' + (cy + 6).toFixed(1) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(sp.label) + '</text>';
      }
    } else if (sp.type === 'fillSq') {
      out += '<rect x="' + (x + 2).toFixed(1) + '" y="' + (cy - 9).toFixed(1) + '" width="18" height="18" rx="2" fill="#176E5C"/>';
    } else if (sp.type === 'arrow') {
      const my = cy;
      out += '<path d="M' + (x + 2).toFixed(1) + ',' + (my - 3).toFixed(1) + ' h11 v-4 l9,7 l-9,7 v-4 h-11 z" fill="#ED764B"/>';
    } else {
      out += '<text x="' + (x + sp.w / 2).toFixed(1) + '" y="' + (cy + 6).toFixed(1) + '" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(sp.txt) + '</text>';
    }
    x += sp.w + gap;
  }
  return out;
}

/** drawBase10Sub2Digitw205(input) : 받아내림이 있는 (두 자리 수)−(두 자리 수) 수 모형과 식을 그린다. input: { a:63, b:27, blank:'□' } */
function drawBase10Sub2Digitw205(input) {
  const a = input.a, b = input.b, blank = input.blank || '□';
  const a10 = Math.floor(a / 10), a1 = a % 10;
  const b10 = Math.floor(b / 10), b1 = b % 10;
  const W = 336, H = 166;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="10" width="136" height="104" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  for (let i = 0; i < a10; i++) {
    const rx = 18 + i * 12, ry = 27;
    s += '<rect x="' + rx + '" y="' + ry + '" width="8" height="70" fill="#AEDDCF" stroke="#176E5C" stroke-width="1"/>';
    for (let k = 1; k < 10; k++) {
      s += '<line x1="' + rx + '" y1="' + (ry + k * 7) + '" x2="' + (rx + 8) + '" y2="' + (ry + k * 7) + '" stroke="#176E5C" stroke-width="0.7"/>';
    }
  }
  const lx0 = 18 + a10 * 12 + 4;
  for (let j = 0; j < a1; j++) {
    const col = Math.floor(j / 5), row = j % 5;
    const ux = lx0 + col * 11, uy = 42 + row * 11;
    s += '<rect x="' + ux + '" y="' + uy + '" width="7" height="7" fill="#D9F0E9" stroke="#176E5C" stroke-width="1"/>';
  }
  s += '<path d="M152,58 h11 v-5 l9,9 l-9,9 v-5 h-11 z" fill="#ED764B"/>';
  s += '<rect x="178" y="10" width="148" height="104" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  const remRods = a10 - 1;
  for (let i = 0; i < remRods; i++) {
    const rx = 186 + i * 12, ry = 30;
    s += '<rect x="' + rx + '" y="' + ry + '" width="8" height="70" fill="#AEDDCF" stroke="#176E5C" stroke-width="1"/>';
    for (let k = 1; k < 10; k++) {
      s += '<line x1="' + rx + '" y1="' + (ry + k * 7) + '" x2="' + (rx + 8) + '" y2="' + (ry + k * 7) + '" stroke="#176E5C" stroke-width="0.7"/>';
    }
    if (i >= remRods - b10) {
      s += '<line x1="' + (rx - 2) + '" y1="' + (ry + 68) + '" x2="' + (rx + 10) + '" y2="' + (ry + 2) + '" stroke="#E2553A" stroke-width="2"/>';
    }
  }
  const bx0 = 186 + remRods * 12 + 4;
  const totalOnes = 10 + a1;
  for (let j = 0; j < totalOnes; j++) {
    let ux, uy;
    if (j < 10) {
      ux = bx0 + Math.floor(j / 5) * 10;
      uy = 36 + (j % 5) * 11;
    } else {
      const k = j - 10;
      ux = bx0 + 23 + Math.floor(k / 5) * 10;
      uy = 36 + (k % 5) * 11;
    }
    s += '<rect x="' + ux + '" y="' + uy + '" width="7" height="7" fill="#D9F0E9" stroke="#176E5C" stroke-width="1"/>';
    if (j < b1) {
      s += '<line x1="' + (ux - 1) + '" y1="' + (uy + 8) + '" x2="' + (ux + 8) + '" y2="' + (uy - 1) + '" stroke="#E2553A" stroke-width="1.8"/>';
    }
  }
  const ax1 = 186 + Math.max(0, remRods - 1) * 12 + 8, ax2 = bx0 + 8;
  s += '<path d="M' + ax1 + ',27 Q' + ((ax1 + ax2) / 2).toFixed(1) + ',15 ' + ax2 + ',29" fill="none" stroke="#ED764B" stroke-width="1.5"/>';
  s += '<polygon points="' + ax2 + ',31 ' + (ax2 - 4) + ',26 ' + (ax2 + 2) + ',25" fill="#ED764B"/>';
  s += renderTokensw205([String(a), '\u2212', String(b), '=', blank], W / 2, 139);
  s += '</svg>';
  return s;
}

/** drawVertSubListw205(input) : 기호(가~마)가 붙은 두 자리 수 뺄셈 세로셈 5개를 그린다. input: { items:[{label:'가',a:64,b:18,res:46},...] } */
function drawVertSubListw205(input) {
  const items = input.items;
  const W = 336, H = 192;
  const pos = [
    [12, 12], [122, 12], [232, 12],
    [66, 106], [178, 106]
  ];
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < items.length; i++) {
    const it = items[i], ox = pos[i][0], oy = pos[i][1];
    s += '<circle cx="' + (ox + 12) + '" cy="' + (oy + 12) + '" r="11" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>';
    s += '<text x="' + (ox + 12) + '" y="' + (oy + 17) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(it.label) + '</text>';
    s += '<text x="' + (ox + 54) + '" y="' + (oy + 22) + '" font-size="17" fill="#1B3A5B" text-anchor="middle">' + Math.floor(it.a / 10) + '</text>';
    s += '<text x="' + (ox + 74) + '" y="' + (oy + 22) + '" font-size="17" fill="#1B3A5B" text-anchor="middle">' + (it.a % 10) + '</text>';
    s += '<text x="' + (ox + 34) + '" y="' + (oy + 44) + '" font-size="17" fill="#1B3A5B" text-anchor="middle">\u2212</text>';
    s += '<text x="' + (ox + 54) + '" y="' + (oy + 44) + '" font-size="17" fill="#1B3A5B" text-anchor="middle">' + Math.floor(it.b / 10) + '</text>';
    s += '<text x="' + (ox + 74) + '" y="' + (oy + 44) + '" font-size="17" fill="#1B3A5B" text-anchor="middle">' + (it.b % 10) + '</text>';
    s += '<line x1="' + (ox + 26) + '" y1="' + (oy + 51) + '" x2="' + (ox + 84) + '" y2="' + (oy + 51) + '" stroke="#1B3A5B" stroke-width="1.5"/>';
    s += '<text x="' + (ox + 54) + '" y="' + (oy + 71) + '" font-size="17" fill="#1B3A5B" text-anchor="middle">' + Math.floor(it.res / 10) + '</text>';
    s += '<text x="' + (ox + 74) + '" y="' + (oy + 71) + '" font-size="17" fill="#1B3A5B" text-anchor="middle">' + (it.res % 10) + '</text>';
  }
  s += '</svg>';
  return s;
}

/** drawVertChainw205(input) : 세 수의 계산 가로식과 연결 세로셈을 그린다. input: { a:82, op1:'−', b:19, op2:'−', c:24, b1:'㉠', b2:'㉡' } */
function drawVertChainw205(input) {
  const a = input.a, op1 = normMinusw205(input.op1), b = input.b, op2 = normMinusw205(input.op2), c = input.c;
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡';
  const W = 316, H = 168;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += renderTokensw205([String(a), op1, String(b), op2, String(c), '=', b2], W / 2, 24);
  const ox = 38, oy = 62;
  s += '<text x="' + (ox + 36) + '" y="' + (oy + 18) + '" font-size="18" fill="#1B3A5B" text-anchor="middle">' + Math.floor(a / 10) + '</text>';
  s += '<text x="' + (ox + 58) + '" y="' + (oy + 18) + '" font-size="18" fill="#1B3A5B" text-anchor="middle">' + (a % 10) + '</text>';
  s += '<text x="' + (ox + 14) + '" y="' + (oy + 42) + '" font-size="18" fill="#1B3A5B" text-anchor="middle">' + op1 + '</text>';
  s += '<text x="' + (ox + 36) + '" y="' + (oy + 42) + '" font-size="18" fill="#1B3A5B" text-anchor="middle">' + Math.floor(b / 10) + '</text>';
  s += '<text x="' + (ox + 58) + '" y="' + (oy + 42) + '" font-size="18" fill="#1B3A5B" text-anchor="middle">' + (b % 10) + '</text>';
  s += '<line x1="' + (ox + 6) + '" y1="' + (oy + 50) + '" x2="' + (ox + 72) + '" y2="' + (oy + 50) + '" stroke="#1B3A5B" stroke-width="1.6"/>';
  s += '<rect x="' + (ox + 23) + '" y="' + (oy + 57) + '" width="46" height="28" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<text x="' + (ox + 46) + '" y="' + (oy + 77) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(b1) + '</text>';
  const rx = 186, ry = 62;
  s += '<rect x="' + (rx + 23) + '" y="' + (ry - 3) + '" width="46" height="28" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<text x="' + (rx + 46) + '" y="' + (ry + 17) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(b1) + '</text>';
  s += '<text x="' + (rx + 14) + '" y="' + (ry + 42) + '" font-size="18" fill="#1B3A5B" text-anchor="middle">' + op2 + '</text>';
  s += '<text x="' + (rx + 36) + '" y="' + (ry + 42) + '" font-size="18" fill="#1B3A5B" text-anchor="middle">' + Math.floor(c / 10) + '</text>';
  s += '<text x="' + (rx + 58) + '" y="' + (ry + 42) + '" font-size="18" fill="#1B3A5B" text-anchor="middle">' + (c % 10) + '</text>';
  s += '<line x1="' + (rx + 6) + '" y1="' + (ry + 50) + '" x2="' + (rx + 72) + '" y2="' + (ry + 50) + '" stroke="#1B3A5B" stroke-width="1.6"/>';
  s += '<rect x="' + (rx + 23) + '" y="' + (ry + 57) + '" width="46" height="28" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<text x="' + (rx + 46) + '" y="' + (ry + 77) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(b2) + '</text>';
  s += '<path d="M111,133 C148,133 148,73 203,73" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
  s += '<polygon points="207,73 200,69 200,77" fill="#ED764B"/>';
  s += '</svg>';
  return s;
}

/** drawEqBranchw205(input) : 단일 식 상자(layout:'box') 또는 식 하나에서 두 식으로 갈라지는 도식(layout:'side'|'down')을 그린다. */
function drawEqBranchw205(input) {
  const layout = input.layout || 'side';
  const src = normMinusw205(input.source || '');
  if (layout === 'box') {
    const W = 240, H = 64;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="20" y="10" width="200" height="44" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<text x="120" y="38" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(src) + '</text>';
    s += '</svg>';
    return s;
  }
  if (layout === 'down') {
    const W = 300, H = 152;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="70" y="10" width="160" height="36" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<text x="150" y="34" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(src) + '</text>';
    s += '<path d="M146,50 v9 h-4 l8,8 l8,-8 h-4 v-9 z" fill="#ED764B"/>';
    s += renderTokensw205(input.eq1, 150, 88);
    s += renderTokensw205(input.eq2, 150, 126);
    s += '</svg>';
    return s;
  }
  const W = 336, H = 112;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="37" width="122" height="38" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<text x="71" y="62" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(src) + '</text>';
  s += '<line x1="136" y1="53" x2="166" y2="30" stroke="#ED764B" stroke-width="1.7"/>';
  s += '<polygon points="170,27 162,29 166,35" fill="#ED764B"/>';
  s += '<line x1="136" y1="59" x2="166" y2="82" stroke="#ED764B" stroke-width="1.7"/>';
  s += '<polygon points="170,85 166,77 162,83" fill="#ED764B"/>';
  s += renderTokensw205(input.eq1, 252, 28);
  s += renderTokensw205(input.eq2, 252, 84);
  s += '</svg>';
  return s;
}

/** drawTriBondEqsw205(input) : 삼각 세 수 모으기·가르기와 뺄셈식, 덧셈식 2개를 그린다. input: { top, left, right, midEq, eq1, eq2 } */
function drawTriBondEqsw205(input) {
  const W = 300, H = 228;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<polygon points="150,24 114,76 186,76" fill="#D9F0E9" stroke="#D9F0E9" stroke-width="26" stroke-linejoin="round"/>';
  const pts = [[150, 30, input.top], [120, 74, input.left], [180, 74, input.right]];
  for (let i = 0; i < 3; i++) {
    s += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="18" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.7"/>';
    s += '<text x="' + pts[i][0] + '" y="' + (pts[i][1] + 6) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(pts[i][2]) + '</text>';
  }
  s += renderTokensw205(input.midEq, 150, 116);
  s += '<path d="M146,133 v8 h-4 l8,8 l8,-8 h-4 v-8 z" fill="#ED764B"/>';
  s += '<rect x="36" y="152" width="228" height="66" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  s += renderTokensw205(input.eq1, 150, 171);
  s += renderTokensw205(input.eq2, 150, 201);
  s += '</svg>';
  return s;
}

/** drawThreeNumsEqsw205(input) : 세 수 막대와 덧셈식 상자, 뺄셈식 상자를 그린다. input: { nums:[68,82,14], add1, add2, sub1, sub2 } */
function drawThreeNumsEqsw205(input) {
  const W = 300, H = 240;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="50" y="10" width="200" height="34" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  const xs = [95, 150, 205];
  for (let i = 0; i < 3; i++) {
    s += '<text x="' + xs[i] + '" y="33" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + escXmlw205(input.nums[i]) + '</text>';
  }
  s += '<rect x="36" y="54" width="228" height="72" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  s += renderTokensw205(input.add1, 150, 74);
  s += renderTokensw205(input.add2, 150, 106);
  s += '<path d="M146,131 v10 h-4 l8,9 l8,-9 h-4 v-10 z" fill="#ED764B"/>';
  s += '<rect x="36" y="156" width="228" height="72" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  s += renderTokensw205(input.sub1, 150, 176);
  s += renderTokensw205(input.sub2, 150, 208);
  s += '</svg>';
  return s;
}

function drawItemIconw205(kind, cx, cy) {
  if (kind === '밤') {
    return '<path d="M' + cx + ',' + (cy - 6) + ' C' + (cx + 7) + ',' + (cy - 3) + ' ' + (cx + 7) + ',' + (cy + 5) + ' ' + cx + ',' + (cy + 6) + ' C' + (cx - 7) + ',' + (cy + 5) + ' ' + (cx - 7) + ',' + (cy - 3) + ' ' + cx + ',' + (cy - 6) + ' Z" fill="#8B4513"/>'
      + '<ellipse cx="' + cx + '" cy="' + (cy + 4.5) + '" rx="4.5" ry="2" fill="#D2B48C"/>';
  }
  if (kind === '딸기') {
    return '<path d="M' + (cx - 5) + ',' + (cy - 3) + ' Q' + cx + ',' + (cy + 8) + ' ' + (cx + 5) + ',' + (cy - 3) + ' Q' + cx + ',' + (cy - 6) + ' ' + (cx - 5) + ',' + (cy - 3) + ' Z" fill="#E2553A"/>'
      + '<path d="M' + (cx - 4) + ',' + (cy - 4) + ' L' + cx + ',' + (cy - 7) + ' L' + (cx + 4) + ',' + (cy - 4) + ' Z" fill="#2E8B57"/>';
  }
  if (kind === '별') {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 6.5 : 2.8;
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push((cx + r * Math.cos(ang)).toFixed(1) + ',' + (cy + r * Math.sin(ang)).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="#F4C430" stroke="#D49B1A" stroke-width="0.8"/>';
  }
  if (kind === '사탕') {
    return '<polygon points="' + (cx - 7) + ',' + (cy - 3) + ' ' + (cx - 4) + ',' + cy + ' ' + (cx - 7) + ',' + (cy + 3) + '" fill="#EC7063"/>'
      + '<polygon points="' + (cx + 7) + ',' + (cy - 3) + ' ' + (cx + 4) + ',' + cy + ' ' + (cx + 7) + ',' + (cy + 3) + '" fill="#EC7063"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="4.8" fill="#F1948A" stroke="#C0392B" stroke-width="0.8"/>';
  }
  return '<circle cx="' + cx + '" cy="' + cy + '" r="5.5" fill="#2C3E50"/>'
    + '<circle cx="' + (cx - 1.8) + '" cy="' + (cy - 1.8) + '" r="1.5" fill="#85929E"/>';
}

/** drawAddSubObjectsw205(input) : 물건 상자 덧셈(mode:'add')·뺄셈(mode:'sub') 그림과 식을 그린다. input: { mode, kind, leftCount, rightCount, eq } */
function drawAddSubObjectsw205(input) {
  const mode = input.mode || 'add', kind = input.kind || '밤';
  const lc = input.leftCount, rc = input.rightCount;
  const W = 336, H = 158;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="10" width="142" height="94" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  s += '<path d="M158,53 h11 v-5 l9,9 l-9,9 v-5 h-11 z" fill="#ED764B"/>';
  s += '<rect x="184" y="10" width="142" height="94" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  if (mode === 'add') {
    for (let i = 0; i < lc; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      s += drawItemIconw205(kind, 27 + col * 24, 31 + row * 26);
    }
    s += '<rect x="96" y="18" width="48" height="78" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>';
    for (let i = 0; i < rc; i++) {
      const col = i % 6, row = Math.floor(i / 6);
      s += drawItemIconw205(kind, 200 + col * 22, 31 + row * 26);
    }
  } else {
    for (let i = 0; i < lc; i++) {
      const col = i % 6, row = Math.floor(i / 6);
      s += drawItemIconw205(kind, 26 + col * 22, 26 + row * 21);
    }
    for (let i = 0; i < rc; i++) {
      const col = i % 6, row = Math.floor(i / 6);
      s += drawItemIconw205(kind, 200 + col * 22, 26 + row * 21);
    }
  }
  s += renderTokensw205(input.eq, W / 2, 132);
  s += '</svg>';
  return s;
}

/** drawArcBondw205(input) : 선분 위아래 호로 부분·전체를 나타내고 아래에 식을 그린다. input: { leftTop, rightTop, bottom, bottomEq } */
function drawArcBondw205(input) {
  const W = 328, H = 156;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<line x1="24" y1="54" x2="304" y2="54" stroke="#1B3A5B" stroke-width="2"/>';
  const ticks = [24, 156, 304];
  for (let i = 0; i < 3; i++) {
    s += '<line x1="' + ticks[i] + '" y1="47" x2="' + ticks[i] + '" y2="61" stroke="#1B3A5B" stroke-width="2"/>';
  }
  s += '<path d="M24,50 Q90,12 156,50" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="4,3"/>';
  s += '<path d="M156,50 Q230,12 304,50" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="4,3"/>';
  s += '<path d="M24,58 Q164,98 304,58" fill="none" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="4,3"/>';
  s += '<rect x="70" y="10" width="40" height="28" fill="#FFFFFF"/>';
  s += renderTokensw205([input.leftTop], 90, 24);
  s += '<rect x="210" y="10" width="40" height="28" fill="#FFFFFF"/>';
  s += renderTokensw205([input.rightTop], 230, 24);
  s += '<rect x="144" y="68" width="40" height="26" fill="#FFFFFF"/>';
  s += renderTokensw205([input.bottom], 164, 81);
  s += renderTokensw205(input.bottomEq, 164, 128);
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawBase10Sub2Digitw205: drawBase10Sub2Digitw205,
  drawVertSubListw205: drawVertSubListw205,
  drawVertChainw205: drawVertChainw205,
  drawEqBranchw205: drawEqBranchw205,
  drawTriBondEqsw205: drawTriBondEqsw205,
  drawThreeNumsEqsw205: drawThreeNumsEqsw205,
  drawAddSubObjectsw205: drawAddSubObjectsw205,
  drawArcBondw205: drawArcBondw205
};

REGISTER((function (H) {
  const T = [];
  const NAMES = ['윤우', '준영', '서연', '민준', '지아', '하은', '도윤', '시우', '성호', '수아'];

  // 묶음 1 (문항 1): 벌집 그림 (몇십)−(몇십몇)
  T.push({
    id: 'w20501',
    name: '받아내림이 있는 (몇십)−(몇십몇) 그림 문장제',
    pages: [1],
    level: 4,
    gen(R) {
      const a10 = R.int(4, 9);
      const a = a10 * 10;
      const b10 = R.int(1, a10 - 2);
      const b1 = R.int(1, 9);
      const b = b10 * 10 + b1;
      const ans = a - b;
      return {
        question: '벌집에 꿀벌이 $' + a + '$마리 있었는데 $' + b + '$마리가 날아갔습니다. 벌집에 남아 있는 꿀벌은 몇 마리인지 구하세요.',
        figure: { tool: 'drawSubModelE36H', input: { mode: 'beehive', bees: 2 } },
        answer: ans,
        solution: '$' + a + ' - ' + b + ' = ' + ans + '$이므로 벌집에 남아 있는 꿀벌은 $' + ans + '$마리이다.'
      };
    }
  });

  // 묶음 1 (문항 2): (몇십)−(몇십몇) 생활 문장제
  T.push({
    id: 'w20502',
    name: '받아내림이 있는 (몇십)−(몇십몇) 문장제',
    pages: [2],
    level: 4,
    gen(R) {
      const a10 = R.int(3, 9);
      const a = a10 * 10;
      const b10 = R.int(1, a10 - 2);
      const b1 = R.int(1, 9);
      const b = b10 * 10 + b1;
      const ans = a - b;
      const scenes = [
        ['버스에 $' + a + '$명이 타고 있었는데 이번 정류장에서 탄 사람은 없고 $' + b + '$명이 내렸습니다. 버스에 남아 있는 사람은 몇 명인지 구하세요.', '명'],
        ['기차에 승객이 $' + a + '$명 타고 있었는데 이번 역에서 탄 승객은 없고 $' + b + '$명이 내렸습니다. 기차에 남아 있는 승객은 몇 명인지 구하세요.', '명'],
        ['도서관에 $' + a + '$명이 있었는데 더 들어온 사람은 없고 $' + b + '$명이 밖으로 나갔습니다. 도서관에 남아 있는 사람은 몇 명인지 구하세요.', '명'],
        ['강당에 학생이 $' + a + '$명 모여 있었는데 $' + b + '$명이 교실로 돌아갔습니다. 강당에 남아 있는 학생은 몇 명인지 구하세요.', '명'],
        ['놀이터에서 어린이 $' + a + '$명이 놀고 있었는데 $' + b + '$명이 집으로 갔습니다. 놀이터에 남아 있는 어린이는 몇 명인지 구하세요.', '명']
      ];
      const sc = R.pick(scenes);
      return {
        question: sc[0],
        answer: ans,
        solution: '$' + a + ' - ' + b + ' = ' + ans + '$이므로 남아 있는 사람은 $' + ans + '$' + sc[1] + '이다.'
      };
    }
  });

  // 묶음 2 (문항 3, 4): 수 모형을 보고 (몇십몇)−(몇십몇) 계산하기
  T.push({
    id: 'w20503',
    name: '수 모형을 보고 (몇십몇)−(몇십몇) 계산하기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const a10 = R.int(4, 7);
      const a1 = R.int(1, 7);
      const b10 = R.int(1, a10 - 2);
      const b1 = R.int(a1 + 1, 9);
      const a = a10 * 10 + a1, b = b10 * 10 + b1;
      const ans = a - b;
      return {
        question: '수 모형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawBase10Sub2Digitw205', input: { a: a, b: b, blank: '□' } },
        answer: ans,
        solution: '십 모형 $1$개를 일 모형 $10$개로 바꾸어 빼면 $' + a + ' - ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 3 (문항 5, 6): 받아내림이 있는 두 자리 수의 뺄셈 결과 고르기
  T.push({
    id: 'w20504',
    name: '받아내림이 있는 두 자리 수의 뺄셈 계산하기',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const a10 = R.int(3, 9);
      const a1 = R.int(0, 8);
      const b10 = R.int(1, a10 - 2);
      const b1 = R.int(a1 + 1, 9);
      const a = a10 * 10 + a1, b = b10 * 10 + b1;
      const ans = a - b;
      const wrongs = [
        ans + 10,
        (a10 - b10) * 10 + (b1 - a1),
        ans + 1,
        ans - 1 > 0 ? ans - 1 : ans + 2,
        ans + 2,
        ans > 10 ? ans - 10 : ans + 12
      ].map(function (v) { return '$' + v + '$'; });
      const ch = H.choices(R, '$' + ans + '$', wrongs);
      return {
        question: '다음 식을 계산한 값으로 알맞은 것을 고르세요.',
        figure: { tool: 'drawEqBranchw205', input: { layout: 'box', source: a + ' \u2212 ' + b } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '받아내림하여 계산하면 $' + a + ' - ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 4 (문항 7): 잘못 계산한 세로셈 찾기
  T.push({
    id: 'w20505',
    name: '잘못 계산한 뺄셈 세로셈 찾기',
    pages: [7],
    level: 2,
    gen(R) {
      const labels = ['가', '나', '다', '라', '마'];
      const wrongIdx = R.int(0, 4);
      const used = new Set();
      const items = [];
      for (let i = 0; i < 5; i++) {
        let a, b;
        do {
          const a10 = R.int(4, 9), a1 = R.int(1, 7);
          const b10 = R.int(1, a10 - 2), b1 = R.int(a1 + 1, 9);
          a = a10 * 10 + a1;
          b = b10 * 10 + b1;
        } while (used.has(a + '_' + b));
        used.add(a + '_' + b);
        const trueRes = a - b;
        const errRes = R.pick([trueRes + 10, (Math.floor(a / 10) - Math.floor(b / 10)) * 10 + ((b % 10) - (a % 10))]);
        items.push({ label: labels[i], a: a, b: b, res: i === wrongIdx ? errRes : trueRes, trueRes: trueRes });
      }
      const w = items[wrongIdx];
      return {
        question: '다음 중 잘못 계산한 것을 고르세요.',
        figure: { tool: 'drawVertSubListw205', input: { items: items } },
        choices: labels.slice(),
        answer: wrongIdx + 1,
        solution: w.label + '를 바르게 계산하면 $' + w.a + ' - ' + w.b + ' = ' + w.trueRes + '$이다.'
      };
    }
  });

  // 묶음 4 (문항 8): 잘못 계산한 식의 기호와 바른 값 고르기
  T.push({
    id: 'w20506',
    name: '잘못 계산한 뺄셈식을 찾아 바르게 계산하기',
    pages: [8],
    level: 2,
    gen(R) {
      const labels = ['가', '나', '다'];
      const wrongIdx = R.int(0, 2);
      const eqs = [];
      for (let i = 0; i < 3; i++) {
        const a10 = R.int(4, 9);
        const a1 = i === 1 ? 0 : R.int(1, 7);
        const b10 = i === 0 ? 0 : R.int(1, a10 - 2);
        const b1 = R.int(a1 + 1, 9);
        const a = a10 * 10 + a1, b = b10 * 10 + b1;
        const trueRes = a - b;
        const shownRes = i === wrongIdx ? trueRes + 10 : trueRes;
        eqs.push({ label: labels[i], a: a, b: b, trueRes: trueRes, shownRes: shownRes });
      }
      const lines = eqs.map(function (e) { return e.label + '. ' + e.a + ' - ' + e.b + ' = ' + e.shownRes; });
      const w = eqs[wrongIdx];
      const o1 = eqs[(wrongIdx + 1) % 3], o2 = eqs[(wrongIdx + 2) % 3];
      const correct = w.label + ', $' + w.trueRes + '$';
      const wrongs = [
        w.label + ', $' + (w.trueRes + 2) + '$',
        w.label + ', $' + (w.trueRes - 2 > 0 ? w.trueRes - 2 : w.trueRes + 4) + '$',
        o1.label + ', $' + (o1.trueRes + 10) + '$',
        o2.label + ', $' + (o2.trueRes + 10) + '$',
        o1.label + ', $' + (o1.trueRes + 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 잘못 계산한 것을 찾아 기호와 바르게 계산한 값을 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawTextBoxE26H', input: { mode: 'eqList', lines: lines } },
        choices: ch.choices,
        answer: ch.answer,
        solution: w.label + '는 받아내림한 $10$을 십의 자리에서 빼지 않았으므로 바르게 계산하면 $' + w.a + ' - ' + w.b + ' = ' + w.trueRes + '$이다.'
      };
    }
  });

  // 묶음 5 (문항 9, 10): 뺄셈 세로셈에서 □ 구하기
  T.push({
    id: 'w20507',
    name: '받아내림이 있는 뺄셈 세로셈에서 □ 구하기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const a1 = R.int(1, 8);
      const b1 = R.int(a1 + 1, 9);
      const b10 = R.int(1, 5);
      const r10 = R.int(1, 8 - b10);
      const a10 = b10 + r10 + 1;
      const r1 = 10 + a1 - b1;
      return {
        question: '세로셈을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawVerticalSubE36H',
          input: { mode: 'single', a: ['□', a1], b: [b10, b1], res: [r10, r1], showHoriz: false }
        },
        answer: a10,
        solution: '일의 자리에서 받아내림이 있으므로 $' + '($□$ - 1) - ' + b10 + ' = ' + r10 + '$에서 □ $= ' + a10 + '$이다.'
      };
    }
  });

  // 묶음 6 (문항 11, 12): 받아내림이 있는 (몇십몇)−(몇십몇) 문장제
  T.push({
    id: 'w20508',
    name: '받아내림이 있는 (몇십몇)−(몇십몇) 문장제',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const a10 = R.int(4, 9), a1 = R.int(1, 7);
      const b10 = R.int(1, a10 - 2), b1 = R.int(a1 + 1, 9);
      const a = a10 * 10 + a1, b = b10 * 10 + b1;
      const ans = a - b;
      const name = R.pick(NAMES);
      const sub = name + H.josa(name, '은는');
      const templates = [
        [sub + ' $' + a + '$쪽짜리 동화책을 $' + b + '$쪽까지 읽었습니다. 동화책을 끝까지 읽으려면 몇 쪽을 더 읽으면 되는지 구하세요.', '쪽'],
        [sub + ' 색종이 $' + a + '$장 중에서 $' + b + '$장을 사용했습니다. 남은 색종이는 몇 장인지 구하세요.', '장'],
        [sub + ' 붙임 딱지 $' + a + '$장 중에서 친구에게 $' + b + '$장을 주었습니다. 남은 붙임 딱지는 몇 장인지 구하세요.', '장'],
        ['바구니에 밤이 $' + a + '$개 있었는데 $' + b + '$개를 구워 먹었습니다. 남은 밤은 몇 개인지 구하세요.', '개'],
        [sub + ' 구슬 $' + a + '$개 중에서 동생에게 $' + b + '$개를 나누어 주었습니다. 남은 구슬은 몇 개인지 구하세요.', '개'],
        ['상자에 사과가 $' + a + '$개 들어 있었는데 $' + b + '$개를 팔았습니다. 상자에 남은 사과는 몇 개인지 구하세요.', '개']
      ];
      const tp = R.pick(templates);
      return {
        question: tp[0],
        answer: ans,
        solution: '$' + a + ' - ' + b + ' = ' + ans + '$이므로 $' + ans + '$' + tp[1] + '이다.'
      };
    }
  });

  // 묶음 7 (문항 13, 14): 세 수의 계산 (세로셈 연결)
  T.push({
    id: 'w20509',
    name: '세 수의 계산 (세로셈 연결)',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const isAddFirst = R.int(0, 1) === 1;
      let a, b, c, op1, step1, ans;
      if (isAddFirst) {
        op1 = '+';
        const a1 = R.int(3, 9), b1 = R.int(10 - a1, 9);
        const a10 = R.int(1, 4), b10 = R.int(1, 7 - a10);
        a = a10 * 10 + a1;
        b = b10 * 10 + b1;
        step1 = a + b;
        c = R.int(12, step1 - 14);
        ans = step1 - c;
      } else {
        op1 = '−';
        const a1 = R.int(1, 7), b1 = R.int(a1 + 1, 9);
        const a10 = R.int(6, 9), b10 = R.int(1, 3);
        a = a10 * 10 + a1;
        b = b10 * 10 + b1;
        step1 = a - b;
        c = R.int(12, step1 - 14);
        ans = step1 - c;
      }
      const correct = '$' + step1 + '$, $' + ans + '$';
      const wrongs = [
        '$' + ans + '$, $' + step1 + '$',
        '$' + (step1 + 10) + '$, $' + (ans + 10) + '$',
        '$' + step1 + '$, $' + (ans + 10) + '$',
        '$' + (step1 - 10 > 0 ? step1 - 10 : step1 + 2) + '$, $' + ans + '$',
        '$' + step1 + '$, $' + (ans + 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      const texOp1 = isAddFirst ? '+' : '-';
      return {
        question: '차례대로 계산할 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawVertChainw205', input: { a: a, op1: op1, b: b, op2: '−', c: c, b1: '㉠', b2: '㉡' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' ' + texOp1 + ' ' + b + ' = ' + step1 + '$이므로 ㉠ $= ' + step1 + '$이고, $' + step1 + ' - ' + c + ' = ' + ans + '$이므로 ㉡ $= ' + ans + '$이다.'
      };
    }
  });

  // 묶음 8 (문항 15): 세 수의 덧셈
  T.push({
    id: 'w20510',
    name: '세 수의 덧셈',
    pages: [15],
    level: 3,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(10 - a1, 9);
      const a10 = R.int(1, 4), b10 = R.int(1, 7 - a10);
      const a = a10 * 10 + a1, b = b10 * 10 + b1;
      const c = R.int(3, 9);
      const step1 = a + b, ans = step1 + c;
      return {
        question: '다음 식을 계산하세요.',
        figure: { tool: 'drawDiagramE26H', input: { mode: 'singleEq', eq: a + ' + ' + b + ' + ' + c, boxed: true } },
        answer: ans,
        solution: '앞에서부터 차례로 계산하면 $' + a + ' + ' + b + ' = ' + step1 + '$, $' + step1 + ' + ' + c + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 8 (문항 16): 세 수의 덧셈과 뺄셈
  T.push({
    id: 'w20511',
    name: '세 수의 덧셈과 뺄셈',
    pages: [16],
    level: 3,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(10 - a1, 9);
      const a10 = R.int(2, 5), b10 = R.int(1, 8 - a10);
      const a = a10 * 10 + a1, b = b10 * 10 + b1;
      const step1 = a + b;
      const s1 = step1 % 10;
      const c1 = s1 < 8 ? R.int(s1 + 1, 9) : R.int(2, 7);
      const c10 = R.int(1, Math.floor(step1 / 10) - 2);
      const c = c10 * 10 + c1;
      const ans = step1 - c;
      return {
        question: '다음 식을 계산하세요.',
        figure: { tool: 'drawEqBranchw205', input: { layout: 'box', source: a + ' + ' + b + ' \u2212 ' + c } },
        answer: ans,
        solution: '앞에서부터 차례로 계산하면 $' + a + ' + ' + b + ' = ' + step1 + '$, $' + step1 + ' - ' + c + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 9 (문항 17, 18): 선분 그림을 보고 덧셈식을 완성하고 뺄셈식으로 나타내기
  T.push({
    id: 'w20512',
    name: '선분 그림을 보고 덧셈식을 뺄셈식으로 나타내기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const l1 = R.int(3, 9), r1 = R.int(10 - l1, 9);
      const l10 = R.int(1, 5), r10 = R.int(1, 8 - l10);
      const left = l10 * 10 + l1;
      let right = r10 * 10 + r1;
      if (right === left) right += 10;
      const total = left + right;
      const correct = '$' + right + '$, $' + total + '$, $' + left + '$';
      const wrongs = [
        '$' + left + '$, $' + total + '$, $' + right + '$',
        '$' + right + '$, $' + left + '$, $' + total + '$',
        '$' + total + '$, $' + right + '$, $' + left + '$',
        '$' + right + '$, $' + total + '$, $' + right + '$',
        '$' + (right + 10) + '$, $' + total + '$, $' + left + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 덧셈식을 완성하고 뺄셈식으로 나타낼 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPartWholeE37H',
          input: {
            style: 'line',
            total: total,
            left: left,
            right: right,
            mainEq: left + ' + [㉠] = ' + total,
            branchEqs: ['[㉡] - ' + left + ' = ' + right, total + ' - ' + right + ' = [㉢]']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + left + ' + ' + right + ' = ' + total + '$이므로 ㉠ $= ' + right + '$이고, 뺄셈식으로 나타내면 $' + total + ' - ' + left + ' = ' + right + '$, $' + total + ' - ' + right + ' = ' + left + '$이므로 ㉡ $= ' + total + '$, ㉢ $= ' + left + '$이다.'
      };
    }
  });

  // 묶음 10 (문항 19, 20): 덧셈식을 뺄셈식 2개로 나타내기
  T.push({
    id: 'w20513',
    name: '덧셈식을 뺄셈식 2개로 나타내기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(10 - a1, 9);
      const a10 = R.int(1, 5), b10 = R.int(1, 8 - a10);
      const a = a10 * 10 + a1;
      let b = b10 * 10 + b1;
      if (a === b) b += 10;
      const total = a + b;
      const layout = R.pick(['side', 'down']);
      const correct = '$' + total + '$, $' + b + '$, $' + a + '$';
      const wrongs = [
        '$' + total + '$, $' + a + '$, $' + b + '$',
        '$' + b + '$, $' + total + '$, $' + a + '$',
        '$' + a + '$, $' + b + '$, $' + total + '$',
        '$' + total + '$, $' + b + '$, $' + b + '$',
        '$' + (total - 10) + '$, $' + b + '$, $' + a + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '덧셈식을 뺄셈식으로 나타낼 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawEqBranchw205',
          input: {
            layout: layout,
            source: a + ' + ' + b + ' = ' + total,
            eq1: ['㉠', '−', String(a), '=', '㉡'],
            eq2: [String(total), '−', String(b), '=', '㉢']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' + ' + b + ' = ' + total + '$을 뺄셈식으로 나타내면 $' + total + ' - ' + a + ' = ' + b + '$, $' + total + ' - ' + b + ' = ' + a + '$이므로 ㉠ $= ' + total + '$, ㉡ $= ' + b + '$, ㉢ $= ' + a + '$이다.'
      };
    }
  });

  // 묶음 11 (문항 21, 22, 23, 24): 뺄셈식을 덧셈식 2개로 나타내기
  T.push({
    id: 'w20514',
    name: '뺄셈식을 덧셈식 2개로 나타내기',
    pages: [21, 22, 23, 24],
    level: 3,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(10 - a1, 9);
      const a10 = R.int(1, 5), b10 = R.int(1, 8 - a10);
      const a = a10 * 10 + a1;
      let b = b10 * 10 + b1;
      if (a === b) b += 10;
      const total = a + b;
      const layout = R.pick(['side', 'down']);
      const correct = '$' + b + '$, $' + total + '$, $' + a + '$';
      const wrongs = [
        '$' + a + '$, $' + total + '$, $' + b + '$',
        '$' + total + '$, $' + b + '$, $' + a + '$',
        '$' + b + '$, $' + a + '$, $' + total + '$',
        '$' + b + '$, $' + (total - 10) + '$, $' + a + '$',
        '$' + total + '$, $' + a + '$, $' + b + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '뺄셈식을 덧셈식으로 나타낼 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawEqBranchw205',
          input: {
            layout: layout,
            source: total + ' \u2212 ' + b + ' = ' + a,
            eq1: [String(a), '+', '㉠', '=', '㉡'],
            eq2: [String(b), '+', '㉢', '=', String(total)]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + total + ' - ' + b + ' = ' + a + '$를 덧셈식으로 나타내면 $' + a + ' + ' + b + ' = ' + total + '$, $' + b + ' + ' + a + ' = ' + total + '$이므로 ㉠ $= ' + b + '$, ㉡ $= ' + total + '$, ㉢ $= ' + a + '$이다.'
      };
    }
  });

  // 묶음 12 (문항 25, 26): 세 수 그림을 이용하여 뺄셈식과 덧셈식 나타내기
  T.push({
    id: 'w20515',
    name: '세 수의 관계로 뺄셈식과 덧셈식 나타내기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const l1 = R.int(3, 9), r1 = R.int(10 - l1, 9);
      const l10 = R.int(1, 5), r10 = R.int(1, 8 - l10);
      const left = l10 * 10 + l1;
      let right = r10 * 10 + r1;
      if (left === right) right += 10;
      const total = left + right;
      const correct = '$' + left + '$, $' + total + '$, $' + right + '$';
      const wrongs = [
        '$' + right + '$, $' + total + '$, $' + left + '$',
        '$' + left + '$, $' + right + '$, $' + total + '$',
        '$' + total + '$, $' + left + '$, $' + right + '$',
        '$' + left + '$, $' + (total - 10) + '$, $' + right + '$',
        '$' + right + '$, $' + left + '$, $' + total + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세 수를 이용하여 뺄셈식을 완성하고 덧셈식으로 나타낼 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTriBondEqsw205',
          input: {
            top: total,
            left: left,
            right: right,
            midEq: [String(total), '−', '㉠', '=', String(right)],
            eq1: [String(left), '+', String(right), '=', '㉡'],
            eq2: ['㉢', '+', String(left), '=', String(total)]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + total + ' - ' + left + ' = ' + right + '$이므로 ㉠ $= ' + left + '$이고, 덧셈식은 $' + left + ' + ' + right + ' = ' + total + '$, $' + right + ' + ' + left + ' = ' + total + '$이므로 ㉡ $= ' + total + '$, ㉢ $= ' + right + '$이다.'
      };
    }
  });

  // 묶음 13 (문항 27, 28): 주어진 세 수로 덧셈식과 뺄셈식 만들기
  T.push({
    id: 'w20516',
    name: '주어진 세 수로 덧셈식과 뺄셈식 만들기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(10 - a1, 9);
      const a10 = R.int(1, 5), b10 = R.int(1, 8 - a10);
      const a = a10 * 10 + a1;
      let b = b10 * 10 + b1;
      if (a === b) b += 10;
      const total = a + b;
      const nums = R.shuffle([a, b, total]);
      const correct = '$' + b + '$, $' + total + '$, $' + a + '$, $' + b + '$';
      const wrongs = [
        '$' + a + '$, $' + total + '$, $' + b + '$, $' + a + '$',
        '$' + b + '$, $' + total + '$, $' + a + '$, $' + a + '$',
        '$' + b + '$, $' + total + '$, $' + b + '$, $' + a + '$',
        '$' + total + '$, $' + a + '$, $' + b + '$, $' + total + '$',
        '$' + b + '$, $' + (total - 10) + '$, $' + a + '$, $' + b + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 세 수를 이용하여 덧셈식을 완성하고 뺄셈식으로 나타낼 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawThreeNumsEqsw205',
          input: {
            nums: nums,
            add1: [String(a), '+', '㉠', '=', String(total)],
            add2: [String(b), '+', String(a), '=', '㉡'],
            sub1: [String(total), '−', String(b), '=', '㉢'],
            sub2: [String(total), '−', String(a), '=', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' + ' + b + ' = ' + total + '$, $' + b + ' + ' + a + ' = ' + total + '$이므로 ㉠ $= ' + b + '$, ㉡ $= ' + total + '$이고, $' + total + ' - ' + b + ' = ' + a + '$이므로 ㉢ $= ' + a + '$, ㉣ $= ' + b + '$이다.'
      };
    }
  });

  // 묶음 14 (문항 29, 30): 그림을 보고 덧셈식의 □ 구하기
  T.push({
    id: 'w20517',
    name: '그림을 보고 덧셈식의 □ 구하기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const a = R.int(4, 9);
      const ans = R.int(Math.max(3, 11 - a), Math.min(8, 16 - a));
      const total = a + ans;
      const kind = R.pick(['밤', '딸기', '별', '바둑돌', '사탕']);
      return {
        question: '빈 곳에 알맞은 수만큼 더 그려 오른쪽 상자와 같게 만들려고 합니다. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAddSubObjectsw205',
          input: { mode: 'add', kind: kind, leftCount: a, rightCount: total, eq: [String(a), '+', '□', '=', String(total)] }
        },
        answer: ans,
        solution: '$' + a + ' +$ □ $= ' + total + '$이므로 □ $= ' + total + ' - ' + a + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 15 (문항 31, 32): 그림을 보고 뺄셈식의 □ 구하기
  T.push({
    id: 'w20518',
    name: '그림을 보고 뺄셈식의 □ 구하기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const total = R.int(11, 24);
      const t1 = total % 10;
      const ans = t1 < 8 ? R.int(Math.max(4, t1 + 1), 9) : R.int(4, 8);
      const remain = total - ans;
      const kind = R.pick(['바둑돌', '별', '밤', '딸기', '사탕']);
      return {
        question: '왼쪽 상자에서 몇 개를 덜어 내었더니 오른쪽 상자와 같이 남았습니다. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAddSubObjectsw205',
          input: { mode: 'sub', kind: kind, leftCount: total, rightCount: remain, eq: [String(total), '−', '□', '=', String(remain)] }
        },
        answer: ans,
        solution: '$' + total + ' -$ □ $= ' + remain + '$이므로 □ $= ' + total + ' - ' + remain + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 16 (문항 33): 선분 그림을 보고 ■를 사용한 덧셈식 만들고 값 구하기
  T.push({
    id: 'w20519',
    name: '선분 그림을 보고 ■를 사용한 덧셈식과 값 구하기',
    pages: [33],
    level: 4,
    gen(R) {
      const a = R.int(3, 9);
      let ans = R.int(Math.max(3, 11 - a), 9);
      if (ans === a) ans = a < 9 ? a + 1 : a - 1;
      const total = a + ans;
      const sqRight = R.int(0, 1) === 1;
      const bottomEq = sqRight
        ? ['㉠', '+', '■', '=', '㉡', '⇨', '■', '=', '㉢']
        : ['■', '+', '㉠', '=', '㉡', '⇨', '■', '=', '㉢'];
      const correct = '$' + a + '$, $' + total + '$, $' + ans + '$';
      const wrongs = [
        '$' + a + '$, $' + ans + '$, $' + total + '$',
        '$' + total + '$, $' + a + '$, $' + ans + '$',
        '$' + a + '$, $' + total + '$, $' + (total + a) + '$',
        '$' + ans + '$, $' + total + '$, $' + a + '$',
        '$' + a + '$, $' + total + '$, $' + (ans + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ■를 사용하여 덧셈식으로 나타내고 ■의 값을 구할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawArcBondw205',
          input: {
            leftTop: sqRight ? String(a) : '■',
            rightTop: sqRight ? '■' : String(a),
            bottom: String(total),
            bottomEq: bottomEq
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '덧셈식으로 나타내면 ' + (sqRight ? '$' + a + ' +$ ■ $= ' + total + '$' : '■ $+ ' + a + ' = ' + total + '$') + '이므로 ㉠ $= ' + a + '$, ㉡ $= ' + total + '$이고, ■ $= ' + total + ' - ' + a + ' = ' + ans + '$이므로 ㉢ $= ' + ans + '$이다.'
      };
    }
  });

  // 묶음 16 (문항 34): 선분 그림을 보고 두 자리 수 덧셈식의 □ 구하기
  T.push({
    id: 'w20520',
    name: '선분 그림을 보고 덧셈식의 □ 구하기',
    pages: [34],
    level: 4,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(10 - a1, 9);
      const a10 = R.int(1, 5), b10 = R.int(1, 8 - a10);
      const ans = a10 * 10 + a1, b = b10 * 10 + b1;
      const total = ans + b;
      const sqLeft = R.int(0, 1) === 1;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawArcBondw205',
          input: {
            leftTop: sqLeft ? '□' : String(b),
            rightTop: sqLeft ? String(b) : '□',
            bottom: String(total),
            bottomEq: sqLeft ? ['□', '+', String(b), '=', String(total)] : [String(b), '+', '□', '=', String(total)]
          }
        },
        answer: ans,
        solution: (sqLeft ? '□ $+ ' + b + ' = ' + total + '$' : '$' + b + ' +$ □ $= ' + total + '$') + '이므로 □ $= ' + total + ' - ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 17 (문항 35, 36): □ 안에 들어갈 수가 같은 덧셈식 고르기
  T.push({
    id: 'w20521',
    name: '□ 안에 들어갈 수가 같은 덧셈식 찾기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const a = R.int(4, 9);
      const ans = R.int(Math.max(4, 11 - a), 9);
      const s = a + ans;
      const b = R.int(Math.max(3, 11 - ans), 9);
      const correct = '□ $+ ' + b + ' = ' + (ans + b) + '$';
      const candAns = [3, 4, 5, 6, 7, 8, 9, 11].filter(function (v) { return v !== ans; });
      const picked = R.sample(candAns, 5);
      const wrongs = picked.map(function (wAns) {
        const wb = R.int(3, 9);
        return '□ $+ ' + wb + ' = ' + (wAns + wb) + '$';
      });
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식의 □ 안에 들어갈 수와 같은 수가 들어가는 식을 고르세요.',
        figure: { tool: 'drawDiagramE26H', input: { mode: 'singleEq', eq: a + ' + □ = ' + s, boxed: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' +$ □ $= ' + s + '$에서 □ $= ' + ans + '$이고, □ $+ ' + b + ' = ' + (ans + b) + '$에서도 □ $= ' + ans + '$이다.'
      };
    }
  });

  // 묶음 18 (문항 37, 38): 덧셈 상황에서 어떤 수 □ 구하기
  T.push({
    id: 'w20522',
    name: '덧셈 상황에서 어떤 수 구하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const a = R.int(5, 9);
      const ans = R.int(Math.max(4, 11 - a), 9);
      const total = a + ans;
      const scenes = [
        ['생일잔치에 여자친구가 $' + a + '$명 오고, 남자친구가 □명 더 와서 친구들은 모두 $' + total + '$명이 되었습니다. □ 안에 알맞은 수를 구하세요.', '명'],
        ['연못에 오리가 $' + a + '$마리 있었는데 □마리가 더 와서 오리는 모두 $' + total + '$마리가 되었습니다. □ 안에 알맞은 수를 구하세요.', '마리'],
        ['꽃밭에 나비가 $' + a + '$마리 앉아 있었는데 □마리가 더 날아와서 모두 $' + total + '$마리가 되었습니다. □ 안에 알맞은 수를 구하세요.', '마리'],
        ['바구니에 사과가 $' + a + '$개 있었는데 어머니께서 □개를 더 넣어 주셔서 모두 $' + total + '$개가 되었습니다. □ 안에 알맞은 수를 구하세요.', '개'],
        ['필통에 연필이 $' + a + '$자루 있었는데 □자루를 더 넣었더니 모두 $' + total + '$자루가 되었습니다. □ 안에 알맞은 수를 구하세요.', '자루'],
        ['어항에 물고기가 $' + a + '$마리 있었는데 □마리를 더 넣었더니 모두 $' + total + '$마리가 되었습니다. □ 안에 알맞은 수를 구하세요.', '마리']
      ];
      const sc = R.pick(scenes);
      return {
        question: sc[0],
        answer: ans,
        solution: '$' + a + ' +$ □ $= ' + total + '$이므로 □ $= ' + total + ' - ' + a + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 19 (문항 39): 뺄셈 상황에서 어떤 수 구하기 (십몇−□)
  T.push({
    id: 'w20523',
    name: '뺄셈 상황에서 어떤 수 구하기 (십몇−□)',
    pages: [39],
    level: 4,
    gen(R) {
      const remain = R.int(4, 9);
      const ans = R.int(Math.max(4, 11 - remain), 9);
      const total = remain + ans;
      const name = R.pick(NAMES);
      const sub = name + H.josa(name, '은는');
      const scenes = [
        [sub + ' 사탕 $' + total + '$개 중에서 동생에게 □개를 주었더니 $' + remain + '$개가 남았습니다. □ 안에 알맞은 수를 구하세요.'],
        [sub + ' 밤 $' + total + '$개 중에서 친구에게 □개를 나누어 주었더니 $' + remain + '$개가 남았습니다. □ 안에 알맞은 수를 구하세요.'],
        [sub + ' 색종이 $' + total + '$장 중에서 □장을 사용했더니 $' + remain + '$장이 남았습니다. □ 안에 알맞은 수를 구하세요.'],
        ['접시에 딸기가 $' + total + '$개 있었는데 □개를 먹었더니 $' + remain + '$개가 남았습니다. □ 안에 알맞은 수를 구하세요.'],
        [sub + ' 붙임 딱지 $' + total + '$장 중에서 공책에 □장을 붙였더니 $' + remain + '$장이 남았습니다. □ 안에 알맞은 수를 구하세요.']
      ];
      const sc = R.pick(scenes);
      return {
        question: sc[0],
        answer: ans,
        solution: '$' + total + ' -$ □ $= ' + remain + '$이므로 □ $= ' + total + ' - ' + remain + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 19 (문항 40): 뺄셈 상황에서 어떤 수 구하기 (몇십몇−□)
  T.push({
    id: 'w20524',
    name: '뺄셈 상황에서 어떤 수 구하기 (몇십몇−□)',
    pages: [40],
    level: 4,
    gen(R) {
      const t10 = R.int(2, 5);
      const t1 = R.int(1, 7);
      const total = t10 * 10 + t1;
      const ans = R.int(t1 + 1, 9);
      const remain = total - ans;
      const scenes = [
        ['버스에 승객 $' + total + '$명이 타고 있었습니다. 정류장에서 □명이 내렸더니 $' + remain + '$명이 되었습니다. □ 안에 알맞은 수를 구하세요.'],
        ['도서관에 $' + total + '$명이 있었는데 □명이 집으로 돌아가서 $' + remain + '$명이 남았습니다. □ 안에 알맞은 수를 구하세요.'],
        ['나무에 참새가 $' + total + '$마리 앉아 있었는데 □마리가 날아가서 $' + remain + '$마리가 남았습니다. □ 안에 알맞은 수를 구하세요.'],
        ['상자에 귤이 $' + total + '$개 들어 있었는데 □개를 먹었더니 $' + remain + '$개가 남았습니다. □ 안에 알맞은 수를 구하세요.'],
        ['주차장에 자동차가 $' + total + '$대 주차되어 있었는데 □대가 빠져나가서 $' + remain + '$대가 남았습니다. □ 안에 알맞은 수를 구하세요.']
      ];
      const sc = R.pick(scenes);
      return {
        question: sc[0],
        answer: ans,
        solution: '$' + total + ' -$ □ $= ' + remain + '$이므로 □ $= ' + total + ' - ' + remain + ' = ' + ans + '$이다.'
      };
    }
  });

  return {
    unit: 'w205',
    types: T,
    make(typeId, seed) {
      const t = T.find(function (x) { return x.id === typeId; });
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w205',e)}}
