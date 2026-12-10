// ---- w613
if(!CALLS['w613']){CALLS['w613']=1;try{
REGISTER((function (H) {
  const T = [];

  const THEMES = [
    { title: '좋아하는 색깔', cat: '색깔', val: '학생 수', unit: '명', items: ['보라', '초록', '노랑', '빨강', '파랑', '분홍', '주황', '하늘', '연두'] },
    { title: '가고 싶은 산', cat: '산', val: '학생 수', unit: '명', items: ['설악산', '금강산', '한라산', '백두산', '지리산', '북한산', '속리산', '내장산', '태백산'] },
    { title: '좋아하는 계절', cat: '계절', val: '학생 수', unit: '명', items: ['봄', '여름', '가을', '겨울'] },
    { title: '좋아하는 운동', cat: '운동', val: '학생 수', unit: '명', items: ['축구', '야구', '농구', '배구', '수영', '배드민턴', '태권도', '피구', '줄넘기'] },
    { title: '좋아하는 동물', cat: '동물', val: '학생 수', unit: '명', items: ['강아지', '호랑이', '고양이', '토끼', '판다', '사자', '돌고래', '코끼리', '기린'] },
    { title: '좋아하는 과일', cat: '과일', val: '학생 수', unit: '명', items: ['사과', '배', '포도', '딸기', '수박', '복숭아', '귤', '바나나', '참외'] },
    { title: '좋아하는 과목', cat: '과목', val: '학생 수', unit: '명', items: ['수학', '과학', '국어', '사회', '체육', '음악', '미술', '영어', '실과'] },
    { title: '좋아하는 꽃', cat: '꽃', val: '학생 수', unit: '명', items: ['장미', '백합', '프리지어', '튤립', '해바라기', '코스모스', '국화', '민들레', '개나리'] },
    { title: '희망하는 직업', cat: '직업', val: '학생 수', unit: '명', items: ['선생님', '의사', '요리사', '과학자', '운동선수', '경찰관', '소방관', '가수', '작가'] },
    { title: '종류별 책 수', cat: '종류', val: '책 수', unit: '권', items: ['동화책', '소설', '위인전', '과학책', '역사책', '시집', '만화책', '백과사전'] },
    { title: '좋아하는 악기', cat: '악기', val: '학생 수', unit: '명', items: ['피아노', '바이올린', '플루트', '기타', '드럼', '리코더', '첼로', '우쿨렐레'] },
    { title: '가고 싶은 나라', cat: '나라', val: '학생 수', unit: '명', items: ['미국', '중국', '영국', '프랑스', '일본', '독일', '캐나다', '호주', '베트남'] },
    { title: '수목원의 나무 수', cat: '나무', val: '나무 수', unit: '그루', items: ['소나무', '사과나무', '단풍나무', '배나무', '은행나무', '벚나무', '느티나무', '감나무'] },
    { title: '호수에 사는 물고기', cat: '물고기', val: '물고기 수', unit: '마리', items: ['붕어', '잉어', '송어', '메기', '가물치', '쏘가리', '미꾸라지'] },
    { title: '농장의 동물 수', cat: '동물', val: '동물 수', unit: '마리', items: ['돼지', '오리', '닭', '소', '염소', '양', '말', '거위'] }
  ];

  const NAMES = ['미소', '세호', '동미', '명진', '현우', '성희', '지수', '석호', '두영', '민영', '하린', '준서', '서연', '도윤', '지우', '하은'];

  function makePcts5(R, distinct) {
    const sets = distinct ? [
      [35, 25, 20, 15, 5],
      [40, 25, 15, 10, 10],
      [40, 25, 20, 10, 5],
      [35, 30, 15, 12, 8],
      [30, 25, 20, 15, 10],
      [45, 20, 15, 12, 8],
      [38, 24, 18, 12, 8],
      [36, 26, 18, 12, 8],
      [42, 22, 16, 12, 8],
      [34, 26, 20, 12, 8]
    ] : [
      [40, 25, 15, 10, 10],
      [35, 25, 25, 10, 5],
      [35, 25, 20, 15, 5],
      [30, 25, 20, 15, 10],
      [40, 20, 20, 15, 5],
      [35, 30, 15, 10, 10],
      [45, 20, 15, 10, 10]
    ];
    return R.pick(sets).slice();
  }

  function makeDistinctPcts5(R) {
    const sets = [
      [35, 25, 20, 15, 5],
      [40, 25, 20, 10, 5],
      [30, 25, 20, 15, 10],
      [35, 26, 18, 12, 9],
      [40, 24, 16, 12, 8],
      [36, 25, 19, 12, 8],
      [38, 24, 18, 12, 8],
      [42, 23, 17, 11, 7],
      [34, 26, 18, 14, 8],
      [32, 26, 20, 14, 8]
    ];
    return R.pick(sets).slice();
  }

  // 묶음 1 (번호 1, 2) · 2단계: 원그래프에서 특정 항목의 비율(%) 구하기
  T.push({
    id: 'w61301',
    name: '원그래프에서 항목의 비율 구하기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const th = R.pick(THEMES);
      const who = R.pick(NAMES);
      const isSeason = th.cat === '계절';
      let items, pcts;
      if (isSeason) {
        items = ['봄', '여름', '가을', '겨울'];
        pcts = R.shuffle(R.pick([[35, 25, 25, 15], [40, 25, 20, 15], [30, 30, 25, 15], [35, 30, 20, 15], [40, 30, 20, 10]]));
      } else {
        items = R.sample(th.items, 4).concat(['기타']);
        pcts = makePcts5(R, false);
      }
      const n = isSeason ? 4 : 4;
      const askIdx = R.int(0, n - 1);
      const targetName = items[askIdx];
      const ans = pcts[askIdx];
      const segments = items.map((name, i) => ({
        name,
        pct: pcts[i],
        callout: pcts[i] <= 15
      }));
      return {
        question: `${who}네 반 학생들이 ${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 원그래프입니다. ${targetName}의 비율은 전체의 몇 $\%$인지 구하세요.`,
        figure: {
          tool: 'drawPieGraphE207H',
          input: { title: th.title, ticks: '5', segments }
        },
        answer: ans,
        solution: `원그래프에서 ${targetName}${H.josa(targetName, '이가')} 차지하는 비율은 전체의 $${ans}\\%$이다.`
      };
    }
  });

  // 묶음 2, 11 (번호 3, 4, 22, 23) · 2단계: 원그래프에서 주어진 비율에 해당하는 항목 찾기
  T.push({
    id: 'w61302',
    name: '원그래프에서 주어진 비율인 항목 찾기',
    pages: [3, 4, 22, 23],
    level: 2,
    gen(R) {
      const extraThemes = [
        { title: '콩의 영양소', cat: '영양소', items: ['단백질', '지방', '수분', '당분', '식이섬유', '무기질'] },
        { title: '후보자별 득표율', cat: '후보', items: ['미라', '경수', '동미', '정호', '수민', '지훈', '서연'] }
      ];
      const th = R.pick(THEMES.filter(x => x.items.length >= 5).concat(extraThemes));
      const picked = R.sample(th.items.filter(x => x !== '기타'), 4);
      const items = picked.concat(['기타']);
      const pcts = makeDistinctPcts5(R);
      const askIdx = R.int(0, 3);
      const targetPct = pcts[askIdx];
      const ans = items[askIdx];
      const wrongs = items.filter((_, i) => i !== askIdx).concat(th.items.filter(x => !items.includes(x)));
      const ch = H.choices(R, ans, wrongs);
      const segments = items.map((name, i) => ({
        name,
        pct: pcts[i],
        callout: pcts[i] <= 15
      }));
      return {
        question: `${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 원그래프입니다. 비율이 $${targetPct}\\%$인 ${th.cat}${H.josa(th.cat, '은는')} 무엇인지 고르세요.`,
        figure: {
          tool: 'drawPieGraphE207H',
          input: { title: th.title, ticks: '5', segments }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `원그래프에서 비율이 $${targetPct}\\%$인 ${th.cat}${H.josa(th.cat, '은는')} ${ans}이다.`
      };
    }
  });

  // 묶음 3, 9, 22, 23 (번호 5, 6, 19, 44, 45) · 2단계/3단계 분리:
  // 단계 2: 번호 5, 6, 19, 44 (원그래프에서 첫 번째/두 번째로 많은 항목 찾기)
  T.push({
    id: 'w61303',
    name: '원그래프에서 비율이 큰 항목 찾기',
    pages: [5, 6, 19, 44],
    level: 2,
    gen(R) {
      const th = R.pick(THEMES.filter(x => x.items.length >= 5));
      const picked = R.sample(th.items.filter(x => x !== '기타'), 4);
      const items = picked.concat(['기타']);
      const pcts = makeDistinctPcts5(R);
      // 섞되 기타는 마지막에 작은 값 유지
      const mainPairs = [0, 1, 2, 3].map(i => ({ name: items[i], pct: pcts[i] }));
      const shuffledMain = R.shuffle(mainPairs);
      const allSegs = shuffledMain.concat([{ name: '기타', pct: pcts[4] }]);

      const rank = R.pick([1, 2]);
      const sorted = mainPairs.slice().sort((a, b) => b.pct - a.pct);
      const ans = sorted[rank - 1].name;
      const wrongs = allSegs.map(s => s.name).filter(n => n !== ans);
      const ch = H.choices(R, ans, wrongs);
      const rankText = rank === 1 ? '가장 많은' : '두 번째로 많은';

      return {
        question: `${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 원그래프입니다. ${rankText} ${th.cat}${H.josa(th.cat, '은는')} 무엇인지 고르세요.`,
        figure: {
          tool: 'drawPieGraphE207H',
          input: {
            title: th.title,
            ticks: '5',
            segments: allSegs.map(s => ({ name: s.name, pct: s.pct, callout: s.pct <= 15 }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `비율이 큰 순서대로 나열하면 ${sorted.map(s => `${s.name}($${s.pct}\\%$)`).join(', ')}이므로 ${rankText} ${th.cat}${H.josa(th.cat, '은는')} ${ans}이다.`
      };
    }
  });

  // 묶음 23 (번호 45) · 3단계: 띠그래프에서 두 번째로 많은 항목 찾기
  T.push({
    id: 'w61304',
    name: '띠그래프에서 두 번째로 많은 항목 찾기',
    pages: [45],
    level: 3,
    gen(R) {
      const th = R.pick(THEMES.filter(x => x.items.length >= 5));
      const picked = R.sample(th.items.filter(x => x !== '기타'), 4);
      const pcts = makeDistinctPcts5(R);
      const mainPairs = [0, 1, 2, 3].map(i => ({ name: picked[i], pct: pcts[i] }));
      const shuffledMain = R.shuffle(mainPairs);
      const allSegs = shuffledMain.concat([{ name: '기타', pct: pcts[4] }]);

      const sorted = mainPairs.slice().sort((a, b) => b.pct - a.pct);
      const ans = sorted[1].name;
      const wrongs = allSegs.map(s => s.name).filter(n => n !== ans);
      const ch = H.choices(R, ans, wrongs);

      return {
        question: `${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 띠그래프입니다. 두 번째로 많은 ${th.cat}${H.josa(th.cat, '은는')} 무엇인지 고르세요.`,
        figure: {
          tool: 'drawBandGraphE207H',
          input: {
            title: th.title,
            segments: allSegs.map(s => ({ name: s.name, pct: s.pct, callout: s.pct <= 12 ? 'bot' : false }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `비율이 가장 큰 것은 ${sorted[0].name}($${sorted[0].pct}\\%$)이고, 두 번째로 큰 것은 ${ans}($${sorted[1].pct}\\%$)이다.`
      };
    }
  });

  // 묶음 4, 15 (번호 7, 8, 27, 28) · 3단계: 표에서 각 항목의 백분율 구하기
  T.push({
    id: 'w61305',
    name: '표를 보고 백분율 구하여 표 완성하기',
    pages: [7, 8, 27, 28],
    level: 3,
    gen(R) {
      const mode = R.pick(['3col', '4col']);
      const total = R.pick([25, 50, 100, 200]);
      if (mode === '3col') {
        const themes3 = [
          { title: '음식의 종류', cat: '음식', val: '외식 횟수(번)', items: ['한식', '중식', '일식', '양식', '분식'] },
          { title: '좋아하는 공놀이', cat: '운동', val: '학생 수(명)', items: ['축구', '농구', '야구', '배구', '피구'] },
          { title: '농장의 동물', cat: '동물', val: '동물 수(마리)', items: ['오리', '돼지', '닭', '소', '염소'] }
        ];
        const th = R.pick(themes3);
        const cats = R.sample(th.items, 3);
        const p1 = R.int(5, 11) * 4;
        const p2 = R.int(5, 12) * 4;
        const p3 = 100 - p1 - p2;
        const pcts = [p1, p2, p3];
        const counts = pcts.map(p => (total * p) / 100);
        if (!counts.every(Number.isInteger) || p3 <= 0) {
          pcts[0] = 28; pcts[1] = 48; pcts[2] = 24;
        }
        const cnts = pcts.map(p => Math.round((total * p) / 100));
        const realTotal = cnts[0] + cnts[1] + cnts[2];
        const realPcts = cnts.map(c => (c * 100) / realTotal);

        const ans = `㉠ $${realPcts[0]}$, ㉡ $${realPcts[1]}$, ㉢ $${realPcts[2]}$`;
        const w1 = `㉠ $${realPcts[1]}$, ㉡ $${realPcts[0]}$, ㉢ $${realPcts[2]}$`;
        const w2 = `㉠ $${realPcts[0] + 4}$, ㉡ $${realPcts[1] - 4}$, ㉢ $${realPcts[2]}$`;
        const w3 = `㉠ $${realPcts[0]}$, ㉡ $${realPcts[2]}$, ㉢ $${realPcts[1]}$`;
        const w4 = `㉠ $${cnts[0]}$, ㉡ $${cnts[1]}$, ㉢ $${cnts[2]}$`;
        const w5 = `㉠ $${realPcts[0] - 4}$, ㉡ $${realPcts[1]}$, ㉢ $${realPcts[2] + 4}$`;
        const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

        return {
          question: `다음은 ${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 표입니다. 각 항목에 따른 백분율을 구하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDivBoxE160H',
            input: {
              mode: 'table',
              headers: [th.cat, cats[0], cats[1], cats[2], '합계'],
              rows: [
                [th.val, cnts[0], cnts[1], cnts[2], realTotal],
                ['백분율(%)', '㉠', '㉡', '㉢', 100]
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `전체가 $${realTotal}$이므로 각 항목의 백분율은 ㉠ $\\frac{${cnts[0]}}{${realTotal}}\\times 100=${realPcts[0]}(\\%)$, ㉡ $\\frac{${cnts[1]}}{${realTotal}}\\times 100=${realPcts[1]}(\\%)$, ㉢ $\\frac{${cnts[2]}}{${realTotal}}\\times 100=${realPcts[2]}(\\%)$이다.`
        };
      } else {
        const th = R.pick([
          { title: '태어난 계절', cat: '계절', val: '학생 수(명)', items: ['봄', '여름', '가을', '겨울'] },
          { title: '좋아하는 과일', cat: '과일', val: '학생 수(명)', items: ['사과', '배', '포도', '귤'] },
          { title: '기르고 싶은 동물', cat: '동물', val: '학생 수(명)', items: ['강아지', '고양이', '토끼', '햄스터'] }
        ]);
        const pctSets = [
          [20, 30, 40, 10],
          [40, 10, 30, 20],
          [25, 35, 25, 15],
          [30, 20, 35, 15],
          [15, 35, 30, 20],
          [40, 25, 20, 15],
          [35, 25, 30, 10]
        ];
        const pcts = R.shuffle(R.pick(pctSets));
        const tot = R.pick([20, 40, 60, 80, 100, 200]);
        const cnts = pcts.map(p => (tot * p) / 100);

        const ans = `㉠ $${pcts[0]}$, ㉡ $${pcts[1]}$, ㉢ $${pcts[2]}$, ㉣ $${pcts[3]}$`;
        const w1 = `㉠ $${pcts[1]}$, ㉡ $${pcts[0]}$, ㉢ $${pcts[2]}$, ㉣ $${pcts[3]}$`;
        const w2 = `㉠ $${pcts[0]}$, ㉡ $${pcts[2]}$, ㉢ $${pcts[1]}$, ㉣ $${pcts[3]}$`;
        const w3 = `㉠ $${pcts[0] + 5}$, ㉡ $${pcts[1] - 5}$, ㉢ $${pcts[2]}$, ㉣ $${pcts[3]}$`;
        const w4 = `㉠ $${pcts[3]}$, ㉡ $${pcts[1]}$, ㉢ $${pcts[2]}$, ㉣ $${pcts[0]}$`;
        const w5 = `㉠ $${pcts[0]}$, ㉡ $${pcts[1]}$, ㉢ $${pcts[2] - 5}$, ㉣ $${pcts[3] + 5}$`;
        const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

        return {
          question: `${R.pick(NAMES)}네 반 학생들의 ${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 표입니다. 항목별로 백분율을 구하여 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDivBoxE160H',
            input: {
              mode: 'table',
              headers: [th.cat, th.items[0], th.items[1], th.items[2], th.items[3], '합계'],
              rows: [
                [th.val, cnts[0], cnts[1], cnts[2], cnts[3], tot],
                ['백분율(%)', '㉠', '㉡', '㉢', '㉣', 100]
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `전체 $${tot}$명에 대한 백분율을 구하면 ㉠ $${pcts[0]}\\%$, ㉡ $${pcts[1]}\\%$, ㉢ $${pcts[2]}\\%$, ㉣ $${pcts[3]}\\%$이다.`
        };
      }
    }
  });

  // 묶음 5 (번호 9, 10) · 4단계: 표를 보고 띠그래프와 원그래프의 빈칸 채우기
  T.push({
    id: 'w61306',
    name: '표를 보고 띠그래프와 원그래프 완성하기',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const themes = [
        { title: '졸업식에 받고 싶은 꽃', cat: '꽃', items: ['장미', '프리지어', '백합', '튤립', '기타'] },
        { title: '아침 식사 여부', cat: '구분', items: ['매일 먹음', '거의 매일 먹음', '이틀에 한 번', '안 먹음'] },
        { title: '좋아하는 운동', cat: '운동', items: ['축구', '농구', '야구', '배드민턴', '기타'] },
        { title: '가고 싶은 체험 학습 장소', cat: '장소', items: ['놀이공원', '과학관', '동물원', '박물관', '기타'] },
        { title: '좋아하는 과일', cat: '과일', items: ['사과', '포도', '딸기', '바나나', '기타'] }
      ];
      const th = R.pick(themes);
      const is4 = th.items.length === 4;
      const pcts = is4
        ? R.pick([[30, 35, 20, 15], [35, 30, 20, 15], [40, 25, 20, 15], [25, 35, 25, 15]])
        : R.pick([[30, 25, 20, 10, 15], [35, 25, 20, 10, 10], [30, 25, 20, 15, 10], [40, 20, 15, 15, 10]]);
      const total = R.pick([100, 120, 200, 300, 400]);
      const counts = pcts.map(p => (total * p) / 100);

      // 띠그래프에서 ㉠(항목명), ㉡(백분율), 원그래프에서 ㉢(항목명 또는 백분율), ㉣(백분율)
      const idxA = R.int(0, 1);
      const idxB = idxA === 0 ? 1 : 2;
      const idxC = 2;
      const idxD = 3;

      const ansA = th.items[idxA];
      const ansB = pcts[idxB];
      const ansC = th.items[idxC];
      const ansD = pcts[idxD];

      const bandSegs = th.items.map((name, i) => ({
        name,
        pct: pcts[i],
        blankName: i === idxA ? '㉠' : undefined,
        blankPct: i === idxB ? '㉡' : undefined,
        callout: pcts[i] <= 15 ? 'bot' : false
      }));

      const pieSegs = th.items.map((name, i) => ({
        name,
        pct: pcts[i],
        blankName: i === idxC ? '㉢' : undefined,
        blankPct: i === idxD ? '㉣' : undefined,
        callout: pcts[i] <= 15
      }));

      const ans = `㉠ ${ansA}, ㉡ $${ansB}$, ㉢ ${ansC}, ㉣ $${ansD}$`;
      const otherName1 = th.items.find((_, i) => i !== idxA && i !== idxC) || th.items[0];
      const w1 = `㉠ ${ansC}, ㉡ $${ansB}$, ㉢ ${ansA}, ㉣ $${ansD}$`;
      const w2 = `㉠ ${ansA}, ㉡ $${ansD}$, ㉢ ${ansC}, ㉣ $${ansB}$`;
      const w3 = `㉠ ${otherName1}, ㉡ $${ansB}$, ㉢ ${ansC}, ㉣ $${ansD}$`;
      const w4 = `㉠ ${ansA}, ㉡ $${counts[idxB]}$, ㉢ ${ansC}, ㉣ $${counts[idxD]}$`;
      const w5 = `㉠ ${ansA}, ㉡ $${ansB + 5}$, ㉢ ${ansC}, ㉣ $${ansD - 5}$`;
      const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

      return {
        question: `${R.pick(NAMES)}네 학교 $6$학년 학생들의 ${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 표와 그래프입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphComboE207H',
          input: {
            order: ['table', 'band', 'pie'],
            table: {
              title: th.title,
              headers: [th.cat].concat(th.items).concat(['합계']),
              rows: [
                ['학생 수(명)'].concat(counts).concat([total]),
                ['백분율(%)'].concat(pcts).concat([100])
              ]
            },
            band: { title: th.title, scale: true, segments: bandSegs },
            pie: { title: th.title, ticks: '5', segments: pieSegs }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `표에서 ${ansA}의 백분율은 $${pcts[idxA]}\\%$, ${th.items[idxB]}의 백분율은 $${ansB}\\%$, ${ansC}의 백분율은 $${pcts[idxC]}\\%$, ${th.items[idxD]}의 백분율은 $${ansD}\\%$이다.`
      };
    }
  });

  // 묶음 6 (번호 11, 12) · 3단계: 띠그래프에서 한 항목이 다른 항목의 몇 배인지 구하기 (정수 배)
  T.push({
    id: 'w61307',
    name: '띠그래프에서 두 항목의 비율을 비교하여 몇 배인지 구하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const themes = [
        { title: '용돈의 쓰임새별 금액', items: ['저금', '학용품', '군것질', '선물'] },
        { title: '농장의 동물별 마릿수', items: ['닭', '돼지', '소', '오리'] },
        { title: '종류별 도서 비율', items: ['동화책', '과학책', '위인전', '시집'] },
        { title: '좋아하는 과일별 학생 수', items: ['사과', '딸기', '포도', '배'] },
        { title: '하루 일과 시간 비율', items: ['잠자기', '공부', '여가', '운동'] }
      ];
      const th = R.pick(themes);
      const name = R.pick(NAMES);
      const mult = R.pick([2, 3, 4, 5]);
      const basePct = R.pick([6, 8, 10, 12]);
      const bigPct = basePct * mult;
      const rem = 100 - basePct - bigPct;
      const p3 = Math.floor(rem / 2 / 2) * 2;
      const p4 = rem - p3;

      const names = R.shuffle(th.items.slice());
      const pcts = [p3, bigPct, p4, basePct];
      const segments = names.map((name, i) => ({
        name,
        pct: pcts[i],
        callout: pcts[i] <= 12 ? 'bot' : false
      }));

      return {
        question: `${name}${H.josa(name, '이가')} 조사한 ${th.title}${H.josa(th.title, '을를')} 나타낸 띠그래프입니다. ${names[1]}의 비율은 ${names[3]}의 비율의 몇 배인지 구하세요.`,
        figure: {
          tool: 'drawBandGraphE207H',
          input: { title: th.title, scale: true, segments }
        },
        answer: mult,
        solution: `${names[1]}의 비율은 $${bigPct}\\%$이고 ${names[3]}의 비율은 $${basePct}\\%$이므로 $${bigPct}\\div ${basePct}=${mult}$(배)이다.`
      };
    }
  });

  // 묶음 7 (번호 13, 14) · 3단계: 그림그래프와 원그래프의 특징 비교하기
  T.push({
    id: 'w61308',
    name: '그림그래프와 원그래프의 특징 구분하기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const pictoTraits = [
        '그림의 크기로 많고 적음을 쉽게 알 수 있습니다.',
        '그림을 보고 조사한 자료가 무엇인지 한눈에 알 수 있습니다.',
        '상징적인 그림을 사용하여 자료를 흥미롭게 나타낼 수 있습니다.',
        '큰 그림과 작은 그림으로 수의 크기를 구분하여 나타냅니다.'
      ];
      const pieTraits = [
        '전체에 대한 각 항목끼리의 비율을 쉽게 비교할 수 있습니다.',
        '원의 중심을 따라 각을 $100$등분하여 그린 것입니다.',
        '원의 넓이로 항목별 비율의 많고 적음을 쉽게 비교할 수 있습니다.',
        '작은 비율까지도 비교적 쉽게 나타낼 수 있습니다.'
      ];
      const otherTraits = [
        '각 항목의 정확한 수치와 합계를 가장 쉽게 알 수 있습니다.',
        '시간의 흐름에 따른 자료의 변화하는 모양을 가장 잘 알 수 있습니다.',
        '막대의 길이로 각 항목의 크기를 비교하는 그래프입니다.'
      ];

      const p1 = R.pick(pictoTraits);
      const cands = R.sample(pieTraits, 2);
      const o1 = R.pick(otherTraits);

      const rawItems = R.shuffle([
        { type: 'picto', text: p1 },
        { type: 'pie', text: cands[0] },
        { type: 'pie', text: cands[1] },
        { type: 'other', text: o1 }
      ]);

      const labels = ['가', '나', '다', '라'];
      const boxItems = rawItems.map((it, i) => ({ label: labels[i] + '.', text: it.text }));

      const pictoLabel = labels[rawItems.findIndex(x => x.type === 'picto')];
      const pieLabels = rawItems
        .map((x, i) => (x.type === 'pie' ? labels[i] : null))
        .filter(Boolean)
        .join(', ');
      const otherLabel = labels[rawItems.findIndex(x => x.type === 'other')];

      const ans = `그림그래프: ${pictoLabel}, 원그래프: ${pieLabels}`;
      const pieArr = rawItems.map((x, i) => (x.type === 'pie' ? labels[i] : null)).filter(Boolean);
      const w1 = `그림그래프: ${otherLabel}, 원그래프: ${pieLabels}`;
      const w2 = `그림그래프: ${pictoLabel}, 원그래프: ${pieArr[0]}, ${otherLabel}`;
      const w3 = `그림그래프: ${pictoLabel}, 원그래프: ${otherLabel}, ${pieArr[1]}`;
      const w4 = `그림그래프: ${pieArr[0]}, 원그래프: ${pictoLabel}, ${pieArr[1]}`;
      const w5 = `그림그래프: ${pieArr[1]}, 원그래프: ${pictoLabel}, ${otherLabel}`;
      const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

      return {
        question: `그림그래프와 원그래프의 특징을 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTextBoxE112H',
          input: { mode: 'labeled', items: boxItems }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `그림그래프의 특징은 ${pictoLabel}이고, 원그래프의 특징은 ${pieLabels}이다.`
      };
    }
  });

  // 묶음 8, 21 (번호 15, 16, 17, 18, 42, 43) · 2단계: 자료의 특성에 알맞은 그래프 고르기
  T.push({
    id: 'w61309',
    name: '자료의 특성에 알맞은 그래프 고르기',
    pages: [15, 16, 17, 18, 42, 43],
    level: 2,
    gen(R) {
      const scenarios = [
        { desc: '과수원별 사과 생산량의 많고 적음을 그림의 크기로 비교하는 데', ans: '그림그래프', reason: '그림의 크기로 수량을 비교하기에 알맞은 그래프는 그림그래프이다.' },
        { desc: '지역별 도서관 수를 그림을 사용하여 한눈에 알아보게 나타내는 데', ans: '그림그래프', reason: '지역별 수량을 그림으로 쉽게 전달하는 그래프는 그림그래프이다.' },
        { desc: '국가별 $1$인당 국민 총소득을 그림을 사용하여 정보를 쉽게 전달하는 데', ans: '그림그래프', reason: '그림을 사용하여 정보를 쉽게 전달하는 그래프는 그림그래프이다.' },
        { desc: '권역별 쌀 생산량을 큰 그림과 작은 그림으로 구분하여 나타내는 데', ans: '그림그래프', reason: '그림의 크기로 수량을 나타내는 그래프는 그림그래프이다.' },
        { desc: '배우고 싶은 운동별 학생 수의 비율을 전체와 비교하는 데', ans: '원그래프', reason: '전체에 대한 각 항목의 비율을 원 모양에 나타낸 그래프는 원그래프이다.' },
        { desc: '좋아하는 과목별 학생 수의 비율을 원 모양으로 한눈에 비교하는 데', ans: '원그래프', reason: '전체에 대한 비율을 원 모양에 나타내는 그래프는 원그래프이다.' },
        { desc: '한 달 용돈의 쓰임새별 금액의 비율을 띠 모양으로 비교하는 데', ans: '띠그래프', reason: '전체에 대한 각 부분의 비율을 띠 모양에 나타낸 그래프는 띠그래프이다.' },
        { desc: '학급 문고의 종류별 책 수의 비율을 눈금이 그어진 띠에 나타내는 데', ans: '띠그래프', reason: '전체에 대한 비율을 띠 모양으로 나타낸 그래프는 띠그래프이다.' },
        { desc: '요일별 최고 기온의 변화를 한눈에 비교하는 데', ans: '꺾은선그래프', reason: '시간에 따라 연속적으로 변하는 양을 나타내는 데 알맞은 그래프는 꺾은선그래프이다.' },
        { desc: '월별 강수량의 변화를 한눈에 알아보는 데', ans: '꺾은선그래프', reason: '시간의 흐름에 따른 변화를 잘 나타내는 그래프는 꺾은선그래프이다.' },
        { desc: '매달 키가 자란 변화를 연속적으로 비교하는 데', ans: '꺾은선그래프', reason: '시간에 따른 변화량을 나타내는 데 알맞은 그래프는 꺾은선그래프이다.' },
        { desc: '가고 싶은 나라별 학생 수의 많고 적음을 막대의 길이로 한눈에 비교하는 데', ans: '막대그래프', reason: '각 항목별 수량의 많고 적음을 막대의 길이로 비교하는 그래프는 막대그래프이다.' },
        { desc: '반별 독서량의 많고 적음을 막대의 길이로 비교하는 데', ans: '막대그래프', reason: '항목별 수량의 크기를 막대의 길이로 비교하는 그래프는 막대그래프이다.' },
        { desc: '요일별 도서관 이용자 수의 많고 적음을 막대로 비교하는 데', ans: '막대그래프', reason: '항목별 수량의 많고 적음을 비교하기에 알맞은 그래프는 막대그래프이다.' }
      ];
      const sc = R.pick(scenarios);
      const allGraphs = ['막대그래프', '꺾은선그래프', '그림그래프', '띠그래프', '원그래프'];
      const wrongs = allGraphs.filter(g => g !== sc.ans);
      const ch = H.choices(R, sc.ans, wrongs);

      return {
        question: `${sc.desc} 가장 알맞은 그래프를 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: sc.reason
      };
    }
  });

  // 묶음 10 (번호 20, 21) · 3단계: 띠그래프를 보고 항목의 백분율과 눈금 한 칸의 크기 구하기
  T.push({
    id: 'w61310',
    name: '띠그래프의 비율과 눈금 한 칸의 크기 읽기',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const themes = [
        { title: '취미 생활별 학생 수', items: ['운동', '게임', '독서', '음악', '기타'] },
        { title: '좋아하는 과목별 학생 수', items: ['수학', '체육', '음악', '영어', '기타'] },
        { title: '좋아하는 간식별 학생 수', items: ['떡볶이', '김밥', '피자', '치킨', '기타'] },
        { title: '방과 후 활동별 학생 수', items: ['컴퓨터', '미술', '태권도', '바둑', '기타'] }
      ];
      const th = R.pick(themes);
      const nSeg = R.pick([4, 5]);
      const names = nSeg === 4 ? th.items.slice(0, 3).concat(['기타']) : th.items;
      const pcts = nSeg === 4
        ? R.pick([[35, 30, 20, 15], [40, 25, 20, 15], [30, 35, 25, 10], [45, 25, 20, 10]])
        : R.pick([[25, 30, 20, 15, 10], [30, 25, 20, 15, 10], [35, 25, 15, 15, 10], [20, 35, 20, 15, 10]]);

      const idxs = R.sample([0, 1, 2, nSeg - 2], 2);
      const item1 = names[idxs[0]];
      const item2 = names[idxs[1]];
      const p1 = pcts[idxs[0]];
      const p2 = pcts[idxs[1]];
      const tickSize = 5;

      const segments = names.map((name, i) => ({
        name,
        pct: pcts[i],
        callout: pcts[i] < 10 ? 'bot' : false
      }));

      const ans = `㉠ $${p1}$, ㉡ $${p2}$, ㉢ $${tickSize}$`;
      const w1 = `㉠ $${p1}$, ㉡ $${p2}$, ㉢ $10$`;
      const w2 = `㉠ $${p1}$, ㉡ $${p2}$, ㉢ $1$`;
      const w3 = `㉠ $${p2}$, ㉡ $${p1}$, ㉢ $${tickSize}$`;
      const w4 = `㉠ $${p1 + 5}$, ㉡ $${p2 - 5}$, ㉢ $${tickSize}$`;
      const w5 = `㉠ $${p2}$, ㉡ $${p1}$, ㉢ $10$`;
      const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

      return {
        question: `${th.title}${H.josa(th.title, '을를')} 나타낸 띠그래프입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) ${item1}${H.josa(item1, '은는')} 전체의 ㉠$\\%$입니다.\n(2) ${item2}${H.josa(item2, '은는')} 전체의 ㉡$\\%$입니다.\n(3) 작은 눈금 한 칸의 크기는 ㉢$\\%$입니다.`,
        figure: {
          tool: 'drawBandGraphE207H',
          input: { title: th.title, scale: true, segments }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${item1}${H.josa(item1, '은는')} 전체의 $${p1}\\%$이고, ${item2}${H.josa(item2, '은는')} 전체의 $${p2}\\%$이며, $0$부터 $10$까지를 $2$칸으로 나누었으므로 작은 눈금 한 칸의 크기는 $5\\%$이다.`
      };
    }
  });

  // 묶음 12 (번호 24) · 2단계: 원그래프가 표에 비하여 좋은 점 고르기
  T.push({
    id: 'w61311',
    name: '원그래프가 표에 비하여 좋은 점 찾기 (2단계)',
    pages: [24],
    level: 2,
    gen(R) {
      const goodPoints = [
        '전체에 대한 각 항목끼리의 비율을 쉽게 비교할 수 있습니다.',
        '전체에서 각 항목이 차지하는 비율을 한눈에 알아볼 수 있습니다.',
        '각 항목의 비율의 크기를 원의 넓이로 쉽게 비교할 수 있습니다.',
        '작은 비율로 차지하는 항목까지도 한눈에 비교하기 쉽습니다.'
      ];
      const badPoints = [
        '항목별 자료의 수를 정확히 알 수 있습니다.',
        '전체 조사 대상의 합계를 정확히 알 수 있습니다.',
        '시간의 흐름에 따라 변화하는 양을 가장 잘 알 수 있습니다.',
        '가장 많은 항목과 가장 적은 항목의 수의 차를 정확히 알 수 있습니다.',
        '각 항목의 실제 측정값을 계산 없이 바로 읽을 수 있습니다.',
        '연속적으로 변하는 자료의 증가와 감소를 선의 기울기로 알 수 있습니다.'
      ];
      const ans = R.pick(goodPoints);
      const wrongs = R.sample(badPoints, 5);
      const ch = H.choices(R, ans, wrongs);

      return {
        question: `원그래프가 표에 비하여 좋은 점을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `원그래프는 표와 달리 전체에 대한 각 항목끼리의 비율을 한눈에 쉽게 비교할 수 있다는 장점이 있다.`
      };
    }
  });

  // 묶음 13 (번호 25) · 3단계: 원그래프(또는 비율 그래프)가 표에 비하여 좋은 점 찾기
  T.push({
    id: 'w61312',
    name: '비율 그래프가 표에 비하여 좋은 점 찾기 (3단계)',
    pages: [25],
    level: 3,
    gen(R) {
      const gType = R.pick(['원그래프', '띠그래프']);
      const goodPoints = [
        '전체에 대한 각 항목끼리의 비율을 한눈에 알 수 있으므로 각 항목의 비율을 쉽게 비교할 수 있습니다.',
        '각 항목이 전체에서 차지하는 비율의 크기를 시각적으로 빠르게 비교할 수 있습니다.',
        '수치를 일일이 비교하지 않아도 어느 항목의 비율이 더 큰지 한눈에 파악할 수 있습니다.'
      ];
      const badPoints = [
        '가장 적은 자료의 수를 정확히 알 수 있습니다.',
        '가장 많은 자료의 수를 정확히 알 수 있습니다.',
        '조사한 전체 자료의 합계를 정확하게 알 수 있습니다.',
        '두 항목의 실제 수의 합과 차를 정확하게 구할 수 있습니다.',
        '각 항목의 정확한 자료의 수를 바로 읽을 수 있습니다.'
      ];
      const ans = R.pick(goodPoints);
      const wrongs = R.sample(badPoints, 5);
      const ch = H.choices(R, ans, wrongs);

      return {
        question: `${gType}를 보면 전체 자료 중 한 항목이 차지하는 비율을 어떻게 알 수 있나요?`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${gType}는 전체에 대한 각 항목의 비율을 나타내므로, 전체 자료 중 한 항목이 차지하는 비율을 살펴볼 수 있다.`
      };
    }
  });

  // 묶음 14 (번호 26) · 3단계: 백분율 표를 보고 띠그래프의 빈칸 채우기
  T.push({
    id: 'w61313',
    name: '백분율 표를 보고 띠그래프 완성하기',
    pages: [26],
    level: 3,
    gen(R) {
      const th = R.pick(THEMES.filter(x => x.items.length >= 4));
      const picked = R.sample(th.items, 3).concat(['기타']);
      const pcts = R.pick([
        [40, 30, 20, 10],
        [35, 30, 20, 15],
        [45, 25, 20, 10],
        [30, 35, 25, 10],
        [40, 25, 25, 10],
        [35, 25, 25, 15],
        [50, 25, 15, 10]
      ]);

      const bandSegs = [
        { name: picked[0], pct: pcts[0], blankPct: '㉠' },
        { name: picked[1], pct: pcts[1], blankPct: '㉡' },
        { name: picked[2], pct: pcts[2], blankPct: '㉢' },
        { name: picked[3], pct: pcts[3] }
      ];

      const ans = `㉠ $${pcts[0]}$, ㉡ $${pcts[1]}$, ㉢ $${pcts[2]}$`;
      const w1 = `㉠ $${pcts[1]}$, ㉡ $${pcts[0]}$, ㉢ $${pcts[2]}$`;
      const w2 = `㉠ $${pcts[0]}$, ㉡ $${pcts[2]}$, ㉢ $${pcts[1]}$`;
      const w3 = `㉠ $${pcts[0] + 5}$, ㉡ $${pcts[1] - 5}$, ㉢ $${pcts[2]}$`;
      const w4 = `㉠ $${pcts[2]}$, ㉡ $${pcts[1]}$, ㉢ $${pcts[0]}$`;
      const w5 = `㉠ $${pcts[0]}$, ㉡ $${pcts[1] + 5}$, ㉢ $${pcts[2] - 5}$`;
      const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

      return {
        question: `백분율로 나타낸 표를 보고 띠그래프의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphComboE207H',
          input: {
            order: ['table', 'band'],
            table: {
              title: th.title,
              headers: [th.cat, picked[0], picked[1], picked[2], picked[3], '합계'],
              rows: [['백분율(%)', pcts[0], pcts[1], pcts[2], pcts[3], 100]]
            },
            band: { title: th.title, scale: true, segments: bandSegs }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `표에 나타난 백분율을 그대로 옮기면 ㉠ $${pcts[0]}$, ㉡ $${pcts[1]}$, ㉢ $${pcts[2]}$이다.`
      };
    }
  });

  // 묶음 16 (번호 29, 30, 31, 32) · 4단계: 수량 표에서 백분율을 구하여 원그래프 완성하기
  T.push({
    id: 'w61314',
    name: '표를 보고 백분율을 구하여 원그래프 완성하기',
    pages: [29, 30, 31, 32],
    level: 4,
    gen(R) {
      const themes = [
        { title: '가고 싶어 하는 산', cat: '산', val: '학생 수(명)', items: ['설악산', '한라산', '금강산', '백두산'] },
        { title: '식량 작물 생산량', cat: '식량 작물', val: '생산량(톤)', items: ['쌀', '보리', '콩', '기타'] },
        { title: '좋아하는 과목', cat: '과목', val: '학생 수(명)', items: ['수학', '과학', '국어', '사회', '기타'] },
        { title: '좋아하는 과일', cat: '과일', val: '학생 수(명)', items: ['사과', '배', '포도', '딸기', '기타'] },
        { title: '희망하는 운동', cat: '운동', val: '학생 수(명)', items: ['축구', '야구', '농구', '수영'] }
      ];
      const th = R.pick(themes);
      const is4 = th.items.length === 4;
      const pcts = is4
        ? R.pick([[40, 30, 20, 10], [45, 25, 20, 10], [35, 30, 20, 15], [50, 25, 15, 10], [55, 20, 10, 15]])
        : R.pick([[30, 25, 20, 15, 10], [35, 25, 20, 10, 10], [40, 20, 20, 10, 10], [30, 25, 20, 10, 15]]);
      const total = R.pick([40, 80, 200, 300, 400]);
      const counts = pcts.map(p => (total * p) / 100);

      // 3칸(㉠, ㉡, ㉢) 또는 4칸(㉠, ㉡, ㉢, ㉣)
      const mode3 = is4 && R.pick([true, false]);
      if (mode3) {
        // ㉠: 첫 항목 %, ㉡: 둘째 항목 이름, ㉢: 셋째 항목 %
        const ansA = pcts[0];
        const ansB = th.items[1];
        const ansC = pcts[2];
        const pieSegs = [
          { name: th.items[0], pct: pcts[0], blankPct: '㉠' },
          { name: th.items[1], pct: pcts[1], blankName: '㉡' },
          { name: th.items[2], pct: pcts[2], blankPct: '㉢' },
          { name: th.items[3], pct: pcts[3], callout: true }
        ];
        const ans = `㉠ $${ansA}$, ㉡ ${ansB}, ㉢ $${ansC}$`;
        const w1 = `㉠ $${ansC}$, ㉡ ${ansB}, ㉢ $${ansA}$`;
        const w2 = `㉠ $${ansA}$, ㉡ ${th.items[2]}, ㉢ $${ansC}$`;
        const w3 = `㉠ $${counts[0]}$, ㉡ ${ansB}, ㉢ $${counts[2]}$`;
        const w4 = `㉠ $${ansA + 5}$, ㉡ ${ansB}, ㉢ $${ansC - 5}$`;
        const w5 = `㉠ $${ansA}$, ㉡ ${th.items[0]}, ㉢ $${pcts[1]}$`;
        const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

        return {
          question: `${th.title}별 백분율을 구하여 원그래프를 완성하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawGraphComboE207H',
            input: {
              order: ['table', 'pie'],
              table: {
                title: th.title,
                headers: [th.cat].concat(th.items).concat(['합계']),
                rows: [[th.val].concat(counts).concat([total])]
              },
              pie: { title: th.title, ticks: '5', segments: pieSegs }
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `전체 $${total}$에 대한 백분율을 구하면 ${th.items[0]}은 $${pcts[0]}\\%$, ${th.items[1]}은 $${pcts[1]}\\%$, ${th.items[2]}은 $${pcts[2]}\\%$이므로 ㉠ $${ansA}$, ㉡ ${ansB}, ㉢ $${ansC}$이다.`
        };
      } else {
        // ㉠: 첫 항목 이름, ㉡: 둘째 항목 %, ㉢: 셋째 항목 이름, ㉣: 넷째 항목 %
        const ansA = th.items[0];
        const ansB = pcts[1];
        const ansC = th.items[2];
        const ansD = pcts[3];
        const pieSegs = th.items.map((name, i) => ({
          name,
          pct: pcts[i],
          blankName: i === 0 ? '㉠' : i === 2 ? '㉢' : undefined,
          blankPct: i === 1 ? '㉡' : i === 3 ? '㉣' : undefined,
          callout: pcts[i] <= 15
        }));
        const ans = `㉠ ${ansA}, ㉡ $${ansB}$, ㉢ ${ansC}, ㉣ $${ansD}$`;
        const w1 = `㉠ ${ansC}, ㉡ $${ansB}$, ㉢ ${ansA}, ㉣ $${ansD}$`;
        const w2 = `㉠ ${ansA}, ㉡ $${ansD}$, ㉢ ${ansC}, ㉣ $${ansB}$`;
        const w3 = `㉠ ${ansA}, ㉡ $${counts[1]}$, ㉢ ${ansC}, ㉣ $${counts[3]}$`;
        const w4 = `㉠ ${th.items[1]}, ㉡ $${ansB}$, ㉢ ${ansC}, ㉣ $${ansD}$`;
        const w5 = `㉠ ${ansA}, ㉡ $${ansB + 5}$, ㉢ ${ansC}, ㉣ $${ansD - 5}$`;
        const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

        return {
          question: `${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 표를 보고 원그래프를 그리려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawGraphComboE207H',
            input: {
              order: ['table', 'pie'],
              table: {
                title: th.title,
                headers: [th.cat].concat(th.items).concat(['합계']),
                rows: [[th.val].concat(counts).concat([total])]
              },
              pie: { title: th.title, ticks: '5', segments: pieSegs }
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `전체 $${total}$에 대한 각 항목의 백분율은 ${ansA} $${pcts[0]}\\%$, ${th.items[1]} $${ansB}\\%$, ${ansC} $${pcts[2]}\\%$, ${th.items[3]} $${ansD}\\%$이다.`
        };
      }
    }
  });

  // 묶음 17 (번호 33) · 2단계: 원그래프에서 가장 많은(또는 가장 적은) 항목의 비율 구하기
  T.push({
    id: 'w61315',
    name: '원그래프에서 가장 많은 항목의 비율 구하기',
    pages: [33],
    level: 2,
    gen(R) {
      const th = R.pick(THEMES.filter(x => x.items.length >= 5));
      const picked = R.sample(th.items.filter(x => x !== '기타'), 4);
      const pcts = makeDistinctPcts5(R);
      const mainPairs = R.shuffle([0, 1, 2, 3].map(i => ({ name: picked[i], pct: pcts[i] })));
      const allSegs = mainPairs.concat([{ name: '기타', pct: pcts[4] }]);
      const askMax = R.pick([true, true, false]);
      const sorted = mainPairs.slice().sort((a, b) => (askMax ? b.pct - a.pct : a.pct - b.pct));
      const best = sorted[0];

      return {
        question: `그림은 ${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 원그래프입니다. 기타를 제외하고 ${askMax ? '가장 많은' : '가장 적은'} ${th.cat}의 비율은 몇 $\%$인지 구하세요.`,
        figure: {
          tool: 'drawPieGraphE207H',
          input: {
            title: th.title,
            ticks: '5',
            segments: allSegs.map(s => ({ name: s.name, pct: s.pct, callout: s.pct <= 15 }))
          }
        },
        answer: best.pct,
        solution: `기타를 제외하고 ${askMax ? '가장 많은' : '가장 적은'} ${th.cat}${H.josa(th.cat, '은는')} ${best.name}이고, 그 비율은 $${best.pct}\\%$이다.`
      };
    }
  });

  // 묶음 18 (번호 34, 35) · 4단계: 원그래프에서 한 항목의 비율이 다른 항목의 몇 배인지 구하기 (소수/자연수 배)
  T.push({
    id: 'w61316',
    name: '원그래프에서 한 항목은 다른 항목의 몇 배인지 구하기',
    pages: [34, 35],
    level: 4,
    gen(R) {
      const th = R.pick(THEMES.filter(x => x.items.length >= 5));
      const picked = R.sample(th.items, 4).concat(['기타']);
      // 배수가 깔끔하게 떨어지는 조합 (정수 또는 .5)
      const configs = [
        { pcts: [30, 20, 25, 15, 10], i1: 0, i2: 1, mult: 1.5 },
        { pcts: [30, 15, 25, 20, 10], i1: 0, i2: 1, mult: 2 },
        { pcts: [30, 10, 25, 20, 15], i1: 0, i2: 1, mult: 3 },
        { pcts: [36, 12, 24, 18, 10], i1: 0, i2: 1, mult: 3 },
        { pcts: [36, 24, 18, 12, 10], i1: 0, i2: 1, mult: 1.5 },
        { pcts: [35, 14, 25, 16, 10], i1: 0, i2: 1, mult: 2.5 },
        { pcts: [40, 16, 20, 14, 10], i1: 0, i2: 1, mult: 2.5 },
        { pcts: [40, 10, 25, 15, 10], i1: 0, i2: 1, mult: 4 },
        { pcts: [45, 15, 20, 12, 8], i1: 0, i2: 1, mult: 3 },
        { pcts: [24, 16, 30, 20, 10], i1: 0, i2: 1, mult: 1.5 }
      ];
      const cfg = R.pick(configs);
      const itemA = picked[cfg.i1];
      const itemB = picked[cfg.i2];
      const pA = cfg.pcts[cfg.i1];
      const pB = cfg.pcts[cfg.i2];

      const segments = picked.map((name, i) => ({
        name,
        pct: cfg.pcts[i],
        callout: cfg.pcts[i] <= 15
      }));

      return {
        question: `${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 원그래프입니다. ${itemA}의 비율은 ${itemB}의 비율의 몇 배인지 구하세요.`,
        figure: {
          tool: 'drawPieGraphE207H',
          input: { title: th.title, ticks: '5', segments }
        },
        answer: cfg.mult,
        solution: `${itemA}의 비율은 $${pA}\\%$이고 ${itemB}의 비율은 $${pB}\\%$이므로 $${pA}\\div ${pB}=${cfg.mult}$(배)이다.`
      };
    }
  });

  // 묶음 19 (번호 36, 37, 38, 39) · 3단계: 연도별 띠그래프에서 비율이 점점 증가하거나 감소하는 항목 찾기
  T.push({
    id: 'w61317',
    name: '연도별 띠그래프에서 비율의 변화 추세 읽기',
    pages: [36, 37, 38, 39],
    level: 3,
    gen(R) {
      const datasets = [
        {
          title: '종류별 곡물 소비량의 비율',
          cat: '곡물',
          items: ['쌀', '밀', '콩', '보리', '옥수수'],
          colors: ['초록', '파랑', '분홍'],
          years: ['2015년', '2018년', '2021년', '2024년']
        },
        {
          title: '연령대별 인구 비율의 변화',
          cat: '연령대',
          items: ['0~14세', '15~64세', '65세 이상', '20~39세', '40~64세'],
          colors: ['노랑', '초록', '보라'],
          years: ['2010년', '2015년', '2020년', '2025년']
        },
        {
          title: '종류별 쓰레기 발생량의 변화',
          cat: '쓰레기',
          items: ['음식물', '종이류', '금속, 나무류', '플라스틱', '유리류'],
          colors: ['초록', '파랑', '분홍'],
          years: ['2020년', '2021년', '2022년', '2023년']
        },
        {
          title: '에너지원별 발전량 비율의 변화',
          cat: '에너지원',
          items: ['석탄', '태양광', '수력', '풍력', '원자력'],
          colors: ['노랑', '초록', '파랑'],
          years: ['2018년', '2020년', '2022년', '2024년']
        },
        {
          title: '채소 생산량 비율의 변화',
          cat: '채소',
          items: ['배추', '무', '양파', '당근', '감자'],
          colors: ['초록', '보라', '분홍'],
          years: ['2019년', '2020년', '2021년', '2022년']
        }
      ];

      const ds = R.pick(datasets);
      const activeNames = ds.items.slice(0, 3);
      // 0: 점점 감소, 1: 점점 증가, 2: 오르내림
      const order = R.shuffle([0, 1, 2]);
      const trends = [
        [40, 35, 31, 27], // 감소
        [32, 38, 44, 50], // 증가
        [28, 27, 25, 23]  // 마지막은 100에서 빼서 맞춤
      ];
      // 오르내리게 조정:
      // 감소: [38, 34, 30, 26], 증가: [36, 41, 45, 50], 변동: [26, 25, 25, 24] -> 변동이 단조가 되지 않게!
      const patternSets = [
        { inc: [32, 38, 45, 51], dec: [42, 35, 29, 22], fluc: [26, 27, 26, 27] },
        { inc: [34, 42, 49, 53], dec: [42, 33, 25, 21], fluc: [24, 25, 26, 26] },
        { inc: [30, 36, 43, 48], dec: [45, 38, 33, 27], fluc: [25, 26, 24, 25] },
        { inc: [28, 35, 42, 49], dec: [46, 38, 32, 25], fluc: [26, 27, 26, 26] }
      ];
      const pat = R.pick(patternSets);
      const series = [pat.inc, pat.dec, pat.fluc];

      const rows = ds.years.map((yr, yIdx) => ({
        label: yr,
        pcts: [series[order[0]][yIdx], series[order[1]][yIdx], series[order[2]][yIdx]]
      }));

      const askInc = R.pick([true, false]);
      const targetRole = askInc ? 0 : 1; // 0 is inc, 1 is dec
      const ansIdx = order.indexOf(targetRole);
      const ans = activeNames[ansIdx];
      const wrongs = ds.items.filter(x => x !== ans);
      const ch = H.choices(R, ans, wrongs);

      const askWord = askInc ? '점점 증가하는(많아지는)' : '점점 감소하는(낮아지는)';

      return {
        question: `${ds.years[0]}부터 ${ds.years[3]}까지 ${ds.title}${H.josa(ds.title, '을를')} 조사하여 나타낸 띠그래프입니다. 시간이 지날수록 전체에서 차지하는 비율이 ${askWord} ${ds.cat}${H.josa(ds.cat, '은는')} 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawMultiBandE210H',
          input: {
            title: ds.title,
            legend: activeNames.map((name, i) => ({ name, color: ds.colors[i] })),
            rows
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `시간이 지날수록 비율이 ${askWord} ${ds.cat}${H.josa(ds.cat, '은는')} ${ans}(${rows.map(r => `$${r.pcts[ansIdx]}\\%$`).join(' $\\rightarrow$ ')})이다.`
      };
    }
  });

  // 묶음 20 (번호 40, 41) · 4단계: 두 원그래프를 비교하여 알 수 있는 사실 고르기
  T.push({
    id: 'w61318',
    name: '두 원그래프를 비교하여 알 수 있는 사실 찾기',
    pages: [40, 41],
    level: 4,
    gen(R) {
      const pairs = [
        {
          title: '두 나라의 쓰레기 처리 현황 비교',
          c1: '가 나라', c2: '나 나라',
          s1: [{ name: '매립', pct: 85 }, { name: '재활용', pct: 15 }],
          s2: R.pick([
            [{ name: '재활용', pct: 40 }, { name: '매립', pct: 35 }, { name: '에너지', pct: 25 }],
            [{ name: '에너지', pct: 40 }, { name: '재활용', pct: 35 }, { name: '매립', pct: 25 }],
            [{ name: '매립', pct: 45 }, { name: '재활용', pct: 35 }, { name: '에너지', pct: 20 }]
          ])
        },
        {
          title: '두 학교의 등교 방법 비교',
          c1: '햇살초', c2: '푸른초',
          s1: [{ name: '도보', pct: 80 }, { name: '자전거', pct: 20 }],
          s2: R.pick([
            [{ name: '도보', pct: 45 }, { name: '버스', pct: 35 }, { name: '자전거', pct: 20 }],
            [{ name: '버스', pct: 45 }, { name: '도보', pct: 35 }, { name: '자전거', pct: 20 }]
          ])
        },
        {
          title: '두 지역의 과일 생산 비율 비교',
          c1: '가 지역', c2: '나 지역',
          s1: [{ name: '사과', pct: 75 }, { name: '배', pct: 25 }],
          s2: R.pick([
            [{ name: '포도', pct: 45 }, { name: '사과', pct: 35 }, { name: '배', pct: 20 }],
            [{ name: '사과', pct: 40 }, { name: '배', pct: 35 }, { name: '포도', pct: 25 }]
          ])
        }
      ];

      const pr = R.pick(pairs);
      const sorted2 = pr.s2.slice().sort((a, b) => a.pct - b.pct);
      const min2 = sorted2[0];
      const max2 = sorted2[sorted2.length - 1];

      const correctList = [
        `${pr.c2}에서 비율이 가장 낮은 항목은 ${min2.name}입니다.`,
        `${pr.c2}에서 비율이 가장 높은 항목은 ${max2.name}입니다.`,
        `${pr.c1}의 항목은 $2$가지이고, ${pr.c2}의 항목은 $3$가지입니다.`
      ];
      const ans = R.pick(correctList);

      const wrongs = [
        `${pr.c1}의 항목은 $3$가지이고, ${pr.c2}의 항목은 $2$가지입니다.`,
        `${pr.c1}의 항목은 $1$가지이고, ${pr.c2}의 항목은 $2$가지입니다.`,
        `${pr.c2}에서 비율이 가장 낮은 항목은 ${max2.name}입니다.`,
        `${pr.c2}에서 비율이 가장 높은 항목은 ${min2.name}입니다.`,
        `${pr.c1}의 전체 수량이 ${pr.c2}의 전체 수량보다 더 많습니다.`,
        `두 원그래프에서 ${pr.s1[1].name}의 실제 수량은 서로 같습니다.`
      ];
      const ch = H.choices(R, ans, wrongs);

      return {
        question: `다음은 ${pr.title}${H.josa(pr.title, '을를')} 나타낸 원그래프입니다. 원그래프에서 알 수 있는 사실로 옳은 것을 고르세요.`,
        figure: {
          tool: 'drawPieGraphE207H',
          input: {
            title: pr.title,
            pies: [
              { caption: pr.c1, ticks: 'none', segments: pr.s1.map(s => ({ name: s.name, pct: s.pct, callout: s.pct <= 15 })) },
              { caption: pr.c2, ticks: 'none', segments: pr.s2.map(s => ({ name: s.name, pct: s.pct, callout: s.pct <= 15 })) }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${pr.c1}는 항목이 $2$가지이고, ${pr.c2}는 항목이 $3$가지이며 ${pr.c2}에서 비율이 가장 높은 것은 ${max2.name}($${max2.pct}\\%$), 가장 낮은 것은 ${min2.name}($${min2.pct}\\%$)이다.`
      };
    }
  });

  // 묶음 24 (번호 46) · 3단계: 표에서 빈칸(학생 수와 백분율) 구하기
  T.push({
    id: 'w61319',
    name: '표에서 빠진 학생 수와 백분율 구하기',
    pages: [46],
    level: 3,
    gen(R) {
      const th = R.pick(THEMES.filter(x => x.items.length >= 4));
      const picked = R.sample(th.items.filter(x => x !== '기타'), 4);
      const total = R.pick([20, 40, 50, 80, 100, 200]);
      const pctSets = [
        [25, 30, 15, 30],
        [20, 35, 15, 30],
        [30, 25, 20, 25],
        [15, 40, 25, 20],
        [35, 20, 15, 30],
        [25, 35, 20, 20]
      ];
      const pcts = R.shuffle(R.pick(pctSets));
      const counts = pcts.map(p => (total * p) / 100);

      // ㉠: 첫 항목의 학생 수, ㉡: 첫 항목의 백분율, ㉢: 셋째 항목의 백분율
      const ansA = counts[0];
      const ansB = pcts[0];
      const ansC = pcts[2];

      const ans = `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC}$`;
      const w1 = `㉠ $${ansB}$, ㉡ $${ansA}$, ㉢ $${ansC}$`;
      const w2 = `㉠ $${ansA}$, ㉡ $${ansC}$, ㉢ $${ansB}$`;
      const w3 = `㉠ $${ansA + 2}$, ㉡ $${ansB + 5}$, ㉢ $${ansC - 5}$`;
      const w4 = `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${counts[2]}$`;
      const w5 = `㉠ $${counts[2]}$, ㉡ $${ansB}$, ㉢ $${ansC}$`;
      const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

      return {
        question: `${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 표입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'table',
            headers: [th.cat, picked[0], picked[1], picked[2], picked[3], '합계'],
            rows: [
              [`${th.val}(${th.unit})`, '㉠', counts[1], counts[2], counts[3], total],
              ['백분율(%)', '㉡', pcts[1], '㉢', pcts[3], 100]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠은 $${total}-(${counts[1]}+${counts[2]}+${counts[3]})=${ansA}$이고, ㉡은 $\\frac{${ansA}}{${total}}\\times 100=${ansB}$, ㉢은 $\\frac{${counts[2]}}{${total}}\\times 100=${ansC}$이다.`
      };
    }
  });

  // 묶음 25 (번호 47) · 4단계: 조사한 글을 읽고 표의 학생 수와 백분율 완성하기
  T.push({
    id: 'w61320',
    name: '조사한 글을 읽고 백분율 표 완성하기',
    pages: [47],
    level: 4,
    gen(R) {
      const th = R.pick([
        { title: '좋아하는 애완동물', cat: '동물', items: ['강아지', '고양이', '햄스터', '기타'] },
        { title: '좋아하는 과일', cat: '과일', items: ['사과', '딸기', '포도', '기타'] },
        { title: '좋아하는 운동', cat: '운동', items: ['축구', '농구', '야구', '기타'] },
        { title: '가고 싶은 체험 장소', cat: '장소', items: ['놀이공원', '과학관', '박물관', '기타'] }
      ]);
      const who = R.pick(NAMES);
      const total = R.pick([120, 150, 180, 200, 240, 300]);
      const pcts = R.pick([
        [40, 30, 20, 10],
        [35, 30, 20, 15],
        [40, 25, 20, 15],
        [45, 25, 20, 10],
        [30, 35, 25, 10]
      ]);
      const counts = pcts.map(p => (total * p) / 100);

      // 표에 빈칸 4개: ㉠ 셋째 항목 수, ㉡ 합계, ㉢ 첫째 백분율, ㉣ 둘째 백분율
      const ansA = counts[2];
      const ansB = total;
      const ansC = pcts[0];
      const ansD = pcts[1];

      const textLine = `${who}${H.josa(who, '이') === '이' ? '이' : ''}네 학교 학생 $${total}$명이 ${th.title}${H.josa(th.title, '을를')} 조사하였더니 ${th.items[0]} $${counts[0]}$명, ${th.items[1]} $${counts[1]}$명, ${th.items[2]} $${counts[2]}$명, ${th.items[3]}는 $${counts[3]}$명이었습니다.`;

      const ans = `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC}$, ㉣ $${ansD}$`;
      const w1 = `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansD}$, ㉣ $${ansC}$`;
      const w2 = `㉠ $${counts[3]}$, ㉡ $${ansB}$, ㉢ $${ansC}$, ㉣ $${ansD}$`;
      const w3 = `㉠ $${ansA}$, ㉡ $${100}$, ㉢ $${ansC}$, ㉣ $${ansD}$`;
      const w4 = `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${counts[0]}$, ㉣ $${counts[1]}$`;
      const w5 = `㉠ $${ansA + 10}$, ㉡ $${ansB}$, ㉢ $${ansC - 5}$, ㉣ $${ansD + 5}$`;
      const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

      return {
        question: `다음 글을 읽고 표를 완성하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n[${textLine}]`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'table',
            headers: [th.cat, th.items[0], th.items[1], th.items[2], th.items[3], '합계'],
            rows: [
              ['학생 수(명)', counts[0], counts[1], '㉠', counts[3], '㉡'],
              ['백분율(%)', '㉢', '㉣', pcts[2], pcts[3], 100]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `글에서 ${th.items[2]}는 ㉠ $${ansA}$명, 합계는 ㉡ $${ansB}$명이고, 백분율은 ㉢ $\\frac{${counts[0]}}{${total}}\\times 100=${ansC}(\\%)$, ㉣ $\\frac{${counts[1]}}{${total}}\\times 100=${ansD}(\\%)$이다.`
      };
    }
  });

  // 묶음 26 (번호 48, 49) · 3단계: 백분율 표를 보고 원그래프의 빈칸 채우기
  T.push({
    id: 'w61321',
    name: '백분율 표를 보고 원그래프 완성하기',
    pages: [48, 49],
    level: 3,
    gen(R) {
      const th = R.pick(THEMES.filter(x => x.items.length >= 4));
      const picked = R.sample(th.items, 3).concat(['기타']);
      const pcts = R.pick([
        [35, 30, 25, 10],
        [30, 25, 25, 20],
        [40, 25, 20, 15],
        [35, 25, 25, 15],
        [45, 25, 20, 10],
        [30, 35, 20, 15]
      ]);

      const pieSegs = [
        { name: picked[0], pct: pcts[0] },
        { name: picked[1], pct: pcts[1], blankPct: '㉠' },
        { name: picked[2], pct: pcts[2], blankPct: '㉡' },
        { name: picked[3], pct: pcts[3], blankPct: '㉢', callout: true }
      ];

      const ans = `㉠ $${pcts[1]}$, ㉡ $${pcts[2]}$, ㉢ $${pcts[3]}$`;
      const w1 = `㉠ $${pcts[2]}$, ㉡ $${pcts[1]}$, ㉢ $${pcts[3]}$`;
      const w2 = `㉠ $${pcts[1]}$, ㉡ $${pcts[3]}$, ㉢ $${pcts[2]}$`;
      const w3 = `㉠ $${pcts[0]}$, ㉡ $${pcts[1]}$, ㉢ $${pcts[2]}$`;
      const w4 = `㉠ $${pcts[1] + 5}$, ㉡ $${pcts[2] - 5}$, ㉢ $${pcts[3]}$`;
      const w5 = `㉠ $${pcts[3]}$, ㉡ $${pcts[2]}$, ㉢ $${pcts[1]}$`;
      const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);

      return {
        question: `백분율로 나타낸 표를 보고 원그래프의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphComboE207H',
          input: {
            order: ['table', 'pie'],
            table: {
              title: th.title,
              headers: [th.cat, picked[0], picked[1], picked[2], picked[3], '합계'],
              rows: [['백분율(%)', pcts[0], pcts[1], pcts[2], pcts[3], 100]]
            },
            pie: { title: th.title, ticks: '5', segments: pieSegs }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `표에서 ${picked[1]}은 $${pcts[1]}\\%$, ${picked[2]}은 $${pcts[2]}\\%$, ${picked[3]}는 $${pcts[3]}\\%$이므로 ㉠ $${pcts[1]}$, ㉡ $${pcts[2]}$, ㉢ $${pcts[3]}$이다.`
      };
    }
  });

  // 묶음 27 (번호 50, 51) · 3단계: 원그래프를 보고 설명으로 틀린 것 찾기
  T.push({
    id: 'w61322',
    name: '원그래프를 보고 잘못된 설명 찾기',
    pages: [50, 51],
    level: 3,
    gen(R) {
      const th = R.pick(THEMES.filter(x => x.items.length >= 5));
      const picked = R.sample(th.items.filter(x => x !== '기타'), 4);
      const items = picked.concat(['기타']);
      // 배수 관계가 있는 5개 백분율: [35, 30, 20, 10, 5] 또는 [30, 25, 25, 15, 5] 또는 [40, 25, 20, 10, 5]
      const configs = [
        { pcts: [35, 30, 20, 10, 5], multA: 1, multB: 3, multVal: 3, wrongMultA: 3, wrongMultB: 2, wrongVal: 2 },
        { pcts: [40, 25, 20, 10, 5], multA: 0, multB: 2, multVal: 2, wrongMultA: 3, wrongMultB: 2, wrongVal: 2 },
        { pcts: [30, 25, 20, 15, 10], multA: 0, multB: 3, multVal: 2, wrongMultA: 2, wrongMultB: 1, wrongVal: 2 },
        { pcts: [36, 28, 20, 12, 4], multA: 0, multB: 3, multVal: 3, wrongMultA: 3, wrongMultB: 1, wrongVal: 2 }
      ];
      const cfg = R.pick(configs);
      const pcts = cfg.pcts;

      const right1 = `가장 비율이 높은 ${th.cat}${H.josa(th.cat, '은는')} ${items[0]}입니다.`;
      const right2 = `${items[2]}${H.josa(items[2], '은는')} 전체의 $${pcts[2]}\\%$입니다.`;
      const right3 = `${items[cfg.multA]}의 비율은 ${items[cfg.multB]}의 비율의 $${cfg.multVal}$배입니다.`;
      const right4 = `${items[1]} 또는 ${items[2]}의 비율은 전체의 $${pcts[1] + pcts[2]}\\%$입니다.`;
      const right5 = `기타를 제외하고 비율이 가장 낮은 ${th.cat}${H.josa(th.cat, '은는')} ${items[3]}입니다.`;

      const wrongChoice = R.pick([
        `${items[cfg.wrongMultA]}의 비율은 ${items[cfg.wrongMultB]}의 비율의 $${cfg.wrongVal}$배입니다.`,
        `${items[1]} 또는 ${items[2]}의 비율은 전체의 $${pcts[1] + pcts[2] - 10}\\%$입니다.`,
        `가장 비율이 높은 ${th.cat}${H.josa(th.cat, '은는')} ${items[1]}입니다.`
      ]);

      const ch = H.choices(R, wrongChoice, [right1, right2, right3, right4, right5]);
      const segments = items.map((name, i) => ({
        name,
        pct: pcts[i],
        callout: pcts[i] <= 15
      }));

      return {
        question: `${th.title}${H.josa(th.title, '을를')} 조사하여 나타낸 원그래프입니다. 원그래프를 보고 알 수 있는 내용으로 틀린 것을 고르세요.`,
        figure: {
          tool: 'drawPieGraphE207H',
          input: { title: th.title, ticks: '5', segments }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `원그래프에서 각 항목의 비율은 ${items.map((n, i) => `${n} $${pcts[i]}\\%$`).join(', ')}이므로 '${wrongChoice}'는 틀린 설명이다.`
      };
    }
  });

  return {
    unit: 'w613',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const q = t.gen(H.rng(seed));
      // 도구 입력에서 값이 없는(undefined) 키는 지운다
      const clean = o => { if (Array.isArray(o)) o.forEach(clean); else if (o && typeof o === 'object') for (const k of Object.keys(o)) { if (o[k] === undefined) delete o[k]; else clean(o[k]); } };
      if (q.figure && q.figure.input) clean(q.figure.input);
      // 도구 표 첫 칸이 좁아 글이 잘림: 첫 칸 단위 괄호 줄이기
      const shortRow = tb => { if (tb && Array.isArray(tb.rows)) tb.rows.forEach(r => { if (typeof r[0] === 'string') r[0] = r[0].replace(/\((명|그루|번|표|개|송이|권|마리|%)\)$/, '').trim(); }); };
      const fi = q.figure && q.figure.input;
      if (fi) { if (fi.mode === 'table') shortRow(fi); if (fi.table) shortRow(fi.table); }
      return H.norm(q);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w613',e)}}
