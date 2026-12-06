// ---- w532
if(!CALLS['w532']){CALLS['w532']=1;try{
REGISTER((function (H) {
  const T = [];
  const dStr = (n, d = 10) => {
    const s = (n / d).toFixed(d === 100 ? 2 : 1);
    return s.replace(/\.?0+$/, '');
  };

  // 묶음 1 (번호 1, 2) - 2단계: 수직선을 보고 동수누가와 소수의 곱셈 알기
  T.push({
    id: 'w53201',
    name: '수직선을 보고 (소수)×(자연수) 알아보기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const pairs = [
        [2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [2, 8], [2, 9],
        [3, 2], [3, 3], [3, 4], [3, 5], [3, 6], [3, 7], [3, 8], [3, 9],
        [4, 2], [4, 3], [4, 4], [4, 5], [4, 6], [4, 7],
        [5, 2], [5, 3], [5, 4], [5, 5], [5, 6],
        [6, 2], [6, 3], [6, 4], [6, 5],
        [7, 2], [7, 3], [7, 4],
        [8, 2], [8, 3],
        [9, 2], [9, 3]
      ];
      const [u, jumps] = R.pick(pairs.filter(x => x[1] <= 5));
      const showArc = R.pick([true, false]);
      const step = u / 10;
      const prod = u * jumps;
      const ans2 = dStr(prod, 10);
      const max = Math.max(2, Math.ceil(prod / 10));
      const fig = {
        tool: 'drawDecLineE188H',
        input: {
          mode: 'jumpEq',
          max,
          step,
          jumps,
          majorStep: 1,
          eqBlanks: ['㉠', '㉡']
        }
      };
      if (showArc) fig.input.arcLabel = String(step);
      const correct = `$${jumps}$, $${ans2}$`;
      const wrongs = [
        `$${jumps}$, $${dStr(prod + u, 10)}$`,
        `$${jumps}$, $${prod}$`,
        `$${jumps + 1}$, $${ans2}$`,
        `$${jumps + 1}$, $${dStr(prod + u, 10)}$`,
        `$${Math.max(1, jumps - 1)}$, $${dStr(Math.max(1, prod - u), 10)}$`,
        `$${jumps}$, $${dStr(prod + 10, 10)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${step}$씩 $${jumps}$번 뛰어 세었으므로 $${step} \\times ${jumps} = ${ans2}$이다. 따라서 ㉠은 $${jumps}$, ㉡은 $${ans2}$이다.`
      };
    }
  });

  // 묶음 2, 19 (번호 3, 4, 43, 44) - 3단계: 분수의 곱셈으로 고쳐서 계산하기 (4칸 빈칸)
  T.push({
    id: 'w53202',
    name: '분수의 곱셈으로 고쳐서 계산하기 (4단계)',
    pages: [3, 4, 43, 44],
    level: 3,
    gen(R) {
      const den = R.pick([10, 100]);
      let num, b;
      if (den === 10) {
        num = R.int(11, 49);
        if (num % 10 === 0) num += 1;
        b = R.int(2, 9);
      } else {
        num = R.int(102, 349);
        if (num % 10 === 0) num += 2;
        b = R.int(2, 7);
      }
      if ((num * b) % 10 === 0) {
        b = b === 5 ? 3 : (b % 2 === 0 ? b + 1 : b);
        if ((num * b) % 10 === 0) num += 1;
      }
      const aStr = dStr(num, den);
      const prod = num * b;
      const resStr = dStr(prod, den);
      const fig = {
        tool: 'drawDecCalcE188H',
        input: {
          mode: 'fracEq',
          a: aStr,
          b,
          den,
          steps: 2,
          blanks: ['㉠', '㉡', '㉢', '㉣']
        }
      };
      const correct = `$${num}$, $${num}$, $${prod}$, $${resStr}$`;
      const wrongs = [
        `$${num}$, $${num}$, $${prod}$, $${dStr(prod, den === 10 ? 100 : 10)}$`,
        `$${num}$, $${b}$, $${prod}$, $${resStr}$`,
        `$${num}$, $${num}$, $${prod + b}$, $${dStr(prod + b, den)}$`,
        `$${num + 1}$, $${num + 1}$, $${(num + 1) * b}$, $${dStr((num + 1) * b, den)}$`,
        `$${num}$, $${num}$, $${prod}$, $${prod}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr} = \\frac{${num}}{${den}}$이므로 $${aStr} \\times ${b} = \\frac{${num}}{${den}} \\times ${b} = \\frac{${num} \\times ${b}}{${den}} = \\frac{${prod}}{${den}} = ${resStr}$이다.`
      };
    }
  });

  // 묶음 3, 13 (번호 5, 29, 30) - 3단계: 자연수의 곱셈을 이용하여 소수의 곱셈하기 (세로 화살표)
  T.push({
    id: 'w53203',
    name: '자연수의 곱셈을 이용하여 소수의 곱셈하기 (세로 화살표)',
    pages: [5, 29, 30],
    level: 3,
    gen(R) {
      const den = R.pick([10, 100]);
      let intA, b;
      if (den === 10) {
        intA = R.int(6, 98);
        if (intA % 10 === 0) intA += 3;
        b = R.int(2, 9);
      } else {
        intA = R.int(112, 489);
        if (intA % 10 === 0) intA += 3;
        b = R.int(2, 8);
      }
      if ((intA * b) % 10 === 0) intA += 1;
      const decA = dStr(intA, den);
      const intProd = intA * b;
      const decProd = dStr(intProd, den);

      const fig = {
        tool: 'drawDecCalcE188H',
        input: {
          mode: 'scaleDown',
          a: String(intA),
          decA,
          b: String(b),
          den,
          b1: '㉠',
          b2: '㉡'
        }
      };
      const correct = `$${intProd}$, $${decProd}$`;
      const wrongs = [
        `$${intProd}$, $${dStr(intProd, den === 10 ? 100 : 10)}$`,
        `$${intProd + b}$, $${dStr(intProd + b, den)}$`,
        `$${intProd - b}$, $${dStr(intProd - b, den)}$`,
        `$${intProd}$, $${intProd}$`,
        `$${intProd + 10}$, $${dStr(intProd + 10, den)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${intA} \\times ${b} = ${intProd}$이고, 곱해지는 수가 $\\frac{1}{${den}}$배가 되면 계산 결과도 $\\frac{1}{${den}}$배가 되므로 $${decA} \\times ${b} = ${decProd}$이다.`
      };
    }
  });

  // 묶음 3 (번호 6) - 3단계: 자연수의 곱셈을 이용하여 소수의 곱셈하기 (가로 화살표)
  T.push({
    id: 'w53204',
    name: '자연수의 곱셈을 이용하여 소수의 곱셈하기 (가로 화살표)',
    pages: [6],
    level: 3,
    gen(R) {
      const den = R.pick([10, 100]);
      let intA = den === 10 ? R.int(23, 198) : R.int(113, 487);
      if (intA % 10 === 0) intA += 4;
      let b = R.int(2, 9);
      if ((intA * b) % 10 === 0) intA += 1;
      const decA = dStr(intA, den);
      const intProd = intA * b;
      const decProd = dStr(intProd, den);

      const fig = {
        tool: 'drawDecCalcE188H',
        input: {
          mode: 'arrowPair',
          natA: String(intA),
          decA,
          b: String(b),
          b1: '㉠',
          b2: '㉡'
        }
      };
      const correct = `$${intProd}$, $${decProd}$`;
      const wrongs = [
        `$${intProd}$, $${dStr(intProd, den === 10 ? 100 : 10)}$`,
        `$${intProd + b}$, $${dStr(intProd + b, den)}$`,
        `$${intProd - b}$, $${dStr(intProd - b, den)}$`,
        `$${intProd}$, $${intProd}$`,
        `$${intProd + 10}$, $${dStr(intProd + 10, den)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${intA} \\times ${b} = ${intProd}$이므로 $${decA} \\times ${b} = ${decProd}$이다.`
      };
    }
  });

  // 묶음 4, 5, 23 (번호 7, 8, 9, 10, 11, 48) - 2단계: (소수 한 자리 수)×(한 자리 자연수) 세로셈
  T.push({
    id: 'w53205',
    name: '(소수 한 자리 수)×(한 자리 자연수) 세로셈 (2단계)',
    pages: [7, 8, 9, 10, 11, 48],
    level: 2,
    gen(R) {
      let num = R.int(3, 98);
      if (num % 10 === 0) num += 3;
      let b = R.int(2, 9);
      if ((num * b) % 10 === 0) {
        if (b === 5) b = 3;
        else num += 1;
      }
      const aStr = dStr(num, 10);
      const ans = Number(dStr(num * b, 10));
      const fig = {
        tool: 'drawDecCalcE188H',
        input: {
          mode: 'vertSingle',
          a: aStr,
          b: String(b)
        }
      };
      return {
        question: '계산을 하세요.',
        figure: fig,
        answer: ans,
        solution: `$${num} \\times ${b} = ${num * b}$이므로 소수점을 찍으면 $${aStr} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 6 (번호 12) - 3단계: (소수)×(한 자리 자연수) 세로셈
  T.push({
    id: 'w53206',
    name: '(소수)×(한 자리 자연수) 세로셈 (3단계)',
    pages: [12],
    level: 3,
    gen(R) {
      const den = R.pick([10, 100]);
      let num = den === 10 ? R.int(12, 97) : R.int(102, 598);
      if (num % 10 === 0) num += 4;
      let b = R.int(2, 9);
      if ((num * b) % 10 === 0) {
        if (b === 5) b = 7;
        else num += 1;
      }
      const aStr = dStr(num, den);
      const ans = Number(dStr(num * b, den));
      const fig = {
        tool: 'drawDecCalcE188H',
        input: {
          mode: 'vertSingle',
          a: aStr,
          b: String(b)
        }
      };
      return {
        question: '계산을 하세요.',
        figure: fig,
        answer: ans,
        solution: `$${num} \\times ${b} = ${num * b}$이므로 소수점을 맞추어 찍으면 $${aStr} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 7, 22 (번호 13, 14, 15, 16, 47) - 3단계: (1보다 작은 소수 한 자리 수)×(두 자리 자연수) 가로셈
  T.push({
    id: 'w53207',
    name: '(1보다 작은 소수 한 자리 수)×(두 자리 자연수) 가로셈',
    pages: [13, 14, 15, 16, 47],
    level: 3,
    gen(R) {
      const u = R.int(2, 9);
      let b = R.int(11, 39);
      if ((u * b) % 10 === 0) b += 1;
      const aStr = dStr(u, 10);
      const ans = Number(dStr(u * b, 10));
      return {
        question: '계산을 하세요.\n$$ ' + aStr + ' \\times ' + b + ' $$'.replace(/\$\$/g, '$'),
        answer: ans,
        solution: `$${u} \\times ${b} = ${u * b}$이므로 $${aStr} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 8 (번호 17) - 2단계: (소수 한 자리 수)×(한 자리 자연수) 가로셈
  T.push({
    id: 'w53208',
    name: '(소수 한 자리 수)×(한 자리 자연수) 가로셈',
    pages: [17],
    level: 2,
    gen(R) {
      let num = R.int(12, 89);
      if (num % 10 === 0) num += 3;
      let b = R.int(2, 9);
      if ((num * b) % 10 === 0) {
        if (b === 5) b = 4;
        else num += 1;
      }
      const aStr = dStr(num, 10);
      const ans = Number(dStr(num * b, 10));
      return {
        question: '계산을 하세요.\n$' + aStr + ' \\times ' + b + '$',
        answer: ans,
        solution: `$${num} \\times ${b} = ${num * b}$이므로 $${aStr} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 9 (번호 18) - 3단계: (소수 두 자리 수)×(한 자리 자연수) 가로셈
  T.push({
    id: 'w53209',
    name: '(소수 두 자리 수)×(한 자리 자연수) 가로셈',
    pages: [18],
    level: 3,
    gen(R) {
      let num = R.int(104, 689);
      if (num % 10 === 0) num += 3;
      let b = R.int(2, 9);
      if ((num * b) % 10 === 0) num += 1;
      const aStr = dStr(num, 100);
      const ans = Number(dStr(num * b, 100));
      return {
        question: '계산을 하세요.\n$' + aStr + ' \\times ' + b + '$',
        answer: ans,
        solution: `$${num} \\times ${b} = ${num * b}$이므로 $${aStr} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 10 (번호 19, 20, 21, 22) - 3단계: 두 곱셈식의 계산 결과 크기 비교하기
  T.push({
    id: 'w53210',
    name: '두 곱셈식의 계산 결과 크기 비교하기',
    pages: [19, 20, 21, 22],
    level: 3,
    gen(R) {
      const mode = R.pick(['unit_2digit', 'dec1_1or2']);
      let a1, b1, a2, b2;
      if (mode === 'unit_2digit') {
        a1 = R.int(2, 9);
        b1 = R.int(12, 29);
        a2 = R.int(2, 9);
        b2 = R.int(12, 29);
        if (a1 === a2 && b1 === b2) b2 += 2;
      } else {
        a1 = R.int(12, 68);
        if (a1 % 10 === 0) a1 += 3;
        b1 = R.int(3, 14);
        a2 = R.int(12, 68);
        if (a2 % 10 === 0) a2 += 4;
        b2 = R.int(3, 14);
        if (a1 === a2 && b1 === b2) b2 += 1;
      }
      const p1 = a1 * b1;
      let p2 = a2 * b2;
      if (p1 === p2) { b2 += 1; p2 = a2 * b2; }
      const s1 = `${dStr(a1, 10)} \\times ${b1}`;
      const s2 = `${dStr(a2, 10)} \\times ${b2}`;
      const figS1 = `${dStr(a1, 10)} × ${b1}`;
      const figS2 = `${dStr(a2, 10)} × ${b2}`;
      const sym = p1 > p2 ? '>' : (p1 < p2 ? '<' : '=');
      const wSyms = ['>', '=', '<'].filter(x => x !== sym);

      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'compare',
          left: figS1,
          right: figS2
        }
      };

      const v1 = dStr(p1, 10);
      const v2 = dStr(p2, 10);
      const correct = `$${s1} ${sym} ${s2}$`;
      const wrongs = [
        `$${s1} ${wSyms[0]} ${s2}$`,
        `$${s1} ${wSyms[1]} ${s2}$`,
        `$${s1} = ${v2}$`,
        `$${s2} = ${v1}$`,
        `$${s1} < ${v1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 식의 계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${s1} = ${v1}$이고 $${s2} = ${v2}$이므로 $${s1} ${sym} ${s2}$이다.`
      };
    }
  });

  // 묶음 11 (번호 23) - 4단계: 정삼각형 그림을 보고 둘레 구하기
  T.push({
    id: 'w53211',
    name: '정삼각형 그림을 보고 둘레 구하기',
    pages: [23],
    level: 4,
    gen(R) {
      let num = R.int(21, 198);
      if (num % 10 === 0) num += 4;
      const sideStr = dStr(num, 10);
      const ans = Number(dStr(num * 3, 10));
      const color = R.pick(['노랑', '초록', '파랑', '분홍', '보라', '주황']);
      const fig = {
        tool: 'drawDecGeoE188H',
        input: {
          mode: 'regTri',
          sideLabel: `${sideStr} cm`,
          color
        }
      };
      return {
        question: '다음 정삼각형의 둘레는 몇 $\\text{cm}$인지 구하세요.',
        figure: fig,
        answer: ans,
        solution: `정삼각형은 세 변의 길이가 모두 같으므로 둘레는 $${sideStr} \\times 3 = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 11, 27 (번호 24, 57, 58) - 4단계: 정다각형의 둘레 구하기
  T.push({
    id: 'w53212',
    name: '정다각형의 둘레 구하기',
    pages: [24, 57, 58],
    level: 4,
    gen(R) {
      const shapes = [
        ['정삼각형', 3],
        ['정사각형', 4],
        ['정오각형', 5],
        ['정육각형', 6],
        ['정칠각형', 7],
        ['정팔각형', 8],
        ['정구각형', 9]
      ];
      const [shapeName, n] = R.pick(shapes);
      const den = R.pick([10, 100]);
      let num = den === 10 ? R.int(12, 165) : R.int(23, 1489);
      if (num % 10 === 0) num += 3;
      const sideStr = dStr(num, den);
      const ans = Number(dStr(num * n, den));
      return {
        question: `한 변의 길이가 $${sideStr}\\text{ cm}$인 ${shapeName}의 둘레는 몇 $\\text{cm}$인지 구하세요.`,
        answer: ans,
        solution: `${shapeName}은 모든 변의 길이가 같고 변이 $${n}$개이므로 둘레는 $${sideStr} \\times ${n} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 12 (번호 25, 27, 28) - 2단계: 분수의 곱셈으로 고쳐서 계산하기 (3칸 빈칸)
  T.push({
    id: 'w53213',
    name: '분수의 곱셈으로 고쳐서 계산하기 (3단계)',
    pages: [25, 27, 28],
    level: 2,
    gen(R) {
      const den = R.pick([10, 100]);
      let num = den === 10 ? R.int(2, 9) : R.int(11, 89);
      if (num % 10 === 0) num += 2;
      let b = R.int(2, 9);
      if ((num * b) % 10 === 0) {
        if (b === 5) b = 4;
        else num += 1;
      }
      const aStr = dStr(num, den);
      const prod = num * b;
      const resStr = dStr(prod, den);
      const fig = {
        tool: 'drawDecCalcE188H',
        input: {
          mode: 'fracEq',
          a: aStr,
          b,
          den,
          steps: 1,
          blanks: ['㉠', '㉡', '㉢']
        }
      };
      const correct = `$${num}$, $${prod}$, $${resStr}$`;
      const wrongs = [
        `$${num}$, $${prod}$, $${dStr(prod, den === 10 ? 100 : 10)}$`,
        `$${num}$, $${prod + b}$, $${dStr(prod + b, den)}$`,
        `$${b}$, $${prod}$, $${resStr}$`,
        `$${num + 1}$, $${(num + 1) * b}$, $${dStr((num + 1) * b, den)}$`,
        `$${num}$, $${prod}$, $${prod}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr} = \\frac{${num}}{${den}}$이므로 $${aStr} \\times ${b} = \\frac{${num}}{${den}} \\times ${b} = \\frac{${prod}}{${den}} = ${resStr}$이다.`
      };
    }
  });

  // 묶음 12 (번호 26) - 2단계: 분수의 곱셈으로 고쳐서 계산하기 (4칸 빈칸, 1보다 작은 소수)
  T.push({
    id: 'w53214',
    name: '1보다 작은 소수를 분수의 곱셈으로 고쳐서 계산하기 (4단계)',
    pages: [26],
    level: 2,
    gen(R) {
      const den = R.pick([10, 100]);
      let num = den === 10 ? R.int(2, 9) : R.int(12, 98);
      if (num % 10 === 0) num += 3;
      let b = R.int(2, 9);
      if ((num * b) % 10 === 0) {
        if (b === 5) b = 3;
        else num += 1;
      }
      const aStr = dStr(num, den);
      const prod = num * b;
      const resStr = dStr(prod, den);
      const fig = {
        tool: 'drawDecCalcE188H',
        input: {
          mode: 'fracEq',
          a: aStr,
          b,
          den,
          steps: 2,
          blanks: ['㉠', '㉡', '㉢', '㉣']
        }
      };
      const correct = `$${num}$, $${num}$, $${prod}$, $${resStr}$`;
      const wrongs = [
        `$${num}$, $${num}$, $${prod}$, $${dStr(prod, den === 10 ? 100 : 10)}$`,
        `$${num}$, $${b}$, $${prod}$, $${resStr}$`,
        `$${num}$, $${num}$, $${prod + b}$, $${dStr(prod + b, den)}$`,
        `$${num + 1}$, $${num + 1}$, $${(num + 1) * b}$, $${dStr((num + 1) * b, den)}$`,
        `$${num}$, $${num}$, $${prod}$, $${prod}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr} = \\frac{${num}}{${den}}$이므로 $${aStr} \\times ${b} = \\frac{${num}}{${den}} \\times ${b} = \\frac{${num} \\times ${b}}{${den}} = \\frac{${prod}}{${den}} = ${resStr}$이다.`
      };
    }
  });

  // 묶음 14 (번호 31, 32, 33, 34) - 2단계: 1단계 연산 흐름 그림 계산하기
  T.push({
    id: 'w53215',
    name: '화살표 그림을 보고 (소수)×(자연수) 계산하기',
    pages: [31, 32, 33, 34],
    level: 2,
    gen(R) {
      const den = R.pick([10, 100]);
      let num = den === 10 ? R.int(3, 9) : R.int(12, 96);
      if (num % 10 === 0) num += 3;
      let b = den === 10 ? R.int(4, 15) : R.int(2, 9);
      if ((num * b) % 10 === 0) b += 1;
      const aStr = dStr(num, den);
      const ans = Number(dStr(num * b, den));
      const color = R.pick(['주황', '보라', '초록', '파랑', '분홍']);
      const fig = {
        tool: 'drawDecDiagramE143H',
        input: {
          mode: 'flow',
          start: aStr,
          op: `× ${b}`,
          blank: '□',
          color
        }
      };
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: fig,
        answer: ans,
        solution: `$${aStr} \\times ${b} = ${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 15, 26 (번호 35, 36, 55, 56) - 3단계: 2단계 연속 곱셈 흐름 계산하기
  T.push({
    id: 'w53216',
    name: '두 번 이어서 곱하기',
    pages: [35, 36, 55, 56],
    level: 3,
    gen(R) {
      let num = R.int(12, 87);
      if (num % 10 === 0) num += 3;
      let m1 = R.int(2, 8);
      if ((num * m1) % 10 === 0) m1 = m1 === 5 ? 3 : m1 + 1;
      let m2 = R.int(2, 9);
      if ((num * m1 * m2) % 10 === 0) m2 = m2 === 5 ? 4 : m2 + 1;
      const aStr = dStr(num, 100);
      const p1 = num * m1;
      const p2 = p1 * m2;
      const s1 = dStr(p1, 100);
      const s2 = dStr(p2, 100);

      const fig = {
        tool: 'drawDecCalcE188H',
        input: {
          mode: 'flow2',
          start: aStr,
          op1: `× ${m1}`,
          op2: `× ${m2}`,
          b1: '㉠',
          b2: '㉡'
        }
      };
      const correct = `$${s1}$, $${s2}$`;
      const wrongs = [
        `$${s1}$, $${dStr(num * m2, 100)}$`,
        `$${dStr(p1, 10)}$, $${dStr(p2, 10)}$`,
        `$${s1}$, $${dStr(p2 + p1, 100)}$`,
        `$${dStr(p1 + num, 100)}$, $${s2}$`,
        `$${s1}$, $${dStr(p2, 10)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $= ${aStr} \\times ${m1} = ${s1}$이고, ㉡ $= ${s1} \\times ${m2} = ${s2}$이다.`
      };
    }
  });

  // 묶음 16 (번호 37, 38) - 4단계: (소수)×(자연수)의 어림셈 설명 중 바른/틀린 것 고르기
  T.push({
    id: 'w53217',
    name: '(소수)×(자연수)의 계산 결과 어림하기 (옳은 설명 찾기)',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const used = new Set();
      const pickPair = () => {
        while (true) {
          const tens = R.int(2, 9);
          const ones = R.pick([1, 2, 8, 9]);
          const num = tens * 10 + ones;
          const b = R.int(3, 9);
          const key = `${num}-${b}`;
          if (!used.has(key)) {
            used.add(key);
            const roundTenth = ones <= 2 ? tens : tens + 1;
            const roundTen = roundTenth * 10;
            return {
              num,
              aStr: dStr(num, 100),
              b,
              rDecStr: dStr(roundTenth, 10),
              rDecProd: dStr(roundTenth * b, 10),
              rIntProd: roundTen * b
            };
          }
        }
      };

      const p1 = pickPair();
      const p2 = pickPair();
      const p3 = pickPair();
      const p4 = pickPair();
      const p5 = pickPair();

      const askCorrect = R.pick([true, false]);
      let correct, wrongs;

      if (askCorrect) {
        const correctType = R.pick([1, 2]);
        if (correctType === 1) {
          correct = `$${p1.aStr} \\times ${p1.b}$${H.josa(p1.b, '은는')} $${p1.rDecStr}$${H.josa(p1.rDecStr, '과와')} $${p1.b}$의 곱으로 어림하면 약 $${p1.rDecProd}$입니다.`;
        } else {
          correct = `$${p1.aStr} \\times ${p1.b}$${H.josa(p1.b, '은는')} $${p1.num}$${H.josa(p1.num, '과와')} $${p1.b}$의 곱이 약 $${p1.rIntProd}$이므로 약 $${p1.rDecProd}$입니다.`;
        }
        wrongs = [
          `$${p2.aStr} \\times ${p2.b}$${H.josa(p2.b, '은는')} $${p2.num}$${H.josa(p2.num, '과와')} $${p2.b}$의 곱이 약 $${p2.rIntProd}$이므로 약 $${p2.rIntProd / 10}$입니다.`,
          `$${p3.aStr} \\times ${p3.b}$${H.josa(p3.b, '은는')} $${p3.rDecStr}$${H.josa(p3.rDecStr, '과와')} $${p3.b}$의 곱으로 어림하면 약 $${p3.rIntProd / 10}$입니다.`,
          `$${p4.aStr} \\times ${p4.b}$${H.josa(p4.b, '은는')} $${p4.num}$${H.josa(p4.num, '과와')} $${p4.b}$의 곱이 약 $${p4.rIntProd}$이므로 약 $${p4.rIntProd}$입니다.`,
          `$${p5.aStr} \\times ${p5.b}$${H.josa(p5.b, '은는')} $${dStr(Number(p5.rDecStr) * 10 + 20, 10)}$${H.josa(dStr(Number(p5.rDecStr) * 10 + 20, 10), '과와')} $${p5.b}$의 곱으로 어림하면 약 $${dStr((Number(p5.rDecStr) * 10 + 20) * p5.b, 10)}$입니다.`
        ];
      } else {
        correct = `$${p1.aStr} \\times ${p1.b}$${H.josa(p1.b, '은는')} $${p1.num}$${H.josa(p1.num, '과와')} $${p1.b}$의 곱이 약 $${p1.rIntProd}$이므로 약 $${p1.rIntProd / 10}$입니다.`;
        wrongs = [
          `$${p2.aStr} \\times ${p2.b}$${H.josa(p2.b, '은는')} $${p2.rDecStr}$${H.josa(p2.rDecStr, '과와')} $${p2.b}$의 곱으로 어림하면 약 $${p2.rDecProd}$입니다.`,
          `$${p3.aStr} \\times ${p3.b}$${H.josa(p3.b, '은는')} $${p3.num}$${H.josa(p3.num, '과와')} $${p3.b}$의 곱이 약 $${p3.rIntProd}$이므로 약 $${p3.rDecProd}$입니다.`,
          `$${p4.aStr} \\times ${p4.b}$${H.josa(p4.b, '은는')} $${p4.rDecStr}$${H.josa(p4.rDecStr, '과와')} $${p4.b}$의 곱으로 어림할 수 있습니다.`,
          `$${p5.aStr} \\times ${p5.b}$${H.josa(p5.b, '은는')} $${p5.num}$${H.josa(p5.num, '과와')} $${p5.b}$의 곱의 $\\frac{1}{100}$배인 약 $${p5.rDecProd}$입니다.`
        ];
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: askCorrect
          ? '소수의 곱셈 결과를 바르게 어림한 것을 고르세요.'
          : '소수의 곱셈 결과를 잘못 어림한 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${p1.aStr}$${H.josa(p1.aStr, '은는')} $${p1.rDecStr}$에 가까우므로 $${p1.aStr} \\times ${p1.b}$${H.josa(p1.b, '은는')} $${p1.rDecStr} \\times ${p1.b} = ${p1.rDecProd}$ 정도로 어림할 수 있다.`
      };
    }
  });

  // 묶음 17 (번호 39, 40) - 4단계: 계산 결과를 잘못 어림한 친구 고르기
  T.push({
    id: 'w53218',
    name: '계산 결과를 잘못 어림한 친구 찾기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const names = R.sample(['유주', '정훈', '규하', '소은', '민수', '지우', '도윤', '서아', '하준', '서연'], 5);
      const wrongIdx = R.int(0, 4);
      const used = new Set();
      const lines = [];
      let wrongInfo = null;

      for (let i = 0; i < 5; i++) {
        let tens, ones, num, b, key;
        do {
          tens = R.int(2, 9);
          ones = R.pick([1, 2, 8, 9]);
          num = tens * 10 + ones;
          b = R.int(3, 9);
          key = `${num}-${b}`;
        } while (used.has(key));
        used.add(key);

        const aStr = dStr(num, 100);
        const rTenth = ones <= 2 ? tens : tens + 1;
        const rDecStr = dStr(rTenth, 10);
        const rDecProd = dStr(rTenth * b, 10);
        const rIntProd = rTenth * 10 * b;
        const wrongProd = rTenth * b;

        if (i === wrongIdx) {
          lines.push(`${names[i]} : ${num}${H.josa(num, '과와')} ${b}의 곱은 약 ${rIntProd}이니까 ${aStr} × ${b}${H.josa(b, '은는')} ${wrongProd} 정도가 돼.`);
          wrongInfo = { name: names[i], num, aStr, b, rIntProd, rDecProd, wrongProd };
        } else {
          if (i % 2 === 0) {
            lines.push(`${names[i]} : ${aStr} × ${b}${H.josa(b, '은는')} ${rDecStr}${H.josa(rDecStr, '과와')} ${b}의 곱으로 어림하면 약 ${rDecProd} 정도가 돼.`);
          } else {
            lines.push(`${names[i]} : ${num}${H.josa(num, '과와')} ${b}의 곱은 약 ${rIntProd}이니까 ${aStr} × ${b}${H.josa(b, '은는')} ${rDecProd} 정도가 돼.`);
          }
        }
      }

      const fig = {
        tool: 'drawDecBoxTableE142H',
        input: {
          mode: 'box',
          align: 'left',
          lines
        }
      };

      const correct = wrongInfo.name;
      const wrongs = names.filter(n => n !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과를 잘못 어림한 친구를 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${wrongInfo.num} \\times ${wrongInfo.b}$${H.josa(wrongInfo.b, '이가')} 약 $${wrongInfo.rIntProd}$이므로 $\\frac{1}{100}$배인 $${wrongInfo.aStr} \\times ${wrongInfo.b}$${H.josa(wrongInfo.b, '은는')} 약 $${wrongInfo.rDecProd}$이다. 따라서 잘못 어림한 친구는 ${wrongInfo.name}이다.`
      };
    }
  });

  // 묶음 18 (번호 41, 42) - 4단계: 부등식을 만족하는 가장 작은 자연수 구하기
  T.push({
    id: 'w53219',
    name: '곱셈식보다 큰 가장 작은 자연수 구하기',
    pages: [41, 42],
    level: 4,
    gen(R) {
      let num = R.int(23, 189);
      if (num % 10 === 0) num += 3;
      let b = R.int(3, 9);
      while ((num * b) % 100 === 0) {
        num += 1;
      }
      const aStr = dStr(num, 100);
      const prodStr = dStr(num * b, 100);
      const ans = Math.floor((num * b) / 100) + 1;

      const fig = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'eqLines',
          boxed: true,
          align: 'center',
          lines: [`${aStr} × ${b} < [□]`]
        }
      };
      return {
        question: '다음 식의 □ 안에 들어갈 수 있는 가장 작은 자연수를 구하세요.',
        figure: fig,
        answer: ans,
        solution: `$${aStr} \\times ${b} = ${prodStr}$이므로 $${prodStr} < \\text{□}$ 안에 들어갈 수 있는 가장 작은 자연수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 20 (번호 45) - 3단계: (소수 두 자리 수)×(두 자리 자연수) 세로셈
  T.push({
    id: 'w53220',
    name: '(소수 두 자리 수)×(두 자리 자연수) 세로셈',
    pages: [45],
    level: 3,
    gen(R) {
      let num = R.int(112, 889);
      if (num % 10 === 0) num += 3;
      let b = R.int(12, 68);
      if ((num * b) % 10 === 0) {
        if (b % 5 === 0) b += 2;
        else num += 1;
      }
      const aStr = dStr(num, 100);
      const ans = Number(dStr(num * b, 100));
      const fig = {
        tool: 'drawDecCalcE188H',
        input: {
          mode: 'vertSingle',
          a: aStr,
          b: String(b)
        }
      };
      return {
        question: '계산을 하세요.',
        figure: fig,
        answer: ans,
        solution: `$${num} \\times ${b} = ${num * b}$이므로 소수점을 찍으면 $${aStr} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 21 (번호 46) - 2단계: (소수 두 자리 수)×(한 자리 자연수) 세로셈
  T.push({
    id: 'w53221',
    name: '(소수 두 자리 수)×(한 자리 자연수) 세로셈 (2단계)',
    pages: [46],
    level: 2,
    gen(R) {
      let num = R.int(112, 889);
      if (num % 10 === 0) num += 3;
      let b = R.int(2, 9);
      if ((num * b) % 10 === 0) {
        if (b === 5) b = 7;
        else num += 1;
      }
      const aStr = dStr(num, 100);
      const ans = Number(dStr(num * b, 100));
      const fig = {
        tool: 'drawDecCalcE188H',
        input: {
          mode: 'vertSingle',
          a: aStr,
          b: String(b)
        }
      };
      return {
        question: '계산을 하세요.',
        figure: fig,
        answer: ans,
        solution: `$${num} \\times ${b} = ${num * b}$이므로 소수점을 찍으면 $${aStr} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 24 (번호 49, 50) - 3단계: 세 곱셈식의 계산 결과 차례로 구하기
  T.push({
    id: 'w53222',
    name: '여러 가지 (소수 한 자리 수)×(자연수) 계산 결과 짝 짓기',
    pages: [49, 50],
    level: 3,
    gen(R) {
      const items = [];
      const seenProd = new Set();
      while (items.length < 3) {
        let num = R.int(12, 48);
        if (num % 10 === 0) num += 3;
        let b = R.int(3, 9);
        const prod = num * b;
        if (!seenProd.has(prod)) {
          seenProd.add(prod);
          items.push({
            aStr: dStr(num, 10),
            b,
            resStr: dStr(prod, 10),
            prod
          });
        }
      }

      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'table',
          headers: ['곱셈식', '계산 결과'],
          rows: [
            [`${items[0].aStr} × ${items[0].b}`, '㉠'],
            [`${items[1].aStr} × ${items[1].b}`, '㉡'],
            [`${items[2].aStr} × ${items[2].b}`, '㉢']
          ]
        }
      };

      const v0 = items[0].resStr;
      const v1 = items[1].resStr;
      const v2 = items[2].resStr;
      const correct = `$${v0}$, $${v1}$, $${v2}$`;
      const wrongs = [
        `$${v1}$, $${v0}$, $${v2}$`,
        `$${v0}$, $${v2}$, $${v1}$`,
        `$${v2}$, $${v1}$, $${v0}$`,
        `$${dStr(items[0].prod + 10, 10)}$, $${v1}$, $${v2}$`,
        `$${v0}$, $${dStr(items[1].prod + 10, 10)}$, $${v2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '표를 보고 ㉠, ㉡, ㉢에 알맞은 계산 결과를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${items[0].aStr} \\times ${items[0].b} = ${v0}$, $${items[1].aStr} \\times ${items[1].b} = ${v1}$, $${items[2].aStr} \\times ${items[2].b} = ${v2}$이다.`
      };
    }
  });

  // 묶음 25 (번호 51, 52, 53, 54) - 4단계: 매주 일정한 시간씩 활동한 전체 시간 구하기
  T.push({
    id: 'w53223',
    name: '(소수)×(자연수) 실생활 활용 (활동한 시간)',
    pages: [51, 52, 53, 54],
    level: 4,
    gen(R) {
      const name = R.pick(['현수', '민우', '경수', '지효', '서준', '하은', '도현', '수아']);
      const day = R.pick(['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일']);
      const act = R.pick(['축구', '운동', '독서', '수영', '줄넘기', '피아노 연습', '자전거 타기', '봉사 활동']);
      const den = R.pick([10, 100]);
      let num;
      if (den === 10) {
        num = R.int(12, 48);
        if (num % 10 === 0) num += 5;
      } else {
        num = R.pick([115, 125, 135, 145, 165, 175, 185, 215, 225, 235, 245, 275, 315, 325]);
      }
      const weeks = R.int(3, 9);
      const tStr = dStr(num, den);
      const ans = Number(dStr(num * weeks, den));
      return {
        question: `${name}${H.josa(name, '은는')} 매주 ${day}에 $${tStr}$시간씩 ${act}${H.josa(act, '을를')} 했습니다. $${weeks}$주일 동안 ${name}${H.josa(name, '이가')} ${act}${H.josa(act, '을를')} 한 시간은 모두 몇 시간인지 구하세요.`,
        answer: ans,
        solution: `매주 $${tStr}$시간씩 $${weeks}$주일 동안 ${act}${H.josa(act, '을를')} 했으므로 전체 시간은 $${tStr} \\times ${weeks} = ${ans}$(시간)이다.`
      };
    }
  });

  return {
    unit: 'w532',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w532',e)}}
