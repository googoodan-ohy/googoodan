// ---- w425
if(!CALLS['w425']){CALLS['w425']=1;try{
/**
 * drawShapeRulerw425(input) : 눈금이 있는 모양자에 도형 구멍 5개가 뚫린 그림과 아래의 답·이유 글 상자를 그린다.
 * input: {
 *   items: [{ type: 'arch'|'tri'|'rect'|'trap'|'semi'|'pent'|'circle'|'oval', label: '가' } ...],
 *   lines: ['[답] ㉠, ㉡', '[이유] ...']
 * }
 * 예시: { items:[{type:'arch',label:'가'},{type:'tri',label:'나'},{type:'rect',label:'다'},{type:'semi',label:'라'},{type:'trap',label:'마'}], lines:['[답] ㉠, ㉡'] }
 */
function drawShapeRulerw425(input) {
  const items = input.items || [];
  const lines = input.lines || [];
  const W = 330;
  const rulerY = 12, rulerH = 68, rulerX = 25, rulerW = 280;
  const boxY = rulerY + rulerH + 14;
  const lineH = 26;
  const boxH = lines.length ? lines.length * lineH + 16 : 0;
  const H = boxY + boxH + 10;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 자 본체
  svg += '<rect x="' + rulerX + '" y="' + rulerY + '" width="' + rulerW + '" height="' + rulerH + '" rx="4" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>';
  // 눈금
  const ticks = 28;
  for (let i = 1; i < ticks; i++) {
    const tx = rulerX + (rulerW * i) / ticks;
    const th = i % 5 === 0 ? 11 : 6;
    svg += '<line x1="' + tx.toFixed(1) + '" y1="' + rulerY + '" x2="' + tx.toFixed(1) + '" y2="' + (rulerY + th) + '" stroke="#176E5C" stroke-width="1.3"/>';
  }

  // 도형 구멍들
  const n = items.length || 5;
  const step = rulerW / n;
  const cy = rulerY + 34;
  for (let i = 0; i < n; i++) {
    const it = items[i];
    const cx = rulerX + step * (i + 0.5);
    const t = it.type;
    if (t === 'arch') {
      const x1 = cx - 14, x2 = cx + 14, yB = cy + 12, yM = cy - 2;
      svg += '<path d="M ' + x1 + ' ' + yB + ' L ' + x1 + ' ' + yM + ' A 14 14 0 0 1 ' + x2 + ' ' + yM + ' L ' + x2 + ' ' + yB + ' Z" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (t === 'semi') {
      const x1 = cx - 16, x2 = cx + 16, yB = cy + 11;
      svg += '<path d="M ' + x1 + ' ' + yB + ' A 16 16 0 0 1 ' + x2 + ' ' + yB + ' Z" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (t === 'circle') {
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (t === 'oval') {
      svg += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="16" ry="11" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (t === 'Sector' || t === 'sector') {
      const x1 = cx - 15, x2 = cx + 15, yT = cy - 8, yB = cy + 12;
      svg += '<path d="M ' + cx + ' ' + yB + ' L ' + x1 + ' ' + yT + ' A 18 18 0 0 1 ' + x2 + ' ' + yT + ' Z" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (t === 'tri') {
      const pts = (cx) + ',' + (cy - 13) + ' ' + (cx - 15) + ',' + (cy + 12) + ' ' + (cx + 15) + ',' + (cy + 12);
      svg += '<polygon points="' + pts + '" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (t === 'rect') {
      svg += '<rect x="' + (cx - 15) + '" y="' + (cy - 10) + '" width="30" height="22" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (t === 'trap') {
      const pts = (cx - 9) + ',' + (cy - 10) + ' ' + (cx + 9) + ',' + (cy - 10) + ' ' + (cx + 17) + ',' + (cy + 12) + ' ' + (cx - 17) + ',' + (cy + 12);
      svg += '<polygon points="' + pts + '" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (t === 'pent') {
      const pts = (cx) + ',' + (cy - 13) + ' ' + (cx + 15) + ',' + (cy - 2) + ' ' + (cx + 10) + ',' + (cy + 12) + ' ' + (cx - 10) + ',' + (cy + 12) + ' ' + (cx - 15) + ',' + (cy - 2);
      svg += '<polygon points="' + pts + '" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>';
    } else if (t === 'hex') {
      const pts = (cx - 9) + ',' + (cy - 12) + ' ' + (cx + 9) + ',' + (cy - 12) + ' ' + (cx + 16) + ',' + (cy) + ' ' + (cx + 9) + ',' + (cy + 12) + ' ' + (cx - 9) + ',' + (cy + 12) + ' ' + (cx - 16) + ',' + (cy);
      svg += '<polygon points="' + pts + '" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8"/>';
    }
    svg += '<text x="' + cx + '" y="' + (rulerY + rulerH - 5) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + esc(it.label || '') + '</text>';
  }

  if (lines.length) {
    svg += '<rect x="10" y="' + boxY + '" width="' + (W - 20) + '" height="' + boxH + '" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    for (let i = 0; i < lines.length; i++) {
      const ly = boxY + 23 + i * lineH;
      svg += '<text x="22" y="' + ly + '" font-size="15" font-family="sans-serif" fill="#1B3A5B">' + esc(lines[i]) + '</text>';
    }
  }

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawShapeRulerw425: drawShapeRulerw425
};

REGISTER((function (H) {
  const T = [];

  function regPolyPts(cx, cy, r, n, rotDeg) {
    const pts = [];
    const rot = (rotDeg || -90) * Math.PI / 180;
    for (let i = 0; i < n; i++) {
      const a = rot + (2 * Math.PI * i) / n;
      pts.push([Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))]);
    }
    return pts;
  }

  function irregPolyPts(cx, cy, rList, n, rotDeg) {
    const pts = [];
    const rot = (rotDeg || -90) * Math.PI / 180;
    for (let i = 0; i < n; i++) {
      const a = rot + (2 * Math.PI * i) / n;
      const r = rList[i % rList.length];
      pts.push([Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))]);
    }
    return pts;
  }

  const POLY_NAMES = {
    3: '삼각형', 4: '사각형', 5: '오각형', 6: '육각형',
    7: '칠각형', 8: '팔각형', 9: '구각형', 10: '십각형'
  };
  const REG_POLY_NAMES = {
    3: '정삼각형', 4: '정사각형', 5: '정오각형', 6: '정육각형',
    7: '정칠각형', 8: '정팔각형', 9: '정구각형', 10: '정십각형'
  };
  const INT_ANGLES = {
    3: 60, 4: 90, 5: 108, 6: 120, 8: 135, 9: 140, 10: 144
  };

  // 묶음 1 (문항 1, 2) - 4단계
  T.push({
    id: 'w42501',
    name: '소수 두 자리 수의 뺄셈 문장제 (누가 얼마나 더)',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const names = R.sample(['서진', '미연', '준영', '성진', '지훈', '하은', '민준', '서연'], 2);
      const n1 = names[0], n2 = names[1];
      const mode = R.int(0, 2);
      let qText, winName, loseName, v1, v2, diffStr, unit;

      if (mode === 0) {
        // 100m 달리기 (기록이 작을수록 빠름)
        unit = '초';
        const base = R.int(14, 18);
        const d1 = R.int(51, 89); // 큰 쪽 (느림, 받아내림 유도)
        const d2 = R.int(12, 49);
        const big = base + d1 / 100;
        const small = base - 1 + (d1 + 100 - R.int(105, 185)) / 100;
        const sVal = Math.round((big - R.int(105, 189) / 100) * 100);
        const bVal = base * 100 + (sVal % 100 === 0 ? 48 : (sVal % 100));
        // 확실한 받아내림 두 자리 소수 생성
        const aInt = R.int(15, 18);
        const bInt = aInt - 1;
        const aDec = R.int(51, 89);
        const bDec = R.int(21, aDec - 12);
        // 빠른 쪽 vs 느린 쪽
        const fastVal = (bInt * 100 + aDec) / 100; // 예: 16.68
        const slowVal = (aInt * 100 + bDec) / 100; // 예: 17.47 -> 차: 0.79 또는 1.xx
        const swap = R.int(0, 1) === 1;
        v1 = (swap ? fastVal : slowVal).toFixed(2);
        v2 = (swap ? slowVal : fastVal).toFixed(2);
        winName = swap ? n1 : n2;
        loseName = swap ? n2 : n1;
        diffStr = ((Math.round(slowVal * 100) - Math.round(fastVal * 100)) / 100).toFixed(2);
        qText = '$100\\text{ m}$를 ' + n1 + '이는 $' + v1 + '$초에 달렸고, ' + n2 + '이는 $' + v2 + '$초에 달렸습니다. $100\\text{ m}$를 누가 몇 초 더 빨리 달렸는지 구해 보세요.';
      } else if (mode === 1) {
        // 키 비교 (클수록 큼)
        unit = 'm';
        const aDec = R.int(41, 78);
        const diffCents = R.int(6, 29);
        const bDec = aDec - diffCents;
        const bigVal = (100 + aDec) / 100;
        const smallVal = (100 + bDec) / 100;
        const swap = R.int(0, 1) === 1;
        v1 = (swap ? bigVal : smallVal).toFixed(2);
        v2 = (swap ? smallVal : bigVal).toFixed(2);
        winName = swap ? n1 : n2;
        loseName = swap ? n2 : n1;
        diffStr = (diffCents / 100).toFixed(2);
        qText = n1 + '이의 키는 $' + v1 + '\\text{ m}$이고, ' + n2 + '이의 키는 $' + v2 + '\\text{ m}$입니다. 누가 몇 $\\text{m}$ 더 큰지 구해 보세요.';
      } else {
        // 멀리뛰기 기록 (클수록 멀리)
        unit = 'm';
        const aDec = R.int(41, 88);
        const diffCents = R.int(12, 39);
        const bDec = aDec - diffCents;
        const bigVal = (200 + aDec) / 100;
        const smallVal = (200 + bDec) / 100;
        const swap = R.int(0, 1) === 1;
        v1 = (swap ? bigVal : smallVal).toFixed(2);
        v2 = (swap ? smallVal : bigVal).toFixed(2);
        winName = swap ? n1 : n2;
        loseName = swap ? n2 : n1;
        diffStr = (diffCents / 100).toFixed(2);
        qText = '제자리멀리뛰기에서 ' + n1 + '이는 $' + v1 + '\\text{ m}$를 뛰었고, ' + n2 + '이는 $' + v2 + '\\text{ m}$를 뛰었습니다. 누가 몇 $\\text{m}$ 더 멀리 뛰었는지 구해 보세요.';
      }

      const tailLine = mode === 0
        ? '[㉠]이가 [㉡]초 더 빨리 달렸습니다.'
        : mode === 1
        ? '[㉠]이가 [㉡] m 더 큽니다.'
        : '[㉠]이가 [㉡] m 더 멀리 뛰었습니다.';

      const dNum = Math.round(parseFloat(diffStr) * 100);
      const wDiff1 = ((dNum + 10) / 100).toFixed(2);
      const wDiff2 = (Math.max(1, dNum - 10) / 100).toFixed(2);
      const wDiff3 = ((dNum + 2) / 100).toFixed(2);

      const correct = '㉠ ' + winName + ', ㉡ $' + diffStr + '$';
      const wrongs = [
        '㉠ ' + loseName + ', ㉡ $' + diffStr + '$',
        '㉠ ' + winName + ', ㉡ $' + wDiff1 + '$',
        '㉠ ' + loseName + ', ㉡ $' + wDiff1 + '$',
        '㉠ ' + winName + ', ㉡ $' + wDiff2 + '$',
        '㉠ ' + winName + ', ㉡ $' + wDiff3 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      const bigS = parseFloat(v1) > parseFloat(v2) ? v1 : v2;
      const smallS = parseFloat(v1) > parseFloat(v2) ? v2 : v1;

      return {
        question: qText + '\n㉠, ㉡에 알맞은 말과 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            lines: [tailLine]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + bigS + '-' + smallS + '=' + diffStr + '$이므로 ' + winName + '이가 $' + diffStr + '$' + (unit === '초' ? '초 더 빨리 달렸다.' : ' $\\text{m}$ 더 ' + (mode === 1 ? '크다.' : '멀리 뛰었다.'))
      };
    }
  });

  // 묶음 2 (문항 3, 4) - 3단계
  T.push({
    id: 'w42502',
    name: '0.01의 개수로 나타낸 두 소수의 차',
    pages: [3, 4],
    level: 3,
    gen(R) {
      let c1, c2;
      do {
        c1 = R.int(12, 95);
        c2 = R.int(12, 95);
      } while (Math.abs(c1 - c2) < 8 || (c1 % 10 === 0) || (c2 % 10 === 0) || (Math.abs(c1 - c2) % 10 === 0));

      const s1 = (c1 / 100).toFixed(2);
      const s2 = (c2 / 100).toFixed(2);
      const big = Math.max(c1, c2);
      const small = Math.min(c1, c2);
      const ans = Number(((big - small) / 100).toFixed(2));

      return {
        question: '㉠과 ㉡의 차를 구하세요.',
        figure: {
          tool: 'drawQuadBoxE138H',
          input: {
            lines: [
              '㉠ 0.01이 ' + c1 + '개인 수',
              '㉡ 0.01이 ' + c2 + '개인 수'
            ]
          }
        },
        answer: ans,
        solution: '㉠은 $' + s1 + '$이고, ㉡은 $' + s2 + '$이다. 따라서 두 수의 차는 $' + (big / 100).toFixed(2) + '-' + (small / 100).toFixed(2) + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 3 (문항 5, 6) - 3단계
  T.push({
    id: 'w42503',
    name: '소수점 자리를 잘못 맞춘 세로셈 고치기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      // a: X.YZ (소수 두 자리), b: W.V (소수 한 자리)
      // 잘못된 계산: X.YZ - 0.WV 처럼 끝자리를 맞춰 뺀 값
      let aInt, a1, a2, bInt, b1, aVal, bVal, wrongCents, rightCents;
      do {
        aInt = R.int(4, 9);
        a1 = R.int(1, 5);
        a2 = R.int(2, 8);
        bInt = R.int(1, aInt - 2);
        b1 = R.int(a1 + 1, 9); // 받아내림 발생하도록
        aVal = aInt * 100 + a1 * 10 + a2;
        bVal = bInt * 10 + b1; // 잘못 맞춘 값(0.01 단위)
        wrongCents = aVal - bVal;
        rightCents = aVal - bVal * 10;
      } while (rightCents <= 100 || rightCents % 10 === 0 || wrongCents <= 0);

      const aStr = (aVal / 100).toFixed(2);
      const bStr = (bVal / 10).toFixed(1);
      const wrongStr = (wrongCents / 100).toFixed(2);
      const ans = Number((rightCents / 100).toFixed(2));

      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산한 값을 쓰세요.',
        figure: {
          tool: 'drawDecWrongFixE146H',
          input: {
            op: '-',
            a: aStr,
            b: bStr,
            wrong: wrongStr
          }
        },
        answer: ans,
        solution: '소수점의 자리를 맞추어 계산해야 하므로 $' + aStr + '-' + bStr + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 4 (문항 7, 8) - 2단계
  T.push({
    id: 'w42504',
    name: '도형 중에서 다각형 찾기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const polyPool = [
        { type: 'poly', pts: [[25, 22], [75, 16], [82, 52], [48, 62], [18, 50]] },
        { type: 'poly', pts: [[20, 18], [80, 18], [50, 62]] },
        { type: 'poly', pts: [[50, 12], [82, 34], [70, 62], [30, 62], [18, 34]] },
        { type: 'poly', pts: [[28, 16], [48, 16], [48, 38], [74, 38], [74, 60], [20, 60], [20, 38], [28, 38]] },
        { type: 'poly', pts: [[22, 16], [78, 16], [68, 60], [16, 60]] }
      ];
      const nonPolyPool = [
        { type: 'sector' },
        { type: 'oval' },
        { type: 'wavy' },
        { type: 'open' },
        { type: 'stadium' }
      ];

      const pickedPolys = R.sample(polyPool, 2);
      const pickedNons = R.sample(nonPolyPool, 3);

      const slots = R.shuffle([
        { isPoly: true, item: pickedPolys[0] },
        { isPoly: true, item: pickedPolys[1] },
        { isPoly: false, item: pickedNons[0] },
        { isPoly: false, item: pickedNons[1] },
        { isPoly: false, item: pickedNons[2] }
      ]);

      const circNums = ['①', '②', '③', '④', '⑤'];
      const polyIdx = [];
      for (let i = 0; i < 5; i++) {
        if (slots[i].isPoly) polyIdx.push(i);
      }
      const correct = circNums[polyIdx[0]] + ', ' + circNums[polyIdx[1]];

      const allPairs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = circNums[i] + ', ' + circNums[j];
          if (s !== correct) allPairs.push(s);
        }
      }
      const wrongs = R.sample(allPairs, 5);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 도형 중 다각형인 것을 모두 고르세요.',
        figure: {
          tool: 'drawPolyChoicesE147H',
          input: {
            mode: 'shapes',
            items: slots.map(x => x.item)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '다각형은 선분으로만 둘러싸인 도형이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 5 (문항 9) - 2단계
  T.push({
    id: 'w42505',
    name: '도형 판에 만든 다각형의 이름',
    pages: [9],
    level: 2,
    gen(R) {
      const shapes = [
        { sides: 3, pts: [[1, 1], [3, 1], [2, 3]] },
        { sides: 4, pts: [[1, 1], [3, 1], [3, 3], [1, 3]] },
        { sides: 4, pts: [[1, 1], [3, 1], [4, 3], [0, 3]] },
        { sides: 5, pts: [[1, 1], [3, 1], [4, 2], [3, 3], [1, 3]] },
        { sides: 5, pts: [[2, 0], [4, 1], [3, 3], [1, 3], [0, 1]] },
        { sides: 6, pts: [[1, 1], [2, 1], [3, 2], [3, 3], [2, 3], [1, 2]] },
        { sides: 6, pts: [[1, 0], [3, 0], [4, 2], [3, 4], [1, 4], [0, 2]] },
        { sides: 7, pts: [[1, 0], [3, 0], [4, 1], [4, 3], [3, 4], [1, 4], [0, 2]] },
        { sides: 8, pts: [[1, 0], [3, 0], [4, 1], [4, 3], [3, 4], [1, 4], [0, 3], [0, 1]] }
      ];
      const picked = R.pick(shapes);
      const correct = POLY_NAMES[picked.sides];
      const allNames = ['삼각형', '사각형', '오각형', '육각형', '칠각형', '팔각형', '구각형'];
      const wrongs = allNames.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '도형 판에 만든 다각형의 이름을 고르세요.',
        figure: {
          tool: 'drawPolySceneE147H',
          input: {
            mode: 'geoboard',
            pts: picked.pts
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '변이 $' + picked.sides + '$개인 다각형이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 6 (문항 10) - 3단계
  T.push({
    id: 'w42506',
    name: '두 도형 판에 공통으로 만든 다각형의 이름',
    pages: [10],
    level: 3,
    gen(R) {
      const pairsBySide = [
        {
          sides: 4,
          p1: [[1, 1], [3, 1], [4, 3], [1, 3]],
          p2: [[2, 0], [4, 2], [2, 4], [0, 2]]
        },
        {
          sides: 5,
          p1: [[1, 0], [3, 0], [4, 2], [2, 4], [0, 2]],
          p2: [[0, 1], [2, 0], [4, 1], [3, 3], [1, 3]]
        },
        {
          sides: 6,
          p1: [[1, 0], [3, 0], [4, 2], [3, 4], [1, 4], [0, 2]],
          p2: [[2, 1], [4, 2], [4, 3], [2, 4], [0, 3], [0, 2]]
        },
        {
          sides: 7,
          p1: [[1, 0], [3, 0], [4, 1], [4, 3], [3, 4], [1, 4], [0, 2]],
          p2: [[2, 0], [4, 1], [4, 3], [3, 4], [1, 4], [0, 3], [0, 1]]
        },
        {
          sides: 8,
          p1: [[1, 0], [3, 0], [4, 1], [4, 3], [3, 4], [1, 4], [0, 3], [0, 1]],
          p2: [[1, 1], [2, 0], [3, 1], [4, 2], [3, 3], [2, 4], [1, 3], [0, 2]]
        }
      ];
      const picked = R.pick(pairsBySide);
      const swap = R.int(0, 1) === 1;
      const items = [
        { label: '가', pts: swap ? picked.p2 : picked.p1 },
        { label: '나', pts: swap ? picked.p1 : picked.p2 }
      ];
      const correct = POLY_NAMES[picked.sides];
      const wrongs = ['삼각형', '사각형', '오각형', '육각형', '칠각형', '팔각형'].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '도형 판에 공통으로 어떤 다각형을 만들었는지 고르세요.',
        figure: {
          tool: 'drawPolyGridE148H',
          input: {
            mode: 'pegboards',
            items: items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '두 도형 모두 변이 $' + picked.sides + '$개인 다각형이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 7 (문항 11) - 3단계 & 묶음 12 (문항 22) - 2단계
  function makeNonPolyReasonGen(id, pages, level) {
    return {
      id: id,
      name: '다각형이 아닌 도형과 그 이유',
      pages: pages,
      level: level,
      gen(R) {
        // drawPolyGroupTableE147H 의 groupExplain 모드는 도형 3개(가, 나, 다)와 아래 설명 줄을 그린다
        // 나 도형이 곡선을 포함한 도형이다
        const lines = [
          '[답] ㉠',
          '[이유] 다각형은 ㉡으로만 둘러싸인 도형인데',
          '나는 ㉢도 있기 때문에 다각형이 아닙니다.'
        ];
        const correct = '㉠ 나, ㉡ 선분, ㉢ 곡선';
        const wrongs = [
          '㉠ 나, ㉡ 곡선, ㉢ 선분',
          '㉠ 가, ㉡ 선분, ㉢ 곡선',
          '㉠ 다, ㉡ 선분, ㉢ 곡선',
          '㉠ 가, ㉡ 곡선, ㉢ 선분',
          '㉠ 다, ㉡ 직선, ㉢ 선분'
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: '다각형이 아닌 도형을 찾고 그 이유를 쓰려고 합니다. ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawPolyGroupTableE147H',
            input: {
              mode: 'groupExplain',
              lines: lines
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '다각형은 선분으로만 둘러싸인 도형인데 나는 곡선도 있기 때문에 다각형이 아니다.'
        };
      }
    };
  }

  T.push(makeNonPolyReasonGen('w42507', [11], 3));

  // 묶음 8 (문항 12, 13) - 3단계
  T.push({
    id: 'w42508',
    name: '정다각형을 모두 찾고 이름 말하기',
    pages: [12, 13],
    level: 3,
    gen(R) {
      const regSidesPair = R.pick([[3, 5], [4, 6], [3, 6], [4, 5], [5, 6], [4, 8]]);
      const s1 = regSidesPair[0], s2 = regSidesPair[1];
      const irregSidesPair = R.sample([3, 4, 5, 6, 7], 2);

      // 4개 슬롯 중 2개는 정다각형, 2개는 일반 다각형
      const regIdxPair = R.pick([[0, 2], [1, 2], [0, 3], [1, 3]]);
      const labels = ['가', '나', '다', '라'];
      const items = [];
      let regCount = 0, irregCount = 0;

      for (let i = 0; i < 4; i++) {
        const isReg = (i === regIdxPair[0] || i === regIdxPair[1]);
        if (isReg) {
          const s = regCount === 0 ? s1 : s2;
          regCount++;
          const rot = s === 4 ? -45 : -90;
          items.push({ label: labels[i], pts: regPolyPts(50, 36, 24, s, rot) });
        } else {
          const s = irregSidesPair[irregCount++];
          items.push({ label: labels[i], pts: irregPolyPts(50, 36, [26, 15, 25, 16, 24, 14, 22], s, -80) });
        }
      }

      const l1 = labels[regIdxPair[0]];
      const l2 = labels[regIdxPair[1]];
      const name1 = REG_POLY_NAMES[s1];
      const name2 = REG_POLY_NAMES[s2];

      const askFirst = R.int(0, 1) === 0;
      let qText, correct, wrongs, sol;

      if (askFirst) {
        qText = '도형을 보고 정다각형을 모두 찾으려고 합니다. ㉠, ㉡에 알맞은 기호를 가, 나, 다, 라의 순서대로 짝 지은 것을 고르세요.\n정다각형은 ㉠, ㉡입니다.';
        correct = '㉠ ' + l1 + ', ㉡ ' + l2;
        const otherPairs = [];
        for (let i = 0; i < 4; i++) {
          for (let j = i + 1; j < 4; j++) {
            const p = '㉠ ' + labels[i] + ', ㉡ ' + labels[j];
            if (p !== correct) otherPairs.push(p);
          }
        }
        wrongs = R.sample(otherPairs, 5);
        sol = '변의 길이와 각의 크기가 모두 같은 다각형은 ' + l1 + ', ' + l2 + '이다.';
      } else {
        qText = '도형 ' + l1 + '와 ' + l2 + '는 정다각형입니다. ' + l1 + '는 변이 $' + s1 + '$개이므로 ㉠이라 하고, ' + l2 + '는 변이 $' + s2 + '$개이므로 ㉡이라고 합니다. ㉠, ㉡에 알맞은 이름을 차례로 짝 지은 것을 고르세요.';
        correct = '㉠ ' + name1 + ', ㉡ ' + name2;
        wrongs = [
          '㉠ ' + POLY_NAMES[s1] + ', ㉡ ' + POLY_NAMES[s2],
          '㉠ ' + name2 + ', ㉡ ' + name1,
          '㉠ ' + REG_POLY_NAMES[s1 === 3 ? 4 : 3] + ', ㉡ ' + name2,
          '㉠ ' + name1 + ', ㉡ ' + REG_POLY_NAMES[s2 === 6 ? 5 : 6],
          '㉠ ' + POLY_NAMES[s1] + ', ㉡ ' + name2
        ];
        sol = '변이 $' + s1 + '$개인 정다각형은 ' + name1 + '이고, 변이 $' + s2 + '$개인 정다각형은 ' + name2 + '이다.';
      }

      const ch = H.choices(R, correct, wrongs);

      return {
        question: qText,
        figure: {
          tool: 'drawPolyGridE148H',
          input: {
            mode: 'shapeChoices',
            boxed: true,
            cols: 4,
            items: items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 9 (문항 14, 15, 16, 17) - 3단계
  T.push({
    id: 'w42509',
    name: '정다각형의 한 변의 길이와 한 각의 크기',
    pages: [14, 15, 16, 17],
    level: 3,
    gen(R) {
      const sides = R.pick([5, 6, 8, 9, 10]);
      const regName = REG_POLY_NAMES[sides];
      const ang = INT_ANGLES[sides];
      const len = R.int(3, 15);
      const subMode = 1;

      const correct = '㉠ $' + len + '$, ㉡ $' + ang + '$';
      const wrongs = [
        '㉠ $' + ang + '$, ㉡ $' + len + '$',
        '㉠ $' + (len + 2) + '$, ㉡ $' + ang + '$',
        '㉠ $' + len + '$, ㉡ $' + (ang + 10) + '$',
        '㉠ $' + len + '$, ㉡ $' + (ang - 10) + '$',
        '㉠ $' + (len * sides) + '$, ㉡ $' + ang + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      let qText, figInput;
      if (subMode === 0) {
        qText = '다음 도형은 ' + regName + '입니다. 변 ㄴㄷ의 길이는 몇 $\\text{cm}$이고 각 ㄴㄷㄹ의 크기는 몇 도인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n변 ㄴㄷ의 길이: ㉠ $\\text{cm}$, 각 ㄴㄷㄹ의 크기: $㉡^\\circ$';
        const vLabels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ'].slice(0, sides);
        figInput = {
          mode: 'polygon',
          sides: sides,
          vertexLabels: vLabels,
          sideLabels: [{ i: sides - 1, label: len + ' cm' }],
          angleLabels: [{ i: 0, label: ang + '°' }]
        };
      } else {
        qText = regName + '을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        figInput = {
          mode: 'polygon',
          sides: sides,
          sideLabels: [{ i: 1, label: len + ' cm' }, { i: sides - 1, label: '㉠ cm' }],
          angleLabels: [{ i: 0, label: ang + '°' }, { i: 2, label: '㉡°' }]
        };
      }

      return {
        question: qText,
        figure: {
          tool: 'drawPolyGeoE148H',
          input: figInput
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '정다각형은 모든 변의 길이가 같고 모든 각의 크기가 같으므로 ㉠은 $' + len + '$, ㉡은 $' + ang + '$이다.'
      };
    }
  });

  // 묶음 10 (문항 18, 19) - 2단계
  T.push({
    id: 'w42510',
    name: '정다각형의 모든 변의 길이의 합',
    pages: [18, 19],
    level: 2,
    gen(R) {
      const sides = R.pick([5, 6, 7, 8, 9, 10]);
      const regName = REG_POLY_NAMES[sides];
      const len = R.int(4, 16);
      const ans = sides * len;

      return {
        question: regName + '의 모든 변의 길이의 합은 몇 $\\text{cm}$인지 구하세요.',
        figure: {
          tool: 'drawPolyGeoE148H',
          input: {
            mode: 'polygon',
            sides: sides,
            sideLabels: [{ i: 1, label: len + ' cm' }]
          }
        },
        answer: ans,
        solution: regName + '은 변이 $' + sides + '$개이고 모든 변의 길이가 같으므로 모든 변의 길이의 합은 $' + len + '\\times' + sides + '=' + ans + '(\\text{cm})$이다.'
      };
    }
  });

  // 묶음 11 (문항 20, 21) - 3단계
  T.push({
    id: 'w42511',
    name: '직사각형이나 마름모가 정다각형이 아닌 이유',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const isRhombus = R.int(0, 1) === 0;
      let pts, lines, correct, wrongs, sol;

      if (isRhombus) {
        pts = [[160, 20], [270, 65], [160, 110], [50, 65]];
        lines = [
          '[이유] 도형은 ㉠입니다. 정다각형은 모든 변의',
          '길이와 모든 ㉡의 크기가 모두 같은 도형입니다.',
          '하지만 이 도형은 네 변의 길이는 ㉢지만',
          '네 각의 크기는 ㉣으므로 정다각형이 아닙니다.'
        ];
        correct = '㉠ 마름모, ㉡ 각, ㉢ 같, ㉣ 같지 않';
        wrongs = [
          '㉠ 직사각형, ㉡ 각, ㉢ 같, ㉣ 같지 않',
          '㉠ 마름모, ㉡ 변, ㉢ 같, ㉣ 같지 않',
          '㉠ 마름모, ㉡ 각, ㉢ 같지 않, ㉣ 같',
          '㉠ 직사각형, ㉡ 변, ㉢ 같지 않, ㉣ 같',
          '㉠ 마름모, ㉡ 각, ㉢ 같, ㉣ 같'
        ];
        sol = '마름모는 네 변의 길이는 모두 같지만 네 각의 크기는 모두 같지 않으므로 정다각형이 아니다.';
      } else {
        pts = [[70, 20], [250, 20], [250, 110], [70, 110]];
        lines = [
          '[이유] 도형은 ㉠입니다. 정다각형은 모든 ㉡의',
          '길이와 모든 각의 크기가 모두 같은 도형입니다.',
          '하지만 이 도형은 네 각의 크기는 ㉢지만',
          '네 변의 길이는 ㉣으므로 정다각형이 아닙니다.'
        ];
        correct = '㉠ 직사각형, ㉡ 변, ㉢ 같, ㉣ 같지 않';
        wrongs = [
          '㉠ 마름모, ㉡ 변, ㉢ 같, ㉣ 같지 않',
          '㉠ 직사각형, ㉡ 각, ㉢ 같, ㉣ 같지 않',
          '㉠ 직사각형, ㉡ 변, ㉢ 같지 않, ㉣ 같',
          '㉠ 마름모, ㉡ 각, ㉢ 같지 않, ㉣ 같',
          '㉠ 직사각형, ㉡ 변, ㉢ 같, ㉣ 같'
        ];
        sol = '직사각형은 네 각의 크기는 모두 같지만 네 변의 길이는 모두 같지 않으므로 정다각형이 아니다.';
      }

      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 도형은 정다각형이 아닙니다. 이유를 설명할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawQuadGeoE138H',
          input: {
            w: 320,
            h: 250,
            polys: [{ pts: pts }],
            botBox: { lines: lines }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 12 (문항 22) - 2단계
  T.push(makeNonPolyReasonGen('w42512', [22], 2));

  // 묶음 13 (문항 23) - 3단계
  T.push({
    id: 'w42513',
    name: '모양자에서 다각형이 아닌 도형과 그 이유',
    pages: [23],
    level: 3,
    gen(R) {
      const curveTypes = R.sample(['arch', 'semi', 'circle', 'oval'], 2);
      const polyTypes = R.sample(['tri', 'rect', 'trap', 'pent', 'hex'], 3);
      const labels = ['가', '나', '다', '라', '마'];

      const curveIdxs = R.pick([[0, 3], [0, 2], [1, 3], [1, 4], [2, 4], [0, 4]]);
      const items = [];
      let ci = 0, pi = 0;
      for (let i = 0; i < 5; i++) {
        if (i === curveIdxs[0] || i === curveIdxs[1]) {
          items.push({ type: curveTypes[ci++], label: labels[i] });
        } else {
          items.push({ type: polyTypes[pi++], label: labels[i] });
        }
      }

      const c1 = labels[curveIdxs[0]];
      const c2 = labels[curveIdxs[1]];

      const lines = [
        '[답] ㉠, ㉡',
        '[이유] 다각형은 ㉢으로만',
        '둘러싸인 도형인데',
        '㉠과 ㉡은 곡선도 있어서',
        '다각형이 아닙니다.'
      ];

      const correct = '㉠ ' + c1 + ', ㉡ ' + c2 + ', ㉢ 선분';
      const otherPairs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const lA = labels[i], lB = labels[j];
          if (!(lA === c1 && lB === c2)) {
            otherPairs.push('㉠ ' + lA + ', ㉡ ' + lB + ', ㉢ 선분');
          }
        }
      }
      const wrongs = [
        '㉠ ' + c1 + ', ㉡ ' + c2 + ', ㉢ 곡선',
        ...R.sample(otherPairs, 4)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '모양자에서 다각형이 아닌 것을 모두 찾고 그 이유를 쓰려고 합니다. ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요. (단, 기호는 가, 나, 다, 라, 마의 순서대로 씁니다.)',
        figure: {
          tool: 'drawShapeRulerw425',
          input: {
            items: items,
            lines: lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '다각형은 선분으로만 둘러싸인 도형인데 ' + c1 + H.josa(c1, '과와') + ' ' + c2 + H.josa(c2, '은는') + ' 곡선도 있기 때문에 다각형이 아니다.'
      };
    }
  });

  // 묶음 14 (문항 24) - 2단계
  T.push({
    id: 'w42514',
    name: '세 도형 중에서 알맞은 다각형 찾기',
    pages: [24],
    level: 2,
    gen(R) {
      const sideTriple = R.pick([[5, 6, 7], [6, 7, 8], [7, 8, 9], [5, 7, 8], [6, 8, 9], [4, 5, 6]]);
      const shuffledSides = R.shuffle(sideTriple);
      const targetIdx = R.int(0, 2);
      const targetSides = shuffledSides[targetIdx];
      const targetName = POLY_NAMES[targetSides];
      const labels = ['가', '나', '다'];

      const items = shuffledSides.map((s, idx) => ({
        label: labels[idx],
        pts: regPolyPts(50, 36, 25, s, -90)
      }));

      const correct = labels[targetIdx];
      const wrongs = ['가', '나', '다', '가, 나', '나, 다'].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: targetName + '을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawPolyGridE148H',
          input: {
            mode: 'shapeChoices',
            boxed: true,
            cols: 3,
            items: items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: targetName + '은 변이 $' + targetSides + '$개인 다각형이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 15 (문항 25) - 3단계
  T.push({
    id: 'w42515',
    name: '네 도형 중에서 두 다각형 각각 찾기',
    pages: [25],
    level: 3,
    gen(R) {
      const sideQuad = R.pick([[5, 6, 7, 8], [4, 5, 6, 7], [6, 7, 8, 9], [5, 6, 8, 9]]);
      const shuffledSides = R.shuffle(sideQuad);
      const pickPair = R.sample([0, 1, 2, 3], 2);
      const idx1 = pickPair[0], idx2 = pickPair[1];
      const s1 = shuffledSides[idx1], s2 = shuffledSides[idx2];
      const name1 = POLY_NAMES[s1], name2 = POLY_NAMES[s2];
      const labels = ['가', '나', '다', '라'];

      const items = shuffledSides.map((s, idx) => ({
        label: labels[idx],
        pts: regPolyPts(50, 36, 24, s, idx % 2 === 0 ? -90 : -70)
      }));

      const l1 = labels[idx1], l2 = labels[idx2];
      const correct = '㉠ ' + l1 + ', ㉡ ' + l2;
      const otherPairs = [];
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          if (i !== j) {
            const str = '㉠ ' + labels[i] + ', ㉡ ' + labels[j];
            if (str !== correct) otherPairs.push(str);
          }
        }
      }
      const wrongs = R.sample(otherPairs, 5);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: name1 + '과 ' + name2 + '을 각각 찾아 ㉠, ㉡에 알맞은 기호를 차례로 짝 지은 것을 고르세요.\n' + name1 + ': ㉠, ' + name2 + ': ㉡',
        figure: {
          tool: 'drawPolyGridE148H',
          input: {
            mode: 'shapeChoices',
            boxed: true,
            cols: 4,
            items: items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '변이 $' + s1 + '$개인 ' + name1 + '은 ' + l1 + '이고, 변이 $' + s2 + '$개인 ' + name2 + '은 ' + l2 + '이다.'
      };
    }
  });

  // 묶음 16 (문항 26, 27) - 2단계
  T.push({
    id: 'w42516',
    name: '세 다각형의 이름을 차례로 찾기',
    pages: [26, 27],
    level: 2,
    gen(R) {
      const triples = [
        [5, 6, 7],
        [5, 7, 9],
        [6, 7, 8],
        [4, 6, 8],
        [5, 6, 8],
        [6, 8, 9]
      ];
      const picked = R.shuffle(R.pick(triples));
      const labels = ['가', '나', '다'];
      const items = picked.map((s, idx) => ({
        label: labels[idx],
        pts: regPolyPts(50, 36, 24, s, -90)
      }));

      const n0 = POLY_NAMES[picked[0]];
      const n1 = POLY_NAMES[picked[1]];
      const n2 = POLY_NAMES[picked[2]];

      const correct = '가: ' + n0 + ', 나: ' + n1 + ', 다: ' + n2;
      const wrongs = [
        '가: ' + n1 + ', 나: ' + n0 + ', 다: ' + n2,
        '가: ' + n0 + ', 나: ' + n2 + ', 다: ' + n1,
        '가: ' + n2 + ', 나: ' + n1 + ', 다: ' + n0,
        '가: ' + n1 + ', 나: ' + n2 + ', 다: ' + n0,
        '가: ' + n2 + ', 나: ' + n0 + ', 다: ' + n1
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '가, 나, 다 다각형의 이름을 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPolyGridE148H',
          input: {
            mode: 'shapeChoices',
            boxed: true,
            cols: 3,
            items: items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '변의 수를 세어 보면 가는 변이 $' + picked[0] + '$개이므로 ' + n0 + ', 나는 변이 $' + picked[1] + '$개이므로 ' + n1 + ', 다는 변이 $' + picked[2] + '$개이므로 ' + n2 + '이다.'
      };
    }
  });

  // 묶음 17-A (문항 28, 30) - 3단계: 보기 5개 중 정다각형 고르기
  T.push({
    id: 'w42517',
    name: '다섯 도형 중에서 정다각형 찾기',
    pages: [28, 30],
    level: 3,
    gen(R) {
      const regSides = R.pick([3, 4, 5, 6, 8]);
      const regRot = regSides === 4 ? -45 : -90;
      const regItem = { type: 'poly', pts: regPolyPts(50, 36, 24, regSides, regRot) };

      const irregPool = [
        { type: 'poly', pts: [[18, 24], [55, 14], [82, 34], [62, 60]] },
        { type: 'poly', pts: [[34, 18], [66, 18], [90, 37], [66, 56], [34, 56], [10, 37]] },
        { type: 'poly', pts: [[18, 16], [82, 36], [18, 56]] },
        { type: 'poly', pts: [[32, 18], [76, 18], [84, 56], [16, 56]] },
        { type: 'poly', pts: [[20, 20], [80, 20], [80, 54], [20, 54]] }
      ];
      const pickedIrregs = R.sample(irregPool, 4);
      const ansIdx = R.int(0, 4);

      const items = [];
      let ii = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) items.push(regItem);
        else items.push(pickedIrregs[ii++]);
      }

      const circNums = ['①', '②', '③', '④', '⑤'];

      return {
        question: '다음 중 정다각형인 것은 어느 것인지 고르세요.',
        figure: {
          tool: 'drawPolyChoicesE147H',
          input: {
            mode: 'shapes',
            items: items
          }
        },
        choices: circNums,
        answer: ansIdx + 1,
        solution: '변의 길이가 모두 같고 각의 크기가 모두 같은 다각형은 ' + circNums[ansIdx] + '(' + REG_POLY_NAMES[regSides] + ')이다.'
      };
    }
  });

  // 묶음 17-B (문항 29, 31) - 3단계: 가~라 중 정다각형이 아닌 것 / 개수 찾기
  T.push({
    id: 'w42518',
    name: '네 도형 중에서 정다각형이 아닌 것 찾기',
    pages: [29, 31],
    level: 3,
    gen(R) {
      const regTriple = R.sample([3, 4, 5, 6, 8], 3);
      const irregKind = R.pick(['rhombus', 'rect', 'trap', 'isoTri']);
      let irregPts, irregName;
      if (irregKind === 'rhombus') {
        irregPts = [[50, 10], [72, 36], [50, 62], [28, 36]];
        irregName = '마름모';
      } else if (irregKind === 'rect') {
        irregPts = [[16, 22], [84, 22], [84, 52], [16, 52]];
        irregName = '직사각형';
      } else if (irregKind === 'trap') {
        irregPts = [[30, 16], [70, 16], [86, 56], [14, 56]];
        irregName = '사다리꼴';
      } else {
        irregPts = [[50, 10], [72, 60], [28, 60]];
        irregName = '이등변삼각형';
      }

      const oddIdx = R.int(0, 3);
      const labels = ['가', '나', '다', '라'];
      const items = [];
      let ri = 0;
      for (let i = 0; i < 4; i++) {
        if (i === oddIdx) {
          items.push({ label: labels[i], pts: irregPts });
        } else {
          const s = regTriple[ri++];
          const rot = s === 4 ? -45 : (s === 3 ? 90 : -90);
          items.push({ label: labels[i], pts: regPolyPts(50, 36, 24, s, rot) });
        }
      }

      const askCount = false;
      if (askCount) {
        return {
          question: '다음 도형 중에서 정다각형은 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawPolyGridE148H',
            input: {
              mode: 'shapeChoices',
              boxed: true,
              cols: 4,
              items: items
            }
          },
          answer: 3,
          solution: labels[oddIdx] + '(' + irregName + ')를 제외한 나머지 $3$개가 정다각형이다.'
        };
      } else {
        const correct = labels[oddIdx];
        const wrongs = ['가', '나', '다', '라', '가, 라'].filter(x => x !== correct);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '정다각형이 아닌 것을 찾아 기호를 고르세요.',
          figure: {
            tool: 'drawPolyGridE148H',
            input: {
              mode: 'shapeChoices',
              boxed: true,
              cols: 4,
              items: items
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: correct + '는 변의 길이와 각의 크기가 모두 같지 않으므로 정다각형이 아니다.'
        };
      }
    }
  });

  // 묶음 18 (문항 32) - 3단계
  T.push({
    id: 'w42519',
    name: '조건을 만족하는 정다각형의 이름 (글 상자)',
    pages: [32],
    level: 3,
    gen(R) {
      const sides = R.pick([3, 4, 5, 6, 7, 8, 9, 10]);
      const correct = REG_POLY_NAMES[sides];
      const allReg = Object.values(REG_POLY_NAMES);
      const wrongs = [
        POLY_NAMES[sides],
        ...allReg.filter(x => x !== correct)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음은 어떤 다각형인지 이름을 고르세요.',
        figure: {
          tool: 'drawPolyBoxE148H',
          input: {
            bullets: true,
            lines: [
              sides + '개의 선분으로 둘러싸여 있습니다.',
              '변의 길이가 모두 같습니다.',
              '각의 크기가 모두 같습니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + sides + '$개의 선분으로 둘러싸여 있고 변의 길이와 각의 크기가 모두 같은 다각형은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 19 (문항 33) - 2단계
  T.push({
    id: 'w42520',
    name: '선분의 수와 성질로 정다각형 이름 찾기',
    pages: [33],
    level: 2,
    gen(R) {
      const sides = R.pick([3, 4, 5, 6, 7, 8, 9, 10]);
      const correct = REG_POLY_NAMES[sides];
      const allReg = Object.values(REG_POLY_NAMES);
      const wrongs = [
        POLY_NAMES[sides],
        ...allReg.filter(x => x !== correct)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '$' + sides + '$개의 선분으로 둘러싸인 도형으로 변의 길이와 각의 크기가 모두 같은 도형의 이름을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + sides + '$개의 선분으로 둘러싸인 다각형 중 변의 길이와 각의 크기가 모두 같은 도형은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 20 (문항 34, 35) - 3단계
  T.push({
    id: 'w42521',
    name: '모든 변의 길이의 합으로 정다각형의 한 변의 길이 구하기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const sides = R.pick([3, 4, 5, 6, 7, 8, 9, 10]);
      const regName = REG_POLY_NAMES[sides];
      const sideLen = R.int(6, 18);
      const total = sides * sideLen;
      const wordStyle = R.int(0, 1);

      const korNum = { 3: '세', 4: '네', 5: '다섯', 6: '여섯', 7: '일곱', 8: '여덟', 9: '아홉', 10: '열' }[sides];
      const qText = wordStyle === 0
        ? regName + '의 ' + korNum + ' 변의 길이의 합이 $' + total + '\\text{ cm}$라고 할 때, ' + regName + '의 한 변의 길이는 몇 $\\text{cm}$인지 구하세요.'
        : '모든 변의 길이의 합이 $' + total + '\\text{ cm}$인 ' + regName + '이 있습니다. 이 ' + regName + '의 한 변은 몇 $\\text{cm}$인지 구하세요.';

      return {
        question: qText,
        answer: sideLen,
        solution: regName + '은 $' + sides + '$개의 변의 길이가 모두 같으므로 한 변의 길이는 $' + total + '\\div' + sides + '=' + sideLen + '(\\text{cm})$이다.'
      };
    }
  });

  // 묶음 21 (문항 36, 37) - 2단계
  T.push({
    id: 'w42522',
    name: '사각형에서 대각선을 나타내는 선분 찾기',
    pages: [36, 37],
    level: 2,
    gen(R) {
      const labelSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
        ['가', '나', '다', '라', '마'],
        ['ㄱ', 'ㄴ', 'ㅁ', 'ㄷ', 'ㄹ'],
        ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ']
      ];
      const L = R.pick(labelSets);
      // 꼭짓점: L[0](위), L[1](왼아래), L[3](오른아래), L[4](오른위), 변 위 중간점: L[2](아래 변 위)
      const p0 = [125, 35];
      const p1 = [90, 145];
      const p2 = [155, 145]; // 변 ㄴㄹ 위의 점 ㄷ
      const p3 = [225, 145];
      const p4 = [200, 62];

      const ptsObj = {};
      ptsObj[L[0]] = p0;
      ptsObj[L[1]] = p1;
      ptsObj[L[2]] = p2;
      ptsObj[L[3]] = p3;
      ptsObj[L[4]] = p4;

      // 대각선: L[0]L[3]
      const correct = '선분 ' + L[0] + L[3];
      const wrongs = [
        '선분 ' + L[0] + L[1],
        '선분 ' + L[0] + L[2],
        '선분 ' + L[0] + L[4],
        '선분 ' + L[1] + L[3],
        '선분 ' + L[3] + L[4]
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 도형에서 대각선을 나타내는 선분은 어느 것인지 고르세요.',
        figure: {
          tool: 'drawPolyGeoE147H',
          input: {
            polys: [{ pts: [p0, p1, p3, p4] }],
            lines: [
              { a: p0, b: p2 },
              { a: p0, b: p3 }
            ],
            pts: ptsObj
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '다각형에서 서로 이웃하지 않는 두 꼭짓점을 이은 선분이 대각선이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 22 (문항 38) - 3단계
  T.push({
    id: 'w42523',
    name: '육각형에서 대각선인 선분 찾기',
    pages: [38],
    level: 3,
    gen(R) {
      // 육각형 꼭짓점 6개(v0~v5) + 변 위의 점 2개(m0: v0-v1 사이, m1: v1-v2 사이)
      const labelSets = [
        { v: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'], m: ['ㅅ', 'ㅇ'] },
        { v: ['가', '나', '다', '라', '마', '바'], m: ['사', '아'] },
        { v: ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ'], m: ['ㅇ', 'ㅈ'] },
        { v: ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'], m: ['ㅈ', 'ㅊ'] }
      ];
      const L = R.pick(labelSets);
      const V = L.v, M = L.m;

      const pv0 = [145, 25];
      const pv1 = [75, 115];
      const pv2 = [135, 195];
      const pv3 = [180, 200];
      const pv4 = [255, 160];
      const pv5 = [230, 50];

      // m0 on v0-v1, m1 on v1-v2
      const pm0 = [117, 61];
      const pm1 = [105, 155];

      const ptsObj = {};
      ptsObj[V[0]] = pv0;
      ptsObj[V[1]] = pv1;
      ptsObj[V[2]] = pv2;
      ptsObj[V[3]] = pv3;
      ptsObj[V[4]] = pv4;
      ptsObj[V[5]] = pv5;
      ptsObj[M[0]] = pm0;
      ptsObj[M[1]] = pm1;

      // 그릴 선분들:
      // 대각선: V1-V4, V2-V4, V2-V5
      // 대각선이 아닌 선분: V0-M1, M0-V5
      const diagList = [
        '선분 ' + V[1] + V[4],
        '선분 ' + V[2] + V[4],
        '선분 ' + V[2] + V[5]
      ];
      const nonDiagList = [
        '선분 ' + V[0] + M[1],
        '선분 ' + M[0] + V[5],
        '선분 ' + V[0] + V[1],
        '선분 ' + V[1] + V[2],
        '선분 ' + V[3] + V[4],
        '선분 ' + V[4] + V[5]
      ];

      const askCorrectDiag = true;
      let qText, correct, wrongs, sol;
      const polyTitle = '육각형 ' + V.join('');

      if (askCorrectDiag) {
        qText = polyTitle + '에서 대각선인 것을 고르세요.';
        correct = R.pick(diagList);
        wrongs = R.sample(nonDiagList, 5);
        sol = '서로 이웃하지 않는 두 꼭짓점을 이은 선분이 대각선이므로 ' + correct + '이다.';
      } else {
        qText = polyTitle + '에 그은 선분 중에서 대각선이 아닌 것을 고르세요.';
        correct = R.pick(['선분 ' + V[0] + M[1], '선분 ' + M[0] + V[5]]);
        wrongs = [
          ...diagList,
          '선분 ' + V[0] + V[3],
          '선분 ' + V[1] + V[5]
        ];
        sol = M[0] + '과 ' + M[1] + '은 꼭짓점이 아니므로 ' + correct + '은 대각선이 아니다.';
      }

      const ch = H.choices(R, correct, wrongs);

      return {
        question: qText,
        figure: {
          tool: 'drawPolyGeoE147H',
          input: {
            polys: [{ pts: [pv0, pv1, pv2, pv3, pv4, pv5] }],
            lines: [
              { a: pv0, b: pm1 },
              { a: pm0, b: pv5 },
              { a: pv1, b: pv4 },
              { a: pv2, b: pv4 },
              { a: pv2, b: pv5 }
            ],
            pts: ptsObj
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 23 (문항 39) - 4단계
  T.push({
    id: 'w42524',
    name: '다각형에 그을 수 있는 대각선의 수',
    pages: [39],
    level: 4,
    gen(R) {
      const sides = R.pick([4, 5, 6, 7, 8, 9, 10]);
      const ans = (sides * (sides - 3)) / 2;
      const polyName = POLY_NAMES[sides];

      return {
        question: '다음 도형에 그을 수 있는 대각선의 수를 구하세요.',
        figure: {
          tool: 'drawPolyGeoE148H',
          input: {
            mode: 'polygon',
            sides: sides
          }
        },
        answer: ans,
        solution: '주어진 도형은 ' + polyName + '이다. 한 꼭짓점에서 그을 수 있는 대각선은 $' + sides + '-3=' + (sides - 3) + '$(개)이므로 대각선의 수는 $' + sides + '\\times' + (sides - 3) + '\\div 2=' + ans + '$(개)이다.'
      };
    }
  });

  return {
    unit: 'w425',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w425',e)}}
