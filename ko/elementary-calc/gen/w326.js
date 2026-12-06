// ---- w326
if(!CALLS['w326']){CALLS['w326']=1;try{
/**
 * drawDoubleFracLinew326(input)
 * 두 분수를 수직선 두 개에 각각 색칠된 막대로 나타내고 크기를 비교하는 그림을 그린다.
 * 필드:
 *   - max: 수직선 최댓값 (예: 2)
 *   - den: 단위분수의 분모 (예: 5)
 *   - num1: 위쪽 수직선에 표시할 분자 (예: 7)
 *   - num2: 아래쪽 수직선에 표시할 분자 (예: 9)
 * 예시: { max: 2, den: 5, num1: 7, num2: 9 }
 */
function drawDoubleFracLinew326(input) {
  const max = input.max || 2;
  const den = input.den || 5;
  const num1 = input.num1 || 7;
  const num2 = input.num2 || 9;
  const totalTicks = max * den;
  const W = 320, H = 130;
  const x0 = 24, x1 = W - 24;
  const len = x1 - x0;
  const step = len / totalTicks;

  function makeLine(y, shadedNum) {
    let s = '';
    const sw = shadedNum * step;
    s += '<rect x="' + x0 + '" y="' + (y - 4) + '" width="' + sw.toFixed(1) + '" height="8" fill="#ED764B" rx="2"/>';
    s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="#1B3A5B" stroke-width="2"/>';
    for (let i = 0; i <= totalTicks; i++) {
      const x = (x0 + i * step).toFixed(1);
      const isMajor = (i % den === 0);
      const th = isMajor ? 8 : 5;
      const swTick = isMajor ? 2 : 1.5;
      s += '<line x1="' + x + '" y1="' + (y - th) + '" x2="' + x + '" y2="' + (y + th) + '" stroke="#1B3A5B" stroke-width="' + swTick + '"/>';
      if (isMajor) {
        const val = i / den;
        s += '<text x="' + x + '" y="' + (y + 26) + '" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">' + val + '</text>';
      }
    }
    return s;
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += makeLine(28, num1);
  svg += makeLine(86, num2);
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawDoubleFracLinew326: drawDoubleFracLinew326
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 2단계
  T.push({
    id: 'w32601',
    name: '그림을 보고 가분수를 대분수로 나타내기 (2단계)',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const mode = R.pick(['squaresX', 'grids']);
      const color = R.pick(['분홍', '초록', '파랑', '노랑', '주황', '보라']);
      let den, rows, cols, count, w, rem, num, figure;
      if (mode === 'squaresX') {
        den = 4;
        w = R.int(1, 3);
        rem = R.int(1, 3);
        count = w + 1;
        num = w * den + rem;
        figure = {
          tool: 'drawFracShapeE100H',
          input: { mode: 'squaresX', counts: Array.from({ length: count }, (_, i) => Math.min(4, num - 4 * i)), color }
        };
      } else {
        const rc = R.pick([[2, 2], [2, 3], [3, 2], [2, 4], [3, 3]]);
        rows = rc[0]; cols = rc[1];
        den = rows * cols;
        w = R.int(1, 3);
        rem = R.int(1, den - 1);
        count = w + 1;
        num = w * den + rem;
        figure = {
          tool: 'drawFracVisualE101H',
          input: { mode: 'grids', count, rows, cols, totalShaded: num, color, footer: 'F(' + num + ',' + den + ') = [㉠] F([㉡],[㉢])' }
        };
      }
      const correct = `${w}, ${rem}, ${den}`;
      const wrongs = [
        `${w + 1}, ${rem}, ${den}`,
        `${w}, ${den - rem}, ${den}`,
        `${rem}, ${w}, ${den}`,
        `${w}, ${rem}, ${num}`,
        `${w + 1}, ${den - rem}, ${den}`,
        `${w}, ${rem + 1 <= den ? rem + 1 : 1}, ${den}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const eqStr = mode === 'squaresX' ? `\n$$\\frac{${num}}{${den}} =$$ ㉠ $$\\frac{㉡}{㉢}$$`.replace(/\$\$/g, '$') : '';
      return {
        question: `그림을 보고 가분수를 대분수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.${eqStr}`,
        figure,
        choices,
        answer,
        solution: `완전히 색칠된 도형이 $${w}$개이고, 나머지 도형은 전체를 똑같이 $${den}$칸으로 나눈 것 중 $${rem}$칸이 색칠되어 있으므로 대분수로 나타내면 $${w}\\frac{${rem}}{${den}}$이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 3단계
  T.push({
    id: 'w32602',
    name: '그림을 보고 대분수와 가분수로 나타내기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const isGrid = R.int(0, 1) === 0;
      const color = R.pick(['주황', '노랑', '분홍', '초록', '파랑']);
      let den, w, rem, num, figure;
      if (isGrid) {
        const rc = R.pick([[2, 2], [2, 3], [3, 2], [2, 4]]);
        const rows = rc[0], cols = rc[1];
        den = rows * cols;
        w = R.int(1, 3);
        rem = R.int(1, den - 1);
        num = w * den + rem;
        figure = {
          tool: 'drawFracVisualE101H',
          input: { mode: 'grids', count: w + 1, rows, cols, totalShaded: num, color }
        };
      } else {
        den = R.int(3, 6);
        w = R.int(1, 3);
        rem = R.int(1, den - 1);
        num = w * den + rem;
        const shadedCounts = [];
        for (let i = 0; i < w; i++) shadedCounts.push(den);
        shadedCounts.push(rem);
        figure = {
          tool: 'drawFracShapeE100H',
          input: { mode: 'vBars', parts: den, counts: shadedCounts, color }
        };
      }
      const correct = `대분수: $${w}\\frac{${rem}}{${den}}$, 가분수: $\\frac{${num}}{${den}}$`;
      const wrongs = [
        `대분수: $${w}\\frac{${den - rem}}{${den}}$, 가분수: $\\frac{${w * den + (den - rem)}}{${den}}$`,
        `대분수: $${w + 1}\\frac{${rem}}{${den}}$, 가분수: $\\frac{${num}}{${den}}$`,
        `대분수: $${w}\\frac{${rem}}{${den}}$, 가분수: $\\frac{${num + 1}}{${den}}$`,
        `대분수: $${rem}\\frac{${w}}{${den}}$, 가분수: $\\frac{${num}}{${den}}$`,
        `대분수: $${w}\\frac{${rem}}{${den + 1}}$, 가분수: $\\frac{${num}}{${den + 1}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 색칠한 부분을 대분수와 가분수로 바르게 나타낸 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$1$이 $${w}$개이고 $\\frac{${rem}}{${den}}$만큼 더 있으므로 대분수는 $${w}\\frac{${rem}}{${den}}$이고, $\\frac{1}{${den}}$이 모두 $${num}$개이므로 가분수는 $\\frac{${num}}{${den}}$이다.`
      };
    }
  });

  // 묶음 3 (번호 5, 6, 7, 8) - 2단계
  T.push({
    id: 'w32603',
    name: '가분수를 대분수로 나타내기',
    pages: [5, 6, 7, 8],
    level: 2,
    gen(R) {
      const den = R.int(3, 10);
      const w = R.int(1, 5);
      const rem = R.int(1, den - 1);
      const num = w * den + rem;
      const style = R.int(2, 3);
      let figure;
      if (style === 1) {
        figure = {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: [`F(${num},${den}) → ( ㉠ F(㉡,㉢) )`] }
        };
      } else if (style === 2) {
        figure = {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: [`F(${num},${den}) → [㉠] F([㉡],[㉢])`] }
        };
      } else {
        figure = {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: [`F(${num},${den})`] }
        };
      }
      const correct = `$${w}\\frac{${rem}}{${den}}$`;
      const wrongs = [
        `$${w + 1}\\frac{${rem}}{${den}}$`,
        `$${w}\\frac{${den - rem}}{${den}}$`,
        `$${rem}\\frac{${w}}{${den}}$`,
        `$${w > 1 ? w - 1 : w + 2}\\frac{${rem}}{${den}}$`,
        `$${w}\\frac{${rem === 1 ? 2 : rem - 1}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `주어진 가분수를 대분수로 바르게 나타낸 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}}$에서 $${num} = ${den} \\times ${w} + ${rem}$이므로 자연수 부분은 $${w}$이고 진분수 부분은 $\\frac{${rem}}{${den}}$이다. 따라서 대분수로 나타내면 $${w}\\frac{${rem}}{${den}}$이다.`
      };
    }
  });

  // 묶음 4 (번호 9, 10) - 4단계
  T.push({
    id: 'w32604',
    name: '사다리 타기로 대분수와 가분수 바꾸기',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const den = R.int(3, 9);
      const pool = [];
      for (let w = 1; w <= 4; w++) {
        for (let rem = 1; rem < den; rem++) {
          pool.push({ w, rem, num: w * den + rem });
        }
      }
      const picked = R.sample(pool, 4);
      const topTypes = R.shuffle([true, false, true, false]); // true: 가분수, false: 대분수
      const top = picked.map((p, idx) => topTypes[idx] ? `[${p.num}/${den}]` : `${p.w}[${p.rem}/${den}]`);

      const rungSets = [
        [[0, 1], [1, 2], [2, 3], [0, 1]],
        [[1, 2], [0, 1], [2, 3], [1, 2]],
        [[0, 1], [2, 3], [1, 2], [0, 1]],
        [[2, 3], [1, 2], [0, 1], [2, 3]]
      ];
      const rungs = R.pick(rungSets);

      // 사다리 경로 계산
      const dest = [0, 1, 2, 3];
      for (let i = 0; i < 4; i++) {
        let cur = i;
        for (const [a, b] of rungs) {
          if (cur === a) cur = b;
          else if (cur === b) cur = a;
        }
        dest[i] = cur; // i번째 출발이 도착하는 아래쪽 위치
      }

      const correctIdx = R.int(0, 3);
      const bottom = [null, null, null, null];

      for (let i = 0; i < 4; i++) {
        const bPos = dest[i];
        const p = picked[i];
        if (i === correctIdx) {
          // 올바르게 변환
          bottom[bPos] = {
            label: `(${bPos + 1})`,
            text: topTypes[i] ? `${p.w}[${p.rem}/${den}]` : `[${p.num}/${den}]`
          };
        } else {
          // 틀리게 변환
          const wrongNum = p.num + (p.rem + 1 < den ? 1 : -1);
          const wrongW = Math.floor(wrongNum / den);
          const wrongRem = wrongNum % den || 1;
          bottom[bPos] = {
            label: `(${bPos + 1})`,
            text: topTypes[i] ? `${wrongW}[${wrongRem}/${den}]` : `[${wrongNum}/${den}]`
          };
        }
      }

      // 아래쪽 라벨은 지시문 원본처럼 분수만 표시
      const bottomClean = bottom.map(b => ({ label: '', text: b.text }));
      const topWithNum = top.map((t, idx) => `(${idx + 1}) ${t}`);

      const bn = ['(가)', '(나)', '(다)', '(라)'];
      const tex = (x) => '$' + x.replace(/\[(\d+)\/(\d+)\]/, '\\frac{$1}{$2}') + '$';
      const listTop = top.map((x, i) => '(' + (i + 1) + ') ' + tex(x)).join(',  ');
      const listBottom = bottom.map((x, i) => bn[i] + ' ' + tex(x.text)).join(',  ');

      const figure = {
        tool: 'drawFracSceneE100H',
        input: {
          mode: 'ladder',
          top: ['(1)', '(2)', '(3)', '(4)'],
          rungs,
          bottom: ['가', '나', '다', '라'].map((l) => ({ label: l, text: '도착' })),
          values: { top, bottom: bottom.map((b) => b.text) }
        }
      };

      const labels = ['(1)', '(2)', '(3)', '(4)'];
      const correctChoice = labels[correctIdx];
      const pCorr = picked[correctIdx];
      const fromStr = topTypes[correctIdx] ? `\\frac{${pCorr.num}}{${den}}` : `${pCorr.w}\\frac{${pCorr.rem}}{${den}}`;
      const toStr = topTypes[correctIdx] ? `${pCorr.w}\\frac{${pCorr.rem}}{${den}}` : `\\frac{${pCorr.num}}{${den}}`;

      const choices = ['(1)', '(2)', '(3)', '(4)', '없음'];
      const answer = correctIdx + 1;

      return {
        question: `대분수는 가분수로, 가분수는 대분수로 바꾸어 나타내려고 합니다. (1)~(4) 중에서 사다리를 타고 내려가 도착한 곳이 바르게 연결된 것을 고르세요.\n위: ${listTop}\n아래: ${listBottom}`,
        figure,
        choices,
        answer,
        solution: `${correctChoice}번에서 출발하여 사다리를 타고 내려가면 $${fromStr} = ${toStr}$이므로 도착한 곳의 분수와 바르게 연결된다.`
      };
    }
  });

  // 묶음 5 (번호 11) - 4단계
  T.push({
    id: 'w32605',
    name: '수직선과 여러 가지 분수의 뜻 알아보기',
    pages: [11],
    level: 4,
    gen(R) {
      const qType = R.int(1, 2);
      const den = qType === 1 ? R.int(3, 9) : R.int(3, 14);
      if (qType === 1) {
        const items = [
          { idx: 1, label: '', frac: `1/${den}` },
          { idx: 2, label: '', frac: '㉠' },
          { idx: den, label: '', frac: '㉡' },
          { idx: den + 1, label: '', frac: '㉢' }
        ];
        const figure = {
          tool: 'drawFracDiagramE100H',
          input: { mode: 'numberLineLabels', max: 2, divs: den, items }
        };
        const correct = `㉠ $\\frac{2}{${den}}$, ㉡ $\\frac{${den}}{${den}}$, ㉢ $\\frac{${den + 1}}{${den}}$`;
        const wrongs = [
          `㉠ $\\frac{2}{${den}}$, ㉡ $\\frac{${den - 1}}{${den}}$, ㉢ $\\frac{${den}}{${den}}$`,
          `㉠ $\\frac{3}{${den}}$, ㉡ $\\frac{${den}}{${den}}$, ㉢ $\\frac{${den + 1}}{${den}}$`,
          `㉠ $\\frac{2}{${den}}$, ㉡ $\\frac{${den}}{${den}}$, ㉢ $\\frac{${den + 2}}{${den}}$`,
          `㉠ $\\frac{1}{${den}}$, ㉡ $\\frac{2}{${den}}$, ㉢ $\\frac{3}{${den}}$`,
          `㉠ $\\frac{2}{${den}}$, ㉡ $\\frac{1}{${den}}$, ㉢ $\\frac{${den + 1}}{${den}}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `분모가 $${den}$인 분수를 수직선에 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 분수를 차례로 짝 지은 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `$1$을 똑같이 $${den}$으로 나눈 눈금 한 칸은 $\\frac{1}{${den}}$이므로 ㉠은 $\\frac{2}{${den}}$, ㉡은 $\\frac{${den}}{${den}}$, ㉢은 $\\frac{${den + 1}}{${den}}$이다.`
        };
      } else {
        const order = R.int(0, 1);
        const lines = order === 0 ? [
          `• F(1,${den}), F(2,${den})와 같이 [㉠]가 [㉡]보다 작은 분수를 진분수라고 합니다.`,
          `• F(${den},${den}), F(${den + 1},${den})과 같이 분자가 분모와 같거나 분모보다 큰 분수를 [㉢]라고 합니다.`,
          `• 1, 2와 같은 수를 [㉣]라고 합니다.`
        ] : [
          `• F(1,${den}), F(2,${den})와 같이 분자가 분모보다 작은 분수를 [㉠]라고 합니다.`,
          `• F(${den},${den}), F(${den + 1},${den})과 같이 [㉡]가 [㉢]와 같거나 더 큰 분수를 가분수라고 합니다.`,
          `• 1, 2, 3과 같은 수를 [㉣]라고 합니다.`
        ];
        const figure = {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: lines.flatMap((x) => { const m = x.match(/^(.*?(?:같이|\)과 같이)) (.*)$/); return m ? [m[1], m[2]] : [x]; }) }
        };
        const correct = order === 0 ? `분자, 분모, 가분수, 자연수` : `진분수, 분자, 분모, 자연수`;
        const wrongs = order === 0 ? [
          `분모, 분자, 가분수, 자연수`,
          `분자, 분모, 대분수, 자연수`,
          `분자, 분모, 진분수, 대분수`,
          `분모, 분자, 대분수, 가분수`,
          `분자, 분모, 자연수, 가분수`
        ] : [
          `가분수, 분자, 분모, 자연수`,
          `진분수, 분모, 분자, 자연수`,
          `진분수, 분자, 분모, 대분수`,
          `대분수, 분자, 분모, 자연수`,
          `진분수, 분모, 분자, 가분수`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `여러 가지 분수에 대한 설명입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 말을 차례로 짝 지은 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `분자가 분모보다 작은 분수는 진분수, 분자가 분모와 같거나 분모보다 큰 분수는 가분수이며, $1$, $2$와 같은 수는 자연수이다.`
        };
      }
    }
  });

  // 묶음 6 (번호 12, 13) - 3단계
  T.push({
    id: 'w32606',
    name: '수직선을 보고 빈칸에 알맞은 분수 찾기 (3단계)',
    pages: [12, 13],
    level: 3,
    gen(R) {
      const den = R.int(3, 8);
      const max = 2;
      const total = max * den;
      const allIdxs = [];
      for (let i = 2; i < total; i++) allIdxs.push(i);
      const pickedIdxs = R.sample(allIdxs, 3).sort((a, b) => a - b);

      const shown = [];
      for (let i = 1; i <= total; i++) {
        if (!pickedIdxs.includes(i)) shown.push(i);
      }
      const labels = ['㉠', '㉡', '㉢'];
      const arrows = pickedIdxs.map((tk, idx) => ({ tick: tk, label: labels[idx] }));

      const figure = {
        tool: 'drawFracLineE101H',
        input: { mode: 'ticks', max, parts: den, shown, arrows }
      };

      const [a, b, c] = pickedIdxs;
      const correct = `$\\frac{${a}}{${den}}$, $\\frac{${b}}{${den}}$, $\\frac{${c}}{${den}}$`;
      const wrongs = [
        `$\\frac{${a - 1}}{${den}}$, $\\frac{${b}}{${den}}$, $\\frac{${c}}{${den}}$`,
        `$\\frac{${a}}{${den}}$, $\\frac{${b + 1}}{${den}}$, $\\frac{${c}}{${den}}$`,
        `$\\frac{${a}}{${den}}$, $\\frac{${b}}{${den}}$, $\\frac{${c + 1}}{${den}}$`,
        `$\\frac{${a + 1}}{${den}}$, $\\frac{${b + 1}}{${den}}$, $\\frac{${c + 1}}{${den}}$`,
        `$\\frac{${a}}{${den + 1}}$, $\\frac{${b}}{${den + 1}}$, $\\frac{${c}}{${den + 1}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `수직선을 보고 ㉠, ㉡, ㉢에 알맞은 분수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$0$에서 $1$까지를 똑같이 $${den}$칸으로 나누었으므로 눈금 한 칸은 $\\frac{1}{${den}}$이다. 따라서 ㉠은 $\\frac{${a}}{${den}}$, ㉡은 $\\frac{${b}}{${den}}$, ㉢은 $\\frac{${c}}{${den}}$이다.`
      };
    }
  });

  // 묶음 7 (번호 14, 15) - 2단계
  T.push({
    id: 'w32607',
    name: '진분수와 가분수 구분하기',
    pages: [14, 15],
    level: 2,
    gen(R) {
      const count = R.pick([3, 4]);
      const types = [];
      for (let i = 0; i < count; i++) types.push(R.pick(['진', '가']));
      if (types.every(t => t === '진')) types[0] = '가';
      if (types.every(t => t === '가')) types[0] = '진';

      const used = new Set();
      const fracs = [];
      const texFracs = [];
      for (let i = 0; i < count; i++) {
        let den, num, key;
        do {
          den = R.int(3, 12);
          if (types[i] === '진') {
            num = R.int(1, den - 1);
          } else {
            num = R.int(den, den + 5);
          }
          key = `${num}/${den}`;
        } while (used.has(key));
        used.add(key);
        fracs.push(`F(${num},${den})`);
        texFracs.push(`\\frac{${num}}{${den}}`);
      }

      const figure = {
        tool: 'drawFracBoxE101H',
        input: { mode: 'boxes', fracs, belowBlanks: true }
      };

      const correct = types.join(', ');
      const wrongs = [];
      for (let mask = 1; mask < (1 << count); mask++) {
        const wArr = types.map((t, idx) => ((mask >> idx) & 1) ? (t === '진' ? '가' : '진') : t);
        wrongs.push(wArr.join(', '));
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `진분수에는 '진', 가분수에는 '가'를 차례로 바르게 쓴 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `분자가 분모보다 작은 분수는 진분수, 분자가 분모와 같거나 분모보다 큰 분수는 가분수이므로 차례로 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (번호 16, 17) - 2단계
  T.push({
    id: 'w32608',
    name: '수직선을 보고 빈칸에 알맞은 분수 찾기 (2단계)',
    pages: [16, 17],
    level: 2,
    gen(R) {
      const den = R.int(4, 9);
      const max = 2;
      const total = max * den;
      const start = R.int(3, total - 5);
      const pickedIdxs = [start, start + 1, start + 2];

      const shown = [];
      for (let i = 1; i <= total; i++) {
        if (!pickedIdxs.includes(i)) shown.push(i);
      }
      const labels = ['㉠', '㉡', '㉢'];
      const arrows = pickedIdxs.map((tk, idx) => ({ tick: tk, label: labels[idx] }));

      const figure = {
        tool: 'drawFracLineE101H',
        input: { mode: 'ticks', max, parts: den, shown, arrows }
      };

      const [a, b, c] = pickedIdxs;
      const correct = `$\\frac{${a}}{${den}}$, $\\frac{${b}}{${den}}$, $\\frac{${c}}{${den}}$`;
      const wrongs = [
        `$\\frac{${a - 1}}{${den}}$, $\\frac{${b - 1}}{${den}}$, $\\frac{${c - 1}}{${den}}$`,
        `$\\frac{${a + 1}}{${den}}$, $\\frac{${b + 1}}{${den}}$, $\\frac{${c + 1}}{${den}}$`,
        `$\\frac{${a}}{${den}}$, $\\frac{${b + 1}}{${den}}$, $\\frac{${c + 2}}{${den}}$`,
        `$\\frac{${a}}{${den - 1}}$, $\\frac{${b}}{${den - 1}}$, $\\frac{${c}}{${den - 1}}$`,
        `$\\frac{${c}}{${den}}$, $\\frac{${b}}{${den}}$, $\\frac{${a}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `수직선을 보고 ㉠, ㉡, ㉢에 알맞은 분수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `수직선에서 눈금 한 칸은 $\\frac{1}{${den}}$을 나타내므로 ㉠, ㉡, ㉢에 알맞은 분수는 차례로 $\\frac{${a}}{${den}}$, $\\frac{${b}}{${den}}$, $\\frac{${c}}{${den}}$이다.`
      };
    }
  });

  // 묶음 9 (번호 18, 19) - 3단계
  T.push({
    id: 'w32609',
    name: '분수의 특징을 보고 진분수, 가분수, 대분수 구분하기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      const d1 = R.int(3, 9);
      let d2 = R.int(4, 12);
      if (d2 === d1) d2 = d1 + 1;
      const d3 = R.int(3, 8);
      let d4 = R.int(5, 11);
      if (d4 === d3) d4 = d3 + 1;
      const d5 = R.int(3, 9);
      let d6 = R.int(4, 10);
      if (d6 === d5) d6 = d5 + 1;
      const w1 = R.int(1, 4), w2 = R.int(1, 4);

      const n3 = d4 + R.int(1, 4), n4 = R.int(1, d4 - 1), r6 = R.int(1, d6 - 1);
      const itemsPool = [
        {
          text: `F(${d1},${d1}), F(${d2},${d2})${H.josa(d2, '은는')} 분모와 분자가 같은 분수이므로 [BLANK]입니다.`,
          ans: '가분수'
        },
        {
          text: `F(${d3 + R.int(1, 4)},${d3}), F(${n3},${d4})${H.josa(n3, '은는')} 분자가 분모보다 큰 분수이므로 [BLANK]입니다.`,
          ans: '가분수'
        },
        {
          text: `F(${R.int(1, d3 - 1)},${d3}), F(${n4},${d4})${H.josa(n4, '은는')} 분자가 분모보다 작은 분수이므로 [BLANK]입니다.`,
          ans: '진분수'
        },
        {
          text: `${w1} F(${R.int(1, d5 - 1)},${d5}), ${w2} F(${r6},${d6})${H.josa(r6, '은는')} 자연수와 진분수로 이루어진 분수이므로 [BLANK]입니다.`,
          ans: '대분수'
        }
      ];

      const picked = R.sample(itemsPool, 3);
      const labels = ['㉠', '㉡', '㉢'];
      const lines = picked.flatMap((it, idx) => { const x = it.text.replace('[BLANK]', labels[idx]); const m = x.match(/^(.*?F\(\d+,\d+\), (?:\d+ )?F\(\d+,\d+\)[은는]) (.*)$/); return [`(${idx + 1}) ` + m[1], m[2]]; });

      const figure = {
        tool: 'drawFracBoxSceneE99H',
        input: { mode: 'textBox', lines }
      };

      const ansArr = picked.map(it => it.ans);
      const correct = ansArr.join(', ');

      const words = ['진분수', '가분수', '대분수'];
      const wrongs = [];
      for (const a of words) {
        for (const b of words) {
          for (const c of words) {
            const s = `${a}, ${b}, ${c}`;
            if (s !== correct) wrongs.push(s);
          }
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs).slice(0, 6));
      return {
        question: `다음 설명에서 ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `분자가 분모보다 작은 분수는 진분수, 분자가 분모와 같거나 큰 분수는 가분수, 자연수와 진분수로 이루어진 분수는 대분수이므로 차례로 ${correct}이다.`
      };
    }
  });

  // 묶음 10 (번호 20, 21) - 3단계
  T.push({
    id: 'w32610',
    name: '수직선에서 화살표가 나타내는 수를 대분수로 나타내기',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const max = R.pick([2, 3, 4]);
      const den = R.int(3, 8);
      const w = R.int(1, max - 1);
      const rem = R.int(1, den - 1);
      const idx = w * den + rem;

      const figure = {
        tool: 'drawFracDiagramE100H',
        input: {
          mode: 'numberLine',
          max,
          divs: den,
          arrows: [{ idx, label: '★' }]
        }
      };

      const correct = `$${w}\\frac{${rem}}{${den}}$`;
      const wrongs = [
        `$${w}\\frac{${den - rem}}{${den}}$`,
        `$${w + 1}\\frac{${rem}}{${den}}$`,
        `$${w}\\frac{${rem === 1 ? 2 : rem - 1}}{${den}}$`,
        `$${w > 1 ? w - 1 : w + 2}\\frac{${rem}}{${den}}$`,
        `$${w}\\frac{${rem}}{${den + 1}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `수직선에서 ★이 나타내는 수를 대분수로 바르게 나타낸 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$1$을 똑같이 $${den}$으로 나눈 것 중 하나는 $\\frac{1}{${den}}$이다. ★은 $${w}$에서 오른쪽으로 $${rem}$칸 더 간 곳이므로 대분수로 나타내면 $${w}\\frac{${rem}}{${den}}$이다.`
      };
    }
  });

  // 묶음 11 (번호 22, 23) - 3단계
  T.push({
    id: 'w32611',
    name: '그림을 보고 대분수를 가분수로 나타내기',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const mode = R.pick(['grids', 'triangles']);
      const color = R.pick(['노랑', '주황', '초록', '파랑', '분홍', '보라']);
      let den, w, rem, num, figure, askNumOnly;
      if (mode === 'grids') {
        const rc = R.pick([[2, 2], [2, 3], [3, 2], [2, 4]]);
        const rows = rc[0], cols = rc[1];
        den = rows * cols;
        w = R.int(1, 3);
        rem = R.int(1, den - 1);
        num = w * den + rem;
        askNumOnly = true;
        figure = {
          tool: 'drawFracVisualE101H',
          input: { mode: 'grids', count: w + 1, rows, cols, totalShaded: num, color, footer: `${w} F(${rem},${den}) = F([□],${den})` }
        };
      } else {
        den = 4;
        w = 2;
        rem = R.int(1, 3);
        num = w * den + rem;
        askNumOnly = false;
        const counts = [];
        for (let i = 0; i < w; i++) counts.push(4);
        counts.push(rem);
        figure = {
          tool: 'drawFracShapeE100H',
          input: { mode: 'triangles', shadedCounts: counts, color }
        };
      }

      if (askNumOnly) {
        return {
          question: `그림을 보고 대분수를 가분수로 나타내려고 합니다. □ 안에 알맞은 수를 쓰세요.`,
          figure,
          answer: num,
          solution: `$\\frac{1}{${den}}$이 모두 $${num}$개이므로 $${w}\\frac{${rem}}{${den}} = \\frac{${num}}{${den}}$이다. 따라서 □ 안에 알맞은 수는 $${num}$이다.`
        };
      } else {
        const correct = `$\\frac{${num}}{${den}}$`;
        const wrongs = [
          `$\\frac{${num - 1}}{${den}}$`,
          `$\\frac{${num + 1}}{${den}}$`,
          `$\\frac{${w * den + (den - rem)}}{${den}}$`,
          `$\\frac{${num}}{${den + 1}}$`,
          `$\\frac{${num + 2}}{${den}}$`,
          `$\\frac{${num + 3}}{${den}}$`,
          `$\\frac{${num - 2}}{${den}}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `그림을 보고 색칠한 부분이 나타내는 대분수를 가분수로 바르게 나타낸 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `삼각형 한 개를 똑같이 $4$로 나눈 것 중 한 칸은 $\\frac{1}{4}$이다. 색칠한 칸은 모두 $${num}$칸이므로 가분수로 나타내면 $\\frac{${num}}{4}$이다.`
        };
      }
    }
  });

  // 묶음 12 (번호 24) - 3단계
  T.push({
    id: 'w32612',
    name: '대각선 사각형 그림을 보고 가분수를 대분수로 나타내기 (3단계)',
    pages: [24],
    level: 3,
    gen(R) {
      const den = 4;
      const w = R.int(1, 4);
      const rem = R.int(1, 3);
      const count = w + 1;
      const num = w * den + rem;
      const color = R.pick(['분홍', '초록', '파랑', '노랑', '주황', '보라']);
      const figure = {
        tool: 'drawFracShapeE100H',
        input: { mode: 'squaresX', counts: Array.from({ length: count }, (_, i) => Math.min(4, num - 4 * i)), color }
      };
      const correct = `${w}, ${rem}, ${den}`;
      const wrongs = [
        `${w + 1}, ${rem}, ${den}`,
        `${w}, ${den - rem}, ${den}`,
        `${rem}, ${w}, ${den}`,
        `${w}, ${rem}, ${num}`,
        `${w + 1}, ${den - rem}, ${den}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 가분수를 대분수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$\\frac{${num}}{${den}} =$ ㉠ $\\frac{㉡}{㉢}$`,
        figure,
        choices,
        answer,
        solution: `완전히 색칠된 사각형이 $${w}$개이고, 나머지 사각형은 $4$칸 중 $${rem}$칸이 색칠되어 있으므로 $\\frac{${num}}{4} = ${w}\\frac{${rem}}{4}$이다.`
      };
    }
  });

  // 묶음 13 (번호 25) - 3단계
  T.push({
    id: 'w32613',
    name: '격자 사각형 그림을 보고 가분수를 대분수로 나타내기 (3단계)',
    pages: [25],
    level: 3,
    gen(R) {
      const rc = R.pick([[2, 2], [2, 3], [3, 2], [2, 4], [3, 3]]);
      const rows = rc[0], cols = rc[1];
      const den = rows * cols;
      const w = R.int(1, 3);
      const rem = R.int(1, den - 1);
      const num = w * den + rem;
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '주황', '보라']);

      const figure = {
        tool: 'drawFracVisualE101H',
        input: {
          mode: 'grids',
          count: w + 1,
          rows,
          cols,
          totalShaded: num,
          color,
          footer: `F(${num},${den}) = [㉠] F([㉡],[㉢])`
        }
      };

      const correct = `$${w}\\frac{${rem}}{${den}}$`;
      const wrongs = [
        `$${w}\\frac{${den - rem}}{${den}}$`,
        `$${w + 1}\\frac{${rem}}{${den}}$`,
        `$${rem}\\frac{${w}}{${den}}$`,
        `$${w > 1 ? w - 1 : w + 2}\\frac{${rem}}{${den}}$`,
        `$${w}\\frac{${rem === 1 ? 2 : rem - 1}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 가분수를 대분수로 바르게 나타낸 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `전체가 색칠된 사각형이 $${w}$개이고, 나머지 사각형은 $${den}$칸 중 $${rem}$칸이 색칠되어 있으므로 대분수로 나타내면 $${w}\\frac{${rem}}{${den}}$이다.`
      };
    }
  });

  // 묶음 14 (번호 26, 27, 28) - 2단계
  T.push({
    id: 'w32614',
    name: '대분수를 가분수로 나타내기',
    pages: [26, 27, 28],
    level: 2,
    gen(R) {
      const den = R.int(3, 11);
      const w = R.int(1, 5);
      const rem = R.int(1, den - 1);
      const num = w * den + rem;

      const figure = {
        tool: 'drawFracBoxSceneE99H',
        input: { mode: 'textBox', lines: [`${w} F(${rem},${den})`] }
      };

      const correct = `$\\frac{${num}}{${den}}$`;
      const wrongs = [
        `$\\frac{${w * den - rem}}{${den}}$`,
        `$\\frac{${w + rem + den}}{${den}}$`,
        `$\\frac{${rem * den + w}}{${den}}$`,
        `$\\frac{${num + den}}{${den}}$`,
        `$\\frac{${num + 1}}{${den}}$`,
        `$\\frac{${num - 1}}{${den}}$`,
        `$\\frac{${num + 2}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `주어진 대분수를 가분수로 바르게 고친 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `자연수 $${w}$은 $\\frac{${w * den}}{${den}}$이므로 $\\frac{${rem}}{${den}}$과 합하면 $\\frac{${num}}{${den}}$이다.`
      };
    }
  });

  // 묶음 15 (번호 29) - 2단계
  T.push({
    id: 'w32615',
    name: '두 대분수를 각각 가분수로 나타내기',
    pages: [29],
    level: 2,
    gen(R) {
      const d1 = R.int(3, 9);
      let d2 = R.int(3, 9);
      if (d2 === d1) d2 = (d1 % 9) + 2;
      const w1 = R.int(1, 4), r1 = R.int(1, d1 - 1);
      const w2 = R.int(1, 4), r2 = R.int(1, d2 - 1);
      const n1 = w1 * d1 + r1;
      const n2 = w2 * d2 + r2;

      const figure = {
        tool: 'drawFracBoxSceneE99H',
        input: {
          mode: 'textBox',
          lines: [
            `(1) ${w1} F(${r1},${d1}) = [㉠]`,
            `(2) ${w2} F(${r2},${d2}) = [㉡]`
          ]
        }
      };

      const correct = `㉠ $\\frac{${n1}}{${d1}}$, ㉡ $\\frac{${n2}}{${d2}}$`;
      const wrongs = [
        `㉠ $\\frac{${n1 + 1}}{${d1}}$, ㉡ $\\frac{${n2}}{${d2}}$`,
        `㉠ $\\frac{${n1}}{${d1}}$, ㉡ $\\frac{${n2 + 1}}{${d2}}$`,
        `㉠ $\\frac{${w1 * d1 - r1}}{${d1}}$, ㉡ $\\frac{${n2}}{${d2}}$`,
        `㉠ $\\frac{${n1}}{${d1}}$, ㉡ $\\frac{${w2 * d2 - r2}}{${d2}}$`,
        `㉠ $\\frac{${r1 * d1 + w1}}{${d1}}$, ㉡ $\\frac{${r2 * d2 + w2}}{${d2}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `대분수를 가분수로 나타내려고 합니다. ㉠, ㉡에 알맞은 가분수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${r1}}{${d1}} = \\frac{${n1}}{${d1}}$이고, $${w2}\\frac{${r2}}{${d2}} = \\frac{${n2}}{${d2}}$이다.`
      };
    }
  });

  // 묶음 16 (번호 30, 31) - 2단계
  T.push({
    id: 'w32616',
    name: '그림을 보고 대분수의 크기 비교하기 (2단계)',
    pages: [30, 31],
    level: 2,
    gen(R) {
      const mode = R.pick(['circles', 'squares']);
      const color = R.pick(['초록', '파랑', '보라', '분홍', '주황', '노랑']);
      const den = mode === 'circles' ? R.int(3, 6) : R.pick([4, 6]);
      let w1 = R.int(1, 3), r1 = R.int(1, den - 1);
      let w2 = R.int(1, 3), r2 = R.int(1, den - 1);
      while (w1 === w2 && r1 === r2) {
        w2 = R.int(1, 3);
        r2 = R.int(1, den - 1);
      }
      const leftNum = w1 * den + r1;
      const rightNum = w2 * den + r2;

      const figure = {
        tool: 'drawFracVisualE102H',
        input: {
          mode,
          den,
          leftNum,
          rightNum,
          color,
          leftText: `${w1} F(${r1},${den})`,
          rightText: `${w2} F(${r2},${den})`
        }
      };

      const op = leftNum > rightNum ? '>' : '<';
      const wrongOp = leftNum > rightNum ? '<' : '>';
      const f1 = `${w1}\\frac{${r1}}{${den}}`;
      const f2 = `${w2}\\frac{${r2}}{${den}}`;

      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${wrongOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f1} > ${w1 + w2}\\frac{${r1}}{${den}}$`,
        `$${f2} < \\frac{${den - 1}}{${den}}$`,
        `$${f1} = ${w2}\\frac{${den - r2}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 두 분수의 크기를 바르게 비교한 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `색칠한 부분의 넓이를 비교하면 $${f1}$은 $\\frac{1}{${den}}$이 $${leftNum}$개이고, $${f2}$는 $\\frac{1}{${den}}$이 $${rightNum}$개이므로 $${f1} ${op} ${f2}$이다.`
      };
    }
  });

  // 묶음 17, 30 (번호 32, 33, 54, 55) - 4단계 (형식·수 범위·단계 완전히 동일)
  T.push({
    id: 'w32617',
    name: '가분수와 대분수의 크기 비교 과정 완성하기',
    pages: [32, 33, 54, 55],
    level: 4,
    gen(R) {
      const subType = R.int(1, 2);
      if (subType === 1) {
        const den = R.int(4, 12);
        const w1 = R.int(1, 4), r1 = R.int(1, den - 1);
        let w2 = R.int(1, 4), r2 = R.int(1, den - 1);
        while (w1 === w2 && r1 === r2) {
          w2 = R.int(1, 4);
          r2 = R.int(1, den - 1);
        }
        const n1 = w1 * den + r1;
        const n2 = w2 * den + r2;
        const askMethod = R.int(1, 2); // 1: 대분수를 가분수로, 2: 가분수를 대분수로
        const cmpWord = n1 > n2 ? '큽니다' : '작습니다';
        const wrongWord = n1 > n2 ? '작습니다' : '큽니다';

        let lines, correct, wrongs, sol;
        if (askMethod === 1) {
          lines = [
            `대분수를 가분수로 나타내면 ${w2} F(${r2},${den}) = F([㉠],[㉡])이므로`,
            `F(${n1},${den})${H.josa(n1, '이가')} ${w2} F(${r2},${den})보다 더 ( [㉢] ).`
          ];
          correct = `㉠ $${n2}$, ㉡ $${den}$, ㉢ ${cmpWord}`;
          wrongs = [
            `㉠ $${n2}$, ㉡ $${den}$, ㉢ ${wrongWord}`,
            `㉠ $${w2 * den - r2}$, ㉡ $${den}$, ㉢ ${cmpWord}`,
            `㉠ $${w2 * den - r2}$, ㉡ $${den}$, ㉢ ${wrongWord}`,
            `㉠ $${n1}$, ㉡ $${den}$, ㉢ ${cmpWord}`,
            `㉠ $${n2 + 1}$, ㉡ $${den}$, ㉢ ${wrongWord}`
          ];
          sol = `$${w2}\\frac{${r2}}{${den}} = \\frac{${n2}}{${den}}$이므로 $\\frac{${n1}}{${den}}$과 비교하면 $\\frac{${n1}}{${den}}$${H.josa(n1, '이가')} 더 ${cmpWord === '큽니다' ? '크다' : '작다'}.`;
        } else {
          lines = [
            `가분수를 대분수로 나타내면 F(${n1},${den}) = [㉠] F([㉡],[㉢])이므로`,
            `F(${n1},${den})${H.josa(n1, '이가')} ${w2} F(${r2},${den})보다 더 ( [㉣] ).`
          ];
          correct = `㉠ $${w1}$, ㉡ $${r1}$, ㉢ $${den}$, ㉣ ${cmpWord}`;
          wrongs = [
            `㉠ $${w1}$, ㉡ $${r1}$, ㉢ $${den}$, ㉣ ${wrongWord}`,
            `㉠ $${w1 + 1}$, ㉡ $${r1}$, ㉢ $${den}$, ㉣ ${cmpWord}`,
            `㉠ $${w1}$, ㉡ $${den - r1}$, ㉢ $${den}$, ㉣ ${cmpWord}`,
            `㉠ $${w1}$, ㉡ $${den - r1}$, ㉢ $${den}$, ㉣ ${wrongWord}`,
            `㉠ $${r1}$, ㉡ $${w1}$, ㉢ $${den}$, ㉣ ${wrongWord}`
          ];
          sol = `$\\frac{${n1}}{${den}} = ${w1}\\frac{${r1}}{${den}}$이므로 $${w2}\\frac{${r2}}{${den}}$과 비교하면 $\\frac{${n1}}{${den}}$${H.josa(n1, '이가')} 더 ${cmpWord === '큽니다' ? '크다' : '작다'}.`;
        }

        const figure = {
          tool: 'drawFracBoxSceneE99H',
          input: { mode: 'textBox', lines: lines.flatMap((x) => x.replace('나타내면 ', '나타내면\n').replace('이므로', '\n이므로').replace('보다 더', '보다\n더').split('\n')) }
        };
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `$\\frac{${n1}}{${den}}$${H.josa(n1, '과와')} $${w2}\\frac{${r2}}{${den}}$의 크기를 비교하려고 합니다. 빈칸에 알맞은 수와 말을 차례로 짝 지은 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: sol
        };
      } else {
        const modeCase = R.int(1, 3);
        const den = R.int(5, 13);
        let leftStr, rightStr, expStr, isGreater, f1Tex, f2Tex;
        if (modeCase === 1) {
          const w1 = R.int(2, 6);
          let w2 = R.int(2, 6);
          while (w2 === w1) w2 = R.int(2, 6);
          const r1 = R.int(1, den - 1), r2 = R.int(1, den - 1);
          leftStr = `${w1} F(${r1},${den})`;
          rightStr = `${w2} F(${r2},${den})`;
          f1Tex = `${w1}\\frac{${r1}}{${den}}`;
          f2Tex = `${w2}\\frac{${r2}}{${den}}`;
          isGreater = w1 > w2;
          expStr = `자연수 부분의 크기를 비교하면 ${leftStr}${H.josa(r1, '이가')} ${rightStr}보다 더 ( [㉡] ).`;
        } else if (modeCase === 2) {
          const w = R.int(1, 5);
          const r1 = R.int(1, den - 1);
          let r2 = R.int(1, den - 1);
          while (r2 === r1) r2 = R.int(1, den - 1);
          leftStr = `${w} F(${r1},${den})`;
          rightStr = `${w} F(${r2},${den})`;
          f1Tex = `${w}\\frac{${r1}}{${den}}`;
          f2Tex = `${w}\\frac{${r2}}{${den}}`;
          isGreater = r1 > r2;
          expStr = `자연수 부분이 같으므로 분자의 크기를 비교하면 ${leftStr}${H.josa(r1, '이가')} ${rightStr}보다 더 ( [㉡] ).`;
        } else {
          const w1 = R.int(2, 6), r1 = R.int(1, den - 1);
          let w2 = R.int(2, 6), r2 = R.int(1, den - 1);
          while (w1 === w2 && r1 === r2) {
            w2 = R.int(2, 6); r2 = R.int(1, den - 1);
          }
          const n1 = w1 * den + r1;
          const n2 = w2 * den + r2;
          const swap = R.int(0, 1) === 0;
          leftStr = swap ? `F(${n1},${den})` : `${w1} F(${r1},${den})`;
          rightStr = swap ? `${w2} F(${r2},${den})` : `F(${n2},${den})`;
          f1Tex = swap ? `\\frac{${n1}}{${den}}` : `${w1}\\frac{${r1}}{${den}}`;
          f2Tex = swap ? `${w2}\\frac{${r2}}{${den}}` : `\\frac{${n2}}{${den}}`;
          isGreater = n1 > n2;
          expStr = `가분수와 대분수의 크기를 비교하면 ${leftStr}${H.josa(swap ? n1 : r1, '이가')} ${rightStr}보다 더 ( [㉡] ).`;
        }

        const figure = {
          tool: 'drawFracBoxSceneE99H',
          input: {
            mode: 'textBox',
            lines: [
              `${leftStr}  [㉠]  ${rightStr}`,
              ...expStr.replace('비교하면 ', '비교하면\n').replace('보다 더', '보다\n더').split('\n')
            ]
          }
        };

        const op = isGreater ? '>' : '<';
        const word = isGreater ? '큽니다' : '작습니다';
        const correct = `㉠ $${op}$, ㉡ ${word}`;
        const wrongs = [
          `㉠ $<$, ㉡ 큽니다`,
          `㉠ $>$, ㉡ 작습니다`,
          `㉠ $${isGreater ? '<' : '>'}$, ㉡ ${isGreater ? '작습니다' : '큽니다'}`,
          `㉠ $=$, ㉡ 같습니다`,
          `㉠ $=$, ㉡ 큽니다`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `분수의 크기를 비교하여 ㉠에 알맞은 기호와 ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `$${f1Tex}$과 $${f2Tex}$의 크기를 비교하면 $${f1Tex} ${op} ${f2Tex}$이므로 $${f1Tex}$이 더 ${word === '큽니다' ? '크다' : '작다'}.`
        };
      }
    }
  });

  // 묶음 18, 27 (번호 34, 35, 36, 49) - 3단계 (형식·수 범위·단계 완전히 동일)
  T.push({
    id: 'w32618',
    name: '대분수와 가분수의 크기 비교하기 (3단계)',
    pages: [34, 35, 36, 49],
    level: 3,
    gen(R) {
      const den = R.int(3, 11);
      const w1 = R.int(2, 8), r1 = R.int(1, den - 1);
      const n1 = w1 * den + r1;
      let n2 = n1 + R.pick([-3, -2, -1, 1, 2, 3]);
      if (n2 <= den) n2 = n1 + 2;
      if (n2 % den === 0) n2 += 1;
      if (n2 === n1) n2 = n1 + (den > 2 && (n1 + 1) % den ? 1 : 2);

      const swap = R.int(0, 1) === 0;
      const leftBox = swap ? `F(${n2},${den})` : `${w1} F(${r1},${den})`;
      const rightBox = swap ? `${w1} F(${r1},${den})` : `F(${n2},${den})`;
      const leftTex = swap ? `\\frac{${n2}}{${den}}` : `${w1}\\frac{${r1}}{${den}}`;
      const rightTex = swap ? `${w1}\\frac{${r1}}{${den}}` : `\\frac{${n2}}{${den}}`;
      const leftVal = swap ? n2 : n1;
      const rightVal = swap ? n1 : n2;

      const figure = {
        tool: 'drawFracBoxE102H',
        input: { mode: 'boxLines', compare: [leftBox, rightBox] }
      };

      const op = leftVal > rightVal ? '>' : '<';
      const wrongOp = leftVal > rightVal ? '<' : '>';

      const correct = `$${leftTex} ${op} ${rightTex}$`;
      const wrongs = [
        `$${leftTex} ${wrongOp} ${rightTex}$`,
        `$${leftTex} = ${rightTex}$`,
        `$${leftTex} > \\frac{${Math.max(n1, n2) + den}}{${den}}$`,
        `$${rightTex} < \\frac{${ den - 1 }}{${den}}$`,
        `$${leftTex} = \\frac{${leftVal + 1}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `두 분수의 크기를 바르게 비교한 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${r1}}{${den}} = \\frac{${n1}}{${den}}$이므로 $\\frac{${n2}}{${den}}$와 비교하면 $${leftTex} ${op} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 19 (번호 37, 38) - 4단계
  T.push({
    id: 'w32619',
    name: '세 분수의 크기를 비교하여 가장 많은 사람 찾기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const nameSets = [
        ['재훈', '민경', '소윤', '정우', '하은'],
        ['신희', '영희', '윤희', '지민', '현우'],
        ['민수', '서연', '도윤', '지우', '수아'],
        ['태양', '은서', '준호', '채원', '시우']
      ];
      const names = R.sample(R.pick(nameSets), 3);
      const ctx = R.pick([
        { item: '우유', unit: 'L', verb: '마신', q: '우유를 가장 많이 마신 사람은 누구인지 고르세요.' },
        { item: '고구마', unit: 'kg', verb: '캔', q: '고구마를 가장 많이 캔 사람은 누구인지 고르세요.' },
        { item: '주스', unit: 'L', verb: '마신', q: '주스를 가장 많이 마신 사람은 누구인지 고르세요.' },
        { item: '감자', unit: 'kg', verb: '수확한', q: '감자를 가장 많이 수확한 사람은 누구인지 고르세요.' }
      ]);

      const den = R.int(4, 10);
      const baseW = R.int(3, 6);
      const nums = new Set();
      while (nums.size < 3) {
        const w = baseW + R.int(0, 1);
        const rem = R.int(1, den - 1);
        nums.add(w * den + rem);
      }
      const numArr = R.shuffle(Array.from(nums));
      const isMixed = R.shuffle([true, false, false]);

      const dispBox = [];
      const dispTex = [];
      for (let i = 0; i < 3; i++) {
        const n = numArr[i];
        const w = Math.floor(n / den);
        const rem = n % den;
        if (isMixed[i]) {
          dispBox.push(`${names[i]} : ${w} F(${rem},${den}) ${ctx.unit}`);
          dispTex.push(`${w}\\frac{${rem}}{${den}} = \\frac{${n}}{${den}}`);
        } else {
          dispBox.push(`${names[i]} : F(${n},${den}) ${ctx.unit}`);
          dispTex.push(`\\frac{${n}}{${den}}`);
        }
      }

      const figure = {
        tool: 'drawFracBoxSceneE99H',
        input: { mode: 'textBox', lines: dispBox }
      };

      let maxIdx = 0;
      for (let i = 1; i < 3; i++) {
        if (numArr[i] > numArr[maxIdx]) maxIdx = i;
      }

      const correct = names[maxIdx];
      const otherNames = names.filter((_, i) => i !== maxIdx);
      const wrongs = [
        ...otherNames,
        `${names[0]}${H.josa(names[0], '과와')} ${names[1]}`,
        `${names[1]}${H.josa(names[1], '과와')} ${names[2]}`,
        `모두 같다`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음은 ${names[0]}이와 친구들이 ${ctx.verb} ${ctx.item}의 양을 나타낸 것입니다. ${ctx.q}`,
        figure,
        choices,
        answer,
        solution: `세 분수를 모두 가분수로 나타내어 비교하면 각각 $${dispTex[0]}$, $${dispTex[1]}$, $${dispTex[2]}$이므로 가장 많은 사람은 ${correct}이다.`
      };
    }
  });

  // 묶음 20 (번호 39, 40) - 3단계
  T.push({
    id: 'w32620',
    name: '수직선 두 개를 보고 가분수의 크기 비교하기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const den = R.int(3, 8);
      const max = 2;
      const num1 = R.int(den + 1, max * den - 1);
      let num2 = R.int(den + 1, max * den - 1);
      while (num2 === num1) num2 = R.int(den + 1, max * den - 1);

      const figure = {
        tool: 'drawDoubleFracLinew326',
        input: { max, den, num1, num2 }
      };

      const op = num1 > num2 ? '>' : '<';
      const wrongOp = num1 > num2 ? '<' : '>';

      const correct = `$\\frac{${num1}}{${den}} ${op} \\frac{${num2}}{${den}}$`;
      const wrongs = [
        `$\\frac{${num1}}{${den}} ${wrongOp} \\frac{${num2}}{${den}}$`,
        `$\\frac{${num1}}{${den}} = \\frac{${num2}}{${den}}$`,
        `$\\frac{${num1}}{${den}} > \\frac{${max * den}}{${den}}$`,
        `$\\frac{${num2}}{${den}} < \\frac{${den}}{${den}}$`,
        `$\\frac{${num1}}{${den}} = \\frac{${num1 + 1}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `수직선을 보고 $\\frac{${num1}}{${den}}$${H.josa(num1, '과와')} $\\frac{${num2}}{${den}}$의 크기를 바르게 비교한 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `수직선에 색칠된 막대의 길이를 비교하면 $\\frac{1}{${den}}$이 $${num1}$개인 것과 $${num2}$개인 것이므로 $\\frac{${num1}}{${den}} ${op} \\frac{${num2}}{${den}}$이다.`
      };
    }
  });

  // 묶음 21 (번호 41) - 3단계
  T.push({
    id: 'w32621',
    name: '원 그림을 보고 대분수의 크기 비교하기 (3단계)',
    pages: [41],
    level: 3,
    gen(R) {
      const den = R.int(3, 7);
      const color = R.pick(['초록', '파랑', '분홍', '주황', '노랑', '보라']);
      let w1 = R.int(1, 3), r1 = R.int(1, den - 1);
      let w2 = R.int(1, 3), r2 = R.int(1, den - 1);
      while (w1 === w2 && r1 === r2) {
        w2 = R.int(1, 3);
        r2 = R.int(1, den - 1);
      }
      const leftNum = w1 * den + r1;
      const rightNum = w2 * den + r2;

      const figure = {
        tool: 'drawFracVisualE102H',
        input: {
          mode: 'circles',
          den,
          leftNum,
          rightNum,
          color,
          leftText: `${w1} F(${r1},${den})`,
          rightText: `${w2} F(${r2},${den})`
        }
      };

      const op = leftNum > rightNum ? '>' : '<';
      const wrongOp = leftNum > rightNum ? '<' : '>';
      const f1 = `${w1}\\frac{${r1}}{${den}}`;
      const f2 = `${w2}\\frac{${r2}}{${den}}`;

      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${wrongOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f1} > ${w1 + w2}\\frac{${r1}}{${den}}$`,
        `$${f2} < \\frac{${den - 1}}{${den}}$`,
        `$${f1} = ${w2}\\frac{${den - r2}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 두 분수의 크기를 바르게 비교한 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `색칠된 원의 크기를 비교하면 $${f1}$은 $\\frac{1}{${den}}$이 $${leftNum}$개이고, $${f2}$는 $\\frac{1}{${den}}$이 $${rightNum}$개이므로 $${f1} ${op} ${f2}$이다.`
      };
    }
  });

  // 묶음 22 (번호 42) - 3단계
  T.push({
    id: 'w32622',
    name: '막대 그림을 보고 대분수의 크기 비교하기 (3단계)',
    pages: [42],
    level: 3,
    gen(R) {
      const den = R.int(4, 8);
      const color = R.pick(['초록', '파랑', '주황', '분홍', '보라', '노랑']);
      const w = 1;
      const r1 = R.int(1, den - 1);
      let r2 = R.int(1, den - 1);
      while (r2 === r1) r2 = R.int(1, den - 1);

      const leftNum = w * den + r1;
      const rightNum = w * den + r2;

      const figure = {
        tool: 'drawFracVisualE102H',
        input: {
          mode: 'bars',
          den,
          topNum: leftNum,
          botNum: rightNum,
          color,
          topText: `${w} F(${r1},${den})`,
          botText: `${w} F(${r2},${den})`
        }
      };

      const op = leftNum > rightNum ? '>' : '<';
      const wrongOp = leftNum > rightNum ? '<' : '>';
      const f1 = `${w}\\frac{${r1}}{${den}}`;
      const f2 = `${w}\\frac{${r2}}{${den}}`;

      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${wrongOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f1} > ${w + 1}\\frac{${r2}}{${den}}$`,
        `$${f2} < ${w}\\frac{0}{${den}}$`.replace('\\frac{0}', '\\frac{1}'),
        `$${f1} = ${w + 1}\\frac{${r1}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 두 분수의 크기를 바르게 비교한 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `자연수 부분이 모두 $${w}$으로 같으므로 진분수 부분의 크기를 비교하면 $\\frac{${r1}}{${den}} ${op} \\frac{${r2}}{${den}}$이다. 따라서 $${f1} ${op} ${f2}$이다.`
      };
    }
  });

  // 묶음 23 (번호 43) - 4단계
  T.push({
    id: 'w32623',
    name: '막대 그림을 보고 가분수와 대분수의 크기 비교하기 (4단계)',
    pages: [43],
    level: 4,
    gen(R) {
      const den = R.int(4, 8);
      const color = R.pick(['주황', '초록', '파랑', '분홍', '보라', '노랑']);
      const w1 = 1, r1 = R.int(1, den - 1);
      let w2 = 1, r2 = R.int(1, den - 1);
      while (w1 === w2 && r1 === r2) {
                r2 = R.int(1, den - 1);
      }
      const leftNum = w1 * den + r1;
      const rightNum = w2 * den + r2;

      const figure = {
        tool: 'drawFracVisualE102H',
        input: {
          mode: 'bars',
          den,
          topNum: leftNum,
          botNum: rightNum,
          color,
          topText: `F(${leftNum},${den})`,
          botText: `${w2} F(${r2},${den})`
        }
      };

      const op = leftNum > rightNum ? '>' : '<';
      const wrongOp = leftNum > rightNum ? '<' : '>';
      const f1 = `\\frac{${leftNum}}{${den}}`;
      const f2 = `${w2}\\frac{${r2}}{${den}}`;

      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${wrongOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f1} > ${w1 + w2 + 1}\\frac{${r2}}{${den}}$`,
        `$${f2} < \\frac{${den - 1}}{${den}}$`,
        `$${f1} = \\frac{${rightNum}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 두 분수의 크기를 바르게 비교한 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `색칠한 칸 수를 세어 보면 $${f1}$은 $${leftNum}$칸이고, $${f2}$는 $${rightNum}$칸이므로 $${f1} ${op} ${f2}$이다.`
      };
    }
  });

  // 묶음 24 (번호 44) - 4단계
  T.push({
    id: 'w32624',
    name: '사각형 그림을 보고 가분수와 대분수의 크기 비교하기 (4단계)',
    pages: [44],
    level: 4,
    gen(R) {
      const den = R.pick([4, 6, 8]);
      const color = R.pick(['파랑', '초록', '주황', '분홍', '보라', '노랑']);
      const w1 = R.int(1, 2), r1 = R.int(1, den - 1);
      let w2 = R.int(1, 2), r2 = R.int(1, den - 1);
      while (w1 === w2 && r1 === r2) {
        w2 = R.int(1, 2);
        r2 = R.int(1, den - 1);
      }
      const leftNum = w1 * den + r1;
      const rightNum = w2 * den + r2;

      const figure = {
        tool: 'drawFracVisualE102H',
        input: {
          mode: 'squares',
          den,
          leftNum,
          rightNum,
          color,
          leftText: `F(${leftNum},${den})`,
          rightText: `${w2} F(${r2},${den})`
        }
      };

      const op = leftNum > rightNum ? '>' : '<';
      const wrongOp = leftNum > rightNum ? '<' : '>';
      const f1 = `\\frac{${leftNum}}{${den}}`;
      const f2 = `${w2}\\frac{${r2}}{${den}}`;

      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${wrongOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f1} > ${w1 + w2 + 1}\\frac{${r2}}{${den}}$`,
        `$${f2} < \\frac{${den - 1}}{${den}}$`,
        `$${f1} = \\frac{${rightNum}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 두 분수의 크기를 바르게 비교한 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `색칠된 칸 수를 비교하면 $${f1}$은 $\\frac{1}{${den}}$이 $${leftNum}$개이고, $${f2}$는 $\\frac{1}{${den}}$이 $${rightNum}$개이므로 $${f1} ${op} ${f2}$이다.`
      };
    }
  });

  // 묶음 25, 26 (번호 45, 46, 47, 48) - 2단계 (형식·수 범위·단계 완전히 동일)
  T.push({
    id: 'w32625',
    name: '분모가 같은 가분수끼리 또는 대분수끼리 크기 비교하기 (2단계)',
    pages: [45, 46, 47, 48],
    level: 2,
    gen(R) {
      const den = R.int(5, 15);
      const isMixed = R.int(0, 1) === 0;
      let leftBox, rightBox, leftTex, rightTex, leftVal, rightVal;

      if (!isMixed) {
        const n1 = R.int(den + 1, den * 3 - 1);
        let n2 = R.int(den + 1, den * 3 - 1);
        while (n2 === n1) n2 = R.int(den + 1, den * 3 - 1);
        leftBox = `F(${n1},${den})`;
        rightBox = `F(${n2},${den})`;
        leftTex = `\\frac{${n1}}{${den}}`;
        rightTex = `\\frac{${n2}}{${den}}`;
        leftVal = n1;
        rightVal = n2;
      } else {
        const w1 = R.int(1, 4);
        const w2 = R.pick([w1, w1, R.int(1, 4)]);
        const r1 = R.int(1, den - 1);
        let r2 = R.int(1, den - 1);
        while (w1 === w2 && r1 === r2) r2 = R.int(1, den - 1);
        leftBox = `${w1} F(${r1},${den})`;
        rightBox = `${w2} F(${r2},${den})`;
        leftTex = `${w1}\\frac{${r1}}{${den}}`;
        rightTex = `${w2}\\frac{${r2}}{${den}}`;
        leftVal = w1 * den + r1;
        rightVal = w2 * den + r2;
      }

      const figure = {
        tool: 'drawFracBoxE102H',
        input: { mode: 'boxLines', compare: [leftBox, rightBox] }
      };

      const op = leftVal > rightVal ? '>' : '<';
      const wrongOp = leftVal > rightVal ? '<' : '>';

      const correct = `$${leftTex} ${op} ${rightTex}$`;
      const wrongs = [
        `$${leftTex} ${wrongOp} ${rightTex}$`,
        `$${leftTex} = ${rightTex}$`,
        `$${leftTex} > \\frac{${Math.max(leftVal, rightVal) + den}}{${den}}$`,
        `$${rightTex} < \\frac{1}{${den}}$`,
        `$${leftTex} = \\frac{${leftVal + 1}}{${den}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `두 분수의 크기를 바르게 비교한 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `분모가 $${den}$로 같으므로 단위분수 $\\frac{1}{${den}}$의 개수를 비교하면 $${leftVal}$개와 $${rightVal}$개이다. 따라서 $${leftTex} ${op} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 28 (번호 50, 51) - 4단계
  T.push({
    id: 'w32626',
    name: '다섯 개의 분수 중 가장 큰 분수와 가장 작은 분수 찾기',
    pages: [50, 51],
    level: 4,
    gen(R) {
      const den = R.int(3, 9);
      const used = new Set();
      while (used.size < 5) {
        const w = R.int(2, 5);
        const rem = R.int(1, den - 1);
        used.add(w * den + rem);
      }
      const nums = R.shuffle(Array.from(used));
      const isMixed = R.shuffle([true, true, false, false, false]);

      const items = nums.map((n, idx) => {
        const w = Math.floor(n / den);
        const rem = n % den;
        if (isMixed[idx]) {
          return { n, box: `${w} F(${rem},${den})`, tex: `${w}\\frac{${rem}}{${den}}` };
        } else {
          return { n, box: `F(${n},${den})`, tex: `\\frac{${n}}{${den}}` };
        }
      });

      const figure = {
        tool: 'drawFracBoxSceneE99H',
        input: { mode: 'textBox', lines: [items.slice(0, 3).map(it => it.box).join('    '), items.slice(3).map(it => it.box).join('    ')] }
      };

      const sorted = items.slice().sort((a, b) => b.n - a.n);
      const maxItem = sorted[0];
      const minItem = sorted[4];

      const correct = `$${maxItem.tex}$, $${minItem.tex}$`;
      const wrongs = [
        `$${minItem.tex}$, $${maxItem.tex}$`,
        `$${maxItem.tex}$, $${sorted[3].tex}$`,
        `$${sorted[1].tex}$, $${minItem.tex}$`,
        `$${sorted[1].tex}$, $${sorted[3].tex}$`,
        `$${maxItem.tex}$, $${sorted[2].tex}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `주어진 분수 중에서 가장 큰 분수와 가장 작은 분수를 차례로 바르게 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `주어진 분수를 모두 가분수로 나타내면 분자가 각각 $${items.map(it => it.n).join(', ')}$이다. 따라서 가장 큰 분수는 $${maxItem.tex}$이고 가장 작은 분수는 $${minItem.tex}$이다.`
      };
    }
  });

  // 묶음 29 (번호 52, 53) - 4단계
  T.push({
    id: 'w32627',
    name: '실생활에서 대분수와 가분수의 크기 비교하기',
    pages: [52, 53],
    level: 4,
    gen(R) {
      const type = R.int(1, 2);
      const den = R.int(4, 11);
      const w1 = R.int(2, 7), r1 = R.int(1, den - 1);
      const n1 = w1 * den + r1;
      let n2 = n1 + R.pick([-3, -2, -1, 1, 2, 3]);
      if (n2 <= den) n2 = n1 + 2;
      if (n2 % den === 0) n2 += 1;
      if (n2 === n1) n2 = n1 + (den > 2 && (n1 + 1) % den ? 1 : 2);

      if (type === 1) {
        const colors = R.sample(['빨간색', '파란색', '노란색', '초록색', '보라색'], 5);
        const c1 = colors[0], c2 = colors[1];
        const correct = n1 > n2 ? c1 : c2;
        const wrongs = [
          n1 > n2 ? c2 : c1,
          colors[2],
          colors[3],
          `두 테이프의 길이가 같다`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `${c1} 테이프의 길이는 $${w1}\\frac{${r1}}{${den}}\\text{ m}$이고, ${c2} 테이프의 길이는 $\\frac{${n2}}{${den}}\\text{ m}$입니다. ${c1}과 ${c2} 중에서 어느 색 테이프의 길이가 더 긴지 고르세요.`,
          choices,
          answer,
          solution: `$${w1}\\frac{${r1}}{${den}} = \\frac{${n1}}{${den}}$이므로 $\\frac{${n2}}{${den}}$와 비교하면 ${correct} 테이프의 길이가 더 길다.`
        };
      } else {
        const kid = R.pick(['명숙', '지훈', '서연', '민준', '하윤']);
        const subjs = R.sample(['영어', '수학', '국어', '과학', '사회'], 4);
        const s1 = subjs[0], s2 = subjs[1];
        const correct = n1 > n2 ? s1 : s2;
        const wrongs = [
          n1 > n2 ? s2 : s1,
          subjs[2],
          subjs[3],
          `두 과목의 공부한 시간이 같다`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `${kid}이는 ${s1}${H.josa(s1, '을를')} $${w1}\\frac{${r1}}{${den}}$시간, ${s2}${H.josa(s2, '을를')} $\\frac{${n2}}{${den}}$시간 동안 공부했습니다. ${s1}${H.josa(s1, '과와')} ${s2} 중에서 더 오래 공부한 과목은 무엇인지 고르세요.`,
          choices,
          answer,
          solution: `$${w1}\\frac{${r1}}{${den}} = \\frac{${n1}}{${den}}$이므로 $\\frac{${n2}}{${den}}$와 비교하면 더 오래 공부한 과목은 ${correct}이다.`
        };
      }
    }
  });

  return {
    unit: 'w326',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w326',e)}}
