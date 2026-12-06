// ---- w530
if(!CALLS['w530']){CALLS['w530']=1;try{
/**
 * drawMotifRotatew530(input) : 무늬를 180° 돌린 전후 그림과 빈칸 설명 상자를 그린다.
 * input: { kind: 'taegeuk'|'sWave'|'pinwheel'|'diamond', lines: string[] }
 * 예시: { kind: 'taegeuk', lines: ['이 무늬는 [㉠] 도형입니다.', '이유 : 어떤 점을 중심으로 [㉡]° 돌렸을 때 처음 무늬와 완전히 겹쳐지기 때문입니다.'] }
 */
function drawMotifRotatew530(input) {
  const kind = input.kind || 'taegeuk';
  const lines = input.lines || [];
  const boxH = lines.length ? lines.length * 24 + 16 : 0;
  const W = 330, H = 130 + (boxH ? boxH + 10 : 0);

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function drawFrameAndMotif(cx, cy) {
    let s = `<rect x="${cx - 48}" y="${cy - 48}" width="96" height="96" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8" rx="4"/>`;
    if (kind === 'taegeuk') {
      const r = 34, hr = 17;
      s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="1.6"/>`;
      s += `<path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${hr} ${hr} 0 0 1 ${cx} ${cy} A ${hr} ${hr} 0 0 0 ${cx} ${cy - r} Z" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.6"/>`;
    } else if (kind === 'sWave') {
      s += `<path d="M ${cx + 6} ${cy - 34} C ${cx + 34} ${cy - 30} ${cx + 28} ${cy - 4} ${cx + 6} ${cy} C ${cx + 22} ${cy + 10} ${cx + 18} ${cy + 30} ${cx - 6} ${cy + 34} C ${cx - 34} ${cy + 30} ${cx - 28} ${cy + 4} ${cx - 6} ${cy} C ${cx - 22} ${cy - 10} ${cx - 18} ${cy - 30} ${cx + 6} ${cy - 34} Z" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.6"/>`;
      s += `<path d="M ${cx + 6} ${cy - 34} C ${cx - 10} ${cy - 18} ${cx + 10} ${cy + 18} ${cx - 6} ${cy + 34}" fill="none" stroke="#1B3A5B" stroke-width="1.5"/>`;
    } else if (kind === 'pinwheel') {
      s += `<polygon points="${cx},${cy} ${cx + 32},${cy - 32} ${cx + 32},${cy} ${cx},${cy}" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.5"/>`;
      s += `<polygon points="${cx},${cy} ${cx - 32},${cy + 32} ${cx - 32},${cy} ${cx},${cy}" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.5"/>`;
      s += `<polygon points="${cx},${cy} ${cx - 32},${cy - 32} ${cx},${cy - 32} ${cx},${cy}" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="1.5"/>`;
      s += `<polygon points="${cx},${cy} ${cx + 32},${cy + 32} ${cx},${cy + 32} ${cx},${cy}" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="1.5"/>`;
    } else {
      s += `<polygon points="${cx - 14},${cy - 32} ${cx + 30},${cy - 12} ${cx + 14},${cy + 32} ${cx - 30},${cy + 12}" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.6"/>`;
      s += `<line x1="${cx - 14}" y1="${cy - 32}" x2="${cx + 14}" y2="${cy + 32}" stroke="#1B3A5B" stroke-width="1.5"/>`;
    }
    return s;
  }

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += drawFrameAndMotif(92, 62);
  out += `<path d="M 154 58 L 166 58 L 166 53 L 176 62 L 166 71 L 166 66 L 154 66 Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.4"/>`;
  out += drawFrameAndMotif(238, 62);

  if (lines.length) {
    const by = 124;
    out += `<rect x="10" y="${by}" width="${W - 20}" height="${boxH}" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    for (let i = 0; i < lines.length; i++) {
      const ty = by + 23 + i * 24;
      const txt = esc(lines[i]).replace(/\[([㉠㉡㉢□])\]/g, '[$1]');
      out += `<text x="22" y="${ty}" font-size="15" fill="#1B3A5B" font-family="sans-serif">${txt}</text>`;
    }
  }
  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawMotifRotatew530: drawMotifRotatew530
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 4단계): 합동인 두 삼각형의 둘레
  T.push({
    id: 'w53001',
    name: '합동인 삼각형의 둘레 구하기',
    pages: [1],
    level: 4,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ'],
        ['A', 'B', 'C', 'D', 'E', 'F']
      ];
      const lb = R.pick(LSETS);
      let a = R.int(6, 15);
      let b = R.int(7, 16);
      if (a === b) b++;
      const minC = Math.abs(a - b) + 2;
      const maxC = a + b - 2;
      let c = R.int(Math.max(6, minC), Math.min(18, maxC));
      if (c === a || c === b) c = Math.min(maxC, c + 1);
      const ans = a + b + c;
      const askSecond = R.int(0, 1) === 0;
      const targetName = askSecond ? `${lb[3]}${lb[4]}${lb[5]}` : `${lb[0]}${lb[1]}${lb[2]}`;

      const wrongs = [
        a + b + a,
        a + b + b,
        b + c + c,
        a + c + a,
        ans + 2,
        ans - 2,
        ans + 4
      ].filter(v => v > 0 && v !== ans).map(v => `$${v}\\text{ cm}$`);
      const ch = H.choices(R, `$${ans}\\text{ cm}$`, wrongs);

      const figure = {
        tool: 'drawCongGeoE185H',
        input: {
          polys: [
            { pts: [[135, 35], [50, 145], [150, 145]] },
            { pts: [[315, 55], [220, 130], [345, 130]] }
          ],
          pts: {
            [lb[0]]: [135, 22],
            [lb[1]]: [38, 150],
            [lb[2]]: [162, 150],
            [lb[3]]: [208, 134],
            [lb[4]]: [358, 134],
            [lb[5]]: [315, 42]
          },
          dims: [
            { a: [135, 35], b: [50, 145], label: `${c} cm`, bulge: -18 },
            { a: [50, 145], b: [150, 145], label: `${a} cm`, bulge: 16 },
            { a: [315, 55], b: [220, 130], label: `${b} cm`, bulge: -18 }
          ]
        }
      };

      return {
        question: `두 삼각형은 합동입니다. 삼각형 ${targetName}의 둘레는 몇 $\\text{cm}$인지 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `합동인 두 삼각형의 대응변의 길이는 각각 같으므로 세 변의 길이는 $${a}\\text{ cm}$, $${b}\\text{ cm}$, $${c}\\text{ cm}$이다. 따라서 삼각형 ${targetName}의 둘레는 $${a}+${b}+${c}=${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 2 (번호 2, 3, 4단계): 선대칭도형(연 모양 사각형)의 넓이
  T.push({
    id: 'w53002',
    name: '선대칭도형인 사각형의 넓이 구하기',
    pages: [2, 3],
    level: 4,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다', '라'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['ㅅ', 'ㅇ', 'ㅈ', 'ㅊ']
      ];
      const [A, B, C, D] = R.pick(LSETS);
      const d1 = R.int(3, 10) * 2; // 선분 ㄱㄷ 길이 (짝수)
      const d2 = R.int(4, 12) * 2; // 선분 ㄴㄹ 길이 (짝수)
      const ans = (d1 * d2) / 2;
      const half1 = d1 / 2;

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 180,
          polys: [{ pts: [[185, 25], [65, 90], [185, 155], [255, 90]] }],
          lines: [
            { p1: [65, 90], p2: [255, 90], color: '#1B3A5B', sw: 1.5 },
            { p1: [185, 25], p2: [185, 155], color: '#1B3A5B', sw: 1.5 }
          ],
          rightAngles: [{ at: [185, 90], from: [255, 90], to: [185, 155], size: 10 }],
          pts: [
            { p: [185, 13], label: A },
            { p: [52, 94], label: B },
            { p: [185, 170], label: C },
            { p: [268, 94], label: D }
          ]
        }
      };

      return {
        question: `도형은 선분 ${B}${D}${H.josa(D, '을를')} 대칭축으로 하는 선대칭도형입니다. 선분 ${A}${C}의 길이가 $${d1}\\text{ cm}$이고 선분 ${B}${D}의 길이가 $${d2}\\text{ cm}$일 때, 사각형 ${A}${B}${C}${D}의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure,
        answer: ans,
        solution: `대칭축은 대응점을 이은 선분을 수직이등분하므로 삼각형 ${A}${B}${D}의 높이는 $${d1}\\div 2=${half1}(\\text{cm})$이다. 따라서 사각형 ${A}${B}${C}${D}의 넓이는 $$(${d2}\\times ${half1}\\div 2)\\times 2=${ans}(\\text{cm}^2)$$이다.`
      };
    }
  });

  // 묶음 3 (번호 4, 2단계): 직선을 따라 접었을 때 완전히 겹치는 도형 찾기 (기본)
  T.push({
    id: 'w53003',
    name: '직선을 따라 접었을 때 완전히 겹치는 도형 고르기 (1)',
    pages: [4],
    level: 2,
    gen(R) {
      const CORRECT_POOL = [
        { shape: 'rhombus', axis: 'v' },
        { shape: 'rhombus', axis: 'h' },
        { shape: 'rect', axis: 'v' },
        { shape: 'rect', axis: 'h' },
        { shape: 'square', axis: 'v' },
        { shape: 'square', axis: 'h' },
        { shape: 'isoTri', axis: 'v' },
        { shape: 'trapezoid', axis: 'v' }
      ];
      const WRONG_POOL = [
        { shape: 'parallelogram', axis: 'v' },
        { shape: 'parallelogram', axis: 'h' },
        { shape: 'trapezoid', axis: 'h' },
        { shape: 'isoTri', axis: 'h' },
        { shape: 'eqTri', axis: 'h' },
        { shape: 'pentagon', axis: 'h' }
      ];

      const corr = R.pick(CORRECT_POOL);
      const wrongs = R.sample(WRONG_POOL, 4);
      const ansIdx = R.int(0, 4);
      const list = wrongs.slice();
      list.splice(ansIdx, 0, corr);

      const labels = ['①', '②', '③', '④', '⑤'];
      const items = list.map((it, i) => ({ label: labels[i], shape: it.shape, axis: it.axis }));

      return {
        question: `직선을 따라 접었을 때 완전히 겹치는 도형은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSymChoicesE187H',
          input: { mode: 'axisShapes', items }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `직선을 따라 접었을 때 완전히 겹치는 선대칭도형은 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 4 (번호 5, 3단계): 직선을 따라 접었을 때 완전히 겹치는 도형 찾기 (심화)
  T.push({
    id: 'w53004',
    name: '직선을 따라 접었을 때 완전히 겹치는 도형 고르기 (2)',
    pages: [5],
    level: 3,
    gen(R) {
      const CORRECT_POOL = [
        { shape: 'pentagon', axis: 'v' },
        { shape: 'star5', axis: 'v' },
        { shape: 'eqTri', axis: 'v' },
        { shape: 'hexagon', axis: 'v' },
        { shape: 'hexagon', axis: 'h' },
        { shape: 'funnel', axis: 'v' },
        { shape: 'arrow', axis: 'h' },
        { shape: 'bowtie', axis: 'v' },
        { shape: 'bowtie', axis: 'h' },
        { shape: 'hourglass', axis: 'v' },
        { shape: 'hourglass', axis: 'h' }
      ];
      const WRONG_POOL = [
        { shape: 'arrow', axis: 'v' },
        { shape: 'funnel', axis: 'h' },
        { shape: 'zHourglass', axis: 'v' },
        { shape: 'zHourglass', axis: 'h' },
        { shape: 'lShape', axis: 'v' },
        { shape: 'lShape', axis: 'h' },
        { shape: 'asymL', axis: 'v' },
        { shape: 'asymL', axis: 'h' },
        { shape: 'pentagon', axis: 'h' },
        { shape: 'star5', axis: 'h' }
      ];

      const corr = R.pick(CORRECT_POOL);
      const wrongs = R.sample(WRONG_POOL, 4);
      const ansIdx = R.int(0, 4);
      const list = wrongs.slice();
      list.splice(ansIdx, 0, corr);

      const labels = ['①', '②', '③', '④', '⑤'];
      const items = list.map((it, i) => ({ label: labels[i], shape: it.shape, axis: it.axis }));

      return {
        question: `직선을 따라 접었을 때 완전히 겹치는 도형은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSymChoicesE187H',
          input: { mode: 'axisShapes', items }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `직선을 따라 접었을 때 양쪽이 완전히 겹치는 도형은 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 5 (번호 6, 3단계): 선대칭도형에서 대칭축 찾기
  T.push({
    id: 'w53005',
    name: '선대칭도형의 대칭축 찾기',
    pages: [6],
    level: 3,
    gen(R) {
      const SHAPES = [
        {
          name: '사다리꼴',
          poly: [[110, 50], [230, 50], [260, 150], [80, 150]],
          corrLine: [[170, 20], [170, 175]],
          corrPt: [170, 12],
          wrongLines: [
            { p1: [95, 35], p2: [270, 160], lp: [85, 30] },
            { p1: [200, 20], p2: [140, 175], lp: [203, 12] },
            { p1: [245, 35], p2: [70, 160], lp: [255, 30] },
            { p1: [55, 100], p2: [285, 100], lp: [295, 104] }
          ]
        },
        {
          name: '이등변삼각형',
          poly: [[170, 35], [260, 155], [80, 155]],
          corrLine: [[170, 15], [170, 175]],
          corrPt: [170, 10],
          wrongLines: [
            { p1: [110, 45], p2: [265, 160], lp: [100, 40] },
            { p1: [195, 20], p2: [135, 175], lp: [200, 12] },
            { p1: [230, 45], p2: [75, 160], lp: [240, 40] },
            { p1: [60, 105], p2: [280, 105], lp: [292, 109] }
          ]
        },
        {
          name: '오각형',
          poly: [[170, 35], [245, 85], [220, 155], [120, 155], [95, 85]],
          corrLine: [[170, 15], [170, 175]],
          corrPt: [170, 10],
          wrongLines: [
            { p1: [85, 65], p2: [245, 160], lp: [75, 60] },
            { p1: [205, 20], p2: [140, 175], lp: [208, 12] },
            { p1: [255, 65], p2: [95, 160], lp: [265, 60] },
            { p1: [65, 115], p2: [275, 115], lp: [287, 119] }
          ]
        },
        {
          name: '가로로 놓인 사다리꼴',
          poly: [[90, 70], [230, 45], [230, 155], [90, 130]],
          corrLine: [[55, 100], [275, 100]],
          corrPt: [287, 104],
          wrongLines: [
            { p1: [75, 55], p2: [250, 165], lp: [65, 50] },
            { p1: [160, 25], p2: [160, 175], lp: [160, 15] },
            { p1: [250, 35], p2: [75, 145], lp: [260, 30] },
            { p1: [60, 120], p2: [270, 80], lp: [282, 78] }
          ]
        }
      ];

      const sh = R.pick(SHAPES);
      const ansIdx = R.int(0, 4);
      const wShuf = R.shuffle(sh.wrongLines);
      const allLines = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) {
          allLines.push({ p1: sh.corrLine[0], p2: sh.corrLine[1], lp: sh.corrPt });
        } else {
          allLines.push(wShuf[wi++]);
        }
      }

      const labels = ['①', '②', '③', '④', '⑤'];
      const lines = allLines.map(l => ({ p1: l.p1, p2: l.p2, color: '#1B3A5B', sw: 1.5 }));
      const pts = allLines.map((l, i) => ({ p: l.lp, label: labels[i] }));

      return {
        question: `다음 도형은 선대칭도형입니다. 대칭축은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSymGeoE187H',
          input: {
            w: 330,
            h: 190,
            polys: [{ pts: sh.poly, fill: '#f4f8ff' }],
            lines,
            pts
          }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `선대칭도형을 접었을 때 완전히 겹치게 하는 직선인 대칭축은 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 6 & 묶음 12 (번호 7, 13, 2단계): 직선을 대칭축으로 하는 선대칭도형에서 대응변의 길이 구하기
  T.push({
    id: 'w53006',
    name: '선대칭도형에서 대응변의 길이 구하기 (사각형)',
    pages: [7, 13],
    level: 2,
    gen(R) {
      const AXES = [
        ['ㄱ', 'ㄴ'],
        ['ㄷ', 'ㄹ'],
        ['ㅁ', 'ㅂ'],
        ['ㅅ', 'ㅇ']
      ];
      const [A, B] = R.pick(AXES);
      const len = R.int(6, 25);
      const isHoriz = R.int(0, 1) === 0;
      const topGiven = R.int(0, 1) === 0;

      let figure;
      if (isHoriz) {
        figure = {
          tool: 'drawSymGeoE187H',
          input: {
            w: 320,
            h: 185,
            polys: [{ pts: [[100, 38], [215, 54], [215, 126], [100, 142]], fill: '#e9ecef' }],
            lines: [{ p1: [65, 90], p2: [255, 90], color: '#1B3A5B', sw: 1.8 }],
            pts: [
              { p: [55, 94], label: A },
              { p: [266, 94], label: B }
            ],
            dims: topGiven
              ? [{ p1: [100, 38], p2: [215, 54], label: `${len} cm`, offset: -16 }]
              : [{ p1: [100, 142], p2: [215, 126], label: `${len} cm`, offset: 18 }],
            blanks: topGiven
              ? [{ x: 138, y: 150, w: 32, h: 22, suffix: 'cm', label: '□' }]
              : [{ x: 138, y: 10, w: 32, h: 22, suffix: 'cm', label: '□' }]
          }
        };
      } else {
        figure = {
          tool: 'drawSymGeoE187H',
          input: {
            w: 320,
            h: 195,
            polys: [{ pts: [[95, 45], [160, 30], [225, 45], [205, 145], [160, 160], [115, 145]], fill: '#e9ecef' }],
            lines: [{ p1: [160, 12], p2: [160, 180], color: '#1B3A5B', sw: 1.8 }],
            pts: [
              { p: [160, 8], label: A },
              { p: [160, 192], label: B }
            ],
            dims: topGiven
              ? [{ p1: [95, 45], p2: [115, 145], label: `${len} cm`, offset: -22 }]
              : [{ p1: [225, 45], p2: [205, 145], label: `${len} cm`, offset: 22 }],
            blanks: topGiven
              ? [{ x: 225, y: 85, w: 32, h: 22, suffix: 'cm', label: '□' }]
              : [{ x: 42, y: 85, w: 32, h: 22, suffix: 'cm', label: '□' }]
          }
        };
      }

      return {
        question: `직선 ${A}${B}${H.josa(B, '을를')} 대칭축으로 하는 선대칭도형입니다. □ 안에 알맞은 수를 쓰세요.`,
        figure,
        answer: len,
        solution: `선대칭도형에서 대응변의 길이는 서로 같으므로 □ 안에 알맞은 수는 $${len}$이다.`
      };
    }
  });

  // 묶음 7 (번호 8, 4단계): 선대칭도형에서 ㉠, ㉡에 알맞은 두 변의 길이 구하기
  T.push({
    id: 'w53007',
    name: '선대칭도형에서 대응변의 길이 두 개 구하기',
    pages: [8],
    level: 4,
    gen(R) {
      const AXES = [
        ['ㄱ', 'ㄴ'],
        ['ㄷ', 'ㄹ'],
        ['ㅁ', 'ㅂ'],
        ['ㅅ', 'ㅇ']
      ];
      const [A, B] = R.pick(AXES);
      const isType1 = R.int(0, 1) === 0; // (1) 세로 대칭축 사다리꼴, (2) 가로 대칭축 오목육각형

      let a, b, c, ans1, ans2, figure;
      if (isType1) {
        a = R.int(5, 12); // 옆변 (㉠)
        b = R.int(2, 6);  // 아랫변 절반 (㉡)
        c = b + R.int(1, 3); // 윗변 절반
        ans1 = a;
        ans2 = b;
        figure = {
          tool: 'drawSymGeoE187H',
          input: {
            w: 320,
            h: 190,
            polys: [{ pts: [[85, 45], [235, 45], [215, 145], [105, 145]] }],
            lines: [{ p1: [160, 20], p2: [160, 170], color: '#d63384', sw: 2 }],
            rightAngles: [{ at: [160, 145], from: [105, 145], to: [160, 45], size: 9 }],
            pts: [
              { p: [160, 12], label: A },
              { p: [160, 182], label: B }
            ],
            dims: [
              { p1: [85, 45], p2: [160, 45], label: `${c} cm`, offset: -16 },
              { p1: [85, 45], p2: [105, 145], label: `${a} cm`, offset: -22 },
              { p1: [105, 145], p2: [160, 145], label: `${b} cm`, offset: 18 },
              { p1: [235, 45], p2: [215, 145], label: '㉠ cm', offset: 24 },
              { p1: [160, 145], p2: [215, 145], label: '㉡ cm', offset: 18 }
            ]
          }
        };
      } else {
        a = R.int(3, 8); // 옆 짧은 변 (㉠)
        b = R.int(6, 14); // 윗변/아랫변 (㉡)
        ans1 = a;
        ans2 = b;
        figure = {
          tool: 'drawSymGeoE187H',
          input: {
            w: 320,
            h: 195,
            polys: [{ pts: [[90, 40], [230, 40], [205, 95], [230, 150], [90, 150], [115, 95]] }],
            lines: [{ p1: [60, 95], p2: [260, 95], color: '#d63384', sw: 2 }],
            pts: [
              { p: [48, 99], label: A },
              { p: [272, 99], label: B }
            ],
            dims: [
              { p1: [90, 40], p2: [230, 40], label: `${b} cm`, offset: -16 },
              { p1: [230, 40], p2: [205, 95], label: '㉠ cm', offset: 24 },
              { p1: [205, 95], p2: [230, 150], label: `${a} cm`, offset: 24 },
              { p1: [90, 150], p2: [230, 150], label: '㉡ cm', offset: 18 }
            ]
          }
        };
      }

      const corr = `㉠ : $${ans1}$, ㉡ : $${ans2}$`;
      const wrongs = [
        `㉠ : $${ans2}$, ㉡ : $${ans1}$`,
        `㉠ : $${ans1}$, ㉡ : $${ans2 * 2}$`,
        `㉠ : $${ans1 * 2}$, ㉡ : $${ans2}$`,
        `㉠ : $${ans1 + 1}$, ㉡ : $${ans2}$`,
        `㉠ : $${ans1}$, ㉡ : $${ans2 + 2}$`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: `직선 ${A}${B}${H.josa(B, '을를')} 대칭축으로 하는 선대칭도형입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `선대칭도형에서 대응변의 길이는 각각 같으므로 ㉠은 $${ans1}$, ㉡은 $${ans2}$이다.`
      };
    }
  });

  // 묶음 8 (번호 9, 3단계): 선대칭도형인 사다리꼴에서 대응각의 크기 구하기
  T.push({
    id: 'w53008',
    name: '선대칭도형에서 대응각의 크기 구하기 (사각형)',
    pages: [9],
    level: 3,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ']
      ];
      const [A, B, C, D, E, F] = R.pick(LSETS);
      const ang = R.int(11, 16) * 5; // 55° ~ 80°
      const askTop = R.int(0, 1) === 0;
      const topAng = 180 - ang;

      const givenName = askTop ? `${E}${A}${B}` : `${A}${B}${C}`;
      const askName = askTop ? `${A}${E}${D}` : `${E}${D}${C}`;
      const givenVal = askTop ? topAng : ang;

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 175,
          polys: [{ pts: [[105, 45], [215, 45], [250, 145], [70, 145]] }],
          lines: [{ p1: [160, 22], p2: [160, 165], color: '#d63384', sw: 2 }],
          pts: [
            { p: [100, 35], label: A },
            { p: [58, 150], label: B },
            { p: [152, 160], label: C },
            { p: [262, 150], label: D },
            { p: [220, 35], label: E },
            { p: [168, 35], label: F }
          ]
        }
      };

      return {
        question: `다음은 선대칭도형입니다. 각 ${givenName}의 크기가 $${givenVal}^\\circ$일 때, 각 ${askName}의 크기는 몇 도인지 구하세요.`,
        figure,
        answer: givenVal,
        solution: `선대칭도형에서 대응각의 크기는 서로 같으므로 각 ${askName}의 크기는 각 ${givenName}의 크기와 같은 $${givenVal}^\\circ$이다.`
      };
    }
  });

  // 묶음 9 (번호 10, 3단계): 선대칭도형인 삼각형에서 대응각의 크기 구하기
  T.push({
    id: 'w53009',
    name: '선대칭도형에서 대응각의 크기 구하기 (삼각형)',
    pages: [10],
    level: 3,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다', '라'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['ㅅ', 'ㅇ', 'ㅈ', 'ㅊ']
      ];
      const [A, B, C, D] = R.pick(LSETS);
      const ang = R.int(10, 15) * 5; // 50° ~ 75°
      const leftGiven = R.int(0, 1) === 0;
      const askAngle = leftGiven ? `${A}${C}${D}` : `${A}${B}${D}`;

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 300,
          h: 185,
          polys: [{ pts: [[150, 30], [80, 155], [220, 155]] }],
          lines: [{ p1: [150, 30], p2: [150, 155], color: '#1B3A5B', sw: 1.5 }],
          arcs: leftGiven
            ? [{ at: [80, 155], from: [220, 155], to: [150, 30], r: 22, label: `${ang}°` }]
            : [{ at: [220, 155], from: [150, 30], to: [80, 155], r: 22, label: `${ang}°` }],
          pts: [
            { p: [150, 16], label: A },
            { p: [68, 158], label: B },
            { p: [232, 158], label: C },
            { p: [150, 168], label: D }
          ]
        }
      };

      return {
        question: `선분 ${A}${D}${H.josa(D, '을를')} 대칭축으로 하는 선대칭도형입니다. 각 ${askAngle}의 크기는 몇 도인지 구하세요.`,
        figure,
        answer: ang,
        solution: `선대칭도형에서 대응각의 크기는 서로 같으므로 각 ${askAngle}의 크기는 $${ang}^\\circ$이다.`
      };
    }
  });

  // 묶음 10 (번호 11, 3단계): 선대칭도형에서 직각의 대응각 크기 구하기
  T.push({
    id: 'w53010',
    name: '선대칭도형에서 꼭짓점의 대응각 크기 구하기',
    pages: [11],
    level: 3,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['가', '나', '다', '라', '마', '바', '사', '아']
      ];
      const [A, B, C, D, E, F, S, O] = R.pick(LSETS);
      const askLeft = R.int(0, 1) === 0;
      const askName = askLeft ? `${B}${C}${D}` : `${E}${D}${C}`;

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 195,
          polys: [{ pts: [[115, 45], [205, 45], [235, 85], [235, 150], [85, 150], [85, 85]] }],
          lines: [
            { p1: [160, 20], p2: [160, 175], color: '#d63384', sw: 2 },
            { p1: [85, 85], p2: [235, 85], color: '#1B3A5B', sw: 1.3 }
          ],
          rightAngles: [
            askLeft
              ? { at: [235, 150], from: [85, 150], to: [235, 85], size: 10 }
              : { at: [85, 150], from: [85, 85], to: [235, 150], size: 10 }
          ],
          pts: [
            { p: [160, 10], label: S },
            { p: [160, 186], label: O },
            { p: [108, 35], label: A },
            { p: [72, 85], label: B },
            { p: [72, 154], label: C },
            { p: [248, 154], label: D },
            { p: [248, 85], label: E },
            { p: [212, 35], label: F }
          ]
        }
      };

      return {
        question: `도형이 직선 ${S}${O}${H.josa(O, '을를')} 대칭축으로 하는 선대칭도형일 때, 각 ${askName}의 크기는 몇 도인지 구하세요.`,
        figure,
        answer: 90,
        solution: `선대칭도형에서 대응각의 크기는 서로 같으므로 각 ${askName}의 크기는 직각인 $90^\\circ$이다.`
      };
    }
  });

  // 묶음 11 (번호 12, 3단계): 대응점을 이은 선분과 대칭축이 이루는 각의 크기
  T.push({
    id: 'w53011',
    name: '대응점을 이은 선분과 대칭축이 이루는 각 구하기',
    pages: [12],
    level: 3,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['가', '나', '다', '라', '마', '바', '사', '아']
      ];
      const [A, B, C, D, E, F, S, O] = R.pick(LSETS);
      const pairIdx = R.int(0, 2);
      const segNames = [`${B}${E}`, `${A}${F}`, `${C}${D}`];
      const seg = segNames[pairIdx];

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 195,
          polys: [{ pts: [[115, 45], [205, 45], [235, 85], [235, 150], [85, 150], [85, 85]] }],
          lines: [
            { p1: [160, 20], p2: [160, 175], color: '#d63384', sw: 2 },
            { p1: [85, 85], p2: [235, 85], color: '#1B3A5B', sw: 1.3 }
          ],
          pts: [
            { p: [160, 10], label: S },
            { p: [160, 186], label: O },
            { p: [108, 35], label: A },
            { p: [72, 85], label: B },
            { p: [72, 154], label: C },
            { p: [248, 154], label: D },
            { p: [248, 85], label: E },
            { p: [212, 35], label: F }
          ]
        }
      };

      return {
        question: `직선 ${S}${O}${H.josa(O, '을를')} 대칭축으로 하는 선대칭도형입니다. 선분 ${seg}${H.josa(seg, '이가')} 대칭축과 만나서 이루는 각은 몇 도인지 구하세요.`,
        figure,
        answer: 90,
        solution: `선대칭도형에서 대칭축은 대응점을 이은 선분과 수직으로 만나므로 이루는 각은 $90^\\circ$이다.`
      };
    }
  });

  // 묶음 13 (번호 14, 2단계): 선대칭도형인 삼각형에서 대응변의 길이 구하기
  T.push({
    id: 'w53012',
    name: '선대칭도형에서 대응변의 길이 구하기 (삼각형)',
    pages: [14],
    level: 2,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다', '라'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['ㅅ', 'ㅇ', 'ㅈ', 'ㅊ']
      ];
      const [A, B, C, D] = R.pick(LSETS);
      const b = R.int(3, 12);
      const a = b + R.int(1, 5);
      const askSide = R.int(0, 1) === 0; // true: 빗변 ㄱㄴ, false: 밑변 절반 ㄹㄷ

      const askName = askSide ? `변 ${A}${B}` : `선분 ${D}${C}`;
      const ans = askSide ? a : b;

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 310,
          h: 170,
          polys: [{ pts: [[155, 45], [65, 135], [245, 135]] }],
          lines: [{ p1: [155, 45], p2: [155, 135], color: '#1B3A5B', sw: 1.4, dash: '4,3' }],
          dims: [
            { p1: [155, 45], p2: [245, 135], label: `${a} cm`, offset: 18 },
            { p1: [65, 135], p2: [155, 135], label: `${b} cm`, offset: 16 }
          ],
          pts: [
            { p: [155, 32], label: A },
            { p: [53, 139], label: B },
            { p: [257, 139], label: C },
            { p: [155, 150], label: D }
          ]
        }
      };

      return {
        question: `선분 ${A}${D}${H.josa(D, '을를')} 대칭축으로 하는 선대칭도형입니다. ${askName}의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        figure,
        answer: ans,
        solution: `선대칭도형에서 대응변의 길이는 서로 같으므로 ${askName}의 길이는 $${ans}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 14 (번호 15, 4단계): 선대칭도형인 이등변삼각형에서 길이와 각도 함께 구하기
  T.push({
    id: 'w53013',
    name: '선대칭도형인 이등변삼각형에서 변의 길이와 각의 크기 구하기',
    pages: [15],
    level: 4,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다', '라'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ']
      ];
      const [A, B, C, D] = R.pick(LSETS);
      const halfBase = R.int(4, 12);
      const totalBase = halfBase * 2;
      const side = halfBase + R.int(2, 6);
      const topHalfAng = R.int(5, 11) * 5; // 25° ~ 55°
      const baseAng = 90 - topHalfAng;

      const corr = `㉠ : $${halfBase}$, ㉡ : $${baseAng}$`;
      const wrongs = [
        `㉠ : $${side}$, ㉡ : $${baseAng}$`,
        `㉠ : $${side}$, ㉡ : $${topHalfAng}$`,
        `㉠ : $${halfBase}$, ㉡ : $${topHalfAng}$`,
        `㉠ : $${halfBase}$, ㉡ : $${90 - topHalfAng - 5}$`,
        `㉠ : $${totalBase}$, ㉡ : $${baseAng}$`
      ];
      const ch = H.choices(R, corr, wrongs);

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 195,
          polys: [{ pts: [[160, 30], [75, 150], [245, 150]] }],
          lines: [{ p1: [160, 30], p2: [160, 150], color: '#1B3A5B', sw: 1.5 }],
          rightAngles: [{ at: [160, 150], from: [245, 150], to: [160, 30], size: 10 }],
          arcs: [
            { at: [160, 30], from: [75, 150], to: [160, 150], r: 28, label: `${topHalfAng}°` },
            { at: [245, 150], from: [160, 30], to: [75, 150], r: 24, label: '㉡°' }
          ],
          dims: [
            { p1: [160, 30], p2: [75, 150], label: `${side} cm`, offset: -20 },
            { p1: [75, 150], p2: [160, 150], label: '㉠ cm', offset: -16 },
            { p1: [75, 150], p2: [245, 150], label: `${totalBase} cm`, offset: 22 }
          ],
          pts: [
            { p: [160, 18], label: A },
            { p: [63, 154], label: B },
            { p: [257, 154], label: C },
            { p: [160, 163], label: D }
          ]
        }
      };

      return {
        question: `다음 이등변삼각형은 선분 ${A}${D}${H.josa(D, '을를')} 대칭축으로 하는 선대칭도형입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `대칭축은 밑변을 이등분하므로 $\\text{㉠}=${totalBase}\\div 2=${halfBase}$이다.또 직각삼각형에서 나머지 한 각의 크기는 $180^\\circ-90^\\circ-${topHalfAng}^\\circ=${baseAng}^\\circ$이므로 대응각인 $\\text{㉡}=${baseAng}$이다.`
      };
    }
  });

  // 묶음 15 (번호 16, 4단계): 선대칭도형을 완성했을 때 숨겨진 알파벳 찾기
  T.push({
    id: 'w53014',
    name: '선대칭도형으로 완성한 알파벳 찾기',
    pages: [16],
    level: 4,
    gen(R) {
      // 세로 대칭축(열 5) 기준 왼쪽 절반 다각형으로 표현 가능한 대칭 알파벳들
      const LETTERS = [
        {
          ch: 'H',
          pts: [[2, 1], [3, 1], [3, 3], [5, 3], [5, 4], [3, 4], [3, 6], [2, 6]],
          wrongs: ['A', 'M', 'T', 'U', 'W']
        },
        {
          ch: 'T',
          pts: [[2, 1], [5, 1], [5, 2], [4, 2], [4, 6], [4, 2], [2, 2]],
          polyPts: [[2, 1], [5, 1], [5, 6], [4, 6], [4, 2], [2, 2]],
          wrongs: ['H', 'I', 'Y', 'V', 'A']
        },
        {
          ch: 'U',
          polyPts: [[2, 1], [3, 1], [3, 5], [5, 5], [5, 6], [2, 6]],
          wrongs: ['H', 'V', 'W', 'O', 'T']
        },
        {
          ch: 'I',
          polyPts: [[2, 1], [5, 1], [5, 2], [4, 2], [4, 5], [5, 5], [5, 6], [2, 6], [2, 5], [3, 5], [3, 2], [2, 2]],
          wrongs: ['H', 'T', 'X', 'U', 'A']
        },
        {
          ch: 'V',
          polyPts: [[2, 1], [3, 1], [5, 4], [5, 6], [4, 6]],
          wrongs: ['A', 'U', 'W', 'Y', 'T']
        },
        {
          ch: 'Y',
          polyPts: [[2, 1], [3, 1], [5, 3], [5, 6], [4, 6], [4, 4]],
          wrongs: ['V', 'T', 'X', 'A', 'H']
        },
        {
          ch: 'M',
          polyPts: [[1, 1], [3, 1], [5, 3], [5, 5], [3, 3], [3, 6], [1, 6]],
          wrongs: ['W', 'H', 'A', 'N', 'V']
        },
        {
          ch: 'W',
          polyPts: [[1, 1], [3, 1], [3, 4], [5, 2], [5, 4], [3, 6], [1, 6]],
          wrongs: ['M', 'V', 'U', 'H', 'A']
        }
      ];

      const item = R.pick(LETTERS);
      const pts = item.polyPts || item.pts;
      const ch = H.choices(R, item.ch, item.wrongs);

      const figure = {
        tool: 'drawSymGridE187H',
        input: {
          mode: 'single',
          cols: 10,
          rows: 7,
          cell: 24,
          axis: { p1: [5, 0], p2: [5, 7] },
          polys: [{ pts, fill: '#d8e8c8' }]
        }
      };

      return {
        question: `선대칭도형이 되도록 그림을 완성했을 때 숨겨진 알파벳은 무엇인지 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `대칭축을 기준으로 오른쪽에 대칭이 되도록 그리면 알파벳 ${item.ch}가 된다.`
      };
    }
  });

  // 묶음 16 (번호 17, 3단계): 거울을 대칭축에 대었을 때 완성되는 글자 찾기
  T.push({
    id: 'w53015',
    name: '대칭축으로 완성되는 글자 찾기',
    pages: [17],
    level: 3,
    gen(R) {
      const POOL = [
        { tool: 'drawSymSymbolE186H', input: { mode: 'halfHangul', char: 'ㄷ', axis: 'h' }, ans: 'ㄷ', kind: '한글 자음', wrongs: ['ㅁ', 'ㄴ', 'ㅂ', 'ㅍ', 'ㅅ', 'ㄱ'] },
        { tool: 'drawSymSymbolE186H', input: { mode: 'halfHangul', char: 'ㅁ', axis: 'h' }, ans: 'ㅁ', kind: '한글 자음', wrongs: ['ㄷ', 'ㅂ', 'ㅍ', 'ㄴ', 'ㅇ', 'ㄹ'] },
        { tool: 'drawSymSymbolE186H', input: { mode: 'halfHangul', char: 'ㅌ', axis: 'h' }, ans: 'ㅌ', kind: '한글 자음', wrongs: ['ㄷ', 'ㅁ', 'ㅂ', 'ㅍ', 'ㄹ', 'ㄴ'] }
      ];

      const it = R.pick(POOL);
      const ch = H.choices(R, it.ans, R.sample(it.wrongs, 5));

      return {
        question: `거울을 대칭축에 대면 선대칭도형이 됩니다. 대칭축을 따라 완성하였을 때 숨겨진 ${it.kind}은 무엇인지 고르세요.`,
        figure: { tool: it.tool, input: it.input },
        choices: ch.choices,
        answer: ch.answer,
        solution: `대칭축을 기준으로 접었을 때 겹치도록 나머지 절반을 그리면 '${it.ans}'이 된다.`
      };
    }
  });

  // 묶음 17 (번호 18, 2단계): 점 ㅇ을 중심으로 180° 돌렸을 때 처음 도형과 완전히 겹쳐지는 도형 찾기
  T.push({
    id: 'w53016',
    name: '점 ㅇ을 중심으로 180° 돌렸을 때 겹쳐지는 도형 찾기',
    pages: [18],
    level: 2,
    gen(R) {
      const CORRECT_KINDS = ['reg6', 'para', 'rhom', 'rect', 'sq', 'reg8', 'oval', 'sStep'];
      const WRONG_KINDS = ['equiTri', 'isoTrap', 'rightTri', 'rightTrap', 'reg5', 'semi', 'house', 'mShape'];

      const corrKind = R.pick(CORRECT_KINDS);
      const wrongSample = R.sample(WRONG_KINDS, 4);
      const ansIdx = R.int(0, 4);
      const kinds = wrongSample.slice();
      kinds.splice(ansIdx, 0, corrKind);

      const labels = ['①', '②', '③', '④', '⑤'];
      const items = kinds.map((k, i) => ({ label: labels[i], kind: k }));

      return {
        question: `한 점을 중심으로 $180^\\circ$ 돌렸을 때 처음 도형과 완전히 겹쳐지는 도형은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSymChoicesE186H',
          input: { cols: 3, items }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `한 점을 중심으로 $180^\\circ$ 돌렸을 때 처음 도형과 완전히 겹쳐지는 점대칭도형은 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 18 (번호 19, 4단계): 6개의 도형(가~바) 중 점대칭도형 모두 찾기
  T.push({
    id: 'w53017',
    name: '점대칭도형 모두 찾기',
    pages: [19],
    level: 4,
    gen(R) {
      const CORRECT_KINDS = ['rhom', 'reg6', 'para', 'rect', 'sStep', 'oval', 'dArrow'];
      const WRONG_KINDS = ['equiTri', 'semi', 'rightTrap', 'isoTrap', 'house', 'reg5', 'rightTri'];

      const c2 = R.sample(CORRECT_KINDS, 2);
      const w4 = R.sample(WRONG_KINDS, 4);
      const labels = ['가', '나', '다', '라', '마', '바'];
      const indices = R.shuffle([0, 1, 2, 3, 4, 5]);
      const cIdx = [indices[0], indices[1]].sort((a, b) => a - b);
      const wIdx = indices.slice(2);

      const kindArr = new Array(6);
      kindArr[cIdx[0]] = c2[0];
      kindArr[cIdx[1]] = c2[1];
      for (let i = 0; i < 4; i++) kindArr[wIdx[i]] = w4[i];

      const items = kindArr.map((k, i) => ({ label: labels[i], kind: k }));
      const corrStr = `${labels[cIdx[0]]}, ${labels[cIdx[1]]}`;

      const wrongPairs = [];
      for (let i = 0; i < 6; i++) {
        for (let j = i + 1; j < 6; j++) {
          if (i === cIdx[0] && j === cIdx[1]) continue;
          wrongPairs.push(`${labels[i]}, ${labels[j]}`);
        }
      }
      const ch = H.choices(R, corrStr, R.shuffle(wrongPairs).slice(0, 6));

      return {
        question: `한 점을 중심으로 $180^\\circ$ 돌렸을 때 처음 도형과 완전히 겹치는 도형을 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSymChoicesE186H',
          input: { cols: 3, boxed: true, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `한 점을 중심으로 $180^\\circ$ 돌렸을 때 처음 도형과 완전히 겹치는 점대칭도형은 ${corrStr}이다.`
      };
    }
  });

  // 묶음 19 (번호 20, 3단계): 점대칭도형(10각형)에서 대응점 찾기
  T.push({
    id: 'w53018',
    name: '점대칭도형에서 대응점 찾기 (1)',
    pages: [20],
    level: 3,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ'],
        ['가', '나', '다', '라', '마', '바', '사', '아', '자', '차']
      ];
      const L = R.pick(LSETS);
      // 10개의 꼭짓점이 점 (160, 95)에 대하여 대칭 (i 와 (i+5)%10 이 대응점)
      const coords = [
        [120, 30], // 0: ㄱ
        [120, 75], // 1: ㄴ
        [75, 75],  // 2: ㄷ
        [75, 115], // 3: ㄹ
        [110, 150],// 4: ㅁ
        [200, 160],// 5: ㅂ
        [200, 115],// 6: ㅅ
        [245, 115],// 7: ㅇ
        [245, 75], // 8: ㅈ
        [210, 40]  // 9: ㅊ
      ];
      const lblPos = [
        [112, 20],
        [108, 67],
        [63, 72],
        [63, 120],
        [102, 165],
        [208, 173],
        [212, 127],
        [257, 120],
        [257, 72],
        [218, 28]
      ];

      const askIdx = R.int(0, 9);
      const ansIdx = (askIdx + 5) % 10;
      const askPt = L[askIdx];
      const ansPt = L[ansIdx];

      const otherPts = L.filter((_, idx) => idx !== askIdx && idx !== ansIdx).map(p => `점 ${p}`);
      const ch = H.choices(R, `점 ${ansPt}`, otherPts);

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 190,
          polys: [{ pts: coords }],
          dots: [{ p: [160, 95], color: '#1B3A5B', r: 3.5 }],
          pts: L.map((name, i) => ({ p: lblPos[i], label: name }))
        }
      };

      return {
        question: `다음은 점대칭도형입니다. 점 ${askPt}의 대응점은 어느 것인지 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `점대칭도형에서 대칭의 중심을 중심으로 $180^\\circ$ 돌렸을 때 겹치는 점이 대응점이므로 점 ${askPt}의 대응점은 점 ${ansPt}이다.`
      };
    }
  });

  // 묶음 20 (번호 21, 3단계): 점대칭도형(8각형)에서 대응점 찾기
  T.push({
    id: 'w53019',
    name: '점대칭도형에서 대응점 찾기 (2)',
    pages: [21],
    level: 3,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['가', '나', '다', '라', '마', '바', '사', '아'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ']
      ];
      const L = R.pick(LSETS);
      // 8개 꼭짓점, 중심 (160, 95) 기준 i 와 (i+4)%8 이 대응점
      const coords = [
        [85, 35],  // 0: ㄱ
        [85, 95],  // 1: ㄴ
        [115, 95], // 2: ㄷ
        [115, 155],// 3: ㄹ
        [235, 155],// 4: ㅁ
        [235, 95], // 5: ㅂ
        [205, 95], // 6: ㅅ
        [205, 35]  // 7: ㅇ
      ];
      const lblPos = [
        [75, 25],
        [72, 99],
        [103, 110],
        [105, 170],
        [245, 170],
        [248, 99],
        [217, 83],
        [215, 25]
      ];

      const askIdx = R.int(0, 7);
      const ansIdx = (askIdx + 4) % 8;
      const askPt = L[askIdx];
      const ansPt = L[ansIdx];

      const otherPts = L.filter((_, idx) => idx !== askIdx && idx !== ansIdx).map(p => `점 ${p}`);
      const ch = H.choices(R, `점 ${ansPt}`, otherPts);

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 185,
          polys: [{ pts: coords }],
          dots: [{ p: [160, 95], color: '#d63384', r: 3.5 }],
          pts: L.map((name, i) => ({ p: lblPos[i], label: name }))
        }
      };

      return {
        question: `도형은 점대칭도형입니다. 점 ${askPt}의 대응점은 어느 것인지 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `점대칭도형을 대칭의 중심을 중심으로 $180^\\circ$ 돌렸을 때 점 ${askPt}과 겹치는 점은 점 ${ansPt}이다.`
      };
    }
  });

  // 묶음 21 (번호 22, 3단계): 점대칭도형(8각형)에서 대응변 찾기
  T.push({
    id: 'w53020',
    name: '점대칭도형에서 대응변 찾기 (1)',
    pages: [22],
    level: 3,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['가', '나', '다', '라', '마', '바', '사', '아'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ']
      ];
      const L = R.pick(LSETS);
      const coords = [
        [85, 35],  // 0
        [85, 95],  // 1
        [115, 95], // 2
        [115, 155],// 3
        [235, 155],// 4
        [235, 95], // 5
        [205, 95], // 6
        [205, 35]  // 7
      ];
      const lblPos = [
        [75, 25],
        [72, 99],
        [103, 110],
        [105, 170],
        [245, 170],
        [248, 99],
        [217, 83],
        [215, 25]
      ];

      const askIdx = R.int(0, 7);
      const rev = R.int(0, 1) === 1;
      const p1 = rev ? (askIdx + 1) % 8 : askIdx;
      const p2 = rev ? askIdx : (askIdx + 1) % 8;
      const q1 = (p1 + 4) % 8;
      const q2 = (p2 + 4) % 8;

      const askSide = `변 ${L[p1]}${L[p2]}`;
      const ansSide = `변 ${L[q1]}${L[q2]}`;

      const wrongs = [];
      for (let i = 0; i < 8; i++) {
        if (i === askIdx || i === (askIdx + 4) % 8) continue;
        const a = rev ? (i + 1) % 8 : i;
        const b = rev ? i : (i + 1) % 8;
        wrongs.push(`변 ${L[a]}${L[b]}`);
      }
      const ch = H.choices(R, ansSide, wrongs);

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 185,
          polys: [{ pts: coords }],
          dots: [{ p: [160, 95], color: '#d63384', r: 3.5 }],
          pts: L.map((name, i) => ({ p: lblPos[i], label: name }))
        }
      };

      return {
        question: `다음은 점대칭도형입니다. ${askSide}의 대응변은 어느 것인지 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `점 ${L[p1]}의 대응점은 점 ${L[q1]}이고 점 ${L[p2]}의 대응점은 점 ${L[q2]}이므로 ${askSide}의 대응변은 ${ansSide}이다.`
      };
    }
  });

  // 묶음 22 (번호 23, 3단계): 점대칭도형(오목육각형)에서 대응변 찾기
  T.push({
    id: 'w53021',
    name: '점대칭도형에서 대응변 찾기 (2)',
    pages: [23],
    level: 3,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ']
      ];
      const L = R.pick(LSETS);
      // 중심 (160, 95)에 대하여 i 와 (i+3)%6 대칭
      const coords = [
        [80, 25],  // 0: ㄱ
        [80, 125], // 1: ㄴ
        [190, 125],// 2: ㄷ
        [240, 165],// 3: ㄹ
        [240, 65], // 4: ㅁ
        [130, 65]  // 5: ㅂ
      ];
      const lblPos = [
        [72, 16],
        [68, 132],
        [182, 140],
        [248, 176],
        [250, 56],
        [136, 52]
      ];

      const askIdx = R.int(0, 5);
      const rev = R.int(0, 1) === 1;
      const p1 = rev ? (askIdx + 1) % 6 : askIdx;
      const p2 = rev ? askIdx : (askIdx + 1) % 6;
      const q1 = (p1 + 3) % 6;
      const q2 = (p2 + 3) % 6;

      const askSide = `변 ${L[p1]}${L[p2]}`;
      const ansSide = `변 ${L[q1]}${L[q2]}`;

      const wrongs = [];
      for (let i = 0; i < 6; i++) {
        if (i === askIdx || i === (askIdx + 3) % 6) continue;
        const a = rev ? (i + 1) % 6 : i;
        const b = rev ? i : (i + 1) % 6;
        wrongs.push(`변 ${L[a]}${L[b]}`);
      }
      wrongs.push(`변 ${L[q2]}${L[(q2 + 1) % 6]}`);
      const ch = H.choices(R, ansSide, wrongs);

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 190,
          polys: [{ pts: coords }],
          dots: [{ p: [160, 95], color: '#d63384', r: 3.5 }],
          pts: [...L.map((name, i) => ({ p: lblPos[i], label: name })), { p: [172, 99], label: 'ㅇ' }]
        }
      };

      return {
        question: `다음은 점대칭도형입니다. ${askSide}의 대응변은 어느 것인지 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `점 ${L[p1]}의 대응점은 점 ${L[q1]}이고 점 ${L[p2]}의 대응점은 점 ${L[q2]}이므로 ${askSide}의 대응변은 ${ansSide}이다.`
      };
    }
  });

  // 묶음 23 (번호 24, 3단계): 점대칭도형(볼록육각형)에서 대응각 찾기
  T.push({
    id: 'w53022',
    name: '점대칭도형에서 대응각 찾기 (1)',
    pages: [24],
    level: 3,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅈ', 'ㅊ', 'ㅋ'],
        ['ㅌ', 'ㅍ', 'ㅎ', 'ㄱ', 'ㄴ', 'ㄷ']
      ];
      const L = R.pick(LSETS);
      // 중심 (160, 95) 기준 점대칭 볼록육각형
      const coords = [
        [120, 40], // 0: ㄱ
        [75, 65],  // 1: ㄴ
        [75, 150], // 2: ㄷ
        [200, 150],// 3: ㄹ
        [245, 125],// 4: ㅁ
        [245, 40]  // 5: ㅂ
      ];
      const lblPos = [
        [115, 28],
        [62, 65],
        [62, 155],
        [205, 165],
        [258, 128],
        [258, 38]
      ];

      const v = R.int(0, 5);
      const prev = (v + 5) % 6;
      const next = (v + 1) % 6;
      const cv = (v + 3) % 6;
      const cprev = (cv + 5) % 6;
      const cnext = (cv + 1) % 6;

      const askAng = `각 ${L[prev]}${L[v]}${L[next]}`;
      const ansAng = `각 ${L[cprev]}${L[cv]}${L[cnext]}`;

      const wrongs = [];
      for (let i = 0; i < 6; i++) {
        if (i === v || i === cv) continue;
        wrongs.push(`각 ${L[(i + 5) % 6]}${L[i]}${L[(i + 1) % 6]}`);
      }
      wrongs.push(`각 ${L[v]}${L[next]}${L[cv]}`);
      const ch = H.choices(R, ansAng, wrongs);

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 185,
          polys: [{ pts: coords }],
          dots: [{ p: [160, 95], color: '#d63384', r: 3.5 }],
          pts: L.map((name, i) => ({ p: lblPos[i], label: name }))
        }
      };

      return {
        question: `다음은 점대칭도형입니다. ${askAng}의 대응각은 어느 것인지 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `점 ${L[prev]}, 점 ${L[v]}, 점 ${L[next]}의 대응점이 각각 점 ${L[cprev]}, 점 ${L[cv]}, 점 ${L[cnext]}이므로 ${askAng}의 대응각은 ${ansAng}이다.`
      };
    }
  });

  // 묶음 24 (번호 25, 4단계): 점대칭도형(오목육각형)에서 대응각 찾기
  T.push({
    id: 'w53023',
    name: '점대칭도형에서 대응각 찾기 (2)',
    pages: [25],
    level: 4,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㅅ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅈ', 'ㅊ', 'ㅋ'],
        ['ㅌ', 'ㅍ', 'ㅎ', 'ㄱ', 'ㄴ', 'ㄷ']
      ];
      const L = R.pick(LSETS);
      // 중심 (160, 95) 기준 세로형 점대칭 육각형
      const coords = [
        [95, 30],  // 0: ㄱ
        [140, 95], // 1: ㄴ
        [140, 160],// 2: ㄷ
        [225, 160],// 3: ㄹ
        [180, 95], // 4: ㅁ
        [180, 30]  // 5: ㅂ
      ];
      const lblPos = [
        [82, 32],
        [126, 98],
        [126, 164],
        [238, 164],
        [194, 98],
        [194, 32]
      ];

      const v = R.int(0, 5);
      const prev = (v + 5) % 6;
      const next = (v + 1) % 6;
      const cv = (v + 3) % 6;
      const cprev = (cv + 5) % 6;
      const cnext = (cv + 1) % 6;

      const askAng = `각 ${L[prev]}${L[v]}${L[next]}`;
      const ansAng = `각 ${L[cprev]}${L[cv]}${L[cnext]}`;

      const wrongs = [];
      for (let i = 0; i < 6; i++) {
        if (i === v || i === cv) continue;
        wrongs.push(`각 ${L[(i + 5) % 6]}${L[i]}${L[(i + 1) % 6]}`);
      }
      wrongs.push(`각 ${L[cnext]}${L[cprev]}${L[cv]}`);
      const ch = H.choices(R, ansAng, wrongs);

      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 190,
          polys: [{ pts: coords }],
          dots: [{ p: [160, 95], color: '#d63384', r: 3.5 }],
          pts: [...L.map((name, i) => ({ p: lblPos[i], label: name })), { p: [170, 99], label: 'ㅇ' }]
        }
      };

      return {
        question: `다음은 점대칭도형입니다. ${askAng}의 대응각은 어느 것인지 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `점 ${L[prev]}, 점 ${L[v]}, 점 ${L[next]}의 대응점이 각각 점 ${L[cprev]}, 점 ${L[cv]}, 점 ${L[cnext]}이므로 ${askAng}의 대응각은 ${ansAng}이다.`
      };
    }
  });

  // 묶음 25 (번호 26, 2단계): 점대칭도형(화살표/다각형)에서 대칭의 중심 찾기
  T.push({
    id: 'w53024',
    name: '점대칭도형에서 대칭의 중심 찾기 (1)',
    pages: [26],
    level: 2,
    gen(R) {
      const SHAPES = [
        {
          // 양방향 화살표 (중심: 160, 95)
          poly: [[125, 30], [125, 65], [195, 65], [195, 30], [250, 95], [195, 160], [195, 125], [125, 125], [125, 160], [70, 95]],
          center: { p: [160, 95], lp: [148, 99] },
          wrongs: [
            { p: [160, 65], lp: [160, 52] },
            { p: [110, 95], lp: [98, 99] },
            { p: [200, 82], lp: [212, 86] },
            { p: [205, 125], lp: [193, 120] }
          ]
        },
        {
          // 평행사변형 (중심: 160, 95)
          poly: [[105, 45], [245, 45], [215, 145], [75, 145]],
          center: { p: [160, 95], lp: [160, 82] },
          wrongs: [
            { p: [175, 45], lp: [175, 32] },
            { p: [120, 95], lp: [106, 99] },
            { p: [200, 95], lp: [214, 99] },
            { p: [150, 125], lp: [150, 139] }
          ]
        },
        {
          // 바람개비 모양 팔각형 (중심: 160, 95)
          poly: [[130, 35], [190, 65], [225, 35], [195, 95], [190, 155], [130, 125], [95, 155], [125, 95]],
          center: { p: [160, 95], lp: [148, 99] },
          wrongs: [
            { p: [160, 65], lp: [160, 52] },
            { p: [135, 80], lp: [122, 82] },
            { p: [185, 95], lp: [185, 82] },
            { p: [160, 125], lp: [160, 139] }
          ]
        },
        {
          // 정육각형 (중심: 160, 95)
          poly: [[115, 40], [205, 40], [240, 95], [205, 150], [115, 150], [80, 95]],
          center: { p: [160, 95], lp: [160, 82] },
          wrongs: [
            { p: [160, 40], lp: [160, 28] },
            { p: [120, 95], lp: [106, 99] },
            { p: [195, 75], lp: [208, 78] },
            { p: [160, 130], lp: [160, 144] }
          ]
        }
      ];

      const sh = R.pick(SHAPES);
      const ansIdx = R.int(0, 4);
      const wShuf = R.shuffle(sh.wrongs);
      const allPts = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) allPts.push(sh.center);
        else allPts.push(wShuf[wi++]);
      }

      const labels = ['①', '②', '③', '④', '⑤'];
      const dots = allPts.map(pt => ({ p: pt.p, color: '#d63384', r: 3.5 }));
      const pts = allPts.map((pt, i) => ({ p: pt.lp, label: labels[i] }));

      return {
        question: `다음 도형은 점대칭도형입니다. 대칭의 중심은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSymGeoE187H',
          input: {
            w: 320,
            h: 190,
            polys: [{ pts: sh.poly }],
            dots,
            pts
          }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `대응점을 이은 선분의 한가운데에 있는 대칭의 중심은 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 26 (번호 27, 3단계): 점대칭도형(Z, S, N, H 모양)에서 대칭의 중심 찾기
  T.push({
    id: 'w53025',
    name: '점대칭도형에서 대칭의 중심 찾기 (2)',
    pages: [27],
    level: 3,
    gen(R) {
      const SHAPES = [
        {
          // Z 모양 (중심: 160, 95)
          poly: [[95, 30], [225, 30], [225, 65], [145, 130], [225, 130], [225, 160], [95, 160], [95, 125], [175, 60], [95, 60]],
          center: { p: [160, 95], lp: [146, 95] },
          wrongs: [
            { p: [95, 60], lp: [80, 72] },
            { p: [160, 30], lp: [160, 17] },
            { p: [175, 60], lp: [190, 64] },
            { p: [160, 145], lp: [174, 148] }
          ]
        },
        {
          // 계단형 S 모양 (중심: 160, 95)
          poly: [[135, 30], [225, 30], [225, 110], [185, 110], [185, 160], [95, 160], [95, 80], [135, 80]],
          center: { p: [160, 95], lp: [160, 82] },
          wrongs: [
            { p: [180, 30], lp: [180, 17] },
            { p: [135, 80], lp: [120, 72] },
            { p: [185, 110], lp: [200, 122] },
            { p: [140, 135], lp: [140, 149] }
          ]
        },
        {
          // N 모양 (중심: 160, 95)
          poly: [[95, 30], [130, 30], [190, 115], [190, 30], [225, 30], [225, 160], [190, 160], [130, 75], [130, 160], [95, 160]],
          center: { p: [160, 95], lp: [174, 92] },
          wrongs: [
            { p: [112, 95], lp: [112, 82] },
            { p: [130, 75], lp: [144, 72] },
            { p: [190, 115], lp: [175, 122] },
            { p: [208, 95], lp: [208, 82] }
          ]
        },
        {
          // 비스듬한 H 모양 (중심: 160, 95)
          poly: [[95, 30], [125, 30], [125, 80], [195, 80], [195, 30], [225, 30], [225, 160], [195, 160], [195, 110], [125, 110], [125, 160], [95, 160]],
          center: { p: [160, 95], lp: [160, 83] },
          wrongs: [
            { p: [125, 80], lp: [138, 72] },
            { p: [160, 80], lp: [160, 68] },
            { p: [195, 110], lp: [182, 124] },
            { p: [110, 95], lp: [110, 82] }
          ]
        }
      ];

      const sh = R.pick(SHAPES);
      const ansIdx = R.int(0, 4);
      const wShuf = R.shuffle(sh.wrongs);
      const allPts = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) allPts.push(sh.center);
        else allPts.push(wShuf[wi++]);
      }

      const labels = ['①', '②', '③', '④', '⑤'];
      const dots = allPts.map(pt => ({ p: pt.p, color: '#d63384', r: 3.5 }));
      const pts = allPts.map((pt, i) => ({ p: pt.lp, label: labels[i] }));

      return {
        question: `점대칭도형에서 대칭의 중심은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSymGeoE187H',
          input: {
            w: 320,
            h: 190,
            polys: [{ pts: sh.poly }],
            dots,
            pts
          }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `도형을 $180^\\circ$ 돌렸을 때 모든 대응점을 이은 선분의 가운데가 되는 대칭의 중심은 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 27 (번호 28, 29, 4단계): 무늬를 180° 돌린 그림을 보고 점대칭도형인 이유 설명하기
  T.push({
    id: 'w53026',
    name: '180° 돌린 무늬를 보고 점대칭도형인 이유 찾기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const KINDS = ['taegeuk', 'sWave', 'pinwheel', 'diamond'];
      const kind = R.pick(KINDS);

      const figure = {
        tool: 'drawMotifRotatew530',
        input: {
          kind,
          lines: [
            '• 이 무늬는 [㉠] 도형입니다.',
            '• 이유 : 어떤 점을 중심으로 [㉡]° 돌렸을 때',
            '  처음 무늬와 완전히 겹쳐지므로 [㉢] 도형입니다.'
          ]
        }
      };

      const corr = `㉠ 점대칭, ㉡ $180$, ㉢ 점대칭`;
      const wrongs = [
        `㉠ 선대칭, ㉡ $180$, ㉢ 선대칭`,
        `㉠ 점대칭, ㉡ $90$, ㉢ 점대칭`,
        `㉠ 점대칭, ㉡ $360$, ㉢ 점대칭`,
        `㉠ 선대칭, ㉡ $90$, ㉢ 선대칭`,
        `㉠ 점대칭, ㉡ $180$, ㉢ 선대칭`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: `그림과 같은 무늬를 $180^\\circ$ 돌린 것입니다. ㉠, ㉡, ㉢에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `어떤 점을 중심으로 $180^\\circ$ 돌렸을 때 처음 무늬와 완전히 겹쳐지는 도형은 점대칭도형이다.`
      };
    }
  });

  // 묶음 28 (번호 30, 4단계): 알파벳 단어 상자에서 점대칭도형(또는 선대칭도형) 개수 구하기
  T.push({
    id: 'w53027',
    name: '알파벳 중에서 점대칭도형의 개수 구하기',
    pages: [30],
    level: 4,
    gen(R) {
      // 점대칭인 알파벳: H, I, N, O, S, X, Z
      // 점대칭이 아닌 알파벳: A, C, E, F, K, L, M, P, T, U, V, W, Y
      const POINT_SYM = ['Z', 'I', 'H', 'N', 'S', 'X', 'O'];
      const NON_POINT = ['C', 'A', 'E', 'T', 'M', 'U', 'V', 'W', 'K', 'L', 'F', 'P'];

      const totalLen = R.int(5, 6);
      const ans = R.int(2, totalLen - 1);
      const pPicked = R.sample(POINT_SYM, ans);
      const nPicked = R.sample(NON_POINT, totalLen - ans);
      const letters = R.shuffle([...pPicked, ...nPicked]);
      const word = letters.join('');

      const figure = {
        tool: 'drawSymChoicesE187H',
        input: { mode: 'wordBox', word }
      };

      return {
        question: `다음 알파벳 중에서 점대칭도형은 모두 몇 개인지 구하세요.`,
        figure,
        answer: ans,
        solution: `한 점을 중심으로 $180^\\circ$ 돌렸을 때 처음과 완전히 겹쳐지는 점대칭도형은 ${pPicked.join(', ')}로 모두 $${ans}$개이다.`
      };
    }
  });

  // 묶음 29 (번호 31, 4단계): 대칭의 중심과 대각선이 그려진 점대칭도형에서 변의 길이/각도 구하기
  T.push({
    id: 'w53028',
    name: '점대칭도형에서 대응변의 길이와 대응각의 크기 구하기',
    pages: [31],
    level: 4,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㅅ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ']
      ];
      const [A, B, C, D, E, F] = R.pick(LSETS);

      const s1 = R.int(3, 8);        // 변 ㄴㄷ (= 변 ㅁㅂ)
      const s2 = s1 + R.int(1, 3);   // 변 ㄱㅂ (= 변 ㄹㄷ)
      const s3 = s2 + R.int(1, 4);   // 변 ㄱㄴ (= 변 ㄹㅁ)
      const a1 = R.int(10, 14) * 5;  // 각 ㄴㄷㄹ (50° ~ 70°)
      const a2 = R.int(14, 17) * 5;  // 각 ㄴㄱㄹ (70° ~ 85°)

      // 질문 종류 선택: 0=변 ㅁㅂ(s1), 1=변 ㄹㄷ(s2), 2=변 ㄹㅁ(s3), 3=각 ㄱㅂㅁ(180-a1 아님, 대응각)
      const qType = R.int(0, 2);
      const askNames = [`변 ${E}${F}`, `변 ${D}${C}`, `변 ${D}${E}`];
      const corrNames = [`변 ${B}${C}`, `변 ${A}${F}`, `변 ${A}${B}`];
      const ansVals = [s1, s2, s3];

      const askSide = askNames[qType];
      const corrSide = corrNames[qType];
      const ans = ansVals[qType];

      // 나비 모양 점대칭 육각형 (중심 ㅇ: 165, 95)
      // ㄱ(110, 35), ㄴ(85, 145), ㄷ(145, 115), ㄹ(220, 155), ㅁ(245, 45), ㅂ(185, 75)
      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 330,
          h: 195,
          polys: [{ pts: [[110, 35], [85, 145], [145, 115], [220, 155], [245, 45], [185, 75]] }],
          lines: [
            { p1: [110, 35], p2: [220, 155], color: '#1B3A5B', sw: 1.3 },
            { p1: [85, 145], p2: [245, 45], color: '#1B3A5B', sw: 1.3 }
          ],
          dots: [{ p: [165, 95], color: '#d63384', r: 3.5 }],
          arcs: [
            { at: [110, 35], from: [85, 145], to: [220, 155], r: 22, label: `${a2}°` },
            { at: [145, 115], from: [85, 145], to: [220, 155], r: 18, label: `${a1}°` }
          ],
          dims: [
            { p1: [110, 35], p2: [185, 75], label: `${s2} cm`, offset: -18 },
            { p1: [110, 35], p2: [85, 145], label: `${s3} cm`, offset: -20 },
            { p1: [85, 145], p2: [145, 115], label: `${s1} cm`, offset: 18 }
          ],
          pts: [
            { p: [104, 23], label: A },
            { p: [73, 150], label: B },
            { p: [142, 130], label: C },
            { p: [226, 168], label: D },
            { p: [256, 40], label: E },
            { p: [190, 62], label: F },
            { p: [165, 83], label: 'ㅇ' }
          ]
        }
      };

      return {
        question: `다음 도형은 점대칭도형입니다. ${askSide}의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        figure,
        answer: ans,
        solution: `점대칭도형에서 대응변의 길이는 서로 같고 ${askSide}의 대응변은 ${corrSide}이므로 길이는 $${ans}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 30 (번호 32, 3단계): 점 ㅇ을 대칭의 중심으로 하는 점대칭도형에서 선분의 길이 구하기
  T.push({
    id: 'w53029',
    name: '점대칭도형에서 대응변의 길이 구하기',
    pages: [32],
    level: 3,
    gen(R) {
      const LSETS = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㅅ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ']
      ];
      const [A, B, C, D, E, F] = R.pick(LSETS);

      const s1 = R.int(3, 9);        // 선분 ㄴㄷ (= 선분 ㅁㅂ)
      const s2 = s1 + R.int(2, 5);   // 선분 ㄹㅁ (= 선분 ㄱㄴ)
      const s3 = s2 + R.int(2, 5);   // 선분 ㄱㅂ (= 선분 ㄹㄷ)

      const qType = R.int(0, 2);
      const askNames = [`선분 ${E}${F}`, `선분 ${A}${B}`, `선분 ${C}${D}`];
      const corrNames = [`선분 ${B}${C}`, `선분 ${D}${E}`, `선분 ${A}${F}`];
      const ansVals = [s1, s2, s3];

      const askSeg = askNames[qType];
      const corrSeg = corrNames[qType];
      const ans = ansVals[qType];

      // 중심 (160, 95) 기준 점대칭 육각형
      // ㄱ(75, 45), ㄴ(135, 95), ㄷ(135, 145), ㄹ(245, 145), ㅁ(185, 95), ㅂ(185, 45)
      const figure = {
        tool: 'drawSymGeoE187H',
        input: {
          w: 320,
          h: 185,
          polys: [{ pts: [[75, 45], [135, 95], [135, 145], [245, 145], [185, 95], [185, 45]] }],
          dots: [{ p: [160, 95], color: '#d63384', r: 3.5 }],
          dims: [
            { p1: [75, 45], p2: [185, 45], label: `${s3} cm`, offset: -16 },
            { p1: [135, 95], p2: [135, 145], label: `${s1} cm`, offset: -20 },
            { p1: [185, 95], p2: [245, 145], label: `${s2} cm`, offset: -18 }
          ],
          pts: [
            { p: [62, 48], label: A },
            { p: [122, 95], label: B },
            { p: [122, 152], label: C },
            { p: [258, 150], label: D },
            { p: [195, 87], label: E },
            { p: [195, 42], label: F },
            { p: [160, 108], label: 'ㅇ' }
          ]
        }
      };

      return {
        question: `도형은 점 ㅇ을 대칭의 중심으로 하는 점대칭도형입니다. ${askSeg}의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        figure,
        answer: ans,
        solution: `점대칭도형에서 대응변의 길이는 서로 같고 ${askSeg}의 대응변은 ${corrSeg}이므로 길이는 $${ans}\\text{ cm}$이다.`
      };
    }
  });

  return {
    unit: 'w530',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const r0 = t.gen(H.rng(seed));
      const f = r0.figure;
      if (f && f.tool === 'drawSymGeoE187H' && f.input) {
        const I = f.input;
        const cl = (o) => { Object.keys(o).forEach((k) => { if (o[k] === undefined) delete o[k]; }); return o; };
        if (I.pts) I.pts = I.pts.map((q) => (q.p ? { x: q.p[0], y: q.p[1], label: q.label } : q));
        if (I.dots) I.dots = I.dots.map((d) => cl(d.p ? { x: d.p[0], y: d.p[1], r: d.r, color: d.color, label: d.label, dx: d.dx, dy: d.dy } : d));
        if (I.rightAngles) I.rightAngles = I.rightAngles.map((a) => cl({ v: a.v || a.at, p: a.p || a.from, q: a.q || a.to, size: a.size }));
        if (I.arcs) I.arcs = I.arcs.map((a) => {
          const v = a.v || a.at, p = a.p || a.from, q = a.q || a.to;
          let dx = a.dx, dy = a.dy;
          if (a.lab) {
            const a1 = Math.atan2(p[1] - v[1], p[0] - v[0]), a2 = Math.atan2(q[1] - v[1], q[0] - v[0]);
            let d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
            const mid = a1 + d / 2, lr = (a.r || 20) + 18;
            dx = Math.round(a.lab[0] - (v[0] + lr * Math.cos(mid))); dy = Math.round(a.lab[1] - (v[1] + lr * Math.sin(mid)));
          }
          return cl({ v, p, q, r: a.r, label: a.label, dx, dy });
        });
        if (I.dims) I.dims = I.dims.map((d) => cl({ p1: d.p1, p2: d.p2, label: d.label, bulge: d.bulge !== undefined ? d.bulge : d.offset, dx: d.dx, dy: d.dy }));
        if (I.lines) I.lines = I.lines.map((l) => (l.dash ? Object.assign({}, l, { dashed: true }) : l));
        if (typeId === 'w53028') delete I.arcs;
      }
      return H.norm(r0);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w530',e)}}
