// ---- e601a
if(!CALLS['e601a']){CALLS['e601a']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['파랑', '초록', '노랑', '분홍', '보라', '주황'];

  function mFrac(n, d) {
    const g = H.gcd(n, d);
    const nn = n / g, dd = d / g;
    if (dd === 1) return '$' + nn + '$';
    const w = Math.floor(nn / dd), r = nn % dd;
    if (w === 0) return '$\\frac{' + r + '}{' + dd + '}$';
    return '$' + w + '\\frac{' + r + '}{' + dd + '}$';
  }

  function pFrac(n, d) {
    return '$\\frac{' + n + '}{' + d + '}$';
  }

  // e601a01: 1보다 작은 (자연수)÷(자연수) - 분자·분모 빈칸 (page 1)
  T.push({
    id: 'e601a01',
    name: '1보다 작은 (자연수)÷(자연수)의 몫을 분수로 나타내기 (빈칸)',
    pages: [1],
    level: 1,
    gen(R) {
      let a, b;
      do {
        b = R.int(3, 15);
        a = R.int(1, Math.min(10, b - 1));
      } while (H.gcd(a, b) !== 1);
      const col = R.pick(COLORS);
      const useBar = b <= 10 && R.int(0, 1) === 0;
      const figure = useBar
        ? {
            tool: 'drawDivVisualE197H',
            input: {
              mode: 'barDiv',
              den: b,
              shaded: a,
              color: col,
              eq: a + ' ÷ ' + b + ' = F([㉠],[㉡])'
            }
          }
        : {
            tool: 'drawFracDivEqE203H',
            input: {
              mode: 'steps',
              lines: [a + ' ÷ ' + b + ' = F([㉠],[㉡])'],
              boxed: true
            }
          };
      const correct = a + ', ' + b;
      const wrongs = [
        b + ', ' + a,
        '1, ' + b,
        a + ', ' + (b + 1),
        (a + 1) + ', ' + b,
        b + ', ' + (a + b),
        (b - a) + ', ' + b
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '\\div ' + b + '=\\frac{' + a + '}{' + b + '}$이므로 ㉠은 $' + a + '$, ㉡은 $' + b + '$이다.'
      };
    }
  });

  // e601a02: 1보다 작은 (자연수)÷(자연수) - 몫을 분수로 나타내기 (pages 2, 3)
  T.push({
    id: 'e601a02',
    name: '1보다 작은 (자연수)÷(자연수)의 몫 구하기',
    pages: [2, 3],
    level: 1,
    gen(R) {
      let a, b;
      do {
        b = R.int(2, 33);
        a = R.int(1, Math.min(13, b - 1));
      } while (H.gcd(a, b) !== 1);
      const figure = {
        tool: 'drawFracBoxE181H',
        input: {
          lines: [a + ' ÷ ' + b],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };
      const correct = pFrac(a, b);
      const wrongs = [
        pFrac(b, a),
        pFrac(1, b),
        pFrac(a, b + 1),
        pFrac(a + 1, b),
        pFrac(b - a, b),
        pFrac(a, a + b), pFrac(a, b + 2), pFrac(a, b + 3), pFrac(a, b + 4)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 분수로 나타낸 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '(자연수)$\\div$(자연수)에서 나누어지는 수는 분자, 나누는 수는 분모가 되므로 $' + a + '\\div ' + b + '=\\frac{' + a + '}{' + b + '}$이다.'
      };
    }
  });

  // e601a03: 1보다 작은 (자연수)÷(자연수) - 화살표 연산 도식 (page 4)
  T.push({
    id: 'e601a03',
    name: '1보다 작은 (자연수)÷(자연수) 화살표 계산',
    pages: [4],
    level: 1,
    gen(R) {
      let a, b;
      do {
        b = R.int(5, 15);
        a = R.int(1, Math.min(9, b - 1));
      } while (a >= b);
      const col1 = R.pick(COLORS);
      const col2 = R.pick(COLORS);
      const figure = {
        tool: 'drawFracFlowE171H',
        input: {
          mode: 'arcFlow',
          start: String(a),
          ops: ['÷ ' + b],
          end: '㉠',
          boxColor: col1,
          ovalColor: col2
        }
      };
      const correct = pFrac(a, b);
      const wrongs = [
        pFrac(b, a),
        pFrac(1, b),
        pFrac(a, b + 1),
        pFrac(a + 1, b),
        pFrac(b - a, b),
        pFrac(a, b > 2 ? b - 1 : b + 2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠에 알맞은 분수를 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '\\div ' + b + '=\\frac{' + a + '}{' + b + '}$이므로 ㉠에 알맞은 수는 $\\frac{' + a + '}{' + b + '}$이다.'
      };
    }
  });

  // e601a04: 1보다 큰 (자연수)÷(자연수) - 가분수와 대분수 빈칸 (page 5)
  T.push({
    id: 'e601a04',
    name: '1보다 큰 (자연수)÷(자연수)를 가분수와 대분수로 나타내기 (빈칸)',
    pages: [5],
    level: 2,
    gen(R) {
      let a, b;
      do {
        b = R.int(2, 9);
        a = R.int(b + 1, 15);
      } while (a % b === 0 || H.gcd(a, b) !== 1);
      const w = Math.floor(a / b);
      const r = a % b;
      const figure = {
        tool: 'drawFracDivEqE203H',
        input: {
          mode: 'steps',
          lines: [a + ' ÷ ' + b + ' = F([㉠],[㉡]) = M([㉢],[㉣],[㉤])'],
          boxed: true
        }
      };
      const correct = a + ', ' + b + ', ' + w + ', ' + r + ', ' + b;
      const wrongs = [
        b + ', ' + a + ', ' + w + ', ' + r + ', ' + b,
        a + ', ' + b + ', ' + r + ', ' + w + ', ' + b,
        a + ', ' + b + ', ' + w + ', ' + b + ', ' + r,
        a + ', ' + b + ', ' + (w + 1) + ', ' + r + ', ' + b,
        b + ', ' + a + ', ' + r + ', ' + w + ', ' + a,
        a + ', ' + b + ', ' + w + ', ' + (r + 1) + ', ' + b
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '\\div ' + b + '=\\frac{' + a + '}{' + b + '}=' + w + '\\frac{' + r + '}{' + b + '}$이므로 차례로 $' + a + '$, $' + b + '$, $' + w + '$, $' + r + '$, $' + b + '$이다.'
      };
    }
  });

  // e601a05: 1보다 큰 (자연수)÷(자연수) - 몫을 분수로 나타내기 (pages 6, 7)
  T.push({
    id: 'e601a05',
    name: '1보다 큰 (자연수)÷(자연수)의 몫 구하기',
    pages: [6, 7],
    level: 2,
    gen(R) {
      let a, b;
      do {
        b = R.int(2, 15);
        a = R.int(b + 1, 25);
      } while (a % b === 0 || H.gcd(a, b) !== 1);
      const w = Math.floor(a / b);
      const r = a % b;
      const figure = {
        tool: 'drawFracBoxE181H',
        input: {
          lines: [a + ' ÷ ' + b],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };
      const correct = mFrac(a, b);
      const wrongs = [
        pFrac(b, a),
        '$' + r + '\\frac{' + w + '}{' + b + '}$',
        '$' + (w + 1) + '\\frac{' + r + '}{' + b + '}$',
        '$' + w + '\\frac{' + (r === 1 ? 2 : r - 1) + '}{' + b + '}$',
        '$' + w + '\\frac{' + r + '}{' + (b + 1) + '}$',
        pFrac(a + 1, b)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 대분수로 바르게 나타낸 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '\\div ' + b + '=\\frac{' + a + '}{' + b + '}=' + w + '\\frac{' + r + '}{' + b + '}$이다.'
      };
    }
  });

  // e601a06: 1보다 큰 (자연수)÷(자연수) - 화살표 연산 도식 (page 8)
  T.push({
    id: 'e601a06',
    name: '1보다 큰 (자연수)÷(자연수) 화살표 계산',
    pages: [8],
    level: 2,
    gen(R) {
      let a, b;
      do {
        b = R.int(2, 13);
        a = R.int(b + 1, 31);
      } while (a % b === 0 || H.gcd(a, b) !== 1);
      const w = Math.floor(a / b);
      const r = a % b;
      const col1 = R.pick(COLORS);
      const col2 = R.pick(COLORS);
      const figure = {
        tool: 'drawFracFlowE171H',
        input: {
          mode: 'arcFlow',
          start: String(a),
          ops: ['÷ ' + b],
          end: '㉠',
          boxColor: col1,
          ovalColor: col2
        }
      };
      const correct = mFrac(a, b);
      const wrongs = [
        pFrac(b, a),
        '$' + r + '\\frac{' + w + '}{' + b + '}$',
        '$' + (w + 1) + '\\frac{' + r + '}{' + b + '}$',
        '$' + w + '\\frac{' + (r === 1 ? 2 : r - 1) + '}{' + b + '}$',
        '$' + w + '\\frac{' + r + '}{' + (b + 1) + '}$',
        pFrac(a, b + 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠에 알맞은 분수를 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '\\div ' + b + '=\\frac{' + a + '}{' + b + '}=' + w + '\\frac{' + r + '}{' + b + '}$이므로 ㉠에 알맞은 수는 $' + w + '\\frac{' + r + '}{' + b + '}$이다.'
      };
    }
  });

  // e601a07: 분자가 자연수의 배수인 (분수)÷(자연수) 계산 과정 빈칸 (page 9)
  T.push({
    id: 'e601a07',
    name: '분자가 자연수의 배수인 (분수)÷(자연수) 계산 과정 (빈칸)',
    pages: [9],
    level: 2,
    gen(R) {
      let q, c, a, b;
      do {
        q = R.int(1, 4);
        c = R.int(2, 6);
        a = q * c;
        b = R.int(a + 1, 19);
      } while (H.gcd(a, b) !== 1);
      const figure = {
        tool: 'drawFracDivEqE203H',
        input: {
          mode: 'steps',
          lines: ['F(' + a + ',' + b + ') ÷ ' + c + ' = F([㉠]÷' + c + ',' + b + ') = F([㉡],[㉢])'],
          boxed: true
        }
      };
      const correct = a + ', ' + q + ', ' + b;
      const wrongs = [
        a + ', ' + b + ', ' + q,
        b + ', ' + q + ', ' + b,
        a + ', ' + a + ', ' + b,
        c + ', ' + q + ', ' + b,
        a + ', ' + (q + 1) + ', ' + b,
        a + ', ' + q + ', ' + (b * c)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '분자가 자연수의 배수이므로 분자를 자연수로 나누면 $\\frac{' + a + '}{' + b + '}\\div ' + c + '=\\frac{' + a + '\\div ' + c + '}{' + b + '}=\\frac{' + q + '}{' + b + '}$이다.'
      };
    }
  });

  // e601a08: 분자가 자연수의 배수인 (분수)÷(자연수) 계산하기 (page 10)
  T.push({
    id: 'e601a08',
    name: '분자가 자연수의 배수인 (분수)÷(자연수) 계산하기',
    pages: [10],
    level: 2,
    gen(R) {
      let q, c, a, b;
      do {
        q = R.int(1, 7);
        c = R.int(2, 9);
        a = q * c;
        b = R.int(a + 1, 29);
      } while (H.gcd(a, b) !== 1);
      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: ['F(' + a + ',' + b + ') ÷ ' + c],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };
      const correct = pFrac(q, b);
      const wrongs = [
        pFrac(a, b * c),
        pFrac(q + 1, b),
        pFrac(a, b),
        pFrac(b, q),
        pFrac(q, b * c),
        pFrac(q > 1 ? q - 1 : q + 2, b)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산한 값을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '}\\div ' + c + '=\\frac{' + a + '\\div ' + c + '}{' + b + '}=\\frac{' + q + '}{' + b + '}$이다.'
      };
    }
  });

  // e601a09: 분자가 자연수의 배수가 아닌 (분수)÷(자연수) 계산 과정 빈칸 (page 11)
  T.push({
    id: 'e601a09',
    name: '분자가 자연수의 배수가 아닌 (분수)÷(자연수) 계산 과정 (빈칸)',
    pages: [11],
    level: 3,
    gen(R) {
      let a, b, c;
      do {
        b = R.int(4, 15);
        a = R.int(2, b - 1);
        c = R.int(2, 5);
      } while (a % c === 0 || H.gcd(a, b) !== 1 || H.gcd(a, c) !== 1);
      const ac = a * c;
      const bc = b * c;
      const figure = {
        tool: 'drawFracDivEqE203H',
        input: {
          mode: 'steps',
          lines: ['F(' + a + ',' + b + ') ÷ ' + c + ' = F([㉠],' + bc + ') ÷ ' + c + ' = F([㉡]÷' + c + ',' + bc + ') = F([㉢],[㉣])'],
          boxed: true
        }
      };
      const correct = ac + ', ' + ac + ', ' + a + ', ' + bc;
      const wrongs = [
        a + ', ' + a + ', ' + a + ', ' + bc,
        ac + ', ' + ac + ', ' + ac + ', ' + bc,
        ac + ', ' + ac + ', ' + a + ', ' + b,
        (a + c) + ', ' + (a + c) + ', ' + a + ', ' + bc,
        ac + ', ' + a + ', ' + c + ', ' + bc,
        ac + ', ' + ac + ', ' + c + ', ' + bc
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '}\\div ' + c + '=\\frac{' + ac + '}{' + bc + '}\\div ' + c + '=\\frac{' + ac + '\\div ' + c + '}{' + bc + '}=\\frac{' + a + '}{' + bc + '}$이므로 차례로 $' + ac + '$, $' + ac + '$, $' + a + '$, $' + bc + '$이다.'
      };
    }
  });

  // e601a10: 분자가 자연수의 배수가 아닌 (분수)÷(자연수) 계산하기 (page 12)
  T.push({
    id: 'e601a10',
    name: '분자가 자연수의 배수가 아닌 (분수)÷(자연수) 계산하기',
    pages: [12],
    level: 3,
    gen(R) {
      let a, b, c;
      do {
        b = R.int(4, 17);
        a = R.int(2, Math.min(9, b - 1));
        c = R.int(2, 11);
      } while (a % c === 0 || H.gcd(a, b) !== 1 || H.gcd(a, c) !== 1);
      const ac = a * c;
      const bc = b * c;
      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: ['F(' + a + ',' + b + ') ÷ ' + c],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };
      const correct = pFrac(a, bc);
      const wrongs = [
        pFrac(ac, bc),
        pFrac(a, b),
        pFrac(ac, b),
        pFrac(a + c, bc),
        pFrac(c, bc),
        pFrac(a, b + c)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산한 값을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '}\\div ' + c + '=\\frac{' + ac + '}{' + bc + '}\\div ' + c + '=\\frac{' + a + '}{' + bc + '}$이다.'
      };
    }
  });

  // e601a11: (분수)÷(자연수)를 분수의 곱셈으로 나타내어 계산하기 - 빈칸 3개 (page 13 (1)~(7),(9))
  T.push({
    id: 'e601a11',
    name: '(분수)÷(자연수)를 곱셈으로 고쳐 계산하기 (분모 빈칸)',
    pages: [13],
    level: 2,
    gen(R) {
      let a, b, c;
      do {
        b = R.int(2, 9);
        a = R.int(1, 7);
        c = R.int(2, 6);
      } while (a === b || H.gcd(a, b) !== 1 || H.gcd(a, c) !== 1);
      const bc = b * c;
      const col = R.pick(COLORS);
      const useGrid = a < b && b <= 6 && c <= 5 && R.int(0, 1) === 0;
      const figure = useGrid
        ? {
            tool: 'drawFracDivModelE203H',
            input: {
              mode: 'gridMul',
              num: a,
              den: b,
              div: c,
              color: col,
              eq: 'F(' + a + ',' + b + ') ÷ ' + c + ' = F(' + a + ',' + b + ') × F(1,[㉠]) = F([㉡],[㉢])'
            }
          }
        : {
            tool: 'drawFracDivEqE203H',
            input: {
              mode: 'steps',
              lines: ['F(' + a + ',' + b + ') ÷ ' + c + ' = F(' + a + ',' + b + ') × F(1,[㉠]) = F([㉡],[㉢])'],
              boxed: true
            }
          };
      const correct = c + ', ' + a + ', ' + bc;
      const wrongs = [
        c + ', ' + (a * c) + ', ' + bc,
        b + ', ' + a + ', ' + bc,
        c + ', ' + bc + ', ' + a,
        c + ', ' + a + ', ' + (b + c),
        a + ', ' + c + ', ' + bc,
        c + ', ' + (a + 1) + ', ' + bc
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '}\\div ' + c + '=\\frac{' + a + '}{' + b + '}\\times\\frac{1}{' + c + '}=\\frac{' + a + '}{' + bc + '}$이므로 차례로 $' + c + '$, $' + a + '$, $' + bc + '$이다.'
      };
    }
  });

  // e601a12: (분수)÷(자연수)를 분수의 곱셈으로 나타내어 계산하기 - 빈칸 4개 (page 13 (8),(10))
  T.push({
    id: 'e601a12',
    name: '(분수)÷(자연수)를 곱셈으로 고쳐 계산하기 (단위분수 빈칸)',
    pages: [13],
    level: 2,
    gen(R) {
      let a, b, c;
      do {
        b = R.int(2, 9);
        a = R.int(2, 9);
        c = R.int(2, 6);
      } while (a === b || H.gcd(a, b) !== 1 || H.gcd(a, c) !== 1);
      const bc = b * c;
      const figure = {
        tool: 'drawFracDivEqE203H',
        input: {
          mode: 'steps',
          lines: ['F(' + a + ',' + b + ') ÷ ' + c + ' = F(' + a + ',' + b + ') × F([㉠],[㉡]) = F([㉢],[㉣])'],
          boxed: true
        }
      };
      const correct = '1, ' + c + ', ' + a + ', ' + bc;
      const wrongs = [
        c + ', 1, ' + (a * c) + ', ' + b,
        '1, ' + c + ', ' + bc + ', ' + a,
        '1, ' + b + ', ' + a + ', ' + bc,
        c + ', ' + c + ', ' + a + ', ' + bc,
        '1, ' + c + ', ' + (a * c) + ', ' + bc,
        '1, ' + c + ', ' + a + ', ' + (b + c)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\div ' + c + '$를 $\\times\\frac{1}{' + c + '}$로 바꾸어 계산하면 $\\frac{' + a + '}{' + b + '}\\div ' + c + '=\\frac{' + a + '}{' + b + '}\\times\\frac{1}{' + c + '}=\\frac{' + a + '}{' + bc + '}$이다.'
      };
    }
  });

  // e601a13: (진분수)÷(자연수)를 곱셈으로 바꾸어 계산하기 (page 14 (1)~(12))
  T.push({
    id: 'e601a13',
    name: '(진분수)÷(자연수)의 계산',
    pages: [14],
    level: 2,
    gen(R) {
      let a, b, c;
      do {
        b = R.int(3, 11);
        a = R.int(1, b - 1);
        c = R.int(2, 6);
      } while (H.gcd(a, b) !== 1 || H.gcd(a, c) !== 1);
      const bc = b * c;
      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: ['F(' + a + ',' + b + ') ÷ ' + c],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };
      const correct = pFrac(a, bc);
      const wrongs = [
        pFrac(a * c, b),
        pFrac(a, b + c),
        pFrac(a + 1, bc),
        pFrac(c, bc),
        pFrac(b, a * c),
        pFrac(a, bc + b)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산한 값을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '}\\div ' + c + '=\\frac{' + a + '}{' + b + '}\\times\\frac{1}{' + c + '}=\\frac{' + a + '}{' + bc + '}$이다.'
      };
    }
  });

  // e601a14: (가분수)÷(자연수)를 곱셈으로 바꾸어 계산하기 (page 14 (13)~(20))
  T.push({
    id: 'e601a14',
    name: '(가분수)÷(자연수)의 계산',
    pages: [14],
    level: 3,
    gen(R) {
      let a, b, c;
      do {
        b = R.int(2, 8);
        a = R.int(b + 1, 11);
        c = R.int(2, 7);
      } while (H.gcd(a, b) !== 1 || H.gcd(a, c) !== 1);
      const bc = b * c;
      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: ['F(' + a + ',' + b + ') ÷ ' + c],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };
      const correct = mFrac(a, bc);
      const wrongs = [
        mFrac(a * c, b),
        mFrac(a, b + c),
        mFrac(a + 1, bc),
        pFrac(c, bc),
        mFrac(bc, a),
        mFrac(a, bc + 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산한 값을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '}\\div ' + c + '=\\frac{' + a + '}{' + b + '}\\times\\frac{1}{' + c + '}=\\frac{' + a + '}{' + bc + '}' + (a > bc ? '=' + mFrac(a, bc).replace(/\$/g, '') : '') + '$' + '이다.'
      };
    }
  });

  return {
    unit: 'e601a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e601a',e)}}
