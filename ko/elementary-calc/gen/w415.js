// ---- w415
if(!CALLS['w415']){CALLS['w415']=1;try{
/**
 * drawLBlockChoicesw415(input) : ㄱ자 모양 블록 배열(첫째~넷째)과 (가, 나, 다) 보기를 그린다.
 * 필드:
 *   - steps: [{ label: string, h: number, v: number }, ...] (h: 가로 전체 칸 수, v: 세로 전체 칸 수)
 *   - choices: [{ label: string, h: number, v: number }, ...]
 * 예시: { steps: [{label:'첫째',h:1,v:1},{label:'둘째',h:2,v:2},{label:'셋째',h:3,v:3},{label:'넷째',h:4,v:4}], choices: [{label:'가',h:4,v:5},{label:'나',h:5,v:5},{label:'다',h:6,v:5}] }
 */
function drawLBlockChoicesw415(input) {
  const steps = input.steps || [];
  const choices = input.choices || [];
  const s = 14;
  const W = 336;
  const maxStepV = Math.max(4, ...steps.map(x => x.v || 1));
  const maxChoiceV = Math.max(5, ...choices.map(x => x.v || 1));
  const topY = 32;
  const boxTop = topY + maxStepV * s + 18;
  const boxH = maxChoiceV * s + 42;
  const H = boxTop + boxH + 10;

  function drawBlock(x, y) {
    let g = '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>';
    g += '<circle cx="' + (x + s / 2) + '" cy="' + (y + s / 2) + '" r="' + (s * 0.25) + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="0.9"/>';
    return g;
  }

  function drawL(x0, y0, h, v) {
    let g = '';
    for (let c = 0; c < h; c++) g += drawBlock(x0 + c * s, y0);
    for (let r = 1; r < v; r++) g += drawBlock(x0, y0 + r * s);
    return g;
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  const stepXs = [18, 82, 160, 246];
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i];
    const x0 = stepXs[i] || (18 + i * 78);
    const w = (st.h || 1) * s;
    svg += '<text x="' + (x0 + Math.max(w / 2, 14)) + '" y="22" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">' + st.label + '</text>';
    svg += drawL(x0, topY, st.h || 1, st.v || 1);
  }

  svg += '<rect x="10" y="' + boxTop + '" width="' + (W - 20) + '" height="' + boxH + '" rx="6" fill="none" stroke="#176E5C" stroke-width="1.5"/>';
  const choiceXs = [24, 122, 224];
  for (let i = 0; i < choices.length; i++) {
    const ch = choices[i];
    const x0 = choiceXs[i] || (24 + i * 100);
    svg += '<text x="' + (x0 + 8) + '" y="' + (boxTop + 22) + '" font-size="15" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">' + ch.label + '</text>';
    svg += drawL(x0, boxTop + 30, ch.h || 1, ch.v || 1);
  }

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawLBlockChoicesw415: drawLBlockChoicesw415
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1): 블록 배열에서 늘어나는 개수 구하기 (단답)
  T.push({
    id: 'w41501',
    name: '모양의 배열에서 늘어나는 개수 찾기',
    pages: [1],
    level: 4,
    gen(R) {
      const shapes = [
        { type: 'T', start: 1, step: 3, desc: '위쪽, 왼쪽, 오른쪽으로 $1$개씩' },
        { type: 'cross', start: 1, step: 4, desc: '위, 아래, 왼쪽, 오른쪽으로 $1$개씩' },
        { type: 'L', start: 2, step: 2, desc: '위쪽과 오른쪽으로 $1$개씩' },
        { type: 'C', start: 2, step: 3, desc: '왼쪽 세로줄과 위, 아래 가로줄에 합쳐 $3$개씩' }
      ];
      const sh = R.pick(shapes);
      const color = R.pick(['초록', '파랑', '노랑', '분홍', '보라']);
      const labels = R.pick([
        ['첫째', '둘째', '셋째', '넷째'],
        ['첫 번째', '두 번째', '세 번째', '네 번째']
      ]);
      const items = labels.map((lb, idx) => ({ label: lb, type: sh.type, n: idx + 1 }));
      const noun = R.pick(['모양', '사각형', '블록']);
      const figure = {
        tool: 'drawShapePatternE127H',
        input: {
          mode: 'blocks',
          color: color,
          items: items,
          botBox: ['[규칙] ' + noun + '의 수가 ' + sh.start + '개부터 시작하여 □개씩 늘어납니다.']
        }
      };
      const question = noun + '의 배열을 보고 규칙을 찾아 □ 안에 알맞은 수를 쓰세요.';
      const answer = sh.step;
      const solution = noun + '의 수가 ' + H.m(sh.start) + '개부터 시작하여 ' + sh.desc + ' 모두 ' + H.m(sh.step) + '개씩 늘어난다.';
      return { question, figure, answer, solution };
    }
  });

  // 묶음 1 (문항 2): 도형의 배열에서 시작 개수와 늘어나는 개수 찾기 (객관식)
  T.push({
    id: 'w41502',
    name: '도형의 배열에서 시작 수와 늘어나는 규칙 찾기',
    pages: [2],
    level: 4,
    gen(R) {
      const shapes = [
        { type: 'L', start: 2, dirText: '위쪽과 오른쪽으로 각각', each: 1, step: 2 },
        { type: 'T', start: 1, dirText: '위쪽, 왼쪽, 오른쪽으로 각각', each: 1, step: 3 },
        { type: 'cross', start: 1, dirText: '네 방향으로 각각', each: 1, step: 4 }
      ];
      const sh = R.pick(shapes);
      const startN = R.pick([1, 2]);
      const firstCount = sh.start + (startN - 1) * sh.step;
      const color = R.pick(['초록', '파랑', '노랑', '분홍', '보라']);
      const noun = R.pick(['모양', '도형', '사각형']);
      const items = ['첫째', '둘째', '셋째', '넷째'].map((lb, idx) => ({
        label: lb,
        type: sh.type,
        n: startN + idx
      }));
      const figure = {
        tool: 'drawShapePatternE127H',
        input: {
          mode: 'blocks',
          color: color,
          items: items,
          botBox: ['[규칙] ' + noun + '의 개수가 ㉠개에서 시작하여 ' + sh.dirText + ' ㉡개씩 늘어납니다.']
        }
      };
      const correct = '$' + firstCount + '$, $' + sh.each + '$';
      const wrongs = [
        '$' + firstCount + '$, $' + sh.step + '$',
        '$' + (firstCount + 1) + '$, $' + sh.each + '$',
        '$' + (firstCount + 1) + '$, $' + sh.step + '$',
        '$' + sh.step + '$, $' + firstCount + '$',
        '$' + (firstCount + 2) + '$, $' + (sh.each + 1) + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = noun + '의 배열을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '첫째 ' + noun + '은 ' + H.m(firstCount) + '개이고, ' + sh.dirText + ' ' + H.m(sh.each) + '개씩 늘어나므로 ㉠은 ' + H.m(firstCount) + ', ㉡은 ' + H.m(sh.each, '이다') + '.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 2 (문항 3): 도형의 배열을 보고 다섯째에 올 도형 고르기
  T.push({
    id: 'w41503',
    name: '도형의 배열에서 다음에 올 도형 찾기',
    pages: [3],
    level: 4,
    gen(R) {
      const baseH = 1;
      const baseV = R.pick([1, 2]);
      const askIdx = 4; // 4: 다섯 번째(5째), 5: 여섯 번째(6째)
      const askName = askIdx === 4 ? R.pick(['다섯 번째', '다섯째']) : R.pick(['여섯 번째', '여섯째']);
      const steps = ['첫째', '둘째', '셋째', '넷째'].map((lb, i) => ({
        label: lb,
        h: baseH + i,
        v: baseV + i
      }));
      const ansH = baseH + askIdx;
      const ansV = baseV + askIdx;

      const candTemplates = [
        { h: ansH - 1, v: ansV, isAns: false },
        { h: ansH, v: ansV, isAns: true },
        { h: ansH + 1, v: ansV, isAns: false }
      ];
      const perm = R.shuffle([0, 1, 2]);
      const labels = ['가', '나', '다'];
      let correctLabel = '나';
      const figChoices = perm.map((pIdx, i) => {
        const c = candTemplates[pIdx];
        if (c.isAns) correctLabel = labels[i];
        return { label: labels[i], h: c.h, v: c.v };
      });

      const figure = {
        tool: 'drawLBlockChoicesw415',
        input: { steps: steps, choices: figChoices }
      };
      const allChoices = ['가', '나', '다', '가, 나', '나, 다'];
      const answer = allChoices.indexOf(correctLabel) + 1;
      const question = '도형의 배열을 보고 ' + askName + '에 올 도형을 찾아 기호를 고르세요.';
      const solution = '첫째는 가로 ' + H.m(baseH) + '개, 세로 ' + H.m(baseV) + '개에서 시작하여 오른쪽과 아래쪽으로 $1$개씩 늘어나므로 ' + askName + '에는 가로 ' + H.m(ansH) + '개, 세로 ' + H.m(ansV) + '개인 ' + correctLabel + '가 온다.';
      return { question, figure, choices: allChoices, answer, solution };
    }
  });

  // 묶음 3 (문항 4): 다각형 구슬 배열과 곱셈식 표
  T.push({
    id: 'w41504',
    name: '다각형 구슬 배열의 규칙을 곱셈식으로 나타내기',
    pages: [4],
    level: 3,
    gen(R) {
      const poly = R.pick([
        { type: 'pentagon', sides: 5, name: '오각형' },
        { type: 'triFrame', sides: 3, name: '삼각형' },
        { type: 'sqFrame', sides: 4, name: '사각형' }
      ]);
      const kind = R.pick(['구슬', '바둑돌']);
      const color = R.pick(['파랑', '분홍', '초록', '노랑', '보라']);
      const s = poly.sides;
      const variant = R.pick([1, 2]);
      let row2, correct, wrongs, solText;
      if (variant === 1) {
        row2 = [kind + '의 수', s + ' × 1', '㉠ × ㉡', s + ' × ㉢'];
        correct = '$' + s + '$, $2$, $3$';
        wrongs = [
          '$' + s + '$, $3$, $4$',
          '$2$, $' + s + '$, $3$',
          '$' + (s + 1) + '$, $2$, $3$',
          '$' + s + '$, $2$, $4$',
          '$' + (s - 1) + '$, $2$, $3$'
        ];
        solText = kind + '이 첫째는 ' + H.m(s) + '개이고, ' + H.m(s) + '개씩 늘어나므로 둘째는 $' + s + '\\times 2$, 셋째는 $' + s + '\\times 3$이다.';
      } else {
        row2 = [kind + '의 수', s + ' × ㉠', s + ' × 2', '㉡ × ㉢'];
        correct = '$1$, $' + s + '$, $3$';
        wrongs = [
          '$1$, $' + s + '$, $4$',
          '$2$, $' + s + '$, $3$',
          '$1$, $3$, $' + s + '$',
          '$1$, $' + (s + 1) + '$, $3$',
          '$2$, $' + (s + 1) + '$, $4$'
        ];
        solText = kind + '의 수는 $' + s + '\\times 1$, $' + s + '\\times 2$, $' + s + '\\times 3$으로 늘어나므로 ㉠은 $1$, ㉡은 ' + H.m(s) + ', ㉢은 $3$이다.';
      }
      const figure = {
        tool: 'drawDotPatternE127H',
        input: {
          mode: 'groups',
          kind: kind,
          color: color,
          items: [
            { label: '첫째', type: poly.type, n: 1 },
            { label: '둘째', type: poly.type, n: 2 },
            { label: '셋째', type: poly.type, n: 3 }
          ],
          table: [['순서', '첫째', '둘째', '셋째'], row2]
        }
      };
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = kind + '의 배열을 보고 규칙을 찾아 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      return { question, figure, choices, answer, solution: solText };
    }
  });

  // 묶음 4 (문항 5): Y자(삼갈래) 구슬 배열과 곱셈식 표
  T.push({
    id: 'w41505',
    name: '구슬을 놓은 규칙을 곱셈식으로 나타내기',
    pages: [5],
    level: 4,
    gen(R) {
      const color = R.pick(['분홍', '파랑', '초록', '노랑', '보라']);
      const N = R.int(5, 15);
      const k = N - 1;
      const total = 1 + 3 * k;
      const figure = {
        tool: 'drawPatternE128H',
        input: {
          mode: 'yMarbles',
          color: color,
          steps: [1, 2, 3, 4],
          labels: ['첫째', '둘째', '셋째', '넷째'],
          blankLabel: N + '번째',
          eqs: ['첫째: 1', '둘째: 1 + 3 × 1', '셋째: 1 + 3 × 2', '넷째: 1 + 3 × 3']
        }
      };
      const correct = '$' + k + '$, $' + total + '$';
      const wrongs = [
        '$' + N + '$, $' + (1 + 3 * N) + '$',
        '$' + k + '$, $' + (3 * k) + '$',
        '$' + N + '$, $' + total + '$',
        '$' + k + '$, $' + (total + 3) + '$',
        '$' + (k - 1) + '$, $' + (total - 3) + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '구슬을 놓은 규칙을 찾아 ' + N + '번째 구슬의 수를 $1 + 3 \\times$ ㉠ $=$ ㉡으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const sol = '구슬은 가운데 $1$개에서 세 방향으로 $1$개씩 모두 $3$개씩 늘어난다. 따라서 ' + N + '번째는 $1 + 3 \\times ' + k + ' = ' + total + '$이다.';
      return { question, figure, choices, answer, solution: sol };
    }
  });

  // 묶음 5 (문항 6): 정사각형 격자 배열에서 n째 사각형의 개수 구하기
  T.push({
    id: 'w41506',
    name: '정사각형 모양 배열에서 사각형의 개수 구하기',
    pages: [6],
    level: 3,
    gen(R) {
      const startSide = 1;
      const addCol = 0; // 0: n x n, 1: n x (n+1)
      const askStep = R.int(5, 12);
      const stepNames = { 5: '다섯째', 6: '여섯째', 7: '일곱째', 8: '여덟째', 9: '아홉째', 10: '열째', 11: '열한째', 12: '열두째' };
      const askName = stepNames[askStep];
      const color = R.pick(['노랑', '초록', '파랑', '분홍', '보라']);
      const steps = ['첫째', '둘째', '셋째', '넷째'].map((lb, idx) => {
        const r = startSide + idx;
        const c = startSide + idx + addCol;
        return { label: lb, rows: r, cols: c };
      });
      const ansR = startSide + (askStep - 1);
      const ansC = ansR + addCol;
      const answer = ansR * ansC;

      const figure = {
        tool: 'drawPatternE128H',
        input: {
          mode: 'squareGrid',
          color: color,
          steps: steps
        }
      };
      const question = '도형의 배열을 보고 ' + askName + '에 알맞은 작은 사각형의 개수는 몇 개인지 구하세요.';
      const solution = '첫째는 $' + steps[0].rows + '\\times ' + steps[0].cols + '=' + (steps[0].rows * steps[0].cols) + '$(개), 둘째는 $' + steps[1].rows + '\\times ' + steps[1].cols + '=' + (steps[1].rows * steps[1].cols) + '$(개)이므로 ' + askName + '는 $' + ansR + '\\times ' + ansC + '=' + answer + '$(개)이다.';
      return { question, figure, answer, solution };
    }
  });

  // 묶음 6 (문항 7, 8): 삼각수 배열(바둑돌 삼각형 / 계단 블록)에서 n번째 개수 구하기
  T.push({
    id: 'w41507',
    name: '삼각형·계단 모양 배열에서 도형의 개수 구하기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const style = R.pick(['stone', 'stair']);
      const startN = R.pick([1, 2]);
      const askStep = R.int(5, 8);
      const stepNames1 = { 5: '다섯 번째', 6: '여섯 번째', 7: '일곱 번째', 8: '여덟 번째' };
      const stepNames2 = { 5: '다섯째', 6: '여섯째', 7: '일곱째', 8: '여덟째' };
      const targetN = startN + (askStep - 1);
      const answer = (targetN * (targetN + 1)) / 2;

      let figure, question, sumStr = [];
      for (let k = 1; k <= targetN; k++) sumStr.push(k);
      const sumExpr = sumStr.join('+');

      if (style === 'stone') {
        const askName = stepNames1[askStep];
        const noun = R.pick(['바둑돌', '구슬', '원']);
        const color = R.pick(['검정', '파랑', '분홍', '초록']);
        figure = {
          tool: 'drawDotPatternE127H',
          input: {
            mode: 'groups',
            kind: '바둑돌',
            color: color,
            items: [
              { label: '첫 번째', type: 'triNum', n: startN },
              { label: '두 번째', type: 'triNum', n: startN + 1 },
              { label: '세 번째', type: 'triNum', n: startN + 2 },
              { label: '네 번째', type: 'triNum', n: startN + 3 }
            ]
          }
        };
        question = noun + '의 배열을 보고 ' + askName + '에 올 모양에서 ' + noun + '의 개수를 구하세요.';
      } else {
        const askName = stepNames2[askStep];
        const color = R.pick(['초록', '파랑', '노랑', '분홍', '보라']);
        const noun = R.pick(['도형', '사각형', '모양']);
        figure = {
          tool: 'drawShapePatternE127H',
          input: {
            mode: 'blocks',
            color: color,
            items: [
              { label: '첫째', type: 'step', n: startN },
              { label: '둘째', type: 'step', n: startN + 1 },
              { label: '셋째', type: 'step', n: startN + 2 },
              { label: '넷째', type: 'step', n: startN + 3 }
            ]
          }
        };
        question = '모양의 배열을 보고 ' + askName + '에 올 모양에서 ' + noun + '은 몇 개인지 구하세요.';
      }
      const solution = '차례대로 $1$부터 ' + H.m(targetN) + '까지 더한 개수이므로 $' + sumExpr + '=' + answer + '$(개)이다.';
      return { question, figure, answer, solution };
    }
  });

  // 묶음 7 (문항 9, 10): 규칙적인 뺄셈식의 배열에서 다음에 올 뺄셈식 찾기
  T.push({
    id: 'w41508',
    name: '규칙적인 뺄셈식의 배열에서 다음에 올 식 찾기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const dir = R.pick([-100, 100]);
      const diff = R.int(11, 25) * 10 + R.int(0, 9);
      let a1, b1;
      if (dir === -100) {
        const lowB = R.int(11, 35) * 10 + R.int(0, 9);
        b1 = lowB + 400;
        a1 = b1 + diff;
      } else {
        b1 = R.int(11, 35) * 10 + R.int(0, 9);
        a1 = b1 + diff;
      }
      const nRows = R.pick([4, 5]);
      const lines = [];
      for (let i = 0; i < nRows; i++) {
        const a = a1 + i * dir;
        const b = b1 + i * dir;
        lines.push(a + ' - ' + b + ' = ' + diff);
      }
      const ansA = a1 + nRows * dir;
      const ansB = b1 + nRows * dir;
      const ansC = diff;
      lines.push('[㉠] - [㉡] = [㉢]');

      const figure = {
        tool: 'drawCalcLayoutE129H',
        input: {
          mode: 'eqRows',
          boxed: true,
          lines: lines
        }
      };
      const correct = '$' + ansA + '$, $' + ansB + '$, $' + ansC + '$';
      const wrongs = [
        '$' + (ansA - dir) + '$, $' + (ansB - dir) + '$, $' + ansC + '$',
        '$' + (ansA + dir) + '$, $' + (ansB + dir) + '$, $' + ansC + '$',
        '$' + ansA + '$, $' + ansB + '$, $' + (ansC + 100) + '$',
        '$' + (ansA + 10) + '$, $' + (ansB + 10) + '$, $' + ansC + '$',
        '$' + ansB + '$, $' + ansA + '$, $' + ansC + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const stepStr = dir > 0 ? '$100$씩 커지면' : '$100$씩 작아지면';
      const question = '규칙적인 뺄셈식의 배열을 보고, 규칙에 따라 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '빼어지는 수와 빼는 수가 각각 ' + stepStr + ' 계산 결과는 ' + H.m(ansC, '으로') + ' 일정하므로 $' + ansA + '-' + ansB + '=' + ansC + '$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 8 (문항 11, 12): 대칭 덧셈식 표 (1+2+...+n+...+2+1 = n^2)
  T.push({
    id: 'w41509',
    name: '규칙적인 덧셈식 표에서 빈칸에 알맞은 식 찾기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const startPeak = R.pick([2, 3, 4]);
      const ordNames = ['첫 번째', '두 번째', '세 번째', '네 번째', '다섯 번째', '여섯 번째'];
      const numRows = R.pick([5, 6]);

      function makeSumStr(peak) {
        const up = [];
        for (let k = 1; k <= peak; k++) up.push(k);
        const down = [];
        for (let k = peak - 1; k >= 1; k--) down.push(k);
        return up.concat(down).join('+') + '=' + (peak * peak);
      }

      const rows = [];
      for (let i = 0; i < numRows - 1; i++) {
        const p = startPeak + i;
        rows.push([ordNames[i], makeSumStr(p)]);
      }
      const lastPeak = startPeak + (numRows - 1);
      const ansSum = lastPeak * lastPeak;
      const upPart = [];
      for (let k = 1; k < lastPeak; k++) upPart.push(k);
      const downTail = [];
      for (let k = lastPeak - 2; k >= 1; k--) downTail.push(k);
      const lastEq = upPart.join('+') + '+[㉠]+[㉡]+' + downTail.join('+') + '=[㉢]';
      rows.push([ordNames[numRows - 1], lastEq]);

      const figure = {
        tool: 'drawTableE128H',
        input: {
          mode: 'grid',
          headers: ['순서', '덧셈식'],
          rowHeaderCol: true,
          rows: rows
        }
      };

      const a1 = lastPeak;
      const a2 = lastPeak - 1;
      const a3 = ansSum;
      const correct = '$' + a1 + '$, $' + a2 + '$, $' + a3 + '$';
      const wrongs = [
        '$' + a1 + '$, $' + a2 + '$, $' + ((lastPeak - 1) * (lastPeak - 1)) + '$',
        '$' + (a1 + 1) + '$, $' + a1 + '$, $' + ((lastPeak + 1) * (lastPeak + 1)) + '$',
        '$' + a2 + '$, $' + a1 + '$, $' + a3 + '$',
        '$' + a1 + '$, $' + a1 + '$, $' + (a3 - lastPeak) + '$',
        '$' + (a1 + 1) + '$, $' + a2 + '$, $' + (a3 + lastPeak) + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '덧셈식을 보고 빈칸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '$1$부터 ' + H.m(a1) + '까지 차례대로 더하고 다시 $1$까지 차례대로 더한 값은 $' + a1 + '\\times ' + a1 + '=' + a3 + '$이므로 ㉠은 ' + H.m(a1) + ', ㉡은 ' + H.m(a2) + ', ㉢은 ' + H.m(a3, '이다') + '.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 9 (문항 13): <보기>의 대칭 자리 덧셈식 규칙으로 값 구하기
  T.push({
    id: 'w41510',
    name: '덧셈식의 배열에서 규칙을 찾아 계산 결과 구하기',
    pages: [13],
    level: 4,
    gen(R) {
      const startD = R.pick([1, 2, 3]);
      const len = R.int(5, 7);
      // max digit = startD + len - 1 <= 8 so sum of first+last = 2*startD + len - 1 <= 9
      const validStart = (2 * startD + len - 1 <= 9) ? startD : 1;

      function makePair(s, k) {
        let inc = '', dec = '';
        for (let i = 0; i < k; i++) {
          inc += String(s + i);
          dec += String(s + k - 1 - i);
        }
        const digitSum = 2 * s + k - 1;
        const res = String(digitSum).repeat(k);
        return { inc, dec, res: Number(res), digitSum };
      }

      const ex1 = makePair(validStart, 2);
      const ex2 = makePair(validStart, 3);
      const ex3 = makePair(validStart, 4);
      const target = makePair(validStart, len);

      const figure = {
        tool: 'drawCalcLayoutE129H',
        input: {
          mode: 'eqRows',
          title: '<보기>',
          boxed: true,
          lines: [
            ex1.inc + ' + ' + ex1.dec + ' = ' + ex1.res,
            ex2.inc + ' + ' + ex2.dec + ' = ' + ex2.res,
            ex3.inc + ' + ' + ex3.dec + ' = ' + ex3.res
          ]
        }
      };
      const answer = target.res;
      const question = '<보기>의 덧셈식에서 규칙을 찾아 $' + target.inc + '+' + target.dec + '$의 값을 구하세요.';
      const solution = '각 자리 수의 합이 모두 ' + H.m(target.digitSum) + '인 ' + H.m(len) + '자리 수이므로 계산 결과는 ' + H.m(answer, '이다') + '.';
      return { question, figure, answer, solution };
    }
  });

  // 묶음 10 (문항 14): 반복되는 자릿수의 큰 수 덧셈 규칙
  T.push({
    id: 'w41511',
    name: '규칙에 따라 큰 수의 덧셈 값 구하기',
    pages: [14],
    level: 3,
    gen(R) {
      const pairs = [
        [3, 6],
        [2, 7],
        [4, 5],
        [1, 8],
        [6, 3],
        [7, 2],
        [5, 4]
      ];
      const [d1, d2] = R.pick(pairs);
      const repCount = R.int(4, 7);
      const onesAdd = R.int(1, Math.min(3, 8 - d1));
      const last1 = d1 + 1 + onesAdd;
      const last2 = d2;

      function buildEq(k) {
        const a = String(d1).repeat(k) + String(last1);
        const b = String(d2).repeat(k) + String(last2);
        const res = '1' + '0'.repeat(k) + String(onesAdd);
        return { a, b, res };
      }

      const e1 = buildEq(1);
      const e2 = buildEq(2);
      const e3 = buildEq(3);
      const target = buildEq(repCount);

      const figure = {
        tool: 'drawCalcLayoutE129H',
        input: {
          mode: 'eqRows',
          title: '<보기>',
          boxed: true,
          lines: [
            e1.a + ' + ' + e1.b + ' = ' + e1.res,
            e2.a + ' + ' + e2.b + ' = ' + e2.res,
            e3.a + ' + ' + e3.b + ' = ' + e3.res
          ]
        }
      };
      const answer = Number(target.res);
      const question = '<보기>의 규칙에 따라 $' + target.a + '+' + target.b + '$의 값을 구하세요.';
      const solution = '더하는 두 수의 자릿수가 늘어나면 계산 결과의 $1$과 ' + H.m(onesAdd) + ' 사이에 $0$이 ' + H.m(repCount) + '개 들어가므로 ' + H.m(answer, '이다') + '.';
      return { question, figure, answer, solution };
    }
  });

  // 묶음 11 (문항 15): 몫이 123456789로 일정한 큰 수 나눗셈식 표
  T.push({
    id: 'w41512',
    name: '몫이 일정한 큰 수의 나눗셈식 표 완성하기',
    pages: [15],
    level: 4,
    gen(R) {
      const targetStep = R.int(5, 8);
      const stepNames = { 5: '다섯째', 6: '여섯째', 7: '일곱째', 8: '여덟째' };
      const askName = stepNames[targetStep];

      function makeDividend(k) {
        return String(k).repeat(8) + '0' + String(k);
      }

      const rows = [
        ['첫째', makeDividend(1) + ' ÷ 9 = 123456789'],
        ['둘째', makeDividend(2) + ' ÷ 18 = 123456789'],
        ['셋째', makeDividend(3) + ' ÷ 27 = 123456789'],
        ['넷째', makeDividend(4) + ' ÷ 36 = 123456789'],
        [askName, '[㉠] ÷ [㉡] = [㉢]']
      ];

      const figure = {
        tool: 'drawTableE128H',
        input: {
          mode: 'grid',
          headers: ['순서', '나눗셈'],
          rowHeaderCol: true,
          rows: rows
        }
      };

      const ansA = makeDividend(targetStep);
      const ansB = 9 * targetStep;
      const ansC = '123456789';

      const correct = '$' + ansA + '$, $' + ansB + '$, $' + ansC + '$';
      const wrongs = [
        '$' + makeDividend(targetStep - 1) + '$, $' + ansB + '$, $' + ansC + '$',
        '$' + ansA + '$, $' + (9 * (targetStep - 1)) + '$, $' + ansC + '$',
        '$' + ansA + '$, $' + (9 * (targetStep + 1)) + '$, $' + ansC + '$',
        '$' + String(targetStep).repeat(9) + '$, $' + ansB + '$, $' + ansC + '$',
        '$' + ansA + '$, $' + ansB + '$, $12345678$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '나눗셈식을 보고 ' + askName + ' 빈칸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '나누어지는 수와 나누는 수가 첫째 식의 ' + H.m(targetStep) + '배가 되므로 ㉠은 ' + H.m(ansA) + ', ㉡은 $9\\times ' + targetStep + '=' + ansB + '$, ㉢은 $123456789$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 12 (문항 16): 나누는 수가 일정한 나눗셈식 표 (1110 ÷ 111 = 10 등)
  T.push({
    id: 'w41513',
    name: '나누는 수가 일정한 나눗셈식 표 완성하기',
    pages: [16],
    level: 3,
    gen(R) {
      const divisor = R.pick([111, 222, 11, 101, 1111]);
      const mult = R.pick([10, 20]);
      const targetStep = R.int(5, 8);
      const stepNames = { 5: '다섯째', 6: '여섯째', 7: '일곱째', 8: '여덟째' };
      const askName = stepNames[targetStep];

      const rows = [];
      const firstLabels = ['첫째', '둘째', '셋째', '넷째'];
      for (let i = 1; i <= 4; i++) {
        const q = i * mult;
        const d = divisor * q;
        rows.push([firstLabels[i - 1], d + ' ÷ ' + divisor + ' = ' + q]);
      }
      rows.push([askName, '[㉠] ÷ [㉡] = [㉢]']);

      const figure = {
        tool: 'drawTableE128H',
        input: {
          mode: 'grid',
          headers: ['순서', '나눗셈'],
          rowHeaderCol: true,
          rows: rows
        }
      };

      const ansQ = targetStep * mult;
      const ansD = divisor * ansQ;
      const correct = '$' + ansD + '$, $' + divisor + '$, $' + ansQ + '$';
      const wrongs = [
        '$' + (divisor * (targetStep - 1) * mult) + '$, $' + divisor + '$, $' + ((targetStep - 1) * mult) + '$',
        '$' + ansD + '$, $' + (divisor * targetStep) + '$, $' + ansQ + '$',
        '$' + (ansD + divisor) + '$, $' + divisor + '$, $' + (ansQ + 10) + '$',
        '$' + ansD + '$, $' + divisor + '$, $' + (ansQ + mult) + '$',
        '$' + (ansD - mult) + '$, $' + divisor + '$, $' + ansQ + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const stepAdd = divisor * mult;
      const question = '나눗셈식을 보고 ' + askName + ' 빈칸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '나누어지는 수가 ' + H.m(stepAdd) + '씩 커지고 나누는 수는 ' + H.m(divisor, '으로') + ' 같으므로 몫은 ' + H.m(mult) + '씩 커진다. 따라서 $' + ansD + '\\div ' + divisor + '=' + ansQ + '$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 13 (문항 17, 18): 9로 나누어 몫의 자릿수가 늘어나는 나눗셈식
  T.push({
    id: 'w41514',
    name: '규칙에 따라 주어진 몫이 되는 나눗셈식 찾기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const qDigit = R.int(2, 8);
      const baseDividend = qDigit * 9;
      const firstD = Math.floor(baseDividend / 10);
      const lastD = baseDividend % 10;
      const ninesCount = R.int(4, 6);
      const qLen = ninesCount + 1;

      function makeEq(numNines) {
        const divd = String(firstD) + '9'.repeat(numNines) + String(lastD);
        const quot = String(qDigit).repeat(numNines + 1);
        return { divd, quot };
      }

      const lines = [0, 1, 2, 3].map(k => {
        const e = makeEq(k);
        return e.divd + ' ÷ 9 = ' + e.quot;
      });
      const target = makeEq(ninesCount);

      const figure = {
        tool: 'drawCalcLayoutE129H',
        input: {
          mode: 'eqRows',
          boxed: true,
          lines: lines,
          footerEq: '[㉠] ÷ 9 = [㉡]'
        }
      };

      const correct = '$' + target.divd + '$, $' + target.quot + '$';
      const w1 = makeEq(ninesCount - 1);
      const w2 = makeEq(ninesCount + 1);
      const wrongs = [
        '$' + w1.divd + '$, $' + target.quot + '$',
        '$' + w2.divd + '$, $' + target.quot + '$',
        '$' + target.divd + '$, $' + w1.quot + '$',
        '$' + (String(lastD) + '9'.repeat(ninesCount) + String(firstD)) + '$, $' + target.quot + '$',
        '$' + w1.divd + '$, $' + w1.quot + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '나눗셈식을 보고 규칙에 따라 몫이 ' + H.m(target.quot) + '인 나눗셈식을 만들 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '나누어지는 수의 ' + H.m(firstD) + '과 ' + H.m(lastD) + ' 사이에 $9$가 $1$개씩 늘어날 때마다 몫에 ' + H.m(qDigit) + '이 $1$개씩 늘어나므로 몫이 ' + H.m(target.quot) + '일 때 나누어지는 수는 ' + H.m(target.divd, '이다') + '.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 14 (문항 19, 20): 123...×8+n 또는 123...×9+(n+1) 계산식 배열 표
  T.push({
    id: 'w41515',
    name: '규칙적인 곱셈과 덧셈 계산식 표 완성하기',
    pages: [19, 20],
    level: 4,
    gen(R) {
      const ruleType = R.pick(['mul8', 'mul9', 'dec9']);
      const targetStep = R.pick([5, 6]);
      const ordNames = ['첫 번째', '두 번째', '세 번째', '네 번째', '다섯 번째', '여섯 번째'];

      function makeRowData(step) {
        if (ruleType === 'mul8') {
          let a = '';
          for (let i = 1; i <= step; i++) a += String(i);
          const b = 8;
          const c = step;
          let d = '';
          for (let i = 0; i < step; i++) d += String(9 - i);
          return { a, b, c, d };
        } else if (ruleType === 'mul9') {
          let a = '';
          for (let i = 1; i <= step; i++) a += String(i);
          const b = 9;
          const c = step + 1;
          const d = '1'.repeat(step + 1);
          return { a, b, c, d };
        } else {
          let a = '';
          for (let i = 0; i < step; i++) a += String(9 - i);
          const b = 9;
          const c = 7 - step;
          const d = '8'.repeat(step + 1);
          return { a, b, c, d };
        }
      }

      const rows = [];
      for (let s = 1; s < targetStep; s++) {
        const rd = makeRowData(s);
        rows.push([ordNames[s - 1], rd.a + ' × ' + rd.b + ' + ' + rd.c + ' = ' + rd.d]);
      }
      rows.push([ordNames[targetStep - 1], '[㉠] × [㉡] + [㉢] = [㉣]']);

      const figure = {
        tool: 'drawTableE128H',
        input: {
          mode: 'grid',
          headers: ['순서', '계산식'],
          rowHeaderCol: true,
          rows: rows
        }
      };

      const ans = makeRowData(targetStep);
      const prev = makeRowData(targetStep - 1);
      const next = makeRowData(targetStep + 1);
      const correct = '$' + ans.a + '$, $' + ans.b + '$, $' + ans.c + '$, $' + ans.d + '$';
      const wrongs = [
        '$' + prev.a + '$, $' + ans.b + '$, $' + ans.c + '$, $' + ans.d + '$',
        '$' + ans.a + '$, $' + ans.b + '$, $' + prev.c + '$, $' + ans.d + '$',
        '$' + ans.a + '$, $' + ans.b + '$, $' + ans.c + '$, $' + prev.d + '$',
        '$' + ans.a + '$, $' + ans.b + '$, $' + next.c + '$, $' + next.d + '$',
        '$' + next.a + '$, $' + ans.b + '$, $' + ans.c + '$, $' + next.d + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '규칙적인 계산식을 보고 ' + ordNames[targetStep - 1] + ' 빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '계산식의 규칙에 따라 ' + ordNames[targetStep - 1] + ' 식은 $' + ans.a + '\\times ' + ans.b + '+' + ans.c + '=' + ans.d + '$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 15 (문항 21, 22): 양팔저울의 수 비교와 등호(=) 식 나타내기
  T.push({
    id: 'w41516',
    name: '양팔저울을 보고 등호(=)를 사용한 식으로 나타내기',
    pages: [21, 22],
    level: 2,
    gen(R) {
      const equalSplit = R.pick([true, false]);
      let r1, r2;
      if (equalSplit) {
        r1 = R.int(12, 48);
        r2 = r1;
      } else {
        r1 = R.int(12, 45);
        r2 = R.int(12, 45);
      }
      const left = r1 + r2;

      const figure = {
        tool: 'drawScaleEqE129H',
        input: {
          mode: 'numberScale',
          left: left,
          right: [r1, r2],
          eq: '[㉠] = ' + r1 + ' + [㉡]'
        }
      };

      const correct = '$' + left + '$, $' + r2 + '$';
      const wrongs = [
        '$' + r2 + '$, $' + left + '$',
        '$' + left + '$, $' + (r2 + 10) + '$',
        '$' + (left + r1) + '$, $' + r2 + '$',
        '$' + left + '$, $' + left + '$',
        '$' + (left - 10) + '$, $' + (r2 - 5 > 0 ? r2 - 5 : r2 + 5) + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '저울의 양쪽 무게가 같을 때, 등호($=$)를 사용한 식에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '저울이 수평이므로 왼쪽의 ' + H.m(left, '과와') + ' 오른쪽의 $' + r1 + '+' + r2 + '$가 같아 $' + left + '=' + r1 + '+' + r2 + '$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  return {
    unit: 'w415',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w415',e)}}
