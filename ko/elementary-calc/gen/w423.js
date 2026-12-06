// ---- w423
if(!CALLS['w423']){CALLS['w423']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1, 2, 3 중 소수 한 자리 수의 덧셈 (번호 1, 4, 5, 9, 10, 11)
  T.push({
    id: 'w42301',
    name: '소수 한 자리 수의 덧셈 (0.a + 0.b)',
    pages: [1, 4, 5, 9, 10, 11],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      const b = R.int(1, 9);
      const sa = (a / 10).toFixed(1);
      const sb = (b / 10).toFixed(1);
      const ans = Number(((a + b) / 10).toFixed(1));
      const mode = R.pick(['vert', 'box']);
      const figure = mode === 'vert'
        ? { tool: 'drawDecVertCalcE142H', input: { mode: 'vert', op: '+', a: sa, b: sb } }
        : { tool: 'drawDecBoxTableE142H', input: { mode: 'box', lines: [`${sa} + ${sb}`], align: 'center' } };
      return {
        question: '계산을 하세요.',
        figure,
        answer: ans,
        solution: `$${sa} + ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 1 중 1보다 작은 소수 두 자리 수의 덧셈 (번호 2, 6, 7)
  T.push({
    id: 'w42302',
    name: '소수 두 자리 수의 덧셈 (0.ab + 0.cd)',
    pages: [2, 6, 7],
    level: 2,
    gen(R) {
      let a, b;
      do {
        a = R.int(11, 88);
        b = R.int(11, 99 - a);
      } while (a % 10 === 0 || b % 10 === 0 || (a + b) % 10 === 0);
      const sa = (a / 100).toFixed(2);
      const sb = (b / 100).toFixed(2);
      const ans = Number(((a + b) / 100).toFixed(2));
      const mode = R.pick(['vert', 'box']);
      const figure = mode === 'vert'
        ? { tool: 'drawDecVertCalcE142H', input: { mode: 'vert', op: '+', a: sa, b: sb } }
        : { tool: 'drawDecBoxTableE142H', input: { mode: 'box', lines: [`${sa} + ${sb}`], align: 'center' } };
      return {
        question: '계산을 하세요.',
        figure,
        answer: ans,
        solution: `$${sa} + ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 1 중 소수 한 자리 수와 소수 두 자리 수의 세로 덧셈 (번호 3, 8)
  T.push({
    id: 'w42303',
    name: '소수 한 자리 수와 소수 두 자리 수의 세로 덧셈',
    pages: [3, 8],
    level: 2,
    gen(R) {
      const a1 = R.int(1, 5);
      const a2 = R.int(1, 9);
      const b1 = R.int(1, 9 - a1 - 1);
      const b2 = R.int(1, 9);
      const b3 = R.int(1, 9);
      const a = a1 * 100 + a2 * 10;
      const b = b1 * 100 + b2 * 10 + b3;
      const sa = (a / 100).toFixed(1);
      const sb = (b / 100).toFixed(2);
      const ans = Number(((a + b) / 100).toFixed(2));
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecVertCalcE142H', input: { mode: 'vert', op: '+', a: sa, b: sb } },
        answer: ans,
        solution: `소수점의 자리를 맞추어 계산하면 $${sa} + ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 4: 0.1이 몇 개인 수보다 소수만큼 큰 수 (번호 12, 13)
  T.push({
    id: 'w42304',
    name: '0.1이 몇 개인 수보다 소수만큼 큰 수',
    pages: [12, 13],
    level: 3,
    gen(R) {
      let n, d;
      do {
        n = R.int(2, 9);
        d = R.int(1, 9);
      } while (n + d === 10);
      const sd = (d / 10).toFixed(1);
      const sn = (n / 10).toFixed(1);
      const ans = Number(((n + d) / 10).toFixed(1));
      const tail = R.pick([`$${sd}$만큼 큰 수`, `$${sd}$ 큰 수`]);
      return {
        question: `$0.1$이 $${n}$개인 수보다 ${tail}는 얼마인지 구하세요.`,
        answer: ans,
        solution: `$0.1$이 $${n}$개인 수는 $${sn}$이므로 $${sn} + ${sd} = ${ans}$이다.`
      };
    }
  });

  // 묶음 5: 소수 한 자리 수의 덧셈 문장제 (번호 14, 15, 16, 17)
  T.push({
    id: 'w42305',
    name: '소수 한 자리 수의 덧셈 문장제',
    pages: [14, 15, 16, 17],
    level: 4,
    gen(R) {
      let a, b;
      do {
        a = R.int(2, 9);
        b = R.int(2, 9);
      } while (a + b <= 10);
      const sa = (a / 10).toFixed(1);
      const sb = (b / 10).toFixed(1);
      const ans = Number(((a + b) / 10).toFixed(1));
      const kind = R.int(0, 2);
      const names = ['미나', '민재', '서준', '하은', '지우', '도윤'];
      const name = R.pick(names);
      let question, solution;
      if (kind === 0) {
        const places = [
          ['집', '도서관', '서점'],
          ['학교', '문구점', '공원'],
          ['집', '우체국', '마트']
        ];
        const [p1, p2, p3] = R.pick(places);
        question = `${p1}에서 ${p2}까지의 거리는 $${sa}\\text{ km}$이고, ${p2}에서 ${p3}까지의 거리는 $${sb}\\text{ km}$입니다. ${p1}에서 ${p2}${H.josa(p2, '을를')} 지나 ${p3}까지의 거리는 몇 $\\text{km}$인지 구하세요.`;
        solution = `(${p1}에서 ${p2}${H.josa(p2, '을를')} 지나 ${p3}까지의 거리) $= ${sa} + ${sb} = ${ans}(\\text{km})$이다.`;
      } else if (kind === 1) {
        const items = [
          ['감자', '고구마'],
          ['사과', '배'],
          ['토마토', '오이'],
          ['당근', '양파']
        ];
        const [i1, i2] = R.pick(items);
        question = `${name}${H.josa(name, '은는')} 시장에 가서 ${i1} $${sa}\\text{ kg}$과 ${i2} $${sb}\\text{ kg}$을 샀습니다. ${i1}${H.josa(i1, '과와')} ${i2}의 무게의 합은 몇 $\\text{kg}$인지 구하세요.`;
        solution = `(${i1}${H.josa(i1, '과와')} ${i2}의 무게의 합) $= ${sa} + ${sb} = ${ans}(\\text{kg})$이다.`;
      } else {
        const drinks = ['우유', '주스', '물', '보리차'];
        const dr = R.pick(drinks);
        question = `${name}${H.josa(name, '은는')} ${dr}${H.josa(dr, '을를')} 어제는 $${sa}\\text{ L}$를 마셨고, 오늘은 $${sb}\\text{ L}$를 마셨습니다. ${name}${H.josa(name, '이가')} 어제와 오늘 마신 ${dr}${H.josa(dr, '은는')} 모두 몇 $\\text{L}$인지 구하세요.`;
        solution = `(어제와 오늘 마신 ${dr}의 양) $= ${sa} + ${sb} = ${ans}(\\text{L})$이다.`;
      }
      return { question, answer: ans, solution };
    }
  });

  // 묶음 6: 가로 덧셈 표 빈칸 채우기 (번호 18, 19)
  T.push({
    id: 'w42306',
    name: '덧셈 표에서 빈칸 채우기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      const a1 = R.int(2, 9);
      const b1 = R.int(11 - a1, 9);
      let a2, b2;
      do {
        a2 = R.int(2, 9);
        b2 = R.int(11 - a2, 9);
      } while (a1 === a2 && b1 === b2);
      const sA1 = (a1 / 10).toFixed(1);
      const sB1 = (b1 / 10).toFixed(1);
      const sA2 = (a2 / 10).toFixed(1);
      const sB2 = (b2 / 10).toFixed(1);
      const v1 = Number(((a1 + b1) / 10).toFixed(1));
      const v2 = Number(((a2 + b2) / 10).toFixed(1));
      const correct = `㉠ $${v1}$, ㉡ $${v2}$`;
      const wrongs = [
        `㉠ $${v2}$, ㉡ $${v1}$`,
        `㉠ $${Number((v1 + 0.1).toFixed(1))}$, ㉡ $${v2}$`,
        `㉠ $${v1}$, ㉡ $${Number((v2 + 0.1).toFixed(1))}$`,
        `㉠ $${Number((v1 - 0.1).toFixed(1))}$, ㉡ $${Number((v2 - 0.1).toFixed(1))}$`,
        `㉠ $${Number((v1 + 0.2).toFixed(1))}$, ㉡ $${Number((v2 - 0.1).toFixed(1))}$`,
        `㉠ $${Number((v1 - 0.1).toFixed(1))}$, ㉡ $${v2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDiagramE143H',
          input: {
            mode: 'opTable',
            op: '+',
            rows: [
              [sA1, sB1, '㉠'],
              [sA2, sB2, '㉡']
            ]
          }
        },
        choices,
        answer,
        solution: `㉠ $= ${sA1} + ${sB1} = ${v1}$, ㉡ $= ${sA2} + ${sB2} = ${v2}$이다.`
      };
    }
  });

  // 묶음 7: 받아올림이 없는 소수 한 자리 수의 덧셈 결과 찾기 (번호 20)
  T.push({
    id: 'w42307',
    name: '소수 한 자리 수의 덧셈 결과 짝 짓기 (받아올림 없음)',
    pages: [20],
    level: 3,
    gen(R) {
      const a1 = R.int(1, 4) * 10 + R.int(1, 7);
      const b1 = R.int(0, 2) * 10 + R.int(1, 9 - (a1 % 10));
      let a2, b2;
      do {
        a2 = R.int(1, 5) * 10 + R.int(1, 7);
        b2 = R.int(1, 3) * 10 + R.int(1, 9 - (a2 % 10));
      } while (a1 + b1 === a2 + b2);

      const s1 = `${(a1 / 10).toFixed(1)} + ${(b1 / 10).toFixed(1)}`;
      const s2 = `${(a2 / 10).toFixed(1)} + ${(b2 / 10).toFixed(1)}`;
      const r1 = ((a1 + b1) / 10).toFixed(1);
      const r2 = ((a2 + b2) / 10).toFixed(1);
      const r3 = ((a1 + b1 + R.pick([1, 2, 10])) / 10).toFixed(1);

      const swap = R.int(0, 1) === 1;
      const ga = swap ? r2 : r1;
      const na = swap ? r1 : r2;
      let dv = Math.round(r3 * 10);
      while (dv === Math.round(r1 * 10) || dv === Math.round(r2 * 10)) dv += 1;
      const da = (dv / 10).toFixed(1);
      const ans1 = swap ? '나' : '가';
      const ans2 = swap ? '가' : '나';

      const correct = `(1) ${ans1}, (2) ${ans2}`;
      const all = [
        '(1) 가, (2) 나',
        '(1) 나, (2) 가',
        '(1) 가, (2) 다',
        '(1) 나, (2) 다',
        '(1) 다, (2) 가',
        '(1) 다, (2) 나'
      ];
      const wrongs = all.filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산 결과를 찾아 기호를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'table',
            headers: ['식', '계산 결과'],
            rows: [
              [`(1) ${s1}`, `가: ${ga}`],
              [`(2) ${s2}`, `나: ${na}`],
              ['', `다: ${da}`]
            ]
          }
        },
        choices,
        answer,
        solution: `(1) $${s1} = ${r1}$이므로 ${ans1}이고, (2) $${s2} = ${r2}$이므로 ${ans2}이다.`
      };
    }
  });

  // 묶음 8: 소수 한 자리 수의 덧셈 결과 찾기 (번호 21)
  T.push({
    id: 'w42308',
    name: '소수 한 자리 수의 덧셈 결과 짝 짓기',
    pages: [21],
    level: 4,
    gen(R) {
      const a1 = R.int(2, 6) * 10 + R.int(1, 8);
      const b1 = R.int(1, 3) * 10 + R.int(1, 9 - (a1 % 10));
      let a2, b2;
      do {
        a2 = R.int(1, 4) * 10 + R.int(1, 8);
        b2 = R.int(4, 8) * 10 + R.int(1, 9 - (a2 % 10));
      } while (a1 + b1 === a2 + b2);

      const s1 = `${(a1 / 10).toFixed(1)} + ${(b1 / 10).toFixed(1)}`;
      const s2 = `${(a2 / 10).toFixed(1)} + ${(b2 / 10).toFixed(1)}`;
      const r1 = ((a1 + b1) / 10).toFixed(1);
      const r2 = ((a2 + b2) / 10).toFixed(1);
      const r3 = ((a2 + b2 + R.pick([2, 10, -2])) / 10).toFixed(1);

      const swap = R.int(0, 1) === 1;
      const ga = swap ? r2 : r1;
      const na = swap ? r1 : r2;
      let dv = Math.round(r3 * 10);
      while (dv === Math.round(r1 * 10) || dv === Math.round(r2 * 10)) dv += 1;
      const da = (dv / 10).toFixed(1);
      const ans1 = swap ? '나' : '가';
      const ans2 = swap ? '가' : '나';

      const correct = `(1) ${ans1}, (2) ${ans2}`;
      const all = [
        '(1) 가, (2) 나',
        '(1) 나, (2) 가',
        '(1) 가, (2) 다',
        '(1) 나, (2) 다',
        '(1) 다, (2) 가',
        '(1) 다, (2) 나'
      ];
      const wrongs = all.filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산 결과를 찾아 기호를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'table',
            headers: ['식', '계산 결과'],
            rows: [
              [`(1) ${s1}`, `가: ${ga}`],
              [`(2) ${s2}`, `나: ${na}`],
              ['', `다: ${da}`]
            ]
          }
        },
        choices,
        answer,
        solution: `(1) $${s1} = ${r1}$이므로 ${ans1}이고, (2) $${s2} = ${r2}$이므로 ${ans2}이다.`
      };
    }
  });

  // 묶음 9: 받아올림이 없는 소수 두 자리 수의 가로 덧셈 (번호 22)
  T.push({
    id: 'w42309',
    name: '받아올림이 없는 소수 두 자리 수의 가로 덧셈',
    pages: [22],
    level: 1,
    gen(R) {
      const a1 = R.int(1, 7);
      const a2 = R.int(1, 8);
      const b1 = R.int(1, 8 - a1);
      const b2 = R.int(1, 9 - a2);
      const sa = `0.${a1}${a2}`;
      const sb = `0.${b1}${b2}`;
      const ans = Number(`0.${a1 + b1}${a2 + b2}`);
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecBoxTableE142H', input: { mode: 'box', lines: [`${sa} + ${sb}`], align: 'center' } },
        answer: ans,
        solution: `$${sa} + ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 10: 소수 한 자리 수와 소수 두 자리 수의 가로 덧셈 (번호 23, 24)
  T.push({
    id: 'w42310',
    name: '소수 한 자리 수와 소수 두 자리 수의 가로 덧셈',
    pages: [23, 24],
    level: 2,
    gen(R) {
      const a1 = R.int(1, 4);
      const a2 = R.int(1, 8);
      const b1 = R.int(1, 5);
      const b2 = R.int(1, 9 - a2);
      const b3 = R.int(1, 9);
      const sa = `${a1}.${a2}`;
      const sb = `${b1}.${b2}${b3}`;
      const ans = Number(`${a1 + b1}.${a2 + b2}${b3}`);
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecBoxTableE142H', input: { mode: 'box', lines: [`${sa} + ${sb}`], align: 'center' } },
        answer: ans,
        solution: `$${sa} + ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 11: 소수 두 자리 수의 가로 덧셈 (번호 25)
  T.push({
    id: 'w42311',
    name: '소수 두 자리 수의 가로 덧셈',
    pages: [25],
    level: 3,
    gen(R) {
      let a, b;
      do {
        a = R.int(105, 695);
        b = R.int(112, 395);
      } while (a % 10 === 0 || b % 10 === 0 || (a + b) % 10 === 0);
      const sa = (a / 100).toFixed(2);
      const sb = (b / 100).toFixed(2);
      const ans = Number(((a + b) / 100).toFixed(2));
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecBoxTableE142H', input: { mode: 'box', lines: [`${sa} + ${sb}`], align: 'center' } },
        answer: ans,
        solution: `$${sa} + ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 12: 자연수 부분이 두 자리인 소수 한 자리 수와 소수 두 자리 수의 세로 덧셈 (번호 26)
  T.push({
    id: 'w42312',
    name: '자릿수가 다른 소수의 세로 덧셈 (두 자리 자연수 부분)',
    pages: [26],
    level: 3,
    gen(R) {
      const a1 = R.int(11, 25);
      const a2 = R.int(3, 9);
      const b1 = R.int(1, 8);
      const b2 = R.int(10 - a2, 9);
      const b3 = R.int(1, 9);
      const a = a1 * 100 + a2 * 10;
      const b = b1 * 100 + b2 * 10 + b3;
      const sa = (a / 100).toFixed(1);
      const sb = (b / 100).toFixed(2);
      const ans = Number(((a + b) / 100).toFixed(2));
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecVertCalcE142H', input: { mode: 'vert', op: '+', a: sa, b: sb } },
        answer: ans,
        solution: `소수점의 자리를 맞추어 계산하면 $${sa} + ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 13: 소수 덧셈 결과의 크기 비교 (번호 27, 28)
  T.push({
    id: 'w42313',
    name: '소수 덧셈식의 크기 비교',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const twoExpr = R.int(0, 1) === 1;
      let leftStr, rightStr, leftVal, rightVal;
      if (!twoExpr) {
        let a, b;
        do {
          a = R.int(211, 689);
          b = R.int(112, 389);
        } while (a % 10 === 0 || b % 10 === 0 || (a + b) % 10 === 0);
        leftVal = a + b;
        const diff = R.pick([-15, -8, -2, 0, 2, 12, 18]);
        rightVal = leftVal + diff;
        if (rightVal % 10 === 0) rightVal += 1;
        leftStr = `${(a / 100).toFixed(2)} + ${(b / 100).toFixed(2)}`;
        rightStr = (rightVal / 100).toFixed(2);
      } else {
        let a, b, c, d;
        do {
          a = R.int(21, 89);
          b = R.int(21, 89);
          c = R.int(21, 89);
          d = R.int(21, 89);
        } while (a % 10 === 0 || b % 10 === 0 || c % 10 === 0 || d % 10 === 0 || (a + b) % 10 === 0 || (c + d) % 10 === 0);
        leftVal = a + b;
        rightVal = c + d;
        leftStr = `${(a / 100).toFixed(2)} + ${(b / 100).toFixed(2)}`;
        rightStr = `${(c / 100).toFixed(2)} + ${(d / 100).toFixed(2)}`;
      }
      const sign = leftVal > rightVal ? '>' : leftVal < rightVal ? '<' : '=';
      const correct = `$${leftStr} ${sign} ${rightStr}$`;

      const otherSigns = ['>', '=', '<'].filter(s => s !== sign);
      let w1, w2;
      do {
        w1 = R.int(21, 89);
        w2 = R.int(21, 89);
      } while (w1 % 10 === 0 || w2 % 10 === 0 || (w1 + w2) % 10 === 0);
      const sW1 = (w1 / 100).toFixed(2);
      const sW2 = (w2 / 100).toFixed(2);
      const sumW = ((w1 + w2) / 100).toFixed(2);
      const bigW = ((w1 + w2 + 12) / 100).toFixed(2);
      const smallW = ((w1 + w2 - 11) / 100).toFixed(2);

      const wrongs = [
        `$${leftStr} ${otherSigns[0]} ${rightStr}$`,
        `$${leftStr} ${otherSigns[1]} ${rightStr}$`,
        `$${sW1} + ${sW2} > ${bigW}$`,
        `$${sW1} + ${sW2} < ${smallW}$`,
        `$${sW1} + ${sW2} = ${bigW}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const lSum = (leftVal / 100).toFixed(2);
      const rSum = (rightVal / 100).toFixed(2);
      return {
        question: '계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: { mode: 'box', lines: [`${leftStr}  ○  ${rightStr}`], align: 'center' }
        },
        choices,
        answer,
        solution: `$${leftStr} = ${lSum}$이고 $${rightStr} = ${rSum}$이므로 $${leftStr} ${sign} ${rightStr}$이다.`
      };
    }
  });

  // 묶음 14: 자릿수가 다른 소수의 덧셈 문장제 (번호 29, 30)
  T.push({
    id: 'w42314',
    name: '소수 한 자리 수와 소수 두 자리 수의 덧셈 문장제',
    pages: [29, 30],
    level: 4,
    gen(R) {
      const kind = R.int(0, 1);
      if (kind === 0) {
        const a = R.int(12, 16) * 10;
        let b;
        do {
          b = R.int(11, 29);
        } while (b % 10 === 0);
        const sa = (a / 100).toFixed(1);
        const sb = (b / 100).toFixed(2);
        const ans = Number(((a + b) / 100).toFixed(2));
        const pairs = [
          ['현지', '오빠'],
          ['민수', '형'],
          ['지아', '언니'],
          ['도윤이', '누나']
        ];
        const [p1, p2] = R.pick(pairs);
        return {
          question: `${p1}의 키는 $${sa}\\text{ m}$이고, ${p1} ${p2}의 키는 ${p1}보다 $${sb}\\text{ m}$ 더 큽니다. ${p1} ${p2}의 키는 몇 $\\text{m}$인지 구하세요.`,
          answer: ans,
          solution: `(${p1} ${p2}의 키) $= ${sa} + ${sb} = ${ans}(\\text{m})$이다.`
        };
      } else {
        const a1 = R.int(3, 9);
        const a2 = R.int(2, 9);
        const a = a1 * 100 + a2 * 10;
        let b;
        do {
          b = R.int(115, 389);
        } while (b % 10 === 0 || (a + b) % 10 === 0);
        const sa = (a / 100).toFixed(1);
        const sb = (b / 100).toFixed(2);
        const ans = Number(((a + b) / 100).toFixed(2));
        const colors = [
          ['초록색', '보라색'],
          ['빨간색', '파란색'],
          ['노란색', '주황색'],
          ['분홍색', '하늘색']
        ];
        const [c1, c2] = R.pick(colors);
        return {
          question: `${c1} 테이프의 길이는 $${sa}\\text{ m}$이고, ${c2} 테이프의 길이는 ${c1} 테이프의 길이보다 $${sb}\\text{ m}$ 더 깁니다. ${c2} 테이프의 길이는 몇 $\\text{m}$인지 구하세요.`,
          answer: ans,
          solution: `(${c2} 테이프의 길이) $= ${sa} + ${sb} = ${ans}(\\text{m})$이다.`
        };
      }
    }
  });

  // 묶음 15: 두 수의 합이 1보다 큰/작은 것 찾기 (번호 31, 32)
  T.push({
    id: 'w42315',
    name: '두 소수의 합과 1의 크기 비교',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const findGreater = R.int(0, 1) === 1;
      function makePair(greater) {
        let a, b;
        do {
          const aIs1 = R.int(0, 1) === 1;
          a = aIs1 ? R.int(1, 8) * 10 : R.int(11, 89);
          b = !aIs1 ? R.int(1, 8) * 10 : R.int(11, 89);
        } while (
          (a % 10 === 0 && b % 10 === 0) ||
          (greater ? a + b <= 100 : a + b >= 100) ||
          (a + b) % 10 === 0
        );
        const sa = a % 10 === 0 ? (a / 100).toFixed(1) : (a / 100).toFixed(2);
        const sb = b % 10 === 0 ? (b / 100).toFixed(1) : (b / 100).toFixed(2);
        return { expr: `$${sa} + ${sb}$`, sum: ((a + b) / 100).toFixed(2) };
      }

      const target = makePair(findGreater);
      const wrongs = [];
      const seen = new Set([target.sum]);
      while (wrongs.length < 5) {
        const p = makePair(!findGreater);
        if (!seen.has(p.sum)) {
          seen.add(p.sum);
          wrongs.push(p.expr);
        }
      }
      const { choices, answer } = H.choices(R, target.expr, wrongs);
      const word = findGreater ? '큰' : '작은';
      return {
        question: `두 수의 합이 $1$보다 ${word} 것을 고르세요.`,
        choices,
        answer,
        solution: `${target.expr} $= ${target.sum}$이므로 두 수의 합이 $1$보다 ${word} 것은 ${target.expr}이다.`
      };
    }
  });

  // 묶음 16, 17, 18 중 1보다 작은 소수 한 자리 수의 가로 뺄셈 (번호 33, 34, 36, 37)
  T.push({
    id: 'w42316',
    name: '1보다 작은 소수 한 자리 수의 가로 뺄셈',
    pages: [33, 34, 36, 37],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(1, a - 1);
      const sa = `0.${a}`;
      const sb = `0.${b}`;
      const ans = Number(`0.${a - b}`);
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecBoxTableE142H', input: { mode: 'box', lines: [`${sa} − ${sb}`], align: 'center' } },
        answer: ans,
        solution: `$${sa} - ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 17 중 받아내림이 없는 소수 한 자리 수의 가로 뺄셈 (번호 35)
  T.push({
    id: 'w42317',
    name: '받아내림이 없는 소수 한 자리 수의 가로 뺄셈',
    pages: [35],
    level: 1,
    gen(R) {
      const a1 = R.int(2, 9);
      const a2 = R.int(2, 9);
      const b1 = R.int(1, a1 - 1);
      const b2 = R.int(1, a2 - 1);
      const sa = `${a1}.${a2}`;
      const sb = `${b1}.${b2}`;
      const ans = Number(`${a1 - b1}.${a2 - b2}`);
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecBoxTableE142H', input: { mode: 'box', lines: [`${sa} − ${sb}`], align: 'center' } },
        answer: ans,
        solution: `$${sa} - ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 19, 21: 받아내림이 있는 소수 한 자리 수의 세로 뺄셈 (번호 38, 39, 41)
  T.push({
    id: 'w42318',
    name: '받아내림이 있는 소수 한 자리 수의 세로 뺄셈',
    pages: [38, 39, 41],
    level: 2,
    gen(R) {
      const a1 = R.int(1, 5);
      const a2 = R.int(1, 8);
      const b1 = R.int(0, a1 - 1);
      const b2 = R.int(a2 + 1, 9);
      const a = a1 * 10 + a2;
      const b = b1 * 10 + b2;
      const sa = (a / 10).toFixed(1);
      const sb = (b / 10).toFixed(1);
      const ans = Number(((a - b) / 10).toFixed(1));
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecVertCalcE142H', input: { mode: 'vert', op: '-', a: sa, b: sb } },
        answer: ans,
        solution: `$${sa} - ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 20: 소수 한 자리 수의 덧셈과 뺄셈 세로셈 (번호 40)
  T.push({
    id: 'w42319',
    name: '소수 한 자리 수의 세로 덧셈과 뺄셈',
    pages: [40],
    level: 2,
    gen(R) {
      const op = R.pick(['+', '-']);
      let a1, a2, b2;
      if (op === '+') {
        a1 = R.int(1, 7);
        a2 = R.int(2, 9);
        b2 = R.int(11 - a2, 9);
      } else {
        a1 = R.int(2, 8);
        a2 = R.int(1, 8);
        b2 = R.int(a2 + 1, 9);
      }
      const a = a1 * 10 + a2;
      const b = b2;
      const sa = (a / 10).toFixed(1);
      const sb = (b / 10).toFixed(1);
      const res = op === '+' ? a + b : a - b;
      const ans = Number((res / 10).toFixed(1));
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecVertCalcE142H', input: { mode: 'vert', op, a: sa, b: sb } },
        answer: ans,
        solution: `$${sa} ${op} ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 22: 설명하는 수 구하기 - 얼마보다 얼마만큼 더 작은 수 (번호 42, 43)
  T.push({
    id: 'w42320',
    name: '얼마보다 얼마만큼 더 작은 수 구하기',
    pages: [42, 43],
    level: 4,
    gen(R) {
      const a1 = R.int(3, 9);
      const a2 = R.int(1, 8);
      const b1 = R.int(1, a1 - 1);
      const b2 = R.int(a2 + 1, 9);
      const a = a1 * 10 + a2;
      const b = b1 * 10 + b2;
      const sa = (a / 10).toFixed(1);
      const sb = (b / 10).toFixed(1);
      const ans = Number(((a - b) / 10).toFixed(1));
      return {
        question: '설명하는 수를 구하세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: { mode: 'box', lines: [`${sa}보다 ${sb}만큼 더 작은 수`], align: 'center' }
        },
        answer: ans,
        solution: `$${sa}$보다 $${sb}$만큼 더 작은 수는 $${sa} - ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 23: 소수 한 자리 수의 뺄셈 문장제 (번호 44, 45, 46, 47)
  T.push({
    id: 'w42321',
    name: '소수 한 자리 수의 뺄셈 문장제',
    pages: [44, 45, 46, 47],
    level: 4,
    gen(R) {
      const kind = R.int(0, 2);
      const names = ['동민', '성수', '지효', '민지', '준서', '하율'];
      const who = R.pick(names);
      const name = (who.charCodeAt(who.length - 1) - 44032) % 28 ? who + '이' : who;
      if (kind === 0) {
        const total = R.pick([1, 2, 3]);
        const used = R.int(1, 9);
        const sUsed = (used / 10).toFixed(1);
        const ans = Number(((total * 10 - used) / 10).toFixed(1));
        const items = ['테이프', '리본', '색테이프', '노끈'];
        const item = R.pick(items);
        return {
          question: `${name}는 $${total}\\text{ m}$짜리 ${item}에서 $${sUsed}\\text{ m}$를 잘라 썼습니다. 남은 ${item}${H.josa(item, '은는')} 몇 $\\text{m}$인지 구하세요.`,
          answer: ans,
          solution: `(남은 ${item}의 길이) $= ${total} - ${sUsed} = ${ans}(\\text{m})$이다.`
        };
      } else if (kind === 1) {
        const a = R.int(4, 9);
        const b = R.int(1, a - 1);
        const sa = (a / 10).toFixed(1);
        const sb = (b / 10).toFixed(1);
        const ans = Number(((a - b) / 10).toFixed(1));
        const foods = [
          ['우유', '빵'],
          ['식용유', '튀김'],
          ['주스', '화채']
        ];
        const [f1, f2] = R.pick(foods);
        return {
          question: `$${sa}\\text{ L}$짜리 ${f1}${H.josa(f1, '을를')} 사서 그중 $${sb}\\text{ L}$로 ${f2}${H.josa(f2, '을를')} 만들었습니다. 남은 ${f1}${H.josa(f1, '은는')} 몇 $\\text{L}$인지 구하세요.`,
          answer: ans,
          solution: `(남은 ${f1}의 양) $= ${sa} - ${sb} = ${ans}(\\text{L})$이다.`
        };
      } else {
        const w1 = R.int(231, 328);
        const diff = R.int(11, 39);
        const w2 = w1 + diff;
        if (w1 % 10 === 0 || w2 % 10 === 0 || diff % 10 === 0) {
          return this.gen(R);
        }
        const sw1 = (w1 / 10).toFixed(1);
        const sw2 = (w2 / 10).toFixed(1);
        const ans = Number((diff / 10).toFixed(1));
        return {
          question: `${name}는 $3$학년 때 몸무게가 $${sw1}\\text{ kg}$이었고, $4$학년이 되어 몸무게를 재어 보니 $${sw2}\\text{ kg}$이 되었습니다. ${name}는 $3$학년 때보다 몸무게가 몇 $\\text{kg}$ 늘었는지 구하세요.`,
          answer: ans,
          solution: `(늘어난 몸무게) $= ${sw2} - ${sw1} = ${ans}(\\text{kg})$이다.`
        };
      }
    }
  });

  // 묶음 24: 0.1의 개수로 소수 한 자리 수의 뺄셈하기 (번호 48, 49)
  T.push({
    id: 'w42322',
    name: '0.1의 개수를 이용한 소수 한 자리 수의 뺄셈',
    pages: [48, 49],
    level: 3,
    gen(R) {
      const a = R.int(3, 9);
      const b = R.int(1, a - 1);
      const c = a - b;
      const sa = (a / 10).toFixed(1);
      const sb = (b / 10).toFixed(1);
      const sc = (c / 10).toFixed(1);

      const correct = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$, ㉣ $${sc}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$, ㉣ $${c}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${c}$, ㉣ $${sc}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${a + b}$, ㉣ $${((a + b) / 10).toFixed(1)}$`,
        `㉠ $${a * 10}$, ㉡ $${b * 10}$, ㉢ $${c * 10}$, ㉣ $${sc}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c + 1}$, ㉣ $${((c + 1) / 10).toFixed(1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecVertE143H',
          input: {
            mode: 'unitSplit',
            op: '-',
            a: sa,
            b: sb,
            unit: '0.1',
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `$${sa}$은 $0.1$이 $${a}$개, $${sb}$는 $0.1$이 $${b}$개이므로 빼면 $0.1$이 $${c}$개이다. 따라서 $${sa} - ${sb} = ${sc}$이다.`
      };
    }
  });

  // 묶음 25: 0.01의 개수로 소수 두 자리 수의 뺄셈하기 (번호 50, 51)
  T.push({
    id: 'w42323',
    name: '0.01의 개수를 이용한 소수 두 자리 수의 뺄셈',
    pages: [50, 51],
    level: 3,
    gen(R) {
      const aIsTenth = R.int(0, 1) === 1;
      let a, b;
      if (aIsTenth) {
        a = R.int(4, 9) * 10;
        do {
          b = R.int(11, a - 11);
        } while (b % 10 === 0);
      } else {
        do {
          a = R.int(41, 98);
        } while (a % 10 === 0);
        b = R.int(1, Math.floor(a / 10) - 1) * 10;
      }
      const c = a - b;
      const sa = aIsTenth ? (a / 100).toFixed(1) : (a / 100).toFixed(2);
      const sb = aIsTenth ? (b / 100).toFixed(2) : (b / 100).toFixed(1);
      const sc = (c / 100).toFixed(2);

      const correct = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$, ㉣ $${sc}$`;
      const aWrong = aIsTenth ? a / 10 : a;
      const bWrong = aIsTenth ? b : b / 10;
      const wrongs = [
        `㉠ $${aWrong}$, ㉡ $${bWrong}$, ㉢ $${c}$, ㉣ $${sc}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$, ㉣ $${c}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${c}$, ㉣ $${sc}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c + 10}$, ㉣ $${((c + 10) / 100).toFixed(2)}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${a + b}$, ㉣ $${((a + b) / 100).toFixed(2)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecVertE143H',
          input: {
            mode: 'unitSplit',
            op: '-',
            a: sa,
            b: sb,
            unit: '0.01',
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `$${sa}$는 $0.01$이 $${a}$개, $${sb}$는 $0.01$이 $${b}$개이므로 빼면 $0.01$이 $${c}$개이다. 따라서 $${sa} - ${sb} = ${sc}$이다.`
      };
    }
  });

  // 묶음 26: 받아내림이 없는 소수 두 자리 수의 세로 뺄셈 (번호 52, 53)
  T.push({
    id: 'w42324',
    name: '받아내림이 없는 소수 두 자리 수의 세로 뺄셈',
    pages: [52, 53],
    level: 2,
    gen(R) {
      const hasWhole = R.int(0, 1) === 1;
      const a0 = hasWhole ? R.int(2, 9) : 0;
      const b0 = hasWhole ? R.int(1, a0 - 1) : 0;
      const a1 = R.int(2, 9);
      const b1 = R.int(1, a1 - 1);
      const a2 = R.int(2, 9);
      const b2 = R.int(1, a2 - 1);
      const sa = `${a0}.${a1}${a2}`;
      const sb = `${b0}.${b1}${b2}`;
      const ans = Number(`${a0 - b0}.${a1 - b1}${a2 - b2}`);
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecVertCalcE142H', input: { mode: 'vert', op: '-', a: sa, b: sb } },
        answer: ans,
        solution: `$${sa} - ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 27 중 받아내림이 있는 소수 두 자리 수의 세로 뺄셈 (번호 54, 58, 59)
  T.push({
    id: 'w42325',
    name: '받아내림이 있는 소수 두 자리 수의 세로 뺄셈',
    pages: [54, 58, 59],
    level: 3,
    gen(R) {
      const a0 = R.int(2, 9);
      const b0 = R.int(1, a0 - 1);
      const a1 = R.int(2, 9);
      const b1 = R.int(1, a1 - 1);
      const a2 = R.int(1, 8);
      const b2 = R.int(a2 + 1, 9);
      const a = a0 * 100 + a1 * 10 + a2;
      const b = b0 * 100 + b1 * 10 + b2;
      const sa = (a / 100).toFixed(2);
      const sb = (b / 100).toFixed(2);
      const ans = Number(((a - b) / 100).toFixed(2));
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecVertCalcE142H', input: { mode: 'vert', op: '-', a: sa, b: sb } },
        answer: ans,
        solution: `$${sa} - ${sb} = ${ans}$이다.`
      };
    }
  });

  // 묶음 27 중 소수 한 자리 수에서 소수 두 자리 수를 빼는 세로 뺄셈 (번호 55, 56, 57)
  T.push({
    id: 'w42326',
    name: '소수 한 자리 수와 소수 두 자리 수의 세로 뺄셈',
    pages: [55, 56, 57],
    level: 3,
    gen(R) {
      const a1 = R.int(3, 9);
      const b1 = R.int(1, a1 - 2);
      const b2 = R.int(1, 9);
      const a = a1 * 10;
      const b = b1 * 10 + b2;
      const sa = (a / 100).toFixed(1);
      const sb = (b / 100).toFixed(2);
      const ans = Number(((a - b) / 100).toFixed(2));
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawDecVertCalcE142H', input: { mode: 'vert', op: '-', a: sa, b: sb } },
        answer: ans,
        solution: `$${sa}$을 $${(a / 100).toFixed(2)}$로 생각하여 계산하면 $${sa} - ${sb} = ${ans}$이다.`
      };
    }
  });

  return {
    unit: 'w423',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w423',e)}}
