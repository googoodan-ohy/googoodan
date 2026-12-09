// ---- e604a
if(!CALLS['e604a']){CALLS['e604a']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];

  function texF(n, d) {
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    if (d === 1) return '$' + n + '$';
    if (n > d) return '$' + Math.floor(n / d) + '\\frac{' + (n % d) + '}{' + d + '}$';
    return '$\\frac{' + n + '}{' + d + '}$';
  }
  function texFPlain(n, d) {
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    if (d === 1) return String(n);
    if (n > d) return Math.floor(n / d) + '\\frac{' + (n % d) + '}{' + d + '}';
    return '\\frac{' + n + '}{' + d + '}';
  }

  // 1. p1 (1)~(4): 분모가 같은 (진분수)÷(단위분수) 과정 빈칸 2개
  T.push({
    id: 'e604a01',
    name: '분모가 같은 (진분수)÷(단위분수) 계산 과정 (1)',
    pages: [1],
    level: 1,
    gen(R) {
      const den = R.int(3, 13);
      const a = R.int(2, den - 1);
      const color = R.pick(COLORS);
      const figure = {
        tool: 'drawFracBarE217H',
        input: {
          parts: den,
          shaded: a,
          ticks: [
            { idx: 0, label: '0' },
            { idx: 1, label: 'F(1,' + den + ')' },
            { idx: a, label: 'F(' + a + ',' + den + ')' },
            { idx: den, label: '1' }
          ],
          eq: 'F(' + a + ',' + den + ') ÷ F(1,' + den + ') = ' + a + ' ÷ [㉠] = [㉡]',
          color
        }
      };
      const correct = '㉠ $1$, ㉡ $' + a + '$';
      const wrongs = [
        '㉠ $' + den + '$, ㉡ $' + a + '$',
        '㉠ $1$, ㉡ $' + den + '$',
        '㉠ $' + a + '$, ㉡ $1$',
        '㉠ $' + a + '$, ㉡ $' + den + '$',
        '㉠ $1$, ㉡ $' + (a + 1) + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$\\frac{' + a + '}{' + den + '} \\div \\frac{1}{' + den + '} = ' + a + ' \\div 1 = ' + a + '$이다.'
      };
    }
  });

  // 2. p1 (5)~(14): 분모가 같은 (진분수)÷(진분수) 과정 빈칸 3개
  T.push({
    id: 'e604a02',
    name: '분모가 같은 (진분수)÷(진분수) 계산 과정 (2)',
    pages: [1],
    level: 1,
    gen(R) {
      const cands = [];
      for (let d = 5; d <= 15; d++) {
        for (let b = 1; b < d; b++) {
          for (let q = 2; b * q < d; q++) {
            cands.push([d, b * q, b, q]);
          }
        }
      }
      const [den, a, b, q] = R.pick(cands);
      const figure = {
        tool: 'drawFracBoxEqE217H',
        input: {
          lines: ['F(' + a + ',' + den + ') ÷ F(' + b + ',' + den + ') = [㉠] ÷ [㉡] = [㉢]'],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };
      const correct = '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + q + '$';
      const wrongs = [
        '㉠ $' + a + '$, ㉡ $' + den + '$, ㉢ $' + q + '$',
        '㉠ $' + b + '$, ㉡ $' + a + '$, ㉢ $' + q + '$',
        '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + (q + 1) + '$',
        '㉠ $' + den + '$, ㉡ $' + b + '$, ㉢ $' + q + '$',
        '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + a + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '분모가 같은 진분수끼리의 나눗셈은 분자끼리 나누어 계산하므로 $\\frac{' + a + '}{' + den + '} \\div \\frac{' + b + '}{' + den + '} = ' + a + ' \\div ' + b + ' = ' + q + '$이다.'
      };
    }
  });

  // 3. p2 (1)~(10), p3 (1)~(10): 분모가 같은 (진분수)÷(단위분수) 계산
  T.push({
    id: 'e604a03',
    name: '분모가 같은 (진분수)÷(단위분수) 계산하기',
    pages: [2, 3],
    level: 1,
    gen(R) {
      const den = R.int(5, 20);
      const a = R.int(2, den - 1);
      const figure = {
        tool: 'drawFracBoxE214H',
        input: {
          mode: 'box',
          lines: ['F(' + a + ',' + den + ') ÷ F(1,' + den + ') = [□]'],
          rounded: true
        }
      };
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: a,
        solution: '$\\frac{' + a + '}{' + den + '} \\div \\frac{1}{' + den + '} = ' + a + ' \\div 1 = ' + a + '$이다.'
      };
    }
  });

  // 4. p2 (11)~(20), p3 (11)~(20): 분자끼리 나누어떨어지는 분모가 같은 진분수의 나눗셈
  T.push({
    id: 'e604a04',
    name: '분자끼리 나누어떨어지는 분모가 같은 (진분수)÷(진분수)',
    pages: [2, 3],
    level: 1,
    gen(R) {
      const cands = [];
      for (let d = 6; d <= 19; d++) {
        for (let b = 2; b < d; b++) {
          for (let q = 2; b * q < d; q++) {
            cands.push([d, b * q, b, q]);
          }
        }
      }
      const [den, a, b, q] = R.pick(cands);
      const figure = {
        tool: 'drawFracBoxE214H',
        input: {
          mode: 'box',
          lines: ['F(' + a + ',' + den + ') ÷ F(' + b + ',' + den + ') = [□]'],
          rounded: true
        }
      };
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: q,
        solution: '$\\frac{' + a + '}{' + den + '} \\div \\frac{' + b + '}{' + den + '} = ' + a + ' \\div ' + b + ' = ' + q + '$이다.'
      };
    }
  });

  // 5. p4 (1),(2),(4),(7)~(10): 분자끼리 나누어떨어지는 화살표 연산 흐름
  T.push({
    id: 'e604a05',
    name: '분자끼리 나누어떨어지는 분모가 같은 분수의 나눗셈 (화살표)',
    pages: [4],
    level: 1,
    gen(R) {
      const cands = [];
      for (let d = 7; d <= 19; d++) {
        for (let b = 2; b < d; b++) {
          for (let q = 2; b * q < d; q++) {
            cands.push([d, b * q, b, q]);
          }
        }
      }
      const [den, a, b, q] = R.pick(cands);
      const color = R.pick(COLORS);
      const figure = {
        tool: 'drawFracFlowTableE217H',
        input: {
          mode: 'arcFlow',
          start: 'F(' + a + ',' + den + ')',
          steps: [{ op: '÷ F(' + b + ',' + den + ')', out: '□' }],
          color
        }
      };
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: q,
        solution: '$\\frac{' + a + '}{' + den + '} \\div \\frac{' + b + '}{' + den + '} = ' + a + ' \\div ' + b + ' = ' + q + '$이다.'
      };
    }
  });

  // 6. p4 (3),(5),(6): 분자끼리 나누어떨어지지 않는 분모가 같은 진분수의 나눗셈 (화살표)
  T.push({
    id: 'e604a06',
    name: '분자끼리 나누어떨어지지 않는 분모가 같은 분수의 나눗셈 (화살표)',
    pages: [4],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d = 5; d <= 13; d++) {
        for (let a = 2; a < d; a++) {
          for (let b = 2; b < d; b++) {
            if (a % b !== 0) cands.push([d, a, b]);
          }
        }
      }
      const [den, a, b] = R.pick(cands);
      const color = R.pick(COLORS);
      const figure = {
        tool: 'drawFracFlowTableE217H',
        input: {
          mode: 'arcFlow',
          start: 'F(' + a + ',' + den + ')',
          steps: [{ op: '÷ F(' + b + ',' + den + ')', out: '㉠' }],
          color
        }
      };
      const correct = texF(a, b);
      const wrongs = [
        texF(b, a),
        texF(a, den),
        texF(b, den),
        texF(a + 1, b),
        texF(a, b + 1),
        texF(a * b, den)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠에 알맞은 수를 고르세요.',
        figure,
        choices,
        answer,
        solution: '$\\frac{' + a + '}{' + den + '} \\div \\frac{' + b + '}{' + den + '} = ' + a + ' \\div ' + b + ' = ' + texFPlain(a, b) + '$이다.'
      };
    }
  });

  // 7. p5 (1)~(3): 분모가 다른 (진분수)÷(진분수) - 통분하여 계산하는 과정
  T.push({
    id: 'e604a07',
    name: '분모가 다른 진분수의 나눗셈 - 통분하여 계산하기',
    pages: [5],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d1 = 3; d1 <= 10; d1++) {
        for (let d2 = 3; d2 <= 12; d2++) {
          if (d1 === d2 || d1 % d2 === 0 || d2 % d1 === 0) continue;
          const L = H.lcm(d1, d2);
          if (L > 36) continue;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) !== 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) !== 1) continue;
              const A = n1 * (L / d1);
              const B = n2 * (L / d2);
              if (A > B && A < 2 * B && H.gcd(A, B) === 1) {
                cands.push([n1, d1, n2, d2, L, A, B, A - B]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, A, B, rem] = R.pick(cands);
      const figure = {
        tool: 'drawFracBoxEqE217H',
        input: {
          lines: [
            'F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F([㉠],' + L + ') ÷ F([㉡],' + L + ') = 1 F([㉢],[㉣])'
          ],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };
      const correct = '㉠ $' + A + '$, ㉡ $' + B + '$, ㉢ $' + rem + '$, ㉣ $' + B + '$';
      const wrongs = [
        '㉠ $' + A + '$, ㉡ $' + B + '$, ㉢ $' + rem + '$, ㉣ $' + L + '$',
        '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + rem + '$, ㉣ $' + B + '$',
        '㉠ $' + B + '$, ㉡ $' + A + '$, ㉢ $' + rem + '$, ㉣ $' + A + '$',
        '㉠ $' + A + '$, ㉡ $' + B + '$, ㉢ $' + B + '$, ㉣ $' + rem + '$',
        '㉠ $' + A + '$, ㉡ $' + B + '$, ㉢ $' + (rem + 1) + '$, ㉣ $' + B + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '통분하여 분수의 나눗셈을 계산하는 과정입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\div \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + A + '}{' + L + '} \\div \\frac{' + B + '}{' + L + '} = ' + A + ' \\div ' + B + ' = \\frac{' + A + '}{' + B + '} = 1\\frac{' + rem + '}{' + B + '}$이다.'
      };
    }
  });

  // 8. p5 (4)~(6): 분모가 다른 (진분수)÷(진분수) - 분수의 곱셈으로 고쳐서 계산하는 과정
  T.push({
    id: 'e604a08',
    name: '분모가 다른 진분수의 나눗셈 - 곱셈으로 고쳐서 계산하기',
    pages: [5],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d1 = 4; d1 <= 9; d1++) {
        for (let d2 = 3; d2 <= 9; d2++) {
          if (d1 === d2) continue;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) !== 1) continue;
            for (let n2 = 2; n2 < d2; n2++) {
              if (H.gcd(n2, d2) !== 1) continue;
              if (H.gcd(n1, n2) !== 1 || H.gcd(d1, d2) !== 1) continue;
              const num = n1 * d2;
              const den = d1 * n2;
              if (num > den && num < 2 * den) {
                cands.push([n1, d1, n2, d2, num, den, num - den]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, num, den, rem] = R.pick(cands);
      const figure = {
        tool: 'drawFracBoxEqE217H',
        input: {
          lines: [
            'F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F(' + n1 + ',' + d1 + ') × F([㉠],[㉡]) = 1 F([㉢],[㉣])'
          ],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };
      const correct = '㉠ $' + d2 + '$, ㉡ $' + n2 + '$, ㉢ $' + rem + '$, ㉣ $' + den + '$';
      const wrongs = [
        '㉠ $' + n2 + '$, ㉡ $' + d2 + '$, ㉢ $' + rem + '$, ㉣ $' + den + '$',
        '㉠ $' + d2 + '$, ㉡ $' + n2 + '$, ㉢ $' + num + '$, ㉣ $' + den + '$',
        '㉠ $' + d2 + '$, ㉡ $' + n2 + '$, ㉢ $' + rem + '$, ㉣ $' + (d1 * d2) + '$',
        '㉠ $' + d1 + '$, ㉡ $' + n1 + '$, ㉢ $' + rem + '$, ㉣ $' + den + '$',
        '㉠ $' + d2 + '$, ㉡ $' + n2 + '$, ㉢ $' + den + '$, ㉣ $' + rem + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 곱셈으로 고쳐서 계산하는 과정입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\div \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + d2 + '}{' + n2 + '} = \\frac{' + num + '}{' + den + '} = 1\\frac{' + rem + '}{' + den + '}$이다.'
      };
    }
  });

  // 9. p6, p7, p9: 분모가 다른 (진분수)÷(진분수) 계산하기
  T.push({
    id: 'e604a09',
    name: '분모가 다른 (진분수)÷(진분수) 계산하기',
    pages: [6, 7, 9],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d1 = 2; d1 <= 15; d1++) {
        for (let d2 = 3; d2 <= 15; d2++) {
          if (d1 === d2) continue;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) !== 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) !== 1) continue;
              const num = n1 * d2;
              const den = d1 * n2;
              const g = H.gcd(num, den);
              if (num / g <= 45 && den / g <= 45 && num % den !== 0) {
                cands.push([n1, d1, n2, d2, num, den]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, num, den] = R.pick(cands);
      const figure = {
        tool: 'drawFracBoxE214H',
        input: {
          mode: 'box',
          lines: ['F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ')'],
          rounded: true
        }
      };
      const correct = texF(num, den);
      const wrongs = [
        texF(den, num),
        texF(n1 * n2, d1 * d2),
        texF(d1 * d2, n1 * n2),
        texF(num + 1, den),
        texF(num, den + 1)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\div \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + d2 + '}{' + n2 + '} = ' + texFPlain(num, den) + '$이다.'
      };
    }
  });

  // 10. p8: 분모가 다른 (진분수)÷(진분수) 화살표 연산 흐름
  T.push({
    id: 'e604a10',
    name: '분모가 다른 (진분수)÷(진분수) (화살표)',
    pages: [8],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d1 = 3; d1 <= 14; d1++) {
        for (let d2 = 4; d2 <= 15; d2++) {
          if (d1 === d2) continue;
          for (let n1 = 2; n1 < d1; n1++) {
            if (H.gcd(n1, d1) !== 1) continue;
            for (let n2 = 2; n2 < d2; n2++) {
              if (H.gcd(n2, d2) !== 1) continue;
              const num = n1 * d2;
              const den = d1 * n2;
              const g = H.gcd(num, den);
              if (num / g <= 40 && den / g <= 40 && num % den !== 0) {
                cands.push([n1, d1, n2, d2, num, den]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, num, den] = R.pick(cands);
      const color = R.pick(COLORS);
      const figure = {
        tool: 'drawFracFlowTableE217H',
        input: {
          mode: 'arcFlow',
          start: 'F(' + n1 + ',' + d1 + ')',
          steps: [{ op: '÷ F(' + n2 + ',' + d2 + ')', out: '㉠' }],
          color
        }
      };
      const correct = texF(num, den);
      const wrongs = [
        texF(den, num),
        texF(n1 * n2, d1 * d2),
        texF(d1 * d2, n1 * n2),
        texF(num + 1, den),
        texF(num, den + 1)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠에 알맞은 수를 고르세요.',
        figure,
        choices,
        answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\div \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + d2 + '}{' + n2 + '} = ' + texFPlain(num, den) + '$이다.'
      };
    }
  });

  // 11. p10: 분모가 다른 진분수의 나눗셈 크기 비교
  T.push({
    id: 'e604a11',
    name: '분모가 다른 진분수의 나눗셈의 크기 비교',
    pages: [10],
    level: 3,
    gen(R) {
      const fracs = [];
      for (let d = 2; d <= 12; d++) {
        for (let n = 1; n < d; n++) {
          if (H.gcd(n, d) === 1) fracs.push([n, d]);
        }
      }
      let f1, f2, f3, f4;
      while (true) {
        f1 = R.pick(fracs);
        f2 = R.pick(fracs);
        f3 = R.pick(fracs);
        f4 = R.pick(fracs);
        if (f1[1] !== f2[1] && f3[1] !== f4[1] && (f1[0] !== f3[0] || f1[1] !== f3[1])) break;
      }
      const lNum = f1[0] * f2[1], lDen = f1[1] * f2[0];
      const rNum = f3[0] * f4[1], rDen = f3[1] * f4[0];
      const diff = lNum * rDen - rNum * lDen;
      const cmp = diff > 0 ? '>' : diff < 0 ? '<' : '=';
      const lTex = texFPlain(lNum, lDen);
      const rTex = texFPlain(rNum, rDen);

      const figure = {
        tool: 'drawFracBoxEqE217H',
        input: {
          lines: [
            'F(' + f1[0] + ',' + f1[1] + ') ÷ F(' + f2[0] + ',' + f2[1] + ')  (O)  F(' + f3[0] + ',' + f3[1] + ') ÷ F(' + f4[0] + ',' + f4[1] + ')'
          ],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };

      const correct = '계산 결과는 왼쪽이 $' + lTex + '$, 오른쪽이 $' + rTex + '$이므로 ○ 안에 $' + cmp + '$가 들어갑니다.';
      const otherCmps = ['>', '<', '='].filter(c => c !== cmp);
      const wrongs = [
        '계산 결과는 왼쪽이 $' + lTex + '$, 오른쪽이 $' + rTex + '$이므로 ○ 안에 $' + otherCmps[0] + '$가 들어갑니다.',
        '계산 결과는 왼쪽이 $' + lTex + '$, 오른쪽이 $' + rTex + '$이므로 ○ 안에 $' + otherCmps[1] + '$가 들어갑니다.',
        '계산 결과는 왼쪽이 $' + rTex + '$, 오른쪽이 $' + lTex + '$이므로 ○ 안에 $' + otherCmps[0] + '$가 들어갑니다.',
        '계산 결과는 왼쪽이 $' + texFPlain(f1[0] * f2[0], f1[1] * f2[1]) + '$, 오른쪽이 $' + rTex + '$이므로 ○ 안에 $' + otherCmps[0] + '$가 들어갑니다.',
        '계산 결과는 왼쪽이 $' + lTex + '$, 오른쪽이 $' + texFPlain(f3[0] * f4[0], f3[1] * f4[1]) + '$이므로 ○ 안에 $' + otherCmps[1] + '$가 들어갑니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 나눗셈의 계산 결과를 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$\\frac{' + f1[0] + '}{' + f1[1] + '} \\div \\frac{' + f2[0] + '}{' + f2[1] + '} = ' + lTex + '$, $\\frac{' + f3[0] + '}{' + f3[1] + '} \\div \\frac{' + f4[0] + '}{' + f4[1] + '} = ' + rTex + '$이므로 ○ 안에 알맞은 기호는 $' + cmp + '$이다.'
      };
    }
  });

  // 12. p11: (자연수)÷(분수) 계산 과정 빈칸 4개
  T.push({
    id: 'e604a12',
    name: '(자연수)÷(분수) 계산 과정',
    pages: [11],
    level: 1,
    gen(R) {
      const cands = [];
      for (let d = 4; d <= 11; d++) {
        for (let b = 2; b < d; b++) {
          if (H.gcd(b, d) !== 1) continue;
          for (let k = 1; b * k <= 18; k++) {
            cands.push([b * k, b, d, k * d]);
          }
        }
      }
      const [a, b, d, ans] = R.pick(cands);
      const color = R.pick(COLORS);
      const isKg = R.int(0, 1) === 0;
      const figure = {
        tool: 'drawUnitRateBarE220H',
        input: {
          val: a,
          num: b,
          den: d,
          unit: isKg ? 'kg' : 'km',
          unitBar: isKg ? '통' : '시간',
          color,
          blanks: ['㉠', '㉡', '㉢', '㉣']
        }
      };
      const correct = '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + d + '$, ㉣ $' + ans + '$';
      const wrongs = [
        '㉠ $' + a + '$, ㉡ $' + d + '$, ㉢ $' + b + '$, ㉣ $' + ans + '$',
        '㉠ $' + b + '$, ㉡ $' + a + '$, ㉢ $' + d + '$, ㉣ $' + ans + '$',
        '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + d + '$, ㉣ $' + (ans + d) + '$',
        '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + b + '$, ㉣ $' + ans + '$',
        '㉠ $' + d + '$, ㉡ $' + b + '$, ㉢ $' + a + '$, ㉣ $' + ans + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + a + ' \\div \\frac{' + b + '}{' + d + '} = (' + a + ' \\div ' + b + ') \\times ' + d + ' = ' + (a / b) + ' \\times ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // 13. p12, p13: (자연수)÷(진분수) 계산하기
  T.push({
    id: 'e604a13',
    name: '(자연수)÷(진분수) 계산하기',
    pages: [12, 13],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d = 3; d <= 17; d++) {
        for (let b = 2; b < d; b++) {
          if (H.gcd(b, d) !== 1) continue;
          for (let k = 1; b * k <= 24; k++) {
            cands.push([b * k, b, d, k * d]);
          }
        }
      }
      const [a, b, d, ans] = R.pick(cands);
      const figure = {
        tool: 'drawFracBoxE214H',
        input: {
          mode: 'box',
          lines: [a + ' ÷ F(' + b + ',' + d + ') = [□]'],
          rounded: true
        }
      };
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: ans,
        solution: '$' + a + ' \\div \\frac{' + b + '}{' + d + '} = (' + a + ' \\div ' + b + ') \\times ' + d + ' = ' + (a / b) + ' \\times ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // 14. p14: (자연수)÷(진분수) 화살표 연산 흐름
  T.push({
    id: 'e604a14',
    name: '(자연수)÷(진분수) (화살표)',
    pages: [14],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d = 3; d <= 11; d++) {
        for (let b = 2; b < d; b++) {
          if (H.gcd(b, d) !== 1) continue;
          for (let k = 2; b * k <= 36; k++) {
            cands.push([b * k, b, d, k * d]);
          }
        }
      }
      const [a, b, d, ans] = R.pick(cands);
      const color = R.pick(COLORS);
      const figure = {
        tool: 'drawFracFlowTableE217H',
        input: {
          mode: 'arcFlow',
          start: String(a),
          steps: [{ op: '÷ F(' + b + ',' + d + ')', out: '□' }],
          color
        }
      };
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: ans,
        solution: '$' + a + ' \\div \\frac{' + b + '}{' + d + '} = (' + a + ' \\div ' + b + ') \\times ' + d + ' = ' + (a / b) + ' \\times ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e604a12') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawUnitRateBarE220H') f.tool = 'drawUnitRateBarE220HFix3'; return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix4)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e604a12') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawUnitRateBarE220HFix3') f.tool = 'drawUnitRateBarE220HFix4'; return r; }; });
  return {
    unit: 'e604a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e604a',e)}}
