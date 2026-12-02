// ---- e305b
if(!CALLS['e305b']){CALLS['e305b']=1;try{
/**
 * drawTensMulBoxe305b(input) : (몇십)×(몇십)에서 앞자리 수끼리 곱하는 화살표와 0 2개 연결 화살표가 있는 가로셈 빈칸 그림을 그린다.
 * - 필드: a (2~9, 첫째 몇십의 십의 자리), b (2~9, 둘째 몇십의 십의 자리), blank ('□'|'㉠' 등, 기본 '□')
 * - 예시: { "a": 2, "b": 7, "blank": "□" }
 */
function drawTensMulBoxe305b(input) {
  const a = Number(input && input.a) || 2;
  const b = Number(input && input.b) || 7;
  const blank = (input && input.blank) != null ? String(input.blank) : '□';
  const W = 250, H = 96;
  const yText = 50;
  const xA = 26, xA0 = 40, xMul = 57, xB = 74, xB0 = 88, xEq = 106;
  const boxX = 122, boxY = 26, boxW = 48, boxH = 34;
  const xR01 = 180, xR02 = 194, xR0Mid = 187;
  const yTopLine = 14, yBotLine = 78;

  const isBlank = blank === '□' || blank === '';
  const boxFill = isBlank ? '#FFFFFF' : '#D9F0E9';

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<g font-family="Pretendard, Malgun Gothic, sans-serif" font-weight="700" fill="#1B3A5B" text-anchor="middle">';

  // 위쪽 화살표: 0 두 개 -> 오른쪽 00 위
  s += '<path d="M ' + xA0 + ' 28 L ' + xA0 + ' ' + yTopLine + ' L ' + xR0Mid + ' ' + yTopLine + ' L ' + xR0Mid + ' 25" fill="none" stroke="#176E5C" stroke-width="1.8"/>';
  s += '<line x1="' + xB0 + '" y1="28" x2="' + xB0 + '" y2="' + yTopLine + '" stroke="#176E5C" stroke-width="1.8"/>';
  s += '<polygon points="' + xR0Mid + ',30 ' + (xR0Mid - 4) + ',22 ' + (xR0Mid + 4) + ',22" fill="#176E5C"/>';

  // 아래쪽 화살표: 앞자리 두 수 -> 빈칸 아래
  const boxMidX = boxX + boxW / 2;
  s += '<path d="M ' + xA + ' 58 L ' + xA + ' ' + yBotLine + ' L ' + boxMidX + ' ' + yBotLine + ' L ' + boxMidX + ' 66" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
  s += '<line x1="' + xB + '" y1="58" x2="' + xB + '" y2="' + yBotLine + '" stroke="#ED764B" stroke-width="1.8"/>';
  s += '<polygon points="' + boxMidX + ',61 ' + (boxMidX - 4) + ',69 ' + (boxMidX + 4) + ',69" fill="#ED764B"/>';

  // 수식 글자
  s += '<text x="' + xA + '" y="' + yText + '" font-size="21">' + a + '</text>';
  s += '<text x="' + xA0 + '" y="' + yText + '" font-size="21">0</text>';
  s += '<text x="' + xMul + '" y="' + yText + '" font-size="20">×</text>';
  s += '<text x="' + xB + '" y="' + yText + '" font-size="21">' + b + '</text>';
  s += '<text x="' + xB0 + '" y="' + yText + '" font-size="21">0</text>';
  s += '<text x="' + xEq + '" y="' + yText + '" font-size="21">=</text>';

  // 빈칸 상자
  s += '<rect x="' + boxX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" rx="5" fill="' + boxFill + '" stroke="#176E5C" stroke-width="2"/>';
  if (!isBlank) {
    s += '<text x="' + boxMidX + '" y="' + (boxY + 24) + '" font-size="19" fill="#E2553A">' + blank + '</text>';
  }

  // 뒤쪽 00
  s += '<text x="' + xR01 + '" y="' + yText + '" font-size="21">0</text>';
  s += '<text x="' + xR02 + '" y="' + yText + '" font-size="21">0</text>';

  s += '</g></svg>';
  return s;
}

/**
 * drawColMulFlowe305b(input) : 왼쪽 세로 4칸의 수에 위쪽 호 화살표의 수를 곱해 오른쪽 세로 4칸에 적는 표를 그린다.
 * - 필드: op (예: '× 20'), left (길이 4 배열), right (길이 4 배열, '□' 또는 '㉠' 등)
 * - 예시: { "op": "× 20", "left": [60, 70, 90, 50], "right": ["㉠", "㉡", "㉢", "㉣"] }
 */
function drawColMulFlowe305b(input) {
  const op = (input && input.op) != null ? String(input.op) : '× 20';
  const left = (input && Array.isArray(input.left)) ? input.left : [60, 70, 90, 50];
  const right = (input && Array.isArray(input.right)) ? input.right : ['㉠', '㉡', '㉢', '㉣'];
  const W = 250, H = 224;
  const lx = 30, rx = 142, bw = 76, bh = 36, y0 = 56, gap = 40;

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<g font-family="Pretendard, Malgun Gothic, sans-serif" font-weight="700" fill="#1B3A5B" text-anchor="middle">';

  // 위쪽 호 화살표와 연산 배지
  const lMid = lx + bw / 2, rMid = rx + bw / 2, cMid = (lMid + rMid) / 2;
  s += '<path d="M ' + lMid + ' 48 Q ' + cMid + ' 6 ' + (rMid - 4) + ' 44" fill="none" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + rMid + ',50 ' + (rMid - 11) + ',38 ' + (rMid + 3) + ',36" fill="#176E5C"/>';
  s += '<rect x="' + (cMid - 34) + '" y="12" width="68" height="28" rx="14" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="' + cMid + '" y="32" font-size="17">' + op + '</text>';

  for (let i = 0; i < 4; i++) {
    const y = y0 + i * gap;
    const lv = left[i] != null ? String(left[i]) : '';
    const rv = right[i] != null ? String(right[i]) : '';
    const rBlank = rv === '□' || rv === '';

    s += '<rect x="' + lx + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
    s += '<text x="' + lMid + '" y="' + (y + 24) + '" font-size="18">' + lv + '</text>';

    s += '<rect x="' + rx + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    if (!rBlank) {
      const isSym = /^[㉠-㉭]$/.test(rv);
      s += '<text x="' + rMid + '" y="' + (y + 24) + '" font-size="18" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + rv + '</text>';
    }
  }

  s += '</g></svg>';
  return s;
}

/**
 * drawGridCrossMule305b(input) : 2×2 수 격자의 가로 곱(오른쪽 2칸)과 세로 곱(아래쪽 2칸)을 구하는 표를 그린다.
 * - 필드: grid ([[a,b],[c,d]]), right ([r1,r2]), bot ([b1,b2])
 * - 예시: { "grid": [[37, 20], [80, 76]], "right": ["㉠", "㉡"], "bot": ["㉢", "㉣"] }
 */
function drawGridCrossMule305b(input) {
  const g = (input && input.grid) || [[37, 20], [80, 76]];
  const right = (input && input.right) || ['㉠', '㉡'];
  const bot = (input && input.bot) || ['㉢', '㉣'];
  const W = 280, H = 206;
  const x0 = 56, y0 = 46, cw = 68, ch = 46;

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<g font-family="Pretendard, Malgun Gothic, sans-serif" font-weight="700" fill="#1B3A5B" text-anchor="middle">';

  // 위쪽 가로 화살표와 ×
  const topY = 22;
  s += '<line x1="' + (x0 + 8) + '" y1="' + topY + '" x2="' + (x0 + cw * 2 - 14) + '" y2="' + topY + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + (x0 + cw * 2 - 4) + ',' + topY + ' ' + (x0 + cw * 2 - 18) + ',' + (topY - 7) + ' ' + (x0 + cw * 2 - 18) + ',' + (topY + 7) + '" fill="#176E5C"/>';
  s += '<circle cx="' + (x0 + cw) + '" cy="' + topY + '" r="12" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="' + (x0 + cw) + '" y="' + (topY + 6) + '" font-size="17">×</text>';

  // 왼쪽 세로 화살표와 ×
  const leftX = 28;
  s += '<line x1="' + leftX + '" y1="' + (y0 + 8) + '" x2="' + leftX + '" y2="' + (y0 + ch * 2 - 14) + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + leftX + ',' + (y0 + ch * 2 - 4) + ' ' + (leftX - 7) + ',' + (y0 + ch * 2 - 18) + ' ' + (leftX + 7) + ',' + (y0 + ch * 2 - 18) + '" fill="#176E5C"/>';
  s += '<circle cx="' + leftX + '" cy="' + (y0 + ch) + '" r="12" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="' + leftX + '" y="' + (y0 + ch + 6) + '" font-size="17">×</text>';

  // 2x2 수 칸
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 30) + '" font-size="19">' + g[r][c] + '</text>';
    }
  }

  // 오른쪽 결과 2칸
  for (let r = 0; r < 2; r++) {
    const x = x0 + 2 * cw, y = y0 + r * ch;
    const rv = right[r] != null ? String(right[r]) : '';
    const isBlank = rv === '□' || rv === '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    if (!isBlank) {
      const isSym = /^[㉠-㉭]$/.test(rv);
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 30) + '" font-size="18" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + rv + '</text>';
    }
  }

  // 아래쪽 결과 2칸
  for (let c = 0; c < 2; c++) {
    const x = x0 + c * cw, y = y0 + 2 * ch;
    const bv = bot[c] != null ? String(bot[c]) : '';
    const isBlank = bv === '□' || bv === '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    if (!isBlank) {
      const isSym = /^[㉠-㉭]$/.test(bv);
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 30) + '" font-size="18" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + bv + '</text>';
    }
  }

  s += '</g></svg>';
  return s;
}

