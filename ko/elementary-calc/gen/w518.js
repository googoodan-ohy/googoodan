// ---- w518
if(!CALLS['w518']){CALLS['w518']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['하늘', '파랑', '초록', '노랑', '분홍', '보라'];

  // 묶음 1 (번호 1): 정사각형의 둘레
  T.push({
    id: 'w51801',
    name: '정사각형의 둘레 구하기',
    pages: [1],
    level: 2,
    gen(R) {
      const s = R.int(3, 25);
      const col = R.pick(COLORS);
      const ans = s * 4;
      return {
        question: '정사각형의 둘레는 몇 $\\text{cm}$인지 구하세요.',
        figure: {
          tool: 'drawPeriGeoE172H',
          input: {
            mode: 'square',
            rightLabel: s + ' cm',
            fill: col,
            rightAngles: true
          }
        },
        answer: ans,
        solution: `(정사각형의 둘레) $= ${s} \\times 4 = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 1 (번호 2): 정다각형의 둘레
  T.push({
    id: 'w51802',
    name: '정다각형 모양의 둘레 구하기',
    pages: [2],
    level: 2,
    gen(R) {
      const polyList = [
        { name: '정삼각형', sides: 3 },
        { name: '정사각형', sides: 4 },
        { name: '정오각형', sides: 5 },
        { name: '정육각형', sides: 6 },
        { name: '정팔각형', sides: 8 }
      ];
      const places = ['꽃밭', '화단', '산책로', '정원', '연못', '텃밭'];
      const p = R.pick(polyList);
      const place = R.pick(places);
      const len = R.int(4, 19);
      const col = R.pick(COLORS);
      const ans = len * p.sides;
      return {
        question: `한 변의 길이가 $${len}\\text{ m}$인 ${p.name} 모양의 ${place}${H.josa(place, '이가')} 있습니다. 이 ${place}의 둘레는 몇 $\\text{m}$인지 구하세요.`,
        figure: {
          tool: 'drawPeriGeoE172H',
          input: {
            mode: 'regPoly',
            sides: p.sides,
            sideLabel: len + ' m',
            fill: col
          }
        },
        answer: ans,
        solution: `(${p.name}의 둘레) $= ${len} \\times ${p.sides} = ${ans}(\\text{m})$이다.`
      };
    }
  });

  // 묶음 2, 3 (번호 3, 4): 평행사변형의 넓이 (3단계)
  T.push({
    id: 'w51803',
    name: '평행사변형의 넓이 구하기 (3단계)',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const variant = R.int(1, 3);
      const col = R.pick(COLORS);
      let b, h, ans, fig;
      if (variant === 1) {
        b = R.int(5, 16);
        h = R.int(4, 14);
        ans = b * h;
        fig = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 360,
            h: 190,
            polys: [{ pts: [[130, 35], [290, 35], [230, 145], [70, 145]], fill: col }],
            lines: [
              { a: [290, 35], b: [290, 145], dashed: true },
              { a: [230, 145], b: [290, 145], dashed: true }
            ],
            rightAngles: [{ v: [290, 145], p: [290, 35], q: [230, 145] }],
            dims: [
              { a: [70, 145], b: [230, 145], label: b + ' cm', bulge: 24 },
              { a: [290, 35], b: [290, 145], label: h + ' cm', bulge: -28 }
            ]
          }
        };
      } else if (variant === 2) {
        b = R.int(3, 12);
        h = R.int(6, 16);
        ans = b * h;
        fig = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 340,
            h: 210,
            polys: [{ pts: [[120, 25], [200, 25], [240, 165], [160, 165]], fill: col }],
            lines: [{ a: [200, 25], b: [200, 165], dashed: true }],
            rightAngles: [{ v: [200, 165], p: [200, 25], q: [240, 165] }],
            dims: [
              { a: [160, 165], b: [240, 165], label: b + ' cm', bulge: 24 },
              { a: [200, 25], b: [200, 165], label: h + ' cm', bulge: 28 }
            ]
          }
        };
      } else {
        b = R.int(8, 22);
        h = R.int(5, 15);
        ans = b * h;
        fig = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 380,
            h: 190,
            polys: [{ pts: [[150, 35], [295, 35], [215, 145], [70, 145]], fill: col }],
            lines: [
              { a: [295, 35], b: [295, 145], dashed: true },
              { a: [215, 145], b: [295, 145], dashed: true }
            ],
            rightAngles: [{ v: [295, 145], p: [295, 35], q: [215, 145] }],
            dims: [
              { a: [70, 145], b: [215, 145], label: b + ' cm', bulge: 24 },
              { a: [295, 35], b: [295, 145], label: h + ' cm', bulge: -30 }
            ]
          }
        };
      }
      return {
        question: '평행사변형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: fig,
        answer: ans,
        solution: `(평행사변형의 넓이) $= ${b} \\times ${h} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 4, 5 (번호 5, 6): 사다리꼴의 넓이
  T.push({
    id: 'w51804',
    name: '사다리꼴의 넓이 구하기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const col = R.pick(COLORS);
      const inverted = R.int(0, 1) === 1;
      let topB = R.int(4, 15);
      let botB = R.int(5, 18);
      if (topB === botB) botB += 2;
      let h = R.int(3, 14);
      if (((topB + botB) * h) % 2 !== 0) {
        h += 1;
      }
      const ans = ((topB + botB) * h) / 2;

      let fig;
      if (!inverted) {
        const u = Math.min(topB, botB);
        const l = Math.max(topB, botB);
        fig = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 360,
            h: 200,
            polys: [{ pts: [[120, 45], [240, 45], [285, 150], [75, 150]], fill: col }],
            lines: [{ a: [145, 45], b: [145, 150], dashed: true }],
            rightAngles: [{ v: [145, 150], p: [145, 45], q: [285, 150] }],
            dims: [
              { a: [120, 45], b: [240, 45], label: u + ' cm', bulge: -22 },
              { a: [75, 150], b: [285, 150], label: l + ' cm', bulge: 24 },
              { a: [145, 45], b: [145, 150], label: h + ' cm', bulge: -28 }
            ]
          }
        };
        topB = u;
        botB = l;
      } else {
        const u = Math.max(topB, botB);
        const l = Math.min(topB, botB);
        fig = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 360,
            h: 200,
            polys: [{ pts: [[70, 45], [290, 45], [235, 150], [125, 150]], fill: col }],
            lines: [{ a: [180, 45], b: [180, 150], dashed: true }],
            rightAngles: [{ v: [180, 150], p: [180, 45], q: [235, 150] }],
            dims: [
              { a: [70, 45], b: [290, 45], label: u + ' cm', bulge: -22 },
              { a: [125, 150], b: [235, 150], label: l + ' cm', bulge: 24 },
              { a: [180, 45], b: [180, 150], label: h + ' cm', bulge: -28 }
            ]
          }
        };
        topB = u;
        botB = l;
      }

      return {
        question: '사다리꼴의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: fig,
        answer: ans,
        solution: `(사다리꼴의 넓이) $= (${topB} + ${botB}) \\times ${h} \\div 2 = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 6, 7 (번호 7, 8): m²와 cm² 단위 변환
  T.push({
    id: 'w51805',
    name: 'm²와 cm² 사이의 단위 바꾸기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const a = R.int(2, 19);
      let b = R.int(2, 19);
      while (b === a) b = R.int(2, 19);
      const aCm = a * 10000;
      const bCm = b * 10000;

      const correct = `${aCm}, ${b}`;
      const wrongs = [
        `${a * 1000}, ${b}`,
        `${aCm}, ${b * 10}`,
        `${a * 100}, ${b}`,
        `${a * 1000}, ${b * 10}`,
        `${a * 100000}, ${b}`,
        `${aCm}, ${b * 100}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadBoxE138H',
          input: {
            lines: [
              `(1) ${a} m² = [㉠] cm²`,
              `(2) ${bCm} cm² = [㉡] m²`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ m}^2 = 10000\\text{ cm}^2$이므로 $${a}\\text{ m}^2 = ${aCm}\\text{ cm}^2$이고, $${bCm}\\text{ cm}^2 = ${b}\\text{ m}^2$이다.`
      };
    }
  });

  // 묶음 8 (번호 9): km²와 m² 단위 변환 (두 식)
  T.push({
    id: 'w51806',
    name: 'km²와 m² 사이의 단위 바꾸기 (두 문제)',
    pages: [9],
    level: 2,
    gen(R) {
      const a = R.int(2, 18);
      let b = R.int(2, 25);
      while (b === a) b = R.int(2, 25);
      const aM = a * 1000000;
      const bM = b * 1000000;

      const correct = `${aM}, ${b}`;
      const wrongs = [
        `${a * 100000}, ${b}`,
        `${aM}, ${b * 10}`,
        `${a * 10000}, ${b}`,
        `${a * 100000}, ${b * 10}`,
        `${a * 10000000}, ${b}`,
        `${aM}, ${b * 100}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadBoxE138H',
          input: {
            lines: [
              `(1) ${a} km² = [㉠] m²`,
              `(2) ${bM} m² = [㉡] km²`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ km}^2 = 1000000\\text{ m}^2$이므로 $${a}\\text{ km}^2 = ${aM}\\text{ m}^2$이고, $${bM}\\text{ m}^2 = ${b}\\text{ km}^2$이다.`
      };
    }
  });

  // 묶음 9 (번호 10): km²를 m²로 바꾸기 (단답)
  T.push({
    id: 'w51807',
    name: 'km²를 m²로 바꾸기',
    pages: [10],
    level: 2,
    gen(R) {
      const a = R.int(11, 250);
      const ans = a * 1000000;
      return {
        question: `□ 안에 알맞은 수를 쓰세요.\n$${a}\\text{ km}^2 =$ □ $\\text{m}^2$`,
        answer: ans,
        solution: `$1\\text{ km}^2 = 1000000\\text{ m}^2$이므로 $${a}\\text{ km}^2 = ${ans}\\text{ m}^2$이다.`
      };
    }
  });

  // 묶음 10 (번호 11, 12): 두 사람이 그린 마름모의 넓이 비교
  T.push({
    id: 'w51808',
    name: '마름모의 넓이 비교하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const names = ['희민', '영주', '민영', '주찬', '서준', '하은', '도윤', '지우', '시우', '수아'];
      const picked = R.sample(names, 2);
      const n1 = picked[0];
      const n2 = picked[1];

      let d1a = R.int(6, 24);
      let d1b = R.int(6, 24);
      if ((d1a * d1b) % 2 !== 0) d1a += 1;
      let d2a = R.int(6, 24);
      let d2b = R.int(6, 24);
      if ((d2a * d2b) % 2 !== 0) d2a += 1;

      while (d1a * d1b === d2a * d2b) {
        d2b += 2;
      }

      const area1 = (d1a * d1b) / 2;
      const area2 = (d2a * d2b) / 2;
      const askWider = R.int(0, 1) === 0;
      const winner = askWider
        ? (area1 > area2 ? n1 : n2)
        : (area1 < area2 ? n1 : n2);
      const askWord = askWider ? '그린 마름모의 넓이가 더 넓은 사람의 마름모 넓이는' : '그린 마름모의 넓이가 더 좁은 사람의 마름모 넓이는';
      const ans = askWider ? Math.max(area1, area2) : Math.min(area1, area2);

      return {
        question: `${n1}${H.josa(n1, '이가') === '이' ? '이와' : '와'} ${n2}${H.josa(n2, '이가') === '이' ? '이는' : '는'} 각각 다음 길이를 두 대각선으로 하는 마름모를 그렸습니다. ${askWord} 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: {
          tool: 'drawQuadBoxE138H',
          input: {
            lines: [
              `[${n1}] ${d1a} cm, ${d1b} cm`,
              `[${n2}] ${d2a} cm, ${d2b} cm`
            ]
          }
        },
        answer: ans,
        solution: `${n1}: $${d1a} \\times ${d1b} \\div 2 = ${area1}(\\text{cm}^2)$, ${n2}: $${d2a} \\times ${d2b} \\div 2 = ${area2}(\\text{cm}^2)$이므로 ${winner}의 마름모 넓이는 $${ans}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 11 (번호 13, 14): 1 cm² 모눈으로 직사각형 넓이 구하기
  T.push({
    id: 'w51809',
    name: '모눈종이를 보고 직사각형의 넓이 구하기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const w = R.int(3, 6);
      const h = R.int(2, 4);
      const cols = w + 3;
      const rows = h + 2;
      const area = w * h;
      const col = R.pick(COLORS);

      const correct = `${w}, ${h}, ${area}`;
      const wrongs = [
        `${h}, ${w}, ${area}`,
        `${w}, ${h}, ${(w + h) * 2}`,
        `${w + 1}, ${h}, ${(w + 1) * h}`,
        `${w}, ${h + 1}, ${w * (h + 1)}`,
        `${w}, ${h}, ${w + h}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawAreaGridE173H',
          input: {
            cols: cols,
            rows: rows,
            unitPos: 'topLeft',
            rects: [{ color: col, c: 1, r: 1, w: w, h: h }],
            footerBox: [
              '[1 cm²]가 직사각형의 가로에 [㉠]개, 세로에 [㉡]개 있습니다.',
              '(직사각형의 넓이) = [㉠] × [㉡] = [㉢] (cm²)'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ cm}^2$가 가로에 $${w}$개, 세로에 $${h}$개 있으므로 직사각형의 넓이는 $${w} \\times ${h} = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 12, 13 (번호 15, 16): 직사각형의 넓이 식 완성하기
  T.push({
    id: 'w51810',
    name: '직사각형의 넓이 식 완성하기',
    pages: [15, 16],
    level: 2,
    gen(R) {
      const w = R.int(4, 15);
      let h = R.int(3, 12);
      while (h === w) h = R.int(3, 12);
      const area = w * h;
      const col = R.pick(COLORS);
      const askW = R.int(0, 1) === 0;

      const firstBlank = askW ? w : h;
      const lineStr = askW
        ? `(직사각형의 넓이) = [㉠] × ${h} = [㉡] (cm²)`
        : `(직사각형의 넓이) = ${w} × [㉠] = [㉡] (cm²)`;

      const correct = `${firstBlank}, ${area}`;
      const wrongs = [
        `${askW ? h : w}, ${area}`,
        `${firstBlank}, ${(w + h) * 2}`,
        `${firstBlank}, ${w + h}`,
        `${firstBlank + 1}, ${(firstBlank + 1) * (askW ? h : w)}`,
        `${firstBlank}, ${area + 10}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '직사각형의 넓이를 구하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 360,
            h: 220,
            polys: [{ pts: [[90, 30], [270, 30], [270, 125], [90, 125]], fill: col }],
            dims: [
              { p1: [90, 125], p2: [270, 125], label: w + ' cm', bulge: 24 },
              { p1: [270, 30], p2: [270, 125], label: h + ' cm', bulge: -28 }
            ],
            box: {
              lines: [lineStr],
              y: 165,
              fontSize: 15
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(직사각형의 넓이) $= (\\text{가로}) \\times (\\text{세로}) = ${w} \\times ${h} = ${area}(\\text{cm}^2)$이므로 ㉠은 $${firstBlank}$, ㉡은 $${area}$이다.`
      };
    }
  });

  // 묶음 14, 15 (번호 17, 18): 정사각형의 넓이 식 완성하기
  T.push({
    id: 'w51811',
    name: '정사각형의 넓이 식 완성하기',
    pages: [17, 18],
    level: 2,
    gen(R) {
      const s = R.int(4, 16);
      const area = s * s;
      const col = R.pick(COLORS);

      const correct = `${s}, ${area}`;
      const wrongs = [
        `${s}, ${s * 4}`,
        `${4}, ${s * 4}`,
        `${s}, ${s * 2}`,
        `${s + 1}, ${(s + 1) * s}`,
        `${s}, ${area + 10}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '정사각형의 넓이를 구하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 360,
            h: 230,
            polys: [{ pts: [[125, 25], [235, 25], [235, 135], [125, 135]], fill: col }],
            dims: [
              { p1: [235, 25], p2: [235, 135], label: s + ' cm', bulge: -28 }
            ],
            box: {
              lines: [`[㉠] × ${s} = [㉡] (cm²)`],
              y: 165,
              fontSize: 15
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(정사각형의 넓이) $= (\\text{한 변의 길이}) \\times (\\text{한 변의 길이}) = ${s} \\times ${s} = ${area}(\\text{cm}^2)$이므로 ㉠은 $${s}$, ㉡은 $${area}$이다.`
      };
    }
  });

  // 묶음 16 (번호 19, 20): 정사각형 모양 물건의 넓이 문장제
  T.push({
    id: 'w51812',
    name: '정사각형 모양의 넓이 문장제',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const items = ['종이', '색종이', '타일', '손수건', '액자', '방석', '우표', '카드'];
      const item = R.pick(items);
      const s = R.int(5, 25);
      const ans = s * s;
      return {
        question: `한 변이 $${s}\\text{ cm}$인 정사각형 모양의 ${item}${H.josa(item, '이가')} 있습니다. 이 ${item}의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        answer: ans,
        solution: `(정사각형의 넓이) $= ${s} \\times ${s} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 17 (번호 21, 22, 23, 24): 두 직사각형의 넓이 비교
  T.push({
    id: 'w51813',
    name: '두 직사각형의 넓이 비교하기',
    pages: [21, 22, 23, 24],
    level: 3,
    gen(R) {
      let w1 = R.int(8, 22);
      let h1 = R.int(5, 15);
      if (w1 === h1) w1 += 3;
      let s2 = R.int(7, 18);
      while (w1 * h1 === s2 * s2) {
        s2 += 1;
      }
      const area1 = w1 * h1;
      const area2 = s2 * s2;
      const col1 = R.pick(COLORS);
      const col2 = R.pick(COLORS);
      const askWider = R.int(0, 1) === 0;
      const ans = askWider ? Math.max(area1, area2) : Math.min(area1, area2);
      const word = askWider ? '더 넓은' : '더 좁은';
      const targetLabel = (askWider ? area1 > area2 : area1 < area2) ? '가' : '나';

      return {
        question: `두 직사각형 가와 나 중에서 넓이가 ${word} 직사각형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: {
          tool: 'drawAreaGeoE173H',
          input: {
            mode: 'rects',
            items: [
              { label: '가', wLabel: w1 + ' cm', hLabel: h1 + ' cm', color: col1 },
              { label: '나', wLabel: s2 + ' cm', hLabel: s2 + ' cm', color: col2, square: true }
            ]
          }
        },
        answer: ans,
        solution: `가의 넓이는 $${w1} \\times ${h1} = ${area1}(\\text{cm}^2)$이고, 나의 넓이는 $${s2} \\times ${s2} = ${area2}(\\text{cm}^2)$이므로 넓이가 ${word} 직사각형은 ${targetLabel}이고 넓이는 $${ans}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 18 (번호 25, 26, 27, 28): 넓이가 주어졌을 때 직사각형의 한 변의 길이 구하기
  T.push({
    id: 'w51814',
    name: '직사각형의 넓이를 이용하여 한 변의 길이 구하기',
    pages: [25, 26, 27, 28],
    level: 4,
    gen(R) {
      const w = R.int(11, 28);
      const h = R.int(7, 21);
      const area = w * h;
      const col = R.pick(COLORS);
      const style = R.int(0, 1);

      if (style === 0) {
        return {
          question: `넓이가 $${area}\\text{ cm}^2$인 직사각형의 가로는 몇 $\\text{cm}$인지 구하세요.`,
          figure: {
            tool: 'drawGeoAreaE174H',
            input: {
              w: 360,
              h: 190,
              polys: [{ pts: [[85, 30], [275, 30], [275, 150], [85, 150]], fill: col }],
              dims: [
                { p1: [275, 30], p2: [275, 150], label: h + ' cm', bulge: -32 }
              ]
            }
          },
          answer: w,
          solution: `(가로) $\\times ${h} = ${area}$이므로 (가로) $= ${area} \\div ${h} = ${w}(\\text{cm})$이다.`
        };
      } else {
        return {
          question: `직사각형의 넓이는 $${area}\\text{ cm}^2$입니다. □ 안에 알맞은 수를 쓰세요.`,
          figure: {
            tool: 'drawGeoAreaE174H',
            input: {
              w: 360,
              h: 195,
              polys: [{ pts: [[85, 35], [275, 35], [275, 150], [85, 150]], fill: col }],
              dims: [
                { p1: [85, 150], p2: [275, 150], label: '[□] cm', bulge: 26 },
                { p1: [275, 35], p2: [275, 150], label: h + ' cm', bulge: -32 }
              ]
            }
          },
          answer: w,
          solution: `$\\square \\times ${h} = ${area}$이므로 $\\square = ${area} \\div ${h} = ${w}$이다.`
        };
      }
    }
  });

  // 묶음 19 (번호 29): 직사각형의 넓이 구하기 (2단계)
  T.push({
    id: 'w51815',
    name: '직사각형의 넓이 구하기 (2단계)',
    pages: [29],
    level: 2,
    gen(R) {
      const w = R.int(6, 20);
      let h = R.int(4, 15);
      while (h === w) h = R.int(4, 15);
      const ans = w * h;
      const col = R.pick(COLORS);

      return {
        question: '직사각형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 360,
            h: 190,
            polys: [{ pts: [[85, 30], [275, 30], [275, 140], [85, 140]], fill: col }],
            dims: [
              { p1: [85, 140], p2: [275, 140], label: w + ' cm', bulge: 26 },
              { p1: [275, 30], p2: [275, 140], label: h + ' cm', bulge: -32 }
            ]
          }
        },
        answer: ans,
        solution: `(직사각형의 넓이) $= ${w} \\times ${h} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 20 (번호 30): 직사각형의 넓이 구하기 (3단계)
  T.push({
    id: 'w51816',
    name: '직사각형의 넓이 구하기 (3단계)',
    pages: [30],
    level: 3,
    gen(R) {
      const tall = R.int(0, 1) === 1;
      const w = tall ? R.int(3, 9) : R.int(6, 18);
      const h = tall ? R.int(10, 19) : R.int(4, 12);
      const ans = w * h;
      const col = R.pick(COLORS);
      const pts = tall
        ? [[130, 30], [230, 30], [230, 175], [130, 175]]
        : [[85, 45], [275, 45], [275, 155], [85, 155]];

      return {
        question: '직사각형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 360,
            h: 205,
            polys: [{ pts: pts, fill: col }],
            dims: [
              { p1: pts[0], p2: pts[1], label: w + ' cm', bulge: -24 },
              { p1: pts[1], p2: pts[2], label: h + ' cm', bulge: -30 }
            ]
          }
        },
        answer: ans,
        solution: `(직사각형의 넓이) $= ${w} \\times ${h} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 21 (번호 31, 32): 정사각형의 넓이 구하기 (3단계)
  T.push({
    id: 'w51817',
    name: '정사각형의 넓이 구하기 (3단계)',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const s = R.int(6, 22);
      const ans = s * s;
      const col = R.pick(COLORS);
      const tilted = R.int(0, 1) === 1;

      return {
        question: '정사각형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: {
          tool: 'drawAreaGeoE173H',
          input: {
            mode: 'rects',
            items: [
              Object.assign({
                wLabel: s + ' cm',
                color: col,
                square: true,
                tilted: tilted
              }, tilted ? { hLabel: s + ' cm' } : {})
            ]
          }
        },
        answer: ans,
        solution: `(정사각형의 넓이) $= ${s} \\times ${s} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 22 (번호 33, 34): 직사각형 모양 물건의 넓이 구하기
  T.push({
    id: 'w51818',
    name: '직사각형 모양 물건의 넓이 구하기',
    pages: [33, 34],
    level: 2,
    gen(R) {
      const items = ['수첩', '색종이', '공책', '엽서', '메모지', '도화지', '스티커', '달력'];
      const item = R.pick(items);
      const w = R.int(8, 24);
      let h = R.int(5, 16);
      while (h === w) h = R.int(5, 16);
      const ans = w * h;
      const col = R.pick(COLORS);

      return {
        question: `가로가 $${w}\\text{ cm}$, 세로가 $${h}\\text{ cm}$인 직사각형 모양의 ${item}${H.josa(item, '이가')} 있습니다. 이 ${item}의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: {
          tool: 'drawAreaGeoE173H',
          input: {
            mode: 'rects',
            items: [
              { wLabel: w + ' cm', hLabel: h + ' cm', color: col, notebook: item === '수첩' || item === '공책' }
            ]
          }
        },
        answer: ans,
        solution: `(직사각형의 넓이) $= ${w} \\times ${h} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 23 (번호 35, 36, 37, 38): 평행사변형에서 높이가 될 수 있는 선분 찾기
  T.push({
    id: 'w51819',
    name: '평행사변형에서 높이가 될 수 있는 것 고르기',
    pages: [35, 36, 37, 38],
    level: 3,
    gen(R) {
      const col = R.pick(COLORS);
      const variant = R.int(1, 3);
      let fig, pairIdx;

      if (variant === 1) {
        // 35, 37번 형태: 윗변-아랫변 수선 1개, 좌변-우변 수선 1개
        const labels = R.shuffle(['①', '②', '③', '④', '⑤']);
        // labels[0]: 대각선, labels[1]: 왼쪽 변, labels[2]: 아랫변, labels[3]: 좌-우 수선(높이), labels[4]: 상-하 수선(높이)
        pairIdx = [labels[3], labels[4]].sort().join(', ');
        fig = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 360,
            h: 220,
            polys: [{ pts: [[90, 35], [240, 35], [275, 175], [125, 175]], fill: col }],
            lines: [
              { a: [90, 35], b: [275, 175], dashed: true },
              { a: [108, 105], b: [240, 35], dashed: true },
              { a: [240, 35], b: [240, 175], dashed: true }
            ],
            rightAngles: [
              { v: [108, 105], p: [125, 175], q: [240, 35] },
              { v: [240, 175], p: [240, 35], q: [125, 175] }
            ],
            dims: [
              { a: [90, 35], b: [125, 175], label: labels[1], bulge: -24 },
              { a: [125, 175], b: [275, 175], label: labels[2], bulge: 24 }
            ],
            texts: [
              { x: 175, y: 120, text: labels[0], size: 15 },
              { x: 180, y: 65, text: labels[3], size: 15 },
              { x: 222, y: 110, text: labels[4], size: 15 }
            ]
          }
        };
      } else if (variant === 2) {
        // 36번 형태
        const labels = R.shuffle(['①', '②', '③', '④', '⑤']);
        // labels[0]: 좌-우 수선(높이), labels[1]: 대각선, labels[2]: 상-하 수선(높이), labels[3]: 좌변, labels[4]: 아랫변
        pairIdx = [labels[0], labels[2]].sort().join(', ');
        fig = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 360,
            h: 220,
            polys: [{ pts: [[95, 45], [245, 45], [280, 180], [130, 180]], fill: col }],
            lines: [
              { a: [105, 84], b: [245, 45], dashed: true },
              { a: [245, 45], b: [130, 180], dashed: true },
              { a: [185, 45], b: [185, 180], dashed: true }
            ],
            rightAngles: [
              { v: [105, 84], p: [95, 45], q: [245, 45] },
              { v: [185, 180], p: [185, 45], q: [280, 180] }
            ],
            dims: [
              { a: [95, 45], b: [130, 180], label: labels[3], bulge: -24 },
              { a: [130, 180], b: [280, 180], label: labels[4], bulge: 24 }
            ],
            texts: [
              { x: 165, y: 58, text: labels[0], size: 15 },
              { x: 160, y: 125, text: labels[1], size: 15 },
              { x: 202, y: 130, text: labels[2], size: 15 }
            ]
          }
        };
      } else {
        // 38번 형태 (오른쪽으로 기울어진 평행사변형)
        const labels = R.shuffle(['①', '②', '③', '④', '⑤']);
        // labels[0]: 좌변, labels[1]: 대각선, labels[2]: 상-하 수선(높이), labels[3]: 좌-우 수선(높이), labels[4]: 아랫변
        pairIdx = [labels[2], labels[3]].sort().join(', ');
        fig = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 360,
            h: 220,
            polys: [{ pts: [[135, 45], [285, 45], [235, 175], [85, 175]], fill: col }],
            lines: [
              { a: [85, 175], b: [285, 45], dashed: true },
              { a: [175, 45], b: [175, 175], dashed: true },
              { a: [135, 45], b: [260, 110], dashed: true }
            ],
            rightAngles: [
              { v: [175, 175], p: [175, 45], q: [85, 175] },
              { v: [260, 110], p: [285, 45], q: [135, 45] }
            ],
            dims: [
              { a: [85, 175], b: [135, 45], label: labels[0], bulge: 24 },
              { a: [85, 175], b: [235, 175], label: labels[4], bulge: 24 }
            ],
            texts: [
              { x: 145, y: 120, text: labels[1], size: 15 },
              { x: 192, y: 130, text: labels[2], size: 15 },
              { x: 215, y: 105, text: labels[3], size: 15 }
            ]
          }
        };
      }

      const allPairs = [
        '①, ②', '①, ③', '①, ④', '①, ⑤',
        '②, ③', '②, ④', '②, ⑤',
        '③, ④', '③, ⑤', '④, ⑤'
      ];
      const wrongs = allPairs.filter(p => p !== pairIdx);
      const ch = H.choices(R, pairIdx, wrongs);

      return {
        question: '다음 평행사변형에서 높이가 될 수 있는 것을 모두 찾아 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `평행사변형에서 마주 보는 두 변 사이의 수직인 선분의 길이가 높이이므로 높이가 될 수 있는 것은 ${pairIdx}이다.`
      };
    }
  });

  // 묶음 24 (번호 39, 40): 평행사변형을 직사각형으로 바꾸어 넓이 구하는 과정
  T.push({
    id: 'w51820',
    name: '평행사변형의 넓이 구하는 공식 유도하기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const col = R.pick(['초록', '노랑', '하늘', '분홍', '보라']);
      const mode = R.int(1, 3);
      const w = R.int(3, 5);
      const h = R.int(2, 3);
      const cols = w + 3;
      const rows = h + 2;

      let lines, correct, wrongs;
      if (mode === 1) {
        lines = [
          '(평행사변형의 넓이) = (직사각형의 넓이)',
          '= (가로) × ([㉠])',
          '= ([㉡]) × (높이)'
        ];
        correct = '㉠ 세로, ㉡ 밑변의 길이';
        wrongs = [
          '㉠ 밑변의 길이, ㉡ 세로',
          '㉠ 세로, ㉡ 직사각형',
          '㉠ 삼각형, ㉡ 밑변의 길이',
          '㉠ 직사각형, ㉡ 세로'
        ];
      } else if (mode === 2) {
        lines = [
          '(평행사변형의 넓이) = (직사각형의 넓이)',
          '= ([㉠]) × (세로)',
          '= ([㉡]) × (높이)'
        ];
        correct = '㉠ 가로, ㉡ 밑변의 길이';
        wrongs = [
          '㉠ 밑변의 길이, ㉡ 가로',
          '㉠ 가로, ㉡ 직사각형',
          '㉠ 삼각형, ㉡ 밑변의 길이',
          '㉠ 세로, ㉡ 밑변의 길이'
        ];
      } else {
        lines = [
          '(평행사변형의 넓이) = ([㉠]의 넓이)',
          '= (가로) × (세로)',
          '= (밑변의 길이) × ([㉡])'
        ];
        correct = '㉠ 직사각형, ㉡ 높이';
        wrongs = [
          '㉠ 삼각형, ㉡ 높이',
          '㉠ 직사각형, ㉡ 밑변의 길이',
          '㉠ 직사각형, ㉡ 세로',
          '㉠ 사다리꼴, ㉡ 높이'
        ];
      }

      const ch = H.choices(R, correct, wrongs);

      return {
        question: '도형을 보고 ㉠, ㉡ 안에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawGridAreaE174H',
          input: {
            unit: '1 cm²',
            grids: [
              {
                cols: cols,
                rows: rows,
                cell: 24,
                polys: [{ pts: [[2, 1], [2 + w, 1], [1 + w, 1 + h], [1, 1 + h]], fill: col }]
              },
              {
                cols: cols,
                rows: rows,
                cell: 24,
                polys: [
                  { pts: [[2, 1], [2 + w, 1], [2 + w, 1 + h], [2, 1 + h]], fill: col },
                  { pts: [[2, 1], [2, 1 + h], [1, 1 + h]], fill: '흰색' }
                ],
                lines: [{ p1: [2 + w, 1], p2: [1 + w, 1 + h] }]
              }
            ],
            box: {
              lines: lines,
              fontSize: 15
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `평행사변형을 잘라 옮기면 직사각형이 되므로 (평행사변형의 넓이) $= (\\text{직사각형의 넓이}) = (\\text{가로}) \\times (\\text{세로}) = (\\text{밑변의 길이}) \\times (\\text{높이})$이다.`
      };
    }
  });

  // 묶음 25 (번호 41, 42): 평행사변형의 넓이 구하기 (2단계)
  T.push({
    id: 'w51821',
    name: '평행사변형의 넓이 구하기 (2단계)',
    pages: [41, 42],
    level: 2,
    gen(R) {
      const col = R.pick(COLORS);
      const vertical = R.int(0, 1) === 1;
      let b, h, ans, fig;

      if (!vertical) {
        b = R.int(5, 18);
        h = R.int(4, 15);
        ans = b * h;
        fig = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 360,
            h: 190,
            polys: [{ pts: [[130, 35], [290, 35], [230, 145], [70, 145]], fill: col }],
            lines: [
              { a: [290, 35], b: [290, 145], dashed: true },
              { a: [230, 145], b: [290, 145], dashed: true }
            ],
            rightAngles: [{ v: [290, 145], p: [290, 35], q: [230, 145] }],
            dims: [
              { a: [70, 145], b: [230, 145], label: b + ' cm', bulge: 24 },
              { a: [290, 35], b: [290, 145], label: h + ' cm', bulge: -28 }
            ]
          }
        };
      } else {
        b = R.int(4, 15);
        h = R.int(6, 18);
        ans = b * h;
        fig = {
          tool: 'drawAreaGeoE175H',
          input: {
            w: 360,
            h: 210,
            polys: [{ pts: [[130, 25], [260, 65], [260, 165], [130, 125]], fill: col }],
            lines: [
              { a: [130, 125], b: [130, 165], dashed: true },
              { a: [130, 165], b: [260, 165], dashed: true }
            ],
            rightAngles: [{ v: [130, 165], p: [130, 125], q: [260, 165] }],
            dims: [
              { a: [130, 25], b: [130, 125], label: b + ' cm', bulge: 26 },
              { a: [130, 165], b: [260, 165], label: h + ' cm', bulge: 24 }
            ]
          }
        };
      }

      return {
        question: '평행사변형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: fig,
        answer: ans,
        solution: `(평행사변형의 넓이) $= ${b} \\times ${h} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  return {
    unit: 'w518',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w518',e)}}
