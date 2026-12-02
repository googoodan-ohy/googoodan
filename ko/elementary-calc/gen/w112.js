// ---- w112
if(!CALLS['w112']){CALLS['w112']=1;try{
function svgWrapw112(W, Hh, body) {
  return '<svg viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W + '" height="' + Hh + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

const PAL_W112 = {
  '빨간색': { fill: '#F87171', stroke: '#DC2626' },
  '파란색': { fill: '#60A5FA', stroke: '#2563EB' },
  '노란색': { fill: '#FDE047', stroke: '#CA8A04' },
  '초록색': { fill: '#4ADE80', stroke: '#16A34A' },
  '주황색': { fill: '#FB923C', stroke: '#EA580C' },
  '보라색': { fill: '#C084FC', stroke: '#7E22CE' },
  '분홍색': { fill: '#F472B6', stroke: '#DB2777' },
  '하늘색': { fill: '#38BDF8', stroke: '#0284C7' },
  '연두색': { fill: '#A3E635', stroke: '#65A30D' }
};

function getColw112(name) {
  return PAL_W112[name] || { fill: '#D9F0E9', stroke: '#176E5C' };
}

function drawMotifw112(kind, cx, cy, r, colorName, isBlank) {
  const c = isBlank ? { fill: '#FFFFFF', stroke: '#1B3A5B' } : getColw112(colorName);
  const sw = isBlank ? '1.6' : '1.4';
  if (kind === '클로버') {
    const d = r * 0.44;
    let s = '';
    s += '<path d="M ' + cx + ' ' + (cy + r * 0.25) + ' L ' + (cx - r * 0.22) + ' ' + (cy + r * 0.92) + ' L ' + (cx + r * 0.22) + ' ' + (cy + r * 0.92) + ' Z" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
    s += '<circle cx="' + (cx - d) + '" cy="' + (cy + r * 0.05) + '" r="' + (r * 0.42) + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
    s += '<circle cx="' + (cx + d) + '" cy="' + (cy + r * 0.05) + '" r="' + (r * 0.42) + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
    s += '<circle cx="' + cx + '" cy="' + (cy - d * 0.95) + '" r="' + (r * 0.42) + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
    if (!isBlank) s += '<circle cx="' + cx + '" cy="' + (cy - r * 0.05) + '" r="' + (r * 0.32) + '" fill="' + c.fill + '"/>';
    return s;
  }
  if (kind === '모자') {
    let s = '';
    s += '<circle cx="' + cx + '" cy="' + (cy - r * 0.78) + '" r="' + (r * 0.24) + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
    s += '<path d="M ' + (cx - r * 0.78) + ' ' + (cy + r * 0.48) + ' Q ' + (cx - r * 0.75) + ' ' + (cy - r * 0.62) + ' ' + cx + ' ' + (cy - r * 0.62) + ' Q ' + (cx + r * 0.75) + ' ' + (cy - r * 0.62) + ' ' + (cx + r * 0.78) + ' ' + (cy + r * 0.48) + ' Z" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
    s += '<rect x="' + (cx - r * 0.86) + '" y="' + (cy + r * 0.42) + '" width="' + (r * 1.72) + '" height="' + (r * 0.42) + '" rx="3" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
    return s;
  }
  if (kind === '하트') {
    const x0 = cx, y0 = cy + r * 0.78;
    return '<path d="M ' + x0 + ' ' + y0 + ' C ' + (cx - r * 1.15) + ' ' + (cy + r * 0.05) + ', ' + (cx - r * 0.95) + ' ' + (cy - r * 0.88) + ', ' + cx + ' ' + (cy - r * 0.3) + ' C ' + (cx + r * 0.95) + ' ' + (cy - r * 0.88) + ', ' + (cx + r * 1.15) + ' ' + (cy + r * 0.05) + ', ' + x0 + ' ' + y0 + ' Z" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
  }
  if (kind === '별') {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r * 0.95 : r * 0.42;
      pts.push((cx + Math.cos(ang) * rad).toFixed(1) + ',' + (cy + Math.sin(ang) * rad).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
  }
  if (kind === '종') {
    let s = '';
    s += '<circle cx="' + cx + '" cy="' + (cy + r * 0.72) + '" r="' + (r * 0.24) + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
    s += '<path d="M ' + (cx - r * 0.82) + ' ' + (cy + r * 0.58) + ' L ' + (cx - r * 0.55) + ' ' + (cy - r * 0.25) + ' Q ' + cx + ' ' + (cy - r * 0.95) + ' ' + (cx + r * 0.55) + ' ' + (cy - r * 0.25) + ' L ' + (cx + r * 0.82) + ' ' + (cy + r * 0.58) + ' Z" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
    return s;
  }
  if (kind === '달') {
    return '<path d="M ' + (cx + r * 0.35) + ' ' + (cy - r * 0.82) + ' A ' + (r * 0.85) + ' ' + (r * 0.85) + ' 0 1 0 ' + (cx + r * 0.55) + ' ' + (cy + r * 0.68) + ' A ' + (r * 0.68) + ' ' + (r * 0.68) + ' 0 1 1 ' + (cx + r * 0.35) + ' ' + (cy - r * 0.82) + ' Z" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
  }
  if (kind === '해') {
    let s = '';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      s += '<line x1="' + (cx + Math.cos(a) * r * 0.62).toFixed(1) + '" y1="' + (cy + Math.sin(a) * r * 0.62).toFixed(1) + '" x2="' + (cx + Math.cos(a) * r * 0.96).toFixed(1) + '" y2="' + (cy + Math.sin(a) * r * 0.96).toFixed(1) + '" stroke="' + c.stroke + '" stroke-width="1.8" stroke-linecap="round"/>';
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.5) + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
    return s;
  }
  if (kind === '구름') {
    return '<path d="M ' + (cx - r * 0.62) + ' ' + (cy + r * 0.45) + ' H ' + (cx + r * 0.62) + ' A ' + (r * 0.35) + ' ' + (r * 0.35) + ' 0 0 0 ' + (cx + r * 0.55) + ' ' + (cy - r * 0.2) + ' A ' + (r * 0.45) + ' ' + (r * 0.45) + ' 0 0 0 ' + (cx - r * 0.25) + ' ' + (cy - r * 0.32) + ' A ' + (r * 0.38) + ' ' + (r * 0.38) + ' 0 0 0 ' + (cx - r * 0.62) + ' ' + (cy + r * 0.45) + ' Z" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
  }
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    s += '<circle cx="' + (cx + Math.cos(a) * r * 0.48).toFixed(1) + '" cy="' + (cy + Math.sin(a) * r * 0.48).toFixed(1) + '" r="' + (r * 0.36) + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
  }
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.28) + '" fill="' + (isBlank ? '#FFFFFF' : '#FDE047') + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
  return s;
}

function drawGeoShapew112(shape, cx, cy, r, colorName, outlinedOnly) {
  const c = outlinedOnly ? { fill: '#FFFFFF', stroke: '#1B3A5B' } : getColw112(colorName);
  const sw = outlinedOnly ? '1.8' : '1.4';
  if (shape === '○' || shape === 'circle') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
  }
  if (shape === '□' || shape === 'square') {
    return '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (r * 2) + '" height="' + (r * 2) + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
  }
  if (shape === '◇' || shape === 'diamond') {
    const pts = cx + ',' + (cy - r * 1.1) + ' ' + (cx + r * 1.05) + ',' + cy + ' ' + cx + ',' + (cy + r * 1.1) + ' ' + (cx - r * 1.05) + ',' + cy;
    return '<polygon points="' + pts + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
  }
  if (shape === '♡' || shape === 'heart') {
    return drawMotifw112('하트', cx, cy, r * 1.05, colorName, outlinedOnly);
  }
  const pts = cx + ',' + (cy - r * 1.05) + ' ' + (cx + r * 1.08) + ',' + (cy + r * 0.95) + ' ' + (cx - r * 1.08) + ',' + (cy + r * 0.95);
  return '<polygon points="' + pts + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="' + sw + '"/>';
}

