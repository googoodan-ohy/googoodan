// ---- w413
if(!CALLS['w413']){CALLS['w413']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1) - 3단계
  T.push({
    id: 'w41301',
    name: '표를 보고 막대그래프 칸 수 구하기 (3개 항목)',
    pages: [1],
    level: 3,
    gen(R) {
      const themes = [
        { title: '배우고 있는 악기별 학생 수', catLabel: '악기', valLabel: '학생 수', unit: '(명)', uName: '명', items: ['피아노', '단소', '첼로', '장구', '가야금'] },
        { title: '좋아하는 과일별 학생 수', catLabel: '과일', valLabel: '학생 수', unit: '(명)', uName: '명', items: ['사과', '배', '포도', '딸기', '수박'] },
        { title: '기르고 싶은 동물별 학생 수', catLabel: '동물', valLabel: '학생 수', unit: '(명)', uName: '명', items: ['강아지', '고양이', '토끼', '햄스터', '거북이'] },
        { title: '좋아하는 운동별 학생 수', catLabel: '운동', valLabel: '학생 수', unit: '(명)', uName: '명', items: ['축구', '농구', '야구', '태권도', '수영'] },
        { title: '좋아하는 계절별 학생 수', catLabel: '계절', valLabel: '학생 수', unit: '(명)', uName: '명', items: ['봄', '여름', '가을', '겨울'] }
      ];
      const th = R.pick(themes);
      const cats = R.sample(th.items, 4);
      const vals = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const sum = vals[0] + vals[1] + vals[2] + vals[3];
      const color = R.pick(['초록', '노랑', '파랑', '분홍', '보라']);

      const correct = `${vals[0]}칸, ${vals[1]}칸, ${vals[2]}칸`;
      const wrongs = [
        `${vals[1]}칸, ${vals[0]}칸, ${vals[2]}칸`,
        `${vals[0]}칸, ${vals[2]}칸, ${vals[1]}칸`,
        `${vals[0]}칸, ${vals[1]}칸, ${vals[3]}칸`,
        `${vals[3]}칸, ${vals[1]}칸, ${vals[2]}칸`,
        `${vals[0] + 1}칸, ${vals[1]}칸, ${vals[2]}칸`,
        `${vals[0]}칸, ${vals[1] + 1}칸, ${vals[2] - 1}칸`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `표를 보고 아래의 막대그래프로 나타내려고 합니다. ${cats[0]}, ${cats[1]}, ${cats[2]}${H.josa(cats[2], '을를')} 선택한 학생은 각각 세로 눈금 몇 칸을 칠하면 되는지 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableGraphE125H',
          input: {
            title: th.title,
            headers: [th.catLabel, ...cats, '합계'],
            rows: [[`${th.valLabel}${th.unit}`, ...vals, sum]],
            rowHeader: true,
            graph: {
              title: th.title,
              dir: 'v',
              catLabel: th.catLabel,
              valLabel: th.valLabel,
              unit: th.unit,
              categories: cats,
              values: [0, 0, 0, vals[3]],
              maxVal: 10,
              step: 1,
              majorStep: 5,
              color: color
            }
          }
        },
        choices,
        answer,
        solution: `세로 눈금 한 칸이 $1$${th.uName}${H.josa(th.uName, '을를')} 나타내므로 ${cats[0]}${H.josa(cats[0], '은는')} $${vals[0]}$칸, ${cats[1]}${H.josa(cats[1], '은는')} $${vals[1]}$칸, ${cats[2]}${H.josa(cats[2], '은는')} $${vals[2]}$칸을 칠한다.`
      };
    }
  });

  // 묶음 2 (번호 2, 3) - 3단계
  T.push({
    id: 'w41302',
    name: '막대그래프의 가로와 세로에 나타낼 것 찾기',
    pages: [2, 3],
    level: 3,
    gen(R) {
      const themes = [
        { title: '취미별 학생 수', cat: '취미', val: '학생 수', unit: '(명)', items: ['독서', '운동', '음악', '미술'], wrong: ['취미 종류', '학년', '반', '날짜'] },
        { title: '받고 싶어 하는 선물별 학생 수', cat: '선물', val: '학생 수', unit: '(명)', items: ['게임기', '인형', '컴퓨터', '책'], wrong: ['선물 가격', '선물 모양', '생일 날짜', '가게 이름'] },
        { title: '식물원에 있는 꽃의 수', cat: '꽃', val: '꽃 수', unit: '(송이)', items: ['장미', '튤립', '백합', '해바라기'], wrong: ['꽃의 색깔', '식물원 넓이', '관람객 수', '계절'] },
        { title: '과수원에 있는 나무 수', cat: '나무', val: '나무 수', unit: '(그루)', items: ['사과나무', '감나무', '배나무', '복숭아나무'], wrong: ['과일 무게', '과수원 이름', '나무 높이', '수확한 달'] },
        { title: '마을별 사과 생산량', cat: '마을', val: '생산량', unit: '(상자)', items: ['가 마을', '나 마을', '다 마을', '라 마을'], wrong: ['사과 크기', '나무 수', '농부 수', '트럭 수'] },
        { title: '좋아하는 계절별 학생 수', cat: '계절', val: '학생 수', unit: '(명)', items: ['봄', '여름', '가을', '겨울'], wrong: ['기온', '강수량', '달력', '요일'] }
      ];
      const th = R.pick(themes);
      const vals = [R.int(4, 12), R.int(4, 12), R.int(4, 12), R.int(4, 12)];
      const sum = vals[0] + vals[1] + vals[2] + vals[3];
      const askDir = R.pick(['세로', '가로']);
      const askWhat = R.pick(['val', 'cat']);

      const givenDir = askDir === '세로' ? '가로' : '세로';
      const givenText = askWhat === 'val' ? th.cat : th.val;
      const correct = askWhat === 'val' ? th.val : th.cat;
      const otherMain = askWhat === 'val' ? th.cat : th.val;

      const wrongs = [otherMain, ...th.wrong];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `조사하여 나타낸 표를 보고 막대그래프를 그리려고 합니다. 막대그래프의 ${givenDir}에 ${givenText}${H.josa(givenText, '을를')} 나타내면 ${askDir}에는 무엇을 나타내야 하는지 고르세요.`,
        figure: {
          tool: 'drawTableE126H',
          input: {
            mode: 'table',
              title: th.title,
              headers: [th.cat, ...th.items, '합계'],
              rows: [[`${th.val}${th.unit}`, ...vals, sum]]
          }
        },
        choices,
        answer,
        solution: `막대그래프의 ${givenDir}에 ${givenText}${H.josa(givenText, '을를')} 나타내면 ${askDir}에는 ${correct}${H.josa(correct, '을를')} 나타내야 한다.`
      };
    }
  });

  // 묶음 3 (번호 4, 5, 6) - 3단계
  T.push({
    id: 'w41303',
    name: '눈금 한 칸의 크기를 알고 막대 칸 수 구하기',
    pages: [4, 5, 6],
    level: 3,
    gen(R) {
      const themes = [
        { title: '좋아하는 책별 학생 수', cat: '책', val: '학생 수', unit: '(명)', uName: '명', items: ['만화', '소설', '동화', '위인전'] },
        { title: '종류별 나무 수', cat: '나무', val: '나무 수', unit: '(그루)', uName: '그루', items: ['사과나무', '감나무', '배나무', '복숭아나무'] },
        { title: '좋아하는 꽃별 학생 수', cat: '꽃', val: '학생 수', unit: '(명)', uName: '명', items: ['장미', '튤립', '백합', '해바라기'] },
        { title: '팔린 빵의 수', cat: '빵', val: '빵 수', unit: '(개)', uName: '개', items: ['식빵', '단팥빵', '소보로빵', '크림빵'] },
        { title: '수확한 채소 수', cat: '채소', val: '채소 수', unit: '(개)', uName: '개', items: ['당근', '오이', '호박', '가지'] }
      ];
      const th = R.pick(themes);
      const step = R.pick([2, 5]);
      const mults = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const vals = mults.map(m => m * step);
      const sum = vals.reduce((a, b) => a + b, 0);
      const targetIdx = R.int(0, 2);
      const targetItem = th.items[targetIdx];
      const answer = mults[targetIdx];
      const color = R.pick(['보라', '초록', '노랑', '파랑', '분홍']);

      return {
        question: `조사하여 나타낸 표를 막대그래프로 나타낼 때, 세로 눈금 한 칸이 $${step}$${th.uName}${H.josa(th.uName, '을를')} 나타낸다면 ${targetItem}${H.josa(targetItem, '은는')} 세로 눈금 몇 칸으로 나타내야 하는지 구하세요.`,
        figure: {
          tool: 'drawTableGraphE125H',
          input: {
            title: th.title,
            headers: [th.cat, ...th.items, '합계'],
            rows: [[`${th.val}${th.unit}`, ...vals, sum]],
            rowHeader: true,
            graph: {
              title: th.title,
              dir: 'v',
              catLabel: th.cat,
              valLabel: th.val,
              unit: th.unit,
              categories: th.items,
              values: [0, 0, 0, vals[3]],
              maxVal: step * 10,
              step: step,
              majorStep: step * 5,
              color: color
            }
          }
        },
        answer,
        solution: `세로 눈금 한 칸이 $${step}$${th.uName}${H.josa(th.uName, '을를')} 나타내고 ${targetItem}의 수는 $${vals[targetIdx]}$${th.uName}이므로 $${vals[targetIdx]} \\div ${step} = ${answer}$(칸)으로 나타내야 한다.`
      };
    }
  });

  // 묶음 4 (번호 7) - 4단계
  T.push({
    id: 'w41304',
    name: '표의 빈칸이나 항목의 막대 눈금 칸 수 구하기',
    pages: [7],
    level: 4,
    gen(R) {
      const themes = [
        { title: '좋아하는 운동별 학생 수', cat: '운동', val: '학생 수', unit: '(명)', uName: '명', items: ['축구', '탁구', '수영', '배드민턴'] },
        { title: '좋아하는 과목별 학생 수', cat: '과목', val: '학생 수', unit: '(명)', uName: '명', items: ['국어', '수학', '사회', '과학'] },
        { title: '좋아하는 민속놀이별 학생 수', cat: '민속놀이', val: '학생 수', unit: '(명)', uName: '명', items: ['윷놀이', '연날리기', '제기차기', '팽이치기'] },
        { title: '체험 학습 장소별 학생 수', cat: '장소', val: '학생 수', unit: '(명)', uName: '명', items: ['박물관', '미술관', '과학관', '수목원'] }
      ];
      const th = R.pick(themes);
      const step = R.pick([2, 5]);
      const mults = R.sample([3, 4, 5, 6, 7, 8, 9], 4);
      const vals = mults.map(m => m * step);
      const sum = vals.reduce((a, b) => a + b, 0);
      const blankIdx = 3;
      const askBlank = R.pick([true, false]);
      const askIdx = askBlank ? blankIdx : R.int(0, 2);
      const askItem = th.items[askIdx];
      const answer = mults[askIdx];

      const rowVals = vals.map((v, i) => (i === blankIdx ? '' : v));

      return {
        question: `학생들이 좋아하는 ${th.cat}${H.josa(th.cat, '을를')} 조사하여 나타낸 표입니다. 표를 보고 막대그래프로 나타내려고 할 때, 세로 눈금 한 칸이 학생 $${step}$명을 나타낸다면 ${askItem}${H.josa(askItem, '을를')} 좋아하는 학생 수는 몇 칸으로 나타내야 하는지 구하세요.`,
        figure: {
          tool: 'drawTableE126H',
          input: {
            mode: 'table',
              title: th.title,
              headers: [th.cat, ...th.items, '합계'],
              rows: [[`${th.val}${th.unit}`, ...rowVals, sum]]
          }
        },
        answer,
        solution: askBlank
          ? `${askItem}${H.josa(askItem, '을를')} 좋아하는 학생 수는 $${sum} - (${vals[0]} + ${vals[1]} + ${vals[2]}) = ${vals[3]}$(명)이다. 세로 눈금 한 칸이 $${step}$명을 나타내므로 $${vals[3]} \\div ${step} = ${answer}$(칸)이다.`
          : `${askItem}${H.josa(askItem, '을를')} 좋아하는 학생 수는 $${vals[askIdx]}$명이고 세로 눈금 한 칸이 $${step}$명을 나타내므로 $${vals[askIdx]} \\div ${step} = ${answer}$(칸)이다.`
      };
    }
  });

  // 묶음 5 (번호 8) - 3단계
  T.push({
    id: 'w41305',
    name: '막대그래프에서 눈금 한 칸의 크기 구하기',
    pages: [8],
    level: 3,
    gen(R) {
      const themes = [
        { title: '좋아하는 꽃별 학생 수', cat: '꽃', val: '학생 수', unit: '(명)', uName: '명', items: ['장미', '백합', '무궁화', '튤립'] },
        { title: '좋아하는 과일별 학생 수', cat: '과일', val: '학생 수', unit: '(명)', uName: '명', items: ['사과', '바나나', '포도', '오렌지'] },
        { title: '마을별 도서관 책 수', cat: '마을', val: '책 수', unit: '(권)', uName: '권', items: ['가 마을', '나 마을', '다 마을', '라 마을'] },
        { title: '요일별 방문객 수', cat: '요일', val: '방문객 수', unit: '(명)', uName: '명', items: ['월', '화', '수', '목'] }
      ];
      const th = R.pick(themes);
      const step = R.pick([1, 2, 5, 10]);
      const mults = R.sample([3, 4, 5, 6, 7, 8, 9], 4);
      const vals = mults.map(m => m * step);
      const sum = vals.reduce((a, b) => a + b, 0);
      const dir = R.pick(['h', 'v']);
      const axisName = dir === 'h' ? '가로' : '세로';
      const color = R.pick(['분홍', '파랑', '초록', '노랑', '보라']);

      return {
        question: `조사한 표를 막대그래프로 나타낸 것입니다. 막대그래프에서 ${axisName} 눈금 한 칸은 몇 ${th.uName}${H.josa(th.uName, '을를')} 나타내는지 구하세요.`,
        figure: {
          tool: 'drawTableGraphE125H',
          input: {
            title: th.title,
            headers: [th.cat, ...th.items, '합계'],
            rows: [[`${th.val}${th.unit}`, vals[0], vals[1], vals[2], '', sum]],
            rowHeader: true,
            graph: {
              title: th.title,
              dir: dir,
              catLabel: th.cat,
              valLabel: th.val,
              unit: th.unit,
              categories: th.items,
              values: vals,
              maxVal: step * 10,
              step: step,
              majorStep: step * 5,
              color: color
            }
          }
        },
        answer: step,
        solution: `눈금 $5$칸이 $${step * 5}$${th.uName}${H.josa(th.uName, '을를')} 나타내므로 ${axisName} 눈금 한 칸은 $${step * 5} \\div 5 = ${step}$(${th.uName})${H.josa(th.uName, '을를')} 나타낸다.`
      };
    }
  });

  // 묶음 6 (번호 9) - 4단계
  T.push({
    id: 'w41306',
    name: '표를 보고 각 항목의 세로 눈금 칸 수 차례로 구하기',
    pages: [9],
    level: 4,
    gen(R) {
      const themes = [
        { title: '좋아하는 계절별 학생 수', cat: '계절', val: '학생 수', unit: '(명)', uName: '명', items: ['봄', '여름', '가을', '겨울'] },
        { title: '좋아하는 색깔별 학생 수', cat: '색깔', val: '학생 수', unit: '(명)', uName: '명', items: ['빨강', '파랑', '노랑', '초록'] },
        { title: '종류별 동화책 수', cat: '종류', val: '책 수', unit: '(권)', uName: '권', items: ['전래', '창작', '명작', '과학'] },
        { title: '좋아하는 주스별 학생 수', cat: '주스', val: '학생 수', unit: '(명)', uName: '명', items: ['오렌지', '포도', '사과', '토마토'] }
      ];
      const th = R.pick(themes);
      const step = R.pick([2, 5]);
      const mults = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const vals = mults.map(m => m * step);
      const sum = vals.reduce((a, b) => a + b, 0);
      const color = R.pick(['초록', '노랑', '파랑', '보라']);

      const correct = `${mults[0]}칸, ${mults[1]}칸, ${mults[2]}칸, ${mults[3]}칸`;
      const wrongs = [
        `${mults[1]}칸, ${mults[0]}칸, ${mults[2]}칸, ${mults[3]}칸`,
        `${mults[0]}칸, ${mults[2]}칸, ${mults[1]}칸, ${mults[3]}칸`,
        `${mults[0]}칸, ${mults[1]}칸, ${mults[3]}칸, ${mults[2]}칸`,
        `${mults[0] + 1}칸, ${mults[1]}칸, ${mults[2]}칸, ${mults[3]}칸`,
        `${vals[0]}칸, ${vals[1]}칸, ${vals[2]}칸, ${vals[3]}칸`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `표를 보고 막대그래프로 나타낼 때, ${th.items[0]}, ${th.items[1]}, ${th.items[2]}, ${th.items[3]}의 막대는 각각 세로 눈금 몇 칸으로 나타내야 하는지 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableGraphE125H',
          input: {
            title: th.title,
            headers: [th.cat, ...th.items, '합계'],
            rows: [[`${th.val}${th.unit}`, ...vals, sum]],
            rowHeader: true,
            graph: {
              title: th.title,
              dir: 'v',
              catLabel: th.cat,
              valLabel: th.val,
              unit: th.unit,
              categories: th.items,
              values: [0, 0, 0, 0],
              maxVal: step * 10,
              step: step,
              majorStep: step * 5,
              color: color
            }
          }
        },
        choices,
        answer,
        solution: `세로 눈금 한 칸이 $${step}$${th.uName}${H.josa(th.uName, '을를')} 나타내므로 ${th.items[0]}${H.josa(th.items[0], '은는')} $${mults[0]}$칸, ${th.items[1]}${H.josa(th.items[1], '은는')} $${mults[1]}$칸, ${th.items[2]}${H.josa(th.items[2], '은는')} $${mults[2]}$칸, ${th.items[3]}${H.josa(th.items[3], '은는')} $${mults[3]}$칸이다.`
      };
    }
  });

  // 묶음 7 (번호 10) - 2단계
  T.push({
    id: 'w41307',
    name: '큰 눈금 단위에서 각 막대의 눈금 칸 수 구하기',
    pages: [10],
    level: 2,
    gen(R) {
      const names = ['지우', '민준', '서연', '도윤', '하은', '시우'];
      const name = R.pick(names);
      const cats = ['아버지', '어머니', name, '동생'];
      const step = 5;
      const m0 = R.int(13, 15);
      const m1 = R.int(10, 12);
      const m2 = R.int(6, 8);
      const m3 = R.int(3, 5);
      const mults = [m0, m1, m2, m3];
      const vals = mults.map(m => m * step);
      const home = H.josa(name, '이가') === '이' ? `${name}이` : name;
      const color = R.pick(['노랑', '초록', '파랑', '분홍']);

      const correct = `${mults[0]}칸, ${mults[1]}칸, ${mults[2]}칸, ${mults[3]}칸`;
      const wrongs = [
        `${mults[0] - 1}칸, ${mults[1]}칸, ${mults[2]}칸, ${mults[3]}칸`,
        `${mults[0]}칸, ${mults[1] + 1}칸, ${mults[2]}칸, ${mults[3]}칸`,
        `${mults[0]}칸, ${mults[1]}칸, ${mults[2] + 1}칸, ${mults[3]}칸`,
        `${mults[1]}칸, ${mults[0]}칸, ${mults[2]}칸, ${mults[3]}칸`,
        `${mults[0]}칸, ${mults[1]}칸, ${mults[3]}칸, ${mults[2]}칸`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `표를 보고 막대그래프로 나타낼 때, 왼쪽부터 각각 세로 눈금 몇 칸으로 나타내야 하는지 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableGraphE125H',
          input: {
            title: `${home}네 가족의 몸무게`,
            headers: ['가족', ...cats],
            rows: [['몸무게(kg)', ...vals]],
            rowHeader: true,
            graph: {
              title: `${home}네 가족의 몸무게`,
              dir: 'v',
              catLabel: '가족',
              valLabel: '몸무게',
              unit: '(kg)',
              categories: cats,
              values: [0, vals[1], 0, 0],
              maxVal: 75,
              step: 5,
              majorStep: 25,
              color: color
            }
          }
        },
        choices,
        answer,
        solution: `세로 눈금 $5$칸이 $25\\text{ kg}$을 나타내므로 눈금 한 칸은 $5\\text{ kg}$이다. 따라서 왼쪽부터 차례로 $${mults[0]}$칸, $${mults[1]}$칸, $${mults[2]}$칸, $${mults[3]}$칸이다.`
      };
    }
  });

  // 묶음 8 (번호 11, 12) - 2단계
  T.push({
    id: 'w41308',
    name: '막대그래프를 보고 특정 항목의 값 읽기',
    pages: [11, 12],
    level: 2,
    gen(R) {
      const themes = [
        { title: '좋아하는 과일별 학생 수', cat: '과일', val: '학생 수', unit: '(명)', uName: '명', items: ['사과', '배', '포도', '딸기'], qTpl: (it) => `${it}${H.josa(it, '을를')} 좋아하는 학생은 몇 명인지 구하세요.` },
        { title: '반장 선거 후보별 득표수', cat: '후보', val: '득표수', unit: '(표)', uName: '표', items: ['우성', '지민', '현우', '수아'], qTpl: (it) => `${it}${H.josa(it, '이가') === '이' ? '이가' : '가'} 얻은 득표수는 몇 표인지 구하세요.` },
        { title: '좋아하는 간식별 학생 수', cat: '간식', val: '학생 수', unit: '(명)', uName: '명', items: ['떡볶이', '김밥', '라면', '빵'], qTpl: (it) => `${it}${H.josa(it, '을를')} 좋아하는 학생은 몇 명인지 구하세요.` },
        { title: '모둠별 칭찬 스티커 수', cat: '모둠', val: '스티커 수', unit: '(개)', uName: '개', items: ['1모둠', '2모둠', '3모둠', '4모둠'], qTpl: (it) => `${it}이 받은 칭찬 스티커는 몇 개인지 구하세요.` }
      ];
      const th = R.pick(themes);
      const step = R.pick([1, 2]);
      const mults = R.sample([3, 4, 5, 6, 7, 8, 9], 4);
      const vals = mults.map(m => m * step);
      const targetIdx = R.int(0, 3);
      const targetItem = th.items[targetIdx];
      const answer = vals[targetIdx];
      const dir = R.pick(['v', 'h']);
      const color = R.pick(['초록', '파랑', '노랑', '분홍', '보라']);

      return {
        question: `조사하여 나타낸 막대그래프입니다. ${th.qTpl(targetItem)}`,
        figure: {
          tool: 'drawBarGraphE125H',
          input: {
            title: th.title,
            dir: dir,
            catLabel: th.cat,
            valLabel: th.val,
            unit: th.unit,
            categories: th.items,
            values: vals,
            maxVal: step * 10,
            step: step,
            majorStep: step * 5,
            color: color
          }
        },
        answer,
        solution: `눈금 한 칸은 $${step}$${th.uName}${H.josa(th.uName, '을를')} 나타내고 ${targetItem}의 막대는 $${mults[targetIdx]}$칸이므로 $${answer}$${th.uName}이다.`
      };
    }
  });

  // 묶음 9 (번호 13) - 2단계
  T.push({
    id: 'w41309',
    name: '막대그래프를 보고 수가 많은 것부터 차례로 찾기 (세로 막대)',
    pages: [13],
    level: 2,
    gen(R) {
      const themes = [
        { title: '농장에서 기르는 가축 수', cat: '가축', val: '가축 수', unit: '(마리)', items: ['닭', '염소', '소', '돼지', '오리'], qText: '기르고 있는 가축 수가 많은 것부터 차례로 바르게 나열한 것을 고르세요.' },
        { title: '과수원에 있는 과일나무 수', cat: '과일나무', val: '나무 수', unit: '(그루)', items: ['사과', '배', '감', '복숭아', '자두'], qText: '과수원에 있는 나무 수가 많은 것부터 차례로 바르게 나열한 것을 고르세요.' },
        { title: '도서관에 있는 종류별 책 수', cat: '종류', val: '책 수', unit: '(권)', items: ['동화책', '위인전', '과학책', '역사책', '시집'], qText: '도서관에 있는 책 수가 많은 것부터 차례로 바르게 나열한 것을 고르세요.' },
        { title: '문구점에서 팔린 학용품 수', cat: '학용품', val: '학용품 수', unit: '(개)', items: ['연필', '지우개', '공책', '자', '풀'], qText: '팔린 학용품 수가 많은 것부터 차례로 바르게 나열한 것을 고르세요.' }
      ];
      const th = R.pick(themes);
      const cats = R.shuffle(th.items);
      const step = R.pick([1, 2, 5]);
      const mults = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 5);
      const vals = mults.map(m => m * step);

      const pairs = cats.map((c, i) => ({ c, v: vals[i] }));
      const sortedDesc = pairs.slice().sort((a, b) => b.v - a.v).map(p => p.c);
      const sortedAsc = sortedDesc.slice().reverse();

      const correct = sortedDesc.join(', ');
      const wrongs = [
        sortedAsc.join(', '),
        [sortedDesc[1], sortedDesc[0], sortedDesc[2], sortedDesc[3], sortedDesc[4]].join(', '),
        [sortedDesc[0], sortedDesc[2], sortedDesc[1], sortedDesc[3], sortedDesc[4]].join(', '),
        [sortedDesc[0], sortedDesc[1], sortedDesc[2], sortedDesc[4], sortedDesc[3]].join(', '),
        [sortedDesc[0], sortedDesc[1], sortedDesc[3], sortedDesc[2], sortedDesc[4]].join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `조사하여 나타낸 막대그래프입니다. ${th.qText}`,
        figure: {
          tool: 'drawBarGraphE125H',
          input: {
            title: th.title,
            dir: 'v',
            catLabel: th.cat,
            valLabel: th.val,
            unit: th.unit,
            categories: cats,
            values: vals,
            maxVal: step * 10,
            step: step,
            majorStep: step * 5,
            color: R.pick(['노랑', '초록', '파랑', '분홍'])
          }
        },
        choices,
        answer,
        solution: `막대의 길이가 긴 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 10 (번호 14) - 3단계
  T.push({
    id: 'w41310',
    name: '가로 막대그래프를 보고 수가 많은 것부터 차례로 찾기',
    pages: [14],
    level: 3,
    gen(R) {
      const themes = [
        { title: '가고 싶어 하는 장소별 학생 수', cat: '장소', val: '학생 수', unit: '(명)', items: ['공연장', '미술관', '고궁', '박물관'], qText: '가고 싶어 하는 학생 수가 많은 장소부터 차례로 바르게 나열한 것을 고르세요.' },
        { title: '좋아하는 방과 후 수업별 학생 수', cat: '수업', val: '학생 수', unit: '(명)', items: ['바둑', '로봇', '요리', '방송댄스'], qText: '좋아하는 학생 수가 많은 수업부터 차례로 바르게 나열한 것을 고르세요.' },
        { title: '주말에 하고 싶은 일별 학생 수', cat: '하고 싶은 일', val: '학생 수', unit: '(명)', items: ['캠핑', '영화 관람', '놀이공원', '운동'], qText: '하고 싶어 하는 학생 수가 많은 것부터 차례로 바르게 나열한 것을 고르세요.' },
        { title: '좋아하는 전통 음식별 학생 수', cat: '음식', val: '학생 수', unit: '(명)', items: ['비빔밥', '불고기', '잡채', '갈비찜'], qText: '좋아하는 학생 수가 많은 음식부터 차례로 바르게 나열한 것을 고르세요.' }
      ];
      const th = R.pick(themes);
      const cats = R.shuffle(th.items);
      const step = R.pick([1, 2]);
      const mults = R.sample([3, 5, 7, 8, 9, 11], 4);
      const vals = mults.map(m => m * step);

      const pairs = cats.map((c, i) => ({ c, v: vals[i] }));
      const sortedDesc = pairs.slice().sort((a, b) => b.v - a.v).map(p => p.c);
      const sortedAsc = sortedDesc.slice().reverse();

      const correct = sortedDesc.join(', ');
      const wrongs = [
        sortedAsc.join(', '),
        [sortedDesc[1], sortedDesc[0], sortedDesc[2], sortedDesc[3]].join(', '),
        [sortedDesc[0], sortedDesc[2], sortedDesc[1], sortedDesc[3]].join(', '),
        [sortedDesc[0], sortedDesc[1], sortedDesc[3], sortedDesc[2]].join(', '),
        [sortedDesc[0], sortedDesc[3], sortedDesc[2], sortedDesc[1]].join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `반 학생들이 조사하여 나타낸 막대그래프입니다. ${th.qText}`,
        figure: {
          tool: 'drawBarGraphE125H',
          input: {
            title: th.title,
            dir: 'h',
            catLabel: th.cat,
            valLabel: th.val,
            unit: th.unit,
            categories: cats,
            values: vals,
            maxVal: step * 12,
            step: step,
            majorStep: step * 5,
            color: R.pick(['초록', '파랑', '노랑', '보라'])
          }
        },
        choices,
        answer,
        solution: `가로 막대의 길이가 긴 것부터 차례로 찾으면 ${correct}이다.`
      };
    }
  });

  // 묶음 11 (번호 15, 16) - 4단계
  T.push({
    id: 'w41311',
    name: '막대그래프에서 몇 배가 되는 항목 찾기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const themes = [
        { title: '반별 안경을 쓴 학생 수', cat: '반', val: '학생 수', unit: '(명)', items: ['1반', '2반', '3반', '4반', '5반'], qTpl: (base, k) => `안경을 쓴 학생 수가 ${base} 학생 수의 $${k}$배인 반은 어느 반인지 고르세요.` },
        { title: '좋아하는 채소별 학생 수', cat: '채소', val: '학생 수', unit: '(명)', items: ['당근', '가지', '오이', '양배추', '피망'], qTpl: (base, k) => `${base}${H.josa(base, '을를')} 좋아하는 학생 수의 $${k}$배가 되는 채소는 무엇인지 고르세요.` },
        { title: '마을별 사과 수확량', cat: '마을', val: '수확량', unit: '(상자)', items: ['가 마을', '나 마을', '다 마을', '라 마을', '마 마을'], qTpl: (base, k) => `사과 수확량이 ${base}의 $${k}$배인 마을은 어디인지 고르세요.` },
        { title: '모둠별 읽은 책 수', cat: '모둠', val: '책 수', unit: '(권)', items: ['1모둠', '2모둠', '3모둠', '4모둠', '5모둠'], qTpl: (base, k) => `읽은 책 수가 ${base}의 $${k}$배인 모둠은 어느 모둠인지 고르세요.` }
      ];
      const th = R.pick(themes);
      const k = R.pick([2, 3]);
      const baseMult = k === 2 ? R.pick([2, 3, 4]) : R.pick([2, 3]);
      const targetMult = baseMult * k;

      const otherPool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== baseMult && x !== targetMult && x !== baseMult * 2 && x !== baseMult * 3);
      const otherMults = R.sample(otherPool, 3);
      const allMults = [baseMult, targetMult, ...otherMults];

      const idxOrder = R.shuffle([0, 1, 2, 3, 4]);
      const mults = idxOrder.map(i => allMults[i]);
      const baseIdx = idxOrder.indexOf(0);
      const targetIdx = idxOrder.indexOf(1);

      const step = R.pick([1, 2]);
      const vals = mults.map(m => m * step);
      const baseItem = th.items[baseIdx];
      const correct = th.items[targetIdx];
      const wrongs = th.items.filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `조사하여 나타낸 막대그래프입니다. ${th.qTpl(baseItem, k)}`,
        figure: {
          tool: 'drawBarGraphE125H',
          input: {
            title: th.title,
            dir: 'v',
            catLabel: th.cat,
            valLabel: th.val,
            unit: th.unit,
            categories: th.items,
            values: vals,
            maxVal: step * 11,
            step: step,
            majorStep: step * 5,
            color: R.pick(['초록', '파랑', '보라', '노랑'])
          }
        },
        choices,
        answer,
        solution: `${baseItem}의 수는 $${vals[baseIdx]}$이고, 그 수의 $${k}$배는 $${vals[baseIdx]} \\times ${k} = ${vals[targetIdx]}$이므로 ${correct}이다.`
      };
    }
  });

  // 묶음 12 (번호 17) - 4단계
  T.push({
    id: 'w41312',
    name: '막대그래프에서 알 수 있는 사실이 아닌 것 찾기',
    pages: [17],
    level: 4,
    gen(R) {
      const themes = [
        { title: '좋아하는 운동별 학생 수', cat: '운동', val: '학생 수', unit: '(명)', items: ['축구', '탁구', '수영', '요가', '체조'] },
        { title: '좋아하는 과일별 학생 수', cat: '과일', val: '학생 수', unit: '(명)', items: ['사과', '포도', '딸기', '수박', '바나나'] },
        { title: '가고 싶은 체험 장소별 학생 수', cat: '장소', val: '학생 수', unit: '(명)', items: ['박물관', '과학관', '수족관', '미술관', '식물원'] }
      ];
      const th = R.pick(themes);
      const cats = R.shuffle(th.items);
      const step = R.pick([1, 2]);
      const sortedMults = [9, 7, 5, 4, 2];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const mults = order.map(i => sortedMults[i]);
      const vals = mults.map(m => m * step);

      const idxMax = order.indexOf(0);
      const idx2nd = order.indexOf(1);
      const idx3rd = order.indexOf(2);
      const idx4th = order.indexOf(3);
      const idxMin = order.indexOf(4);

      const sumAll = vals.reduce((a, b) => a + b, 0);
      const diffMax3rd = vals[idxMax] - vals[idx3rd];
      const wrongDiff = diffMax3rd + step;

      const t1 = `가장 적은 학생이 좋아하는 ${th.cat}${H.josa(th.cat, '은는')} ${cats[idxMin]}입니다.`;
      const t2 = `가장 많은 학생이 좋아하는 ${th.cat}${H.josa(th.cat, '은는')} ${cats[idxMax]}입니다.`;
      const t3 = `${cats[idx2nd]}보다 더 많은 학생이 좋아하는 ${th.cat}${H.josa(th.cat, '은는')} $1$개입니다.`;
      const t4 = `조사한 학생은 모두 $${sumAll}$명입니다.`;
      const t5 = `${cats[idx3rd]}${H.josa(cats[idx3rd], '을를')} 좋아하는 학생은 ${cats[idx4th]}${H.josa(cats[idx4th], '을를')} 좋아하는 학생보다 더 많습니다.`;

      const f1 = `${cats[idxMax]}${H.josa(cats[idxMax], '을를')} 좋아하는 학생은 ${cats[idx3rd]}${H.josa(cats[idx3rd], '을를')} 좋아하는 학생보다 $${wrongDiff}$명 더 많습니다.`;
      const f2 = `가장 많은 학생이 좋아하는 ${th.cat}${H.josa(th.cat, '은는')} ${cats[idx2nd]}입니다.`;
      const f3 = `${cats[idx3rd]}보다 더 많은 학생이 좋아하는 ${th.cat}${H.josa(th.cat, '은는')} $1$개입니다.`;

      const correctFalse = R.pick([f1, f2, f3]);
      const trues = [t1, t2, t3, t4, t5];
      const { choices, answer } = H.choices(R, correctFalse, trues);

      return {
        question: `조사하여 나타낸 막대그래프입니다. 이 막대그래프에서 알 수 있는 사실이 아닌 것을 고르세요.`,
        figure: {
          tool: 'drawBarGraphE125H',
          input: {
            title: th.title,
            dir: 'v',
            catLabel: th.cat,
            valLabel: th.val,
            unit: th.unit,
            categories: cats,
            values: vals,
            maxVal: step * 10,
            step: step,
            majorStep: step * 5,
            color: R.pick(['파랑', '초록', '보라', '노랑'])
          }
        },
        choices,
        answer,
        solution: `각 항목의 수를 읽으면 ${cats[idxMax]} $${vals[idxMax]}$명, ${cats[idx2nd]} $${vals[idx2nd]}$명, ${cats[idx3rd]} $${vals[idx3rd]}$명, ${cats[idx4th]} $${vals[idx4th]}$명, ${cats[idxMin]} $${vals[idxMin]}$명이다. 따라서 옳지 않은 설명은 ${answer}번이다.`
      };
    }
  });

  // 묶음 13 (번호 18, 19) - 4단계
  T.push({
    id: 'w41313',
    name: '조사한 자료를 세어 표의 빈칸 완성하기 (4단계)',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const themes = [
        { gridTitle: '학생들이 좋아하는 음식', tableTitle: '좋아하는 음식별 학생 수', cat: '음식', val: '학생 수(명)', items: ['피자', '떡볶이', '치킨', '자장면'] },
        { gridTitle: '학생들이 좋아하는 분식', tableTitle: '좋아하는 분식별 학생 수', cat: '분식', val: '학생 수(명)', items: ['김밥', '라면', '순대', '튀김'] },
        { gridTitle: '학생들이 좋아하는 과일', tableTitle: '좋아하는 과일별 학생 수', cat: '과일', val: '학생 수(명)', items: ['사과', '포도', '딸기', '바나나'] }
      ];
      const th = R.pick(themes);
      const counts = R.sample([2, 3, 4, 5, 6, 7], 4);
      const sum = counts.reduce((a, b) => a + b, 0);

      const pool = [];
      th.items.forEach((it, idx) => {
        for (let k = 0; k < counts[idx]; k++) pool.push(it);
      });
      const shuffledItems = R.shuffle(pool);

      const correct = `${counts[1]}, ${counts[2]}, ${counts[3]}`;
      const wrongs = [
        `${counts[1] + 1}, ${counts[2] - 1}, ${counts[3]}`,
        `${counts[1]}, ${counts[2] + 1}, ${counts[3] - 1}`,
        `${counts[2]}, ${counts[1]}, ${counts[3]}`,
        `${counts[1]}, ${counts[3]}, ${counts[2]}`,
        `${counts[1] - 1}, ${counts[2]}, ${counts[3] + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `조사한 자료를 보고 표로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableE126H',
          input: {
            mode: 'surveyAndTable',
              gridTitle: th.gridTitle,
              cols: 5,
              items: shuffledItems,
              tableTitle: th.tableTitle,
              headers: [th.cat, ...th.items, '합계'],
              rows: [[th.val, counts[0], '㉠', '㉡', '㉢', sum]]
          }
        },
        choices,
        answer,
        solution: `자료를 세어 보면 ${th.items[1]}${H.josa(th.items[1], '은는')} $${counts[1]}$명, ${th.items[2]}${H.josa(th.items[2], '은는')} $${counts[2]}$명, ${th.items[3]}${H.josa(th.items[3], '은는')} $${counts[3]}$명이다.`
      };
    }
  });

  // 묶음 14 (번호 20) - 3단계
  T.push({
    id: 'w41314',
    name: '표를 막대그래프로 나타낼 때 필요한 최소 눈금 값 구하기',
    pages: [20],
    level: 3,
    gen(R) {
      const themes = [
        { title: '좋아하는 음식별 학생 수', cat: '음식', val: '학생 수', unit: '(명)', uName: '명', items: ['피자', '치킨', '짜장면', '라면'] },
        { title: '좋아하는 운동별 학생 수', cat: '운동', val: '학생 수', unit: '(명)', uName: '명', items: ['축구', '농구', '야구', '배구'] },
        { title: '좋아하는 동물별 학생 수', cat: '동물', val: '학생 수', unit: '(명)', uName: '명', items: ['강아지', '고양이', '토끼', '판다'] },
        { title: '모둠별 모은 폐건전지 수', cat: '모둠', val: '건전지 수', unit: '(개)', uName: '개', items: ['1모둠', '2모둠', '3모둠', '4모둠'] }
      ];
      const th = R.pick(themes);
      const vals = R.sample([4, 5, 6, 7, 8, 9, 11, 12, 13, 14], 4);
      const sum = vals.reduce((a, b) => a + b, 0);
      const maxVal = Math.max(...vals);

      return {
        question: `아래의 표를 막대그래프로 나타낼 때, 세로에 ${th.val}${H.josa(th.val, '을를')} 나타낸다면 세로 눈금은 최소 몇 ${th.uName}까지 나타낼 수 있어야 하는지 구하세요.`,
        figure: {
          tool: 'drawTableE126H',
          input: {
            mode: 'table',
              title: th.title,
              headers: [th.cat, ...th.items, '합계'],
              rows: [[`${th.val}${th.unit}`, ...vals, sum]]
          }
        },
        answer: maxVal,
        solution: `가장 많은 수가 $${maxVal}$${th.uName}이므로 세로 눈금은 최소 $${maxVal}$${th.uName}까지 나타낼 수 있어야 한다.`
      };
    }
  });

  // 묶음 15 (번호 21) - 4단계
  T.push({
    id: 'w41315',
    name: '막대그래프에 대한 설명 중 옳은 것을 모두 고르기',
    pages: [21],
    level: 4,
    gen(R) {
      const themes = [
        { title: '좋아하는 음식별 학생 수', cat: '음식', val: '학생 수', unit: '(명)', items: ['불고기', '햄버거', '피자', '치킨', '떡볶이'] },
        { title: '좋아하는 간식별 학생 수', cat: '간식', val: '학생 수', unit: '(명)', items: ['붕어빵', '호떡', '타코야키', '핫도그', '만두'] },
        { title: '좋아하는 장난감별 학생 수', cat: '장난감', val: '학생 수', unit: '(명)', items: ['블록', '로봇', '인형', '보드게임', '퍼즐'] }
      ];
      const th = R.pick(themes);
      const cats = R.shuffle(th.items);
      const step = R.pick([1, 2]);
      const eqMult = R.pick([5, 6, 7]);
      const maxMult = eqMult + 2;
      const midMult = eqMult - 1;
      const minMult = R.pick([2, 3]);

      // cats[0]: eq, cats[1]: max, cats[2]: eq, cats[3]: mid, cats[4]: min
      const mults = [eqMult, maxMult, eqMult, midMult, minMult];
      const vals = mults.map(m => m * step);

      const gaTrue = R.pick([true, false]);
      const naTrue = !gaTrue;
      const daTrue = R.pick([true, false]);
      const raTrue = !daTrue;

      const lineGa = gaTrue
        ? `가. 가장 많은 학생들이 좋아하는 ${th.cat}${H.josa(th.cat, '은는')} ${cats[1]}입니다.`
        : `가. 가장 많은 학생들이 좋아하는 ${th.cat}${H.josa(th.cat, '은는')} ${cats[0]}입니다.`;
      const lineNa = naTrue
        ? `나. ${cats[2]}${H.josa(cats[2], '을를')} 좋아하는 학생이 ${cats[3]}${H.josa(cats[3], '을를')} 좋아하는 학생보다 많습니다.`
        : `나. ${cats[3]}${H.josa(cats[3], '을를')} 좋아하는 학생이 ${cats[2]}${H.josa(cats[2], '을를')} 좋아하는 학생보다 많습니다.`;
      const lineDa = daTrue
        ? `다. 가장 적은 학생이 좋아하는 ${th.cat}${H.josa(th.cat, '은는')} ${cats[4]}입니다.`
        : `다. 가장 적은 학생이 좋아하는 ${th.cat}${H.josa(th.cat, '은는')} ${cats[0]}입니다.`;
      const lineRa = raTrue
        ? `라. ${cats[0]}${H.josa(cats[0], '을를')} 좋아하는 학생 수와 ${cats[2]}${H.josa(cats[2], '을를')} 좋아하는 학생 수는 같습니다.`
        : `라. ${cats[1]}${H.josa(cats[1], '을를')} 좋아하는 학생 수와 ${cats[3]}${H.josa(cats[3], '을를')} 좋아하는 학생 수는 같습니다.`;

      const trueKeys = [];
      if (gaTrue) trueKeys.push('가');
      if (naTrue) trueKeys.push('나');
      if (daTrue) trueKeys.push('다');
      if (raTrue) trueKeys.push('라');

      const correct = trueKeys.join(', ');
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `반 학생들이 좋아하는 ${th.cat}${H.josa(th.cat, '을를')} 조사하여 나타낸 막대그래프입니다. 이 막대그래프에 대한 설명 중에서 옳은 것을 모두 찾아 기호를 바르게 짝 지은 것을 고르세요.\n${lineGa}\n${lineNa}\n${lineDa}\n${lineRa}`,
        figure: {
          tool: 'drawBarGraphE125H',
          input: {
            title: th.title,
            dir: 'v',
            catLabel: th.cat,
            valLabel: th.val,
            unit: th.unit,
            categories: cats,
            values: vals,
            maxVal: step * 10,
            step: step,
            majorStep: step * 5,
            color: R.pick(['초록', '노랑', '파랑', '분홍'])
          }
        },
        choices,
        answer,
        solution: `각 막대의 높이를 비교하면 가장 많은 것은 ${cats[1]}($${vals[1]}$명), 가장 적은 것은 ${cats[4]}($${vals[4]}$명)이고, ${cats[0]}${H.josa(cats[0], '과와')} ${cats[2]}${H.josa(cats[2], '은는')} $${vals[0]}$명으로 같다. 따라서 옳은 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 16 (번호 22, 23) - 4단계
  T.push({
    id: 'w41316',
    name: '오전과 오후 판매량 합계 표를 보고 빠진 막대 칸 수 구하기',
    pages: [22, 23],
    level: 4,
    gen(R) {
      const items = ['초콜릿', '사탕', '쿠키', '젤리', '도넛'];
      const item = R.pick(items);
      const aM1 = R.int(8, 12), aA1 = R.int(6, 10);
      const aM2 = R.int(6, 10), aA2 = R.int(7, 12);
      const aM3 = R.int(8, 11), aA3 = R.int(8, 11);

      const bM1 = R.int(7, 11), bA1 = R.int(6, 10);
      const bM2 = R.int(7, 11), bA2 = R.int(7, 11);
      const bM3 = R.int(6, 10), bA3 = R.int(6, 10);

      const sumA = [aM1 + aA1, aM2 + aA2, aM3 + aA3];
      const sumB = [bM1 + bA1, bM2 + bA2, bM3 + bA3];

      const askStore = R.pick(['A', 'B']);
      const isA = askStore === 'A';

      const gTitle = `${askStore} 가게에서 판매한 ${item}의 수`;
      const mVals = isA ? [aM1, aM2, aM3] : [bM1, bM2, bM3];
      const aVals = isA ? [aA1, 0, aA3] : [bA1, bA2, 0];
      const ansVal = isA ? aA2 : bM3;
      const realAVals = isA ? [aA1, null, aA3] : [bA1, bA2, bA3];
      const realMVals = isA ? [aM1, aM2, aM3] : [bM1, bM2, null];
      const dayName = isA ? '화요일 오후' : '수요일 오전';
      const totalDay = isA ? sumA[1] : sumB[2];
      const givenPart = isA ? aM2 : bA3;

      return {
        question: `두 가게에서 $3$일 동안 오전, 오후에 판매한 ${item}의 개수의 합을 조사하여 나타낸 표입니다. 표를 보고 ${askStore} 가게의 막대그래프를 완성하려면 ${dayName}의 빈 곳에 막대를 몇 칸 그려야 하는지 구하세요.\n` +
          `A 가게: 월요일 ${sumA[0]}개, 화요일 ${sumA[1]}개, 수요일 ${sumA[2]}개\n` +
          `B 가게: 월요일 ${sumB[0]}개, 화요일 ${sumB[1]}개, 수요일 ${sumB[2]}개`,
        figure: {
          tool: 'drawBarGraphE126H',
          input: {
            dir: 'v',
            title: gTitle,
            catLabel: '요일',
            valLabel: '개수',
            unit: '(개)',
            maxVal: 15,
            step: 1,
            majorStep: 5,
            categories: ['월', '화', '수'],
            series: [
              { name: '오전', color: '초록', values: realMVals },
              { name: '오후', color: '파랑', values: realAVals }
            ]
          }
        },
        answer: ansVal,
        solution: `${askStore} 가게에서 ${dayName.slice(0, 3)}에 판매한 ${item}은 모두 $${totalDay}$개이고, 다른 시간대에 판매한 수가 $${givenPart}$개이므로 빈 곳은 $${totalDay} - ${givenPart} = ${ansVal}$(개)이다. 세로 눈금 한 칸이 $1$개이므로 $${ansVal}$칸 그려야 한다.`
      };
    }
  });

  // 묶음 17 (번호 24, 25) - 3단계
  T.push({
    id: 'w41317',
    name: '조사한 자료를 세어 표 완성하기 (3단계)',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const themes = [
        { gridTitle: '학생들이 좋아하는 운동', tableTitle: '좋아하는 운동별 학생 수', cat: '운동', val: '학생 수(명)', items: ['축구', '농구', '야구', '배구'] },
        { gridTitle: '학생들이 좋아하는 음식', tableTitle: '좋아하는 음식별 학생 수', cat: '음식', val: '학생 수(명)', items: ['피자', '떡볶이', '치킨', '자장면'] },
        { gridTitle: '학생들이 좋아하는 계절', tableTitle: '좋아하는 계절별 학생 수', cat: '계절', val: '학생 수(명)', items: ['봄', '여름', '가을', '겨울'] }
      ];
      const th = R.pick(themes);
      const counts = R.sample([3, 4, 5, 6, 7, 8], 4);
      const sum = counts.reduce((a, b) => a + b, 0);

      const pool = [];
      th.items.forEach((it, idx) => {
        for (let k = 0; k < counts[idx]; k++) pool.push(it);
      });
      const shuffledItems = R.shuffle(pool);

      const correct = `${counts[0]}, ${counts[1]}, ${counts[2]}, ${counts[3]}, ${sum}`;
      const wrongs = [
        `${counts[0] + 1}, ${counts[1] - 1}, ${counts[2]}, ${counts[3]}, ${sum}`,
        `${counts[0]}, ${counts[1]}, ${counts[2] + 1}, ${counts[3] - 1}, ${sum}`,
        `${counts[1]}, ${counts[0]}, ${counts[2]}, ${counts[3]}, ${sum}`,
        `${counts[0]}, ${counts[1]}, ${counts[2]}, ${counts[3]}, ${sum + 1}`,
        `${counts[0]}, ${counts[2]}, ${counts[1]}, ${counts[3]}, ${sum}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `조사한 자료를 보고 표를 완성하려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableE126H',
          input: {
            mode: 'surveyAndTable',
              gridTitle: th.gridTitle,
              cols: 6,
              items: shuffledItems,
              tableTitle: th.tableTitle,
              headers: [th.cat, ...th.items, '합계'],
              rows: [[th.val, '㉠', '㉡', '㉢', '㉣', '㉤']]
          }
        },
        choices,
        answer,
        solution: `각 항목의 수를 세어 보면 ㉠ $${counts[0]}$, ㉡ $${counts[1]}$, ㉢ $${counts[2]}$, ㉣ $${counts[3]}$이고, 합계 ㉤은 $${sum}$이다.`
      };
    }
  });

  // 묶음 18 (번호 26) - 4단계
  T.push({
    id: 'w41318',
    name: '글을 읽고 가족의 키를 구하여 막대 눈금 칸 수 구하기',
    pages: [26],
    level: 4,
    gen(R) {
      const names = ['정민', '지훈', '수빈', '민서', '현우', '서윤'];
      const name = R.pick(names);
      const step = 10;
      const home = H.josa(name, '이가') === '이' ? `${name}이` : name;

      const dadM = R.pick([17, 18, 19]);
      const momM = dadM - R.pick([1, 2]);
      const meM = momM - R.pick([2, 3]);
      const broM = meM - R.pick([2, 3]);

      const dad = dadM * step;
      const mom = momM * step;
      const me = meM * step;
      const bro = broM * step;

      const diffMomMe = mom - me;
      const diffDadMom = dad - mom;

      const askWho = R.pick([
        { label: name, ans: meM, val: me },
        { label: '어머니', ans: momM, val: mom },
        { label: '동생', ans: broM, val: bro }
      ]);

      return {
        question: `${home}가 가족의 키를 조사하여 쓴 글입니다. 이 글을 읽고 막대그래프로 나타낼 때, 막대그래프에서 ${askWho.label}의 키는 세로 눈금 몇 칸으로 나타내야 하는지 구하세요.\n` +
          `우리 가족의 키를 재었습니다. 아버지의 키는 ${dad} cm이고, 동생의 키는 ${bro} cm입니다. 어머니의 키는 내 키보다 ${diffMomMe} cm 더 크고, 아버지의 키보다 ${diffDadMom} cm 더 작습니다.`,
        figure: {
          tool: 'drawBarGraphE126H',
          input: {
            dir: 'v',
            title: `${home}네 가족의 키`,
            catLabel: '가족',
            valLabel: '키',
            unit: '(cm)',
            maxVal: 200,
            step: 10,
            majorStep: 50,
            categories: ['아버지', '어머니', name, '동생'],
            series: [{ color: '노랑', values: [dad, 0, 0, 0] }]
          }
        },
        answer: askWho.ans,
        solution: `어머니의 키는 $${dad} - ${diffDadMom} = ${mom}\\text{ (cm)}$이고, ${home}의 키는 $${mom} - ${diffMomMe} = ${me}\\text{ (cm)}$이다. 세로 눈금 한 칸이 $10\\text{ cm}$를 나타내므로 ${askWho.label}의 키($${askWho.val}\\text{ cm}$)는 세로 눈금 $${askWho.ans}$칸으로 나타내야 한다.`
      };
    }
  });

  // 묶음 19 (번호 27, 28) - 2단계
  T.push({
    id: 'w41319',
    name: '막대그래프를 보고 가장 알맞은 항목 판단하기',
    pages: [27, 28],
    level: 2,
    gen(R) {
      const themes = [
        {
          title: '좋아하는 민속놀이별 학생 수', cat: '민속놀이', val: '학생 수', unit: '(명)',
          items: ['제기차기', '투호', '윷놀이', '연날리기', '팽이치기'],
          step: 1,
          qText: '반 학생들이 체육 시간에 가장 많은 학생이 좋아하는 민속놀이를 한다면 어떤 놀이를 하는 것이 좋을지 고르세요.'
        },
        {
          title: '요일별 안전 체험관 예약자 수', cat: '요일', val: '예약자 수', unit: '(명)',
          items: ['월요일', '화요일', '수요일', '목요일', '금요일'],
          step: 20,
          qText: '예약자 수가 가장 많은 요일에 안전 요원을 가장 많이 배치하려고 합니다. 안전 요원을 가장 많이 배치해야 하는 요일을 고르세요.'
        },
        {
          title: '종류별 빵 판매량', cat: '빵', val: '판매량', unit: '(개)',
          items: ['단팥빵', '크림빵', '소보로빵', '식빵', '치즈빵'],
          step: 5,
          qText: '다음 주에 가장 많이 팔린 빵을 더 많이 만들려고 합니다. 어떤 빵을 가장 많이 만들어야 하는지 고르세요.'
        },
        {
          title: '희망하는 현장 체험 학습 장소별 학생 수', cat: '장소', val: '학생 수', unit: '(명)',
          items: ['과학관', '박물관', '수목원', '놀이공원', '미술관'],
          step: 2,
          qText: '가장 많은 학생이 희망하는 장소로 현장 체험 학습을 가려고 합니다. 어느 장소로 가는 것이 좋을지 고르세요.'
        }
      ];
      const th = R.pick(themes);
      const cats = th.cat === '요일' ? th.items : R.shuffle(th.items);
      const mults = R.sample([2, 3, 4, 5, 6, 7, 8, 9], cats.length);
      const vals = mults.map(m => m * th.step);

      const maxVal = Math.max(...vals);
      const maxIdx = vals.indexOf(maxVal);
      const correct = cats[maxIdx];
      const wrongs = th.items.filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `조사하여 나타낸 막대그래프입니다. ${th.qText}`,
        figure: {
          tool: 'drawBarGraphE125H',
          input: {
            title: th.title,
            dir: 'v',
            catLabel: th.cat,
            valLabel: th.val,
            unit: th.unit,
            categories: cats,
            values: vals,
            maxVal: th.step * 10,
            step: th.step,
            majorStep: th.step * 5,
            color: R.pick(['초록', '보라', '파랑', '노랑'])
          }
        },
        choices,
        answer,
        solution: `막대의 높이가 가장 높은 것은 ${correct}이므로 ${correct}${H.josa(correct, '을를')} 고르는 것이 알맞다.`
      };
    }
  });

  return {
    unit: 'w413',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w413',e)}}
