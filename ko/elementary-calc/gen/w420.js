// ---- w420
if(!CALLS['w420']){CALLS['w420']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2, 3, 4 · 3단계)
  T.push({
    id: 'w42001',
    name: '마름모의 네 변의 길이의 합으로 한 변의 길이 구하기',
    pages: [1, 2, 3, 4],
    level: 3,
    gen(R) {
      const side = R.int(12, 38);
      const sum = side * 4;
      const mode = R.int(0, 1);
      const pts = [[170, 25], [225, 95], [170, 165], [115, 95]];
      const sidePairs = [
        [pts[1], pts[2], 18],
        [pts[0], pts[1], -18],
        [pts[2], pts[3], 18],
        [pts[3], pts[0], -18]
      ];
      const [a, b, bulge] = R.pick(sidePairs);
      const figure = {
        tool: 'drawQuadGeoE137H',
        input: {
          w: 340,
          h: 190,
          polys: [{ pts }],
          dims: [{ a, b, label: '□ cm', bulge }]
        }
      };
      const question = mode === 0
        ? `다음 사각형은 마름모이고, 네 변의 길이의 합은 $${sum}\\text{ cm}$입니다. □ 안에 알맞은 수를 쓰세요.`
        : `길이가 $${sum}\\text{ cm}$인 철사를 겹치지 않게 모두 사용하여 다음과 같은 마름모를 만들었습니다. □ 안에 알맞은 수를 쓰세요.`;
      return {
        question,
        figure,
        answer: side,
        solution: `마름모는 네 변의 길이가 모두 같으므로 한 변의 길이는 $${sum}\\div 4=${side}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 2 (번호 5, 6 · 2단계)
  T.push({
    id: 'w42002',
    name: '직사각형의 마주 보는 변의 길이',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const w = R.int(4, 15);
      let h = R.int(5, 18);
      while (h === w) h = R.int(5, 18);
      const askV = R.int(0, 1) === 0;
      const isTall = h > w;
      const x0 = isTall ? 120 : 80;
      const x1 = isTall ? 220 : 260;
      const y0 = isTall ? 35 : 50;
      const y1 = isTall ? 165 : 145;
      const pts = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      const dims = askV
        ? [
            { a: [x0, y0], b: [x1, y0], label: `${w} cm`, bulge: -20 },
            { a: [x0, y0], b: [x0, y1], label: `${h} cm`, bulge: -24 },
            { a: [x1, y0], b: [x1, y1], label: '□ cm', bulge: 24 }
          ]
        : [
            { a: [x0, y0], b: [x1, y0], label: `${w} cm`, bulge: -20 },
            { a: [x0, y0], b: [x0, y1], label: `${h} cm`, bulge: -24 },
            { a: [x0, y1], b: [x1, y1], label: '□ cm', bulge: 20 }
          ];
      const ans = askV ? h : w;
      return {
        question: '다음 도형은 직사각형입니다. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: { w: 340, h: 200, polys: [{ pts }], dims }
        },
        answer: ans,
        solution: `직사각형은 마주 보는 두 변의 길이가 같으므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 3, 26 (번호 7, 42 · 3단계)
  T.push({
    id: 'w42003',
    name: '직사각형의 변의 길이와 각의 크기',
    pages: [7, 42],
    level: 3,
    gen(R) {
      const w = R.int(8, 22);
      const h = R.int(4, w - 2);
      const mode = R.int(0, 1);
      const pts = [[80, 50], [250, 50], [250, 145], [80, 145]];
      let angles, dims, correct, wrongs, sol;
      if (mode === 0) {
        angles = [{ v: [80, 50], p: [80, 145], q: [250, 50], label: '㉡°', r: 22 }];
        dims = [
          { a: [80, 50], b: [250, 50], label: '㉠ cm', bulge: -22 },
          { a: [80, 145], b: [250, 145], label: `${w} cm`, bulge: 22 },
          { a: [80, 50], b: [80, 145], label: `${h} cm`, bulge: -24 },
          { a: [250, 50], b: [250, 145], label: '㉢ cm', bulge: 24 }
        ];
        correct = `㉠ $${w}$, ㉡ $90$, ㉢ $${h}$`;
        wrongs = [
          `㉠ $${h}$, ㉡ $90$, ㉢ $${w}$`,
          `㉠ $${w}$, ㉡ $180$, ㉢ $${h}$`,
          `㉠ $${w}$, ㉡ $60$, ㉢ $${h}$`,
          `㉠ $${h}$, ㉡ $180$, ㉢ $${w}$`,
          `㉠ $${w}$, ㉡ $90$, ㉢ $${w}$`
        ];
        sol = `직사각형은 마주 보는 변의 길이가 같고 네 각이 모두 직각($90^\\circ$)이므로 ㉠은 $${w}$, ㉡은 $90$, ㉢은 $${h}$이다.`;
      } else {
        angles = [{ v: [80, 50], p: [80, 145], q: [250, 50], label: '㉠°', r: 22 }];
        dims = [
          { a: [80, 50], b: [250, 50], label: '㉡ cm', bulge: -22 },
          { a: [80, 145], b: [250, 145], label: `${w} cm`, bulge: 22 },
          { a: [80, 50], b: [80, 145], label: `${h} cm`, bulge: -24 },
          { a: [250, 50], b: [250, 145], label: '㉢ cm', bulge: 24 }
        ];
        correct = `㉠ $90$, ㉡ $${w}$, ㉢ $${h}$`;
        wrongs = [
          `㉠ $90$, ㉡ $${h}$, ㉢ $${w}$`,
          `㉠ $180$, ㉡ $${w}$, ㉢ $${h}$`,
          `㉠ $60$, ㉡ $${w}$, ㉢ $${h}$`,
          `㉠ $180$, ㉡ $${h}$, ㉢ $${w}$`,
          `㉠ $90$, ㉡ $${w}$, ㉢ $${w}$`
        ];
        sol = `직사각형은 네 각이 모두 직각($90^\\circ$)이고 마주 보는 변의 길이가 같으므로 ㉠은 $90$, ㉡은 $${w}$, ㉢은 $${h}$이다.`;
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 도형은 직사각형입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: { w: 340, h: 200, polys: [{ pts }], angles, dims }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 4 (번호 8 · 2단계)
  T.push({
    id: 'w42004',
    name: '정사각형의 한 변의 길이와 한 각의 크기 (2단계)',
    pages: [8],
    level: 2,
    gen(R) {
      const s = R.int(4, 25);
      const pts = [[110, 35], [230, 35], [230, 155], [110, 155]];
      const correct = `㉠ $90$, ㉡ $${s}$`;
      const wrongs = [
        `㉠ $90$, ㉡ $${s * 2}$`,
        `㉠ $180$, ㉡ $${s}$`,
        `㉠ $60$, ㉡ $${s}$`,
        `㉠ $90$, ㉡ $${s + 2}$`,
        `㉠ $45$, ㉡ $${s}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 도형은 정사각형입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 200,
            polys: [{ pts }],
            angles: [{ v: [110, 35], p: [110, 155], q: [230, 35], label: '㉠°', r: 22 }],
            dims: [
              { a: [110, 35], b: [110, 155], label: `${s} cm`, bulge: -24 },
              { a: [110, 155], b: [230, 155], label: '㉡ cm', bulge: 22 }
            ]
          }
        },
        choices,
        answer,
        solution: `정사각형은 네 각이 모두 직각($90^\\circ$)이고 네 변의 길이가 모두 같으므로 ㉠은 $90$, ㉡은 $${s}$이다.`
      };
    }
  });

  // 묶음 5, 28 (번호 9, 44 · 3단계)
  T.push({
    id: 'w42005',
    name: '기울어진 정사각형의 변의 길이와 각의 크기',
    pages: [9, 44],
    level: 3,
    gen(R) {
      const s = R.int(5, 25);
      const pts = [[170, 25], [245, 100], [170, 175], [95, 100]];
      const correct = `㉠ $90$, ㉡ $${s}$, ㉢ $${s}$`;
      const wrongs = [
        `㉠ $60$, ㉡ $${s}$, ㉢ $${s}$`,
        `㉠ $90$, ㉡ $${s * 2}$, ㉢ $${s}$`,
        `㉠ $180$, ㉡ $${s}$, ㉢ $${s}$`,
        `㉠ $45$, ㉡ $${s}$, ㉢ $${s}$`,
        `㉠ $90$, ㉡ $${s}$, ㉢ $${s * 2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 도형은 정사각형입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 205,
            polys: [{ pts }],
            angles: [{ v: [245, 100], p: [170, 25], q: [170, 175], label: '㉠°', r: 22 }],
            dims: [
              { a: [95, 100], b: [170, 25], label: `${s} cm`, bulge: -20 },
              { a: [95, 100], b: [170, 175], label: '㉡ cm', bulge: 20 },
              { a: [170, 175], b: [245, 100], label: '㉢ cm', bulge: 20 }
            ]
          }
        },
        choices,
        answer,
        solution: `정사각형은 네 각이 모두 직각($90^\\circ$)이고 네 변의 길이가 모두 같으므로 ㉠은 $90$, ㉡은 $${s}$, ㉢은 $${s}$이다.`
      };
    }
  });

  // 묶음 6 (번호 10 · 4단계)
  T.push({
    id: 'w42006',
    name: '마름모의 이름이 될 수 있는 것과 없는 것',
    pages: [10],
    level: 4,
    gen(R) {
      const s = R.int(5, 18);
      const deg = R.pick([100, 105, 110, 115, 120, 125, 130]);
      const askWrong = R.int(0, 1) === 0;
      const pts = [[170, 30], [260, 95], [170, 160], [80, 95]];
      const figure = {
        tool: 'drawQuadGeoE137H',
        input: {
          w: 340,
          h: 190,
          polys: [{ pts, fill: '#D9F0E9' }],
          angles: [{ v: [170, 30], p: [80, 95], q: [260, 95], label: `${deg}°`, r: 22 }],
          dims: [
            { a: [80, 95], b: [170, 30], label: `${s} cm`, bulge: -18 },
            { a: [170, 30], b: [260, 95], label: `${s} cm`, bulge: -18 },
            { a: [260, 95], b: [170, 160], label: `${s} cm`, bulge: 18 },
            { a: [80, 95], b: [170, 160], label: `${s} cm`, bulge: 18 }
          ]
        }
      };
      let question, correct, wrongs, sol;
      if (askWrong) {
        question = '다음 도형의 이름으로 옳지 않은 것을 모두 짝 지은 것을 고르세요.';
        correct = '직사각형, 정사각형';
        wrongs = [
          '사다리꼴, 평행사변형',
          '평행사변형, 마름모',
          '사다리꼴, 마름모',
          '사다리꼴, 직사각형',
          '마름모, 정사각형'
        ];
        sol = `네 변의 길이가 모두 같으므로 마름모이고, 마주 보는 두 쌍의 변이 평행하므로 사다리꼴과 평행사변형도 된다. 그러나 네 각이 모두 직각이 아니므로 직사각형과 정사각형은 될 수 없다.`;
      } else {
        question = '다음 도형의 이름이 될 수 있는 것을 모두 짝 지은 것을 고르세요.';
        correct = '사다리꼴, 평행사변형, 마름모';
        wrongs = [
          '사다리꼴, 직사각형, 정사각형',
          '평행사변형, 직사각형, 마름모',
          '마름모, 직사각형, 정사각형',
          '사다리꼴, 평행사변형, 정사각형'
        ];
        sol = `네 변의 길이가 모두 같고 마주 보는 두 쌍의 변이 평행하므로 사다리꼴, 평행사변형, 마름모라고 할 수 있다.`;
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return { question, figure, choices, answer, solution: sol };
    }
  });

  // 묶음 7 (번호 11 · 3단계)
  T.push({
    id: 'w42007',
    name: '모눈종이 위 사각형의 이름이 될 수 있는 것',
    pages: [11],
    level: 3,
    gen(R) {
      const shapeType = R.pick(['rect', 'square', 'rhombus', 'para']);
      const cell = 20;
      let pts, correct, wrongs, sol;
      if (shapeType === 'rect') {
        const w = R.pick([4, 5]);
        const h = R.pick([2, 3]);
        const x0 = 1, y0 = 1;
        pts = [
          [x0 * cell, y0 * cell],
          [(x0 + w) * cell, y0 * cell],
          [(x0 + w) * cell, (y0 + h) * cell],
          [x0 * cell, (y0 + h) * cell]
        ];
        correct = '사다리꼴, 평행사변형, 직사각형';
        wrongs = [
          '사다리꼴, 평행사변형, 마름모',
          '평행사변형, 직사각형, 정사각형',
          '직사각형, 마름모, 정사각형',
          '사다리꼴, 마름모, 정사각형'
        ];
        sol = '네 각이 모두 직각이고 마주 보는 두 쌍의 변이 평행하므로 사다리꼴, 평행사변형, 직사각형이 될 수 있다.';
      } else if (shapeType === 'square') {
        const s = R.pick([3, 4]);
        const x0 = 2, y0 = 1;
        pts = [
          [x0 * cell, y0 * cell],
          [(x0 + s) * cell, y0 * cell],
          [(x0 + s) * cell, (y0 + s) * cell],
          [x0 * cell, (y0 + s) * cell]
        ];
        correct = '사다리꼴, 평행사변형, 직사각형, 마름모, 정사각형';
        wrongs = [
          '사다리꼴, 평행사변형, 직사각형',
          '사다리꼴, 평행사변형, 마름모',
          '직사각형, 마름모, 정사각형',
          '평행사변형, 마름모, 정사각형'
        ];
        sol = '정사각형은 네 변의 길이가 같고 네 각이 모두 직각이므로 사다리꼴, 평행사변형, 직사각형, 마름모, 정사각형이 모두 될 수 있다.';
      } else if (shapeType === 'rhombus') {
        const dx = R.pick([2, 3]);
        const dy = dx === 2 ? 1 : 2;
        const cx = 4, cy = 3;
        pts = [
          [cx * cell, (cy - dy) * cell],
          [(cx + dx) * cell, cy * cell],
          [cx * cell, (cy + dy) * cell],
          [(cx - dx) * cell, cy * cell]
        ];
        correct = '사다리꼴, 평행사변형, 마름모';
        wrongs = [
          '사다리꼴, 평행사변형, 직사각형',
          '평행사변형, 직사각형, 마름모',
          '마름모, 직사각형, 정사각형',
          '사다리꼴, 마름모, 정사각형'
        ];
        sol = '네 변의 길이가 모두 같고 마주 보는 두 쌍의 변이 평행하므로 사다리꼴, 평행사변형, 마름모가 될 수 있다.';
      } else {
        const w = R.pick([3, 4]);
        const h = R.pick([2, 3]);
        pts = [
          [2 * cell, 1 * cell],
          [(2 + w) * cell, 1 * cell],
          [(1 + w) * cell, (1 + h) * cell],
          [1 * cell, (1 + h) * cell]
        ];
        correct = '사다리꼴, 평행사변형';
        wrongs = [
          '사다리꼴, 직사각형',
          '평행사변형, 마름모',
          '사다리꼴, 평행사변형, 직사각형',
          '평행사변형, 직사각형, 마름모'
        ];
        sol = '마주 보는 두 쌍의 변이 서로 평행하므로 사다리꼴, 평행사변형이 될 수 있다.';
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 도형의 이름이 될 수 있는 것을 모두 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            grid: { cols: 8, rows: 6, cell, dashed: true },
            polys: [{ pts }]
          }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 8 (번호 12 · 3단계)
  T.push({
    id: 'w42008',
    name: '모눈종이에서 직사각형과 정사각형 찾기',
    pages: [12],
    level: 3,
    gen(R) {
      const shapesPool = [
        { type: 'rhombus', make: (x) => [[x + 2, 0.5], [x + 3.5, 3], [x + 2, 5.5], [x + 0.5, 3]] },
        { type: 'square', make: (x) => [[x, 1], [x + 4, 1], [x + 4, 5], [x, 5]] },
        { type: 'rect', make: (x) => [[x, 1], [x + 3, 1], [x + 3, 5], [x, 5]] },
        { type: 'trap', make: (x) => [[x + 1, 1], [x + 3, 1], [x + 4, 5], [x, 5]] }
      ];
      const order = R.shuffle([0, 1, 2, 3]).slice(0, 3);
      while (!order.includes(1) || !order.includes(2)) {
        const s = R.shuffle([0, 1, 2, 3]).slice(0, 3);
        order[0] = s[0]; order[1] = s[1]; order[2] = s[2];
      }
      const labels = ['가', '나', '다'];
      const xOffsets = [1, 6, 11];
      const shapes = order.map((idx, i) => ({
        label: labels[i],
        pts: shapesPool[idx].make(xOffsets[i])
      }));
      const sqLabel = labels[order.indexOf(1)];
      const rectLabel = labels[order.indexOf(2)];
      const bothRects = [sqLabel, rectLabel].sort().join(', ');

      const askMode = R.int(0, 2);
      let question, correct, wrongs, sol;
      if (askMode === 0) {
        question = '다음 도형을 보고 직사각형을 모두 찾은 것과 정사각형을 찾은 것을 차례로 짝 지은 것을 고르세요.';
        correct = `직사각형 ${bothRects} · 정사각형 ${sqLabel}`;
        const otherLabel = labels.find(l => l !== sqLabel && l !== rectLabel);
        wrongs = [
          `직사각형 ${rectLabel} · 정사각형 ${sqLabel}`,
          `직사각형 ${bothRects} · 정사각형 ${rectLabel}`,
          `직사각형 ${[sqLabel, otherLabel].sort().join(', ')} · 정사각형 ${sqLabel}`,
          `직사각형 가, 나, 다 · 정사각형 ${sqLabel}`
        ];
        sol = `네 각이 모두 직각인 사각형은 ${bothRects}이고, 그중 네 변의 길이까지 모두 같은 정사각형은 ${sqLabel}이다.`;
      } else if (askMode === 1) {
        question = '다음 도형 중에서 직사각형을 모두 고른 것을 찾으세요.';
        correct = bothRects;
        const otherLabel = labels.find(l => l !== sqLabel && l !== rectLabel);
        wrongs = [
          rectLabel,
          sqLabel,
          [sqLabel, otherLabel].sort().join(', '),
          '가, 나, 다'
        ];
        sol = `네 각이 모두 직각인 사각형은 ${bothRects}이다. 정사각형도 직사각형이라고 할 수 있다.`;
      } else {
        question = '다음 도형 중에서 정사각형은 어느 것인지 고르세요.';
        correct = sqLabel;
        const otherLabel = labels.find(l => l !== sqLabel && l !== rectLabel);
        wrongs = [
          rectLabel,
          otherLabel,
          bothRects,
          '가, 나, 다'
        ];
        sol = `네 각이 모두 직각이고 네 변의 길이가 모두 같은 정사각형은 ${sqLabel}이다.`;
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question,
        figure: {
          tool: 'drawQuadChoicesE137H',
          input: {
            mode: 'gridShapes',
            cols: 16,
            rows: 6,
            cell: 18,
            shapes
          }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 9 (번호 13, 14 · 3단계)
  T.push({
    id: 'w42009',
    name: '사다리꼴 찾기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const traps = [
        [[25, 10], [70, 10], [90, 65], [10, 65]],
        [[15, 10], [85, 10], [70, 65], [30, 65]],
        [[20, 10], [80, 10], [80, 65], [20, 65]],
        [[15, 25], [75, 10], [75, 65], [15, 65]],
        [[25, 10], [85, 10], [65, 65], [5, 65]],
        [[15, 10], [65, 10], [85, 65], [15, 65]]
      ];
      const nonTraps = [
        [[15, 30], [80, 10], [70, 65], [25, 50]],
        [[10, 20], [55, 8], [92, 30], [35, 68]],
        [[20, 12], [85, 30], [60, 68], [12, 38]],
        [[50, 5], [85, 28], [50, 70], [15, 28]]
      ];
      const askNot = R.int(0, 1) === 0;
      const labels = ['가', '나', '다', '라', '마'];
      let items, answer, question, sol;
      if (askNot) {
        const pickedTraps = R.sample(traps, 4);
        const pickedNon = R.pick(nonTraps);
        const ansIdx = R.int(0, 4);
        items = [];
        let tIdx = 0;
        for (let i = 0; i < 5; i++) {
          if (i === ansIdx) items.push({ pts: pickedNon });
          else items.push({ pts: pickedTraps[tIdx++] });
        }
        answer = ansIdx + 1;
        question = '다음 중 사다리꼴이라고 할 수 없는 것은 어느 것인지 고르세요.';
        sol = `평행한 변이 한 쌍이라도 있는 사각형이 사다리꼴이다. 평행한 변이 없는 사각형은 ${labels[ansIdx]}이다.`;
      } else {
        const pickedNon = R.sample(nonTraps, 4);
        const pickedTrap = R.pick(traps);
        const ansIdx = R.int(0, 4);
        items = [];
        let nIdx = 0;
        for (let i = 0; i < 5; i++) {
          if (i === ansIdx) items.push({ pts: pickedTrap });
          else items.push({ pts: pickedNon[nIdx++] });
        }
        answer = ansIdx + 1;
        question = '다음 중 사다리꼴은 어느 것인지 고르세요.';
        sol = `평행한 변이 있는 사각형인 사다리꼴은 ${labels[ansIdx]}이다.`;
      }
      const labeledItems = items.map((it, i) => {
        const xs = it.pts.map(([x]) => x), ys = it.pts.map(([, y]) => y);
        const minX = Math.min(...xs), minY = Math.min(...ys);
        return {
          label: labels[i],
          ly: 108,
          pts: it.pts.map(([x, y]) => [+(6 + (x - minX) * 0.68).toFixed(1), +(8 + (y - minY) * 0.68).toFixed(1)])
        };
      });
      return {
        question,
        figure: {
          tool: 'drawQuadGridE139H',
          input: { mode: 'labeledShapes', items: labeledItems }
        },
        choices: labels,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 10 (번호 15, 16 · 2단계)
  T.push({
    id: 'w42010',
    name: '사다리꼴에서 평행한 두 변 찾기',
    pages: [15, 16],
    level: 2,
    gen(R) {
      const labelSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다', '라'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ']
      ];
      const L = R.pick(labelSets);
      const isHoriz = R.int(0, 1) === 0;
      const style = R.int(0, 2);
      let coords, pts, correct, wrongs, sol;
      if (isHoriz) {
        if (style === 0) coords = [[130, 40], [100, 150], [270, 150], [230, 40]];
        else if (style === 1) coords = [[110, 40], [110, 150], [270, 150], [210, 40]];
        else coords = [[140, 40], [95, 150], [250, 150], [250, 40]];
        pts = [
          { x: coords[0][0], y: coords[0][1], label: L[0], dx: -14, dy: -10 },
          { x: coords[1][0], y: coords[1][1], label: L[1], dx: -14, dy: 12 },
          { x: coords[2][0], y: coords[2][1], label: L[2], dx: 14, dy: 12 },
          { x: coords[3][0], y: coords[3][1], label: L[3], dx: 14, dy: -10 }
        ];
        correct = `변 ${L[0]}${L[3]}, 변 ${L[1]}${L[2]}`;
        wrongs = [
          `변 ${L[0]}${L[1]}, 변 ${L[2]}${L[3]}`,
          `변 ${L[0]}${L[1]}, 변 ${L[1]}${L[2]}`,
          `변 ${L[1]}${L[2]}, 변 ${L[2]}${L[3]}`,
          `변 ${L[0]}${L[3]}, 변 ${L[2]}${L[3]}`
        ];
        sol = `서로 만나지 않는 평행한 두 변은 변 ${L[0]}${L[3]}${H.josa(L[3], '과와')} 변 ${L[1]}${L[2]}이다.`;
      } else {
        if (style === 0) coords = [[110, 40], [110, 160], [250, 130], [250, 65]];
        else if (style === 1) coords = [[110, 60], [110, 155], [250, 155], [250, 35]];
        else coords = [[110, 35], [110, 155], [250, 125], [250, 35]];
        pts = [
          { x: coords[0][0], y: coords[0][1], label: L[0], dx: -14, dy: -10 },
          { x: coords[1][0], y: coords[1][1], label: L[1], dx: -14, dy: 12 },
          { x: coords[2][0], y: coords[2][1], label: L[2], dx: 14, dy: 12 },
          { x: coords[3][0], y: coords[3][1], label: L[3], dx: 14, dy: -10 }
        ];
        correct = `변 ${L[0]}${L[1]}, 변 ${L[3]}${L[2]}`;
        wrongs = [
          `변 ${L[0]}${L[3]}, 변 ${L[1]}${L[2]}`,
          `변 ${L[0]}${L[1]}, 변 ${L[1]}${L[2]}`,
          `변 ${L[1]}${L[2]}, 변 ${L[3]}${L[2]}`,
          `변 ${L[0]}${L[3]}, 변 ${L[3]}${L[2]}`
        ];
        sol = `서로 만나지 않는 평행한 두 변은 변 ${L[0]}${L[1]}${H.josa(L[1], '과와')} 변 ${L[3]}${L[2]}이다.`;
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 사다리꼴에서 평행한 두 변을 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE138H',
          input: { w: 340, h: 190, polys: [{ pts: coords }], pts }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 11 (번호 17, 18, 19, 20 · 3단계)
  T.push({
    id: 'w42011',
    name: '사다리꼴을 완성하기 위한 나머지 한 꼭짓점 찾기',
    pages: [17, 18, 19, 20],
    level: 3,
    gen(R) {
      const scenarios = [
        {
          segs: [[[3, 2], [3, 5]], [[3, 5], [7, 4]]],
          correctDot: [7, 2],
          wrongDots: [[4, 1], [5, 1], [8, 2], [8, 3], [6, 3]]
        },
        {
          segs: [[[2, 4], [7, 4]], [[2, 4], [3, 2]]],
          correctDot: [6, 2],
          wrongDots: [[4, 1], [5, 1], [6, 1], [7, 1], [7, 3]]
        },
        {
          segs: [[[2, 1], [6, 1]], [[6, 1], [7, 4]]],
          correctDot: [3, 4],
          wrongDots: [[2, 2], [3, 2], [5, 3], [6, 5], [7, 5]]
        },
        {
          segs: [[[7, 1], [7, 5]], [[7, 5], [3, 4]]],
          correctDot: [3, 2],
          wrongDots: [[2, 2], [4, 1], [5, 1], [2, 3], [4, 3]]
        },
        {
          segs: [[[2, 2], [2, 5]], [[2, 5], [6, 4]]],
          correctDot: [6, 2],
          wrongDots: [[4, 1], [4, 2], [7, 2], [7, 3], [5, 3]]
        },
        {
          segs: [[[3, 4], [8, 4]], [[8, 4], [7, 2]]],
          correctDot: [4, 2],
          wrongDots: [[3, 1], [4, 1], [5, 1], [3, 3], [6, 1]]
        }
      ];
      const sc = R.pick(scenarios);
      const pickedWrongs = R.sample(sc.wrongDots, 4);
      const ansIdx = R.int(0, 4);
      const allPts = [];
      let wIdx = 0;
      const labels = ['①', '②', '③', '④', '⑤'];
      for (let i = 0; i < 5; i++) {
        const pt = i === ansIdx ? sc.correctDot : pickedWrongs[wIdx++];
        allPts.push({ x: pt[0], y: pt[1], label: labels[i] });
      }
      const useDotBoard = R.int(0, 1) === 0;
      return {
        question: '사다리꼴을 그리려고 합니다. 나머지 한 꼭짓점을 어느 점으로 해야 하는지 고르세요.',
        figure: {
          tool: 'drawQuadGridE139H',
          input: {
            mode: useDotBoard ? 'dotBoard' : 'grid',
            cols: 10,
            rows: 6,
            segs: sc.segs,
            dots: allPts
          }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `평행한 변이 한 쌍이라도 있는 사각형이 되도록 선분을 그으면 나머지 한 꼭짓점은 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 12 (번호 21 · 4단계)
  T.push({
    id: 'w42012',
    name: '색종이를 접어 잘랐을 때 만들어지는 사각형',
    pages: [21],
    level: 4,
    gen(R) {
      const colors = ['민트', '노랑', '분홍', '파랑'];
      const color = R.pick(colors);
      const styles = [
        {
          style: 'diag',
          correct: '마름모',
          wrongs: ['사다리꼴', '평행사변형', '직사각형', '정사각형'],
          q: '다음과 같이 정사각형 모양의 종이를 두 번 접어 점선을 따라 자른 후 펼쳤을 때 만들어지는 사각형의 이름을 고르세요.',
          sol: '정사각형 모양의 종이를 가로와 세로로 두 번 접어 비스듬히 자른 후 펼치면 네 변의 길이가 모두 같은 마름모가 만들어진다.'
        },
        {
          style: 'trap',
          correct: '사다리꼴',
          wrongs: ['마름모', '평행사변형', '직사각형', '정사각형'],
          q: '다음과 같이 직사각형 모양의 종이를 반으로 접어 비스듬히 자른 후 펼쳤을 때 만들어지는 사각형의 이름을 고르세요.',
          sol: '직사각형 모양의 종이를 반으로 접어 비스듬히 자른 후 펼치면 평행한 변이 한 쌍 있는 사다리꼴이 만들어진다.'
        }
      ];
      const sc = R.pick(styles);
      const { choices, answer } = H.choices(R, sc.correct, sc.wrongs);
      return {
        question: sc.q,
        figure: {
          tool: 'drawQuadFoldE138H',
          input: { mode: 'foldCut', color, style: sc.style }
        },
        choices,
        answer,
        solution: sc.sol
      };
    }
  });

  // 묶음 13 (번호 22, 23 · 2단계)
  T.push({
    id: 'w42013',
    name: '여러 가지 사각형에서 평행사변형 모두 찾기',
    pages: [22, 23],
    level: 2,
    gen(R) {
      const paraShapes = [
        [[1, 1], [4, 1], [3, 4], [0, 4]],
        [[0, 1], [3, 1], [3, 4], [0, 4]],
        [[2, 1], [4, 2.5], [2, 4], [0, 2.5]],
        [[0, 1], [4, 1], [4, 4], [0, 4]]
      ];
      const nonParaShapes = [
        [[1, 1], [3, 1], [4, 4], [0, 4]],
        [[0, 1], [2, 1], [4, 4], [0, 4]],
        [[0, 2], [3, 1], [4, 4], [2, 4]]
      ];
      const pickedPara = R.sample(paraShapes, 2);
      const pickedNon = R.sample(nonParaShapes, 2);
      const slots = R.shuffle([
        { isP: true, pts: pickedPara[0] },
        { isP: true, pts: pickedPara[1] },
        { isP: false, pts: pickedNon[0] },
        { isP: false, pts: pickedNon[1] }
      ]);
      const labels = ['가', '나', '다', '라'];
      const xOff = [1, 6, 11, 16];
      const shapes = slots.map((s, i) => ({
        label: labels[i],
        pts: s.pts.map(([x, y]) => [x + xOff[i], y])
      }));
      const pLabels = labels.filter((_, i) => slots[i].isP);
      const correct = pLabels.join(', ');
      const allPairs = [];
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          const pair = `${labels[i]}, ${labels[j]}`;
          if (pair !== correct) allPairs.push(pair);
        }
      }
      const { choices, answer } = H.choices(R, correct, allPairs);
      return {
        question: '다음 도형 중에서 평행사변형을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadChoicesE137H',
          input: {
            mode: 'gridShapes',
            cols: 21,
            rows: 5,
            cell: 15,
            shapes
          }
        },
        choices,
        answer,
        solution: `마주 보는 두 쌍의 변이 서로 평행한 사각형은 ${correct}이다.`
      };
    }
  });

  // 묶음 14 (번호 24 · 2단계)
  T.push({
    id: 'w42014',
    name: '점 종이나 모눈종이에 바르게 그린 평행사변형 찾기',
    pages: [24],
    level: 2,
    gen(R) {
      const paras = [
        [[25, 10], [85, 10], [65, 65], [5, 65]],
        [[15, 10], [75, 10], [95, 65], [35, 65]],
        [[8, 18], [92, 18], [92, 62], [8, 62]],
        [[15, 20], [65, 10], [85, 55], [35, 65]]
      ];
      const nonParas = [
        [[25, 10], [70, 10], [90, 65], [10, 65]],
        [[15, 10], [65, 10], [85, 65], [15, 65]],
        [[15, 30], [80, 10], [70, 65], [25, 50]],
        [[20, 10], [85, 10], [70, 65], [20, 65]],
        [[10, 20], [55, 8], [92, 30], [35, 68]]
      ];
      const pickedPara = R.pick(paras);
      const pickedNon = R.sample(nonParas, 4);
      const ansIdx = R.int(0, 4);
      const labels = ['가', '나', '다', '라', '마'];
      const items = [];
      let nIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) items.push({ pts: pickedPara });
        else items.push({ pts: pickedNon[nIdx++] });
      }
      const labeledItems = items.map((it, i) => {
        const xs = it.pts.map(([x]) => x), ys = it.pts.map(([, y]) => y);
        const minX = Math.min(...xs), minY = Math.min(...ys);
        return {
          label: labels[i],
          ly: 108,
          pts: it.pts.map(([x, y]) => [+(6 + (x - minX) * 0.68).toFixed(1), +(8 + (y - minY) * 0.68).toFixed(1)])
        };
      });
      return {
        question: '다음 중 평행사변형을 바르게 그린 것은 어느 것인지 고르세요.',
        figure: {
          tool: 'drawQuadGridE139H',
          input: { mode: 'labeledShapes', items: labeledItems }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `마주 보는 두 쌍의 변이 서로 평행한 평행사변형은 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 15, 16 (번호 25, 26 · 2단계)
  T.push({
    id: 'w42015',
    name: '평행사변형의 마주 보는 변의 길이',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const top = R.int(6, 26);
      let side = R.int(6, 26);
      while (side === top) side = R.int(6, 26);
      const slant = R.pick([-35, 35]);
      const x0 = slant > 0 ? 75 : 110;
      const x1 = x0 + 140;
      const pts = [
        [x0, 40],
        [x1, 40],
        [x1 + slant, 150],
        [x0 + slant, 150]
      ];
      const correct = `㉠ $${side}$, ㉡ $${top}$`;
      const wrongs = [
        `㉠ $${top}$, ㉡ $${side}$`,
        `㉠ $${side}$, ㉡ $${side}$`,
        `㉠ $${top}$, ㉡ $${top}$`,
        `㉠ $${side + 2}$, ㉡ $${top - 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 평행사변형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 200,
            polys: [{ pts }],
            dims: [
              { a: pts[0], b: pts[1], label: `${top} cm`, bulge: -20 },
              { a: pts[0], b: pts[3], label: `${side} cm`, bulge: -24 },
              { a: pts[1], b: pts[2], label: '㉠ cm', bulge: 24 },
              { a: pts[3], b: pts[2], label: '㉡ cm', bulge: 20 }
            ]
          }
        },
        choices,
        answer,
        solution: `평행사변형은 마주 보는 두 변의 길이가 같으므로 ㉠은 $${side}$, ㉡은 $${top}$이다.`
      };
    }
  });

  // 묶음 17 (번호 27 · 3단계)
  T.push({
    id: 'w42016',
    name: '평행사변형의 각의 크기',
    pages: [27],
    level: 3,
    gen(R) {
      const acute = R.pick([55, 60, 65, 70, 75, 80, 85]);
      const obtuse = 180 - acute;
      const pts = [[90, 55], [240, 25], [240, 145], [90, 175]];
      const swap = R.int(0, 1) === 0;
      const lblA = swap ? '㉡°' : '㉠°';
      const lblB = swap ? '㉠°' : '㉡°';
      const ans1 = swap ? obtuse : acute;
      const ans2 = swap ? acute : obtuse;
      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const wrongs = [
        `㉠ $${ans2}$, ㉡ $${ans1}$`,
        `㉠ $${ans1}$, ㉡ $${ans1}$`,
        `㉠ $${ans2}$, ㉡ $${ans2}$`,
        `㉠ $${90}$, ㉡ $${ans2}$`,
        `㉠ $${ans1 + 10}$, ㉡ $${ans2 - 10}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 평행사변형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 200,
            polys: [{ pts }],
            angles: [
              { v: pts[0], p: pts[3], q: pts[1], label: `${obtuse}°`, r: 22 },
              { v: pts[1], p: pts[0], q: pts[2], label: `${acute}°`, r: 22 },
              { v: pts[3], p: pts[2], q: pts[0], label: lblA, r: 22 },
              { v: pts[2], p: pts[1], q: pts[3], label: lblB, r: 22 }
            ]
          }
        },
        choices,
        answer,
        solution: `평행사변형은 마주 보는 두 각의 크기가 같으므로 ㉠은 $${ans1}$, ㉡은 $${ans2}$이다.`
      };
    }
  });

  // 묶음 18 (번호 28, 29 · 3단계)
  T.push({
    id: 'w42017',
    name: '겹친 직사각형 모양의 종이띠에서 각의 크기 구하기',
    pages: [28, 29],
    level: 3,
    gen(R) {
      const acute = R.pick([55, 60, 65, 70, 75, 80, 85]);
      const obtuse = 180 - acute;
      const patterns = [
        { givenPos: 'tl', givenVal: obtuse, askPos: 'br', ans: acute },
        { givenPos: 'br', givenVal: acute, askPos: 'tl', ans: obtuse },
        { givenPos: 'tr', givenVal: acute, askPos: 'bl', ans: acute },
        { givenPos: 'tl', givenVal: obtuse, askPos: 'tr', ans: acute }
      ];
      const p = R.pick(patterns);
      const th = acute * Math.PI / 180, cx = 170, cy = 100, hh = 24, sw = 22;
      const r1 = (v) => Math.round(v * 10) / 10;
      const at = (y, side) => [r1(cx + (cy - y) / Math.tan(th) + side * sw / Math.sin(th)), y];
      const ux = Math.cos(th), uy = -Math.sin(th), nx = Math.sin(th), ny = Math.cos(th);
      const end = (t, side) => [r1(cx + t * ux + side * sw * nx), r1(cy + t * uy + side * sw * ny)];
      const mark = (pos, label) => {
        const v = at(pos[0] === 't' ? cy - hh : cy + hh, pos[1] === 'l' ? -1 : 1);
        const flat = [v[0] + (pos === 'tl' ? -40 : 40), v[1]];
        return { v, p: flat, q: [r1(v[0] + 40 * ux), r1(v[1] + 40 * uy)], label, r: 20 };
      };
      return {
        question: '크기가 다른 직사각형 모양의 종이띠 2장을 다음과 같이 겹쳤습니다. ㉠의 각도는 몇 도인지 구하세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 200,
            polys: [
              { pts: [[40, cy - hh], [300, cy - hh], [300, cy + hh], [40, cy + hh]] },
              { pts: [end(-90, -1), end(90, -1), end(90, 1), end(-90, 1)] }
            ],
            angles: [mark(p.givenPos, `${p.givenVal}°`), mark(p.askPos, '㉠')]
          }
        },
        answer: p.ans,
        solution: `종이띠가 겹쳐진 부분은 평행사변형이고, 마주 보는 각의 크기는 같으며 직선이 이루는 각과 이웃한 두 각의 합은 $180^\\circ$이므로 ㉠의 각도는 $${p.ans}^\\circ$이다.`
      };
    }
  });

  // 묶음 19 (번호 30, 31 · 3단계)
  T.push({
    id: 'w42018',
    name: '평행사변형의 네 변의 길이의 합 구하기',
    pages: [30, 31],
    level: 3,
    gen(R) {
      const a = R.int(5, 19);
      let b = R.int(5, 19);
      while (b === a) b = R.int(5, 19);
      const sum = (a + b) * 2;
      const slant = R.pick([-35, 35]);
      const x0 = slant > 0 ? 80 : 115;
      const x1 = x0 + 130;
      const coords = [
        [x0, 45],
        [x0 + slant, 150],
        [x1 + slant, 150],
        [x1, 45]
      ];
      const pts = [
        { x: coords[0][0], y: coords[0][1], label: 'ㄱ', dx: -14, dy: -8 },
        { x: coords[1][0], y: coords[1][1], label: 'ㄴ', dx: -14, dy: 12 },
        { x: coords[2][0], y: coords[2][1], label: 'ㄷ', dx: 14, dy: 12 },
        { x: coords[3][0], y: coords[3][1], label: 'ㄹ', dx: 14, dy: -8 }
      ];
      return {
        question: '다음 평행사변형 ㄱㄴㄷㄹ의 네 변의 길이의 합은 몇 $\\text{cm}$인지 구하세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 195,
            polys: [{ pts: coords }],
            pts,
            dims: [
              { a: coords[0], b: coords[3], label: `${a} cm`, bulge: -20 },
              { a: coords[0], b: coords[1], label: `${b} cm`, bulge: -22 }
            ]
          }
        },
        answer: sum,
        solution: `평행사변형은 마주 보는 두 변의 길이가 같으므로 네 변의 길이의 합은 $${a}+${b}+${a}+${b}=${sum}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 20 (번호 32 · 2단계)
  T.push({
    id: 'w42019',
    name: '여러 가지 사각형에서 마름모 모두 고르기',
    pages: [32],
    level: 2,
    gen(R) {
      const rhombusShapes = [
        [[0, 1], [3, 1], [3, 4], [0, 4]],
        [[1.5, 1], [3, 2.5], [1.5, 4], [0, 2.5]]
      ];
      const otherShapes = [
        [[1, 1], [2.5, 1], [3.5, 4], [0, 4]],
        [[1.5, 1], [4, 1], [2.5, 4], [0, 4]],
        [[0, 1], [4, 1], [4, 4], [0, 4]]
      ];
      const pickedOthers = R.sample(otherShapes, 2);
      const slots = R.shuffle([
        { isR: true, pts: rhombusShapes[0] },
        { isR: true, pts: rhombusShapes[1] },
        { isR: false, pts: pickedOthers[0] },
        { isR: false, pts: pickedOthers[1] }
      ]);
      const labels = ['가', '나', '다', '라'];
      const xOff = [1, 6, 11, 16];
      const shapes = slots.map((s, i) => ({
        label: labels[i],
        pts: s.pts.map(([x, y]) => [x + xOff[i], y])
      }));
      const rLabels = labels.filter((_, i) => slots[i].isR);
      const correct = rLabels.join(', ');
      const allPairs = [];
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          const pair = `${labels[i]}, ${labels[j]}`;
          if (pair !== correct) allPairs.push(pair);
        }
      }
      const { choices, answer } = H.choices(R, correct, allPairs);
      return {
        question: '다음 도형 중에서 마름모를 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadChoicesE137H',
          input: {
            mode: 'gridShapes',
            cols: 21,
            rows: 5,
            cell: 15,
            shapes
          }
        },
        choices,
        answer,
        solution: `네 변의 길이가 모두 같은 사각형인 마름모는 ${correct}이다. 정사각형도 네 변의 길이가 모두 같으므로 마름모라고 할 수 있다.`
      };
    }
  });

  // 묶음 21 (번호 33, 34 · 3단계)
  T.push({
    id: 'w42020',
    name: '모눈종이 위 마름모의 성질과 이름',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const cell = 18;
      const isVert = R.int(0, 1) === 0;
      const dLong = R.pick([3, 4]);
      const dShort = R.pick([2]);
      const dx = isVert ? dShort : dLong;
      const dy = isVert ? dLong : dShort;
      const cx = 5, cy = 4;
      const pts = [
        [cx * cell, (cy - dy) * cell],
        [(cx + dx) * cell, cy * cell],
        [cx * cell, (cy + dy) * cell],
        [(cx - dx) * cell, cy * cell]
      ];
      const figure = {
        tool: 'drawQuadGeoE137H',
        input: {
          grid: { cols: 10, rows: 8, cell, dashed: true },
          polys: [{ pts }],
          botBox: {
            lines: [
              '• 네 변의 길이는 모두 [ ㉠ ].',
              '• 마주 보는 두 각의 크기는 [ ㉡ ].'
            ]
          }
        }
      };
      const mode = R.int(0, 1);
      if (mode === 0) {
        const correct = '㉠ 같습니다, ㉡ 같습니다, ㉢ $180$';
        const wrongs = [
          '㉠ 같습니다, ㉡ 다릅니다, ㉢ $180$',
          '㉠ 다릅니다, ㉡ 같습니다, ㉢ $180$',
          '㉠ 같습니다, ㉡ 같습니다, ㉢ $90$',
          '㉠ 같습니다, ㉡ 다릅니다, ㉢ $360$'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '그림의 사각형을 보고 ㉠, ㉡에 알맞은 말과 이 사각형의 이웃한 두 각의 크기의 합인 ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure,
          choices,
          answer,
          solution: '마름모는 네 변의 길이가 모두 같고, 마주 보는 두 각의 크기가 같으며, 이웃한 두 각의 크기의 합은 $180^\\circ$이다.'
        };
      } else {
        const correct = '㉠ 같습니다, ㉡ 같습니다, 마름모';
        const wrongs = [
          '㉠ 같습니다, ㉡ 다릅니다, 마름모',
          '㉠ 다릅니다, ㉡ 같습니다, 평행사변형',
          '㉠ 같습니다, ㉡ 같습니다, 직사각형',
          '㉠ 다릅니다, ㉡ 다릅니다, 사다리꼴'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '그림의 사각형을 보고 ㉠, ㉡에 알맞은 말과 이 사각형의 이름을 차례로 짝 지은 것을 고르세요.',
          figure,
          choices,
          answer,
          solution: '네 변의 길이가 모두 같고 마주 보는 두 각의 크기가 같은 이 사각형은 마름모이다.'
        };
      }
    }
  });

  // 묶음 22 (번호 35, 36 · 2단계)
  T.push({
    id: 'w42021',
    name: '마름모에서 평행한 변과 그 길이 구하기',
    pages: [35, 36],
    level: 2,
    gen(R) {
      const s = R.int(4, 19);
      const coords = [[170, 30], [115, 105], [170, 180], [225, 105]];
      const pts = [
        { x: 170, y: 30, label: 'ㄱ', dx: 0, dy: -12 },
        { x: 115, y: 105, label: 'ㄴ', dx: -14, dy: 0 },
        { x: 170, y: 180, label: 'ㄷ', dx: 0, dy: 14 },
        { x: 225, y: 105, label: 'ㄹ', dx: 14, dy: 0 }
      ];
      const askType = R.int(0, 3);
      const sideConfigs = [
        { ask: '변 ㄱㄹ', ansSide: '변 ㄴㄷ', wSides: ['변 ㄱㄴ', '변 ㄷㄹ'], dimA: coords[0], dimB: coords[3], bulge: -18 },
        { ask: '변 ㄱㄴ', ansSide: '변 ㄷㄹ', wSides: ['변 ㄱㄹ', '변 ㄴㄷ'], dimA: coords[1], dimB: coords[0], bulge: -18 },
        { ask: '변 ㄴㄷ', ansSide: '변 ㄱㄹ', wSides: ['변 ㄱㄴ', '변 ㄷㄹ'], dimA: coords[1], dimB: coords[2], bulge: 18 },
        { ask: '변 ㄷㄹ', ansSide: '변 ㄱㄴ', wSides: ['변 ㄱㄹ', '변 ㄴㄷ'], dimA: coords[2], dimB: coords[3], bulge: 18 }
      ];
      const cfg = sideConfigs[askType];
      const correct = `${cfg.ansSide}, $${s}\\text{ cm}$`;
      const wrongs = [
        `${cfg.ansSide}, $${s * 2}\\text{ cm}$`,
        `${cfg.wSides[0]}, $${s}\\text{ cm}$`,
        `${cfg.wSides[0]}, $${s * 2}\\text{ cm}$`,
        `${cfg.wSides[1]}, $${s}\\text{ cm}$`,
        `${cfg.wSides[1]}, $${s * 2}\\text{ cm}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 도형은 마름모입니다. ${cfg.ask}${H.josa(cfg.ask, '과와')} 평행한 변은 어느 변이고, 그 길이는 몇 $\\text{cm}$인지 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 210,
            polys: [{ pts: coords }],
            pts,
            dims: [{ a: cfg.dimA, b: cfg.dimB, label: `${s} cm`, bulge: cfg.bulge }]
          }
        },
        choices,
        answer,
        solution: `마름모는 마주 보는 변이 서로 평행하고 네 변의 길이가 모두 같으므로 ${cfg.ask}${H.josa(cfg.ask, '과와')} 평행한 변은 ${cfg.ansSide}이고, 길이는 $${s}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 23 (번호 37, 38 · 3단계)
  T.push({
    id: 'w42022',
    name: '마름모의 변의 길이와 이웃한 각의 크기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const s = R.int(5, 19);
      const acute = R.pick([46, 50, 54, 58, 62, 66, 70, 74]);
      const obtuse = 180 - acute;
      const coords = [[170, 40], [75, 110], [170, 180], [265, 110]];
      const pts = [
        { x: 170, y: 40, label: 'ㄱ', dx: 0, dy: -12 },
        { x: 75, y: 110, label: 'ㄴ', dx: -14, dy: 0 },
        { x: 170, y: 180, label: 'ㄷ', dx: 0, dy: 14 },
        { x: 265, y: 110, label: 'ㄹ', dx: 14, dy: 0 }
      ];
      const correct = `㉠ $${s}$, ㉡ $${obtuse}$`;
      const wrongs = [
        `㉠ $${s}$, ㉡ $${acute}$`,
        `㉠ $${s * 2}$, ㉡ $${obtuse}$`,
        `㉠ $${s}$, ㉡ $${90}$`,
        `㉠ $${s}$, ㉡ $${180 - obtuse + 10}$`,
        `㉠ $${s * 2}$, ㉡ $${acute}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 마름모를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 210,
            polys: [{ pts: coords }],
            pts,
            angles: [
              { v: coords[3], p: coords[0], q: coords[2], label: `${acute}°`, r: 24 },
              { v: coords[2], p: coords[3], q: coords[1], label: '㉡°', r: 22 }
            ],
            dims: [
              { a: coords[1], b: coords[0], label: '㉠ cm', bulge: -20 },
              { a: coords[1], b: coords[2], label: `${s} cm`, bulge: 20 }
            ]
          }
        },
        choices,
        answer,
        solution: `마름모는 네 변의 길이가 모두 같으므로 ㉠은 $${s}$이고, 이웃한 두 각의 크기의 합이 $180^\\circ$이므로 ㉡은 $180-${acute}=${obtuse}$이다.`
      };
    }
  });

  // 묶음 24 (번호 39 · 4단계)
  T.push({
    id: 'w42023',
    name: '마름모의 두 대각선의 성질',
    pages: [39],
    level: 4,
    gen(R) {
      const pairs = [
        [3, 4], [4, 5], [5, 6], [6, 8], [4, 7], [5, 8], [6, 9], [7, 10]
      ];
      const [h1, h2] = R.pick(pairs);
      const swap = R.int(0, 1) === 0;
      const a = swap ? h2 : h1;
      const b = swap ? h1 : h2;
      const coords = [[80, 45], [220, 45], [260, 165], [120, 165]];
      const center = [170, 105];
      const correct = `㉠ $90$, ㉡ $${b}$, ㉢ $${a}$`;
      const wrongs = [
        `㉠ $90$, ㉡ $${a}$, ㉢ $${b}$`,
        `㉠ $60$, ㉡ $${b}$, ㉢ $${a}$`,
        `㉠ $90$, ㉡ $${b * 2}$, ㉢ $${a * 2}$`,
        `㉠ $180$, ㉡ $${b}$, ㉢ $${a}$`,
        `㉠ $45$, ㉡ $${a}$, ㉢ $${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 도형은 마름모입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 210,
            polys: [{ pts: coords }],
            lines: [
              { a: coords[0], b: coords[2] },
              { a: coords[1], b: coords[3] }
            ],
            angles: [
              { v: center, p: coords[0], q: coords[1], label: '㉠°', r: 20 }
            ],
            dims: [
              { a: coords[0], b: center, label: `${a} cm`, bulge: 16 },
              { a: center, b: coords[3], label: `${b} cm`, bulge: 16 },
              { a: center, b: coords[1], label: '㉡ cm', bulge: -16 },
              { a: center, b: coords[2], label: '㉢ cm', bulge: -16 }
            ]
          }
        },
        choices,
        answer,
        solution: `마름모의 두 대각선은 서로 수직($90^\\circ$)으로 만나고 서로를 반으로 나누므로 ㉠은 $90$, ㉡은 $${b}$, ㉢은 $${a}$이다.`
      };
    }
  });

  // 묶음 25 (번호 40, 41 · 2단계)
  T.push({
    id: 'w42024',
    name: '정사각형과 직사각형이 마름모인지 판단하고 이유 찾기',
    pages: [40, 41],
    level: 2,
    gen(R) {
      const isSquare = R.int(0, 1) === 0;
      const cell = 18;
      let figure, correct, wrongs, sol;
      if (isSquare) {
        const s = R.pick([3, 4]);
        const pts = [[2 * cell, 1 * cell], [(2 + s) * cell, 1 * cell], [(2 + s) * cell, (1 + s) * cell], [2 * cell, (1 + s) * cell]];
        figure = {
          tool: 'drawQuadGeoE137H',
          input: {
            grid: { cols: 8, rows: 6, cell, dashed: true },
            polys: [{ pts }],
            botBox: {
              lines: ['[이유] 정사각형은 ( ㉠ ) 변의 길이가 모두 같기 때문에 마름모입니다.']
            }
          }
        };
        correct = '마름모입니다, ㉠ 네';
        wrongs = [
          '마름모입니다, ㉠ 두',
          '마름모가 아닙니다, ㉠ 네',
          '마름모가 아닙니다, ㉠ 두',
          '마름모입니다, ㉠ 세'
        ];
        sol = '정사각형은 네 변의 길이가 모두 같으므로 마름모라고 할 수 있다.';
      } else {
        const pts = [[80, 35], [260, 35], [260, 125], [80, 125]];
        figure = {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 210,
            polys: [{ pts }],
            rightAngles: [
              { v: pts[0], p: pts[3], q: pts[1] },
              { v: pts[1], p: pts[0], q: pts[2] },
              { v: pts[2], p: pts[1], q: pts[3] },
              { v: pts[3], p: pts[2], q: pts[0] }
            ],
            botBox: {
              lines: ['[이유] 직사각형은 ( ㉠ ) 변의 길이가 모두 같은 것은 아니기 때문입니다.']
            }
          }
        };
        correct = '마름모가 아닙니다, ㉠ 네';
        wrongs = [
          '마름모입니다, ㉠ 네',
          '마름모가 아닙니다, ㉠ 두',
          '마름모입니다, ㉠ 두',
          '마름모가 아닙니다, ㉠ 세'
        ];
        sol = '이 직사각형은 네 변의 길이가 모두 같지 않으므로 마름모가 아니다.';
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 도형이 마름모인지 판단한 말과 그 이유의 ㉠에 알맞은 말을 바르게 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 27 (번호 43 · 3단계)
  T.push({
    id: 'w42025',
    name: '정사각형의 한 변의 길이와 한 각의 크기 (3단계)',
    pages: [43],
    level: 3,
    gen(R) {
      const s = R.int(5, 25);
      const pts = [[110, 35], [230, 35], [230, 155], [110, 155]];
      const correct = `㉠ $90$, ㉡ $${s}$`;
      const wrongs = [
        `㉠ $90$, ㉡ $${s * 2}$`,
        `㉠ $180$, ㉡ $${s}$`,
        `㉠ $60$, ㉡ $${s}$`,
        `㉠ $90$, ㉡ $${s + 3}$`,
        `㉠ $45$, ㉡ $${s}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 도형은 정사각형입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 200,
            polys: [{ pts }],
            angles: [{ v: [110, 35], p: [110, 155], q: [230, 35], label: '㉠°', r: 22 }],
            dims: [
              { a: [110, 35], b: [110, 155], label: `${s} cm`, bulge: -24 },
              { a: [110, 155], b: [230, 155], label: '㉡ cm', bulge: 22 }
            ]
          }
        },
        choices,
        answer,
        solution: `정사각형은 네 각이 모두 직각($90^\\circ$)이고 네 변의 길이가 모두 같으므로 ㉠은 $90$, ㉡은 $${s}$이다.`
      };
    }
  });

  // 묶음 29 (번호 45 · 4단계)
  T.push({
    id: 'w42026',
    name: '네 막대로 만들 수 있는 사각형 모두 찾기',
    pages: [45],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      let sticks, correct, wrongs, sol;
      if (mode === 0) {
        const shortLen = R.pick([45, 50, 55]);
        const longLen = R.pick([80, 85, 90]);
        sticks = [longLen, longLen, shortLen, shortLen];
        correct = '사다리꼴, 평행사변형, 직사각형';
        wrongs = [
          '사다리꼴, 평행사변형, 마름모',
          '평행사변형, 직사각형, 정사각형',
          '직사각형, 마름모, 정사각형',
          '사다리꼴, 마름모, 정사각형'
        ];
        sol = '길이가 같은 막대가 2개씩 두 쌍 있으므로 마주 보는 두 변의 길이가 같은 사다리꼴, 평행사변형, 직사각형을 만들 수 있다. 네 변의 길이가 모두 같지는 않으므로 마름모와 정사각형은 만들 수 없다.';
      } else {
        const len = R.pick([65, 75, 85]);
        sticks = [len, len, len, len];
        correct = '사다리꼴, 평행사변형, 직사각형, 마름모, 정사각형';
        wrongs = [
          '사다리꼴, 평행사변형, 직사각형',
          '사다리꼴, 평행사변형, 마름모',
          '직사각형, 마름모, 정사각형',
          '마름모, 정사각형'
        ];
        sol = '네 막대의 길이가 모두 같으므로 마름모와 정사각형을 만들 수 있고, 이들은 사다리꼴, 평행사변형, 직사각형도 될 수 있다.';
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 막대 가의 4개를 네 변으로 하여 만들 수 있는 사각형을 모두 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadChoicesE137H',
          input: {
            mode: 'sticks',
            groups: [{ label: '가', sticks }]
          }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 30 (번호 46, 47 · 3단계)
  T.push({
    id: 'w42027',
    name: '두 사각형의 공통점 찾기',
    pages: [46, 47],
    level: 3,
    gen(R) {
      const mode = R.int(0, 3);
      let question, figure, correct, wrongs, sol;
      if (mode === 0) {
        const pts1 = [[40, 45], [150, 45], [150, 125], [40, 125]];
        const pts2 = [[195, 30], [295, 30], [295, 130], [195, 130]];
        figure = {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 340,
            h: 240,
            polys: [{ pts: pts1 }, { pts: pts2 }],
            botBox: {
              lines: [
                '가. 네 각의 크기가 모두 같습니다.',
                '나. 네 변의 길이가 모두 같습니다.',
                '다. 마름모라고 할 수 있습니다.',
                '라. 마주 보는 두 변의 길이가 같습니다.'
              ]
            }
          }
        };
        question = '다음 직사각형과 정사각형의 공통점을 모두 찾아 바르게 짝 지은 것을 고르세요.';
        correct = '가, 라';
        wrongs = ['가, 나', '나, 다', '다, 라', '가, 다'];
        sol = '직사각형과 정사각형은 모두 네 각의 크기가 같고(가), 마주 보는 두 변의 길이가 같다(라).';
      } else if (mode === 1) {
        figure = {
          tool: 'drawQuadBoxE138H',
          input: {
            lines: [
              '가. 두 쌍의 마주 보는 변이 서로 평행합니다.',
              '나. 네 변의 길이가 모두 같습니다.',
              '다. 네 각의 크기가 모두 같습니다.',
              '라. 마주 보는 두 변의 길이가 같습니다.'
            ]
          }
        };
        question = '평행사변형과 직사각형의 공통점을 모두 찾아 바르게 짝 지은 것을 고르세요.';
        correct = '가, 라';
        wrongs = ['가, 나', '나, 다', '다, 라', '가, 다'];
        sol = '평행사변형과 직사각형은 모두 두 쌍의 마주 보는 변이 평행하고(가), 마주 보는 두 변의 길이가 같다(라).';
      } else if (mode === 2) {
        figure = {
          tool: 'drawQuadBoxE138H',
          input: {
            lines: [
              '가. 두 쌍의 마주 보는 변이 서로 평행합니다.',
              '나. 네 변의 길이가 모두 같습니다.',
              '다. 네 각의 크기가 모두 같습니다.',
              '라. 마주 보는 두 각의 크기가 같습니다.'
            ]
          }
        };
        question = '마름모와 정사각형의 공통점을 모두 찾아 바르게 짝 지은 것을 고르세요.';
        correct = '가, 나, 라';
        wrongs = ['가, 다, 라', '나, 다, 라', '가, 나, 다', '가, 다'];
        sol = '마름모와 정사각형은 모두 두 쌍의 마주 보는 변이 평행하고(가), 네 변의 길이가 모두 같으며(나), 마주 보는 두 각의 크기가 같다(라).';
      } else {
        figure = {
          tool: 'drawQuadBoxE138H',
          input: {
            lines: [
              '가. 두 쌍의 마주 보는 변이 서로 평행합니다.',
              '나. 네 변의 길이가 모두 같습니다.',
              '다. 네 각의 크기가 모두 같습니다.',
              '라. 마주 보는 두 각의 크기가 같습니다.'
            ]
          }
        };
        question = '평행사변형과 마름모의 공통점을 모두 찾아 바르게 짝 지은 것을 고르세요.';
        correct = '가, 라';
        wrongs = ['가, 나', '나, 다', '다, 라', '가, 다'];
        sol = '평행사변형과 마름모는 모두 두 쌍의 마주 보는 변이 평행하고(가), 마주 보는 두 각의 크기가 같다(라).';
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return { question, figure, choices, answer, solution: sol };
    }
  });

  return {
    unit: 'w420',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w420',e)}}