function drawSnackOrObjw112(kind, cx, cy, r, colorName) {
  if (kind === '사과') {
    return '<path d="M ' + cx + ' ' + (cy - r * 0.65) + ' L ' + (cx + r * 0.15) + ' ' + (cy - r * 1.02) + '" stroke="#166534" stroke-width="1.8"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + r * 0.08) + '" r="' + (r * 0.82) + '" fill="#F87171" stroke="#DC2626" stroke-width="1.4"/>';
  }
  if (kind === '배') {
    return '<path d="M ' + cx + ' ' + (cy - r * 0.72) + ' L ' + cx + ' ' + (cy - r * 1.05) + '" stroke="#92400E" stroke-width="1.8"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + r * 0.08) + '" r="' + (r * 0.85) + '" fill="#FBBF24" stroke="#D97706" stroke-width="1.4"/>';
  }
  if (kind === '귤') {
    return '<circle cx="' + cx + '" cy="' + (cy + r * 0.08) + '" r="' + (r * 0.8) + '" fill="#FB923C" stroke="#EA580C" stroke-width="1.4"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - r * 0.58) + '" r="' + (r * 0.2) + '" fill="#22C55E"/>';
  }
  if (kind === '딸기') {
    return '<polygon points="' + (cx - r * 0.78) + ',' + (cy - r * 0.42) + ' ' + (cx + r * 0.78) + ',' + (cy - r * 0.42) + ' ' + cx + ',' + (cy + r * 0.88) + '" fill="#F43F5E" stroke="#BE123C" stroke-width="1.4"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy - r * 0.48) + '" rx="' + (r * 0.55) + '" ry="' + (r * 0.22) + '" fill="#22C55E"/>';
  }
  if (kind === '농구공') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.85) + '" fill="#FB923C" stroke="#9A3412" stroke-width="1.4"/>' +
      '<line x1="' + (cx - r * 0.82) + '" y1="' + cy + '" x2="' + (cx + r * 0.82) + '" y2="' + cy + '" stroke="#9A3412" stroke-width="1.2"/>' +
      '<line x1="' + cx + '" y1="' + (cy - r * 0.82) + '" x2="' + cx + '" y2="' + (cy + r * 0.82) + '" stroke="#9A3412" stroke-width="1.2"/>';
  }
  if (kind === '축구공') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.85) + '" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.4"/>' +
      '<polygon points="' + cx + ',' + (cy - r * 0.36) + ' ' + (cx + r * 0.35) + ',' + (cy - r * 0.1) + ' ' + (cx + r * 0.22) + ',' + (cy + r * 0.32) + ' ' + (cx - r * 0.22) + ',' + (cy + r * 0.32) + ' ' + (cx - r * 0.35) + ',' + (cy - r * 0.1) + '" fill="#1B3A5B"/>';
  }
  if (kind === '야구공') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.85) + '" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.4"/>' +
      '<path d="M ' + (cx - r * 0.45) + ' ' + (cy - r * 0.65) + ' Q ' + (cx - r * 0.1) + ' ' + cy + ' ' + (cx - r * 0.45) + ' ' + (cy + r * 0.65) + '" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
      '<path d="M ' + (cx + r * 0.45) + ' ' + (cy - r * 0.65) + ' Q ' + (cx + r * 0.1) + ' ' + cy + ' ' + (cx + r * 0.45) + ' ' + (cy + r * 0.65) + '" fill="none" stroke="#DC2626" stroke-width="1.4"/>';
  }
  if (kind === '도넛') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.84) + '" fill="#B45309" stroke="#78350F" stroke-width="1.4"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.32) + '" fill="#D9F0E9" stroke="#78350F" stroke-width="1.2"/>';
  }
  if (kind === '쿠키') {
    const pts = cx + ',' + (cy - r * 0.82) + ' ' + (cx + r * 0.85) + ',' + (cy + r * 0.72) + ' ' + (cx - r * 0.85) + ',' + (cy + r * 0.72);
    return '<polygon points="' + pts + '" fill="#FCD34D" stroke="#B45309" stroke-width="1.4"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + r * 0.1) + '" r="1.6" fill="#78350F"/>' +
      '<circle cx="' + (cx - r * 0.25) + '" cy="' + (cy + r * 0.45) + '" r="1.6" fill="#78350F"/>' +
      '<circle cx="' + (cx + r * 0.25) + '" cy="' + (cy + r * 0.45) + '" r="1.6" fill="#78350F"/>';
  }
  if (kind === '사탕') {
    return '<polygon points="' + (cx - r * 0.98) + ',' + (cy - r * 0.45) + ' ' + (cx - r * 0.48) + ',' + cy + ' ' + (cx - r * 0.98) + ',' + (cy + r * 0.45) + '" fill="#F472B6" stroke="#DB2777" stroke-width="1.2"/>' +
      '<polygon points="' + (cx + r * 0.98) + ',' + (cy - r * 0.45) + ' ' + (cx + r * 0.48) + ',' + cy + ' ' + (cx + r * 0.98) + ',' + (cy + r * 0.45) + '" fill="#F472B6" stroke="#DB2777" stroke-width="1.2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.56) + '" fill="#F9A8D4" stroke="#DB2777" stroke-width="1.4"/>';
  }
  if (kind === '삼각김밥') {
    const pts = cx + ',' + (cy - r * 0.84) + ' ' + (cx + r * 0.88) + ',' + (cy + r * 0.72) + ' ' + (cx - r * 0.88) + ',' + (cy + r * 0.72);
    return '<polygon points="' + pts + '" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.4"/>' +
      '<rect x="' + (cx - r * 0.34) + '" y="' + (cy + r * 0.16) + '" width="' + (r * 0.68) + '" height="' + (r * 0.56) + '" fill="#1E293B"/>';
  }
  if (kind === '풍선') {
    const c = getColw112(colorName || '빨간색');
    return '<line x1="' + cx + '" y1="' + (cy + r * 0.55) + '" x2="' + cx + '" y2="' + (cy + r * 1.05) + '" stroke="#1B3A5B" stroke-width="1.3"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy - r * 0.12) + '" rx="' + (r * 0.68) + '" ry="' + (r * 0.78) + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="1.4"/>';
  }
  if (kind === '튤립' || kind === '꽃') {
    const c = getColw112(colorName || '빨간색');
    return '<line x1="' + cx + '" y1="' + (cy + r * 0.1) + '" x2="' + cx + '" y2="' + (cy + r * 0.95) + '" stroke="#16A34A" stroke-width="2"/>' +
      '<ellipse cx="' + (cx - r * 0.28) + '" cy="' + (cy + r * 0.65) + '" rx="' + (r * 0.28) + '" ry="' + (r * 0.14) + '" fill="#4ADE80"/>' +
      '<ellipse cx="' + (cx + r * 0.28) + '" cy="' + (cy + r * 0.65) + '" rx="' + (r * 0.28) + '" ry="' + (r * 0.14) + '" fill="#4ADE80"/>' +
      '<path d="M ' + (cx - r * 0.65) + ' ' + (cy - r * 0.65) + ' L ' + (cx - r * 0.25) + ' ' + (cy - r * 0.28) + ' L ' + cx + ' ' + (cy - r * 0.72) + ' L ' + (cx + r * 0.25) + ' ' + (cy - r * 0.28) + ' L ' + (cx + r * 0.65) + ' ' + (cy - r * 0.65) + ' Q ' + (cx + r * 0.68) + ' ' + (cy + r * 0.28) + ' ' + cx + ' ' + (cy + r * 0.28) + ' Q ' + (cx - r * 0.68) + ' ' + (cy + r * 0.28) + ' ' + (cx - r * 0.65) + ' ' + (cy - r * 0.65) + ' Z" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="1.4"/>';
  }
  return drawMotifw112(kind, cx, cy, r, colorName || '노란색', false);
}

function drawKidFacew112(cx, cy, idx) {
  const hairs = ['#78350F', '#1E293B', '#92400E', '#334155', '#713F12'];
  const hc = hairs[idx % hairs.length];
  let s = '';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#FDE68A" stroke="#1B3A5B" stroke-width="1.3"/>';
  s += '<path d="M ' + (cx - 11) + ' ' + (cy - 1) + ' A 11 11 0 0 1 ' + (cx + 11) + ' ' + (cy - 1) + ' Q ' + cx + ' ' + (cy - 6) + ' ' + (cx - 11) + ' ' + (cy - 1) + ' Z" fill="' + hc + '"/>';
  s += '<circle cx="' + (cx - 4) + '" cy="' + (cy + 1) + '" r="1.4" fill="#1B3A5B"/>';
  s += '<circle cx="' + (cx + 4) + '" cy="' + (cy + 1) + '" r="1.4" fill="#1B3A5B"/>';
  s += '<path d="M ' + (cx - 3) + ' ' + (cy + 5) + ' Q ' + cx + ' ' + (cy + 8) + ' ' + (cx + 3) + ' ' + (cy + 5) + '" fill="none" stroke="#1B3A5B" stroke-width="1.2"/>';
  return s;
}

/**
 * drawColorBlankRoww112(input) : 색칠 규칙 줄에서 한 칸만 색이 비어 있는 모양 줄을 그린다.
 * 필드: kind('클로버'|'모자'|'꽃'|'하트'|'별'|'종'), colors(색 배열, 빈 곳은 null)
 * 예시: { kind: '클로버', colors: ['주황색','보라색','주황색','보라색','주황색',null,'주황색','보라색'] }
 */
