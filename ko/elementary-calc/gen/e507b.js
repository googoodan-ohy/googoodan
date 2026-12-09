// ---- e507b
if(!CALLS['e507b']){CALLS['e507b']=1;try{
REGISTER((function (H) {
  const T = [];

  function fmtDec(val, den) {
    const s = String(val);
    if (den === 10) {
      if (val % 10 === 0) return String(val / 10);
      return (val / 10).toFixed(1);
    }
    if (den === 100) {
      if (val % 100 === 0) return String(val / 100);
      if (val % 10 === 0) return (val / 100).toFixed(1);
      return (val / 100).toFixed(2);
    }
    if (den === 1000) {
      if (val % 1000 === 0) return String(val / 1000);
      if (val % 100 === 0) return (val / 1000).toFixed(1);
      if (val % 10 === 0) return (val / 1000).toFixed(2);
      return (val / 1000).toFixed(3);
    }
    if (den === 10000) {
      if (val % 10000 === 0) return String(val / 10000);
      if (val % 1000 === 0) return (val / 10000).toFixed(1);
      if (val % 100 === 0) return (val / 10000).toFixed(2);
      if (val % 10 === 0) return (val / 10000).toFixed(3);
      return (val / 10000).toFixed(4);
    }
    return String(val / den);
  }

  // 1. 1쪽: (자연수)×(1보다 작은 소수) 분수로 고쳐서 계산하기
  T.push({
    id: 'e507b01',
    name: '(자연수)×(1보다 작은 소수) - 분수로 고쳐서 계산하기',
    pages: [1],
    level: 2,
    gen(R) {
      const isHund = R.int(1, 10) > 6;
      const den = isHund ? 100 : 10;
      const a = R.int(5, 49);
      let bInt = isHund ? R.int(6, 63) : R.int(2, 9);
      if (isHund && bInt % 10 === 0) bInt += R.pick([1, 2, 3, -1]);
      const bStr = fmtDec(bInt, den);
      const prod = a * bInt;
      const ansStr = fmtDec(prod, den);

      const exA = 5, exB = 3, exDen = 10;
      const figure = {
        tool: 'drawDecMulStepE189H',
        input: {
          mode: 'fracEq',
          example: [`${exA} × 0.${exB} = ${exA} × F(${exB},${exDen}) = F(${exA} × ${exB},${exDen}) = F(${exA * exB},${exDen}) = ${(exA * exB) / exDen}`],
          lines: [`${a} × ${bStr} = ${a} × F([㉠],${den}) = F(${a} × [㉠],${den}) = F([㉡],${den}) = [㉢]`],
          boxed: true
        }
      };

      const correct = `$${bInt}$, $${prod}$, $${ansStr}$`;
      const wrongs = [
        `$${bInt}$, $${prod}$, $${fmtDec(prod, den * 10)}$`,
        `$${bInt}$, $${prod}$, $${prod}$`,
        `$${bInt * 10}$, $${prod}$, $${ansStr}$`,
        `$${bInt}$, $${prod + a}$, $${fmtDec(prod + a, den)}$`,
        `$${bInt}$, $${prod - a}$, $${fmtDec(prod - a, den)}$`,
        `$${a}$, $${prod}$, $${ansStr}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `<보기>와 같이 소수를 분수로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${a} \\times ${bStr} = ${a} \\times \\frac{${bInt}}{${den}} = \\frac{${a} \\times ${bInt}}{${den}} = \\frac{${prod}}{${den}} = ${ansStr}$이므로 ㉠은 $${bInt}$, ㉡은 $${prod}$, ㉢은 $${ansStr}$이다.`
      };
    }
  });

  // 2. 2쪽: (자연수)×(1보다 작은 소수) 가로셈
  T.push({
    id: 'e507b02',
    name: '(자연수)×(1보다 작은 소수) 계산하기',
    pages: [2],
    level: 1,
    gen(R) {
      const isHund = R.int(1, 10) > 5;
      const den = isHund ? 100 : 10;
      const a = R.int(7, 56);
      let bInt = isHund ? R.int(5, 84) : R.int(2, 9);
      if (isHund && bInt % 10 === 0) bInt += R.pick([1, 2, -1]);
      const bStr = fmtDec(bInt, den);
      const prod = a * bInt;
      const ansNum = Number(fmtDec(prod, den));

      return {
        question: `다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$${a} \\times ${bStr} =$ □`,
        answer: ansNum,
        solution: `$${a} \\times ${bStr} = ${a} \\times \\frac{${bInt}}{${den}} = \\frac{${prod}}{${den}} = ${ansNum}$이다.`
      };
    }
  });

  // 3. 3쪽: (자연수)×(1보다 큰 소수) 자연수의 곱셈 이용하기
  T.push({
    id: 'e507b03',
    name: '(자연수)×(1보다 큰 소수) - 자연수의 곱셈 이용하기',
    pages: [3],
    level: 2,
    gen(R) {
      const isHund = R.int(1, 6) > 4;
      const den = isHund ? 100 : 10;
      const a = R.int(4, 42);
      let bInt = isHund ? R.int(112, 148) : R.int(12, 35);
      if (bInt % 10 === 0) bInt += R.pick([1, 2, 3]);
      const bStr = fmtDec(bInt, den);
      const prod = a * bInt;
      const ansStr = fmtDec(prod, den);

      const figure = {
        tool: 'drawDecBoxTableE142H',
        input: {
          mode: 'box',
          lines: [`${a} × ${bStr}  ⇨  ${a} × ${bInt} = ㉠  ⇨  ${a} × ${bStr} = ㉡`],
          align: 'center',
          rounded: true
        }
      };

      const correct = `$${prod}$, $${ansStr}$`;
      const wrongs = [
        `$${prod}$, $${fmtDec(prod, den === 10 ? 100 : 10)}$`,
        `$${prod}$, $${fmtDec(prod, den * 10)}$`,
        `$${prod + a}$, $${fmtDec(prod + a, den)}$`,
        `$${prod - a}$, $${fmtDec(prod - a, den)}$`,
        `$${ansStr}$, $${prod}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${a} \\times ${bInt} = ${prod}$이고, 곱하는 수가 $\\frac{1}{${den}}$배가 되면 계산 결과도 $\\frac{1}{${den}}$배가 되므로 $${a} \\times ${bStr} = ${ansStr}$이다.`
      };
    }
  });

  // 4. 4, 6쪽: (자연수)×(1보다 큰 소수) 가로셈
  T.push({
    id: 'e507b04',
    name: '(자연수)×(1보다 큰 소수) 계산하기',
    pages: [4, 6],
    level: 2,
    gen(R) {
      const isHund = R.int(1, 10) > 6;
      const den = isHund ? 100 : 10;
      const a = isHund ? R.int(4, 51) : R.int(2, 87);
      let bInt = isHund ? R.int(106, 622) : R.int(13, 84);
      if (bInt % 10 === 0) bInt += R.pick([1, 2, 3, -1]);
      const bStr = fmtDec(bInt, den);
      const prod = a * bInt;
      const ansNum = Number(fmtDec(prod, den));

      return {
        question: `다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$${a} \\times ${bStr} =$ □`,
        answer: ansNum,
        solution: `$${a} \\times ${bInt} = ${prod}$이므로 소수점을 찍으면 $${a} \\times ${bStr} = ${ansNum}$이다.`
      };
    }
  });

  // 5. 5쪽: (자연수)×(1보다 큰 소수) 분수로 고쳐서 계산하기
  T.push({
    id: 'e507b05',
    name: '(자연수)×(1보다 큰 소수) - 분수로 고쳐서 계산하기',
    pages: [5],
    level: 2,
    gen(R) {
      const isHund = R.int(1, 10) > 6;
      const den = isHund ? 100 : 10;
      const a = R.int(3, 47);
      let bInt = isHund ? R.int(108, 372) : R.int(12, 77);
      if (bInt % 10 === 0) bInt += R.pick([1, 2, -1]);
      const bStr = fmtDec(bInt, den);
      const prod = a * bInt;
      const ansStr = fmtDec(prod, den);

      const exA = 4, exB = 17, exDen = 10;
      const figure = {
        tool: 'drawDecMulStepE189H',
        input: {
          mode: 'fracEq',
          example: [`${exA} × 1.7 = ${exA} × F(${exB},${exDen}) = F(${exA} × ${exB},${exDen}) = F(${exA * exB},${exDen}) = ${(exA * exB) / exDen}`],
          lines: [`${a} × ${bStr} = ${a} × F([㉠],${den}) = F(${a} × [㉠],${den}) = F([㉡],${den}) = [㉢]`],
          boxed: true
        }
      };

      const correct = `$${bInt}$, $${prod}$, $${ansStr}$`;
      const wrongs = [
        `$${bInt}$, $${prod}$, $${fmtDec(prod, den * 10)}$`,
        `$${bInt}$, $${prod}$, $${fmtDec(prod, den === 100 ? 10 : 100)}$`,
        `$${bInt}$, $${prod + a}$, $${fmtDec(prod + a, den)}$`,
        `$${bInt}$, $${prod - a}$, $${fmtDec(prod - a, den)}$`,
        `$${a}$, $${prod}$, $${ansStr}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `<보기>와 같이 소수를 분수로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${a} \\times ${bStr} = ${a} \\times \\frac{${bInt}}{${den}} = \\frac{${a} \\times ${bInt}}{${den}} = \\frac{${prod}}{${den}} = ${ansStr}$이므로 ㉠은 $${bInt}$, ㉡은 $${prod}$, ㉢은 $${ansStr}$이다.`
      };
    }
  });

  // 6. 7쪽: 표에서 자연수와 소수의 곱 구하기
  T.push({
    id: 'e507b06',
    name: '(자연수)×(1보다 큰 소수) - 두 수의 곱 구하기',
    pages: [7],
    level: 2,
    gen(R) {
      const modeDen = R.pick([10, 10, 100, 100, 1000]);
      const a = modeDen === 1000 ? R.int(2, 9) : R.int(3, 26);
      let bInt = modeDen === 10 ? R.int(14, 94) : modeDen === 100 ? R.int(104, 734) : R.int(1231, 7231);
      if (bInt % 10 === 0) bInt += R.pick([1, 2, 3, -1]);
      const bStr = fmtDec(bInt, modeDen);
      const prod = a * bInt;
      const ansNum = Number(fmtDec(prod, modeDen));
      const color = R.pick(['주황', '초록', '보라', '파랑', '분홍', '노랑']);

      const figure = {
        tool: 'drawDecMulFlowE189H',
        input: {
          mode: 'mulGrid',
          sub: 'pair',
          a: String(a),
          b: bStr,
          blank: '□',
          color,
          rounded: true
        }
      };

      return {
        question: `자연수 $${a}$와 소수 $${bStr}$의 곱을 구하여 □ 안에 알맞은 수를 쓰세요. 계산할 식은 $${a} \\times ${bStr}$입니다.`,
        figure,
        answer: ansNum,
        solution: `$${a} \\times ${bStr} = ${ansNum}$이다.`
      };
    }
  });

  // 7. 8쪽: 화살표 연산 흐름에서 (자연수)×(소수)
  T.push({
    id: 'e507b07',
    name: '(자연수)×(1보다 큰 소수) - 화살표 계산하기',
    pages: [8],
    level: 2,
    gen(R) {
      const isHund = R.int(1, 10) > 4;
      const den = isHund ? 100 : 10;
      const a = R.int(5, 36);
      let bInt = isHund ? R.int(106, 631) : R.int(12, 43);
      if (bInt % 10 === 0) bInt += R.pick([1, 2, -1]);
      const bStr = fmtDec(bInt, den);
      const prod = a * bInt;
      const ansNum = Number(fmtDec(prod, den));
      const color = R.pick(['주황', '노랑', '초록', '파랑', '보라', '분홍']);

      const figure = {
        tool: 'drawDecFlowCalcE190H',
        input: {
          mode: 'flow',
          style: 'arc',
          start: String(a),
          steps: [{ op: `× ${bStr}`, out: '□' }],
          color
        }
      };

      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure,
        answer: ansNum,
        solution: `$${a} \\times ${bStr} = ${ansNum}$이다.`
      };
    }
  });

  // 8. 9쪽: (1보다 작은 소수)×(1보다 작은 소수) 자연수의 곱셈 이용하기
  T.push({
    id: 'e507b08',
    name: '(1보다 작은 소수)×(1보다 작은 소수) - 자연수의 곱셈 이용하기',
    pages: [9],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const prod = a * b;
      const decA = `0.${a}`;
      const decB = `0.${b}`;
      const ansStr = fmtDec(prod, 100);

      const figure = {
        tool: 'drawDecBoxTableE142H',
        input: {
          mode: 'box',
          lines: [
            `${a} × ${b} = ㉠`,
            `${decA} × ${decB} = ㉡`
          ],
          align: 'center',
          rounded: true
        }
      };

      const correct = `$${prod}$, $${ansStr}$`;
      const wrongs = [
        `$${prod}$, $${fmtDec(prod, 10)}$`,
        `$${prod}$, $${fmtDec(prod, 1000)}$`,
        `$${prod + a}$, $${fmtDec(prod + a, 100)}$`,
        `$${prod - b > 0 ? prod - b : prod + b}$, $${fmtDec(prod - b > 0 ? prod - b : prod + b, 100)}$`,
        `$${ansStr}$, $${prod}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${a} \\times ${b} = ${prod}$이고, 곱하는 두 수가 각각 $\\frac{1}{10}$배가 되면 계산 결과는 $\\frac{1}{100}$배가 되므로 $${decA} \\times ${decB} = ${ansStr}$이다.`
      };
    }
  });

  // 9. 10, 12쪽: (1보다 작은 소수)×(1보다 작은 소수) 가로셈
  T.push({
    id: 'e507b09',
    name: '(1보다 작은 소수)×(1보다 작은 소수) 계산하기',
    pages: [10, 12],
    level: 2,
    gen(R) {
      const type = R.int(1, 4);
      let aInt, bInt, denA, denB;
      if (type === 1) {
        denA = 10; denB = 10;
        aInt = R.int(2, 9);
        bInt = R.int(2, 9);
      } else if (type === 2) {
        denA = 100; denB = 10;
        aInt = R.int(3, 96);
        if (aInt % 10 === 0) aInt += R.pick([1, 2, -1]);
        bInt = R.int(2, 9);
      } else if (type === 3) {
        denA = 10; denB = 100;
        aInt = R.int(2, 9);
        bInt = R.int(7, 96);
        if (bInt % 10 === 0) bInt += R.pick([1, 2, -1]);
      } else {
        if (R.int(1, 5) === 1) {
          denA = 1000; denB = 10;
          aInt = R.int(5, 9);
          bInt = R.int(3, 9);
        } else {
          denA = 100; denB = 100;
          aInt = R.int(11, 96);
          if (aInt % 10 === 0) aInt += 1;
          bInt = R.int(5, 73);
          if (bInt % 10 === 0) bInt += 1;
        }
      }

      const aStr = fmtDec(aInt, denA);
      const bStr = fmtDec(bInt, denB);
      const prod = aInt * bInt;
      const totalDen = denA * denB;
      const ansNum = Number(fmtDec(prod, totalDen));

      return {
        question: `다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$${aStr} \\times ${bStr} =$ □`,
        answer: ansNum,
        solution: `$${aStr} \\times ${bStr} = \\frac{${aInt}}{${denA}} \\times \\frac{${bInt}}{${denB}} = \\frac{${prod}}{${totalDen}} = ${ansNum}$이다.`
      };
    }
  });

  // 10. 11쪽: (1보다 작은 소수)×(1보다 작은 소수) 분수로 고쳐서 계산하기
  T.push({
    id: 'e507b10',
    name: '(1보다 작은 소수)×(1보다 작은 소수) - 분수로 고쳐서 계산하기',
    pages: [11],
    level: 2,
    gen(R) {
      const mode = R.int(1, 3);
      let aInt, bInt, denA, denB;
      if (mode === 1) {
        denA = 10; denB = 10;
        aInt = R.int(2, 9);
        bInt = R.int(2, 9);
      } else if (mode === 2) {
        denA = 100; denB = 10;
        aInt = R.int(2, 56);
        if (aInt % 10 === 0) aInt += 1;
        bInt = R.int(2, 9);
      } else {
        denA = 10; denB = 100;
        aInt = R.int(2, 9);
        bInt = R.int(2, 37);
        if (bInt % 10 === 0) bInt += 1;
      }

      const aStr = fmtDec(aInt, denA);
      const bStr = fmtDec(bInt, denB);
      const prod = aInt * bInt;
      const totalDen = denA * denB;
      const ansStr = fmtDec(prod, totalDen);

      const figure = {
        tool: 'drawDecFracCalcE190H',
        input: {
          mode: 'fracEq',
          example: [`0.8 × 0.3 = F(8,10) × F(3,10) = F(24,100) = 0.24`],
          lines: [`${aStr} × ${bStr} = F(${aInt},${denA}) × F([㉠],${denB}) = F([㉡],${totalDen}) = [㉢]`]
        }
      };

      const correct = `$${bInt}$, $${prod}$, $${ansStr}$`;
      const wrongs = [
        `$${bInt}$, $${prod}$, $${fmtDec(prod, totalDen / 10)}$`,
        `$${bInt}$, $${prod}$, $${fmtDec(prod, totalDen * 10)}$`,
        `$${bInt}$, $${prod + aInt}$, $${fmtDec(prod + aInt, totalDen)}$`,
        `$${aInt}$, $${prod}$, $${ansStr}$`,
        `$${bInt * 10}$, $${prod}$, $${ansStr}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `<보기>와 같이 소수를 분수로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${aStr} \\times ${bStr} = \\frac{${aInt}}{${denA}} \\times \\frac{${bInt}}{${denB}} = \\frac{${prod}}{${totalDen}} = ${ansStr}$이므로 ㉠은 $${bInt}$, ㉡은 $${prod}$, ㉢은 $${ansStr}$이다.`
      };
    }
  });

  // 11. 13쪽: (1보다 큰 소수)×(1보다 큰 소수) 자연수의 곱셈 이용하기
  T.push({
    id: 'e507b11',
    name: '(1보다 큰 소수)×(1보다 큰 소수) - 자연수의 곱셈 이용하기',
    pages: [13],
    level: 2,
    gen(R) {
      let a = R.int(12, 95);
      if (a % 10 === 0) a += R.pick([1, 2, 3, -1]);
      let b = R.int(11, 45);
      if (b % 10 === 0) b += R.pick([1, 2, 3, -1]);

      const prod = a * b;
      const decA = fmtDec(a, 10);
      const decB = fmtDec(b, 10);
      const ansStr = fmtDec(prod, 100);

      const figure = {
        tool: 'drawDecBoxTableE142H',
        input: {
          mode: 'box',
          lines: [
            `${a} × ${b} = ㉠`,
            `${decA} × ${decB} = ㉡`
          ],
          align: 'center',
          rounded: true
        }
      };

      const correct = `$${prod}$, $${ansStr}$`;
      const wrongs = [
        `$${prod}$, $${fmtDec(prod, 10)}$`,
        `$${prod}$, $${fmtDec(prod, 1000)}$`,
        `$${prod + a}$, $${fmtDec(prod + a, 100)}$`,
        `$${prod - b}$, $${fmtDec(prod - b, 100)}$`,
        `$${ansStr}$, $${prod}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${a} \\times ${b} = ${prod}$이고, 곱하는 두 수가 각각 $\\frac{1}{10}$배가 되면 계산 결과는 $\\frac{1}{100}$배가 되므로 $${decA} \\times ${decB} = ${ansStr}$이다.`
      };
    }
  });

  // 12. 14쪽: (1보다 큰 소수)×(1보다 큰 소수) 가로셈
  T.push({
    id: 'e507b12',
    name: '(1보다 큰 소수)×(1보다 큰 소수) 계산하기',
    pages: [14],
    level: 2,
    gen(R) {
      const mode = R.int(1, 4);
      let aInt, bInt, denA, denB;
      if (mode === 1) {
        denA = 10; denB = 10;
        aInt = R.int(12, 55);
        bInt = R.int(14, 55);
      } else if (mode === 2) {
        denA = 100; denB = 10;
        aInt = R.int(118, 669);
        bInt = R.int(15, 75);
      } else if (mode === 3) {
        denA = 10; denB = 100;
        aInt = R.int(13, 47);
        bInt = R.int(135, 302);
      } else {
        denA = 100; denB = 100;
        aInt = R.int(104, 855);
        bInt = R.int(104, 372);
      }
      if (aInt % 10 === 0) aInt += R.pick([1, 2, -1]);
      if (bInt % 10 === 0) bInt += R.pick([1, 2, -1]);

      const aStr = fmtDec(aInt, denA);
      const bStr = fmtDec(bInt, denB);
      const prod = aInt * bInt;
      const totalDen = denA * denB;
      const ansNum = Number(fmtDec(prod, totalDen));

      return {
        question: `다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$${aStr} \\times ${bStr} =$ □`,
        answer: ansNum,
        solution: `$${aInt} \\times ${bInt} = ${prod}$이므로 소수점 아래 자릿수에 맞추어 소수점을 찍으면 $${aStr} \\times ${bStr} = ${ansNum}$이다.`
      };
    }
  });

  // 로컬 보정(입력만): 풀이 줄 둘레 상자는 폭이 모자라 끔
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R), I = r.figure && r.figure.input; if (I && I.mode === 'fracEq') I.boxed = false; return r; }; });
  return {
    unit: 'e507b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e507b',e)}}
