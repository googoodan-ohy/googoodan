// ---- e602a
if(!CALLS['e602a']){CALLS['e602a']=1;try{
/**
 * drawFracStepE602a(input) : 소수 나눗셈을 분수의 나눗셈 또는 분수의 곱셈으로 바꾸어 계산하는 빈칸 등식을 그린다.
 * - mode: 'divNum' (a ÷ d = [b1]/den ÷ d = ([b2] ÷ d)/den = [b3]/den = [b4])
 *       | 'mulRecip' (a ÷ d = [b1]/den ÷ d = [b2]/den × 1/d = [b3]/den = [b4])
 * - a: string (나누어지는 소수, 예: "10.23")
 * - d: number|string (나누는 자연수, 예: 3)
 * - den: number|string (분모 10 또는 100)
 * - blanks: string[] (길이가 4인 기호 배열, 예: ["㉠","㉡","㉢","㉣"])
 * 예시: { mode: 'divNum', a: '10.23', d: 3, den: 100, blanks: ['㉠','㉡','㉢','㉣'] }
 */
function drawFracStepE602a(input) {
  const mode = input.mode || 'divNum';
  const a = String(input.a);
  const d = String(input.d);
  const den = String(input.den || 100);
  const B = input.blanks || ['㉠', '㉡', '㉢', '㉣'];
  const W = 340, H = 136;
  const colText = '#1B3A5B', colBorder = '#176E5C', colFill = '#D9F0E9';

  function box(x, y, w, h, label) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + colFill + '" stroke="' + colBorder + '" stroke-width="1.5"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="' + colText + '">' + label + '</text>';
  }
  function txt(x, y, s, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + colText + '">' + s + '</text>';
  }
  function fracBox(cx, cy, bw, label, denom) {
    const hw = Math.max(bw / 2 + 4, 22);
    return box(cx - bw / 2, cy - 30, bw, 24, label) +
      '<line x1="' + (cx - hw) + '" y1="' + cy + '" x2="' + (cx + hw) + '" y2="' + cy + '" stroke="' + colText + '" stroke-width="1.6"/>' +
      txt(cx, cy + 18, denom);
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="6" y="6" width="' + (W - 12) + '" height="' + (H - 12) + '" rx="10" fill="#FFFFFF" stroke="' + colBorder + '" stroke-width="1.5"/>';

  // 1행: a ÷ d = [B0]/den ÷ d =
  const y1 = 42;
  const lhs = a + ' ÷ ' + d + ' =';
  svg += txt(22, y1 + 5, lhs, 'start');
  const f1x = 165;
  svg += fracBox(f1x, y1, 42, B[0], den);
  svg += txt(222, y1 + 5, '÷ ' + d + ' =');

  // 2행: ([B1] ÷ d)/den = [B2]/den = [B3]   또는   [B1]/den × 1/d = [B2]/den = [B3]
  const y2 = 100;
  if (mode === 'divNum') {
    const cx = 74;
    svg += box(cx - 42, y2 - 30, 38, 24, B[1]);
    svg += txt(cx + 16, y2 - 12, '÷ ' + d);
    svg += '<line x1="' + (cx - 46) + '" y1="' + y2 + '" x2="' + (cx + 42) + '" y2="' + y2 + '" stroke="' + colText + '" stroke-width="1.6"/>';
    svg += txt(cx - 2, y2 + 18, den);
    svg += txt(134, y2 + 5, '=');
  } else {
    const f2x = 54;
    svg += fracBox(f2x, y2, 42, B[1], den);
    svg += txt(94, y2 + 5, '×');
    const rcx = 118;
    svg += txt(rcx, y2 - 8, '1');
    svg += '<line x1="' + (rcx - 14) + '" y1="' + y2 + '" x2="' + (rcx + 14) + '" y2="' + y2 + '" stroke="' + colText + '" stroke-width="1.6"/>';
    svg += txt(rcx, y2 + 18, d);
    svg += txt(146, y2 + 5, '=');
  }

  const f3x = 186;
  svg += fracBox(f3x, y2, 42, B[2], den);
  svg += txt(228, y2 + 5, '=');
  svg += box(244, y2 - 13, 56, 28, B[3]);

  svg += '</svg>';
  return svg;
}

/**
 * drawDivArrowTableE602a(input) : 상단에 ÷ 화살표가 있는 2행 3열 나눗셈 표를 그린다.
 * - rows: [ [dividend1, divisor1, blank1], [dividend2, divisor2, blank2] ]
 * 예시: { rows: [['4.4', '8', '㉠'], ['19.6', '8', '㉡']] }
 */
function drawDivArrowTableE602a(input) {
  const rows = input.rows || [['4.4', '8', '㉠'], ['19.6', '8', '㉡']];
  const W = 280, H = 148;
  const colText = '#1B3A5B', colBorder = '#176E5C', colFill = '#D9F0E9', colDark = '#AEDDCF', colArrow = '#ED764B';

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 상단 화살표 + ÷ 원
  const ay = 24;
  svg += '<line x1="36" y1="' + ay + '" x2="178" y2="' + ay + '" stroke="' + colArrow + '" stroke-width="5" stroke-linecap="round"/>';
  svg += '<polygon points="194,' + ay + ' 174,' + (ay - 9) + ' 174,' + (ay + 9) + '" fill="' + colArrow + '"/>';
  svg += '<circle cx="110" cy="' + ay + '" r="14" fill="#FFFFFF" stroke="' + colArrow + '" stroke-width="2.2"/>';
  svg += '<text x="110" y="' + (ay + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="' + colText + '">÷</text>';

  // 2행 3열 표
  const tx = 28, ty = 48, cw = [76, 68, 80], rh = 42;
  const x0 = tx, x1 = tx + cw[0], x2 = x1 + cw[1], x3 = x2 + cw[2];

  for (let r = 0; r < 2; r++) {
    const y = ty + r * rh;
    svg += '<rect x="' + x0 + '" y="' + y + '" width="' + cw[0] + '" height="' + rh + '" fill="' + colFill + '" stroke="' + colBorder + '" stroke-width="1.5"/>';
    svg += '<rect x="' + x1 + '" y="' + y + '" width="' + cw[1] + '" height="' + rh + '" fill="' + colDark + '" stroke="' + colBorder + '" stroke-width="1.5"/>';
    svg += '<rect x="' + x2 + '" y="' + y + '" width="' + cw[2] + '" height="' + rh + '" fill="#FFFFFF" stroke="' + colBorder + '" stroke-width="1.5"/>';

    const row = rows[r];
    svg += '<text x="' + (x0 + cw[0] / 2) + '" y="' + (y + 27) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + colText + '">' + row[0] + '</text>';
    svg += '<text x="' + (x1 + cw[1] / 2) + '" y="' + (y + 27) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + colText + '">' + row[1] + '</text>';

    const bLabel = String(row[2]);
    if (bLabel === '□' || bLabel === '㉠' || bLabel === '㉡') {
      const bx = x2 + (cw[2] - 44) / 2, by = y + (rh - 26) / 2;
      svg += '<rect x="' + bx + '" y="' + by + '" width="44" height="26" rx="4" fill="' + colFill + '" stroke="' + colBorder + '" stroke-width="1.5"/>';
      if (bLabel !== '□') {
        svg += '<text x="' + (x2 + cw[2] / 2) + '" y="' + (y + 26) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="' + colText + '">' + bLabel + '</text>';
      }
    } else {
      svg += '<text x="' + (x2 + cw[2] / 2) + '" y="' + (y + 27) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + colText + '">' + bLabel + '</text>';
    }
  }

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawFracStepE602a: drawFracStepE602a,
  drawDivArrowTableE602a: drawDivArrowTableE602a
};

REGISTER((function (H) {
  const T = [];

  function fmtDec(n, places) {
    const s = (n / Math.pow(10, places)).toFixed(places);
    return String(Number(s));
  }

  // [1~2쪽] 14차시: 자연수의 나눗셈을 이용한 (소수)÷(자연수)
  const POOL_01 = [];
  for (let d = 2; d <= 4; d++) {
    for (let q1 = 1; q1 <= 3; q1++) {
      for (let q2 = 1; q2 <= 4; q2++) {
        for (let q3 = 1; q3 <= 3; q3++) {
          const q = q1 * 100 + q2 * 10 + q3;
          const a = q * d;
          if (a >= 242 && a <= 993 && a % 10 !== 0) {
            POOL_01.push({ a, d, q });
          }
        }
      }
    }
  }

  T.push({
    id: 'e602a01',
    name: '자연수의 나눗셈을 이용한 (소수)÷(자연수)',
    pages: [1, 2],
    level: 1,
    gen(R) {
      const item = R.pick(POOL_01);
      const a = item.a, d = item.d, q = item.q;
      const a1 = fmtDec(a, 1), a2 = fmtDec(a, 2);
      const q1 = fmtDec(q, 1), q2 = fmtDec(q, 2);
      const correct = q1 + ', ' + q2;
      const wrongs = [
        q2 + ', ' + q1,
        q + ', ' + q1,
        q1 + ', ' + fmtDec(q, 3),
        fmtDec(q + 10, 1) + ', ' + fmtDec(q + 10, 2),
        fmtDec(q - 10, 1) + ', ' + fmtDec(q - 10, 2),
        fmtDec(q + 1, 1) + ', ' + fmtDec(q + 1, 2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '자연수의 나눗셈을 이용하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              a + ' ÷ ' + d + ' = ' + q,
              a1 + ' ÷ ' + d + ' = [㉠]',
              a2 + ' ÷ ' + d + ' = [㉡]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '나누어지는 수가 $\\frac{1}{10}$배, $\\frac{1}{100}$배가 되면 몫도 $\\frac{1}{10}$배, $\\frac{1}{100}$배가 되므로 ㉠은 $' + q1 + '$, ㉡은 $' + q2 + '$이다.'
      };
    }
  });

  // [3쪽] 15차시 앞쪽: 분수의 나눗셈으로 바꾸어 계산하기 - 각 자리에서 나누어떨어지지 않는 (소수 두 자리 수)÷(자연수)
  const POOL_02 = [];
  for (let d = 2; d <= 9; d++) {
    for (let q = 112; q <= 498; q++) {
      if (q % 10 === 0) continue;
      const qH = Math.floor(q / 100), qT = Math.floor((q % 100) / 10), qU = q % 10;
      if (qH === 0 || qT === 0 || qU === 0) continue;
      const a = q * d;
      if (a < 864 || a > 2961) continue;
      if (a % 100 === 0 || a % 10 === 0) continue;
      const intPart = Math.floor(a / 100);
      if (intPart % d === 0) continue;
      POOL_02.push({ a, d, q });
    }
  }

  T.push({
    id: 'e602a02',
    name: '각 자리에서 나누어떨어지지 않는 (소수)÷(자연수) - 분수의 나눗셈으로 바꾸어 계산하기',
    pages: [3],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_02);
      const a = item.a, d = item.d, q = item.q;
      const aDec = fmtDec(a, 2), qDec = fmtDec(q, 2);
      const correct = a + ', ' + a + ', ' + q + ', ' + qDec;
      const wrongs = [
        a + ', ' + a + ', ' + q + ', ' + fmtDec(q, 1),
        a + ', ' + q + ', ' + a + ', ' + qDec,
        (a * 10) + ', ' + (a * 10) + ', ' + q + ', ' + qDec,
        a + ', ' + a + ', ' + (q + 10) + ', ' + fmtDec(q + 10, 2),
        a + ', ' + a + ', ' + (q - 10) + ', ' + fmtDec(q - 10, 2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '분수의 나눗셈으로 바꾸어 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracStepE602a',
          input: {
            mode: 'divNum',
            a: aDec,
            d: d,
            den: 100,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aDec + ' \\div ' + d + ' = \\frac{' + a + '}{100} \\div ' + d + ' = \\frac{' + a + ' \\div ' + d + '}{100} = \\frac{' + q + '}{100} = ' + qDec + '$이다.'
      };
    }
  });

  // [4쪽 (1)(3)(5)(7)(9)] 15차시 뒤쪽 홀수번: 각 자리에서 나누어떨어지지 않는 (소수 한 자리 수)÷(자연수) 가로셈
  const POOL_03 = [];
  for (let d = 2; d <= 8; d++) {
    for (let q = 21; q <= 98; q++) {
      if (q % 10 === 0) continue;
      const a = q * d;
      if (a < 86 || a > 472) continue;
      if (a % 10 === 0) continue;
      POOL_03.push({ a, d, q });
    }
  }

  T.push({
    id: 'e602a03',
    name: '각 자리에서 나누어떨어지지 않는 (소수 한 자리 수)÷(자연수) 가로셈',
    pages: [4],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_03);
      const aDec = fmtDec(item.a, 1);
      const qNum = Number(fmtDec(item.q, 1));
      const color = R.pick(['초록', '주황', '보라', '파랑']);
      return {
        question: '다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$' + aDec + ' \\div ' + item.d + ' =$ □',
        figure: {
          tool: 'drawDecGeoE199H',
          input: {
            mode: 'tapeDiv',
            parts: item.d,
            label: aDec + ' cm',
            color: color
          }
        },
        answer: qNum,
        solution: '$' + item.a + ' \\div ' + item.d + ' = ' + item.q + '$이므로 $' + aDec + ' \\div ' + item.d + ' = ' + qNum + '$이다.'
      };
    }
  });

  // [4쪽 (2)(4)(6)(8)(10)] 15차시 뒤쪽 짝수번: 각 자리에서 나누어떨어지지 않는 (소수 두 자리 수)÷(자연수) 가로셈
  const POOL_04 = [];
  for (let d = 2; d <= 8; d++) {
    for (let q = 211; q <= 599; q++) {
      if (q % 10 === 0 || Math.floor((q % 100) / 10) === 0) continue;
      const a = q * d;
      if (a < 1166 || a > 2936) continue;
      if (a % 10 === 0) continue;
      const intPart = Math.floor(a / 100);
      if (intPart % d === 0) continue;
      POOL_04.push({ a, d, q });
    }
  }

  T.push({
    id: 'e602a04',
    name: '각 자리에서 나누어떨어지지 않는 (소수 두 자리 수)÷(자연수) 가로셈',
    pages: [4],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_04);
      const aDec = fmtDec(item.a, 2);
      const qNum = Number(fmtDec(item.q, 2));
      const color = R.pick(['초록', '주황', '보라', '파랑']);
      return {
        question: '다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$' + aDec + ' \\div ' + item.d + ' =$ □',
        figure: {
          tool: 'drawDecDivVisualE202H',
          input: {
            mode: 'tapeDiv',
            parts: item.d,
            totalLabel: aDec + ' m',
            color: color
          }
        },
        answer: qNum,
        solution: '$' + item.a + ' \\div ' + item.d + ' = ' + item.q + '$이므로 $' + aDec + ' \\div ' + item.d + ' = ' + qNum + '$이다.'
      };
    }
  });

  // [5쪽] 16차시 앞쪽: 세로셈을 하여 기약분수로 나타내기 (정답지 기준 소수 몫 계산과 동일하나 발문이 기약분수/세로셈)
  // 정답지(88쪽)에서 16차시 5쪽의 정답은 소수(1.8, 8.59, 7.3, 13.3, 9.6, 6.45, 6.1, 4.13, 7.5, 3.3)로 되어 있으나,
  // 5쪽(소수 한 자리/두 자리 세로셈)과 6쪽(소수 한 자리/두 자리 세로셈)을 소수 자릿수별로 나누어 구성한다.
  const POOL_05 = [];
  for (let d = 2; d <= 9; d++) {
    for (let q = 12; q <= 133; q++) {
      if (q % 10 === 0) continue;
      const a = q * d;
      if (a < 84 || a > 675) continue;
      if (a % 10 === 0) continue;
      const intPart = Math.floor(a / 10);
      if (intPart % d === 0) continue;
      POOL_05.push({ a, d, q });
    }
  }

  T.push({
    id: 'e602a05',
    name: '각 자리에서 나누어떨어지지 않는 (소수 한 자리 수)÷(자연수) 세로셈',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_05);
      const aDec = fmtDec(item.a, 1);
      const qNum = Number(fmtDec(item.q, 1));
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d: item.d,
            dividend: aDec
          }
        },
        answer: qNum,
        solution: '$' + aDec + ' \\div ' + item.d + ' = ' + qNum + '$이다.'
      };
    }
  });

  // [5~6쪽 짝수번] 16차시: 각 자리에서 나누어떨어지지 않는 (소수 두 자리 수)÷(자연수) 세로셈
  const POOL_06 = [];
  for (let d = 2; d <= 9; d++) {
    for (let q = 223; q <= 859; q++) {
      if (q % 10 === 0 || Math.floor((q % 100) / 10) === 0) continue;
      const a = q * d;
      if (a < 1338 || a > 2675) continue;
      if (a % 10 === 0) continue;
      const intPart = Math.floor(a / 100);
      if (intPart % d === 0) continue;
      POOL_06.push({ a, d, q });
    }
  }

  T.push({
    id: 'e602a06',
    name: '각 자리에서 나누어떨어지지 않는 (소수 두 자리 수)÷(자연수) 세로셈',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_06);
      const aDec = fmtDec(item.a, 2);
      const qNum = Number(fmtDec(item.q, 2));
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d: item.d,
            dividend: aDec
          }
        },
        answer: qNum,
        solution: '$' + aDec + ' \\div ' + item.d + ' = ' + qNum + '$이다.'
      };
    }
  });

  // [7쪽 (1)~(3)] 17차시 앞쪽 상단: 몫이 1보다 작은 (소수 한 자리 수)÷(자연수) - 분수의 곱셈으로 바꾸어 계산하기
  const POOL_07 = [];
  for (let d = 2; d <= 9; d++) {
    for (let q = 2; q <= 9; q++) {
      const a = q * d;
      if (a >= 12 && a <= 81 && a < d * 10 && a % 10 !== 0) {
        POOL_07.push({ a, d, q });
      }
    }
  }

  T.push({
    id: 'e602a07',
    name: '몫이 1보다 작은 (소수 한 자리 수)÷(자연수) - 분수의 곱셈으로 계산하기',
    pages: [7],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_07);
      const a = item.a, d = item.d, q = item.q;
      const aDec = fmtDec(a, 1), qDec = fmtDec(q, 1);
      const correct = a + ', ' + a + ', ' + q + ', ' + qDec;
      const wrongs = [
        a + ', ' + a + ', ' + q + ', ' + q,
        a + ', ' + a + ', ' + q + ', ' + fmtDec(q, 2),
        a + ', ' + q + ', ' + a + ', ' + qDec,
        (a * 10) + ', ' + (a * 10) + ', ' + q + ', ' + qDec,
        a + ', ' + a + ', ' + (q + 1) + ', ' + fmtDec(q + 1, 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '분수의 곱셈으로 바꾸어 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracStepE602a',
          input: {
            mode: 'mulRecip',
            a: aDec,
            d: d,
            den: 10,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aDec + ' \\div ' + d + ' = \\frac{' + a + '}{10} \\div ' + d + ' = \\frac{' + a + '}{10} \\times \\frac{1}{' + d + '} = \\frac{' + q + '}{10} = ' + qDec + '$이다.'
      };
    }
  });

  // [7쪽 (4)~(6)] 17차시 앞쪽 하단: 몫이 1보다 작은 (소수 두 자리 수)÷(자연수) - 분수의 곱셈으로 바꾸어 계산하기
  const POOL_08 = [];
  for (let d = 2; d <= 12; d++) {
    for (let q = 12; q <= 96; q++) {
      if (q % 10 === 0) continue;
      const a = q * d;
      if (a >= 65 && a <= 1104 && a < d * 100 && a % 10 !== 0) {
        POOL_08.push({ a, d, q });
      }
    }
  }

  T.push({
    id: 'e602a08',
    name: '몫이 1보다 작은 (소수 두 자리 수)÷(자연수) - 분수의 곱셈으로 계산하기',
    pages: [7],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_08);
      const a = item.a, d = item.d, q = item.q;
      const aDec = fmtDec(a, 2), qDec = fmtDec(q, 2);
      const correct = a + ', ' + a + ', ' + q + ', ' + qDec;
      const wrongs = [
        a + ', ' + a + ', ' + q + ', ' + fmtDec(q, 1),
        a + ', ' + q + ', ' + a + ', ' + qDec,
        a + ', ' + a + ', ' + (q + 10) + ', ' + fmtDec(q + 10, 2),
        a + ', ' + a + ', ' + (q - 1) + ', ' + fmtDec(q - 1, 2),
        (a + 10) + ', ' + (a + 10) + ', ' + q + ', ' + qDec
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '분수의 곱셈으로 바꾸어 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracStepE602a',
          input: {
            mode: 'mulRecip',
            a: aDec,
            d: d,
            den: 100,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aDec + ' \\div ' + d + ' = \\frac{' + a + '}{100} \\div ' + d + ' = \\frac{' + a + '}{100} \\times \\frac{1}{' + d + '} = \\frac{' + q + '}{100} = ' + qDec + '$이다.'
      };
    }
  });

  // [8~9쪽] 17~18차시: 몫이 1보다 작은 (소수 한 자리 수)÷(자연수) 세로셈
  const POOL_09 = [];
  for (let d = 2; d <= 12; d++) {
    for (let q = 2; q <= 9; q++) {
      const a = q * d;
      if (a >= 12 && a <= 84 && a < d * 10 && a % 10 !== 0) {
        POOL_09.push({ a, d, q });
      }
    }
  }

  T.push({
    id: 'e602a09',
    name: '몫이 1보다 작은 (소수 한 자리 수)÷(자연수) 세로셈',
    pages: [8, 9],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_09);
      const aDec = fmtDec(item.a, 1);
      const qNum = Number(fmtDec(item.q, 1));
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawDecLongDivE199H',
          input: {
            mode: 'simple',
            d: String(item.d),
            dividend: aDec
          }
        },
        answer: qNum,
        solution: '나뉠 수가 나누는 수보다 작으므로 몫의 일의 자리에 $0$을 쓰고 계산하면 $' + aDec + ' \\div ' + item.d + ' = ' + qNum + '$이다.'
      };
    }
  });

  // [8~9쪽] 17~18차시: 몫이 1보다 작은 (소수 두 자리 수)÷(자연수) 세로셈
  const POOL_10 = [];
  for (let d = 3; d <= 9; d++) {
    for (let q = 12; q <= 99; q++) {
      if (q % 10 === 0) continue;
      const a = q * d;
      if (a >= 65 && a <= 624 && a < d * 100 && a % 10 !== 0) {
        POOL_10.push({ a, d, q });
      }
    }
  }

  T.push({
    id: 'e602a10',
    name: '몫이 1보다 작은 (소수 두 자리 수)÷(자연수) 세로셈',
    pages: [8, 9],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_10);
      const aDec = fmtDec(item.a, 2);
      const qNum = Number(fmtDec(item.q, 2));
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawDecLongDivE199H',
          input: {
            mode: 'simple',
            d: String(item.d),
            dividend: aDec
          }
        },
        answer: qNum,
        solution: '$' + aDec + ' \\div ' + item.d + ' = ' + qNum + '$이다.'
      };
    }
  });

  // [10쪽] 18차시 뒤쪽: 몫이 1보다 작은 (소수)÷(자연수) 화살표 연산 흐름
  const POOL_11 = [];
  for (let d = 2; d <= 9; d++) {
    for (let q = 3; q <= 9; q++) {
      const a = q * d;
      if (a >= 15 && a <= 63 && a % 10 !== 0) {
        POOL_11.push({ aDec: fmtDec(a, 1), d, qNum: Number(fmtDec(q, 1)) });
      }
    }
    for (let q = 18; q <= 78; q++) {
      if (q % 10 === 0) continue;
      const a = q * d;
      if (a >= 92 && a <= 585 && a < d * 100 && a % 10 !== 0) {
        POOL_11.push({ aDec: fmtDec(a, 2), d, qNum: Number(fmtDec(q, 2)) });
      }
    }
  }

  T.push({
    id: 'e602a11',
    name: '몫이 1보다 작은 (소수)÷(자연수) - 화살표 연산 상자',
    pages: [10],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_11);
      const color = R.pick(['초록', '주황', '보라', '파랑']);
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecDivFlowE199H',
          input: {
            mode: 'arcFlow',
            start: item.aDec,
            steps: [{ op: '÷ ' + item.d, val: '□' }],
            color: color
          }
        },
        answer: item.qNum,
        solution: '$' + item.aDec + ' \\div ' + item.d + ' = ' + item.qNum + '$이다.'
      };
    }
  });

  // [11쪽] 19차시 앞쪽: 소수점 아래 0을 내려 계산하는 (소수)÷(자연수) - 분수의 나눗셈으로 바꾸어 계산하기
  // 예: 4.6 ÷ 4 = 460/100 ÷ 4 = (460÷4)/100 = 115/100 = 1.15
  const POOL_12 = [];
  for (const d of [2, 4, 5, 6, 8]) {
    for (let a10 = 42; a10 <= 438; a10++) {
      if (a10 % 10 === 0) continue;
      if (a10 % d === 0) continue;
      const a100 = a10 * 10;
      if (a100 % d === 0) {
        const q = a100 / d;
        if (q % 10 !== 0) {
          POOL_12.push({ a10, a100, d, q });
        }
      }
    }
  }

  T.push({
    id: 'e602a12',
    name: '소수점 아래 0을 내려 계산하는 (소수)÷(자연수) - 분수의 나눗셈으로 계산하기',
    pages: [11],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_12);
      const aDec = fmtDec(item.a10, 1);
      const a100 = item.a100, d = item.d, q = item.q;
      const qDec = fmtDec(q, 2);
      const correct = a100 + ', ' + a100 + ', ' + q + ', ' + qDec;
      const wrongs = [
        item.a10 + ', ' + item.a10 + ', ' + q + ', ' + qDec,
        a100 + ', ' + a100 + ', ' + q + ', ' + fmtDec(q, 1),
        a100 + ', ' + q + ', ' + a100 + ', ' + qDec,
        a100 + ', ' + a100 + ', ' + (q + 10) + ', ' + fmtDec(q + 10, 2),
        a100 + ', ' + a100 + ', ' + (q - 10) + ', ' + fmtDec(q - 10, 2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '분수의 나눗셈으로 바꾸어 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracStepE602a',
          input: {
            mode: 'divNum',
            a: aDec,
            d: d,
            den: 100,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aDec + ' \\div ' + d + ' = \\frac{' + a100 + '}{100} \\div ' + d + ' = \\frac{' + a100 + ' \\div ' + d + '}{100} = \\frac{' + q + '}{100} = ' + qDec + '$이다.'
      };
    }
  });

  // [12~13쪽] 19~20차시: 소수점 아래 0을 내려 계산해야 하는 (소수 한 자리 수)÷(자연수) 세로셈
  const POOL_13 = [];
  for (const d of [2, 4, 5, 6, 8]) {
    for (let a10 = 51; a10 <= 716; a10++) {
      if (a10 % 10 === 0) continue;
      if (a10 % d === 0) continue;
      const a100 = a10 * 10;
      if (a100 % d === 0) {
        const q = a100 / d;
        if (q % 10 !== 0) {
          POOL_13.push({ a10, d, q });
        }
      }
    }
  }

  T.push({
    id: 'e602a13',
    name: '소수점 아래 0을 내려 계산하는 (소수)÷(자연수) 세로셈',
    pages: [12, 13],
    level: 2,
    gen(R) {
      const item = R.pick(POOL_13);
      const aDec = fmtDec(item.a10, 1);
      const qNum = Number(fmtDec(item.q, 2));
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d: item.d,
            dividend: aDec
          }
        },
        answer: qNum,
        solution: '나누어떨어지지 않으므로 소수점 아래 $0$을 내려 계산하면 $' + aDec + ' \\div ' + item.d + ' = ' + qNum + '$이다.'
      };
    }
  });

  // [14쪽] 20차시 뒤쪽: 소수점 아래 0을 내려 계산하는 나눗셈 표 (2행 빈칸 ㉠, ㉡)
  const POOL_14 = [];
  for (const d of [2, 4, 5, 6, 8]) {
    for (let a10 = 44; a10 <= 908; a10++) {
      if (a10 % 10 === 0) continue;
      if (a10 % d === 0) continue;
      const a100 = a10 * 10;
      if (a100 % d === 0) {
        const q = a100 / d;
        if (q % 10 !== 0) {
          POOL_14.push({ aDec: fmtDec(a10, 1), d, qDec: fmtDec(q, 2), q });
        }
      }
    }
  }

  T.push({
    id: 'e602a14',
    name: '소수점 아래 0을 내려 계산하는 (소수)÷(자연수) - 나눗셈 표',
    pages: [14],
    level: 2,
    gen(R) {
      const p1 = R.pick(POOL_14);
      let p2 = R.pick(POOL_14);
      for (let i = 0; i < 10; i++) {
        if (p2.aDec !== p1.aDec && p2.qDec !== p1.qDec) break;
        p2 = R.pick(POOL_14);
      }
      const correct = p1.qDec + ', ' + p2.qDec;
      const wrongs = [
        p2.qDec + ', ' + p1.qDec,
        fmtDec(p1.q, 1) + ', ' + fmtDec(p2.q, 1),
        fmtDec(p1.q + 10, 2) + ', ' + p2.qDec,
        p1.qDec + ', ' + fmtDec(p2.q + 10, 2),
        fmtDec(p1.q - 10, 2) + ', ' + fmtDec(p2.q - 10, 2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivArrowTableE602a',
          input: {
            rows: [
              [p1.aDec, String(p1.d), '㉠'],
              [p2.aDec, String(p2.d), '㉡']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + p1.aDec + ' \\div ' + p1.d + ' = ' + p1.qDec + '$이므로 ㉠은 $' + p1.qDec + '$이고, $' + p2.aDec + ' \\div ' + p2.d + ' = ' + p2.qDec + '$이므로 ㉡은 $' + p2.qDec + '$이다.'
      };
    }
  });

  return {
    unit: 'e602a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e602a',e)}}
