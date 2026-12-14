// ---- w539
if(!CALLS['w539']){CALLS['w539']=1;try{
/**
 * drawTriSpinnerw539(input) : 6등분 정삼각형 회전판을 그린다.
 * - colors: 길이 6의 색 이름 배열 (위쪽 왼쪽 칸부터 시계 방향)
 * - arrowDeg?: 화살표 각도 (기본 0: 위쪽)
 * 예시: { "colors": ["빨강","파랑","빨강","파랑","빨강","파랑"], "arrowDeg": 0 }
 */
function drawTriSpinnerw539(input) {
  const cmap = {
    '빨강': '#E2553A', '파랑': '#3B82F6', '노랑': '#FACC15',
    '초록': '#22C55E', '보라': '#A855F7', '주황': '#ED764B', '분홍': '#EC4899'
  };
  const cols = (input && input.colors) || ['노랑', '노랑', '노랑', '노랑', '노랑', '노랑'];
  const W = 220, H = 190;
  const V0 = [110, 18], V1 = [200, 170], V2 = [20, 170];
  const M01 = [155, 94], M12 = [110, 170], M20 = [65, 94];
  const G = [110, 119];
  const tris = [
    [V0, M01, G],
    [M01, V1, G],
    [V1, M12, G],
    [M12, V2, G],
    [V2, M20, G],
    [M20, V0, G]
  ];
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < 6; i++) {
    const p = tris[i];
    const fill = cmap[cols[i]] || '#D9F0E9';
    svg += '<polygon points="' + p[0][0] + ',' + p[0][1] + ' ' + p[1][0] + ',' + p[1][1] + ' ' + p[2][0] + ',' + p[2][1] + '" fill="' + fill + '" stroke="#1B3A5B" stroke-width="2" stroke-linejoin="round"/>';
  }
  svg += '<polygon points="' + V0[0] + ',' + V0[1] + ' ' + V1[0] + ',' + V1[1] + ' ' + V2[0] + ',' + V2[1] + '" fill="none" stroke="#1B3A5B" stroke-width="2.5" stroke-linejoin="round"/>';
  const deg = (input && typeof input.arrowDeg === 'number') ? input.arrowDeg : 0;
  svg += '<g transform="translate(' + G[0] + ',' + G[1] + ') rotate(' + deg + ')">';
  svg += '<polygon points="-3,0 -3,-32 -8,-32 0,-44 8,-32 3,-32 3,0" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.8" stroke-linejoin="round"/>';
  svg += '<circle cx="0" cy="0" r="5.5" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="2"/>';
  svg += '</g>';
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawTriSpinnerw539: drawTriSpinnerw539
};

REGISTER((function (H) {
  const T = [];

  const EV_ZERO = [
    '파란색 공만 5개 들어 있는 상자에서 꺼낸 공이 빨간색일 것입니다.',
    '노란색 구슬만 7개 들어 있는 주머니에서 꺼낸 구슬이 초록색일 것입니다.',
    '1부터 6까지의 눈이 있는 주사위를 굴리면 눈의 수가 8일 것입니다.',
    '1부터 6까지의 눈이 있는 주사위를 굴리면 눈의 수가 9일 것입니다.',
    '8월 한여름에 서울의 낮 기온이 영하 25°C일 것입니다.',
    '내일 아침에 해가 서쪽에서 뜰 것입니다.',
    '내일 저녁에 해가 동쪽으로 질 것입니다.',
    '강아지가 날개를 달고 하늘을 날 것입니다.',
    '동전 1개를 한 번 던지면 그림 면과 숫자 면이 동시에 나올 것입니다.',
    '2월 한 달은 35일까지 있을 것입니다.',
    '11월 달력에는 날짜가 31일까지 있을 것입니다.',
    '교실에 살아 있는 티라노사우루스가 나타날 것입니다.',
    '사람이 아무 장비 없이 물속에서 한 시간 동안 숨을 쉴 것입니다.',
    '빨간색 색연필만 6자루 들어 있는 필통에서 파란색 색연필을 꺼낼 것입니다.'
  ];
  const EV_HALF = [
    '은행에서 대기 번호표를 뽑으면 번호가 홀수일 것입니다.',
    '은행에서 대기 번호표를 뽑으면 번호가 짝수일 것입니다.',
    '1부터 6까지의 눈이 있는 주사위를 굴리면 눈의 수가 짝수일 것입니다.',
    '1부터 6까지의 눈이 있는 주사위를 굴리면 눈의 수가 홀수일 것입니다.',
    '1과 2가 적힌 수 카드 2장 중에서 1장을 고르면 1이 나올 것입니다.',
    '3과 4가 적힌 수 카드 2장 중에서 1장을 고르면 4가 나올 것입니다.',
    '500원짜리 동전 1개를 던지면 숫자 면이 나올 것입니다.',
    '100원짜리 동전 1개를 던지면 그림 면이 나올 것입니다.',
    '내년에 우리 반 담임 선생님은 여자 선생님일 것입니다.',
    '내일 태어나는 아기는 남자아이일 것입니다.',
    '빨간 공 3개와 파란 공 3개가 든 상자에서 공 1개를 꺼내면 빨간 공일 것입니다.',
    '노란 구슬 4개와 초록 구슬 4개가 든 주머니에서 구슬 1개를 꺼내면 노란 구슬일 것입니다.'
  ];
  const EV_ONE = [
    '내일 저녁에 해가 서쪽으로 질 것입니다.',
    '내일 아침에 해가 동쪽에서 뜰 것입니다.',
    '1부터 6까지의 눈이 있는 주사위를 굴리면 눈의 수가 6 이하일 것입니다.',
    '1부터 6까지의 눈이 있는 주사위를 굴리면 눈의 수가 1 이상 6 이하일 것입니다.',
    '4와 6을 곱하면 24가 될 것입니다.',
    '계산기에 1+1= 을 누르면 2가 나올 것입니다.',
    '성민이는 올해 11살이므로 내년에는 12살이 될 것입니다.',
    '지수는 올해 12살이므로 내년에는 13살이 될 것입니다.',
    '흰색 공만 들어 있는 주머니에서 공 1개를 꺼내면 흰색 공일 것입니다.',
    '노란색 크레파스만 든 상자에서 크레파스 1개를 꺼내면 노란색일 것입니다.',
    '1년은 12달일 것입니다.',
    '오늘이 수요일이면 내일은 목요일일 것입니다.',
    '얼음을 뜨거운 물에 넣으면 녹을 것입니다.',
    '달에서 몸무게를 재면 지구에서 잰 것보다 가벼울 것입니다.'
  ];

  // 묶음 1 (문항 1~6, 3단계)
  T.push({
    id: 'w53901',
    name: '일이 일어날 가능성을 수로 나타내기 (0, 1/2, 1)',
    pages: [1, 2, 3, 4, 5, 6],
    level: 3,
    gen(R) {
      const e0 = R.pick(EV_ZERO);
      const eHalf = R.pick(EV_HALF);
      const e1 = R.pick(EV_ONE);
      const perm = R.shuffle([
        { text: e0, val: '$0$' },
        { text: eHalf, val: '$\\frac{1}{2}$' },
        { text: e1, val: '$1$' }
      ]);
      const lines = [
        '(1) ' + perm[0].text,
        '(2) ' + perm[1].text,
        '(3) ' + perm[2].text
      ];
      const correct = '(1) ' + perm[0].val + ', (2) ' + perm[1].val + ', (3) ' + perm[2].val;
      const allPerms = [
        ['$0$', '$\\frac{1}{2}$', '$1$'],
        ['$0$', '$1$', '$\\frac{1}{2}$'],
        ['$\\frac{1}{2}$', '$0$', '$1$'],
        ['$\\frac{1}{2}$', '$1$', '$0$'],
        ['$1$', '$0$', '$\\frac{1}{2}$'],
        ['$1$', '$\\frac{1}{2}$', '$0$']
      ];
      const wrongs = allPerms
        .map(p => '(1) ' + p[0] + ', (2) ' + p[1] + ', (3) ' + p[2])
        .filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 일이 일어날 가능성을 수로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTableBoxE177H',
          input: { mode: 'box', align: 'left', lines }
        },
        choices,
        answer,
        solution: '\uc808\ub300 \uc77c\uc5b4\ub0a0 \uc218 \uc5c6\ub294 \uc77c\uc740 $0$, \ubc18\ubc18\uc778 \uc77c\uc740 $\\frac{1}{2}$, \ubc18\ub4dc\uc2dc \uc77c\uc5b4\ub098\ub294 \uc77c\uc740 $1$\uc774\ubbc0\ub85c ' + correct + '\uc774\ub2e4.'
      };
    }
  });

  // 묶음 2 + 묶음 28 (문항 7, 8, 52, 53, 2단계)
  T.push({
    id: 'w53902',
    name: '주어진 가능성(0, 1/2, 1)이 되도록 색칠한 회전판 고르기',
    pages: [7, 8, 52, 53],
    level: 2,
    gen(R) {
      const pairs = [
        ['파랑', '빨강'], ['노랑', '초록'], ['빨강', '노랑'],
        ['파랑', '노랑'], ['초록', '보라'], ['주황', '파랑'], ['보라', '노랑']
      ];
      const [c1, c2] = R.pick(pairs);
      const c1Name = c1.length === 2 ? c1 + '색' : c1;
      const targetType = R.pick(['zero', 'half', 'one']);
      const halfMode = R.pick(['2', '4alt', '4adj']);
      const quarterColor = R.pick([c1, c2]);

      const spFull1 = [c1, c1];
      const spFull2 = [c2, c2];
      const spHalf = halfMode === '2' ? [c1, c2] : (halfMode === '4alt' ? [c1, c2, c1, c2] : [c1, c1, c2, c2]);
      const spQuarter = quarterColor === c1 ? [c1, c2, c2, c2] : [c1, c1, c1, c2];

      let configs;
      if (targetType === 'half') {
        configs = [
          { tag: 'full', colors: R.pick([spFull1, spFull2]) },
          { tag: 'quarter', colors: spQuarter },
          { tag: 'half', colors: spHalf }
        ];
      } else {
        configs = [
          { tag: 'one', colors: spFull1 },
          { tag: 'half', colors: R.pick([spHalf, spQuarter]) },
          { tag: 'zero', colors: spFull2 }
        ];
      }
      const shuffled = R.shuffle(configs);
      const labels = ['가', '나', '다'];
      const deg = R.pick([0, 30, 45, 90]);
      const spinners = shuffled.map((cfg, idx) => ({
        label: labels[idx],
        colors: cfg.colors,
        arrowDeg: deg
      }));

      const targetTag = targetType;
      const ansIdx = shuffled.findIndex(x => x.tag === targetTag);
      const ansLabel = labels[ansIdx];
      const probTex = targetType === 'zero' ? '$0$' : (targetType === 'one' ? '$1$' : '$\\frac{1}{2}$');
      const josa = targetType === 'one' ? '이' : '이';

      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '가, 나', '나, 다', '가, 다'].filter(x => x !== ansLabel));
      const reason = targetType === 'zero'
        ? c1Name + '이 한 칸도 없어야 하므로 '
        : (targetType === 'one' ? '전체가 모두 ' + c1Name + '이어야 하므로 ' : c1Name + '이 전체의 반이어야 하므로 ');

      return {
        question: '회전판을 돌릴 때 화살이 ' + c1Name + '에 멈출 가능성이 ' + probTex + josa + ' 되도록 색칠한 것의 기호를 고르세요.',
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: { mode: 'row', spinners }
        },
        choices,
        answer,
        solution: '화살이 ' + c1Name + '에 멈출 가능성이 ' + probTex + '이 되려면 ' + reason + ansLabel + '이다.'
      };
    }
  });

  // 묶음 3 (문항 9, 10, 11, 2단계)
  T.push({
    id: 'w53903',
    name: '회전판의 가능성을 말로 나타내기 (2단계)',
    pages: [9, 10, 11],
    level: 2,
    gen(R) {
      const pairs = [
        ['파랑', '빨강'], ['노랑', '초록'], ['파랑', '노랑'],
        ['빨강', '초록'], ['보라', '노랑'], ['주황', '파랑'], ['분홍', '초록']
      ];
      const [c1, c2] = R.pick(pairs);
      const n1 = c1 + '색', n2 = c2 + '색';
      const specs = [
        { colors: [c1], p1: '확실하다', p2: '불가능하다' },
        { colors: [c1, c2], p1: '반반이다', p2: '반반이다' },
        { colors: [c2], p1: '불가능하다', p2: '확실하다' }
      ];
      const ord = R.pick([[0, 1, 2], [2, 1, 0], [0, 2, 1], [1, 0, 2]]);
      const labels = ['가', '나', '다'];
      const deg = R.pick([0, 45, 60]);
      const spinners = ord.map((si, idx) => ({
        label: labels[idx],
        colors: specs[si].colors,
        arrowDeg: deg
      }));
      const askIdx = R.int(0, 2);
      const askColor = R.pick([1, 2]);
      const targetColorName = askColor === 1 ? n1 : n2;
      const spec = specs[ord[askIdx]];
      const correct = askColor === 1 ? spec.p1 : spec.p2;
      const allWords = ['확실하다', '~일 것 같다', '반반이다', '~아닐 것 같다', '불가능하다'];
      const { choices, answer } = H.choices(R, correct, allWords.filter(x => x !== correct));

      return {
        question: n1 + '과 ' + n2 + '으로 이루어진 3가지 회전판을 돌리고 있습니다. ' + labels[askIdx] + ' 회전판을 돌릴 때 화살이 ' + targetColorName + '에 멈출 가능성을 말로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: { mode: 'row', spinners }
        },
        choices,
        answer,
        solution: labels[askIdx] + ' 회전판에서 ' + targetColorName + '에 멈출 가능성을 말로 나타내면 \'' + correct + '\'이다.'
      };
    }
  });

  // 묶음 4 (문항 12, 3단계)
  T.push({
    id: 'w53904',
    name: '회전판의 가능성을 말로 나타내기 (3단계)',
    pages: [12],
    level: 3,
    gen(R) {
      const pairs = [
        ['노랑', '초록'], ['파랑', '빨강'], ['노랑', '파랑'],
        ['빨강', '초록'], ['보라', '노랑'], ['주황', '초록'], ['분홍', '파랑']
      ];
      const [c1, c2] = R.pick(pairs);
      const n1 = c1 + '색', n2 = c2 + '색';
      const specs = [
        { colors: [c1], p1: '확실하다', p2: '불가능하다' },
        { colors: [c1, c2, c2, c2], p1: '~아닐 것 같다', p2: '~일 것 같다' },
        { colors: [c1, c1, c1, c2], p1: '~일 것 같다', p2: '~아닐 것 같다' },
        { colors: [c2], p1: '불가능하다', p2: '확실하다' }
      ];
      const pick3 = R.pick([[0, 1, 3], [0, 2, 3], [3, 1, 0], [3, 2, 0]]);
      const labels = ['가', '나', '다'];
      const deg = R.pick([0, 45, 90]);
      const spinners = pick3.map((si, idx) => ({
        label: labels[idx],
        colors: specs[si].colors,
        arrowDeg: deg
      }));
      const askIdx = R.int(0, 2);
      const askColor = R.pick([1, 2]);
      const targetColorName = askColor === 1 ? n1 : n2;
      const spec = specs[pick3[askIdx]];
      const correct = askColor === 1 ? spec.p1 : spec.p2;
      const allWords = ['확실하다', '~일 것 같다', '반반이다', '~아닐 것 같다', '불가능하다'];
      const { choices, answer } = H.choices(R, correct, allWords.filter(x => x !== correct));

      return {
        question: n1 + '과 ' + n2 + '으로 이루어진 3가지 회전판을 돌리고 있습니다. ' + labels[askIdx] + ' 회전판을 돌릴 때 화살이 ' + targetColorName + '에 멈출 가능성을 말로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: { mode: 'row', spinners }
        },
        choices,
        answer,
        solution: labels[askIdx] + ' 회전판에서 ' + targetColorName + '이 차지하는 넓이를 보면 멈출 가능성은 \'' + correct + '\'이다.'
      };
    }
  });

  // 묶음 5 + 묶음 7 (문항 13, 17, 4단계)
  T.push({
    id: 'w53905',
    name: '화살이 멈춘 횟수 표를 보고 회전판 찾기 (4단계)',
    pages: [13, 17],
    level: 4,
    gen(R) {
      const colorTriples = [
        ['파랑', '초록', '노랑'],
        ['빨강', '파랑', '노랑'],
        ['보라', '노랑', '초록'],
        ['주황', '파랑', '초록'],
        ['분홍', '노랑', '파랑']
      ];
      const [c1, c2, c3] = R.pick(colorTriples);
      const total = R.pick([90, 100, 120, 60]);
      const patType = R.pick(['equal', 'half_q_q', 'big_mid_small']);

      let counts, rightSectors, wrong1Sectors, wrong2Sectors;
      if (patType === 'equal') {
        const base = Math.floor(total / 3);
        const d1 = R.int(-2, 2);
        const d2 = R.int(-2, 2);
        const v1 = base + d1, v2 = base + d2, v3 = total - v1 - v2;
        counts = [v1, v2, v3];
        rightSectors = [
          { start: 0, end: 120, color: c1 },
          { start: 120, end: 240, color: c2 },
          { start: 240, end: 360, color: c3 }
        ];
        wrong1Sectors = [
          { start: 0, end: 180, color: c1 },
          { start: 180, end: 270, color: c2 },
          { start: 270, end: 360, color: c3 }
        ];
        wrong2Sectors = [
          { start: 0, end: 90, color: c1 },
          { start: 90, end: 180, color: c2 },
          { start: 180, end: 360, color: c3 }
        ];
      } else if (patType === 'half_q_q') {
        const half = Math.round(total / 2) + R.int(-2, 2);
        const q1 = Math.round((total - half) / 2) + R.int(-1, 1);
        const q2 = total - half - q1;
        counts = [half, q1, q2];
        rightSectors = [
          { start: 0, end: 180, color: c1 },
          { start: 180, end: 270, color: c2 },
          { start: 270, end: 360, color: c3 }
        ];
        wrong1Sectors = [
          { start: 0, end: 120, color: c1 },
          { start: 120, end: 240, color: c2 },
          { start: 240, end: 360, color: c3 }
        ];
        wrong2Sectors = [
          { start: 0, end: 90, color: c1 },
          { start: 90, end: 270, color: c2 },
          { start: 270, end: 360, color: c3 }
        ];
      } else {
        const q1 = Math.round(total / 4) + R.int(-2, 2);
        const half = Math.round(total / 2) + R.int(-2, 2);
        const q2 = total - q1 - half;
        counts = [q1, half, q2];
        rightSectors = [
          { start: 0, end: 90, color: c1 },
          { start: 90, end: 270, color: c2 },
          { start: 270, end: 360, color: c3 }
        ];
        wrong1Sectors = [
          { start: 0, end: 120, color: c1 },
          { start: 120, end: 240, color: c2 },
          { start: 240, end: 360, color: c3 }
        ];
        wrong2Sectors = [
          { start: 0, end: 180, color: c1 },
          { start: 180, end: 270, color: c2 },
          { start: 270, end: 360, color: c3 }
        ];
      }

      const pool = [
        { ok: true, sectors: rightSectors },
        { ok: false, sectors: wrong1Sectors },
        { ok: false, sectors: wrong2Sectors }
      ];
      const sh = R.shuffle(pool);
      const labels = ['가', '나', '다'];
      const spinners = sh.map((item, idx) => ({
        label: labels[idx],
        sectors: item.sectors,
        arrowDeg: 0
      }));
      const ansLabel = labels[sh.findIndex(x => x.ok)];
      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '가, 나', '나, 다'].filter(x => x !== ansLabel));

      return {
        question: c1 + '색, ' + c2 + '색, ' + c3 + '색으로 이루어진 회전판을 $' + total + '$번 돌려 화살이 멈춘 횟수를 나타낸 표입니다. 일이 일어날 가능성이 가장 비슷한 회전판의 기호를 고르세요.',
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: {
            mode: 'row',
            boxed: true,
            topTable: {
              rowHeader: true,
              rows: [
                ['색깔', c1 + '색', c2 + '색', c3 + '색'],
                ['횟수(회)', counts[0], counts[1], counts[2]]
              ]
            },
            spinners
          }
        },
        choices,
        answer,
        solution: '각 색깔에 화살이 멈춘 횟수의 비율과 각 색깔의 칸 넓이 비율이 가장 비슷한 회전판은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 6 + 묶음 22 (문항 14, 15, 16, 44, 4단계)
  T.push({
    id: 'w53906',
    name: '특정 색 물건이 나올 가능성이 높은 순서대로 나열하기',
    pages: [14, 15, 16, 44],
    level: 4,
    gen(R) {
      const usePouch = R.int(0, 1) === 0;
      const colorPairs = [
        ['노랑', '초록'], ['빨강', '파랑'], ['파랑', '노랑'],
        ['초록', '빨강'], ['보라', '노랑'], ['주황', '파랑']
      ];
      const [targetC, otherC] = R.pick(colorPairs);
      const targetName = targetC.length === 2 ? targetC + '색' : targetC;
      const total = usePouch ? 4 : R.pick([4, 5]);
      const cntList = R.shuffle([0, 1, 2, 3].map(x => total === 5 && x === 3 ? 4 : x));
      const labels = ['가', '나', '다', '라'];

      let figure, itemWord, containerWord;
      if (usePouch) {
        containerWord = '주머니';
        itemWord = '크레파스';
        const items = labels.map((lb, idx) => {
          const k = cntList[idx];
          const arr = [];
          for (let i = 0; i < k; i++) arr.push(targetC);
          for (let i = k; i < total; i++) arr.push(otherC);
          return { label: lb, crayons: R.shuffle(arr) };
        });
        figure = { tool: 'drawProbObjectsE196H', input: { mode: 'pouches', items } };
      } else {
        containerWord = '상자';
        itemWord = R.pick(['구슬', '공']);
        const boxes = labels.map((lb, idx) => {
          const k = cntList[idx];
          const arr = [];
          for (let i = 0; i < k; i++) arr.push(targetC);
          for (let i = k; i < total; i++) arr.push(otherC);
          return { label: lb, kind: itemWord, items: R.shuffle(arr) };
        });
        figure = { tool: 'drawProbObjectsE196H', input: { mode: 'boxItems', boxes } };
      }

      const orderIdx = [0, 1, 2, 3].sort((a, b) => cntList[b] - cntList[a]);
      const correct = orderIdx.map(i => labels[i]).join(', ');
      const perms = [
        [0, 1, 2, 3], [0, 2, 3, 1], [1, 0, 2, 3],
        [2, 1, 0, 3], [3, 2, 1, 0], [1, 2, 3, 0],
        [2, 3, 0, 1], [3, 0, 1, 2]
      ];
      const wrongs = [];
      for (const p of perms) {
        const s = p.map(i => labels[orderIdx[i]]).join(', ');
        if (s !== correct) wrongs.push(s);
      }
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: containerWord + '에서 ' + itemWord + ' $1$개를 꺼낼 때, ' + targetName + ' ' + itemWord + H.josa(itemWord, '이가') + ' 나올 가능성이 높은 순서대로 기호를 바르게 나열한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: targetName + ' ' + itemWord + '의 개수가 많을수록 나올 가능성이 높으므로 ' + correct + ' 순서이다.'
      };
    }
  });

  // 묶음 8 (문항 18, 3단계)
  T.push({
    id: 'w53907',
    name: '화살이 멈춘 횟수 표를 보고 회전판 찾기 (3단계)',
    pages: [18],
    level: 3,
    gen(R) {
      const colorTriples = [
        ['빨강', '파랑', '노랑'],
        ['초록', '노랑', '파랑'],
        ['보라', '파랑', '노랑'],
        ['주황', '초록', '파랑'],
        ['분홍', '파랑', '초록']
      ];
      const [c1, c2, c3] = R.pick(colorTriples);
      const total = 100;
      const big = R.int(58, 65);
      const mid = R.int(22, 28);
      const small = total - big - mid;
      const orderMode = R.int(0, 2);
      let counts, rightSectors, w1Sectors, w2Sectors;

      if (orderMode === 0) {
        counts = [mid, big, small];
        rightSectors = [
          { start: 0, end: 90, color: c1 },
          { start: 90, end: 315, color: c2 },
          { start: 315, end: 360, color: c3 }
        ];
        w1Sectors = [
          { start: 0, end: 120, color: c1 },
          { start: 120, end: 240, color: c2 },
          { start: 240, end: 360, color: c3 }
        ];
        w2Sectors = [
          { start: 0, end: 225, color: c1 },
          { start: 225, end: 315, color: c2 },
          { start: 315, end: 360, color: c3 }
        ];
      } else if (orderMode === 1) {
        counts = [big, mid, small];
        rightSectors = [
          { start: 0, end: 225, color: c1 },
          { start: 225, end: 315, color: c2 },
          { start: 315, end: 360, color: c3 }
        ];
        w1Sectors = [
          { start: 0, end: 120, color: c1 },
          { start: 120, end: 240, color: c2 },
          { start: 240, end: 360, color: c3 }
        ];
        w2Sectors = [
          { start: 0, end: 90, color: c1 },
          { start: 90, end: 315, color: c2 },
          { start: 315, end: 360, color: c3 }
        ];
      } else {
        counts = [small, mid, big];
        rightSectors = [
          { start: 0, end: 45, color: c1 },
          { start: 45, end: 135, color: c2 },
          { start: 135, end: 360, color: c3 }
        ];
        w1Sectors = [
          { start: 0, end: 120, color: c1 },
          { start: 120, end: 240, color: c2 },
          { start: 240, end: 360, color: c3 }
        ];
        w2Sectors = [
          { start: 0, end: 225, color: c1 },
          { start: 225, end: 315, color: c2 },
          { start: 315, end: 360, color: c3 }
        ];
      }

      const pool = [
        { ok: true, sectors: rightSectors },
        { ok: false, sectors: w1Sectors },
        { ok: false, sectors: w2Sectors }
      ];
      const sh = R.shuffle(pool);
      const labels = ['가', '나', '다'];
      const spinners = sh.map((item, idx) => ({
        label: labels[idx],
        sectors: item.sectors,
        arrowDeg: 0
      }));
      const ansLabel = labels[sh.findIndex(x => x.ok)];
      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '가, 나', '나, 다'].filter(x => x !== ansLabel));

      return {
        question: '회전판을 $100$번 돌려 화살이 멈춘 횟수를 나타낸 표를 보고 일이 일어날 가능성이 가장 비슷한 회전판의 기호를 고르세요.',
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: {
            mode: 'row',
            boxed: true,
            topTable: {
              rowHeader: true,
              rows: [
                ['색깔', c1 + '색', c2 + '색', c3 + '색'],
                ['횟수(회)', counts[0], counts[1], counts[2]]
              ]
            },
            spinners
          }
        },
        choices,
        answer,
        solution: '횟수가 가장 많은 색의 칸이 가장 넓고, 횟수가 가장 적은 색의 칸이 가장 좁은 회전판은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 9 (문항 19, 4단계)
  T.push({
    id: 'w53908',
    name: '○를 옮겨 높이를 고르게 하여 평균 구하기',
    pages: [19],
    level: 4,
    gen(R) {
      const names = ['민건', '서윤', '지호', '하은', '도윤', '수아', '시우', '예린'];
      const name = R.pick(names);
      const startMonth = R.int(1, 8);
      const categories = [];
      for (let i = 0; i < 5; i++) categories.push((startMonth + i) + '월');

      const avg = R.int(2, 4);
      const maxRows = avg + 2;
      const deltas = R.shuffle([-1, -1, 0, 1, 1]);
      if (R.int(0, 1) === 0 && avg >= 3) {
        deltas[0] = -2; deltas[1] = -1; deltas[2] = 0; deltas[3] = 1; deltas[4] = 2;
        R.shuffle(deltas);
      }
      const values = deltas.map(d => avg + d);

      return {
        question: startMonth + '월부터 ' + (startMonth + 4) + '월까지 ' + name + '이가 읽은 책 수를 나타낸 그래프입니다. ○를 옮겨 높이를 고르게 하여 평균은 몇 권인지 구하세요.',
        figure: {
          tool: 'drawAvgVisualE195H',
          input: {
            mode: 'dotMove',
            title: '월별 ' + name + '이가 읽은 책 수',
            rowLabel: '책 수(권)',
            colLabel: '월',
            categories,
            values,
            maxRows
          }
        },
        answer: avg,
        solution: '○를 옮겨 각 달의 책 수를 고르게 하면 모두 $' + avg + '$권이 되므로 평균은 $' + avg + '$권이다.'
      };
    }
  });

  // 묶음 10 (문항 20, 21, 3단계)
  T.push({
    id: 'w53909',
    name: '사건이 일어날 가능성을 말로 짝 짓기',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const polite = R.int(0, 1) === 0;
      const wZero = polite ? '불가능합니다' : '불가능하다';
      const wHalf = polite ? '반반입니다' : '반반이다';
      const wOne = polite ? '확실합니다' : '확실하다';

      const sZero = [
        '강아지가 날개를 달고 하늘을 날 가능성',
        '동전 1개를 던져 그림 면과 숫자 면이 모두 나올 가능성',
        '해가 서쪽에서 뜰 가능성',
        '빨간 공만 든 상자에서 파란 공을 꺼낼 가능성',
        '1부터 6까지의 눈이 있는 주사위를 던져 7의 눈이 나올 가능성',
        '8월 한여름에 눈보라가 칠 가능성'
      ];
      const sHalf = [
        '500원짜리 동전을 던져 숫자 면이 나올 가능성',
        '100원짜리 동전을 던져 그림 면이 나올 가능성',
        '주사위를 던져 4의 약수의 눈이 나올 가능성',
        '주사위를 던져 짝수의 눈이 나올 가능성',
        '은행에서 번호표를 뽑을 때 홀수가 나올 가능성',
        '1과 2가 적힌 카드 중 1장을 뽑을 때 2가 나올 가능성'
      ];
      const sOne = [
        '흰색 공만 들어 있는 주머니에서 흰색 공을 꺼낼 가능성',
        '해가 서쪽으로 질 가능성',
        '해가 동쪽에서 뜰 가능성',
        '주사위를 던져 6 이하의 눈이 나올 가능성',
        '오늘이 화요일일 때 내일이 수요일일 가능성',
        '노란 구슬만 들어 있는 상자에서 노란 구슬을 꺼낼 가능성'
      ];

      const items = R.shuffle([
        { text: R.pick(sZero), val: wZero },
        { text: R.pick(sHalf), val: wHalf },
        { text: R.pick(sOne), val: wOne }
      ]);
      const lines = [
        '(1) ' + items[0].text,
        '(2) ' + items[1].text,
        '(3) ' + items[2].text
      ];
      const correct = '(1) ' + items[0].val + ', (2) ' + items[1].val + ', (3) ' + items[2].val;
      const allPerms = [
        [wZero, wHalf, wOne],
        [wZero, wOne, wHalf],
        [wHalf, wZero, wOne],
        [wHalf, wOne, wZero],
        [wOne, wZero, wHalf],
        [wOne, wHalf, wZero]
      ];
      const wrongs = allPerms
        .map(p => '(1) ' + p[0] + ', (2) ' + p[1] + ', (3) ' + p[2])
        .filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '다음 사건이 일어날 가능성을 생각하여 알맞게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTableBoxE177H',
          input: { mode: 'box', align: 'left', lines }
        },
        choices,
        answer,
        solution: '\uc138 \uc0ac\uac74\uc758 \uac00\ub2a5\uc131\uc744 \ucc28\ub840\ub85c \uc54c\ub9de\uac8c \uc9dd \uc9c0\uc73c\uba74 ' + correct + '.'
      };
    }
  });

  // 묶음 11 + 묶음 24 (문항 22, 23, 24, 25, 46, 47, 3단계)
  T.push({
    id: 'w53910',
    name: '자료의 평균 구하기',
    pages: [22, 23, 24, 25, 46, 47],
    level: 3,
    gen(R) {
      const scenarios = [
        { title: '상자에 들어 있는 클립의 수는 다음과 같습니다. 한 상자에 들어 있는 클립은 평균 몇 개인지 구하세요.', unit: '개', min: 15, max: 45, showUnit: false },
        { title: '상자에 들어 있는 귤 수입니다. 한 상자에 들어 있는 귤 수의 평균은 몇 개인지 구하세요.', unit: '개', min: 15, max: 40, showUnit: true },
        { title: '상자에 들어 있는 초콜릿의 수는 다음과 같습니다. 한 상자에 들어 있는 초콜릿은 평균 몇 개인지 구하세요.', unit: '개', min: 18, max: 48, showUnit: false },
        { title: '회당 쓰러뜨린 볼링 핀 수는 다음과 같습니다. 회당 쓰러뜨린 볼링 핀 수의 평균은 몇 개인지 구하세요.', unit: '개', min: 5, max: 9, showUnit: true },
        { title: '바구니에 들어 있는 밤의 수는 다음과 같습니다. 한 바구니에 들어 있는 밤은 평균 몇 개인지 구하세요.', unit: '개', min: 20, max: 45, showUnit: true },
        { title: '주머니에 들어 있는 구슬의 수는 다음과 같습니다. 한 주머니에 들어 있는 구슬은 평균 몇 개인지 구하세요.', unit: '개', min: 12, max: 36, showUnit: false }
      ];
      const sc = R.pick(scenarios);
      const avg = R.int(sc.min + 3, sc.max - 3);
      let offsets;
      if (sc.max <= 10) {
        offsets = R.shuffle([-2, -1, 0, 1, 2]);
      } else {
        const d1 = R.int(2, 8), d2 = R.int(3, 12);
        offsets = R.shuffle([-d1, -d2, 0, d1, d2]);
      }
      const nums = offsets.map(d => avg + d);
      const sum = avg * 5;
      const items = nums.map(n => sc.showUnit ? (n + sc.unit) : String(n));

      return {
        question: sc.title,
        figure: {
          tool: 'drawRangeBoxE176H',
          input: { mode: 'numBox', cols: 5, items }
        },
        answer: avg,
        solution: '자료의 값을 모두 더하면 $' + nums.join('+') + '=' + sum + '$이므로 평균은 $' + sum + '\\div 5=' + avg + '$(' + sc.unit + ')이다.'
      };
    }
  });

  // 묶음 12 (문항 26, 3단계)
  T.push({
    id: 'w53911',
    name: '4개의 회전판에서 화살이 멈출 가능성이 높은 순서대로 나열하기',
    pages: [26],
    level: 3,
    gen(R) {
      const pairs = [
        ['파랑', '빨강'], ['노랑', '초록'], ['초록', '빨강'],
        ['파랑', '노랑'], ['보라', '노랑'], ['주황', '파랑']
      ];
      const [c1, c2] = R.pick(pairs);
      const c1Name = c1 + '색';
      const degs = [0, 90, 270, 360];
      const shIdx = R.shuffle([0, 1, 2, 3]);
      const labels = ['가', '나', '다', '라'];

      const spinners = shIdx.map((idx, i) => {
        const d = degs[idx];
        let cfg;
        if (d === 0) {
          cfg = { label: labels[i], colors: [c2], arrowDeg: 0 };
        } else if (d === 360) {
          cfg = { label: labels[i], colors: [c1], arrowDeg: 45 };
        } else {
          cfg = {
            label: labels[i],
            sectors: [
              { start: 0, end: d, color: c1 },
              { start: d, end: 360, color: c2 }
            ],
            arrowDeg: 45
          };
        }
        return cfg;
      });

      const orderPositions = [0, 1, 2, 3].sort((a, b) => degs[shIdx[b]] - degs[shIdx[a]]);
      const correct = orderPositions.map(i => labels[i]).join(', ');
      const perms = [
        [0, 1, 2, 3], [0, 2, 1, 3], [1, 0, 2, 3],
        [2, 1, 0, 3], [3, 2, 1, 0], [1, 2, 0, 3], [0, 1, 3, 2]
      ];
      const wrongs = [];
      for (const p of perms) {
        const s = p.map(i => labels[orderPositions[i]]).join(', ');
        if (s !== correct) wrongs.push(s);
      }
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '회전판을 돌렸을 때 화살이 ' + c1Name + '에 멈출 가능성이 높은 순서대로 기호를 바르게 나열한 것을 고르세요. (단, 경계선에 멈추는 경우는 생각하지 않습니다.)',
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: { mode: 'row', boxed: true, spinners }
        },
        choices,
        answer,
        solution: c1Name + ' 칸의 넓이가 넓을수록 화살이 멈출 가능성이 높으므로 ' + correct + ' 순서이다.'
      };
    }
  });

  // 묶음 13 (문항 27, 28, 4단계)
  T.push({
    id: 'w53912',
    name: '두 농장의 평균을 구해 비교하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const place = R.pick(['농장', '양계장']);
      const pairs = [
        [3, 8, 24], [4, 6, 24], [6, 8, 24],
        [4, 9, 36], [6, 9, 36], [6, 8, 48],
        [8, 9, 72], [6, 9, 54], [5, 8, 40], [4, 5, 20]
      ];
      const [h1, h2, eggs] = R.pick(pairs);
      const swap = R.int(0, 1) === 1;
      const cA = swap ? h2 : h1;
      const cB = swap ? h1 : h2;
      const avgA = eggs / cA;
      const avgB = eggs / cB;
      const more = avgA > avgB ? '가' : '나';
      const less = avgA > avgB ? '나' : '가';

      const correct = '㉠ ' + cA + ', ㉡ ' + avgA + ', ㉢ ' + cB + ', ㉣ ' + avgB + ', ㉤ ' + more;
      const wrongs = [
        '㉠ ' + cA + ', ㉡ ' + avgA + ', ㉢ ' + cB + ', ㉣ ' + avgB + ', ㉤ ' + less,
        '㉠ ' + avgA + ', ㉡ ' + cA + ', ㉢ ' + avgB + ', ㉣ ' + cB + ', ㉤ ' + more,
        '㉠ ' + cB + ', ㉡ ' + avgB + ', ㉢ ' + cA + ', ㉣ ' + avgA + ', ㉤ ' + more,
        '㉠ ' + cA + ', ㉡ ' + (avgA + 1) + ', ㉢ ' + cB + ', ㉣ ' + avgB + ', ㉤ ' + more,
        '㉠ ' + cA + ', ㉡ ' + avgA + ', ㉢ ' + cB + ', ㉣ ' + (avgB + 1) + ', ㉤ ' + less
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '두 ' + place + '에서 하루 동안 낳은 달걀 수를 나타낸 표입니다. ㉠~㉤에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawAvgTableE195H',
          input: {
            mode: 'tables',
            tables: [{
              title: place + '별 하루 동안 낳은 달걀 수',
              rowHeader: true,
              rows: [
                [place, '가', '나'],
                ['암탉 수(마리)', cA, cB],
                ['달걀 수(개)', eggs, eggs]
              ]
            }],
            footerBox: {
              lines: [
                '(1) 하루 동안 낳은 달걀 수의 평균은',
                '  가 : ' + eggs + ' ÷ ㉠ = ㉡ (개),  나 : ' + eggs + ' ÷ ㉢ = ㉣ (개)입니다.',
                '(2) 평균이 많은 ' + place + '은 ㉤ ' + place + '입니다.'
              ]
            }
          }
        },
        choices,
        answer,
        solution: '가는 $' + eggs + '\\div' + cA + '=' + avgA + '$(개), 나는 $' + eggs + '\\div' + cB + '=' + avgB + '$(개)이므로 평균이 많은 곳은 ' + more + ' ' + place + '이다.'
      };
    }
  });

  // 묶음 14 (문항 29, 30, 4단계)
  T.push({
    id: 'w53913',
    name: '5단계 회전판과 가능성 표현 알맞게 고르기',
    pages: [29, 30],
    level: 4,
    gen(R) {
      const pairs = [
        ['파랑', '빨강'], ['주황', '노랑'], ['초록', '노랑'],
        ['빨강', '노랑'], ['보라', '초록'], ['파랑', '노랑']
      ];
      const [c1, c2] = R.pick(pairs);
      const c1Name = c1 + '색';
      const levels = [
        { deg: 0, word: '불가능하다' },
        { deg: 90, word: '~아닐 것 같다' },
        { deg: 180, word: '반반이다' },
        { deg: 270, word: '~일 것 같다' },
        { deg: 360, word: '확실하다' }
      ];
      const pick4Idx = R.sample([0, 1, 2, 3, 4], 4);
      const labels = ['가', '나', '다', '라'];
      const spinners = pick4Idx.map((li, i) => {
        const d = levels[li].deg;
        if (d === 0) return { label: labels[i], colors: [c2], arrowDeg: 0 };
        if (d === 360) return { label: labels[i], colors: [c1], arrowDeg: 0 };
        return {
          label: labels[i],
          sectors: [
            { start: 0, end: d, color: c1 },
            { start: d, end: 360, color: c2 }
          ],
          arrowDeg: 0
        };
      });
      const askPos = R.int(0, 3);
      const askLabel = labels[askPos];
      const correct = levels[pick4Idx[askPos]].word;
      const allWords = ['확실하다', '~일 것 같다', '반반이다', '~아닐 것 같다', '불가능하다'];
      const { choices, answer } = H.choices(R, correct, allWords.filter(x => x !== correct));

      return {
        question: '회전판을 돌렸을 때 화살이 ' + c1Name + '에 멈출 가능성을 바르게 나타낸 것을 고르세요.\n(' + askLabel + ' 회전판)',
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: { mode: 'row', spinners }
        },
        choices,
        answer,
        solution: askLabel + ' 회전판에서 ' + c1Name + ' 칸이 차지하는 넓이를 보면 화살이 멈출 가능성은 \'' + correct + '\'이다.'
      };
    }
  });

  // 묶음 15 (문항 31, 32, 3단계)
  T.push({
    id: 'w53914',
    name: '표에서 일이 일어날 가능성을 알맞게 나타낸 기호 찾기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const e0 = R.pick(EV_ZERO);
      const eHalf = R.pick(EV_HALF);
      const e1 = R.pick(EV_ONE);
      const perm = R.shuffle([
        { text: e0, col: 0 },
        { text: eHalf, col: 1 },
        { text: e1, col: 2 }
      ]);
      const cellGrid = [
        ['가', '나', '다'],
        ['라', '마', '바'],
        ['사', '아', '자']
      ];
      const rows = perm.map((item, idx) => ({
        text: '(' + (idx + 1) + ') ' + item.text,
        cells: cellGrid[idx]
      }));
      const ans0 = cellGrid[0][perm[0].col];
      const ans1 = cellGrid[1][perm[1].col];
      const ans2 = cellGrid[2][perm[2].col];
      const correct = '(1) ' + ans0 + ', (2) ' + ans1 + ', (3) ' + ans2;

      const allPerms = [
        [0, 1, 2], [0, 2, 1], [1, 0, 2],
        [1, 2, 0], [2, 0, 1], [2, 1, 0]
      ];
      const wrongs = allPerms
        .map(p => '(1) ' + cellGrid[0][p[0]] + ', (2) ' + cellGrid[1][p[1]] + ', (3) ' + cellGrid[2][p[2]])
        .filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '일이 일어날 가능성을 생각해 보고, 알맞게 표현한 곳의 기호를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawProbBoxTableE196H',
          input: {
            mode: 'diagTable',
            rowLabel: '일',
            colLabel: '가능성',
            colHeaders: ['불가능하다', '반반이다', '확실하다'],
            rows
          }
        },
        choices,
        answer,
        solution: '각 일이 일어날 가능성에 맞는 칸의 기호를 찾으면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 16 + 묶음 23 (문항 33, 34, 45, 3단계)
  T.push({
    id: 'w53915',
    name: '3개의 회전판에서 화살이 멈출 가능성이 높은 순서대로 나열하기',
    pages: [33, 34, 45],
    level: 3,
    gen(R) {
      const pairs = [
        ['빨강', '파랑'], ['파랑', '빨강'], ['노랑', '초록'],
        ['초록', '노랑'], ['보라', '노랑'], ['주황', '파랑']
      ];
      const [c1, c2] = R.pick(pairs);
      const c1Name = c1 + '색';
      const useNames = R.int(0, 1) === 0;
      const nameGroups = [
        ['선우', '민서', '은수'],
        ['준서', '건우', '민지'],
        ['지호', '서윤', '도현'],
        ['하은', '시우', '채원'],
        ['민준', '수아', '예린']
      ];
      const labels = useNames ? R.pick(nameGroups) : ['가', '나', '다'];
      const degSets = [
        [90, 180, 315],
        [45, 180, 360],
        [0, 180, 270],
        [0, 270, 360],
        [90, 225, 360]
      ];
      const degs = R.shuffle(R.pick(degSets));
      const spinners = degs.map((d, i) => {
        const cfg = {
          arrowDeg: 0
        };
        if (useNames) cfg.name = labels[i];
        else cfg.label = labels[i];
        if (d === 0) cfg.colors = [c2];
        else if (d === 360) cfg.colors = [c1];
        else {
          cfg.sectors = [
            { start: 0, end: d, color: c1 },
            { start: d, end: 360, color: c2 }
          ];
        }
        return cfg;
      });

      const orderIdx = [0, 1, 2].sort((a, b) => degs[b] - degs[a]);
      const correct = orderIdx.map(i => labels[i]).join(', ');
      const allPerms = [
        [0, 1, 2], [0, 2, 1], [1, 0, 2],
        [1, 2, 0], [2, 0, 1], [2, 1, 0]
      ];
      const wrongs = allPerms
        .map(p => p.map(i => labels[i]).join(', '))
        .filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      const question = useNames
        ? labels.join(', ') + H.josa(labels[2], '은는') + ' ' + c2 + '색과 ' + c1Name + '을 사용하여 회전판을 만들었습니다. 화살이 ' + c1Name + '에 멈출 가능성이 높은 회전판을 만든 사람부터 차례로 이름을 쓴 것을 고르세요.'
        : '회전판에서 화살이 ' + c1Name + '에 멈출 가능성이 높은 차례대로 기호를 쓴 것을 고르세요.';

      return {
        question,
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: { mode: 'row', boxed: !useNames, spinners }
        },
        choices,
        answer,
        solution: c1Name + '이 차지하는 넓이가 넓은 회전판부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 17 (문항 35, 4단계)
  T.push({
    id: 'w53916',
    name: '가능성이 \'불가능하다\'인 말을 \'확실하다\'가 되도록 바꾼 것 찾기',
    pages: [35],
    level: 4,
    gen(R) {
      const impPool = [
        {
          orig: '11월 달력에는 날짜가 31일까지 있을 것입니다.',
          fixedRight: '11월 달력에는 날짜가 30일까지 있을 것입니다.',
          fixedWrong: '11월 달력에는 날짜가 32일까지 있을 것입니다.'
        },
        {
          orig: '1부터 6까지의 주사위를 굴릴 때 눈의 수가 8이 나올 것입니다.',
          fixedRight: '1부터 6까지의 주사위를 굴릴 때 눈의 수가 6 이하로 나올 것입니다.',
          fixedWrong: '1부터 6까지의 주사위를 굴릴 때 눈의 수가 짝수로 나올 것입니다.'
        },
        {
          orig: '빨간 공만 5개 든 상자에서 공 1개를 꺼내면 파란 공이 나올 것입니다.',
          fixedRight: '빨간 공만 5개 든 상자에서 공 1개를 꺼내면 빨간 공이 나올 것입니다.',
          fixedWrong: '빨간 공만 5개 든 상자에서 공 1개를 꺼내면 노란 공이 나올 것입니다.'
        },
        {
          orig: '내일 아침에는 해가 서쪽에서 뜰 것입니다.',
          fixedRight: '내일 아침에는 해가 동쪽에서 뜰 것입니다.',
          fixedWrong: '내일 저녁에는 해가 동쪽으로 질 것입니다.'
        }
      ];
      const somePool = [
        {
          orig: '1부터 4까지의 수가 적힌 4장의 수 카드 중 1장을 뽑을 때 2가 나올 것입니다.',
          changed: '1부터 4까지의 수가 적힌 4장의 수 카드 중 1장을 뽑을 때 4 이하가 나올 것입니다.'
        },
        {
          orig: '동전 1개를 던질 때 숫자 면이 나올 것입니다.',
          changed: '동전 1개를 던질 때 그림 면이나 숫자 면이 나올 것입니다.'
        },
        {
          orig: '1부터 6까지의 주사위를 굴릴 때 3의 눈이 나올 것입니다.',
          changed: '1부터 6까지의 주사위를 굴릴 때 1 이상인 눈이 나올 것입니다.'
        }
      ];
      const certPool = [
        {
          orig: '달에서 몸무게를 재면 지구에서 잰 것보다 가벼울 것입니다.',
          changed: '달에서 몸무게를 재면 지구에서 잰 것보다 무거울 것입니다.'
        },
        {
          orig: '올해 12살인 학생은 내년에 13살이 될 것입니다.',
          changed: '올해 12살인 학생은 내년에 11살이 될 것입니다.'
        },
        {
          orig: '얼음을 뜨거운 물에 넣으면 녹을 것입니다.',
          changed: '얼음을 뜨거운 물에 넣으면 더 단단해질 것입니다.'
        }
      ];

      const nameTriples = [
        ['지수', '민재', '석호'],
        ['수아', '도현', '예린'],
        ['태호', '지민', '은서'],
        ['하은', '시우', '연우']
      ];
      const names = R.pick(nameTriples);
      const imp = R.pick(impPool);
      const some = R.pick(somePool);
      const cert = R.pick(certPool);

      const items = R.shuffle([
        { kind: 'imp', orig: imp.orig, mod: imp.fixedRight },
        { kind: 'some', orig: some.orig, mod: some.changed },
        { kind: 'cert', orig: cert.orig, mod: cert.changed }
      ]);

      const labels = ['가', '나', '다'];
      const topLines = items.map((it, idx) => '• ' + names[idx] + ' : ' + it.orig);
      const botLines = items.map((it, idx) => labels[idx] + '. ' + names[idx] + ' : ' + it.mod);

      const ansIdx = items.findIndex(it => it.kind === 'imp');
      const ansLabel = labels[ansIdx];
      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '가, 나', '나, 다'].filter(x => x !== ansLabel));

      return {
        question: '처음에는 일어날 가능성이 \'불가능하다\'인 상황을, 바꾼 뒤에는 \'확실하다\'인 상황으로 말한 친구를 고르세요.',
        figure: {
          tool: 'drawProbBoxTableE196H',
          input: {
            mode: 'box',
            boxes: [
              { align: 'left', lines: topLines },
              { align: 'left', lines: botLines }
            ]
          }
        },
        choices,
        answer,
        solution: '처음에 불가능한 일을 말한 친구는 ' + names[ansIdx] + '이고, 이를 확실한 일로 바꾼 것은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 18 + 묶음 27 (문항 36, 50, 51, 2단계)
  T.push({
    id: 'w53917',
    name: '3개의 회전판 중 하나를 돌릴 때 가능성을 수로 나타내기',
    pages: [36, 50, 51],
    level: 2,
    gen(R) {
      const pairs = [
        ['초록', '노랑'], ['파랑', '빨강'], ['빨강', '노랑'],
        ['보라', '노랑'], ['주황', '파랑'], ['분홍', '초록']
      ];
      const [c1, c2] = R.pick(pairs);
      const n1 = c1 + '색', n2 = c2 + '색';
      const specs = [
        { colors: [c1], p1: '$1$', p2: '$0$' },
        { colors: [c1, c2], p1: '$\\frac{1}{2}$', p2: '$\\frac{1}{2}$' },
        { colors: [c2], p1: '$0$', p2: '$1$' }
      ];
      const ord = R.pick([[0, 1, 2], [2, 1, 0]]);
      const labels = ['가', '나', '다'];
      const degs = [0, 45, 315];
      const spinners = ord.map((si, i) => ({
        label: labels[i],
        colors: specs[si].colors,
        arrowDeg: degs[i]
      }));
      const askIdx = R.int(0, 2);
      const askColor = R.pick([1, 2]);
      const targetName = askColor === 1 ? n1 : n2;
      const spec = specs[ord[askIdx]];
      const correct = askColor === 1 ? spec.p1 : spec.p2;
      const wrongs = ['$0$', '$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$', '$1$', '$2$', '$\\frac{1}{3}$', '$\\frac{2}{3}$'].filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '회전판을 돌렸을 때 일이 일어날 가능성을 알아보려고 합니다. 회전판 ' + labels[askIdx] + '를 돌릴 때 화살이 ' + targetName + '에 멈출 가능성을 수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: { mode: 'row', spinners }
        },
        choices,
        answer,
        solution: '회전판 ' + labels[askIdx] + '에서 ' + targetName + '에 멈출 가능성을 수로 나타내면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 19 (문항 37, 38, 39, 40, 2단계)
  T.push({
    id: 'w53918',
    name: '삼각형 회전판에서 화살이 멈출 가능성을 수로 나타내기',
    pages: [37, 38, 39, 40],
    level: 2,
    gen(R) {
      const pairs = [
        ['빨강', '파랑'], ['노랑', '초록'], ['파랑', '노랑'],
        ['초록', '빨강'], ['보라', '노랑'], ['주황', '파랑'], ['분홍', '초록']
      ];
      const [c1, c2] = R.pick(pairs);
      const mode = R.pick(['zero', 'half_alt', 'half_side', 'one']);
      let colors, askC, correct;
      if (mode === 'zero') {
        colors = [c1, c1, c1, c1, c1, c1];
        askC = c2;
        correct = '$0$';
      } else if (mode === 'one') {
        colors = [c1, c1, c1, c1, c1, c1];
        askC = c1;
        correct = '$1$';
      } else if (mode === 'half_alt') {
        colors = [c1, c2, c1, c2, c1, c2];
        askC = R.pick([c1, c2]);
        correct = '$\\frac{1}{2}$';
      } else {
        colors = [c1, c1, c1, c2, c2, c2];
        askC = R.pick([c1, c2]);
        correct = '$\\frac{1}{2}$';
      }
      const askName = askC + '색';
      const wrongs = ['$0$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$1$'].filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '회전판을 돌렸을 때 화살이 ' + askName + '에 멈출 가능성을 수로 나타내면 얼마인지 고르세요.',
        figure: {
          tool: 'drawTriSpinnerw539',
          input: { colors, arrowDeg: 0 }
        },
        choices,
        answer,
        solution: '전체 $6$칸 중에서 ' + askName + '에 따라 멈출 가능성을 수로 나타내면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 20 (문항 41, 42, 3단계)
  T.push({
    id: 'w53919',
    name: '가능성을 수로 표현했을 때 0, 1/2, 1인 것 찾기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const sZero = [
        '파란색 딱지 5장 중 한 장을 고를 때 고른 딱지가 노란색일 가능성',
        '파란색 딱지 2장 중 한 장을 고를 때 고른 딱지가 노란색일 가능성',
        '빨간색 구슬 4개만 든 주머니에서 한 개를 꺼낼 때 초록색 구슬일 가능성',
        '1부터 6까지의 눈이 그려진 주사위를 한 번 굴릴 때 나온 눈의 수가 8일 가능성',
        '1부터 5까지의 번호표 중 한 개를 뽑을 때 7번을 뽑을 가능성'
      ];
      const sHalf = [
        '노란색 구슬 1개와 초록색 구슬 1개 중 한 개를 고를 때 초록색 구슬을 고를 가능성',
        '빨간색 공 2개와 파란색 공 2개 중 한 개를 고를 때 빨간색 공을 고를 가능성',
        '1부터 6까지의 눈이 그려진 주사위를 한 번 굴릴 때 나온 눈의 수가 8의 약수일 가능성',
        '1부터 6까지의 눈이 그려진 주사위를 한 번 굴릴 때 나온 눈의 수가 짝수일 가능성',
        '500원짜리 동전 1개를 한 번 던질 때 숫자 면이 나올 가능성'
      ];
      const sOne = [
        '1번부터 10번까지의 번호표 중 한 개를 뽑을 때 10 이하의 수를 번호표로 뽑을 가능성',
        '1번부터 4번까지의 번호표 중 한 개를 뽑을 때 한 자리 수를 번호표로 뽑을 가능성',
        '1번부터 8번까지의 번호표 중 한 개를 뽑을 때 1 이상의 수를 번호표로 뽑을 가능성',
        '노란색 색종이 6장 중 한 장을 고를 때 노란색 색종이를 고를 가능성',
        '1부터 6까지의 눈이 그려진 주사위를 한 번 굴릴 때 나온 눈의 수가 6 이하일 가능성'
      ];

      const targetType = R.pick(['one', 'zero', 'half']);
      const targetTex = targetType === 'one' ? '$1$' : (targetType === 'zero' ? '$0$' : '$\\frac{1}{2}$');

      const items = R.shuffle([
        { tag: 'zero', text: R.pick(sZero) },
        { tag: 'half', text: R.pick(sHalf) },
        { tag: 'one', text: R.pick(sOne) }
      ]);
      const labels = ['가', '나', '다'];
      const lines = items.map((it, i) => labels[i] + '. ' + it.text);
      const ansLabel = labels[items.findIndex(it => it.tag === targetType)];
      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '가, 나', '나, 다'].filter(x => x !== ansLabel));

      return {
        question: '일이 일어날 가능성을 수로 표현했을 때 ' + targetTex + '인 것의 기호를 고르세요.',
        figure: {
          tool: 'drawTableBoxE177H',
          input: { mode: 'box', align: 'left', lines }
        },
        choices,
        answer,
        solution: '가능성을 수로 표현했을 때 ' + targetTex + '인 것은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 21 (문항 43, 4단계)
  T.push({
    id: 'w53920',
    name: '회전판을 보고 멈춘 횟수 표에서 가장 비슷한 것 찾기',
    pages: [43],
    level: 4,
    gen(R) {
      const colorTriples = [
        ['파랑', '노랑', '초록'],
        ['빨강', '파랑', '노랑'],
        ['보라', '노랑', '초록'],
        ['주황', '파랑', '초록']
      ];
      const [c1, c2, c3] = R.pick(colorTriples);
      const total = R.pick([90, 100, 120]);
      const mode = R.pick(['equal', 'half_q_q']);

      let sectors, rightRow, w1Row, w2Row;
      if (mode === 'equal') {
        sectors = [
          { start: 0, end: 120, color: c3 },
          { start: 120, end: 240, color: c2 },
          { start: 240, end: 360, color: c1 }
        ];
        const b = Math.floor(total / 3);
        const r1 = b - 1, r2 = b + 1, r3 = total - r1 - r2;
        rightRow = [r1, r2, r3];
        w1Row = [b, b + 9, total - 2 * b - 9];
        w2Row = [b - 6, b - 1, total - 2 * b + 7];
      } else {
        sectors = [
          { start: 0, end: 180, color: c1 },
          { start: 180, end: 270, color: c2 },
          { start: 270, end: 360, color: c3 }
        ];
        const h = Math.round(total / 2) - 1;
        const q = Math.round(total / 4);
        rightRow = [h, q, total - h - q];
        const b = Math.floor(total / 3);
        w1Row = [b, b, total - 2 * b];
        w2Row = [q, h, total - h - q];
      }

      const rowPool = R.shuffle([
        { ok: true, vals: rightRow },
        { ok: false, vals: w1Row },
        { ok: false, vals: w2Row }
      ]);
      const labels = ['가', '나', '다'];
      const tableRows = [
        ['구분', c1 + '색', c2 + '색', c3 + '색']
      ];
      rowPool.forEach((r, idx) => {
        tableRows.push([labels[idx] + ' 횟수(회)', r.vals[0], r.vals[1], r.vals[2]]);
      });
      const ansLabel = labels[rowPool.findIndex(r => r.ok)];
      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '가, 나', '나, 다'].filter(x => x !== ansLabel));

      return {
        question: '다음 회전판을 $' + total + '$번 돌렸습니다. 회전판의 각 색 칸 넓이가 나타내는 가능성과 화살이 멈춘 횟수의 비율이 가장 비슷한 표의 기호를 고르세요.',
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: {
            mode: 'row',
            spinners: [{ sectors, arrowDeg: 0 }],
            botTable: {
              rowHeader: true,
              rows: tableRows
            }
          }
        },
        choices,
        answer,
        solution: '회전판의 각 색깔 칸 넓이 비율과 멈춘 횟수의 비율이 가장 비슷한 것은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 25 (문항 48, 3단계)
  T.push({
    id: 'w53921',
    name: '제비뽑기 상자에서 가능성을 말과 수로 나타내기',
    pages: [48],
    level: 3,
    gen(R) {
      const cnt = R.int(2, 5);
      const mode = R.pick(['all_win', 'all_lose', 'half']);
      let items, desc, askType, wordAns, numAns;

      if (mode === 'all_win') {
        items = Array(cnt).fill('당첨');
        askType = R.pick(['당첨', '꽝']);
        desc = '당첨 제비만 $' + cnt + '$개 들어 있는 제비뽑기 상자에서 제비 $1$개를 뽑을 때 뽑은 제비가 ' + askType + ' 제비일 가능성';
        if (askType === '당첨') { wordAns = '확실하다'; numAns = '$1$'; }
        else { wordAns = '불가능하다'; numAns = '$0$'; }
      } else if (mode === 'all_lose') {
        items = Array(cnt).fill('꽝');
        askType = R.pick(['당첨', '꽝']);
        desc = '꽝 제비만 $' + cnt + '$개 들어 있는 제비뽑기 상자에서 제비 $1$개를 뽑을 때 뽑은 제비가 ' + askType + ' 제비일 가능성';
        if (askType === '꽝') { wordAns = '확실하다'; numAns = '$1$'; }
        else { wordAns = '불가능하다'; numAns = '$0$'; }
      } else {
        const halfCnt = R.int(1, 2);
        items = [];
        for (let i = 0; i < halfCnt; i++) { items.push('당첨'); items.push('꽝'); }
        askType = R.pick(['당첨', '꽝']);
        desc = '당첨 제비 $' + halfCnt + '$개와 꽝 제비 $' + halfCnt + '$개가 들어 있는 제비뽑기 상자에서 제비 $1$개를 뽑을 때 뽑은 제비가 ' + askType + ' 제비일 가능성';
        wordAns = '반반이다';
        numAns = '$\\frac{1}{2}$';
      }

      const correct = '㉠ ' + wordAns + ', ㉡ ' + numAns;
      const allCombos = [
        '㉠ 확실하다, ㉡ $1$',
        '㉠ 반반이다, ㉡ $\\frac{1}{2}$',
        '㉠ 불가능하다, ㉡ $0$',
        '㉠ ~일 것 같다, ㉡ $\\frac{1}{2}$',
        '㉠ ~아닐 것 같다, ㉡ $0$',
        '㉠ 확실하다, ㉡ $0$'
      ];
      const { choices, answer } = H.choices(R, correct, allCombos.filter(x => x !== correct));

      return {
        question: desc + '을 <보기>에서 찾아 말(㉠)로 나타내고 수(㉡)로 표현한 것을 고르세요.',
        figure: {
          tool: 'drawProbObjectsE196H',
          input: {
            mode: 'boxItems',
            boxes: [{ kind: '제비', items }],
            bogi: {
              items: ['확실하다', '~일 것 같다', '반반이다', '~아닐 것 같다', '불가능하다'],
              blanks: [{ label: '말', sym: '㉠' }, { label: '수', sym: '㉡' }]
            }
          }
        },
        choices,
        answer,
        solution: '가능성을 말로 나타내면 \'' + wordAns + '\'이고, 수로 표현하면 ' + numAns + '이다.'
      };
    }
  });

  // 묶음 26 (문항 49, 2단계)
  T.push({
    id: 'w53922',
    name: '구슬 꺼내기 상황에서 가능성을 말과 수로 나타내기',
    pages: [49],
    level: 2,
    gen(R) {
      const names = ['범주', '민준', '서연', '지호', '하은', '도윤', '수아', '예준'];
      const name = R.pick(names);
      const item = R.pick(['구슬', '바둑돌', '공', '사탕']);
      const total = R.int(5, 12);
      const isCertain = R.int(0, 1) === 0;

      let condText, wordAns, numAns;
      if (isCertain) {
        condText = '$' + total + '$ 이하일';
        wordAns = '확실하다';
        numAns = '$1$';
      } else {
        condText = '$' + (total + 1) + '$ 이상일';
        wordAns = '불가능하다';
        numAns = '$0$';
      }

      const correct = '㉠ ' + wordAns + ', ㉡ ' + numAns;
      const allCombos = [
        '㉠ 확실하다, ㉡ $1$',
        '㉠ 반반이다, ㉡ $\\frac{1}{2}$',
        '㉠ 불가능하다, ㉡ $0$',
        '㉠ ~일 것 같다, ㉡ $1$',
        '㉠ ~아닐 것 같다, ㉡ $0$',
        '㉠ 확실하다, ㉡ $\\frac{1}{2}$'
      ];
      const { choices, answer } = H.choices(R, correct, allCombos.filter(x => x !== correct));

      return {
        question: name + H.josa(name, '이가') + ' ' + item + ' 개수 맞히기를 하고 있습니다. ' + item + ' $' + total + '$개가 들어 있는 주머니에서 $1$개 이상의 ' + item + H.josa(item, '을를') + ' 꺼냈습니다. 꺼낸 ' + item + '의 개수가 ' + condText + ' 가능성을 <보기>에서 찾아 말(㉠)로 나타내고 수(㉡)로 표현한 것을 고르세요.',
        figure: {
          tool: 'drawProbBoxTableE196H',
          input: {
            mode: 'box',
            boxes: [{
              title: '<보기>',
              cols: 3,
              lines: ['확실하다', '~일 것 같다', '반반이다', '~아닐 것 같다', '불가능하다']
            }],
            bogiBlanks: [{ label: '말', sym: '㉠' }, { label: '수', sym: '㉡' }]
          }
        },
        choices,
        answer,
        solution: '$' + total + '$개가 들어 있는 주머니에서 꺼낸 개수가 ' + condText + ' 가능성은 말로 \'' + wordAns + '\'이고, 수로 표현하면 ' + numAns + '이다.'
      };
    }
  });

  return {
    unit: 'w539',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const q = t.gen(H.rng(seed));
      const fi = q.figure && q.figure.input;
      if (fi) {
        for (const k of ['topTable', 'botTable']) {
          const tb = fi[k];
          if (tb && !tb.headers && Array.isArray(tb.rows)) { const nt = { headers: tb.rows[0], rows: tb.rows.slice(1) }; if (tb.title) nt.title = tb.title; fi[k] = nt; }
        }
        if (fi.bogiBlanks && !fi.lines && Array.isArray(fi.boxes) && fi.boxes[0]) { fi.lines = fi.boxes[0].lines; delete fi.boxes; }
      }
      if (fi && /^drawTableBoxE177H$|^drawProbBoxTableE196H$/.test(q.figure.tool)) {
        const wrap = (ls) => { const out = []; for (const l of ls) { if (l.length <= 21) { out.push(l); continue; } const w = l.split(' '); let cur = ''; let first = true; for (const t of w) { if ((cur + ' ' + t).trim().length > 21 && cur) { out.push((first ? '' : '   ') + cur); first = false; cur = t; } else cur = (cur + ' ' + t).trim(); } if (cur) out.push((first ? '' : '   ') + cur); } return out; };
        if (Array.isArray(fi.lines)) fi.lines = wrap(fi.lines);
        if (Array.isArray(fi.boxes)) fi.boxes.forEach(b => { if (Array.isArray(b.lines)) b.lines = wrap(b.lines); });
      }
      return H.norm(q);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w539',e)}}
