// ---- w428
if(!CALLS['w428']){CALLS['w428']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계
  T.push({
    id: 'w42801',
    name: '꺾은선그래프를 보고 변화 예상하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const schemes = [
        { yMax: 35, yStep: 2, yMajor: 10, starts: [6, 8, 10, 12], diffs: [4, 6] },
        { yMax: 70, yStep: 4, yMajor: 20, starts: [12, 16, 20], diffs: [8, 12] },
        { yMax: 100, yStep: 5, yMajor: 25, starts: [15, 20, 25], diffs: [10, 15] }
      ];
      const sc = R.pick(schemes);
      const v0 = R.pick(sc.starts);
      const d = R.pick(sc.diffs);
      const tStart = R.pick([1, 2, 3]);
      const cats = [0, 1, 2, 3].map(i => String(tStart + i));
      const nextT = tStart + 4;
      const vals = [v0, v0 + d, v0 + 2 * d, v0 + 3 * d];
      const ans = v0 + 4 * d;
      const subj = R.pick([
        { item: '물', act: '물을 끓이면서', title: '물의 온도' },
        { item: '우유', act: '우유를 데우면서', title: '우유의 온도' },
        { item: '소금물', act: '소금물을 가열하면서', title: '소금물의 온도' },
        { item: '식용유', act: '식용유를 가열하면서', title: '식용유의 온도' }
      ]);
      const color = R.pick(['분홍', '파랑', '초록', '보라']);

      return {
        question: `${subj.act} ${subj.item}의 온도를 $1$분마다 조사하여 나타낸 꺾은선그래프입니다. $${nextT}$분일 때의 ${subj.item}의 온도는 몇 ℃일 것이라고 예상할 수 있는지 구하세요.`,
        figure: {
          tool: 'drawLineGraphE152H',
          input: {
            title: subj.title,
            yLabel: '온도',
            yUnit: '(℃)',
            xLabel: '시간',
            xUnit: '(분)',
            categories: cats,
            yMin: 0,
            yMax: sc.yMax,
            yStep: sc.yStep,
            yMajor: sc.yMajor,
            series: [{ color, values: vals }]
          }
        },
        answer: ans,
        solution: `${subj.item}의 온도가 $1$분에 $${d}$℃씩 일정하게 올라가므로 $${nextT}$분일 때의 온도는 $${vals[3]}+${d}=${ans}$(℃)일 것이라고 예상할 수 있다.`
      };
    }
  });

  // 묶음 2-A (번호 3, 4, 5, 7, 8, 9, 10) - 2단계
  T.push({
    id: 'w42802',
    name: '표를 보고 변화를 알아보기에 알맞은 그래프 고르기',
    pages: [3, 4, 5, 7, 8, 9, 10],
    level: 2,
    gen(R) {
      const name = R.pick(['단비', '성민', '민준', '서연', '지훈', '하은']);
      const mode = R.int(1, 4);
      let desc, changeDesc, title, headers, rows;

      if (mode === 1) {
        const b = R.int(5, 10);
        const vals = [b, b + R.int(5, 8), b + R.int(4, 7), b + R.int(9, 13), b + R.int(1, 3)];
        desc = '어느 날 낮의 기온을 조사하여 나타낸 표입니다.';
        changeDesc = '시각별 기온의 변화';
        title = '낮의 기온';
        headers = ['시각', '오전 10시', '오전 11시', '낮 12시', '오후 1시', '오후 3시'];
        rows = [['기온(℃)', ...vals]];
      } else if (mode === 2) {
        const pet = R.pick(['강아지', '고양이', '토끼']);
        const b = R.int(35, 55);
        const vals = [b, b - 2, b + 1, b + 5, b + 7].map(v => (v / 10).toFixed(1));
        const mStart = R.int(1, 5);
        desc = `${name}가 키우는 ${pet}의 몸무게를 조사하여 나타낸 표입니다.`;
        changeDesc = `${pet}의 몸무게의 변화`;
        title = `${pet}의 몸무게`;
        headers = ['월(월)', ...[0, 1, 2, 3, 4].map(i => String(mStart + i))];
        rows = [['몸무게(kg)', ...vals]];
      } else if (mode === 3) {
        const b = R.int(200, 230);
        const vals = [b, b + 7, b + 12, b + 19, b + 3].map(v => (v / 10).toFixed(1));
        const dStart = R.int(1, 10);
        desc = '어느 저수지의 수면의 높이를 조사하여 나타낸 표입니다.';
        changeDesc = '수면의 높이의 변화';
        title = '수면의 높이';
        headers = ['날짜(일)', ...[0, 1, 2, 3, 4].map(i => String(dStart + i))];
        rows = [['높이(m)', ...vals]];
      } else {
        const b = R.int(112, 120);
        const vals = [b, b + R.int(6, 9), b + R.int(13, 17), b + R.int(22, 28)];
        desc = `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 키를 조사하여 나타낸 표입니다.`;
        changeDesc = '학년별 키의 변화';
        title = `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 키`;
        headers = ['학년', '1학년', '2학년', '3학년', '4학년'];
        rows = [['키(cm)', ...vals]];
      }

      const ch = H.choices(R, '꺾은선그래프', ['막대그래프', '그림그래프', '표', '수직선']);

      return {
        question: `${desc} ${changeDesc}를 알아보려면 어느 그래프로 나타내는 것이 가장 좋은지 고르세요.`,
        figure: {
          tool: 'drawGraphTableE152H',
          input: {
            title,
            headers,
            rows,
            rowHeader: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `시간이나 순서에 따라 연속적으로 변하는 양의 변화를 알아보려면 꺾은선그래프로 나타내는 것이 좋다.`
      };
    }
  });

  // 묶음 2-B (번호 6) - 2단계
  T.push({
    id: 'w42803',
    name: '변화를 나타내기에 알맞은 그래프 고르기',
    pages: [6],
    level: 2,
    gen(R) {
      const topic = R.pick([
        '월별 불량품 수의 변화',
        '매주 측정한 강낭콩 키의 변화',
        '시간별 기온의 변화',
        '연도별 쌀 생산량의 변화',
        '날짜별 저수지 수면의 높이 변화',
        '학년별 몸무게의 변화',
        '월별 도서관 방문자 수의 변화',
        '시간에 따른 물의 온도 변화',
        '날짜별 줄넘기 기록의 변화',
        '연도별 마을 인구수의 변화'
      ]);
      const ch = H.choices(R, '꺾은선그래프', ['막대그래프', '그림그래프', '표', '수직선']);

      return {
        question: `${topic}를 나타내기에 가장 알맞은 그래프를 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `시간에 따른 양의 변화를 한눈에 알아보기 쉽게 나타내려면 꺾은선그래프로 나타내는 것이 알맞다.`
      };
    }
  });

  // 묶음 3 (번호 11, 12) - 4단계
  T.push({
    id: 'w42804',
    name: '표를 보고 가장 많은 때 구하기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const mode = R.pick(['weight', 'harvest']);
      if (mode === 'weight') {
        const name = R.pick(['하람', '지민', '서준', '예은', '도윤']);
        const mStart = R.int(1, 6);
        const months = [0, 1, 2, 3, 4].map(i => mStart + i);
        const base = R.int(320, 380);
        const diffs = R.shuffle([2, 5, 9, 12, 17]);
        const vals = diffs.map(d => ((base + d) / 10).toFixed(1));
        let maxIdx = 0;
        for (let i = 1; i < 5; i++) {
          if (Number(vals[i]) > Number(vals[maxIdx])) maxIdx = i;
        }
        const ans = months[maxIdx];

        return {
          question: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 몸무게를 매월 $1$일에 조사하여 나타낸 표입니다. 몸무게가 가장 많이 나가는 때는 몇 월인지 구하세요.`,
          figure: {
            tool: 'drawGraphTableE152H',
            input: {
              title: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 몸무게`,
              headers: ['월(월)', ...months.map(String)],
              rows: [['몸무게(kg)', ...vals]],
              rowHeader: true
            }
          },
          answer: ans,
          solution: `표에서 몸무게가 $${vals[maxIdx]}\\text{ kg}$으로 가장 많이 나가는 때는 $${ans}$월이다.`
        };
      } else {
        const crop = R.pick(['파프리카', '토마토', '딸기', '사과', '포도']);
        const yStart = R.int(2017, 2020);
        const years = [0, 1, 2, 3, 4].map(i => yStart + i);
        const base = R.int(40, 70);
        const diffs = R.shuffle([3, 8, 14, 19, 25]);
        const vals = diffs.map(d => base + d);
        let maxIdx = 0;
        for (let i = 1; i < 5; i++) {
          if (vals[i] > vals[maxIdx]) maxIdx = i;
        }
        const ans = years[maxIdx];

        return {
          question: `연도별 ${crop} 수확량을 조사하여 나타낸 표입니다. ${crop} 수확량이 가장 많은 때는 몇 년인지 구하세요.`,
          figure: {
            tool: 'drawGraphTableE152H',
            input: {
              title: `연도별 ${crop} 수확량`,
              headers: ['연도(년)', ...years.map(String)],
              rows: [['수확량(kg)', ...vals]],
              rowHeader: true
            }
          },
          answer: ans,
          solution: `표에서 ${crop} 수확량이 $${vals[maxIdx]}\\text{ kg}$으로 가장 많은 때는 $${ans}$년이다.`
        };
      }
    }
  });

  // 묶음 4 (번호 13, 14, 15, 16) - 2단계
  T.push({
    id: 'w42805',
    name: '막대그래프와 꺾은선그래프 중 변화를 한눈에 알아보기 쉬운 그래프 고르기',
    pages: [13, 14, 15, 16],
    level: 2,
    gen(R) {
      const mode = R.int(1, 3);
      let subj, changeSubj, title, yLabel, yUnit, xLabel, xUnit, barCats, lineCats, yMax, yStep, yMajor, vals;

      if (mode === 1) {
        const plant = R.pick(['강낭콩', '옥수수', '봉선화', '해바라기']);
        subj = `${plant}의 키`;
        changeSubj = `${plant}의 키의 변화`;
        title = `${plant}의 키`;
        yLabel = '키';
        yUnit = '(cm)';
        xLabel = '날짜';
        xUnit = '(일)';
        const dStart = R.int(1, 5);
        lineCats = [0, 1, 2, 3, 4].map(i => String(dStart + i));
        barCats = lineCats.map(c => c + '일');
        yMax = 15;
        yStep = 1;
        yMajor = 5;
        const v0 = R.int(2, 4);
        vals = [v0, v0 + 2, v0 + 5, v0 + 8, v0 + 10];
      } else if (mode === 2) {
        const name = R.pick(['민규', '지호', '수아', '태민']);
        subj = `${name}의 나이별 몸무게`;
        changeSubj = `${name}의 나이별 몸무게의 변화`;
        title = `${name}의 나이별 몸무게`;
        yLabel = '몸무게';
        yUnit = '(kg)';
        xLabel = '나이';
        xUnit = '(세)';
        lineCats = ['3', '5', '7', '9', '11'];
        barCats = lineCats.map(c => c + '세');
        yMax = 40;
        yStep = 2;
        yMajor = 10;
        const v0 = R.pick([14, 16, 18]);
        vals = [v0, v0 + 4, v0 + 8, v0 + 12, v0 + 16];
      } else {
        const place = R.pick(['체육관', '교실', '도서관', '강당']);
        subj = `${place}의 온도`;
        changeSubj = `${place}의 온도의 변화`;
        title = `${place}의 온도`;
        yLabel = '온도';
        yUnit = '(℃)';
        xLabel = '시각';
        xUnit = '(시)';
        lineCats = ['1', '2', '3', '4', '5'];
        barCats = lineCats.map(c => c + '시');
        yMax = 20;
        yStep = 1;
        yMajor = 5;
        const v0 = R.int(10, 12);
        vals = [v0, v0 + 1, v0 + 6, v0 + 4, v0 + 1];
      }

      const ch = H.choices(R, '꺾은선그래프', ['막대그래프', '그림그래프', '표', '원그래프']);

      return {
        question: `${subj}${H.josa(subj, '을를')} 조사하여 나타낸 막대그래프와 꺾은선그래프입니다. 막대그래프와 꺾은선그래프 중에서 ${changeSubj}를 한눈에 알아보기 쉬운 그래프는 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawLineComboE150H',
          input: {
            mode: 'lineAndBar',
            bar: {
              title,
              yLabel,
              yUnit,
              xLabel,
              yMax,
              yStep,
              yMajor,
              categories: barCats,
              values: vals,
              color: R.pick(['초록', '노랑', '파랑'])
            },
            graph: {
              title,
              yLabel,
              yUnit,
              xLabel,
              xUnit,
              yMin: 0,
              yMax,
              yStep,
              yMajor,
              xTicks: lineCats,
              series: [{ values: vals }]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `선분의 기울어진 정도로 ${changeSubj}를 한눈에 알아보기 쉬운 그래프는 꺾은선그래프이다.`
      };
    }
  });

  // 묶음 5 (번호 17) - 2단계
  T.push({
    id: 'w42806',
    name: '설명에 알맞은 그래프 이름 고르기',
    pages: [17],
    level: 2,
    gen(R) {
      const linesList = [
        ['연속적으로 변화하는 양을 점으로 찍고,', '그 점들을 선분으로 연결하여 나타낸 그래프입니다.'],
        ['시간에 따라 변하는 양을 점으로 표시하고,', '그 점들을 선분으로 이어 그린 그래프입니다.'],
        ['조사한 자료의 수량을 점으로 표시하고,', '그 점들을 선분으로 이어서 변화를 나타낸 그래프입니다.'],
        ['수량이 변하는 모양과 정도를 한눈에 알 수 있도록', '점들을 선분으로 연결하여 그린 그래프입니다.']
      ];
      const lines = R.pick(linesList);
      const ch = H.choices(R, '꺾은선그래프', ['막대그래프', '그림그래프', '원그래프', '띠그래프']);

      return {
        question: `다음은 어떤 그래프에 대한 설명인지 고르세요.`,
        figure: {
          tool: 'drawGraphBoxE151H',
          input: {
            mode: 'box',
            box: { lines, align: 'center' }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `연속적으로 변화하는 양을 점으로 표시하고 그 점들을 선분으로 연결하여 나타낸 그래프는 꺾은선그래프이다.`
      };
    }
  });

  // 묶음 6 (번호 18) - 2단계
  T.push({
    id: 'w42807',
    name: '꺾은선그래프의 가로와 세로가 나타내는 것 찾기',
    pages: [18],
    level: 2,
    gen(R) {
      const topics = [
        {
          desc: '학교 운동장의 기온을 $1$시간마다 조사하여 나타낸 그래프입니다.',
          title: '시각별 운동장의 기온',
          xLabel: '시각', xUnit: '(시)', yLabel: '기온', yUnit: '(℃)',
          cats: ['10', '11', '12', '1', '2'],
          yMax: 15, yStep: 1, yMajor: 5,
          vals: [3, 5, 9, 14, 15],
          wrongLabels: ['날짜', '학생 수', '시간']
        },
        {
          desc: '월별 도서관 방문자 수를 조사하여 나타낸 그래프입니다.',
          title: '월별 도서관 방문자 수',
          xLabel: '월', xUnit: '(월)', yLabel: '방문자 수', yUnit: '(명)',
          cats: ['3', '4', '5', '6', '7'],
          yMax: 250, yStep: 10, yMajor: 50,
          vals: [120, 150, 190, 170, 220],
          wrongLabels: ['요일', '책의 수', '날짜']
        },
        {
          desc: '날짜별 강낭콩의 키를 조사하여 나타낸 그래프입니다.',
          title: '날짜별 강낭콩의 키',
          xLabel: '날짜', xUnit: '(일)', yLabel: '키', yUnit: '(cm)',
          cats: ['1', '3', '5', '7', '9'],
          yMax: 15, yStep: 1, yMajor: 5,
          vals: [2, 5, 8, 11, 14],
          wrongLabels: ['월', '잎의 수', '무게']
        },
        {
          desc: '요일별 줄넘기 횟수를 조사하여 나타낸 그래프입니다.',
          title: '요일별 줄넘기 횟수',
          xLabel: '요일', xUnit: '(요일)', yLabel: '횟수', yUnit: '(회)',
          cats: ['월', '화', '수', '목', '금'],
          yMax: 50, yStep: 2, yMajor: 10,
          vals: [24, 30, 28, 36, 42],
          wrongLabels: ['시각', '시간', '학생 수']
        },
        {
          desc: '연도별 사과 수확량을 조사하여 나타낸 그래프입니다.',
          title: '연도별 사과 수확량',
          xLabel: '연도', xUnit: '(년)', yLabel: '수확량', yUnit: '(kg)',
          cats: ['2019', '2020', '2021', '2022', '2023'],
          yMax: 100, yStep: 5, yMajor: 25,
          vals: [55, 65, 80, 75, 90],
          wrongLabels: ['월', '나무 수', '판매량']
        }
      ];
      const t = R.pick(topics);
      const shift = R.int(0, 2) * t.yStep;
      const vals = t.vals.map(v => Math.min(t.yMax - t.yStep, v + shift));

      const correct = `가로: ${t.xLabel}, 세로: ${t.yLabel}`;
      const wrongs = [
        `가로: ${t.yLabel}, 세로: ${t.xLabel}`,
        `가로: ${t.xLabel}, 세로: ${t.wrongLabels[0]}`,
        `가로: ${t.wrongLabels[0]}, 세로: ${t.yLabel}`,
        `가로: ${t.yLabel}, 세로: ${t.wrongLabels[1]}`,
        `가로: ${t.wrongLabels[1]}, 세로: ${t.xLabel}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${t.desc} 그래프의 가로와 세로가 각각 무엇을 나타내는지 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLineGraphE152H',
          input: {
            title: t.title,
            yLabel: t.yLabel,
            yUnit: t.yUnit,
            xLabel: t.xLabel,
            xUnit: t.xUnit,
            categories: t.cats,
            yMin: 0,
            yMax: t.yMax,
            yStep: t.yStep,
            yMajor: t.yMajor,
            series: [{ color: R.pick(['분홍', '파랑', '초록']), values: vals }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `그래프의 가로는 ${t.xLabel}${H.josa(t.xLabel, '을를')} 나타내고, 세로는 ${t.yLabel}${H.josa(t.yLabel, '을를')} 나타낸다.`
      };
    }
  });

  // 묶음 7 (번호 19, 20) - 3단계
  T.push({
    id: 'w42808',
    name: '막대그래프와 꺾은선그래프의 같은 점과 다른 점 비교하기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const topics = [
        {
          desc: '어느 지역의 월별 강수량을',
          title: '월별 강수량',
          xLabel: '월', xUnit: '(월)', yLabel: '강수량', yUnit: '(mm)',
          lineCats: ['4', '5', '6', '7', '8'],
          barCats: ['4월', '5월', '6월', '7월', '8월'],
          yMax: 40, yStep: 2, yMajor: 10,
          vals: [12, 18, 34, 28, 16]
        },
        {
          desc: '어느 마을의 연도별 인구수를',
          title: '연도별 인구수',
          xLabel: '연도', xUnit: '(년)', yLabel: '인구수', yUnit: '(명)',
          lineCats: ['2019', '2020', '2021', '2022', '2023'],
          barCats: ['2019년', '2020년', '2021년', '2022년', '2023년'],
          yMax: 500, yStep: 20, yMajor: 100,
          vals: [240, 280, 360, 320, 420]
        },
        {
          desc: '월별 박물관 관람객 수를',
          title: '월별 관람객 수',
          xLabel: '월', xUnit: '(월)', yLabel: '관람객 수', yUnit: '(명)',
          lineCats: ['5', '6', '7', '8', '9'],
          barCats: ['5월', '6월', '7월', '8월', '9월'],
          yMax: 100, yStep: 5, yMajor: 25,
          vals: [45, 60, 85, 75, 55]
        }
      ];
      const t = R.pick(topics);
      const names = R.sample(['성규', '현호', '지현', '민수', '혜인', '준호', '서윤', '도현'], 3);
      const extraNames = R.sample(['\uD0DC\uC591', '\uD558\uB9B0', '\uC720\uC9C4', '\uC2B9\uC6B0', '\uB098\uC5F0'].filter(n => !names.includes(n)), 2);
      const wrongIdx = R.int(0, 2);
      const wrongType = R.pick(['axis', 'step', 'shape']);

      const stmts = [
        `두 그래프는 가로에 ${t.xLabel}${H.josa(t.xLabel, '을를')}, 세로에 ${t.yLabel}${H.josa(t.yLabel, '을를')} 나타낸 점이 같아.`,
        `두 그래프는 세로 눈금 한 칸의 크기가 같아.`,
        `막대그래프는 막대로, 꺾은선그래프는 점을 선분으로 이어 나타냈어.`
      ];
      const wrongStmts = {
        axis: `두 그래프는 가로에 ${t.xLabel}${H.josa(t.xLabel, '을를')}, 세로에 ${t.yLabel}${H.josa(t.yLabel, '을를')} 나타낸 점이 달라.`,
        step: `두 그래프는 세로 눈금 한 칸의 크기가 달라.`,
        shape: `두 그래프 모두 수량을 막대의 길이로 나타냈어.`
      };

      const order = R.shuffle([0, 1, 2]);
      const lines = [];
      let wrongName = '';
      for (let i = 0; i < 3; i++) {
        const sIdx = order[i];
        let text = stmts[sIdx];
        if (i === wrongIdx) {
          text = wrongStmts[wrongType];
          wrongName = names[i];
        }
        lines.push(`${names[i]}: ${text}`);
      }

      lines.push(`${extraNames[0]}: \uB450 \uADF8\uB798\uD504\uC758 \uAC00\uB85C\uCD95\uACFC \uC138\uB85C\uCD95\uC740 \uAC19\uC740 \uB0B4\uC6A9\uC744 \uB098\uD0C0\uB0B4.`);
      lines.push(`${extraNames[1]}: \uB450 \uADF8\uB798\uD504\uC758 \uC138\uB85C \uB208\uAE08 \uD55C \uCE78\uC758 \uD06C\uAE30\uB294 \uAC19\uC544.`);

      const otherNames = extraNames;
      const ch = H.choices(R, wrongName, [...names.filter(n => n !== wrongName), ...otherNames]);

      return {
        question: `${t.desc} 조사하여 나타낸 막대그래프와 꺾은선그래프입니다. 두 그래프의 같은 점과 다른 점에 대해 잘못 설명한 사람은 누구인지 고르세요.\n${lines.join('\n')}`,
        figure: {
          tool: 'drawLineGraphE152H',
          input: {
            layout: 'tb',
            graphs: [
              {
                type: 'bar',
                title: t.title,
                yLabel: t.yLabel,
                yUnit: t.yUnit,
                xLabel: t.xLabel,
                xUnit: '',
                categories: t.barCats,
                yMin: 0,
                yMax: t.yMax,
                yStep: t.yStep,
                yMajor: t.yMajor,
                series: [{ color: '노랑', values: t.vals }]
              },
              {
                type: 'line',
                title: t.title,
                yLabel: t.yLabel,
                yUnit: t.yUnit,
                xLabel: t.xLabel,
                xUnit: t.xUnit,
                categories: t.lineCats,
                yMin: 0,
                yMax: t.yMax,
                yStep: t.yStep,
                yMajor: t.yMajor,
                series: [{ color: '분홍', values: t.vals }]
              }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 그래프는 가로가 ${t.xLabel}, 세로가 ${t.yLabel}${H.josa(t.yLabel, '을를')} 나타내는 점과 세로 눈금 한 칸의 크기가 같고, 수량을 막대와 선분으로 나타낸 점이 다르다. 따라서 잘못 설명한 사람은 ${wrongName}이다.`
      };
    }
  });

  // 묶음 8 (번호 21, 22) - 3단계
  T.push({
    id: 'w42809',
    name: '물결선을 사용한 꺾은선그래프에서 세로 눈금 한 칸의 크기 정하기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const animal = R.pick(['송아지', '망아지', '새끼 돼지']);
        const yStart = R.int(2014, 2019);
        const years = [0, 1, 2, 3, 4].map(i => String(yStart + i));
        const base = R.pick([40, 50, 60]);
        const vals = [base, base + 8, base + 15, base + 14, base + 11];

        return {
          question: `매년 $1$월 ${animal}의 무게를 조사하여 나타낸 표입니다. 물결선을 사용한 꺾은선그래프로 나타낼 때 세로 눈금 한 칸의 크기는 몇 $\\text{kg}$으로 하는 것이 좋은지 구하세요.`,
          figure: {
            tool: 'drawGraphTableE152H',
            input: {
              title: `${animal}의 무게`,
              headers: ['연도(년)', ...years],
              rows: [['무게(kg)', ...vals]],
              rowHeader: true
            }
          },
          answer: 1,
          solution: `가장 작은 값이 $${base}\\text{ kg}$이고 가장 큰 값이 $${base + 15}\\text{ kg}$이며 값들이 $1\\text{ kg}$ 단위로 변하므로 세로 눈금 한 칸의 크기는 $1\\text{ kg}$으로 하는 것이 좋다.`
        };
      } else if (mode === 2) {
        const name = R.pick(['은정', '민우', '서하', '태윤', '지안']);
        const base = R.pick([200, 250, 300]);
        const vals = [base, base + 6, base + 18, base + 24, base + 22];

        return {
          question: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}가 $5$주 동안 타자 연습을 한 결과를 나타낸 표입니다. 물결선을 사용한 꺾은선그래프로 나타낼 때 세로 눈금 한 칸의 크기는 몇 타로 하는 것이 좋은지 구하세요.`,
          figure: {
            tool: 'drawGraphTableE152H',
            input: {
              title: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 타수`,
              headers: ['주(주)', '1', '2', '3', '4', '5'],
              rows: [['타수(타)', ...vals]],
              rowHeader: true
            }
          },
          answer: 2,
          solution: `타수가 $${base}$타부터 $${base + 24}$타까지의 짝수로 되어 있으므로 물결선을 사용하여 세로 눈금 한 칸의 크기를 $2$타로 하는 것이 좋다.`
        };
      } else {
        const name = R.pick(['준서', '다은', '현우', '소율']);
        const base = R.pick([130, 140, 150]);
        const vals = [base, base + 3, base + 7, base + 11, base + 14];

        return {
          question: `매년 ${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 키를 조사하여 나타낸 표입니다. 물결선을 사용한 꺾은선그래프로 나타낼 때 세로 눈금 한 칸의 크기는 몇 $\\text{cm}$로 하는 것이 좋은지 구하세요.`,
          figure: {
            tool: 'drawGraphTableE152H',
            input: {
              title: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 키`,
              headers: ['학년(학년)', '1', '2', '3', '4', '5'],
              rows: [['키(cm)', ...vals]],
              rowHeader: true
            }
          },
          answer: 1,
          solution: `가장 작은 값이 $${base}\\text{ cm}$이고 가장 큰 값이 $${base + 14}\\text{ cm}$이며 $1\\text{ cm}$ 단위로 나타나 있으므로 세로 눈금 한 칸의 크기는 $1\\text{ cm}$로 하는 것이 좋다.`
        };
      }
    }
  });

  // 묶음 9 (번호 23, 24) - 3단계
  T.push({
    id: 'w42810',
    name: '꺾은선그래프를 보고 두 값의 차 구하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const name = R.pick(['윤희', '민재', '서연', '도윤', '하은']);
        const club = R.pick(['독서', '과학', '미술', '음악', '체육']);
        const cats = ['월', '화', '수', '목', '금'];
        const pool = R.sample([6, 7, 8, 9, 11, 12, 13, 14, 16, 17], 5);
        const [i1, i2] = R.sample([0, 1, 2, 3, 4], 2).sort((a, b) => a - b);
        const ans = Math.abs(pool[i1] - pool[i2]);

        return {
          question: `요일별 ${name}네 초등학교 ${club} 동아리 신청자를 조사하여 나타낸 꺾은선그래프입니다. ${cats[i1]}요일과 ${cats[i2]}요일의 신청자 수의 차는 몇 명인지 구하세요.`,
          figure: {
            tool: 'drawLineGraphE152H',
            input: {
              title: `요일별 ${club} 동아리 신청자 수`,
              yLabel: '신청자 수',
              yUnit: '(명)',
              xLabel: '요일',
              xUnit: '(요일)',
              categories: cats,
              yMin: 0,
              yMax: 20,
              yStep: 1,
              yMajor: 5,
              series: [{ color: R.pick(['분홍', '파랑', '초록']), values: pool }]
            }
          },
          answer: ans,
          solution: `세로 눈금 한 칸은 $1$명을 나타낸다. ${cats[i1]}요일의 신청자 수는 $${pool[i1]}$명이고 ${cats[i2]}요일의 신청자 수는 $${pool[i2]}$명이므로 차는 $${Math.max(pool[i1], pool[i2])}-${Math.min(pool[i1], pool[i2])}=${ans}$(명)이다.`
        };
      } else {
        const name = R.pick(['지훈', '수빈', '태오', '유나', '건우']);
        const mStart = R.int(4, 7);
        const cats = [0, 1, 2, 3, 4].map(i => String(mStart + i));
        const pool = R.sample([6, 8, 10, 12, 14, 16, 18, 22, 24], 5);
        const [i1, i2] = R.sample([0, 1, 2, 3, 4], 2).sort((a, b) => a - b);
        const ans = Math.abs(pool[i1] - pool[i2]);

        return {
          question: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}네 반 학생들이 월별로 읽은 책의 수를 조사하여 나타낸 꺾은선그래프입니다. $${cats[i1]}$월과 $${cats[i2]}$월에 읽은 책의 수의 차는 몇 권인지 구하세요.`,
          figure: {
            tool: 'drawLineGraphE152H',
            input: {
              title: '월별 읽은 책의 수',
              yLabel: '책의 수',
              yUnit: '(권)',
              xLabel: '월',
              xUnit: '(월)',
              categories: cats,
              yMin: 0,
              yMax: 30,
              yStep: 2,
              yMajor: 10,
              series: [{ color: R.pick(['분홍', '파랑', '초록']), values: pool }]
            }
          },
          answer: ans,
          solution: `세로 눈금 한 칸은 $2$권을 나타낸다. $${cats[i1]}$월에 읽은 책은 $${pool[i1]}$권이고 $${cats[i2]}$월에 읽은 책은 $${pool[i2]}$권이므로 차는 $${Math.max(pool[i1], pool[i2])}-${Math.min(pool[i1], pool[i2])}=${ans}$(권)이다.`
        };
      }
    }
  });

  // 묶음 10 (번호 25, 26) - 3단계
  T.push({
    id: 'w42811',
    name: '꺾은선그래프를 보고 변화하는 모양(증가/감소) 설명하기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const isInc = R.pick([true, false]);
      const base = R.pick([40, 50, 60]);
      const diffs = R.sample([2, 4, 6, 8, 10, 12, 14], 4).sort((a, b) => a - b);
      const vals = isInc ? diffs.map(d => base + d) : diffs.slice().reverse().map(d => base + d);
      const dStart = R.int(1, 5);
      const cats = [0, 1, 2, 3].map(i => String(dStart + i * 7));

      const scenarios = [
        {
          name: '지나',
          desc: '지나가 저수지의 수면의 높이를 $7$일마다 조사하여 나타낸 꺾은선그래프입니다.',
          title: '수면의 높이',
          yLabel: '높이', yUnit: '(cm)',
          speechInc: ['저수지 주변에 둑을 높게 쌓아야겠어.', '왜냐하면 저수지 수면의 높이가 계속', '[ ㉠ ]하고 있기 때문이야.'],
          speechDec: ['저수지의 물을 아껴 써야겠어.', '왜냐하면 저수지 수면의 높이가 계속', '[ ㉠ ]하고 있기 때문이야.']
        },
        {
          name: '정은',
          desc: '정은이가 놀이터를 이용하는 어린이 수를 $7$일마다 조사하여 나타낸 꺾은선그래프입니다.',
          title: '놀이터를 이용하는 어린이 수',
          yLabel: '어린이 수', yUnit: '(명)',
          speechInc: ['놀이터에 놀이기구를 더 설치해야겠어.', '왜냐하면 놀이터를 이용하는 어린이 수가', '계속 [ ㉠ ]하고 있기 때문이야.'],
          speechDec: ['놀이터 환경을 새롭게 꾸며야겠어.', '왜냐하면 놀이터를 이용하는 어린이 수가', '계속 [ ㉠ ]하고 있기 때문이야.']
        },
        {
          name: '민호',
          desc: '민호가 도서관을 찾는 학생 수를 $7$일마다 조사하여 나타낸 꺾은선그래프입니다.',
          title: '도서관을 찾는 학생 수',
          yLabel: '학생 수', yUnit: '(명)',
          speechInc: ['도서관에 의자를 더 놓아야겠어.', '왜냐하면 도서관을 찾는 학생 수가', '계속 [ ㉠ ]하고 있기 때문이야.'],
          speechDec: ['도서관 독서 행사를 열어야겠어.', '왜냐하면 도서관을 찾는 학생 수가', '계속 [ ㉠ ]하고 있기 때문이야.']
        }
      ];
      const sc = R.pick(scenarios);
      const correct = isInc ? '증가' : '감소';
      const ch = H.choices(R, correct, [isInc ? '감소' : '증가', '유지', '반복', '정지']);

      return {
        question: `${sc.desc} ㉠에 들어갈 알맞은 말을 고르세요.`,
        figure: {
          tool: 'drawLineGraphE150H',
          input: {
            title: sc.title,
            yLabel: sc.yLabel,
            yUnit: sc.yUnit,
            xLabel: '날짜',
            xUnit: '(일)',
            yMin: base,
            yMax: base + 16,
            yStep: 2,
            yMajor: 10,
            wave: true,
            xTicks: cats,
            series: [{ values: vals }],
            kidSpeech: {
              name: sc.name,
              lines: isInc ? sc.speechInc : sc.speechDec
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `꺾은선그래프의 선분이 오른쪽으로 갈수록 ${isInc ? '올라가므로' : '내려가므로'} 수량이 계속 ${correct}하고 있다.`
      };
    }
  });

  // 묶음 11 (번호 27) - 4단계
  T.push({
    id: 'w42812',
    name: '두 꺾은선그래프를 보고 앞으로의 변화 예상하기',
    pages: [27],
    level: 4,
    gen(R) {
      const pairs = [
        ['사과', '배'],
        ['딸기', '포도'],
        ['공책', '연필'],
        ['우유', '주스'],
        ['식빵', '단팥빵']
      ];
      const [item1, item2] = R.pick(pairs);
      const unit = R.pick(['(봉지)', '(상자)', '(개)']);
      const incVals = [R.int(6, 10), R.int(12, 16), R.int(18, 22), R.int(24, 28)];
      const decVals = [R.int(26, 30), R.int(20, 24), R.int(16, 18), R.int(10, 14)];
      const firstIsInc = R.pick([true, false]);
      const askFirst = R.pick([true, false]);
      const askItem = askFirst ? item1 : item2;
      const askIsInc = askFirst ? firstIsInc : !firstIsInc;

      const correct = askIsInc
        ? '판매량이 더 늘어날 것으로 예상합니다.'
        : '판매량이 더 줄어들 것으로 예상합니다.';
      const wrongs = [
        askIsInc
          ? '판매량이 더 줄어들 것으로 예상합니다.'
          : '판매량이 더 늘어날 것으로 예상합니다.',
        '판매량이 변하지 않고 그대로일 것으로 예상합니다.',
        '판매량이 늘었다 줄었다를 되풀이할 것으로 예상합니다.',
        '판매량이 두 배로 갑자기 줄었다가 늘어날 것으로 예상합니다.'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `한 달 동안 어느 가게의 ${item1} 판매량과 ${item2} 판매량을 조사하여 나타낸 꺾은선그래프입니다. 일주일 후에 ${askItem} 판매량이 어떻게 될 것이라고 예상할 수 있는지 알맞은 것을 고르세요.`,
        figure: {
          tool: 'drawLineGraphE150H',
          input: {
            layout: 'lr',
            graphs: [
              {
                title: `${item1} 판매량`,
                yLabel: '판매량',
                yUnit: unit,
                xLabel: '날짜',
                xUnit: '(일)',
                yMin: 0,
                yMax: 30,
                yStep: 2,
                yMajor: 10,
                xTicks: ['7', '14', '21', '28'],
                series: [{ values: firstIsInc ? incVals : decVals }]
              },
              {
                title: `${item2} 판매량`,
                yLabel: '판매량',
                yUnit: unit,
                xLabel: '날짜',
                xUnit: '(일)',
                yMin: 0,
                yMax: 30,
                yStep: 2,
                yMajor: 10,
                xTicks: ['7', '14', '21', '28'],
                series: [{ values: firstIsInc ? decVals : incVals }]
              }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${askItem} 판매량 그래프는 날짜가 지날수록 계속 ${askIsInc ? '늘어나고' : '줄어들고'} 있으므로 일주일 후에도 판매량이 더 ${askIsInc ? '늘어날' : '줄어들'} 것으로 예상할 수 있다.`
      };
    }
  });

  // 묶음 12 (번호 28, 29) - 4단계
  T.push({
    id: 'w42813',
    name: '꺾은선그래프를 보고 틀린 설명 찾기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const yStart = R.int(2015, 2019);
        const cats = [0, 1, 2, 3, 4].map(i => String(yStart + i));
        const base = R.pick([60, 70, 80]);
        // 점점 줄어들며, yStart+1 ~ yStart+2 사이에서 가장 많이 줄어듦 (-5)
        const vals = [base + 12, base + 10, base + 5, base + 3, base];
        const item = R.pick(['쌀 소비량', '연탄 사용량', '종이 신문 구독자 수']);
        const unit = item === '쌀 소비량' ? '(kg)' : item === '연탄 사용량' ? '(장)' : '(명)';
        const yLabel = item === '종이 신문 구독자 수' ? '구독자 수' : item.split(' ')[1];

        const wrongType = R.int(1, 3);
        let correctWrong = '';
        if (wrongType === 1) {
          correctWrong = `${item}${H.josa(item, '이가')} 가장 많이 줄어든 때는 ${cats[3]}년과 ${cats[4]}년 사이입니다.`;
        } else if (wrongType === 2) {
          correctWrong = `${item}${H.josa(item, '이가')} 가장 많은 해는 ${cats[4]}년입니다.`;
        } else {
          correctWrong = `${item}${H.josa(item, '은는')} 해마다 점점 늘어나고 있습니다.`;
        }

        const rightStmts = [
          `가로 눈금은 연도, 세로 눈금은 ${yLabel}${H.josa(yLabel, '을를')} 나타냅니다.`,
          `${item}${H.josa(item, '이가')} 가장 많은 해는 ${cats[0]}년입니다.`,
          `${item}${H.josa(item, '이가')} 가장 적은 해는 ${cats[4]}년입니다.`,
          `${item}${H.josa(item, '이가')} 가장 많이 줄어든 때는 ${cats[1]}년과 ${cats[2]}년 사이입니다.`,
          `${item}${H.josa(item, '은는')} 점점 줄어들고 있습니다.`
        ];
        const ch = H.choices(R, correctWrong, rightStmts);

        return {
          question: `다음 꺾은선그래프에 대한 설명으로 옳지 않은 것을 고르세요.`,
          figure: {
            tool: 'drawLineGraphE152H',
            input: {
              title: `연도별 ${item}`,
              yLabel,
              yUnit: unit,
              xLabel: '연도',
              xUnit: '(년)',
              categories: cats,
              yMin: base,
              yMax: base + 15,
              yStep: 1,
              yMajor: 5,
              wave: true,
              series: [{ color: '분홍', values: vals }]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${item}${H.josa(item, '은는')} ${cats[0]}년에 가장 많고 점점 줄어들며, 선분이 가장 많이 기울어진 ${cats[1]}년과 ${cats[2]}년 사이에 가장 많이 줄어들었다.`
        };
      } else {
        const base = R.pick([150, 200, 250]);
        const vals = [base + 2, base + 4, base + 10, base + 6];
        const cats = ['1', '2', '3', '4'];

        const wrongType = R.int(1, 3);
        let correctWrong = '';
        if (wrongType === 1) {
          correctWrong = '이전 회와 비교하여 타수가 줄어든 때는 $2$회입니다.';
        } else if (wrongType === 2) {
          correctWrong = '이전 회와 비교하여 타수가 가장 많이 늘어난 때는 $2$회입니다.';
        } else {
          correctWrong = '타수가 가장 높은 때는 $4$회입니다.';
        }

        const rightStmts = [
          '이전 회와 비교하여 타수가 줄어든 때는 $4$회입니다.',
          '이전 회와 비교하여 타수가 가장 많이 늘어난 때는 $3$회입니다.',
          '타수가 가장 높은 때는 $3$회입니다.',
          '타수가 가장 낮은 때는 $1$회입니다.',
          '세로 눈금 한 칸은 $1$타를 나타냅니다.'
        ];
        const ch = H.choices(R, correctWrong, rightStmts);

        return {
          question: `회차별 한글 타수를 조사하여 나타낸 꺾은선그래프입니다. 그래프에 대한 설명으로 틀린 것을 고르세요.`,
          figure: {
            tool: 'drawLineGraphE152H',
            input: {
              title: '회차별 한글 타수',
              yLabel: '타수',
              yUnit: '(타)',
              xLabel: '회',
              xUnit: '(회)',
              categories: cats,
              yMin: base,
              yMax: base + 12,
              yStep: 1,
              yMajor: 5,
              wave: true,
              series: [{ color: '분홍', values: vals }]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `이전 회와 비교하여 타수가 줄어든 때는 $4$회이고, 가장 많이 늘어난 때는 $3$회이며, 타수가 가장 높은 때는 $3$회($${base + 10}$타)이다.`
        };
      }
    }
  });

  // 묶음 13 (번호 30, 31) - 2단계
  T.push({
    id: 'w42814',
    name: '표를 보고 변화의 정도를 알고 싶은 것 고르기',
    pages: [30, 31],
    level: 2,
    gen(R) {
      const topics = [
        {
          desc: '어느 날 낮의 기온을 조사하여 나타낸 표입니다.',
          title: '낮의 기온',
          headers: ['시각', '오전 10시', '오전 11시', '낮 12시', '오후 1시', '오후 3시'],
          rowTitle: '기온(℃)',
          vals: [6, 14, 12, 18, 8],
          ans: '기온',
          wrongs: ['시각', '날짜', '강수량', '습도']
        },
        {
          desc: '민우네 과수원의 포도 수확량을 조사하여 나타낸 표입니다.',
          title: '포도 수확량',
          headers: ['연도(년)', '2018', '2019', '2020', '2021', '2022'],
          rowTitle: '수확량(kg)',
          vals: [43, 27, 54, 16, 63],
          ans: '수확량',
          wrongs: ['연도', '월', '나무 수', '가격']
        },
        {
          desc: '지민이가 키우는 강낭콩의 키를 조사하여 나타낸 표입니다.',
          title: '강낭콩의 키',
          headers: ['날짜(일)', '1', '3', '5', '7', '9'],
          rowTitle: '키(cm)',
          vals: [3, 5, 8, 12, 15],
          ans: '키',
          wrongs: ['날짜', '무게', '잎의 수', '시간']
        },
        {
          desc: '어느 가게의 요일별 우유 판매량을 조사하여 나타낸 표입니다.',
          title: '우유 판매량',
          headers: ['요일(요일)', '월', '화', '수', '목', '금'],
          rowTitle: '판매량(개)',
          vals: [25, 32, 28, 35, 41],
          ans: '판매량',
          wrongs: ['요일', '시각', '가격', '재고량']
        },
        {
          desc: '도서관의 월별 방문자 수를 조사하여 나타낸 표입니다.',
          title: '도서관 방문자 수',
          headers: ['월(월)', '3', '4', '5', '6', '7'],
          rowTitle: '방문자 수(명)',
          vals: [120, 145, 160, 135, 180],
          ans: '방문자 수',
          wrongs: ['월', '책의 수', '연도', '시간']
        }
      ];
      const t = R.pick(topics);
      const shift = R.int(1, 5);
      const vals = t.vals.map(v => v + shift);
      const ch = H.choices(R, t.ans, t.wrongs);

      return {
        question: `${t.desc} 이 자료에서 변화의 정도를 알고 싶은 것은 무엇인지 고르세요.`,
        figure: {
          tool: 'drawGraphTableE152H',
          input: {
            title: t.title,
            headers: t.headers,
            rows: [[t.rowTitle, ...vals]],
            rowHeader: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${t.headers[0].split('(')[0]}에 따라 변하는 ${t.ans}의 변화 정도를 알고 싶은 자료이다.`
      };
    }
  });

  // 묶음 14 (번호 32, 33) - 2단계
  T.push({
    id: 'w42815',
    name: '수집한 자료를 보고 표 완성하기',
    pages: [32, 33],
    level: 2,
    gen(R) {
      const mode = R.int(1, 2);
      const blankIdx = R.int(0, 4);

      if (mode === 1) {
        const name = R.pick(['서연', '민준', '하윤', '도현', '지우']);
        const fruit = R.pick(['딸기', '사과', '배', '포도', '복숭아']);
        const yStart = R.int(2016, 2019);
        const years = [0, 1, 2, 3, 4].map(i => yStart + i);
        const vals = R.sample([180, 195, 220, 245, 260, 290, 310, 325, 350, 375], 5);

        const lines = [
          `${years[0]}년: ${vals[0]}kg    ${years[1]}년: ${vals[1]}kg`,
          `${years[2]}년: ${vals[2]}kg    ${years[3]}년: ${vals[3]}kg`,
          `${years[4]}년: ${vals[4]}kg`
        ];
        const rowVals = vals.map((v, i) => (i === blankIdx ? '□' : v));
        const ans = vals[blankIdx];

        return {
          question: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}네 농장의 ${fruit} 수확량을 조사한 자료를 보고 표로 나타내려고 합니다. □ 안에 알맞은 수를 쓰세요.`,
          figure: {
            tool: 'drawGraphBoxE151H',
            input: {
              mode: 'boxAndTable',
              box: { lines, align: 'center' },
              table: {
                title: `${fruit} 수확량`,
                headers: ['연도(년)', ...years.map(String)],
                rows: [['수확량(kg)', ...rowVals]],
                rowHeader: true
              }
            }
          },
          answer: ans,
          solution: `조사한 자료에서 ${years[blankIdx]}년의 ${fruit} 수확량은 $${ans}\\text{ kg}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
        };
      } else {
        const plant = R.pick(['식물', '강낭콩', '해바라기', '옥수수']);
        const dStart = R.int(1, 4);
        const days = [0, 1, 2, 3, 4].map(i => dStart + i * 5);
        const base = R.int(40, 60);
        const diffs = R.sample([2, 4, 7, 10, 13, 16, 19], 5).sort((a, b) => a - b);
        const vals = diffs.map(d => base + d);

        const lines = [
          `${days[0]}일: ${vals[0]}cm    ${days[1]}일: ${vals[1]}cm`,
          `${days[2]}일: ${vals[2]}cm    ${days[3]}일: ${vals[3]}cm`,
          `${days[4]}일: ${vals[4]}cm`
        ];
        const rowVals = vals.map((v, i) => (i === blankIdx ? '□' : v));
        const ans = vals[blankIdx];

        return {
          question: `수집한 자료를 보고 날짜별 ${plant}의 키를 표로 나타내려고 합니다. □ 안에 알맞은 수를 쓰세요.`,
          figure: {
            tool: 'drawGraphBoxE151H',
            input: {
              mode: 'boxAndTable',
              box: { lines, align: 'center' },
              table: {
                title: `날짜별 ${plant}의 키`,
                headers: ['날짜(일)', ...days.map(String)],
                rows: [['키(cm)', ...rowVals]],
                rowHeader: true
              }
            }
          },
          answer: ans,
          solution: `수집한 자료에서 ${days[blankIdx]}일의 ${plant}의 키는 $${ans}\\text{ cm}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
        };
      }
    }
  });

  // 묶음 15 (번호 34) - 3단계
  T.push({
    id: 'w42816',
    name: '표를 보고 꺾은선그래프에 점을 찍을 세로 눈금 찾기',
    pages: [34],
    level: 3,
    gen(R) {
      const base = R.pick([50, 60, 70, 80]);
      const vals = R.sample([base + 1, base + 2, base + 3, base + 4, base + 6, base + 7, base + 8, base + 9], 5);
      const dStart = R.int(1, 5);
      const cats = [0, 1, 2, 3, 4].map(i => String(dStart + i));
      const askIdx = R.int(0, 4);
      const askDay = cats[askIdx];
      const ans = vals[askIdx];
      const place = R.pick(['박물관', '미술관', '과학관', '도서관']);

      return {
        question: `날짜별 ${place} 방문자 수를 조사하여 나타낸 표입니다. 표를 보고 물결선을 사용한 꺾은선그래프로 나타낼 때, $${askDay}$일의 방문자 수는 세로 눈금 몇 명과 만나는 자리에 점을 찍어야 하는지 구하세요.`,
        figure: {
          tool: 'drawLineComboE150H',
          input: {
            mode: 'tableAndGraph',
            table: {
              title: `날짜별 ${place} 방문자 수`,
              headers: ['날짜(일)', ...cats],
              rows: [['방문자 수(명)', ...vals]]
            },
            graph: {
              title: `날짜별 ${place} 방문자 수`,
              yLabel: '방문자 수',
              yUnit: '(명)',
              xLabel: '날짜',
              xUnit: '(일)',
              yMin: base,
              yMax: base + 10,
              yStep: 1,
              yMajor: 5,
              wave: true,
              xTicks: cats,
              series: [{ values: [null, null, null, null, null] }]
            }
          }
        },
        answer: ans,
        solution: `표에서 $${askDay}$일의 방문자 수가 $${ans}$명이므로 가로 눈금 $${askDay}$일과 세로 눈금 $${ans}$명이 만나는 자리에 점을 찍어야 한다.`
      };
    }
  });

  // 묶음 16 (번호 35, 36) - 3단계
  T.push({
    id: 'w42817',
    name: '표를 보고 꺾은선그래프를 그리는 데 꼭 필요한 부분의 범위 찾기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const name = R.pick(['세환', '유진', '민재', '서현', '도윤']);
        const mStart = R.int(1, 6);
        const months = [0, 1, 2, 3, 4].map(i => String(mStart + i));
        const minInt = R.int(125, 145);
        const vals = [
          String(minInt),
          (minInt + 0.4).toFixed(1),
          (minInt + 0.8).toFixed(1),
          (minInt + 1.6).toFixed(1),
          (minInt + 2.2).toFixed(1)
        ];
        const maxStr = vals[4];
        const correct = `$${minInt}\\text{ cm}$부터 $${maxStr}\\text{ cm}$까지`;
        const wrongs = [
          `$0\\text{ cm}$부터 $${minInt}\\text{ cm}$까지`,
          `$${vals[1]}\\text{ cm}$부터 $${maxStr}\\text{ cm}$까지`,
          `$${minInt}\\text{ cm}$부터 $${vals[3]}\\text{ cm}$까지`,
          `$${vals[1]}\\text{ cm}$부터 $${vals[3]}\\text{ cm}$까지`,
          `$${minInt - 5}\\text{ cm}$부터 $${(minInt + 5).toFixed(1)}\\text{ cm}$까지`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 키를 조사하여 나타낸 표입니다. 꺾은선그래프를 그리는 데 꼭 필요한 부분은 몇 $\\text{cm}$부터 몇 $\\text{cm}$까지인지 고르세요.`,
          figure: {
            tool: 'drawGraphTableE152H',
            input: {
              title: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 키`,
              headers: ['월(월)', ...months],
              rows: [['키(cm)', ...vals]],
              rowHeader: true
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `표에서 가장 작은 값이 $${minInt}\\text{ cm}$이고 가장 큰 값이 $${maxStr}\\text{ cm}$이므로 꺾은선그래프를 그리는 데 꼭 필요한 부분은 $${minInt}\\text{ cm}$부터 $${maxStr}\\text{ cm}$까지이다.`
        };
      } else {
        const item = R.pick(['장난감', '운동화', '가방', '동화책', '자전거']);
        const mStart = R.int(2, 7);
        const months = [0, 1, 2, 3, 4].map(i => String(mStart + i));
        const minVal = R.pick([250, 350, 450, 550]);
        const maxVal = minVal + 20;
        const rawVals = [minVal + 1, maxVal, minVal + 8, minVal, minVal + 16];
        const vals = R.shuffle(rawVals);

        const correct = `$${minVal}$개부터 $${maxVal}$개까지`;
        const wrongs = [
          `$0$개부터 $${minVal}$개까지`,
          `$${minVal + 1}$개부터 $${maxVal}$개까지`,
          `$${minVal}$개부터 $${minVal + 16}$개까지`,
          `$${minVal + 1}$개부터 $${minVal + 16}$개까지`,
          `$${minVal - 50}$개부터 $${maxVal + 30}$개까지`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `어느 회사에서 월별 ${item} 판매량을 조사하여 나타낸 표입니다. 꺾은선그래프를 그리는 데 꼭 필요한 부분은 몇 개부터 몇 개까지인지 고르세요.`,
          figure: {
            tool: 'drawGraphTableE152H',
            input: {
              title: `${item} 판매량`,
              headers: ['월(월)', ...months],
              rows: [['판매량(개)', ...vals]],
              rowHeader: true
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `표에서 가장 작은 값이 $${minVal}$개이고 가장 큰 값이 $${maxVal}$개이므로 꺾은선그래프를 그리는 데 꼭 필요한 부분은 $${minVal}$개부터 $${maxVal}$개까지이다.`
        };
      }
    }
  });

  // 묶음 17 (번호 37, 38) - 2단계
  T.push({
    id: 'w42818',
    name: '물결선이 있는 꺾은선그래프에서 값과 날짜 읽기',
    pages: [37, 38],
    level: 2,
    gen(R) {
      const month = R.pick([4, 5, 9, 10]);
      const dStart = R.int(5, 15);
      const days = [0, 1, 2, 3, 4].map(i => dStart + i);
      const cats = days.map(String);
      const base = R.pick([14, 16, 18, 20]);
      // yStep = 0.1, yMajor = 0.5, range = 2.0 (base ~ base + 2.0)
      const offsets = R.sample([3, 5, 7, 9, 11, 13, 15, 17, 19], 5);
      const vals = offsets.map(o => Number((base + o * 0.1).toFixed(1)));

      const askType = R.int(1, 2);
      if (askType === 1) {
        // 번호 38 유형: 최고 기온이 가장 높은/낮은 때는 며칠인지(단답)
        const findMax = R.pick([true, false]);
        let targetIdx = 0;
        for (let i = 1; i < 5; i++) {
          if (findMax ? vals[i] > vals[targetIdx] : vals[i] < vals[targetIdx]) {
            targetIdx = i;
          }
        }
        const ans = days[targetIdx];

        return {
          question: `$${month}$월의 어느 지역의 하루 중 최고 기온을 조사하여 나타낸 꺾은선그래프입니다. 최고 기온이 가장 ${findMax ? '높은' : '낮은'} 때는 며칠인지 구하세요.`,
          figure: {
            tool: 'drawLineGraphE151H',
            input: {
              graphs: [
                {
                  title: '하루 중 최고 기온',
                  yLabel: '기온',
                  yUnit: '(℃)',
                  xLabel: '날짜',
                  xUnit: '(일)',
                  categories: cats,
                  yMin: base,
                  yMax: base + 2,
                  yStep: 0.1,
                  yMajor: 0.5,
                  wavy: true,
                  series: [{ color: '분홍', values: vals }]
                }
              ]
            }
          },
          answer: ans,
          solution: `꺾은선그래프에서 점이 가장 ${findMax ? '높은' : '낮은'} 곳에 찍힌 날은 $${ans}$일($${vals[targetIdx].toFixed(1)}$℃)이다.`
        };
      } else {
        // 번호 37 유형: 특정 날짜의 최고 기온 읽기(소수이므로 객관식 또는 자연수 칸 읽기)
        const askIdx = R.int(0, 4);
        const askDay = days[askIdx];
        const correctVal = vals[askIdx].toFixed(1);
        const correct = `$${correctVal}$℃`;
        const wrongNums = Array.from(new Set([
          (vals[askIdx] + 0.1).toFixed(1),
          (vals[askIdx] - 0.1).toFixed(1),
          (vals[askIdx] + 0.2).toFixed(1),
          (vals[askIdx] - 0.2).toFixed(1),
          (vals[askIdx] + 0.5).toFixed(1)
        ])).filter(v => v !== correctVal);
        const ch = H.choices(R, correct, wrongNums.map(w => `$${w}$℃`));

        return {
          question: `$${month}$월의 어느 지역의 하루 중 최고 기온을 조사하여 나타낸 꺾은선그래프입니다. $${month}$월 $${askDay}$일의 하루 중 최고 기온은 몇 도인지 고르세요.`,
          figure: {
            tool: 'drawLineGraphE151H',
            input: {
              graphs: [
                {
                  title: '하루 중 최고 기온',
                  yLabel: '기온',
                  yUnit: '(℃)',
                  xLabel: '날짜',
                  xUnit: '(일)',
                  categories: cats,
                  yMin: base,
                  yMax: base + 2,
                  yStep: 0.1,
                  yMajor: 0.5,
                  wavy: true,
                  series: [{ color: '분홍', values: vals }]
                }
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `세로 눈금 $5$칸이 $0.5$℃이므로 세로 눈금 한 칸은 $0.1$℃를 나타낸다. 따라서 $${month}$월 $${askDay}$일의 최고 기온은 $${correctVal}$℃이다.`
        };
      }
    }
  });

  // 묶음 18 (번호 39, 40) - 4단계
  T.push({
    id: 'w42819',
    name: '꺾은선그래프에서 조사하지 않은 중간 값을 예상하고 이유 설명하기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        // 번호 40 유형: 해바라기의 키 (자연수)
        const plant = R.pick(['해바라기', '옥수수', '강낭콩']);
        const mStart = R.pick([3, 4]);
        const cats = [0, 1, 2, 3, 4, 5].map(i => String(mStart + i));
        const base = R.pick([150, 160]);
        // yStep = 2, yMajor = 10, index 3 (4번째 달) 값을 비워둠
        const v0 = base + 8;
        const v1 = base + 16;
        const v2 = base + 18;
        const v4 = base + 30;
        const v5 = base + 32;
        const midVal = (v2 + v4) / 2; // base + 24

        const askSingle = R.pick([true, false]);
        if (askSingle) {
          return {
            question: `${plant}의 키를 조사하여 나타낸 꺾은선그래프입니다. ${plant}의 키는 $${cats[3]}$월에 몇 $\\text{cm}$ 정도일지($${cats[2]}$월과 $${cats[4]}$월의 중간 값) 예상하여 구하세요.`,
            figure: {
              tool: 'drawLineGraphE150H',
              input: {
                title: `${plant}의 키`,
                yLabel: '키',
                yUnit: '(cm)',
                xLabel: '월',
                xUnit: '(월)',
                yMin: base,
                yMax: base + 34,
                yStep: 2,
                yMajor: 10,
                wave: true,
                xTicks: cats,
                series: [{ values: [v0, v1, v2, null, v4, v5] }]
              }
            },
            answer: midVal,
            solution: `$${cats[2]}$월의 키인 $${v2}\\text{ cm}$와 $${cats[4]}$월의 키인 $${v4}\\text{ cm}$의 중간이 $${midVal}\\text{ cm}$이므로 $${cats[3]}$월의 키는 $${midVal}\\text{ cm}$ 정도일 것이라고 예상할 수 있다.`
          };
        } else {
          const correct = `㉠ $${midVal}$, ㉡ $${v2}$, ㉢ $${v4}$`;
          const wrongs = [
            `㉠ $${midVal + 2}$, ㉡ $${v2}$, ㉢ $${v4}$`,
            `㉠ $${midVal}$, ㉡ $${v1}$, ㉢ $${v4}$`,
            `㉠ $${midVal}$, ㉡ $${v2}$, ㉢ $${v5}$`,
            `㉠ $${v2 + 2}$, ㉡ $${v2}$, ㉢ $${v4}$`,
            `㉠ $${midVal - 2}$, ㉡ $${v1}$, ㉢ $${v5}$`
          ];
          const ch = H.choices(R, correct, wrongs);

          return {
            question: `${plant}의 키를 조사하여 나타낸 꺾은선그래프입니다. $${cats[3]}$월의 ${plant}의 키를 예상한 글에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
            figure: {
              tool: 'drawLineGraphE150H',
              input: {
                title: `${plant}의 키`,
                yLabel: '키',
                yUnit: '(cm)',
                xLabel: '월',
                xUnit: '(월)',
                yMin: base,
                yMax: base + 34,
                yStep: 2,
                yMajor: 10,
                wave: true,
                xTicks: cats,
                series: [{ values: [v0, v1, v2, null, v4, v5] }],
                bottomBox: {
                  lines: [
                    `[예상] ${cats[3]}월의 키는 ( ㉠ )cm 정도일 것입니다.`,
                    `[이유] ${cats[2]}월의 키인 ( ㉡ )cm와 ${cats[4]}월의 키인`,
                    `       ( ㉢ )cm의 중간 값이기 때문입니다.`
                  ]
                }
              }
            },
            choices: ch.choices,
            answer: ch.answer,
            solution: `$${cats[2]}$월의 키인 $${v2}\\text{ cm}$(㉡)와 $${cats[4]}$월의 키인 $${v4}\\text{ cm}$(㉢)의 중간이 $${midVal}\\text{ cm}$(㉠)이다.`
          };
        }
      } else {
        // 번호 39 유형: 다혜의 체온 (소수)
        const name = R.pick(['다혜', '민서', '지호', '수아', '현우']);
        const cats = ['월', '화', '수', '목', '금', '토'];
        // yMin = 36.5, yMax = 38.5, yStep = 0.1, yMajor = 0.5
        const shift = R.pick([0, 0.1, 0.2]);
        const v0 = Number((36.6 + shift).toFixed(1));
        const v1 = Number((37.0 + shift).toFixed(1));
        const v2 = Number((37.6 + shift).toFixed(1));
        const v4 = Number((38.2 + shift).toFixed(1));
        const v5 = Number((37.7 + shift).toFixed(1));
        const midVal = Number(((v2 + v4) / 2).toFixed(1)); // 37.9 + shift

        const correct = `㉠ $${midVal.toFixed(1)}$, ㉡ $${v2.toFixed(1)}$, ㉢ $${v4.toFixed(1)}$`;
        const wrongs = [
          `㉠ $${(midVal + 0.1).toFixed(1)}$, ㉡ $${v2.toFixed(1)}$, ㉢ $${v4.toFixed(1)}$`,
          `㉠ $${(midVal - 0.1).toFixed(1)}$, ㉡ $${v2.toFixed(1)}$, ㉢ $${v4.toFixed(1)}$`,
          `㉠ $${midVal.toFixed(1)}$, ㉡ $${v1.toFixed(1)}$, ㉢ $${v4.toFixed(1)}$`,
          `㉠ $${midVal.toFixed(1)}$, ㉡ $${v2.toFixed(1)}$, ㉢ $${v5.toFixed(1)}$`,
          `㉠ $${(midVal + 0.2).toFixed(1)}$, ㉡ $${v1.toFixed(1)}$, ㉢ $${v5.toFixed(1)}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `${name}의 체온을 조사하여 나타낸 꺾은선그래프입니다. 목요일의 ${name}의 체온을 예상한 글에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawLineGraphE151H',
            input: {
              graphs: [
                {
                  title: `${name}의 체온`,
                  yLabel: '체온',
                  yUnit: '(℃)',
                  xLabel: '요일',
                  xUnit: '(요일)',
                  categories: cats,
                  yMin: 36.5,
                  yMax: 38.5,
                  yStep: 0.1,
                  yMajor: 0.5,
                  wavy: true,
                  series: [{ values: [v0, v1, v2, null, v4, v5] }]
                }
              ],
              bottomBox: {
                lines: [
                  `[예상] 목요일의 체온은 ( ㉠ )℃ 정도일 것입니다.`,
                  `[이유] 수요일의 체온인 ( ㉡ )℃와 금요일의 체온인`,
                  `       ( ㉢ )℃의 중간 값이기 때문입니다.`
                ]
              }
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `수요일의 체온인 $${v2.toFixed(1)}$℃(㉡)와 금요일의 체온인 $${v4.toFixed(1)}$℃(㉢)의 중간이 $${midVal.toFixed(1)}$℃(㉠)이므로 목요일에는 $${midVal.toFixed(1)}$℃ 정도일 것이라고 예상할 수 있다.`
        };
      }
    }
  });

  return {
    unit: 'w428',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w428',e)}}
