// ---- w107
if(!CALLS['w107']){CALLS['w107']=1;try{
function escW107(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function drawMiniItemW107(kind, cx, cy) {
  const stroke = '#1B3A5B';
  if (kind === '필통') {
    return '<rect x="' + (cx - 26) + '" y="' + (cy - 11) + '" width="52" height="22" rx="2" fill="#AEDDCF" stroke="' + stroke + '" stroke-width="2"/>' +
      '<line x1="' + (cx - 26) + '" y1="' + cy + '" x2="' + (cx + 26) + '" y2="' + cy + '" stroke="' + stroke + '" stroke-width="1.5"/>' +
      '<rect x="' + (cx - 6) + '" y="' + (cy - 3) + '" width="12" height="6" fill="#ED764B" stroke="' + stroke + '" stroke-width="1.2"/>';
  }
  if (kind === '액자') {
    return '<rect x="' + (cx - 18) + '" y="' + (cy - 22) + '" width="36" height="44" fill="#ED764B" stroke="' + stroke + '" stroke-width="2"/>' +
      '<rect x="' + (cx - 12) + '" y="' + (cy - 16) + '" width="24" height="32" fill="#FFFFFF" stroke="' + stroke + '" stroke-width="1.5"/>';
  }
  if (kind === '수첩') {
    return '<rect x="' + (cx - 17) + '" y="' + (cy - 21) + '" width="34" height="42" fill="#D9F0E9" stroke="' + stroke + '" stroke-width="2"/>' +
      '<line x1="' + (cx - 11) + '" y1="' + (cy - 21) + '" x2="' + (cx - 11) + '" y2="' + (cy + 21) + '" stroke="' + stroke + '" stroke-width="1.5"/>';
  }
  if (kind === '공책') {
    return '<rect x="' + (cx - 19) + '" y="' + (cy - 22) + '" width="38" height="44" fill="#AEDDCF" stroke="' + stroke + '" stroke-width="2"/>' +
      '<rect x="' + (cx - 11) + '" y="' + (cy - 12) + '" width="22" height="10" fill="#FFFFFF" stroke="' + stroke + '" stroke-width="1.2"/>';
  }
  if (kind === '지우개') {
    return '<rect x="' + (cx - 22) + '" y="' + (cy - 12) + '" width="44" height="24" fill="#FFFFFF" stroke="' + stroke + '" stroke-width="2"/>' +
      '<rect x="' + (cx - 22) + '" y="' + (cy - 12) + '" width="26" height="24" fill="#AEDDCF" stroke="' + stroke + '" stroke-width="2"/>';
  }
  if (kind === '삼각자') {
    return '<polygon points="' + (cx - 22) + ',' + (cy + 18) + ' ' + (cx - 22) + ',' + (cy - 20) + ' ' + (cx + 22) + ',' + (cy + 18) + '" fill="#D9F0E9" stroke="' + stroke + '" stroke-width="2"/>' +
      '<polygon points="' + (cx - 14) + ',' + (cy + 11) + ' ' + (cx - 14) + ',' + (cy - 4) + ' ' + (cx + 3) + ',' + (cy + 11) + '" fill="#FFFFFF" stroke="' + stroke + '" stroke-width="1.4"/>';
  }
  if (kind === '트라이앵글') {
    return '<polygon points="' + cx + ',' + (cy - 20) + ' ' + (cx - 22) + ',' + (cy + 18) + ' ' + (cx + 22) + ',' + (cy + 18) + '" fill="none" stroke="' + stroke + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<line x1="' + cx + '" y1="' + (cy - 26) + '" x2="' + cx + '" y2="' + (cy - 20) + '" stroke="#ED764B" stroke-width="2"/>';
  }
  if (kind === '옷걸이') {
    return '<path d="M ' + (cx - 4) + ' ' + (cy - 19) + ' A 5 5 0 1 1 ' + cx + ' ' + (cy - 12) + ' L ' + cx + ' ' + (cy - 8) + '" fill="none" stroke="' + stroke + '" stroke-width="2"/>' +
      '<polygon points="' + cx + ',' + (cy - 8) + ' ' + (cx - 24) + ',' + (cy + 16) + ' ' + (cx + 24) + ',' + (cy + 16) + '" fill="none" stroke="#176E5C" stroke-width="2.8" stroke-linejoin="round"/>';
  }
  if (kind === '세모 표지판') {
    return '<polygon points="' + cx + ',' + (cy - 20) + ' ' + (cx - 23) + ',' + (cy + 18) + ' ' + (cx + 23) + ',' + (cy + 18) + '" fill="#ED764B" stroke="' + stroke + '" stroke-width="2"/>' +
      '<polygon points="' + cx + ',' + (cy - 11) + ' ' + (cx - 14) + ',' + (cy + 13) + ' ' + (cx + 14) + ',' + (cy + 13) + '" fill="#FFFFFF" stroke="' + stroke + '" stroke-width="1.2"/>';
  }
  if (kind === '거울') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="19" fill="#AEDDCF" stroke="' + stroke + '" stroke-width="2.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.4"/>' +
      '<line x1="' + (cx - 6) + '" y1="' + (cy - 6) + '" x2="' + (cx + 4) + '" y2="' + (cy - 10) + '" stroke="#176E5C" stroke-width="1.5"/>';
  }
  if (kind === '탬버린') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="#D9F0E9" stroke="#E2553A" stroke-width="3"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 18) + '" r="3.2" fill="#ED764B" stroke="' + stroke + '" stroke-width="1.2"/>' +
      '<circle cx="' + (cx - 18) + '" cy="' + cy + '" r="3.2" fill="#ED764B" stroke="' + stroke + '" stroke-width="1.2"/>' +
      '<circle cx="' + (cx + 18) + '" cy="' + cy + '" r="3.2" fill="#ED764B" stroke="' + stroke + '" stroke-width="1.2"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 18) + '" r="3.2" fill="#ED764B" stroke="' + stroke + '" stroke-width="1.2"/>';
  }
  if (kind === '시계') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="19" fill="#FFFFFF" stroke="' + stroke + '" stroke-width="2.4"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - 11) + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 8) + '" y2="' + cy + '" stroke="#E2553A" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="2" fill="' + stroke + '"/>';
  }
  return '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#ED764B" stroke="' + stroke + '" stroke-width="2"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="12" fill="none" stroke="#FFFFFF" stroke-width="1.3"/>';
}

function drawKidFaceW107(cx, cy, styleIdx) {
  const st = (styleIdx || 0) % 3;
  let hair = '';
  if (st === 0) {
    hair = '<path d="M ' + (cx - 19) + ' ' + (cy + 2) + ' A 19 19 0 0 1 ' + (cx + 19) + ' ' + (cy + 2) + ' L ' + (cx + 21) + ' ' + (cy + 12) + ' L ' + (cx + 15) + ' ' + (cy - 4) + ' L ' + (cx - 15) + ' ' + (cy - 4) + ' L ' + (cx - 21) + ' ' + (cy + 12) + ' Z" fill="#1B3A5B"/>';
  } else if (st === 1) {
    hair = '<path d="M ' + (cx - 18) + ' ' + cy + ' A 18 18 0 0 1 ' + (cx + 18) + ' ' + cy + ' L ' + (cx + 15) + ' ' + (cy - 7) + ' L ' + cx + ' ' + (cy - 4) + ' L ' + (cx - 15) + ' ' + (cy - 7) + ' Z" fill="#1B3A5B"/>';
  } else {
    hair = '<circle cx="' + (cx - 19) + '" cy="' + (cy + 5) + '" r="5" fill="#1B3A5B"/>' +
      '<circle cx="' + (cx + 19) + '" cy="' + (cy + 5) + '" r="5" fill="#1B3A5B"/>' +
      '<path d="M ' + (cx - 18) + ' ' + cy + ' A 18 18 0 0 1 ' + (cx + 18) + ' ' + cy + ' L ' + (cx - 18) + ' ' + cy + ' Z" fill="#1B3A5B"/>';
  }
  return '<path d="M ' + (cx - 16) + ' ' + (cy + 28) + ' Q ' + cx + ' ' + (cy + 14) + ' ' + (cx + 16) + ' ' + (cy + 28) + ' Z" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="1.8"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="16" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>' +
    hair +
    '<circle cx="' + (cx - 5.5) + '" cy="' + (cy + 2) + '" r="1.8" fill="#1B3A5B"/>' +
    '<circle cx="' + (cx + 5.5) + '" cy="' + (cy + 2) + '" r="1.8" fill="#1B3A5B"/>' +
    '<path d="M ' + (cx - 4.5) + ' ' + (cy + 8) + ' Q ' + cx + ' ' + (cy + 12) + ' ' + (cx + 4.5) + ' ' + (cy + 8) + '" fill="none" stroke="#E2553A" stroke-width="1.6"/>';
}

/**
 * drawShelfScenew107(input) : 진열대 위의 여러 물건과 어린이 말풍선을 그린다.
 * input: { items: string[] (길이 4), kidName: string, speechLines: [string, string], styleIdx?: number }
 * 예시: { items: ['필통', '거울', '삼각자', '수첩'], kidName: '서나', speechLines: ['필통은 네모', '모양이야.'] }
 */
