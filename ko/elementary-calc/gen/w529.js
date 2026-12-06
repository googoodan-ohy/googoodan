// ---- w529
if(!CALLS['w529']){CALLS['w529']=1;try{
REGISTER((function (H) {
  const T = [];
  const polyEq = (a, b) => { if (a.length !== b.length) return false; const rb = b.slice().reverse(); for (const x of [b, rb]) for (let sh = 0; sh < a.length; sh++) { if (a.every((p, i) => p[0] === x[(i + sh) % a.length][0] && p[1] === x[(i + sh) % a.length][1])) return true; } return false; };
  const fixWrongs = (correct, ws, cols, rows) => {
    const have = [correct], out = [];
    for (const w of ws) {
      let cand = w;
      if (have.some((x) => polyEq(x, cand))) {
        let found = null;
        for (let k = 1; k < w.length - 1 && !found; k++) for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]]) {
          const n = w.map((p, i) => (i === k ? [p[0] + dc, p[1] + dr] : p));
          if (n[k][0] < 1 || n[k][0] > cols - 1 || n[k][1] < 1 || n[k][1] > rows - 1) continue;
          if (have.some((x) => polyEq(x, n))) continue;
          found = n; break;
        }
        cand = found || w;
      }
      have.push(cand); out.push(cand);
    }
    return out;
  };

  // 묶음 1: 번호 1, 2, 3, 4, 5 (2단계) - 모눈 위 선대칭도형(수직/수평 대칭축) 완성하기
  T.push({
    id: 'w52901',
    name: '선대칭도형 완성하기 (수직·수평 대칭축)',
    pages: [1, 2, 3, 4, 5],
    level: 2,
    gen(R) {
      const isVert = R.int(0, 3) !== 0;
      const cols = 8, rows = 6;
      let axis, halfPts, fullCorrect, wrongs;

      if (isVert) {
        const ax = 4;
        axis = { p1: [ax, 0], p2: [ax, rows] };
        const templates = [
          [[ax, 1], [1, 2], [2, 4], [ax, 5]],
          [[ax, 1], [2, 1], [1, 4], [ax, 5]],
          [[ax, 1], [1, 3], [2, 5], [ax, 5]],
          [[ax, 1], [2, 2], [1, 4], [3, 5], [ax, 5]],
          [[ax, 1], [1, 2], [2, 3], [1, 5], [ax, 5]],
          [[ax, 1], [3, 2], [1, 3], [2, 5], [ax, 5]],
          [[ax, 1], [1, 1], [2, 3], [1, 5], [ax, 4]],
          [[ax, 2], [2, 1], [1, 4], [3, 5], [ax, 4]],
          [[ax, 1], [2, 2], [1, 5], [ax, 4]],
          [[ax, 2], [1, 1], [2, 4], [ax, 5]]
        ];
        halfPts = R.pick(templates);
        const ref = (pts) => pts.map(([c, r]) => [2 * ax - c, r]);
        const rightCorrect = ref(halfPts.slice(1, -1)).reverse();
        fullCorrect = [...halfPts, ...rightCorrect];

        const w1 = [...halfPts, ...ref(halfPts.slice(1, -1))];
        const w2 = [...halfPts, ...rightCorrect.map(([c, r]) => [c, rows - r])];
        const w3 = [...halfPts, ...rightCorrect.map(([c, r]) => [Math.min(cols - 1, c + 1), r])];
        const w4 = [...halfPts, ...rightCorrect.map(([c, r], i) => [c, i === 0 ? Math.min(rows - 1, r + 1) : r])];
        wrongs = [w1, w2, w3, w4];
      } else {
        const ay = 3;
        axis = { p1: [0, ay], p2: [cols, ay] };
        const templates = [
          [[2, ay], [1, 5], [5, 4], [6, 5], [6, ay]],
          [[1, ay], [2, 5], [4, 4], [7, 5], [6, ay]],
          [[2, ay], [1, 4], [4, 5], [7, 4], [6, ay]],
          [[1, ay], [3, 5], [5, 4], [7, 5], [7, ay]],
          [[2, ay], [2, 5], [5, 4], [7, 5], [6, ay]]
        ];
        halfPts = R.pick(templates);
        const ref = (pts) => pts.map(([c, r]) => [c, 2 * ay - r]);
        const topCorrect = ref(halfPts.slice(1, -1)).reverse();
        fullCorrect = [...halfPts, ...topCorrect];

        const w1 = [...halfPts, ...ref(halfPts.slice(1, -1))];
        const w2 = [...halfPts, ...topCorrect.map(([c, r]) => [cols - c, r])];
        const w3 = [...halfPts, ...topCorrect.map(([c, r], i) => [i === 0 ? Math.max(1, c - 1) : c, r])];
        const w4 = [...halfPts, ...topCorrect.map(([c, r], i) => [c, i === 1 ? Math.max(1, r - 1) : r])];
        wrongs = [w1, w2, w3, w4];
      }

      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const allPolys = [fullCorrect, ...fixWrongs(fullCorrect, wrongs, cols, rows)];
      const choiceSpecs = order.map((idx) => ({
        axis,
        polys: [{ pts: allPolys[idx], fill: '#f4f8ff' }]
      }));
      const ansIdx = order.indexOf(0);
      const ansLabel = labels[ansIdx];

      return {
        question: '선대칭도형이 되도록 그림을 완성했을 때 만들어지는 도형을 고르세요.',
        figure: {
          tool: 'drawSymGridE187H',
          input: {
            mode: 'completeChoices5',
            cols,
            rows,
            cell: 16,
            prompt: {
              axis,
              polylines: [{ pts: halfPts }]
            },
            choices: choiceSpecs
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `대칭축을 중심으로 각 점의 대응점을 찾아 차례로 이으면 완성되는 선대칭도형은 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 2: 번호 6 (3단계) - 모눈 위 선대칭도형(대각선 대칭축) 완성하기
  T.push({
    id: 'w52902',
    name: '선대칭도형 완성하기 (대각선 대칭축)',
    pages: [6],
    level: 3,
    gen(R) {
      const n = 6;
      const axis = { p1: [0, n], p2: [n, 0] };
      // reflection across c + r = n is (c, r) -> (n - r, n - c)
      const refPt = ([c, r]) => [n - r, n - c];
      const templates = [
        [[1, 5], [1, 3], [2, 3], [2, 1], [4, 1], [4, 2]],
        [[1, 5], [1, 2], [3, 1], [4, 2]],
        [[1, 5], [2, 3], [1, 2], [3, 1], [4, 2]],
        [[1, 5], [1, 3], [3, 2], [3, 1], [5, 1]],
        [[2, 4], [1, 3], [2, 1], [4, 1], [4, 2]],
        [[1, 5], [2, 4], [1, 2], [3, 1], [5, 1]],
        [[1, 5], [1, 4], [2, 3], [2, 1], [4, 2]],
        [[2, 4], [1, 2], [3, 2], [3, 1], [5, 1]]
      ];
      const halfPts = R.pick(templates);
      const inner = halfPts.slice(1, -1);
      const otherCorrect = inner.map(refPt).reverse();
      const fullCorrect = [...halfPts, ...otherCorrect];

      const w1 = [...halfPts, ...inner.map(refPt)];
      const w2 = [...halfPts, ...otherCorrect.map(([c, r], i) => [i === 0 ? Math.min(n - 1, c + 1) : c, r])];
      const w3 = [...halfPts, ...otherCorrect.map(([c, r], i) => [c, i === 1 ? Math.max(1, r - 1) : r])];
      const w4 = [...halfPts, ...otherCorrect.map(([c, r]) => [c, n - r])];
      const allPolys = [fullCorrect, ...fixWrongs(fullCorrect, [w1, w2, w3, w4], typeof cols !== 'undefined' ? cols : n, typeof rows !== 'undefined' ? rows : n)];

      const order = R.shuffle([0, 1, 2, 3, 4]);
      const choiceSpecs = order.map((idx) => ({
        axis,
        polys: [{ pts: allPolys[idx], fill: '#f4f8ff' }]
      }));
      const ansIdx = order.indexOf(0);

      return {
        question: '선대칭도형이 되도록 그림을 완성했을 때 만들어지는 도형을 고르세요.',
        figure: {
          tool: 'drawSymGridE187H',
          input: {
            mode: 'completeChoices5',
            cols: n,
            rows: n,
            cell: 18,
            prompt: {
              axis,
              polylines: [{ pts: halfPts }]
            },
            choices: choiceSpecs
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `대각선 대칭축에 수직인 선을 그어 같은 거리에 있는 대응점을 찾아 이으면 ${['①', '②', '③', '④', '⑤'][ansIdx]}이 된다.`
      };
    }
  });

  // 묶음 3: 번호 7, 8 (4단계) - 평행사변형으로 만든 선대칭도형의 둘레 구하기
  T.push({
    id: 'w52903',
    name: '선대칭도형을 완성했을 때의 둘레 구하기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const sideVert = R.int(4, 12);
      const sideSlant = R.int(5, 14);
      const nameSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다', '라'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['ㄱ', 'ㅁ', 'ㅂ', 'ㄴ']
      ];
      const [p1, p2, p3, p4] = R.pick(nameSets);
      const perim = 2 * (sideVert + 2 * sideSlant);

      return {
        question: `선분 ${p1}${p2}${H.josa(p2, '을를')} 대칭축으로 하는 선대칭도형을 완성하려고 합니다. 사각형 ${p1}${p2}${p3}${p4}${H.josa(p4, '이가')} 평행사변형일 때 완성할 선대칭도형의 둘레는 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawSymGeoE187H',
          input: {
            w: 280,
            h: 190,
            polys: [{ pts: [[100, 55], [100, 145], [185, 125], [185, 35]], fill: '#ffffff' }],
            lines: [{ p1: [100, 20], p2: [100, 175], color: '#d63384', sw: 2.5 }],
            pts: [
              { x: 100, y: 55, label: p1, pos: 'left' },
              { x: 100, y: 145, label: p2, pos: 'left' },
              { x: 185, y: 125, label: p3, pos: 'bottom' },
              { x: 185, y: 35, label: p4, pos: 'top' }
            ],
            dims: [
              { p1: [185, 35], p2: [185, 125], label: `${sideVert} cm`, side: 'right', offset: 18 },
              { p1: [100, 145], p2: [185, 125], label: `${sideSlant} cm`, side: 'right', offset: 18 }
            ]
          }
        },
        answer: perim,
        solution: `평행사변형은 마주 보는 변의 길이가 같고, 선대칭도형에서 대응변의 길이가 같으므로 완성한 선대칭도형의 둘레는 $${sideVert} \\times 2 + ${sideSlant} \\times 4 = ${perim}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 4: 번호 9, 10, 11, 12 (4단계) - 점대칭도형 고르기 / 아닌 것 고르기
  T.push({
    id: 'w52904',
    name: '점대칭도형 찾기',
    pages: [9, 10, 11, 12],
    level: 4,
    gen(R) {
      const pointSymPool = ['para', 'sSemi', 'rect', 'sq', 'rhom', 'reg6', 'reg8', 'oval', 'circle', 'dArrow', 'sStep', 'zStep'];
      const notPointSymPool = ['rightTri', 'rightTrap', 'isoTrap', 'semi', 'isoTri', 'equiTri', 'reg5', 'dart', 'mShape', 'house', 'chevron', 'star5'];

      const mode = R.int(0, 2); // 0: 점대칭도형 1개 고르기, 1: 점대칭도형이 아닌 것 1개 고르기, 2: 가~마 중 점대칭도형 모두 고르기
      const circNums = ['①', '②', '③', '④', '⑤'];

      if (mode === 0) {
        const good = R.pick(pointSymPool);
        const bads = R.sample(notPointSymPool, 4);
        const all = R.shuffle([good, ...bads]);
        const ansIdx = all.indexOf(good);
        return {
          question: '다음 중 점대칭도형을 고르세요.',
          figure: {
            tool: 'drawSymChoicesE186H',
            input: {
              cols: 3,
              items: all.map((k, i) => ({ label: circNums[i], kind: k }))
            }
          },
          choices: circNums,
          answer: ansIdx + 1,
          solution: `도형을 어떤 점을 중심으로 $180^\\circ$ 돌렸을 때 처음 도형과 완전히 겹치는 점대칭도형은 ${circNums[ansIdx]}이다.`
        };
      } else if (mode === 1) {
        const bad = R.pick(notPointSymPool);
        const goods = R.sample(pointSymPool, 4);
        const all = R.shuffle([bad, ...goods]);
        const ansIdx = all.indexOf(bad);
        return {
          question: '다음 중 점대칭도형이 아닌 것을 고르세요.',
          figure: {
            tool: 'drawSymChoicesE186H',
            input: {
              cols: 3,
              items: all.map((k, i) => ({ label: circNums[i], kind: k }))
            }
          },
          choices: circNums,
          answer: ansIdx + 1,
          solution: `${circNums[ansIdx]}은 $180^\\circ$ 돌렸을 때 처음 도형과 완전히 겹치지 않으므로 점대칭도형이 아니다.`
        };
      } else {
        const labels = ['가', '나', '다', '라', '마'];
        const askGood = R.int(0, 1) === 0;
        const goods = R.sample(pointSymPool, 2);
        const bads = R.sample(notPointSymPool, 3);
        const combined = R.shuffle([
          { k: goods[0], isGood: true },
          { k: goods[1], isGood: true },
          { k: bads[0], isGood: false },
          { k: bads[1], isGood: false },
          { k: bads[2], isGood: false }
        ]);
        const goodLabels = [];
        const badLabels = [];
        combined.forEach((item, i) => {
          if (item.isGood) goodLabels.push(labels[i]);
          else badLabels.push(labels[i]);
        });
        const correctPair = askGood ? goodLabels.join(', ') : badLabels.slice(0, 2).join(', ');
        // For "all", ensure exactly 2 answers
        let itemsArr, targetLabels;
        if (askGood) {
          itemsArr = combined;
          targetLabels = goodLabels;
        } else {
          const g3 = R.sample(pointSymPool, 3);
          const b2 = R.sample(notPointSymPool, 2);
          itemsArr = R.shuffle([
            { k: g3[0], isGood: true },
            { k: g3[1], isGood: true },
            { k: g3[2], isGood: true },
            { k: b2[0], isGood: false },
            { k: b2[1], isGood: false }
          ]);
          targetLabels = [];
          itemsArr.forEach((it, i) => { if (!it.isGood) targetLabels.push(labels[i]); });
        }
        const correctStr = targetLabels.join(', ');
        const allPairs = [];
        for (let i = 0; i < 5; i++) {
          for (let j = i + 1; j < 5; j++) {
            const s = `${labels[i]}, ${labels[j]}`;
            if (s !== correctStr) allPairs.push(s);
          }
        }
        const ch = H.choices(R, correctStr, R.sample(allPairs, 5));
        return {
          question: askGood
            ? '다음 중 점대칭도형을 모두 찾아 바르게 짝 지은 것을 고르세요.'
            : '다음 중 점대칭도형이 아닌 것을 모두 찾아 바르게 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawSymChoicesE186H',
            input: {
              cols: 3,
              items: itemsArr.map((it, i) => ({ label: labels[i], kind: it.k }))
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: askGood
            ? `$180^\\circ$ 돌렸을 때 처음 도형과 완전히 겹치는 점대칭도형은 ${correctStr}이다.`
            : `$180^\\circ$ 돌렸을 때 처음 도형과 완전히 겹치지 않는 도형은 ${correctStr}이다.`
        };
      }
    }
  });

  // 묶음 5: 번호 13, 14 (2단계) - 점대칭도형에서 대칭의 중심 찾기
  T.push({
    id: 'w52905',
    name: '점대칭도형에서 대칭의 중심 찾기 (2단계)',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const templates = [
        // 0: 바람개비 화살표 모양 (13번)
        {
          polys: [{ pts: [[60, 95], [125, 30], [125, 68], [215, 68], [245, 95], [180, 160], [180, 122], [90, 122]], fill: '#ffffff' }],
          center: [152.5, 95],
          others: [[152.5, 68], [105, 95], [195, 95], [180, 122]]
        },
        // 1: 원 안의 정사각형 (14번)
        {
          circles: [{ c: [150, 95], r: 65, fill: '#ffffff' }],
          polys: [{ pts: [[104, 49], [196, 49], [196, 141], [104, 141]], fill: 'none' }],
          center: [150, 95],
          others: [[104, 49], [104, 141], [196, 141], [196, 49]]
        },
        // 2: 평행사변형
        {
          polys: [{ pts: [[90, 45], [230, 45], [190, 145], [50, 145]], fill: '#ffffff' }],
          center: [140, 95],
          others: [[90, 45], [140, 65], [110, 95], [190, 145]]
        },
        // 3: 모래시계형 육각형
        {
          polys: [{ pts: [[80, 35], [220, 35], [190, 95], [220, 155], [80, 155], [110, 95]], fill: '#ffffff' }],
          center: [150, 95],
          others: [[80, 35], [110, 95], [190, 95], [150, 130]]
        },
        // 4: 점대칭 육각형
        {
          polys: [{ pts: [[80, 40], [180, 40], [220, 80], [220, 150], [120, 150], [80, 110]], fill: '#ffffff' }],
          center: [150, 95],
          others: [[80, 40], [120, 150], [175, 115], [220, 80]]
        }
      ];

      const tpl = R.pick(templates);
      const circNums = ['①', '②', '③', '④', '⑤'];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const allPts = [tpl.center, ...tpl.others];
      const dots = order.map((idx, i) => ({
        x: allPts[idx][0],
        y: allPts[idx][1],
        label: circNums[i],
        pos: allPts[idx][1] < 70 ? 'top' : 'bottom'
      }));
      const ansIdx = order.indexOf(0);

      return {
        question: '다음 점대칭도형에서 대칭의 중심을 고르세요.',
        figure: {
          tool: 'drawSymGeoE187H',
          input: {
            w: 300,
            h: 190,
            circles: tpl.circles || [],
            polys: tpl.polys || [],
            dots
          }
        },
        choices: circNums,
        answer: ansIdx + 1,
        solution: `대응점을 이은 선분의 한가운데에 있는 점인 ${circNums[ansIdx]}이 대칭의 중심이다.`
      };
    }
  });

  // 묶음 6: 번호 15 (4단계) - 점대칭도형인 무늬의 개수 구하기
  T.push({
    id: 'w52906',
    name: '점대칭도형인 무늬의 개수 구하기',
    pages: [15],
    level: 4,
    gen(R) {
      const pointSymPool = ['sSemi', 'reg6', 'reg8', 'dArrow', 'sStep', 'zStep', 'circleInSq', 'sqInCircle', 'rectInCircle', 'circleInOct', 'ovalInRect', 'paraInCircle', 'lotus6', 'lotus8'];
      const notPointSymPool = ['semi', 'reg5', 'dart', 'mShape', 'house', 'chevron', 'star5', 'triInSq', 'circleInTri', 'lotusHalf', 'lotusWave', 'lotus3'];

      const total = R.pick([4, 6]);
      const ansCount = R.int(1, total - 1);
      const goods = R.sample(pointSymPool, ansCount);
      const bads = R.sample(notPointSymPool, total - ansCount);
      const all = R.shuffle([
        ...goods.map(k => ({ k, good: true })),
        ...bads.map(k => ({ k, good: false }))
      ]);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'].slice(0, total);
      const goodLabels = [];
      all.forEach((it, i) => { if (it.good) goodLabels.push(labels[i]); });

      return {
        question: '다음 중 점대칭도형인 무늬는 모두 몇 개인지 구하세요.',
        figure: {
          tool: 'drawSymChoicesE186H',
          input: {
            cols: total <= 4 ? 4 : 3,
            boxed: true,
            items: all.map((it, i) => ({ label: labels[i], kind: it.k }))
          }
        },
        answer: ansCount,
        solution: `점대칭도형인 무늬는 ${goodLabels.join(', ')}${H.josa(goodLabels[goodLabels.length - 1], '으로')} 모두 $${ansCount}$개이다.`
      };
    }
  });

  // 묶음 7: 번호 16, 17, 18 (3단계) - 점대칭도형인 알파벳 고르기
  T.push({
    id: 'w52907',
    name: '점대칭도형인 알파벳 고르기',
    pages: [16, 17, 18],
    level: 3,
    gen(R) {
      const pointLetters = ['H', 'N', 'O', 'S', 'Z'];
      const nonPointLetters = ['A', 'D', 'E', 'F', 'G', 'M', 'T'];
      const askPoint = R.int(0, 3) !== 0; // mostly ask which IS point-symmetric
      const circNums = ['①', '②', '③', '④', '⑤'];

      if (askPoint) {
        const good = R.pick(pointLetters);
        const bads = R.sample(nonPointLetters, 4);
        const items = R.shuffle([good, ...bads]);
        const ansIdx = items.indexOf(good);
        return {
          question: '다음 중 점대칭도형인 알파벳을 고르세요.',
          figure: {
            tool: 'drawSymSymbolE186H',
            input: { mode: 'letters5', items }
          },
          choices: circNums,
          answer: ansIdx + 1,
          solution: `$180^\\circ$ 돌렸을 때 처음 글자와 완전히 겹치는 점대칭도형은 ${circNums[ansIdx]} ${good}이다.`
        };
      } else {
        const bad = R.pick(nonPointLetters);
        const goods = R.sample(pointLetters, 4);
        const items = R.shuffle([bad, ...goods]);
        const ansIdx = items.indexOf(bad);
        return {
          question: '다음 중 점대칭도형이 아닌 알파벳을 고르세요.',
          figure: {
            tool: 'drawSymSymbolE186H',
            input: { mode: 'letters5', items }
          },
          choices: circNums,
          answer: ansIdx + 1,
          solution: `${circNums[ansIdx]} ${bad}${H.josa(bad, '은는')} $180^\\circ$ 돌렸을 때 처음과 완전히 겹치지 않으므로 점대칭도형이 아니다.`
        };
      }
    }
  });

  // 묶음 8: 번호 19 (4단계) - 글자 상자에서 점대칭도형의 개수 구하기
  T.push({
    id: 'w52908',
    name: '점대칭도형인 글자의 개수 구하기',
    pages: [19],
    level: 4,
    gen(R) {
      const pointPool = ['H', 'I', 'N', 'O', 'S', 'X', 'Z'];
      const nonPointPool = ['A', 'B', 'C', 'D', 'E', 'K', 'M', 'T', 'U', 'V', 'W', 'Y'];
      const useWordMode = R.int(0, 1) === 0;

      if (useWordMode) {
        const len = R.pick([4, 5, 6]);
        const ansCount = R.int(1, len - 1);
        const goods = R.sample(pointPool, ansCount);
        const bads = R.sample(nonPointPool, len - ansCount);
        const letters = R.shuffle([...goods, ...bads]);
        const word = letters.join('');
        const goodInOrder = letters.filter(c => pointPool.includes(c));
        return {
          question: '다음 글자 중에서 점대칭도형은 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawSymChoicesE187H',
            input: { mode: 'wordBox', word }
          },
          answer: ansCount,
          solution: `점대칭도형인 글자는 ${goodInOrder.join(', ')}${H.josa(goodInOrder[goodInOrder.length - 1], '으로')} 모두 $${ansCount}$개이다.`
        };
      } else {
        const ansCount = R.int(1, 5);
        const goods = R.sample(pointPool, ansCount);
        const bads = R.sample(nonPointPool, 6 - ansCount);
        const items = R.shuffle([...goods, ...bads]);
        const goodInOrder = items.filter(c => pointPool.includes(c));
        return {
          question: '다음 글자 중에서 점대칭도형은 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawSymChoicesE187H',
            input: { mode: 'letterBox6', items }
          },
          answer: ansCount,
          solution: `점대칭도형인 글자는 ${goodInOrder.join(', ')}${H.josa(goodInOrder[goodInOrder.length - 1], '으로')} 모두 $${ansCount}$개이다.`
        };
      }
    }
  });

  // 묶음 9: 번호 20 (4단계) - 한글 자음 또는 숫자 중 점대칭도형의 개수 구하기
  T.push({
    id: 'w52909',
    name: '점대칭도형인 자음·숫자의 개수 구하기',
    pages: [20],
    level: 4,
    gen(R) {
      const useHangul = R.int(0, 1) === 0;
      if (useHangul) {
        const pointCons = ['ㄹ', 'ㅁ', 'ㅇ'];
        const nonPointCons = ['ㄷ', 'ㅂ', 'ㅎ'];
        const ansCount = R.int(2, 3);
        const goods = R.sample(pointCons, ansCount);
        const bads = R.sample(nonPointCons, 5 - ansCount);
        const items = R.shuffle([...goods, ...bads]);
        const goodInOrder = items.filter(c => pointCons.includes(c));
        return {
          question: '다음 중에서 점대칭도형인 자음은 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawSymSymbolE186H',
            input: { mode: 'hangul5', items }
          },
          answer: ansCount,
          solution: `점대칭도형인 자음은 ${goodInOrder.join(', ')}${H.josa(goodInOrder[goodInOrder.length - 1], '으로')} 모두 $${ansCount}$개이다.`
        };
      } else {
        // 7세그먼트 숫자: 점대칭인 숫자는 0, 1(오른쪽 세로선이라 점대칭 아님 - 7세그먼트에서 점대칭은 0, 2, 5, 8)
        // 혼동 없도록 확실한 0, 8만 점대칭 후보로 쓰고 비대칭은 3, 4, 6, 7, 9 사용
        const pointDigits = [0, 2, 5, 8];
        const nonPointDigits = [1, 3, 4, 6, 7, 9];
        const ansCount = R.int(1, 4);
        const goods = R.sample(pointDigits, ansCount);
        const bads = R.sample(nonPointDigits, 5 - ansCount);
        const digits = R.shuffle([...goods, ...bads]);
        const goodInOrder = digits.filter(d => pointDigits.includes(d));
        return {
          question: '다음 숫자 중에서 점대칭도형은 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawSymSymbolE186H',
            input: { mode: 'seg7Box', digits, cols: 5, bogi: false }
          },
          answer: ansCount,
          solution: `$180^\\circ$ 돌렸을 때 처음 숫자와 완전히 겹치는 점대칭도형은 $${goodInOrder.join('$, $')}$이므로 모두 $${ansCount}$개이다.`
        };
      }
    }
  });

  // 묶음 10: 번호 21 (4단계) - 모눈 위 점대칭도형의 성질 (대응점/대응변/대응각)
  T.push({
    id: 'w52910',
    name: '점대칭도형의 성질 알아보기',
    pages: [21],
    level: 4,
    gen(R) {
      const nameSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다', '라'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['ㄱ', 'ㅁ', 'ㅂ', 'ㅅ']
      ];
      const [A, B, C, D] = R.pick(nameSets);
      const shapeType = R.int(0, 2);
      let polyPts, ptLabels;
      if (shapeType === 0) {
        // 마름모 (21번 원본)
        polyPts = [[4, 1], [1, 4], [4, 7], [7, 4]];
        ptLabels = [
          { c: 4, r: 1, label: A, dx: 0, dy: -12 },
          { c: 1, r: 4, label: B, dx: -14, dy: 4 },
          { c: 4, r: 7, label: C, dx: 0, dy: 16 },
          { c: 7, r: 4, label: D, dx: 14, dy: 4 }
        ];
      } else if (shapeType === 1) {
        // 평행사변형
        polyPts = [[3, 1], [1, 7], [5, 7], [7, 1]];
        ptLabels = [
          { c: 3, r: 1, label: A, dx: -10, dy: -10 },
          { c: 1, r: 7, label: B, dx: -12, dy: 12 },
          { c: 5, r: 7, label: C, dx: 12, dy: 12 },
          { c: 7, r: 1, label: D, dx: 12, dy: -10 }
        ];
      } else {
        // 다른 평행사변형
        polyPts = [[2, 1], [1, 5], [6, 7], [7, 3]];
        ptLabels = [
          { c: 2, r: 1, label: A, dx: -10, dy: -10 },
          { c: 1, r: 5, label: B, dx: -14, dy: 4 },
          { c: 6, r: 7, label: C, dx: 10, dy: 14 },
          { c: 7, r: 3, label: D, dx: 14, dy: -4 }
        ];
      }

      const askKind = R.int(0, 1); // 0: 대응각, 1: 대응변
      let boxLines, correct, wrongs, sol;

      if (askKind === 0) {
        const pickAngle = R.int(0, 1);
        const givenAngle = pickAngle === 0 ? `각 ${A}${B}${C}` : `각 ${B}${C}${D}`;
        const corrAngle = pickAngle === 0 ? `각 ${C}${D}${A}` : `각 ${D}${A}${B}`;
        const wrongAngles = pickAngle === 0
          ? [`각 ${B}${C}${D}`, `각 ${D}${A}${B}`, `각 ${A}${C}${D}`]
          : [`각 ${A}${B}${C}`, `각 ${C}${D}${A}`, `각 ${B}${D}${A}`];

        boxLines = [
          `• ${givenAngle}의 대응각은 [㉠]입니다.`,
          `• 점대칭도형에서 대응각의 크기는 서로 [㉡].`
        ];
        correct = `㉠ ${corrAngle}, ㉡ 같습니다`;
        wrongs = [
          `㉠ ${corrAngle}, ㉡ 다릅니다`,
          `㉠ ${wrongAngles[0]}, ㉡ 같습니다`,
          `㉠ ${wrongAngles[0]}, ㉡ 다릅니다`,
          `㉠ ${wrongAngles[1]}, ㉡ 같습니다`,
          `㉠ ${wrongAngles[2]}, ㉡ 같습니다`
        ];
        sol = `점 ㅇ을 중심으로 $180^\\circ$ 돌렸을 때 겹치는 각인 ${givenAngle}의 대응각은 ${corrAngle}이고, 대응각의 크기는 서로 같다.`;
      } else {
        const pickSide = R.int(0, 1);
        const givenSide = pickSide === 0 ? `변 ${A}${B}` : `변 ${B}${C}`;
        const corrSide = pickSide === 0 ? `변 ${C}${D}` : `변 ${D}${A}`;
        const wrongSides = pickSide === 0
          ? [`변 ${B}${C}`, `변 ${D}${A}`, `변 ${A}${C}`]
          : [`변 ${A}${B}`, `변 ${C}${D}`, `변 ${B}${D}`];

        boxLines = [
          `• ${givenSide}의 대응변은 [㉠]입니다.`,
          `• 점대칭도형에서 대응변의 길이는 서로 [㉡].`
        ];
        correct = `㉠ ${corrSide}, ㉡ 같습니다`;
        wrongs = [
          `㉠ ${corrSide}, ㉡ 다릅니다`,
          `㉠ ${wrongSides[0]}, ㉡ 같습니다`,
          `㉠ ${wrongSides[0]}, ㉡ 다릅니다`,
          `㉠ ${wrongSides[1]}, ㉡ 같습니다`,
          `㉠ ${wrongSides[2]}, ㉡ 같습니다`
        ];
        sol = `점 ㅇ을 중심으로 $180^\\circ$ 돌렸을 때 겹치는 변인 ${givenSide}의 대응변은 ${corrSide}이고, 대응변의 길이는 서로 같다.`;
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '점대칭도형의 성질을 알아보려고 합니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSymGridE186H',
          input: {
            mode: 'single',
            grid: {
              cols: 8,
              rows: 8,
              cell: 22,
              center: { c: 4, r: 4, label: 'ㅇ' },
              polys: [{ pts: polyPts }],
               lines: [
                { p1: polyPts[0], p2: polyPts[2], dashed: true },
                { p1: polyPts[1], p2: polyPts[3], dashed: true }
              ],
              pts: ptLabels
            },
            botBox: { lines: boxLines }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 11: 번호 22 (4단계) & 묶음 18: 번호 34, 35 (3단계)
  // 단계가 다르므로(22번은 4단계, 34·35번은 3단계) 생성기를 각각 만든다.
  function makeParaPointSym(R) {
    const leanRight = R.int(0, 1) === 0;
    const sideLen = R.int(6, 18);
    const acute = R.int(40, 75);
    const obtuse = 180 - acute;
    const askAcuteInFirst = R.int(0, 1) === 0;

    let polyPts, arcs, blanks, dims, val1, val2;
    val2 = sideLen;

    if (!leanRight) {
      // 왼쪽 위가 예각인 평행사변형 (22번, 34번 모양)
      polyPts = [[55, 45], [195, 45], [255, 135], [115, 135]];
      val1 = acute;
      arcs = [
        { at: [55, 45], from: [115, 135], to: [195, 45], r: 24 },
        { at: [115, 135], from: [255, 135], to: [55, 45], r: 20, label: `${obtuse}°`, lab: [138, 121] },
        { at: [255, 135], from: [195, 45], to: [115, 135], r: 24, label: `${acute}°`, lab: [222, 121] }
      ];
      blanks = [
        { x: 92, y: 58, w: 30, h: 24, text: '㉠', unit: '°' },
        { x: 162, y: 150, w: 30, h: 24, text: '㉡', unit: 'cm' }
      ];
      dims = [
        { p1: [55, 45], p2: [195, 45], label: `${sideLen} cm`, side: 'left', offset: 18 },
        { p1: [115, 135], p2: [255, 135], label: '', side: 'right', offset: 18 }
      ];
    } else {
      // 오른쪽 위가 예각인 평행사변형 (35번 모양)
      polyPts = [[125, 45], [265, 45], [205, 135], [65, 135]];
      val1 = obtuse;
      arcs = [
        { at: [125, 45], from: [65, 135], to: [265, 45], r: 22 },
        { at: [65, 135], from: [205, 135], to: [125, 45], r: 24, label: `${acute}°`, lab: [96, 121] },
        { at: [205, 135], from: [265, 45], to: [65, 135], r: 20, label: `${obtuse}°`, lab: [196, 121] }
      ];
      blanks = [
        { x: 60, y: 78, w: 30, h: 24, text: '㉠', unit: '°' },
        { x: 112, y: 150, w: 30, h: 24, text: '㉡', unit: 'cm' }
      ];
      dims = [
        { p1: [125, 45], p2: [265, 45], label: `${sideLen} cm`, side: 'left', offset: 18 },
        { p1: [65, 135], p2: [205, 135], label: '', side: 'right', offset: 18 }
      ];
    }

    const correct = `㉠ $${val1}$, ㉡ $${val2}$`;
    const wrongs = [
      `㉠ $${180 - val1}$, ㉡ $${val2}$`,
      `㉠ $${val1}$, ㉡ $${val2 + 2}$`,
      `㉠ $${180 - val1}$, ㉡ $${val2 + 2}$`,
      `㉠ $${val1 + 10}$, ㉡ $${val2}$`,
      `㉠ $${val1}$, ㉡ $${Math.max(2, val2 - 2)}$`
    ];
    const ch = H.choices(R, correct, wrongs);

    return {
      question: '점 ㅇ을 대칭의 중심으로 하는 점대칭도형입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
      figure: {
        tool: 'drawSymGeoE187H',
        input: {
          w: 310,
          h: 185,
          polys: [{ pts: polyPts, fill: '#ffffff' }],
          dots: [{ x: leanRight ? 165 : 155, y: 90, label: 'ㅇ', pos: 'right' }],
          arcs,
          dims,
          blanks
        }
      },
      choices: ch.choices,
      answer: ch.answer,
      solution: `점대칭도형에서 대응각의 크기는 같으므로 ㉠은 $${val1}$이고, 대응변의 길이는 같으므로 ㉡은 $${val2}$이다.`
    };
  }

  T.push({
    id: 'w52911',
    name: '점대칭도형에서 대응각과 대응변 구하기 (4단계)',
    pages: [22],
    level: 4,
    gen(R) {
      return makeParaPointSym(R);
    }
  });

  // 묶음 12: 번호 23, 24, 25, 26 (3단계) - 점대칭도형에서 대칭의 중심 찾기 (3단계)
  T.push({
    id: 'w52912',
    name: '점대칭도형에서 대칭의 중심 찾기 (3단계)',
    pages: [23, 24, 25, 26],
    level: 3,
    gen(R) {
      const templates = [
        // 0: 23, 25번 바람개비 화살표
        {
          polys: [{ pts: [[60, 95], [125, 30], [125, 68], [215, 68], [245, 95], [180, 160], [180, 122], [90, 122]], fill: '#ffffff' }],
          center: [152.5, 95],
          others: [[152.5, 68], [108, 95], [192, 95], [180, 122]]
        },
        // 1: 24번 모래시계형 육각형
        {
          polys: [{ pts: [[85, 35], [215, 35], [185, 95], [215, 155], [85, 155], [115, 95]], fill: '#ffffff' }],
          center: [150, 95],
          others: [[85, 35], [85, 155], [215, 155], [185, 95]]
        },
        // 2: 26번 깎인 직사각형(점대칭 육각형)
        {
          polys: [{ pts: [[80, 35], [190, 35], [220, 65], [220, 155], [110, 155], [80, 125]], fill: '#ffffff' }],
          center: [150, 95],
          others: [[80, 35], [110, 155], [180, 118], [220, 65]]
        },
        // 3: 평행사변형
        {
          polys: [{ pts: [[95, 40], [235, 40], [185, 150], [45, 150]], fill: '#ffffff' }],
          center: [140, 95],
          others: [[95, 40], [45, 150], [185, 150], [165, 75]]
        },
        // 4: 십자형 점대칭 도형
        {
          polys: [{ pts: [[120, 30], [180, 30], [180, 65], [220, 65], [220, 125], [180, 125], [180, 160], [120, 160], [120, 125], [80, 125], [80, 65], [120, 65]], fill: '#ffffff' }],
          center: [150, 95],
          others: [[120, 65], [180, 65], [150, 50], [180, 125]]
        }
      ];

      const tpl = R.pick(templates);
      const circNums = ['①', '②', '③', '④', '⑤'];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const allPts = [tpl.center, ...tpl.others];
      const dots = order.map((idx, i) => ({
        x: allPts[idx][0],
        y: allPts[idx][1],
        label: circNums[i],
        pos: allPts[idx][1] <= 65 ? 'top' : 'bottom'
      }));
      const ansIdx = order.indexOf(0);

      return {
        question: '다음 점대칭도형에서 대칭의 중심을 고르세요.',
        figure: {
          tool: 'drawSymGeoE187H',
          input: {
            w: 300,
            h: 190,
            polys: tpl.polys,
            dots
          }
        },
        choices: circNums,
        answer: ansIdx + 1,
        solution: `대응점을 이은 선분을 둘로 똑같이 나누는 점인 ${circNums[ansIdx]}이 대칭의 중심이다.`
      };
    }
  });

  // 묶음 13: 번호 27, 28 (4단계) - 점대칭도형(육각형)에서 각의 크기 구하기
  T.push({
    id: 'w52913',
    name: '점대칭도형에서 각의 크기 구하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1); // 0: 27번 유형(절반 사각형 내각의 합), 1: 28번 유형(대응각 바로 또는 내각)
      const nameSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ']
      ];
      const [P1, P2, P3, P4, P5, P6] = R.pick(nameSets);

      if (mode === 0) {
        // 27번: 대칭의 중심 ㅇ을 지나는 선분 ㄱㄹ이 육각형을 두 사각형으로 나눔
        // 사각형 ㄱㄴㄷㄹ에서 각 ㄴ = angB, 각 ㅂ = angF (대응각이므로 각 ㄷ = angF), 각 ㄱㄹㅁ = angDRM (대응각이므로 각 ㄹㄱㄴ = angDRM)
        // 묻는 각: 각 ㄹㄱㅂ (= 각 ㄷㄹㄱ = 360 - (angB + angF + angDRM))
        const angB = R.int(105, 130);
        const angF = R.int(85, 110);
        const angDRM = R.int(50, 70);
        const ans = 360 - (angB + angF + angDRM);
        const len1 = R.int(8, 13);
        const len2 = R.int(6, 10);
        const len3 = R.int(5, 9);

        return {
          question: `점 ㅇ을 대칭의 중심으로 하는 점대칭도형입니다. 각 ${P4}${P1}${P6}의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'drawSymGeoE187H',
            input: {
              w: 310,
              h: 210,
              polys: [{ pts: [[155, 35], [70, 95], [75, 175], [155, 175], [240, 115], [235, 35]], fill: '#ffffff' }],
              lines: [{ p1: [155, 35], p2: [155, 175], color: '#333333', sw: 1.6 }],
              dots: [{ x: 155, y: 105, label: 'ㅇ', pos: 'right' }],
              pts: [
                { x: 155, y: 35, label: P1, pos: 'top' },
                { x: 70, y: 95, label: P2, pos: 'left' },
                { x: 75, y: 175, label: P3, pos: 'bottom' },
                { x: 155, y: 175, label: P4, pos: 'bottom' },
                { x: 240, y: 115, label: P5, pos: 'right' },
                { x: 235, y: 35, label: P6, pos: 'top' }
              ],
              arcs: [
                { at: [70, 95], from: [75, 175], to: [155, 35], r: 18, label: `${angB}°`, lab: [104, 102] },
                { at: [235, 35], from: [155, 35], to: [240, 115], r: 18, label: `${angF}°`, lab: [205, 56] },
                { at: [155, 175], from: [240, 115], to: [155, 35], r: 22, label: `${angDRM}°`, lab: [190, 150] }
              ]
            }
          },
          answer: ans,
          solution: `점대칭도형에서 대응각의 크기가 같으므로 사각형 ${P1}${P4}${P5}${P6}에서 각 ${P4}${P5}${P6}은 $${angB}^\\circ$, 각 ${P1}${P6}${P5}은 $${angF}^\\circ$, 각 ${P1}${P4}${P5}은 $${angDRM}^\\circ$이다. 따라서 각 ${P4}${P1}${P6}의 크기는 $360^\\circ - (${angB}^\\circ + ${angF}^\\circ + ${angDRM}^\\circ) = ${ans}^\\circ$이다.`
        };
      } else {
        // 28번: 대각선 ㄴㅁ이 대칭의 중심 ㅇ을 지남. 사각형 ㄴㄷㄹㅁ에서 각 ㄹㄴㅁ = a1, 각 ㄷㄹㅁ = a2, 각 ㄴㅂㄱ = a3(= 각 ㄷ) 또는 각 ㄴㅁㅂ = a3
        const a1 = R.int(35, 55); // 각 ㄷㄴㅁ
        const a2 = R.int(120, 140); // 각 ㄷㄹㅁ
        const a3 = R.int(105, 125); // 각 ㄴㅁㅂ (= 각 ㄹㄴㄱ, 또는 사각형 내각 계산용)
        // 28번 원본: 각 ㄷㄴㅁ = 45°, 각 ㄴㅁㅂ = 115°(대응각인 각 ㄷㄴㅁ 옆이 아니라 각 ㄴㄷㄹ의 대응각인 각 ㅁㅂㄱ이거나, 원본 정답 65° = 360 - (45 + 135 + 115))
        // 사각형 ㄴㄷㄹㅁ에서 네 각의 합 360°가 되도록 각 ㄴㅁㄹ 자리에 a3°를 표시하거나 대응각 위치인 각 ㄱㅂㅁ에 표시
        const ans = 360 - (a1 + a2 + a3);

        return {
          question: `점 ㅇ을 대칭의 중심으로 하는 점대칭도형입니다. 각 ${P3}${P2}${P5}의 크기가 $${a1}^\\circ$, 각 ${P3}${P4}${P5}의 크기가 $${a2}^\\circ$, 각 ${P1}${P6}${P5}의 크기가 $${a3}^\\circ$일 때, 각 ${P2}${P5}${P4}의 크기는 몇 도인지 구하세요.`,
          figure: {
            tool: 'drawSymGeoE187H',
            input: {
              w: 300,
              h: 200,
              polys: [{ pts: [[150, 35], [75, 70], [85, 145], [150, 175], [225, 140], [215, 65]], fill: '#ffffff' }],
              lines: [{ p1: [75, 70], p2: [225, 140], color: '#333333', sw: 1.5 }],
              dots: [{ x: 150, y: 105, label: 'ㅇ', pos: 'bottom' }],
              pts: [
                { x: 150, y: 35, label: P1, pos: 'top' },
                { x: 75, y: 70, label: P2, pos: 'left' },
                { x: 85, y: 145, label: P3, pos: 'left' },
                { x: 150, y: 175, label: P4, pos: 'bottom' },
                { x: 225, y: 140, label: P5, pos: 'right' },
                { x: 215, y: 65, label: P6, pos: 'right' }
              ],
              arcs: [
                { at: [75, 70], from: [85, 145], to: [225, 140], r: 22, label: `${a1}°`, lab: [100, 106] },
                { at: [150, 175], from: [225, 140], to: [85, 145], r: 18, label: `${a2}°`, lab: [150, 152] },
                { at: [215, 65], from: [150, 35], to: [225, 140], r: 18, label: `${a3}°`, lab: [198, 78] }
              ]
            }
          },
          answer: ans,
          solution: `점대칭도형에서 각 ${P2}${P3}${P4}의 대응각은 각 ${P5}${P6}${P1}이므로 크기가 $${a3}^\\circ$이다. 사각형 ${P2}${P3}${P4}${P5}의 네 각의 크기의 합은 $360^\\circ$이므로 각 ${P2}${P5}${P4}의 크기는 $360^\\circ - (${a1}^\\circ + ${a3}^\\circ + ${a2}^\\circ) = ${ans}^\\circ$이다.`
        };
      }
    }
  });

  // 묶음 14: 번호 29 (2단계) - 서로 합동인 두 도형 찾기
  T.push({
    id: 'w52914',
    name: '서로 합동인 두 도형 찾기',
    pages: [29],
    level: 2,
    gen(R) {
      const shapeSets = [
        // 0: 직사각형·정사각형·마름모 (29번 원본)
        [
          { pts: [[15, 22], [85, 22], [85, 62], [15, 62]], congGroup: 1 }, // 70x40 가로 직사각형
          { pts: [[50, 12], [82, 42], [50, 72], [18, 42]], congGroup: 2 }, // 마름모
          { pts: [[22, 14], [78, 14], [78, 70], [22, 70]], congGroup: 3 }, // 56x56 정사각형
          { pts: [[30, 7], [70, 7], [70, 77], [30, 77]], congGroup: 1 },  // 40x70 세로 직사각형 (1과 합동)
          { pts: [[12, 28], [88, 28], [88, 56], [12, 56]], congGroup: 4 }  // 76x28 얇은 직사각형
        ],
        // 1: 직각삼각형들
        [
          { pts: [[18, 66], [82, 66], [18, 22]], congGroup: 1 }, // 밑변 64, 높이 44 직각삼각형
          { pts: [[20, 68], [80, 68], [50, 16]], congGroup: 2 }, // 이등변삼각형
          { pts: [[28, 10], [72, 10], [72, 74]], congGroup: 1 }, // 회전된 44x64 직각삼각형 (1과 합동)
          { pts: [[22, 66], [78, 66], [22, 10]], congGroup: 3 }, // 56x56 직각삼각형
          { pts: [[14, 64], [86, 64], [30, 24]], congGroup: 4 }  // 일반 삼각형
        ],
        // 2: 사다리꼴과 평행사변형
        [
          { pts: [[28, 18], [72, 18], [86, 66], [14, 66]], congGroup: 1 }, // 등변사다리꼴 (윗변 44, 아랫변 72, 높이 48)
          { pts: [[26, 18], [84, 18], [74, 66], [16, 66]], congGroup: 2 }, // 평행사변형
          { pts: [[14, 18], [86, 18], [72, 66], [28, 66]], congGroup: 1 }, // 뒤집힌 등변사다리꼴 (1과 합동)
          { pts: [[20, 18], [68, 18], [82, 66], [20, 66]], congGroup: 3 }, // 직각사다리꼴
          { pts: [[36, 14], [64, 14], [80, 70], [20, 70]], congGroup: 4 }  // 다른 사다리꼴
        ],
        // 3: 오각형과 다각형
        [
          { pts: [[50, 12], [82, 36], [70, 70], [30, 70], [18, 36]], congGroup: 1 }, // 오각형
          { pts: [[20, 18], [80, 18], [80, 66], [20, 66]], congGroup: 2 },
          { pts: [[50, 72], [18, 48], [30, 14], [70, 14], [82, 48]], congGroup: 1 }, // 180도 회전 오각형 (1과 합동)
          { pts: [[30, 14], [70, 14], [86, 42], [70, 70], [30, 70], [14, 42]], congGroup: 3 },
          { pts: [[50, 12], [84, 68], [16, 68]], congGroup: 4 }
        ]
      ];

      const raw = R.shuffle(R.pick(shapeSets));
      const labels = ['가', '나', '다', '라', '마'];
      const items = raw.map((it, i) => ({
        label: labels[i],
        pts: it.pts,
        fill: '#ffffff'
      }));

      const congIdx = [];
      raw.forEach((it, i) => { if (it.congGroup === 1) congIdx.push(i); });
      const correct = `${labels[congIdx[0]]}와 ${labels[congIdx[1]]}`;

      const allPairs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = `${labels[i]}와 ${labels[j]}`;
          if (s !== correct) allPairs.push(s);
        }
      }
      const ch = H.choices(R, correct, R.sample(allPairs, 5));

      return {
        question: '다음 중 서로 합동인 두 도형을 고르세요.',
        figure: {
          tool: 'drawCongChoicesE185H',
          input: {
            mode: 'shapeBox',
            cols: 3,
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `돌리거나 뒤집었을 때 모양과 크기가 같아서 완전히 겹치는 두 도형은 ${correct}이다.`
      };
    }
  });

  // 묶음 15: 번호 30 (3단계) - 서로 합동인 도형끼리 짝 지어지지 않은 것 찾기
  T.push({
    id: 'w52915',
    name: '합동인 도형끼리 짝 짓기 (8개 도형)',
    pages: [30],
    level: 3,
    gen(R) {
      // 3쌍의 합동 도형 + 합동이 아닌 2개의 도형 = 총 8개
      const pairPools = [
        // pair A: 이등변삼각형 (밑변 52, 높이 56)
        [
          [[24, 70], [76, 70], [50, 14]],
          [[24, 14], [76, 14], [50, 70]]
        ],
        // pair B: 정사각형 (48x48) 과 회전된 정사각형(마름모 배치, 한 변 약 48)
        [
          [[26, 18], [74, 18], [74, 66], [26, 66]],
          [[50, 8], [84, 42], [50, 76], [16, 42]]
        ],
        // pair C: 등변사다리꼴 (윗변 32, 아랫변 60, 높이 52)
        [
          [[34, 16], [66, 16], [80, 68], [20, 68]],
          [[20, 16], [80, 16], [66, 68], [34, 68]]
        ],
        // pair D: 직각삼각형 (밑변 56, 높이 44)
        [
          [[22, 66], [78, 66], [22, 22]],
          [[28, 14], [72, 14], [72, 70]]
        ]
      ];

      const chosenPairs = R.sample(pairPools, 3);
      // 2개는 서로 합동이 아닌 도형 (예: 납작한 이등변삼각형과 길쭉한 직사각형)
      const nonCongPair = [
        [[14, 66], [86, 66], [50, 32]],
        [[18, 28], [82, 28], [82, 56], [18, 56]]
      ];

      const rawList = [
        { pts: chosenPairs[0][0], group: 1 },
        { pts: chosenPairs[0][1], group: 1 },
        { pts: chosenPairs[1][0], group: 2 },
        { pts: chosenPairs[1][1], group: 2 },
        { pts: chosenPairs[2][0], group: 3 },
        { pts: chosenPairs[2][1], group: 3 },
        { pts: nonCongPair[0], group: 4 },
        { pts: nonCongPair[1], group: 5 }
      ];

      const shuffled = R.shuffle(rawList);
      const labels = ['가', '나', '다', '라', '마', '바', '사', '아'];
      const items = shuffled.map((it, i) => ({
        label: labels[i],
        pts: it.pts,
        fill: '#ffffff'
      }));

      const groupMap = { 1: [], 2: [], 3: [] };
      const singles = [];
      shuffled.forEach((it, i) => {
        if (it.group <= 3) groupMap[it.group].push(labels[i]);
        else singles.push(labels[i]);
      });

      const validPairs = [
        `${groupMap[1][0]}${H.josa(groupMap[1][0], '과와')} ${groupMap[1][1]}`,
        `${groupMap[2][0]}${H.josa(groupMap[2][0], '과와')} ${groupMap[2][1]}`,
        `${groupMap[3][0]}${H.josa(groupMap[3][0], '과와')} ${groupMap[3][1]}`
      ];

      // 4번째 참인 보기를 위해 두 비합동 대신 4쌍 중 1쌍만 거짓 조합으로 구성
      // 실제로는 4개의 보기 중 3개는 validPairs이고, 나머지 1개도 참이 되려면 4쌍이 필요하거나,
      // 원본(30번)처럼 가(높은 이등변), 바(낮은 이등변), 사(회전된 높은 이등변), 라(역 이등변)여서
      // 가=라=사 3개가 서로 합동이고 바만 높이가 다른 삼각형!
      // 원본과 똑같이 만들자: 그룹 1을 3개(가, 라, 사), 비합동 1개(바), 그룹 2를 2개(나, 마), 그룹 3을 2개(다, 아)!
      const triTall1 = [[24, 70], [76, 70], [50, 14]]; // 위쪽 뾰족
      const triTall2 = [[24, 14], [76, 14], [50, 70]]; // 아래쪽 뾰족 (합동)
      const triTall3 = [[18, 18], [18, 70], [74, 44]]; // 오른쪽 뾰족 (합동)
      const triShort = [[16, 68], [84, 68], [50, 34]]; // 납작한 삼각형 (합동 아님)

      const raw8 = R.shuffle([
        { pts: triTall1, tag: 'T1' },
        { pts: triTall2, tag: 'T2' },
        { pts: triTall3, tag: 'T3' },
        { pts: triShort, tag: 'TS' },
        { pts: chosenPairs[1][0], tag: 'B1' },
        { pts: chosenPairs[1][1], tag: 'B2' },
        { pts: chosenPairs[2][0], tag: 'C1' },
        { pts: chosenPairs[2][1], tag: 'C2' }
      ]);

      const items8 = raw8.map((it, i) => ({
        label: labels[i],
        pts: it.pts,
        fill: '#ffffff'
      }));

      const idxOf = (tag) => labels[raw8.findIndex(x => x.tag === tag)];
      const pairStr = (a, b) => {
        const ia = labels.indexOf(a), ib = labels.indexOf(b);
        const first = ia < ib ? a : b;
        const second = ia < ib ? b : a;
        return `${first}${H.josa(first, '과와')} ${second}`;
      };

      const t1 = idxOf('T1'), t2 = idxOf('T2'), t3 = idxOf('T3'), ts = idxOf('TS');
      const b1 = idxOf('B1'), b2 = idxOf('B2');
      const c1 = idxOf('C1'), c2 = idxOf('C2');

      const trueChoices = [
        pairStr(t1, t3),
        pairStr(t2, t1),
        pairStr(b1, b2),
        pairStr(c1, c2)
      ];
      const falseChoice = pairStr(t1, ts);

      const order = R.shuffle([0, 1, 2, 3, 4]);
      const all5 = [falseChoice, ...trueChoices];
      const choices = order.map(idx => all5[idx]);
      const ansIdx = order.indexOf(0);

      return {
        question: '서로 합동인 도형끼리 짝 지어지지 않은 것을 고르세요.',
        figure: {
          tool: 'drawCongChoicesE185H',
          input: {
            mode: 'shapeBox',
            cols: 4,
            items: items8
          }
        },
        choices,
        answer: ansIdx + 1,
        solution: `${ts}${H.josa(ts, '은는')} ${t1}, ${t2}, ${t3}${H.josa(t3, '과와')} 밑변의 길이와 높이가 다르므로 서로 합동이 아니다.`
      };
    }
  });

  // 묶음 16: 번호 31 (4단계) - 합동인 두 삼각형에서 대응각과 대응변 구하기
  T.push({
    id: 'w52916',
    name: '합동인 두 삼각형에서 각도와 변의 길이 구하기',
    pages: [31],
    level: 4,
    gen(R) {
      const lenLeft = R.int(6, 13);
      const lenBot = R.int(12, 20);
      const angB = R.int(55, 80);
      const angC = R.int(25, 45);
      const nameSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바']
      ];
      const [A, B, C, D, E, F] = R.pick(nameSets);
      const askAngleAtM = R.int(0, 1) === 0; // true: ㉠이 각 ㅁ(=angC), false: ㉠이 각 ㅂ(=angB)

      const val1 = askAngleAtM ? angC : angB;
      const val2 = lenBot;

      const correct = `㉠ $${val1}^\\circ$, ㉡ $${val2}$`;
      const wrongs = [
        `㉠ $${askAngleAtM ? angB : angC}^\\circ$, ㉡ $${val2}$`,
        `㉠ $${val1}^\\circ$, ㉡ $${lenLeft}$`,
        `㉠ $${180 - angB - angC}^\\circ$, ㉡ $${val2}$`,
        `㉠ $${askAngleAtM ? angB : angC}^\\circ$, ㉡ $${lenLeft}$`,
        `㉠ $${180 - angB - angC}^\\circ$, ㉡ $${lenLeft}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '두 삼각형은 서로 합동입니다. ㉠, ㉡에 알맞은 각도와 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSymGeoE186H',
          input: {
            polys: [
              { pts: [[55, 35], [35, 130], [155, 130]] },
              { pts: [[313, 35], [213, 130], [333, 130]] }
            ],
            labels: [
              { x: 55, y: 20, text: A },
              { x: 23, y: 135, text: B },
              { x: 167, y: 135, text: C },
              { x: 313, y: 20, text: D },
              { x: 201, y: 135, text: E },
              { x: 345, y: 135, text: F }
            ],
            angles: [
              { v: [35, 130], p: [155, 130], q: [55, 35], label: `${angB}°`, radius: 20, dx: 12, dy: -6 },
              { v: [155, 130], p: [55, 35], q: [35, 130], label: `${angC}°`, radius: 26, dx: -16, dy: -4 },
              askAngleAtM
                ? { v: [213, 130], p: [333, 130], q: [313, 35], radius: 26 }
                : { v: [333, 130], p: [313, 35], q: [213, 130], radius: 20 }
            ],
            sides: [
              { p: [55, 35], q: [35, 130], label: `${lenLeft} cm`, bulge: -16, dx: -12, dy: 0 },
              { p: [35, 130], q: [155, 130], label: `${lenBot} cm`, bulge: 16, dx: 0, dy: 6 },
              { p: [213, 130], q: [333, 130], label: '      cm', bulge: 18, dx: 18, dy: 8 }
            ],
            boxes: [
              askAngleAtM
                ? { x: 220, y: 55, w: 30, h: 24, text: '㉠', arrowTo: [233, 120] }
                : { x: 323, y: 55, w: 30, h: 24, text: '㉠', arrowTo: [320, 120] },
              { x: 250, y: 142, w: 30, h: 24, text: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `합동인 두 삼각형에서 대응각의 크기는 같으므로 ㉠은 $${val1}^\\circ$이고, 대응변의 길이는 같으므로 ㉡은 $${val2}$이다.`
      };
    }
  });

  // 묶음 17: 번호 32, 33 (4단계) - 선대칭도형(화살촉 모양 육각형)에서 변의 길이와 각의 크기 구하기
  T.push({
    id: 'w52917',
    name: '선대칭도형에서 선분의 길이와 각의 크기 구하기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const halfBase = R.int(4, 11);
      const fullBase = halfBase * 2;
      const angB = R.int(115, 140); // 각 ㄱㅂㅁ
      const angM = R.int(45, 70);   // 각 ㅂㅁㄹ
      const angR_left = R.int(110, 135); // 각 ㄱㄹㄷ (그러면 각 ㄱㄹㅁ = angR_left)
      // 사각형 ㄱㄹㅁㅂ의 네 각의 합 = 360 -> 각 ㄹㄱㅂ = 360 - (angB + angM + angR_left)
      // 각 ㄴㄱㄹ = 각 ㄹㄱㅂ (대칭)
      const angNGR = 360 - (angB + angM + angR_left);

      const correct = `$${halfBase}\\text{ cm}$, $${angNGR}^\\circ$`;
      const wrongs = [
        `$${fullBase}\\text{ cm}$, $${angNGR}^\\circ$`,
        `$${halfBase}\\text{ cm}$, $${angM}^\\circ$`,
        `$${halfBase}\\text{ cm}$, $${angNGR + 10}^\\circ$`,
        `$${fullBase}\\text{ cm}$, $${angM}^\\circ$`,
        `$${halfBase + 2}\\text{ cm}$, $${Math.max(20, angNGR - 10)}^\\circ$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 그림은 직선 ㅇㅈ을 대칭축으로 하는 선대칭도형입니다. 선분 ㄷㅅ의 길이와 각 ㄴㄱㄹ의 크기를 차례로 구한 것을 고르세요.',
        figure: {
          tool: 'drawSymGeoE187H',
          input: {
            w: 280,
            h: 230,
            polys: [{ pts: [[140, 40], [75, 95], [75, 175], [140, 140], [205, 175], [205, 95]], fill: '#ffffff' }],
            lines: [
              { p1: [140, 18], p2: [140, 208], color: '#d63384', sw: 2.2 },
              { p1: [75, 175], p2: [205, 175], color: '#555555', sw: 1.2, dash: '4,3' }
            ],
            pts: [
              { x: 140, y: 18, label: 'ㅇ', pos: 'top' },
              { x: 140, y: 208, label: 'ㅈ', pos: 'bottom' },
              { x: 134, y: 38, label: 'ㄱ', pos: 'left' },
              { x: 75, y: 95, label: 'ㄴ', pos: 'left' },
              { x: 75, y: 175, label: 'ㄷ', pos: 'left' },
              { x: 148, y: 132, label: 'ㄹ', pos: 'right' },
              { x: 205, y: 175, label: 'ㅁ', pos: 'right' },
              { x: 205, y: 95, label: 'ㅂ', pos: 'right' },
              { x: 148, y: 167, label: 'ㅅ', pos: 'right' }
            ],
            arcs: [
              { at: [140, 140], from: [140, 40], to: [75, 175], r: 18, label: `${angR_left}°`, lab: [110, 128] },
              { at: [205, 95], from: [140, 40], to: [205, 175], r: 18, label: `${angB}°`, lab: [178, 100] },
              { at: [205, 175], from: [205, 95], to: [140, 140], r: 22, label: `${angM}°`, lab: [194, 150] }
            ],
            dims: [
              { p1: [75, 175], p2: [205, 175], label: `${fullBase} cm`, side: 'right', offset: 18 }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `대칭축은 대응점을 이은 선분 ㄷㅁ을 둘로 똑같이 나누므로 선분 ㄷㅅ의 길이는 $${fullBase} \\div 2 = ${halfBase}(\\text{cm})$이다. 또 각 ㄱㄹㅁ의 크기는 $${angR_left}^\\circ$이므로 각 ㄹㄱㅂ의 크기는 $360^\\circ - (${angR_left}^\\circ + ${angB}^\\circ + ${angM}^\\circ) = ${angNGR}^\\circ$이고, 대응각인 각 ㄴㄱㄹ의 크기도 $${angNGR}^\\circ$이다.`
      };
    }
  });

  // 묶음 18: 번호 34, 35 (3단계) - 점대칭도형에서 대응각과 대응변 구하기 (3단계)
  T.push({
    id: 'w52918',
    name: '점대칭도형에서 대응각과 대응변 구하기 (3단계)',
    pages: [34, 35],
    level: 3,
    gen(R) {
      return makeParaPointSym(R);
    }
  });

  // 묶음 19: 번호 36 (4단계) - 점대칭도형의 대응점, 대응변, 성질 설명 중 틀린 것 찾기
  T.push({
    id: 'w52919',
    name: '점대칭도형에 대한 설명 중 옳지 않은 것 찾기',
    pages: [36],
    level: 4,
    gen(R) {
      const nameSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅈ'],
        ['가', '나', '다', '라', '마', '바', '사', '아'],
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅎ']
      ];
      const [P1, P2, P3, P4, P5, P6, P7, P8] = R.pick(nameSets);
      // 36번 도형: 8각형 바람개비형 점대칭도형
      // 점 대응 관계: P1 <-> P5, P2 <-> P6, P3 <-> P7, P4 <-> P8
      const truePool = [
        `점 ${P1}의 대응점은 점 ${P5}입니다.`,
        `점 ${P2}의 대응점은 점 ${P6}입니다.`,
        `점 ${P3}의 대응점은 점 ${P7}입니다.`,
        `점 ${P4}의 대응점은 점 ${P8}입니다.`,
        `변 ${P1}${P2}의 대응변은 변 ${P5}${P6}입니다.`,
        `변 ${P2}${P3}의 대응변은 변 ${P6}${P7}입니다.`,
        `변 ${P3}${P4}의 대응변은 변 ${P7}${P8}입니다.`,
        `선분 ${P1}ㅇ과 길이가 같은 선분은 선분 ${P5}ㅇ입니다.`,
        `선분 ${P4}ㅇ과 길이가 같은 선분은 선분 ${P8}ㅇ입니다.`,
        `선분 ${P2}ㅇ과 길이가 같은 선분은 선분 ${P6}ㅇ입니다.`
      ];
      const falsePool = [
        `점 ${P2}의 대응점은 점 ${P7}입니다.`,
        `점 ${P1}의 대응점은 점 ${P8}입니다.`,
        `점 ${P3}의 대응점은 점 ${P6}입니다.`,
        `변 ${P1}${P2}의 대응변은 변 ${P7}${P8}입니다.`,
        `변 ${P2}${P3}의 대응변은 변 ${P4}${P5}입니다.`,
        `선분 ${P1}ㅇ과 길이가 같은 선분은 선분 ${P6}ㅇ입니다.`,
        `선분 ${P2}ㅇ과 길이가 같은 선분은 선분 ${P7}ㅇ입니다.`
      ];

      const bad = R.pick(falsePool);
      const goods = R.sample(truePool, 4);
      const ch = H.choices(R, bad, goods);

      return {
        question: '점 ㅇ을 대칭의 중심으로 하는 점대칭도형입니다. 잘못 설명한 것을 고르세요.',
        figure: {
          tool: 'drawSymGeoE187H',
          input: {
            w: 280,
            h: 190,
            polys: [{
              pts: [[110, 35], [110, 85], [70, 85], [70, 145], [170, 145], [170, 95], [210, 95], [210, 35]],
              fill: '#ffffff'
            }],
            lines: [
              { p1: [110, 35], p2: [170, 145], color: '#666666', sw: 1.2, dash: '4,3' },
              { p1: [70, 145], p2: [210, 35], color: '#666666', sw: 1.2, dash: '4,3' }
            ],
            dots: [{ x: 140, y: 90, label: 'ㅇ', pos: 'bottom' }],
            pts: [
              { x: 110, y: 35, label: P1, pos: 'left' },
              { x: 110, y: 80, label: P2, pos: 'left' },
              { x: 70, y: 85, label: P3, pos: 'left' },
              { x: 70, y: 145, label: P4, pos: 'left' },
              { x: 170, y: 145, label: P5, pos: 'right' },
              { x: 175, y: 102, label: P6, pos: 'right' },
              { x: 210, y: 95, label: P7, pos: 'right' },
              { x: 210, y: 35, label: P8, pos: 'right' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `점 ㅇ을 중심으로 $180^\\circ$ 돌렸을 때 점 ${P1}${H.josa(P1, '은는')} 점 ${P5}, 점 ${P2}${H.josa(P2, '은는')} 점 ${P6}, 점 ${P3}${H.josa(P3, '은는')} 점 ${P7}, 점 ${P4}${H.josa(P4, '은는')} 점 ${P8}${H.josa(P8, '과와')} 겹치므로 잘못 설명한 것은 ${['①', '②', '③', '④', '⑤'][ch.answer - 1]}이다.`
      };
    }
  });

  // 묶음 20: 번호 37, 38, 39 (3단계) - 선대칭도형도 되고 점대칭도형도 되는 것 고르기 (1개)
  T.push({
    id: 'w52920',
    name: '선대칭도형도 되고 점대칭도형도 되는 도형 찾기',
    pages: [37, 38, 39],
    level: 3,
    gen(R) {
      const bothPool = ['circleInOct', 'circleInSq', 'sqInCircle', 'rectInCircle', 'rect', 'sq', 'rhom', 'reg6', 'reg8', 'oval', 'circle', 'dArrow'];
      const notBothPool = ['triInSq', 'circleInTri', 'paraInCircle', 'para', 'isoTrap', 'equiTri', 'isoTri', 'reg5', 'star5', 'semi', 'sSemi', 'house', 'chevron'];

      const good = R.pick(bothPool);
      const bads = R.sample(notBothPool, 4);
      const all = R.shuffle([good, ...bads]);
      const circNums = ['①', '②', '③', '④', '⑤'];
      const ansIdx = all.indexOf(good);

      return {
        question: '다음 중 선대칭도형도 되고 점대칭도형도 되는 도형을 고르세요.',
        figure: {
          tool: 'drawSymChoicesE186H',
          input: {
            cols: 3,
            items: all.map((k, i) => ({ label: circNums[i], kind: k }))
          }
        },
        choices: circNums,
        answer: ansIdx + 1,
        solution: `대칭축을 중심으로 접었을 때 완전히 겹치고, 대칭의 중심을 기준으로 $180^\\circ$ 돌렸을 때도 완전히 겹치는 도형은 ${circNums[ansIdx]}이다.`
      };
    }
  });

  // 묶음 21: 번호 40 (4단계) - 선대칭도형도 되고 점대칭도형도 되는 것 모두 고르기
  T.push({
    id: 'w52921',
    name: '선대칭도형도 되고 점대칭도형도 되는 도형 모두 찾기',
    pages: [40],
    level: 4,
    gen(R) {
      const bothPool = ['rect', 'sq', 'rhom', 'reg6', 'reg8', 'oval', 'circle', 'dArrow', 'circleInOct', 'circleInSq'];
      const notBothPool = ['para', 'isoTrap', 'equiTri', 'isoTri', 'reg5', 'star5', 'semi', 'sSemi', 'rightTrap', 'chevron', 'house'];

      const labels = ['가', '나', '다', '라', '마'];
      const goods = R.sample(bothPool, 2);
      const bads = R.sample(notBothPool, 3);
      const combined = R.shuffle([
        { k: goods[0], isGood: true },
        { k: goods[1], isGood: true },
        { k: bads[0], isGood: false },
        { k: bads[1], isGood: false },
        { k: bads[2], isGood: false }
      ]);

      const goodLabels = [];
      combined.forEach((it, i) => { if (it.isGood) goodLabels.push(labels[i]); });
      const correctStr = goodLabels.join(', ');

      const allPairs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = `${labels[i]}, ${labels[j]}`;
          if (s !== correctStr) allPairs.push(s);
        }
      }
      const ch = H.choices(R, correctStr, R.sample(allPairs, 5));

      return {
        question: '다음 중 선대칭도형도 되고 점대칭도형도 되는 것을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSymChoicesE186H',
          input: {
            cols: 3,
            items: combined.map((it, i) => ({ label: labels[i], kind: it.k }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `선대칭도형도 되고 점대칭도형도 되는 도형은 ${correctStr}이다.`
      };
    }
  });

  // 묶음 22: 번호 41 (3단계) - 모눈 위 점대칭도형 완성하기
  T.push({
    id: 'w52922',
    name: '점대칭도형 완성하기',
    pages: [41],
    level: 3,
    gen(R) {
      const cols = 6, rows = 6;
      const cx = 3, cy = 3;
      const center = { c: cx, r: cy };
      const refPt = ([c, r]) => [2 * cx - c, 2 * cy - r];

      const templates = [
        // 0: 41번 원본 모양 (위쪽 절반 M자)
        [[1, 3], [1, 2], [2, 1], [3, 2], [5, 1], [5, 3]],
        [[1, 3], [1, 1], [3, 2], [4, 1], [5, 2], [5, 3]],
        [[1, 3], [2, 1], [3, 2], [5, 1], [5, 3]],
        [[1, 3], [1, 1], [2, 2], [4, 1], [5, 3]],
        [[1, 3], [2, 2], [2, 1], [4, 2], [5, 1], [5, 3]],
        [[3, 1], [1, 1], [2, 3], [1, 4], [2, 5], [3, 5]],
        [[3, 1], [2, 1], [1, 2], [2, 4], [1, 5], [3, 5]],
        [[3, 1], [1, 2], [2, 3], [1, 5], [3, 5]]
      ];

      const halfPts = R.pick(templates);
      const inner = halfPts.slice(1, -1);
      const otherCorrect = inner.map(refPt);
      const fullCorrect = [...halfPts, ...otherCorrect];

      // 오답 1: 선대칭으로 반사한 도형
      const isHorizSplit = halfPts[0][1] === cy && halfPts[halfPts.length - 1][1] === cy;
      const lineRef = isHorizSplit
        ? inner.slice().reverse().map(([c, r]) => [c, 2 * cy - r])
        : inner.slice().reverse().map(([c, r]) => [2 * cx - c, r]);
      const w1 = [...halfPts, ...lineRef];
      const w2 = [...halfPts, ...otherCorrect.slice().reverse()];
      const w3 = [...halfPts, ...otherCorrect.map(([c, r], i) => [i === 0 ? Math.min(cols - 1, c + 1) : c, r])];
      const w4 = [...halfPts, ...otherCorrect.map(([c, r], i) => [c, i === 1 ? Math.max(1, r - 1) : r])];

      const allPolys = [fullCorrect, ...fixWrongs(fullCorrect, [w1, w2, w3, w4], typeof cols !== 'undefined' ? cols : n, typeof rows !== 'undefined' ? rows : n)];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const choiceSpecs = order.map((idx) => ({
        center,
        polys: [{ pts: allPolys[idx], fill: '#f4f8ff' }]
      }));
      const ansIdx = order.indexOf(0);
      const circNums = ['①', '②', '③', '④', '⑤'];

      return {
        question: '점대칭도형이 되도록 그림을 완성했을 때 만들어지는 도형을 고르세요.',
        figure: {
          tool: 'drawSymGridE187H',
          input: {
            mode: 'completeChoices5',
            cols,
            rows,
            cell: 18,
            prompt: {
              center,
              polylines: [{ pts: halfPts }]
            },
            choices: choiceSpecs
          }
        },
        choices: circNums,
        answer: ansIdx + 1,
        solution: `대칭의 중심을 지나도록 각 점에서 선분을 그어 같은 거리에 있는 대응점을 찾아 이으면 ${circNums[ansIdx]}이 된다.`
      };
    }
  });

  // 묶음 23: 번호 42 (3단계) - 한글 자음을 대칭축을 따라 선대칭도형으로 완성했을 때 나오는 알파벳 찾기
  T.push({
    id: 'w52923',
    name: '선대칭을 이용하여 완성한 글자 찾기',
    pages: [42],
    level: 3,
    gen(R) {
      // drawSymSymbolE186H mode:'halfHangul' (char: 'ㄷ'|'ㅁ'|'ㅂ'|'ㅌ'|'ㅍ', axis: 'h'|'v')
      // 또는 drawSymChoicesE187H mode:'halfLetter' (letter: 'A'|'H'|'M'|'T'|'U'|'V'|'W'|'Y'|'B'|'C'|'D'|'E'|'X'|'O', axis: 'v'|'h')
      const clearCases = [
        { char: 'ㄷ', axis: 'h', ans: 'C', wrongs: ['A', 'H', 'M', 'X', 'T', 'V'] },
        { char: 'ㅌ', axis: 'h', ans: 'E', wrongs: ['A', 'H', 'M', 'X', 'T', 'V'] }
      ];
      const picked = R.pick(clearCases);
      const ch = H.choices(R, picked.ans, R.sample(picked.wrongs, 5));
      return {
        question: '대칭축을 중심으로 선대칭도형이 되도록 나머지 절반을 그려 글자를 완성했을 때 만들어지는 알파벳을 고르세요.',
        figure: {
          tool: 'drawSymSymbolE186H',
          input: { mode: 'halfHangul', char: picked.char, axis: picked.axis }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 모양을 대칭축을 중심으로 선대칭도형이 되도록 완성하면 알파벳 ${picked.ans}${H.josa(picked.ans, '이가')} 된다.`
      };
    }
  });

  return {
    unit: 'w529',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const r0 = t.gen(H.rng(seed));
      const f = r0.figure;
      if (f && f.input) {
        const I = f.input;
        if (I.mode === 'completeChoices5') {
          I.prompt.cols = I.cols; I.prompt.rows = I.rows;
          I.choices.forEach((c) => { c.cols = I.cols; c.rows = I.rows; });
        }
        if (f.tool === 'drawSymChoicesE187H' && I.mode === 'letterBox6') {
          const LB = ['가', '나', '다', '라', '마', '바'];
          I.items = I.items.map((ch, i) => ({ label: LB[i], ch }));
        }
        if (f.tool === 'drawSymGeoE187H') {
          const cl = (o) => { Object.keys(o).forEach((k) => { if (o[k] === undefined) delete o[k]; }); return o; };
          const off = { left: [-12, 4], right: [12, 4], top: [0, -11], bottom: [0, 15] };
          if (I.arcs) I.arcs = I.arcs.map((a) => {
            const v = a.v || a.at, p = a.p || a.from, q = a.q || a.to;
            let dx = a.dx !== undefined ? a.dx : a.lx, dy = a.dy !== undefined ? a.dy : a.ly;
            if (a.lab) {
              const a1 = Math.atan2(p[1] - v[1], p[0] - v[0]), a2 = Math.atan2(q[1] - v[1], q[0] - v[0]);
              let d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
              const mid = a1 + d / 2, lr = (a.r || 20) + 18;
              dx = Math.round(a.lab[0] - (v[0] + lr * Math.cos(mid))); dy = Math.round(a.lab[1] - (v[1] + lr * Math.sin(mid)));
            }
            return cl({ v, p, q, r: a.r, label: a.label, dx, dy });
          });
          if (I.dims) I.dims = I.dims.map((d) => {
            if (d.bulge !== undefined || !d.side) return d;
            const vx = d.p2[0] - d.p1[0], vy = d.p2[1] - d.p1[1], len = Math.hypot(vx, vy) || 1;
            const nx = -vy / len, ny = vx / len;
            const sg = d.side === 'right' ? 1 : -1;
            const w = Math.abs(vx) >= Math.abs(vy) ? [0, sg] : [sg, 0];
            const dot = nx * w[0] + ny * w[1];
            return cl({ p1: d.p1, p2: d.p2, label: d.label, bulge: (d.offset || 18) * (dot >= 0 ? 1 : -1), dx: d.dx, dy: d.dy });
          });
          if (I.blanks) I.blanks = I.blanks.map((b) => cl({ x: b.x, y: b.y, w: b.w, h: b.h, label: b.label || b.text, suffix: b.suffix || b.unit }));
          if (I.pts) I.pts = I.pts.map((pt) => { const o = off[pt.pos] || [0, 0]; return { x: pt.x + o[0], y: pt.y + o[1], label: pt.label }; });
          if (I.dots) I.dots = I.dots.map((d) => { const o = { left: [-14, 4], right: [14, 4], top: [0, -12], bottom: [0, 16] }[d.pos] || [0, 16]; return { x: d.x, y: d.y, label: d.label, dx: o[0], dy: o[1] }; });
          if (I.lines) I.lines = I.lines.map((l) => (l.dash ? Object.assign({}, l, { dashed: true }) : l));
          delete I.circles;
        }
      }
      return H.norm(r0);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w529',e)}}