function drawColorBlankRoww112(input) {
  const W = 330, Hh = 76;
  const cols = input.colors || [];
  const n = cols.length || 8;
  const step = 290 / n;
  let body = '<rect x="10" y="10" width="310" height="56" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  for (let i = 0; i < n; i++) {
    const cx = 20 + step * (i + 0.5);
    body += drawMotifw112(input.kind || '클로버', cx, 38, 13, cols[i], cols[i] === null);
  }
  return svgWrapw112(W, Hh, body);
}

/**
 * drawShapeColorBlankw112(input) : 모양과 색이 함께 바뀌는 배열(빈칸 ㉠)과 [모양], [색깔] 안내 상자를 그린다.
 * 필드: items([{shape:'○'|'□'|'△', color:string, blank?:boolean}]), shapes(string[]), colorNames(string[])
 * 예시: { items: [{shape:'○',color:'파란색'},{blank:true}], shapes:['○','□','△'], colorNames:['빨간색','파란색','노란색','초록색'] }
 */
function drawShapeColorBlankw112(input) {
  const W = 336, Hh = 206;
  const items = input.items || [];
  const n = items.length || 11;
  const step = 296 / n;
  let b = '';
  for (let i = 0; i < n; i++) {
    const cx = 20 + step * (i + 0.5);
    const it = items[i];
    if (it.blank) {
      b += '<rect x="' + (cx - 11) + '" y="16" width="22" height="22" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
      b += '<text x="' + cx + '" y="32" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">㉠</text>';
    } else {
      b += drawGeoShapew112(it.shape, cx, 27, 9.5, it.color, false);
    }
  }
  b += '<rect x="58" y="54" width="220" height="60" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  b += '<text x="72" y="75" font-size="15" font-weight="bold" fill="#1B3A5B">[모양]</text>';
  const sh = input.shapes || ['○', '□', '△'];
  for (let i = 0; i < sh.length; i++) {
    b += drawGeoShapew112(sh[i], 108 + i * 60, 95, 10, '빨간색', true);
  }
  b += '<rect x="20" y="126" width="296" height="68" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  b += '<text x="34" y="148" font-size="15" font-weight="bold" fill="#1B3A5B">[색깔]</text>';
  const cn = input.colorNames || ['빨간색', '파란색', '노란색', '초록색'];
  for (let i = 0; i < cn.length; i++) {
    b += '<text x="' + (62 + i * 70) + '" y="178" font-size="15" fill="#1B3A5B" text-anchor="middle">' + cn[i] + '</text>';
  }
  return svgWrapw112(W, Hh, b);
}

/**
 * drawKidsSayRulew112(input) : 물건 규칙 줄과 5명의 규칙 설명(말풍선 또는 글상자)을 그린다.
 * 필드: mode('bubbles'|'box'), items([{kind:string, color?:string}]), legend([string,string]?), kids([{name:string, text:string}])
 * 예시: { mode:'bubbles', items:[{kind:'배'},{kind:'사과'}], legend:['배','사과'], kids:[{name:'선호',text:'배 1개, 사과 2개가 반복돼.'}] }
 */
function drawKidsSayRulew112(input) {
  const W = 336;
  const items = input.items || [];
  const kids = input.kids || [];
  const hasLeg = Array.isArray(input.legend) && input.legend.length === 2;
  const topY = 26;
  const step = 296 / (items.length || 9);
  let b = '';
  for (let i = 0; i < items.length; i++) {
    const cx = 20 + step * (i + 0.5);
    b += drawSnackOrObjw112(items[i].kind, cx, topY, 13, items[i].color);
  }
  let yStart = 52;
  if (hasLeg) {
    b += '<circle cx="84" cy="54" r="3" fill="#ED764B"/>';
    b += '<text x="92" y="59" font-size="15" fill="#1B3A5B">' + input.legend[0] + '</text>';
    b += '<circle cx="204" cy="54" r="3" fill="#ED764B"/>';
    b += '<text x="212" y="59" font-size="15" fill="#1B3A5B">' + input.legend[1] + '</text>';
    yStart = 72;
  }
  if (input.mode === 'box') {
    const boxH = kids.length * 34 + 18;
    const Hh = yStart + boxH + 12;
    b += '<rect x="12" y="' + yStart + '" width="312" height="' + boxH + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    for (let i = 0; i < kids.length; i++) {
      const ty = yStart + 28 + i * 34;
      b += '<circle cx="26" cy="' + (ty - 5) + '" r="2.8" fill="#176E5C"/>';
      b += '<text x="35" y="' + ty + '" font-size="15" fill="#1B3A5B">' + kids[i].name + ': ' + kids[i].text + '</text>';
    }
    return svgWrapw112(W, Hh, b);
  }
  const Hh = yStart + kids.length * 42 + 10;
  for (let i = 0; i < kids.length; i++) {
    const ry = yStart + i * 42;
    b += drawKidFacew112(26, ry + 18, i);
    b += '<text x="62" y="' + (ry + 23) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + kids[i].name + '</text>';
    b += '<rect x="86" y="' + (ry + 3) + '" width="238" height="32" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
    b += '<text x="205" y="' + (ry + 24) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">' + kids[i].text + '</text>';
  }
  return svgWrapw112(W, Hh, b);
}

/**
 * drawKidsMadePatternw112(input) : 5명의 어린이가 만든 물건 배열 말풍선을 세로로 그린다.
 * 필드: legend([string,string]), kids([{name:string, items:string[]}])
 * 예시: { legend:['농구공','축구공'], kids:[{name:'민규', items:['농구공','축구공','축구공','농구공','축구공','축구공']}] }
 */
function drawKidsMadePatternw112(input) {
  const W = 336;
  const kids = input.kids || [];
  const leg = input.legend || [];
  const Hh = 44 + kids.length * 50 + 10;
  let b = '';
  if (leg.length >= 2) {
    b += drawSnackOrObjw112(leg[0], 74, 20, 10);
    b += '<text x="90" y="25" font-size="15" fill="#1B3A5B">' + leg[0] + '</text>';
    b += drawSnackOrObjw112(leg[1], 198, 20, 10);
    b += '<text x="214" y="25" font-size="15" fill="#1B3A5B">' + leg[1] + '</text>';
  }
  for (let i = 0; i < kids.length; i++) {
    const ry = 42 + i * 50;
    b += drawKidFacew112(28, ry + 18, i);
    b += '<text x="64" y="' + (ry + 24) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + kids[i].name + '</text>';
    b += '<rect x="88" y="' + (ry + 3) + '" width="236" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
    const arr = kids[i].items || [];
    const step = 216 / (arr.length || 6);
    for (let j = 0; j < arr.length; j++) {
      b += drawSnackOrObjw112(arr[j], 98 + step * (j + 0.5), ry + 22, 11.5);
    }
  }
  return svgWrapw112(W, Hh, b);
}

/**
 * drawColorGridBlanksw112(input) : 색칠 규칙 격자판(오른쪽 기호 칸)과 아래 ㉠, ㉡ 색깔 표를 그린다.
 * 필드: cells((string|null)[][]), labels(Record<string,string>), color1(string), color2(string)
 * 예시: { cells:[['빨간색',null]], labels:{'0,1':'가'}, color1:'빨간색', color2:'노란색' }
 */
function drawColorGridBlanksw112(input) {
  const W = 336;
  const cells = input.cells || [];
  const rows = cells.length || 3;
  const cols = (cells[0] || []).length || 9;
  const cw = cols >= 9 ? 33 : 36;
  const ch = 30;
  const gw = cols * cw;
  const gh = rows * ch;
  const x0 = Math.floor((W - gw) / 2);
  const y0 = 12;
  const Hh = y0 + gh + 82;
  let b = '';
  const labels = input.labels || {};
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      const val = cells[r][c];
      const fill = val ? getColw112(val).fill : '#FFFFFF';
      b += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.4"/>';
      const key = r + ',' + c;
      if (labels[key]) {
        b += '<text x="' + (x + cw / 2) + '" y="' + (y + 21) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + labels[key] + '</text>';
      }
    }
  }
  const tx = 58, ty = y0 + gh + 14, tw = 220;
  b += '<rect x="' + tx + '" y="' + ty + '" width="' + (tw / 2) + '" height="28" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
  b += '<rect x="' + (tx + tw / 2) + '" y="' + ty + '" width="' + (tw / 2) + '" height="28" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
  b += '<rect x="' + tx + '" y="' + (ty + 28) + '" width="' + (tw / 2) + '" height="28" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.4"/>';
  b += '<rect x="' + (tx + tw / 2) + '" y="' + (ty + 28) + '" width="' + (tw / 2) + '" height="28" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.4"/>';
  b += '<text x="' + (tx + tw / 4) + '" y="' + (ty + 19) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + input.color1 + '</text>';
  b += '<text x="' + (tx + (tw * 3) / 4) + '" y="' + (ty + 19) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + input.color2 + '</text>';
  b += '<text x="' + (tx + tw / 4) + '" y="' + (ty + 48) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">㉠</text>';
  b += '<text x="' + (tx + (tw * 3) / 4) + '" y="' + (ty + 48) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">㉡</text>';
  return svgWrapw112(W, Hh, b);
}

