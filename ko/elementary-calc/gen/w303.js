// ---- w303
if(!CALLS['w303']){CALLS['w303']=1;try{
/**
 * drawEstimateSubLinew303(input) : 수직선을 보고 두 세 자리 수를 가까운 몇백몇십으로 어림하여 빼는 도식과 빈칸 문장을 그린다.
 * 필드:
 *   - start (number): 수직선 시작 수 (10의 배수, 예: 670)
 *   - a (number): 빼지는 수 (예: 718)
 *   - b (number): 빼는 수 (예: 683)
 *   - blanks (string[]): 빈칸 기호 [㉠, ㉡, ㉢] (기본 ['㉠', '㉡', '㉢'])
 * 예시: { "start": 670, "a": 718, "b": 683, "blanks": ["㉠", "㉡", "㉢"] }
 */
function drawEstimateSubLinew303(input) {
  const start = Number(input.start) || 580;
  const a = Number(input.a) || 626;
  const b = Number(input.b) || 581;
  const blanks = input.blanks || ['㉠', '㉡', '㉢'];
  const b1 = blanks[0] || '㉠', b2 = blanks[1] || '㉡', b3 = blanks[2] || '㉢';
  const W = 336, H = 228;
  const x0 = 38, x1 = 298, yLine = 48;
  const span = 50;
  const toX = (v) => x0 + ((v - start) / span) * (x1 - x0);

  const josaGwa = (n) => {
    const d = Math.abs(Number(n)) % 10;
    return (d === 0 || d === 1 || d === 3 || d === 6 || d === 7 || d === 8) ? '과' : '와';
  };

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<line x1="${x0 - 12}" y1="${yLine}" x2="${x1 + 12}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;

  for (let i = 0; i <= 5; i++) {
    const val = start + i * 10;
    const x = toX(val);
    svg += `<line x1="${x}" y1="${yLine - 6}" x2="${x}" y2="${yLine + 6}" stroke="#1B3A5B" stroke-width="2"/>`;
    svg += `<text x="${x}" y="${yLine + 22}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${val}</text>`;
  }

  const drawPin = (val) => {
    const x = toX(val);
    svg += `<text x="${x}" y="20" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle" font-family="sans-serif">${val}</text>`;
    svg += `<line x1="${x}" y1="24" x2="${x}" y2="${yLine - 5}" stroke="#ED764B" stroke-width="2"/>`;
    svg += `<polygon points="${x},${yLine - 2} ${x - 4},${yLine - 9} ${x + 4},${yLine - 9}" fill="#ED764B"/>`;
    svg += `<circle cx="${x}" cy="${yLine}" r="3.5" fill="#E2553A"/>`;
  };
  drawPin(b);
  drawPin(a);

  const drawBox = (x, y, w, h, label) => {
    svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
    svg += `<text x="${x + w / 2}" y="${y + h / 2 + 5}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${label}</text>`;
  };

  const aGwa = josaGwa(a);
  const bGwa = josaGwa(b);

  svg += `<text x="12" y="106" font-size="15" fill="#1B3A5B" font-family="sans-serif">• ${a}${aGwa} 가까운 수는</text>`;
  drawBox(162, 87, 44, 28, b1);
  svg += `<text x="212" y="106" font-size="15" fill="#1B3A5B" font-family="sans-serif">이고,</text>`;

  svg += `<text x="24" y="140" font-size="15" fill="#1B3A5B" font-family="sans-serif">${b}${bGwa} 가까운 수는</text>`;
  drawBox(162, 121, 44, 28, b2);
  svg += `<text x="212" y="140" font-size="15" fill="#1B3A5B" font-family="sans-serif">입니다.</text>`;

  svg += `<text x="12" y="174" font-size="15" fill="#1B3A5B" font-family="sans-serif">• ${a}${aGwa} ${b}을 어림하여 계산하면</text>`;
  drawBox(24, 188, 48, 28, b1);
  svg += `<text x="83" y="207" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">−</text>`;
  drawBox(94, 188, 48, 28, b2);
  svg += `<text x="153" y="207" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">=</text>`;
  drawBox(164, 188, 48, 28, b3);
  svg += `<text x="218" y="207" font-size="15" fill="#1B3A5B" font-family="sans-serif">입니다.</text>`;

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawEstimateSubLinew303: function (input) { return drawEstimateSubLinew303(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1, 2, 10, 21 (번호 1~12, 36, 57): 세 자리 수의 세로셈 뺄셈 (2단계)
  T.push({
    id: 'w30301',
    name: '세 자리 수의 뺄셈 (세로셈)',
    pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 36, 57],
    level: 2,
    gen(R) {
      const mode = R.int(1, 3);
      let h1, t1, o1, h2, t2, o2;
      if (mode === 1) {
        // 십의 자리가 0이고 받아내림이 두 번 있는 경우 (36번 꼴)
        h1 = R.int(4, 9);
        t1 = 0;
        o1 = R.int(1, 8);
        h2 = R.int(1, h1 - 2);
        t2 = R.int(1, 8);
        o2 = R.int(o1 + 1, 9);
      } else if (mode === 2) {
        // 받아내림이 두 번 있는 경우
        h1 = R.int(4, 9);
        t1 = R.int(1, 7);
        o1 = R.int(1, 8);
        h2 = R.int(1, h1 - 2);
        t2 = R.int(t1, 9);
        o2 = R.int(o1 + 1, 9);
      } else {
        // 받아내림이 한 번 있는 경우
        h1 = R.int(4, 9);
        t1 = R.int(2, 9);
        o1 = R.int(1, 8);
        h2 = R.int(1, h1 - 1);
        t2 = R.int(1, t1 - 1);
        o2 = R.int(o1 + 1, 9);
      }
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a - b;
      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawSubVertE62H',
          input: { mode: 'single', a: [h1, t1, o1], b: [h2, t2, o2] }
        },
        answer: ans,
        solution: `$${a}-${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 3, 4, 5 (번호 13~24): 세 자리 수의 가로셈 뺄셈 (2단계)
  T.push({
    id: 'w30302',
    name: '세 자리 수의 뺄셈 (가로셈)',
    pages: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
    level: 2,
    gen(R) {
      const mode = R.int(1, 3);
      let h1, t1, o1, h2, t2, o2;
      if (mode === 1) {
        // 일의 자리 받아내림 없음, 십의 자리 받아내림 있음 (13, 22번 꼴)
        h1 = R.int(4, 9);
        t1 = R.int(1, 7);
        o1 = R.int(3, 9);
        h2 = R.int(1, h1 - 2);
        t2 = R.int(t1 + 1, 9);
        o2 = R.int(1, o1);
      } else if (mode === 2) {
        // 일의 자리 같음, 십의 자리 받아내림 (18번 꼴)
        h1 = R.int(4, 9);
        t1 = R.int(1, 7);
        o1 = R.int(2, 9);
        h2 = R.int(1, h1 - 2);
        t2 = R.int(t1 + 1, 9);
        o2 = o1;
      } else {
        // 받아내림 두 번 (15, 16, 17, 20, 24번 꼴)
        h1 = R.int(5, 9);
        t1 = R.int(1, 6);
        o1 = R.int(1, 7);
        h2 = R.int(1, h1 - 2);
        t2 = R.int(t1 + 1, 9);
        o2 = R.int(o1 + 1, 9);
      }
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a - b;
      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawEquationE07H',
          input: { mode: 'singleEq', text: `${a} − ${b}` }
        },
        answer: ans,
        solution: `$${a}-${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 6 (번호 25, 26): 두 수의 합과 차 구하기 (3단계)
  T.push({
    id: 'w30303',
    name: '두 수의 합과 차 구하기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const h1 = R.int(4, 7), t1 = R.int(4, 8), o1 = R.int(2, 6);
      const h2 = R.int(1, 2), t2 = R.int(1, t1 - 2), o2 = R.int(o1 + 1, 9);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const sum = a + b;
      const diff = a - b;
      const correct = `합: $${sum}$, 차: $${diff}$`;
      const wrongs = [
        `합: $${sum + 10}$, 차: $${diff}$`,
        `합: $${sum}$, 차: $${diff + 10}$`,
        `합: $${sum - 10}$, 차: $${diff + 10}$`,
        `합: $${sum}$, 차: $${diff - 10}$`,
        `합: $${sum + 10}$, 차: $${diff - 10}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 수의 합과 차를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBoxDiagramE35H',
          input: { mode: 'numListBox', numbers: [a, b] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `합은 $${a}+${b}=${sum}$이고, 차는 $${a}-${b}=${diff}$이다.`
      };
    }
  });

  // 묶음 7 (번호 27, 28): 네 식의 계산 결과 비교하여 큰 것부터 차례로 쓰기 (3단계)
  T.push({
    id: 'w30304',
    name: '계산 결과의 크기 비교하기 (가~라)',
    pages: [27, 28],
    level: 3,
    gen(R) {
      let items, vals;
      for (let tries = 0; tries < 50; tries++) {
        const a1 = R.int(250, 480), b1 = R.int(210, 340);
        const a2 = R.int(240, 490), b2 = R.int(220, 350);
        const a3 = R.int(640, 890), b3 = R.int(120, 260);
        const a4 = R.int(720, 950), b4 = R.int(210, 290);
        vals = [a1 + b1, a2 + b2, a3 - b3, a4 - b4];
        if (new Set(vals).size === 4) {
          items = [
            { label: '가', expr: `${a1} + ${b1}`, val: vals[0] },
            { label: '나', expr: `${a2} + ${b2}`, val: vals[1] },
            { label: '다', expr: `${a3} − ${b3}`, val: vals[2] },
            { label: '라', expr: `${a4} − ${b4}`, val: vals[3] }
          ];
          break;
        }
      }
      const sorted = items.slice().sort((x, y) => y.val - x.val);
      const correct = sorted.map(x => x.label).join(', ');
      const perms = [
        [sorted[0].label, sorted[1].label, sorted[3].label, sorted[2].label].join(', '),
        [sorted[1].label, sorted[0].label, sorted[2].label, sorted[3].label].join(', '),
        [sorted[0].label, sorted[2].label, sorted[1].label, sorted[3].label].join(', '),
        [sorted[3].label, sorted[2].label, sorted[1].label, sorted[0].label].join(', '),
        [sorted[1].label, sorted[2].label, sorted[0].label, sorted[3].label].join(', ')
      ];
      const ch = H.choices(R, correct, perms);
      return {
        question: '계산 결과가 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawTextBoxE54H',
          input: {
            mode: 'list',
            cols: 2,
            lines: items.map(x => `${x.label}. ${x.expr}`)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가: $${items[0].val}$, 나: $${items[1].val}$, 다: $${items[2].val}$, 라: $${items[3].val}$이므로 큰 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (번호 29, 30): 잘못 계산한 세로셈을 바르게 계산하기 (3단계)
  T.push({
    id: 'w30305',
    name: '잘못 계산한 세로셈 바르게 계산하기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const h1 = R.int(5, 9);
      const t1 = R.int(0, 5);
      const o1 = R.int(3, 9);
      const h2 = R.int(2, h1 - 2);
      const t2 = R.int(t1 + 2, 9);
      const o2 = R.int(1, o1 - 1);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a - b;
      const wrong = ans + 100; // 백의 자리 받아내림을 빼지 않은 흔한 실수
      return {
        question: '세로셈의 잘못된 계산을 바르게 고쳐, 결과를 오른쪽 네모에 쓰세요.',
        figure: {
          tool: 'drawSubVertE62H',
          input: { mode: 'wrongFix', a: a, b: b, wrong: wrong }
        },
        answer: ans,
        solution: `백의 자리에서 받아내림한 $1$을 빼야 하므로 바르게 계산하면 $${a}-${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 9 (번호 31, 32, 33, 34, 35): 길이의 차 문장제 (4단계)
  T.push({
    id: 'w30306',
    name: '키나 나무의 높이 차 구하기',
    pages: [31, 32, 33, 34, 35],
    level: 4,
    gen(R) {
      const type = R.int(1, 3);
      const names = ['재건', '경아', '민준', '서연', '지호', '하은'];
      const name = R.pick(names);
      let a, b, question, solution;
      if (type === 1) {
        const h1 = 1, t1 = R.int(0, 3), o1 = R.int(4, 9);
        const h2 = 2, t2 = R.int(1, 5), o2 = R.int(1, o1 - 1);
        b = h1 * 100 + t1 * 10 + o1;
        a = h2 * 100 + t2 * 10 + o2;
        const ans = a - b;
        question = `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} 지난 식목일에 나무를 심었습니다. 처음의 높이는 $${b}\\text{ cm}$였는데 지금의 높이는 $${a}\\text{ cm}$입니다. 나무는 몇 $\\text{cm}$ 자랐는지 구하세요.`;
        solution = `$${a}-${b}=${ans}$이므로 나무는 $${ans}\\text{ cm}$ 자랐다.`;
        return { question, answer: ans, solution };
      } else if (type === 2) {
        const t1 = R.int(3, 6), o1 = R.int(5, 9);
        const t2 = R.int(t1 + 1, 8), o2 = R.int(1, o1 - 1);
        b = 100 + t1 * 10 + o1;
        a = 100 + t2 * 10 + o2;
        const ans = a - b;
        question = `어느 묘목의 키는 작년에 $${b}\\text{ cm}$였고, 올해는 $${a}\\text{ cm}$입니다. 이 묘목은 일 년 동안 몇 $\\text{cm}$ 자랐는지 구하세요.`;
        solution = `$${a}-${b}=${ans}$이므로 일 년 동안 $${ans}\\text{ cm}$ 자랐다.`;
        return { question, answer: ans, solution };
      } else {
        const t1 = R.int(2, 4), o1 = R.int(5, 9);
        const t2 = R.int(6, 8), o2 = R.int(1, o1 - 1);
        b = 100 + t1 * 10 + o1;
        a = 100 + t2 * 10 + o2;
        const ans = a - b;
        const rel = R.pick(['삼촌', '아버지', '이모']);
        question = `${name}${H.josa(name, '은는') === '은' ? '이의' : '의'} 키는 $${b}\\text{ cm}$이고, ${rel}의 키는 $${a}\\text{ cm}$입니다. ${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} ${rel}보다 몇 $\\text{cm}$ 더 작은지 구하세요.`;
        solution = `$${a}-${b}=${ans}$이므로 $${ans}\\text{ cm}$ 더 작다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  // 묶음 11 (번호 37, 38): 가로 덧셈·세로 뺄셈 격자 연산표 (3단계)
  T.push({
    id: 'w30307',
    name: '가로 덧셈·세로 뺄셈 표 완성하기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const a11 = R.int(310, 640);
      const a12 = R.int(250, 960 - a11);
      const a21 = R.int(180, a11 - 80);
      const a22 = R.int(150, a12 - 70);
      const g1 = a11 + a12;
      const g2 = a21 + a22;
      const g3 = a11 - a21;
      const g4 = a12 - a22;
      const correct = `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3}$, ㉣ $${g4}$`;
      const wrongs = [
        `㉠ $${g1 + 10}$, ㉡ $${g2}$, ㉢ $${g3}$, ㉣ $${g4}$`,
        `㉠ $${g1}$, ㉡ $${g2 - 10}$, ㉢ $${g3}$, ㉣ $${g4}$`,
        `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3 + 10}$, ㉣ $${g4 - 10}$`,
        `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g4}$, ㉣ $${g3}$`,
        `㉠ $${g1 - 10}$, ㉡ $${g2 + 10}$, ㉢ $${g3}$, ㉣ $${g4}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubDiagramE62H',
          input: {
            mode: 'gridOp',
            hOp: '+',
            vOp: '-',
            rows: [
              [a11, a12, '㉠'],
              [a21, a22, '㉡'],
              ['㉢', '㉣', null]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $${a11}+${a12}=${g1}$, ㉡ $${a21}+${a22}=${g2}$, ㉢ $${a11}-${a21}=${g3}$, ㉣ $${a12}-${a22}=${g4}$이다.`
      };
    }
  });

  // 묶음 12 (번호 39, 40): 자릿값 설명으로 나타낸 수에서 세 자리 수 빼기 (3단계)
  T.push({
    id: 'w30308',
    name: '설명하는 수에서 세 자리 수 빼기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const h1 = R.int(6, 9);
      const t1 = R.int(1, 5);
      const o1 = R.int(2, 7);
      const h2 = R.int(2, h1 - 2);
      const t2 = R.int(t1 + 1, 8);
      const o2 = R.int(o1 + 1, 9);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a - b;
      return {
        question: `다음 수에서 ${H.m(b, '을를')} 뺀 수는 얼마인지 구하세요.`,
        figure: {
          tool: 'drawTextBoxE54H',
          input: {
            mode: 'list',
            lines: [`100이 ${h1}개, 10이 ${t1}개, 1이 ${o1}개인 수`]
          }
        },
        answer: ans,
        solution: `$100$이 $${h1}$개, $10$이 $${t1}$개, $1$이 $${o1}$개인 수는 $${a}$이므로 $${a}-${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 13-A (번호 41, 43, 44): 두 양을 비교하여 어느 쪽이 얼마나 더 많은지(긴지) 고르기 (4단계)
  T.push({
    id: 'w30309',
    name: '두 수를 비교하여 누가 얼마나 더 많은지 고르기',
    pages: [41, 43, 44],
    level: 4,
    gen(R) {
      const type = R.int(1, 2);
      if (type === 1) {
        const pairs = [['희열', '종신'], ['민수', '지훈'], ['서준', '도윤'], ['하준', '시우']];
        const [n1, n2] = R.pick(pairs);
        const h = R.int(2, 5);
        const tSmall = R.int(1, 4), oSmall = R.int(4, 9);
        const tBig = R.int(tSmall + 2, 8), oBig = R.int(1, oSmall - 1);
        const small = h * 100 + tSmall * 10 + oSmall;
        const big = h * 100 + tBig * 10 + oBig;
        const diff = big - small;
        const firstIsBig = R.int(0, 1) === 1;
        const a = firstIsBig ? big : small;
        const b = firstIsBig ? small : big;
        const winName = firstIsBig ? `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 학교` : `${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 학교`;
        const loseName = firstIsBig ? `${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 학교` : `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 학교`;
        const grade = R.int(1, 3);
        const correct = `${winName}, $${diff}$명`;
        const wrongs = [
          `${loseName}, $${diff}$명`,
          `${winName}, $${diff + 10}$명`,
          `${loseName}, $${diff + 10}$명`,
          `${winName}, $${Math.max(1, diff - 10)}$명`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 학교 $${grade}$학년 남학생 수는 $${a}$명이고, ${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 학교 $${grade}$학년 남학생 수는 $${b}$명입니다. 누구네 학교 남학생 수가 몇 명 더 많은지 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${big}>${small}$이므로 ${winName}${H.josa(winName, '은는') === '은' ? '이가' : '가'} $${big}-${small}=${diff}$(명) 더 많다.`
        };
      } else {
        const colors = [['파란 털실', '빨간 털실'], ['노란 리본', '초록 리본'], ['하얀 끈', '검은 끈']];
        const [c1, c2] = R.pick(colors);
        const itemWord = c1.split(' ')[1];
        const h1 = R.int(4, 5), t1 = R.int(3, 7), o1 = R.int(5, 9);
        const h2 = h1 + 1, t2 = R.int(0, t1 - 2), o2 = R.int(1, o1 - 1);
        const small = h1 * 100 + t1 * 10 + o1;
        const big = h2 * 100 + t2 * 10 + o2;
        const diff = big - small;
        const firstIsBig = R.int(0, 1) === 1;
        const a = firstIsBig ? big : small;
        const b = firstIsBig ? small : big;
        const winItem = firstIsBig ? c1 : c2;
        const loseItem = firstIsBig ? c2 : c1;
        const correct = `${winItem}, $${diff}\\text{ cm}$`;
        const wrongs = [
          `${loseItem}, $${diff}\\text{ cm}$`,
          `${winItem}, $${diff + 10}\\text{ cm}$`,
          `${loseItem}, $${diff + 10}\\text{ cm}$`,
          `${winItem}, $${Math.max(5, diff - 10)}\\text{ cm}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${c1}이 $${a}\\text{ cm}$, ${c2}이 $${b}\\text{ cm}$ 있습니다. 어느 ${itemWord}이 몇 $\\text{cm}$ 더 긴지 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${big}>${small}$이므로 ${winItem}이 $${big}-${small}=${diff}(\\text{cm})$ 더 길다.`
        };
      }
    }
  });

  // 묶음 13-B (번호 42): 같아지려면 몇 장 더 모아야 하는지 구하기 (4단계)
  T.push({
    id: 'w30310',
    name: '두 사람의 수가 같아지려면 더 모아야 하는 수 구하기',
    pages: [42],
    level: 4,
    gen(R) {
      const names = [['수진', '언니'], ['민호', '형'], ['지아', '오빠'], ['도현', '누나']];
      const items = [
        { name: '카드', unit: '장' },
        { name: '스티커', unit: '장' },
        { name: '구슬', unit: '개' },
        { name: '딱지', unit: '장' }
      ];
      const [p1, p2] = R.pick(names);
      const item = R.pick(items);
      const h1 = R.int(1, 3), t1 = R.int(3, 8), o1 = R.int(4, 9);
      const h2 = R.int(h1 + 2, 7), t2 = R.int(0, 2), o2 = R.int(1, o1 - 1);
      const small = h1 * 100 + t1 * 10 + o1;
      const big = h2 * 100 + t2 * 10 + o2;
      const ans = big - small;
      const p2Wa = p2 + H.josa(p2, '과와');
      const p2Neun = p2 + H.josa(p2, '은는');
      const itemReul = item.name + H.josa(item.name, '을를');
      return {
        question: `${p1}${H.josa(p1, '은는') === '은' ? '이는' : '는'} ${itemReul} $${small}$${item.unit} 모았고, ${p2Neun} $${big}$${item.unit} 모았습니다. ${p1}${H.josa(p1, '은는') === '은' ? '이의' : '의'} ${item.name} 수가 ${p2Wa} 같아지려면 ${p1}${H.josa(p1, '은는') === '은' ? '이는' : '는'} ${itemReul} 몇 ${item.unit} 더 모아야 하는지 구하세요.`,
        answer: ans,
        solution: `$${big}-${small}=${ans}$이므로 $${ans}$${item.unit} 더 모아야 한다.`
      };
    }
  });

  // 묶음 14 (번호 45, 46): 뺄셈식에서 빼는 수(빈칸) 구하기 (3단계)
  T.push({
    id: 'w30311',
    name: '뺄셈식에서 □ 안에 들어갈 수 구하기',
    pages: [45, 46],
    level: 3,
    gen(R) {
      const h1 = R.int(5, 8), t1 = R.int(4, 8), o1 = R.int(1, 6);
      const h2 = R.int(3, h1 - 2), t2 = R.int(1, t1 - 2), o2 = R.int(o1 + 1, 9);
      const a = h1 * 100 + t1 * 10 + o1;
      const c = h2 * 100 + t2 * 10 + o2;
      const ans = a - c;
      return {
        question: '□ 안에 들어갈 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawEquationE07H',
          input: { mode: 'singleEq', text: `${a} − □ = ${c}` }
        },
        answer: ans,
        solution: `$${a}-\\text{□}=${c}$에서 $\\text{□}=${a}-${c}=${ans}$이다.`
      };
    }
  });

  // 묶음 15 (번호 47, 48): 가로·세로 모두 빼는 격자 연산표 (2단계)
  T.push({
    id: 'w30312',
    name: '가로와 세로 뺄셈 표 완성하기',
    pages: [47, 48],
    level: 2,
    gen(R) {
      const h1 = R.int(7, 9), t1 = R.int(6, 9), o1 = R.int(5, 9);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = R.int(2, h1 - 3) * 100 + R.int(1, t1 - 1) * 10 + R.int(1, o1 - 1);
      const c = R.int(3, h1 - 2) * 100 + R.int(1, t1 - 1) * 10 + R.int(1, o1 - 1);
      const g1 = a - b;
      const g2 = a - c;
      const correct = `㉠ $${g1}$, ㉡ $${g2}$`;
      const wrongs = [
        `㉠ $${g1 + 10}$, ㉡ $${g2}$`,
        `㉠ $${g1}$, ㉡ $${g2 - 10}$`,
        `㉠ $${g2}$, ㉡ $${g1}$`,
        `㉠ $${g1 - 10}$, ㉡ $${g2 + 10}$`,
        `㉠ $${g1 + 100}$, ㉡ $${g2 - 100}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCalcDiagramE63H',
          input: {
            mode: 'gridOp',
            topOp: '-',
            leftOp: '-',
            cells: [
              [a, b, '㉠'],
              [c, null, null],
              ['㉡', null, null]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $${a}-${b}=${g1}$, ㉡ $${a}-${c}=${g2}$이다.`
      };
    }
  });

  // 묶음 16 (번호 49): 받아내림이 없는 세 자리 수의 뺄셈 (수 모형) (2단계)
  T.push({
    id: 'w30313',
    name: '수 모형을 보고 받아내림이 없는 세 자리 수의 뺄셈하기',
    pages: [49],
    level: 2,
    gen(R) {
      const h1 = R.int(4, 8), t1 = R.int(3, 7), o1 = R.int(4, 9);
      const h2 = R.int(1, h1 - 2), t2 = R.int(1, t1 - 1), o2 = R.int(1, o1 - 1);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a - b;
      return {
        question: '수 모형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSubBlocksE63H',
          input: {
            mode: 'single',
            h: h1, t: t1, o: o1,
            subH: h2, subT: t2, subO: o2,
            eq: `${a} − ${b} = □`
          }
        },
        answer: ans,
        solution: `백 모형이 $${h1}-${h2}=${h1 - h2}$(개), 십 모형이 $${t1}-${t2}=${t1 - t2}$(개), 일 모형이 $${o1}-${o2}=${o1 - o2}$(개) 남으므로 $${a}-${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 17, 20 (번호 50, 55, 56): 받아내림이 있는 세 자리 수의 뺄셈 (수 모형) (3단계)
  T.push({
    id: 'w30314',
    name: '수 모형을 보고 받아내림이 있는 세 자리 수의 뺄셈하기',
    pages: [50, 55, 56],
    level: 3,
    gen(R) {
      const h1 = R.int(3, 6), t1 = R.int(1, 4), o1 = R.int(2, 6);
      const h2 = R.int(1, h1 - 2), t2 = R.int(t1 + 2, 8), o2 = R.int(o1 + 1, 9);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a - b;
      return {
        question: '수 모형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSubBlocksE62H',
          input: { mode: 'regroup', a: a, b: b }
        },
        answer: ans,
        solution: `백 모형과 십 모형을 각각 받아내림하여 빼면 $${a}-${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 18 (번호 51, 52): 세 갈림길에서 계산 결과가 바르게 되는 기호 고르기 (3단계)
  T.push({
    id: 'w30315',
    name: '계산 결과가 바르게 되도록 알맞은 길 찾기',
    pages: [51, 52],
    level: 3,
    gen(R) {
      const h1 = R.int(4, 8), t1 = R.int(4, 8), o1 = R.int(2, 7);
      const a = h1 * 100 + t1 * 10 + o1;
      const correctIdx = R.int(0, 2); // 0: 가, 1: 나, 2: 다
      const baseH = R.int(1, h1 - 3);
      const subT = R.int(1, 6);
      const subO = R.int(2, 8);
      const subs = [
        (baseH) * 100 + subT * 10 + subO,
        (baseH + 1) * 100 + subT * 10 + subO,
        (baseH + 2) * 100 + subT * 10 + subO
      ];
      const order = R.shuffle([0, 1, 2]);
      const chosenSubs = order.map(i => subs[i]);
      const correctSub = chosenSubs[correctIdx];
      const end = a - correctSub;
      const labels = ['가', '나', '다'];
      const correctLabel = labels[correctIdx];
      const wrongs = labels.filter(l => l !== correctLabel).concat(['가, 나', '나, 다', '가, 다']);
      const ch = H.choices(R, correctLabel, wrongs);
      return {
        question: '계산 결과가 바르게 되도록 알맞은 기호를 고르세요.',
        figure: {
          tool: 'drawCalcDiagramE63H',
          input: {
            mode: 'forkRoad',
            start: a,
            paths: [
              { label: '', text: `가  −${chosenSubs[0]}` },
              { label: '', text: `나  −${chosenSubs[1]}` },
              { label: '', text: `다  −${chosenSubs[2]}` }
            ],
            end: end
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}-${correctSub}=${end}$이므로 알맞은 기호는 ${correctLabel}이다.`
      };
    }
  });

  // 묶음 19 (번호 53, 54): 수직선을 보고 세 자리 수의 뺄셈 어림하기 (3단계)
  T.push({
    id: 'w30316',
    name: '수직선을 보고 세 자리 수의 뺄셈 어림하기',
    pages: [53, 54],
    level: 3,
    gen(R) {
      const startTen = R.int(35, 85);
      const start = startTen * 10;
      const bRound = start + 10;
      const aRound = start + 50;
      const b = bRound + R.pick([-3, -2, -1, 1, 2, 3]);
      const a = aRound - R.pick([1, 2, 3, 4]);
      const diff = aRound - bRound;
      const correct = `㉠ $${aRound}$, ㉡ $${bRound}$, ㉢ $${diff}$`;
      const wrongs = [
        `㉠ $${aRound - 10}$, ㉡ $${bRound}$, ㉢ $${diff - 10}$`,
        `㉠ $${aRound}$, ㉡ $${bRound + 10}$, ㉢ $${diff - 10}$`,
        `㉠ $${aRound - 10}$, ㉡ $${bRound + 10}$, ㉢ $${diff - 20}$`,
        `㉠ $${bRound}$, ㉡ $${aRound}$, ㉢ $${diff}$`,
        `㉠ $${aRound}$, ㉡ $${bRound}$, ㉢ $${diff + 10}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${a}-${b}$을 어림하여 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawEstimateSubLinew303',
          input: { start: start, a: a, b: b, blanks: ['㉠', '㉡', '㉢'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$은 $${aRound}$에 가깝고 $${b}$은 $${bRound}$에 가까우므로 어림하여 계산하면 $${aRound}-${bRound}=${diff}$이다.`
      };
    }
  });

  // 묶음 22-A (번호 58): 두 수의 차 구하기 (2단계)
  T.push({
    id: 'w30317',
    name: '두 세 자리 수의 차 구하기',
    pages: [58],
    level: 2,
    gen(R) {
      const h2 = R.int(6, 9), t2 = R.int(2, 6), o2 = R.int(2, 7);
      const h1 = R.int(2, h2 - 2), t1 = R.int(t2 + 1, 8), o1 = R.int(o2 + 1, 9);
      const small = h1 * 100 + t1 * 10 + o1;
      const big = h2 * 100 + t2 * 10 + o2;
      const ans = big - small;
      const pair = R.int(0, 1) === 0 ? [small, big] : [big, small];
      return {
        question: '두 수의 차를 구하세요.',
        figure: {
          tool: 'drawBoxDiagramE35H',
          input: { mode: 'numListBox', numbers: pair }
        },
        answer: ans,
        solution: `$${big}>${small}$이므로 두 수의 차는 $${big}-${small}=${ans}$이다.`
      };
    }
  });

  // 묶음 22-B (번호 59): 화살표 연산 도식에서 빈 곳에 알맞은 수 쓰기 (2단계)
  T.push({
    id: 'w30318',
    name: '화살표 뺄셈 도식에서 빈칸 구하기',
    pages: [59],
    level: 2,
    gen(R) {
      const h1 = R.int(5, 9), t1 = R.int(1, 5), o1 = R.int(1, 6);
      const h2 = R.int(1, h1 - 2), t2 = R.int(t1 + 1, 8), o2 = R.int(o1 + 1, 9);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a - b;
      return {
        question: '시작 수에서 빼는 수를 뺀 결과를 오른쪽 빈칸에 쓰세요.',
        figure: {
          tool: 'drawSubDiagramE36H',
          input: {
            mode: 'flow',
            start: a,
            steps: [{ op: `−${b}`, val: '□' }]
          }
        },
        answer: ans,
        solution: `$${a}-${b}=${ans}$이다.`
      };
    }
  });

  // 묶음 23 (번호 60, 61): 네 식(㉠~㉣)의 계산 결과를 큰 것(또는 작은 것)부터 차례로 나열한 것 고르기 (4단계)
  T.push({
    id: 'w30319',
    name: '네 식의 계산 결과 크기 비교하기 (㉠~㉣)',
    pages: [60, 61],
    level: 4,
    gen(R) {
      const asc = R.int(0, 1) === 0; // true: 작은 것부터, false: 큰 것부터
      let items, vals;
      for (let tries = 0; tries < 50; tries++) {
        const a1 = R.int(350, 490), b1 = R.int(260, 480);
        const a2 = R.int(180, 340), b2 = R.int(170, 720);
        const a3 = R.int(370, 920), b3 = R.int(210, a3 - 120);
        const a4 = R.int(460, 850), b4 = R.int(240, a4 - 130);
        vals = [a1 + b1, a2 + b2, a3 - b3, a4 - b4];
        if (new Set(vals).size === 4) {
          items = [
            { label: '㉠', expr: `${a1} + ${b1}`, val: vals[0] },
            { label: '㉡', expr: `${a2} + ${b2}`, val: vals[1] },
            { label: '㉢', expr: `${a3} − ${b3}`, val: vals[2] },
            { label: '㉣', expr: `${a4} − ${b4}`, val: vals[3] }
          ];
          break;
        }
      }
      const sorted = items.slice().sort((x, y) => asc ? (x.val - y.val) : (y.val - x.val));
      const correct = sorted.map(x => x.label).join(', ');
      const wrongs = [
        [sorted[0].label, sorted[1].label, sorted[3].label, sorted[2].label].join(', '),
        [sorted[1].label, sorted[0].label, sorted[2].label, sorted[3].label].join(', '),
        [sorted[0].label, sorted[2].label, sorted[1].label, sorted[3].label].join(', '),
        [sorted[3].label, sorted[2].label, sorted[1].label, sorted[0].label].join(', '),
        [sorted[2].label, sorted[3].label, sorted[0].label, sorted[1].label].join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      const dirWord = asc ? '작은' : '큰';
      return {
        question: `계산 결과가 ${dirWord} 것부터 차례로 기호를 쓴 것을 고르세요.`,
        figure: {
          tool: 'drawTextBoxE54H',
          input: {
            mode: 'list',
            cols: 2,
            lines: items.map(x => `${x.label} ${x.expr}`)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $${items[0].val}$, ㉡ $${items[1].val}$, ㉢ $${items[2].val}$, ㉣ $${items[3].val}$이므로 계산 결과가 ${dirWord} 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 24 (번호 62): 전체 학생 수에서 여학생 수를 빼서 남학생 수 구하기 (4단계)
  T.push({
    id: 'w30320',
    name: '전체 학생 수에서 남학생 또는 여학생 수 구하기',
    pages: [62],
    level: 4,
    gen(R) {
      const names = ['일원', '지우', '하준', '서윤', '민재', '도윤'];
      const name = R.pick(names);
      const grade = R.int(1, 6);
      const h1 = R.int(3, 6), t1 = R.int(4, 8), o1 = R.int(2, 9);
      const h2 = R.int(1, h1 - 1), t2 = R.int(1, t1 - 1), o2 = R.pick([0, R.int(1, o1)]);
      const total = h1 * 100 + t1 * 10 + o1;
      const sub = h2 * 100 + t2 * 10 + o2;
      const ans = total - sub;
      const askBoys = R.int(0, 1) === 0;
      const givenGroup = askBoys ? '여학생' : '남학생';
      const askGroup = askBoys ? '남학생' : '여학생';
      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 학교 $${grade}$학년 학생은 모두 $${total}$명입니다. 그중에서 ${givenGroup}이 $${sub}$명이라면 ${askGroup}은 몇 명인지 구하세요.`,
        answer: ans,
        solution: `$${total}-${sub}=${ans}$이므로 ${askGroup}은 $${ans}$명이다.`
      };
    }
  });

  // 묶음 25 (번호 63, 64): 두 세 자리 수를 몇백몇십으로 어림하여 뺀 값과 실제 값 구하기 (4단계)
  T.push({
    id: 'w30321',
    name: '세 자리 수의 뺄셈을 어림한 값과 실제 값 구하기',
    pages: [63, 64],
    level: 4,
    gen(R) {
      const h1 = R.int(4, 8), t1 = R.int(6, 8), o1 = R.int(6, 9);
      const h2 = R.int(1, h1 - 2), t2 = R.int(2, 4), o2 = R.int(1, 4);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const aRound = h1 * 100 + (t1 + 1) * 10;
      const bRound = h2 * 100 + t2 * 10;
      const estDiff = aRound - bRound;
      const realDiff = a - b;
      const correct = `어림한 식: $${aRound}-${bRound}=${estDiff}$, 실제 값: $${realDiff}$`;
      const wrongs = [
        `어림한 식: $${aRound - 10}-${bRound}=${estDiff - 10}$, 실제 값: $${realDiff}$`,
        `어림한 식: $${aRound}-${bRound + 10}=${estDiff - 10}$, 실제 값: $${realDiff}$`,
        `어림한 식: $${aRound}-${bRound}=${estDiff}$, 실제 값: $${realDiff + 10}$`,
        `어림한 식: $${aRound - 10}-${bRound + 10}=${estDiff - 20}$, 실제 값: $${realDiff - 10}$`,
        `어림한 식: $${aRound}-${bRound}=${estDiff - 10}$, 실제 값: $${realDiff}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${a}-${b}$의 값을 구하려고 합니다. ${H.m(a, '과와')} ${H.m(b, '을를')} 각각 몇백몇십으로 어림하여 뺀 식과 실제 값을 바르게 짝 지은 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$을 몇백몇십으로 어림하면 $${aRound}$이고, $${b}$을 어림하면 $${bRound}$이므로 어림한 식은 $${aRound}-${bRound}=${estDiff}$이고, 실제 값은 $${a}-${b}=${realDiff}$이다.`
      };
    }
  });

  return {
    unit: 'w303',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w303',e)}}