function drawShelfScenew107(input) {
  const W = 340, H = 204;
  const items = input.items || ['필통', '거울', '삼각자', '수첩'];
  const kidName = input.kidName || '서나';
  const lines = input.speechLines || ['필통은 네모', '모양이야.'];
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="10" y="12" width="198" height="180" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
  s += '<rect x="16" y="18" width="90" height="78" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  s += '<rect x="112" y="18" width="90" height="78" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  s += '<rect x="16" y="106" width="90" height="78" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  s += '<rect x="112" y="106" width="90" height="78" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';

  const coords = [[61, 46, 88], [157, 46, 88], [61, 134, 176], [157, 134, 176]];
  for (let i = 0; i < 4; i++) {
    const cx = coords[i][0], cy = coords[i][1], ty = coords[i][2];
    s += drawMiniItemW107(items[i], cx, cy);
    s += '<text x="' + cx + '" y="' + ty + '" text-anchor="middle" font-size="15" font-weight="600" fill="#1B3A5B">' + escW107(items[i]) + '</text>';
  }

  s += '<rect x="216" y="14" width="114" height="74" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  s += '<polygon points="266,88 278,88 274,100" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  s += '<line x1="267" y1="88" x2="277" y2="88" stroke="#FFFFFF" stroke-width="2.5"/>';
  s += '<text x="273" y="44" text-anchor="middle" font-size="15" fill="#1B3A5B">' + escW107(lines[0]) + '</text>';
  s += '<text x="273" y="68" text-anchor="middle" font-size="15" fill="#1B3A5B">' + escW107(lines[1]) + '</text>';

  s += drawKidFaceW107(273, 132, input.styleIdx || 0);
  s += '<text x="273" y="184" text-anchor="middle" font-size="15" font-weight="600" fill="#1B3A5B">' + escW107(kidName) + '</text>';
  s += '</svg>';
  return s;
}

function drawSceneObjW107(kind, cx, cy) {
  const st = '#1B3A5B';
  if (kind === '해') {
    let g = '<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/>';
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const r1 = 20, r2 = 30, da = 0.24;
      const x1 = (cx + r1 * Math.cos(a - da)).toFixed(1), y1 = (cy + r1 * Math.sin(a - da)).toFixed(1);
      const x2 = (cx + r1 * Math.cos(a + da)).toFixed(1), y2 = (cy + r1 * Math.sin(a + da)).toFixed(1);
      const x3 = (cx + r2 * Math.cos(a)).toFixed(1), y3 = (cy + r2 * Math.sin(a)).toFixed(1);
      g += '<polygon points="' + x1 + ',' + y1 + ' ' + x2 + ',' + y2 + ' ' + x3 + ',' + y3 + '" fill="#E2553A" stroke="' + st + '" stroke-width="1.4"/>';
    }
    return g;
  }
  if (kind === '눈사람') {
    return '<circle cx="' + cx + '" cy="' + (cy - 16) + '" r="13" fill="#FFFFFF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 14) + '" r="19" fill="#FFFFFF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 8) + '" r="3" fill="#ED764B" stroke="' + st + '" stroke-width="1.2"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 20) + '" r="3" fill="#ED764B" stroke="' + st + '" stroke-width="1.2"/>';
  }
  if (kind === '배') {
    return '<rect x="' + (cx - 32) + '" y="' + (cy + 6) + '" width="64" height="22" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx - 18) + '" y="' + (cy - 12) + '" width="36" height="18" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx + 4) + '" y="' + (cy - 24) + '" width="10" height="12" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.6"/>' +
      '<circle cx="' + (cx + 16) + '" cy="' + (cy - 30) + '" r="4.5" fill="#FFFFFF" stroke="' + st + '" stroke-width="1.4"/>' +
      '<circle cx="' + (cx + 26) + '" cy="' + (cy - 33) + '" r="5.5" fill="#FFFFFF" stroke="' + st + '" stroke-width="1.4"/>';
  }
  if (kind === '새') {
    return '<circle cx="' + (cx - 16) + '" cy="' + cy + '" r="12" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<polygon points="' + (cx - 28) + ',' + (cy - 5) + ' ' + (cx - 28) + ',' + (cy + 5) + ' ' + (cx - 38) + ',' + cy + '" fill="#ED764B" stroke="' + st + '" stroke-width="1.6"/>' +
      '<rect x="' + (cx - 4) + '" y="' + (cy - 11) + '" width="24" height="22" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>' +
      '<polygon points="' + (cx + 20) + ',' + (cy - 10) + ' ' + (cx + 20) + ',' + (cy + 10) + ' ' + (cx + 35) + ',' + cy + '" fill="#ED764B" stroke="' + st + '" stroke-width="1.6"/>';
  }
  if (kind === '나무') {
    return '<rect x="' + (cx - 7) + '" y="' + (cy + 8) + '" width="14" height="26" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/>' +
      '<polygon points="' + cx + ',' + (cy - 14) + ' ' + (cx - 26) + ',' + (cy + 10) + ' ' + (cx + 26) + ',' + (cy + 10) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<polygon points="' + cx + ',' + (cy - 32) + ' ' + (cx - 20) + ',' + (cy - 8) + ' ' + (cx + 20) + ',' + (cy - 8) + '" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>';
  }
  if (kind === '집') {
    return '<rect x="' + (cx - 24) + '" y="' + (cy - 4) + '" width="48" height="36" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>' +
      '<polygon points="' + cx + ',' + (cy - 30) + ' ' + (cx - 30) + ',' + (cy - 4) + ' ' + (cx + 30) + ',' + (cy - 4) + '" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx - 8) + '" y="' + (cy + 10) + '" width="16" height="22" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.6"/>';
  }
  if (kind === '로봇') {
    return '<rect x="' + (cx - 14) + '" y="' + (cy - 30) + '" width="28" height="20" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx - 20) + '" y="' + (cy - 10) + '" width="40" height="26" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx - 16) + '" y="' + (cy + 16) + '" width="10" height="18" fill="#ED764B" stroke="' + st + '" stroke-width="1.6"/>' +
      '<rect x="' + (cx + 6) + '" y="' + (cy + 16) + '" width="10" height="18" fill="#ED764B" stroke="' + st + '" stroke-width="1.6"/>';
  }
  if (kind === '나비') {
    return '<polygon points="' + cx + ',' + cy + ' ' + (cx - 26) + ',' + (cy - 20) + ' ' + (cx - 26) + ',' + (cy + 20) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<polygon points="' + cx + ',' + cy + ' ' + (cx + 26) + ',' + (cy - 20) + ' ' + (cx + 26) + ',' + (cy + 20) + '" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/>';
  }
  if (kind === '미끄럼틀') {
    return '<polygon points="' + (cx - 16) + ',' + (cy - 32) + ' ' + (cx - 32) + ',' + (cy - 14) + ' ' + cx + ',' + (cy - 14) + '" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx - 28) + '" y="' + (cy - 14) + '" width="24" height="44" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx - 24) + '" y="' + (cy + 4) + '" width="16" height="10" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.4"/>' +
      '<g transform="translate(' + (cx + 12) + ',' + (cy + 10) + ') rotate(38)"><rect x="-24" y="-5" width="48" height="10" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/></g>';
  }
  if (kind === '회전 무대') {
    return '<rect x="' + (cx - 5) + '" y="' + (cy - 20) + '" width="10" height="36" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 24) + '" r="9" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx - 28) + '" y="' + (cy + 16) + '" width="56" height="12" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>' +
      '<circle cx="' + (cx - 18) + '" cy="' + (cy + 22) + '" r="4" fill="#ED764B" stroke="' + st + '" stroke-width="1.4"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 22) + '" r="4" fill="#ED764B" stroke="' + st + '" stroke-width="1.4"/>' +
      '<circle cx="' + (cx + 18) + '" cy="' + (cy + 22) + '" r="4" fill="#ED764B" stroke="' + st + '" stroke-width="1.4"/>';
  }
  if (kind === '시소') {
    return '<polygon points="' + cx + ',' + (cy + 6) + ' ' + (cx - 14) + ',' + (cy + 30) + ' ' + (cx + 14) + ',' + (cy + 30) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<g transform="translate(' + cx + ',' + (cy + 4) + ') rotate(-14)"><rect x="-34" y="-5" width="68" height="10" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/></g>';
  }
  if (kind === '그네') {
    return '<rect x="' + (cx - 30) + '" y="' + (cy - 24) + '" width="60" height="8" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx - 28) + '" y="' + (cy - 16) + '" width="7" height="46" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx + 21) + '" y="' + (cy - 16) + '" width="7" height="46" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx - 12) + '" y="' + (cy - 16) + '" width="4" height="28" fill="#176E5C" stroke="' + st + '" stroke-width="1.2"/>' +
      '<rect x="' + (cx + 8) + '" y="' + (cy - 16) + '" width="4" height="28" fill="#176E5C" stroke="' + st + '" stroke-width="1.2"/>' +
      '<rect x="' + (cx - 16) + '" y="' + (cy + 12) + '" width="32" height="8" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/>';
  }
  if (kind === '기차 기구') {
    return '<polygon points="' + (cx - 18) + ',' + (cy - 8) + ' ' + (cx - 18) + ',' + (cy + 14) + ' ' + (cx - 34) + ',' + (cy + 14) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>' +
      '<rect x="' + (cx - 18) + '" y="' + (cy - 14) + '" width="46" height="28" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>' +
      '<circle cx="' + (cx - 6) + '" cy="' + (cy + 22) + '" r="8" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/>' +
      '<circle cx="' + (cx + 16) + '" cy="' + (cy + 22) + '" r="8" fill="#ED764B" stroke="' + st + '" stroke-width="1.8"/>';
  }
  return '<circle cx="' + (cx - 12) + '" cy="' + cy + '" r="16" fill="none" stroke="#ED764B" stroke-width="4"/>' +
    '<circle cx="' + (cx + 12) + '" cy="' + (cy + 8) + '" r="16" fill="none" stroke="#176E5C" stroke-width="4"/>';
}

/**
 * drawCompositeScenew107(input) : 여러 도형으로 이루어진 대상 3개를 이름표와 함께 한 장면에 그린다.
 * input: { objects: string[] (길이 3) }
 * 예시: { objects: ['해', '배', '새'] }
 */
function drawCompositeScenew107(input) {
  const W = 340, H = 178;
  const objs = input.objects || ['해', '배', '새'];
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="8" y="8" width="324" height="162" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  s += '<line x1="116" y1="16" x2="116" y2="162" stroke="#D9F0E9" stroke-width="2"/>';
  s += '<line x1="224" y1="16" x2="224" y2="162" stroke="#D9F0E9" stroke-width="2"/>';
  const xs = [62, 170, 278];
  for (let i = 0; i < 3; i++) {
    s += drawSceneObjW107(objs[i], xs[i], 76);
    s += '<rect x="' + (xs[i] - 44) + '" y="132" width="88" height="28" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
    s += '<text x="' + xs[i] + '" y="152" text-anchor="middle" font-size="15" font-weight="600" fill="#1B3A5B">' + escW107(objs[i]) + '</text>';
  }
  s += '</svg>';
  return s;
}

