// ---- e507c
if(!CALLS['e507c']){CALLS['e507c']=1;try{
REGISTER((function (H) {
  const T = [];

  // [1쪽 1~6번] 1보다 큰 (소수 한 자리 수)×(소수 한 자리 수) 분수로 고쳐서 계산하기
  T.push({
    id: 'e507c01',
    name: '1보다 큰 (소수 한 자리 수)×(소수 한 자리 수) - 분수로 계산',
    pages: [1],
    level: 2,
    gen(R) {
      let aInt, bInt;
      do {
        aInt = R.int(12, 69);
        bInt = R.int(12, 59);
      } while (aInt % 10 === 0 || bInt % 10 === 0);

      const aStr = (aInt / 10).toFixed(1);
      const bStr = (bInt / 10).toFixed(1);
      const prod = aInt * bInt;
      const resStr = String(prod / 100);

      const exA = 13, exB = 28, exProd = exA * exB;
      const exLine = '1.3 × 2.8 = F(13,10) × F(28,10) = F(' + exProd + ',100) = ' + (exProd / 100);
      const probLine = aStr + ' × ' + bStr + ' = F([㉠],10) × F([㉡],10) = F([㉢],100) = [㉣]';

      const correct = aInt + ', ' + bInt + ', ' + prod + ', ' + resStr;
      const w1 = aInt + ', ' + bInt + ', ' + prod + ', ' + (prod / 10);
      const w2 = aStr + ', ' + bStr + ', ' + prod + ', ' + resStr;
      const w3 = aInt + ', ' + bInt + ', ' + (prod + 10) + ', ' + ((prod + 10) / 100);
      const w4 = (aInt % 10) + ', ' + (bInt % 10) + ', ' + ((aInt % 10) * (bInt % 10)) + ', ' + (((aInt % 10) * (bInt % 10)) / 100);
      const w5 = aInt + ', ' + bInt + ', ' + (prod - 10) + ', ' + ((prod - 10) / 100);

      const { choices, answer } = H.choices(R, correct, [w1, w2, w3, w4, w5]);

      return {
        question: '<보기>와 같이 소수를 분수로 고쳐서 계산할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecFracCalcE190H',
          input: {
            mode: 'fracEq',
            example: [exLine],
            lines: [probLine]
          }
        },
        choices,
        answer,
        solution: '$' + aStr + ' \\times ' + bStr + ' = \\frac{' + aInt + '}{10} \\times \\frac{' + bInt + '}{10} = \\frac{' + prod + '}{100} = ' + resStr + '$이다.'
      };
    }
  });

  // [1쪽 7~12번] 1보다 큰 (소수 한 자리 수)와 (소수 두 자리 수)의 곱 - 분수로 계산
  T.push({
    id: 'e507c02',
    name: '1보다 큰 소수 한 자리 수와 두 자리 수의 곱 - 분수로 계산',
    pages: [1],
    level: 2,
    gen(R) {
      let n1, n2;
      do {
        n1 = R.int(12, 72);
      } while (n1 % 10 === 0);
      do {
        n2 = R.int(121, 529);
      } while (n2 % 10 === 0);

      const swap = R.int(0, 1) === 1;
      const aInt = swap ? n2 : n1;
      const bInt = swap ? n1 : n2;
      const denA = swap ? 100 : 10;
      const denB = swap ? 10 : 100;
      const aStr = (aInt / denA).toFixed(swap ? 2 : 1);
      const bStr = (bInt / denB).toFixed(swap ? 1 : 2);

      const prod = aInt * bInt;
      const resStr = String(prod / 1000);

      const exLine = '1.3 × 2.8 = F(13,10) × F(28,10) = F(364,100) = 3.64';
      const probLine = aStr + ' × ' + bStr + ' = F([㉠],' + denA + ') × F([㉡],' + denB + ') = F([㉢],1000) = [㉣]';

      const correct = aInt + ', ' + bInt + ', ' + prod + ', ' + resStr;
      const w1 = aInt + ', ' + bInt + ', ' + prod + ', ' + (prod / 100);
      const w2 = aInt + ', ' + bInt + ', ' + prod + ', ' + (prod / 10);
      const w3 = aInt + ', ' + bInt + ', ' + (prod + 100) + ', ' + ((prod + 100) / 1000);
      const w4 = aStr + ', ' + bStr + ', ' + prod + ', ' + resStr;
      const w5 = aInt + ', ' + bInt + ', ' + (prod - 10) + ', ' + ((prod - 10) / 1000);

      const { choices, answer } = H.choices(R, correct, [w1, w2, w3, w4, w5]);

      return {
        question: '<보기>와 같이 소수를 분수로 고쳐서 계산할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecFracCalcE190H',
          input: {
            mode: 'fracEq',
            example: [exLine],
            lines: [probLine]
          }
        },
        choices,
        answer,
        solution: '$' + aStr + ' \\times ' + bStr + ' = \\frac{' + aInt + '}{' + denA + '} \\times \\frac{' + bInt + '}{' + denB + '} = \\frac{' + prod + '}{1000} = ' + resStr + '$이다.'
      };
    }
  });

  // [1쪽 13~14번] 1보다 큰 (소수 두 자리 수)×(소수 두 자리 수) 분수로 고쳐서 계산하기
  T.push({
    id: 'e507c03',
    name: '1보다 큰 (소수 두 자리 수)×(소수 두 자리 수) - 분수로 계산',
    pages: [1],
    level: 3,
    gen(R) {
      let aInt, bInt;
      do {
        aInt = R.int(121, 405);
        bInt = R.int(121, 332);
      } while (aInt % 10 === 0 || bInt % 10 === 0 || (aInt * bInt) % 10 === 0);

      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const prod = aInt * bInt;
      const resStr = String(prod / 10000);

      const exLine = '1.3 × 2.8 = F(13,10) × F(28,10) = F(364,100) = 3.64';
      const probLine = aStr + ' × ' + bStr + ' = F([㉠],100) × F([㉡],100) = F([㉢],10000) = [㉣]';

      const correct = aInt + ', ' + bInt + ', ' + prod + ', ' + resStr;
      const w1 = aInt + ', ' + bInt + ', ' + prod + ', ' + (prod / 1000);
      const w2 = aInt + ', ' + bInt + ', ' + prod + ', ' + (prod / 100);
      const w3 = aInt + ', ' + bInt + ', ' + (prod + 100) + ', ' + ((prod + 100) / 10000);
      const w4 = aStr + ', ' + bStr + ', ' + prod + ', ' + resStr;
      const w5 = aInt + ', ' + bInt + ', ' + (prod - 10) + ', ' + ((prod - 10) / 10000);

      const { choices, answer } = H.choices(R, correct, [w1, w2, w3, w4, w5]);

      return {
        question: '<보기>와 같이 소수를 분수로 고쳐서 계산할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecFracCalcE190H',
          input: {
            mode: 'fracEq',
            example: [exLine],
            lines: [probLine]
          }
        },
        choices,
        answer,
        solution: '$' + aStr + ' \\times ' + bStr + ' = \\frac{' + aInt + '}{100} \\times \\frac{' + bInt + '}{100} = \\frac{' + prod + '}{10000} = ' + resStr + '$이다.'
      };
    }
  });

  // [2쪽 1~6번] 1보다 큰 (소수 한 자리 수)×(소수 한 자리 수) 세로셈
  T.push({
    id: 'e507c04',
    name: '1보다 큰 (소수 한 자리 수)×(소수 한 자리 수) 세로셈',
    pages: [2],
    level: 2,
    gen(R) {
      let aInt, bInt;
      do {
        aInt = R.int(12, 85);
        bInt = R.int(14, 218);
      } while (aInt % 10 === 0 || bInt % 10 === 0);

      const aStr = (aInt / 10).toFixed(1);
      const bStr = (bInt / 10).toFixed(1);
      const prod = aInt * bInt;
      const answer = prod / 100;

      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: aStr,
            b: bStr
          }
        },
        answer,
        solution: '$' + aInt + ' \\times ' + bInt + ' = ' + prod + '$이므로 소수점을 찍으면 $' + aStr + ' \\times ' + bStr + ' = ' + answer + '$이다.'
      };
    }
  });

  // [2쪽 7~12번] 1보다 큰 (소수 한 자리 수)와 (소수 두 자리 수)의 곱 세로셈
  T.push({
    id: 'e507c05',
    name: '1보다 큰 소수 한 자리 수와 두 자리 수의 곱 세로셈',
    pages: [2],
    level: 2,
    gen(R) {
      let n1, n2;
      do {
        n1 = R.int(15, 56);
      } while (n1 % 10 === 0);
      do {
        n2 = R.int(138, 731);
      } while (n2 % 10 === 0);

      const swap = R.int(0, 1) === 1;
      const aStr = swap ? (n2 / 100).toFixed(2) : (n1 / 10).toFixed(1);
      const bStr = swap ? (n1 / 10).toFixed(1) : (n2 / 100).toFixed(2);
      const aInt = swap ? n2 : n1;
      const bInt = swap ? n1 : n2;

      const prod = aInt * bInt;
      const answer = prod / 1000;

      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: aStr,
            b: bStr
          }
        },
        answer,
        solution: '$' + aInt + ' \\times ' + bInt + ' = ' + prod + '$이므로 소수점을 찍으면 $' + aStr + ' \\times ' + bStr + ' = ' + answer + '$이다.'
      };
    }
  });

  // [2쪽 13~14번] 1보다 큰 (소수 두 자리 수)×(소수 두 자리 수) 세로셈
  T.push({
    id: 'e507c06',
    name: '1보다 큰 (소수 두 자리 수)×(소수 두 자리 수) 세로셈',
    pages: [2],
    level: 3,
    gen(R) {
      let aInt, bInt;
      do {
        aInt = R.int(215, 642);
        bInt = R.int(154, 349);
      } while (aInt % 10 === 0 || bInt % 10 === 0 || (aInt * bInt) % 10 === 0);

      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const prod = aInt * bInt;
      const answer = prod / 10000;

      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: aStr,
            b: bStr
          }
        },
        answer,
        solution: '$' + aInt + ' \\times ' + bInt + ' = ' + prod + '$이므로 소수점을 찍으면 $' + aStr + ' \\times ' + bStr + ' = ' + answer + '$이다.'
      };
    }
  });

  // [3쪽 1~3번] (소수)×10, 100, 1000을 분수로 고쳐서 계산하기
  T.push({
    id: 'e507c07',
    name: '(소수)×10, 100, 1000 분수 변환 과정',
    pages: [3],
    level: 2,
    gen(R) {
      let num;
      do {
        num = R.int(12, 98);
      } while (num % 10 === 0);

      const decStr = '0.' + num;
      const mult = R.pick([10, 100, 1000]);
      const prodNum = num * mult;
      const res = prodNum / 100;

      const line = decStr + ' × ' + mult + ' = F([㉠],100) × ' + mult + ' = F([㉠] × ' + mult + ',100) = F([㉡],[㉢]) = [㉣]';

      const correct = num + ', ' + prodNum + ', 100, ' + res;
      const w1 = num + ', ' + prodNum + ', 100, ' + (res / 10);
      const w2 = num + ', ' + prodNum + ', 10, ' + (prodNum / 10);
      const w3 = num + ', ' + (num * 10) + ', 100, ' + res;
      const w4 = decStr + ', ' + prodNum + ', 100, ' + res;
      const w5 = num + ', ' + prodNum + ', 1000, ' + (prodNum / 1000);

      const { choices, answer } = H.choices(R, correct, [w1, w2, w3, w4, w5]);

      return {
        question: '다음 계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecFracCalcE190H',
          input: {
            mode: 'fracEq',
            lines: [line]
          }
        },
        choices,
        answer,
        solution: '$' + decStr + ' \\times ' + mult + ' = \\frac{' + num + '}{100} \\times ' + mult + ' = \\frac{' + num + ' \\times ' + mult + '}{100} = \\frac{' + prodNum + '}{100} = ' + res + '$이다.'
      };
    }
  });

  // [3쪽 4~6번] (자연수)×0.1, 0.01, 0.001을 분수로 고쳐서 계산하기
  T.push({
    id: 'e507c08',
    name: '(자연수)×0.1, 0.01, 0.001 분수 변환 과정',
    pages: [3],
    level: 2,
    gen(R) {
      const base = R.int(12, 89);
      const n = base * 10;
      const info = R.pick([
        { dec: '0.1', den: 10 },
        { dec: '0.01', den: 100 },
        { dec: '0.001', den: 1000 }
      ]);
      const res = n / info.den;

      const line = n + ' × ' + info.dec + ' = ' + n + ' × F([㉠],' + info.den + ') = F(' + n + ' × [㉠],' + info.den + ') = F([㉡],[㉢]) = [㉣]';

      const correct = '1, ' + n + ', ' + info.den + ', ' + res;
      const w1 = '1, ' + n + ', ' + info.den + ', ' + (res * 10);
      const w2 = '10, ' + (n * 10) + ', ' + info.den + ', ' + (res * 10);
      const w3 = '1, ' + n + ', ' + (info.den * 10) + ', ' + (res / 10);
      const w4 = '1, ' + (n * 10) + ', ' + info.den + ', ' + res;
      const w5 = info.dec + ', ' + n + ', ' + info.den + ', ' + res;

      const { choices, answer } = H.choices(R, correct, [w1, w2, w3, w4, w5]);

      return {
        question: '다음 계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecFracCalcE190H',
          input: {
            mode: 'fracEq',
            lines: [line]
          }
        },
        choices,
        answer,
        solution: '$' + n + ' \\times ' + info.dec + ' = ' + n + ' \\times \\frac{1}{' + info.den + '} = \\frac{' + n + ' \\times 1}{' + info.den + '} = \\frac{' + n + '}{' + info.den + '} = ' + res + '$이다.'
      };
    }
  });

  // [4쪽 1~6번, 5쪽 1,3,5번] (소수)×10, 100, 1000
  T.push({
    id: 'e507c09',
    name: '(소수)×10, 100, 1000 계산하기',
    pages: [4, 5],
    level: 1,
    gen(R) {
      const places = R.pick([2, 3]);
      let intVal;
      if (places === 2) {
        do {
          intVal = R.int(32, 706);
        } while (intVal % 10 === 0);
      } else {
        do {
          intVal = R.int(2815, 8591);
        } while (intVal % 10 === 0);
      }
      const scale = places === 2 ? 100 : 1000;
      const decStr = (intVal / scale).toFixed(places);

      const multInfo = R.pick([
        { m: 10, zeros: 1 },
        { m: 100, zeros: 2 },
        { m: 1000, zeros: 3 }
      ]);

      const answer = (intVal * multInfo.m) / scale;
      const color = R.pick(['주황', '초록', '보라', '파랑']);

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecMulFlowE189H',
          input: {
            mode: 'flow',
            start: decStr,
            steps: [{ op: '× ' + multInfo.m, val: '□' }],
            color
          }
        },
        answer,
        solution: '$' + decStr + '$에 $' + multInfo.m + '$을 곱하면 소수점이 오른쪽으로 $' + multInfo.zeros + '$칸 옮겨져 $' + answer + '$' + H.josa(String(answer), '이가') + ' 된다.'
      };
    }
  });

  // [4쪽 7~12번, 5쪽 7,9,11번] (자연수)×0.1, 0.01, 0.001
  T.push({
    id: 'e507c10',
    name: '(자연수)×0.1, 0.01, 0.001 계산하기',
    pages: [4, 5],
    level: 1,
    gen(R) {
      const isMultipleOf10 = R.int(0, 1) === 1;
      let n;
      if (isMultipleOf10) {
        n = R.int(16, 95) * 10;
      } else {
        do {
          n = R.int(36, 98);
        } while (n % 10 === 0);
      }

      const multInfo = R.pick([
        { dec: '0.1', den: 10, move: 1 },
        { dec: '0.01', den: 100, move: 2 },
        { dec: '0.001', den: 1000, move: 3 }
      ]);

      const answer = n / multInfo.den;
      const color = R.pick(['노랑', '분홍', '초록', '주황']);

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecMulFlowE189H',
          input: {
            mode: 'flow',
            start: String(n),
            steps: [{ op: '× ' + multInfo.dec, val: '□' }],
            color
          }
        },
        answer,
        solution: '$' + n + '$에 $' + multInfo.dec + '$을 곱하면 소수점이 왼쪽으로 $' + multInfo.move + '$칸 옮겨져 $' + answer + '$' + H.josa(String(answer), '이가') + ' 된다.'
      };
    }
  });

  // [5쪽 2, 4, 6번] 10, 100, 1000×(소수)
  T.push({
    id: 'e507c11',
    name: '10, 100, 1000×(소수) 계산하기',
    pages: [5],
    level: 1,
    gen(R) {
      const kind = R.pick([1, 2, 3]);
      let intVal, scale, places;
      if (kind === 1) {
        places = 2; scale = 100;
        do { intVal = R.int(12, 98); } while (intVal % 10 === 0);
      } else if (kind === 2) {
        places = 2; scale = 100;
        do { intVal = R.int(1012, 3524); } while (intVal % 10 === 0);
      } else {
        places = 3; scale = 1000;
        do { intVal = R.int(123, 987); } while (intVal % 10 === 0);
      }
      const decStr = (intVal / scale).toFixed(places);

      const multInfo = R.pick([
        { m: 10, zeros: 1 },
        { m: 100, zeros: 2 },
        { m: 1000, zeros: 3 }
      ]);

      const answer = (intVal * multInfo.m) / scale;
      const color = R.pick(['파랑', '보라', '초록', '주황']);

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecMulFlowE189H',
          input: {
            mode: 'flow',
            start: String(multInfo.m),
            steps: [{ op: '× ' + decStr, val: '□' }],
            color
          }
        },
        answer,
        solution: '$' + multInfo.m + ' \\times ' + decStr + '$은 $' + decStr + '$의 소수점을 오른쪽으로 $' + multInfo.zeros + '$칸 옮긴 것과 같으므로 $' + answer + '$이다.'
      };
    }
  });

  // [5쪽 8, 10, 12번] 0.1, 0.01, 0.001×(자연수)
  T.push({
    id: 'e507c12',
    name: '0.1, 0.01, 0.001×(자연수) 계산하기',
    pages: [5],
    level: 1,
    gen(R) {
      const kind = R.pick([1, 2, 3]);
      let n;
      if (kind === 1) {
        n = R.int(12, 79) * 10;
      } else if (kind === 2) {
        do { n = R.int(112, 389); } while (n % 10 === 0);
      } else {
        do { n = R.int(24, 96); } while (n % 10 === 0);
      }

      const multInfo = R.pick([
        { dec: '0.1', den: 10, move: 1 },
        { dec: '0.01', den: 100, move: 2 },
        { dec: '0.001', den: 1000, move: 3 }
      ]);

      const answer = n / multInfo.den;
      const color = R.pick(['분홍', '노랑', '보라', '초록']);

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecMulFlowE189H',
          input: {
            mode: 'flow',
            start: multInfo.dec,
            steps: [{ op: '× ' + n, val: '□' }],
            color
          }
        },
        answer,
        solution: '$' + multInfo.dec + ' \\times ' + n + '$은 $' + n + '$의 소수점을 왼쪽으로 $' + multInfo.move + '$칸 옮긴 것과 같으므로 $' + answer + '$이다.'
      };
    }
  });

  // [6쪽 1, 3, 5, 7, 9, 11, 13번] (소수)×□=(곱)에서 곱한 수(10, 100, 1000) 구하기
  T.push({
    id: 'e507c13',
    name: '(소수)×□에서 곱한 수(10, 100, 1000) 찾기',
    pages: [6],
    level: 2,
    gen(R) {
      const places = R.pick([2, 3]);
      const scale = places === 2 ? 100 : 1000;
      let intVal;
      if (places === 2) {
        do { intVal = R.int(37, 1016); } while (intVal % 10 === 0);
      } else {
        do { intVal = R.int(1234, 8552); } while (intVal % 10 === 0);
      }
      const decStr = (intVal / scale).toFixed(places);

      const multInfo = R.pick([
        { m: 10, zeros: 1 },
        { m: 100, zeros: 2 },
        { m: 1000, zeros: 3 }
      ]);

      const res = (intVal * multInfo.m) / scale;
      const answer = multInfo.m;

      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: [decStr + ' × [□] = ' + res]
          }
        },
        answer,
        solution: '$' + decStr + '$의 소수점이 오른쪽으로 $' + multInfo.zeros + '$칸 옮겨져 $' + res + '$' + H.josa(String(res), '이가') + ' 되었으므로 곱한 수는 $' + answer + '$이다.'
      };
    }
  });

  // [6쪽 2, 4, 6, 8, 10, 12, 14번] (자연수)×□=(곱)에서 곱한 수(0.1, 0.01, 0.001) 구하기
  T.push({
    id: 'e507c14',
    name: '(자연수)×□에서 곱한 수(0.1, 0.01, 0.001) 찾기',
    pages: [6],
    level: 2,
    gen(R) {
      const kind = R.pick([1, 2, 3, 4]);
      let n;
      if (kind === 1) {
        do { n = R.int(47, 98); } while (n % 10 === 0);
      } else if (kind === 2) {
        n = R.int(8, 35) * 10;
      } else if (kind === 3) {
        do { n = R.int(139, 791); } while (n % 10 === 0);
      } else {
        n = R.int(112, 328) * 10;
      }

      const multInfo = R.pick([
        { dec: 0.1, str: '0.1', den: 10, move: 1 },
        { dec: 0.01, str: '0.01', den: 100, move: 2 },
        { dec: 0.001, str: '0.001', den: 1000, move: 3 }
      ]);

      const res = n / multInfo.den;
      const answer = multInfo.dec;

      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: [n + ' × [□] = ' + res]
          }
        },
        answer,
        solution: '$' + n + '$에서 소수점이 왼쪽으로 $' + multInfo.move + '$칸 옮겨져 $' + res + '$' + H.josa(String(res), '이가') + ' 되었으므로 곱한 수는 $' + multInfo.str + '$이다.'
      };
    }
  });

  // [6쪽 15~20번] □×(10, 100, 1000 또는 0.1, 0.01, 0.001)=(곱)에서 처음 수 구하기
  T.push({
    id: 'e507c15',
    name: '곱의 소수점의 위치를 이용하여 처음 수 구하기',
    pages: [6],
    level: 3,
    gen(R) {
      const isTenPower = R.int(0, 1) === 0;
      let answer, multStr, resStr, solText;

      if (isTenPower) {
        const multInfo = R.pick([
          { m: 10, zeros: 1, places: 2, scale: 100, min: 12, max: 98 },
          { m: 100, zeros: 2, places: 3, scale: 1000, min: 123, max: 958 },
          { m: 1000, zeros: 3, places: 3, scale: 1000, min: 1124, max: 2354 }
        ]);
        let intVal;
        do {
          intVal = R.int(multInfo.min, multInfo.max);
        } while (intVal % 10 === 0);

        answer = intVal / multInfo.scale;
        multStr = String(multInfo.m);
        const res = (intVal * multInfo.m) / multInfo.scale;
        resStr = String(res);
        solText = '어떤 수에 $' + multStr + '$을 곱하여 $' + resStr + '$' + H.josa(resStr, '이가') + ' 되었으므로, $' + resStr + '$의 소수점을 왼쪽으로 $' + multInfo.zeros + '$칸 옮기면 처음 수는 $' + answer + '$이다.';
      } else {
        const multInfo = R.pick([
          { dec: '0.1', den: 10, move: 1 },
          { dec: '0.01', den: 100, move: 2 },
          { dec: '0.001', den: 1000, move: 3 }
        ]);
        if (multInfo.den === 10) {
          let intVal;
          do { intVal = R.int(24, 96); } while (intVal % 10 === 0);
          answer = intVal / 10;
          resStr = String(intVal / 100);
        } else if (multInfo.den === 100) {
          let intVal;
          do { intVal = R.int(112, 348); } while (intVal % 10 === 0);
          answer = intVal;
          resStr = String(intVal / 100);
        } else {
          const d = R.int(2, 9);
          answer = d * 100;
          resStr = String(d / 10);
        }
        multStr = multInfo.dec;
        solText = '어떤 수에 $' + multStr + '$을 곱하여 $' + resStr + '$' + H.josa(resStr, '이가') + ' 되었으므로, $' + resStr + '$의 소수점을 오른쪽으로 $' + multInfo.move + '$칸 옮기면 처음 수는 $' + answer + '$이다.';
      }

      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: ['[□] × ' + multStr + ' = ' + resStr]
          }
        },
        answer,
        solution: solText
      };
    }
  });

  // 로컬 보정(입력만): 긴 풀이 줄은 두 줄로
  T.forEach(t => { if (!['e507c07', 'e507c08'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), I = r.figure.input, p = I.lines[0].split(' = '); I.lines = [p.slice(0, 2).join(' = '), '= ' + p.slice(2).join(' = ')]; return r; }; });
  return {
    unit: 'e507c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e507c',e)}}
