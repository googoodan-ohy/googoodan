// ---- w329
if(!CALLS['w329']){CALLS['w329']=1;try{
/**
 * drawWeightBarsCalcw329(input) : 1 kg / 100 g 막대 묶음 두 상자와 가로셈·세로셈 식을 함께 그린다.
 * input: {
 *   op: '+' | '-',
 *   aKg: number, aG: number,
 *   bKg: number, bG: number,
 *   blanks: [string, string, string, string] // [㉠, ㉡, ㉢, ㉣]
 * }
 * 예시: { op: '+', aKg: 2, aG: 400, bKg: 2, bG: 300, blanks: ['㉠', '㉡', '㉢', '㉣'] }
 */
function drawWeightBarsCalcw329(input) {
  const op = input.op === '-' ? '−' : '+';
  const aKg = Number(input.aKg) || 1;
  const aG = Number(input.aG) || 100;
  const bKg = Number(input.bKg) || 1;
  const bG = Number(input.bG) || 100;
  const bl = input.blanks || ['㉠', '㉡', '㉢', '㉣'];

  const W = 330;
  const barW = 140;
  const barH = 18;
  const gUnitW = 13;

  function drawGroup(y0, kg, g) {
    const rows = Math.max(kg, 1);
    const boxH = rows * (barH + 6) + 14;
    let s = '<rect x="14" y="' + y0 + '" width="302" height="' + boxH + '" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    for (let i = 0; i < kg; i++) {
      const by = y0 + 8 + i * (barH + 6);
      s += '<rect x="26" y="' + by + '" width="' + barW + '" height="' + barH + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>';
      for (let k = 1; k < 10; k++) {
        const lx = 26 + (barW / 10) * k;
        s += '<line x1="' + lx + '" y1="' + by + '" x2="' + lx + '" y2="' + (by + barH) + '" stroke="#176E5C" stroke-width="0.8" stroke-dasharray="2,2"/>';
      }
      s += '<text x="' + (26 + barW / 2) + '" y="' + (by + 14) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">1 kg</text>';
    }
    const gCnt = Math.round(g / 100);
    const gw = gCnt * gUnitW;
    const gx = 182;
    const gy = y0 + 8;
    s += '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + barH + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>';
    for (let k = 1; k < gCnt; k++) {
      const lx = gx + gUnitW * k;
      s += '<line x1="' + lx + '" y1="' + gy + '" x2="' + lx + '" y2="' + (gy + barH) + '" stroke="#176E5C" stroke-width="0.8" stroke-dasharray="2,2"/>';
    }
    if (gw >= 42) {
      s += '<text x="' + (gx + gw / 2) + '" y="' + (gy + 14) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + g + ' g</text>';
    } else {
      s += '<line x1="' + (gx + gw) + '" y1="' + (gy + barH / 2) + '" x2="' + (gx + gw + 14) + '" y2="' + (gy + barH / 2) + '" stroke="#ED764B" stroke-width="1.2"/>';
      s += '<text x="' + (gx + gw + 18) + '" y="' + (gy + 14) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B">' + g + ' g</text>';
    }
    return { svg: s, h: boxH };
  }

  function drawBlankBox(x, y, w, h, label) {
    let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
    s += '<text x="' + (x + w / 2) + '" y="' + (y + h - 6) + '" font-size="15" font-family="sans-serif" fill="#E2553A" font-weight="bold" text-anchor="middle">' + label + '</text>';
    return s;
  }

  let y = 10;
  const g1 = drawGroup(y, aKg, aG);
  let out = g1.svg;
  y += g1.h + 18;
  out += '<text x="' + (W / 2) + '" y="' + (y - 3) + '" font-size="18" font-family="sans-serif" fill="#1B3A5B" font-weight="bold" text-anchor="middle">' + op + '</text>';
  y += 4;
  const g2 = drawGroup(y, bKg, bG);
  out += g2.svg;
  y += g2.h + 24;

  // 가로셈
  out += '<text x="36" y="' + y + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">' + aKg + ' kg ' + aG + ' g ' + op + ' ' + bKg + ' kg ' + bG + ' g</text>';
  y += 12;
  out += '<text x="36" y="' + (y + 18) + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">=</text>';
  out += drawBlankBox(56, y, 36, 24, bl[0]);
  out += '<text x="98" y="' + (y + 18) + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">kg</text>';
  out += drawBlankBox(126, y, 48, 24, bl[1]);
  out += '<text x="180" y="' + (y + 18) + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">g</text>';
  y += 46;

  // 세로셈
  out += '<text x="130" y="' + y + '" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="end">' + aKg + '</text>';
  out += '<text x="155" y="' + y + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">kg</text>';
  out += '<text x="220" y="' + y + '" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="end">' + aG + '</text>';
  out += '<text x="235" y="' + y + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">g</text>';
  y += 24;
  out += '<text x="95" y="' + y + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">' + op + '</text>';
  out += '<text x="130" y="' + y + '" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="end">' + bKg + '</text>';
  out += '<text x="155" y="' + y + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">kg</text>';
  out += '<text x="220" y="' + y + '" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="end">' + bG + '</text>';
  out += '<text x="235" y="' + y + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">g</text>';
  y += 8;
  out += '<line x1="88" y1="' + y + '" x2="256" y2="' + y + '" stroke="#176E5C" stroke-width="1.6"/>';
  y += 8;
  out += drawBlankBox(102, y, 36, 24, bl[2]);
  out += '<text x="155" y="' + (y + 18) + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">kg</text>';
  out += drawBlankBox(182, y, 48, 24, bl[3]);
  out += '<text x="235" y="' + (y + 18) + '" font-size="16" font-family="sans-serif" fill="#1B3A5B">g</text>';
  const H = y + 36;

  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
}

/**
 * drawWeightBorrowVertw329(input) : 받아내림이 있는 kg·g 세로셈(받아내림 윗칸 2개 + 결과칸 2개)을 그린다.
 * input: {
 *   aKg: number, aG: number,
 *   bKg: number, bG: number,
 *   blanks: [string, string, string, string] // [㉠, ㉡, ㉢, ㉣]
 * }
 * 예시: { aKg: 8, aG: 450, bKg: 1, bG: 500, blanks: ['㉠', '㉡', '㉢', '㉣'] }
 */
function drawWeightBorrowVertw329(input) {
  const aKg = Number(input.aKg) || 8;
  const aG = Number(input.aG) || 450;
  const bKg = Number(input.bKg) || 1;
  const bG = Number(input.bG) || 500;
  const bl = input.blanks || ['㉠', '㉡', '㉢', '㉣'];

  const W = 280;
  const H = 160;

  function box(x, y, w, h, label) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h - 6) + '" font-size="15" font-family="sans-serif" fill="#E2553A" font-weight="bold" text-anchor="middle">' + label + '</text>';
  }

  let s = '';
  // 받아내림 상자 ㉠, ㉡
  s += box(84, 12, 34, 24, bl[0]);
  s += box(166, 12, 52, 24, bl[1]);

  // 첫째 줄 (aKg 에 빗금)
  s += '<text x="101" y="62" font-size="18" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + aKg + '</text>';
  s += '<line x1="90" y1="66" x2="112" y2="44" stroke="#E2553A" stroke-width="1.8"/>';
  s += '<text x="132" y="62" font-size="17" font-family="sans-serif" fill="#1B3A5B">kg</text>';
  s += '<text x="192" y="62" font-size="18" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + aG + '</text>';
  s += '<text x="232" y="62" font-size="17" font-family="sans-serif" fill="#1B3A5B">g</text>';

  // 둘째 줄
  s += '<text x="58" y="94" font-size="18" font-family="sans-serif" fill="#1B3A5B">−</text>';
  s += '<text x="101" y="94" font-size="18" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + bKg + '</text>';
  s += '<text x="132" y="94" font-size="17" font-family="sans-serif" fill="#1B3A5B">kg</text>';
  s += '<text x="192" y="94" font-size="18" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + bG + '</text>';
  s += '<text x="232" y="94" font-size="17" font-family="sans-serif" fill="#1B3A5B">g</text>';

  // 가로선
  s += '<line x1="48" y1="106" x2="252" y2="106" stroke="#176E5C" stroke-width="1.8"/>';

  // 결과 상자 ㉢, ㉣
  s += box(84, 118, 34, 26, bl[2]);
  s += '<text x="132" y="137" font-size="17" font-family="sans-serif" fill="#1B3A5B">kg</text>';
  s += box(166, 118, 52, 26, bl[3]);
  s += '<text x="232" y="137" font-size="17" font-family="sans-serif" fill="#1B3A5B">g</text>';

  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
}

