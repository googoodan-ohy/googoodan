// ---- w207
if(!CALLS['w207']){CALLS['w207']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 3): 2단계 - 물건을 보고 분명한 분류 기준 찾기
  T.push({
    id: 'w20701',
    name: '분류 기준으로 알맞은 것 찾기 (그림과 기호)',
    pages: [1, 3],
    level: 2,
    gen(R) {
      const SCENARIOS = [
        {
          items: [
            { kind: '바지', style: '반바지', color: '초록' },
            { kind: '바지', style: '반바지', color: '분홍' },
            { kind: '바지', style: '긴바지', color: '파랑' },
            { kind: '바지', style: '긴바지', color: '노랑' },
            { kind: '바지', style: '반바지', color: '하늘' },
            { kind: '바지', style: '반바지', color: '갈색' },
            { kind: '바지', style: '긴바지', color: '주황' }
          ],
          good: ['반바지와 긴바지', '바지의 길이'],
          bad: [
            '편한 바지와 불편한 바지',
            '나에게 어울리는 바지와 어울리지 않는 바지',
            '예쁜 바지와 예쁘지 않은 바지',
            '비싼 바지와 비싸지 않은 바지',
            '입고 싶은 바지와 입고 싶지 않은 바지'
          ]
        },
        {
          items: [
            { kind: '단추', shape: '원', holes: 2, color: '빨강' },
            { kind: '단추', shape: '네모', holes: 4, color: '파랑' },
            { kind: '단추', shape: '원', holes: 4, color: '노랑' },
            { kind: '단추', shape: '세모', holes: 2, color: '초록' },
            { kind: '단추', shape: '네모', holes: 2, color: '분홍' },
            { kind: '단추', shape: '세모', holes: 4, color: '보라' }
          ],
          good: ['단추의 모양', '단추 구멍의 수', '단추의 색깔'],
          bad: [
            '예쁜 단추와 예쁘지 않은 단추',
            '맘에 드는 단추와 맘에 들지 않는 단추',
            '비싼 단추와 싼 단추',
            '좋은 단추와 나쁜 단추',
            '옷에 어울리는 단추와 어울리지 않는 단추'
          ]
        },
        {
          items: [
            { kind: '사탕', style: '막대사탕', color: '빨강' },
            { kind: '사탕', style: '알사탕', color: '파랑' },
            { kind: '사탕', style: '별사탕', color: '노랑' },
            { kind: '사탕', style: '막대사탕', color: '초록' },
            { kind: '사탕', style: '알사탕', color: '분홍' },
            { kind: '사탕', style: '별사탕', color: '주황' }
          ],
          good: ['막대사탕과 막대사탕이 아닌 것', '사탕의 모양', '사탕의 색깔'],
          bad: [
            '맛있는 사탕과 맛없는 사탕',
            '먹고 싶은 사탕과 먹고 싶지 않은 사탕',
            '좋아하는 사탕과 좋아하지 않는 사탕',
            '달콤한 사탕과 달콤하지 않은 사탕',
            '비싼 사탕과 비싸지 않은 사탕'
          ]
        },
        {
          items: [
            { kind: '컵', style: '손잡이', color: '노랑' },
            { kind: '컵', style: '일반', color: '파랑' },
            { kind: '컵', style: '손잡이', color: '분홍' },
            { kind: '컵', style: '일반', color: '초록' },
            { kind: '컵', style: '손잡이', color: '보라' },
            { kind: '컵', style: '일반', color: '주황' }
          ],
          good: ['손잡이가 있는 컵과 없는 컵', '컵의 색깔'],
          bad: [
            '예쁜 컵과 예쁘지 않은 컵',
            '쓰기 편한 컵과 불편한 컵',
            '비싼 컵과 싼 컵',
            '마음에 드는 컵과 마음에 들지 않는 컵',
            '멋진 컵과 멋지지 않은 컵'
          ]
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const items = R.shuffle(sc.items);
      const correct = R.pick(sc.good);
      const wrongs = R.sample(sc.bad, 4);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 분류 기준으로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            cols: items.length,
            items
          }
        },
        choices,
        answer,
        solution: `누가 분류하더라도 같은 결과가 나오는 분명한 기준은 '${correct}'이다.`
      };
    }
  });

  // 묶음 1-2 (번호 2): 2단계 - 이미 분류된 두 묶음을 보고 분류 기준 찾기
  T.push({
    id: 'w20702',
    name: '분류된 결과를 보고 분류 기준 찾기',
    pages: [2],
    level: 2,
    gen(R) {
      const SCENARIOS = [
        {
          obj: '바지',
          sec1: [
            { kind: '바지', style: '반바지', color: '초록' },
            { kind: '바지', style: '반바지', color: '분홍' },
            { kind: '바지', style: '반바지', color: '파랑' }
          ],
          sec2: [
            { kind: '바지', style: '긴바지', color: '노랑' },
            { kind: '바지', style: '긴바지', color: '파랑' },
            { kind: '바지', style: '긴바지', color: '주황' }
          ],
          correct: '긴 것과 짧은 것',
          wrongs: [
            '비싼 것과 비싸지 않은 것',
            '두꺼운 것과 얇은 것',
            '입고 싶은 것과 입고 싶지 않은 것',
            '편한 것과 불편한 것',
            '어울리는 것과 어울리지 않는 것'
          ]
        },
        {
          obj: '단추',
          sec1: [
            { kind: '단추', shape: '원', holes: 2, color: '빨강' },
            { kind: '단추', shape: '네모', holes: 2, color: '파랑' },
            { kind: '단추', shape: '세모', holes: 2, color: '노랑' }
          ],
          sec2: [
            { kind: '단추', shape: '원', holes: 4, color: '초록' },
            { kind: '단추', shape: '네모', holes: 4, color: '분홍' },
            { kind: '단추', shape: '세모', holes: 4, color: '파랑' }
          ],
          correct: '구멍이 2개인 것과 4개인 것',
          wrongs: [
            '모양이 둥근 것과 각진 것',
            '비싼 것과 비싸지 않은 것',
            '예쁜 것과 예쁘지 않은 것',
            '크기가 큰 것과 작은 것',
            '마음에 드는 것과 마음에 들지 않는 것'
          ]
        },
        {
          obj: '사탕',
          sec1: [
            { kind: '사탕', style: '막대사탕', color: '빨강' },
            { kind: '사탕', style: '막대사탕', color: '파랑' },
            { kind: '사탕', style: '막대사탕', color: '초록' }
          ],
          sec2: [
            { kind: '사탕', style: '알사탕', color: '노랑' },
            { kind: '사탕', style: '알사탕', color: '분홍' },
            { kind: '사탕', style: '알사탕', color: '주황' }
          ],
          correct: '막대가 있는 것과 없는 것',
          wrongs: [
            '달콤한 것과 달콤하지 않은 것',
            '비싼 것과 비싸지 않은 것',
            '먹고 싶은 것과 먹고 싶지 않은 것',
            '맛있는 것과 맛없는 것',
            '딱딱한 것과 부드러운 것'
          ]
        },
        {
          obj: '컵',
          sec1: [
            { kind: '컵', style: '손잡이', color: '빨강' },
            { kind: '컵', style: '손잡이', color: '노랑' },
            { kind: '컵', style: '손잡이', color: '파랑' }
          ],
          sec2: [
            { kind: '컵', style: '일반', color: '초록' },
            { kind: '컵', style: '일반', color: '분홍' },
            { kind: '컵', style: '일반', color: '노랑' }
          ],
          correct: '손잡이가 있는 것과 없는 것',
          wrongs: [
            '무거운 것과 가벼운 것',
            '비싼 것과 비싸지 않은 것',
            '예쁜 것과 예쁘지 않은 것',
            '쓰기 편한 것과 불편한 것',
            '마음에 드는 것과 마음에 들지 않는 것'
          ]
        },
        {
          obj: '풍선',
          sec1: [
            { kind: '풍선', shape: '하트', color: '빨강' },
            { kind: '풍선', shape: '하트', color: '분홍' },
            { kind: '풍선', shape: '하트', color: '노랑' }
          ],
          sec2: [
            { kind: '풍선', shape: '원', color: '파랑' },
            { kind: '풍선', shape: '원', color: '초록' },
            { kind: '풍선', shape: '원', color: '보라' }
          ],
          correct: '하트 모양인 것과 둥근 모양인 것',
          wrongs: [
            '높이 나는 것과 높이 날지 않는 것',
            '예쁜 것과 예쁘지 않은 것',
            '가지고 싶은 것과 가지고 싶지 않은 것',
            '비싼 것과 싼 것',
            '잘 터지는 것과 잘 터지지 않는 것'
          ]
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const swap = R.int(0, 1) === 1;
      const s1 = R.shuffle(swap ? sc.sec2 : sc.sec1);
      const s2 = R.shuffle(swap ? sc.sec1 : sc.sec2);
      const { choices, answer } = H.choices(R, sc.correct, sc.wrongs);
      return {
        question: `${sc.obj}${H.josa(sc.obj, '을를')} 다음과 같이 분류하였습니다. 분류 기준으로 알맞은 것을 고르세요.`,
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            sections: [
              { cols: 3, items: s1 },
              { cols: 3, items: s2 }
            ]
          }
        },
        choices,
        answer,
        solution: `두 묶음의 ${sc.obj} 특징을 비교하면 '${sc.correct}'으로 분류한 것이다.`
      };
    }
  });

  // 묶음 2 (번호 4): 3단계 - 과자/물건의 분류 기준으로 알맞은 것 모두 찾기 (가, 나, 다 보기)
  T.push({
    id: 'w20703',
    name: '분류 기준으로 알맞은 기호 모두 찾기',
    pages: [4],
    level: 3,
    gen(R) {
      const SCENARIOS = [
        {
          obj: '과자',
          items: [
            { kind: '과자', shape: '별', color: '주황' },
            { kind: '과자', shape: '별', color: '초록' },
            { kind: '과자', shape: '별', color: '초록' },
            { kind: '과자', shape: '하트', color: '주황' },
            { kind: '과자', shape: '하트', color: '초록' },
            { kind: '과자', shape: '마름모', color: '초록' },
            { kind: '과자', shape: '별', color: '주황' },
            { kind: '과자', shape: '하트', color: '초록' },
            { kind: '과자', shape: '하트', color: '초록' },
            { kind: '과자', shape: '하트', color: '주황' },
            { kind: '과자', shape: '마름모', color: '주황' },
            { kind: '과자', shape: '마름모', color: '초록' }
          ],
          good: ['과자의 모양', '과자의 색깔'],
          bad: '맛있는 것과 맛없는 것'
        },
        {
          obj: '단추',
          items: [
            { kind: '단추', shape: '원', holes: 2, color: '빨강' },
            { kind: '단추', shape: '네모', holes: 2, color: '파랑' },
            { kind: '단추', shape: '세모', holes: 2, color: '빨강' },
            { kind: '단추', shape: '원', holes: 2, color: '파랑' },
            { kind: '단추', shape: '네모', holes: 2, color: '빨강' },
            { kind: '단추', shape: '세모', holes: 2, color: '파랑' },
            { kind: '단추', shape: '원', holes: 2, color: '빨강' },
            { kind: '단추', shape: '네모', holes: 2, color: '파랑' }
          ],
          good: ['단추의 모양', '단추의 색깔'],
          bad: '예쁜 것과 예쁘지 않은 것'
        },
        {
          obj: '풍선',
          items: [
            { kind: '풍선', shape: '하트', color: '분홍' },
            { kind: '풍선', shape: '원', color: '노랑' },
            { kind: '풍선', shape: '별', color: '분홍' },
            { kind: '풍선', shape: '하트', color: '노랑' },
            { kind: '풍선', shape: '원', color: '분홍' },
            { kind: '풍선', shape: '별', color: '노랑' },
            { kind: '풍선', shape: '하트', color: '분홍' },
            { kind: '풍선', shape: '원', color: '노랑' }
          ],
          good: ['풍선의 모양', '풍선의 색깔'],
          bad: '좋아하는 것과 좋아하지 않는 것'
        },
        {
          obj: '사탕',
          items: [
            { kind: '사탕', style: '알사탕', color: '빨강' },
            { kind: '사탕', style: '별사탕', color: '파랑' },
            { kind: '사탕', style: '막대사탕', color: '빨강' },
            { kind: '사탕', style: '알사탕', color: '파랑' },
            { kind: '사탕', style: '막대사탕', color: '파랑' },
            { kind: '사탕', style: '별사탕', color: '빨강' },
            { kind: '사탕', style: '알사탕', color: '빨강' },
            { kind: '사탕', style: '막대사탕', color: '파랑' }
          ],
          good: ['사탕의 모양', '사탕의 색깔'],
          bad: '먹고 싶은 것과 먹고 싶지 않은 것'
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const items = R.shuffle(sc.items);
      const opts = R.shuffle([
        { text: sc.good[0], ok: true },
        { text: sc.good[1], ok: true },
        { text: sc.bad, ok: false }
      ]);
      const labels = ['가', '나', '다'];
      const lines = opts.map((o, i) => `${labels[i]}. ${o.text}`);
      const okLabels = opts.map((o, i) => (o.ok ? labels[i] : null)).filter(Boolean);
      const correct = okLabels.join(', ');
      const allCombos = ['가', '나', '다', '가, 나', '가, 다', '나, 다', '가, 나, 다'].filter(c => c !== correct);
      const { choices, answer } = H.choices(R, correct, allCombos);
      return {
        question: `${sc.obj}의 분류 기준으로 알맞은 것을 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            cols: items.length === 12 ? 6 : 4,
            items,
            bottomBox: { lines }
          }
        },
        choices,
        answer,
        solution: `'${sc.bad}'은 사람마다 생각이 달라 분류 기준이 될 수 없으므로 알맞은 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 3 (번호 5): 3단계 - 부채/물건을 두 상자에 나누어 담는 기준 고르기
  T.push({
    id: 'w20704',
    name: '두 상자에 나누어 담을 분류 기준 모두 고르기',
    pages: [5],
    level: 3,
    gen(R) {
      const SCENARIOS = [
        {
          obj: '부채',
          items: [
            { kind: '부채', style: '접이', pattern: '무늬', color: '파랑' },
            { kind: '부채', style: '둥근', pattern: '무늬', color: '초록' },
            { kind: '부채', style: '접이', pattern: '민무늬', color: '주황' },
            { kind: '부채', style: '둥근', pattern: '무늬', color: '노랑' },
            { kind: '부채', style: '접이', pattern: '민무늬', color: '파랑' },
            { kind: '부채', style: '둥근', pattern: '민무늬', color: '분홍' }
          ],
          good: ['막대 손잡이', '무늬'],
          bad: '예쁜 모양'
        },
        {
          obj: '컵',
          items: [
            { kind: '컵', style: '손잡이', pattern: '무늬', color: '노랑' },
            { kind: '컵', style: '일반', pattern: '민무늬', color: '노랑' },
            { kind: '컵', style: '손잡이', pattern: '민무늬', color: '파랑' },
            { kind: '컵', style: '일반', pattern: '무늬', color: '파랑' },
            { kind: '컵', style: '손잡이', pattern: '무늬', color: '노랑' },
            { kind: '컵', style: '일반', pattern: '민무늬', color: '파랑' }
          ],
          good: ['손잡이', '노란색'],
          bad: '쓰기 편한 점'
        },
        {
          obj: '사탕',
          items: [
            { kind: '사탕', style: '막대사탕', color: '빨강' },
            { kind: '사탕', style: '알사탕', color: '파랑' },
            { kind: '사탕', style: '막대사탕', color: '파랑' },
            { kind: '사탕', style: '알사탕', color: '빨강' },
            { kind: '사탕', style: '막대사탕', color: '빨강' },
            { kind: '사탕', style: '알사탕', color: '파랑' }
          ],
          good: ['막대', '빨간색'],
          bad: '달콤한 맛'
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const items = R.shuffle(sc.items);
      const opts = R.shuffle([
        { text: sc.good[0], ok: true },
        { text: sc.good[1], ok: true },
        { text: sc.bad, ok: false }
      ]);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ'];
      const lines = [
        `${sc.obj}${H.josa(sc.obj, '을를')} ( ㄱ. ${opts[0].text}, ㄴ. ${opts[1].text}, ㄷ. ${opts[2].text} )`,
        '중에서 알맞은 것이 있는지 없는지로 분류하여 담습니다.'
      ];
      const okLabels = opts.map((o, i) => (o.ok ? labels[i] : null)).filter(Boolean);
      const correct = okLabels.join(', ');
      const wrongs = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'].filter(c => c !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${sc.obj}${H.josa(sc.obj, '을를')} 두 개의 상자에 나누어 담으려고 합니다. 분류 기준으로 알맞은 기호를 모두 고르세요.`,
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            cols: 3,
            items,
            emptyBoxes: 2,
            bottomBox: { lines }
          }
        },
        choices,
        answer,
        solution: `두 상자에 분명하게 나누어 담으려면 ${sc.good[0]} 또는 ${sc.good[1]}${H.josa(sc.good[1], '이가')} 있는 것과 없는 것으로 분류해야 하므로 ${correct}이다.`
      };
    }
  });

  // 묶음 4 (번호 6): 2단계 - 구슬/물건을 두 상자에 나누어 정리할 기준 찾기
  T.push({
    id: 'w20705',
    name: '두 상자에 나누어 정리할 분류 기준 고르기',
    pages: [6],
    level: 2,
    gen(R) {
      const SCENARIOS = [
        {
          obj: '구슬',
          items: [
            { kind: '구슬', color: '보라', s: 0.7 },
            { kind: '구슬', color: '파랑', s: 1.15 },
            { kind: '구슬', color: '초록', s: 0.7 },
            { kind: '구슬', color: '분홍', s: 1.15 },
            { kind: '구슬', color: '보라', s: 1.15 },
            { kind: '구슬', color: '주황', s: 0.7 },
            { kind: '구슬', color: '파랑', s: 0.7 },
            { kind: '구슬', color: '노랑', s: 1.15 },
            { kind: '구슬', color: '보라', s: 1.15 }
          ],
          good: '구슬의 크기',
          bad: ['구슬의 모양', '예쁜 구슬과 예쁘지 않은 구슬', '영롱한 구슬과 영롱하지 않은 구슬', '좋아하는 구슬과 좋아하지 않는 구슬']
        },
        {
          obj: '단추',
          items: [
            { kind: '단추', shape: '원', holes: 2, color: '빨강' },
            { kind: '단추', shape: '원', holes: 4, color: '파랑' },
            { kind: '단추', shape: '원', holes: 2, color: '노랑' },
            { kind: '단추', shape: '원', holes: 4, color: '초록' },
            { kind: '단추', shape: '원', holes: 2, color: '보라' },
            { kind: '단추', shape: '원', holes: 4, color: '분홍' },
            { kind: '단추', shape: '원', holes: 2, color: '주황' },
            { kind: '단추', shape: '원', holes: 4, color: '하늘' }
          ],
          good: '단추 구멍의 수',
          bad: ['단추의 모양', '예쁜 단추와 예쁘지 않은 단추', '비싼 단추와 싼 단추', '마음에 드는 단추와 마음에 들지 않는 단추']
        },
        {
          obj: '풍선',
          items: [
            { kind: '풍선', shape: '원', color: '빨강' },
            { kind: '풍선', shape: '하트', color: '분홍' },
            { kind: '풍선', shape: '원', color: '노랑' },
            { kind: '풍선', shape: '하트', color: '초록' },
            { kind: '풍선', shape: '원', color: '파랑' },
            { kind: '풍선', shape: '하트', color: '보라' },
            { kind: '풍선', shape: '원', color: '주황' },
            { kind: '풍선', shape: '하트', color: '하늘' }
          ],
          good: '풍선의 모양',
          bad: ['풍선의 크기', '예쁜 풍선과 예쁘지 않은 풍선', '가지고 싶은 풍선과 가지고 싶지 않은 풍선', '좋은 풍선과 나쁜 풍선']
        },
        {
          obj: '바지',
          items: [
            { kind: '바지', style: '반바지', color: '빨강' },
            { kind: '바지', style: '긴바지', color: '파랑' },
            { kind: '바지', style: '반바지', color: '노랑' },
            { kind: '바지', style: '긴바지', color: '초록' },
            { kind: '바지', style: '반바지', color: '보라' },
            { kind: '바지', style: '긴바지', color: '주황' }
          ],
          good: '바지의 길이',
          bad: ['편한 바지와 불편한 바지', '어울리는 바지와 어울리지 않는 바지', '입고 싶은 바지와 입고 싶지 않은 바지', '비싼 바지와 싼 바지']
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const items = R.shuffle(sc.items);
      const { choices, answer } = H.choices(R, sc.good, sc.bad);
      return {
        question: `${sc.obj}${H.josa(sc.obj, '을를')} 두 개의 상자에 나누어 정리하려고 합니다. 분류 기준으로 알맞은 것을 고르세요.`,
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            cols: items.length === 9 ? 5 : 4,
            items
          }
        },
        choices,
        answer,
        solution: `두 상자에 분명하게 나누어 담을 수 있는 기준은 '${sc.good}'이다.`
      };
    }
  });

  // 묶음 5 (번호 7, 8): 4단계 - 분류한 결과가 다른 이유와 같아지려면 어떻게 해야 하는지 설명하기
  T.push({
    id: 'w20706',
    name: '분류 결과가 서로 다른 이유와 바른 분류 기준',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const NAMES = [['수민', '유진'], ['승윤', '준영'], ['서연', '민호'], ['지아', '도윤']];
      const [n1, n2] = R.pick(NAMES);
      const SCENARIOS = [
        {
          obj: '과자',
          badRule: '맛있는 것과 맛없는 것',
          goodEx: '모양이나 색깔',
          wrongEx: '먹고 싶은 것',
          sec1: [
            { kind: '과자', shape: '원', color: '노랑' },
            { kind: '과자', shape: '원', color: '노랑' },
            { kind: '과자', shape: '세모', color: '노랑' },
            { kind: '과자', shape: '네모', color: '노랑' }
          ],
          sec2: [
            { kind: '과자', shape: '원', color: '노랑' },
            { kind: '과자', shape: '네모', color: '노랑' },
            { kind: '과자', shape: '세모', color: '노랑' },
            { kind: '과자', shape: '세모', color: '노랑' }
          ]
        },
        {
          obj: '동물',
          badRule: '귀여운 것과 귀엽지 않은 것',
          goodEx: '주로 활동하는 곳',
          wrongEx: '좋아하는 것',
          sec1: [
            { kind: '동물', name: '강아지', label: '강아지' },
            { kind: '동물', name: '고양이', label: '고양이' },
            { kind: '동물', name: '참새', label: '참새' }
          ],
          sec2: [
            { kind: '동물', name: '물고기', label: '물고기' },
            { kind: '동물', name: '토끼', label: '토끼' },
            { kind: '동물', name: '오리', label: '오리' }
          ]
        },
        {
          obj: '풍선',
          badRule: '예쁜 것과 예쁘지 않은 것',
          goodEx: '풍선의 색깔',
          wrongEx: '마음에 드는 것',
          sec1: [
            { kind: '풍선', shape: '원', color: '빨강' },
            { kind: '풍선', shape: '하트', color: '노랑' },
            { kind: '풍선', shape: '별', color: '파랑' }
          ],
          sec2: [
            { kind: '풍선', shape: '원', color: '노랑' },
            { kind: '풍선', shape: '하트', color: '빨강' },
            { kind: '풍선', shape: '별', color: '빨강' }
          ]
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const ask3 = R.int(0, 1) === 1;
      let lines, correct, wrongs;
      if (!ask3) {
        lines = [
          `[이유] 분류한 결과가 서로 다른 이유는`,
          `분류 기준이 ㉠ 때문입니다.`,
          `→ 분류한 결과가 같으려면 ㉡ 기준을 정하여`,
          `분류해야 합니다.`
        ];
        correct = '㉠ 분명하지 않기, ㉡ 분명한';
        wrongs = [
          '㉠ 분명하기, ㉡ 분명한',
          '㉠ 분명하지 않기, ㉡ 분명하지 않은',
          '㉠ 분명하기, ㉡ 분명하지 않은',
          '㉠ 같기, ㉡ 서로 다른'
        ];
      } else {
        lines = [
          `[이유] 분류 기준이 ㉠ 때문입니다.`,
          `→ 분류한 결과가 같으려면 ㉡처럼`,
          `㉢ 기준을 정하여 분류해야 합니다.`
        ];
        correct = `㉠ 분명하지 않기, ㉡ ${sc.goodEx}, ㉢ 분명한`;
        wrongs = [
          `㉠ 분명하기, ㉡ ${sc.goodEx}, ㉢ 분명한`,
          `㉠ 분명하지 않기, ㉡ ${sc.wrongEx}, ㉢ 분명한`,
          `㉠ 분명하지 않기, ㉡ ${sc.goodEx}, ㉢ 분명하지 않은`,
          `㉠ 분명하기, ㉡ ${sc.wrongEx}, ㉢ 분명하지 않은`
        ];
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${[n1, n2].map(n => H.josa(n, '이가') === '이' ? n + '이' : n)[0]}${H.josa(n1, '이가') === '이' ? '와' : H.josa(n1, '과와')} ${H.josa(n2, '이가') === '이' ? n2 + '이가' : n2 + '가'} ${sc.obj}${H.josa(sc.obj, '을를')} '${sc.badRule}'에 따라 분류하였습니다. 분류한 결과를 보고 빈칸에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n` + lines.join(' '),
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            sections: [
              { title: n1, cols: 2, items: R.shuffle(sc.sec1) },
              { title: n2, cols: 2, items: R.shuffle(sc.sec2) }
            ]
          }
        },
        choices,
        answer,
        solution: `'${sc.badRule}'은 사람마다 생각이 달라 기준이 분명하지 않으므로, ${sc.goodEx}처럼 분명한 기준을 정해 분류해야 한다.`
      };
    }
  });

  // 묶음 6 (번호 9): 3단계 - 동물을 어떻게 분류할 수 있는지 바르게 설명한 사람 모두 고르기
  T.push({
    id: 'w20707',
    name: '분류 방법을 바르게 설명한 사람 모두 고르기',
    pages: [9],
    level: 3,
    gen(R) {
      const NAMES = R.sample(['희정', '지민', '우진', '서영', '민수', '유나'], 3);
      const SCENARIOS = [
        {
          obj: '동물',
          items: [
            { kind: '동물', name: '강아지', label: '강아지' },
            { kind: '동물', name: '참새', label: '참새' },
            { kind: '동물', name: '상어', label: '상어' },
            { kind: '동물', name: '고양이', label: '고양이' },
            { kind: '동물', name: '토끼', label: '토끼' },
            { kind: '동물', name: '오리', label: '오리' }
          ],
          good: ['사는 곳에 따라 분류할 수 있어.', '다리의 수로 분류할 수 있어.', '날개가 있는 것과 없는 것으로 분류할 수 있어.'],
          bad: ['동물과 식물로 분류할 수 있어.', '귀여운 것과 귀엽지 않은 것으로 분류할 수 있어.']
        },
        {
          obj: '단추',
          items: [
            { kind: '단추', shape: '원', holes: 2, color: '빨강' },
            { kind: '단추', shape: '네모', holes: 4, color: '파랑' },
            { kind: '단추', shape: '세모', holes: 2, color: '노랑' },
            { kind: '단추', shape: '원', holes: 4, color: '파랑' },
            { kind: '단추', shape: '네모', holes: 2, color: '빨강' },
            { kind: '단추', shape: '세모', holes: 4, color: '노랑' }
          ],
          good: ['모양에 따라 분류할 수 있어.', '색깔에 따라 분류할 수 있어.', '구멍의 수로 분류할 수 있어.'],
          bad: ['예쁜 것과 예쁘지 않은 것으로 분류할 수 있어.', '단추와 구슬로 분류할 수 있어.']
        },
        {
          obj: '사탕',
          items: [
            { kind: '사탕', style: '막대사탕', color: '빨강' },
            { kind: '사탕', style: '알사탕', color: '파랑' },
            { kind: '사탕', style: '별사탕', color: '노랑' },
            { kind: '사탕', style: '막대사탕', color: '파랑' },
            { kind: '사탕', style: '알사탕', color: '노랑' },
            { kind: '사탕', style: '별사탕', color: '빨강' }
          ],
          good: ['사탕의 모양으로 분류할 수 있어.', '사탕의 색깔로 분류할 수 있어.', '막대가 있는 것과 없는 것으로 분류할 수 있어.'],
          bad: ['맛있는 것과 맛없는 것으로 분류할 수 있어.', '사탕과 과자로 분류할 수 있어.']
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const g2 = R.sample(sc.good, 2);
      const b1 = R.pick(sc.bad);
      const assigned = R.shuffle([
        { text: g2[0], ok: true },
        { text: g2[1], ok: true },
        { text: b1, ok: false }
      ]);
      const lines = assigned.map((a, i) => `${NAMES[i]}: ${a.text}`);
      const okNames = assigned.map((a, i) => (a.ok ? NAMES[i] : null)).filter(Boolean);
      const correct = okNames.join(', ');
      const allCombos = [
        NAMES[0],
        NAMES[1],
        NAMES[2],
        `${NAMES[0]}, ${NAMES[1]}`,
        `${NAMES[0]}, ${NAMES[2]}`,
        `${NAMES[1]}, ${NAMES[2]}`,
        `${NAMES[0]}, ${NAMES[1]}, ${NAMES[2]}`
      ].filter(c => c !== correct);
      const { choices, answer } = H.choices(R, correct, allCombos);
      return {
        question: `${sc.obj}${H.josa(sc.obj, '을를')} 어떻게 분류할 수 있는지 바르게 설명한 사람을 모두 고르세요.`,
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            cols: 3,
            items: R.shuffle(sc.items),
            bottomBox: { lines }
          }
        },
        choices,
        answer,
        solution: `'${b1}'는 알맞은 분류 기준이 아니므로 바르게 설명한 사람은 ${correct}이다.`
      };
    }
  });

  // 묶음 7 (번호 10): 2단계 - 주사위를 어떻게 분류할 수 있는지 바르게 설명한 사람 모두 고르기
  T.push({
    id: 'w20708',
    name: '주사위를 분류하는 방법을 바르게 설명한 사람 고르기',
    pages: [10],
    level: 2,
    gen(R) {
      const NAMES = R.sample(['서영', '희진', '민수', '지호', '수아', '태민'], 3);
      const COLORS = R.sample(['파랑', '분홍', '노랑', '초록'], 3);
      const PIPS = R.sample([1, 2, 3, 4, 5, 6], 3);
      const items = [];
      for (let i = 0; i < 12; i++) {
        items.push({
          color: COLORS[i % 3],
          pips: PIPS[Math.floor(i / 4) % 3]
        });
      }
      const shuffledItems = R.shuffle(items);
      const badList = [
        '모양으로 분류할 수 있어.',
        '크기로 분류할 수 있어.',
        '예쁜 주사위와 예쁘지 않은 주사위로 분류할 수 있어.'
      ];
      const badText = R.pick(badList);
      const assigned = R.shuffle([
        { text: '색깔로 분류할 수 있어.', ok: true },
        { text: '눈의 수로 분류할 수 있어.', ok: true },
        { text: badText, ok: false }
      ]);
      const boxLines = assigned.map((a, i) => `${NAMES[i]}: ${a.text}`);
      const okNames = assigned.map((a, i) => (a.ok ? NAMES[i] : null)).filter(Boolean);
      const correct = okNames.join(', ');
      const allCombos = [
        NAMES[0],
        NAMES[1],
        NAMES[2],
        `${NAMES[0]}, ${NAMES[1]}`,
        `${NAMES[0]}, ${NAMES[2]}`,
        `${NAMES[1]}, ${NAMES[2]}`,
        `${NAMES[0]}, ${NAMES[1]}, ${NAMES[2]}`
      ].filter(c => c !== correct);
      const { choices, answer } = H.choices(R, correct, allCombos);
      return {
        question: boxLines.map(s => s.split(': ')[0] + ' 학생은 「' + s.split(': ')[1] + '」라고 말했습니다.').join(' ') + ' 주사위를 어떻게 분류할 수 있는지 바르게 설명한 사람을 모두 고르세요.',
        figure: {
          tool: 'drawClassifyBoxE41H',
          input: {
            mode: 'diceGrid',
            cols: 4,
            dice: shuffledItems.map(d => ({ color: d.color, val: d.pips }))
          }
        },
        choices,
        answer,
        solution: `주사위의 모양과 크기는 모두 같으므로 색깔이나 눈의 수로 분류할 수 있다. 바르게 설명한 사람은 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (번호 11, 12): 2단계 - 색깔에 따라 분류하여 번호 고르기
  T.push({
    id: 'w20709',
    name: '색깔에 따라 분류하여 번호 찾기',
    pages: [11, 12],
    level: 2,
    gen(R) {
      const CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦'];
      const SCENARIOS = [
        {
          title: '과일과 채소입니다.',
          c1Name: '초록색',
          c2Name: '빨간색',
          c1Pool: [
            { kind: '과일채소', style: '오이', color: '초록', label: '오이' },
            { kind: '과일채소', style: '포도', color: '초록', label: '청포도' },
            { kind: '과일채소', style: '호박', color: '초록', label: '애호박' },
            { kind: '과일채소', style: '브로콜리', color: '초록', label: '브로콜리' }
          ],
          c2Pool: [
            { kind: '과일채소', style: '사과', color: '빨강', label: '사과' },
            { kind: '과일채소', style: '고추', color: '빨강', label: '고추' },
            { kind: '과일채소', style: '딸기', color: '빨강', label: '딸기' }
          ]
        },
        {
          title: '풍선입니다.',
          c1Name: '파란색',
          c2Name: '빨간색',
          c1Pool: [
            { kind: '풍선', shape: '원', color: '파랑' },
            { kind: '풍선', shape: '하트', color: '파랑' },
            { kind: '풍선', shape: '별', color: '파랑' },
            { kind: '풍선', shape: '원', color: '파랑' }
          ],
          c2Pool: [
            { kind: '풍선', shape: '원', color: '빨강' },
            { kind: '풍선', shape: '하트', color: '빨강' }
          ]
        },
        {
          title: '단추입니다.',
          c1Name: '노란색',
          c2Name: '파란색',
          c1Pool: [
            { kind: '단추', shape: '원', holes: 2, color: '노랑' },
            { kind: '단추', shape: '네모', holes: 4, color: '노랑' },
            { kind: '단추', shape: '세모', holes: 2, color: '노랑' }
          ],
          c2Pool: [
            { kind: '단추', shape: '원', holes: 4, color: '파랑' },
            { kind: '단추', shape: '네모', holes: 2, color: '파랑' },
            { kind: '단추', shape: '세모', holes: 4, color: '파랑' }
          ]
        },
        {
          title: '사탕입니다.',
          c1Name: '빨간색',
          c2Name: '초록색',
          c1Pool: [
            { kind: '사탕', style: '막대사탕', color: '빨강' },
            { kind: '사탕', style: '알사탕', color: '빨강' },
            { kind: '사탕', style: '별사탕', color: '빨강' },
            { kind: '사탕', style: '막대사탕', color: '빨강' }
          ],
          c2Pool: [
            { kind: '사탕', style: '알사탕', color: '초록' },
            { kind: '사탕', style: '별사탕', color: '초록' },
            { kind: '사탕', style: '막대사탕', color: '초록' }
          ]
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const combined = R.shuffle([
        ...sc.c1Pool.map(x => ({ ...x, grp: 1 })),
        ...sc.c2Pool.map(x => ({ ...x, grp: 2 }))
      ]);
      const g1Nums = [];
      const g2Nums = [];
      combined.forEach((it, idx) => {
        if (it.grp === 1) g1Nums.push(CIRC[idx]);
        else g2Nums.push(CIRC[idx]);
      });
      const askFirst = R.int(0, 1) === 0;
      const targetName = askFirst ? sc.c1Name : sc.c2Name;
      const targetSym = askFirst ? '㉠' : '㉡';
      const correctList = askFirst ? g1Nums : g2Nums;
      const otherList = askFirst ? g2Nums : g1Nums;
      const correct = correctList.join(', ');

      const wrongs = [
        otherList.join(', '),
        [...correctList.slice(0, -1), otherList[0]].sort().join(', '),
        [...otherList.slice(0, -1), correctList[0]].sort().join(', '),
        correctList.slice(0, -1).join(', '),
        [...correctList, otherList[0]].sort().join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${sc.title} 색깔에 따라 분류할 때 ${targetName} 칸(${targetSym})에 들어갈 번호를 모두 고르세요.`,
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            cols: combined.length === 7 ? 4 : 3,
            numbered: true,
            items: combined,
            table: {
              headers: [sc.c1Name, sc.c2Name],
              rows: [['㉠', '㉡']]
            }
          }
        },
        choices,
        answer,
        solution: `${targetName}인 것을 모두 찾으면 ${correct}이다.`
      };
    }
  });

  // 묶음 9, 12-1 (번호 13, 17): 2단계 - 과자를 정해진 기준에 따라 바르게 분류한 기호 찾기
  T.push({
    id: 'w20710',
    name: '정해진 기준에 따라 바르게 분류한 기호 찾기',
    pages: [13, 17],
    level: 2,
    gen(R) {
      const CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫'];
      const SHAPES = [
        { shape: '별', header: '별 모양' },
        { shape: '하트', header: '하트 모양' },
        { shape: '마름모', header: '다이아몬드 모양' }
      ];
      const COLORS = ['주황', '초록', '노랑'];
      const raw = [
        { shape: '별', color: COLORS[0] },
        { shape: '별', color: COLORS[1] },
        { shape: '별', color: COLORS[1] },
        { shape: '별', color: COLORS[0] },
        { shape: '하트', color: COLORS[0] },
        { shape: '하트', color: COLORS[1] },
        { shape: '하트', color: COLORS[1] },
        { shape: '하트', color: COLORS[0] },
        { shape: '마름모', color: COLORS[1] },
        { shape: '마름모', color: COLORS[0] },
        { shape: '마름모', color: COLORS[0] },
        { shape: '마름모', color: COLORS[1] }
      ];
      const items = R.shuffle(raw).map(x => ({ kind: '과자', shape: x.shape, color: x.color }));
      const byShape = { 별: [], 하트: [], 마름모: [] };
      items.forEach((it, idx) => {
        byShape[it.shape].push(CIRC[idx]);
      });

      const targetIdx = R.int(0, 2);
      const labels = ['가', '나', '다'];
      const targetLabel = labels[targetIdx];
      const targetShape = SHAPES[targetIdx];
      const correct = byShape[targetShape.shape].join(', ');

      const other1 = byShape[SHAPES[(targetIdx + 1) % 3].shape];
      const other2 = byShape[SHAPES[(targetIdx + 2) % 3].shape];
      const cList = byShape[targetShape.shape];

      const wrongs = [
        other1.join(', '),
        other2.join(', '),
        [cList[0], cList[1], cList[2], other1[0]].sort().join(', '),
        [cList[0], cList[1], other1[1], other2[0]].sort().join(', '),
        [other1[0], other1[1], other2[1], cList[3]].sort().join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `과자를 모양에 따라 분류할 때 '${targetLabel}(${targetShape.header})'에 들어갈 번호를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            cols: 6,
            numbered: true,
            items,
            table: {
              headers: SHAPES.map(s => s.header),
              rows: [['가', '나', '다']]
            }
          }
        },
        choices,
        answer,
        solution: `${targetShape.header} 과자의 번호를 모두 찾으면 ${correct}이다.`
      };
    }
  });

  // 묶음 10 (번호 14): 3단계 - 도형 조각을 모양에 따라 분류하여 번호 고르기
  T.push({
    id: 'w20711',
    name: '조각을 모양에 따라 분류하여 번호 찾기',
    pages: [14],
    level: 3,
    gen(R) {
      const CIRC = ['①', '②', '③', '④', '⑤', '⑥'];
      const SCENARIOS = [
        {
          h1: '사각형',
          h2: '삼각형',
          s1: '네모',
          s2: '세모',
          c1: 4,
          c2: 2
        },
        {
          h1: '삼각형',
          h2: '사각형',
          s1: '세모',
          s2: '네모',
          c1: 3,
          c2: 3
        },
        {
          h1: '원',
          h2: '사각형',
          s1: '원',
          s2: '네모',
          c1: 2,
          c2: 4
        },
        {
          h1: '사각형',
          h2: '원',
          s1: '네모',
          s2: '원',
          c1: 3,
          c2: 3
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const COLORS = ['빨강', '초록', '파랑', '노랑', '주황', '보라'];
      const raw = [];
      for (let i = 0; i < sc.c1; i++) raw.push({ kind: '색종이', shape: sc.s1, color: COLORS[i], grp: 1 });
      for (let i = 0; i < sc.c2; i++) raw.push({ kind: '색종이', shape: sc.s2, color: COLORS[sc.c1 + i], grp: 2 });
      const items = R.shuffle(raw);
      const g1 = [];
      const g2 = [];
      items.forEach((it, idx) => {
        if (it.grp === 1) g1.push(CIRC[idx]);
        else g2.push(CIRC[idx]);
      });
      const correct = `㉠ ${g1.join(', ')}이고 ㉡ ${g2.join(', ')}`;
      const wrongs = [
        `㉠ ${g2.join(', ')}이고 ㉡ ${g1.join(', ')}`,
        `㉠ ${[...g1.slice(0, -1), g2[0]].sort().join(', ')}이고 ㉡ ${[...g2.slice(1), g1[g1.length - 1]].sort().join(', ')}`,
        `㉠ ${g1.slice(0, -1).join(', ')}이고 ㉡ ${[...g2, g1[g1.length - 1]].sort().join(', ')}`,
        `㉠ ${[...g1, g2[0]].sort().join(', ')}이고 ㉡ ${g2.slice(1).join(', ')}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '조각을 모양에 따라 분류할 때 ㉠, ㉡에 들어갈 조각 번호를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            cols: 3,
            numbered: true,
            items,
            table: {
              headers: ['모양', sc.h1, sc.h2],
              rows: [['조각 번호', '㉠', '㉡']]
            }
          }
        },
        choices,
        answer,
        solution: `${sc.h1}(㉠)은 ${g1.join(', ')}이고, ${sc.h2}(㉡)은 ${g2.join(', ')}이다.`
      };
    }
  });

  // 묶음 11 (번호 15, 16): 2단계 - 기준에 따라 물건을 알맞게 분류하기 (선 잇기 변형 -> 객관식)
  T.push({
    id: 'w20712',
    name: '기준에 따라 가게나 종류에 알맞은 물건 고르기',
    pages: [15, 16],
    level: 2,
    gen(R) {
      const SCENARIOS = [
        {
          qPrefix: '기준에 따라 물건을 알맞게 분류하여 가게를 만들려고 합니다.',
          cat1: '문구점',
          cat2: '채소 가게',
          g1: [
            { kind: '물건', style: '공책', label: '공책' },
            { kind: '물건', style: '풀', label: '풀' }
          ],
          g2: [
            { kind: '과일채소', style: '호박', label: '호박' },
            { kind: '과일채소', style: '브로콜리', label: '브로콜리' }
          ]
        },
        {
          qPrefix: '기준에 따라 재활용품을 알맞게 분류하여 버리려고 합니다.',
          cat1: '캔류',
          cat2: '비닐류',
          g1: [
            { kind: '물건', style: '통조림', label: '통조림' },
            { kind: '음료수', style: '캔', label: '음료수 캔' }
          ],
          g2: [
            { kind: '물건', style: '과자봉지', label: '과자 봉지' },
            { kind: '물건', style: '비닐봉지', label: '비닐봉지' }
          ]
        },
        {
          qPrefix: '기준에 따라 음식을 알맞게 분류하여 정리하려고 합니다.',
          cat1: '과일',
          cat2: '과자',
          g1: [
            { kind: '과일채소', style: '사과', label: '사과' },
            { kind: '과일채소', style: '딸기', label: '딸기' }
          ],
          g2: [
            { kind: '과자', shape: '별', color: '노랑', label: '별 과자' },
            { kind: '과자', shape: '하트', color: '분홍', label: '하트 과자' }
          ]
        },
        {
          qPrefix: '기준에 따라 물건을 알맞게 분류하여 상자에 담으려고 합니다.',
          cat1: '학용품',
          cat2: '장난감',
          g1: [
            { kind: '색연필', color: '빨강', label: '색연필' },
            { kind: '물건', style: '공책', label: '공책' }
          ],
          g2: [
            { kind: '공', style: '축구공', label: '축구공' },
            { kind: '풍선', shape: '원', color: '파랑', label: '풍선' }
          ]
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const labels = ['가', '나', '다', '라'];
      const combined = R.shuffle([
        ...sc.g1.map(x => ({ ...x, grp: 1 })),
        ...sc.g2.map(x => ({ ...x, grp: 2 }))
      ]).map((x, i) => ({ ...x, label: `${labels[i]}. ${x.label}`, sym: labels[i] }));

      const askFirst = R.int(0, 1) === 0;
      const targetCat = askFirst ? sc.cat1 : sc.cat2;
      const targetGrp = askFirst ? 1 : 2;
      const okSyms = combined.filter(x => x.grp === targetGrp).map(x => x.sym);
      const correct = okSyms.join(', ');
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'].filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, allPairs);
      return {
        question: `${sc.qPrefix} '${targetCat}'에 알맞은 물건을 모두 찾아 기호를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            cols: 2,
            items: combined
          }
        },
        choices,
        answer,
        solution: `'${targetCat}'에 알맞은 물건은 ${correct}이다.`
      };
    }
  });

  // 묶음 12-2 (번호 18): 2단계 - 입체 모양(상자/둥근기둥/공)에 따라 물건 번호 분류하기
  T.push({
    id: 'w20713',
    name: '물건을 입체 모양에 따라 분류하여 번호 찾기',
    pages: [18],
    level: 2,
    gen(R) {
      const CIRC = ['①', '②', '③', '④', '⑤', '⑥'];
      const BOX_POOL = [
        { kind: '책', color: '초록' },
        { kind: '주사위', color: '파랑' },
        { kind: '지우개', color: '노랑' }
      ];
      const CYL_POOL = [
        { kind: '두루마리휴지' },
        { kind: '음료수캔', color: '초록' }
      ];
      const SPH_POOL = [
        { kind: '농구공' },
        { kind: '축구공' },
        { kind: '야구공' },
        { kind: '수박' }
      ];
      const b2 = R.sample(BOX_POOL, 2).map(x => ({ ...x, shapeType: '상자' }));
      const c2 = R.sample(CYL_POOL, 2).map(x => ({ ...x, shapeType: '둥근기둥' }));
      const s2 = R.sample(SPH_POOL, 2).map(x => ({ ...x, shapeType: '공' }));
      const items = R.shuffle([...b2, ...c2, ...s2]).map((x, i) => ({ ...x, label: CIRC[i] }));

      const byType = { 상자: [], 둥근기둥: [], 공: [] };
      items.forEach((it, idx) => {
        byType[it.shapeType].push(CIRC[idx]);
      });

      const SHAPES = [
        { key: '상자', sym: '㉠', name: '상자 모양' },
        { key: '둥근기둥', sym: '㉡', name: '둥근기둥 모양' },
        { key: '공', sym: '㉢', name: '공 모양' }
      ];
      const target = R.pick(SHAPES);
      const correct = byType[target.key].join(', ');
      const allPairs = [];
      for (let i = 0; i < 6; i++) {
        for (let j = i + 1; j < 6; j++) {
          const p = `${CIRC[i]}, ${CIRC[j]}`;
          if (p !== correct) allPairs.push(p);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.sample(allPairs, 5));
      return {
        question: `물건을 모양에 따라 분류할 때 ${target.sym}(${target.name})에 들어갈 번호를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawShapeObjectsE12H',
          input: {
            mode: 'objectBoxAndChoices',
            items,
            table: {
              headers: ['상자 모양', '둥근기둥 모양', '공 모양'],
              rows: [['㉠', '㉡', '㉢']]
            }
          }
        },
        choices,
        answer,
        solution: `${target.name}(${target.sym})에 해당하는 물건은 ${correct}이다.`
      };
    }
  });

  // 묶음 13 (번호 19, 20, 21, 22): 3단계 - 종류나 모양에 따라 분류하고 그 수 세기
  T.push({
    id: 'w20714',
    name: '기준에 따라 분류하여 수 세기',
    pages: [19, 20, 21, 22],
    level: 3,
    gen(R) {
      const SCENARIOS = [
        {
          q: '방에 있는 물건을 조사하였습니다. 물건을 모양에 따라 분류하고 그 수를 세어 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          mode: 'shape',
          cats: ['상자 모양', '둥근기둥 모양', '공 모양'],
          rowTitle: '물건 수(개)',
          pools: [
            [
              { kind: '주사위', color: '분홍' },
              { kind: '책', color: '초록' },
              { kind: '지우개', color: '노랑' }
            ],
            [
              { kind: '음료수캔', color: '파랑' },
              { kind: '두루마리휴지' },
              { kind: '음료수캔', color: '초록' }
            ],
            [
              { kind: '축구공' },
              { kind: '농구공' },
              { kind: '야구공' },
              { kind: '수박' }
            ]
          ],
          totalMin: 6,
          totalMax: 8
        },
        {
          q: '반 친구들이 좋아하는 과일 우유를 조사하였습니다. 우유를 맛에 따라 분류하고 그 수를 세어 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          mode: 'box',
          cats: ['바나나 맛', '딸기 맛', '메론 맛'],
          rowTitle: '우유 수(개)',
          pools: [
            [{ kind: '우유', color: '노랑', subLabel: '바나나' }],
            [{ kind: '우유', color: '분홍', subLabel: '딸기' }],
            [{ kind: '우유', color: '초록', subLabel: '메론' }]
          ],
          totalMin: 8,
          totalMax: 12
        },
        {
          q: '과일 가게에 있는 과일을 조사하였습니다. 과일을 종류에 따라 분류하고 그 수를 세어 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          mode: 'box',
          cats: ['사과', '바나나', '귤'],
          rowTitle: '과일 수(개)',
          pools: [
            [{ kind: '사과', color: '빨강' }],
            [{ kind: '바나나', color: '노랑' }],
            [{ kind: '귤', color: '주황' }]
          ],
          totalMin: 8,
          totalMax: 12
        },
        {
          q: '책상 위에 있는 종이접기 작품을 조사하였습니다. 종류에 따라 분류하고 그 수를 세어 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          mode: 'box',
          cats: ['종이배', '종이학', '별'],
          rowTitle: '작품 수(개)',
          pools: [
            [{ kind: '종이배', color: '파랑' }],
            [{ kind: '종이학', color: '분홍' }],
            [{ kind: '별', color: '노랑' }]
          ],
          totalMin: 8,
          totalMax: 10
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('"귤"') || j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      let c1, c2, c3;
      if (sc.mode === 'shape') {
        c1 = R.int(1, 3);
        c2 = R.int(1, 2);
        c3 = R.int(1, 3);
      } else {
        c1 = R.int(2, 5);
        c2 = R.int(2, 4);
        c3 = R.int(2, 4);
      }
      const items = [];
      for (let i = 0; i < c1; i++) items.push({ ...sc.pools[0][i % sc.pools[0].length] });
      for (let i = 0; i < c2; i++) items.push({ ...sc.pools[1][i % sc.pools[1].length] });
      for (let i = 0; i < c3; i++) items.push({ ...sc.pools[2][i % sc.pools[2].length] });
      const shuffled = R.shuffle(items);

      const correct = `㉠ ${c1}, ㉡ ${c2}, ㉢ ${c3}`;
      const wrongs = [
        `㉠ ${c2}, ㉡ ${c1}, ㉢ ${c3}`,
        `㉠ ${c1}, ㉡ ${c3}, ㉢ ${c2}`,
        `㉠ ${c1 + 1}, ㉡ ${c2}, ㉢ ${Math.max(1, c3 - 1)}`,
        `㉠ ${Math.max(1, c1 - 1)}, ㉡ ${c2 + 1}, ㉢ ${c3}`,
        `㉠ ${c3}, ㉡ ${c2}, ㉢ ${c1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const figure = sc.mode === 'shape'
        ? {
            tool: 'drawShapeObjectsE12H',
            input: {
              mode: 'objectBoxAndChoices',
              items: shuffled,
              table: {
                headers: ['모양', ...sc.cats],
                rows: [[sc.rowTitle, '㉠', '㉡', '㉢']]
              }
            }
          }
        : {
            tool: 'drawClassifyBoxE41H',
            input: {
              mode: 'itemsAndTable',
              cols: shuffled.length <= 8 ? 4 : 5,
              items: shuffled,
              table: {
                headers: ['종류', ...sc.cats],
                rows: [[sc.rowTitle, '㉠', '㉡', '㉢']]
              }
            }
          };

      return {
        question: sc.q,
        figure,
        choices,
        answer,
        solution: `종류별로 세어 보면 ${sc.cats[0]}은 ${c1}개, ${sc.cats[1]}은 ${c2}개, ${sc.cats[2]}은 ${c3}개이다.`
      };
    }
  });

  // 묶음 14 (번호 23, 24): 3단계 - 정해진 기준(색깔/장소 등)에 따라 분류하고 그 수 세기
  T.push({
    id: 'w20715',
    name: '정해진 기준에 따라 분류하고 수 세기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const SCENARIOS = [
        {
          q: '여러 가지 블록입니다. 블록을 색깔에 따라 분류하고 그 수를 세어 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          criterion: '색깔',
          rowTitle: '블록의 수(개)',
          cats: ['파란색', '노란색', '빨간색'],
          makeItem: (catIdx, R) => {
            const colors = ['파랑', '노랑', '빨강'];
            const kinds = ['원', '세모', '네모'];
            return { kind: R.pick(kinds), color: colors[catIdx] };
          }
        },
        {
          q: '여러 가지 도형 조각입니다. 조각을 모양에 따라 분류하고 그 수를 세어 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          criterion: '모양',
          rowTitle: '조각의 수(개)',
          cats: ['원', '삼각형', '사각형'],
          makeItem: (catIdx, R) => {
            const kinds = ['원', '세모', '네모'];
            const colors = ['파랑', '노랑', '빨강', '초록'];
            return { kind: kinds[catIdx], color: R.pick(colors) };
          }
        },
        {
          q: '친구들이 좋아하는 놀이를 조사하였습니다. 놀이를 하는 장소에 따라 분류하고 그 수를 세어 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          criterion: '운동 장소',
          rowTitle: '운동 수(개)',
          cats: ['땅', '얼음', '물'],
          fixedPools: [
            [
              { kind: '놀이', style: '축구', label: '축구' },
              { kind: '놀이', style: '야구', label: '야구' },
              { kind: '놀이', style: '농구', label: '농구' },
              { kind: '놀이', style: '높이뛰기', label: '높이뛰기' },
              { kind: '놀이', style: '줄넘기', label: '줄넘기' }
            ],
            [
              { kind: '놀이', style: '스케이트', label: '피겨 스케이팅' },
              { kind: '놀이', style: '쇼트트랙', label: '쇼트트랙' },
              { kind: '놀이', style: '썰매', label: '썰매 타기' }
            ],
            [
              { kind: '놀이', style: '수영', label: '수영' },
              { kind: '놀이', style: '수구', label: '수구' },
              { kind: '놀이', style: '다이빙', label: '다이빙' }
            ]
          ]
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      let c1, c2, c3, items = [];
      if (sc.fixedPools) {
        c1 = R.int(3, 4);
        c2 = R.int(2, 3);
        c3 = R.int(2, 3);
        items.push(...R.sample(sc.fixedPools[0], c1));
        items.push(...R.sample(sc.fixedPools[1], c2));
        items.push(...R.sample(sc.fixedPools[2], c3));
      } else {
        c1 = R.int(3, 5);
        c2 = R.int(3, 5);
        c3 = R.int(3, 5);
        for (let i = 0; i < c1; i++) items.push(sc.makeItem(0, R));
        for (let i = 0; i < c2; i++) items.push(sc.makeItem(1, R));
        for (let i = 0; i < c3; i++) items.push(sc.makeItem(2, R));
      }
      const shuffled = R.shuffle(items);
      const correct = `㉠ ${c1}, ㉡ ${c2}, ㉢ ${c3}`;
      const wrongs = [
        `㉠ ${c2}, ㉡ ${c1}, ㉢ ${c3}`,
        `㉠ ${c1}, ㉡ ${c3}, ㉢ ${c2}`,
        `㉠ ${c1 + 1}, ㉡ ${c2}, ㉢ ${Math.max(1, c3 - 1)}`,
        `㉠ ${Math.max(1, c1 - 1)}, ㉡ ${c2 + 1}, ㉢ ${c3}`,
        `㉠ ${c3}, ㉡ ${c2}, ㉢ ${c1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const figure = sc.fixedPools
        ? {
            tool: 'drawClassGridE40H',
            input: {
              cols: 4,
              items: shuffled,
              table: {
                headers: [sc.criterion, ...sc.cats],
                rows: [[sc.rowTitle, '㉠', '㉡', '㉢']]
              }
            }
          }
        : {
            tool: 'drawClassifyBoxE41H',
            input: {
              mode: 'itemsAndTable',
              cols: 5,
              items: shuffled,
              table: {
                headers: [sc.criterion, ...sc.cats],
                rows: [[sc.rowTitle, '㉠', '㉡', '㉢']]
              }
            }
          };

      return {
        question: sc.q,
        figure,
        choices,
        answer,
        solution: `${sc.cats[0]}은 ${c1}개, ${sc.cats[1]}은 ${c2}개, ${sc.cats[2]}은 ${c3}개이다.`
      };
    }
  });

  // 묶음 15-1 (번호 25): 3단계 - 붙임딱지의 분류 기준을 정하여 표 완성하기
  T.push({
    id: 'w20716',
    name: '붙임딱지의 기준을 정하여 분류하고 표 완성하기',
    pages: [25],
    level: 3,
    gen(R) {
      const byColor = R.int(0, 1) === 0;
      const SHAPES = ['하트', '별', '원'];
      const COLORS = [
        { code: '빨강', name: '빨간색' },
        { code: '초록', name: '초록색' },
        { code: '파랑', name: '파란색' }
      ];
      const c1 = R.int(4, 6);
      const c2 = R.int(4, 6);
      const c3 = R.int(4, 6);
      const counts = [c1, c2, c3];
      const items = [];
      if (byColor) {
        for (let g = 0; g < 3; g++) {
          for (let i = 0; i < counts[g]; i++) {
            items.push({
              kind: '붙임딱지',
              color: COLORS[g].code,
              shape: SHAPES[i % 3]
            });
          }
        }
      } else {
        for (let g = 0; g < 3; g++) {
          for (let i = 0; i < counts[g]; i++) {
            items.push({
              kind: '붙임딱지',
              shape: SHAPES[g],
              color: COLORS[i % 3].code
            });
          }
        }
      }
      const shuffled = R.shuffle(items);
      const criterion = byColor ? '색깔' : '모양';
      const headers = byColor ? COLORS.map(c => c.name) : ['하트', '별', '원'];
      const correct = `㉠ ${criterion}, ㉡ ${headers[2]}, ㉢ ${c1}, ㉣ ${c2}, ㉤ ${c3}`;
      const otherCrit = byColor ? '모양' : '색깔';
      const wrongs = [
        `㉠ ${otherCrit}, ㉡ ${headers[2]}, ㉢ ${c1}, ㉣ ${c2}, ㉤ ${c3}`,
        `㉠ ${criterion}, ㉡ ${headers[2]}, ㉢ ${c2}, ㉣ ${c1}, ㉤ ${c3}`,
        `㉠ ${criterion}, ㉡ ${headers[2]}, ㉢ ${c1}, ㉣ ${c3}, ㉤ ${c2}`,
        `㉠ ${criterion}, ㉡ ${otherCrit}, ㉢ ${c1}, ㉣ ${c2}, ㉤ ${c3}`,
        `㉠ ${otherCrit}, ㉡ ${headers[2]}, ㉢ ${c2}, ㉣ ${c3}, ㉤ ${c1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '붙임딱지의 기준을 정하여 분류하고 그 수를 세어 보려고 합니다. ㉠~㉤에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawClassGridE40H',
          input: {
            cols: 8,
            items: shuffled,
            table: {
              headers: ['㉠', headers[0], headers[1], '㉡'],
              rows: [['수(장)', '㉢', '㉣', '㉤']]
            }
          }
        },
        choices,
        answer,
        solution: `${headers[0]}, ${headers[1]}, ${headers[2]}으로 나누었으므로 분류 기준(㉠)은 '${criterion}'이고, ㉡은 '${headers[2]}'이며, 각 수는 ${c1}장, ${c2}장, ${c3}장이다.`
      };
    }
  });

  // 묶음 15-2 (번호 26): 3단계 - 주사위의 분류 기준을 정하여 표 완성하기
  T.push({
    id: 'w20717',
    name: '주사위의 기준을 정하여 분류하고 표 완성하기',
    pages: [26],
    level: 3,
    gen(R) {
      const startPip = R.int(1, 2);
      const pipsList = [startPip, startPip + 1, startPip + 2, startPip + 3];
      const COLORS = ['파랑', '분홍', '노랑'];
      const counts = [R.int(2, 4), R.int(2, 4), R.int(2, 4), R.int(2, 4)];
      const items = [];
      for (let g = 0; g < 4; g++) {
        for (let i = 0; i < counts[g]; i++) {
          items.push({
            pips: pipsList[g],
            color: COLORS[(g + i) % 3]
          });
        }
      }
      const shuffled = R.shuffle(items);
      const correct = `㉠ 눈의 수, ㉡ ${pipsList[3]}, ㉢ ${counts[1]}, ㉣ ${counts[2]}, ㉤ ${counts[3]}`;
      const wrongs = [
        `㉠ 색깔, ㉡ ${pipsList[3]}, ㉢ ${counts[1]}, ㉣ ${counts[2]}, ㉤ ${counts[3]}`,
        `㉠ 모양, ㉡ ${pipsList[3]}, ㉢ ${counts[1]}, ㉣ ${counts[2]}, ㉤ ${counts[3]}`,
        `㉠ 눈의 수, ㉡ ${pipsList[3] + 1}, ㉢ ${counts[1]}, ㉣ ${counts[2]}, ㉤ ${counts[3]}`,
        `㉠ 눈의 수, ㉡ ${pipsList[3]}, ㉢ ${counts[2]}, ㉣ ${counts[1]}, ㉤ ${counts[3]}`,
        `㉠ 눈의 수, ㉡ ${pipsList[3]}, ㉢ ${counts[1]}, ㉣ ${counts[3]}, ㉤ ${counts[2]}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '주사위를 던져 나온 눈을 보고 기준을 정하여 분류하고 그 수를 세어 보려고 합니다. ㉠~㉤에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawClassifyBoxE41H',
          input: {
            mode: 'diceGrid',
            cols: 4,
            dice: shuffled.map(d => ({ color: d.color, val: d.pips })),
            table: {
              headers: ['㉠', String(pipsList[0]), String(pipsList[1]), String(pipsList[2]), '㉡'],
              rows: [['개수', String(counts[0]), '㉢', '㉣', '㉤']]
            }
          }
        },
        choices,
        answer,
        solution: `주사위의 눈이 ${pipsList.join(', ')}인 것으로 분류하였으므로 기준(㉠)은 '눈의 수'이고, ㉡은 ${pipsList[3]}, 각 주사위 수는 ${counts[1]}개, ${counts[2]}개, ${counts[3]}개이다.`
      };
    }
  });

  // 묶음 16 (번호 27, 28): 4단계 - 분류한 표를 보고 수가 같은 종류와 더 사야 할 종류 찾기
  T.push({
    id: 'w20718',
    name: '분류 표를 보고 수가 같은 것과 더 필요한 것 찾기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const SCENARIOS = [
        {
          obj: '책',
          rowTitle: '책 수(권)',
          cats: ['동화책', '만화책', '과학책', '동시집', '위인전']
        },
        {
          obj: '학용품',
          rowTitle: '학용품 수(개)',
          cats: ['연필', '필통', '색종이', '공책', '자']
        },
        {
          obj: '과일',
          rowTitle: '과일 수(개)',
          cats: ['사과', '배', '귤', '바나나', '복숭아']
        },
        {
          obj: '간식',
          rowTitle: '간식 수(개)',
          cats: ['사탕', '초콜릿', '젤리', '쿠키', '빵']
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const cats = R.shuffle(sc.cats);
      const sameCnt = R.int(8, 15);
      const diffCnt = R.int(4, sameCnt - 2);
      const diffIdx = R.int(1, 3);
      const sameCats = cats.filter((_, i) => i !== diffIdx);
      const hiddenSameIdx = R.int(1, 2);
      const targetSameCat = sameCats[hiddenSameIdx];
      const targetDiffCat = cats[diffIdx];

      const rowVals = cats.map((_, i) => (i === diffIdx ? diffCnt : sameCnt));
      const shownSames = sameCats.filter((_, i) => i !== hiddenSameIdx);
      const boxLines = [
        `• ${sc.obj}의 수가 같은 종류는 ${shownSames[0]}, ${shownSames[1]}, ㉠, ${shownSames[2]}입니다.`,
        `• ${sc.obj}의 수가 종류별로 같으려면 더 사야 하는 것은 ㉡입니다.`
      ];

      const correct = `㉠ ${targetSameCat}, ㉡ ${targetDiffCat}`;
      const otherSame1 = shownSames[0];
      const otherSame2 = shownSames[1];
      const wrongs = [
        `㉠ ${targetDiffCat}, ㉡ ${targetSameCat}`,
        `㉠ ${targetSameCat}, ㉡ ${otherSame1}`,
        `㉠ ${otherSame1}, ㉡ ${targetDiffCat}`,
        `㉠ ${targetDiffCat}, ㉡ ${otherSame2}`,
        `㉠ ${otherSame2}, ㉡ ${targetSameCat}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${sc.obj}${H.josa(sc.obj, '을를')} 종류에 따라 분류하였습니다. ` + boxLines.map(s => s.replace('• ', '')).join(' ') + ' ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawClassifyBoxE41H',
          input: {
            mode: 'table',
            headers: ['종류', ...cats],
            rows: [['수', ...rowVals]]
          }
        },
        choices,
        answer,
        solution: `수가 ${sameCnt}로 같은 종류 중 빠진 것(㉠)은 '${targetSameCat}'이고, 수가 ${diffCnt}로 가장 적어 더 사야 하는 것(㉡)은 '${targetDiffCat}'이다.`
      };
    }
  });

  // 묶음 17 (번호 29, 30): 3단계 - 분류하여 세고 가장 많은 항목(준비할 것/할 운동) 고르기
  T.push({
    id: 'w20719',
    name: '조사한 결과를 분류하여 가장 알맞은 항목 고르기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const SCENARIOS = [
        {
          q: '어느 가게에서 오늘 팔린 아이스크림을 조사하였습니다. 내일 어떤 맛 아이스크림을 가장 많이 준비하면 좋을지 고르세요.',
          tool: 'box',
          cols: 4,
          opts: [
            { name: '딸기 맛', item: { kind: '아이스크림', color: '빨강', label: '딸기 맛' } },
            { name: '초콜릿 맛', item: { kind: '아이스크림', color: '갈색', label: '초콜릿 맛' } },
            { name: '바닐라 맛', item: { kind: '아이스크림', color: '노랑', label: '바닐라 맛' } },
            { name: '메론 맛', item: { kind: '아이스크림', color: '초록', label: '메론 맛' } },
            { name: '포도 맛', item: { kind: '아이스크림', color: '보라', label: '포도 맛' } }
          ],
          boxLines: ['색과 맛: 빨강-딸기, 갈색-초콜릿, 노랑-바닐라', '초록-메론, 보라-포도']
        },
        {
          q: '친구들이 좋아하는 구기 운동을 조사하였습니다. 친구들과 운동을 한다면 어떤 운동을 하는 것이 가장 좋을지 고르세요.',
          tool: 'grid',
          cols: 5,
          opts: [
            { name: '야구', item: { kind: '공', style: '야구공', label: '야구' } },
            { name: '축구', item: { kind: '공', style: '축구공', label: '축구' } },
            { name: '농구', item: { kind: '공', style: '농구공', label: '농구' } },
            { name: '배구', item: { kind: '공', style: '배구공', label: '배구' } },
            { name: '테니스', item: { kind: '공', color: '초록', label: '테니스' } }
          ]
        },
        {
          q: '오늘 간식 시간에 친구들이 먹고 싶어 하는 우유를 조사하였습니다. 어떤 우유를 가장 많이 준비하면 좋을지 고르세요.',
          tool: 'box',
          cols: 4,
          opts: [
            { name: '바나나 맛 우유', item: { kind: '우유', color: '노랑', subLabel: '바나나' } },
            { name: '딸기 맛 우유', item: { kind: '우유', color: '분홍', subLabel: '딸기' } },
            { name: '초콜릿 맛 우유', item: { kind: '우유', color: '갈색', subLabel: '초콜릿' } },
            { name: '흰 우유', item: { kind: '우유', color: '파랑', subLabel: '흰우유' } },
            { name: '메론 맛 우유', item: { kind: '우유', color: '초록', subLabel: '메론' } }
          ]
        },
        {
          q: '학급 잔치에 쓸 풍선 모양을 조사하였습니다. 어떤 모양 풍선을 가장 많이 준비하면 좋을지 고르세요.',
          tool: 'grid',
          cols: 4,
          opts: [
            { name: '하트 모양 풍선', item: { kind: '풍선', shape: '하트', color: '분홍', label: '하트' } },
            { name: '별 모양 풍선', item: { kind: '풍선', shape: '별', color: '노랑', label: '별' } },
            { name: '둥근 모양 풍선', item: { kind: '풍선', shape: '원', color: '파랑', label: '둥근' } },
            { name: '네모 모양 풍선', item: { kind: '풍선', shape: '네모', color: '초록', label: '네모' } },
            { name: '세모 모양 풍선', item: { kind: '풍선', shape: '세모', color: '보라', label: '세모' } }
          ]
        }
      ];
      const sc = R.pick(SCENARIOS.filter(s => { const j = JSON.stringify(s); return !(j.includes('일반') || j.includes('부채') || (j.includes('풍선') && j.includes('모양'))); }));
      const activeIdx = R.sample([0, 1, 2, 3, 4], 3);
      const maxCount = sc.cols === 4 ? 6 : 4;
      const midCount = sc.cols === 4 ? 4 : 3;
      const minCount = sc.cols === 4 ? 2 : 2;
      const extraCount = sc.cols === 5 ? 1 : 0;

      const items = [];
      for (let i = 0; i < maxCount; i++) items.push({ ...sc.opts[activeIdx[0]].item });
      for (let i = 0; i < midCount; i++) items.push({ ...sc.opts[activeIdx[1]].item });
      for (let i = 0; i < minCount; i++) items.push({ ...sc.opts[activeIdx[2]].item });
      if (extraCount > 0) items.push({ ...sc.opts[activeIdx[3 % activeIdx.length]].item });

      const shuffled = R.shuffle(items);
      const correct = sc.opts[activeIdx[0]].name;
      const wrongs = sc.opts.filter((_, i) => i !== activeIdx[0]).map(o => o.name);
      const { choices, answer } = H.choices(R, correct, wrongs);

      const figure = sc.tool === 'box'
        ? {
            tool: 'drawClassifyBoxE41H',
            input: {
              mode: 'itemsAndBox',
              cols: sc.cols,
              items: shuffled,
              boxLines: sc.boxLines
            }
          }
        : {
            tool: 'drawClassGridE40H',
            input: {
              cols: sc.cols,
              gridLines: true,
              items: shuffled
            }
          };

      return {
        question: sc.q,
        figure,
        choices,
        answer,
        solution: `조사한 결과를 분류하여 세어 보면 '${correct}'${H.josa(correct, '이가')} ${maxCount + extraCount}개로 가장 많다.`
      };
    }
  });

  return {
    unit: 'w207',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w207',e)}}