function drawSolidTraceW107(kind, cx, cy) {
  const st = '#1B3A5B';
  let g = '<polygon points="' + (cx - 58) + ',' + (cy + 36) + ' ' + (cx + 42) + ',' + (cy + 36) + ' ' + (cx + 60) + ',' + (cy + 2) + ' ' + (cx - 40) + ',' + (cy + 2) + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  let px = cx + 28, py = cy + 28;
  if (kind === '나무토막') {
    g += '<polygon points="' + (cx - 34) + ',' + (cy + 26) + ' ' + (cx + 22) + ',' + (cy + 26) + ' ' + (cx + 22) + ',' + (cy - 4) + ' ' + (cx - 34) + ',' + (cy - 4) + '" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polygon points="' + (cx - 34) + ',' + (cy - 4) + ' ' + (cx + 22) + ',' + (cy - 4) + ' ' + (cx + 36) + ',' + (cy - 18) + ' ' + (cx - 20) + ',' + (cy - 18) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polygon points="' + (cx + 22) + ',' + (cy + 26) + ' ' + (cx + 36) + ',' + (cy + 12) + ' ' + (cx + 36) + ',' + (cy - 18) + ' ' + (cx + 22) + ',' + (cy - 4) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polyline points="' + (cx - 34) + ',' + (cy + 26) + ' ' + (cx + 22) + ',' + (cy + 26) + ' ' + (cx + 36) + ',' + (cy + 12) + '" fill="none" stroke="#E2553A" stroke-width="3"/>';
    px = cx + 29; py = cy + 20;
  } else if (kind === '우유갑') {
    g += '<rect x="' + (cx - 18) + '" y="' + (cy - 16) + '" width="32" height="42" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polygon points="' + (cx + 14) + ',' + (cy + 26) + ' ' + (cx + 26) + ',' + (cy + 16) + ' ' + (cx + 26) + ',' + (cy - 26) + ' ' + (cx + 14) + ',' + (cy - 16) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polygon points="' + (cx - 18) + ',' + (cy - 16) + ' ' + (cx + 14) + ',' + (cy - 16) + ' ' + (cx + 4) + ',' + (cy - 32) + ' ' + (cx - 8) + ',' + (cy - 32) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polygon points="' + (cx + 14) + ',' + (cy - 16) + ' ' + (cx + 26) + ',' + (cy - 26) + ' ' + (cx + 4) + ',' + (cy - 32) + '" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polyline points="' + (cx - 18) + ',' + (cy + 26) + ' ' + (cx + 14) + ',' + (cy + 26) + ' ' + (cx + 26) + ',' + (cy + 16) + '" fill="none" stroke="#E2553A" stroke-width="3"/>';
    px = cx + 22; py = cy + 21;
  } else if (kind === '주사위') {
    g += '<rect x="' + (cx - 20) + '" y="' + (cy - 8) + '" width="34" height="34" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polygon points="' + (cx - 20) + ',' + (cy - 8) + ' ' + (cx + 14) + ',' + (cy - 8) + ' ' + (cx + 26) + ',' + (cy - 20) + ' ' + (cx - 8) + ',' + (cy - 20) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polygon points="' + (cx + 14) + ',' + (cy + 26) + ' ' + (cx + 26) + ',' + (cy + 14) + ' ' + (cx + 26) + ',' + (cy - 20) + ' ' + (cx + 14) + ',' + (cy - 8) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<circle cx="' + (cx - 3) + '" cy="' + (cy + 9) + '" r="3" fill="#E2553A"/>';
    g += '<polyline points="' + (cx - 20) + ',' + (cy + 26) + ' ' + (cx + 14) + ',' + (cy + 26) + ' ' + (cx + 26) + ',' + (cy + 14) + '" fill="none" stroke="#E2553A" stroke-width="3"/>';
    px = cx + 22; py = cy + 20;
  } else if (kind === '원기둥') {
    g += '<path d="M ' + (cx - 22) + ' ' + (cy - 18) + ' L ' + (cx - 22) + ' ' + (cy + 20) + ' A 22 9 0 0 0 ' + (cx + 22) + ' ' + (cy + 20) + ' L ' + (cx + 22) + ' ' + (cy - 18) + ' Z" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<ellipse cx="' + cx + '" cy="' + (cy - 18) + '" rx="22" ry="9" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<path d="M ' + (cx - 22) + ' ' + (cy + 20) + ' A 22 9 0 0 0 ' + (cx + 22) + ' ' + (cy + 20) + '" fill="none" stroke="#E2553A" stroke-width="3.2"/>';
    px = cx + 22; py = cy + 20;
  } else if (kind === '고깔') {
    g += '<path d="M ' + cx + ' ' + (cy - 30) + ' L ' + (cx - 24) + ' ' + (cy + 20) + ' A 24 9 0 0 0 ' + (cx + 24) + ' ' + (cy + 20) + ' Z" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<path d="M ' + (cx - 24) + ' ' + (cy + 20) + ' A 24 9 0 0 0 ' + (cx + 24) + ' ' + (cy + 20) + '" fill="none" stroke="#E2553A" stroke-width="3.2"/>';
    px = cx + 24; py = cy + 20;
  } else {
    g += '<polygon points="' + (cx - 26) + ',' + (cy + 26) + ' ' + (cx + 22) + ',' + (cy + 26) + ' ' + (cx - 2) + ',' + (cy + 12) + '" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polygon points="' + (cx - 26) + ',' + (cy + 26) + ' ' + (cx + 22) + ',' + (cy + 26) + ' ' + (cx + 22) + ',' + (cy - 16) + ' ' + (cx - 26) + ',' + (cy - 16) + '" fill="#D9F0E9" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<polygon points="' + (cx - 26) + ',' + (cy - 16) + ' ' + (cx + 22) + ',' + (cy - 16) + ' ' + (cx - 2) + ',' + (cy - 30) + '" fill="#AEDDCF" stroke="' + st + '" stroke-width="1.8"/>';
    g += '<line x1="' + (cx - 26) + '" y1="' + (cy + 26) + '" x2="' + (cx + 22) + '" y2="' + (cy + 26) + '" stroke="#E2553A" stroke-width="3.2"/>';
    px = cx + 22; py = cy + 26;
  }
  g += '<polygon points="' + px + ',' + py + ' ' + (px + 7) + ',' + (py - 4) + ' ' + (px + 3) + ',' + (py - 9) + '" fill="#E2553A" stroke="' + st + '" stroke-width="1"/>';
  g += '<polygon points="' + (px + 7) + ',' + (py - 4) + ' ' + (px + 23) + ',' + (py - 26) + ' ' + (px + 19) + ',' + (py - 31) + ' ' + (px + 3) + ',' + (py - 9) + '" fill="#ED764B" stroke="' + st + '" stroke-width="1.4"/>';
  return g;
}

function drawBodyKidW107(shape, cx, cy, styleIdx) {
  let g = drawKidFaceW107(cx, cy + 16, styleIdx);
  const armSt = '#ED764B';
  const outSt = '#1B3A5B';
  if (shape === '동그라미') {
    g += '<circle cx="' + cx + '" cy="' + (cy + 4) + '" r="34" fill="none" stroke="' + outSt + '" stroke-width="8"/>';
    g += '<circle cx="' + cx + '" cy="' + (cy + 4) + '" r="34" fill="none" stroke="' + armSt + '" stroke-width="4.5"/>';
    g += '<circle cx="' + cx + '" cy="' + (cy - 30) + '" r="4.5" fill="#FFFFFF" stroke="' + outSt + '" stroke-width="1.6"/>';
  } else if (shape === '세모') {
    const pts = cx + ',' + (cy - 34) + ' ' + (cx - 38) + ',' + (cy + 34) + ' ' + (cx + 38) + ',' + (cy + 34);
    g += '<polygon points="' + pts + '" fill="none" stroke="' + outSt + '" stroke-width="8" stroke-linejoin="miter"/>';
    g += '<polygon points="' + pts + '" fill="none" stroke="' + armSt + '" stroke-width="4.5" stroke-linejoin="miter"/>';
    g += '<circle cx="' + cx + '" cy="' + (cy - 34) + '" r="4.5" fill="#FFFFFF" stroke="' + outSt + '" stroke-width="1.6"/>';
  } else {
    g += '<rect x="' + (cx - 34) + '" y="' + (cy - 28) + '" width="68" height="62" fill="none" stroke="' + outSt + '" stroke-width="8" stroke-linejoin="miter"/>';
    g += '<rect x="' + (cx - 34) + '" y="' + (cy - 28) + '" width="68" height="62" fill="none" stroke="' + armSt + '" stroke-width="4.5" stroke-linejoin="miter"/>';
    g += '<circle cx="' + cx + '" cy="' + (cy - 28) + '" r="4.5" fill="#FFFFFF" stroke="' + outSt + '" stroke-width="1.6"/>';
  }
  return g;
}

/**
 * drawPairFindw107(input) : 본뜨기 한 쌍(trace), 모양 카드(shapeCard), 몸 모양 한 쌍(body), 손 모양 세 어린이(hands)를 그린다.
 * input: { mode: 'trace'|'shapeCard'|'body'|'hands', ... }
 * 예시: { mode: 'trace', items: [{ label: '가', kind: '나무토막' }, { label: '나', kind: '원기둥' }] }
 */
