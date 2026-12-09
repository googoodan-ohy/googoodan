// ---- w519
if(!CALLS['w519']){CALLS['w519']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['하늘', '파랑', '초록', '노랑', '분홍', '보라', '주황'];

  // 묶음 1: 문항 1, 2 (3단계) - 넓이가 더 넓은 평행사변형 찾기
  T.push({
    id: 'w51901',
    name: '평행사변형의 넓이 비교하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      let b1, h1, b2, h2, a1, a2;
      do {
        b1 = R.int(6, 15);
        h1 = R.int(4, 12);
        b2 = R.int(5, 14);
        h2 = R.int(5, 15);
        a1 = b1 * h1;
        a2 = b2 * h2;
      } while (a1 === a2 || (b1 === b2 && h1 === h2));

      const c1 = R.pick(COLORS);
      const c2 = R.pick(COLORS.filter(x => x !== c1));
      const askLarger = R.int(0, 1) === 1;
      const ans = askLarger ? (a1 > a2 ? '가' : '나') : (a1 < a2 ? '가' : '나');

      const figure = {
        tool: 'drawAreaPanelsE175H',
        input: {
          mode: 'pairGeo',
          layout: 'lr',
          items: [
            {
              label: '가',
              geo: {
                w: 190, h: 155,
                polys: [{ pts: [[55, 35], [160, 35], [130, 115], [25, 115]], fill: c1 }],
                lines: [{ a: [55, 35], b: [55, 115], dashed: true }],
                rightAngles: [{ v: [55, 115], p: [55, 35], q: [130, 115] }],
                dims: [
                  { a: [55, 35], b: [160, 35], label: b1 + ' cm', bulge: -18 },
                  { a: [55, 35], b: [55, 115], label: h1 + ' cm', bulge: 20 }
                ]
              }
            },
            {
              label: '나',
              geo: {
                w: 190, h: 155,
                polys: [{ pts: [[55, 20], [115, 20], [90, 125], [30, 125]], fill: c2 }],
                lines: [{ a: [90, 20], b: [90, 125], dashed: true }],
                rightAngles: [{ v: [90, 125], p: [90, 20], q: [30, 125] }],
                dims: [
                  { a: [30, 125], b: [90, 125], label: b2 + ' cm', bulge: 18 },
                  { a: [90, 20], b: [90, 125], label: h2 + ' cm', bulge: 24 }
                ]
              }
            }
          ]
        }
      };

      const ch = H.choices(R, ans, ['가', '나', '같다', '알 수 없다', '가와 나']);
      return {
        question: `넓이가 더 ${askLarger ? '큰' : '작은'} 평행사변형의 기호를 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `가의 넓이는 $${b1} \\times ${h1} = ${a1}\\text{ (cm}^2\\text{)}$이고, 나의 넓이는 $${b2} \\times ${h2} = ${a2}\\text{ (cm}^2\\text{)}$이므로 넓이가 더 ${askLarger ? '큰' : '작은'} 평행사변형은 ${ans}이다.`
      };
    }
  });

  // 묶음 2: 문항 3, 4, 5, 6 (4단계) - 평행사변형의 넓이가 주어질 때 밑변 또는 높이 구하기
  T.push({
    id: 'w51902',
    name: '평행사변형의 밑변 또는 높이 구하기',
    pages: [3, 4, 5, 6],
    level: 4,
    gen(R) {
      const b = R.int(6, 20);
      const h = R.int(6, 20);
      const area = b * h;
      const style = R.int(0, 2);
      const color = R.pick(COLORS);
      let figure, ans, sol;

      if (style === 0) {
        // 세로로 선 평행사변형 (문항 3, 5 꼴)
        ans = h;
        sol = `(평행사변형의 높이) $= ${area} \\div ${b} = ${h}\\text{ (cm)}$이다.`;
        figure = {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 320, h: 210,
            polys: [{ pts: [[100, 20], [185, 55], [185, 165], [100, 130]], fill: color }],
            lines: [
              { p1: [100, 130], p2: [100, 165], dashed: true },
              { p1: [100, 165], p2: [185, 165], dashed: true }
            ],
            rightAngles: [{ v: [100, 165], p: [100, 130], q: [185, 165] }],
            dims: [
              { p1: [185, 55], p2: [185, 165], label: b + ' cm', bulge: 26 },
              { p1: [100, 165], p2: [185, 165], label: '[□] cm', bulge: 24 }
            ]
          }
        };
      } else if (style === 1) {
        // 밑변을 구하는 가로형 (문항 4 꼴)
        ans = b;
        sol = `(평행사변형의 밑변의 길이) $= ${area} \\div ${h} = ${b}\\text{ (cm)}$이다.`;
        figure = {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 340, h: 185,
            polys: [{ pts: [[105, 35], [270, 35], [230, 140], [65, 140]], fill: color }],
            lines: [{ p1: [105, 35], p2: [105, 140], dashed: true }],
            rightAngles: [{ v: [105, 140], p: [105, 35], q: [230, 140] }],
            dims: [
              { p1: [105, 35], p2: [105, 140], label: h + ' cm', bulge: -24 },
              { p1: [65, 140], p2: [230, 140], label: '[□] cm', bulge: 24 }
            ]
          }
        };
      } else {
        // 높이를 구하는 가로형 (문항 6 꼴)
        ans = h;
        sol = `(평행사변형의 높이) $= ${area} \\div ${b} = ${h}\\text{ (cm)}$이다.`;
        figure = {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 340, h: 185,
            polys: [{ pts: [[110, 30], [230, 30], [195, 135], [75, 135]], fill: color }],
            lines: [{ p1: [150, 30], p2: [150, 135], dashed: true }],
            rightAngles: [{ v: [150, 135], p: [150, 30], q: [75, 135] }],
            dims: [
              { p1: [75, 135], p2: [195, 135], label: b + ' cm', bulge: 22 },
              { p1: [150, 30], p2: [150, 135], label: '[□] cm', bulge: 28 }
            ]
          }
        };
      }

      return {
        question: `평행사변형의 넓이가 $${area}\\text{ cm}^2$일 때, □ 안에 알맞은 수를 쓰세요.`,
        figure,
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 3: 문항 7, 8 (3단계) - 삼각형의 밑변과 높이를 바르게/잘못 표시한 학생 찾기
  T.push({
    id: 'w51903',
    name: '삼각형의 밑변과 높이 바르게 표시하기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const names = R.sample(['기영', '민정', '균상', '병헌', '지민', '현우', '서연', '도윤'], 2);
      const n1 = names[0];
      const n2 = names[1];
      const leftIsCorrect = R.int(0, 1) === 1;
      const askWrong = R.int(0, 1) === 1;
      const correctType = R.int(0, 1);
      const wrongType = R.int(0, 1);

      const makeCorrectGeo = (t) => {
        if (t === 0) {
          return {
            w: 170, h: 145,
            polys: [{ pts: [[55, 25], [55, 110], [125, 110]], fill: '흰색' }],
            rightAngles: [{ v: [55, 110], p: [55, 25], q: [125, 110] }],
            dims: [
              { a: [55, 110], b: [125, 110], label: '밑변', bulge: 18 },
              { a: [55, 25], b: [55, 110], label: '높이', bulge: -20 }
            ]
          };
        }
        return {
          w: 170, h: 145,
          polys: [{ pts: [[115, 25], [45, 110], [115, 110]], fill: '흰색' }],
          rightAngles: [{ v: [115, 110], p: [115, 25], q: [45, 110] }],
          dims: [
            { a: [45, 110], b: [115, 110], label: '밑변', bulge: 18 },
            { a: [115, 25], b: [115, 110], label: '높이', bulge: 20 }
          ]
        };
      };

      const makeWrongGeo = (t) => {
        if (t === 0) {
          // 꼭짓점에서 밑변에 수직이 아닌 선을 높이로 표시
          return {
            w: 170, h: 145,
            polys: [{ pts: [[50, 25], [40, 115], [135, 95]], fill: '흰색' }],
            lines: [{ a: [50, 25], b: [92, 104], dashed: true }],
            dims: [
              { a: [40, 115], b: [135, 95], label: '밑변', bulge: 18 },
              { a: [50, 25], b: [92, 104], label: '높이', bulge: 18 }
            ]
          };
        }
        // 마주 보는 꼭짓점이 아닌 변 중간에서 수선을 그음
        return {
          w: 170, h: 145,
          polys: [{ pts: [[65, 25], [40, 115], [135, 95]], fill: '흰색' }],
          lines: [{ a: [52, 72], b: [135, 95], dashed: true }],
          rightAngles: [{ v: [52, 72], p: [65, 25], q: [135, 95] }],
          dims: [
            { a: [40, 115], b: [65, 25], label: '밑변', bulge: -18 },
            { a: [52, 72], b: [135, 95], label: '높이', bulge: -16 }
          ]
        };
      };

      const leftGeo = leftIsCorrect ? makeCorrectGeo(correctType) : makeWrongGeo(wrongType);
      const rightGeo = leftIsCorrect ? makeWrongGeo(wrongType) : makeCorrectGeo(correctType);

      const ansName = askWrong
        ? (leftIsCorrect ? n2 : n1)
        : (leftIsCorrect ? n1 : n2);

      const figure = {
        tool: 'drawAreaPanelsE175H',
        input: {
          mode: 'pairGeo',
          layout: 'lr',
          items: [
            { label: n1, geo: leftGeo },
            { label: n2, geo: rightGeo }
          ]
        }
      };

      const ch = H.choices(R, ansName, [n1, n2, `${n1}, ${n2}`, '없다', '모두 바르다']);
      return {
        question: `${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '이가')} 다음과 같이 삼각형을 그리고 밑변과 높이를 표시하였습니다. 밑변과 높이를 ${askWrong ? '잘못' : '바르게'} 표시한 학생은 누구인지 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `삼각형에서 밑변과 마주 보는 꼭짓점에서 밑변에 수직으로 그은 선분의 길이가 높이이므로 ${askWrong ? '잘못' : '바르게'} 표시한 학생은 ${ansName}이다.`
      };
    }
  });

  // 묶음 4: 문항 9, 10 (3단계) - 삼각형을 잘라 평행사변형으로 만들어 넓이 구하기
  T.push({
    id: 'w51904',
    name: '삼각형을 평행사변형으로 바꾸어 넓이 구하기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const b = R.int(3, 6);
      const h = R.pick([2, 4]);
      const halfH = h / 2;
      const area = (b * h) / 2;
      const color = R.pick(COLORS);
      const topX = R.int(2, 1 + b - 1);

      const figure = {
        tool: 'drawGridAreaE174H',
        input: {
          unit: '1 cm²',
          grids: [
            {
              cols: 8, rows: 5, cell: 24,
              polys: [{ pts: [[topX, 4 - h], [1, 4], [1 + b, 4]], fill: color }],
              lines: [
                { p1: [1, 4 - halfH], p2: [1 + b, 4 - halfH], dashed: true },
                { p1: [topX, 4 - h], p2: [topX, 4], dashed: true }
              ]
            },
            {
              cols: 8, rows: 5, cell: 24,
              polys: [{ pts: [[2, 4 - halfH], [2 + b, 4 - halfH], [1 + b, 4], [1, 4]], fill: color }],
              lines: [{ p1: [2, 4 - halfH], p2: [2, 4], dashed: true }]
            }
          ],
          box: {
            lines: [
              '두 도형의 밑변의 길이가 같고 오른쪽 평행사변형의',
              '높이는 왼쪽 삼각형의 높이의 [㉠]입니다.',
              `따라서 삼각형의 넓이는 ${b} × [㉡] ÷ 2 = [㉢] (cm²)입니다.`
            ],
            fontSize: 14
          }
        }
      };

      const correct = `㉠ 반, ㉡ ${h}, ㉢ ${area}`;
      const wrongs = [
        `㉠ 반, ㉡ ${halfH}, ㉢ ${b * halfH}`,
        `㉠ 두 배, ㉡ ${h}, ㉢ ${area}`,
        `㉠ 두 배, ㉡ ${h}, ㉢ ${b * h}`,
        `㉠ 반, ㉡ ${h}, ㉢ ${b * h}`,
        `㉠ 두 배, ㉡ ${halfH}, ㉢ ${area}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '삼각형의 넓이를 구하는 과정을 그림으로 나타낸 것입니다. ㉠, ㉡, ㉢에 들어갈 답을 순서대로 바르게 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `오른쪽 평행사변형의 높이는 왼쪽 삼각형의 높이의 반이므로 삼각형의 넓이는 $${b} \\times ${h} \\div 2 = ${area}\\text{ (cm}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 5: 문항 11 (2단계) - 둔각삼각형의 넓이 구하기
  T.push({
    id: 'w51905',
    name: '삼각형의 넓이 구하기 (높이가 바깥에 있는 경우)',
    pages: [11],
    level: 2,
    gen(R) {
      const b = R.int(5, 18);
      const h = R.int(3, 9) * 2;
      const area = (b * h) / 2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawAreaGeoE175H',
        input: {
          w: 330, h: 175,
          polys: [{ pts: [[55, 130], [210, 130], [255, 30]], fill: color }],
          lines: [
            { a: [210, 130], b: [255, 130], dashed: true },
            { a: [255, 30], b: [255, 130], dashed: true }
          ],
          rightAngles: [{ v: [255, 130], p: [255, 30], q: [210, 130] }],
          dims: [
            { a: [55, 130], b: [210, 130], label: b + ' cm', bulge: 22 },
            { a: [255, 30], b: [255, 130], label: h + ' cm', bulge: 26 }
          ]
        }
      };

      return {
        question: '삼각형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure,
        answer: area,
        solution: `(삼각형의 넓이) $= ${b} \\times ${h} \\div 2 = ${area}\\text{ (cm}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 6: 문항 12 (3단계) - 여러 방향의 삼각형의 넓이 구하기
  T.push({
    id: 'w51906',
    name: '삼각형의 넓이 구하기',
    pages: [12],
    level: 3,
    gen(R) {
      const b = R.int(5, 16);
      const h = R.int(3, 9) * 2;
      const area = (b * h) / 2;
      const style = R.int(0, 1);
      const color = R.pick(COLORS);
      let figure;

      if (style === 0) {
        // 예각삼각형 (기울어진 모양)
        figure = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 320, h: 180,
            polys: [{ pts: [[195, 25], [70, 110], [225, 135]], fill: color }],
            lines: [{ a: [195, 25], b: [179, 128], dashed: true }],
            rightAngles: [{ v: [179, 128], p: [195, 25], q: [70, 110] }],
            dims: [
              { a: [70, 110], b: [225, 135], label: b + ' cm', bulge: 22 },
              { a: [195, 25], b: [179, 128], label: h + ' cm', bulge: -24 }
            ]
          }
        };
      } else {
        // 위가 밑변인 둔각삼각형
        figure = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 320, h: 185,
            polys: [{ pts: [[70, 40], [160, 40], [215, 150]], fill: color }],
            lines: [
              { a: [160, 40], b: [215, 40], dashed: true },
              { a: [215, 40], b: [215, 150], dashed: true }
            ],
            rightAngles: [{ v: [215, 40], p: [160, 40], q: [215, 150] }],
            dims: [
              { a: [70, 40], b: [160, 40], label: b + ' cm', bulge: -20 },
              { a: [215, 40], b: [215, 150], label: h + ' cm', bulge: 26 }
            ]
          }
        };
      }

      return {
        question: '삼각형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure,
        answer: area,
        solution: `(삼각형의 넓이) $= ${b} \\times ${h} \\div 2 = ${area}\\text{ (cm}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 7: 문항 13, 14 (4단계) - 밑변과 높이가 같은 여러 가지 삼각형의 넓이 비교
  T.push({
    id: 'w51907',
    name: '밑변과 높이가 같은 삼각형의 넓이',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const b = R.int(5, 15);
      const h = R.int(3, 9) * 2;
      const area = (b * h) / 2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawAreaGeoE175H',
        input: {
          w: 340, h: 215,
          polys: [
            { pts: [[135, 125], [205, 125], [105, 30]], fill: color, label: '가', lx: 138, ly: 88 },
            { pts: [[135, 125], [205, 125], [185, 30]], fill: color, label: '나', lx: 175, ly: 75 },
            { pts: [[135, 125], [205, 125], [265, 30]], fill: color, label: '다', lx: 212, ly: 88 }
          ],
          lines: [
            { a: [35, 30], b: [305, 30] },
            { a: [35, 125], b: [305, 125] },
            { a: [75, 30], b: [75, 125], dashed: true }
          ],
          rightAngles: [{ v: [75, 125], p: [75, 30], q: [135, 125] }],
          dims: [
            { a: [75, 30], b: [75, 125], label: h + ' cm', bulge: -24 },
            { a: [135, 125], b: [205, 125], label: b + ' cm', bulge: 20 }
          ],
          botBox: {
            lines: [
              '• 삼각형 가, 나, 다의 넓이는 모두 [㉠] cm²입니다.',
              '• 삼각형은 모양이 서로 다르더라도 밑변과 높이가',
              '  각각 같으면 그 넓이는 [㉡].'
            ]
          }
        }
      };

      const correct = `㉠ ${area}, ㉡ 같습니다`;
      const wrongs = [
        `㉠ ${area}, ㉡ 다릅니다`,
        `㉠ ${b * h}, ㉡ 같습니다`,
        `㉠ ${b * h}, ㉡ 다릅니다`,
        `㉠ ${area + b}, ㉡ 같습니다`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '밑변과 높이가 같은 여러 가지 삼각형의 넓이를 비교하려고 합니다. ㉠, ㉡에 들어갈 답을 순서대로 바르게 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `삼각형 가, 나, 다의 넓이는 모두 $${b} \\times ${h} \\div 2 = ${area}\\text{ (cm}^2\\text{)}$이고, 밑변과 높이가 각각 같으면 넓이는 같다.`
      };
    }
  });

  // 묶음 8: 문항 15 (4단계) - 높이가 같은 두 삼각형에서 한 삼각형의 넓이로 다른 삼각형의 넓이 구하기
  T.push({
    id: 'w51908',
    name: '높이가 같은 두 삼각형의 넓이 구하기',
    pages: [15],
    level: 4,
    gen(R) {
      const b1 = R.int(3, 9);
      let b2;
      do {
        b2 = R.int(6, 16);
      } while (b2 === b1);
      const h = R.int(2, 7) * 2;
      const area1 = (b1 * h) / 2;
      const area2 = (b2 * h) / 2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawAreaGeoE175H',
        input: {
          w: 340, h: 175,
          polys: [
            { pts: [[115, 30], [45, 130], [115, 130]], fill: color },
            { pts: [[115, 30], [115, 130], [285, 130]], fill: color }
          ],
          lines: [{ a: [115, 30], b: [115, 130], dashed: true }],
          rightAngles: [{ v: [115, 130], p: [115, 30], q: [285, 130] }],
          texts: [
            { x: 92, y: 95, text: '가', circle: true },
            { x: 165, y: 95, text: '나', circle: true }
          ],
          dims: [
            { a: [45, 130], b: [115, 130], label: b1 + ' cm', bulge: 20 },
            { a: [115, 130], b: [285, 130], label: b2 + ' cm', bulge: 22 }
          ]
        }
      };

      return {
        question: `삼각형 가의 넓이가 $${area1}\\text{ cm}^2$일 때, 삼각형 나의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure,
        answer: area2,
        solution: `삼각형 가의 높이는 $${area1} \\times 2 \\div ${b1} = ${h}\\text{ (cm)}$이므로 높이가 같은 삼각형 나의 넓이는 $${b2} \\times ${h} \\div 2 = ${area2}\\text{ (cm}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 9 (유형 A): 문항 16 (4단계) - 사다리꼴 2개를 붙인 평행사변형의 넓이와 사다리꼴의 넓이 구하기
  T.push({
    id: 'w51909',
    name: '사다리꼴 2개를 붙여서 넓이 구하기',
    pages: [16],
    level: 4,
    gen(R) {
      const top = R.int(3, 9);
      const bot = R.int(top + 2, 15);
      const h = R.int(2, 6) * 2;
      const paraArea = (top + bot) * h;
      const trapArea = paraArea / 2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawAreaGeoE175H',
        input: {
          w: 340, h: 175,
          polys: [
            { pts: [[85, 40], [150, 40], [205, 130], [45, 130]], fill: color },
            { pts: [[150, 40], [310, 40], [270, 130], [205, 130]], fill: color }
          ],
          lines: [{ a: [120, 40], b: [120, 130], dashed: true }],
          rightAngles: [{ v: [120, 130], p: [120, 40], q: [45, 130] }],
          pts: [
            { x: 85, y: 40, label: 'ㄱ', dx: -10, dy: -6 },
            { x: 45, y: 130, label: 'ㄴ', dx: -10, dy: 8 },
            { x: 205, y: 130, label: 'ㄷ', dx: 0, dy: 14 },
            { x: 270, y: 130, label: 'ㄹ', dx: 10, dy: 8 },
            { x: 310, y: 40, label: 'ㅁ', dx: 10, dy: -6 },
            { x: 150, y: 40, label: 'ㅂ', dx: 0, dy: -10 }
          ],
          dims: [
            { a: [85, 40], b: [150, 40], label: top + ' cm', bulge: -18 },
            { a: [45, 130], b: [205, 130], label: bot + ' cm', bulge: 22 },
            { a: [120, 40], b: [120, 130], label: h + ' cm', bulge: 22 }
          ]
        }
      };

      const askTrap = R.int(0, 1) === 1;
      return {
        question: askTrap
          ? '모양과 크기가 같은 사다리꼴 $2$개를 붙여서 만든 평행사변형입니다. 사다리꼴 ㄱㄴㄷㅂ의 넓이는 몇 $\\text{cm}^2$인지 구하세요.'
          : '모양과 크기가 같은 사다리꼴 $2$개를 붙여서 만든 도형입니다. 평행사변형 ㄱㄴㄹㅁ의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure,
        answer: askTrap ? trapArea : paraArea,
        solution: askTrap
          ? `평행사변형 ㄱㄴㄹㅁ의 넓이가 $(${top} + ${bot}) \\times ${h} = ${paraArea}\\text{ (cm}^2\\text{)}$이므로 사다리꼴 ㄱㄴㄷㅂ의 넓이는 $${paraArea} \\div 2 = ${trapArea}\\text{ (cm}^2\\text{)}$이다.`
          : `평행사변형 ㄱㄴㄹㅁ의 밑변의 길이는 $${top} + ${bot} = ${top + bot}\\text{ (cm)}$이고 높이는 $${h}\\text{ cm}$이므로 넓이는 $${top + bot} \\times ${h} = ${paraArea}\\text{ (cm}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 9 (유형 B): 문항 17 (4단계) - 사다리꼴 2개를 붙인 식의 빈칸 채우기
  T.push({
    id: 'w51910',
    name: '사다리꼴의 넓이를 구하는 과정 알아보기',
    pages: [17],
    level: 4,
    gen(R) {
      const top = R.int(6, 12);
      const bot = R.int(3, top - 2);
      const h = R.int(4, 10);
      const paraArea = (top + bot) * h;
      const trapArea = paraArea / 2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawAreaGeoE175H',
        input: {
          w: 340, h: 245,
          polys: [
            { pts: [[65, 35], [195, 35], [140, 115], [85, 115]], fill: color },
            { pts: [[195, 35], [250, 35], [270, 115], [140, 115]], fill: color }
          ],
          lines: [{ a: [110, 35], b: [110, 115], dashed: true }],
          rightAngles: [{ v: [110, 115], p: [110, 35], q: [140, 115] }],
          pts: [
            { x: 65, y: 35, label: 'ㄱ', dx: -10, dy: -4 },
            { x: 85, y: 115, label: 'ㄴ', dx: -10, dy: 8 },
            { x: 140, y: 115, label: 'ㄷ', dx: 0, dy: 12 },
            { x: 270, y: 115, label: 'ㄹ', dx: 10, dy: 8 },
            { x: 250, y: 35, label: 'ㅁ', dx: 10, dy: -4 },
            { x: 195, y: 35, label: 'ㅂ', dx: 0, dy: -10 }
          ],
          dims: [
            { a: [65, 35], b: [195, 35], label: top + ' cm', bulge: -18 },
            { a: [85, 115], b: [140, 115], label: bot + ' cm', bulge: 18 },
            { a: [110, 35], b: [110, 115], label: h + ' cm', bulge: 22 }
          ],
          botBox: {
            lines: [
              `• (사각형 ㄱㄴㄹㅁ의 넓이) = (${top} + ${bot}) × [㉠] = [㉡] (cm²)`,
              '• (사다리꼴 ㄱㄴㄷㅂ의 넓이) = (사각형 ㄱㄴㄹㅁ의 넓이) ÷ 2',
              '  = [㉢] (cm²)'
            ]
          }
        }
      };

      const correct = `㉠ ${h}, ㉡ ${paraArea}, ㉢ ${trapArea}`;
      const wrongs = [
        `㉠ ${h}, ㉡ ${trapArea}, ㉢ ${paraArea}`,
        `㉠ ${top + bot}, ㉡ ${paraArea}, ㉢ ${trapArea}`,
        `㉠ ${h}, ㉡ ${paraArea}, ㉢ ${paraArea}`,
        `㉠ ${bot}, ㉡ ${bot * h}, ㉢ ${trapArea}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '모양과 크기가 같은 사다리꼴 두 개를 붙여서 만든 도형입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `사각형 ㄱㄴㄹㅁ의 넓이는 $(${top} + ${bot}) \\times ${h} = ${paraArea}\\text{ (cm}^2\\text{)}$이고, 사다리꼴 ㄱㄴㄷㅂ의 넓이는 $${paraArea} \\div 2 = ${trapArea}\\text{ (cm}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 10: 문항 18, 19 (3단계) - 사다리꼴의 넓이 구하기
  T.push({
    id: 'w51911',
    name: '사다리꼴의 넓이 구하기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      const top = R.int(5, 12);
      const bot = R.int(top + 2, 18);
      const h = (top + bot) % 2 === 0 ? R.int(5, 13) : R.int(2, 6) * 2;
      const area = ((top + bot) * h) / 2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawAreaGeoE175H',
        input: {
          w: 330, h: 185,
          polys: [{ pts: [[110, 40], [220, 40], [260, 140], [70, 140]], fill: color }],
          lines: [{ a: [130, 40], b: [130, 140], dashed: true }],
          rightAngles: [{ v: [130, 140], p: [130, 40], q: [260, 140] }],
          dims: [
            { a: [110, 40], b: [220, 40], label: top + ' cm', bulge: -20 },
            { a: [70, 140], b: [260, 140], label: bot + ' cm', bulge: 22 },
            { a: [130, 40], b: [130, 140], label: h + ' cm', bulge: 24 }
          ]
        }
      };

      return {
        question: '사다리꼴의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure,
        answer: area,
        solution: `(사다리꼴의 넓이) $= (${top} + ${bot}) \\times ${h} \\div 2 = ${area}\\text{ (cm}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 11: 문항 20, 21 (4단계) - 실생활 사다리꼴 모양 땅/텃밭의 넓이 구하기
  T.push({
    id: 'w51912',
    name: '사다리꼴 모양 땅의 넓이 구하기',
    pages: [20, 21],
    level: 4,
    gen(R) {
      const top = R.int(7, 15);
      const bot = R.int(top + 2, 21);
      const h = (top + bot) % 2 === 0 ? R.int(4, 11) : R.int(2, 6) * 2;
      const area = ((top + bot) * h) / 2;
      const place = R.pick(['텃밭', '땅', '화단', '논', '공원']);
      const style = R.int(0, 1);
      const color = R.pick(COLORS);
      let figure;

      if (style === 0) {
        figure = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 330, h: 175,
            polys: [{ pts: [[95, 45], [245, 45], [275, 130], [65, 130]], fill: color }],
            lines: [{ a: [95, 45], b: [95, 130], dashed: true }],
            rightAngles: [{ v: [95, 130], p: [95, 45], q: [275, 130] }],
            dims: [
              { a: [95, 45], b: [245, 45], label: top + ' m', bulge: -18 },
              { a: [65, 130], b: [275, 130], label: bot + ' m', bulge: 22 },
              { a: [95, 45], b: [95, 130], label: h + ' m', bulge: -26 }
            ]
          }
        };
      } else {
        figure = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 330, h: 175,
            polys: [{ pts: [[105, 45], [265, 45], [265, 130], [65, 130]], fill: color }],
            rightAngles: [{ v: [265, 130], p: [265, 45], q: [65, 130] }],
            dims: [
              { a: [105, 45], b: [265, 45], label: top + ' m', bulge: -18 },
              { a: [65, 130], b: [265, 130], label: bot + ' m', bulge: 22 },
              { a: [265, 45], b: [265, 130], label: h + ' m', bulge: 24 }
            ]
          }
        };
      }

      return {
        question: `그림과 같은 사다리꼴 모양의 ${place}${H.josa(place, '이가')} 있습니다. 이 ${place}의 넓이는 몇 $\\text{m}^2$인지 구하세요.`,
        figure,
        answer: area,
        solution: `(${place}의 넓이) $= (${top} + ${bot}) \\times ${h} \\div 2 = ${area}\\text{ (m}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 12: 문항 22, 23 (3단계) - 마름모를 삼각형으로 잘라 평행사변형을 만들어 넓이 구하기
  T.push({
    id: 'w51913',
    name: '마름모를 평행사변형으로 바꾸어 넓이 구하기',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const d1 = R.int(4, 12);
      const halfD2 = R.int(4, 12);
      const area = d1 * halfD2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawAreaPanelsE175H',
        input: {
          mode: 'transformGeo',
          left: {
            w: 155, h: 165,
            polys: [
              { pts: [[55, 20], [95, 85], [55, 150], [15, 85]], fill: color },
              { pts: [[95, 85], [135, 150], [55, 150]], fill: '흰색', dashed: true }
            ],
            lines: [
              { a: [15, 85], b: [95, 85], dashed: true },
              { a: [55, 20], b: [55, 150], dashed: true }
            ],
            rightAngles: [{ v: [55, 85], p: [55, 150], q: [15, 85] }],
            dims: [
              { a: [15, 85], b: [95, 85], label: d1 + ' cm', bulge: -14 },
              { a: [55, 85], b: [55, 150], label: halfD2 + ' cm', bulge: 18 }
            ]
          },
          right: {
            w: 155, h: 165,
            polys: [{ pts: [[15, 85], [95, 85], [135, 150], [55, 150]], fill: color }],
            lines: [{ a: [55, 85], b: [55, 150], dashed: true }],
            rightAngles: [{ v: [55, 85], p: [55, 150], q: [15, 85] }],
            dims: [
              { a: [15, 85], b: [95, 85], label: d1 + ' cm', bulge: -16 },
              { a: [55, 85], b: [55, 150], label: halfD2 + ' cm', bulge: 18 }
            ]
          }
        }
      };

      const askRhombus = R.int(0, 1) === 1;
      return {
        question: askRhombus
          ? '마름모를 삼각형으로 잘라서 평행사변형을 만들었습니다. 처음 마름모의 넓이는 몇 $\\text{cm}^2$인지 구하세요.'
          : '마름모를 삼각형으로 잘라서 평행사변형을 만들었습니다. 오른쪽 평행사변형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure,
        answer: area,
        solution: `오른쪽 평행사변형의 밑변의 길이는 $${d1}\\text{ cm}$, 높이는 $${halfD2}\\text{ cm}$이므로 마름모와 평행사변형의 넓이는 모두 $${d1} \\times ${halfD2} = ${area}\\text{ (cm}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 13: 문항 24, 25 (3단계) - 마름모의 넓이 구하기 (한 대각선과 다른 대각선의 반이 주어짐)
  T.push({
    id: 'w51914',
    name: '마름모의 넓이 구하기',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const d1 = R.int(6, 20);
      const halfD2 = R.int(3, 12);
      const d2 = halfD2 * 2;
      const area = d1 * d2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawAreaGeoE175H',
        input: {
          w: 330, h: 175,
          polys: [{ pts: [[165, 30], [285, 88], [165, 146], [45, 88]], fill: color }],
          lines: [
            { a: [45, 88], b: [285, 88], dashed: true },
            { a: [165, 30], b: [165, 146], dashed: true }
          ],
          rightAngles: [{ v: [165, 88], p: [165, 30], q: [45, 88] }],
          dims: [
            { a: [45, 88], b: [165, 88], label: d1 + ' cm', bulge: 16 },
            { a: [165, 88], b: [285, 88], label: d1 + ' cm', bulge: 16 },
            { a: [165, 30], b: [165, 88], label: halfD2 + ' cm', bulge: 20 }
          ]
        }
      };

      return {
        question: '마름모의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure,
        answer: area,
        solution: `마름모의 두 대각선의 길이는 $${d1 * 2}\\text{ cm}$와 $${d2}\\text{ cm}$이므로 넓이는 $${d1 * 2} \\times ${d2} \\div 2 = ${area}\\text{ (cm}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 14: 문항 26, 27, 28 (4단계) - 야구장 내야의 넓이 구하기
  T.push({
    id: 'w51915',
    name: '실생활에서 마름모 모양의 넓이 구하기 (야구장 내야)',
    pages: [26, 27, 28],
    level: 4,
    gen(R) {
      const d = R.int(12, 35) * 2;
      const area = (d * d) / 2;

      const figure = {
        tool: 'drawMultiPanelGeoE174H',
        input: {
          mode: 'baseball',
          diagLabel: d + ' m'
        }
      };

      return {
        question: `야구 경기장의 내야에는 홈, $1$루, $2$루, $3$루의 $4$개의 베이스가 있는데 전체적으로 정사각형 모양입니다. 홈에서 마주 보는 $2$루까지의 거리가 약 $${d}\\text{ m}$일 때, 내야의 넓이는 약 몇 $\\text{m}^2$인지 구하세요.`,
        figure,
        answer: area,
        solution: `정사각형은 두 대각선의 길이가 모두 $${d}\\text{ m}$인 마름모로 볼 수 있으므로 내야의 넓이는 약 $${d} \\times ${d} \\div 2 = ${area}\\text{ (m}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 15: 문항 29 (3단계) - 마름모 모양 조각보의 넓이 구하기
  T.push({
    id: 'w51916',
    name: '마름모 모양 물건의 넓이 구하기',
    pages: [29],
    level: 3,
    gen(R) {
      const name = R.pick(['민채', '지우', '서준', '하윤', '도현', '수아']);
      const item = R.pick(['조각보', '가오리연', '방석', '무늬 타일', '장식판']);
      const d1 = R.int(15, 45) * 2;
      const d2 = R.int(12, 40) * 2;
      const area = (d1 * d2) / 2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawAreaGeoE175H',
        input: {
          w: 320, h: 185,
          polys: [{ pts: [[160, 25], [255, 95], [160, 165], [65, 95]], fill: color }],
          lines: [
            { a: [65, 95], b: [255, 95], dashed: true },
            { a: [160, 25], b: [160, 165], dashed: true }
          ],
          rightAngles: [{ v: [160, 95], p: [160, 25], q: [65, 95] }],
          dims: [
            { a: [65, 95], b: [255, 95], label: d1 + ' cm', bulge: 26 },
            { a: [160, 25], b: [160, 165], label: d2 + ' cm', bulge: -26 }
          ]
        }
      };

      return {
        question: `${name}${H.josa(name, '은는')} 실과 시간에 ${item}${H.josa(item, '을를')} 만들었습니다. ${item}${H.josa(item, '은는')} 한 대각선의 길이가 $${d1}\\text{ cm}$이고, 다른 대각선의 길이가 $${d2}\\text{ cm}$인 마름모 모양입니다. ${name}${H.josa(name, '이가')} 만든 ${item}의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure,
        answer: area,
        solution: `(${item}의 넓이) $= ${d1} \\times ${d2} \\div 2 = ${area}\\text{ (cm}^2\\text{)}$이다.`
      };
    }
  });

  // 묶음 16: 문항 30, 31 (3단계) - 두 대각선의 길이가 주어질 때 마름모의 넓이 비교하기
  T.push({
    id: 'w51917',
    name: '두 대각선의 길이로 마름모의 넓이 비교하기',
    pages: [30, 31],
    level: 3,
    gen(R) {
      const names = R.sample(['희민', '영주', '재영', '승민', '지호', '수빈', '태민', '유나'], 2);
      const n1 = names[0];
      const n2 = names[1];
      let d1a, d1b, d2a, d2b, a1, a2;
      do {
        d1a = R.int(4, 10) * 2;
        d1b = R.int(7, 19);
        d2a = R.int(4, 10) * 2;
        d2b = R.int(7, 19);
        a1 = (d1a * d1b) / 2;
        a2 = (d2a * d2b) / 2;
      } while (a1 === a2);

      const askLarger = R.int(0, 1) === 1;
      const ans = askLarger ? (a1 > a2 ? n1 : n2) : (a1 < a2 ? n1 : n2);

      const figure = {
        tool: 'drawQuadBoxE138H',
        input: {
          lines: [
            `[${n1}] ${d1a} cm, ${d1b} cm`,
            `[${n2}] ${d2a} cm, ${d2b} cm`
          ],
          align: 'center'
        }
      };

      const ch = H.choices(R, ans, [n1, n2, '같다', '알 수 없다', `${n1}, ${n2}`]);
      return {
        question: `${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '은는')} 각각 다음 길이를 두 대각선으로 하는 마름모를 그렸습니다. 누가 그린 마름모의 넓이가 더 ${askLarger ? '큰지' : '작은지'} 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${n1}이가 그린 마름모의 넓이는 $${d1a} \\times ${d1b} \\div 2 = ${a1}\\text{ (cm}^2\\text{)}$이고, ${n2}가 그린 마름모의 넓이는 $${d2a} \\times ${d2b} \\div 2 = ${a2}\\text{ (cm}^2\\text{)}$이므로 ${ans}이가 그린 마름모의 넓이가 더 ${askLarger ? '크다' : '작다'}.`
      };
    }
  });

  // 묶음 17: 문항 32 (3단계) - 직사각형의 둘레 구하기 (똑바로 놓인 직사각형)
  T.push({
    id: 'w51918',
    name: '직사각형의 둘레 구하기 (1)',
    pages: [32],
    level: 3,
    gen(R) {
      const w = R.int(4, 18);
      let h;
      do {
        h = R.int(5, 22);
      } while (h === w);
      const peri = (w + h) * 2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawPeriGeoE172H',
        input: {
          mode: 'rect',
          w: 115, h: 135,
          botLabel: w + ' cm',
          rightLabel: h + ' cm',
          fill: color
        }
      };

      return {
        question: '직사각형의 둘레는 몇 $\\text{cm}$인지 구하세요.',
        figure,
        answer: peri,
        solution: `(직사각형의 둘레) $= (${w} + ${h}) \\times 2 = ${peri}\\text{ (cm)}$이다.`
      };
    }
  });

  // 묶음 18: 문항 33 (3단계) - 직사각형의 둘레 구하기 (기울어진 직사각형)
  T.push({
    id: 'w51919',
    name: '직사각형의 둘레 구하기 (2)',
    pages: [33],
    level: 3,
    gen(R) {
      const w = R.int(12, 35);
      const h = R.int(8, w - 2);
      const peri = (w + h) * 2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawPeriGeoE172H',
        input: {
          mode: 'rect',
          tilted: true,
          topLabel: w + ' cm',
          rightLabel: h + ' cm',
          fill: color
        }
      };

      return {
        question: '직사각형의 둘레는 몇 $\\text{cm}$인지 구하세요.',
        figure,
        answer: peri,
        solution: `(직사각형의 둘레) $= (${w} + ${h}) \\times 2 = ${peri}\\text{ (cm)}$이다.`
      };
    }
  });

  // 묶음 19, 20 통합: 문항 34, 35 (2단계) - 정사각형의 둘레 구하기
  T.push({
    id: 'w51920',
    name: '정사각형의 둘레 구하기',
    pages: [34, 35],
    level: 2,
    gen(R) {
      const s = R.int(4, 28);
      const peri = s * 4;
      const tilted = R.int(0, 1) === 1;
      const showTwoSides = R.int(0, 1) === 1;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawPeriGeoE172H',
        input: {
          mode: 'square',
          tilted,
          rightLabel: s + ' cm',
          fill: color
        }
      };

      return {
        question: '정사각형의 둘레는 몇 $\\text{cm}$인지 구하세요.',
        figure,
        answer: peri,
        solution: `(정사각형의 둘레) $= ${s} \\times 4 = ${peri}\\text{ (cm)}$이다.`
      };
    }
  });

  // 묶음 21: 문항 36, 37 (3단계) - 모눈종이 위의 직사각형 가, 나, 다의 넓이 구하기
  T.push({
    id: 'w51921',
    name: '1 cm² 모눈종이 위 직사각형의 넓이 구하기',
    pages: [36, 37],
    level: 3,
    gen(R) {
      const w1 = R.int(2, 3), h1 = R.int(3, 6);
      const w2 = R.int(2, 5), h2 = R.int(1, 3);
      const w3 = R.int(1, 2), h3 = R.int(4, 6);
      const a1 = w1 * h1;
      const a2 = w2 * h2;
      const a3 = w3 * h3;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawAreaGridE172H',
        input: {
          cols: 14, rows: 7,
          showUnit: true,
          shapes: [
            { type: 'rect', c: 1, r: 7 - h1, w: w1, h: h1, label: '가', color },
            { type: 'rect', c: 6, r: 3, w: w2, h: h2, label: '나', color },
            { type: 'rect', c: 12, r: 7 - h3, w: w3, h: h3, label: '다', color }
          ]
        }
      };

      const correct = `가: $${a1}\\text{ cm}^2$, 나: $${a2}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`;
      const wrongs = [
        `가: $${a1 + 2}\\text{ cm}^2$, 나: $${a2}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`,
        `가: $${a1}\\text{ cm}^2$, 나: $${a2 + 2}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`,
        `가: $${a1}\\text{ cm}^2$, 나: $${a2}\\text{ cm}^2$, 다: $${a3 + 1}\\text{ cm}^2$`,
        `가: $${(w1 + h1) * 2}\\text{ cm}^2$, 나: $${(w2 + h2) * 2}\\text{ cm}^2$, 다: $${(w3 + h3) * 2}\\text{ cm}^2$`,
        `가: $${a2}\\text{ cm}^2$, 나: $${a1}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '도형 가, 나, 다의 넓이를 차례로 바르게 구한 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ cm}^2$가 가는 $${a1}$개, 나는 $${a2}$개, 다는 $${a3}$개이므로 넓이는 각각 $${a1}\\text{ cm}^2$, $${a2}\\text{ cm}^2$, $${a3}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 22, 23, 26 통합: 문항 38, 39, 40, 43 (2단계) - m²와 cm² 사이의 단위 바꾸기
  T.push({
    id: 'w51922',
    name: '1 m²와 1 cm²의 관계 알아보기',
    pages: [38, 39, 40, 43],
    level: 2,
    gen(R) {
      const mVal = R.int(2, 25);
      let cmBase;
      do {
        cmBase = R.int(3, 25);
      } while (cmBase === mVal);

      const ans1 = mVal * 10000;
      const ans2 = cmBase;

      const figure = {
        tool: 'drawUnitBoxE172H',
        input: {
          mode: 'singleBox',
          lines: [
            `(1) ${mVal} m² = [㉠] cm²`,
            `(2) ${cmBase * 10000} cm² = [㉡] m²`
          ]
        }
      };

      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const wrongs = [
        `㉠ $${mVal * 100}$, ㉡ $${cmBase * 100}$`,
        `㉠ $${mVal * 1000}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${cmBase * 10}$`,
        `㉠ $${mVal * 100}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${cmBase * 100}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ m}^2 = 10000\\text{ cm}^2$이므로 $${mVal}\\text{ m}^2 = ${ans1}\\text{ cm}^2$이고, $${cmBase * 10000}\\text{ cm}^2 = ${ans2}\\text{ m}^2$이다.`
      };
    }
  });

  // 묶음 24, 25 통합: 문항 41, 42 (2단계) - km²와 m² 사이의 단위 바꾸기
  T.push({
    id: 'w51923',
    name: '1 km²와 1 m²의 관계 알아보기',
    pages: [41, 42],
    level: 2,
    gen(R) {
      const kmVal = R.int(2, 85);
      let mBase;
      do {
        mBase = R.int(3, 90);
      } while (mBase === kmVal);

      const ans1 = kmVal * 1000000;
      const ans2 = mBase;

      const figure = {
        tool: 'drawUnitBoxE172H',
        input: {
          mode: 'singleBox',
          lines: [
            `(1) ${kmVal} km² = [㉠] m²`,
            `(2) ${mBase * 1000000} m² = [㉡] km²`
          ]
        }
      };

      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const wrongs = [
        `㉠ $${kmVal * 10000}$, ㉡ $${ans2}$`,
        `㉠ $${kmVal * 100000}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${mBase * 10}$`,
        `㉠ $${ans1}$, ㉡ $${mBase * 100}$`,
        `㉠ $${kmVal * 10000}$, ㉡ $${mBase * 100}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ km}^2 = 1000000\\text{ m}^2$이므로 $${kmVal}\\text{ km}^2 = ${ans1}\\text{ m}^2$이고, $${mBase * 1000000}\\text{ m}^2 = ${ans2}\\text{ km}^2$이다.`
      };
    }
  });

  return {
    unit: 'w519',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w519',e)}}
