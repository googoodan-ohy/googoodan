// ---- w522
if(!CALLS['w522']){CALLS['w522']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1: 번호 1 (2단계)
  T.push({
    id: 'w52201',
    name: '이하인 수가 아닌 것 고르기',
    pages: [1],
    level: 2,
    gen(R) {
      const base = R.int(25, 85);
      const ansVal = base + R.pick([1, 2, 3, 4, 5, 0.5, 1.5]);
      const ansStr = '$' + ansVal + '$';
      const w1 = '$' + (base - R.int(1, 5) - 0.1).toFixed(1) + '$';
      const w2 = '$' + (base - R.int(2, 6)) + '$';
      const w3 = '$' + (base - R.int(7, 12)) + '$';
      const w4 = '$' + (base - 0.5).toFixed(1) + '$';
      const w5 = '$' + base + '$';
      const { choices, answer } = H.choices(R, ansStr, [w1, w2, w3, w4, w5]);
      return {
        question: '다음 중 ' + H.m(base) + ' 이하인 수가 아닌 것을 고르세요.',
        choices,
        answer,
        solution: H.m(base) + ' 이하인 수는 ' + H.m(base) + '과 같거나 작은 수이므로 ' + ansStr + H.josa(ansVal, '은는') + ' ' + H.m(base) + ' 이하인 수가 아니다.'
      };
    }
  });

  // 묶음 2: 번호 2, 3 (3단계)
  T.push({
    id: 'w52202',
    name: '글을 읽고 이상인 수의 범위를 수직선에서 찾기',
    pages: [2, 3],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      let step, val, start, end, lines;
      const name = R.pick(['지호', '민준', '서연', '하준', '수아', '도윤']);
      if (mode === 0) {
        step = 5;
        val = R.pick([20, 25, 30, 35, 40]);
        start = val - 10;
        end = val + 25;
        const h = R.int(130, 145);
        const w = R.int(40, 52);
        const act = R.pick(['운동을', '줄넘기를', '달리기를', '독서를']);
        lines = [
          name + H.josa(name, '은는') + ' ' + h + ' cm의 키에 몸무게 ' + w + ' kg으로 건강 관리가',
          '필요하다는 결과가 나왔습니다. 선생님께서 건강한',
          '생활을 위해 ' + act + ' 하루에 [' + val + '분 이상] 꾸준히',
          '하라고 말씀하셨습니다.'
        ];
      } else {
        step = 1;
        val = R.int(6, 12);
        start = val - 4;
        end = val + 3;
        const limitAge = R.pick([18, 19, 20]);
        const event = R.pick(['투표할', '운전면허를 딸', '성인이 될']);
        lines = [
          '우리나라에서 ' + event + ' 수 있는 나이는 만 ' + limitAge + '세',
          '이상입니다. ' + name + H.josa(name, '이가') + ' ' + event + ' 수 있는 나이가',
          '되려면 [' + val + '년 이상] 지나야 합니다.'
        ];
      }

      const configs = [
        { from: val, fromInc: true, rightArrow: true },
        { from: val, fromInc: true, leftArrow: true },
        { from: val, fromInc: false, rightArrow: true },
        { from: val, fromInc: false, leftArrow: true },
        { from: val + step, fromInc: true, rightArrow: true }
      ];
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const ansIdx = order.indexOf(0);
      const items = order.map(idx => Object.assign({}, configs[idx]));

      const unitStr = mode === 0 ? '분' : '년';
      return {
        question: '다음을 읽고 [ ] 안의 수의 범위를 수직선에 바르게 나타낸 기호를 고르세요.\n(' + lines.join(' ') + ')',
        figure: {
          tool: 'drawRangeLineE176H',
          input: { mode: 'choices', start, end, step, labels, items }
        },
        choices: ['가', '나', '다', '라', '마'],
        answer: ansIdx + 1,
        solution: val + unitStr + ' 이상은 ' + H.m(val) + '과 같거나 큰 수이므로 수직선에서 ' + H.m(val) + '에 점을 색칠하고 오른쪽으로 선을 그은 ' + labels[ansIdx] + '이다.'
      };
    }
  });

  // 묶음 3: 번호 4, 5 (3단계)
  T.push({
    id: 'w52203',
    name: '수직선을 보고 통과할 수 없는 높이 고르기',
    pages: [4, 5],
    level: 3,
    gen(R) {
      const place = R.pick(['육교', '터널', '지하차도', '주차장 입구']);
      const isInc = R.pick([true, false]);
      const limit = isInc ? R.pick([3.5, 4.5, 5.5]) : R.int(3, 6);
      const start = 1;
      const end = Math.ceil(limit) + 3;

      let ansVal;
      if (isInc) {
        ansVal = +(limit + R.pick([0.1, 0.2, 0.3, 0.5])).toFixed(1);
      } else {
        ansVal = +(limit + R.pick([0, 0.1, 0.2, 0.4])).toFixed(1);
      }
      const ansStr = '$' + ansVal + '\\text{ m}$';

      const wVals = new Set();
      if (isInc) wVals.add(limit);
      wVals.add(+(limit - 0.1).toFixed(1));
      wVals.add(+(limit - 0.2).toFixed(1));
      wVals.add(+(limit - 0.5).toFixed(1));
      wVals.add(+(limit - 1.2).toFixed(1));
      wVals.add(Math.max(1.5, Math.floor(limit - 1)));
      const wrongs = [...wVals].filter(v => v > 0 && v !== ansVal).map(v => '$' + v + '\\text{ m}$');

      const { choices, answer } = H.choices(R, ansStr, wrongs);
      const rangeWord = isInc ? '이하' : '미만';

      return {
        question: place + H.josa(place, '을를') + ' 통과할 수 있는 차의 높이를 수직선에 나타낸 것입니다. ' + place + H.josa(place, '을를') + ' 통과할 수 없는 차의 높이를 고르세요.',
        figure: {
          tool: 'drawRangeLineE176H',
          input: {
            mode: 'single',
            start,
            end,
            step: isInc ? 0.5 : 1,
            labelStep: 1,
            to: limit,
            toInc: isInc,
            leftArrow: true
          }
        },
        choices,
        answer,
        solution: '수직선에 나타낸 범위는 ' + H.m(limit) + ' $\\text{m}$ ' + rangeWord + '이므로 ' + ansStr + '인 차는 통과할 수 없다.'
      };
    }
  });

  // 묶음 4: 번호 6 (3단계)
  T.push({
    id: 'w52204',
    name: '표를 보고 이상인 학생 수 구하기',
    pages: [6],
    level: 3,
    gen(R) {
      const names = R.sample(['기호', '수연', '진영', '준희', '영선', '현경', '민수', '지은', '태호', '수빈'], 6);
      const subj = R.pick(['사회', '수학', '과학', '국어', '영어']);
      const cut = R.pick([80, 85, 90, 95]);
      const ansCount = R.int(2, 4);

      const passScores = [cut, ...R.sample([cut + 1, cut + 2, cut + 3, cut + 4, cut + 5], ansCount - 1)];
      const failScores = R.sample([cut - 1, cut - 2, cut - 3, cut - 5, cut - 7, cut - 9], 6 - ansCount);
      const scores = R.shuffle([...passScores, ...failScores]);

      return {
        question: names[0] + '네 모둠 학생들의 ' + subj + ' 점수를 나타낸 표입니다. ' + subj + ' 점수가 ' + H.m(cut) + '점 이상인 학생은 모두 몇 명인지 쓰세요.',
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            rowHeader: true,
            rows: [
              ['이름', ...names],
              ['점수(점)', ...scores]
            ]
          }
        },
        answer: ansCount,
        solution: H.m(cut) + '점 이상인 점수는 ' + passScores.map(s => '$' + s + '$점').join(', ') + '이므로 모두 ' + H.m(ansCount) + '명이다.'
      };
    }
  });

  // 묶음 5: 번호 7 (2단계)
  T.push({
    id: 'w52205',
    name: '실생활에서 이하인 나이 고르기',
    pages: [7],
    level: 2,
    gen(R) {
      const cut = R.int(6, 12);
      const place = R.pick(['버스 요금을', '박물관 입장료를', '유원지 입장료를', '전시회 관람료를']);
      const ansAge = R.pick([cut, cut - 1]);
      const ansStr = '$' + ansAge + '$세';
      const wrongs = [cut + 1, cut + 2, cut + 3, cut + 4, cut + 5].map(a => '$' + a + '$세');
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: H.m(cut) + '세 이하인 어린이에게는 ' + place + ' 받지 않습니다. ' + place + ' 내지 않아도 되는 나이를 고르세요.',
        choices,
        answer,
        solution: H.m(cut) + '세 이하인 나이는 ' + H.m(cut) + '세와 같거나 적은 나이이므로 ' + ansStr + '이다.'
      };
    }
  });

  // 묶음 6: 번호 8 (2단계)
  T.push({
    id: 'w52206',
    name: '초과인 수 고르기',
    pages: [8],
    level: 2,
    gen(R) {
      const cut = R.int(20, 75);
      const ansVal = cut + R.int(1, 8);
      const ansStr = '$' + ansVal + '$';
      const wrongs = [cut, cut - 1, cut - 3, cut - 6, cut - 12].map(v => '$' + v + '$');
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: H.m(cut) + ' 초과인 수를 고르세요.',
        choices,
        answer,
        solution: H.m(cut) + ' 초과인 수는 ' + H.m(cut) + '보다 큰 수이므로 ' + ansStr + '이다.'
      };
    }
  });

  // 묶음 7: 번호 9 (2단계)
  T.push({
    id: 'w52207',
    name: '상자에서 초과인 수 고르기',
    pages: [9],
    level: 2,
    gen(R) {
      const cut = R.int(15, 65);
      const boxNums = [cut - 3, cut - 2, cut - 1, cut, cut + 1];
      const ansStr = '$' + (cut + 1) + '$';
      const wrongs = [cut - 3, cut - 2, cut - 1, cut, cut - 4].map(v => '$' + v + '$');
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: '다음 수 중에서 ' + H.m(cut) + ' 초과인 수를 고르세요.',
        figure: {
          tool: 'drawRangeBoxE176H',
          input: {
            mode: 'numBox',
            items: boxNums.map(String)
          }
        },
        choices,
        answer,
        solution: H.m(cut) + ' 초과인 수는 ' + H.m(cut) + '보다 큰 수이므로 ' + ansStr + '이다.'
      };
    }
  });

  // 묶음 8: 번호 10 (2단계)
  T.push({
    id: 'w52208',
    name: '상자에서 미만인 수 고르기',
    pages: [10],
    level: 2,
    gen(R) {
      const cut = R.int(20, 75);
      const boxNums = [cut - 1, cut, cut + 1, cut + 2, cut + 3];
      const ansStr = '$' + (cut - 1) + '$';
      const wrongs = [cut, cut + 1, cut + 2, cut + 3, cut + 4].map(v => '$' + v + '$');
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: '다음 수 중에서 ' + H.m(cut) + ' 미만인 수를 고르세요.',
        figure: {
          tool: 'drawRangeBoxE176H',
          input: {
            mode: 'numBox',
            items: boxNums.map(String)
          }
        },
        choices,
        answer,
        solution: H.m(cut) + ' 미만인 수는 ' + H.m(cut) + '보다 작은 수이므로 ' + ansStr + '이다.'
      };
    }
  });

  // 묶음 9: 번호 11 (2단계)
  T.push({
    id: 'w52209',
    name: '미만인 수 고르기',
    pages: [11],
    level: 2,
    gen(R) {
      const cut = R.int(30, 85);
      const ansVal = cut - R.int(1, 7);
      const ansStr = '$' + ansVal + '$';
      const wrongs = [cut, cut + 1, cut + 3, cut + 8, cut + 15].map(v => '$' + v + '$');
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: H.m(cut) + ' 미만인 수를 고르세요.',
        choices,
        answer,
        solution: H.m(cut) + ' 미만인 수는 ' + H.m(cut) + '보다 작은 수이므로 ' + ansStr + '이다.'
      };
    }
  });

  // 묶음 10: 번호 12, 13 (2단계)
  T.push({
    id: 'w52210',
    name: '수직선에 나타낸 수의 범위 말 고르기',
    pages: [12, 13],
    level: 2,
    gen(R) {
      const start = R.int(1, 15);
      const end = start + 9;
      const at = start + R.int(3, 6);
      const kind = R.int(0, 3);
      const words = ['이상', '이하', '초과', '미만'];
      const dir = (kind === 0 || kind === 2) ? 'right' : 'left';
      const closed = (kind === 0 || kind === 1);
      const ansWord = words[kind];

      const { choices, answer } = H.choices(R, ansWord, [
        ...words.filter(w => w !== ansWord),
        '같은'
      ]);

      return {
        question: '수직선에 나타낸 수의 범위가 ' + H.m(at) + ' ㉠인 수일 때, ㉠에 알맞은 말을 고르세요.',
        figure: {
          tool: 'drawNumberLineE177H',
          input: {
            start,
            end,
            step: 1,
            majorStep: 1,
            ray: { at, dir, closed },
            bottomBox: { blank: '㉠', suffix: '인 수', prefix: String(at) }
          }
        },
        choices,
        answer,
        solution: H.m(at) + '에 점이 ' + (closed ? '색칠되어 있고 ' : '비어 있고 ') + (dir === 'right' ? '오른쪽' : '왼쪽') + '으로 선이 그어져 있으므로 ' + H.m(at) + ' ' + ansWord + '인 수이다.'
      };
    }
  });

  // 묶음 11: 번호 14, 15 (3단계)
  T.push({
    id: 'w52211',
    name: '실생활에서 미만인 수의 범위를 수직선에서 찾기',
    pages: [14, 15],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      let cut, qText;
      if (mode === 0) {
        cut = R.int(20, 45);
        const sport = R.pick(['줄넘기', '윗몸말아올리기', '턱걸이', '제기차기']);
        qText = sport + ' 시험에서 ' + H.m(cut) + '회 미만이면 재시험을 봐야 한다고 합니다. 재시험을 보는 횟수가 ' + H.m(cut) + '회보다 적은 범위를 수직선에 바르게 나타낸 기호를 고르세요.';
      } else {
        cut = R.pick([12, 15, 18, 19]);
        const place = R.pick(['어느 영화는', '이 공연은', '이 놀이기구는']);
        const act = place === '이 놀이기구는' ? '탑승할' : '관람할';
        qText = place + ' ' + H.m(cut) + '세 미만은 ' + act + ' 수 없다고 합니다. ' + act + ' 수 없는 나이의 범위를 수직선에 바르게 나타낸 기호를 고르세요.';
      }

      const start = cut - 3;
      const end = cut + 4;
      const configs = [
        { from: cut, fromInc: false, leftArrow: true },
        { from: cut, fromInc: true, leftArrow: true },
        { from: cut, fromInc: false, rightArrow: true },
        { from: cut, fromInc: true, rightArrow: true },
        { from: cut - 1, fromInc: false, leftArrow: true }
      ];
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const ansIdx = order.indexOf(0);
      const items = order.map(idx => Object.assign({}, configs[idx]));

      return {
        question: qText,
        figure: {
          tool: 'drawRangeLineE176H',
          input: { mode: 'choices', start, end, step: 1, labels, items }
        },
        choices: ['가', '나', '다', '라', '마'],
        answer: ansIdx + 1,
        solution: H.m(cut) + ' 미만은 ' + H.m(cut) + '보다 작은 수이므로 ' + H.m(cut) + '에 점을 비워 두고 왼쪽으로 선을 그은 ' + labels[ansIdx] + '이다.'
      };
    }
  });

  // 묶음 12: 번호 16, 17 (2단계)
  T.push({
    id: 'w52212',
    name: '미만 제한 조건에서 가능한 사람 찾기',
    pages: [16, 17],
    level: 2,
    gen(R) {
      const cut = R.int(15, 25);
      const act = R.pick([
        ['투표할 수 없습니다', '투표할 수 있는'],
        ['어떤 놀이기구를 탈 수 없습니다', '놀이기구를 탈 수 있는'],
        ['이 영화를 볼 수 없습니다', '이 영화를 볼 수 있는'],
        ['운전면허 시험에 응시할 수 없습니다', '운전면허 시험에 응시할 수 있는']
      ]);
      const ansAge = cut + R.int(0, 3);
      const wrongAges = R.sample([cut - 1, cut - 2, cut - 3, cut - 4, cut - 6, cut - 8], 4);
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([ansAge, ...wrongAges]);
      const ansIdx = order.indexOf(ansAge);

      const items = order.map((age, i) => labels[i] + '. 만 ' + age + '세');

      return {
        question: '만 ' + H.m(cut) + '세 미만은 ' + act[0] + '. ' + act[1] + ' 사람의 기호를 고르세요.',
        figure: {
          tool: 'drawRangeBoxE176H',
          input: {
            mode: 'numBox',
            cols: 2,
            align: 'left',
            items
          }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: '만 ' + H.m(cut) + '세 이상이어야 하므로 만 ' + H.m(ansAge) + '세인 ' + labels[ansIdx] + '이다.'
      };
    }
  });

  // 묶음 13-1: 번호 18 (3단계)
  T.push({
    id: 'w52213',
    name: '초과 미만인 수 고르기',
    pages: [18],
    level: 3,
    gen(R) {
      const a = R.int(15, 65);
      const b = a + R.int(3, 6);
      const ansVal = R.int(a + 1, b - 1);
      const ansStr = '$' + ansVal + '$';
      const wrongs = [a, b, a - 1, a - 3, b + 2].map(v => '$' + v + '$');
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: '다음 중 ' + H.m(a) + ' 초과 ' + H.m(b) + ' 미만인 수를 고르세요.',
        choices,
        answer,
        solution: H.m(a) + ' 초과 ' + H.m(b) + ' 미만인 수는 ' + H.m(a) + '보다 크고 ' + H.m(b) + '보다 작은 수이므로 ' + ansStr + '이다.'
      };
    }
  });

  // 묶음 13-2: 번호 19 (3단계)
  T.push({
    id: 'w52214',
    name: '상자에서 수의 범위에 속하는 수의 개수 구하기',
    pages: [19],
    level: 3,
    gen(R) {
      const a = R.int(12, 45);
      const b = a + R.int(5, 8);
      const fromInc = R.pick([true, false]);
      const toInc = R.pick([true, false]);
      const w1 = fromInc ? '이상' : '초과';
      const w2 = toInc ? '이하' : '미만';

      const insidePool = [];
      for (let x = a; x <= b; x++) {
        if (x === a && !fromInc) continue;
        if (x === b && !toInc) continue;
        insidePool.push(x);
      }
      const outsidePool = [a - 5, a - 4, a - 3, a - 2, a - 1, b + 1, b + 2, b + 3, b + 4];
      if (!fromInc) outsidePool.push(a);
      if (!toInc) outsidePool.push(b);

      const ansCount = R.int(2, Math.min(5, insidePool.length));
      const inPicked = R.sample(insidePool, ansCount);
      const outPicked = R.sample(outsidePool, 8 - ansCount);
      const allNums = R.shuffle([...inPicked, ...outPicked]);

      return {
        question: '다음 수 중에서 ' + H.m(a) + ' ' + w1 + ' ' + H.m(b) + ' ' + w2 + '인 수는 모두 몇 개인지 쓰세요.',
        figure: {
          tool: 'drawRangeBoxE176H',
          input: {
            mode: 'numBox',
            cols: 4,
            items: allNums.map(String)
          }
        },
        answer: ansCount,
        solution: H.m(a) + ' ' + w1 + ' ' + H.m(b) + ' ' + w2 + '인 수는 ' + inPicked.sort((x, y) => x - y).map(v => '$' + v + '$').join(', ') + '이므로 모두 ' + H.m(ansCount) + '개이다.'
      };
    }
  });

  // 묶음 14: 번호 20, 21 (3단계)
  T.push({
    id: 'w52215',
    name: '수직선에 나타낸 수의 범위 읽기',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const start = R.int(10, 45);
      const end = start + 7;
      const from = start + 1;
      const to = start + R.int(4, 6);
      const fromInc = R.pick([true, false]);
      const toInc = R.pick([true, false]);

      const w1 = fromInc ? '이상' : '초과';
      const w2 = toInc ? '이하' : '미만';
      const ansStr = '$' + from + '$ ' + w1 + ' $' + to + '$ ' + w2 + '인 수';

      const cands = [
        '$' + from + '$ 이상 $' + to + '$ 이하인 수',
        '$' + from + '$ 이상 $' + to + '$ 미만인 수',
        '$' + from + '$ 초과 $' + to + '$ 이하인 수',
        '$' + from + '$ 초과 $' + to + '$ 미만인 수',
        '$' + (from + 1) + '$ 이상 $' + to + '$ 이하인 수',
        '$' + from + '$ 이상 $' + (to - 1) + '$ 이하인 수'
      ].filter(s => s !== ansStr);

      const { choices, answer } = H.choices(R, ansStr, cands);

      return {
        question: '수직선에 나타낸 수의 범위를 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawRangeLineE176H',
          input: {
            mode: 'single',
            start,
            end,
            step: 1,
            labelStep: 1,
            from,
            to,
            fromInc,
            toInc
          }
        },
        choices,
        answer,
        solution: H.m(from) + '에 점이 ' + (fromInc ? '색칠되어 있으므로 이상' : '비어 있으므로 초과') + '이고, ' + H.m(to) + '에 점이 ' + (toInc ? '색칠되어 있으므로 이하' : '비어 있으므로 미만') + '이다.'
      };
    }
  });

  // 묶음 15: 번호 22, 23 (3단계)
  T.push({
    id: 'w52216',
    name: '수의 범위를 수직선에 바르게 나타낸 것 고르기',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const start = R.int(10, 40);
      const end = start + 6;
      const from = start + 1;
      const to = start + R.int(4, 5);
      const fromInc = R.pick([true, false]);
      const toInc = R.pick([true, false]);
      const w1 = fromInc ? '이상' : '초과';
      const w2 = toInc ? '이하' : '미만';

      const allConfigs = [
        { from, to, fromInc: true, toInc: true },
        { from, to, fromInc: true, toInc: false },
        { from, to, fromInc: false, toInc: true },
        { from, to, fromInc: false, toInc: false },
        { from: from + 1, to, fromInc, toInc }
      ];
      const shuffled = R.shuffle(allConfigs);
      const ansIdx = shuffled.findIndex(c => c.from === from && c.to === to && c.fromInc === fromInc && c.toInc === toInc);

      return {
        question: H.m(from) + ' ' + w1 + ' ' + H.m(to) + ' ' + w2 + '인 수의 범위를 수직선에 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawRangeLineE176H',
          input: {
            mode: 'choices',
            start,
            end,
            step: 1,
            items: shuffled
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: H.m(from) + ' ' + w1 + (w1 === '이하' || w1 === '초과' ? '는' : '은') + ' 점을 ' + (fromInc ? '색칠하고' : '비워 두고') + ', ' + H.m(to) + ' ' + w2 + (w2 === '이하' || w2 === '초과' ? '는' : '은') + ' 점을 ' + (toInc ? '색칠하여' : '비워 두어') + ' 이은 ' + ['①', '②', '③', '④', '⑤'][ansIdx] + '이다.'
      };
    }
  });

  // 묶음 16: 번호 24 (4단계)
  T.push({
    id: 'w52217',
    name: '표를 보고 참가할 수 없는 체험 학습 고르기',
    pages: [24],
    level: 4,
    gen(R) {
      const age = R.int(10, 15);
      const name = R.pick(['민준', '서연', '지호', '하은', '도윤', '수빈']);
      const actPool = R.sample(['숲속여행', '전통문화', '곤충학습', '갯벌체험', '도자기체험', '별자리관측', '목공체험'], 5);

      const rules = [
        { ok: false, text: age + '살 초과 ' + (age + 6) + '살 이하 참가 가능' },
        { ok: true, text: (age - 3) + '살 이상 ' + (age + 4) + '살 미만 참가 가능' },
        { ok: true, text: (age - 2) + '살 미만 참가 불가' },
        { ok: true, text: age + '살 이하 참가 가능' },
        { ok: true, text: age + '살 이상 ' + (age + 5) + '살 이하 참가 가능' }
      ];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const ansIdx = order.indexOf(0);
      const rows = order.map((rIdx, i) => [actPool[i], rules[rIdx].text]);

      return {
        question: '체험 학습의 참가 기준을 나타낸 표입니다. ' + H.m(age) + '살인 ' + name + H.josa(name, '이가') + ' 참가할 수 없는 체험 학습을 고르세요.',
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            title: '체험 학습별 참가 기준',
            headers: ['체험 학습', '참가 기준'],
            rows
          }
        },
        choices: actPool,
        answer: ansIdx + 1,
        solution: actPool[ansIdx] + H.josa(actPool[ansIdx], '은는') + ' ' + H.m(age) + '살 초과부터 참가할 수 있으므로 ' + H.m(age) + '살은 참가할 수 없다.'
      };
    }
  });

  // 묶음 17: 번호 25, 26 (1단계)
  T.push({
    id: 'w52218',
    name: '자연수를 올림하여 주어진 자리까지 나타내기',
    pages: [25, 26],
    level: 1,
    gen(R) {
      const placeInfo = R.pick([
        { name: '십의 자리', unit: 10 },
        { name: '백의 자리', unit: 100 },
        { name: '천의 자리', unit: 1000 }
      ]);
      const head = R.int(12, 89) * placeInfo.unit;
      const tail = R.int(1, placeInfo.unit - 1);
      const num = head + tail;
      const ans = head + placeInfo.unit;

      return {
        question: '다음 수를 올림하여 ' + placeInfo.name + '까지 나타낸 수를 쓰세요.',
        figure: {
          tool: 'drawRangeBoxE176H',
          input: {
            mode: 'numBox',
            items: [String(num)]
          }
        },
        answer: ans,
        solution: H.m(num) + H.josa(num, '을를') + ' 올림하여 ' + placeInfo.name + '까지 나타내면 ' + H.m(ans) + '이다.'
      };
    }
  });

  // 묶음 18: 번호 27, 28, 29, 30 (1단계)
  T.push({
    id: 'w52219',
    name: '소수를 올림하여 주어진 자리까지 나타내기',
    pages: [27, 28, 29, 30],
    level: 1,
    gen(R) {
      const mode = R.int(0, 1);
      let numStr, ansNum, placeName;
      if (mode === 0) {
        placeName = '소수 첫째 자리';
        const w = R.int(1, 8);
        const d1 = R.int(1, 8);
        const d2 = R.int(1, 9);
        numStr = w + '.' + d1 + d2;
        ansNum = +(w + (d1 + 1) / 10).toFixed(1);
      } else {
        placeName = '소수 둘째 자리';
        const w = R.int(1, 8);
        const d1 = R.int(1, 8);
        const d2 = R.int(1, 8);
        const d3 = R.int(1, 9);
        numStr = w + '.' + d1 + d2 + d3;
        ansNum = +(w + d1 / 10 + (d2 + 1) / 100).toFixed(2);
      }

      return {
        question: '보기의 ⇨ 뒤에 있는 소수 ' + H.m(numStr) + H.josa(numStr, '을를') + ' 올림하여 ' + placeName + '까지 나타낸 수를 쓰세요.',
        figure: {
          tool: 'drawRoundBoxE179H',
          input: {
            mode: 'textBox',
            title: '<보기>',
            lines: [
              '• 7.238을 올림하여 소수 첫째 자리까지 나타내면 7.3입니다.',
              '• 5.819를 올림하여 소수 둘째 자리까지 나타내면 5.82입니다.',
              '⇨ ' + numStr
            ],
            accentColor: '파랑'
          }
        },
        answer: ansNum,
        solution: H.m(numStr) + H.josa(numStr, '을를') + ' 올림하여 ' + placeName + '까지 나타내면 ' + H.m(ansNum) + '이다.'
      };
    }
  });

  // 묶음 19-1: 번호 31, 32, 33, 34, 35, 36, 37 (2단계)
  T.push({
    id: 'w52220',
    name: '어림하여 주어진 수가 되는 수 고르기',
    pages: [31, 32, 33, 34, 35, 36, 37],
    level: 2,
    gen(R) {
      const method = R.pick(['올림', '버림', '반올림']);
      const isHundred = method !== '반올림';
      const unit = isHundred ? 100 : 1000;
      const placeName = isHundred ? '백의 자리' : '천의 자리';
      const k = isHundred ? R.int(12, 88) : R.int(2, 8);
      const target = k * unit;

      let ansVal, wrongs;
      if (method === '올림') {
        ansVal = target - R.int(1, 99);
        wrongs = [
          target - 100,
          target - 100 - R.int(1, 90),
          target + R.int(1, 90),
          target + 100 + R.int(1, 90),
          target - 200 - R.int(1, 50)
        ];
      } else if (method === '버림') {
        ansVal = target + R.int(1, 99);
        wrongs = [
          target + 100,
          target + 100 + R.int(1, 90),
          target - R.int(1, 90),
          target - 100 - R.int(1, 90),
          target + 200 + R.int(1, 50)
        ];
      } else {
        ansVal = target + R.pick([-R.int(1, 490), R.int(1, 490)]);
        wrongs = [
          target + R.int(500, 950),
          target - R.int(501, 950),
          target + R.int(1050, 1450),
          target - R.int(1050, 1450),
          target + R.int(510, 890)
        ];
      }

      const ansStr = '$' + ansVal + '$';
      const { choices, answer } = H.choices(R, ansStr, wrongs.map(v => '$' + v + '$'));

      return {
        question: method + '하여 ' + placeName + '까지 나타내면 ' + H.m(target) + '이 되는 수를 고르세요.',
        choices,
        answer,
        solution: ansStr + H.josa(ansVal, '을를') + ' ' + method + '하여 ' + placeName + '까지 나타내면 ' + H.m(target) + '이 된다.'
      };
    }
  });

  // 묶음 19-2: 번호 38 (2단계)
  T.push({
    id: 'w52221',
    name: '반올림하여 주어진 수가 아닌 것 찾기',
    pages: [38],
    level: 2,
    gen(R) {
      const k = R.int(2, 8);
      const target = k * 1000;
      const ansVal = R.pick([target + R.int(500, 890), target - R.int(501, 890)]);
      const okVals = [
        target - R.int(10, 480),
        target + R.int(10, 240),
        target + R.int(250, 490),
        target - R.int(250, 490)
      ];
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([ansVal, ...okVals]);
      const ansIdx = order.indexOf(ansVal);

      const items = order.map((v, i) => labels[i] + '. ' + v);

      return {
        question: '반올림하여 천의 자리까지 나타낸 수가 ' + H.m(target) + '이 아닌 것의 기호를 고르세요.',
        figure: {
          tool: 'drawRangeBoxE176H',
          input: {
            mode: 'numBox',
            cols: 2,
            align: 'left',
            items
          }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: H.m(ansVal) + H.josa(ansVal, '을를') + ' 반올림하여 천의 자리까지 나타내면 ' + H.m(Math.round(ansVal / 1000) * 1000) + '이다.'
      };
    }
  });

  // 묶음 20: 번호 39, 40 (4단계)
  T.push({
    id: 'w52222',
    name: '묶음 단위로 물건을 살 때 필요한 개수 구하기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const itemInfo = R.pick([
        { item: '공책', unit: '권', s10: '대형 마트', s100: '공장' },
        { item: '귤', unit: '개', s10: '과일 가게', s100: '도매 시장' },
        { item: '연필', unit: '자루', s10: '문구점', s100: '도매상' },
        { item: '사과', unit: '개', s10: '과일 가게', s100: '농장' }
      ]);
      const h = R.int(1, 5);
      const t = R.int(1, 8);
      const o = R.int(1, 9);
      const n = h * 100 + t * 10 + o;

      const ans10 = h * 100 + (t + 1) * 10;
      const ans100 = (h + 1) * 100;
      const ansStr = '㉠ $' + ans10 + '$, ㉡ $' + ans100 + '$';

      const wrongs = [
        '㉠ $' + (h * 100 + t * 10) + '$, ㉡ $' + (h * 100) + '$',
        '㉠ $' + ans10 + '$, ㉡ $' + (h * 100) + '$',
        '㉠ $' + (h * 100 + t * 10) + '$, ㉡ $' + ans100 + '$',
        '㉠ $' + (ans10 + 10) + '$, ㉡ $' + ans100 + '$',
        '㉠ $' + ans10 + '$, ㉡ $' + (ans100 + 100) + '$'
      ];
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: '학생 ' + H.m(n) + '명에게 ' + itemInfo.item + H.josa(itemInfo.item, '을를') + ' $1$' + itemInfo.unit + '씩 나누어 주려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• ' + itemInfo.s10 + '에서 사려면 ' + itemInfo.item + H.josa(itemInfo.item, '을를') + ' ㉠' + itemInfo.unit + ' 사야 합니다.\n• ' + itemInfo.s100 + '에서 사려면 ' + itemInfo.item + H.josa(itemInfo.item, '을를') + ' ㉡' + itemInfo.unit + ' 사야 합니다.',
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            headers: [itemInfo.s10, itemInfo.s100],
            rows: [
              ['10' + itemInfo.unit + '씩 묶음으로 팝니다.', '100' + itemInfo.unit + '씩 묶음으로 팝니다.']
            ]
          }
        },
        choices,
        answer,
        solution: H.m(n) + H.josa(n, '을를') + ' 올림하여 십의 자리까지 나타내면 ' + H.m(ans10) + '이고, 백의 자리까지 나타내면 ' + H.m(ans100) + '이다.'
      };
    }
  });

  // 묶음 21: 번호 41 (4단계)
  T.push({
    id: 'w52223',
    name: '올림하여 주어진 수가 되도록 빈칸의 숫자 구하기',
    pages: [41],
    level: 4,
    gen(R) {
      const k = R.int(2, 9);
      const target = k * 1000;
      const d1 = R.int(1, 9);
      const d0 = R.int(1, 9);
      const a = k - 1;
      const b = 9;

      const ansStr = '㉠ $' + a + '$, ㉡ $' + b + '$';
      const wrongs = [
        '㉠ $' + k + '$, ㉡ $' + b + '$',
        '㉠ $' + a + '$, ㉡ $8$',
        '㉠ $' + k + '$, ㉡ $1$',
        '㉠ $' + a + '$, ㉡ $1$',
        '㉠ $' + (a === 1 ? 2 : a - 1) + '$, ㉡ $' + b + '$'
      ];
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: '다음 네 자리 수를 올림하여 백의 자리까지 나타내면 ' + H.m(target) + '이 됩니다. ㉠, ㉡에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawRoundBoxE179H',
          input: {
            mode: 'digitBox',
            tokens: ['[㉠]', '[㉡]', String(d1), String(d0)],
            accentColor: '파랑'
          }
        },
        choices,
        answer,
        solution: '백의 자리 아래의 수 $' + d1 + d0 + '$는 $0$이 아니므로 올림하여 ' + H.m(target) + '이 되려면 올림하기 전의 수는 $' + a + '9' + d1 + d0 + '$이어야 하므로 ㉠은 ' + H.m(a) + ', ㉡은 $9$이다.'
      };
    }
  });

  // 묶음 22: 번호 42, 43 (3단계)
  T.push({
    id: 'w52224',
    name: '올림에 대해 잘못 말한 친구 찾기',
    pages: [42, 43],
    level: 3,
    gen(R) {
      const names = R.sample(['진규', '호진', '채영', '성은', '민서', '도윤', '지아', '하준'], 5);
      const places = [
        { name: '십의 자리', unit: 10 },
        { name: '백의 자리', unit: 100 },
        { name: '천의 자리', unit: 1000 }
      ];

      const wrongIdx = R.int(0, 4);
      const items = names.map((nm, i) => {
        const p = R.pick(places);
        const head = R.int(12, 88) * 100;
        const base = Math.floor(head / p.unit) * p.unit;
        const rem = R.int(1, p.unit - 1);
        const num = base + rem;
        const correctVal = base + p.unit;
        const shownVal = (i === wrongIdx) ? base : correctVal;
        return {
          name: nm,
          text: num + H.josa(num, '을를') + ' 올림하여 ' + p.name + '까지 나타내면 ' + shownVal + '이에요.'
        };
      });

      return {
        question: '다음 중 잘못 말한 친구를 고르세요.',
        figure: {
          tool: 'drawRoundBoxE179H',
          input: {
            mode: 'speakersBox',
            items,
            accentColor: '초록'
          }
        },
        choices: names,
        answer: wrongIdx + 1,
        solution: names[wrongIdx] + H.josa(names[wrongIdx], '이가') + ' 올림해야 할 수를 버림하여 말했으므로 잘못 말했다.'
      };
    }
  });

  // 묶음 23: 번호 44, 45 (1단계)
  T.push({
    id: 'w52225',
    name: '자연수를 버림하여 주어진 자리까지 나타내기',
    pages: [44, 45],
    level: 1,
    gen(R) {
      const mode = R.int(0, 2);
      let placeName, unit, num;
      if (mode === 0) {
        placeName = '십의 자리';
        unit = 10;
        num = R.int(12, 98) * 10 + R.int(1, 9);
      } else if (mode === 1) {
        placeName = '백의 자리';
        unit = 100;
        num = R.int(12, 98) * 100 + R.int(11, 99);
      } else {
        placeName = '천의 자리';
        unit = 1000;
        num = R.int(12, 89) * 1000 + R.int(11, 98) * 10;
      }
      const ans = Math.floor(num / unit) * unit;

      return {
        question: '다음 수를 버림하여 ' + placeName + '까지 나타낸 수를 쓰세요.',
        figure: {
          tool: 'drawRangeBoxE176H',
          input: {
            mode: 'numBox',
            items: [String(num)]
          }
        },
        answer: ans,
        solution: H.m(num) + H.josa(num, '을를') + ' 버림하여 ' + placeName + '까지 나타내면 ' + H.m(ans) + '이다.'
      };
    }
  });

  return {
    unit: 'w522',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w522',e)}}
