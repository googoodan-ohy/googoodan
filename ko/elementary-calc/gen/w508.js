// ---- w508
if(!CALLS['w508']){CALLS['w508']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1: 번호 1, 2 (2단계)
  T.push({
    id: 'w50801',
    name: '그림에서 서로 대응하는 두 양 찾기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const items = [
        {
          kind: '꽃', main: '꽃의 수', sub: '꽃잎의 수',
          w: ['꽃의 수와 꽃잎의 색', '꽃의 수와 줄기의 모양', '꽃잎의 색과 줄기의 길이', '꽃의 크기와 잎의 모양', '줄기의 길이와 꽃잎의 색']
        },
        {
          kind: '바구니', main: '바구니의 수', sub: '과일의 수',
          w: ['바구니의 수와 바구니의 색', '과일의 색과 바구니의 모양', '바구니의 크기와 과일의 맛', '바구니의 색과 과일의 크기', '바구니의 모양과 과일의 색']
        },
        {
          kind: '접시', main: '접시의 수', sub: '음식의 수',
          w: ['접시의 수와 접시의 색', '접시의 모양과 음식의 맛', '접시의 크기와 음식의 색', '접시의 색과 접시의 모양', '음식의 모양과 접시의 크기']
        },
        {
          kind: '책상', main: '책상의 수', sub: '의자의 수',
          w: ['책상의 수와 책상의 색', '책상의 모양과 의자의 색', '책상의 크기와 바닥의 색', '의자의 색과 책상의 높이', '책상의 높이와 의자의 모양']
        },
        {
          kind: '원탁', main: '탁자의 수', sub: '의자의 수',
          w: ['탁자의 수와 탁자의 색', '탁자의 모양과 의자의 색', '탁자의 크기와 바닥의 모양', '의자의 높이와 탁자의 색', '탁자의 색과 의자의 모양']
        }
      ];
      const it = R.pick(items);
      const count = R.int(3, 5);
      const subCount = R.int(3, 6);
      const color = R.pick(['분홍', '노랑', '파랑', '초록', '주황']);
      const askCorrect = R.int(0, 1) === 1;

      if (askCorrect) {
        const correct = `${it.main}${H.josa(it.main, '과와')} ${it.sub}`;
        const ch = H.choices(R, correct, it.w);
        return {
          question: '그림에서 서로 대응하는 두 양끼리 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawCorrespItemsE162H',
            input: { mode: 'rowItems', kind: it.kind, count, subCount, color }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${it.main}${H.josa(it.main, '이가')} 변함에 따라 ${it.sub}도 일정하게 변하므로 서로 대응하는 두 양이다.`
        };
      } else {
        const wrong = R.pick(it.w);
        const rights = [
          `${it.main}${H.josa(it.main, '과와')} ${it.sub}`,
          `${it.sub}${H.josa(it.sub, '과와')} ${it.main}`,
          `놓인 ${it.main}${H.josa(it.main, '과와')} 전체 ${it.sub}`,
          `전체 ${it.sub}${H.josa(it.sub, '과와')} 놓인 ${it.main}`,
          `늘어난 ${it.main}${H.josa(it.main, '과와')} 늘어난 ${it.sub}`
        ];
        const ch = H.choices(R, wrong, rights);
        return {
          question: '그림에서 서로 대응하는 두 양끼리 짝 지은 것이 아닌 것을 고르세요.',
          figure: {
            tool: 'drawCorrespItemsE162H',
            input: { mode: 'rowItems', kind: it.kind, count, subCount, color }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${wrong}${H.josa(wrong, '은는')} 한쪽이 변할 때 다른 쪽이 일정하게 변하지 않으므로 서로 대응하는 두 양이 아니다.`
        };
      }
    }
  });

  // 묶음 2: 번호 3, 4, 5, 6 (2단계)
  T.push({
    id: 'w50802',
    name: '표를 보고 나이의 차로 대응 관계 찾기',
    pages: [3, 4, 5, 6],
    level: 2,
    gen(R) {
      const names = ['정윤이', '민우', '지호', '서준이', '하은이', '수아', '도윤이'];
      const name = R.pick(names);
      const isParent = R.int(0, 1) === 1;
      const elder = isParent ? R.pick(['어머니', '아버지', '삼촌', '이모']) : R.pick(['형', '오빠', '누나', '언니']);
      const diff = isParent ? R.int(25, 34) : R.int(2, 7);
      const start = R.int(9, 13);
      const r1 = [`${name}의 나이(살)`];
      const r2 = [`${elder}의 나이(살)`];
      for (let i = 0; i < 5; i++) {
        r1.push(start + i);
        r2.push(start + i + diff);
      }
      return {
        question: `${name}의 나이와 ${elder}의 나이 사이의 대응 관계를 나타낸 표입니다. 설명을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawCorrespTableE162H',
          input: {
            mode: 'hTable',
            rows: [r1, r2],
            boxLines: [`${elder}의 나이는 ${name}의 나이보다 [□]살 더 많습니다.`]
          }
        },
        answer: diff,
        solution: `$${start + diff} - ${start} = ${diff}$이므로 ${elder}의 나이는 ${name}의 나이보다 $${diff}$살 더 많다.`
      };
    }
  });

  // 묶음 3 (가): 번호 7 (3단계) - 차가 일정한 표 채우기
  T.push({
    id: 'w50803',
    name: '나이 대응표를 보고 빈칸 채우기',
    pages: [7],
    level: 3,
    gen(R) {
      const elders = ['오빠', '형', '언니', '누나'];
      const youngers = ['선아', '민지', '준서', '다은이', '시우', '예린이'];
      const elder = R.pick(elders);
      const younger = R.pick(youngers);
      const diff = R.int(2, 6);
      const start = R.int(11, 15);
      const r1 = [`${elder}의 나이(살)`];
      const r2 = [`${younger}의 나이(살)`];
      for (let i = 0; i < 5; i++) {
        r1.push(start + i);
        if (i < 2) r2.push(start + i - diff);
      }
      r2.push('㉠', '㉡', '㉢');
      const a1 = start + 2 - diff;
      const a2 = start + 3 - diff;
      const a3 = start + 4 - diff;
      const correct = `$${a1}$, $${a2}$, $${a3}$`;
      const wrongs = [
        `$${a1 - 1}$, $${a2 - 1}$, $${a3 - 1}$`,
        `$${a1 + 1}$, $${a2 + 1}$, $${a3 + 1}$`,
        `$${a1 + 2}$, $${a2 + 2}$, $${a3 + 2}$`,
        `$${a1}$, $${a2 + 1}$, $${a3 + 2}$`,
        `$${a1 - 2}$, $${a2 - 2}$, $${a3 - 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${elder}의 나이와 ${younger}의 나이 사이의 대응 관계를 표로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableE163H',
          input: { layout: 'rowHeader', rows: [r1, r2], headerColor: R.pick(['주황', '노랑', '파랑', '초록', '분홍']) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${younger}의 나이는 ${elder}의 나이보다 $${diff}$살 적으므로 ㉠은 $${a1}$, ㉡은 $${a2}$, ㉢은 $${a3}$이다.`
      };
    }
  });

  // 묶음 3 (나): 번호 8 (3단계) - 배수 관계인 표 채우기
  T.push({
    id: 'w50804',
    name: '배수 관계인 대응표를 보고 빈칸 채우기',
    pages: [8],
    level: 3,
    gen(R) {
      const pairs = [
        ['쿠키의 수(개)', '달걀의 수(개)'],
        ['케이크의 수(개)', '딸기의 수(개)'],
        ['상자의 수(개)', '사과의 수(개)'],
        ['봉지의 수(개)', '사탕의 수(개)'],
        ['모둠의 수(모둠)', '공책의 수(권)']
      ];
      const [h1, h2] = R.pick(pairs);
      const ratio = R.int(2, 5);
      const step = R.pick([2, 3, 4, 5]);
      const topDown = R.int(0, 1) === 1;
      const b1 = step * 1;
      const b2 = step * 2;
      const b3 = step * 3;
      const b4 = step * 4;
      let r1, r2, a1, a2, a3;
      if (topDown) {
        r1 = [h1, b1 * ratio, b2 * ratio, b3 * ratio, b4 * ratio, '……'];
        r2 = [h2, b1, '㉠', '㉡', '㉢', '……'];
        a1 = b2; a2 = b3; a3 = b4;
      } else {
        r1 = [h1, b1, b2, b3, b4, '……'];
        r2 = [h2, b1 * ratio, '㉠', '㉡', '㉢', '……'];
        a1 = b2 * ratio; a2 = b3 * ratio; a3 = b4 * ratio;
      }
      const correct = `$${a1}$, $${a2}$, $${a3}$`;
      const d = topDown ? step : step * ratio;
      const wrongs = [
        `$${a1 + d}$, $${a2 + d}$, $${a3 + d}$`,
        `$${a1 - 1}$, $${a2 - 1}$, $${a3 - 1}$`,
        `$${a1 + 2}$, $${a2 + 2}$, $${a3 + 2}$`,
        `$${a1}$, $${a2 + 2}$, $${a3 + 4}$`,
        `$${a1 + 5}$, $${a2 + 5}$, $${a3 + 5}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${h1.replace(/\(.*\)/, '')}${H.josa(h1.replace(/\(.*\)/, ''), '과와')} ${h2.replace(/\(.*\)/, '')} 사이의 대응 관계를 표로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableE163H',
          input: { layout: 'rowHeader', rows: [r1, r2], headerColor: R.pick(['주황', '노랑', '파랑', '초록', '분홍']) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `표의 대응 관계에 따라 빈칸에 알맞은 수는 차례로 ㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3}$이다.`
      };
    }
  });

  // 묶음 4: 번호 9 (3단계)
  T.push({
    id: 'w50805',
    name: '두 양 사이의 배수 대응 관계 문장 완성하기',
    pages: [9],
    level: 3,
    gen(R) {
      const pairs = [
        ['쿠키', '달걀', '개'],
        ['사탕', '봉지', '개'],
        ['꽃잎', '꽃', '장'],
        ['바퀴', '자전거', '개'],
        ['다리', '의자', '개'],
        ['딸기', '케이크', '개']
      ];
      const [big, small, unit] = R.pick(pairs);
      const ratio = R.int(2, 6);
      const s = R.int(1, 3);
      const r1 = [`${big}의 수(${unit})`];
      const r2 = [`${small}의 수(개)`];
      for (let i = 0; i < 4; i++) {
        const v = (s + i) * (ratio <= 3 ? 5 : 2);
        r2.push(v);
        r1.push(v * ratio);
      }
      r1.push('……');
      r2.push('……');
      const correct = `㉠ ${big}, ㉡ ${small}`;
      const wrongs = [
        `㉠ ${small}, ㉡ ${big}`,
        `㉠ ${big}, ㉡ ${big}`,
        `㉠ ${small}, ㉡ ${small}`,
        `㉠ ${big}, ㉡ ${ratio}`,
        `㉠ ${small}, ㉡ ${ratio}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${big}의 수와 ${small}의 수 사이의 대응 관계를 나타낸 표입니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCorrespTableE162H',
          input: {
            mode: 'hTable',
            rows: [r1, r2],
            boxLines: [`[㉠]의 수는 [㉡]의 수의 ${ratio}배입니다.`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${big}의 수는 ${small}의 수의 $${ratio}$배이므로 ㉠은 ${big}, ㉡은 ${small}이다.`
      };
    }
  });

  // 묶음 5: 번호 10 (3단계)
  T.push({
    id: 'w50806',
    name: '합이 일정한 두 양의 대응 관계 찾기',
    pages: [10],
    level: 3,
    gen(R) {
      const scenarios = [
        {
          desc: '하루의 시간 중에서 낮의 길이와 밤의 길이',
          h1: '낮의 길이(시간)', h2: '밤의 길이(시간)',
          unit: '시간', sum: 24, start: R.int(8, 11)
        },
        {
          desc: '전체 학생 중에서 남학생 수와 여학생 수',
          h1: '남학생 수(명)', h2: '여학생 수(명)',
          unit: '명', sum: R.int(24, 30), start: R.int(10, 13)
        },
        {
          desc: '바구니에 담긴 빨간 공의 수와 파란 공의 수',
          h1: '빨간 공의 수(개)', h2: '파란 공의 수(개)',
          unit: '개', sum: R.int(18, 25), start: R.int(6, 9)
        },
        {
          desc: '리본을 자른 두 도막의 길이',
          h1: '긴 도막(cm)', h2: '짧은 도막(cm)',
          unit: 'cm', sum: R.int(30, 50), start: R.int(16, 20)
        },
        {
          desc: '읽은 쪽수와 남은 쪽수',
          h1: '읽은 쪽수(쪽)', h2: '남은 쪽수(쪽)',
          unit: '쪽', sum: R.int(40, 60), start: R.int(15, 22)
        }
      ];
      const sc = R.pick(scenarios);
      if (sc.h1.endsWith('(cm)')) {
        sc.sum = Math.max(sc.start + 4, Math.min(sc.sum, 2 * sc.start - 1));
      }
      const r1 = [sc.h1];
      const r2 = [sc.h2];
      for (let i = 0; i < 5; i++) {
        const v1 = sc.start + i;
        r1.push(v1);
        r2.push(sc.sum - v1);
      }
      const n1 = sc.h1.replace(/\(.*\)/, '');
      const n2 = sc.h2.replace(/\(.*\)/, '');
      return {
        question: `${sc.desc} 사이의 대응 관계를 나타낸 표입니다. 설명을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawCorrespTableE162H',
          input: {
            mode: 'hTable',
            rows: [r1, r2],
            boxLines: [`${n1}${H.josa(n1, '과와')} ${n2}의 합은 [□]${sc.unit}입니다.`]
          }
        },
        answer: sc.sum,
        solution: `$${sc.start} + ${sc.sum - sc.start} = ${sc.sum}$이므로 ${n1}${H.josa(n1, '과와')} ${n2}의 합은 항상 $${sc.sum}$이다.`
      };
    }
  });

  // 묶음 6: 번호 11, 12 (3단계)
  T.push({
    id: 'w50807',
    name: '다각형의 수와 변의 수 사이의 대응 관계 찾기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const shapes = [
        ['삼각형', 3],
        ['사각형', 4],
        ['오각형', 5],
        ['육각형', 6],
        ['칠각형', 7],
        ['팔각형', 8]
      ];
      const [name, sides] = R.pick(shapes);
      const s = R.int(1, 3);
      const r1 = [`${name}의 수(개)`];
      const r2 = [`${name}의 변의 수(개)`];
      for (let i = 0; i < 5; i++) {
        const n = s + i;
        r1.push(n);
        r2.push(n * sides);
      }
      const correct = `${name}의 변의 수는 ${name}의 수의 $${sides}$배입니다.`;
      const wrongs = [
        `${name}의 변의 수는 ${name}의 수보다 $${sides - 1}$ 큽니다.`,
        `${name}의 변의 수는 ${name}의 수를 $${sides}$${H.josa(sides, '으로')} 나눈 몫입니다.`,
        `${name}의 수는 ${name}의 변의 수의 $${sides}$배입니다.`,
        `${name}의 변의 수는 ${name}의 수보다 $${sides}$ 작습니다.`,
        `${name}의 변의 수는 ${name}의 수의 $${sides + 1}$배입니다.`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${name}의 수와 ${name}의 변의 수 사이의 대응 관계를 나타낸 표입니다. 두 양 사이의 대응 관계로 알맞은 것을 고르세요.`,
        figure: {
          tool: 'drawTableE163H',
          input: { layout: 'rowHeader', rows: [r1, r2], headerColor: R.pick(['주황', '노랑', '파랑', '초록', '분홍']) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${name}${H.josa(name, '이가')} $1$개 늘어날 때마다 변의 수는 $${sides}$개씩 늘어나므로 ${name}의 변의 수는 ${name}의 수의 $${sides}$배이다.`
      };
    }
  });

  // 묶음 7: 번호 13 (3단계)
  T.push({
    id: 'w50808',
    name: '상자의 수와 무게의 대응 관계로 상자 수 구하기',
    pages: [13],
    level: 3,
    gen(R) {
      const items = [
        ['초콜릿', '상자'],
        ['과자', '상자'],
        ['젤리', '상자'],
        ['쿠키', '상자'],
        ['사탕', '상자']
      ];
      const [item, unit] = R.pick(items);
      const unitW = R.pick([110, 120, 130, 140, 160]);
      const count = R.int(5, 9);
      const totalW = unitW * count;
      return {
        question: `${item}${H.josa(item, '이가')} 한 ${unit}에 $${unitW}\\text{ g}$입니다. ${item} ${unit}의 수와 ${item}의 무게 사이의 대응 관계를 이용하여 ${item}의 무게가 $${totalW}\\text{ g}$일 때, ${item}${H.josa(item, '은는')} 몇 ${unit}인지 구하세요.`,
        answer: count,
        solution: `${item}의 무게는 ${unit}의 수의 $${unitW}$배이므로 $${totalW} \\div ${unitW} = ${count}$(${unit})이다.`
      };
    }
  });

  // 묶음 8: 번호 14 (4단계)
  T.push({
    id: 'w50809',
    name: '봉지의 수와 무게의 대응 관계로 봉지 수 구하기',
    pages: [14],
    level: 4,
    gen(R) {
      const items = [
        ['사탕', '봉지'],
        ['방울토마토', '봉지'],
        ['귤', '봉지'],
        ['밤', '봉지'],
        ['땅콩', '봉지']
      ];
      const [item, unit] = R.pick(items);
      const unitW = R.pick([150, 180, 220, 250, 350]);
      const count = R.int(6, 12);
      const totalW = unitW * count;
      return {
        question: `${item}${H.josa(item, '이가')} 한 ${unit}에 $${unitW}\\text{ g}$입니다. ${item} ${unit}의 수와 ${item}의 무게 사이의 대응 관계를 이용하여 ${item}${H.josa(item, '이가')} $${totalW}\\text{ g}$일 때, ${item}${H.josa(item, '은는')} 몇 ${unit}인지 구하세요.`,
        answer: count,
        solution: `${item}의 무게는 ${unit}의 수의 $${unitW}$배이므로 $${totalW} \\div ${unitW} = ${count}$(${unit})이다.`
      };
    }
  });

  // 묶음 9: 번호 15, 16, 17, 18 (3단계)
  T.push({
    id: 'w50810',
    name: '물건의 수와 부분의 수 사이의 대응 관계 설명하기',
    pages: [15, 16, 17, 18],
    level: 3,
    gen(R) {
      const kinds = [
        { kind: '꽃', main: '꽃', unit: '송이', sub: '꽃잎', subUnit: '장', subCount: R.int(4, 7) },
        { kind: '바구니', main: '바구니', unit: '개', sub: '과일', subUnit: '개', subCount: R.int(3, 6) },
        { kind: '접시', main: '접시', unit: '개', sub: '음식', subUnit: '개', subCount: R.int(3, 6) },
        { kind: '책상', main: '책상', unit: '개', sub: '의자', subUnit: '개', subCount: 2 },
        { kind: '원탁', main: '원탁', unit: '개', sub: '의자', subUnit: '개', subCount: R.int(3, 5) }
      ];
      const it = R.pick(kinds);
      const count = R.int(3, 5);
      const k = it.subCount;
      const correct = `㉠ $${k}$, ㉡ $${k}$`;
      const wrongs = [
        `㉠ $${k}$, ㉡ $${k * count}$`,
        `㉠ $${count}$, ㉡ $${k}$`,
        `㉠ $${k + 1}$, ㉡ $${k + 1}$`,
        `㉠ $${k - 1}$, ㉡ $${k - 1}$`,
        `㉠ $${k * 2}$, ㉡ $${k}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${it.main}의 수와 ${it.sub}의 수 사이에 어떤 대응 관계가 있는지 알아보려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCorrespItemsE162H',
          input: {
            mode: 'rowItems',
            kind: it.kind,
            count,
            subCount: k,
            color: R.pick(['분홍', '노랑', '파랑', '초록', '주황']),
            boxLines: [
              `• ${it.main}${H.josa(it.main, '이가')} 1${it.unit}씩 늘어날 때마다 ${it.sub}의 수는 [㉠]${it.subUnit}씩 늘어납니다.`,
              `• ${it.sub}의 수는 ${it.main}의 수의 [㉡]배입니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${it.main}${H.josa(it.main, '이가')} $1$${it.unit}씩 늘어날 때마다 ${it.sub}의 수는 $${k}$${it.subUnit}씩 늘어나므로 ${it.sub}의 수는 ${it.main}의 수의 $${k}$배이다.`
      };
    }
  });

  // 묶음 10, 11: 번호 19, 20 (2단계)
  T.push({
    id: 'w50811',
    name: '실생활에서 두 양 사이의 배수 대응 관계 쓰기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const animals = [
        ['사슴벌레', '다리', 6],
        ['잠자리', '날개', 4],
        ['개미', '다리', 6],
        ['거미', '다리', 8],
        ['문어', '다리', 8],
        ['강아지', '다리', 4],
        ['고양이', '다리', 4],
        ['병아리', '다리', 2],
        ['오리', '다리', 2],
        ['세발자전거', '바퀴', 3],
        ['두발자전거', '바퀴', 2],
        ['자동차', '바퀴', 4],
        ['오토바이', '바퀴', 2],
        ['사람', '손가락', 10],
        ['사람', '눈', 2],
        ['무당벌레', '다리', 6],
        ['벌', '다리', 6],
        ['타조', '다리', 2],
        ['소', '다리', 4],
        ['말', '다리', 4],
        ['사자', '다리', 4]
      ];
      const [main, part, k] = R.pick(animals);
      return {
        question: `${main} 하나에는 ${part}가 ${k}개 있습니다. ${main}의 수와 ${part}의 수 사이의 대응 관계를 나타낸 문장에서 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawCorrespDiagramE162H',
          input: {
            mode: 'box',
            lines: [`${part}의 수는 ${main}의 수의 [□]배입니다.`]
          }
        },
        answer: k,
        solution: `${main} 하나에 ${part}${H.josa(part, '이가')} $${k}$개씩 있으므로 ${part}의 수는 ${main}의 수의 $${k}$배이다.`
      };
    }
  });

  // 묶음 12: 번호 21, 22 (3단계)
  T.push({
    id: 'w50812',
    name: '실생활 정보에서 서로 대응하는 두 양의 관계 찾기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const examples = [
        ['자동차', '1초에 15 m 이동', '자동차가 달린 거리는 걸린 시간의 15배입니다.'],
        ['강아지', '1마리의 다리 4개', '강아지 다리의 수는 강아지 수의 4배입니다.'],
        ['공책', '1권에 800원', '공책의 값은 공책 수의 800배입니다.']
      ];
      const targets = [
        { item: '주스', sub: '주스병', prop: '양', info: (v) => `1병에 ${v} mL`, vals: [180, 200, 210, 250, 300] },
        { item: '사과', sub: '사과', prop: '무게', info: (v) => `1개에 ${v} g`, vals: [200, 220, 250, 280, 300] },
        { item: '우유', sub: '우유갑', prop: '양', info: (v) => `1갑에 ${v} mL`, vals: [180, 200, 250, 500] },
        { item: '초콜릿', sub: '상자', prop: '무게', info: (v) => `1상자에 ${v} g`, vals: [120, 150, 180, 240] },
        { item: '리본', sub: '도막', prop: '길이', info: (v) => `1도막에 ${v} cm`, vals: [15, 25, 30, 45] }
      ];
      const ex = R.pick(examples);
      const tg = R.pick(targets);
      const val = R.pick(tg.vals);
      const correct = `㉠ ${tg.item}, ㉡ $${val}$`;
      const wrongs = [
        `㉠ ${tg.item}, ㉡ $${val + 10}$`,
        `㉠ ${ex[0]}, ㉡ $${val}$`,
        `㉠ ${tg.item}, ㉡ $1$`,
        `㉠ ${ex[0]}, ㉡ $${val + 10}$`,
        `㉠ ${tg.item}, ㉡ $${val - 10}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '[보기]와 같이 서로 관계가 있는 두 양을 찾아 대응 관계를 나타내려고 합니다. ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCorrespTableE162H',
          input: {
            mode: 'hTable',
            rows: [[`보기 : ${ex[0]}`, ex[1]], [tg.item, tg.info(val)]],
            boxLines: [ex[2], `[㉠]의 ${tg.prop}${H.josa(tg.prop, '은는')} ${tg.sub}의 수의 [㉡]배입니다.`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${tg.item}의 ${tg.prop}${H.josa(tg.prop, '은는')} ${tg.sub}의 수의 $${val}$배이므로 ㉠은 ${tg.item}, ㉡은 $${val}$이다.`
      };
    }
  });

  // 묶음 13: 번호 23, 24 (3단계)
  T.push({
    id: 'w50813',
    name: '이어 붙인 그림과 누름못의 수 대응표 완성하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const pinsPerEdge = 2;
      const isPinboard = R.int(0, 1) === 1;
      const c1 = 1 * pinsPerEdge + pinsPerEdge;
      const c2 = 2 * pinsPerEdge + pinsPerEdge;
      const c3 = 3 * pinsPerEdge + pinsPerEdge;
      const c4 = 4 * pinsPerEdge + pinsPerEdge;
      if (isPinboard) {
        const correct = `$${c2}$, $${c3}$, $${c4}$`;
        const wrongs = [
          `$${c2 - 1}$, $${c3 - 1}$, $${c4 - 1}$`,
          `$${c2 + 1}$, $${c3 + 1}$, $${c4 + 1}$`,
          `$${c1 * 2}$, $${c1 * 3}$, $${c1 * 4}$`,
          `$${c2}$, $${c3 + 1}$, $${c4 + 2}$`,
          `$${c2 + 2}$, $${c3 + 2}$, $${c4 + 2}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '미술 시간에 그린 그림을 전시하기 위해 그림에 누름못을 꽂아서 게시판에 겹치게 이어 붙이고 있습니다. 표의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawCorrespItemsE162H',
            input: {
              mode: 'pinboard',
              count: 4,
              pinsPerEdge,
              table: { rows: [
                ['그림의 수(장)', 1, 2, 3, 4, '……'],
                ['누름못의 수(개)', c1, '㉠', '㉡', '㉢', '……']
              ] }
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `그림이 $1$장씩 늘어날 때마다 누름못은 $${pinsPerEdge}$개씩 더 필요하므로 ㉠은 $${c2}$, ㉡은 $${c3}$, ㉢은 $${c4}$이다.`
        };
      } else {
        const items = [
          ['철봉 대의 수(개)', '철봉 기둥의 수(개)'],
          ['울타리 칸의 수(칸)', '울타리 기둥의 수(개)'],
          ['징검다리 구간 수(군데)', '디딤돌의 수(개)'],
          ['가로수 사이 간격 수(군데)', '가로수의 수(그루)'],
          ['텐트 칸의 수(칸)', '지지대 기둥의 수(개)']
        ];
        const [h1, h2] = R.pick(items);
        const add = R.int(1, 2);
        const a1 = 1 + add, a2 = 2 + add, a3 = 3 + add, a4 = 4 + add;
        const correct = `$${a1}$, $${a2}$, $${a3}$, $${a4}$`;
        const wrongs = [
          `$${a1 - 1}$, $${a2 - 1}$, $${a3 - 1}$, $${a4 - 1}$`,
          `$${a1 + 1}$, $${a2 + 1}$, $${a3 + 1}$, $${a4 + 1}$`,
          `$2$, $4$, $6$, $8$`,
          `$${a1}$, $${a2 + 1}$, $${a3 + 2}$, $${a4 + 3}$`,
          `$${a1 + 2}$, $${a2 + 2}$, $${a3 + 2}$, $${a4 + 2}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${h1.replace(/\(.*\)/, '')}${H.josa(h1.replace(/\(.*\)/, ''), '과와')} ${h2.replace(/\(.*\)/, '')} 사이에 어떤 대응 관계가 있는지 표로 나타내려고 합니다(첫 칸의 기둥은 $${a1}$개이고, 한 칸씩 늘어날 때마다 기둥이 $1$개씩 늘어납니다). ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawTableE163H',
            input: {
              layout: 'rowHeader',
              rows: [
                [h1, 1, 2, 3, 4, '……'],
                [h2, '㉠', '㉡', '㉢', '㉣', '……']
              ],
              headerColor: R.pick(['주황', '노랑', '파랑', '초록', '분홍'])
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${h2.replace(/\(.*\)/, '')}${H.josa(h2.replace(/\(.*\)/, ''), '은는')} ${h1.replace(/\(.*\)/, '')}보다 $${add}$만큼 더 많으므로 차례로 $${a1}$, $${a2}$, $${a3}$, $${a4}$이다.`
        };
      }
    }
  });

  // 묶음 14: 번호 25, 26 (3단계)
  T.push({
    id: 'w50814',
    name: '겹쳐 붙이기와 자르기에서 두 양의 차와 대소 찾기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const mode = R.pick(['pinboard', 'cutStrip']);
      const swap = R.int(0, 1) === 1;
      if (mode === 'pinboard') {
        const a = swap ? '누름못의 수' : '그림의 수';
        const b = swap ? '그림의 수' : '누름못의 수';
        const cmp = swap ? '큽니다' : '작습니다';
        const wrongCmp = swap ? '작습니다' : '큽니다';
        const correct = `㉠ $1$, ㉡ ${cmp}`;
        const wrongs = [
          `㉠ $1$, ㉡ ${wrongCmp}`,
          `㉠ $2$, ㉡ ${cmp}`,
          `㉠ $2$, ㉡ ${wrongCmp}`,
          `㉠ $3$, ㉡ ${cmp}`,
          `㉠ $3$, ㉡ ${wrongCmp}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '미술 시간에 그린 그림을 전시하기 위해 그림에 누름못을 꽂아서 게시판에 겹치게 이어 붙이고 있습니다. ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawCorrespItemsE162H',
            input: {
              mode: 'pinboard',
              count: R.int(3, 5),
              pinsPerEdge: 1,
              boxLines: [`${a}${H.josa(a, '은는')} ${b}보다 [㉠]만큼 더 [㉡].`]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `그림을 한 줄로 겹치게 이어 붙일 때 위쪽 누름못의 수는 그림의 수보다 $1$만큼 더 크므로 ${a}${H.josa(a, '은는')} ${b}보다 $1$만큼 더 ${cmp}.`
        };
      } else {
        const items = ['종이테이프', '색테이프', '밧줄', '리본', '막대'];
        const item = R.pick(items);
        const a = swap ? '도막의 수' : '자른 횟수';
        const b = swap ? '자른 횟수' : '도막의 수';
        const cmp = swap ? '큽니다' : '작습니다';
        const wrongCmp = swap ? '작습니다' : '큽니다';
        const correct = `㉠ $1$, ㉡ ${cmp}`;
        const wrongs = [
          `㉠ $1$, ㉡ ${wrongCmp}`,
          `㉠ $2$, ㉡ ${cmp}`,
          `㉠ $2$, ㉡ ${wrongCmp}`,
          `㉠ $3$, ㉡ ${cmp}`,
          `㉠ $3$, ㉡ ${wrongCmp}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${item}${H.josa(item, '을를')} 자른 횟수와 도막의 수 사이의 대응 관계를 알아보려고 합니다. ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawCorrespItemsE162H',
            input: {
              mode: 'cutStrip',
              count: R.int(3, 5),
              style: item === '밧줄' ? 'rope' : 'tape',
              boxLines: [`${a}${H.josa(a, '은는')} ${b}보다 [㉠]만큼 더 [㉡].`]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `한 번 자를 때마다 도막이 $1$개씩 늘어나 도막의 수가 자른 횟수보다 $1$만큼 더 크므로 ${a}${H.josa(a, '은는')} ${b}보다 $1$만큼 더 ${cmp}.`
        };
      }
    }
  });

  // 묶음 15: 번호 27 (4단계)
  T.push({
    id: 'w50815',
    name: '사각형 배열에서 두 색 사각형의 수 사이의 대응 관계',
    pages: [27],
    level: 4,
    gen(R) {
      const colorPairs = [
        ['노란색', '초록색', '노랑', '초록'],
        ['파란색', '주황색', '파랑', '주황'],
        ['분홍색', '파란색', '분홍', '파랑'],
        ['초록색', '노란색', '초록', '노랑'],
        ['주황색', '초록색', '주황', '초록']
      ];
      const [c1Name, c2Name, c1, c2] = R.pick(colorPairs);
      const startStep = R.int(1, 3);
      const steps = [startStep, startStep + 1, startStep + 2, startStep + 3];
      const r1 = [`${c1Name} 사각형의 수(개)`];
      const r2 = [`${c2Name} 사각형의 수(개)`];
      for (let i = 0; i < 4; i++) {
        const s = startStep + i;
        r1.push(s);
        r2.push(s + 1);
      }
      r1.push('……');
      r2.push('……');
      return {
        question: `${c1Name} 사각형과 ${c2Name} 사각형으로 규칙적인 배열을 만들고 있습니다. 두 양 사이의 대응 관계를 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawCorrespPatternE162H',
          input: {
            mode: 'shapeSeq',
            kind: 'tileGrid',
            steps,
            color1: c1,
            color2: c2,
            table: { rows: [r1, r2] },
            boxLines: [`${c1Name} 사각형의 수는 ${c2Name} 사각형의 수보다 [□]만큼 더 작습니다.`]
          }
        },
        answer: 1,
        solution: `각 단계에서 ${c1Name} 사각형의 수는 ${c2Name} 사각형의 수보다 $1$개씩 더 적으므로 □ 안에 알맞은 수는 $1$이다.`
      };
    }
  });

  // 묶음 16: 번호 28 (3단계)
  T.push({
    id: 'w50816',
    name: '도형의 배열을 보고 두 도형의 수 사이의 대응 관계 찾기',
    pages: [28],
    level: 3,
    gen(R) {
      const kinds = [
        { kind: 'triCircleV', s1: '삼각형', s2: '원', diff: 1 },
        { kind: 'sqCircleH', s1: '사각형', s2: '원', diff: 1 }
      ];
      const it = R.pick(kinds);
      const c1 = R.pick(['주황', '노랑', '분홍', '초록']);
      const c2 = R.pick(['파랑', '초록', '주황']);
      const start = R.int(1, 2);
      const steps = [start, start + 1, start + 2, start + 3];
      return {
        question: `도형의 배열을 보고 ${it.s1}의 수와 ${it.s2}의 수 사이의 대응 관계를 나타내려고 합니다. □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawCorrespPatternE162H',
          input: {
            mode: 'shapeSeq',
            kind: it.kind,
            steps,
            color1: c1,
            color2: c2,
            boxLines: [`${it.s2}의 수는 ${it.s1}의 수보다 [□]만큼 더 큽니다.`]
          }
        },
        answer: it.diff,
        solution: `${it.s1}${H.josa(it.s1, '이가')} $1$개일 때 ${it.s2}${H.josa(it.s2, '은는')} $2$개, ${it.s1}${H.josa(it.s1, '이가')} $2$개일 때 ${it.s2}${H.josa(it.s2, '은는')} $3$개이므로 ${it.s2}의 수는 ${it.s1}의 수보다 $${it.diff}$만큼 더 크다.`
      };
    }
  });

  // 묶음 17: 번호 29, 30 (4단계)
  T.push({
    id: 'w50817',
    name: '도형의 배열에서 한 도형의 수로 다른 도형의 수 구하기',
    pages: [29, 30],
    level: 4,
    gen(R) {
      const patterns = [
        {
          kind: 'sqCircle', s1: '사각형', s2: '원',
          calc: (n) => n * 2,
          sol: (n, ans) => `원의 수는 사각형의 수의 $2$배이므로 사각형이 $${n}$개일 때 원은 $${n} \\times 2 = ${ans}$(개)이다.`
        },
        {
          kind: 'circleSq', s1: '사각형', s2: '원',
          calc: (n) => n + 1,
          sol: (n, ans) => `원의 수는 사각형의 수보다 $1$개 더 많으므로 사각형이 $${n}$개일 때 원은 $${n} + 1 = ${ans}$(개) 필요하다.`
        }
      ];
      const pt = R.pick(patterns);
      const n = R.int(6, 15);
      const ans = pt.calc(n);
      const c1 = R.pick(['초록', '노랑']);
      const c2 = R.pick(['파랑', '주황', '분홍']);
      return {
        question: `도형의 배열을 보고 ${pt.s1}${H.josa(pt.s1, '이가')} $${n}$개일 때 ${pt.s2}${H.josa(pt.s2, '은는')} 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawCorrespPatternE162H',
          input: {
            mode: 'shapeSeq',
            kind: pt.kind,
            steps: [1, 2, 3, 4],
            color1: c1,
            color2: c2
          }
        },
        answer: ans,
        solution: pt.sol(n, ans)
      };
    }
  });

  // 묶음 18: 번호 31 (4단계)
  T.push({
    id: 'w50818',
    name: '겹쳐 붙인 그림과 누름못의 수 대응표 완성하기 (심화)',
    pages: [31],
    level: 4,
    gen(R) {
      const pinsPerEdge = R.pick([1, 2, 3]);
      const start = R.int(1, 3);
      const s1 = start, s2 = start + 1, s3 = start + 2, s4 = start + 3;
      const c1 = (s1 + 1) * pinsPerEdge;
      const c2 = (s2 + 1) * pinsPerEdge;
      const c3 = (s3 + 1) * pinsPerEdge;
      const c4 = (s4 + 1) * pinsPerEdge;
      const correct = `$${c2}$, $${c3}$, $${c4}$`;
      const wrongs = [
        `$${c2 - 1}$, $${c3 - 1}$, $${c4 - 1}$`,
        `$${c2 + 1}$, $${c3 + 1}$, $${c4 + 1}$`,
        `$${s2 * c1}$, $${s3 * c1}$, $${s4 * c1}$`,
        `$${c2 + pinsPerEdge}$, $${c3 + pinsPerEdge}$, $${c4 + pinsPerEdge}$`,
        `$${c2}$, $${c3 + 1}$, $${c4 + 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '미술 시간에 그린 그림을 전시하기 위해 그림에 누름못을 꽂아서 게시판에 겹치게 이어 붙이고 있습니다. 표의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCorrespItemsE162H',
          input: {
            mode: 'pinboard',
            count: 4,
            pinsPerEdge,
            table: { rows: [
              ['그림의 수(장)', s1, s2, s3, s4, '……'],
              ['누름못의 수(개)', c1, '㉠', '㉡', '㉢', '……']
            ] }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `그림이 $1$장 늘어날 때마다 누름못이 $${pinsPerEdge}$개씩 늘어나므로 ㉠은 $${c2}$, ㉡은 $${c3}$, ㉢은 $${c4}$이다.`
      };
    }
  });

  // 묶음 19: 번호 32 (3단계)
  T.push({
    id: 'w50819',
    name: '종이의 수와 누름못의 수 대응표에서 빈칸 채우기',
    pages: [32],
    level: 3,
    gen(R) {
      const items = ['종이의 수(장)', '그림의 수(장)', '사진의 수(장)', '포스터의 수(장)'];
      const h1 = R.pick(items);
      const step = R.pick([2, 3, 4]);
      const base = step * 2;
      const v1 = base;
      const v2 = base + step;
      const v3 = base + step * 2;
      const v4 = base + step * 3;
      const v5 = base + step * 4;
      const correct = `$${v3}$, $${v4}$, $${v5}$`;
      const wrongs = [
        `$${v3 - 1}$, $${v4 - 1}$, $${v5 - 1}$`,
        `$${v3 + 1}$, $${v4 + 1}$, $${v5 + 1}$`,
        `$${v3 + step}$, $${v4 + step}$, $${v5 + step}$`,
        `$${v1 * 3}$, $${v1 * 4}$, $${v1 * 5}$`,
        `$${v3}$, $${v4 + 1}$, $${v5 + 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${h1.replace(/\(.*\)/, '')}${H.josa(h1.replace(/\(.*\)/, ''), '과와')} 누름못의 수 사이의 대응 관계를 나타낸 표입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            rows: [
              [h1, 1, 2, 3, 4, 5],
              ['누름못의 수(개)', v1, v2, '㉠', '㉡', '㉢']
            ],
            headerColor: R.pick(['주황', '노랑', '파랑', '초록', '분홍'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `누름못의 수가 $${step}$개씩 늘어나므로 ㉠은 $${v3}$, ㉡은 $${v4}$, ㉢은 $${v5}$이다.`
      };
    }
  });

  // 묶음 20: 번호 33, 34, 35 (4단계)
  T.push({
    id: 'w50820',
    name: '두 사람이 모은 돈 사이의 대응 관계를 카드로 식 나타내기',
    pages: [33, 34, 35],
    level: 4,
    gen(R) {
      const pairs = [
        ['형', '동생'],
        ['언니', '동생'],
        ['오빠', '동생'],
        ['누나', '동생']
      ];
      const [elder, younger] = R.pick(pairs);
      const initMoney = R.pick([500, 1000, 1500, 2000, 2500, 3000]);
      const period = R.pick([
        ['다음 주부터 1주일에', 1000],
        ['내일부터 하루에', 500],
        ['내일부터 하루에', 1000],
        ['다음 주부터 1주일에', 2000]
      ]);
      const [pText, saveMoney0] = period;
      const saveMoney = saveMoney0 === initMoney ? (saveMoney0 === 1000 ? 500 : 1000) : saveMoney0;
      const eCard = `${elder} 돈`;
      const yCard = `${younger} 돈`;
      const useMinus = R.int(0, 1) === 1;
      const correct = useMinus
        ? `(${eCard}) $-$ $${initMoney}$ $=$ (${yCard})`
        : `(${yCard}) $+$ $${initMoney}$ $=$ (${eCard})`;
      const wrongs = [
        `(${yCard}) $-$ $${initMoney}$ $=$ (${eCard})`,
        `(${eCard}) $+$ $${initMoney}$ $=$ (${yCard})`,
        `(${eCard}) $-$ $${saveMoney}$ $=$ (${yCard})`,
        `(${yCard}) $+$ $${saveMoney}$ $=$ (${eCard})`,
        `(${eCard}) $\\div$ $${initMoney}$ $=$ (${yCard})`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${elder}${H.josa(elder, '과와')} ${younger}${H.josa(younger, '이가')} 저금을 하려고 합니다. ${elder}${H.josa(elder, '은는')} 가지고 있던 $${initMoney}$원을 먼저 저금통에 넣었고, 두 사람은 ${pText} $${saveMoney}$원씩 저금을 하기로 했습니다. 카드를 골라 두 양 사이의 대응 관계를 식으로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawCorrespDiagramE162H',
          input: {
            mode: 'cardsEq',
            topCards: [eCard, yCard, '+', '−', '×', '÷', '='],
            botCards: [String(initMoney), String(saveMoney), String(initMoney + saveMoney)]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${elder} 돈은 ${younger} 돈보다 항상 $${initMoney}$원 더 많으므로 ${correct}이다.`
      };
    }
  });

  // 묶음 21: 번호 36 (3단계)
  T.push({
    id: 'w50821',
    name: '운동 시간과 소모되는 열량 사이의 대응 관계를 카드로 식 나타내기',
    pages: [36],
    level: 3,
    gen(R) {
      const exercises = ['달리기를', '줄넘기를', '자전거 타기를', '수영을', '산책을'];
      const ex = R.pick(exercises);
      const kcal = R.int(5, 12);
      const tCard = '시간';
      const cCard = '열량';
      const useDiv = R.int(0, 1) === 1;
      const correct = useDiv
        ? `(${cCard}) $\\div$ $${kcal}$ $=$ (${tCard})`
        : `(${tCard}) $\\times$ $${kcal}$ $=$ (${cCard})`;
      const wrongs = [
        `(${tCard}) $\\div$ $${kcal}$ $=$ (${cCard})`,
        `(${cCard}) $\\times$ $${kcal}$ $=$ (${tCard})`,
        `(${cCard}) $-$ $${kcal}$ $=$ (${tCard})`,
        `(${tCard}) $+$ $${kcal}$ $=$ (${cCard})`,
        `(${tCard}) $\\times$ $${kcal * 10}$ $=$ (${cCard})`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${ex} $1$분 동안 하면 열량이 $${kcal}\\text{ kcal}$ 소모된다고 합니다. 카드를 골라 ${tCard}${H.josa(tCard, '과와')} ${cCard} 사이의 대응 관계를 식으로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawCorrespDiagramE162H',
          input: {
            mode: 'cardsEq',
            topCards: [tCard, cCard],
            botCards: ['+', '−', '÷', '×', '=', String(kcal - 2), String(kcal), String(kcal * 10)]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `소모되는 열량은 운동 시간의 $${kcal}$배이므로 ${correct}이다.`
      };
    }
  });

  // 묶음 22: 번호 37, 38 (3단계)
  T.push({
    id: 'w50822',
    name: '물건의 수와 놓은 물건의 수 사이의 대응 관계를 기호로 나타내기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const scenes = [
        { kind: '원탁', mName: '원탁의 수', sName: '의자의 수', baseText: '원탁마다 의자가', unit: '개', base: R.int(2, 4), add: 1 },
        { kind: '책상', mName: '책상의 수', sName: '의자의 수', baseText: '책상마다 의자가', unit: '개', base: 2, add: 1 },
        { kind: '바구니', mName: '바구니의 수', sName: '과일의 수', baseText: '바구니마다 과일이', unit: '개', base: R.int(2, 4), add: R.int(1, 2) },
        { kind: '접시', mName: '접시의 수', sName: '음식의 수', baseText: '접시마다 음식이', unit: '개', base: R.int(2, 4), add: R.int(1, 2) },
        { kind: '꽃', mName: '화분의 수', sName: '꽃잎의 수', baseText: '화분마다 꽃잎이', unit: '장', base: R.int(3, 5), add: 1 }
      ];
      const sc = R.pick(scenes);
      const symPairs = [
        ['△', '○'],
        ['□', '△'],
        ['○', '◇'],
        ['☆', '△']
      ];
      const [s1, s2] = R.pick(symPairs);
      const totalPer = sc.base + sc.add;
      const count = R.int(3, 4);
      const useMul = R.int(0, 1) === 1;
      const correct = useMul
        ? `${s1} × ${totalPer} = ${s2}`
        : `${s2} ÷ ${totalPer} = ${s1}`;
      const wrongs = [
        `${s2} × ${totalPer} = ${s1}`,
        `${s1} ÷ ${totalPer} = ${s2}`,
        `${s1} + ${totalPer} = ${s2}`,
        `${s2} + ${totalPer} = ${s1}`,
        `${s1} × ${totalPer + 1} = ${s2}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림과 같이 ${sc.baseText} $${totalPer}$${sc.unit}씩 있습니다. ${sc.mName}${H.josa(sc.mName, '을를')} ${s1}, ${sc.sName}${H.josa(sc.sName, '을를')} ${s2}라고 할 때, 두 양 사이의 대응 관계를 식으로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawCorrespItemsE162H',
          input: {
            mode: 'rowItems',
            kind: sc.kind,
            count,
            subCount: totalPer,
            color: R.pick(['분홍', '노랑', '파랑', '초록', '주황'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${sc.sName}${H.josa(sc.sName, '은는')} ${sc.mName}의 $${totalPer}$배이므로 ${correct}이다.`
      };
    }
  });

  // 묶음 23: 번호 39, 40 (3단계)
  T.push({
    id: 'w50823',
    name: '표를 보고 두 양 사이의 대응 관계를 기호로 나타내기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const animals = [
        ['개미', '다리', '마리', '개', 6],
        ['문어', '문어 다리', '마리', '개', 8],
        ['거미', '거미 다리', '마리', '개', 8],
        ['잠자리', '날개', '마리', '개', 4],
        ['강아지', '강아지 다리', '마리', '개', 4],
        ['사슴벌레', '다리', '마리', '개', 6],
        ['세발자전거', '바퀴', '대', '개', 3]
      ];
      const [m, s, u1, u2, k] = R.pick(animals);
      const symPairs = [
        ['△', '○'],
        ['□', '△'],
        ['○', '◇'],
        ['☆', '△']
      ];
      const [s1, s2] = R.pick(symPairs);
      const baseNums = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 5).sort((a, b) => a - b);
      const r1 = [`${m}의 수(${u1})`, ...baseNums];
      const r2 = [`${s}의 수(${u2})`, ...baseNums.map((x) => x * k)];
      const addDiff = baseNums[0] * (k - 1);
      const useMul = R.int(0, 1) === 1;
      const correct = useMul
        ? `${s1} × ${k} = ${s2}`
        : `${s2} ÷ ${k} = ${s1}`;
      const wrongs = [
        `${s1} + ${addDiff} = ${s2}`,
        `${s2} + ${addDiff} = ${s1}`,
        `${s2} × ${k} = ${s1}`,
        `${s1} ÷ ${k} = ${s2}`,
        `${s1} × ${k + 2} = ${s2}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `표를 보고 ${m}의 수를 ${s1}, ${s}의 수를 ${s2}라고 할 때, 두 양 사이의 대응 관계를 식으로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            rows: [r1, r2],
            headerColor: R.pick(['주황', '노랑', '파랑', '초록', '분홍'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${s}의 수는 ${m}의 수의 $${k}$배이므로 ${correct}이다.`
      };
    }
  });

  // 묶음 24: 번호 41 (3단계)
  T.push({
    id: 'w50824',
    name: '배수 관계의 대응표를 이용하여 값 구하기',
    pages: [41],
    level: 3,
    gen(R) {
      const items = [
        ['개', '다리', '마리', '개', 4],
        ['고양이', '다리', '마리', '개', 4],
        ['개미', '다리', '마리', '개', 6],
        ['문어', '다리', '마리', '개', 8],
        ['잠자리', '날개', '마리', '개', 4],
        ['세발자전거', '바퀴', '대', '개', 3],
        ['병아리', '다리', '마리', '개', 2]
      ];
      const [m, s, u1, u2, k] = R.pick(items);
      const r1 = [`${m}의 수(${u1})`, 1, 2, 3, 4];
      const r2 = [`${s}의 수(${u2})`, k, k * 2, k * 3, k * 4];
      const ans = R.int(11, 19);
      const total = ans * k;
      return {
        question: `${m}의 수와 ${s}의 수 사이의 관계를 나타낸 표입니다. ${m}의 ${s}의 수가 $${total}$${u2}일 때, ${m}${H.josa(m, '은는')} 모두 몇 ${u1}인지 구하세요.`,
        figure: {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            rows: [r1, r2],
            headerColor: R.pick(['주황', '노랑', '파랑', '초록', '분홍'])
          }
        },
        answer: ans,
        solution: `${s}의 수는 ${m}의 수의 $${k}$배이므로 $${total} \\div ${k} = ${ans}$(${u1})이다.`
      };
    }
  });

  // 묶음 25: 번호 42 (4단계)
  T.push({
    id: 'w50825',
    name: '나이의 차가 일정한 대응표를 이용하여 미래의 나이 구하기',
    pages: [42],
    level: 4,
    gen(R) {
      const children = ['수진이', '민호', '지아', '현우', '유나', '태민이'];
      const parents = ['어머니', '아버지', '삼촌', '이모'];
      const child = R.pick(children);
      const parent = R.pick(parents);
      const start = R.int(9, 13);
      const diff = R.int(26, 35);
      const futureChild = R.int(20, 29);
      const ans = futureChild + diff;
      const r1 = [`${child}의 나이(살)`, start, start + 1, start + 2, start + 3];
      const r2 = [`${parent}의 나이(살)`, start + diff, start + 1 + diff, '', ''];
      return {
        question: `${child}의 나이와 ${parent}의 나이 사이의 대응 관계를 나타낸 표입니다. ${child}${H.josa(child, '이가')} $${futureChild}$살이 되었을 때 ${parent}${H.josa(parent, '은는')} 몇 살이 되는지 구하세요.`,
        figure: {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            rows: [r1, r2],
            headerColor: R.pick(['주황', '노랑', '파랑', '초록', '분홍'])
          }
        },
        answer: ans,
        solution: `${parent}의 나이는 ${child}의 나이보다 $${start + diff} - ${start} = ${diff}$(살) 더 많으므로 ${child}${H.josa(child, '이가')} $${futureChild}$살일 때 ${parent}${H.josa(parent, '은는')} $${futureChild} + ${diff} = ${ans}$(살)이다.`
      };
    }
  });

  return {
    unit: 'w508',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w508',e)}}
