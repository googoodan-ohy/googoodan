// ---- w430
if(!CALLS['w430']){CALLS['w430']=1;try{
function fixPointGrid(q) {
  const f = q.figure;
  if (f && f.input && f.input.botBox) { q.question += '\n' + f.input.botBox.lines.join('\n'); delete f.input.botBox; }
  if (f && f.tool === 'drawGridMoveE154H') {
    const i = f.input;
    [i.prompt, i.prompt2].concat(i.choices || []).forEach(g => ((g && g.polys) || []).forEach(p => { if (p.fill && !/^(#|rgb|none)/.test(p.fill)) p.fill = '#aeddcf'; }));
    if (i.op && i.op.type === 'arrow' && (i.op.dir === 'L' || i.op.dir === 'U') && /밀었을 때의 도형을 고르세요/.test(q.question) && i.prompt2 && !(i.prompt2.polys || []).length && !i.prompt2.cells) { const t = i.prompt; i.prompt = i.prompt2; i.prompt2 = t; }
    return q;
  }
  if (!f || f.tool !== 'drawPointGridE153H') return q;
  const i = f.input;
  if (i.box) {
    const b = i.box.lines || i.box;
    q.question += '\n' + [].concat(b).join('\n');
    delete i.box;
  }
  if (i.frame && !Array.isArray(i.frame)) i.frame = [i.frame.c, i.frame.r, i.frame.c + i.frame.w, i.frame.r + i.frame.h, '분홍'];
  if (i.arrow && i.arrow.c1 !== undefined) i.arrow = { from: [i.arrow.c1, i.arrow.r1], to: [i.arrow.c2, i.arrow.r2] };
  (i.dots || []).forEach(d => { if (d.labelPos === 'bottom') d.labelPos = 'bot'; if (d.circleLabel) { delete d.circleLabel; if (!d.labelPos || d.labelPos === 'top') d.labelPos = 'tr'; } });
  if (i.unitLabel === undefined) delete i.unitLabel;
  return q;
}
function canonShape(g, isCells) {
  const x = Math.min(...g.map(p => p[0])), y = Math.min(...g.map(p => p[1]));
  let a = g.map(p => [p[0] - x, p[1] - y]);
  if (isCells || a.every(p => p.length > 2)) return 'c' + a.map(String).sort().join(';');
  a = a.filter((v, i) => { const u = a[(i + a.length - 1) % a.length], w = a[(i + 1) % a.length]; return (v[0] - u[0]) * (w[1] - u[1]) !== (v[1] - u[1]) * (w[0] - u[0]); });
  return a.map((v, i) => [String(v), String(a[(i + 1) % a.length])].sort().join('~')).sort().join('|');
}
function asym(isCells) {
  return g => {
    const k = new Set();
    let q = g;
    for (let m = 0; m < 2; m++) {
      for (let r = 0; r < 4; r++) { k.add(canonShape(q, isCells)); q = q.map(p => [-p[1], p[0]]); }
      q = q.map(p => [-p[0], p[1]]);
    }
    return k.size === 8;
  };
}
REGISTER((function (H) {
  const T = [];

  function rotPt(p, deg, n) {
    const [x, y] = p;
    if (deg === 90) return [n - y, x];
    if (deg === 180) return [n - x, n - y];
    if (deg === 270) return [y, n - x];
    return [x, y];
  }
  function flipPt(p, dir, n) {
    const [x, y] = p;
    if (dir === 'H') return [n - x, y];
    if (dir === 'V') return [x, n - y];
    return [x, y];
  }
  function trPts(pts, fn) { return pts.map(fn); }
  function rotCell(c, deg, n) {
    const [x, y] = c;
    if (deg === 90) return [n - 1 - y, x];
    if (deg === 180) return [n - 1 - x, n - 1 - y];
    if (deg === 270) return [y, n - 1 - x];
    return [x, y];
  }
  function flipCell(c, dir, n) {
    const [x, y] = c;
    if (dir === 'H') return [n - 1 - x, y];
    if (dir === 'V') return [x, n - 1 - y];
    return [x, y];
  }
  function trCells(cells, fn) {
    return cells.map(fn).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  }
  function keyPts(pts) {
    return canonShape(pts, false);
  }
  function keyCells(cells) {
    return canonShape(cells, true);
  }
  function trBlockPts(pieces, fn) {
    return pieces.map(pc => ({
      color: pc.color,
      pts: pc.pts.map(fn)
    }));
  }

  const ASYM_POLYS_4 = [
    [[1, 0], [3, 0], [3, 1], [2, 1], [2, 4], [0, 4], [0, 3], [1, 3]],
    [[1, 0], [2, 0], [2, 2], [4, 2], [4, 3], [1, 3]],
    [[0, 1], [3, 1], [3, 4], [2, 4], [2, 2], [0, 2]],
    [[1, 1], [4, 1], [4, 2], [2, 2], [2, 4], [1, 4]],
    [[0, 0], [3, 0], [3, 3], [2, 3], [2, 1], [0, 1]],
    [[1, 0], [3, 0], [3, 3], [4, 3], [4, 4], [1, 4]],
    [[0, 1], [2, 1], [2, 0], [3, 0], [3, 4], [0, 4]],
    [[1, 0], [4, 0], [4, 3], [2, 3], [2, 2], [1, 2]]
  ];

  const ASYM_TRIS_4 = [
    [[0, 2], [2, 1], [4, 3]],
    [[1, 0], [4, 2], [2, 4]],
    [[0, 1], [4, 0], [3, 4]],
    [[1, 1], [4, 2], [0, 4]],
    [[0, 0], [4, 1], [1, 3]],
    [[1, 0], [3, 1], [0, 4]],
    [[0, 1], [3, 0], [4, 3]],
    [[1, 1], [4, 0], [3, 4]]
  ];

  const ASYM_CELLS_4 = [
    [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3]],
    [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2], [1, 3]],
    [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]],
    [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2], [1, 3]],
    [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [3, 3]],
    [[0, 1], [1, 1], [1, 2], [2, 2], [3, 2], [3, 3]],
    [[0, 0], [1, 0], [0, 1], [0, 2], [1, 2], [2, 2]],
    [[3, 0], [2, 1], [3, 1], [1, 2], [2, 2], [2, 3]]
  ];

  // 묶음 1 (번호 1, 2) - 2단계
  T.push({
    id: 'w43001',
    name: '모양 조각을 뒤집었을 때의 모양 고르기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const templates = [
        [
          { pts: [[20, 65], [35, 35], [60, 35], [45, 65]], color: '파랑' },
          { pts: [[60, 35], [45, 65], [75, 65]], color: '초록' }
        ],
        [
          { pts: [[25, 35], [50, 35], [60, 50], [50, 65], [25, 65], [15, 50]], color: '노랑' },
          { pts: [[50, 35], [75, 25], [85, 40], [60, 50]], color: '빨강' }
        ],
        [
          { pts: [[20, 30], [55, 30], [55, 65], [20, 65]], color: '파랑' },
          { pts: [[55, 30], [80, 30], [55, 65]], color: '노랑' }
        ],
        [
          { pts: [[30, 30], [65, 30], [80, 55], [45, 55]], color: '초록' },
          { pts: [[30, 30], [45, 55], [15, 55]], color: '분홍' }
        ],
        [
          { pts: [[20, 40], [55, 40], [55, 75], [20, 75]], color: '주황' },
          { pts: [[20, 40], [45, 20], [55, 40]], color: '보라' }
        ]
      ];
      const base = R.pick(templates);
      const dirs = [
        { name: '오른쪽', dir: 'R', fn: p => [100 - p[0], p[1]] },
        { name: '왼쪽', dir: 'L', fn: p => [100 - p[0], p[1]] },
        { name: '위쪽', dir: 'U', fn: p => [p[0], 100 - p[1]] },
        { name: '아래쪽', dir: 'D', fn: p => [p[0], 100 - p[1]] }
      ];
      const d = R.pick(dirs);
      const ansPieces = trBlockPts(base, d.fn);
      const w1 = trBlockPts(base, p => [p[0], p[1]]);
      const w2 = trBlockPts(base, p => [100 - p[0], 100 - p[1]]);
      const w3 = trBlockPts(base, p => [100 - p[1], p[0]]);
      const w4 = trBlockPts(base, p => [p[1], 100 - p[0]]);
      const w5 = trBlockPts(base, d.dir === 'R' || d.dir === 'L' ? (p => [p[0], 100 - p[1]]) : (p => [100 - p[0], p[1]]));

      const pool = [ansPieces, w1, w2, w3, w4, w5];
      const uniq = [];
      const seen = new Set();
      for (const item of pool) {
        const k = JSON.stringify(item);
        if (!seen.has(k)) {
          seen.add(k);
          uniq.push(item);
        }
        if (uniq.length === 5) break;
      }
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const figChoices = idxs.map(i => ({ pieces: uniq[i] }));
      const ans = idxs.indexOf(0) + 1;

      return {
        question: `모양 조각을 ${d.name}으로 뒤집었을 때의 모양을 고르세요.`,
        figure: {
          tool: 'drawShapePatternE154H',
          input: {
            mode: 'blockMove',
            prompt: { pieces: base },
            op: { type: d.dir === 'R' || d.dir === 'L' ? 'flipH' : 'flipV' },
            choices: figChoices
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `모양 조각을 ${d.name}으로 뒤집으면 ${d.dir === 'R' || d.dir === 'L' ? '왼쪽과 오른쪽' : '위쪽과 아래쪽'}이 서로 바뀌므로 알맞은 모양은 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
      };
    }
  });

  // 묶음 2 (번호 3) - 3단계
  T.push({
    id: 'w43002',
    name: '뒤집었을 때 처음 도형과 같은 도형 고르기',
    pages: [3],
    level: 3,
    gen(R) {
      const colors = ['빨강', '파랑', '초록', '노랑', '보라', '주황', '분홍'];
      const mode = R.pick(['UD_same', 'LR_diff']);
      let qText = '';
      let targetShapes = [];
      let otherShapes = [];
      let solText = '';

      if (mode === 'UD_same') {
        const dir = R.pick(['위쪽', '아래쪽']);
        qText = `${dir}으로 뒤집었을 때의 도형이 처음 도형과 같은 것을 고르세요.`;
        targetShapes = ['square', 'rhombus', 'plus'];
        otherShapes = ['tri', 'pentagon', 'heart', 'rightTri', 'trap', 'arrow'];
        solText = `${dir}으로 뒤집었을 때 위아래가 같아 처음 도형과 같은 것을 찾는다.`;
      } else if (mode === 'UD_diff') {
        const dir = R.pick(['위쪽', '아래쪽']);
        qText = `${dir}으로 뒤집었을 때의 도형이 처음 도형과 다른 것을 고르세요.`;
        targetShapes = ['tri', 'pentagon', 'heart', 'rightTri', 'semicircle', 'trapezoid'];
        otherShapes = ['square', 'hexagon', 'plus', 'circle'];
        solText = `${dir}으로 뒤집었을 때 위쪽과 아래쪽 모양이 달라 처음 도형과 달라지는 것을 찾는다.`;
      } else {
        const dir = R.pick(['왼쪽', '오른쪽']);
        qText = `${dir}으로 뒤집었을 때의 도형이 처음 도형과 다른 것을 고르세요.`;
        targetShapes = ['rightTri', 'trap', 'arrow'];
        otherShapes = ['tri', 'pentagon', 'rhombus', 'square', 'heart', 'plus'];
        solText = `${dir}으로 뒤집었을 때 왼쪽과 오른쪽 모양이 달라 처음 도형과 달라지는 것을 찾는다.`;
      }

      const ansShape = R.pick(targetShapes);
      const wrongShapes = R.sample(otherShapes, 4);
      const allShapes = [ansShape, ...wrongShapes];
      const pickedColors = R.sample(colors, 5);
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const geoChoices = idxs.map((i, k) => ({
        shape: allShapes[i],
        color: pickedColors[k]
      }));
      const ans = idxs.indexOf(0) + 1;

      return {
        question: qText,
        figure: {
          tool: 'drawShapePatternE154H',
          input: {
            mode: 'geoChoices',
            choices: geoChoices
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `${solText} 정답은 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
      };
    }
  });

  // 묶음 3 (번호 4) - 4단계
  T.push({
    id: 'w43003',
    name: '뒤집었을 때 모양이 변하지 않는 모양 조각 모두 찾기',
    pages: [4],
    level: 4,
    gen(R) {
      const dir = R.pick(['위쪽', '아래쪽']);
      const symPool = [{ shape: 'square', color: '초록' }, { shape: 'rhombus', color: '주황' }, { shape: 'plus', color: '보라' }];
      const asymPool = [{ shape: 'tri', color: '빨강' }, { shape: 'trap', color: '파랑' }, { shape: 'pentagon', color: '분홍' },
        { shape: 'heart', color: '빨강' }, { shape: 'rightTri', color: '노랑' }];
      const s2 = R.sample(symPool, 2);
      const a2 = R.sample(asymPool, 2);
      const items = R.shuffle([
        { ...s2[0], sym: true },
        { ...s2[1], sym: true },
        { ...a2[0], sym: false },
        { ...a2[1], sym: false }
      ]);
      const labels = ['①', '②', '③', '④'];
      const askSame = R.pick([true, false]);
      const ansLabels = [];
      for (let i = 0; i < 4; i++) {
        if (items[i].sym === askSame) ansLabels.push(labels[i]);
      }
      const correct = ansLabels.join(', ');
      const allPairs = [
        '①, ②', '①, ③', '①, ④', '②, ③', '②, ④', '③, ④'
      ].filter(x => x !== correct);
      const ch = H.choices(R, correct, allPairs);

      return {
        question: `${dir}으로 뒤집었을 때 모양이 ${askSame ? '변하지 않는' : '변하는'} 모양 조각을 모두 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawShapePatternE154H',
          input: {
            mode: 'geoChoices',
            choices: items.map(it => ({ shape: it.shape, color: it.color }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${dir}으로 뒤집으면 모양 조각의 위쪽과 아래쪽이 서로 바뀌므로 모양이 ${askSame ? '변하지 않는' : '변하는'} 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 4 (번호 5) - 3단계
  T.push({
    id: 'w43004',
    name: '모눈종이 색칠 도형을 시계 방향으로 90° 돌리기',
    pages: [5],
    level: 3,
    gen(R) {
      const base = R.pick(ASYM_CELLS_4);
      const deg = R.pick([90, 180]);
      const cAns = trCells(base, c => rotCell(c, deg, 4));
      const cW1 = trCells(base, c => rotCell(c, deg === 90 ? 270 : 90, 4));
      const cW2 = trCells(base, c => rotCell(c, deg === 90 ? 180 : 270, 4));
      const cW3 = trCells(base, c => flipCell(c, 'H', 4));
      const cW4 = trCells(base, c => flipCell(c, 'V', 4));
      const cW5 = trCells(base, c => flipCell(rotCell(c, 90, 4), 'H', 4));

      const pool = [cAns, cW1, cW2, cW3, cW4, cW5, base, trCells(base, c => flipCell(rotCell(c, 90, 4), 'H', 4)), trCells(base, c => flipCell(rotCell(c, 90, 4), 'V', 4))];
      const uniq = [];
      const seen = new Set();
      for (const cells of pool) {
        const k = keyCells(cells);
        if (!seen.has(k)) {
          seen.add(k);
          uniq.push(cells);
        }
        if (uniq.length === 5) break;
      }
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const ans = idxs.indexOf(0) + 1;

      return {
        question: `도형을 시계 방향으로 $${deg}^\\circ$만큼 돌린 도형을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 4, rows: 4, cells: base },
            choices: idxs.map(i => ({ cols: 4, rows: 4, cells: uniq[i] }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `도형을 시계 방향으로 $${deg}^\\circ$만큼 돌렸을 때의 모양은 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
      };
    }
  });

  // 묶음 5 (번호 6) - 4단계
  T.push({
    id: 'w43005',
    name: '모눈종이 도형을 시계 방향으로 90° 돌리기',
    pages: [6],
    level: 4,
    gen(R) {
      const shapes = [...ASYM_POLYS_4, ...ASYM_TRIS_4];
      const base = R.pick(shapes.filter(asym(false)));
      const deg = 90;
      const pAns = trPts(base, p => rotPt(p, deg, 4));
      const pW1 = trPts(base, p => rotPt(p, 180, 4));
      const pW2 = trPts(base, p => rotPt(p, 270, 4));
      const pW3 = trPts(base, p => flipPt(p, 'H', 4));
      const pW4 = trPts(base, p => flipPt(p, 'V', 4));
      const pW5 = trPts(base, p => flipPt(rotPt(p, 90, 4), 'H', 4));

      const pool = [pAns, pW1, pW2, pW3, pW4, pW5];
      const uniq = [];
      const seen = new Set();
      for (const pts of pool) {
        const k = keyPts(pts);
        if (!seen.has(k)) {
          seen.add(k);
          uniq.push(pts);
        }
        if (uniq.length === 5) break;
      }
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const ans = idxs.indexOf(0) + 1;

      return {
        question: `도형을 시계 방향으로 $90^\\circ$만큼 돌린 도형을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
            op: { type: 'rot', deg: 90, cw: true },
            prompt2: { cols: 4, rows: 4, polys: [] },
            choices: idxs.map(i => ({ cols: 4, rows: 4, polys: [{ pts: uniq[i] }] }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `주어진 도형을 시계 방향으로 $90^\\circ$만큼 돌리면 위쪽 부분이 오른쪽으로 이동하므로 ${['①', '②', '③', '④', '⑤'][ans - 1]}이 된다.`
      };
    }
  });

  // 묶음 6 (번호 7, 8) - 3단계
  T.push({
    id: 'w43006',
    name: '도형을 시계 반대 방향으로 90°만큼 돌리기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const base = R.pick(ASYM_POLYS_4.filter(asym(false)));
      const pAns = trPts(base, p => rotPt(p, 270, 4));
      const pW1 = trPts(base, p => rotPt(p, 90, 4));
      const pW2 = trPts(base, p => rotPt(p, 180, 4));
      const pW3 = trPts(base, p => flipPt(p, 'H', 4));
      const pW4 = trPts(base, p => flipPt(p, 'V', 4));
      const pW5 = trPts(base, p => p);

      const pool = [pAns, pW1, pW2, pW3, pW4, pW5];
      const uniq = [];
      const seen = new Set();
      for (const pts of pool) {
        const k = keyPts(pts);
        if (!seen.has(k)) {
          seen.add(k);
          uniq.push(pts);
        }
        if (uniq.length === 5) break;
      }
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const ans = idxs.indexOf(0) + 1;

      return {
        question: `다음 도형을 시계 반대 방향으로 $90^\\circ$만큼 돌렸을 때 생기는 모양을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
            choices: idxs.map(i => ({ cols: 4, rows: 4, polys: [{ pts: uniq[i] }] }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `도형을 시계 반대 방향으로 $90^\\circ$만큼 돌리면 위쪽 부분이 왼쪽으로 이동하므로 ${['①', '②', '③', '④', '⑤'][ans - 1]}이 된다.`
      };
    }
  });

  // 묶음 7 (번호 9, 10) - 4단계
  T.push({
    id: 'w43007',
    name: '시계 방향과 시계 반대 방향으로 180° 돌리기 비교',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const tris = [
        [[0, 4], [2, 0], [4, 4]],
        [[1, 1], [4, 0], [4, 4]],
        [[0, 1], [4, 0], [3, 4]],
        [[0, 0], [4, 2], [1, 4]],
        [[1, 0], [4, 3], [0, 3]],
        [[0, 2], [3, 0], [4, 4]]
      ];
      const base = R.pick(tris.filter(asym(false)));
      const deg = R.pick([180, 90]);
      const pCW = trPts(base, p => rotPt(p, deg, 4));
      const pCCW = trPts(base, p => rotPt(p, deg === 180 ? 180 : 270, 4));
      const pOther1 = trPts(base, p => rotPt(p, deg === 180 ? 90 : 180, 4));
      const pOther2 = trPts(base, p => rotPt(p, deg === 180 ? 270 : 0, 4));
      const pOther3 = trPts(base, p => flipPt(p, 'V', 4));

      const candList = [pCW];
      for (const p of [pCCW, pOther1, pOther2, pOther3, base]) {
        if (!candList.some(c => keyPts(c) === keyPts(p))) candList.push(p);
        if (candList.length === 4) break;
      }
      while (candList.length < 4) {
        candList.push(trPts(base, p => flipPt(rotPt(p, 90 * candList.length, 4), 'H', 4)));
      }
      const order = R.shuffle([0, 1, 2, 3]);
      const labels = ['가', '나', '다', '라'];
      const choicePolys = order.map(i => candList[i]);
      const cwIdx = choicePolys.findIndex(p => keyPts(p) === keyPts(pCW));
      const ccwIdx = choicePolys.findIndex(p => keyPts(p) === keyPts(pCCW));
      const cwLabel = labels[cwIdx];
      const ccwLabel = labels[ccwIdx];
      const isSame = deg === 180 ? '같습니다' : '다릅니다';

      const correct = `㉠ ${cwLabel}, ㉡ ${ccwLabel}, ㉢ ${isSame}`;
      const wrongs = [];
      for (const l1 of labels) {
        for (const l2 of labels) {
          for (const s of ['같습니다', '다릅니다']) {
            const str = `㉠ ${l1}, ㉡ ${l2}, ㉢ ${s}`;
            if (str !== correct) wrongs.push(str);
          }
        }
      }
      const ch = H.choices(R, correct, R.sample(wrongs, 6));

      return {
        question: `도형을 시계 방향으로 $${deg}^\\circ$만큼 돌렸을 때(㉠)와 시계 반대 방향으로 $${deg}^\\circ$만큼 돌렸을 때(㉡)의 도형과 알게 된 점(㉢)에 알맞은 것을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGridTransE165H',
          input: {
            mode: 'gridPromptChoices',
            prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
            op: { type: 'rot', deg, cw: true },
            op2: { type: 'rot', deg, cw: false },
            choices: choicePolys.map(pts => ({ cols: 4, rows: 4, polys: [{ pts }] })),
            choiceLabels: labels,
            boxLines: [
              `시계 방향으로 ${deg}°만큼 돌렸을 때의 도형(㉠)과`,
              `시계 반대 방향으로 ${deg}°만큼 돌렸을 때의 도형(㉡)이`,
              `서로 [㉢] (같습니다, 다릅니다).`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `시계 방향으로 $${deg}^\\circ$만큼 돌린 도형은 ${cwLabel}, 시계 반대 방향으로 $${deg}^\\circ$만큼 돌린 도형은 ${ccwLabel}이므로 두 도형은 서로 ${deg === 180 ? '같다' : '다르다'}.`
      };
    }
  });

  // 묶음 8 (번호 11, 12) - 4단계
  T.push({
    id: 'w43008',
    name: '여러 번 돌린 도형을 보고 처음 도형 찾기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const base = R.pick(ASYM_POLYS_4.filter(asym(false)));
      const count = R.int(5, 15);
      const cw = R.pick([true, false]);
      const dirName = cw ? '시계 방향' : '시계 반대 방향';
      const stepDeg = cw ? (count % 4) * 90 : ((4 - (count % 4)) % 4) * 90;
      const movedPts = trPts(base, p => rotPt(p, stepDeg, 4));

      const pAns = base;
      const pW1 = trPts(base, p => rotPt(p, 90, 4));
      const pW2 = trPts(base, p => rotPt(p, 180, 4));
      const pW3 = trPts(base, p => rotPt(p, 270, 4));
      const pW4 = trPts(base, p => flipPt(p, 'H', 4));

      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const pool = [pAns, pW1, pW2, pW3, pW4];
      const ans = idxs.indexOf(0) + 1;

      return {
        question: `어떤 도형을 ${dirName}으로 $90^\\circ$만큼 $${count}$번 돌렸더니 오른쪽의 움직인 도형과 같아졌습니다. 처음 도형을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 4, rows: 4, polys: [] },
            op: { type: 'arrow', dir: 'R' },
            prompt2: { cols: 4, rows: 4, polys: [{ pts: movedPts }] },
            choices: idxs.map(i => ({ cols: 4, rows: 4, polys: [{ pts: pool[i] }] }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `$90^\\circ$만큼 $4$번 돌리면 처음 도형과 같으므로 $${count}$번 돌린 것은 $${count % 4}$번 돌린 것과 같다. 거꾸로 되돌리면 처음 도형은 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
      };
    }
  });

  // 묶음 9 (번호 13, 14) - 4단계
  T.push({
    id: 'w43009',
    name: '점 ㄱ을 점 ㄴ의 위치로 옮기는 방법 설명하기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const cols = 10, rows = 6;
      const c1 = R.int(1, 3), c2 = R.int(6, 9);
      const r1 = R.int(1, 2), r2 = R.int(4, 5);
      const startLeft = R.pick([true, false]);
      const startTop = R.pick([true, false]);
      const gc = startLeft ? c1 : c2;
      const nc = startLeft ? c2 : c1;
      const gr = startTop ? r1 : r2;
      const nr = startTop ? r2 : r1;

      const dc = Math.abs(nc - gc);
      const dr = Math.abs(nr - gr);
      const hDir = nc > gc ? '오른쪽' : '왼쪽';
      const vDir = nr > gr ? '아래쪽' : '위쪽';
      const oppVDir = vDir === '위쪽' ? '아래쪽' : '위쪽';
      const oppHDir = hDir === '오른쪽' ? '왼쪽' : '오른쪽';

      const orderHV = R.pick([true, false]);
      let boxLine = '';
      let correct = '';
      let wrongs = [];

      if (orderHV) {
        boxLine = `점 ㄱ을 ${hDir}으로 ${dc}칸, [㉠]으로 [㉡]칸 이동합니다.`;
        correct = `㉠ ${vDir}, ㉡ ${dr}`;
        wrongs = [
          `㉠ ${vDir}, ㉡ ${dr + 1}`,
          `㉠ ${oppVDir}, ㉡ ${dr}`,
          `㉠ ${oppVDir}, ㉡ ${dr + 1}`,
          `㉠ ${hDir}, ㉡ ${dc}`,
          `㉠ ${vDir}, ㉡ ${dc}`
        ];
      } else {
        boxLine = `점 ㄱ을 ${vDir}으로 ${dr}칸, [㉠]으로 [㉡]칸 이동합니다.`;
        correct = `㉠ ${hDir}, ㉡ ${dc}`;
        wrongs = [
          `㉠ ${hDir}, ㉡ ${dc + 1}`,
          `㉠ ${oppHDir}, ㉡ ${dc}`,
          `㉠ ${oppHDir}, ㉡ ${dc + 1}`,
          `㉠ ${vDir}, ㉡ ${dr}`,
          `㉠ ${hDir}, ㉡ ${dr}`
        ];
      }

      const ch = H.choices(R, correct, wrongs);

      return {
        question: `점 ㄱ을 어떻게 이동하면 점 ㄴ의 위치로 옮길 수 있는지 설명한 것입니다. ㉠, ㉡에 알맞은 말이나 수가 바르게 짝 지어진 것을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols,
            rows,
            dots: [
              { c: gc, r: gr, label: 'ㄱ', labelPos: 'top' },
              { c: nc, r: nr, label: 'ㄴ', labelPos: 'bottom' }
            ],
            box: [boxLine]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `점 ㄱ을 ${hDir}으로 $${dc}$칸, ${vDir}으로 $${dr}$칸 이동하면 점 ㄴ의 위치로 옮길 수 있다.`
      };
    }
  });

  // 묶음 10 (번호 15, 16) - 3단계
  T.push({
    id: 'w43010',
    name: '점을 이동했을 때의 점 고르기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const cols = 10, rows = 7;
      const gc = R.int(3, 6);
      const gr = R.int(2, 5);
      const dirs = [];
      for (const dc of [-3, -2, 2, 3]) {
        for (const dr of [-2, -1, 1, 2]) {
          if (gc + dc >= 1 && gc + dc <= cols - 1 && gr + dr >= 1 && gr + dr <= rows - 1) {
            dirs.push([dc, dr]);
          }
        }
      }
      const [ansDc, ansDr] = R.pick(dirs);
      const vDir = ansDr < 0 ? '위쪽' : '아래쪽';
      const hDir = ansDc > 0 ? '오른쪽' : '왼쪽';
      const vDist = Math.abs(ansDr);
      const hDist = Math.abs(ansDc);

      const candPts = [[gc + ansDc, gr + ansDr]];
      const otherOffsets = [
        [-ansDc, ansDr],
        [ansDc, -ansDr],
        [ansDc + (ansDc > 0 ? 1 : -1), ansDr],
        [ansDc, ansDr + (ansDr > 0 ? 1 : -1)],
        [-ansDc, -ansDr],
        [ansDr, ansDc]
      ];
      for (const [odc, odr] of otherOffsets) {
        const nc = gc + odc, nr = gr + odr;
        if (nc >= 1 && nc <= cols - 1 && nr >= 1 && nr <= rows - 1) {
          if (!candPts.some(p => p[0] === nc && p[1] === nr) && !(nc === gc && nr === gr)) {
            candPts.push([nc, nr]);
          }
        }
        if (candPts.length === 5) break;
      }
      while (candPts.length < 5) {
        const nc = R.int(1, cols - 1), nr = R.int(1, rows - 1);
        if (!candPts.some(p => p[0] === nc && p[1] === nr) && !(nc === gc && nr === gr)) {
          candPts.push([nc, nr]);
        }
      }

      const labels = ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const dots = [{ c: gc, r: gr, label: 'ㄱ', labelPos: 'top' }];
      idxs.forEach((ptIdx, k) => {
        dots.push({
          c: candPts[ptIdx][0],
          r: candPts[ptIdx][1],
          label: labels[k],
          labelPos: 'bottom'
        });
      });
      const ans = idxs.indexOf(0) + 1;
      const useCm = R.pick([true, false]);
      const U = n => useCm ? `$${n}\\text{ cm}$` : `$${n}$칸`;

      return {
        question: `점 ㄱ을 ${vDir}으로 ${U(vDist)}, ${hDir}으로 ${U(hDist)} 이동한 점을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols,
            rows,
            unitLabel: useCm ? '1 cm' : undefined,
            dots
          }
        },
        choices: ['점 ㄴ', '점 ㄷ', '점 ㄹ', '점 ㅁ', '점 ㅂ'],
        answer: ans,
        solution: `점 ㄱ에서 ${vDir}으로 ${U(vDist)}, ${hDir}으로 ${U(hDist)} 이동한 위치에 있는 점은 점 ${labels[ans - 1]}이다.`
      };
    }
  });

  // 묶음 11 (번호 17, 18) - 2단계
  T.push({
    id: 'w43011',
    name: '점을 어떻게 움직였는지 바르게 설명한 것 고르기',
    pages: [17, 18],
    level: 2,
    gen(R) {
      const isHoriz = R.pick([true, false]);
      const dist = R.int(3, 6);
      const posDir = R.pick([true, false]);
      let cols = 8, rows = 6;
      let c1, r1, c2, r2, dirName, oppDir, otherDir1, otherDir2;

      if (isHoriz) {
        cols = 9; rows = 5;
        r1 = 2; r2 = 2;
        if (posDir) {
          c1 = R.int(1, 2); c2 = c1 + dist;
          dirName = '오른쪽'; oppDir = '왼쪽';
        } else {
          c2 = R.int(1, 2); c1 = c2 + dist;
          dirName = '왼쪽'; oppDir = '오른쪽';
        }
        otherDir1 = '위쪽'; otherDir2 = '아래쪽';
      } else {
        cols = 6; rows = 8;
        c1 = 3; c2 = 3;
        if (posDir) {
          r1 = R.int(1, 2); r2 = r1 + dist;
          dirName = '아래쪽'; oppDir = '위쪽';
        } else {
          r2 = R.int(1, 2); r1 = r2 + dist;
          dirName = '위쪽'; oppDir = '아래쪽';
        }
        otherDir1 = '오른쪽'; otherDir2 = '왼쪽';
      }

      const correct = `점을 ${dirName}으로 $${dist}\\text{ cm}$ 이동했습니다.`;
      const wrongs = [
        `점을 ${oppDir}으로 $${dist}\\text{ cm}$ 이동했습니다.`,
        `점을 ${dirName}으로 $${dist + 1}\\text{ cm}$ 이동했습니다.`,
        `점을 ${oppDir}으로 $${dist + 1}\\text{ cm}$ 이동했습니다.`,
        `점을 ${otherDir1}으로 $${dist}\\text{ cm}$ 이동했습니다.`,
        `점을 ${otherDir2}으로 $${dist}\\text{ cm}$ 이동했습니다.`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `점을 어떻게 움직였는지 바르게 설명한 것을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols,
            rows,
            unitLabel: '1 cm',
            dots: [
              { c: c1, r: r1, tag: '이동 전', tagSide: isHoriz ? 'top' : 'left', tagBg: '#fde8e8', gray: true },
              { c: c2, r: r2, tag: '이동 후', tagSide: isHoriz ? 'top' : 'left', tagBg: '#e8f3ea' }
            ],
            arrow: { c1, r1, c2, r2 }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `이동 전 점에서 이동 후 점까지 ${dirName}으로 모눈 $${dist}$칸만큼 움직였으므로 ${dirName}으로 $${dist}\\text{ cm}$ 이동한 것이다.`
      };
    }
  });

  // 묶음 12 (번호 19, 20) - 3단계
  T.push({
    id: 'w43012',
    name: '도형을 오른쪽이나 왼쪽으로 밀었을 때의 도형 고르기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const shapes = [
        [[1, 0], [2, 0], [2, 2], [4, 3], [4, 4], [1, 4]],
        [[2, 0], [4, 1], [2, 4], [1, 2]],
        [[1, 0], [3, 1], [3, 4], [0, 3]],
        [[0, 1], [2, 0], [4, 2], [1, 4]],
        [[1, 0], [3, 0], [4, 2], [2, 4], [1, 2]]
      ];
      const base = R.pick(shapes.filter(asym(false)));
      const dir = R.pick([
        { name: '오른쪽', code: 'R' },
        { name: '왼쪽', code: 'L' }
      ]);

      const pAns = base;
      const pW1 = trPts(base, p => flipPt(p, 'H', 4));
      const pW2 = trPts(base, p => flipPt(p, 'V', 4));
      const pW3 = trPts(base, p => rotPt(p, 90, 4));
      const pW4 = trPts(base, p => rotPt(p, 180, 4));
      const pW5 = trPts(base, p => rotPt(p, 270, 4));

      const pool = [pAns, pW1, pW2, pW3, pW4, pW5];
      const uniq = [];
      const seen = new Set();
      for (const pts of pool) {
        const k = keyPts(pts);
        if (!seen.has(k)) {
          seen.add(k);
          uniq.push(pts);
        }
        if (uniq.length === 5) break;
      }
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const ans = idxs.indexOf(0) + 1;

      return {
        question: `도형을 ${dir.name}으로 밀었을 때의 도형을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
            op: { type: 'arrow', dir: dir.code },
            prompt2: { cols: 4, rows: 4, polys: [] },
            choices: idxs.map(i => ({ cols: 4, rows: 4, polys: [{ pts: uniq[i] }] }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `도형을 밀면 모양은 변하지 않고 위치만 바뀌므로 처음 도형과 모양이 같은 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
      };
    }
  });

  // 묶음 13 (번호 21, 22) - 3단계
  T.push({
    id: 'w43013',
    name: '도형이나 숫자 카드를 위쪽이나 아래쪽으로 밀기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const dir = R.pick(['위쪽', '아래쪽']);
      const useCard = R.pick([true, false]);

      if (useCard) {
        const digits = ['4', '6', '7', '9'];
        const d = R.pick(digits);
        const cList = [
          { text: d },
          { text: d, flipH: true },
          { text: d, flipV: true },
          { text: d, rot: 90 },
          { text: d, rot: 180 }
        ];
        const idxs = R.shuffle([0, 1, 2, 3, 4]);
        const ans = idxs.indexOf(0) + 1;

        return {
          question: `도형을 ${dir}으로 밀었을 때의 도형을 고르세요.`,
          figure: {
            tool: 'drawCardTransformE153H',
            input: {
              mode: 'cardChoices',
              card: { text: d },
              choices: idxs.map(i => cList[i])
            }
          },
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ans,
          solution: `도형을 ${dir}으로 밀었을 때의 도형은 처음 도형과 모양과 방향이 같으므로 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
        };
      } else {
        const base = R.pick(ASYM_CELLS_4);
        const cAns = base;
        const cW1 = trCells(base, c => flipCell(c, 'H', 4));
        const cW2 = trCells(base, c => flipCell(c, 'V', 4));
        const cW3 = trCells(base, c => rotCell(c, 90, 4));
        const cW4 = trCells(base, c => rotCell(c, 180, 4));
        const cW5 = trCells(base, c => rotCell(c, 270, 4));

        const pool = [cAns, cW1, cW2, cW3, cW4, cW5, base, trCells(base, c => flipCell(rotCell(c, 90, 4), 'H', 4)), trCells(base, c => flipCell(rotCell(c, 90, 4), 'V', 4))];
        const uniq = [];
        const seen = new Set();
        for (const cells of pool) {
          const k = keyCells(cells);
          if (!seen.has(k)) {
            seen.add(k);
            uniq.push(cells);
          }
          if (uniq.length === 5) break;
        }
        const idxs = R.shuffle([0, 1, 2, 3, 4]);
        const ans = idxs.indexOf(0) + 1;

        return {
          question: `도형을 ${dir}으로 밀었을 때의 도형을 고르세요.`,
          figure: {
            tool: 'drawGridMoveE154H',
            input: {
              prompt: { cols: 4, rows: 4, cells: base },
              op: { type: 'arrow', dir: dir === '아래쪽' ? 'D' : 'U' },
              choices: idxs.map(i => ({ cols: 4, rows: 4, cells: uniq[i] }))
            }
          },
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ans,
          solution: `도형을 ${dir}으로 밀어도 모양은 변하지 않으므로 처음 도형과 모양이 같은 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
        };
      }
    }
  });

  // 묶음 14 (번호 23) - 4단계
  T.push({
    id: 'w43014',
    name: '가운데 도형을 왼쪽과 오른쪽으로 밀었을 때의 모양 찾기',
    pages: [23],
    level: 4,
    gen(R) {
      const shapes = [
        [[1, 1], [2, 0], [3, 1], [3, 3], [1, 4]],
        [[1, 0], [3, 1], [3, 4], [1, 3]],
        [[1, 1], [3, 0], [3, 4], [1, 3]],
        [[1, 0], [3, 0], [3, 3], [2, 4], [1, 2]]
      ];
      const base = R.pick(shapes.filter(asym(false)));
      const flipV = trPts(base, p => [p[0], 4 - p[1]]);
      const flipH = trPts(base, p => [4 - p[0], p[1]]);
      const rot180 = trPts(base, p => [4 - p[0], 4 - p[1]]);

      const shift = (pts, dx) => pts.map(p => [p[0] + dx, p[1]]);
      const centerPts = shift(base, 5);

      const candList = [
        [shift(base, 0), centerPts, shift(base, 10)],
        [shift(base, 0), centerPts, shift(flipV, 10)],
        [shift(flipH, 0), centerPts, shift(base, 10)],
        [shift(flipH, 0), centerPts, shift(flipH, 10)],
        [shift(rot180, 0), centerPts, shift(rot180, 10)]
      ];
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const ans = idxs.indexOf(0) + 1;

      return {
        question: `가운데 도형을 왼쪽과 오른쪽으로 $5\\text{ cm}$씩 밀었을 때의 모양을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: {
              cols: 14,
              rows: 4,
              unitLabel: '1 cm',
              polys: [{ pts: centerPts }]
            },
            choices: idxs.map(i => ({
              cols: 14,
              rows: 4,
              polys: candList[i].map(pts => ({ pts }))
            }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `도형을 왼쪽과 오른쪽으로 밀어도 도형의 모양과 방향은 변하지 않으므로 가운데 도형과 똑같은 모양이 양쪽에 그려진 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
      };
    }
  });

  // 묶음 15 (번호 24) - 3단계
  T.push({
    id: 'w43015',
    name: '도형을 한 방향으로 몇 cm 밀었을 때의 모양과 이동 거리',
    pages: [24],
    level: 3,
    gen(R) {
      const shapes = [
        [[1, 2], [2, 1], [4, 2], [4, 4], [1, 4]],
        [[1, 1], [3, 1], [4, 3], [1, 3]],
        [[1, 3], [2, 1], [4, 1], [4, 3]],
        [[1, 1], [4, 2], [3, 4], [1, 4]]
      ];
      const base = R.pick(shapes);
      const dist = R.int(4, 7);
      const goRight = R.pick([true, false]);
      const shift = (pts, dx) => pts.map(p => [p[0] + dx, p[1]]);
      const p1 = goRight ? base : shift(base, dist);
      const p2 = goRight ? shift(base, dist) : base;

      return {
        question: `모눈 한 칸의 크기는 $1\\text{ cm}$입니다. ${goRight ? '왼쪽' : '오른쪽'} 도형을 ${goRight ? '오른쪽' : '왼쪽'}으로 몇 $\\text{cm}$ 밀었는지 구하세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols: 12,
            rows: 5,
            unitLabel: '1 cm',
            polys: [
              { pts: p1, fill: 'rgba(174,221,207,0.4)' },
              { pts: p2, fill: 'rgba(217,240,233,0.7)' }
            ],
            arrow: { c1: goRight ? 4 : 4 + dist - 3, r1: 2, c2: goRight ? 1 + dist : 4, r2: 2 }
          }
        },
        answer: dist,
        solution: `도형의 한 꼭짓점이 ${goRight ? '오른쪽' : '왼쪽'}으로 모눈 $${dist}$칸만큼 이동했으므로 $${dist}\\text{ cm}$ 밀었다.`
      };
    }
  });

  // 묶음 16 (번호 25, 26) - 4단계
  T.push({
    id: 'w43016',
    name: '도형을 두 방향으로 밀었을 때의 이동 거리',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const shapes = [
        [[1, 3], [2, 1], [4, 2], [4, 3]],
        [[1, 2], [4, 1], [4, 3]],
        [[1, 1], [3, 1], [4, 3], [1, 3]]
      ];
      const base = R.pick(shapes);
      const dx = R.int(5, 7);
      const dy = R.int(2, 3);
      const goRight = R.pick([true, false]);
      const goDown = R.pick([true, false]);

      const sx1 = goRight ? 0 : dx;
      const sy1 = goDown ? 0 : dy;
      const sx2 = goRight ? dx : 0;
      const sy2 = goDown ? dy : 0;

      const shift = (pts, x, y) => pts.map(p => [p[0] + x, p[1] + y]);
      const p1 = shift(base, sx1, sy1);
      const p2 = shift(base, sx2, sy2);

      const hDir = goRight ? '오른쪽' : '왼쪽';
      const vDir = goDown ? '아래쪽' : '위쪽';
      const oppH = goRight ? '왼쪽' : '오른쪽';
      const oppV = goDown ? '위쪽' : '아래쪽';

      const correct = `㉠ ${dx}, ㉡ ${dy}`;
      const wrongs = [
        `㉠ ${dx - 2}, ㉡ ${dy}`,
        `㉠ ${dx + 1}, ㉡ ${dy}`,
        `㉠ ${dx}, ㉡ ${dy + 1}`,
        `㉠ ${dx - 1}, ㉡ ${dy + 1}`,
        `㉠ ${dy}, ㉡ ${dx}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `모눈 한 칸의 크기는 $1\\text{ cm}$입니다. 처음 도형을 ${hDir}으로 ㉠$\\text{ cm}$ 밀고 ${vDir}으로 ㉡$\\text{ cm}$ 밀었더니 나중 도형이 되었습니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols: 12,
            rows: 7,
            unitLabel: '1 cm',
            polys: [
              { pts: p1, fill: 'rgba(174,221,207,0.4)' },
              { pts: p2, fill: 'rgba(217,240,233,0.8)' }
            ],
            dots: [
              { c: p1[0][0], r: p1[0][1], tag: '처음', tagSide: 'top', tagBg: '#fde8e8', gray: true },
              { c: p2[0][0], r: p2[0][1], tag: '나중', tagSide: 'bottom', tagBg: '#e8f3ea' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `도형의 같은 꼭짓점끼리 비교하면 ${hDir}으로 $${dx}\\text{ cm}$ 밀고 ${vDir}으로 $${dy}\\text{ cm}$ 밀었음을 알 수 있다.`
      };
    }
  });

  // 묶음 17 (번호 27, 28) - 4단계
  T.push({
    id: 'w43017',
    name: '모눈종이 위 두 도형의 이동 방법 설명하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const shapes = [
        [[1, 1], [4, 3], [3, 4], [1, 4]],
        [[1, 1], [4, 4], [1, 4]],
        [[1, 2], [3, 1], [4, 4], [1, 4]],
        [[1, 1], [3, 1], [4, 4], [2, 4]]
      ];
      const base = R.pick(shapes);
      const dist = R.int(5, 7);
      const shift = (pts, dx) => pts.map(p => [p[0] + dx, p[1]]);
      const pLeft = base;
      const pRight = shift(base, dist);
      const rightToLeft = R.pick([true, false]);

      const fromLabel = rightToLeft ? '나' : '가';
      const toLabel = rightToLeft ? '가' : '나';
      const dirName = rightToLeft ? '왼쪽' : '오른쪽';
      const oppDir = rightToLeft ? '오른쪽' : '왼쪽';

      const askMode = R.pick([1, 2]);
      let boxLine = '';
      let correct = '';
      let wrongs = [];

      if (askMode === 1) {
        boxLine = `${toLabel} 도형은 ${fromLabel} 도형을 [㉠]으로 [㉡] cm만큼 밀어서 이동한 도형입니다.`;
        correct = `㉠ ${dirName}, ㉡ ${dist}`;
        wrongs = [
          `㉠ ${oppDir}, ㉡ ${dist}`,
          `㉠ ${dirName}, ㉡ ${dist - 3}`,
          `㉠ ${oppDir}, ㉡ ${dist - 3}`,
          `㉠ ${dirName}, ㉡ ${dist + 1}`,
          `㉠ ${oppDir}, ㉡ ${dist + 1}`
        ];
      } else {
        boxLine = `${toLabel} 도형은 ${fromLabel} 도형을 ${dirName}으로 [㉠] cm만큼 [㉡] 이동한 것입니다.`;
        correct = `㉠ ${dist}, ㉡ 밀어서`;
        wrongs = [
          `㉠ ${dist}, ㉡ 뒤집어서`,
          `㉠ ${dist - 3}, ㉡ 밀어서`,
          `㉠ ${dist - 3}, ㉡ 뒤집어서`,
          `㉠ ${dist + 1}, ㉡ 밀어서`,
          `㉠ ${dist + 1}, ㉡ 뒤집어서`
        ];
      }

      const ch = H.choices(R, correct, wrongs);

      return {
        question: `도형의 이동 방법을 설명하려고 합니다. ㉠, ㉡에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols: 12,
            rows: 5,
            unitLabel: '1 cm',
            polys: [
              { pts: pLeft, fill: 'rgba(174,221,207,0.4)' },
              { pts: pRight, fill: 'rgba(174,221,207,0.4)' }
            ],
            dots: [
              { c: 2, r: 3, label: '가', color: 'transparent' },
              { c: 2 + dist, r: 3, label: '나', color: 'transparent' }
            ],
            box: [boxLine]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${toLabel} 도형은 ${fromLabel} 도형과 모양이 같고 ${dirName}으로 모눈 $${dist}$칸만큼 옮겨졌으므로 ${dirName}으로 $${dist}\\text{ cm}$만큼 밀어서 이동한 것이다.`
      };
    }
  });

  // 묶음 18 (번호 29, 30) - 4단계
  T.push({
    id: 'w43018',
    name: '도형을 왼쪽이나 오른쪽으로 뒤집은 모양 고르기',
    pages: [29, 30],
    level: 4,
    gen(R) {
      const shapes = [
        [[1, 1], [3, 1], [2, 3], [1, 3]],
        [[1, 1], [3, 2], [3, 3], [0, 3]],
        [[1, 0], [3, 1], [3, 4], [1, 4]],
        [[0, 1], [3, 0], [2, 3], [0, 3]],
        [[1, 1], [4, 1], [3, 4], [1, 3]]
      ];
      const base = R.pick(shapes.filter(asym(false)));
      const dir = R.pick([
        { name: '오른쪽', code: 'R', axis: 'H' },
        { name: '왼쪽', code: 'L', axis: 'H' },
        { name: '위쪽', code: 'U', axis: 'V' },
        { name: '아래쪽', code: 'D', axis: 'V' }
      ]);

      const pAns = trPts(base, p => flipPt(p, dir.axis, 4));
      const pW1 = base;
      const pW2 = trPts(base, p => flipPt(p, dir.axis === 'H' ? 'V' : 'H', 4));
      const pW3 = trPts(base, p => rotPt(p, 90, 4));
      const pW4 = trPts(base, p => rotPt(p, 180, 4));
      const pW5 = trPts(base, p => rotPt(p, 270, 4));

      const pool = [pAns, pW1, pW2, pW3, pW4, pW5];
      const uniq = [];
      const seen = new Set();
      for (const pts of pool) {
        const k = keyPts(pts);
        if (!seen.has(k)) {
          seen.add(k);
          uniq.push(pts);
        }
        if (uniq.length === 5) break;
      }
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const ans = idxs.indexOf(0) + 1;

      return {
        question: `도형을 ${dir.name}으로 뒤집었을 때의 모양을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
            op: { type: 'flip', dir: dir.code },
            prompt2: { cols: 4, rows: 4, polys: [] },
            choices: idxs.map(i => ({ cols: 4, rows: 4, polys: [{ pts: uniq[i] }] }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `도형을 ${dir.name}으로 뒤집으면 도형의 ${dir.axis === 'H' ? '왼쪽과 오른쪽' : '위쪽과 아래쪽'}이 서로 바뀌므로 ${['①', '②', '③', '④', '⑤'][ans - 1]}이 된다.`
      };
    }
  });

  // 묶음 19 (번호 31, 32) - 3단계
  T.push({
    id: 'w43019',
    name: '도형이나 수 카드를 여러 번 뒤집었을 때의 모양 고르기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const useCard = R.pick([true, false]);
      const count = R.int(2, 7);
      const isOdd = count % 2 === 1;
      const dir = R.pick([
        { name: '위쪽', axis: 'V' },
        { name: '아래쪽', axis: 'V' },
        { name: '왼쪽', axis: 'H' },
        { name: '오른쪽', axis: 'H' }
      ]);

      if (useCard) {
        const nums = ['47', '25', '36', '59', '74', '62', '95'];
        const num = R.pick(nums);
        const revNum = num.split('').reverse().join('');

        const ansCard = !isOdd
          ? { text: num }
          : dir.axis === 'V'
            ? { text: num, flipV: true }
            : { text: num, flipH: true };

        const allCards = [
          { text: num },
          { text: revNum },
          { text: num, flipV: true },
          { text: num, flipH: true },
          { text: num, rot: 180 },
          { text: revNum, flipV: true }
        ];
        const keyCard = c => `${c.text}|${!!c.flipH}|${!!c.flipV}|${c.rot || 0}`;
        const uniq = [ansCard];
        const seen = new Set([keyCard(ansCard)]);
        for (const c of allCards) {
          const k = keyCard(c);
          if (!seen.has(k)) {
            seen.add(k);
            uniq.push(c);
          }
          if (uniq.length === 5) break;
        }
        const idxs = R.shuffle([0, 1, 2, 3, 4]);
        const ans = idxs.indexOf(0) + 1;

        return {
          question: `수 카드를 ${dir.name}으로 $${count}$번 뒤집었을 때의 모양을 고르세요.`,
          figure: {
            tool: 'drawCardTransformE153H',
            input: {
              mode: 'cardChoices',
              card: { text: num },
              choices: idxs.map(i => uniq[i])
            }
          },
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ans,
          solution: `같은 방향으로 짝수 번 뒤집으면 처음과 같고, 홀수 번 뒤집으면 $1$번 뒤집은 것과 같으므로 정답은 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
        };
      } else {
        const base = R.pick(ASYM_POLYS_4.filter(asym(false)));
        const pAns = isOdd ? trPts(base, p => flipPt(p, dir.axis, 4)) : base;
        const pW1 = isOdd ? base : trPts(base, p => flipPt(p, dir.axis, 4));
        const pW2 = trPts(base, p => flipPt(p, dir.axis === 'V' ? 'H' : 'V', 4));
        const pW3 = trPts(base, p => rotPt(p, 90, 4));
        const pW4 = trPts(base, p => rotPt(p, 180, 4));
        const pW5 = trPts(base, p => rotPt(p, 270, 4));

        const pool = [pAns, pW1, pW2, pW3, pW4, pW5];
        const uniq = [];
        const seen = new Set();
        for (const pts of pool) {
          const k = keyPts(pts);
          if (!seen.has(k)) {
            seen.add(k);
            uniq.push(pts);
          }
          if (uniq.length === 5) break;
        }
        const idxs = R.shuffle([0, 1, 2, 3, 4]);
        const ans = idxs.indexOf(0) + 1;

        return {
          question: `도형을 ${dir.name}으로 $${count}$번 뒤집었을 때의 도형을 고르세요.`,
          figure: {
            tool: 'drawGridMoveE154H',
            input: {
              prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
              choices: idxs.map(i => ({ cols: 4, rows: 4, polys: [{ pts: uniq[i] }] }))
            }
          },
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ans,
          solution: `도형을 ${dir.name}으로 $2$번씩 뒤집을 때마다 처음 도형과 같아지므로 $${count}$번 뒤집은 도형은 ${isOdd ? '$1$번 뒤집은' : '처음'} 도형과 같은 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
        };
      }
    }
  });

  // 묶음 20 (번호 33, 34) - 4단계
  T.push({
    id: 'w43020',
    name: '뒤집어서 오른쪽 도형이 되는 방향 모두 고르기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const shapes = [
        [[1, 0], [3, 0], [3, 1], [2, 1], [2, 2], [3, 2], [3, 3], [2, 3], [2, 4], [1, 4]],
        [[0, 2], [2, 0], [4, 2], [4, 4], [2, 4], [2, 2]],
        ...ASYM_TRIS_4,
        ...ASYM_POLYS_4
      ];
      const base = R.pick(shapes.filter(asym(false)));
      const axis = R.pick(['H', 'V']);
      const target = trPts(base, p => flipPt(p, axis, 4));

      const correct = axis === 'H' ? '왼쪽, 오른쪽' : '위쪽, 아래쪽';
      const wrongs = [
        axis === 'H' ? '위쪽, 아래쪽' : '왼쪽, 오른쪽',
        '위쪽, 왼쪽',
        '위쪽, 오른쪽',
        '아래쪽, 왼쪽',
        '아래쪽, 오른쪽'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `왼쪽 도형을 어느 방향으로 뒤집으면 오른쪽 도형이 되는지 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
            op: { type: 'arrow', dir: 'R' },
            prompt2: { cols: 4, rows: 4, polys: [{ pts: target }] }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `왼쪽 도형의 ${axis === 'H' ? '왼쪽과 오른쪽' : '위쪽과 아래쪽'}이 서로 바뀌었으므로 ${correct}으로 뒤집은 것이다.`
      };
    }
  });

  // 묶음 21 (번호 35) - 4단계
  T.push({
    id: 'w43021',
    name: '뒤집었을 때 처음 도형과 같은 도형의 개수 구하기',
    pages: [35],
    level: 4,
    gen(R) {
      const symH = [
        [[0, 0], [4, 0], [4, 1], [3, 1], [3, 3], [4, 3], [4, 4], [0, 4], [0, 3], [1, 3], [1, 1], [0, 1]],
        [[2, 0], [4, 2], [2, 4], [0, 2]],
        [[1, 0], [3, 0], [4, 4], [0, 4]],
        [[2, 0], [4, 3], [3, 3], [3, 4], [1, 4], [1, 3], [0, 3]]
      ];
      const asymH = [
        [[0, 0], [2, 2], [3, 1], [4, 1], [4, 3], [2, 3], [2, 4], [0, 4]],
        [[2, 1], [3, 1], [3, 3], [1, 3], [1, 4], [0, 4], [0, 2], [2, 2]],
        [[1, 0], [4, 0], [4, 2], [2, 2], [2, 4], [1, 4]],
        [[0, 1], [3, 0], [4, 3], [1, 4]]
      ];

      const k = R.int(1, 3);
      const pickedSym = R.sample(symH, k);
      const pickedAsym = R.sample(asymH, 4 - k);
      const allPolys = R.shuffle([...pickedSym, ...pickedAsym]);
      const dirName = R.pick(['오른쪽', '왼쪽']);

      return {
        question: `${dirName}으로 뒤집었을 때 생기는 모양이 처음 도형과 같은 도형은 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawGridTransE165H',
          input: {
            mode: 'gridGroup',
            cols: 2,
            items: allPolys.map(pts => ({ cols: 4, rows: 4, polys: [{ pts }] }))
          }
        },
        answer: k,
        solution: `${dirName}으로 뒤집었을 때 왼쪽과 오른쪽 모양이 똑같아서 처음 도형과 같은 도형은 모두 $${k}$개이다.`
      };
    }
  });

  // 묶음 22 (번호 36, 37) - 4단계
  T.push({
    id: 'w43022',
    name: '도형을 시계 방향이나 시계 반대 방향으로 270° 돌리기',
    pages: [36, 37],
    level: 4,
    gen(R) {
      const shapes = [
        [[2, 0], [4, 0], [4, 2], [2, 2], [2, 4], [0, 4], [0, 3], [1, 3], [1, 1], [2, 1]],
        [[2, 0], [4, 2], [3, 2], [3, 4], [0, 2], [1, 0]],
        ...ASYM_POLYS_4
      ];
      const base = R.pick(shapes.filter(asym(false)));
      const cw = R.pick([true, false]);
      const dirName = cw ? '시계 방향' : '시계 반대 방향';
      const effDeg = cw ? 270 : 90;

      const pAns = trPts(base, p => rotPt(p, effDeg, 4));
      const pW1 = trPts(base, p => rotPt(p, cw ? 90 : 270, 4));
      const pW2 = trPts(base, p => rotPt(p, 180, 4));
      const pW3 = trPts(base, p => flipPt(p, 'H', 4));
      const pW4 = trPts(base, p => flipPt(p, 'V', 4));
      const pW5 = trPts(base, p => flipPt(rotPt(p, 90, 4), 'H', 4));

      const pool = [pAns, pW1, pW2, pW3, pW4, pW5];
      const uniq = [];
      const seen = new Set();
      for (const pts of pool) {
        const k = keyPts(pts);
        if (!seen.has(k)) {
          seen.add(k);
          uniq.push(pts);
        }
        if (uniq.length === 5) break;
      }
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const ans = idxs.indexOf(0) + 1;

      return {
        question: `주어진 도형을 ${dirName}으로 $270^\\circ$만큼 돌린 도형을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
            choices: idxs.map(i => ({ cols: 4, rows: 4, polys: [{ pts: uniq[i] }] }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `도형을 ${dirName}으로 $270^\\circ$만큼 돌린 도형은 반대 방향으로 $90^\\circ$만큼 돌린 도형과 같으므로 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
      };
    }
  });

  // 묶음 23 (번호 38, 39) - 4단계
  T.push({
    id: 'w43023',
    name: '돌린 도형을 보고 시계 방향과 시계 반대 방향의 각도 구하기',
    pages: [38, 39],
    level: 4,
    gen(R) {
      const shapes = [
        [[0, 3], [2, 1], [3, 1], [4, 4]],
        [[1, 0], [4, 3], [2, 4], [0, 3]],
        ...ASYM_TRIS_4
      ];
      const base = R.pick(shapes.filter(asym(false)));
      const cwDeg = R.pick([90, 180, 270]);
      const ccwDeg = 360 - cwDeg;
      const rotated = trPts(base, p => rotPt(p, cwDeg, 4));

      const askSingle = R.pick([0, 1, 2]);
      if (askSingle === 1) {
        return {
          question: `왼쪽 도형을 시계 방향으로 몇 도($^\\circ$)만큼 돌리면 오른쪽 도형과 같아지는지 구하세요.`,
          figure: {
            tool: 'drawGridShapeE153H',
            input: {
              mode: 'two',
              leftG: { cols: 4, rows: 4, polys: [{ pts: base, fill: 'rgba(174,221,207,0.5)' }] },
              rightG: { cols: 4, rows: 4, polys: [{ pts: rotated, fill: 'rgba(174,221,207,0.5)' }] }
            }
          },
          answer: cwDeg,
          solution: `왼쪽 도형을 시계 방향으로 $${cwDeg}^\\circ$만큼 돌리면 오른쪽 도형과 같아진다.`
        };
      } else if (askSingle === 2) {
        return {
          question: `왼쪽 도형을 시계 반대 방향으로 몇 도($^\\circ$)만큼 돌리면 오른쪽 도형과 같아지는지 구하세요.`,
          figure: {
            tool: 'drawGridShapeE153H',
            input: {
              mode: 'two',
              leftG: { cols: 4, rows: 4, polys: [{ pts: base, fill: 'rgba(174,221,207,0.5)' }] },
              rightG: { cols: 4, rows: 4, polys: [{ pts: rotated, fill: 'rgba(174,221,207,0.5)' }] }
            }
          },
          answer: ccwDeg,
          solution: `왼쪽 도형을 시계 반대 방향으로 $${ccwDeg}^\\circ$만큼 돌리면 오른쪽 도형과 같아진다.`
        };
      } else {
        const correct = `㉠ ${cwDeg}, ㉡ ${ccwDeg}`;
        const wrongs = [
          `㉠ ${ccwDeg}, ㉡ ${cwDeg}`,
          `㉠ 90, ㉡ 90`,
          `㉠ 180, ㉡ 90`,
          `㉠ 90, ㉡ 180`,
          `㉠ 270, ㉡ 270`,
          `㉠ 180, ㉡ 270`
        ].filter(x => x !== correct);
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawGridMoveE154H',
            input: {
              prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
              prompt2: { cols: 4, rows: 4, polys: [{ pts: rotated }] },
              botBox: {
                lines: [
                  `(1) 왼쪽 도형을 시계 방향으로 [㉠]°만큼 돌린 도형은 오른쪽과 같습니다.`,
                  `(2) 왼쪽 도형을 시계 반대 방향으로 [㉡]°만큼 돌린 도형은 오른쪽과 같습니다.`
                ]
              }
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `왼쪽 도형을 시계 방향으로 $${cwDeg}^\\circ$만큼 돌리거나 시계 반대 방향으로 $${ccwDeg}^\\circ$만큼 돌리면 오른쪽 도형과 같다.`
        };
      }
    }
  });

  // 묶음 24 (번호 40, 41) - 2단계
  T.push({
    id: 'w43024',
    name: '주어진 도형을 여러 방향으로 돌렸을 때의 도형이 아닌 것 고르기',
    pages: [40, 41],
    level: 2,
    gen(R) {
      const shapes = [
        [[2, 0], [3, 0], [3, 3], [1, 3], [0, 2], [1, 1], [2, 2]],
        [[2, 0], [4, 0], [4, 1], [3, 1], [3, 3], [2, 3], [2, 4], [0, 4], [0, 2], [2, 2]],
        ...ASYM_POLYS_4
      ];
      const base = R.pick(shapes.filter(asym(false)));
      const r0 = base;
      const r90 = trPts(base, p => rotPt(p, 90, 4));
      const r180 = trPts(base, p => rotPt(p, 180, 4));
      const r270 = trPts(base, p => rotPt(p, 270, 4));

      const rotSet = new Set([keyPts(r0), keyPts(r90), keyPts(r180), keyPts(r270)]);
      const flipCands = [
        trPts(base, p => flipPt(p, 'H', 4)),
        trPts(base, p => flipPt(p, 'V', 4)),
        trPts(r90, p => flipPt(p, 'H', 4)),
        trPts(r90, p => flipPt(p, 'V', 4))
      ].filter(pts => !rotSet.has(keyPts(pts)));

      const oddOne = R.pick(flipCands);
      const pool = [oddOne, r90, r180, r270, r0];
      const idxs = R.shuffle([0, 1, 2, 3, 4]);
      const ans = idxs.indexOf(0) + 1;

      return {
        question: `주어진 도형을 여러 방향으로 돌렸을 때의 도형이 아닌 것을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
            choices: idxs.map(i => ({ cols: 4, rows: 4, polys: [{ pts: pool[i] }] }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `${['①', '②', '③', '④', '⑤'][ans - 1]}은 주어진 도형을 뒤집어야 나오는 모양이므로 돌렸을 때의 도형이 아니다.`
      };
    }
  });

  // 묶음 25 (번호 42, 43) - 3단계
  T.push({
    id: 'w43025',
    name: '왼쪽 도형을 한 번 움직여 오른쪽 도형으로 만든 방법 고르기',
    pages: [42, 43],
    level: 3,
    gen(R) {
      const shapes = [
        [[1, 1], [2, 0], [3, 1], [2, 4]],
        [[0, 1], [3, 0], [4, 2], [1, 4]],
        ...ASYM_POLYS_4,
        ...ASYM_TRIS_4
      ];
      const base = R.pick(shapes.filter(asym(false)));

      const ops = [
        {
          name: '오른쪽으로 밀기',
          fn: p => p,
          sol: '도형의 모양과 방향이 변하지 않았으므로 오른쪽으로 밀기이다.'
        },
        {
          name: '오른쪽으로 뒤집기',
          fn: p => flipPt(p, 'H', 4),
          sol: '도형의 왼쪽과 오른쪽이 서로 바뀌었으므로 오른쪽으로 뒤집기이다.'
        },
        {
          name: '위쪽으로 뒤집기',
          fn: p => flipPt(p, 'V', 4),
          sol: '도형의 위쪽과 아래쪽이 서로 바뀌었으므로 위쪽으로 뒤집기이다.'
        },
        {
          name: '시계 방향으로 $90^\\circ$만큼 돌리기',
          fn: p => rotPt(p, 90, 4),
          sol: '도형의 위쪽 부분이 오른쪽으로 이동했으므로 시계 방향으로 $90^\\circ$만큼 돌리기이다.'
        },
        {
          name: '시계 방향으로 $180^\\circ$만큼 돌리기',
          fn: p => rotPt(p, 180, 4),
          sol: '도형을 반 바퀴 돌린 모양이므로 시계 방향으로 $180^\\circ$만큼 돌리기이다.'
        },
        {
          name: '시계 반대 방향으로 $90^\\circ$만큼 돌리기',
          fn: p => rotPt(p, 270, 4),
          sol: '도형의 위쪽 부분이 왼쪽으로 이동했으므로 시계 반대 방향으로 $90^\\circ$만큼 돌리기이다.'
        }
      ];

      const chosenOp = R.pick(ops);
      const targetPts = trPts(base, chosenOp.fn);
      const targetKey = keyPts(targetPts);

      const wrongOps = ops.filter(op => keyPts(trPts(base, op.fn)) !== targetKey).map(op => op.name);
      const ch = H.choices(R, chosenOp.name, wrongOps);

      return {
        question: `왼쪽 도형을 한 번 움직였더니 오른쪽 도형이 되었습니다. 어떻게 움직인 것인지 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 4, rows: 4, polys: [{ pts: base }] },
            op: { type: 'arrow', dir: 'R' },
            prompt2: { cols: 4, rows: 4, polys: [{ pts: targetPts }] }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: chosenOp.sol
      };
    }
  });

  return {
    unit: 'w430',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(fixPointGrid(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w430',e)}}
