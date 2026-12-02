// ---- e503a
if(!CALLS['e503a']){CALLS['e503a']=1;try{
REGISTER((function (H) {
  const T = [];

  function mixTex(w, n, d) {
    return (w ? w : '') + '\\frac{' + n + '}{' + d + '}';
  }

  function mixTool(w, n, d) {
    return (w ? w + ' ' : '') + n + '/' + d;
  }

  // 1. p1: 크기가 같은 분수 만들기(1) - 화살표 곱셈 도식
  T.push({
    id: 'e503a01',
    name: '분모와 분자에 같은 수를 곱하여 크기가 같은 분수 만들기 (화살표)',
    pages: [1],
    level: 1,
    gen(R) {
      const den = R.int(3, 10);
      const coprimes = [];
      for (let i = 1; i < den; i++) {
        if (H.gcd(i, den) === 1) coprimes.push(i);
      }
      const num = R.pick(coprimes);
      const k = R.int(2, 9);
      const resN = num * k;
      const resD = den * k;
      const mode = R.int(1, 4);

      let topOp, botOp, res, correct, wrongs, sol;
      if (mode === 1) {
        topOp = '× ' + k;
        botOp = '× [㉡]';
        res = ['[㉠]', String(resD)];
        correct = `${resN}, ${k}`;
        wrongs = [
          `${k}, ${resN}`,
          `${resN + num}, ${k}`,
          `${resN}, ${k + 1}`,
          `${num + k}, ${k}`,
          `${resD}, ${k}`
        ];
        sol = `분모와 분자에 같은 수 $${k}$${H.josa(k, '을를')} 곱하면 $\\frac{${num} \\times ${k}}{${den} \\times ${k}} = \\frac{${resN}}{${resD}}$이므로 ㉠은 $${resN}$, ㉡은 $${k}$이다.`;
      } else if (mode === 2) {
        topOp = '× [㉠]';
        botOp = '× ' + k;
        res = [String(resN), '[㉡]'];
        correct = `${k}, ${resD}`;
        wrongs = [
          `${resD}, ${k}`,
          `${k}, ${resD + den}`,
          `${k + 1}, ${resD}`,
          `${k}, ${den + k}`,
          `${k}, ${resN}`
        ];
        sol = `분모와 분자에 같은 수 $${k}$${H.josa(k, '을를')} 곱하면 $\\frac{${num} \\times ${k}}{${den} \\times ${k}} = \\frac{${resN}}{${resD}}$이므로 ㉠은 $${k}$, ㉡은 $${resD}$이다.`;
      } else if (mode === 3) {
        topOp = '× [㉠]';
        botOp = '× [㉡]';
        res = ['[㉢]', String(resD)];
        correct = `${k}, ${k}, ${resN}`;
        wrongs = [
          `${k}, ${k}, ${resN + num}`,
          `${resN}, ${k}, ${k}`,
          `${k + 1}, ${k + 1}, ${num * (k + 1)}`,
          `${k}, ${k + 1}, ${resN}`,
          `${k}, ${k}, ${num + k}`
        ];
        sol = `분모에 $${k}$${H.josa(k, '을를')} 곱해 $${resD}$${H.josa(resD, '이가')} 되었으므로 분자에도 $${k}$${H.josa(k, '을를')} 곱한다. 따라서 ㉠은 $${k}$, ㉡은 $${k}$, ㉢은 $${resN}$이다.`;
      } else {
        topOp = '× [㉠]';
        botOp = '× [㉡]';
        res = [String(resN), '[㉢]'];
        correct = `${k}, ${k}, ${resD}`;
        wrongs = [
          `${k}, ${k}, ${resD + den}`,
          `${resD}, ${k}, ${k}`,
          `${k + 1}, ${k + 1}, ${den * (k + 1)}`,
          `${k}, ${k + 1}, ${resD}`,
          `${k}, ${k}, ${den + k}`
        ];
        sol = `분자에 $${k}$${H.josa(k, '을를')} 곱해 $${resN}$${H.josa(resN, '이가')} 되었으므로 분모에도 $${k}$${H.josa(k, '을를')} 곱한다. 따라서 ㉠은 $${k}$, ㉡은 $${k}$, ㉢은 $${resD}$이다.`;
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      const qLabels = mode <= 2 ? '㉠, ㉡' : '㉠, ㉡, ㉢';
      return {
        question: `그림을 보고 ${qLabels}에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE164H',
          input: {
            mode: 'arrowFrac',
            num: num,
            den: den,
            topOp: topOp,
            botOp: botOp,
            res: res
          }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 2. p2 (1)~(18): 크기가 같은 분수 만들기(1) - 빈칸 1개
  T.push({
    id: 'e503a02',
    name: '분모와 분자에 같은 수를 곱하여 크기가 같은 분수 만들기 (단답)',
    pages: [2],
    level: 1,
    gen(R) {
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20, 30];
      const den = R.pick(dens);
      const coprimes = [];
      for (let i = 1; i < den; i++) {
        if (H.gcd(i, den) === 1) coprimes.push(i);
      }
      const num = R.pick(coprimes);
      const maxK = den >= 20 ? 3 : den >= 12 ? 5 : 9;
      const k = R.int(2, maxK);
      const resN = num * k;
      const resD = den * k;
      const askNum = R.int(0, 1) === 0;

      const line = askNum
        ? `${num}/${den} = [□]/${resD}`
        : `${num}/${den} = ${resN}/[□]`;
      const answer = askNum ? resN : resD;
      const sol = askNum
        ? `분모에 $${k}$${H.josa(k, '을를')} 곱했으므로 분자에도 $${k}$${H.josa(k, '을를')} 곱하면 $${num} \\times ${k} = ${resN}$이다.`
        : `분자에 $${k}$${H.josa(k, '을를')} 곱했으므로 분모에도 $${k}$${H.josa(k, '을를')} 곱하면 $${den} \\times ${k} = ${resD}$이다.`;

      return {
        question: `□ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            lines: [line]
          }
        },
        answer,
        solution: sol
      };
    }
  });

  // 3. p2 (19)~(20): 크기가 같은 분수 연속 등식 (곱셈)
  T.push({
    id: 'e503a03',
    name: '분모와 분자에 같은 수를 곱하여 크기가 같은 분수 연속 만들기',
    pages: [2],
    level: 2,
    gen(R) {
      const den = R.int(3, 11);
      const coprimes = [];
      for (let i = 1; i < den; i++) {
        if (H.gcd(i, den) === 1) coprimes.push(i);
      }
      const num = R.pick(coprimes);
      const ks = R.sample([2, 3, 4, 5, 6], 3).sort((a, b) => a - b);
      const [k1, k2, k3] = ks;

      const pat = R.int(0, 1);
      let line, a1, a2, a3;
      if (pat === 0) {
        a1 = num * k1;
        a2 = den * k2;
        a3 = num * k3;
        line = `${num}/${den} = [㉠]/${den * k1} = ${num * k2}/[㉡] = [㉢]/${den * k3}`;
      } else {
        a1 = den * k1;
        a2 = num * k2;
        a3 = den * k3;
        line = `${num}/${den} = ${num * k1}/[㉠] = [㉡]/${den * k2} = ${num * k3}/[㉢]`;
      }

      const correct = `${a1}, ${a2}, ${a3}`;
      const wrongs = [
        `${a1 + num}, ${a2}, ${a3}`,
        `${a1}, ${a2 + den}, ${a3}`,
        `${a1}, ${a2}, ${a3 + num}`,
        `${a2}, ${a1}, ${a3}`,
        `${a1 + 1}, ${a2 + 1}, ${a3 + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            lines: [line]
          }
        },
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}}$의 분모와 분자에 각각 $${k1}$, $${k2}$, $${k3}$${H.josa(k3, '을를')} 곱하면 $\\frac{${num * k1}}{${den * k1}} = \\frac{${num * k2}}{${den * k2}} = \\frac{${num * k3}}{${den * k3}}$이므로 ㉠은 $${a1}$, ㉡은 $${a2}$, ㉢은 $${a3}$이다.`
      };
    }
  });

  // 4. p3: 크기가 같은 분수 만들기(2) - 화살표 나눗셈 도식
  T.push({
    id: 'e503a04',
    name: '분모와 분자를 같은 수로 나누어 크기가 같은 분수 만들기 (화살표)',
    pages: [3],
    level: 1,
    gen(R) {
      const qDen = R.int(2, 9);
      const coprimes = [];
      for (let i = 1; i < qDen; i++) {
        if (H.gcd(i, qDen) === 1) coprimes.push(i);
      }
      const qNum = R.pick(coprimes);
      const k = R.int(2, 8);
      const num = qNum * k;
      const den = qDen * k;
      const mode = R.int(1, 4);

      let topOp, botOp, res, correct, wrongs, sol;
      if (mode === 1) {
        topOp = '÷ ' + k;
        botOp = '÷ [㉡]';
        res = ['[㉠]', String(qDen)];
        correct = `${qNum}, ${k}`;
        wrongs = [
          `${k}, ${qNum}`,
          `${qNum + 1}, ${k}`,
          `${qNum}, ${k + 1}`,
          `${qDen}, ${k}`,
          `${qNum}, ${qDen}`
        ];
        sol = `분모와 분자를 같은 수 $${k}$${H.josa(k, '으로')} 나누면 $\\frac{${num} \\div ${k}}{${den} \\div ${k}} = \\frac{${qNum}}{${qDen}}$이므로 ㉠은 $${qNum}$, ㉡은 $${k}$이다.`;
      } else if (mode === 2) {
        topOp = '÷ [㉠]';
        botOp = '÷ ' + k;
        res = [String(qNum), '[㉡]'];
        correct = `${k}, ${qDen}`;
        wrongs = [
          `${qDen}, ${k}`,
          `${k}, ${qDen + 1}`,
          `${k + 1}, ${qDen}`,
          `${k}, ${qNum}`,
          `${qNum}, ${qDen}`
        ];
        sol = `분모와 분자를 같은 수 $${k}$${H.josa(k, '으로')} 나누면 $\\frac{${num} \\div ${k}}{${den} \\div ${k}} = \\frac{${qNum}}{${qDen}}$이므로 ㉠은 $${k}$, ㉡은 $${qDen}$이다.`;
      } else if (mode === 3) {
        topOp = '÷ [㉠]';
        botOp = '÷ [㉡]';
        res = ['[㉢]', String(qDen)];
        correct = `${k}, ${k}, ${qNum}`;
        wrongs = [
          `${k}, ${k}, ${qNum + 1}`,
          `${qNum}, ${k}, ${k}`,
          `${k + 1}, ${k + 1}, ${qNum}`,
          `${k}, ${k + 1}, ${qNum}`,
          `${k}, ${k}, ${qDen}`
        ];
        sol = `분모를 $${k}$${H.josa(k, '으로')} 나누어 $${qDen}$${H.josa(qDen, '이가')} 되었으므로 분자도 $${k}$${H.josa(k, '으로')} 나눈다. 따라서 ㉠은 $${k}$, ㉡은 $${k}$, ㉢은 $${qNum}$이다.`;
      } else {
        topOp = '÷ [㉠]';
        botOp = '÷ [㉡]';
        res = [String(qNum), '[㉢]'];
        correct = `${k}, ${k}, ${qDen}`;
        wrongs = [
          `${k}, ${k}, ${qDen + 1}`,
          `${qDen}, ${k}, ${k}`,
          `${k + 1}, ${k + 1}, ${qDen}`,
          `${k}, ${k + 1}, ${qDen}`,
          `${k}, ${k}, ${qNum}`
        ];
        sol = `분자를 $${k}$${H.josa(k, '으로')} 나누어 $${qNum}$${H.josa(qNum, '이가')} 되었으므로 분모도 $${k}$${H.josa(k, '으로')} 나눈다. 따라서 ㉠은 $${k}$, ㉡은 $${k}$, ㉢은 $${qDen}$이다.`;
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      const qLabels = mode <= 2 ? '㉠, ㉡' : '㉠, ㉡, ㉢';
      return {
        question: `그림을 보고 ${qLabels}에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE164H',
          input: {
            mode: 'arrowFrac',
            num: num,
            den: den,
            topOp: topOp,
            botOp: botOp,
            res: res
          }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 5. p4 (1)~(18): 크기가 같은 분수 만들기(2) - 빈칸 1개
  T.push({
    id: 'e503a05',
    name: '분모와 분자를 같은 수로 나누어 크기가 같은 분수 만들기 (단답)',
    pages: [4],
    level: 1,
    gen(R) {
      const qDen = R.int(2, 12);
      const coprimes = [];
      for (let i = 1; i < qDen; i++) {
        if (H.gcd(i, qDen) === 1) coprimes.push(i);
      }
      const qNum = R.pick(coprimes);
      const maxK = qDen >= 10 ? 5 : 9;
      const k = R.int(2, maxK);
      const num = qNum * k;
      const den = qDen * k;
      const askNum = R.int(0, 1) === 0;

      const line = askNum
        ? `${num}/${den} = [□]/${qDen}`
        : `${num}/${den} = ${qNum}/[□]`;
      const answer = askNum ? qNum : qDen;
      const sol = askNum
        ? `분모를 $${k}$${H.josa(k, '으로')} 나누었으므로 분자도 $${k}$${H.josa(k, '으로')} 나누면 $${num} \\div ${k} = ${qNum}$이다.`
        : `분자를 $${k}$${H.josa(k, '으로')} 나누었으므로 분모도 $${k}$${H.josa(k, '으로')} 나누면 $${den} \\div ${k} = ${qDen}$이다.`;

      return {
        question: `□ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            lines: [line]
          }
        },
        answer,
        solution: sol
      };
    }
  });

  // 6. p4 (19)~(20): 크기가 같은 분수 연속 등식 (나눗셈)
  T.push({
    id: 'e503a06',
    name: '분모와 분자를 같은 수로 나누어 크기가 같은 분수 연속 만들기',
    pages: [4],
    level: 2,
    gen(R) {
      const qDen = R.int(2, 6);
      const coprimes = [];
      for (let i = 1; i < qDen; i++) {
        if (H.gcd(i, qDen) === 1) coprimes.push(i);
      }
      const qNum = R.pick(coprimes);
      const multSet = R.pick([
        [4, 2, 1],
        [6, 3, 1],
        [6, 2, 1],
        [8, 4, 2],
        [8, 2, 1],
        [9, 3, 1]
      ]);
      const topM = multSet[0] * 2;
      const num = qNum * topM;
      const den = qDen * topM;

      const [m1, m2, m3] = multSet;
      const n1 = qNum * m1, d1 = qDen * m1;
      const n2 = qNum * m2, d2 = qDen * m2;
      const n3 = qNum * m3, d3 = qDen * m3;

      const pat = R.int(0, 1);
      let line, a1, a2, a3;
      if (pat === 0) {
        a1 = n1;
        a2 = d2;
        a3 = n3;
        line = `${num}/${den} = [㉠]/${d1} = ${n2}/[㉡] = [㉢]/${d3}`;
      } else {
        a1 = d1;
        a2 = n2;
        a3 = d3;
        line = `${num}/${den} = ${n1}/[㉠] = [㉡]/${d2} = ${n3}/[㉢]`;
      }

      const correct = `${a1}, ${a2}, ${a3}`;
      const wrongs = [
        `${a1 + 1}, ${a2}, ${a3}`,
        `${a1}, ${a2 + 2}, ${a3}`,
        `${a1}, ${a2}, ${a3 + 1}`,
        `${a2}, ${a1}, ${a3}`,
        `${a1 + 2}, ${a2 + 1}, ${a3 + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            lines: [line]
          }
        },
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}}$의 분모와 분자를 각각 $${topM / m1}$, $${topM / m2}$, $${topM / m3}$${H.josa(topM / m3, '으로')} 나누면 $\\frac{${n1}}{${d1}} = \\frac{${n2}}{${d2}} = \\frac{${n3}}{${d3}}$이므로 ㉠은 $${a1}$, ㉡은 $${a2}$, ㉢은 $${a3}$이다.`
      };
    }
  });

  // 7. p5: 공약수로 분수 약분하기 (단계별 빈칸)
  T.push({
    id: 'e503a07',
    name: '분모와 분자의 공약수를 구하여 분수 약분하기',
    pages: [5],
    level: 2,
    gen(R) {
      const gList = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20];
      const g = R.pick(gList);
      const divs = H.divisors(g); // 4개 이상인 공약수
      const pairs = [
        [1, 2], [1, 3], [2, 3], [1, 4], [3, 4],
        [2, 5], [3, 5], [4, 5], [1, 5], [5, 7], [4, 7]
      ];
      const [qNum, qDen] = R.pick(pairs);
      const num = qNum * g;
      const den = qDen * g;

      // 1을 제외한 공약수 중 2개 선택
      const nonOneDivs = divs.filter(d => d > 1);
      const pickedDivs = R.sample(nonOneDivs, 2).sort((a, b) => a - b);
      const [d1, d2] = pickedDivs;

      const rNum1 = num / d1, rDen1 = den / d1;
      const rNum2 = num / d2, rDen2 = den / d2;

      const lines = [
        `${num}/${den} = F(${num} ÷ ${d1}, ${den} ÷ [㉠]) = [㉡]/${rDen1}`,
        `${num}/${den} = F(${num} ÷ [㉢], ${den} ÷ ${d2}) = ${rNum2}/[㉣]`
      ];

      const correct = `${d1}, ${rNum1}, ${d2}, ${rDen2}`;
      const wrongs = [
        `${d1}, ${rDen1}, ${d2}, ${rNum2}`,
        `${d2}, ${rNum1}, ${d1}, ${rDen2}`,
        `${d1}, ${rNum1 + 1}, ${d2}, ${rDen2 + 1}`,
        `${d1}, ${rNum1}, ${d2 + 1}, ${rDen2}`,
        `${d1 + 1}, ${rNum1}, ${d2}, ${rDen2 + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `분수를 약분하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            lines: lines
          }
        },
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}}$의 분모와 분자를 공약수 $${d1}$${H.josa(d1, '으로')} 나누면 $\\frac{${rNum1}}{${rDen1}}$이고, $${d2}$${H.josa(d2, '으로')} 나누면 $\\frac{${rNum2}}{${rDen2}}$이다. 따라서 ㉠은 $${d1}$, ㉡은 $${rNum1}$, ㉢은 $${d2}$, ㉣은 $${rDen2}$이다.`
      };
    }
  });

  // 8. p6: 분모와 분자의 최대공약수를 구해 기약분수로 나타내기
  T.push({
    id: 'e503a08',
    name: '최대공약수로 나누어 기약분수로 나타내기 (과정)',
    pages: [6],
    level: 2,
    gen(R) {
      const g = R.int(2, 15);
      const qDen = R.int(2, 9);
      const coprimes = [];
      for (let i = 1; i < qDen; i++) {
        if (H.gcd(i, qDen) === 1) coprimes.push(i);
      }
      const qNum = R.pick(coprimes);
      const num = qNum * g;
      const den = qDen * g;

      const lines = [
        `${num}${H.josa(num, '과와')} ${den}의 최대공약수: [㉠]`,
        `${num}/${den} = F(${num} ÷ [㉠], ${den} ÷ [㉠]) = [㉡]/[㉢]`
      ];

      const correct = `${g}, ${qNum}, ${qDen}`;
      const wrongs = [
        `${g}, ${qDen}, ${qNum}`,
        `${g + 1}, ${qNum}, ${qDen}`,
        `${g}, ${qNum + 1}, ${qDen}`,
        `${g}, ${qNum}, ${qDen + 1}`,
        `${qNum}, ${g}, ${qDen}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `분모와 분자의 최대공약수를 구해 기약분수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            lines: lines
          }
        },
        choices,
        answer,
        solution: `$${num}$${H.josa(num, '과와')} $${den}$의 최대공약수는 $${g}$이므로 분모와 분자를 $${g}$${H.josa(g, '으로')} 나누면 $\\frac{${qNum}}{${qDen}}$이다. 따라서 ㉠은 $${g}$, ㉡은 $${qNum}$, ㉢은 $${qDen}$이다.`
      };
    }
  });

  // 9. p7: 분수를 약분하여 나올 수 있는 모든 분수 구하기
  T.push({
    id: 'e503a09',
    name: '분수를 약분한 분수 모두 찾기',
    pages: [7],
    level: 2,
    gen(R) {
      const gList = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 18];
      const g = R.pick(gList);
      const qDen = R.int(2, 7);
      const coprimes = [];
      for (let i = 1; i < qDen; i++) {
        if (H.gcd(i, qDen) === 1) coprimes.push(i);
      }
      const qNum = R.pick(coprimes);
      const num = qNum * g;
      const den = qDen * g;

      const divs = H.divisors(g).filter(d => d > 1);
      const reducedTex = divs.map(d => `$\\frac{${num / d}}{${den / d}}$`).join(', ');

      const wrongSets = [];
      // 오답 1: 기약분수의 분자/분모 변형
      wrongSets.push(divs.map((d, idx) => idx === divs.length - 1 ? `$\\frac{${num / d + 1}}{${den / d}}$` : `$\\frac{${num / d}}{${den / d}}$`).join(', '));
      // 오답 2: 분모만 다른 값
      wrongSets.push(divs.map((d, idx) => idx === 0 ? `$\\frac{${num / d}}{${den / d + 1}}$` : `$\\frac{${num / d}}{${den / d}}$`).join(', '));
      // 오답 3: 공약수가 아닌 수 포함 또는 변형
      wrongSets.push(divs.map(d => `$\\frac{${num / d + 1}}{${den / d + 1}}$`).join(', '));
      // 오답 4: 마지막 분수 분모 변형
      wrongSets.push(divs.map((d, idx) => idx === divs.length - 1 ? `$\\frac{${num / d}}{${den / d + 2}}$` : `$\\frac{${num / d}}{${den / d}}$`).join(', '));
      // 오답 5: 첫 분수 분자 변형
      wrongSets.push(divs.map((d, idx) => idx === 0 ? `$\\frac{${Math.max(1, num / d - 1)}}{${den / d}}$` : `$\\frac{${num / d}}{${den / d}}$`).join(', '));

      const { choices, answer } = H.choices(R, reducedTex, wrongSets);

      return {
        question: `분수 $\\frac{${num}}{${den}}$${H.josa(den, '을를')} 약분한 분수를 모두 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            lines: [`${num}/${den} -> ( ㉠ )`]
          }
        },
        choices,
        answer,
        solution: `$${num}$${H.josa(num, '과와')} $${den}$의 $1$보다 큰 공약수인 ${divs.map(d => '$' + d + '$').join(', ')}${H.josa(divs[divs.length - 1], '으로')} 분모와 분자를 각각 나누면 ${reducedTex}이다.`
      };
    }
  });

  // 10. p8: 기약분수로 나타내기
  T.push({
    id: 'e503a10',
    name: '분수를 약분하여 기약분수로 나타내기',
    pages: [8],
    level: 2,
    gen(R) {
      const g = R.int(2, 18);
      const qDen = R.int(2, 9);
      const coprimes = [];
      for (let i = 1; i < qDen; i++) {
        if (H.gcd(i, qDen) === 1) coprimes.push(i);
      }
      const qNum = R.pick(coprimes);
      const num = qNum * g;
      const den = qDen * g;

      const correct = `$\\frac{${qNum}}{${qDen}}$`;
      const wrongs = [
        `$\\frac{${qNum + 1}}{${qDen}}$`,
        `$\\frac{${qNum}}{${qDen + 1}}$`,
        `$\\frac{${qNum * 2}}{${qDen * 2}}$`,
        `$\\frac{${Math.max(1, qNum - 1)}}{${qDen + 1}}$`,
        `$\\frac{${qDen}}{${qNum + qDen}}$`,
        `$\\frac{${qNum}}{${qDen + 1}}$`,
        `$\\frac{${qNum}}{${qDen + 3}}$`,
        `$\\frac{${qNum}}{${qDen + 4}}$`,
        `$\\frac{${qNum}}{${qDen + 5}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `분수 $\\frac{${num}}{${den}}$${H.josa(den, '을를')} 기약분수로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'fracList',
            items: [`${num}/${den}`]
          }
        },
        choices,
        answer,
        solution: `$${num}$${H.josa(num, '과와')} $${den}$의 최대공약수인 $${g}$${H.josa(g, '으로')} 분모와 분자를 나누면 $\\frac{${qNum}}{${qDen}}$이다.`
      };
    }
  });

  // 11. p9: 분수의 통분 - ① (곱셈 과정 빈칸 채우기)
  T.push({
    id: 'e503a11',
    name: '두 분수를 통분하는 과정 알기',
    pages: [9],
    level: 2,
    gen(R) {
      const d1 = R.int(2, 12);
      let d2 = R.int(2, 12);
      while (d1 === d2 || d1 % d2 === 0 || d2 % d1 === 0) {
        d2 = R.int(2, 12);
      }
      const c1 = [];
      for (let i = 1; i < d1; i++) if (H.gcd(i, d1) === 1) c1.push(i);
      const c2 = [];
      for (let i = 1; i < d2; i++) if (H.gcd(i, d2) === 1) c2.push(i);
      const n1 = R.pick(c1);
      const n2 = R.pick(c2);

      const useProduct = R.int(0, 1) === 0;
      const commonD = useProduct ? d1 * d2 : H.lcm(d1, d2);
      const m1 = commonD / d1;
      const m2 = commonD / d2;
      const rn1 = n1 * m1;
      const rn2 = n2 * m2;

      const pat = R.int(0, 1);
      let line, correct, wrongs;
      if (pat === 0) {
        line = `( ${n1}/${d1} , ${n2}/${d2} ) -> ( F(${n1} × [㉠], ${d1} × ${m1}) , F(${n2} × [㉡], ${d2} × [㉡]) ) -> ( [㉢]/${commonD} , [㉣]/${commonD} )`;
        correct = `${m1}, ${m2}, ${rn1}, ${rn2}`;
        wrongs = [
          `${m2}, ${m1}, ${rn1}, ${rn2}`,
          `${m1}, ${m2}, ${rn2}, ${rn1}`,
          `${m1}, ${m2}, ${rn1 + n1}, ${rn2}`,
          `${m1 + 1}, ${m2}, ${rn1}, ${rn2 + n2}`,
          `${m1}, ${m2 + 1}, ${rn1}, ${rn2}`
        ];
      } else {
        line = `( ${n1}/${d1} , ${n2}/${d2} ) -> ( F(${n1} × ${m1}, ${d1} × [㉠]) , F(${n2} × [㉡], ${d2} × ${m2}) ) -> ( [㉢]/${commonD} , ${rn2}/[㉣] )`;
        correct = `${m1}, ${m2}, ${rn1}, ${commonD}`;
        wrongs = [
          `${m2}, ${m1}, ${rn1}, ${commonD}`,
          `${m1}, ${m2}, ${rn2}, ${commonD}`,
          `${m1}, ${m2}, ${rn1}, ${d1 + d2}`,
          `${m1}, ${m2}, ${rn1 + n1}, ${commonD}`,
          `${m1 + 1}, ${m2}, ${rn1}, ${commonD}`
        ];
      }

      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `두 분수를 통분하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            lines: [line]
          }
        },
        choices,
        answer,
        solution: `공통분모를 $${commonD}$${H.josa(commonD, '으로')} 하여 통분하면 $\\frac{${n1} \\times ${m1}}{${d1} \\times ${m1}} = \\frac{${rn1}}{${commonD}}$, $\\frac{${n2} \\times ${m2}}{${d2} \\times ${m2}} = \\frac{${rn2}}{${commonD}}$이다. 따라서 차례로 짝 지으면 ${correct}이다.`
      };
    }
  });

  // 12. p10 (1)~(14): 주어진 공통분모로 두 분수 통분하기
  T.push({
    id: 'e503a12',
    name: '주어진 공통분모로 두 분수 통분하기',
    pages: [10],
    level: 2,
    gen(R) {
      const d1 = R.int(3, 15);
      let d2 = R.int(3, 15);
      while (d1 === d2) d2 = R.int(3, 15);

      const c1 = [];
      for (let i = 1; i < d1; i++) if (H.gcd(i, d1) === 1) c1.push(i);
      const c2 = [];
      for (let i = 1; i < d2; i++) if (H.gcd(i, d2) === 1) c2.push(i);
      const n1 = R.pick(c1);
      const n2 = R.pick(c2);

      const commonD = H.lcm(d1, d2);
      const rn1 = n1 * (commonD / d1);
      const rn2 = n2 * (commonD / d2);

      const line = `( ${n1}/${d1} , ${n2}/${d2} ) -> ( [㉠]/${commonD} , [㉡]/${commonD} )`;
      const correct = `${rn1}, ${rn2}`;
      const wrongs = [
        `${rn2}, ${rn1}`,
        `${rn1 + n1}, ${rn2}`,
        `${rn1}, ${rn2 + n2}`,
        `${n1}, ${n2}`,
        `${rn1 + 1}, ${rn2 - 1 > 0 ? rn2 - 1 : rn2 + 2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `두 분수를 통분하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE167H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [line]
          }
        },
        choices,
        answer,
        solution: `$\\frac{${n1}}{${d1}}$의 분모와 분자에 $${commonD / d1}$${H.josa(commonD / d1, '을를')} 곱하면 $\\frac{${rn1}}{${commonD}}$이고, $\\frac{${n2}}{${d2}}$의 분모와 분자에 $${commonD / d2}$${H.josa(commonD / d2, '을를')} 곱하면 $\\frac{${rn2}}{${commonD}}$이다. 따라서 ㉠은 $${rn1}$, ㉡은 $${rn2}$이다.`
      };
    }
  });

  // 13. p10 (15)~(16): 통분된 결과에서 원래 분모와 통분한 분수 찾기
  T.push({
    id: 'e503a13',
    name: '통분한 식에서 빈칸 채우기',
    pages: [10],
    level: 3,
    gen(R) {
      const pairs = [
        [5, 6], [4, 7], [3, 8], [5, 8], [4, 9],
        [7, 9], [6, 9], [8, 12], [9, 12], [6, 15],
        [10, 15], [8, 20], [12, 16], [16, 24]
      ];
      const [d1, d2] = R.pick(pairs);
      const c1 = [];
      for (let i = 1; i < d1; i++) if (H.gcd(i, d1) === 1) c1.push(i);
      const c2 = [];
      for (let i = 1; i < d2; i++) if (H.gcd(i, d2) === 1) c2.push(i);
      const n1 = R.pick(c1);
      const n2 = R.pick(c2);

      const commonD = H.lcm(d1, d2) === Math.max(d1, d2) ? H.lcm(d1, d2) * 2 : H.lcm(d1, d2);
      const rn1 = n1 * (commonD / d1);
      const rn2 = n2 * (commonD / d2);

      const pat = R.int(0, 1);
      let line, correct, wrongs, sol;
      if (pat === 0) {
        line = `( ${n1}/[㉠] , ${n2}/${d2} ) -> ( ${rn1}/${commonD} , [㉡]/[㉢] )`;
        correct = `${d1}, ${rn2}, ${commonD}`;
        wrongs = [
          `${d1}, ${commonD}, ${rn2}`,
          `${d2}, ${rn2}, ${commonD}`,
          `${d1 + 1}, ${rn2}, ${commonD}`,
          `${d1}, ${rn2 + n2}, ${commonD}`,
          `${d1}, ${rn1}, ${commonD}`
        ];
        sol = `$\\frac{${n1}}{\\text{㉠}} = \\frac{${rn1}}{${commonD}}$에서 분자에 $${commonD / d1}$${H.josa(commonD / d1, '을를')} 곱했으므로 ㉠은 $${commonD} \\div ${commonD / d1} = ${d1}$이다. 공통분모는 $${commonD}$이므로 ㉢은 $${commonD}$, ㉡은 $${n2} \\times ${commonD / d2} = ${rn2}$이다.`;
      } else {
        line = `( ${n1}/${d1} , ${n2}/[㉠] ) -> ( [㉡]/[㉢] , ${rn2}/${commonD} )`;
        correct = `${d2}, ${rn1}, ${commonD}`;
        wrongs = [
          `${d2}, ${commonD}, ${rn1}`,
          `${d1}, ${rn1}, ${commonD}`,
          `${d2 + 1}, ${rn1}, ${commonD}`,
          `${d2}, ${rn1 + n1}, ${commonD}`,
          `${d2}, ${rn2}, ${commonD}`
        ];
        sol = `$\\frac{${n2}}{\\text{㉠}} = \\frac{${rn2}}{${commonD}}$에서 분자에 $${commonD / d2}$${H.josa(commonD / d2, '을를')} 곱했으므로 ㉠은 $${commonD} \\div ${commonD / d2} = ${d2}$이다. 공통분모는 $${commonD}$이므로 ㉢은 $${commonD}$, ㉡은 $${n1} \\times ${commonD / d1} = ${rn1}$이다.`;
      }

      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `두 분수를 통분한 식입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE167H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [line]
          }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 14. p11: 분모의 곱을 공통분모로 하여 통분하기
  T.push({
    id: 'e503a14',
    name: '분모의 곱을 공통분모로 하여 통분하기',
    pages: [11],
    level: 2,
    gen(R) {
      const d1 = R.int(2, 12);
      let d2 = R.int(3, 12);
      while (d1 === d2) d2 = R.int(3, 12);

      const c1 = [];
      for (let i = 1; i < d1; i++) if (H.gcd(i, d1) === 1) c1.push(i);
      const c2 = [];
      for (let i = 1; i < d2; i++) if (H.gcd(i, d2) === 1) c2.push(i);
      const n1 = R.pick(c1);
      const n2 = R.pick(c2);

      const isMixed = R.int(0, 1) === 1;
      const w1 = isMixed ? R.int(1, 5) : 0;
      const w2 = isMixed ? R.int(1, 5) : 0;

      const commonD = d1 * d2;
      const rn1 = n1 * d2;
      const rn2 = n2 * d1;

      const f1Tex = mixTex(w1, n1, d1);
      const f2Tex = mixTex(w2, n2, d2);
      const rf1Tex = mixTex(w1, rn1, commonD);
      const rf2Tex = mixTex(w2, rn2, commonD);

      const correct = `$\\left(${rf1Tex}, ${rf2Tex}\\right)$`;
      const wrongs = [
        `$\\left(${mixTex(w1, rn2, commonD)}, ${mixTex(w2, rn1, commonD)}\\right)$`,
        `$\\left(${mixTex(w1, rn1 + d2, commonD)}, ${rf2Tex}\\right)$`,
        `$\\left(${rf1Tex}, ${mixTex(w2, rn2 + d1, commonD)}\\right)$`,
        `$\\left(${mixTex(w1, n1, commonD)}, ${mixTex(w2, n2, commonD)}\\right)$`,
        `$\\left(${mixTex(w1, rn1, d1 + d2)}, ${mixTex(w2, rn2, d1 + d2)}\\right)$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `분모의 곱을 공통분모로 하여 두 분수 $\\left(${f1Tex}, ${f2Tex}\\right)$${H.josa(d2, '을를')} 바르게 통분한 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE167H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [`( ${mixTool(w1, n1, d1)} , ${mixTool(w2, n2, d2)} ) -> ( ㉠ , ㉡ )`]
          }
        },
        choices,
        answer,
        solution: `두 분모의 곱은 $${d1} \\times ${d2} = ${commonD}$이므로 공통분모를 $${commonD}$${H.josa(commonD, '으로')} 하여 통분하면 $\\left(${rf1Tex}, ${rf2Tex}\\right)$이다.`
      };
    }
  });

  // 15. p12: 분모의 최소공배수를 공통분모로 하여 통분하기
  T.push({
    id: 'e503a15',
    name: '분모의 최소공배수를 공통분모로 하여 통분하기',
    pages: [12],
    level: 2,
    gen(R) {
      const pairs = [
        [2, 10], [4, 6], [9, 6], [8, 10], [5, 20],
        [6, 8], [7, 6], [9, 15], [8, 12], [12, 18],
        [10, 15], [16, 12], [18, 4], [20, 15], [14, 21], [12, 20]
      ];
      const [d1, d2] = R.pick(pairs);

      const c1 = [];
      for (let i = 1; i < d1; i++) if (H.gcd(i, d1) === 1) c1.push(i);
      const c2 = [];
      for (let i = 1; i < d2; i++) if (H.gcd(i, d2) === 1) c2.push(i);
      const n1 = R.pick(c1);
      const n2 = R.pick(c2);

      const isMixed = R.int(0, 1) === 1;
      const w1 = isMixed ? R.int(1, 5) : 0;
      const w2 = isMixed ? R.int(1, 5) : 0;

      const commonD = H.lcm(d1, d2);
      const rn1 = n1 * (commonD / d1);
      const rn2 = n2 * (commonD / d2);

      const f1Tex = mixTex(w1, n1, d1);
      const f2Tex = mixTex(w2, n2, d2);
      const rf1Tex = mixTex(w1, rn1, commonD);
      const rf2Tex = mixTex(w2, rn2, commonD);

      const correct = `$\\left(${rf1Tex}, ${rf2Tex}\\right)$`;
      const prodD = d1 * d2;
      const wrongs = [
        `$\\left(${mixTex(w1, rn2, commonD)}, ${mixTex(w2, rn1, commonD)}\\right)$`,
        `$\\left(${mixTex(w1, rn1 + 1, commonD)}, ${rf2Tex}\\right)$`,
        `$\\left(${rf1Tex}, ${mixTex(w2, rn2 + 1, commonD)}\\right)$`,
        `$\\left(${mixTex(w1, n1, commonD)}, ${mixTex(w2, n2, commonD)}\\right)$`,
        prodD !== commonD
          ? `$\\left(${mixTex(w1, n1 * d2, prodD)}, ${mixTex(w2, n2 * d1, prodD)}\\right)$`
          : `$\\left(${mixTex(w1, rn1 + 2, commonD)}, ${mixTex(w2, rn2 + 2, commonD)}\\right)$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `분모의 최소공배수를 공통분모로 하여 두 분수 $\\left(${f1Tex}, ${f2Tex}\\right)$${H.josa(d2, '을를')} 바르게 통분한 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE167H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [`( ${mixTool(w1, n1, d1)} , ${mixTool(w2, n2, d2)} ) -> ( ㉠ , ㉡ )`]
          }
        },
        choices,
        answer,
        solution: `두 분모 $${d1}$${H.josa(d1, '과와')} $${d2}$의 최소공배수는 $${commonD}$이므로 공통분모를 $${commonD}$${H.josa(commonD, '으로')} 하여 통분하면 $\\left(${rf1Tex}, ${rf2Tex}\\right)$이다.`
      };
    }
  });

  // 로컬 보정(입력만): 빈칸이 든 a/b 는 세로 분수 F(a,b) 로, e503a11 긴 한 줄은 두 줄로
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R), I = r.figure && r.figure.input; if (I && I.lines && r.figure.tool === "drawFracBoxE166H") {
      I.lines = I.lines.map(l => l.replace(/(\[[^\]]+\]|\d+)\/(\[[^\]]+\]|\d+)/g, (m, a, b) => m.includes('[') ? 'F(' + a + ',' + b + ')' : m));
      if (t.id === 'e503a11') I.lines = I.lines.flatMap(l => { const i = l.lastIndexOf('->'); return i > l.indexOf('->') ? [l.slice(0, i).trim(), l.slice(i)] : [l]; });
    } return r; }; });
  return {
    unit: 'e503a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e503a',e)}}
