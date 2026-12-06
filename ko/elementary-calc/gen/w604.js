// ---- w604
if(!CALLS['w604']){CALLS['w604']=1;try{
/**
 * drawGridNetComparew604(input) : 위쪽에 치수가 표시된 삼각기둥·사다리꼴사각기둥 입체도형을 그리고,
 * 아래에 모눈종이 위의 두 전개도(가, 나)를 그린다.
 * 필드:
 *   kind: 'tri' | 'trap'
 *   a: number, b?: number, c?: number, h: number (치수 cm)
 *   firstCorrect: boolean (true이면 가가 바른 전개도, false이면 나가 바른 전개도)
 *   wrongMode?: 'slant' | 'flip' | 'width'
 * 예시: { kind: 'tri', a: 4, h: 5, firstCorrect: false, wrongMode: 'slant' }
 */
function drawGridNetComparew604(input) {
  const kind = input.kind || 'tri';
  const h = input.h || 4;
  const firstCorrect = !!input.firstCorrect;
  const wrongMode = input.wrongMode || 'slant';
  const W = 330, H = 500;
  const out = [];
  out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">');

  function dimArc(x1, y1, x2, y2, bulge, label) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const cx = mx + nx * bulge, cy = my + ny * bulge;
    const tx = mx + nx * (bulge * 0.72 + (bulge > 0 ? 11 : -11));
    const ty = my + ny * (bulge * 0.72 + (bulge > 0 ? 11 : -11));
    return '<path d="M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Q ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" fill="none" stroke="#1B3A5B" stroke-width="1.2" stroke-dasharray="3,2"/>' +
      '<text x="' + tx.toFixed(1) + '" y="' + (ty + 5).toFixed(1) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + label + '</text>';
  }

  if (kind === 'tri') {
    const a = input.a || 4;
    const T0 = [125, 32], T1 = [195, 32], T2 = [160, 56];
    const B0 = [125, 112], B1 = [195, 112], B2 = [160, 136];
    out.push('<polygon points="' + [T0, T2, B2, B0].map(p => p.join(',')).join(' ') + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>');
    out.push('<polygon points="' + [T2, T1, B1, B2].map(p => p.join(',')).join(' ') + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>');
    out.push('<polygon points="' + [T0, T1, T2].map(p => p.join(',')).join(' ') + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>');
    out.push('<line x1="' + B0[0] + '" y1="' + B0[1] + '" x2="' + B1[0] + '" y2="' + B1[1] + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="4,3"/>');
    out.push(dimArc(T0[0], T0[1], T1[0], T1[1], -18, a + ' cm'));
    out.push(dimArc(B0[0], B0[1], B2[0], B2[1], 18, a + ' cm'));
    out.push(dimArc(B2[0], B2[1], B1[0], B1[1], 18, a + ' cm'));
    out.push(dimArc(T1[0], T1[1], B1[0], B1[1], -24, h + ' cm'));
  } else {
    const topW = input.a || 1, botW = input.b || 5, leg = input.c || 3;
    const T0 = [162, 22], T1 = [190, 28], T2 = [162, 56], T3 = [100, 44];
    const dy = 56;
    const B0 = [T0[0], T0[1] + dy], B1 = [T1[0], T1[1] + dy], B2 = [T2[0], T2[1] + dy], B3 = [T3[0], T3[1] + dy];
    out.push('<polygon points="' + [T3, T2, B2, B3].map(p => p.join(',')).join(' ') + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>');
    out.push('<polygon points="' + [T2, T1, B1, B2].map(p => p.join(',')).join(' ') + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>');
    out.push('<polygon points="' + [T0, T1, T2, T3].map(p => p.join(',')).join(' ') + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>');
    out.push('<line x1="' + T0[0] + '" y1="' + T0[1] + '" x2="' + B0[0] + '" y2="' + B0[1] + '" stroke="#176E5C" stroke-width="1.4" stroke-dasharray="4,3"/>');
    out.push('<line x1="' + B0[0] + '" y1="' + B0[1] + '" x2="' + B1[0] + '" y2="' + B1[1] + '" stroke="#176E5C" stroke-width="1.4" stroke-dasharray="4,3"/>');
    out.push('<line x1="' + B0[0] + '" y1="' + B0[1] + '" x2="' + B3[0] + '" y2="' + B3[1] + '" stroke="#176E5C" stroke-width="1.4" stroke-dasharray="4,3"/>');
    out.push(dimArc(T3[0], T3[1], T0[0], T0[1], -16, botW + ' cm'));
    out.push(dimArc(T0[0], T0[1], T1[0], T1[1], -14, topW + ' cm'));
    out.push(dimArc(T1[0], T1[1], B1[0], B1[1], -22, h + ' cm'));
    out.push(dimArc(B2[0], B2[1], B1[0], B1[1], 16, leg + ' cm'));
    out.push(dimArc(B3[0], B3[1], B2[0], B2[1], 18, botW + ' cm'));
  }

  function drawGrid(gx, gy, cols, rows, cell, label, isCorrect) {
    const gw = cols * cell, gh = rows * cell;
    out.push('<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" fill="#FFFFFF" stroke="#AEDDCF" stroke-width="1.2"/>');
    for (let c = 1; c < cols; c++) {
      const x = gx + c * cell;
      out.push('<line x1="' + x + '" y1="' + gy + '" x2="' + x + '" y2="' + (gy + gh) + '" stroke="#AEDDCF" stroke-width="0.9" stroke-dasharray="2,2"/>');
    }
    for (let r = 1; r < rows; r++) {
      const y = gy + r * cell;
      out.push('<line x1="' + gx + '" y1="' + y + '" x2="' + (gx + gw) + '" y2="' + y + '" stroke="#AEDDCF" stroke-width="0.9" stroke-dasharray="2,2"/>');
    }
    out.push('<text x="' + (gx + cell * 0.5) + '" y="' + (gy - 5) + '" font-size="14" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">1 cm</text>');
    out.push('<text x="' + (gx - 6) + '" y="' + (gy + cell * 0.85) + '" font-size="14" font-family="sans-serif" fill="#1B3A5B" text-anchor="end">1 cm</text>');
    out.push('<text x="' + (gx + 14) + '" y="' + (gy + 20) + '" font-size="16" font-weight="bold" font-family="sans-serif" fill="#1B3A5B">' + label + '</text>');

    if (kind === 'tri') {
      const a = input.a || 4;
      const sx = gx + 2 * cell, sy = gy + 3 * cell;
      const rw = a * cell, rh = h * cell;
      const th = Math.round(a * 0.75) * cell;
      if (isCorrect) {
        const midX = sx + rw + rw / 2;
        out.push('<polygon points="' + [
          [sx, sy], [sx + rw, sy], [midX, sy - th], [sx + 2 * rw, sy], [sx + 3 * rw, sy],
          [sx + 3 * rw, sy + rh], [sx + 2 * rw, sy + rh], [midX, sy + rh + th], [sx + rw, sy + rh], [sx, sy + rh]
        ].map(p => p.join(',')).join(' ') + '" fill="#D9F0E9" fill-opacity="0.55" stroke="#176E5C" stroke-width="1.8"/>');
        out.push('<line x1="' + (sx + rw) + '" y1="' + sy + '" x2="' + (sx + rw) + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        out.push('<line x1="' + (sx + 2 * rw) + '" y1="' + sy + '" x2="' + (sx + 2 * rw) + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        out.push('<line x1="' + (sx + rw) + '" y1="' + sy + '" x2="' + (sx + 2 * rw) + '" y2="' + sy + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        out.push('<line x1="' + (sx + rw) + '" y1="' + (sy + rh) + '" x2="' + (sx + 2 * rw) + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
      } else {
        const topMid = sx + rw / 2;
        const botTipX = wrongMode === 'slant' ? sx + 3 * rw : sx + 2 * rw + rw / 2;
        out.push('<polygon points="' + [
          [sx, sy], [topMid, sy - th], [sx + rw, sy], [sx + 3 * rw, sy],
          [sx + 3 * rw, sy + rh], [botTipX, sy + rh + th], [sx + 2 * rw, sy + rh], [sx, sy + rh]
        ].map(p => p.join(',')).join(' ') + '" fill="#D9F0E9" fill-opacity="0.55" stroke="#176E5C" stroke-width="1.8"/>');
        out.push('<line x1="' + (sx + rw) + '" y1="' + sy + '" x2="' + (sx + rw) + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        out.push('<line x1="' + (sx + 2 * rw) + '" y1="' + sy + '" x2="' + (sx + 2 * rw) + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        out.push('<line x1="' + sx + '" y1="' + sy + '" x2="' + (sx + rw) + '" y2="' + sy + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        out.push('<line x1="' + (sx + 2 * rw) + '" y1="' + (sy + rh) + '" x2="' + (sx + 3 * rw) + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
      }
    } else {
      const topW = input.a || 1, botW = input.b || 5, leg = input.c || 3;
      const sx = gx + 1 * cell, sy = gy + 4 * cell;
      const w0 = botW * cell, w1 = leg * cell, w2 = topW * cell, w3 = h * cell, rh = h * cell;
      const trapH = 3 * cell;
      const totalW = w0 + w1 + w2 + w3;
      if (isCorrect) {
        out.push('<polygon points="' + [
          [sx, sy], [sx + w0 - w2, sy - trapH], [sx + w0, sy - trapH], [sx + w0, sy],
          [sx + totalW, sy], [sx + totalW, sy + rh],
          [sx + w0, sy + rh], [sx + w0, sy + rh + trapH], [sx + w0 - w2, sy + rh + trapH], [sx, sy + rh]
        ].map(p => p.join(',')).join(' ') + '" fill="#D9F0E9" fill-opacity="0.55" stroke="#176E5C" stroke-width="1.8"/>');
        out.push('<line x1="' + sx + '" y1="' + sy + '" x2="' + (sx + w0) + '" y2="' + sy + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        out.push('<line x1="' + sx + '" y1="' + (sy + rh) + '" x2="' + (sx + w0) + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        let cx = sx;
        for (const wi of [w0, w1, w2]) {
          cx += wi;
          out.push('<line x1="' + cx + '" y1="' + sy + '" x2="' + cx + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        }
      } else {
        const shift = wrongMode === 'flip' ? sx + w3 : sx;
        const pTop1 = wrongMode === 'flip' ? [shift, sy - trapH] : [sx + cell, sy - trapH];
        const pTop2 = wrongMode === 'flip' ? [shift + w2, sy - trapH] : [sx + w0 - cell, sy - trapH];
        const pBot1 = wrongMode === 'flip' ? [shift + w2, sy + rh + trapH] : [sx + w0 - cell, sy + rh + trapH];
        const pBot2 = wrongMode === 'flip' ? [shift, sy + rh + trapH] : [sx + cell, sy + rh + trapH];
        const bStart = wrongMode === 'flip' ? shift : sx;
        const bEnd = wrongMode === 'flip' ? shift + w0 : sx + w0;
        out.push('<polygon points="' + [
          [sx, sy], [bStart, sy], pTop1, pTop2, [bEnd, sy], [sx + totalW, sy],
          [sx + totalW, sy + rh], [bEnd, sy + rh], pBot1, pBot2, [bStart, sy + rh], [sx, sy + rh]
        ].map(p => p.join(',')).join(' ') + '" fill="#D9F0E9" fill-opacity="0.55" stroke="#176E5C" stroke-width="1.8"/>');
        out.push('<line x1="' + bStart + '" y1="' + sy + '" x2="' + bEnd + '" y2="' + sy + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        out.push('<line x1="' + bStart + '" y1="' + (sy + rh) + '" x2="' + bEnd + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        let cx = sx;
        const arr = wrongMode === 'flip' ? [w3, w0, w2] : [w0, w2, w1];
        for (const wi of arr) {
          cx += wi;
          out.push('<line x1="' + cx + '" y1="' + sy + '" x2="' + cx + '" y2="' + (sy + rh) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,2"/>');
        }
      }
    }
  }

  drawGrid(32, 162, 16, 11, 14, '가', firstCorrect);
  drawGrid(32, 336, 16, 11, 14, '나', !firstCorrect);

  out.push('</svg>');
  return out.join('');
}

const NEW_TOOLS = {
  drawGridNetComparew604: function (input) { return drawGridNetComparew604(input); }
};

REGISTER((function (H) {
  const T = [];

  const PRISM_INFO = [
    { n: 3, poly: '삼각형', prism: '삼각기둥', pyr: '삼각뿔', type: 'prism3', pyrType: 'pyramid3' },
    { n: 4, poly: '사각형', prism: '사각기둥', pyr: '사각뿔', type: 'prism4', pyrType: 'pyramid4' },
    { n: 5, poly: '오각형', prism: '오각기둥', pyr: '오각뿔', type: 'prism5', pyrType: 'pyramid5' },
    { n: 6, poly: '육각형', prism: '육각기둥', pyr: '육각뿔', type: 'prism6', pyrType: 'pyramid6' },
    { n: 7, poly: '칠각형', prism: '칠각기둥', pyr: '칠각뿔' },
    { n: 8, poly: '팔각형', prism: '팔각기둥', pyr: '팔각뿔' },
    { n: 9, poly: '구각형', prism: '구각기둥', pyr: '구각뿔' },
    { n: 10, poly: '십각형', prism: '십각기둥', pyr: '십각뿔' },
    { n: 11, poly: '십일각형', prism: '십일각기둥', pyr: '십일각뿔' },
    { n: 12, poly: '십이각형', prism: '십이각기둥', pyr: '십이각뿔' },
    { n: 13, poly: '십삼각형', prism: '십삼각기둥', pyr: '십삼각뿔' }
  ];
  const COLORS = ['초록', '파랑', '주황', '보라', '분홍', '노랑'];
  const KOR_LABELS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

  // 묶음 1 (번호 1, 2) - 2단계
  T.push({
    id: 'w60401',
    name: '각기둥 모두 고르기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const prisms = R.sample(['prism3', 'prism4', 'prism5', 'prism6', 'trapPrism', 'cuboid'], 2);
      const nonPrisms = R.sample(['cone', 'sphere', 'pyramid3', 'pyramid4', 'pyramid5', 'cylinder', 'frustumCone', 'frustum4'], 3);
      const order = R.shuffle([
        { type: prisms[0], isPrism: true },
        { type: prisms[1], isPrism: true },
        { type: nonPrisms[0], isPrism: false },
        { type: nonPrisms[1], isPrism: false },
        { type: nonPrisms[2], isPrism: false }
      ]);
      const nums = ['①', '②', '③', '④', '⑤'];
      const cols = R.shuffle(COLORS).slice(0, 5);
      const items = order.map((it, idx) => ({
        label: nums[idx],
        type: it.type,
        color: cols[idx]
      }));
      const ansIdx = [];
      order.forEach((it, idx) => { if (it.isPrism) ansIdx.push(idx); });
      const correct = nums[ansIdx[0]] + ', ' + nums[ansIdx[1]];
      const wrongs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = nums[i] + ', ' + nums[j];
          if (s !== correct) wrongs.push(s);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));
      return {
        question: '다음 입체도형 중에서 각기둥을 모두 고르세요.',
        figure: { tool: 'drawSolidGridE198H', input: { cols: 2, items } },
        choices,
        answer,
        solution: '위와 아래에 있는 면이 서로 평행하고 합동인 다각형으로 이루어진 입체도형은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 2 (번호 3, 4, 5) - 4단계
  T.push({
    id: 'w60402',
    name: '각기둥에서 서로 평행한 두 면(밑면) 고르기',
    pages: [3, 4, 5],
    level: 4,
    gen(R) {
      const n = R.pick([3, 4, 5, 6]);
      const startIdx = R.int(0, 14 - 2 * n);
      const verts = KOR_LABELS.slice(startIdx, startIdx + 2 * n);
      const color = R.pick(COLORS);
      const askBase = R.int(0, 1) === 0;
      const topFace = '면 ' + verts.slice(0, n).join('');
      const botFace = '면 ' + verts.slice(n, 2 * n).join('');
      const sides = [];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        sides.push('면 ' + verts[i] + verts[n + i] + verts[n + j] + verts[j]);
      }
      const pickedSides = R.sample(sides, 3);
      const correct = topFace + ', ' + botFace;
      const wrongs = [
        topFace + ', ' + pickedSides[0],
        botFace + ', ' + pickedSides[1],
        pickedSides[0] + ', ' + pickedSides[1],
        pickedSides[1] + ', ' + pickedSides[2],
        topFace + ', ' + pickedSides[2],
        botFace + ', ' + pickedSides[0]
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const qText = askBase
        ? '다음 각기둥에서 밑면을 모두 고르세요.'
        : '각기둥을 보고 서로 평행한 두 면을 고르세요.';
      return {
        question: qText,
        figure: {
          tool: 'drawPrismPyramidE201H',
          input: { mode: 'single', type: 'prism', n, color, verts }
        },
        choices,
        answer,
        solution: '각기둥에서 서로 평행한 두 면(밑면)은 ' + topFace + '과 ' + botFace + '이다.'
      };
    }
  });

  // 묶음 3 (번호 6) - 3단계
  T.push({
    id: 'w60403',
    name: '사각기둥에서 한 면이 밑면일 때 다른 밑면 찾기',
    pages: [6],
    level: 3,
    gen(R) {
      const startIdx = R.int(0, 6);
      const v = KOR_LABELS.slice(startIdx, startIdx + 8);
      const color = R.pick(COLORS);
      // v[0..3] 위, v[4..7] 아래
      const pairs = [
        ['면 ' + v[0] + v[1] + v[2] + v[3], '면 ' + v[4] + v[5] + v[6] + v[7]],
        ['면 ' + v[0] + v[4] + v[5] + v[1], '면 ' + v[3] + v[7] + v[6] + v[2]],
        ['면 ' + v[1] + v[5] + v[6] + v[2], '면 ' + v[0] + v[4] + v[7] + v[3]]
      ];
      const pairIdx = R.int(0, 2);
      const dir = R.int(0, 1);
      const givenFace = pairs[pairIdx][dir];
      const targetFace = pairs[pairIdx][1 - dir];
      const allFaces = [
        pairs[0][0], pairs[0][1],
        pairs[1][0], pairs[1][1],
        pairs[2][0], pairs[2][1]
      ].filter(f => f !== givenFace && f !== targetFace);
      const { choices, answer } = H.choices(R, targetFace, allFaces);
      return {
        question: '각기둥에서 ' + givenFace + H.josa(givenFace, '이가') + ' 밑면일 때 다른 밑면을 고르세요.',
        figure: {
          tool: 'drawPrismE198H',
          input: { type: 'cuboid', color, verts: v }
        },
        choices,
        answer,
        solution: givenFace + H.josa(givenFace, '과와') + ' 마주 보며 평행한 면은 ' + targetFace + '이다.'
      };
    }
  });

  // 묶음 4 (번호 7, 8) - 4단계
  T.push({
    id: 'w60404',
    name: '각기둥에서 밑면과 수직으로 만나는 면 고르기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const n = R.pick([3, 4, 5, 6]);
      const startIdx = R.int(0, 14 - 2 * n);
      const v = KOR_LABELS.slice(startIdx, startIdx + 2 * n);
      const color = R.pick(COLORS);
      const lying = n === 3 && R.int(0, 1) === 0;
      const topFace = '면 ' + v.slice(0, n).join('');
      const botFace = '면 ' + v.slice(n, 2 * n).join('');
      const useBot = R.int(0, 1) === 0;
      const baseFace = useBot ? botFace : topFace;
      const otherBase = useBot ? topFace : botFace;
      const sideFaces = [];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        sideFaces.push('면 ' + v[i] + v[n + i] + v[n + j] + v[j]);
      }
      const askPerp = R.int(0, 1) === 0;
      if (askPerp) {
        const correctSide = R.pick(sideFaces);
        const fakeFaces = [
          otherBase,
          baseFace,
          '면 ' + v[0] + v[1] + v[n + 1],
          '면 ' + v[0] + v[n] + v[n + 2 % n],
          '면 ' + v[1] + v[n] + v[n + 1]
        ];
        const { choices, answer } = H.choices(R, correctSide, fakeFaces);
        return {
          question: '각기둥에서 ' + baseFace + H.josa(baseFace, '과와') + ' 수직으로 만나는 면을 고르세요.',
          figure: {
            tool: 'drawPrismE198H',
            input: { type: 'prism' + n, color, verts: v, lying }
          },
          choices,
          answer,
          solution: '밑면인 ' + baseFace + H.josa(baseFace, '과와') + ' 수직으로 만나는 면은 옆면이므로 ' + correctSide + '이다.'
        };
      } else {
        const pickedSides = R.sample(sideFaces, Math.min(4, sideFaces.length));
        while (pickedSides.length < 4) {
          pickedSides.push('면 ' + v[0] + v[n] + v[n + 1] + v[1]);
        }
        const { choices, answer } = H.choices(R, otherBase, [baseFace, ...pickedSides]);
        return {
          question: '각기둥에서 ' + baseFace + H.josa(baseFace, '과와') + ' 수직으로 만나는 면이 아닌 것을 고르세요.',
          figure: {
            tool: 'drawPrismE198H',
            input: { type: 'prism' + n, color, verts: v, lying }
          },
          choices,
          answer,
          solution: otherBase + H.josa(otherBase, '은는') + ' ' + baseFace + H.josa(baseFace, '과와') + ' 서로 평행한 밑면이다.'
        };
      }
    }
  });

  // 묶음 5 (번호 9, 10) - 3단계
  T.push({
    id: 'w60405',
    name: '각뿔대가 각기둥이 아닌 이유 고르기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const type = R.pick(['frustum3', 'frustum4']);
      const color = R.pick(COLORS);
      const polyName = type === 'frustum3' ? '삼각형' : '사각형';
      const correct = R.pick([
        '위아래의 면이 서로 합동이 아닙니다.',
        '평행한 두 면의 크기가 서로 다릅니다.'
      ]);
      const wrongs = [
        '밑면과 옆면의 크기가 다릅니다.',
        '위아래에 있는 면이 다각형입니다.',
        '위아래에 있는 면이 평행하지 않습니다.',
        '밑면이 ' + polyName + '입니다.',
        '옆면이 선분으로 둘러싸인 도형입니다.',
        '꼭짓점과 모서리가 있습니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 입체도형이 각기둥이 아닌 이유를 고르세요.',
        figure: {
          tool: 'drawPrismE198H',
          input: { type, color }
        },
        choices,
        answer,
        solution: '각기둥은 위아래에 있는 두 면이 서로 평행하고 합동이어야 하는데, 그림의 입체도형은 두 면이 합동이 아니다.'
      };
    }
  });

  // 묶음 6 (번호 11) - 2단계
  T.push({
    id: 'w60406',
    name: '원기둥·원뿔·각뿔이 각기둥이 아닌 이유 고르기',
    pages: [11],
    level: 2,
    gen(R) {
      const kind = R.pick(['cylinder', 'frustumCone', 'cone', 'pyramid4', 'pyramid5']);
      const color = R.pick(COLORS);
      let correct = '';
      let wrongs = [];
      let sol = '';
      if (kind === 'cylinder' || kind === 'frustumCone') {
        correct = '밑면이 다각형이 아닙니다.';
        wrongs = [
          '밑면과 옆면의 크기가 다릅니다.',
          '위와 아래에 있는 면이 다각형입니다.',
          '위와 아래에 있는 면이 평행하지 않습니다.',
          '높이를 잴 수 없습니다.',
          '입체도형이 아닙니다.'
        ];
        sol = '밑면이 원이므로 다각형이 아니어서 각기둥이 아니다.';
      } else if (kind === 'cone') {
        correct = '밑면이 1개뿐이고 다각형이 아닙니다.';
        wrongs = [
          '밑면이 사각형입니다.',
          '위와 아래에 있는 면이 서로 합동입니다.',
          '옆면이 모두 직사각형입니다.',
          '위와 아래에 있는 면이 다각형입니다.',
          '평행한 두 밑면이 있습니다.'
        ];
        sol = '원뿔은 밑면이 1개뿐이고 원이므로 각기둥이 아니다.';
      } else {
        correct = '서로 평행한 두 밑면이 없고 옆면이 삼각형입니다.';
        wrongs = [
          '밑면이 다각형이 아닙니다.',
          '옆면이 모두 직사각형입니다.',
          '위와 아래에 서로 합동인 두 밑면이 있습니다.',
          '모서리가 곡선입니다.',
          '면이 모두 사각형입니다.'
        ];
        sol = '각뿔은 밑면이 1개뿐이고 옆면이 모두 삼각형이므로 각기둥이 아니다.';
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 입체도형이 각기둥이 아닌 이유를 고르세요.',
        figure: {
          tool: 'drawPrismE198H',
          input: { type: kind, color }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 7 (번호 12, 13) - 2단계
  T.push({
    id: 'w60407',
    name: '각기둥 그림을 보고 이름 차례로 찾기',
    pages: [12, 13],
    level: 2,
    gen(R) {
      const picked = R.sample([3, 4, 5, 6, 7, 8], 3);
      const cols = R.sample(COLORS, 3);
      const labels = ['가', '나', '다'];
      const items = picked.map((n, idx) => ({
        type: 'prism',
        n,
        color: cols[idx],
        label: labels[idx]
      }));
      const nameOf = (n) => PRISM_INFO.find(x => x.n === n).prism;
      const correct = '가: ' + nameOf(picked[0]) + ', 나: ' + nameOf(picked[1]) + ', 다: ' + nameOf(picked[2]);
      const perms = [
        [picked[0], picked[2], picked[1]],
        [picked[1], picked[0], picked[2]],
        [picked[1], picked[2], picked[0]],
        [picked[2], picked[0], picked[1]],
        [picked[2], picked[1], picked[0]]
      ];
      const wrongs = perms.map(p => '가: ' + nameOf(p[0]) + ', 나: ' + nameOf(p[1]) + ', 다: ' + nameOf(p[2]));
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '각기둥 가, 나, 다의 이름을 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPrismPyramidE201H',
          input: { mode: 'group', cols: 3, items }
        },
        choices,
        answer,
        solution: '밑면의 모양에 따라 가는 ' + nameOf(picked[0]) + ', 나는 ' + nameOf(picked[1]) + ', 다는 ' + nameOf(picked[2]) + '이다.'
      };
    }
  });

  // 묶음 8 (번호 14, 15) - 4단계 (묶음 22인 43, 44와 표 구성이 같으나 단계가 달라 분리)
  T.push({
    id: 'w60408',
    name: '두 각기둥의 구성 요소 표 완성하기 (4단계)',
    pages: [14, 15],
    level: 4,
    gen(R) {
      const pair = R.sample(PRISM_INFO.slice(0, 9), 2);
      const p1 = pair[0], p2 = pair[1];
      const color = R.pick(COLORS);
      const mode = R.int(0, 2);
      let rows, aVal, bVal, sol;
      if (mode === 0) {
        aVal = p1.n * 2;
        bVal = p2.n * 3;
        rows = [
          ['한 밑면의 변의 수(개)', String(p1.n), String(p2.n)],
          ['꼭짓점의 수(개)', '㉠', String(p2.n * 2)],
          ['면의 수(개)', String(p1.n + 2), String(p2.n + 2)],
          ['모서리의 수(개)', String(p1.n * 3), '㉡']
        ];
        sol = p1.prism + '의 꼭짓점의 수는 $' + p1.n + ' \\times 2 = ' + aVal + '$(개)이고, ' + p2.prism + '의 모서리의 수는 $' + p2.n + ' \\times 3 = ' + bVal + '$(개)이다.';
      } else if (mode === 1) {
        aVal = p2.n;
        bVal = p1.n + 2;
        rows = [
          ['한 밑면의 변의 수(개)', String(p1.n), '㉠'],
          ['꼭짓점의 수(개)', String(p1.n * 2), String(p2.n * 2)],
          ['면의 수(개)', '㉡', String(p2.n + 2)],
          ['모서리의 수(개)', String(p1.n * 3), String(p2.n * 3)]
        ];
        sol = p2.prism + '의 한 밑면의 변의 수는 $' + aVal + '$개이고, ' + p1.prism + '의 면의 수는 $' + p1.n + ' + 2 = ' + bVal + '$(개)이다.';
      } else {
        aVal = p1.n * 3;
        bVal = p2.n * 2;
        rows = [
          ['한 밑면의 변의 수(개)', String(p1.n), String(p2.n)],
          ['꼭짓점의 수(개)', String(p1.n * 2), '㉡'],
          ['면의 수(개)', String(p1.n + 2), String(p2.n + 2)],
          ['모서리의 수(개)', '㉠', String(p2.n * 3)]
        ];
        sol = p1.prism + '의 모서리의 수는 $' + p1.n + ' \\times 3 = ' + aVal + '$(개)이고, ' + p2.prism + '의 꼭짓점의 수는 $' + p2.n + ' \\times 2 = ' + bVal + '$(개)이다.';
      }
      const correct = '㉠ ' + aVal + ', ㉡ ' + bVal;
      const wrongs = [
        '㉠ ' + bVal + ', ㉡ ' + aVal,
        '㉠ ' + (aVal + 2) + ', ㉡ ' + bVal,
        '㉠ ' + aVal + ', ㉡ ' + (bVal + 3),
        '㉠ ' + (aVal + 1) + ', ㉡ ' + (bVal - 1),
        '㉠ ' + (aVal - 1) + ', ㉡ ' + (bVal + 2)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '표를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawRoundTableE179H',
          input: {
            headers: ['구분', p1.prism, p2.prism],
            rows,
            firstColShade: true,
            headerColor: color
          }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 9 (번호 16, 17, 18, 19) - 3단계
  T.push({
    id: 'w60409',
    name: '밑면의 모양을 보고 각기둥의 이름과 면의 수 구하기',
    pages: [16, 17, 18, 19],
    level: 3,
    gen(R) {
      const info = R.pick(PRISM_INFO.slice(0, 6));
      const color = R.pick(COLORS);
      const prop = R.pick([
        { name: '면의 수', val: info.n + 2, unit: '개', expr: info.n + ' + 2 = ' + (info.n + 2) },
        { name: '꼭짓점의 수', val: info.n * 2, unit: '개', expr: info.n + ' \\times 2 = ' + (info.n * 2) },
        { name: '모서리의 수', val: info.n * 3, unit: '개', expr: info.n + ' \\times 3 = ' + (info.n * 3) }
      ]);
      const correct = info.prism + ', ' + prop.val + prop.unit;
      const otherInfos = PRISM_INFO.slice(0, 6).filter(x => x.n !== info.n);
      const o1 = R.pick(otherInfos);
      const wrongs = [
        info.prism + ', ' + info.n + prop.unit,
        info.prism + ', ' + (prop.val + 1) + prop.unit,
        info.prism + ', ' + (prop.val + 2) + prop.unit,
        o1.prism + ', ' + prop.val + prop.unit,
        o1.prism + ', ' + (o1.n + 2) + prop.unit
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '한 밑면의 모양이 다음과 같은 각기둥의 이름과 ' + prop.name + '를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFaces2DE201H',
          input: { mode: 'regPoly', n: info.n, color }
        },
        choices,
        answer,
        solution: '밑면이 ' + info.poly + '이므로 ' + info.prism + '이고, ' + prop.name + '는 $' + prop.expr + '$(' + prop.unit + ')이다.'
      };
    }
  });

  // 묶음 10 (번호 20) - 4단계 (묶음 23인 45와 단계가 달라 분리)
  T.push({
    id: 'w60410',
    name: '눕힌 각기둥에서 높이를 나타내는 선분 찾기 (4단계)',
    pages: [20],
    level: 4,
    gen(R) {
      const n = R.pick([3, 4, 5, 6]);
      const startIdx = R.int(0, 14 - 2 * n);
      const v = KOR_LABELS.slice(startIdx, startIdx + 2 * n);
      const color = R.pick(COLORS);
      const info = PRISM_INFO.find(x => x.n === n);
      const idx = R.int(0, n - 1);
      const correct = '선분 ' + v[idx] + v[n + idx];
      const baseEdges = [];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        baseEdges.push('선분 ' + v[i] + v[j]);
        baseEdges.push('선분 ' + v[n + i] + v[n + j]);
      }
      const wrongs = R.sample(baseEdges, 5);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 ' + info.prism + '의 높이를 나타내는 선분을 고르세요.',
        figure: {
          tool: 'drawPrismE198H',
          input: { type: 'prism' + n, color, lying: true, verts: v }
        },
        choices,
        answer,
        solution: '각기둥의 높이는 두 밑면 사이의 거리(옆면의 모서리)이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 11 (번호 21) - 2단계 (묶음 24인 46과 같은 2단계이므로 통합)
  T.push({
    id: 'w60411',
    name: '각기둥의 치수를 보고 높이 구하기',
    pages: [21, 46],
    level: 2,
    gen(R) {
      const s1 = R.int(4, 13);
      const s2 = R.int(5, 14);
      const s3 = R.int(Math.abs(s1 - s2) + 2, s1 + s2 - 1);
      let h = R.int(6, 20);
      while (h === s1 || h === s2 || h === s3) h = R.int(6, 20);
      const color = R.pick(COLORS);
      return {
        question: '다음 각기둥의 높이는 몇 $\\text{cm}$인지 구하세요.',
        figure: {
          tool: 'drawPrismE198H',
          input: {
            type: 'prism3',
            color,
            dims: [
              { edge: 's1', label: s1 + ' cm' },
              { edge: 's2', label: s2 + ' cm' },
              { edge: 's3', label: s3 + ' cm' },
              { edge: 'h', label: h + ' cm' }
            ]
          }
        },
        answer: h,
        solution: '두 밑면에 수직인 옆면의 모서리의 길이가 높이이므로 각기둥의 높이는 $' + h + '\\text{ cm}$이다.'
      };
    }
  });

  // 묶음 12 (번호 22, 23, 24) - 2단계
  T.push({
    id: 'w60412',
    name: '전개도를 접었을 때 만들어지는 각기둥 찾기 (2단계)',
    pages: [22, 23, 24],
    level: 2,
    gen(R) {
      const style = R.pick([
        { n: 3, tool: 'drawPrismNetE201H', input: { mode: 'triNet', style: 'strip', widths: [4, 4, 4], h: 5 }, name: '삼각기둥', poly: '삼각형' },
        { n: 5, tool: 'drawPrismNetE198H', input: { kind: 'pent' }, name: '오각기둥', poly: '오각형' },
        { n: 6, tool: 'drawPrismNetE198H', input: { kind: 'hex' }, name: '육각기둥', poly: '육각형' }
      ]);
      const color = R.pick(COLORS);
      const figInput = Object.assign({}, style.input, { color });
      const allNames = ['삼각기둥', '사각기둥', '오각기둥', '육각기둥', '삼각뿔', '사각뿔'];
      const wrongs = allNames.filter(x => x !== style.name);
      const { choices, answer } = H.choices(R, style.name, wrongs);
      return {
        question: '전개도를 접었을 때 만들어지는 입체도형의 이름을 고르세요.',
        figure: { tool: style.tool, input: figInput },
        choices,
        answer,
        solution: '밑면이 ' + style.poly + ' 2개이고 옆면이 직사각형 ' + style.n + '개이므로 접으면 ' + style.name + '이 된다.'
      };
    }
  });

  // 묶음 13 (번호 25) - 3단계
  T.push({
    id: 'w60413',
    name: '다양한 모양의 각기둥 전개도 보고 도형 이름 찾기 (3단계)',
    pages: [25],
    level: 3,
    gen(R) {
      const kindInfo = R.pick([
        { kind: 'tri', name: '삼각기둥', n: 3 },
        { kind: 'trap', name: '사각기둥', n: 4 },
        { kind: 'pent', name: '오각기둥', n: 5 },
        { kind: 'hex', name: '육각기둥', n: 6 }
      ]);
      const color = R.pick(COLORS);
      const askFaces = R.int(0, 1) === 0;
      if (!askFaces) {
        const allNames = ['삼각기둥', '사각기둥', '오각기둥', '육각기둥', '칠각기둥', '사각뿔'];
        const wrongs = allNames.filter(x => x !== kindInfo.name);
        const { choices, answer } = H.choices(R, kindInfo.name, wrongs);
        return {
          question: '다음은 어떤 도형의 전개도인지 고르세요.',
          figure: { tool: 'drawPrismNetE198H', input: { kind: kindInfo.kind, color } },
          choices,
          answer,
          solution: '밑면의 변의 수가 ' + kindInfo.n + '개인 각기둥의 전개도이므로 ' + kindInfo.name + '이다.'
        };
      } else {
        const prop = R.pick([
          { label: '꼭짓점', val: kindInfo.n * 2 },
          { label: '모서리', val: kindInfo.n * 3 }
        ]);
        return {
          question: '다음 전개도를 접어 만든 각기둥의 ' + prop.label + '는 모두 몇 개인지 구하세요.',
          figure: { tool: 'drawPrismNetE198H', input: { kind: kindInfo.kind, color } },
          answer: prop.val,
          solution: '전개도를 접으면 ' + kindInfo.name + '이 되므로 ' + prop.label + '의 수는 $' + prop.val + '$개이다.'
        };
      }
    }
  });

  // 묶음 14 (번호 26) - 3단계
  T.push({
    id: 'w60414',
    name: '삼각기둥과 전개도를 비교하여 모서리의 길이 구하기',
    pages: [26],
    level: 3,
    gen(R) {
      const triples = [
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [9, 12, 15],
        [8, 15, 17]
      ];
      const [a, b, c] = R.pick(triples);
      let h = R.int(6, 18);
      while (h === a || h === b || h === c) h = R.int(6, 18);
      const color = R.pick(COLORS);
      const askTarget = R.pick(['h', 'a', 'b']);
      let dims, ans;
      if (askTarget === 'h') {
        ans = h;
        dims = { a: a + ' cm', b: b + ' cm', c: c + ' cm', h: h + ' cm', netA: '', netB: '', netH: '□ cm' };
      } else if (askTarget === 'a') {
        ans = a;
        dims = { a: a + ' cm', b: b + ' cm', c: c + ' cm', h: h + ' cm', netA: '□ cm', netB: b + ' cm', netH: h + ' cm' };
      } else {
        ans = b;
        dims = { a: a + ' cm', b: b + ' cm', c: c + ' cm', h: h + ' cm', netA: a + ' cm', netB: '□ cm', netH: h + ' cm' };
      }
      return {
        question: '각기둥과 그 전개도를 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawPrismComboE198H',
          input: {
            mode: 'netToPrism',
            sub: 'triNetToPrism',
            color,
            dims
          }
        },
        answer: ans,
        solution: '각기둥의 모서리의 길이와 전개도에서 맞닿는 선분의 길이를 비교하면 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // 묶음 15, 16 (번호 27, 28, 29, 30) - 4단계
  T.push({
    id: 'w60415',
    name: '모눈종이 위에서 각기둥의 바른 전개도 찾기',
    pages: [27, 28, 29, 30],
    level: 4,
    gen(R) {
      const kind = R.pick(['tri', 'trap']);
      const firstCorrect = R.int(0, 1) === 0;
      let figInput, prismName, reason;
      if (kind === 'tri') {
        const a = R.pick([3, 4]);
        const h = R.pick([3, 4, 5]);
        const wrongMode = R.pick(['slant', 'flip']);
        figInput = { kind: 'tri', a, h, firstCorrect, wrongMode };
        prismName = '삼각기둥';
        reason = '접었을 때 두 밑면이 겹치지 않고 맞닿는 선분의 길이가 서로 같은 전개도는 ' + (firstCorrect ? '가' : '나') + '이고, 옆면 전체의 가로 길이는 $' + (a * 3) + '\\text{ cm}$이다.';
      } else {
        const topW = R.pick([1, 2]);
        const botW = R.pick([4, 5]);
        const leg = 3;
        const h = R.pick([2, 3, 4]);
        const wrongMode = R.pick(['flip', 'width']);
        figInput = { kind: 'trap', a: topW, b: botW, c: leg, h, firstCorrect, wrongMode };
        prismName = '사각기둥';
        reason = '접었을 때 사다리꼴 밑면의 변의 길이와 옆면의 가로 길이가 차례로 맞닿는 전개도는 ' + (firstCorrect ? '가' : '나') + '이고, 옆면 전체의 가로 길이는 $' + (topW + botW + leg + h) + '\\text{ cm}$이다.';
      }
      const perimeter = kind === 'tri' ? figInput.a * 3 : (figInput.a + figInput.b + figInput.c + figInput.h);
      const correctLetter = firstCorrect ? '가' : '나';
      const wrongLetter = firstCorrect ? '나' : '가';
      const correct = correctLetter + ', ' + perimeter + ' cm';
      const wrongs = [
        wrongLetter + ', ' + perimeter + ' cm',
        correctLetter + ', ' + (perimeter + 2) + ' cm',
        wrongLetter + ', ' + (perimeter + 2) + ' cm',
        correctLetter + ', ' + (perimeter - 1) + ' cm',
        wrongLetter + ', ' + (perimeter - 1) + ' cm'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: prismName + '의 바른 전개도의 기호와 그 전개도에서 옆면 전체의 가로 길이를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawGridNetComparew604',
          input: figInput
        },
        choices,
        answer,
        solution: reason
      };
    }
  });

  // 묶음 17 (번호 31, 32) - 2단계
  T.push({
    id: 'w60416',
    name: '입체도형을 보고 각기둥과 각뿔 구분하기',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const shapes = [];
      for (let i = 0; i < 3; i++) {
        const isPrism = R.int(0, 1) === 0;
        const n = R.pick([3, 4, 5, 6]);
        shapes.push({
          type: isPrism ? 'prism' : 'pyramid',
          n,
          color: R.pick(COLORS),
          label: ['가', '나', '다'][i],
          kindName: isPrism ? '각기둥' : '각뿔'
        });
      }
      if (shapes.every(s => s.kindName === '각기둥')) shapes[0] = Object.assign(shapes[0], { type: 'pyramid', kindName: '각뿔' });
      if (shapes.every(s => s.kindName === '각뿔')) shapes[2] = Object.assign(shapes[2], { type: 'prism', kindName: '각기둥' });

      const correct = '가: ' + shapes[0].kindName + ', 나: ' + shapes[1].kindName + ', 다: ' + shapes[2].kindName;
      const allCombos = [];
      for (const a of ['각기둥', '각뿔']) {
        for (const b of ['각기둥', '각뿔']) {
          for (const c of ['각기둥', '각뿔']) {
            const s = '가: ' + a + ', 나: ' + b + ', 다: ' + c;
            if (s !== correct) allCombos.push(s);
          }
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(allCombos));
      return {
        question: '입체도형 가, 나, 다가 각각 각기둥과 각뿔 중 어느 것인지 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPrismPyramidE201H',
          input: {
            mode: 'group',
            cols: 3,
            items: shapes.map(s => ({ type: s.type, n: s.n, color: s.color, label: s.label }))
          }
        },
        choices,
        answer,
        solution: '밑면이 2개이고 옆면이 직사각형이면 각기둥, 밑면이 1개이고 옆면이 삼각형이면 각뿔이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 18 (번호 33, 34) - 4단계
  T.push({
    id: 'w60417',
    name: '각기둥과 각뿔에 대한 설명 중 틀린 것 찾기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const info = R.pick(PRISM_INFO);
      const n = info.n;
      const trueStmts = [
        info.prism + '과 ' + info.pyr + '은 밑면의 모양이 ' + info.poly + '입니다.',
        info.prism + '의 옆면은 모두 사각형입니다.',
        info.pyr + '의 옆면은 모두 삼각형입니다.',
        info.prism + '의 모서리는 ' + (n * 3) + '개입니다.',
        info.pyr + '의 모서리는 ' + (n * 2) + '개입니다.',
        info.prism + '의 꼭짓점은 ' + (n * 2) + '개입니다.',
        info.pyr + '의 꼭짓점은 ' + (n + 1) + '개입니다.',
        info.prism + '과 ' + info.pyr + '의 면의 수는 둘 다 ' + (n + 1) + '개 이상입니다.'
      ];
      const falsePool = [
        { text: info.prism + '은 모서리가 ' + (n * 2 + 1) + '개입니다.', sol: info.prism + '의 모서리는 $' + n + ' \\times 3 = ' + (n * 3) + '$(개)이다.' },
        { text: info.pyr + '은 꼭짓점이 ' + n + '개입니다.', sol: info.pyr + '의 꼭짓점은 $' + n + ' + 1 = ' + (n + 1) + '$(개)이다.' },
        { text: info.prism + '은 꼭짓점이 ' + (n + 2) + '개입니다.', sol: info.prism + '의 꼭짓점은 $' + n + ' \\times 2 = ' + (n * 2) + '$(개)이다.' },
        { text: info.pyr + '은 모서리가 ' + (n * 3) + '개입니다.', sol: info.pyr + '의 모서리는 $' + n + ' \\times 2 = ' + (n * 2) + '$(개)이다.' },
        { text: info.pyr + '은 옆면의 모양이 모두 직사각형입니다.', sol: info.pyr + '의 옆면의 모양은 모두 삼각형이다.' },
        { text: info.prism + '과 ' + info.pyr + '은 밑면의 수가 같습니다.', sol: info.prism + '의 밑면은 $2$개이고, ' + info.pyr + '의 밑면은 $1$개이다.' }
      ];
      const falseItem = R.pick(falsePool);
      const wrongs = R.sample(trueStmts, 5);
      const { choices, answer } = H.choices(R, falseItem.text, wrongs);
      return {
        question: '다음 중 ' + info.prism + '과 ' + info.pyr + '에 대해 잘못 설명한 것을 고르세요.',
        choices,
        answer,
        solution: falseItem.sol
      };
    }
  });

  // 묶음 19 (번호 35, 36, 37, 38) - 3단계
  T.push({
    id: 'w60418',
    name: '각기둥 그림을 보고 밑면의 모양과 이름 찾기',
    pages: [35, 36, 37, 38],
    level: 3,
    gen(R) {
      const n = R.pick([3, 4, 5, 6]);
      const info = PRISM_INFO.find(x => x.n === n);
      const color = R.pick(COLORS);
      const lying = R.int(0, 1) === 0;
      const correct = '㉠ ' + info.poly + ', ㉡ ' + info.prism;
      const others = PRISM_INFO.slice(0, 4).filter(x => x.n !== n);
      const wrongs = [
        '㉠ ' + others[0].poly + ', ㉡ ' + others[0].prism,
        '㉠ ' + others[1].poly + ', ㉡ ' + others[1].prism,
        '㉠ ' + info.poly + ', ㉡ ' + info.pyr,
        '㉠ ' + others[2].poly + ', ㉡ ' + info.prism,
        '㉠ ' + info.poly + ', ㉡ ' + others[0].prism
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림과 같은 각기둥에서 밑면의 모양 ㉠과 각기둥의 이름 ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPrismE198H',
          input: {
            type: 'prism' + n,
            color,
            lying
          }
        },
        choices,
        answer,
        solution: '밑면의 모양이 ' + info.poly + '이므로 각기둥의 이름은 ' + info.prism + '이다.'
      };
    }
  });

  // 묶음 20 (번호 39, 40) - 4단계
  T.push({
    id: 'w60419',
    name: '각기둥의 구성 요소의 수가 다른 하나 찾기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const targetVal = R.pick([6, 8, 9, 10, 12]);
      const samePool = [];
      const diffPool = [];
      for (const info of PRISM_INFO.slice(0, 10)) {
        const items = [
          { text: info.prism + '의 면의 수', val: info.n + 2 },
          { text: info.prism + '의 옆면의 수', val: info.n },
          { text: info.prism + '의 한 밑면의 변의 수', val: info.n },
          { text: info.prism + '의 꼭짓점의 수', val: info.n * 2 },
          { text: info.prism + '의 모서리의 수', val: info.n * 3 },
          { text: info.prism + '의 밑면의 수', val: 2 }
        ];
        for (const it of items) {
          if (it.val === targetVal) samePool.push(it);
          else diffPool.push(it);
        }
      }
      const pickedSame = R.sample(samePool, 4);
      const pickedDiff = R.pick(diffPool);
      const { choices, answer } = H.choices(R, pickedDiff.text, pickedSame.map(x => x.text));
      return {
        question: '나타내는 수가 나머지 넷과 다른 하나를 고르세요.',
        choices,
        answer,
        solution: '나머지는 모두 $' + targetVal + '$개이지만, ' + pickedDiff.text + '는 $' + pickedDiff.val + '$개이다.'
      };
    }
  });

  // 묶음 21 (번호 41, 42) - 4단계
  T.push({
    id: 'w60420',
    name: '조건을 만족하는 각기둥의 꼭짓점·모서리·면의 수 구하기',
    pages: [41, 42],
    level: 4,
    gen(R) {
      const info = R.pick(PRISM_INFO.slice(0, 10));
      const n = info.n;
      const props = [
        { name: '면', count: n + 2 },
        { name: '꼭짓점', count: n * 2 },
        { name: '모서리', count: n * 3 }
      ];
      const [given, target] = R.sample(props, 2);
      const lines = [
        '두 밑면이 서로 평행하고 합동인 다각형입니다.',
        '옆면은 모두 직사각형입니다.',
        given.name + H.josa(given.name, '은는') + ' ' + given.count + '개입니다.'
      ];
      return {
        question: '다음 조건을 만족하는 입체도형의 ' + target.name + '의 수는 몇 개인지 구하세요.',
        figure: {
          tool: 'drawBoxTableE201H',
          input: { mode: 'box', bullets: true, lines }
        },
        answer: target.count,
        solution: '조건을 만족하는 입체도형은 각기둥이고, ' + given.name + '의 수가 $' + given.count + '$개이므로 ' + info.prism + '이다. 따라서 ' + target.name + '의 수는 $' + target.count + '$개이다.'
      };
    }
  });

  // 묶음 22 (번호 43, 44) - 3단계
  T.push({
    id: 'w60421',
    name: '두 각기둥의 구성 요소 표 완성하기 (3단계)',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const pair = R.sample(PRISM_INFO.slice(0, 10), 2);
      const p1 = pair[0], p2 = pair[1];
      const color = R.pick(COLORS);
      const askType = R.int(0, 2);
      let rows, ans, sol;
      if (askType === 0) {
        ans = p1.n * 2;
        rows = [
          ['한 밑면의 변의 수(개)', String(p1.n), String(p2.n)],
          ['꼭짓점의 수(개)', '□', String(p2.n * 2)],
          ['면의 수(개)', String(p1.n + 2), String(p2.n + 2)],
          ['모서리의 수(개)', String(p1.n * 3), String(p2.n * 3)]
        ];
        sol = p1.prism + '의 꼭짓점의 수는 $' + p1.n + ' \\times 2 = ' + ans + '$(개)이다.';
      } else if (askType === 1) {
        ans = p2.n * 3;
        rows = [
          ['한 밑면의 변의 수(개)', String(p1.n), String(p2.n)],
          ['꼭짓점의 수(개)', String(p1.n * 2), String(p2.n * 2)],
          ['면의 수(개)', String(p1.n + 2), String(p2.n + 2)],
          ['모서리의 수(개)', String(p1.n * 3), '□']
        ];
        sol = p2.prism + '의 모서리의 수는 $' + p2.n + ' \\times 3 = ' + ans + '$(개)이다.';
      } else {
        ans = p2.n + 2;
        rows = [
          ['한 밑면의 변의 수(개)', String(p1.n), String(p2.n)],
          ['꼭짓점의 수(개)', String(p1.n * 2), String(p2.n * 2)],
          ['면의 수(개)', String(p1.n + 2), '□'],
          ['모서리의 수(개)', String(p1.n * 3), String(p2.n * 3)]
        ];
        sol = p2.prism + '의 면의 수는 $' + p2.n + ' + 2 = ' + ans + '$(개)이다.';
      }
      return {
        question: '표를 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawRoundTableE179H',
          input: {
            headers: ['도형', p1.prism, p2.prism],
            rows,
            firstColShade: true,
            headerColor: color
          }
        },
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 23 (번호 45) - 3단계
  T.push({
    id: 'w60422',
    name: '눕힌 각기둥에서 높이를 나타내는 선분 찾기 (3단계)',
    pages: [45],
    level: 3,
    gen(R) {
      const n = R.pick([3, 4, 5, 6]);
      const startIdx = R.int(0, 14 - 2 * n);
      const v = KOR_LABELS.slice(startIdx, startIdx + 2 * n);
      const color = R.pick(COLORS);
      const info = PRISM_INFO.find(x => x.n === n);
      const idx = R.int(0, n - 1);
      const correct = '선분 ' + v[idx] + v[n + idx];
      const baseEdges = [];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        baseEdges.push('선분 ' + v[i] + v[j]);
        baseEdges.push('선분 ' + v[n + i] + v[n + j]);
      }
      const wrongs = R.sample(baseEdges, 5);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 ' + info.prism + '에서 높이를 나타내는 선분을 고르세요.',
        figure: {
          tool: 'drawPrismE198H',
          input: { type: 'prism' + n, color, lying: true, verts: v }
        },
        choices,
        answer,
        solution: '두 밑면에 수직인 선분의 길이가 각기둥의 높이이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 25 (번호 47, 48) - 3단계
  T.push({
    id: 'w60423',
    name: '그림의 각기둥에 대한 설명으로 틀린 것 찾기',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const n = R.pick([3, 4, 5, 6, 7, 8]);
      const info = PRISM_INFO.find(x => x.n === n);
      const color = R.pick(COLORS);
      const trueList = [
        '밑면의 모양은 ' + info.poly + '입니다.',
        '면은 ' + (n + 2) + '개입니다.',
        '옆면은 ' + n + '개입니다.',
        '모서리는 ' + (n * 3) + '개입니다.',
        '꼭짓점은 ' + (n * 2) + '개입니다.',
        '밑면은 2개입니다.',
        '옆면의 모양은 모두 직사각형입니다.'
      ];
      const otherInfo = R.pick(PRISM_INFO.slice(0, 8).filter(x => x.n !== n));
      const falsePool = [
        { text: '밑면의 모양은 ' + otherInfo.poly + '입니다.', sol: '밑면의 변이 $' + n + '$개이므로 밑면의 모양은 ' + info.poly + '이다.' },
        { text: '면은 ' + (n + 1) + '개입니다.', sol: info.prism + '의 면은 $' + n + ' + 2 = ' + (n + 2) + '$(개)이다.' },
        { text: '옆면은 ' + (n + 2) + '개입니다.', sol: info.prism + '의 옆면은 $' + n + '$개이다.' },
        { text: '모서리는 ' + (n * 2) + '개입니다.', sol: info.prism + '의 모서리는 $' + n + ' \\times 3 = ' + (n * 3) + '$(개)이다.' },
        { text: '꼭짓점은 ' + (n * 3) + '개입니다.', sol: info.prism + '의 꼭짓점은 $' + n + ' \\times 2 = ' + (n * 2) + '$(개)이다.' }
      ];
      const falseItem = R.pick(falsePool);
      const { choices, answer } = H.choices(R, falseItem.text, R.sample(trueList, 5));
      return {
        question: '그림의 도형에 대한 설명으로 틀린 것을 고르세요.',
        figure: {
          tool: 'drawPrismPyramidE201H',
          input: { mode: 'single', type: 'prism', n, color }
        },
        choices,
        answer,
        solution: falseItem.sol
      };
    }
  });

  // 묶음 26 (번호 49, 50) - 4단계
  T.push({
    id: 'w60424',
    name: '각기둥의 모든 모서리의 길이의 합 구하기',
    pages: [49, 50],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const isCuboid = true;
      if (isCuboid) {
        const w = R.int(6, 16);
        const d = R.int(4, 12);
        const h = R.int(3, 11);
        const sum = (w + d + h) * 4;
        return {
          question: '다음 사각기둥의 모든 모서리의 길이의 합은 몇 $\\text{cm}$인지 구하세요.',
          figure: {
            tool: 'drawPrismE198H',
            input: {
              type: 'cuboid',
              color,
              dims: [
                { edge: 'w', label: w + ' cm' },
                { edge: 'd', label: d + ' cm' },
                { edge: 'h', label: h + ' cm' }
              ]
            }
          },
          answer: sum,
          solution: '길이가 $' + w + '\\text{ cm}$, $' + d + '\\text{ cm}$, $' + h + '\\text{ cm}$인 모서리가 각각 $4$개씩 있으므로 모든 모서리의 길이의 합은 $(' + w + ' + ' + d + ' + ' + h + ') \\times 4 = ' + sum + '(\\text{cm})$이다.'
        };
      } else {
        const s1 = R.int(5, 14);
        const s2 = R.int(5, 14);
        const s3 = R.int(Math.abs(s1 - s2) + 2, s1 + s2 - 1);
        const h = R.int(5, 15);
        const sum = (s1 + s2 + s3) * 2 + h * 3;
        return {
          question: '다음 삼각기둥의 모든 모서리의 길이의 합은 몇 $\\text{cm}$인지 구하세요.',
          figure: {
            tool: 'drawPrismE198H',
            input: {
              type: 'prism3',
              color,
              dims: [
                { edge: 's1', label: s1 + ' cm' },
                { edge: 's2', label: s2 + ' cm' },
                { edge: 's3', label: s3 + ' cm' },
                { edge: 'h', label: h + ' cm' }
              ]
            }
          },
          answer: sum,
          solution: '두 밑면의 모서리의 길이의 합은 $(' + s1 + ' + ' + s2 + ' + ' + s3 + ') \\times 2 = ' + ((s1 + s2 + s3) * 2) + '(\\text{cm})$이고 옆면의 모서리의 길이의 합은 $' + h + ' \\times 3 = ' + (h * 3) + '(\\text{cm})$이므로 합은 $' + sum + '\\text{ cm}$이다.'
        };
      }
    }
  });

  // 묶음 27 (번호 51) - 4단계
  T.push({
    id: 'w60425',
    name: '사각기둥의 전개도를 접었을 때 맞닿는 점 찾기',
    pages: [51],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      // drawPrismNetE201H 의 rectNet 모드를 사용하여 14개 꼭짓점 기호 배치
      // rects: 옆면 4칸 (x:0..3, y:1), 윗밑면 (x:1, y:0), 아랫밑면 (x:1, y:2) 또는 (x:2, y:0)
      const topX = R.pick([1, 2]);
      const botX = 1;
      const rects = [
        { x: 0, y: 1, w: 1, h: 1 },
        { x: 1, y: 1, w: 1, h: 1 },
        { x: 2, y: 1, w: 1, h: 1 },
        { x: 3, y: 1, w: 1, h: 1 },
        { x: topX, y: 0, w: 1, h: 1 },
        { x: botX, y: 2, w: 1, h: 1 }
      ];
      // 14개 꼭짓점 좌표와 맞닿는 점 매핑
      let verts, pairs;
      if (topX === 2) {
        // 원본 51번과 같은 배치: 위 밑면이 3번째 칸(x=2..3, y=0..1), 아래 밑면이 2번째 칸(x=1..2, y=2..3)
        verts = [
          { x: 0, y: 1, label: 'ㄱ', dx: -8, dy: -4 },
          { x: 0, y: 2, label: 'ㄴ', dx: -8, dy: 12 },
          { x: 1, y: 2, label: 'ㄷ', dx: -8, dy: 14 },
          { x: 1, y: 3, label: 'ㄹ', dx: -8, dy: 12 },
          { x: 2, y: 3, label: 'ㅁ', dx: 8, dy: 12 },
          { x: 2, y: 2, label: 'ㅂ', dx: -6, dy: 14 },
          { x: 3, y: 2, label: 'ㅅ', dx: 6, dy: 14 },
          { x: 4, y: 2, label: 'ㅇ', dx: 10, dy: 12 },
          { x: 4, y: 1, label: 'ㅈ', dx: 10, dy: 4 },
          { x: 3, y: 0, label: 'ㅊ', dx: 10, dy: -4 },
          { x: 2, y: 0, label: 'ㅋ', dx: -8, dy: -4 },
          { x: 3, y: 1, label: 'ㅌ', dx: -8, dy: -5 },
          { x: 2, y: 1, label: 'ㅍ', dx: -8, dy: -5 },
          { x: 1, y: 1, label: 'ㅎ', dx: 0, dy: -6 }
        ];
        pairs = [
          { q: '점 ㄱ', a: '점 ㅈ', other: '점 ㅊ' },
          { q: '점 ㅈ', a: '점 ㄱ', other: '점 ㅊ' },
          { q: '점 ㅊ', a: '점 ㄱ', other: '점 ㅈ' },
          { q: '점 ㅋ', a: '점 ㅎ', other: '점 ㅍ' },
          { q: '점 ㅎ', a: '점 ㅋ', other: '점 ㅌ' },
          { q: '점 ㄴ', a: '점 ㅇ', other: '점 ㄹ' },
          { q: '점 ㄹ', a: '점 ㅇ', other: '점 ㄴ' },
          { q: '점 ㅇ', a: '점 ㄴ', other: '점 ㄹ' },
          { q: '점 ㅁ', a: '점 ㅅ', other: '점 ㅂ' },
          { q: '점 ㅅ', a: '점 ㅁ', other: '점 ㄷ' }
        ];
      } else {
        // 위 밑면이 2번째 칸(x=1..2, y=0..1), 아래 밑면도 2번째 칸(x=1..2, y=2..3)
        verts = [
          { x: 0, y: 1, label: 'ㄱ', dx: -8, dy: -4 },
          { x: 0, y: 2, label: 'ㄴ', dx: -8, dy: 12 },
          { x: 1, y: 2, label: 'ㄷ', dx: -8, dy: 14 },
          { x: 1, y: 3, label: 'ㄹ', dx: -8, dy: 12 },
          { x: 2, y: 3, label: 'ㅁ', dx: 8, dy: 12 },
          { x: 2, y: 2, label: 'ㅂ', dx: -6, dy: 14 },
          { x: 3, y: 2, label: 'ㅅ', dx: 6, dy: 14 },
          { x: 4, y: 2, label: 'ㅇ', dx: 10, dy: 12 },
          { x: 4, y: 1, label: 'ㅈ', dx: 10, dy: -4 },
          { x: 3, y: 1, label: 'ㅊ', dx: 0, dy: -6 },
          { x: 2, y: 1, label: 'ㅋ', dx: 6, dy: -5 },
          { x: 2, y: 0, label: 'ㅌ', dx: 8, dy: -4 },
          { x: 1, y: 0, label: 'ㅍ', dx: -8, dy: -4 },
          { x: 1, y: 1, label: 'ㅎ', dx: -8, dy: -5 }
        ];
        pairs = [
          { q: '점 ㄱ', a: '점 ㅍ', other: '점 ㅈ' },
          { q: '점 ㅍ', a: '점 ㅈ', other: '점 ㄱ' },
          { q: '점 ㅌ', a: '점 ㅊ', other: '점 ㅋ' },
          { q: '점 ㅊ', a: '점 ㅌ', other: '점 ㅎ' },
          { q: '점 ㄴ', a: '점 ㄹ', other: '점 ㅇ' },
          { q: '점 ㄹ', a: '점 ㅇ', other: '점 ㄴ' },
          { q: '점 ㅁ', a: '점 ㅅ', other: '점 ㅂ' },
          { q: '점 ㅅ', a: '점 ㅁ', other: '점 ㄷ' }
        ];
      }
      const picked = R.sample(pairs, 2);
      const p1 = picked[0], p2 = picked[1];
      const correct = '㉠ ' + p1.a + ', ㉡ ' + p2.a;
      const allLabels = KOR_LABELS.map(l => '점 ' + l);
      const pool1 = allLabels.filter(l => l !== p1.q && l !== p1.a && l !== p1.other);
      const pool2 = allLabels.filter(l => l !== p2.q && l !== p2.a && l !== p2.other);
      const wrongs = [
        '㉠ ' + p2.a + ', ㉡ ' + p1.a,
        '㉠ ' + p1.a + ', ㉡ ' + R.pick(pool2),
        '㉠ ' + R.pick(pool1) + ', ㉡ ' + p2.a,
        '㉠ ' + R.pick(pool1) + ', ㉡ ' + R.pick(pool2),
        '㉠ ' + pool1[0] + ', ㉡ ' + pool2[1],
        '㉠ ' + pool1[2] + ', ㉡ ' + pool2[3],
        '㉠ ' + pool1[1] + ', ㉡ ' + p2.a
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '전개도를 접었을 때 ' + p1.q + H.josa(p1.q, '과와') + ' 맞닿는 점 ㉠, ' + p2.q + H.josa(p2.q, '과와') + ' 맞닿는 점 ㉡을 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPrismNetE201H',
          input: {
            mode: 'rectNet',
            scale: 42,
            color,
            rects,
            verts
          }
        },
        choices,
        answer,
        solution: '전개도를 접었을 때 ' + p1.q + H.josa(p1.q, '은는') + ' ' + p1.a + H.josa(p1.a, '과와') + ' 맞닿고, ' + p2.q + H.josa(p2.q, '은는') + ' ' + p2.a + H.josa(p2.a, '과와') + ' 맞닿는다.'
      };
    }
  });

  // 묶음 28 (번호 52, 53, 54, 55) - 2단계
  T.push({
    id: 'w60426',
    name: '입체도형 중에서 각뿔 고르기',
    pages: [52, 53, 54, 55],
    level: 2,
    gen(R) {
      const pyr = R.pick(['pyramid3', 'pyramid4', 'pyramid5']);
      const others = R.sample(['prism3', 'prism4', 'prism5', 'prism6', 'cuboid', 'cone', 'cylinder', 'frustumCone', 'frustum4', 'sphere'], 4);
      const ansPos = R.int(0, 4);
      const types = others.slice();
      types.splice(ansPos, 0, pyr);
      const nums = ['①', '②', '③', '④', '⑤'];
      const cols = R.shuffle(COLORS).slice(0, 5);
      const items = types.map((t, idx) => ({
        label: nums[idx],
        type: t,
        color: cols[idx]
      }));
      return {
        question: '다음 입체도형 중에서 각뿔은 어느 것인지 고르세요.',
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 2, items }
        },
        choices: nums,
        answer: ansPos + 1,
        solution: '밑면이 다각형이고 옆면이 모두 삼각형인 입체도형은 ' + nums[ansPos] + '이다.'
      };
    }
  });

  return {
    unit: 'w604',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w604',e)}}