function drawPairFindw107(input) {
  const mode = input.mode || 'trace';
  const W = 340;
  if (mode === 'shapeCard') {
    const H = 128;
    const sh = input.shape || '동그라미';
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="85" y="10" width="170" height="108" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
    s += '<rect x="95" y="18" width="150" height="92" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.4"/>';
    if (sh === '동그라미') {
      s += '<circle cx="170" cy="64" r="32" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="2.4"/>';
    } else if (sh === '세모') {
      s += '<polygon points="170,28 134,94 206,94" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="2.4"/>';
    } else {
      s += '<rect x="136" y="32" width="68" height="64" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="2.4"/>';
    }
    s += '</svg>';
    return s;
  }
  if (mode === 'trace') {
    const H = 162;
    const items = input.items || [{ label: '가', kind: '나무토막' }, { label: '나', kind: '원기둥' }];
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    const xs = [88, 252];
    for (let i = 0; i < 2; i++) {
      s += '<rect x="' + (i === 0 ? 10 : 174) + '" y="10" width="156" height="142" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
      s += '<text x="' + (i === 0 ? 28 : 192) + '" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#1B3A5B">' + escW107(items[i].label) + '</text>';
      s += drawSolidTraceW107(items[i].kind, xs[i], 92);
    }
    s += '</svg>';
    return s;
  }
  if (mode === 'body') {
    const H = 176;
    const kids = input.kids || [{ name: '서연', shape: '동그라미' }, { name: '민준', shape: '세모' }];
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    const xs = [88, 252];
    for (let i = 0; i < 2; i++) {
      s += '<rect x="' + (i === 0 ? 10 : 174) + '" y="10" width="156" height="156" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
      s += drawBodyKidW107(kids[i].shape, xs[i], 76, i + (input.styleBase || 0));
      s += '<rect x="' + (xs[i] - 34) + '" y="132" width="68" height="26" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
      s += '<text x="' + xs[i] + '" y="150" text-anchor="middle" font-size="15" font-weight="600" fill="#1B3A5B">' + escW107(kids[i].name) + '</text>';
    }
    s += '</svg>';
    return s;
  }
  const H = 182;
  const kids = input.kids || [
    { name: '선아', shape: '동그라미' },
    { name: '유정', shape: '세모' },
    { name: '민수', shape: '네모' }
  ];
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  const xs = [60, 170, 280];
  for (let i = 0; i < 3; i++) {
    const cx = xs[i];
    s += '<rect x="' + (cx - 50) + '" y="10" width="100" height="162" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<rect x="' + (cx - 32) + '" y="18" width="64" height="52" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
    if (kids[i].shape === '동그라미') {
      s += '<circle cx="' + cx + '" cy="44" r="16" fill="none" stroke="#E2553A" stroke-width="4"/>';
    } else if (kids[i].shape === '세모') {
      s += '<polygon points="' + cx + ',26 ' + (cx - 18) + ',58 ' + (cx + 18) + ',58" fill="none" stroke="#E2553A" stroke-width="4" stroke-linejoin="miter"/>';
    } else {
      s += '<rect x="' + (cx - 16) + '" y="28" width="32" height="32" fill="none" stroke="#E2553A" stroke-width="4"/>';
    }
    s += drawKidFaceW107(cx, 102, i + (input.styleBase || 0));
    s += '<text x="' + cx + '" y="158" text-anchor="middle" font-size="15" font-weight="600" fill="#1B3A5B">' + escW107(kids[i].name) + '</text>';
  }
  s += '</svg>';
  return s;
}

function renderPiecesW107(pieces) {
  let g = '';
  const fillMap = { mint: '#D9F0E9', teal: '#AEDDCF', coral: '#ED764B', red: '#E2553A', white: '#FFFFFF' };
  for (let i = 0; i < pieces.length; i++) {
    const p = pieces[i];
    const fill = fillMap[p.c] || '#AEDDCF';
    if (p.t === 'rect') {
      g += '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" fill="' + fill + '" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (p.t === 'circle') {
      g += '<circle cx="' + p.cx + '" cy="' + p.cy + '" r="' + p.r + '" fill="' + fill + '" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (p.t === 'tri') {
      const pts = p.pts.map(function (pt) { return pt[0] + ',' + pt[1]; }).join(' ');
      g += '<polygon points="' + pts + '" fill="' + fill + '" stroke="#1B3A5B" stroke-width="1.8" stroke-linejoin="round"/>';
    }
  }
  return g;
}

/**
 * drawShapeArtCountw107(input) : 도형 조각으로 꾸민 그림(세 가지 세기, 단일 그림, 5개 모형 비교)을 그린다.
 * input: { mode: 'countAll'|'single'|'fiveArts', pieces?: array, arts?: [{ label, pieces }] }
 * 예시: { mode: 'single', pieces: [{ t: 'rect', x: 120, y: 60, w: 60, h: 40, c: 'mint' }] }
 */
