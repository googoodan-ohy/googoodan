// ---- e403b
if(!CALLS['e403b']){CALLS['e403b']=1;try{
/**
 * drawStepMulE403b(input) : 2단계 연속 곱셈 화살표 도식을 그린다.
 * - 필드: start(시작 수), op1(첫째 연산, 예:'× 5'), mid(가운데 칸, 예:'㉠'), op2(둘째 연산, 예:'× 25'), end(끝 칸, 예:'㉡')
 * - 예시: { start: 182, op1: '× 5', mid: '㉠', op2: '× 25', end: '㉡' }
 */
function drawStepMulE403b(input) {
  const start = String(input.start != null ? input.start : '');
  const op1 = String(input.op1 || '');
  const mid = String(input.mid != null ? input.mid : '');
  const op2 = String(input.op2 || '');
  const end = String(input.end != null ? input.end : '');
  return [
    '<svg viewBox="0 0 330 100" width="330" height="100" xmlns="http://www.w3.org/2000/svg">',
    '<rect x="12" y="48" width="84" height="38" rx="8" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>',
    '<text x="54" y="73" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + start + '</text>',
    '<rect x="123" y="48" width="84" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>',
    '<text x="165" y="73" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + mid + '</text>',
    '<rect x="234" y="48" width="84" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>',
    '<text x="276" y="73" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + end + '</text>',
    '<path d="M 54 48 Q 109 8 159 44" fill="none" stroke="#ED764B" stroke-width="2.5"/>',
    '<polygon points="163,47 153,45 159,38" fill="#ED764B"/>',
    '<rect x="81" y="10" width="56" height="24" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>',
    '<text x="109" y="27" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + op1 + '</text>',
    '<path d="M 168 48 Q 220 8 270 44" fill="none" stroke="#ED764B" stroke-width="2.5"/>',
    '<polygon points="274,47 264,45 270,38" fill="#ED764B"/>',
    '<rect x="192" y="10" width="56" height="24" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>',
    '<text x="220" y="27" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + op2 + '</text>',
    '</svg>'
  ].join('');
}

const NEW_TOOLS = {
  drawStepMulE403b: drawStepMulE403b
};

REGISTER((function (H) {
  const T = [];

  // 1쪽: (세 자리 수)×(두 자리 수) 세로셈
  T.push({
    id: 'e403b01',
    name: '(세 자리 수)×(두 자리 수) 세로셈',
    pages: [1],
    level: 2,
    gen(R) {
      const a = R.int(196, 832);
      const b = R.int(12, 92);
      const ans = a * b;
      const aArr = String(a).split('').map(Number);
      const bArr = String(b).split('').map(Number);
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVertCalcE117H',
          input: { mode: 'mul', a: aArr, b: bArr }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 2쪽: (세 자리 수)×(두 자리 수) 연산 상자
  T.push({
    id: 'e403b02',
    name: '(세 자리 수)×(두 자리 수) 연산 상자',
    pages: [2],
    level: 2,
    gen(R) {
      const a = R.int(165, 713);
      const b = R.int(18, 92);
      const ans = a * b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDivBoxE117H',
          input: { mode: 'flowOp', start: a, op: '× ' + b, blank: '□' }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 3쪽, 5쪽: (세 자리 수)×(두 자리 수) 가로셈
  T.push({
    id: 'e403b03',
    name: '(세 자리 수)×(두 자리 수) 가로셈',
    pages: [3, 5],
    level: 2,
    gen(R) {
      const a = R.int(127, 946);
      const b = R.int(12, 95);
      const ans = a * b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulBoxE116H',
          input: { mode: 'eqBox', boxed: true, lines: [`${a} × ${b}`] }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 4쪽: (세 자리 수)×(한 자리 수)×(두 자리 수) 화살표 곱셈
  T.push({
    id: 'e403b04',
    name: '(세 자리 수)에서 이어지는 두 번 곱셈',
    pages: [4],
    level: 3,
    gen(R) {
      let a = R.int(116, 382);
      let m1 = R.int(2, 8);
      while (a * m1 < 300 || a * m1 >= 1000) {
        a = R.int(116, 382);
        m1 = R.int(2, 8);
      }
      const m2 = R.int(25, 81);
      const p1 = a * m1;
      const p2 = p1 * m2;
      const correct = `㉠ ${p1}, ㉡ ${p2}`;
      const wrongs = [
        `㉠ ${p1}, ㉡ ${p1 * (m2 - 1)}`,
        `㉠ ${p1}, ㉡ ${p1 * (m2 + 1)}`,
        `㉠ ${a * (m1 + 1)}, ㉡ ${p2}`,
        `㉠ ${p1 + 10}, ㉡ ${p2 + 100}`,
        `㉠ ${p1 - 10}, ㉡ ${p2 - 100}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepMulE403b',
          input: { start: a, op1: '× ' + m1, mid: '㉠', op2: '× ' + m2, end: '㉡' }
        },
        choices,
        answer,
        solution: `㉠은 $${a} \\times ${m1} = ${p1}$이고, ㉡은 $${p1} \\times ${m2} = ${p2}$이다.`
      };
    }
  });

  // 6쪽: 곱이 더 큰 곱셈식 고르기
  T.push({
    id: 'e403b05',
    name: '곱이 더 큰 곱셈식 고르기',
    pages: [6],
    level: 3,
    gen(R) {
      let a1 = R.int(189, 863);
      let b1 = R.int(14, 97);
      let a2 = R.int(257, 863);
      let b2 = R.int(15, 95);
      while (a1 * b1 === a2 * b2 || Math.abs(a1 * b1 - a2 * b2) > 15000) {
        a1 = R.int(189, 863);
        b1 = R.int(14, 97);
        a2 = R.int(257, 863);
        b2 = R.int(15, 95);
      }
      const p1 = a1 * b1;
      const p2 = a2 * b2;
      const big = p1 > p2 ? { eq: `${a1} \\times ${b1}`, val: p1 } : { eq: `${a2} \\times ${b2}`, val: p2 };
      const small = p1 > p2 ? { eq: `${a2} \\times ${b2}`, val: p2 } : { eq: `${a1} \\times ${b1}`, val: p1 };
      const correct = `$${big.eq}$ ($${big.val}$)`;
      const wrongs = [
        `$${small.eq}$ ($${small.val}$)`,
        `$${big.eq}$ ($${small.val}$)`,
        `$${small.eq}$ ($${big.val}$)`,
        `$${big.eq}$ ($${big.val + 100}$)`,
        `$${small.eq}$ ($${small.val + 100}$)`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '곱이 더 큰 곱셈식과 그 곱을 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'compare',
            items: [{ left: `${a1} × ${b1}`, right: `${a2} × ${b2}` }]
          }
        },
        choices,
        answer,
        solution: `$${a1} \\times ${b1} = ${p1}$, $${a2} \\times ${b2} = ${p2}$이므로 곱이 더 큰 곱셈식은 $${big.eq}$이고 그 곱은 $${big.val}$이다.`
      };
    }
  });

  // 7쪽: (두 자리 수)×(두 자리 수)×(두 자리 수) 화살표 곱셈
  T.push({
    id: 'e403b06',
    name: '(두 자리 수)에서 이어지는 두 번 곱셈',
    pages: [7],
    level: 3,
    gen(R) {
      let a = R.int(15, 75);
      let m1 = R.int(11, 43);
      while (a * m1 < 600 || a * m1 >= 1000) {
        a = R.int(15, 75);
        m1 = R.int(11, 43);
      }
      const m2 = R.int(13, 64);
      const p1 = a * m1;
      const p2 = p1 * m2;
      const correct = `㉠ ${p1}, ㉡ ${p2}`;
      const wrongs = [
        `㉠ ${p1}, ㉡ ${p1 * (m2 - 1)}`,
        `㉠ ${p1}, ㉡ ${p1 * (m2 + 1)}`,
        `㉠ ${a * (m1 + 1)}, ㉡ ${p2}`,
        `㉠ ${p1 + 10}, ㉡ ${p2 + 100}`,
        `㉠ ${p1 - 10}, ㉡ ${p2 - 100}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepMulE403b',
          input: { start: a, op1: '× ' + m1, mid: '㉠', op2: '× ' + m2, end: '㉡' }
        },
        choices,
        answer,
        solution: `㉠은 $${a} \\times ${m1} = ${p1}$이고, ㉡은 $${p1} \\times ${m2} = ${p2}$이다.`
      };
    }
  });

  // 8쪽: 원판 곱셈
  T.push({
    id: 'e403b07',
    name: '(세 자리 수)×(두 자리 수) 원판 곱셈',
    pages: [8],
    level: 3,
    gen(R) {
      const center = R.int(127, 825);
      const inner = R.sample([14, 17, 23, 28, 32, 34, 37, 45, 48, 50, 53, 54, 56, 60, 65, 68, 70, 72, 75, 81, 86, 90, 95, 96], 4);
      const idx = R.int(0, 3);
      const outer = inner.map((v, i) => (i === idx ? '□' : center * v));
      const ans = center * inner[idx];
      return {
        question: '가운데 수와 안쪽 수를 곱하여 바깥쪽 빈칸에 적으려고 합니다. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawWheelAndTableE117H',
          input: {
            mode: 'wheel',
            center: center,
            inner: inner,
            outer: outer
          }
        },
        answer: ans,
        solution: `$${center} \\times ${inner[idx]} = ${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 9쪽 앞쪽: 나누어떨어지는 (몇백몇십)÷(몇십) 원리 비교
  T.push({
    id: 'e403b08',
    name: '나누어떨어지는 (몇백몇십)÷(몇십)의 계산 원리',
    pages: [9],
    level: 1,
    gen(R) {
      const dSmall = R.int(2, 9);
      const q = R.int(2, 9);
      const aSmall = dSmall * q;
      const a = aSmall * 10;
      const d = dSmall * 10;
      const correct = `㉠ ${q}, ㉡ ${q}`;
      const wrongs = [
        `㉠ ${q}, ㉡ ${q * 10}`,
        `㉠ ${q * 10}, ㉡ ${q}`,
        `㉠ ${q + 1}, ㉡ ${q + 1}`,
        `㉠ ${q - 1 > 0 ? q - 1 : q + 2}, ㉡ ${(q - 1 > 0 ? q - 1 : q + 2) * 10}`,
        `㉠ ${q * 10}, ㉡ ${q * 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulBoxE116H',
          input: {
            mode: 'eqBox',
            boxed: true,
            lines: [
              `${aSmall} ÷ ${dSmall} = [㉠]`,
              `${a} ÷ ${d} = [㉡]`
            ]
          }
        },
        choices,
        answer,
        solution: `$${aSmall} \\div ${dSmall} = ${q}$이고 $${a} \\div ${d}$의 몫은 $${aSmall} \\div ${dSmall}$의 몫과 같으므로 ㉠은 $${q}$, ㉡은 $${q}$이다.`
      };
    }
  });

  // 9쪽 뒤쪽: 나누어떨어지는 (몇백몇십)÷(몇십) 세로셈 빈칸
  T.push({
    id: 'e403b09',
    name: '나누어떨어지는 (몇백몇십)÷(몇십) 세로셈 빈칸 채우기',
    pages: [9],
    level: 1,
    gen(R) {
      const d = R.int(2, 9) * 10;
      const q = R.int(2, 9);
      const a = d * q;
      const correct = `㉠ ${q}, ㉡ ${a}`;
      const wrongs = [
        `㉠ ${q * 10}, ㉡ ${a}`,
        `㉠ ${q}, ㉡ ${d}`,
        `㉠ ${q + 1}, ㉡ ${d * (q + 1)}`,
        `㉠ ${q - 1 > 0 ? q - 1 : q + 2}, ㉡ ${a}`,
        `㉠ ${q}, ㉡ ${a - d}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE119H',
          input: {
            mode: 'single',
            items: [{
              d: d,
              dividend: a,
              q: ['㉠'],
              rows: [
                { vals: ['㉡'], line: true },
                { vals: [0] }
              ]
            }]
          }
        },
        choices,
        answer,
        solution: `$${a} \\div ${d} = ${q}$이고 $${d} \\times ${q} = ${a}$이므로 ㉠은 $${q}$, ㉡은 $${a}$이다.`
      };
    }
  });

  // 10쪽: 나누어떨어지는 (몇백몇십)÷(몇십) 가로셈
  T.push({
    id: 'e403b10',
    name: '나누어떨어지는 (몇백몇십)÷(몇십) 가로셈',
    pages: [10],
    level: 1,
    gen(R) {
      const d = R.int(2, 9) * 10;
      const q = R.int(2, 9);
      const a = d * q;
      return {
        question: '나눗셈을 계산하여 □ 안에 알맞은 몫을 쓰세요.',
        figure: {
          tool: 'drawDivMachineE120H',
          input: {
            dir: 'h',
            start: a,
            op: '÷ ' + d,
            q: '□',
            color: R.pick(['주황', '초록', '파랑', '분홍', '보라', '노랑'])
          }
        },
        answer: q,
        solution: `$${a} \\div ${d} = ${q}$이다.`
      };
    }
  });

  // 11쪽: 나누어떨어지는 (몇백몇십)÷(몇십) 세로셈
  T.push({
    id: 'e403b11',
    name: '나누어떨어지는 (몇백몇십)÷(몇십) 세로셈',
    pages: [11],
    level: 1,
    gen(R) {
      const d = R.int(2, 9) * 10;
      const q = R.int(2, 9);
      const a = d * q;
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawLongDivE94H',
          input: {
            mode: 'simple',
            d: d,
            dividend: a,
            boxColor: R.pick(['초록', '주황', '파랑', '분홍']),
            rounded: true
          }
        },
        answer: q,
        solution: `$${a} \\div ${d} = ${q}$이므로 몫은 $${q}$이다.`
      };
    }
  });

  // 12쪽: 몫이 더 큰 나눗셈식 고르기
  T.push({
    id: 'e403b12',
    name: '몫이 더 큰 나눗셈식 고르기',
    pages: [12],
    level: 2,
    gen(R) {
      const d1 = R.int(2, 9) * 10;
      const q1 = R.int(2, 9);
      const d2 = R.int(2, 9) * 10;
      let q2 = R.int(2, 9);
      while (q1 === q2) {
        q2 = R.int(2, 9);
      }
      const a1 = d1 * q1;
      const a2 = d2 * q2;
      const big = q1 > q2 ? { eq: `${a1} \\div ${d1}`, q: q1 } : { eq: `${a2} \\div ${d2}`, q: q2 };
      const small = q1 > q2 ? { eq: `${a2} \\div ${d2}`, q: q2 } : { eq: `${a1} \\div ${d1}`, q: q1 };
      const correct = `$${big.eq}$ (몫: $${big.q}$)`;
      const wrongs = [
        `$${small.eq}$ (몫: $${small.q}$)`,
        `$${big.eq}$ (몫: $${small.q}$)`,
        `$${small.eq}$ (몫: $${big.q}$)`,
        `$${big.eq}$ (몫: $${big.q + 1}$)`,
        `$${small.eq}$ (몫: $${small.q + 1}$)`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '몫이 더 큰 나눗셈식과 그 몫을 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'compare',
            items: [{ left: `${a1} ÷ ${d1}`, right: `${a2} ÷ ${d2}` }]
          }
        },
        choices,
        answer,
        solution: `$${a1} \\div ${d1} = ${q1}$, $${a2} \\div ${d2} = ${q2}$이므로 몫이 더 큰 나눗셈식은 $${big.eq}$이고 그 몫은 $${big.q}$이다.`
      };
    }
  });

  // 13쪽: 나머지가 있는 (두 자리 수)÷(두 자리 수) 세로셈 빈칸
  T.push({
    id: 'e403b13',
    name: '나머지가 있는 (두 자리 수)÷(두 자리 수) 세로셈 빈칸 채우기',
    pages: [13],
    level: 2,
    gen(R) {
      let d = R.int(12, 40);
      let q = R.int(2, 7);
      while (d * q < 60 || d * q > 95) {
        d = R.int(12, 40);
        q = R.int(2, 7);
      }
      const prod = d * q;
      const maxRem = Math.min(d - 1, 98 - prod);
      const r = R.int(1, maxRem);
      const a = prod + r;
      const correct = `㉠ ${q}, ㉡ ${prod}, ㉢ ${r}`;
      const wrongs = [
        `㉠ ${q}, ㉡ ${prod}, ㉢ ${r + 1}`,
        `㉠ ${q - 1}, ㉡ ${d * (q - 1)}, ㉢ ${r + d}`,
        `㉠ ${q + 1}, ㉡ ${prod}, ㉢ ${r}`,
        `㉠ ${q}, ㉡ ${a}, ㉢ ${r}`,
        `㉠ ${r}, ㉡ ${prod}, ㉢ ${q}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE119H',
          input: {
            mode: 'single',
            items: [{
              d: d,
              dividend: a,
              q: ['㉠'],
              rows: [
                { vals: ['㉡'], line: true },
                { vals: ['㉢'] }
              ]
            }]
          }
        },
        choices,
        answer,
        solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이고 $${d} \\times ${q} = ${prod}$이므로 ㉠은 $${q}$, ㉡은 $${prod}$, ㉢은 $${r}$이다.`
      };
    }
  });

  // 14쪽: 나머지가 있는 (두 자리 수)÷(두 자리 수) 계산과 검산
  T.push({
    id: 'e403b14',
    name: '나머지가 있는 (두 자리 수)÷(두 자리 수)와 검산식',
    pages: [14],
    level: 3,
    gen(R) {
      let d = R.int(13, 43);
      let q = R.int(2, 7);
      while (d * q < 60 || d * q > 94) {
        d = R.int(13, 43);
        q = R.int(2, 7);
      }
      const prod = d * q;
      const maxRem = Math.min(d - 1, 97 - prod);
      const r = R.int(2, Math.max(2, maxRem));
      const a = prod + r;
      const correct = `몫: $${q}$, 나머지: $${r}$, 검산: $${d} \\times ${q} + ${r} = ${a}$`;
      const wrongs = [
        `몫: $${q}$, 나머지: $${r}$, 검산: $${d} \\times ${r} + ${q} = ${a}$`,
        `몫: $${q - 1}$, 나머지: $${r + d}$, 검산: $${d} \\times ${q - 1} + ${r + d} = ${a}$`,
        `몫: $${q}$, 나머지: $${r + 1}$, 검산: $${d} \\times ${q} + ${r + 1} = ${a}$`,
        `몫: $${q + 1}$, 나머지: $${r}$, 검산: $${d} \\times ${q + 1} + ${r} = ${a}$`,
        `몫: $${r}$, 나머지: $${q}$, 검산: $${d} \\times ${r} + ${q} = ${a}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지, 검산식을 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE94H',
          input: {
            mode: 'simple',
            d: d,
            dividend: a,
            boxColor: R.pick(['초록', '주황', '파랑', '분홍']),
            rounded: true
          }
        },
        choices,
        answer,
        solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이고, 검산식은 $${d} \\times ${q} + ${r} = ${a}$이다.`
      };
    }
  });

  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e403b07') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawWheelAndTableE117H') f.tool = 'drawWheelAndTableE117HFix3'; return r; }; });
  return {
    unit: 'e403b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e403b',e)}}