/**
 * drawPartialVertStepsE305b(input) : 부분곱 2줄과 합계 1줄, 오른쪽 화살표 설명(고정 또는 빈칸)이 있는 세로셈 그림을 그린다.
 * - 필드:
 *   - top: 위쪽 수 (한 자리 수 또는 두 자리 수, 예: 2 또는 13)
 *   - bot: 아래쪽 두 자리 수 (예: 76 또는 25)
 *   - p1: 첫째 부분곱 문자열/기호 (예: '㉠')
 *   - p2: 둘째 부분곱 문자열/기호 (예: '㉡')
 *   - sum: 합계 문자열/기호 (예: '㉢')
 *   - hintMode: 'given' | 'blank' ('given'이면 (top×일), (top×십0) 표시, 'blank'이면 (top×[h1]), (top×[h2]) 표시)
 *   - h1, h2: hintMode가 'blank'일 때 괄호 안 빈칸 기호 (예: '㉠', '㉡')
 * - 예시: { "top": 2, "bot": 76, "p1": "㉠", "p2": "㉡", "sum": "㉢", "hintMode": "given" }
 */
function drawPartialVertStepsE305b(input) {
  const top = Number(input && input.top) || 2;
  const bot = Number(input && input.bot) || 76;
  const p1 = (input && input.p1) != null ? String(input.p1) : '㉠';
  const p2 = (input && input.p2) != null ? String(input.p2) : '㉡';
  const sum = (input && input.sum) != null ? String(input.sum) : '㉢';
  const hintMode = (input && input.hintMode) || 'given';
  const h1 = (input && input.h1) != null ? String(input.h1) : '㉠';
  const h2 = (input && input.h2) != null ? String(input.h2) : '㉡';

  const topT = top >= 10 ? Math.floor(top / 10) : '';
  const topO = top % 10;
  const botT = Math.floor(bot / 10);
  const botO = bot % 10;

  const W = 286, H = 222;
  const x0 = 28, cw = 32;
  const yTop = 34, yBot = 66, yLine1 = 78;
  const yBox1 = 86, yBox2 = 126, yLine2 = 168, yBox3 = 176;
  const boxW = cw * 3 - 4, boxH = 32;

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<g font-family="Pretendard, Malgun Gothic, sans-serif" font-weight="700" fill="#1B3A5B" text-anchor="middle">';

  // 위쪽 두 줄 (피승수, 승수)
  if (topT !== '') {
    s += '<text x="' + (x0 + cw * 1.5) + '" y="' + yTop + '" font-size="21">' + topT + '</text>';
  }
  s += '<text x="' + (x0 + cw * 2.5) + '" y="' + yTop + '" font-size="21">' + topO + '</text>';
  s += '<text x="' + (x0 + cw * 0.5) + '" y="' + yBot + '" font-size="20">×</text>';
  s += '<text x="' + (x0 + cw * 1.5) + '" y="' + yBot + '" font-size="21">' + botT + '</text>';
  s += '<text x="' + (x0 + cw * 2.5) + '" y="' + yBot + '" font-size="21">' + botO + '</text>';

  s += '<line x1="' + x0 + '" y1="' + yLine1 + '" x2="' + (x0 + cw * 3) + '" y2="' + yLine1 + '" stroke="#1B3A5B" stroke-width="2"/>';

  // 부분곱 및 합계 상자 3줄
  function drawRowBox(y, label) {
    const isBlank = label === '□' || label === '';
    s += '<rect x="' + (x0 + 2) + '" y="' + y + '" width="' + boxW + '" height="' + boxH + '" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    if (!isBlank) {
      const isSym = /^[㉠-㉭]$/.test(label);
      s += '<text x="' + (x0 + 2 + boxW / 2) + '" y="' + (y + 23) + '" font-size="18" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + label + '</text>';
    }
  }

  drawRowBox(yBox1, p1);
  drawRowBox(yBox2, p2);
  s += '<line x1="' + x0 + '" y1="' + yLine2 + '" x2="' + (x0 + cw * 3) + '" y2="' + yLine2 + '" stroke="#1B3A5B" stroke-width="2"/>';
  drawRowBox(yBox3, sum);

  // 오른쪽 화살표와 힌트 식
  const ax1 = x0 + cw * 3 + 6, ax2 = ax1 + 18;
  function drawHint(yCenter, factorVal, symLabel) {
    s += '<line x1="' + ax2 + '" y1="' + yCenter + '" x2="' + (ax1 + 4) + '" y2="' + yCenter + '" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<polygon points="' + ax1 + ',' + yCenter + ' ' + (ax1 + 7) + ',' + (yCenter - 4) + ' ' + (ax1 + 7) + ',' + (yCenter + 4) + '" fill="#ED764B"/>';
    if (hintMode === 'given') {
      s += '<text x="' + (ax2 + 4) + '" y="' + (yCenter + 6) + '" font-size="18" text-anchor="start">(' + top + ' × ' + factorVal + ')</text>';
    } else {
      const prefix = '(' + top + ' × ';
      const px = ax2 + 4;
      s += '<text x="' + px + '" y="' + (yCenter + 6) + '" font-size="18" text-anchor="start">' + prefix + '</text>';
      const bx = px + (top >= 10 ? 54 : 44);
      const bw = 34, bh = 28;
      const isBlank = symLabel === '□' || symLabel === '';
      s += '<rect x="' + bx + '" y="' + (yCenter - 14) + '" width="' + bw + '" height="' + bh + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
      if (!isBlank) {
        s += '<text x="' + (bx + bw / 2) + '" y="' + (yCenter + 6) + '" font-size="17" fill="#E2553A">' + symLabel + '</text>';
      }
      s += '<text x="' + (bx + bw + 3) + '" y="' + (yCenter + 6) + '" font-size="18" text-anchor="start">)</text>';
    }
  }

  drawHint(yBox1 + boxH / 2, botO, h1);
  drawHint(yBox2 + boxH / 2, botT * 10, h2);

  s += '</g></svg>';
  return s;
}

