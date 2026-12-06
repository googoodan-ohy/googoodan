// ---- w304
if(!CALLS['w304']){CALLS['w304']=1;try{
/**
 * drawAnglePartw304(input) : 각의 꼭짓점이나 변을 화살표(㉠)로 가리키는 그림을 그린다.
 * 필드:
 *   - pts: [string, string, string] (점 이름 3개, 예: ['ㄱ','ㄴ','ㄷ'], 두 번째가 꼭짓점)
 *   - target: 'vertex' | 'side1' | 'side2' (화살표가 가리키는 곳)
 *   - deg: number (각의 크기, 35~130)
 *   - rot: number (회전 각도, -20~20)
 *   - mark: string (가리키는 기호, 기본 '㉠')
 * 예시: { "pts": ["ㄱ", "ㄴ", "ㄷ"], "target": "side1", "deg": 35, "rot": 0, "mark": "㉠" }
 */
function drawAnglePartw304(input) {
  const pts = input.pts || ['ㄱ', 'ㄴ', 'ㄷ'];
  const target = input.target || 'side1';
  const deg = input.deg || 38;
  const rot = input.rot || 0;
  const mark = input.mark || '㉠';
  const W = 300, H = 180;
  const vx = 85, vy = 135;
  const L = 140;
  const rad1 = (-deg + rot) * Math.PI / 180;
  const rad2 = rot * Math.PI / 180;
  const x1 = vx + L * Math.cos(rad1), y1 = vy + L * Math.sin(rad1);
  const x2 = vx + L * Math.cos(rad2), y2 = vy + L * Math.sin(rad2);

  const l1x = vx + (L + 16) * Math.cos(rad1), l1y = vy + (L + 16) * Math.sin(rad1) + 5;
  const l2x = vx + (L + 16) * Math.cos(rad2), l2y = vy + (L + 16) * Math.sin(rad2) + 5;
  const lvx = vx - 16, lvy = vy + 6;

  let ax1, ay1, ax2, ay2;
  if (target === 'vertex') {
    ax2 = vx - 4; ay2 = vy - 6;
    ax1 = vx - 34; ay1 = vy - 46;
  } else if (target === 'side1') {
    const mx = vx + L * 0.52 * Math.cos(rad1);
    const my = vy + L * 0.52 * Math.sin(rad1);
    const nx = Math.sin(rad1), ny = -Math.cos(rad1);
    ax2 = mx + nx * 4; ay2 = my + ny * 4;
    ax1 = mx + nx * 42; ay1 = my + ny * 42;
  } else {
    const mx = vx + L * 0.55 * Math.cos(rad2);
    const my = vy + L * 0.55 * Math.sin(rad2);
    const nx = -Math.sin(rad2), ny = Math.cos(rad2);
    ax2 = mx + nx * 4; ay2 = my + ny * 4;
    ax1 = mx + nx * 36; ay1 = my + ny * 36;
  }

  const ang = Math.atan2(ay2 - ay1, ax2 - ax1);
  const ah = 8;
  const p1x = ax2 - ah * Math.cos(ang - 0.45), p1y = ay2 - ah * Math.sin(ang - 0.45);
  const p2x = ax2 - ah * Math.cos(ang + 0.45), p2y = ay2 - ah * Math.sin(ang + 0.45);
  const tx = ax1 - 10 * Math.cos(ang), ty = ay1 - 10 * Math.sin(ang) + 5;

  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">` +
    `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="8" fill="none" stroke="#176E5C" stroke-width="1.5"/>` +
    `<line x1="${vx.toFixed(1)}" y1="${vy.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#1B3A5B" stroke-width="2.2" stroke-linecap="round"/>` +
    `<line x1="${vx.toFixed(1)}" y1="${vy.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#1B3A5B" stroke-width="2.2" stroke-linecap="round"/>` +
    `<text x="${l1x.toFixed(1)}" y="${l1y.toFixed(1)}" font-size="16" fill="#1B3A5B" text-anchor="middle">${pts[0]}</text>` +
    `<text x="${lvx.toFixed(1)}" y="${lvy.toFixed(1)}" font-size="16" fill="#1B3A5B" text-anchor="middle">${pts[1]}</text>` +
    `<text x="${l2x.toFixed(1)}" y="${l2y.toFixed(1)}" font-size="16" fill="#1B3A5B" text-anchor="middle">${pts[2]}</text>` +
    `<line x1="${ax1.toFixed(1)}" y1="${ay1.toFixed(1)}" x2="${ax2.toFixed(1)}" y2="${ay2.toFixed(1)}" stroke="#ED764B" stroke-width="2"/>` +
    `<polygon points="${ax2.toFixed(1)},${ay2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="#ED764B"/>` +
    `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${mark}</text>` +
    `</svg>`;
}

/**
 * drawAngleBox4w304(input) : 상자 안에 가, 나, 다, 라 4개의 각(직각 또는 직각이 아닌 각)을 그린다.
 * 필드:
 *   - items: [{ label: string, deg: number, rot: number }] (4개)
 * 예시: { "items": [{"label":"가","deg":125,"rot":0},{"label":"나","deg":90,"rot":90},{"label":"다","deg":50,"rot":65},{"label":"라","deg":90,"rot":25}] }
 */
function drawAngleBox4w304(input) {
  const items = input.items || [];
  const W = 320, H = 190;
  const pos = [
    { cx: 88, cy: 55, lx: 34, ly: 36 },
    { cx: 235, cy: 55, lx: 180, ly: 36 },
    { cx: 88, cy: 140, lx: 34, ly: 120 },
    { cx: 235, cy: 140, lx: 180, ly: 120 }
  ];
  let body = `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="10" fill="none" stroke="#176E5C" stroke-width="1.5"/>`;
  for (let i = 0; i < items.length && i < 4; i++) {
    const it = items[i];
    const p = pos[i];
    const deg = it.deg;
    const rot = it.rot || 0;
    const L = 36;
    const r1 = (rot - deg / 2) * Math.PI / 180;
    const r2 = (rot + deg / 2) * Math.PI / 180;
    const rm = rot * Math.PI / 180;
    const vx = p.cx - 12 * Math.cos(rm);
    const vy = p.cy - 12 * Math.sin(rm);
    const x1 = vx + L * Math.cos(r1), y1 = vy + L * Math.sin(r1);
    const x2 = vx + L * Math.cos(r2), y2 = vy + L * Math.sin(r2);
    body += `<text x="${p.lx}" y="${p.ly}" font-size="16" font-weight="bold" fill="#1B3A5B">${it.label}</text>`;
    body += `<polyline points="${x1.toFixed(1)},${y1.toFixed(1)} ${vx.toFixed(1)},${vy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="#1B3A5B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const NEW_TOOLS = {
  drawAnglePartw304,
  drawAngleBox4w304
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1, 2 (번호 1~10, 단계 2): 곧은 선과 굽은 선 분류하기
  T.push({
    id: 'w30401',
    name: '곧은 선과 굽은 선 분류하기',
    pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    level: 2,
    gen(R) {
      const labelSets = [
        ['가', '나', '다', '라'],
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['A', 'B', 'C', 'D']
      ];
      const labels = R.pick(labelSets);
      const straightAngles = R.sample([-30, -18, 0, 15, 25, 45, 70, 90], 2);
      const curvedKinds = R.sample(['wave', 'arc', 'curve'], 2);
      const isStraight = R.shuffle([true, true, false, false]);
      let sIdx = 0, cIdx = 0;
      const items = labels.map((lb, i) => {
        if (isStraight[i]) {
          return { label: lb, kind: 'seg', angle: straightAngles[sIdx++], noDots: true };
        } else {
          return { label: lb, kind: curvedKinds[cIdx++], angle: R.pick([-15, 0, 10, 20]), noDots: true };
        }
      });

      const sList = labels.filter((_, i) => isStraight[i]);
      const cList = labels.filter((_, i) => !isStraight[i]);
      const sStr = sList.join(', ');
      const cStr = cList.join(', ');

      const correct = `곧은 선(${sStr}), 굽은 선(${cStr})`;
      const wrongs = [
        `곧은 선(${cStr}), 굽은 선(${sStr})`,
        `곧은 선(${sList[0]}, ${cList[0]}), 굽은 선(${sList[1]}, ${cList[1]})`,
        `곧은 선(${sList[0]}, ${cList[1]}), 굽은 선(${cList[0]}, ${sList[1]})`,
        `곧은 선(${cList[0]}, ${sList[1]}), 굽은 선(${sList[0]}, ${cList[1]})`,
        `곧은 선(${sList[0]}), 굽은 선(${sList[1]}, ${cStr})`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '곧은 선과 굽은 선으로 바르게 분류한 것을 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'lineBox',
            cols: 2,
            items,
            table: ['곧은 선', '굽은 선']
          }
        },
        choices,
        answer,
        solution: `구부러지지 않고 반듯한 곧은 선은 ${sStr}이고, 구부러진 굽은 선은 ${cStr}이다.`
      };
    }
  });

  // 묶음 3 (번호 11~13, 단계 2): 선분, 반직선, 직선 각각 찾기
  T.push({
    id: 'w30402',
    name: '선분, 반직선, 직선 찾기',
    pages: [11, 12, 13],
    level: 2,
    gen(R) {
      const labelSets = [
        ['가', '나', '다'],
        ['ㄱ', 'ㄴ', 'ㄷ'],
        ['A', 'B', 'C']
      ];
      const labels = R.pick(labelSets);
      const rayKind = R.pick(['rayR', 'rayL']);
      const types = R.shuffle(['seg', rayKind, 'line']);
      const angles = R.sample([-20, -10, 0, 15, 25], 3);
      const items = labels.map((lb, i) => ({
        label: lb,
        kind: types[i],
        angle: angles[i]
      }));

      const segLb = labels[types.indexOf('seg')];
      const rayLb = labels[types.indexOf(rayKind)];
      const lineLb = labels[types.indexOf('line')];

      const askOrder = R.pick([
        ['선분', '반직선', '직선'],
        ['선분', '직선', '반직선'],
        ['반직선', '선분', '직선']
      ]);
      const mapLb = { '선분': segLb, '반직선': rayLb, '직선': lineLb };

      const fmt = (a, b, c) => `${askOrder[0]}: ${a}, ${askOrder[1]}: ${b}, ${askOrder[2]}: ${c}`;
      const correct = fmt(mapLb[askOrder[0]], mapLb[askOrder[1]], mapLb[askOrder[2]]);
      const perms = [
        [labels[0], labels[1], labels[2]],
        [labels[0], labels[2], labels[1]],
        [labels[1], labels[0], labels[2]],
        [labels[1], labels[2], labels[0]],
        [labels[2], labels[0], labels[1]],
        [labels[2], labels[1], labels[0]]
      ];
      const wrongs = perms.map(p => fmt(p[0], p[1], p[2])).filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `그림에서 ${askOrder[0]}, ${askOrder[1]}, ${askOrder[2]}을 각각 바르게 찾은 것을 고르세요.`,
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'lineBox',
            cols: 2,
            items
          }
        },
        choices,
        answer,
        solution: `두 점을 곧게 이은 선분은 ${segLb}, 한 점에서 시작하여 한쪽으로 끝없이 늘인 반직선은 ${rayLb}, 양쪽으로 끝없이 늘인 직선은 ${lineLb}이다.`
      };
    }
  });

  // 묶음 4 (번호 14, 단계 3): 선분, 반직선, 직선과 이름 알맞게 짝 짓기 (선 잇기 변형)
  T.push({
    id: 'w30403',
    name: '곧은 선과 이름 짝 짓기',
    pages: [14],
    level: 3,
    gen(R) {
      const ptPairs = [
        ['ㄱ', 'ㄴ'], ['ㄴ', 'ㄷ'], ['ㄷ', 'ㄹ'], ['ㄹ', 'ㅁ'],
        ['ㅁ', 'ㅂ'], ['ㅂ', 'ㅅ'], ['ㅅ', 'ㅇ'], ['ㅇ', 'ㅈ']
      ];
      const [p1, p2] = R.pick(ptPairs);
      const labels = ['(1)', '(2)', '(3)'];
      const rayDir = R.pick(['rayR', 'rayL']);
      const kinds = R.shuffle(['seg', rayDir, 'line']);

      const items = kinds.map((k, i) => ({
        label: labels[i],
        kind: k,
        angle: 0,
        pts: [p1, p2]
      }));

      const nameOf = (k) => {
        if (k === 'seg') return `선분 ${p1}${p2}`;
        if (k === 'line') return `직선 ${p1}${p2}`;
        if (k === 'rayR') return `반직선 ${p1}${p2}`;
        return `반직선 ${p2}${p1}`;
      };

      const n0 = nameOf(kinds[0]);
      const n1 = nameOf(kinds[1]);
      const n2 = nameOf(kinds[2]);

      const fmt = (a, b, c) => `(1) ${a} - (2) ${b} - (3) ${c}`;
      const correct = fmt(n0, n1, n2);
      const perms = [
        [n0, n2, n1],
        [n1, n0, n2],
        [n1, n2, n0],
        [n2, n0, n1],
        [n2, n1, n0]
      ];
      const wrongs = perms.map(p => fmt(p[0], p[1], p[2]));
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '(1), (2), (3)의 도형과 그 이름을 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'lineBox',
            cols: 1,
            items
          }
        },
        choices,
        answer,
        solution: `(1)은 ${n0}, (2)는 ${n1}, (3)은 ${n2}이다.`
      };
    }
  });

  // 묶음 5 (번호 15~17, 단계 2): 선분·반직선·직선의 이름 읽기 (2단계)
  T.push({
    id: 'w30404',
    name: '도형의 이름으로 알맞은 것 고르기',
    pages: [15, 16, 17],
    level: 2,
    gen(R) {
      const ptPairs = [
        ['ㄱ', 'ㄴ'], ['ㄴ', 'ㄷ'], ['ㄷ', 'ㄹ'], ['ㄹ', 'ㅁ'],
        ['ㅁ', 'ㅂ'], ['ㅂ', 'ㅅ'], ['ㅅ', 'ㅇ'], ['ㅇ', 'ㅈ'], ['ㅈ', 'ㅊ']
      ];
      const [p1, p2] = R.pick(ptPairs);
      const kind = R.pick(['seg', 'rayR', 'rayL', 'line']);

      let correct, sol;
      if (kind === 'seg') {
        const ord = R.pick([[p1, p2], [p2, p1]]);
        correct = `선분 ${ord[0]}${ord[1]}`;
        sol = `점 ${p1}과 점 ${p2}을 곧게 이은 선이므로 선분 ${p1}${p2} 또는 선분 ${p2}${p1}이다.`;
      } else if (kind === 'line') {
        const ord = R.pick([[p1, p2], [p2, p1]]);
        correct = `직선 ${ord[0]}${ord[1]}`;
        sol = `선분 ${p1}${p2}을 양쪽으로 끝없이 늘인 곧은 선이므로 직선 ${p1}${p2} 또는 직선 ${p2}${p1}이다.`;
      } else if (kind === 'rayR') {
        correct = `반직선 ${p1}${p2}`;
        sol = `점 ${p1}에서 시작하여 점 ${p2}을 지나 끝없이 늘인 곧은 선이므로 반직선 ${p1}${p2}이다.`;
      } else {
        correct = `반직선 ${p2}${p1}`;
        sol = `점 ${p2}에서 시작하여 점 ${p1}을 지나 끝없이 늘인 곧은 선이므로 반직선 ${p2}${p1}이다.`;
      }

      const pool = [];
      if (kind !== 'seg') pool.push(`선분 ${p1}${p2}`, `선분 ${p2}${p1}`);
      if (kind !== 'line') pool.push(`직선 ${p1}${p2}`, `직선 ${p2}${p1}`);
      if (kind !== 'rayR') pool.push(`반직선 ${p1}${p2}`);
      if (kind !== 'rayL') pool.push(`반직선 ${p2}${p1}`);
      pool.push(`각 ${p1}${p2}`);

      const { choices, answer } = H.choices(R, correct, pool);

      return {
        question: '그림의 도형을 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'singleLine',
            kind,
            pts: [p1, p2]
          }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 6 (번호 18, 단계 3): 반직선의 시작점과 방향에 맞게 읽기 (3단계)
  T.push({
    id: 'w30405',
    name: '반직선을 바르게 읽은 것 고르기',
    pages: [18],
    level: 3,
    gen(R) {
      const ptPairs = [
        ['ㄱ', 'ㄴ'], ['ㄴ', 'ㄷ'], ['ㄷ', 'ㄹ'], ['ㄹ', 'ㅁ'],
        ['ㅁ', 'ㅂ'], ['ㅂ', 'ㅅ'], ['ㅅ', 'ㅇ'], ['ㅇ', 'ㅈ'],
        ['ㅈ', 'ㅊ'], ['ㅊ', 'ㅋ'], ['ㅋ', 'ㅌ'], ['ㅌ', 'ㅍ']
      ];
      const [p1, p2] = R.pick(ptPairs);
      const kind = R.pick(['rayR', 'rayL']);
      const startPt = kind === 'rayR' ? p1 : p2;
      const passPt = kind === 'rayR' ? p2 : p1;

      const correct = `반직선 ${startPt}${passPt}`;
      const wrongs = [
        `반직선 ${passPt}${startPt}`,
        `선분 ${p1}${p2}`,
        `선분 ${p2}${p1}`,
        `직선 ${p1}${p2}`,
        `직선 ${p2}${p1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '다음 도형을 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'singleLine',
            kind,
            pts: [p1, p2]
          }
        },
        choices,
        answer,
        solution: `점 ${startPt}에서 시작하여 점 ${passPt}${H.josa(passPt, '을를')} 지나 끝없이 늘인 곧은 선이므로 반직선 ${startPt}${passPt}이다.`
      };
    }
  });

  // 묶음 7 (번호 19~21, 단계 2): 각 찾기
  T.push({
    id: 'w30406',
    name: '각 찾아 고르기',
    pages: [19, 20, 21],
    level: 2,
    gen(R) {
      const angleKind = R.pick(['acute', 'obtuse', 'right']);
      const angleRot = R.pick([-60, -30, 0, 30, 60, 120, 150]);
      const correctItem = { type: 'angle', kind: angleKind, rot: angleRot };

      const distractorPool = [
        { type: 'angle', kind: 'parallel', rot: R.pick([-20, 0, 30]) },
        { type: 'angle', kind: 'uCurve', rot: R.pick([-20, 0, 20]) },
        { type: 'angle', kind: 'lineCurve', rot: R.pick([0, 90, 180]) },
        { type: 'line', kind: 'wave', angle: R.pick([-10, 0, 15]) },
        { type: 'line', kind: 'arc', angle: R.pick([-15, 0, 20]) },
        { type: 'shape', kind: 'circle' }
      ];
      const wrongItems = R.sample(distractorPool, 4);
      const ansIdx = R.int(0, 4);
      const items = wrongItems.slice();
      items.splice(ansIdx, 0, correctItem);

      return {
        question: '다음 중 각을 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'choices',
            cols: 2,
            items
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `각은 한 점에서 그은 두 반직선으로 이루어진 도형이므로 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 8 (번호 22, 단계 2): 각의 꼭짓점과 변 알아보기
  T.push({
    id: 'w30407',
    name: '각의 구성 요소(꼭짓점, 변) 찾기',
    pages: [22],
    level: 2,
    gen(R) {
      const triPts = [
        ['ㄱ', 'ㄴ', 'ㄷ'], ['ㄴ', 'ㄷ', 'ㄹ'], ['ㄷ', 'ㄹ', 'ㅁ'],
        ['ㄹ', 'ㅁ', 'ㅂ'], ['ㅁ', 'ㅂ', 'ㅅ'], ['ㅂ', 'ㅅ', 'ㅇ'],
        ['ㅅ', 'ㅇ', 'ㅈ'], ['ㅇ', 'ㅈ', 'ㅊ']
      ];
      const pts = R.pick(triPts);
      const [p1, v, p2] = pts;
      const target = R.pick(['vertex', 'side1', 'side2']);
      const deg = R.pick([28, 32, 36, 40]);
      const rot = R.pick([0, 3, 6]);

      let correct, sol;
      if (target === 'vertex') {
        correct = `점 ${v}`;
        sol = `㉠이 가리키는 것은 각의 꼭짓점이므로 점 ${v}이다.`;
      } else if (target === 'side1') {
        correct = `변 ${v}${p1}`;
        sol = `각의 변은 꼭짓점에서 시작하는 반직선이므로 ㉠이 가리키는 것은 변 ${v}${p1}이다.`;
      } else {
        correct = `변 ${v}${p2}`;
        sol = `각의 변은 꼭짓점에서 시작하는 반직선이므로 ㉠이 가리키는 것은 변 ${v}${p2}이다.`;
      }

      const pool = [
        `점 ${v}`,
        `점 ${p1}`,
        `점 ${p2}`,
        `변 ${v}${p1}`,
        `변 ${v}${p2}`,
        `변 ${p1}${v}`,
        `변 ${p2}${v}`,
        `선분 ${v}${p1}`,
        `선분 ${v}${p2}`,
        `삼각형 ${p1}${v}${p2}`
      ].filter(x => x !== correct);

      const { choices, answer } = H.choices(R, correct, pool);

      return {
        question: `각 ${p1}${v}${p2}에서 ㉠이 가리키는 것은 무엇인지 고르세요.`,
        figure: {
          tool: 'drawAnglePartw304',
          input: { pts, target, deg, rot, mark: '㉠' }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 9 (번호 23, 단계 3): 곡선이 포함된 도형과 다각형에서 각의 수 비교하기
  T.push({
    id: 'w30408',
    name: '여러 가지 도형에서 각의 수 비교하기',
    pages: [23],
    level: 3,
    gen(R) {
      const shapePool = [
        { kind: 'sector', angles: 1, desc: '부채꼴 모양(1개)' },
        { kind: 'semicircle', angles: 0, desc: '반원(0개)' },
        { kind: 'tri', angles: 3, desc: '삼각형(3개)' },
        { kind: 'rect', angles: 4, desc: '사각형(4개)' },
        { kind: 'pentagon', angles: 5, desc: '오각형(5개)' },
        { kind: 'hexagon', angles: 6, desc: '육각형(6개)' }
      ];
      const curved = R.pick([shapePool[0], shapePool[1]]);
      const polys = R.sample(shapePool.slice(2), 2);
      const picked = R.shuffle([curved, polys[0], polys[1]]);

      const labels = R.pick([['가', '나', '다'], ['ㄱ', 'ㄴ', 'ㄷ']]);
      const items = picked.map((s, i) => ({ label: labels[i], kind: s.kind }));

      const askMore = R.pick([true, false]);
      const sorted = picked
        .map((s, i) => ({ lb: labels[i], n: s.angles }))
        .sort((a, b) => (askMore ? b.n - a.n : a.n - b.n));

      const correct = sorted.map(x => x.lb).join(', ');
      const perms = [
        [labels[0], labels[1], labels[2]],
        [labels[0], labels[2], labels[1]],
        [labels[1], labels[0], labels[2]],
        [labels[1], labels[2], labels[0]],
        [labels[2], labels[0], labels[1]],
        [labels[2], labels[1], labels[0]]
      ].map(p => p.join(', '));
      const wrongs = perms.filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `각의 수가 ${askMore ? '많은' : '적은'} 도형부터 차례로 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawShapeCountE65H',
          input: {
            mode: 'labeledBox',
            insideLabel: false,
            items
          }
        },
        choices,
        answer,
        solution: `각의 수는 ${labels[0]}: $${picked[0].angles}$개, ${labels[1]}: $${picked[1].angles}$개, ${labels[2]}: $${picked[2].angles}$개이므로 ${askMore ? '많은' : '적은'} 것부터 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 10 (번호 24, 단계 2): 다각형에서 각의 수 비교하기
  T.push({
    id: 'w30409',
    name: '다각형에서 각의 수 비교하기',
    pages: [24],
    level: 2,
    gen(R) {
      const polyPool = [
        { kind: 'tri', angles: 3 },
        { kind: 'rect', angles: 4 },
        { kind: 'pentagon', angles: 5 },
        { kind: 'hexagon', angles: 6 }
      ];
      const picked = R.sample(polyPool, 3);
      const labels = R.pick([['가', '나', '다'], ['ㄱ', 'ㄴ', 'ㄷ']]);
      const items = picked.map((s, i) => ({ label: labels[i], kind: s.kind }));

      const askMore = R.pick([true, false]);
      const sorted = picked
        .map((s, i) => ({ lb: labels[i], n: s.angles }))
        .sort((a, b) => (askMore ? b.n - a.n : a.n - b.n));

      const correct = sorted.map(x => x.lb).join(', ');
      const perms = [
        [labels[0], labels[1], labels[2]],
        [labels[0], labels[2], labels[1]],
        [labels[1], labels[0], labels[2]],
        [labels[1], labels[2], labels[0]],
        [labels[2], labels[0], labels[1]],
        [labels[2], labels[1], labels[0]]
      ].map(p => p.join(', '));
      const wrongs = perms.filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `각의 수가 ${askMore ? '많은' : '적은'} 도형부터 순서대로 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawShapeCountE65H',
          input: {
            mode: 'labeledBox',
            insideLabel: true,
            items
          }
        },
        choices,
        answer,
        solution: `각의 수는 ${labels[0]}: $${picked[0].angles}$개, ${labels[1]}: $${picked[1].angles}$개, ${labels[2]}: $${picked[2].angles}$개이므로 ${askMore ? '많은' : '적은'} 도형부터 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 11 (번호 25, 26, 단계 2): 직각 찾기
  T.push({
    id: 'w30410',
    name: '직각 찾아 고르기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const rightRot = R.pick([0, 45, 90, 135, 180, -45, -90]);
      const nonRightPool = [
        { deg: 35, rot: 0 },
        { deg: 50, rot: 45 },
        { deg: 60, rot: -20 },
        { deg: 115, rot: 0 },
        { deg: 125, rot: -30 },
        { deg: 140, rot: 20 }
      ];
      const wrongs = R.sample(nonRightPool, 4);
      const ansIdx = R.int(0, 4);
      const items = wrongs.slice();
      items.splice(ansIdx, 0, { deg: 90, rot: rightRot });

      return {
        question: '다음 중 직각을 고르세요.',
        figure: {
          tool: 'drawAngleE66H',
          input: {
            mode: 'choices',
            items: items.map(x => ({ a1: x.rot, a2: x.rot + x.deg }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `종이를 반듯하게 두 번 접었을 때 생기는 각인 직각은 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 12 (번호 27, 단계 3): 여러 각 중에서 직각의 개수 구하기
  T.push({
    id: 'w30411',
    name: '직각이 모두 몇 개인지 구하기',
    pages: [27],
    level: 3,
    gen(R) {
      const count = R.int(1, 3);
      const rightRots = R.sample([0, 30, 60, 90, 120, 150, -45], count);
      const nonRightDegs = R.sample([40, 55, 65, 115, 130, 145], 4 - count);
      const nonRightRots = R.sample([0, 25, 60, -25, 90], 4 - count);

      const flags = R.shuffle([
        ...Array(count).fill(true),
        ...Array(4 - count).fill(false)
      ]);

      const labels = R.pick([['가', '나', '다', '라'], ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ']]);
      let rIdx = 0, nIdx = 0;
      const items = labels.map((lb, i) => {
        if (flags[i]) {
          return { label: lb, deg: 90, rot: rightRots[rIdx++] };
        } else {
          return { label: lb, deg: nonRightDegs[nIdx], rot: nonRightRots[nIdx++] };
        }
      });

      const rightLabels = labels.filter((_, i) => flags[i]).join(', ');

      return {
        question: '직각은 모두 몇 개인지 구하세요.',
        figure: {
          tool: 'drawAngleBox4w304',
          input: { items }
        },
        answer: count,
        solution: `직각은 ${rightLabels}이므로 모두 $${count}$개이다.`
      };
    }
  });

  // 묶음 13 (번호 28, 29, 단계 3): 도형에서 직각의 개수 세기
  T.push({
    id: 'w30412',
    name: '도형에서 직각의 개수 찾기',
    pages: [28, 29],
    level: 3,
    gen(R) {
      const shapes = [
        // 사다리꼴 (직각 2개 - 왼쪽 위, 왼쪽 아래)
        { pts: [[100, 35], [270, 80], [270, 150], [100, 150]], ans: 2 },
        // 사다리꼴 (직각 2개 - 오른쪽 위, 오른쪽 아래)
        { pts: [[100, 80], [270, 35], [270, 150], [100, 150]], ans: 2 },
        // 사다리꼴 (직각 2개 - 위쪽 가로, 왼쪽 세로)
        { pts: [[100, 40], [270, 40], [210, 150], [100, 150]], ans: 2 },
        // 오목 오각형 (직각 2개 - 왼쪽 위, 왼쪽 아래)
        { pts: [[100, 35], [240, 35], [160, 90], [270, 150], [100, 150]], ans: 2 },
        // 집 모양 오각형 (직각 3개)
        { pts: [[110, 80], [190, 30], [270, 80], [270, 155], [110, 155]], ans: 2 },
        // 직각 3개인 오각형
        { pts: [[100, 40], [210, 40], [270, 95], [270, 150], [100, 150]], ans: 3 },
        // 직각삼각형 (직각 1개 - 왼쪽 아래)
        { pts: [[110, 35], [270, 150], [110, 150]], ans: 1 },
        // 직각삼각형 (직각 1개 - 오른쪽 위)
        { pts: [[100, 40], [260, 40], [260, 155]], ans: 1 },
        // 직사각형 (직각 4개)
        { pts: [[100, 45], [270, 45], [270, 145], [100, 145]], ans: 4 },
      ];
      const s = R.pick(shapes);
      const fx = R.pick([false, true]), fy = R.pick([false, true]);
      const pts = s.pts.map(([x, y]) => [fx ? 370 - x : x, fy ? 185 - y : y]);

      return {
        question: '다음 도형에서 찾을 수 있는 직각은 모두 몇 개인지 구하세요.',
        figure: {
          tool: 'drawShapeCheckE66H',
          input: {
            mode: 'poly',
            polys: [pts]
          }
        },
        answer: s.ans,
        solution: `도형에서 찾을 수 있는 직각은 모두 $${s.ans}$개이다.`
      };
    }
  });

  // 묶음 14-1 (번호 30, 단계 3): 한 점에서 그은 여러 반직선에서 직각 찾기/아닌 것 찾기
  T.push({
    id: 'w30413',
    name: '여러 반직선이 이루는 각에서 직각이 아닌 것 찾기',
    pages: [30],
    level: 3,
    gen(R) {
      const labelSets = [
        { c: 'ㅇ', r: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'] },
        { c: 'ㅇ', r: ['가', '나', '다', '라', '마', '바'] },
        { c: 'ㅁ', r: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅂ', 'ㅅ'] }
      ];
      const ls = R.pick(labelSets);
      const base = R.pick([0, 15, -15]);
      // angles: 0(ㄴ: 180), 1(ㄷ: 90), 2(ㄱ: 230), 3(ㅂ: 320), 4(ㄹ: 50), 5(ㅁ: 35)
      // perpendicular pairs:
      // (180, 90) -> ㄴ, ㄷ
      // (230, 320) -> ㄱ, ㅂ
      // (320, 50) -> ㅂ, ㄹ
      const angles = [
        180 + base,
        90 + base,
        230 + base,
        320 + base,
        50 + base,
        32 + base
      ];
      const L = ls.r;
      const C = ls.c;

      const rightPairs = [
        [L[0], L[1]],
        [L[2], L[3]],
        [L[3], L[4]]
      ];
      const rightAngles = [];
      for (const [a, b] of rightPairs) {
        rightAngles.push(R.pick([`각 ${a}${C}${b}`, `각 ${b}${C}${a}`]));
      }
      // add one more orientation of one of the right pairs to make 4 right angles
      const extraPair = R.pick(rightPairs);
      const extraCand1 = `각 ${extraPair[0]}${C}${extraPair[1]}`;
      const extraCand2 = `각 ${extraPair[1]}${C}${extraPair[0]}`;
      if (!rightAngles.includes(extraCand1)) rightAngles.push(extraCand1);
      else rightAngles.push(extraCand2);

      const nonRightPairs = [
        [L[3], L[5]],
        [L[1], L[2]],
        [L[0], L[3]],
        [L[4], L[5]],
        [L[1], L[3]]
      ];
      const wp = R.pick(nonRightPairs);
      const wrongAngle = R.pick([`각 ${wp[0]}${C}${wp[1]}`, `각 ${wp[1]}${C}${wp[0]}`]);

      const { choices, answer } = H.choices(R, wrongAngle, rightAngles);

      return {
        question: '그림에서 찾을 수 있는 직각이 아닌 것을 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'rayFan',
            angles,
            centerLabel: C,
            rayLabels: L
          }
        },
        choices,
        answer,
        solution: `${rightAngles.slice(0, 3).join(', ')}은 직각이지만 ${wrongAngle}${H.josa(wrongAngle, '은는')} 직각이 아니다.`
      };
    }
  });

  // 묶음 14-2 (번호 31, 단계 3): 모눈종이 위의 반직선에서 직각 찾기
  T.push({
    id: 'w30414',
    name: '모눈종이 위에서 직각을 바르게 읽은 것 찾기',
    pages: [31],
    level: 3,
    gen(R) {
      const labelSets = [
        { c: 'ㅁ', r: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'] },
        { c: 'ㅇ', r: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'] },
        { c: 'ㅂ', r: ['가', '나', '다', '라'] }
      ];
      const ls = R.pick(labelSets);
      const C = ls.c;
      const L = ls.r;

      // center at (3, 3) on 6x6 grid
      // config choices where exactly one pair is 90 deg
      const configs = [
        {
          // L0=(3,1) up, L1=(1,1) up-left, L2=(1,3) left, L3=(5,5) down-right -> L0 & L2 are 90 deg
          rays: [[3, 1, L[0]], [1, 1, L[1]], [1, 3, L[2]], [5, 5, L[3]]],
          right: [L[0], L[2]],
          others: [[L[0], L[1]], [L[1], L[2]], [L[2], L[3]], [L[0], L[3]], [L[1], L[3]]]
        },
        {
          // L0=(3,1) up, L1=(5,1) up-right, L2=(5,3) right, L3=(1,5) down-left -> L0 & L2 are 90 deg
          rays: [[3, 1, L[0]], [5, 1, L[1]], [5, 3, L[2]], [1, 5, L[3]]],
          right: [L[0], L[2]],
          others: [[L[0], L[1]], [L[1], L[2]], [L[2], L[3]], [L[0], L[3]], [L[1], L[3]]]
        },
        {
          // L0=(1,1) up-left, L1=(5,1) up-right, L2=(5,3) right, L3=(3,5) down -> L0 & L1 are 90 deg, L2 & L3 are 90 deg
          // Wait: let's keep only 1 perpendicular pair: L0=(1,1) up-left, L1=(5,1) up-right (90 deg), L2=(5,4), L3=(2,5)
          rays: [[1, 1, L[0]], [5, 1, L[1]], [5, 4, L[2]], [3, 5, L[3]]],
          right: [L[0], L[1]],
          others: [[L[1], L[2]], [L[2], L[3]], [L[0], L[3]], [L[0], L[2]], [L[1], L[3]]]
        },
        {
          // L0=(3,1) up, L1=(5,2), L2=(4,5), L3=(1,3) left -> L0 & L3 are 90 deg
          rays: [[3, 1, L[0]], [5, 2, L[1]], [2, 5, L[2]], [1, 3, L[3]]],
          right: [L[0], L[3]],
          others: [[L[0], L[1]], [L[1], L[2]], [L[2], L[3]], [L[0], L[2]], [L[1], L[3]]]
        }
      ];
      const cfg = R.pick(configs);
      const ord = R.pick([[cfg.right[0], cfg.right[1]], [cfg.right[1], cfg.right[0]]]);
      const correct = `각 ${ord[0]}${C}${ord[1]}`;
      const wrongs = cfg.others.map(p => `각 ${p[0]}${C}${p[1]}`);

      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '모눈종이를 보고 직각을 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawGridAngleE65H',
          input: {
            mode: 'gridRays',
            cols: 6,
            rows: 6,
            center: [3, 3, C],
            rays: cfg.rays
          }
        },
        choices,
        answer,
        solution: `모눈종이의 가로선과 세로선(또는 대각선)이 수직으로 만나는 각을 찾으면 직각은 ${correct}이다.`
      };
    }
  });

  // 묶음 15 (번호 32, 단계 4): 시계의 두 바늘이 직각을 이루는 시각 구하기 (단답)
  T.push({
    id: 'w30415',
    name: '시계의 두 바늘이 직각을 이루는 시각 구하기',
    pages: [32],
    level: 4,
    gen(R) {
      const ampm = R.pick(['오전', '오후']);
      const isThree = R.pick([true, false]);
      const ans = isThree ? 3 : 9;
      const startH = isThree ? R.pick([1, 2]) : R.pick([6, 7, 8]);
      const endH = isThree ? R.pick([4, 5, 6]) : R.pick([10, 11]);

      return {
        question: `${ampm} $${startH}$시에서 ${ampm} $${endH}$시 사이 중 시계의 긴바늘이 숫자 $12$를 가리킬 때 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 직각인 시각은 ${ampm} 몇 시인지 구하세요.`,
        answer: ans,
        solution: `시계의 긴바늘이 $12$를 가리킬 때 두 바늘이 직각을 이루는 시각은 $3$시와 $9$시이다. 따라서 ${ampm} $${startH}$시에서 ${ampm} $${endH}$시 사이의 시각은 ${ampm} $${ans}$시이다.`
      };
    }
  });

  // 묶음 16 (번호 33, 단계 3): 시계의 두 바늘이 이루는 각이 직각인 시각 고르기
  T.push({
    id: 'w30416',
    name: '두 바늘이 직각을 이루는 시각 고르기',
    pages: [33],
    level: 3,
    gen(R) {
      const mode = R.pick(['single', 'pair']);
      if (mode === 'single') {
        const rightH = R.pick([3, 9]);
        const otherH = R.sample([1, 2, 4, 5, 6, 7, 8, 10, 11], 4);
        const correct = `$${rightH}$시`;
        const wrongs = otherH.map(h => `$${h}$시`);
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '시계의 두 바늘이 이루는 작은 쪽의 각이 직각인 시각을 고르세요.',
          choices,
          answer,
          solution: `긴바늘이 $12$를 가리키고 짧은바늘이 $${rightH}$${rightH === 3 ? '을' : '를'} 가리키는 $${rightH}$시에 두 바늘이 직각을 이룬다.`
        };
      } else {
        const correct = '$3$시, $9$시';
        const pairs = [
          [1, 3], [2, 9], [3, 6], [3, 7], [4, 9], [6, 9], [2, 10], [3, 12], [6, 12]
        ];
        const wrongs = R.sample(pairs, 5).map(([a, b]) => `$${a}$시, $${b}$시`);
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '시계의 두 바늘이 이루는 작은 쪽의 각이 직각인 경우를 모두 짝 지은 것을 고르세요.',
          choices,
          answer,
          solution: '시계의 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 직각인 시각은 $3$시와 $9$시이다.'
        };
      }
    }
  });

  // 묶음 17 (번호 34, 단계 3): 각이 아닌 것 고르기
  T.push({
    id: 'w30417',
    name: '각이 아닌 도형 찾기',
    pages: [34],
    level: 3,
    gen(R) {
      const nonAngles = [
        { type: 'angle', kind: 'parallel', rot: R.pick([-20, 0, 20]) },
        { type: 'angle', kind: 'uCurve', rot: R.pick([-20, 0, 20]) },
        { type: 'angle', kind: 'lineCurve', rot: R.pick([0, 90]) },
        { type: 'line', kind: 'wave', angle: R.pick([-10, 0, 10]) }
      ];
      const validAngles = [
        { type: 'angle', kind: 'acute', rot: R.pick([-45, 0, 45, 90, 135]) },
        { type: 'angle', kind: 'obtuse', rot: R.pick([-30, 0, 30, 120]) },
        { type: 'angle', kind: 'right', rot: R.pick([0, 45, 90, -45]) },
        { type: 'angle', kind: 'acute', rot: R.pick([-90, -15, 60, 150]) }
      ];

      const pickedWrong = R.pick(nonAngles);
      const pickedValid = R.sample(validAngles, 4);
      const ansIdx = R.int(0, 4);
      const items = pickedValid.slice();
      items.splice(ansIdx, 0, pickedWrong);

      return {
        question: '다음 중 각이 아닌 것을 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'choices',
            cols: 3,
            items
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `각은 한 점에서 그은 두 반직선으로 이루어진 도형이다. 두 선이 한 점에서 만나지 않거나 굽은 선이 있는 ${['①', '②', '③', '④', '⑤'][ansIdx]}은 각이 아니다.`
      };
    }
  });

  // 묶음 18 (번호 35, 단계 2): 각을 바르게 읽은 것 고르기 (2단계)
  T.push({
    id: 'w30418',
    name: '각을 바르게 읽은 것 고르기',
    pages: [35],
    level: 2,
    gen(R) {
      const triPts = [
        ['ㄱ', 'ㄴ', 'ㄷ'], ['ㄴ', 'ㄷ', 'ㄹ'], ['ㄷ', 'ㄹ', 'ㅁ'],
        ['ㄹ', 'ㅁ', 'ㅂ'], ['ㅁ', 'ㅂ', 'ㅅ'], ['ㅂ', 'ㅅ', 'ㅇ'],
        ['ㅅ', 'ㅇ', 'ㅈ'], ['ㅇ', 'ㅈ', 'ㅊ'], ['ㅈ', 'ㅊ', 'ㅋ']
      ];
      const [p1, v, p2] = R.pick(triPts);
      const deg = R.pick([38, 45, 55, 65, 110, 120]);
      const rot = R.pick([-15, 0, 15, 30]);

      const useFirst = R.pick([true, false]);
      const correct = useFirst ? `각 ${p1}${v}${p2}` : `각 ${p2}${v}${p1}`;
      const wrongs = [
        `각 ${v}${p1}${p2}`,
        `각 ${v}${p2}${p1}`,
        `각 ${p1}${p2}${v}`,
        `각 ${p2}${p1}${v}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '다음 그림의 각을 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'singleAngle',
            deg,
            rot,
            pts: [p1, v, p2],
            dots: false
          }
        },
        choices,
        answer,
        solution: `각을 읽을 때는 꼭짓점인 ${v}이 가운데에 오도록 읽어야 하므로 각 ${p1}${v}${p2} 또는 각 ${p2}${v}${p1}이다.`
      };
    }
  });

  // 묶음 19 (번호 36, 단계 3): 각을 읽는 두 가지 방법 모두 고르기 (3단계)
  T.push({
    id: 'w30419',
    name: '각을 바르게 읽은 것 두 가지 찾기',
    pages: [36],
    level: 3,
    gen(R) {
      const triPts = [
        ['ㄱ', 'ㄴ', 'ㄷ'], ['ㄴ', 'ㄷ', 'ㄹ'], ['ㄷ', 'ㄹ', 'ㅁ'],
        ['ㄹ', 'ㅁ', 'ㅂ'], ['ㅁ', 'ㅂ', 'ㅅ'], ['ㅅ', 'ㅇ', 'ㅈ'],
        ['ㅇ', 'ㅈ', 'ㅊ'], ['ㅈ', 'ㅊ', 'ㅋ'], ['ㅊ', 'ㅋ', 'ㅌ']
      ];
      const [p1, v, p2] = R.pick(triPts);
      const deg = R.pick([35, 45, 55, 70, 115]);
      const rot = R.pick([-20, -10, 0, 15]);

      const c1 = `각 ${p1}${v}${p2}`;
      const c2 = `각 ${p2}${v}${p1}`;
      const w1 = `각 ${v}${p1}${p2}`;
      const w2 = `각 ${v}${p2}${p1}`;
      const w3 = `각 ${p1}${p2}${v}`;
      const w4 = `각 ${p2}${p1}${v}`;

      const correct = `${c1}, ${c2}`;
      const wrongs = [
        `${c1}, ${w1}`,
        `${c2}, ${w3}`,
        `${w1}, ${w2}`,
        `${w3}, ${w4}`,
        `${c1}, ${w4}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림의 각을 바르게 읽은 것을 모두 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLineAndAngleE65H',
          input: {
            mode: 'singleAngle',
            deg,
            rot,
            pts: [p1, v, p2],
            dots: true
          }
        },
        choices,
        answer,
        solution: `각의 꼭짓점 ${v}이 가운데에 오도록 읽으면 ${c1} 또는 ${c2}이다.`
      };
    }
  });

  return {
    unit: 'w304',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w304',e)}}
