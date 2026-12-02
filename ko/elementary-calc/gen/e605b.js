// ---- e605b
if(!CALLS['e605b']){CALLS['e605b']=1;try{
/**
 * drawRemGridCrossE605B(input) : 가로·세로 나눗셈의 자연수 몫(네모)과 나머지(타원)를 채우는 ㄱ자 격자 그림을 그린다.
 * 필드:
 *   - dividend: 나누어지는 수 문자열 (예: "32.4")
 *   - hDiv: 가로 나누는 수 문자열 (예: "7")
 *   - vDiv: 세로 나누는 수 문자열 (예: "4")
 *   - hQuot: 가로 몫 표시 문자열 (예: "㉠")
 *   - hRem: 가로 나머지 표시 문자열 (예: "㉡")
 *   - vQuot: 세로 몫 표시 문자열 (예: "㉢")
 *   - vRem: 세로 나머지 표시 문자열 (예: "㉣")
 * 예시: { dividend: "32.4", hDiv: "7", vDiv: "4", hQuot: "㉠", hRem: "㉡", vQuot: "㉢", vRem: "㉣" }
 */
function drawRemGridCrossE605B(input) {
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const dividend = esc(input.dividend);
  const hDiv = esc(input.hDiv);
  const vDiv = esc(input.vDiv);
  const hQuot = esc(input.hQuot || '㉠');
  const hRem = esc(input.hRem || '㉡');
  const vQuot = esc(input.vQuot || '㉢');
  const vRem = esc(input.vRem || '㉣');

  const W = 310, H = 225;
  const x0 = 56, y0 = 42, cw = 64, ch = 36;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 상단 가로 화살표와 나눗셈 기호
  out += '<line x1="' + (x0 + 6) + '" y1="20" x2="' + (x0 + cw * 2 - 14) + '" y2="20" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  out += '<polygon points="' + (x0 + cw * 2 - 4) + ',20 ' + (x0 + cw * 2 - 18) + ',12 ' + (x0 + cw * 2 - 18) + ',28" fill="#AEDDCF"/>';
  out += '<circle cx="' + (x0 + cw) + '" cy="20" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  out += '<text x="' + (x0 + cw) + '" y="25" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>';

  // 좌측 세로 화살표와 나눗셈 기호
  out += '<line x1="26" y1="' + (y0 + 6) + '" x2="26" y2="' + (y0 + ch * 2 - 12) + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  out += '<polygon points="26,' + (y0 + ch * 2 - 2) + ' 18,' + (y0 + ch * 2 - 16) + ' 34,' + (y0 + ch * 2 - 16) + '" fill="#AEDDCF"/>';
  out += '<circle cx="26" cy="' + (y0 + ch) + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  out += '<text x="26" y="' + (y0 + ch + 5) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>';

  // 격자 칸: (0,0) 나누어지는 수, (1,0) 가로 나누는 수, (2,0) 가로 몫, (0,1) 세로 나누는 수, (0,2) 세로 몫
  out += '<rect x="' + x0 + '" y="' + y0 + '" width="' + cw + '" height="' + ch + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + (x0 + cw / 2) + '" y="' + (y0 + 24) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + dividend + '</text>';

  out += '<rect x="' + (x0 + cw) + '" y="' + y0 + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + (x0 + cw * 1.5) + '" y="' + (y0 + 24) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + hDiv + '</text>';

  out += '<rect x="' + (x0 + cw * 2) + '" y="' + y0 + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + (x0 + cw * 2.5) + '" y="' + (y0 + 24) + '" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + hQuot + '</text>';

  out += '<rect x="' + x0 + '" y="' + (y0 + ch) + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + (x0 + cw / 2) + '" y="' + (y0 + ch + 24) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + vDiv + '</text>';

  out += '<rect x="' + x0 + '" y="' + (y0 + ch * 2) + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + (x0 + cw / 2) + '" y="' + (y0 + ch * 2 + 24) + '" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + vQuot + '</text>';

  // 가로 나머지 타원
  const hCx = x0 + cw * 3 + 38, hCy = y0 + ch / 2;
  out += '<line x1="' + (x0 + cw * 3) + '" y1="' + hCy + '" x2="' + (hCx - 28) + '" y2="' + hCy + '" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<ellipse cx="' + hCx + '" cy="' + hCy + '" rx="28" ry="17" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + hCx + '" y="' + (hCy + 6) + '" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + hRem + '</text>';

  // 세로 나머지 타원
  const vCx = x0 + cw / 2, vCy = y0 + ch * 3 + 27;
  out += '<line x1="' + vCx + '" y1="' + (y0 + ch * 3) + '" x2="' + vCx + '" y2="' + (vCy - 17) + '" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<ellipse cx="' + vCx + '" cy="' + vCy + '" rx="28" ry="17" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + vCx + '" y="' + (vCy + 6) + '" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + vRem + '</text>';

  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawRemGridCrossE605B: function (input) { return drawRemGridCrossE605B(input); }
};

REGISTER((function (H) {
  const T = [];

  // [e605b01] 1쪽: (자연수)÷(소수 한 자리 수) - 분모가 10인 분수의 나눗셈으로 바꾸어 계산하기
  T.push({
    id: 'e605b01',
    name: '(자연수)÷(소수 한 자리 수) - 분수의 나눗셈으로 바꾸어 계산하기',
    pages: [1],
    level: 1,
    gen(R) {
      const pool = [
        [14, 28, 5], [16, 5, 32], [27, 45, 6], [37, 74, 5], [54, 36, 15], [90, 25, 36],
        [15, 25, 6], [12, 15, 8], [18, 45, 4], [21, 35, 6], [24, 16, 15], [28, 35, 8],
        [32, 16, 20], [36, 24, 15], [36, 45, 8], [42, 35, 12], [45, 18, 25], [45, 25, 18],
        [48, 16, 30], [48, 32, 15], [56, 35, 16], [60, 25, 24], [63, 18, 35], [64, 32, 20],
        [72, 16, 45], [72, 45, 16], [75, 25, 30], [80, 16, 50], [81, 45, 18], [84, 35, 24]
      ];
      const [A, B10, Q] = R.pick(pool);
      const A10 = A * 10;
      const Bstr = (B10 / 10).toFixed(1);

      const correct = `${A10}, ${B10}, ${A10}, ${B10}, ${Q}`;
      const wrongs = [
        `${A}, ${B10}, ${A}, ${B10}, ${Q}`,
        `${A10}, ${B10}, ${A10}, ${B10}, ${Q * 10}`,
        `${A10}, ${B10 * 10}, ${A10}, ${B10 * 10}, ${Q}`,
        `${A * 100}, ${B10}, ${A * 100}, ${B10}, ${Q * 10}`,
        `${A10}, ${B10}, ${B10}, ${A10}, ${Q}`,
        `${A10}, ${B10}, ${A10}, ${B10}, ${Q + 2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'fracConvert',
            lhs: `${A} ÷ ${Bstr}`,
            num1: '[㉠]',
            den1: 10,
            num2: '[㉡]',
            den2: 10,
            a: '[㉢]',
            b: '[㉣]',
            res: '[㉤]'
          }
        },
        choices,
        answer,
        solution: `$${A} \\div ${Bstr} = \\frac{${A10}}{10} \\div \\frac{${B10}}{10} = ${A10} \\div ${B10} = ${Q}$이다.`
      };
    }
  });

  // [e605b02] 2쪽, 5쪽 상단: (자연수)÷(소수 한 자리 수) 세로셈
  T.push({
    id: 'e605b02',
    name: '(자연수)÷(소수 한 자리 수)의 세로셈',
    pages: [2, 5],
    level: 2,
    gen(R) {
      const pool = [
        [7, 14, 5], [19, 38, 5], [21, 42, 5], [36, 5, 72], [41, 82, 5], [58, 145, 4],
        [63, 18, 35], [72, 36, 20], [80, 25, 32], [96, 64, 15], [168, 336, 5], [204, 85, 24],
        [14, 35, 4], [22, 44, 5], [38, 76, 5], [40, 25, 16], [85, 34, 25], [92, 5, 184],
        [15, 25, 6], [27, 45, 6], [42, 14, 30], [54, 18, 30], [68, 85, 8], [75, 15, 50],
        [84, 24, 35], [90, 36, 25], [108, 45, 24], [126, 35, 36], [144, 45, 32], [162, 45, 36]
      ];
      const [A, B10, Q] = R.pick(pool);
      const Bstr = (B10 / 10).toFixed(1);

      return {
        question: '나눗셈을 계산하여 몫을 구하세요.',
        figure: {
          tool: 'drawDecLongDivE215H',
          input: {
            mode: 'simple',
            d: Bstr,
            dividend: String(A)
          }
        },
        answer: Q,
        solution: `나누는 수와 나누어지는 수에 똑같이 $10$을 곱하여 계산하면 $${A} \\div ${Bstr} = ${A * 10} \\div ${B10} = ${Q}$이다.`
      };
    }
  });

  // [e605b03] 3쪽: (자연수)÷(소수 두 자리 수) - 분모가 100인 분수의 나눗셈으로 바꾸어 계산하기
  T.push({
    id: 'e605b03',
    name: '(자연수)÷(소수 두 자리 수) - 분수의 나눗셈으로 바꾸어 계산하기',
    pages: [3],
    level: 1,
    gen(R) {
      const pool = [
        [9, 225, 4], [10, 125, 8], [24, 16, 150], [57, 38, 150], [78, 325, 24], [88, 352, 25],
        [17, 425, 4], [12, 16, 75], [15, 125, 12], [18, 75, 24], [21, 175, 12], [26, 325, 8],
        [27, 45, 60], [31, 62, 50], [35, 175, 20], [36, 45, 80], [39, 325, 12], [42, 175, 24],
        [45, 125, 36], [45, 225, 20], [48, 32, 150], [50, 125, 40], [51, 425, 12], [54, 45, 120],
        [63, 45, 140], [63, 175, 36], [65, 325, 20], [68, 425, 16], [72, 45, 160], [77, 175, 44]
      ];
      const [A, B100, Q] = R.pick(pool);
      const A100 = A * 100;
      const Bstr = (B100 / 100).toFixed(2);

      const correct = `${A100}, ${B100}, ${A100}, ${B100}, ${Q}`;
      const wrongs = [
        `${A * 10}, ${B100}, ${A * 10}, ${B100}, ${Q}`,
        `${A100}, ${B100}, ${A100}, ${B100}, ${Q * 10}`,
        `${A100}, ${B100 * 10}, ${A100}, ${B100 * 10}, ${Q}`,
        `${A}, ${B100}, ${A}, ${B100}, ${Q}`,
        `${A100}, ${B100}, ${B100}, ${A100}, ${Q}`,
        `${A100}, ${B100}, ${A100}, ${B100}, ${Q + 4}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'fracConvert',
            lhs: `${A} ÷ ${Bstr}`,
            num1: '[㉠]',
            den1: 100,
            num2: '[㉡]',
            den2: 100,
            a: '[㉢]',
            b: '[㉣]',
            res: '[㉤]'
          }
        },
        choices,
        answer,
        solution: `$${A} \\div ${Bstr} = \\frac{${A100}}{100} \\div \\frac{${B100}}{100} = ${A100} \\div ${B100} = ${Q}$이다.`
      };
    }
  });

  // [e605b04] 4쪽, 5쪽 하단: (자연수)÷(소수 두 자리 수) 세로셈
  T.push({
    id: 'e605b04',
    name: '(자연수)÷(소수 두 자리 수)의 세로셈',
    pages: [4, 5],
    level: 2,
    gen(R) {
      const pool = [
        [12, 16, 75], [26, 325, 8], [31, 62, 50], [45, 225, 20], [50, 125, 40], [63, 45, 140],
        [77, 175, 44], [84, 42, 200], [91, 364, 25], [100, 625, 16], [157, 314, 50], [229, 458, 50],
        [18, 75, 24], [23, 92, 25], [47, 235, 20], [59, 236, 25], [71, 142, 50], [150, 625, 24],
        [15, 75, 20], [21, 175, 12], [27, 225, 12], [35, 125, 28], [36, 45, 80], [42, 35, 120],
        [48, 32, 150], [54, 225, 24], [65, 325, 20], [72, 45, 160], [81, 225, 36], [96, 64, 150]
      ];
      const [A, B100, Q] = R.pick(pool);
      const Bstr = (B100 / 100).toFixed(2);

      return {
        question: '나눗셈을 계산하여 몫을 구하세요.',
        figure: {
          tool: 'drawDecLongDivE218H',
          input: {
            mode: 'simple',
            d: Bstr,
            dividend: String(A),
            boxed: false
          }
        },
        answer: Q,
        solution: `나누는 수와 나누어지는 수에 똑같이 $100$을 곱하여 계산하면 $${A} \\div ${Bstr} = ${A * 100} \\div ${B100} = ${Q}$이다.`
      };
    }
  });

  // [e605b05] 6쪽 왼쪽 열: 나누어지는 수가 같고 나누는 수가 1/10배, 1/100배가 될 때의 몫
  T.push({
    id: 'e605b05',
    name: '나누는 수가 1/10배, 1/100배일 때 몫의 변화',
    pages: [6],
    level: 2,
    gen(R) {
      const pool = [
        [15, 5, 3], [24, 4, 6], [35, 7, 5], [42, 6, 7], [54, 9, 6], [72, 8, 9],
        [12, 3, 4], [12, 4, 3], [16, 4, 4], [18, 3, 6], [18, 6, 3], [20, 4, 5],
        [20, 5, 4], [21, 3, 7], [21, 7, 3], [24, 6, 4], [24, 8, 3], [27, 3, 9],
        [27, 9, 3], [28, 4, 7], [28, 7, 4], [30, 5, 6], [30, 6, 5], [32, 4, 8],
        [32, 8, 4], [36, 4, 9], [36, 6, 6], [36, 9, 4], [40, 5, 8], [40, 8, 5],
        [45, 5, 9], [45, 9, 5], [48, 6, 8], [48, 8, 6], [56, 7, 8], [63, 7, 9]
      ];
      const [A, B, Q] = R.pick(pool);
      const b1 = (B / 10).toFixed(1);
      const b2 = (B / 100).toFixed(2);
      const q1 = Q, q2 = Q * 10, q3 = Q * 100;

      const correct = `${q1}, ${q2}, ${q3}`;
      const wrongs = [
        `${q1}, ${q1}, ${q1}`,
        `${q1}, ${q2}, ${q2}`,
        `${q2}, ${q3}, ${q3 * 10}`,
        `${q3}, ${q2}, ${q1}`,
        `${q1}, ${q2 + 10}, ${q3 + 100}`,
        `${q1 + 1}, ${q2 + 10}, ${q3 + 100}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'box',
            lines: [
              `${A} ÷ ${B} = [㉠]`,
              `${A} ÷ ${b1} = [㉡]`,
              `${A} ÷ ${b2} = [㉢]`
            ],
            rounded: true
          }
        },
        choices,
        answer,
        solution: `나누어지는 수가 같을 때 나누는 수가 $\\frac{1}{10}$배, $\\frac{1}{100}$배가 되면 몫은 $10$배, $100$배가 되므로 차례로 $${q1}$, $${q2}$, $${q3}$이다.`
      };
    }
  });

  // [e605b06] 6쪽 오른쪽 열: 나누는 수가 같고 나누어지는 수가 10배, 100배가 될 때의 몫
  T.push({
    id: 'e605b06',
    name: '나누어지는 수가 10배, 100배일 때 몫의 변화',
    pages: [6],
    level: 2,
    gen(R) {
      const pool = [
        [128, 8, 16], [192, 3, 64], [216, 6, 36], [243, 9, 27], [376, 4, 94], [469, 7, 67],
        [112, 4, 28], [112, 7, 16], [126, 6, 21], [135, 5, 27], [144, 6, 24], [144, 8, 18],
        [156, 4, 39], [168, 7, 24], [175, 5, 35], [184, 8, 23], [196, 7, 28], [224, 7, 32],
        [225, 9, 25], [234, 6, 39], [252, 7, 36], [256, 8, 32], [288, 9, 32], [315, 7, 45],
        [324, 6, 54], [336, 7, 48], [344, 8, 43], [369, 9, 41], [384, 6, 64], [432, 8, 54]
      ];
      const [A, B, Q] = R.pick(pool);
      const a1 = (A / 100).toFixed(2);
      const a2 = (A / 10).toFixed(1);
      const a3 = String(A);
      const bStr = (B / 100).toFixed(2);
      const q1 = Q, q2 = Q * 10, q3 = Q * 100;

      const correct = `${q1}, ${q2}, ${q3}`;
      const wrongs = [
        `${q3}, ${q2}, ${q1}`,
        `${q1}, ${q1}, ${q1}`,
        `${q2}, ${q3}, ${q3 * 10}`,
        `${q1}, ${q2}, ${q2}`,
        `${q1 + 1}, ${q2 + 10}, ${q3 + 100}`,
        `${q1}, ${q3}, ${q2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'box',
            lines: [
              `${a1} ÷ ${bStr} = [㉠]`,
              `${a2} ÷ ${bStr} = [㉡]`,
              `${a3} ÷ ${bStr} = [㉢]`
            ],
            rounded: true
          }
        },
        choices,
        answer,
        solution: `나누는 수가 같을 때 나누어지는 수가 $10$배, $100$배가 되면 몫도 $10$배, $100$배가 되므로 차례로 $${q1}$, $${q2}$, $${q3}$이다.`
      };
    }
  });

  // [e605b07] 7쪽: 세로셈을 이용하여 몫을 반올림해 소수 첫째/둘째 자리까지 나타내기 (빈칸 완성)
  T.push({
    id: 'e605b07',
    name: '몫을 반올림하여 나타내기 - 세로셈과 반올림 과정',
    pages: [7],
    level: 2,
    gen(R) {
      // [dividendStr, d, qInt, qFrac3Str, r1Sub, r1Rem, r2Sub, r2Rem, r3Sub, r3Rem, ans1, ans2]
      const pool = [
        ['26.9', 8, '3', '362', '24', '29', '24', '50', '48', '20', '16', '4', '3.4', '3.36'],
        ['33.23', 6, '5', '538', '30', '32', '30', '23', '18', '50', '48', '2', '5.5', '5.54'],
        ['17.3', 6, '2', '883', '12', '53', '48', '50', '48', '20', '18', '2', '2.9', '2.88'],
        ['25.4', 7, '3', '628', '21', '44', '42', '20', '14', '60', '56', '4', '3.6', '3.63'],
        ['19.7', 6, '3', '283', '18', '17', '12', '50', '48', '20', '18', '2', '3.3', '3.28'],
        ['29.3', 8, '3', '662', '24', '53', '48', '50', '48', '20', '16', '4', '3.7', '3.66'],
        ['31.7', 6, '5', '283', '30', '17', '12', '50', '48', '20', '18', '2', '5.3', '5.28'],
        ['37.9', 8, '4', '737', '32', '59', '56', '30', '24', '60', '56', '4', '4.7', '4.74'],
        ['43.7', 6, '7', '283', '42', '17', '12', '50', '48', '20', '18', '2', '7.3', '7.28'],
        ['46.7', 8, '5', '837', '40', '67', '64', '30', '24', '60', '56', '4', '5.8', '5.84'],
        ['52.3', 7, '7', '471', '49', '33', '28', '50', '49', '10', '7', '3', '7.5', '7.47'],
        ['58.9', 8, '7', '362', '56', '29', '24', '50', '48', '20', '16', '4', '7.4', '7.36'],
        ['22.9', 6, '3', '816', '18', '49', '48', '10', '6', '40', '36', '4', '3.8', '3.82'],
        ['38.6', 7, '5', '514', '35', '36', '35', '10', '7', '30', '28', '2', '5.5', '5.51'],
        ['41.3', 6, '6', '883', '36', '53', '48', '50', '48', '20', '18', '2', '6.9', '6.88'],
        ['53.8', 7, '7', '685', '49', '48', '42', '60', '56', '40', '35', '5', '7.7', '7.69'],
        ['61.7', 8, '7', '712', '56', '57', '56', '10', '8', '20', '16', '4', '7.7', '7.71'],
        ['67.4', 7, '9', '628', '63', '44', '42', '20', '14', '60', '56', '4', '9.6', '9.63'],
        ['74.9', 8, '9', '362', '72', '29', '24', '50', '48', '20', '16', '4', '9.4', '9.36'],
        ['65.2', 7, '9', '314', '63', '22', '21', '10', '7', '30', '28', '2', '9.3', '9.31']
      ];
      const [divStr, d, qInt, qFrac3, r0Sub, r1, r1Sub, r2, r2Sub, r3, r3Sub, r4, ans1, ans2] = R.pick(pool);
      const askFirst = R.int(0, 1) === 0;
      const dividendPad = divStr.split('.')[1].length === 1 ? divStr + '00' : divStr + '0';
      const targetPlace = askFirst ? '첫째' : '둘째';
      const roundPlace = askFirst ? '둘째' : '셋째';
      const finalAns = askFirst ? ans1 : ans2;
      const wrongPlace = askFirst ? '첫째' : '둘째';
      const otherAns = askFirst ? ans2 : ans1;
      const altAns = (Number(finalAns) + (askFirst ? 0.1 : 0.01)).toFixed(askFirst ? 1 : 2);

      const correct = `${qFrac3}, ${roundPlace}, ${finalAns}`;
      const wrongs = [
        `${qFrac3}, ${wrongPlace}, ${finalAns}`,
        `${qFrac3}, ${roundPlace}, ${altAns}`,
        `${qFrac3}, ${wrongPlace}, ${altAns}`,
        `${qFrac3}, ${roundPlace}, ${otherAns}`,
        `${Number(qFrac3) + 1}, ${roundPlace}, ${finalAns}`,
        `${Number(qFrac3) + 1}, ${wrongPlace}, ${altAns}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivRoundE221H',
          input: {
            d: String(d),
            dividend: dividendPad,
            q: [qInt, '.', '[㉠]'],
            rows: [
              { tokens: r0Sub.split(''), colStart: 0, line: true },
              { tokens: r1.split(''), colStart: 1 },
              { tokens: r1Sub.split(''), colStart: 1, line: true },
              { tokens: r2.split(''), colStart: 2 },
              { tokens: r2Sub.split(''), colStart: 2, line: true },
              { tokens: r3.split(''), colStart: 3 },
              { tokens: r3Sub.split(''), colStart: 3, line: true },
              { tokens: r4.split(''), colStart: 4 }
            ],
            frame: 'rect',
            bottomBox: {
              lines: [
                `${divStr} ÷ ${d}의 몫을 반올림하여 소수 ${targetPlace} 자리까지`,
                `나타내려면 소수 [㉡] 자리에서 반올림해야 하므로`,
                `몫은 [㉢]입니다.`
              ]
            }
          }
        },
        choices,
        answer,
        solution: `$${divStr} \\div ${d} = ${qInt}.${qFrac3}\\cdots$이므로 몫을 반올림하여 소수 ${targetPlace} 자리까지 나타내려면 소수 ${roundPlace} 자리에서 반올림하여 $${finalAns}$이다.`
      };
    }
  });

  // [e605b08] 8쪽(1~8), 9쪽(1~5): (소수)÷(자연수)의 몫을 반올림하여 소수 첫째 자리까지 나타내기
  T.push({
    id: 'e605b08',
    name: '(소수)÷(자연수)의 몫을 반올림하여 소수 첫째 자리까지 나타내기',
    pages: [8, 9],
    level: 2,
    gen(R) {
      const pool = [
        ['6.91', 2, 3.5], ['47.3', 3, 15.8], ['20.5', 4, 5.1], ['22.13', 5, 4.4],
        ['38.5', 6, 6.4], ['51.6', 7, 7.4], ['34.2', 8, 4.3], ['72.8', 9, 8.1],
        ['6.4', 3, 2.1], ['8.11', 5, 1.6], ['14.7', 4, 3.7], ['56.6', 8, 7.1],
        ['68.7', 9, 7.6], ['11.3', 3, 3.8], ['17.5', 4, 4.4], ['26.8', 6, 4.5],
        ['31.4', 7, 4.5], ['43.7', 8, 5.5], ['52.4', 9, 5.8], ['19.3', 6, 3.2],
        ['25.7', 7, 3.7], ['39.4', 6, 6.6], ['45.3', 7, 6.5], ['61.4', 9, 6.8],
        ['13.5', 4, 3.4], ['29.8', 7, 4.3], ['33.5', 8, 4.2], ['49.7', 6, 8.3]
      ];
      const [divStr, d, ans] = R.pick(pool);
      const q2 = (Math.floor((Number(divStr) / d) * 100) / 100).toFixed(2);

      return {
        question: '몫을 반올림하여 소수 첫째 자리까지 나타내세요.',
        figure: {
          tool: 'drawDecLongDivE199H',
          input: {
            mode: 'simple',
            d: String(d),
            dividend: divStr
          }
        },
        answer: ans,
        solution: `$${divStr} \\div ${d} = ${q2}\\cdots$이므로 몫의 소수 둘째 자리에서 반올림하여 소수 첫째 자리까지 나타내면 $${ans.toFixed(1)}$이다.`
      };
    }
  });

  // [e605b09] 8쪽(9~10), 9쪽(6~10): (소수)÷(소수)의 몫을 반올림하여 소수 첫째 자리까지 나타내기
  T.push({
    id: 'e605b09',
    name: '(소수)÷(소수)의 몫을 반올림하여 소수 첫째 자리까지 나타내기',
    pages: [8, 9],
    level: 3,
    gen(R) {
      const pool = [
        ['3.74', '5.1', 0.7], ['87.6', '2.3', 38.1], ['7.9', '0.6', 13.2],
        ['9.8', '4.2', 2.3], ['84.9', '2.1', 40.4], ['25.4', '7.7', 3.3],
        ['40.15', '9.4', 4.3], ['5.8', '0.7', 8.3], ['8.5', '0.9', 9.4],
        ['12.4', '1.4', 8.9], ['15.7', '2.4', 6.5], ['19.3', '3.5', 5.5],
        ['23.6', '4.5', 5.2], ['28.9', '5.4', 5.4], ['31.7', '6.2', 5.1],
        ['36.4', '7.5', 4.9], ['42.8', '8.2', 5.2], ['14.6', '1.8', 8.1],
        ['21.5', '3.2', 6.7], ['27.4', '4.8', 5.7], ['34.9', '5.6', 6.2],
        ['46.3', '7.2', 6.4], ['53.7', '8.4', 6.4], ['62.5', '9.2', 6.8]
      ];
      const [divStr, dStr, ans] = R.pick(pool);
      const q2 = (Math.floor((Number(divStr) / Number(dStr)) * 100) / 100).toFixed(2);

      return {
        question: '몫을 반올림하여 소수 첫째 자리까지 나타내세요.',
        figure: {
          tool: 'drawDecLongDivE215H',
          input: {
            mode: 'simple',
            d: dStr,
            dividend: divStr
          }
        },
        answer: ans,
        solution: `$${divStr} \\div ${dStr} = ${q2}\\cdots$이므로 몫의 소수 둘째 자리에서 반올림하여 소수 첫째 자리까지 나타내면 $${ans.toFixed(1)}$이다.`
      };
    }
  });

  // [e605b10] 10쪽(1~4): (소수)÷(자연수)의 몫을 반올림하여 소수 둘째 자리까지 나타내기
  T.push({
    id: 'e605b10',
    name: '(소수)÷(자연수)의 몫을 반올림하여 소수 둘째 자리까지 나타내기',
    pages: [10],
    level: 3,
    gen(R) {
      const pool = [
        ['7.43', 4, 1.86], ['3.5', 6, 0.58], ['20.9', 9, 2.32], ['42.04', 16, 2.63],
        ['8.3', 6, 1.38], ['11.5', 7, 1.64], ['14.9', 6, 2.48], ['17.3', 7, 2.47],
        ['19.7', 6, 3.28], ['23.5', 7, 3.36], ['25.4', 9, 2.82], ['28.7', 6, 4.78],
        ['31.4', 7, 4.49], ['34.7', 9, 3.86], ['37.9', 8, 4.74], ['41.3', 6, 6.88],
        ['46.7', 8, 5.84], ['52.3', 7, 7.47], ['58.9', 8, 7.36], ['65.2', 7, 9.31],
        ['9.23', 4, 2.31], ['13.4', 3, 4.47], ['16.7', 3, 5.57], ['22.9', 6, 3.82]
      ];
      const [divStr, d, ans] = R.pick(pool);
      const q3 = (Math.floor((Number(divStr) / d) * 1000) / 1000).toFixed(3);

      return {
        question: '몫을 반올림하여 소수 둘째 자리까지 나타내세요.',
        figure: {
          tool: 'drawDecLongDivE199H',
          input: {
            mode: 'simple',
            d: String(d),
            dividend: divStr
          }
        },
        answer: ans,
        solution: `$${divStr} \\div ${d} = ${q3}\\cdots$이므로 몫의 소수 셋째 자리에서 반올림하여 소수 둘째 자리까지 나타내면 $${ans.toFixed(2)}$이다.`
      };
    }
  });

  // [e605b11] 10쪽(5~10): (소수)÷(소수)의 몫을 반올림하여 소수 둘째 자리까지 나타내기
  T.push({
    id: 'e605b11',
    name: '(소수)÷(소수)의 몫을 반올림하여 소수 둘째 자리까지 나타내기',
    pages: [10],
    level: 3,
    gen(R) {
      const pool = [
        ['8.8', '0.7', 12.57], ['6.32', '1.4', 4.51], ['5.65', '3.9', 1.45],
        ['12.8', '5.3', 2.42], ['9.77', '6.2', 1.58], ['26.91', '8.5', 3.17],
        ['4.7', '0.6', 7.83], ['5.9', '0.7', 8.43], ['7.4', '0.9', 8.22],
        ['8.3', '1.2', 6.92], ['9.5', '1.4', 6.79], ['11.3', '1.8', 6.28],
        ['13.7', '2.1', 6.52], ['15.4', '2.3', 6.7], ['17.8', '2.7', 6.59],
        ['19.5', '3.1', 6.29], ['21.4', '3.4', 6.29], ['23.9', '3.7', 6.46],
        ['25.7', '4.2', 6.12], ['28.3', '4.6', 6.15], ['31.6', '5.1', 6.2],
        ['34.5', '5.6', 6.16], ['37.8', '6.1', 6.2], ['41.9', '6.8', 6.16]
      ];
      const [divStr, dStr, ans] = R.pick(pool);
      const q3 = (Math.floor((Number(divStr) / Number(dStr)) * 1000) / 1000).toFixed(3);

      return {
        question: '몫을 반올림하여 소수 둘째 자리까지 나타내세요.',
        figure: {
          tool: 'drawDecLongDivE215H',
          input: {
            mode: 'simple',
            d: dStr,
            dividend: divStr
          }
        },
        answer: ans,
        solution: `$${divStr} \\div ${dStr} = ${q3}\\cdots$이므로 몫의 소수 셋째 자리에서 반올림하여 소수 둘째 자리까지 나타내면 $${ans.toFixed(2)}$이다.`
      };
    }
  });

  // [e605b12] 11쪽(1~4): 뺄셈으로 덜어 내어 소수의 나눗셈에서 자연수 몫과 나머지 구하기
  T.push({
    id: 'e605b12',
    name: '소수의 나눗셈에서 나머지 구하기 - 뺄셈으로 덜어 내기',
    pages: [11],
    level: 1,
    gen(R) {
      const pool = [
        [115, 2, 5, 15], [209, 6, 3, 29], [406, 9, 4, 46], [271, 4, 6, 31],
        [152, 4, 3, 32], [134, 3, 4, 14], [147, 4, 3, 27], [173, 5, 3, 23],
        [194, 6, 3, 14], [225, 7, 3, 15], [263, 6, 4, 23], [295, 7, 4, 15],
        [347, 8, 4, 27], [312, 6, 5, 12], [238, 4, 5, 38], [283, 5, 5, 33],
        [376, 7, 5, 26], [435, 8, 5, 35], [169, 3, 5, 19], [334, 6, 5, 34],
        [187, 4, 4, 27], [259, 6, 4, 19], [385, 9, 4, 25], [218, 5, 4, 18]
      ];
      const [A10, d, q, rem10] = R.pick(pool);
      const Astr = (A10 / 10).toFixed(1);
      const remStr = (rem10 / 10).toFixed(1);
      const subChain = Astr + (' − ' + d).repeat(q) + ' = [㉠]';
      const josaD = H.josa(String(d), '을를');
      const josaGa = '이(가)';

      const correct = `${remStr}, ${q}, ${remStr}, ${q}, ${remStr}`;
      const wrongs = [
        `${remStr}, ${q}, ${rem10}, ${q}, ${rem10}`,
        `${rem10}, ${q}, ${rem10}, ${q}, ${rem10}`,
        `${remStr}, ${q + 1}, ${remStr}, ${q + 1}, ${remStr}`,
        `${q}, ${remStr}, ${q}, ${remStr}, ${q}`,
        `${remStr}, ${q}, ${remStr}, ${remStr}, ${q}`,
        `${(rem10 / 100).toFixed(2)}, ${q}, ${(rem10 / 100).toFixed(2)}, ${q}, ${(rem10 / 100).toFixed(2)}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `• ${subChain}`,
              `• ${Astr}에서 ${d}${josaD} [㉡]번 덜어 내면 [㉢]${josaGa} 남습니다.`,
              `• ${Astr} ÷ ${d} = [㉣] … [㉤]`
            ],
            rounded: true
          }
        },
        choices,
        answer,
        solution: `$${Astr}$에서 $${d}$${josaD} $${q}$번 덜어 내면 $${remStr}$${H.josa(remStr, '이가')} 남으므로 $${Astr} \\div ${d}$의 몫은 $${q}$이고 나머지는 $${remStr}$이다.`
      };
    }
  });

  // [e605b13] 11쪽(5~8): 세로셈에서 자연수 몫과 곱한 값 빈칸 채우기
  T.push({
    id: 'e605b13',
    name: '소수의 나눗셈에서 나머지 구하기 - 세로셈 빈칸 채우기',
    pages: [11],
    level: 1,
    gen(R) {
      const pool = [
        [192, 3, 6, 18, 12], [347, 5, 6, 30, 47], [583, 7, 8, 56, 23], [275, 8, 3, 24, 35],
        [152, 4, 3, 12, 32], [224, 3, 7, 21, 14], [376, 7, 5, 35, 26], [619, 8, 7, 56, 59],
        [213, 5, 4, 20, 13], [168, 7, 2, 14, 28], [392, 4, 9, 36, 32], [372, 6, 6, 36, 12],
        [404, 5, 8, 40, 4], [651, 7, 9, 63, 21], [288, 8, 3, 24, 48], [715, 9, 7, 63, 85],
        [293, 4, 7, 28, 13], [467, 6, 7, 42, 47], [534, 8, 6, 48, 54], [673, 9, 7, 63, 43],
        [257, 3, 8, 24, 17], [389, 5, 7, 35, 39], [446, 7, 6, 42, 26], [517, 6, 8, 48, 37]
      ];
      const [A10, d, q, prod, rem10] = R.pick(pool);
      const Astr = (A10 / 10).toFixed(1);
      const remStr = (rem10 / 10).toFixed(1);
      const remTokens = remStr.split('');

      const correct = `${q}, ${prod}`;
      const wrongs = [
        `${q}, ${prod * 10}`,
        `${q * 10}, ${prod * 10}`,
        `${q - 1}, ${(q - 1) * d}`,
        `${q + 1}, ${(q + 1) * d}`,
        `${prod}, ${q}`,
        `${q}, ${prod + d}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '세로셈에서 몫을 자연수 부분까지 구할 때, ㉠과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivRoundE221H',
          input: {
            d: String(d),
            dividend: Astr,
            q: ['[㉠]'],
            rows: [
              { tokens: ['[㉡]'], colStart: 0, line: true },
              { tokens: remTokens, colStart: 1 }
            ],
            frame: 'none'
          }
        },
        choices,
        answer,
        solution: `$${Astr} \\div ${d}$에서 몫을 자연수 부분까지 구하면 몫은 ㉠ $= ${q}$이고, $${d} \\times ${q} = ${prod}$이므로 ㉡ $= ${prod}$, 나머지는 $${remStr}$이다.`
      };
    }
  });

  // [e605b14] 12쪽, 13쪽: 나눗셈의 몫을 자연수 부분까지 구하고 나머지와 검산식 알아보기
  T.push({
    id: 'e605b14',
    name: '몫을 자연수 부분까지 구하고 나머지와 확인 식 구하기',
    pages: [12, 13],
    level: 2,
    gen(R) {
      const pool = [
        [103, 2, 5, 3], [127, 3, 4, 7], [213, 5, 4, 13], [168, 7, 2, 28],
        [392, 4, 9, 32], [267, 2, 13, 7], [372, 6, 6, 12], [404, 5, 8, 4],
        [669, 2, 33, 9], [554, 3, 18, 14], [765, 5, 15, 15], [651, 7, 9, 21],
        [288, 8, 3, 48], [715, 9, 7, 85], [1182, 7, 16, 62], [2583, 4, 64, 23],
        [1235, 9, 13, 65], [1364, 6, 22, 44], [1538, 6, 25, 38], [3136, 8, 39, 16],
        [193, 6, 3, 13], [224, 3, 7, 14], [376, 7, 5, 26], [921, 4, 23, 1],
        [314, 2, 15, 14], [619, 8, 7, 59], [3728, 5, 74, 28], [1305, 9, 14, 45]
      ];
      const [A10, d, q, rem10] = R.pick(pool);
      const Astr = (A10 / 10).toFixed(1);
      const remStr = (rem10 / 10).toFixed(1);
      const withCheck = R.int(0, 1) === 1;

      const correct = `${q}, ${remStr}`;
      const wrongs = [
        `${q}, ${rem10}`,
        `${q * 10}, ${remStr}`,
        `${q}, ${(rem10 / 100).toFixed(2)}`,
        `${q - 1}, ${(rem10 + d * 10) / 10}`,
        `${q + 1}, ${rem10}`,
        `${q * 10}, ${rem10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const lines = withCheck
        ? [`${Astr} ÷ ${d} = [㉠] … [㉡]`, `확인: ${d} × [㉠] + [㉡] = ${Astr}`]
        : [`${Astr} ÷ ${d} = [㉠] … [㉡]`];

      return {
        question: '나눗셈의 몫을 자연수 부분까지 구할 때, 몫 ㉠과 나머지 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'box',
            lines,
            rounded: true
          }
        },
        choices,
        answer,
        solution: `$${Astr} = ${d} \\times ${q} + ${remStr}$이므로 몫을 자연수 부분까지 구하면 몫은 $${q}$이고 나머지는 $${remStr}$이다.`
      };
    }
  });

  // [e605b15] 14쪽: 가로·세로 ㄱ자 나눗셈 격자에서 자연수 몫과 나머지 구하기
  T.push({
    id: 'e605b15',
    name: '가로·세로 나눗셈 표에서 자연수 몫과 나머지 구하기',
    pages: [14],
    level: 2,
    gen(R) {
      const pool = [
        [324, 7, 4, 4, 44, 8, 4],
        [261, 3, 5, 8, 21, 5, 11],
        [633, 6, 9, 10, 33, 7, 3],
        [197, 8, 2, 2, 37, 9, 17],
        [472, 5, 8, 9, 22, 5, 72],
        [1088, 4, 9, 27, 8, 12, 8],
        [505, 3, 6, 16, 25, 8, 25],
        [926, 2, 7, 46, 6, 13, 16],
        [387, 5, 6, 7, 37, 6, 27],
        [458, 4, 7, 11, 18, 6, 38],
        [534, 8, 5, 6, 54, 10, 34],
        [679, 6, 8, 11, 19, 8, 39],
        [743, 9, 4, 8, 23, 18, 23],
        [815, 7, 6, 11, 45, 13, 35],
        [592, 3, 9, 19, 22, 6, 52],
        [418, 6, 5, 6, 58, 8, 18],
        [764, 5, 7, 15, 14, 10, 64],
        [853, 4, 9, 21, 13, 9, 43],
        [627, 8, 5, 7, 67, 12, 27],
        [943, 7, 4, 13, 33, 23, 23]
      ];
      const [A10, hD, vD, hQ, hR10, vQ, vR10] = R.pick(pool);
      const Astr = (A10 / 10).toFixed(1);
      const hR = (hR10 / 10).toFixed(1);
      const vR = (vR10 / 10).toFixed(1);

      const correct = `${hQ}, ${hR}, ${vQ}, ${vR}`;
      const wrongs = [
        `${hQ}, ${hR10}, ${vQ}, ${vR10}`,
        `${hQ}, ${hR}, ${vQ}, ${vR10}`,
        `${hQ}, ${hR10}, ${vQ}, ${vR}`,
        `${vQ}, ${vR}, ${hQ}, ${hR}`,
        `${hQ * 10}, ${hR}, ${vQ * 10}, ${vR}`,
        `${hQ + 1}, ${hR}, ${vQ + 1}, ${vR}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈의 몫을 자연수 부분까지 구하여 ㉠, ㉢에 쓰고 나머지를 ㉡, ㉣에 쓸 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawRemGridCrossE605B',
          input: {
            dividend: Astr,
            hDiv: String(hD),
            vDiv: String(vD),
            hQuot: '㉠',
            hRem: '㉡',
            vQuot: '㉢',
            vRem: '㉣'
          }
        },
        choices,
        answer,
        solution: `$${Astr} \\div ${hD} = ${hQ} \\cdots ${hR}$이므로 ㉠ $= ${hQ}$, ㉡ $= ${hR}$이고, $${Astr} \\div ${vD} = ${vQ} \\cdots ${vR}$이므로 ㉢ $= ${vQ}$, ㉣ $= ${vR}$이다.`
      };
    }
  });

  // 로컬 보정(입력만): 긴 줄은 두 줄로
  T.forEach(t => { if (t.id !== 'e605b12') return; const g = t.gen; t.gen = R => { const r = g(R), I = r.figure.input; I.lines = I.lines.flatMap(l => { const i = l.indexOf('덜어 내면 '); return i > 0 ? [l.slice(0, i + 5), '  ' + l.slice(i + 6)] : [l]; }); return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e605b07') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawLongDivRoundE221H') f.tool = 'drawLongDivRoundE221HFix3'; return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix4)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e605b07') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawLongDivRoundE221HFix3') f.tool = 'drawLongDivRoundE221HFix4'; return r; }; });
  // 로컬 보정(입력만): 몫의 소수점이 빈칸 상자에 가리지 않게 소수점을 앞 숫자 칸에 붙이고 자리를 빈 칸으로 맞춤
  T.forEach(t => { if (t.id !== 'e605b07') return; const g = t.gen; t.gen = R => { const r = g(R), I = r.figure.input, q = I.q, k = q.indexOf('.'), pre = String(I.dividend).indexOf('.') - k; if (k > 0 && pre >= 0) I.q = Array(pre).fill('').concat(q.slice(0, k - 1), [q[k - 1] + '.'], q.slice(k + 1)); return r; }; });
  return {
    unit: 'e605b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e605b',e)}}
