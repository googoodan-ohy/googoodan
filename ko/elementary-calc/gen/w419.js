// ---- w419
if(!CALLS['w419']){CALLS['w419']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1: 문항 1, 2 (3단계) - 직각 삼각자를 사용하여 평행선을 바르게 그은 것
  T.push({
    id: 'w41901',
    name: '직각 삼각자로 만든 평행선 찾기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const askOne = true;
      const labels = ['①', '②', '③', '④', '⑤'];
      const wr = R.shuffle([{ ok: false, style: 1 }, { ok: false, style: 2 }, { ok: false, style: 1, mirror: true }, { ok: false, style: 2, mirror: true }]);
      const mir = R.int(0, 1) === 1;
      let wi = 0, ci = 0;
      if (askOne) {
        const correctIdx = R.int(0, 4);
        const items = [];
        for (let i = 0; i < 5; i++) {
          items.push(i === correctIdx ? { ok: true, mirror: mir } : wr[wi++]);
        }
        const ans = correctIdx + 1;
        return {
          question: '직각 삼각자를 사용하여 평행선을 바르게 그은 것은 어느 것인지 고르세요.',
          figure: { tool: 'drawToolMeasureE136H', input: { mode: 'setSquareChoices', type: 'para', items } },
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ans,
          solution: `직각 삼각자 2개의 직각을 이루는 변을 맞추어 평행선을 바르게 그은 것은 ${['①', '②', '③', '④', '⑤'][correctIdx]}이다.`
        };
      } else {
        const pairPool = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]];
        const correctPair = R.pick(pairPool);
        const items = [];
        for (let i = 0; i < 5; i++) {
          items.push(correctPair.includes(i) ? { ok: true, mirror: (ci++ === 0) === mir } : wr[wi++]);
        }
        const correctStr = `${labels[correctPair[0]]}, ${labels[correctPair[1]]}`;
        const wrongs = pairPool
          .filter(p => p[0] !== correctPair[0] || p[1] !== correctPair[1])
          .map(p => `${labels[p[0]]}, ${labels[p[1]]}`);
        const { choices, answer } = H.choices(R, correctStr, wrongs);
        return {
          question: '직각 삼각자를 사용하여 평행선을 바르게 그은 것을 모두 고르세요.',
          figure: { tool: 'drawToolMeasureE136H', input: { mode: 'setSquareChoices', type: 'para', items } },
          choices,
          answer,
          solution: `한 직각 삼각자를 고정하고 다른 직각 삼각자의 직각을 이루는 두 변을 따라 그어야 평행선이 되므로 바르게 그은 것은 ${correctStr}이다.`
        };
      }
    }
  });

  // 묶음 2: 문항 3, 4 (4단계) - 계단 모양 다각형에서 평행한 변 모두 고르기
  T.push({
    id: 'w41902',
    name: '다각형에서 평행한 변 짝 찾기',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const shapeType = R.int(0, 1); // 0: L자 6각형(문항3), 1: 볼록 계단 8각형(문항4)
      if (shapeType === 0) {
        const nameSets = [
          ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
          ['가', '나', '다', '라', '마', '바'],
          ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅅ'],
          ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ']
        ];
        const N = R.pick(nameSets);
        const coords = [[90, 30], [90, 160], [250, 160], [250, 100], [170, 100], [170, 30]];
        const pts = [
          { x: 90, y: 30, label: N[0], dx: -12, dy: -8 },
          { x: 90, y: 160, label: N[1], dx: -12, dy: 12 },
          { x: 250, y: 160, label: N[2], dx: 12, dy: 12 },
          { x: 250, y: 100, label: N[3], dx: 12, dy: -6 },
          { x: 170, y: 100, label: N[4], dx: -10, dy: 12 },
          { x: 170, y: 30, label: N[5], dx: 10, dy: -8 }
        ];
        const rightAngles = [
          { v: [90, 30], p: [90, 160], q: [170, 30] },
          { v: [90, 160], p: [90, 30], q: [250, 160] },
          { v: [250, 160], p: [90, 160], q: [250, 100] },
          { v: [170, 100], p: [170, 30], q: [250, 100] }
        ];
        // 세로변: [0,1], [3,2], [5,4] / 가로변: [1,2], [4,3], [0,5]
        const vertSides = [`변 ${N[0]}${N[1]}`, `변 ${N[3]}${N[2]}`, `변 ${N[5]}${N[4]}`];
        const horzSides = [`변 ${N[1]}${N[2]}`, `변 ${N[4]}${N[3]}`, `변 ${N[0]}${N[5]}`];
        const askVert = R.int(0, 1) === 1;
        const pool = askVert ? vertSides : horzSides;
        const other = askVert ? horzSides : vertSides;
        const targetIdx = R.int(0, 2);
        const target = pool[targetIdx];
        const ansSides = pool.filter((_, i) => i !== targetIdx);
        const correctStr = `${ansSides[0]}, ${ansSides[1]}`;
        const allOtherSides = [...ansSides, ...other];
        const wrongs = [];
        for (let i = 0; i < allOtherSides.length; i++) {
          for (let j = i + 1; j < allOtherSides.length; j++) {
            const s = `${allOtherSides[i]}, ${allOtherSides[j]}`;
            if (s !== correctStr) wrongs.push(s);
          }
        }
        const { choices, answer } = H.choices(R, correctStr, wrongs);
        return {
          question: `${target}${H.josa(target, '과와')} 평행한 변만 모아 짝 지은 것을 고르세요.`,
          figure: { tool: 'drawQuadGeoE137H', input: { w: 340, h: 190, polys: [{ pts: coords }], pts, rightAngles } },
          choices,
          answer,
          solution: `한 직선에 수직인 두 직선은 서로 평행하므로 ${target}${H.josa(target, '과와')} 평행한 변은 ${correctStr}이다.`
        };
      } else {
        const nameSets = [
          ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ'],
          ['가', '나', '다', '라', '마', '바', '사', '아', '자', '차']
        ];
        const N = R.pick(nameSets);
        const coords = [
          [140, 25], [140, 75], [90, 75], [90, 120], [60, 120],
          [60, 170], [240, 170], [240, 75], [190, 75], [190, 25]
        ];
        const pts = [
          { x: 140, y: 25, label: N[0], dx: -8, dy: -8 },
          { x: 140, y: 75, label: N[1], dx: -6, dy: 14 },
          { x: 90, y: 75, label: N[2], dx: -12, dy: 0 },
          { x: 90, y: 120, label: N[3], dx: 6, dy: 14 },
          { x: 60, y: 120, label: N[4], dx: -12, dy: 0 },
          { x: 60, y: 170, label: N[5], dx: -12, dy: 6 },
          { x: 240, y: 170, label: N[6], dx: 12, dy: 6 },
          { x: 240, y: 75, label: N[7], dx: 12, dy: 0 },
          { x: 190, y: 75, label: N[8], dx: 6, dy: 14 },
          { x: 190, y: 25, label: N[9], dx: 8, dy: -8 }
        ];
        const rightAngles = [
          { v: [140, 25], p: [140, 75], q: [190, 25] },
          { v: [140, 75], p: [140, 25], q: [90, 75] },
          { v: [90, 75], p: [140, 75], q: [90, 120] },
          { v: [90, 120], p: [90, 75], q: [60, 120] },
          { v: [60, 170], p: [60, 120], q: [240, 170] },
          { v: [240, 170], p: [60, 170], q: [240, 75] },
          { v: [190, 75], p: [190, 25], q: [240, 75] }
        ];
        const horzSides = [`변 ${N[0]}${N[9]}`, `변 ${N[2]}${N[1]}`, `변 ${N[4]}${N[3]}`, `변 ${N[5]}${N[6]}`, `변 ${N[8]}${N[7]}`];
        const vertSides = [`변 ${N[0]}${N[1]}`, `변 ${N[2]}${N[3]}`, `변 ${N[4]}${N[5]}`, `변 ${N[7]}${N[6]}`, `변 ${N[9]}${N[8]}`];
        const askHorz = R.int(0, 1) === 1;
        const pool = askHorz ? horzSides : vertSides;
        const other = askHorz ? vertSides : horzSides;
        const target = pool[0];
        const pickedAns = R.sample(pool.slice(1), 2);
        const pickedWrongs = R.sample(other, 3);
        const correctStr = `${pickedAns[0]}, ${pickedAns[1]}`;
        const cand = [...pickedAns, ...pickedWrongs];
        const wrongs = [];
        for (let i = 0; i < cand.length; i++) {
          for (let j = i + 1; j < cand.length; j++) {
            const s = `${cand[i]}, ${cand[j]}`;
            if (s !== correctStr && s !== `${pickedAns[1]}, ${pickedAns[0]}`) wrongs.push(s);
          }
        }
        const { choices, answer } = H.choices(R, correctStr, wrongs);
        return {
          question: `${target}${H.josa(target, '과와')} 평행한 변만 모아 짝 지은 것을 고르세요.`,
          figure: { tool: 'drawQuadGeoE137H', input: { w: 320, h: 195, polys: [{ pts: coords }], pts, rightAngles } },
          choices,
          answer,
          solution: `서로 만나지 않는 두 선분을 찾으면 ${target}${H.josa(target, '과와')} 평행한 변은 ${correctStr}이다.`
        };
      }
    }
  });

  // 묶음 3: 문항 5, 6 (3단계) - 글자/알파벳에서 수직·평행 찾기
  T.push({
    id: 'w41903',
    name: '글자에서 수직인 선분과 평행선이 있는 것 찾기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        // 문항 5형: 상자 안의 글자 중 평행선이 있는 글자 개수
        const withPara = ['E', 'F', 'H', 'I', 'M', 'N', 'W', 'Z', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅍ'];
        const noPara = ['A', 'C', 'K', 'L', 'T', 'V', 'X', 'Y', 'ㄱ', 'ㄴ', 'ㅅ'];
        const useKor = R.int(0, 1) === 1;
        const pPool = useKor ? ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅍ'] : ['E', 'F', 'H', 'M', 'N', 'Z'];
        const npPool = useKor ? ['ㄱ', 'ㄴ', 'ㅅ'] : ['A', 'C', 'L', 'T', 'V', 'X'];
        const ans = R.int(2, 4);
        const total = 5;
        const chosenP = R.sample(pPool, ans);
        const chosenNP = R.sample(npPool, total - ans);
        const list = R.shuffle([...chosenP, ...chosenNP]);
        const wordKind = useKor ? '한글 자음' : '알파벳';
        return {
          question: `평행선이 있는 ${wordKind}은 모두 몇 개인지 구하세요.`,
          figure: { tool: 'drawQuadBoxE138H', input: { lines: [list.join('    ')], align: 'center' } },
          answer: ans,
          solution: `평행선이 있는 ${wordKind}은 ${chosenP.join(', ')}이고 모두 $${ans}$개이다.`
        };
      } else {
        // 문항 6형: 5지선다 중 수직과 평행 조건에 맞지 않는 글자 찾기
        const bothPool = ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅌ', 'ㅍ', 'E', 'F', 'H'];
        const onlyPerpPool = ['ㄱ', 'ㄴ', 'T'];
        const noPerpPool = ['ㅅ', 'ㅇ'];
        const qType = R.int(0, 1);
        if (qType === 0) {
          // 서로 수직인 선분도 있고 평행한 선분도 있는 글자가 아닌 것
          const four = R.sample(bothPool, 4);
          const one = R.pick([...onlyPerpPool, ...noPerpPool]);
          const correctIdx = R.int(0, 4);
          const items = four.slice();
          items.splice(correctIdx, 0, one);
          return {
            question: '서로 수직인 선분도 있고 평행한 선분도 있는 글자가 아닌 것은 어느 것인지 고르세요.',
            figure: { tool: 'drawChoicesGridE136H', input: { mode: 'letters', items, boxed: false } },
            choices: ['①', '②', '③', '④', '⑤'],
            answer: correctIdx + 1,
            solution: `${['①', '②', '③', '④', '⑤'][correctIdx]} '${one}'에는 평행한 선분이 없다.`
          };
        } else {
          // 서로 수직인 선분과 평행한 선분이 모두 있는 글자 고르기
          const four = R.shuffle([...onlyPerpPool, R.pick(noPerpPool)]);
          const one = R.pick(bothPool);
          const correctIdx = R.int(0, 4);
          const items = four.slice();
          items.splice(correctIdx, 0, one);
          return {
            question: '서로 수직인 선분도 있고 평행한 선분도 있는 글자는 어느 것인지 고르세요.',
            figure: { tool: 'drawChoicesGridE136H', input: { mode: 'letters', items, boxed: false } },
            choices: ['①', '②', '③', '④', '⑤'],
            answer: correctIdx + 1,
            solution: `서로 수직인 선분과 평행한 선분이 모두 있는 글자는 ${['①', '②', '③', '④', '⑤'][correctIdx]} '${one}'이다.`
          };
        }
      }
    }
  });

  // 묶음 4: 문항 7 (3단계) - 평행선 사이의 거리를 나타내는 선분 고르기 (한 점에서 그은 5개 선분)
  T.push({
    id: 'w41904',
    name: '평행선 사이의 거리를 나타내는 선분 찾기',
    pages: [7],
    level: 3,
    gen(R) {
      const lineNames = R.pick([['가', '나'], ['ㄱ', 'ㄴ'], ['다', '라'], ['마', '바'], ['ㄷ', 'ㄹ'], ['라', '마'], ['사', '아']]);
      const perpIdx = R.int(1, 3); // ①~⑤ 중 수직인 번호 (index 1~3 -> ②, ③, ④)
      const xs = [85, 120, 155, 200, 255];
      const baseX = xs[perpIdx];
      const lines = [
        { p1: [50, 45], p2: [295, 45] },
        { p1: [50, 135], p2: [295, 135] }
      ];
      const circ = ['①', '②', '③', '④', '⑤'];
      const pts = [
        { x: 35, y: 45, label: lineNames[0] },
        { x: 35, y: 135, label: lineNames[1] }
      ];
      for (let i = 0; i < 5; i++) {
        lines.push({ p1: [xs[i], 45], p2: [baseX, 135] });
        pts.push({ x: xs[i], y: 30, label: circ[i] });
      }
      const ans = perpIdx + 1;
      return {
        question: `직선 ${lineNames[0]}${H.josa(lineNames[0], '과와')} 직선 ${lineNames[1]}${H.josa(lineNames[1], '은는')} 서로 평행합니다. 평행선 사이의 거리를 나타내는 선분은 어느 것인지 고르세요.`,
        figure: { tool: 'drawLineGeoE136H', input: { lines, pts } },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `평행선 사이의 거리는 두 직선에 수직인 선분의 길이이므로 가장 짧은 선분인 ${circ[perpIdx]}이다.`
      };
    }
  });

  // 묶음 5: 문항 8 (4단계) - 평행선 사이의 거리를 나타내는 선분 모두 찾기
  T.push({
    id: 'w41905',
    name: '평행선 사이의 거리를 나타내는 선분 모두 고르기',
    pages: [8],
    level: 4,
    gen(R) {
      const lineNames = R.pick([['가', '나'], ['다', '라'], ['마', '바']]);
      const segLabels = R.pick([
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
        ['㉠', '㉡', '㉢', '㉣', '㉤']
      ]);
      const pairPool = [[0, 2], [0, 3], [0, 4], [1, 3], [1, 4], [2, 4]];
      const correctPair = R.pick(pairPool);
      const topXs = [85, 130, 175, 220, 265];
      const tilts = [-25, 22, -22, 25, -20];
      const lines = [
        { p1: [45, 45], p2: [300, 45] },
        { p1: [45, 135], p2: [300, 135] }
      ];
      const rightAngles = [];
      const pts = [
        { x: 30, y: 45, label: lineNames[0] },
        { x: 30, y: 135, label: lineNames[1] }
      ];
      for (let i = 0; i < 5; i++) {
        const isPerp = correctPair.includes(i);
        const x1 = topXs[i];
        const x2 = isPerp ? x1 : x1 + tilts[i];
        lines.push({ p1: [x1, 45], p2: [x2, 135] });
        pts.push({ x: x1, y: 30, label: segLabels[i] });
        if (isPerp) {
          if (i === correctPair[0]) {
            rightAngles.push({ v: [x2, 135], p: [x1, 45], q: [x2 + 20, 135] });
          } else {
            rightAngles.push({ v: [x1, 45], p: [x2, 135], q: [x1 + 20, 45] });
          }
        }
      }
      const correctStr = `${segLabels[correctPair[0]]}, ${segLabels[correctPair[1]]}`;
      const allPairs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = `${segLabels[i]}, ${segLabels[j]}`;
          if (s !== correctStr) allPairs.push(s);
        }
      }
      const { choices, answer } = H.choices(R, correctStr, allPairs);
      return {
        question: `직선 ${lineNames[0]}${H.josa(lineNames[0], '과와')} 직선 ${lineNames[1]}${H.josa(lineNames[1], '은는')} 서로 평행합니다. 평행선 사이의 거리를 나타내는 선분을 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: { tool: 'drawLineGeoE136H', input: { lines, rightAngles, pts } },
        choices,
        answer,
        solution: `평행한 두 직선 사이에 수직으로 그은 선분을 찾으면 ${correctStr}이다.`
      };
    }
  });

  // 묶음 6: 문항 9, 10 (3단계) - 다각형에서 평행선 사이의 거리를 재야 하는 변 고르기
  T.push({
    id: 'w41906',
    name: '다각형에서 평행선 사이의 거리를 나타내는 변 찾기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const shapeKind = R.int(0, 1); // 0: 오각형(문항9), 1: 직각사다리꼴(문항10)
      if (shapeKind === 0) {
        const nameSets = [
          ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
          ['가', '나', '다', '라', '마'],
          ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
          ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ'],
          ['ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ']
        ];
        const N = R.pick(nameSets);
        const orient = R.int(0, 1); // 0: 지붕 위(밑변이 거리), 1: 지붕 오른쪽(왼쪽 변이 거리)
        let coords, pts, rightAngles, correctSide, wrongSides;
        if (orient === 0) {
          coords = [[170, 30], [100, 85], [100, 155], [240, 155], [240, 85]];
          pts = [
            { x: 170, y: 30, label: N[0], dx: 0, dy: -12 },
            { x: 100, y: 85, label: N[1], dx: -14, dy: 0 },
            { x: 100, y: 155, label: N[2], dx: -14, dy: 10 },
            { x: 240, y: 155, label: N[3], dx: 14, dy: 10 },
            { x: 240, y: 85, label: N[4], dx: 14, dy: 0 }
          ];
          rightAngles = [
            { v: [100, 155], p: [100, 85], q: [240, 155] },
            { v: [240, 155], p: [240, 85], q: [100, 155] }
          ];
          correctSide = `변 ${N[2]}${N[3]}`;
          wrongSides = [`변 ${N[0]}${N[1]}`, `변 ${N[1]}${N[2]}`, `변 ${N[4]}${N[3]}`, `변 ${N[0]}${N[4]}`];
        } else {
          coords = [[90, 35], [90, 155], [200, 155], [260, 95], [200, 35]];
          pts = [
            { x: 90, y: 35, label: N[0], dx: -12, dy: -10 },
            { x: 90, y: 155, label: N[1], dx: -12, dy: 10 },
            { x: 200, y: 155, label: N[2], dx: 6, dy: 14 },
            { x: 260, y: 95, label: N[3], dx: 14, dy: 0 },
            { x: 200, y: 35, label: N[4], dx: 6, dy: -12 }
          ];
          rightAngles = [
            { v: [90, 35], p: [90, 155], q: [200, 35] },
            { v: [90, 155], p: [90, 35], q: [200, 155] }
          ];
          correctSide = `변 ${N[0]}${N[1]}`;
          wrongSides = [`변 ${N[1]}${N[2]}`, `변 ${N[2]}${N[3]}`, `변 ${N[3]}${N[4]}`, `변 ${N[0]}${N[4]}`];
        }
        const { choices, answer } = H.choices(R, correctSide, wrongSides);
        return {
          question: '도형에서 평행선 사이의 거리를 알려면 어느 변의 길이를 재어야 하는지 고르세요.',
          figure: { tool: 'drawQuadGeoE137H', input: { w: 340, h: 185, polys: [{ pts: coords }], pts, rightAngles } },
          choices,
          answer,
          solution: `평행한 두 변 사이에 수직으로 연결된 변은 ${correctSide}이므로 ${correctSide}의 길이를 재어야 한다.`
        };
      } else {
        const nameSets = [
          ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
          ['가', '나', '다', '라'],
          ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
          ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
          ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ']
        ];
        const N = R.pick(nameSets);
        const orient = R.int(0, 1); // 0: 왼쪽 수직, 1: 오른쪽 수직
        let coords, pts, rightAngles, correctSide, wrongSides;
        if (orient === 0) {
          coords = [[100, 35], [100, 155], [245, 155], [205, 35]];
          pts = [
            { x: 100, y: 35, label: N[0], dx: -12, dy: -10 },
            { x: 100, y: 155, label: N[1], dx: -12, dy: 10 },
            { x: 245, y: 155, label: N[2], dx: 12, dy: 10 },
            { x: 205, y: 35, label: N[3], dx: 12, dy: -10 }
          ];
          rightAngles = [
            { v: [100, 35], p: [100, 155], q: [205, 35] },
            { v: [100, 155], p: [100, 35], q: [245, 155] }
          ];
          correctSide = `변 ${N[0]}${N[1]}`;
          wrongSides = [`변 ${N[1]}${N[2]}`, `변 ${N[2]}${N[3]}`, `변 ${N[0]}${N[3]}`, `변 ${N[0]}${N[2]}`];
        } else {
          coords = [[130, 35], [90, 155], [240, 155], [240, 35]];
          pts = [
            { x: 130, y: 35, label: N[0], dx: -12, dy: -10 },
            { x: 90, y: 155, label: N[1], dx: -12, dy: 10 },
            { x: 240, y: 155, label: N[2], dx: 12, dy: 10 },
            { x: 240, y: 35, label: N[3], dx: 12, dy: -10 }
          ];
          rightAngles = [
            { v: [240, 155], p: [90, 155], q: [240, 35] },
            { v: [240, 35], p: [240, 155], q: [130, 35] }
          ];
          correctSide = `변 ${N[3]}${N[2]}`;
          wrongSides = [`변 ${N[0]}${N[1]}`, `변 ${N[1]}${N[2]}`, `변 ${N[0]}${N[3]}`, `변 ${N[1]}${N[3]}`];
        }
        const { choices, answer } = H.choices(R, correctSide, wrongSides);
        return {
          question: '도형에서 평행한 두 변 사이의 거리를 재려면 어느 변의 길이를 재어야 하는지 고르세요.',
          figure: { tool: 'drawQuadGeoE137H', input: { w: 340, h: 185, polys: [{ pts: coords }], pts, rightAngles } },
          choices,
          answer,
          solution: `평행한 두 변에 모두 수직인 변은 ${correctSide}이므로 ${correctSide}의 길이를 재어야 한다.`
        };
      }
    }
  });

  // 묶음 7: 문항 11, 12 (3단계) - 사다리꼴에서 평행선 사이의 거리 구하기 (수치)
  T.push({
    id: 'w41907',
    name: '도형에서 평행선 사이의 거리 구하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const style = R.int(0, 1); // 0: 세로 평행선+대각선(문항11), 1: 가로 평행선(문항12)
      const N = R.pick([['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'], ['가', '나', '다', '라']]);
      if (style === 0) {
        // 피타고라스 쌍 또는 자연스러운 사다리꼴 치수
        const sets = [
          { h: 16, left: 12, right: 8, top: 17, diag: 20 },
          { h: 12, left: 9, right: 5, top: 13, diag: 15 },
          { h: 8, left: 6, right: 3, top: 9, diag: 10 },
          { h: 15, left: 8, right: 5, top: 16, diag: 17 },
          { h: 20, left: 15, right: 9, top: 21, diag: 25 },
          { h: 24, left: 10, right: 6, top: 25, diag: 26 },
          { h: 14, left: 10, right: 6, top: 15, diag: 18 },
          { h: 18, left: 12, right: 7, top: 19, diag: 22 },
          { h: 10, left: 8, right: 4, top: 11, diag: 13 },
          { h: 22, left: 14, right: 9, top: 23, diag: 26 }
        ];
        const s = R.pick(sets);
        const coords = [[95, 35], [95, 145], [245, 145], [245, 75]];
        const pts = [
          { x: 95, y: 35, label: N[0], dx: -12, dy: -8 },
          { x: 95, y: 145, label: N[1], dx: -12, dy: 10 },
          { x: 245, y: 145, label: N[2], dx: 12, dy: 10 },
          { x: 245, y: 75, label: N[3], dx: 12, dy: -8 }
        ];
        const rightAngles = [
          { v: [95, 145], p: [95, 35], q: [245, 145] },
          { v: [245, 145], p: [95, 145], q: [245, 75] }
        ];
        const dims = [
          { a: [95, 35], b: [95, 145], label: `${s.left} cm`, bulge: -24 },
          { a: [95, 145], b: [245, 145], label: `${s.h} cm`, bulge: 22 },
          { a: [245, 75], b: [245, 145], label: `${s.right} cm`, bulge: 24 },
        ];
        const lines = [{ a: [95, 35], b: [245, 145] }];
        const texts = [{ x: 150, y: 105, text: `${s.diag} cm`, size: 15 }];
        return {
          question: '도형에서 평행선 사이의 거리는 몇 $\\text{cm}$인지 구하세요.',
          figure: { tool: 'drawQuadGeoE137H', input: { w: 340, h: 190, polys: [{ pts: coords }], lines, pts, rightAngles, dims, texts } },
          answer: s.h,
          solution: `변 ${N[0]}${N[1]}${H.josa(N[1], '과와')} 변 ${N[3]}${N[2]}${H.josa(N[2], '이가')} 서로 평행하고 변 ${N[1]}${N[2]}${H.josa(N[2], '이가')} 두 변에 수직이므로 평행선 사이의 거리는 $${s.h}\\text{ cm}$이다.`
        };
      } else {
        const sets = [
          { h: 6, top: 4, bot: 12, slant: 10 },
          { h: 8, top: 5, bot: 11, slant: 10 },
          { h: 12, top: 7, bot: 12, slant: 13 },
          { h: 9, top: 6, bot: 18, slant: 15 },
          { h: 15, top: 8, bot: 16, slant: 17 },
          { h: 5, top: 7, bot: 19, slant: 13 },
          { h: 7, top: 5, bot: 14, slant: 11 },
          { h: 10, top: 6, bot: 15, slant: 13 },
          { h: 11, top: 8, bot: 17, slant: 14 },
          { h: 14, top: 9, bot: 19, slant: 17 }
        ];
        const s = R.pick(sets);
        const coords = [[90, 45], [90, 145], [260, 145], [165, 45]];
        const pts = [
          { x: 90, y: 45, label: N[0], dx: -12, dy: -8 },
          { x: 90, y: 145, label: N[1], dx: -12, dy: 10 },
          { x: 260, y: 145, label: N[2], dx: 12, dy: 10 },
          { x: 165, y: 45, label: N[3], dx: 10, dy: -8 }
        ];
        const rightAngles = [
          { v: [90, 45], p: [90, 145], q: [165, 45] },
          { v: [90, 145], p: [90, 45], q: [260, 145] }
        ];
        const dims = [
          { a: [90, 45], b: [90, 145], label: `${s.h} cm`, bulge: -24 },
          { a: [90, 45], b: [165, 45], label: `${s.top} cm`, bulge: -20 },
          { a: [90, 145], b: [260, 145], label: `${s.bot} cm`, bulge: 22 },
        ];
        return {
          question: '도형에서 평행선 사이의 거리는 몇 $\\text{cm}$인지 구하세요.',
          figure: { tool: 'drawQuadGeoE137H', input: { w: 340, h: 190, polys: [{ pts: coords }], pts, rightAngles, dims } },
          answer: s.h,
          solution: `변 ${N[0]}${N[3]}${H.josa(N[3], '과와')} 변 ${N[1]}${N[2]}${H.josa(N[2], '이가')} 서로 평행하고 변 ${N[0]}${N[1]}${H.josa(N[1], '이가')} 두 변에 수직이므로 평행선 사이의 거리는 $${s.h}\\text{ cm}$이다.`
        };
      }
    }
  });

  // 묶음 8: 문항 13 (3단계) - 평행선 사이의 거리를 잘못 잰 이유
  T.push({
    id: 'w41908',
    name: '평행선 사이의 거리를 잘못 잰 이유 알기',
    pages: [13],
    level: 3,
    gen(R) {
      const len = R.int(2, 13);
      const tilt = R.pick([0, 1]);
      const lines = tilt === 0
        ? [
            { p1: [70, 130], p2: [140, 30] },
            { p1: [180, 130], p2: [250, 30] },
            { p1: [95, 94], p2: [225, 66] }
          ]
        : [
            { p1: [60, 45], p2: [260, 45] },
            { p1: [60, 125], p2: [260, 125] },
            { p1: [115, 45], p2: [195, 125] }
          ];
      const pts = [{ x: 190, y: 68, label: `${len} cm` }];
      const correct = '수직';
      const wrongs = ['평행', '예각', '둔각', '대각선'];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '평행선 사이의 거리를 잘못 잰 것입니다. 그 이유를 설명한 글에서 ㉠에 알맞은 말을 고르세요.\n[이유] 평행선 사이의 거리는 평행선에 ( ㉠ )인 선분의 길이를 재어야 합니다.',
        figure: { tool: 'drawLineGeoE136H', input: { lines, pts } },
        choices,
        answer,
        solution: '평행선 사이의 거리는 한 직선에서 다른 직선에 수직으로 그은 선분의 길이를 재어야 한다.'
      };
    }
  });

  // 묶음 9: 문항 14, 15 (4단계) - 모눈 위 도형에서 사다리꼴 찾기
  T.push({
    id: 'w41909',
    name: '여러 가지 사각형 중에서 사다리꼴 찾기',
    pages: [14, 15],
    level: 4,
    gen(R) {
      const labels = ['가', '나', '다', '라', '마'];
      // 사다리꼴 후보(평행한 변이 적어도 한 쌍 있는 사각형)
      const trapPool = [
        [[1, 0], [3, 0], [4, 3], [0, 3]], // 등변사다리꼴
        [[0, 0], [3, 0], [4, 3], [0, 3]], // 직각사다리꼴
        [[0, 0], [4, 0], [4, 3], [0, 3]], // 직사각형
        [[1, 0], [4, 0], [3, 3], [0, 3]], // 평행사변형
        [[2, 0], [4, 2], [2, 4], [0, 2]], // 마름모
        [[0, 0], [2, 1], [2, 4], [0, 4]]  // 세로 평행 사다리꼴
      ];
      // 사다리꼴이 아닌 일반 사각형 후보
      const nonTrapPool = [
        [[2, 0], [4, 1], [2, 4], [0, 1]],
        [[0, 0], [4, 1], [3, 4], [0, 2]],
        [[0, 1], [3, 0], [4, 4], [1, 3]],
        [[0, 0], [4, 1], [1, 4], [0, 2]]
      ];
      const askNot = R.int(0, 1) === 1;
      const offsets = [
        [1, 1], [7, 1], [13, 1],
        [3, 6], [10, 6]
      ];
      const choiceLabels = labels.map((label, i) => `${i + 1}번 도형 (${label})`);
      const shapes = [];
      let correctLabel = '';
      if (askNot) {
        const fourTraps = R.sample(trapPool, 4);
        const oneNon = R.pick(nonTrapPool);
        const idx = R.int(0, 4);
        correctLabel = labels[idx];
        let tIdx = 0;
        for (let i = 0; i < 5; i++) {
          const base = i === idx ? oneNon : fourTraps[tIdx++];
          const [ox, oy] = offsets[i];
          shapes.push({
            label: labels[i],
            pts: base.map(([x, y]) => [x + ox, y + oy])
          });
        }
        const { choices, answer } = H.choices(R, choiceLabels[idx], choiceLabels.filter((_, i) => i !== idx));
        return {
          question: '도형을 보고 사다리꼴이 아닌 것을 고르세요.',
          figure: { tool: 'drawQuadChoicesE137H', input: { mode: 'gridShapes', cols: 18, rows: 11, cell: 16, shapes } },
          choices,
          answer,
          solution: `평행한 변이 한 쌍이라도 있는 사각형이 사다리꼴이므로 평행한 변이 없는 ${correctLabel}는 사다리꼴이 아니다.`
        };
      } else {
        const oneTrap = R.pick(trapPool);
        const fourNon = R.sample(nonTrapPool, 4);
        const idx = R.int(0, 4);
        correctLabel = labels[idx];
        let nIdx = 0;
        for (let i = 0; i < 5; i++) {
          const base = i === idx ? oneTrap : fourNon[nIdx++];
          const [ox, oy] = offsets[i];
          shapes.push({
            label: labels[i],
            pts: base.map(([x, y]) => [x + ox, y + oy])
          });
        }
        const { choices, answer } = H.choices(R, choiceLabels[idx], choiceLabels.filter((_, i) => i !== idx));
        return {
          question: '도형을 보고 사다리꼴인 도형의 이름을 고르세요.',
          figure: { tool: 'drawQuadChoicesE137H', input: { mode: 'gridShapes', cols: 18, rows: 11, cell: 16, shapes } },
          choices,
          answer,
          solution: `평행한 변이 한 쌍이라도 있는 사각형은 ${correctLabel}이다.`
        };
      }
    }
  });

  // 묶음 10: 문항 16, 17 (4단계) - 모눈종이에 사다리꼴을 완성할 나머지 한 꼭짓점 찾기
  T.push({
    id: 'w41910',
    name: '모눈종이에서 사다리꼴의 나머지 한 꼭짓점 찾기',
    pages: [16, 17],
    level: 4,
    gen(R) {
      const useCirc = R.int(0, 1) === 1;
      const dotNames = useCirc ? ['①', '②', '③', '④', '⑤'] : ['가', '나', '다', '라', '마'];
      // 세 꼭짓점 P1, P2(꺾인 점), P3을 주고 P4 후보 5개 중 하나만 P1P2 또는 P2P3과 평행한 변을 만들게 설정
      const cases = [
        {
          segs: [[[2, 1], [2, 5]], [[2, 5], [7, 4]]],
          correctDot: [6, 1], // (2,1)-(6,1) 가로선 -> 맞은편 (2,5)-(7,4) 평행 아님; (6,1)-(7,4) 기울기(1,3) 아님. 잠깐: (2,1)-(2,5)는 세로선! 세로선과 평행하려면 P3(7,4)에서 세로로 올라간 (7,1) 또는 (7,2)!
          pool: [[5, 1], [6, 1], [7, 2], [8, 2], [9, 3]],
          ansIdx: 2
        },
        {
          segs: [[[2, 2], [2, 5]], [[2, 5], [8, 4]]],
          pool: [[5, 1], [6, 2], [7, 2], [8, 1], [9, 3]],
          ansIdx: 3
        },
        {
          segs: [[[2, 1], [2, 4]], [[2, 4], [7, 5]]],
          pool: [[4, 1], [5, 2], [6, 2], [7, 2], [8, 3]],
          ansIdx: 3
        },
        {
          segs: [[[2, 4], [7, 4]], [[2, 4], [3, 1]]],
          pool: [[5, 2], [6, 1], [7, 2], [8, 2], [8, 3]],
          ansIdx: 1
        },
        {
          segs: [[[1, 4], [7, 4]], [[1, 4], [3, 2]]],
          pool: [[5, 1], [6, 2], [7, 1], [8, 3], [9, 1]],
          ansIdx: 1
        },
        {
          segs: [[[2, 5], [8, 5]], [[2, 5], [4, 2]]],
          pool: [[5, 1], [6, 1], [7, 2], [8, 3], [9, 3]],
          ansIdx: 2
        }
      ];
      const c = R.pick(cases);
      const dots = c.pool.map(([x, y], i) => ({ x, y, label: dotNames[i] }));
      const correctStr = dotNames[c.ansIdx];
      return {
        question: '모눈종이에 사다리꼴을 그리려고 합니다. 나머지 한 꼭짓점으로 알맞은 점을 고르세요.',
        figure: { tool: 'drawQuadGridE139H', input: { mode: 'grid', cols: 10, rows: 6, segs: c.segs, dots } },
        choices: dotNames,
        answer: c.ansIdx + 1,
        solution: `사다리꼴은 평행한 변이 한 쌍이라도 있는 사각형이므로 평행한 변이 생기도록 점 ${correctStr}에 나머지 한 꼭짓점을 찍어야 한다.`
      };
    }
  });

  // 묶음 11: 문항 18 (4단계) - 직사각형 모양의 종이띠를 잘라 만든 사다리꼴 개수
  T.push({
    id: 'w41911',
    name: '종이띠를 잘랐을 때 만들어지는 사다리꼴의 개수',
    pages: [18],
    level: 4,
    gen(R) {
      // 종이띠의 위변과 아래변이 평행하므로 몇 조각으로 자르든(일부 삼각형 조각을 섞거나 전부 사각형으로 자르거나) 사다리꼴 개수를 셀 수 있음
      const variant = R.int(0, 2);
      if (variant === 0) {
        // 모두 사각형 조각 (5개 또는 6개)
        const nPieces = R.pick([5, 6]);
        let cuts, labels;
        if (nPieces === 6) {
          cuts = [[55, 0, 55, 76], [85, 76, 120, 0], [150, 76, 185, 0], [210, 0, 245, 76], [275, 0, 275, 76]];
          labels = [
            { x: 28, y: 40, text: '가' }, { x: 75, y: 40, text: '나' },
            { x: 135, y: 40, text: '다' }, { x: 195, y: 40, text: '라' },
            { x: 252, y: 40, text: '마' }, { x: 305, y: 40, text: '바' }
          ];
        } else {
          cuts = [[65, 0, 65, 76], [115, 76, 145, 0], [200, 0, 225, 76], [275, 0, 275, 76]];
          labels = [
            { x: 32, y: 40, text: '가' }, { x: 95, y: 40, text: '나' },
            { x: 170, y: 40, text: '다' }, { x: 245, y: 40, text: '라' },
            { x: 305, y: 40, text: '마' }
          ];
        }
        return {
          question: '직사각형 모양의 종이띠를 선을 따라 잘랐습니다. 잘라 낸 조각 중에서 사다리꼴은 모두 몇 개인지 구하세요.',
          figure: { tool: 'drawQuadSpecialE139H', input: { mode: 'stripCut', w: 340, cuts, labels } },
          answer: nPieces,
          solution: `직사각형 모양의 종이띠는 위변과 아래변이 서로 평행하므로 잘라 낸 사각형 $${nPieces}$개는 모두 평행한 변이 한 쌍 이상 있는 사다리꼴이다.`
        };
      } else if (variant === 1) {
        // 삼각형 조각이 1개 또는 2개 섞인 5조각
        const cuts = [[90, 0, 90, 76], [155, 0, 90, 76], [215, 76, 255, 0], [285, 0, 285, 76]];
        const labels = [
          { x: 45, y: 40, text: '가' }, { x: 112, y: 28, text: '나' },
          { x: 175, y: 44, text: '다' }, { x: 258, y: 44, text: '라' },
          { x: 310, y: 40, text: '마' }
        ];
        return {
          question: '직사각형 모양의 종이띠를 선을 따라 잘랐습니다. 잘라 낸 도형 중에서 사다리꼴은 모두 몇 개인지 구하세요.',
          figure: { tool: 'drawQuadSpecialE139H', input: { mode: 'stripCut', w: 340, cuts, labels } },
          answer: 4,
          solution: '나 조각은 삼각형이고, 가, 다, 라, 마 조각은 평행한 변이 있는 사각형이므로 사다리꼴은 모두 $4$개이다.'
        };
      } else {
        // 삼각형 조각 2개가 섞인 6조각 -> 사다리꼴 4개
        const cuts = [[65, 0, 65, 76], [120, 0, 65, 76], [185, 76, 215, 0], [270, 0, 215, 76], [290, 0, 290, 76]];
        const labels = [
          { x: 32, y: 40, text: '가' }, { x: 84, y: 28, text: '나' },
          { x: 145, y: 44, text: '다' }, { x: 225, y: 28, text: '라' },
          { x: 262, y: 50, text: '마' }, { x: 312, y: 40, text: '바' }
        ];
        return {
          question: '직사각형 모양의 종이띠를 선을 따라 잘랐습니다. 잘라 낸 도형 중에서 사다리꼴은 모두 몇 개인지 구하세요.',
          figure: { tool: 'drawQuadSpecialE139H', input: { mode: 'stripCut', w: 340, cuts, labels } },
          answer: 4,
          solution: '나와 라 조각은 삼각형이고, 가, 다, 마, 바 조각은 평행한 변이 있는 사각형이므로 사다리꼴은 모두 $4$개이다.'
        };
      }
    }
  });

  // 묶음 12: 문항 19, 20 (2단계) - 도형이 사다리꼴인 이유
  T.push({
    id: 'w41912',
    name: '도형이 사다리꼴인 이유 알기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const shapes = [
        [[2, 1], [6, 1], [6, 4], [2, 4]], // 정사각형/직사각형
        [[2, 1], [7, 1], [7, 4], [2, 4]], // 직사각형
        [[3, 1], [7, 1], [6, 4], [2, 4]], // 평행사변형
        [[3, 1], [6, 1], [7, 4], [2, 4]], // 사다리꼴
        [[2, 1], [5, 1], [7, 4], [2, 4]]  // 직각사다리꼴
      ];
      const poly = R.pick(shapes);
      const correct = '㉠ 사다리꼴입니다. / ㉡ 평행';
      const wrongs = [
        '㉠ 사다리꼴입니다. / ㉡ 수직',
        '㉠ 사다리꼴이 아닙니다. / ㉡ 평행',
        '㉠ 사다리꼴이 아닙니다. / ㉡ 수직',
        '㉠ 사다리꼴입니다. / ㉡ 직각'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 도형이 사다리꼴인지 판단하고 그렇게 생각한 이유를 완성하려고 합니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n• 판정: ( ㉠ )\n• 이유: ( ㉡ )한 변이 있기 때문입니다.',
        figure: { tool: 'drawQuadGridE139H', input: { mode: 'grid', cols: 9, rows: 5, polys: [poly] } },
        choices,
        answer,
        solution: '평행한 변이 한 쌍이라도 있는 사각형은 사다리꼴이므로 이 도형은 평행한 변이 있어서 사다리꼴이다.'
      };
    }
  });

  // 묶음 13: 문항 21 (4단계) - 여러 가지 사각형 중에서 평행사변형 찾기
  T.push({
    id: 'w41913',
    name: '여러 가지 사각형 중에서 평행사변형 찾기',
    pages: [21],
    level: 4,
    gen(R) {
      const labels = ['가', '나', '다', '라', '마'];
      // 평행사변형 후보 (마주 보는 두 쌍의 변이 평행)
      const paraPool = [
        [[1, 0], [4, 0], [3, 3], [0, 3]], // 일반 평행사변형
        [[0, 0], [4, 0], [4, 3], [0, 3]], // 직사각형
        [[2, 0], [4, 2], [2, 4], [0, 2]], // 마름모
        [[0, 1], [3, 0], [4, 3], [1, 4]], // 기울어진 정사각형
        [[0, 0], [3, 0], [4, 3], [1, 3]]  // 오른쪽 기울어진 평행사변형
      ];
      // 평행사변형이 아닌 사각형 후보 (사다리꼴 또는 일반 사각형)
      const nonParaPool = [
        [[1, 0], [3, 0], [4, 3], [0, 3]], // 등변사다리꼴
        [[0, 0], [3, 0], [4, 3], [0, 3]], // 직각사다리꼴
        [[0, 0], [4, 1], [3, 4], [1, 3]], // 일반 사각형
        [[1, 0], [4, 0], [4, 3], [0, 3]]  // 사다리꼴
      ];
      const askNot = R.int(0, 1) === 1;
      const offsets = [
        [1, 1], [7, 1], [13, 1],
        [3, 6], [10, 6]
      ];
      const shapes = [];
      if (askNot) {
        const fourPara = R.sample(paraPool, 4);
        const oneNon = R.pick(nonParaPool);
        const idx = R.int(0, 4);
        const correctLabel = labels[idx];
        let pIdx = 0;
        for (let i = 0; i < 5; i++) {
          const base = i === idx ? oneNon : fourPara[pIdx++];
          const [ox, oy] = offsets[i];
          shapes.push({
            label: labels[i],
            pts: base.map(([x, y]) => [x + ox, y + oy])
          });
        }
        const { choices, answer } = H.choices(R, correctLabel, labels.filter(l => l !== correctLabel));
        return {
          question: '도형을 보고 평행사변형이 아닌 것을 고르세요.',
          figure: { tool: 'drawQuadChoicesE137H', input: { mode: 'gridShapes', cols: 18, rows: 11, cell: 16, shapes } },
          choices,
          answer,
          solution: `마주 보는 두 쌍의 변이 서로 평행한 사각형이 평행사변형이므로 평행사변형이 아닌 것은 ${correctLabel}이다.`
        };
      } else {
        const onePara = R.pick(paraPool);
        const fourNon = R.sample(nonParaPool, 4);
        const idx = R.int(0, 4);
        const correctLabel = labels[idx];
        let nIdx = 0;
        for (let i = 0; i < 5; i++) {
          const base = i === idx ? onePara : fourNon[nIdx++];
          const [ox, oy] = offsets[i];
          shapes.push({
            label: labels[i],
            pts: base.map(([x, y]) => [x + ox, y + oy])
          });
        }
        const { choices, answer } = H.choices(R, correctLabel, labels.filter(l => l !== correctLabel));
        return {
          question: '도형을 보고 평행사변형을 찾아 기호를 고르세요.',
          figure: { tool: 'drawQuadChoicesE137H', input: { mode: 'gridShapes', cols: 18, rows: 11, cell: 16, shapes } },
          choices,
          answer,
          solution: `마주 보는 두 쌍의 변이 서로 평행한 사각형을 찾으면 ${correctLabel}이다.`
        };
      }
    }
  });

  // 묶음 14: 문항 22 (3단계) - 모눈 위 가~라 도형 중 평행사변형 모두 고르기
  T.push({
    id: 'w41914',
    name: '모눈종이에서 평행사변형 모두 고르기',
    pages: [22],
    level: 3,
    gen(R) {
      const labels = ['가', '나', '다', '라'];
      const paraShapes = [
        [[0, 0], [2, 0], [3, 3], [1, 3]],
        [[1, 0], [3, 0], [2, 3], [0, 3]],
        [[0, 0], [3, 0], [3, 3], [0, 3]]
      ];
      const nonParaShapes = [
        [[1, 0], [2, 0], [3, 3], [0, 3]],
        [[0, 0], [3, 0], [2, 3], [1, 3]],
        [[0, 0], [2, 0], [3, 3], [0, 3]]
      ];
      const pairPool = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
      const correctPair = R.pick(pairPool);
      const chosenPara = R.sample(paraShapes, 2);
      const chosenNon = R.sample(nonParaShapes, 2);
      const offsets = [1, 5, 9, 13];
      const shapes = [];
      let pIdx = 0, nIdx = 0;
      for (let i = 0; i < 4; i++) {
        const base = correctPair.includes(i) ? chosenPara[pIdx++] : chosenNon[nIdx++];
        const ox = offsets[i];
        shapes.push({
          label: labels[i],
          pts: base.map(([x, y]) => [x + ox, y + 1])
        });
      }
      const correctStr = `${labels[correctPair[0]]}, ${labels[correctPair[1]]}`;
      const wrongs = pairPool
        .filter(p => p[0] !== correctPair[0] || p[1] !== correctPair[1])
        .map(p => `${labels[p[0]]}, ${labels[p[1]]}`);
      const { choices, answer } = H.choices(R, correctStr, wrongs);
      return {
        question: '모눈종이 위의 도형 중에서 평행사변형을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawQuadChoicesE137H', input: { mode: 'gridShapes', cols: 17, rows: 5, cell: 18, shapes } },
        choices,
        answer,
        solution: `마주 보는 두 쌍의 변이 서로 평행한 사각형을 모두 찾으면 ${correctStr}이다.`
      };
    }
  });

  // 묶음 15: 문항 23, 24, 25 (4단계) - 점판에서 점 ㄱ을 옮겨 평행사변형 만들기
  T.push({
    id: 'w41915',
    name: '점판에서 한 점을 옮겨 평행사변형 만들기',
    pages: [23, 24, 25],
    level: 4,
    gen(R) {
      const circ = ['①', '②', '③', '④', '⑤'];
      // 점판(cols:10, rows:6)에서 네 꼭짓점 중 점 ㄱ을 어디로 옮기면 평행사변형이 되는지
      const cases = [
        {
          // 밑변 (2,4)-(6,4) 길이 4, 왼쪽 위 (4,2) -> 오른쪽 위 정답은 (8,2)
          poly: [[4, 2], [2, 4], [6, 4], [5, 2]],
          gPt: { x: 5, y: 2, label: 'ㄱ', dx: 0, dy: -12 },
          dots: [[6, 2], [7, 2], [8, 2], [6, 3], [7, 3]],
          ansIdx: 2
        },
        {
          // 밑변 (2,4)-(5,4) 길이 3, 왼쪽 위 (4,2) -> 오른쪽 위 정답은 (7,2)
          poly: [[4, 2], [2, 4], [5, 4], [5, 2]],
          gPt: { x: 5, y: 2, label: 'ㄱ', dx: 0, dy: -12 },
          dots: [[6, 2], [7, 2], [8, 2], [6, 3], [7, 3]],
          ansIdx: 1
        },
        {
          // 오른쪽 변 (7,2)-(7,4) 길이 2, 왼쪽 위 (3,1) -> 왼쪽 아래 정답은 (3,3)
          poly: [[3, 1], [3, 4], [7, 4], [7, 2]],
          gPt: { x: 3, y: 4, label: 'ㄱ', dx: -12, dy: 6 },
          dots: [[1, 1], [2, 2], [3, 3], [1, 4], [3, 5]],
          ansIdx: 2
        },
        {
          // 밑변 (3,4)-(7,4) 길이 4, 오른쪽 위 (6,2) -> 왼쪽 위 정답은 (2,2)
          poly: [[4, 2], [3, 4], [7, 4], [6, 2]],
          gPt: { x: 4, y: 2, label: 'ㄱ', dx: 6, dy: -12 },
          dots: [[1, 2], [2, 2], [3, 2], [2, 3], [3, 3]],
          ansIdx: 1
        },
        {
          // 윗변 (2,1)-(6,1) 길이 4, 왼쪽 아래 (3,4) -> 오른쪽 아래 정답은 (7,4)
          poly: [[2, 1], [3, 4], [5, 4], [6, 1]],
          gPt: { x: 5, y: 4, label: 'ㄱ', dx: 0, dy: 14 },
          dots: [[6, 3], [7, 3], [6, 4], [7, 4], [8, 4]],
          ansIdx: 3
        },
        {
          // 왼쪽 변 (2,1)-(2,4) 길이 3, 오른쪽 위 (6,2) -> 오른쪽 아래 정답은 (6,5)
          poly: [[2, 1], [2, 4], [6, 4], [6, 2]],
          gPt: { x: 6, y: 4, label: 'ㄱ', dx: -12, dy: 0 },
          dots: [[6, 3], [7, 3], [7, 4], [6, 5], [7, 5]],
          ansIdx: 3
        }
      ];
      const c = R.pick(cases);
      const cell = 24;
      const ox = 20, oy = 18;
      const toXY = ([gx, gy]) => [ox + gx * cell, oy + gy * cell];
      const polyPts = c.poly.map(toXY);
      const pts = [
        { x: ox + c.gPt.x * cell, y: oy + c.gPt.y * cell, label: 'ㄱ', dx: c.gPt.dx, dy: c.gPt.dy, dot: true }
      ];
      c.dots.forEach(([gx, gy], i) => {
        pts.push({ x: ox + gx * cell, y: oy + gy * cell, label: circ[i], dx: 0, dy: -12, dot: true });
      });
      return {
        question: '점판에서 점 ㄱ을 옮겨서 평행사변형을 만들려고 합니다. 점 ㄱ을 어느 점으로 옮겨야 하는지 고르세요.',
        figure: {
          tool: 'drawQuadGeoE137H',
          input: {
            w: 280,
            h: 175,
            grid: { cols: 10, rows: 6, cell, dots: true },
            polys: [{ pts: polyPts }],
            pts
          }
        },
        choices: circ,
        answer: c.ansIdx + 1,
        solution: `마주 보는 두 쌍의 변이 서로 평행하고 그 길이가 같도록 점 ㄱ을 ${circ[c.ansIdx]}으로 옮겨야 한다.`
      };
    }
  });

  // 묶음 16: 문항 26, 27 (3단계) - 평행사변형의 변의 길이와 각의 크기 (㉠, ㉡)
  T.push({
    id: 'w41916',
    name: '평행사변형의 성질을 이용하여 각의 크기와 변의 길이 구하기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const a = R.pick([50, 55, 60, 65, 70, 75, 80]);
      const b = 180 - a;
      const topLen = R.int(7, 15);
      const sideLen = R.int(4, topLen - 1);
      const showBothBotAngles = R.int(0, 1) === 1;
      const coords = [[90, 55], [230, 55], [200, 145], [60, 145]];
      const dims = [
        { a: [90, 55], b: [230, 55], label: `${topLen} cm`, bulge: -20 },
        { a: [90, 55], b: [60, 145], label: `${sideLen} cm`, bulge: -22 },
        { a: [230, 55], b: [200, 145], label: '㉡ cm', bulge: 24 }
      ];
      const angles = [
        { v: [60, 145], p: [90, 55], q: [200, 145], label: `${a}°`, r: 22 },
        { v: [90, 55], p: [60, 145], q: [230, 55], label: '㉠°', r: 22 }
      ];
      if (showBothBotAngles) {
        angles.push({ v: [200, 145], p: [230, 55], q: [60, 145], label: `${b}°`, r: 22 });
      }
      const correctStr = `㉠ ${b}, ㉡ ${sideLen}`;
      const wrongs = [
        `㉠ ${a}, ㉡ ${sideLen}`,
        `㉠ ${b}, ㉡ ${topLen}`,
        `㉠ ${a}, ㉡ ${topLen}`,
        `㉠ ${b - 10}, ㉡ ${sideLen}`,
        `㉠ ${b + 10}, ㉡ ${topLen}`
      ];
      const { choices, answer } = H.choices(R, correctStr, wrongs);
      return {
        question: '평행사변형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawQuadGeoE137H', input: { w: 320, h: 180, polys: [{ pts: coords }], dims, angles } },
        choices,
        answer,
        solution: `평행사변형은 이웃한 두 각의 크기의 합이 $180^\\circ$이므로 ㉠ $= 180 - ${a} = ${b}$이고, 마주 보는 변의 길이가 같으므로 ㉡ $= ${sideLen}$이다.`
      };
    }
  });

  // 묶음 17: 문항 28, 29 (3단계) - 평행사변형의 네 변의 길이의 합
  T.push({
    id: 'w41917',
    name: '평행사변형의 네 변의 길이의 합 구하기',
    pages: [28, 29],
    level: 3,
    gen(R) {
      const style = R.int(0, 1); // 0: 위+왼쪽(문항28), 1: 아래+오른쪽(문항29)
      const s1 = R.int(4, 15);
      let s2 = R.int(5, 18);
      if (s1 === s2) s2 += 2;
      const ans = (s1 + s2) * 2;
      if (style === 0) {
        const N = R.pick([['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'], ['가', '나', '다', '라']]);
        const coords = [[130, 40], [95, 145], [195, 145], [230, 40]];
        const pts = [
          { x: 130, y: 40, label: N[0], dx: -10, dy: -8 },
          { x: 95, y: 145, label: N[1], dx: -10, dy: 10 },
          { x: 195, y: 145, label: N[2], dx: 10, dy: 10 },
          { x: 230, y: 40, label: N[3], dx: 10, dy: -8 }
        ];
        const dims = [
          { a: [130, 40], b: [230, 40], label: `${s1} cm`, bulge: -20 },
          { a: [130, 40], b: [95, 145], label: `${s2} cm`, bulge: -22 }
        ];
        return {
          question: '도형은 평행사변형입니다. 네 변의 길이의 합은 몇 $\\text{cm}$인지 구하세요.',
          figure: { tool: 'drawQuadGeoE137H', input: { w: 320, h: 180, polys: [{ pts: coords }], pts, dims } },
          answer: ans,
          solution: `평행사변형은 마주 보는 두 쌍의 변의 길이가 각각 같으므로 네 변의 길이의 합은 $${s1} + ${s2} + ${s1} + ${s2} = ${ans}(\\text{cm})$이다.`
        };
      } else {
        const coords = [[110, 40], [55, 140], [225, 140], [280, 40]];
        const dims = [
          { a: [55, 140], b: [225, 140], label: `${s2} cm`, bulge: 22 },
          { a: [280, 40], b: [225, 140], label: `${s1} cm`, bulge: 22 }
        ];
        return {
          question: '평행사변형의 네 변의 길이의 합은 몇 $\\text{cm}$인지 구하세요.',
          figure: { tool: 'drawQuadGeoE137H', input: { w: 330, h: 185, polys: [{ pts: coords }], dims } },
          answer: ans,
          solution: `평행사변형은 마주 보는 변의 길이가 같으므로 네 변의 길이의 합은 $${s2} + ${s1} + ${s2} + ${s1} = ${ans}(\\text{cm})$이다.`
        };
      }
    }
  });

  // 묶음 18: 문항 30, 31, 32 (3단계) - 평행사변형에서 한 각의 크기 구하기
  T.push({
    id: 'w41918',
    name: '평행사변형에서 각의 크기 구하기',
    pages: [30, 31, 32],
    level: 3,
    gen(R) {
      const style = R.int(0, 1); // 0: 가로 평행사변형(문항30,32), 1: 세로 평행사변형(문항31)
      const acute = R.int(10, 16) * 5; // 50~80 (5단위) or 다양하게
      const addOne = R.int(0, 4);
      const a = acute + addOne; // 50~84도
      const b = 180 - a;
      const askAcute = R.int(0, 1) === 1;
      const given = askAcute ? b : a;
      const ans = askAcute ? a : b;
      if (style === 0) {
        const coords = [[110, 40], [270, 40], [215, 150], [55, 150]];
        const angles = askAcute
          ? [
              { v: [110, 40], p: [55, 150], q: [270, 40], label: `${given}°`, r: 24 },
              { v: [270, 40], p: [110, 40], q: [215, 150], label: '□°', r: 24 }
            ]
          : [
              { v: [270, 40], p: [110, 40], q: [215, 150], label: `${given}°`, r: 24 },
              { v: [110, 40], p: [55, 150], q: [270, 40], label: '□°', r: 24 }
            ];
        return {
          question: '도형은 평행사변형입니다. □ 안에 알맞은 수를 쓰세요.',
          figure: { tool: 'drawQuadGeoE137H', input: { w: 320, h: 180, polys: [{ pts: coords }], angles } },
          answer: ans,
          solution: `평행사변형에서 이웃한 두 각의 크기의 합은 $180^\\circ$이므로 $\\square = 180 - ${given} = ${ans}$이다.`
        };
      } else {
        const coords = [[115, 50], [215, 25], [215, 135], [115, 160]];
        const angles = askAcute
          ? [
              { v: [215, 135], p: [215, 25], q: [115, 160], label: `${given}°`, r: 24 },
              { v: [115, 160], p: [115, 50], q: [215, 135], label: '□°', r: 24 }
            ]
          : [
              { v: [115, 160], p: [115, 50], q: [215, 135], label: `${given}°`, r: 24 },
              { v: [215, 135], p: [215, 25], q: [115, 160], label: '□°', r: 24 }
            ];
        return {
          question: '평행사변형에서 □ 안에 알맞은 수를 쓰세요.',
          figure: { tool: 'drawQuadGeoE137H', input: { w: 320, h: 185, polys: [{ pts: coords }], angles } },
          answer: ans,
          solution: `평행사변형에서 이웃한 두 각의 크기의 합은 $180^\\circ$이므로 $\\square = 180 - ${given} = ${ans}$이다.`
        };
      }
    }
  });

  // 묶음 19: 문항 33, 34 (3단계) - 직사각형이 평행사변형인 이유
  T.push({
    id: 'w41919',
    name: '직사각형이 평행사변형인 이유 알기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const shapes = [
        [[2, 1], [7, 1], [7, 4], [2, 4]],
        [[2, 1], [6, 1], [6, 4], [2, 4]],
        [[3, 1], [6, 1], [6, 5], [3, 5]],
        [[1, 1], [7, 1], [7, 4], [1, 4]]
      ];
      const poly = R.pick(shapes);
      const mode = R.int(0, 1);
      if (mode === 0) {
        const correct = '평행';
        const wrongs = ['수직', '교차', '직각', '대각선'];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '다음 도형이 평행사변형인 이유를 쓴 것입니다. ㉠에 알맞은 말을 고르세요.\n[이유] 마주 보는 두 쌍의 변이 서로 ( ㉠ )하기 때문입니다.',
          figure: { tool: 'drawQuadGridE139H', input: { mode: 'grid', cols: 9, rows: 6, polys: [poly] } },
          choices,
          answer,
          solution: '마주 보는 두 쌍의 변이 서로 평행한 사각형은 평행사변형이다.'
        };
      } else {
        const correct = '㉠ 평행사변형입니다. / ㉡ 평행';
        const wrongs = [
          '㉠ 평행사변형입니다. / ㉡ 수직',
          '㉠ 평행사변형이 아닙니다. / ㉡ 평행',
          '㉠ 평행사변형이 아닙니다. / ㉡ 수직',
          '㉠ 평행사변형입니다. / ㉡ 직각'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '다음 도형이 평행사변형인지 판단하고 그렇게 생각한 이유를 쓰려고 합니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n• 판정: ( ㉠ )\n• 이유: 마주 보는 두 쌍의 변이 서로 ( ㉡ )하기 때문입니다.',
          figure: { tool: 'drawQuadGridE139H', input: { mode: 'grid', cols: 9, rows: 6, polys: [poly] } },
          choices,
          answer,
          solution: '직사각형은 마주 보는 두 쌍의 변이 서로 평행하므로 평행사변형이다.'
        };
      }
    }
  });

  // 묶음 20: 문항 35, 36, 37 (3단계) - 여러 가지 도형 중에서 마름모 모두 고르기
  T.push({
    id: 'w41920',
    name: '여러 가지 사각형 중에서 마름모 모두 찾기',
    pages: [35, 36, 37],
    level: 3,
    gen(R) {
      const style = R.int(0, 1); // 0: 5개 도형 중 2개(문항35,37), 1: 가~바 6개 도형 중 2개(문항36)
      // 마름모 모양 (정사각형, 다이아몬드형 마름모)
      const rhomShapes = [
        [[24, 6], [66, 6], [66, 48], [24, 48]],
        [[45, 6], [75, 25], [45, 44], [15, 25]],
        [[45, 2], [65, 25], [45, 48], [25, 25]]
      ];
      // 마름모가 아닌 사각형 (평행사변형, 직사각형, 사다리꼴)
      const nonRhomShapes = [
        [[22, 12], [78, 12], [64, 58], [8, 58]],  // 평행사변형(이웃 변 길이 다름)
        [[12, 15], [82, 15], [82, 55], [12, 55]], // 가로로 긴 직사각형
        [[12, 12], [78, 12], [78, 48], [26, 60]], // 일반 사각형
        [[24, 12], [66, 12], [82, 58], [8, 58]]   // 등변사다리꼴
      ];
      if (style === 0) {
        const labels = ['가', '나', '다', '라', '마'];
        const pairPool = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]];
        const correctPair = R.pick(pairPool);
        const chosenR = R.sample(rhomShapes, 2);
        const chosenN = R.sample(nonRhomShapes, 3);
        let rIdx = 0, nIdx = 0;
        const shapes = [];
        for (let i = 0; i < 5; i++) {
          const pts = correctPair.includes(i) ? chosenR[rIdx++] : chosenN[nIdx++];
          shapes.push({ label: labels[i], ly: 108, pts: pts.map(([x, y]) => [+(x * 0.8 + 3).toFixed(1), +(y * 0.8 + 14).toFixed(1)]) });
        }
        const correctStr = `${labels[correctPair[0]]}, ${labels[correctPair[1]]}`;
        const wrongs = pairPool
          .filter(p => p[0] !== correctPair[0] || p[1] !== correctPair[1])
          .map(p => `${labels[p[0]]}, ${labels[p[1]]}`);
        const { choices, answer } = H.choices(R, correctStr, wrongs);
        return {
          question: '마름모인 두 도형의 기호를 바르게 나열한 것을 고르세요.',
          figure: { tool: 'drawQuadGridE139H', input: { mode: 'labeledShapes', items: shapes } },
          choices,
          answer,
          solution: `네 변의 길이가 모두 같은 사각형이 마름모이므로 마름모는 ${correctStr}이다.`
        };
      } else {
        const labels = ['가', '나', '다', '라', '마', '바'];
        const pairPool = [[0, 3], [0, 5], [1, 4], [2, 5], [1, 3], [0, 4]];
        const correctPair = R.pick(pairPool);
        const chosenR = R.sample(rhomShapes, 2);
        const chosenN = R.sample(nonRhomShapes, 4);
        let rIdx = 0, nIdx = 0;
        const shapes = [];
        for (let i = 0; i < 6; i++) {
          const pts = correctPair.includes(i) ? chosenR[rIdx++] : chosenN[nIdx++];
          shapes.push({ label: labels[i], ly: 108, pts: pts.map(([x, y]) => [+(x * 0.8 + 3).toFixed(1), +(y * 0.8 + 14).toFixed(1)]) });
        }
        const correctStr = `${labels[correctPair[0]]}, ${labels[correctPair[1]]}`;
        const allPairs = [];
        for (let i = 0; i < 6; i++) {
          for (let j = i + 1; j < 6; j++) {
            const s = `${labels[i]}, ${labels[j]}`;
            if (s !== correctStr) allPairs.push(s);
          }
        }
        const { choices, answer } = H.choices(R, correctStr, allPairs);
        return {
          question: '마름모인 두 도형의 기호를 바르게 나열한 것을 고르세요.',
          figure: { tool: 'drawQuadGridE139H', input: { mode: 'labeledShapes', items: shapes } },
          choices,
          answer,
          solution: `네 변의 길이가 모두 같은 사각형이 마름모이므로 마름모는 ${correctStr}이다.`
        };
      }
    }
  });

  // 묶음 21: 문항 38 (4단계) - 모눈종이에서 나머지 두 변을 그어 마름모를 완성할 꼭짓점 찾기
  T.push({
    id: 'w41921',
    name: '모눈종이에서 마름모의 나머지 한 꼭짓점 찾기',
    pages: [38],
    level: 4,
    gen(R) {
      const circ = ['①', '②', '③', '④', '⑤'];
      // 대칭인 두 선분 (cx, topY)에서 양옆 (cx-dx, midY), (cx+dx, midY)까지 그어졌을 때 아래 꼭짓점은 (cx, 2*midY - topY)
      const cases = [
        {
          // 꼭짓점 (5,1), 양옆 (2,2), (8,2) -> 아래 꼭짓점 (5,3)
          segs: [[[2, 2], [5, 1]], [[5, 1], [8, 2]]],
          dots: [[5, 3], [5, 4], [4, 5], [5, 5], [6, 5]],
          ansIdx: 0
        },
        {
          // 꼭짓점 (5,1), 양옆 (2,3), (8,3) -> 아래 꼭짓점 (5,5)
          segs: [[[2, 3], [5, 1]], [[5, 1], [8, 3]]],
          dots: [[5, 3], [5, 4], [4, 5], [5, 5], [6, 5]],
          ansIdx: 3
        },
        {
          // 꼭짓점 (5,2), 양옆 (2,3), (8,3) -> 아래 꼭짓점 (5,4)
          segs: [[[2, 3], [5, 2]], [[5, 2], [8, 3]]],
          dots: [[5, 3], [5, 4], [4, 5], [5, 5], [6, 5]],
          ansIdx: 1
        },
        {
          // 가로 방향: 왼쪽 꼭짓점 (1,3), 위아래 (3,1), (3,5) -> 오른쪽 꼭짓점 (5,3)
          segs: [[[1, 3], [3, 1]], [[1, 3], [3, 5]]],
          dots: [[4, 3], [5, 3], [6, 3], [7, 2], [7, 4]],
          ansIdx: 1
        },
        {
          // 가로 방향: 왼쪽 꼭짓점 (1,3), 위아래 (4,1), (4,5) -> 오른쪽 꼭짓점 (7,3)
          segs: [[[1, 3], [4, 1]], [[1, 3], [4, 5]]],
          dots: [[5, 3], [6, 3], [7, 2], [7, 3], [8, 3]],
          ansIdx: 3
        }
      ];
      const c = R.pick(cases);
      const dots = c.dots.map(([x, y], i) => ({ x, y, label: circ[i] }));
      return {
        question: '나머지 두 변을 그어 마름모를 완성하려고 합니다. 나머지 한 꼭짓점을 어느 점으로 해야 하는지 고르세요.',
        figure: { tool: 'drawQuadGridE139H', input: { mode: 'grid', cols: 10, rows: 6, segs: c.segs, dots } },
        choices: circ,
        answer: c.ansIdx + 1,
        solution: `마름모는 네 변의 길이가 모두 같으므로 네 변의 길이가 같아지도록 ${circ[c.ansIdx]}을 나머지 한 꼭짓점으로 해야 한다.`
      };
    }
  });

  // 묶음 22: 문항 39 (4단계) - 다이아몬드형 마름모에서 변의 길이와 이웃한 각의 크기 구하기
  T.push({
    id: 'w41922',
    name: '마름모의 성질을 이용하여 변의 길이와 각의 크기 구하기 (1)',
    pages: [39],
    level: 4,
    gen(R) {
      const side = R.int(5, 16);
      const acute = R.int(22, 38) * 2; // 44~76도
      const obtuse = 180 - acute;
      const N = R.pick([['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'], ['가', '나', '다', '라']]);
      const coords = [[170, 35], [65, 95], [170, 155], [275, 95]];
      const pts = [
        { x: 170, y: 35, label: N[0], dx: 0, dy: -12 },
        { x: 65, y: 95, label: N[1], dx: -14, dy: 0 },
        { x: 170, y: 155, label: N[2], dx: 0, dy: 14 },
        { x: 275, y: 95, label: N[3], dx: 14, dy: 0 }
      ];
      const dims = [
        { a: [170, 35], b: [65, 95], label: '㉠ cm', bulge: -22 },
        { a: [65, 95], b: [170, 155], label: `${side} cm`, bulge: -22 }
      ];
      const angles = [
        { v: [275, 95], p: [170, 35], q: [170, 155], label: `${acute}°`, r: 26 },
        { v: [170, 155], p: [65, 95], q: [275, 95], label: '㉡°', r: 22 }
      ];
      const correctStr = `㉠ ${side}, ㉡ ${obtuse}`;
      const wrongs = [
        `㉠ ${side}, ㉡ ${acute}`,
        `㉠ ${side * 2}, ㉡ ${obtuse}`,
        `㉠ ${side}, ㉡ ${obtuse - 10}`,
        `㉠ ${side + 2}, ㉡ ${acute}`,
        `㉠ ${side}, ㉡ ${90 + acute}`
      ];
      const { choices, answer } = H.choices(R, correctStr, wrongs);
      return {
        question: '마름모를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawQuadGeoE137H', input: { w: 340, h: 190, polys: [{ pts: coords }], pts, dims, angles } },
        choices,
        answer,
        solution: `마름모는 네 변의 길이가 모두 같으므로 ㉠ $= ${side}$이고, 이웃한 두 각의 크기의 합이 $180^\\circ$이므로 ㉡ $= 180 - ${acute} = ${obtuse}$이다.`
      };
    }
  });

  // 묶음 23: 문항 40 (3단계) - 기울어진 마름모에서 각의 크기와 변의 길이 구하기
  T.push({
    id: 'w41923',
    name: '마름모의 성질을 이용하여 각의 크기와 변의 길이 구하기 (2)',
    pages: [40],
    level: 3,
    gen(R) {
      const side = R.int(8, 22);
      const obtuse = R.int(102, 132);
      const acute = 180 - obtuse;
      const N = R.pick([['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'], ['가', '나', '다', '라']]);
      const coords = [[125, 35], [85, 145], [215, 145], [255, 35]];
      const pts = [
        { x: 125, y: 35, label: N[0], dx: -10, dy: -8 },
        { x: 85, y: 145, label: N[1], dx: -10, dy: 10 },
        { x: 215, y: 145, label: N[2], dx: 10, dy: 10 },
        { x: 255, y: 35, label: N[3], dx: 10, dy: -8 }
      ];
      const dims = [
        { a: [125, 35], b: [85, 145], label: `${side} cm`, bulge: -22 },
        { a: [85, 145], b: [215, 145], label: '㉡ cm', bulge: 22 }
      ];
      const angles = [
        { v: [125, 35], p: [85, 145], q: [255, 35], label: `${obtuse}°`, r: 24 },
        { v: [255, 35], p: [125, 35], q: [215, 145], label: '㉠°', r: 24 }
      ];
      const correctStr = `㉠ ${acute}, ㉡ ${side}`;
      const wrongs = [
        `㉠ ${obtuse}, ㉡ ${side}`,
        `㉠ ${acute}, ㉡ ${side * 2}`,
        `㉠ ${acute + 10}, ㉡ ${side}`,
        `㉠ ${acute - 10}, ㉡ ${side}`,
        `㉠ ${90}, ㉡ ${side}`
      ];
      const { choices, answer } = H.choices(R, correctStr, wrongs);
      return {
        question: '마름모를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawQuadGeoE137H', input: { w: 340, h: 190, polys: [{ pts: coords }], pts, dims, angles } },
        choices,
        answer,
        solution: `마름모에서 이웃한 두 각의 크기의 합은 $180^\\circ$이므로 ㉠ $= 180 - ${obtuse} = ${acute}$이고, 네 변의 길이가 모두 같으므로 ㉡ $= ${side}$이다.`
      };
    }
  });

  // 묶음 24: 문항 41, 42 (4단계) - 마름모의 대각선 성질과 변의 길이 (㉠, ㉡, ㉢)
  T.push({
    id: 'w41924',
    name: '마름모의 변과 대각선의 성질 활용하기',
    pages: [41, 42],
    level: 4,
    gen(R) {
      // 직각삼각형 피타고라스 쌍 또는 자연스러운 치수: 반쪽 대각선 d1 < side
      const sets = [
        { side: 5, halfH: 3 },
        { side: 5, halfH: 4 },
        { side: 10, halfH: 6 },
        { side: 10, halfH: 8 },
        { side: 13, halfH: 5 },
        { side: 15, halfH: 9 },
        { side: 17, halfH: 8 },
        { side: 20, halfH: 12 },
        { side: 25, halfH: 15 },
        { side: 8, halfH: 5 },
        { side: 7, halfH: 4 },
        { side: 9, halfH: 6 },
        { side: 11, halfH: 7 },
        { side: 12, halfH: 7 },
        { side: 14, halfH: 8 },
        { side: 6, halfH: 4 },
        { side: 16, halfH: 10 },
        { side: 18, halfH: 11 },
        { side: 19, halfH: 12 },
        { side: 21, halfH: 13 }
      ];
      const s = R.pick(sets);
      const coords = [[170, 25], [105, 100], [170, 175], [235, 100]];
      const lines = [
        { a: [170, 25], b: [170, 175] },
        { a: [105, 100], b: [235, 100] }
      ];
      const dims = [
        { a: [170, 25], b: [105, 100], label: `${s.side} cm`, bulge: -20 },
        { a: [105, 100], b: [170, 175], label: '㉢ cm', bulge: -20 },
        { a: [105, 100], b: [170, 100], label: '㉠ cm', bulge: 18 },
        { a: [170, 100], b: [235, 100], label: `${s.halfH} cm`, bulge: 18 }
      ];
      const angles = [
        { v: [170, 100], p: [170, 25], q: [235, 100], label: '㉡°', r: 18 }
      ];
      const correctStr = `㉠ ${s.halfH}, ㉡ 90, ㉢ ${s.side}`;
      const wrongs = [
        `㉠ ${s.side}, ㉡ 90, ㉢ ${s.halfH}`,
        `㉠ ${s.halfH * 2}, ㉡ 90, ㉢ ${s.side}`,
        `㉠ ${s.halfH}, ㉡ 180, ㉢ ${s.side}`,
        `㉠ ${s.halfH}, ㉡ 60, ㉢ ${s.side}`,
        `㉠ ${s.halfH}, ㉡ 90, ㉢ ${s.side * 2}`
      ];
      const { choices, answer } = H.choices(R, correctStr, wrongs);
      return {
        question: '마름모를 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawQuadGeoE137H', input: { w: 340, h: 195, polys: [{ pts: coords }], lines, dims, angles } },
        choices,
        answer,
        solution: `마름모의 두 대각선은 서로를 수직이등분하므로 ㉠ $= ${s.halfH}$, ㉡ $= 90$이고, 네 변의 길이가 모두 같으므로 ㉢ $= ${s.side}$이다.`
      };
    }
  });

  // 묶음 25: 문항 43 (3단계) - 마름모의 전체 대각선 길이에서 반쪽 대각선과 교각 구하기 (㉠, ㉡)
  T.push({
    id: 'w41925',
    name: '마름모의 대각선이 서로 수직이등분하는 성질 알기',
    pages: [43],
    level: 3,
    gen(R) {
      const half = R.int(3, 14);
      const full = half * 2;
      const side = R.int(half + 2, half + 10);
      const coords = [[170, 25], [105, 100], [170, 175], [235, 100]];
      const lines = [
        { a: [170, 25], b: [170, 175] },
        { a: [105, 100], b: [235, 100] }
      ];
      const dims = [
        { a: [170, 25], b: [235, 100], label: `${side} cm`, bulge: -20 },
        { a: [105, 100], b: [235, 100], label: `${full} cm`, bulge: 24 },
        { a: [170, 100], b: [235, 100], label: '㉡ cm', bulge: -18 }
      ];
      const angles = [
        { v: [170, 100], p: [170, 25], q: [105, 100], label: '㉠°', r: 18 }
      ];
      const correctStr = `㉠ 90, ㉡ ${half}`;
      const wrongs = [
        `㉠ 90, ㉡ ${full}`,
        `㉠ 90, ㉡ ${side}`,
        `㉠ 60, ㉡ ${half}`,
        `㉠ 180, ㉡ ${half}`,
        `㉠ 90, ㉡ ${half + 2}`
      ];
      const { choices, answer } = H.choices(R, correctStr, wrongs);
      return {
        question: '마름모를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawQuadGeoE137H', input: { w: 340, h: 195, polys: [{ pts: coords }], lines, dims, angles } },
        choices,
        answer,
        solution: `마름모의 두 대각선은 서로 수직으로 만나고 서로를 똑같이 둘로 나누므로 ㉠ $= 90$, ㉡ $= ${full} \\div 2 = ${half}$이다.`
      };
    }
  });

  // 묶음 26: 문항 44, 45 (2단계) - 마름모에서 대각선의 반쪽 길이 구하기
  T.push({
    id: 'w41926',
    name: '마름모의 두 대각선이 만나는 점과 선분의 길이 구하기',
    pages: [44, 45],
    level: 2,
    gen(R) {
      const len = R.int(4, 24);
      const N = R.pick([
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
        ['가', '나', '다', '라', '마']
      ]);
      const dir = R.int(0, 1); // 0: 세로 대각선 반쪽, 1: 가로 대각선 반쪽
      const topGiven = R.int(0, 1) === 1;
      const coords = [[170, 30], [65, 100], [170, 170], [275, 100]];
      const lines = [
        { a: [170, 30], b: [170, 170] },
        { a: [65, 100], b: [275, 100] }
      ];
      const pts = [
        { x: 170, y: 30, label: N[0], dx: 0, dy: -12 },
        { x: 65, y: 100, label: N[1], dx: -14, dy: 0 },
        { x: 170, y: 170, label: N[2], dx: 0, dy: 14 },
        { x: 275, y: 100, label: N[3], dx: 14, dy: 0 },
        { x: 170, y: 100, label: N[4], dx: -10, dy: 14 }
      ];
      let dims, askSeg, givenSeg;
      if (dir === 0) {
        if (topGiven) {
          dims = [{ a: [170, 30], b: [170, 100], label: `${len} cm`, bulge: 18 }];
          givenSeg = `선분 ${N[0]}${N[4]}`;
          askSeg = `선분 ${N[4]}${N[2]}`;
        } else {
          dims = [{ a: [170, 100], b: [170, 170], label: `${len} cm`, bulge: 18 }];
          givenSeg = `선분 ${N[4]}${N[2]}`;
          askSeg = `선분 ${N[0]}${N[4]}`;
        }
      } else {
        if (topGiven) {
          dims = [{ a: [65, 100], b: [170, 100], label: `${len} cm`, bulge: -18 }];
          givenSeg = `선분 ${N[1]}${N[4]}`;
          askSeg = `선분 ${N[4]}${N[3]}`;
        } else {
          dims = [{ a: [170, 100], b: [275, 100], label: `${len} cm`, bulge: -18 }];
          givenSeg = `선분 ${N[4]}${N[3]}`;
          askSeg = `선분 ${N[1]}${N[4]}`;
        }
      }
      return {
        question: `마름모입니다. ${askSeg}의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        figure: { tool: 'drawQuadGeoE137H', input: { w: 340, h: 195, polys: [{ pts: coords }], lines, pts, dims } },
        answer: len,
        solution: `마름모의 두 대각선은 서로를 똑같이 둘로 나누므로 ${askSeg}의 길이는 ${givenSeg}의 길이와 같은 $${len}\\text{ cm}$이다.`
      };
    }
  });

  return {
    unit: 'w419',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w419',e)}}
