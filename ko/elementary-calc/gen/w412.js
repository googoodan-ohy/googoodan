// ---- w412
if(!CALLS['w412']){CALLS['w412']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1: 번호 1 (2단계) - 가로와 세로는 각각 무엇을 나타냅니까?
  T.push({
    id: 'w41201',
    name: '막대그래프의 가로와 세로가 나타내는 것',
    pages: [1],
    level: 2,
    gen(R) {
      const themes = [
        { title: '좋아하는 과일별 학생 수', catLabel: '과일', valLabel: '학생 수', unit: '(명)', cats: ['사과', '바나나', '포도', '딸기'] },
        { title: '수확한 과일별 과일 수', catLabel: '과일', valLabel: '과일 수', unit: '(개)', cats: ['사과', '배', '귤', '감'] },
        { title: '좋아하는 운동별 학생 수', catLabel: '운동', valLabel: '학생 수', unit: '(명)', cats: ['축구', '야구', '농구', '수영'] },
        { title: '길에 피어 있는 꽃별 꽃 수', catLabel: '꽃', valLabel: '꽃 수', unit: '(송이)', cats: ['장미', '튤립', '백합', '국화'] },
        { title: '기르고 있는 동물별 동물 수', catLabel: '동물', valLabel: '동물 수', unit: '(마리)', cats: ['강아지', '고양이', '토끼', '햄스터'] },
        { title: '학급 문고의 종류별 책 수', catLabel: '종류', valLabel: '책 수', unit: '(권)', cats: ['동화책', '위인전', '과학책', '만화책'] }
      ];
      const th = R.pick(themes);
      const dir = R.pick(['v', 'h']);
      const vals = [R.int(3, 9), R.int(3, 9), R.int(3, 9), R.int(3, 9)];
      const color = R.pick(['초록', '파랑', '노랑', '분홍', '보라']);

      const figure = {
        tool: 'drawBarGraphE125H',
        input: {
          title: th.title,
          dir,
          catLabel: th.catLabel,
          valLabel: th.valLabel,
          unit: th.unit,
          categories: th.cats,
          values: vals,
          maxVal: 10,
          step: 1,
          majorStep: 5,
          color
        }
      };

      const garo = dir === 'v' ? th.catLabel : th.valLabel;
      const sero = dir === 'v' ? th.valLabel : th.catLabel;

      const correct = `가로: ${garo}, 세로: ${sero}`;
      const wrongs = [
        `가로: ${sero}, 세로: ${garo}`,
        `가로: ${garo}, 세로: ${th.title}`,
        `가로: ${th.title}, 세로: ${sero}`,
        `가로: ${th.cats[0]}, 세로: ${sero}`,
        `가로: ${garo}, 세로: ${th.cats[1]}`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `막대그래프에서 가로와 세로는 각각 무엇을 나타내는지 바르게 짝 지은 것을 고르세요.`;
      const solution = `막대그래프의 가로는 ${garo}, 세로는 ${sero}${H.josa(sero, '을를')} 나타낸다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 2: 번호 2 (2단계) - 막대의 길이는 무엇을 나타냅니까?
  T.push({
    id: 'w41202',
    name: '막대의 길이가 나타내는 것',
    pages: [2],
    level: 2,
    gen(R) {
      const names = ['현진이', '민서', '지훈이', '수빈이', '도윤이', '서연이'];
      const name = R.pick(names);
      const themes = [
        {
          subj: '좋아하는 색깔',
          title: '좋아하는 색깔별 학생 수',
          catLabel: '색깔',
          valLabel: '학생 수',
          unit: '(명)',
          rowHead: '학생 수(명)',
          cats: ['빨강', '노랑', '초록', '파랑', '보라'],
          ans: '좋아하는 색깔별 학생 수',
          w: ['색깔의 종류', '전체 학생 수', '학생들의 이름', '색깔의 밝기', '조사한 날짜']
        },
        {
          subj: '좋아하는 과일',
          title: '좋아하는 과일별 학생 수',
          catLabel: '과일',
          valLabel: '학생 수',
          unit: '(명)',
          rowHead: '학생 수(명)',
          cats: ['사과', '딸기', '포도', '바나나', '수박'],
          ans: '좋아하는 과일별 학생 수',
          w: ['과일의 종류', '전체 학생 수', '과일의 무게', '과일의 가격', '학생들의 나이']
        },
        {
          subj: '좋아하는 계절',
          title: '좋아하는 계절별 학생 수',
          catLabel: '계절',
          valLabel: '학생 수',
          unit: '(명)',
          rowHead: '학생 수(명)',
          cats: ['봄', '여름', '가을', '겨울'],
          ans: '좋아하는 계절별 학생 수',
          w: ['계절의 종류', '전체 학생 수', '계절별 기온', '한 달의 날수', '학생들의 번호']
        },
        {
          subj: '좋아하는 운동',
          title: '좋아하는 운동별 학생 수',
          catLabel: '운동',
          valLabel: '학생 수',
          unit: '(명)',
          rowHead: '학생 수(명)',
          cats: ['축구', '농구', '야구', '피구', '줄넘기'],
          ans: '좋아하는 운동별 학생 수',
          w: ['운동의 종류', '전체 학생 수', '운동 시간', '운동장의 크기', '공의 개수']
        },
        {
          subj: '기르고 싶은 동물',
          title: '기르고 싶은 동물별 학생 수',
          catLabel: '동물',
          valLabel: '학생 수',
          unit: '(명)',
          rowHead: '학생 수(명)',
          cats: ['강아지', '고양이', '토끼', '햄스터', '앵무새'],
          ans: '기르고 싶은 동물별 학생 수',
          w: ['동물의 종류', '전체 학생 수', '동물의 몸무게', '동물의 다리 수', '먹이의 양']
        }
      ];
      const th = R.pick(themes);
      const vals = th.cats.map(() => R.int(3, 9));
      const sum = vals.reduce((a, b) => a + b, 0);
      const color = R.pick(['분홍', '초록', '파랑', '노랑', '보라']);

      const figure = {
        tool: 'drawTableGraphE125H',
        input: {
          title: th.title,
          headers: [th.catLabel, ...th.cats, '합계'],
          rows: [[th.rowHead, ...vals, sum]],
          headerColor: '회색',
          rowHeader: true,
          graph: {
            title: th.title,
            dir: 'v',
            catLabel: th.catLabel,
            valLabel: th.valLabel,
            unit: th.unit,
            categories: th.cats,
            values: vals,
            maxVal: 10,
            step: 1,
            majorStep: 5,
            color
          }
        }
      };

      const { choices, answer } = H.choices(R, th.ans, th.w);
      const question = `${name}네 반 학생들이 ${th.subj}${H.josa(th.subj, '을를')} 조사하여 나타낸 표와 막대그래프입니다. 막대의 길이는 무엇을 나타내는지 고르세요.`;
      const solution = `막대의 길이는 ${th.ans}${H.josa(th.ans, '을를')} 나타낸다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 3: 번호 3, 4, 5 (2단계) - 세로 눈금 한 칸은 몇 명(권/개/마리)을 나타냅니까?
  T.push({
    id: 'w41203',
    name: '세로 눈금 한 칸의 크기 알기',
    pages: [3, 4, 5],
    level: 2,
    gen(R) {
      const names = ['경희', '민준이', '서윤이', '지호', '하은이', '도현이'];
      const name = R.pick(names);
      const themes = [
        { subj: '좋아하는 교통수단', title: '좋아하는 교통수단별 학생 수', catLabel: '탈것', valLabel: '학생 수', unit: '명', cats: ['자전거', '자동차', '기차', '비행기'] },
        { subj: '좋아하는 과목', title: '좋아하는 과목별 학생 수', catLabel: '과목', valLabel: '학생 수', unit: '명', cats: ['국어', '수학', '사회', '과학', '음악'] },
        { subj: '좋아하는 계절', title: '좋아하는 계절별 학생 수', catLabel: '계절', valLabel: '학생 수', unit: '명', cats: ['봄', '여름', '가을', '겨울'] },
        { subj: '읽은 책의 종류', title: '종류별 읽은 책 수', catLabel: '종류', valLabel: '책 수', unit: '권', cats: ['동화책', '위인전', '과학책', '역사책'] },
        { subj: '수확한 채소', title: '종류별 수확한 채소 수', catLabel: '채소', valLabel: '채소 수', unit: '개', cats: ['오이', '당근', '호박', '가지'] }
      ];
      const th = R.pick(themes);
      const step = R.pick([1, 2, 5, 10]);
      const majorStep = step * 5;
      const maxVal = majorStep * 2;
      const vals = th.cats.map(() => R.int(2, 9) * step);
      const color = R.pick(['보라', '파랑', '초록', '노랑', '분홍']);

      const figure = {
        tool: 'drawBarGraphE125H',
        input: {
          title: th.title,
          dir: 'v',
          catLabel: th.catLabel,
          valLabel: th.valLabel,
          unit: `(${th.unit})`,
          categories: th.cats,
          values: vals,
          maxVal,
          step,
          majorStep,
          color
        }
      };

      const question = `${name}네 반 학생들이 ${th.subj}${H.josa(th.subj, '을를')} 조사하여 나타낸 막대그래프입니다. 세로 눈금 한 칸은 몇 ${th.unit}${H.josa(th.unit, '을를')} 나타내는지 수를 쓰세요.`;
      const answer = step;
      const solution = `세로 눈금 $5$칸이 $${majorStep}$${th.unit}${H.josa(th.unit, '을를')} 나타내므로 세로 눈금 한 칸은 $${step}$${th.unit}${H.josa(th.unit, '을를')} 나타낸다.`;

      return { question, figure, answer, solution };
    }
  });

  // 묶음 4-1: 번호 6 (2단계) - 가장 많은 학생들이 좋아하는 항목 고르기
  T.push({
    id: 'w41204',
    name: '막대그래프에서 가장 많은 항목 찾기',
    pages: [6],
    level: 2,
    gen(R) {
      const themes = [
        { subj: '좋아하는 과목', title: '좋아하는 과목별 학생 수', catLabel: '과목', valLabel: '학생 수', unit: '(명)', cats: ['국어', '수학', '사회', '과학', '음악'] },
        { subj: '좋아하는 운동', title: '좋아하는 운동별 학생 수', catLabel: '운동', valLabel: '학생 수', unit: '(명)', cats: ['축구', '농구', '야구', '배드민턴', '수영'] },
        { subj: '좋아하는 간식', title: '좋아하는 간식별 학생 수', catLabel: '간식', valLabel: '학생 수', unit: '(명)', cats: ['떡볶이', '피자', '치킨', '김밥', '빵'] },
        { subj: '가고 싶은 체험 학습 장소', title: '가고 싶은 장소별 학생 수', catLabel: '장소', valLabel: '학생 수', unit: '(명)', cats: ['박물관', '미술관', '과학관', '동물원', '식물원'] },
        { subj: '좋아하는 꽃', title: '좋아하는 꽃별 학생 수', catLabel: '꽃', valLabel: '학생 수', unit: '(명)', cats: ['장미', '해바라기', '튤립', '국화', '백합'] }
      ];
      const th = R.pick(themes);
      const step = R.pick([1, 2]);
      const majorStep = step * 5;
      const maxVal = majorStep * 2;
      const pool = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 5);
      const vals = pool.map(v => v * step);
      const askMax = R.pick([true, false]);
      const targetVal = askMax ? Math.max(...vals) : Math.min(...vals);
      const targetIdx = vals.indexOf(targetVal);
      const correct = th.cats[targetIdx];
      const wrongs = th.cats.filter((_, i) => i !== targetIdx);

      const figure = {
        tool: 'drawBarGraphE125H',
        input: {
          title: th.title,
          dir: R.pick(['v', 'h']),
          catLabel: th.catLabel,
          valLabel: th.valLabel,
          unit: th.unit,
          categories: th.cats,
          values: vals,
          maxVal,
          step,
          majorStep,
          color: R.pick(['초록', '파랑', '분홍', '노랑', '보라'])
        }
      };

      const { choices, answer } = H.choices(R, correct, wrongs);
      const word = askMax ? '가장 많은' : '가장 적은';
      const barWord = askMax ? '가장 긴' : '가장 짧은';
      const question = `학생들이 ${th.subj}${H.josa(th.subj, '을를')} 조사하여 나타낸 막대그래프입니다. ${word} 학생들이 고른 ${th.catLabel}${H.josa(th.catLabel, '은는')} 무엇인지 고르세요.`;
      const solution = `막대의 길이가 ${barWord} ${correct}${H.josa(correct, '을를')} 고른 학생이 $${targetVal}$명으로 ${askMax ? '가장 많다' : '가장 적다'}.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 4-2: 번호 7 (2단계) - 가장 적은(많은) 항목과 그 수 구하기
  T.push({
    id: 'w41205',
    name: '가장 많거나 적은 항목과 수 찾기',
    pages: [7],
    level: 2,
    gen(R) {
      const themes = [
        {
          desc: '목장별 기르고 있는 젖소 수',
          title: '목장별 기르고 있는 젖소 수',
          catLabel: '목장',
          valLabel: '젖소 수',
          unit: '마리',
          cats: ['푸른', '건강', '행운', '가람'],
          suffix: ' 목장'
        },
        {
          desc: '과수원별 수확한 사과 수',
          title: '과수원별 수확한 사과 수',
          catLabel: '과수원',
          valLabel: '사과 수',
          unit: '상자',
          cats: ['햇살', '푸름', '열매', '풍년'],
          suffix: ' 과수원'
        },
        {
          desc: '도서관별 보유하고 있는 동화책 수',
          title: '도서관별 동화책 수',
          catLabel: '도서관',
          valLabel: '동화책 수',
          unit: '권',
          cats: ['희망', '미래', '지혜', '소망'],
          suffix: ' 도서관'
        },
        {
          desc: '문구점별 팔린 공책 수',
          title: '문구점별 팔린 공책 수',
          catLabel: '문구점',
          valLabel: '공책 수',
          unit: '권',
          cats: ['나래', '별빛', '무지개', '하늘'],
          suffix: ' 문구점'
        }
      ];
      const th = R.pick(themes);
      const step = R.pick([10, 20]);
      const majorStep = step * 5;
      const maxVal = majorStep * 2;
      const ticks = R.sample([3, 4, 5, 6, 7, 8, 9], 4);
      const vals = ticks.map(t => t * step);
      const askMin = R.pick([true, false]);
      const targetVal = askMin ? Math.min(...vals) : Math.max(...vals);
      const targetIdx = vals.indexOf(targetVal);
      const targetCat = th.cats[targetIdx];

      const figure = {
        tool: 'drawBarGraphE125H',
        input: {
          title: th.title,
          dir: 'v',
          catLabel: th.catLabel,
          valLabel: th.valLabel,
          unit: `(${th.unit})`,
          categories: th.cats,
          values: vals,
          maxVal,
          step,
          majorStep,
          color: R.pick(['초록', '파랑', '노랑', '분홍', '보라'])
        }
      };

      const correct = `${targetCat}${th.suffix}, $${targetVal}$${th.unit}`;
      const wrongs = [];
      for (let i = 0; i < th.cats.length; i++) {
        if (i !== targetIdx) {
          wrongs.push(`${th.cats[i]}${th.suffix}, $${vals[i]}$${th.unit}`);
        }
      }
      wrongs.push(`${targetCat}${th.suffix}, $${targetVal + step}$${th.unit}`);
      wrongs.push(`${targetCat}${th.suffix}, $${targetVal - step}$${th.unit}`);

      const { choices, answer } = H.choices(R, correct, wrongs);
      const word = askMin ? '가장 적은' : '가장 많은';
      const question = `${th.desc}를 조사하여 나타낸 막대그래프입니다. ${th.valLabel}가 ${word} ${th.catLabel}${H.josa(th.catLabel, '은는')} 어느 곳이고, 몇 ${th.unit}인지 바르게 짝 지은 것을 고르세요.`;
      const solution = `세로 눈금 한 칸은 $${step}$${th.unit}${H.josa(th.unit, '을를')} 나타낸다. ${th.valLabel}가 ${word} 곳은 ${targetCat}${th.suffix}이고, $${targetVal}$${th.unit}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 5: 번호 8 (4단계) - 막대그래프에서 알 수 있는 사실이 아닌 것 찾기
  T.push({
    id: 'w41206',
    name: '막대그래프를 보고 알 수 있는 사실 판별하기',
    pages: [8],
    level: 4,
    gen(R) {
      const names = ['건철이', '지민이', '서준이', '하윤이', '시우', '예은이'];
      const name = R.pick(names);
      const themes = [
        { group: '음악 동아리', subj: '좋아하는 간식', title: '좋아하는 간식별 학생 수', catLabel: '간식', valLabel: '학생 수', cats: ['떡볶이', '햄버거', '과일', '닭꼬치', '도넛'] },
        { group: '미술 동아리', subj: '좋아하는 과일', title: '좋아하는 과일별 학생 수', catLabel: '과일', valLabel: '학생 수', cats: ['딸기', '사과', '포도', '오렌지', '복숭아'] },
        { group: '과학 동아리', subj: '좋아하는 운동', title: '좋아하는 운동별 학생 수', catLabel: '운동', valLabel: '학생 수', cats: ['축구', '농구', '배구', '탁구', '수영'] },
        { group: '독서 동아리', subj: '좋아하는 책 종류', title: '좋아하는 종류별 학생 수', catLabel: '종류', valLabel: '학생 수', cats: ['동화', '위인전', '시집', '과학책', '역사책'] }
      ];
      const th = R.pick(themes);
      const pool = R.sample([3, 4, 5, 6, 7, 8, 9, 11, 12], 5);
      const vals = pool;
      const maxV = Math.max(...vals);
      const minV = Math.min(...vals);
      const maxCat = th.cats[vals.indexOf(maxV)];
      const minCat = th.cats[vals.indexOf(minV)];

      // 골라서 비교할 두 항목 (max, min 제외하거나 임의의 두 항목)
      let idxA = 1, idxB = 4;
      if (vals[idxA] <= vals[idxB]) {
        idxA = vals.indexOf(maxV);
        idxB = vals.indexOf(minV);
      }
      const catA = th.cats[idxA];
      const catB = th.cats[idxB];
      const diff = vals[idxA] - vals[idxB];

      const falseIdx = R.int(0, 2); // 0: 가, 1: 나, 2: 다
      const wrongDiff = diff <= 2 ? diff + 1 : diff - 1;
      const wrongVal = vals[2] + 2;
      const wrongMinCat = th.cats[(vals.indexOf(minV) + 1) % 5];

      const lineGa = falseIdx === 0
        ? `가. ${th.cats[2]}${H.josa(th.cats[2], '을를')} 좋아하는 학생은 ${wrongVal}명입니다.`
        : `가. ${th.cats[2]}${H.josa(th.cats[2], '을를')} 좋아하는 학생은 ${vals[2]}명입니다.`;

      const lineNa = falseIdx === 1
        ? `나. 가장 적은 학생들이 좋아하는 ${th.catLabel}${H.josa(th.catLabel, '은는')} ${wrongMinCat}입니다.`
        : `나. 가장 적은 학생들이 좋아하는 ${th.catLabel}${H.josa(th.catLabel, '은는')} ${minCat}입니다.`;

      const lineDa = falseIdx === 2
        ? `다. ${catA}${H.josa(catA, '을를')} 좋아하는 학생은 ${catB}${H.josa(catB, '을를')} 좋아하는 학생보다 ${wrongDiff}명 더 많습니다.`
        : `다. ${catA}${H.josa(catA, '을를')} 좋아하는 학생은 ${catB}${H.josa(catB, '을를')} 좋아하는 학생보다 ${diff}명 더 많습니다.`;

      const figure = {
        tool: 'drawBarGraphE125H',
        input: {
          title: th.title,
          dir: 'v',
          catLabel: th.catLabel,
          valLabel: th.valLabel,
          unit: '(명)',
          categories: th.cats,
          values: vals,
          maxVal: 13,
          step: 1,
          majorStep: 5,
          color: R.pick(['노랑', '초록', '파랑', '분홍', '보라'])
        }
      };

      const labels = ['가', '나', '다'];
      const correct = labels[falseIdx];
      const wrongs = [
        ...labels.filter((_, i) => i !== falseIdx),
        '가, 나',
        '나, 다',
        '가, 다'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `${name}네 학교 ${th.group} 학생들이 ${th.subj}${H.josa(th.subj, '을를')} 조사하여 나타낸 막대그래프입니다. 막대그래프에서 알 수 있는 사실이 아닌 것을 고르세요.\n${lineGa}\n${lineNa}\n${lineDa}`;

      let solText = '';
      if (falseIdx === 0) {
        solText = `${th.cats[2]}${H.josa(th.cats[2], '을를')} 좋아하는 학생은 $${vals[2]}$명이므로 가가 옳지 않다.`;
      } else if (falseIdx === 1) {
        solText = `가장 적은 학생들이 좋아하는 ${th.catLabel}${H.josa(th.catLabel, '은는')} ${minCat}이므로 나가 옳지 않다.`;
      } else {
        solText = `${catA}${H.josa(catA, '을를')} 좋아하는 학생은 $${vals[idxA]}$명, ${catB}${H.josa(catB, '을를')} 좋아하는 학생은 $${vals[idxB]}$명이므로 $${vals[idxA]}-${vals[idxB]}=${diff}$(명) 더 많다. 따라서 다가 옳지 않다.`;
      }

      return { question, figure, choices, answer, solution: solText };
    }
  });

  // 묶음 6: 번호 9, 10 (2단계) - 표를 보고 막대그래프를 그릴 때 가로/세로에 나타낼 것
  T.push({
    id: 'w41207',
    name: '막대그래프를 그릴 때 가로와 세로에 나타낼 내용',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const themes = [
        {
          desc: '진우네 모둠 학생들이 독서에 쓴 시간',
          title: '학생별 독서 시간',
          catHead: '이름',
          valHead: '시간(분)',
          valName: '시간',
          cats: ['진우', '영희', '정민', '경수'],
          vals: [70, 80, 40, 100],
          wrongs: ['날짜', '요일', '장소', '학년']
        },
        {
          desc: '지민이네 반 학생들이 좋아하는 취미',
          title: '좋아하는 취미별 학생 수',
          catHead: '취미',
          valHead: '학생 수(명)',
          valName: '학생 수',
          cats: ['독서', '운동', '음악', '그림'],
          vals: [8, 12, 6, 4],
          wrongs: ['시간', '장소', '요일', '나이']
        },
        {
          desc: '수아네 모둠 학생들이 일주일 동안 줄넘기를 한 횟수',
          title: '학생별 줄넘기 횟수',
          catHead: '이름',
          valHead: '횟수(번)',
          valName: '횟수',
          cats: ['수아', '민호', '지아', '현우'],
          vals: [50, 80, 60, 90],
          wrongs: ['시간', '몸무게', '키', '날짜']
        },
        {
          desc: '마을별 과수원에서 수확한 사과 상자 수',
          title: '마을별 사과 상자 수',
          catHead: '마을',
          valHead: '상자 수(상자)',
          valName: '상자 수',
          cats: ['푸른', '햇살', '소망', '행복'],
          vals: [30, 45, 25, 50],
          wrongs: ['사람 수', '넓이', '무게', '거리']
        },
        {
          desc: '민수네 반 학생들이 좋아하는 동물',
          title: '좋아하는 동물별 학생 수',
          catHead: '동물',
          valHead: '학생 수(명)',
          valName: '학생 수',
          cats: ['강아지', '고양이', '토끼', '판다'],
          vals: [11, 9, 5, 7],
          wrongs: ['동물 수', '먹이 양', '다리 수', '몸무게']
        }
      ];
      const th = R.pick(themes);
      const shift = R.int(-1, 2);
      const vals = th.vals.map(v => Math.max(2, v + shift * (v >= 20 ? 10 : 1)));

      const figure = {
        tool: 'drawTableE126H',
        input: {
          mode: 'table',
          title: th.title,
          headers: [th.catHead, ...th.cats],
          rows: [[th.valHead, ...vals]],
          
        }
      };

      const askVal = R.pick([true, false]);
      const given = askVal ? th.catHead : th.valName;
      const target = askVal ? th.valName : th.catHead;
      const givenAxis = R.pick(['가로', '세로']);
      const targetAxis = givenAxis === '가로' ? '세로' : '가로';

      const correct = target;
      const otherItem = askVal ? th.catHead : th.valName;
      const wrongs = [otherItem, ...th.wrongs];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `${th.desc}${H.josa(th.desc, '을를')} 조사하여 나타낸 표입니다. 표를 보고 막대그래프로 나타낼 때 ${givenAxis}에 ${given}${H.josa(given, '을를')} 나타내면 ${targetAxis}에는 무엇을 나타내면 좋을지 고르세요.`;
      const solution = `표의 항목이 ${th.catHead}${H.josa(th.catHead, '과와')} ${th.valName}이므로 ${givenAxis}에 ${given}${H.josa(given, '을를')} 나타내면 ${targetAxis}에는 ${target}${H.josa(target, '을를')} 나타낸다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 7, 8, 9: 번호 11~17 (3단계) - 표(빈칸 포함 또는 완성 표)를 보고 막대그래프로 나타낼 때 각 항목의 눈금 칸 수 구하기
  T.push({
    id: 'w41208',
    name: '표를 보고 막대그래프의 눈금 칸 수 구하기',
    pages: [11, 12, 13, 14, 15, 16, 17],
    level: 3,
    gen(R) {
      const themes = [
        { subj: '좋아하는 꽃', title: '좋아하는 꽃별 학생 수', catLabel: '꽃', valLabel: '학생 수', rowHead: '학생 수(명)', unit: '(명)', cats: ['장미', '백합', '무궁화', '튤립'] },
        { subj: '좋아하는 채소', title: '좋아하는 채소별 학생 수', catLabel: '채소', valLabel: '학생 수', rowHead: '학생 수(명)', unit: '(명)', cats: ['당근', '오이', '파프리카', '토마토'] },
        { subj: '좋아하는 간식', title: '좋아하는 간식별 학생 수', catLabel: '간식', valLabel: '학생 수', rowHead: '학생 수(명)', unit: '(명)', cats: ['햄버거', '떡볶이', '치킨', '순대'] },
        { subj: '좋아하는 과일', title: '좋아하는 과일별 학생 수', catLabel: '과일', valLabel: '학생 수', rowHead: '학생 수(명)', unit: '(명)', cats: ['사과', '귤', '배', '포도'] },
        { subj: '좋아하는 계절', title: '좋아하는 계절별 학생 수', catLabel: '계절', valLabel: '학생 수', rowHead: '학생 수(명)', unit: '(명)', cats: ['봄', '여름', '가을', '겨울'] }
      ];
      const th = R.pick(themes);
      const vals = th.cats.map(() => R.int(3, 12));
      const sum = vals.reduce((a, b) => a + b, 0);
      const hideOne = R.pick([true, false]);
      const hideIdx = hideOne ? R.int(0, 3) : -1;
      const tableRow = vals.map((v, i) => (i === hideIdx ? '' : v));

      const figure = {
        tool: 'drawTableGraphE125H',
        input: {
          title: th.title,
          headers: [th.catLabel, ...th.cats, '합계'],
          rows: [[th.rowHead, ...tableRow, sum]],
          headerColor: R.pick(['초록', '노랑', '회색']),
          rowHeader: true,
          graph: {
            title: th.title,
            dir: 'h',
            catLabel: th.catLabel,
            valLabel: th.valLabel,
            unit: th.unit,
            categories: th.cats,
            values: [0, 0, 0, 0],
            maxVal: 13,
            step: 1,
            majorStep: 5,
            color: '초록'
          }
        }
      };

      const fmt = (arr) => arr.map(x => `$${x}$칸`).join(', ');
      const correct = fmt(vals);

      const w1 = vals.slice(); w1[0] += 1;
      const w2 = vals.slice(); w2[3] = Math.max(1, w2[3] - 1);
      const w3 = vals.slice().reverse();
      if (w3.join(',') === vals.join(',')) w3[1] += 2;
      const w4 = vals.slice(); const tmp = w4[1]; w4[1] = w4[2]; w4[2] = tmp;
      if (w4.join(',') === vals.join(',')) w4[2] += 1;
      const w5 = vals.slice(); w5[hideIdx >= 0 ? hideIdx : 2] += 2;

      const wrongs = [fmt(w1), fmt(w2), fmt(w3), fmt(w4), fmt(w5)];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const question = `표를 보고 막대그래프로 나타낼 때, 위쪽 ${th.catLabel}부터 각각 가로 눈금 몇 칸으로 나타내야 하는지 차례대로 바르게 짝 지은 것을 고르세요.`;
      const hideSol = hideIdx >= 0
        ? `표에서 ${th.cats[hideIdx]}${H.josa(th.cats[hideIdx], '을를')} 좋아하는 학생 수는 $${sum}-(${vals.filter((_, i) => i !== hideIdx).join('+')})=${vals[hideIdx]}$(명)이다. `
        : '';
      const solution = `${hideSol}가로 눈금 한 칸이 $1$명을 나타내므로 위쪽부터 차례대로 ${correct}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 10: 번호 18, 19 (3단계) - 조사한 자료를 보고 표를 완성하기 (㉠~㉤)
  T.push({
    id: 'w41209',
    name: '조사한 자료를 세어 표 완성하기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      const themes = [
        {
          desc: '학생들이 좋아하는 음식',
          gridTitle: '<학생들이 좋아하는 음식>',
          tableTitle: '좋아하는 음식별 학생 수',
          catHead: '음식',
          rowHead: '학생 수(명)',
          cats: ['피자', '떡볶이', '치킨', '자장면']
        },
        {
          desc: '색깔별 팔린 색연필 수',
          gridTitle: '<팔린 색연필의 색깔>',
          tableTitle: '색깔별 팔린 색연필 수',
          catHead: '색깔',
          rowHead: '색연필 수(자루)',
          cats: ['초록', '파랑', '빨강', '노랑']
        },
        {
          desc: '학생들이 좋아하는 과일',
          gridTitle: '<학생들이 좋아하는 과일>',
          tableTitle: '좋아하는 과일별 학생 수',
          catHead: '과일',
          rowHead: '학생 수(명)',
          cats: ['사과', '포도', '딸기', '바나나']
        },
        {
          desc: '학생들이 좋아하는 계절',
          gridTitle: '<학생들이 좋아하는 계절>',
          tableTitle: '좋아하는 계절별 학생 수',
          catHead: '계절',
          rowHead: '학생 수(명)',
          cats: ['봄', '여름', '가을', '겨울']
        }
      ];
      const th = R.pick(themes);
      // 총합이 15 또는 16 또는 20이 되도록 분할
      const total = R.pick([15, 16, 20]);
      const cols = total === 16 ? 4 : 5;
      let c0 = R.int(2, 6);
      let c1 = R.int(2, 5);
      let c2 = R.int(2, 5);
      let c3 = total - c0 - c1 - c2;
      while (c3 < 2 || c3 > 8) {
        c0 = R.int(2, 6);
        c1 = R.int(2, 5);
        c2 = R.int(2, 5);
        c3 = total - c0 - c1 - c2;
      }
      const counts = [c0, c1, c2, c3];
      const items = [];
      for (let i = 0; i < 4; i++) {
        for (let k = 0; k < counts[i]; k++) items.push(th.cats[i]);
      }
      const shuffledItems = R.shuffle(items);

      const figure = {
        tool: 'drawTableE126H',
        input: {
          mode: 'surveyAndTable',
          gridTitle: th.gridTitle,
          cols,
          items: shuffledItems,
          tableTitle: th.tableTitle,
          headers: [th.catHead, ...th.cats, '합계'],
          rows: [[th.rowHead, '㉠', '㉡', '㉢', '㉣', '㉤']]
        }
      };

      const fmt = (arr, s) => `㉠ $${arr[0]}$, ㉡ $${arr[1]}$, ㉢ $${arr[2]}$, ㉣ $${arr[3]}$, ㉤ $${s}$`;
      const correct = fmt(counts, total);

      const w1 = [counts[0] + 1, counts[1] - 1, counts[2], counts[3]];
      const w2 = [counts[0], counts[1] + 1, counts[2] - 1, counts[3]];
      const w3 = [counts[1], counts[0], counts[2], counts[3]];
      if (w3.join(',') === counts.join(',')) w3[0] += 1;
      const w4 = [counts[0], counts[1], counts[2], counts[3]];
      const w5 = [counts[0], counts[1], counts[3], counts[2]];
      if (w5.join(',') === counts.join(',')) w5[2] += 1;

      const wrongs = [
        fmt(w1, total),
        fmt(w2, total),
        fmt(w3, total),
        fmt(w4, total + 1),
        fmt(w5, total)
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `조사한 자료를 보고 표를 완성하려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `항목별로 세어 보면 ${th.cats[0]} $${counts[0]}$, ${th.cats[1]} $${counts[1]}$, ${th.cats[2]} $${counts[2]}$, ${th.cats[3]} $${counts[3]}$이고 합계는 $${total}$이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 11: 번호 20, 21 (4단계) - 조사한 글을 읽고 표와 막대그래프에서 눈금 칸 수 구하기
  T.push({
    id: 'w41210',
    name: '글을 읽고 막대그래프의 눈금 칸 수 구하기',
    pages: [20, 21],
    level: 4,
    gen(R) {
      const names = ['정민', '민준', '서연', '지호', '하은', '도윤'];
      const name = R.pick(names);
      const nameWithI = H.josa(name, '이가') === '이' ? `${name}이` : name;

      // 눈금 1칸 = 10cm, 전체 18칸(180cm)
      // 아버지: 180(18칸) 또는 170(17칸)
      const dadTicks = R.pick([17, 18]);
      const dad = dadTicks * 10;
      const momDiffDad = R.pick([1, 2]) * 10; // 어머니는 아버지보다 10 또는 20 작음
      const mom = dad - momDiffDad;
      const meDiffMom = R.pick([1, 2, 3]) * 10; // 어머니는 나보다 10~30 더 큼
      const me = mom - meDiffMom;
      const broTicks = R.int(11, (me / 10) - 1);
      const bro = broTicks * 10;

      const askWho = R.pick([
        { label: name, val: me, ticks: me / 10 },
        { label: '어머니', val: mom, ticks: mom / 10 },
        { label: '동생', val: bro, ticks: bro / 10 }
      ]);

      const lines = [
        `우리 가족의 키를 재었습니다.`,
        `아버지의 키는 ${dad}cm입니다.`,
        `동생의 키는 ${bro}cm입니다.`,
        `어머니의 키는 내 키보다`,
        `${meDiffMom}cm 더 크고,`,
        `아버지의 키보다`,
        `${momDiffDad}cm 더 작습니다.`
      ];

      const figure = {
        tool: 'drawBarGraphE126H',
        input: {
          dir: 'v',
          title: `${nameWithI}네 가족의 키`,
          catLabel: '가족',
          valLabel: '키',
          unit: '(cm)',
          maxVal: 180,
          step: 10,
          majorStep: 50,
          axisLabels: { '50': 'ㅅ', '100': 'ㅂ', '150': 'ㅁ' },
          categories: ['아버지', '어머니', name, '동생'],
          series: [{ color: '노랑', values: [dad, null, null, null] }]
        }
      };

      const question = `${nameWithI}가 가족의 키를 조사하여 쓴 글입니다. 이 글을 읽고 막대그래프를 완성할 때, ${askWho.label}의 키는 세로 눈금 몇 칸으로 나타내야 하는지 수를 쓰세요.\n` +
        `우리 가족의 키를 재었습니다. 아버지의 키는 ${dad}cm이고, 동생의 키는 ${bro}cm입니다. 어머니의 키는 내 키보다 ${meDiffMom}cm 더 크고, 아버지의 키보다 ${momDiffDad}cm 더 작습니다.`;
      const answer = askWho.ticks;
      const solution = `아버지의 키가 $${dad}\\text{ cm}$이고 세로 눈금 $5$칸이 $50\\text{ cm}$이므로 세로 눈금 한 칸은 $10\\text{ cm}$이다. 어머니의 키는 $${dad}-${momDiffDad}=${mom}(\\text{cm})$, ${nameWithI}의 키는 $${mom}-${meDiffMom}=${me}(\\text{cm})$, 동생의 키는 $${bro}\\text{ cm}$이므로 ${askWho.label}의 키는 세로 눈금 $${askWho.ticks}$칸이다.`;

      return { question, figure, answer, solution };
    }
  });

  // 묶음 12: 번호 22, 23 (3단계) - 막대그래프를 보고 수가 많은 것부터 차례대로 나열한 것 고르기
  T.push({
    id: 'w41211',
    name: '막대그래프를 보고 많은 것부터 차례대로 나열하기',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const themes = [
        {
          desc: '창미네 반 학생들이 참여하는 방과 후 교실을 조사하여 나타낸 막대그래프입니다. 참여하는 학생 수가 많은 방과 후 교실부터 차례로 바르게 나열한 것을 고르세요.',
          title: '방과 후 교실별 참여하는 학생 수',
          catLabel: '방과 후 교실',
          valLabel: '학생 수',
          unit: '(명)',
          cats: ['테니스', '바이올린', '컴퓨터', '영어회화']
        },
        {
          desc: '농장에서 기르고 있는 가축 수를 조사하여 나타낸 막대그래프입니다. 기르고 있는 가축 수가 많은 것부터 차례로 바르게 나열한 것을 고르세요.',
          title: '종류별 기르고 있는 가축 수',
          catLabel: '가축',
          valLabel: '가축 수',
          unit: '(마리)',
          cats: ['닭', '염소', '소', '돼지', '오리']
        },
        {
          desc: '지훈이네 반 학생들이 좋아하는 운동을 조사하여 나타낸 막대그래프입니다. 좋아하는 학생 수가 많은 운동부터 차례로 바르게 나열한 것을 고르세요.',
          title: '좋아하는 운동별 학생 수',
          catLabel: '운동',
          valLabel: '학생 수',
          unit: '(명)',
          cats: ['축구', '태권도', '수영', '줄넘기']
        },
        {
          desc: '꽃집에 있는 꽃의 수를 조사하여 나타낸 막대그래프입니다. 꽃의 수가 많은 것부터 차례로 바르게 나열한 것을 고르세요.',
          title: '종류별 꽃의 수',
          catLabel: '꽃',
          valLabel: '꽃 수',
          unit: '(송이)',
          cats: ['장미', '튤립', '국화', '백합']
        },
        {
          desc: '학급 문고에 있는 책의 수를 조사하여 나타낸 막대그래프입니다. 책의 수가 많은 종류부터 차례로 바르게 나열한 것을 고르세요.',
          title: '종류별 책의 수',
          catLabel: '종류',
          valLabel: '책 수',
          unit: '(권)',
          cats: ['동화책', '위인전', '과학책', '역사책']
        }
      ];
      const th = R.pick(themes);
      const n = th.cats.length;
      const vals = R.sample([2, 3, 4, 5, 6, 7, 8, 9], n);
      const dir = R.pick(['h', 'v']);

      const figure = {
        tool: 'drawBarGraphE125H',
        input: {
          title: th.title,
          dir,
          catLabel: th.catLabel,
          valLabel: th.valLabel,
          unit: th.unit,
          categories: th.cats,
          values: vals,
          maxVal: 10,
          step: 1,
          majorStep: 5,
          color: R.pick(['분홍', '초록', '파랑', '노랑', '보라'])
        }
      };

      const pairs = th.cats.map((c, i) => ({ c, v: vals[i] }));
      const sorted = pairs.slice().sort((a, b) => b.v - a.v).map(p => p.c);
      const correct = sorted.join(', ');

      const rev = sorted.slice().reverse().join(', ');
      const swap1 = sorted.slice(); [swap1[0], swap1[1]] = [swap1[1], swap1[0]];
      const swap2 = sorted.slice(); [swap2[1], swap2[2]] = [swap2[2], swap2[1]];
      const swap3 = sorted.slice(); [swap3[n - 2], swap3[n - 1]] = [swap3[n - 1], swap3[n - 2]];
      const swap4 = sorted.slice(); [swap4[0], swap4[2]] = [swap4[2], swap4[0]];

      const wrongs = [rev, swap1.join(', '), swap2.join(', '), swap3.join(', '), swap4.join(', ')];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const question = th.desc;
      const solution = `막대의 길이가 긴 것부터 차례로 쓰면 ${correct}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 13: 번호 24 (4단계) - 막대그래프에 나타낸 내용을 잘못 설명한 것 고르기
  T.push({
    id: 'w41212',
    name: '막대그래프를 잘못 설명한 것 찾기',
    pages: [24],
    level: 4,
    gen(R) {
      const names = ['영수', '민재', '수진', '현우', '다은', '태호'];
      const name = R.pick(names);
      const nameWithI = H.josa(name, '이가') === '이' ? `${name}이` : name;

      const themes = [
        {
          subj: '사는 마을',
          title: '마을별 학생 수',
          catLabel: '마을',
          valLabel: '학생 수',
          cats: ['별', '달', '해', '길', '물'],
          suffix: ' 마을',
          verb: '사는'
        },
        {
          subj: '좋아하는 과목',
          title: '과목별 학생 수',
          catLabel: '과목',
          valLabel: '학생 수',
          cats: ['국어', '수학', '사회', '과학', '음악'],
          suffix: '',
          verb: '좋아하는'
        },
        {
          subj: '참여하는 동아리',
          title: '동아리별 학생 수',
          catLabel: '동아리',
          valLabel: '학생 수',
          cats: ['합창', '축구', '미술', '발명', '독서'],
          suffix: ' 동아리',
          verb: '참여하는'
        }
      ];
      const th = R.pick(themes);
      const vals = R.sample([3, 4, 5, 6, 7, 8, 9, 10], 5);

      const pairs = th.cats.map((c, i) => ({ c: `${c}${th.suffix}`, raw: c, v: vals[i] }));
      const sorted = pairs.slice().sort((a, b) => b.v - a.v);
      // sorted[0]: 1위, sorted[1]: 2위, sorted[2]: 3위, sorted[3]: 4위, sorted[4]: 5위(최소)

      const figure = {
        tool: 'drawBarGraphE125H',
        input: {
          title: th.title,
          dir: 'v',
          catLabel: th.catLabel,
          valLabel: th.valLabel,
          unit: '(명)',
          categories: th.cats,
          values: vals,
          maxVal: 11,
          step: 1,
          majorStep: 5,
          color: R.pick(['초록', '노랑', '파랑', '분홍', '보라'])
        }
      };

      const at = th.suffix ? '에' : null;
      const who = c => `${c}${at || H.josa(c, '을를')} ${th.verb}`;
      const spot = th.suffix ? '곳' : '과목';
      const most = c => `가장 많은 학생들이 ${th.verb} ${spot}은 ${c}입니다.`;
      const least = c => `가장 적은 학생들이 ${th.verb} ${spot}은 ${c}입니다.`;
      const second = c => `두 번째로 많은 학생들이 ${th.verb} ${spot}은 ${c}입니다.`;
      const above = (c, x, y) => `${c}보다 많은 학생들이 ${th.verb} ${spot}은 ${x}, ${y}입니다.`;

      // 잘못된 설명 후보들 (항상 거짓)
      const falseStatements = [
        least(sorted[3].c),
        most(sorted[1].c),
        second(sorted[2].c),
        `${who(pairs[0].c)} 학생은 $${pairs[0].v + 2}$명입니다.`,
        above(sorted[2].c, sorted[0].c, sorted[3].c)
      ];

      // 참인 설명들 (항상 참)
      const trueStatements = [
        `${who(pairs[0].c)} 학생은 $${pairs[0].v}$명입니다.`,
        second(sorted[1].c),
        above(sorted[2].c, sorted[0].c, sorted[1].c),
        most(sorted[0].c),
        least(sorted[4].c)
      ];

      const correct = R.pick(falseStatements);
      const { choices, answer } = H.choices(R, correct, trueStatements);

      const question = `${nameWithI}네 반 학생들이 ${th.subj}${H.josa(th.subj, '을를')} 조사하여 나타낸 막대그래프입니다. 막대그래프에 나타낸 내용을 잘못 설명한 것을 고르세요.`;
      const solution = `가장 많은 곳은 ${sorted[0].c}($${sorted[0].v}$명), 두 번째는 ${sorted[1].c}($${sorted[1].v}$명), 가장 적은 곳은 ${sorted[4].c}($${sorted[4].v}$명)이다. 따라서 잘못 설명한 것은 '${correct}'이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 14: 번호 25, 26, 27, 28 (2단계) - 막대그래프를 보고 한 가지만 선택할 때 무엇을 선택할지 고르기
  T.push({
    id: 'w41213',
    name: '막대그래프를 보고 의사 결정하기',
    pages: [25, 26, 27, 28],
    level: 2,
    gen(R) {
      const names = ['영수', '민현이', '민철이', '서윤이', '지우', '하준이'];
      const name = R.pick(names);
      const themes = [
        {
          q: `${name}네 반 학생들이 좋아하는 민속놀이를 조사하여 나타낸 막대그래프입니다. ${name}네 반 학생들이 체육 시간에 민속놀이를 한 가지만 한다면 어떤 놀이를 하는 것이 좋을지 고르세요.`,
          title: '좋아하는 민속놀이별 학생 수',
          catLabel: '민속놀이',
          valLabel: '학생 수',
          cats: ['제기차기', '투호', '윷놀이', '연날리기', '팽이치기'],
          dir: 'v'
        },
        {
          q: `${name}네 반 학생들이 하고 싶어 하는 민속놀이를 조사하여 나타낸 막대그래프입니다. ${name}네 반 학생들이 민속놀이를 한 가지만 한다면 어떤 민속놀이를 하는 것이 좋을지 고르세요.`,
          title: '하고 싶어 하는 민속놀이별 학생 수',
          catLabel: '민속놀이',
          valLabel: '학생 수',
          cats: ['널뛰기', '씨름', '윷놀이', '투호', '활쏘기'],
          dir: 'v'
        },
        {
          q: `${name}네 반 학생들이 체험해 보고 싶어 하는 직업을 조사하여 나타낸 막대그래프입니다. ${name}네 반 학생들이 한 가지만 체험해 볼 수 있다면 어떤 직업을 선택해야 할지 고르세요.`,
          title: '체험해 보고 싶어 하는 직업',
          catLabel: '직업',
          valLabel: '학생 수',
          cats: ['소방관', '변호사', '연예인', '농부', '요리사'],
          dir: 'h'
        },
        {
          q: `${name}네 반 학생들이 가고 싶어 하는 현장 체험 학습 장소를 조사하여 나타낸 막대그래프입니다. 한 곳만 갈 수 있다면 가장 많은 학생이 가고 싶어 하는 장소를 고르세요.`,
          title: '가고 싶어 하는 장소별 학생 수',
          catLabel: '장소',
          valLabel: '학생 수',
          cats: ['과학관', '박물관', '동물원', '민속촌', '미술관'],
          dir: 'h'
        },
        {
          q: `${name}네 반 학생들이 학급 잔치에서 먹고 싶어 하는 간식을 조사하여 나타낸 막대그래프입니다. 간식을 한 가지만 준비한다면 무엇으로 정하는 것이 좋을지 고르세요.`,
          title: '먹고 싶어 하는 간식별 학생 수',
          catLabel: '간식',
          valLabel: '학생 수',
          cats: ['떡볶이', '피자', '치킨', '김밥', '과일'],
          dir: 'v'
        }
      ];
      const th = R.pick(themes);
      const n = th.cats.length;
      const vals = R.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11], n);
      const maxV = Math.max(...vals);
      const maxIdx = vals.indexOf(maxV);
      const correct = th.cats[maxIdx];

            const wrongs = th.cats.filter((_, i) => i !== maxIdx);

      const figure = {
        tool: 'drawBarGraphE125H',
        input: {
          title: th.title,
          dir: th.dir,
          catLabel: th.catLabel,
          valLabel: th.valLabel,
          unit: '(명)',
          categories: th.cats,
          values: vals,
          maxVal: 12,
          step: 1,
          majorStep: 5,
          color: R.pick(['초록', '보라', '파랑', '노랑', '분홍'])
        }
      };

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = th.q;
      const solution = `가장 많은 학생($${maxV}$명)이 선택한 ${correct}${H.josa(correct, '으로')} 정하는 것이 좋다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 15: 번호 29, 30 (3단계) - 막대그래프로 나타냈을 때 표보다 좋은 점 고르기
  T.push({
    id: 'w41214',
    name: '막대그래프로 나타냈을 때 표보다 좋은 점 알기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const themes = [
        {
          desc: '동물원에 있는 동물의 수를 조사하여 나타낸 표와 막대그래프입니다. 동물원에 있는 동물 수를 막대그래프로 나타냈을 때 표보다 좋은 점을 고르세요.',
          title: '동물원에 있는 동물 수',
          catLabel: '동물',
          valLabel: '동물 수',
          rowHead: '동물 수(마리)',
          unit: '(마리)',
          cats: ['코끼리', '사자', '곰', '기린'],
          dir: 'h',
          totalText: '동물원에 있는 전체 동물 수를 쉽게 알 수 있습니다.',
          maxText: '동물원에 가장 많이 있는 동물을 한눈에 쉽게 알 수 있습니다.'
        },
        {
          desc: '민준이네 반 학생들이 배우고 싶은 악기를 조사하여 나타낸 표와 막대그래프입니다. 배우고 싶은 악기별 학생 수를 막대그래프로 나타냈을 때 표보다 좋은 점을 고르세요.',
          title: '배우고 싶은 악기별 학생 수',
          catLabel: '악기',
          valLabel: '학생 수',
          rowHead: '학생 수(명)',
          unit: '(명)',
          cats: ['피아노', '플루트', '바이올린', '키보드'],
          dir: 'v',
          totalText: '민준이네 반 전체 학생 수를 쉽게 알 수 있습니다.',
          maxText: '가장 많은 학생들이 배우고 싶은 악기를 한눈에 쉽게 알 수 있습니다.'
        },
        {
          desc: '식물원에 있는 꽃의 수를 조사하여 나타낸 표와 막대그래프입니다. 식물원에 있는 꽃 수를 막대그래프로 나타냈을 때 표보다 좋은 점을 고르세요.',
          title: '식물원에 있는 꽃의 수',
          catLabel: '꽃',
          valLabel: '꽃 수',
          rowHead: '꽃 수(송이)',
          unit: '(송이)',
          cats: ['장미', '튤립', '백합', '해바라기'],
          dir: 'h',
          totalText: '식물원에 있는 전체 꽃의 수를 쉽게 알 수 있습니다.',
          maxText: '식물원에 가장 많이 있는 꽃을 한눈에 쉽게 알 수 있습니다.'
        },
        {
          desc: '서연이네 반 학생들이 좋아하는 과일을 조사하여 나타낸 표와 막대그래프입니다. 좋아하는 과일별 학생 수를 막대그래프로 나타냈을 때 표보다 좋은 점을 고르세요.',
          title: '좋아하는 과일별 학생 수',
          catLabel: '과일',
          valLabel: '학생 수',
          rowHead: '학생 수(명)',
          unit: '(명)',
          cats: ['사과', '딸기', '포도', '바나나'],
          dir: 'v',
          totalText: '서연이네 반 전체 학생 수를 쉽게 알 수 있습니다.',
          maxText: '가장 많은 학생들이 좋아하는 과일을 한눈에 쉽게 알 수 있습니다.'
        }
      ];
      const th = R.pick(themes);
      const vals = R.sample([4, 5, 6, 7, 8, 9, 11], 4);
      const sum = vals.reduce((a, b) => a + b, 0);

      const barIsGa = R.pick([true, false]);
      const lineGa = barIsGa ? `가. ${th.maxText}` : `가. ${th.totalText}`;
      const lineNa = barIsGa ? `나. ${th.totalText}` : `나. ${th.maxText}`;

      const figure = {
        tool: 'drawTableGraphE125H',
        input: {
          title: th.title,
          headers: [th.catLabel, ...th.cats, '합계'],
          rows: [[th.rowHead, ...vals, sum]],
          headerColor: '회색',
          rowHeader: true,
          graph: {
            title: th.title,
            dir: th.dir,
            catLabel: th.catLabel,
            valLabel: th.valLabel,
            unit: th.unit,
            categories: th.cats,
            values: vals,
            maxVal: 12,
            step: 1,
            majorStep: 5,
            color: R.pick(['분홍', '보라', '초록', '파랑', '노랑'])
          }
        }
      };

      const correct = barIsGa ? '가' : '나';
      const wrongs = [
        barIsGa ? '나' : '가',
        '가, 나',
        '전체 합계를 구할 때만 편리함',
        '막대그래프보다 표가 수의 크기를 비교하기 더 쉬움'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `${th.desc}\n${lineGa}\n${lineNa}`;
      const solution = `막대그래프로 나타내면 막대의 길이를 보고 어느 항목이 가장 많고 적은지 한눈에 쉽게 비교할 수 있으므로 ${correct}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  return {
    unit: 'w412',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w412',e)}}