/**
 * drawTwoDialScalesVertw329(input) : 바늘저울 2개(화살표 연결)와 아래 kg·g 세로셈을 그린다.
 * input: {
 *   maxKg: number,
 *   aKg: number, aG: number,
 *   bKg: number, bG: number,
 *   op: '+' | '-',
 *   itemLabel: string,
 *   blanks: [string, string] // [㉠, ㉡]
 * }
 * 예시: { maxKg: 5, aKg: 3, aG: 200, bKg: 1, bG: 500, op: '+', itemLabel: '소금', blanks: ['㉠', '㉡'] }
 */
function drawTwoDialScalesVertw329(input) {
  const maxKg = Number(input.maxKg) || 5;
  const aKg = Number(input.aKg) || 3;
  const aG = Number(input.aG) || 200;
  const bKg = Number(input.bKg) || 1;
  const bG = Number(input.bG) || 500;
  const op = input.op === '-' ? '−' : '+';
  const itemLabel = input.itemLabel || '소금';
  const bl = input.blanks || ['㉠', '㉡'];

  const total1 = aKg * 1000 + aG;
  const total2 = input.op === '-' ? total1 - (bKg * 1000 + bG) : total1 + (bKg * 1000 + bG);

  const W = 320;
  const H = 260;

  function drawScale(cx, cy, gramVal) {
    let s = '';
    // 접시
    s += '<path d="M ' + (cx - 44) + ' ' + (cy - 64) + ' Q ' + cx + ' ' + (cy - 52) + ' ' + (cx + 44) + ' ' + (cy - 64) + ' L ' + (cx + 34) + ' ' + (cy - 54) + ' L ' + (cx - 34) + ' ' + (cy - 54) + ' Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
    // 자루
    s += '<path d="M ' + (cx - 18) + ' ' + (cy - 62) + ' Q ' + cx + ' ' + (cy - 86) + ' ' + (cx + 18) + ' ' + (cy - 62) + ' Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>';
    s += '<text x="' + cx + '" y="' + (cy - 65) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + itemLabel + '</text>';
    // 기둥 및 받침
    s += '<rect x="' + (cx - 8) + '" y="' + (cy - 54) + '" width="16" height="10" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>';
    s += '<path d="M ' + (cx - 32) + ' ' + (cy + 36) + ' L ' + (cx + 32) + ' ' + (cy + 36) + ' L ' + (cx + 42) + ' ' + (cy + 52) + ' L ' + (cx - 42) + ' ' + (cy + 52) + ' Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
    // 원형 눈금판
    const r = 40;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.2"/>';
    for (let k = 0; k < maxKg * 10; k++) {
      const ang = (k / (maxKg * 10)) * 2 * Math.PI - Math.PI / 2;
      const isMajor = k % 10 === 0;
      const r1 = isMajor ? r - 7 : r - 4;
      const x1 = cx + r1 * Math.cos(ang);
      const y1 = cy + r1 * Math.sin(ang);
      const x2 = cx + r * Math.cos(ang);
      const y2 = cy + r * Math.sin(ang);
      s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#1B3A5B" stroke-width="' + (isMajor ? '1.4' : '0.7') + '"/>';
      if (isMajor) {
        const kgNum = k / 10;
        const tx = cx + (r - 16) * Math.cos(ang);
        const ty = cy + (r - 16) * Math.sin(ang) + 5;
        s += '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + kgNum + '</text>';
      }
    }
    // 바늘
    if (gramVal != null) {
      const pAng = (gramVal / (maxKg * 1000)) * 2 * Math.PI - Math.PI / 2;
      const px = cx + (r - 10) * Math.cos(pAng);
      const py = cy + (r - 10) * Math.sin(pAng);
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#E2553A" stroke-width="2.4" stroke-linecap="round"/>';
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#1B3A5B"/>';
    return s;
  }

  function box(x, y, w, h, label) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h - 6) + '" font-size="15" font-family="sans-serif" fill="#E2553A" font-weight="bold" text-anchor="middle">' + label + '</text>';
  }

  let s = '';
  s += drawScale(82, 92, total1);
  // 화살표
  s += '<path d="M 146 88 L 164 88 L 164 83 L 174 92 L 164 101 L 164 96 L 146 96 Z" fill="#D9F0E9" stroke="#ED764B" stroke-width="1.4"/>';
  s += drawScale(238, 92, null);

  // 세로셈
  s += '<text x="122" y="176" font-size="17" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + aKg + '</text>';
  s += '<text x="148" y="176" font-size="16" font-family="sans-serif" fill="#1B3A5B">kg</text>';
  s += '<text x="204" y="176" font-size="17" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + aG + '</text>';
  s += '<text x="238" y="176" font-size="16" font-family="sans-serif" fill="#1B3A5B">g</text>';

  s += '<text x="82" y="204" font-size="17" font-family="sans-serif" fill="#1B3A5B">' + op + '</text>';
  s += '<text x="122" y="204" font-size="17" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + bKg + '</text>';
  s += '<text x="148" y="204" font-size="16" font-family="sans-serif" fill="#1B3A5B">kg</text>';
  s += '<text x="204" y="204" font-size="17" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + bG + '</text>';
  s += '<text x="238" y="204" font-size="16" font-family="sans-serif" fill="#1B3A5B">g</text>';

  s += '<line x1="74" y1="214" x2="256" y2="214" stroke="#176E5C" stroke-width="1.7"/>';

  s += box(104, 224, 36, 24, bl[0]);
  s += '<text x="148" y="242" font-size="16" font-family="sans-serif" fill="#1B3A5B">kg</text>';
  s += box(180, 224, 48, 24, bl[1]);
  s += '<text x="238" y="242" font-size="16" font-family="sans-serif" fill="#1B3A5B">g</text>';

  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
}

