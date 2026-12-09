// ---- w520
if(!CALLS['w520']){CALLS['w520']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['하늘', '파랑', '초록', '노랑', '분홍', '보라', '주황'];

  // 묶음 1: 사다리꼴의 넓이 (문항 1, 2, 3, 4) - 3단계
  T.push({
    id: 'w52001',
    name: '사다리꼴의 넓이 구하기',
    pages: [1, 2, 3, 4],
    level: 3,
    gen(R) {
      const h = R.int(5, 14);
      let top = R.int(5, 16);
      let bot = top + R.int(3, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      const area = ((top + bot) * h) / 2;
      const color = R.pick(COLORS);
      const style = R.pick(['iso', 'rightL', 'rightR', 'general']);

      let pts, lines, rightAngles, dims;
      if (style === 'iso') {
        pts = [[130, 35], [270, 35], [310, 145], [90, 145]];
        lines = [{ a: [170, 35], b: [170, 145], dashed: true }];
        rightAngles = [{ v: [170, 145], p: [170, 35], q: [310, 145] }];
        dims = [
          { a: [130, 35], b: [270, 35], label: top + ' cm', bulge: -22 },
          { a: [90, 145], b: [310, 145], label: bot + ' cm', bulge: 24 },
          { a: [170, 35], b: [170, 145], label: h + ' cm', bulge: -24 }
        ];
      } else if (style === 'rightL') {
        pts = [[110, 35], [260, 35], [305, 145], [110, 145]];
        lines = [];
        rightAngles = [
          { v: [110, 35], p: [260, 35], q: [110, 145] },
          { v: [110, 145], p: [110, 35], q: [305, 145] }
        ];
        dims = [
          { a: [110, 35], b: [260, 35], label: top + ' cm', bulge: -22 },
          { a: [110, 145], b: [305, 145], label: bot + ' cm', bulge: 24 },
          { a: [110, 35], b: [110, 145], label: h + ' cm', bulge: 26 }
        ];
      } else if (style === 'rightR') {
        pts = [[95, 35], [285, 35], [285, 145], [140, 145]];
        lines = [];
        rightAngles = [
          { v: [285, 35], p: [95, 35], q: [285, 145] },
          { v: [285, 145], p: [285, 35], q: [140, 145] }
        ];
        dims = [
          { a: [95, 35], b: [285, 35], label: bot + ' cm', bulge: -22 },
          { a: [140, 145], b: [285, 145], label: top + ' cm', bulge: 24 },
          { a: [285, 35], b: [285, 145], label: h + ' cm', bulge: -26 }
        ];
      } else {
        pts = [[145, 35], [265, 35], [315, 145], [95, 145]];
        lines = [{ a: [155, 35], b: [155, 145], dashed: true }];
        rightAngles = [{ v: [155, 145], p: [155, 35], q: [315, 145] }];
        dims = [
          { a: [145, 35], b: [265, 35], label: top + ' cm', bulge: -22 },
          { a: [95, 145], b: [315, 145], label: bot + ' cm', bulge: 24 },
          { a: [155, 35], b: [155, 145], label: h + ' cm', bulge: -24 }
        ];
      }

      return {
        question: '사다리꼴의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 400,
            h: 190,
            polys: [{ pts, fill: color }],
            lines,
            rightAngles,
            dims
          }
        },
        answer: area,
        solution: `$(\\text{사다리꼴의 넓이}) = (${top} + ${bot}) \\times ${h} \\div 2 = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 2: 마름모 모양의 넓이 문장제 (문항 5) - 3단계
  T.push({
    id: 'w52002',
    name: '마름모 모양 땅의 넓이 문장제',
    pages: [5],
    level: 3,
    gen(R) {
      const place = R.pick(['꽃밭', '화단', '텃밭', '잔디밭', '광장']);
      let d1 = R.int(8, 22);
      let d2 = R.int(8, 22);
      if ((d1 * d2) % 2 !== 0) d2 += 1;
      const area = (d1 * d2) / 2;
      return {
        question: `한 대각선의 길이가 $${d1}\\text{ m}$, 다른 대각선의 길이가 $${d2}\\text{ m}$인 마름모 모양의 ${place}${H.josa(place, '이가')} 있습니다. 이 ${place}의 넓이는 몇 $\\text{m}^2$인지 구하세요.`,
        answer: area,
        solution: `마름모 모양 ${place}의 넓이는 $${d1} \\times ${d2} \\div 2 = ${area}(\\text{m}^2)$이다.`
      };
    }
  });

  // 묶음 3: 두 삼각형의 넓이의 합 (문항 6, 7) - 4단계
  T.push({
    id: 'w52003',
    name: '두 삼각형의 넓이의 합 구하기',
    pages: [6, 7],
    level: 4,
    gen(R) {
      let b1 = R.int(6, 15);
      let h1 = R.int(6, 14);
      if ((b1 * h1) % 2 !== 0) h1 += 1;
      let b2 = R.int(6, 15);
      let h2 = R.int(8, 16);
      if ((b2 * h2) % 2 !== 0) b2 += 1;

      const a1 = (b1 * h1) / 2;
      const a2 = (b2 * h2) / 2;
      const ans = a1 + a2;
      const c1 = R.pick(COLORS);
      const c2 = R.pick(COLORS);

      const g1 = {
        w: 190,
        h: 165,
        polys: [{ pts: [[35, 130], [145, 130], [105, 30]], fill: c1 }],
        lines: [{ a: [105, 30], b: [105, 130], dashed: true }],
        rightAngles: [{ v: [105, 130], p: [105, 30], q: [35, 130] }],
        dims: [
          { a: [35, 130], b: [145, 130], label: b1 + ' cm', bulge: 20 },
          { a: [105, 30], b: [105, 130], label: h1 + ' cm', bulge: 22 }
        ]
      };

      const obtuseTop = R.int(0, 1) === 0;
      const g2 = obtuseTop
        ? {
            w: 190,
            h: 165,
            polys: [{ pts: [[70, 35], [170, 35], [40, 135]], fill: c2 }],
            lines: [
              { a: [40, 35], b: [70, 35], dashed: true },
              { a: [40, 35], b: [40, 135], dashed: true }
            ],
            rightAngles: [{ v: [40, 35], p: [70, 35], q: [40, 135] }],
            dims: [
              { a: [70, 35], b: [170, 35], label: b2 + ' cm', bulge: -18 },
              { a: [40, 35], b: [40, 135], label: h2 + ' cm', bulge: 22 }
            ]
          }
        : {
            w: 190,
            h: 165,
            polys: [{ pts: [[45, 30], [165, 130], [75, 130]], fill: c2 }],
            lines: [
              { a: [45, 30], b: [45, 130], dashed: true },
              { a: [45, 130], b: [75, 130], dashed: true }
            ],
            rightAngles: [{ v: [45, 130], p: [45, 30], q: [75, 130] }],
            dims: [
              { a: [75, 130], b: [165, 130], label: b2 + ' cm', bulge: 20 },
              { a: [45, 30], b: [45, 130], label: h2 + ' cm', bulge: 22 }
            ]
          };

      return {
        question: '두 삼각형 가와 나의 넓이의 합은 몇 $\\text{cm}^2$인지 구하세요.',
        figure: {
          tool: 'drawAreaPanelsE175H',
          input: {
            mode: 'pairGeo',
            items: [
              { label: '가', geo: g1 },
              { label: '나', geo: g2 }
            ]
          }
        },
        answer: ans,
        solution: `(가의 넓이)$= ${b1} \\times ${h1} \\div 2 = ${a1}(\\text{cm}^2)$, (나의 넓이)$= ${b2} \\times ${h2} \\div 2 = ${a2}(\\text{cm}^2)$이므로 넓이의 합은 $${a1} + ${a2} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 4: 둘레가 주어진 정사각형의 넓이 (문항 8, 9) - 4단계
  T.push({
    id: 'w52004',
    name: '둘레가 주어진 정사각형의 넓이',
    pages: [8, 9],
    level: 4,
    gen(R) {
      const side = R.int(3, 28);
      const peri = side * 4;
      const area = side * side;
      return {
        question: `둘레가 $${peri}\\text{ cm}$인 정사각형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        answer: area,
        solution: `정사각형의 한 변의 길이는 $${peri} \\div 4 = ${side}(\\text{cm})$이므로 넓이는 $${side} \\times ${side} = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 5: 평행사변형의 넓이 (그림) (문항 10, 11) - 2단계
  T.push({
    id: 'w52005',
    name: '평행사변형의 넓이 구하기 (그림)',
    pages: [10, 11],
    level: 2,
    gen(R) {
      const b = R.int(5, 18);
      const h = R.int(4, 15);
      const area = b * h;
      const color = R.pick(COLORS);
      const outside = R.int(0, 1) === 0;

      const input = outside
        ? {
            w: 400,
            h: 185,
            polys: [{ pts: [[135, 35], [305, 35], [250, 145], [80, 145]], fill: color }],
            lines: [
              { a: [305, 35], b: [305, 145], dashed: true },
              { a: [250, 145], b: [305, 145], dashed: true }
            ],
            rightAngles: [{ v: [305, 145], p: [305, 35], q: [250, 145] }],
            dims: [
              { a: [80, 145], b: [250, 145], label: b + ' cm', bulge: 24 },
              { a: [305, 35], b: [305, 145], label: h + ' cm', bulge: -26 }
            ]
          }
        : {
            w: 400,
            h: 185,
            polys: [{ pts: [[145, 30], [275, 30], [230, 145], [100, 145]], fill: color }],
            lines: [{ a: [160, 30], b: [160, 145], dashed: true }],
            rightAngles: [{ v: [160, 145], p: [160, 30], q: [230, 145] }],
            dims: [
              { a: [100, 145], b: [230, 145], label: b + ' cm', bulge: 24 },
              { a: [160, 30], b: [160, 145], label: h + ' cm', bulge: -26 }
            ]
          };

      return {
        question: '평행사변형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: { tool: 'drawAreaGeoE175H', input },
        answer: area,
        solution: `$(\\text{평행사변형의 넓이}) = (\\text{밑변의 길이}) \\times (\\text{높이}) = ${b} \\times ${h} = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 6: 평행사변형 모양 넓이 실생활 문장제 (문항 12, 13) - 3단계
  T.push({
    id: 'w52006',
    name: '평행사변형 모양의 넓이 실생활 문장제',
    pages: [12, 13],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      const b = R.int(11, 25);
      const h = R.int(8, 19);
      const area = b * h;
      if (mode === 0) {
        const item = R.pick(['도화지', '색종이', '골판지', '한지']);
        return {
          question: `${item}${H.josa(item, '을를')} 밑변의 길이가 $${b}\\text{ cm}$, 높이가 $${h}\\text{ cm}$인 평행사변형 모양이 되도록 잘랐습니다. 자른 ${item}의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
          answer: area,
          solution: `평행사변형 모양으로 자른 ${item}의 넓이는 $${b} \\times ${h} = ${area}(\\text{cm}^2)$이다.`
        };
      } else {
        const place = R.pick(['밭', '화단', '논', '땅', '주차장']);
        return {
          question: `밑변의 길이가 $${b}\\text{ m}$이고 두 밑변 사이의 거리가 $${h}\\text{ m}$인 평행사변형 모양의 ${place}${H.josa(place, '이가')} 있습니다. 이 ${place}의 넓이는 몇 $\\text{m}^2$인지 구하세요.`,
          answer: area,
          solution: `두 밑변 사이의 거리가 평행사변형의 높이이므로 넓이는 $${b} \\times ${h} = ${area}(\\text{m}^2)$이다.`
        };
      }
    }
  });

  // 묶음 7: 평행사변형의 넓이 (글) (문항 14, 15) - 2단계
  T.push({
    id: 'w52007',
    name: '밑변과 높이가 주어진 평행사변형의 넓이',
    pages: [14, 15],
    level: 2,
    gen(R) {
      const b = R.int(6, 25);
      const h = R.int(5, 19);
      const area = b * h;
      return {
        question: `밑변의 길이가 $${b}\\text{ cm}$이고 높이가 $${h}\\text{ cm}$인 평행사변형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        answer: area,
        solution: `$(\\text{평행사변형의 넓이}) = ${b} \\times ${h} = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 8: 평행사변형의 넓이로 밑변 또는 높이 구하기 (문항 16, 17) - 4단계
  T.push({
    id: 'w52008',
    name: '평행사변형의 넓이를 이용하여 밑변이나 높이 구하기',
    pages: [16, 17],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const vertical = R.int(0, 1) === 0;
      const b = R.int(10, 22);
      const h = R.int(8, 18);
      const area = b * h;

      if (vertical) {
        return {
          question: `평행사변형의 넓이가 $${area}\\text{ cm}^2$일 때, □ 안에 알맞은 수를 쓰세요.`,
          figure: {
            tool: 'drawAreaGeoE175H',
            input: {
              w: 400,
              h: 205,
              polys: [{ pts: [[140, 25], [240, 60], [240, 165], [140, 130]], fill: color }],
              lines: [
                { a: [140, 130], b: [140, 165], dashed: true },
                { a: [140, 165], b: [240, 165], dashed: true }
              ],
              rightAngles: [{ v: [140, 165], p: [140, 130], q: [240, 165] }],
              dims: [
                { a: [240, 60], b: [240, 165], label: b + ' cm', bulge: -28 },
                { a: [140, 165], b: [240, 165], label: '[□] cm', bulge: 24 }
              ]
            }
          },
          answer: h,
          solution: `밑변의 길이가 $${b}\\text{ cm}$이므로 높이는 $${area} \\div ${b} = ${h}(\\text{cm})$이다.`
        };
      } else {
        return {
          question: `평행사변형의 넓이는 $${area}\\text{ cm}^2$입니다. □ 안에 알맞은 수를 쓰세요.`,
          figure: {
            tool: 'drawAreaGeoE175H',
            input: {
              w: 400,
              h: 195,
              polys: [{ pts: [[140, 35], [275, 35], [225, 135], [90, 135]], fill: color }],
              lines: [
                { a: [275, 35], b: [275, 135], dashed: true },
                { a: [225, 135], b: [275, 135], dashed: true }
              ],
              rightAngles: [{ v: [275, 135], p: [275, 35], q: [225, 135] }],
              dims: [
                { a: [90, 135], b: [225, 135], label: '[□] cm', bulge: 26 },
                { a: [275, 35], b: [275, 135], label: h + ' cm', bulge: -26 }
              ]
            }
          },
          answer: b,
          solution: `높이가 $${h}\\text{ cm}$이므로 밑변의 길이는 $${area} \\div ${h} = ${b}(\\text{cm})$이다.`
        };
      }
    }
  });

  // 묶음 9: 삼각형에서 높이가 될 수 있는 선분 고르기 (문항 18, 19) - 3단계
  T.push({
    id: 'w52009',
    name: '삼각형에서 높이가 될 수 있는 것 고르기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      const style = R.int(0, 1);
      const perm = R.shuffle(['①', '②', '③', '④', '⑤']);
      // perm[0..2]: 높이가 될 수 있는 세 수선, perm[3..4]: 변 두 개
      const hSet = [perm[0], perm[1], perm[2]].sort().join(', ');
      const wrongs = [
        [perm[0], perm[1], perm[3]].sort().join(', '),
        [perm[0], perm[2], perm[4]].sort().join(', '),
        [perm[1], perm[2], perm[3]].sort().join(', '),
        [perm[0], perm[3], perm[4]].sort().join(', '),
        [perm[1], perm[3], perm[4]].sort().join(', '),
        [perm[2], perm[3], perm[4]].sort().join(', ')
      ];
      const ch = H.choices(R, hSet, wrongs);

      let input;
      if (style === 0) {
        // 정삼각형 가까운 예각삼각형: 세 꼭짓점에서 맞은편 변에 내린 세 수선 + 두 옆변
        const A = [200, 25], B = [95, 175], C = [305, 175];
        const H1 = [200, 175]; // A -> BC
        const H2 = [258, 108]; // B -> AC
        const H3 = [142, 108]; // C -> AB
        input = {
          w: 400,
          h: 205,
          polys: [{ pts: [A, B, C], fill: '흰색' }],
          lines: [
            { a: A, b: H1, dashed: true },
            { a: B, b: H2, dashed: true },
            { a: C, b: H3, dashed: true }
          ],
          rightAngles: [
            { v: H1, p: A, q: B },
            { v: H2, p: B, q: C },
            { v: H3, p: C, q: B }
          ],
          texts: [
            { x: 215, y: 150, text: perm[0], size: 15 },
            { x: 152, y: 145, text: perm[1], size: 15 },
            { x: 248, y: 145, text: perm[2], size: 15 },
            { x: 130, y: 92, text: perm[3], size: 15 },
            { x: 270, y: 92, text: perm[4], size: 15 }
          ]
        };
      } else {
        // 기울어진 예각삼각형
        const A = [275, 25], B = [75, 170], C = [330, 170];
        const H1 = [275, 170]; // A -> BC
        const H2 = [306, 106]; // B -> AC
        const H3 = [234, 55];  // C -> AB
        input = {
          w: 400,
          h: 205,
          polys: [{ pts: [A, B, C], fill: '흰색' }],
          lines: [
            { a: A, b: H1, dashed: true },
            { a: B, b: H2, dashed: true },
            { a: C, b: H3, dashed: true }
          ],
          rightAngles: [
            { v: H1, p: A, q: B },
            { v: H2, p: B, q: C },
            { v: H3, p: C, q: B }
          ],
          texts: [
            { x: 260, y: 132, text: perm[0], size: 15 },
            { x: 195, y: 125, text: perm[1], size: 15 },
            { x: 288, y: 82, text: perm[2], size: 15 },
            { x: 320, y: 95, text: perm[3], size: 15 },
            { x: 200, y: 188, text: perm[4], size: 15 }
          ]
        };
      }

      return {
        question: '삼각형에서 높이가 될 수 있는 것을 모두 짝 지은 것을 고르세요.',
        figure: { tool: 'drawAreaGeoE175H', input },
        choices: ch.choices,
        answer: ch.answer,
        solution: `삼각형의 한 꼭짓점에서 마주 보는 변에 수직으로 그은 선분인 ${hSet}이 높이가 될 수 있다.`
      };
    }
  });

  // 묶음 10: 삼각형의 넓이 구하기 (그림) (문항 20, 21) - 3단계
  T.push({
    id: 'w52010',
    name: '삼각형의 넓이 구하기 (그림)',
    pages: [20, 21],
    level: 3,
    gen(R) {
      let b = R.int(6, 20);
      let h = R.int(5, 18);
      if ((b * h) % 2 !== 0) b += 1;
      const area = (b * h) / 2;
      const color = R.pick(COLORS);
      const style = R.pick(['obtuseR', 'acute', 'obtuseL']);

      let input;
      if (style === 'obtuseR') {
        input = {
          w: 400,
          h: 185,
          polys: [{ pts: [[90, 145], [240, 145], [295, 35]], fill: color }],
          lines: [
            { a: [295, 35], b: [295, 145], dashed: true },
            { a: [240, 145], b: [295, 145], dashed: true }
          ],
          rightAngles: [{ v: [295, 145], p: [295, 35], q: [240, 145] }],
          dims: [
            { a: [90, 145], b: [240, 145], label: b + ' cm', bulge: 24 },
            { a: [295, 35], b: [295, 145], label: h + ' cm', bulge: -26 }
          ]
        };
      } else if (style === 'acute') {
        input = {
          w: 400,
          h: 185,
          polys: [{ pts: [[100, 145], [300, 145], [215, 35]], fill: color }],
          lines: [{ a: [215, 35], b: [215, 145], dashed: true }],
          rightAngles: [{ v: [215, 145], p: [215, 35], q: [300, 145] }],
          dims: [
            { a: [100, 145], b: [300, 145], label: b + ' cm', bulge: 24 },
            { a: [215, 35], b: [215, 145], label: h + ' cm', bulge: 26 }
          ]
        };
      } else {
        input = {
          w: 400,
          h: 185,
          polys: [{ pts: [[105, 35], [310, 145], [165, 145]], fill: color }],
          lines: [
            { a: [105, 35], b: [105, 145], dashed: true },
            { a: [105, 145], b: [165, 145], dashed: true }
          ],
          rightAngles: [{ v: [105, 145], p: [105, 35], q: [165, 145] }],
          dims: [
            { a: [165, 145], b: [310, 145], label: b + ' cm', bulge: 24 },
            { a: [105, 35], b: [105, 145], label: h + ' cm', bulge: 26 }
          ]
        };
      }

      return {
        question: '삼각형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: { tool: 'drawAreaGeoE175H', input },
        answer: area,
        solution: `$(\\text{삼각형의 넓이}) = (\\text{밑변의 길이}) \\times (\\text{높이}) \\div 2 = ${b} \\times ${h} \\div 2 = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 11: 모눈종이에서 넓이가 다른 삼각형 찾기 (문항 22, 23) - 4단계
  T.push({
    id: 'w52011',
    name: '모눈종이에서 넓이가 다른 삼각형 찾기',
    pages: [22, 23],
    level: 4,
    gen(R) {
      const h = R.int(3, 4);
      const sameB = R.int(2, 3);
      const diffB = sameB === 2 ? 3 : 2;
      const oddIdx = R.int(0, 4);
      const color = R.pick(COLORS);
      const labels = ['①', '②', '③', '④', '⑤'];

      const polys = [];
      let curX = 1;
      for (let i = 0; i < 5; i++) {
        const b = i === oddIdx ? diffB : sameB;
        const shift = R.int(0, 2);
        polys.push({
          pts: [
            [curX, 1 + h],
            [curX + b, 1 + h],
            [curX + shift, 1]
          ],
          fill: color,
          label: labels[i]
        });
        curX += b + 1;
      }

      return {
        question: '모눈종이 위의 다섯 삼각형 ①, ②, ③, ④, ⑤ 중에서 넓이가 나머지 네 삼각형과 다른 삼각형을 고르세요.',
        figure: {
          tool: 'drawAreaGridE175H',
          input: {
            mode: 'single',
            cols: curX + 1,
            rows: h + 2,
            cell: 20,
            unitType: R.pick(['cm', 'cm2']),
            polys
          }
        },
        choices: labels,
        answer: oddIdx + 1,
        solution: `다섯 삼각형의 높이는 모두 $${h}\\text{ cm}$로 같고, ${labels[oddIdx]}만 밑변의 길이가 $${diffB}\\text{ cm}$(나머지는 $${sameB}\\text{ cm}$)이므로 넓이가 다르다.`
      };
    }
  });

  // 묶음 12: 삼각형 모양 땅/화단의 넓이 문장제 (문항 24, 25) - 3단계
  T.push({
    id: 'w52012',
    name: '삼각형 모양의 넓이 실생활 문장제',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const place = R.pick(['땅', '화단', '텃밭', '꽃밭', '공원']);
      let b = R.int(6, 20);
      let h = R.int(4, 18);
      if ((b * h) % 2 !== 0) b += 1;
      const area = (b * h) / 2;
      return {
        question: `밑변의 길이가 $${b}\\text{ m}$, 높이가 $${h}\\text{ m}$인 삼각형 모양의 ${place}${H.josa(place, '이가')} 있습니다. 이 ${place}의 넓이는 몇 $\\text{m}^2$인지 구하세요.`,
        answer: area,
        solution: `삼각형 모양 ${place}의 넓이는 $${b} \\times ${h} \\div 2 = ${area}(\\text{m}^2)$이다.`
      };
    }
  });

  // 묶음 13: 넓이가 주어진 삼각형의 높이 구하기 (문항 26, 27) - 4단계
  T.push({
    id: 'w52013',
    name: '삼각형의 넓이를 이용하여 높이 구하기',
    pages: [26, 27],
    level: 4,
    gen(R) {
      const b = R.int(6, 18);
      const h = R.int(5, 16);
      if ((b * h) % 2 !== 0) {
        // 둘 중 하나를 짝수로 보정
      }
      const bEven = (b * h) % 2 !== 0 ? b + 1 : b;
      const area = (bEven * h) / 2;
      const color = R.pick(COLORS);
      const mode = R.int(0, 1);

      if (mode === 0) {
        return {
          question: `삼각형의 넓이가 $${area}\\text{ cm}^2$일 때, □ 안에 알맞은 수를 쓰세요.`,
          figure: {
            tool: 'drawAreaGeoE175H',
            input: {
              w: 400,
              h: 185,
              polys: [{ pts: [[100, 145], [295, 145], [220, 35]], fill: color }],
              lines: [{ a: [220, 35], b: [220, 145], dashed: true }],
              rightAngles: [{ v: [220, 145], p: [220, 35], q: [100, 145] }],
              dims: [
                { a: [100, 145], b: [295, 145], label: bEven + ' cm', bulge: 24 },
                { a: [220, 35], b: [220, 145], label: '[□] cm', bulge: -28 }
              ]
            }
          },
          answer: h,
          solution: `삼각형의 높이를 $\\square\\text{ cm}$라 하면 $${bEven} \\times \\square \\div 2 = ${area}$이므로 $\\square = ${area} \\times 2 \\div ${bEven} = ${h}$이다.`
        };
      } else {
        return {
          question: '넓이가 주어진 삼각형의 높이는 몇 $\\text{cm}$인지 구하세요.',
          figure: {
            tool: 'drawAreaGeoE175H',
            input: {
              w: 400,
              h: 220,
              polys: [{ pts: [[90, 130], [235, 130], [290, 25]], fill: color }],
              lines: [
                { a: [290, 25], b: [290, 130], dashed: true },
                { a: [235, 130], b: [290, 130], dashed: true }
              ],
              rightAngles: [{ v: [290, 130], p: [290, 25], q: [235, 130] }],
              dims: [{ a: [90, 130], b: [235, 130], label: bEven + ' cm', bulge: 22 }],
              botBox: { lines: [`넓이 : ${area} cm²`], align: 'center' }
            }
          },
          answer: h,
          solution: `$(\\text{높이}) = (\\text{넓이}) \\times 2 \\div (\\text{밑변의 길이}) = ${area} \\times 2 \\div ${bEven} = ${h}(\\text{cm})$이다.`
        };
      }
    }
  });

  // 묶음 14: 밑변과 높이가 같은 삼각형 가, 나, 다의 넓이 (문항 28) - 3단계
  T.push({
    id: 'w52014',
    name: '밑변과 높이가 같은 여러 삼각형의 넓이 비교',
    pages: [28],
    level: 3,
    gen(R) {
      let b = R.int(5, 15);
      let h = R.int(6, 16);
      if ((b * h) % 2 !== 0) h += 1;
      const area = (b * h) / 2;
      const color = R.pick(COLORS);

      const input = {
        w: 400,
        h: 190,
        polys: [
          { pts: [[160, 140], [260, 140], [130, 35]], fill: color, label: '가', lx: 162, ly: 105 },
          { pts: [[160, 140], [260, 140], [215, 35]], fill: color, label: '나', lx: 212, ly: 95 },
          { pts: [[160, 140], [260, 140], [315, 35]], fill: color, label: '다', lx: 258, ly: 105 }
        ],
        lines: [
          { a: [80, 35], b: [340, 35] },
          { a: [80, 140], b: [340, 140] },
          { a: [105, 35], b: [105, 140], dashed: true }
        ],
        rightAngles: [
          { v: [105, 35], p: [130, 35], q: [105, 140] },
          { v: [105, 140], p: [105, 35], q: [160, 140] }
        ],
        dims: [
          { a: [160, 140], b: [260, 140], label: b + ' cm', bulge: 22 },
          { a: [105, 35], b: [105, 140], label: h + ' cm', bulge: 26 }
        ]
      };

      return {
        question: '그림과 같이 밑변과 높이가 각각 같은 삼각형 가, 나, 다의 넓이는 각각 몇 $\\text{cm}^2$인지 구하세요.',
        figure: { tool: 'drawAreaGeoE175H', input },
        answer: area,
        solution: `삼각형은 모양이 서로 다르더라도 밑변의 길이와 높이가 각각 같으면 넓이가 모두 같으므로 $${b} \\times ${h} \\div 2 = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 15: 모눈종이 위 삼각형 가, 나, 다 표 완성하기 (문항 29) - 4단계
  T.push({
    id: 'w52015',
    name: '모눈종이 위 삼각형 가, 나, 다의 밑변·높이·넓이 표',
    pages: [29],
    level: 4,
    gen(R) {
      const b = R.int(2, 3);
      const h = R.int(3, 5);
      const bEven = (b * h) % 2 !== 0 ? 2 : b;
      const area = (bEven * h) / 2;
      const topX = 1 + Math.floor((3 * bEven) / 2);
      const color = R.pick(COLORS);

      const correct = `${bEven}, ${h}, ${area}`;
      const wrongs = [
        `${bEven + 1}, ${h}, ${area}`,
        `${bEven}, ${h + 1}, ${area}`,
        `${bEven}, ${h}, ${area * 2}`,
        `${h}, ${bEven}, ${area}`,
        `${bEven}, ${h}, ${area + bEven}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '삼각형 가, 나, 다를 보고 표의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawAreaGridE175H',
          input: {
            mode: 'single',
            cols: 3 * bEven + 2,
            rows: h + 2,
            cell: 24,
            unitType: 'cm2',
            polys: [
              { pts: [[1, 1 + h], [1 + bEven, 1 + h], [topX, 1]], fill: color, label: '가' },
              { pts: [[1 + bEven, 1 + h], [1 + 2 * bEven, 1 + h], [topX, 1]], fill: color, label: '나' },
              { pts: [[1 + 2 * bEven, 1 + h], [1 + 3 * bEven, 1 + h], [topX, 1]], fill: color, label: '다' }
            ],
            table: {
              headers: ['삼각형', '가', '나', '다'],
              rows: [
                ['밑변의 길이(cm)', bEven, bEven, '㉠'],
                ['높이(cm)', h, '㉡', h],
                ['넓이(cm²)', area, '㉢', area]
              ]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `삼각형 가, 나, 다의 밑변의 길이는 모두 $${bEven}\\text{ cm}$이므로 ㉠$= ${bEven}$, 높이는 모두 $${h}\\text{ cm}$이므로 ㉡$= ${h}$, 넓이는 모두 $${bEven} \\times ${h} \\div 2 = ${area}(\\text{cm}^2)$이므로 ㉢$= ${area}$이다.`
      };
    }
  });

  // 묶음 16: 모눈종이 위 마름모의 두 대각선 길이 구하기 (문항 30, 31) - 3단계
  T.push({
    id: 'w52016',
    name: '모눈종이 위 마름모의 두 대각선 구하기',
    pages: [30, 31],
    level: 3,
    gen(R) {
      const halfW = R.int(3, 5);
      const halfH = R.int(2, halfW - 1);
      const d1 = halfW * 2;
      const d2 = halfH * 2;
      const color = R.pick(COLORS);

      const cx = 1 + halfW;
      const cy = 1 + halfH;
      const correct = `${d1} cm, ${d2} cm`;
      const wrongs = [
        `${d2} cm, ${d1} cm`,
        `${halfW} cm, ${halfH} cm`,
        `${d1 + 2} cm, ${d2} cm`,
        `${d1} cm, ${d2 + 2} cm`,
        `${d1 - 1} cm, ${d2 + 1} cm`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '모눈종이 위의 마름모에서 긴 대각선의 길이와 짧은 대각선의 길이를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawAreaGridE175H',
          input: {
            mode: 'single',
            cols: d1 + 2,
            rows: d2 + 2,
            cell: 22,
            unitType: 'cm',
            polys: [
              {
                pts: [
                  [cx, 1],
                  [1 + d1, cy],
                  [cx, 1 + d2],
                  [1, cy]
                ],
                fill: color,
                dashedLines: [
                  [[1, cy], [1 + d1, cy]],
                  [[cx, 1], [cx, 1 + d2]]
                ]
              }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가로 대각선은 모눈 $${d1}$칸이므로 $${d1}\\text{ cm}$, 세로 대각선은 모눈 $${d2}$칸이므로 $${d2}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 17: 두 대각선이 주어진 마름모의 넓이 (문항 32) - 2단계
  T.push({
    id: 'w52017',
    name: '두 대각선의 길이로 마름모의 넓이 구하기',
    pages: [32],
    level: 2,
    gen(R) {
      let d1 = R.int(8, 22);
      let d2 = R.int(6, 18);
      if ((d1 * d2) % 2 !== 0) d2 += 1;
      const area = (d1 * d2) / 2;
      const color = R.pick(COLORS);

      const input = {
        w: 400,
        h: 190,
        polys: [{ pts: [[200, 30], [320, 95], [200, 160], [80, 95]], fill: color }],
        lines: [
          { a: [80, 95], b: [320, 95], dashed: true },
          { a: [200, 30], b: [200, 160], dashed: true }
        ],
        rightAngles: [{ v: [200, 95], p: [200, 30], q: [80, 95] }],
        dims: [
          { a: [80, 95], b: [320, 95], label: d1 + ' cm', bulge: 26 },
          { a: [200, 30], b: [200, 160], label: d2 + ' cm', bulge: -28 }
        ]
      };

      return {
        question: '마름모의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: { tool: 'drawAreaGeoE175H', input },
        answer: area,
        solution: `$(\\text{마름모의 넓이}) = (\\text{한 대각선의 길이}) \\times (\\text{다른 대각선의 길이}) \\div 2 = ${d1} \\times ${d2} \\div 2 = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 18: 반 대각선이 주어진 마름모의 넓이 (문항 33) - 3단계
  T.push({
    id: 'w52018',
    name: '대각선의 반이 주어진 마름모의 넓이 구하기',
    pages: [33],
    level: 3,
    gen(R) {
      const h1 = R.int(4, 14);
      const h2 = R.int(4, 14);
      const d1 = h1 * 2;
      const d2 = h2 * 2;
      const area = (d1 * d2) / 2;
      const color = R.pick(COLORS);

      const input = {
        w: 400,
        h: 190,
        polys: [{ pts: [[200, 25], [315, 95], [200, 165], [85, 95]], fill: color }],
        lines: [
          { a: [85, 95], b: [315, 95], dashed: true },
          { a: [200, 25], b: [200, 165], dashed: true }
        ],
        rightAngles: [{ v: [200, 95], p: [200, 25], q: [315, 95] }],
        dims: [
          { a: [85, 95], b: [200, 95], label: h1 + ' cm', bulge: 22 },
          { a: [200, 25], b: [200, 95], label: h2 + ' cm', bulge: -24 }
        ]
      };

      return {
        question: '마름모의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: { tool: 'drawAreaGeoE175H', input },
        answer: area,
        solution: `마름모의 두 대각선은 서로를 똑같이 둘로 나누므로 두 대각선의 길이는 각각 $${h1} \\times 2 = ${d1}(\\text{cm})$, $${h2} \\times 2 = ${d2}(\\text{cm})$이고, 넓이는 $${d1} \\times ${d2} \\div 2 = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 19: 두 마름모의 넓이 비교 (문항 34, 35) - 3단계
  T.push({
    id: 'w52019',
    name: '두 대각선의 길이가 주어진 마름모의 넓이 비교',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const names = R.sample(['희민', '영주', '지아', '하린', '도윤', '서연', '민준', '수아'], 2);
      let a1 = R.int(8, 18), a2 = R.int(8, 18);
      if ((a1 * a2) % 2 !== 0) a2 += 1;
      let b1 = R.int(8, 18), b2 = R.int(8, 18);
      if ((b1 * b2) % 2 !== 0) b2 += 1;
      while (a1 * a2 === b1 * b2) {
        b1 += 2;
      }
      const areaA = (a1 * a2) / 2;
      const areaB = (b1 * b2) / 2;
      const bigger = areaA > areaB ? areaA : areaB;

      return {
        question: `${names[0]}이와 ${names[1]}이는 각각 아래 길이를 두 대각선으로 하는 마름모를 그렸습니다. 두 사람이 그린 마름모 중에서 더 넓은 마름모의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: {
          tool: 'drawQuadBoxE138H',
          input: {
            lines: [
              `[${names[0]}] ${a1} cm, ${a2} cm`,
              `[${names[1]}] ${b1} cm, ${b2} cm`
            ]
          }
        },
        answer: bigger,
        solution: `${names[0]}이가 그린 마름모의 넓이는 $${a1} \\times ${a2} \\div 2 = ${areaA}(\\text{cm}^2)$이고, ${names[1]}이가 그린 마름모의 넓이는 $${b1} \\times ${b2} \\div 2 = ${areaB}(\\text{cm}^2)$이므로 더 넓은 마름모의 넓이는 $${bigger}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 20: 가오리연(마름모 모양 물건) 넓이 (문항 36) - 2단계
  T.push({
    id: 'w52020',
    name: '마름모 모양 가오리연의 넓이 구하기',
    pages: [36],
    level: 2,
    gen(R) {
      const name = R.pick(['연주', '민호', '지우', '하준', '서윤', '태오']);
      const d1 = R.int(4, 11) * 5;
      let d2 = R.int(4, 11) * 5;
      if ((d1 * d2) % 2 !== 0) d2 += 5;
      const area = (d1 * d2) / 2;
      const color = R.pick(COLORS);

      const input = {
        w: 400,
        h: 190,
        polys: [{ pts: [[185, 25], [295, 95], [185, 165], [75, 95]], fill: color }],
        lines: [
          { a: [75, 95], b: [295, 95], dashed: true },
          { a: [185, 25], b: [185, 165], dashed: true }
        ],
        rightAngles: [{ v: [185, 95], p: [185, 25], q: [295, 95] }],
        dims: [
          { a: [75, 95], b: [295, 95], label: d1 + ' cm', bulge: -26 },
          { a: [185, 25], b: [185, 165], label: d2 + ' cm', bulge: -28 }
        ]
      };

      return {
        question: `${name}는 전통 놀이 시간에 가오리연을 만들었습니다. 가오리연의 몸통은 한 대각선의 길이가 $${d1}\\text{ cm}$이고, 다른 대각선의 길이가 $${d2}\\text{ cm}$인 마름모 모양입니다. ${name}가 만든 가오리연의 몸통의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: { tool: 'drawAreaGeoE175H', input },
        answer: area,
        solution: `가오리연의 몸통은 마름모 모양이므로 넓이는 $${d1} \\times ${d2} \\div 2 = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 21: 마름모의 넓이로 다른 대각선의 길이 구하기 (문항 37, 38) - 4단계
  T.push({
    id: 'w52021',
    name: '마름모의 넓이를 이용하여 대각선의 길이 구하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      let d1 = R.int(8, 20);
      let d2 = R.int(10, 24);
      if ((d1 * d2) % 2 !== 0) d2 += 1;
      const area = (d1 * d2) / 2;
      const color = R.pick(COLORS);

      const input = {
        w: 400,
        h: 195,
        polys: [{ pts: [[200, 25], [320, 95], [200, 165], [80, 95]], fill: color }],
        lines: [
          { a: [80, 95], b: [320, 95], dashed: true },
          { a: [200, 25], b: [200, 165], dashed: true }
        ],
        rightAngles: [{ v: [200, 95], p: [200, 25], q: [320, 95] }],
        dims: [
          { a: [200, 25], b: [200, 165], label: d1 + ' cm', bulge: -28 },
          { a: [80, 95], b: [320, 95], label: '[□] cm', bulge: 26 }
        ]
      };

      return {
        question: `마름모의 넓이가 $${area}\\text{ cm}^2$일 때, □ 안에 알맞은 수를 쓰세요.`,
        figure: { tool: 'drawAreaGeoE175H', input },
        answer: d2,
        solution: `다른 대각선의 길이를 $\\square\\text{ cm}$라 하면 $${d1} \\times \\square \\div 2 = ${area}$이므로 $\\square = ${area} \\times 2 \\div ${d1} = ${d2}$이다.`
      };
    }
  });

  // 묶음 22(1): 모눈종이 위 넓이가 같은 사다리꼴 설명 판별 (문항 39) - 4단계
  T.push({
    id: 'w52022',
    name: '윗변과 아랫변의 합과 높이가 같은 사다리꼴의 성질',
    pages: [39],
    level: 4,
    gen(R) {
      const h = R.int(3, 4);
      const color = R.pick(COLORS);
      // 가: 윗변 2, 아랫변 4 (합 6)
      // 나: 윗변 3, 아랫변 3 (합 6)
      // 다: 윗변 4, 아랫변 2 (합 6)
      const area = (6 * h) / 2;

      const ch = H.choices(
        R,
        '사다리꼴 가, 나, 다의 윗변의 길이와 아랫변의 길이는 각각 모두 같습니다.',
        [
          '윗변의 길이와 아랫변의 길이의 합과 높이가 같은 사다리꼴의 넓이는 모두 같습니다.',
          `사다리꼴 가, 나, 다의 높이는 모두 ${h} cm로 같습니다.`,
          '사다리꼴 가, 나, 다의 윗변의 길이와 아랫변의 길이의 합은 모두 6 cm입니다.',
          `사다리꼴 가, 나, 다의 넓이는 모두 ${area} cm²로 같습니다.`,
          '사다리꼴 가의 아랫변의 길이와 사다리꼴 다의 윗변의 길이는 같습니다.'
        ]
      );

      return {
        question: '모눈종이 위의 사다리꼴 가, 나, 다의 넓이는 모두 같습니다. 그림을 보고 잘못된 설명을 고르세요.',
        figure: {
          tool: 'drawAreaGridE175H',
          input: {
            mode: 'single',
            cols: 14,
            rows: h + 2,
            cell: 20,
            unitType: 'cm2',
            polys: [
              { pts: [[2, 1], [4, 1], [5, 1 + h], [1, 1 + h]], fill: color, label: '가' },
              { pts: [[6, 1], [9, 1], [9, 1 + h], [6, 1 + h]], fill: color, label: '나' },
              { pts: [[10, 1], [14, 1], [13, 1 + h], [11, 1 + h]], fill: color, label: '다' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `사다리꼴 가, 나, 다는 (윗변의 길이)$+$(아랫변의 길이)가 $6\\text{ cm}$로 같고 높이가 $${h}\\text{ cm}$로 같아 넓이가 같지만, 각각의 윗변과 아랫변의 길이는 서로 다르다.`
      };
    }
  });

  // 묶음 22(2): 모눈종이 위 사다리꼴 가, 나 표 완성하기 (문항 40) - 4단계
  T.push({
    id: 'w52023',
    name: '모눈종이 위 사다리꼴 가, 나의 넓이 비교 표 완성하기',
    pages: [40],
    level: 4,
    gen(R) {
      const topA = R.int(1, 2);
      const botA = topA + 3; // 합: 5 또는 7
      const sum = topA + botA;
      const h = R.pick([4, 6]);
      const area = (sum * h) / 2;
      const topB = topA + 1;
      const botB = sum - topB;
      const color = R.pick(COLORS);

      const correct = `${sum}, ${h}, ${area}`;
      const wrongs = [
        `${sum + 1}, ${h}, ${area}`,
        `${sum}, ${h + 1}, ${area}`,
        `${sum}, ${h}, ${area * 2}`,
        `${h}, ${sum}, ${area}`,
        `${sum}, ${h}, ${area + sum}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '모눈종이 위의 사다리꼴 가, 나를 보고 표의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요. 표의 길이 단위는 cm입니다.',
        figure: {
          tool: 'drawAreaGridE175H',
          input: {
            mode: 'single',
            cols: botA + h + 4,
            rows: Math.max(h, sum) + 2,
            cell: 18,
            unitType: 'cm2',
            polys: [
              {
                pts: [
                  [2, 1],
                  [2 + topA, 1],
                  [1 + botA, 1 + h],
                  [1, 1 + h]
                ],
                fill: color,
                label: '가'
              },
              {
                pts: [
                  [botA + 2, 2],
                  [botA + 2 + h, 1],
                  [botA + 2 + h, 1 + botB],
                  [botA + 2, 2 + topB]
                ],
                fill: color,
                label: '나'
              }
            ],
            table: {
              headers: ['사다리꼴', '가', '나'],
              rows: [
                ['윗변+아랫변', sum, '㉠'],
                ['높이(cm)', '㉡', h],
                ['넓이(cm²)', '㉢', area]
              ]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `사다리꼴 가와 나는 윗변과 아랫변의 길이의 합이 모두 $${sum}\\text{ cm}$이므로 ㉠$= ${sum}$, 높이가 모두 $${h}\\text{ cm}$이므로 ㉡$= ${h}$, 넓이는 모두 $${sum} \\times ${h} \\div 2 = ${area}(\\text{cm}^2)$이므로 ㉢$= ${area}$이다.`
      };
    }
  });

  // 묶음 23: 사다리꼴 모양의 텃밭/땅 넓이 (문항 41, 42) - 3단계
  T.push({
    id: 'w52024',
    name: '사다리꼴 모양 땅의 넓이 구하기 (그림)',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const place = R.pick(['텃밭', '땅', '화단', '논', '꽃밭']);
      let top = R.int(6, 15);
      let bot = top + R.int(3, 9);
      let h = R.int(4, 12);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      const area = ((top + bot) * h) / 2;
      const color = R.pick(COLORS);
      const outside = R.int(0, 1) === 0;

      const input = outside
        ? {
            w: 400,
            h: 185,
            polys: [{ pts: [[135, 35], [275, 35], [315, 145], [95, 145]], fill: color }],
            lines: [
              { a: [95, 35], b: [135, 35], dashed: true },
              { a: [95, 35], b: [95, 145], dashed: true }
            ],
            rightAngles: [{ v: [95, 35], p: [135, 35], q: [95, 145] }],
            dims: [
              { a: [135, 35], b: [275, 35], label: top + ' m', bulge: -22 },
              { a: [95, 145], b: [315, 145], label: bot + ' m', bulge: 24 },
              { a: [95, 35], b: [95, 145], label: h + ' m', bulge: 26 }
            ]
          }
        : {
            w: 400,
            h: 185,
            polys: [{ pts: [[130, 35], [270, 35], [310, 145], [90, 145]], fill: color }],
            lines: [{ a: [145, 35], b: [145, 145], dashed: true }],
            rightAngles: [{ v: [145, 145], p: [145, 35], q: [310, 145] }],
            dims: [
              { a: [130, 35], b: [270, 35], label: top + ' m', bulge: -22 },
              { a: [90, 145], b: [310, 145], label: bot + ' m', bulge: 24 },
              { a: [145, 35], b: [145, 145], label: h + ' m', bulge: -24 }
            ]
          };

      return {
        question: `그림과 같은 사다리꼴 모양의 ${place}${H.josa(place, '이가')} 있습니다. 이 ${place}의 넓이는 몇 $\\text{m}^2$인지 구하세요.`,
        figure: { tool: 'drawAreaGeoE175H', input },
        answer: area,
        solution: `사다리꼴 모양 ${place}의 넓이는 $(${top} + ${bot}) \\times ${h} \\div 2 = ${area}(\\text{m}^2)$이다.`
      };
    }
  });

  return {
    unit: 'w520',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w520',e)}}
