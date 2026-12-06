// ---- w302
if(!CALLS['w302']){CALLS['w302']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2, 3, 4) - 4단계: 받아올림이 두 번 또는 세 번 있는 세 자리 수의 덧셈 문장제
  T.push({
    id: 'w30201',
    name: '받아올림이 여러 번 있는 세 자리 수의 덧셈 문장제',
    pages: [1, 2, 3, 4],
    level: 4,
    gen(R) {
      const a1 = R.int(2, 6), a2 = R.int(3, 8), a3 = R.int(4, 9);
      const b1 = R.int(1, 8 - a1), b2 = R.int(10 - a2, 9), b3 = R.int(10 - a3, 9);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a + b;

      const names = ['지희', '선주', '민준', '서연', '하윤', '도윤'];
      const name = R.pick(names);
      const templates = [
        {
          q: `분식집에서 떡볶이를 어제는 $${a}$접시 팔았고, 오늘은 $${b}$접시 팔았습니다. 이틀 동안 판 떡볶이는 모두 몇 접시인지 구하세요.`,
          u: '접시'
        },
        {
          q: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 학교 도서실에는 위인전이 $${a}$권, 동화책이 $${b}$권 있습니다. 도서실에 있는 위인전과 동화책은 모두 몇 권인지 구하세요.`,
          u: '권'
        },
        {
          q: `${name}${H.josa(name, '은는') === '은' ? '이의' : '의'} 저금 통장에는 지난 달에 $${a}$원, 이번 달에 $${b}$원의 이자가 붙었습니다. 두 달 동안의 이자는 모두 얼마인지 구하세요.`,
          u: '원'
        },
        {
          q: `과수원에서 사과를 어제는 $${a}$개, 오늘은 $${b}$개 땄습니다. 이틀 동안 딴 사과는 모두 몇 개인지 구하세요.`,
          u: '개'
        }
      ];
      const item = R.pick(templates);

      return {
        question: item.q,
        answer: ans,
        solution: `$${a} + ${b} = ${ans}$(${item.u})이다.`
      };
    }
  });

  // 묶음 2 (번호 5, 6, 7, 8) - 3단계: 받아올림을 잊은 틀린 세로셈 고치기
  T.push({
    id: 'w30202',
    name: '틀린 세 자리 수의 덧셈 세로셈 바르게 계산하기',
    pages: [5, 6, 7, 8],
    level: 3,
    gen(R) {
      const a1 = R.int(3, 7), a2 = R.int(4, 8), a3 = R.int(4, 9);
      const b1 = R.int(2, 6), b2 = R.int(10 - a2, 9), b3 = R.int(10 - a3, 9);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a + b;
      // 백의 자리나 십의 자리 받아올림을 빠뜨린 오답 생성
      const forgetH = R.int(0, 1) === 0;
      const wrongSum = forgetH ? ans - 100 : ans - 10;

      return {
        question: '계산에서 틀린 곳을 찾아 바르게 계산한 값을 구하세요.',
        figure: {
          tool: 'drawAddCalcE60H',
          input: {
            mode: 'wrongVertical',
            a: a,
            b: b,
            wrong: wrongSum
          }
        },
        answer: ans,
        solution: `받아올림한 수를 더하지 않아 계산이 틀렸으므로 바르게 계산하면 $${a} + ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 3 (번호 9) - 4단계: 숫자 카드로 만든 가장 큰 세 자리 수와 가장 작은 세 자리 수의 합
  T.push({
    id: 'w30203',
    name: '숫자 카드로 만든 가장 큰 수와 가장 작은 수의 합',
    pages: [9],
    level: 4,
    gen(R) {
      const digits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const sorted = digits.slice().sort((x, y) => y - x);
      const maxNum = sorted[0] * 100 + sorted[1] * 10 + sorted[2];
      const minNum = sorted[2] * 100 + sorted[1] * 10 + sorted[0];
      const ans = maxNum + minNum;
      const colors = R.sample(['초록', '주황', '분홍', '파랑', '노랑', '보라'], 3);

      return {
        question: '숫자 카드를 한 번씩만 사용하여 세 자리 수를 만들려고 합니다. 만들 수 있는 가장 큰 수와 가장 작은 수의 합을 구하세요.',
        figure: {
          tool: 'drawNumberCardsE10H',
          input: {
            mode: 'cards',
            numbers: digits,
            colors: colors
          }
        },
        answer: ans,
        solution: `만들 수 있는 가장 큰 수는 $${maxNum}$이고 가장 작은 수는 $${minNum}$이므로 두 수의 합은 $${maxNum} + ${minNum} = ${ans}$이다.`
      };
    }
  });

  // 묶음 4 (번호 10) - 2단계: 받아올림이 없는 세 자리 수의 가로셈
  T.push({
    id: 'w30204',
    name: '받아올림이 없는 세 자리 수의 가로셈',
    pages: [10],
    level: 2,
    gen(R) {
      const a1 = R.int(1, 7), a2 = R.int(1, 7), a3 = R.int(1, 7);
      const b1 = R.int(1, 9 - a1), b2 = R.int(1, 9 - a2), b3 = R.int(1, 9 - a3);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a + b;

      return {
        question: '계산해 보세요.',
        figure: {
          tool: 'drawAddDiagramE61H',
          input: {
            mode: 'singleEq',
            text: `${a} + ${b}`
          }
        },
        answer: ans,
        solution: `$${a} + ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 5 (번호 11, 12, 13) - 2단계: 받아올림이 없는 세 자리 수의 세로셈
  T.push({
    id: 'w30205',
    name: '받아올림이 없는 세 자리 수의 세로셈',
    pages: [11, 12, 13],
    level: 2,
    gen(R) {
      const a1 = R.int(2, 6), a2 = R.int(1, 7), a3 = R.int(1, 7);
      const b1 = R.int(1, 9 - a1), b2 = R.int(1, 9 - a2), b3 = R.int(1, 9 - a3);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a + b;

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawVertAddE61H',
          input: {
            mode: 'normal',
            a: a,
            b: b
          }
        },
        answer: ans,
        solution: `각 자리 수를 맞추어 더하면 $${a} + ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 6 (번호 14, 15) - 3단계: 가로·세로 덧셈 격자표 빈칸 채우기
  T.push({
    id: 'w30206',
    name: '가로와 세로로 더하는 덧셈표 빈칸 채우기',
    pages: [14, 15],
    level: 3,
    gen(R) {
      const a11 = R.int(2, 5) * 100 + R.int(1, 4) * 10 + R.int(1, 4);
      const a12 = R.int(1, 4) * 100 + R.int(1, 5) * 10 + R.int(1, 5);
      const a21 = R.int(2, 4) * 100 + R.int(1, 5) * 10 + R.int(1, 4);
      const a22 = R.int(2, 4) * 100 + R.int(1, 4) * 10 + R.int(1, 4);

      const g1 = a11 + a12;
      const g2 = a21 + a22;
      const g3 = a11 + a21;
      const g4 = a12 + a22;

      const correct = `${g1}, ${g2}, ${g3}, ${g4}`;
      const wrongs = [
        `${g1 + 10}, ${g2}, ${g3}, ${g4}`,
        `${g1}, ${g2 - 10}, ${g3}, ${g4}`,
        `${g1}, ${g2}, ${g3 + 10}, ${g4}`,
        `${g1}, ${g2}, ${g3}, ${g4 + 10}`,
        `${g3}, ${g4}, ${g1}, ${g2}`,
        `${g1 + 1}, ${g2 - 1}, ${g3}, ${g4}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCalcDiagramE63H',
          input: {
            mode: 'gridOp',
            topOp: '+',
            leftOp: '+',
            cells: [
              [a11, a12, '㉠'],
              [a21, a22, '㉡'],
              ['㉢', '㉣', null]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $= ${a11} + ${a12} = ${g1}$, ㉡ $= ${a21} + ${a22} = ${g2}$, ㉢ $= ${a11} + ${a21} = ${g3}$, ㉣ $= ${a12} + ${a22} = ${g4}$이다.`
      };
    }
  });

  // 묶음 7 (번호 16, 17) - 4단계: 받아올림이 없는 세 자리 수의 덧셈 문장제
  T.push({
    id: 'w30207',
    name: '받아올림이 없는 세 자리 수의 덧셈 문장제',
    pages: [16, 17],
    level: 4,
    gen(R) {
      const a1 = R.int(2, 5), a2 = R.int(1, 6), a3 = R.int(1, 6);
      const b1 = R.int(2, 9 - a1), b2 = R.int(1, 9 - a2), b3 = R.int(1, 9 - a3);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a + b;

      const names = ['지영', '수민', '현우', '서윤', '태호'];
      const name = R.pick(names);
      const templates = [
        {
          q: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 반 학급 문고에서 동화책이 $${a}$권, 위인전이 $${b}$권 있습니다. ${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 반에 있는 동화책과 위인전은 모두 몇 권인지 구하세요.`,
          u: '권'
        },
        {
          q: `수학여행을 신청한 남자 어린이는 $${a}$명, 여자 어린이는 $${b}$명입니다. 수학여행을 신청한 어린이는 모두 몇 명인지 구하세요.`,
          u: '명'
        },
        {
          q: `식물원에 장미가 $${a}$송이, 튤립이 $${b}$송이 피었습니다. 식물원에 핀 장미와 튤립은 모두 몇 송이인지 구하세요.`,
          u: '송이'
        }
      ];
      const item = R.pick(templates);

      return {
        question: item.q,
        answer: ans,
        solution: `$${a} + ${b} = ${ans}$(${item.u})이다.`
      };
    }
  });

  // 묶음 8 (번호 18, 19) - 3단계: 수 모형을 보고 받아올림이 한 번 있는 세 자리 수의 덧셈하기
  T.push({
    id: 'w30208',
    name: '수 모형을 보고 받아올림이 한 번 있는 덧셈하기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      const carryOnes = R.int(0, 1) === 0;
      const a1 = R.int(1, 5), b1 = R.int(1, 8 - a1);
      let a2, b2, a3, b3;
      if (carryOnes) {
        a2 = R.int(1, 4);
        b2 = R.int(1, 8 - a2);
        a3 = R.int(4, 8);
        b3 = R.int(10 - a3, 9);
      } else {
        a2 = R.int(4, 8);
        b2 = R.int(10 - a2, 9);
        a3 = R.int(1, 5);
        b3 = R.int(1, 9 - a3);
      }
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a + b;
      const mode = R.pick(['stacked', 'side']);
      const color = R.pick(['파랑', '초록', '분홍', '주황']);

      return {
        question: '수 모형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawBlocksAddE61H',
          input: {
            mode: mode,
            a: a,
            b: b,
            color: color
          }
        },
        answer: ans,
        solution: `수 모형을 모두 합하면 $${a} + ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 9, 10 (번호 20, 21, 22, 23) - 1단계: 받아올림이 한 번 있는 세 자리 수의 세로셈
  T.push({
    id: 'w30209',
    name: '받아올림이 한 번 있는 세 자리 수의 세로셈',
    pages: [20, 21, 22, 23],
    level: 1,
    gen(R) {
      const carryTens = R.int(0, 1) === 0;
      const a1 = R.int(2, 5), b1 = R.int(1, 8 - a1);
      let a2, b2, a3, b3;
      if (carryTens) {
        a2 = R.int(4, 8);
        b2 = R.int(10 - a2, 9);
        a3 = R.int(1, 5);
        b3 = R.int(1, 9 - a3);
      } else {
        a2 = R.int(1, 4);
        b2 = R.int(1, 8 - a2);
        a3 = R.int(4, 8);
        b3 = R.int(10 - a3, 9);
      }
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a + b;
      const boxed = R.int(0, 1) === 0;

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawVertAddE61H',
          input: {
            mode: 'normal',
            a: a,
            b: b,
            boxed: boxed
          }
        },
        answer: ans,
        solution: `$${a} + ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 11 (번호 24, 25) - 4단계: 세 자리 수의 덧셈식 중에서 계산 결과가 가장 큰 것 찾기
  T.push({
    id: 'w30210',
    name: '세 자리 수의 덧셈 결과 비교하기',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const sums = R.sample([735, 748, 759, 769, 773, 784, 788, 796, 815, 827, 839], 5);
      const maxSum = Math.max(...sums);

      const makePair = (s) => {
        const h = Math.floor(s / 100), t = Math.floor((s % 100) / 10), o = s % 10;
        const a1 = R.int(2, h - 2), b1 = h - a1;
        const a2 = R.int(1, t - 1), b2 = t - a2;
        const a3 = R.int(1, o - 1), b3 = o - a3;
        return [`${a1 * 100 + a2 * 10 + a3} + ${b1 * 100 + b2 * 10 + b3}`, s];
      };

      const pairs = sums.map(makePair);
      const correctPair = pairs.find(p => p[1] === maxSum);
      const wrongPairs = pairs.filter(p => p[1] !== maxSum).map(p => `$${p[0]}$`);
      const ch = H.choices(R, `$${correctPair[0]}$`, wrongPairs);

      return {
        question: '계산 결과가 가장 큰 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `각 식을 계산하면 ${pairs.map(p => `$${p[0]} = ${p[1]}$`).join(', ')}이므로 계산 결과가 가장 큰 것은 $${correctPair[0]}$이다.`
      };
    }
  });

  // 묶음 12 (번호 26, 27) - 2단계: 수 모형을 보고 받아올림이 두 번 있는 세 자리 수의 덧셈하기
  T.push({
    id: 'w30211',
    name: '수 모형을 보고 받아올림이 두 번 있는 덧셈하기',
    pages: [26, 27],
    level: 2,
    gen(R) {
      const a1 = R.int(1, 4), b1 = R.int(1, 7 - a1);
      const a2 = R.int(4, 8), b2 = R.int(10 - a2, 9);
      const a3 = R.int(4, 8), b3 = R.int(10 - a3, 9);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a + b;
      const useCarryMode = R.int(0, 1) === 0;

      return {
        question: '수 모형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: useCarryMode
          ? {
              tool: 'drawAddVisualE60H',
              input: {
                mode: 'base10Carry',
                a: a,
                b: b
              }
            }
          : {
              tool: 'drawBlocksAddE61H',
              input: {
                mode: 'side',
                a: a,
                b: b,
                color: R.pick(['파랑', '초록', '주황'])
              }
            },
        answer: ans,
        solution: `일 모형끼리, 십 모형끼리 받아올림하여 더하면 $${a} + ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 13, 14 (번호 28, 29) - 1단계: 받아올림이 두 번 있는 세 자리 수의 가로셈
  T.push({
    id: 'w30212',
    name: '받아올림이 두 번 있는 세 자리 수의 가로셈',
    pages: [28, 29],
    level: 1,
    gen(R) {
      const a1 = R.int(2, 5), b1 = R.int(1, 7 - a1);
      const a2 = R.int(4, 8), b2 = R.int(10 - a2, 9);
      const a3 = R.int(4, 8), b3 = R.int(10 - a3, 9);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a + b;

      return {
        question: `계산을 하세요.\n$${a} + ${b} =$ □`,
        answer: ans,
        solution: `$${a} + ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 15 (번호 30, 31) - 3단계: 두 덧셈식의 계산 결과 크기 비교하기
  T.push({
    id: 'w30213',
    name: '두 덧셈식의 계산 결과 크기 비교하기',
    pages: [30, 31],
    level: 3,
    gen(R) {
      const a1 = R.int(1, 4) * 100 + R.int(4, 8) * 10 + R.int(4, 8);
      const b1 = R.int(2, 4) * 100 + R.int(3, 8) * 10 + R.int(4, 9);
      const sum1 = a1 + b1;

      const rel = R.pick(['<', '=', '>']);
      let a2, b2, sum2;
      if (rel === '=') {
        const diff = Math.min(R.int(1, 2) * 100 + R.int(1, 3) * 10 + R.int(1, 4), b1 - 111);
        a2 = a1 + diff;
        b2 = b1 - diff;
        sum2 = sum1;
      } else {
        a2 = R.int(1, 4) * 100 + R.int(4, 8) * 10 + R.int(4, 8);
        b2 = R.int(2, 4) * 100 + R.int(3, 8) * 10 + R.int(4, 9);
        sum2 = a2 + b2;
        if (sum1 === sum2) {
          b2 += 12;
          sum2 += 12;
        }
      }

      const trueSign = sum1 > sum2 ? '>' : sum1 < sum2 ? '<' : '=';
      const wrongSign1 = trueSign === '>' ? '<' : '>';
      const wrongSign2 = trueSign === '=' ? '<' : '=';

      const c1 = R.int(200, 499) + R.int(200, 499);
      const correct = `$${a1} + ${b1} ${trueSign} ${a2} + ${b2}$`;
      const wrongs = [...new Set([
        ...['<', '=', '>'].filter(x => x !== trueSign).map(x => `$${a1} + ${b1} ${x} ${a2} + ${b2}$`),
        `$${a1} + ${b1} = ${sum1 + 10}$`,
        `$${a2} + ${b2} = ${sum2 - 10}$`,
        `$${a1} + ${b1} = ${sum1 - 10}$`,
      ])];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawAddCalcE60H',
          input: {
            mode: 'compareCircle',
            left: `${a1} + ${b1}`,
            right: `${a2} + ${b2}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} + ${b1} = ${sum1}$, $${a2} + ${b2} = ${sum2}$이므로 $${a1} + ${b1} ${trueSign} ${a2} + ${b2}$이다.`
      };
    }
  });

  // 묶음 16 (번호 32, 33, 34, 35) - 2단계: 수 모형을 보고 받아내림이 없는 세 자리 수의 뺄셈하기
  T.push({
    id: 'w30214',
    name: '수 모형을 보고 받아내림이 없는 뺄셈하기',
    pages: [32, 33, 34, 35],
    level: 2,
    gen(R) {
      const h = R.int(3, 7), t = R.int(3, 8), o = R.int(3, 8);
      const subH = R.int(1, h - 1), subT = R.int(1, t - 1), subO = R.int(1, o - 1);
      const a = h * 100 + t * 10 + o;
      const b = subH * 100 + subT * 10 + subO;
      const ans = a - b;
      const useE63 = R.int(0, 1) === 0;

      return {
        question: '수 모형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: useE63
          ? {
              tool: 'drawSubBlocksE63H',
              input: {
                mode: 'single',
                h: h,
                t: t,
                o: o,
                subH: subH,
                subT: subT,
                subO: subO,
                eq: `${a} − ${b} = □`
              }
            }
          : {
              tool: 'drawSubBlocksE62H',
              input: {
                mode: 'simple',
                a: a,
                b: b
              }
            },
        answer: ans,
        solution: `백 모형 $${subH}$개, 십 모형 $${subT}$개, 일 모형 $${subO}$개를 덜어 내면 $${a} - ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 17, 18, 19, 20 (번호 36, 37, 38, 39, 40, 41, 42, 43) - 1단계: 받아내림이 없는 세 자리 수의 뺄셈 세로셈
  T.push({
    id: 'w30215',
    name: '받아내림이 없는 세 자리 수의 뺄셈 세로셈',
    pages: [36, 37, 38, 39, 40, 41, 42, 43],
    level: 1,
    gen(R) {
      const a1 = R.int(4, 9), a2 = R.int(3, 9), a3 = R.int(2, 9);
      const b1 = R.int(1, a1 - 1), b2 = R.int(1, a2 - 1), b3 = R.int(1, a3);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a - b;
      const boxed = R.int(0, 1) === 0;

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawSubVertE62H',
          input: {
            mode: 'single',
            a: [a1, a2, a3],
            b: [b1, b2, b3],
            boxed: boxed
          }
        },
        answer: ans,
        solution: `각 자리 수를 맞추어 빼면 $${a} - ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 21 (번호 44, 45, 46, 47, 48, 49) - 1단계: 받아내림이 없는 세 자리 수의 뺄셈 가로셈
  T.push({
    id: 'w30216',
    name: '받아내림이 없는 세 자리 수의 뺄셈 가로셈',
    pages: [44, 45, 46, 47, 48, 49],
    level: 1,
    gen(R) {
      const a1 = R.int(3, 9), a2 = R.int(3, 9), a3 = R.int(3, 9);
      const b1 = R.int(1, a1 - 1), b2 = R.int(1, a2 - 1), b3 = R.int(1, a3 - 1);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a - b;

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawEquationE07H',
          input: {
            mode: 'singleEq',
            text: `${a} − ${b}`
          }
        },
        answer: ans,
        solution: `$${a} - ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 22-1 (번호 50) - 3단계: 화살표 연산 도식에서 빈칸 ㉠, ㉡ 구하기
  T.push({
    id: 'w30217',
    name: '화살표 덧셈과 뺄셈 도식 계산하기',
    pages: [50],
    level: 3,
    gen(R) {
      const s1 = R.int(2, 4), s2 = R.int(4, 8), s3 = R.int(4, 8);
      const a1 = R.int(3, 8 - s1), a2 = R.int(10 - s2, 9), a3 = R.int(10 - s3, 9);
      const start = s1 * 100 + s2 * 10 + s3;
      const addVal = a1 * 100 + a2 * 10 + a3;
      const g1 = start + addVal;

      const m1 = Math.floor(g1 / 100), m2 = Math.floor((g1 % 100) / 10), m3 = g1 % 10;
      const b1 = R.int(1, m1 - 1), b2 = R.int(1, Math.max(1, m2)), b3 = R.int(1, Math.max(1, m3));
      const subVal = b1 * 100 + b2 * 10 + b3;
      const g2 = g1 - subVal;

      const correct = `${g1}, ${g2}`;
      const wrongs = [
        `${g1 - 10}, ${g2 - 10}`,
        `${g1 + 10}, ${g2}`,
        `${g1}, ${g2 + 10}`,
        `${g1 - 100}, ${g2 - 100}`,
        `${g1}, ${g2 - 20}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubDiagramE36H',
          input: {
            mode: 'flow',
            start: start,
            steps: [
              { op: `+${addVal}`, val: '㉠' },
              { op: `−${subVal}`, val: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $= ${start} + ${addVal} = ${g1}$, ㉡ $= ${g1} - ${subVal} = ${g2}$이다.`
      };
    }
  });

  // 묶음 22-2 (번호 51) - 3단계: 띠 연산 도식에서 빈칸 ㉠, ㉡ 구하기
  T.push({
    id: 'w30218',
    name: '띠 모양 뺄셈과 덧셈 도식 계산하기',
    pages: [51],
    level: 3,
    gen(R) {
      const s1 = R.int(5, 8), s2 = R.int(4, 8), s3 = R.int(3, 8);
      const b1 = R.int(2, s1 - 2), b2 = R.int(1, s2 - 1), b3 = R.int(1, s3 - 1);
      const start = s1 * 100 + s2 * 10 + s3;
      const subVal = b1 * 100 + b2 * 10 + b3;
      const g1 = start - subVal;

      const addVal = R.int(1, 3) * 100 + R.int(2, 6) * 10 + R.int(2, 7);
      const g2 = g1 + addVal;

      const correct = `${g1}, ${g2}`;
      const wrongs = [
        `${g1 + 10}, ${g2 + 10}`,
        `${g1 - 10}, ${g2}`,
        `${g1}, ${g2 + 10}`,
        `${g1}, ${g2 - 10}`,
        `${g1 + 20}, ${g2 - 10}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubDiagramE62H',
          input: {
            mode: 'stripOp',
            cells: [start, `− ${subVal}`, '㉠', `+ ${addVal}`, '㉡']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $= ${start} - ${subVal} = ${g1}$, ㉡ $= ${g1} + ${addVal} = ${g2}$이다.`
      };
    }
  });

  // 묶음 23 (번호 52, 53, 54, 55) - 3단계: 세 자리 수의 뺄셈식과 세 자리 수의 크기 비교하기
  T.push({
    id: 'w30219',
    name: '뺄셈식과 세 자리 수의 크기 비교하기',
    pages: [52, 53, 54, 55],
    level: 3,
    gen(R) {
      const a1 = R.int(6, 9), a2 = R.int(4, 8), a3 = R.int(3, 8);
      const b1 = R.int(2, a1 - 3), b2 = R.int(1, a2 - 1), b3 = R.int(1, a3 - 1);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const diff = a - b;

      const delta = R.pick([-20, -10, -2, 0, 2, 10, 20]);
      const c = diff + delta;
      const trueSign = diff > c ? '>' : diff < c ? '<' : '=';
      const wrongSign1 = trueSign === '>' ? '<' : '>';
      const wrongSign2 = trueSign === '=' ? '<' : '=';

      const correct = `$${a} - ${b} ${trueSign} ${c}$`;
      const wrongs = [...new Set([
        ...['<', '=', '>'].filter(x => x !== trueSign).map(x => `$${a} - ${b} ${x} ${c}$`),
        `$${a} - ${b} = ${diff + 1}$`,
        `$${a} - ${b} = ${diff - 1}$`,
        `$${a} - ${b} > ${diff + 1}$`,
      ])];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawAddCalcE60H',
          input: {
            mode: 'compareCircle',
            left: `${a} − ${b}`,
            right: `${c}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} - ${b} = ${diff}$이므로 $${diff}$와 $${c}$의 크기를 비교하면 $${a} - ${b} ${trueSign} ${c}$이다.`
      };
    }
  });

  // 묶음 24 (번호 56, 57, 58, 59) - 4단계: 받아내림이 없는 세 자리 수의 뺄셈 문장제
  T.push({
    id: 'w30220',
    name: '받아내림이 없는 세 자리 수의 뺄셈 문장제',
    pages: [56, 57, 58, 59],
    level: 4,
    gen(R) {
      const a1 = R.int(3, 8), a2 = R.int(4, 8), a3 = R.int(4, 9);
      const b1 = R.int(1, a1 - 2), b2 = R.int(1, a2 - 1), b3 = R.int(1, a3 - 1);
      const a = a1 * 100 + a2 * 10 + a3;
      const b = b1 * 100 + b2 * 10 + b3;
      const ans = a - b;

      const names = ['일권', '민혁', '아름', '지민', '수현', '다은'];
      const name = R.pick(names);
      const askBoy = R.int(0, 1) === 0;
      const givenGroup = askBoy ? '여학생' : '남학생';
      const askGroup = askBoy ? '남학생' : '여학생';

      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 학교 $3$학년 학생은 모두 $${a}$명입니다. 그중에서 ${givenGroup}이 $${b}$명이라면 ${askGroup}은 몇 명인지 구하세요.`,
        answer: ans,
        solution: `전체 학생 수에서 ${givenGroup} 수를 빼면 $${a} - ${b} = ${ans}$(명)이다.`
      };
    }
  });

  return {
    unit: 'w302',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w302',e)}}
