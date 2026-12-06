// ---- w531
if(!CALLS['w531']){CALLS['w531']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1) - 점대칭도형에서 대응각의 크기 구하기 (객관식)
  T.push({
    id: 'w53101',
    name: '점대칭도형의 대응각 크기 고르기',
    pages: [1],
    level: 3,
    gen(R) {
      const ang1 = R.pick([105, 110, 115, 120, 125, 130, 135, 140]);
      let ang2 = R.pick([100, 105, 110, 115, 120, 125, 130, 135]);
      while (ang2 === ang1) ang2 = R.pick([100, 105, 110, 115, 120, 125, 130, 135]);
      const s1 = R.int(4, 11);
      let s2 = R.int(5, 13);
      while (s2 === s1) s2 = R.int(5, 13);
      const centerName = R.pick(['ㅅ', 'ㅇ']);
      const askFirst = R.int(0, 1) === 0; // true: 각 ㄷㄹㅁ(대응각: 각 ㅂㄱㄴ=ang1), false: 각 ㄹㅁㅂ(대응각: 각 ㄱㄴㄷ=ang2)

      // 점대칭 육각형: 중심 (170, 95)
      // ㅂ(140, 25), ㄱ(90, 95), ㄴ(130, 165), ㄷ(200, 165), ㄹ(250, 95), ㅁ(210, 25)
      const pB = [140, 25], pG = [90, 95], pN = [130, 165];
      const pD = [200, 165], pR = [250, 95], pM = [210, 25];
      const pC = [170, 95];

      const figure = {
        tool: 'drawSymGeoE186H',
        input: {
          polys: [{ pts: [pB, pG, pN, pD, pR, pM] }],
          lines: [
            { p: pB, q: pD, dashed: true },
            { p: pG, q: pR, dashed: true },
            { p: pN, q: pM, dashed: true }
          ],
          angles: [
            { v: pG, p: pN, q: pB, label: ang1 + '°', radius: 18, dx: 18, dy: 2 },
            { v: pB, p: pG, q: pM, label: ang2 + '°', radius: 18, dx: 8, dy: 14 }
          ],
          sides: [
            { p: pG, q: pN, label: s1 + ' cm', bulge: -16, dx: -14, dy: 4 },
            { p: pD, q: pR, label: s2 + ' cm', bulge: 16, dx: 16, dy: 4 }
          ],
          dots: [{ x: pC[0], y: pC[1], color: '#d63384', r: 3.5 }],
          labels: [
            { x: 135, y: 14, text: 'ㅂ' },
            { x: 76, y: 99, text: 'ㄱ' },
            { x: 125, y: 182, text: 'ㄴ' },
            { x: 205, y: 182, text: 'ㄷ' },
            { x: 264, y: 99, text: 'ㄹ' },
            { x: 215, y: 14, text: 'ㅁ' },
            { x: 178, y: 112, text: centerName }
          ]
        }
      };

      const targetAngleName = askFirst ? '각 ㄷㄹㅁ' : '각 ㄴㄷㄹ';
      const corAngleName = askFirst ? '각 ㅂㄱㄴ' : '각 ㄱㅂㅁ';
      const ansVal = askFirst ? ang1 : ang2;
      const otherVal = askFirst ? ang2 : ang1;

      const ch = H.choices(
        R,
        '$' + ansVal + '^\\circ$',
        [
          '$' + otherVal + '^\\circ$',
          '$' + (ansVal - 10) + '^\\circ$',
          '$' + (ansVal + 10) + '^\\circ$',
          '$' + (ansVal - 20) + '^\\circ$',
          '$' + (ansVal + 20) + '^\\circ$',
          '$' + (180 - ansVal + 60) + '^\\circ$'
        ]
      );

      return {
        question: `다음은 점 ${centerName}을 대칭의 중심으로 하는 점대칭도형입니다. ${targetAngleName}의 크기를 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `점대칭도형에서 대응각의 크기는 서로 같으므로 ${targetAngleName}의 크기는 ${corAngleName}의 크기와 같은 $${ansVal}^\\circ$이다.`
      };
    }
  });

  // 묶음 2 (번호 2) - 점대칭도형에서 대응각의 크기 구하기 (단답형)
  T.push({
    id: 'w53102',
    name: '점대칭도형의 대응각 크기 구하기',
    pages: [2],
    level: 3,
    gen(R) {
      const ang1 = R.pick([110, 115, 120, 125, 130, 135, 140, 145]);
      let ang2 = R.pick([105, 110, 115, 120, 125, 130, 135, 140]);
      while (ang2 === ang1) ang2 = R.pick([105, 110, 115, 120, 125, 130, 135, 140]);
      const s1 = R.int(6, 15);
      let s2 = R.int(5, 14);
      while (s2 === s1) s2 = R.int(5, 14);
      const centerName = R.pick(['ㅇ', 'ㅅ']);
      const askFirst = R.int(0, 1) === 0; // true: 각 ㄷㄹㅁ(=각 ㅂㄱㄴ=ang1), false: 각 ㄹㅁㅂ(=각 ㄱㄴㄷ=ang2)

      // 중심 (170, 95)
      // ㅂ(185, 25), ㄱ(105, 55), ㄴ(85, 125), ㄷ(155, 165), ㄹ(235, 135), ㅁ(255, 65)
      const pB = [185, 25], pG = [105, 55], pN = [85, 125];
      const pD = [155, 165], pR = [235, 135], pM = [255, 65];
      const pC = [170, 95];

      const figure = {
        tool: 'drawSymGeoE186H',
        input: {
          polys: [{ pts: [pB, pG, pN, pD, pR, pM] }],
          lines: [
            { p: pB, q: pD, dashed: true },
            { p: pG, q: pR, dashed: true },
            { p: pN, q: pM, dashed: true }
          ],
          angles: [
            { v: pG, p: pN, q: pB, label: ang1 + '°', radius: 18, dx: 12, dy: 12 },
            { v: pB, p: pG, q: pM, label: ang2 + '°', radius: 18, dx: -2, dy: 18 }
          ],
          sides: [
            { p: pN, q: pC, label: s1 + ' cm', bulge: 12, dx: 4, dy: 10 },
            { p: pR, q: pM, label: s2 + ' cm', bulge: 16, dx: 16, dy: 4 }
          ],
          dots: [{ x: pC[0], y: pC[1], color: '#d63384', r: 3.5 }],
          labels: [
            { x: 188, y: 14, text: 'ㅂ' },
            { x: 92, y: 50, text: 'ㄱ' },
            { x: 71, y: 130, text: 'ㄴ' },
            { x: 155, y: 182, text: 'ㄷ' },
            { x: 248, y: 144, text: 'ㄹ' },
            { x: 269, y: 65, text: 'ㅁ' },
            { x: 177, y: 108, text: centerName }
          ]
        }
      };

      const targetAngleName = askFirst ? '각 ㄷㄹㅁ' : '각 ㄴㄷㄹ';
      const corAngleName = askFirst ? '각 ㅂㄱㄴ' : '각 ㄱㅂㅁ';
      const ansVal = askFirst ? ang1 : ang2;

      return {
        question: `점 ${centerName}을 대칭의 중심으로 하는 점대칭도형입니다. ${targetAngleName}의 크기는 몇 도인지 구하세요.`,
        figure,
        answer: ansVal,
        solution: `점대칭도형에서 대응각의 크기는 서로 같으므로 ${targetAngleName}의 크기는 ${corAngleName}의 크기와 같은 $${ansVal}^\\circ$이다.`
      };
    }
  });

  // 묶음 3, 4 (번호 3, 4) - 점대칭도형에서 대칭의 중심과 대응점을 이은 선분의 길이 구하기
  T.push({
    id: 'w53103',
    name: '점대칭도형에서 대칭의 중심이 이등분하는 선분의 길이',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const shapeType = R.int(0, 1); // 0: 3번 모양(오목 육각형), 1: 4번 모양(오목 육각형)
      const halfLen = R.int(3, 18);
      const totalLen = halfLen * 2;
      const centerName = R.pick(['ㅇ', 'ㅅ']);
      const pairIdx = R.int(0, 2); // 0: ㄱ-ㄹ, 1: ㄴ-ㅁ, 2: ㄷ-ㅂ
      const pairs = [
        ['ㄱ', 'ㄹ'],
        ['ㄴ', 'ㅁ'],
        ['ㄷ', 'ㅂ']
      ];
      const [ptA, ptB] = pairs[pairIdx];
      const askPt = R.pick([ptA, ptB]);

      let pG, pN, pD, pR, pM, pB, labels;
      const pC = [170, 95];

      if (shapeType === 0) {
        pG = [170, 25];
        pN = [60, 110];
        pD = [148, 122];
        pR = [170, 165];
        pM = [280, 80];
        pB = [192, 68];
        labels = [
          { x: 170, y: 13, text: 'ㄱ' },
          { x: 46, y: 114, text: 'ㄴ' },
          { x: 135, y: 134, text: 'ㄷ' },
          { x: 170, y: 181, text: 'ㄹ' },
          { x: 294, y: 84, text: 'ㅁ' },
          { x: 205, y: 58, text: 'ㅂ' },
          { x: 179, y: 109, text: centerName }
        ];
      } else {
        pG = [115, 25];
        pN = [65, 145];
        pD = [152, 145];
        pR = [225, 165];
        pM = [275, 45];
        pB = [188, 45];
        labels = [
          { x: 112, y: 13, text: 'ㄱ' },
          { x: 52, y: 152, text: 'ㄴ' },
          { x: 148, y: 162, text: 'ㄷ' },
          { x: 228, y: 181, text: 'ㄹ' },
          { x: 288, y: 45, text: 'ㅁ' },
          { x: 192, y: 31, text: 'ㅂ' },
          { x: 177, y: 109, text: centerName }
        ];
      }

      const figure = {
        tool: 'drawSymGeoE186H',
        input: {
          polys: [{ pts: [pG, pN, pD, pR, pM, pB] }],
          lines: [
            { p: pG, q: pR, dashed: true },
            { p: pN, q: pM, dashed: true },
            { p: pD, q: pB, dashed: true }
          ],
          dots: [{ x: pC[0], y: pC[1], color: '#d63384', r: 3.5 }],
          labels
        }
      };

      const fullSeg = ptA + ptB;
      const halfSeg = askPt + centerName;

      return {
        question: `점 ${centerName}을 대칭의 중심으로 하는 점대칭도형입니다. 선분 ${fullSeg}${H.josa(ptB, '이가')} $${totalLen}\\text{ cm}$일 때, 선분 ${halfSeg}은 몇 $\\text{cm}$인지 구하세요.`,
        figure,
        answer: halfLen,
        solution: `대칭의 중심은 대응점을 이은 선분을 이등분하므로 $(\\text{선분 }${halfSeg}) = ${totalLen} \\div 2 = ${halfLen}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 5 (번호 5, 6) - 서로 합동인 도형 찾기
  T.push({
    id: 'w53104',
    name: '서로 합동인 도형 짝 짓기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const templates = [
        // 0: 마름모 (가로 긴 / 세로 긴)
        [
          [[18, 42], [50, 18], [82, 42], [50, 66]],
          [[50, 10], [74, 42], [50, 74], [26, 42]]
        ],
        // 1: 직각삼각형 (방향 다름)
        [
          [[22, 16], [78, 16], [22, 68]],
          [[78, 16], [78, 68], [22, 68]]
        ],
        // 2: 평행사변형
        [
          [[34, 16], [76, 16], [62, 68], [20, 68]],
          [[20, 16], [62, 16], [76, 68], [34, 68]]
        ],
        // 3: 직사각형 (가로 / 세로)
        [
          [[18, 24], [82, 24], [82, 62], [18, 62]],
          [[31, 10], [69, 10], [69, 74], [31, 74]]
        ],
        // 4: 정육각형
        [
          [[35, 16], [65, 16], [80, 42], [65, 68], [35, 68], [20, 42]],
          [[50, 12], [76, 27], [76, 57], [50, 72], [24, 57], [24, 27]]
        ],
        // 5: 등변사다리꼴
        [
          [[30, 18], [70, 18], [86, 66], [14, 66]],
          [[14, 20], [86, 20], [70, 68], [30, 68]]
        ],
        // 6: 정오각형
        [
          [[50, 14], [82, 36], [70, 70], [30, 70], [18, 36]],
          [[50, 70], [18, 48], [30, 14], [70, 14], [82, 48]]
        ]
      ];

      const chosenThree = R.sample(templates, 3);
      const labels = ['가', '나', '다', '라', '마', '바'];
      const topShapes = [chosenThree[0][0], chosenThree[1][0], chosenThree[2][0]];
      const botOrder = R.shuffle([0, 1, 2]);
      const botShapes = botOrder.map(idx => chosenThree[idx][1]);

      const fillColor = R.pick(['하늘', '연초록', '노랑', '분홍']);
      const allShapes = [...topShapes, ...botShapes];
      const items = labels.map((lbl, i) => ({
        label: lbl,
        pts: allShapes[i],
        fill: fillColor
      }));

      const figure = {
        tool: 'drawCongChoicesE185H',
        input: {
          mode: 'shapeBox',
          cols: 3,
          items
        }
      };

      const ans0 = labels[3 + botOrder.indexOf(0)];
      const ans1 = labels[3 + botOrder.indexOf(1)];
      const ans2 = labels[3 + botOrder.indexOf(2)];
      const correctStr = `가: ${ans0}, 나: ${ans1}, 다: ${ans2}`;

      const perms = [
        ['라', '마', '바'],
        ['라', '바', '마'],
        ['마', '라', '바'],
        ['마', '바', '라'],
        ['바', '라', '마'],
        ['바', '마', '라']
      ];
      const wrongs = perms
        .map(p => `가: ${p[0]}, 나: ${p[1]}, 다: ${p[2]}`)
        .filter(s => s !== correctStr);

      const ch = H.choices(R, correctStr, wrongs);

      return {
        question: '도형 가, 나, 다와 서로 합동인 도형을 각각 바르게 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `돌리거나 뒤집었을 때 모양과 크기가 같아서 완전히 겹치는 도형을 찾으면 가와 ${ans0}, 나와 ${ans1}, 다와 ${ans2}이다.`
      };
    }
  });

  // 묶음 6 (번호 7, 8) - 선대칭도형인 이등변삼각형에서 각도와 변의 길이 구하기
  T.push({
    id: 'w53105',
    name: '선대칭도형인 이등변삼각형의 각의 크기와 변의 길이',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1); // 0: 7번 유형(㉠=위 각, ㉡=아래 반쪽 길이), 1: 8번 유형(㉠=아래 반쪽 길이, ㉡=오른쪽 아래 각)
      const topHalfAngle = R.pick([25, 30, 35, 40, 45, 50, 55, 60]);
      const baseAngle = 90 - topHalfAngle;
      const halfBase = R.int(4, 16);
      const fullBase = halfBase * 2;
      const sideLen = R.int(halfBase + 2, halfBase + 12);

      // 삼각형 ㄱ(180, 28), ㄴ(75, 148), ㄷ(285, 148), ㄹ(180, 148)
      const pG = [180, 28], pN = [75, 148], pD = [285, 148], pR = [180, 148];

      let arcs, dims, blanks, ansA, ansB, solText;

      if (mode === 0) {
        ansA = topHalfAngle;
        ansB = halfBase;
        arcs = [
          { v: pD, p: pG, q: pN, r: 24, label: baseAngle + '°', dx: -16, dy: -4 },
          { v: pG, p: pN, q: pR, r: 26, label: '' }
        ];
        dims = [
          { a: pG, b: pN, side: -1, bulge: 22, text: sideLen + ' cm' },
          { a: pN, b: pD, side: -1, bulge: 28, text: fullBase + ' cm' },
          { a: pN, b: pR, side: 1, bulge: 14, text: '' }
        ];
        blanks = [
          { x: 255, y: 46, w: 32, h: 26, text: '㉠', unit: '°', arrowTo: [170, 54] },
          { x: 120, y: 120, w: 32, h: 26, text: '㉡', unit: 'cm' }
        ];
        solText = `직각삼각형 ㄱㄷㄹ에서 (각 ㄱㄹㄷ)$=90^\\circ$이므로 ㉠ $= 180^\\circ - 90^\\circ - ${baseAngle}^\\circ = ${ansA}^\\circ$이고, 대칭축은 밑변을 이등분하므로 ㉡ $= ${fullBase} \\div 2 = ${ansB}$이다.`;
      } else {
        ansA = halfBase;
        ansB = baseAngle;
        arcs = [
          { v: pG, p: pN, q: pR, r: 28, label: topHalfAngle + '°', dx: -4, dy: 12 },
          { v: pD, p: pG, q: pN, r: 24, label: '' }
        ];
        dims = [
          { a: pG, b: pN, side: -1, bulge: 22, text: sideLen + ' cm' },
          { a: pN, b: pD, side: -1, bulge: 28, text: fullBase + ' cm' },
          { a: pN, b: pR, side: 1, bulge: 14, text: '' }
        ];
        blanks = [
          { x: 120, y: 120, w: 32, h: 26, text: '㉠', unit: 'cm' },
          { x: 285, y: 105, w: 32, h: 26, text: '㉡', unit: '°', arrowTo: [262, 140] }
        ];
        solText = `대칭축은 밑변을 수직이등분하므로 ㉠ $= ${fullBase} \\div 2 = ${ansA}$이고, 대응각의 크기가 같으므로 ㉡ $= 180^\\circ - 90^\\circ - ${topHalfAngle}^\\circ = ${ansB}$이다.`;
      }

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 340,
          h: 195,
          polys: [{ pts: [pG, pN, pD], fill: '#f4f8ff' }],
          lines: [{ p1: pG, p2: pR, color: '#d63384', sw: 2 }],
          rightAngles: [{ at: pR, from: pG, to: pD, size: 10 }],
          arcs,
          dims,
          blanks,
          pts: [
            { p: pG, label: 'ㄱ', dx: 0, dy: -12 },
            { p: pN, label: 'ㄴ', dx: -12, dy: 4 },
            { p: pD, label: 'ㄷ', dx: 12, dy: 4 },
            { p: pR, label: 'ㄹ', dx: 0, dy: 14 }
          ]
        }
      };

      const correctStr = `㉠: $${ansA}$, ㉡: $${ansB}$`;
      const wrongCandidates = mode === 0
        ? [
            `㉠: $${baseAngle}$, ㉡: $${ansB}$`,
            `㉠: $${ansA}$, ㉡: $${fullBase}$`,
            `㉠: $${90 - ansA}$, ㉡: $${fullBase}$`,
            `㉠: $${ansA + 10}$, ㉡: $${ansB}$`,
            `㉠: $${ansA}$, ㉡: $${sideLen}$`,
            `㉠: $${ansB}$, ㉡: $${ansA}$`
          ]
        : [
            `㉠: $${fullBase}$, ㉡: $${ansB}$`,
            `㉠: $${ansA}$, ㉡: $${topHalfAngle}$`,
            `㉠: $${fullBase}$, ㉡: $${topHalfAngle}$`,
            `㉠: $${sideLen}$, ㉡: $${ansB}$`,
            `㉠: $${ansA}$, ㉡: $${ansB + 10}$`,
            `㉠: $${ansB}$, ㉡: $${ansA}$`
          ];

      const ch = H.choices(R, correctStr, wrongCandidates);

      return {
        question: '다음 이등변삼각형 ㄱㄴㄷ은 선분 ㄱㄹ을 대칭축으로 하는 선대칭도형입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: solText
      };
    }
  });

  // 묶음 7 (번호 9) - 주어진 도형 중 선대칭도형(또는 점대칭도형)의 개수 구하기
  T.push({
    id: 'w53106',
    name: '선대칭도형의 개수 구하기',
    pages: [9],
    level: 3,
    gen(R) {
      const symPool = [
        'isoTri', 'equiTri', 'isoTrap', 'rect', 'sq', 'rhom',
        'reg5', 'reg6', 'reg8', 'oval', 'circle', 'house', 'star5', 'dArrow', 'mShape'
      ];
      const nonSymPool = [
        'para', 'rightTri', 'rightTrap', 'sSemi', 'sStep', 'zStep'
      ];

      const symCount = R.int(2, 5);
      const totalCount = 6;
      const nonSymCount = totalCount - symCount;

      const chosenSym = R.sample(symPool, symCount);
      const chosenNon = R.sample(nonSymPool, nonSymCount);
      const mixed = R.shuffle([...chosenSym, ...chosenNon]);
      const korLabels = ['가', '나', '다', '라', '마', '바'];

      const items = mixed.map((k, idx) => ({
        label: korLabels[idx],
        kind: k
      }));

      const figure = {
        tool: 'drawSymChoicesE186H',
        input: {
          cols: 3,
          boxed: true,
          items
        }
      };

      const symLabels = mixed
        .map((k, idx) => (symPool.includes(k) ? korLabels[idx] : null))
        .filter(Boolean);

      return {
        question: '다음 도형 중에서 선대칭도형은 모두 몇 개인지 구하세요.',
        figure,
        answer: symCount,
        solution: `한 직선을 따라 접었을 때 완전히 겹치는 선대칭도형은 ${symLabels.join(', ')}${H.josa(symLabels[symLabels.length - 1], '으로')} 모두 $${symCount}$개이다.`
      };
    }
  });

  // 묶음 8 (번호 10) - 점대칭도형에서 대칭의 중심을 지나는 대각선의 길이 구하기
  T.push({
    id: 'w53107',
    name: '점대칭도형에서 대응점을 이은 선분의 전체 길이 구하기',
    pages: [10],
    level: 4,
    gen(R) {
      const halfDiag1 = R.int(5, 15); // ㅅㅁ 길이
      const fullDiag1 = halfDiag1 * 2; // ㄴㅁ 전체 길이
      const fullDiag2 = R.int(6, 14) * 2; // ㄱㄹ 전체 길이
      const sideLen = R.int(8, 18); // ㄷㄹ 길이
      const centerName = R.pick(['ㅅ', 'ㅇ']);
      const askWhich = R.int(0, 1); // 0: 선분 ㄴㅁ 물어보기, 1: 선분 ㄱㄹ 물어보기

      // 중심 ㅅ(170, 100)
      // ㄱ(125, 65), ㄴ(70, 145), ㄷ(125, 120), ㄹ(215, 135), ㅁ(270, 55), ㅂ(215, 80)
      const pG = [125, 65], pN = [70, 145], pD = [125, 120];
      const pR = [215, 135], pM = [270, 55], pB = [215, 80];
      const pC = [170, 100];

      const sides = askWhich === 0
        ? [
            { p: pG, q: pR, label: fullDiag2 + ' cm', bulge: 18, dx: -16, dy: 2 },
            { p: pC, q: pM, label: halfDiag1 + ' cm', bulge: -14, dx: 6, dy: 12 },
            { p: pD, q: pR, label: sideLen + ' cm', bulge: 18, dx: 0, dy: 8 }
          ]
        : [
            { p: pG, q: pC, label: (fullDiag2 / 2) + ' cm', bulge: 14, dx: -14, dy: 4 },
            { p: pN, q: pM, label: fullDiag1 + ' cm', bulge: -18, dx: 12, dy: 10 },
            { p: pD, q: pR, label: sideLen + ' cm', bulge: 18, dx: 0, dy: 8 }
          ];

      const figure = {
        tool: 'drawSymGeoE186H',
        input: {
          polys: [{ pts: [pG, pN, pD, pR, pM, pB] }],
          lines: [
            { p: pG, q: pR, dashed: true },
            { p: pN, q: pM, dashed: true }
          ],
          sides,
          dots: [{ x: pC[0], y: pC[1], color: '#d63384', r: 3.5 }],
          labels: [
            { x: 120, y: 52, text: 'ㄱ' },
            { x: 56, y: 152, text: 'ㄴ' },
            { x: 120, y: 136, text: 'ㄷ' },
            { x: 222, y: 150, text: 'ㄹ' },
            { x: 284, y: 55, text: 'ㅁ' },
            { x: 220, y: 67, text: 'ㅂ' },
            { x: 173, y: 116, text: centerName }
          ]
        }
      };

      const targetSeg = askWhich === 0 ? 'ㄴㅁ' : 'ㄱㄹ';
      const givenHalfSeg = askWhich === 0 ? `${centerName}ㅁ` : `ㄱ${centerName}`;
      const givenHalfVal = askWhich === 0 ? halfDiag1 : fullDiag2 / 2;
      const ansVal = askWhich === 0 ? fullDiag1 : fullDiag2;

      return {
        question: `다음 도형은 점 ${centerName}을 대칭의 중심으로 하는 점대칭도형입니다. 선분 ${targetSeg}의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        figure,
        answer: ansVal,
        solution: `점대칭도형에서 대칭의 중심은 대응점을 이은 선분을 이등분하므로 $(\\text{선분 }${targetSeg}) = (\\text{선분 }${givenHalfSeg}) \\times 2 = ${givenHalfVal} \\times 2 = ${ansVal}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 9 (번호 11) - 계단 모양 점대칭도형에서 변의 길이 구하기
  T.push({
    id: 'w53108',
    name: '점대칭도형의 성질을 이용하여 변의 길이 구하기',
    pages: [11],
    level: 3,
    gen(R) {
      const stepW = R.int(3, 12); // 변 ㄷㄴ = 변 ㅂㅅ
      const midW = R.int(6, 18);  // 변 ㄴㅂ (중심 ㅈ이 이등분하는 선분)
      const totalH = R.int(stepW + 4, stepW + 16); // 변 ㄱㄴ = 변 ㅁㅂ
      const centerName = R.pick(['ㅈ', 'ㅊ']);
      const askMode = R.int(0, 1); // 0: 변 ㅂㅅ 구하기(전체 top 길이 ㄱㅇ 과 midW 주어짐), 1: 변 ㅁㅂ 구하기(변 ㄱㄴ 주어짐)

      // 중심 ㅈ(170, 95)
      // ㄱ(130, 35), ㄴ(130, 95), ㄷ(90, 95), ㄹ(90, 155), ㅁ(210, 155), ㅂ(210, 95), ㅅ(250, 95), ㅇ(250, 35)
      const pG = [130, 35], pN = [130, 95], pD = [90, 95], pR = [90, 155];
      const pM = [210, 155], pB = [210, 95], pS = [250, 95], pO = [250, 35];
      const pC = [170, 95];

      let sides, targetSide, ansVal, solText;

      if (askMode === 0) {
        // 원본 11번: 변 ㄱㄴ=totalH, 변 ㄴㅂ=midW(또는 ㄱㅇ=midW+stepW), 변 ㅂㅅ 구하기
        // 원본 그림은 ㄱㄴ에 10cm, ㄴㅂ에 8cm가 표시되어 있고, 정사각형 두 개를 겹친 모양이거나 직교 다각형임.
        // 명확하게 변 ㄱㅇ(윗변 전체)과 변 ㄴㅂ의 길이를 주거나, 변 ㄷㄴ의 길이를 주어 대응변 ㅂㅅ을 구하게 함.
        const subType = R.int(0, 1);
        if (subType === 0) {
          const topLen = midW + stepW;
          sides = [
            { p: pG, q: pO, label: topLen + ' cm', bulge: -16, dx: 0, dy: -4 },
            { p: pG, q: pN, label: totalH + ' cm', bulge: -16, dx: -14, dy: 0 },
            { p: pN, q: pB, label: midW + ' cm', bulge: 14, dx: 0, dy: 8 }
          ];
          targetSide = '변 ㅂㅅ';
          ansVal = stepW;
          solText = `점대칭도형에서 대응변의 길이가 같으므로 $(\\text{변 ㄹㅁ}) = (\\text{변 ㄱㅇ}) = ${topLen}\\text{ cm}$이고, $(\\text{변 ㅂㅅ}) = (\\text{변 ㄷㄴ}) = ${topLen} - ${midW} = ${ansVal}(\\text{cm})$이다.`;
        } else {
          sides = [
            { p: pG, q: pN, label: totalH + ' cm', bulge: -16, dx: -14, dy: 0 },
            { p: pD, q: pN, label: stepW + ' cm', bulge: -14, dx: -4, dy: -6 },
            { p: pN, q: pB, label: midW + ' cm', bulge: 14, dx: 0, dy: 8 }
          ];
          targetSide = '변 ㅂㅅ';
          ansVal = stepW;
          solText = `점대칭도형에서 대응변의 길이는 서로 같으므로 $(\\text{변 ㅂㅅ}) = (\\text{변 ㄷㄴ}) = ${ansVal}(\\text{cm})$이다.`;
        }
      } else {
        sides = [
          { p: pG, q: pN, label: totalH + ' cm', bulge: -16, dx: -14, dy: 0 },
          { p: pN, q: pB, label: midW + ' cm', bulge: 14, dx: 0, dy: 8 }
        ];
        targetSide = '변 ㅁㅂ';
        ansVal = totalH;
        solText = `점대칭도형에서 대응변의 길이는 서로 같으므로 $(\\text{변 ㅁㅂ}) = (\\text{변 ㄱㄴ}) = ${ansVal}(\\text{cm})$이다.`;
      }

      const figure = {
        tool: 'drawSymGeoE186H',
        input: {
          polys: [{ pts: [pG, pN, pD, pR, pM, pB, pS, pO] }],
          lines: [{ p: pN, q: pB, dashed: true }],
          sides,
          dots: [{ x: pC[0], y: pC[1], color: '#d63384', r: 3.5 }],
          labels: [
            { x: 120, y: 28, text: 'ㄱ' },
            { x: 122, y: 86, text: 'ㄴ' },
            { x: 78, y: 98, text: 'ㄷ' },
            { x: 78, y: 164, text: 'ㄹ' },
            { x: 220, y: 164, text: 'ㅁ' },
            { x: 218, y: 108, text: 'ㅂ' },
            { x: 262, y: 102, text: 'ㅅ' },
            { x: 262, y: 28, text: 'ㅇ' },
            { x: 170, y: 84, text: centerName }
          ]
        }
      };

      return {
        question: `점 ${centerName}을 대칭의 중심으로 하는 점대칭도형입니다. ${targetSide}의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        figure,
        answer: ansVal,
        solution: solText
      };
    }
  });

  return {
    unit: 'w531',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const r0 = t.gen(H.rng(seed));
      const f = r0.figure;
      if (f && f.tool === 'drawSymGeoE187H' && f.input) {
        const I = f.input;
        const cl = (o) => { Object.keys(o).forEach((k) => { if (o[k] === undefined) delete o[k]; }); return o; };
        if (I.pts) I.pts = I.pts.map((q) => (q.p ? { x: q.p[0] + (q.dx || 0), y: q.p[1] + (q.dy || 0), label: q.label } : q));
        if (I.rightAngles) I.rightAngles = I.rightAngles.map((a) => cl({ v: a.v || a.at, p: a.p || a.from, q: a.q || a.to, size: a.size }));
        if (I.dims) I.dims = I.dims.filter((d) => (d.label !== undefined ? d.label : d.text)).map((d) => cl({ p1: d.p1 || d.a, p2: d.p2 || d.b, label: d.label !== undefined ? d.label : d.text, bulge: Math.abs(d.bulge || 18) }));
        if (I.blanks) I.blanks = I.blanks.map((b) => cl({ x: b.x, y: b.y, w: b.w, h: b.h, label: b.label || b.text, suffix: b.suffix || b.unit, arrowTo: b.arrowTo }));
        if (I.arcs) I.arcs = I.arcs.map((a) => cl({ v: a.v || a.at, p: a.p || a.from, q: a.q || a.to, r: a.r, label: a.label || undefined, dx: a.dx, dy: a.dy }));
      }
      return H.norm(r0);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w531',e)}}
