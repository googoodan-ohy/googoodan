// ---- w610
if(!CALLS['w610']){CALLS['w610']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1: 번호 1, 2 (단계 3)
  T.push({
    id: 'w61001',
    name: '모둠 수에 따른 두 양의 관계 표 완성하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const items = [
        { item: '사탕', pack: '봉지', unit: '개' },
        { item: '꽃', pack: '다발', unit: '송이' },
        { item: '연필', pack: '타', unit: '자루' },
        { item: '쿠키', pack: '상자', unit: '개' },
        { item: '귤', pack: '봉지', unit: '개' },
        { item: '딸기', pack: '팩', unit: '개' }
      ];
      const it = R.pick(items);
      const m = R.int(3, 6); // 한 모둠 인원
      const k = R.int(2, 5) * m; // 한 묶음당 개수
      const type = R.int(0, 1);

      if (type === 0) {
        // 번호 1 꼴: 5열, 마지막 행 3개 빈칸
        const ans = [3 * k, 4 * k, 5 * k];
        const correct = ans.join(', ');
        const wrongs = [
          [3 * k - m, 4 * k, 5 * k].join(', '),
          [3 * k, 4 * k + m, 5 * k].join(', '),
          [2 * k + m, 3 * k + m, 4 * k + m].join(', '),
          [3 * m, 4 * m, 5 * m].join(', '),
          [3 * k + k, 4 * k + k, 5 * k + k].join(', '),
          [3 * k, 4 * k, 5 * k + m].join(', ')
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `한 모둠에 ${it.item}${H.josa(it.item, '을를')} 한 ${it.pack}씩 나누어 주었습니다. 한 모둠은 $${m}$명씩이고 한 ${it.pack}에 들어 있는 ${it.item}${H.josa(it.item, '은는')} $${k}$${it.unit}입니다. 모둠 수에 따른 모둠원 수와 ${it.item} 수를 구해 표를 완성할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawTableE163H',
            input: {
              layout: 'rowHeader',
              headerColor: R.pick(['파랑', '초록', '주황', '분홍']),
              rows: [
                ['모둠 수', 1, 2, 3, 4, 5],
                ['모둠원 수(명)', m, 2 * m, 3 * m, 4 * m, 5 * m],
                [`${it.item} 수(${it.unit})`, k, 2 * k, '㉠', '㉡', '㉢']
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `모둠 수가 $1$씩 늘어날 때 ${it.item} 수는 $${k}$${it.unit}씩 늘어나므로 ㉠은 $${3 * k}$, ㉡은 $${4 * k}$, ㉢은 $${5 * k}$이다.`
        };
      } else {
        // 번호 2 꼴: 4열, 2행·3행 끝 2개씩 빈칸
        const ans = [3 * m, 4 * m, 3 * k, 4 * k];
        const correct = ans.join(', ');
        const wrongs = [
          [3 * m + 1, 4 * m, 3 * k, 4 * k].join(', '),
          [3 * m, 4 * m + m, 3 * k, 4 * k].join(', '),
          [3 * m, 4 * m, 3 * k + m, 4 * k].join(', '),
          [3 * k, 4 * k, 3 * m, 4 * m].join(', '),
          [2 * m + 2, 3 * m + 2, 3 * k, 4 * k].join(', '),
          [3 * m, 4 * m, 3 * k, 4 * k + m].join(', ')
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `한 모둠에 ${it.item}${H.josa(it.item, '을를')} 한 ${it.pack}씩 나누어 주었습니다. 한 모둠이 $${m}$명씩이고 한 ${it.pack}에 ${it.item}${H.josa(it.item, '은는')} $${k}$${it.unit} 들어 있습니다. 모둠 수에 따른 모둠원 수와 ${it.item} 수를 구해 표를 완성할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawTableE163H',
            input: {
              layout: 'rowHeader',
              headerColor: R.pick(['파랑', '초록', '주황', '노랑']),
              rows: [
                ['모둠 수', 1, 2, 3, 4],
                ['모둠원 수(명)', m, 2 * m, '㉠', '㉡'],
                [`${it.item} 수(${it.unit})`, k, 2 * k, '㉢', '㉣']
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `모둠 수가 $3$, $4$일 때 모둠원 수는 $${3 * m}$명, $${4 * m}$명이고, ${it.item} 수는 $${3 * k}$${it.unit}, $${4 * k}$${it.unit}이다.`
        };
      }
    }
  });

  // 묶음 2: 번호 3, 4 (단계 4)
  T.push({
    id: 'w61002',
    name: '두 양을 뺄셈과 나눗셈으로 비교하기',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const g = R.int(1, 4); // 한 모둠 여학생 수
      const mult = R.int(2, 5); // 배수
      const b = g * mult; // 한 모둠 남학생 수
      const diff = b - g;
      const cols = R.pick([4, 5]);

      const header = ['모둠 수'];
      const rowB = ['남학생 수(명)'];
      const rowG = ['여학생 수(명)'];
      for (let i = 1; i <= cols; i++) {
        header.push(i);
        rowB.push(b * i);
        rowG.push(g * i);
      }

      if (cols === 5) {
        const a1 = diff * 3, a2 = diff * 4, a3 = diff * 5, a4 = mult;
        const correct = `${a1}, ${a2}, ${a3}, ${a4}`;
        const wrongs = [
          `${a1}, ${a2}, ${a3}, ${diff}`,
          `${a1 + diff}, ${a2 + diff}, ${a3 + diff}, ${a4}`,
          `${b * 3}, ${b * 4}, ${b * 5}, ${a4}`,
          `${a1}, ${a2}, ${a3 + 2}, ${a4}`,
          `${a1}, ${a2 + 2}, ${a3}, ${a4 + 1}`,
          `${g * 3}, ${g * 4}, ${g * 5}, ${a4}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `남학생 $${b}$명과 여학생 $${g}$명으로 한 모둠을 구성할 때 남학생 수와 여학생 수를 비교하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n[방법 1] 뺄셈으로 비교하기: 모둠 수에 따라 남학생은 여학생보다 각각 $${diff}$명, $${diff * 2}$명, ㉠명, ㉡명, ㉢명이 더 많습니다.\n[방법 2] 나눗셈으로 비교하기: 남학생 수는 항상 여학생 수의 ㉣배입니다.`,
          figure: {
            tool: 'drawTableE163H',
            input: {
              layout: 'rowHeader',
              headerColor: R.pick(['파랑', '초록', '노랑']),
              rows: [header, rowB, rowG]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `남학생은 여학생보다 모둠 수에 따라 $${diff * 3}$명, $${diff * 4}$명, $${diff * 5}$명 더 많고, 남학생 수는 항상 여학생 수의 $${b} \\div ${g} = ${mult}$(배)이다.`
        };
      } else {
        const a1 = diff * 2, a2 = diff * 3, a3 = diff * 4, a4 = mult;
        const correct = `${a1}, ${a2}, ${a3}, ${a4}`;
        const wrongs = [
          `${a1}, ${a2}, ${a3}, ${diff}`,
          `${a1 + diff}, ${a2 + diff}, ${a3 + diff}, ${a4}`,
          `${b * 2}, ${b * 3}, ${b * 4}, ${a4}`,
          `${a1}, ${a2}, ${a3 + 2}, ${a4}`,
          `${a1}, ${a2 + 2}, ${a3}, ${a4 + 1}`,
          `${g * 2}, ${g * 3}, ${g * 4}, ${a4}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `모둠 수에 따른 남학생 수와 여학생 수를 비교하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n[방법 1] 뺄셈으로 비교하기: 남학생은 여학생보다 $${diff}$명, ㉠명, ㉡명, ㉢명 더 많습니다.\n[방법 2] 나눗셈으로 비교하기: 남학생 수는 항상 여학생 수의 ㉣배입니다.`,
          figure: {
            tool: 'drawTableE163H',
            input: {
              layout: 'rowHeader',
              headerColor: R.pick(['분홍', '파랑', '초록']),
              rows: [header, rowB, rowG]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `남학생은 여학생보다 모둠 수에 따라 $${diff * 2}$명, $${diff * 3}$명, $${diff * 4}$명 더 많고, 남학생 수는 항상 여학생 수의 $${b} \\div ${g} = ${mult}$(배)이다.`
        };
      }
    }
  });

  // 묶음 3: 번호 5 (단계 2)
  T.push({
    id: 'w61003',
    name: '비를 다른 표현으로 나타내기 (~의 ~에 대한 비)',
    pages: [5],
    level: 2,
    gen(R) {
      let a = R.int(2, 25);
      let b = R.int(2, 25);
      while (a === b) b = R.int(2, 25);
      const forms = [
        { line: `→ [㉠]의 [㉡]에 대한 비`, ans: `${a}, ${b}`, sol: `$${a} : ${b}$는 $${a}$의 $${b}$에 대한 비이다.` },
        { line: `→ [㉠]에 대한 [㉡]의 비`, ans: `${b}, ${a}`, sol: `$${a} : ${b}$는 $${b}$에 대한 $${a}$의 비이다.` },
        { line: `→ [㉠]${H.josa(a, '과와')} [㉡]의 비`, ans: `${a}, ${b}`, sol: `$${a} : ${b}$는 $${a}$${H.josa(a, '과와')} $${b}$의 비이다.` }
      ];
      const f = R.pick(forms);
      const correct = f.ans;
      const wrongs = [
        f.ans === `${a}, ${b}` ? `${b}, ${a}` : `${a}, ${b}`,
        `${a + 1}, ${b}`,
        `${a}, ${b + 1}`,
        `${b}, ${a + 1}`,
        `${a + b}, ${b}`,
        `${a}, ${a + b}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`${a} : ${b}`],
            boxed: true,
            belowLines: [f.line]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: f.sol
      };
    }
  });

  // 묶음 4: 번호 6 (단계 3)
  T.push({
    id: 'w61004',
    name: '비를 여러 가지 방법으로 읽기',
    pages: [6],
    level: 3,
    gen(R) {
      let a = R.int(2, 19);
      let b = R.int(2, 19);
      while (a === b) b = R.int(2, 19);
      const josaA = H.josa(a, '과와');
      // 4가지 표현 중 2곳의 빈칸을 묻기
      const mode = R.int(0, 1);
      if (mode === 0) {
        const correct = `${a}, ${b}, ${b}, ${a}`;
        const wrongs = [
          `${a}, ${b}, ${a}, ${b}`,
          `${b}, ${a}, ${b}, ${a}`,
          `${b}, ${a}, ${a}, ${b}`,
          `${a}, ${a}, ${b}, ${b}`,
          `${b}, ${b}, ${a}, ${a}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `비 $${a} : ${b}$${H.josa(b, '을를')} 여러 가지 방법으로 나타낸 것입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDivBoxE160H',
            input: {
              mode: 'box',
              boxed: true,
              align: 'left',
              lines: [
                `• [㉠] 대 ${b}`,
                `• ${a}의 [㉡]에 대한 비`,
                `• [㉢]에 대한 ${a}의 비`,
                `• [㉣]${josaA} ${b}의 비`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${a} : ${b}$는 $${a}$ 대 $${b}$, $${a}$의 $${b}$에 대한 비, $${b}$에 대한 $${a}$의 비, $${a}$${josaA} $${b}$의 비로 읽는다.`
        };
      } else {
        const correct = `${b}, ${a}, ${b}, ${b}`;
        const wrongs = [
          `${a}, ${b}, ${a}, ${b}`,
          `${b}, ${a}, ${a}, ${a}`,
          `${a}, ${a}, ${b}, ${a}`,
          `${b}, ${b}, ${a}, ${b}`,
          `${a}, ${b}, ${b}, ${a}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `비 $${a} : ${b}$${H.josa(b, '을를')} 여러 가지 방법으로 나타낸 것입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDivBoxE160H',
            input: {
              mode: 'box',
              boxed: true,
              align: 'left',
              lines: [
                `• ${a} 대 [㉠]`,
                `• [㉡]의 ${b}에 대한 비`,
                `• [㉢]에 대한 ${a}의 비`,
                `• ${a}${josaA} [㉣]의 비`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${a} : ${b}$는 $${a}$ 대 $${b}$, $${a}$의 $${b}$에 대한 비, $${b}$에 대한 $${a}$의 비, $${a}$${josaA} $${b}$의 비로 읽는다.`
        };
      }
    }
  });

  // 묶음 5: 번호 7, 8 (단계 3)
  T.push({
    id: 'w61005',
    name: '비교하는 양과 기준량 찾아 표 완성하기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const nums = R.sample([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 23, 25, 27], 6);
      const [a1, b1, a2, b2, a3, b3] = nums;
      const type3 = R.int(0, 1); // 0: a3의 b3에 대한 비, 1: b3에 대한 a3의 비
      const row3Text = type3 === 0 ? `${a3}의 ${b3}에 대한 비` : `${b3}에 대한 ${a3}의 비`;

      const askRow = R.int(0, 1);
      if (askRow === 0) {
        // 비교하는 양 ㉠, ㉡, ㉢과 기준량 ㉣ 묻기
        const correct = `${a1}, ${b1}, ${a2}, ${b3}`;
        const wrongs = [
          `${b1}, ${a1}, ${a2}, ${b3}`,
          `${a1}, ${b1}, ${b2}, ${b3}`,
          `${a1}, ${b1}, ${a2}, ${a3}`,
          `${b1}, ${a1}, ${b2}, ${a3}`,
          `${a1}, ${a2}, ${b1}, ${b3}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `비교하는 양과 기준량을 찾아 표를 완성하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawRoundTableE179H',
            input: {
              headers: ['비', '비교하는 양', '기준량'],
              headerColor: R.pick(['초록', '파랑', '주황', '노랑']),
              rows: [
                [`${a1} : ${b1}`, '㉠', '㉡'],
                [`${a2}${H.josa(a2, '과와')} ${b2}의 비`, '㉢', b2],
                [row3Text, a3, '㉣']
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${a1} : ${b1}$에서 비교하는 양은 $${a1}$, 기준량은 $${b1}$이다. $${a2}${H.josa(a2, '과와')} ${b2}$의 비에서 비교하는 양은 $${a2}$이고, ${row3Text}에서 기준량은 $${b3}$이다.`
        };
      } else {
        const correct = `${b1}, ${a2}, ${a3}, ${b3}`;
        const wrongs = [
          `${a1}, ${a2}, ${b3}, ${a3}`,
          `${b1}, ${b2}, ${a3}, ${b3}`,
          `${b1}, ${a2}, ${b3}, ${a3}`,
          `${a1}, ${b2}, ${a3}, ${b3}`,
          `${b1}, ${a2}, ${a3}, ${a3}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `비교하는 양과 기준량을 찾아 표를 완성하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawRoundTableE179H',
            input: {
              headers: ['비', '비교하는 양', '기준량'],
              headerColor: R.pick(['초록', '파랑', '분홍', '보라']),
              rows: [
                [`${a1} : ${b1}`, a1, '㉠'],
                [`${a2}${H.josa(a2, '과와')} ${b2}의 비`, '㉡', b2],
                [row3Text, '㉢', '㉣']
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${a1} : ${b1}$에서 기준량은 $${b1}$이다. $${a2}${H.josa(a2, '과와')} ${b2}$의 비에서 비교하는 양은 $${a2}$이고, ${row3Text}에서 비교하는 양은 $${a3}$, 기준량은 $${b3}$이다.`
        };
      }
    }
  });

  // 묶음 6: 번호 9, 10 (단계 3)
  T.push({
    id: 'w61006',
    name: '두 비가 같은지 다른지 판단하고 이유 찾기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const names = [
        { name: '다현', role: 'girl' },
        { name: '지호', role: 'boy' },
        { name: '민서', role: 'girl' },
        { name: '준우', role: 'boy' },
        { name: '하은', role: 'girl' },
        { name: '현우', role: 'boy' }
      ];
      const kid = R.pick(names);
      let a = R.int(3, 15);
      let b = R.int(3, 15);
      while (a === b) b = R.int(3, 15);

      const sayDiff = R.int(0, 1) === 0; // true: "달라", false: "같아"
      const speech = sayDiff
        ? `${a} : ${b}${H.josa(b, '과와')} ${b} : ${a}${H.josa(a, '은는')} 달라.`
        : `${a} : ${b}${H.josa(b, '과와')} ${b} : ${a}${H.josa(a, '은는')} 같아.`;
      const judge = sayDiff ? '맞습니다' : '틀립니다';

      const correct = `${judge}, ${b}, ${a}`;
      const wrongs = [
        `${sayDiff ? '틀립니다' : '맞습니다'}, ${b}, ${a}`,
        `${judge}, ${a}, ${b}`,
        `${sayDiff ? '틀립니다' : '맞습니다'}, ${a}, ${b}`,
        `${judge}, ${a}, ${a}`,
        `${judge}, ${b}, ${b}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${kid.name}이가 비에 대해 이야기한 것이 맞는지 틀린지 판단하고, 그 이유를 완성하려고 합니다. ㉠, ㉡, ㉢에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.\n[답] ㉠ (맞습니다, 틀립니다).\n[이유] $${a} : ${b}$${H.josa(b, '은는')} 기준이 ㉡이지만, $${b} : ${a}$${H.josa(a, '은는')} 기준이 ㉢이기 때문입니다.`,
        figure: {
          tool: 'drawSceneGeoE160H',
          input: {
            mode: 'kidsTalk',
            kids: [{ name: kid.name, role: kid.role, text: speech }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} : ${b}$는 기준량이 $${b}$이고, $${b} : ${a}$는 기준량이 $${a}$이므로 두 비는 서로 다르다. 따라서 ${kid.name}이의 말은 '${judge}'이다.`
      };
    }
  });

  // 묶음 7 & 8: 번호 11, 12 (단계 2) - 형식·단계가 같으므로 통합하거나 각각 구성
  // 번호 11 (묶음 7)
  T.push({
    id: 'w61007',
    name: '그림을 보고 비를 쓰고 읽기 (1)',
    pages: [11],
    level: 2,
    gen(R) {
      const pairs = [
        ['토마토', '바나나'],
        ['사과', '귤'],
        ['딸기', '당근'],
        ['야구공', '축구공'],
        ['연필', '지우개'],
        ['가지', '토마토']
      ];
      const [k1, k2] = R.pick(pairs);
      let c1 = R.int(3, 8);
      let c2 = R.int(3, 8);
      while (c1 === c2) c2 = R.int(3, 8);

      const correct = `${c2}, 대`;
      const wrongs = [
        `${c1}, 대`,
        `${c2}, 의`,
        `${c1}, 의`,
        `${c1 + c2}, 대`,
        `${c2}, 에`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${k1} 수와 ${k2} 수를 비교하려고 합니다. 그림을 보고 ㉠, ㉡에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.\n${k1} 수와 ${k2} 수의 비\n→ [쓰기] $${c1} :$ ㉠   [읽기] $${c1}$ ㉡ $${c2}$`,
        figure: {
          tool: 'drawRatioItemsE206H',
          input: {
            mode: 'oneBox',
            left: { kind: k1, count: c1 },
            right: { kind: k2, count: c2 }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${k1}는 $${c1}$개, ${k2}는 $${c2}$개이므로 비로 쓰면 $${c1} : ${c2}$이고, '$${c1}$ 대 $${c2}$'라고 읽는다.`
      };
    }
  });

  // 묶음 8: 번호 12 (단계 2)
  T.push({
    id: 'w61008',
    name: '그림을 보고 비를 쓰고 읽기 (2)',
    pages: [12],
    level: 2,
    gen(R) {
      const pairs = [
        ['지우개', '클립'],
        ['연필', '지우개'],
        ['사과', '딸기'],
        ['바나나', '귤'],
        ['당근', '가지'],
        ['주사위', '야구공']
      ];
      const [k1, k2] = R.pick(pairs);
      let c1 = R.int(4, 9);
      let c2 = R.int(2, 7);
      while (c1 === c2) c2 = R.int(2, 7);

      const correct = `${c1}, ${c2}, ${c1}, 대`;
      const wrongs = [
        `${c2}, ${c1}, ${c2}, 대`,
        `${c1}, ${c2}, ${c2}, 대`,
        `${c1}, ${c2}, ${c1}, 의`,
        `${c1 + c2}, ${c2}, ${c1}, 대`,
        `${c1}, ${c1 + c2}, ${c1}, 대`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${k1} 수와 ${k2} 수를 비교하려고 합니다. 그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.\n${k1} 수와 ${k2} 수의 비\n→ [쓰기] ㉠ $:$ ㉡   [읽기] ㉢ ㉣ $${c2}$`,
        figure: {
          tool: 'drawRatioItemsE206H',
          input: {
            mode: 'oneBox',
            left: { kind: k1, count: c1 },
            right: { kind: k2, count: c2 }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${k1}는 $${c1}$개, ${k2}는 $${c2}$개이므로 비로 쓰면 $${c1} : ${c2}$이고, '$${c1}$ 대 $${c2}$'라고 읽는다.`
      };
    }
  });

  // 묶음 9 & 10: 번호 13, 14 (단계 2)
  T.push({
    id: 'w61009',
    name: '비에서 기준량과 비교하는 양 찾기',
    pages: [13, 14],
    level: 2,
    gen(R) {
      let a = R.int(2, 35);
      let b = R.int(2, 35);
      while (a === b) b = R.int(2, 35);
      const askBase = R.int(0, 1) === 0;
      const targetName = askBase ? '기준량' : '비교하는 양';
      const ans = askBase ? b : a;
      return {
        question: `다음 비에서 ${targetName}은 얼마인지 구하세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`${a} : ${b}`],
            boxed: true
          }
        },
        answer: ans,
        solution: `비 $${a} : ${b}$에서 기호 $:$의 앞에 있는 $${a}$${H.josa(a, '은는')} 비교하는 양이고, 뒤에 있는 $${b}$${H.josa(b, '은는')} 기준량이다. 따라서 ${targetName}은 $${ans}$이다.`
      };
    }
  });

  // 묶음 11: 번호 15, 16 (단계 4)
  T.push({
    id: 'w61010',
    name: '전체 학생 수에 대한 남학생·여학생 수의 비 구하기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const names = ['인우', '지민', '서연', '민준', '하윤', '도윤', '수아', '시우'];
      const name = R.pick(names);
      const total = R.int(21, 32);
      const boys = R.int(10, total - 9);
      const girls = total - boys;
      const givenBoys = R.int(0, 1) === 0;
      const givenText = givenBoys ? `남학생은 $${boys}$명` : `여학생은 $${girls}$명`;

      const correct = `${boys} : ${total}, ${girls} : ${total}`;
      const wrongs = [
        `${total} : ${boys}, ${total} : ${girls}`,
        `${boys} : ${girls}, ${girls} : ${boys}`,
        `${boys} : ${total}, ${boys} : ${girls}`,
        `${girls} : ${total}, ${boys} : ${total}`,
        `${boys} : ${total}, ${total} : ${girls}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${name}네 반 전체 학생은 $${total}$명이고, ${givenText}입니다. (1)과 (2)의 비를 차례로 바르게 짝 지은 것을 고르세요.\n(1) ${name}네 반 전체 학생 수에 대한 남학생 수의 비\n(2) ${name}네 반 전체 학생 수에 대한 여학생 수의 비`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `남학생은 $${boys}$명, 여학생은 $${total} - ${boys} = ${girls}$(명)이다. 따라서 전체 학생 수에 대한 남학생 수의 비는 $${boys} : ${total}$, 여학생 수의 비는 $${girls} : ${total}$이다.`
      };
    }
  });

  // 묶음 12: 번호 17, 18, 19, 20 (단계 2)
  T.push({
    id: 'w61011',
    name: '문장을 읽고 두 양의 비 구하기',
    pages: [17, 18, 19, 20],
    level: 2,
    gen(R) {
      const scenarios = [
        { place: '바구니 안에', a: '사과', b: '귤', unit: '개' },
        { place: '바구니 안에', a: '바나나', b: '사과', unit: '개' },
        { place: '접시 위에', a: '딸기', b: '토마토', unit: '개' },
        { place: '동물원에', a: '사자', b: '호랑이', unit: '마리' },
        { place: '농장에', a: '닭', b: '오리', unit: '마리' },
        { place: '필통 안에', a: '연필', b: '볼펜', unit: '자루' },
        { place: '꽃병에', a: '장미', b: '백합', unit: '송이' }
      ];
      const sc = R.pick(scenarios);
      let n1 = R.int(3, 15);
      let n2 = R.int(3, 15);
      while (n1 === n2) n2 = R.int(3, 15);

      const order = R.int(0, 1); // 0: a에 대한 b의 비, 1: b에 대한 a의 비
      const baseName = order === 0 ? sc.a : sc.b;
      const compName = order === 0 ? sc.b : sc.a;
      const baseVal = order === 0 ? n1 : n2;
      const compVal = order === 0 ? n2 : n1;

      const correct = `$${compVal} : ${baseVal}$`;
      const wrongs = [
        `$${baseVal} : ${compVal}$`,
        `$${compVal} : ${n1 + n2}$`,
        `$${baseVal} : ${n1 + n2}$`,
        `$${n1 + n2} : ${baseVal}$`,
        `$${n1 + n2} : ${compVal}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${sc.place} ${sc.a}${H.josa(sc.a, '이가')} $${n1}$${sc.unit}, ${sc.b}${H.josa(sc.b, '이가')} $${n2}$${sc.unit} 있습니다. ${baseName} 수에 대한 ${compName} 수의 비를 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${baseName} 수($${baseVal}$)가 기준량이고 ${compName} 수($${compVal}$)가 비교하는 양이므로 비로 나타내면 $${compVal} : ${baseVal}$이다.`
      };
    }
  });

  // 묶음 13: 번호 21, 22 (단계 4)
  T.push({
    id: 'w61012',
    name: '장애물 달리기에서 두 거리의 비 구하기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const names = ['지후', '하늘', '민재', '서준', '예은', '도현', '수빈'];
      const name = R.pick(names);
      const total = R.pick([50, 60, 70, 80, 90, 100]);
      const part1 = R.int(3, Math.floor(total / 5) - 3) * 5;
      const part2 = total - part1;
      if (part1 === part2) return this.gen(R);

      const correct = `$${part1} : ${part2}$`;
      const wrongs = [
        `$${part2} : ${part1}$`,
        `$${part1} : ${total}$`,
        `$${total} : ${part1}$`,
        `$${part2} : ${total}$`,
        `$${total} : ${part2}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${name}이는 $${total}\\text{ m}$ 장애물 달리기를 하고 있습니다. 장애물이 출발점에서부터 $${part1}\\text{ m}$ 거리에 있습니다. 출발점에서부터 장애물까지 거리와 장애물에서부터 도착점까지 거리의 비를 고르세요.`,
        figure: {
          tool: 'drawRatioSceneE206H',
          input: {
            mode: 'hurdle',
            totalLabel: `${total} m`,
            partLabel: `${part1} m`,
            ratio: part1 / total,
            name: name
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `장애물에서부터 도착점까지의 거리는 $${total} - ${part1} = ${part2}(\\text{m})$이다. 따라서 출발점에서부터 장애물까지 거리와 장애물에서부터 도착점까지 거리의 비는 $${part1} : ${part2}$이다.`
      };
    }
  });

  // 묶음 14: 번호 23, 24, 25, 26 (단계 3)
  T.push({
    id: 'w61013',
    name: '비교하는 양과 기준량을 찾고 비율을 분수와 소수로 나타내기',
    pages: [23, 24, 25, 26],
    level: 3,
    gen(R) {
      const a1 = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      const b1 = 10;
      const dec1 = (a1 / b1).toFixed(1);

      const pairs2 = [
        [3, 8, '0.375'],
        [5, 8, '0.625'],
        [7, 20, '0.35'],
        [9, 20, '0.45'],
        [11, 20, '0.55'],
        [13, 20, '0.65'],
        [7, 25, '0.28'],
        [9, 25, '0.36'],
        [11, 25, '0.44'],
        [14, 25, '0.56'],
        [3, 4, '0.75'],
        [2, 5, '0.4']
      ];
      const [a2, b2, dec2] = R.pick(pairs2);

      const askType = R.int(0, 1);
      if (askType === 0) {
        const correct = `$${b1}$, $\\frac{${a1}}{${b1}}$, $${dec1}$, $${dec2}$`;
        const wrongs = [
          `$${a1}$, $\\frac{${a1}}{${b1}}$, $${dec1}$, $${dec2}$`,
          `$${b1}$, $\\frac{${b1}}{${a1}}$, $${dec1}$, $${dec2}$`,
          `$${b1}$, $\\frac{${a1}}{${b1}}$, $0.0${a1}$, $${dec2}$`,
          `$${b1}$, $\\frac{${a1}}{${b1}}$, $${dec1}$, $0.${a2}$`,
          `$${a1}$, $\\frac{${b1}}{${a1}}$, $0.0${a1}$, $${dec2}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `비교하는 양과 기준량을 쓰고 비율을 분수와 소수로 나타내어 표를 완성하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawRatioSceneE206H',
            input: {
              mode: 'ratioTable',
              rows: [
                [`${b1}에 대한 ${a1}의 비`, a1, '㉠', '㉡', '㉢'],
                [`${a2} 대 ${b2}`, a2, b2, `${a2}/${b2}`, '㉣']
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${b1}$에 대한 $${a1}$의 비에서 기준량 ㉠은 $${b1}$이고, 비율은 분수로 $\\frac{${a1}}{${b1}}$, 소수로 $${dec1}$이다. $${a2}$ 대 $${b2}$의 비율을 소수로 나타내면 $${dec2}$이다.`
        };
      } else {
        const correct = `$${b1}$, $${dec1}$, $${a2}$, $${b2}$, $${dec2}$`;
        const wrongs = [
          `$${b1}$, $${dec1}$, $${b2}$, $${a2}$, $${dec2}$`,
          `$${a1}$, $${dec1}$, $${a2}$, $${b2}$, $${dec2}$`,
          `$${b1}$, $0.0${a1}$, $${a2}$, $${b2}$, $${dec2}$`,
          `$${b1}$, $${dec1}$, $${a2}$, $${b2}$, $0.${a2}$`,
          `$${a1}$, $${dec1}$, $${b2}$, $${a2}$, $0.${a2}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `비교하는 양과 기준량을 쓰고 비율을 분수와 소수로 나타내어 표를 완성하려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawRatioSceneE206H',
            input: {
              mode: 'ratioTable',
              rows: [
                [`${b1}에 대한 ${a1}의 비`, a1, '㉠', `${a1}/${b1}`, '㉡'],
                [`${a2} 대 ${b2}`, '㉢', '㉣', `${a2}/${b2}`, '㉤']
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${b1}$에 대한 $${a1}$의 비에서 기준량은 $${b1}$, 비율을 소수로 나타내면 $${dec1}$이다. $${a2}$ 대 $${b2}$에서 비교하는 양은 $${a2}$, 기준량은 $${b2}$, 비율을 소수로 나타내면 $${dec2}$이다.`
        };
      }
    }
  });

  // 묶음 15 & 16: 번호 27 (단계 3), 번호 28 (단계 4)
  // 선 잇기 금지 규칙에 따라 비율이 같은 비·분수·소수 짝 짓기 객관식으로 변환
  T.push({
    id: 'w61014',
    name: '비율이 같은 비, 분수, 소수 짝 짓기 (1)',
    pages: [27],
    level: 3,
    gen(R) {
      const pool = [
        { ratio: '10에 대한 8의 비', frac: '\\frac{4}{5}', dec: '0.8', wFrac: '\\frac{5}{4}', wDec: '0.08' },
        { ratio: '12와 25의 비', frac: '\\frac{12}{25}', dec: '0.48', wFrac: '\\frac{25}{12}', wDec: '0.24' },
        { ratio: '20에 대한 9의 비', frac: '\\frac{9}{20}', dec: '0.45', wFrac: '\\frac{9}{10}', wDec: '0.9' },
        { ratio: '7과 25의 비', frac: '\\frac{7}{25}', dec: '0.28', wFrac: '\\frac{7}{20}', wDec: '0.35' },
        { ratio: '10에 대한 6의 비', frac: '\\frac{3}{5}', dec: '0.6', wFrac: '\\frac{5}{3}', wDec: '0.06' },
        { ratio: '15와 20의 비', frac: '\\frac{3}{4}', dec: '0.75', wFrac: '\\frac{4}{3}', wDec: '0.15' },
        { ratio: '25에 대한 11의 비', frac: '\\frac{11}{25}', dec: '0.44', wFrac: '\\frac{11}{20}', wDec: '0.55' }
      ];
      const item = R.pick(pool);
      const correct = `$${item.frac}$, $${item.dec}$`;
      const wrongs = [
        `$${item.frac}$, $${item.wDec}$`,
        `$${item.wFrac}$, $${item.dec}$`,
        `$${item.wFrac}$, $${item.wDec}$`,
        `$${item.frac}$, $0.${item.dec.replace('0.', '')}5$`,
        `$${item.wFrac}$, $0.5$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 비의 비율을 기약분수와 소수로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [item.ratio],
            boxed: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${item.ratio}의 비율을 기약분수로 나타내면 $${item.frac}$이고, 소수로 나타내면 $${item.dec}$이다.`
      };
    }
  });

  // 묶음 16: 번호 28 (단계 4)
  T.push({
    id: 'w61015',
    name: '비율이 같은 비, 분수, 소수 짝 짓기 (2)',
    pages: [28],
    level: 4,
    gen(R) {
      const pool = [
        { ratio: '5 대 8', num: 5, den: 8, dec: '0.625' },
        { ratio: '3 대 8', num: 3, den: 8, dec: '0.375' },
        { ratio: '7 대 8', num: 7, den: 8, dec: '0.875' },
        { ratio: '25에 대한 6의 비', num: 6, den: 25, dec: '0.24' },
        { ratio: '25에 대한 9의 비', num: 9, den: 25, dec: '0.36' },
        { ratio: '20에 대한 13의 비', num: 13, den: 20, dec: '0.65' },
        { ratio: '5에 대한 3의 비', num: 3, den: 5, dec: '0.6' },
        { ratio: '4 대 5', num: 4, den: 5, dec: '0.8' }
      ];
      const sample = R.sample(pool, 3);
      const target = sample[0];
      const fList = R.shuffle(sample.map((x, idx) => ({ ...x, fLabel: ['가', '나', '다'][idx] })));
      fList.forEach((x, i) => { x.fLabel = ['가', '나', '다'][i]; });
      const dList = R.shuffle(sample.map((x) => ({ ...x })));
      dList.forEach((x, i) => { x.dLabel = ['㉠', '㉡', '㉢'][i]; });

      const ansF = fList.find(x => x.ratio === target.ratio).fLabel;
      const ansD = dList.find(x => x.ratio === target.ratio).dLabel;
      const correct = `${ansF}, ${ansD}`;

      const allPairs = [];
      for (const fl of ['가', '나', '다']) {
        for (const dl of ['㉠', '㉡', '㉢']) {
          if (`${fl}, ${dl}` !== correct) allPairs.push(`${fl}, ${dl}`);
        }
      }
      const ch = H.choices(R, correct, R.shuffle(allPairs));

      return {
        question: `다음에서 '${target.ratio}'와 비율이 같은 분수와 소수의 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPercentBoxE209H',
          input: {
            mode: 'box',
            title: '보기',
            lines: [
              `[분수]  가: F(${fList[0].num},${fList[0].den})    나: F(${fList[1].num},${fList[1].den})    다: F(${fList[2].num},${fList[2].den})`,
              `[소수]  ㉠: ${dList[0].dec}    ㉡: ${dList[1].dec}    ㉢: ${dList[2].dec}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `'${target.ratio}'의 비율을 분수로 나타내면 $\\frac{${target.num}}{${target.den}}$(${ansF})이고, 소수로 나타내면 $${target.dec}$(${ansD})이다.`
      };
    }
  });

  // 묶음 17: 번호 29 (단계 3)
  T.push({
    id: 'w61016',
    name: '비에 대한 설명으로 틀린 것 찾기',
    pages: [29],
    level: 3,
    gen(R) {
      const pairs = [
        [13, 20, '0.65'],
        [7, 20, '0.35'],
        [9, 20, '0.45'],
        [11, 20, '0.55'],
        [17, 20, '0.85'],
        [7, 25, '0.28'],
        [9, 25, '0.36'],
        [12, 25, '0.48'],
        [16, 25, '0.64'],
        [3, 8, '0.375'],
        [5, 8, '0.625']
      ];
      const [a, b, dec] = R.pick(pairs);
      const q = Math.floor(b / a);
      const rem = b % a;
      const wrongMixed = q === 1 ? `1\\frac{${rem}}{${a}}` : `${q}\\frac{${rem}}{${a}}`;

      const wrongType = R.int(0, 2);
      let correct, wrongs, sol;
      if (wrongType === 0) {
        correct = `비율을 분수로 나타내면 $${wrongMixed}$입니다.`;
        wrongs = [
          `$${a}$ 대 $${b}$입니다.`,
          `기준량은 $${b}$입니다.`,
          `비교하는 양은 $${a}$입니다.`,
          `비율을 소수로 나타내면 $${dec}$입니다.`
        ];
        sol = `$${a} : ${b}$의 비율을 분수로 나타내면 $\\frac{${a}}{${b}}$이다.`;
      } else if (wrongType === 1) {
        correct = `기준량은 $${a}$입니다.`;
        wrongs = [
          `$${a}$ 대 $${b}$입니다.`,
          `비교하는 양은 $${a}$입니다.`,
          `비율을 분수로 나타내면 $\\frac{${a}}{${b}}$입니다.`,
          `비율을 소수로 나타내면 $${dec}$입니다.`
        ];
        sol = `$${a} : ${b}$에서 기준량은 $${b}$이고 비교하는 양은 $${a}$이다.`;
      } else {
        correct = `$${a}$에 대한 $${b}$의 비입니다.`;
        wrongs = [
          `$${a}$ 대 $${b}$입니다.`,
          `기준량은 $${b}$입니다.`,
          `비율을 분수로 나타내면 $\\frac{${a}}{${b}}$입니다.`,
          `비율을 소수로 나타내면 $${dec}$입니다.`
        ];
        sol = `$${a} : ${b}$는 $${b}$에 대한 $${a}$의 비이다.`;
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 비에 대한 설명으로 틀린 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`${a} : ${b}`],
            boxed: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 18: 번호 30 (단계 4)
  T.push({
    id: 'w61017',
    name: '비율이 다른 하나 찾기',
    pages: [30],
    level: 4,
    gen(R) {
      const baseRatios = [
        [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [4, 7], [5, 6]
      ];
      const [p, q] = R.pick(baseRatios);
      const mults = R.sample([1, 2, 3, 4, 5, 6], 5);

      const expr = (a, b, style) => {
        if (style === 0) return `$${b}$에 대한 $${a}$의 비`;
        if (style === 1) return `$${b}$에 대한 $${a}$의 비`;
        if (style === 2) return `$${a}$${H.josa(a, '과와')} $${b}$의 비`;
        if (style === 3) return `$${a}$ 대 $${b}$`;
        return `$${a} : ${b}$`;
      };

      const styles = R.shuffle([0, 1, 2, 3, 4]);
      const wrongs = [];
      for (let i = 0; i < 4; i++) {
        wrongs.push(expr(p * mults[i], q * mults[i], styles[i]));
      }
      // 정답(비율이 반대로 된 것)
      const wa = q * mults[4];
      const wb = p * mults[4];
      const correct = expr(wa, wb, styles[4]);

      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 중 비율이 다른 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `나머지는 모두 비율이 $\\frac{${p}}{${q}}$이지만, '${correct}'는 비교하는 양이 $${wa}$, 기준량이 $${wb}$이므로 비율이 $\\frac{${q}}{${p}}$이다.`
      };
    }
  });

  // 묶음 19: 번호 31, 32 (단계 3)
  T.push({
    id: 'w61018',
    name: '실생활 속 두 양의 비율을 소수로 구하기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const names = ['준우', '지원', '서연', '민호', '하윤', '지민', '도현'];
      const name = R.pick(names);
      const type = R.int(0, 1);

      if (type === 0) {
        // 물감 섞기 (기준량: 흰색 물감 양)
        const colors = [
          { c1: '흰색', c2: '빨간색', res: '분홍색' },
          { c1: '흰색', c2: '파란색', res: '하늘색' },
          { c1: '노란색', c2: '파란색', res: '초록색' },
          { c1: '빨간색', c2: '노란색', res: '주황색' }
        ];
        const col = R.pick(colors);
        const base = R.pick([200, 250, 300, 400, 500]);
        const rate = R.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6, 0.75]);
        const comp = Math.round(base * rate);
        if (base * rate !== comp) return this.gen(R);

        return {
          question: `${col.c1} 물감과 ${col.c2} 물감을 섞어 ${col.res}을 만들었습니다. ${name}는 ${col.c1} $${base}\\text{ mL}$에 ${col.c2} $${comp}\\text{ mL}$를 섞었습니다. ${name}가 만든 ${col.res}에서 ${col.c1} 물감 양에 대한 ${col.c2} 물감 양의 비율을 소수로 구하세요.`,
          answer: rate,
          solution: `기준량은 ${col.c1} 물감 양($${base}\\text{ mL}$)이고 비교하는 양은 ${col.c2} 물감 양($${comp}\\text{ mL}$)이므로 비율은 $\\frac{${comp}}{${base}} = ${rate}$이다.`
        };
      } else {
        // 주스 만들기 (기준량: 전체 주스 양)
        const fruits = ['딸기', '포도', '오렌지', '사과', '청포도', '망고'];
        const fr = R.pick(fruits);
        const total = R.pick([200, 250, 400, 500, 800, 1000]);
        const rate = R.pick([0.24, 0.32, 0.35, 0.4, 0.45, 0.48, 0.55, 0.6]);
        const syrup = Math.round(total * rate);
        if (total * rate !== syrup) return this.gen(R);

        return {
          question: `${name}이는 물에 ${fr} 원액 $${syrup}\\text{ mL}$를 넣어 ${fr}주스 $${total}\\text{ mL}$를 만들었습니다. ${name}이가 만든 ${fr}주스에서 ${fr}주스 양에 대한 ${fr} 원액 양의 비율을 소수로 구하세요.`,
          answer: rate,
          solution: `기준량은 ${fr}주스 양($${total}\\text{ mL}$)이고 비교하는 양은 ${fr} 원액 양($${syrup}\\text{ mL}$)이므로 비율은 $\\frac{${syrup}}{${total}} = ${rate}$이다.`
        };
      }
    }
  });

  // 묶음 20: 번호 33, 34 (단계 2)
  T.push({
    id: 'w61019',
    name: '직사각형 모양 물건의 긴 쪽에 대한 짧은 쪽 길이의 비율 구하기',
    pages: [33, 34],
    level: 2,
    gen(R) {
      const objs = ['동화책', '수첩', '액자', '공책', '스케치북', '엽서'];
      const obj = R.pick(objs);
      let a = R.int(12, 28);
      let b = R.int(a + 2, 36);
      const orient = R.int(0, 1); // 0: 세로가 김, 1: 가로가 김
      const wVal = orient === 0 ? a : b;
      const hVal = orient === 0 ? b : a;

      const g = H.gcd(a, b);
      const num = a / g;
      const den = b / g;
      const correct = `$\\frac{${num}}{${den}}$`;
      const wrongs = [
        `$\\frac{${den}}{${num}}$`,
        `$\\frac{${num}}{${num + den}}$`,
        `$\\frac{${den - num}}{${den}}$`,
        `$\\frac{${num + 1}}{${den}}$`,
        `$\\frac{${num}}{${den + 1}}$`,
        `$\\frac{${num}}{${den + 2}}$`,
        `$\\frac{${num + 2}}{${den}}$`,
        `$\\frac{${den}}{${den + 1}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${obj}의 긴 쪽에 대한 짧은 쪽의 길이의 비율을 기약분수로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawRatioGeoE206H',
          input: {
            mode: 'frame',
            wLabel: `${wVal} cm`,
            hLabel: `${hVal} cm`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `긴 쪽의 길이는 $${b}\\text{ cm}$(기준량)이고 짧은 쪽의 길이는 $${a}\\text{ cm}$(비교하는 양)이므로 비율은 $\\frac{${a}}{${b}} = \\frac{${num}}{${den}}$이다.`
      };
    }
  });

  // 묶음 21: 번호 35, 36, 37, 38, 39, 40, 41, 42 (단계 3)
  T.push({
    id: 'w61020',
    name: '두 물건의 수의 비율을 기약분수로 나타내기',
    pages: [35, 36, 37, 38, 39, 40, 41, 42],
    level: 3,
    gen(R) {
      const contexts = [
        { a: '100원짜리 동전', b: '500원짜리 동전', u1: '개', u2: '개' },
        { a: '사과', b: '귤', u1: '개', u2: '개' },
        { a: '머리끈', b: '머리핀', u1: '개', u2: '개' },
        { a: '연필', b: '공책', u1: '자루', u2: '권' },
        { a: '파란색 구슬', b: '빨간색 구슬', u1: '개', u2: '개' },
        { a: '장미', b: '튤립', u1: '송이', u2: '송이' }
      ];
      const ctx = R.pick(contexts);
      const fracs = [[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [4, 7], [5, 6], [5, 8], [7, 8]];
      const [p, q] = R.pick(fracs);
      const mult = R.int(3, 12);
      const compVal = p * mult;
      const baseVal = q * mult;

      const order = R.int(0, 1);
      const firstSentence = order === 0
        ? `${ctx.a}${H.josa(ctx.a, '이가')} $${compVal}$${ctx.u1}, ${ctx.b}${H.josa(ctx.b, '이가')} $${baseVal}$${ctx.u2} 있습니다.`
        : `${ctx.b}${H.josa(ctx.b, '이가')} $${baseVal}$${ctx.u2}, ${ctx.a}${H.josa(ctx.a, '이가')} $${compVal}$${ctx.u1} 있습니다.`;

      const correct = `$\\frac{${p}}{${q}}$`;
      const wrongs = [
        `$\\frac{${q}}{${p}}$`,
        `$\\frac{${p}}{${p + q}}$`,
        `$\\frac{${q}}{${p + q}}$`,
        `$\\frac{${q - p}}{${q}}$`,
        `$\\frac{${p + 1}}{${q + 1}}$`,
        `$\\frac{${p}}{${q + 2}}$`,
        `$\\frac{${p + 2}}{${q}}$`,
        `$\\frac{${q}}{${q + 1}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${firstSentence} ${ctx.b} 수에 대한 ${ctx.a} 수의 비율을 기약분수로 나타낸 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${ctx.b} 수($${baseVal}$)가 기준량이고 ${ctx.a} 수($${compVal}$)가 비교하는 양이므로 비율은 $\\frac{${compVal}}{${baseVal}} = \\frac{${p}}{${q}}$이다.`
      };
    }
  });

  // 묶음 22 & 28: 번호 43, 44, 56, 57 (단계 3)
  // 번호 43, 44, 56은 동전 던지기 표, 번호 57은 주사위 던지기 표
  T.push({
    id: 'w61021',
    name: '동전이나 주사위를 던져 나온 결과의 비율을 기약분수와 소수로 나타내기',
    pages: [43, 44, 56, 57],
    level: 3,
    gen(R) {
      const isCoin = R.int(0, 1) === 0;
      const n = R.pick([8, 10]);
      const half = n / 2;

      if (isCoin) {
        const target = R.pick(['그림 면', '숫자 면']);
        const other = target === '그림 면' ? '숫자 면' : '그림 면';
        const k = n === 8 ? R.pick([3, 5]) : R.pick([3, 4, 6, 7]);
        const arr = [];
        for (let i = 0; i < k; i++) arr.push(target);
        for (let i = 0; i < n - k; i++) arr.push(other);
        const outcomes = R.shuffle(arr);

        const r1 = ['회차'], r2 = ['나온 면'], r3 = ['회차'], r4 = ['나온 면'];
        for (let i = 0; i < half; i++) {
          r1.push(`${i + 1}회`);
          r2.push(outcomes[i]);
          r3.push(`${i + 1 + half}회`);
          r4.push(outcomes[i + half]);
        }

        const g = H.gcd(k, n);
        const num = k / g, den = n / g;
        const dec = k / n;
        const wNum = (n - k) / H.gcd(n - k, n), wDen = n / H.gcd(n - k, n);
        const wDec = (n - k) / n;

        const correct = `$\\frac{${num}}{${den}}$, $${dec}$`;
        const wrongs = [
          `$\\frac{${wNum}}{${wDen}}$, $${wDec}$`,
          `$\\frac{${num}}{${den}}$, $${wDec}$`,
          `$\\frac{${wNum}}{${wDen}}$, $${dec}$`,
          `$\\frac{${den}}{${num}}$, $${dec}$`,
          `$\\frac{${num}}{${den}}$, $0.0${String(dec).slice(2)}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `동전 한 개를 $${n}$번 던져 나온 면을 나타낸 표입니다. 동전을 던진 횟수에 대한 ${target}이 나온 횟수의 비율을 기약분수와 소수로 차례로 바르게 나타낸 것을 고르세요.`,
          figure: {
            tool: 'drawTableE163H',
            input: {
              layout: 'rowHeader',
              headerColor: R.pick(['초록', '파랑', '주황']),
              rows: [r1, r2, r3, r4]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `동전을 $${n}$번 던졌을 때 ${target}이 $${k}$번 나왔으므로 비율을 기약분수로 나타내면 $\\frac{${k}}{${n}} = \\frac{${num}}{${den}}$이고, 소수로 나타내면 $${dec}$이다.`
        };
      } else {
        const targetType = R.pick(['홀수', '짝수']);
        const odds = [1, 3, 5];
        const evens = [2, 4, 6];
        const targetSet = targetType === '홀수' ? odds : evens;
        const otherSet = targetType === '홀수' ? evens : odds;
        const k = n === 8 ? R.pick([3, 5]) : R.pick([3, 4, 6, 7]);
        const arr = [];
        for (let i = 0; i < k; i++) arr.push(R.pick(targetSet));
        for (let i = 0; i < n - k; i++) arr.push(R.pick(otherSet));
        const outcomes = R.shuffle(arr);

        const r1 = ['회차'], r2 = ['나온 눈'], r3 = ['회차'], r4 = ['나온 눈'];
        for (let i = 0; i < half; i++) {
          r1.push(`${i + 1}회`);
          r2.push(outcomes[i]);
          r3.push(`${i + 1 + half}회`);
          r4.push(outcomes[i + half]);
        }

        const g = H.gcd(k, n);
        const num = k / g, den = n / g;
        const dec = k / n;
        const wNum = (n - k) / H.gcd(n - k, n), wDen = n / H.gcd(n - k, n);
        const wDec = (n - k) / n;

        const correct = `$\\frac{${num}}{${den}}$, $${dec}$`;
        const wrongs = [
          `$\\frac{${wNum}}{${wDen}}$, $${wDec}$`,
          `$\\frac{${num}}{${den}}$, $${wDec}$`,
          `$\\frac{${wNum}}{${wDen}}$, $${dec}$`,
          `$\\frac{${den}}{${num}}$, $${dec}$`,
          `$\\frac{${num}}{${den}}$, $0.0${String(dec).slice(2)}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `주사위 한 개를 $${n}$번 던져서 나온 눈을 나타낸 표입니다. 주사위를 던진 횟수에 대한 ${targetType}의 눈이 나온 횟수의 비율을 기약분수와 소수로 차례로 바르게 나타낸 것을 고르세요.`,
          figure: {
            tool: 'drawTableE163H',
            input: {
              layout: 'rowHeader',
              headerColor: R.pick(['파랑', '노랑', '분홍']),
              rows: [r1, r2, r3, r4]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `주사위를 $${n}$번 던졌을 때 ${targetType}의 눈이 $${k}$번 나왔으므로 비율을 기약분수로 나타내면 $\\frac{${k}}{${n}} = \\frac{${num}}{${den}}$이고, 소수로 나타내면 $${dec}$이다.`
        };
      }
    }
  });

  // 묶음 23: 번호 45, 46 (단계 4)
  T.push({
    id: 'w61022',
    name: '실제 거리에 대한 지도에서 거리의 비율(축척) 구하기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const mapCm = R.pick([1, 2, 3, 4, 5]);
      const scalePerCm = R.pick([100, 200, 300, 400, 500, 600, 800]); // m
      const realM = mapCm * scalePerCm;
      const realCm = realM * 100;
      const den = scalePerCm * 100;

      const correct = `$\\frac{1}{${den}}$`;
      const wrongs = [
        `$\\frac{1}{${scalePerCm}}$`,
        `$\\frac{1}{${scalePerCm * 10}}$`,
        `$\\frac{${mapCm}}{${scalePerCm}}$`,
        `$\\frac{1}{${den * 10}}$`,
        `$\\frac{${mapCm + 1}}{${den}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `어느 지도에서 지도상의 거리가 $${mapCm}\\text{ cm}$이면 실제 거리는 $${realM}\\text{ m}$입니다. 실제 거리에 대한 지도상의 거리의 비율을 기약분수로 바르게 나타낸 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ m} = 100\\text{ cm}$이므로 실제 거리 $${realM}\\text{ m}$는 $${realCm}\\text{ cm}$이다. 따라서 실제 거리에 대한 지도에서 거리의 비율은 $\\frac{${mapCm}}{${realCm}} = \\frac{1}{${den}}$이다.`
      };
    }
  });

  // 묶음 24: 번호 47, 48, 49, 50 (단계 3)
  T.push({
    id: 'w61023',
    name: '생산한 전체 수에 대한 불량품이나 상한 것의 비율을 기약분수로 나타내기',
    pages: [47, 48, 49, 50],
    level: 3,
    gen(R) {
      const items = [
        { place: '공장', item: '의자', unit: '개', bad: '불량품이', badShort: '불량 의자' },
        { place: '공장', item: '장난감', unit: '개', bad: '불량품이', badShort: '불량 장난감' },
        { place: '과수원', item: '사과', unit: '개', bad: '상한 것이', badShort: '상한 사과' },
        { place: '과수원', item: '배', unit: '개', bad: '상한 것이', badShort: '상한 배' },
        { place: '농장', item: '오이', unit: '개', bad: '상한 것이', badShort: '상한 오이' },
        { place: '농장', item: '토마토', unit: '개', bad: '상한 것이', badShort: '상한 토마토' }
      ];
      const it = R.pick(items);
      const total = R.pick([50, 80, 100, 120, 150, 200]);
      const badCnt = R.pick([2, 3, 4, 5, 6, 8, 9, 12, 15]);
      const g = H.gcd(badCnt, total);
      const num = badCnt / g;
      const den = total / g;

      const correct = `$\\frac{${num}}{${den}}$`;
      const wrongs = [
        `$\\frac{${den}}{${num}}$`,
        `$\\frac{${den - num}}{${den}}$`,
        `$\\frac{${num}}{${den - num}}$`,
        `$\\frac{${num + 1}}{${den}}$`,
        `$\\frac{${num}}{${den + 5}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
          question: `어느 ${it.place}에서 ${it.item}${H.josa(it.item, '을를')} 생산하고 있습니다. 생산한 ${it.item} $${total}$${it.unit} 중 ${it.badShort}${H.josa(it.badShort, '이가')} $${badCnt}$${it.unit}입니다. 전체 ${it.item} 수에 대한 ${it.badShort} 수의 비율을 기약분수로 나타낸 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체 ${it.item} 수($${total}$${it.unit})가 기준량이고 ${it.badShort} 수($${badCnt}$${it.unit})가 비교하는 양이므로 비율은 $\\frac{${badCnt}}{${total}} = \\frac{${num}}{${den}}$이다.`
      };
    }
  });

  // 묶음 25: 번호 51 (단계 4)
  T.push({
    id: 'w61024',
    name: '달리기 평균 기록에 대한 개인 기록의 비율 구하기',
    pages: [51],
    level: 4,
    gen(R) {
      const names = ['석진이', '민준이', '지호', '현우', '수빈이', '서연이', '하린이'];
      const name = R.pick(names);
      const dist = R.pick([50, 100, 200]);
      const avg = dist === 50 ? R.int(9, 12) : dist === 100 ? R.int(15, 20) : R.int(34, 42);
      const faster = R.int(1, 3);
      const isFaster = R.int(0, 1) === 0;
      const rec = isFaster ? avg - faster : avg + faster;
      const speedText = isFaster ? `$${faster}$초 더 빨리 뜁니다` : `$${faster}$초 더 느리게 뜁니다`;

      const g = H.gcd(rec, avg);
      const num = rec / g;
      const den = avg / g;

      const altRec = isFaster ? avg + faster : avg - faster;
      const g2 = H.gcd(altRec, avg);

      const correct = `$\\frac{${num}}{${den}}$`;
      const wrongs = [
        `$\\frac{${altRec / g2}}{${avg / g2}}$`,
        `$\\frac{${den}}{${num}}$`,
        `$\\frac{${faster}}{${avg}}$`,
        `$\\frac{${avg - faster}}{${avg + faster}}$`,
        `$\\frac{${num + 1}}{${den + 1}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `6학년 학생은 평균적으로 $${dist}\\text{ m}$를 $${avg}$초에 뛰는데 ${name}는 $${dist}\\text{ m}$를 ${speedText}. 6학년 학생의 $${dist}\\text{ m}$ 평균 기록에 대한 ${name}의 기록의 비율을 기약분수로 바르게 나타낸 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${name}의 기록은 $${avg} ${isFaster ? '-' : '+'} ${faster} = ${rec}$(초)이다. 따라서 평균 기록($${avg}$초)에 대한 ${name}의 기록($${rec}$초)의 비율은 $\\frac{${rec}}{${avg}} = \\frac{${num}}{${den}}$이다.`
      };
    }
  });

  // 묶음 26: 번호 52, 53 (단계 3)
  T.push({
    id: 'w61025',
    name: '실생활에서 두 양의 비율을 소수로 나타내기',
    pages: [52, 53],
    level: 3,
    gen(R) {
      const type = R.int(0, 1);
      if (type === 0) {
        const pairs = [
          ['미아', '소라'], ['지민', '현수'], ['수아', '도윤'], ['하은', '민재'], ['서윤', '시우']
        ];
        const [n1, n2] = R.pick(pairs);
        const base = R.pick([10, 15, 20, 25]);
        const rate = R.pick([0.4, 0.6, 0.8, 0.2, 1.2]);
        const comp = Math.round(base * rate);
        if (base * rate !== comp || comp === base) return this.gen(R);

        return {
          question: `지난달에 ${n1}${H.josa(n1, '은는')} 동화책을 $${base}$권, ${n2}${H.josa(n2, '은는')} $${comp}$권 읽었습니다. ${n1}${H.josa(n1, '이가')} 읽은 동화책 수에 대한 ${n2}${H.josa(n2, '이가')} 읽은 동화책 수의 비율을 소수로 나타내세요.`,
          answer: rate,
          solution: `${n1}${H.josa(n1, '이가')} 읽은 동화책 수($${base}$권)가 기준량이고 ${n2}${H.josa(n2, '이가')} 읽은 동화책 수($${comp}$권)가 비교하는 양이므로 비율은 $\\frac{${comp}}{${base}} = ${rate}$이다.`
        };
      } else {
        const names = ['희우', '민서', '준호', '지아', '태민', '유나'];
        const name = R.pick(names);
        const parent = R.pick(['어머니', '아버지']);
        const pAge = R.pick([35, 40, 45, 50]);
        const rate = R.pick([0.2, 0.24, 0.28, 0.3, 0.32, 0.36, 0.4]);
        const cAge = Math.round(pAge * rate);
        if (pAge * rate !== cAge || cAge < 7 || cAge > 19) return this.gen(R);

        return {
          question: `${name}는 $${cAge}$살이고, ${parent}는 $${pAge}$살입니다. ${parent}의 나이에 대한 ${name}의 나이의 비율을 소수로 나타내세요.`,
          answer: rate,
          solution: `${parent}의 나이($${pAge}$살)가 기준량이고 ${name}의 나이($${cAge}$살)가 비교하는 양이므로 비율은 $\\frac{${cAge}}{${pAge}} = ${rate}$이다.`
        };
      }
    }
  });

  // 묶음 27: 번호 54, 55 (단계 4)
  T.push({
    id: 'w61026',
    name: '세 비의 비율의 크기를 비교하여 순서대로 나열하기',
    pages: [54, 55],
    level: 4,
    gen(R) {
      const pool = [
        { a: 7, b: 20, val: 0.35 },
        { a: 5, b: 16, val: 0.3125 },
        { a: 7, b: 10, val: 0.7 },
        { a: 11, b: 25, val: 0.44 },
        { a: 9, b: 20, val: 0.45 },
        { a: 6, b: 15, val: 0.4 },
        { a: 3, b: 8, val: 0.375 },
        { a: 5, b: 8, val: 0.625 },
        { a: 13, b: 25, val: 0.52 },
        { a: 12, b: 20, val: 0.6 }
      ];
      const items = R.sample(pool, 3);
      const ga = `${items[0].a} : ${items[0].b}`;
      const na = `${items[1].a}의 ${items[1].b}에 대한 비`;
      const da = `${items[2].b}에 대한 ${items[2].a}의 비`;

      const list = [
        { label: '가', val: items[0].val },
        { label: '나', val: items[1].val },
        { label: '다', val: items[2].val }
      ];
      list.sort((x, y) => y.val - x.val);
      const correct = list.map(x => x.label).join(', ');

      const perms = [
        '가, 나, 다',
        '가, 다, 나',
        '나, 가, 다',
        '나, 다, 가',
        '다, 가, 나',
        '다, 나, 가'
      ].filter(p => p !== correct);

      const ch = H.choices(R, correct, perms);
      return {
        question: `비율이 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            boxed: true,
            align: 'left',
            lines: [
              `가. ${ga}`,
              `나. ${na}`,
              `다. ${da}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `각 비의 비율을 소수로 나타내면 가: $${items[0].val}$, 나: $${items[1].val}$, 다: $${items[2].val}$이므로 비율이 큰 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  return {
    unit: 'w610',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w610',e)}}
