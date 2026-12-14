// ---- w411
if(!CALLS['w411']){CALLS['w411']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1) - 2단계: 정삼각형의 한 변의 길이 찾기
  T.push({
    id: 'w41101',
    name: '정삼각형의 한 변의 길이 구하기',
    pages: [1],
    level: 2,
    gen(R) {
      const len = R.int(3, 25);
      const blankIdx = R.int(0, 2);
      const orient = R.int(0, 3);
      let pts;
      if (orient === 0) pts = [[40, 30], [40, 160], [153, 95]];
      else if (orient === 1) pts = [[170, 30], [170, 160], [57, 95]];
      else if (orient === 2) pts = [[105, 30], [40, 143], [170, 143]];
      else pts = [[40, 40], [170, 40], [105, 153]];

      const pairs = [[0, 1], [0, 2], [1, 2]];
      const sides = pairs.map((p, i) => ({
        a: p[0],
        b: p[1],
        label: (i === blankIdx ? '□' : len) + ' cm'
      }));

      return {
        question: '정삼각형입니다. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTriGeoE123H',
          input: { mode: 'singleTri', pts, sides }
        },
        answer: len,
        solution: `정삼각형은 세 변의 길이가 모두 같으므로 □ 안에 알맞은 수는 $${len}$이다.`
      };
    }
  });

  // 묶음 2 (번호 2, 3) - 3단계: 세 각의 크기를 보고 삼각형 고르기
  T.push({
    id: 'w41102',
    name: '세 각의 크기로 예각·직각·둔각삼각형 찾기',
    pages: [2, 3],
    level: 3,
    gen(R) {
      const acutes = [
        [70, 50, 60], [45, 80, 55], [60, 60, 60], [50, 65, 65],
        [40, 70, 70], [55, 60, 65], [75, 50, 55], [80, 45, 55], [85, 45, 50]
      ];
      const rights = [
        [45, 45, 90], [55, 35, 90], [60, 30, 90], [20, 90, 70],
        [40, 90, 50], [25, 65, 90], [90, 35, 55], [50, 40, 90]
      ];
      const obtuses = [
        [30, 130, 20], [110, 40, 30], [35, 115, 30], [100, 40, 40],
        [120, 35, 25], [25, 125, 30], [105, 45, 30], [45, 100, 35], [20, 140, 20]
      ];

      const targetType = R.pick(['예각삼각형', '둔각삼각형', '직각삼각형']);
      const a = R.shuffle(R.pick(acutes));
      const r = R.shuffle(R.pick(rights));
      const o = R.shuffle(R.pick(obtuses));

      const useGaNaDa = R.int(0, 1) === 0;
      const labels = useGaNaDa ? ['가', '나', '다'] : ['ㄱ', 'ㄴ', 'ㄷ'];
      const items = R.shuffle([
        { type: '예각삼각형', angles: a },
        { type: '직각삼각형', angles: r },
        { type: '둔각삼각형', angles: o }
      ]);

      const lines = items.map((it, idx) => `${labels[idx]}. ${it.angles[0]}°, ${it.angles[1]}°, ${it.angles[2]}°`);
      const correctIdx = items.findIndex(it => it.type === targetType);
      const correctLabel = labels[correctIdx];
      const wrongPool = useGaNaDa ? ['가', '나', '다', '가, 나', '나, 다', '가, 다'] : ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄷ'];
      const wrongs = wrongPool.filter(x => x !== correctLabel);
      const ch = H.choices(R, correctLabel, wrongs);

      let reason = '';
      if (targetType === '예각삼각형') reason = '세 각이 모두 예각($90^\\circ$보다 작은 각)인 삼각형은';
      else if (targetType === '직각삼각형') reason = '한 각이 직각($90^\\circ$)인 삼각형은';
      else reason = '한 각이 둔각($90^\\circ$보다 큰 각)인 삼각형은';

      return {
        question: `삼각형의 세 각의 크기를 잰 것입니다. ${targetType}을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawTriBoxE124H',
          input: { lines, cols: 1 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${reason} ${correctLabel}이다.`
      };
    }
  });

  // 묶음 3, 18 (번호 4, 5, 26, 27) - 2·3·4단계: 선분 ㄱㄴ과 한 점을 이어 삼각형 그리기 (기호 점)
  function makeSegDotsSymbolGen(id, pages, level) {
    return {
      id,
      name: `선분과 한 점을 이어 삼각형 만들기 (${level}단계)`,
      pages,
      level,
      gen(R) {
        // 점 보기에도 ㄷ이 쓰이므로 선분 이름을 ㄱㄴ으로 고정해 중복 표기를 막는다.
        const segNames = ['ㄱ', 'ㄴ'];
        const variant = R.int(0, 3);
        const target = R.pick(['둔각삼각형', '직각삼각형', '예각삼각형']);

        let dotLabels, dotXs, correctLabel;
        // 선분: x = 110 ~ 250 (길이 140), y = 145, 위쪽 점 y = 45 (높이 100)
        // x=110 또는 x=250 이면 직각삼각형
        // 110 < x < 250 이고 (x-180)^2 + 100^2 > 70^2 (항상 성립, 100 > 70) 이므로 110 < x < 250 이면 모두 예각삼각형
        // x < 110 또는 x > 250 이면 밑각 중 하나가 둔각이므로 둔각삼각형
        if (variant === 0) {
          dotLabels = ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];
          if (target === '둔각삼각형') {
            const side = R.int(0, 1);
            if (side === 0) {
              dotXs = [110, 155, 205, 295];
              correctLabel = 'ㅂ';
            } else {
              dotXs = [65, 110, 165, 250];
              correctLabel = 'ㄷ';
            }
          } else if (target === '직각삼각형') {
            const side = R.int(0, 1);
            if (side === 0) {
              dotXs = [65, 110, 285, 325];
              correctLabel = 'ㄹ';
            } else {
              dotXs = [55, 85, 250, 310];
              correctLabel = 'ㅁ';
            }
          } else {
            const idx = R.pick([1, 2]);
            if (idx === 1) {
              dotXs = [65, 175, 250, 305];
              correctLabel = 'ㄹ';
            } else {
              dotXs = [65, 110, 185, 305];
              correctLabel = 'ㅁ';
            }
          }
        } else {
          dotLabels = ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ'];
          if (target === '둔각삼각형') {
            const side = R.int(0, 1);
            if (side === 0) {
              dotXs = [70, 110, 150, 210, 250];
              correctLabel = 'ㄷ';
            } else {
              dotXs = [110, 150, 200, 250, 295];
              correctLabel = 'ㅅ';
            }
          } else if (target === '직각삼각형') {
            const side = R.int(0, 1);
            if (side === 0) {
              dotXs = [65, 110, 275, 300, 325];
              correctLabel = 'ㄹ';
            } else {
              dotXs = [55, 85, 250, 285, 320];
              correctLabel = 'ㅁ';
            }
          } else {
            dotXs = [60, 110, 180, 250, 300];
            correctLabel = 'ㅁ';
          }
        }

        if (dotLabels.length === 4) {
          const cls = x => (x === 110 || x === 250) ? '직각삼각형' : (x > 110 && x < 250 ? '예각삼각형' : '둔각삼각형');
          const rightX = dotXs[dotLabels.indexOf(correctLabel)];
          const extra = [110, 250, 150, 215, 180, 330, 30].find(x => cls(x) !== target && dotXs.every(y => Math.abs(x - y) >= 35));
          dotXs = [...dotXs, extra].sort((a, b) => a - b);
          dotLabels = ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ'];
          correctLabel = dotLabels[dotXs.indexOf(rightX)];
        }
        const dots = dotLabels.map((lb, i) => ({ x: dotXs[i], y: 45, label: lb }));
        const ansStr = `점 ${correctLabel}`;
        const allChoices = ['점 ㄷ', '점 ㄹ', '점 ㅁ', '점 ㅂ', '점 ㅅ'];
        const wrongs = allChoices.filter(x => x !== ansStr);
        const ch = H.choices(R, ansStr, wrongs);

        let desc = '';
        if (target === '둔각삼각형') desc = '한 각이 둔각인 둔각삼각형이';
        else if (target === '직각삼각형') desc = '한 각이 직각인 직각삼각형이';
        else desc = '세 각이 모두 예각인 예각삼각형이';

        return {
          question: `선분 ${segNames[0]}${segNames[1]}과 한 점을 이어 ${target}을 그리려고 합니다. 어느 점과 이어야 하는지 고르세요.`,
          figure: {
            tool: 'drawGridDotTriE123H',
            input: {
              mode: 'segDots',
              seg: [[110, 145], [250, 145]],
              segLabels: segNames,
              dots
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `선분 ${segNames[0]}${segNames[1]}의 양 끝 점과 ${ansStr}을 이으면 ${desc} 된다.`
        };
      }
    };
  }

  // 번호 4, 5 (묶음 3, 3단계)
  T.push(makeSegDotsSymbolGen('w41103', [4, 5], 3));

  // 묶음 4 (번호 6) - 3단계: 그림에서 정삼각형(또는 이등변삼각형) 모두 고르기
  T.push({
    id: 'w41104',
    name: '도형 중에서 정삼각형 모두 고르기',
    pages: [6],
    level: 3,
    gen(R) {
      // 정삼각형 좌표 (한 변의 길이 = 60, 높이 ≈ 52)
      const eqPool = [
        [[50, 19], [20, 71], [80, 71]], // 위쪽 꼭짓점
        [[20, 25], [80, 25], [50, 77]], // 아래쪽 꼭짓점
        [[24, 50], [76, 20], [76, 80]], // 왼쪽 꼭짓점
        [[76, 50], [24, 20], [24, 80]]  // 오른쪽 꼭짓점
      ];
      // 정삼각형이 아닌 삼각형 좌표 (변의 길이가 확연히 다름)
      const nonEqPool = [
        [[50, 12], [22, 82], [78, 82]], // 뾰족한 이등변삼각형
        [[20, 18], [20, 80], [82, 80]], // 직각삼각형
        [[10, 75], [30, 20], [90, 75]], // 일반 삼각형
        [[10, 30], [90, 30], [70, 70]], // 일반 둔각삼각형
        [[50, 32], [12, 78], [88, 78]]  // 납작한 이등변삼각형
      ];

      const labels = ['가', '나', '다', '라'];
      const eqIdxs = R.sample([0, 1, 2, 3], 2).sort((a, b) => a - b);
      const eqShapes = R.sample(eqPool, 2);
      const nonEqShapes = R.sample(nonEqPool, 2);

      let ePtr = 0, nPtr = 0;
      const items = labels.map((lb, idx) => {
        const isEq = eqIdxs.includes(idx);
        const pts = isEq ? eqShapes[ePtr++] : nonEqShapes[nPtr++];
        return { label: lb, pts };
      });

      const correctStr = `${labels[eqIdxs[0]]}, ${labels[eqIdxs[1]]}`;
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correctStr);
      const ch = H.choices(R, correctStr, wrongs);

      return {
        question: '정삼각형을 모두 고른 것을 고르세요.',
        figure: {
          tool: 'drawTriChoicesE123H',
          input: { mode: 'boxTris', borderColor: '초록', items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `세 변의 길이가 모두 같은 삼각형(정삼각형)을 찾으면 ${correctStr}이다.`
      };
    }
  });

  // 묶음 5 (번호 7, 8) - 2단계: 세 변의 길이의 합이 주어진 정삼각형의 한 변의 길이
  T.push({
    id: 'w41105',
    name: '세 변의 길이의 합으로 정삼각형의 한 변의 길이 구하기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const side = R.int(4, 29);
      const sum = side * 3;
      const style = R.int(0, 1);
      const question = style === 0
        ? `세 변의 길이의 합이 $${sum}\\text{ cm}$인 정삼각형이 있습니다. 이 정삼각형의 한 변의 길이는 몇 $\\text{cm}$인지 구하세요.`
        : `세 변의 길이의 합이 $${sum}\\text{ cm}$인 정삼각형의 한 변의 길이는 몇 $\\text{cm}$인지 쓰세요.`;

      return {
        question,
        answer: side,
        solution: `정삼각형은 세 변의 길이가 모두 같으므로 한 변의 길이는 $${sum} \\div 3 = ${side}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 6 (번호 9, 10) - 3단계: 막대 3개를 변으로 하는 이등변삼각형 만들기
  T.push({
    id: 'w41106',
    name: '막대 3개로 이등변삼각형이나 정삼각형 만들기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const colors = ['분홍', '초록', '노랑', '파랑', '보라', '주황'];
      const target = R.pick(['이등변삼각형', '정삼각형']);
      const useGaNa = R.int(0, 1) === 0;
      const labels = useGaNa ? ['가', '나', '다'] : ['ㄱ', 'ㄴ', 'ㄷ'];

      const lensPool = [50, 60, 75, 90];
      const [l1, l2, l3] = R.sample(lensPool, 3);
      const [c1, c2, c3] = R.sample(colors, 3);

      // 정삼각형 그룹 (세 막대 길이 같음)
      const eqGroup = [
        { len: l1, color: c1 },
        { len: l1, color: c1 },
        { len: l1, color: c1 }
      ];
      // 이등변삼각형(정삼각형 아님) 그룹 (두 막대만 길이 같음)
      const isoBars = R.shuffle([
        { len: l1, color: c1 },
        { len: l1, color: c1 },
        { len: l2, color: c2 }
      ]);
      // 세 막대 모두 다른 그룹
      const scaBars1 = R.shuffle([
        { len: l1, color: c1 },
        { len: l2, color: c2 },
        { len: l3, color: c3 }
      ]);
      const [la, lb, lc] = R.sample(lensPool, 3);
      const [ca, cb, cc] = R.sample(colors, 3);
      const scaBars2 = R.shuffle([
        { len: la, color: ca },
        { len: lb, color: cb },
        { len: lc, color: cc }
      ]);

      let groupData;
      if (target === '이등변삼각형') {
        const useEq = R.int(0, 1) === 0;
        groupData = R.shuffle([
          { ok: true, bars: useEq ? eqGroup : isoBars },
          { ok: false, bars: scaBars1 },
          { ok: false, bars: scaBars2 }
        ]);
      } else {
        groupData = R.shuffle([
          { ok: true, bars: eqGroup },
          { ok: false, bars: isoBars },
          { ok: false, bars: scaBars1 }
        ]);
      }

      const groups = groupData.map((g, i) => ({
        label: labels[i],
        bars: g.bars
      }));
      const correctIdx = groupData.findIndex(g => g.ok);
      const correctLabel = labels[correctIdx];
      const wrongPool = useGaNa
        ? ['가', '나', '다', '가, 나', '나, 다', '가, 다']
        : ['ㄱ', 'ㄴ', 'ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄷ'];
      const wrongs = wrongPool.filter(x => x !== correctLabel);
      const ch = H.choices(R, correctLabel, wrongs);

      const reason = target === '이등변삼각형'
        ? '두 변의 길이가 같아야 하므로 길이가 같은 막대가 $2$개 이상 있는'
        : '세 변의 길이가 모두 같아야 하므로 길이가 모두 같은 막대 $3$개가 있는';

      return {
        question: `막대 $3$개를 변으로 하는 ${target}을 만들 수 있는 것의 기호를 고르세요.`,
        figure: {
          tool: 'drawTriSpecialE122H',
          input: { mode: 'bars', groups }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${target}은 ${reason} ${correctLabel}이다.`
      };
    }
  });

  // 묶음 7 (번호 11, 12) - 3단계: 삼각형의 두 각의 크기로 삼각형의 종류 판별하기
  T.push({
    id: 'w41107',
    name: '삼각형의 두 각의 크기로 예각·직각·둔각삼각형 찾기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      // 예각삼각형이 되는 두 각: 두 각이 모두 예각이고 합이 95°~170°
      const acutePairs = [
        [65, 35], [70, 40], [85, 50], [30, 70], [60, 50],
        [55, 65], [75, 45], [80, 55], [65, 60], [50, 75], [45, 65]
      ];
      // 직각삼각형이 되는 두 각: 한 각이 90°이거나 두 각의 합이 90°
      const rightPairs = [
        [90, 30], [20, 70], [45, 45], [35, 55], [90, 40],
        [60, 30], [25, 65], [50, 40], [90, 50], [15, 75]
      ];
      // 둔각삼각형이 되는 두 각: 한 각이 둔각이거나 두 각의 합이 90°보다 작음
      const obtusePairs = [
        [40, 40], [55, 110], [60, 20], [35, 45], [30, 50],
        [25, 45], [105, 35], [120, 25], [30, 35], [45, 25], [100, 40]
      ];

      const target = R.pick(['둔각삼각형', '예각삼각형', '직각삼각형']);
      let correctPair, wrongPairs;
      if (target === '둔각삼각형') {
        correctPair = R.pick(obtusePairs);
        wrongPairs = [...R.sample(acutePairs, 3), ...R.sample(rightPairs, 2)];
      } else if (target === '예각삼각형') {
        correctPair = R.pick(acutePairs);
        wrongPairs = [...R.sample(obtusePairs, 3), ...R.sample(rightPairs, 2)];
      } else {
        correctPair = R.pick(rightPairs);
        wrongPairs = [...R.sample(acutePairs, 3), ...R.sample(obtusePairs, 2)];
      }

      const fmt = (p) => `$${p[0]}^\\circ$, $${p[1]}^\\circ$`;
      const correctStr = fmt(correctPair);
      const wrongStrs = wrongPairs.map(fmt);
      const ch = H.choices(R, correctStr, wrongStrs);

      const third = 180 - correctPair[0] - correctPair[1];

      return {
        question: `삼각형의 세 각 중 두 각의 크기를 나타낸 것입니다. ${target}은 어느 것인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 각의 크기가 ${correctStr}일 때 나머지 한 각의 크기는 $180^\\circ - ${correctPair[0]}^\\circ - ${correctPair[1]}^\\circ = ${third}^\\circ$이므로 ${target}이다.`
      };
    }
  });

  // 묶음 8 (번호 13, 14) - 3단계: 각도가 표시된 여러 삼각형 중 이등변삼각형 찾기
  T.push({
    id: 'w41108',
    name: '각의 크기를 보고 이등변삼각형 찾기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      // 이등변삼각형 각도 세트 (두 각이 같음, 일부는 나머지 한 각을 숨김)
      const isoPool = [
        { angles: [80, 50, 50] },
        { angles: [120, 30, 30] },
        { angles: [40, 70, 70] },
        { angles: [50, 65, 65] },
        { angles: [100, 40, 40] },
        { angles: [70, 55, 55] },
        { angles: [{ v: 65, show: '' }, 50, 65] },
        { angles: [45, { v: 45, show: '' }, 90] }
      ];
      // 이등변삼각형이 아닌 삼각형 각도 세트
      const nonIsoPool = [
        { angles: [70, 50, 60] },
        { angles: [120, 35, 25] },
        { angles: [{ v: 50, show: '' }, 90, 40] },
        { angles: [50, 55, 75] },
        { angles: [85, 50, 45] },
        { angles: [100, 45, 35] },
        { angles: [65, 75, 40] }
      ];

      const mode = R.int(0, 1); // 0: 3개 중 2개 고르기(번호 13), 1: 4개 중 1개 고르기(번호 14)
      if (mode === 0) {
        const labels = ['가', '나', '다'];
        const isos = R.sample(isoPool, 2);
        const nonIso = R.pick(nonIsoPool);
        const nonIsoIdx = R.int(0, 2);

        let iPtr = 0;
        const items = labels.map((lb, idx) => {
          const src = idx === nonIsoIdx ? nonIso : isos[iPtr++];
          return { label: lb, kind: 'triangle', angles: src.angles };
        });

        const correctLabels = labels.filter((_, idx) => idx !== nonIsoIdx).join(', ');
        const allChoices = ['가, 나', '가, 다', '나, 다', '가', '나', '다'];
        const wrongs = allChoices.filter(x => x !== correctLabels);
        const ch = H.choices(R, correctLabels, wrongs);

        return {
          question: '이등변삼각형을 모두 찾아 바르게 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawAngleExact',
            input: { kind: 'group', cols: 3, items }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 각의 크기가 같은 삼각형을 모두 찾으면 ${correctLabels}이다.`
        };
      } else {
        const labels = ['가', '나', '다', '라'];
        const iso = R.pick(isoPool);
        const nonIsos = R.sample(nonIsoPool, 3);
        const isoIdx = R.int(0, 3);

        let nPtr = 0;
        const items = labels.map((lb, idx) => {
          const src = idx === isoIdx ? iso : nonIsos[nPtr++];
          return { label: lb, kind: 'triangle', angles: src.angles };
        });

        const correctLabel = labels[isoIdx];
        const allChoices = ['가', '나', '다', '라', '가, 나', '다, 라'];
        const wrongs = allChoices.filter(x => x !== correctLabel);
        const ch = H.choices(R, correctLabel, wrongs);

        return {
          question: '이등변삼각형을 찾아 기호를 고르세요.',
          figure: {
            tool: 'drawAngleExact',
            input: { kind: 'group', cols: 2, items }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 각의 크기가 같은 삼각형은 이등변삼각형이므로 ${correctLabel}이다.`
        };
      }
    }
  });

  // 묶음 9, 10 (번호 15, 16) - 2단계, 3단계: 각도가 표시된 삼각형 중 정삼각형 찾기
  function makeFindEquilateralByAnglesGen(id, pages, level, count) {
    return {
      id,
      name: `각의 크기를 보고 정삼각형 찾기 (${level}단계)`,
      pages,
      level,
      gen(R) {
        const eqAngles = [
          [60, 60, 60],
          [{ v: 60, show: '' }, 60, 60],
          [60, { v: 60, show: '' }, 60]
        ];
        const nonEqPool = [
          [105, 45, 30],
          [70, 70, 40],
          [80, 60, 40],
          [80, 50, 50],
          [50, 30, 100],
          [110, 40, 30],
          [50, 65, 65],
          [75, 55, 50],
          [90, 60, 30]
        ];

        const labels = count === 3 ? ['가', '나', '다'] : ['가', '나', '다', '라'];
        const eqIdx = R.int(0, count - 1);
        const eqChoice = R.pick(eqAngles);
        const nonEqs = R.sample(nonEqPool, count - 1);

        let nPtr = 0;
        const items = labels.map((lb, idx) => ({
          label: lb,
          kind: 'triangle',
          angles: idx === eqIdx ? eqChoice : nonEqs[nPtr++]
        }));

        const correctLabel = labels[eqIdx];
        const allChoices = count === 3
          ? ['가', '나', '다', '가, 나', '나, 다']
          : ['가', '나', '다', '라', '가, 다'];
        const wrongs = allChoices.filter(x => x !== correctLabel);
        const ch = H.choices(R, correctLabel, wrongs);

        return {
          question: '정삼각형을 찾아 기호를 고르세요.',
          figure: {
            tool: 'drawAngleExact',
            input: { kind: 'group', cols: count === 3 ? 3 : 2, items }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `정삼각형은 세 각의 크기가 모두 $60^\\circ$이므로 ${correctLabel}이다.`
        };
      }
    };
  }

  // 번호 15 (묶음 9, 2단계)
  T.push(makeFindEquilateralByAnglesGen('w41109', [15], 2, 3));
  // 번호 16 (묶음 10, 3단계)
  T.push(makeFindEquilateralByAnglesGen('w41110', [16], 3, 4));

  // 묶음 11 (번호 17) - 2단계: 이등변삼각형의 성질을 이용하여 밑각의 크기 구하기
  T.push({
    id: 'w41111',
    name: '이등변삼각형의 한 밑각의 크기 구하기',
    pages: [17],
    level: 2,
    gen(R) {
      const len = R.int(5, 20);
      const baseDeg = R.pick([30, 35, 40, 45, 50, 55, 65, 70, 75]);
      const topDeg = 180 - 2 * baseDeg;
      const blankSide = R.int(0, 1); // 0: 오른쪽 빈칸, 1: 왼쪽 빈칸

      const leftAngle = blankSide === 1
        ? { v: baseDeg, show: '□°' }
        : { v: baseDeg, show: `${baseDeg}°` };
      const rightAngle = blankSide === 0
        ? { v: baseDeg, show: '□°' }
        : { v: baseDeg, show: `${baseDeg}°` };

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'triangle',
            angles: [{ v: topDeg, show: '' }, leftAngle, rightAngle],
            sideText: [`${len} cm`, `${len} cm`]
          }
        },
        answer: baseDeg,
        solution: `두 변의 길이가 각각 $${len}\\text{ cm}$로 같은 이등변삼각형이므로 길이가 같은 두 변에 있는 두 각의 크기가 같다. 따라서 □ 안에 알맞은 수는 $${baseDeg}$이다.`
      };
    }
  });

  // 묶음 12 (번호 18) - 3단계: 이등변삼각형에서 나머지 한 각의 크기 구하기
  T.push({
    id: 'w41112',
    name: '이등변삼각형에서 나머지 한 각의 크기 구하기',
    pages: [18],
    level: 3,
    gen(R) {
      // 꼭짓점 0(왼쪽 위), 1(오른쪽 위), 2(아래)
      // 변 0-2 와 변 1-2 의 길이가 같은 역삼각형 모양 이등변삼각형
      const baseDeg = R.pick([40, 45, 50, 55, 65, 70, 75]);
      const topDeg = 180 - 2 * baseDeg;
      const mode = R.int(0, 1); // 0: 밑각과 꼭지각을 주고 다른 밑각 구하기, 1: 두 밑각 중 하나를 주고 꼭지각 구하기

      const pts = [[60, 35], [190, 35], [160, 165]];
      let angles, ans, sol;
      if (mode === 0) {
        angles = [
          { v: 0, p: 2, q: 1, label: `${baseDeg}°` },
          { v: 1, p: 0, q: 2, label: `${topDeg}°` },
          { v: 2, p: 1, q: 0, label: '□°' }
        ];
        ans = baseDeg;
        sol = `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 $180^\\circ - ${baseDeg}^\\circ - ${topDeg}^\\circ = ${baseDeg}^\\circ$이다.`;
      } else {
        angles = [
          { v: 0, p: 2, q: 1, label: `${baseDeg}°` },
          { v: 1, p: 0, q: 2, label: '□°' },
          { v: 2, p: 1, q: 0, label: `${baseDeg}°` }
        ];
        ans = topDeg;
        sol = `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 $180^\\circ - ${baseDeg}^\\circ - ${baseDeg}^\\circ = ${topDeg}^\\circ$이다.`;
      }

      return {
        question: '이등변삼각형입니다. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTriGeoE123H',
          input: { mode: 'singleTri', pts, angles }
        },
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 13 (번호 19) - 2단계: 정삼각형의 한 각의 크기 구하기 (빈칸 1개)
  T.push({
    id: 'w41113',
    name: '정삼각형의 한 각의 크기 구하기',
    pages: [19],
    level: 2,
    gen(R) {
      const len = R.int(4, 25);
      const askVertex = R.int(0, 2);
      const pts = [[125, 25], [45, 165], [205, 165]];
      const sides = [
        { a: 0, b: 1, label: `${len} cm` },
        { a: 0, b: 2, label: `${len} cm` },
        { a: 1, b: 2, label: `${len} cm` }
      ];
      const angleConfigs = [
        { v: 0, p: 1, q: 2, label: '□°' },
        { v: 1, p: 2, q: 0, label: '□°' },
        { v: 2, p: 0, q: 1, label: '□°' }
      ];

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTriGeoE123H',
          input: {
            mode: 'singleTri',
            pts,
            sides,
            angles: [angleConfigs[askVertex]]
          }
        },
        answer: 60,
        solution: `세 변의 길이가 모두 $${len}\\text{ cm}$로 같으므로 정삼각형이다. 정삼각형의 세 각의 크기는 모두 $60^\\circ$이므로 □ 안에 알맞은 수는 $60$이다.`
      };
    }
  });

  // 묶음 13 (번호 20) - 2단계: 정삼각형의 두 각의 크기 구하기 (㉠, ㉡)
  T.push({
    id: 'w41114',
    name: '정삼각형이나 이등변삼각형의 두 각의 크기 구하기',
    pages: [20],
    level: 2,
    gen(R) {
      const len = R.int(5, 25);
      const isEq = R.int(0, 2) === 0; // 정삼각형 또는 이등변삼각형 변형으로 20종 이상 확보
      const pts = [[80, 25], [50, 165], [195, 115]];

      if (isEq) {
        const sides = [
          { a: 0, b: 1, label: `${len} cm` },
          { a: 0, b: 2, label: `${len} cm` },
          { a: 1, b: 2, label: `${len} cm` }
        ];
        const angles = [
          { v: 1, p: 2, q: 0, label: '㉠°' },
          { v: 2, p: 0, q: 1, label: '㉡°' }
        ];
        const correct = '$60$, $60$';
        const wrongs = ['$50$, $50$', '$45$, $45$', '$60$, $50$', '$70$, $70$', '$90$, $60$'];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawTriGeoE123H',
            input: { mode: 'singleTri', pts, sides, angles }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `세 변의 길이가 모두 $${len}\\text{ cm}$로 같은 정삼각형이므로 세 각의 크기는 모두 $60^\\circ$이다. 따라서 ㉠은 $60$, ㉡은 $60$이다.`
        };
      } else {
        const topDeg = R.pick([40, 50, 70, 80]);
        const baseDeg = (180 - topDeg) / 2;
        const sides = [
          { a: 0, b: 1, label: `${len} cm` },
          { a: 0, b: 2, label: `${len} cm` }
        ];
        const angles = [
          { v: 0, p: 1, q: 2, label: `${topDeg}°` },
          { v: 1, p: 2, q: 0, label: '㉠°' },
          { v: 2, p: 0, q: 1, label: '㉡°' }
        ];
        const correct = `$${baseDeg}$, $${baseDeg}$`;
        const wrongs = [
          `$${topDeg}$, $${topDeg}$`,
          `$${baseDeg + 10}$, $${baseDeg + 10}$`,
          `$${baseDeg - 10}$, $${baseDeg - 10}$`,
          `$60$, $60$`,
          `$${topDeg}$, $${baseDeg}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawTriGeoE123H',
            input: { mode: 'singleTri', pts, sides, angles }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 변의 길이가 $${len}\\text{ cm}$로 같은 이등변삼각형이므로 두 밑각의 크기는 $(180^\\circ - ${topDeg}^\\circ) \\div 2 = ${baseDeg}^\\circ$로 같다.`
        };
      }
    }
  });

  // 묶음 14 (번호 21, 22) - 3단계: 이등변삼각형이 아닌 이유 완성하기 (㉠, ㉡)
  T.push({
    id: 'w41115',
    name: '이등변삼각형이 아닌 이유에서 빈칸 채우기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const pairs = [
        [70, 50], [85, 50], [75, 45], [80, 40], [65, 55],
        [70, 45], [85, 40], [60, 50], [75, 50], [80, 45],
        [65, 45], [95, 40], [100, 35], [70, 55], [85, 55],
        [60, 45], [75, 40], [80, 35], [90, 40], [65, 50], [100, 45], [95, 45], [110, 40], [105, 30], [110, 30]
      ];
      const [topA, leftA] = R.pick(pairs.filter(([a, b]) => new Set([a, b, 180 - a - b]).size === 3));
      const rightA = 180 - topA - leftA;

      const correct = `$${leftA}$, $${rightA}$`;
      const wrongs = [
        `$${leftA}$, $${topA}$`,
        `$${topA}$, $${rightA}$`,
        `$${leftA}$, $${rightA + 10}$`,
        `$${leftA}$, $${rightA - 5}$`,
        `$${rightA}$, $${leftA}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `주어진 도형이 이등변삼각형이 아닌 이유를 적은 것입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n[이유] 나머지 한 각의 크기는 $180^\\circ - ${topA}^\\circ -$ ㉠$^\\circ =$ ㉡$^\\circ$입니다. 따라서 크기가 같은 두 각이 없으므로 이등변삼각형이 아닙니다.`,
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'triangle',
            angles: [topA, leftA, { v: rightA, show: '' }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나머지 한 각의 크기는 $180^\\circ - ${topA}^\\circ - ${leftA}^\\circ = ${rightA}^\\circ$이므로 ㉠은 $${leftA}$, ㉡은 $${rightA}$이다.`
      };
    }
  });

  // 묶음 15 (번호 23) - 4단계: 나머지 한 각의 크기를 구하고 어떤 삼각형인지 찾기
  T.push({
    id: 'w41116',
    name: '나머지 한 각의 크기를 구하고 삼각형의 종류 말하기',
    pages: [23],
    level: 4,
    gen(R) {
      const pool = [
        { a: 56, b: 44, c: 80, type: '예각삼각형' },
        { a: 62, b: 48, c: 70, type: '예각삼각형' },
        { a: 55, b: 60, c: 65, type: '예각삼각형' },
        { a: 46, b: 54, c: 80, type: '예각삼각형' },
        { a: 52, b: 63, c: 65, type: '예각삼각형' },
        { a: 48, b: 57, c: 75, type: '예각삼각형' },
        { a: 50, b: 40, c: 90, type: '직각삼각형' },
        { a: 35, b: 55, c: 90, type: '직각삼각형' },
        { a: 28, b: 62, c: 90, type: '직각삼각형' },
        { a: 32, b: 43, c: 105, type: '둔각삼각형' },
        { a: 25, b: 45, c: 110, type: '둔각삼각형' },
        { a: 36, b: 34, c: 110, type: '둔각삼각형' },
        { a: 28, b: 42, c: 110, type: '둔각삼각형' }
      ];
      const item = R.pick(pool);
      const { a, b, c, type } = item;

      const correct = `$${c}$, ${type}`;
      const wrongTypes = ['예각삼각형', '직각삼각형', '둔각삼각형'].filter(t => t !== type);
      const wrongs = [
        `$${c}$, ${wrongTypes[0]}`,
        `$${c}$, ${wrongTypes[1]}`,
        `$${c + 10}$, ${type}`,
        `$${c + 10}$, ${wrongTypes[0]}`,
        `$${c - 10}$, ${wrongTypes[1]}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '삼각형의 ㉠에 알맞은 각의 크기와 어떤 삼각형인지 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'triangle',
            angles: [a, b, { v: c, show: '㉠°' }],
            fill: '#D9F0E9'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나머지 한 각의 크기는 $180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$이므로 ㉠은 $${c}$이고, 이 삼각형은 ${type}이다.`
      };
    }
  });

  // 묶음 16, 17 (번호 24, 25) - 3단계: 선분과 점 ①~⑤ 중 하나를 이어 삼각형 그리기
  T.push({
    id: 'w41117',
    name: '선분과 점 ①~⑤ 중 한 점을 이어 삼각형 만들기',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const segLabels = R.pick([['ㄱ', 'ㄴ'], ['ㄴ', 'ㄷ'], ['ㄷ', 'ㄹ']]);
      const target = R.pick(['예각삼각형', '직각삼각형', '둔각삼각형']);

      // dotRatios: 0 또는 1 이면 직각삼각형, (0, 1) 사이(hRatio=0.7 이므로 0.7 > 0.5)면 예각삼각형, <0 또는 >1 이면 둔각삼각형
      let dotRatios, correctNum;
      if (target === '예각삼각형') {
        const variant = R.int(0, 2);
        if (variant === 0) {
          dotRatios = [-0.3, 0, 0.4, 1.0, 1.3];
          correctNum = '③';
        } else if (variant === 1) {
          dotRatios = [-0.35, -0.1, 0, 0.5, 1.0];
          correctNum = '④';
        } else {
          dotRatios = [0, 0.45, 1.0, 1.25, 1.45];
          correctNum = '②';
        }
      } else if (target === '직각삼각형') {
        const variant = R.int(0, 1);
        if (variant === 0) {
          dotRatios = [-0.35, 0, 1.15, 1.3, 1.45];
          correctNum = '②';
        } else {
          dotRatios = [-0.5, -0.25, 0.4, 1.0, 1.35];
          correctNum = '④';
        }
      } else {
        const variant = R.int(0, 1);
        if (variant === 0) {
          dotRatios = [-0.35, 0, 0.3, 0.7, 1.0];
          correctNum = '①';
        } else {
          dotRatios = [0, 0.3, 0.65, 1.0, 1.35];
          correctNum = '⑤';
        }
      }

      const allNums = ['①', '②', '③', '④', '⑤'];
      const wrongs = allNums.filter(n => n !== correctNum);
      const ch = { choices: ['①', '②', '③', '④', '⑤'], answer: ['①', '②', '③', '④', '⑤'].indexOf(correctNum) + 1 };

      return {
        question: `선분 ${segLabels[0]}${segLabels[1]}의 양 끝과 한 점을 이어 ${target}을 그리려고 합니다. 어느 점과 이어야 하는지 고르세요.`,
        figure: {
          tool: 'drawSegDotsE124H',
          input: { segLabels, dotRatios, hRatio: 0.7 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `선분 ${segLabels[0]}${segLabels[1]}의 양 끝과 점 ${correctNum}을 이으면 ${target}이 된다.`
      };
    }
  });

  // 묶음 18 (번호 26) - 4단계: 선분 ㄱㄴ과 한 점을 이어 삼각형 그리기
  T.push(makeSegDotsSymbolGen('w41118', [26], 4));

  // 묶음 19 (번호 27, 28) - 2단계: 주어진 선분을 한 변으로 하여 삼각형 그리기
  T.push({
    id: 'w41119',
    name: '주어진 선분과 아래쪽의 한 점을 이어 삼각형 만들기',
    pages: [27, 28],
    level: 2,
    gen(R) {
      const segLabels = R.pick([['ㄱ', 'ㄴ'], ['ㄴ', 'ㄷ'], ['ㄷ', 'ㄹ']]);
      const target = R.pick(['둔각삼각형', '직각삼각형', '예각삼각형']);

      // 선분: (100, 45) ~ (240, 45), 아래쪽 점 y = 135 (높이 90 > 반지름 70)
      // x=100 또는 x=240: 직각, 100<x<240: 예각, x<100 또는 x>240: 둔각
      let dotXs, correctLabel;
      const dotLabels = ['①', '②', '③', '④', '⑤'];
      if (target === '둔각삼각형') {
        const side = R.int(0, 1);
        if (side === 0) {
          dotXs = [100, 145, 195, 240, 290];
          correctLabel = '⑤';
        } else {
          dotXs = [55, 100, 150, 200, 240];
          correctLabel = '①';
        }
      } else if (target === '직각삼각형') {
        const side = R.int(0, 1);
        if (side === 0) {
          dotXs = [55, 100, 265, 290, 315];
          correctLabel = '②';
        } else {
          dotXs = [50, 75, 240, 275, 310];
          correctLabel = '③';
        }
      } else {
        dotXs = [55, 100, 170, 240, 290];
        correctLabel = '③';
      }

      const dots = dotLabels.map((lb, i) => ({ x: dotXs[i], y: 135, label: lb }));
      const wrongs = dotLabels.filter(x => x !== correctLabel);
      const ch = { choices: ['①', '②', '③', '④', '⑤'], answer: ['①', '②', '③', '④', '⑤'].indexOf(correctLabel) + 1 };

      return {
        question: `주어진 선분 ${segLabels[0]}${segLabels[1]}을 한 변으로 하여 ${target}을 그리려고 합니다. ${target}이 될 수 있는 점의 위치는 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawGridDotTriE123H',
          input: {
            mode: 'segDots',
            seg: [[100, 45], [240, 45]],
            segLabels,
            dots
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `선분 ${segLabels[0]}${segLabels[1]}의 양 끝과 점 ${correctLabel}을 이으면 ${target}이 된다.`
      };
    }
  });

  // 묶음 20 (번호 29) - 4단계: 변의 길이와 각의 크기를 보고 삼각형의 이름 모두 찾기
  T.push({
    id: 'w41120',
    name: '삼각형의 변의 길이와 모양을 보고 알맞은 이름 모두 고르기',
    pages: [29],
    level: 4,
    gen(R) {
      const places = [
        ['대릉원', '첨성대', '동궁과 월지'],
        ['도서관', '학교', '공원'],
        ['박물관', '시청', '미술관'],
        ['우체국', '소방서', '경찰서']
      ];
      const [p1, p2, p3] = R.pick(places);
      const dist = R.pick([250, 300, 400, 450, 500, 550, 600, 650, 700, 800]);
      const shapeType = R.pick(['obtuseIso', 'acuteIso', 'rightIso', 'equilateral']);

      let pts, sides, correctPair, desc;
      if (shapeType === 'obtuseIso') {
        pts = [[40, 47], [140, 130], [270, 130]];
        sides = [
          { a: 0, b: 1, label: `${dist} m` },
          { a: 1, b: 2, label: `${dist} m` }
        ];
        correctPair = '가, 마';
        desc = '두 변의 길이가 같고 한 각이 둔각이므로 이등변삼각형이면서 둔각삼각형';
      } else if (shapeType === 'acuteIso') {
        pts = [[150, 20], [95, 150], [205, 150]];
        sides = [
          { a: 0, b: 1, label: `${dist} m` },
          { a: 0, b: 2, label: `${dist} m` }
        ];
        correctPair = '가, 다';
        desc = '두 변의 길이가 같고 세 각이 모두 예각이므로 이등변삼각형이면서 예각삼각형';
      } else if (shapeType === 'rightIso') {
        pts = [[70, 30], [70, 145], [185, 145]];
        sides = [
          { a: 0, b: 1, label: `${dist} m` },
          { a: 1, b: 2, label: `${dist} m` }
        ];
        correctPair = '가, 라';
        desc = '두 변의 길이가 같고 한 각이 직각이므로 이등변삼각형이면서 직각삼각형';
      } else {
        pts = [[150, 25], [80, 146], [220, 146]];
        sides = [
          { a: 0, b: 1, label: `${dist} m` },
          { a: 1, b: 2, label: `${dist} m` },
          { a: 0, b: 2, label: `${dist} m` }
        ];
        correctPair = '가, 나, 다';
        desc = '세 변의 길이가 모두 같고 세 각이 모두 예각이므로 이등변삼각형, 정삼각형, 예각삼각형';
      }

      const ptNames = [p1, p2, p3];
      const pool = ['가, 다', '가, 라', '가, 마', '나, 다', '다, 라', '가, 나, 다'];
      const wrongs = pool.filter(x => x !== correctPair);
      const ch = H.choices(R, correctPair, wrongs);

      return {
        question: `${p1}, ${p2}, ${p3}의 위치를 세 꼭짓점으로 하는 삼각형은 다음과 같습니다. <보기>에서 이 삼각형의 이름이 될 수 있는 것을 모두 찾아 바르게 짝 지은 것을 고르세요.\n<보기>\n가. 이등변삼각형   나. 정삼각형   다. 예각삼각형\n라. 직각삼각형     마. 둔각삼각형`,
        figure: {
          tool: 'drawTriGeoE123H',
          input: { mode: 'singleTri', pts, sides, ptNames }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 삼각형은 ${desc}이다. 따라서 알맞은 것은 ${correctPair}이다.`
      };
    }
  });

  // 묶음 21 (번호 30, 31) - 3단계: 모눈종이 위의 삼각형을 보고 알맞은 이름 모두 고르기
  T.push({
    id: 'w41121',
    name: '모눈종이 위의 삼각형을 보고 알맞은 이름 모두 고르기',
    pages: [30, 31],
    level: 3,
    gen(R) {
      // 6x6 모눈종이 위의 삼각형들
      const shapes = [
        // 번호 30: 둔각 이등변삼각형 (밑변 6칸, 높이 2칸 -> 꼭지각이 둔각)
        { poly: [[1, 0], [1, 6], [3, 3]], ans: '①, ⑤', desc: '두 변의 길이가 같고 한 각이 둔각이므로 이등변삼각형(①), 둔각삼각형(⑤)' },
        { poly: [[0, 4], [6, 4], [3, 2]], ans: '①, ⑤', desc: '두 변의 길이가 같고 한 각이 둔각이므로 이등변삼각형(①), 둔각삼각형(⑤)' },
        // 번호 31: 예각 이등변삼각형 (밑변 4칸, 높이 5칸 -> 세 각 모두 예각)
        { poly: [[3, 1], [1, 6], [5, 6]], ans: '①, ③', desc: '두 변의 길이가 같고 세 각이 모두 예각이므로 이등변삼각형(①), 예각삼각형(③)' },
        { poly: [[1, 1], [1, 5], [6, 3]], ans: '①, ③', desc: '두 변의 길이가 같고 세 각이 모두 예각이므로 이등변삼각형(①), 예각삼각형(③)' },
        // 직각 이등변삼각형 (가로 4칸, 세로 4칸 직각)
        { poly: [[1, 1], [1, 5], [5, 5]], ans: '①, ④', desc: '두 변의 길이가 같고 한 각이 직각이므로 이등변삼각형(①), 직각삼각형(④)' },
        { poly: [[1, 1], [5, 1], [5, 5]], ans: '①, ④', desc: '두 변의 길이가 같고 한 각이 직각이므로 이등변삼각형(①), 직각삼각형(④)' },
        // 일반 직각삼각형 (가로 3칸, 세로 5칸)
        { poly: [[1, 1], [1, 6], [4, 6]], ans: '④', desc: '세 변의 길이가 모두 다르고 한 각이 직각이므로 직각삼각형(④)' },
        // 일반 둔각삼각형
        { poly: [[2, 4], [5, 4], [1, 1]], ans: '⑤', desc: '세 변의 길이가 모두 다르고 한 각이 둔각이므로 둔각삼각형(⑤)' }
      ];

      const picked = R.pick(shapes);
      const allChoices = ['①, ③', '①, ④', '①, ⑤', '②, ③', '④', '⑤'];
      const wrongs = allChoices.filter(x => x !== picked.ans);
      const ch = H.choices(R, picked.ans, wrongs);

      return {
        question: '모눈종이에 그려진 삼각형에 알맞은 이름을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawGridDotTriE123H',
          input: {
            mode: 'gridTri',
            cols: 6,
            rows: 6,
            poly: picked.poly,
            surroundLabels: {
              top: ['① 이등변삼각형', '② 정삼각형'],
              bot: ['③ 예각삼각형', '④ 직각삼각형', '⑤ 둔각삼각형']
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 삼각형은 ${picked.desc}이다.`
      };
    }
  });

  // 묶음 22 (번호 32, 33, 34, 35) - 4단계: 조건에서 설명하는 삼각형 고르기
  T.push({
    id: 'w41122',
    name: '조건에서 설명하는 삼각형 고르기',
    pages: [32, 33, 34, 35],
    level: 4,
    gen(R) {
      // 도형 5종류 (각각 조건 조합이 유일함)
      // 1) 직각 이등변삼각형 (두 변 같음 + 직각)
      const rightIso = R.pick([
        [[15, 15], [15, 80], [80, 80]],
        [[15, 15], [80, 15], [80, 80]]
      ]);
      // 2) 둔각 이등변삼각형 (두 변 같음 + 둔각)
      const obtuseIso = R.pick([
        [[50, 35], [5, 75], [95, 75]],
        [[50, 75], [5, 35], [95, 35]]
      ]);
      // 3) 예각 이등변삼각형 (두 변 같음 + 모두 예각)
      const acuteIso = R.pick([
        [[50, 10], [25, 80], [75, 80]],
        [[15, 25], [15, 75], [85, 50]]
      ]);
      // 4) 일반 예각삼각형 (세 변의 길이가 다름: 약 61, 80, 72 + 모두 예각: 약 55°, 75°, 50°)
      const acuteScalene = [[35, 15], [10, 70], [88, 60]];
      // 5) 일반 둔각삼각형 (세 변의 길이가 다름 + 둔각)
      const obtuseScalene = R.pick([
        [[15, 15], [35, 75], [88, 75]],
        [[15, 78], [75, 70], [75, 15]]
      ]);

      const shapeList = R.shuffle([
        { key: 'rightIso', pts: rightIso },
        { key: 'obtuseIso', pts: obtuseIso },
        { key: 'acuteIso', pts: acuteIso },
        { key: 'acuteScalene', pts: acuteScalene },
        { key: 'obtuseScalene', pts: obtuseScalene }
      ]);

      const targetKey = R.pick(['acuteIso', 'obtuseIso', 'rightIso']);
      let cond3;
      if (targetKey === 'acuteIso') cond3 = '세 각이 모두 예각입니다.';
      else if (targetKey === 'obtuseIso') cond3 = '한 각이 둔각입니다.';
      else cond3 = '한 각이 직각입니다.';

      const conds = [
        '변이 3개입니다.',
        '두 변의 길이가 같습니다.',
        cond3
      ];

      const numLabels = ['①', '②', '③', '④', '⑤'];
      const correctIdx = shapeList.findIndex(s => s.key === targetKey);
      const correctStr = numLabels[correctIdx];
      const wrongs = numLabels.filter(x => x !== correctStr);
      const ch = { choices: ['①', '②', '③', '④', '⑤'], answer: ['①', '②', '③', '④', '⑤'].indexOf(correctStr) + 1 };

      return {
        question: '다음에서 설명하는 도형을 고르세요.',
        figure: {
          tool: 'drawTriChoicesE123H',
          input: {
            mode: 'choices5',
            conds,
            items: shapeList.map(s => ({ pts: s.pts }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 변의 길이가 같고 '${cond3}' 조건을 만족하는 삼각형은 ${correctStr}이다.`
      };
    }
  });

  // 묶음 23 (번호 36) - 2단계: 정삼각형(또는 삼각형)의 각의 성질로 삼각형의 이름 알아보기
  T.push({
    id: 'w41123',
    name: '삼각형의 각의 크기를 보고 삼각형의 이름 찾기',
    pages: [36],
    level: 2,
    gen(R) {
      const types = [
        {
          // 정삼각형 점판과 비슷한 비율의 역정삼각형 / 정삼각형
          poly: R.pick([[[1, 1], [5, 1], [3, 5]], [[3, 1], [1, 5], [5, 5]]]),
          text: '정삼각형의 세 각의 크기가 모두 $60^\\circ$이므로 정삼각형은 ㉠입니다.',
          ans: '예각삼각형',
          sol: '$60^\\circ$는 직각($90^\\circ$)보다 작은 예각이고 세 각이 모두 예각이므로 정삼각형은 예각삼각형이다.'
        },
        {
          poly: R.pick([[[1, 1], [1, 5], [5, 5]], [[1, 5], [5, 5], [5, 1]]]),
          text: '이 삼각형은 한 각의 크기가 $90^\\circ$(직각)이므로 ㉠입니다.',
          ans: '직각삼각형',
          sol: '한 각이 직각($90^\\circ$)인 삼각형은 직각삼각형이다.'
        },
        {
          poly: R.pick([[[0, 4], [6, 4], [3, 2]], [[1, 1], [3, 4], [6, 4]]]),
          text: '이 삼각형은 한 각의 크기가 $90^\\circ$보다 큰 둔각이므로 ㉠입니다.',
          ans: '둔각삼각형',
          sol: '한 각이 둔각($90^\\circ$보다 큰 각)인 삼각형은 둔각삼각형이다.'
        },
        {
          poly: R.pick([[[3, 1], [1, 5], [5, 5]], [[1, 1], [1, 5], [5, 3]]]),
          text: '이 삼각형은 두 변의 길이가 같으므로 ㉠입니다.',
          ans: '이등변삼각형',
          sol: '두 변의 길이가 같은 삼각형은 이등변삼각형이다.'
        }
      ];

      const item = R.pick(types);
      const allNames = ['예각삼각형', '직각삼각형', '둔각삼각형', '이등변삼각형', '정삼각형'];
      const wrongs = allNames.filter(n => n !== item.ans);
      const ch = H.choices(R, item.ans, wrongs);

      return {
        question: `그림을 보고 ㉠에 알맞은 삼각형의 이름을 고르세요.\n${item.text}`,
        figure: {
          tool: 'drawGridDotTriE123H',
          input: { mode: 'gridTri', cols: 6, rows: 6, poly: item.poly }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: item.sol
      };
    }
  });

  // 묶음 24 (번호 37) - 3단계: 모눈 위의 삼각형의 변과 각의 성질로 두 가지 이름 찾기 (㉠, ㉡)
  T.push({
    id: 'w41124',
    name: '변의 길이와 각의 크기에 따라 삼각형의 두 가지 이름 찾기',
    pages: [37],
    level: 3,
    gen(R) {
      const variants = [
        {
          poly: [[1, 1], [1, 5], [5, 3]],
          angleDesc: '세 각이 모두 예각이므로',
          ans: '이등변삼각형, 예각삼각형',
          sol: '두 변의 길이가 같으므로 이등변삼각형이고, 세 각이 모두 예각이므로 예각삼각형이다.'
        },
        {
          poly: [[3, 1], [1, 5], [5, 5]],
          angleDesc: '세 각이 모두 예각이므로',
          ans: '이등변삼각형, 예각삼각형',
          sol: '두 변의 길이가 같으므로 이등변삼각형이고, 세 각이 모두 예각이므로 예각삼각형이다.'
        },
        {
          poly: [[1, 1], [1, 5], [5, 5]],
          angleDesc: '한 각이 직각이므로',
          ans: '이등변삼각형, 직각삼각형',
          sol: '두 변의 길이가 같으므로 이등변삼각형이고, 한 각이 직각이므로 직각삼각형이다.'
        },
        {
          poly: [[0, 4], [6, 4], [3, 2]],
          angleDesc: '한 각이 둔각이므로',
          ans: '이등변삼각형, 둔각삼각형',
          sol: '두 변의 길이가 같으므로 이등변삼각형이고, 한 각이 둔각이므로 둔각삼각형이다.'
        }
      ];

      const item = R.pick(variants);
      const pool = [
        '이등변삼각형, 예각삼각형',
        '이등변삼각형, 직각삼각형',
        '이등변삼각형, 둔각삼각형',
        '정삼각형, 예각삼각형',
        '정삼각형, 둔각삼각형',
        '예각삼각형, 이등변삼각형'
      ];
      const wrongs = pool.filter(x => x !== item.ans);
      const ch = H.choices(R, item.ans, wrongs);

      return {
        question: `모눈종이에 그려진 삼각형을 보고 ㉠, ㉡에 알맞은 삼각형의 이름을 차례로 짝 지은 것을 고르세요.\n삼각형은 두 변의 길이가 같으므로 ㉠이고, ${item.angleDesc} ㉡입니다.`,
        figure: {
          tool: 'drawGridDotTriE123H',
          input: { mode: 'gridTri', cols: 6, rows: 6, poly: item.poly }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: item.sol
      };
    }
  });

  return {
    unit: 'w411',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w411',e)}}