/**
 * drawSymbolStripChoicesw112(input) : 무늬 띠 보기(가~마) 5줄과 위쪽 무늬 이름 안내를 그린다.
 * 필드: legend([{kind:string, color:string}]), rows([{label:string, seq:[{kind:string, color:string}]}])
 * 예시: { legend:[{kind:'별',color:'분홍색'},{kind:'달',color:'분홍색'}], rows:[{label:'가',seq:[{kind:'별',color:'분홍색'}]}] }
 */
function drawSymbolStripChoicesw112(input) {
  const W = 336;
  const rows = input.rows || [];
  const leg = input.legend || [];
  const Hh = 42 + rows.length * 38 + 8;
  let b = '';
  if (leg.length >= 2) {
    b += drawMotifw112(leg[0].kind, 90, 20, 9.5, leg[0].color, false);
    b += '<text x="106" y="25" font-size="15" fill="#1B3A5B">' + leg[0].kind + '</text>';
    b += drawMotifw112(leg[1].kind, 204, 20, 9.5, leg[1].color, false);
    b += '<text x="220" y="25" font-size="15" fill="#1B3A5B">' + leg[1].kind + '</text>';
  }
  for (let r = 0; r < rows.length; r++) {
    const y0 = 40 + r * 38;
    b += '<text x="22" y="' + (y0 + 20) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + rows[r].label + '</text>';
    const seq = rows[r].seq || [];
    const cw = 30;
    for (let c = 0; c < seq.length; c++) {
      const x = 42 + c * cw;
      b += '<rect x="' + x + '" y="' + y0 + '" width="' + cw + '" height="28" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.3"/>';
      b += drawMotifw112(seq[c].kind, x + cw / 2, y0 + 14, 9.5, seq[c].color, false);
    }
  }
  return svgWrapw112(W, Hh, b);
}

/**
 * drawCraftPatternw112(input) : 물건(공책·수건·필통·옷)의 색·모양으로 만든 격자 무늬 후보(㉠: 가, 나)와 [규칙] 상자를 그린다.
 * 필드: objType('stripes'|'case'|'shirt'), objName(string), stripeColors?(string[]), objMotifs?([{shape:string,color:string}][]), gridRows(number), gridCols(number), candA(Cell[][]), candB(Cell[][]), ruleLines(string[])
 * 예시: { objType:'stripes', objName:'공책', stripeColors:['파란색','초록색','파란색','초록색'], gridRows:3, gridCols:4, candA:[[{bg:'파란색'}]], candB:[[{bg:'초록색'}]], ruleLines:['[규칙] 파란색, ㉡이 반복되는 규칙'] }
 */
function drawCraftPatternw112(input) {
  const W = 336;
  const gR = input.gridRows || 3;
  const gC = input.gridCols || 4;
  const rLines = input.ruleLines || [];
  const ruleH = rLines.length > 1 ? 58 : 38;
  const Hh = 220 + ruleH;
  let b = '';

  if (input.objType === 'stripes') {
    const sc = input.stripeColors || ['파란색', '초록색', '파란색', '초록색'];
    const ox = 36, oy = 14, ow = 88, oh = 78;
    const sh = oh / sc.length;
    for (let i = 0; i < sc.length; i++) {
      b += '<rect x="' + ox + '" y="' + (oy + i * sh).toFixed(1) + '" width="' + ow + '" height="' + sh.toFixed(1) + '" fill="' + getColw112(sc[i]).fill + '" stroke="#176E5C" stroke-width="1.3"/>';
    }
    b += '<text x="' + (ox + ow / 2) + '" y="110" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + input.objName + '</text>';
  } else if (input.objType === 'case') {
    const ox = 28, oy = 24, ow = 104, oh = 56;
    b += '<rect x="' + ox + '" y="' + oy + '" width="' + ow + '" height="' + oh + '" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
    const om = input.objMotifs || [];
    for (let r = 0; r < om.length; r++) {
      for (let c = 0; c < om[r].length; c++) {
        b += drawGeoShapew112(om[r][c].shape, ox + 16 + c * 24, oy + 17 + r * 22, 7.2, om[r][c].color, false);
      }
    }
    b += '<text x="' + (ox + ow / 2) + '" y="102" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + input.objName + '</text>';
  } else {
    b += '<path d="M 52 16 L 34 32 L 44 46 L 54 38 L 54 88 L 106 88 L 106 38 L 116 46 L 126 32 L 108 16 Q 80 26 52 16 Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>';
    const om = input.objMotifs || [];
    for (let r = 0; r < om.length; r++) {
      for (let c = 0; c < om[r].length; c++) {
        b += drawGeoShapew112(om[r][c].shape, 68 + c * 24, 36 + r * 20, 6.8, om[r][c].color, false);
      }
    }
    b += '<text x="80" y="108" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + input.objName + '</text>';
  }

  b += '<line x1="146" y1="52" x2="176" y2="52" stroke="#ED764B" stroke-width="2.4"/>';
  b += '<polygon points="182,52 172,46 172,58" fill="#ED764B"/>';

  const eW = gC === 3 ? 96 : 108;
  const eH = 78;
  const ecw = eW / gC, ech = eH / gR;
  for (let r = 0; r < gR; r++) {
    for (let c = 0; c < gC; c++) {
      b += '<rect x="' + (196 + c * ecw).toFixed(1) + '" y="' + (14 + r * ech).toFixed(1) + '" width="' + ecw.toFixed(1) + '" height="' + ech.toFixed(1) + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.3"/>';
    }
  }

  function renderCand(x0, y0, grid) {
    const Wc = gC === 3 ? 90 : 100;
    const Hc = 72;
    const cw = Wc / gC, ch = Hc / gR;
    let s = '';
    for (let r = 0; r < gR; r++) {
      for (let c = 0; c < gC; c++) {
        const cell = grid[r][c] || {};
        const bg = cell.bg ? getColw112(cell.bg).fill : '#FFFFFF';
        const cx = x0 + c * cw, cy = y0 + r * ch;
        s += '<rect x="' + cx.toFixed(1) + '" y="' + cy.toFixed(1) + '" width="' + cw.toFixed(1) + '" height="' + ch.toFixed(1) + '" fill="' + bg + '" stroke="#176E5C" stroke-width="1.2"/>';
        if (cell.shape) {
          s += drawGeoShapew112(cell.shape, cx + cw / 2, cy + ch / 2, 7.2, cell.color, false);
        }
      }
    }
    return s;
  }

  b += '<text x="20" y="162" font-size="15" font-weight="bold" fill="#1B3A5B">㉠</text>';
  b += '<text x="50" y="162" font-size="15" font-weight="bold" fill="#1B3A5B">가</text>';
  b += renderCand(68, 122, input.candA);
  b += '<text x="188" y="162" font-size="15" font-weight="bold" fill="#1B3A5B">나</text>';
  b += renderCand(208, 122, input.candB);

  b += '<rect x="12" y="208" width="312" height="' + ruleH + '" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  for (let i = 0; i < rLines.length; i++) {
    b += '<text x="168" y="' + (232 + i * 22) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">' + rLines[i] + '</text>';
  }
  return svgWrapw112(W, Hh, b);
}

const NEW_TOOLS = {
  drawColorBlankRoww112: drawColorBlankRoww112,
  drawShapeColorBlankw112: drawShapeColorBlankw112,
  drawKidsSayRulew112: drawKidsSayRulew112,
  drawKidsMadePatternw112: drawKidsMadePatternw112,
  drawColorGridBlanksw112: drawColorGridBlanksw112,
  drawSymbolStripChoicesw112: drawSymbolStripChoicesw112,
  drawCraftPatternw112: drawCraftPatternw112
};