function drawShapeArtCountw107(input) {
  const mode = input.mode || 'single';
  const W = 340;
  if (mode === 'countAll') {
    const H = 192;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="10" y="10" width="182" height="172" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    s += renderPiecesW107(input.pieces || []);

    const rows = [
      { y: 38, mark: '㉠', icon: '<rect x="204" y="24" width="24" height="24" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="1.8"/>' },
      { y: 96, mark: '㉡', icon: '<polygon points="216,80 202,106 230,106" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.8"/>' },
      { y: 154, mark: '㉢', icon: '<circle cx="216" cy="150" r="13" fill="#D9F0E9" stroke="#1B3A5B" stroke-width="1.8"/>' }
    ];
    for (let i = 0; i < 3; i++) {
      const ry = rows[i].y;
      s += rows[i].icon;
      s += '<text x="236" y="' + (ry + 4) + '" font-size="16" font-weight="600" fill="#1B3A5B">:</text>';
      s += '<rect x="248" y="' + (ry - 15) + '" width="36" height="32" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
      s += '<text x="266" y="' + (ry + 6) + '" text-anchor="middle" font-size="16" font-weight="700" fill="#1B3A5B">' + rows[i].mark + '</text>';
      s += '<text x="292" y="' + (ry + 5) + '" font-size="16" fill="#1B3A5B">개</text>';
    }
    s += '</svg>';
    return s;
  }
  if (mode === 'single') {
    const H = 166;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="10" y="10" width="320" height="146" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    s += renderPiecesW107(input.pieces || []);
    s += '</svg>';
    return s;
  }
  const H = 220;
  const arts = input.arts || [];
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  const boxes = [
    [10, 10], [119, 10], [228, 10],
    [64, 114], [174, 114]
  ];
  for (let i = 0; i < arts.length && i < 5; i++) {
    const bx = boxes[i][0], by = boxes[i][1];
    s += '<rect x="' + bx + '" y="' + by + '" width="102" height="96" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (bx + 15) + '" y="' + (by + 20) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#1B3A5B">' + escW107(arts[i].label) + '</text>';
    s += '<g transform="translate(' + bx + ',' + by + ')">' + renderPiecesW107(arts[i].pieces || []) + '</g>';
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawShelfScenew107: drawShelfScenew107,
  drawCompositeScenew107: drawCompositeScenew107,
  drawPairFindw107: drawPairFindw107,
  drawShapeArtCountw107: drawShapeArtCountw107
};

REGISTER((function (H) {
  const T = [];

  const E29_RECT = ['액자', '계산기', '지폐', '우표', '공책', '수첩', '달력', '접시네모', '시계네모'];
  const E29_TRI = ['옷걸이', '삼각김밥', '샌드위치', '삼각자', '트라이앵글'];
  const E29_CIR = ['동전', '시계원', '접시원', '훌라후프', '탬버린', '바퀴'];
  const COLORS = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
  const KIDS = ['서나', '민서', '지호', '수민', '유정', '민수', '규석', '하은', '도윤', '서연'];

  function pickE29Pool(shapeName) {
    if (shapeName === '네모 모양') return E29_RECT;
    if (shapeName === '세모 모양') return E29_TRI;
    return E29_CIR;
  }

  // 묶음 1 - 문항 1 (단계 2)
  T.push({
    id: 'w10701',
    name: '진열대 물건에서 모양 찾기',
    pages: [1],
    level: 2,
    gen(R) {
      const shelfGroups = [
        { shape: '네모 모양', short: '네모', list: ['필통', '액자', '수첩', '공책', '지우개'] },
        { shape: '세모 모양', short: '세모', list: ['삼각자', '트라이앵글', '옷걸이', '세모 표지판'] },
        { shape: '동그라미 모양', short: '동그라미', list: ['거울', '탬버린', '시계', '동전'] }
      ];
      const dupIdx = R.int(0, 2);
      const picked = [];
      for (let g = 0; g < 3; g++) {
        const cnt = g === dupIdx ? 2 : 1;
        const its = R.sample(shelfGroups[g].list, cnt);
        for (const it of its) picked.push({ item: it, shape: shelfGroups[g].shape, short: shelfGroups[g].short });
      }
      const ordered = R.shuffle(picked);
      const spIdx = R.int(0, 3);
      const others = [0, 1, 2, 3].filter(i => i !== spIdx);
      const qPair = R.shuffle([spIdx, ...R.sample(others, 1)]);
      const itemA = ordered[qPair[0]], itemB = ordered[qPair[1]];
      const sp = ordered[spIdx];
      const kidName = R.pick(KIDS);

      const allShapes = ['네모 모양', '세모 모양', '동그라미 모양'];
      const correct = itemA.shape + ', ' + itemB.shape;
      const wrongs = [];
      for (const s1 of allShapes) {
        for (const s2 of allShapes) {
          const cand = s1 + ', ' + s2;
          if (cand !== correct) wrongs.push(cand);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));
      const spLine1 = sp.item + H.josa(sp.item, '은는') + ' ' + sp.short;
      return {
        question: kidName + H.josa(kidName, '이가') + ' 이야기한 것을 보고, 말풍선에서 설명한 모양을 참고하여 진열대에 있는 ' +
          '' + itemA.item + H.josa(itemA.item, '과와') + ' ' + itemB.item + '의 모양을 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawShelfScenew107',
          input: {
            items: ordered.map(x => x.item),
            kidName,
            speechLines: [sp.item + H.josa(sp.item, '은는'), sp.short + (sp.short === '세모' || sp.short === '네모' || sp.short === '동그라미' ? '야.' : '이야.')],
            styleIdx: R.int(0, 2)
          }
        },
        choices,
        answer,
        solution: itemA.item + H.josa(itemA.item, '은는') + ' ' + itemA.shape + '이고, ' +
          itemB.item + H.josa(itemB.item, '은는') + ' ' + itemB.shape + '이다.'
      };
    }
  });

  // 묶음 1 - 문항 2 (단계 2)
  T.push({
    id: 'w10702',
    name: '상자 속 물건 중 같은 모양 모두 찾기',
    pages: [2],
    level: 2,
    gen(R) {
      const targetShape = R.pick(['네모 모양', '세모 모양', '동그라미 모양']);
      const otherShapes = ['네모 모양', '세모 모양', '동그라미 모양'].filter(s => s !== targetShape);
      const targetCount = R.pick([2, 3]);
      const rem = 8 - targetCount;
      const c1 = R.int(2, rem - 2);
      const c2 = rem - c1;

      const tItems = R.sample(pickE29Pool(targetShape), targetCount).map(k => ({ kind: k, shape: targetShape }));
      const o1Items = R.sample(pickE29Pool(otherShapes[0]), c1).map(k => ({ kind: k, shape: otherShapes[0] }));
      const o2Items = R.sample(pickE29Pool(otherShapes[1]), c2).map(k => ({ kind: k, shape: otherShapes[1] }));

      const labels = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥', '㉦', '㉧'];
      const mixed = R.shuffle([...tItems, ...o1Items, ...o2Items]).map((x, idx) => ({
        kind: x.kind,
        shape: x.shape,
        color: R.pick(COLORS),
        label: labels[idx]
      }));

      const ansLabels = mixed.filter(x => x.shape === targetShape).map(x => x.label);
      const correct = ansLabels.join(', ');

      const wrongsSet = new Set();
      for (let tries = 0; tries < 50 && wrongsSet.size < 6; tries++) {
        const k = R.pick([targetCount, targetCount === 2 ? 3 : 2]);
        const sub = R.sample(labels, k).sort((a, b) => labels.indexOf(a) - labels.indexOf(b)).join(', ');
        if (sub !== correct) wrongsSet.add(sub);
      }
      const { choices, answer } = H.choices(R, correct, Array.from(wrongsSet));
      return {
        question: '상자 안에 있는 여러 가지 물건 중에서 ' + targetShape + '인 것을 모두 고르세요.',
        figure: {
          tool: 'drawObjectShapeE29H',
          input: {
            mode: 'grid',
            cols: 4,
            boxed: true,
            items: mixed.map(x => ({ kind: x.kind, color: x.color, label: x.label }))
          }
        },
        choices,
        answer,
        solution: targetShape + '인 물건을 모두 찾으면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 2 - 문항 3 (단계 3)
  T.push({
    id: 'w10703',
    name: '여러 물건과 같은 모양 짝 짓기',
    pages: [3],
    level: 3,
    gen(R) {
      const shapes = R.shuffle(['네모 모양', '세모 모양', '동그라미 모양']);
      const labels = ['가', '나', '다'];
      const items = shapes.map((sh, i) => ({
        kind: R.pick(pickE29Pool(sh)),
        color: R.pick(COLORS),
        label: labels[i],
        shape: sh
      }));

      const correct = shapes.join(', ');
      const perms = [
        ['네모 모양', '세모 모양', '동그라미 모양'],
        ['네모 모양', '동그라미 모양', '세모 모양'],
        ['세모 모양', '네모 모양', '동그라미 모양'],
        ['세모 모양', '동그라미 모양', '네모 모양'],
        ['동그라미 모양', '네모 모양', '세모 모양'],
        ['동그라미 모양', '세모 모양', '네모 모양']
      ].map(p => p.join(', ')).filter(s => s !== correct);

      const { choices, answer } = H.choices(R, correct, R.shuffle(perms));
      return {
        question: '그림의 가, 나, 다 물건과 같은 모양을 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawObjectShapeE29H',
          input: {
            mode: 'grid',
            cols: 3,
            boxed: true,
            items: items.map(x => ({ kind: x.kind, color: x.color, label: x.label }))
          }
        },
        choices,
        answer,
        solution: '가는 ' + shapes[0] + ', 나는 ' + shapes[1] + ', 다는 ' + shapes[2] + '이다.'
      };
    }
  });

  // 묶음 2 - 문항 4 (단계 3)
  T.push({
    id: 'w10704',
    name: '모양이 같은 물건 찾기',
    pages: [4],
    level: 3,
    gen(R) {
      const targetShape = R.pick(['네모 모양', '세모 모양', '동그라미 모양']);
      const otherShapes = ['네모 모양', '세모 모양', '동그라미 모양'].filter(s => s !== targetShape);
      const pair = R.sample(pickE29Pool(targetShape), 2);
      const bogiItem = { kind: pair[0], color: R.pick(COLORS), label: '[보기]' };

      const w1 = R.sample(pickE29Pool(otherShapes[0]), 2);
      const w2 = R.sample(pickE29Pool(otherShapes[1]), 2);
      const candKinds = R.shuffle([
        { kind: pair[1], ok: true },
        { kind: w1[0], ok: false },
        { kind: w1[1], ok: false },
        { kind: w2[0], ok: false },
        { kind: w2[1], ok: false }
      ]);
      const korLabels = ['가', '나', '다', '라', '마'];
      let correct = '가';
      const gridItems = [bogiItem];
      for (let i = 0; i < 5; i++) {
        if (candKinds[i].ok) correct = korLabels[i];
        gridItems.push({ kind: candKinds[i].kind, color: R.pick(COLORS), label: korLabels[i] });
      }
      const wrongs = korLabels.filter(l => l !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '[보기]의 물건과 모양이 같은 물건을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawObjectShapeE29H',
          input: {
            mode: 'grid',
            cols: 3,
            boxed: true,
            items: gridItems
          }
        },
        choices,
        answer,
        solution: '[보기]의 물건과 ' + correct + ' 물건은 모두 ' + targetShape + '이다.'
      };
    }
  });

  // 묶음 3 - 문항 5 (단계 3)
  T.push({
    id: 'w10705',
    name: '꾸민 그림을 보고 알맞게 이야기한 친구 찾기',
    pages: [5],
    level: 3,
    gen(R) {
      const scenePool = [
        {
          name: '해',
          trueTexts: ['해는 세모 모양과 동그라미 모양으로 되어 있어.', '해에는 네모 모양이 없어.'],
          falseTexts: ['해는 동그라미 모양으로만 되어 있어.', '해에는 네모 모양이 있어.']
        },
        {
          name: '눈사람',
          trueTexts: ['눈사람은 동그라미 모양으로만 되어 있어.', '눈사람에는 세모 모양이 없어.'],
          falseTexts: ['눈사람은 네모 모양과 동그라미 모양으로 되어 있어.', '눈사람에는 세모 모양이 있어.']
        },
        {
          name: '배',
          trueTexts: ['배는 네모 모양과 동그라미 모양으로 되어 있어.', '배에는 세모 모양이 없어.'],
          falseTexts: ['배는 네모 모양으로만 되어 있어.', '배에는 세모 모양이 있어.']
        },
        {
          name: '새',
          trueTexts: ['새는 네모, 세모, 동그라미 모양이 모두 있어.', '새에는 세 가지 모양이 모두 들어 있어.'],
          falseTexts: ['새에는 네모 모양이 없어.', '새는 세모 모양과 동그라미 모양으로만 되어 있어.']
        },
        {
          name: '나무',
          trueTexts: ['나무는 네모 모양과 세모 모양으로 되어 있어.', '나무에는 동그라미 모양이 없어.'],
          falseTexts: ['나무는 세모 모양으로만 되어 있어.', '나무에는 동그라미 모양이 있어.']
        },
        {
          name: '집',
          trueTexts: ['집은 네모 모양과 세모 모양으로 되어 있어.', '집에는 동그라미 모양이 없어.'],
          falseTexts: ['집은 네모 모양으로만 되어 있어.', '집에는 동그라미 모양이 있어.']
        },
        {
          name: '로봇',
          trueTexts: ['로봇은 네모 모양으로만 되어 있어.', '로봇에는 동그라미 모양이 없어.'],
          falseTexts: ['로봇은 네모 모양과 동그라미 모양으로 되어 있어.', '로봇에는 세모 모양이 있어.']
        },
        {
          name: '나비',
          trueTexts: ['나비는 세모 모양으로만 되어 있어.', '나비에는 네모 모양이 없어.'],
          falseTexts: ['나비는 세모 모양과 동그라미 모양으로 되어 있어.', '나비에는 네모 모양이 있어.']
        }
      ];

      const chosen = R.sample(scenePool, 3);
      const names = R.sample(KIDS, 5);
      const ansObj = R.pick(chosen);
      const correctStmt = names[0] + ': ' + R.pick(ansObj.trueTexts);

      const falsePool = [];
      for (const obj of chosen) {
        for (const ft of obj.falseTexts) falsePool.push(ft);
      }
      const pickedFalse = R.sample(falsePool, 4);
      const wrongs = pickedFalse.map((ft, idx) => names[idx + 1] + ': ' + ft);
      const { choices, answer } = H.choices(R, correctStmt, wrongs);
      return {
        question: '그림을 보고 알맞게 이야기한 친구를 고르세요.',
        figure: {
          tool: 'drawCompositeScenew107',
          input: { objects: chosen.map(x => x.name) }
        },
        choices,
        answer,
        solution: '알맞게 이야기한 친구는 ' + names[0] + '이다.'
      };
    }
  });

  // 묶음 4 - 문항 6 (단계 4)
  T.push({
    id: 'w10706',
    name: '놀이터 그림을 보고 잘못 이야기한 사람 찾기',
    pages: [6],
    level: 4,
    gen(R) {
      const playPool = [
        {
          name: '미끄럼틀',
          trueTexts: ['미끄럼틀에는 네모 모양과 세모 모양이 있어.', '미끄럼틀에는 동그라미 모양이 없어.'],
          falseTexts: ['미끄럼틀에는 네모 모양만 있어.', '미끄럼틀에는 동그라미 모양이 있어.']
        },
        {
          name: '회전 무대',
          trueTexts: ['회전 무대에는 동그라미 모양이 있어.', '회전 무대에는 네모 모양과 동그라미 모양이 있어.'],
          falseTexts: ['회전 무대에는 세모 모양이 있어.', '회전 무대에는 동그라미 모양이 없어.']
        },
        {
          name: '시소',
          trueTexts: ['시소에는 네모 모양과 세모 모양이 있어.', '시소에는 동그라미 모양이 없어.'],
          falseTexts: ['시소에는 세모 모양만 있어.', '시소에는 동그라미 모양이 있어.']
        },
        {
          name: '그네',
          trueTexts: ['그네는 네모 모양으로만 되어 있어.', '그네에는 세모 모양이 없어.'],
          falseTexts: ['그네에는 세모 모양이 있어.', '그네에는 동그라미 모양이 있어.']
        },
        {
          name: '기차 기구',
          trueTexts: ['기차 기구에는 네모, 세모, 동그라미 모양이 모두 있어.', '기차 기구에는 동그라미 모양이 있어.'],
          falseTexts: ['기차 기구에는 세모 모양이 없어.', '기차 기구는 네모 모양과 동그라미 모양으로만 되어 있어.']
        }
      ];

      const chosen = R.sample(playPool, 3);
      const names = R.sample(KIDS, 5);
      const wrongTarget = R.pick(chosen);
      const correctStmt = names[0] + ': ' + R.pick(wrongTarget.falseTexts);

      const truePool = [];
      for (const obj of chosen) {
        for (const tt of obj.trueTexts) truePool.push(tt);
      }
      const pickedTrue = R.sample(truePool, 4);
      const wrongs = pickedTrue.map((tt, idx) => names[idx + 1] + ': ' + tt);
      const { choices, answer } = H.choices(R, correctStmt, wrongs);
      return {
        question: '그림을 보고 잘못 이야기한 사람을 고르세요.',
        figure: {
          tool: 'drawCompositeScenew107',
          input: { objects: chosen.map(x => x.name) }
        },
        choices,
        answer,
        solution: '잘못 이야기한 사람은 ' + names[0] + '이다.'
      };
    }
  });

  // 묶음 5 - 문항 7, 8 (단계 2)
  T.push({
    id: 'w10707',
    name: '물건을 본뜬 모양 찾기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const solids = [
        { kind: '나무토막', shape: '네모 모양' },
        { kind: '우유갑', shape: '네모 모양' },
        { kind: '주사위', shape: '네모 모양' },
        { kind: '원기둥', shape: '동그라미 모양' },
        { kind: '고깔', shape: '동그라미 모양' }
      ];
      const pair = R.sample(solids, 2);
      const sA = pair[0].shape, sB = pair[1].shape;
      const correct = sA + ', ' + sB;

      const allShapes = ['네모 모양', '세모 모양', '동그라미 모양'];
      const wrongs = [];
      for (const x of allShapes) {
        for (const y of allShapes) {
          const c = x + ', ' + y;
          if (c !== correct) wrongs.push(c);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));
      return {
        question: '가, 나에서 물건의 아랫부분을 본뜬 모양을 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPairFindw107',
          input: {
            mode: 'trace',
            items: [
              { label: '가', kind: pair[0].kind },
              { label: '나', kind: pair[1].kind }
            ]
          }
        },
        choices,
        answer,
        solution: '가를 본뜬 모양은 ' + sA + '이고, 나를 본뜬 모양은 ' + sB + '이다.'
      };
    }
  });

  // 묶음 6 - 문항 9 (단계 2)
  T.push({
    id: 'w10708',
    name: '모양에 대해 알맞게 이야기한 친구 찾기',
    pages: [9],
    level: 2,
    gen(R) {
      const bank = [
        {
          shape: '동그라미',
          name: '동그라미 모양',
          trues: ['뾰족한 곳이 없어.', '어느 쪽에서 보아도 둥근 모양이야.', '곧은 선이 없어.'],
          falses: ['뾰족한 곳이 $3$군데야.', '뾰족한 곳이 $4$군데야.', '곧은 선이 $3$개야.', '곧은 선이 $4$개야.', '네모반듯한 모양이야.']
        },
        {
          shape: '세모',
          name: '세모 모양',
          trues: ['뾰족한 곳이 $3$군데야.', '곧은 선이 $3$개야.', '둥근 부분이 없고 뾰족한 곳이 $3$군데 있어.'],
          falses: ['뾰족한 곳이 없어.', '뾰족한 곳이 $4$군데야.', '곧은 선이 $4$개야.', '모든 부분이 둥근 모양이야.', '곧은 선이 없어.']
        },
        {
          shape: '네모',
          name: '네모 모양',
          trues: ['뾰족한 곳이 $4$군데야.', '곧은 선이 $4$개야.', '둥근 부분이 없고 뾰족한 곳이 $4$군데 있어.'],
          falses: ['뾰족한 곳이 없어.', '뾰족한 곳이 $3$군데야.', '곧은 선이 $3$개야.', '모든 부분이 둥근 모양이야.', '곧은 선이 없어.']
        }
      ];
      const target = R.pick(bank);
      const names = R.sample(KIDS, 5);
      const correct = names[0] + ': ' + R.pick(target.trues);
      const pickedFalses = R.sample(target.falses, 4);
      const wrongs = pickedFalses.map((f, idx) => names[idx + 1] + ': ' + f);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림의 모양에 대해 알맞게 이야기한 친구를 고르세요.',
        figure: {
          tool: 'drawPairFindw107',
          input: { mode: 'shapeCard', shape: target.shape }
        },
        choices,
        answer,
        solution: target.name + '에 대해 알맞게 이야기한 친구는 ' + names[0] + '이다.'
      };
    }
  });

  // 묶음 7 - 문항 10 (단계 3)
  T.push({
    id: 'w10709',
    name: '모양의 특징을 알맞게 이야기한 사람 찾기',
    pages: [10],
    level: 3,
    gen(R) {
      const bank = [
        {
          shape: '세모 모양',
          trues: [
            '곧은 선이 모두 $3$개야.',
            '뾰족한 부분이 모두 $3$개야.',
            '둥근 부분이 없고 곧은 선이 $3$개야.'
          ],
          falses: [
            '뾰족한 곳이 없어.',
            '뾰족한 부분이 모두 $4$개야.',
            '곧은 선이 모두 $4$개야.',
            '굴리면 어느 쪽으로나 잘 굴러가.',
            '곧은 선과 둥근 선이 모두 있어.'
          ]
        },
        {
          shape: '네모 모양',
          trues: [
            '곧은 선이 모두 $4$개야.',
            '뾰족한 부분이 모두 $4$개야.',
            '둥근 부분이 없고 곧은 선이 $4$개야.'
          ],
          falses: [
            '뾰족한 곳이 없어.',
            '뾰족한 부분이 모두 $3$개야.',
            '곧은 선이 모두 $3$개야.',
            '굴리면 어느 쪽으로나 잘 굴러가.',
            '곧은 선과 둥근 선이 모두 있어.'
          ]
        },
        {
          shape: '동그라미 모양',
          trues: [
            '뾰족한 곳이 없고 둥근 모양이야.',
            '곧은 선이 하나도 없어.',
            '뾰족한 곳도 없고 곧은 선도 없어.'
          ],
          falses: [
            '뾰족한 부분이 모두 $3$개야.',
            '뾰족한 부분이 모두 $4$개야.',
            '곧은 선이 모두 $3$개야.',
            '곧은 선이 모두 $4$개야.',
            '곧은 선으로만 둘러싸여 있어.'
          ]
        }
      ];
      const target = R.pick(bank);
      const people = R.sample(KIDS, 5);
      const rightIdx = R.int(0, 4);
      const pickedFalses = R.sample(target.falses, 4);
      const lines = [];
      let fPtr = 0;
      for (let i = 0; i < 5; i++) {
        const txt = i === rightIdx ? R.pick(target.trues) : pickedFalses[fPtr++];
        lines.push('• ' + people[i] + ': ' + txt.replace(/\$/g, ''));
      }
      const ansName = people[rightIdx];
      const wrongs = people.filter(p => p !== ansName);
      const { choices, answer } = H.choices(R, ansName, wrongs);
      return {
        question: target.shape + '의 특징을 알맞게 이야기한 사람을 고르세요.',
        figure: {
          tool: 'drawSceneTextE30H',
          input: { mode: 'descBox', lines }
        },
        choices,
        answer,
        solution: target.shape + '의 특징을 알맞게 이야기한 사람은 ' + ansName + '이다.'
      };
    }
  });

  // 묶음 8 - 문항 11 (단계 2)
  T.push({
    id: 'w10710',
    name: '특징에 맞는 모양의 물건 찾기',
    pages: [11],
    level: 2,
    gen(R) {
      const conds = [
        { desc: '뾰족한 곳이 없는 모양', target: '동그라미 모양', others: ['네모 모양', '세모 모양'] },
        { desc: '곧은 선이 없는 둥근 모양', target: '동그라미 모양', others: ['네모 모양', '세모 모양'] },
        { desc: '뾰족한 부분이 $3$개인 모양', target: '세모 모양', others: ['네모 모양', '동그라미 모양'] },
        { desc: '곧은 선이 $3$개인 모양', target: '세모 모양', others: ['네모 모양', '동그라미 모양'] },
        { desc: '뾰족한 부분이 $4$개인 모양', target: '네모 모양', others: ['세모 모양', '동그라미 모양'] },
        { desc: '곧은 선이 $4$개인 모양', target: '네모 모양', others: ['세모 모양', '동그라미 모양'] }
      ];
      const cond = R.pick(conds);
      const tKind = R.pick(pickE29Pool(cond.target));
      const o1 = R.sample(pickE29Pool(cond.others[0]), 2);
      const o2 = R.sample(pickE29Pool(cond.others[1]), 2);

      const raw = R.shuffle([
        { kind: tKind, ok: true },
        { kind: o1[0], ok: false },
        { kind: o1[1], ok: false },
        { kind: o2[0], ok: false },
        { kind: o2[1], ok: false }
      ]);
      const korLabels = ['가', '나', '다', '라', '마'];
      let ansLabel = '가';
      const items = raw.map((x, idx) => {
        if (x.ok) ansLabel = korLabels[idx];
        return { kind: x.kind, color: R.pick(COLORS), label: korLabels[idx] };
      });
      const wrongs = korLabels.filter(l => l !== ansLabel);
      const { choices, answer } = H.choices(R, ansLabel, wrongs);
      return {
        question: '네모, 세모, 동그라미 모양 중 ' + cond.desc + '의 물건은 어느 것인지 기호를 고르세요.',
        figure: {
          tool: 'drawObjectShapeE29H',
          input: {
            mode: 'grid',
            cols: 3,
            boxed: true,
            items
          }
        },
        choices,
        answer,
        solution: cond.desc + '은 ' + cond.target + '이므로 알맞은 물건은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 8 - 문항 12 (단계 2)
  T.push({
    id: 'w10711',
    name: '특징에 맞는 모양의 물건 모두 찾기',
    pages: [12],
    level: 2,
    gen(R) {
      const conds = [
        {
          desc: '뾰족한 부분이 있는 모양',
          good: ['네모 모양', '세모 모양'],
          bad: ['동그라미 모양'],
          reason: '네모 모양과 세모 모양'
        },
        {
          desc: '곧은 선으로 둘러싸인 모양',
          good: ['네모 모양', '세모 모양'],
          bad: ['동그라미 모양'],
          reason: '네모 모양과 세모 모양'
        },
        {
          desc: '뾰족한 부분이 없는 모양',
          good: ['동그라미 모양'],
          bad: ['네모 모양', '세모 모양'],
          reason: '동그라미 모양'
        },
        {
          desc: '둥근 부분이 있는 모양',
          good: ['동그라미 모양'],
          bad: ['네모 모양', '세모 모양'],
          reason: '동그라미 모양'
        }
      ];
      const cond = R.pick(conds);
      const goodPool = [];
      for (const gs of cond.good) {
        for (const k of pickE29Pool(gs)) goodPool.push(k);
      }
      const badPool = [];
      for (const bs of cond.bad) {
        for (const k of pickE29Pool(bs)) badPool.push(k);
      }
      const gPick = R.sample(goodPool, 2).map(k => ({ kind: k, ok: true }));
      const bPick = R.sample(badPool, 2).map(k => ({ kind: k, ok: false }));

      const labels = ['가', '나', '다', '라'];
      const mixed = R.shuffle([...gPick, ...bPick]).map((x, idx) => ({
        kind: x.kind,
        ok: x.ok,
        color: R.pick(COLORS),
        label: labels[idx]
      }));
      const ansLabels = mixed.filter(x => x.ok).map(x => x.label);
      const correct = ansLabels.join(', ');

      const allPairs = [
        '가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'
      ].filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, R.shuffle(allPairs));
      return {
        question: '네모, 세모, 동그라미 모양 중 ' + cond.desc + '의 물건을 모두 고르세요.',
        figure: {
          tool: 'drawObjectShapeE29H',
          input: {
            mode: 'grid',
            cols: 4,
            boxed: true,
            items: mixed.map(x => ({ kind: x.kind, color: x.color, label: x.label }))
          }
        },
        choices,
        answer,
        solution: cond.desc + '은 ' + cond.reason + '이므로 모두 고르면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 9 - 문항 13 (단계 2)
  T.push({
    id: 'w10712',
    name: '몸으로 만든 모양 찾기',
    pages: [13],
    level: 2,
    gen(R) {
      const shapes = ['네모', '세모', '동그라미'];
      const s1 = R.pick(shapes);
      const s2 = R.pick(shapes.filter(x => x !== s1));
      const names = R.sample(KIDS, 2);

      const correct = s1 + ' 모양, ' + s2 + ' 모양';
      const wrongs = [];
      for (const a of shapes) {
        for (const b of shapes) {
          const cand = a + ' 모양, ' + b + ' 모양';
          if (cand !== correct) wrongs.push(cand);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));
      return {
        question: names[0] + H.josa(names[0], '과와') + ' ' + names[1] + H.josa(names[1], '이가') +
          ' 몸으로 만든 모양을 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPairFindw107',
          input: {
            mode: 'body',
            kids: [
              { name: names[0], shape: s1 },
              { name: names[1], shape: s2 }
            ],
            styleBase: R.int(0, 2)
          }
        },
        choices,
        answer,
        solution: names[0] + H.josa(names[0], '은는') + ' ' + s1 + ' 모양을 만들었고, ' +
          names[1] + H.josa(names[1], '은는') + ' ' + s2 + ' 모양을 만들었다.'
      };
    }
  });

  // 묶음 10 - 문항 14 (단계 3)
  T.push({
    id: 'w10713',
    name: '손으로 만든 모양을 바르게 말한 사람 찾기',
    pages: [14],
    level: 3,
    gen(R) {
      const shapes = R.shuffle(['네모', '세모', '동그라미']);
      const names = R.sample(KIDS, 3);
      const kids = [
        { name: names[0], shape: shapes[0] },
        { name: names[1], shape: shapes[1] },
        { name: names[2], shape: shapes[2] }
      ];
      const rightIdx = R.int(0, 2);
      const rk = kids[rightIdx];
      const correct = rk.name + ': 나는 ' + rk.shape + ' 모양을 만들었어.';

      const wrongs = [];
      for (let i = 0; i < 3; i++) {
        const k = kids[i];
        for (const sh of ['네모', '세모', '동그라미']) {
          if (sh !== k.shape) {
            wrongs.push(k.name + ': 나는 ' + sh + ' 모양을 만들었어.');
          }
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));
      return {
        question: '그림을 보고 자신이 손으로 만든 모양을 바르게 말한 것을 고르세요.',
        figure: {
          tool: 'drawPairFindw107',
          input: {
            mode: 'hands',
            kids,
            styleBase: R.int(0, 2)
          }
        },
        choices,
        answer,
        solution: rk.name + H.josa(rk.name, '이가') + ' 손으로 만든 모양은 ' + rk.shape + ' 모양이다.'
      };
    }
  });

  function buildArtModelW107(R, kind, cx, cy) {
    const pieces = [];
    let nRect = 0, nTri = 0, nCir = 0;
    const addRect = (x, y, w, h, c) => { pieces.push({ t: 'rect', x, y, w, h, c }); nRect++; };
    const addTri = (pts, c) => { pieces.push({ t: 'tri', pts, c }); nTri++; };
    const addCir = (x, y, r, c) => { pieces.push({ t: 'circle', cx: x, cy: y, r, c }); nCir++; };

    if (kind === '꽃') {
      const stemN = R.pick([2, 3]);
      for (let i = 0; i < stemN; i++) {
        addRect(cx - 6, cy + 16 + i * 16, 12, 16, i % 2 === 0 ? 'mint' : 'coral');
      }
      const leafN = R.pick([1, 2]);
      addTri([[cx - 6, cy + 46], [cx - 32, cy + 32], [cx - 32, cy + 54]], 'teal');
      if (leafN === 2) addTri([[cx + 6, cy + 46], [cx + 32, cy + 32], [cx + 32, cy + 54]], 'teal');
      addCir(cx, cy - 16, 18, 'coral');
      const petalN = R.pick([4, 5, 6]);
      for (let i = 0; i < petalN; i++) {
        const a = (i * 2 * Math.PI) / petalN - Math.PI / 2;
        addCir(
          Math.round(cx + 27 * Math.cos(a)),
          Math.round(cy - 16 + 27 * Math.sin(a)),
          8,
          i % 2 === 0 ? 'mint' : 'teal'
        );
      }
    } else if (kind === '기차') {
      const carN = R.pick([2, 3]);
      const startX = carN === 2 ? cx - 50 : cx - 68;
      addTri([[startX, cy - 4], [startX, cy + 20], [startX - 18, cy + 20]], 'coral');
      addRect(startX + 6, cy - 22, 14, 14, 'teal');
      for (let i = 0; i < carN; i++) {
        const bx = startX + i * 48;
        addRect(bx, cy - 8, 40, 28, i % 2 === 0 ? 'mint' : 'teal');
        if (i < carN - 1) addTri([[bx + 40, cy + 2], [bx + 40, cy + 14], [bx + 48, cy + 8]], 'coral');
        addCir(bx + 11, cy + 29, 8, 'coral');
        addCir(bx + 29, cy + 29, 8, 'coral');
      }
    } else if (kind === '로봇') {
      addTri([[cx, cy - 58], [cx - 14, cy - 40], [cx + 14, cy - 40]], 'coral');
      addCir(cx, cy - 24, 15, 'mint');
      addRect(cx - 22, cy - 8, 44, 34, 'teal');
      const armCir = R.pick([true, false]);
      addRect(cx - 42, cy - 4, 20, 10, 'mint');
      addRect(cx + 22, cy - 4, 20, 10, 'mint');
      if (armCir) {
        addCir(cx - 48, cy + 1, 6, 'coral');
        addCir(cx + 48, cy + 1, 6, 'coral');
      }
      addRect(cx - 16, cy + 26, 12, 24, 'coral');
      addRect(cx + 4, cy + 26, 12, 24, 'coral');
      const shoeTri = R.pick([1, 2]);
      if (shoeTri === 2) {
        addTri([[cx - 10, cy + 50], [cx - 20, cy + 62], [cx, cy + 62]], 'teal');
        addTri([[cx + 10, cy + 50], [cx, cy + 62], [cx + 20, cy + 62]], 'teal');
      }
    } else if (kind === '로켓') {
      addTri([[cx, cy - 58], [cx - 20, cy - 28], [cx + 20, cy - 28]], 'coral');
      const bodyN = R.pick([2, 3]);
      const bh = bodyN === 2 ? 26 : 18;
      for (let i = 0; i < bodyN; i++) {
        addRect(cx - 20, cy - 28 + i * bh, 40, bh, i % 2 === 0 ? 'mint' : 'teal');
      }
      const winN = R.pick([1, 2]);
      addCir(cx, cy - 15, 6, 'white');
      if (winN === 2) addCir(cx, cy + 6, 6, 'white');
      addTri([[cx - 20, cy + 8], [cx - 38, cy + 28], [cx - 20, cy + 28]], 'coral');
      addTri([[cx + 20, cy + 8], [cx + 38, cy + 28], [cx + 20, cy + 28]], 'coral');
      addCir(cx - 8, cy + 38, 6, 'coral');
      addCir(cx + 8, cy + 38, 6, 'coral');
    } else {
      addTri([[cx - 18, cy - 36], [cx - 48, cy - 8], [cx + 12, cy - 8]], 'coral');
      addRect(cx - 42, cy - 8, 48, 42, 'mint');
      addRect(cx - 24, cy + 12, 14, 22, 'teal');
      const winCnt = R.pick([1, 2]);
      addRect(cx - 38, cy - 2, 10, 10, 'white');
      if (winCnt === 2) addRect(cx - 6, cy - 2, 10, 10, 'white');
      addRect(cx + 28, cy + 8, 12, 26, 'coral');
      const sunCir = R.pick([2, 3]);
      addCir(cx + 34, cy - 4, 14, 'teal');
      addCir(cx + 34, cy - 40, 10, 'coral');
      if (sunCir === 3) addCir(cx + 54, cy - 28, 7, 'mint');
    }
    return { kind, pieces, nRect, nTri, nCir };
  }

  // 묶음 11 - 문항 15 (단계 4)
  T.push({
    id: 'w10714',
    name: '꾸민 모양에서 각 모양의 개수 세기',
    pages: [15],
    level: 4,
    gen(R) {
      const kind = R.pick(['꽃', '기차', '로봇', '로켓', '집과 나무']);
      const art = buildArtModelW107(R, kind === '기차' ? '꽃' : kind, 101, 96);
      const a = art.nRect, b = art.nTri, c = art.nCir;
      const correct = '$' + a + '$, $' + b + '$, $' + c + '$';

      const deltas = [
        [1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1], [1, 1, 0], [0, 1, -1]
      ];
      const wrongs = [];
      for (const [da, db, dc] of deltas) {
        const na = a + da, nb = b + db, nc = c + dc;
        if (na >= 1 && nb >= 1 && nc >= 1) {
          wrongs.push('$' + na + '$, $' + nb + '$, $' + nc + '$');
        }
      }
      wrongs.push('$' + b + '$, $' + a + '$, $' + c + '$');
      wrongs.push('$' + a + '$, $' + c + '$, $' + b + '$');

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '네모, 세모, 동그라미 모양으로 그림을 꾸몄습니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawShapeArtCountw107',
          input: {
            mode: 'countAll',
            pieces: art.pieces
          }
        },
        choices,
        answer,
        solution: '네모 모양은 $' + a + '$개, 세모 모양은 $' + b + '$개, 동그라미 모양은 $' + c + '$개이다.'
      };
    }
  });

  // 묶음 12 - 문항 16 (단계 3)
  T.push({
    id: 'w10715',
    name: '꾸민 모양에서 한 가지 모양의 개수 세기',
    pages: [16],
    level: 3,
    gen(R) {
      const kind = R.pick(['기차', '꽃', '로봇', '로켓', '집과 나무']);
      const art = buildArtModelW107(R, kind, 170, 84);
      const target = R.pick([
        { name: '네모 모양', cnt: art.nRect },
        { name: '세모 모양', cnt: art.nTri },
        { name: '동그라미 모양', cnt: art.nCir }
      ]);
      return {
        question: '그림을 꾸미는 데 ' + target.name + '을 몇 개 이용했는지 수를 쓰세요.',
        figure: {
          tool: 'drawShapeArtCountw107',
          input: {
            mode: 'single',
            pieces: art.pieces
          }
        },
        answer: target.cnt,
        solution: target.name + '을 세어 보면 모두 $' + target.cnt + '$개이다.'
      };
    }
  });

  // 묶음 13 - 문항 17, 18 (단계 4)
  T.push({
    id: 'w10716',
    name: '세 가지 모양을 모두 이용하여 꾸민 모양 찾기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const allThreeModels = [
        [
          { t: 'tri', pts: [[56, 18], [38, 34], [74, 34]], c: 'coral' },
          { t: 'circle', cx: 56, cy: 46, r: 11, c: 'mint' },
          { t: 'rect', x: 42, y: 58, width: 28, w: 28, h: 24, c: 'teal' }
        ],
        [
          { t: 'tri', pts: [[44, 24], [32, 42], [56, 42]], c: 'mint' },
          { t: 'rect', x: 34, y: 42, w: 44, h: 24, c: 'teal' },
          { t: 'circle', cx: 26, cy: 54, r: 8, c: 'coral' },
          { t: 'circle', cx: 86, cy: 54, r: 8, c: 'coral' }
        ],
        [
          { t: 'tri', pts: [[56, 16], [40, 36], [72, 36]], c: 'coral' },
          { t: 'rect', x: 40, y: 36, w: 32, h: 30, c: 'mint' },
          { t: 'circle', cx: 46, cy: 76, r: 8, c: 'teal' },
          { t: 'circle', cx: 66, cy: 76, r: 8, c: 'teal' }
        ],
        [
          { t: 'circle', cx: 56, cy: 28, r: 11, c: 'coral' },
          { t: 'rect', x: 50, y: 40, w: 12, h: 34, c: 'mint' },
          { t: 'tri', pts: [[50, 62], [32, 52], [32, 72]], c: 'teal' },
          { t: 'tri', pts: [[62, 62], [80, 52], [80, 72]], c: 'teal' }
        ],
        [
          { t: 'circle', cx: 36, cy: 48, r: 11, c: 'mint' },
          { t: 'rect', x: 48, y: 38, w: 22, h: 20, c: 'teal' },
          { t: 'tri', pts: [[70, 38], [70, 58], [88, 48]], c: 'coral' }
        ]
      ];

      const missingModels = [
        [
          { t: 'circle', cx: 56, cy: 38, r: 13, c: 'coral' },
          { t: 'circle', cx: 38, cy: 32, r: 5, c: 'mint' },
          { t: 'circle', cx: 74, cy: 32, r: 5, c: 'mint' },
          { t: 'rect', x: 50, y: 52, w: 12, h: 32, c: 'teal' }
        ],
        [
          { t: 'tri', pts: [[56, 20], [28, 46], [84, 46]], c: 'coral' },
          { t: 'rect', x: 34, y: 46, w: 44, h: 36, c: 'mint' },
          { t: 'rect', x: 50, y: 60, w: 12, h: 22, c: 'teal' }
        ],
        [
          { t: 'tri', pts: [[56, 18], [44, 34], [68, 34]], c: 'coral' },
          { t: 'rect', x: 48, y: 34, w: 16, h: 36, c: 'mint' },
          { t: 'rect', x: 26, y: 42, w: 22, h: 10, c: 'teal' },
          { t: 'rect', x: 64, y: 42, w: 22, h: 10, c: 'teal' },
          { t: 'tri', pts: [[48, 70], [64, 70], [56, 86]], c: 'coral' }
        ],
        [
          { t: 'tri', pts: [[56, 18], [34, 48], [78, 48]], c: 'teal' },
          { t: 'tri', pts: [[56, 36], [30, 64], [82, 64]], c: 'mint' },
          { t: 'rect', x: 50, y: 64, w: 12, h: 20, c: 'coral' }
        ],
        [
          { t: 'circle', cx: 56, cy: 32, r: 12, c: 'mint' },
          { t: 'circle', cx: 56, cy: 62, r: 18, c: 'teal' }
        ],
        [
          { t: 'rect', x: 42, y: 22, w: 28, h: 20, c: 'mint' },
          { t: 'rect', x: 36, y: 42, w: 40, h: 24, c: 'teal' },
          { t: 'rect', x: 40, y: 66, w: 10, h: 18, c: 'coral' },
          { t: 'rect', x: 62, y: 66, w: 10, h: 18, c: 'coral' }
        ],
        [
          { t: 'circle', cx: 56, cy: 52, r: 16, c: 'coral' },
          { t: 'tri', pts: [[56, 20], [48, 34], [64, 34]], c: 'mint' },
          { t: 'tri', pts: [[56, 84], [48, 70], [64, 70]], c: 'mint' },
          { t: 'tri', pts: [[24, 52], [38, 44], [38, 60]], c: 'teal' },
          { t: 'tri', pts: [[88, 52], [74, 44], [74, 60]], c: 'teal' }
        ],
        [
          { t: 'rect', x: 32, y: 38, w: 48, h: 28, c: 'mint' },
          { t: 'circle', cx: 44, cy: 75, r: 8, c: 'coral' },
          { t: 'circle', cx: 68, cy: 75, r: 8, c: 'coral' }
        ]
      ];

      const goodOne = { pieces: R.pick(allThreeModels), ok: true };
      const badFour = R.sample(missingModels, 4).map(p => ({ pieces: p, ok: false }));
      const mixed = R.shuffle([goodOne, ...badFour]);
      const korLabels = ['가', '나', '다', '라', '마'];
      let ansLabel = '가';
      const arts = mixed.map((m, idx) => {
        if (m.ok) ansLabel = korLabels[idx];
        return { label: korLabels[idx], pieces: m.pieces };
      });
      const wrongs = korLabels.filter(l => l !== ansLabel);
      const { choices, answer } = H.choices(R, ansLabel, wrongs);
      return {
        question: '네모, 세모, 동그라미 모양을 모두 이용하여 꾸민 모양을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawShapeArtCountw107',
          input: {
            mode: 'fiveArts',
            arts
          }
        },
        choices,
        answer,
        solution: '네모, 세모, 동그라미 모양을 모두 이용하여 꾸민 모양은 ' + ansLabel + '이다.'
      };
    }
  });

  return {
    unit: 'w107',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w107',e)}}
