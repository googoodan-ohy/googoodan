// ---- w424
if(!CALLS['w424']){CALLS['w424']=1;try{
/**
 * drawPlaceMapW424(input) : 세 장소가 일직선에 놓인 거리 그림(전체 거리와 부분 거리)을 그린다.
 * 필드: { places: [string, string, string], d12: string, d13: string }
 * 예시: { "places": ["학교", "서점", "도서관"], "d12": "2.65 km", "d13": "5.4 km" }
 */
function drawPlaceMapW424(input) {
  const places = input.places || ['학교', '서점', '도서관'];
  const d12 = input.d12 || '2.65 km';
  const d13 = input.d13 || '5.4 km';
  const W = 320, H = 140;
  const xs = [55, 160, 265], yLine = 82;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  function drawBuilding(x, idx) {
    let s = '';
    if (idx === 0) {
      s += '<polygon points="' + (x - 18) + ',48 ' + x + ',34 ' + (x + 18) + ',48" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
      s += '<rect x="' + (x - 15) + '" y="48" width="30" height="22" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
      s += '<rect x="' + (x - 4) + '" y="58" width="8" height="12" fill="#176E5C"/>';
    } else if (idx === 1) {
      s += '<rect x="' + (x - 16) + '" y="44" width="32" height="26" rx="2" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
      s += '<rect x="' + (x - 16) + '" y="40" width="32" height="7" fill="#ED764B" stroke="#176E5C" stroke-width="1.2"/>';
      s += '<rect x="' + (x - 5) + '" y="56" width="10" height="14" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>';
    } else {
      s += '<rect x="' + (x - 17) + '" y="42" width="34" height="28" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
      s += '<line x1="' + (x - 9) + '" y1="42" x2="' + (x - 9) + '" y2="70" stroke="#176E5C" stroke-width="1.2"/>';
      s += '<line x1="' + x + '" y1="42" x2="' + x + '" y2="70" stroke="#176E5C" stroke-width="1.2"/>';
      s += '<line x1="' + (x + 9) + '" y1="42" x2="' + (x + 9) + '" y2="70" stroke="#176E5C" stroke-width="1.2"/>';
    }
    return s;
  }

  for (let i = 0; i < 3; i++) {
    svg += '<text x="' + xs[i] + '" y="24" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + places[i] + '</text>';
    svg += drawBuilding(xs[i], i);
  }

  svg += '<line x1="' + xs[0] + '" y1="' + yLine + '" x2="' + xs[2] + '" y2="' + yLine + '" stroke="#1B3A5B" stroke-width="2"/>';
  for (let i = 0; i < 3; i++) {
    svg += '<circle cx="' + xs[i] + '" cy="' + yLine + '" r="3.5" fill="#E2553A"/>';
  }

  const mid12 = (xs[0] + xs[1]) / 2;
  svg += '<path d="M ' + xs[0] + ' ' + (yLine - 2) + ' Q ' + mid12 + ' ' + (yLine - 26) + ' ' + xs[1] + ' ' + (yLine - 2) + '" fill="none" stroke="#ED764B" stroke-width="1.6" stroke-dasharray="3,2"/>';
  svg += '<rect x="' + (mid12 - 32) + '" y="' + (yLine - 24) + '" width="64" height="18" rx="4" fill="#FFFFFF" opacity="0.9"/>';
  svg += '<text x="' + mid12 + '" y="' + (yLine - 10) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + d12 + '</text>';

  const mid13 = (xs[0] + xs[2]) / 2;
  svg += '<path d="M ' + xs[0] + ' ' + (yLine + 3) + ' Q ' + mid13 + ' ' + (yLine + 44) + ' ' + xs[2] + ' ' + (yLine + 3) + '" fill="none" stroke="#ED764B" stroke-width="1.6" stroke-dasharray="3,2"/>';
  svg += '<rect x="' + (mid13 - 32) + '" y="' + (yLine + 14) + '" width="64" height="20" rx="4" fill="#FFFFFF" opacity="0.9"/>';
  svg += '<text x="' + mid13 + '" y="' + (yLine + 29) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + d13 + '</text>';

  svg += '</svg>';
  return svg;
}

/**
 * drawTapeAddW424(input) : 0부터 1까지 10칸으로 나눈 수 띠 위에 두 구간의 화살표와 덧셈식을 그린다.
 * 필드: { a: number, b: number, b1: string, b2: string } (a, b는 1~9 사이의 칸 수, a+b<=10)
 * 예시: { "a": 4, "b": 5, "b1": "㉠", "b2": "㉡" }
 */
function drawTapeAddW424(input) {
  const a = input.a || 4;
  const b = input.b || 5;
  const b1 = input.b1 || '㉠';
  const b2 = input.b2 || '㉡';
  const W = 320, H = 135;
  const x0 = 25, y0 = 36, cw = 27, ch = 26;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  for (let i = 0; i < 10; i++) {
    const fill = i < a ? '#D9F0E9' : (i < a + b ? '#AEDDCF' : '#FFFFFF');
    svg += '<rect x="' + (x0 + i * cw) + '" y="' + y0 + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.5"/>';
  }

  svg += '<text x="' + x0 + '" y="' + (y0 + ch + 20) + '" text-anchor="middle" font-size="15" fill="#1B3A5B">0</text>';
  svg += '<text x="' + (x0 + 10 * cw) + '" y="' + (y0 + ch + 20) + '" text-anchor="middle" font-size="15" fill="#1B3A5B">1</text>';

  const xA = x0 + a * cw;
  const xB = x0 + (a + b) * cw;
  const mid1 = (x0 + xA) / 2;
  const mid2 = (xA + xB) / 2;

  svg += '<path d="M ' + x0 + ' ' + (y0 - 2) + ' Q ' + mid1 + ' ' + (y0 - 22) + ' ' + (xA - 2) + ' ' + (y0 - 2) + '" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
  svg += '<polygon points="' + xA + ',' + (y0 - 1) + ' ' + (xA - 7) + ',' + (y0 - 6) + ' ' + (xA - 4) + ',' + (y0 - 11) + '" fill="#ED764B"/>';

  svg += '<path d="M ' + xA + ' ' + (y0 - 2) + ' Q ' + mid2 + ' ' + (y0 - 22) + ' ' + (xB - 2) + ' ' + (y0 - 2) + '" fill="none" stroke="#E2553A" stroke-width="1.8"/>';
  svg += '<polygon points="' + xB + ',' + (y0 - 1) + ' ' + (xB - 7) + ',' + (y0 - 6) + ' ' + (xB - 4) + ',' + (y0 - 11) + '" fill="#E2553A"/>';

  const eqY = 112;
  const aStr = (a / 10).toFixed(1) + ' +';
  svg += '<text x="85" y="' + eqY + '" text-anchor="end" font-size="16" font-weight="bold" fill="#1B3A5B">' + aStr + '</text>';
  svg += '<rect x="94" y="' + (eqY - 18) + '" width="36" height="24" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  svg += '<text x="112" y="' + eqY + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + b1 + '</text>';
  svg += '<text x="145" y="' + eqY + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">=</text>';
  svg += '<rect x="160" y="' + (eqY - 18) + '" width="36" height="24" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  svg += '<text x="178" y="' + eqY + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + b2 + '</text>';

  svg += '</svg>';
  return svg;
}

/**
 * drawThreeVertW424(input) : 기호(ㄱ, ㄴ, ㄷ 또는 가, 나, 다)가 붙은 소수 세로셈 3개를 나란히 그린다.
 * 필드: { items: [{ label: string, op: string, a: string, b: string }] }
 * 예시: { "items": [{"label":"ㄱ","op":"+","a":"1.8","b":"2.8"}, {"label":"ㄴ","op":"+","a":"2.5","b":"1.9"}, {"label":"ㄷ","op":"+","a":"1.7","b":"3.1"}] }
 */
function drawThreeVertW424(input) {
  const items = input.items || [];
  const W = 330, H = 105;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="8" y="8" width="' + (W - 16) + '" height="' + (H - 16) + '" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';

  const centers = [62, 168, 274];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const cx = centers[i];
    svg += '<text x="' + (cx - 38) + '" y="32" text-anchor="middle" font-size="15" font-weight="bold" fill="#E2553A">' + it.label + '</text>';
    svg += '<text x="' + (cx + 28) + '" y="46" text-anchor="end" font-size="16" font-weight="bold" fill="#1B3A5B">' + it.a + '</text>';
    svg += '<text x="' + (cx - 18) + '" y="70" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + (it.op === '-' ? '−' : '+') + '</text>';
    svg += '<text x="' + (cx + 28) + '" y="70" text-anchor="end" font-size="16" font-weight="bold" fill="#1B3A5B">' + it.b + '</text>';
    svg += '<line x1="' + (cx - 28) + '" y1="78" x2="' + (cx + 34) + '" y2="78" stroke="#1B3A5B" stroke-width="1.6"/>';
  }

  svg += '</svg>';
  return svg;
}

/**
 * drawStepCarryVertW424(input) : 소수 두 자리 수 덧셈의 3단계 받아올림 세로셈 과정을 그린다.
 * 필드: { a: [number,number,number], b: [number,number,number], labels: string[] }
 * 예시: { "a": [0,6,4], "b": [2,2,7], "labels": ["㉠","㉡","㉢","㉣"] }
 */
function drawStepCarryVertW424(input) {
  const a = input.a || [0, 6, 4];
  const b = input.b || [2, 2, 7];
  const L = input.labels || ['㉠', '㉡', '㉢', '㉣'];
  const twoCarries = L.length >= 5;
  const W = 336, H = 135;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  const bases = [14, 126, 238];

  function drawBoxChar(x, y, ch) {
    let s = '<rect x="' + (x - 9) + '" y="' + (y - 14) + '" width="18" height="18" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>';
    s += '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="14" font-weight="bold" fill="#1B3A5B">' + ch + '</text>';
    return s;
  }

  for (let st = 0; st < 3; st++) {
    const bx = bases[st];
    const xOp = bx + 6;
    const x0 = bx + 24;
    const xDot = bx + 38;
    const x1 = bx + 52;
    const x2 = bx + 74;

    // 받아올림 표시
    svg += drawBoxChar(x1, 24, L[0]);
    if (twoCarries && st >= 1) {
      svg += drawBoxChar(x0, 24, L[3]);
    }

    // 첫째 줄 a
    svg += '<text x="' + x0 + '" y="48" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + a[0] + '</text>';
    svg += '<text x="' + xDot + '" y="48" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">.</text>';
    svg += '<text x="' + x1 + '" y="48" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + a[1] + '</text>';
    svg += '<text x="' + x2 + '" y="48" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + a[2] + '</text>';

    // 둘째 줄 + b
    svg += '<text x="' + xOp + '" y="72" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">+</text>';
    svg += '<text x="' + x0 + '" y="72" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + b[0] + '</text>';
    svg += '<text x="' + xDot + '" y="72" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">.</text>';
    svg += '<text x="' + x1 + '" y="72" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + b[1] + '</text>';
    svg += '<text x="' + x2 + '" y="72" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + b[2] + '</text>';

    svg += '<line x1="' + bx + '" y1="80" x2="' + (bx + 86) + '" y2="80" stroke="#1B3A5B" stroke-width="1.6"/>';

    // 결과 줄
    svg += drawBoxChar(x2, 102, L[1]);
    if (st >= 1) {
      svg += drawBoxChar(x1, 102, L[2]);
    }
    if (st === 2) {
      svg += '<text x="' + xDot + '" y="102" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">.</text>';
      svg += drawBoxChar(x0, 102, twoCarries ? L[4] : L[3]);
    }

    if (st < 2) {
      const ax = bx + 92;
      svg += '<line x1="' + ax + '" y1="62" x2="' + (ax + 14) + '" y2="62" stroke="#ED764B" stroke-width="1.8"/>';
      svg += '<polygon points="' + (ax + 16) + ',62 ' + (ax + 10) + ',58 ' + (ax + 10) + ',66" fill="#ED764B"/>';
    }
  }

  svg += '</svg>';
  return svg;
}

/**
 * drawGridSubW424(input) : 10열 모눈종이 2장으로 1보다 큰 소수의 뺄셈(빗금 지우기)과 아래 빈칸 식을 그린다.
 * 필드: { total: number, sub: number, b1: string, b2: string } (total: 11~19, sub: 1~9)
 * 예시: { "total": 13, "sub": 6, "b1": "㉠", "b2": "㉡" }
 */
function drawGridSubW424(input) {
  const total = input.total || 13;
  const sub = input.sub || 6;
  const b1 = input.b1 || '㉠';
  const b2 = input.b2 || '㉡';
  const W = 300, H = 165;
  const gw = 110, gh = 100, cw = 11;
  const x1 = 30, x2 = 160, y0 = 12;

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  function drawOneGrid(gx, startIdx) {
    let s = '';
    for (let i = 0; i < 10; i++) {
      const idx = startIdx + i;
      const cx = gx + i * cw;
      const isColored = idx < total;
      const isSlashed = idx >= total - sub && idx < total;
      s += '<rect x="' + cx + '" y="' + y0 + '" width="' + cw + '" height="' + gh + '" fill="' + (isColored ? '#AEDDCF' : '#FFFFFF') + '" stroke="#176E5C" stroke-width="1"/>';
      if (isSlashed) {
        for (let k = 0; k < 10; k++) {
          const sy = y0 + k * 10;
          s += '<line x1="' + (cx + 1) + '" y1="' + (sy + 9) + '" x2="' + (cx + cw - 1) + '" y2="' + (sy + 1) + '" stroke="#E2553A" stroke-width="1.5"/>';
        }
      }
    }
    s += '<rect x="' + gx + '" y="' + y0 + '" width="' + gw + '" height="' + gh + '" fill="none" stroke="#176E5C" stroke-width="1.8"/>';
    return s;
  }

  svg += drawOneGrid(x1, 0);
  svg += drawOneGrid(x2, 10);

  const eqY = 144;
  const totalStr = (total / 10).toFixed(1) + ' −';
  svg += '<text x="100" y="' + eqY + '" text-anchor="end" font-size="16" font-weight="bold" fill="#1B3A5B">' + totalStr + '</text>';
  svg += '<rect x="110" y="' + (eqY - 18) + '" width="38" height="24" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  svg += '<text x="129" y="' + eqY + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + b1 + '</text>';
  svg += '<text x="162" y="' + eqY + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">=</text>';
  svg += '<rect x="176" y="' + (eqY - 18) + '" width="38" height="24" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  svg += '<text x="195" y="' + eqY + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + b2 + '</text>';

  svg += '</svg>';
  return svg;
}

/**
 * drawSubNumberLineW424(input) : 0부터 0.4까지(40칸) 소수 두 자리 수 뺄셈 수직선과 아래 빈칸 식을 그린다.
 * 필드: { a: number, b: number, stepLabel: 5|10, blank: string } (a, b는 0.01 단위 정수, 예: 35, 13)
 * 예시: { "a": 35, "b": 13, "stepLabel": 5, "blank": "□" }
 */
function drawSubNumberLineW424(input) {
  const a = input.a || 35;
  const b = input.b || 13;
  const c = a - b;
  const stepLabel = input.stepLabel || 10;
  const blank = input.blank || '□';
  const W = 336, H = 140;
  const x0 = 24, xEnd = 312, yLine = 52;
  const span = xEnd - x0;
  const xOf = (v) => x0 + (v / 40) * span;

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 수직선과 눈금
  svg += '<line x1="' + x0 + '" y1="' + yLine + '" x2="' + xEnd + '" y2="' + yLine + '" stroke="#1B3A5B" stroke-width="1.8"/>';
  for (let i = 0; i <= 40; i++) {
    const tx = xOf(i);
    const isMaj = i % 10 === 0;
    const isMid = i % 5 === 0;
    const h = isMaj ? 7 : (isMid ? 5 : 3);
    svg += '<line x1="' + tx + '" y1="' + (yLine - h) + '" x2="' + tx + '" y2="' + (yLine + h) + '" stroke="#1B3A5B" stroke-width="' + (isMaj ? 1.6 : 1.1) + '"/>';
    if (i % stepLabel === 0) {
      const lbl = i === 0 ? '0' : (i % 10 === 0 ? (i / 100).toFixed(1) : (i / 100).toFixed(2));
      const fSize = stepLabel === 5 ? 12 : 14;
      svg += '<text x="' + tx + '" y="' + (yLine + 22) + '" text-anchor="middle" font-size="' + fSize + '" fill="#1B3A5B">' + lbl + '</text>';
    }
  }

  // 위쪽 호 (0 -> a)
  const xa = xOf(a), xc = xOf(c);
  const mid0a = (x0 + xa) / 2;
  svg += '<path d="M ' + x0 + ' ' + (yLine - 4) + ' Q ' + mid0a + ' ' + (yLine - 44) + ' ' + xa + ' ' + (yLine - 4) + '" fill="none" stroke="#176E5C" stroke-width="1.6"/>';
  svg += '<polygon points="' + xa + ',' + (yLine - 3) + ' ' + (xa - 6) + ',' + (yLine - 8) + ' ' + (xa - 3) + ',' + (yLine - 12) + '" fill="#176E5C"/>';

  // 되돌아오는 점선 호 (a -> c)
  const midca = (xc + xa) / 2;
  svg += '<path d="M ' + xa + ' ' + (yLine - 3) + ' Q ' + midca + ' ' + (yLine - 24) + ' ' + xc + ' ' + (yLine - 3) + '" fill="none" stroke="#E2553A" stroke-width="1.6" stroke-dasharray="3,2"/>';
  svg += '<polygon points="' + xc + ',' + (yLine - 3) + ' ' + (xc + 6) + ',' + (yLine - 8) + ' ' + (xc + 3) + ',' + (yLine - 12) + '" fill="#E2553A"/>';

  // 식
  const eqY = 118;
  const eqStr = (a / 100).toFixed(2) + ' − ' + (b / 100).toFixed(2) + ' =';
  svg += '<text x="195" y="' + eqY + '" text-anchor="end" font-size="16" font-weight="bold" fill="#1B3A5B">' + eqStr + '</text>';
  svg += '<rect x="204" y="' + (eqY - 19) + '" width="48" height="26" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  svg += '<text x="228" y="' + eqY + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + blank + '</text>';

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawPlaceMapW424: function (input) { return drawPlaceMapW424(input); },
  drawTapeAddW424: function (input) { return drawTapeAddW424(input); },
  drawThreeVertW424: function (input) { return drawThreeVertW424(input); },
  drawStepCarryVertW424: function (input) { return drawStepCarryVertW424(input); },
  drawGridSubW424: function (input) { return drawGridSubW424(input); },
  drawSubNumberLineW424: function (input) { return drawSubNumberLineW424(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1): 소수 두 자리 수의 뺄셈 (세로셈, 일의 자리와 소수 첫째 자리 사이 받아내림)
  const nm = (n) => ((n.charCodeAt(n.length - 1) - 44032) % 28 ? n + '이' : n);
  T.push({
    id: 'w42401',
    name: '소수 두 자리 수의 뺄셈 (세로셈 1)',
    pages: [1],
    level: 2,
    gen(R) {
      const a0 = R.int(4, 9);
      const b0 = R.int(1, a0 - 1);
      const a1 = R.int(1, 7);
      const b1 = R.int(a1 + 1, 9);
      const a2 = R.int(3, 9);
      const b2 = R.int(1, a2 - 1);

      const A = a0 * 100 + a1 * 10 + a2;
      const B = b0 * 100 + b1 * 10 + b2;
      const C = A - B;

      const aStr = (A / 100).toFixed(2);
      const bStr = (B / 100).toFixed(2);
      const ans = Number((C / 100).toFixed(2));

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '-', a: aStr, b: bStr }
        },
        answer: ans,
        solution: '$' + aStr + ' - ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 2 (문항 2): (소수 한 자리 수) - (소수 두 자리 수) 가로셈 (소수 첫째 자리 받아내림 없음)
  T.push({
    id: 'w42402',
    name: '자릿수가 다른 소수의 뺄셈 (가로셈 1)',
    pages: [2],
    level: 3,
    gen(R) {
      const a0 = R.int(4, 9);
      const b0 = R.int(1, a0 - 1);
      const a1 = R.int(4, 9);
      const b1 = R.int(1, a1 - 1);
      const b2 = R.int(1, 9);

      const A = a0 * 100 + a1 * 10;
      const B = b0 * 100 + b1 * 10 + b2;
      const C = A - B;

      const aStr = (A / 100).toFixed(1);
      const bStr = (B / 100).toFixed(2);
      const ans = Number((C / 100).toFixed(2));

      return {
        question: '소수의 뺄셈을 하세요.',
        figure: {
          tool: 'drawDecDiagramE144H',
          input: { mode: 'box', lines: [aStr + ' − ' + bStr] }
        },
        answer: ans,
        solution: '$' + aStr + ' - ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 3 (문항 3): (소수 한 자리 수) - (소수 두 자리 수) 가로셈 (연속 받아내림)
  T.push({
    id: 'w42403',
    name: '자릿수가 다른 소수의 뺄셈 (가로셈 2)',
    pages: [3],
    level: 3,
    gen(R) {
      const a0 = R.int(4, 9);
      const b0 = R.int(1, a0 - 1);
      const a1 = R.int(1, 7);
      const b1 = R.int(a1, 9);
      const b2 = R.int(1, 9);

      const A = a0 * 100 + a1 * 10;
      const B = b0 * 100 + b1 * 10 + b2;
      const C = A - B;

      const aStr = (A / 100).toFixed(1);
      const bStr = (B / 100).toFixed(2);
      const ans = Number((C / 100).toFixed(2));

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawDecDiagramE144H',
          input: { mode: 'box', lines: [aStr + ' − ' + bStr] }
        },
        answer: ans,
        solution: '$' + aStr + ' - ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 4 (문항 4, 5): 자릿수가 다른 소수의 덧셈·뺄셈 계산 결과 크기 비교 (4단계)
  T.push({
    id: 'w42404',
    name: '소수의 덧셈과 뺄셈 계산 결과 비교 (4단계)',
    pages: [4, 5],
    level: 4,
    gen(R) {
      const isAddLeft = R.pick([true, false]);
      let lExpr, rExpr, lVal, rVal, lStr, rStr;

      if (!isAddLeft) {
        const a0 = R.int(5, 9), a1 = R.int(1, 8);
        const b0 = R.int(1, a0 - 2), b1 = R.int(1, 9), b2 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10;
        const B = b0 * 100 + b1 * 10 + b2;
        lVal = A - B;
        lExpr = (A / 100).toFixed(1) + ' - ' + (B / 100).toFixed(2);
        lStr = (A / 100).toFixed(1) + ' − ' + (B / 100).toFixed(2);

        const c0 = R.int(4, 8), c1 = R.int(2, 8), c2 = R.int(1, 9);
        const d0 = R.int(1, c0 - 1), d1 = R.int(1, c1);
        const C = c0 * 100 + c1 * 10 + c2;
        const D = d0 * 100 + d1 * 10;
        rVal = C - D;
        rExpr = (C / 100).toFixed(2) + ' - ' + (D / 100).toFixed(1);
        rStr = (C / 100).toFixed(2) + ' − ' + (D / 100).toFixed(1);
      } else {
        const a0 = R.int(3, 7), a1 = R.int(1, 8);
        const b1 = R.int(2, 8), b2 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10;
        const B = b1 * 10 + b2;
        lVal = A + B;
        lExpr = (A / 100).toFixed(1) + ' + 0.' + b1 + '' + b2;
        lStr = (A / 100).toFixed(1) + ' + 0.' + b1 + '' + b2;

        const c0 = a0, c1 = R.int(3, 8);
        const d1 = R.int(1, 7), d2 = R.int(1, 9);
        const C = c0 * 100 + c1 * 10;
        const D = d1 * 10 + d2;
        rVal = C - D;
        rExpr = (C / 100).toFixed(1) + ' - 0.' + d1 + '' + d2;
        rStr = (C / 100).toFixed(1) + ' − 0.' + d1 + '' + d2;
      }

      if (lVal === rVal) return this.gen(R);
      const sign = lVal > rVal ? '>' : '<';
      const wSign = lVal > rVal ? '<' : '>';
      const lAns = Number((lVal / 100).toFixed(2));
      const rAns = Number((rVal / 100).toFixed(2));

      const correct = '$' + lExpr + ' ' + sign + ' ' + rExpr + '$';
      const wrongs = [
        '$' + lExpr + ' ' + wSign + ' ' + rExpr + '$',
        '$' + lExpr + ' = ' + rExpr + '$',
        '$' + lAns + ' ' + wSign + ' ' + rAns + '$',
        '$' + lAns + ' = ' + rAns + '$'
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: { mode: 'box', lines: [lStr + '   ○   ' + rStr], align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + lExpr + ' = ' + lAns + '$, $' + rExpr + ' = ' + rAns + '$이므로 $' + lExpr + ' ' + sign + ' ' + rExpr + '$이다.'
      };
    }
  });

  // 묶음 5-1 (문항 6): 자릿수가 다른 소수의 뺄셈 문장제 (들이)
  T.push({
    id: 'w42405',
    name: '소수 두 자리 수의 뺄셈 문장제 (들이)',
    pages: [6],
    level: 4,
    gen(R) {
      const names = R.sample(['종현', '민수', '지훈', '서연', '하은', '도윤'], 2);
      const n1 = names[0], n2 = names[1];
      const drinks = ['우유', '주스', '보리차', '매실차', '오렌지주스'];
      const drink = R.pick(drinks);

      const a0 = R.int(2, 6);
      const a1 = R.int(3, 8);
      const b1 = R.int(1, a1 - 1);
      const b2 = R.int(1, 9);

      const A = a0 * 100 + a1 * 10;
      const B = b1 * 10 + b2;
      const C = A - B;

      const aStr = (A / 100).toFixed(1);
      const bStr = '0.' + b1 + '' + b2;
      const ans = Number((C / 100).toFixed(2));

      return {
        question: '지난 일주일 동안 ' + nm(n1) + '는 $' + aStr + '\\text{ L}$의 ' + drink + H.josa(drink, '을를') + ' 마셨고 ' + nm(n2) + '는 ' + nm(n1) + '보다 $' + bStr + '\\text{ L}$ 덜 마셨습니다. ' + nm(n2) + '가 마신 ' + drink + H.josa(drink, '은는') + ' 몇 $\\text{L}$인지 구하세요.',
        answer: ans,
        solution: '$' + aStr + ' - ' + bStr + ' = ' + ans + '(\\text{L})$이다.'
      };
    }
  });

  // 묶음 5-2 (문항 7): 세 장소 사이의 거리 구하기 (자릿수가 다른 소수의 뺄셈)
  T.push({
    id: 'w42406',
    name: '세 장소 사이의 거리 구하기',
    pages: [7],
    level: 4,
    gen(R) {
      const placeSets = [
        ['집', '서점', '학교'],
        ['집', '문구점', '학교'],
        ['집', '빵집', '학교'],
        ['집', '마트', '학교']
      ];
      const places = R.pick(placeSets);

      const total0 = R.int(4, 8);
      const total1 = R.int(2, 8);
      const d12_0 = R.int(1, total0 - 2);
      const d12_1 = R.int(total1, 9);
      const d12_2 = R.int(1, 9);

      const T_val = total0 * 100 + total1 * 10;
      const D12 = d12_0 * 100 + d12_1 * 10 + d12_2;
      const D23 = T_val - D12;

      const tStr = (T_val / 100).toFixed(1);
      const d12Str = (D12 / 100).toFixed(2);
      const ans = Number((D23 / 100).toFixed(2));

      return {
        question: places[1] + '에서 ' + places[2] + '까지 거리는 몇 $\\text{km}$인지 구하세요.',
        figure: {
          tool: 'drawPlaceMapW424',
          input: { places: places, d12: d12Str + ' km', d13: tStr + ' km' }
        },
        answer: ans,
        solution: '$' + tStr + ' - ' + d12Str + ' = ' + ans + '(\\text{km})$이다.'
      };
    }
  });

  // 묶음 6 (문항 8): 수 띠를 보고 소수 한 자리 수의 덧셈하기
  T.push({
    id: 'w42407',
    name: '수 띠를 보고 소수 한 자리 수의 덧셈하기',
    pages: [8],
    level: 3,
    gen(R) {
      const a = R.int(1, 7);
      const b = R.int(1, 9 - a);
      const c = a + b;

      const aStr = (a / 10).toFixed(1);
      const bStr = (b / 10).toFixed(1);
      const cStr = (c / 10).toFixed(1);

      const correct = '㉠ $' + bStr + '$, ㉡ $' + cStr + '$';
      const wrongs = [
        '㉠ $' + cStr + '$, ㉡ $' + bStr + '$',
        '㉠ $' + bStr + '$, ㉡ $' + ((c + 1) / 10).toFixed(1) + '$',
        '㉠ $' + ((b + 1) / 10).toFixed(1) + '$, ㉡ $' + cStr + '$',
        '㉠ $' + aStr + '$, ㉡ $' + cStr + '$',
        '㉠ $0.0' + b + '$, ㉡ $0.0' + c + '$'
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTapeAddW424',
          input: { a: a, b: b, b1: '㉠', b2: '㉡' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aStr + '$에서 $' + bStr + '$만큼 더 갔으므로 ㉠은 $' + bStr + '$, ㉡은 $' + aStr + ' + ' + bStr + ' = ' + cStr + '$이다.'
      };
    }
  });

  // 묶음 7 (문항 9): 0.a + 0.b 세로셈
  T.push({
    id: 'w42408',
    name: '소수 한 자리 수의 덧셈 (세로셈)',
    pages: [9],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      let b = R.int(1, 9);
      while (a + b === 10) {
        b = R.int(1, 9);
      }
      const c = a + b;
      const aStr = '0.' + a;
      const bStr = '0.' + b;
      const ans = Number((c / 10).toFixed(1));

      return {
        question: '계산해 보세요.',
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '+', a: aStr, b: bStr }
        },
        answer: ans,
        solution: '$' + aStr + ' + ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 8 (문항 10, 11): 받아올림을 빠뜨린 소수 한 자리 수의 덧셈 바르게 계산하기
  T.push({
    id: 'w42409',
    name: '잘못된 소수 한 자리 수의 덧셈 바르게 계산하기',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const a0 = R.int(1, 6);
      const b0 = R.int(1, 8 - a0);
      const a1 = R.int(3, 9);
      const b1 = R.int(11 - a1, 9);

      const A = a0 * 10 + a1;
      const B = b0 * 10 + b1;
      const C = A + B;
      const wrongC = (a0 + b0) * 10 + ((a1 + b1) % 10);

      const aStr = (A / 10).toFixed(1);
      const bStr = (B / 10).toFixed(1);
      const wrongStr = (wrongC / 10).toFixed(1);
      const ans = Number((C / 10).toFixed(1));

      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산한 값을 쓰세요.',
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '+', a: aStr, b: bStr, res: wrongStr }
        },
        answer: ans,
        solution: '소수 첫째 자리에서 받아올림한 수를 일의 자리 계산에 더해야 하므로 $' + aStr + ' + ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 9 (문항 12, 13): 소수 한 자리 수의 덧셈 세로셈 3개의 계산 결과 크기순 나열
  T.push({
    id: 'w42410',
    name: '소수 한 자리 수의 덧셈 결과 크기 비교',
    pages: [12, 13],
    level: 4,
    gen(R) {
      const labels = R.pick([['ㄱ', 'ㄴ', 'ㄷ'], ['가', '나', '다']]);
      const sums = R.sample([38, 41, 44, 46, 48, 52, 55, 61, 63, 64, 72], 3);

      const items = [];
      for (let i = 0; i < 3; i++) {
        const s = sums[i];
        const a0 = R.int(1, Math.floor(s / 10) - 1);
        const a1 = R.int(Math.max(2, (s % 10) + 1), 9);
        const A = a0 * 10 + a1;
        const B = s - A;
        items.push({
          label: labels[i],
          op: '+',
          a: (A / 10).toFixed(1),
          b: (B / 10).toFixed(1),
          val: s
        });
      }

      const sorted = items.slice().sort((x, y) => y.val - x.val);
      const correct = sorted.map(x => x.label).join(', ');

      const perms = [
        [0, 1, 2], [0, 2, 1], [1, 0, 2],
        [1, 2, 0], [2, 0, 1], [2, 1, 0]
      ];
      const wrongs = [];
      for (const p of perms) {
        const s = p.map(idx => labels[idx]).join(', ');
        if (s !== correct) wrongs.push(s);
      }

      const ch = H.choices(R, correct, wrongs);
      const solParts = items.map(it => it.label + ': $' + it.a + ' + ' + it.b + ' = ' + (it.val / 10).toFixed(1) + '$');
      return {
        question: '계산 결과가 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawThreeVertW424',
          input: { items: items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: solParts.join(', ') + '이므로 계산 결과가 큰 것부터 차례로 나열하면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 10 (문항 14, 15): 0.a + 0.b 문장제 (합이 1보다 작은 소수 한 자리 수)
  T.push({
    id: 'w42411',
    name: '소수 한 자리 수의 덧셈 문장제',
    pages: [14, 15],
    level: 4,
    gen(R) {
      const names = ['가영', '석기', '민지', '현우', '수빈', '태호'];
      const name = R.pick(names);
      const a = R.int(1, 7);
      const b = R.int(1, 9 - a);
      const c = a + b;
      const aStr = '0.' + a;
      const bStr = '0.' + b;
      const ans = Number((c / 10).toFixed(1));

      const isDrink = R.pick([true, false]);
      if (isDrink) {
        const drink = R.pick(['주스', '우유', '물', '보리차']);
        return {
          question: name + '이는 어제 $' + aStr + '\\text{ L}$, 오늘 $' + bStr + '\\text{ L}$의 ' + drink + H.josa(drink, '을를') + ' 마셨습니다. 이틀 동안 마신 ' + drink + H.josa(drink, '은는') + ' 모두 몇 $\\text{L}$인지 구하세요.',
          answer: ans,
          solution: '$' + aStr + ' + ' + bStr + ' = ' + ans + '(\\text{L})$이다.'
        };
      } else {
        return {
          question: name + '는 공책에 $' + aStr + '\\text{ cm}$의 선을 그은 다음 $' + bStr + '\\text{ cm}$를 더 그었습니다. ' + name + '가 그은 선의 길이는 몇 $\\text{cm}$인지 구하세요.',
          answer: ans,
          solution: '$' + aStr + ' + ' + bStr + ' = ' + ans + '(\\text{cm})$이다.'
        };
      }
    }
  });

  // 묶음 11 (문항 16, 17): 선분 도식을 보고 자릿수가 다른 소수의 덧셈하기
  T.push({
    id: 'w42412',
    name: '선분 그림을 보고 소수의 덧셈하기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const d1 = R.int(3, 8);
      const d2_1 = R.int(3, 8);
      const d2_2 = R.int(1, 9);

      const v1 = d1 * 10;
      const v2 = d2_1 * 10 + d2_2;
      const sum = v1 + v2;

      const swap = R.pick([true, false]);
      const leftStr = swap ? (v2 / 100).toFixed(2) : (v1 / 100).toFixed(1);
      const rightStr = swap ? (v1 / 100).toFixed(1) : (v2 / 100).toFixed(2);
      const ans = Number((sum / 100).toFixed(2));

      return {
        question: '그림을 보고 □ 안에 알맞은 소수를 쓰세요.',
        figure: {
          tool: 'drawDecLineE143H',
          input: {
            mode: 'overlapDist',
            leftLabel: '',
            rightLabel: '',
            topLeft: leftStr,
            topRight: rightStr,
            botBlank: '□'
          }
        },
        answer: ans,
        solution: '$' + leftStr + ' + ' + rightStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 12 (문항 18): 0.ab + 0.cd 세로셈 (합이 1보다 작은 소수 두 자리 수)
  T.push({
    id: 'w42413',
    name: '소수 두 자리 수의 덧셈 (세로셈)',
    pages: [18],
    level: 2,
    gen(R) {
      const a1 = R.int(1, 6);
      const b1 = R.int(1, 7 - a1);
      const a2 = R.int(1, 9);
      let b2 = R.int(1, 9);
      while (a2 + b2 === 10) {
        b2 = R.int(1, 9);
      }

      const A = a1 * 10 + a2;
      const B = b1 * 10 + b2;
      const C = A + B;

      const aStr = (A / 100).toFixed(2);
      const bStr = (B / 100).toFixed(2);
      const ans = Number((C / 100).toFixed(2));

      return {
        question: '계산해 보세요.',
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '+', a: aStr, b: bStr }
        },
        answer: ans,
        solution: '$' + aStr + ' + ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 13 (문항 19, 20): 네 소수 중 가장 큰 수와 가장 작은 수의 합 구하기
  T.push({
    id: 'w42414',
    name: '가장 큰 수와 가장 작은 수의 합 구하기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const int1 = R.int(2, 7);
      const int2 = int1 + R.int(1, 2);

      // 네 수: 작은 정수 2~3개, 큰 정수 1~2개
      const d1 = R.int(1, 7), d2 = R.int(1, 9);
      const d3 = R.int(d1 + 1, 9);

      const n1 = Number((int1 + d1 / 10).toFixed(1));
      const n2 = Number((int1 + (d1 * 10 + d2) / 100).toFixed(2));
      const n3 = Number((int2 + (d1 * 10 + d2) / 100).toFixed(2));
      const n4 = Number((int2 + d3 / 10).toFixed(1));

      const arr = R.shuffle([n1, n2, n3, n4]);
      const maxVal = Math.max(...arr);
      const minVal = Math.min(...arr);
      const ans = Number((maxVal + minVal).toFixed(2));

      const lineStr = arr.map(x => String(x)).join('     ');

      return {
        question: '가장 큰 수와 가장 작은 수의 합을 구하세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: { mode: 'box', lines: [lineStr], align: 'center' }
        },
        answer: ans,
        solution: '가장 큰 수는 $' + maxVal + '$이고 가장 작은 수는 $' + minVal + '$이므로 합은 $' + maxVal + ' + ' + minVal + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 14 (문항 21, 22): 자릿수가 다른 소수의 덧셈 계산 결과 크기 비교
  T.push({
    id: 'w42415',
    name: '자릿수가 다른 소수의 덧셈 결과 크기 비교',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const a0 = R.int(1, 6), a1 = R.int(2, 8), a2 = R.int(1, 9);
      const b0 = R.int(1, 5), b1 = R.int(2, 8);
      const A = a0 * 100 + a1 * 10 + a2;
      const B = b0 * 100 + b1 * 10;
      const lVal = A + B;

      const c0 = b0, c1 = R.int(1, 8);
      const C = c0 * 100 + c1 * 10;
      let D = lVal - C + R.pick([-25, -15, -8, 8, 15, 25]);
      if (D % 10 === 0) D += 3;
      if (D < 111) D = 123;
      const rVal = C + D;

      const lExpr = (A / 100).toFixed(2) + ' + ' + (B / 100).toFixed(1);
      const lStr = (A / 100).toFixed(2) + ' + ' + (B / 100).toFixed(1);
      const rExpr = (C / 100).toFixed(1) + ' + ' + (D / 100).toFixed(2);
      const rStr = (C / 100).toFixed(1) + ' + ' + (D / 100).toFixed(2);

      if (lVal === rVal) return this.gen(R);
      const sign = lVal > rVal ? '>' : '<';
      const wSign = lVal > rVal ? '<' : '>';
      const lAns = Number((lVal / 100).toFixed(2));
      const rAns = Number((rVal / 100).toFixed(2));

      const correct = '$' + lExpr + ' ' + sign + ' ' + rExpr + '$';
      const wrongs = [
        '$' + lExpr + ' ' + wSign + ' ' + rExpr + '$',
        '$' + lExpr + ' = ' + rExpr + '$',
        '$' + lAns + ' ' + wSign + ' ' + rAns + '$',
        '$' + lAns + ' = ' + rAns + '$'
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: { mode: 'box', lines: [lStr + '   ○   ' + rStr], align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + lExpr + ' = ' + lAns + '$, $' + rExpr + ' = ' + rAns + '$이므로 $' + lExpr + ' ' + sign + ' ' + rExpr + '$이다.'
      };
    }
  });

  // 묶음 15 (문항 23, 24): 소수 두 자리 수의 덧셈 문장제 (무게, 키)
  T.push({
    id: 'w42416',
    name: '소수 두 자리 수의 덧셈 문장제',
    pages: [23, 24],
    level: 4,
    gen(R) {
      const names = R.sample(['윤호', '승준', '광희', '성훈', '지민', '현서'], 2);
      const n1 = names[0], n2 = names[1];
      const isBag = R.pick([true, false]);

      if (isBag) {
        const a0 = R.int(1, 3), a1 = R.int(1, 6), a2 = R.int(2, 8);
        const b0 = R.int(1, 2), b1 = R.int(0, 2), b2 = R.int(11 - a2, 9);
        const A = a0 * 100 + a1 * 10 + a2;
        const B = b0 * 100 + b1 * 10 + b2;
        const C = A + B;

        const aStr = (A / 100).toFixed(2);
        const bStr = (B / 100).toFixed(2);
        const ans = Number((C / 100).toFixed(2));

        return {
          question: nm(n1) + '의 가방 무게는 $' + aStr + '\\text{ kg}$이고, ' + nm(n2) + '의 가방 무게는 ' + nm(n1) + '의 가방보다 $' + bStr + '\\text{ kg}$ 더 무겁습니다. ' + nm(n2) + '의 가방 무게는 몇 $\\text{kg}$인지 구하세요.',
          answer: ans,
          solution: '$' + aStr + ' + ' + bStr + ' = ' + ans + '(\\text{kg})$이다.'
        };
      } else {
        const a1 = R.int(2, 4), a2 = R.int(2, 8);
        const b2 = R.int(11 - a2, 9);
        const A = 100 + a1 * 10 + a2;
        const B = b2;
        const C = A + B;

        const aStr = (A / 100).toFixed(2);
        const bStr = (B / 100).toFixed(2);
        const ans = Number((C / 100).toFixed(2));

        return {
          question: nm(n1) + '의 키는 $' + aStr + '\\text{ m}$이고, ' + nm(n2) + '는 ' + nm(n1) + '보다 $' + bStr + '\\text{ m}$ 더 큽니다. ' + nm(n2) + '의 키는 몇 $\\text{m}$인지 구하세요.',
          answer: ans,
          solution: '$' + aStr + ' + ' + bStr + ' = ' + ans + '(\\text{m})$이다.'
        };
      }
    }
  });

  // 묶음 16 (문항 25, 26): 소수 두 자리 수 덧셈의 단계별 세로셈 빈칸 채우기
  T.push({
    id: 'w42417',
    name: '소수 두 자리 수의 덧셈 단계별 세로셈',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const twoCarries = R.pick([false, true]);
      const a0 = R.int(1, 4), b0 = R.int(1, 3);
      const a2 = R.int(3, 9), b2 = R.int(11 - a2, 9);
      const c2 = (a2 + b2) % 10;

      if (!twoCarries) {
        const a1 = R.int(1, 5);
        const b1 = R.int(1, 7 - a1);
        const c1 = a1 + b1 + 1;
        const c0 = a0 + b0;

        const correct = '㉠ $1$, ㉡ $' + c2 + '$, ㉢ $' + c1 + '$, ㉣ $' + c0 + '$';
        const wrongs = [
          '㉠ $1$, ㉡ $' + c2 + '$, ㉢ $' + (a1 + b1) + '$, ㉣ $' + c0 + '$',
          '㉠ $1$, ㉡ $' + c1 + '$, ㉢ $' + c2 + '$, ㉣ $' + c0 + '$',
          '㉠ $1$, ㉡ $' + c2 + '$, ㉢ $' + c1 + '$, ㉣ $' + (c0 + 1) + '$',
          '㉠ $2$, ㉡ $' + c2 + '$, ㉢ $' + c1 + '$, ㉣ $' + c0 + '$'
        ];

        const ch = H.choices(R, correct, wrongs);
        const aStr = a0 + '.' + a1 + '' + a2;
        const bStr = b0 + '.' + b1 + '' + b2;
        const ansStr = c0 + '.' + c1 + '' + c2;

        return {
          question: '세로셈 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawStepCarryVertW424',
            input: { a: [a0, a1, a2], b: [b0, b1, b2], labels: ['㉠', '㉡', '㉢', '㉣'] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + aStr + ' + ' + bStr + ' = ' + ansStr + '$이므로 ㉠ $1$, ㉡ $' + c2 + '$, ㉢ $' + c1 + '$, ㉣ $' + c0 + '$이다.'
        };
      } else {
        const a1 = R.int(4, 8);
        const b1 = R.int(10 - a1, 8);
        const c1 = (a1 + b1 + 1) % 10;
        const c0 = a0 + b0 + 1;

        const correct = '㉠ $1$, ㉡ $' + c2 + '$, ㉢ $' + c1 + '$, ㉣ $1$, ㉤ $' + c0 + '$';
        const wrongs = [
          '㉠ $1$, ㉡ $' + c2 + '$, ㉢ $' + c1 + '$, ㉣ $1$, ㉤ $' + (a0 + b0) + '$',
          '㉠ $1$, ㉡ $' + c2 + '$, ㉢ $' + ((a1 + b1) % 10) + '$, ㉣ $1$, ㉤ $' + c0 + '$',
          '㉠ $1$, ㉡ $' + c1 + '$, ㉢ $' + c2 + '$, ㉣ $1$, ㉤ $' + c0 + '$',
          '㉠ $1$, ㉡ $' + c2 + '$, ㉢ $' + c1 + '$, ㉣ $2$, ㉤ $' + c0 + '$'
        ];

        const ch = H.choices(R, correct, wrongs);
        const aStr = a0 + '.' + a1 + '' + a2;
        const bStr = b0 + '.' + b1 + '' + b2;
        const ansStr = c0 + '.' + c1 + '' + c2;

        return {
          question: '세로셈 과정에서 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawStepCarryVertW424',
            input: { a: [a0, a1, a2], b: [b0, b1, b2], labels: ['㉠', '㉡', '㉢', '㉣', '㉤'] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + aStr + ' + ' + bStr + ' = ' + ansStr + '$이므로 ㉠ $1$, ㉡ $' + c2 + '$, ㉢ $' + c1 + '$, ㉣ $1$, ㉤ $' + c0 + '$이다.'
        };
      }
    }
  });

  // 묶음 17 (문항 27, 28): 모눈종이 그림을 보고 소수 한 자리 수의 뺄셈하기
  T.push({
    id: 'w42418',
    name: '모눈종이를 보고 소수 한 자리 수의 뺄셈하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const total = R.int(11, 18);
      const sub = R.int(total - 9, 9);
      const rem = total - sub;

      const tStr = (total / 10).toFixed(1);
      const subStr = (sub / 10).toFixed(1);
      const remStr = (rem / 10).toFixed(1);

      const correct = '㉠ $' + subStr + '$, ㉡ $' + remStr + '$';
      const wrongs = [
        '㉠ $' + remStr + '$, ㉡ $' + subStr + '$',
        '㉠ $' + subStr + '$, ㉡ $' + ((rem + 1) / 10).toFixed(1) + '$',
        '㉠ $' + ((sub + 1) / 10).toFixed(1) + '$, ㉡ $' + remStr + '$',
        '㉠ $' + subStr + '$, ㉡ $' + ((rem + 2) / 10).toFixed(1) + '$'
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '모눈종이 한 장의 크기가 $1$이라고 할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawGridSubW424',
          input: { total: total, sub: sub, b1: '㉠', b2: '㉡' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '색칠한 $' + tStr + '$에서 $' + subStr + '$만큼 지웠으므로 ㉠은 $' + subStr + '$, ㉡은 $' + tStr + ' - ' + subStr + ' = ' + remStr + '$이다.'
      };
    }
  });

  // 묶음 18 (문항 29): 소수 한 자리 수의 뺄셈 가로셈 (받아내림 있음)
  T.push({
    id: 'w42419',
    name: '소수 한 자리 수의 뺄셈 (가로셈)',
    pages: [29],
    level: 2,
    gen(R) {
      const a0 = R.int(2, 9);
      const b0 = R.int(1, a0 - 1);
      const a1 = R.int(1, 7);
      const b1 = R.int(a1 + 1, 9);

      const A = a0 * 10 + a1;
      const B = b0 * 10 + b1;
      const C = A - B;

      const aStr = (A / 10).toFixed(1);
      const bStr = (B / 10).toFixed(1);
      const ans = Number((C / 10).toFixed(1));

      return {
        question: '계산해 보세요.',
        figure: {
          tool: 'drawDecDiagramE144H',
          input: { mode: 'box', lines: [aStr + ' − ' + bStr] }
        },
        answer: ans,
        solution: '$' + aStr + ' - ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 19, 20 (문항 30, 31): 0.a - 0.b 세로셈 (1단계)
  T.push({
    id: 'w42420',
    name: '1보다 작은 소수 한 자리 수의 뺄셈 (세로셈)',
    pages: [30, 31],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(1, a - 1);
      const c = a - b;

      const aStr = '0.' + a;
      const bStr = '0.' + b;
      const ans = Number('0.' + c);

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '-', a: aStr, b: bStr }
        },
        answer: ans,
        solution: '$' + aStr + ' - ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 21, 22 (문항 32, 33): 소수 한 자리 수의 뺄셈 세로셈 (2단계)
  T.push({
    id: 'w42421',
    name: '소수 한 자리 수의 뺄셈 (세로셈)',
    pages: [32, 33],
    level: 2,
    gen(R) {
      const a0 = R.int(1, 8);
      const b0 = R.int(0, a0 - 1);
      const a1 = R.int(1, 7);
      const b1 = R.int(a1 + 1, 9);

      const A = a0 * 10 + a1;
      const B = b0 * 10 + b1;
      const C = A - B;

      const aStr = (A / 10).toFixed(1);
      const bStr = (B / 10).toFixed(1);
      const ans = Number((C / 10).toFixed(1));

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '-', a: aStr, b: bStr }
        },
        answer: ans,
        solution: '$' + aStr + ' - ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 23 (문항 34, 35): 계산 결과가 같은 소수의 뺄셈식 고르기 (선 잇기 변형)
  T.push({
    id: 'w42422',
    name: '계산 결과가 같은 소수의 뺄셈식 찾기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const diff = R.int(6, 28);
      let b0 = R.int(1, 3), b1 = R.int(2, 8);
      while ((diff + b1) % 10 === 0) {
        b1 = R.int(2, 8);
      }
      const B1 = b0 * 10 + b1;
      const A1 = B1 + diff;

      const givenExpr = (A1 / 10).toFixed(1) + ' − ' + (B1 / 10).toFixed(1);
      const givenTex = (A1 / 10).toFixed(1) + ' - ' + (B1 / 10).toFixed(1);
      const ansVal = (diff / 10).toFixed(1);

      let d0 = R.int(1, 4);
      if (d0 === b0) d0 = (d0 % 4) + 1;
      const d1 = R.int(1, 9);
      const B2 = d0 * 10 + d1;
      const A2 = B2 + diff;
      const correct = '$' + (A2 / 10).toFixed(1) + ' - ' + (B2 / 10).toFixed(1) + '$';

      const wrongs = [];
      const offsets = [-6, -3, -1, 1, 3, 6];
      for (const off of offsets) {
        const wDiff = diff + off;
        if (wDiff <= 0) continue;
        const wB = R.int(11, 39);
        const wA = wB + wDiff;
        wrongs.push('$' + (wA / 10).toFixed(1) + ' - ' + (wB / 10).toFixed(1) + '$');
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식과 계산 결과가 같은 식을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: { mode: 'box', lines: [givenExpr], align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + givenTex + ' = ' + ansVal + '$이고, ' + correct + ' $= ' + ansVal + '$이므로 계산 결과가 같다.'
      };
    }
  });

  // 묶음 24 (문항 36, 37): 소수 한 자리 수의 뺄셈식 4개를 계산 결과가 큰 것부터 차례로 나열하기
  T.push({
    id: 'w42423',
    name: '소수 한 자리 수의 뺄셈 결과 크기 비교',
    pages: [36, 37],
    level: 4,
    gen(R) {
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const diffs = R.sample([9, 14, 17, 21, 24, 27, 32, 36, 39, 45], 4);

      const items = [];
      for (let i = 0; i < 4; i++) {
        const d = diffs[i];
        const b0 = R.int(1, 5);
        const b1 = R.int(Math.max(2, 11 - (d % 10)), 9);
        const B = b0 * 10 + b1;
        const A = B + d;
        items.push({
          label: labels[i],
          aStr: (A / 10).toFixed(1),
          bStr: (B / 10).toFixed(1),
          val: d
        });
      }

      const line1 = items[0].label + '. ' + items[0].aStr + ' − ' + items[0].bStr + '     ' + items[1].label + '. ' + items[1].aStr + ' − ' + items[1].bStr;
      const line2 = items[2].label + '. ' + items[2].aStr + ' − ' + items[2].bStr + '     ' + items[3].label + '. ' + items[3].aStr + ' − ' + items[3].bStr;

      const sorted = items.slice().sort((x, y) => y.val - x.val);
      const correct = sorted.map(x => x.label).join(', ');

      const wrongs = [
        sorted.slice().reverse().map(x => x.label).join(', '),
        [sorted[0].label, sorted[2].label, sorted[1].label, sorted[3].label].join(', '),
        [sorted[1].label, sorted[0].label, sorted[2].label, sorted[3].label].join(', '),
        [sorted[0].label, sorted[1].label, sorted[3].label, sorted[2].label].join(', ')
      ];

      const ch = H.choices(R, correct, wrongs);
      const solParts = items.map(it => it.label + ': $' + (it.val / 10).toFixed(1) + '$');
      return {
        question: '계산 결과가 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: { mode: 'box', lines: [line1, line2], align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: solParts.join(', ') + '이므로 계산 결과가 큰 것부터 차례로 나열하면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 25 (문항 38, 39): 누가/어느 것을 몇 kg 더 많이 주웠는지/샀는지 고르기
  T.push({
    id: 'w42424',
    name: '소수 한 자리 수의 뺄셈 비교 문장제',
    pages: [38, 39],
    level: 4,
    gen(R) {
      const isKids = R.pick([true, false]);

      if (isKids) {
        const names = R.sample(['혁주', '세아', '민호', '지아', '도윤', '서우'], 2);
        const n1 = names[0], n2 = names[1];
        const item = R.pick(['밤', '도토리', '고구마', '감자']);

        const v1 = R.pick([11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24]);
        let v2 = R.int(5, 19);
        while (v1 === v2 || v2 % 10 === 0) {
          v2 = R.int(5, 19);
        }

        const s1 = (v1 / 10).toFixed(1);
        const s2 = (v2 / 10).toFixed(1);
        const winner = v1 > v2 ? n1 : n2;
        const loser = v1 > v2 ? n2 : n1;
        const diffStr = (Math.abs(v1 - v2) / 10).toFixed(1);
        const sumStr = ((v1 + v2) / 10).toFixed(1);

        const correct = winner + ', $' + diffStr + '\\text{ kg}$';
        const wrongs = [
          loser + ', $' + diffStr + '\\text{ kg}$',
          n1 + ', $' + s1 + '\\text{ kg}$',
          n2 + ', $' + s2 + '\\text{ kg}$',
          winner + ', $' + sumStr + '\\text{ kg}$'
        ];

        const ch = H.choices(R, correct, wrongs);
        return {
          question: item + H.josa(item, '을를') + ' ' + nm(n1) + '는 $' + s1 + '\\text{ kg}$ 주웠고, ' + nm(n2) + '는 $' + s2 + '\\text{ kg}$ 주웠습니다. ' + nm(n1) + '와 ' + nm(n2) + ' 중에서 누가 주운 ' + item + H.josa(item, '이가') + ' 몇 $\\text{kg}$ 더 많은지 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + (Math.max(v1, v2) / 10).toFixed(1) + ' - ' + (Math.min(v1, v2) / 10).toFixed(1) + ' = ' + diffStr + '(\\text{kg})$이므로 ' + nm(winner) + '가 주운 ' + item + H.josa(item, '이가') + ' $' + diffStr + '\\text{ kg}$ 더 많다.'
        };
      } else {
        const person = R.pick(['정은', '수민', '현우', '지혜']);
        const meats = R.pick([['쇠고기', '돼지고기'], ['닭고기', '오리고기'], ['사과', '배']]);
        const m1 = meats[0], m2 = meats[1];

        const v1 = R.int(3, 9);
        let v2 = R.int(3, 9);
        while (v1 === v2) {
          v2 = R.int(3, 9);
        }

        const s1 = (v1 / 10).toFixed(1);
        const s2 = (v2 / 10).toFixed(1);
        const moreMeat = v1 > v2 ? m1 : m2;
        const lessMeat = v1 > v2 ? m2 : m1;
        const diffStr = (Math.abs(v1 - v2) / 10).toFixed(1);
        const sumStr = ((v1 + v2) / 10).toFixed(1);

        const correct = moreMeat + ', $' + diffStr + '\\text{ kg}$';
        const wrongs = [
          lessMeat + ', $' + diffStr + '\\text{ kg}$',
          m1 + ', $' + s1 + '\\text{ kg}$',
          m2 + ', $' + s2 + '\\text{ kg}$',
          moreMeat + ', $' + sumStr + '\\text{ kg}$'
        ];

        const ch = H.choices(R, correct, wrongs);
        return {
          question: nm(person) + '가 시장에 가서 ' + m1 + ' $' + s1 + '\\text{ kg}$과 ' + m2 + ' $' + s2 + '\\text{ kg}$을 샀습니다. ' + nm(person) + '는 어느 것을 몇 $\\text{kg}$ 더 많이 샀는지 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + (Math.max(v1, v2) / 10).toFixed(1) + ' - ' + (Math.min(v1, v2) / 10).toFixed(1) + ' = ' + diffStr + '(\\text{kg})$이므로 ' + moreMeat + H.josa(moreMeat, '을를') + ' $' + diffStr + '\\text{ kg}$ 더 많이 샀다.'
        };
      }
    }
  });

  // 묶음 26 (문항 40, 41): 수직선을 보고 소수 두 자리 수의 뺄셈하기
  T.push({
    id: 'w42425',
    name: '수직선을 보고 소수 두 자리 수의 뺄셈하기',
    pages: [40, 41],
    level: 3,
    gen(R) {
      const a1 = R.int(2, 3);
      const a2 = R.int(3, 9);
      const b1 = R.int(1, a1 - 1);
      const b2 = R.int(1, a2 - 1);

      const a = a1 * 10 + a2;
      const b = b1 * 10 + b2;
      const c = a - b;

      const stepLabel = R.pick([5, 10]);
      const aStr = (a / 100).toFixed(2);
      const bStr = (b / 100).toFixed(2);
      const ans = Number((c / 100).toFixed(2));

      return {
        question: '수직선을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSubNumberLineW424',
          input: { a: a, b: b, stepLabel: stepLabel, blank: '□' }
        },
        answer: ans,
        solution: '$' + aStr + ' - ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 27 (문항 42, 43): 0.ab - 0.cd 가로셈 (받아내림 없는 소수 두 자리 수의 뺄셈)
  T.push({
    id: 'w42426',
    name: '소수 두 자리 수의 뺄셈 (가로셈, 받아내림 없음)',
    pages: [42, 43],
    level: 1,
    gen(R) {
      const a1 = R.int(3, 9);
      const b1 = R.int(1, a1 - 1);
      const a2 = R.int(3, 9);
      const b2 = R.int(1, a2 - 1);

      const A = a1 * 10 + a2;
      const B = b1 * 10 + b2;
      const C = A - B;

      const aStr = (A / 100).toFixed(2);
      const bStr = (B / 100).toFixed(2);
      const ans = Number((C / 100).toFixed(2));

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawDecDiagramE144H',
          input: { mode: 'box', lines: [aStr + ' − ' + bStr] }
        },
        answer: ans,
        solution: '$' + aStr + ' - ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 28 (문항 44): (소수 한 자리 수) - (소수 두 자리 수) 세로셈
  T.push({
    id: 'w42427',
    name: '자릿수가 다른 소수의 뺄셈 (세로셈)',
    pages: [44],
    level: 3,
    gen(R) {
      const a0 = R.int(4, 9);
      const b0 = R.int(1, a0 - 1);
      const a1 = R.int(3, 9);
      const b1 = R.int(1, a1 - 1);
      const b2 = R.int(1, 9);

      const A = a0 * 100 + a1 * 10;
      const B = b0 * 100 + b1 * 10 + b2;
      const C = A - B;

      const aStr = (A / 100).toFixed(1);
      const bStr = (B / 100).toFixed(2);
      const ans = Number((C / 100).toFixed(2));

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '-', a: aStr, b: bStr }
        },
        answer: ans,
        solution: '$' + aStr + ' - ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 29 (문항 45, 46): 소수점 자리를 맞추지 않은 잘못된 소수 뺄셈 세로셈 바르게 계산하기
  T.push({
    id: 'w42428',
    name: '잘못된 소수의 뺄셈 세로셈 바르게 계산하기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const a0 = R.int(4, 9);
      const a1 = R.int(2, 7);
      const a2 = R.int(3, 8);
      const b0 = R.int(1, a0 - 2);
      const b1 = R.int(a1 + 1, 9);

      const A = a0 * 100 + a1 * 10 + a2;
      const B_true = b0 * 100 + b1 * 10;
      const B_wrong = b0 * 10 + b1;

      const C_true = A - B_true;
      const C_wrong = A - B_wrong;

      const aStr = (A / 100).toFixed(2);
      const bStr = (B_true / 100).toFixed(1);
      const wrongStr = (C_wrong / 100).toFixed(2);
      const ans = Number((C_true / 100).toFixed(2));

      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산한 값을 쓰세요.',
        figure: {
          tool: 'drawDecWrongFixE146H',
          input: { op: '-', a: aStr, b: bStr, wrong: wrongStr }
        },
        answer: ans,
        solution: '소수점의 자리를 맞추어 계산해야 하므로 $' + aStr + ' - ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 30 (문항 47, 48): 자릿수가 다른 소수의 뺄셈 계산 결과 크기 비교 (3단계)
  T.push({
    id: 'w42429',
    name: '자릿수가 다른 소수의 뺄셈 결과 크기 비교 (3단계)',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const leftTwoDec = R.pick([true, false]);
      let lExpr, rExpr, lStr, rStr, lVal, rVal;

      if (leftTwoDec) {
        const a0 = R.int(5, 9), a1 = R.int(1, 7), a2 = R.int(1, 9);
        const b0 = R.int(1, a0 - 2), b1 = R.int(a1 + 1, 9);
        const A = a0 * 100 + a1 * 10 + a2;
        const B = b0 * 100 + b1 * 10;
        lVal = A - B;
        lExpr = (A / 100).toFixed(2) + ' - ' + (B / 100).toFixed(1);
        lStr = (A / 100).toFixed(2) + ' − ' + (B / 100).toFixed(1);

        const c0 = R.int(5, 9), c1 = R.int(2, 8);
        const d0 = R.int(1, c0 - 2), d1 = R.int(1, 9), d2 = R.int(1, 9);
        const C = c0 * 100 + c1 * 10;
        const D = d0 * 100 + d1 * 10 + d2;
        rVal = C - D;
        rExpr = (C / 100).toFixed(1) + ' - ' + (D / 100).toFixed(2);
        rStr = (C / 100).toFixed(1) + ' − ' + (D / 100).toFixed(2);
      } else {
        const a0 = R.int(5, 9), a1 = R.int(2, 8);
        const b0 = R.int(1, a0 - 2), b1 = R.int(1, 9), b2 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10;
        const B = b0 * 100 + b1 * 10 + b2;
        lVal = A - B;
        lExpr = (A / 100).toFixed(1) + ' - ' + (B / 100).toFixed(2);
        lStr = (A / 100).toFixed(1) + ' − ' + (B / 100).toFixed(2);

        const c0 = R.int(5, 9), c1 = R.int(2, 8), c2 = R.int(1, 9);
        const d0 = R.int(1, c0 - 2), d1 = R.int(1, 9);
        const C = c0 * 100 + c1 * 10 + c2;
        const D = d0 * 100 + d1 * 10;
        rVal = C - D;
        rExpr = (C / 100).toFixed(2) + ' - ' + (D / 100).toFixed(1);
        rStr = (C / 100).toFixed(2) + ' − ' + (D / 100).toFixed(1);
      }

      if (lVal === rVal) {
        rVal += 15;
      }

      const sign = lVal > rVal ? '>' : '<';
      const wSign = lVal > rVal ? '<' : '>';
      const lAns = Number((lVal / 100).toFixed(2));
      const rAns = Number((rVal / 100).toFixed(2));

      const correct = '$' + lExpr + ' ' + sign + ' ' + rExpr + '$';
      const wrongs = [
        '$' + lExpr + ' ' + wSign + ' ' + rExpr + '$',
        '$' + lExpr + ' = ' + rExpr + '$',
        '$' + lAns + ' ' + wSign + ' ' + rAns + '$',
        '$' + lAns + ' = ' + rAns + '$'
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: { mode: 'box', lines: [lStr + '   ○   ' + rStr], align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + lExpr + ' = ' + lAns + '$, $' + rExpr + ' = ' + rAns + '$이므로 $' + lExpr + ' ' + sign + ' ' + rExpr + '$이다.'
      };
    }
  });

  return {
    unit: 'w424',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w424',e)}}
