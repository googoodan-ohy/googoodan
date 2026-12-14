// ---- w528
if(!CALLS['w528']){CALLS['w528']=1;try{
/**
 * drawBounceBallw528(input) : 공이 떨어져 땅에 한 번 닿았다가 튀어 오르는 그림을 그린다.
 * 필드: { initH: number, num: number, den: number }
 * 예시: { initH: 64, num: 3, den: 4 }
 */
function drawBounceBallw528(input) {
  const initH = input.initH || 60;
  const num = input.num || 3;
  const den = input.den || 4;
  const W = 240, H = 190;
  const yTop = 24, yBot = 166;
  const totalPx = yBot - yTop;
  const xGround1 = 30, xGround2 = 175;
  const xAxis = 135;
  const xBall = 60, xBounce = 96;
  const yPeak = yBot - totalPx * (num / den);

  let ticks = '';
  for (let i = 0; i <= den; i++) {
    const ty = yBot - (totalPx * i) / den;
    ticks += `<line x1="${xAxis - 4}" y1="${ty.toFixed(1)}" x2="${xAxis + 4}" y2="${ty.toFixed(1)}" stroke="#1B3A5B" stroke-width="1.5"/>`;
  }

  const c1x = xBall + (xBounce - xBall) * 0.55;
  const c2x = xBounce + (xAxis - xBounce) * 0.45;
  const pathD = `M ${xBall} ${yPeak.toFixed(1)} Q ${c1x.toFixed(1)} ${yPeak.toFixed(1)} ${xBounce} ${yBot} Q ${c2x.toFixed(1)} ${yTop} ${xAxis} ${yTop}`;

  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">` +
    `<rect x="${xGround1}" y="${yBot}" width="${xGround2 - xGround1}" height="5" fill="#AEDDCF"/>` +
    `<line x1="${xGround1}" y1="${yBot}" x2="${xGround2}" y2="${yBot}" stroke="#176E5C" stroke-width="2"/>` +
    `<line x1="${xBall}" y1="${yPeak.toFixed(1)}" x2="${xAxis}" y2="${yPeak.toFixed(1)}" stroke="#1B3A5B" stroke-width="1.2" stroke-dasharray="4,3"/>` +
    `<path d="${pathD}" fill="none" stroke="#ED764B" stroke-width="2"/>` +
    `<line x1="${xAxis}" y1="${yTop}" x2="${xAxis}" y2="${yBot}" stroke="#1B3A5B" stroke-width="1.6"/>` +
    ticks +
    `<circle cx="${xBall}" cy="${yPeak.toFixed(1)}" r="8" fill="#FFD166" stroke="#1B3A5B" stroke-width="1.5"/>` +
    `<text x="${xAxis + 12}" y="${((yTop + yBot) / 2 + 5).toFixed(1)}" font-family="sans-serif" font-size="16" fill="#1B3A5B">${initH} cm</text>` +
    `</svg>`;
}

/**
 * drawLTileWallw528(input) : ㄱ자/ㄴ자 모양 타일이 깔린 벽과 가, 나, 다 후보 타일을 그린다.
 * 필드: { ansIdx: 0|1|2, sizes: { w: number, h: number, t: number }[] }
 * 예시: { ansIdx: 0, sizes: [{w:36,h:36,t:18},{w:26,h:36,t:13},{w:36,h:26,t:13}] }
 */
function drawLTileWallw528(input) {
  const sizes = input.sizes || [{ w: 34, h: 34, t: 17 }, { w: 24, h: 34, t: 12 }, { w: 34, h: 24, t: 12 }];
  const W = 280, H = 215;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const gx = 62, gy = 10, cell = 38;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      const x = gx + c * cell, y = gy + r * cell, m = cell / 2;
      const p1 = `${x},${y} ${x + m},${y} ${x + m},${y + m} ${x + cell},${y + m} ${x + cell},${y + cell} ${x},${y + cell}`;
      const p2 = `${x + m},${y} ${x + cell},${y} ${x + cell},${y + m} ${x + m},${y + m}`;
      svg += `<polygon points="${p1}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>`;
      svg += `<polygon points="${p2}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>`;
    }
  }
  const cx = gx + 1.5 * cell, cy = gy + 2 * cell;
  svg += `<polygon points="${cx},${cy - 7} ${cx + 3},${cy - 2} ${cx + 8},${cy} ${cx + 3},${cy + 2} ${cx},${cy + 7} ${cx - 3},${cy + 2} ${cx - 8},${cy} ${cx - 3},${cy - 2}" fill="#FFFFFF" stroke="#E2553A" stroke-width="1.3"/>`;

  svg += `<rect x="20" y="136" width="240" height="70" rx="8" fill="none" stroke="#176E5C" stroke-width="1.5"/>`;
  const labels = ['가', '나', '다'];
  const xs = [55, 135, 210];
  for (let i = 0; i < 3; i++) {
    const s = sizes[i];
    const bx = xs[i], by = 152;
    const pts = `${bx},${by} ${bx + s.t},${by} ${bx + s.t},${by + s.h - s.t} ${bx + s.w},${by + s.h - s.t} ${bx + s.w},${by + s.h} ${bx},${by + s.h}`;
    svg += `<text x="${bx - 18}" y="${by + 16}" font-family="sans-serif" font-size="15" fill="#1B3A5B">${labels[i]}</text>`;
    svg += `<polygon points="${pts}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  }
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawBounceBallw528,
  drawLTileWallw528
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2단계)
  T.push({
    id: 'w52801',
    name: '단위분수의 곱셈과 크기 비교',
    pages: [1],
    level: 2,
    gen(R) {
      const dens = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3);
      const [a, b, c] = dens;
      const order = R.int(0, 1);
      const f2 = `\\frac{1}{${a}} \\times \\frac{1}{${b}}`;
      const f3 = `\\frac{1}{${a}} \\times \\frac{1}{${b}} \\times \\frac{1}{${c}}`;
      const leftTex = order === 0 ? f3 : f2;
      const rightTex = order === 0 ? f2 : f3;
      const boxLeft = order === 0 ? `F(1,${a}) × F(1,${b}) × F(1,${c})` : `F(1,${a}) × F(1,${b})`;
      const boxRight = order === 0 ? `F(1,${a}) × F(1,${b})` : `F(1,${a}) × F(1,${b}) × F(1,${c})`;
      const sign = order === 0 ? '<' : '>';
      const wrongSign = order === 0 ? '>' : '<';

      const correct = `$${leftTex} ${sign} ${rightTex}$`;
      const wrongs = [
        `$${leftTex} ${wrongSign} ${rightTex}$`,
        `$${leftTex} = ${rightTex}$`,
        `$${leftTex} ${wrongSign} \\frac{1}{${a * b}}$`,
        `$\\frac{1}{${a}} \\times \\frac{1}{${c}} = ${rightTex}$`,
        `$${leftTex} = \\frac{1}{${order === 0 ? a * b : a * b * c}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `두 식의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE181H',
          input: { lines: [`${boxLeft}  (○)  ${boxRight}`], align: 'center' }
        },
        choices,
        answer,
        solution: `$${f2}$에 $1$보다 작은 분수인 $\\frac{1}{${c}}$을 곱하면 원래 수보다 작아지므로 $${leftTex} ${sign} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 2 (번호 2, 4단계)
  T.push({
    id: 'w52802',
    name: '세 진분수의 곱셈의 크기 비교',
    pages: [2],
    level: 4,
    gen(R) {
      const pool = [
        [[1, 7], [4, 5], [7, 9], 4, 45],
        [[1, 2], [5, 8], [4, 5], 1, 4],
        [[2, 3], [3, 5], [5, 7], 2, 7],
        [[3, 4], [4, 9], [3, 5], 1, 5],
        [[2, 5], [5, 6], [3, 8], 1, 8],
        [[3, 7], [7, 8], [4, 9], 1, 6],
        [[5, 6], [3, 10], [4, 7], 1, 7],
        [[4, 9], [3, 8], [6, 7], 1, 7]
      ];
      let p1, p2;
      do {
        [p1, p2] = R.sample(pool, 2);
      } while (p1[3] * p2[4] === p2[3] * p1[4]);

      const v1 = p1[3] / p1[4];
      const v2 = p2[3] / p2[4];
      const sign = v1 < v2 ? '<' : '>';
      const wrongSign = v1 < v2 ? '>' : '<';

      const tex1 = `\\frac{${p1[0][0]}}{${p1[0][1]}} \\times \\frac{${p1[1][0]}}{${p1[1][1]}} \\times \\frac{${p1[2][0]}}{${p1[2][1]}}`;
      const tex2 = `\\frac{${p2[0][0]}}{${p2[0][1]}} \\times \\frac{${p2[1][0]}}{${p2[1][1]}} \\times \\frac{${p2[2][0]}}{${p2[2][1]}}`;
      const box1 = `F(${p1[0][0]},${p1[0][1]}) × F(${p1[1][0]},${p1[1][1]}) × F(${p1[2][0]},${p1[2][1]})`;
      const box2 = `F(${p2[0][0]},${p2[0][1]}) × F(${p2[1][0]},${p2[1][1]}) × F(${p2[2][0]},${p2[2][1]})`;

      const correct = `$${tex1} ${sign} ${tex2}$`;
      const wrongs = [
        `$${tex1} ${wrongSign} ${tex2}$`,
        `$${tex1} = ${tex2}$`,
        `$${tex1} = \\frac{${p2[3]}}{${p2[4]}}$`,
        `$\\frac{${p1[3]}}{${p1[4]}} ${wrongSign} ${tex2}$`,
        `$\\frac{${p1[3]}}{${p1[4]}} = \\frac{${p2[3]}}{${p2[4]}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `두 식의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE181H',
          input: { lines: [`${box1}  (○)  ${box2}`], align: 'center' }
        },
        choices,
        answer,
        solution: `$${tex1} = \\frac{${p1[3]}}{${p1[4]}}$이고, $${tex2} = \\frac{${p2[3]}}{${p2[4]}}$이므로 $${tex1} ${sign} ${tex2}$이다.`
      };
    }
  });

  // 묶음 3 (번호 3, 4, 4단계)
  T.push({
    id: 'w52803',
    name: '대분수인 직사각형의 넓이 구하기',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const pairs = [
        [[3, 1, 5], [2, 1, 4]],
        [[4, 1, 5], [2, 3, 4]],
        [[3, 1, 2], [2, 1, 3]],
        [[3, 2, 5], [1, 3, 4]],
        [[4, 1, 3], [2, 2, 5]],
        [[2, 3, 5], [1, 1, 4]],
        [[3, 3, 4], [2, 1, 5]],
        [[4, 1, 2], [2, 1, 4]],
        [[3, 1, 3], [2, 1, 5]],
        [[4, 2, 5], [1, 3, 4]]
      ];
      const [[w1, n1, d1], [w2, n2, d2]] = R.pick(pairs);
      const imp1 = w1 * d1 + n1;
      const imp2 = w2 * d2 + n2;
      const num = imp1 * imp2;
      const den = d1 * d2;
      const g = H.gcd(num, den);
      const rNum = num / g;
      const rDen = den / g;
      const ansW = Math.floor(rNum / rDen);
      const ansN = rNum % rDen;

      const fmt = (w, n, d) => {
        const gg = H.gcd(n, d);
        const nn = n / gg, dd = d / gg;
        if (nn === 0) return `$${w}\\text{ cm}^2$`;
        return w > 0 ? `$${w}\\frac{${nn}}{${dd}}\\text{ cm}^2$` : `$\\frac{${nn}}{${dd}}\\text{ cm}^2$`;
      };

      const correct = fmt(ansW, ansN, rDen);
      const wrongs = [
        fmt(w1 * w2, n1 * n2, d1 * d2),
        fmt(ansW - 1, ansN, rDen),
        fmt(ansW + 1, ansN, rDen),
        fmt(ansW, (ansN % (rDen - 1)) + 1 === ansN ? (ansN + 1 <= rDen - 1 ? ansN + 1 : 1) : (ansN % (rDen - 1)) + 1, rDen),
        fmt(w1 * w2, n1 + n2, d1 + d2)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['회색', '파랑', '초록', '노랑', '분홍']);

      return {
        question: `직사각형의 넓이는 몇 $\\text{cm}^2$인지 고르세요.`,
        figure: {
          tool: 'drawFracGeoE180H',
          input: {
            mode: 'rect',
            orient: 'h',
            color,
            hPos: 'bottom',
            dimH: `M(${w1},${n1},${d1}) cm`,
            dimV: `M(${w2},${n2},${d2}) cm`
          }
        },
        choices,
        answer,
        solution: `(직사각형의 넓이) $= ${w1}\\frac{${n1}}{${d1}} \\times ${w2}\\frac{${n2}}{${d2}} = \\frac{${imp1}}{${d1}} \\times \\frac{${imp2}}{${d2}} = ${ansW}\\frac{${ansN}}{${rDen}}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 4 (번호 5, 6, 4단계)
  T.push({
    id: 'w52804',
    name: '튀어 오른 공의 높이 구하기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const fracs = [
        [3, 4], [2, 5], [3, 5], [4, 5], [2, 3], [5, 6], [3, 8], [5, 8]
      ];
      const [num, den] = R.pick(fracs);
      const mult = R.int(8, 18);
      const initH = den * mult;
      const ans = num * mult;

      return {
        question: `$${initH}\\text{ cm}$ 높이에서 공을 떨어뜨렸습니다. 공은 땅에 닿으면 떨어진 높이의 $\\frac{${num}}{${den}}$만큼 튀어 오릅니다. 공이 땅에 한 번 닿았다가 튀어 올랐을 때의 높이는 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawBounceBallw528',
          input: { initH, num, den }
        },
        answer: ans,
        solution: `튀어 오른 공의 높이는 $${initH} \\times \\frac{${num}}{${den}} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 5 (번호 7, 8, 3단계)
  T.push({
    id: 'w52805',
    name: '서로 합동인 도형 찾기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const pairShapes = [
        [
          [[15, 40], [45, 18], [75, 40], [45, 62]],
          [[45, 12], [67, 42], [45, 72], [23, 42]]
        ],
        [
          [[35, 15], [55, 15], [37, 68], [17, 68]],
          [[15, 28], [68, 46], [68, 66], [15, 48]]
        ],
        [
          [[20, 16], [72, 16], [20, 66]],
          [[72, 18], [72, 68], [20, 68]]
        ]
      ];
      const labels = ['가', '나', '다', '라', '마', '바'];
      const order = R.shuffle([0, 1, 2, 3, 4, 5]);
      const items = new Array(6);
      const partnerOf = {};

      for (let p = 0; p < 3; p++) {
        const idx1 = order[p * 2];
        const idx2 = order[p * 2 + 1];
        partnerOf[idx1] = idx2;
        partnerOf[idx2] = idx1;
        items[idx1] = { label: labels[idx1], pts: pairShapes[p][0] };
        items[idx2] = { label: labels[idx2], pts: pairShapes[p][1] };
      }

      const askIdx = R.int(0, 5);
      const ansIdx = partnerOf[askIdx];
      const askLabel = labels[askIdx];
      const correct = `도형 ${labels[ansIdx]}`;
      const wrongs = labels.filter((_, i) => i !== askIdx && i !== ansIdx).map(l => `도형 ${l}`);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `도형 ${askLabel}와 서로 합동인 도형을 고르세요.`,
        figure: {
          tool: 'drawCongChoicesE185H',
          input: {
            mode: 'shapeBox',
            cols: 3,
            items
          }
        },
        choices,
        answer,
        solution: `도형 ${askLabel}를 돌리거나 옮기면 도형 ${labels[ansIdx]}와 완전히 포개어지므로 서로 합동이다.`
      };
    }
  });

  // 묶음 6 (번호 9, 10, 3단계)
  T.push({
    id: 'w52806',
    name: '깨진 타일과 바꾸어 붙일 수 있는 합동인 타일 찾기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const names = ['지아', '세영', '민준', '서연', '하은', '도윤'];
      const name = R.pick(names);
      const kind = R.pick(['hex', 'trap']);
      const labels = ['가', '나', '다', '라', '마'];
      const ansIdx = R.int(0, 4);

      let figure;
      if (kind === 'hex') {
        const wrongScales = [[1.25, 1.25], [0.75, 0.75], [1.15, 0.85], [0.85, 1.15]];
        const shuffledW = R.shuffle(wrongScales);
        let wi = 0;
        const candidates = labels.map((l, i) => {
          if (i === ansIdx) return { label: l, sx: 1, sy: 1 };
          const [sx, sy] = shuffledW[wi++];
          return { label: l, sx, sy };
        });
        figure = {
          tool: 'drawCongTileBoxE185H',
          input: { mode: 'hexTiles', color: R.pick(['파랑', '초록', '분홍']), candidates }
        };
      } else {
        const wrongDims = [
          [20, 44, 24],
          [14, 30, 32],
          [24, 36, 20],
          [16, 40, 26]
        ];
        const shuffledW = R.shuffle(wrongDims);
        let wi = 0;
        const candidates = labels.map((l, i) => {
          if (i === ansIdx) return { label: l, topW: 16, botW: 32, h: 28 };
          const [topW, botW, h] = shuffledW[wi++];
          return { label: l, topW, botW, h };
        });
        figure = {
          tool: 'drawCongTileBoxE185H',
          input: { mode: 'trapTiles', color: R.pick(['노랑', '초록', '하늘']), candidates }
        };
      }

      const correct = labels[ansIdx];
      const wrongs = labels.filter((_, i) => i !== ansIdx);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${name}네 집의 벽에서 깨진 타일을 새 타일로 바꾸어 붙이려고 합니다. 바꾸어 붙일 수 있는 타일을 찾아 기호를 고르세요.`,
        figure,
        choices,
        answer,
        solution: `깨진 타일과 모양과 크기가 같은 합동인 타일은 ${correct}이다.`
      };
    }
  });

  // 묶음 7 (번호 11, 12, 4단계)
  T.push({
    id: 'w52807',
    name: '합동인 두 도형에서 대응변의 길이와 대응각의 크기 구하기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const isTri = R.int(0, 1) === 0;
      if (isTri) {
        const side1 = R.int(6, 12);
        const side2 = R.int(13, 20);
        const angB = R.pick([55, 60, 65, 70, 75]);
        const angC = R.pick([30, 35, 40, 45]);
        const askOrder = R.int(0, 1);

        const figInput = {
          polys: [
            { pts: [[60, 40], [35, 130], [155, 130]] },
            { pts: [[310, 40], [215, 130], [335, 130]] }
          ],
          pts: {
            'ㄱ': [60, 28], 'ㄴ': [23, 135], 'ㄷ': [167, 135],
            'ㄹ': [310, 28], 'ㅁ': [203, 135], 'ㅂ': [347, 135]
          },
          dims: [
            { a: [60, 40], b: [35, 130], label: `${side1} cm`, bulge: -18 },
            { a: [35, 130], b: [155, 130], label: `${side2} cm`, bulge: 18 },
            { a: [215, 130], b: [335, 130], label: `㉡ cm`, bulge: 18 }
          ],
          angles: [
            { v: [35, 130], p: [155, 130], q: [60, 40], label: `${angB}°`, r: 22, dx: 8, dy: -6 },
            { v: [155, 130], p: [60, 40], q: [35, 130], label: `${angC}°`, r: 26, dx: -12, dy: -6 },
            { v: [215, 130], p: [335, 130], q: [310, 40], label: `㉠°`, r: 26, dx: 12, dy: -6 }
          ]
        };

        const correct = `㉠ $${angC}$, ㉡ $${side2}$`;
        const wrongs = [
          `㉠ $${angB}$, ㉡ $${side2}$`,
          `㉠ $${angC}$, ㉡ $${side1}$`,
          `㉠ $${180 - angB - angC}$, ㉡ $${side2}$`,
          `㉠ $${angB}$, ㉡ $${side1}$`,
          `㉠ $${180 - angB - angC}$, ㉡ $${side1}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `두 삼각형은 서로 합동입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: { tool: 'drawCongGeoE185H', input: figInput },
          choices,
          answer,
          solution: `합동인 두 삼각형에서 대응각의 크기는 같으므로 ㉠ $= ${angC}$이고, 대응변의 길이는 같으므로 ㉡ $= ${side2}$이다.`
        };
      } else {
        const sTop = R.int(7, 13);
        const sBot = R.int(3, 6);
        const aTop = R.pick([45, 50, 55, 60]);
        const aBot = R.pick([75, 80, 85, 95]);

        const figInput = {
          polys: [
            { pts: [[145, 25], [65, 95], [80, 145], [145, 160]] },
            { pts: [[215, 25], [215, 160], [280, 145], [295, 95]] }
          ],
          dims: [
            { a: [145, 25], b: [65, 95], label: `㉠ cm`, bulge: -18 },
            { a: [65, 95], b: [80, 145], label: `${sBot} cm`, bulge: -16 },
            { a: [215, 25], b: [295, 95], label: `${sTop} cm`, bulge: 18 }
          ],
          angles: [
            { v: [145, 25], p: [65, 95], q: [145, 160], label: `${aTop}°`, r: 26, dx: -12, dy: 14 },
            { v: [145, 160], p: [145, 25], q: [80, 145], label: `${aBot}°`, r: 22, dx: -14, dy: -8 },
            { v: [215, 160], p: [280, 145], q: [215, 25], label: `㉡°`, r: 22, dx: 16, dy: -8 }
          ]
        };

        const correct = `㉠ $${sTop}$, ㉡ $${aBot}$`;
        const wrongs = [
          `㉠ $${sBot}$, ㉡ $${aBot}$`,
          `㉠ $${sTop}$, ㉡ $${aTop}$`,
          `㉠ $${sBot}$, ㉡ $${aTop}$`,
          `㉠ $${sTop}$, ㉡ $${180 - aBot}$`,
          `㉠ $${sTop + sBot}$, ㉡ $${aBot}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `두 사각형은 서로 합동입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: { tool: 'drawCongGeoE185H', input: figInput },
          choices,
          answer,
          solution: `합동인 두 사각형에서 대응변의 길이와 대응각의 크기는 각각 같으므로 ㉠ $= ${sTop}$, ㉡ $= ${aBot}$이다.`
        };
      }
    }
  });

  // 묶음 8 (번호 13, 14, 4단계)
  T.push({
    id: 'w52808',
    name: '합동인 두 직사각형에서 넓이 구하기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const h1 = R.int(8, 18);
      const h2 = R.int(4, h1 - 2);
      const ans = h1 * h2;

      const figInput = {
        polys: [
          { pts: [[55, 30], [55, 150], [110, 150], [110, 30]], fill: R.pick(['연초록', '노랑', '하늘', '분홍']) },
          { pts: [[195, 65], [195, 120], [315, 120], [315, 65]], fill: R.pick(['연초록', '노랑', '하늘', '분홍']) }
        ],
        rightAngles: [
          { v: [55, 30], p: [55, 150], q: [110, 30] },
          { v: [55, 150], p: [110, 150], q: [55, 30] },
          { v: [110, 150], p: [110, 30], q: [55, 150] },
          { v: [110, 30], p: [55, 30], q: [110, 150] },
          { v: [195, 65], p: [195, 120], q: [315, 65] },
          { v: [195, 120], p: [315, 120], q: [195, 65] },
          { v: [315, 120], p: [315, 65], q: [195, 120] },
          { v: [315, 65], p: [195, 65], q: [315, 120] }
        ],
        pts: {
          'ㄱ': [43, 26], 'ㄴ': [43, 156], 'ㄷ': [122, 156], 'ㄹ': [122, 26],
          'ㅁ': [183, 61], 'ㅂ': [183, 126], 'ㅅ': [327, 126], 'ㅇ': [327, 61]
        },
        dims: [
          { a: [110, 30], b: [110, 150], label: `${h1} cm`, bulge: 18 },
          { a: [315, 65], b: [315, 120], label: `${h2} cm`, bulge: 18 }
        ]
      };

      return {
        question: `두 직사각형은 서로 합동입니다. 직사각형 ㅁㅂㅅㅇ의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: { tool: 'drawCongGeoE185H', input: figInput },
        answer: ans,
        solution: `변 ㅂㅅ의 대응변은 변 ㄹㄷ이므로 변 ㅂㅅ의 길이는 $${h1}\\text{ cm}$이다. 따라서 직사각형 ㅁㅂㅅㅇ의 넓이는 $${h1} \\times ${h2} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 9 (번호 15, 16, 4단계)
  T.push({
    id: 'w52809',
    name: '합동인 두 도형에 대한 설명 중 틀린 것 찾기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const isOverlapTri = R.int(0, 1) === 0;
      if (isOverlapTri) {
        const nameSets = [
          ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
          ['가', '나', '다', '라'],
          ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ']
        ];
        const [A, B, C, D] = R.pick(nameSets);
        const figInput = {
          polys: [
            { pts: [[50, 35], [115, 145], [245, 145]] },
            { pts: [[310, 35], [245, 145], [115, 145]] }
          ],
          pts: { [A]: [46, 22], [B]: [112, 162], [C]: [248, 162], [D]: [314, 22] }
        };

        const trues = [
          `점 ${B}의 대응점은 점 ${C}입니다.`,
          `점 ${A}의 대응점은 점 ${D}입니다.`,
          `변 ${A}${C}의 대응변은 변 ${D}${B}입니다.`,
          `변 ${A}${B}${H.josa(A+B,'과와')} 변 ${D}${C}의 길이는 같습니다.`,
          `각 ${A}${C}${B}의 대응각은 각 ${D}${B}${C}입니다.`,
          `각 ${B}${A}${C}${H.josa(B+A+C,'과와')} 각 ${C}${D}${B}의 크기는 같습니다.`
        ];
        const falses = [
          `각 ${A}${B}${C}${H.josa(A+B+C,'과와')} 각 ${D}${C}${A}의 크기는 같습니다.`,
          `변 ${A}${B}의 대응변은 변 ${D}${B}입니다.`,
          `점 ${A}의 대응점은 점 ${C}입니다.`,
          `각 ${A}${C}${B}${H.josa(A+C+B,'과와')} 각 ${D}${C}${B}의 크기는 같습니다.`
        ];
        const correct = R.pick(falses);
        const wrongs = R.sample(trues, 4);
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `삼각형 ${A}${B}${C}${H.josa(A+B+C,'과와')} 삼각형 ${D}${C}${B}${H.josa(D+C+B,'은는')} 서로 합동입니다. 잘못 설명한 것을 고르세요.`,
          figure: { tool: 'drawCongGeoE185H', input: figInput },
          choices,
          answer,
          solution: `삼각형 ${A}${B}${C}${H.josa(A+B+C,'과와')} 삼각형 ${D}${C}${B}에서 점 ${A}${H.josa(A,'과와')} 점 ${D}, 점 ${B}${H.josa(B,'과와')} 점 ${C}${H.josa(C,'이가')} 각각 대응점이다.`
        };
      } else {
        const figInput = {
          polys: [
            { pts: [[80, 45], [50, 115], [135, 145], [145, 40]] },
            { pts: [[280, 45], [310, 115], [225, 145], [215, 40]] }
          ],
          pts: {
            'ㄱ': [75, 32], 'ㄴ': [36, 120], 'ㄷ': [138, 160], 'ㄹ': [152, 28],
            'ㅁ': [208, 28], 'ㅂ': [222, 160], 'ㅅ': [324, 120], 'ㅇ': [285, 32]
          }
        };
        const trues = [
          `점 ㄹ의 대응점은 점 ㅁ입니다.`,
          `점 ㄱ의 대응점은 점 ㅇ입니다.`,
          `변 ㄱㄹ의 대응변은 변 ㅇㅁ입니다.`,
          `변 ㄴㄷ과 변 ㅅㅂ의 길이는 같습니다.`,
          `각 ㄴㄱㄹ과 각 ㅅㅇㅁ의 크기는 같습니다.`,
          `각 ㄱㄹㄷ과 각 ㅇㅁㅂ의 크기는 같습니다.`
        ];
        const falses = [
          `각 ㄴㄷㄹ의 대응각은 각 ㅂㅁㅇ입니다.`,
          `변 ㄱㄴ의 대응변은 변 ㅁㅂ입니다.`,
          `점 ㄴ의 대응점은 점 ㅂ입니다.`,
          `각 ㄱㄴㄷ과 각 ㅁㅂㅅ의 크기는 같습니다.`
        ];
        const correct = R.pick(falses);
        const wrongs = R.sample(trues, 4);
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `두 사각형은 서로 합동입니다. 잘못 설명한 것을 고르세요.`,
          figure: { tool: 'drawCongGeoE185H', input: figInput },
          choices,
          answer,
          solution: `두 사각형을 포개었을 때 점 ㄱ과 점 ㅇ, 점 ㄴ과 점 ㅅ, 점 ㄷ과 점 ㅂ, 점 ㄹ과 점 ㅁ이 각각 겹쳐진다.`
        };
      }
    }
  });

  // 묶음 10 (번호 17, 3단계)
  T.push({
    id: 'w52810',
    name: '모눈종이 위에서 도형 가와 합동인 도형 찾기',
    pages: [17],
    level: 3,
    gen(R) {
      const templates = [
        {
          prompt: [[1, 5], [5, 5], [4, 1]],
          ans: [[1, 1], [5, 1], [2, 5]],
          wrongs: [
            [[1, 1], [4, 1], [2, 5]],
            [[1, 5], [5, 5], [5, 1]],
            [[1, 2], [5, 2], [5, 4]],
            [[1, 5], [4, 5], [3, 1]]
          ]
        },
        {
          prompt: [[1, 5], [5, 5], [2, 2]],
          ans: [[1, 1], [5, 1], [4, 4]],
          wrongs: [
            [[1, 1], [5, 1], [3, 4]],
            [[1, 5], [4, 5], [4, 2]],
            [[1, 1], [5, 1], [5, 3]],
            [[1, 5], [4, 5], [1, 1]]
          ]
        },
        {
          prompt: [[1, 4], [4, 4], [4, 1]],
          ans: [[1, 1], [4, 1], [1, 4]],
          wrongs: [
            [[1, 1], [5, 1], [1, 4]],
            [[1, 5], [4, 5], [2, 1]],
            [[1, 4], [5, 4], [5, 2]],
            [[2, 5], [4, 5], [4, 1]]
          ]
        }
      ];
      const tpl = R.pick(templates);
      const ansIdx = R.int(0, 4);
      const shuffledW = R.shuffle(tpl.wrongs);
      const choicePolys = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) choicePolys.push({ pts: tpl.ans });
        else choicePolys.push({ pts: shuffledW[wi++] });
      }

      return {
        question: `다음 중 도형 가와 완전히 겹쳐지는 것을 고르세요.`,
        figure: {
          tool: 'drawCongGridE185H',
          input: {
            mode: 'promptChoices',
            cols: 6,
            rows: 6,
            prompt: { pts: tpl.prompt, label: '가', lx: 3, ly: 3.8 },
            choices: choicePolys
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `도형 가를 돌리거나 뒤집었을 때 모눈의 칸 수가 같아 완전히 겹쳐지는 도형은 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 11 (번호 18, 2단계)
  T.push({
    id: 'w52811',
    name: '모눈종이에서 합동인 도형 고르기',
    pages: [18],
    level: 2,
    gen(R) {
      const shapes = [
        {
          w: 3, h: 4,
          ans: [[0, 0], [3, 0], [3, 4], [0, 4]],
          wrongs: [
            [[0, 0], [2, 0], [2, 4], [0, 4]],
            [[0, 0], [4, 0], [4, 4], [0, 4]],
            [[1, 0], [4, 0], [3, 4], [0, 4]],
            [[0, 0], [5, 0], [5, 3], [0, 3]]
          ]
        },
        {
          w: 4, h: 2,
          ans: [[0, 0], [4, 0], [4, 2], [0, 2]],
          wrongs: [
            [[0, 0], [3, 0], [3, 2], [0, 2]],
            [[0, 0], [4, 0], [4, 3], [0, 3]],
            [[1, 0], [4, 0], [3, 2], [0, 2]],
            [[0, 0], [2, 0], [2, 3], [0, 3]]
          ]
        },
        {
          w: 3, h: 3,
          ans: [[0, 0], [3, 0], [3, 3], [0, 3]],
          wrongs: [
            [[0, 0], [2, 0], [2, 3], [0, 3]],
            [[0, 0], [4, 0], [4, 3], [0, 3]],
            [[1, 0], [4, 0], [3, 3], [0, 3]],
            [[0, 0], [4, 0], [4, 2], [0, 2]]
          ]
        }
      ];
      const tpl = R.pick(shapes);
      const ansIdx = R.int(0, 4);
      const shuffledW = R.shuffle(tpl.wrongs);
      const offsets = [1, 6, 12, 18, 24];
      const labels = ['가', '나', '다', '라', '마'];
      const items = [];
      let wi = 0;

      for (let i = 0; i < 5; i++) {
        const poly = i === ansIdx ? tpl.ans : shuffledW[wi++];
        const ox = offsets[i];
        const oy = 1;
        const pts = poly.map(([x, y]) => [ox + x, oy + y]);
        const minX = Math.min(...pts.map(p => p[0])), maxX = Math.max(...pts.map(p => p[0]));
        const minY = Math.min(...pts.map(p => p[1])), maxY = Math.max(...pts.map(p => p[1]));
        const centerX = (minX + maxX) / 2, centerY = (minY + maxY) / 2;
        items.push({
          pts,
          label: labels[i],
          // Even side lengths put the midpoint on a grid line; move the mark into a cell.
          lx: Number.isInteger(centerX) ? centerX - 0.5 : centerX,
          ly: Number.isInteger(centerY) ? centerY - 0.5 : centerY
        });
      }

      const correct = labels[ansIdx];
      const wrongs = labels.filter((_, i) => i !== ansIdx);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `모눈종이 위의 도형 중에서 가로가 $${tpl.w}$칸, 세로가 $${tpl.h}$칸인 직사각형과 완전히 겹쳐지는 것을 고르세요.`,
        figure: {
          tool: 'drawCongGridE185H',
          input: {
            mode: 'wideStrip',
            cols: 30,
            rows: 6,
            items
          }
        },
        choices,
        answer,
        solution: `가로가 $${tpl.w}$칸, 세로가 $${tpl.h}$칸인 직사각형과 모양과 크기가 같은 도형은 ${correct}이다.`
      };
    }
  });

  // 묶음 12 (번호 19, 20, 3단계)
  T.push({
    id: 'w52812',
    name: '합동인 도형에서 대응점, 대응변, 대응각 찾기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const isTri = R.int(0, 1) === 0;
      const askType = R.int(0, 2); // 0: 대응점, 1: 대응변, 2: 대응각

      if (isTri) {
        const figInput = {
          polys: [
            { pts: [[100, 30], [40, 155], [140, 155]] },
            { pts: [[280, 30], [220, 155], [320, 155]] }
          ],
          labels: [
            { x: 100, y: 16, text: 'ㄱ' }, { x: 26, y: 160, text: 'ㄴ' }, { x: 154, y: 160, text: 'ㄷ' },
            { x: 280, y: 16, text: 'ㄹ' }, { x: 206, y: 160, text: 'ㅁ' }, { x: 334, y: 160, text: 'ㅂ' }
          ]
        };
        const vMap = [['ㄱ', 'ㄹ'], ['ㄴ', 'ㅁ'], ['ㄷ', 'ㅂ']];
        const sMap = [['ㄱㄴ', 'ㄹㅁ'], ['ㄴㄷ', 'ㅁㅂ'], ['ㄱㄷ', 'ㄹㅂ']];
        const aMap = [['ㄱㄴㄷ', 'ㄹㅁㅂ'], ['ㄴㄷㄱ', 'ㅁㅂㄹ'], ['ㄴㄱㄷ', 'ㅁㄹㅂ']];

        if (askType === 0) {
          const [q, a] = R.pick(vMap);
          const correct = `점 ${a}`;
          const wrongs = ['점 ㄹ', '점 ㅁ', '점 ㅂ', '점 ㄱ', '점 ㄴ', '점 ㄷ'].filter(x => x !== correct && x !== `점 ${q}`);
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `두 삼각형은 서로 합동입니다. 점 ${q}의 대응점을 고르세요.`,
            figure: { tool: 'drawSymGeoE186H', input: figInput },
            choices,
            answer,
            solution: `두 삼각형을 포개었을 때 점 ${q}와 완전히 겹쳐지는 점은 ${correct}이다.`
          };
        } else if (askType === 1) {
          const [q, a] = R.pick(sMap);
          const correct = `변 ${a}`;
          const wrongs = ['변 ㄹㅁ', '변 ㅁㅂ', '변 ㄹㅂ'].filter(x => x !== correct);
          const { choices, answer } = H.choices(R, correct, [...wrongs, '변 ㄱㄴ', '변 ㄴㄷ']);
          return {
            question: `두 삼각형은 서로 합동입니다. 변 ${q}의 대응변을 고르세요.`,
            figure: { tool: 'drawSymGeoE186H', input: figInput },
            choices,
            answer,
            solution: `두 삼각형을 포개었을 때 변 ${q}과 완전히 겹쳐지는 변은 ${correct}이다.`
          };
        } else {
          const [q, a] = R.pick(aMap);
          const correct = `각 ${a}`;
          const wrongs = ['각 ㄹㅁㅂ', '각 ㅁㅂㄹ', '각 ㅁㄹㅂ', '각 ㄱㄴㄷ', '각 ㄴㄷㄱ'].filter(x => x !== correct);
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `두 삼각형은 서로 합동입니다. 각 ${q}의 대응각을 고르세요.`,
            figure: { tool: 'drawSymGeoE186H', input: figInput },
            choices,
            answer,
            solution: `두 삼각형을 포개었을 때 각 ${q}과 완전히 겹쳐지는 각은 ${correct}이다.`
          };
        }
      } else {
        const figInput = {
          polys: [
            { pts: [[80, 45], [40, 140], [140, 155], [140, 70]] },
            { pts: [[340, 60], [240, 45], [240, 130], [300, 155]] }
          ],
          labels: [
            { x: 80, y: 30, text: 'ㄱ' }, { x: 26, y: 145, text: 'ㄴ' }, { x: 152, y: 162, text: 'ㄷ' }, { x: 152, y: 65, text: 'ㄹ' },
            { x: 354, y: 58, text: 'ㅁ' }, { x: 228, y: 34, text: 'ㅂ' }, { x: 226, y: 138, text: 'ㅅ' }, { x: 308, y: 168, text: 'ㅇ' }
          ]
        };
        const vMap = [['ㅇ', 'ㄱ'], ['ㅁ', 'ㄴ'], ['ㅂ', 'ㄷ'], ['ㅅ', 'ㄹ']];
        const sMap = [['ㅅㅇ', 'ㄹㄱ'], ['ㅁㅂ', 'ㄴㄷ'], ['ㅂㅅ', 'ㄷㄹ'], ['ㅁㅇ', 'ㄴㄱ']];
        const aMap = [['ㅂㅅㅇ', 'ㄷㄹㄱ'], ['ㅁㅂㅅ', 'ㄴㄷㄹ'], ['ㅅㅇㅁ', 'ㄹㄱㄴ'], ['ㅇㅁㅂ', 'ㄱㄴㄷ']];

        if (askType === 0) {
          const [q, a] = R.pick(vMap);
          const correct = `점 ${a}`;
          const wrongs = ['점 ㄱ', '점 ㄴ', '점 ㄷ', '점 ㄹ', '점 ㅁ'].filter(x => x !== correct);
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `두 사각형은 서로 합동입니다. 점 ${q}의 대응점을 고르세요.`,
            figure: { tool: 'drawSymGeoE186H', input: figInput },
            choices,
            answer,
            solution: `두 사각형을 돌려서 포개었을 때 점 ${q}과 겹쳐지는 대응점은 ${correct}이다.`
          };
        } else if (askType === 1) {
          const [q, a] = R.pick(sMap);
          const correct = `변 ${a}`;
          const cn = (t) => t.split('').sort().join(''); const wrongs = ['변 ㄱㄴ', '변 ㄴㄷ', '변 ㄷㄹ', '변 ㄹㄱ', '변 ㅁㅂ'].filter(x => cn(x) !== cn(correct));
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `두 사각형은 서로 합동입니다. 변 ${q}의 대응변을 고르세요.`,
            figure: { tool: 'drawSymGeoE186H', input: figInput },
            choices,
            answer,
            solution: `두 사각형을 포개었을 때 변 ${q}과 겹쳐지는 대응변은 ${correct}이다.`
          };
        } else {
          const [q, a] = R.pick(aMap);
          const correct = `각 ${a}`;
          const wrongs = ['각 ㄱㄴㄷ', '각 ㄴㄷㄹ', '각 ㄷㄹㄱ', '각 ㄹㄱㄴ', '각 ㅁㅂㅅ'].filter(x => x !== correct);
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `두 사각형은 서로 합동입니다. 각 ${q}의 대응각을 고르세요.`,
            figure: { tool: 'drawSymGeoE186H', input: figInput },
            choices,
            answer,
            solution: `두 사각형을 포개었을 때 각 ${q}과 겹쳐지는 대응각은 ${correct}이다.`
          };
        }
      }
    }
  });

  // 묶음 13 (번호 21, 2단계)
  T.push({
    id: 'w52813',
    name: '상자 안에서 서로 합동인 두 도형 찾기',
    pages: [21],
    level: 2,
    gen(R) {
      const shapePool = [
        [
          [[15, 22], [75, 22], [75, 62], [15, 62]],
          [[25, 12], [65, 12], [65, 72], [25, 72]],
          [[45, 12], [73, 40], [45, 68], [17, 40]],
          [[20, 18], [70, 18], [70, 68], [20, 68]],
          [[18, 28], [72, 28], [72, 56], [18, 56]]
        ],
        [
          [[20, 65], [50, 15], [80, 65]],
          [[20, 15], [80, 15], [50, 65]],
          [[15, 65], [15, 15], [75, 65]],
          [[25, 60], [50, 25], [75, 60]],
          [[10, 65], [50, 15], [90, 65]]
        ]
      ];
      const set = R.pick(shapePool);
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const items = order.map((shapeIdx, i) => ({
        label: labels[i],
        pts: set[shapeIdx]
      }));

      const idx0 = order.indexOf(0);
      const idx1 = order.indexOf(1);
      const p1 = Math.min(idx0, idx1);
      const p2 = Math.max(idx0, idx1);

      const correct = `${labels[p1]}와 ${labels[p2]}`;
      const allPairs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = `${labels[i]}와 ${labels[j]}`;
          if (s !== correct) allPairs.push(s);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(allPairs));

      return {
        question: `서로 합동인 두 도형을 고르세요.`,
        figure: {
          tool: 'drawCongChoicesE185H',
          input: {
            mode: 'shapeBox',
            cols: 3,
            items
          }
        },
        choices,
        answer,
        solution: `모양과 크기가 같아서 돌렸을 때 완전히 포개어지는 두 도형은 ${correct}이다.`
      };
    }
  });

  // 묶음 14 (번호 22, 4단계)
  T.push({
    id: 'w52814',
    name: '여러 도형 중에서 서로 합동인 도형끼리 짝 지은 것 찾기',
    pages: [22],
    level: 4,
    gen(R) {
      const shapes = [
        [[18, 22], [72, 22], [72, 62], [18, 62]], // 0: rect1
        [[25, 15], [65, 65], [15, 65]],          // 1: rightTri1
        [[45, 12], [75, 42], [45, 72], [15, 42]], // 2: diamond A
        [[45, 12], [75, 42], [45, 72], [15, 42]], // 3: diamond B (congruent with 2)
        [[20, 62], [35, 22], [75, 22], [60, 62]], // 4: para1
        [[18, 22], [72, 22], [72, 62], [18, 62]]  // 5: rect2 (congruent with 0)
      ];
      const labels = ['가', '나', '다', '라', '마', '바'];
      const order = R.shuffle([0, 1, 2, 3, 4, 5]);
      const items = order.map((sIdx, i) => ({
        label: labels[i],
        pts: shapes[sIdx]
      }));

      const useRect = R.int(0, 1) === 0;
      const tA = useRect ? 0 : 2;
      const tB = useRect ? 5 : 3;
      const oA = useRect ? 2 : 0;
      const oB = useRect ? 3 : 5;

      const i1 = Math.min(order.indexOf(tA), order.indexOf(tB));
      const i2 = Math.max(order.indexOf(tA), order.indexOf(tB));
      const j1 = Math.min(order.indexOf(oA), order.indexOf(oB));
      const j2 = Math.max(order.indexOf(oA), order.indexOf(oB));

      const correct = `${labels[i1]}와 ${labels[i2]}`;
      const otherCorrect = `${labels[j1]}와 ${labels[j2]}`;
      const wrongs = [];
      for (let a = 0; a < 6; a++) {
        for (let b = a + 1; b < 6; b++) {
          const str = `${labels[a]}와 ${labels[b]}`;
          if (str !== correct && str !== otherCorrect) wrongs.push(str);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));

      return {
        question: `서로 합동인 도형끼리 바르게 짝 지어진 것을 고르세요.`,
        figure: {
          tool: 'drawCongChoicesE185H',
          input: {
            mode: 'shapeBox',
            cols: 3,
            items
          }
        },
        choices,
        answer,
        solution: `모양과 크기가 같아서 완전히 포개어지는 합동인 도형은 ${correct}이다.`
      };
    }
  });

  // 묶음 15 (번호 23, 24, 3단계)
  T.push({
    id: 'w52815',
    name: '합동인 두 삼각형에서 모르는 각의 크기 구하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const angB = R.pick([55, 60, 65, 70, 75]);
      const angC = R.pick([30, 35, 40, 45]);
      const angA = 180 - angB - angC;
      const s1 = R.int(7, 12);
      const s2 = R.int(13, 19);
      const askVertex = R.pick(['A', 'B']);

      const figInput = {
        polys: [
          { pts: [[60, 40], [35, 130], [155, 130]] },
          { pts: [[310, 40], [215, 130], [335, 130]] }
        ],
        pts: {
          'ㄱ': [60, 26], 'ㄴ': [23, 135], 'ㄷ': [167, 135],
          'ㄹ': [310, 26], 'ㅁ': [203, 135], 'ㅂ': [347, 135]
        },
        dims: [
          { a: [60, 40], b: [35, 130], label: `${s1} cm`, bulge: -18 },
          { a: [35, 130], b: [155, 130], label: `${s2} cm`, bulge: 18 }
        ],
        angles: [
          { v: [35, 130], p: [155, 130], q: [60, 40], label: `${angB}°`, r: 22, dx: 8, dy: -6 },
          { v: [155, 130], p: [60, 40], q: [35, 130], label: `${angC}°`, r: 26, dx: -12, dy: -6 }
        ]
      };

      const ans = askVertex === 'A' ? angA : angB;
      const askName = askVertex === 'A' ? '각 ㅁㄹㅂ' : '각 ㄹㅂㅁ';

      return {
        question: `삼각형 ㄱㄴㄷ과 삼각형 ㄹㅂㅁ은 서로 합동입니다. ${askName}의 크기는 몇 도($°$)인지 구하세요.`,
        figure: { tool: 'drawCongGeoE185H', input: figInput },
        answer: ans,
        solution: askVertex === 'A'
          ? `(각 ㄴㄱㄷ) $= 180° - (${angB}° + ${angC}°) = ${angA}°$이고, ${askName}의 대응각은 각 ㄴㄱㄷ이므로 $${angA}°$이다.`
          : `${askName}의 대응각은 각 ㄱㄴㄷ이므로 ${askName}의 크기는 $${angB}°$이다.`
      };
    }
  });

  // 묶음 16 (번호 25, 4단계)
  T.push({
    id: 'w52816',
    name: '합동인 직각삼각형의 넓이 구하기',
    pages: [25],
    level: 4,
    gen(R) {
      const pairs = [];
      for (let b0 = 3; b0 <= 12; b0++) for (let h0 = 3; h0 <= 12; h0++) if (b0 !== h0 && (b0 * h0) % 2 === 0) pairs.push([b0, h0]);
      const [b, h] = R.pick(pairs);
      const ans = (b * h) / 2;

      const figInput = {
        polys: [
          { pts: [[45, 40], [125, 40], [125, 145]] },
          { pts: [[210, 145], [315, 145], [315, 65]] }
        ],
        rightAngles: [
          { v: [125, 40], p: [45, 40], q: [125, 145] },
          { v: [315, 145], p: [210, 145], q: [315, 65] }
        ],
        pts: {
          'ㄱ': [33, 40], 'ㄷ': [137, 40], 'ㄴ': [125, 158],
          'ㄹ': [198, 148], 'ㅁ': [327, 148], 'ㅂ': [315, 53]
        },
        dims: [
          { a: [45, 40], b: [125, 40], label: `${b} cm`, bulge: -16 },
          { a: [125, 40], b: [125, 145], label: `${h} cm`, bulge: 18 }
        ]
      };

      return {
        question: `두 직각삼각형이 서로 합동일 때, 오른쪽 삼각형 ㄹㅁㅂ의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: { tool: 'drawCongGeoE185H', input: figInput },
        answer: ans,
        solution: `합동인 두 도형의 넓이는 같으므로 삼각형 ㄹㅁㅂ의 넓이는 $${b} \\times ${h} \\div 2 = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 17 (번호 26, 3단계)
  T.push({
    id: 'w52817',
    name: '욕실에서 깨진 정육각형 타일과 합동인 타일 찾기',
    pages: [26],
    level: 3,
    gen(R) {
      const names = ['지아', '수호', '서윤', '하준', '예은', '지호'];
      const name = R.pick(names);
      const labels = ['가', '나', '다', '라', '마'];
      const ansIdx = R.int(0, 4);
      const wrongScales = R.shuffle([[1.3, 1.3], [0.75, 0.75], [1.15, 0.8], [0.8, 1.15]]);
      let wi = 0;
      const candidates = labels.map((l, i) => {
        if (i === ansIdx) return { label: l, sx: 1, sy: 1 };
        const [sx, sy] = wrongScales[wi++];
        return { label: l, sx, sy };
      });

      const correct = labels[ansIdx];
      const wrongs = labels.filter((_, i) => i !== ansIdx);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${name}네 집의 욕실에서 깨진 타일을 새 타일로 바꾸어 붙이려고 합니다. 다섯 타일 중에서 바꾸어 붙일 수 있는 타일을 고르세요.`,
        figure: {
          tool: 'drawCongTileBoxE185H',
          input: {
            mode: 'hexTiles',
            color: R.pick(['파랑', '초록', '하늘', '분홍']),
            candidates
          }
        },
        choices,
        answer,
        solution: `욕실의 깨진 타일과 모양과 크기가 완전히 같은 합동인 타일은 ${correct}이다.`
      };
    }
  });

  // 묶음 18 (번호 27, 4단계)
  T.push({
    id: 'w52818',
    name: '욕실 벽에서 깨진 ㄴ자 모양 타일과 합동인 타일 찾기',
    pages: [27],
    level: 4,
    gen(R) {
      const names = ['주원', '서준', '지유', '하율', '도현', '채원'];
      const name = R.pick(names);
      const ansIdx = R.int(0, 2);
      const wrongPool = [
        { w: 22, h: 36, t: 11 },
        { w: 36, h: 22, t: 11 },
        { w: 26, h: 26, t: 13 },
        { w: 42, h: 42, t: 21 }
      ];
      const pickedW = R.sample(wrongPool, 2);
      const sizes = [];
      let wi = 0;
      for (let i = 0; i < 3; i++) {
        if (i === ansIdx) sizes.push({ w: 36, h: 36, t: 18 });
        else sizes.push(pickedW[wi++]);
      }

      const labels = ['가', '나', '다'];
      const correct = labels[ansIdx];
      const wrongs = ['가', '나', '다', '가, 나', '나, 다'].filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${name}${H.josa(name, '이') === '이' ? '이' : ''}네 집의 욕실 벽에서 깨진 타일을 새 타일로 바꾸어 붙이려고 합니다. 가, 나, 다 타일 중에서 바꾸어 붙일 수 있는 타일을 고르세요.`,
        figure: {
          tool: 'drawLTileWallw528',
          input: { ansIdx, sizes }
        },
        choices,
        answer,
        solution: `깨진 타일과 모양과 크기가 완전히 같은 타일은 ${correct}이다.`
      };
    }
  });

  // 묶음 19 (번호 28, 29, 30, 31, 32, 2단계)
  T.push({
    id: 'w52819',
    name: '선대칭도형 찾거나 선대칭도형이 아닌 것 찾기',
    pages: [28, 29, 30, 31, 32],
    level: 2,
    gen(R) {
      const symPool = ['semi', 'isoTrap', 'isoTri', 'equiTri', 'rect', 'sq', 'rhom', 'reg5', 'reg6', 'circle', 'house', 'dArrow'];
      const nonSymPool = ['para', 'rightTri', 'rightTrap', 'sSemi', 'sStep', 'zStep'];
      const askSym = R.int(0, 1) === 0;

      const ansKind = askSym ? R.pick(symPool) : R.pick(nonSymPool);
      const wrongKinds = askSym ? R.sample(nonSymPool, 4) : R.sample(symPool, 4);
      const ansIdx = R.int(0, 4);
      const nums = ['①', '②', '③', '④', '⑤'];
      const items = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        items.push({
          label: nums[i],
          kind: i === ansIdx ? ansKind : wrongKinds[wi++]
        });
      }

      return {
        question: askSym
          ? `다음 중 선대칭도형인 것을 고르세요.`
          : `다음 중 선대칭도형이 아닌 것을 고르세요.`,
        figure: {
          tool: 'drawSymChoicesE186H',
          input: { cols: 3, items }
        },
        choices: nums,
        answer: ansIdx + 1,
        solution: askSym
          ? `한 직선을 따라 접었을 때 완전히 겹쳐지는 선대칭도형은 ${nums[ansIdx]}이다.`
          : `${nums[ansIdx]}은 어느 직선을 따라 접어도 완전히 겹쳐지지 않으므로 선대칭도형이 아니다.`
      };
    }
  });

  // 묶음 20 (번호 33, 34, 35, 3단계)
  T.push({
    id: 'w52820',
    name: '선대칭도형의 대칭축을 잘못 그린 것 찾기',
    pages: [33, 34, 35],
    level: 3,
    gen(R) {
      const goodPool = [
        { kind: 'mShape', axis: 'v' },
        { kind: 'circle', axis: 'h' },
        { kind: 'house', axis: 'h' },
        { kind: 'isoTrap', axis: 'v' },
        { kind: 'rhom', axis: 'v' },
        { kind: 'rect', axis: 'h' },
        { kind: 'reg6', axis: 'v' },
        { kind: 'oval', axis: 'h' }
      ];
      const badPool = [
        { kind: 'equiTri', axis: 'h' },
        { kind: 'isoTri', axis: 'h' },
        { kind: 'isoTrap', axis: 'h' },
        { kind: 'semi', axis: 'h' },
        { kind: 'mShape', axis: 'h' },
        { kind: 'house', axis: 'v' }
      ];

      const badItem = R.pick(badPool);
      const goodItems = R.sample(goodPool.filter(g => g.kind !== badItem.kind), 4);
      const ansIdx = R.int(0, 4);
      const nums = ['①', '②', '③', '④', '⑤'];
      const items = [];
      let gi = 0;
      for (let i = 0; i < 5; i++) {
        const it = i === ansIdx ? badItem : goodItems[gi++];
        items.push({ label: nums[i], kind: it.kind, axis: it.axis });
      }

      return {
        question: `선대칭도형의 대칭축을 잘못 그린 것을 고르세요.`,
        figure: {
          tool: 'drawSymChoicesE186H',
          input: { cols: 3, items }
        },
        choices: nums,
        answer: ansIdx + 1,
        solution: `${nums[ansIdx]}은 그려진 직선을 따라 접었을 때 완전히 겹쳐지지 않으므로 대칭축을 잘못 그린 것이다.`
      };
    }
  });

  // 묶음 21 (번호 36, 4단계)
  T.push({
    id: 'w52821',
    name: '선대칭도형의 대칭축을 바르게 나타낸 것 찾기',
    pages: [36],
    level: 4,
    gen(R) {
      const goodPool = [
        { kind: 'mShape', axis: 'v' },
        { kind: 'circle', axis: 'h' },
        { kind: 'isoTrap', axis: 'v' },
        { kind: 'rhom', axis: 'v' },
        { kind: 'reg6', axis: 'v' },
        { kind: 'dArrow', axis: 'h' }
      ];
      const badPool = [
        { kind: 'star5', axis: 'h' },
        { kind: 'equiTri', axis: 'h' },
        { kind: 'isoTri', axis: 'h' },
        { kind: 'isoTrap', axis: 'h' },
        { kind: 'semi', axis: 'h' },
        { kind: 'mShape', axis: 'h' }
      ];

      const goodItem = R.pick(goodPool);
      const badItems = R.sample(badPool.filter(b => b.kind !== goodItem.kind), 4);
      const ansIdx = R.int(0, 4);
      const nums = ['①', '②', '③', '④', '⑤'];
      const items = [];
      let bi = 0;
      for (let i = 0; i < 5; i++) {
        const it = i === ansIdx ? goodItem : badItems[bi++];
        items.push({ label: nums[i], kind: it.kind, axis: it.axis });
      }

      return {
        question: `선대칭도형의 대칭축을 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawSymChoicesE186H',
          input: { cols: 3, items }
        },
        choices: nums,
        answer: ansIdx + 1,
        solution: `그려진 직선을 따라 접었을 때 완전히 겹쳐지는 것은 ${nums[ansIdx]}이다.`
      };
    }
  });

  // 묶음 22 (번호 37, 38, 4단계)
  T.push({
    id: 'w52822',
    name: '선대칭도형에서 대응점, 대응변, 대응각에 대한 설명 찾기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const isHouse = R.int(0, 1) === 0;
      const figInput = isHouse
        ? {
            mode: 'single',
            cols: 8,
            rows: 7,
            cell: 24,
            axis: { p1: [4, 0], p2: [4, 7], labels: ['ㅅ', 'ㅇ'] },
            polys: [{ pts: [[4, 1], [1, 3], [1, 6], [7, 6], [7, 3]], fill: '#f4f8ff' }],
            pts: [
              { c: 4, r: 1, label: 'ㄱ', dx: -10, dy: -8 },
              { c: 1, r: 3, label: 'ㄴ', dx: -12, dy: -4 },
              { c: 1, r: 6, label: 'ㄷ', dx: -12, dy: 12 },
              { c: 4, r: 6, label: 'ㄹ', dx: -10, dy: 14 },
              { c: 7, r: 6, label: 'ㅁ', dx: 12, dy: 12 },
              { c: 7, r: 3, label: 'ㅂ', dx: 12, dy: -4 }
            ]
          }
        : {
            mode: 'single',
            cols: 8,
            rows: 6,
            cell: 26,
            axis: { p1: [4, 0], p2: [4, 6], labels: ['ㅅ', 'ㅇ'] },
            polys: [{ pts: [[4, 1], [1, 3], [2, 5], [6, 5], [7, 3]], fill: '#f4f8ff' }],
            pts: [
              { c: 4, r: 1, label: 'ㄱ', dx: -10, dy: -8 },
              { c: 1, r: 3, label: 'ㄴ', dx: -12, dy: 0 },
              { c: 2, r: 5, label: 'ㄷ', dx: -10, dy: 14 },
              { c: 4, r: 5, label: 'ㄹ', dx: -10, dy: 14 },
              { c: 6, r: 5, label: 'ㅁ', dx: 10, dy: 14 },
              { c: 7, r: 3, label: 'ㅂ', dx: 12, dy: 0 }
            ]
          };

      const trues = [
        `점 ㄴ의 대응점은 점 ㅂ입니다.`,
        `점 ㄷ의 대응점은 점 ㅁ입니다.`,
        `변 ㄱㄴ의 대응변은 변 ㄱㅂ입니다.`,
        `변 ㄴㄷ의 대응변은 변 ㅂㅁ입니다.`,
        `변 ㄷㄹ의 대응변은 변 ㅁㄹ입니다.`,
        `각 ㄱㄴㄷ의 대응각은 각 ㄱㅂㅁ입니다.`,
        `각 ㄴㄷㄹ의 대응각은 각 ㅂㅁㄹ입니다.`
      ];
      const falses = [
        `점 ㄷ의 대응점은 점 ㅂ입니다.`,
        `점 ㄴ의 대응점은 점 ㅁ입니다.`,
        `변 ㅂㅁ의 대응변은 변 ㄷㅁ입니다.`,
        `변 ㄱㄴ의 대응변은 변 ㅂㅁ입니다.`,
        `각 ㄱㄴㄷ의 대응각은 각 ㄹㅁㅂ입니다.`,
        `각 ㄴㄷㄹ의 대응각은 각 ㄱㅂㅁ입니다.`
      ];

      const askTrue = R.int(0, 1) === 0;
      const correct = askTrue ? R.pick(trues) : R.pick(falses);
      const wrongs = askTrue ? R.sample(falses, 4) : R.sample(trues, 4);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: askTrue
          ? `직선 ㅅㅇ을 대칭축으로 하는 선대칭도형입니다. 바르게 설명한 것을 고르세요.`
          : `직선 ㅅㅇ을 대칭축으로 하는 선대칭도형입니다. 잘못 설명한 것을 고르세요.`,
        figure: { tool: 'drawSymGridE187H', input: figInput },
        choices,
        answer,
        solution: `대칭축 ㅅㅇ을 따라 접으면 점 ㄴ과 점 ㅂ, 점 ㄷ과 점 ㅁ이 각각 겹쳐진다.`
      };
    }
  });

  // 묶음 23 (번호 39, 40, 4단계)
  T.push({
    id: 'w52823',
    name: '선대칭도형에서 대칭축 찾기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const shapes = [
        {
          poly: [[180, 30], [240, 75], [205, 105], [240, 135], [180, 180], [120, 135], [155, 105], [120, 75]],
          symAxes: ['v', 'h']
        },
        {
          poly: [[120, 40], [240, 40], [210, 105], [240, 170], [120, 170], [150, 105]],
          symAxes: ['v', 'h']
        },
        {
          poly: [[180, 25], [245, 75], [220, 170], [140, 170], [115, 75]],
          symAxes: ['v']
        }
      ];
      const tpl = R.pick(shapes);
      const axisPool = {
        v: { p1: [180, 12], p2: [180, 196], lx: 180, ly: 10 },
        h: { p1: [85, 105], p2: [275, 105], lx: 73, ly: 110 },
        hTop: { p1: [85, 75], p2: [275, 75], lx: 73, ly: 80 },
        diag1: { p1: [105, 35], p2: [255, 175], lx: 95, ly: 32 },
        diag2: { p1: [105, 175], p2: [255, 35], lx: 95, ly: 185 },
        offV: { p1: [150, 15], p2: [150, 195], lx: 150, ly: 12 }
      };

      const ansKey = R.pick(tpl.symAxes);
      const wrongKeys = Object.keys(axisPool).filter(k => !tpl.symAxes.includes(k));
      const pickedWrongs = R.sample(wrongKeys, 4);

      const ansIdx = R.int(0, 4);
      const nums = ['①', '②', '③', '④', '⑤'];
      const lines = [];
      const pts = [];
      let wi = 0;

      for (let i = 0; i < 5; i++) {
        const key = i === ansIdx ? ansKey : pickedWrongs[wi++];
        const ax = axisPool[key];
        lines.push({ p1: ax.p1, p2: ax.p2, color: '#d63384', sw: 1.8 });
        pts.push({ x: ax.lx, y: ax.ly, label: nums[i] });
      }

      return {
        question: `선대칭도형에서 대칭축을 찾아 고르세요.`,
        figure: {
          tool: 'drawSymGeoE187H',
          input: {
            w: 360,
            h: 210,
            polys: [{ pts: tpl.poly }],
            lines,
            pts
          }
        },
        choices: nums,
        answer: ansIdx + 1,
        solution: `그 직선을 따라 접었을 때 양쪽이 완전히 포개어지는 대칭축은 ${nums[ansIdx]}이다.`
      };
    }
  });

  // 묶음 24 (번호 41, 2단계)
  T.push({
    id: 'w52824',
    name: '하트·오각형 등 선대칭도형의 대칭축 기호 찾기',
    pages: [41],
    level: 2,
    gen(R) {
      const shapes = [
        [[180, 55], [205, 32], [235, 38], [248, 68], [230, 112], [180, 170], [130, 112], [112, 68], [125, 38], [155, 32]],
        [[180, 28], [250, 82], [224, 165], [136, 165], [110, 82]],
        [[180, 25], [245, 95], [215, 95], [215, 170], [145, 170], [145, 95], [115, 95]]
      ];
      const poly = R.pick(shapes);
      const axisSpecs = [
        { p1: [180, 12], p2: [180, 188], lx: 180, ly: 10, isSym: true },
        { p1: [105, 35], p2: [255, 175], lx: 94, ly: 34, isSym: false },
        { p1: [85, 105], p2: [275, 105], lx: 72, ly: 110, isSym: false },
        { p1: [105, 175], p2: [255, 35], lx: 94, ly: 180, isSym: false },
        { p1: [145, 15], p2: [215, 185], lx: 135, ly: 14, isSym: false }
      ];
      const shuffled = R.shuffle(axisSpecs);
      const labels = ['가', '나', '다', '라', '마'];
      const lines = [];
      const pts = [];
      let ansLabel = '가';

      shuffled.forEach((ax, i) => {
        lines.push({ p1: ax.p1, p2: ax.p2, color: '#d63384', sw: 1.8 });
        pts.push({ x: ax.lx, y: ax.ly, label: labels[i] });
        if (ax.isSym) ansLabel = labels[i];
      });

      const wrongs = labels.filter(l => l !== ansLabel);
      const { choices, answer } = H.choices(R, ansLabel, wrongs);

      return {
        question: `선대칭도형의 대칭축을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawSymGeoE187H',
          input: {
            w: 360,
            h: 205,
            polys: [{ pts: poly }],
            lines,
            pts
          }
        },
        choices,
        answer,
        solution: `도형을 반으로 접었을 때 완전히 포개어지는 직선은 ${ansLabel}이다.`
      };
    }
  });

  // 묶음 25 (번호 42, 3단계)
  T.push({
    id: 'w52825',
    name: '선대칭도형인 알파벳과 대칭축의 수 구하기 (3단계)',
    pages: [42],
    level: 3,
    gen(R) {
      const symPool = [
        ['C', 1], ['A', 1], ['M', 1], ['T', 1], ['U', 1], ['V', 1], ['W', 1], ['Y', 1], ['H', 2], ['X', 2]
      ];
      const nonSymPool = ['N', 'S', 'P', 'F', 'G', 'J', 'L', 'R', 'Z'];

      const [symChar, axisCnt] = R.pick(symPool);
      const wrongChars = R.sample(nonSymPool, 4);
      const ansIdx = R.int(0, 4);
      const items = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        items.push(i === ansIdx ? symChar : wrongChars[wi++]);
      }

      const correct = `${items[ansIdx]}, $${axisCnt}$개`;
      const wrongs = [
        `${items[ansIdx]}, $${axisCnt === 1 ? 2 : 1}$개`,
        `${items[(ansIdx + 1) % 5]}, $1$개`,
        `${items[(ansIdx + 2) % 5]}, $2$개`,
        `${items[(ansIdx + 3) % 5]}, $1$개`,
        `${items[(ansIdx + 4) % 5]}, $2$개`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `다음 알파벳 중에서 선대칭도형인 알파벳과 그 대칭축의 수를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSymChoicesE187H',
          input: { mode: 'letters5', items }
        },
        choices,
        answer,
        solution: `선대칭도형인 알파벳은 ${symChar}이고, 대칭축은 $${axisCnt}$개이다.`
      };
    }
  });

  // 묶음 26 (번호 43, 2단계)
  T.push({
    id: 'w52826',
    name: '선대칭도형인 알파벳과 대칭축의 수 구하기 (2단계)',
    pages: [43],
    level: 2,
    gen(R) {
      const symPool = [
        ['E', 1], ['A', 1], ['T', 1], ['V', 1], ['Y', 1], ['M', 1], ['W', 1], ['H', 2]
      ];
      const nonSymPool = ['G', 'J', 'L', 'F', 'P', 'R', 'N', 'S'];

      const [symChar, axisCnt] = R.pick(symPool);
      const wrongChars = R.sample(nonSymPool, 4);
      const ansIdx = R.int(0, 4);
      const items = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        items.push(i === ansIdx ? symChar : wrongChars[wi++]);
      }

      const correct = `${items[ansIdx]}, $${axisCnt}$개`;
      const wrongs = [
        `${items[ansIdx]}, $${axisCnt === 1 ? 2 : 1}$개`,
        `${items[(ansIdx + 1) % 5]}, $1$개`,
        `${items[(ansIdx + 2) % 5]}, $1$개`,
        `${items[(ansIdx + 3) % 5]}, $2$개`,
        `${items[(ansIdx + 4) % 5]}, $2$개`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `선대칭도형인 알파벳과 대칭축의 수를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSymChoicesE187H',
          input: { mode: 'letters5', items }
        },
        choices,
        answer,
        solution: `선대칭도형인 알파벳은 ${symChar}이며, 대칭축은 $${axisCnt}$개이다.`
      };
    }
  });

  // 묶음 28 (번호 46, 47, 48, 49, 4단계)
  T.push({
    id: 'w52827',
    name: '모눈종이 위의 선대칭도형에서 대응점, 대응변, 대응각 찾기',
    pages: [46, 47, 48, 49],
    level: 4,
    gen(R) {
      const shapeIdx = R.int(0, 2);
      let figInput, vPair, sPair, aPair, vWrongs, sWrongs, aWrongs;

      if (shapeIdx === 0) {
        // 46, 48번 형태 (직선 ㅈㅊ 대칭축)
        figInput = {
          mode: 'single',
          cols: 10,
          rows: 6,
          cell: 26,
          axis: { p1: [5, 0], p2: [5, 6], labels: ['ㅈ', 'ㅊ'] },
          polys: [{ pts: [[1, 1], [1, 3], [3, 5], [7, 5], [9, 3], [9, 1]], fill: '#f4f8ff' }],
          pts: [
            { c: 1, r: 1, label: 'ㄱ', dx: -12, dy: -6 },
            { c: 1, r: 3, label: 'ㄴ', dx: -12, dy: 4 },
            { c: 3, r: 5, label: 'ㄷ', dx: -10, dy: 14 },
            { c: 5, r: 5, label: 'ㅇ', dx: -10, dy: 14 },
            { c: 7, r: 5, label: 'ㄹ', dx: 10, dy: 14 },
            { c: 9, r: 3, label: 'ㅁ', dx: 12, dy: 4 },
            { c: 9, r: 1, label: 'ㅂ', dx: 12, dy: -6 },
            { c: 5, r: 1, label: 'ㅅ', dx: -10, dy: -6 }
          ]
        };
        vPair = R.pick([['ㄷ', 'ㄹ'], ['ㄴ', 'ㅁ'], ['ㄱ', 'ㅂ']]);
        sPair = R.pick([['ㄴㄷ', 'ㅁㄹ'], ['ㄱㄴ', 'ㅂㅁ'], ['ㄱㅅ', 'ㅂㅅ']]);
        aPair = R.pick([['ㄱㄴㄷ', 'ㅂㅁㄹ'], ['ㄴㄷㅇ', 'ㅁㄹㅇ']]);
        vWrongs = ['ㄹ', 'ㅁ', 'ㅂ'];
        sWrongs = ['ㅁㄹ', 'ㅂㅁ', 'ㅂㅅ'];
        aWrongs = ['ㅂㅁㄹ', 'ㅁㄹㅇ', 'ㅇㄹㅁ'];
      } else if (shapeIdx === 1) {
        // 47번 형태
        figInput = {
          mode: 'single',
          cols: 10,
          rows: 6,
          cell: 26,
          axis: { p1: [5, 0], p2: [5, 6], labels: ['ㅅ', 'ㅇ'] },
          polys: [{ pts: [[5, 1], [1, 3], [1, 5], [9, 5], [9, 3]], fill: '#f4f8ff' }],
          pts: [
            { c: 5, r: 1, label: 'ㄱ', dx: -10, dy: -6 },
            { c: 1, r: 3, label: 'ㄴ', dx: -12, dy: 0 },
            { c: 1, r: 5, label: 'ㄷ', dx: -12, dy: 12 },
            { c: 5, r: 5, label: 'ㄹ', dx: -10, dy: 14 },
            { c: 9, r: 5, label: 'ㅁ', dx: 12, dy: 12 },
            { c: 9, r: 3, label: 'ㅂ', dx: 12, dy: 0 }
          ]
        };
        vPair = R.pick([['ㄴ', 'ㅂ'], ['ㄷ', 'ㅁ']]);
        sPair = R.pick([['ㄱㄴ', 'ㄱㅂ'], ['ㄴㄷ', 'ㅂㅁ'], ['ㄷㄹ', 'ㅁㄹ']]);
        aPair = R.pick([['ㄱㄴㄷ', 'ㄱㅂㅁ'], ['ㄴㄷㄹ', 'ㅂㅁㄹ']]);
        vWrongs = ['ㅂ', 'ㅁ', 'ㄹ'];
        sWrongs = ['ㄱㅂ', 'ㅂㅁ', 'ㅁㄹ'];
        aWrongs = ['ㄱㅂㅁ', 'ㅂㅁㄹ', 'ㄹㅁㅂ'];
      } else {
        // 49번 형태
        figInput = {
          mode: 'single',
          cols: 10,
          rows: 6,
          cell: 26,
          axis: { p1: [5, 0], p2: [5, 6], labels: ['ㅅ', 'ㅇ'] },
          polys: [{ pts: [[5, 1], [2, 3], [3, 5], [7, 5], [8, 3]], fill: '#f4f8ff' }],
          pts: [
            { c: 5, r: 1, label: 'ㄱ', dx: -10, dy: -6 },
            { c: 2, r: 3, label: 'ㄴ', dx: -12, dy: 0 },
            { c: 3, r: 5, label: 'ㄷ', dx: -10, dy: 14 },
            { c: 5, r: 5, label: 'ㄹ', dx: -10, dy: 14 },
            { c: 7, r: 5, label: 'ㅁ', dx: 10, dy: 14 },
            { c: 8, r: 3, label: 'ㅂ', dx: 12, dy: 0 }
          ]
        };
        vPair = R.pick([['ㄴ', 'ㅂ'], ['ㄷ', 'ㅁ']]);
        sPair = R.pick([['ㄱㄴ', 'ㄱㅂ'], ['ㄴㄷ', 'ㅂㅁ'], ['ㄷㄹ', 'ㅁㄹ']]);
        aPair = R.pick([['ㄱㄴㄷ', 'ㄱㅂㅁ'], ['ㄴㄷㄹ', 'ㅂㅁㄹ']]);
        vWrongs = ['ㅂ', 'ㅁ', 'ㄹ'];
        sWrongs = ['ㄱㅂ', 'ㅂㅁ', 'ㅁㄹ'];
        aWrongs = ['ㄱㅂㅁ', 'ㅂㅁㄹ', 'ㄹㅁㅂ'];
      }

      const axisName = shapeIdx === 0 ? '직선 ㅈㅊ' : '직선 ㅅㅇ';
      const correct = `㉠ 점 ${vPair[1]}, ㉡ 변 ${sPair[1]}, ㉢ 각 ${aPair[1]}`;
      const wrongs = [];
      for (const vw of vWrongs) {
        for (const sw of sWrongs) {
          for (const aw of aWrongs) {
            const cand = `㉠ 점 ${vw}, ㉡ 변 ${sw}, ㉢ 각 ${aw}`;
            const cz = (t) => t.replace(/변 (\S+)/g, (m, x) => '변 ' + x.split('').sort().join('')).replace(/각 (\S+)/g, (m, x) => '각 ' + (x < x.split('').reverse().join('') ? x : x.split('').reverse().join('')));
            if (cz(cand) !== cz(correct) && !wrongs.some(w => cz(w) === cz(cand))) wrongs.push(cand);
          }
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));

      return {
        question: `${axisName}을 대칭축으로 하는 선대칭도형입니다. ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.\n• 점 ${vPair[0]}의 대응점 → ㉠\n• 변 ${sPair[0]}의 대응변 → ㉡\n• 각 ${aPair[0]}의 대응각 → ㉢`,
        figure: { tool: 'drawSymGridE187H', input: figInput },
        choices,
        answer,
        solution: `${axisName}을 따라 접었을 때 점 ${vPair[0]}의 대응점은 점 ${vPair[1]}, 변 ${sPair[0]}의 대응변은 변 ${sPair[1]}, 각 ${aPair[0]}의 대응각은 각 ${aPair[1]}이다.`
      };
    }
  });

  return {
    unit: 'w528',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      let r0 = t.gen(H.rng(seed));
      if (typeId === 'w52812') {
        const alt = H.rng(seed + 1000003).int(0, 1);
        const A = 'ㄱㄴㄷㄹㅁㅂㅅㅇ', B = '가나다라마바사아';
        const tr = (x) => alt ? x.replace(/[ㄱㄴㄷㄹㅁㅂㅅㅇ]/g, (c) => B[A.indexOf(c)]) : x;
        const jo = (x) => x.replace(/((?:점|변|각) [ㄱ-ㅎ가-힣]+)(과|와)(?=\s)/g, (m, a, j) => a + H.josa(a.split(' ')[1], '과와')).replace(/((?:점|변|각) [ㄱ-ㅎ가-힣]+)(이다|다)(?=[.\s]|$)/g, (m, a, j) => a + H.josa(a.split(' ')[1], '이다'));
        r0 = JSON.parse(tr(JSON.stringify(r0)));
        r0.question = jo(r0.question); r0.solution = jo(r0.solution);
      }
      return H.norm(r0);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w528',e)}}
