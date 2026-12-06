// ---- w523
if(!CALLS['w523']){CALLS['w523']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1: 번호 1, 2, 3, 4 (2단계)
  T.push({
    id: 'w52301',
    name: '소수를 버림하여 나타내기',
    pages: [1, 2, 3, 4],
    level: 2,
    gen(R) {
      const toSecond = R.pick([false, true]);
      const exA1 = R.int(1, 9), exA2 = R.int(1, 9), exA3 = R.int(1, 9), exA4 = R.int(1, 9);
      const exB1 = R.int(1, 9), exB2 = R.int(1, 9), exB3 = R.int(1, 9), exB4 = R.int(1, 9);
      const ex1Num = `${exA1}.${exA2}${exA3}${exA4}`;
      const ex1Ans = `${exA1}.${exA2}`;
      const ex2Num = `${exB1}.${exB2}${exB3}${exB4}`;
      const ex2Ans = `${exB1}.${exB2}${exB3}`;

      const d0 = R.int(1, 9), d1 = R.int(1, 9), d2 = R.int(1, 9), d3 = R.int(1, 9);
      let targetStr, ansVal, placeName;
      if (!toSecond) {
        targetStr = `${d0}.${d1}${d2}`;
        ansVal = Number(`${d0}.${d1}`);
        placeName = '소수 첫째 자리';
      } else {
        targetStr = `${d0}.${d1}${d2}${d3}`;
        ansVal = Number(`${d0}.${d1}${d2}`);
        placeName = '소수 둘째 자리';
      }

      const figure = {
        tool: 'drawBlankNumBoxE184H',
        input: {
          mode: 'exampleBlank',
          title: '<보기>',
          exLines: [
            `• ${ex1Num}${H.josa(ex1Num, '을를')} 소수 첫째 자리까지 버림하면 ${ex1Ans}`,
            `• ${ex2Num}${H.josa(ex2Num, '을를')} 소수 둘째 자리까지 버림하면 ${ex2Ans}`
          ],
          probBefore: `${targetStr}${H.josa(targetStr, '을를')} ${placeName}까지 버림하면`,
          blank: '□',
          probAfter: '입니다.'
        }
      };

      const question = `<보기>와 같이 소수를 버림하여 □ 안에 알맞은 수를 쓰세요.`;
      const solution = `$${targetStr}$${H.josa(targetStr, '을를')} 버림하여 ${placeName}까지 나타내면 $${ansVal}$이다.`;
      return { question, figure, answer: ansVal, solution };
    }
  });

  // 묶음 2: 번호 5, 6 (3단계)
  T.push({
    id: 'w52302',
    name: '물건의 길이를 버림하여 나타내기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const items = [
        { tool: 'drawSceneMeasureE177H', kind: '크레파스', name: '크레파스' },
        { tool: 'drawSceneMeasureE177H', kind: '연필', name: '연필' },
        { tool: 'drawSceneMeasureE177H', kind: '리본', name: '리본' },
        { tool: 'drawRulerObjectE184H', kind: '물감', name: '물감' },
        { tool: 'drawRulerObjectE184H', kind: '풀', name: '풀' },
        { tool: 'drawRulerObjectE184H', kind: '지우개', name: '지우개' }
      ];
      const item = R.pick(items);
      const color = R.pick(['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍']);
      const cm = R.int(3, 7);
      const mm = R.int(1, 9);
      const lenMm = cm * 10 + mm;
      const maxCm = cm + 2;

      let figure;
      if (item.tool === 'drawSceneMeasureE177H') {
        figure = {
          tool: 'drawSceneMeasureE177H',
          input: { mode: 'rulerItem', kind: item.kind, color, lenMm, maxCm }
        };
      } else {
        figure = {
          tool: 'drawRulerObjectE184H',
          input: { kind: item.kind, color, lenMm, maxCm, dashed: true }
        };
      }

      const decStr = `${cm}.${mm}`;
      const question = `${item.name}의 길이는 몇 $\\text{cm}$인지 버림하여 일의 자리까지 나타내세요.`;
      const solution = `${item.name}의 길이는 $${decStr}\\text{ cm}$이므로 버림하여 일의 자리까지 나타내면 $${cm}\\text{ cm}$이다.`;
      return { question, figure, answer: cm, solution };
    }
  });

  // 묶음 3: 번호 7, 8 (2단계)
  T.push({
    id: 'w52303',
    name: '어림한 두 수의 크기 비교하기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const d3 = R.int(1, 8), d2 = R.int(1, 8), d1 = R.int(1, 8), d0 = R.int(1, 9);
      const N = d3 * 1000 + d2 * 100 + d1 * 10 + d0;
      const upTen = Math.ceil(N / 10) * 10;
      const downHun = Math.floor(N / 100) * 100;

      const order = R.int(0, 1);
      let lineA, lineB, valA, valB;
      if (order === 0) {
        lineA = `가. ${N}${H.josa(N, '을를')} 올림하여 십의 자리까지 나타낸 수`;
        lineB = `나. ${N}${H.josa(N, '을를')} 버림하여 백의 자리까지 나타낸 수`;
        valA = upTen;
        valB = downHun;
      } else {
        lineA = `가. ${N}${H.josa(N, '을를')} 버림하여 백의 자리까지 나타낸 수`;
        lineB = `나. ${N}${H.josa(N, '을를')} 올림하여 십의 자리까지 나타낸 수`;
        valA = downHun;
        valB = upTen;
      }

      const figure = {
        tool: 'drawTableBoxE177H',
        input: {
          mode: 'box',
          lines: [lineA, lineB],
          align: 'left'
        }
      };

      const askLarger = R.pick([true, false]);
      const targetWord = askLarger ? '더 큰 수' : '더 작은 수';
      const ansVal = askLarger ? Math.max(valA, valB) : Math.min(valA, valB);
      const ansLabel = ansVal === valA ? '가' : '나';

      const question = `어림한 후 크기를 비교하여 ${targetWord}는 몇인지 구하세요.`;
      const solution = `가는 $${valA}$이고 나는 $${valB}$이므로 ${targetWord}는 ${ansLabel}인 $${ansVal}$이다.`;
      return { question, figure, answer: ansVal, solution };
    }
  });

  // 묶음 4: 번호 9, 10 (4단계)
  T.push({
    id: 'w52304',
    name: '상자에 담아 포장할 수 있는 물건 수 (버림)',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const itemName = R.pick(['탁구공', '비누', '공책', '지우개', '볼펜', '장난감', '인형', '건전지']);
      const verb = R.pick(['포장한다면 몇 개까지 포장할 수 있는지', '넣어서 판다면 몇 개까지 팔 수 있는지']);
      const boxUnit = R.pick([10, 100]);
      const d3 = R.int(1, 8), d2 = R.int(1, 9), d1 = R.int(1, 9), d0 = R.int(1, 9);
      const N = d3 * 1000 + d2 * 100 + d1 * 10 + d0;
      const ans = Math.floor(N / boxUnit) * boxUnit;
      const placeStr = boxUnit === 100 ? '백의 자리' : '십의 자리';

      const question = `어느 공장에서 ${itemName}${H.josa(itemName, '을를')} $${N}$개 만들었습니다. ${itemName}${H.josa(itemName, '을를')} 한 상자에 $${boxUnit}$개씩 담아 ${verb} 구하세요.`;
      const solution = `$${N}$을 버림하여 ${placeStr}까지 나타내면 $${ans}$이므로 $${ans}$개까지이다.`;
      return { question, answer: ans, solution };
    }
  });

  // 묶음 5: 번호 11, 12 (2단계)
  T.push({
    id: 'w52305',
    name: '자연수를 반올림하여 나타내기',
    pages: [11, 12],
    level: 2,
    gen(R) {
      const places = [
        { name: '십의 자리', unit: 10 },
        { name: '백의 자리', unit: 100 },
        { name: '천의 자리', unit: 1000 }
      ];
      const pl = R.pick(places);
      const d3 = R.int(1, 8), d2 = R.int(1, 9), d1 = R.int(1, 9), d0 = R.int(1, 9);
      const N = d3 * 1000 + d2 * 100 + d1 * 10 + d0;
      const ans = Math.round(N / pl.unit) * pl.unit;

      const figure = {
        tool: 'drawTableBoxE177H',
        input: {
          mode: 'box',
          lines: [String(N)],
          align: 'center'
        }
      };

      const question = `주어진 수를 반올림하여 ${pl.name}까지 나타내세요.`;
      const solution = `$${N}$${H.josa(N, '을를')} 반올림하여 ${pl.name}까지 나타내면 $${ans}$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  // 묶음 6: 번호 13, 14, 15, 16 (2단계)
  T.push({
    id: 'w52306',
    name: '소수를 반올림하여 나타내기',
    pages: [13, 14, 15, 16],
    level: 2,
    gen(R) {
      const toSecond = R.pick([false, true]);
      const rndStr = (str, pl) => { const sp = str.split('.'); const f = sp[1] || ''; const n = Number(sp[0] + f.slice(0, pl).padEnd(pl, '0')) + ((+(f[pl] || 0)) >= 5 ? 1 : 0); const z = String(n).padStart(pl + 1, '0'); return z.slice(0, -pl) + '.' + z.slice(-pl); };
      const exA1 = R.int(1, 9), exA2 = R.int(1, 8), exA3 = R.int(1, 9), exA4 = R.int(1, 9);
      const exB1 = R.int(1, 9), exB2 = R.int(1, 8), exB3 = R.int(1, 8), exB4 = R.int(1, 9);
      const ex1Val = Number(`${exA1}.${exA2}${exA3}${exA4}`);
      const ex1Ans = rndStr(`${exA1}.${exA2}${exA3}${exA4}`, 1);
      const ex2Val = Number(`${exB1}.${exB2}${exB3}${exB4}`);
      const ex2Ans = rndStr(`${exB1}.${exB2}${exB3}${exB4}`, 2);

      const d0 = R.int(1, 8), d1 = R.int(1, 8), d2 = R.int(1, 8), d3 = R.int(1, 9);
      const targetStr = `${d0}.${d1}${d2}${d3}`;
      const targetVal = Number(targetStr);
      let ansVal, placeName;
      if (!toSecond) {
        ansVal = Number(rndStr(targetStr, 1));
        placeName = '소수 첫째 자리';
      } else {
        ansVal = Number(rndStr(targetStr, 2));
        placeName = '소수 둘째 자리';
      }

      const figure = {
        tool: 'drawBlankNumBoxE184H',
        input: {
          mode: 'exampleBlank',
          title: '<보기>',
          exLines: [
            `• ${ex1Val}${H.josa(ex1Val, '을를')} 소수 첫째 자리까지 반올림하면 ${ex1Ans}`,
            `• ${ex2Val}${H.josa(ex2Val, '을를')} 소수 둘째 자리까지 반올림하면 ${ex2Ans}`
          ],
          probBefore: `${targetStr}${H.josa(targetStr, '을를')} ${placeName}까지 반올림하면`,
          blank: '□',
          probAfter: '입니다.'
        }
      };

      const question = `<보기>와 같이 소수를 반올림하여 □ 안에 알맞은 수를 쓰세요.`;
      const solution = `$${targetStr}$${H.josa(targetStr, '을를')} 반올림하여 ${placeName}까지 나타내면 $${ansVal}$이다.`;
      return { question, figure, answer: ansVal, solution };
    }
  });

  // 묶음 7: 번호 17, 18 (3단계)
  T.push({
    id: 'w52307',
    name: '물건의 길이를 반올림하여 나타내기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const items = [
        { tool: 'drawRoundSceneE178H', kind: 'rulerTape', name: '색 테이프' },
        { tool: 'drawRulerObjectE184H', kind: '지우개', name: '지우개' },
        { tool: 'drawRulerObjectE184H', kind: '물감', name: '물감' },
        { tool: 'drawRulerObjectE184H', kind: '풀', name: '풀' },
        { tool: 'drawRulerObjectE184H', kind: '크레파스', name: '크레파스' }
      ];
      const item = R.pick(items);
      const color = R.pick(['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍']);
      const cm = R.int(3, 6);
      const mm = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const lenMm = cm * 10 + mm;
      const maxCm = cm + 2;

      let figure;
      if (item.tool === 'drawRoundSceneE178H') {
        figure = {
          tool: 'drawRoundSceneE178H',
          input: { mode: 'rulerTape', maxCm, lenMm, color }
        };
      } else {
        figure = {
          tool: 'drawRulerObjectE184H',
          input: { kind: item.kind, color, lenMm, maxCm, dashed: true }
        };
      }

      const ans = mm >= 5 ? cm + 1 : cm;
      const decStr = `${cm}.${mm}`;
      const question = `${item.name}의 길이는 몇 $\\text{cm}$인지 반올림하여 일의 자리까지 나타내세요.`;
      const solution = `${item.name}의 길이는 $${decStr}\\text{ cm}$이므로 반올림하여 일의 자리까지 나타내면 $${ans}\\text{ cm}$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  // 묶음 8: 번호 19, 20, 21, 22 (3단계)
  T.push({
    id: 'w52308',
    name: '어림하여 나타낸 수가 다른 하나 찾기',
    pages: [19, 20, 21, 22],
    level: 3,
    gen(R) {
      const method = R.pick(['반올림', '올림', '버림']);
      const placeCfg = R.pick([
        { name: '천의 자리', unit: 1000, baseMin: 3, baseMax: 8 },
        { name: '백의 자리', unit: 100, baseMin: 21, baseMax: 88 },
        { name: '십의 자리', unit: 10, baseMin: 211, baseMax: 888 }
      ]);
      const U = placeCfg.unit;
      const B = R.int(placeCfg.baseMin, placeCfg.baseMax) * U;

      const makeRest = (minD, maxD) => {
        if (U === 1000) return R.int(minD, maxD) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
        if (U === 100) return R.int(minD, maxD) * 10 + R.int(1, 9);
        return R.int(minD, maxD);
      };

      const sameSet = new Set();
      let targetVal, diffVal, oddNum;

      if (method === '반올림') {
        targetVal = B;
        while (sameSet.size < 6) {
          if (R.int(0, 1) === 0) sameSet.add(B - U + makeRest(5, 9));
          else sameSet.add(B + makeRest(1, 4));
        }
        if (R.int(0, 1) === 0) {
          oddNum = B - U + makeRest(1, 4);
          diffVal = B - U;
        } else {
          oddNum = B + makeRest(5, 9);
          diffVal = B + U;
        }
      } else if (method === '올림') {
        targetVal = B + U;
        while (sameSet.size < 6) {
          sameSet.add(B + makeRest(1, 9));
        }
        if (R.int(0, 1) === 0) {
          oddNum = B - U + makeRest(1, 9);
          diffVal = B;
        } else {
          oddNum = B + U + makeRest(1, 9);
          diffVal = B + 2 * U;
        }
      } else {
        targetVal = B;
        while (sameSet.size < 6) {
          sameSet.add(B + makeRest(1, 9));
        }
        if (R.int(0, 1) === 0) {
          oddNum = B - U + makeRest(1, 9);
          diffVal = B - U;
        } else {
          oddNum = B + U + makeRest(1, 9);
          diffVal = B + U;
        }
      }

      const wrongs = Array.from(sameSet).map(x => `$${x}$`);
      const correct = `$${oddNum}$`;
      const ch = H.choices(R, correct, wrongs);

      const question = `다음 중 ${method}하여 ${placeCfg.name}까지 나타낸 수가 다른 하나를 고르세요.`;
      const solution = `${H.m(oddNum, '은는')} ${method}하여 ${placeCfg.name}까지 나타내면 $${diffVal}$이고, 나머지 수는 모두 $${targetVal}$이다.`;
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 9, 10: 번호 23 (3단계), 번호 24 (4단계)
  function makeCompareRoundGen(id, pages, level) {
    return {
      id,
      name: `어림한 두 수의 크기 비교 (${level}단계)`,
      pages,
      level,
      gen(R) {
        const methods = ['올림', '버림', '반올림'];
        const m1 = R.pick(methods);
        const m2 = R.pick(methods.filter(x => x !== m1));
        const p1 = R.pick([
          { name: '십의 자리', unit: 10 },
          { name: '백의 자리', unit: 100 }
        ]);
        const p2 = p1.unit === 10 ? { name: '백의 자리', unit: 100 } : { name: '십의 자리', unit: 10 };

        const d2 = R.int(2, 8), d1 = R.int(1, 8), d0 = R.int(1, 9);
        const N1 = d2 * 100 + d1 * 10 + d0;
        const N2 = R.pick([N1, d2 * 100 + R.int(1, 8) * 10 + R.int(1, 9)]);

        const applyRound = (n, m, u) => {
          if (m === '올림') return Math.ceil(n / u) * u;
          if (m === '버림') return Math.floor(n / u) * u;
          return Math.round(n / u) * u;
        };

        const v1 = applyRound(N1, m1, p1.unit);
        const v2 = applyRound(N2, m2, p2.unit);
        const cmp = v1 > v2 ? '>' : (v1 < v2 ? '<' : '=');

        const figure = {
          tool: 'drawRoundDiagramE178H',
          input: {
            mode: 'compareBoxes',
            left: {
              lines: [`${N1}${H.josa(N1, '을를')} ${m1}하여`, `${p1.name}까지`, '나타낸 수'],
              blank: '㉠'
            },
            mid: '㉡',
            right: {
              lines: [`${N2}${H.josa(N2, '을를')} ${m2}하여`, `${p2.name}까지`, '나타낸 수'],
              blank: '㉢'
            }
          }
        };

        const correct = `㉠ $${v1}$, ㉡ $${cmp}$, ㉢ $${v2}$`;
        const otherCmps = ['>', '=', '<'].filter(x => x !== cmp);
        const altV1 = v1 + (p1.unit === 10 ? 10 : 100);
        const altV2 = v2 - (p2.unit === 10 ? 10 : 100);

        const wrongs = [
          `㉠ $${v1}$, ㉡ $${otherCmps[0]}$, ㉢ $${v2}$`,
          `㉠ $${v1}$, ㉡ $${otherCmps[1]}$, ㉢ $${v2}$`,
          `㉠ $${altV1}$, ㉡ $${ altV1 > v2 ? '>' : (altV1 < v2 ? '<' : '=') }$, ㉢ $${v2}$`,
          `㉠ $${v1}$, ㉡ $${ v1 > altV2 ? '>' : (v1 < altV2 ? '<' : '=') }$, ㉢ $${altV2}$`,
          `㉠ $${altV1}$, ㉡ $${otherCmps[0]}$, ㉢ $${altV2}$`
        ];

        const ch = H.choices(R, correct, wrongs);
        const question = `수를 어림하여 크기를 비교하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수나 기호를 차례로 짝 지은 것을 고르세요.`;
        const solution = `㉠은 $${v1}$이고 ㉢은 $${v2}$이므로 $${v1} ${cmp} ${v2}$이다.`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      }
    };
  }

  T.push(makeCompareRoundGen('w52309', [23], 3));
  T.push(makeCompareRoundGen('w52310', [24], 4));

  // 묶음 11: 번호 25, 26 (1단계)
  T.push({
    id: 'w52311',
    name: '인구를 반올림하여 나타내기',
    pages: [25, 26],
    level: 1,
    gen(R) {
      const isTown = R.pick([true, false]);
      if (isTown) {
        const d3 = R.int(1, 8), d2 = R.int(1, 8), d1 = R.int(1, 9), d0 = R.int(1, 9);
        const N = d3 * 1000 + d2 * 100 + d1 * 10 + d0;
        const pl = R.pick([
          { toName: '백의 자리', fromName: '십의 자리', unit: 100 },
          { toName: '천의 자리', fromName: '백의 자리', unit: 1000 }
        ]);
        const ans = Math.round(N / pl.unit) * pl.unit;
        const question = `어느 마을의 인구가 $${N}$명이라고 합니다. 이 마을의 인구를 반올림하여 ${pl.toName}까지 나타내면 몇 명인지 구하세요.`;
        const solution = `$${N}$${H.josa(N, '을를')} 반올림하여 ${pl.toName}까지 나타내면 $${ans}$명이다.`;
        return { question, answer: ans, solution };
      } else {
        const man = R.int(12, 95);
        const rest = R.pick([1, 2, 3, 4, 6, 7, 8, 9]) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
        const N = man * 10000 + rest;
        const ansMan = Math.round(N / 10000);
        const ansNum = ansMan * 10000;
        const askMan = R.pick([true, false]);
        if (askMan) {
          const question = `어느 도시의 인구는 $${N}$명이라고 합니다. 이 도시의 인구를 천의 자리에서 반올림하여 나타내면 몇만 명인지 구하세요.`;
          const solution = `$${N}$을 천의 자리에서 반올림하여 만의 자리까지 나타내면 $${ansNum}$명이므로 $${ansMan}$만 명이다.`;
          return { question, answer: ansMan, solution };
        } else {
          const question = `어느 도시의 인구는 $${N}$명이라고 합니다. 이 도시의 인구를 반올림하여 만의 자리까지 나타내면 몇 명인지 구하세요.`;
          const solution = `$${N}$을 반올림하여 만의 자리까지 나타내면 $${ansNum}$명이다.`;
          return { question, answer: ansNum, solution };
        }
      }
    }
  });

  // 묶음 12: 번호 27, 28 (3단계)
  T.push({
    id: 'w52312',
    name: '입장객 수를 올림, 버림, 반올림하여 표 완성하기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const place = R.pick([
        { venue: '축구장', label: '관람객 수(명)' },
        { venue: '놀이공원', label: '입장객 수(명)' },
        { venue: '박물관', label: '관람객 수(명)' },
        { venue: '미술관', label: '입장객 수(명)' }
      ]);
      const targetPlace = R.pick([
        { name: '백의 자리', unit: 100 },
        { name: '천의 자리', unit: 1000 },
        { name: '만의 자리', unit: 10000 }
      ]);
      const u = targetPlace.unit;
      const d4 = R.int(1, 8), d3 = R.int(1, 8), d2 = R.int(1, 8), d1 = R.int(1, 8), d0 = R.int(1, 9);
      const N = d4 * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0;

      const vUp = Math.ceil(N / u) * u;
      const vDown = Math.floor(N / u) * u;
      const vRound = Math.round(N / u) * u;

      const figure = {
        tool: 'drawRoundTableE179H',
        input: {
          headers: [place.label, '올림', '버림', '반올림'],
          rows: [[String(N), '㉠', '㉡', '㉢']],
          firstColShade: true,
          headerColor: R.pick(['초록', '파랑', '주황'])
        }
      };

      const correct = `㉠ $${vUp}$, ㉡ $${vDown}$, ㉢ $${vRound}$`;
      const altRound = vRound === vUp ? vDown : vUp;
      const wrongs = [
        `㉠ $${vDown}$, ㉡ $${vUp}$, ㉢ $${vRound}$`,
        `㉠ $${vUp}$, ㉡ $${vDown}$, ㉢ $${altRound}$`,
        `㉠ $${vDown}$, ㉡ $${vUp}$, ㉢ $${altRound}$`,
        `㉠ $${vUp + u}$, ㉡ $${vDown}$, ㉢ $${vRound}$`,
        `㉠ $${vUp}$, ㉡ $${vDown - u}$, ㉢ $${vRound}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      const pWord = place.label.replace('(명)', '');
      const question = `오늘 하루 ${place.venue}에 입장한 ${pWord}는 $${N}$명입니다. ${pWord}를 올림, 버림, 반올림하여 ${targetPlace.name}까지 나타낼 때 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${N}$${H.josa(N, '을를')} ${targetPlace.name}까지 나타내면 올림은 $${vUp}$, 버림은 $${vDown}$, 반올림은 $${vRound}$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 13: 번호 29, 30 (3단계)
  T.push({
    id: 'w52313',
    name: '물건값을 지폐나 동전으로 계산하기 (올림)',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const person = R.pick(['종훈이', '수은이', '민서', '지호', '하은이', '도윤이']);
      const isBill = R.pick([true, false]);
      if (isBill) {
        const item = R.pick(['바지', '운동화', '가방', '모자', '티셔츠']);
        const unit = R.pick([1000, 10000]);
        const price = unit === 10000
          ? R.int(1, 5) * 10000 + R.int(1, 9) * 1000
          : R.int(2, 9) * 1000 + R.int(1, 9) * 100;
        const ans = Math.ceil(price / unit) * unit;
        const placeName = unit === 10000 ? '만의 자리' : '천의 자리';
        const question = `${person}는 $${price}$원짜리 ${item}${H.josa(item, '을를')} 사려고 합니다. ${item}값을 $${unit}$원짜리 지폐로만 계산하려면 얼마를 내야 하는지 구하세요.`;
        const solution = `$${price}$을 올림하여 ${placeName}까지 나타내면 $${ans}$이므로 $${ans}$원을 내야 한다.`;
        return { question, answer: ans, solution };
      } else {
        const item = R.pick(['초콜릿', '과자', '지우개', '연필', '사탕', '음료수']);
        const unit = 100;
        const price = R.int(3, 9) * 100 + R.int(1, 9) * 10;
        const ans = Math.ceil(price / unit) * unit;
        const question = `${person}는 $${price}$원짜리 ${item}${H.josa(item, '을를')} 사려고 합니다. ${item}값을 $${unit}$원짜리 동전으로만 계산하려면 얼마를 내야 하는지 구하세요.`;
        const solution = `$${price}$을 올림하여 백의 자리까지 나타내면 $${ans}$이므로 $${ans}$원을 내야 한다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  // 묶음 14: 번호 31 (3단계)
  T.push({
    id: 'w52314',
    name: '끈으로 포장할 수 있는 물건 수와 어림 방법',
    pages: [31],
    level: 3,
    gen(R) {
      const unit = R.pick([10, 100]);
      const placeName = unit === 100 ? '백의 자리' : '십의 자리';
      const q = R.int(3, 9);
      const rem = unit === 100 ? R.int(1, 9) * 10 + R.int(1, 9) : R.int(1, 9);
      const totalLen = q * unit + rem;
      const downVal = q * unit;
      const upVal = (q + 1) * unit;

      const figure = {
        tool: 'drawTableBoxE177H',
        input: {
          mode: 'box',
          lines: [
            `${totalLen}${H.josa(totalLen, '을를')} ㉠(올림, 버림, 반올림)하여 ${placeName}`,
            `까지 나타내면 ㉡(${downVal}, ${upVal})입니다.`,
            `→ 물건을 최대 ㉢(${q}, ${q + 1})개까지 포장할 수 있습니다.`
          ],
          align: 'left'
        }
      };

      const correct = `㉠ 버림, ㉡ $${downVal}$, ㉢ $${q}$`;
      const wrongs = [
        `㉠ 올림, ㉡ $${upVal}$, ㉢ $${q + 1}$`,
        `㉠ 반올림, ㉡ $${downVal}$, ㉢ $${q}$`,
        `㉠ 반올림, ㉡ $${upVal}$, ㉢ $${q + 1}$`,
        `㉠ 버림, ㉡ $${upVal}$, ㉢ $${q + 1}$`,
        `㉠ 올림, ㉡ $${downVal}$, ㉢ $${q}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = `물건 한 개를 포장하는 데 끈 $${unit}\\text{ cm}$가 필요합니다. 끈 $${totalLen}\\text{ cm}$로 물건을 최대 몇 개까지 포장할 수 있는지 구하려고 할 때 ㉠, ㉡, ㉢에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${totalLen}$${H.josa(totalLen, '을를')} 버림하여 ${placeName}까지 나타내면 $${downVal}$이므로 물건을 최대 $${q}$개까지 포장할 수 있다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 15: 번호 32 (4단계)
  T.push({
    id: 'w52315',
    name: '상자에 담은 물건 수와 상자 수 (버림)',
    pages: [32],
    level: 4,
    gen(R) {
      const item = R.pick([
        { name: '색종이', unitWord: '장' },
        { name: '도화지', unitWord: '장' },
        { name: '구슬', unitWord: '개' },
        { name: '사탕', unitWord: '개' }
      ]);
      const boxCap = R.pick([10, 100]);
      const q = R.int(3, 9);
      const rem = boxCap === 100 ? R.int(1, 9) * 10 + R.int(1, 9) : R.int(1, 9);
      const total = q * boxCap + rem;
      const downVal = q * boxCap;
      const upVal = (q + 1) * boxCap;

      const figure = {
        tool: 'drawTableBoxE177H',
        input: {
          mode: 'box',
          lines: [
            `담은 ${item.name} 수를 알아보려면`,
            `㉠(올림, 버림, 반올림)으로 나타내야 합니다.`,
            `이때 상자에 담은 ${item.name}${H.josa(item.name, "은는")} 모두 ㉡${item.unitWord}이므로`,
            `㉢상자입니다.`
          ],
          align: 'left'
        }
      };

      const correct = `㉠ 버림, ㉡ $${downVal}$, ㉢ $${q}$`;
      const wrongs = [
        `㉠ 올림, ㉡ $${upVal}$, ㉢ $${q + 1}$`,
        `㉠ 반올림, ㉡ $${downVal}$, ㉢ $${q}$`,
        `㉠ 반올림, ㉡ $${upVal}$, ㉢ $${q + 1}$`,
        `㉠ 버림, ㉡ $${upVal}$, ㉢ $${q}$`,
        `㉠ 올림, ㉡ $${downVal}$, ㉢ $${q + 1}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = `${item.name} $${total}$${item.unitWord}${H.josa(item.unitWord, "을를")} 한 상자에 $${boxCap}$${item.unitWord}씩 담았습니다. ㉠, ㉡, ㉢에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `상자에 담은 ${item.name} 수를 알아보려면 버림으로 나타내야 하므로 모두 $${downVal}$${item.unitWord}이고 $${q}$상자이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 16: 번호 33, 34 (3단계)
  T.push({
    id: 'w52316',
    name: '두 가지 방법으로 어림한 이유 설명하기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const isUpCase = R.pick([true, false]);
      const placeCfg = R.pick([
        { name: '천의 자리', unit: 1000 },
        { name: '만의 자리', unit: 10000 }
      ]);
      const u = placeCfg.unit;
      const lead = R.int(1, 8);

      let N, approxVal, ans1, ans2, opt1Str, opt2Str;
      if (isUpCase) {
        const nextDigit = R.int(5, 9);
        const rest = u === 1000
          ? nextDigit * 100 + R.int(1, 9) * 10 + R.int(1, 9)
          : nextDigit * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
        N = lead * u + rest;
        approxVal = (lead + 1) * u;
        ans1 = '올림';
        ans2 = '반올림';
        opt1Str = '㉠(올림, 버림)';
        opt2Str = '㉡(버림, 반올림)';
      } else {
        const nextDigit = R.int(1, 4);
        const rest = u === 1000
          ? nextDigit * 100 + R.int(1, 9) * 10 + R.int(1, 9)
          : nextDigit * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
        N = lead * u + rest;
        approxVal = lead * u;
        ans1 = '버림';
        ans2 = '반올림';
        opt1Str = '㉠(올림, 버림)';
        opt2Str = '㉡(올림, 반올림)';
      }

      const figure = {
        tool: 'drawTableBoxE177H',
        input: {
          mode: 'box',
          lines: [
            `[방법 1] ${N}${H.josa(N, '을를')} ${opt1Str}하여 ${placeCfg.name}까지`,
            `         나타내었습니다.`,
            `[방법 2] ${N}${H.josa(N, '을를')} ${opt2Str}하여 ${placeCfg.name}까지`,
            `         나타내었습니다.`
          ],
          align: 'left'
        }
      };

      const correct = `㉠ ${ans1}, ㉡ ${ans2}`;
      const allPairs = [
        '㉠ 올림, ㉡ 반올림',
        '㉠ 버림, ㉡ 반올림',
        '㉠ 올림, ㉡ 버림',
        '㉠ 버림, ㉡ 올림',
        '㉠ 반올림, ㉡ 버림',
        '㉠ 반올림, ㉡ 올림'
      ];
      const wrongs = allPairs.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      const subj = R.pick(['어느 마을에 사는 사람 수는', '어느 지역에 사는 외국인 수는', '어느 도서관의 책 수는']);
      const unitWord = subj.includes('책') ? '권' : '명';
      const question = `${subj} $${N}$${unitWord}입니다. 이 수를 어림했더니 $${approxVal}$${unitWord}이 되었습니다. 어떻게 어림했는지 설명할 때 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${N}$${H.josa(N, '을를')} ${ans1}하거나 ${ans2}하여 ${placeCfg.name}까지 나타내면 $${approxVal}$이 된다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 17: 번호 35 (4단계)
  T.push({
    id: 'w52317',
    name: '학생들에게 나누어 줄 물건 묶음 수 구하기 (올림)',
    pages: [35],
    level: 4,
    gen(R) {
      const item = R.pick([
        { name: '노트', unit: '권' },
        { name: '연필', unit: '자루' },
        { name: '지우개', unit: '개' },
        { name: '공책', unit: '권' }
      ]);
      const bundleSize = 10;
      const n3 = R.int(21, 48) * 10 + R.int(1, 9);
      const n4 = R.int(21, 48) * 10 + R.int(1, 9);
      const n5 = R.int(21, 48) * 10 + R.int(1, 9);

      const b3 = Math.ceil(n3 / bundleSize);
      const b4 = Math.ceil(n4 / bundleSize);
      const b5 = Math.ceil(n5 / bundleSize);

      const d3 = Math.floor(n3 / bundleSize);
      const d4 = Math.floor(n4 / bundleSize);
      const d5 = Math.floor(n5 / bundleSize);

      const figure = {
        tool: 'drawRoundTableE179H',
        input: {
          headers: ['학년', '학생 수', `사야 하는 ${item.name} 묶음 수`],
          rows: [
            ['3학년', `${n3}명`, '㉠'],
            ['4학년', `${n4}명`, '㉡'],
            ['5학년', `${n5}명`, '㉢']
          ],
          firstColShade: true,
          headerColor: '파랑'
        }
      };

      const correct = `㉠ $${b3}$묶음, ㉡ $${b4}$묶음, ㉢ $${b5}$묶음`;
      const wrongs = [
        `㉠ $${d3}$묶음, ㉡ $${d4}$묶음, ㉢ $${d5}$묶음`,
        `㉠ $${b3}$묶음, ㉡ $${d4}$묶음, ㉢ $${b5}$묶음`,
        `㉠ $${d3}$묶음, ㉡ $${b4}$묶음, ㉢ $${b5}$묶음`,
        `㉠ $${b3}$묶음, ㉡ $${b4}$묶음, ㉢ $${d5}$묶음`,
        `㉠ $${b3 + 1}$묶음, ㉡ $${b4 + 1}$묶음, ㉢ $${b5 + 1}$묶음`
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = `어떤 문구점에서 ${item.name}${H.josa(item.name, '을를')} $${bundleSize}$${item.unit}씩 $1$묶음으로 팝니다. 각 학년별 학생에게 ${item.name}${H.josa(item.name, '을를')} 한 ${item.unit}씩 나눠 주려면 몇 묶음씩 사야 하는지 ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.`;
      const solution = `학생 수를 올림하여 십의 자리까지 나타내면 각각 $${b3 * 10}$명, $${b4 * 10}$명, $${b5 * 10}$명이므로 $${b3}$묶음, $${b4}$묶음, $${b5}$묶음씩 사야 한다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 18, 20, 21: 번호 36, 38, 39 (2단계)
  T.push({
    id: 'w52318',
    name: '수의 범위(이상, 이하, 초과, 미만)의 뜻 알기',
    pages: [36, 38, 39],
    level: 2,
    gen(R) {
      const N = R.int(11, 89);
      const types = [
        { term: '이상', desc: R.pick([`$${N}$보다 크거나 $${N}$${H.josa(N, '과와')} 같은 수`, `$${N}$${H.josa(N, '과와')} 같거나 큰 수`]) },
        { term: '이하', desc: R.pick([`$${N}$보다 작거나 $${N}$${H.josa(N, '과와')} 같은 수`, `$${N}$${H.josa(N, '과와')} 같거나 작은 수`]) },
        { term: '초과', desc: `$${N}$보다 큰 수` },
        { term: '미만', desc: `$${N}$보다 작은 수` }
      ];
      const picked = R.pick(types);
      const suffix = R.pick(['인 수', '']);
      const correct = `$${N}$ ${picked.term}${suffix}`;
      const otherTerms = ['이상', '이하', '초과', '미만'].filter(t => t !== picked.term);
      const wrongs = [
        ...otherTerms.map(t => `$${N}$ ${t}${suffix}`),
        `$${N + 1}$ ${picked.term}${suffix}`,
        `$${N - 1}$ ${picked.term}${suffix}`
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = `다음 중 ${picked.desc}와 같은 말은 어느 것인지 고르세요.`;
      const solution = `${picked.desc}를 $${N}$ ${picked.term}이라고 한다.`;
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 19: 번호 37 (2단계)
  T.push({
    id: 'w52319',
    name: '보기를 보고 이상, 이하, 초과, 미만 고르기',
    pages: [37],
    level: 2,
    gen(R) {
      const N = R.int(25, 180);
      const d1 = R.int(1, 9);
      const types = [
        {
          term: '이상',
          exStr: `${N}, ${N + 1}, ${N + 2}.${d1}, ${N + 4}`,
          desc: `${N}보다 크거나 같은 수`
        },
        {
          term: '이하',
          exStr: `${N}, ${N - 1}, ${N - 2}.${d1}, ${N - 4}`,
          desc: `${N}보다 작거나 같은 수`
        },
        {
          term: '초과',
          exStr: `${N + 1}, ${N + 2}, ${N + 2}.${d1}, ${N + 5}`,
          desc: `${N}보다 큰 수`
        },
        {
          term: '미만',
          exStr: `${N - 1}, ${N - 2}, ${N - 2}.${d1}, ${N - 5}`,
          desc: `${N}보다 작은 수`
        }
      ];
      const picked = R.pick(types);

      const figure = {
        tool: 'drawTableBoxE177H',
        input: {
          mode: 'box',
          lines: [
            `${picked.exStr} 등과 같이 ${picked.desc}를`,
            `${N} ㉠인 수라고 합니다.`
          ],
          align: 'left'
        }
      };

      const correct = picked.term;
      const wrongs = ['이상', '이하', '초과', '미만', '근사값'].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      const question = `다음 설명에서 ㉠에 알맞은 말을 고르세요.`;
      const solution = `${picked.desc}를 ${N} ${picked.term}인 수라고 한다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 22: 번호 40, 41 (2단계)
  T.push({
    id: 'w52320',
    name: '수를 올림하여 주어진 자리까지 표에 나타내기',
    pages: [40, 41],
    level: 2,
    gen(R) {
      const isTwoCols = R.pick([true, false]);
      if (isTwoCols) {
        const d4 = R.int(1, 8), d3 = R.int(1, 8), d2 = R.int(1, 9), d1 = R.int(1, 9), d0 = R.int(1, 9);
        const N = d4 * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0;
        const upThou = Math.ceil(N / 1000) * 1000;
        const upMan = Math.ceil(N / 10000) * 10000;
        const downThou = Math.floor(N / 1000) * 1000;
        const downMan = Math.floor(N / 10000) * 10000;

        const figure = {
          tool: 'drawRoundTableE179H',
          input: {
            headers: ['수', '천의 자리까지', '만의 자리까지'],
            rows: [[String(N), '㉠', '㉡']],
            firstColShade: true,
            headerColor: '파랑'
          }
        };

        const correct = `㉠ $${upThou}$, ㉡ $${upMan}$`;
        const wrongs = [
          `㉠ $${downThou}$, ㉡ $${downMan}$`,
          `㉠ $${upThou}$, ㉡ $${downMan}$`,
          `㉠ $${downThou}$, ㉡ $${upMan}$`,
          `㉠ $${upThou + 1000}$, ㉡ $${upMan}$`,
          `㉠ $${upThou}$, ㉡ $${upMan + 10000}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = `수를 올림하여 주어진 자리까지 나타낼 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        const solution = `$${N}$${H.josa(N, '을를')} 올림하여 천의 자리까지 나타내면 $${upThou}$이고, 만의 자리까지 나타내면 $${upMan}$이다.`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const d3 = R.int(1, 8), d2 = R.int(1, 8), d1 = R.int(1, 8), d0 = R.int(1, 9);
        const N = d3 * 1000 + d2 * 100 + d1 * 10 + d0;
        const upTen = Math.ceil(N / 10) * 10;
        const upHun = Math.ceil(N / 100) * 100;
        const upThou = Math.ceil(N / 1000) * 1000;
        const downTen = Math.floor(N / 10) * 10;
        const downHun = Math.floor(N / 100) * 100;
        const downThou = Math.floor(N / 1000) * 1000;

        const figure = {
          tool: 'drawRoundTableE179H',
          input: {
            headers: ['수', '십의 자리', '백의 자리', '천의 자리'],
            rows: [[String(N), '㉠', '㉡', '㉢']],
            firstColShade: true,
            headerColor: '초록'
          }
        };

        const correct = `㉠ $${upTen}$, ㉡ $${upHun}$, ㉢ $${upThou}$`;
        const wrongs = [
          `㉠ $${downTen}$, ㉡ $${downHun}$, ㉢ $${downThou}$`,
          `㉠ $${upTen}$, ㉡ $${downHun}$, ㉢ $${upThou}$`,
          `㉠ $${downTen}$, ㉡ $${upHun}$, ㉢ $${upThou}$`,
          `㉠ $${upTen}$, ㉡ $${upHun}$, ㉢ $${downThou}$`,
          `㉠ $${upTen + 10}$, ㉡ $${upHun + 100}$, ㉢ $${upThou}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = `수를 올림하여 주어진 자리까지 나타낼 때 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        const solution = `$${N}$${H.josa(N, '을를')} 올림하여 십의 자리, 백의 자리, 천의 자리까지 나타내면 각각 $${upTen}$, $${upHun}$, $${upThou}$이다.`;
        return { question, figure, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });

  // 묶음 23: 번호 42, 43, 44 (2단계)
  T.push({
    id: 'w52321',
    name: '주어진 범위(이상, 이하)에 속하는 수의 개수 구하기',
    pages: [42, 43, 44],
    level: 2,
    gen(R) {
      const bound = R.int(15, 65);
      const isGte = R.pick([true, false]);
      const term = isGte ? '이상' : '이하';

      const pool = new Set([bound]);
      while (pool.size < 6) {
        const diff = R.nz(-12, 12);
        if (bound + diff > 0) pool.add(bound + diff);
      }
      const nums = R.shuffle(Array.from(pool));
      const matched = nums.filter(x => (isGte ? x >= bound : x <= bound));
      const ans = matched.length;

      const figure = {
        tool: 'drawRangeBoxE176H',
        input: {
          mode: 'numBox',
          items: nums.map(String),
          cols: 6
        }
      };

      const question = `다음 수 중에서 $${bound}$ ${term}인 수는 모두 몇 개인지 구하세요.`;
      const solution = `$${bound}$ ${term}인 수는 ${matched.map(x => `$${x}$`).join(', ')}${H.josa(matched[matched.length - 1], '으로')} 모두 $${ans}$개이다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  // 묶음 24: 번호 45 (3단계)
  T.push({
    id: 'w52322',
    name: '소수와 자연수 중에서 초과, 미만인 수의 개수 구하기',
    pages: [45],
    level: 3,
    gen(R) {
      const bound = R.int(18, 45);
      const isGt = R.pick([true, false]);
      const term = isGt ? '초과' : '미만';

      const lessList = [
        Number(`${bound - R.int(3, 6)}.${R.int(1, 9)}`),
        Number(`${bound - R.int(1, 2)}.${R.int(1, 9)}`),
        Number(`${bound - 1}.${R.int(1, 9)}`),
        Number(`${bound - R.int(4, 8)}.${R.int(1, 9)}`)
      ];
      const gtList = [
        bound + R.int(2, 6),
        Number(`${bound + R.int(1, 5)}.${R.int(1, 9)}`),
        Number(`${bound + R.int(6, 9)}.${R.int(1, 9)}`)
      ];

      const use3Gt = R.pick([true, false]);
      const chosenLess = R.sample(lessList, use3Gt ? 3 : 4);
      const chosenGt = R.sample(gtList, use3Gt ? 3 : 2);
      const nums = R.shuffle([bound, ...chosenLess, ...chosenGt]);

      const matched = nums.filter(x => (isGt ? x > bound : x < bound));
      const ans = matched.length;

      const figure = {
        tool: 'drawRangeBoxE176H',
        input: {
          mode: 'numBox',
          items: nums.map(String),
          cols: 7
        }
      };

      const question = `다음 수를 보고 $${bound}$ ${term}인 수는 모두 몇 개인지 구하세요.`;
      const solution = `$${bound}$ ${term}인 수는 ${matched.map(x => `$${x}$`).join(', ')}${H.josa(matched[matched.length - 1], '으로')} 모두 $${ans}$개이다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  // 묶음 25: 번호 46 (3단계)
  T.push({
    id: 'w52323',
    name: '연속한 자연수에서 초과인 수와 미만인 수의 개수 구하기',
    pages: [46],
    level: 3,
    gen(R) {
      const start = R.int(11, 41);
      const nums = [];
      for (let i = 0; i < 10; i++) nums.push(start + i);

      const bGt = start + R.int(4, 7);
      const bLt = start + R.int(2, 4);

      const cntGt = nums.filter(x => x > bGt).length;
      const cntLt = nums.filter(x => x < bLt).length;

      const figure = {
        tool: 'drawRangeBoxE176H',
        input: {
          mode: 'numBox',
          items: nums.map(String),
          cols: 5
        }
      };

      const correct = `㉠ $${cntGt}$개, ㉡ $${cntLt}$개`;
      const wrongs = [
        `㉠ $${cntGt + 1}$개, ㉡ $${cntLt}$개`,
        `㉠ $${cntGt}$개, ㉡ $${cntLt + 1}$개`,
        `㉠ $${cntGt + 1}$개, ㉡ $${cntLt + 1}$개`,
        `㉠ $${cntLt}$개, ㉡ $${cntGt}$개`,
        `㉠ $${cntGt - 1}$개, ㉡ $${cntLt + 1}$개`
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = `다음 수 중에서 $${bGt}$ 초과인 수의 개수를 ㉠, $${bLt}$ 미만인 수의 개수를 ㉡이라 할 때 ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${bGt}$ 초과인 수는 $${cntGt}$개이고, $${bLt}$ 미만인 수는 $${cntLt}$개이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  return {
    unit: 'w523',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w523',e)}}
