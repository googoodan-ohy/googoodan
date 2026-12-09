// ---- e306a
if(!CALLS['e306a']){CALLS['e306a']=1;try{
/**
 * drawLTableDive306a(input)
 * - 가로·세로 나눗셈 ㄱ자 표와 화살표를 그린다 (14쪽 유형).
 * - 필드: { start: number, rightDiv: number, downDiv: number, rightAns: string|number, downAns: string|number }
 * - 예시: { start: 52, rightDiv: 4, downDiv: 2, rightAns: '㉠', downAns: '㉡' }
 */
function drawLTableDive306a(input) {
  const start = input.start, rDiv = input.rightDiv, dDiv = input.downDiv;
  const rAns = input.rightAns !== undefined ? input.rightAns : '㉠';
  const dAns = input.downAns !== undefined ? input.downAns : '㉡';
  const W = 260, H = 190;
  const x0 = 56, y0 = 44, cw = 60, ch = 44;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 가로 화살표 (위쪽)
  const ay = y0 - 18, ax1 = x0 + 6, ax2 = x0 + cw * 2 - 6, amx = (ax1 + ax2) / 2;
  s += '<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 8) + '" y2="' + ay + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  s += '<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 12) + ',' + (ay - 6) + ' ' + (ax2 - 12) + ',' + (ay + 6) + '" fill="#ED764B"/>';
  s += '<circle cx="' + amx + '" cy="' + ay + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + amx + '" y="' + (ay + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">÷</text>';
  // 세로 화살표 (왼쪽)
  const vx = x0 - 22, vy1 = y0 + 6, vy2 = y0 + ch * 2 - 6, vmy = (vy1 + vy2) / 2;
  s += '<line x1="' + vx + '" y1="' + vy1 + '" x2="' + vx + '" y2="' + (vy2 - 8) + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  s += '<polygon points="' + vx + ',' + vy2 + ' ' + (vx - 6) + ',' + (vy2 - 12) + ' ' + (vx + 6) + ',' + (vy2 - 12) + '" fill="#ED764B"/>';
  s += '<circle cx="' + vx + '" cy="' + vmy + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + vx + '" y="' + (vmy + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">÷</text>';
  // 칸 그리기 도우미
  function cell(gx, gy, val, fill) {
    const x = x0 + gx * cw, y = y0 + gy * ch;
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">' + val + '</text>';
  }
  cell(0, 0, start, '#AEDDCF');
  cell(1, 0, rDiv, '#D9F0E9');
  cell(2, 0, rAns, '#FFFFFF');
  cell(0, 1, dDiv, '#D9F0E9');
  cell(0, 2, dAns, '#FFFFFF');
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawLTableDive306a: drawLTableDive306a
};

REGISTER((function (H) {
  const T = [];

  // 유틸: 내림이 없는 (몇십)÷(몇) 쌍 목록 (몫이 몇십)
  const NO_BORROW_TENS = [
    [20, 2], [30, 3], [40, 2], [40, 4], [50, 5],
    [60, 2], [60, 3], [60, 6], [70, 7],
    [80, 2], [80, 4], [80, 8], [90, 3], [90, 9]
  ];

  // 유틸: 내림이 있는 (몇십)÷(몇) 쌍 목록 (십의 자리가 나누는 수로 나누어떨어지지 않으나 전체는 나누어떨어짐)
  const BORROW_TENS = [
    [30, 2], [50, 2], [60, 4], [60, 5], [70, 2],
    [70, 5], [80, 5], [90, 2], [90, 5], [90, 6]
  ];

  // 유틸: 내림이 없고 나머지가 없는 (몇십몇)÷(몇) 목록 (십의 자리, 일의 자리가 각각 나누어떨어짐, 일의 자리 > 0)
  const NO_BORROW_2D = [];
  for (let d = 2; d <= 9; d++) {
    for (let qT = 1; qT <= 9; qT++) {
      if (d * qT >= 10) continue;
      for (let qO = 1; qO <= 9; qO++) {
        if (d * qO >= 10) continue;
        NO_BORROW_2D.push([d * qT * 10 + d * qO, d]);
      }
    }
  }

  // 유틸: 내림이 있고 나머지가 없는 (몇십몇)÷(몇) 목록 (30~98, 십의 자리가 d로 나누어떨어지지 않음)
  const BORROW_2D = [];
  for (let d = 2; d <= 9; d++) {
    for (let n = 30; n <= 98; n++) {
      if (n % d !== 0) continue;
      const q = n / d;
      if (q < 11 || q > 49) continue;
      const t = Math.floor(n / 10);
      if (t < d || t % d === 0) continue;
      BORROW_2D.push([n, d]);
    }
  }

  // [1] 1쪽: 내림이 없는 (몇십)÷(몇) - 십 모형 그림
  T.push({
    id: 'e306a01',
    name: '내림이 없는 (몇십)÷(몇) - 수 모형 그림',
    pages: [1],
    level: 1,
    gen(R) {
      const [a, d] = R.pick(NO_BORROW_TENS.filter(x => x[1] <= 4));
      const t = a / 10;
      const qT = t / d;
      const ans = a / d;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDivModelE92H',
          input: {
            mode: 'base10Split',
            h: 0, t: t, o: 0,
            groups: d, qT: qT, qO: 0, rem: 0,
            eq: a + ' ÷ ' + d + ' = [□]'
          }
        },
        answer: ans,
        solution: '십 모형 $' + t + '$개를 똑같이 $' + d + '$묶음으로 나누면 한 묶음에 십 모형이 $' + qT + '$개씩이므로 $' + a + ' \\div ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // [2] 2쪽 위: (몇)÷(몇)을 이용하여 (몇십)÷(몇) 계산하기
  T.push({
    id: 'e306a02',
    name: '내림이 없는 (몇십)÷(몇) - 화살표 연결 식',
    pages: [2],
    level: 1,
    gen(R) {
      const [a, d] = R.pick(NO_BORROW_TENS);
      const t = a / 10;
      const q1 = t / d;
      const q2 = a / d;
      const correct = '㉠ ' + q1 + ', ㉡ ' + q2;
      const wrongs = [
        '㉠ ' + q2 + ', ㉡ ' + q1,
        '㉠ ' + q1 + ', ㉡ ' + q1,
        '㉠ ' + (q1 + 1) + ', ㉡ ' + ((q1 + 1) * 10),
        '㉠ ' + d + ', ㉡ ' + (d * 10),
        '㉠ ' + q1 + ', ㉡ ' + (q2 + 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivDiagramE90H',
          input: {
            mode: 'arrowEq',
            leftEq: t + ' ÷ ' + d + ' = [㉠]',
            rightEq: a + ' ÷ ' + d + ' = [㉡]'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + t + ' \\div ' + d + ' = ' + q1 + '$이므로 $' + a + ' \\div ' + d + ' = ' + q2 + '$이다. 따라서 ㉠은 $' + q1 + '$, ㉡은 $' + q2 + '$이다.'
      };
    }
  });

  // [3] 2쪽 아래: 몫이 더 큰 나눗셈식 고르기
  T.push({
    id: 'e306a03',
    name: '내림이 없는 (몇십)÷(몇) - 몫의 크기 비교',
    pages: [2],
    level: 2,
    gen(R) {
      const qMap = { 10: [], 20: [], 30: [], 40: [] };
      for (const [a, d] of NO_BORROW_TENS) {
        qMap[a / d].push([a, d]);
      }
      const bigQ = R.pick([20, 30, 40]);
      const smallQs = [10, 20, 30].filter(q => q < bigQ);
      const [bA, bD] = R.pick(qMap[bigQ]);
      const correct = '$' + bA + ' \\div ' + bD + '$';
      const cand = [];
      for (const sq of smallQs) {
        for (const [sA, sD] of qMap[sq]) {
          cand.push('$' + sA + ' \\div ' + sD + '$');
        }
      }
      const wrongs = R.sample(cand, 4);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '몫이 가장 큰 나눗셈식을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '각 나눗셈식의 몫을 구하면 $' + bA + ' \\div ' + bD + ' = ' + bigQ + '$' + H.josa(bigQ, '이가') + ' 가장 크다.'
      };
    }
  });

  // [4] 3쪽: 내림이 있는 (몇십)÷(몇) 가로셈
  T.push({
    id: 'e306a04',
    name: '내림이 있는 (몇십)÷(몇) - 가로셈',
    pages: [3],
    level: 1,
    gen(R) {
      const [a, d] = R.pick(BORROW_TENS);
      const ans = a / d;
      const color = R.pick(['초록', '노랑', '파랑', '분홍', '보라']);
      return {
        question: '그림은 $' + a + ' \\div ' + d + '$를 나타냅니다. □ 안에 알맞은 몫을 쓰세요.',
        figure: {
          tool: 'drawDivDiagramE91H',
          input: {
            mode: 'ovalDiv',
            a: a, b: d,
            blank: '□',
            color: color
          }
        },
        answer: ans,
        solution: '십 모형 $' + (a / 10) + '$개를 일 모형 $' + a + '$개로 바꾸어 $' + d + '$개씩 묶으면 $' + ans + '$묶음이므로 $' + a + ' \\div ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // [5] 4쪽: 내림이 있는 (몇십)÷(몇) - 호 화살표 연산
  T.push({
    id: 'e306a05',
    name: '내림이 있는 (몇십)÷(몇) - 화살표 연산',
    pages: [4],
    level: 1,
    gen(R) {
      const [a, d] = R.pick(BORROW_TENS);
      const ans = a / d;
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'flowOp',
            start: a,
            op: '÷ ' + d,
            end: '□'
          }
        },
        answer: ans,
        solution: '$' + a + ' \\div ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // [6] 5쪽: 나머지가 없는 (몇십몇)÷(몇) - 세로셈 과정 빈칸 채우기
  T.push({
    id: 'e306a06',
    name: '나머지가 없는 (몇십몇)÷(몇) - 세로셈 과정',
    pages: [5],
    level: 2,
    gen(R) {
      const [n, d] = R.pick(NO_BORROW_2D);
      const t = Math.floor(n / 10);
      const o = n % 10;
      const qT = t / d;
      const qO = o / d;
      const q = qT * 10 + qO;
      // 묻는 조합을 바꿔 다양성 확보 (몫 두 자리 + 중간값)
      const askMode = R.int(1, 2);
      let figInput, correct, wrongs, sol;
      if (askMode === 1) {
        // ㉠=몫(전체), ㉡=d*qT, ㉢=o
        figInput = {
          mode: 'steps',
          d: d,
          dividend: [String(t), String(o)],
          q: ['[㉠]', '[ ]'],
          rows: [
            { cells: ['[㉡]', null], line: true },
            { cells: [null, '[㉢]'] },
            { cells: [null, String(o)], line: true },
            { cells: [null, '0'] }
          ]
        };
        correct = '㉠ ' + q + ', ㉡ ' + t + ', ㉢ ' + o;
        wrongs = [
          '㉠ ' + (qO * 10 + qT) + ', ㉡ ' + t + ', ㉢ ' + o,
          '㉠ ' + q + ', ㉡ ' + o + ', ㉢ ' + t,
          '㉠ ' + (q + 10) + ', ㉡ ' + t + ', ㉢ ' + o,
          '㉠ ' + q + ', ㉡ ' + qT + ', ㉢ ' + qO,
          '㉠ ' + (q + 1) + ', ㉡ ' + t + ', ㉢ ' + o
        ];
        sol = '$' + n + ' \\div ' + d + ' = ' + q + '$이므로 몫 ㉠은 $' + q + '$이고, 십의 자리 계산에서 ㉡은 $' + d + ' \\times ' + qT + ' = ' + t + '$, 내려온 일의 자리 수 ㉢은 $' + o + '$이다.';
      } else {
        // ㉠=qT, ㉡=qO, ㉢=d*qO
        figInput = {
          mode: 'steps',
          d: d,
          dividend: [String(t), String(o)],
          q: ['[㉠]', '[㉡]'],
          rows: [
            { cells: [String(t), null], line: true },
            { cells: [null, String(o)] },
            { cells: [null, '[㉢]'], line: true },
            { cells: [null, '0'] }
          ]
        };
        correct = '㉠ ' + qT + ', ㉡ ' + qO + ', ㉢ ' + o;
        wrongs = [
          '㉠ ' + qO + ', ㉡ ' + qT + ', ㉢ ' + o,
          '㉠ ' + qT + ', ㉡ ' + qO + ', ㉢ ' + t,
          '㉠ ' + qT + ', ㉡ ' + (qO + 1) + ', ㉢ ' + o,
          '㉠ ' + (qT + 1) + ', ㉡ ' + qO + ', ㉢ ' + o,
          '㉠ ' + qT + ', ㉡ ' + qO + ', ㉢ ' + qO
        ];
        sol = '몫의 십의 자리 ㉠은 $' + t + ' \\div ' + d + ' = ' + qT + '$, 일의 자리 ㉡은 $' + o + ' \\div ' + d + ' = ' + qO + '$이고, ㉢은 $' + d + ' \\times ' + qO + ' = ' + o + '$이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE92H',
          input: figInput
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // [7] 6~7쪽: 나머지가 없는 (몇십몇)÷(몇) 세로셈 계산하기
  T.push({
    id: 'e306a07',
    name: '나머지가 없는 (몇십몇)÷(몇) - 세로셈',
    pages: [6, 7],
    level: 1,
    gen(R) {
      const [n, d] = R.pick(NO_BORROW_2D);
      const ans = n / d;
      const t = Math.floor(n / 10);
      const o = n % 10;
      return {
        question: '다음을 계산하여 몫을 구하세요.',
        figure: {
          tool: 'drawLongDivE90H',
          input: {
            mode: 'basic',
            d: d,
            dividend: [t, o]
          }
        },
        answer: ans,
        solution: '십의 자리 $' + t + ' \\div ' + d + ' = ' + (t / d) + '$, 일의 자리 $' + o + ' \\div ' + d + ' = ' + (o / d) + '$이므로 $' + n + ' \\div ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // [8] 8쪽: 나머지가 없는 (몇십몇)÷(몇) - 화살표 연산
  T.push({
    id: 'e306a08',
    name: '나머지가 없는 (몇십몇)÷(몇) - 화살표 연산',
    pages: [8],
    level: 1,
    gen(R) {
      const [n, d] = R.pick(NO_BORROW_2D);
      const ans = n / d;
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'flowOp',
            start: n,
            op: '÷ ' + d,
            end: '□'
          }
        },
        answer: ans,
        solution: '$' + n + ' \\div ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // [9] 9쪽: 내림이 있고 나머지가 없는 (몇십몇)÷(몇) - 세로셈 과정 빈칸 채우기
  T.push({
    id: 'e306a09',
    name: '내림이 있고 나머지가 없는 (몇십몇)÷(몇) - 세로셈 과정',
    pages: [9],
    level: 2,
    gen(R) {
      const [n, d] = R.pick(BORROW_2D);
      const t = Math.floor(n / 10);
      const o = n % 10;
      const q = n / d;
      const qT = Math.floor(q / 10);
      const qO = q % 10;
      const p1 = d * qT;
      const remT = t - p1;
      const bringDown = remT * 10 + o;
      const askMode = R.int(1, 2);
      let figInput, correct, wrongs, sol;
      if (askMode === 1) {
        // ㉠=qT, ㉡=qO, ㉢=bringDown
        figInput = {
          mode: 'steps',
          d: d,
          dividend: [String(t), String(o)],
          q: ['[㉠]', '[㉡]'],
          rows: [
            { cells: [String(p1), null], line: true },
            { cells: [String(remT), String(o)] },
            { wide: { start: 0, span: 2, label: '㉢' }, line: true },
            { cells: [null, '0'] }
          ]
        };
        correct = '㉠ ' + qT + ', ㉡ ' + qO + ', ㉢ ' + bringDown;
        wrongs = [
          '㉠ ' + qO + ', ㉡ ' + qT + ', ㉢ ' + bringDown,
          '㉠ ' + qT + ', ㉡ ' + qO + ', ㉢ ' + (p1 * 10),
          '㉠ ' + qT + ', ㉡ ' + (qO + 1) + ', ㉢ ' + (bringDown + d),
          '㉠ ' + (qT + 1) + ', ㉡ ' + qO + ', ㉢ ' + bringDown,
          '㉠ ' + qT + ', ㉡ ' + qO + ', ㉢ ' + remT
        ];
        sol = '몫의 십의 자리 ㉠은 $' + qT + '$, 남은 수 $' + bringDown + '$을 $' + d + '$' + H.josa(d, '으로') + ' 나눈 몫의 일의 자리 ㉡은 $' + qO + '$이고, ㉢은 $' + d + ' \\times ' + qO + ' = ' + bringDown + '$이다.';
      } else {
        // ㉠=q(전체 몫), ㉡=remT, ㉢=bringDown
        figInput = {
          mode: 'steps',
          d: d,
          dividend: [String(t), String(o)],
          q: [String(qT), '[㉠]'],
          rows: [
            { cells: [String(p1), null], line: true },
            { cells: ['[㉡]', String(o)] },
            { wide: { start: 0, span: 2, label: '㉢' }, line: true },
            { cells: [null, '0'] }
          ]
        };
        correct = '㉠ ' + qO + ', ㉡ ' + remT + ', ㉢ ' + bringDown;
        wrongs = [
          '㉠ ' + qT + ', ㉡ ' + remT + ', ㉢ ' + bringDown,
          '㉠ ' + qO + ', ㉡ ' + p1 + ', ㉢ ' + bringDown,
          '㉠ ' + (qO + 1) + ', ㉡ ' + remT + ', ㉢ ' + (bringDown + d),
          '㉠ ' + qO + ', ㉡ ' + (remT + 1) + ', ㉢ ' + bringDown,
          '㉠ ' + qO + ', ㉡ ' + remT + ', ㉢ ' + (p1 * 10)
        ];
        sol = '$' + t + ' - ' + p1 + ' = ' + remT + '$이므로 ㉡은 $' + remT + '$이고, $' + bringDown + ' \\div ' + d + ' = ' + qO + '$이므로 몫의 일의 자리 ㉠은 $' + qO + '$, ㉢은 $' + d + ' \\times ' + qO + ' = ' + bringDown + '$이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE92H',
          input: figInput
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // [10] 10, 11, 13쪽: 내림이 있고 나머지가 없는 (몇십몇)÷(몇) 세로셈 계산하기
  T.push({
    id: 'e306a10',
    name: '내림이 있고 나머지가 없는 (몇십몇)÷(몇) - 세로셈',
    pages: [10, 11, 13],
    level: 2,
    gen(R) {
      const [n, d] = R.pick(BORROW_2D);
      const ans = n / d;
      const t = Math.floor(n / 10);
      const o = n % 10;
      const qT = Math.floor(ans / 10);
      const rem = (t - d * qT) * 10 + o;
      return {
        question: '다음을 계산하여 몫을 구하세요.',
        figure: {
          tool: 'drawLongDivE90H',
          input: {
            mode: 'basic',
            d: d,
            dividend: [t, o]
          }
        },
        answer: ans,
        solution: '십의 자리에서 $' + (d * qT * 10) + '$을 빼면 $' + rem + '$' + H.josa(rem, '이가') + ' 남고, $' + rem + ' \\div ' + d + ' = ' + (ans % 10) + '$이므로 몫은 $' + ans + '$이다.'
      };
    }
  });

  // [11] 12쪽: 내림이 있고 나머지가 없는 (몇십몇)÷(몇) - 화살표 연산
  T.push({
    id: 'e306a11',
    name: '내림이 있고 나머지가 없는 (몇십몇)÷(몇) - 화살표 연산',
    pages: [12],
    level: 2,
    gen(R) {
      const [n, d] = R.pick(BORROW_2D);
      const ans = n / d;
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'flowOp',
            start: n,
            op: '÷ ' + d,
            end: '□'
          }
        },
        answer: ans,
        solution: '$' + n + ' \\div ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // [12] 14쪽: 가로·세로 두 방향으로 나누는 ㄱ자 나눗셈 표
  T.push({
    id: 'e306a12',
    name: '내림이 있고 나머지가 없는 (몇십몇)÷(몇) - 가로·세로 나눗셈 표',
    pages: [14],
    level: 2,
    gen(R) {
      // 두 개의 서로 다른 한 자리 수 d1, d2로 나누어떨어지는 두 자리 수 (내림 포함)
      const CANDS = [];
      for (let n = 30; n <= 98; n++) {
        const divs = [];
        for (let d = 2; d <= 9; d++) {
          if (n % d === 0 && n / d >= 11 && n / d <= 49) {
            divs.push(d);
          }
        }
        if (divs.length >= 2) {
          for (let i = 0; i < divs.length; i++) {
            for (let j = 0; j < divs.length; j++) {
              if (i !== j) CANDS.push([n, divs[i], divs[j]]);
            }
          }
        }
      }
      const [start, rDiv, dDiv] = R.pick(CANDS);
      const rAns = start / rDiv;
      const dAns = start / dDiv;
      const correct = '㉠ ' + rAns + ', ㉡ ' + dAns;
      const wrongs = [
        '㉠ ' + dAns + ', ㉡ ' + rAns,
        '㉠ ' + (rAns + 1) + ', ㉡ ' + dAns,
        '㉠ ' + rAns + ', ㉡ ' + (dAns + 1),
        '㉠ ' + (rAns - 1) + ', ㉡ ' + (dAns - 1),
        '㉠ ' + (rAns + 2) + ', ㉡ ' + (dAns - 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLTableDive306a',
          input: {
            start: start,
            rightDiv: rDiv,
            downDiv: dDiv,
            rightAns: '㉠',
            downAns: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가로 방향은 $' + start + ' \\div ' + rDiv + ' = ' + rAns + '$이므로 ㉠은 $' + rAns + '$이고, 세로 방향은 $' + start + ' \\div ' + dDiv + ' = ' + dAns + '$이므로 ㉡은 $' + dAns + '$이다.'
      };
    }
  });

  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e306a01') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawDivModelE92H') f.tool = 'drawDivModelE92HFix3'; return r; }; });
  return {
    unit: 'e306a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e306a',e)}}