const NEW_TOOLS = {
  drawTensMulBoxe305b: function (input) { return drawTensMulBoxe305b(input); },
  drawColMulFlowe305b: function (input) { return drawColMulFlowe305b(input); },
  drawGridCrossMule305b: function (input) { return drawGridCrossMule305b(input); },
  drawPartialVertStepsE305b: function (input) { return drawPartialVertStepsE305b(input); }
};

REGISTER((function (H) {
  const T = [];

  // e305b01: p.1 (몇십)×(몇십) 원리 - 화살표 가로셈 빈칸
  T.push({
    id: 'e305b01',
    name: '(몇십)×(몇십)의 계산 원리 - 빈칸 채우기',
    pages: [1],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const ans = a * b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTensMulBoxe305b',
          input: { a: a, b: b, blank: '□' }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이므로 $' + (a * 10) + ' \\times ' + (b * 10) + ' = ' + (ans * 100) + '$이다. 따라서 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // e305b02: p.2~3 (몇십)×(몇십) 세로셈
  T.push({
    id: 'e305b02',
    name: '(몇십)×(몇십) 세로셈',
    pages: [2, 3],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const A = a * 10;
      const B = b * 10;
      const ans = A * B;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE86H',
          input: { mode: 'gridVert', a: [a, 0], b: [b, 0], dashed: false }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + (a * b) + '$에 $0$을 $2$개 붙이면 $' + A + ' \\times ' + B + ' = ' + ans + '$이다.'
      };
    }
  });

  // e305b03: p.4 (몇십)×(몇십) 세로 표 화살표 연산
  T.push({
    id: 'e305b03',
    name: '(몇십)×(몇십) 표 채우기',
    pages: [4],
    level: 2,
    gen(R) {
      const mult = R.int(2, 9) * 10;
      const pool = [20, 30, 40, 50, 60, 70, 80, 90];
      const left = R.sample(pool, 4);
      const r0 = left[0] * mult, r1 = left[1] * mult, r2 = left[2] * mult, r3 = left[3] * mult;
      const correct = r0 + ', ' + r1 + ', ' + r2 + ', ' + r3;
      const wrongs = [
        (r0 / 10) + ', ' + (r1 / 10) + ', ' + (r2 / 10) + ', ' + (r3 / 10),
        (r0 + 100) + ', ' + r1 + ', ' + r2 + ', ' + r3,
        r0 + ', ' + (r1 + 100) + ', ' + r2 + ', ' + r3,
        r0 + ', ' + r1 + ', ' + (r2 + 200) + ', ' + r3,
        r0 + ', ' + r1 + ', ' + r2 + ', ' + (r3 + 100),
        r1 + ', ' + r0 + ', ' + r2 + ', ' + r3
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawColMulFlowe305b',
          input: { op: '× ' + mult, left: left, right: ['㉠', '㉡', '㉢', '㉣'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + left[0] + ' \\times ' + mult + ' = ' + r0 + '$, $' + left[1] + ' \\times ' + mult + ' = ' + r1 + '$, $' + left[2] + ' \\times ' + mult + ' = ' + r2 + '$, $' + left[3] + ' \\times ' + mult + ' = ' + r3 + '$이다.'
      };
    }
  });

  // e305b04: p.5 (몇십몇)×(몇십) 단계별 계산 원리
  T.push({
    id: 'e305b04',
    name: '(몇십몇)×(몇십)의 계산 과정 빈칸 채우기',
    pages: [5],
    level: 2,
    gen(R) {
      const a = R.pick([
        21, 22, 23, 24, 26, 27, 28, 29,
        31, 32, 33, 34, 36, 37, 38, 39,
        41, 42, 43, 45, 46, 47, 48, 49,
        52, 53, 54, 56, 57, 58,
        61, 62, 63, 64, 67, 68,
        72, 73, 74, 76, 78,
        81, 82, 83, 84
      ]);
      const b = R.int(2, 9);
      const B = b * 10;
      const method = R.int(1, 2);
      let lines, v1, v2, sol;
      if (method === 1) {
        v1 = a * b;
        v2 = v1 * 10;
        lines = [
          a + ' × ' + B + ' = ' + a + ' × ' + b + ' × 10',
          '= [㉠] × 10',
          '= [㉡]'
        ];
        sol = '$' + a + ' \\times ' + b + ' = ' + v1 + '$이므로 ㉠은 $' + v1 + '$이고, $' + v1 + ' \\times 10 = ' + v2 + '$이므로 ㉡은 $' + v2 + '$이다.';
      } else {
        v1 = a * 10;
        v2 = v1 * b;
        lines = [
          a + ' × ' + B + ' = ' + a + ' × 10 × ' + b,
          '= [㉠] × ' + b,
          '= [㉡]'
        ];
        sol = '$' + a + ' \\times 10 = ' + v1 + '$이므로 ㉠은 $' + v1 + '$이고, $' + v1 + ' \\times ' + b + ' = ' + v2 + '$이므로 ㉡은 $' + v2 + '$이다.';
      }
      const correct = '㉠ ' + v1 + ', ㉡ ' + v2;
      const wrongs = [
        '㉠ ' + (v1 + 10) + ', ㉡ ' + v2,
        '㉠ ' + v1 + ', ㉡ ' + (v2 + 100),
        '㉠ ' + (a * b) + ', ㉡ ' + (a * b),
        '㉠ ' + (v1 + b) + ', ㉡ ' + (v2 + b * 10),
        '㉠ ' + (v1 - 10) + ', ㉡ ' + (v2 - 100),
        '㉠ ' + v2 + ', ㉡ ' + v1
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE86H',
          input: { mode: 'eqSteps', lines: lines, boxed: true, alignLeft: true }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // e305b05: p.6~7 (몇십몇)×(몇십) 가로셈
  T.push({
    id: 'e305b05',
    name: '(몇십몇)×(몇십) 가로셈',
    pages: [6, 7],
    level: 1,
    gen(R) {
      const tens = R.int(1, 9);
      const ones = R.int(1, 9);
      const a = tens * 10 + ones;
      const b = R.int(2, 9) * 10;
      const ans = a * b;
      const color = R.pick(['파랑', '초록', '노랑', '분홍']);
      return {
        question: '다음을 계산하세요.\n$' + a + ' \\times ' + b + ' = $ □',
        figure: {
          tool: 'drawMulDiagramE87H',
          input: { mode: 'ribbonOp', cells: [String(a), '× ' + b, '□'], color: color }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + (b / 10) + ' = ' + (a * (b / 10)) + '$에 $0$을 $1$개 붙이면 $' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // e305b06: p.8 (몇십몇)×(몇십) 가로·세로 곱셈 격자
  T.push({
    id: 'e305b06',
    name: '(몇십몇)×(몇십) 가로·세로 곱셈 표',
    pages: [8],
    level: 3,
    gen(R) {
      const m1 = R.int(1, 8) * 10 + R.int(1, 9);
      const t1 = R.int(2, 9) * 10;
      const t2 = R.int(2, 9) * 10;
      const m2 = R.int(1, 8) * 10 + R.int(1, 9);
      const r1 = m1 * t1;
      const r2 = t2 * m2;
      const b1 = m1 * t2;
      const b2 = t1 * m2;
      const correct = r1 + ', ' + r2 + ', ' + b1 + ', ' + b2;
      const wrongs = [
        r1 + ', ' + r2 + ', ' + b2 + ', ' + b1,
        b1 + ', ' + b2 + ', ' + r1 + ', ' + r2,
        (r1 + 100) + ', ' + r2 + ', ' + b1 + ', ' + b2,
        r1 + ', ' + (r2 + 100) + ', ' + b1 + ', ' + b2,
        r1 + ', ' + r2 + ', ' + (b1 + 100) + ', ' + b2,
        r1 + ', ' + r2 + ', ' + b1 + ', ' + (b2 + 100)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawGridCrossMule305b',
          input: {
            grid: [[m1, t1], [t2, m2]],
            right: ['㉠', '㉡'],
            bot: ['㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가로로 곱하면 ㉠ $= ' + m1 + ' \\times ' + t1 + ' = ' + r1 + '$, ㉡ $= ' + t2 + ' \\times ' + m2 + ' = ' + r2 + '$이고, 세로로 곱하면 ㉢ $= ' + m1 + ' \\times ' + t2 + ' = ' + b1 + '$, ㉣ $= ' + t1 + ' \\times ' + m2 + ' = ' + b2 + '$이다.'
      };
    }
  });

  // e305b07: p.9 (1)~(2) (몇)×(몇십몇) 부분곱 세로셈 (괄호 식 제시)
  T.push({
    id: 'e305b07',
    name: '(몇)×(몇십몇)의 계산 원리 - 부분곱 채우기',
    pages: [9],
    level: 2,
    gen(R) {
      const top = R.int(2, 9);
      const botT = R.int(2, 8);
      const botO = R.int(2, 9);
      const bot = botT * 10 + botO;
      const p1 = top * botO;
      const p2 = top * botT * 10;
      const sum = p1 + p2;
      const correct = '㉠ ' + p1 + ', ㉡ ' + p2 + ', ㉢ ' + sum;
      const wrongs = [
        '㉠ ' + p1 + ', ㉡ ' + (top * botT) + ', ㉢ ' + (p1 + top * botT),
        '㉠ ' + p2 + ', ㉡ ' + p1 + ', ㉢ ' + sum,
        '㉠ ' + (p1 + top) + ', ㉡ ' + p2 + ', ㉢ ' + (sum + top),
        '㉠ ' + p1 + ', ㉡ ' + (p2 + 10) + ', ㉢ ' + (sum + 10),
        '㉠ ' + p1 + ', ㉡ ' + p2 + ', ㉢ ' + (sum + 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPartialVertStepsE305b',
          input: { top: top, bot: bot, p1: '㉠', p2: '㉡', sum: '㉢', hintMode: 'given' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + top + ' \\times ' + botO + ' = ' + p1 + '$, ㉡은 $' + top + ' \\times ' + (botT * 10) + ' = ' + p2 + '$이고, 두 수를 더하면 ㉢은 $' + p1 + ' + ' + p2 + ' = ' + sum + '$이다.'
      };
    }
  });

  // e305b08: p.9 (3)~(6) (몇)×(몇십몇) 부분곱 세로셈 (괄호 안도 빈칸)
  T.push({
    id: 'e305b08',
    name: '(몇)×(몇십몇)의 계산 원리 - 곱하는 수와 부분곱 채우기',
    pages: [9],
    level: 2,
    gen(R) {
      const top = R.int(2, 9);
      const botT = R.int(2, 8);
      const botO = R.int(2, 9);
      const bot = botT * 10 + botO;
      const p1 = top * botO;
      const p2 = top * botT * 10;
      const sum = p1 + p2;
      const h1 = botO;
      const h2 = botT * 10;
      const correct = '㉠ ' + h1 + ', ㉡ ' + h2 + ', ㉢ ' + sum;
      const wrongs = [
        '㉠ ' + h1 + ', ㉡ ' + botT + ', ㉢ ' + (p1 + top * botT),
        '㉠ ' + h1 + ', ㉡ ' + botT + ', ㉢ ' + sum,
        '㉠ ' + h2 + ', ㉡ ' + h1 + ', ㉢ ' + sum,
        '㉠ ' + h1 + ', ㉡ ' + h2 + ', ㉢ ' + (sum + 10),
        '㉠ ' + botT + ', ㉡ ' + h1 + ', ㉢ ' + sum
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPartialVertStepsE305b',
          input: {
            top: top,
            bot: bot,
            p1: String(p1),
            p2: String(p2),
            sum: '㉢',
            hintMode: 'blank',
            h1: '㉠',
            h2: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + top + ' \\times ' + h1 + ' = ' + p1 + '$이므로 ㉠은 $' + h1 + '$, $' + top + ' \\times ' + h2 + ' = ' + p2 + '$이므로 ㉡은 $' + h2 + '$이고, 합계 ㉢은 $' + p1 + ' + ' + p2 + ' = ' + sum + '$이다.'
      };
    }
  });

  // e305b09: p.10~11 (몇)×(몇십몇) 세로셈
  T.push({
    id: 'e305b09',
    name: '(몇)×(몇십몇) 세로셈',
    pages: [10, 11],
    level: 1,
    gen(R) {
      const top = R.int(2, 9);
      const botT = R.int(1, 6);
      const botO = R.int(1, 9);
      const bot = botT * 10 + botO;
      const ans = top * bot;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE86H',
          input: { mode: 'gridVert', a: ['', top], b: [botT, botO], dashed: false }
        },
        answer: ans,
        solution: '$' + top + ' \\times ' + botO + ' = ' + (top * botO) + '$이고 $' + top + ' \\times ' + (botT * 10) + ' = ' + (top * botT * 10) + '$이므로 더하면 $' + ans + '$이다.'
      };
    }
  });

  // e305b10: p.12 (몇)×(몇십몇) 세로 표 화살표 연산
  T.push({
    id: 'e305b10',
    name: '(몇)×(몇십몇) 표 채우기',
    pages: [12],
    level: 2,
    gen(R) {
      const mult = R.int(1, 5) * 10 + R.int(2, 9);
      const left = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const r0 = left[0] * mult, r1 = left[1] * mult, r2 = left[2] * mult, r3 = left[3] * mult;
      const correct = r0 + ', ' + r1 + ', ' + r2 + ', ' + r3;
      const wrongs = [
        (r0 + 10) + ', ' + r1 + ', ' + r2 + ', ' + r3,
        r0 + ', ' + (r1 + 10) + ', ' + r2 + ', ' + r3,
        r0 + ', ' + r1 + ', ' + (r2 + 10) + ', ' + r3,
        r0 + ', ' + r1 + ', ' + r2 + ', ' + (r3 + 10),
        r1 + ', ' + r0 + ', ' + r2 + ', ' + r3,
        (r0 - 10) + ', ' + (r1 - 10) + ', ' + r2 + ', ' + r3
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawColMulFlowe305b',
          input: { op: '× ' + mult, left: left, right: ['㉠', '㉡', '㉢', '㉣'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + left[0] + ' \\times ' + mult + ' = ' + r0 + '$, $' + left[1] + ' \\times ' + mult + ' = ' + r1 + '$, $' + left[2] + ' \\times ' + mult + ' = ' + r2 + '$, $' + left[3] + ' \\times ' + mult + ' = ' + r3 + '$이다.'
      };
    }
  });

  // 올림이 한 번 있는 (몇십몇)×(몇십몇) 후보 쌍 생성기 (p.13~14 수 범위)
  function pickOneCarryPair(R) {
    const pairs = [
      [12, 16], [12, 26], [12, 37], [13, 15], [13, 24], [13, 25], [13, 35],
      [14, 16], [14, 18], [14, 19], [14, 23], [14, 25], [15, 16], [15, 23],
      [16, 13], [16, 14], [16, 23], [17, 14], [18, 13], [18, 14],
      [23, 15], [23, 16], [23, 24], [23, 39], [24, 13], [24, 15], [24, 23],
      [25, 13], [25, 14], [25, 16], [26, 13], [27, 13], [29, 15],
      [32, 14], [34, 15], [34, 25], [35, 13], [36, 12], [37, 15],
      [42, 23], [45, 13], [46, 17], [48, 21], [55, 18], [68, 12]
    ];
    return R.pick(pairs);
  }

  // e305b11: p.13 (1)~(2) 올림이 한 번 있는 (몇십몇)×(몇십몇) 부분곱 세로셈 (괄호 식 제시)
  T.push({
    id: 'e305b11',
    name: '올림이 한 번 있는 (몇십몇)×(몇십몇) - 부분곱 채우기',
    pages: [13],
    level: 2,
    gen(R) {
      const [top, bot] = pickOneCarryPair(R);
      const botT = Math.floor(bot / 10);
      const botO = bot % 10;
      const p1 = top * botO;
      const p2 = top * botT * 10;
      const sum = p1 + p2;
      const correct = '㉠ ' + p1 + ', ㉡ ' + p2 + ', ㉢ ' + sum;
      const wrongs = [
        '㉠ ' + p1 + ', ㉡ ' + (top * botT) + ', ㉢ ' + (p1 + top * botT),
        '㉠ ' + p2 + ', ㉡ ' + p1 + ', ㉢ ' + sum,
        '㉠ ' + (p1 + 10) + ', ㉡ ' + p2 + ', ㉢ ' + (sum + 10),
        '㉠ ' + p1 + ', ㉡ ' + (p2 + 100) + ', ㉢ ' + (sum + 100),
        '㉠ ' + p1 + ', ㉡ ' + p2 + ', ㉢ ' + (sum + 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPartialVertStepsE305b',
          input: { top: top, bot: bot, p1: '㉠', p2: '㉡', sum: '㉢', hintMode: 'given' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + top + ' \\times ' + botO + ' = ' + p1 + '$, ㉡은 $' + top + ' \\times ' + (botT * 10) + ' = ' + p2 + '$이고, 두 수를 더하면 ㉢은 $' + p1 + ' + ' + p2 + ' = ' + sum + '$이다.'
      };
    }
  });

  // e305b12: p.13 (3)~(6) 올림이 한 번 있는 (몇십몇)×(몇십몇) 부분곱 세로셈 (괄호 안도 빈칸)
  T.push({
    id: 'e305b12',
    name: '올림이 한 번 있는 (몇십몇)×(몇십몇) - 곱하는 수와 부분곱 채우기',
    pages: [13],
    level: 2,
    gen(R) {
      const [top, bot] = pickOneCarryPair(R);
      const botT = Math.floor(bot / 10);
      const botO = bot % 10;
      const p1 = top * botO;
      const p2 = top * botT * 10;
      const sum = p1 + p2;
      const h1 = botO;
      const h2 = botT * 10;
      const correct = '㉠ ' + h1 + ', ㉡ ' + h2 + ', ㉢ ' + sum;
      const wrongs = [
        '㉠ ' + h1 + ', ㉡ ' + botT + ', ㉢ ' + (p1 + top * botT),
        '㉠ ' + h1 + ', ㉡ ' + botT + ', ㉢ ' + sum,
        '㉠ ' + h2 + ', ㉡ ' + h1 + ', ㉢ ' + sum,
        '㉠ ' + h1 + ', ㉡ ' + h2 + ', ㉢ ' + (sum + 10),
        '㉠ ' + botT + ', ㉡ ' + h1 + ', ㉢ ' + sum
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPartialVertStepsE305b',
          input: {
            top: top,
            bot: bot,
            p1: String(p1),
            p2: String(p2),
            sum: '㉢',
            hintMode: 'blank',
            h1: '㉠',
            h2: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + top + ' \\times ' + h1 + ' = ' + p1 + '$이므로 ㉠은 $' + h1 + '$, $' + top + ' \\times ' + h2 + ' = ' + p2 + '$이므로 ㉡은 $' + h2 + '$이고, 합계 ㉢은 $' + p1 + ' + ' + p2 + ' = ' + sum + '$이다.'
      };
    }
  });

  // e305b13: p.14 올림이 한 번 있는 (몇십몇)×(몇십몇) 세로셈
  T.push({
    id: 'e305b13',
    name: '올림이 한 번 있는 (몇십몇)×(몇십몇) 세로셈',
    pages: [14],
    level: 2,
    gen(R) {
      const [top, bot] = pickOneCarryPair(R);
      const topT = Math.floor(top / 10), topO = top % 10;
      const botT = Math.floor(bot / 10), botO = bot % 10;
      const ans = top * bot;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE86H',
          input: { mode: 'gridVert', a: [topT, topO], b: [botT, botO], dashed: false }
        },
        answer: ans,
        solution: '$' + top + ' \\times ' + botO + ' = ' + (top * botO) + '$이고 $' + top + ' \\times ' + (botT * 10) + ' = ' + (top * botT * 10) + '$이므로 더하면 $' + ans + '$이다.'
      };
    }
  });

    // 그림에 같은 식이 있으면 발문의 둘째 줄을 뺀다
  T.forEach(x => { if (x.id !== 'e305b05') return; const g = x.gen; x.gen = R => { const q = g(R); q.question = q.question.split(String.fromCharCode(10))[0]; return q; }; });
return {
    unit: 'e305b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e305b',e)}}
