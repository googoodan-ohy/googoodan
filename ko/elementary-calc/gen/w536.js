// ---- w536
if(!CALLS['w536']){CALLS['w536']=1;try{
REGISTER((function (H) {
  const T = [];

  function cleanDec(val) {
    return Number(val.toFixed(6)).toString();
  }

  // 표준 꼭짓점: ["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ"]
  // 윗면(top): ㄱㄴㄷㄹ, 아랫면(bottom): ㅁㅂㅅㅇ, 왼쪽(left): ㄱㄴㅂㅁ, 앞(front): ㄴㅂㅅㄷ, 오른쪽(right): ㄹㄷㅅㅇ, 뒤(back): ㄱㅁㅇㄹ
  const FACES = [
    { key: 'top', name: '면 ㄱㄴㄷㄹ', opp: 'bottom', oppName: '면 ㅁㅂㅅㅇ', perp: ['left', 'front', 'right', 'back'] },
    { key: 'bottom', name: '면 ㅁㅂㅅㅇ', opp: 'top', oppName: '면 ㄱㄴㄷㄹ', perp: ['left', 'front', 'right', 'back'] },
    { key: 'left', name: '면 ㄱㄴㅂㅁ', opp: 'right', oppName: '면 ㄹㄷㅅㅇ', perp: ['top', 'bottom', 'front', 'back'] },
    { key: 'right', name: '면 ㄹㄷㅅㅇ', opp: 'left', oppName: '면 ㄱㄴㅂㅁ', perp: ['top', 'bottom', 'front', 'back'] },
    { key: 'front', name: '면 ㄴㅂㅅㄷ', opp: 'back', oppName: '면 ㄱㅁㅇㄹ', perp: ['top', 'bottom', 'left', 'right'] },
    { key: 'back', name: '면 ㄱㅁㅇㄹ', opp: 'front', oppName: '면 ㄴㅂㅅㄷ', perp: ['top', 'bottom', 'left', 'right'] }
  ];
  const FACE_MAP = {};
  for (const f of FACES) FACE_MAP[f.key] = f;
  const VERTS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'];
  const COLORS = ['파랑', '초록', '노랑', '분홍', '보라', '주황'];

  // 묶음 1 (번호 1, 2) - 4단계: 매주 소수 시간씩 운동한 총 시간
  T.push({
    id: 'w53601',
    name: '매주 소수 시간씩 운동한 시간 구하기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const names = ['현수', '수지', '민준', '서연', '지호', '하은', '도윤', '지우'];
      const days = ['일요일', '토요일', '수요일', '금요일'];
      const sports = ['축구', '농구', '수영', '배드민턴', '줄넘기', '자전거 타기'];
      const name = R.pick(names);
      const day = R.pick(days);
      const sport = R.pick(sports);
      const weeks = R.int(3, 9);
      const isTwoDec = R.int(0, 1) === 1;
      let hNum;
      if (isTwoDec) {
        const whole = R.int(1, 3);
        const dec = R.pick([15, 25, 35, 45, 75]);
        hNum = whole + dec / 100;
      } else {
        const whole = R.int(1, 3);
        const dec = R.int(2, 9);
        hNum = whole + dec / 10;
      }
      const hStr = cleanDec(hNum);
      const ans = Number((hNum * weeks).toFixed(4));
      return {
        question: `${name}${H.josa(name, '은는')} 매주 ${day}에 $${hStr}$시간씩 ${sport}${H.josa(sport, '을를')} 했습니다. $${weeks}$주일 동안 ${name}${H.josa(name, '이가')} ${sport}${H.josa(sport, '을를')} 한 시간은 몇 시간인지 구하세요.`,
        answer: ans,
        solution: `$${hStr} \\times ${weeks} = ${cleanDec(ans)}$(시간)이다.`
      };
    }
  });

  // 묶음 2, 3 (번호 3, 4) - 4단계: (자연수) × □ = (소수) (0.1, 0.01, 0.001 곱하기)
  T.push({
    id: 'w53602',
    name: '소수점의 이동으로 곱한 소수 구하기 (0.1, 0.01, 0.001)',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const digits = R.int(2, 3);
      let n;
      if (digits === 2) {
        n = R.int(1, 9) * 10 + R.int(1, 9);
      } else {
        n = R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      }
      const shift = R.pick([1, 2, 3]);
      const mult = shift === 1 ? 0.1 : shift === 2 ? 0.01 : 0.001;
      const res = cleanDec(n * mult);
      return {
        question: `□ 안에 알맞은 수를 쓰세요.\n$${n} \\times$ □ $= ${res}$`,
        answer: mult,
        solution: `소수점이 왼쪽으로 $${shift}$칸 옮겨졌으므로 곱한 수는 $${mult}$이다.`
      };
    }
  });

  // 묶음 4, 5 (번호 5, 6) - 4단계: (소수) × □ = (소수) (10, 100, 1000 곱하기)
  T.push({
    id: 'w53603',
    name: '소수점의 이동으로 곱한 자연수 구하기 (10, 100, 1000)',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      let aNum;
      if (mode === 0) {
        const w = R.int(1, 9);
        const d1 = R.int(1, 9);
        const d2 = R.int(1, 9);
        const d3 = R.int(1, 9);
        aNum = w + d1 / 10 + d2 / 100 + d3 / 1000;
      } else {
        const d2 = R.int(1, 9);
        const d3 = R.int(1, 9);
        aNum = d2 / 100 + d3 / 1000;
      }
      const shift = R.pick([1, 2, 3]);
      const mult = shift === 1 ? 10 : shift === 2 ? 100 : 1000;
      const aStr = cleanDec(aNum);
      const resStr = cleanDec(aNum * mult);
      return {
        question: `□ 안에 알맞은 수를 구하세요.\n$${aStr} \\times$ □ $= ${resStr}$`,
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [`${aStr} × □ = ${resStr}`]
          }
        },
        answer: mult,
        solution: `소수점이 오른쪽으로 $${shift}$칸 옮겨졌으므로 □ 안에 알맞은 수는 $${mult}$이다.`
      };
    }
  });

  // 묶음 6 (번호 7, 8) - 4단계: 환전할 때 내야 하는 우리나라 돈 구하기
  T.push({
    id: 'w53604',
    name: '환율을 이용하여 환전 금액 구하기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const names = ['승기', '현석이', '민서', '지훈이', '수빈이', '준호', '예린이'];
      const currencies = [
        { country: '필리핀', unit: '페소(PHP)', short: '페소', rateInt: [22, 27], denoms: ['20', '50', '100', '500'] },
        { country: '태국', unit: '바트(THB)', short: '바트', rateInt: [32, 38], denoms: ['20', '50', '100', '500'] },
        { country: '대만', unit: '달러(TWD)', short: '대만 달러', rateInt: [38, 43], denoms: ['100', '200', '500', '1000'] },
        { country: '멕시코', unit: '페소(MXN)', short: '멕시코 페소', rateInt: [65, 75], denoms: ['20', '50', '100', '200'] }
      ];
      const name = R.pick(names);
      const cur = R.pick(currencies);
      const rWhole = R.int(cur.rateInt[0], cur.rateInt[1]);
      const rDec = R.int(1, 9) * 10 + R.int(1, 9);
      const rate = rWhole + rDec / 100;
      const rateStr = cleanDec(rate);
      const amount = R.int(15, 75) * 100;
      const ans = Math.round(rate * amount);
      const color = R.pick(COLORS);
      return {
        question: `${name}의 아버지께서 ${cur.country}${H.josa(cur.country, '으로')} 가족 여행을 가기 위해 환전하려고 합니다. 바꾸는 날의 환율은 $1$${cur.unit}${H.josa(cur.unit, '이가')} $${rateStr}$원일 때 ${cur.country} 돈 $${amount}$${cur.unit}만큼 환전하려면 우리나라 돈으로 얼마를 내야 하는지 구하세요.`,
        figure: {
          tool: 'drawDecMulModelE189H',
          input: {
            mode: 'bills',
            caption: `${cur.country} ${cur.short}`,
            denoms: cur.denoms,
            color
          }
        },
        answer: ans,
        solution: `$1$${cur.unit}에 $${rateStr}$원이므로 $${amount}$${cur.unit}${H.josa(cur.unit, '을를')} 환전하려면 $${rateStr} \\times ${amount} = ${ans}$(원)을 내야 한다.`
      };
    }
  });

  // 묶음 7 (번호 9) - 2단계: 입체도형 그림에서 직육면체 찾기
  T.push({
    id: 'w53605',
    name: '입체도형 그림에서 직육면체 고르기',
    pages: [9],
    level: 2,
    gen(R) {
      const nonCuboids = [
        { type: 'cone', name: '원뿔' },
        { type: 'triPrism', name: '삼각기둥' },
        { type: 'frustum', name: '사각뿔대' },
        { type: 'pyramid', name: '사각뿔' },
        { type: 'cylinder', name: '원기둥' },
        { type: 'hexPrism', name: '육각기둥' }
      ];
      const pickedNon = R.sample(nonCuboids, 4);
      const colors = R.shuffle(COLORS);
      const ansIdx = R.int(0, 4);
      const items = [];
      let ni = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) {
          items.push({ type: 'cuboid', color: colors[i] });
        } else {
          items.push({ type: pickedNon[ni++].type, color: colors[i] });
        }
      }
      const labels = ['①', '②', '③', '④', '⑤'];
      return {
        question: `다음 입체도형 중에서 직육면체는 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSolidChoicesE192H',
          input: {
            mode: 'solids',
            cols: 3,
            items
          }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `직사각형 $6$개로 둘러싸인 도형인 직육면체는 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 8 (번호 10) - 3단계: 상자 안의 도형 중 직육면체는 모두 몇 개인지 구하기
  T.push({
    id: 'w53606',
    name: '직육면체의 개수 세기',
    pages: [10],
    level: 3,
    gen(R) {
      const nonTypes = ['cone', 'triPrism', 'frustum', 'pyramid', 'cylinder', 'hexPrism'];
      const total = 6;
      const cubCount = R.int(2, 4);
      const nonCount = total - cubCount;
      const chosenNon = R.sample(nonTypes, nonCount);
      const rawTypes = [];
      for (let i = 0; i < cubCount; i++) rawTypes.push('cuboid');
      for (const t of chosenNon) rawTypes.push(t);
      const shuffled = R.shuffle(rawTypes);
      const gaLabels = ['가', '나', '다', '라', '마', '바'];
      const items = shuffled.map((t, i) => ({
        type: t,
        color: COLORS[(i + R.int(0, 5)) % COLORS.length],
        label: gaLabels[i]
      }));
      const cubLabels = gaLabels.filter((_, i) => shuffled[i] === 'cuboid');
      return {
        question: `다음 중에서 직육면체는 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawSolidChoicesE192H',
          input: {
            mode: 'solids',
            cols: 3,
            boxed: true,
            items
          }
        },
        answer: cubCount,
        solution: `직육면체는 ${cubLabels.join(', ')}${H.josa(cubLabels[cubLabels.length - 1], '으로')} 모두 $${cubCount}$개이다.`
      };
    }
  });

  // 묶음 9 (번호 11, 12) - 3단계: 직육면체에 대한 설명으로 바른/틀린 것 고르기
  T.push({
    id: 'w53607',
    name: '직육면체의 성질 이해하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const askWrong = R.int(0, 1) === 0;
      const truePool = [
        '면은 $6$개입니다.',
        '모서리는 $12$개입니다.',
        '꼭짓점은 $8$개입니다.',
        '크기가 같은 면은 $3$쌍입니다.',
        '길이가 같은 모서리가 $4$개씩 $3$쌍 있습니다.',
        '직사각형 모양의 면 $6$개로 둘러싸여 있습니다.',
        '마주 보는 면은 $3$쌍입니다.',
        '한 꼭짓점에 모이는 모서리는 $3$개입니다.'
      ];
      const falsePool = [
        `면은 $${R.pick([4, 5, 8, 10])}$개입니다.`,
        `모서리는 $${R.pick([6, 8, 10, 16, 18])}$개입니다.`,
        `꼭짓점은 $${R.pick([6, 10, 12, 14])}$개입니다.`,
        `길이가 같은 모서리는 $3$개씩 $4$쌍입니다.`,
        `정육각형으로 둘러싸여 있습니다.`,
        `삼각형 모양의 면으로 둘러싸여 있습니다.`,
        `크기가 같은 면은 $4$쌍입니다.`,
        `한 꼭짓점에 모이는 면은 $4$개입니다.`
      ];
      if (askWrong) {
        const correct = R.pick(falsePool);
        const wrongs = R.sample(truePool, 4);
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `다음 중에서 직육면체에 대한 설명으로 틀린 것을 고르세요.`,
          choices,
          answer,
          solution: `직육면체는 직사각형 $6$개로 둘러싸여 있고, 면이 $6$개, 모서리가 $12$개(길이가 같은 모서리가 $4$개씩 $3$쌍), 꼭짓점이 $8$개이다.`
        };
      } else {
        const correct = R.pick(truePool);
        const wrongs = R.sample(falsePool, 4);
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `다음 중에서 직육면체에 대해 바르게 설명한 것을 고르세요.`,
          choices,
          answer,
          solution: `직육면체는 직사각형 $6$개로 둘러싸여 있고, 면이 $6$개, 모서리가 $12$개(길이가 같은 모서리가 $4$개씩 $3$쌍), 꼭짓점이 $8$개이다.`
        };
      }
    }
  });

  // 묶음 10 (번호 13) - 2단계: 정육면체(또는 직육면체)의 색칠한 면의 모양 이름 고르기
  T.push({
    id: 'w53608',
    name: '정육면체의 색칠한 면의 모양 알기',
    pages: [13],
    level: 2,
    gen(R) {
      const faceInfo = R.pick([
        { face: 'right', dir: '오른쪽에서' },
        { face: 'left', dir: '왼쪽에서' },
        { face: 'top', dir: '위에서' },
        { face: 'front', dir: '앞에서' },
        { face: 'bottom', dir: '아래에서' }
      ]);
      const color = R.pick(COLORS);
      const isCube = R.int(0, 1) === 0;
      const correct = isCube ? '정사각형' : '직사각형';
      const wrongs = R.sample(
        ['평행사변형', '사다리꼴', '마름모', '정육각형', '정오각형', '삼각형', '원'],
        4
      );
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${isCube ? '정육면체' : '직육면체'}에서 색칠한 면을 ${faceInfo.dir} 똑바로 보면 어떤 도형인지 고르세요.`,
        figure: {
          tool: 'drawCuboidE192H',
          input: {
            mode: 'single',
            w: isCube ? 90 : 120,
            d: isCube ? 55 : 65,
            h: isCube ? 90 : 80,
            color,
            shadedFaces: [faceInfo.face]
          }
        },
        choices,
        answer,
        solution: `${isCube ? '정육면체의 모든 면은 정사각형' : '직육면체의 면은 직사각형'}이다.`
      };
    }
  });

  // 묶음 11 (번호 14) - 3단계: 정육면체에서 색칠한 면을 위/옆에서 본 평면도형 모양 그림 고르기
  T.push({
    id: 'w53609',
    name: '정육면체에서 색칠한 면의 실제 모양 고르기',
    pages: [14],
    level: 3,
    gen(R) {
      const faceInfo = R.pick([
        { face: 'top', dir: '위에서' },
        { face: 'right', dir: '옆에서' },
        { face: 'left', dir: '옆에서' },
        { face: 'front', dir: '앞에서' }
      ]);
      const color = R.pick(COLORS);
      const wrongTypes = ['rect', 'rightTrap', 'parallelogram', 'isoTrap', 'rhombus'];
      const pickedWrongs = R.sample(wrongTypes, 4);
      const ansIdx = R.int(0, 4);
      const faceItems = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) {
          faceItems.push({ type: 'square', color: '하양' });
        } else {
          faceItems.push({ type: pickedWrongs[wi++], color: '하양' });
        }
      }
      const labels = ['①', '②', '③', '④', '⑤'];
      return {
        question: `정육면체에서 색칠한 면을 ${faceInfo.dir} 본 모양은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSolidChoicesE192H',
          input: {
            mode: 'faces2d',
            items: faceItems
          }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `정육면체의 면은 모두 정사각형이므로 색칠한 면의 모양은 정사각형인 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 12 (번호 15, 16) - 3단계: 직육면체와 정육면체의 같은 점과 차이점
  T.push({
    id: 'w53610',
    name: '직육면체와 정육면체의 공통점과 차이점 찾기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const askDiff = R.int(0, 1) === 0;
      const sameItems = ['면의 수', '모서리의 수', '꼭짓점의 수', '한 꼭짓점에 모이는 면의 수', '마주 보는 면의 쌍의 수'];
      const diffItems = ['면의 모양', '모서리의 길이', '모든 면의 크기'];
      if (askDiff) {
        const diff = R.pick(diffItems);
        const sames = R.sample(sameItems, 3);
        const pool = R.shuffle([diff, ...sames]);
        const ga = ['가', '나', '다', '라'];
        const lines = [
          `가. ${pool[0]}      나. ${pool[1]}`,
          `다. ${pool[2]}      라. ${pool[3]}`
        ];
        const correctIdx = pool.indexOf(diff);
        const correctGa = ga[correctIdx];
        const { choices, answer } = H.choices(R, correctGa, ['가', '나', '다', '라', '가, 나']);
        return {
          question: `직육면체와 정육면체의 차이점을 찾아 기호를 고르세요.`,
          figure: {
            tool: 'drawQuadBoxE138H',
            input: {
              lines,
              align: 'left'
            }
          },
          choices,
          answer,
          solution: `직육면체와 정육면체는 면의 수($6$개), 모서리의 수($12$개), 꼭짓점의 수($8$개)가 같고, ${diff}${H.josa(diff, '은는')} 다르므로 차이점은 ${correctGa}이다.`
        };
      } else {
        const same = R.pick(sameItems);
        const diffs = R.sample(diffItems, 2);
        const pool = R.shuffle([same, ...diffs]);
        const ga = ['가', '나', '다'];
        const lines = pool.map((x, i) => `${ga[i]}. ${x}`);
        const correctIdx = pool.indexOf(same);
        const correctGa = ga[correctIdx];
        const { choices, answer } = H.choices(R, correctGa, ['가', '나', '다', '가, 나', '나, 다']);
        return {
          question: `직육면체와 정육면체의 같은 점을 찾아 기호를 고르세요.`,
          figure: {
            tool: 'drawQuadBoxE138H',
            input: {
              lines,
              align: 'left'
            }
          },
          choices,
          answer,
          solution: `직육면체와 정육면체는 ${same}${H.josa(same, '이가')} 같으므로 같은 점은 ${correctGa}이다.`
        };
      }
    }
  });

  // 묶음 13 (번호 17, 18) - 4단계: 직육면체를 잘라 만들 수 있는 가장 큰 정육면체의 한 모서리의 길이
  T.push({
    id: 'w53611',
    name: '직육면체를 잘라 가장 큰 정육면체 만들기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const nums = R.sample([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20], 3);
      const [w, d, h] = nums;
      const ans = Math.min(w, d, h);
      const color = R.pick(COLORS);
      return {
        question: `다음 직육면체를 잘라 정육면체를 만들려고 합니다. 만들 수 있는 가장 큰 정육면체의 한 모서리의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawCuboidE192H',
          input: {
            mode: 'single',
            w: 115,
            d: 60,
            h: 85,
            color,
            dims: {
              front: `${w} cm`,
              right: `${d} cm`,
              height: `${h} cm`
            }
          }
        },
        answer: ans,
        solution: `직육면체의 가로, 세로, 높이 중 가장 짧은 모서리의 길이가 $${ans}\\text{ cm}$이므로 만들 수 있는 가장 큰 정육면체의 한 모서리의 길이는 $${ans}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 14, 17, 24 (번호 19, 20, 30, 31, 42, 43) - 2단계, 3단계, 4단계
  // 단계가 다르므로 단계별로 생성기를 나눈다:
  // 묶음 17 (번호 30, 31) - 2단계: 색칠한 면과 평행한 면 고르기
  T.push({
    id: 'w53612',
    name: '직육면체에서 색칠한 면과 평행한 면 찾기 (2단계)',
    pages: [30, 31],
    level: 2,
    gen(R) {
      const f = R.pick(FACES);
      const color = R.pick(COLORS);
      const correct = f.oppName;
      const wrongs = FACES.filter(x => x.key !== f.opp).map(x => x.name);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 직육면체에서 색칠한 면과 평행한 면은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawCuboidE192H',
          input: {
            mode: 'single',
            w: 110,
            d: 60,
            h: 75,
            color,
            vertices: VERTS,
            shadedFaces: [f.key]
          }
        },
        choices,
        answer,
        solution: `색칠한 면(${f.name})과 마주 보는 면인 ${correct}${H.josa(correct, '이가')} 서로 평행한 면이다.`
      };
    }
  });

  // 묶음 14 (번호 19, 20) - 3단계: 직육면체에서 주어진 면과 평행한 면 고르기
  T.push({
    id: 'w53613',
    name: '직육면체에서 평행한 면 찾기 (3단계)',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const f = R.pick(FACES);
      const color = R.pick(COLORS);
      const useShade = R.int(0, 1) === 0;
      const correct = f.oppName;
      const wrongs = FACES.filter(x => x.key !== f.opp).map(x => x.name);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: useShade
          ? `다음 직육면체에서 색칠한 면과 평행한 면은 어느 면인지 고르세요.`
          : `직육면체에서 ${f.name}${H.josa(f.name, '과와')} 평행한 면은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawCuboidE192H',
          input: {
            mode: 'single',
            w: 110,
            d: 60,
            h: 75,
            color,
            vertices: VERTS,
            shadedFaces: [f.key]
          }
        },
        choices,
        answer,
        solution: `${f.name}${H.josa(f.name, '과와')} 마주 보는 면인 ${correct}${H.josa(correct, '이가')} 평행한 면이다.`
      };
    }
  });

  // 묶음 24 (번호 42, 43) - 4단계: 직육면체에서 평행하거나 모양과 크기가 같은 면 찾기
  T.push({
    id: 'w53614',
    name: '직육면체에서 평행하거나 모양과 크기가 같은 면 찾기 (4단계)',
    pages: [42, 43],
    level: 4,
    gen(R) {
      const f = R.pick(FACES);
      const color = R.pick(COLORS);
      const askSameSize = R.int(0, 1) === 1;
      const correct = f.oppName;
      const wrongs = FACES.filter(x => x.key !== f.opp).map(x => x.name);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: askSameSize
          ? `다음 직육면체에서 ${f.name}${H.josa(f.name, '과와')} 모양과 크기가 같은 면은 어느 것인지 고르세요.`
          : `다음 직육면체에서 색칠한 면과 평행한 면은 어느 면인지 고르세요.`,
        figure: {
          tool: 'drawCuboidE192H',
          input: {
            mode: 'single',
            w: 115,
            d: 60,
            h: 75,
            color,
            vertices: VERTS,
            shadedFaces: [f.key]
          }
        },
        choices,
        answer,
        solution: `직육면체에서 마주 보는 면(평행한 면)은 모양과 크기가 같으므로 ${f.name}의 맞은편 면인 ${correct}이다.`
      };
    }
  });

  // 묶음 15 (번호 21, 22, 23, 24, 25, 26) - 4단계: 수직인 면이 아닌 것 또는 나머지 수직인 면 하나 찾기
  T.push({
    id: 'w53615',
    name: '직육면체에서 수직인 면 찾기',
    pages: [21, 22, 23, 24, 25, 26],
    level: 4,
    gen(R) {
      const f = R.pick(FACES);
      const color = R.pick(COLORS);
      const askNotPerp = R.int(0, 1) === 0;
      const perpFaces = f.perp.map(k => FACE_MAP[k].name);
      if (askNotPerp) {
        const correct = f.oppName;
        const wrongs = [...perpFaces, f.name];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `다음 직육면체에서 ${f.name}${H.josa(f.name, '과와')} 수직인 면이 아닌 것은 어느 것인지 고르세요.`,
          figure: {
            tool: 'drawCuboidE192H',
            input: {
              mode: 'single',
              w: 120,
              d: 65,
              h: 80,
              color,
              vertices: VERTS
            }
          },
          choices,
          answer,
          solution: `${f.name}${H.josa(f.name, '과와')} 마주 보는 ${correct}${H.josa(correct, '은는')} 평행한 면이므로 수직인 면이 아니다.`
        };
      } else {
        const shuffledPerp = R.shuffle(perpFaces);
        const given3 = shuffledPerp.slice(0, 3);
        const missing1 = shuffledPerp[3];
        const wrongs = [...given3, f.oppName, f.name];
        const { choices, answer } = H.choices(R, missing1, wrongs);
        return {
          question: `다음 직육면체에서 ${f.name}에 수직인 면은 ${given3.join(', ')} 외에 하나 더 있습니다. 나머지 한 면은 어느 것인지 고르세요.`,
          figure: {
            tool: 'drawCuboidE192H',
            input: {
              mode: 'single',
              w: 120,
              d: 65,
              h: 80,
              color,
              vertices: VERTS
            }
          },
          choices,
          answer,
          solution: `직육면체에서 한 면에 수직인 면은 $4$개이다. ${f.name}에 수직인 나머지 한 면은 ${missing1}이다.`
        };
      }
    }
  });

  // 묶음 16 (번호 27, 28, 29) - 4단계: 직육면체에서 주어진 면과 평행한 면의 네 변의 길이의 합
  T.push({
    id: 'w53616',
    name: '평행한 면의 네 변의 길이의 합 구하기 (꼭짓점 기호)',
    pages: [27, 28, 29],
    level: 4,
    gen(R) {
      const [w, d, h] = R.sample([3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 3);
      const f = R.pick(FACES);
      const color = R.pick(COLORS);
      // front=w, right=d, height=h
      // top/bottom: w, d
      // front/back: w, h
      // left/right: d, h
      let s1, s2;
      if (f.key === 'top' || f.key === 'bottom') {
        s1 = w; s2 = d;
      } else if (f.key === 'front' || f.key === 'back') {
        s1 = w; s2 = h;
      } else {
        s1 = d; s2 = h;
      }
      const ans = (s1 + s2) * 2;
      return {
        question: `다음 직육면체에서 ${f.name}${H.josa(f.name, '과와')} 평행한 면의 네 변의 길이의 합은 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawCuboidE192H',
          input: {
            mode: 'single',
            w: 120,
            d: 65,
            h: 80,
            color,
            vertices: VERTS,
            dims: {
              front: `${w} cm`,
              right: `${d} cm`,
              leftHeight: `${h} cm`
            }
          }
        },
        answer: ans,
        solution: `${f.name}${H.josa(f.name, '과와')} 평행한 면(${f.oppName})은 가로가 $${s1}\\text{ cm}$, 세로가 $${s2}\\text{ cm}$인 직사각형이므로 네 변의 길이의 합은 $(${s1} + ${s2}) \\times 2 = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 18 (번호 32) - 2단계: 도형 중 정육면체 고르기
  T.push({
    id: 'w53617',
    name: '도형 중에서 정육면체 고르기',
    pages: [32],
    level: 2,
    gen(R) {
      const wrongTypes = ['tallCuboid', 'pyramid', 'cone', 'cylinder', 'triPrism'];
      const pickedWrongs = R.sample(wrongTypes, 4);
      const colors = R.shuffle(COLORS);
      const ansIdx = R.int(0, 4);
      const items = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) {
          items.push({ type: 'cube', color: colors[i] });
        } else {
          items.push({ type: pickedWrongs[wi++], color: colors[i] });
        }
      }
      const labels = ['①', '②', '③', '④', '⑤'];
      return {
        question: `다음 도형 중에서 정육면체는 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSolidChoicesE192H',
          input: {
            mode: 'solids',
            cols: 2,
            items
          }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `정사각형 모양의 면 $6$개로 둘러싸인 입체도형인 정육면체는 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 19 (번호 33) - 3단계: 정육면체를 모두 찾아 기호를 고르기
  T.push({
    id: 'w53618',
    name: '입체도형 중에서 정육면체 모두 찾기',
    pages: [33],
    level: 3,
    gen(R) {
      const nonCubes = ['cone', 'hexPrism', 'tallCuboid', 'pyramid', 'cylinder', 'triPrism'];
      const pickedNon = R.sample(nonCubes, 4);
      const rawTypes = ['cube', 'cube', ...pickedNon];
      const shuffled = R.shuffle(rawTypes);
      const gaLabels = ['가', '나', '다', '라', '마', '바'];
      const color = R.pick(COLORS);
      const items = shuffled.map((t, i) => ({
        type: t,
        color,
        label: gaLabels[i]
      }));
      const ansList = gaLabels.filter((_, i) => shuffled[i] === 'cube');
      const correct = `${ansList[0]}, ${ansList[1]}`;
      const allPairs = [];
      for (let i = 0; i < 6; i++) {
        for (let j = i + 1; j < 6; j++) {
          const p = `${gaLabels[i]}, ${gaLabels[j]}`;
          if (p !== correct) allPairs.push(p);
        }
      }
      const wrongs = R.sample(allPairs, 5);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음에서 정육면체를 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSolidChoicesE192H',
          input: {
            mode: 'solids',
            cols: 3,
            boxed: true,
            items
          }
        },
        choices,
        answer,
        solution: `정사각형 $6$개로 둘러싸인 정육면체는 ${correct}이다.`
      };
    }
  });

  // 묶음 20 (번호 34, 35) - 2단계: 직육면체의 면이 될 수 있는 도형 고르기
  T.push({
    id: 'w53619',
    name: '직육면체의 면이 될 수 있는 도형 찾기',
    pages: [34, 35],
    level: 2,
    gen(R) {
      const validPool = ['rect', 'tallRect', 'square', 'tiltedSquare'];
      const invalidPool = ['isoTrap', 'rhombus', 'wideRhombus', 'parallelogram', 'invTrap', 'rightTrap'];
      const askSingle = R.int(0, 1) === 0;
      const labels = ['①', '②', '③', '④', '⑤'];
      if (askSingle) {
        const vType = R.pick(validPool);
        const invTypes = R.sample(invalidPool, 4);
        const ansIdx = R.int(0, 4);
        const items = [];
        let wi = 0;
        for (let i = 0; i < 5; i++) {
          if (i === ansIdx) {
            items.push({ type: vType, color: '하양' });
          } else {
            items.push({ type: invTypes[wi++], color: '하양' });
          }
        }
        return {
          question: `다음 중에서 직육면체의 면이 될 수 있는 도형은 어느 것인지 고르세요.`,
          figure: {
            tool: 'drawSolidChoicesE192H',
            input: {
              mode: 'faces2d',
              items
            }
          },
          choices: labels,
          answer: ansIdx + 1,
          solution: `직육면체의 면은 직사각형(또는 정사각형)이므로 직육면체의 면이 될 수 있는 도형은 ${labels[ansIdx]}이다.`
        };
      } else {
        const vTypes = R.sample(validPool, 2);
        const invTypes = R.sample(invalidPool, 3);
        const idxs = R.sample([0, 1, 2, 3, 4], 2).sort((a, b) => a - b);
        const items = [];
        let vi = 0, wi = 0;
        for (let i = 0; i < 5; i++) {
          if (i === idxs[0] || i === idxs[1]) {
            items.push({ type: vTypes[vi++], color: '하양' });
          } else {
            items.push({ type: invTypes[wi++], color: '하양' });
          }
        }
        const correct = `${labels[idxs[0]]}, ${labels[idxs[1]]}`;
        const allPairs = [];
        for (let i = 0; i < 5; i++) {
          for (let j = i + 1; j < 5; j++) {
            const p = `${labels[i]}, ${labels[j]}`;
            if (p !== correct) allPairs.push(p);
          }
        }
        const wrongs = R.sample(allPairs, 5);
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `다음 중에서 직육면체의 면이 될 수 있는 도형을 모두 고른 것을 찾으세요.`,
          figure: {
            tool: 'drawSolidChoicesE192H',
            input: {
              mode: 'faces2d',
              items
            }
          },
          choices,
          answer,
          solution: `직육면체의 면은 직사각형(또는 정사각형)이므로 직육면체의 면이 될 수 있는 도형은 ${correct}이다.`
        };
      }
    }
  });

  // 묶음 21 (번호 36, 37) - 2단계: 정육면체의 면, 모서리, 꼭짓점의 수
  T.push({
    id: 'w53620',
    name: '정육면체의 면, 모서리, 꼭짓점의 수 구하기',
    pages: [36, 37],
    level: 2,
    gen(R) {
      const color = R.pick(COLORS);
      const shapeName = R.pick(['정육면체', '직육면체']);
      const mode = R.int(0, 3);
      if (mode === 0) {
        const correct = '㉠ 6, ㉡ 12, ㉢ 8';
        const wrongs = [
          '㉠ 6, ㉡ 8, ㉢ 12',
          '㉠ 4, ㉡ 12, ㉢ 8',
          '㉠ 8, ㉡ 12, ㉢ 6',
          '㉠ 6, ㉡ 10, ㉢ 8',
          '㉠ 5, ㉡ 10, ㉢ 6'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `그림의 ${shapeName}를 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) ${shapeName}의 면은 ㉠개입니다.\n(2) ${shapeName}의 모서리는 ㉡개입니다.\n(3) ${shapeName}의 꼭짓점은 ㉢개입니다.`,
          figure: {
            tool: 'drawCuboidE192H',
            input: {
              mode: 'single',
              w: 95,
              d: 55,
              h: 95,
              color
            }
          },
          choices,
          answer,
          solution: `${shapeName}의 면은 $6$개, 모서리는 $12$개, 꼭짓점은 $8$개이다.`
        };
      } else {
        const targets = [
          { name: '면', ans: 6 },
          { name: '모서리', ans: 12 },
          { name: '꼭짓점', ans: 8 }
        ];
        const t = targets[mode - 1];
        return {
          question: `그림의 ${shapeName}를 보고 ${t.name}의 수는 몇 개인지 구하세요.`,
          figure: {
            tool: 'drawCuboidE192H',
            input: {
              mode: 'single',
              w: 95,
              d: 55,
              h: 95,
              color
            }
          },
          answer: t.ans,
          solution: `${shapeName}의 면은 $6$개, 모서리는 $12$개, 꼭짓점은 $8$개이므로 ${t.name}의 수는 $${t.ans}$개이다.`
        };
      }
    }
  });

  // 묶음 22 (번호 38, 39) - 3단계: 도형이 직육면체가 아닌 이유
  T.push({
    id: 'w53621',
    name: '직육면체가 아닌 이유 설명하기',
    pages: [38, 39],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const isTrapPrism = R.int(0, 1) === 0;
      const askNumbers = R.int(0, 1) === 0;
      if (isTrapPrism) {
        if (askNumbers) {
          const lines = [
            '직육면체는 [㉠]개의 직사각형으로 둘러싸인',
            '도형인데 주어진 도형은 [㉡]개의 사다리꼴과',
            '4개의 직사각형으로 둘러싸여 있습니다.'
          ];
          const correct = '㉠ 6, ㉡ 2';
          const wrongs = ['㉠ 6, ㉡ 4', '㉠ 4, ㉡ 2', '㉠ 8, ㉡ 2', '㉠ 6, ㉡ 3', '㉠ 12, ㉡ 2'];
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `다음 도형이 직육면체가 아닌 이유를 설명한 글입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
            figure: {
              tool: 'drawSolidChoicesE192H',
              input: {
                mode: 'solidReason',
                type: 'trapPrism',
                color,
                lines
              }
            },
            choices,
            answer,
            solution: `직육면체는 $6$개의 직사각형으로 둘러싸인 도형이지만, 주어진 도형은 $2$개의 사다리꼴과 $4$개의 직사각형으로 둘러싸여 있으므로 직육면체가 아니다.`
          };
        } else {
          const lines = [
            '직육면체는 6개의 [㉠]으로 둘러싸인',
            '도형인데 주어진 도형은 2개의 [㉡]과',
            '4개의 직사각형으로 둘러싸여 있습니다.'
          ];
          const correct = '㉠ 직사각형, ㉡ 사다리꼴';
          const wrongs = [
            '㉠ 사다리꼴, ㉡ 직사각형',
            '㉠ 직사각형, ㉡ 삼각형',
            '㉠ 정육각형, ㉡ 사다리꼴',
            '㉠ 삼각형, ㉡ 평행사변형'
          ];
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `다음 도형이 직육면체가 아닌 이유를 설명한 글입니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.`,
            figure: {
              tool: 'drawSolidChoicesE192H',
              input: {
                mode: 'solidReason',
                type: 'trapPrism',
                color,
                lines
              }
            },
            choices,
            answer,
            solution: `직육면체는 $6$개의 직사각형으로 둘러싸여 있으나 주어진 도형은 $2$개의 사다리꼴과 $4$개의 직사각형으로 둘러싸여 있다.`
          };
        }
      } else {
        if (askNumbers) {
          const lines = [
            '직육면체는 [㉠]개의 직사각형으로 이루어져',
            '있으나 주어진 도형은 4개의 사다리꼴과',
            '[㉡]개의 직사각형으로 이루어져 있습니다.'
          ];
          const correct = '㉠ 6, ㉡ 2';
          const wrongs = ['㉠ 6, ㉡ 4', '㉠ 4, ㉡ 2', '㉠ 8, ㉡ 2', '㉠ 6, ㉡ 3', '㉠ 12, ㉡ 4'];
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `다음 도형이 직육면체가 아닌 이유를 설명한 글입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
            figure: {
              tool: 'drawSolidChoicesE192H',
              input: {
                mode: 'solidReason',
                type: 'frustum',
                color,
                lines
              }
            },
            choices,
            answer,
            solution: `직육면체는 $6$개의 직사각형으로 이루어져 있으나 주어진 도형은 $4$개의 사다리꼴과 $2$개의 직사각형으로 이루어져 있다.`
          };
        } else {
          const lines = [
            '이유 : 직육면체는 6개의 [㉠]으로 이루어져',
            '있으나 주어진 도형은 4개의 사다리꼴과',
            '[㉡]개의 직사각형으로 이루어져 있습니다.'
          ];
          const correct = '㉠ 직사각형, ㉡ 2';
          const wrongs = [
            '㉠ 사다리꼴, ㉡ 2',
            '㉠ 직사각형, ㉡ 4',
            '㉠ 삼각형, ㉡ 2',
            '㉠ 직사각형, ㉡ 6'
          ];
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `다음 도형이 직육면체가 아닌 이유를 설명한 글입니다. ㉠, ㉡에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`,
            figure: {
              tool: 'drawSolidChoicesE192H',
              input: {
                mode: 'solidReason',
                type: 'frustum',
                color,
                lines
              }
            },
            choices,
            answer,
            solution: `직육면체는 $6$개의 직사각형으로 이루어져 있으나 주어진 도형은 $4$개의 사다리꼴과 $2$개의 직사각형으로 이루어져 있다.`
          };
        }
      }
    }
  });

  // 묶음 23 (번호 40, 41) - 2단계: 정육면체의 모든 모서리의 길이의 합
  T.push({
    id: 'w53622',
    name: '정육면체의 모든 모서리의 길이의 합 구하기',
    pages: [40, 41],
    level: 2,
    gen(R) {
      const edge = R.int(2, 18);
      const ans = edge * 12;
      const color = R.pick(COLORS);
      const posKey = R.pick(['right', 'topBack', 'front', 'height']);
      const dims = {};
      dims[posKey] = `${edge} cm`;
      return {
        question: `다음 정육면체의 모든 모서리의 길이의 합은 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawCuboidE192H',
          input: {
            mode: 'single',
            w: 95,
            d: 55,
            h: 95,
            color,
            dims
          }
        },
        answer: ans,
        solution: `정육면체는 길이가 같은 모서리가 $12$개이므로 모든 모서리의 길이의 합은 $${edge} \\times 12 = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 25 (번호 44, 45) - 4단계: 직육면체의 색칠한 면과 수직인 면을 잘못 색칠한 것 찾기
  T.push({
    id: 'w53623',
    name: '색칠한 면과 수직인 면을 잘못 색칠한 것 찾기',
    pages: [44, 45],
    level: 4,
    gen(R) {
      const f = R.pick(FACES);
      const color = R.pick(COLORS);
      const twoPerp = R.sample(f.perp, 2);
      const wrongFace = f.opp;
      const rawFaces = [twoPerp[0], twoPerp[1], wrongFace];
      const order = R.shuffle([0, 1, 2]);
      const gaLabels = ['가', '나', '다'];
      const items = order.map((idx, i) => ({
        label: gaLabels[i],
        shade: rawFaces[idx]
      }));
      const wrongPos = order.indexOf(2);
      const correctGa = gaLabels[wrongPos];
      const { choices, answer } = H.choices(R, correctGa, ['가', '나', '다', '가, 나', '나, 다']);
      return {
        question: `직육면체에서 색칠한 면과 수직인 면을 잘못 색칠한 것을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawCuboidE192H',
          input: {
            mode: 'perpCompare',
            w: 110,
            d: 60,
            h: 70,
            color,
            topShade: f.key,
            items
          }
        },
        choices,
        answer,
        solution: `${correctGa}에 색칠한 면은 주어진 면과 마주 보는 면이므로 평행한 면이다. 따라서 수직인 면을 잘못 색칠한 것이다.`
      };
    }
  });

  // 묶음 26 (번호 46) - 3단계: 직육면체에서 색칠한 면과 평행한 면의 네 변의 길이의 합
  T.push({
    id: 'w53624',
    name: '색칠한 면과 평행한 면의 네 변의 길이의 합 구하기',
    pages: [46],
    level: 3,
    gen(R) {
      const [w, d, h] = R.sample([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 3);
      const f = R.pick(FACES);
      const color = R.pick(COLORS);
      let s1, s2;
      if (f.key === 'top' || f.key === 'bottom') {
        s1 = w; s2 = d;
      } else if (f.key === 'front' || f.key === 'back') {
        s1 = w; s2 = h;
      } else {
        s1 = d; s2 = h;
      }
      const ans = (s1 + s2) * 2;
      return {
        question: `다음 직육면체에서 색칠한 면과 평행한 면의 네 변의 길이의 합은 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawCuboidE192H',
          input: {
            mode: 'single',
            w: 120,
            d: 65,
            h: 80,
            color,
            shadedFaces: [f.key],
            dims: {
              front: `${w} cm`,
              topBack: `${d} cm`,
              leftHeight: `${h} cm`
            }
          }
        },
        answer: ans,
        solution: `색칠한 면과 평행한 면은 모양과 크기가 같으므로 가로와 세로가 각각 $${s1}\\text{ cm}$, $${s2}\\text{ cm}$인 직사각형이다. 따라서 네 변의 길이의 합은 $(${s1} + ${s2}) \\times 2 = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 27 (번호 47, 48, 49, 50) - 3단계: 직육면체의 겨냥도를 바르게 그린 것 고르기
  T.push({
    id: 'w53625',
    name: '직육면체의 겨냥도를 바르게 그린 것 고르기',
    pages: [47, 48, 49, 50],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const [w, d, h] = R.sample([4, 5, 6, 7], 3);
      const useGaNaDa = R.int(0, 2) === 0;
      if (!useGaNaDa) {
        const wrongConfigs = [
          { allSolid: true },
          { allDashed: true },
          { hideHidden: true },
          { edgeStyles: { '1-5': 'dashed', '0-4': 'solid' } },
          { edgeStyles: { '2-6': 'dashed', '0-3': 'solid' } },
          { edgeStyles: { '5-6': 'dashed', '3-7': 'solid' } }
        ];
        const pickedWrongs = R.sample(wrongConfigs, 4);
        const ansIdx = R.int(0, 4);
        const labels = ['①', '②', '③', '④', '⑤'];
        const items = [];
        let wi = 0;
        for (let i = 0; i < 5; i++) {
          if (i === ansIdx) {
            items.push({ label: labels[i], w, d, h, color });
          } else {
            items.push({ label: labels[i], w, d, h, color, ...pickedWrongs[wi++] });
          }
        }
        return {
          question: `직육면체의 겨냥도를 바르게 그린 것은 어느 것인지 고르세요.`,
          figure: {
            tool: 'drawCuboidE194H',
            input: {
              cols: 3,
              items
            }
          },
          choices: labels,
          answer: ansIdx + 1,
          solution: `직육면체의 겨냥도는 보이는 모서리를 실선으로, 보이지 않는 모서리($3$개)를 점선으로 나타내므로 바르게 그린 것은 ${labels[ansIdx]}이다.`
        };
      } else {
        const wrongConfigs = [
          { hideHidden: true },
          { allDashed: true },
          { allSolid: true },
          { edgeStyles: { '1-5': 'dashed', '0-4': 'solid' } }
        ];
        const pickedWrongs = R.sample(wrongConfigs, 2);
        const ansIdx = R.int(0, 2);
        const gaLabels = ['가', '나', '다'];
        const items = [];
        let wi = 0;
        for (let i = 0; i < 3; i++) {
          if (i === ansIdx) {
            items.push({ label: gaLabels[i], w, d, h, color });
          } else {
            items.push({ label: gaLabels[i], w, d, h, color, ...pickedWrongs[wi++] });
          }
        }
        const correctGa = gaLabels[ansIdx];
        const { choices, answer } = H.choices(R, correctGa, ['가', '나', '다', '가, 나', '나, 다']);
        return {
          question: `직육면체의 겨냥도를 바르게 그린 것을 찾아 기호를 고르세요.`,
          figure: {
            tool: 'drawCuboidE194H',
            input: {
              cols: 3,
              items
            }
          },
          choices,
          answer,
          solution: `보이는 모서리는 실선으로, 보이지 않는 모서리는 점선으로 바르게 그린 겨냥도는 ${correctGa}이다.`
        };
      }
    }
  });

  return {
    unit: 'w536',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w536',e)}}
