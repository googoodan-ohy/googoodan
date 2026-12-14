// ---- w537
if(!CALLS['w537']){CALLS['w537']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['파랑', '초록', '주황', '분홍', '보라', '노랑'];

  // 묶음 1 (번호 1, 2) - 4단계: 등각 격자에 잘못 그린 겨냥도 찾기
  T.push({
    id: 'w53701',
    name: '다른 방향으로 놓은 겨냥도 중 잘못 그린 것 찾기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const dims = R.pick([
        [3, 2, 4], [4, 2, 3], [2, 3, 5], [3, 4, 5], [2, 4, 3], [5, 2, 3], [2, 3, 4]
      ]);
      const [a, b, c] = dims;
      const perms = R.shuffle([
        [a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]
      ]).slice(0, 4);

      const wrongMod = R.pick([
        [a + 1, b, c], [a, b + 1, c], [a, b, c + 1], [a + 1, b + 1, c]
      ]);
      const wrongIdx = R.int(0, 4);
      const labels = ['①', '②', '③', '④', '⑤'];
      const items = [];
      let pIdx = 0;
      for (let i = 0; i < 5; i++) {
        const [w, d, h] = (i === wrongIdx) ? wrongMod : perms[pIdx++];
        items.push({ label: labels[i], w, d, h });
      }
      const figure = { tool: 'drawCuboidE194H', input: { cols: 3, iso: true, items } };
      return {
        question: `가로, 세로, 높이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$, $${c}\\text{ cm}$인 직육면체 모양 상자 하나를 서로 다른 방향으로 놓고 겨냥도를 그렸습니다. 잘못 그린 겨냥도를 고르세요.`,
        figure,
        choices: ['①', '②', '③', '④', '⑤'],
        answer: wrongIdx + 1,
        solution: `${labels[wrongIdx]}번 겨냥도는 모서리의 길이가 $${wrongMod[0]}\\text{ cm}$, $${wrongMod[1]}\\text{ cm}$, $${wrongMod[2]}\\text{ cm}$이므로 상자의 크기가 다르다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 4단계: 정육면체 겨냥도에서 보이는 모서리의 길이의 합
  T.push({
    id: 'w53702',
    name: '정육면체 겨냥도에서 보이는 모서리의 길이의 합',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const len = R.int(3, 25);
      const color = R.pick(COLORS);
      const askVisible = R.pick([true, false]);
      const count = askVisible ? 9 : 3;
      const ans = len * count;
      const figure = {
        tool: 'drawCuboidE194H',
        input: {
          w: 5, d: 5, h: 5, color,
          dims: [{ edge: R.pick(['0-3', '3-2', '3-7', '5-6']), label: `${len} cm` }]
        }
      };
      const targetStr = askVisible ? '보이는' : '보이지 않는';
      const givenStr = askVisible ? '보이지 않는' : '보이는';
      return {
        question: `정육면체의 겨냥도에서 ${givenStr} 한 모서리의 길이가 $${len}\\text{ cm}$입니다. ${targetStr} 모서리의 길이의 합은 몇 $\\text{cm}$인지 구하세요.`,
        figure,
        answer: ans,
        solution: `정육면체의 모든 모서리의 길이는 같고, 겨냥도에서 ${targetStr} 모서리는 $${count}$개이므로 길이의 합은 $${len} \\times ${count} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 3 (번호 5, 7) - 4단계: 겨냥도의 색칠한 면과 평행한 면을 전개도에서 찾기
  T.push({
    id: 'w53703',
    name: '겨냥도의 색칠한 면과 평행한 면을 전개도에서 찾기',
    pages: [5, 7],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const labels = R.pick([
        ['가', '나', '다', '라', '마'],
        ['㉠', '㉡', '㉢', '㉣', '㉤'],
        ['A', 'B', 'C', 'D', 'E']
      ]);
      // 4개 가로 줄 (y=1, x=0..3) + 위 1개(y=0) + 아래 1개(y=2, 색칠)
      const topX = R.int(0, 3);
      const botX = R.int(0, 3);
      // 색칠한 면(아래쪽 뚜껑)과 평행한 면은 위쪽 뚜껑(topX, y=0)
      const order = R.shuffle([0, 1, 2, 3, 4]); // 0..3은 y=1의 x=0..3, 4는 위쪽 뚜껑
      const rects = [];
      let ansIdx = 0;
      for (let i = 0; i < 5; i++) {
        const role = order[i];
        const lbl = labels[i];
        if (role < 4) {
          rects.push({ x: role, y: 1, w: 1, h: 1, label: lbl });
        } else {
          rects.push({ x: topX, y: 0, w: 1, h: 1, label: lbl });
          ansIdx = i;
        }
      }
      rects.push({ x: botX, y: 2, w: 1, h: 1, color });

      const shadedFace = R.pick(['top', 'bottom', 'front', 'left', 'right']);
      const figure = {
        tool: 'drawCuboidNetE194H',
        input: {
          layout: 'lr',
          cuboid: { w: 4, d: 4, h: 4, color, shadedFace, scale: 11 },
          net: { color: '하양', scale: 28, rects }
        }
      };
      return {
        question: `정육면체의 겨냥도와 전개도를 보고 색칠한 면과 평행한 면을 고르세요.`,
        figure,
        choices: labels.map(l => `면 ${l}`),
        answer: ansIdx + 1,
        solution: `전개도를 접었을 때 색칠한 면과 마주 보는(평행한) 면은 면 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 3-2 (번호 6, 8) - 4단계: 정육면체 전개도에서 마주 보는(평행한) 면 찾기
  T.push({
    id: 'w53704',
    name: '정육면체 전개도에서 마주 보는(평행한) 면 찾기',
    pages: [6, 8],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const useStar = R.pick([true, false]);
      const baseLabels = useStar
        ? ['가', '나', '다', '라', '★', '♠']
        : R.pick([
            ['가', '나', '다', '라', '마', '바'],
            ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'],
            ['A', 'B', 'C', 'D', 'E', 'F']
          ]);

      // 전개도 패턴들과 마주보는 쌍 인덱스: pairs = [[0,2],[1,3],[4,5]]
      const patterns = [
        // 패턴 0: 세로 기둥 x=2 (y=0,1,2) + 왼쪽 날개(x=0,1, y=1) + 오른쪽 날개(x=3, y=0)
        // 면 좌표와 마주보는 쌍:
        // 0:(2,0), 1:(3,0), 2:(0,1), 3:(1,1), 4:(2,1), 5:(2,2)
        // 쌍: (0,5), (1,3), (2,4)
        {
          coords: [[2,0],[3,0],[0,1],[1,1],[2,1],[2,2]],
          opp: { 0:5, 5:0, 1:3, 3:1, 2:4, 4:2 }
        },
        // 패턴 1: 가로 기둥 y=1 (x=0,1,2,3) + 위(1,0) + 아래(1,2)
        // 쌍: (0,2), (1,3), (4,5)
        {
          coords: [[0,1],[1,1],[2,1],[3,1],[1,0],[1,2]],
          opp: { 0:2, 2:0, 1:3, 3:1, 4:5, 5:4 }
        },
        // 패턴 2: 가로 기둥 y=1 (x=0,1,2,3) + 위(0,0) + 아래(3,2)
        {
          coords: [[0,1],[1,1],[2,1],[3,1],[0,0],[3,2]],
          opp: { 0:2, 2:0, 1:3, 3:1, 4:5, 5:4 }
        },
        // 패턴 3: 계단형 (0,0),(1,0),(1,1),(2,1),(2,2),(3,2)
        // 쌍: (0,3), (1,4), (2,5)
        {
          coords: [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],
          opp: { 0:3, 3:0, 1:4, 4:1, 2:5, 5:2 }
        }
      ];
      const pat = R.pick(patterns);
      const askPos = useStar ? 4 : R.int(0, 5);
      const ansPos = pat.opp[askPos];

      const rects = pat.coords.map(([x, y], i) => ({
        x, y, w: 1, h: 1, label: baseLabels[i]
      }));

      const askLabel = baseLabels[askPos];
      const ansLabel = baseLabels[ansPos];
      const otherLabels = baseLabels.filter(l => l !== askLabel && l !== ansLabel);
      const ch = H.choices(R, `면 ${ansLabel}`, otherLabels.map(l => `면 ${l}`));

      const figure = {
        tool: 'drawNetE194H',
        input: { color, scale: 34, rects }
      };

      const qText = useStar
        ? `전개도를 접어서 정육면체를 만들었을 때, 평행한 면에 같은 모양을 그려 넣으려고 합니다. ★ 모양을 그려 넣어야 하는 면을 고르세요.`
        : `정육면체의 전개도를 접었을 때 면 ${askLabel}${H.josa(askLabel, '과와')} 마주 보는(평행한) 면을 고르세요.`;

      return {
        question: qText,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `전개도를 접었을 때 ${useStar ? '★ 모양이 있는 면' : '면 ' + askLabel}${H.josa(askLabel, '과와')} 평행한(마주 보는) 면은 면 ${ansLabel}이다.`
      };
    }
  });

  // 묶음 4, 5 (번호 9, 10) - 4단계: 직육면체 전개도에서 평행한(마주 보는) 면 찾기
  T.push({
    id: 'w53705',
    name: '직육면체 전개도에서 평행한(마주 보는) 면 찾기',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const labels = R.pick([
        ['가', '나', '다', '라', '마', '바'],
        ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'],
        ['A', 'B', 'C', 'D', 'E', 'F']
      ]);
      const w1 = R.int(1, 2);
      const w2 = R.int(2, 3);
      const hMid = R.int(2, 3);
      const colX = [0, w1, w1 + w2, 2 * w1 + w2];
      const colW = [w1, w2, w1, w2];
      const topCol = R.pick([1, 3]); // 너비 w2인 칸에 뚜껑(높이 w1) 배치
      const botCol = R.pick([1, 3]);

      // 0: 위뚜껑, 1..4: 가운데 4칸, 5: 아래뚜껑
      // 마주보는 쌍: (0,5), (1,3), (2,4)
      const opp = { 0: 5, 5: 0, 1: 3, 3: 1, 2: 4, 4: 2 };
      const rects = [
        { x: colX[topCol], y: 0, w: w2, h: w1, label: labels[0] },
        { x: colX[0], y: w1, w: colW[0], h: hMid, label: labels[1] },
        { x: colX[1], y: w1, w: colW[1], h: hMid, label: labels[2] },
        { x: colX[2], y: w1, w: colW[2], h: hMid, label: labels[3] },
        { x: colX[3], y: w1, w: colW[3], h: hMid, label: labels[4] },
        { x: colX[botCol], y: w1 + hMid, w: w2, h: w1, label: labels[5] }
      ];

      const askIdx = R.int(0, 5);
      const ansIdx = opp[askIdx];
      const askLbl = labels[askIdx];
      const ansLbl = labels[ansIdx];
      const wrongs = labels.filter((_, i) => i !== askIdx && i !== ansIdx).map(l => `면 ${l}`);
      const ch = H.choices(R, `면 ${ansLbl}`, wrongs);

      const relWord = R.pick(['평행한', '마주 보는']);
      const figure = {
        tool: 'drawNetE194H',
        input: { color, scale: 24, rects }
      };

      return {
        question: `직육면체의 전개도를 접어서 직육면체를 만들었을 때, 면 ${askLbl}${H.josa(askLbl, '과와')} ${relWord} 면을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `전개도를 접었을 때 면 ${askLbl}${H.josa(askLbl, '과와')} ${relWord} 면은 면 ${ansLbl}이다.`
      };
    }
  });

  // 묶음 6 (번호 11) - 4단계: 직육면체 전개도에서 특정 면과 수직인 면이 아닌 것 찾기
  T.push({
    id: 'w53706',
    name: '직육면체 전개도에서 수직인 면이 아닌 것 찾기',
    pages: [11],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const labels = R.pick([
        ['가', '나', '다', '라', '마', '바'],
        ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'],
        ['A', 'B', 'C', 'D', 'E', 'F']
      ]);
      // 계단형 또는 십자형 전개도
      // 수직이 아닌 면 = 평행한(마주 보는) 면
      const isStair = R.pick([true, false]);
      let rects, opp;
      if (isStair) {
        // 계단형: (0,0 w=2,h=1), (2,0 w=1,h=1), (2,1 w=1,h=2), (3,1 w=1,h=2), (3,3 w=1,h=1), (4,3 w=2,h=1)
        rects = [
          { x: 0, y: 0, w: 2, h: 1, label: labels[0] },
          { x: 2, y: 0, w: 1, h: 1, label: labels[1] },
          { x: 2, y: 1, w: 1, h: 2, label: labels[2] },
          { x: 3, y: 1, w: 1, h: 2, label: labels[3] },
          { x: 3, y: 3, w: 1, h: 1, label: labels[4] },
          { x: 4, y: 3, w: 2, h: 1, label: labels[5] }
        ];
        opp = { 0: 3, 3: 0, 1: 4, 4: 1, 2: 5, 5: 2 };
      } else {
        rects = [
          { x: 1, y: 0, w: 2, h: 1, label: labels[0] },
          { x: 0, y: 1, w: 1, h: 2, label: labels[1] },
          { x: 1, y: 1, w: 2, h: 2, label: labels[2] },
          { x: 3, y: 1, w: 1, h: 2, label: labels[3] },
          { x: 4, y: 1, w: 2, h: 2, label: labels[4] },
          { x: 1, y: 3, w: 2, h: 1, label: labels[5] }
        ];
        opp = { 0: 5, 5: 0, 1: 3, 3: 1, 2: 4, 4: 2 };
      }

      const askIdx = R.int(0, 5);
      const ansIdx = opp[askIdx];
      const askLbl = labels[askIdx];
      const ansLbl = labels[ansIdx];
      const wrongs = labels.filter((_, i) => i !== askIdx && i !== ansIdx).map(l => `면 ${l}`);
      const ch = H.choices(R, `면 ${ansLbl}`, wrongs);

      const figure = {
        tool: 'drawNetE194H',
        input: { color, scale: 24, rects }
      };

      return {
        question: `다음 직육면체의 전개도를 이용하여 직육면체를 만들었을 때, 면 ${askLbl}${H.josa(askLbl, '과와')} 수직인 면이 아닌 것을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `면 ${askLbl}${H.josa(askLbl, '과와')} 수직인 면이 아닌 것은 평행한(마주 보는) 면이므로 면 ${ansLbl}이다.`
      };
    }
  });

  // 묶음 7 (번호 12, 13) - 4단계: 직육면체 전개도를 접었을 때 만나는 선분 / 점 찾기
  T.push({
    id: 'w53707',
    name: '직육면체 전개도를 접었을 때 만나는 선분과 점 찾기',
    pages: [12, 13],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      // 번호 12/13과 동일한 십자형 전개도와 꼭짓점 배치
      // 가운데 줄 y=2, h=1: x=0..2 (w=2), x=2..3 (w=1), x=3..5 (w=2), x=5..6 (w=1)
      // 위쪽 면: x=2..3, y=0..2 (w=1, h=2)
      // 아래쪽 면: x=2..3, y=3..4 (w=1, h=1)
      const rects = [
        { x: 2, y: 0, w: 1, h: 2 },
        { x: 0, y: 2, w: 2, h: 1 },
        { x: 2, y: 2, w: 1, h: 1 },
        { x: 3, y: 2, w: 2, h: 1 },
        { x: 5, y: 2, w: 1, h: 1 },
        { x: 2, y: 3, w: 1, h: 1 }
      ];
      const pts = [
        { x: 2, y: 0, label: 'ㅍ', dx: -10, dy: -6 },
        { x: 3, y: 0, label: 'ㅌ', dx: 10, dy: -6 },
        { x: 0, y: 2, label: 'ㄱ', dx: -10, dy: -6 },
        { x: 2, y: 2, label: 'ㅎ', dx: -8, dy: -8 },
        { x: 3, y: 2, label: 'ㅋ', dx: 8, dy: -8 },
        { x: 5, y: 2, label: 'ㅊ', dx: 0, dy: -10 },
        { x: 6, y: 2, label: 'ㅈ', dx: 10, dy: -6 },
        { x: 0, y: 3, label: 'ㄴ', dx: -10, dy: 8 },
        { x: 2, y: 3, label: 'ㄷ', dx: -8, dy: 8 },
        { x: 3, y: 3, label: 'ㄹ', dx: 8, dy: 8 },
        { x: 5, y: 3, label: 'ㅅ', dx: 0, dy: 12 },
        { x: 6, y: 3, label: 'ㅇ', dx: 10, dy: 8 },
        { x: 2, y: 4, label: 'ㅁ', dx: -10, dy: 8 },
        { x: 3, y: 4, label: 'ㅂ', dx: 10, dy: 8 }
      ];
      const figure = {
        tool: 'drawNetE194H',
        input: { color, scale: 26, rects, pts }
      };

      const mode = R.pick(['seg', 'pt']);
      if (mode === 'seg') {
        // 만나는 선분 쌍들
        const segPairs = [
          ['선분 ㄴㄷ', '선분 ㅁㄷ', '점 ㄷ에서 접히므로 선분 ㄴㄷ은 선분 ㅁㄷ과 만난다.'],
          ['선분 ㄱㅎ', '선분 ㅍㅎ', '점 ㅎ에서 접히므로 선분 ㄱㅎ은 선분 ㅍㅎ과 만난다.'],
          ['선분 ㅌㅋ', '선분 ㅊㅋ', '점 ㅋ에서 접히므로 선분 ㅌㅋ은 선분 ㅊㅋ과 만난다.'],
          ['선분 ㅂㄹ', '선분 ㅅㄹ', '점 ㄹ에서 접히므로 선분 ㅂㄹ은 선분 ㅅㄹ과 만난다.'],
          ['선분 ㄱㄴ', '선분 ㅈㅇ', '양 끝 면을 접으면 선분 ㄱㄴ과 선분 ㅈㅇ이 만난다.'],
          ['선분 ㅍㅌ', '선분 ㅊㅈ', '위쪽 면과 오른쪽 면을 접으면 선분 ㅍㅌ과 선분 ㅊㅈ이 만난다.'],
          ['선분 ㅁㅂ', '선분 ㅅㅇ', '아래쪽 면과 오른쪽 면을 접으면 선분 ㅁㅂ과 선분 ㅅㅇ이 만난다.']
        ];
        const [askSeg, ansSeg, reason] = R.pick(segPairs);
        const allSegs = ['선분 ㄱㅎ', '선분 ㅁㄷ', '선분 ㅊㅋ', '선분 ㅌㅋ', '선분 ㅍㅎ', '선분 ㅂㄹ', '선분 ㅅㄹ', '선분 ㅈㅇ', '선분 ㅊㅈ', '선분 ㅅㅇ'];
        const wrongs = allSegs.filter(s => s !== askSeg && s !== ansSeg);
        const ch = H.choices(R, ansSeg, wrongs);
        return {
          question: `다음 전개도를 이용하여 직육면체를 만들었을 때 ${askSeg}${H.josa(askSeg, '과와')} 만나는 선분을 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: reason
        };
      } else {
        // 만나는 점 모음 (3개씩 만나는 꼭짓점)
        const ptGroups = [
          { ask: '점 ㅁ', ans: '점 ㄴ, 점 ㅇ', explain: '전개도를 접으면 점 ㅁ은 점 ㄴ, 점 ㅇ과 한 꼭짓점에서 만난다.' },
          { ask: '점 ㄴ', ans: '점 ㅁ, 점 ㅇ', explain: '전개도를 접으면 점 ㄴ은 점 ㅁ, 점 ㅇ과 한 꼭짓점에서 만난다.' },
          { ask: '점 ㅂ', ans: '점 ㄹ, 점 ㅅ', explain: '선분 ㅂㄹ과 선분 ㅅㄹ이 만나므로 점 ㅂ은 점 ㅅ과 만난다.', single: '점 ㅅ' },
          { ask: '점 ㅍ', ans: '점 ㄱ, 점 ㅈ', explain: '전개도를 접으면 점 ㅍ은 점 ㄱ, 점 ㅈ과 한 꼭짓점에서 만난다.' },
          { ask: '점 ㄱ', ans: '점 ㅍ, 점 ㅈ', explain: '전개도를 접으면 점 ㄱ은 점 ㅍ, 점 ㅈ과 한 꼭짓점에서 만난다.' },
          { ask: '점 ㅌ', ans: '점 ㅊ', explain: '선분 ㅌㅋ과 선분 ㅊㅋ이 만나므로 점 ㅌ은 점 ㅊ과 만난다.', single: '점 ㅊ' }
        ];
        const g = R.pick(ptGroups);
        if (g.single) {
          const wrongs = ['점 ㄱ', '점 ㄴ', '점 ㅁ', '점 ㅈ', '점 ㅇ', '점 ㅍ'].filter(p => p !== g.ask && p !== g.single);
          const ch = H.choices(R, g.single, wrongs);
          return {
            question: `다음 전개도를 접었을 때, ${g.ask}${H.josa(g.ask, '과와')} 만나는 점을 고르세요.`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: g.explain
          };
        } else {
          const wrongs = [
            '점 ㄱ, 점 ㄴ', '점 ㄴ, 점 ㅈ', '점 ㅊ, 점 ㅌ', '점 ㄱ, 점 ㅅ', '점 ㄹ, 점 ㅅ', '점 ㅍ, 점 ㅌ'
          ].filter(x => x !== g.ans);
          const ch = H.choices(R, g.ans, wrongs);
          return {
            question: `다음 전개도를 접었을 때, ${g.ask}${H.josa(g.ask, '과와')} 만나는 점을 모두 짝 지은 것을 고르세요.`,
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: g.explain
          };
        }
      }
    }
  });

  // 묶음 8, 9, 10 (번호 14~19) - 4단계: 모눈종이에서 직육면체의 전개도를 바르게 그린 것 찾기
  T.push({
    id: 'w53708',
    name: '직육면체의 겨냥도를 보고 바르게 그린 전개도 찾기',
    pages: [14, 15, 16, 17, 18, 19],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const [w, d, h] = R.pick([
        [3, 2, 4], [4, 2, 5], [3, 2, 2], [4, 2, 3], [4, 3, 2], [2, 3, 4], [5, 3, 4]
      ]);

      // 올바른 십자형 전개도: 위(x=d, y=0, w=w, h=d), 가운데(y=d, h=h, 폭 d,w,d,w), 아래(x=d, y=d+h, w=w, h=d)
      const makeCross = (W, D, H, topShift = 0, botShift = 0) => [
        { x: D + topShift, y: 0, w: W, h: D },
        { x: 0, y: D, w: D, h: H },
        { x: D, y: D, w: W, h: H },
        { x: D + W, y: D, w: D, h: H },
        { x: 2 * D + W, y: D, w: W, h: H },
        { x: D + botShift, y: D + H, w: W, h: D }
      ];

      // 오답 전개도들:
      // 1) 가운데 옆면의 가로 길이가 (d, w, w, d)로 인접한 두 면이 같아서 뚜껑과 맞지 않는 것
      const wrong1 = [
        { x: d, y: 0, w: w, h: d },
        { x: 0, y: d, w: d, h: h },
        { x: d, y: d, w: w, h: h },
        { x: d + w, y: d, w: w, h: h },
        { x: d + 2 * w, y: d, w: d, h: h },
        { x: d, y: d + h, w: w, h: d }
      ];
      // 2) 위아래 뚜껑이 같은 쪽에 2개 붙어 있는 것
      const wrong2 = [
        { x: 0, y: 0, w: d, h: d },
        { x: d + w, y: 0, w: d, h: d },
        { x: 0, y: d, w: d, h: h },
        { x: d, y: d, w: w, h: h },
        { x: d + w, y: d, w: d, h: h },
        { x: 2 * d + w, y: d, w: w, h: h }
      ];
      // 3) 뚜껑의 세로 길이가 d가 아니라 d+1인 것
      const wrong3 = [
        { x: d, y: 0, w: w, h: d + 1 },
        { x: 0, y: d + 1, w: d, h: h },
        { x: d, y: d + 1, w: w, h: h },
        { x: d + w, y: d + 1, w: d, h: h },
        { x: 2 * d + w, y: d + 1, w: w, h: h },
        { x: d, y: d + 1 + h, w: w, h: d + 1 }
      ];
      // 4) 옆면이 3개뿐이고 뚜껑이 3개인 것
      const wrong4 = [
        { x: d, y: 0, w: w, h: d },
        { x: d + w, y: 0, w: d, h: d },
        { x: 0, y: d, w: d, h: h },
        { x: d, y: d, w: w, h: h },
        { x: d + w, y: d, w: d, h: h },
        { x: d, y: d + h, w: w, h: d }
      ];

      const correctRects = makeCross(w, d, h);
      const allChoices = R.shuffle([
        { rects: correctRects, ok: true },
        { rects: wrong1, ok: false },
        { rects: wrong2, ok: false },
        { rects: wrong3, ok: false },
        { rects: wrong4, ok: false }
      ]);
      const ansIdx = allChoices.findIndex(c => c.ok);
      const labels = ['①', '②', '③', '④', '⑤'];

      const figure = {
        tool: 'drawCuboidNetE194H',
        input: {
          layout: 'tbChoices',
          cols: 3,
          cuboid: {
            w, d, h, color, scale: 12,
            dims: [
              { edge: '5-6', label: `${w} cm`, dx: -12 },
              { edge: '6-7', label: `${d} cm`, dx: 12 },
              { edge: '2-6', label: `${h} cm` }
            ]
          },
          choices: allChoices.map((c, i) => ({
            label: ' ',
            color,
            scale: 10,
            grid: { cols: 2 * d + 2 * w + 2, rows: 2 * d + h + 3 },
            rects: c.rects
          }))
        }
      };

      return {
        question: `직육면체의 겨냥도를 보고 전개도를 바르게 그린 것을 고르세요.`,
        figure,
        choices: labels,
        answer: ansIdx + 1,
        solution: `가로가 $${w}\\text{ cm}$, 세로가 $${d}\\text{ cm}$, 높이가 $${h}\\text{ cm}$인 직육면체의 전개도는 마주 보는 면의 모양과 크기가 같고 접었을 때 겹치는 면이 없어야 하므로 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 11 (번호 20, 21, 22) - 2단계: 입체도형 중에서 직육면체 찾기
  T.push({
    id: 'w53709',
    name: '입체도형 중에서 직육면체 찾기',
    pages: [20, 21, 22],
    level: 2,
    gen(R) {
      const nonCuboids = R.shuffle(['cone', 'triPrism', 'frustum', 'pyramid', 'cylinder', 'hexPrism']).slice(0, 4);
      const ansIdx = R.int(0, 4);
      const items = [];
      let nIdx = 0;
      for (let i = 0; i < 5; i++) {
        items.push({
          type: i === ansIdx ? 'cuboid' : nonCuboids[nIdx++],
          color: R.pick(COLORS)
        });
      }
      const figure = {
        tool: 'drawSolidChoicesE192H',
        input: { mode: 'solids', cols: 3, items }
      };
      const labels = ['①', '②', '③', '④', '⑤'];
      return {
        question: `다음 입체도형 중에서 직육면체를 고르세요.`,
        figure,
        choices: labels,
        answer: ansIdx + 1,
        solution: `직사각형 모양의 면 $6$개로 둘러싸인 입체도형은 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 12 (번호 23) - 3단계: 여러 입체도형 중에서 직육면체는 모두 몇 개인지 구하기
  T.push({
    id: 'w53710',
    name: '여러 입체도형 중에서 직육면체의 개수 구하기',
    pages: [23],
    level: 3,
    gen(R) {
      const count = R.int(1, 4);
      const nonTypes = R.shuffle(['cone', 'triPrism', 'frustum', 'pyramid', 'cylinder']);
      const types = [];
      for (let i = 0; i < count; i++) types.push('cuboid');
      for (let i = 0; i < 5 - count; i++) types.push(nonTypes[i]);
      const shuffled = R.shuffle(types);
      const korLabels = ['가', '나', '다', '라', '마'];
      const items = shuffled.map((t, i) => ({
        type: t,
        label: korLabels[i],
        color: R.pick(COLORS)
      }));
      const figure = {
        tool: 'drawSolidChoicesE192H',
        input: { mode: 'solids', cols: 3, boxed: true, items }
      };
      const cuboidLabels = korLabels.filter((_, i) => shuffled[i] === 'cuboid').join(', ');
      return {
        question: `다음 입체도형 중에서 직육면체는 모두 몇 개인지 구하세요.`,
        figure,
        answer: count,
        solution: `직육면체는 직사각형 $6$개로 둘러싸인 도형이므로 ${cuboidLabels}${H.josa(String(cuboidLabels), '으로')} 모두 $${count}$개이다.`
      };
    }
  });

  // 묶음 13, 15, 16 (번호 24, 26, 27) - 2단계: 직육면체와 정육면체의 면, 모서리, 꼭짓점의 수
  T.push({
    id: 'w53711',
    name: '직육면체와 정육면체의 면, 모서리, 꼭짓점의 수',
    pages: [24, 26, 27],
    level: 2,
    gen(R) {
      const isCube = R.pick([true, false]);
      const shapeName = isCube ? '정육면체' : '직육면체';
      const color = R.pick(COLORS);
      const variant = R.pick(['tableAll', 'singleFace', 'singleEdge', 'singleVertex', 'sum']);

      const w = isCube ? 90 : R.int(100, 130);
      const d = isCube ? 50 : R.int(50, 70);
      const h = isCube ? 90 : R.int(60, 85);

      if (variant === 'tableAll') {
        const figure = {
          tool: 'drawCuboidE192H',
          input: {
            mode: 'single', w, d, h, color,
            table: {
              headers: ['면의 수(개)', '모서리의 수(개)', '꼭짓점의 수(개)'],
              cells: ['㉠', '㉡', '㉢']
            }
          }
        };
        const ch = H.choices(R, '6, 12, 8', [
          '6, 8, 12', '8, 12, 6', '4, 12, 8', '6, 10, 8', '8, 6, 12'
        ]);
        return {
          question: `${shapeName}를 보고 표의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${shapeName}의 면은 $6$개, 모서리는 $12$개, 꼭짓점은 $8$개이다.`
        };
      } else if (variant === 'sum') {
        const figure = {
          tool: 'drawCuboidE192H',
          input: { mode: 'single', w, d, h, color }
        };
        const sub = R.pick([
          { text: '면의 수와 꼭짓점의 수의 합', ans: 14, exp: '$6 + 8 = 14$' },
          { text: '면의 수와 모서리의 수의 합', ans: 18, exp: '$6 + 12 = 18$' },
          { text: '모서리의 수와 꼭짓점의 수의 합', ans: 20, exp: '$12 + 8 = 20$' },
          { text: '면, 모서리, 꼭짓점의 수의 합', ans: 26, exp: '$6 + 12 + 8 = 26$' }
        ]);
        return {
          question: `그림의 ${shapeName}를 보고 ${sub.text}을 구하세요.`,
          figure,
          answer: sub.ans,
          solution: `${shapeName}의 면은 $6$개, 모서리는 $12$개, 꼭짓점은 $8$개이므로 ${sub.exp}이다.`
        };
      } else {
        const figure = {
          tool: 'drawCuboidE192H',
          input: { mode: 'single', w, d, h, color }
        };
        const map = {
          singleFace: { name: '면', ans: 6 },
          singleEdge: { name: '모서리', ans: 12 },
          singleVertex: { name: '꼭짓점', ans: 8 }
        }[variant];
        return {
          question: `그림의 ${shapeName}를 보고 ${shapeName}의 ${map.name}은 모두 몇 개인지 구하세요.`,
          figure,
          answer: map.ans,
          solution: `${shapeName}의 ${map.name}은 $${map.ans}$개이다.`
        };
      }
    }
  });

  // 묶음 14 (번호 25) - 2단계: 직육면체에서 면, 모서리, 꼭짓점의 수 크기 비교
  T.push({
    id: 'w53712',
    name: '직육면체에서 면, 모서리, 꼭짓점의 수 비교하기',
    pages: [25],
    level: 2,
    gen(R) {
      const shapeName = R.pick(['직육면체', '정육면체']);
      const items = R.shuffle([
        { name: '면의 수', val: 6 },
        { name: '모서리의 수', val: 12 },
        { name: '꼭짓점의 수', val: 8 }
      ]);
      const syms = R.pick([['ㄱ', 'ㄴ', 'ㄷ'], ['㉠', '㉡', '㉢'], ['가', '나', '다']]);
      const lines = items.map((it, i) => `${syms[i]}. ${it.name}`);
      const figure = {
        tool: 'drawPolyBoxE148H',
        input: { lines, bullets: false, align: 'left' }
      };

      const desc = R.pick([true, false]); // true: 많은 것부터, false: 적은 것부터
      const sorted = items
        .map((it, i) => ({ sym: syms[i], val: it.val }))
        .sort((a, b) => desc ? b.val - a.val : a.val - b.val);
      const correct = sorted.map(x => x.sym).join(', ');

      const perms = [
        [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]
      ].map(p => p.map(i => syms[i]).join(', '));
      const wrongs = perms.filter(p => p !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${shapeName}에서 수가 ${desc ? '많은' : '적은'} 것부터 차례대로 기호를 바르게 나열한 것을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${shapeName}에서 면의 수는 $6$개, 모서리의 수는 $12$개, 꼭짓점의 수는 $8$개이므로 수가 ${desc ? '많은' : '적은'} 것부터 차례대로 나열하면 ${correct}이다.`
      };
    }
  });

  // 묶음 17 (번호 28, 29) - 4단계: 직육면체에서 색칠한 면이 한 밑면일 때 다른 밑면 찾기
  T.push({
    id: 'w53713',
    name: '직육면체에서 색칠한 면과 평행한 다른 밑면 찾기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      // 꼭짓점 이름 세트 (0:ㄱ, 1:ㄴ, 2:ㄷ, 3:ㄹ, 4:ㅁ, 5:ㅂ, 6:ㅅ, 7:ㅇ)
      // drawCuboidE194H vLabels 순서: 윗면(0:뒤왼, 1:앞왼, 2:앞오, 3:뒤오), 아랫면(4:뒤왼, 5:앞왼, 6:앞오, 7:뒤오)
      // 윗면: 0-1-2-3, 아랫면: 4-5-6-7, 앞면: 1-5-6-2, 뒷면: 0-4-7-3, 왼쪽면: 0-1-5-4, 오른쪽면: 3-2-6-7
      const vSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        ['가', '나', '다', '라', '마', '바', '사', '아']
      ];
      const v = R.pick(vSets);
      const faceNames = {
        top: `면 ${v[0]}${v[1]}${v[2]}${v[3]}`,
        bottom: `면 ${v[4]}${v[5]}${v[6]}${v[7]}`,
        front: `면 ${v[1]}${v[5]}${v[6]}${v[2]}`,
        back: `면 ${v[0]}${v[4]}${v[7]}${v[3]}`,
        left: `면 ${v[0]}${v[1]}${v[5]}${v[4]}`,
        right: `면 ${v[3]}${v[2]}${v[6]}${v[7]}`
      };
      const oppFace = {
        top: 'bottom', bottom: 'top', front: 'back', back: 'front', left: 'right', right: 'left'
      };
      const shadedFace = R.pick(['top', 'bottom', 'front', 'left', 'right']);
      const ansKey = oppFace[shadedFace];
      const correct = faceNames[ansKey];
      const wrongs = Object.keys(faceNames)
        .filter(k => k !== ansKey)
        .map(k => faceNames[k]);

      const ch = H.choices(R, correct, wrongs);
      const figure = {
        tool: 'drawCuboidE194H',
        input: { w: 6, d: 4, h: 5, color, shadedFace, vLabels: v }
      };

      const askType = R.pick(['다른 밑면', '평행한 면']);
      return {
        question: `직육면체에서 색칠한 면이 한 밑면일 때 ${askType}을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `직육면체에서 두 밑면은 서로 평행하며 마주 보는 면이므로 색칠한 면(${faceNames[shadedFace]})과 마주 보는 면은 ${correct}이다.`
      };
    }
  });

  // 묶음 18 (번호 30, 31) - 4단계: 직육면체에서 한 면과 수직인 면의 개수 또는 평행한 면의 개수
  T.push({
    id: 'w53714',
    name: '직육면체에서 특정 면과 수직인 면의 개수 구하기',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const v = R.pick([
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
      ]);
      const faceNames = {
        top: `면 ${v[0]}${v[1]}${v[2]}${v[3]}`,
        bottom: `면 ${v[4]}${v[5]}${v[6]}${v[7]}`,
        front: `면 ${v[1]}${v[5]}${v[6]}${v[2]}`,
        left: `면 ${v[0]}${v[1]}${v[5]}${v[4]}`,
        right: `면 ${v[3]}${v[2]}${v[6]}${v[7]}`
      };
      const shadedFace = R.pick(['top', 'bottom', 'front', 'left', 'right']);
      const targetName = faceNames[shadedFace];
      const w = R.int(5, 9), d = R.int(3, 5), h = R.int(4, 7);

      const figure = {
        tool: 'drawCuboidE194H',
        input: { w, d, h, color, shadedFace, vLabels: v }
      };

      const mode = R.pick(['perpFace', 'paraFace', 'perpEdge', 'faceVertices']);
      if (mode === 'perpFace') {
        return {
          question: `직육면체에서 ${targetName}${H.josa(targetName, '과와')} 수직인 면은 모두 몇 개인지 구하세요.`,
          figure,
          answer: 4,
          solution: `직육면체에서 한 면과 수직으로 만나는 면은 항상 $4$개이다.`
        };
      } else if (mode === 'paraFace') {
        return {
          question: `직육면체에서 ${targetName}${H.josa(targetName, '과와')} 평행한 면은 몇 개인지 구하세요.`,
          figure,
          answer: 1,
          solution: `직육면체에서 한 면과 평행한(마주 보는) 면은 $1$개이다.`
        };
      } else if (mode === 'perpEdge') {
        return {
          question: `직육면체에서 ${targetName}에 수직인 모서리는 모두 몇 개인지 구하세요.`,
          figure,
          answer: 4,
          solution: `직육면체에서 한 면의 네 꼭짓점에서 수직으로 만나는 모서리는 모두 $4$개이다.`
        };
      } else {
        return {
          question: `직육면체에서 ${targetName}${H.josa(targetName, '과와')} 수직인 면의 수와 평행한 면의 수의 합은 몇 개인지 구하세요.`,
          figure,
          answer: 5,
          solution: `한 면과 수직인 면은 $4$개이고 평행한 면은 $1$개이므로 합은 $4 + 1 = 5$(개)이다.`
        };
      }
    }
  });

  // 묶음 19 (번호 32, 33) - 4단계: 직육면체의 겨냥도에서 보이는 부분과 보이지 않는 부분의 면, 모서리, 꼭짓점의 수
  T.push({
    id: 'w53715',
    name: '직육면체 겨냥도의 보이는 부분과 보이지 않는 부분의 면, 모서리, 꼭짓점의 수',
    pages: [32, 33],
    level: 4,
    gen(R) {
      // 실제 값: 면(보이는 3, 보이지 않는 3), 모서리(보이는 9, 보이지 않는 3), 꼭짓점(보이는 7, 보이지 않는 1)
      const fullRows = [
        ['면의 수(개)', 3, 3],
        ['모서리의 수(개)', 9, 3],
        ['꼭짓점의 수(개)', 7, 1]
      ];
      // 6칸 중 3칸을 ㉠, ㉡, ㉢으로 비우기
      const allPos = [
        [0, 1], [0, 2], [1, 1], [1, 2], [2, 1], [2, 2]
      ];
      const chosen = R.sample(allPos, 3).sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]));
      const syms = ['㉠', '㉡', '㉢'];
      const rows = fullRows.map(r => r.map(x => String(x)));
      const ansVals = [];
      chosen.forEach(([r, c], idx) => {
        ansVals.push(fullRows[r][c]);
        rows[r][c] = syms[idx];
      });

      const figure = {
        tool: 'drawCuboidE194H',
        input: {
          w: R.int(5, 7), d: R.int(3, 4), h: R.int(4, 6), color: '하양',
          table: {
            headers: ['', '보이는 부분', '보이지 않는 부분'],
            rows
          }
        }
      };

      const correct = ansVals.join(', ');
      const wrongs = [
        `${ansVals[0]}, ${ansVals[2]}, ${ansVals[1]}`,
        `${ansVals[0] + 1}, ${ansVals[1]}, ${ansVals[2]}`,
        `${ansVals[0]}, ${ansVals[1] + 1}, ${ansVals[2]}`,
        `${ansVals[0]}, ${ansVals[1]}, ${ansVals[2] + 1}`,
        `3, 8, 2`,
        `4, 9, 1`
      ].filter(w => w !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `직육면체의 겨냥도를 보고 표의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `직육면체의 겨냥도에서 보이는 면은 $3$개, 보이지 않는 면은 $3$개이고, 보이는 모서리는 $9$개, 보이지 않는 모서리는 $3$개이며, 보이는 꼭짓점은 $7$개, 보이지 않는 꼭짓점은 $1$개이다. 따라서 ㉠, ㉡, ㉢은 차례로 ${correct}이다.`
      };
    }
  });

  // 묶음 20 (번호 34, 35) - 3단계: 직육면체에서 보이지 않는 모서리의 길이의 합
  T.push({
    id: 'w53716',
    name: '직육면체에서 보이지 않는 모서리의 길이의 합 구하기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const w = R.int(4, 16);
      const d = R.int(3, 12);
      const h = R.int(4, 15);
      const color = R.pick(COLORS);
      const ans = w + d + h;

      const figure = {
        tool: 'drawCuboidE194H',
        input: {
          w: 6, d: 4, h: 5, color,
          dims: [
            { edge: '5-6', label: `${w} cm` },
            { edge: '6-7', label: `${d} cm` },
            { edge: '2-6', label: `${h} cm` }
          ]
        }
      };

      return {
        question: `다음 직육면체에서 보이지 않는 모서리의 길이의 합은 몇 $\\text{cm}$인지 구하세요.`,
        figure,
        answer: ans,
        solution: `보이지 않는 모서리는 가로, 세로, 높이가 각각 $1$개씩 모두 $3$개이므로 길이의 합은 $${w} + ${d} + ${h} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 21 (번호 36) - 4단계: 정육면체의 전개도가 아닌 것 찾기
  T.push({
    id: 'w53717',
    name: '정육면체의 전개도가 아닌 것 찾기',
    pages: [36],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      // 올바른 정육면체 전개도 11종 중 6개
      const validNets = [
        [{x:0,y:1,w:1,h:1},{x:1,y:1,w:1,h:1},{x:2,y:1,w:1,h:1},{x:3,y:1,w:1,h:1},{x:0,y:0,w:1,h:1},{x:0,y:2,w:1,h:1}],
        [{x:0,y:1,w:1,h:1},{x:1,y:1,w:1,h:1},{x:2,y:1,w:1,h:1},{x:3,y:1,w:1,h:1},{x:1,y:0,w:1,h:1},{x:2,y:2,w:1,h:1}],
        [{x:0,y:1,w:1,h:1},{x:1,y:1,w:1,h:1},{x:2,y:1,w:1,h:1},{x:3,y:1,w:1,h:1},{x:0,y:0,w:1,h:1},{x:3,y:2,w:1,h:1}],
        [{x:0,y:0,w:1,h:1},{x:1,y:0,w:1,h:1},{x:1,y:1,w:1,h:1},{x:2,y:1,w:1,h:1},{x:2,y:2,w:1,h:1},{x:3,y:2,w:1,h:1}],
        [{x:0,y:0,w:1,h:1},{x:1,y:0,w:1,h:1},{x:2,y:0,w:1,h:1},{x:2,y:1,w:1,h:1},{x:3,y:1,w:1,h:1},{x:4,y:1,w:1,h:1}],
        [{x:0,y:1,w:1,h:1},{x:1,y:1,w:1,h:1},{x:2,y:1,w:1,h:1},{x:1,y:0,w:1,h:1},{x:2,y:2,w:1,h:1},{x:3,y:2,w:1,h:1}]
      ];
      // 잘못된 전개도 (접으면 두 면이 겹치는 것들)
      const invalidNets = [
        // ㄱ자 모양 (번호 36의 '나' 형태)
        [{x:0,y:0,w:1,h:1},{x:0,y:1,w:1,h:1},{x:0,y:2,w:1,h:1},{x:1,y:2,w:1,h:1},{x:2,y:2,w:1,h:1},{x:3,y:2,w:1,h:1}],
        // 같은 쪽에 뚜껑 2개
        [{x:0,y:1,w:1,h:1},{x:1,y:1,w:1,h:1},{x:2,y:1,w:1,h:1},{x:3,y:1,w:1,h:1},{x:0,y:0,w:1,h:1},{x:3,y:0,w:1,h:1}],
        // ㄷ자 모양
        [{x:0,y:0,w:1,h:1},{x:0,y:1,w:1,h:1},{x:1,y:1,w:1,h:1},{x:2,y:1,w:1,h:1},{x:3,y:1,w:1,h:1},{x:1,y:0,w:1,h:1}],
        // 2x2 블록이 포함된 모양
        [{x:0,y:0,w:1,h:1},{x:1,y:0,w:1,h:1},{x:0,y:1,w:1,h:1},{x:1,y:1,w:1,h:1},{x:2,y:1,w:1,h:1},{x:3,y:1,w:1,h:1}]
      ];

      const askNot = R.pick([true, false]);
      const labels = ['①', '②', '③', '④', '⑤'];
      let list;
      let ansIdx = R.int(0, 4);
      if (askNot) {
        const pickedValid = R.sample(validNets, 4);
        const pickedInvalid = R.pick(invalidNets);
        list = [];
        let vIdx = 0;
        for (let i = 0; i < 5; i++) {
          list.push({
            label: ' ',
            color,
            scale: 18,
            rects: i === ansIdx ? pickedInvalid : pickedValid[vIdx++]
          });
        }
      } else {
        const pickedInvalid = R.sample(invalidNets, 4);
        const pickedValid = R.pick(validNets);
        list = [];
        let invIdx = 0;
        for (let i = 0; i < 5; i++) {
          list.push({
            label: labels[i],
            color,
            scale: 18,
            rects: i === ansIdx ? pickedValid : pickedInvalid[invIdx++]
          });
        }
      }

      const figure = {
        tool: 'drawNetE194H',
        input: { cols: 3, items: list }
      };

      return {
        question: askNot
          ? `다음 중에서 정육면체의 전개도가 아닌 것을 고르세요.`
          : `다음 중에서 정육면체의 전개도가 될 수 있는 것을 고르세요.`,
        figure,
        choices: labels,
        answer: ansIdx + 1,
        solution: askNot
          ? `${labels[ansIdx]}번은 접었을 때 서로 겹치는 면이 생기므로 정육면체의 전개도가 아니다.`
          : `${labels[ansIdx]}번은 접었을 때 겹치는 면이 없이 정육면체가 만들어진다.`
      };
    }
  });

  // 묶음 22 (번호 37) - 4단계: 꼭짓점 기호가 적힌 전개도에서 특정 면과 수직/평행한 면 찾기
  T.push({
    id: 'w53718',
    name: '꼭짓점 기호가 있는 전개도에서 수직인 면이 아닌 것 찾기',
    pages: [37],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      // 번호 37과 동일한 T자 옆으로 눕힌 전개도
      // 왼쪽 가로 3칸 (y=1..2, h=1):
      // 면1: x=0..1 (ㄱ-ㅎ-ㄷ-ㄴ) -> 면 ㄱㄴㄷㅎ
      // 면2: x=1..2 (ㅎ-ㅍ-ㄹ-ㄷ) -> 면 ㅎㄷㄹㅍ
      // 면3: x=2..3 (ㅍ-ㅌ-ㅁ-ㄹ) -> 면 ㅍㄹㅁㅌ
      // 오른쪽 세로 3칸 (x=3..4, w=1):
      // 면4(위): y=0..1 (ㅋ-ㅌ-ㅈ-ㅊ) -> 면 ㅋㅌㅈㅊ
      // 면5(중): y=1..2 (ㅌ-ㅁ-ㅇ-ㅈ) -> 면 ㅌㅁㅇㅈ
      // 면6(아래): y=2..3 (ㅁ-ㅂ-ㅅ-ㅇ) -> 면 ㅁㅂㅅㅇ
      const rects = [
        { x: 0, y: 1, w: 1, h: 1 },
        { x: 1, y: 1, w: 1, h: 1 },
        { x: 2, y: 1, w: 1, h: 1 },
        { x: 3, y: 0, w: 1, h: 1 },
        { x: 3, y: 1, w: 1, h: 1 },
        { x: 3, y: 2, w: 1, h: 1 }
      ];
      const pts = [
        { x: 3, y: 0, label: 'ㅋ', dx: -10, dy: -6 },
        { x: 4, y: 0, label: 'ㅊ', dx: 10, dy: -6 },
        { x: 0, y: 1, label: 'ㄱ', dx: -10, dy: -6 },
        { x: 1, y: 1, label: 'ㅎ', dx: 0, dy: -10 },
        { x: 2, y: 1, label: 'ㅍ', dx: 0, dy: -10 },
        { x: 3, y: 1, label: 'ㅌ', dx: -8, dy: -8 },
        { x: 4, y: 1, label: 'ㅈ', dx: 10, dy: -4 },
        { x: 0, y: 2, label: 'ㄴ', dx: -10, dy: 10 },
        { x: 1, y: 2, label: 'ㄷ', dx: 0, dy: 12 },
        { x: 2, y: 2, label: 'ㄹ', dx: 0, dy: 12 },
        { x: 3, y: 2, label: 'ㅁ', dx: -8, dy: 10 },
        { x: 4, y: 2, label: 'ㅇ', dx: 10, dy: 4 },
        { x: 3, y: 3, label: 'ㅂ', dx: -10, dy: 8 },
        { x: 4, y: 3, label: 'ㅅ', dx: 10, dy: 8 }
      ];

      // 마주보는 쌍:
      // 0(면 ㄱㄴㄷㅎ) <-> 2(면 ㅍㄹㅁㅌ)
      // 1(면 ㅎㄷㄹㅍ) <-> 4(면 ㅌㅁㅇㅈ)
      // 3(면 ㅋㅌㅈㅊ) <-> 5(면 ㅁㅂㅅㅇ)
      const faces = [
        '면 ㄱㄴㄷㅎ',
        '면 ㅎㄷㄹㅍ',
        '면 ㅍㄹㅁㅌ',
        '면 ㅋㅌㅈㅊ',
        '면 ㅌㅁㅇㅈ',
        '면 ㅁㅂㅅㅇ'
      ];
      const opp = { 0: 2, 2: 0, 1: 4, 4: 1, 3: 5, 5: 3 };
      const askIdx = R.int(0, 5);
      const ansIdx = opp[askIdx];
      const askFace = faces[askIdx];
      const ansFace = faces[ansIdx];
      const wrongs = faces.filter((_, i) => i !== askIdx && i !== ansIdx);
      const ch = H.choices(R, ansFace, wrongs);

      const askNotPerp = R.pick([true, false]);
      const figure = {
        tool: 'drawNetE194H',
        input: { color, scale: 34, rects, pts }
      };

      return {
        question: askNotPerp
          ? `다음 전개도를 접었을 때 ${askFace}에 수직으로 만나는 면이 아닌 것을 고르세요.`
          : `다음 전개도를 접었을 때 ${askFace}${H.josa(askFace, '과와')} 평행한(마주 보는) 면을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${askFace}에 수직으로 만나는 면이 아닌 것은 평행한(마주 보는) 면이므로 ${ansFace}이다.`
      };
    }
  });

  // 묶음 23 (번호 38) - 3단계: 직육면체에서 모양과 크기가 같은 면끼리 같은 색을 칠할 때 필요한 물감 색의 수
  T.push({
    id: 'w53719',
    name: '직육면체에서 마주 보는 면끼리 같은 색을 칠할 때 필요한 색의 수',
    pages: [38],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      // 유형을 다양화:
      // 1) 가로, 세로, 높이가 모두 다른 직육면체: 모양과 크기가 같은 면끼리 같은 색 -> 3가지
      // 2) 밑면이 정사각형이고 높이가 다른 직육면체: 모양과 크기가 같은 면끼리 같은 색 -> 2가지
      // 3) 정육면체: 마주 보는(평행한) 면끼리 같은 색 -> 3가지
      // 4) 직육면체: 모든 면을 서로 다른 색으로 칠함 -> 6가지
      const cases = [
        {
          desc: '가로, 세로, 높이가 모두 다른 직육면체',
          rule: '모양과 크기가 같은 면에 같은 색을 칠하려면',
          w: 5, d: 3, h: 6,
          ans: 3,
          sol: '직육면체에서 모양과 크기가 같은 면은 마주 보는 면으로 $3$쌍이 있으므로 $3$가지 색이 필요하다.'
        },
        {
          desc: '직육면체',
          rule: '서로 마주 보는(평행한) 면끼리 같은 색을 칠하려면',
          w: 6, d: 4, h: 5,
          ans: 3,
          sol: '직육면체에서 마주 보는 면은 $3$쌍이므로 $3$가지 색의 물감이 필요하다.'
        },
        {
          desc: '정육면체',
          rule: '서로 평행한 면끼리 같은 색을 칠하려면',
          w: 5, d: 5, h: 5,
          ans: 3,
          sol: '정육면체에서 서로 평행한 면은 $3$쌍이므로 $3$가지 색의 물감이 필요하다.'
        },
        {
          desc: '밑면이 정사각형이고 옆면이 모두 직사각형인 직육면체',
          rule: '모양과 크기가 같은 면끼리 같은 색을 칠하려면',
          w: 4, d: 4, h: 7,
          ans: 2,
          sol: '정사각형 모양의 밑면 $2$개와 합동인 직사각형 모양의 옆면 $4$개로 이루어져 있으므로 $2$가지 색의 물감이 필요하다.'
        },
        {
          desc: '직육면체',
          rule: '모든 면에 서로 다른 색을 칠하려면',
          w: 5, d: 4, h: 6,
          ans: 6,
          sol: '직육면체의 면은 모두 $6$개이므로 $6$가지 색의 물감이 필요하다.'
        }
      ];
      const c = R.pick(cases);
      const figure = {
        tool: 'drawCuboidE194H',
        input: { w: c.w, d: c.d, h: c.h, color }
      };

      return {
        question: `그림과 같은 ${c.desc}의 겉면에 물감으로 색을 칠하려고 합니다. ${c.rule} 몇 가지 색의 물감이 필요한지 구하세요.`,
        figure,
        answer: c.ans,
        solution: c.sol
      };
    }
  });

  // 묶음 24 (번호 39) - 4단계: 치수가 주어진 직육면체 상자에 모양과 크기가 같은 면끼리 같은 색 칠하기
  T.push({
    id: 'w53720',
    name: '치수가 주어진 직육면체 상자에 필요한 물감 색의 수 구하기',
    pages: [39],
    level: 4,
    gen(R) {
      const name = R.pick(['은희', '지호', '서연', '민준', '하은', '도윤', '수아', '시우']);
      const color = R.pick(COLORS);
      // 3가지 경우:
      // 1) 세 모서리의 길이가 모두 다름 -> 합동인 면이 2개씩 3쌍 -> 3가지
      // 2) 두 모서리의 길이가 같고 하나만 다름 -> 정사각형 2개 + 직사각형 4개 -> 2가지
      // 3) 세 모서리의 길이가 모두 같음(정육면체) -> 6면이 모두 합동 -> 1가지
      const kind = R.pick(['allDiff', 'allDiff', 'twoSame', 'allSame']);
      let w, d, h, ans, sol;
      if (kind === 'allDiff') {
        [w, d, h] = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3);
        ans = 3;
        sol = `가로($${w}\\text{ cm}$), 세로($${d}\\text{ cm}$), 높이($${h}\\text{ cm}$)가 모두 다르므로 모양과 크기가 같은 면은 마주 보는 면끼리 $3$쌍이다. 따라서 $3$가지 색의 물감이 필요하다.`;
      } else if (kind === 'twoSame') {
        const s = R.int(3, 8);
        let diff = R.int(3, 9);
        if (diff === s) diff = s + 1;
        [w, d, h] = R.shuffle([s, s, diff]);
        ans = 2;
        sol = `한 변이 $${s}\\text{ cm}$인 정사각형 모양의 면 $2$개와 가로, 세로가 $${s}\\text{ cm}$, $${diff}\\text{ cm}$인 직사각형 모양의 면 $4$개로 이루어져 있으므로 모두 $2$가지 색의 물감이 필요하다.`;
      } else {
        const s = R.int(3, 9);
        w = s; d = s; h = s;
        ans = 1;
        sol = `가로, 세로, 높이가 모두 $${s}\\text{ cm}$로 같으므로 $6$개의 면의 모양과 크기가 모두 같다. 따라서 $1$가지 색의 물감이 필요하다.`;
      }

      const figure = {
        tool: 'drawCuboidE194H',
        input: {
          w: 6, d: 4, h: 5, color,
          dims: [
            { edge: '5-6', label: `${w} cm` },
            { edge: '6-7', label: `${d} cm` },
            { edge: '2-6', label: `${h} cm` }
          ]
        }
      };

      return {
        question: `그림과 같은 직육면체 모양의 상자가 있습니다. ${name}${H.josa(name, '은는')} 미술 시간에 모양과 크기가 같은 면끼리 같은 색의 물감을 칠하여 상자를 꾸미려고 합니다. 모두 몇 가지 색의 물감이 필요한지 구하세요.`,
        figure,
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 25 (번호 40, 41) - 4단계: 직육면체에서 보이는 모서리의 길이의 합 구하기
  T.push({
    id: 'w53721',
    name: '직육면체에서 보이는 모서리의 길이의 합 구하기',
    pages: [40, 41],
    level: 4,
    gen(R) {
      const w = R.int(3, 15);
      const d = R.int(2, 12);
      const h = R.int(3, 15);
      const color = R.pick(COLORS);
      // 보이는 모서리는 가로, 세로, 높이가 각각 3개씩
      const ans = (w + d + h) * 3;

      const figure = {
        tool: 'drawCuboidE194H',
        input: {
          w: 6, d: 4, h: 5, color,
          dims: [
            { edge: '5-6', label: `${w} cm` },
            { edge: '6-7', label: `${d} cm` },
            { edge: '1-5', label: `${h} cm` }
          ]
        }
      };

      return {
        question: `다음 직육면체에서 보이는 모서리의 길이의 합은 몇 $\\text{cm}$인지 구하세요.`,
        figure,
        answer: ans,
        solution: `보이는 모서리는 가로($${w}\\text{ cm}$), 세로($${d}\\text{ cm}$), 높이($${h}\\text{ cm}$)가 각각 $3$개씩이므로 길이의 합은 $(${w} + ${d} + ${h}) \\times 3 = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 26 (번호 42, 43) - 4단계: 직육면체의 전개도에서 선분 ㄱㄴ의 길이 구하기
  T.push({
    id: 'w53722',
    name: '직육면체의 전개도에서 선분 ㄱㄴ의 길이 구하기',
    pages: [42, 43],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const a = R.int(3, 9);   // 뚜껑 가로 w
      const b = R.int(2, 6);   // 뚜껑 세로 d
      const h = R.int(4, 12);  // 옆면 높이 h

      // 번호 42 유형 (4칸 모두 포함: 선분 ㄱㄴ = b + a + b + a = 2*(a+b)) 또는 번호 43 유형 (3칸 포함: 선분 ㄱㄴ = b + a + b = a + 2*b)
      const isFourCols = R.pick([true, false]);
      const colW = [b, a, b, a];
      const colX = [0, b, b + a, 2 * b + a];

      let rects, pts, dims, ans, sol;
      if (isFourCols) {
        rects = [
          { x: colX[1], y: 0, w: a, h: b },
          { x: colX[0], y: b, w: b, h: h },
          { x: colX[1], y: b, w: a, h: h },
          { x: colX[2], y: b, w: b, h: h },
          { x: colX[3], y: b, w: a, h: h },
          { x: colX[1], y: b + h, w: a, h: b }
        ];
        pts = [
          { x: 0, y: b, label: 'ㄱ', dx: -10, dy: -8 },
          { x: 2 * (a + b), y: b, label: 'ㄴ', dx: 10, dy: -8 }
        ];
        dims = [
          { x1: colX[1], y1: 0, x2: colX[1] + a, y2: 0, label: `${a} cm`, side: 'top' },
          { x1: colX[1] + a, y1: 0, x2: colX[1] + a, y2: b, label: `${b} cm`, side: 'right' },
          { x1: 0, y1: b, x2: 0, y2: b + h, label: `${h} cm`, side: 'left' }
        ];
        ans = 2 * (a + b);
        sol = `접었을 때 만나는 선분의 길이가 같으므로 선분 ㄱㄴ의 길이는 $${b} + ${a} + ${b} + ${a} = ${ans}(\\text{cm})$이다.`;
      } else {
        rects = [
          { x: colX[1], y: 0, w: a, h: b },
          { x: colX[0], y: b, w: b, h: h },
          { x: colX[1], y: b, w: a, h: h },
          { x: colX[2], y: b, w: b, h: h },
          { x: colX[3], y: b, w: a, h: h },
          { x: colX[1], y: b + h, w: a, h: b }
        ];
        pts = [
          { x: 0, y: b, label: 'ㄱ', dx: -10, dy: -8 },
          { x: 2 * b + a, y: b, label: 'ㄴ', dx: 10, dy: -8 }
        ];
        dims = [
          { x1: colX[1], y1: 0, x2: colX[1] + a, y2: 0, label: `${a} cm`, side: 'top' },
          { x1: colX[1], y1: 0, x2: colX[1], y2: b, label: `${b} cm`, side: 'left' },
          { x1: 2 * (a + b), y1: b, x2: 2 * (a + b), y2: b + h, label: `${h} cm`, side: 'right' }
        ];
        ans = 2 * b + a;
        sol = `접었을 때 만나는 선분의 길이가 같으므로 선분 ㄱㄴ의 길이는 $${b} + ${a} + ${b} = ${ans}(\\text{cm})$이다.`;
      }

      const figure = {
        tool: 'drawNetE194H',
        input: { color, scale: Math.min(20, Math.floor(240 / (2 * (a + b)))), rects, pts, dims }
      };

      return {
        question: `직육면체의 전개도에서 선분 ㄱㄴ의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        figure,
        answer: ans,
        solution: sol
      };
    }
  });

  return {
    unit: 'w537',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const q = t.gen(H.rng(seed));
      const fi = q.figure && q.figure.input;
      if (fi && Array.isArray(fi.dims) && fi.dims.length && fi.dims[0].x1 !== undefined) {
        fi.dims = fi.dims.map(d => { const dx = d.x2 - d.x1, dy = d.y2 - d.y1; const sd = { top: -1, bottom: 1, left: 1, right: -1 }[d.side] || 1; const sg = dx !== 0 ? sd : sd; return { p1: [d.x1, d.y1], p2: [d.x2, d.y2], label: d.label, side: sg, bulge: 14 }; });
      }
      return H.norm(q);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w537',e)}}
