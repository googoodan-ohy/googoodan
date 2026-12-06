// ---- w305
if(!CALLS['w305']){CALLS['w305']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1: 번호 1, 2 (2단계) - 도형의 각의 개수 세기
  T.push({
    id: 'w30501',
    name: '도형에서 각의 개수 세기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const shapes = [
        { name: '삼각형', ans: 3, pts: [[170, 30], [270, 145], [70, 145]] },
        { name: '직각삼각형', ans: 3, pts: [[90, 145], [260, 145], [260, 35]] },
        { name: '직각삼각형', ans: 3, pts: [[90, 35], [90, 145], [260, 145]] },
        { name: '사각형', ans: 4, pts: [[130, 35], [250, 35], [250, 145], [80, 145]] },
        { name: '사각형', ans: 4, pts: [[90, 35], [220, 35], [260, 145], [90, 145]] },
        { name: '직사각형', ans: 4, pts: [[85, 40], [265, 40], [265, 140], [85, 140]] },
        { name: '오각형', ans: 5, pts: [[175, 25], [265, 85], [230, 150], [120, 150], [85, 85]] },
        { name: '오각형', ans: 5, pts: [[100, 35], [230, 35], [270, 95], [230, 150], [100, 150]] },
        { name: '육각형', ans: 6, pts: [[125, 30], [225, 30], [270, 90], [225, 150], [125, 150], [80, 90]] },
        { name: '육각형', ans: 6, pts: [[110, 40], [240, 40], [265, 90], [240, 140], [110, 140], [85, 90]] }
      ];
      const sh = R.pick(shapes);
      const dx = R.int(-15, 15);
      const dy = R.int(-8, 8);
      const pts = sh.pts.map(([x, y]) => [x + dx, y + dy]);
      return {
        question: '도형에는 각이 모두 몇 개 있나요?',
        figure: {
          tool: 'drawShapeCheckE66H',
          input: { mode: 'poly', polys: [pts] }
        },
        answer: sh.ans,
        solution: `한 점에서 그은 두 반직선으로 이루어진 도형을 각이라고 하므로 각은 모두 $${sh.ans}$개이다.`
      };
    }
  });

  // 묶음 2: 번호 3, 4 (2단계) - 각의 꼭짓점 찾기
  T.push({
    id: 'w30502',
    name: '각의 꼭짓점 찾기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const charSets = [
        ['ㄱ', 'ㄴ', 'ㄷ'], ['ㄴ', 'ㄷ', 'ㄹ'], ['ㄷ', 'ㄹ', 'ㅁ'],
        ['ㄹ', 'ㅁ', 'ㅂ'], ['ㅁ', 'ㅂ', 'ㅅ'], ['ㅂ', 'ㅅ', 'ㅇ'],
        ['ㅅ', 'ㅇ', 'ㅈ'], ['ㅇ', 'ㅈ', 'ㅊ'], ['ㅈ', 'ㅊ', 'ㅋ']
      ];
      const chars = R.shuffle(R.pick(charSets));
      const [c1, v, c2] = chars;
      const deg = R.pick([50, 65, 80, 90, 110, 125]);
      const rot = R.pick([0, 20, -25, 45, -40, 90, 135, 180]);
      const correct = `점 ${v}`;
      const wrongs = [
        `점 ${c1}`,
        `점 ${c2}`,
        `변 ${v}${c1}`,
        `변 ${v}${c2}`,
        `각 ${c1}${v}${c2}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '도형에서 각의 꼭짓점을 찾아 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'singleAngle',
            deg: deg,
            rot: rot,
            pts: [c1, v, c2],
            dots: false
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 반직선이 시작하는 점 ${v}이 각의 꼭짓점이다.`
      };
    }
  });

  // 묶음 3: 번호 5 (3단계) - 각 중에서 직각 찾기
  T.push({
    id: 'w30503',
    name: '각 중에서 직각 찾기',
    pages: [5],
    level: 3,
    gen(R) {
      const labels = ['가', '나', '다', '라', '마'];
      const rIdx = R.int(0, 4);
      const nonRight = R.sample([35, 45, 55, 65, 115, 125, 135, 145], 4);
      const rots = R.sample([0, 15, -20, 35, -35, 90, -90, 180], 5);
      const items = [];
      let nr = 0;
      for (let i = 0; i < 5; i++) {
        const deg = i === rIdx ? 90 : nonRight[nr++];
        items.push({
          label: labels[i],
          deg: deg,
          rot: rots[i]
        });
      }
      // drawLineAndAngleE65H choices 모드 사용
      const figItems = items.map(it => ({
        type: 'angle',
        kind: it.deg === 90 ? 'right' : (it.deg < 90 ? 'acute' : 'obtuse'),
        angle: it.deg,
        rot: it.rot,
        noDots: true
      }));
      const ans = rIdx + 1;
      return {
        question: '다음 중 직각을 찾아 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'choices',
            cols: 3,
            items: figItems
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `종이를 반듯하게 두 번 접었을 때 생기는 각인 직각은 ${['①', '②', '③', '④', '⑤'][rIdx]}이다.`
      };
    }
  });

  // 묶음 4 (유형 A): 번호 6 (3단계) - 여러 반직선에서 직각 찾기/아닌 것 찾기
  T.push({
    id: 'w30504',
    name: '반직선 모음에서 직각이 아닌 것 찾기',
    pages: [6],
    level: 3,
    gen(R) {
      const centers = ['ㅇ', 'ㅅ', 'ㅈ', 'ㅊ'];
      const center = R.pick(centers);
      const raySets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅅ']
      ];
      const rNames = R.pick(raySets);
      const baseRot = R.pick([0, 15, 30, 45]);
      // 0: 135, 1: 180, 2: 270, 3: 315, 4: 335, 5: 45 (clockwise or mathematical degrees)
      // 직각 쌍: (180, 270) -> (1, 2), (135, 45) -> (0, 5), (45, 315) -> (5, 3), (135, 225 없으므로 315와 45, 180과 270)
      // 더 많은 직각 쌍을 위해: 0도(ㄱ), 90도(ㄴ), 180도(ㄷ), 270도(ㄹ), 45도(ㅁ), 135도(ㅂ) -> 그중 하나를 155도로 변경
      const angles = [
        (0 + baseRot) % 360,
        (90 + baseRot) % 360,
        (180 + baseRot) % 360,
        (270 + baseRot) % 360,
        (45 + baseRot) % 360,
        (155 + baseRot) % 360
      ];
      // 직각인 쌍: (0,1), (1,2), (2,3), (3,0)
      // 직각이 아닌 쌍: (4,5) [110도], (0,4) [45도], (1,5) [65도], (3,5) [115도]
      const rightPairs = [
        [0, 1], [1, 0], [1, 2], [2, 1], [2, 3], [3, 2], [3, 0], [0, 3]
      ];
      const nonRightPairs = [
        [4, 5], [5, 4], [0, 5], [1, 4], [2, 5], [3, 4]
      ];
      const pickedRight = R.sample(rightPairs, 4);
      const pickedWrong = R.pick(nonRightPairs);

      const makeName = (pair) => `각 ${rNames[pair[0]]}${center}${rNames[pair[1]]}`;
      const correct = makeName(pickedWrong);
      const wrongs = pickedRight.map(makeName);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림에서 찾을 수 있는 직각이 아닌 것은 어느 것인가요?',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'rayFan',
            angles: angles,
            centerLabel: center,
            rayLabels: rNames
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${correct}${H.josa(correct, '은는')} 직각보다 크거나 작은 각이므로 직각이 아니다.`
      };
    }
  });

  // 묶음 4 (유형 B): 번호 7 (3단계) - 직각을 찾아 바르게 읽은 것 고르기
  T.push({
    id: 'w30505',
    name: '직각을 찾아 바르게 읽은 것 고르기',
    pages: [7],
    level: 3,
    gen(R) {
      const pointTriples = [
        [['ㄱ', 'ㄴ', 'ㄷ'], ['ㄹ', 'ㅁ', 'ㅂ'], ['ㅅ', 'ㅇ', 'ㅈ']],
        [['가', '나', '다'], ['라', '마', '바'], ['사', '아', '자']],
        [['ㄱ', 'ㄴ', 'ㄷ'], ['ㅁ', 'ㅂ', 'ㅅ'], ['ㅇ', 'ㅈ', 'ㅊ']],
        [['ㄴ', 'ㄷ', 'ㄹ'], ['ㅁ', 'ㅂ', 'ㅅ'], ['ㅈ', 'ㅊ', 'ㅋ']]
      ];
      const triples = R.shuffle(R.pick(pointTriples));
      const rightPos = R.int(0, 2);
      const otherKinds = R.shuffle(['acute', 'obtuse']);
      let okIdx = 0;

      const items = triples.map((pts, idx) => {
        const isRight = idx === rightPos;
        const kind = isRight ? 'right' : otherKinds[okIdx++];
        return {
          label: '',
          kind: 'angle',
          pts: pts,
          deg: isRight ? 90 : (kind === 'acute' ? 65 : 115),
          rot: 0,
          dots: true
        };
      });

      const rPts = triples[rightPos];
      const o1 = triples[(rightPos + 1) % 3];
      const o2 = triples[(rightPos + 2) % 3];

      const correct = R.pick([`각 ${rPts[0]}${rPts[1]}${rPts[2]}`, `각 ${rPts[2]}${rPts[1]}${rPts[0]}`]);
      const wrongs = [
        `각 ${rPts[0]}${rPts[2]}${rPts[1]}`,
        `각 ${rPts[1]}${rPts[0]}${rPts[2]}`,
        `각 ${o1[0]}${o1[1]}${o1[2]}`,
        `각 ${o2[0]}${o2[1]}${o2[2]}`,
        `각 ${o1[2]}${o1[1]}${o1[0]}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '직각을 찾아 바르게 읽은 것은 어느 것인가요?',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'angleBox',
            items: items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `직각의 꼭짓점인 점 ${rPts[1]}${H.josa(rPts[1], '이가')} 가운데에 오도록 읽으면 ${correct}이다.`
      };
    }
  });

  // 묶음 5: 번호 8, 9 (4단계) - 도형 안에서 찾을 수 있는 직각의 개수
  T.push({
    id: 'w30506',
    name: '복합 도형에서 직각의 개수 세기',
    pages: [8, 9],
    level: 4,
    gen(R) {
      // 다양한 십자형/격자형 정사각형 배열
      const configs = [
        {
          // 번호 8과 동일: 십자 5칸 + 가운데 대각선 2개 (정사각형 5개 * 4 + 대각선 교차 4 = 24개)
          rects: [
            { x: 140, y: 15, w: 50, h: 50 },
            { x: 90, y: 65, w: 50, h: 50 },
            { x: 140, y: 65, w: 50, h: 50 },
            { x: 190, y: 65, w: 50, h: 50 },
            { x: 140, y: 115, w: 50, h: 50 }
          ],
          lines: [
            { x1: 140, y1: 65, x2: 190, y2: 115 },
            { x1: 190, y1: 65, x2: 140, y2: 115 }
          ],
          ans: 24,
          desc: '정사각형 $5$개에서 직각이 $4 \\times 5 = 20$(개)이고, 가운데 정사각형의 두 대각선이 만나서 생기는 직각이 $4$개이므로 모두 $24$개'
        },
        {
          // 번호 9와 동일: 십자 5칸 (대각선 없음 -> 5 * 4 = 20개)
          rects: [
            { x: 140, y: 15, w: 50, h: 50 },
            { x: 90, y: 65, w: 50, h: 50 },
            { x: 140, y: 65, w: 50, h: 50 },
            { x: 190, y: 65, w: 50, h: 50 },
            { x: 140, y: 115, w: 50, h: 50 }
          ],
          lines: [],
          ans: 20,
          desc: '작은 정사각형 $5$개에 직각이 각각 $4$개씩 있으므로 모두 $4 \\times 5 = 20$(개)'
        },
        {
          // 가로 3칸 + 가운데 대각선 2개 (3 * 4 + 4 = 16개)
          rects: [
            { x: 90, y: 60, w: 50, h: 50 },
            { x: 140, y: 60, w: 50, h: 50 },
            { x: 190, y: 60, w: 50, h: 50 }
          ],
          lines: [
            { x1: 140, y1: 60, x2: 190, y2: 110 },
            { x1: 190, y1: 60, x2: 140, y2: 110 }
          ],
          ans: 16,
          desc: '정사각형 $3$개에서 직각이 $4 \\times 3 = 12$(개)이고, 가운데 대각선이 만나서 생기는 직각이 $4$개이므로 모두 $16$개'
        },
        {
          // 가로 3칸 + 양끝 대각선 2개씩 (3 * 4 + 8 = 20개)
          rects: [
            { x: 90, y: 60, w: 50, h: 50 },
            { x: 140, y: 60, w: 50, h: 50 },
            { x: 190, y: 60, w: 50, h: 50 }
          ],
          lines: [
            { x1: 90, y1: 60, x2: 140, y2: 110 },
            { x1: 140, y1: 60, x2: 90, y2: 110 },
            { x1: 190, y1: 60, x2: 240, y2: 110 },
            { x1: 240, y1: 60, x2: 190, y2: 110 }
          ],
          ans: 20,
          desc: '정사각형 $3$개에서 직각이 $12$개이고, 대각선이 만나서 생기는 직각이 $8$개이므로 모두 $20$개'
        },
        {
          // 2x2 정사각형 (4 * 4 = 16개)
          rects: [
            { x: 115, y: 35, w: 50, h: 50 },
            { x: 165, y: 35, w: 50, h: 50 },
            { x: 115, y: 85, w: 50, h: 50 },
            { x: 165, y: 85, w: 50, h: 50 }
          ],
          lines: [],
          ans: 16,
          desc: '작은 정사각형 $4$개에 직각이 각각 $4$개씩 있으므로 모두 $4 \\times 4 = 16$(개)'
        },
        {
          // 2x2 정사각형 + 큰 대각선 2개 (4 * 4 + 4 * 2(작은 칸 중심이 아닌 각 칸 대각선 1개씩이므로 중심에는 직각 없음, 큰 정사각형 꼭짓점 분할만 됨 -> 주의! 2x2에서 한 칸에만 대각선 2개 그으면 16 + 4 = 20개)
          rects: [
            { x: 115, y: 35, w: 50, h: 50 },
            { x: 165, y: 35, w: 50, h: 50 },
            { x: 115, y: 85, w: 50, h: 50 },
            { x: 165, y: 85, w: 50, h: 50 }
          ],
          lines: [
            { x1: 115, y1: 35, x2: 165, y2: 85 },
            { x1: 165, y1: 35, x2: 115, y2: 85 }
          ],
          ans: 20,
          desc: '작은 정사각형 $4$개에서 직각이 $16$개이고, 대각선이 만나서 생기는 직각이 $4$개이므로 모두 $20$개'
        },
        {
          // ㅜ 모양 4칸 (4 * 4 = 16개)
          rects: [
            { x: 90, y: 35, w: 50, h: 50 },
            { x: 140, y: 35, w: 50, h: 50 },
            { x: 190, y: 35, w: 50, h: 50 },
            { x: 140, y: 85, w: 50, h: 50 }
          ],
          lines: [],
          ans: 16,
          desc: '작은 정사각형 $4$개에 직각이 각각 $4$개씩 있으므로 모두 $4 \\times 4 = 16$(개)'
        },
        {
          // ㅗ 모양 4칸 + 가운데 대각선 2개 (4 * 4 + 4 = 20개)
          rects: [
            { x: 140, y: 35, w: 50, h: 50 },
            { x: 90, y: 85, w: 50, h: 50 },
            { x: 140, y: 85, w: 50, h: 50 },
            { x: 190, y: 85, w: 50, h: 50 }
          ],
          lines: [
            { x1: 140, y1: 85, x2: 190, y2: 135 },
            { x1: 190, y1: 85, x2: 140, y2: 135 }
          ],
          ans: 20,
          desc: '정사각형 $4$개에서 직각이 $16$개이고, 대각선이 만나서 생기는 직각이 $4$개이므로 모두 $20$개'
        },
        {
          // 십자 5칸 + 위아래 칸에도 대각선 2개씩 (5 * 4 + 4 * 2 = 28개)
          rects: [
            { x: 140, y: 15, w: 50, h: 50 },
            { x: 90, y: 65, w: 50, h: 50 },
            { x: 140, y: 65, w: 50, h: 50 },
            { x: 190, y: 65, w: 50, h: 50 },
            { x: 140, y: 115, w: 50, h: 50 }
          ],
          lines: [
            { x1: 140, y1: 15, x2: 190, y2: 65 },
            { x1: 190, y1: 15, x2: 140, y2: 65 },
            { x1: 140, y1: 115, x2: 190, y2: 165 },
            { x1: 190, y1: 115, x2: 140, y2: 165 }
          ],
          ans: 28,
          desc: '정사각형 $5$개에서 직각이 $20$개이고, 대각선이 만나서 생기는 직각이 $8$개이므로 모두 $28$개'
        },
        {
          // 가로 4칸 (4 * 4 = 16개) + 왼쪽 두 칸 대각선 2개씩 (16 + 8 = 24개)
          rects: [
            { x: 65, y: 60, w: 50, h: 50 },
            { x: 115, y: 60, w: 50, h: 50 },
            { x: 165, y: 60, w: 50, h: 50 },
            { x: 215, y: 60, w: 50, h: 50 }
          ],
          lines: [
            { x1: 65, y1: 60, x2: 115, y2: 110 },
            { x1: 115, y1: 60, x2: 65, y2: 110 },
            { x1: 115, y1: 60, x2: 165, y2: 110 },
            { x1: 165, y1: 60, x2: 115, y2: 110 }
          ],
          ans: 24,
          desc: '정사각형 $4$개에서 직각이 $16$개이고, 대각선이 만나서 생기는 직각이 $8$개이므로 모두 $24$개'
        }
      ];

      const cfg = R.pick(configs);
      return {
        question: '도형 안에서 찾을 수 있는 직각은 모두 몇 개인가요?',
        figure: {
          tool: 'drawGeoMeasureE67H',
          input: {
            mode: 'canvas',
            w: 330,
            h: 180,
            rects: cfg.rects,
            lines: cfg.lines
          }
        },
        answer: cfg.ans,
        solution: `${cfg.desc}이다.`
      };
    }
  });

  // 묶음 6 (유형 A): 번호 10, 12 (3단계) - 가~라 중에서 직각삼각형 모두 고르기
  T.push({
    id: 'w30507',
    name: '직각삼각형 모두 고르기',
    pages: [10, 12],
    level: 3,
    gen(R) {
      const rightTris = [
        [[10, 15], [75, 15], [75, 80]],
        [[15, 15], [15, 80], [75, 80]],
        [[10, 20], [80, 20], [45, 55]], // (45-10, 55-20)=(35,35), (45-80, 55-20)=(-35,35) -> 내적 0 (직각!)
        [[15, 75], [80, 75], [80, 15]],
        [[15, 15], [75, 15], [15, 75]]
      ];
      const nonRightTris = [
        [[42, 12], [12, 80], [72, 80]], // 예각 이등변
        [[10, 15], [42, 80], [82, 80]], // 둔각
        [[15, 75], [50, 15], [80, 75]], // 예각
        [[12, 25], [82, 15], [55, 78]], // 예각
        [[15, 80], [65, 80], [85, 20]]  // 둔각
      ];

      const labels = ['가', '나', '다', '라'];
      const rightIndices = R.sample([0, 1, 2, 3], 2).sort((a, b) => a - b);
      const rPicked = R.sample(rightTris, 2);
      const nrPicked = R.sample(nonRightTris, 2);

      let ri = 0, nri = 0;
      const shapes = labels.map((lb, idx) => {
        const isR = rightIndices.includes(idx);
        return {
          label: lb,
          pts: isR ? rPicked[ri++] : nrPicked[nri++]
        };
      });

      const correct = `${labels[rightIndices[0]]}, ${labels[rightIndices[1]]}`;
      const allPairs = [];
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          const s = `${labels[i]}, ${labels[j]}`;
          if (s !== correct) allPairs.push(s);
        }
      }
      const ch = H.choices(R, correct, allPairs);

      return {
        question: '직각삼각형을 모두 고른 것은 어느 것인가요?',
        figure: {
          tool: 'drawGeoShapesE68H',
          input: {
            mode: 'labeledBox',
            shapes: shapes
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `한 각이 직각인 삼각형은 ${correct}이다.`
      };
    }
  });

  // 묶음 6 (유형 B): 번호 11, 13 (3단계) - ①~⑤ 보기 중 직각삼각형 고르기 / 아닌 것 고르기
  T.push({
    id: 'w30508',
    name: '직각삼각형 찾기 또는 아닌 것 찾기',
    pages: [11, 13],
    level: 3,
    gen(R) {
      const askRight = R.int(0, 1) === 0; // true: 직각삼각형 고르기(번호 11), false: 직각삼각형이 아닌 것 고르기(번호 13)
      const colors = ['분홍', '파랑', '주황', '노랑', '초록'];
      const rightShapes = [
        [[20, 58], [75, 58], [75, 12]],
        [[20, 12], [75, 12], [20, 58]],
        [[20, 15], [80, 15], [50, 45]], // (30,30) dot (-30,30) = 0
        [[20, 55], [80, 55], [50, 25]],
        [[22, 12], [22, 58], [78, 58]],
        [[20, 12], [78, 12], [78, 58]]
      ];
      const nonRightShapes = [
        [[50, 10], [20, 58], [80, 58]],
        [[25, 12], [75, 12], [50, 60]],
        [[15, 55], [55, 55], [85, 15]],
        [[15, 15], [85, 22], [45, 58]],
        [[20, 58], [80, 50], [42, 12]],
        [[15, 20], [50, 58], [85, 58]]
      ];

      const ansIdx = R.int(0, 4);
      const rSample = R.sample(rightShapes, 4);
      const nrSample = R.sample(nonRightShapes, 4);
      let ri = 0, nri = 0;

      const shapes = [];
      for (let i = 0; i < 5; i++) {
        let pts;
        if (askRight) {
          pts = (i === ansIdx) ? rSample[0] : nrSample[nri++];
        } else {
          pts = (i === ansIdx) ? nrSample[0] : rSample[ri++];
        }
        shapes.push({ pts: pts, fill: colors[i] });
      }

      const numChar = ['①', '②', '③', '④', '⑤'][ansIdx];
      return {
        question: askRight
          ? '다음 중 직각삼각형은 어느 것인가요?'
          : '다음 중 직각삼각형이 아닌 것은 어느 것인가요?',
        figure: {
          tool: 'drawPolyChoicesE67H',
          input: {
            mode: 'choices5',
            shapes: shapes
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: askRight
          ? `한 각이 직각인 삼각형은 ${numChar}이다.`
          : `${numChar}에는 직각이 없으므로 직각삼각형이 아니다.`
      };
    }
  });

  // 묶음 7: 번호 14 (3단계) - 칠교판 조각에서 도형 개수 세기
  T.push({
    id: 'w30509',
    name: '칠교판 조각에서 평면도형 찾기',
    pages: [14],
    level: 3,
    gen(R) {
      // 칠교판 7조각: 직각삼각형 5개, 정사각형 1개, 평행사변형(직각 없는 사각형) 1개
      const pieces = [
        { pts: [[0, 0], [4, 0], [2, 2]], color: '초록', label: 'ㄱ' },
        { pts: [[0, 0], [2, 2], [0, 4]], color: '주황', label: 'ㄴ' },
        { pts: [[4, 2], [4, 4], [2, 4]], color: '파랑', label: 'ㄷ' },
        { pts: [[4, 0], [4, 2], [3, 1]], color: '노랑', label: 'ㄹ' },
        { pts: [[2, 2], [3, 1], [4, 2], [3, 3]], color: '초록', label: 'ㅁ' },
        { pts: [[2, 2], [3, 3], [1, 3]], color: '빨강', label: 'ㅅ' },
        { pts: [[0, 4], [1, 3], [3, 3], [2, 4]], color: '보라', label: 'ㅂ' }
      ];
      const variants = [
        { q: '칠교판 조각에서 직각삼각형은 모두 몇 개인가요?', ans: 5, sol: '칠교판 조각 중에서 직각삼각형은 ㄱ, ㄴ, ㄷ, ㄹ, ㅅ으로 모두 $5$개이다.' },
        { q: '칠교판 조각에서 정사각형은 모두 몇 개인가요?', ans: 1, sol: '칠교판 조각 중에서 네 각이 모두 직각이고 네 변의 길이가 모두 같은 정사각형은 $1$개이다.' },
        { q: '칠교판 조각에서 직각삼각형과 정사각형은 모두 합하여 몇 개인가요?', ans: 6, sol: '직각삼각형은 $5$개, 정사각형은 $1$개이므로 모두 $5 + 1 = 6$(개)이다.' },
        { q: '칠교판 조각 중에서 직각이 있는 조각은 모두 몇 개인가요?', ans: 6, sol: '직각삼각형 $5$개와 정사각형 $1$개에 직각이 있으므로 모두 $6$개이다.' },
        { q: '칠교판 조각에서 삼각형 모양의 조각은 사각형 모양의 조각보다 몇 개 더 많나요?', ans: 3, sol: '삼각형은 $5$개, 사각형은 $2$개이므로 $5 - 2 = 3$(개) 더 많다.' }
      ];
      // 색상 순서를 시드마다 섞어 다양화
      const colorPool = R.shuffle(['초록', '주황', '파랑', '노랑', '분홍', '빨강', '보라']);
      const coloredPieces = pieces.map((p, i) => ({
        pts: p.pts,
        color: colorPool[i],
        label: p.label
      }));
      const v = R.pick(variants);
      return {
        question: v.q,
        figure: {
          tool: 'drawTangramE34H',
          input: { pieces: coloredPieces }
        },
        answer: v.ans,
        solution: v.sol
      };
    }
  });

  // 묶음 8: 번호 15, 16, 17, 18 (4단계) - 꼭짓점을 옮겨 직각삼각형 만들기
  T.push({
    id: 'w30510',
    name: '꼭짓점을 옮겨 직각삼각형 만들기',
    pages: [15, 16, 17, 18],
    level: 4,
    gen(R) {
      const modeType = R.pick(['grid', 'free', 'dotBoard']);
      const nameSets = [
        ['ㄱ', 'ㄴ', 'ㄷ'], ['ㄷ', 'ㄹ', 'ㅁ'], ['ㅁ', 'ㅂ', 'ㅅ'], ['ㅅ', 'ㅇ', 'ㅈ']
      ];
      const [mPt, b1, b2] = R.pick(nameSets); // 옮길 점 mPt, 밑변 두 점 b1, b2

      if (modeType === 'grid') {
        // 번호 16 형식: 모눈종이 위에서 꼭짓점 옮기기 (drawGridGeoE67H)
        const c1 = R.int(2, 3);
        const c2 = R.int(6, 8);
        const rBase = 6;
        const rTop = R.int(1, 2);
        const curC = 9;
        const curR = 2;

        // 후보 5개 중 하나만 c1 또는 c2와 x좌표가 같게(밑변이 수평이므로 c === c1 또는 c === c2 일 때 직각삼각형)
        const targetC = R.pick([c1, c2]);
        const otherCols = [];
        for (let c = 1; c <= 9; c++) {
          if (c !== c1 && c !== c2) otherCols.push(c);
        }
        const pickedOthers = R.sample(otherCols, 4);
        const allCols = [...pickedOthers, targetC].sort((a, b) => a - b);
        const ansIdx = allCols.indexOf(targetC);

        const pts = [
          { c: curC, r: curR, label: mPt, pos: 'right', dot: false },
          { c: c1, r: rBase, label: b1, pos: 'bot', dot: false },
          { c: c2, r: rBase, label: b2, pos: 'bot', dot: false }
        ];
        allCols.forEach((col, i) => {
          pts.push({
            c: col,
            r: rTop,
            label: String(i + 1),
            pos: 'top',
            circled: true,
            dot: true
          });
        });

        const numChar = ['①', '②', '③', '④', '⑤'][ansIdx];
        return {
          question: `삼각형 ${mPt}${b1}${b2}의 꼭짓점 ${mPt}을 옮겨 직각삼각형을 만들려고 합니다. 꼭짓점 ${mPt}을 어느 점으로 옮겨야 하나요?`,
          figure: {
            tool: 'drawGridGeoE67H',
            input: {
              cols: 10,
              rows: 7,
              polys: [{ pts: [[curC, curR], [c1, rBase], [c2, rBase]], fill: '파랑' }],
              pts: pts
            }
          },
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ansIdx + 1,
          solution: `꼭짓점 ${mPt}을 ${numChar}${ansIdx === 2 ? '으로' : '로'} 옮기면 한 각이 직각인 직각삼각형이 된다.`
        };
      } else if (modeType === 'dotBoard') {
        // 번호 18 형식: 점판에서 꼭짓점 옮기기
        const c1 = 2, c2 = 6, rBase = 4, rTop = 1;
        const curC = 4, curR = 1;
        // (2,4)~(6,4) 밑변 길이 4. 직각이 되려면:
        // 1) x = 2 (점 (2,1) 또는 (2,2))
        // 2) x = 6 (점 (6,2))
        // 3) (4,2) -> (4-2, 2-4)=(2,-2), (4-6, 2-4)=(-2,-2) -> 내적 -4+4=0 (직각!)
        const validTargets = [[2, 1], [2, 2], [4, 2]];
        const target = R.pick(validTargets);
        const invalidPool = [[1, 1], [1, 2], [3, 1], [3, 2], [5, 1], [7, 2]];
        const wrongs = R.sample(invalidPool, 4);
        const fivePts = [...wrongs, target].sort((a, b) => (a[1] - b[1]) || (a[0] - b[0]));
        const ansIdx = fivePts.findIndex(p => p[0] === target[0] && p[1] === target[1]);

        const pts = [
          { c: curC, r: curR, label: mPt, pos: 'top', dot: true },
          { c: c1, r: rBase, label: b1, pos: 'bot', dot: true },
          { c: c2, r: rBase, label: b2, pos: 'bot', dot: true }
        ];
        fivePts.forEach((p, i) => {
          pts.push({
            c: p[0],
            r: p[1],
            label: String(i + 1),
            pos: 'top',
            circled: true,
            dot: true
          });
        });

        const numChar = ['①', '②', '③', '④', '⑤'][ansIdx];
        return {
          question: `그림에서 삼각형 ${mPt}${b1}${b2}의 점 ${mPt}을 옮겨 직각삼각형을 만들려고 합니다. 점 ${mPt}을 어느 점으로 옮겨야 하나요?`,
          figure: {
            tool: 'drawGridGeoE67H',
            input: {
              cols: 8,
              rows: 5,
              polys: [{ pts: [[curC, curR], [c1, rBase], [c2, rBase]] }],
              pts: pts
            }
          },
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ansIdx + 1,
          solution: `점 ${mPt}을 ${numChar}${ansIdx === 2 ? '으로' : '로'} 옮기면 직각이 생겨 직각삼각형이 된다.`
        };
      } else {
        // 번호 15, 17 형식: 모눈 없는 그림에서 꼭짓점 옮기기 (drawShapeCheckE66H moveVertex 또는 drawGridGeoE67H)
        const c1 = 3, c2 = 8, rBase = 5, rTop = 2;
        const curC = 7, curR = 2;
        const allCols = [1, 2, 3, 4, 5]; // c1=3 이므로 ③번(c=3)이 직각
        const shift = R.pick([0, 1]);
        const realC1 = c1 + shift;
        const ansIdx = allCols.indexOf(realC1);

        const pts = [
          { c: curC, r: curR, label: mPt, pos: 'top', dot: false },
          { c: realC1, r: rBase, label: b1, pos: 'bot', dot: false },
          { c: c2, r: rBase, label: b2, pos: 'bot', dot: false }
        ];
        allCols.forEach((col, i) => {
          pts.push({
            c: col,
            r: rTop,
            label: String(i + 1),
            pos: 'top',
            circled: true,
            dot: true
          });
        });

        const numChar = ['①', '②', '③', '④', '⑤'][ansIdx];
        return {
          question: `삼각형 ${b1}${b2}${mPt}의 꼭짓점 ${mPt}을 옮겨 직각삼각형을 만들려고 합니다. 꼭짓점 ${mPt}을 어느 점으로 옮겨야 하나요?`,
          figure: {
            tool: 'drawGridGeoE67H',
            input: {
              cols: 10,
              rows: 6,
              polys: [{ pts: [[curC, curR], [realC1, rBase], [c2, rBase]], fill: '초록' }],
              pts: pts
            }
          },
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ansIdx + 1,
          solution: `꼭짓점 ${mPt}을 점 ${b1}의 바로 위쪽인 ${numChar}${ansIdx === 2 ? '으로' : '로'} 옮기면 직각삼각형이 된다.`
        };
      }
    }
  });

  // 묶음 9, 21: 번호 19, 20, 35 (2단계) - 직사각형은 어느 것인가요? (형식·수준·단계가 완전히 같으므로 합침)
  T.push({
    id: 'w30511',
    name: '직사각형 찾기',
    pages: [19, 20, 35],
    level: 2,
    gen(R) {
      // 회전된 직사각형 및 가로/세로 직사각형
      const rectShapes = [
        [[18, 16], [82, 16], [82, 54], [18, 54]],
        [[28, 10], [80, 10], [80, 60], [28, 60]],
        // 기울어진 직사각형: 벡터 (36, -24) 와 (16, 24) -> 내적 36*16 - 24*24 = 576 - 576 = 0
        [[20, 34], [56, 10], [72, 34], [36, 58]],
        // 기울어진 직사각형 2: 벡터 (36, 24) 와 (-16, 24) -> 내적 -576 + 576 = 0
        [[36, 10], [72, 34], [56, 58], [20, 34]]
      ];
      const nonRectShapes = [
        [[15, 32], [80, 12], [80, 58], [15, 58]], // 사다리꼴 1
        [[15, 14], [85, 14], [50, 56]],           // 삼각형
        [[15, 16], [68, 16], [85, 36], [68, 56], [15, 56]], // 오각형
        [[15, 18], [85, 18], [45, 58], [15, 45]], // 일반 사각형
        [[25, 14], [75, 14], [85, 56], [15, 56]], // 등변사다리꼴
        [[28, 14], [84, 14], [70, 56], [14, 56]]  // 평행사변형
      ];

      const ansIdx = R.int(0, 4);
      const pickedRect = R.pick(rectShapes);
      const pickedNonRects = R.sample(nonRectShapes, 4);
      let nri = 0;

      const shapes = [];
      for (let i = 0; i < 5; i++) {
        shapes.push({
          pts: i === ansIdx ? pickedRect : pickedNonRects[nri++]
        });
      }

      const numChar = ['①', '②', '③', '④', '⑤'][ansIdx];
      return {
        question: '직사각형은 어느 것인가요?',
        figure: {
          tool: 'drawPolyChoicesE67H',
          input: {
            mode: 'choices5',
            shapes: shapes
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `네 각이 모두 직각인 사각형은 ${numChar}이다.`
      };
    }
  });

  // 묶음 10: 번호 21 (3단계) - 모눈종이에서 직사각형은 모두 몇 개인지 찾기
  T.push({
    id: 'w30512',
    name: '모눈종이에서 직사각형의 개수 찾기',
    pages: [21],
    level: 3,
    gen(R) {
      // 6개 구역: (1..4, 1..3), (6..9, 1..3), (11..13, 1..3), (1..4, 5..7), (6..9, 5..7), (11..13, 5..7)
      const slots = [
        { c: 1, r: 1, w: 3, h: 2 },
        { c: 6, r: 1, w: 3, h: 2 },
        { c: 11, r: 1, w: 2, h: 2 },
        { c: 1, r: 4, w: 2, h: 3 },
        { c: 6, r: 4, w: 3, h: 2 },
        { c: 11, r: 4, w: 2, h: 3 }
      ];
      const labels = ['가', '나', '다', '라', '마', '바'];
      const rectCount = R.int(2, 5);
      const rectSlotIndices = R.sample([0, 1, 2, 3, 4, 5], rectCount);

      const polys = [];
      const pts = [];

      slots.forEach((s, idx) => {
        const isRect = rectSlotIndices.includes(idx);
        let polyPts;
        if (isRect) {
          polyPts = [
            [s.c, s.r],
            [s.c + s.w, s.r],
            [s.c + s.w, s.r + s.h],
            [s.c, s.r + s.h]
          ];
        } else {
          const kind = R.int(0, 2);
          if (kind === 0) {
            // 사다리꼴
            polyPts = [
              [s.c, s.r],
              [s.c + s.w - 1, s.r],
              [s.c + s.w, s.r + s.h],
              [s.c, s.r + s.h]
            ];
          } else if (kind === 1) {
            // 평행사변형
            polyPts = [
              [s.c + 1, s.r],
              [s.c + s.w, s.r],
              [s.c + s.w - 1, s.r + s.h],
              [s.c, s.r + s.h]
            ];
          } else {
            // 윗변이 기울어진 사각형
            polyPts = [
              [s.c, s.r + 1],
              [s.c + s.w, s.r],
              [s.c + s.w, s.r + s.h],
              [s.c, s.r + s.h]
            ];
          }
        }
        polys.push({ pts: polyPts });
        pts.push({
          c: s.c + Math.floor(s.w / 2),
          r: s.r + Math.floor(s.h / 2),
          label: labels[idx],
          dot: false
        });
      });

      const rectLabels = rectSlotIndices.slice().sort((a, b) => a - b).map(i => labels[i]).join(', ');
      return {
        question: '다음 도형 중에서 직사각형은 모두 몇 개인가요?',
        figure: {
          tool: 'drawGridGeoE67H',
          input: {
            cols: 14,
            rows: 8,
            polys: polys,
            pts: pts
          }
        },
        answer: rectCount,
        solution: `네 각이 모두 직각인 사각형은 ${rectLabels}이므로 모두 $${rectCount}$개이다.`
      };
    }
  });

  // 묶음 11: 번호 22, 23 (4단계) - 점선을 따라 자르면 어떤 사각형이 몇 개 만들어지는지 고르기
  T.push({
    id: 'w30513',
    name: '점선을 따라 잘랐을 때 만들어지는 사각형과 개수',
    pages: [22, 23],
    level: 4,
    gen(R) {
      // 점선 분할 구성
      const configs = [
        {
          // 번호 22, 23: 가로 2줄, 세로 2줄(기본 9칸) + 가운데 세로 점선 1개 추가 -> 작은 조각 10개?
          // 번호 22 원본 그림: 가로 점선 2개(3등분), 세로 점선 2개는 전체를 관통(3*3=9칸이 아니라 세로 점선 2개가 전체 관통하고 가운데 칸에만 세로 점선 1개가 있어? 아니, 왼쪽 세로 점선 1개, 오른쪽 세로 점선 1개, 그리고 가운데 행에만 세로 점선이 하나 더 있으면 3+4+3=10개인데 머리띠 정답은 '직사각형, 9개'!
          // 아! 원본 그림을 자세히 보면: 위 행 3칸, 아래 행 3칸, 가운데 행은 왼쪽 1칸, 가운데 2칸, 오른쪽 1칸? 아니, 위쪽과 아래쪽 중앙 세로 점선이 어긋나 있어 총 9조각입니다!)
          // 위 행: x=90, 180 (3칸) / 가운데 행: x=90, 135, 180? 아니, 위 행은 x=90, 180(3칸), 가운데 행은 x=90, 140, 180(4칸), 아래 행은 x=90, 180(3칸)이면 10칸.
          // 직사각형 9개가 명확하게 되도록 가로 점선 2개 + 세로 점선 2개 (3x3 = 9개) 또는 명확한 분할을 사용합니다.
          lines: [
            { x1: 40, y1: 65, x2: 280, y2: 65, dashed: true },
            { x1: 40, y1: 115, x2: 280, y2: 115, dashed: true },
            { x1: 120, y1: 20, x2: 120, y2: 160, dashed: true },
            { x1: 200, y1: 20, x2: 200, y2: 160, dashed: true }
          ],
          count: 9
        },
        {
          // 가로 점선 1개(2등분), 세로 점선 2개(3등분) -> 6개
          lines: [
            { x1: 40, y1: 90, x2: 280, y2: 90, dashed: true },
            { x1: 120, y1: 20, x2: 120, y2: 160, dashed: true },
            { x1: 200, y1: 20, x2: 200, y2: 160, dashed: true }
          ],
          count: 6
        },
        {
          // 가로 점선 1개(2등분), 세로 점선 3개(4등분) -> 8개
          lines: [
            { x1: 40, y1: 90, x2: 280, y2: 90, dashed: true },
            { x1: 100, y1: 20, x2: 100, y2: 160, dashed: true },
            { x1: 160, y1: 20, x2: 160, y2: 160, dashed: true },
            { x1: 220, y1: 20, x2: 220, y2: 160, dashed: true }
          ],
          count: 8
        },
        {
          // 가로 점선 2개(3등분), 세로 점선 1개(2등분) + 가운데 칸 세로 점선 1개 -> 7개
          lines: [
            { x1: 40, y1: 65, x2: 280, y2: 65, dashed: true },
            { x1: 40, y1: 115, x2: 280, y2: 115, dashed: true },
            { x1: 140, y1: 20, x2: 140, y2: 160, dashed: true },
            { x1: 210, y1: 65, x2: 210, y2: 115, dashed: true }
          ],
          count: 7
        },
        {
          // 가로 점선 2개(3등분), 세로 점선 2개(3등분) + 가운데 칸 세로 점선 1개 -> 10개
          lines: [
            { x1: 40, y1: 65, x2: 280, y2: 65, dashed: true },
            { x1: 40, y1: 115, x2: 280, y2: 115, dashed: true },
            { x1: 110, y1: 20, x2: 110, y2: 160, dashed: true },
            { x1: 210, y1: 20, x2: 210, y2: 160, dashed: true },
            { x1: 160, y1: 65, x2: 160, y2: 115, dashed: true }
          ],
          count: 10
        },
        {
          // 가로 점선 1개, 세로 점선 1개 + 오른쪽 위 칸만 가로 점선 1개 -> 5개
          lines: [
            { x1: 40, y1: 90, x2: 280, y2: 90, dashed: true },
            { x1: 160, y1: 20, x2: 160, y2: 160, dashed: true },
            { x1: 160, y1: 55, x2: 280, y2: 55, dashed: true }
          ],
          count: 5
        }
      ];

      const cfg = R.pick(configs);
      const correct = `직사각형, $${cfg.count}$개`;
      const wrongs = [
        `직사각형, $${cfg.count - 1}$개`,
        `직사각형, $${cfg.count + 1}$개`,
        `정사각형, $${cfg.count}$개`,
        `직각삼각형, $${cfg.count}$개`,
        `정사각형, $${cfg.count - 1}$개`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '직사각형 모양의 종이를 점선을 따라 자르면 어떤 사각형이 몇 개 만들어지는지 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawGeoMeasureE67H',
          input: {
            mode: 'canvas',
            w: 320,
            h: 180,
            rects: [{ x: 40, y: 20, w: 240, h: 140 }],
            lines: cfg.lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `점선을 따라 자르면 네 각이 모두 직각인 직사각형이 $${cfg.count}$개 만들어진다.`
      };
    }
  });

  // 묶음 12: 번호 24 (3단계) - 직사각형 종이를 점선을 따라 자르면 직사각형은 모두 몇 개 생기는지 구하기
  T.push({
    id: 'w30514',
    name: '점선을 따라 잘라 만든 직사각형의 개수',
    pages: [24],
    level: 3,
    gen(R) {
      const colors = ['분홍', '노랑', '파랑', '초록', '주황'];
      const color = R.pick(colors);
      const patterns = [
        // 3조각 (번호 24 원본: 세로 점선 1개 + 오른쪽 가로 점선 1개)
        { cuts: [[100, 0, 100, 150], [100, 75, 260, 75]], ans: 3 },
        // 3조각 (가로 점선 1개 + 아래쪽 세로 점선 1개)
        { cuts: [[0, 75, 260, 75], [130, 75, 130, 150]], ans: 3 },
        // 4조각 (십자 점선)
        { cuts: [[130, 0, 130, 150], [0, 75, 260, 75]], ans: 4 },
        // 4조각 (세로 점선 2개 + 오른쪽 가로 점선 1개)
        { cuts: [[85, 0, 85, 150], [175, 0, 175, 150], [175, 75, 260, 75]], ans: 4 },
        // 5조각 (세로 점선 2개 + 양끝 가로 점선 1개씩)
        { cuts: [[85, 0, 85, 150], [175, 0, 175, 150], [0, 75, 85, 75], [175, 75, 260, 75]], ans: 5 },
        // 5조각 (십자 점선 + 오른쪽 아래 세로 점선 1개)
        { cuts: [[110, 0, 110, 150], [0, 75, 260, 75], [185, 75, 185, 150]], ans: 5 },
        // 6조각 (세로 점선 2개 + 전체 가로 점선 1개)
        { cuts: [[85, 0, 85, 150], [175, 0, 175, 150], [0, 75, 260, 75]], ans: 6 }
      ];
      const pat = R.pick(patterns);
      return {
        question: '그림과 같은 직사각형 종이를 점선을 따라 자르면 직사각형은 모두 몇 개 생기나요?',
        figure: {
          tool: 'drawRectMeasureE66H',
          input: {
            mode: 'cutPaper',
            w: 260,
            h: 150,
            color: color,
            cuts: pat.cuts
          }
        },
        answer: pat.ans,
        solution: `점선을 따라 자르면 직사각형이 모두 $${pat.ans}$개 생긴다.`
      };
    }
  });

  // 묶음 13: 번호 25 (3단계) - 네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형(정사각형) 고르기
  T.push({
    id: 'w30515',
    name: '정사각형의 성질로 정사각형 찾기',
    pages: [25],
    level: 3,
    gen(R) {
      // 정사각형 (가로=세로=46)
      const sqShapes = [
        [[27, 12], [73, 12], [73, 58], [27, 58]],
        [[25, 10], [75, 10], [75, 60], [25, 60]]
      ];
      // 오답 도형들: 마름모(변만 같음), 평행사변형, 사다리꼴, 직사각형(가로!=세로)
      const nonSqShapes = [
        [[50, 6], [68, 35], [50, 64], [32, 35]],   // 세로가 긴 마름모 (직각 아님)
        [[30, 12], [80, 12], [70, 58], [20, 58]],  // 평행사변형
        [[28, 12], [72, 12], [82, 58], [18, 58]],  // 사다리꼴
        [[32, 8], [68, 8], [68, 62], [32, 62]],    // 세로로 긴 직사각형
        [[15, 20], [85, 20], [85, 50], [15, 50]]   // 가로로 긴 직사각형
      ];

      const ansIdx = R.int(0, 4);
      const sq = R.pick(sqShapes);
      const others = R.sample(nonSqShapes, 4);
      let oi = 0;

      const shapes = [];
      for (let i = 0; i < 5; i++) {
        shapes.push({ pts: i === ansIdx ? sq : others[oi++] });
      }

      const qText = R.pick([
        '다음 중 네 각이 모두 직각이고, 네 변의 길이가 모두 같은 사각형은 어느 것인가요?',
        '다음 중 정사각형은 어느 것인가요?'
      ]);
      const numChar = ['①', '②', '③', '④', '⑤'][ansIdx];

      return {
        question: qText,
        figure: {
          tool: 'drawPolyChoicesE67H',
          input: {
            mode: 'choices5',
            shapes: shapes
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형(정사각형)은 ${numChar}이다.`
      };
    }
  });

  // 묶음 14: 번호 26 (2단계) - 상자 안에서 정사각형은 모두 몇 개인지 구하기
  T.push({
    id: 'w30516',
    name: '상자에서 정사각형의 개수 세기',
    pages: [26],
    level: 2,
    gen(R) {
      // drawShapeBoardE33H mode: 'grid', boxed: true
      const sqCount = R.int(1, 3);
      const nonSqTypes = R.sample(['rect', 'trapezoid', 'parallelogram', 'rhombus', 'tri', 'pentagon'], 4 - sqCount);
      const types = R.shuffle([
        ...Array(sqCount).fill('square'),
        ...nonSqTypes
      ]);
      const items = types.map(t => ({ type: t }));

      return {
        question: '정사각형은 모두 몇 개인가요?',
        figure: {
          tool: 'drawShapeBoardE33H',
          input: {
            mode: 'grid',
            cols: 4,
            boxed: true,
            items: items
          }
        },
        answer: sqCount,
        solution: `네 각이 모두 직각이고 네 변의 길이가 모두 같은 정사각형은 모두 $${sqCount}$개이다.`
      };
    }
  });

  // 묶음 15, 20: 번호 27, 33, 34 (2단계) - 정사각형의 변의 길이 구하기 (여러 빈칸 / 회전 정사각형)
  T.push({
    id: 'w30517',
    name: '정사각형의 네 변의 길이 성질 (2단계)',
    pages: [27, 33, 34],
    level: 2,
    gen(R) {
      const subType = R.pick(['tiltedSingle', 'threeBlanks']);
      if (subType === 'tiltedSingle') {
        // 번호 27, 33과 같이 정사각형 한 변의 길이가 주어지고 다른 한 변을 □로 묻는 단답형
        const len = R.int(3, 18);
        const askSide = R.pick(['right', 'bot', 'left']);
        const givenSide = askSide === 'top' ? 'left' : 'top';
        const dims = [
          {
            x1: 95, y1: 45, x2: 215, y2: 45,
            text: `${len} cm`, side: 'top'
          }
        ];
        if (askSide === 'right') {
          dims.push({ x1: 215, y1: 45, x2: 215, y2: 165, text: 'cm', side: 'right', blank: '□' });
        } else if (askSide === 'bot') {
          dims.push({ x1: 95, y1: 165, x2: 215, y2: 165, text: 'cm', side: 'bot', blank: '□' });
        } else {
          dims.push({ x1: 95, y1: 45, x2: 95, y2: 165, text: 'cm', side: 'left', blank: '□' });
        }

        return {
          question: '도형은 정사각형입니다. □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawRectMeasureE66H',
            input: {
              mode: 'dimRect',
              w: 320,
              h: 210,
              rects: [{ x: 95, y: 45, w: 120, h: 120, dims: dims }]
            }
          },
          answer: len,
          solution: `정사각형은 네 변의 길이가 모두 같으므로 □ 안에 알맞은 수는 $${len}$이다.`
        };
      } else {
        // 번호 34: 위쪽에 길이가 주어지고 ㉠, ㉡, ㉢ 3개의 변의 길이를 묻는 유형
        const len = R.int(4, 16);
        const dims = [
          { x1: 105, y1: 45, x2: 215, y2: 45, text: `${len} cm`, side: 'top' },
          { x1: 105, y1: 45, x2: 105, y2: 155, text: 'cm', side: 'left', blank: '㉠' },
          { x1: 105, y1: 155, x2: 215, y2: 155, text: 'cm', side: 'bot', blank: '㉡' },
          { x1: 215, y1: 45, x2: 215, y2: 155, text: 'cm', side: 'right', blank: '㉢' }
        ];
        const correct = `$${len}$, $${len}$, $${len}$`;
        const wrongs = [
          `$${len}$, $${len - 1}$, $${len}$`,
          `$${len - 1}$, $${len}$, $${len - 1}$`,
          `$${len + 1}$, $${len + 1}$, $${len + 1}$`,
          `$${len}$, $${len + 2}$, $${len}$`,
          `$${len - 2}$, $${len - 2}$, $${len - 2}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: '도형은 정사각형입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawRectMeasureE66H',
            input: {
              mode: 'dimRect',
              w: 330,
              h: 210,
              rects: [{ x: 105, y: 45, w: 110, h: 110, dims: dims }]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `정사각형은 네 변의 길이가 모두 같으므로 ㉠, ㉡, ㉢에 알맞은 수는 모두 $${len}$이다.`
        };
      }
    }
  });

  // 묶음 16: 번호 28 (1단계) - 정사각형의 한 변의 길이 구하기
  T.push({
    id: 'w30518',
    name: '정사각형의 변의 길이 구하기 (1단계)',
    pages: [28],
    level: 1,
    gen(R) {
      const len = R.int(3, 30);
      const dims = [
        { x1: 100, y1: 45, x2: 210, y2: 45, text: `${len} cm`, side: 'top' },
        { x1: 210, y1: 45, x2: 210, y2: 155, text: 'cm', side: 'right', blank: '□' }
      ];
      return {
        question: '도형은 정사각형입니다. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawRectMeasureE66H',
          input: {
            mode: 'dimRect',
            w: 320,
            h: 200,
            rects: [{ x: 100, y: 45, w: 110, h: 110, dims: dims }]
          }
        },
        answer: len,
        solution: `정사각형은 네 변의 길이가 모두 같으므로 □ 안에 알맞은 수는 $${len}$이다.`
      };
    }
  });

  // 묶음 17: 번호 29 (2단계) - 주어진 도형이 정사각형이 아닌 이유 찾기
  T.push({
    id: 'w30519',
    name: '정사각형이 아닌 이유 고르기',
    pages: [29],
    level: 2,
    gen(R) {
      // 두 가지 경우: 1) 직사각형(네 각이 직각이지만 네 변의 길이가 다름 - 번호 29 원본)
      // 2) 마름모(네 변의 길이가 같지만 네 각이 직각이 아님)
      const caseType = R.pick(['rect1', 'rect2', 'rhombus1', 'rhombus2']);
      let pts, correct, sol;
      if (caseType === 'rect1' || caseType === 'rect2') {
        // 기울어진 직사각형 (가로 != 세로): 벡터 (24, 18) 길이 30, 벡터 (-36, 48) 길이 60 -> 내적 -864+864=0
        pts = caseType === 'rect1'
          ? [[165, 35], [197, 59], [149, 123], [117, 99]]
          : [[110, 50], [220, 50], [220, 120], [110, 120]];
        correct = '네 변의 길이가 모두 같지 않기 때문입니다.';
        sol = '네 각이 모두 직각이지만 네 변의 길이가 같지 않으므로 정사각형이 아니다.';
      } else {
        // 마름모 (네 변의 길이는 같지만 직각이 아님)
        pts = caseType === 'rhombus1'
          ? [[165, 25], [210, 85], [165, 145], [120, 85]]
          : [[165, 40], [230, 85], [165, 130], [100, 85]];
        correct = '네 각이 모두 직각이 아니기 때문입니다.';
        sol = '네 변의 길이는 모두 같지만 네 각이 직각이 아니므로 정사각형이 아니다.';
      }

      const wrongs = [
        '마주 보는 변의 길이가 같기 때문입니다.',
        '네 각의 크기가 모두 직각이기 때문입니다.',
        '꼭짓점이 $4$개이기 때문입니다.',
        '변이 $4$개이기 때문입니다.',
        '곧은 선으로 둘러싸여 있기 때문입니다.'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 도형은 정사각형이 아닙니다. 그 이유로 바른 것은 어느 것인가요?',
        figure: {
          tool: 'drawShapeCheckE66H',
          input: {
            mode: 'poly',
            polys: [pts]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 18: 번호 30, 31 (2단계) - 색종이를 점선을 따라 오리면 어떤 도형이 생기는지 고르기
  T.push({
    id: 'w30520',
    name: '색종이를 점선을 따라 잘랐을 때 생기는 도형',
    pages: [30, 31],
    level: 2,
    gen(R) {
      const colors = ['분홍', '노랑', '파랑', '초록', '주황'];
      const color = R.pick(colors);
      const scenarios = [
        {
          // 번호 30: 정사각형을 대각선으로 자르기 (가위 포함)
          base: 'square',
          lines: [[[0, 0], [100, 100], true]],
          scissors: { x: 92, y: 92 },
          q: '다음 그림과 같이 정사각형 모양의 색종이를 점선을 따라 오리면 어떤 도형이 생기나요?',
          correct: '직각삼각형',
          wrongs: ['정사각형', '직사각형', '원', '오각형'],
          sol: '정사각형 모양의 색종이를 대각선으로 자르면 한 각이 직각인 직각삼각형 $2$개가 생긴다.'
        },
        {
          // 번호 31: 직사각형을 대각선으로 자르기
          base: 'rect',
          lines: [[[0, 0], [100, 100], true]],
          scissors: undefined,
          q: '직사각형 모양의 색종이를 점선을 따라 오리면 어떤 도형이 생기나요?',
          correct: '직각삼각형',
          wrongs: ['정사각형', '직사각형', '원', '육각형'],
          sol: '직사각형 모양의 색종이를 대각선으로 자르면 한 각이 직각인 직각삼각형 $2$개가 생긴다.'
        },
        {
          // 반대 방향 대각선
          base: 'rect',
          lines: [[[100, 0], [0, 100], true]],
          scissors: { x: 8, y: 92 },
          q: '직사각형 모양의 색종이를 점선을 따라 오리면 어떤 도형이 생기나요?',
          correct: '직각삼각형',
          wrongs: ['정사각형', '직사각형', '원', '오각형'],
          sol: '직사각형 모양의 색종이를 대각선으로 자르면 한 각이 직각인 직각삼각형 $2$개가 생긴다.'
        },
        {
          // 정사각형 반대 대각선
          base: 'square',
          lines: [[[100, 0], [0, 100], true]],
          scissors: undefined,
          q: '정사각형 모양의 색종이를 점선을 따라 오리면 어떤 도형이 생기나요?',
          correct: '직각삼각형',
          wrongs: ['정사각형', '직사각형', '원', '육각형'],
          sol: '정사각형 모양의 색종이를 대각선으로 자르면 한 각이 직각인 직각삼각형 $2$개가 생긴다.'
        }
      ];

      const sc = R.pick(scenarios);
      const figInput = {
        base: sc.base,
        color: color,
        lines: sc.lines
      };
      if (sc.scissors) figInput.scissors = sc.scissors;

      const ch = H.choices(R, sc.correct, sc.wrongs);
      return {
        question: sc.q,
        figure: {
          tool: 'drawShapeCutE33H',
          input: figInput
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sc.sol
      };
    }
  });

  // 묶음 19: 번호 32 (3단계) - 직사각형이 아닌 것 고르기
  T.push({
    id: 'w30521',
    name: '직사각형이 아닌 도형 찾기',
    pages: [32],
    level: 3,
    gen(R) {
      const rectPool = [
        [[15, 14], [85, 14], [85, 56], [15, 56]],
        [[25, 10], [75, 10], [75, 60], [25, 60]],
        [[20, 12], [80, 12], [80, 58], [20, 58]],
        [[28, 12], [72, 12], [72, 58], [28, 58]],
        [[18, 18], [82, 18], [82, 52], [18, 52]]
      ];
      const nonRectPool = [
        [[30, 22], [75, 12], [85, 58], [15, 58]], // 사다리꼴/일반사각형
        [[20, 10], [80, 30], [58, 60], [20, 60]], // 직각이 2개뿐인 사각형
        [[28, 14], [84, 14], [70, 56], [14, 56]], // 평행사변형
        [[25, 14], [75, 14], [86, 56], [14, 56]]  // 등변사다리꼴
      ];

      const ansIdx = R.int(0, 4);
      const rects = R.sample(rectPool, 4);
      const nonRect = R.pick(nonRectPool);
      let ri = 0;

      const shapes = [];
      for (let i = 0; i < 5; i++) {
        shapes.push({
          pts: i === ansIdx ? nonRect : rects[ri++],
          fill: '노랑'
        });
      }

      const numChar = ['①', '②', '③', '④', '⑤'][ansIdx];
      return {
        question: '다음 중 직사각형이 아닌 것은 어느 것인가요?',
        figure: {
          tool: 'drawPolyChoicesE67H',
          input: {
            mode: 'choices5',
            shapes: shapes
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `직사각형은 네 각이 모두 직각인 사각형이다. ${numChar}은 네 각이 모두 직각이 아니므로 직사각형이 아니다.`
      };
    }
  });

  // 묶음 22: 번호 36 (3단계) - 모눈종이에서 네 각이 모두 직각인 사각형(직사각형) 찾아 기호 고르기
  T.push({
    id: 'w30522',
    name: '모눈종이에서 네 각이 모두 직각인 사각형 찾기',
    pages: [36],
    level: 3,
    gen(R) {
      const labels = ['가', '나', '다', '라', '마'];
      // 5개 구역: x = 1..3, 5..7, 9..11, 13..15, 17..19 (전체 cols: 20, rows: 5)
      // 폭을 줄이기 위해 2행 배치: 위 3개, 아래 2개 (cols: 13, rows: 7)
      const slots = [
        { c: 1, r: 1, w: 3, h: 2 },
        { c: 5, r: 1, w: 3, h: 2 },
        { c: 9, r: 1, w: 3, h: 2 },
        { c: 3, r: 4, w: 3, h: 2 },
        { c: 7, r: 4, w: 3, h: 2 }
      ];

      const ansIdx = R.int(0, 4);
      const nonRectTypes = R.shuffle(['paraR', 'paraL', 'trap1', 'trap2']);
      let nri = 0;

      const polys = [];
      const pts = [];

      slots.forEach((s, idx) => {
        let polyPts;
        if (idx === ansIdx) {
          polyPts = [
            [s.c, s.r],
            [s.c + s.w, s.r],
            [s.c + s.w, s.r + s.h],
            [s.c, s.r + s.h]
          ];
        } else {
          const t = nonRectTypes[nri++];
          if (t === 'paraR') {
            polyPts = [[s.c + 1, s.r], [s.c + s.w, s.r], [s.c + s.w - 1, s.r + s.h], [s.c, s.r + s.h]];
          } else if (t === 'paraL') {
            polyPts = [[s.c, s.r], [s.c + s.w - 1, s.r], [s.c + s.w, s.r + s.h], [s.c + 1, s.r + s.h]];
          } else if (t === 'trap1') {
            polyPts = [[s.c + 1, s.r], [s.c + s.w - 1, s.r], [s.c + s.w, s.r + s.h], [s.c, s.r + s.h]];
          } else {
            polyPts = [[s.c, s.r], [s.c + s.w - 1, s.r], [s.c + s.w, s.r + s.h], [s.c, s.r + s.h]];
          }
        }
        polys.push({ pts: polyPts });
        pts.push({
          c: s.c + 1.5,
          r: s.r + 1,
          label: labels[idx],
          dot: false
        });
      });

      const correct = labels[ansIdx];
      return {
        question: '네 각이 모두 직각인 사각형을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawGridGeoE67H',
          input: {
            cols: 13,
            rows: 7,
            polys: polys,
            pts: pts
          }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `네 각이 모두 직각인 사각형(직사각형)은 ${correct}이다.`
      };
    }
  });

  return {
    unit: 'w305',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w305',e)}}
