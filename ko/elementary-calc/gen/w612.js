// ---- w612
if(!CALLS['w612']){CALLS['w612']=1;try{
REGISTER((function (H) {
  const T = [];

  const NAMES = ['희성', '정민', '현주', '서우', '성희', '명진', '동석', '성민', '성주', '수진', '서훈', '지효', '예린', '린아', '지수', '민우', '수민', '현우', '지훈', '지호'];

  const THEMES4 = [
    { title: '취미 활동', catHeader: '취미 활동', valHeader: '학생 수(명)', unit: '명', cats: ['게임', '운동', '악기 연주', '기타'] },
    { title: '좋아하는 운동', catHeader: '운동', valHeader: '학생 수(명)', unit: '명', cats: ['축구', '야구', '농구', '기타'] },
    { title: '좋아하는 간식', catHeader: '간식', valHeader: '학생 수(명)', unit: '명', cats: ['떡볶이', '햄버거', '빵', '기타'] },
    { title: '종류별 꽃의 수', catHeader: '종류', valHeader: '꽃 수(송이)', unit: '송이', cats: ['장미', '튤립', '해바라기', '기타'] },
    { title: '장래 희망별 학생 수', catHeader: '장래 희망', valHeader: '학생 수(명)', unit: '명', cats: ['연예인', '과학자', '의사', '기타'] },
    { title: '좋아하는 야채', catHeader: '야채', valHeader: '학생 수(명)', unit: '명', cats: ['오이', '가지', '당근', '기타'] },
    { title: '학급 문고', catHeader: '종류', valHeader: '책의 수(권)', unit: '권', cats: ['동화책', '위인전', '과학책', '기타'] },
    { title: '좋아하는 악기', catHeader: '악기', valHeader: '학생 수(명)', unit: '명', cats: ['피아노', '바이올린', '플루트', '기타'] },
    { title: '심어져 있는 나무', catHeader: '종류', valHeader: '나무 수(그루)', unit: '그루', cats: ['밤나무', '전나무', '소나무', '목련'] },
    { title: '좋아하는 색깔별 학생 수', catHeader: '색깔', valHeader: '학생 수(명)', unit: '명', cats: ['파란색', '빨간색', '노란색', '초록색'] },
    { title: '받고 싶은 선물별 학생 수', catHeader: '선물', valHeader: '학생 수(명)', unit: '명', cats: ['스마트폰', '옷', '운동화', '기타'] },
    { title: '좋아하는 음식별 학생 수', catHeader: '음식', valHeader: '학생 수(명)', unit: '명', cats: ['한식', '중식', '양식', '기타'] },
    { title: '재배하는 식물별 학생 수', catHeader: '식물', valHeader: '학생 수(명)', unit: '명', cats: ['강낭콩', '봉숭아', '나팔꽃', '기타'] },
    { title: '좋아하는 과일별 학생 수', catHeader: '과일', valHeader: '학생 수(명)', unit: '명', cats: ['사과', '포도', '딸기', '키위'] },
    { title: '존경하는 위인별 학생 수', catHeader: '위인', valHeader: '학생 수(명)', unit: '명', cats: ['세종 대왕', '안중근', '이순신', '기타'] },
    { title: '기르는 동물별 학생 수', catHeader: '동물', valHeader: '학생 수(명)', unit: '명', cats: ['강아지', '고양이', '햄스터', '기타'] }
  ];

  const PCT_SETS4_5 = [
    [40, 25, 20, 15], [35, 30, 20, 15], [45, 25, 20, 10],
    [40, 30, 20, 10], [50, 20, 15, 15], [35, 25, 25, 15],
    [45, 20, 20, 15], [30, 25, 25, 20], [50, 25, 15, 10]
  ];

  // 묶음 1 (문항 1, 2) - 3단계
  T.push({
    id: 'w61201',
    name: '표와 식을 보고 백분율 구하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const name = R.pick(NAMES);
      const th = R.pick(THEMES4);
      const total = R.pick([20, 40, 50, 100, 200, 500]);
      const pcts = R.pick(PCT_SETS4_5).slice();
      const vals = pcts.map(p => (total * p) / 100);

      const mode = R.int(0, 1);
      if (mode === 0) {
        const question = `${name}네 반 학생들의 ${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 표입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        const figure = {
          tool: 'drawGraphComboE207H',
          input: {
            order: ['table', 'eqs'],
            table: {
              title: th.title,
              headers: [th.catHeader, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
              rows: [[th.valHeader, vals[0], vals[1], vals[2], vals[3], total]]
            },
            eqs: [
              { label: th.cats[0], num: vals[0], den: total, rhs: `${pcts[0]} (%)` },
              { label: th.cats[1], num: '㉠', den: total, rhs: '㉡ (%)' },
              { label: th.cats[2], num: '㉢', den: total, rhs: '㉣ (%)' },
              { label: th.cats[3], num: vals[3], den: total, rhs: `${pcts[3]} (%)` }
            ]
          }
        };
        const correct = `${vals[1]}, ${pcts[1]}, ${vals[2]}, ${pcts[2]}`;
        const wrongs = [
          `${pcts[1]}, ${vals[1]}, ${pcts[2]}, ${vals[2]}`,
          `${vals[1]}, ${pcts[1] + 5}, ${vals[2]}, ${pcts[2] - 5}`,
          `${vals[2]}, ${pcts[2]}, ${vals[1]}, ${pcts[1]}`,
          `${vals[1]}, ${vals[1]}, ${vals[2]}, ${vals[2]}`,
          `${vals[1] + 2}, ${pcts[1]}, ${vals[2] - 2}, ${pcts[2]}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const solution = `${th.cats[1]}의 백분율은 $\\frac{${vals[1]}}{${total}} \\times 100 = ${pcts[1]}(\\%)$이고, ${th.cats[2]}의 백분율은 $\\frac{${vals[2]}}{${total}} \\times 100 = ${pcts[2]}(\\%)$이다.`;
        return { question, figure, choices, answer, solution };
      } else {
        const idx = R.int(1, 2);
        const question = `${name}네 학교 학생들의 ${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 표입니다. ${th.cats[idx]}의 백분율을 구할 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        const figure = {
          tool: 'drawGraphComboE207H',
          input: {
            order: ['table', 'eqs'],
            table: {
              title: th.title,
              headers: [th.catHeader, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
              rows: [[th.valHeader, vals[0], vals[1], vals[2], vals[3], total]]
            },
            eqs: [
              { label: th.cats[0], num: vals[0], den: total, rhs: `${pcts[0]} (%)` },
              { label: th.cats[idx], num: '㉠', den: total, rhs: '㉡ (%)' }
            ]
          }
        };
        const correct = `${vals[idx]}, ${pcts[idx]}`;
        const wrongs = [
          `${pcts[idx]}, ${vals[idx]}`,
          `${vals[idx]}, ${pcts[idx] + 5}`,
          `${vals[idx]}, ${pcts[idx] - 5}`,
          `${vals[3 - idx]}, ${pcts[3 - idx]}`,
          `${vals[idx] + 5}, ${pcts[idx]}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const solution = `전체에 대한 ${th.cats[idx]}의 비율에 $100$을 곱하면 $\\frac{${vals[idx]}}{${total}} \\times 100 = ${pcts[idx]}(\\%)$이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  // 묶음 2 (문항 3, 4) - 2단계
  T.push({
    id: 'w61202',
    name: '표에서 백분율의 합계 또는 빈칸 구하기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const name = R.pick(NAMES);
      const th = R.pick(THEMES4);
      const total = R.pick([50, 100, 140, 200, 300, 400]);
      const pcts = R.pick(PCT_SETS4_5).slice();
      const vals = pcts.map(p => (total * p) / 100);
      const askIdx = R.int(0, 4);

      const pctRow = ['백분율(%)', pcts[0], pcts[1], pcts[2], pcts[3], 100];
      pctRow[askIdx + 1] = '□';

      let question, answer, solution;
      if (askIdx === 4) {
        question = `${name}네 학교에서 ${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 표입니다. 각 항목의 백분율을 모두 더한 값을 구해 □ 안에 알맞은 수를 쓰세요.`;
        answer = 100;
        solution = `각 항목의 백분율을 모두 더하면 $${pcts[0]} + ${pcts[1]} + ${pcts[2]} + ${pcts[3]} = 100(\\%)$이다.`;
      } else {
        question = `${name}네 학교에서 ${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 표입니다. 각 항목의 백분율의 합계가 $100\\%$일 때, □ 안에 알맞은 수를 쓰세요.`;
        answer = pcts[askIdx];
        const sumOthers = 100 - pcts[askIdx];
        solution = `각 항목의 백분율의 합은 $100\\%$이므로 □ 안에 알맞은 수는 $100 - ${sumOthers} = ${pcts[askIdx]}$이다.`;
      }

      const figure = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'table',
          headers: [th.catHeader, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
          rows: [
            [th.valHeader, vals[0], vals[1], vals[2], vals[3], total],
            pctRow
          ]
        }
      };
      return { question, figure, answer, solution };
    }
  });

  // 묶음 3 (문항 5, 6, 7, 8) - 4단계
  T.push({
    id: 'w61203',
    name: '표를 보고 바르게 나타낸 띠그래프 고르기',
    pages: [5, 6, 7, 8],
    level: 4,
    gen(R) {
      const name = R.pick(NAMES);
      const th = R.pick(THEMES4);
      const total = R.pick([20, 30, 40, 60, 100]);
      let pcts;
      if (total === 30 || total === 60) {
        pcts = R.pick([[40, 30, 20, 10], [50, 20, 20, 10], [30, 30, 20, 20]]).slice();
      } else {
        pcts = R.pick(PCT_SETS4_5).slice();
      }
      const vals = pcts.map(p => (total * p) / 100);

      const wrongPcts = pcts.slice();
      if (wrongPcts[1] >= 10) {
        wrongPcts[1] -= 5;
        wrongPcts[2] += 5;
      } else {
        wrongPcts[0] -= 5;
        wrongPcts[1] += 5;
      }

      const isGaCorrect = R.int(0, 1) === 0;
      const gaPcts = isGaCorrect ? pcts : wrongPcts;
      const naPcts = isGaCorrect ? wrongPcts : pcts;

      const makeSegs = (arr) => th.cats.map((c, i) => ({
        name: c,
        pct: arr[i],
        callout: arr[i] <= 10 ? 'bot' : false
      }));

      const figure = {
        tool: 'drawBandGraphE207H',
        input: {
          title: `${th.title} (${th.cats[0]} ${vals[0]}${th.unit}, ${th.cats[1]} ${vals[1]}${th.unit}, ${th.cats[2]} ${vals[2]}${th.unit}, ${th.cats[3]} ${vals[3]}${th.unit}, 합계 ${total}${th.unit})`,
          bands: [
            { rowLabel: '가', scale: true, segments: makeSegs(gaPcts) },
            { rowLabel: '나', scale: true, segments: makeSegs(naPcts) }
          ]
        }
      };

      const question = `${name}네 반 학생들의 ${th.title}${H.josa(th.title, '을를')} 조사하였더니 ${th.cats[0]}${H.josa(th.cats[0], '은는')} $${vals[0]}$${th.unit}, ${th.cats[1]}${H.josa(th.cats[1], '은는')} $${vals[1]}$${th.unit}, ${th.cats[2]}${H.josa(th.cats[2], '은는')} $${vals[2]}$${th.unit}, ${th.cats[3]}${H.josa(th.cats[3], '은는')} $${vals[3]}$${th.unit}으로 합계가 $${total}$${th.unit}이었습니다. 띠그래프로 바르게 나타낸 것과 ${th.cats[1]}의 백분율을 바르게 짝 지은 것을 고르세요.`;

      const correctLabel = isGaCorrect ? '가' : '나';
      const wrongLabel = isGaCorrect ? '나' : '가';
      const correct = `${correctLabel}, $${pcts[1]}\\%$`;
      const wrongs = [
        `${wrongLabel}, $${wrongPcts[1]}\\%$`,
        `${correctLabel}, $${wrongPcts[1]}\\%$`,
        `${wrongLabel}, $${pcts[1]}\\%$`,
        `${correctLabel}, $${pcts[2]}\\%$`,
        `${wrongLabel}, $${pcts[0]}\\%$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `각 항목의 백분율은 ${th.cats[0]} $${pcts[0]}\\%$, ${th.cats[1]} $${pcts[1]}\\%$, ${th.cats[2]} $${pcts[2]}\\%$, ${th.cats[3]} $${pcts[3]}\\%$이므로 바르게 나타낸 띠그래프는 ${correctLabel}이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 4 & 묶음 6 (문항 9, 10, 13, 14) - 3단계
  T.push({
    id: 'w61204',
    name: '항목별 백분율을 구하여 표 완성하기',
    pages: [9, 10, 13, 14],
    level: 3,
    gen(R) {
      const name = R.pick(NAMES);
      const is3Cols = R.int(0, 1) === 0;
      if (is3Cols) {
        const themes3 = [
          { title: '음식의 종류', catH: '음식', valH: '외식 횟수(번)', cats: ['한식', '중식', '일식'] },
          { title: '농장 동물 수', catH: '동물', valH: '동물 수(마리)', cats: ['닭', '오리', '돼지'] },
          { title: '관람한 영화 종류', catH: '종류', valH: '관람 수(편)', cats: ['만화', '액션', '코미디'] },
          { title: '교통수단별 학생 수', catH: '교통수단', valH: '학생 수(명)', cats: ['버스', '지하철', '도보'] }
        ];
        const th = R.pick(themes3);
        const total = R.pick([25, 50, 100, 200]);
        const pctSets3 = [[28, 48, 24], [40, 36, 24], [44, 32, 24], [52, 28, 20], [36, 44, 20], [48, 32, 20]];
        const pcts = R.pick(pctSets3).slice();
        const vals = pcts.map(p => (total * p) / 100);

        const question = `${name}네가 조사하여 작성한 ${th.title} 표입니다. 각 항목의 백분율을 구할 때 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        const figure = {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'table',
            headers: [th.catH, th.cats[0], th.cats[1], th.cats[2], '합계'],
            rows: [
              [th.valH, vals[0], vals[1], vals[2], total],
              ['백분율(%)', '㉠', '㉡', '㉢', 100]
            ]
          }
        };
        const correct = `${pcts[0]}, ${pcts[1]}, ${pcts[2]}`;
        const wrongs = [
          `${pcts[1]}, ${pcts[0]}, ${pcts[2]}`,
          `${pcts[0] + 4}, ${pcts[1] - 4}, ${pcts[2]}`,
          `${pcts[0]}, ${pcts[2]}, ${pcts[1]}`,
          `${vals[0]}, ${vals[1]}, ${vals[2]}`,
          `${pcts[0] - 2}, ${pcts[1] + 2}, ${pcts[2]}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const solution = `전체 $${total}$에 대한 각 항목의 백분율을 구하면 ㉠은 $${pcts[0]}$, ㉡은 $${pcts[1]}$, ㉢은 $${pcts[2]}$이다.`;
        return { question, figure, choices, answer, solution };
      } else {
        const th = R.pick(THEMES4);
        const total = R.pick([40, 50, 100, 200, 400]);
        const pcts = R.pick(PCT_SETS4_5).slice();
        const vals = pcts.map(p => (total * p) / 100);

        const question = `${name}네 반에서 ${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 표입니다. 종류별로 백분율을 구할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        const figure = {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'table',
            headers: [th.catHeader, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
            rows: [
              [th.valHeader, vals[0], vals[1], vals[2], vals[3], total],
              ['백분율(%)', '㉠', '㉡', '㉢', '㉣', 100]
            ]
          }
        };
        const correct = `${pcts[0]}, ${pcts[1]}, ${pcts[2]}, ${pcts[3]}`;
        const wrongs = [
          `${pcts[1]}, ${pcts[0]}, ${pcts[2]}, ${pcts[3]}`,
          `${pcts[0] + 5}, ${pcts[1] - 5}, ${pcts[2]}, ${pcts[3]}`,
          `${pcts[0]}, ${pcts[1]}, ${pcts[3]}, ${pcts[2]}`,
          `${vals[0]}, ${vals[1]}, ${vals[2]}, ${vals[3]}`,
          `${pcts[0] - 5}, ${pcts[1]}, ${pcts[2] + 5}, ${pcts[3]}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const solution = `전체 $${total}$에 대한 각 항목의 백분율을 구하면 ㉠은 $${pcts[0]}$, ㉡은 $${pcts[1]}$, ㉢은 $${pcts[2]}$, ㉣은 $${pcts[3]}$이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  // 묶음 5 (문항 11, 12) - 4단계
  T.push({
    id: 'w61205',
    name: '표의 빈칸을 채우고 띠그래프 완성하기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const themes = [
        { title: '권장 영양소별 비율', catH: '영양소', cats: ['단백질', '탄수화물', '지방', '기타'] },
        { title: '불만 사항별 비율', catH: '불만 사항', cats: ['작동 불량', '배송 불만', '편리성 부족', '기타'] },
        { title: '쓰레기 배출량 비율', catH: '종류', cats: ['플라스틱', '종이류', '음식물', '기타'] },
        { title: '에너지 소비량 비율', catH: '에너지', cats: ['전기', '도시가스', '석유', '기타'] }
      ];
      const th = R.pick(themes);
      const pcts = R.pick([
        [15, 60, 20, 5],
        [40, 25, 20, 15],
        [35, 30, 20, 15],
        [45, 25, 20, 10],
        [20, 50, 20, 10],
        [30, 40, 20, 10]
      ]).slice();

      const figure = {
        tool: 'drawGraphComboE207H',
        input: {
          order: ['table', 'band'],
          table: {
            title: th.title,
            headers: [th.catH, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
            rows: [['백분율(%)', pcts[0], '㉠', pcts[2], pcts[3], '㉡']]
          },
          band: {
            title: th.title,
            scale: true,
            segments: [
              { name: th.cats[0], pct: pcts[0], blankPct: '㉢', callout: pcts[0] <= 15 ? 'bot' : false },
              { name: th.cats[1], pct: pcts[1], blankName: '㉣' },
              { name: th.cats[2], pct: pcts[2], blankPct: '㉤' },
              { name: th.cats[3], pct: pcts[3], callout: 'bot' }
            ]
          }
        }
      };

      const question = `${th.title}${H.josa(th.title, '을를')} 나타낸 표와 띠그래프입니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.`;
      const correct = `${pcts[1]}, 100, ${pcts[0]}, ${th.cats[1]}, ${pcts[2]}`;
      const wrongs = [
        `${pcts[1]}, 100, ${pcts[2]}, ${th.cats[1]}, ${pcts[0]}`,
        `${pcts[1] + 5}, 100, ${pcts[0]}, ${th.cats[1]}, ${pcts[2]}`,
        `${pcts[1]}, 100, ${pcts[0]}, ${th.cats[2]}, ${pcts[2]}`,
        `${pcts[0]}, 100, ${pcts[1]}, ${th.cats[1]}, ${pcts[2]}`,
        `${pcts[1]}, 95, ${pcts[0]}, ${th.cats[1]}, ${pcts[2]}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `백분율의 합계 ㉡은 $100$이고, ㉠은 $100 - (${pcts[0]} + ${pcts[2]} + ${pcts[3]}) = ${pcts[1]}$이다. 표를 보고 띠그래프를 채우면 ㉢은 $${pcts[0]}$, ㉣은 ${th.cats[1]}, ㉤은 $${pcts[2]}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 7 (문항 15, 16) - 4단계
  T.push({
    id: 'w61206',
    name: '원그래프의 눈금을 보고 빈칸 완성하기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const themes = [
        { title: '가고 싶어 하는 산', cats: ['설악산', '한라산', '금강산', '백두산'] },
        { title: '여행하고 싶은 섬', cats: ['제주도', '울릉도', '거제도', '강화도'] },
        { title: '체험하고 싶은 활동', cats: ['도자기', '천문대', '숲 체험', '전통 놀이'] },
        { title: '좋아하는 계절 과일', cats: ['수박', '딸기', '복숭아', '귤'] }
      ];
      const th = R.pick(themes);
      const pcts = R.pick([
        [40, 30, 20, 10],
        [35, 30, 25, 10],
        [45, 25, 20, 10],
        [40, 25, 20, 15],
        [35, 35, 20, 10],
        [45, 30, 15, 10]
      ]).slice();

      const figure = {
        tool: 'drawPieGraphE207H',
        input: {
          title: th.title,
          ticks: '5',
          segments: [
            { name: th.cats[0], pct: pcts[0], blankPct: '㉠' },
            { name: th.cats[1], pct: pcts[1], blankName: '㉡' },
            { name: th.cats[2], pct: pcts[2], blankPct: '㉢' },
            { name: th.cats[3], pct: pcts[3], callout: true }
          ]
        }
      };

      const question = `'${th.title}'별 백분율을 나타낸 원그래프입니다. 비율이 두 번째로 높은 항목이 '${th.cats[1]}'일 때, ㉠, ㉡, ㉢에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.`;
      const correct = `${pcts[0]}, ${th.cats[1]}, ${pcts[2]}`;
      const wrongs = [
        `${pcts[2]}, ${th.cats[1]}, ${pcts[0]}`,
        `${pcts[0] - 5}, ${th.cats[1]}, ${pcts[2] + 5}`,
        `${pcts[0]}, ${th.cats[2]}, ${pcts[2]}`,
        `${pcts[0] + 5}, ${th.cats[1]}, ${pcts[2] - 5}`,
        `${pcts[1]}, ${th.cats[1]}, ${pcts[2]}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `원그래프의 눈금 한 칸은 $5\\%$이므로 ㉠은 $${pcts[0]}$, ㉡은 ${th.cats[1]}, ㉢은 $${pcts[2]}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 8 (문항 17) - 3단계
  T.push({
    id: 'w61207',
    name: '표를 보고 원그래프의 두 빈칸 채우기',
    pages: [17],
    level: 3,
    gen(R) {
      const th = R.pick(THEMES4);
      const pcts = R.pick(PCT_SETS4_5).slice();

      const figure = {
        tool: 'drawGraphComboE207H',
        input: {
          order: ['table', 'pie'],
          table: {
            title: th.title,
            headers: [th.catHeader, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
            rows: [['백분율(%)', pcts[0], pcts[1], pcts[2], pcts[3], 100]]
          },
          pie: {
            title: th.title,
            ticks: '5',
            segments: [
              { name: th.cats[0], pct: pcts[0] },
              { name: th.cats[1], pct: pcts[1], blankPct: '㉠' },
              { name: th.cats[2], pct: pcts[2], blankPct: '㉡' },
              { name: th.cats[3], pct: pcts[3], callout: true }
            ]
          }
        }
      };

      const question = `백분율로 나타낸 표를 보고 원그래프 안의 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const correct = `${pcts[1]}, ${pcts[2]}`;
      const wrongs = [
        `${pcts[2]}, ${pcts[1]}`,
        `${pcts[0]}, ${pcts[1]}`,
        `${pcts[1]}, ${pcts[3]}`,
        `${pcts[0]}, ${pcts[2]}`,
        `${pcts[1] + 5}, ${pcts[2] - 5}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `표에서 ${th.cats[1]}의 백분율은 $${pcts[1]}\\%$이므로 ㉠은 $${pcts[1]}$이고, ${th.cats[2]}의 백분율은 $${pcts[2]}\\%$이므로 ㉡은 $${pcts[2]}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 9 (문항 18) - 4단계
  T.push({
    id: 'w61208',
    name: '표를 보고 원그래프의 모든 빈칸 채우기',
    pages: [18],
    level: 4,
    gen(R) {
      const th = R.pick(THEMES4);
      const pcts = R.pick(PCT_SETS4_5).slice();

      const figure = {
        tool: 'drawGraphComboE207H',
        input: {
          order: ['table', 'pie'],
          table: {
            title: th.title,
            headers: [th.catHeader, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
            rows: [['백분율(%)', pcts[0], pcts[1], pcts[2], pcts[3], 100]]
          },
          pie: {
            title: th.title,
            ticks: '5',
            segments: [
              { name: th.cats[0], pct: pcts[0], blankPct: '㉠' },
              { name: th.cats[1], pct: pcts[1], blankPct: '㉡' },
              { name: th.cats[2], pct: pcts[2], blankPct: '㉢' },
              { name: th.cats[3], pct: pcts[3], blankPct: '㉣', callout: true }
            ]
          }
        }
      };

      const question = `백분율로 나타낸 표를 보고 원그래프 안의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const correct = `${pcts[0]}, ${pcts[1]}, ${pcts[2]}, ${pcts[3]}`;
      const wrongs = [
        `${pcts[0]}, ${pcts[2]}, ${pcts[1]}, ${pcts[3]}`,
        `${pcts[1]}, ${pcts[0]}, ${pcts[2]}, ${pcts[3]}`,
        `${pcts[0]}, ${pcts[1]}, ${pcts[3]}, ${pcts[2]}`,
        `${pcts[3]}, ${pcts[2]}, ${pcts[1]}, ${pcts[0]}`,
        `${pcts[0] - 5}, ${pcts[1] + 5}, ${pcts[2]}, ${pcts[3]}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `표의 백분율을 순서대로 옮기면 ㉠은 $${pcts[0]}$, ㉡은 $${pcts[1]}$, ㉢은 $${pcts[2]}$, ㉣은 $${pcts[3]}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 10 & 묶음 11 (문항 19, 20, 21, 22, 23, 24) - 2단계
  T.push({
    id: 'w61209',
    name: '띠그래프에서 특정 항목의 백분율 읽기',
    pages: [19, 20, 21, 22, 23, 24],
    level: 2,
    gen(R) {
      const name = R.pick(NAMES);
      const th = R.pick(THEMES4);
      const pcts = R.pick(PCT_SETS4_5).slice();
      const idx = R.int(0, 3);

      const figure = {
        tool: 'drawBandGraphE207H',
        input: {
          title: th.title,
          scale: true,
          segments: th.cats.map((c, i) => ({
            name: c,
            pct: pcts[i],
            callout: pcts[i] <= 15 && i >= 2 ? 'bot' : false
          }))
        }
      };

      const question = `${name}네 학교 학생들이 조사한 '${th.title}' 띠그래프입니다. '${th.cats[idx]}' 항목은 전체의 몇 $\\%$인지 구하세요.`;
      const answer = pcts[idx];
      const solution = `띠그래프에서 '${th.cats[idx]}' 항목은 전체의 $${pcts[idx]}\\%$이다.`;
      return { question, figure, answer, solution };
    }
  });

  // 묶음 12 (문항 25, 26, 27, 28) - 2단계
  T.push({
    id: 'w61210',
    name: '띠그래프에서 가장 많은 항목 찾기',
    pages: [25, 26, 27, 28],
    level: 2,
    gen(R) {
      const name = R.pick(NAMES);
      const themes = [
        { title: '좋아하는 계절별 학생 수', catName: '계절', cats: ['가을', '봄', '여름', '겨울', '건기'] },
        { title: '가고 싶은 여행 장소', catName: '여행 장소', cats: ['설악산', '한라산', '지리산', '북한산', '내장산'] },
        { title: '좋아하는 과일별 학생 수', catName: '과일', cats: ['사과', '포도', '딸기', '키위', '바나나'] },
        { title: '좋아하는 운동별 학생 수', catName: '운동', cats: ['축구', '수영', '배드민턴', '태권도', '농구'] },
        { title: '좋아하는 동물별 학생 수', catName: '동물', cats: ['강아지', '고양이', '토끼', '햄스터', '앵무새'] }
      ];
      const th = R.pick(themes);
      const shuffledCats = R.shuffle(th.cats);
      const activeCats = shuffledCats.slice(0, 4);
      const extraCat = shuffledCats[4];

      const rawPcts = R.pick([
        [40, 25, 20, 15],
        [45, 25, 20, 10],
        [35, 30, 20, 15],
        [50, 20, 15, 15],
        [40, 30, 20, 10]
      ]).slice();

      const maxPct = rawPcts[0];
      const minPct = rawPcts[3];
      const pairs = activeCats.map((c, i) => ({ name: c, pct: rawPcts[i] }));
      const dispPairs = R.shuffle(pairs);

      const askMax = R.int(0, 1) === 0;
      const targetPair = dispPairs.find(p => p.pct === (askMax ? maxPct : minPct));

      const figure = {
        tool: 'drawBandGraphE207H',
        input: {
          title: th.title,
          scale: true,
          segments: dispPairs.map(p => ({
            name: p.name,
            pct: p.pct,
            callout: p.pct <= 10 ? 'bot' : false
          }))
        }
      };

      const question = `${name}네 반 학생들의 '${th.title}'${H.josa(th.title, '을를')} 조사하여 나타낸 띠그래프입니다. 가장 ${askMax ? '많은' : '적은'} 학생이 선택한 ${th.catName}${H.josa(th.catName, '은는')} 무엇인지 고르세요.`;
      const correct = targetPair.name;
      const wrongs = [...activeCats.filter(c => c !== correct), extraCat];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `백분율이 $${targetPair.pct}\\%$로 가장 ${askMax ? '높은' : '낮은'} '${correct}'${H.josa(correct, '이가')} 가장 ${askMax ? '많다' : '적다'}.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 13 (문항 29, 30) - 3단계
  T.push({
    id: 'w61211',
    name: '그래프를 보고 두 항목의 배수 관계 구하기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const name = R.pick(NAMES);
      const isPie = R.int(0, 1) === 0;
      const themes = [
        { title: '존경하는 위인별 학생 수', cats: ['세종 대왕', '신사임당', '이순신', '김구', '기타'] },
        { title: '좋아하는 색깔별 학생 수', cats: ['파란색', '초록색', '노란색', '빨간색', '기타'] },
        { title: '가고 싶은 체험 장소', cats: ['놀이공원', '과학관', '동물원', '박물관', '기타'] },
        { title: '좋아하는 과목별 학생 수', cats: ['체육', '수학', '미술', '국어', '기타'] }
      ];
      const th = R.pick(themes);
      const cases = [
        { pcts: [30, 25, 15, 10, 20], iA: 0, iB: 2, mult: 2 },
        { pcts: [30, 25, 15, 10, 20], iA: 0, iB: 3, mult: 3 },
        { pcts: [40, 25, 15, 10, 10], iA: 0, iB: 3, mult: 4 },
        { pcts: [36, 24, 18, 12, 10], iA: 0, iB: 2, mult: 2 },
        { pcts: [36, 24, 18, 12, 10], iA: 0, iB: 3, mult: 3 },
        { pcts: [36, 24, 18, 12, 10], iA: 1, iB: 3, mult: 2 },
        { pcts: [45, 20, 15, 10, 10], iA: 0, iB: 2, mult: 3 },
        { pcts: [45, 20, 15, 10, 10], iA: 1, iB: 3, mult: 2 }
      ];
      const cs = R.pick(cases);
      const catA = th.cats[cs.iA];
      const catB = th.cats[cs.iB];
      const pctA = cs.pcts[cs.iA];
      const pctB = cs.pcts[cs.iB];

      let figure;
      if (isPie) {
        figure = {
          tool: 'drawPieGraphE207H',
          input: {
            title: th.title,
            ticks: '5',
            segments: th.cats.map((c, i) => ({
              name: c,
              pct: cs.pcts[i],
              callout: cs.pcts[i] <= 12
            }))
          }
        };
      } else {
        figure = {
          tool: 'drawBandGraphE207H',
          input: {
            title: th.title,
            scale: true,
            segments: th.cats.map((c, i) => ({
              name: c,
              pct: cs.pcts[i],
              callout: cs.pcts[i] <= 12 ? 'bot' : false
            }))
          }
        };
      }

      const graphName = isPie ? '원그래프' : '띠그래프';
      const question = `${name}네 반 학생들의 '${th.title}'${H.josa(th.title, '을를')} 조사하여 나타낸 ${graphName}입니다. '${catA}' 항목을 선택한 학생 수는 '${catB}' 항목을 선택한 학생 수의 몇 배인지 쓰세요.`;
      const answer = cs.mult;
      const solution = `'${catA}'의 비율은 $${pctA}\\%$이고 '${catB}'의 비율은 $${pctB}\\%$이므로 $${pctA} \\div ${pctB} = ${cs.mult}$(배)이다.`;
      return { question, figure, answer, solution };
    }
  });

  // 묶음 14 (문항 31) - 4단계
  T.push({
    id: 'w61212',
    name: '원그래프를 보고 해석한 내용 중 틀린 것 찾기',
    pages: [31],
    level: 4,
    gen(R) {
      const name = R.pick(NAMES);
      const themes = [
        { title: '좋아하는 민속놀이별 학생 수', noun: '민속놀이', cats: ['윷놀이', '널뛰기', '연날리기', '제기차기', '기타'] },
        { title: '좋아하는 전통 음식별 학생 수', noun: '전통 음식', cats: ['불고기', '비빔밥', '잡채', '떡갈비', '기타'] },
        { title: '관심 있는 우주 분야별 학생 수', noun: '우주 분야', cats: ['태양계', '블랙홀', '인공위성', '우주선', '기타'] },
        { title: '좋아하는 구기 종목별 학생 수', noun: '구기 종목', cats: ['축구', '농구', '야구', '배구', '기타'] }
      ];
      const th = R.pick(themes);
      const pcts = R.pick([
        [50, 25, 11, 10, 4],
        [45, 25, 14, 10, 6],
        [40, 30, 15, 10, 5],
        [48, 22, 15, 10, 5]
      ]).slice();

      const figure = {
        tool: 'drawPieGraphE207H',
        input: {
          title: th.title,
          ticks: '5',
          segments: th.cats.map((c, i) => ({
            name: c,
            pct: pcts[i],
            callout: pcts[i] <= 11
          }))
        }
      };

      const question = `${name}네 학교 학생들이 조사한 '${th.title}' 원그래프입니다. 원그래프를 보고 알 수 있는 내용으로 틀린 것을 고르세요.`;
      const correct = `비율이 $20\\%$ 이상인 ${th.noun}${H.josa(th.noun, '은는')} ${th.cats[2]}, ${th.cats[1]}, ${th.cats[0]}입니다.`;
      const wrongs = [
        `가장 많은 학생이 선택한 ${th.noun}${H.josa(th.noun, '은는')} ${th.cats[0]}입니다.`,
        `${th.cats[2]} 또는 ${th.cats[3]}${H.josa(th.cats[3], '을를')} 선택한 학생 수는 전체의 $${pcts[2] + pcts[3]}\\%$입니다.`,
        `${th.cats[1]}${H.josa(th.cats[1], '을를')} 선택한 학생은 전체의 $${pcts[1]}\\%$입니다.`,
        `${th.cats[0]}${H.josa(th.cats[0], '을를')} 선택한 학생은 ${th.cats[1]}${H.josa(th.cats[1], '을를')} 선택한 학생보다 많습니다.`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${th.cats[2]}의 비율은 $${pcts[2]}\\%$로 $20\\%$ 미만이다. 비율이 $20\\%$ 이상인 것은 ${th.cats[0]}($${pcts[0]}\\%$)와 ${th.cats[1]}($${pcts[1]}\\%$)뿐이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 15 (문항 32, 33) - 4단계
  T.push({
    id: 'w61213',
    name: '조사한 글 자료를 읽고 백분율 표 완성하기 (4단계)',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const name = R.pick(NAMES);
      const themes = [
        { title: '존경하는 위인별 학생 수', topic: '존경하는 위인', catH: '위인', cats: ['세종 대왕', '안중근', '이순신', '기타'] },
        { title: '받고 싶은 선물별 학생 수', topic: '받고 싶은 생일 선물', catH: '선물', cats: ['휴대폰', '노트북', '학용품', '기타'] },
        { title: '가고 싶은 현장 학습 장소별 학생 수', topic: '가고 싶은 현장 학습 장소', catH: '장소', cats: ['놀이공원', '박물관', '과학관', '기타'] },
        { title: '희망하는 방과 후 수업별 학생 수', topic: '희망하는 방과 후 수업', catH: '수업', cats: ['코딩', '요리', '방송댄스', '기타'] }
      ];
      const th = R.pick(themes);
      const total = R.pick([200, 400, 500, 600, 800]);
      const pcts = R.pick([
        [35, 30, 20, 15],
        [40, 25, 15, 20],
        [45, 25, 20, 10],
        [40, 30, 20, 10],
        [35, 25, 25, 15]
      ]).slice();
      const vals = pcts.map(p => (total * p) / 100);

      const figure = {
        tool: 'drawGraphComboE207H',
        input: {
          order: ['topBox', 'table'],
          topBox: [
            `${name}네 학교 학생들을 대상으로 ${th.topic}을 조사하였더니`,
            `${th.cats[0]}은 ${vals[0]}명, ${th.cats[1]}은 ${vals[1]}명, ${th.cats[2]}은 ${vals[2]}명, ${th.cats[3]}는 ${vals[3]}명이었습니다.`
          ],
          table: {
            title: th.title,
            headers: [th.catH, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
            rows: [
              ['학생 수(명)', vals[0], vals[1], vals[2], '㉠', '㉡'],
              ['백분율(%)', '㉢', '㉣', '㉤', '㉥', 100]
            ]
          }
        }
      };

      const question = `자료를 읽고 표를 완성할 때 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const correct = `${vals[3]}, ${total}, ${pcts[0]}, ${pcts[1]}, ${pcts[2]}, ${pcts[3]}`;
      const wrongs = [
        `${vals[3]}, ${total}, ${pcts[1]}, ${pcts[0]}, ${pcts[2]}, ${pcts[3]}`,
        `${vals[3]}, ${total - vals[3]}, ${pcts[0]}, ${pcts[1]}, ${pcts[2]}, ${pcts[3]}`,
        `${vals[3]}, ${total}, ${pcts[0] + 5}, ${pcts[1] - 5}, ${pcts[2]}, ${pcts[3]}`,
        `${vals[2]}, ${total}, ${pcts[0]}, ${pcts[1]}, ${pcts[3]}, ${pcts[2]}`,
        `${vals[3]}, ${total}, ${pcts[0]}, ${pcts[1]}, ${pcts[2] + 5}, ${pcts[3] - 5}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${th.cats[3]} 학생 수 ㉠은 $${vals[3]}$, 합계 ㉡은 $${total}$이다. 각 항목의 백분율은 ㉢ $${pcts[0]}$, ㉣ $${pcts[1]}$, ㉤ $${pcts[2]}$, ㉥ $${pcts[3]}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 16 (문항 34, 35) - 3단계
  T.push({
    id: 'w61214',
    name: '원그래프를 보고 비율이 높은 항목부터 차례로 나열하기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const name = R.pick(NAMES);
      const themes = [
        { title: '좋아하는 전통 놀이별 학생 수', noun: '전통 놀이', cats: ['윷놀이', '그네', '제기차기', '투호', '강강술래'] },
        { title: '좋아하는 과일별 학생 수', noun: '과일', cats: ['사과', '포도', '귤', '배', '감'] },
        { title: '좋아하는 운동별 학생 수', noun: '운동', cats: ['축구', '농구', '야구', '수영', '태권도'] },
        { title: '가고 싶은 나라별 학생 수', noun: '나라', cats: ['미국', '영국', '프랑스', '호주', '캐나다'] },
        { title: '좋아하는 동물별 학생 수', noun: '동물', cats: ['강아지', '고양이', '토끼', '판다', '다람쥐'] }
      ];
      const th = R.pick(themes);
      const sortedCats = R.shuffle(th.cats);
      const sortedPcts = R.pick([
        [30, 25, 20, 15, 10],
        [40, 25, 15, 12, 8],
        [35, 25, 20, 12, 8],
        [38, 24, 18, 12, 8],
        [42, 22, 16, 12, 8]
      ]).slice();

      const segOrder = [0, 2, 1, 3, 4];
      const segments = segOrder.map(idx => ({
        name: sortedCats[idx],
        pct: sortedPcts[idx],
        callout: sortedPcts[idx] <= 12
      }));

      const figure = {
        tool: 'drawPieGraphE207H',
        input: {
          title: th.title,
          ticks: '5',
          segments
        }
      };

      const isDesc = R.int(0, 1) === 0;
      const question = `${name}네 학교 학생들이 조사한 '${th.title}' 원그래프입니다. ${isDesc ? '많은' : '적은'} 학생이 선택한 ${th.noun}부터 이름을 차례로 쓴 것을 고르세요.`;

      const c = sortedCats;
      const correct = isDesc
        ? `${c[0]}, ${c[1]}, ${c[2]}, ${c[3]}, ${c[4]}`
        : `${c[4]}, ${c[3]}, ${c[2]}, ${c[1]}, ${c[0]}`;
      const wrongs = [
        `${c[0]}, ${c[2]}, ${c[1]}, ${c[3]}, ${c[4]}`,
        `${c[0]}, ${c[3]}, ${c[4]}, ${c[1]}, ${c[2]}`,
        `${c[4]}, ${c[3]}, ${c[1]}, ${c[2]}, ${c[0]}`,
        `${c[1]}, ${c[0]}, ${c[2]}, ${c[3]}, ${c[4]}`,
        `${c[0]}, ${c[1]}, ${c[2]}, ${c[4]}, ${c[3]}`
      ].filter(x => x !== correct);

      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `비율이 높은 순서대로 나열하면 ${c[0]}($${sortedPcts[0]}\\%$), ${c[1]}($${sortedPcts[1]}\\%$), ${c[2]}($${sortedPcts[2]}\\%$), ${c[3]}($${sortedPcts[3]}\\%$), ${c[4]}($${sortedPcts[4]}\\%$)이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 17 (문항 36) - 4단계
  T.push({
    id: 'w61215',
    name: '띠그래프와 원그래프를 보고 의사 결정하기',
    pages: [36],
    level: 4,
    gen(R) {
      const name = R.pick(NAMES);
      const scenarios = [
        {
          title: '졸업식에 받고 싶은 꽃',
          cats: ['장미', '프리지어', '백합', '튤립', '기타'],
          place: '꽃집',
          itemNoun: '꽃'
        },
        {
          title: '학급 문고에 신청하고 싶은 책',
          cats: ['만화책', '추리 소설', '과학책', '역사책', '기타'],
          place: '도서관',
          itemNoun: '책'
        },
        {
          title: '급식 후식으로 먹고 싶은 과일',
          cats: ['딸기', '수박', '포도', '바나나', '기타'],
          place: '급식실',
          itemNoun: '과일'
        },
        {
          title: '학교 매점에서 사고 싶은 빵',
          cats: ['피자빵', '단팥빵', '초코소라빵', '크림빵', '기타'],
          place: '매점',
          itemNoun: '빵'
        }
      ];
      const sc = R.pick(scenarios);
      const mainCats = R.shuffle(sc.cats.slice(0, 4));
      const allCats = [...mainCats, '기타'];
      const pcts = R.pick([
        [30, 25, 20, 10, 15],
        [35, 25, 15, 10, 15],
        [40, 20, 15, 10, 15],
        [35, 20, 20, 10, 15]
      ]).slice();

      const figure = {
        tool: 'drawGraphComboE207H',
        input: {
          order: ['band', 'pie', 'topBox'],
          band: {
            title: sc.title,
            scale: true,
            segments: allCats.map((c, i) => ({
              name: c,
              pct: pcts[i],
              callout: pcts[i] <= 10 ? 'bot' : false
            }))
          },
          pie: {
            title: sc.title,
            ticks: '5',
            segments: allCats.map((c, i) => ({
              name: c,
              pct: pcts[i],
              callout: pcts[i] <= 15
            }))
          },
          topBox: [
            `가장 많은 학생이 선택한 ${sc.itemNoun}은 ${allCats[0]}이므로`,
            `${sc.place}에서는 [㉠]${H.josa(allCats[0], '을를')} 가장 많이 준비하는 것이 좋겠습니다.`
          ]
        }
      };

      const question = `${name}네 학교 6학년 학생들이 조사하여 나타낸 띠그래프와 원그래프입니다. 그래프를 보고 ㉠ 안에 알맞은 말을 고르세요.`;
      const correct = allCats[0];
      const wrongs = allCats.slice(1);
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `비율이 $${pcts[0]}\\%$로 가장 높은 '${correct}'${H.josa(correct, '을를')} 가장 많이 준비하는 것이 좋다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 18 (문항 37) - 3단계
  T.push({
    id: 'w61216',
    name: '띠그래프와 원그래프를 보고 지역 특성 추론하기',
    pages: [37],
    level: 3,
    gen(R) {
      const scenarios = [
        {
          title: '식량 작물 생산량',
          cats: ['쌀', '보리', '콩', '옥수수', '기타'],
          topCat: '쌀',
          reason: '평지가 많은 지역입니다.'
        },
        {
          title: '과일 생산량 비율',
          cats: ['감귤', '사과', '배', '포도', '기타'],
          topCat: '감귤',
          reason: '기후가 따뜻한 남쪽 지역입니다.'
        },
        {
          title: '수산물 어획량 비율',
          cats: ['오징어', '명태', '조기', '갈치', '기타'],
          topCat: '오징어',
          reason: '동해안에 가까운 지역입니다.'
        },
        {
          title: '발전소별 전력 생산량',
          cats: ['풍력', '태양광', '수력', '조력', '기타'],
          topCat: '풍력',
          reason: '바람이 많이 부는 지역입니다.'
        }
      ];
      const sc = R.pick(scenarios);
      const pcts = R.pick([
        [55, 20, 10, 15],
        [50, 25, 10, 15],
        [45, 25, 15, 15],
        [60, 15, 10, 15]
      ]).slice();
      const cats4 = [sc.cats[0], sc.cats[1], sc.cats[2], '기타'];

      const figure = {
        tool: 'drawGraphComboE207H',
        input: {
          order: ['band', 'pie', 'topBox'],
          band: {
            title: sc.title,
            scale: true,
            segments: cats4.map((c, i) => ({
              name: c,
              pct: pcts[i],
              callout: pcts[i] <= 10 ? 'bot' : false
            }))
          },
          pie: {
            title: sc.title,
            ticks: '5',
            segments: cats4.map((c, i) => ({
              name: c,
              pct: pcts[i],
              callout: pcts[i] <= 15
            }))
          },
          topBox: [
            `[㉠]의 생산량이 가장 많은 것으로 보아`,
            sc.reason
          ]
        }
      };

      const question = `어느 지역의 '${sc.title}'을 조사하여 나타낸 띠그래프와 원그래프입니다. 그래프를 보고 ㉠ 안에 알맞은 말을 고르세요.`;
      const correct = sc.topCat;
      const wrongs = sc.cats.slice(1);
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `그래프에서 비율이 $${pcts[0]}\\%$로 가장 높은 것은 '${correct}'이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 19-A (문항 38, 39, 41, 43, 44, 45) - 2단계
  T.push({
    id: 'w61217',
    name: '자료를 나타내기에 알맞은 그래프 고르기',
    pages: [38, 39, 41, 43, 44, 45],
    level: 2,
    gen(R) {
      const lineTopics = [
        '연도별 나의 키의 변화',
        '월별 우리 고장의 평균 기온 변화',
        '시간별 교실의 온도 변화',
        '연도별 태어난 아기 수의 변화',
        '월별 강수량의 변화',
        '일별 강낭콩 줄기 길이의 변화'
      ];
      const propTopics = [
        '권역별 쌀 생산량 비율',
        '우리 학교 친구들의 혈액형 비율',
        '좋아하는 계절별 학생 수의 비율',
        '우리 반 학생들의 장래 희망 비율',
        '한 끼 식사의 영양소별 비율',
        '전체 도서 중 종류별 책 수의 비율'
      ];
      const barTopics = [
        '마을별 초등학생 수 비교',
        '반별 줄넘기 기록 비교',
        '요일별 도서관 이용자 수 비교',
        '과목별 시험 점수 비교'
      ];

      const catType = R.int(0, 2); // 0: 꺾은선, 1: 원/띠, 2: 막대
      let topic, correct, wrongs;
      if (catType === 0) {
        topic = R.pick(lineTopics);
        correct = '꺾은선그래프';
        wrongs = ['원그래프', '띠그래프', '막대그래프', '그림그래프'];
      } else if (catType === 1) {
        topic = R.pick(propTopics);
        const usePie = R.int(0, 1) === 0;
        correct = usePie ? '원그래프' : '띠그래프';
        wrongs = ['꺾은선그래프', '막대그래프', '그림그래프', '줄기와 잎 그림'];
      } else {
        topic = R.pick(barTopics);
        correct = '막대그래프';
        wrongs = ['꺾은선그래프', '원그래프', '띠그래프', '비율그래프'];
      }

      const figure = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: [topic],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };

      const question = `다음 자료를 그래프로 나타낼 때 가장 알맞은 그래프를 고르세요.`;
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = catType === 0
        ? `시간에 따라 연속적으로 변하는 양을 나타낼 때에는 꺾은선그래프가 알맞다.`
        : catType === 1
          ? `전체에 대한 각 부분의 비율을 한눈에 알아볼 때에는 ${correct}가 알맞다.`
          : `항목별 수량의 많고 적음을 비교할 때에는 막대그래프가 알맞다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 19-B (문항 40, 42) - 2단계
  T.push({
    id: 'w61218',
    name: '표와 그래프의 특징 비교하기',
    pages: [40, 42],
    level: 2,
    gen(R) {
      const name = R.pick(NAMES);
      const th = R.pick(THEMES4);
      const total = R.pick([30, 40, 50, 100]);
      const pcts = total === 30
        ? [40, 30, 20, 10]
        : R.pick(PCT_SETS4_5).slice();
      const vals = pcts.map(p => (total * p) / 100);

      const usePie = R.int(0, 1) === 0;
      const askRatio = R.int(0, 1) === 0;

      const comboInput = {
        order: ['table', usePie ? 'pie' : 'band'],
        table: {
          title: th.title,
          headers: [th.catHeader, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
          rows: [
            [th.valHeader, vals[0], vals[1], vals[2], vals[3], total],
            ['백분율(%)', pcts[0], pcts[1], pcts[2], pcts[3], 100]
          ]
        }
      };
      if (usePie) {
        comboInput.pie = {
          title: th.title,
          ticks: '5',
          segments: th.cats.map((c, i) => ({
            name: c,
            pct: pcts[i],
            callout: pcts[i] <= 15
          }))
        };
      } else {
        comboInput.band = {
          title: th.title,
          scale: true,
          segments: th.cats.map((c, i) => ({
            name: c,
            pct: pcts[i],
            callout: pcts[i] <= 10 ? 'bot' : false
          }))
        };
      }

      const figure = { tool: 'drawGraphComboE207H', input: comboInput };
      const gName = usePie ? '원그래프' : '띠그래프';

      let question, correct, wrongs, solution;
      if (askRatio) {
        question = `${name}네 반 학생들의 '${th.title}'${H.josa(th.title, '을를')} 조사하여 나타낸 표와 ${gName}입니다. 전체에 대한 각 부분의 비율을 한눈에 알아볼 수 있는 것은 어느 것인지 고르세요.`;
        correct = gName;
        wrongs = ['표', '막대그래프', '꺾은선그래프', '그림그래프'];
        solution = `전체에 대한 각 부분의 비율을 한눈에 알아보기 쉬운 것은 ${gName}이다.`;
      } else {
        question = `${name}네 반 학생들의 '${th.title}'${H.josa(th.title, '을를')} 조사하여 나타낸 표와 ${gName}입니다. 각 항목별 정확한 수와 합계를 한눈에 알아볼 수 있는 것은 어느 것인지 고르세요.`;
        correct = '표';
        wrongs = [gName, '막대그래프', '꺾은선그래프', '그림그래프'];
        solution = `각 항목별 수량과 합계를 정확하게 알아보기 쉬운 것은 표이다.`;
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 20 (문항 46, 47, 48, 49) - 2단계
  T.push({
    id: 'w61219',
    name: '주제를 나타내기에 알맞은 그래프 짝 짓기',
    pages: [46, 47, 48, 49],
    level: 2,
    gen(R) {
      const items = [
        { topic: '이번 주 교실의 온도 변화', ans: '꺾은선그래프', reason: '시간에 따른 변화' },
        { topic: '연도별 우리나라 인구 변화', ans: '꺾은선그래프', reason: '시간에 따른 변화' },
        { topic: '월별 강수량의 변화', ans: '꺾은선그래프', reason: '시간에 따른 변화' },
        { topic: '미세 먼지의 주요 성분 비율', ans: '띠그래프', reason: '전체에 대한 각 부분의 비율' },
        { topic: '해수의 성분별 비율', ans: '원그래프', reason: '전체에 대한 각 부분의 비율' },
        { topic: '우리 반 학생들의 혈액형 비율', ans: '띠그래프', reason: '전체에 대한 각 부분의 비율' },
        { topic: '권역별 초등학생 수', ans: '그림그래프', reason: '지역별 수량의 크기' },
        { topic: '시도별 사과 생산량', ans: '그림그래프', reason: '지역별 수량의 크기' },
        { topic: '종류별 동물원의 동물 수', ans: '막대그래프', reason: '항목별 수량 비교' }
      ];
      const it = R.pick(items);

      const figure = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          title: '조사 주제',
          lines: [it.topic],
          boxed: true,
          rounded: true,
          align: 'center'
        }
      };

      const question = `주어진 주제를 나타내기에 가장 알맞은 그래프를 고르세요.`;
      const allGraphs = ['띠그래프', '원그래프', '막대그래프', '꺾은선그래프', '그림그래프', '줄기와 잎 그림'];
      const correct = it.ans;
      let wrongs = allGraphs.filter(g => g !== correct);
      if (correct === '띠그래프') wrongs = wrongs.filter(g => g !== '원그래프');
      if (correct === '원그래프') wrongs = wrongs.filter(g => g !== '띠그래프');
      if (correct === '그림그래프') wrongs = wrongs.filter(g => g !== '막대그래프');
      if (correct === '막대그래프') wrongs = wrongs.filter(g => g !== '그림그래프');

      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `'${it.topic}'은 ${it.reason}를 나타내므로 ${correct}가 가장 알맞다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 21 (문항 50, 51) - 2단계
  T.push({
    id: 'w61220',
    name: '특정 그래프로 나타내기에 알맞지 않은 주제 찾기',
    pages: [50, 51],
    level: 2,
    gen(R) {
      const pictoTopics = [
        '권역별 학생 수',
        '국가별 인구수',
        '마을별 감자 생산량',
        '학교별 선생님 수',
        '동네별 초등학생 수',
        '지역별 쌀 생산량',
        '도별 건설된 주택의 수',
        '마을별 하루 쓰레기 배출량'
      ];
      const lineTopics = [
        '월별 고양이의 몸무게 변화',
        '일별 낮 최고 기온의 변화',
        '연도별 나의 키의 변화',
        '시간별 물의 온도 변화',
        '월별 강수량의 변화',
        '일별 강낭콩 줄기 길이의 변화'
      ];

      const askPicto = R.int(0, 1) === 0;
      let question, correct, wrongs, solution;
      if (askPicto) {
        question = `그림그래프로 나타내기에 알맞지 않은 것을 고르세요.`;
        correct = R.pick(lineTopics);
        wrongs = R.sample(pictoTopics, 5);
        solution = `'${correct}'는 시간에 따라 연속적으로 변하는 양이므로 꺾은선그래프로 나타내는 것이 알맞다.`;
      } else {
        question = `꺾은선그래프로 나타내기에 알맞지 않은 것을 고르세요.`;
        correct = R.pick(pictoTopics);
        wrongs = R.sample(lineTopics, 5);
        solution = `'${correct}'는 지역이나 항목별 수량을 나타내므로 그림그래프나 막대그래프로 나타내는 것이 알맞다.`;
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      return { question, choices, answer, solution };
    }
  });

  // 묶음 22 (문항 52, 53) - 3단계
  T.push({
    id: 'w61221',
    name: '수집한 자료를 보고 백분율 표 완성하기 (3단계)',
    pages: [52, 53],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const themes = [
          { title: '계절별 아이스크림 판매량의 비율', catH: '계절', valH: '판매량(개)', cats: ['봄(3, 4, 5월)', '여름(6, 7, 8월)', '가을(9, 10, 11월)', '겨울(12, 1, 2월)'] },
          { title: '분기별 도서관 대출 권수의 비율', catH: '분기', valH: '대출 수(권)', cats: ['1분기', '2분기', '3분기', '4분기'] },
          { title: '마을별 사과 수확량의 비율', catH: '마을', valH: '수확량(상자)', cats: ['가 마을', '나 마을', '다 마을', '라 마을'] }
        ];
        const th = R.pick(themes);
        const total = R.pick([500, 1000, 2000]);
        const pcts = R.pick([
          [22, 50, 20, 8],
          [25, 45, 20, 10],
          [30, 40, 18, 12],
          [24, 46, 20, 10],
          [20, 52, 18, 10]
        ]).slice();
        const vals = pcts.map(p => (total * p) / 100);

        const figure = {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'table',
            headers: [th.catH, th.valH, '백분율(%)'],
            rows: [
              [th.cats[0], '㉠', pcts[0]],
              [th.cats[1], vals[1], '㉡'],
              [th.cats[2], '㉢', pcts[2]],
              [th.cats[3], vals[3], '㉣'],
              ['합계', total, 100]
            ]
          }
        };

        const question = `수집한 '${th.title}' 자료를 보고 표를 완성할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        const correct = `${vals[0]}, ${pcts[1]}, ${vals[2]}, ${pcts[3]}`;
        const wrongs = [
          `${pcts[0]}, ${vals[1]}, ${pcts[2]}, ${vals[3]}`,
          `${vals[2]}, ${pcts[1]}, ${vals[0]}, ${pcts[3]}`,
          `${vals[0]}, ${pcts[3]}, ${vals[2]}, ${pcts[1]}`,
          `${vals[0] + 10}, ${pcts[1] - 5}, ${vals[2]}, ${pcts[3] + 5}`,
          `${vals[0]}, ${pcts[1] + 2}, ${vals[2] - 10}, ${pcts[3] - 2}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const solution = `합계가 $${total}$이므로 ㉠은 $${total} \\times \\frac{${pcts[0]}}{100} = ${vals[0]}$, ㉡은 $\\frac{${vals[1]}}{${total}} \\times 100 = ${pcts[1]}$, ㉢은 $${total} \\times \\frac{${pcts[2]}}{100} = ${vals[2]}$, ㉣은 $\\frac{${vals[3]}}{${total}} \\times 100 = ${pcts[3]}$이다.`;
        return { question, figure, choices, answer, solution };
      } else {
        const name = R.pick(NAMES);
        const th = R.pick(THEMES4);
        const total = R.pick([200, 400, 500]);
        const pcts = R.pick(PCT_SETS4_5).slice();
        const vals = pcts.map(p => (total * p) / 100);

        const figure = {
          tool: 'drawGraphComboE207H',
          input: {
            order: ['topBox', 'table'],
            topBox: [
              `${name}네 학교에서 ${th.title}을 조사하였더니 ${th.cats[0]}은 ${vals[0]}${th.unit},`,
              `${th.cats[1]}은 ${vals[1]}${th.unit}, ${th.cats[2]}은 ${vals[2]}${th.unit}, ${th.cats[3]}은 ${vals[3]}${th.unit}이었습니다.`
            ],
            table: {
              title: th.title,
              headers: [th.catHeader, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
              rows: [
                [th.valHeader, vals[0], vals[1], vals[2], '㉠', '㉡'],
                ['백분율(%)', pcts[0], '㉢', '㉣', pcts[3], 100]
              ]
            }
          }
        };

        const question = `자료를 읽고 표를 완성할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        const correct = `${vals[3]}, ${total}, ${pcts[1]}, ${pcts[2]}`;
        const wrongs = [
          `${vals[3]}, ${total}, ${pcts[2]}, ${pcts[1]}`,
          `${vals[2]}, ${total}, ${pcts[1]}, ${pcts[2]}`,
          `${vals[3]}, ${total - vals[3]}, ${pcts[1]}, ${pcts[2]}`,
          `${vals[3]}, ${total}, ${pcts[1] + 5}, ${pcts[2] - 5}`,
          `${pcts[3]}, ${total}, ${vals[1]}, ${vals[2]}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const solution = `${th.cats[3]}의 수 ㉠은 $${vals[3]}$, 합계 ㉡은 $${total}$이고, 백분율 ㉢은 $${pcts[1]}$, ㉣은 $${pcts[2]}$이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  return {
    unit: 'w612',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const q = t.gen(H.rng(seed));
      // 도구 표 첫 칸은 좁아 글이 잘림: 단위 괄호 줄이기, 그래프 제목의 긴 설명 줄이기
      const shortRow = tb => { if (tb && Array.isArray(tb.rows)) tb.rows.forEach(r => { if (typeof r[0] === 'string') r[0] = r[0].replace(/\((명|그루|번|표|개|송이|권|%)\)$/, '').trim(); }); if (tb && Array.isArray(tb.headers) && typeof tb.headers[0] === 'string') tb.headers[0] = tb.headers[0].replace(/\s+/g, ' ').trim(); };
      const fi = q.figure && q.figure.input;
      if (fi) {
        if (fi.mode === 'table') shortRow(fi);
        if (fi.table) shortRow(fi.table);
        if (Array.isArray(fi.tables)) fi.tables.forEach(shortRow);
        const cut = o => { if (o && typeof o.title === 'string') o.title = o.title.replace(/\s*\([^)]*\)\s*$/, ''); };
        cut(fi); cut(fi.band); cut(fi.table);
        if (Array.isArray(fi.topBox)) {
          const out = [];
          for (const l of fi.topBox) { const w = l.split(' '); let cur = ''; for (const t of w) { if ((cur + ' ' + t).trim().length > 24 && cur) { out.push(cur); cur = t; } else cur = (cur + ' ' + t).trim(); } if (cur) out.push(cur); }
          fi.topBox = out;
        }
      }
      return H.norm(q);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w612',e)}}
