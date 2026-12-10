// ---- w607
if(!CALLS['w607']){CALLS['w607']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 4단계: 몫이 가장 큰 나눗셈 고르기
  T.push({
    id: 'w60701',
    name: '몫이 가장 큰 나눗셈 고르기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const mode = R.pick([1, 2]);
      const items = [];
      const usedQ = new Set();
      while (items.length < 5) {
        let d, qInt;
        if (mode === 1) {
          d = R.int(4, 9);
          qInt = R.int(401, 989);
        } else {
          d = R.int(3, 9);
          qInt = R.int(31, 149);
        }
        if (qInt % 10 === 0 || usedQ.has(qInt)) continue;
        const prod = d * qInt;
        if (prod % 10 === 0) continue;
        usedQ.add(qInt);
        const aStr = (prod / 100).toFixed(2).replace(/0$/, '');
        const qVal = qInt / 100;
        items.push({ expr: `$${aStr} \\div ${d}$`, qVal, qStr: (qInt / 100).toString(), raw: `${aStr} \\div ${d}` });
      }
      items.sort((x, y) => y.qVal - x.qVal);
      const correct = items[0].expr;
      const wrongs = items.slice(1).map(x => x.expr);
      const ch = H.choices(R, correct, wrongs);
      const solList = items.map(x => `$${x.raw} = ${x.qStr}$`).join(', ');
      return {
        question: '다음 중 나눗셈의 몫이 가장 큰 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${solList}이므로 몫이 가장 큰 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4, 5, 6) - 4단계: (소수 한 자리 수)÷(자연수) 문장제 (몫이 소수 두 자리 수, 가운뎃자리 0)
  T.push({
    id: 'w60702',
    name: '단위량 구하기 문장제 (소수÷자연수)',
    pages: [3, 4, 5, 6],
    level: 4,
    gen(R) {
      const sceneType = R.pick(['car1', 'ice', 'car2']);
      const qTens = R.int(11, 24);
      const dPairs = [
        [2, 5], [4, 5], [6, 5], [8, 5], [12, 5], [14, 5], [16, 5], [18, 5], [22, 5], [24, 5], [26, 5], [28, 5], [32, 5], [34, 5], [36, 5],
        [5, 2], [5, 4], [5, 6], [5, 8], [15, 2], [15, 4], [15, 6], [15, 8], [25, 2], [25, 4], [25, 6], [25, 8], [35, 2], [35, 4]
      ];
      const [d, remHund] = R.pick(dPairs);
      const qInt = qTens * 100 + remHund; // 예: 1305 -> 13.05
      const totalTenth = Math.round((qInt * d) / 10); // 소수 첫째 자리까지
      const totalStr = (totalTenth / 10).toFixed(1);
      const ans = qInt / 100;

      if (sceneType === 'car1') {
        const color = R.pick(['빨강', '파랑', '초록', '노랑', '주황']);
        return {
          question: `어느 자동차 회사에서 새로 개발한 친환경 자동차의 성능을 검사해 보니 휘발유 $${d}\\text{ L}$로 $${totalStr}\\text{ km}$를 간다고 합니다. 이 자동차가 휘발유 $1\\text{ L}$로 갈 수 있는 거리는 몇 $\\text{km}$인지 구하세요.`,
          figure: { tool: 'drawDecDivSceneE202H', input: { mode: 'car', color } },
          answer: ans,
          solution: `(휘발유 $1\\text{ L}$로 갈 수 있는 거리) $= ${totalStr} \\div ${d} = ${ans}(\\text{km})$이다.`
        };
      } else if (sceneType === 'ice') {
        const item = R.pick(['아이스크림', '치즈', '요구르트', '버터']);
        return {
          question: `어느 유제품 공장에서 새롭게 만든 ${item}${H.josa(item, '은는')} 우유 $${d}\\text{ L}$로 $${totalStr}\\text{ kg}$을 만들 수 있습니다. 우유 $1\\text{ L}$로 이 ${item}${H.josa(item, '을를')} 몇 $\\text{kg}$ 만들 수 있는지 구하세요.`,
          answer: ans,
          solution: `(우유 $1\\text{ L}$로 만들 수 있는 ${item}의양) $= ${totalStr} \\div ${d} = ${ans}(\\text{kg})$이다.`
        };
      } else {
        return {
          question: `$${totalStr}\\text{ km}$를 달리는 데 휘발유 $${d}\\text{ L}$가 필요한 자동차가 있습니다. 이 자동차가 휘발유 $1\\text{ L}$로 갈 수 있는 거리는 몇 $\\text{km}$인지 구하세요.`,
          answer: ans,
          solution: `(휘발유 $1\\text{ L}$로 갈 수 있는 거리) $= ${totalStr} \\div ${d} = ${ans}(\\text{km})$이다.`
        };
      }
    }
  });

  // 묶음 3 (번호 7, 8) - 4단계: 부등식을 만족하는 □ 안의 한 자리 자연수 개수
  T.push({
    id: 'w60703',
    name: '부등식을 만족하는 □ 안의 자연수 개수',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const qUnit = R.int(2, 9);
      const qHund = R.int(2, 8);
      const dPairs = [
        [4, 5], [6, 5], [8, 5], [12, 5], [14, 5], [16, 5], [18, 5], [22, 5], [24, 5],
        [5, 2], [5, 4], [5, 6], [5, 8], [15, 2], [15, 4], [15, 6], [15, 8]
      ];
      let d, h;
      while (true) {
        [d, h] = R.pick(dPairs);
        if (h >= 2 && h <= 8) break;
      }
      const qInt = qUnit * 100 + h; // 예: 305 -> 3.05
      const aTenth = (qInt * d) / 10;
      const aStr = (aTenth / 10).toFixed(1);
      const qStr = (qInt / 100).toFixed(2);
      const ans = 9 - h;
      const validNums = [];
      for (let i = h + 1; i <= 9; i++) validNums.push(i);

      return {
        question: '$1$부터 $9$까지의 자연수 중에서 □ 안에 들어갈 수 있는 수는 모두 몇 개인지 구하세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [`${aStr} ÷ ${d} < ${qUnit}.0[□]`]
          }
        },
        answer: ans,
        solution: `$${aStr} \\div ${d} = ${qStr}$이므로 $${qStr} < ${qUnit}.0\\text{□}$에서 □ 안에 들어갈 수 있는 자연수는 $${validNums.join(', ')}$로 모두 $${ans}$개이다.`
      };
    }
  });

  // 묶음 4 (번호 9, 10) - 3단계: 수직선을 보고 몫을 어림셈으로 구하기
  T.push({
    id: 'w60704',
    name: '수직선을 보고 나눗셈의 몫 어림하기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const d = R.int(3, 9);
      const q = R.int(5, 19);
      const near = d * q;
      const offset = R.pick([-24, -22, -19, -17, -14, -12, 12, 14, 17, 19, 22, 24]);
      const aInt = near * 100 + offset;
      const aStr = (aInt / 100).toFixed(2);

      // 수직선 ticks (near - 1, near, near + 1 사이를 10칸씩 분할 -> 총 21개 tick, near는 index 10)
      const ticks = new Array(21).fill(null);
      ticks[0] = String(near - 1);
      ticks[10] = String(near);
      ticks[20] = String(near + 1);
      const arrowIdx = offset < 0 ? 8 : 12;

      const correct = `$㉠\\quad ${near},\\quad ㉡\\quad ${d},\\quad ㉢\\quad ${q}$`;
      const wrongs = [
        `$㉠\\quad ${near - 1},\\quad ㉡\\quad ${d},\\quad ㉢\\quad ${q}$`,
        `$㉠\\quad ${near + 1},\\quad ㉡\\quad ${d},\\quad ㉢\\quad ${q}$`,
        `$㉠\\quad ${near},\\quad ㉡\\quad ${d},\\quad ㉢\\quad ${q + 1}$`,
        `$㉠\\quad ${near},\\quad ㉡\\quad ${d},\\quad ㉢\\quad ${q - 1}$`,
        `$㉠\\quad ${near},\\quad ㉡\\quad ${q},\\quad ㉢\\quad ${d}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `다음 그림을 보고 $${aStr} \\div ${d}$의 몫을 어림셈으로 구할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요. (단, ㉠은 자연수로 나타냅니다.)`,
        figure: {
          tool: 'drawNumberLineE111H',
          input: {
            ticks,
            arrows: [{ idx: arrowIdx, label: aStr }],
            footer: '[㉠] ÷ [㉡] = [㉢]'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}$은 $${near}$에 가까우므로 $${near} \\div ${d} = ${q}$${H.josa(String(q), '으로')} 어림할 수 있다.`
      };
    }
  });

  // 묶음 5 (번호 11, 12) - 3단계: 곱셈을 이용하여 나눗셈의 몫 어림하기
  T.push({
    id: 'w60705',
    name: '곱셈을 이용하여 나눗셈의 몫 어림하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const d = R.int(3, 9);
      const q = R.int(2, 9);
      const p1 = d * q;
      const p2 = d * (q + 1);
      const pickUpper = R.pick([true, false]);
      let aTenth;
      if (pickUpper) {
        aTenth = p2 * 10 - R.int(2, Math.min(12, Math.floor(d * 10 / 2) - 2));
      } else {
        aTenth = p1 * 10 + R.int(2, Math.min(12, Math.floor(d * 10 / 2) - 2));
      }
      const aStr = (aTenth / 10).toFixed(1);
      const ans = pickUpper ? q + 1 : q;
      const closerProd = pickUpper ? p2 : p1;

      return {
        question: `곱셈을 이용하여 $${aStr} \\div ${d}$을 어림한 값을 찾아 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecDivBoxE199H',
          input: {
            mode: 'box',
            lines: [`${d} × ${q} = ${p1}`, `${d} × ${q + 1} = ${p2}`],
            box2: { cols: 1, lines: [`${aStr} ÷ ${d}의 몫은 (${q}, ${q + 1}) 중에서`, `[□]에 더 가깝습니다.`] }
          }
        },
        answer: ans,
        solution: `$${aStr}$은 $${p1}$과 $${p2}$ 중에서 $${closerProd}$에 더 가까우므로 $${aStr} \\div ${d}$의 몫은 $${ans}$에 더 가깝다.`
      };
    }
  });

  // 묶음 6 (번호 13, 14) - 2단계: 어림셈하여 몫의 소수점 위치 찾기
  T.push({
    id: 'w60706',
    name: '어림셈을 이용하여 몫의 소수점 찍기',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const pairs = [
        [4, 25], [4, 75], [5, 12], [5, 14], [5, 16], [5, 18], [5, 24], [5, 26], [5, 28], [5, 32],
        [6, 15], [6, 25], [6, 35], [6, 45], [8, 15], [8, 25], [8, 35], [8, 45], [8, 75]
      ];
      const [d, decPart] = R.pick(pairs);
      const qUnit = R.int(3, 9);
      const qInt = qUnit * 100 + decPart; // 3 digits, e.g. 835
      const aTenth = (qInt * d) / 10;
      const aStr = (aTenth / 10).toFixed(1);
      const digits = String(qInt).split('');
      const ans = qInt / 100;

      return {
        question: '어림셈을 이용하여 몫의 소수점 위치를 찾아 소수점을 찍은 소수를 쓰세요.',
        figure: {
          tool: 'drawDecDivEstE205H',
          input: {
            mode: 'dotBox',
            lhs: `${aStr} ÷ ${d}`,
            digits
          }
        },
        answer: ans,
        solution: `$${aStr} \\div ${d}$를 어림하면 약 $${Math.round(aTenth / 10)} \\div ${d}$이므로 몫은 $${qUnit}$보다 조금 큰 수이다. 따라서 소수점을 찍은 소수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 7 (번호 15, 16) - 3단계: 나누는 수가 같은 소수 나눗셈의 몫 크기 비교
  T.push({
    id: 'w60707',
    name: '몫이 큰 것부터 차례로 기호 고르기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const d = R.int(11, 25);
      const qs = R.sample([151, 184, 213, 245, 268, 312, 354, 387, 421, 463, 512, 548, 615, 672, 712, 768], 4);
      const labels = ['가', '나', '다', '라'];
      const items = qs.map((qInt, idx) => {
        const prod = qInt * d;
        const aStr = (prod / 100).toFixed(2).replace(/\.?0+$/, '');
        return { label: labels[idx], aVal: prod / 100, aStr, text: `${labels[idx]}. ${aStr} ÷ ${d}` };
      });
      const sorted = items.slice().sort((x, y) => y.aVal - x.aVal);
      const correctOrder = sorted.map(x => x.label);
      const correct = correctOrder.join(', ');

      const wrongOrders = [
        [correctOrder[0], correctOrder[1], correctOrder[3], correctOrder[2]],
        [correctOrder[0], correctOrder[2], correctOrder[1], correctOrder[3]],
        [correctOrder[1], correctOrder[0], correctOrder[2], correctOrder[3]],
        [correctOrder[3], correctOrder[2], correctOrder[1], correctOrder[0]],
        [correctOrder[2], correctOrder[1], correctOrder[0], correctOrder[3]]
      ].map(arr => arr.join(', '));

      const ch = H.choices(R, correct, wrongOrders);

      return {
        question: '몫이 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            cols: 2,
            align: 'left',
            lines: items.map(x => x.text)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나누는 수가 $${d}$${H.josa(String(d), '으로')} 모두 같으므로 나누어지는 수가 클수록 몫이 크다. 나누어지는 수를 비교하면 $${sorted.map(x => x.aStr).join(' > ')}$이므로 몫이 큰 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (번호 17, 18) - 4단계: 실제 무게에 가장 가깝게 어림한 사람 찾기
  T.push({
    id: 'w60708',
    name: '실제 값에 가장 가깝게 어림한 사람 찾기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const names = R.sample(['예지', '찬미', '성진', '준서', '소희', '혜지', '민재', '정화', '도윤', '서연'], 4);
      const item = R.pick(['사과', '책', '배', '귤', '감자', '고구마']);
      const d = R.int(4, 8);
      const qNear = R.int(3, 9);
      const pickBelow = R.pick([true, false]);
      const aTenth = pickBelow
        ? d * qNear * 10 - R.int(2, Math.floor(d * 3))
        : d * qNear * 10 + R.int(2, Math.floor(d * 3));
      const aStr = (aTenth / 10).toFixed(1);
      const altQ = pickBelow ? qNear - 1 : qNear + 1;

      const vals = [
        `약 ${qNear} kg`,
        `약 ${altQ} kg`,
        `약 ${(qNear / 10).toFixed(1)} kg`,
        `약 ${(altQ / 10).toFixed(1)} kg`
      ];

      const idxOrder = R.shuffle([0, 1, 2, 3]);
      const headers = idxOrder.map(i => names[i]);
      const row = idxOrder.map(i => vals[i]);
      const correctName = names[0];
      const otherNames = [names[1], names[2], names[3], R.pick(['하은', '지호', '민준', '수아'])];
      const ch = H.choices(R, correctName, otherNames);

      return {
        question: `무게가 같은 ${item} $${d}$상자의 무게를 재었더니 $${aStr}\\text{ kg}$이었습니다. ${item} 한 상자의 실제 무게에 가장 가깝게 어림한 사람은 누구인지 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'table',
            headers,
            rows: [row],
            headerColor: R.pick(['노랑', '초록', '파랑', '분홍'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}$은 $${d * qNear}$에 가까우므로 $${aStr} \\div ${d}$는 $${d * qNear} \\div ${d} = ${qNear}$에 가깝다. 따라서 가장 가깝게 어림한 사람은 약 $${qNear}\\text{ kg}$이라고 한 ${correctName}이다.`
      };
    }
  });

  // 묶음 9 (번호 19, 20) - 4단계: 어림셈을 이용하여 자른 띠 한 개의 길이 비교하기
  T.push({
    id: 'w60709',
    name: '어림셈을 이용하여 조건에 맞는 친구 고르기',
    pages: [19, 20],
    level: 4,
    gen(R) {
      const names = R.sample(['전웅', '민정', '민철', '소민', '지훈', '수빈', '현우', '유진', '태민', '다은'], 5);
      const n1 = names[0], n2 = names[1];
      const targetLen = R.int(1, 4);
      const isLonger = R.pick([true, false]);
      const d1 = R.int(3, 8);
      let d2 = R.int(3, 8);
      while (d2 === d1) d2 = R.int(3, 8);

      // n1은 targetLen보다 조금 길게, n2는 targetLen보다 조금 짧게
      const len1Int = d1 * targetLen * 100 + R.int(2, 9) * 10 + R.int(1, 9);
      const len2Int = d2 * targetLen * 100 - R.int(2, 8) * 10 - R.int(1, 9);
      const len1Str = (len1Int / 100).toFixed(2).replace(/0$/, '');
      const len2Str = (len2Int / 100).toFixed(2).replace(/0$/, '');

      const swap = R.pick([true, false]);
      const line1 = `${swap ? n2 : n1}: 띠 ${swap ? len2Str : len1Str} m를 ${swap ? d2 : d1}개로 똑같이 나누어 잘랐어.`;
      const line2 = `${swap ? n1 : n2}: 띠 ${swap ? len1Str : len2Str} m를 ${swap ? d1 : d2}개로 똑같이 나누어 잘랐어.`;

      const correct = isLonger ? n1 : n2;
      const wrongs = names.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      const condWord = isLonger ? '긴' : '짧은';

      return {
        question: `어림셈을 이용하여 자른 띠 한 개의 길이가 $${targetLen}\\text{ m}$보다 ${condWord} 것을 말한 친구의 이름을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [line1, line2]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${n1}이가 자른 띠 한 개의 길이는 $${len1Str} \\div ${d1}$에서 $${len1Str} > ${d1 * targetLen}$이므로 $${targetLen}\\text{ m}$보다 길고, ${n2}이가 자른 띠 한 개의 길이는 $${len2Str} \\div ${d2}$에서 $${len2Str} < ${d2 * targetLen}$이므로 $${targetLen}\\text{ m}$보다 짧다. 따라서 $${targetLen}\\text{ m}$보다 ${condWord} 것을 말한 친구는 ${correct}이다.`
      };
    }
  });

  // 묶음 10 (번호 21, 22) - 4단계: 어림을 이용하여 몫이 자연수보다 큰 나눗셈 고르기
  T.push({
    id: 'w60710',
    name: '어림을 이용하여 몫이 기준보다 큰 나눗셈 고르기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const k = R.int(3, 9);
      const ds = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 5);
      const dCorrect = ds[0];
      const aCorrectTenth = dCorrect * k * 10 + R.int(2, 9);
      const aCorrectStr = (aCorrectTenth / 10).toFixed(1);
      const correct = `$${aCorrectStr} \\div ${dCorrect}$`;

      const usedQ = new Set([(aCorrectTenth / dCorrect).toFixed(6)]);
      const mkWrong = d => {
        let aTenth, tries = 0;
        do { aTenth = d * k * 10 - R.int(1, 8); tries++; } while (usedQ.has((aTenth / d).toFixed(6)) && tries < 40);
        usedQ.add((aTenth / d).toFixed(6));
        return `$${(aTenth / 10).toFixed(1)} \\div ${d}$`;
      };
      const wrongs = ds.slice(1).map(mkWrong);
      // 추가 오답 후보 1개
      const dExtra = R.int(3, 8);
      wrongs.push(mkWrong(dExtra));

      const ch = H.choices(R, correct, wrongs);

      return {
        question: `어림을 이용하여 몫이 $${k}$보다 큰 나눗셈을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dCorrect} \\times ${k} = ${dCorrect * k}$이고 $${aCorrectStr} > ${dCorrect * k}$이므로 ${correct}의 몫은 $${k}$보다 크다.`
      };
    }
  });

  // 묶음 11 (번호 23, 24, 25, 26) - 3단계: (소수 한 자리 수)÷(자연수) 두 가지 방법으로 계산하기
  T.push({
    id: 'w60711',
    name: '소수 나눗셈을 분수와 세로셈 두 가지 방법으로 계산하기',
    pages: [23, 24, 25, 26],
    level: 3,
    gen(R) {
      const d = R.int(3, 9);
      const qUnit = R.int(1, 8);
      let qTenth = R.int(2, 9);
      while ((qUnit * 10 + qTenth) % d === 0) {
        qTenth = R.int(1, 9);
      }
      const qInt = qUnit * 10 + qTenth; // 2자리
      const num = qInt * d; // 3자리 자연수 (예: 272)
      if (num < 100) {
        // 보장하기 위해 보정
      }
      const aStr = (num / 10).toFixed(1);
      const qStr = (qInt / 10).toFixed(1);
      const prod1 = d * qUnit;
      const rem1 = Math.floor(num / 10) - prod1;
      const bringDown = rem1 * 10 + (num % 10);

      // ㉠=num, ㉡=qInt, ㉢=qStr, ㉣=qUnit, ㉤=qTenth, ㉥=bringDown
      const correct = `$㉢\\quad ${qStr},\\quad ㉥\\quad ${bringDown}$`;
      const wrongs = [
        `$㉢\\quad ${qInt},\\quad ㉥\\quad ${bringDown}$`,
        `$㉢\\quad ${qStr},\\quad ㉥\\quad ${prod1}$`,
        `$㉢\\quad ${(qInt / 100).toFixed(2)},\\quad ㉥\\quad ${bringDown}$`,
        `$㉢\\quad ${qStr},\\quad ㉥\\quad ${rem1}$`,
        `$㉢\\quad ${qUnit}.${qTenth + 1},\\quad ㉥\\quad ${bringDown}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${aStr} \\div ${d}$을 두 가지 방법으로 계산한 과정입니다. ㉢, ㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'twoMethodsVert',
            a: aStr,
            d,
            num,
            den: 10,
            m2: {
              dividend: aStr,
              qBlanks: ['㉣', '㉤'],
              rows: [
                { text: String(prod1), colEnd: 1, line: true },
                { text: String(bringDown), colEnd: 2 },
                { box: '㉥', colEnd: 2, line: true },
                { text: '0', colEnd: 2 }
              ]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `[방법 1]에서 $\\frac{${num}}{10} \\div ${d} = \\frac{${num} \\div ${d}}{10} = \\frac{${qInt}}{10} = ${qStr}$이므로 ㉢은 $${qStr}$이고, [방법 2]에서 $${d} \\times ${qTenth} = ${bringDown}$이므로 ㉥은 $${bringDown}$이다.`
      };
    }
  });

  // 묶음 12 (번호 27) - 3단계: 자연수의 나눗셈을 이용하여 소수의 나눗셈 계산하기
  T.push({
    id: 'w60712',
    name: '자연수의 나눗셈을 이용하여 소수의 나눗셈 계산하기',
    pages: [27],
    level: 3,
    gen(R) {
      const d = R.int(2, 9);
      const qInt = R.int(112, 329);
      if (qInt % 10 === 0) return this.gen(R);
      const aInt = qInt * d;
      const a1 = (aInt / 10).toFixed(1);
      const a2 = (aInt / 100).toFixed(2);
      const q1 = (qInt / 10).toFixed(1);
      const q2 = (qInt / 100).toFixed(2);

      const correct = `$㉠\\quad ${q1},\\quad ㉡\\quad ${q2}$`;
      const wrongs = [
        `$㉠\\quad ${q2},\\quad ㉡\\quad ${q1}$`,
        `$㉠\\quad ${qInt},\\quad ㉡\\quad ${q1}$`,
        `$㉠\\quad ${q1},\\quad ㉡\\quad ${(qInt / 1000).toFixed(3)}$`,
        `$㉠\\quad ${(qInt / 1000).toFixed(3)},\\quad ㉡\\quad ${q2}$`,
        `$㉠\\quad ${q2},\\quad ㉡\\quad ${(qInt / 1000).toFixed(3)}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '자연수의 나눗셈을 이용하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `${aInt} ÷ ${d} = ${qInt}`,
              `${a1} ÷ ${d} = [㉠]`,
              `${a2} ÷ ${d} = [㉡]`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나누어지는 수가 $\\frac{1}{10}$배, $\\frac{1}{100}$배가 되면 몫도 각각 $\\frac{1}{10}$배, $\\frac{1}{100}$배가 되므로 ㉠은 $${q1}$, ㉡은 $${q2}$이다.`
      };
    }
  });

  // 묶음 13 (번호 28) - 2단계: <보기>와 같이 주어진 식을 이용하여 몫 구하기
  T.push({
    id: 'w60713',
    name: '<보기>와 같이 자연수 나눗셈으로 소수 나눗셈 계산하기',
    pages: [28],
    level: 2,
    gen(R) {
      const exD = R.int(3, 8);
      const exQ = R.int(3, 9);
      const exA = exD * exQ;

      const d = R.int(3, 9);
      let qInt = R.int(23, 89);
      if (qInt % 10 === 0) qInt += 3;
      const aInt = d * qInt;
      const aDec = (aInt / 100).toFixed(2);
      const ans = qInt / 100;

      return {
        question: '<보기>와 같이 주어진 식을 이용하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecDivBoxE199H',
          input: {
            mode: 'exampleEq',
            exLine: `${exA} ÷ ${exD} = ${exQ}  →  ${(exA / 10).toFixed(1)} ÷ ${exD} = ${(exQ / 10).toFixed(1)}`,
            probLine: `${aInt} ÷ ${d} = ${qInt}  →  ${aDec} ÷ ${d} = [□]`
          }
        },
        answer: ans,
        solution: `$${aInt} \\div ${d} = ${qInt}$에서 나누어지는 수가 $\\frac{1}{100}$배가 되었으므로 몫도 $\\frac{1}{100}$배가 되어 $${ans}$이다.`
      };
    }
  });

  // 묶음 14 & 18 & 20 (번호 29, 30, 31, 38, 40) - 2단계: (소수 한 자리 수)÷(한 자리 자연수) 세로셈
  T.push({
    id: 'w60714',
    name: '(소수 한 자리 수)÷(한 자리 자연수) 세로셈',
    pages: [29, 30, 31, 38, 40],
    level: 2,
    gen(R) {
      const d = R.int(3, 9);
      let qTenth = R.int(12, 189);
      if (qTenth % 10 === 0) qTenth += R.int(1, 8);
      const aTenth = d * qTenth;
      if (aTenth % 10 === 0) return this.gen(R);
      const dividend = (aTenth / 10).toFixed(1);
      const ans = qTenth / 10;

      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d,
            dividend
          }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 15 (번호 32, 33) - 3단계: 색 테이프 등분하기
  T.push({
    id: 'w60715',
    name: '등분한 색 테이프의 한 도막 길이 구하기',
    pages: [32, 33],
    level: 3,
    gen(R) {
      const parts = R.int(4, 9);
      let qTenth = R.int(52, 168);
      if (qTenth % 10 === 0) qTenth += 3;
      const totalTenth = parts * qTenth;
      if (totalTenth % 10 === 0) return this.gen(R);
      const totalStr = (totalTenth / 10).toFixed(1);
      const ans = qTenth / 10;
      const color = R.pick(['보라', '노랑', '초록', '파랑', '주황', '분홍']);

      return {
        question: `$${totalStr}\\text{ cm}$짜리 색 테이프를 $${parts}$등분 했습니다. 한 도막의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawDecDivVisualE205H',
          input: {
            mode: 'shadedTape',
            parts,
            shadedIdx: 0,
            totalLabel: `${totalStr} cm`,
            color
          }
        },
        answer: ans,
        solution: `(한 도막의 길이) $= ${totalStr} \\div ${parts} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 16 (번호 34, 35) - 4단계: 자연수의 나눗셈을 이용하여 나누어지는 소수 구하기
  T.push({
    id: 'w60716',
    name: '자연수 나눗셈을 이용하여 나누어지는 소수 구하기',
    pages: [34, 35],
    level: 4,
    gen(R) {
      const d = R.int(2, 9);
      let qNat = R.int(112, 329);
      if (qNat % 10 === 0) qNat += 3;
      const aNat = d * qNat;
      const scale = R.pick([10, 100]);
      const qDec = scale === 10 ? (qNat / 10).toFixed(1) : (qNat / 100).toFixed(2);
      const ans = aNat / scale;

      return {
        question: `$${aNat} \\div ${d} = ${qNat}$${H.josa(String(qNat), '을를')} 이용하여 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [`[□] ÷ ${d} = ${qDec}`]
          }
        },
        answer: ans,
        solution: `나누는 수가 같고 몫이 $\\frac{1}{${scale}}$배가 되었으므로 나누어지는 수도 $${aNat}$의 $\\frac{1}{${scale}}$배인 $${ans}$이다.`
      };
    }
  });

  // 묶음 17 (번호 36, 37) - 4단계: mm 단위 나눗셈을 이용하여 cm 단위 나눗셈 구하기
  T.push({
    id: 'w60717',
    name: '단위 관계를 이용하여 색 테이프 한 도막의 길이 구하기',
    pages: [36, 37],
    level: 4,
    gen(R) {
      const d = R.int(4, 9);
      let qMm = R.int(102, 189);
      if (qMm % 10 === 0) qMm += 3;
      const totalMm = d * qMm;
      const totalCm = (totalMm / 10).toFixed(1);
      const ans = qMm / 10;

      return {
        question: `색 테이프 $${totalMm}\\text{ mm}$를 $${d}$등분하면 한 부분의 길이는 $${qMm}\\text{ mm}$입니다. 색 테이프 $${totalCm}\\text{ cm}$를 $${d}$등분하면 한 부분의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        answer: ans,
        solution: `$1\\text{ cm} = 10\\text{ mm}$이므로 $${totalCm}\\text{ cm} = ${totalMm}\\text{ mm}$이다. 한 도막의 길이는 $${qMm}\\text{ mm} = ${ans}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 19 (번호 39) - 2단계: (소수 한 자리 수)÷(두 자리 자연수) 세로셈
  T.push({
    id: 'w60718',
    name: '(소수 한 자리 수)÷(두 자리 자연수) 세로셈',
    pages: [39],
    level: 2,
    gen(R) {
      const d = R.int(12, 34);
      let qTenth = R.int(121, 389);
      if (qTenth % 10 === 0) qTenth += 4;
      const aTenth = d * qTenth;
      if (aTenth % 10 === 0) return this.gen(R);
      const dividend = (aTenth / 10).toFixed(1);
      const ans = qTenth / 10;

      return {
        question: '나눗셈을 하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d,
            dividend
          }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 21 & 22 (번호 41, 42) - 2단계: (소수 두 자리 수)÷(한 자리 자연수) (몫이 1보다 큰 소수 두 자리 수)
  T.push({
    id: 'w60719',
    name: '(소수 두 자리 수)÷(한 자리 자연수) 세로셈 (몫 > 1)',
    pages: [41, 42],
    level: 2,
    gen(R) {
      const d = R.int(3, 9);
      let qHund = R.int(112, 789);
      if (qHund % 10 === 0) qHund += 2;
      const aHund = d * qHund;
      if (aHund % 10 === 0) return this.gen(R);
      const dividend = (aHund / 100).toFixed(2);
      const ans = qHund / 100;

      return {
        question: '나눗셈을 하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d,
            dividend
          }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 23 (번호 43, 44) - 3단계: (소수 두 자리 수)÷(두 자리 자연수) 화살표 연산 흐름
  T.push({
    id: 'w60720',
    name: '(소수 두 자리 수)÷(두 자리 자연수) 빈칸 채우기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const d = R.int(12, 29);
      let qHund = R.int(123, 389);
      if (qHund % 10 === 0) qHund += 5;
      const aHund = d * qHund;
      if (aHund % 10 === 0) return this.gen(R);
      const start = (aHund / 100).toFixed(2);
      const ans = qHund / 100;
      const color = R.pick(['초록', '보라', '주황', '파랑']);

      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecDivFlowE199H',
          input: {
            mode: 'arcFlow',
            start,
            steps: [{ op: `÷ ${d}`, val: '□' }],
            color
          }
        },
        answer: ans,
        solution: `$${start} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 24 (번호 45, 46) - 3단계: (소수 한 자리 수)÷(한 자리 자연수) 생활 속 문장제
  T.push({
    id: 'w60721',
    name: '(소수 한 자리 수)÷(자연수) 문장제',
    pages: [45, 46],
    level: 3,
    gen(R) {
      const mode = R.pick(['drink', 'tile']);
      const d = R.int(3, 9);
      let qTenth = R.int(12, 198);
      if (qTenth % 10 === 0) qTenth += 3;
      const aTenth = d * qTenth;
      if (aTenth % 10 === 0) return this.gen(R);
      const aStr = (aTenth / 10).toFixed(1);
      const ans = qTenth / 10;

      if (mode === 'drink') {
        const drink = R.pick(['우유', '주스', '식혜', '보리차', '매실차']);
        return {
          question: `${drink} $${aStr}\\text{ L}$를 크기가 같은 병 $${d}$개에 똑같이 나누어 담으려고 합니다. 병 한 개에 ${drink}${H.josa(drink, '을를')} 몇 $\\text{L}$씩 담으면 되는지 구하세요.`,
          answer: ans,
          solution: `(병 한 개에 담는 ${drink}의 양) $= ${aStr} \\div ${d} = ${ans}(\\text{L})$이다.`
        };
      } else {
        const item = R.pick(['타일', '색종이', '도화지', '나무판']);
        return {
          question: `똑같은 ${item} $${d}$장의 넓이는 $${aStr}\\text{ cm}^2$입니다. ${item} 한 장의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
          answer: ans,
          solution: `(${item} 한 장의 넓이) $= ${aStr} \\div ${d} = ${ans}(\\text{cm}^2)$이다.`
        };
      }
    }
  });

  // 묶음 25 (번호 47, 48) - 3단계: 부등식을 만족하는 가장 큰 자연수 구하기
  T.push({
    id: 'w60722',
    name: '나눗셈의 몫보다 작은 가장 큰 자연수 구하기',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const d = R.int(3, 9);
      const qUnit = R.int(3, 12);
      const qDec = R.int(12, 94);
      if (qDec % 10 === 0) return this.gen(R);
      const qHund = qUnit * 100 + qDec;
      const aHund = d * qHund;
      if (aHund % 10 === 0) return this.gen(R);
      const aStr = (aHund / 100).toFixed(2);
      const qStr = (qHund / 100).toFixed(2);

      return {
        question: '□ 안에 들어갈 수 있는 자연수 중에서 가장 큰 수를 구하세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [`${aStr} ÷ ${d} > [□]`]
          }
        },
        answer: qUnit,
        solution: `$${aStr} \\div ${d} = ${qStr}$이므로 $${qStr} > \\text{□}$에서 □ 안에 들어갈 수 있는 가장 큰 자연수는 $${qUnit}$이다.`
      };
    }
  });

  // 묶음 26 (번호 49) - 4단계: 격자 직사각형의 한 칸 넓이를 두 가지 방법으로 구하기
  T.push({
    id: 'w60723',
    name: '직사각형 한 칸의 넓이를 두 가지 방법으로 구하기 (4단계)',
    pages: [49],
    level: 4,
    gen(R) {
      const gridSpec = R.pick([
        { rows: 2, cols: 3, d: 6 },
        { rows: 2, cols: 4, d: 8 },
        { rows: 3, cols: 3, d: 9 }
      ]);
      const d = gridSpec.d;
      let qHund = R.int(32, 96);
      if (qHund % 10 === 0) qHund += 4;
      const natA = d * qHund;
      if (natA % 10 === 0) return this.gen(R);
      const aStr = (natA / 100).toFixed(2);
      const qStr = (qHund / 100).toFixed(2);
      const color = R.pick(['파랑', '초록', '주황', '보라']);

      // ㉠=natA, ㉡=qHund, ㉢=qStr, ㉣=qHund, ㉤=qStr
      const correct = `$㉠\\quad ${natA},\\quad ㉡\\quad ${qHund},\\quad ㉢\\quad ${qStr}$`;
      const wrongs = [
        `$㉠\\quad ${natA},\\quad ㉡\\quad ${qStr},\\quad ㉢\\quad ${qHund}$`,
        `$㉠\\quad ${natA / 10},\\quad ㉡\\quad ${qHund},\\quad ㉢\\quad ${qStr}$`,
        `$㉠\\quad ${natA},\\quad ㉡\\quad ${qHund},\\quad ㉢\\quad ${(qHund / 10).toFixed(1)}$`,
        `$㉠\\quad ${qHund},\\quad ㉡\\quad ${natA},\\quad ㉢\\quad ${qStr}$`,
        `$㉠\\quad ${natA},\\quad ㉡\\quad ${qHund + 10},\\quad ㉢\\quad ${((qHund + 10) / 100).toFixed(2)}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림과 같이 넓이가 $${aStr}\\text{ cm}^2$인 직사각형을 $${d}$칸으로 똑같이 나누었습니다. 색칠된 부분의 넓이는 몇 $\\text{cm}^2$인지 두 가지 방법으로 구할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivVisualE205H',
          input: {
            mode: 'rectTwoMethods',
            rows: gridSpec.rows,
            cols: gridSpec.cols,
            color,
            a: aStr,
            d,
            natA
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr} \\div ${d} = \\frac{${natA}}{100} \\div ${d} = \\frac{${natA} \\div ${d}}{100} = \\frac{${qHund}}{100} = ${qStr}$이므로 ㉠은 $${natA}$, ㉡은 $${qHund}$, ㉢은 $${qStr}$이다.`
      };
    }
  });

  // 묶음 27 (번호 50) - 3단계: 격자 직사각형의 한 칸 넓이를 두 가지 방법으로 구하기 (3단계)
  T.push({
    id: 'w60724',
    name: '직사각형 한 칸의 넓이를 두 가지 방법으로 구하기 (3단계)',
    pages: [50],
    level: 3,
    gen(R) {
      const gridSpec = R.pick([
        { rows: 2, cols: 2, d: 4 },
        { rows: 2, cols: 3, d: 6 }
      ]);
      const d = gridSpec.d;
      let qHund = R.int(21, 94);
      if (qHund % 10 === 0) qHund += 3;
      const natA = d * qHund;
      if (natA % 10 === 0) return this.gen(R);
      const aStr = (natA / 100).toFixed(2);
      const qStr = (qHund / 100).toFixed(2);
      const color = R.pick(['파랑', '초록', '노랑', '분홍']);

      // ㉠=natA, ㉡=qHund, ㉢=qStr, ㉣=qHund, ㉤=qStr
      const correct = `$㉠\\quad ${natA},\\quad ㉣\\quad ${qHund},\\quad ㉤\\quad ${qStr}$`;
      const wrongs = [
        `$㉠\\quad ${natA},\\quad ㉣\\quad ${qStr},\\quad ㉤\\quad ${qHund}$`,
        `$㉠\\quad ${natA / 10},\\quad ㉣\\quad ${qHund},\\quad ㉤\\quad ${qStr}$`,
        `$㉠\\quad ${natA},\\quad ㉣\\quad ${qHund},\\quad ㉤\\quad ${(qHund / 10).toFixed(1)}$`,
        `$㉠\\quad ${qHund},\\quad ㉣\\quad ${natA},\\quad ㉤\\quad ${qStr}$`,
        `$㉠\\quad ${natA},\\quad ㉣\\quad ${qHund - 10},\\quad ㉤\\quad ${((qHund - 10) / 100).toFixed(2)}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `넓이가 $${aStr}\\text{ m}^2$인 직사각형을 $${d}$칸으로 똑같이 나누었습니다. 색칠된 부분의 넓이는 몇 $\\text{m}^2$인지 두 가지 방법으로 구할 때, ㉠, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecGeoE199H',
          input: {
            mode: 'gridRectMethods',
            rows: gridSpec.rows,
            cols: gridSpec.cols,
            shaded: 1,
            color,
            m1Lines: [
              '[방법1] 분수의 나눗셈으로 바꾸어 계산합니다.',
              `${aStr} ÷ ${d} = F([㉠],100) ÷ ${d} = F([㉠]÷${d},100) = F([㉡],100) = [㉢]`,
              '따라서 색칠된 부분의 넓이는 [㉢] m²입니다.'
            ],
            m2Lines: [
              '[방법2] 자연수의 나눗셈을 이용하여 구합니다.',
              `${natA} ÷ ${d} = [㉣]이므로 ${aStr} ÷ ${d} = [㉤]입니다.`,
              '따라서 색칠된 부분의 넓이는 [㉤] m²입니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr} = \\frac{${natA}}{100}$이므로 ㉠은 $${natA}$이고, $${natA} \\div ${d} = ${qHund}$이므로 ㉣은 $${qHund}$, ㉤은 $${qStr}$이다.`
      };
    }
  });

  // 묶음 28 (번호 51, 52) - 2단계: (소수 두 자리 수)÷(한 자리 자연수) (몫이 1보다 작은 소수 두 자리 수)
  T.push({
    id: 'w60725',
    name: '(소수 두 자리 수)÷(한 자리 자연수) 세로셈 (몫 < 1)',
    pages: [51, 52],
    level: 2,
    gen(R) {
      const d = R.int(3, 9);
      let qHund = R.int(14, 96);
      if (qHund % 10 === 0) qHund += 3;
      const aHund = d * qHund;
      if (aHund < 100 || aHund % 10 === 0) return this.gen(R);
      const dividend = (aHund / 100).toFixed(2);
      const ans = qHund / 100;

      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d,
            dividend
          }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 29 (번호 53) - 4단계: 작은 수를 큰 수로 나눈 몫 구하기
  T.push({
    id: 'w60726',
    name: '두 수 카드에서 작은 수를 큰 수로 나눈 몫 구하기 (4단계)',
    pages: [53],
    level: 4,
    gen(R) {
      const d = R.int(4, 9);
      let qHund = R.int(23, 94);
      if (qHund % 10 === 0) qHund += 2;
      const aHund = d * qHund;
      if (aHund < 100 || aHund % 10 === 0) return this.gen(R);
      const smallStr = (aHund / 100).toFixed(2);
      const ans = qHund / 100;
      const swap = R.pick([true, false]);

      return {
        question: '작은 수를 큰 수로 나눈 몫을 구하세요.',
        figure: {
          tool: 'drawDecDivFlowE199H',
          input: {
            mode: 'pairCards',
            left: swap ? smallStr : String(d),
            right: swap ? String(d) : smallStr
          }
        },
        answer: ans,
        solution: `$${smallStr} < ${d}$이므로 작은 수를 큰 수로 나누면 $${smallStr} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 30 (번호 54) - 3단계: 작은 수를 큰 수로 나눈 몫 구하기
  T.push({
    id: 'w60727',
    name: '두 수 카드에서 작은 수를 큰 수로 나눈 몫 구하기 (3단계)',
    pages: [54],
    level: 3,
    gen(R) {
      const d = R.int(4, 9);
      let qHund = R.int(23, 94);
      if (qHund % 10 === 0) qHund += 4;
      const aHund = d * qHund;
      if (aHund < 100 || aHund % 10 === 0) return this.gen(R);
      const smallStr = (aHund / 100).toFixed(2);
      const ans = qHund / 100;
      const swap = R.pick([true, false]);

      return {
        question: '작은 수를 큰 수로 나눈 몫을 구하세요.',
        figure: {
          tool: 'drawDecDivFlowE199H',
          input: {
            mode: 'pairCards',
            left: swap ? smallStr : String(d),
            right: swap ? String(d) : smallStr
          }
        },
        answer: ans,
        solution: `$${smallStr} < ${d}$이므로 작은 수를 큰 수로 나누면 $${smallStr} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  return {
    unit: 'w607',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const q = t.gen(H.rng(seed));
      const fixBox = o => {
        if (Array.isArray(o)) { o.forEach(fixBox); return; }
        if (o && typeof o === 'object') {
          if (o.box !== undefined && o.colStart === undefined && o.colEnd !== undefined) { o.colSpan = o.colSpan || 2; o.colStart = o.colEnd - o.colSpan; delete o.colEnd; }
          Object.values(o).forEach(fixBox);
        }
      };
      if (q.figure && q.figure.input) fixBox(q.figure.input);
      return H.norm(q);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w607',e)}}
