// ---- w301
if(!CALLS['w301']){CALLS['w301']=1;try{
REGISTER((function (H) {
  const T = [];

  function makeNoCarry3(R) {
    const h1 = R.int(1, 7), h2 = R.int(1, 9 - h1);
    const t1 = R.int(1, 7), t2 = R.int(1, 9 - t1);
    const o1 = R.int(1, 7), o2 = R.int(1, 9 - o1);
    const a = h1 * 100 + t1 * 10 + o1;
    const b = h2 * 100 + t2 * 10 + o2;
    return [a, b, a + b, [h1, t1, o1], [h2, t2, o2]];
  }

  function makeTensCarry3(R) {
    const h1 = R.int(1, 6), h2 = R.int(1, 8 - h1);
    const t1 = R.int(3, 8), t2 = R.int(10 - t1, 9);
    const o1 = R.int(1, 7), o2 = R.int(1, 9 - o1);
    const a = h1 * 100 + t1 * 10 + o1;
    const b = h2 * 100 + t2 * 10 + o2;
    return [a, b, a + b];
  }

  function makeOnesCarry3(R) {
    const h1 = R.int(1, 7), h2 = R.int(1, 9 - h1);
    const t1 = R.int(1, 6), t2 = R.int(1, 8 - t1);
    const o1 = R.int(3, 8), o2 = R.int(10 - o1, 9);
    const a = h1 * 100 + t1 * 10 + o1;
    const b = h2 * 100 + t2 * 10 + o2;
    return [a, b, a + b];
  }

  function makeOneCarry3(R) {
    return R.int(0, 1) === 0 ? makeOnesCarry3(R) : makeTensCarry3(R);
  }

  function makeTwoCarriesUnder1000(R) {
    const h1 = R.int(1, 6), h2 = R.int(1, 8 - h1);
    const t1 = R.int(3, 8), t2 = R.int(10 - t1, 9);
    const o1 = R.int(3, 8), o2 = R.int(10 - o1, 9);
    const a = h1 * 100 + t1 * 10 + o1;
    const b = h2 * 100 + t2 * 10 + o2;
    return [a, b, a + b];
  }

  function makeThreeCarriesOver1000(R) {
    const h1 = R.int(2, 8), h2 = R.int(9 - h1, 9);
    const t1 = R.int(3, 8), t2 = R.int(10 - t1, 9);
    const o1 = R.int(3, 8), o2 = R.int(10 - o1, 9);
    const a = h1 * 100 + t1 * 10 + o1;
    const b = h2 * 100 + t2 * 10 + o2;
    return [a, b, a + b];
  }

  // 묶음 1 (1, 2, 3, 4번) - 3단계: 수 모형 보고 덧셈하기 (받아올림 없음)
  T.push({
    id: 'w30101',
    name: '수 모형을 보고 세 자리 수의 덧셈하기 (받아올림 없음)',
    pages: [1, 2, 3, 4],
    level: 3,
    gen(R) {
      const [a, b, ans] = makeNoCarry3(R);
      const color = R.pick(['파랑', '초록', '분홍', '주황', '보라']);
      return {
        question: `수 모형을 보고 □ 안에 알맞은 수를 쓰세요.\n$${a}+${b}=$ □`,
        figure: { tool: 'drawAddVisualE60H', input: { mode: 'base10TwoRows', a, b, color } },
        answer: ans,
        solution: `수 모형을 살펴보면 백 모형이 ${Math.floor(a / 100) + Math.floor(b / 100)}개, 십 모형이 ${Math.floor((a % 100) / 10) + Math.floor((b % 100) / 10)}개, 일 모형이 ${(a % 10) + (b % 10)}개이므로 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 2, 3 (5, 6, 7, 13, 14번) - 2단계: 받아올림이 없는 세 자리 수의 세로셈
  T.push({
    id: 'w30102',
    name: '받아올림이 없는 세 자리 수의 덧셈 (세로셈)',
    pages: [5, 6, 7, 13, 14],
    level: 2,
    gen(R) {
      const [a, b, ans] = makeNoCarry3(R);
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawVertAddE61H', input: { mode: 'normal', a, b, sum: 'wide:' } },
        answer: ans,
        solution: `각 자리 수를 맞추어 더하면 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 2 (8, 9, 10, 12번) - 2단계: 받아올림이 없는 세 자리 수의 가로셈 (상자 안)
  T.push({
    id: 'w30103',
    name: '받아올림이 없는 세 자리 수의 덧셈 (가로셈)',
    pages: [8, 9, 10, 12],
    level: 2,
    gen(R) {
      const [a, b, ans] = makeNoCarry3(R);
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawAddDiagramE61H', input: { mode: 'singleEq', text: `${a} + ${b}` } },
        answer: ans,
        solution: `백의 자리, 십의 자리, 일의 자리 수를 각각 더하면 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 2, 7 (11, 22번) - 2단계: 십의 자리에서 받아올림이 있는 세 자리 수의 세로셈 (상자 안)
  T.push({
    id: 'w30104',
    name: '십의 자리에서 받아올림이 있는 세 자리 수의 덧셈 (상자 세로셈)',
    pages: [11, 22],
    level: 2,
    gen(R) {
      const [a, b, ans] = makeTensCarry3(R);
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawVertAddE61H', input: { mode: 'normal', a, b, sum: 'wide:', boxed: true } },
        answer: ans,
        solution: `십의 자리에서 받아올림한 수를 백의 자리에 더해 주면 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 4 (15, 16, 17, 18번) - 3단계: 덧셈 결과와 세 자리 수의 크기 비교
  T.push({
    id: 'w30105',
    name: '세 자리 수의 덧셈과 크기 비교하기',
    pages: [15, 16, 17, 18],
    level: 3,
    gen(R) {
      const [a, b, sum] = R.int(0, 1) === 0 ? makeNoCarry3(R) : makeOneCarry3(R);
      const h = Math.round(sum / 100) * 100 || 500;
      const cmpType = R.pick(['<', '>', '=']);
      let target = h;
      if (cmpType === '<') {
        target = Math.min(900, (Math.floor(sum / 100) + 1) * 100);
        if (target <= sum) target = sum + R.int(10, 50);
      } else if (cmpType === '>') {
        target = Math.max(200, Math.floor(sum / 100) * 100);
        if (target >= sum) target = sum - R.int(10, 50);
      } else {
        target = sum;
      }
      const correctOp = sum < target ? '<' : sum > target ? '>' : '=';
      const correct = `$${a}+${b} ${correctOp} ${target}$`;
      const ops = ['<', '>', '='];
      const wrongs = [];
      for (const op of ops) {
        if (op !== correctOp) wrongs.push(`$${a}+${b} ${op} ${target}$`);
      }
      for (const [op, v] of [['=', sum + 1], ['=', sum - 1], ['>', sum + 1], ['<', sum - 1]]) wrongs.push(`$${a}+${b} ${op} ${v}$`);
      for (let i = wrongs.length - 1; i >= 0; i--) if (wrongs.indexOf(wrongs[i]) !== i) wrongs.splice(i, 1);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: { tool: 'drawMathBoxE36H', input: { mode: 'compareExpr', left: `${a} + ${b}`, right: `${target}` } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}+${b}=${sum}$이므로 $${sum} ${correctOp} ${target}$이다.`
      };
    }
  });

  // 묶음 5 (19번) - 4단계: 받아올림이 없는 세 자리 수의 덧셈 문장제
  T.push({
    id: 'w30106',
    name: '받아올림이 없는 세 자리 수의 덧셈 문장제',
    pages: [19],
    level: 4,
    gen(R) {
      const [a, b, ans] = makeNoCarry3(R);
      const scenarios = [
        { place: '문구점', item: '공책', unit: '권', t1: '작년', t2: '올해' },
        { place: '과일 가게', item: '사과', unit: '개', t1: '어제', t2: '오늘' },
        { place: '빵집', item: '단팥빵', unit: '개', t1: '지난주', t2: '이번 주' },
        { place: '서점', item: '동화책', unit: '권', t1: '지난달', t2: '이번 달' },
        { place: '꽃집', item: '장미꽃', unit: '송이', t1: '어제', t2: '오늘' }
      ];
      const s = R.pick(scenarios);
      return {
        question: `어느 ${s.place}에서는 ${s.t1}에 $${a}$${s.unit}의 ${s.item}${H.josa(s.item, '을를')} 팔았습니다. ${s.t2}${H.josa(s.t2, '은는')} ${s.t1}보다 $${b}$${s.unit}${H.josa(s.unit, '을를')} 더 팔았습니다. ${s.t2} 판 ${s.item}${H.josa(s.item, '은는')} 몇 ${s.unit}인지 구하세요.`,
        answer: ans,
        solution: `(${s.t2} 판 ${s.item} 수) $= ${a}+${b}=${ans}$(${s.unit})이다.`
      };
    }
  });

  // 묶음 6 (20, 21번) - 2단계: 점선 자리 세로셈 빈칸 ㉠, ㉡, ㉢ 채우기
  T.push({
    id: 'w30107',
    name: '받아올림이 없는 세 자리 수의 세로셈 (자릿값 빈칸)',
    pages: [20, 21],
    level: 2,
    gen(R) {
      const [a, b, ans, [h1, t1, o1], [h2, t2, o2]] = makeNoCarry3(R);
      const d1 = h1 + h2, d2 = t1 + t2, d3 = o1 + o2;
      const correct = `㉠ $${d1}$, ㉡ $${d2}$, ㉢ $${d3}$`;
      const wrongs = [
        `㉠ $${d1}$, ㉡ $${d3}$, ㉢ $${d2}$`,
        `㉠ $${d2}$, ㉡ $${d1}$, ㉢ $${d3}$`,
        `㉠ $${d1 + 1}$, ㉡ $${d2}$, ㉢ $${d3}$`,
        `㉠ $${d1}$, ㉡ $${d2 + 1}$, ㉢ $${d3}$`,
        `㉠ $${d1}$, ㉡ $${d2}$, ㉢ $${d3 === 9 ? 8 : d3 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawAddCalcE60H', input: { mode: 'vertical', a: [h1, t1, o1], b: [h2, t2, o2], res: ['㉠', '㉡', '㉢'], dashed: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}+${b}=${ans}$이므로 백의 자리 ㉠은 $${d1}$, 십의 자리 ㉡은 $${d2}$, 일의 자리 ㉢은 $${d3}$이다.`
      };
    }
  });

  // 묶음 8, 9 (23, 24번) - 2단계: 일의 자리에서 받아올림이 있는 세 자리 수의 세로셈
  T.push({
    id: 'w30108',
    name: '일의 자리에서 받아올림이 있는 세 자리 수의 덧셈 (세로셈)',
    pages: [23, 24],
    level: 2,
    gen(R) {
      const [a, b, ans] = makeOnesCarry3(R);
      return {
        question: '계산해 보세요.',
        figure: { tool: 'drawVertAddE61H', input: { mode: 'normal', a, b, sum: 'wide:' } },
        answer: ans,
        solution: `일의 자리에서 받아올림한 수를 십의 자리에 더해 주면 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 10, 11 (25~32번) - 1단계: 받아올림이 한 번 있는 세 자리 수의 가로셈
  T.push({
    id: 'w30109',
    name: '받아올림이 한 번 있는 세 자리 수의 덧셈 (가로셈)',
    pages: [25, 26, 27, 28, 29, 30, 31, 32],
    level: 1,
    gen(R) {
      const [a, b, ans] = makeOneCarry3(R);
      return {
        question: '계산을 하세요.\n$' + a + '+' + b + '=$ □',
        answer: ans,
        solution: `각 자리 수를 맞추어 더하고 받아올림을 계산하면 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 12 (33, 34, 35, 36번) - 2단계: 선분 호 도식에서 전체 길이(합) 구하기
  T.push({
    id: 'w30110',
    name: '선분 도식을 보고 두 세 자리 수의 합 구하기',
    pages: [33, 34, 35, 36],
    level: 2,
    gen(R) {
      const [a, b, ans] = makeOnesCarry3(R);
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawAddDiagramE61H', input: { mode: 'partWhole', a, b, blankPos: 'bottom' } },
        answer: ans,
        solution: `$${a}$와 $${b}$를 더하면 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 13 (37, 38, 39, 40번) - 4단계: 받아올림이 한 번 있는 세 자리 수의 덧셈 문장제
  T.push({
    id: 'w30111',
    name: '받아올림이 한 번 있는 세 자리 수의 덧셈 문장제',
    pages: [37, 38, 39, 40],
    level: 4,
    gen(R) {
      const [a, b, ans] = makeOneCarry3(R);
      const name = R.pick(['한영', '민준', '서연', '지호', '하은', '도윤']);
      const mode = R.int(0, 2);
      let question = '', solution = '';
      if (mode === 0) {
        const act = R.pick(['수영 교실', '미술 캠프', '과학 체험', '독서 행사']);
        const m1 = R.int(3, 9), m2 = m1 + 1;
        question = `${act}에 참가한 어린이는 $${m1}$월에 $${a}$명, $${m2}$월에 $${b}$명입니다. $${m1}$월과 $${m2}$월, ${act}에 참가한 어린이는 모두 몇 명인지 구하세요.`;
        solution = `$${m1}$월과 $${m2}$월에 참가한 어린이 수를 더하면 $${a}+${b}=${ans}$(명)이다.`;
      } else if (mode === 1) {
        const item = R.pick(['종이장미', '종이학', '종이별', '딱지']);
        question = `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} ${item}${H.josa(item, '을를')} 어제는 $${a}$개, 오늘은 $${b}$개를 접었습니다. 어제와 오늘 접은 ${item}${H.josa(item, '은는')} 모두 몇 개인지 구하세요.`;
        solution = `어제와 오늘 접은 ${item} 수를 더하면 $${a}+${b}=${ans}$(개)이다.`;
      } else {
        question = `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 학교는 남학생이 $${a}$명, 여학생이 $${b}$명입니다. ${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 학교 학생은 모두 몇 명인지 구하세요.`;
        solution = `남학생 수와 여학생 수를 더하면 $${a}+${b}=${ans}$(명)이다.`;
      }
      return { question, answer: ans, solution };
    }
  });

  // 묶음 14 (41, 42번) - 3단계: 수 모형이 나타내는 수보다 몇 더 큰 수 구하기
  T.push({
    id: 'w30112',
    name: '수 모형이 나타내는 수보다 더 큰 수 구하기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const [a, b, ans, [h1, t1, o1]] = makeOneCarry3(R).concat([[]]);
      const h = Math.floor(a / 100), t = Math.floor((a % 100) / 10), o = a % 10;
      const color = R.pick(['파랑', '초록', '분홍', '주황']);
      return {
        question: `수 모형이 나타내는 수보다 $${b}$만큼 더 큰 수를 구해 보세요.`,
        figure: { tool: 'drawBlocksCountE31H', input: { mode: 'blocksOnly', hundreds: h, tens: t, ones: o, boxed: true, color } },
        answer: ans,
        solution: `수 모형이 나타내는 수는 백 모형이 $${h}$개, 십 모형이 $${t}$개, 일 모형이 $${o}$개이므로 $${a}$이다. 따라서 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 15 (43, 44번) - 4단계: 네 수 중 가장 큰 수와 가장 작은 수의 합 구하기
  T.push({
    id: 'w30113',
    name: '가장 큰 수와 가장 작은 수의 합 구하기',
    pages: [43, 44],
    level: 4,
    gen(R) {
      const [small, big, ans] = makeOneCarry3(R);
      const minV = Math.min(small, big), maxV = Math.max(small, big);
      if (maxV - minV < 40) {
        return this.gen(R);
      }
      const m1 = R.int(minV + 5, minV + Math.floor((maxV - minV) / 2) - 1);
      const m2 = R.int(m1 + 2, maxV - 5);
      const nums = R.shuffle([minV, m1, m2, maxV]);
      return {
        question: '가장 큰 수와 가장 작은 수의 합을 구하세요.',
        figure: { tool: 'drawBoxDiagramE35H', input: { mode: 'numListBox', numbers: nums } },
        answer: ans,
        solution: `네 수 중 가장 큰 수는 $${maxV}$이고 가장 작은 수는 $${minV}$이므로 합은 $${maxV}+${minV}=${ans}$이다.`
      };
    }
  });

  // 묶음 16, 17 (45, 46번) - 1단계: 받아올림이 두 번 있는 세 자리 수의 세로셈 (합 < 1000)
  T.push({
    id: 'w30114',
    name: '받아올림이 두 번 있는 세 자리 수의 덧셈 (합이 세 자리 수인 세로셈)',
    pages: [45, 46],
    level: 1,
    gen(R) {
      const [a, b, ans] = makeTwoCarriesUnder1000(R);
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawVertAddE61H', input: { mode: 'normal', a, b, sum: 'wide:' } },
        answer: ans,
        solution: `일의 자리와 십의 자리에서 받아올림한 수를 차례로 더해 주면 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 18 (47~52번) - 1단계: 받아올림이 여러 번 있는 세 자리 수의 세로셈 (합 ≥ 1000)
  T.push({
    id: 'w30115',
    name: '받아올림이 여러 번 있는 세 자리 수의 덧셈 (합이 네 자리 수인 세로셈)',
    pages: [47, 48, 49, 50, 51, 52],
    level: 1,
    gen(R) {
      const [a, b, ans] = makeThreeCarriesOver1000(R);
      return {
        question: '계산해 보세요.',
        figure: { tool: 'drawVertAddE61H', input: { mode: 'normal', a, b, sum: 'wide:' } },
        answer: ans,
        solution: `일의 자리, 십의 자리, 백의 자리에서 받아올림을 차례로 계산하면 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 19 (53, 54번) - 1단계: 받아올림이 여러 번 있는 세 자리 수의 가로셈 (상자 안)
  T.push({
    id: 'w30116',
    name: '받아올림이 여러 번 있는 세 자리 수의 덧셈 (가로셈)',
    pages: [53, 54],
    level: 1,
    gen(R) {
      const [a, b, ans] = makeThreeCarriesOver1000(R);
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawAddDiagramE61H', input: { mode: 'singleEq', text: `${a} + ${b}` } },
        answer: ans,
        solution: `각 자리의 받아올림에 주의하여 더하면 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 20 (55, 57, 58번) - 1단계: 합 상자 도식에서 두 수의 합 구하기
  T.push({
    id: 'w30117',
    name: '상자 도식에서 두 세 자리 수의 합 구하기',
    pages: [55, 57, 58],
    level: 1,
    gen(R) {
      const [a, b, ans] = R.int(0, 1) === 0 ? makeOneCarry3(R) : makeThreeCarriesOver1000(R);
      const color = R.pick(['파랑', '초록', '분홍', '주황', '회색']);
      return {
        question: '두 수의 합을 구하세요.',
        figure: { tool: 'drawAddDiagramE61H', input: { mode: 'sumBox', a, b, color } },
        answer: ans,
        solution: `$${a}$와 $${b}$의 합은 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 20 (56번) - 1단계: 화살표 호 연산 도식에서 덧셈하기
  T.push({
    id: 'w30118',
    name: '화살표 연산 도식에서 세 자리 수의 덧셈하기',
    pages: [56],
    level: 1,
    gen(R) {
      const [a, b, ans] = makeThreeCarriesOver1000(R);
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawSubDiagramE36H', input: { mode: 'flow', start: a, steps: [{ op: `+${b}`, val: '□' }] } },
        answer: ans,
        solution: `$${a}$에 $${b}$를 더하면 $${a}+${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 21 (59, 60번) - 2단계: 세 덧셈식의 계산 결과를 차례로 짝 짓기 (선 잇기 변형)
  T.push({
    id: 'w30119',
    name: '세 자리 수의 덧셈식과 계산 결과 알맞게 짝 짓기',
    pages: [59, 60],
    level: 2,
    gen(R) {
      const pairs = [];
      const seenSums = new Set();
      while (pairs.length < 3) {
        const [a, b, s] = makeTwoCarriesUnder1000(R);
        if (!seenSums.has(s)) {
          seenSums.add(s);
          pairs.push({ a, b, s });
        }
      }
      const p1 = pairs[0], p2 = pairs[1], p3 = pairs[2];
      const correct = `(1) $${p1.s}$, (2) $${p2.s}$, (3) $${p3.s}$`;
      const wrongs = [
        `(1) $${p1.s}$, (2) $${p3.s}$, (3) $${p2.s}$`,
        `(1) $${p2.s}$, (2) $${p1.s}$, (3) $${p3.s}$`,
        `(1) $${p2.s}$, (2) $${p3.s}$, (3) $${p1.s}$`,
        `(1) $${p3.s}$, (2) $${p1.s}$, (3) $${p2.s}$`,
        `(1) $${p3.s}$, (2) $${p2.s}$, (3) $${p1.s}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '(1), (2), (3)의 계산 결과를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawEquationE07H',
          input: {
            mode: 'labeledExprs',
            items: [
              { label: '(1)', expr: `${p1.a} + ${p1.b}` },
              { label: '(2)', expr: `${p2.a} + ${p2.b}` },
              { label: '(3)', expr: `${p3.a} + ${p3.b}` }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${p1.a}+${p1.b}=${p1.s}$, (2) $${p2.a}+${p2.b}=${p2.s}$, (3) $${p3.a}+${p3.b}=${p3.s}$이다.`
      };
    }
  });

  return {
    unit: 'w301',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w301',e)}}
