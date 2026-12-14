// ---- w212
if(!CALLS['w212']){CALLS['w212']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 2단계: m 바르게 쓰기
  T.push({
    id: 'w21201',
    name: '길이를 바르게 쓴 것 고르기 (m)',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const sameNum = R.int(0, 1) === 1;
      const baseNum = R.int(2, 9);
      const nums = sameNum ? [baseNum, baseNum, baseNum, baseNum, baseNum] : R.sample([2, 3, 4, 5, 6, 7, 8, 9], 5);
      const wrongStyles = [
        { unit: 'M' },
        { unit: 'm', unitScale: 1.5 },
        { unit: 'm', numScale: 0.6 },
        { unit: 'M', unitScale: 0.7 }
      ];
      const shuffledWrongs = R.shuffle(wrongStyles);
      const ansIdx = R.int(0, 4);
      const items = [];
      let wIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) {
          items.push({ num: nums[i], unit: 'm' });
        } else {
          items.push(Object.assign({ num: nums[i] }, shuffledWrongs[wIdx++]));
        }
      }
      return {
        question: '길이를 바르게 쓴 것을 고르세요.',
        figure: { tool: 'drawMeterMeasureE49H', input: { mode: 'writeMChoices', items } },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `길이의 단위 미터는 소문자 $\\text{m}$로 알맞은 크기에 맞게 쓴다. 바르게 쓴 것은 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 3단계: 몇 m 몇 cm와 몇 cm 바꾸기 (선 잇기 변형)
  T.push({
    id: 'w21202',
    name: '몇 m 몇 cm를 몇 cm로 나타내기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const m = R.int(2, 8);
      const d1 = R.int(1, 9);
      let d2 = R.int(1, 9);
      while (d2 === d1) d2 = R.int(1, 9);
      const cm = d1 * 10 + d2;
      const revCm = d2 * 10 + d1;
      const ans = m * 100 + cm;
      const askMtoCm = R.int(0, 1) === 0;

      if (askMtoCm) {
        const correct = `$${ans}\\text{ cm}$`;
        const wrongs = [
          `$${m * 100 + revCm}\\text{ cm}$`,
          `$${d1 * 100 + m * 10 + d2}\\text{ cm}$`,
          `$${(m + 1) * 100 + cm}\\text{ cm}$`,
          `$${m * 100 + cm + 10}\\text{ cm}$`,
          `$${(m - 1) * 100 + revCm}\\text{ cm}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음과 같은 길이를 고르세요.',
          figure: { tool: 'drawLengthMathE50H', input: { mode: 'textBox', sub: 'tinted', text: `${m} m ${cm} cm` } },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$1\\text{ m}=100\\text{ cm}$이므로 $${m}\\text{ m }${cm}\\text{ cm}=${ans}\\text{ cm}$이다.`
        };
      } else {
        const correct = `$${m}\\text{ m }${cm}\\text{ cm}$`;
        const wrongs = [
          `$${m}\\text{ m }${revCm}\\text{ cm}$`,
          `$${d1}\\text{ m }${m * 10 + d2}\\text{ cm}$`,
          `$${m + 1}\\text{ m }${cm}\\text{ cm}$`,
          `$${m}\\text{ m }${cm + 10 <= 99 ? cm + 10 : cm - 10}\\text{ cm}$`,
          `$${d2}\\text{ m }${m * 10 + d1}\\text{ cm}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음과 같은 길이를 고르세요.',
          figure: { tool: 'drawLengthMathE50H', input: { mode: 'textBox', sub: 'tinted', text: `${ans} cm` } },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$100\\text{ cm}=1\\text{ m}$이므로 $${ans}\\text{ cm}=${m}\\text{ m }${cm}\\text{ cm}$이다.`
        };
      }
    }
  });

  // 묶음 3-1 (번호 5) - 4단계: 가장 긴 길이 찾기
  T.push({
    id: 'w21203',
    name: '가장 긴 길이 찾기',
    pages: [5],
    level: 4,
    gen(R) {
      const m = R.int(2, 8);
      const cms = R.sample([12, 18, 24, 31, 37, 42, 48, 53, 61, 65, 71, 76, 83, 89, 94], 4);
      const vals = cms.map(c => m * 100 + c);
      const types = R.shuffle(['cm', 'cm', 'mcm', 'mcm']);
      const labels = ['가', '나', '다', '라'];
      const askMax = R.int(0, 1) === 0;

      let bestIdx = 0;
      for (let i = 1; i < 4; i++) {
        if (askMax ? vals[i] > vals[bestIdx] : vals[i] < vals[bestIdx]) bestIdx = i;
      }

      const items = vals.map((v, i) => {
        const c = v % 100;
        const txt = types[i] === 'cm' ? `${v} cm` : `${m} m ${c} cm`;
        return `${labels[i]}. ${txt}`;
      });

      const correct = labels[bestIdx];
      const wrongs = ['가', '나', '다', '라', '가, 나'].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `가장 ${askMax ? '긴' : '짧은'} 길이를 찾아 기호를 고르세요.`,
        figure: { tool: 'drawInfoBoxE34H', input: { lines: items, cols: 2 } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `길이를 모두 $\\text{cm}$로 나타내면 가: $${vals[0]}\\text{ cm}$, 나: $${vals[1]}\\text{ cm}$, 다: $${vals[2]}\\text{ cm}$, 라: $${vals[3]}\\text{ cm}$이므로 가장 ${askMax ? '긴' : '짧은'} 길이는 ${correct}이다.`
      };
    }
  });

  // 묶음 3-2 (번호 6) - 4단계: 길이가 짧은 것부터 차례로 나열하기
  T.push({
    id: 'w21204',
    name: '길이를 비교하여 차례로 나열하기',
    pages: [6],
    level: 4,
    gen(R) {
      const m = R.int(2, 8);
      const cms = R.sample([14, 21, 26, 33, 37, 42, 49, 55, 62, 68, 74, 81, 86], 4);
      const vals = cms.map(c => m * 100 + c);
      const types = R.shuffle(['cm', 'cm', 'mcm', 'mcm']);
      const labels = ['가', '나', '다', '라'];
      const askShortFirst = R.int(0, 1) === 0;

      const items = vals.map((v, i) => {
        const c = v % 100;
        const txt = types[i] === 'cm' ? `${v} cm` : `${m} m ${c} cm`;
        return `${labels[i]}. ${txt}`;
      });

      const order = [0, 1, 2, 3].sort((a, b) => askShortFirst ? vals[a] - vals[b] : vals[b] - vals[a]);
      const correct = order.map(i => labels[i]).join(', ');

      const wrongOrders = [
        [order[0], order[1], order[3], order[2]],
        [order[0], order[2], order[1], order[3]],
        [order[1], order[0], order[2], order[3]],
        [order[3], order[2], order[1], order[0]],
        [order[2], order[1], order[0], order[3]]
      ];
      const wrongs = wrongOrders.map(arr => arr.map(i => labels[i]).join(', '));
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `길이가 ${askShortFirst ? '짧은' : '긴'} 것부터 차례대로 기호를 바르게 나열한 것을 고르세요.`,
        figure: { tool: 'drawInfoBoxE34H', input: { lines: items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `길이를 모두 $\\text{cm}$로 나타내면 가: $${vals[0]}\\text{ cm}$, 나: $${vals[1]}\\text{ cm}$, 다: $${vals[2]}\\text{ cm}$, 라: $${vals[3]}\\text{ cm}$이므로 ${askShortFirst ? '짧은' : '긴'} 것부터 차례대로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 4 (번호 7) - 3단계: 알맞은 단위 고르기 (3개 표)
  T.push({
    id: 'w21205',
    name: '알맞은 길이 단위 고르기 (표)',
    pages: [7],
    level: 3,
    gen(R) {
      const cmPool = ['숟가락의 길이', '연필의 길이', '지우개의 길이', '공책의 긴 쪽의 길이', '필통의 길이', '칫솔의 길이', '크레파스의 길이'];
      const mPool = ['아파트의 높이', '축구장의 긴 쪽의 길이', '교실의 긴 쪽의 길이', '버스의 길이', '기차의 길이', '수영장의 길이', '건물의 높이'];

      const cCount = R.int(1, 2);
      const pickedCm = R.sample(cmPool, cCount).map(x => ({ name: x, unit: 'cm' }));
      const pickedM = R.sample(mPool, 3 - cCount).map(x => ({ name: x, unit: 'm' }));
      const list = R.shuffle([...pickedCm, ...pickedM]);

      const rows = [
        [list[0].name, '㉠ ( cm, m )'],
        [list[1].name, '㉡ ( cm, m )'],
        [list[2].name, '㉢ ( cm, m )']
      ];

      const correct = `${list[0].unit}, ${list[1].unit}, ${list[2].unit}`;
      const allCombs = [
        'cm, cm, cm', 'cm, cm, m', 'cm, m, cm', 'cm, m, m',
        'm, cm, cm', 'm, cm, m', 'm, m, cm', 'm, m, m'
      ].filter(x => x !== correct);
      const ch = H.choices(R, correct, R.sample(allCombs, 5));

      return {
        question: '길이를 나타낼 때 $\\text{cm}$와 $\\text{m}$ 중 ㉠, ㉡, ㉢에 알맞은 단위를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawMulTableE49H', input: { mode: 'infoTable', headers: ['대상', '단위'], rows } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${list[0].name}는 $\\text{${list[0].unit}}$, ${list[1].name}는 $\\text{${list[1].unit}}$, ${list[2].name}는 $\\text{${list[2].unit}}$ 단위를 사용하는 것이 알맞다.`
      };
    }
  });

  // 묶음 5 (번호 8) - 2단계: 알맞은 단위 고르기 (2개 상자)
  T.push({
    id: 'w21206',
    name: '알맞은 길이 단위 고르기 (2개)',
    pages: [8],
    level: 2,
    gen(R) {
      const cmPool = ['공책의 긴 쪽의 길이', '연필의 길이', '필통의 길이', '숟가락의 길이', '크레파스의 길이', '교과서의 짧은 쪽의 길이'];
      const mPool = ['냉장고의 높이', '교실 문의 높이', '버스의 길이', '칠판의 긴 쪽의 길이', '옷장의 높이', '나무의 높이'];

      const itemCm = R.pick(cmPool);
      const itemM = R.pick(mPool);
      const list = R.shuffle([
        { name: itemCm, unit: 'cm' },
        { name: itemM, unit: 'm' }
      ]);

      const rows = [
        [list[0].name, '㉠ ( cm, m )'],
        [list[1].name, '㉡ ( cm, m )']
      ];

      const correct = `㉠ ${list[0].unit}, ㉡ ${list[1].unit}`;
      const wrongs = [
        '㉠ cm, ㉡ cm',
        '㉠ cm, ㉡ m',
        '㉠ m, ㉡ cm',
        '㉠ m, ㉡ m',
        '㉠ mm, ㉡ m',
        '㉠ cm, ㉡ mm'
      ].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '길이를 나타낼 때 $\\text{cm}$와 $\\text{m}$ 중 ㉠, ㉡에 알맞은 단위를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawMulTableE49H', input: { mode: 'infoTable', headers: ['대상', '단위'], rows } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${list[0].name}는 $\\text{${list[0].unit}}$, ${list[1].name}는 $\\text{${list[1].unit}}$로 나타내는 것이 알맞다.`
      };
    }
  });

  // 묶음 6 (번호 9, 10) - 3단계: 바르게 말한 사람 찾기
  T.push({
    id: 'w21207',
    name: '길이를 바르게 말한 사람 찾기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const names = R.sample(['지윤', '성민', '하영', '은성', '여경', '하진', '민서', '도윤'], 5);
      const m1 = R.int(2, 9), c1 = R.int(2, 9); // m1 m c1 cm -> wrong: m1*100 + c1*10 cm
      const m2 = R.int(2, 9), c2 = R.int(1, 8) * 10 + R.int(1, 9); // correct!
      const m3 = R.int(2, 9), c3 = R.int(2, 9); // m3*100+c3 cm -> wrong: m3*10 m c3 cm
      const m4 = R.int(2, 9), c4 = R.int(2, 9);
      const m5 = R.int(2, 9), c5 = R.int(2, 9);

      const dir = R.int(0, 1) === 0;
      const statements = [
        {
          correct: true,
          text: dir ? `${m2} m ${c2} cm는 ${m2 * 100 + c2} cm야.` : `${m2 * 100 + c2} cm는 ${m2} m ${c2} cm야.`,
          fix: ''
        },
        {
          correct: false,
          text: `${m1} m ${c1} cm는 ${m1 * 100 + c1 * 10} cm야.`,
          fix: `$${m1}\\text{ m }${c1}\\text{ cm}$는 $${m1 * 100 + c1}\\text{ cm}$`
        },
        {
          correct: false,
          text: `${m3 * 100 + c3} cm는 ${m3 * 10} m ${c3} cm야.`,
          fix: `$${m3 * 100 + c3}\\text{ cm}$는 $${m3}\\text{ m }${c3}\\text{ cm}$`
        },
        {
          correct: false,
          text: `${m4} m ${c4} cm는 ${m4 * 1000 + c4} cm야.`,
          fix: `$${m4}\\text{ m }${c4}\\text{ cm}$는 $${m4 * 100 + c4}\\text{ cm}$`
        },
        {
          correct: false,
          text: `${m5 * 100 + c5} cm는 ${m5} m ${c5 * 10} cm야.`,
          fix: `$${m5 * 100 + c5}\\text{ cm}$는 $${m5}\\text{ m }${c5}\\text{ cm}$`
        }
      ];

      const shuffled = R.shuffle(statements);
      const ansIdx = shuffled.findIndex(s => s.correct);
      const ansName = names[ansIdx];

      const lines = shuffled.map((s, i) => `${names[i]}: ${s.text}`);
      const ch = H.choices(R, ansName, names.filter(n => n !== ansName));

      return {
        question: '바르게 말한 사람을 찾아 이름을 고르세요.',
        figure: { tool: 'drawInfoBoxE34H', input: { lines } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ m}=100\\text{ cm}$이므로 바르게 말한 사람은 ${ansName}이다.`
      };
    }
  });

  // 묶음 7 (번호 11) - 4단계: 수 카드 3장으로 가장 긴 길이 만들기
  T.push({
    id: 'w21208',
    name: '수 카드로 가장 긴 길이 만들기',
    pages: [11],
    level: 4,
    gen(R) {
      const cards = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const sorted = cards.slice().sort((a, b) => b - a);
      const askLongest = R.int(0, 1) === 0;
      const ansArr = askLongest ? sorted : sorted.slice().reverse();

      const correct = `㉠ ${ansArr[0]}, ㉡ ${ansArr[1]}, ㉢ ${ansArr[2]}`;
      const perms = [
        [sorted[0], sorted[1], sorted[2]],
        [sorted[0], sorted[2], sorted[1]],
        [sorted[1], sorted[0], sorted[2]],
        [sorted[1], sorted[2], sorted[0]],
        [sorted[2], sorted[0], sorted[1]],
        [sorted[2], sorted[1], sorted[0]]
      ].map(p => `㉠ ${p[0]}, ㉡ ${p[1]}, ㉢ ${p[2]}`).filter(x => x !== correct);

      const ch = H.choices(R, correct, perms);

      return {
        question: `수 카드 $3$장을 한 번씩만 사용하여 가장 ${askLongest ? '긴' : '짧은'} 길이가 되도록 할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: { tool: 'drawMeterMeasureE49H', input: { mode: 'cardsLength', cards, blanks: ['㉠', '㉡', '㉢'] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가장 ${askLongest ? '긴' : '짧은'} 길이가 되려면 $\\text{m}$ 자리부터 차례로 ${askLongest ? '큰' : '작은'} 수를 놓아야 하므로 $${ansArr[0]}\\text{ m }${ansArr[1]}${ansArr[2]}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 8 (번호 12, 13) - 3단계: 곧은 자와 줄자 비교표
  T.push({
    id: 'w21209',
    name: '곧은 자와 줄자로 잰 길이 비교하기',
    pages: [12, 13],
    level: 3,
    gen(R) {
      const name = R.pick(['지혜', '윤수', '민준', '서연', '도윤', '하은']);
      const target = R.pick(['교실 긴 쪽의 길이', '텔레비전의 짧은 쪽의 길이', '복도의 길이', '칠판의 긴 쪽의 길이', '거실의 긴 쪽의 길이']);
      const rulerCm = R.pick([10, 20]);
      const mLen = R.int(1, 5);
      const totalCm = mLen * 100;
      const count = totalCm / rulerCm;
      const askType = R.int(0, 2); // 0: 곧은 자 횟수, 1: 곧은 자 길이(cm), 2: 줄자 길이(m)

      if (askType === 0) {
        const rows = [
          ['잰 횟수', '□번', '1번'],
          ['잰 길이', `${totalCm} cm`, `${mLen} m`]
        ];
        return {
          question: `${name}${H.josa(name, '이가')} $${rulerCm}\\text{ cm}$짜리 곧은 자와 $${mLen}\\text{ m}$짜리 줄자를 사용하여 ${target}를 잰 것입니다. 표의 □ 안에 알맞은 수를 쓰세요.`,
          figure: { tool: 'drawMulTableE49H', input: { mode: 'infoTable', headers: ['', '곧은 자', '줄자'], rows } },
          answer: count,
          solution: `$${mLen}\\text{ m}=${totalCm}\\text{ cm}$이므로 $${rulerCm}\\text{ cm}$짜리 곧은 자로는 $${count}$번 재야 한다.`
        };
      } else if (askType === 1) {
        const rows = [
          ['잰 횟수', `${count}번`, '1번'],
          ['잰 길이', '□ cm', `${mLen} m`]
        ];
        return {
          question: `${name}${H.josa(name, '이가')} $${rulerCm}\\text{ cm}$짜리 곧은 자와 $${mLen}\\text{ m}$짜리 줄자를 사용하여 ${target}를 잰 것입니다. 표의 □ 안에 알맞은 수를 쓰세요.`,
          figure: { tool: 'drawMulTableE49H', input: { mode: 'infoTable', headers: ['', '곧은 자', '줄자'], rows } },
          answer: totalCm,
          solution: `$1\\text{ m}=100\\text{ cm}$이므로 $${mLen}\\text{ m}$는 $${totalCm}\\text{ cm}$이다.`
        };
      } else {
        const rows = [
          ['잰 횟수', `${count}번`, '1번'],
          ['잰 길이', `${totalCm} cm`, '□ m']
        ];
        return {
          question: `${name}${H.josa(name, '이가')} $${rulerCm}\\text{ cm}$짜리 곧은 자와 $${mLen}\\text{ m}$짜리 줄자를 사용하여 ${target}를 잰 것입니다. 표의 □ 안에 알맞은 수를 쓰세요.`,
          figure: { tool: 'drawMulTableE49H', input: { mode: 'infoTable', headers: ['', '곧은 자', '줄자'], rows } },
          answer: mLen,
          solution: `$100\\text{ cm}=1\\text{ m}$이므로 $${totalCm}\\text{ cm}$는 $${mLen}\\text{ m}$이다.`
        };
      }
    }
  });

  // 묶음 9 (번호 14, 15) - 4단계: 줄자 눈금 읽고 두 가지 방법으로 나타내기
  T.push({
    id: 'w21210',
    name: '물건의 길이를 두 가지 방법으로 나타내기',
    pages: [14, 15],
    level: 4,
    gen(R) {
      const cm = R.pick([10, 20, 30, 40, 50, 60]);
      const total = 100 + cm;
      const thing = R.pick(['줄넘기', '나무 막대', '리본', '털실', '색 테이프']);
      const zoomStart = Math.max(100, total - 10);
      const zoomEnd = total + 10;

      const correct = `${total} cm, 1 m ${cm} cm`;
      const wrongs = [
        `${total + 10} cm, 1 m ${cm + 10} cm`,
        `${100 + cm / 10} cm, 1 m ${cm} cm`,
        `${total} cm, 10 m ${cm} cm`,
        `${cm * 10} cm, ${cm / 10} m 10 cm`,
        `${total - 10} cm, 1 m ${cm - 10 > 0 ? cm - 10 : cm + 20} cm`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ' + thing + '의 길이를 두 가지 방법으로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawMeterMeasureE49H',
          input: {
            mode: 'meterRuler',
            sub: 'objectZoom',
            len: total,
            zoomStart,
            zoomEnd
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `줄자의 눈금이 $${total}$을 가리키고 있으므로 $${total}\\text{ cm}$이고, $100\\text{ cm}=1\\text{ m}$이므로 $1\\text{ m }${cm}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 10 (번호 16) - 3단계: 줄자 눈금을 보고 몇 m 몇 cm인지 구하기
  T.push({
    id: 'w21211',
    name: '줄자 눈금을 읽어 몇 m 몇 cm로 나타내기',
    pages: [16],
    level: 3,
    gen(R) {
      const cm = R.pick([10, 20, 30, 40, 50, 60]);
      const total = 100 + cm;
      const thing = R.pick(['줄넘기', '나무 막대', '리본', '털실', '색 테이프']);
      const zoomStart = Math.max(100, total - 10);
      const zoomEnd = total + 10;

      const correct = `㉠ 1, ㉡ ${cm}`;
      const wrongs = [
        `㉠ 10, ㉡ ${cm}`,
        `㉠ 1, ㉡ ${cm + 10}`,
        `㉠ ${cm / 10}, ㉡ 10`,
        `㉠ 2, ㉡ ${cm}`,
        `㉠ 1, ㉡ ${cm / 10}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림에서 ' + thing + '의 길이는 $\\text{㉠ m ㉡ cm}$입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMeterMeasureE49H',
          input: {
            mode: 'meterRuler',
            sub: 'objectZoom',
            len: total,
            zoomStart,
            zoomEnd
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `눈금이 $${total}\\text{ cm}$를 가리키므로 $1\\text{ m }${cm}\\text{ cm}$이다. 따라서 ㉠은 $1$, ㉡은 $${cm}$이다.`
      };
    }
  });

  // 묶음 11 (번호 17) - 4단계: 두 어린이가 줄자로 잰 물건의 길이 구하기
  T.push({
    id: 'w21212',
    name: '줄자로 잰 물건의 길이 읽기',
    pages: [17],
    level: 4,
    gen(R) {
      const kind = R.pick(['피아노', '책상', '식탁']);
      const kids = R.sample(['민준', '서연', '지호', '하은', '도윤', '수아'], 2);
      const m = 1;
      const cm = R.int(25, 75);
      const rightCm = m * 100 + cm;

      const correct = `$${m}\\text{ m }${cm}\\text{ cm}$`;
      const wrongs = [
        `$${m}\\text{ m }${cm + 1}\\text{ cm}$`,
        `$${m}\\text{ m }${cm - 1}\\text{ cm}$`,
        `$${m}\\text{ m }${cm + 10 <= 99 ? cm + 10 : cm - 10}\\text{ cm}$`,
        `$${m + 1}\\text{ m }${cm}\\text{ cm}$`,
        `$${cm}\\text{ m }${m}\\text{ cm}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${kind} 긴 쪽의 길이는 몇 $\\text{m}$ 몇 $\\text{cm}$인지 고르세요.`,
        figure: {
          tool: 'drawPeopleRulerE49H',
          input: { kind, kids, leftCm: 0, rightCm }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `줄자의 눈금 $0$에서 시작하여 끝이 $${rightCm}\\text{ cm}$에 있으므로 $${m}\\text{ m }${cm}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 12 (번호 18, 19) - 4단계: 길이를 잘못 잰 이유와 실제 길이
  T.push({
    id: 'w21213',
    name: '줄자의 0이 아닌 눈금에 맞춘 경우',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const kind = R.pick(['책상', '식탁', '피아노']);
      const kids = R.sample(['민준', '서연', '지호', '하은', '도윤', '수아'], 2);
      const leftCm = R.int(3, 9);
      const endCm = R.pick([130, 140, 150, 160]);
      const claimedCm = endCm - 100;
      const actualTotal = endCm - leftCm;
      const actualCm = actualTotal - 100;

      const askActual = R.int(0, 1) === 0;
      if (askActual) {
        return {
          question: `${kind}의 한끝을 줄자의 눈금 $0$에 맞추지 않고 재었습니다. ${kind}의 실제 길이는 $1\\text{ m}$ 몇 $\\text{cm}$인지 수를 쓰세요.`,
          figure: {
            tool: 'drawPeopleRulerE49H',
            input: {
              kind,
              kids,
              leftCm,
              rightCm: endCm,
              speech: `${kind}의 길이는 1 m ${claimedCm} cm야.`
            }
          },
          answer: actualCm,
          solution: `${kind}의 한끝을 눈금 $${leftCm}$에 맞추었으므로 실제 길이는 $${endCm}-${leftCm}=${actualTotal}\\text{ (cm)}$, 즉 $1\\text{ m }${actualCm}\\text{ cm}$이다.`
        };
      } else {
        return {
          question: `${kind}의 길이를 $1\\text{ m }${claimedCm}\\text{ cm}$라고 잘못 읽었습니다. ${kind}의 한끝을 눈금 $0$에 맞추지 않고 눈금 몇에 맞추었기 때문인지 수를 쓰세요.`,
          figure: {
            tool: 'drawPeopleRulerE49H',
            input: {
              kind,
              kids,
              leftCm,
              rightCm: endCm,
              speech: `${kind}의 길이는 1 m ${claimedCm} cm야.`
            }
          },
          answer: leftCm,
          solution: `왼쪽 확대 그림을 보면 ${kind}의 한끝을 줄자의 눈금 $0$이 아니라 $${leftCm}$에 맞추었다.`
        };
      }
    }
  });

  // 묶음 13 (번호 20) - 3단계: 문장으로 주어진 길이를 두 가지 방법으로 나타내기
  T.push({
    id: 'w21214',
    name: '몇 m보다 몇 cm 더 긴 길이를 두 가지 방법으로 나타내기',
    pages: [20],
    level: 3,
    gen(R) {
      const obj = R.pick(['옷장의 높이', '냉장고의 높이', '책장의 높이', '칠판의 긴 쪽의 길이', '소파의 긴 쪽의 길이']);
      const m = R.int(1, 4);
      const cm = R.int(1, 9) * 10;
      const total = m * 100 + cm;

      const rows = [
        ['몇 cm', '몇 m 몇 cm'],
        ['㉠ cm', '㉡ m ㉢ cm']
      ];

      const correct = `㉠ ${total}, ㉡ ${m}, ㉢ ${cm}`;
      const wrongs = [
        `㉠ ${m * 100 + cm / 10}, ㉡ ${m}, ㉢ ${cm}`,
        `㉠ ${total}, ㉡ ${cm / 10}, ㉢ ${m * 10}`,
        `㉠ ${(m + 1) * 100 + cm}, ㉡ ${m + 1}, ㉢ ${cm}`,
        `㉠ ${total}, ㉡ ${m * 10}, ㉢ ${cm}`,
        `㉠ ${cm * 10 + m}, ㉡ ${m}, ㉢ ${cm / 10}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${obj}를 자로 재었더니 $${m}\\text{ m}$보다 $${cm}\\text{ cm}$ 더 길었습니다. ${obj}를 두 가지 방법으로 나타낼 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: { tool: 'drawMulTableE49H', input: { mode: 'infoTable', headers: ['방법 1', '방법 2'], rows } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${m}\\text{ m}$보다 $${cm}\\text{ cm}$ 더 긴 길이는 $${m}\\text{ m }${cm}\\text{ cm}$이고, $1\\text{ m}=100\\text{ cm}$이므로 $${total}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 14 (번호 21) - 4단계: 몇 m보다 몇 cm 더 긴 길이는 몇 cm인지 구하기
  T.push({
    id: 'w21215',
    name: '몇 m보다 몇 cm 더 긴 길이를 cm로 나타내기',
    pages: [21],
    level: 4,
    gen(R) {
      const obj = R.pick([
        '놀이터의 짧은 쪽의 길이',
        '교실의 긴 쪽의 길이',
        '화단의 긴 쪽의 길이',
        '수영장의 짧은 쪽의 길이',
        '버스의 긴 쪽의 길이'
      ]);
      const m = R.int(3, 9);
      const cm = R.int(1, 9) * 10;
      const total = m * 100 + cm;

      return {
        question: `${obj}는 $${m}\\text{ m}$보다 $${cm}\\text{ cm}$ 더 깁니다. ${obj}는 몇 $\\text{cm}$인지 수를 쓰세요.`,
        answer: total,
        solution: `$${m}\\text{ m}$보다 $${cm}\\text{ cm}$ 더 긴 길이는 $${m}\\text{ m }${cm}\\text{ cm}$이므로 $${total}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 15 (번호 22, 23) - 3단계: 길이의 덧셈 원리 (막대 + 세로셈)
  T.push({
    id: 'w21216',
    name: '길이의 합 구하기 (막대와 식)',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const m1 = R.int(1, 4);
      const m2 = R.int(1, 4);
      const c1 = R.int(1, 5) * 10;
      const c2 = R.int(1, 9 - c1 / 10) * 10;
      const sumM = m1 + m2;
      const sumCm = c1 + c2;

      const correct = `㉠ ${sumM}, ㉡ ${sumCm}`;
      const wrongs = [
        `㉠ ${sumM}, ㉡ ${sumCm + 10}`,
        `㉠ ${sumM + 1}, ㉡ ${sumCm}`,
        `㉠ ${sumCm}, ㉡ ${sumM}`,
        `㉠ ${sumM}, ㉡ ${Math.abs(c1 - c2) || 10}`,
        `㉠ ${m1 * m2 + 1}, ㉡ ${sumCm - 10 || 20}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${m1}\\text{ m }${c1}\\text{ cm}+${m2}\\text{ m }${c2}\\text{ cm}$를 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTapeE51H',
          input: {
            mode: 'addBar',
            parts: [
              { text: `${m1} m ${c1} cm`, color: '하늘' },
              { text: `${m2} m ${c2} cm`, color: '민트' }
            ],
            lengths: [m1 * 100 + c1, m2 * 100 + c2],
            eq: `${m1} m ${c1} cm + ${m2} m ${c2} cm = ㉠ m ㉡ cm`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\text{m}$는 $\\text{m}$끼리, $\\text{cm}$는 $\\text{cm}$끼리 더하면 $${m1}\\text{ m}+${m2}\\text{ m}=${sumM}\\text{ m}$, $${c1}\\text{ cm}+${c2}\\text{ cm}=${sumCm}\\text{ cm}$이므로 $${sumM}\\text{ m }${sumCm}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 16 (번호 24, 25) - 4단계: 길이의 합 세로셈
  T.push({
    id: 'w21217',
    name: '길이의 합 구하기 (세로셈)',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const aM = R.int(1, 6);
      const bM = R.int(1, 8 - aM);
      const aT = R.int(1, 5), aO = R.int(1, 5);
      const bT = R.int(1, 8 - aT), bO = R.int(1, 9 - aO);
      const aCm = aT * 10 + aO;
      const bCm = bT * 10 + bO;
      const resM = aM + bM;
      const resCm = aCm + bCm;

      const correct = `㉠ ${resM}, ㉡ ${resCm}`;
      const wrongs = [
        `㉠ ${resM}, ㉡ ${resCm + 10}`,
        `㉠ ${resM + 1}, ㉡ ${resCm}`,
        `㉠ ${resM}, ㉡ ${resCm - 1}`,
        `㉠ ${resM - 1 > 0 ? resM - 1 : resM + 2}, ㉡ ${resCm + 1}`,
        `㉠ ${resCm}, ㉡ ${resM}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '길이의 합을 구하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLengthMathE50H',
          input: {
            mode: 'vertical',
            items: [{ op: '+', aM, aCm, bM, bCm, resM: '㉠', resCm: '㉡' }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\text{m}$는 $\\text{m}$끼리, $\\text{cm}$는 $\\text{cm}$끼리 더하면 $${aM}+${bM}=${resM}$, $${aCm}+${bCm}=${resCm}$이므로 $${resM}\\text{ m }${resCm}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 17 (번호 26, 27) - 3단계: 이어 붙인 색 테이프의 전체 길이 구하기
  T.push({
    id: 'w21218',
    name: '색 테이프의 전체 길이 구하기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const m1 = R.int(1, 5);
      const m2 = R.int(1, 4);
      const c1 = R.pick([15, 20, 25, 30, 35, 40, 45]);
      const c2 = R.pick([10, 15, 20, 25, 30, 40]);
      const sumM = m1 + m2;
      const sumCm = c1 + c2;
      const showEq = R.int(0, 1) === 0;

      const correct = `㉠ ${sumM}, ㉡ ${sumCm}`;
      const wrongs = [
        `㉠ ${sumM}, ㉡ ${sumCm + 10}`,
        `㉠ ${sumM + 1}, ㉡ ${sumCm}`,
        `㉠ ${sumM}, ㉡ ${sumCm - 5}`,
        `㉠ ${sumM - 1 > 0 ? sumM - 1 : sumM + 2}, ㉡ ${sumCm}`,
        `㉠ ${sumCm}, ㉡ ${sumM}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '색 테이프의 전체 길이는 $\\text{㉠ m ㉡ cm}$입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTapeE51H',
          input: {
            mode: 'addBar',
            parts: [
              { text: `${m1} m ${c1} cm`, color: '하늘' },
              { text: `${m2} m ${c2} cm`, color: '민트' }
            ],
            eq: showEq ? `${m1} m ${c1} cm + ${m2} m ${c2} cm = ㉠ m ㉡ cm` : '㉠ m ㉡ cm'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${m1}\\text{ m }${c1}\\text{ cm}+${m2}\\text{ m }${c2}\\text{ cm}=${sumM}\\text{ m }${sumCm}\\text{ cm}$이므로 ㉠은 $${sumM}$, ㉡은 $${sumCm}$이다.`
      };
    }
  });

  return {
    unit: 'w212',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w212',e)}}
