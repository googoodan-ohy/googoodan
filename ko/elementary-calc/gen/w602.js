// ---- w602
if(!CALLS['w602']){CALLS['w602']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 2단계: 나눗셈의 몫을 분수로 잘못 나타낸 것 찾기
  T.push({
    id: 'w60201',
    name: '나눗셈의 몫을 분수로 잘못 나타낸 것 고르기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const pairs = [];
      while (pairs.length < 5) {
        const a = R.int(1, 19);
        const b = R.int(2, 19);
        if (a !== b && !pairs.some(p => p[0] === a && p[1] === b)) {
          pairs.push([a, b]);
        }
      }
      const wrongPair = pairs[0];
      const correctStr = `$${wrongPair[0]} \\div ${wrongPair[1]} = \\frac{${wrongPair[1]}}{${wrongPair[0]}}$`;
      const wrongs = pairs.slice(1).map(p => `$${p[0]} \\div ${p[1]} = \\frac{${p[0]}}{${p[1]}}$`);
      const { choices, answer } = H.choices(R, correctStr, wrongs);
      return {
        question: '나눗셈의 몫을 분수로 잘못 나타낸 것을 고르세요.',
        choices,
        answer,
        solution: `$${wrongPair[0]} \\div ${wrongPair[1]}$의 몫을 분수로 바르게 나타내면 $\\frac{${wrongPair[0]}}{${wrongPair[1]}}$이다.`
      };
    }
  });

  // 묶음 2, 20 (번호 3, 47) - 2단계: 원 모형으로 (자연수) ÷ (자연수) 나타내기
  T.push({
    id: 'w60202',
    name: '원 모형을 보고 나눗셈의 몫 구하기',
    pages: [3, 47],
    level: 2,
    gen(R) {
      const count = R.int(2, 5);
      const parts = R.int(count + 1, 9);
      const color = R.pick(['파랑', '초록', '주황', '보라', '분홍', '노랑']);
      const figure = {
        tool: 'drawDivVisualE197H',
        input: {
          mode: 'circlesDiv',
          count,
          parts,
          shaded: 1,
          color,
          eq: `${count} ÷ ${parts} = F([㉠],[㉡])`
        }
      };
      const correct = `${count}, ${parts}`;
      const wrongs = [
        `${parts}, ${count}`,
        `1, ${parts}`,
        `${count}, ${parts + 1}`,
        `${count + 1}, ${parts}`,
        `1, ${count}`,
        `${count}, ${parts - 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$1$을 똑같이 $${parts}$로 나눈 것 중의 하나가 $${count}$개이므로 $${count} \\div ${parts} = \\frac{${count}}{${parts}}$이다. 따라서 ㉠은 $${count}$, ㉡은 $${parts}$이다.`
      };
    }
  });

  // 묶음 2, 20 (번호 4, 48) - 2단계: 사각형 격자 모형으로 (자연수) ÷ (자연수) 나타내기
  T.push({
    id: 'w60203',
    name: '사각형 모형을 보고 나눗셈의 몫 구하기',
    pages: [4, 48],
    level: 2,
    gen(R) {
      const gridSpecs = [
        [2, 2], [2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [3, 4]
      ];
      const [rows, cols] = R.pick(gridSpecs);
      const parts = rows * cols;
      const count = R.int(2, Math.min(5, parts - 1));
      const color = R.pick(['보라', '노랑', '파랑', '초록', '주황', '분홍']);
      const figure = {
        tool: 'drawDivVisualE197H',
        input: {
          mode: 'gridsDiv',
          count,
          rows,
          cols,
          shaded: 1,
          color,
          eq: `${count} ÷ ${parts} = F([㉠],[㉡])`
        }
      };
      const correct = `${count}, ${parts}`;
      const wrongs = [
        `${parts}, ${count}`,
        `1, ${parts}`,
        `${count}, ${rows + cols}`,
        `${count + 1}, ${parts}`,
        `1, ${count}`,
        `${count}, ${parts + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$1$을 똑같이 $${parts}$로 나눈 것 중의 하나가 $${count}$개이므로 $${count} \\div ${parts} = \\frac{${count}}{${parts}}$이다. 따라서 ㉠은 $${count}$, ㉡은 $${parts}$이다.`
      };
    }
  });

  // 묶음 3, 4 (번호 5, 6, 7) - 2단계: (자연수) ÷ (자연수)의 몫을 진분수로 나타내기
  T.push({
    id: 'w60204',
    name: '(자연수) ÷ (자연수)의 몫을 분수로 나타내기 (진분수)',
    pages: [5, 6, 7],
    level: 2,
    gen(R) {
      let a, b;
      do {
        b = R.int(3, 19);
        a = R.int(1, b - 1);
      } while (H.gcd(a, b) !== 1);
      const figure = {
        tool: 'drawFracBoxE181H',
        input: {
          lines: [`${a} ÷ ${b}`],
          boxed: true,
          align: 'center'
        }
      };
      const correct = `$\\frac{${a}}{${b}}$`;
      const wrongs = [
        `$\\frac{${b}}{${a}}$`,
        `$\\frac{1}{${b}}$`,
        `$\\frac{${a}}{${b + 1}}$`,
        `$\\frac{${a + 1}}{${b}}$`,
        `$\\frac{${a}}{${a + b}}$`,
        `$\\frac{${b - a}}{${b}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 분수로 나타낸 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\div ${b}$의 몫을 분수로 나타내면 $\\frac{${a}}{${b}}$이다.`
      };
    }
  });

  // 묶음 5 (번호 8, 9) - 3단계: 나눗셈과 그 몫 알맞게 짝 짓기
  T.push({
    id: 'w60205',
    name: '나눗셈의 몫 찾아 바르게 짝 짓기',
    pages: [8, 9],
    level: 3,
    gen(R) {
      const nums = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15], 4).sort((x, y) => x - y);
      const [n1, n2, n3, n4] = nums;
      const modeType = R.int(0, 1);
      let a, b;
      if (modeType === 0) {
        a = n2;
        b = n4;
      } else {
        a = n1;
        b = n3;
      }
      const color = R.pick(['초록', '노랑', '파랑', '보라', '분홍']);
      const figure = {
        tool: 'drawFracFlowE171H',
        input: {
          mode: 'ribbon',
          left: String(a),
          op: `÷ ${b}`,
          right: '㉠',
          color
        }
      };
      const correct = `$\\frac{${a}}{${b}}$`;
      const candPairs = [
        [b, a], [n1, n4], [n2, n3], [n3, n4], [n1, n2], [a + 1, b], [a, b + 1]
      ];
      const wrongs = [];
      for (const [p, q] of candPairs) {
        if (p * b !== q * a) {
          wrongs.push(`$\\frac{${p}}{${q}}$`);
        }
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 찾아 ㉠에 알맞은 분수를 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\div ${b} = \\frac{${a}}{${b}}$이므로 ㉠에 알맞은 분수는 $\\frac{${a}}{${b}}$이다.`
      };
    }
  });

  // 묶음 6 (번호 10, 11) - 2단계: 나누는 수가 같은 (자연수) ÷ (자연수)의 몫의 크기 비교
  T.push({
    id: 'w60206',
    name: '(자연수) ÷ (자연수)의 몫의 크기 비교하기',
    pages: [10, 11],
    level: 2,
    gen(R) {
      const c = R.int(3, 15);
      let a = R.int(2, 19);
      let b = R.int(2, 19);
      while (a === b || a % c === 0 || b % c === 0) {
        a = R.int(2, 19);
        b = R.int(2, 19);
      }
      const figure = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'compare',
          left: `${a} ÷ ${c}`,
          right: `${b} ÷ ${c}`
        }
      };
      const op = a > b ? '>' : '<';
      const wrongOp = a > b ? '<' : '>';
      const correct = `$${a} \\div ${c} ${op} ${b} \\div ${c}$`;
      const wrongs = [
        `$${a} \\div ${c} ${wrongOp} ${b} \\div ${c}$`,
        `$${a} \\div ${c} = ${b} \\div ${c}$`,
        `$${b} \\div ${c} ${op} ${a} \\div ${c}$`,
        `$${a} \\div ${c} = ${c} \\div ${a}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 나눗셈의 몫의 크기를 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\div ${c} = \\frac{${a}}{${c}}$, $${b} \\div ${c} = \\frac{${b}}{${c}}$이고 $\\frac{${a}}{${c}} ${op} \\frac{${b}}{${c}}$이므로 $${a} \\div ${c} ${op} ${b} \\div ${c}$이다.`
      };
    }
  });

  // 묶음 7 (번호 12) - 3단계: (자연수) ÷ (자연수) 문장제 (대분수 몫)
  T.push({
    id: 'w60207',
    name: '똑같이 나누어 담는 문장제 ((자연수) ÷ (자연수))',
    pages: [12],
    level: 3,
    gen(R) {
      const items = [
        { name: '주스', unit: '\\text{L}', container: '병', countUnit: '병' },
        { name: '식혜', unit: '\\text{L}', container: '통', countUnit: '통' },
        { name: '우유', unit: '\\text{L}', container: '병', countUnit: '병' },
        { name: '매실차', unit: '\\text{L}', container: '컵', countUnit: '컵' },
        { name: '설탕', unit: '\\text{kg}', container: '봉지', countUnit: '봉지' },
        { name: '밀가루', unit: '\\text{kg}', container: '봉지', countUnit: '봉지' },
        { name: '쌀', unit: '\\text{kg}', container: '자루', countUnit: '자루' }
      ];
      const item = R.pick(items);
      const b = R.int(3, 11);
      const q = R.int(1, 3);
      let r = R.int(1, b - 1);
      while (H.gcd(r, b) !== 1) {
        r = R.int(1, b - 1);
      }
      const a = q * b + r;

      const correct = `$${q}\\frac{${r}}{${b}}\\text{ }${item.unit}$`;
      const wrongs = [
        `$${q}\\frac{${b - r}}{${b}}\\text{ }${item.unit}$`,
        `$\\frac{${b}}{${a}}\\text{ }${item.unit}$`,
        `$${q + 1}\\frac{${r}}{${b}}\\text{ }${item.unit}$`,
        `$${q}\\frac{1}{${b}}\\text{ }${item.unit}$`,
        `$\\frac{${r}}{${b}}\\text{ }${item.unit}$`,
        `$${q}\\frac{${r}}{${a}}\\text{ }${item.unit}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${item.name} $${a}\\text{ }${item.unit}$를 $${b}$${item.countUnit}에 똑같이 나누어 담았습니다. 한 ${item.container}에 담은 ${item.name}${H.josa(item.name, '은는')} 몇 $${item.unit}$인지 분수로 나타낸 것을 고르세요.`,
        choices,
        answer,
        solution: `(한 ${item.container}에 담은 ${item.name}의 양) $= ${a} \\div ${b} = \\frac{${a}}{${b}} = ${q}\\frac{${r}}{${b}}\ (\\text{${item.unit.replace('\\text{', '').replace('}', '')}})$이다.`
      };
    }
  });

  // 묶음 8 (번호 13, 14) - 3단계: 정다각형을 등분한 색칠된 부분의 넓이 구하기
  T.push({
    id: 'w60208',
    name: '정다각형을 등분하여 색칠한 부분의 넓이 구하기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const polyList = [
        { sides: 5, name: '정오각형' },
        { sides: 6, name: '정육각형' },
        { sides: 8, name: '정팔각형' }
      ];
      const poly = R.pick(polyList);
      const b = poly.sides;
      const q = R.int(2, 6);
      let r = R.int(1, b - 1);
      while (H.gcd(r, b) !== 1) {
        r = R.int(1, b - 1);
      }
      const a = q * b + r;
      const shadeIdx = R.int(0, b - 1);
      const color = R.pick(['노랑', '파랑', '초록', '분홍', '보라', '주황']);

      const figure = {
        tool: 'drawFracDivGeoE200H',
        input: {
          mode: 'regPolySplit',
          sides: b,
          shaded: [shadeIdx],
          color
        }
      };

      const correct = `$${q}\\frac{${r}}{${b}}\\text{ m}^2$`;
      const wrongs = [];
      for (let dq = -1; dq <= 1; dq++) {
        for (let nr = 1; nr < b; nr++) {
          if (q + dq >= 1 && (dq !== 0 || nr !== r)) {
            wrongs.push(`$${q + dq}\\frac{${nr}}{${b}}\\text{ m}^2$`);
          }
        }
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림과 같이 넓이가 $${a}\\text{ m}^2$인 ${poly.name}을 $${b}$등분하였습니다. 색칠된 부분의 넓이는 몇 $\\text{m}^2$인지 고르세요.`,
        figure,
        choices,
        answer,
        solution: `(색칠된 부분의 넓이) $= ${a} \\div ${b} = \\frac{${a}}{${b}} = ${q}\\frac{${r}}{${b}}\ (\\text{m}^2)$이다.`
      };
    }
  });

  // 묶음 9 (번호 15, 16) - 3단계: 수직선을 보고 (분수) ÷ (자연수)의 몫 구하기
  T.push({
    id: 'w60209',
    name: '수직선을 보고 (진분수) ÷ (자연수) 계산하기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      let den, div, q, num;
      do {
        div = R.int(2, 4);
        q = R.int(2, 4);
        num = div * q;
        den = R.int(num + 1, 17);
      } while (H.gcd(num, den) !== 1 || H.gcd(q, den) !== 1);

      const figure = {
        tool: 'drawDivVisualE197H',
        input: {
          mode: 'numberLineDiv',
          num,
          den,
          div,
          showQuotient: false,
          eq: `F(${num},${den}) ÷ ${div} = [㉠]`
        }
      };

      const correct = `$\\frac{${q}}{${den}}$`;
      const wrongs = [
        `$\\frac{${num}}{${den}}$`,
        `$\\frac{${q + 1}}{${den}}$`,
        `$\\frac{${q - 1}}{${den}}$`,
        `$\\frac{1}{${den}}$`,
        `$\\frac{${q}}{${den + 1}}$`,
        `$\\frac{${div}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `수직선을 보고 $\\frac{${num}}{${den}} \\div ${div}$의 몫을 구하려고 합니다. ㉠에 알맞은 분수를 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}}$은 $\\frac{1}{${den}}$이 $${num}$개인 수이므로 똑같이 $${div}$${H.josa(div, '으로')} 나누면 $\\frac{1}{${den}}$이 $${num} \\div ${div} = ${q}$(개)인 $\\frac{${q}}{${den}}$이다.`
      };
    }
  });

  // 묶음 10 (번호 17, 18, 19, 20) - 3단계: 사각형 모형을 보고 (진분수) ÷ (자연수)를 곱셈으로 나타내어 계산하기
  T.push({
    id: 'w60210',
    name: '사각형 모형을 보고 (진분수) ÷ (자연수)를 분수의 곱셈으로 계산하기',
    pages: [17, 18, 19, 20],
    level: 3,
    gen(R) {
      const den = R.int(3, 7);
      let num = R.int(2, den - 1);
      while (H.gcd(num, den) !== 1) {
        num = R.int(2, den - 1);
      }
      const div = R.int(2, 6);
      const prodDen = den * div;
      const color = R.pick(['분홍', '파랑', '초록', '주황', '보라', '노랑']);

      const subType = R.int(0, 1);
      let eqStr, correct, wrongs, solText;
      if (subType === 0) {
        eqStr = `F(${num},${den}) ÷ ${div} = F(${num},${den}) × F(1,[㉠]) = F([㉡],${prodDen})`;
        correct = `${div}, ${num}`;
        wrongs = [
          `${num}, ${div}`,
          `${den}, ${num}`,
          `${div}, ${div}`,
          `${prodDen}, ${num}`,
          `${div}, ${num + 1}`
        ];
        solText = `$\\frac{${num}}{${den}} \\div ${div} = \\frac{${num}}{${den}} \\times \\frac{1}{${div}} = \\frac{${num}}{${prodDen}}$이므로 ㉠은 $${div}$, ㉡은 $${num}$이다.`;
      } else {
        eqStr = `F(${num},${den}) ÷ ${div} = F(${num},${den}) × F([㉠],[㉡]) = F([㉢],[㉣])`;
        correct = `1, ${div}, ${num}, ${prodDen}`;
        wrongs = [
          `1, ${den}, ${num}, ${prodDen}`,
          `${div}, 1, ${num * div}, ${den}`,
          `1, ${div}, ${div}, ${prodDen}`,
          `1, ${num}, ${div}, ${prodDen}`,
          `1, ${div}, ${num}, ${den + div}`
        ];
        solText = `$\\frac{${num}}{${den}} \\div ${div} = \\frac{${num}}{${den}} \\times \\frac{1}{${div}} = \\frac{${num}}{${prodDen}}$이므로 ㉠은 $1$, ㉡은 $${div}$, ㉢은 $${num}$, ㉣은 $${prodDen}$이다.`;
      }

      const figure = {
        tool: 'drawFracDivModelE203H',
        input: {
          mode: 'gridMul',
          num,
          den,
          div,
          color,
          eq: eqStr
        }
      };

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: subType === 0
          ? '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.'
          : '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: solText
      };
    }
  });

  // 묶음 11 (번호 21, 22, 23, 24, 25, 26, 27) - 2단계: (진분수) ÷ (자연수) 계산하기 (약분 없는 경우)
  T.push({
    id: 'w60211',
    name: '(진분수) ÷ (자연수)의 몫 구하기',
    pages: [21, 22, 23, 24, 25, 26, 27],
    level: 2,
    gen(R) {
      let den, num, div;
      do {
        den = R.int(5, 21);
        num = R.int(2, Math.min(11, den - 1));
        div = R.int(2, 7);
      } while (H.gcd(num, den) !== 1 || H.gcd(num, div) !== 1);

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`F(${num},${den}) ÷ ${div}`],
          boxed: true,
          align: 'center'
        }
      };

      const ansDen = den * div;
      const correct = `$\\frac{${num}}{${ansDen}}$`;
      const wrongs = [
        `$\\frac{${num * div}}{${den}}$`,
        `$\\frac{${div}}{${ansDen}}$`,
        `$\\frac{${num}}{${den + div}}$`,
        `$\\frac{${num + div}}{${ansDen}}$`,
        `$\\frac{1}{${ansDen}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}} \\div ${div} = \\frac{${num}}{${den}} \\times \\frac{1}{${div}} = \\frac{${num}}{${ansDen}}$이다.`
      };
    }
  });

  // 묶음 12 (번호 28, 29) - 3단계: (진분수) ÷ (자연수)의 몫을 기약분수로 나타내기 (약분 있는 경우)
  T.push({
    id: 'w60212',
    name: '(진분수) ÷ (자연수)의 몫을 기약분수로 나타내기',
    pages: [28, 29],
    level: 3,
    gen(R) {
      let den, num, div, g;
      do {
        g = R.int(2, 5);
        const k = R.int(1, 4);
        const m = R.int(1, 3);
        num = g * k;
        div = g * m;
        den = R.int(num + 1, 20);
      } while (H.gcd(num, den) !== 1);

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`F(${num},${den}) ÷ ${div}`],
          boxed: true,
          align: 'center'
        }
      };

      const gAll = H.gcd(num, den * div);
      const ansNum = num / gAll;
      const ansDen = (den * div) / gAll;

      const correct = `$\\frac{${ansNum}}{${ansDen}}$`;
      const wrongs = [
        `$\\frac{${ansNum + 1}}{${ansDen}}$`,
        `$\\frac{${ansNum}}{${ansDen + den}}$`,
        `$\\frac{${ansNum}}{${den}}$`,
        `$\\frac{${div / g}}{${ansDen}}$`,
        `$\\frac{${ansDen}}{${ansNum}}$`,
        `$\\frac{${ansNum + 2}}{${ansDen}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 기약분수로 나타낸 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}} \\div ${div} = \\frac{${num}}{${den}} \\times \\frac{1}{${div}} = \\frac{${ansNum}}{${ansDen}}$이다.`
      };
    }
  });

  // 묶음 13 (번호 30, 31) - 4단계: (진분수) ÷ (자연수)의 몫의 크기 비교하기
  T.push({
    id: 'w60213',
    name: '(진분수) ÷ (자연수)의 몫의 크기 비교하기',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const den = R.int(7, 19);
      let n1, c1, n2, c2;
      do {
        c1 = R.int(2, 7);
        c2 = R.int(2, 7);
        n1 = R.int(2, den - 1);
        n2 = R.int(2, den - 1);
      } while (
        c1 === c2 ||
        n1 * c2 === n2 * c1 ||
        H.gcd(n1, den) !== 1 ||
        H.gcd(n2, den) !== 1
      );

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`F(${n1},${den}) ÷ ${c1} (O) F(${n2},${den}) ÷ ${c2}`],
          boxed: true,
          align: 'center'
        }
      };

      const v1 = n1 * c2;
      const v2 = n2 * c1;
      const op = v1 > v2 ? '>' : '<';
      const wrongOp = v1 > v2 ? '<' : '>';

      const g1 = H.gcd(n1, den * c1);
      const g2 = H.gcd(n2, den * c2);
      const r1 = `\\frac{${n1 / g1}}{${(den * c1) / g1}}`;
      const r2 = `\\frac{${n2 / g2}}{${(den * c2) / g2}}`;

      const correct = `$\\frac{${n1}}{${den}} \\div ${c1} ${op} \\frac{${n2}}{${den}} \\div ${c2}$`;
      const wrongs = [
        `$\\frac{${n1}}{${den}} \\div ${c1} ${wrongOp} \\frac{${n2}}{${den}} \\div ${c2}$`,
        `$\\frac{${n1}}{${den}} \\div ${c1} = \\frac{${n2}}{${den}} \\div ${c2}$`,
        `$\\frac{${n2}}{${den}} \\div ${c2} ${op} \\frac{${n1}}{${den}} \\div ${c1}$`,
        `$\\frac{${n1}}{${den}} \\div ${c1} = \\frac{${n1}}{${den}} \\div ${c2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫의 크기를 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$\\frac{${n1}}{${den}} \\div ${c1} = ${r1}$, $\\frac{${n2}}{${den}} \\div ${c2} = ${r2}$이므로 두 몫의 크기를 비교하면 $\\frac{${n1}}{${den}} \\div ${c1} ${op} \\frac{${n2}}{${den}} \\div ${c2}$이다.`
      };
    }
  });

  // 묶음 14 (번호 32, 33) - 4단계: 끈으로 정다각형을 만들었을 때 한 변의 길이 구하기
  T.push({
    id: 'w60214',
    name: '끈으로 만든 정다각형의 한 변의 길이 구하기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const shapes = [
        { sides: 3, name: '정삼각형' },
        { sides: 4, name: '정사각형' },
        { sides: 5, name: '정오각형' },
        { sides: 6, name: '정육각형' },
        { sides: 8, name: '정팔각형' }
      ];
      const shape = R.pick(shapes);
      const sides = shape.sides;
      let den = R.int(3, 15);
      let num = R.int(2, den - 1);
      while (H.gcd(num, den) !== 1) {
        num = R.int(2, den - 1);
      }
      const material = R.pick(['끈', '철사', '리본', '색 테이프']);
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '보라']);

      const figure = {
        tool: 'drawFracDivModelE203H',
        input: {
          mode: 'regPoly',
          sides,
          color
        }
      };

      const g = H.gcd(num, den * sides);
      const ansNum = num / g;
      const ansDen = (den * sides) / g;

      const correct = `$\\frac{${ansNum}}{${ansDen}}\\text{ m}$`;
      const wrongs = [
        `$\\frac{${ansNum + 1}}{${ansDen}}\\text{ m}$`,
        `$\\frac{${num}}{${den}}\\text{ m}$`,
        `$\\frac{1}{${ansDen}}\\text{ m}$`,
        `$\\frac{${ansNum}}{${ansDen + sides}}\\text{ m}$`,
        `$\\frac{${ansDen}}{${ansNum}}\\text{ m}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${material} $\\frac{${num}}{${den}}\\text{ m}$를 모두 사용하여 다음과 같은 ${shape.name}을 만들었습니다. 이 ${shape.name}의 한 변의 길이는 몇 $\\text{m}$인지 고르세요.`,
        figure,
        choices,
        answer,
        solution: `${shape.name}은 $${sides}$변의 길이가 모두 같으므로 (한 변의 길이) $= \\frac{${num}}{${den}} \\div ${sides} = \\frac{${num}}{${den}} \\times \\frac{1}{${sides}} = \\frac{${ansNum}}{${ansDen}}\ (\\text{m})$이다.`
      };
    }
  });

  // 묶음 15, 16 (번호 34, 35, 36, 37) - 4단계 & 3단계 분리
  // 번호 34, 35: 4단계 - (대분수) ÷ (자연수)를 가분수로 바꾸어 계산하는 과정 (4단계)
  T.push({
    id: 'w60215',
    name: '(대분수) ÷ (자연수)를 가분수로 바꾸어 계산하기 (4단계)',
    pages: [34, 35],
    level: 4,
    gen(R) {
      const den = R.int(2, 9);
      const w = R.int(1, 3);
      let num = R.int(1, den - 1);
      while (H.gcd(num, den) !== 1) {
        num = R.int(1, den - 1);
      }
      const impNum = w * den + num;
      const div = R.int(2, 6);
      const prodDen = den * div;

      const figure = {
        tool: 'drawFracDivEqE203H',
        input: {
          mode: 'steps',
          lines: [
            `M(${w},${num},${den}) ÷ ${div} = F([㉠],${den}) × F(1,[㉡]) = F([㉢],[㉣])`
          ],
          boxed: true
        }
      };

      const correct = `${impNum}, ${div}, ${impNum}, ${prodDen}`;
      const wrongs = [
        `${num}, ${div}, ${num}, ${prodDen}`,
        `${impNum}, ${den}, ${impNum}, ${den * den}`,
        `${impNum}, ${div}, ${impNum * div}, ${prodDen}`,
        `${w + num}, ${div}, ${w + num}, ${prodDen}`,
        `${impNum}, ${div}, ${div}, ${prodDen}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하는 과정입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w}\\frac{${num}}{${den}} \\div ${div} = \\frac{${impNum}}{${den}} \\times \\frac{1}{${div}} = \\frac{${impNum}}{${prodDen}}$이므로 ㉠은 $${impNum}$, ㉡은 $${div}$, ㉢은 $${impNum}$, ㉣은 $${prodDen}$이다.`
      };
    }
  });

  // 묶음 16 (번호 36, 37) - 3단계: (대분수) ÷ (자연수) 계산 과정에서 빈칸 채우기
  T.push({
    id: 'w60216',
    name: '(대분수) ÷ (자연수)의 계산 과정 빈칸 채우기 (3단계)',
    pages: [36, 37],
    level: 3,
    gen(R) {
      const den = R.int(3, 9);
      const w = R.int(1, 3);
      let num = R.int(1, den - 1);
      while (H.gcd(num, den) !== 1) {
        num = R.int(1, den - 1);
      }
      const impNum = w * den + num;
      let div = R.int(2, 7);
      while (H.gcd(impNum, div) !== 1) {
        div = R.int(2, 7);
      }
      const prodDen = den * div;

      const figure = {
        tool: 'drawFracDivEqE203H',
        input: {
          mode: 'steps',
          lines: [
            `M(${w},${num},${den}) ÷ ${div} = F([㉠],${den}) × F(1,[㉡]) = F([㉢],[㉣])`
          ],
          boxed: true
        }
      };

      const correct = `${impNum}, ${div}, ${impNum}, ${prodDen}`;
      const wrongs = [
        `${num}, ${div}, ${num}, ${prodDen}`,
        `${impNum}, ${den}, ${impNum}, ${prodDen}`,
        `${impNum}, ${div}, ${impNum}, ${den + div}`,
        `${w * num + den}, ${div}, ${w * num + den}, ${prodDen}`,
        `${impNum}, ${div}, ${div}, ${prodDen}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하는 과정입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w}\\frac{${num}}{${den}} \\div ${div} = \\frac{${impNum}}{${den}} \\times \\frac{1}{${div}} = \\frac{${impNum}}{${prodDen}}$이므로 ㉠은 $${impNum}$, ㉡은 $${div}$, ㉢은 $${impNum}$, ㉣은 $${prodDen}$이다.`
      };
    }
  });

  // 묶음 17 (번호 38, 39, 40, 41, 42) - 3단계: (대분수) ÷ (자연수)의 몫을 기약분수로 나타내기
  T.push({
    id: 'w60217',
    name: '(대분수) ÷ (자연수)의 몫을 기약분수로 나타내기',
    pages: [38, 39, 40, 41, 42],
    level: 3,
    gen(R) {
      let den, w, num, impNum, div, ansNum, ansDen;
      do {
        den = R.int(3, 12);
        w = R.int(1, 5);
        num = R.int(1, den - 1);
        impNum = w * den + num;
        div = R.int(2, 9);
        const g = H.gcd(impNum, den * div);
        ansNum = impNum / g;
        ansDen = (den * div) / g;
      } while (H.gcd(num, den) !== 1 || ansNum >= ansDen);

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`M(${w},${num},${den}) ÷ ${div}`],
          boxed: true,
          align: 'center'
        }
      };

      const correct = `$\\frac{${ansNum}}{${ansDen}}$`;
      const wrongs = [
        `$\\frac{${ansNum + 1}}{${ansDen}}$`,
        `$\\frac{${ansNum}}{${ansDen + 1}}$`,
        `$\\frac{${num}}{${den * div}}$`,
        `$\\frac{${ansDen}}{${ansNum}}$`,
        `$\\frac{${ansNum + 2}}{${ansDen}}$`,
        `$\\frac{${w}}{${ansDen}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 기약분수로 나타낸 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w}\\frac{${num}}{${den}} \\div ${div} = \\frac{${impNum}}{${den}} \\times \\frac{1}{${div}} = \\frac{${ansNum}}{${ansDen}}$이다.`
      };
    }
  });

  // 묶음 18 (번호 43, 44) - 4단계: 나눗셈의 몫(계산 결과)이 다른 하나 찾기
  T.push({
    id: 'w60218',
    name: '(대분수) ÷ (자연수) 중 계산 결과가 다른 하나 찾기',
    pages: [43, 44],
    level: 4,
    gen(R) {
      const targetSpecs = [
        { p: 3, q: 8, pool: [[1, 2, 4], [2, 4, 8], [1, 4, 3], [3, 4, 10], [3, 8, 9], [1, 8, 5]] },
        { p: 2, q: 3, pool: [[1, 3, 2], [2, 3, 4], [4, 3, 7], [5, 3, 8], [1, 9, 2], [2, 6, 4]] },
        { p: 2, q: 5, pool: [[1, 5, 3], [2, 5, 6], [3, 5, 9], [1, 5, 4], [2, 5, 7], [4, 5, 11]] },
        { p: 3, q: 4, pool: [[1, 2, 2], [1, 4, 3], [3, 4, 5], [2, 4, 3], [3, 2, 5], [1, 4, 5]] }
      ];
      const spec = R.pick(targetSpecs);
      const { p, q } = spec;

      // 식 생성: impNum / (den * div) == p / q  (단, impNum > den)
      const validExprs = [];
      for (let k = 1; k <= 18; k++) {
        const impNum = p * k;
        const denDiv = q * k;
        for (let den = 2; den <= 12; den++) {
          if (denDiv % den === 0 && impNum > den && impNum % den !== 0) {
            const div = denDiv / den;
            if (div >= 2 && div <= 16) {
              const w = Math.floor(impNum / den);
              const r = impNum % den;
              if (H.gcd(r, den) === 1) {
                validExprs.push({ w, r, den, div, tex: `$${w}\\frac{${r}}{${den}} \\div ${div}$` });
              }
            }
          }
        }
      }

      const picked4 = R.sample(validExprs, 4);

      // 오답(결과가 다른 식) 1개 생성
      let oddExpr, oddW, oddR, oddDen, oddDiv, oddAnsNum, oddAnsDen;
      do {
        oddDen = R.pick([3, 4, 5, 6, 8, 9]);
        oddW = R.int(1, 7);
        oddR = R.int(1, oddDen - 1);
        oddDiv = R.int(2, 14);
        const imp = oddW * oddDen + oddR;
        const g = H.gcd(imp, oddDen * oddDiv);
        oddAnsNum = imp / g;
        oddAnsDen = (oddDen * oddDiv) / g;
      } while (
        H.gcd(oddR, oddDen) !== 1 ||
        (oddAnsNum === p && oddAnsDen === q) ||
        oddAnsNum >= oddAnsDen
      );
      oddExpr = `$${oddW}\\frac{${oddR}}{${oddDen}} \\div ${oddDiv}$`;

      const { choices, answer } = H.choices(
        R,
        oddExpr,
        picked4.map(x => x.tex)
      );

      return {
        question: '다음 중 계산 결과가 다른 하나를 고르세요.',
        choices,
        answer,
        solution: `$${oddW}\\frac{${oddR}}{${oddDen}} \\div ${oddDiv} = \\frac{${oddAnsNum}}{${oddAnsDen}}$이고, 나머지 네 나눗셈의 몫은 모두 $\\frac{${p}}{${q}}$이다.`
      };
    }
  });

  // 묶음 19 (번호 45, 46) - 4단계: 다인분 요리 재료 표를 보고 1인분에 필요한 재료의 양 구하기
  T.push({
    id: 'w60219',
    name: '요리 재료 표를 보고 1인분에 필요한 재료의 양 구하기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const foods = [
        { dish: '멸치주먹밥', ing1: '멸치', ing2: '참기름', unit2: '큰술', ing3: '김 가루', unit3: '컵' },
        { dish: '참치김치볶음밥', ing1: '참치', ing2: '신김치', unit2: '컵', ing3: '대파', unit3: '컵' },
        { dish: '야채볶음밥', ing1: '당근', ing2: '간장', unit2: '큰술', ing3: '완두콩', unit3: '컵' },
        { dish: '새우볶음밥', ing1: '새우', ing2: '굴소스', unit2: '큰술', ing3: '쪽파', unit3: '컵' },
        { dish: '소고기주먹밥', ing1: '소고기', ing2: '참기름', unit2: '큰술', ing3: '깨', unit3: '컵' }
      ];
      const food = R.pick(foods);
      const n = R.int(3, 7); // n인분
      const gPerOne = R.pick([20, 25, 30, 40, 50, 60, 70, 80]);
      const totalG = gPerOne * n;

      // 대분수 재료: w와 r/d (n과 서로소이거나 약분되는 값)
      const d2 = R.pick([2, 3, 4]);
      const w2 = R.int(1, n - 1);
      const r2 = 1;
      const imp2 = w2 * d2 + r2;
      const g2 = H.gcd(imp2, d2 * n);
      const ans2Num = imp2 / g2;
      const ans2Den = (d2 * n) / g2;

      // 자연수 재료 (n보다 작은 자연수)
      let c3 = R.int(1, n - 1);
      while (H.gcd(c3, n) !== 1) {
        c3 = R.int(1, n - 1);
      }

      const figure = {
        tool: 'drawFracDivDiagE200H',
        input: {
          mode: 'table',
          headers: ['재료', `${n}인분`, '1인분'],
          rows: [
            ['밥', `${n}공기`, '1공기'],
            [food.ing1, `${totalG} g`, '㉠ g'],
            [food.ing2, `M(${w2},${r2},${d2}) ${food.unit2}`, `㉡ ${food.unit2}`],
            [food.ing3, `${c3} ${food.unit3}`, `㉢ ${food.unit3}`]
          ],
          firstColShade: true,
          headerColor: R.pick(['파랑', '초록', '노랑', '분홍'])
        }
      };

      const correct = `$${gPerOne}$, $\\frac{${ans2Num}}{${ans2Den}}$, $\\frac{${c3}}{${n}}$`;
      const wrongs = [
        `$${gPerOne}$, $\\frac{${ans2Den}}{${ans2Num}}$, $\\frac{${c3}}{${n}}$`,
        `$${gPerOne + 10}$, $\\frac{${ans2Num}}{${ans2Den}}$, $\\frac{${c3}}{${n}}$`,
        `$${gPerOne}$, $\\frac{${w2}}{${d2 * n}}$, $\\frac{${c3}}{${n}}$`,
        `$${gPerOne}$, $\\frac{${ans2Num}}{${ans2Den}}$, $\\frac{1}{${d2 * n}}$`,
        `$${totalG}$, $\\frac{${ans2Num}}{${ans2Den}}$, $\\frac{${c3}}{${n}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${food.dish} $${n}$인분을 만드는 데 필요한 재료를 나타낸 표입니다. $${1}$인분을 만드는 데 필요한 재료의 양 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$1$인분을 만드는 데 필요한 양은 $${n}$인분의 양을 $${n}$${H.josa(n, '으로')} 나누어 구한다. ㉠: $${totalG} \\div ${n} = ${gPerOne}$, ㉡: $${w2}\\frac{${r2}}{${d2}} \\div ${n} = \\frac{${ans2Num}}{${ans2Den}}$, ㉢: $${c3} \\div ${n} = \\frac{${c3}}{${n}}$이다.`
      };
    }
  });

  // 묶음 21 (번호 49, 50) - 2단계: (자연수) ÷ (자연수)의 몫을 가분수로 나타내기
  T.push({
    id: 'w60220',
    name: '(자연수) ÷ (자연수)의 몫을 가분수로 나타내기',
    pages: [49, 50],
    level: 2,
    gen(R) {
      let a, b;
      do {
        b = R.int(2, 13);
        a = R.int(b + 1, 29);
      } while (H.gcd(a, b) !== 1);

      const figure = {
        tool: 'drawFracBoxE181H',
        input: {
          lines: [`${a} ÷ ${b}`],
          boxed: true,
          align: 'center'
        }
      };

      const correct = `$\\frac{${a}}{${b}}$`;
      const wrongs = [
        `$\\frac{${b}}{${a}}$`,
        `$\\frac{${a + 1}}{${b}}$`,
        `$\\frac{${a - 1}}{${b}}$`,
        `$\\frac{${a}}{${b + 1}}$`,
        `$\\frac{${a - b}}{${b}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 가분수로 나타낸 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\div ${b}$의 몫을 가분수로 나타내면 $\\frac{${a}}{${b}}$이다.`
      };
    }
  });

  return {
    unit: 'w602',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w602',e)}}
