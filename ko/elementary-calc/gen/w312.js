// ---- w312
if(!CALLS['w312']){CALLS['w312']=1;try{
/**
 * drawTimeStripAddw312(input) : 10분 단위 시각 띠와 시각 덧셈 식을 그린다.
 * 필드: { hour: number, startMin: number, addMin: number, blanks: [string, string] }
 * 예시: { hour: 1, startMin: 10, addMin: 20, blanks: ['㉠', '㉡'] }
 */
function drawTimeStripAddw312(input) {
  const h = Number(input.hour) || 1;
  const sMin = Number(input.startMin) || 10;
  const aMin = Number(input.addMin) || 20;
  const b1 = (input.blanks && input.blanks[0]) || '㉠';
  const b2 = (input.blanks && input.blanks[1]) || '㉡';
  const nextH = h === 12 ? 1 : h + 1;

  const W = 330, H = 195;
  const x0 = 25, y0 = 60, cellW = 28, cellH = 22, totalCells = 10;
  const sIdx = 2 + Math.round(sMin / 10);
  const aCells = Math.round(aMin / 10);
  const eIdx = sIdx + aCells;
  const h1X = x0 + 2 * cellW;
  const h2X = x0 + 8 * cellW;
  const sX = x0 + sIdx * cellW;
  const eX = x0 + eIdx * cellW;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // 색칠 칸
  svg += `<rect x="${sX}" y="${y0}" width="${aCells * cellW}" height="${cellH}" fill="#D9F0E9"/>`;
  // 바깥 테두리 및 칸 선
  svg += `<rect x="${x0}" y="${y0}" width="${totalCells * cellW}" height="${cellH}" fill="none" stroke="#176E5C" stroke-width="2"/>`;
  for (let i = 1; i < totalCells; i++) {
    const cx = x0 + i * cellW;
    const sw = (i === 2 || i === 8) ? 2 : 1.2;
    svg += `<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + cellH}" stroke="#176E5C" stroke-width="${sw}"/>`;
  }

  // 위쪽 시작 시각 화살표
  svg += `<text x="${sX}" y="${y0 - 24}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${h}시 ${sMin}분</text>`;
  svg += `<line x1="${sX}" y1="${y0 - 18}" x2="${sX}" y2="${y0 - 3}" stroke="#ED764B" stroke-width="1.8"/>`;
  svg += `<polygon points="${sX},${y0} ${sX - 3.5},${y0 - 6} ${sX + 3.5},${y0 - 6}" fill="#ED764B"/>`;

  // 아래쪽 정각 표시 (h시, nextH시)
  svg += `<line x1="${h1X}" y1="${y0 + cellH}" x2="${h1X}" y2="${y0 + cellH + 22}" stroke="#1B3A5B" stroke-width="1.2"/>`;
  svg += `<polygon points="${h1X},${y0 + cellH} ${h1X - 3},${y0 + cellH + 6} ${h1X + 3},${y0 + cellH + 6}" fill="#1B3A5B"/>`;
  svg += `<text x="${h1X}" y="${y0 + cellH + 38}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${h}시</text>`;

  svg += `<line x1="${h2X}" y1="${y0 + cellH}" x2="${h2X}" y2="${y0 + cellH + 22}" stroke="#1B3A5B" stroke-width="1.2"/>`;
  svg += `<polygon points="${h2X},${y0 + cellH} ${h2X - 3},${y0 + cellH + 6} ${h2X + 3},${y0 + cellH + 6}" fill="#1B3A5B"/>`;
  svg += `<text x="${h2X}" y="${y0 + cellH + 38}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${nextH}시</text>`;

  // 경과 시간 화살표
  svg += `<line x1="${sX}" y1="${y0 + cellH}" x2="${sX}" y2="${y0 + cellH + 22}" stroke="#ED764B" stroke-width="1.2" stroke-dasharray="2,2"/>`;
  svg += `<line x1="${eX}" y1="${y0 + cellH}" x2="${eX}" y2="${y0 + cellH + 22}" stroke="#ED764B" stroke-width="1.2" stroke-dasharray="2,2"/>`;
  const ay = y0 + cellH + 12;
  svg += `<line x1="${sX + 2}" y1="${ay}" x2="${eX - 4}" y2="${ay}" stroke="#ED764B" stroke-width="1.8"/>`;
  svg += `<polygon points="${eX},${ay} ${eX - 6},${ay - 3.5} ${eX - 6},${ay + 3.5}" fill="#ED764B"/>`;
  svg += `<text x="${(sX + eX) / 2}" y="${y0 + cellH + 30}" font-family="sans-serif" font-size="15" fill="#E2553A" text-anchor="middle">${aMin}분 후</text>`;

  // 하단 식
  const eqY = 165;
  svg += `<text x="155" y="${eqY}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="end">${h}시 ${sMin}분 + ${aMin}분 =</text>`;
  // 빈칸 1
  svg += `<rect x="163" y="${eqY - 19}" width="32" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="179" y="${eqY}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${b1}</text>`;
  svg += `<text x="207" y="${eqY}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">시</text>`;
  // 빈칸 2
  svg += `<rect x="220" y="${eqY - 19}" width="32" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="236" y="${eqY}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${b2}</text>`;
  svg += `<text x="264" y="${eqY}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">분</text>`;

  svg += `</svg>`;
  return svg;
}

/**
 * drawTimeStripSubConvertw312(input) : 1분을 60초로 바꾸어 빼는 두 단계 초 띠와 식을 그린다.
 * 필드: { m1: number, s1: number, m2: number, s2: number, topRightBox?: boolean, midRightBox?: boolean, blanks: [string, string, string] }
 * 예시: { m1: 2, s1: 10, m2: 1, s2: 30, topRightBox: true, midRightBox: true, blanks: ['㉠', '㉡', '㉢'] }
 */
function drawTimeStripSubConvertw312(input) {
  const m1 = Number(input.m1) || 2;
  const s1 = Number(input.s1) || 10;
  const m2 = Number(input.m2) || 1;
  const s2 = Number(input.s2) || 30;
  const b1 = (input.blanks && input.blanks[0]) || '㉠';
  const b2 = (input.blanks && input.blanks[1]) || '㉡';
  const b3 = (input.blanks && input.blanks[2]) || '㉢';
  const topRightBox = !!input.topRightBox;
  const midRightBox = !!input.midRightBox;

  const totalCells = m1 * 6 + Math.round(s1 / 10);
  const subCells = m2 * 6 + Math.round(s2 / 10);
  const oneMinCells = 6;

  const W = 330, H = 310;
  const x0 = 18, stripW = 294, cellW = stripW / totalCells, cellH = 20;

  function arcPath(xA, xB, yBase, dir, h) {
    const mid = (xA + xB) / 2;
    const cy = dir === 'up' ? yBase - h : yBase + h;
    return `M ${xA} ${yBase} Q ${mid} ${cy} ${xB} ${yBase}`;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 1번째 띠
  const y1 = 42;
  svg += `<rect x="${x0}" y="${y1}" width="${stripW}" height="${cellH}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  for (let i = 1; i < totalCells; i++) {
    const cx = x0 + i * cellW;
    const sw = (i % 6 === 0) ? 2 : 1;
    svg += `<line x1="${cx}" y1="${y1}" x2="${cx}" y2="${y1 + cellH}" stroke="#176E5C" stroke-width="${sw}"/>`;
  }
  // 1번째 띠 위 호 (전체: m1분 s1초)
  svg += `<path d="${arcPath(x0, x0 + stripW, y1 - 2, 'up', 22)}" fill="none" stroke="#ED764B" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  svg += `<rect x="${x0 + stripW / 2 - 36}" y="${y1 - 24}" width="72" height="18" fill="#FFFFFF"/>`;
  svg += `<text x="${x0 + stripW / 2}" y="${y1 - 10}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${m1}분 ${s1}초</text>`;

  // 1번째 띠 아래 호 (왼쪽: m2분 s2초, 오른쪽: ?)
  const xSub = x0 + subCells * cellW;
  svg += `<path d="${arcPath(x0, xSub, y1 + cellH + 2, 'down', 22)}" fill="none" stroke="#ED764B" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  svg += `<rect x="${(x0 + xSub) / 2 - 36}" y="${y1 + cellH + 6}" width="72" height="18" fill="#FFFFFF"/>`;
  svg += `<text x="${(x0 + xSub) / 2}" y="${y1 + cellH + 20}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${m2}분 ${s2}초</text>`;

  svg += `<path d="${arcPath(xSub, x0 + stripW, y1 + cellH + 2, 'down', 22)}" fill="none" stroke="#ED764B" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  svg += `<rect x="${(xSub + x0 + stripW) / 2 - 12}" y="${y1 + cellH + 6}" width="24" height="18" fill="#FFFFFF"/>`;
  svg += `<text x="${(xSub + x0 + stripW) / 2}" y="${y1 + cellH + 20}" font-family="sans-serif" font-size="15" fill="#E2553A" text-anchor="middle">?</text>`;

  // 가운데 화살표
  const arrowY = y1 + cellH + 28;
  svg += `<line x1="${W / 2}" y1="${arrowY}" x2="${W / 2}" y2="${arrowY + 14}" stroke="#176E5C" stroke-width="3"/>`;
  svg += `<polygon points="${W / 2},${arrowY + 20} ${W / 2 - 6},${arrowY + 12} ${W / 2 + 6},${arrowY + 12}" fill="#176E5C"/>`;

  // 2번째 띠
  const y2 = 136;
  const xOneMin = x0 + oneMinCells * cellW;
  svg += `<rect x="${x0}" y="${y2}" width="${oneMinCells * cellW}" height="${cellH}" fill="#D9F0E9"/>`;
  svg += `<rect x="${xOneMin}" y="${y2}" width="${stripW - oneMinCells * cellW}" height="${cellH}" fill="#AEDDCF"/>`;
  svg += `<rect x="${x0}" y="${y2}" width="${stripW}" height="${cellH}" fill="none" stroke="#176E5C" stroke-width="1.8"/>`;
  for (let i = 1; i < totalCells; i++) {
    const cx = x0 + i * cellW;
    const sw = (i % 6 === 0) ? 2 : 1;
    svg += `<line x1="${cx}" y1="${y2}" x2="${cx}" y2="${y2 + cellH}" stroke="#176E5C" stroke-width="${sw}"/>`;
  }

  // 2번째 띠 위 호 (왼쪽: 1분, 오른쪽: (60+s1)초 또는 상자)
  svg += `<path d="${arcPath(x0, xOneMin, y2 - 2, 'up', 22)}" fill="none" stroke="#ED764B" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  svg += `<rect x="${(x0 + xOneMin) / 2 - 18}" y="${y2 - 24}" width="36" height="18" fill="#FFFFFF"/>`;
  svg += `<text x="${(x0 + xOneMin) / 2}" y="${y2 - 10}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">1분</text>`;

  svg += `<path d="${arcPath(xOneMin, x0 + stripW, y2 - 2, 'up', 22)}" fill="none" stroke="#ED764B" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  const midRightTop = (xOneMin + x0 + stripW) / 2;
  if (topRightBox) {
    svg += `<rect x="${midRightTop - 22}" y="${y2 - 25}" width="44" height="20" fill="#FFFFFF"/>`;
    svg += `<text x="${midRightTop}" y="${y2 - 10}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${b1}초</text>`;
  } else {
    svg += `<rect x="${midRightTop - 22}" y="${y2 - 24}" width="44" height="18" fill="#FFFFFF"/>`;
    svg += `<text x="${midRightTop}" y="${y2 - 10}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${60 + s1}초</text>`;
  }

  // 2번째 띠 아래 호 (왼쪽: 1분, 가운데: s2초, 오른쪽: ? 또는 상자)
  svg += `<path d="${arcPath(x0, xOneMin, y2 + cellH + 2, 'down', 22)}" fill="none" stroke="#ED764B" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  svg += `<rect x="${(x0 + xOneMin) / 2 - 18}" y="${y2 + cellH + 6}" width="36" height="18" fill="#FFFFFF"/>`;
  svg += `<text x="${(x0 + xOneMin) / 2}" y="${y2 + cellH + 20}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">1분</text>`;

  svg += `<path d="${arcPath(xOneMin, xSub, y2 + cellH + 2, 'down', 22)}" fill="none" stroke="#ED764B" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  svg += `<rect x="${(xOneMin + xSub) / 2 - 20}" y="${y2 + cellH + 6}" width="40" height="18" fill="#FFFFFF"/>`;
  svg += `<text x="${(xOneMin + xSub) / 2}" y="${y2 + cellH + 20}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${s2}초</text>`;

  svg += `<path d="${arcPath(xSub, x0 + stripW, y2 + cellH + 2, 'down', 22)}" fill="none" stroke="#ED764B" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  const midRightBot = (xSub + x0 + stripW) / 2;
  if (midRightBox) {
    svg += `<rect x="${midRightBot - 20}" y="${y2 + cellH + 6}" width="40" height="18" fill="#FFFFFF"/>`;
    svg += `<text x="${midRightBot}" y="${y2 + cellH + 20}" font-family="sans-serif" font-size="15" fill="#E2553A" text-anchor="middle">${b3}초</text>`;
  } else {
    svg += `<rect x="${midRightBot - 12}" y="${y2 + cellH + 6}" width="24" height="18" fill="#FFFFFF"/>`;
    svg += `<text x="${midRightBot}" y="${y2 + cellH + 20}" font-family="sans-serif" font-size="15" fill="#E2553A" text-anchor="middle">?</text>`;
  }

  // 하단 식 4줄
  const eqX = 24;
  svg += `<text x="${eqX}" y="205" font-family="sans-serif" font-size="16" fill="#1B3A5B">${m1}분 ${s1}초 − ${m2}분 ${s2}초</text>`;

  // 2번째 줄: = 1분 [㉠]초 − 1분 s2초
  const r2Y = 236;
  svg += `<text x="${eqX}" y="${r2Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B">= ${m1 - 1}분</text>`;
  svg += `<rect x="${eqX + 48}" y="${r2Y - 19}" width="34" height="25" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="${eqX + 65}" y="${r2Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${b1}</text>`;
  svg += `<text x="${eqX + 87}" y="${r2Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B">초 − ${m2}분 ${s2}초</text>`;

  // 3번째 줄: = ( [㉡] − s2 )초
  const r3Y = 268;
  svg += `<text x="${eqX}" y="${r3Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B">= (</text>`;
  svg += `<rect x="${eqX + 26}" y="${r3Y - 19}" width="34" height="25" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="${eqX + 43}" y="${r3Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${b2}</text>`;
  svg += `<text x="${eqX + 66}" y="${r3Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B">− ${s2} )초</text>`;

  // 4번째 줄: = [㉢] 초
  const r4Y = 300;
  svg += `<text x="${eqX}" y="${r4Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B">=</text>`;
  svg += `<rect x="${eqX + 18}" y="${r4Y - 19}" width="34" height="25" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="${eqX + 35}" y="${r4Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${b3}</text>`;
  svg += `<text x="${eqX + 58}" y="${r4Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B">초</text>`;

  svg += `</svg>`;
  return svg;
}

/**
 * drawTimeVertExplainw312(input) : 분·초 뺄셈 세로셈과 ① 초 단위끼리의 계산, ② 분 단위끼리의 계산 설명을 그린다.
 * 필드: { m1: number, s1: number, m2: number, s2: number, blanks: [string, string, string, string] }
 * 예시: { m1: 53, s1: 39, m2: 27, s2: 15, blanks: ['㉠', '㉡', '㉢', '㉣'] }
 */
function drawTimeVertExplainw312(input) {
  const m1 = Number(input.m1) || 53;
  const s1 = Number(input.s1) || 39;
  const m2 = Number(input.m2) || 27;
  const s2 = Number(input.s2) || 15;
  const b1 = (input.blanks && input.blanks[0]) || '㉠';
  const b2 = (input.blanks && input.blanks[1]) || '㉡';
  const b3 = (input.blanks && input.blanks[2]) || '㉢';
  const b4 = (input.blanks && input.blanks[3]) || '㉣';

  const W = 330, H = 200;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 세로셈
  svg += `<text x="135" y="30" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="end">${m1}</text>`;
  svg += `<text x="160" y="30" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">분</text>`;
  svg += `<text x="205" y="30" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="end">${s1}</text>`;
  svg += `<text x="230" y="30" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">초</text>`;

  svg += `<text x="95" y="56" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">−</text>`;
  svg += `<text x="135" y="56" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="end">${m2}</text>`;
  svg += `<text x="160" y="56" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">분</text>`;
  svg += `<text x="205" y="56" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="end">${s2}</text>`;
  svg += `<text x="230" y="56" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">초</text>`;

  svg += `<line x1="80" y1="66" x2="248" y2="66" stroke="#176E5C" stroke-width="1.8"/>`;

  // 결과 빈칸 ㉠ 분 ㉡ 초
  svg += `<rect x="106" y="73" width="36" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="124" y="92" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${b1}</text>`;
  svg += `<text x="160" y="92" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">분</text>`;

  svg += `<rect x="176" y="73" width="36" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="194" y="92" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${b2}</text>`;
  svg += `<text x="230" y="92" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">초</text>`;

  // ① 초 단위끼리의 계산
  const r1Y = 140;
  svg += `<text x="14" y="${r1Y}" font-family="sans-serif" font-size="15.5" fill="#1B3A5B">① 초 단위끼리의 계산 : ${s1} − ${s2} =</text>`;
  svg += `<rect x="242" y="${r1Y - 19}" width="36" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="260" y="${r1Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${b3}</text>`;
  svg += `<text x="283" y="${r1Y}" font-family="sans-serif" font-size="15.5" fill="#1B3A5B">(초)</text>`;

  // ② 분 단위끼리의 계산
  const r2Y = 180;
  svg += `<text x="14" y="${r2Y}" font-family="sans-serif" font-size="15.5" fill="#1B3A5B">② 분 단위끼리의 계산 : ${m1} − ${m2} =</text>`;
  svg += `<rect x="242" y="${r2Y - 19}" width="36" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="260" y="${r2Y}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${b4}</text>`;
  svg += `<text x="283" y="${r2Y}" font-family="sans-serif" font-size="15.5" fill="#1B3A5B">(분)</text>`;

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawTimeStripAddw312: function (input) { return drawTimeStripAddw312(input); },
  drawTimeStripSubConvertw312: function (input) { return drawTimeStripSubConvertw312(input); },
  drawTimeVertExplainw312: function (input) { return drawTimeVertExplainw312(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 3단계): 초바늘이 있는 아날로그 시계 시각 읽기
  T.push({
    id: 'w31201',
    name: '초바늘이 있는 시계 읽기',
    pages: [1],
    level: 3,
    gen(R) {
      const hour = R.int(1, 12);
      const min = R.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
      let sec = R.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
      if (sec === min) sec = (sec % 55) + 5;
      const color = R.pick(['초록', '파랑', '분홍', '노랑', '보라']);

      const correct = `$${hour}$시 $${min}$분 $${sec}$초`;
      const nextH = hour === 12 ? 1 : hour + 1;
      const secAsNum = Math.round(sec / 5);
      const minAsNum = Math.round(min / 5);
      const wrongs = [
        `$${hour}$시 $${sec}$분 $${min}$초`,
        `$${hour}$시 $${min}$분 $${secAsNum}$초`,
        `$${nextH}$시 $${min}$분 $${sec}$초`,
        `$${hour}$시 $${minAsNum}$분 $${sec}$초`,
        `$${hour}$시 $${(min + 5) % 60 || 5}$분 $${sec}$초`,
        `$${hour}$시 $${min}$분 $${(sec + 5) % 60 || 5}$초`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '시계를 보고 시각을 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawSecClockE78H',
          input: { mode: 'single', hour, min, sec, color }
        },
        choices,
        answer,
        solution: `짧은바늘이 $${hour}$와 $${nextH}$ 사이에 있고 긴바늘이 $${minAsNum}$, 초바늘이 $${secAsNum}$을 가리키므로 $${hour}$시 $${min}$분 $${sec}$초이다.`
      };
    }
  });

  // 묶음 2 (번호 2, 3단계): 알맞은 시간의 단위 고르기 (분)
  T.push({
    id: 'w31202',
    name: '알맞은 시간의 단위 고르기 (분)',
    pages: [2],
    level: 3,
    gen(R) {
      const examples = [
        { text: '하루에 잠을 자는 시간 : 8', unit: '시간' },
        { text: '하루에 학교에 있는 시간 : 5', unit: '시간' },
        { text: '주말에 체험 학습을 다녀온 시간 : 3', unit: '시간' },
        { text: '기차를 타고 서울에서 부산까지 가는 시간 : 3', unit: '시간' }
      ];
      const probs = [
        { text: '1교시 수업 시간 : 40', num: 40 },
        { text: '점심시간에 밥을 먹는 시간 : 25', num: 25 },
        { text: '집에서 학교까지 걸어가는 시간 : 15', num: 15 },
        { text: '쉬는 시간 : 10', num: 10 },
        { text: '동화책 한 권을 읽는 시간 : 30', num: 30 },
        { text: '아침 식사를 하는 시간 : 20', num: 20 }
      ];
      const ex = R.pick(examples);
      const prob = R.pick(probs);
      const { choices, answer } = H.choices(R, '분', ['초', '시간', '일', '개월']);
      return {
        question: '<보기>와 같이 ㉠ 안에 알맞은 시간의 단위를 고르세요.',
        figure: {
          tool: 'drawTimeDiagramE78H',
          input: {
            mode: 'unitExample',
            exText: ex.text,
            exUnit: ex.unit,
            probText: prob.text,
            blank: '㉠'
          }
        },
        choices,
        answer,
        solution: `${prob.text.split(' : ')[0]}은 $${prob.num}$분 정도 걸리므로 알맞은 단위는 분이다.`
      };
    }
  });

  // 묶음 3 (번호 3, 2단계): 알맞은 시간의 단위 고르기 (초)
  T.push({
    id: 'w31203',
    name: '알맞은 시간의 단위 고르기 (초)',
    pages: [3],
    level: 2,
    gen(R) {
      const examples = [
        { text: '아침을 먹는 시간 : 30', unit: '분' },
        { text: '1교시 수업 시간 : 40', unit: '분' },
        { text: '도서관에서 책을 읽은 시간 : 50', unit: '분' },
        { text: '버스를 타고 이동한 시간 : 20', unit: '분' }
      ];
      const probs = [
        { text: '우유 한 컵을 마시는 시간 : 8', num: 8 },
        { text: '50 m를 달리는 데 걸리는 시간 : 10', num: 10 },
        { text: '기지개를 켜는 시간 : 5', num: 5 },
        { text: '손수건을 접는 시간 : 6', num: 6 },
        { text: '횡단보도를 건너는 시간 : 15', num: 15 },
        { text: '심호흡을 한 번 하는 시간 : 4', num: 4 }
      ];
      const ex = R.pick(examples);
      const prob = R.pick(probs);
      const { choices, answer } = H.choices(R, '초', ['분', '시간', '일', '주일']);
      return {
        question: '<보기>와 같이 ㉠ 안에 알맞은 시간의 단위를 고르세요.',
        figure: {
          tool: 'drawTimeDiagramE78H',
          input: {
            mode: 'unitExample',
            exText: ex.text,
            exUnit: ex.unit,
            probText: prob.text,
            blank: '㉠'
          }
        },
        choices,
        answer,
        solution: `${prob.text.split(' : ')[0]}은 $${prob.num}$초 정도 걸리므로 알맞은 단위는 초이다.`
      };
    }
  });

  // 묶음 4 (번호 4, 2단계): 몇 초 동안 할 수 있는 일 찾기
  T.push({
    id: 'w31204',
    name: '짧은 시간(몇 초) 동안 할 수 있는 일',
    pages: [4],
    level: 2,
    gen(R) {
      const sec = R.pick([5, 10, 15]);
      const shortActs = [
        '물 한 컵 마시기',
        '기지개 켜기',
        '창문 열기',
        '이름 한 번 쓰기',
        '가방에서 필통 꺼내기',
        '신발 신기'
      ];
      const longActs = [
        '1 km 달리기',
        '잠자기',
        '목욕하기',
        '영화 한 편 보기',
        '운동장 10바퀴 달리기',
        '책 한 권 끝까지 읽기',
        '저녁 식사 준비하기',
        '미술관에서 전시 관람하기'
      ];
      const ansAct = R.pick(shortActs);
      const wrongActs = R.sample(longActs, 3);
      const labels = ['가', '나', '다', '라'];
      const order = R.shuffle([ansAct, ...wrongActs]);
      const ansIdx = order.indexOf(ansAct);
      const ansLabel = labels[ansIdx];

      const lines = order.map((act, i) => `${labels[i]}. ${act}`);
      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '라', '가, 나'].filter(x => x !== ansLabel));
      return {
        question: `$${sec}$초 동안 할 수 있는 일로 알맞은 것을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawClockBoxE24H',
          input: { lines, cols: 1 }
        },
        choices,
        answer,
        solution: `$${sec}$초 동안 할 수 있는 짧은 일은 ${ansLabel}(${ansAct})이다.`
      };
    }
  });

  // 묶음 5 (번호 5, 3단계): 1초 동안 할 수 있는 일 모두 찾기
  T.push({
    id: 'w31205',
    name: '1초 동안 할 수 있는 일 모두 찾기',
    pages: [5],
    level: 3,
    gen(R) {
      const oneSecActs = [
        '눈 한 번 깜빡이기',
        '계단 한 칸 올라가기',
        '손뼉 한 번 치기',
        '고개 한 번 끄덕이기',
        '공책 한 장 넘기기',
        '연필 한 자루 집기'
      ];
      const longActs = [
        '운동장 한 바퀴 달리기',
        '책 한 권 읽기',
        '양치질하기',
        '1교시 수업 듣기',
        '점심밥 먹기',
        '학교에서 집까지 걸어오기'
      ];
      const pickedShort = R.sample(oneSecActs, 2);
      const pickedLong = R.sample(longActs, 2);
      const items = R.shuffle([
        { act: pickedShort[0], ok: true },
        { act: pickedShort[1], ok: true },
        { act: pickedLong[0], ok: false },
        { act: pickedLong[1], ok: false }
      ]);
      const labels = ['가', '나', '다', '라'];
      const lines = items.map((it, i) => `${labels[i]}. ${it.act}`);
      const okLabels = items.map((it, i) => (it.ok ? labels[i] : null)).filter(Boolean);
      const correct = `${okLabels[0]}, ${okLabels[1]}`;
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '$1$초 동안 할 수 있는 일을 모두 찾아 기호를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawClockBoxE24H',
          input: { lines, cols: 1 }
        },
        choices,
        answer,
        solution: `$1$초는 매우 짧은 시간이므로 $1$초 동안 할 수 있는 일은 ${correct}이다.`
      };
    }
  });

  // 묶음 6 (번호 6, 4단계): 분과 초 단위 변환하여 세 사람 기록 비교하기
  T.push({
    id: 'w31206',
    name: '시간의 단위 변환하여 세 사람 기록 비교하기',
    pages: [6],
    level: 4,
    gen(R) {
      const namePool = ['창민', '지혜', '승아', '민호', '서연', '준서', '하은', '도윤'];
      const names = R.sample(namePool, 3);
      const baseMin = R.int(3, 8);
      const sOffsets = R.sample([5, 10, 15, 20, 25, 35, 40, 45, 50], 3);
      const totalSecs = sOffsets.map(s => baseMin * 60 + s);

      // 한 명은 초 단위로, 두 명은 분·초 단위로 표시
      const secOnlyIdx = R.int(0, 2);
      const records = totalSecs.map((tot, idx) => {
        if (idx === secOnlyIdx) return `${tot}초`;
        const m = Math.floor(tot / 60);
        const s = tot % 60;
        return `${m}분 ${s}초`;
      });

      const minSec = Math.min(...totalSecs);
      const minIdx = totalSecs.indexOf(minSec);
      const correct = names[minIdx];
      const otherNames = namePool.filter(n => n !== correct);
      const wrongs = [
        ...names.filter(n => n !== correct),
        ...otherNames
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${names[0]}이와 친구들의 달리기 기록을 나타낸 표입니다. 가장 빠른 사람은 누구인지 고르세요.`,
        figure: {
          tool: 'drawTimeDiagramE78H',
          input: {
            mode: 'table',
            leftHeader: true,
            rows: [
              ['이름', names[0], names[1], names[2]],
              ['기록', records[0], records[1], records[2]]
            ]
          }
        },
        choices,
        answer,
        solution: `$1$분 $= 60$초이므로 $${baseMin}$분 $= ${baseMin * 60}$초이다. 세 사람의 기록을 초로 나타내면 각각 $${totalSecs[0]}$초, $${totalSecs[1]}$초, $${totalSecs[2]}$초이므로 걸린 시간이 가장 짧은 ${correct}${H.josa(correct, '이가')} 가장 빠르다.`
      };
    }
  });

  // 묶음 7 (번호 7, 3단계): 두 사람의 시간 비교하여 초 단위로 답하기
  T.push({
    id: 'w31207',
    name: '분과 초를 초로 바꾸어 두 기록 비교하기',
    pages: [7],
    level: 3,
    gen(R) {
      const namePool = ['현지', '수미', '지훈', '다은', '태민', '유나', '현우', '소연'];
      const [n1, n2] = R.sample(namePool, 2);
      const m = R.int(2, 5);
      const s2 = R.pick([15, 25, 35, 45, 55]);
      const tot2 = m * 60 + s2;
      const diff = R.pick([12, 18, 23, 27, 33, -12, -18, -23]);
      const tot1 = tot2 + diff;
      const askLonger = R.pick([true, false]);
      const targetVal = askLonger ? Math.max(tot1, tot2) : Math.min(tot1, tot2);
      const winner = targetVal === tot1 ? n1 : n2;

      return {
        question: `${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '은는') === '은' ? '이의' : '의'} 오래매달리기 기록입니다. 더 ${askLonger ? '오래' : '짧게'} 매달린 사람의 기록은 몇 초인지 쓰세요.`,
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'eqLines',
            boxed: true,
            lines: [`• ${n1} : ${tot1}초     • ${n2} : ${m}분 ${s2}초`]
          }
        },
        answer: targetVal,
        solution: `$1$분 $= 60$초이므로 $${m}$분 $${s2}$초 $= ${m * 60}$초 $+ ${s2}$초 $= ${tot2}$초이다. 따라서 더 ${askLonger ? '오래' : '짧게'} 매달린 사람은 ${winner}이고 기록은 $${targetVal}$초이다.`
      };
    }
  });

  // 묶음 8 (번호 8, 9, 3단계): 시각 띠를 보고 분 단위의 시간 더하기
  T.push({
    id: 'w31208',
    name: '그림을 보고 시각에 몇십 분 더하기',
    pages: [8, 9],
    level: 3,
    gen(R) {
      const hour = R.int(1, 11);
      const startMin = R.pick([10, 20, 30]);
      const addMin = R.pick([10, 20, 30, 40].filter(a => startMin + a <= 50));
      const endMin = startMin + addMin;

      const correct = `㉠ $${hour}$, ㉡ $${endMin}$`;
      const wrongs = [
        `㉠ $${hour}$, ㉡ $${startMin}$`,
        `㉠ $${hour + 1}$, ㉡ $${endMin}$`,
        `㉠ $${hour}$, ㉡ $${endMin + 10}$`,
        `㉠ $${hour + 1}$, ㉡ $${endMin - 10}$`,
        `㉠ $${hour}$, ㉡ $${Math.abs(addMin - startMin) || 15}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '시간의 합을 알아보려고 합니다. 그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeStripAddw312',
          input: {
            hour,
            startMin,
            addMin,
            blanks: ['㉠', '㉡']
          }
        },
        choices,
        answer,
        solution: `$${hour}$시 $${startMin}$분에서 $${addMin}$분이 지난 시각은 분 단위끼리 더하면 $${hour}$시 $${endMin}$분이므로 ㉠ $= ${hour}$, ㉡ $= ${endMin}$이다.`
      };
    }
  });

  // 묶음 9 (번호 10, 11, 4단계): 몇 초 후의 시각 구하기 (60초 = 1분 받아올림)
  T.push({
    id: 'w31209',
    name: '몇 초 후의 시각 구하기 (60초 받아올림)',
    pages: [10, 11],
    level: 4,
    gen(R) {
      const hour = R.int(1, 11);
      const min = R.pick([10, 15, 20, 25, 30, 35, 40, 45, 50]);
      const sec = R.pick([40, 45, 50, 55]);
      const addSec = 60 - sec;
      const nextMin = min + 1;
      const color = R.pick(['초록', '파랑', '분홍', '노랑']);

      const correct = `㉠ $${hour}$, ㉡ $${nextMin}$, ㉢ $${hour}$, ㉣ $${nextMin}$`;
      const wrongs = [
        `㉠ $${hour}$, ㉡ $${min}$, ㉢ $${hour}$, ㉣ $${min}$`,
        `㉠ $${hour + 1}$, ㉡ $${nextMin}$, ㉢ $${hour + 1}$, ㉣ $${nextMin}$`,
        `㉠ $${hour}$, ㉡ $${min + addSec}$, ㉢ $${hour}$, ㉣ $${min + addSec}$`,
        `㉠ $${hour}$, ㉡ $${nextMin}$, ㉢ $${hour}$, ㉣ $${min}$`,
        `㉠ $${hour}$, ㉡ $${min - 1}$, ㉢ $${hour}$, ㉣ $${min - 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `지금은 $${hour}$시 $${min}$분 $${sec}$초입니다. $${addSec}$초 후의 시각을 구하려고 할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTimeClockE79H',
          input: {
            mode: 'clockFlowCalc',
            color,
            c1: { hour, min, sec },
            c2: { blank: true },
            arrow: { dir: 'right', label: `${addSec}초 후` },
            vert: {
              op: '+',
              r1: [hour, min, sec],
              r2: ['', '', addSec],
              res: ['[㉠]', '[㉡]', 0],
              units1: ['시', '분', '초']
            },
            sentence: [
              `${hour}시 ${min}분 ${sec}초에서 ${addSec}초가 지난 시각은`,
              '[㉢]시 [㉣]분입니다.'
            ]
          }
        },
        choices,
        answer,
        solution: `$${sec}$초 $+ ${addSec}$초 $= 60$초 $= 1$분이므로 분 단위에 $1$분을 받아올림하면 $${hour}$시 $${nextMin}$분이 된다.`
      };
    }
  });

  // 묶음 10 (번호 12, 13, 4단계): 받아올림이 없는 시·분·초의 덧셈
  T.push({
    id: 'w31210',
    name: '받아올림이 없는 시간의 덧셈 (시, 분, 초)',
    pages: [12, 13],
    level: 4,
    gen(R) {
      const isHoriz = R.pick([false, true]);
      const h1 = R.int(1, 6);
      const h2 = R.int(2, 5);
      const unitH1 = isHoriz ? '시간' : '시';
      const m1 = isHoriz ? 0 : R.int(11, 35);
      const m2 = R.int(9, 58 - m1);
      const s1 = R.int(12, 46);
      const s2 = R.int(7, 58 - s1);

      const resH = h1 + h2;
      const resM = m1 + m2;
      const resS = s1 + s2;

      const correct = `㉠ $${resH}$, ㉡ $${resM}$, ㉢ $${resS}$`;
      const wrongs = [
        `㉠ $${resH}$, ㉡ $${resM + 1}$, ㉢ $${resS}$`,
        `㉠ $${resH + 1}$, ㉡ $${resM}$, ㉢ $${resS}$`,
        `㉠ $${resH}$, ㉡ $${resM}$, ㉢ $${resS + 10}$`,
        `㉠ $${resH}$, ㉡ $${s1 + m2}$, ㉢ $${resS}$`,
        `㉠ $${resH - 1}$, ㉡ $${resM + 10}$, ㉢ $${resS}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      let figure;
      if (!isHoriz) {
        figure = {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'vert',
            op: '+',
            row1: [h1, m1, s1],
            row2: [h2, m2, s2],
            res: ['[㉠]', '[㉡]', '[㉢]'],
            units1: ['시', '분', '초'],
            units2: ['시간', '분', '초'],
            unitsRes: ['시', '분', '초']
          }
        };
      } else {
        figure = {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'eqLines',
            boxed: true,
            lines: [
              `${h1}시간 ${s1}초 + ${h2}시간 ${m2}분 ${s2}초`,
              `= [㉠]시간 [㉡]분 [㉢]초`
            ]
          }
        };
      }

      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `같은 단위끼리 더하면 시(시간)는 $${h1} + ${h2} = ${resH}$, 분은 $${m1 ? m1 + ' + ' : ''}${m2} = ${resM}$, 초는 $${s1} + ${s2} = ${resS}$이다.`
      };
    }
  });

  // 묶음 11 (번호 14, 15, 4단계): 두 아날로그 시계를 보고 걸린 시간 구하기
  T.push({
    id: 'w31211',
    name: '두 시계를 보고 걸린 시간 구하기',
    pages: [14, 15],
    level: 4,
    gen(R) {
      const name = R.pick(['승원', '우진', '민지', '서준', '하린', '도현']);
      const act = R.pick([
        { title: '공부', l1: '공부 시작 시각', l2: '공부 끝난 시각' },
        { title: '피아노 연습', l1: '피아노 연습을 시작한 시각', l2: '피아노 연습을 끝낸 시각' },
        { title: '독서', l1: '독서 시작 시각', l2: '독서 끝난 시각' },
        { title: '운동', l1: '운동을 시작한 시각', l2: '운동을 끝낸 시각' }
      ]);
      const h1 = R.int(1, 8);
      const m1 = R.pick([5, 10, 15, 20]);
      const s1 = R.pick([10, 15, 20, 25]);
      const dh = R.int(1, 3);
      const dm = R.pick([10, 15, 20, 25, 30]);
      const ds = R.pick([10, 15, 20, 25, 30]);
      const h2 = h1 + dh;
      const m2 = m1 + dm;
      const s2 = s1 + ds;
      const color = R.pick(['초록', '분홍', '파랑', '노랑']);

      const correct = `$${dh}$시간 $${dm}$분 $${ds}$초`;
      const wrongs = [
        `$${dh}$시간 $${ds}$분 $${dm}$초`,
        `$${dh + 1}$시간 $${dm}$분 $${ds}$초`,
        `$${dh}$시간 $${dm + 5}$분 $${ds}$초`,
        `$${dh}$시간 $${dm}$분 $${ds + 5}$초`,
        `$${h2}$시간 $${m2}$분 $${s2}$초`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이가' : '가'} ${act.title}${H.josa(act.title, '을를')} 한 시간은 몇 시간 몇 분 몇 초인지 고르세요.`,
        figure: {
          tool: 'drawSecClockE78H',
          input: {
            mode: 'twoClocks',
            color,
            c1: { hour: h1, min: m1, sec: s1, botLabel: act.l1 },
            c2: { hour: h2, min: m2, sec: s2, botLabel: act.l2 }
          }
        },
        choices,
        answer,
        solution: `시작 시각은 $${h1}$시 $${m1}$분 $${s1}$초이고 끝난 시각은 $${h2}$시 $${m2}$분 $${s2}$초이다. 끝난 시각에서 시작 시각을 빼면 $${dh}$시간 $${dm}$분 $${ds}$초이다.`
      };
    }
  });

  // 묶음 12 (번호 16, 17, 4단계) & 묶음 23 (번호 30, 31, 4단계): 단위를 잘못 맞춘 시간 덧셈 바르게 계산하기
  T.push({
    id: 'w31212',
    name: '단위를 잘못 맞춘 시간의 덧셈 바르게 계산하기',
    pages: [16, 17, 30, 31],
    level: 4,
    gen(R) {
      const person = R.pick([
        { name: '재일', role: 'boy', act: '양치', verb: '양치했으니까' },
        { name: '세진', role: 'boy', act: '오래 매달리기', verb: '오래 매달리기를 했으니까' },
        { name: '경민', role: 'boy', act: '피아노 치기', verb: '피아노를 쳤으니까' },
        { name: '수아', role: 'girl', act: '줄넘기', verb: '줄넘기를 했으니까' }
      ]);
      const h1 = R.int(2, 9);
      const m1 = R.int(3, 25);
      const dm = R.int(2, 8);
      const ds = R.int(10, 45);

      const wrongH = h1 + dm;
      const wrongM = m1 + ds;
      const rightM = m1 + dm;

      const correct = `$${h1}$시 $${rightM}$분 $${ds}$초`;
      const wrongs = [
        `$${wrongH}$시 $${wrongM}$분`,
        `$${wrongH}$시 $${rightM}$분 $${ds}$초`,
        `$${h1}$시 $${ds}$분 $${rightM}$초`,
        `$${h1}$시 $${wrongM}$분 $${dm}$초`,
        `$${h1 + 1}$시 $${rightM}$분 $${ds}$초`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${person.name}${H.josa(person.name, '은는') === '은' ? '이는' : '는'} ${person.act}를 끝낸 시각을 다음과 같이 계산했습니다. 계산이 잘못된 곳을 찾아 바르게 계산한 시각을 고르세요.`,
        figure: {
          tool: 'drawTimeSceneE79H',
          input: {
            mode: 'kidTalkCalc',
            name: person.name,
            role: person.role,
            speechLines: [
              `${h1}시 ${m1}분부터 ${dm}분 ${ds}초 동안`,
              `${person.verb} 끝낸 시각은`,
              `이렇게 계산할 수 있어요.`
            ],
            speechVert: {
              op: '+',
              r1: [`${h1}시`, `${m1}분`],
              r2: [`${dm}분`, `${ds}초`],
              res: [`${wrongH}시`, `${wrongM}분`],
              units1: ['', '']
            }
          }
        },
        choices,
        answer,
        solution: `시각과 시간을 더할 때는 시는 시간끼리, 분은 분끼리, 초는 초끼리 더해야 한다. 따라서 $${h1}$시 $${m1}$분 $+ ${dm}$분 $${ds}$초 $= ${h1}$시 $${rightM}$분 $${ds}$초이다.`
      };
    }
  });

  // 묶음 13 (번호 18, 19, 4단계): 시간 막대를 보고 분·초 덧셈하기 (60초 받아올림)
  T.push({
    id: 'w31213',
    name: '시간 막대를 보고 분과 초의 합 구하기',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const m1 = 1;
      const s1 = R.pick([20, 30, 40, 50]);
      const s2 = R.pick([20, 30, 40, 50].filter(v => s1 + v >= 70 && s1 + v <= 110));
      const sumS = s1 + s2;
      const resM = m1 + 1;
      const resS = sumS - 60;

      const totalCells = Math.round((m1 * 60 + s1 + s2) / 10);
      const splitAt = Math.round((m1 * 60 + s1) / 10);
      const variant = R.pick([1, 2]);

      let eqLines, correct, wrongs;
      if (variant === 1) {
        eqLines = [
          `${m1}분 ${s1}초 + ${s2}초`,
          `= [㉠]분 + (${s1}초 + ${s2}초)`,
          `= ${m1}분 [㉡]초 = ${resM}분 [㉢]초`
        ];
        correct = `㉠ $${m1}$, ㉡ $${sumS}$, ㉢ $${resS}$`;
        wrongs = [
          `㉠ $${m1}$, ㉡ $${sumS}$, ㉢ $${sumS}$`,
          `㉠ $${resM}$, ㉡ $${sumS}$, ㉢ $${resS}$`,
          `㉠ $${m1}$, ㉡ $${resS}$, ㉢ $${sumS}$`,
          `㉠ $${m1}$, ㉡ $${sumS}$, ㉢ $${resS + 10}$`,
          `㉠ $${resM}$, ㉡ $${resS}$, ㉢ $${resS}$`
        ];
      } else {
        eqLines = [
          `${m1}분 ${s1}초 + ${s2}초 = ${m1}분 [㉠]초`,
          `= [㉡]분 [㉢]초`
        ];
        correct = `㉠ $${sumS}$, ㉡ $${resM}$, ㉢ $${resS}$`;
        wrongs = [
          `㉠ $${sumS}$, ㉡ $${m1}$, ㉢ $${resS}$`,
          `㉠ $${resS}$, ㉡ $${resM}$, ㉢ $${sumS}$`,
          `㉠ $${sumS}$, ㉡ $${resM}$, ㉢ $${sumS - 100 >= 0 ? sumS - 100 : resS + 10}$`,
          `㉠ $${sumS + 10}$, ㉡ $${resM}$, ㉢ $${resS}$`,
          `㉠ $${sumS}$, ㉡ $${resM + 1}$, ㉢ $${resS}$`
        ];
      }
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'barAdd',
            cells: totalCells,
            splitAt,
            leftLabel: `${m1}분 ${s1}초`,
            rightLabel: `${s2}초`,
            eqLines
          }
        },
        choices,
        answer,
        solution: `$${s1}$초 $+ ${s2}$초 $= ${sumS}$초 $= 1$분 $${resS}$초이므로 $${m1}$분과 더하면 $${resM}$분 $${resS}$초가 된다.`
      };
    }
  });

  // 묶음 14 (번호 20, 4단계) & 묶음 19 (번호 26, 4단계): 분과 초의 받아올림이 있는 세로셈 (두 자릿수 분)
  T.push({
    id: 'w31214',
    name: '받아올림이 있는 분과 초의 덧셈 (두 자리 분)',
    pages: [20, 26],
    level: 4,
    gen(R) {
      const m1 = R.int(12, 35);
      const m2 = R.int(11, 25);
      const s1 = R.int(25, 55);
      const s2 = R.int(65 - s1, 55);
      const sumS = s1 + s2;
      const resM = m1 + m2 + 1;
      const resS = sumS - 60;

      const correct = `㉠ $${resM}$, ㉡ $${resS}$`;
      const wrongs = [
        `㉠ $${m1 + m2}$, ㉡ $${resS}$`,
        `㉠ $${m1 + m2}$, ㉡ $${sumS}$`,
        `㉠ $${resM}$, ㉡ $${sumS - 100 > 0 ? sumS - 100 : resS + 10}$`,
        `㉠ $${resM + 1}$, ㉡ $${resS}$`,
        `㉠ $${resM}$, ㉡ $${resS + 5}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'vert',
            op: '+',
            row1: [m1, s1],
            row2: [m2, s2],
            res: ['[㉠]', '[㉡]'],
            units1: ['분', '초']
          }
        },
        choices,
        answer,
        solution: `$${s1}$초 $+ ${s2}$초 $= ${sumS}$초 $= 1$분 $${resS}$초이므로 $1$분을 분 단위로 받아올림하여 더하면 $${m1} + ${m2} + 1 = ${resM}$분 $${resS}$초이다.`
      };
    }
  });

  // 묶음 15 (번호 21, 2단계): 받아올림이 없는 분과 초의 덧셈 세로셈 (한 자릿수 분)
  T.push({
    id: 'w31215',
    name: '받아올림이 없는 분과 초의 덧셈 (한 자리 분)',
    pages: [21],
    level: 2,
    gen(R) {
      const m1 = R.int(2, 6);
      const m2 = R.int(1, 9 - m1);
      const s1 = R.int(12, 35);
      const s2 = R.int(11, 58 - s1);
      const resM = m1 + m2;
      const resS = s1 + s2;

      const correct = `㉠ $${resM}$, ㉡ $${resS}$`;
      const wrongs = [
        `㉠ $${resM + 1}$, ㉡ $${resS}$`,
        `㉠ $${resM}$, ㉡ $${resS + 10}$`,
        `㉠ $${resM - 1}$, ㉡ $${resS}$`,
        `㉠ $${resM}$, ㉡ $${Math.abs(s1 - s2) || 15}$`,
        `㉠ $${resS}$, ㉡ $${resM}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'vert',
            op: '+',
            row1: [m1, s1],
            row2: [m2, s2],
            res: ['[㉠]', '[㉡]'],
            units1: ['분', '초']
          }
        },
        choices,
        answer,
        solution: `초 단위끼리 더하면 $${s1} + ${s2} = ${resS}$초이고, 분 단위끼리 더하면 $${m1} + ${m2} = ${resM}$분이다.`
      };
    }
  });

  // 묶음 16 (번호 22, 3단계): 받아내림이 있는 분과 초의 뺄셈 세로셈 (윗줄 받아내림 빈칸 포함)
  T.push({
    id: 'w31216',
    name: '받아내림이 있는 분과 초의 뺄셈 과정',
    pages: [22],
    level: 3,
    gen(R) {
      const m1 = R.int(3, 9);
      const m2 = R.int(1, m1 - 2);
      const s1 = R.int(12, 42);
      const s2 = R.int(s1 + 5, 56);

      const b1 = m1 - 1;
      const b2 = 60;
      const r1 = b1 - m2;
      const r2 = s1 + 60 - s2;

      const correct = `㉠ $${b1}$, ㉡ $${b2}$, ㉢ $${r1}$, ㉣ $${r2}$`;
      const wrongs = [
        `㉠ $${b1}$, ㉡ $100$, ㉢ $${r1}$, ㉣ $${s1 + 100 - s2}$`,
        `㉠ $${m1}$, ㉡ $${b2}$, ㉢ $${m1 - m2}$, ㉣ $${r2}$`,
        `㉠ $${b1}$, ㉡ $${60 + s1}$, ㉢ $${r1}$, ㉣ $${r2}$`,
        `㉠ $${b1}$, ㉡ $${b2}$, ㉢ $${m1 - m2}$, ㉣ $${r2}$`,
        `㉠ $${b1}$, ㉡ $${b2}$, ㉢ $${r1}$, ㉣ $${s2 - s1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢, ㉣에 들어갈 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'vertBorrow',
            m1,
            s1,
            m2,
            s2,
            b1: '㉠',
            b2: '㉡',
            r1: '㉢',
            r2: '㉣'
          }
        },
        choices,
        answer,
        solution: `$${s1}$초에서 $${s2}$초를 뺄 수 없으므로 $${m1}$분에서 $1$분($= 60$초)을 받아내림하면 ㉠ $= ${b1}$, ㉡ $= 60$이다. 초끼리 빼면 $${s1 + 60} - ${s2} = ${r2}$초이고, 분끼리 빼면 $${b1} - ${m2} = ${r1}$분이다.`
      };
    }
  });

  // 묶음 17 (번호 23, 3단계): 받아내림이 있는 분과 초의 뺄셈 세로셈
  T.push({
    id: 'w31217',
    name: '받아내림이 있는 분과 초의 뺄셈',
    pages: [23],
    level: 3,
    gen(R) {
      const m1 = R.int(18, 45);
      const m2 = R.int(7, m1 - 5);
      const s1 = R.int(12, 38);
      const s2 = R.int(s1 + 6, 56);

      const resM = m1 - 1 - m2;
      const resS = s1 + 60 - s2;

      const correct = `$${resM}$분 $${resS}$초`;
      const wrongs = [
        `$${m1 - m2}$분 $${resS}$초`,
        `$${resM}$분 $${s1 + 100 - s2}$초`,
        `$${m1 - m2}$분 $${s2 - s1}$초`,
        `$${resM + 1}$분 $${resS - 10 > 0 ? resS - 10 : resS + 10}$초`,
        `$${resM - 1}$분 $${resS}$초`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산 결과를 바르게 구한 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'vert',
            op: '-',
            row1: [m1, s1],
            row2: [m2, s2],
            res: ['', ''],
            units1: ['분', '초']
          }
        },
        choices,
        answer,
        solution: `$1$분 $= 60$초를 받아내림하면 $${m1 - 1}$분 $${s1 + 60}$초 $- ${m2}$분 $${s2}$초 $= ${resM}$분 $${resS}$초이다.`
      };
    }
  });

  // 묶음 18 (번호 24, 25, 4단계): 목표 시간에 가장 가깝게 어림하여 말한 학생 찾기
  T.push({
    id: 'w31218',
    name: '기준 시간에 가장 가깝게 어림한 학생 찾기',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const namePool = ['현정', '성주', '진우', '우진', '경준', '수완', '지민', '하율'];
      const names = R.sample(namePool, 3);
      const targetMin = R.pick([1, 2, 3, 4]);
      const targetSec = targetMin * 60;

      // 서로 다른 차이 3개 선택
      const diffs = R.sample([3, 5, 7, 9, 11, 14], 3).sort((a, b) => a - b);
      const signs = [R.pick([1, -1]), R.pick([1, -1]), R.pick([1, -1])];
      const rawSecs = diffs.map((d, i) => targetSec + signs[i] * d);

      // 순서 섞기
      const idxOrder = R.shuffle([0, 1, 2]);
      const orderedSecs = idxOrder.map(i => rawSecs[i]);
      const orderedDiffs = idxOrder.map(i => diffs[i]);
      const winIdx = idxOrder.indexOf(0);
      const winner = names[winIdx];

      // 한 명은 '몇 분 몇 초', 두 명은 '몇 초'로 표시
      const minSecFmtIdx = R.int(0, 2);
      const texts = orderedSecs.map((sec, i) => {
        if (i === minSecFmtIdx && sec > 60 && sec % 60 !== 0) {
          return `${Math.floor(sec / 60)}분 ${sec % 60}초`;
        }
        return `${sec}초`;
      });

      const otherNames = namePool.filter(n => !names.includes(n));
      const { choices, answer } = H.choices(R, winner, [...names.filter(n => n !== winner), ...otherNames]);

      return {
        question: `${names[0]}이네 모둠 학생들이 각각 어림하여 $${targetMin}$분 동안 말하기를 했습니다. $${targetMin}$분에 가장 가깝게 말한 학생은 누구인지 고르세요.`,
        figure: {
          tool: 'drawTimeDiagramE78H',
          input: {
            mode: 'table',
            leftHeader: true,
            rows: [
              ['이름', names[0], names[1], names[2]],
              ['말한 시간', texts[0], texts[1], texts[2]]
            ]
          }
        },
        choices,
        answer,
        solution: `$${targetMin}$분 $= ${targetSec}$초이므로 $${targetSec}$초와의 차를 구하면 ${names[0]}이는 $${orderedDiffs[0]}$초, ${names[1]}이는 $${orderedDiffs[1]}$초, ${names[2]}이는 $${orderedDiffs[2]}$초이다. 따라서 차가 가장 작은 ${winner}이가 $${targetMin}$분에 가장 가깝게 말했다.`
      };
    }
  });

  // 묶음 20 (번호 27, 4단계): 분과 초의 덧셈 세로셈 (받아올림 없음/있음)
  T.push({
    id: 'w31219',
    name: '분과 초의 덧셈 세로셈 (한 자리 분 더하기)',
    pages: [27],
    level: 4,
    gen(R) {
      const hasCarry = R.pick([false, true]);
      const m1 = R.int(11, 25);
      const m2 = R.int(4, 9);
      let s1, s2;
      if (!hasCarry) {
        s1 = R.int(12, 35);
        s2 = R.int(11, 58 - s1);
      } else {
        s1 = R.int(22, 48);
        s2 = R.int(65 - s1, 56);
      }
      const sumS = s1 + s2;
      const carry = sumS >= 60 ? 1 : 0;
      const resM = m1 + m2 + carry;
      const resS = sumS >= 60 ? sumS - 60 : sumS;

      const correct = `㉠ $${resM}$, ㉡ $${resS}$`;
      const wrongs = [
        `㉠ $${resM + 1}$, ㉡ $${resS}$`,
        `㉠ $${resM - 1}$, ㉡ $${resS}$`,
        `㉠ $${m1 + m2}$, ㉡ $${sumS}$`,
        `㉠ $${resM}$, ㉡ $${resS + 10}$`,
        `㉠ $${resM + 2}$, ㉡ $${resS + 5}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'vert',
            op: '+',
            row1: [m1, s1],
            row2: [m2, s2],
            res: ['[㉠]', '[㉡]'],
            units1: ['분', '초']
          }
        },
        choices,
        answer,
        solution: carry
          ? `$${s1}$초 $+ ${s2}$초 $= ${sumS}$초 $= 1$분 $${resS}$초이므로 분 단위에 $1$분을 받아올림하여 더하면 $${resM}$분 $${resS}$초이다.`
          : `초 단위끼리 더하면 $${s1} + ${s2} = ${resS}$초이고, 분 단위끼리 더하면 $${m1} + ${m2} = ${resM}$분이다.`
      };
    }
  });

  // 묶음 21 (번호 28, 4단계): 받아올림이 2번 있는 시간·분·초의 덧셈 세로셈
  T.push({
    id: 'w31220',
    name: '받아올림이 두 번 있는 시간의 덧셈',
    pages: [28],
    level: 4,
    gen(R) {
      const h1 = R.int(2, 6);
      const h2 = R.int(1, 5);
      const m1 = R.int(25, 48);
      const m2 = R.int(65 - m1, 52);
      const s1 = R.int(25, 48);
      const s2 = R.int(65 - s1, 52);

      const sumS = s1 + s2;
      const resS = sumS - 60;
      const sumM = m1 + m2 + 1;
      const resM = sumM - 60;
      const resH = h1 + h2 + 1;

      const correct = `$${resH}$시간 $${resM}$분 $${resS}$초`;
      const wrongs = [
        `$${h1 + h2}$시간 $${resM}$분 $${resS}$초`,
        `$${resH}$시간 $${resM - 1}$분 $${resS}$초`,
        `$${h1 + h2}$시간 $${m1 + m2}$분 $${resS}$초`,
        `$${resH}$시간 $${resM}$분 $${resS + 10}$초`,
        `$${resH + 1}$시간 $${resM}$분 $${resS}$초`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산 결과를 바르게 구한 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'vert',
            op: '+',
            row1: [h1, m1, s1],
            row2: [h2, m2, s2],
            res: ['', '', ''],
            units1: ['시간', '분', '초']
          }
        },
        choices,
        answer,
        solution: `$${s1}$초 $+ ${s2}$초 $= ${sumS}$초 $= 1$분 $${resS}$초이고, $${m1}$분 $+ ${m2}$분 $+ 1$분 $= ${sumM}$분 $= 1$시간 $${resM}$분이므로 모두 더하면 $${resH}$시간 $${resM}$분 $${resS}$초이다.`
      };
    }
  });

  // 묶음 22 (번호 29, 4단계): 받아올림이 2번 있는 시간·분·초의 덧셈 세로셈 (빈칸 ㉠, ㉡, ㉢)
  T.push({
    id: 'w31221',
    name: '받아올림이 두 번 있는 시간의 덧셈 빈칸 채우기',
    pages: [29],
    level: 4,
    gen(R) {
      const h1 = R.int(2, 6);
      const h2 = R.int(2, 5);
      const m1 = R.int(28, 46);
      const m2 = R.int(65 - m1, 52);
      const s1 = R.int(28, 48);
      const s2 = R.int(65 - s1, 54);

      const sumS = s1 + s2;
      const resS = sumS - 60;
      const sumM = m1 + m2 + 1;
      const resM = sumM - 60;
      const resH = h1 + h2 + 1;

      const correct = `㉠ $${resH}$, ㉡ $${resM}$, ㉢ $${resS}$`;
      const wrongs = [
        `㉠ $${h1 + h2}$, ㉡ $${resM}$, ㉢ $${resS}$`,
        `㉠ $${resH}$, ㉡ $${resM - 1}$, ㉢ $${resS}$`,
        `㉠ $${h1 + h2}$, ㉡ $${resM - 1}$, ㉢ $${resS}$`,
        `㉠ $${resH}$, ㉡ $${resM}$, ㉢ $${resS + 10}$`,
        `㉠ $${resH + 1}$, ㉡ $${resM}$, ㉢ $${resS}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산을 하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'vert',
            op: '+',
            row1: [h1, m1, s1],
            row2: [h2, m2, s2],
            res: ['[㉠]', '[㉡]', '[㉢]'],
            units1: ['시간', '분', '초']
          }
        },
        choices,
        answer,
        solution: `$${s1}$초 $+ ${s2}$초 $= ${sumS}$초 $= 1$분 $${resS}$초이고, $${m1}$분 $+ ${m2}$분 $+ 1$분 $= ${sumM}$분 $= 1$시간 $${resM}$분이므로 ㉠ $= ${resH}$, ㉡ $= ${resM}$, ㉢ $= ${resS}$이다.`
      };
    }
  });

  // 묶음 24 (번호 32, 33, 3단계): 그림을 보고 1분을 60초로 받아내림하여 분·초 뺄셈하기
  T.push({
    id: 'w31222',
    name: '그림을 보고 1분을 60초로 바꾸어 시간 빼기',
    pages: [32, 33],
    level: 3,
    gen(R) {
      const m1 = 2;
      const s1 = R.pick([10, 20, 30, 40]);
      const m2 = m1 - 1;
      const s2 = R.pick([20, 30, 40, 50].filter(v => v > s1));
      const convSec = 60 + s1;
      const diffSec = convSec - s2;
      const showBoxesOnStrip = R.pick([true, false]);

      const correct = `㉠ $${convSec}$, ㉡ $${convSec}$, ㉢ $${diffSec}$`;
      const wrongs = [
        `㉠ $${100 + s1}$, ㉡ $${100 + s1}$, ㉢ $${100 + s1 - s2}$`,
        `㉠ $${convSec}$, ㉡ $${convSec}$, ㉢ $${diffSec + 10}$`,
        `㉠ $${60}$, ㉡ $${60}$, ㉢ $${60 - s2}$`,
        `㉠ $${convSec}$, ㉡ $${s1}$, ㉢ $${diffSec}$`,
        `㉠ $${convSec + 10}$, ㉡ $${convSec + 10}$, ㉢ $${diffSec + 10}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeStripSubConvertw312',
          input: {
            m1,
            s1,
            m2,
            s2,
            topRightBox: true,
            midRightBox: showBoxesOnStrip,
            blanks: ['㉠', '㉡', '㉢']
          }
        },
        choices,
        answer,
        solution: `$1$분 $= 60$초이므로 $${m1}$분 $${s1}$초 $= 1$분 $${convSec}$초이다. $1$분 $${convSec}$초에서 $1$분 $${s2}$초를 빼면 $${convSec} - ${s2} = ${diffSec}$초이다.`
      };
    }
  });

  // 묶음 25 (번호 34, 2단계): 받아내림이 없는 분·초 뺄셈의 단위별 계산 원리
  T.push({
    id: 'w31223',
    name: '받아내림이 없는 분과 초의 뺄셈 원리 (2단계)',
    pages: [34],
    level: 2,
    gen(R) {
      const m1 = R.int(35, 58);
      const m2 = R.int(12, m1 - 11);
      const s1 = R.int(28, 55);
      const s2 = R.int(11, s1 - 11);
      const resM = m1 - m2;
      const resS = s1 - s2;

      const correct = `㉠ $${resM}$, ㉡ $${resS}$, ㉢ $${resS}$, ㉣ $${resM}$`;
      const wrongs = [
        `㉠ $${resM}$, ㉡ $${resS}$, ㉢ $${resM}$, ㉣ $${resS}$`,
        `㉠ $${resS}$, ㉡ $${resM}$, ㉢ $${resS}$, ㉣ $${resM}$`,
        `㉠ $${resM + 1}$, ㉡ $${resS}$, ㉢ $${resS}$, ㉣ $${resM + 1}$`,
        `㉠ $${resM}$, ㉡ $${resS + 10}$, ㉢ $${resS + 10}$, ㉣ $${resM}$`,
        `㉠ $${resM - 1}$, ㉡ $${resS}$, ㉢ $${resS}$, ㉣ $${resM - 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeVertExplainw312',
          input: {
            m1,
            s1,
            m2,
            s2,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `초 단위끼리 빼면 $${s1} - ${s2} = ${resS}$초이고, 분 단위끼리 빼면 $${m1} - ${m2} = ${resM}$분이므로 ㉠ $= ${resM}$, ㉡ $= ${resS}$, ㉢ $= ${resS}$, ㉣ $= ${resM}$이다.`
      };
    }
  });

  // 묶음 26 (번호 35, 3단계): 받아내림이 없는 분·초 뺄셈의 단위별 계산 원리 (3단계)
  T.push({
    id: 'w31224',
    name: '받아내림이 없는 분과 초의 뺄셈 원리 (3단계)',
    pages: [35],
    level: 3,
    gen(R) {
      const m1 = R.int(32, 56);
      const m2 = R.int(13, m1 - 12);
      const s1 = R.int(41, 58);
      const s2 = R.int(16, s1 - 14);
      const resM = m1 - m2;
      const resS = s1 - s2;

      const correct = `㉠ $${resM}$, ㉡ $${resS}$, ㉢ $${resS}$, ㉣ $${resM}$`;
      const wrongs = [
        `㉠ $${resM}$, ㉡ $${resS}$, ㉢ $${resM}$, ㉣ $${resS}$`,
        `㉠ $${resS}$, ㉡ $${resM}$, ㉢ $${resS}$, ㉣ $${resM}$`,
        `㉠ $${resM}$, ㉡ $${resS + 10}$, ㉢ $${resS + 10}$, ㉣ $${resM}$`,
        `㉠ $${resM + 10}$, ㉡ $${resS}$, ㉢ $${resS}$, ㉣ $${resM + 10}$`,
        `㉠ $${resM - 1}$, ㉡ $${resS - 1}$, ㉢ $${resS - 1}$, ㉣ $${resM - 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeVertExplainw312',
          input: {
            m1,
            s1,
            m2,
            s2,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `초 단위끼리 빼면 $${s1} - ${s2} = ${resS}$초이고, 분 단위끼리 빼면 $${m1} - ${m2} = ${resM}$분이므로 ㉠ $= ${resM}$, ㉡ $= ${resS}$, ㉢ $= ${resS}$, ㉣ $= ${resM}$이다.`
      };
    }
  });

  // 묶음 27 (번호 36, 3단계): 받아내림이 2번 있는 시·분·초의 뺄셈 세로셈
  T.push({
    id: 'w31225',
    name: '받아내림이 두 번 있는 시간의 뺄셈',
    pages: [36],
    level: 3,
    gen(R) {
      const h1 = R.int(5, 11);
      const h2 = R.int(1, h1 - 2);
      const m1 = R.int(11, 28);
      const m2 = R.int(m1 + 5, 48);
      const s1 = R.int(11, 28);
      const s2 = R.int(s1 + 5, 48);

      const resS = s1 + 60 - s2;
      const resM = (m1 - 1) + 60 - m2;
      const resH = h1 - 1 - h2;

      const correct = `$${resH}$시간 $${resM}$분 $${resS}$초`;
      const wrongs = [
        `$${h1 - h2}$시간 $${resM}$분 $${resS}$초`,
        `$${resH}$시간 $${m1 + 60 - m2}$분 $${resS}$초`,
        `$${h1 - h2}$시간 $${m1 + 60 - m2}$분 $${resS}$초`,
        `$${resH}$시간 $${resM}$분 $${s1 + 100 - s2}$초`,
        `$${resH + 1}$시간 $${resM - 10 > 0 ? resM - 10 : resM + 10}$분 $${resS}$초`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산 결과를 바르게 구한 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'vert',
            op: '-',
            row1: [h1, m1, s1],
            row2: [h2, m2, s2],
            res: ['', '', ''],
            units1: ['시', '분', '초']
          }
        },
        choices,
        answer,
        solution: `분에서 $1$분($= 60$초)을 받아내림하면 초는 $${s1 + 60} - ${s2} = ${resS}$초이고, 시에서 $1$시간($= 60$분)을 받아내림하면 분은 $${m1 - 1 + 60} - ${m2} = ${resM}$분, 시간은 $${h1 - 1} - ${h2} = ${resH}$시간이다.`
      };
    }
  });

  // 묶음 28 (번호 37, 4단계): 정각(몇 시간)에서 몇 시간 몇 분 몇 초 빼기
  T.push({
    id: 'w31226',
    name: '몇 시간에서 몇 시간 몇 분 몇 초 빼기',
    pages: [37],
    level: 4,
    gen(R) {
      const h1 = R.int(5, 10);
      const h2 = R.int(1, h1 - 2);
      const m2 = R.int(12, 48);
      const s2 = R.int(12, 48);

      const resS = 60 - s2;
      const resM = 59 - m2;
      const resH = h1 - 1 - h2;

      const correct = `$${resH}$시간 $${resM}$분 $${resS}$초`;
      const wrongs = [
        `$${resH}$시간 $${60 - m2}$분 $${resS}$초`,
        `$${h1 - h2}$시간 $${resM}$분 $${resS}$초`,
        `$${h1 - h2}$시간 $${60 - m2}$분 $${resS}$초`,
        `$${resH}$시간 $${resM}$분 $${100 - s2}$초`,
        `$${resH}$시간 $${m2}$분 $${s2}$초`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산 결과를 바르게 구한 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: {
            mode: 'vert',
            op: '-',
            row1: [h1, '', ''],
            row2: [h2, m2, s2],
            res: ['', '', ''],
            units1: ['시간', '', ''],
            units2: ['시간', '분', '초']
          }
        },
        choices,
        answer,
        solution: `$${h1}$시간을 $${h1 - 1}$시간 $59$분 $60$초로 바꾸어 빼면 $${resH}$시간 $${resM}$분 $${resS}$초이다.`
      };
    }
  });

  // 묶음 29 (번호 38, 39, 4단계): 시작 시각과 끝난 시각으로 걸린 시간 구하기 문장제 (받아내림 2회)
  T.push({
    id: 'w31227',
    name: '시작 시각과 도착 시각으로 걸린 시간 구하기',
    pages: [38, 39],
    level: 4,
    gen(R) {
      const h1 = R.int(6, 9);
      const h2 = R.int(h1 + 2, 12);
      const m1 = R.int(25, 52);
      const m2 = R.int(3, m1 - 6);
      const s1 = R.int(28, 54);
      const s2 = R.int(10, s1 - 6);

      const resS = s2 + 60 - s1;
      const resM = (m2 - 1) + 60 - m1;
      const resH = h2 - 1 - h1;

      const scenes = [
        `인공위성을 쏘아 올리기 위한 로켓이 $${h1}$시 $${m1}$분 $${s1}$초에 발사되었습니다. 인공위성이 지구 궤도에 들어간 시각은 $${h2}$시 $${m2}$분 $${s2}$초입니다. 인공위성이 지구 궤도에 들어가는 데 걸린 시간은 몇 시간 몇 분 몇 초인지 고르세요.`,
        `마라톤 경기가 열렸습니다. 어떤 선수가 $${h1}$시 $${m1}$분 $${s1}$초에 출발점을 출발하여 $${h2}$시 $${m2}$분 $${s2}$초에 결승점에 도착하였습니다. 이 선수가 달린 시간은 몇 시간 몇 분 몇 초인지 고르세요.`,
        `등산 대회에서 민준이가 $${h1}$시 $${m1}$분 $${s1}$초에 산 입구를 출발하여 $${h2}$시 $${m2}$분 $${s2}$초에 정상에 도착하였습니다. 민준이가 정상까지 올라가는 데 걸린 시간은 몇 시간 몇 분 몇 초인지 고르세요.`,
        `자전거 여행에서 수현이가 $${h1}$시 $${m1}$분 $${s1}$초에 출발하여 쉬지 않고 달려서 $${h2}$시 $${m2}$분 $${s2}$초에 목적지에 도착하였습니다. 수현이가 자전거를 탄 시간은 몇 시간 몇 분 몇 초인지 고르세요.`
      ];
      const question = R.pick(scenes);

      const correct = `$${resH}$시간 $${resM}$분 $${resS}$초`;
      const wrongs = [
        `$${resH}$시간 $${m2 + 60 - m1}$분 $${resS}$초`,
        `$${h2 - h1}$시간 $${resM}$분 $${resS}$초`,
        `$${h2 - h1}$시간 $${m2 + 60 - m1}$분 $${resS}$초`,
        `$${resH}$시간 $${resM}$분 $${s1 - s2}$초`,
        `$${resH + 1}$시간 $${resM}$분 $${resS}$초`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question,
        choices,
        answer,
        solution: `$${h2}$시 $${m2}$분 $${s2}$초에서 $${h1}$시 $${m1}$분 $${s1}$초를 빼면 $${resH}$시간 $${resM}$분 $${resS}$초이다.`
      };
    }
  });

  // 묶음 30 (번호 40, 4단계): 지금 시각에서 몇십몇 분 전의 시각 구하기 문장제
  T.push({
    id: 'w31228',
    name: '지금 시각과 걸린 시간으로 출발한 시각 구하기',
    pages: [40],
    level: 4,
    gen(R) {
      const namePool = ['진우', '주호', '민서', '지아', '태현', '소율', '도윤', '하은'];
      const [n1, n2] = R.sample(namePool, 2);
      const place = R.pick(['공원', '도서관', '박물관', '놀이터', '체육관']);
      const h = R.int(2, 11);
      const m = R.pick([5, 10, 15, 20]);
      const agoM = R.pick([25, 30, 35, 40, 45].filter(v => v > m));

      const resH = h - 1;
      const resM = m + 60 - agoM;

      const correct = `$${resH}$시 $${resM}$분`;
      const wrongs = [
        `$${h}$시 $${resM}$분`,
        `$${resH}$시 $${agoM - m}$분`,
        `$${h}$시 $${agoM - m}$분`,
        `$${resH}$시 $${resM + 10}$분`,
        `$${resH - 1 || 12}$시 $${resM}$분`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${n1}${H.josa(n1, '이가')} ${place}에서 ${n2}${H.josa(n2, '을를')} 기다리고 있습니다. 지금 시각이 $${h}$시 $${m}$분이고 ${n2}${H.josa(n2, '은는')} $${agoM}$분 전에 집에서 출발하였다고 합니다. ${n2}${H.josa(n2, '이가')} 집에서 출발한 시각은 몇 시 몇 분인지 고르세요.`,
        choices,
        answer,
        solution: `$${h}$시 $${m}$분에서 $${agoM}$분 전의 시각이므로 $1$시간($= 60$분)을 받아내림하여 빼면 $${resH}$시 $${m + 60}$분 $- ${agoM}$분 $= ${resH}$시 $${resM}$분이다.`
      };
    }
  });

  return {
    unit: 'w312',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w312',e)}}
