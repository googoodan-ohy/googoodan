// ---- w426
if(!CALLS['w426']){CALLS['w426']=1;try{
/**
 * drawPatternTargetsW426(input) : 상단에 주어진 모양 조각들과 하단에 목표 모양(가, 나) 상자를 그린다.
 * 필드:
 *   - pieces: ('hex'|'rhom'|'trap'|'tri')[] (상단에 나란히 보여 줄 모양 조각들)
 *   - targets: [{ label: string, kind: 'elongHex'|'hex'|'bigTrap'|'para' }] (하단 상자 안의 목표 모양 2개)
 * 예시: { "pieces": ["hex", "rhom"], "targets": [{"label": "가", "kind": "elongHex"}, {"label": "나", "kind": "hex"}] }
 */
function drawPatternTargetsW426(input) {
  const pieces = input.pieces || ['hex', 'rhom'];
  const targets = input.targets || [{ label: '가', kind: 'elongHex' }, { label: '나', kind: 'hex' }];
  const W = 320, H = 195;
  const COLORS = {
    hex: '#FDD835',
    rhom: '#1E88E5',
    trap: '#E53935',
    tri: '#43A047',
    sq: '#FB8C00',
    thinRhom: '#CFD8DC'
  };
  const STROKE = '#1B3A5B';
  const BOX_STROKE = '#176E5C';

  function polySvg(pts, fill, stroke, sw) {
    return '<polygon points="' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" fill="' + fill + '" stroke="' + (stroke || STROKE) + '" stroke-width="' + (sw || 1.6) + '" stroke-linejoin="round"/>';
  }

  function piecePts(kind, cx, cy, u) {
    const h = u * Math.sqrt(3) / 2;
    if (kind === 'hex') {
      return [
        [cx - u / 2, cy - h], [cx + u / 2, cy - h],
        [cx + u, cy], [cx + u / 2, cy + h],
        [cx - u / 2, cy + h], [cx - u, cy]
      ];
    }
    if (kind === 'rhom') {
      return [
        [cx - u / 4, cy - h / 2], [cx + 3 * u / 4, cy - h / 2],
        [cx + u / 4, cy + h / 2], [cx - 3 * u / 4, cy + h / 2]
      ];
    }
    if (kind === 'trap') {
      return [
        [cx - u / 2, cy - h / 2], [cx + u / 2, cy - h / 2],
        [cx + u, cy + h / 2], [cx - u, cy + h / 2]
      ];
    }
    if (kind === 'tri') {
      return [
        [cx, cy - h / 2], [cx + u / 2, cy + h / 2], [cx - u / 2, cy + h / 2]
      ];
    }
    return [];
  }

  function targetPts(kind, cx, cy, u) {
    const h = u * Math.sqrt(3) / 2;
    if (kind === 'hex') {
      return [
        [cx - u / 2, cy - h], [cx + u / 2, cy - h],
        [cx + u, cy], [cx + u / 2, cy + h],
        [cx - u / 2, cy + h], [cx - u, cy]
      ];
    }
    if (kind === 'elongHex') {
      return [
        [cx - u, cy - h], [cx + u, cy - h],
        [cx + 1.5 * u, cy], [cx + u, cy + h],
        [cx - u, cy + h], [cx - 1.5 * u, cy]
      ];
    }
    if (kind === 'bigTrap') {
      return [
        [cx - u / 2, cy - h], [cx + u / 2, cy - h],
        [cx + 1.5 * u, cy + h], [cx - 1.5 * u, cy + h]
      ];
    }
    if (kind === 'para') {
      return [
        [cx - u / 2, cy - h], [cx + 1.5 * u, cy - h],
        [cx + u / 2, cy + h], [cx - 1.5 * u, cy + h]
      ];
    }
    if (kind === 'pentHouse') {
      return [
        [cx - u, cy - h], [cx + u / 2, cy - h],
        [cx + 1.5 * u, cy + h], [cx - u, cy + h], [cx - 1.5 * u, cy]
      ];
    }
    return [];
  }

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  const uTop = 22;
  const n = pieces.length;
  const gap = 64;
  const startX = W / 2 - ((n - 1) * gap) / 2;
  for (let i = 0; i < n; i++) {
    const k = pieces[i];
    const cx = startX + i * gap;
    const cy = 36;
    out += polySvg(piecePts(k, cx, cy, uTop), COLORS[k] || '#AEDDCF', STROKE, 1.5);
  }

  out += '<rect x="14" y="76" width="' + (W - 28) + '" height="108" rx="4" fill="none" stroke="' + BOX_STROKE + '" stroke-width="1.6"/>';

  const uBot = 24;
  const colW = (W - 28) / targets.length;
  for (let i = 0; i < targets.length; i++) {
    const t = targets[i];
    const x0 = 14 + i * colW;
    const cx = x0 + colW / 2 + 6;
    const cy = 136;
    out += '<text x="' + (x0 + 16) + '" y="100" font-size="16" font-weight="bold" fill="' + STROKE + '">' + t.label + '</text>';
    out += polySvg(targetPts(t.kind, cx, cy, uBot), '#FFFFFF', STROKE, 1.7);
  }

  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawPatternTargetsW426: drawPatternTargetsW426
};

REGISTER((function (H) {
  const T = [];

  function regPolyPts(n, cx, cy, r, rotDeg) {
    const pts = [];
    const rot = (rotDeg === undefined ? -90 : rotDeg) * Math.PI / 180;
    for (let i = 0; i < n; i++) {
      const a = rot + (2 * Math.PI * i) / n;
      pts.push([Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))]);
    }
    return pts;
  }

  const POLY_NAMES = {
    3: '삼각형', 4: '사각형', 5: '오각형', 6: '육각형',
    7: '칠각형', 8: '팔각형', 9: '구각형', 10: '십각형',
    11: '십일각형', 12: '십이각형'
  };

  // 묶음 1 (문항 1, 3단계): 다각형에서 그을 수 있는 대각선 총 개수
  T.push({
    id: 'w42601',
    name: '다각형에서 그을 수 있는 대각선의 수',
    pages: [1],
    level: 3,
    gen(R) {
      const n = R.int(4, 10);
      const ans = (n * (n - 3)) / 2;
      const shade = false;
      const rot = R.pick([-90, -90 + 180 / n]);
      const pts = regPolyPts(n, 160, 100, 68, rot);
      const pName = POLY_NAMES[n];
      const askWithName = R.pick([false, true]);
      const question = askWithName
        ? '다음 ' + pName + '에서 그을 수 있는 대각선은 모두 몇 개인지 구하세요.'
        : '도형에서 그을 수 있는 대각선은 모두 몇 개인지 구하세요.';
      return {
        question,
        figure: {
          tool: 'drawPolyGeoE147H',
          input: {
            w: 320,
            h: 200,
            polys: [{ pts, shade }]
          }
        },
        answer: ans,
        solution: pName + '에서 그을 수 있는 대각선은 모두 $\\frac{' + n + '\\times(' + n + '-3)}{2}=' + ans + '$(개)이다.'
      };
    }
  });

  // 묶음 2 (문항 2, 4단계): 두 다각형의 대각선의 수의 차/합
  T.push({
    id: 'w42602',
    name: '두 다각형의 대각선의 수의 차',
    pages: [2],
    level: 4,
    gen(R) {
      const pairs = [];
      for (let a = 4; a <= 9; a++) {
        for (let b = 3; b < a; b++) {
          pairs.push([a, b]);
        }
      }
      const [n1, n2] = R.pick(pairs);
      const swap = R.pick([false, true]);
      const leftN = swap ? n2 : n1;
      const rightN = swap ? n1 : n2;
      const d1 = (n1 * (n1 - 3)) / 2;
      const d2 = (n2 * (n2 - 3)) / 2;
      const ans = d1 - d2;
      const pts1 = regPolyPts(leftN, 90, 100, 62, -90);
      const pts2 = regPolyPts(rightN, 235, 100, 62, leftN === 3 || rightN === 3 ? 90 : -90);
      return {
        question: '두 다각형에서 그을 수 있는 대각선의 수의 차는 몇 개인지 구하세요.',
        figure: {
          tool: 'drawPolyGeoE147H',
          input: {
            w: 320,
            h: 200,
            polys: [{ pts: pts1 }, { pts: pts2 }]
          }
        },
        answer: ans,
        solution: POLY_NAMES[n1] + '의 대각선은 $' + d1 + '$개이고, ' + POLY_NAMES[n2] + '의 대각선은 $' + d2 + '$개이므로 차는 $' + d1 + '-' + d2 + '=' + ans + '$(개)이다.'
      };
    }
  });

  // 묶음 3-A (문항 3, 4단계): 두 대각선이 서로 수직으로 만나는 사각형 도형 고르기
  T.push({
    id: 'w42603',
    name: '대각선이 서로 수직으로 만나는 사각형 고르기 (도형 보기)',
    pages: [3],
    level: 4,
    gen(R) {
      const perpPool = [
        { name: '정사각형', pts: [[22, 14], [68, 14], [68, 60], [22, 60]] },
        { name: '마름모(세로)', pts: [[45, 10], [72, 37], [45, 64], [18, 37]] },
        { name: '마름모(가로)', pts: [[45, 16], [78, 37], [45, 58], [12, 37]] },
        { name: '기울어진 정사각형', pts: [[45, 10], [74, 39], [45, 68], [16, 39]] }
      ];
      const nonPerpPool = [
        { name: '직사각형(세로)', pts: [[24, 10], [66, 10], [66, 64], [24, 64]] },
        { name: '직사각형(가로)', pts: [[12, 20], [78, 20], [78, 56], [12, 56]] },
        { name: '평행사변형', pts: [[30, 22], [80, 22], [62, 52], [10, 52]] },
        { name: '사다리꼴', pts: [[24, 26], [66, 26], [82, 52], [8, 52]] },
        { name: '일반 사각형', pts: [[14, 30], [56, 18], [82, 52], [24, 56]] },
        { name: '직각사다리꼴', pts: [[14, 22], [48, 22], [80, 52], [14, 52]] }
      ];

      const askTwo = false;
      const labels = ['가', '나', '다', '라', '마'];
      if (askTwo) {
        const p2 = R.sample(perpPool, 2);
        const np3 = R.sample(nonPerpPool, 3);
        const idxArr = R.shuffle([0, 1, 2, 3, 4]);
        const items = [];
        const perpIndices = [];
        for (let i = 0; i < 5; i++) {
          const k = idxArr[i];
          const shape = k < 2 ? p2[k] : np3[k - 2];
          if (k < 2) perpIndices.push(i);
          items.push({ label: labels[i], pts: shape.pts });
        }
        perpIndices.sort((a, b) => a - b);
        const correct = labels[perpIndices[0]] + ', ' + labels[perpIndices[1]];
        const wrongs = [];
        for (let i = 0; i < 5; i++) {
          for (let j = i + 1; j < 5; j++) {
            const s = labels[i] + ', ' + labels[j];
            if (s !== correct) wrongs.push(s);
          }
        }
        const ch = H.choices(R, correct, R.shuffle(wrongs));
        return {
          question: '두 대각선이 서로 수직으로 만나는 사각형을 모두 찾아 바르게 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawPolyGridE148H',
            input: { mode: 'shapeChoices', cols: 3, items }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '두 대각선이 서로 수직으로 만나는 사각형은 마름모와 정사각형이므로 ' + correct + '이다.'
        };
      } else {
        const p1 = R.pick(perpPool);
        const np4 = R.sample(nonPerpPool, 4);
        const pos = R.int(0, 4);
        const items = [];
        let ni = 0;
        for (let i = 0; i < 5; i++) {
          const shape = i === pos ? p1 : np4[ni++];
          items.push({ label: labels[i], pts: shape.pts });
        }
        const correct = labels[pos];
        const wrongs = labels.filter((_, idx) => idx !== pos);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 중 두 대각선이 서로 수직으로 만나는 사각형의 기호를 고르세요.',
          figure: {
            tool: 'drawPolyGridE148H',
            input: { mode: 'shapeChoices', cols: 3, items }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '두 대각선이 서로 수직으로 만나는 사각형은 마름모와 정사각형이므로 ' + correct + '이다.'
        };
      }
    }
  });

  // 묶음 3-B (문항 4, 4단계): 모눈종이 위의 사각형(가, 나, 다, 라)에서 대각선 성질 찾기
  T.push({
    id: 'w42604',
    name: '모눈종이에서 대각선의 성질에 맞는 사각형 찾기',
    pages: [4],
    level: 4,
    gen(R) {
      const shapeDefs = [
        { type: 'sq', name: '정사각형', w: 2, pts: (x) => [[x, 1], [x + 2, 1], [x + 2, 3], [x, 3]], perp: true, eq: true },
        { type: 'para', name: '평행사변형', w: 3, pts: (x) => [[x + 2, 1], [x + 3, 1], [x + 1, 3], [x, 3]], perp: false, eq: false },
        { type: 'rhom', name: '마름모', w: 2, pts: (x) => [[x + 1, 0], [x + 2, 2], [x + 1, 4], [x, 2]], perp: true, eq: false },
        { type: 'rect', name: '직사각형', w: 3, pts: (x) => [[x, 1], [x + 3, 1], [x + 3, 3], [x, 3]], perp: false, eq: true },
        { type: 'trap', name: '등변사다리꼴', w: 3, pts: (x) => [[x + 1, 1], [x + 2, 1], [x + 3, 3], [x, 3]], perp: false, eq: true }
      ];
      const chosen = R.shuffle(shapeDefs.slice(0, 4));
      const labels = ['가', '나', '다', '라'];
      let curX = 1;
      const items = [];
      for (let i = 0; i < 4; i++) {
        const s = chosen[i];
        const pts = s.pts(curX);
        const left = Math.min(...pts.map(p => p[0]));
        const top = Math.min(...pts.map(p => p[1]));
        const bottom = Math.max(...pts.map(p => p[1]));
        items.push({ label: labels[i], pts, labelPos: [left - 0.45, (top + bottom) / 2] });
        curX += s.w + 1;
      }
      const propMode = R.pick(['perp', 'eq', 'both']);
      let qText = '';
      let matchIdx = [];
      let solDesc = '';
      if (propMode === 'perp') {
        qText = '두 대각선이 서로 수직으로 만나는 사각형을 모두 찾아 바르게 짝 지은 것을 고르세요.';
        matchIdx = [0, 1, 2, 3].filter(i => chosen[i].perp);
        solDesc = '두 대각선이 서로 수직으로 만나는 사각형은 정사각형과 마름모이므로 ';
      } else if (propMode === 'eq') {
        qText = '두 대각선의 길이가 같은 사각형을 모두 찾아 바르게 짝 지은 것을 고르세요.';
        matchIdx = [0, 1, 2, 3].filter(i => chosen[i].eq);
        solDesc = '두 대각선의 길이가 같은 사각형은 직사각형과 정사각형이므로 ';
      } else {
        qText = '두 대각선의 길이가 같고 서로 수직으로 만나는 사각형의 기호를 고르세요.';
        matchIdx = [0, 1, 2, 3].filter(i => chosen[i].perp && chosen[i].eq);
        solDesc = '두 대각선의 길이가 같고 서로 수직으로 만나는 사각형은 정사각형이므로 ';
      }

      if (propMode === 'both') {
        const correct = labels[matchIdx[0]];
        const wrongs = [
          ...labels.filter((_, i) => i !== matchIdx[0]),
          '가, 다', '나, 라'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: qText,
          figure: {
            tool: 'drawPolyGridE148H',
            input: { mode: 'gridQuads', cols: curX, rows: 4, items }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: solDesc + correct + '이다.'
        };
      } else {
        const correct = labels[matchIdx[0]] + ', ' + labels[matchIdx[1]];
        const wrongs = [];
        for (let i = 0; i < 4; i++) {
          for (let j = i + 1; j < 4; j++) {
            const s = labels[i] + ', ' + labels[j];
            if (s !== correct) wrongs.push(s);
          }
        }
        const ch = H.choices(R, correct, R.shuffle(wrongs));
        return {
          question: qText,
          figure: {
            tool: 'drawPolyGridE148H',
            input: { mode: 'gridQuads', cols: curX, rows: 4, items }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: solDesc + correct + '이다.'
        };
      }
    }
  });

  // 묶음 4 (문항 5, 3단계): 사각형 ㄱㄴㄷㄹ에서 대각선을 찾기
  T.push({
    id: 'w42605',
    name: '사각형에서 대각선 찾기',
    pages: [5],
    level: 3,
    gen(R) {
      const labelSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
        ['가', '나', '다', '라', '마'],
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅂ'],
        ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ']
      ];
      const L = R.pick(labelSets);
      const shapes = [
        {
          tl: [85, 35], bl: [85, 165], br: [245, 165], tr: [180, 35], mid: [180, 165],
          midOn: 'bottom'
        },
        {
          tl: [80, 35], bl: [80, 165], br: [240, 165], tr: [200, 35], mid: [155, 165],
          midOn: 'bottom'
        },
        {
          tl: [95, 35], bl: [75, 165], br: [245, 165], tr: [215, 35], mid: [165, 165],
          midOn: 'bottom'
        },
        {
          tl: [80, 35], bl: [80, 165], br: [235, 165], tr: [235, 35], mid: [160, 165],
          midOn: 'bottom'
        }
      ];
      const sh = R.pick(shapes);
      const quadName = L[0] + L[1] + L[2] + L[3];
      const diag1 = '선분 ' + L[0] + L[2];
      const diag2 = '선분 ' + L[3] + L[1];
      const diagLines = [
        { name: diag1, a: sh.tl, b: sh.br },
        { name: diag2, a: sh.tr, b: sh.bl }
      ];
      const nonDiags = [
        '선분 ' + L[0] + L[1],
        '선분 ' + L[1] + L[2],
        '선분 ' + L[2] + L[3],
        '선분 ' + L[3] + L[0],
        '선분 ' + L[0] + L[4],
        '선분 ' + L[3] + L[4],
        '선분 ' + L[1] + L[4]
      ];
      const askBoth = R.pick([true, false]);
      const singleDiag = R.pick(diagLines);
      const ptsObj = {};
      ptsObj[L[0]] = [sh.tl[0] - 12, sh.tl[1] - 6];
      ptsObj[L[1]] = [sh.bl[0] - 12, sh.bl[1] + 10];
      ptsObj[L[2]] = [sh.br[0] + 12, sh.br[1] + 8];
      ptsObj[L[3]] = [sh.tr[0] + 10, sh.tr[1] - 6];
      ptsObj[L[4]] = [sh.mid[0], sh.mid[1] + 15];

      const figure = {
        tool: 'drawPolyGeoE147H',
        input: {
          w: 320,
          h: 205,
          polys: [{ pts: [sh.tl, sh.bl, sh.br, sh.tr] }],
          lines: askBoth ? diagLines : [singleDiag],
          pts: ptsObj
        }
      };

      if (askBoth) {
        const correct = diag1 + ', ' + diag2;
        const wrongs = [
          nonDiags[0] + ', ' + diag1,
          diag2 + ', ' + nonDiags[4],
          nonDiags[4] + ', ' + nonDiags[5],
          nonDiags[0] + ', ' + nonDiags[2],
          diag1 + ', ' + nonDiags[5],
          nonDiags[1] + ', ' + diag2
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '사각형 ' + quadName + '에서 대각선을 모두 찾아 바르게 짝 지은 것을 고르세요.',
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: '사각형 ' + quadName + '에서 서로 이웃하지 않는 두 꼭짓점을 이은 선분은 ' + diag1 + '과 ' + diag2 + '이다.'
        };
      } else {
        const correct = singleDiag.name;
        const wrongs = R.sample(nonDiags, 5);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '사각형 ' + quadName + '에서 그림에 그려진 대각선을 고르세요.',
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: '사각형 ' + quadName + '에서 서로 이웃하지 않는 두 꼭짓점을 이은 선분인 ' + correct + H.josa(correct, '이가') + ' 대각선이다.'
        };
      }
    }
  });

  // 묶음 5 (문항 6, 2단계): 삼각형에 그을 수 있는 대각선 개수 (0개)
  T.push({
    id: 'w42606',
    name: '삼각형에 그을 수 있는 대각선의 수',
    pages: [6],
    level: 2,
    gen(R) {
      const triPool = [
        [[60, 150], [185, 45], [255, 150]],
        [[55, 150], [125, 45], [260, 150]],
        [[70, 50], [250, 50], [160, 155]],
        [[65, 155], [65, 45], [250, 155]],
        [[70, 150], [160, 40], [250, 150]],
        [[50, 60], [260, 80], [140, 160]],
        [[80, 45], [245, 150], [70, 150]],
        [[60, 145], [200, 40], [240, 155]],
        [[75, 55], [245, 45], [180, 155]],
        [[55, 150], [150, 50], [265, 135]]
      ];
      const pts = R.pick(triPool);
      const shade = false;
      const qVariants = [
        '다음 삼각형에 그을 수 있는 대각선은 모두 몇 개인지 구하세요.',
        '그림의 삼각형에서 그을 수 있는 대각선의 수는 몇 개인지 쓰세요.',
        '다음 도형에서 그을 수 있는 대각선은 모두 몇 개인지 구하세요.'
      ];
      return {
        question: R.pick(qVariants),
        figure: {
          tool: 'drawPolyGeoE147H',
          input: {
            w: 320,
            h: 190,
            polys: [{ pts, shade }]
          }
        },
        answer: 0,
        solution: '삼각형은 세 꼭짓점이 모두 서로 이웃하므로 대각선을 그을 수 없어 $0$개이다.'
      };
    }
  });

  // 묶음 6 (문항 7, 8, 3단계): 대각선을 그을 수 없는 도형 고르기
  T.push({
    id: 'w42607',
    name: '대각선을 그을 수 없는 도형 고르기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const triPtsPool = [
        [[45, 12], [78, 60], [12, 60]],
        [[12, 16], [78, 16], [45, 62]],
        [[16, 58], [16, 14], [76, 58]],
        [[20, 58], [55, 12], [78, 58]]
      ];
      const otherPolys = [
        { name: '사각형(사다리꼴)', pts: [[26, 16], [64, 16], [78, 58], [12, 58]] },
        { name: '사각형(마름모)', pts: [[45, 12], [78, 36], [45, 60], [12, 36]] },
        { name: '사각형(직사각형)', pts: [[16, 18], [74, 18], [74, 56], [16, 56]] },
        { name: '오각형', pts: [[45, 10], [76, 30], [64, 62], [26, 62], [14, 30]] },
        { name: '오각형(가로)', pts: [[14, 16], [56, 16], [78, 38], [56, 60], [14, 60]] },
        { name: '육각형', pts: [[45, 10], [74, 24], [74, 50], [45, 64], [16, 50], [16, 24]] },
        { name: '칠각형', pts: [[45, 10], [70, 20], [78, 44], [60, 62], [30, 62], [12, 44], [20, 20]] },
        { name: '팔각형', pts: [[33, 10], [57, 10], [75, 26], [75, 48], [57, 64], [33, 64], [15, 48], [15, 26]] }
      ];

      const labels = ['가', '나', '다', '라', '마'];
      const triPos = R.int(0, 4);
      const pickedOthers = R.sample(otherPolys, 4);
      const triPts = R.pick(triPtsPool);
      const items = [];
      let oi = 0;
      for (let i = 0; i < 5; i++) {
        if (i === triPos) {
          items.push({ label: labels[i], pts: triPts });
        } else {
          items.push({ label: labels[i], pts: pickedOthers[oi++].pts });
        }
      }
      const correct = labels[triPos];
      const wrongs = labels.filter((_, idx) => idx !== triPos);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 도형 중 대각선을 그을 수 없는 도형의 기호를 고르세요.',
        figure: {
          tool: 'drawPolyGridE148H',
          input: { mode: 'shapeChoices', cols: 3, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '삼각형은 서로 이웃하지 않는 꼭짓점이 없으므로 대각선을 그을 수 없다. 따라서 정답은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 7 (문항 9, 10, 3단계): 다각형의 한 꼭짓점에서 그을 수 있는 대각선의 수
  T.push({
    id: 'w42608',
    name: '다각형의 한 꼭짓점에서 그을 수 있는 대각선의 수',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const n = R.int(4, 12);
      const ans = n - 3;
      const pName = POLY_NAMES[n];
      const shade = false;
      const rot = R.pick([-90, -90 + 180 / n, -90 + 90 / n]);
      const pts = regPolyPts(n, 160, 100, 68, rot);
      return {
        question: pName + '의 한 꼭짓점에서 그을 수 있는 대각선의 수는 모두 몇 개인지 구하세요.',
        figure: {
          tool: 'drawPolyGeoE147H',
          input: {
            w: 320,
            h: 200,
            polys: [{ pts, shade }]
          }
        },
        answer: ans,
        solution: pName + '의 한 꼭짓점에서 그을 수 있는 대각선의 수는 $' + n + '-3=' + ans + '$(개)이다.'
      };
    }
  });

  // 묶음 8 (문항 11, 12, 3단계): 다각형 안의 선분이 대각선이 아닌 이유 (㉠, ㉡ 알맞은 말 고르기)
  T.push({
    id: 'w42609',
    name: '선분이 대각선이 아닌 이유 완성하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const n = R.pick([4, 5, 6, 7, 8, 9, 10]);
      const pName = POLY_NAMES[n];
      // caseType: 'vertexToSide' (꼭짓점과 변), 'sideToSide' (변과 변), 'neighborVertices' (이웃한 두 꼭짓점)
      const caseType = R.pick(['vertexToSide', 'sideToSide']);
      let redSegs, sentenceLines, correct, wrongs, sol;
      if (caseType === 'vertexToSide') {
        const vIdx = R.int(0, n - 1);
        const sIdx = (vIdx + Math.floor(n / 2)) % n;
        redSegs = [{ from: { vertex: vIdx }, to: { side: sIdx, t: 0.5 } }];
        const order = R.pick([0, 1]);
        if (order === 0) {
          sentenceLines = [
            '대각선은 서로 이웃하지 않는 두 ( ㉠ )을',
            '이은 선분인데 꼭짓점과 ( ㉡ )을 이었기 때문입니다.'
          ];
        } else {
          sentenceLines = [
            '대각선은 서로 이웃하지 않는 두 ( ㉠ )을',
            '이은 선분인데 변과 ( ㉡ )을 이었기 때문입니다.'
          ];
        }
        correct = order === 0 ? '㉠ 꼭짓점, ㉡ 변' : '㉠ 꼭짓점, ㉡ 꼭짓점';
        wrongs = [
          '㉠ 변, ㉡ 꼭짓점',
          '㉠ 변, ㉡ 변',
          '㉠ 각, ㉡ 변',
          '㉠ 각, ㉡ 꼭짓점',
          order === 0 ? '㉠ 꼭짓점, ㉡ 꼭짓점' : '㉠ 꼭짓점, ㉡ 변'
        ];
        sol = '대각선은 서로 이웃하지 않는 두 꼭짓점을 이은 선분인데 꼭짓점과 변을 이었으므로 대각선이 아니다.';
      } else {
        const s1 = R.int(0, n - 1);
        const s2 = (s1 + Math.floor(n / 2)) % n;
        redSegs = [{ from: { side: s1, t: 0.5 }, to: { side: s2, t: 0.5 } }];
        sentenceLines = [
          '대각선은 서로 이웃하지 않는 두 ( ㉠ )을',
          '이은 선분인데 변과 ( ㉡ )을 이었기 때문입니다.'
        ];
        correct = '㉠ 꼭짓점, ㉡ 변';
        wrongs = [
          '㉠ 변, ㉡ 꼭짓점',
          '㉠ 꼭짓점, ㉡ 꼭짓점',
          '㉠ 변, ㉡ 변',
          '㉠ 각, ㉡ 변',
          '㉠ 각, ㉡ 꼭짓점'
        ];
        sol = '대각선은 서로 이웃하지 않는 두 꼭짓점을 이은 선분인데 변과 변을 이었으므로 대각선이 아니다.';
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 ' + pName + ' 안의 빨간색 선분이 대각선이 아닌 이유를 찾아 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPolyComboE148H',
          input: {
            mode: 'nonDiagExplain',
            sides: n,
            redSegs: redSegs.map(g => [g.from, g.to].map(d => {
              const at = k => { const r = ((n === 4 ? -135 : -90) + 360 * k / n) * Math.PI / 180; return [220 + 66 * Math.cos(r), 85 + 66 * Math.sin(r)]; };
              if (d.vertex !== undefined) return at(d.vertex).map(v => +v.toFixed(1));
              const u = at(d.side), w = at(d.side + 1);
              return [+((u[0] + w[0]) / 2).toFixed(1), +((u[1] + w[1]) / 2).toFixed(1)];
            })),
            sentenceLines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 9 (문항 13, 14, 15, 3단계): 모양을 만드는 데 사용한 다각형 모두 고르기
  T.push({
    id: 'w42610',
    name: '모양을 만드는 데 사용한 다각형 찾기',
    pages: [13, 14, 15],
    level: 3,
    gen(R) {
      const templates = [
        {
          name: '사탕 모양',
          used: ['사각형', '육각형'],
          groups: [
            {
              u: 28,
              pieces: [
                { type: 'hex', cx: 0, cy: 0, color: 'hex' },
                { type: 'trap', cx: -36, cy: 0, rot: 90, color: 'trap' },
                { type: 'trap', cx: 36, cy: 0, rot: -90, color: 'trap' }
              ]
            }
          ]
        },
        {
          name: '꽃 모양',
          used: ['삼각형', '육각형'],
          groups: [
            {
              u: 26,
              pieces: [
                { type: 'hex', gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], color: 'hex' },
                { type: 'tri', gridPts: [[0, -2], [1, -1], [0, -1]], color: 'tri' },
                { type: 'tri', gridPts: [[1, -1], [2, -1], [1, 0]], color: 'tri' },
                { type: 'tri', gridPts: [[0, 1], [1, 0], [1, 1]], color: 'tri' },
                { type: 'tri', gridPts: [[-1, 1], [0, 1], [-1, 2]], color: 'tri' },
                { type: 'tri', gridPts: [[-1, 0], [-1, 1], [-2, 1]], color: 'tri' },
                { type: 'tri', gridPts: [[0, -1], [-1, 0], [-1, -1]], color: 'tri' }
              ]
            }
          ]
        },
        {
          name: '배 모양',
          used: ['삼각형', '사각형'],
          groups: [
            {
              u: 28,
              pieces: [
                { type: 'trap', gridPts: [[-1, 0], [1, 0], [2, 1], [-2, 1]], color: 'trap' },
                { type: 'tri', gridPts: [[0, -1], [1, -1], [0, 0]], color: 'tri' },
                { type: 'tri', gridPts: [[0, -2], [1, -1], [0, -1]], color: 'tri' }
              ]
            }
          ]
        },
        {
          name: '나비 모양',
          used: ['삼각형', '사각형'],
          groups: [
            {
              u: 28,
              pieces: [
                { type: 'trap', gridPts: [[-1, -1], [0, -1], [1, 0], [-1, 0]], color: 'trap' },
                { type: 'trap', gridPts: [[-1, 0], [1, 0], [0, 1], [-1, 1]], color: 'trap' },
                { type: 'tri', gridPts: [[1, -1], [2, -1], [1, 0]], color: 'tri' },
                { type: 'tri', gridPts: [[1, 0], [1, 1], [0, 1]], color: 'tri' }
              ]
            }
          ]
        },
        {
          name: '로켓 모양',
          used: ['삼각형', '사각형', '육각형'],
          groups: [
            {
              u: 26,
              pieces: [
                { type: 'hex', gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], color: 'hex' },
                { type: 'trap', gridPts: [[0, -2], [1, -2], [1, -1], [-1, -1]], color: 'trap' },
                { type: 'tri', gridPts: [[1, -3], [1, -2], [0, -2]], color: 'tri' },
                { type: 'rhom', gridPts: [[-1, 1], [0, 1], [-1, 2], [-2, 2]], color: 'rhom' }
              ]
            }
          ]
        }
      ];

      const tpl = R.pick(templates);
      const correct = tpl.used.join(', ');
      const candidateSets = [
        '삼각형, 사각형',
        '삼각형, 육각형',
        '사각형, 육각형',
        '삼각형, 사각형, 육각형',
        '삼각형, 오각형',
        '사각형, 오각형, 육각형',
        '삼각형, 사각형, 원',
        '삼각형, 사각형, 오각형'
      ].filter(s => s !== correct);

      const ch = H.choices(R, correct, R.shuffle(candidateSets));
      return {
        question: '모양을 만드는 데 사용한 다각형을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPatternCompositeE149H',
          input: { groups: tpl.groups }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '주어진 모양을 만드는 데 사용한 다각형은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 10 (문항 16, 4단계): 복합 모양을 만드는 데 사용한 모양 조각(정삼각형, 사다리꼴, 평행사변형, 정사각형, 정육각형) 찾기
  T.push({
    id: 'w42611',
    name: '모양을 만드는 데 사용한 모양 조각 찾기',
    pages: [16],
    level: 4,
    gen(R) {
      const shapes = [
        {
          name: '오리',
          usedNames: ['정삼각형', '사다리꼴', '평행사변형', '정육각형'],
          pieces: [
            { type: 'hex', gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], color: 'hex' },
            { type: 'tri', gridPts: [[-1, 0], [-1, 1], [-2, 1]], color: 'tri' },
            { type: 'trap', gridPts: [[-1, 1], [0, 1], [1, 2], [-2, 2]], color: 'trap' },
            { type: 'trap', gridPts: [[0, 1], [2, 1], [1, 2], [0, 2]], color: 'trap' },
            { type: 'trap', gridPts: [[-2, 2], [1, 2], [0, 3], [-1, 3]], color: 'trap' },
            { type: 'trap', gridPts: [[1, 2], [0, 3], [2, 3], [1, 2]], color: 'trap' },
            { type: 'rhom', gridPts: [[2, 1], [3, 1], [2, 2], [1, 2]], color: 'rhom' },
            { type: 'rhom', gridPts: [[1, 2], [2, 2], [2, 3], [1, 3]], color: 'rhom' }
          ]
        },
        {
          name: '거북',
          usedNames: ['정삼각형', '사다리꼴', '평행사변형', '정육각형'],
          pieces: [
            { type: 'hex', gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], color: 'hex' },
            { type: 'trap', gridPts: [[0, -2], [1, -2], [1, -1], [-1, -1]], color: 'trap' },
            { type: 'trap', gridPts: [[-1, -1], [0, -2], [-1, -1], [-2, 0]], color: 'trap' },
            { type: 'trap', gridPts: [[1, -1], [2, -1], [1, 0], [1, -1]], color: 'trap' },
            { type: 'rhom', gridPts: [[-2, 0], [-1, 0], [-1, 1], [-2, 1]], color: 'rhom' },
            { type: 'rhom', gridPts: [[1, 0], [2, 0], [1, 1], [0, 1]], color: 'rhom' },
            { type: 'tri', gridPts: [[-2, 0], [-2, 1], [-3, 1]], color: 'tri' },
            { type: 'sq', cx: -75, cy: 14, color: 'sq' },
            { type: 'tri', cx: -96, cy: 8, color: 'tri' }
          ]
        },
        {
          name: '새',
          usedNames: ['정삼각형', '사다리꼴', '평행사변형', '정육각형'],
          pieces: [
            { type: 'hex', gridPts: [[0, -2], [1, -2], [1, -1], [0, 0], [-1, 0], [-1, -1]], color: 'hex' },
            { type: 'tri', gridPts: [[-1, -1], [-1, 0], [-2, 0]], color: 'tri' },
            { type: 'rhom', gridPts: [[1, -2], [2, -2], [1, -1], [0, -1]], color: 'rhom' },
            { type: 'trap', gridPts: [[-1, 0], [0, 0], [1, 1], [-2, 1]], color: 'trap' },
            { type: 'trap', gridPts: [[0, 0], [2, 0], [1, 1], [0, 1]], color: 'trap' },
            { type: 'trap', gridPts: [[-2, 1], [1, 1], [0, 2], [-1, 2]], color: 'trap' },
            { type: 'rhom', gridPts: [[2, 0], [3, 0], [2, 1], [1, 1]], color: 'rhom' },
            { type: 'tri', gridPts: [[-1, 2], [0, 2], [-1, 3]], color: 'tri' },
            { type: 'tri', gridPts: [[1, 2], [2, 2], [1, 3]], color: 'tri' }
          ]
        },
        {
          name: '꽃',
          usedNames: ['정삼각형', '평행사변형', '정육각형'],
          pieces: [
            { type: 'hex', gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], color: 'hex' },
            { type: 'tri', gridPts: [[0, -2], [1, -1], [0, -1]], color: 'tri' },
            { type: 'tri', gridPts: [[1, -1], [2, -1], [1, 0]], color: 'tri' },
            { type: 'tri', gridPts: [[0, 1], [1, 0], [1, 1]], color: 'tri' },
            { type: 'tri', gridPts: [[-1, 1], [0, 1], [-1, 2]], color: 'tri' },
            { type: 'tri', gridPts: [[-1, 0], [-1, 1], [-2, 1]], color: 'tri' },
            { type: 'tri', gridPts: [[0, -1], [-1, 0], [-1, -1]], color: 'tri' },
            { type: 'rhom', gridPts: [[1, 1], [2, 1], [1, 2], [0, 2]], color: 'rhom' }
          ]
        },
        {
          name: '나무',
          usedNames: ['정삼각형', '사다리꼴', '정육각형'],
          pieces: [
            { type: 'hex', gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], color: 'hex' },
            { type: 'trap', gridPts: [[0, -2], [1, -2], [1, -1], [-1, -1]], color: 'trap' },
            { type: 'tri', gridPts: [[1, -3], [1, -2], [0, -2]], color: 'tri' },
            { type: 'trap', gridPts: [[-1, 1], [0, 1], [1, 2], [-2, 2]], color: 'trap' }
          ]
        }
      ];

      const sh = R.pick(shapes);
      const askNotUsed = R.pick([false, true]);
      const allPieces = ['정삼각형', '사다리꼴', '평행사변형', '직사각형', '정사각형', '정육각형'];
      if (!askNotUsed) {
        const correct = sh.usedNames.join(', ');
        const wrongs = [
          '정삼각형, 사다리꼴, 직사각형',
          '정삼각형, 정사각형, 정육각형',
          '사다리꼴, 평행사변형, 직사각형',
          '정삼각형, 평행사변형, 직사각형, 정육각형',
          '사다리꼴, 직사각형, 정사각형, 정육각형'
        ].filter(w => w !== correct);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: sh.name + ' 모양을 만드는 데 사용한 모양 조각을 모두 찾아 바르게 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawPatternCompositeE149H',
            input: { groups: [{ u: 24, pieces: sh.pieces }] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: sh.name + ' 모양을 만드는 데 사용한 모양 조각은 ' + correct + '이다.'
        };
      } else {
        const notUsed = allPieces.filter(x => !sh.usedNames.includes(x));
        const correct = R.pick(notUsed);
        const wrongs = sh.usedNames.length >= 4
          ? sh.usedNames
          : [...sh.usedNames, '정오각형', '마름모'];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 중 ' + sh.name + ' 모양을 만드는 데 사용하지 않은 모양 조각을 고르세요.',
          figure: {
            tool: 'drawPatternCompositeE149H',
            input: { groups: [{ u: 24, pieces: sh.pieces }] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: sh.name + ' 모양을 만드는 데 사용한 모양 조각은 ' + sh.usedNames.join(', ') + '이므로 ' + correct + '은(는) 사용하지 않았다.'
        };
      }
    }
  });

  // 묶음 11, 12, 16 통합: 한 가지 모양 조각으로 정육각형을 덮을(채울) 수 있는/없는 모양 조각 고르기 (문항 17, 18, 26, 27, 28, 29, 모두 4단계)
  T.push({
    id: 'w42612',
    name: '한 가지 모양 조각으로 정육각형을 채울 수 있는지 판별하기',
    pages: [17, 18, 26, 27, 28, 29],
    level: 4,
    gen(R) {
      // 정육각형을 채울 수 있는 조각: tri(정삼각형, 6개), rhom(평행사변형/마름모, 3개), trap(사다리꼴, 2개)
      // 채울 수 없는 조각: sq(정사각형), thinRhom(좁은 마름모)
      const canFill = [
        { type: 'tri', name: '정삼각형' },
        { type: 'rhom', name: '평행사변형' },
        { type: 'trap', name: '사다리꼴' }
      ];
      const cannotFill = [
        { type: 'sq', name: '정사각형' },
        { type: 'thinRhom', name: '마름모(좁은 마름모)' }
      ];

      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([...canFill, ...cannotFill]);
      const pieces = order.map((p, idx) => ({ type: p.type, label: labels[idx] }));
      const canLabels = [];
      const cannotLabels = [];
      for (let i = 0; i < 5; i++) {
        if (['tri', 'rhom', 'trap'].includes(order[i].type)) {
          canLabels.push(labels[i]);
        } else {
          cannotLabels.push(labels[i]);
        }
      }

      const targetGrid = [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]];
      const askCannot = R.pick([true, false]);

      if (askCannot) {
        const correct = cannotLabels.join(', ');
        const wrongs = [];
        for (let i = 0; i < 5; i++) {
          for (let j = i + 1; j < 5; j++) {
            const s = labels[i] + ', ' + labels[j];
            if (s !== correct) wrongs.push(s);
          }
        }
        const ch = H.choices(R, correct, R.shuffle(wrongs));
        return {
          question: '한 가지 모양 조각만을 여러 번 사용하여 다음 정육각형을 겹치지 않게 빈틈없이 덮을 수 없는 모양 조각을 모두 고르세요.',
          figure: {
            tool: 'drawPatternBlockGridE149H',
            input: {
              mode: 'targetAndPieces',
              cols: 3,
              target: { gridPts: targetGrid, u: 34 },
              pieces
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '정육각형은 정삼각형 $6$개, 평행사변형 $3$개, 사다리꼴 $2$개로 빈틈없이 덮을 수 있으므로 덮을 수 없는 모양 조각은 ' + correct + '이다.'
        };
      } else {
        const correct = canLabels.join(', ');
        const wrongs = [];
        for (let i = 0; i < 5; i++) {
          for (let j = i + 1; j < 5; j++) {
            for (let k = j + 1; k < 5; k++) {
              const s = labels[i] + ', ' + labels[j] + ', ' + labels[k];
              if (s !== correct) wrongs.push(s);
            }
          }
        }
        const ch = H.choices(R, correct, R.shuffle(wrongs));
        return {
          question: '한 가지 모양 조각만을 여러 번 사용하여 다음 정육각형을 겹치지 않게 빈틈없이 덮을 수 있는 모양 조각을 모두 고르세요.',
          figure: {
            tool: 'drawPatternBlockGridE149H',
            input: {
              mode: 'targetAndPieces',
              cols: 3,
              target: { gridPts: targetGrid, u: 34 },
              pieces
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '정육각형을 빈틈없이 덮을 수 있는 모양 조각은 정삼각형, 평행사변형, 사다리꼴이므로 ' + correct + '이다.'
        };
      }
    }
  });

  // 묶음 13 (문항 19, 20, 21, 22, 3단계): 모양 조각을 여러 번 사용하여 큰 다각형(정육각형 등)을 채울 때 필요한 조각의 수
  T.push({
    id: 'w42613',
    name: '한 가지 모양 조각으로 도형을 채울 때 필요한 개수 (3단계)',
    pages: [19, 20, 21, 22],
    level: 3,
    gen(R) {
      const cases = [
        { uKind: 'tri', uName: '정삼각형', tKind: 'hex', tName: '정육각형', cols: 1, rows: 1, ans: 6 },
        { uKind: 'rhom', uName: '평행사변형', tKind: 'hex', tName: '정육각형', cols: 1, rows: 1, ans: 3 },
        { uKind: 'trap', uName: '사다리꼴', tKind: 'hex', tName: '정육각형', cols: 1, rows: 1, ans: 2 },
        { uKind: 'tri', uName: '정삼각형', tKind: 'trap', tName: '사다리꼴', cols: 1, rows: 1, ans: 3 },
        { uKind: 'tri', uName: '정삼각형', tKind: 'rhom', tName: '평행사변형', cols: 1, rows: 1, ans: 2 },
        { uKind: 'tri', uName: '정삼각형', tKind: 'elongHex', tName: '육각형', cols: 2, rows: 1, ans: 10 },
        { uKind: 'trap', uName: '사다리꼴', tKind: 'elongHex', tName: '육각형', cols: 2, rows: 1, ans: 2 },
        { uKind: 'rhom', uName: '평행사변형', tKind: 'para', tName: '평행사변형', cols: 2, rows: 1, ans: 2 },
        { uKind: 'tri', uName: '정삼각형', tKind: 'para', tName: '평행사변형', cols: 2, rows: 1, ans: 4 },
        { uKind: 'tri', uName: '정삼각형', tKind: 'para', tName: '평행사변형', cols: 3, rows: 1, ans: 6 },
        { uKind: 'rhom', uName: '평행사변형', tKind: 'para', tName: '평행사변형', cols: 3, rows: 1, ans: 3 },
        { uKind: 'tri', uName: '정삼각형', tKind: 'bigRhom', tName: '마름모', cols: 2, rows: 2, ans: 8 },
        { uKind: 'rhom', uName: '평행사변형', tKind: 'bigRhom', tName: '마름모', cols: 2, rows: 2, ans: 4 }
      ];
      const c = R.pick(cases);
      const color = R.pick(['초록', '파랑', '빨강', '노랑', '주황']);
      const targetKey = c.tKind === 'rhom' ? 'para' : c.tKind;
      const cols = c.tKind === 'rhom' ? 1 : c.cols;
      return {
        question: '왼쪽 모양 조각을 여러 번 사용하여 오른쪽 ' + c.tName + '을 겹치지 않게 빈틈없이 채우려고 합니다. 모양 조각이 모두 몇 개 필요한지 구하세요.',
        figure: {
          tool: 'drawPatternFillE149H',
          input: {
            mode: 'unitToTarget',
            unit: { kind: c.uKind, color },
            target: { kind: targetKey, cols, rows: c.rows }
          }
        },
        answer: c.ans,
        solution: '오른쪽 ' + c.tName + '을 빈틈없이 채우려면 왼쪽 ' + c.uName + ' 모양 조각이 모두 $' + c.ans + '$개 필요하다.'
      };
    }
  });

  // 묶음 14 (문항 23, 2단계): 정삼각형 모양 조각을 여러 번 사용하여 큰 정삼각형을 채울 때 필요한 조각의 수
  T.push({
    id: 'w42614',
    name: '정삼각형 모양 조각으로 큰 도형 채우기',
    pages: [23],
    level: 2,
    gen(R) {
      const variants = [
        {
          tName: '정삼각형',
          ans: 4,
          bogi: [{ type: 'tri', color: 'tri' }],
          targetGrid: [[0, -2], [0, 0], [-2, 0]]
        },
        {
          tName: '정삼각형',
          ans: 9,
          bogi: [{ type: 'tri', color: 'tri' }],
          targetGrid: [[0, -3], [0, 0], [-3, 0]]
        },
        {
          tName: '사다리꼴',
          ans: 3,
          bogi: [{ type: 'tri', color: 'tri' }],
          targetGrid: [[-1, 0], [0, 0], [1, 1], [-1, 1]]
        },
        {
          tName: '평행사변형',
          ans: 2,
          bogi: [{ type: 'tri', color: 'tri' }],
          targetGrid: [[0, 0], [1, 0], [0, 1], [-1, 1]]
        },
        {
          tName: '정육각형',
          ans: 6,
          bogi: [{ type: 'tri', color: 'tri' }],
          targetGrid: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]]
        },
        {
          tName: '평행사변형',
          ans: 4,
          bogi: [{ type: 'tri', color: 'tri' }],
          targetGrid: [[-1, 0], [1, 0], [0, 1], [-2, 1]]
        },
        {
          tName: '오각형',
          ans: 5,
          bogi: [{ type: 'tri', color: 'tri' }],
          targetGrid: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1]]
        }
      ];
      const v = R.pick(variants);
      return {
        question: '왼쪽 모양 조각을 여러 번 사용하여 오른쪽 ' + v.tName + '을 겹치지 않게 빈틈없이 채우려고 합니다. 모양 조각이 모두 몇 개 필요한지 구하세요.',
        figure: {
          tool: 'drawPatternFillE149H',
          input: {
            mode: 'bogiAndTarget',
            bogi: v.bogi,
            targetGrid: v.targetGrid,
            u: 30,
            layout: 'lr'
          }
        },
        answer: v.ans,
        solution: '오른쪽 ' + v.tName + '을 빈틈없이 채우려면 정삼각형 모양 조각이 모두 $' + v.ans + '$개 필요하다.'
      };
    }
  });

  // 묶음 15 (문항 24, 25, 4단계): 모양 조각으로 만든 모양에서 삼각형, 사각형, 육각형 개수 세기
  T.push({
    id: 'w42615',
    name: '모양을 만드는 데 사용한 다각형의 개수 세기',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const animals = [
        {
          name: '거북',
          tri: 2, quad: 7, hex: 1,
          pieces: [
            { type: 'hex', gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], color: 'hex' },
            { type: 'trap', gridPts: [[0, -2], [1, -2], [1, -1], [-1, -1]], color: 'trap' },
            { type: 'trap', gridPts: [[1, -1], [2, -1], [1, 0], [1, -1]], color: 'trap' },
            { type: 'trap', gridPts: [[-1, -1], [0, -1], [-1, 0], [-2, 0]], color: 'trap' },
            { type: 'rhom', gridPts: [[-2, 0], [-1, 0], [-1, 1], [-2, 1]], color: 'rhom' },
            { type: 'rhom', gridPts: [[1, 0], [2, 0], [1, 1], [0, 1]], color: 'rhom' },
            { type: 'thinRhom', cx: 52, cy: 12, rot: -30, color: 'thinRhom' },
            { type: 'tri', gridPts: [[-2, 0], [-2, 1], [-3, 1]], color: 'tri' },
            { type: 'sq', cx: -75, cy: 14, color: 'sq' },
            { type: 'tri', cx: -96, cy: 8, color: 'tri' }
          ]
        },
        {
          name: '오리',
          tri: 3, quad: 7, hex: 1,
          pieces: [
            { type: 'hex', gridPts: [[0, -2], [1, -2], [1, -1], [0, 0], [-1, 0], [-1, -1]], color: 'hex' },
            { type: 'tri', gridPts: [[-1, -1], [-1, 0], [-2, 0]], color: 'tri' },
            { type: 'rhom', gridPts: [[1, -2], [2, -2], [1, -1], [0, -1]], color: 'rhom' },
            { type: 'trap', gridPts: [[-1, 0], [0, 0], [1, 1], [-2, 1]], color: 'trap' },
            { type: 'trap', gridPts: [[0, 0], [2, 0], [1, 1], [0, 1]], color: 'trap' },
            { type: 'trap', gridPts: [[-2, 1], [1, 1], [0, 2], [-1, 2]], color: 'trap' },
            { type: 'trap', gridPts: [[1, 1], [2, 1], [2, 2], [0, 2]], color: 'trap' },
            { type: 'rhom', gridPts: [[2, 0], [3, 0], [2, 1], [1, 1]], color: 'rhom' },
            { type: 'rhom', gridPts: [[1, 1], [2, 1], [2, 2], [1, 2]], color: 'rhom' },
            { type: 'tri', gridPts: [[-1, 2], [0, 2], [-1, 3]], color: 'tri' },
            { type: 'tri', gridPts: [[1, 2], [2, 2], [1, 3]], color: 'tri' }
          ]
        },
        {
          name: '물고기',
          tri: 2, quad: 4, hex: 1,
          pieces: [
            { type: 'hex', gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], color: 'hex' },
            { type: 'trap', gridPts: [[0, -2], [1, -2], [1, -1], [-1, -1]], color: 'trap' },
            { type: 'trap', gridPts: [[-1, 1], [1, 1], [0, 2], [-1, 2]], color: 'trap' },
            { type: 'tri', gridPts: [[-1, 0], [-1, 1], [-2, 1]], color: 'tri' },
            { type: 'tri', gridPts: [[1, -1], [2, -1], [1, 0]], color: 'tri' },
            { type: 'rhom', gridPts: [[1, 0], [2, 0], [2, -1], [1, 0]], cx: 48, cy: -14, color: 'rhom' },
            { type: 'rhom', gridPts: [[1, 0], [2, 0], [1, 1], [0, 1]], cx: 48, cy: 14, color: 'rhom' }
          ]
        },
        {
          name: '로켓',
          tri: 3, quad: 3, hex: 2,
          pieces: [
            { type: 'hex', gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], color: 'hex' },
            { type: 'hex', gridPts: [[-1, 1], [0, 1], [0, 2], [-1, 3], [-2, 3], [-2, 2]], color: 'hex' },
            { type: 'trap', gridPts: [[0, -2], [1, -2], [1, -1], [-1, -1]], color: 'trap' },
            { type: 'tri', gridPts: [[1, -3], [1, -2], [0, -2]], color: 'tri' },
            { type: 'rhom', gridPts: [[0, 1], [1, 1], [0, 2], [-1, 2]], color: 'rhom' },
            { type: 'rhom', gridPts: [[-2, 1], [-1, 1], [-2, 2], [-3, 2]], color: 'rhom' },
            { type: 'tri', gridPts: [[-2, 3], [-1, 3], [-2, 4]], color: 'tri' },
            { type: 'tri', gridPts: [[-1, 3], [0, 2], [0, 3]], color: 'tri' }
          ]
        },
        {
          name: '강아지',
          tri: 2, quad: 5, hex: 1,
          pieces: [
            { type: 'hex', gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], color: 'hex' },
            { type: 'trap', gridPts: [[-1, 1], [0, 1], [1, 2], [-2, 2]], color: 'trap' },
            { type: 'trap', gridPts: [[0, 1], [2, 1], [1, 2], [0, 2]], color: 'trap' },
            { type: 'rhom', gridPts: [[-1, -1], [0, -1], [-1, 0], [-2, 0]], color: 'rhom' },
            { type: 'rhom', gridPts: [[-2, 2], [-1, 2], [-2, 3], [-3, 3]], color: 'rhom' },
            { type: 'rhom', gridPts: [[0, 2], [1, 2], [0, 3], [-1, 3]], color: 'rhom' },
            { type: 'tri', gridPts: [[1, -1], [2, -1], [1, 0]], color: 'tri' },
            { type: 'tri', gridPts: [[2, 0], [3, 0], [2, 1]], color: 'tri' }
          ]
        }
      ];

      const a = R.pick(animals);
      const correct = '㉠ ' + a.tri + ', ㉡ ' + a.quad + ', ㉢ ' + a.hex;
      const wrongs = [
        '㉠ ' + (a.tri + 1) + ', ㉡ ' + a.quad + ', ㉢ ' + a.hex,
        '㉠ ' + a.tri + ', ㉡ ' + (a.quad - 1) + ', ㉢ ' + a.hex,
        '㉠ ' + a.tri + ', ㉡ ' + (a.quad + 1) + ', ㉢ ' + a.hex,
        '㉠ ' + a.quad + ', ㉡ ' + a.tri + ', ㉢ ' + a.hex,
        '㉠ ' + a.tri + ', ㉡ ' + a.quad + ', ㉢ ' + (a.hex + 1),
        '㉠ ' + (a.tri + 1) + ', ㉡ ' + (a.quad - 1) + ', ㉢ ' + a.hex
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: a.name + ' 모양을 만드는 데 사용한 다각형은 삼각형 ㉠개, 사각형 ㉡개, 육각형 ㉢개입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPatternCompositeE149H',
          input: { groups: [{ u: 22, pieces: a.pieces }] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: a.name + ' 모양을 만드는 데 사용한 삼각형은 $' + a.tri + '$개, 사각형은 $' + a.quad + '$개, 육각형은 $' + a.hex + '$개이다.'
      };
    }
  });

  // 묶음 17 (문항 30, 4단계): 주어진 모양 조각을 모두 사용하여 채울 수 있는 모양 찾기
  T.push({
    id: 'w42616',
    name: '주어진 모양 조각을 모두 사용하여 채울 수 있는 모양 고르기',
    pages: [30],
    level: 4,
    gen(R) {
      const scenarios = [
        {
          pieces: ['hex', 'rhom'],
          pNames: '정육각형과 평행사변형',
          canTarget: 'elongHex',
          cannotTarget: 'hex',
          sol: '길쭉한 육각형 모양은 정육각형 $1$개와 평행사변형 $2$개로 채울 수 있지만, 정육각형 모양은 두 조각을 모두 사용하여 채울 수 없다.'
        },
        {
          pieces: ['trap', 'tri'],
          pNames: '사다리꼴과 정삼각형',
          canTarget: 'hex',
          cannotTarget: 'para',
          sol: '정육각형 모양은 사다리꼴 $1$개와 정삼각형 $3$개로 채울 수 있다.'
        },
        {
          pieces: ['hex', 'tri'],
          pNames: '정육각형과 정삼각형',
          canTarget: 'bigTrap',
          cannotTarget: 'hex',
          sol: '큰 사다리꼴 모양은 정육각형 $1$개와 정삼각형 $3$개로 채울 수 있다.'
        },
        {
          pieces: ['rhom', 'tri'],
          pNames: '평행사변형과 정삼각형',
          canTarget: 'bigTrap',
          cannotTarget: 'hex',
          sol: '사다리꼴 모양은 평행사변형과 정삼각형 조각을 모두 사용하여 채울 수 있다.'
        },
        {
          pieces: ['hex', 'trap'],
          pNames: '정육각형과 사다리꼴',
          canTarget: 'pentHouse',
          cannotTarget: 'hex',
          sol: '오각형 모양은 정육각형 $1$개와 사다리꼴 $1$개를 이어 붙여 채울 수 있다.'
        }
      ];

      const sc = R.pick(scenarios);
      const swap = R.pick([false, true]);
      const targets = swap
        ? [{ label: '가', kind: sc.cannotTarget }, { label: '나', kind: sc.canTarget }]
        : [{ label: '가', kind: sc.canTarget }, { label: '나', kind: sc.cannotTarget }];
      const ansLabel = swap ? '나' : '가';
      const otherLabel = swap ? '가' : '나';
      const correct = ansLabel;
      const wrongs = [otherLabel, '가, 나', '없음', '알 수 없음'];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '주어진 모양 조각을 모두 사용하여 채울 수 있는 모양의 기호를 고르세요. (단, 같은 모양 조각을 여러 개 사용할 수 있습니다.)',
        figure: {
          tool: 'drawPatternTargetsW426',
          input: {
            pieces: sc.pieces,
            targets
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sc.sol + ' 따라서 정답은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 18 (문항 31, 4단계): 모양 조각 중 한 가지로 큰 모양을 채울 때 각각 몇 개씩 필요한지 구하기
  T.push({
    id: 'w42617',
    name: '한 가지 모양 조각으로 큰 모양을 채울 때 필요한 조각의 수 비교하기',
    pages: [31],
    level: 4,
    gen(R) {
      // 큰 모양의 단위(정삼각형 기준 개수):
      // 1) 큰 정육각형 (한 변 = 2u): 정삼각형 24개, 평행사변형 12개, 사다리꼴 8개, 정육각형 4개
      // 2) 보통 정육각형 (한 변 = 1u): 정삼각형 6개, 평행사변형 3개, 사다리꼴 2개, 정육각형 1개
      // 3) 큰 사다리꼴 (윗변 1u, 아랫변 2u, 높이 1): 정삼각형 3개, 사다리꼴 1개
      // 4) 큰 정삼각형 (한 변 = 2u): 정삼각형 4개
      // 5) 두 정육각형 이어 붙인 모양 (정삼각형 12개): 정삼각형 12개, 평행사변형 6개, 사다리꼴 4개, 정육각형 2개
      const targets = [
        {
          name: '큰 정육각형',
          triCount: 24,
          gridPts: [[0, -2], [2, -2], [2, 0], [0, 2], [-2, 2], [-2, 0]],
          u: 30,
          counts: { tri: 24, rhom: 12, trap: 8 }
        },
        {
          name: '정육각형',
          triCount: 6,
          gridPts: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]],
          u: 30,
          counts: { tri: 6, rhom: 3, trap: 2, hex: 1 }
        },
        {
          name: '큰 평행사변형',
          triCount: 12,
          gridPts: [[-1, -1], [2, -1], [0, 1], [-3, 1]],
          u: 30,
          counts: { tri: 12, rhom: 6, trap: 4 }
        },
        {
          name: '큰 사다리꼴',
          triCount: 12,
          gridPts: [[0, -1], [2, -1], [2, 1], [-2, 1]],
          u: 30,
          counts: { tri: 12, trap: 4 }
        }
      ];

      const t = R.pick(targets);
      const allPieces = [
        { type: 'tri', label: '가', name: '정삼각형' },
        { type: 'rhom', label: '나', name: '평행사변형' },
        { type: 'trap', label: '다', name: '사다리꼴' },
        { type: 'hex', label: '라', name: '정육각형' },
        { type: 'sq', label: '마', name: '정사각형' },
        { type: 'thinRhom', label: '바', name: '마름모' }
      ];

      const availKeys = Object.keys(t.counts);
      const pickedKeys = R.sample(availKeys, 2);
      const p1 = allPieces.find(p => p.type === pickedKeys[0]);
      const p2 = allPieces.find(p => p.type === pickedKeys[1]);
      const c1 = t.counts[p1.type];
      const c2 = t.counts[p2.type];

      const correct = p1.label + ': ' + c1 + '개, ' + p2.label + ': ' + c2 + '개';
      const wrongs = [
        p1.label + ': ' + c2 + '개, ' + p2.label + ': ' + c1 + '개',
        p1.label + ': ' + (c1 + 2) + '개, ' + p2.label + ': ' + c2 + '개',
        p1.label + ': ' + c1 + '개, ' + p2.label + ': ' + (c2 + 2) + '개',
        p1.label + ': ' + (c1 / 2 >= 1 && c1 % 2 === 0 ? c1 / 2 : c1 + 4) + '개, ' + p2.label + ': ' + (c2 + 1) + '개',
        p1.label + ': ' + (c1 + 6) + '개, ' + p2.label + ': ' + (c2 + 3) + '개'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '모양 조각 중 한 가지 모양 조각만으로 다음 모양을 빈틈없이 채우려고 합니다. ' + p1.label + ' 조각과 ' + p2.label + ' 조각은 각각 몇 개씩 필요한지 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPatternBlockGridE149H',
          input: {
            mode: 'targetAndPieces',
            cols: 3,
            target: { gridPts: t.gridPts, u: t.u },
            pieces: allPieces.map(p => ({ type: p.type, label: p.label }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '주어진 모양을 한 가지 모양 조각으로 채우려면 ' + p1.label + '(' + p1.name + ') 조각은 $' + c1 + '$개, ' + p2.label + '(' + p2.name + ') 조각은 $' + c2 + '$개 필요하다.'
      };
    }
  });

  // 묶음 19 (문항 32, 4단계): 사다리꼴/평행사변형 모양 조각을 여러 번 사용하여 큰 정삼각형/다각형을 채울 때 필요한 조각의 수
  T.push({
    id: 'w42618',
    name: '사다리꼴이나 평행사변형 조각으로 큰 도형 채우기',
    pages: [32],
    level: 4,
    gen(R) {
      const variants = [
        {
          uType: 'trap', uName: '사다리꼴', tName: '정삼각형', ans: 3,
          targetGrid: [[0, -3], [0, 0], [-3, 0]], u: 24
        },
        {
          uType: 'trap', uName: '사다리꼴', tName: '사다리꼴', ans: 4,
          targetGrid: [[-1, -1], [1, -1], [2, 1], [-2, 1]], u: 24
        },
        {
          uType: 'rhom', uName: '평행사변형', tName: '정육각형', ans: 3,
          targetGrid: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], u: 30
        },
        {
          uType: 'trap', uName: '사다리꼴', tName: '정육각형', ans: 2,
          targetGrid: [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]], u: 30
        },
        {
          uType: 'rhom', uName: '평행사변형', tName: '사다리꼴', ans: 6,
          targetGrid: [[-1, -1], [1, -1], [2, 1], [-2, 1]], u: 24
        },
        {
          uType: 'trap', uName: '사다리꼴', tName: '정육각형', ans: 8,
          targetGrid: [[0, -2], [2, -2], [2, 0], [0, 2], [-2, 2], [-2, 0]], u: 18
        },
        {
          uType: 'rhom', uName: '평행사변형', tName: '정육각형', ans: 12,
          targetGrid: [[0, -2], [2, -2], [2, 0], [0, 2], [-2, 2], [-2, 0]], u: 18
        }
      ];
      const v = R.pick(variants);
      return {
        question: '왼쪽 모양 조각을 여러 번 사용하여 오른쪽 ' + v.tName + '을 겹치지 않게 빈틈없이 채우려고 합니다. 모양 조각이 모두 몇 개 필요한지 구하세요.',
        figure: {
          tool: 'drawPatternFillE149H',
          input: {
            mode: 'bogiAndTarget',
            bogi: [{ type: v.uType, color: v.uType }],
            targetGrid: v.targetGrid,
            u: v.u,
            layout: 'lr'
          }
        },
        answer: v.ans,
        solution: '오른쪽 ' + v.tName + '을 빈틈없이 채우려면 왼쪽 ' + v.uName + ' 모양 조각이 모두 $' + v.ans + '$개 필요하다.'
      };
    }
  });

  return {
    unit: 'w426',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w426',e)}}
