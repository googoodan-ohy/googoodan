// ---- w323
if(!CALLS['w323']){CALLS['w323']=1;try{
/**
 * drawFoldedCirclesw323(input) : 투명 종이에 그린 원을 반으로 접었다가 펴서 포갠 그림을 그린다.
 * 필드: angles (number[] - 두 선분의 각도(도), 기본 [115, 70]), r (number - 반지름, 기본 42)
 * 예시: { angles: [120, 60] }
 */
function drawFoldedCirclesw323(input) {
  const angles = (input && input.angles) || [115, 70];
  const r = (input && input.r) || 42;
  const W = 320, H = 110;
  const cy = 55;
  const cxs = [55, 150, 265];
  function lineSvg(cx, deg) {
    const rad = (deg * Math.PI) / 180;
    const dx = r * Math.cos(rad), dy = r * Math.sin(rad);
    return `<line x1="${(cx - dx).toFixed(1)}" y1="${(cy - dy).toFixed(1)}" x2="${(cx + dx).toFixed(1)}" y2="${(cy + dy).toFixed(1)}" stroke="#1B3A5B" stroke-width="1.8"/>`;
  }
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<circle cx="${cxs[0]}" cy="${cy}" r="${r}" fill="#D9F0E9" fill-opacity="0.35" stroke="#1B3A5B" stroke-width="2"/>`;
  s += lineSvg(cxs[0], angles[0]);
  s += `<circle cx="${cxs[1]}" cy="${cy}" r="${r}" fill="#D9F0E9" fill-opacity="0.35" stroke="#1B3A5B" stroke-width="2"/>`;
  s += lineSvg(cxs[1], angles[1]);
  s += `<line x1="201" y1="${cy}" x2="213" y2="${cy}" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>`;
  s += `<polygon points="211,${cy - 5} 220,${cy} 211,${cy + 5}" fill="#ED764B"/>`;
  s += `<circle cx="${cxs[2]}" cy="${cy}" r="${r}" fill="#AEDDCF" fill-opacity="0.45" stroke="#1B3A5B" stroke-width="2"/>`;
  s += lineSvg(cxs[2], angles[0]);
  s += lineSvg(cxs[2], angles[1]);
  s += `<circle cx="${cxs[2]}" cy="${cy}" r="3" fill="#E2553A"/>`;
  s += `</svg>`;
  return s;
}

/**
 * drawLongestChordw323(input) : 원 위의 선분 ①~⑤ 중 지름(가장 긴 선분)을 찾는 그림을 그린다.
 * 필드: answer (1~5 - 원의 중심을 지나는 번호), variant (0~3 - 선분 배치 방향)
 * 예시: { answer: 2, variant: 0 }
 */
function drawLongestChordw323(input) {
  const ans = (input && input.answer) || 2;
  const variant = (input && input.variant) || 0;
  const W = 230, H = 210, cx = 115, cy = 108, r = 68;
  const circled = ['①', '②', '③', '④', '⑤'];
  const baseConfigs = [
    [
      { a1: 152, a2: 68, ldeg: 156 },
      { a1: 122, a2: 302, ldeg: 122 },
      { a1: 95, a2: 302, ldeg: 95 },
      { a1: 58, a2: 302, ldeg: 58 },
      { a1: 196, a2: 342, ldeg: 345 }
    ],
    [
      { a1: 102, a2: 312, ldeg: 102 },
      { a1: 132, a2: 312, ldeg: 132 },
      { a1: 162, a2: 18, ldeg: 162 },
      { a1: 218, a2: 38, ldeg: 222 },
      { a1: 238, a2: 88, ldeg: 244 }
    ],
    [
      { a1: 90, a2: 270, ldeg: 90 },
      { a1: 125, a2: 270, ldeg: 125 },
      { a1: 60, a2: 270, ldeg: 60 },
      { a1: 160, a2: 35, ldeg: 160 },
      { a1: 205, a2: 335, ldeg: 205 }
    ],
    [
      { a1: 145, a2: 45, ldeg: 145 },
      { a1: 115, a2: 330, ldeg: 115 },
      { a1: 75, a2: 255, ldeg: 75 },
      { a1: 35, a2: 255, ldeg: 35 },
      { a1: 180, a2: 0, ldeg: 0 }
    ]
  ];
  const diameterIdxInConfig = [1, 3, 0, 4];
  const cfg = baseConfigs[variant % 4].map(x => ({ ...x }));
  const origDiamPos = diameterIdxInConfig[variant % 4];
  const targetPos = ans - 1;
  if (origDiamPos !== targetPos) {
    const tmpA1 = cfg[origDiamPos].a1, tmpA2 = cfg[origDiamPos].a2, tmpL = cfg[origDiamPos].ldeg;
    cfg[origDiamPos].a1 = cfg[targetPos].a1;
    cfg[origDiamPos].a2 = cfg[targetPos].a2;
    cfg[origDiamPos].ldeg = cfg[targetPos].ldeg;
    cfg[targetPos].a1 = tmpA1;
    cfg[targetPos].a2 = tmpA2;
    cfg[targetPos].ldeg = tmpL;
  }
  function pt(deg, rad) {
    const a = (deg * Math.PI) / 180;
    return [cx + rad * Math.cos(a), cy - rad * Math.sin(a)];
  }
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#1B3A5B" stroke-width="2"/>`;
  for (let i = 0; i < 5; i++) {
    const [x1, y1] = pt(cfg[i].a1, r);
    const [x2, y2] = pt(cfg[i].a2, r);
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#1B3A5B" stroke-width="1.6"/>`;
    const [lx, ly] = pt(cfg[i].ldeg, r + 17);
    s += `<text x="${lx.toFixed(1)}" y="${(ly + 5).toFixed(1)}" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${circled[i]}</text>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#1B3A5B"/>`;
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawFoldedCirclesw323: function (input) { return drawFoldedCirclesw323(input); },
  drawLongestChordw323: function (input) { return drawLongestChordw323(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2, 3단계): 원의 지름을 잘못 나타낸 이유
  T.push({
    id: 'w32301',
    name: '원의 지름을 잘못 나타낸 이유',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const mode = R.int(1, 3);
      const centerLabels = ['ㅇ', 'ㄱ', 'ㄴ', 'ㅁ'];
      const cLabel = R.pick(centerLabels);

      if (mode === 1) {
        // 중심을 지나지 않은 현
        const yOff = R.pick([26, -26, 30, -30]);
        const dx = Math.round(Math.sqrt(72 * 72 - yOff * yOff));
        const figure = {
          tool: 'drawCircleGeoE95H',
          input: {
            circles: [{ cx: 0, cy: 0, r: 72 }],
            segs: [{ x1: -dx, y1: yOff, x2: dx, y2: yOff }],
            dots: [{ x: 0, y: 0, label: cLabel, dx: 0, dy: yOff > 0 ? -14 : 16 }]
          }
        };
        const askDual = R.int(0, 1) === 1;
        if (!askDual) {
          const correct = '중심';
          const wrongs = ['반지름', '지름', '둘레', '꼭짓점', '모서리'];
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `원의 지름을 잘못 나타낸 것입니다. ㉠에 공통으로 들어갈 알맞은 말을 고르세요.\n[이유] 원의 지름은 원의 ㉠을 지나야 하는데 원의 ㉠을 지나지 않았으므로 잘못 나타낸 것입니다.`,
            figure,
            choices,
            answer,
            solution: `원의 지름은 원의 중심을 지나야 하므로 ㉠에 들어갈 말은 중심이다.`
          };
        } else {
          const correct = '㉠ 중심, ㉡ 두 점';
          const wrongs = [
            '㉠ 반지름, ㉡ 두 점',
            '㉠ 지름, ㉡ 중심',
            '㉠ 중심, ㉡ 반지름',
            '㉠ 둘레, ㉡ 중심',
            '㉠ 반지름, ㉡ 한 점'
          ];
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `원의 지름을 잘못 나타낸 것입니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n[이유] 원의 지름은 원의 ㉠을 지나고 원 위의 ㉡을 이은 선분이어야 하는데 원의 ㉠을 지나지 않았으므로 잘못 나타낸 것입니다.`,
            figure,
            choices,
            answer,
            solution: `원의 지름은 원의 중심을 지나고 원 위의 두 점을 이은 선분이다.`
          };
        }
      } else if (mode === 2) {
        // 중심에서 꺾인 두 반지름 (직선이 아닌 선)
        const deg1 = R.pick([0, 20, 160, 180]);
        const deg2 = R.pick([70, 90, 110, 250, 270]);
        const rad1 = (deg1 * Math.PI) / 180;
        const rad2 = (deg2 * Math.PI) / 180;
        const r = 72;
        const figure = {
          tool: 'drawCircleGeoE95H',
          input: {
            circles: [{ cx: 0, cy: 0, r }],
            segs: [
              { x1: 0, y1: 0, x2: Math.round(r * Math.cos(rad1)), y2: Math.round(r * Math.sin(rad1)) },
              { x1: 0, y1: 0, x2: Math.round(r * Math.cos(rad2)), y2: Math.round(r * Math.sin(rad2)) }
            ],
            dots: [{ x: 0, y: 0, label: cLabel, dx: -15, dy: 4 }]
          }
        };
        const correct = '㉠ 중심, ㉡ 선분';
        const wrongs = [
          '㉠ 반지름, ㉡ 선분',
          '㉠ 중심, ㉡ 곡선',
          '㉠ 지름, ㉡ 직선',
          '㉠ 둘레, ㉡ 선분',
          '㉠ 반지름, ㉡ 원'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `원의 지름을 잘못 나타낸 것입니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n[이유] 원의 지름은 원의 ㉠을 지나고 원 위의 두 점을 이은 ㉡이어야 하는데 원 위의 두 점을 이은 ㉡이 아니므로 잘못 나타낸 것입니다.`,
          figure,
          choices,
          answer,
          solution: `원의 지름은 원의 중심(㉠)을 지나고 원 위의 두 점을 곧게 이은 선분(㉡)이어야 한다.`
        };
      } else {
        // 중심을 지나지만 한쪽 끝이 원 위에 닿지 않은 선분
        const deg = R.pick([25, 40, 145, 160]);
        const rad = (deg * Math.PI) / 180;
        const r = 72;
        const figure = {
          tool: 'drawCircleGeoE95H',
          input: {
            circles: [{ cx: 0, cy: 0, r }],
            segs: [
              {
                x1: Math.round(-r * Math.cos(rad)),
                y1: Math.round(-r * Math.sin(rad)),
                x2: Math.round(0.55 * r * Math.cos(rad)),
                y2: Math.round(0.55 * r * Math.sin(rad))
              }
            ],
            dots: [{ x: 0, y: 0, label: cLabel, dx: -14, dy: 14 }]
          }
        };
        const correct = '㉠ 중심, ㉡ 원 위의 두 점';
        const wrongs = [
          '㉠ 반지름, ㉡ 원 위의 두 점',
          '㉠ 중심, ㉡ 원 안의 두 점',
          '㉠ 지름, ㉡ 원 밖의 두 점',
          '㉠ 둘레, ㉡ 원의 중심',
          '㉠ 반지름, ㉡ 원의 중심'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `원의 지름을 잘못 나타낸 것입니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n[이유] 원의 지름은 원의 ㉠을 지나고 ㉡을 이은 선분이어야 하는데 ㉡을 이은 선분이 아니므로 잘못 나타낸 것입니다.`,
          figure,
          choices,
          answer,
          solution: `원의 지름은 원의 중심(㉠)을 지나고 원 위의 두 점(㉡)을 이은 선분이어야 한다.`
        };
      }
    }
  });

  // 묶음 2 (번호 3, 4, 3단계): 원을 반으로 접어 포갰을 때 생기는 선분과 점
  T.push({
    id: 'w32302',
    name: '원을 반으로 접어 포갰을 때의 성질',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const a1 = R.pick([105, 115, 125, 135, 145]);
      const a2 = R.pick([35, 45, 55, 65, 75, 90]);
      const figure = {
        tool: 'drawFoldedCirclesw323',
        input: { angles: [a1, a2] }
      };
      const qType = R.int(1, 3);
      if (qType === 1) {
        const correct = '㉠ 지름, ㉡ 중심, ㉢ 같습니다';
        const wrongs = [
          '㉠ 반지름, ㉡ 중심, ㉢ 같습니다',
          '㉠ 지름, ㉡ 반지름, ㉢ 같습니다',
          '㉠ 지름, ㉡ 중심, ㉢ 다릅니다',
          '㉠ 중심, ㉡ 지름, ㉢ 같습니다',
          '㉠ 반지름, ㉡ 지름, ㉢ 다릅니다'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `투명 종이 $2$장에 각각 똑같은 크기의 원을 그리고 반으로 접었다가 폈더니 선이 생겼습니다. 원 $2$개가 겹치도록 투명 종이를 포개었을 때, ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n• 원을 반으로 접어 생긴 선분은 원의 ㉠입니다.\n• 두 선분이 만나는 점은 원의 ㉡입니다.\n• 한 원에서 지름의 길이는 모두 ㉢.`,
          figure,
          choices,
          answer,
          solution: `원을 반으로 접어 생긴 선분은 지름이고, 두 지름이 만나는 점은 원의 중심이며, 한 원에서 지름의 길이는 모두 같다.`
        };
      } else if (qType === 2) {
        const correct = '㉠ 지름, ㉡ 중심';
        const wrongs = [
          '㉠ 반지름, ㉡ 중심',
          '㉠ 중심, ㉡ 지름',
          '㉠ 지름, ㉡ 반지름',
          '㉠ 반지름, ㉡ 지름',
          '㉠ 둘레, ㉡ 중심'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `투명 종이 $2$장에 각각 똑같은 크기의 원을 그리고 반으로 접었다가 폈더니 선이 생겼습니다. 원 $2$개가 겹치도록 투명 종이를 포개었을 때, ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n• 원을 반으로 접어 생긴 선분은 원의 ㉠입니다.\n• 두 선분이 만나는 점은 원의 ㉡입니다.`,
          figure,
          choices,
          answer,
          solution: `원을 반으로 접어 생긴 선분은 원의 지름(㉠)이고, 두 지름이 만나는 점은 원의 중심(㉡)이다.`
        };
      } else {
        const correct = '㉠ 중심, ㉡ 같습니다';
        const wrongs = [
          '㉠ 중심, ㉡ 다릅니다',
          '㉠ 반지름, ㉡ 같습니다',
          '㉠ 지름, ㉡ 같습니다',
          '㉠ 반지름, ㉡ 다릅니다',
          '㉠ 지름, ㉡ 다릅니다'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `투명 종이 $2$장에 각각 똑같은 크기의 원을 그리고 반으로 접었다가 폈더니 선이 생겼습니다. 원 $2$개가 겹치도록 투명 종이를 포개었을 때, ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n• 접어 생긴 두 선분이 만나는 점은 원의 ㉠입니다.\n• 접어 생긴 두 선분의 길이는 모두 ㉡.`,
          figure,
          choices,
          answer,
          solution: `원을 반으로 접어 생긴 두 지름이 만나는 점은 원의 중심(㉠)이고, 한 원에서 지름의 길이는 모두 같다(㉡).`
        };
      }
    }
  });

  // 묶음 3 (번호 5, 6, 3단계): 원 안의 선분 중 길이가 가장 긴 선분 찾기
  T.push({
    id: 'w32303',
    name: '원 안에서 길이가 가장 긴 선분 찾기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const ans = R.int(1, 5);
      const variant = R.int(0, 3);
      const circled = ['①', '②', '③', '④', '⑤'];
      const figure = {
        tool: 'drawLongestChordw323',
        input: { answer: ans, variant }
      };
      return {
        question: `①에서 ⑤까지의 선분 중 길이가 가장 긴 선분을 고르세요.`,
        figure,
        choices: circled,
        answer: ans,
        solution: `원 안에 그을 수 있는 선분 중 가장 긴 선분은 원의 중심을 지나는 지름이므로 ${circled[ans - 1]}이다.`
      };
    }
  });

  // 묶음 4 (번호 7, 8, 3단계): 반지름으로 지름의 길이 구하기
  T.push({
    id: 'w32304',
    name: '반지름을 보고 지름의 길이 구하기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const r = R.int(3, 15);
      const d = r * 2;
      const mode = R.int(1, 2);
      const cLabel = R.pick(['ㅇ', 'ㅁ', 'ㅂ']);
      const ptSets = [
        ['ㄱ', 'ㄴ', 'ㄷ'],
        ['ㄱ', 'ㄴ', 'ㄹ'],
        ['ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다']
      ];
      const pts = R.pick(ptSets);
      const baseAngle = R.pick([25, 35, 45, 55]);
      const radAngle = R.pick([120, 135, 150]);

      if (mode === 1) {
        const figure = {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            center: { label: cLabel },
            pts: [
              { deg: baseAngle + 180, label: pts[0] },
              { deg: baseAngle, label: pts[1] },
              { deg: radAngle, label: pts[2] }
            ],
            segs: [
              { from: 0, to: 1 },
              { from: 'C', to: 2, dim: `${r} cm` }
            ]
          }
        };
        return {
          question: `점 ${cLabel}은 원의 중심입니다. 선분 ${pts[0]}${pts[1]}의 길이는 몇 $\\text{cm}$인지 쓰세요.`,
          figure,
          answer: d,
          solution: `원의 지름은 반지름의 $2$배이므로 선분 ${pts[0]}${pts[1]}의 길이는 $${r} \\times 2 = ${d}(\\text{cm})$이다.`
        };
      } else {
        const figure = {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            center: {},
            pts: [
              { deg: 190, label: '' },
              { deg: 10, label: '' },
              { deg: 100, label: '' }
            ],
            segs: [
              { from: 0, to: 1, dim: '□ cm', dimSide: -20 },
              { from: 'C', to: 2, dim: `${r} cm`, dimSide: -22 }
            ]
          }
        };
        return {
          question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
          figure,
          answer: d,
          solution: `원의 지름은 반지름의 $2$배이므로 $${r} \\times 2 = ${d}$이다.`
        };
      }
    }
  });

  // 묶음 5 (번호 9, 10, 4단계): 가장 큰 원 찾기
  T.push({
    id: 'w32305',
    name: '반지름과 지름을 비교하여 가장 큰 원 찾기',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const mode = R.int(1, 2);
      // 5개의 서로 다른 지름 생성
      const diams = R.sample([8, 10, 12, 14, 15, 16, 18, 19, 20, 21, 22, 24, 26], 5).sort((a, b) => a - b);
      const maxD = diams[4];

      function descCircle(dVal, forceRadius) {
        if (dVal % 2 === 0 && (forceRadius || R.int(0, 1) === 1)) {
          return { text: `반지름이 $${dVal / 2}\\text{ cm}$인 원`, plain: `반지름이 ${dVal / 2} cm인 원`, d: dVal };
        }
        return { text: `지름이 $${dVal}\\text{ cm}$인 원`, plain: `지름이 ${dVal} cm인 원`, d: dVal };
      }

      if (mode === 1) {
        const items = diams.map((dVal, i) => descCircle(dVal, i % 2 === 0));
        const correct = items[4].text;
        const wrongs = items.slice(0, 4).map(x => x.text);
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 가장 큰 원을 고르세요.`,
          choices,
          answer,
          solution: `원의 지름을 각각 구해 보면 지름이 $${maxD}\\text{ cm}$인 원이 가장 크다.`
        };
      } else {
        const fourDiams = diams.slice(1, 5);
        // 최소 2개는 반지름, 2개는 지름이 되도록 조정
        const evenDiams = R.sample([10, 12, 14, 16, 18, 20, 22, 24], 4);
        const maxEven = Math.max(...evenDiams);
        const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
        const lines = evenDiams.map((dVal, idx) => {
          const isRad = idx % 2 === 0;
          const desc = isRad ? `반지름이 ${dVal / 2} cm인 원` : `지름이 ${dVal} cm인 원`;
          return `${labels[idx]}. ${desc}`;
        });
        const maxIdx = evenDiams.indexOf(maxEven);
        const correct = labels[maxIdx];
        const wrongs = labels.filter((_, i) => i !== maxIdx).concat(['ㅁ']);
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `가장 큰 원을 찾아 기호를 고르세요.`,
          figure: {
            tool: 'drawCircleBoxMatchE96H',
            input: { mode: 'textBox', lines }
          },
          choices,
          answer,
          solution: `네 원의 지름은 각각 ${evenDiams.map((d, i) => `${labels[i]}: $${d}\\text{ cm}$`).join(', ')}이므로 가장 큰 원은 ${correct}이다.`
        };
      }
    }
  });

  // 묶음 6 (번호 11, 12, 4단계): 맞닿은 세 원에서 선분 ㄱㄴ의 길이 구하기
  T.push({
    id: 'w32306',
    name: '맞닿은 세 원의 중심을 이은 선분의 길이',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const style = R.pick(['increasing', 'decreasing']);
      const base = R.int(2, 6);
      const step1 = R.int(1, 3);
      const step2 = R.int(1, 3);
      const sorted = [base, base + step1, base + step1 + step2];
      const radii = style === 'increasing' ? sorted : sorted.slice().reverse();
      const [r1, r2, r3] = radii;

      // 번호 11(양끝 중심 사이: r1 + 2*r2 + r3) 또는 번호 12(왼쪽 끝~오른쪽 중심: 2*r1 + 2*r2 + r3)
      const leftEnd = R.pick(['center', 'edge']);
      const full = leftEnd === 'edge';
      const ans = leftEnd === 'center' ? (r1 + 2 * r2 + r3) : (2 * r1 + 2 * r2 + 2 * r3);

      const figure = {
        tool: 'drawMultiCirclesE96H',
        input: {
          mode: 'rowTangent',
          radii: [r1, r2, r3],
          line: full ? 'full' : 'center',
          labels: ['ㄱ', 'ㄴ'],
          showAllR: [`${r1} cm`, `${r2} cm`, `${r3} cm`]
        }
      };

      const solText = leftEnd === 'center'
        ? `(선분 ㄱㄴ의 길이) $= ${r1} + ${r2} \\times 2 + ${r3} = ${ans}(\\text{cm})$이다.`
        : `(선분 ㄱㄴ의 길이) $= ${r1} \\times 2 + ${r2} \\times 2 + ${r3} \\times 2 = ${ans}(\\text{cm})$이다.`;

      return {
        question: `반지름이 각각 다른 세 원을 맞닿게 그린 것입니다. 선분 ㄱㄴ의 길이는 몇 $\\text{cm}$인지 쓰세요.`,
        figure,
        answer: ans,
        solution: solText
      };
    }
  });

  // 묶음 7 (번호 13, 14, 4단계): 크기가 같은 두 원 찾기
  T.push({
    id: 'w32307',
    name: '크기가 같은 두 원 찾기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const r = R.int(3, 12);
      const d = r * 2;
      const orderMode = R.int(1, 3);
      let lines, correct;
      if (orderMode === 1) {
        // 가, 라 가 정답 (번호 13 꼴)
        lines = [
          `가. 반지름이 ${r} cm인 원`,
          `나. 지름이 ${r} cm인 원`,
          `다. 반지름이 ${d} cm인 원`,
          `라. 지름이 ${d} cm인 원`
        ];
        correct = '가, 라';
      } else if (orderMode === 2) {
        // 나, 다 가 정답 (번호 14 꼴)
        lines = [
          `가. 지름이 ${r} cm인 원`,
          `나. 반지름이 ${r} cm인 원`,
          `다. 지름이 ${d} cm인 원`,
          `라. 반지름이 ${d} cm인 원`
        ];
        correct = '나, 다';
      } else {
        // 가, 다 가 정답
        lines = [
          `가. 지름이 ${d} cm인 원`,
          `나. 반지름이 ${d} cm인 원`,
          `다. 반지름이 ${r} cm인 원`,
          `라. 지름이 ${r} cm인 원`
        ];
        correct = '가, 다';
      }
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `크기가 같은 두 원을 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCircleBoxMatchE96H',
          input: { mode: 'textBox', lines }
        },
        choices,
        answer,
        solution: `반지름이 $${r}\\text{ cm}$인 원의 지름은 $${r} \\times 2 = ${d}(\\text{cm})$이므로 지름이 $${d}\\text{ cm}$인 원과 크기가 같은 두 원은 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (번호 15, 3단계): 모눈종이 위에 주어진 반지름의 원 바르게 그린 것 고르기 (3단계)
  T.push({
    id: 'w32308',
    name: '모눈종이 위에 알맞은 크기의 원 고르기 (3단계)',
    pages: [15],
    level: 3,
    gen(R) {
      const cellCm = R.pick([1, 2, 3]);
      const targetCells = R.pick([2, 3]);
      const targetCm = cellCm * targetCells;
      const askDiam = R.int(0, 1) === 1;
      const condText = askDiam
        ? `지름이 $${targetCm * 2}\\text{ cm}$`
        : `반지름이 $${targetCm}\\text{ cm}$`;

      const candList = [
        { r: 1, key: 'r1' },
        { r: 2, key: 'r2' },
        { r: 3, key: 'r3' },
        { r: 4, key: 'r4' },
        { r: targetCells, cx: 5, cy: 4, key: 'shift' }
      ];
      const shuffled = R.shuffle(candList);
      const ansIdx = shuffled.findIndex(x => x.r === targetCells && !x.cx);
      const circled = ['①', '②', '③', '④', '⑤'];

      const figure = {
        tool: 'drawCircleGeoE98H',
        input: {
          mode: 'gridChoices',
          choices: shuffled.map(x => (x.cx ? { r: x.r, cx: x.cx, cy: x.cy } : { r: x.r }))
        }
      };

      return {
        question: `모눈 한 칸의 크기는 $1\\text{ cm}$입니다. 점 ㅇ을 원의 중심으로 하여 반지름이 $${targetCells}\\text{ cm}$인 원을 바르게 그린 것을 고르세요.`,
        figure,
        choices: circled,
        answer: ansIdx + 1,
        solution: `점 ㅇ을 원의 중심으로 하고 반지름이 모눈 $${targetCells}$칸인 원을 찾으면 ${circled[ansIdx]}이다.`
      };
    }
  });

  // 묶음 9 (번호 16, 2단계): 모눈종이 위에 주어진 반지름의 원 바르게 그린 것 고르기 (2단계)
  T.push({
    id: 'w32309',
    name: '모눈종이 위에 알맞은 크기의 원 고르기 (2단계)',
    pages: [16],
    level: 2,
    gen(R) {
      const targetCells = R.pick([1, 2, 3, 4]);
      const candList = [
        { r: 1 },
        { r: 2 },
        { r: 3 },
        { r: 4 },
        { r: targetCells, cx: 5, cy: 4 }
      ];
      const shuffled = R.shuffle(candList);
      const ansIdx = shuffled.findIndex(x => x.r === targetCells && !x.cx);
      const circled = ['①', '②', '③', '④', '⑤'];

      const figure = {
        tool: 'drawCircleGeoE98H',
        input: {
          mode: 'gridChoices',
          choices: shuffled.map(x => (x.cx ? { r: x.r, cx: x.cx, cy: x.cy } : { r: x.r }))
        }
      };

      return {
        question: `모눈 한 칸의 크기는 $1\\text{ cm}$입니다. 점 ㅇ을 원의 중심으로 하여 반지름이 $${targetCells}\\text{ cm}$인 원을 그리려고 할 때, 바르게 그린 것을 고르세요.`,
        figure,
        choices: circled,
        answer: ansIdx + 1,
        solution: `점 ㅇ을 중심으로 하고 반지름이 $${targetCells}\\text{ cm}$(모눈 $${targetCells}$칸)인 원은 ${circled[ansIdx]}이다.`
      };
    }
  });

  // 묶음 10 (번호 17, 18, 2단계): 컴퍼스를 알맞게 벌린 것 고르기
  T.push({
    id: 'w32310',
    name: '원하는 반지름만큼 컴퍼스를 바르게 벌린 것 고르기',
    pages: [17, 18],
    level: 2,
    gen(R) {
      const r = R.int(2, 4);
      const allPairs = [
        [0, r],
        [0, r === 2 ? 3 : 2],
        [0, r === 4 ? 3 : 4],
        [1, r],
        [1, r + 1]
      ];
      const shuffled = R.shuffle(allPairs);
      const ansIdx = shuffled.findIndex(p => p[0] === 0 && p[1] === r);
      const circled = ['①', '②', '③', '④', '⑤'];
      const askMode = R.int(1, 2);
      const qText = askMode === 1
        ? `컴퍼스를 $${r}\\text{ cm}$가 되도록 바르게 벌린 것을 고르세요.`
        : `반지름이 $${r}\\text{ cm}$인 원을 그리려고 합니다. 컴퍼스를 바르게 벌린 것을 고르세요.`;

      const figure = {
        tool: 'drawCompassE97H',
        input: {
          mode: 'compassChoices',
          items: shuffled
        }
      };

      return {
        question: qText,
        figure,
        choices: circled,
        answer: ansIdx + 1,
        solution: `자의 눈금 $0$과 눈금 $${r}$에 컴퍼스의 침과 연필심이 맞닿도록 벌린 것은 ${circled[ansIdx]}이다.`
      };
    }
  });

  // 묶음 11 (번호 19, 4단계): 원 모양 물건과 크기가 같은 원의 지름 구하기 (4단계)
  T.push({
    id: 'w32311',
    name: '원 모양 물건과 크기가 같은 원의 지름 구하기 (4단계)',
    pages: [19],
    level: 4,
    gen(R) {
      const r = R.int(2, 9);
      const d = r * 2;
      const obj = R.pick(['단추', '동전', '시계', '접시', '컵 받침']);
      const figure = {
        tool: 'drawCompassE97H',
        input: {
          mode: 'button',
          label: `반지름 ${r} cm`
        }
      };
      return {
        question: `반지름이 $${r}\\text{ cm}$인 원 모양의 ${obj}입니다. 컴퍼스를 이용하여 크기가 같은 원을 그렸을 때, 그린 원의 지름은 몇 $\\text{cm}$인지 쓰세요.`,
        ...(obj === '단추' ? { figure } : {}),
        answer: d,
        solution: `원의 지름은 반지름의 $2$배이므로 $${r} \\times 2 = ${d}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 12 (번호 20, 3단계): 원 모양 바퀴와 크기가 같은 원의 지름 구하기 (3단계)
  T.push({
    id: 'w32312',
    name: '원 모양 바퀴와 크기가 같은 원의 지름과 반지름 구하기',
    pages: [20],
    level: 3,
    gen(R) {
      const r = R.int(3, 15);
      const d = r * 2;
      const askDiam = R.int(0, 1) === 1;
      const obj = R.pick(['바퀴', '손목시계', '탬버린', '냄비 뚜껑']);
      const figure = {
        tool: 'drawCompassE97H',
        input: {
          mode: 'button',
          label: askDiam ? `반지름 ${r} cm` : `지름 ${d} cm`
        }
      };
      if (askDiam) {
        return {
          question: `원 모양의 ${obj}입니다. 컴퍼스를 이용하여 크기가 같은 원을 그렸을 때, 원의 지름은 몇 $\\text{cm}$인지 쓰세요. (${obj}의 반지름: $${r}\\text{ cm}$)`,
          answer: d,
          solution: `원의 지름은 반지름의 $2$배이므로 $${r} \\times 2 = ${d}(\\text{cm})$이다.`
        };
      } else {
        return {
          question: `원 모양의 ${obj}입니다. 컴퍼스를 이용하여 크기가 같은 원을 그릴 때, 컴퍼스를 몇 $\\text{cm}$만큼 벌려야 하는지 쓰세요. (${obj}의 지름: $${d}\\text{ cm}$)`,
          answer: r,
          solution: `컴퍼스는 원의 반지름만큼 벌려야 하므로 $${d} \\div 2 = ${r}(\\text{cm})$만큼 벌려야 한다.`
        };
      }
    }
  });

  // 묶음 13 (번호 21, 4단계): 모눈종이 위의 원들의 규칙 찾기
  T.push({
    id: 'w32313',
    name: '모눈종이 위에 그린 원의 규칙 설명하기',
    pages: [21],
    level: 4,
    gen(R) {
      const patternType = R.int(1, 3);
      let circles, cols, rows, rStep, dStep, shiftDesc;
      if (patternType === 1) {
        // 원본: 반지름 1, 2, 3 / 중심 (2,4), (4,4), (7,4) -> 오른쪽으로 2칸, 3칸
        cols = 15; rows = 8;
        circles = [
          { cx: 2, cy: 4, r: 1, dot: true },
          { cx: 4, cy: 4, r: 2, dot: true },
          { cx: 7, cy: 4, r: 3, dot: true }
        ];
        rStep = 1; dStep = 2;
        shiftDesc = '원의 중심이 오른쪽으로 $2$칸, $3$칸씩 옮겨 갑니다.';
      } else if (patternType === 2) {
        // 반지름 1, 2, 3 / 중심 (2,4), (5,4), (8,4) -> 오른쪽으로 3칸씩
        cols = 14; rows = 8;
        circles = [
          { cx: 2, cy: 4, r: 1, dot: true },
          { cx: 5, cy: 4, r: 2, dot: true },
          { cx: 8, cy: 4, r: 3, dot: true }
        ];
        rStep = 1; dStep = 2;
        shiftDesc = '원의 중심이 오른쪽으로 $3$칸씩 옮겨 갑니다.';
      } else {
        // 반지름 1, 2, 3 / 중심 (3,4), (4,4), (5,4) -> 오른쪽으로 1칸씩
        cols = 12; rows = 8;
        circles = [
          { cx: 3, cy: 4, r: 1, dot: true },
          { cx: 4, cy: 4, r: 2, dot: true },
          { cx: 5, cy: 4, r: 3, dot: true }
        ];
        rStep = 1; dStep = 2;
        shiftDesc = '원의 중심이 오른쪽으로 $1$칸씩 옮겨 갑니다.';
      }

      const figure = {
        tool: 'drawGridCircleE97H',
        input: {
          mode: 'singleGrid',
          cols,
          rows,
          circles
        }
      };

      const askWrong = R.int(0, 1) === 1;
      if (askWrong) {
        const wrongD = R.pick([1, 3, 4]);
        const correct = `원의 지름이 $${wrongD}$칸씩 늘어납니다.`;
        const wrongs = [
          `원의 반지름이 $${rStep}$칸씩 늘어납니다.`,
          `원의 지름이 $${dStep}$칸씩 늘어납니다.`,
          shiftDesc,
          `가장 작은 원의 반지름은 $1$칸입니다.`,
          `가장 큰 원의 지름은 $6$칸입니다.`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `그림을 보고 어떤 규칙이 있는지 설명한 것으로 틀린 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `원의 반지름이 $1$칸씩 늘어나므로 원의 지름은 $2$칸씩 늘어난다.`
        };
      } else {
        const correct = `원의 지름이 $${dStep}$칸씩 늘어납니다.`;
        const wrongs = [
          `원의 반지름이 $2$칸씩 늘어납니다.`,
          `원의 지름이 $3$칸씩 늘어납니다.`,
          `원의 중심이 모두 같습니다.`,
          `가장 작은 원의 반지름은 $2$칸입니다.`,
          `가장 큰 원의 반지름은 $6$칸입니다.`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `그림을 보고 어떤 규칙이 있는지 바르게 설명한 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `원의 반지름이 $1$칸, $2$칸, $3$칸으로 $1$칸씩 늘어나므로 지름은 $2$칸씩 늘어난다.`
        };
      }
    }
  });

  // 묶음 14 (번호 22, 23, 2단계): 컴퍼스의 침을 꽂아야 하는 점 찾기
  T.push({
    id: 'w32314',
    name: '모눈종이에서 컴퍼스의 침을 꽂아야 하는 점 찾기',
    pages: [22, 23],
    level: 2,
    gen(R) {
      const r = R.pick([3, 4]);
      const cols = r * 2 + 2;
      const rows = r * 2 + 2;
      const cx = r + 1;
      const cy = r + 1;
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
      const centerIdx = R.int(0, 4);
      const centerLabel = labels[centerIdx];

      const candidateCoords = [
        { x: cx, y: cy - r, dx: 0, dy: -10 },
        { x: cx - r, y: cy + 1, dx: -12, dy: 4 },
        { x: cx + 1, y: cy - 1, dx: 10, dy: -6 },
        { x: cx + 1, y: cy + 2, dx: 10, dy: 10 },
        { x: cx - 1, y: cy - 2, dx: -10, dy: -8 },
        { x: cx + r - 1, y: cy + 2, dx: 10, dy: 8 }
      ];
      const otherCoords = R.sample(candidateCoords, 4);

      const pts = [];
      let oIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (i === centerIdx) {
          pts.push({ x: cx, y: cy, label: labels[i], dx: -10, dy: 14 });
        } else {
          const c = otherCoords[oIdx++];
          pts.push({ x: c.x, y: c.y, label: labels[i], dx: c.dx, dy: c.dy });
        }
      }

      const figure = {
        tool: 'drawGridCircleE97H',
        input: {
          mode: 'singleGrid',
          cols,
          rows,
          circles: [{ cx, cy, r, dot: false }],
          pts
        }
      };

      const choices = labels.map(l => `점 ${l}`);
      return {
        question: `컴퍼스를 이용하여 그림과 같은 원을 그릴 때 컴퍼스의 침을 꽂아야 하는 점을 고르세요.`,
        figure,
        choices,
        answer: centerIdx + 1,
        solution: `컴퍼스의 침은 원의 중심에 꽂아야 하므로 원의 중심인 점 ${centerLabel}에 꽂아야 한다.`
      };
    }
  });

  // 묶음 15 (번호 24, 25, 3단계): 단추·나침반과 크기가 같은 원의 지름 구하기 (3단계)
  T.push({
    id: 'w32315',
    name: '원 모양 물건과 크기가 같은 원의 지름 구하기 (3단계)',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const r = R.int(2, 12);
      const d = r * 2;
      const item = R.pick(['단추', '나침반', '시계', '메달', '거울']);
      const figure = {
        tool: 'drawCompassE97H',
        input: {
          mode: 'button',
          label: `${item} (반지름 ${r} cm)`
        }
      };
      return {
        question: `원 모양의 ${item}입니다. 컴퍼스를 이용하여 크기가 같은 원을 그려 보고, 원의 지름은 몇 $\\text{cm}$인지 쓰세요. (${item}의 반지름: $${r}\\text{ cm}$)`,
        ...(item === '단추' ? { figure } : {}),
        answer: d,
        solution: `크기가 같은 원의 반지름도 $${r}\\text{ cm}$이고 지름은 반지름의 $2$배이므로 $${r} \\times 2 = ${d}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 16 (번호 26, 27, 2단계): 주어진 선분을 반지름으로 하는 원 바르게 그린 것 찾기
  T.push({
    id: 'w32316',
    name: '주어진 선분을 반지름으로 하는 원 고르기',
    pages: [26, 27],
    level: 2,
    gen(R) {
      const types = R.shuffle(['ok', 'diam', 'over', 'big', 'small']);
      const ansIdx = types.indexOf('ok');
      const circled = ['①', '②', '③', '④', '⑤'];
      const toolChoice = R.int(0, 1);

      const map = { ok: 'radius', diam: 'diameter', over: 'outside', big: 'chord', small: 'inner' };
      const figure = false && toolChoice === 0
        ? {
            tool: 'drawGridCircleE97H',
            input: {
              mode: 'radiusChoices',
              choices: types.map(t => ({ type: t }))
            }
          }
        : {
            tool: 'drawCompassE98H',
            input: {
              mode: 'segmentChoices',
              choices: types.map(t => map[t])
            }
          };

      return {
        question: `주어진 선분을 반지름으로 하는 원을 바르게 그린 것을 고르세요.`,
        figure,
        choices: circled,
        answer: ansIdx + 1,
        solution: `주어진 선분의 한 끝점을 원의 중심으로 하고 다른 끝점이 원 위에 오도록 그린 것은 ${circled[ansIdx]}이다.`
      };
    }
  });

  // 묶음 17 (번호 28, 29, 3단계): 자 위에서 벌린 컴퍼스를 보고 그린 원의 지름 구하기
  T.push({
    id: 'w32317',
    name: '컴퍼스를 벌린 길이를 보고 원의 지름 구하기',
    pages: [28, 29],
    level: 3,
    gen(R) {
      const openCm = R.int(2, 7);
      const maxCm = openCm + R.int(1, 4);
      const d = openCm * 2;
      const useTool = 1;
      const figure = useTool === 0
        ? {
            tool: 'drawCompassE97H',
            input: { mode: 'compassRuler', maxCm, openCm }
          }
        : {
            tool: 'drawCompassE98H',
            input: { mode: 'compassRuler', r: openCm, maxCm }
          };

      return {
        question: `그림과 같이 컴퍼스를 벌려서 원을 그렸습니다. 그린 원의 지름은 몇 $\\text{cm}$인지 쓰세요.`,
        figure,
        answer: d,
        solution: `컴퍼스를 벌린 길이가 $${openCm}\\text{ cm}$이므로 그린 원의 반지름은 $${openCm}\\text{ cm}$이고, 지름은 $${openCm} \\times 2 = ${d}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 18 (번호 30, 31, 4단계): 모눈종이 위의 원의 일부분으로 그린 모양 설명하기
  T.push({
    id: 'w32318',
    name: '원의 일부분으로 그린 모양을 그린 방법 설명하기',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        // 번호 30 꼴: 정사각형의 네 꼭짓점을 중심으로 반지름이 한 변의 길이인 사분원 4개
        const s = R.pick([3, 4, 5, 6, 7, 8]);
        const cols = s + 2;
        const rows = s + 2;
        const x0 = 1, y0 = 1, x1 = 1 + s, y1 = 1 + s;
        const figure = {
          tool: 'drawGridCircleE97H',
          input: {
            mode: 'singleGrid',
            cols,
            rows,
            square: { x0, y0, x1, y1 },
            arcs: [
              { cx: x0, cy: y0, r: s, a0: 0, a1: 90 },
              { cx: x1, cy: y0, r: s, a0: 90, a1: 180 },
              { cx: x1, cy: y1, r: s, a0: 180, a1: 270 },
              { cx: x0, cy: y1, r: s, a0: 270, a1: 360 }
            ],
            arrowEmpty: true
          }
        };
        const askVariant = R.int(1, 2);
        if (askVariant === 1) {
          const correct = '㉠ 중심, ㉡ 4';
          const wrongs = [
            '㉠ 중심, ㉡ 2',
            '㉠ 반지름, ㉡ 4',
            '㉠ 지름, ㉡ 4',
            '㉠ 반지름, ㉡ 2',
            '㉠ 중심, ㉡ 8'
          ];
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `주어진 모양을 그린 방법을 설명한 글입니다. ㉠, ㉡에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.\n[설명] 한 변이 모눈 $${s}$칸인 정사각형의 네 꼭짓점을 원의 ㉠으로 하는 원의 일부분을 ㉡개 그립니다.`,
            figure,
            choices,
            answer,
            solution: `정사각형의 네 꼭짓점을 각각 원의 중심(㉠)으로 하여 원의 일부분을 $4$개(㉡) 그린 모양이다.`
          };
        } else {
          const correct = `㉠ 중심, ㉡ ${s}`;
          const wrongs = [
            `㉠ 중심, ㉡ ${s - 1}`,
            `㉠ 중심, ㉡ ${s * 2}`,
            `㉠ 반지름, ㉡ ${s}`,
            `㉠ 지름, ㉡ ${s}`,
            `㉠ 반지름, ㉡ ${s * 2}`
          ];
          const { choices, answer } = H.choices(R, correct, wrongs);
          return {
            question: `주어진 모양을 그린 방법을 설명한 글입니다. ㉠, ㉡에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.\n[설명] 한 변이 모눈 $${s}$칸인 정사각형의 네 꼭짓점을 원의 ㉠으로 하고 반지름이 모눈 ㉡칸인 원의 일부분을 $4$개 그립니다.`,
            figure,
            choices,
            answer,
            solution: `정사각형의 네 꼭짓점을 원의 중심(㉠)으로 하고 반지름이 모눈 $${s}$칸(㉡)인 원의 일부분을 $4$개 그린 모양이다.`
          };
        }
      } else {
        // 번호 31 꼴: 정사각형의 네 꼭짓점을 중심으로 반지름이 r1칸, r2칸인 사분원을 각각 그림
        const pair = R.pick([
          [1, 2, 4],
          [2, 3, 6],
          [1, 3, 6],
          [2, 4, 8],
          [1, 2, 5], [2, 3, 5], [1, 3, 5], [2, 3, 4], [1, 4, 6], [3, 4, 6], [2, 5, 7], [3, 5, 8]
        ]);
        const [r1, r2, s] = pair;
        const cols = s + 2;
        const rows = s + 2;
        const x0 = 1, y0 = 1, x1 = 1 + s, y1 = 1 + s;
        const arcs = [];
        for (const r of [r1, r2]) {
          arcs.push({ cx: x0, cy: y0, r, a0: 0, a1: 90 });
          arcs.push({ cx: x1, cy: y0, r, a0: 90, a1: 180 });
          arcs.push({ cx: x1, cy: y1, r, a0: 180, a1: 270 });
          arcs.push({ cx: x0, cy: y1, r, a0: 270, a1: 360 });
        }
        const figure = {
          tool: 'drawGridCircleE97H',
          input: {
            mode: 'singleGrid',
            cols,
            rows,
            square: { x0, y0, x1, y1 },
            arcs,
            arrowEmpty: true
          }
        };
        const correct = `㉠ 중심, ㉡ ${r2}`;
        const wrongs = [
          `㉠ 중심, ㉡ ${r2 + 1}`,
          `㉠ 중심, ㉡ ${r2 * 2}`,
          `㉠ 반지름, ㉡ ${r2}`,
          `㉠ 지름, ㉡ ${r2}`,
          `㉠ 반지름, ㉡ ${r2 + 1}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `주어진 모양을 그린 방법을 설명한 글입니다. ㉠, ㉡에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.\n[설명] 정사각형의 네 꼭짓점을 각각 원의 ㉠으로 하고 반지름이 $${r1}$칸, ㉡칸인 원의 일부분을 그립니다.`,
          figure,
          choices,
          answer,
          solution: `정사각형의 네 꼭짓점을 각각 원의 중심(㉠)으로 하고 반지름이 $${r1}$칸, $${r2}$칸(㉡)인 원의 일부분을 그린 모양이다.`
        };
      }
    }
  });

  // 묶음 19 (번호 32, 2단계): 여러 개의 원으로 그린 모양에서 원의 중심 개수 구하기
  T.push({
    id: 'w32319',
    name: '여러 원으로 그린 모양에서 원의 중심 개수 구하기',
    pages: [32],
    level: 2,
    gen(R) {
      const subItem = R.pick([
        { sub: 'venn3', count: 3, desc: '원 $3$개가 서로 겹쳐져 있으므로 원의 중심은 $3$개이다.' },
        { sub: 'triTouch', count: 3, desc: '원 $3$개가 서로 맞닿아 있으므로 원의 중심은 $3$개이다.' },
        { sub: 'quadTouch', count: 4, desc: '원 $4$개가 서로 맞닿아 있으므로 원의 중심은 $4$개이다.' },
        { sub: 'twoIntersect', count: 2, desc: '원 $2$개가 서로 겹쳐져 있으므로 원의 중심은 $2$개이다.' },
        { sub: 'fourCenters', count: 4, desc: '원 $4$개로 이루어진 모양이므로 원의 중심은 $4$개이다.' },
        { sub: 'chainRings', count: 5, desc: '고리 모양의 원이 $5$개이므로 원의 중심은 $5$개이다.' }
      ]);

      const figure = {
        tool: 'drawCircleGeoE97H',
        input: {
          mode: 'multiCircles',
          sub: subItem.sub
        }
      };

      return {
        question: `다음 그림과 같은 모양을 그릴 때 원의 중심은 모두 몇 개인지 쓰세요.`,
        figure,
        answer: subItem.count,
        solution: subItem.desc
      };
    }
  });

  // 묶음 20 (번호 33, 3단계): 무늬에서 원의 중심은 모두 몇 개인지 구하기
  T.push({
    id: 'w32320',
    name: '원과 반원으로 그린 무늬에서 원의 중심 개수 구하기',
    pages: [33],
    level: 3,
    gen(R) {
      const item = R.pick([
        {
          tool: 'drawCircleGeoE98H',
          input: { mode: 'motif', type: 'squareCircleArcs' },
          ans: 3,
          sol: '정사각형 안의 큰 원 $1$개와 양쪽 반원 $2$개의 중심을 합하면 원의 중심은 모두 $1 + 2 = 3$(개)이다.'
        },
        {
          tool: 'drawCircleGeoE98H',
          input: { mode: 'motif', type: ' circle4petals'.trim() },
          ans: 5,
          sol: '큰 원 $1$개와 반원 $4$개의 중심이 각각 다르므로 원의 중심은 모두 $1 + 4 = 5$(개)이다.'
        },
        {
          tool: 'drawCircleGeoE98H',
          input: { mode: 'motif', type: 'flowerInCircle' },
          ans: 5,
          sol: '바깥 원 $1$개와 꽃잎을 만든 원의 일부분 $4$개의 중심을 합하면 원의 중심은 모두 $5$개이다.'
        },
        {
          tool: 'drawCircleGeoE97H',
          input: { mode: 'shapeCircle', sub: 'semiSquare' },
          ans: 2,
          sol: '정사각형의 마주 보는 두 변을 지름으로 하는 반원 $2$개이므로 원의 중심은 모두 $2$개이다.'
        },
        {
          tool: 'drawCircleGeoE97H',
          input: { mode: 'shapeCircle', sub: 'twoInRect' },
          ans: 2,
          sol: '직사각형 안에 원 $2$개가 들어 있으므로 원의 중심은 모두 $2$개이다.'
        },
        {
          tool: 'drawCircleGeoE97H',
          input: { mode: 'shapeCircle', sub: 'fourInSquare' },
          ans: 4,
          sol: '정사각형 안에 원 $4$개가 들어 있으므로 원의 중심은 모두 $4$개이다.'
        }
      ]);

      return {
        question: `다음 무늬에서 원의 중심은 모두 몇 개인지 쓰세요.`,
        figure: { tool: item.tool, input: item.input },
        answer: item.ans,
        solution: item.sol
      };
    }
  });

  return {
    unit: 'w323',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w323',e)}}