const NEW_TOOLS = {
  drawWeightBarsCalcw329: drawWeightBarsCalcw329,
  drawWeightBorrowVertw329: drawWeightBorrowVertw329,
  drawTwoDialScalesVertw329: drawTwoDialScalesVertw329
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2) - 단계 3
  T.push({
    id: 'w32901',
    name: '알맞은 물건 골라 무게 문장 완성하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const gPool = [
        ['오이', 150], ['달걀', 60], ['탁구공', 3], ['지우개', 15], ['연필', 8], ['사과', 250], ['귤', 80]
      ];
      const kgPool = [
        ['텔레비전', 10], ['자전거', 12], ['수박', 5], ['책상', 20], ['쌀 한 포대', 20], ['강아지', 6]
      ];
      const tPool = [
        ['승용차', 2], ['트럭', 1], ['버스', 12], ['코끼리', 5], ['덤프트럭', 15], ['하마', 3]
      ];
      const gItem = R.pick(gPool);
      const kgItem = R.pick(kgPool);
      const tItem = R.pick(tPool);

      const order = R.shuffle([
        { name: gItem[0], w: gItem[1] + ' g' },
        { name: kgItem[0], w: kgItem[1] + ' kg' },
        { name: tItem[0], w: tItem[1] + ' t' }
      ]);

      const viewNames = R.shuffle([order[0].name, order[1].name, order[2].name]);
      const lines = [
        '<보기>  ' + viewNames.join('    '),
        '• [ ㉠ ]의 무게는 약 ' + order[0].w + '입니다.',
        '• [ ㉡ ]의 무게는 약 ' + order[1].w + '입니다.',
        '• [ ㉢ ]의 무게는 약 ' + order[2].w + '입니다.'
      ];

      const correct = '㉠ ' + order[0].name + ', ㉡ ' + order[1].name + ', ㉢ ' + order[2].name;
      const perms = [
        [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]
      ];
      const wrongs = perms.map(p => '㉠ ' + order[p[0]].name + ', ㉡ ' + order[p[1]].name + ', ㉢ ' + order[p[2]].name);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '<보기>에서 알맞은 물건을 골라 문장을 완성하려고 합니다. ㉠, ㉡, ㉢에 들어갈 물건을 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWeightBoxE106H',
          input: { mode: 'box', lines: lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '약 ' + order[0].w + '은 ' + order[0].name + ', 약 ' + order[1].w + '은 ' + order[1].name + ', 약 ' + order[2].w + '은 ' + order[2].name + '의 무게이다.'
      };
    }
  });

  // 묶음 2 (문항 3, 4) - 단계 3
  T.push({
    id: 'w32902',
    name: '무게의 단위를 잘못 사용한 문장 찾기 (3단계)',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const wrongPool = [
        { item: '책상', val: 23, wrongU: 'g', rightU: 'kg' },
        { item: '냉장고', val: 80, wrongU: 'g', rightU: 'kg' },
        { item: '텔레비전', val: 15, wrongU: 'g', rightU: 'kg' },
        { item: '공책', val: 120, wrongU: 'kg', rightU: 'g' },
        { item: '지우개', val: 20, wrongU: 'kg', rightU: 'g' },
        { item: '사과', val: 300, wrongU: 'kg', rightU: 'g' },
        { item: '자전거', val: 12, wrongU: 't', rightU: 'kg' }
      ];
      const rightPool = [
        { item: '버스', val: 15, u: 't' },
        { item: '트럭', val: 25, u: 't' },
        { item: '코끼리', val: 5, u: 't' },
        { item: '승용차', val: 2, u: 't' },
        { item: '달걀', val: 60, u: 'g' },
        { item: '가위', val: 60, u: 'g' },
        { item: '연필', val: 10, u: 'g' },
        { item: '필통', val: 180, u: 'g' },
        { item: '수박', val: 4, u: 'kg' },
        { item: '책가방', val: 3, u: 'kg' },
        { item: '강아지', val: 5, u: 'kg' },
        { item: '쌀 한 포대', val: 20, u: 'kg' }
      ];

      const w = R.pick(wrongPool);
      const rList = R.sample(rightPool, 4);
      const all = R.shuffle([
        { text: w.item + '의 무게는 약 $' + w.val + '\\text{ ' + w.wrongU + '}$입니다.', isWrong: true },
        ...rList.map(x => ({ text: x.item + '의 무게는 약 $' + x.val + '\\text{ ' + x.u + '}$입니다.', isWrong: false }))
      ]);

      const ch = H.choices(
        R,
        all.find(x => x.isWrong).text,
        all.filter(x => !x.isWrong).map(x => x.text)
      );

      return {
        question: '무게의 단위를 잘못 사용한 문장을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: w.item + '의 무게는 약 $' + w.val + '\\text{ ' + w.rightU + '}$으로 나타내는 것이 알맞다.'
      };
    }
  });

  // 묶음 3 (문항 5, 6) - 단계 2
  T.push({
    id: 'w32903',
    name: '저울을 보고 더 무거운 물건 찾기',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const pairs = [
        ['가위', '풀'], ['필통', '지우개'], ['공책', '연필'], ['사과', '귤'],
        ['배', '자두', '배', '귤'], ['책', '공책'], ['신발', '안경'], ['도시락', '클립'],
        ['물병', '종이컵', '물병', '연필'], ['감자', '동전'], ['고구마', '바둑돌']
      ];
      const validPairs = [
        ['가위', '풀'], ['필통', '지우개'], ['공책', '연필'], ['사과', '귤'],
        ['배', '귤'], ['책', '공책'], ['신발', '지우개'], ['수박', '사과'], ['필통', '연필']
      ];
      const pair = R.pick(validPairs);
      const heavy = pair[0];
      const light = pair[1];
      const heavyLeft = R.int(0, 1) === 0;
      const askHeavy = R.int(0, 1) === 0;

      const leftItem = heavyLeft ? heavy : light;
      const rightItem = heavyLeft ? light : heavy;
      const tilt = heavyLeft ? -1 : 1;

      const target = askHeavy ? heavy : light;
      const other = askHeavy ? light : heavy;

      const ch = H.choices(R, target, [
        other,
        '두 물건의 무게가 같습니다',
        '저울만으로는 알 수 없습니다',
        '위쪽으로 올라간 물건'
      ]);

      return {
        question: '저울을 사용하여 ' + leftItem + H.josa(leftItem, '과와') + ' ' + rightItem + '의 무게를 비교하고 있습니다. 더 ' + (askHeavy ? '무거운' : '가벼운') + ' 물건을 고르세요.',
        figure: {
          tool: 'drawScaleE106H',
          input: {
            mode: 'balance',
            style: 'beam',
            scales: [{
              tilt: tilt,
              left: { items: [{ kind: leftItem }], label: leftItem },
              right: { items: [{ kind: rightItem }], label: rightItem }
            }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '저울이 ' + heavy + ' 쪽으로 기울어졌으므로 ' + heavy + H.josa(heavy, '이가') + ' 더 무겁고 ' + light + H.josa(light, '이가') + ' 더 가볍다.'
      };
    }
  });

  // 묶음 4 (문항 7, 8) - 단계 3
  T.push({
    id: 'w32904',
    name: '기준 물체(동전·바둑돌) 개수로 두 물건의 무게 비교하기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const itemPairs = [
        ['책', '공책'], ['지우개', '풀'], ['사과', '귤'], ['수첩', '지우개'],
        ['공책', '연필'], ['필통', '가위'], ['배', '바나나'], ['필통', '풀']
      ];
      const pair = R.pick(itemPairs);
      const unitName = R.pick(['$100$원짜리 동전', '바둑돌', '공깃돌']);
      const c1 = R.int(9, 24);
      let c2 = R.int(9, 24);
      while (c2 === c1) c2 = R.int(9, 24);

      const askHeavy = R.int(0, 1) === 0;
      const heavyItem = c1 > c2 ? pair[0] : pair[1];
      const lightItem = c1 > c2 ? pair[1] : pair[0];
      const target = askHeavy ? heavyItem : lightItem;
      const other = askHeavy ? lightItem : heavyItem;

      const ch = H.choices(R, target, [
        other,
        '두 물건의 무게가 같습니다',
        '비교할 수 없습니다',
        (askHeavy ? '개수가 더 적은 ' : '개수가 더 많은 ') + other
      ]);

      return {
        question: '양팔저울과 ' + unitName + '을 사용하여 ' + pair[0] + H.josa(pair[0], '과와') + ' ' + pair[1] + '의 무게를 비교했습니다. 두 물건 중에서 더 ' + (askHeavy ? '무거운' : '가벼운') + ' 것을 고르세요.',
        figure: {
          tool: 'drawScaleE106H',
          input: {
            mode: 'balance',
            style: 'beam',
            scales: [
              {
                tilt: 0,
                left: { items: [{ kind: pair[0] }], label: pair[0] },
                right: { coins: c1, label: c1 + '개' }
              },
              {
                tilt: 0,
                left: { items: [{ kind: pair[1] }], label: pair[1] },
                right: { coins: c2, label: c2 + '개' }
              }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: pair[0] + H.josa(pair[0], '은는') + ' ' + c1 + '개, ' + pair[1] + H.josa(pair[1], '은는') + ' ' + c2 + '개와 무게가 같으므로 ' + target + H.josa(target, '이가') + ' 더 ' + (askHeavy ? '무겁다.' : '가볍다.')
      };
    }
  });

  // 묶음 5 (문항 9, 10) - 단계 4
  T.push({
    id: 'w32905',
    name: '어느 물건이 동전 몇 개만큼 더 무거운지 구하기',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const pairs = [
        ['수첩', '필통'], ['가위', '풀'], ['공책', '지우개'], ['사과', '귤'],
        ['물병', '유리컵'], ['책', '수첩'], ['파인애플', '바나나']
      ];
      const pair = R.pick(pairs);
      const c1 = R.int(8, 28);
      let c2 = R.int(6, 26);
      while (c1 === c2) c2 = R.int(6, 26);

      const heavy = c1 > c2 ? pair[0] : pair[1];
      const light = c1 > c2 ? pair[1] : pair[0];
      const diff = Math.abs(c1 - c2);
      const sum = c1 + c2;
      const bigC = Math.max(c1, c2);
      const smallC = Math.min(c1, c2);

      const correct = heavy + H.josa(heavy, '이가') + ' 동전 $' + diff + '$개만큼 더 무겁습니다.';
      const wrongs = [
        heavy + H.josa(heavy, '이가') + ' 동전 $' + bigC + '$개만큼 더 무겁습니다.',
        heavy + H.josa(heavy, '이가') + ' 동전 $' + smallC + '$개만큼 더 무겁습니다.',
        light + H.josa(light, '이가') + ' 동전 $' + diff + '$개만큼 더 무겁습니다.',
        light + H.josa(light, '이가') + ' 동전 $' + smallC + '$개만큼 더 무겁습니다.',
        heavy + H.josa(heavy, '이가') + ' 동전 $' + sum + '$개만큼 더 무겁습니다.'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '양팔저울과 $100$원짜리 동전을 사용하여 ' + pair[0] + H.josa(pair[0], '과와') + ' ' + pair[1] + '의 무게를 재었더니 그림과 같았습니다. 두 물건 중에서 어느 것이 $100$원짜리 동전 몇 개만큼 더 무거운지 바르게 설명한 것을 고르세요.',
        figure: {
          tool: 'drawScaleE106H',
          input: {
            mode: 'balance',
            style: 'beam',
            scales: [
              {
                tilt: 0,
                left: { items: [{ kind: pair[0] }], label: pair[0] },
                right: { coins: c1, label: c1 + '개' }
              },
              {
                tilt: 0,
                left: { items: [{ kind: pair[1] }], label: pair[1] },
                right: { coins: c2, label: c2 + '개' }
              }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + bigC + '-' + smallC + '=' + diff + '$(개)이므로 ' + heavy + H.josa(heavy, '이가') + ' 동전 $' + diff + '$개만큼 더 무겁다.'
      };
    }
  });

  // 묶음 6 (문항 11, 12) - 단계 4
  T.push({
    id: 'w32906',
    name: '단위가 다른 두 무게가 몇 배인지 구하기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      const name = R.pick(['동건', '수연', '민준', '서연', '지호', '하은', '도윤']);
      const who = name + (H.josa(name, '은는') === '은' ? '이' : '');

      if (mode === 0) {
        const pr = R.pick([[25, 5], [30, 6], [30, 3], [40, 2], [40, 6], [25, 10], [40, 10], [30, 12], [30, 15], [25, 20], [40, 4], [50, 6], [25, 4], [32, 8], [35, 7], [45, 9]]);
        const w = pr[0], t = pr[1], r = t * 1000 / w;
        const vehicle = R.pick(['덤프트럭', '대형 트럭', '기차 칸', '불도저']);
        return {
          question: who + '의 몸무게는 약 $' + w + '\\text{ kg}$이고, ' + vehicle + '의 무게는 약 $' + t + '\\text{ t}$입니다. ' + vehicle + '의 무게는 ' + who + '의 몸무게의 몇 배쯤인지 수를 쓰세요.',
          answer: r,
          solution: '$1\\text{ t}=1000\\text{ kg}$이므로 $' + t + '\\text{ t}=' + (t * 1000) + '\\text{ kg}$이다. $' + w + '\\times ' + r + '=' + (t * 1000) + '$이므로 $' + r + '$배쯤이다.'
        };
      } else {
        const it = R.pick([['딸기', [20, 25]], ['달걀', [50, 60]], ['귤', [80, 100]], ['사과', [200, 250, 300]], ['과자 한 봉지', [50, 100]]]);
        const g = R.pick(it[1]);
        const w = R.pick([24, 30, 36, 40, 45, 50].filter(v => (v * 1000) % g === 0));
        const r = w * 1000 / g;
        return {
          question: it[0] + '의 무게는 약 $' + g + '\\text{ g}$이고, ' + who + '의 몸무게는 약 $' + w + '\\text{ kg}$입니다. ' + who + '의 몸무게는 ' + it[0] + '의 무게의 몇 배쯤인지 수를 쓰세요.',
          answer: r,
          solution: '$1\\text{ kg}=1000\\text{ g}$이므로 $' + w + '\\text{ kg}=' + (w * 1000) + '\\text{ g}$이다. $' + g + '\\times ' + r + '=' + (w * 1000) + '$이므로 $' + r + '$배쯤이다.'
        };
      }
    }
  });

  // 묶음 7 (문항 13, 14) - 단계 2
  T.push({
    id: 'w32907',
    name: '같은 무게(kg과 g) 알맞게 짝 짓기',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const kg = R.int(1, 9);
      const d = R.int(1, 9);
      const patterns = [
        { text: kg + ' kg ' + (d * 100) + ' g', g: kg * 1000 + d * 100 },
        { text: kg + ' kg ' + (d * 10) + ' g', g: kg * 1000 + d * 10 },
        { text: kg + ' kg ' + d + ' g', g: kg * 1000 + d },
        { text: kg + ' kg', g: kg * 1000 }
      ];
      const picked = R.sample(patterns, 2);
      const a = picked[0];
      const b = picked[1];

      const lines = [
        '㉠ ' + a.text + ' = [ ㉠ ] g',
        '㉡ ' + b.text + ' = [ ㉡ ] g'
      ];

      const correct = '㉠ $' + a.g + '$, ㉡ $' + b.g + '$';
      const candG = [
        kg * 1000 + d * 100,
        kg * 1000 + d * 10,
        kg * 1000 + d,
        kg * 1000,
        kg * 100 + d * 10
      ];
      const wrongs = [];
      for (const x of candG) {
        for (const y of candG) {
          if (x !== y && (x !== a.g || y !== b.g)) {
            wrongs.push('㉠ $' + x + '$, ㉡ $' + y + '$');
          }
        }
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '같은 무게끼리 바르게 짝 지어 ㉠, ㉡에 알맞은 수를 차례로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawWeightBoxE106H',
          input: { mode: 'box', lines: lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1\\text{ kg}=1000\\text{ g}$이므로 ' + a.text + '$=' + a.g + '\\text{ g}$, ' + b.text + '$=' + b.g + '\\text{ g}$이다.'
      };
    }
  });

  // 묶음 8 (문항 15, 16) - 단계 3
  T.push({
    id: 'w32908',
    name: '단위 사이의 관계가 옳은 것 또는 옳지 않은 것 찾기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const findTrue = R.int(0, 1) === 0;
      const k1 = R.int(2, 9), g1 = R.int(1, 9) * 100;
      const k2 = R.int(2, 9), g2 = R.int(1, 9) * 10;
      const k3 = R.int(2, 9), g3 = R.int(11, 99) * 10;
      const k4 = R.int(12, 29), g4 = R.int(1, 9) * 100;
      const k5 = R.int(2, 9);

      const trueList = [
        '$' + k1 + '\\text{ kg } ' + g1 + '\\text{ g} = ' + (k1 * 1000 + g1) + '\\text{ g}$',
        '$' + k2 + '\\text{ kg } ' + g2 + '\\text{ g} = ' + (k2 * 1000 + g2) + '\\text{ g}$',
        '$' + (k3 * 1000 + g3) + '\\text{ g} = ' + k3 + '\\text{ kg } ' + g3 + '\\text{ g}$',
        '$' + (k5 * 1000) + '\\text{ g} = ' + k5 + '\\text{ kg}$',
        '$' + (k1 * 1000 + g1) + '\\text{ mL} = ' + k1 + '\\text{ L } ' + g1 + '\\text{ mL}$'
      ];

      const falseList = [
        '$' + k4 + '\\text{ kg } ' + g4 + '\\text{ g} = ' + (k4 * 100 + g4) + '\\text{ g}$',
        '$' + k1 + '\\text{ kg } ' + g1 + '\\text{ g} = ' + (k1 * 1000 + g1 / 10) + '\\text{ g}$',
        '$' + k2 + '\\text{ kg } ' + g2 + '\\text{ g} = ' + (k2 * 1000 + g2 * 10) + '\\text{ g}$',
        '$' + (k3 * 1000 + g2) + '\\text{ mL} = ' + k3 + '\\text{ L } ' + (g2 * 10) + '\\text{ mL}$',
        '$' + k5 + '\\text{ L } ' + g1 + '\\text{ mL} = ' + (k5 * 100 + g1) + '\\text{ mL}$'
      ];

      if (findTrue) {
        const correct = R.pick(trueList);
        const ch = H.choices(R, correct, falseList);
        return {
          question: '단위 사이의 관계를 바르게 나타낸 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$1\\text{ kg}=1000\\text{ g}$, $1\\text{ L}=1000\\text{ mL}$ 관계를 이용하여 바르게 바꾼 것은 ' + correct + '이다.'
        };
      } else {
        const correct = falseList[0];
        const ch = H.choices(R, correct, trueList);
        return {
          question: '다음 중 옳지 않은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + k4 + '\\text{ kg } ' + g4 + '\\text{ g} = ' + (k4 * 1000 + g4) + '\\text{ g}$이므로 옳지 않다.'
        };
      }
    }
  });

  // 묶음 9, 22 (문항 17, 18, 41, 42) - 단계 3
  T.push({
    id: 'w32909',
    name: '두 사람이나 물건의 무게를 비교하여 더 무거운 쪽 찾기',
    pages: [17, 18, 41, 42],
    level: 3,
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const names = R.sample(['영주', '지민', '민수', '서연', '하준', '수아'], 2);
        const kg = R.int(25, 38);
        const d = R.int(1, 9);
        const w1 = kg * 1000 + d * 100;
        const w2Kg = kg;
        const w2G = d * 10;
        const swap = R.int(0, 1) === 0;
        const p1 = names[0], p2 = names[1];
        const heavy = swap ? p2 : p1;
        const light = swap ? p1 : p2;
        const qText = swap
          ? p1 + (H.josa(p1, '은는') === '은' ? '이' : '') + '의 몸무게는 $' + w2Kg + '\\text{ kg } ' + w2G + '\\text{ g}$이고, ' + p2 + (H.josa(p2, '은는') === '은' ? '이' : '') + '의 몸무게는 $' + w1 + '\\text{ g}$입니다. 두 사람 중에서 더 무거운 사람을 고르세요.'
          : p1 + (H.josa(p1, '은는') === '은' ? '이' : '') + '의 몸무게는 $' + w1 + '\\text{ g}$이고, ' + p2 + (H.josa(p2, '은는') === '은' ? '이' : '') + '의 몸무게는 $' + w2Kg + '\\text{ kg } ' + w2G + '\\text{ g}$입니다. 두 사람 중에서 더 무거운 사람을 고르세요.';

        const ch = H.choices(R, heavy, [
          light,
          '두 사람의 몸무게가 같습니다',
          '단위가 달라 비교할 수 없습니다',
          '$' + w2Kg + '\\text{ kg } ' + w2G + '\\text{ g}$인 사람'
        ]);
        return {
          question: qText,
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + w1 + '\\text{ g} = ' + kg + '\\text{ kg } ' + (d * 100) + '\\text{ g}$이므로 $' + w2Kg + '\\text{ kg } ' + w2G + '\\text{ g}$보다 더 무겁다. 따라서 ' + heavy + (H.josa(heavy, '은는') === '은' ? '이' : '') + '가 더 무겁다.'
        };
      } else if (mode === 1) {
        const names = R.sample(['하늘', '은진', '도윤', '지우', '시우', '예은'], 2);
        const p1 = names[0], p2 = names[1];
        const kg = R.int(22, 34);
        const g1 = R.int(1, 4) * 100;
        const gAdd = R.int(1, 4) * 100;
        let g2 = R.int(1, 9) * 100;
        while (g2 === gAdd) g2 = R.int(1, 9) * 100;
        const p1TotalG = gAdd;
        const heavy = p1TotalG > g2 ? p1 : p2;
        const light = p1TotalG > g2 ? p2 : p1;

        const ch = H.choices(R, heavy, [
          light,
          '두 사람의 몸무게가 같습니다',
          '비교할 수 없습니다',
          '몸무게가 $' + kg + '\\text{ kg } ' + Math.min(p1TotalG, g2) + '\\text{ g}$인 사람'
        ]);
        return {
          question: p1 + (H.josa(p1, '은는') === '은' ? '이' : '') + '의 몸무게는 $' + kg + '\\text{ kg}$보다 $' + gAdd + '\\text{ g}$ 더 무겁고, ' + p2 + (H.josa(p2, '은는') === '은' ? '이' : '') + '의 몸무게는 $' + kg + '\\text{ kg } ' + g2 + '\\text{ g}$입니다. 두 사람 중에서 더 무거운 사람을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: p1 + (H.josa(p1, '은는') === '은' ? '이' : '') + '의 몸무게는 $' + kg + '\\text{ kg } ' + gAdd + '\\text{ g}$이고 ' + p2 + (H.josa(p2, '은는') === '은' ? '이' : '') + '의 몸무게는 $' + kg + '\\text{ kg } ' + g2 + '\\text{ g}$이므로, 몸무게를 비교하면 ' + (gAdd > g2 ? p1 : p2) + (H.josa(gAdd > g2 ? p1 : p2, '은는') === '은' ? '이' : '') + '가 더 무겁다.'
        };
      } else {
        const items = R.pick([
          ['곰인형', '로봇'], ['사전', '노트북'], ['책가방', '공구상자'], ['수박', '호박']
        ]);
        const kg1 = R.int(1, 3);
        const g1 = R.int(5, 9) * 100 + R.int(1, 9) * 10;
        const kg2 = kg1 + 1;
        const g2 = R.int(1, 8) * 100 + R.int(1, 9) * 10;
        const w1 = kg1 * 1000 + g1;

        const ch = H.choices(R, items[1], [
          items[0],
          '두 물건의 무게가 같습니다',
          '비교할 수 없습니다',
          '더 무거운 물건은 없습니다'
        ]);
        return {
          question: items[0] + '의 무게는 $' + w1 + '\\text{ g}$이고 ' + items[1] + '의 무게는 $' + kg2 + '\\text{ kg } ' + g2 + '\\text{ g}$입니다. ' + items[0] + H.josa(items[0], '과와') + ' ' + items[1] + ' 중에서 더 무거운 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + w1 + '\\text{ g} = ' + kg1 + '\\text{ kg } ' + g1 + '\\text{ g}$이므로 $' + kg2 + '\\text{ kg } ' + g2 + '\\text{ g}$인 ' + items[1] + H.josa(items[1], '이가') + ' 더 무겁다.'
        };
      }
    }
  });

  // 묶음 10 (문항 19, 20) - 단계 2
  T.push({
    id: 'w32910',
    name: '주어진 무게 단위(t, kg, g)를 사용하기에 알맞은 것 고르기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const unitType = R.pick(['t', 'kg', 'g']);
      const tItems = ['코끼리의 무게', '덤프트럭의 무게', '버스의 무게', '공룡의 무게', '고래의 무게', '기차의 무게'];
      const kgItems = ['사자의 무게', '친구의 몸무게', '쌀 한 포대의 무게', '책상의 무게', '자전거의 무게', '수박의 무게'];
      const gItems = ['공깃돌의 무게', '손거울의 무게', '배드민턴 셔틀콕', '탁구채의 무게', '지우개의 무게', '연필의 무게'];

      let correct, wrongs;
      if (unitType === 't') {
        correct = R.pick(tItems);
        wrongs = R.sample([...kgItems, ...gItems], 5);
      } else if (unitType === 'kg') {
        correct = R.pick(kgItems);
        wrongs = R.sample([...tItems, ...gItems], 5);
      } else {
        correct = R.pick(gItems);
        wrongs = R.sample([...tItems, ...kgItems], 5);
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 $\\text{' + unitType + '}$ 단위를 사용하여 무게를 나타내기에 가장 알맞은 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: correct + H.josa(correct, '은는') + ' $\\text{' + unitType + '}$ 단위로 나타내는 것이 알맞다.'
      };
    }
  });

  // 묶음 11 (문항 21) - 단계 3
  T.push({
    id: 'w32911',
    name: '무게가 1 t보다 무거운 것 하나 찾기',
    pages: [21],
    level: 3,
    gen(R) {
      const heavyList = ['버스 1대', '덤프트럭 1대', '코끼리 1마리', '승용차 1대', '소방차 1대', '기차 1대'];
      const lightList = ['의자 1개', '자전거 2대', '냉장고 1대', '책상 1개', '세탁기 1대', '텔레비전 1대', '선풍기 2대', '강아지 1마리'];

      const heavy = R.pick(heavyList);
      const lights = R.sample(lightList, 3);
      const labels = ['가', '나', '다', '라'];
      const items = R.shuffle([heavy, ...lights]);
      const ansIdx = items.indexOf(heavy);
      const ansLabel = labels[ansIdx];

      const lines = [
        '가. ' + items[0] + '      나. ' + items[1],
        '다. ' + items[2] + '      라. ' + items[3]
      ];

      const ch = H.choices(R, ansLabel, [
        ...labels.filter(l => l !== ansLabel),
        '가, 나'
      ]);

      return {
        question: '무게가 $1\\text{ t}$보다 무거운 것을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawWeightBoxE106H',
          input: { mode: 'box', lines: lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: heavy + '의 무게는 $1\\text{ t}$($1000\\text{ kg}$)보다 무겁다.'
      };
    }
  });

  // 묶음 12 (문항 22) - 단계 4
  T.push({
    id: 'w32912',
    name: '무게가 1 t보다 무거운 것 모두 찾기',
    pages: [22],
    level: 4,
    gen(R) {
      const heavyList = ['탱크 1대', '트럭 1대', '버스 1대', '코끼리 1마리', '소방차 1대', '덤프트럭 1대'];
      const lightList = ['전기레인지 1대', '백과사전 1권', '선풍기 1대', '자전거 1대', '컴퓨터 1대', '책상 1개'];

      const heavies = R.sample(heavyList, 2);
      const lights = R.sample(lightList, 2);
      const labels = ['가', '나', '다', '라'];

      const tagged = R.shuffle([
        { text: heavies[0], h: true },
        { text: heavies[1], h: true },
        { text: lights[0], h: false },
        { text: lights[1], h: false }
      ]);

      const ansLabels = [];
      for (let i = 0; i < 4; i++) {
        if (tagged[i].h) ansLabels.push(labels[i]);
      }
      const correct = ansLabels.join(', ');
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correct);

      const lines = [
        '가. ' + tagged[0].text + '      나. ' + tagged[1].text,
        '다. ' + tagged[2].text + '      라. ' + tagged[3].text
      ];

      const ch = H.choices(R, correct, wrongs);

      return {
        question: '무게가 $1\\text{ t}$보다 무거운 것을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWeightBoxE106H',
          input: { mode: 'box', lines: lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: heavies[0] + H.josa(heavies[0], '과와') + ' ' + heavies[1] + '의 무게는 $1\\text{ t}$보다 무겁다.'
      };
    }
  });

  // 묶음 13 (문항 23, 24, 25, 26) - 단계 2
  T.push({
    id: 'w32913',
    name: '물건의 무게를 재는 데 알맞은 단위(kg, g) 고르기',
    pages: [23, 24, 25, 26],
    level: 2,
    gen(R) {
      const kgPool = ['몸무게', '책상', '텔레비전', '자전거', '수박', '쌀 한 포대', '세탁기'];
      const gPool = ['수학익힘책', '음료수 캔 1개', '공책 한 권', '지우개', '연필', '동전 1개', '클립 1개'];

      const pattern = R.pick([
        [true, false],
        [false, true],
        [true, true],
        [false, false]
      ]);

      const item1 = pattern[0] ? R.pick(kgPool) : R.pick(gPool);
      let item2 = pattern[1] ? R.pick(kgPool) : R.pick(gPool);
      while (item2 === item1) item2 = pattern[1] ? R.pick(kgPool) : R.pick(gPool);

      const u1 = pattern[0] ? 'kg' : 'g';
      const u2 = pattern[1] ? 'kg' : 'g';

      const lines = [
        '• ' + item1 + '  ( [ ㉠ ] )',
        '• ' + item2 + '  ( [ ㉡ ] )'
      ];

      const correct = '㉠ $\\text{' + u1 + '}$, ㉡ $\\text{' + u2 + '}$';
      const cand = [
        '㉠ $\\text{kg}$, ㉡ $\\text{g}$',
        '㉠ $\\text{g}$, ㉡ $\\text{kg}$',
        '㉠ $\\text{kg}$, ㉡ $\\text{kg}$',
        '㉠ $\\text{g}$, ㉡ $\\text{g}$',
        '㉠ $\\text{t}$, ㉡ $\\text{kg}$'
      ].filter(x => x !== correct);

      const ch = H.choices(R, correct, cand);

      return {
        question: '물건의 무게를 재는 데 $\\text{kg}$과 $\\text{g}$ 중에서 더 알맞은 단위를 골라 ㉠, ㉡에 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWeightBoxE106H',
          input: { mode: 'box', lines: lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: item1 + H.josa(item1, '은는') + ' $\\text{' + u1 + '}$, ' + item2 + H.josa(item2, '은는') + ' $\\text{' + u2 + '}$ 단위를 사용하여 재는 것이 알맞다.'
      };
    }
  });

  // 묶음 14 (문항 27, 28) - 단계 2
  T.push({
    id: 'w32914',
    name: '무게의 단위를 잘못 사용한 문장 찾기 (2단계)',
    pages: [27, 28],
    level: 2,
    gen(R) {
      const wrongPool = [
        { item: '책상', val: 23, wrongU: 'g', rightU: 'kg' },
        { item: '공책', val: 50, wrongU: 'kg', rightU: 'g' },
        { item: '연필', val: 8, wrongU: 'kg', rightU: 'g' },
        { item: '자전거', val: 14, wrongU: 'g', rightU: 'kg' },
        { item: '지우개', val: 15, wrongU: 't', rightU: 'g' },
        { item: '사과', val: 250, wrongU: 'kg', rightU: 'g' }
      ];
      const rightPool = [
        { item: '코끼리', val: 6, u: 't' },
        { item: '버스', val: 15, u: 't' },
        { item: '텔레비전', val: 25, u: 'kg' },
        { item: '달걀', val: 60, u: 'g' }
      ];

      const w = R.pick(wrongPool);
      const r2 = R.sample(rightPool, 2);
      const labels = ['가', '나', '다'];
      const arr = R.shuffle([
        { text: w.item + '의 무게는 약 ' + w.val + ' ' + w.wrongU + '입니다.', isWrong: true },
        { text: r2[0].item + '의 무게는 약 ' + r2[0].val + ' ' + r2[0].u + '입니다.', isWrong: false },
        { text: r2[1].item + '의 무게는 약 ' + r2[1].val + ' ' + r2[1].u + '입니다.', isWrong: false }
      ]);

      const ansIdx = arr.findIndex(x => x.isWrong);
      const ansLabel = labels[ansIdx];

      const lines = [
        '가. ' + arr[0].text,
        '나. ' + arr[1].text,
        '다. ' + arr[2].text
      ];

      const ch = H.choices(R, ansLabel, [
        ...labels.filter(l => l !== ansLabel),
        '가, 나',
        '나, 다'
      ]);

      return {
        question: '단위를 잘못 사용한 문장을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawWeightBoxE106H',
          input: { mode: 'box', lines: lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: w.item + '의 무게는 약 $' + w.val + '\\text{ ' + w.rightU + '}$이다.'
      };
    }
  });

  // 묶음 15 (문항 29, 30) - 단계 3
  T.push({
    id: 'w32915',
    name: '막대 그림을 보고 무게의 덧셈하기 (받아올림 없음)',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const aKg = R.int(1, 3);
      const bKg = R.int(1, 3);
      const aH = R.int(1, 6);
      const bH = R.int(1, 9 - aH);
      const aG = aH * 100;
      const bG = bH * 100;
      const resKg = aKg + bKg;
      const resG = aG + bG;

      const fmt = (k1, g1, k2, g2) => '㉠ $' + k1 + '$, ㉡ $' + g1 + '$, ㉢ $' + k2 + '$, ㉣ $' + g2 + '$';
      const correct = fmt(resKg, resG, resKg, resG);
      const wrongs = [
        fmt(resKg + 1, resG, resKg + 1, resG),
        fmt(resKg, resG + 100, resKg, resG + 100),
        fmt(resKg, resG - 100, resKg, resG - 100),
        fmt(resKg - 1 > 0 ? resKg - 1 : resKg + 2, resG, resKg - 1 > 0 ? resKg - 1 : resKg + 2, resG),
        fmt(resKg, aG, resKg, bG)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWeightBarsCalcw329',
          input: {
            op: '+',
            aKg: aKg,
            aG: aG,
            bKg: bKg,
            bG: bG,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aKg + '\\text{ kg } ' + aG + '\\text{ g} + ' + bKg + '\\text{ kg } ' + bG + '\\text{ g} = ' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$이다.'
      };
    }
  });

  // 묶음 16 (문항 31, 32) - 단계 3
  T.push({
    id: 'w32916',
    name: '막대 그림을 보고 무게의 뺄셈하기 (받아내림 없음)',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const aKg = R.int(2, 4);
      const bKg = R.int(1, aKg - 1);
      const aH = R.int(3, 9);
      const bH = R.int(1, aH - 1);
      const aG = aH * 100;
      const bG = bH * 100;
      const resKg = aKg - bKg;
      const resG = aG - bG;

      const fmt = (k1, g1, k2, g2) => '㉠ $' + k1 + '$, ㉡ $' + g1 + '$, ㉢ $' + k2 + '$, ㉣ $' + g2 + '$';
      const correct = fmt(resKg, resG, resKg, resG);
      const wrongs = [
        fmt(resKg + 1, resG, resKg + 1, resG),
        fmt(resKg, resG + 100, resKg, resG + 100),
        fmt(aKg + bKg, aG + bG, aKg + bKg, aG + bG),
        fmt(resKg, resG + 200, resKg, resG + 200),
        fmt(resKg + 1, resG + 100, resKg + 1, resG + 100)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWeightBarsCalcw329',
          input: {
            op: '-',
            aKg: aKg,
            aG: aG,
            bKg: bKg,
            bG: bG,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aKg + '\\text{ kg } ' + aG + '\\text{ g} - ' + bKg + '\\text{ kg } ' + bG + '\\text{ g} = ' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$이다.'
      };
    }
  });

  // 묶음 17, 18 (문항 33, 34) - 단계 3
  T.push({
    id: 'w32917',
    name: '받아올림이 있는 무게의 덧셈 세로셈',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const aKg = R.int(2, 9);
      const bKg = R.int(1, 9);
      const aH = R.int(4, 9);
      const bH = R.int(11 - aH, 9);
      const aG = aH * 100;
      const bG = bH * 100;
      const resKg = aKg + bKg + 1;
      const resG = aG + bG - 1000;

      const fmt = (c, k, g) => '㉠ $' + c + '$, ㉡ $' + k + '$, ㉢ $' + g + '$';
      const correct = fmt(1, resKg, resG);
      const wrongs = [
        fmt(1, aKg + bKg, resG),
        fmt(1, resKg, aG + bG),
        fmt(2, resKg + 1, resG),
        fmt(1, resKg + 1, resG + 100),
        fmt(1, aKg + bKg, aG + bG)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWeightBoxE106H',
          input: {
            mode: 'vert',
            items: [{
              op: '+',
              aKg: aKg,
              aG: aG,
              bKg: bKg,
              bG: bG,
              carry: '[㉠]',
              resKg: '[㉡]',
              resG: '[㉢]'
            }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aG + '\\text{ g}+' + bG + '\\text{ g}=' + (aG + bG) + '\\text{ g}=1\\text{ kg } ' + resG + '\\text{ g}$이므로 $1\\text{ kg}$을 받아올림하면 $' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$이다.'
      };
    }
  });

  // 묶음 19 (문항 35) - 단계 3
  T.push({
    id: 'w32918',
    name: '받아내림이 있는 두 자리 수 kg의 무게 뺄셈 세로셈',
    pages: [35],
    level: 3,
    gen(R) {
      const aKg = R.int(21, 48);
      const bKg = R.int(11, aKg - 3);
      const aG = R.int(11, 49) * 10;
      const bG = R.int(51, 98) * 10;
      const resKg = aKg - 1 - bKg;
      const resG = aG + 1000 - bG;

      const fmt = (k, g) => '㉠ $' + k + '$, ㉡ $' + g + '$';
      const correct = fmt(resKg, resG);
      const wrongs = [
        fmt(resKg + 1, resG),
        fmt(resKg, bG - aG),
        fmt(resKg + 1, bG - aG),
        fmt(resKg - 1, resG + 100),
        fmt(resKg, resG + 100)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '무게의 뺄셈을 하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWeightCalcE107H',
          input: {
            mode: 'vertical',
            op: '-',
            aKg: aKg,
            aG: aG,
            bKg: bKg,
            bG: bG,
            resKg: '[㉠]',
            resG: '[㉡]'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1\\text{ kg}$을 $1000\\text{ g}$으로 받아내림하여 계산하면 $' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$이다.'
      };
    }
  });

  // 묶음 20 (문항 36) - 단계 3
  T.push({
    id: 'w32919',
    name: '받아내림 과정을 나타낸 무게의 뺄셈 세로셈',
    pages: [36],
    level: 3,
    gen(R) {
      const aKg = R.int(4, 9);
      const bKg = R.int(1, aKg - 2);
      const aG = R.int(10, 49) * 10;
      const bG = R.int(50, 95) * 10;
      const topKg = aKg - 1;
      const resKg = topKg - bKg;
      const resG = 1000 + aG - bG;

      const fmt = (p1, p2, p3, p4) => '㉠ $' + p1 + '$, ㉡ $' + p2 + '$, ㉢ $' + p3 + '$, ㉣ $' + p4 + '$';
      const correct = fmt(topKg, 1000, resKg, resG);
      const wrongs = [
        fmt(topKg, 100, resKg, resG),
        fmt(aKg, 1000, resKg + 1, resG),
        fmt(topKg, 1000, resKg + 1, resG),
        fmt(topKg, 1000, resKg, bG - aG),
        fmt(topKg - 1, 1000, resKg - 1, resG)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '세로셈에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWeightBorrowVertw329',
          input: {
            aKg: aKg,
            aG: aG,
            bKg: bKg,
            bG: bG,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aKg + '\\text{ kg}$에서 $1\\text{ kg}$을 받아내림하면 ㉠은 $' + topKg + '$, ㉡은 $1000$이 되고, 빼면 ㉢은 $' + resKg + '$, ㉣은 $' + resG + '$이다.'
      };
    }
  });

  // 묶음 21 (문항 37, 38, 39, 40) - 단계 4
  T.push({
    id: 'w32920',
    name: '받아올림이 있는 무게의 덧셈 문장제',
    pages: [37, 38, 39, 40],
    level: 4,
    gen(R) {
      const scen = R.int(0, 2);
      let aKg, aG, bKg, bG, qText;

      if (scen === 0) {
        const kid = R.pick(['인호', '민준', '서윤', '지우', '하은']);
        const adult = R.pick(['아버지', '삼촌', '어머니']);
        aKg = R.int(28, 39);
        aG = R.int(45, 85) * 10;
        bKg = R.int(25, 38);
        bG = R.int(110 - aG / 10, 95) * 10;
        qText = adult + '의 몸무게는 ' + kid + '의 몸무게보다 $' + bKg + '\\text{ kg } ' + bG + '\\text{ g}$ 더 무겁습니다. ' + kid + '의 몸무게가 $' + aKg + '\\text{ kg } ' + aG + '\\text{ g}$일 때, ' + adult + '의 몸무게를 고르세요.';
      } else if (scen === 1) {
        const fruit = R.pick(['사과', '배', '귤', '복숭아', '감자']);
        aKg = R.int(1, 2);
        aG = R.int(45, 85) * 10;
        bKg = R.int(3, 7);
        bG = R.int(110 - aG / 10, 95) * 10;
        qText = '무게가 $' + aKg + '\\text{ kg } ' + aG + '\\text{ g}$인 상자에 $' + bKg + '\\text{ kg } ' + bG + '\\text{ g}$의 ' + fruit + H.josa(fruit, '을를') + ' 담았습니다. ' + fruit + H.josa(fruit, '이가') + ' 담긴 상자의 무게를 고르세요.';
      } else {
        const kid = R.pick(['유경', '도윤', '수아', '시우', '예린']);
        aKg = R.int(24, 34);
        aG = R.int(50, 85) * 10;
        bKg = R.int(2, 5);
        bG = R.int(110 - aG / 10, 95) * 10;
        qText = kid + '이의 몸무게는 $' + aKg + '\\text{ kg } ' + aG + '\\text{ g}$이고, 책가방의 무게는 $' + bKg + '\\text{ kg } ' + bG + '\\text{ g}$입니다. ' + kid + '이가 책가방을 메고 무게를 재면 몇 $\\text{kg}$ 몇 $\\text{g}$이 되는지 고르세요.';
      }

      const resKg = aKg + bKg + 1;
      const resG = aG + bG - 1000;
      const correct = '$' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$';
      const wrongs = [
        '$' + (resKg - 1) + '\\text{ kg } ' + resG + '\\text{ g}$',
        '$' + resKg + '\\text{ kg } ' + (resG + 100) + '\\text{ g}$',
        '$' + (resKg - 1) + '\\text{ kg } ' + (aG + bG) + '\\text{ g}$',
        '$' + (resKg + 1) + '\\text{ kg } ' + resG + '\\text{ g}$',
        '$' + resKg + '\\text{ kg } ' + (resG + 200) + '\\text{ g}$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: qText,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aKg + '\\text{ kg } ' + aG + '\\text{ g} + ' + bKg + '\\text{ kg } ' + bG + '\\text{ g} = ' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$이다.'
      };
    }
  });

  // 묶음 23 (문항 43) - 단계 2
  T.push({
    id: 'w32921',
    name: '받아올림이 없는 무게의 덧셈 세로셈',
    pages: [43],
    level: 2,
    gen(R) {
      const aKg = R.int(1, 6);
      const bKg = R.int(1, 6);
      const aH = R.int(1, 7);
      const bH = R.int(1, 9 - aH);
      const aG = aH * 100;
      const bG = bH * 100;
      const resKg = aKg + bKg;
      const resG = aG + bG;

      const fmt = (k, g) => '㉠ $' + k + '$, ㉡ $' + g + '$';
      const correct = fmt(resKg, resG);
      const wrongs = [
        fmt(resKg + 1, resG),
        fmt(resKg, resG + 100),
        fmt(resKg - 1 > 0 ? resKg - 1 : resKg + 2, resG),
        fmt(resKg, resG - 100 > 0 ? resG - 100 : resG + 200),
        fmt(resKg + 1, resG + 100)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '세로셈에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWeightCalcE107H',
          input: {
            mode: 'vertical',
            op: '+',
            aKg: aKg,
            aG: aG,
            bKg: bKg,
            bG: bG,
            resKg: '[㉠]',
            resG: '[㉡]'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aKg + '\\text{ kg } ' + aG + '\\text{ g} + ' + bKg + '\\text{ kg } ' + bG + '\\text{ g} = ' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$이므로 ㉠은 $' + resKg + '$, ㉡은 $' + resG + '$이다.'
      };
    }
  });

  // 묶음 24 (문항 44) - 단계 4
  T.push({
    id: 'w32922',
    name: '저울 눈금 그림을 보고 더 올려놓은 무게의 합 구하기',
    pages: [44],
    level: 4,
    gen(R) {
      const itemLabel = R.pick(['소금', '설탕', '밀가루', '쌀', '콩']);
      const aKg = R.int(1, 3);
      const bKg = R.int(1, 4 - aKg);
      const aH = R.int(1, 6);
      const bH = R.int(1, 9 - aH);
      const aG = aH * 100;
      const bG = bH * 100;
      const resKg = aKg + bKg;
      const resG = aG + bG;

      const fmt = (k, g) => '㉠ $' + k + '$, ㉡ $' + g + '$';
      const correct = fmt(resKg, resG);
      const wrongs = [
        fmt(resKg + 1, resG),
        fmt(resKg, resG + 100),
        fmt(resKg - 1, resG),
        fmt(resKg, resG - 100 > 0 ? resG - 100 : resG + 200),
        fmt(resKg + 1, resG + 100)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: itemLabel + H.josa(itemLabel, '을를') + ' 올려놓은 저울의 바늘이 $' + aKg + '\\text{ kg } ' + aG + '\\text{ g}$을 가리키고 있습니다. ' + itemLabel + ' $' + bKg + '\\text{ kg } ' + bG + '\\text{ g}$을 더 올려놓았을 때 전체 무게를 구하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTwoDialScalesVertw329',
          input: {
            maxKg: 5,
            aKg: aKg,
            aG: aG,
            bKg: bKg,
            bG: bG,
            op: '+',
            itemLabel: ' ',
            blanks: ['㉠', '㉡']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aKg + '\\text{ kg } ' + aG + '\\text{ g} + ' + bKg + '\\text{ kg } ' + bG + '\\text{ g} = ' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$이므로 ㉠은 $' + resKg + '$, ㉡은 $' + resG + '$이다.'
      };
    }
  });

  // 묶음 25 (문항 45, 46) - 단계 2
  T.push({
    id: 'w32923',
    name: '받아내림이 없는 무게의 뺄셈 세로셈',
    pages: [45, 46],
    level: 2,
    gen(R) {
      const aKg = R.int(4, 9);
      const bKg = R.int(1, aKg - 1);
      const aH = R.int(3, 9);
      const bH = R.int(1, aH - 1);
      const aG = aH * 100;
      const bG = bH * 100;
      const resKg = aKg - bKg;
      const resG = aG - bG;

      const fmt = (k, g) => '㉠ $' + k + '$, ㉡ $' + g + '$';
      const correct = fmt(resKg, resG);
      const wrongs = [
        fmt(resKg + 1, resG),
        fmt(resKg, resG + 100),
        fmt(aKg + bKg, aG - bG),
        fmt(resKg, resG + 200),
        fmt(resKg + 1, resG + 100)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '무게의 뺄셈을 하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWeightCalcE107H',
          input: {
            mode: 'vertical',
            op: '-',
            aKg: aKg,
            aG: aG,
            bKg: bKg,
            bG: bG,
            resKg: '[㉠]',
            resG: '[㉡]'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aKg + '\\text{ kg } ' + aG + '\\text{ g} - ' + bKg + '\\text{ kg } ' + bG + '\\text{ g} = ' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$이므로 ㉠은 $' + resKg + '$, ㉡은 $' + resG + '$이다.'
      };
    }
  });

  // 묶음 26 (문항 47, 48) - 단계 4
  T.push({
    id: 'w32924',
    name: '무게의 뺄셈 문장제',
    pages: [47, 48],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      let resKg, resG, qText, solText;

      if (mode === 0) {
        const item = R.pick(['밀가루', '설탕', '쌀', '보리']);
        const useFor = R.pick(['빵을 만드는 데', '떡을 만드는 데', '과자를 만드는 데', '요리를 하는 데']);
        const aKg = R.int(3, 8);
        const bKg = R.int(1, aKg - 2);
        const bG = R.int(1, 9) * 100;
        resKg = aKg - 1 - bKg;
        resG = 1000 - bG;
        qText = item + ' $' + aKg + '\\text{ kg}$이 있습니다. 그중 ' + useFor + ' $' + bKg + '\\text{ kg } ' + bG + '\\text{ g}$을 사용했습니다. 남은 ' + item + H.josa(item, '은는') + ' 몇 $\\text{kg}$ 몇 $\\text{g}$인지 고르세요.';
        solText = '$' + aKg + '\\text{ kg} - ' + bKg + '\\text{ kg } ' + bG + '\\text{ g} = ' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$이다.';
      } else {
        const fruit = R.pick(['귤', '사과', '토마토', '감자', '밤']);
        const container = R.pick(['바구니', '상자', '통']);
        const aKg = R.int(3, 7);
        const bKg = R.int(1, aKg - 1);
        const aH = R.int(4, 9);
        const bH = R.int(1, aH - 1);
        const aG = aH * 100;
        const bG = bH * 100;
        resKg = aKg - bKg;
        resG = aG - bG;
        qText = fruit + H.josa(fruit, '을를') + ' ' + container + '에 담아 무게를 재었더니 $' + aKg + '\\text{ kg } ' + aG + '\\text{ g}$이었고, ' + container + H.josa(container, '을를') + ' 빼고 무게를 재었더니 $' + bKg + '\\text{ kg } ' + bG + '\\text{ g}$이었습니다. ' + container + '만의 무게를 고르세요.';
        solText = '$' + aKg + '\\text{ kg } ' + aG + '\\text{ g} - ' + bKg + '\\text{ kg } ' + bG + '\\text{ g} = ' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$이다.';
      }

      const correct = '$' + resKg + '\\text{ kg } ' + resG + '\\text{ g}$';
      const wrongs = [
        '$' + (resKg + 1) + '\\text{ kg } ' + resG + '\\text{ g}$',
        '$' + resKg + '\\text{ kg } ' + (resG + 100) + '\\text{ g}$',
        '$' + (resKg + 1) + '\\text{ kg } ' + (resG + 200) + '\\text{ g}$',
        '$' + (resKg > 1 ? resKg - 1 : resKg + 2) + '\\text{ kg } ' + resG + '\\text{ g}$',
        '$' + resKg + '\\text{ kg } ' + (resG > 100 ? resG - 100 : resG + 300) + '\\text{ g}$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: qText,
        choices: ch.choices,
        answer: ch.answer,
        solution: solText
      };
    }
  });

  // 묶음 27 (문항 49, 50) - 단계 4
  T.push({
    id: 'w32925',
    name: 't과 kg 단위가 섞인 무게의 합 구하기',
    pages: [49, 50],
    level: 4,
    gen(R) {
      const names = R.sample(['승연', '민서', '주원', '서준', '하윤', '지호'], 2);
      const placeData = R.pick([
        { place: '과수원', kind: '과일', a: '사과', b: '복숭아' },
        { place: '밭', kind: '채소', a: '오이', b: '양파' },
        { place: '농장', kind: '농작물', a: '감자', b: '고구마' }
      ]);

      const aT = R.int(1, 4);
      const aKg = R.int(55, 90) * 10;
      const bT = R.int(1, 3);
      const bKgPart = R.int(110 - aKg / 10, 95) * 10;
      const bTotalKg = bT * 1000 + bKgPart;

      const resT = aT + bT + 1;
      const resKg = aKg + bKgPart - 1000;

      const correct = '$' + resT + '\\text{ t } ' + resKg + '\\text{ kg}$';
      const wrongs = [
        '$' + (resT - 1) + '\\text{ t } ' + resKg + '\\text{ kg}$',
        '$' + resT + '\\text{ t } ' + (resKg + 100) + '\\text{ kg}$',
        '$' + (resT + 1) + '\\text{ t } ' + resKg + '\\text{ kg}$',
        '$' + (resT - 1) + '\\text{ t } ' + (resKg + 100) + '\\text{ kg}$',
        '$' + resT + '\\text{ t } ' + (resKg + 200) + '\\text{ kg}$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: names[0] + '이네 ' + placeData.place + '에서는 ' + placeData.a + H.josa(placeData.a, '을를') + ' $' + aT + '\\text{ t } ' + aKg + '\\text{ kg}$ 땄고, ' + names[1] + '네 ' + placeData.place + '에서는 ' + placeData.b + H.josa(placeData.b, '을를') + ' $' + bTotalKg + '\\text{ kg}$ 땄습니다. 두 ' + placeData.place + '에서 딴 ' + placeData.kind + H.josa(placeData.kind, '은는') + ' 모두 몇 $\\text{t}$ 몇 $\\text{kg}$인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + bTotalKg + '\\text{ kg} = ' + bT + '\\text{ t } ' + bKgPart + '\\text{ kg}$이므로 더하면 $' + aT + '\\text{ t } ' + aKg + '\\text{ kg} + ' + bT + '\\text{ t } ' + bKgPart + '\\text{ kg} = ' + resT + '\\text{ t } ' + resKg + '\\text{ kg}$이다.'
      };
    }
  });

  return {
    unit: 'w329',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w329',e)}}