REGISTER((function (H) {
  const T = [];

  const ALL_COLORS = ['빨간색', '파란색', '노란색', '초록색', '주황색', '보라색', '분홍색', '하늘색', '연두색'];
  const E28_COLORS = [
    { code: '빨강', name: '빨간색' },
    { code: '파랑', name: '파란색' },
    { code: '노랑', name: '노란색' },
    { code: '초록', name: '초록색' },
    { code: '주황', name: '주황색' },
    { code: '분홍', name: '분홍색' },
    { code: '하늘', name: '하늘색' }
  ];
  const KID_NAMES = ['지우', '선호', '서영', '선미', '민규', '지유', '성우', '민지', '하준', '수아', '도윤', '서연'];

  // 묶음 1 (문항 1, 2) · 2단계
  T.push({
    id: 'w11201',
    name: '규칙에 따라 빈 곳에 칠할 색 고르기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const kind = R.pick(['클로버', '모자', '꽃', '하트', '별', '종']);
      const picked = R.sample(ALL_COLORS, 5);
      const c1 = picked[0], c2 = picked[1];
      const patType = R.pick(['AB', 'AAB', 'ABB']);
      const unit = patType === 'AB' ? [c1, c2] : patType === 'AAB' ? [c1, c1, c2] : [c1, c2, c2];
      const len = patType === 'AB' ? 8 : 9;
      const blankIdx = R.int(4, len - 1);
      const ans = unit[blankIdx % unit.length];
      const colors = [];
      for (let i = 0; i < len; i++) colors.push(i === blankIdx ? null : unit[i % unit.length]);
      const wrongs = ALL_COLORS.filter(c => c !== ans);
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '규칙에 따라 알맞게 색칠하려고 합니다. 빈 곳에 알맞은 색을 고르세요.',
        figure: { tool: 'drawColorBlankRoww112', input: { kind: kind, colors: colors } },
        choices: ch.choices,
        answer: ch.answer,
        solution: unit.join(', ') + H.josa(unit[unit.length - 1], '이가') + ' 반복되는 규칙이므로 빈 곳에 알맞은 색은 ' + ans + '이다.'
      };
    }
  });

  // 묶음 2 (문항 3, 4) · 3단계
  T.push({
    id: 'w11202',
    name: '규칙에 따라 빈칸의 모양과 색깔 찾기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const shapeOrder = R.shuffle(['○', '□', '△']);
      const colorPool = ['빨간색', '파란색', '노란색', '초록색'];
      const colorOrder = R.shuffle(colorPool);
      const blankIdx = R.int(7, 10);
      const items = [];
      for (let i = 0; i < 12; i++) {
        items.push({
          shape: shapeOrder[i % 3],
          color: colorOrder[i % 4],
          blank: i === blankIdx
        });
      }
      const ansShape = shapeOrder[blankIdx % 3];
      const ansColor = colorOrder[blankIdx % 4];
      const correct = ansShape + ', ' + ansColor;
      const wrongs = [];
      for (const s of ['○', '□', '△']) {
        for (const c of colorPool) {
          const cand = s + ', ' + c;
          if (cand !== correct) wrongs.push(cand);
        }
      }
      const ch = H.choices(R, correct, R.shuffle(wrongs));
      return {
        question: '규칙에 따라 ㉠에 알맞은 모양과 색깔을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawShapeColorBlankw112',
          input: { items: items, shapes: ['○', '□', '△'], colorNames: colorPool }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '모양은 ' + shapeOrder.join(', ') + ' 순서로 반복되고 색깔은 ' + colorOrder.join(', ') + ' 순서로 반복되므로 ㉠에 알맞은 것은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 3 (문항 5, 6) · 2단계
  T.push({
    id: 'w11203',
    name: '도형 배열의 규칙을 바르게 말한 것 고르기',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const shapeMap = [
        { sym: '○', code: 'circle' },
        { sym: '□', code: 'square' },
        { sym: '△', code: 'tri' },
        { sym: '◇', code: 'diamond' }
      ];
      const col = R.pick(['하늘', '파랑', '노랑', '분홍', '초록']);
      const mode3 = R.pick(['ABB', 'AAB', 'ABC']);
      const picked = R.sample(shapeMap, 3);
      const A = picked[0], B = picked[1], C = picked[2];
      const unit = mode3 === 'ABB' ? [A, B, B] : mode3 === 'AAB' ? [A, A, B] : [A, B, C];
      const items = [];
      for (let i = 0; i < 9; i++) {
        const u = unit[i % 3];
        items.push({ type: 'shape', shape: u.code, color: col });
      }
      const fmt = (arr) => arr.map(x => x.sym).join(', ') + '가 반복되는 규칙입니다.';
      const correct = fmt(unit);
      const cands = [
        fmt([A, B]),
        fmt([B, A]),
        fmt([A, A, B]),
        fmt([A, B, B]),
        fmt([B, B, A]),
        fmt([A, C, B]),
        fmt([B, A, C]),
        fmt([A, B, C])
      ].filter(s => s !== correct);
      const ch = H.choices(R, correct, cands);
      return {
        question: '모양의 배열을 보고 규칙을 바르게 말한 것을 고르세요.',
        figure: { tool: 'drawPatternStripE28H', input: { mode: 'row', boxed: false, items: items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: unit.map(x => x.sym).join(', ') + '가 되풀이되므로 ' + correct.slice(0, -4) + '이다.'
      };
    }
  });

  // 묶음 4 - 말풍선 (문항 7) · 2단계
  T.push({
    id: 'w11204',
    name: '규칙을 알맞게 말한 사람 고르기 (말풍선)',
    pages: [7],
    level: 2,
    gen(R) {
      const pairs = [
        ['딸기', '배'], ['귤', '딸기'],
        ['사탕', '쿠키'], ['도넛', '쿠키'], ['농구공', '축구공'], ['삼각김밥', '사탕']
      ];
      const [a, b] = R.pick(pairs);
      const pat = R.pick([
        { unit: [a, b, b], right: a + ' 1개와 ' + b + ' 2개가 반복돼.' },
        { unit: [a, a, b], right: a + ' 2개와 ' + b + ' 1개가 반복돼.' },
        { unit: [a, b], right: a + ', ' + b + H.josa(b, '이가') + ' 1개씩 반복돼.' }
      ]);
      const allRules = [
        a + ' 1개와 ' + b + ' 2개가 반복돼.',
        a + ' 2개와 ' + b + ' 1개가 반복돼.',
        a + ', ' + b + H.josa(b, '이가') + ' 1개씩 반복돼.',
        a + ', ' + b + H.josa(b, '이가') + ' 2개씩 반복돼.',
        b + ' 1개와 ' + a + ' 2개가 반복돼.',
        a + ' 3개와 ' + b + ' 1개가 반복돼.'
      ];
      const wrongRules = allRules.filter(t => t !== pat.right).slice(0, 4);
      const names = R.sample(KID_NAMES, 5);
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const kids = order.map((idx, pos) => ({
        name: names[pos],
        text: idx === 0 ? pat.right : wrongRules[idx - 1]
      }));
      const ansName = kids[order.indexOf(0)].name;
      const items = [];
      const len = pat.unit.length === 2 ? 8 : 9;
      for (let i = 0; i < len; i++) items.push({ kind: pat.unit[i % pat.unit.length] });
      const ch = H.choices(R, ansName, names.filter(n => n !== ansName));
      return {
        question: '규칙을 알맞게 말한 사람을 고르세요.',
        figure: { tool: 'drawKidsSayRulew112', input: { mode: 'bubbles', items: items, legend: [a, b], kids: kids } },
        choices: ch.choices,
        answer: ch.answer,
        solution: pat.unit.join(', ') + H.josa(pat.unit[pat.unit.length - 1], '이가') + ' 반복되므로 규칙을 알맞게 말한 사람은 ' + ansName + '이다.'
      };
    }
  });

  // 묶음 4 - 글상자 (문항 8) · 2단계
  T.push({
    id: 'w11205',
    name: '규칙을 바르게 말한 사람 고르기 (글상자)',
    pages: [8],
    level: 2,
    gen(R) {
      const objCfg = R.pick([
        { kind: '튤립', noun: '꽃', unitWord: '송이' },
        { kind: '풍선', noun: '풍선', unitWord: '개' },
        { kind: '별', noun: '별', unitWord: '개' },
        { kind: '하트', noun: '하트', unitWord: '개' }
      ]);
      const [c1, c2] = R.sample(['빨간색', '노란색', '파란색', '분홍색', '보라색', '주황색'], 2);
      const u = objCfg.unitWord;
      const pat = R.pick([
        { unit: [c1, c2, c2], right: c1 + ' 1' + u + ', ' + c2 + ' 2' + u + '가 반복돼.' },
        { unit: [c1, c1, c2], right: c1 + ' 2' + u + ', ' + c2 + ' 1' + u + '가 반복돼.' },
        { unit: [c1, c2], right: c1 + ' 1' + u + ', ' + c2 + ' 1' + u + '가 반복돼.' }
      ]);
      const pool = [
        c1 + ' 1' + u + ', ' + c2 + ' 2' + u + '가 반복돼.',
        c1 + ' 2' + u + ', ' + c2 + ' 1' + u + '가 반복돼.',
        c1 + ' 1' + u + ', ' + c2 + ' 1' + u + '가 반복돼.',
        c1 + ' 2' + u + ', ' + c2 + ' 2' + u + '가 반복돼.',
        c2 + ' 1' + u + ', ' + c1 + ' 2' + u + '가 반복돼.',
        c1 + ' 3' + u + ', ' + c2 + ' 1' + u + '가 반복돼.'
      ].filter(t => t !== pat.right);
      const names = R.sample(KID_NAMES, 5);
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const kids = order.map((idx, pos) => ({
        name: names[pos],
        text: idx === 0 ? pat.right : pool[idx - 1]
      }));
      const ansName = kids[order.indexOf(0)].name;
      const len = pat.unit.length === 2 ? 8 : 9;
      const items = [];
      for (let i = 0; i < len; i++) items.push({ kind: objCfg.kind, color: pat.unit[i % pat.unit.length] });
      const ch = H.choices(R, ansName, names.filter(n => n !== ansName));
      return {
        question: objCfg.noun + '의 색깔 규칙을 바르게 말한 사람을 고르세요.',
        figure: { tool: 'drawKidsSayRulew112', input: { mode: 'box', items: items, kids: kids } },
        choices: ch.choices,
        answer: ch.answer,
        solution: pat.unit.join(', ') + ' 순서로 반복되므로 바르게 말한 사람은 ' + ansName + '이다.'
      };
    }
  });

  // 묶음 5 - 두 색 교대 반복 (문항 9, 10, 11) · 2단계
  T.push({
    id: 'w11206',
    name: '두 가지 색이 반복되는 규칙을 만든 것 고르기',
    pages: [9, 10, 11],
    level: 2,
    gen(R) {
      const shape = R.pick(['diamond', 'square', 'circle', 'tri']);
      const boxed = R.pick([true, false]);
      const [c1, c2] = R.sample(E28_COLORS, 2);
      const mkRow = (arr) => arr.map(c => ({ type: 'shape', shape: shape, color: c.code }));
      const good = [c1, c2, c1, c2, c1, c2, c1, c2];
      const bads = [
        [c1, c1, c2, c1, c1, c2, c1, c1],
        [c1, c2, c2, c1, c2, c2, c1, c2],
        [c2, c1, c2, c1, c2, c1, c2, c1],
        [c1, c2, c1, c1, c2, c1, c2, c2]
      ];
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const figItems = order.map((idx, pos) => ({
        label: labels[pos],
        row: mkRow(idx === 0 ? good : bads[idx - 1]),
        boxed: boxed
      }));
      const ansLabel = labels[order.indexOf(0)];
      const ch = H.choices(R, ansLabel, labels.filter(l => l !== ansLabel));
      return {
        question: c1.name + ', ' + c2.name + H.josa(c2.name, '이가') + ' 반복되는 규칙을 만든 것을 고르세요.',
        figure: { tool: 'drawPatternStripE28H', input: { mode: 'choices', items: figItems } },
        choices: ch.choices,
        answer: ch.answer,
        solution: c1.name + '과 ' + c2.name + '이 차례대로 한 개씩 반복되는 것은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 5 - 세 칸 색 묶음 반복 (문항 12) · 2단계
  T.push({
    id: 'w11207',
    name: '세 칸 색 묶음이 반복되는 규칙을 만든 것 고르기',
    pages: [12],
    level: 2,
    gen(R) {
      const shape = R.pick(['circle', 'diamond', 'square', 'tri']);
      const [c1, c2] = R.sample(E28_COLORS, 2);
      const isABB = R.pick([true, false]);
      const unit = isABB ? [c1, c2, c2] : [c1, c1, c2];
      const mk9 = (u) => {
        const res = [];
        for (let i = 0; i < 9; i++) res.push({ type: 'shape', shape: shape, color: u[i % u.length].code });
        return res;
      };
      const good = mk9(unit);
      const altUnit = isABB ? [c1, c1, c2] : [c1, c2, c2];
      const bads = [
        mk9([c1, c2]),
        mk9(altUnit),
        mk9([c2, c1, c1]),
        mk9([c2, c2, c1])
      ];
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const figItems = order.map((idx, pos) => ({
        label: labels[pos],
        row: idx === 0 ? good : bads[idx - 1],
        boxed: false
      }));
      const ansLabel = labels[order.indexOf(0)];
      const ruleStr = unit.map(x => x.name).join(', ');
      const ch = H.choices(R, ansLabel, labels.filter(l => l !== ansLabel));
      return {
        question: ruleStr + H.josa(unit[2].name, '이가') + ' 반복되는 규칙을 만든 것을 고르세요.',
        figure: { tool: 'drawPatternStripE28H', input: { mode: 'choices', items: figItems } },
        choices: ch.choices,
        answer: ch.answer,
        solution: ruleStr + ' 순서로 되풀이하여 놓은 것은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 6 (문항 13, 14) · 2단계
  T.push({
    id: 'w11208',
    name: '물건이 반복되는 규칙을 만든 것 고르기',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const objPairs = [
        ['컵', '사과'], ['사과', '딸기'], ['풍선', '단추'],
        ['연필', '지우개'], ['컵', '삼각김밥'], ['딸기', '귤'],
        ['사과', '풍선'], ['연필', '컵']
      ];
      const [a, b] = R.pick(objPairs);
      const isAAB = R.pick([true, false]);
      const len = R.pick([6, 9]);
      const unit = isAAB ? [a, a, b] : [a, b, b];
      const mkSeq = (u) => {
        const res = [];
        for (let i = 0; i < len; i++) res.push({ type: 'item', kind: u[i % u.length] });
        return res;
      };
      const good = mkSeq(unit);
      const bads = [
        mkSeq(isAAB ? [a, b, b] : [a, a, b]),
        mkSeq([a, b]),
        mkSeq([b, a, a]),
        mkSeq([b, b, a])
      ];
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const figItems = order.map((idx, pos) => ({
        label: labels[pos],
        row: idx === 0 ? good : bads[idx - 1],
        boxed: true
      }));
      const ansLabel = labels[order.indexOf(0)];
      const ruleText = unit.join(', ');
      const ch = H.choices(R, ansLabel, labels.filter(l => l !== ansLabel));
      return {
        question: ruleText + H.josa(unit[2], '이가') + ' 반복되는 규칙을 만든 것을 고르세요.',
        figure: { tool: 'drawPatternStripE28H', input: { mode: 'choices', items: figItems } },
        choices: ch.choices,
        answer: ch.answer,
        solution: ruleText + H.josa(unit[2], '이가') + ' 차례로 반복되는 것은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 7 (문항 15) · 3단계
  T.push({
    id: 'w11209',
    name: '규칙을 바르게 만든 사람 고르기 (공·과일)',
    pages: [15],
    level: 3,
    gen(R) {
      const pairs = [
        ['농구공', '축구공'], ['축구공', '야구공'], ['농구공', '야구공'],
        ['딸기', '귤']
      ];
      const [a, b] = R.pick(pairs);
      const isABB = R.pick([true, false]);
      const unit = isABB ? [a, b, b] : [a, a, b];
      const mk6 = (u) => {
        const out = [];
        for (let i = 0; i < 6; i++) out.push(u[i % u.length]);
        return out;
      };
      const good = mk6(unit);
      const bads = [
        mk6(isABB ? [a, a, b] : [a, b, b]),
        mk6([a, b]),
        mk6([b, a, a]),
        [a, b, b, a, a, b].join() === good.join() ? [b, a, b, a, b, a] : [a, b, b, a, a, b]
      ];
      const names = R.sample(KID_NAMES, 5);
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const kids = order.map((idx, pos) => ({
        name: names[pos],
        items: idx === 0 ? good : bads[idx - 1]
      }));
      const ansName = kids[order.indexOf(0)].name;
      const ruleText = unit.join(', ');
      const ch = H.choices(R, ansName, names.filter(n => n !== ansName));
      return {
        question: ruleText + H.josa(unit[2], '이가') + ' 반복되는 규칙을 바르게 만든 사람을 고르세요.',
        figure: { tool: 'drawKidsMadePatternw112', input: { legend: [a, b], kids: kids } },
        choices: ch.choices,
        answer: ch.answer,
        solution: ruleText + ' 순서로 바르게 늘어놓은 사람은 ' + ansName + '이다.'
      };
    }
  });

  // 묶음 8 (문항 16) · 2단계
  T.push({
    id: 'w11210',
    name: '규칙을 바르게 만든 사람 고르기 (간식)',
    pages: [16],
    level: 2,
    gen(R) {
      const pairs = [
        ['도넛', '쿠키'], ['쿠키', '사탕'], ['도넛', '사탕'],
        ['삼각김밥', '쿠키'], ['사탕', '삼각김밥'], ['도넛', '삼각김밥']
      ];
      const [a, b] = R.pick(pairs);
      const isAAB = R.pick([true, false]);
      const unit = isAAB ? [a, a, b] : [a, b, b];
      const mk6 = (u) => {
        const out = [];
        for (let i = 0; i < 6; i++) out.push(u[i % u.length]);
        return out;
      };
      const good = mk6(unit);
      const bads = [
        mk6(isAAB ? [a, b, b] : [a, a, b]),
        mk6([a, b]),
        mk6([b, b, a]),
        mk6([b, a])
      ];
      const names = R.sample(KID_NAMES, 5);
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const kids = order.map((idx, pos) => ({
        name: names[pos],
        items: idx === 0 ? good : bads[idx - 1]
      }));
      const ansName = kids[order.indexOf(0)].name;
      const ruleText = unit.join(', ');
      const ch = H.choices(R, ansName, names.filter(n => n !== ansName));
      return {
        question: ruleText + H.josa(unit[2], '이가') + ' 반복되는 규칙을 바르게 만든 사람을 고르세요.',
        figure: { tool: 'drawKidsMadePatternw112', input: { legend: [a, b], kids: kids } },
        choices: ch.choices,
        answer: ch.answer,
        solution: ruleText + ' 묶음이 반복되게 만든 사람은 ' + ansName + '이다.'
      };
    }
  });

  // 묶음 9 (문항 17, 18) · 3단계
  T.push({
    id: 'w11211',
    name: '격자 무늬에서 규칙에 따라 색칠할 곳 모두 찾기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const [c1, c2] = R.sample(['빨간색', '노란색', '초록색', '파란색', '보라색', '분홍색'], 2);
      const is3Row = R.pick([true, false]);
      const rows = is3Row ? 3 : 4;
      const shownCols = is3Row ? 7 : 6;
      const cols = shownCols + 2;
      const shift = R.pick([0, 1]);
      const korLabels = ['가', '나', '다', '라', '마', '바', '사', '아'];
      const cells = [];
      const labels = {};
      const c1List = [], c2List = [];
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        const rowArr = [];
        for (let c = 0; c < cols; c++) {
          let trueCol = null;
          if ((r + c + shift) % 2 === 0) {
            trueCol = r % 2 === 0 ? c1 : c2;
          }
          if (c < shownCols) {
            rowArr.push(trueCol);
          } else {
            rowArr.push(null);
            const lbl = korLabels[idx++];
            labels[r + ',' + c] = lbl;
            if (trueCol === c1) c1List.push(lbl);
            if (trueCol === c2) c2List.push(lbl);
          }
        }
        cells.push(rowArr);
      }
      const fmtPair = (a, b) => '㉠ ' + a.join(', ') + '; ㉡ ' + b.join(', ');
      const correct = fmtPair(c1List, c2List);
      const allSyms = korLabels.slice(0, rows * 2);
      const otherWhite = allSyms.filter(s => !c1List.includes(s) && !c2List.includes(s));
      const w1 = fmtPair(c2List, c1List);
      const w2 = fmtPair(otherWhite.slice(0, 2), c2List);
      const w3 = fmtPair(c1List, otherWhite.slice(0, 2));
      const w4 = fmtPair([allSyms[0], allSyms[2]], [allSyms[1], allSyms[3]]);
      const w5 = fmtPair([allSyms[1], allSyms[3]], [allSyms[0]]);
      const wrongs = [w1, w2, w3, w4, w5].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '규칙에 따라 색칠할 때 ㉠, ㉡에 알맞은 기호를 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawColorGridBlanksw112',
          input: { cells: cells, labels: labels, color1: c1, color2: c2 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: c1 + '을 칠할 곳(㉠)은 ' + c1List.join(', ') + '이고, ' + c2 + '을 칠할 곳(㉡)은 ' + c2List.join(', ') + '이다.'
      };
    }
  });

  // 묶음 10 (문항 19, 20) · 2단계
  T.push({
    id: 'w11212',
    name: '무늬가 반복되는 규칙으로 꾸민 것 고르기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const symPool = [
        { kind: '별', color: '분홍색' },
        { kind: '달', color: '노란색' },
        { kind: '해', color: '빨간색' },
        { kind: '구름', color: '하늘색' },
        { kind: '하트', color: '분홍색' },
        { kind: '꽃', color: '주황색' }
      ];
      const [s1, s2] = R.sample(symPool, 2);
      const isABB = R.pick([true, false]);
      const unit = isABB ? [s1, s2, s2] : [s1, s1, s2];
      const mk9 = (u) => {
        const out = [];
        for (let i = 0; i < 9; i++) out.push(u[i % u.length]);
        return out;
      };
      const good = mk9(unit);
      const bads = [
        mk9(isABB ? [s1, s1, s2] : [s1, s2, s2]),
        mk9([s1, s2]),
        mk9([s2, s1, s1]),
        mk9([s2, s2, s1])
      ];
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const rows = order.map((idx, pos) => ({
        label: labels[pos],
        seq: idx === 0 ? good : bads[idx - 1]
      }));
      const ansLabel = labels[order.indexOf(0)];
      const ruleNames = unit.map(x => x.kind).join(', ');
      const ch = H.choices(R, ansLabel, labels.filter(l => l !== ansLabel));
      return {
        question: ruleNames + H.josa(unit[2].kind, '이가') + ' 반복되는 규칙으로 무늬를 꾸민 것을 고르세요.',
        figure: { tool: 'drawSymbolStripChoicesw112', input: { legend: [s1, s2], rows: rows } },
        choices: ch.choices,
        answer: ch.answer,
        solution: ruleNames + ' 순서로 반복되게 꾸민 것은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 11 (문항 21) · 3단계
  T.push({
    id: 'w11213',
    name: '물건의 두 색으로 무늬 꾸미고 규칙 설명하기',
    pages: [21],
    level: 3,
    gen(R) {
      const objName = R.pick(['공책', '가방', '수첩', '선물 상자']);
      const [c1, c2, cExtra] = R.sample(['파란색', '초록색', '노란색', '분홍색', '주황색', '보라색'], 3);
      const stripeColors = [c1, c2, c1, c2];
      const goodGrid = [];
      const badGrid = [];
      for (let r = 0; r < 3; r++) {
        goodGrid.push([{ bg: c1 }, { bg: c2 }, { bg: c1 }, { bg: c2 }]);
        badGrid.push([
          { bg: r === 1 ? c2 : c1 },
          { bg: c2 },
          { bg: r === 2 ? c2 : c1 },
          { bg: c1 }
        ]);
      }
      const gaIsGood = R.pick([true, false]);
      const candA = gaIsGood ? goodGrid : badGrid;
      const candB = gaIsGood ? badGrid : goodGrid;
      const ansGrid = gaIsGood ? '가' : '나';
      const correct = ansGrid + ', ' + c2;
      const wrongs = [
        ansGrid + ', ' + cExtra,
        ansGrid + ', ' + c1,
        (gaIsGood ? '나' : '가') + ', ' + c2,
        (gaIsGood ? '나' : '가') + ', ' + cExtra,
        (gaIsGood ? '나' : '가') + ', ' + c1
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: objName + '에 있는 색깔로 규칙에 따라 만든 무늬 ㉠과 규칙 설명의 ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCraftPatternw112',
          input: {
            objType: 'stripes',
            objName: objName,
            stripeColors: stripeColors,
            gridRows: 3,
            gridCols: 4,
            candA: candA,
            candB: candB,
            ruleLines: ['[규칙] ' + c1 + ', ㉡이 반복되는 규칙']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '규칙에 따라 만든 무늬(㉠)는 ' + ansGrid + '이고, ' + c1 + '과 ' + c2 + '(㉡)이 반복되는 규칙이다.'
      };
    }
  });

  // 묶음 12 (문항 22) · 4단계
  T.push({
    id: 'w11214',
    name: '물건의 줄무늬 색으로 3단 규칙 무늬 꾸미고 설명하기',
    pages: [22],
    level: 4,
    gen(R) {
      const objName = R.pick(['수건', '담요', '목도리', '식탁보']);
      const [c1, c2, cExtra] = R.sample(['분홍색', '하늘색', '빨간색', '노란색', '연두색', '보라색'], 3);
      const isAAB = R.pick([true, false]);
      const unit = isAAB ? [c1, c1, c2] : [c1, c2, c2];
      const stripeColors = [unit[0], unit[1], unit[2], unit[0], unit[1], unit[2]];
      const goodGrid = [];
      const badGrid = [];
      const badSeq = [c1, c2, cExtra, c1, cExtra, c2];
      for (let r = 0; r < 6; r++) {
        goodGrid.push([{ bg: stripeColors[r] }, { bg: stripeColors[r] }, { bg: stripeColors[r] }]);
        badGrid.push([{ bg: badSeq[r] }, { bg: badSeq[r] }, { bg: badSeq[r] }]);
      }
      const gaIsGood = R.pick([true, false]);
      const ansGrid = gaIsGood ? '가' : '나';
      const otherGrid = gaIsGood ? '나' : '가';
      const correct = ansGrid + ', ' + unit[1] + ', ' + unit[2];
      const wrongs = [
        ansGrid + ', ' + unit[2] + ', ' + unit[1],
        ansGrid + ', ' + unit[1] + ', ' + cExtra,
        otherGrid + ', ' + c2 + ', ' + cExtra,
        otherGrid + ', ' + unit[1] + ', ' + unit[2],
        ansGrid + ', ' + cExtra + ', ' + unit[2]
      ].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: objName + '에 있는 색깔로 만든 무늬 ㉠과 규칙 설명의 ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCraftPatternw112',
          input: {
            objType: 'stripes',
            objName: objName,
            stripeColors: stripeColors,
            gridRows: 6,
            gridCols: 3,
            candA: gaIsGood ? goodGrid : badGrid,
            candB: gaIsGood ? badGrid : goodGrid,
            ruleLines: ['[규칙] ' + c1 + ', ㉡, ㉢이', '반복되는 규칙입니다.']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: objName + '의 색깔만 써서 규칙에 따라 만든 무늬(㉠)는 ' + ansGrid + '이고, ' + unit.join(', ') + ' 순서로 반복된다.'
      };
    }
  });

  // 묶음 13 - 문항 23 · 4단계
  T.push({
    id: 'w11215',
    name: '물건의 모양과 색으로 4칸 규칙 무늬 꾸미고 설명하기',
    pages: [23],
    level: 4,
    gen(R) {
      const objName = R.pick(['필통', '보석함', '도시락통', '연필꽂이']);
      const shapeOpts = ['○', '◇', '□', '△', '♡'];
      const [s1, s2] = R.sample(shapeOpts, 2);
      const [c1, c2] = R.sample(['파란색', '초록색', '분홍색', '주황색', '보라색'], 2);
      const A = { shape: s1, color: c1, label: s1 };
      const B = { shape: s2, color: c2, label: s2 };
      const isABBA = R.pick([true, false]);
      const rowPat = isABBA ? [A, B, B, A] : [A, A, B, B];
      const objMotifs = [
        [A, B, A, B],
        [B, A, B, A]
      ];
      const goodGrid = [rowPat, rowPat, rowPat];
      const badGrid = [
        [A, A, B, A],
        [B, A, B, B],
        [A, B, A, B]
      ];
      const gaIsGood = R.pick([true, false]);
      const ansGrid = gaIsGood ? '가' : '나';
      const otherGrid = gaIsGood ? '나' : '가';
      const b1Ans = rowPat[1].label;
      const b2Ans = rowPat[3].label;
      const correct = ansGrid + ', ' + b1Ans + ', ' + b2Ans;
      const wrongs = [
        ansGrid + ', ' + A.label + ', ' + B.label,
        ansGrid + ', ' + B.label + ', ' + B.label,
        ansGrid + ', ' + A.label + ', ' + A.label,
        otherGrid + ', ' + b1Ans + ', ' + b2Ans,
        otherGrid + ', ' + A.label + ', ' + B.label,
        otherGrid + ', ' + B.label + ', ' + A.label
      ].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: objName + '의 무늬로 규칙에 따라 만든 무늬 ㉠과 규칙 설명의 ㉡, ㉢에 알맞은 모양을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCraftPatternw112',
          input: {
            objType: 'case',
            objName: objName,
            objMotifs: objMotifs,
            gridRows: 3,
            gridCols: 4,
            candA: gaIsGood ? goodGrid : badGrid,
            candB: gaIsGood ? badGrid : goodGrid,
            ruleLines: ['[규칙] ' + A.label + ', ㉡, ' + B.label + ', ㉢이', '반복되는 규칙입니다.']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '규칙에 맞게 만든 무늬(㉠)는 ' + ansGrid + '이고, ' + rowPat.map(x => x.label).join(', ') + '가 반복되므로 ㉡은 ' + b1Ans + ', ㉢은 ' + b2Ans + '이다.'
      };
    }
  });

  // 묶음 13 - 문항 24 · 4단계
  T.push({
    id: 'w11216',
    name: '옷의 무늬로 줄마다 규칙 무늬 꾸미고 설명하기',
    pages: [24],
    level: 4,
    gen(R) {
      const objName = R.pick(['옷', '티셔츠', '앞치마', '조끼']);
      const [s1, s2] = R.sample(['○', '♡', '◇', '□', '△'], 2);
      const [c1, c2] = R.sample(['연두색', '분홍색', '하늘색', '노란색', '보라색'], 2);
      const A = { shape: s1, color: c1, label: s1 };
      const B = { shape: s2, color: c2, label: s2 };
      const objMotifs = [[A, B], [B, A], [A, B]];
      const goodGrid = [
        [A, B, A, B],
        [B, A, B, A],
        [A, B, A, B]
      ];
      const badGrid = [
        [A, B, A, B],
        [B, B, A, B],
        [A, A, B, A]
      ];
      const gaIsGood = R.pick([true, false]);
      const ansGrid = gaIsGood ? '가' : '나';
      const otherGrid = gaIsGood ? '나' : '가';
      const correct = ansGrid + ', ' + B.label + ', ' + A.label;
      const wrongs = [
        ansGrid + ', ' + A.label + ', ' + B.label,
        ansGrid + ', ' + B.label + ', ' + B.label,
        ansGrid + ', ' + A.label + ', ' + A.label,
        otherGrid + ', ' + B.label + ', ' + A.label,
        otherGrid + ', ' + A.label + ', ' + B.label
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: objName + '에 있는 무늬로 만든 무늬 ㉠과 규칙 설명의 ㉡, ㉢에 알맞은 모양을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCraftPatternw112',
          input: {
            objType: 'shirt',
            objName: objName,
            objMotifs: objMotifs,
            gridRows: 3,
            gridCols: 4,
            candA: gaIsGood ? goodGrid : badGrid,
            candB: gaIsGood ? badGrid : goodGrid,
            ruleLines: [
              '첫째·셋째 줄: ' + A.label + ', ㉡이 반복',
              '둘째 줄: ' + B.label + ', ㉢이 반복'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '규칙에 따라 만든 무늬(㉠)는 ' + ansGrid + '이고, 첫째·셋째 줄은 ' + A.label + ', ' + B.label + '가 반복되며 둘째 줄은 ' + B.label + ', ' + A.label + '가 반복된다.'
      };
    }
  });

  // 묶음 14 (문항 25, 26) · 2단계
  T.push({
    id: 'w11217',
    name: '수 배열에서 작아지는 규칙 찾기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const style = R.pick(['card', 'train']);
      const step = R.pick([1, 1, 2]);
      const start = step === 1 ? R.int(6, 20) : R.int(11, 22);
      const values = [];
      for (let i = 0; i < 6; i++) values.push(start - i * step);
      const last = values[5];
      const fmt = (a, b) => '$' + a + '$, $' + b + '$';
      const correct = fmt(start, step);
      const altStep = step === 1 ? 2 : 1;
      const wrongs = [
        fmt(last, step),
        fmt(start, altStep),
        fmt(start - step, step),
        fmt(last, altStep),
        fmt(start, step + 2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수 배열에서 규칙을 찾아 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumberPatternE28H',
          input: {
            mode: 'sequence',
            style: style,
            values: values,
            footer: '㉠부터 시작하여 ㉡씩 작아집니다.'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(start, '') + '부터 시작하여 ' + H.m(step, '') + '씩 작아지는 규칙이므로 ㉠은 $' + start + '$, ㉡은 $' + step + '$이다.'
      };
    }
  });

  return {
    unit: 'w112',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const r = H.norm(t.gen(H.rng(seed)));
      const W = { '□': '네모', '△': '세모', '○': '동그라미', '◇': '마름모', '♡': '하트' };
      const word = x => x.replace(/[□△○◇♡]/g, c => W[c]);
      if (r.choices && r.choices.some(c => /[□△○◇♡]/.test(c))) { r.choices = r.choices.map(word); r.solution = word(r.solution).replace(/(마름모|네모|세모|동그라미|하트)(이|은)(?=[ ,.])/g, (m, a, j) => a + (j === '이' ? '가' : '는')); }
      return r;
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w112',e)}}
