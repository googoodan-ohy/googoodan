// ---- w418
if(!CALLS['w418']){CALLS['w418']=1;try{
REGISTER((function (H) {
  const T = [];

  function makeHorizCrossingFigure(R, labels, tilt1, tilt2) {
    const [A, B, C, D, E, F, G, H_] = labels;
    const order = R.shuffle([0, 1, 2]);
    const xs = [95, 175, 255];
    const lines = [{ p1: [40, 95], p2: [310, 95] }];
    const pts = [
      { x: 25, y: 95, label: A },
      { x: 325, y: 95, label: B }
    ];
    let perpPair = '';
    const pairs = [[C, D], [E, F], [G, H_]];
    for (let i = 0; i < 3; i++) {
      const k = order[i];
      const cx = xs[i];
      const [topL, botL] = pairs[k];
      let dx = 0;
      if (k === 0) dx = tilt1;
      else if (k === 1) dx = tilt2;
      else perpPair = topL + botL;
      lines.push({ p1: [cx - dx, 30], p2: [cx + dx, 160] });
      pts.push({ x: cx - dx, y: 16, label: topL });
      pts.push({ x: cx + dx, y: 174, label: botL });
    }
    return {
      fig: { tool: 'drawLineGeoE136H', input: { lines, pts } },
      horizPair: A + B,
      perpPair,
      otherPairs: [C + D, E + F]
    };
  }

  // 묶음 1, 3 (번호 1, 3, 5) - 3단계
  T.push({
    id: 'w41801',
    name: '서로 수직인 두 직선 짝 찾기',
    pages: [1, 3, 5],
    level: 3,
    gen(R) {
      const pool = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['ㄱ', 'ㄴ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ'],
        ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ'],
        ['가', '나', '다', '라', '마', '바', '사', '아']
      ];
      const labels = R.pick(pool);
      const t1 = R.pick([-28, -22, 22, 28]);
      const t2 = R.pick([-25, 20, 26]);
      const { fig, horizPair, perpPair, otherPairs } = makeHorizCrossingFigure(R, labels, t1, t2);
      const all = [horizPair, perpPair, otherPairs[0], otherPairs[1]];
      const name = (x, y) => `직선 ${x}, 직선 ${y}`;
      const correct = name(horizPair, perpPair);
      const wrongs = [];
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
        if (!(i === 0 && j === 1)) wrongs.push(name(all[i], all[j]));
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));
      return {
        question: '그림을 보고 서로 수직인 두 직선을 바르게 짝 지은 것을 고르세요.',
        figure: fig,
        choices,
        answer,
        solution: `두 직선이 만나서 이루는 각이 직각일 때 두 직선은 서로 수직이다. 따라서 서로 수직인 두 직선은 직선 ${horizPair}${H.josa(horizPair, '과와')} 직선 ${perpPair}이다.`
      };
    }
  });

  // 묶음 2 (번호 2) - 2단계
  T.push({
    id: 'w41802',
    name: '수직인 직선과 수선 찾기 (직선 이름)',
    pages: [2],
    level: 2,
    gen(R) {
      const nameSets = [
        ['가', '나', '다', '라', '마'],
        ['가', '나', '라', '마', '바'],
        ['나', '다', '라', '마', '바'],
        ['다', '라', '마', '바', '사']
      ];
      const names = R.pick(nameSets);
      const [H1, H2, V1, V2, V3] = names;
      const mode = R.int(0, 1);
      // H1: horizontal (y=65), H2: tilted from (60,115) to (280,145) (dy=30, dx=220)
      // perpendicular to H2: dx=15, dy=-110 -> from (cx+8, 25) to (cx-8, 175)
      // perpendicular to H1: vertical from (cx, 25) to (cx, 175)
      const xs = [115, 180, 245];
      const perm = R.shuffle([0, 1, 2]);
      const vNames = [V1, V2, V3];
      const lines = [
        { p1: [60, 65], p2: [285, 65], label: H1, lpos: 'left' },
        { p1: [60, 108], p2: [285, 150], label: H2, lpos: 'left' }
      ];
      let perpToH1 = '';
      let perpToH2 = '';
      let neitherV = '';
      for (let i = 0; i < 3; i++) {
        const cx = xs[i];
        const role = perm[i];
        const vn = vNames[i];
        if (role === 0) {
          // perp to H2
          lines.push({ p1: [cx + 14, 25], p2: [cx - 14, 175], label: vn, lpos: 'top' });
          perpToH2 = vn;
        } else if (role === 1) {
          // perp to H1
          lines.push({ p1: [cx, 25], p2: [cx, 175], label: vn, lpos: 'top' });
          perpToH1 = vn;
        } else {
          // tilted
          lines.push({ p1: [cx - 18, 25], p2: [cx + 18, 175], label: vn, lpos: 'top' });
          neitherV = vn;
        }
      }
      const swap = R.int(0, 1) === 1;
      let qText, a1, a2;
      if (mode === 0) {
        qText = swap
          ? `직선 ${H1}에 대한 수선은 직선 ㉠이고, 직선 ${perpToH2}에 수직인 직선은 직선 ㉡입니다.`
          : `직선 ${perpToH2}에 수직인 직선은 직선 ㉠이고, 직선 ${H1}에 대한 수선은 직선 ㉡입니다.`;
        a1 = swap ? perpToH1 : H2;
        a2 = swap ? H2 : perpToH1;
      } else {
        qText = swap
          ? `직선 ${H2}에 대한 수선은 직선 ㉠이고, 직선 ${perpToH1}에 수직인 직선은 직선 ㉡입니다.`
          : `직선 ${perpToH1}에 수직인 직선은 직선 ㉠이고, 직선 ${H2}에 대한 수선은 직선 ㉡입니다.`;
        a1 = swap ? perpToH2 : H1;
        a2 = swap ? H1 : perpToH2;
      }
      const correct = `㉠ ${a1}, ㉡ ${a2}`;
      const wrongs = [
        `㉠ ${a2}, ㉡ ${a1}`,
        `㉠ ${neitherV}, ㉡ ${a2}`,
        `㉠ ${a1}, ㉡ ${neitherV}`,
        `㉠ ${H1}, ㉡ ${H2}`,
        `㉠ ${perpToH1}, ㉡ ${perpToH2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 기호를 차례로 짝 지은 것을 고르세요.\n${qText}`,
        figure: { tool: 'drawLineGeoE136H', input: { lines } },
        choices,
        answer,
        solution: `직선 ${H1}${H.josa(H1, '과와')} 직선 ${perpToH1}, 직선 ${H2}${H.josa(H2, '과와')} 직선 ${perpToH2}${H.josa(perpToH2, '이가')} 각각 직각으로 만나므로 서로 수직이다.`
      };
    }
  });

  // 묶음 3 - 번호 4 (3단계)
  T.push({
    id: 'w41803',
    name: '네 직선에서 수직인 직선과 수선 찾기',
    pages: [4],
    level: 3,
    gen(R) {
      const nameSets = [
        ['가', '나', '다', '라'],
        ['나', '다', '라', '마'],
        ['다', '라', '마', '바'],
        ['가', '다', '라', '마'],
        ['가', '나', '마', '바'],
        ['라', '마', '바', '사']
      ];
      const [H1, H2, V1, V2] = R.pick(nameSets);
      const leftIsPerpToH1 = R.int(0, 1) === 1;
      const askPerpWord = R.int(0, 1) === 1;
      const lines = [
        { p1: [60, 65], p2: [280, 65], label: H1, lpos: 'left' },
        { p1: [60, 135], p2: [280, 95], label: H2, lpos: 'left' }
      ];
      let pH1, pH2;
      if (leftIsPerpToH1) {
        lines.push({ p1: [125, 25], p2: [125, 175], label: V1, lpos: 'top' });
        lines.push({ p1: [210, 25], p2: [237, 175], label: V2, lpos: 'top' });
        pH1 = V1;
        pH2 = V2;
      } else {
        lines.push({ p1: [120, 25], p2: [147, 175], label: V1, lpos: 'top' });
        lines.push({ p1: [215, 25], p2: [215, 175], label: V2, lpos: 'top' });
        pH1 = V2;
        pH2 = V1;
      }
      const qLine = askPerpWord
        ? `직선 ${H1}${H.josa(H1, '과와')} 수직인 직선은 직선 ㉠이고, 직선 ${H2}${H.josa(H2, '과와')} 수직인 직선은 직선 ㉡입니다.`
        : `직선 ${H1}에 대한 수선은 직선 ㉠이고, 직선 ${H2}에 대한 수선은 직선 ㉡입니다.`;
      const correct = `㉠ ${pH1}, ㉡ ${pH2}`;
      const wrongs = [
        `㉠ ${pH2}, ㉡ ${pH1}`,
        `㉠ ${pH1}, ㉡ ${H1}`,
        `㉠ ${H2}, ㉡ ${pH2}`,
        `㉠ ${pH1}, ㉡ ${pH1}`,
        `㉠ ${pH2}, ㉡ ${pH2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `두 직선이 만나서 이루는 각을 알아보려고 합니다. 그림을 보고 ㉠, ㉡에 알맞은 기호를 차례로 짝 지은 것을 고르세요.\n${qLine}`,
        figure: { tool: 'drawLineGeoE136H', input: { lines } },
        choices,
        answer,
        solution: `직선 ${H1}${H.josa(H1, '과와')} 직각으로 만나는 직선은 직선 ${pH1}이고, 직선 ${H2}${H.josa(H2, '과와')} 직각으로 만나는 직선은 직선 ${pH2}이다.`
      };
    }
  });

  // 묶음 3 - 번호 6 (3단계)
  T.push({
    id: 'w41804',
    name: '한 직선에 대한 수선의 개수 세기',
    pages: [6],
    level: 3,
    gen(R) {
      const baseNames = R.pick([
        ['가', '나', '다', '라', '마', '바'],
        ['나', '다', '라', '마', '바', '사'],
        ['가', '다', '라', '마', '바', '사']
      ]);
      const baseName = baseNames[0];
      const totalCross = R.int(4, 5);
      const perpCount = R.int(1, totalCross - 1);
      const roles = [];
      for (let i = 0; i < perpCount; i++) roles.push(1);
      for (let i = perpCount; i < totalCross; i++) roles.push(0);
      const shuffledRoles = R.shuffle(roles);
      const slope = R.pick([-15, 0, 15]);
      // base line from (50, 110 - slope) to (290, 110 + slope), dx=240, dy=2*slope
      const lines = [
        { p1: [50, 110 - slope], p2: [290, 110 + slope], label: baseName, lpos: 'left' }
      ];
      const labelPts = [];
      const step = 200 / totalCross;
      for (let i = 0; i < totalCross; i++) {
        const cx = 80 + i * step;
        const isPerp = shuffledRoles[i] === 1;
        const vName = baseNames[i + 1];
        labelPts.push({ x: cx, y: 30, label: vName });
        if (isPerp) {
          // perp to (240, 2*slope): vector (2*slope, -240) -> scale by 120/240 = 0.5 -> (slope, -120)
          const dx = Math.round(slope * 0.5);
          lines.push({ p1: [cx + dx, 45], p2: [cx - dx, 165] });
        } else {
          const tilt = R.pick([-28, 28]);
          lines.push({ p1: [cx + tilt, 45], p2: [cx - tilt, 165] });
        }
      }
      return {
        question: `직선 ${baseName}에 대한 수선은 모두 몇 개인지 수를 쓰세요.`,
        figure: { tool: 'drawLineGeoE136H', input: { lines, pts: labelPts } },
        answer: perpCount,
        solution: `직선 ${baseName}${H.josa(baseName, '과와')} 만나서 이루는 각이 직각인 직선은 모두 $${perpCount}$개이다.`
      };
    }
  });

  // 묶음 4 - 번호 7, 9, 10 (3단계)
  T.push({
    id: 'w41805',
    name: '직각 삼각자를 사용하여 수선 바르게 긋기',
    pages: [7, 9, 10],
    level: 3,
    gen(R) {
      const correctIdx = R.int(0, 4);
      const wrongPool = R.shuffle(['acuteUp', 'hypoTouch', 'acuteTilt', 'floating', 'wrongSide', 'slanted']).slice(0, 4);
      const items = [];
      let wPtr = 0;
      for (let i = 0; i < 5; i++) {
        if (i === correctIdx) items.push({ kind: 'correct' });
        else items.push({ kind: wrongPool[wPtr++] });
      }
      const askStyle = R.int(0, 2);
      const q = askStyle === 0
        ? '직각 삼각자를 사용하여 수선을 바르게 그은 것을 고르세요.'
        : askStyle === 1
        ? '직각 삼각자를 이용하여 주어진 직선에 대한 수선을 바르게 그은 것을 고르세요.'
        : '다음 중 직각 삼각자로 수선을 바르게 그은 그림을 고르세요.';
      const wr = R.shuffle([{ ok: false, style: 1 }, { ok: false, style: 2 }, { ok: false, style: 1, mirror: true }, { ok: false, style: 2, mirror: true }]);
      const mir = R.int(0, 1) === 1;
      let wi = 0;
      const pics = [0, 1, 2, 3, 4].map(i => i === correctIdx ? { ok: true, mirror: mir } : wr[wi++]);
      return {
        question: q,
        figure: { tool: 'drawToolMeasureE136H', input: { mode: 'setSquareChoices', type: 'perp', items: pics } },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: correctIdx + 1,
        solution: `직각 삼각자의 직각을 낀 두 변 중 한 변을 주어진 직선에 맞추고 다른 한 변을 따라 그은 것은 ${['①', '②', '③', '④', '⑤'][correctIdx]}이다.`
      };
    }
  });

  // 묶음 4 - 번호 8 (3단계)
  T.push({
    id: 'w41806',
    name: '점과 직각 삼각자를 이용하여 수선 바르게 긋기',
    pages: [8],
    level: 3,
    gen(R) {
      const ptLabel = R.pick(['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ']);
      const lineLabel = R.pick(['가', '나', '다', '라', '마']);
      const correctIdx = R.int(0, 4);
      const wrongPool = R.shuffle(['acuteUp', 'hypoTouch', 'acuteTilt', 'floating', 'slanted']).slice(0, 4);
      const items = [];
      let wPtr = 0;
      for (let i = 0; i < 5; i++) {
        if (i === correctIdx) items.push({ kind: 'correct', dot: ptLabel, line: lineLabel });
        else items.push({ kind: wrongPool[wPtr++], dot: ptLabel, line: lineLabel });
      }
      return {
        question: `점 ${ptLabel}에서 직선 ${lineLabel}에 수선을 그으려고 합니다. 직각 삼각자를 사용하여 바르게 그은 그림을 고르세요.`,
        figure: { tool: 'drawToolMeasureE136H', input: { mode: 'setSquareChoices', type: 'perp', items } },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: correctIdx + 1,
        solution: `직각 삼각자의 직각을 낀 한 변을 직선 ${lineLabel}에 맞추고, 다른 한 변이 점 ${ptLabel}을 지나도록 하여 수선을 바르게 그은 것은 ${['①', '②', '③', '④', '⑤'][correctIdx]}이다.`
      };
    }
  });

  // 묶음 5 - 번호 11, 12 (3단계)
  T.push({
    id: 'w41807',
    name: '한 점을 지나고 주어진 직선에 수직인 직선 찾기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const ptName = R.pick(['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ']);
      const lineName = R.pick(['라', '마', '바']);
      const slopeDeg = R.pick([-35, -25, 25, 35]);
      const rad = (slopeDeg * Math.PI) / 180;
      const cx = 180, cy = 115;
      const ux = Math.cos(rad), uy = Math.sin(rad);
      const nx = -uy, ny = ux;
      // Base line
      const p1 = [Math.round(cx - 85 * ux), Math.round(cy - 85 * uy)];
      const p2 = [Math.round(cx + 85 * ux), Math.round(cy + 85 * uy)];
      // Point ㄱ at offset along normal
      const px = Math.round(cx - 50 * nx - 15 * ux);
      const py = Math.round(cy - 50 * ny - 15 * uy);
      // Foot of perp from P to base line: cx - 15*ux, cy - 15*uy
      const fx = Math.round(cx - 15 * ux);
      const fy = Math.round(cy - 15 * uy);
      // Perp line through P and F
      const q1 = [Math.round(fx - 75 * nx), Math.round(fy - 75 * ny)];
      const q2 = [Math.round(fx + 55 * nx), Math.round(fy + 55 * ny)];
      // Parallel line through P
      const r1 = [Math.round(px - 65 * ux), Math.round(py - 65 * uy)];
      const r2 = [Math.round(px + 85 * ux), Math.round(py + 85 * uy)];
      // Another tilted line through P
      const t1 = [Math.round(px - 60 * ux - 30 * nx), Math.round(py - 60 * uy - 30 * ny)];
      const t2 = [Math.round(px + 60 * ux + 30 * nx), Math.round(py + 60 * uy + 30 * ny)];

      const perm = R.shuffle(['가', '나', '다']);
      const perpLabel = perm[0];
      const paraLabel = perm[1];
      const tiltLabel = perm[2];

      const lines = [
        { p1, p2, label: lineName, lpos: 'right' },
        { p1: q1, p2: q2, label: perpLabel, lpos: 'top' },
        { p1: r1, p2: r2, label: paraLabel, lpos: 'left' },
        { p1: t1, p2: t2, label: tiltLabel, lpos: 'bot' }
      ];
      const pts = [{ x: px, y: py, label: ptName, dot: true, dx: 0, dy: 35 }];
      const rightAngles = [{ v: [fx, fy], p: p2, q: q2, size: 9 }];

      const correct = `직선 ${perpLabel}`;
      const wrongs = [
        `직선 ${paraLabel}`,
        `직선 ${tiltLabel}`,
        `직선 ${lineName}`,
        `직선 ${perpLabel}와 직선 ${paraLabel}`,
        `직선 ${paraLabel}와 직선 ${tiltLabel}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `점 ${ptName}을 지나고 직선 ${lineName}에 수직인 직선을 바르게 그은 것을 고르세요.`,
        figure: { tool: 'drawLineGeoE136H', input: { lines, pts } },
        choices,
        answer,
        solution: `점 ${ptName}을 지나고 직선 ${lineName}${H.josa(lineName, '과와')} 직각으로 만나는 직선은 직선 ${perpLabel}이다.`
      };
    }
  });

  // 묶음 6 - 번호 13, 14, 15, 16, 17, 18 (4단계)
  T.push({
    id: 'w41808',
    name: '여러 직선에서 수선에 대한 설명 중 틀린 것 찾기',
    pages: [13, 14, 15, 16, 17, 18],
    level: 4,
    gen(R) {
      const names = R.pick([
        ['가', '나', '다', '라', '마'],
        ['나', '다', '라', '마', '바'],
        ['가', '다', '라', '마', '바'],
        ['다', '라', '마', '바', '사']
      ]);
      const [H1, H2, V1, V2, V3] = names;
      const variant = R.int(0, 2);
      let lines = [];
      let rightAngles = [];
      let falseStmt = '';
      let trueStmts = [];

      if (variant === 0) {
        // H1, H2 parallel horizontal; V3 vertical (perp to H1, H2); V1, V2 tilted
        lines = [
          { p1: [55, 65], p2: [285, 65], label: H1, lpos: 'left' },
          { p1: [55, 130], p2: [285, 130], label: H2, lpos: 'left' },
          { p1: [135, 30], p2: [75, 165], label: V1, lpos: 'top' },
          { p1: [175, 30], p2: [245, 165], label: V2, lpos: 'top' },
          { p1: [240, 30], p2: [240, 165], label: V3, lpos: 'top' }
        ];
        rightAngles = [
          { v: [240, 65], p: [285, 65], q: [240, 165], size: 8 },
          { v: [240, 130], p: [285, 130], q: [240, 30], size: 8 }
        ];
        trueStmts = [
          `직선 ${H2}에 대한 수선은 $1$개입니다.`,
          `직선 ${H1}에 대한 수선은 직선 ${V3}입니다.`,
          `직선 ${V1}에 대한 수선은 없습니다.`,
          `직선 ${V3}${H.josa(V3, '과와')} 서로 수직인 직선은 $2$개입니다.`
        ];
        const fPool = [
          `직선 ${V3}${H.josa(V3, '과와')} 서로 수직인 직선은 직선 ${H1}뿐입니다.`,
          `직선 ${H2}에 대한 수선은 $2$개입니다.`,
          `직선 ${V2}에 대한 수선은 직선 ${H2}입니다.`
        ];
        falseStmt = R.pick(fPool);
      } else if (variant === 1) {
        // H1 tilted, H2 horizontal; V1, V3 vertical (perp to H2); V2 tilted
        lines = [
          { p1: [55, 55], p2: [285, 95], label: H1, lpos: 'left' },
          { p1: [55, 140], p2: [285, 140], label: H2, lpos: 'left' },
          { p1: [110, 25], p2: [110, 165], label: V1, lpos: 'top' },
          { p1: [165, 25], p2: [215, 165], label: V2, lpos: 'top' },
          { p1: [245, 25], p2: [245, 165], label: V3, lpos: 'top' }
        ];
        rightAngles = [
          { v: [110, 140], p: [285, 140], q: [110, 25], size: 8 },
          { v: [245, 140], p: [285, 140], q: [245, 25], size: 8 }
        ];
        trueStmts = [
          `직선 ${H1}에 대한 수선은 없습니다.`,
          `직선 ${V1}에 대한 수선은 직선 ${H2}입니다.`,
          `직선 ${V3}${H.josa(V3, '과와')} 수직인 직선은 직선 ${H2}입니다.`,
          `직선 ${H2}에 대한 수선은 $2$개입니다.`
        ];
        const fPool = [
          `직선 ${H2}에 대한 수선은 $3$개입니다.`,
          `직선 ${V2}에 대한 수선은 직선 ${H2}입니다.`,
          `직선 ${H1}에 대한 수선은 직선 ${V1}입니다.`
        ];
        falseStmt = R.pick(fPool);
      } else {
        // H1, H2 horizontal; V3 vertical (perp to H1, H2); V1 tilted down-right, V2 perp to V1
        lines = [
          { p1: [55, 60], p2: [285, 60], label: H1, lpos: 'left' },
          { p1: [55, 135], p2: [285, 135], label: H2, lpos: 'left' },
          { p1: [75, 45], p2: [265, 155], label: V1, lpos: 'left' },
          { p1: [195, 25], p2: [115, 163], label: V2, lpos: 'top' },
          { p1: [245, 25], p2: [245, 165], label: V3, lpos: 'top' }
        ];
        rightAngles = [
          { v: [245, 60], p: [285, 60], q: [245, 165], size: 8 },
          { v: [245, 135], p: [285, 135], q: [245, 25], size: 8 },
          { v: [155, 91], p: [265, 155], q: [195, 25], size: 8 }
        ];
        trueStmts = [
          `직선 ${V3}에 대한 수선은 $2$개입니다.`,
          `직선 ${V1}에 대한 수선은 직선 ${V2}입니다.`,
          `직선 ${H1}에 대한 수선은 직선 ${V3}입니다.`,
          `직선 ${H2}${H.josa(H2, '과와')} 수직인 직선은 직선 ${V3}입니다.`
        ];
        const fPool = [
          `직선 ${H1}에 대한 수선은 없습니다.`,
          `직선 ${V2}에 대한 수선은 직선 ${H2}입니다.`,
          `직선 ${V3}에 대한 수선은 $1$개입니다.`
        ];
        falseStmt = R.pick(fPool);
      }

      const { choices, answer } = H.choices(R, falseStmt, trueStmts);
      return {
        question: '그림을 보고 잘못 설명한 것을 고르세요.',
        figure: { tool: 'drawLineGeoE136H', input: { lines, rightAngles } },
        choices,
        answer,
        solution: `두 직선이 직각으로 만날 때 서로 수직이고 한 직선을 다른 직선에 대한 수선이라고 한다. 잘못 설명한 것은 「${falseStmt}」이다.`
      };
    }
  });

  // 묶음 7 - 번호 19, 20 (2단계)
  T.push({
    id: 'w41809',
    name: '서로 수직인 두 직선 찾기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const findNotPerp = R.int(0, 1) === 1;
      const perpPool = [
        [[18, 68, 82, 68], [50, 16, 50, 68]],
        [[22, 62, 50, 22], [50, 22, 84, 46]],
        [[25, 20, 82, 20], [25, 20, 25, 78]],
        [[22, 76, 78, 76], [78, 22, 78, 76]],
        [[18, 50, 82, 50], [50, 18, 50, 82]],
        [[20, 32, 68, 78], [28, 80, 74, 32]]
      ];
      const nonPerpPool = [
        [[20, 20, 64, 78], [42, 49, 84, 49]],
        [[20, 25, 80, 72], [20, 72, 80, 32]],
        [[25, 18, 52, 78], [40, 48, 82, 74]],
        [[18, 72, 60, 22], [18, 72, 82, 72]],
        [[22, 24, 82, 34], [22, 24, 46, 78]]
      ];

      const correctIdx = R.int(0, 4);
      const items = [];
      if (findNotPerp) {
        const perps = R.sample(perpPool, 4);
        const nonPerp = R.pick(nonPerpPool);
        let pIdx = 0;
        for (let i = 0; i < 5; i++) {
          items.push((i === correctIdx ? nonPerp : perps[pIdx++]).map(a => [[a[0], a[1]], [a[2], a[3]]]));
        }
      } else {
        const nonPerps = R.sample(nonPerpPool, 4);
        const perp = R.pick(perpPool);
        let nIdx = 0;
        for (let i = 0; i < 5; i++) {
          items.push((i === correctIdx ? perp : nonPerps[nIdx++]).map(a => [[a[0], a[1]], [a[2], a[3]]]));
        }
      }

      const q = findNotPerp
        ? '다음 중 두 직선이 서로 수직이 아닌 것을 고르세요.'
        : '다음 중 두 직선이 서로 수직인 것을 고르세요.';
      return {
        question: q,
        figure: { tool: 'drawChoicesGridE136H', input: { mode: 'lines', items, cols: 3 } },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: correctIdx + 1,
        solution: findNotPerp
          ? `두 직선이 만나서 이루는 각이 직각이 아닌 것은 ${['①', '②', '③', '④', '⑤'][correctIdx]}이다.`
          : `두 직선이 만나서 이루는 각이 직각인 것은 ${['①', '②', '③', '④', '⑤'][correctIdx]}이다.`
      };
    }
  });

  // 묶음 8 - 번호 21, 22 (2단계)
  T.push({
    id: 'w41810',
    name: '서로 수직인 변이 있는 도형 고르기',
    pages: [21, 22],
    level: 2,
    gen(R) {
      const rightShapes = [
        { pts: [[22, 22], [78, 22], [78, 74], [22, 74]] }, // 직사각형
        { pts: [[22, 22], [78, 22], [62, 74], [22, 74]] }, // 직각사다리꼴 1
        { pts: [[22, 20], [66, 38], [78, 76], [22, 76]] }, // 직각 있는 사각형
        { pts: [[24, 20], [24, 76], [80, 76]] }            // 직각삼각형
      ];
      const nonRightShapes = [
        { pts: [[50, 18], [18, 76], [82, 76]] }, // 예각삼각형
        { pts: [[18, 72], [44, 30], [84, 58]] }, // 둔각삼각형
        { pts: [[30, 24], [70, 24], [84, 76], [16, 76]] }, // 등변사다리꼴
        { pts: [[50, 16], [84, 42], [70, 78], [30, 78], [16, 42]] }, // 오각형
        { pts: [[30, 18], [70, 18], [86, 50], [70, 82], [30, 82], [14, 50]] }, // 육각형
        { pts: [[32, 24], [82, 24], [68, 74], [18, 74]] } // 평행사변형
      ];

      const correctIdx = R.int(0, 4);
      const chosenRight = R.pick(rightShapes);
      const chosenNonRights = R.sample(nonRightShapes, 4);
      const items = [];
      let nPtr = 0;
      for (let i = 0; i < 5; i++) {
        items.push(i === correctIdx ? chosenRight : chosenNonRights[nPtr++]);
      }

      return {
        question: '다음 중 서로 수직인 변이 있는 도형을 고르세요.',
        figure: { tool: 'drawChoicesGridE136H', input: { mode: 'polys', items, cols: 3 } },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: correctIdx + 1,
        solution: `이웃한 두 변이 만나서 이루는 각이 직각인 부분이 있는 도형은 ${['①', '②', '③', '④', '⑤'][correctIdx]}이다.`
      };
    }
  });

  // 묶음 9, 18 - 번호 23, 24, 25 (2단계) & 번호 42 (3단계)
  function makeParallelLinesGen(pages, level) {
    return {
      id: level === 2 ? 'w41811' : 'w41819',
      name: level === 2 ? '서로 평행한 두 직선 고르기' : '평행선 찾기',
      pages,
      level,
      gen(R) {
        const paraPool = [
          [[20, 74, 58, 20], [42, 80, 80, 26]],
          [[20, 34, 80, 34], [20, 66, 80, 66]],
          [[28, 78, 52, 20], [52, 78, 76, 20]],
          [[32, 20, 32, 80], [68, 20, 68, 80]],
          [[20, 28, 76, 56], [24, 52, 80, 80]]
        ];
        const nonParaPool = [
          [[20, 74, 76, 22], [20, 74, 80, 74]],
          [[18, 56, 82, 56], [52, 18, 52, 82]],
          [[18, 24, 80, 52], [20, 72, 80, 72]],
          [[18, 24, 80, 60], [20, 76, 80, 24]],
          [[30, 20, 30, 80], [50, 22, 74, 78]],
          [[22, 72, 78, 22], [22, 28, 80, 66]]
        ];

        const correctIdx = R.int(0, 4);
        const chosenPara = R.pick(paraPool);
        const chosenNonPara = R.sample(nonParaPool, 4);
        const items = [];
        let nPtr = 0;
        for (let i = 0; i < 5; i++) {
          items.push((i === correctIdx ? chosenPara : chosenNonPara[nPtr++]).map(a => [[a[0], a[1]], [a[2], a[3]]]));
        }
        const q = R.pick([
          '두 직선이 서로 평행한 것을 고르세요.',
          '다음 중 평행선을 찾아 고르세요.',
          '서로 만나지 않는 두 직선(평행선)을 고르세요.'
        ]);
        return {
          question: q,
          figure: { tool: 'drawChoicesGridE136H', input: { mode: 'lines', items, cols: 3 } },
          choices: ['①', '②', '③', '④', '⑤'],
          answer: correctIdx + 1,
          solution: `두 직선을 끝없이 늘여도 서로 만나지 않는 평행선은 ${['①', '②', '③', '④', '⑤'][correctIdx]}이다.`
        };
      }
    };
  }

  T.push(makeParallelLinesGen([23, 24, 25], 2));

  // 묶음 10 (번호 26, 4단계) & 묶음 11, 19 (번호 27, 43, 44, 3단계)
  function makeFindParallelPairGen(id, name, pages, level) {
    return {
      id,
      name,
      pages,
      level,
      gen(R) {
        const nameSets = [
          ['가', '나', '다', '라', '마', '바'],
          ['나', '다', '라', '마', '바', '사'],
          ['가', '다', '라', '마', '바', '사']
        ];
        const names = R.pick(nameSets);
        const [H1, H2, V1, V2, V3, V4] = names;
        const variant = R.int(0, 2);
        // Horizontal-ish lines H1, H2 (one horizontal, one slightly tilted so H1 and H2 are NOT parallel)
        // Four vertical-ish lines V1..V4, where exactly one pair is parallel
        const lines = [
          { p1: [55, 65], p2: [295, 65], label: H1, lpos: 'left' },
          { p1: [55, 118], p2: [295, 134], label: H2, lpos: 'left' }
        ];
        let paraPair = [];
        if (variant === 0) {
          // V1 and V3 parallel (tilted right-top to left-bottom), V2 and V4 different slopes
          lines.push({ p1: [110, 25], p2: [75, 165], label: V1, lpos: 'top' });
          lines.push({ p1: [148, 25], p2: [158, 165], label: V2, lpos: 'top' });
          lines.push({ p1: [220, 25], p2: [185, 165], label: V3, lpos: 'top' });
          lines.push({ p1: [262, 25], p2: [280, 165], label: V4, lpos: 'top' });
          paraPair = [V1, V3];
        } else if (variant === 1) {
          // V2 and V4 parallel (vertical), V1 and V3 tilted differently
          lines.push({ p1: [90, 25], p2: [115, 165], label: V1, lpos: 'top' });
          lines.push({ p1: [145, 25], p2: [145, 165], label: V2, lpos: 'top' });
          lines.push({ p1: [215, 25], p2: [185, 165], label: V3, lpos: 'top' });
          lines.push({ p1: [260, 25], p2: [260, 165], label: V4, lpos: 'top' });
          paraPair = [V2, V4];
        } else {
          // V1 and V4 parallel (vertical), V2 and V3 tilted differently
          lines.push({ p1: [90, 25], p2: [90, 165], label: V1, lpos: 'top' });
          lines.push({ p1: [140, 25], p2: [160, 165], label: V2, lpos: 'top' });
          lines.push({ p1: [215, 25], p2: [190, 165], label: V3, lpos: 'top' });
          lines.push({ p1: [265, 25], p2: [265, 165], label: V4, lpos: 'top' });
          paraPair = [V1, V4];
        }

        const correct = `직선 ${paraPair[0]}${H.josa(paraPair[0], '과와')} 직선 ${paraPair[1]}`;
        const allPairs = [
          [H1, H2],
          [V1, V2],
          [V2, V3],
          [V3, V4],
          [V1, V3],
          [V2, V4],
          [V1, V4],
          [H1, V2]
        ];
        const wrongs = [];
        for (const [a, b] of allPairs) {
          if ((a === paraPair[0] && b === paraPair[1]) || (a === paraPair[1] && b === paraPair[0])) continue;
          wrongs.push(`직선 ${a}${H.josa(a, '과와')} 직선 ${b}`);
        }
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '그림에서 서로 평행한 두 직선을 바르게 짝 지은 것을 고르세요.',
          figure: { tool: 'drawLineGeoE136H', input: { lines } },
          choices,
          answer,
          solution: `두 직선을 끝없이 늘여도 만나지 않는 평행선은 ${correct}이다.`
        };
      }
    };
  }

  T.push(makeFindParallelPairGen('w41812', '여러 직선에서 평행선 고르기 (4단계)', [26], 4));
  T.push(makeFindParallelPairGen('w41813', '여러 직선에서 평행선 고르기 (3단계)', [27, 43, 44], 3));

  // 묶음 12 - 번호 28, 29 (4단계)
  T.push({
    id: 'w41814',
    name: '직각 삼각자로 만든 평행선',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const findWrong = false;
      const correctIdx = R.int(0, 4);
      const wr = R.shuffle([{ ok: false, style: 1 }, { ok: false, style: 2 }, { ok: false, style: 1, mirror: true }, { ok: false, style: 2, mirror: true }]);
      const mir = R.int(0, 1) === 1;
      let wi = 0;
      const pics = [0, 1, 2, 3, 4].map(i => i === correctIdx ? { ok: true, mirror: mir } : wr[wi++]);
      return {
        question: '직각 삼각자 두 개를 사용하여 직선 가와 평행한 직선을 바르게 나타낸 것을 고르세요.',
        figure: { tool: 'drawToolMeasureE136H', input: { mode: 'setSquareChoices', type: 'para', items: pics } },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: correctIdx + 1,
        solution: `직각 삼각자 두 개를 맞대어 직선 가와 평행하게 바르게 나타낸 것은 ${['①', '②', '③', '④', '⑤'][correctIdx]}이다.`
      };
    }
  });

  // 묶음 13 - 번호 30, 31, 32, 33, 34, 35, 36, 37 (3단계)
  T.push({
    id: 'w41815',
    name: '평행선 사이의 거리 구하기 (소수·자연수)',
    pages: [30, 31, 32, 33, 34, 35, 36, 37],
    level: 3,
    gen(R) {
      const isVertical = R.int(0, 1) === 1;
      const useDecimal = R.int(0, 1) === 1;
      let dPerp, d1, d2;
      if (useDecimal) {
        const base = R.int(21, 58);
        dPerp = base / 10;
        d1 = (base + R.int(2, 4)) / 10;
        d2 = (base + R.int(5, 9)) / 10;
      } else {
        dPerp = R.int(3, 9);
        d1 = dPerp + R.int(1, 2) * 0.5;
        d2 = dPerp + R.int(2, 4);
      }

      let lines = [];
      let rightAngles = [];
      let dims = [];

      if (isVertical) {
        const perpPos = R.int(0, 2); // 0: top, 1: mid, 2: bot
        lines = [
          { p1: [110, 20], p2: [110, 185] },
          { p1: [230, 20], p2: [230, 185] }
        ];
        if (perpPos === 1) {
          lines.push({ p1: [110, 95], p2: [230, 35] });
          lines.push({ p1: [110, 110], p2: [230, 110] });
          lines.push({ p1: [110, 130], p2: [230, 170] });
          rightAngles = [{ v: [230, 110], p: [110, 110], q: [230, 20], size: 9 }];
          dims = [
            { p1: [110, 95], p2: [230, 35], label: `${d2} cm`, bulge: -18 },
            { p1: [110, 110], p2: [230, 110], label: `${dPerp} cm`, bulge: 16 },
            { p1: [110, 130], p2: [230, 170], label: `${d1} cm`, bulge: 18 }
          ];
        } else if (perpPos === 2) {
          lines.push({ p1: [110, 65], p2: [230, 30] });
          lines.push({ p1: [110, 100], p2: [230, 125] });
          lines.push({ p1: [110, 155], p2: [230, 155] });
          rightAngles = [{ v: [110, 155], p: [230, 155], q: [110, 20], size: 9 }];
          dims = [
            { p1: [110, 65], p2: [230, 30], label: `${d2} cm`, bulge: -18 },
            { p1: [110, 100], p2: [230, 125], label: `${d1} cm`, bulge: -16 },
            { p1: [110, 155], p2: [230, 155], label: `${dPerp} cm`, bulge: 18 }
          ];
        } else {
          lines.push({ p1: [110, 45], p2: [230, 45] });
          lines.push({ p1: [110, 85], p2: [230, 115] });
          lines.push({ p1: [110, 130], p2: [230, 175] });
          rightAngles = [{ v: [230, 45], p: [110, 45], q: [230, 185], size: 9 }];
          dims = [
            { p1: [110, 45], p2: [230, 45], label: `${dPerp} cm`, bulge: -16 },
            { p1: [110, 85], p2: [230, 115], label: `${d1} cm`, bulge: 16 },
            { p1: [110, 130], p2: [230, 175], label: `${d2} cm`, bulge: 18 }
          ];
        }
      } else {
        // Horizontal parallel lines (like Q34)
        lines = [
          { p1: [50, 55], p2: [305, 55], label: '가', lpos: 'left' },
          { p1: [50, 145], p2: [305, 145], label: '나', lpos: 'left' },
          { p1: [105, 55], p2: [105, 145] },
          { p1: [130, 55], p2: [215, 145] },
          { p1: [285, 55], p2: [225, 145] }
        ];
        rightAngles = [{ v: [105, 145], p: [50, 145], q: [105, 55], size: 9 }];
        dims = [
          { p1: [105, 55], p2: [105, 145], label: `${dPerp} cm`, bulge: -18 },
          { p1: [130, 55], p2: [215, 145], label: `${d2} cm`, bulge: -18 },
          { p1: [285, 55], p2: [225, 145], label: `${d1} cm`, bulge: 18 }
        ];
      }

      return {
        question: '평행선 사이의 거리는 몇 $\\text{cm}$인지 수를 쓰세요.',
        figure: { tool: 'drawLineGeoE136H', input: { lines, rightAngles, dims } },
        answer: dPerp,
        solution: `평행선 사이의 거리는 평행선의 한 직선에서 다른 직선에 그은 수선의 길이이므로 $${dPerp}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 14, 15, 16, 17 - 번호 38, 39, 40, 41 (2단계)
  T.push({
    id: 'w41816',
    name: '평행선 사이의 거리 구하기 (여러 선분)',
    pages: [38, 39, 40, 41],
    level: 2,
    gen(R) {
      const style = R.pick([0, 1, 3]);
      const dPerp = R.int(2, 12);
      const d1 = dPerp + R.int(1, 3);
      const d2 = dPerp + R.int(4, 7);

      let lines = [];
      let rightAngles = [];
      let dims = [];

      if (style === 0) {
        // Like Q38: one top vertex, 3 segments down to bottom line
        lines = [
          { p1: [55, 50], p2: [295, 50], label: '가', lpos: 'left' },
          { p1: [55, 145], p2: [295, 145], label: '나', lpos: 'left' },
          { p1: [155, 50], p2: [105, 145] },
          { p1: [155, 50], p2: [155, 145] },
          { p1: [155, 50], p2: [250, 145] }
        ];
        rightAngles = [{ v: [155, 145], p: [55, 145], q: [155, 50], size: 9 }];
        dims = [
          { p1: [155, 50], p2: [105, 145], label: `${d1} cm`, bulge: 18 },
          { p1: [155, 50], p2: [155, 145], label: `${dPerp} cm`, bulge: -18 },
          { p1: [155, 50], p2: [250, 145], label: `${d2} cm`, bulge: -18 }
        ];
      } else if (style === 1) {
        // Like Q39: 3 separate segments across horizontal parallel lines
        lines = [
          { p1: [45, 50], p2: [305, 50] },
          { p1: [45, 145], p2: [305, 145] },
          { p1: [65, 50], p2: [155, 145] },
          { p1: [175, 50], p2: [235, 145] },
          { p1: [265, 50], p2: [265, 145] }
        ];
        rightAngles = [{ v: [265, 50], p: [45, 50], q: [265, 145], size: 9 }];
        dims = [
          { p1: [65, 50], p2: [155, 145], label: `${d2} cm`, bulge: 18 },
          { p1: [175, 50], p2: [235, 145], label: `${d1} cm`, bulge: 18 },
          { p1: [265, 50], p2: [265, 145], label: `${dPerp} cm`, bulge: -20 }
        ];
      } else if (style === 2) {
        // Like Q40: tilted parallel lines (slope -3/4)
        // Line 1 through (120, 95) with direction (4, -3): from (80, 125) to (192, 41)
        // Line 2 through (165, 155) with direction (4, -3): from (133, 179) to (245, 95)
        // Perp segment: (120, 95) to (165, 155) [dx=45, dy=60 -> dot with (4,-3) = 180-180 = 0]
        // Oblique segment: (96, 113) to (197, 131)
        lines = [
          { p1: [76, 128], p2: [196, 38] },
          { p1: [129, 182], p2: [249, 92] },
          { p1: [128, 89], p2: [173, 149] },
          { p1: [92, 116], p2: [197, 131] }
        ];
        rightAngles = [{ v: [173, 149], p: [249, 92], q: [128, 89], size: 9 }];
        dims = [
          { p1: [128, 89], p2: [173, 149], label: `${dPerp} cm`, bulge: 18 },
          { p1: [92, 116], p2: [197, 131], label: `${d1} cm`, bulge: 18 }
        ];
      } else {
        // Like Q41: 4 segments across horizontal parallel lines (2 crossing, 1 perp, 1 slanted)
        lines = [
          { p1: [40, 50], p2: [310, 50] },
          { p1: [40, 145], p2: [310, 145] },
          { p1: [65, 50], p2: [145, 145] },
          { p1: [150, 50], p2: [105, 145] },
          { p1: [195, 50], p2: [195, 145] },
          { p1: [245, 50], p2: [285, 145] }
        ];
        rightAngles = [{ v: [195, 145], p: [40, 145], q: [195, 50], size: 9 }];
        dims = [
          { p1: [65, 50], p2: [145, 145], label: `${d2} cm`, bulge: 18 },
          { p1: [150, 50], p2: [105, 145], label: `${d1} cm`, bulge: -18 },
          { p1: [195, 50], p2: [195, 145], label: `${dPerp} cm`, bulge: -18 },
          { p1: [245, 50], p2: [285, 145], label: `${d1} cm`, bulge: -18 }
        ];
      }

      return {
        question: '평행선 사이의 거리는 몇 $\\text{cm}$인지 수를 쓰세요.',
        figure: { tool: 'drawLineGeoE136H', input: { lines, rightAngles, dims } },
        answer: dPerp,
        solution: `평행선 사이의 거리는 평행한 두 직선 사이에 수직으로 그은 선분의 길이이므로 $${dPerp}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 20 - 번호 45 (3단계)
  T.push({
    id: 'w41817',
    name: '다각형에서 평행한 변 찾기',
    pages: [45],
    level: 3,
    gen(R) {
      const labelSets = [
        ['가', '나', '다', '라'],
        ['나', '다', '라', '마'],
        ['다', '라', '마', '바'],
        ['마', '바', '사', '아'],
        ['사', '아', '자', '차']
      ];
      const [A, B, C, D] = R.pick(labelSets);
      const shapeType = R.int(0, 2); // 0: 사다리꼴(AD // BC), 1: 평행사변형(AB // DC, AD // BC), 2: 세로 사다리꼴(AB // DC)
      let polyPts, ptCoords, targetSide, correctSide;

      if (shapeType === 0) {
        // Trapezoid: top AD (y=45), bottom BC (y=150) -> AD // BC
        polyPts = [[125, 45], [85, 150], [285, 150], [235, 45]];
        ptCoords = [
          { x: 125, y: 45, label: A, dx: -14, dy: -10 },
          { x: 85, y: 150, label: B, dx: -14, dy: 10 },
          { x: 285, y: 150, label: C, dx: 14, dy: 10 },
          { x: 235, y: 45, label: D, dx: 14, dy: -10 }
        ];
        if (R.int(0, 1) === 0) {
          targetSide = `변 ${A}${D}`;
          correctSide = `변 ${B}${C}`;
        } else {
          targetSide = `변 ${B}${C}`;
          correctSide = `변 ${A}${D}`;
        }
      } else if (shapeType === 1) {
        // Parallelogram: AD // BC and AB // DC
        const shift = R.pick([-30, 30]);
        polyPts = [[110 + shift, 45], [110, 150], [260, 150], [260 + shift, 45]];
        ptCoords = [
          { x: 110 + shift, y: 45, label: A, dx: -14, dy: -10 },
          { x: 110, y: 150, label: B, dx: -14, dy: 10 },
          { x: 260, y: 150, label: C, dx: 14, dy: 10 },
          { x: 260 + shift, y: 45, label: D, dx: 14, dy: -10 }
        ];
        const askHoriz = R.int(0, 1) === 0;
        if (askHoriz) {
          targetSide = `변 ${A}${D}`;
          correctSide = `변 ${B}${C}`;
        } else {
          targetSide = `변 ${A}${B}`;
          correctSide = `변 ${D}${C}`;
        }
      } else {
        // Trapezoid with vertical parallel sides: AB (x=105) // DC (x=255)
        polyPts = [[105, 60], [105, 155], [255, 135], [255, 40]];
        ptCoords = [
          { x: 105, y: 60, label: A, dx: -14, dy: -10 },
          { x: 105, y: 155, label: B, dx: -14, dy: 10 },
          { x: 255, y: 135, label: C, dx: 14, dy: 10 },
          { x: 255, y: 40, label: D, dx: 14, dy: -10 }
        ];
        if (R.int(0, 1) === 0) {
          targetSide = `변 ${A}${B}`;
          correctSide = `변 ${D}${C}`;
        } else {
          targetSide = `변 ${D}${C}`;
          correctSide = `변 ${A}${B}`;
        }
      }

      const candidateSides = [
        `변 ${A}${B}`,
        `변 ${B}${C}`,
        `변 ${C}${D}`,
        `변 ${D}${C}`,
        `변 ${A}${D}`,
        `변 ${A}${C}`,
        `변 ${B}${D}`
      ];
      const equiv = (s1, s2) => {
        const a = s1.replace('변 ', '');
        const b = s2.replace('변 ', '');
        return a === b || (a[0] === b[1] && a[1] === b[0]);
      };
      const wrongs = candidateSides.filter(s => !equiv(s, correctSide) && !equiv(s, targetSide));
      const { choices, answer } = H.choices(R, correctSide, wrongs);

      return {
        question: `사각형을 보고 ${targetSide}${H.josa(targetSide, '과와')} 평행한 변을 고르세요.`,
        figure: {
          tool: 'drawQuadGeoE138H',
          input: {
            w: 360,
            h: 190,
            polys: [{ pts: polyPts }],
            pts: ptCoords
          }
        },
        choices,
        answer,
        solution: `마주 보는 변 중에서 끝없이 늘여도 만나지 않는 변을 찾으면 ${targetSide}${H.josa(targetSide, '과와')} 평행한 변은 ${correctSide}이다.`
      };
    }
  });

  // 묶음 20 - 번호 46 (3단계)
  T.push({
    id: 'w41818',
    name: '평행선이 가장 많은 도형 찾기',
    pages: [46],
    level: 3,
    gen(R) {
      const shapeDefs = [
        {
          kind: '삼각형',
          pairs: 0,
          pts: [[35, 12], [8, 68], [62, 68]]
        },
        {
          kind: '사다리꼴',
          pairs: 1,
          pts: [[20, 15], [50, 15], [64, 65], [6, 65]]
        },
        {
          kind: '직사각형',
          pairs: 2,
          pts: [[10, 15], [60, 15], [60, 65], [10, 65]]
        },
        {
          kind: '평행사변형',
          pairs: 2,
          pts: [[22, 15], [64, 15], [48, 65], [6, 65]]
        },
        {
          kind: '정육각형',
          pairs: 3,
          pts: [[20, 12], [50, 12], [65, 40], [50, 68], [20, 68], [5, 40]]
        }
      ];

      const rectOrPara = R.pick([shapeDefs[2], shapeDefs[3]]);
      const fourPool = R.shuffle([shapeDefs[0], shapeDefs[1], rectOrPara, shapeDefs[4]]);
      const labels = R.pick([
        ['가', '나', '다', '라'],
        ['나', '다', '라', '마'],
        ['다', '라', '마', '바']
      ]);

      const askMost = R.int(0, 1) === 1;
      const polys = [];
      const figLabels = [];
      let ansLabel = '';
      let ansPairs = -1;

      for (let i = 0; i < 4; i++) {
        const dx = 12 + i * 82;
        const dy = 15;
        const shiftedPts = fourPool[i].pts.map(([x, y]) => [x + dx, y + dy]);
        polys.push({ pts: shiftedPts });
        figLabels.push({ x: dx + 35, y: dy + 42, text: labels[i] });
        if (askMost && fourPool[i].pairs === 3) {
          ansLabel = labels[i];
          ansPairs = 3;
        }
        if (!askMost && fourPool[i].pairs === 1) {
          ansLabel = labels[i];
          ansPairs = 1;
        }
      }

      const q = askMost
        ? '다음 도형 중 평행선이 가장 많은 도형의 기호를 고르세요.'
        : '다음 도형 중 평행선이 $1$쌍인 도형의 기호를 고르세요.';

      const otherLabels = labels.filter(l => l !== ansLabel);
      const wrongs = [
        ...otherLabels,
        `${otherLabels[0]}, ${otherLabels[1]}`
      ];
      const { choices, answer } = H.choices(R, ansLabel, wrongs);

      return {
        question: q,
        figure: {
          tool: 'drawQuadGeoE138H',
          input: {
            w: 350,
            h: 110,
            polys,
            labels: figLabels
          }
        },
        choices,
        answer,
        solution: askMost
          ? `평행선이 정육각형은 $3$쌍, 직사각형(또는 평행사변형)은 $2$쌍, 사다리꼴은 $1$쌍, 삼각형은 $0$쌍이므로 평행선이 가장 많은 도형은 ${ansLabel}이다.`
          : `마주 보는 한 쌍의 변이 서로 평행한 사다리꼴은 ${ansLabel}이다.`
      };
    }
  });

  // 묶음 18 (번호 42, 3단계)
  T.push(makeParallelLinesGen([42], 3));

  return {
    unit: 'w418',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w418',e)}}
