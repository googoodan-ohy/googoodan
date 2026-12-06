// ---- w516
if(!CALLS['w516']){CALLS['w516']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1, 4, 5: 직사각형의 둘레 구하기 (번호 1, 6, 7) - 단계 2
  T.push({
    id: 'w51601',
    name: '직사각형의 둘레 구하기',
    pages: [1, 6, 7],
    level: 2,
    gen(R) {
      const orient = R.int(0, 1);
      const a = R.int(4, 28);
      let b = R.int(4, 28);
      if (a === b) b = a < 28 ? a + 1 : a - 1;
      const wVal = orient === 0 ? Math.min(a, b) : Math.max(a, b);
      const hVal = orient === 0 ? Math.max(a, b) : Math.min(a, b);
      const ans = (wVal + hVal) * 2;
      const color = R.pick(['흰색', '하늘', '노랑', '분홍', '초록', '보라']);
      const figure = orient === 0
        ? {
            tool: 'drawPeriGeoE172H',
            input: {
              mode: 'rect',
              w: 110,
              h: 145,
              botLabel: wVal + ' cm',
              rightLabel: hVal + ' cm',
              fill: color
            }
          }
        : {
            tool: 'drawPeriGeoE172H',
            input: {
              mode: 'rect',
              w: 165,
              h: 95,
              topLabel: wVal + ' cm',
              leftLabel: hVal + ' cm',
              fill: color
            }
          };
      return {
        question: '직사각형의 둘레는 몇 $\\text{cm}$인지 구하세요.',
        figure,
        answer: ans,
        solution: `(직사각형의 둘레) $= (${wVal} + ${hVal}) \\times 2 = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 2: 직사각형 모양 물건의 둘레 (번호 2) - 단계 4
  T.push({
    id: 'w51602',
    name: '직사각형 모양 물건의 둘레 구하기',
    pages: [2],
    level: 4,
    gen(R) {
      const items = [
        { name: '필통', unit: 'cm', wMin: 12, wMax: 25, hMin: 5, hMax: 11 },
        { name: '공책', unit: 'cm', wMin: 15, wMax: 26, hMin: 18, hMax: 30 },
        { name: '일기장', unit: 'cm', wMin: 14, wMax: 22, hMin: 19, hMax: 28 },
        { name: '도화지', unit: 'cm', wMin: 25, wMax: 45, hMin: 18, hMax: 32 },
        { name: '책상 상판', unit: 'cm', wMin: 50, wMax: 80, hMin: 35, hMax: 55 },
        { name: '액자', unit: 'cm', wMin: 16, wMax: 35, hMin: 10, hMax: 24 },
        { name: '수건', unit: 'cm', wMin: 30, wMax: 60, hMin: 15, hMax: 35 }
      ];
      const item = R.pick(items);
      const w = R.int(item.wMin, item.wMax);
      let h = R.int(item.hMin, item.hMax);
      if (w === h) h = h + 1;
      const ans = (w + h) * 2;
      const color = R.pick(['하늘', '분홍', '노랑', '초록', '보라']);
      const rectW = w >= h ? 160 : 115;
      const rectH = w >= h ? 95 : 140;
      return {
        question: `직사각형 모양 ${item.name}의 가로는 $${w}\\text{ ${item.unit}}$, 세로는 $${h}\\text{ ${item.unit}}$입니다. ${item.name}의 둘레는 몇 $\\text{${item.unit}}$인지 구하세요.`,
        figure: {
          tool: 'drawPeriGeoE172H',
          input: {
            mode: 'rect',
            w: rectW,
            h: rectH,
            topLabel: w + ' ' + item.unit,
            rightLabel: h + ' ' + item.unit,
            fill: color
          }
        },
        answer: ans,
        solution: `(${item.name}의 둘레) $= (${w} + ${h}) \\times 2 = ${ans}(\\text{${item.unit}})$이다.`
      };
    }
  });

  // 묶음 3: 직사각형의 둘레 구하는 식의 빈칸 채우기 (번호 3, 4, 5) - 단계 2
  T.push({
    id: 'w51603',
    name: '직사각형의 둘레 구하는 식 완성하기',
    pages: [3, 4, 5],
    level: 2,
    gen(R) {
      const wVal = R.int(3, 18);
      let hVal = R.int(3, 18);
      if (wVal === hVal) hVal += 1;
      const peri = (wVal + hVal) * 2;
      const color = R.pick(['흰색', '하늘', '노랑', '분홍', '초록']);
      const rectW = wVal > hVal ? 140 : 105;
      const rectH = wVal > hVal ? 100 : 125;

      const correct = `$${hVal}$, $2$, $${peri}$`;
      const wrongs = [
        `$${hVal}$, $4$, $${(wVal + hVal) * 4}$`,
        `$${wVal}$, $2$, $${wVal * 4}$`,
        `$${hVal}$, $2$, $${wVal + hVal}$`,
        `$${hVal}$, $2$, $${wVal * hVal}$`,
        `$${wVal}$, $4$, $${peri}$`,
        `$${hVal + 1}$, $2$, $${(wVal + hVal + 1) * 2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '직사각형의 둘레를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPeriGeoE172H',
          input: {
            mode: 'rect',
            w: rectW,
            h: rectH,
            topLabel: wVal + ' cm',
            rightLabel: hVal + ' cm',
            fill: color,
            formula: {
              lines: [
                `(직사각형의 둘레) = (${wVal} + [㉠]) × [㉡]`,
                `= [㉢] (cm)`
              ]
            }
          }
        },
        choices,
        answer,
        solution: `(직사각형의 둘레) $= (\\text{가로} + \\text{세로}) \\times 2 = (${wVal} + ${hVal}) \\times 2 = ${peri}(\\text{cm})$이므로 ㉠은 $${hVal}$, ㉡은 $2$, ㉢은 $${peri}$이다.`
      };
    }
  });

  // 묶음 6, 7, 14: 평행사변형의 둘레 구하기 (번호 8, 9, 10, 11, 12, 25) - 단계 3
  T.push({
    id: 'w51604',
    name: '평행사변형의 둘레 구하기',
    pages: [8, 9, 10, 11, 12, 25],
    level: 3,
    gen(R) {
      const a = R.int(3, 24);
      let b = R.int(3, 24);
      if (a === b) b += 1;
      const ans = (a + b) * 2;
      const style = R.int(0, 2); // 0: 일반 오른쪽, 1: 세로로 긴 기울임, 2: 왼쪽에 치수
      const color = R.pick(['흰색', '하늘', '노랑', '분홍', '초록', '보라']);

      let figInput;
      if (style === 0) {
        figInput = {
          mode: 'para',
          topLabel: a + ' cm',
          rightLabel: b + ' cm',
          fill: color
        };
      } else if (style === 1) {
        figInput = {
          mode: 'para',
          tilted: true,
          topLabel: Math.min(a, b) + ' cm',
          rightLabel: Math.max(a, b) + ' cm',
          fill: color
        };
      } else {
        figInput = {
          mode: 'para',
          topLabel: Math.max(a, b) + ' cm',
          leftLabel: Math.min(a, b) + ' cm',
          fill: color
        };
      }

      return {
        question: '평행사변형의 둘레는 몇 $\\text{cm}$인지 구하세요.',
        figure: {
          tool: 'drawPeriGeoE172H',
          input: figInput
        },
        answer: ans,
        solution: `평행사변형은 마주 보는 두 변의 길이가 같으므로 둘레는 $(${a} + ${b}) \\times 2 = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 8, 13: 마름모의 둘레 구하는 식 완성하기 (번호 13, 14, 15, 24) - 단계 2
  T.push({
    id: 'w51605',
    name: '마름모의 둘레 구하는 식 완성하기',
    pages: [13, 14, 15, 24],
    level: 2,
    gen(R) {
      const s = R.int(3, 25);
      const peri = s * 4;
      const style = R.pick(['normal', 'wide', 'tall']);
      const color = R.pick(['흰색', '하늘', '노랑', '분홍', '초록', '보라']);

      const correct = `$4$, $${peri}$`;
      const wrongs = [
        `$2$, $${s * 2}$`,
        `$4$, $${s + 4}$`,
        `$3$, $${s * 3}$`,
        `$4$, $${s * s}$`,
        `$2$, $${peri}$`,
        `$4$, $${peri + 4}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '마름모의 둘레를 구하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPeriGeoE172H',
          input: {
            mode: 'rhombus',
            style,
            sideLabel: s + ' cm',
            fill: color,
            formula: {
              lines: [
                `(마름모의 둘레) = ${s} × [㉠] = [㉡] (cm)`
              ]
            }
          }
        },
        choices,
        answer,
        solution: `마름모는 네 변의 길이가 모두 같으므로 (마름모의 둘레) $= ${s} \\times 4 = ${peri}(\\text{cm})$이다. 따라서 ㉠은 $4$, ㉡은 $${peri}$이다.`
      };
    }
  });

  // 묶음 9: 정다각형의 둘레를 구하는 식 찾기 (번호 16, 17) - 단계 3
  T.push({
    id: 'w51606',
    name: '정다각형의 둘레를 구하는 식 찾기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const polyList = [
        { sides: 3, name: '정삼각형' },
        { sides: 4, name: '정사각형' },
        { sides: 5, name: '정오각형' },
        { sides: 6, name: '정육각형' }
      ];
      const poly = R.pick(polyList);
      const n = poly.sides;
      let s = R.int(4, 19);
      if (s === n) s = n + 7;
      const color = R.pick(['흰색', '하늘', '노랑', '분홍', '초록']);

      const addExpr = Array(n).fill(s).join(' + ');
      const mulCorrect = `${s} \\times ${n}`;
      const powExpr = Array(n).fill(s).join(' \\times ');
      const sqExpr = `${s} \\times ${s}`;
      const wrongMul = `${s} \\times ${n === 3 ? 4 : n - 1}`;

      const items = [
        { key: '가', expr: addExpr, isRight: true },
        { key: '나', expr: n === 4 ? `${s} + ${s}` : sqExpr, isRight: false },
        { key: '다', expr: n <= 4 ? powExpr : wrongMul, isRight: false },
        { key: '라', expr: mulCorrect, isRight: true }
      ];

      const order = R.pick([
        [0, 1, 2, 3],
        [0, 3, 1, 2],
        [1, 0, 2, 3],
        [2, 0, 3, 1]
      ]);

      const keys = ['가', '나', '다', '라'];
      const lines = [];
      const rightKeys = [];
      for (let i = 0; i < 4; i++) {
        const it = items[order[i]];
        lines.push(`${keys[i]}. ${it.expr}`);
        if (it.isRight) rightKeys.push(keys[i]);
      }

      const correct = `${rightKeys[0]}, ${rightKeys[1]}`;
      const allPairs = [
        '가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'
      ].filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, allPairs);

      return {
        question: `${poly.name}의 둘레를 구하는 식으로 옳은 것을 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPeriGeoE172H',
          input: {
            mode: 'regPoly',
            sides: n,
            sideLabel: s + ' cm',
            fill: color,
            formula: {
              lines: [
                `${lines[0]}        ${lines[1]}`,
                `${lines[2]}        ${lines[3]}`
              ]
            }
          }
        },
        choices,
        answer,
        solution: `한 변의 길이가 $${s}\\text{ cm}$인 ${poly.name}의 둘레는 $${addExpr}$ 또는 $${mulCorrect}$으로 구할 수 있으므로 ${correct}이다.`
      };
    }
  });

  // 묶음 10 (18, 20) & 묶음 15 (26): 정사각형의 둘레 구하기 - 단계 2
  T.push({
    id: 'w51607',
    name: '정사각형의 둘레 구하기',
    pages: [18, 20, 26],
    level: 2,
    gen(R) {
      const s = R.int(3, 35);
      const ans = s * 4;
      const color = R.pick(['흰색', '하늘', '노랑', '분홍', '초록', '보라']);
      return {
        question: '정사각형의 둘레는 몇 $\\text{cm}$인지 구하세요.',
        figure: {
          tool: 'drawPeriGeoE172H',
          input: {
            mode: 'square',
            rightLabel: s + ' cm',
            fill: color
          }
        },
        answer: ans,
        solution: `정사각형은 네 변의 길이가 모두 같으므로 둘레는 $${s} \\times 4 = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 10 (19): 정다각형 모양 물건의 둘레 구하기 - 단계 2
  T.push({
    id: 'w51608',
    name: '정다각형 모양의 둘레 구하기 (문장제)',
    pages: [19],
    level: 2,
    gen(R) {
      const polys = [
        { name: '정삼각형', sides: 3 },
        { name: '정사각형', sides: 4 },
        { name: '정오각형', sides: 5 },
        { name: '정육각형', sides: 6 },
        { name: '정칠각형', sides: 7 },
        { name: '정팔각형', sides: 8 }
      ];
      const objects = [
        { obj: '울타리', unit: 'm' },
        { obj: '화단', unit: 'm' },
        { obj: '정자', unit: 'm' },
        { obj: '산책로', unit: 'm' },
        { obj: '액자', unit: 'cm' },
        { obj: '표지판', unit: 'cm' },
        { obj: '쟁반', unit: 'cm' }
      ];
      const p = R.pick(polys);
      const o = R.pick(objects);
      const s = R.int(4, 25);
      const ans = s * p.sides;

      const correct = `$${ans}\\text{ ${o.unit}}$`;
      const wrongs = [
        `$${s * (p.sides - 1)}\\text{ ${o.unit}}$`,
        `$${s * (p.sides + 1)}\\text{ ${o.unit}}$`,
        `$${s * (p.sides + 2)}\\text{ ${o.unit}}$`,
        `$${s + p.sides}\\text{ ${o.unit}}$`,
        `$${ans + 10}\\text{ ${o.unit}}$`,
        `$${Math.max(1, ans - 5)}\\text{ ${o.unit}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `한 변의 길이가 $${s}\\text{ ${o.unit}}$인 ${p.name} 모양의 ${o.obj}${H.josa(o.obj, '이가')} 있습니다. 이 ${o.obj}의 둘레는 몇 $\\text{${o.unit}}$인지 고르세요.`,
        choices,
        answer,
        solution: `한 변의 길이가 $${s}\\text{ ${o.unit}}$인 ${p.name}은 변이 $${p.sides}$개이므로 둘레는 $${s} \\times ${p.sides} = ${ans}(\\text{${o.unit}})$이다.`
      };
    }
  });

  // 묶음 11: 정다각형의 둘레 비교하기 (번호 21, 22) - 단계 3
  T.push({
    id: 'w51609',
    name: '정다각형의 둘레 비교하기 (3단계)',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const polyMap = {
        3: '정삼각형',
        4: '정사각형',
        5: '정오각형',
        6: '정육각형',
        7: '정칠각형',
        8: '정팔각형',
        9: '정구각형'
      };
      const sidesArr = R.sample([3, 4, 5, 6, 7, 8, 9], 3);
      let s0 = R.int(7, 25);
      let s1 = R.int(7, 25);
      let s2 = R.int(7, 25);

      let p0 = s0 * sidesArr[0];
      let p1 = s1 * sidesArr[1];
      let p2 = s2 * sidesArr[2];
      while (p0 === p1 || p1 === p2 || p0 === p2) {
        s1 += 1;
        s2 += 2;
        p0 = s0 * sidesArr[0];
        p1 = s1 * sidesArr[1];
        p2 = s2 * sidesArr[2];
      }

      const askShort = R.int(0, 1) === 0;
      const items = [
        { key: '가', s: s0, n: sidesArr[0], p: p0 },
        { key: '나', s: s1, n: sidesArr[1], p: p1 },
        { key: '다', s: s2, n: sidesArr[2], p: p2 }
      ];

      const sorted = items.slice().sort((a, b) => (askShort ? a.p - b.p : b.p - a.p));
      const correct = `${sorted[0].key}, ${sorted[1].key}, ${sorted[2].key}`;
      const allPerms = [
        '가, 나, 다',
        '가, 다, 나',
        '나, 가, 다',
        '나, 다, 가',
        '다, 가, 나',
        '다, 나, 가'
      ].filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, allPerms);

      const dirText = askShort ? '짧은' : '긴';
      return {
        question: `도형의 둘레가 ${dirText} 것부터 차례로 기호를 바르게 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawQuadBoxE138H',
          input: {
            lines: [
              `가. 한 변의 길이가 ${items[0].s} cm인 ${polyMap[items[0].n]}`,
              `나. 한 변의 길이가 ${items[1].s} cm인 ${polyMap[items[1].n]}`,
              `다. 한 변의 길이가 ${items[2].s} cm인 ${polyMap[items[2].n]}`
            ]
          }
        },
        choices,
        answer,
        solution: `가의 둘레는 $${items[0].s} \\times ${items[0].n} = ${items[0].p}(\\text{cm})$, 나의 둘레는 $${items[1].s} \\times ${items[1].n} = ${items[1].p}(\\text{cm})$, 다의 둘레는 $${items[2].s} \\times ${items[2].n} = ${items[2].p}(\\text{cm})$이므로 둘레가 ${dirText} 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 12: 직사각형의 둘레 구하는 공식 이해하기 (번호 23) - 단계 3
  T.push({
    id: 'w51610',
    name: '직사각형의 둘레 구하는 공식 알기',
    pages: [23],
    level: 3,
    gen(R) {
      const variant = R.int(0, 3);
      const color = R.pick(['흰색', '하늘', '노랑', '분홍', '초록']);
      let lines, correct, wrongs, sol;

      if (variant === 0) {
        lines = [
          '(직사각형의 둘레)',
          '= (가로) + ([㉠]) + (가로) + (세로)',
          '= {(가로) + ([㉡])} × [㉢]'
        ];
        correct = '세로, 세로, $2$';
        wrongs = [
          '세로, 가로, $2$',
          '가로, 세로, $2$',
          '세로, 세로, $4$',
          '가로, 가로, $4$'
        ];
        sol = '(직사각형의 둘레) $= (\\text{가로}) + (\\text{세로}) + (\\text{가로}) + (\\text{세로}) = \\lbrace (\\text{가로}) + (\\text{세로}) \\rbrace \\times 2$이므로 ㉠은 세로, ㉡은 세로, ㉢은 $2$이다.';
      } else if (variant === 1) {
        lines = [
          '(직사각형의 둘레)',
          '= ([㉠]) + (세로) + (가로) + (세로)',
          '= {([㉡]) + (세로)} × [㉢]'
        ];
        correct = '가로, 가로, $2$';
        wrongs = [
          '세로, 가로, $2$',
          '가로, 세로, $2$',
          '가로, 가로, $4$',
          '세로, 세로, $4$'
        ];
        sol = '(직사각형의 둘레) $= (\\text{가로}) + (\\text{세로}) + (\\text{가로}) + (\\text{세로}) = \\lbrace (\\text{가로}) + (\\text{세로}) \\rbrace \\times 2$이므로 ㉠은 가로, ㉡은 가로, ㉢은 $2$이다.';
      } else if (variant === 2) {
        lines = [
          '(직사각형의 둘레)',
          '= (가로) + (세로) + ([㉠]) + (세로)',
          '= (가로) × [㉡] + (세로) × [㉢]'
        ];
        correct = '가로, $2$, $2$';
        wrongs = [
          '세로, $2$, $2$',
          '가로, $4$, $4$',
          '세로, $2$, $4$',
          '가로, $2$, $4$'
        ];
        sol = '(직사각형의 둘레) $= (\\text{가로}) + (\\text{세로}) + (\\text{가로}) + (\\text{세로}) = (\\text{가로}) \\times 2 + (\\text{세로}) \\times 2$이므로 ㉠은 가로, ㉡은 $2$, ㉢은 $2$이다.';
      } else {
        lines = [
          '(직사각형의 둘레)',
          '= (가로) × 2 + ([㉠]) × [㉡]',
          '= {(가로) + (세로)} × [㉢]'
        ];
        correct = '세로, $2$, $2$';
        wrongs = [
          '가로, $2$, $2$',
          '세로, $2$, $4$',
          '세로, $4$, $2$',
          '가로, $4$, $4$'
        ];
        sol = '(직사각형의 둘레) $= (\\text{가로}) \\times 2 + (\\text{세로}) \\times 2 = \\lbrace (\\text{가로}) + (\\text{세로}) \\rbrace \\times 2$이므로 ㉠은 세로, ㉡은 $2$, ㉢은 $2$이다.';
      }

      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '직사각형의 둘레를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPeriGeoE172H',
          input: {
            mode: 'rect',
            w: 145,
            h: 95,
            topLabel: '가로',
            botLabel: '가로',
            leftLabel: '세로',
            rightLabel: '세로',
            fill: color,
            formula: { lines }
          }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 16: 정다각형의 둘레 비교하기 (번호 27, 28) - 단계 4
  T.push({
    id: 'w51611',
    name: '정다각형의 둘레 비교하기 (4단계)',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const polyMap = {
        3: '정삼각형',
        4: '정사각형',
        5: '정오각형',
        6: '정육각형',
        7: '정칠각형',
        8: '정팔각형',
        9: '정구각형'
      };
      const sidesArr = R.sample([4, 5, 6, 7, 8, 9], 3);
      let s0 = R.int(9, 27);
      let s1 = R.int(9, 27);
      let s2 = R.int(9, 27);

      let p0 = s0 * sidesArr[0];
      let p1 = s1 * sidesArr[1];
      let p2 = s2 * sidesArr[2];
      while (p0 === p1 || p1 === p2 || p0 === p2) {
        s1 += 1;
        s2 += 2;
        p0 = s0 * sidesArr[0];
        p1 = s1 * sidesArr[1];
        p2 = s2 * sidesArr[2];
      }

      const askShort = R.int(0, 1) === 0;
      const items = [
        { key: '가', s: s0, n: sidesArr[0], p: p0 },
        { key: '나', s: s1, n: sidesArr[1], p: p1 },
        { key: '다', s: s2, n: sidesArr[2], p: p2 }
      ];

      const sorted = items.slice().sort((a, b) => (askShort ? a.p - b.p : b.p - a.p));
      const correct = `${sorted[0].key}, ${sorted[1].key}, ${sorted[2].key}`;
      const allPerms = [
        '가, 나, 다',
        '가, 다, 나',
        '나, 가, 다',
        '나, 다, 가',
        '다, 가, 나',
        '다, 나, 가'
      ].filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, allPerms);

      const dirText = askShort ? '짧은' : '긴';
      return {
        question: `도형의 둘레가 ${dirText} 것부터 차례로 기호를 바르게 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawQuadBoxE138H',
          input: {
            lines: [
              `가. 한 변의 길이가 ${items[0].s} cm인 ${polyMap[items[0].n]}`,
              `나. 한 변의 길이가 ${items[1].s} cm인 ${polyMap[items[1].n]}`,
              `다. 한 변의 길이가 ${items[2].s} cm인 ${polyMap[items[2].n]}`
            ]
          }
        },
        choices,
        answer,
        solution: `가의 둘레는 $${items[0].s} \\times ${items[0].n} = ${items[0].p}(\\text{cm})$, 나의 둘레는 $${items[1].s} \\times ${items[1].n} = ${items[1].p}(\\text{cm})$, 다의 둘레는 $${items[2].s} \\times ${items[2].n} = ${items[2].p}(\\text{cm})$이므로 둘레가 ${dirText} 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 17: 넓이 단위 cm² 읽기 (번호 29, 30) - 단계 2
  T.push({
    id: 'w51612',
    name: '제곱센티미터(cm²) 읽기',
    pages: [29, 30],
    level: 2,
    gen(R) {
      const n = R.int(2, 95);
      const correct = `${n} 제곱센티미터`;
      const wrongs = [
        `${n} 센티미터`,
        `${n} 제곱미터`,
        `${n} 제곱킬로미터`,
        `${n * 2} 제곱센티미터`,
        `${n * 10} 제곱센티미터`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '주어진 넓이를 <보기>와 같이 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawUnitBoxE172H',
          input: {
            mode: 'readExample',
            exLeft: '1 cm²',
            exRight: '1 제곱센티미터',
            target: `${n} cm²`
          }
        },
        choices,
        answer,
        solution: `$1\\text{ cm}^2$는 $1$ 제곱센티미터라고 읽으므로 $${n}\\text{ cm}^2$는 ${n} 제곱센티미터라고 읽는다.`
      };
    }
  });

  // 묶음 18: 1 cm² 모눈의 수로 직사각형의 넓이 구하기 (번호 31, 32) - 단계 3
  T.push({
    id: 'w51613',
    name: '1 cm²의 개수로 직사각형의 넓이 구하기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const w = R.int(3, 8);
      const h = R.int(2, 5);
      const area = w * h;
      const cols = w + 3;
      const rows = h + 2;
      const label = R.pick(['가', '나', '다', '라']);
      const color = R.pick(['초록', '파랑', '분홍', '노랑', '보라']);

      const correct = `$${area}$, $${area}$`;
      const peri = (w + h) * 2;
      const wrongs = [
        `$${peri}$, $${peri}$`,
        `$${area}$, $${peri}$`,
        `$${peri}$, $${area}$`,
        `$${w + h}$, $${w + h}$`,
        `$${area + w}$, $${area + w}$`,
        `$${Math.max(1, area - h)}$, $${Math.max(1, area - h)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `직사각형 ${label}의 넓이를 구하려고 합니다. 그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawAreaGridE173H',
          input: {
            cols,
            rows,
            unitPos: 'topLeft',
            rects: [{ label, color, c: 2, r: 1, w, h }],
            footerBox: [
              `직사각형 ${label}에 있는 [1 cm²]의 수 : [㉠]개`,
              `→ 직사각형 ${label}의 넓이 : [㉡] cm²`
            ]
          }
        },
        choices,
        answer,
        solution: `직사각형 ${label}에 있는 $1\\text{ cm}^2$는 $${w} \\times ${h} = ${area}$(개)이므로 직사각형 ${label}의 넓이는 $${area}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 19: 모눈종이 위의 직사각형 가, 나, 다의 넓이 구하기 (번호 33, 34) - 단계 3
  T.push({
    id: 'w51614',
    name: '모눈종이 위 여러 직사각형의 넓이 구하기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      // 가: c=1..1+w1 (w1 in 2..3, h1 in 3..5)
      // 나: c=5..5+w2 (w2 in 3..6, h2 in 1..2)
      // 다: c=12..12+w3 (w3 in 1..2, h3 in 4..7)
      const w1 = R.int(2, 3);
      const h1 = R.int(3, 5);
      const w2 = R.int(3, 5);
      const h2 = R.int(1, 2);
      const w3 = R.int(1, 2);
      const h3 = R.int(4, 6);

      const a1 = w1 * h1;
      const a2 = w2 * h2;
      const a3 = w3 * h3;

      const color = R.pick(['분홍', '초록', '노랑', '파랑', '보라']);

      const correct = `가: $${a1}\\text{ cm}^2$, 나: $${a2}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`;
      const p1 = (w1 + h1) * 2;
      const p2 = (w2 + h2) * 2;
      const p3 = (w3 + h3) * 2;
      const wrongs = [
        `가: $${p1}\\text{ cm}^2$, 나: $${p2}\\text{ cm}^2$, 다: $${p3}\\text{ cm}^2$`,
        `가: $${a1 + 2}\\text{ cm}^2$, 나: $${a2}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`,
        `가: $${a1}\\text{ cm}^2$, 나: $${a2 + 2}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`,
        `가: $${a1}\\text{ cm}^2$, 나: $${a2}\\text{ cm}^2$, 다: $${a3 + 2}\\text{ cm}^2$`,
        `가: $${a2}\\text{ cm}^2$, 나: $${a1}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '도형 가, 나, 다의 넓이를 각각 바르게 구한 것을 고르세요.',
        figure: {
          tool: 'drawAreaGridE173H',
          input: {
            cols: 15,
            rows: 8,
            unitPos: 'topLeft',
            rects: [
              { label: '가', color, c: 1, r: 2, w: w1, h: h1 },
              { label: '나', color, c: 5, r: 4, w: w2, h: h2 },
              { label: '다', color, c: 12, r: 1, w: w3, h: h3 }
            ]
          }
        },
        choices,
        answer,
        solution: `도형 가의 넓이는 $${w1} \\times ${h1} = ${a1}(\\text{cm}^2)$, 도형 나의 넓이는 $${w2} \\times ${h2} = ${a2}(\\text{cm}^2)$, 도형 다의 넓이는 $${w3} \\times ${h3} = ${a3}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 20: 모눈종이 위의 두 도형 넓이의 차 구하기 (번호 35, 36) - 단계 4
  T.push({
    id: 'w51615',
    name: '모눈종이 위 두 도형의 넓이 비교하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      // 가 모양 후보 (c: 1..5, r: 1..5 안에서 셀 구성)
      const leftShapes = [
        // ㄷ자 모양 (3x3 = 9 에서 오른쪽 가운데 1칸 뺌 = 8)
        [[2,1],[3,1],[4,1],[2,2],[3,2],[2,3],[3,3],[4,3]],
        // 큰 ㄷ자 (4x3 = 12 에서 양쪽 2칸 뺌 = 10)
        [[2,1],[3,1],[4,1],[5,1],[3,2],[4,2],[2,3],[3,3],[4,3],[5,3]],
        // 가운데 구멍 뚫린 모양 (4x4=16 에서 2칸 뺌 = 14)
        [[2,1],[3,1],[4,1],[5,1],[2,2],[5,2],[2,3],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4],[5,4]],
        // 십자+직사각형 (11칸)
        [[2,1],[3,1],[4,1],[2,2],[3,2],[4,2],[5,2],[2,3],[3,3],[4,3],[3,4]],
        // ㄱ자 두꺼운 모양 (12칸)
        [[2,1],[3,1],[4,1],[5,1],[2,2],[3,2],[4,2],[5,2],[2,3],[3,3],[2,4],[3,4]],
        // ㅗ 모양 (9칸)
        [[3,1],[4,1],[2,2],[3,2],[4,2],[5,2],[2,3],[3,3],[4,3]],
        // ㅁ 모양 일부 (13칸)
        [[2,1],[3,1],[4,1],[5,1],[2,2],[3,2],[5,2],[2,3],[3,3],[4,3],[5,3],[2,4],[3,4]],
        // H 모양 (10칸)
        [[2,1],[5,1],[2,2],[3,2],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3]]
      ];

      // 나 모양 후보 (c: 7..11, r: 1..5 안에서 셀 구성, 넓이는 가보다 작게 5~9칸)
      const rightShapes = [
        // 계단 모양 (1+2+3 = 6칸)
        [[8,1],[8,2],[9,2],[8,3],[9,3],[10,3]],
        // 계단 모양 (2+2+3 = 7칸)
        [[8,1],[9,1],[8,2],[9,2],[8,3],[9,3],[10,3]],
        // 번개 모양 (8칸)
        [[8,1],[9,1],[8,2],[9,2],[10,2],[8,3],[9,3],[10,3],[10,4]],
        // ㄴ자 모양 (5칸)
        [[8,1],[8,2],[8,3],[9,3],[10,3]],
        // ㅜ자 모양 (6칸)
        [[8,1],[9,1],[10,1],[9,2],[9,3],[9,4]],
        // ㅓ자 모양 (7칸)
        [[10,1],[8,2],[9,2],[10,2],[9,3],[10,3],[10,4]],
        // 작은 계단 (5칸)
        [[8,2],[8,3],[9,3],[9,4],[10,4]]
      ];

      let sL = R.pick(leftShapes);
      let sR = R.pick(rightShapes);
      while (sL.length <= sR.length) {
        sL = R.pick(leftShapes);
        sR = R.pick(rightShapes);
      }

      const areaA = sL.length;
      const areaB = sR.length;
      const diff = areaA - areaB;
      const colorA = R.pick(['파랑', '초록', '보라', '분홍', '노랑']);
      let colorB = R.pick(['파랑', '초록', '보라', '분홍', '노랑']);
      if (colorA === colorB) colorB = colorA === '초록' ? '파랑' : '초록';

      return {
        question: '도형 가의 넓이는 도형 나의 넓이보다 몇 $\\text{cm}^2$ 더 넓은지 구하세요.',
        figure: {
          tool: 'drawAreaGridE173H',
          input: {
            cols: 13,
            rows: 6,
            unitPos: 'topLeft',
            shapes: [
              { label: '가', color: colorA, cells: sL },
              { label: '나', color: colorB, cells: sR }
            ]
          }
        },
        answer: diff,
        solution: `$1\\text{ cm}^2$가 도형 가는 $${areaA}$개이므로 $${areaA}\\text{ cm}^2$이고, 도형 나는 $${areaB}$개이므로 $${areaB}\\text{ cm}^2$이다. 따라서 도형 가는 도형 나보다 넓이가 $${areaA} - ${areaB} = ${diff}(\\text{cm}^2)$ 더 넓다.`
      };
    }
  });

  // 묶음 21: 넓이 단위 m² 읽기 (번호 37, 38) - 단계 2
  T.push({
    id: 'w51616',
    name: '제곱미터(m²) 읽기',
    pages: [37, 38],
    level: 2,
    gen(R) {
      const n = R.int(2, 95);
      const correct = `${n} 제곱미터`;
      const wrongs = [
        `${n} 미터`,
        `${n} 제곱센티미터`,
        `${n} 제곱킬로미터`,
        `${n * 100} 제곱미터`,
        `${n * 10} 제곱센티미터`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '주어진 넓이를 <보기>와 같이 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawUnitBoxE172H',
          input: {
            mode: 'readExample',
            exLeft: '1 m²',
            exRight: '1 제곱미터',
            target: `${n} m²`
          }
        },
        choices,
        answer,
        solution: `$1\\text{ m}^2$는 $1$ 제곱미터라고 읽으므로 $${n}\\text{ m}^2$는 ${n} 제곱미터라고 읽는다.`
      };
    }
  });

  // 묶음 22, 23: 넓이 단위 km² 읽기 (번호 39, 40) - 단계 2
  T.push({
    id: 'w51617',
    name: '제곱킬로미터(km²) 읽기',
    pages: [39, 40],
    level: 2,
    gen(R) {
      const n = R.int(1, 95);
      const correct = `${n} 제곱킬로미터`;
      const wrongs = [
        `${n} 킬로미터`,
        `${n} 제곱미터`,
        `${n} 제곱센티미터`,
        `${n * 10} 제곱킬로미터`,
        `${n * 1000} 제곱미터`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '주어진 넓이를 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawUnitBoxE172H',
          input: {
            mode: 'singleBox',
            lines: [`${n} km²`]
          }
        },
        choices,
        answer,
        solution: `$1\\text{ km}^2$는 $1$ 제곱킬로미터라고 읽으므로 $${n}\\text{ km}^2$는 ${n} 제곱킬로미터라고 읽는다.`
      };
    }
  });

  // 묶음 24: 1 m²와 1 cm²의 관계 (단위 변환) (번호 41, 42, 43) - 단계 3
  T.push({
    id: 'w51618',
    name: 'm²와 cm² 사이의 단위 바꾸기',
    pages: [41, 42, 43],
    level: 3,
    gen(R) {
      const a = R.int(2, 19);
      let b = R.int(2, 19);
      if (a === b) b += 1;

      const aCm2 = a * 10000;
      const bCm2 = b * 10000;

      const correct = `$${aCm2}$, $${b}$`;
      const wrongs = [
        `$${a * 100}$, $${b * 100}$`,
        `$${a * 1000}$, $${b * 10}$`,
        `$${a * 100}$, $${b}$`,
        `$${aCm2}$, $${b * 100}$`,
        `$${a * 1000}$, $${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $' + a + '\\text{ m}^2 = $ ㉠ $\\text{cm}^2$\n(2) $' + bCm2 + '\\text{ cm}^2 = $ ㉡ $\\text{m}^2$',
        choices,
        answer,
        solution: `$1\\text{ m}^2 = 10000\\text{ cm}^2$이므로 $${a}\\text{ m}^2 = ${aCm2}\\text{ cm}^2$이고, $${bCm2}\\text{ cm}^2 = ${b}\\text{ m}^2$이다.`
      };
    }
  });

  return {
    unit: 'w516',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const r = H.norm(t.gen(H.rng(seed)));
      const I = r.figure && r.figure.tool === 'drawPeriGeoE172H' ? r.figure.input : null;
      if (I) {
        if (I.mode === 'rect' && I.leftLabel && !I.rightLabel && I.leftLabel !== '세로') { I.rightLabel = I.leftLabel; delete I.leftLabel; }
        if (I.formula && Array.isArray(I.formula.lines)) I.formula.lines = I.formula.lines.map(x => x.replace(/\\times/g, '×'));
      }
      return r;
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w516',e)}}
