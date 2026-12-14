// ---- w630
if(!CALLS['w630']){CALLS['w630']=1;try{
/**
 * drawTreeCircw630(input) : 나무 줄기의 둘레를 줄자로 재는 그림과 지름 빈칸 상자를 그린다.
 * 필드: circLabel (예: "62.8 cm"), startTick (숫자, 예: 61), boxLabel (예: "□")
 * 예시: { circLabel: "62.8 cm", startTick: 61, boxLabel: "□" }
 */
function drawTreeCircw630(input) {
  const circLabel = (input && input.circLabel) || '62.8 cm';
  const startTick = (input && input.startTick) || 61;
  const boxLabel = (input && input.boxLabel) || '□';
  const circValue = Number.parseFloat(circLabel);
  const markerX = 205 + (circValue - startTick) * 30;
  const W = 320, H = 190;
  let ticks = '';
  for (let i = 0; i <= 40; i++) {
    const x = 175 + i * 3;
    if (x > 292) break;
    const isMajor = i % 10 === 0;
    const isMid = i % 5 === 0 && !isMajor;
    const h = isMajor ? 10 : isMid ? 7 : 4;
    ticks += `<line x1="${x}" y1="88" x2="${x}" y2="${88 + h}" stroke="#1B3A5B" stroke-width="1"/>`;
    if (isMajor && i >= 10 && i <= 30) {
      const val = startTick + (i / 10) - 1;
      ticks += `<text x="${x}" y="112" font-size="13" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${val}</text>`;
    }
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <path d="M 45 170 Q 65 130 62 25 L 118 25 Q 115 130 135 170 Z" fill="#C68B59" stroke="#8C5828" stroke-width="2"/>
    <path d="M 75 25 Q 76 95 68 165" stroke="#A66D3F" stroke-width="1.5" fill="none"/>
    <path d="M 95 25 Q 95 95 98 165" stroke="#A66D3F" stroke-width="1.5" fill="none"/>
    <path d="M 108 25 Q 110 95 118 165" stroke="#A66D3F" stroke-width="1.5" fill="none"/>
    <rect x="61" y="75" width="58" height="10" fill="#FFF3C4" stroke="#1B3A5B" stroke-width="1.2"/>
    <line x1="68" y1="75" x2="68" y2="85" stroke="#1B3A5B" stroke-width="1"/>
    <line x1="78" y1="75" x2="78" y2="85" stroke="#1B3A5B" stroke-width="1"/>
    <line x1="88" y1="75" x2="88" y2="85" stroke="#1B3A5B" stroke-width="1"/>
    <line x1="98" y1="75" x2="98" y2="85" stroke="#1B3A5B" stroke-width="1"/>
    <line x1="108" y1="75" x2="108" y2="85" stroke="#1B3A5B" stroke-width="1"/>
    <ellipse cx="90" cy="170" rx="65" ry="9" fill="#8CD790"/>
    <circle cx="48" cy="166" r="5" fill="#F28B82"/><circle cx="48" cy="166" r="2" fill="#FDD663"/>
    <circle cx="75" cy="171" r="5" fill="#FDD663"/><circle cx="75" cy="171" r="2" fill="#E2553A"/>
    <circle cx="112" cy="170" r="5" fill="#F28B82"/><circle cx="112" cy="170" r="2" fill="#FDD663"/>
    <circle cx="136" cy="166" r="5" fill="#CE93D8"/><circle cx="136" cy="166" r="2" fill="#FDD663"/>
    <path d="M 122 80 Q 146 68 165 76" fill="none" stroke="#ED764B" stroke-width="3"/>
    <polygon points="169,78 160,81 163,71" fill="#ED764B"/>
    <circle cx="235" cy="75" r="62" fill="#FFFFFF" stroke="#E2553A" stroke-width="2.5"/>
    <rect x="175" y="88" width="118" height="28" fill="#FFF3C4" stroke="#1B3A5B" stroke-width="1.2"/>
    ${ticks}
    <line x1="${markerX}" y1="70" x2="${markerX}" y2="98" stroke="#E2553A" stroke-width="2"/>
    <text x="235" y="55" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${circLabel}</text>
    <text x="195" y="166" font-size="17" fill="#1B3A5B" text-anchor="end" font-family="sans-serif">지름</text>
    <rect x="203" y="144" width="48" height="30" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>
    <text x="227" y="165" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${boxLabel}</text>
    <text x="257" y="166" font-size="17" fill="#1B3A5B" font-family="sans-serif">cm</text>
  </svg>`;
}

/**
 * drawPizzaComparew630(input) : 정사각형 모양 피자와 원 모양 피자의 크기를 비교하는 그림을 그린다.
 * 필드: sqSide (예: "28 cm"), cirDiam (예: "34 cm")
 * 예시: { sqSide: "28 cm", cirDiam: "34 cm" }
 */
function drawPizzaComparew630(input) {
  const sqSide = (input && input.sqSide) || '28 cm';
  const cirDiam = (input && input.cirDiam) || '34 cm';
  const W = 330, H = 165;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect x="22" y="22" width="96" height="96" rx="6" fill="#E5A952" stroke="#8C5828" stroke-width="2"/>
    <rect x="29" y="29" width="82" height="82" rx="3" fill="#FAD97A" stroke="#D96B27" stroke-width="1.5"/>
    <line x1="29" y1="70" x2="111" y2="70" stroke="#D96B27" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="70" y1="29" x2="70" y2="111" stroke="#D96B27" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="29" y1="29" x2="111" y2="111" stroke="#D96B27" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="111" y1="29" x2="29" y2="111" stroke="#D96B27" stroke-width="1" stroke-dasharray="3,2"/>
    <circle cx="48" cy="48" r="6" fill="#E2553A"/><circle cx="92" cy="48" r="6" fill="#E2553A"/>
    <circle cx="48" cy="92" r="6" fill="#E2553A"/><circle cx="92" cy="92" r="6" fill="#E2553A"/>
    <circle cx="70" cy="52" r="4" fill="#3B873E"/><circle cx="52" cy="70" r="4" fill="#3B873E"/>
    <circle cx="88" cy="70" r="4" fill="#3B873E"/><circle cx="70" cy="88" r="4" fill="#3B873E"/>
    <line x1="22" y1="128" x2="118" y2="128" stroke="#ED764B" stroke-width="1.5"/>
    <polygon points="22,128 28,125 28,131" fill="#ED764B"/>
    <polygon points="118,128 112,125 112,131" fill="#ED764B"/>
    <text x="70" y="146" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${sqSide}</text>
    <line x1="126" y1="22" x2="126" y2="118" stroke="#ED764B" stroke-width="1.5"/>
    <polygon points="126,22 123,28 129,28" fill="#ED764B"/>
    <polygon points="126,118 123,112 129,112" fill="#ED764B"/>
    <text x="132" y="75" font-size="15" fill="#1B3A5B" font-family="sans-serif">${sqSide}</text>

    <circle cx="255" cy="70" r="54" fill="#E5A952" stroke="#8C5828" stroke-width="2"/>
    <circle cx="255" cy="70" r="47" fill="#FAD97A" stroke="#D96B27" stroke-width="1.5"/>
    <line x1="208" y1="70" x2="302" y2="70" stroke="#D96B27" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="255" y1="23" x2="255" y2="117" stroke="#D96B27" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="222" y1="37" x2="288" y2="103" stroke="#D96B27" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="288" y1="37" x2="222" y2="103" stroke="#D96B27" stroke-width="1" stroke-dasharray="3,2"/>
    <circle cx="238" cy="48" r="6" fill="#E2553A"/><circle cx="272" cy="48" r="6" fill="#E2553A"/>
    <circle cx="238" cy="92" r="6" fill="#E2553A"/><circle cx="272" cy="92" r="6" fill="#E2553A"/>
    <circle cx="255" cy="42" r="4" fill="#3B873E"/><circle cx="228" cy="70" r="4" fill="#3B873E"/>
    <circle cx="282" cy="70" r="4" fill="#3B873E"/><circle cx="255" cy="98" r="4" fill="#3B873E"/>
    <line x1="201" y1="70" x2="309" y2="70" stroke="#ED764B" stroke-width="2"/>
    <polygon points="201,70 208,66 208,74" fill="#ED764B"/>
    <polygon points="309,70 302,66 302,74" fill="#ED764B"/>
    <rect x="231" y="54" width="48" height="20" rx="3" fill="#FFFFFF" fill-opacity="0.88" stroke="#176E5C" stroke-width="1"/>
    <text x="255" y="69" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${cirDiam}</text>
  </svg>`;
}

const NEW_TOOLS = {
  drawTreeCircw630: function (input) { return drawTreeCircw630(input); },
  drawPizzaComparew630: function (input) { return drawPizzaComparew630(input); }
};

REGISTER((function (H) {
  // FIXQ: 수식 밖 분수·\, 간격·=$ 꼴 보정 (검증 병렬 B)
  function FIXQ(q) {
    const fx = s => {
      if (typeof s !== 'string') return s;
      s = s.replace(/\\,\\text\{ ?/g, '\\text{ ').replace(/\\,/g, ' ').replace(/\\;/g, ' ').replace(/\\!/g, '');
      s = s.replace(/=\$ (\d*(?:\\frac\{\d+\}\{\d+\})?)/g, '= $1$');
      const p = s.split('$');
      if (p.length % 2 === 1) for (let i = 0; i < p.length; i += 2) p[i] = p[i].replace(/(\d*\\frac\{\d+\}\{\d+\})/g, '$$$1$$');
      return p.join('$');
    };
    q.question = fx(q.question); q.solution = fx(q.solution);
    if (q.choices) q.choices = q.choices.map(fx);
    return q;
  }

  const T = [];
  const COLORS = ['파랑', '초록', '노랑', '분홍', '보라', '주황'];
  const round2 = (v) => Math.round(v * 100) / 100;

  // 묶음 1 (번호 1, 2) - 단계 2: 반지름이 주어진 원의 원주 구하기
  T.push({
    id: 'w63001',
    name: '반지름으로 원주 구하기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const r = R.int(2, 35);
      const pi = R.pick([3.14, 3.1, 3]);
      const color = R.pick(COLORS);
      const ans = round2(2 * r * pi);
      const mode = R.int(1, 2);
      const question = mode === 1
        ? `원의 원주를 구하세요. (원주율: $${pi}$)`
        : `원의 원주는 몇 $\\text{cm}$인지 구하세요. (원주율: $${pi}$)`;
      return {
        question,
        figure: {
          tool: 'drawCircleBasicE226H',
          input: { mode: 'single', dimType: 'r', rLabel: `${r} cm`, color }
        },
        answer: ans,
        solution: `(원주) $= ($반지름$) \\times 2 \\times ($원주율$) = ${r} \\times 2 \\times ${pi} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 2, 17 (번호 3, 29, 30) - 단계 2: 원주와 지름의 관계 표에서 원주율 빈칸 채우기
  T.push({
    id: 'w63002',
    name: '표를 보고 원주율 구하기 (3단계)',
    pages: [3],
    level: 3,
    gen(R) {
      const pi = R.pick([3.14, 3.1, 3.12, 3.15, 3]);
      const dPool = [];
      for (let i = 2; i <= 25; i++) dPool.push(i);
      const [d1, d2] = R.sample(dPool, 2).sort((a, b) => a - b);
      const c1 = round2(d1 * pi);
      const c2 = round2(d2 * pi);
      const layout = R.int(1, 2);
      const headers = layout === 1
        ? ['', '원주', '지름', '원주율']
        : ['지름', '원주', '(원주)÷(지름)'];
      const rows = layout === 1
        ? [['(1)', `${c1} cm`, `${d1} cm`, '㉠'], ['(2)', `${c2} cm`, `${d2} cm`, '㉡']]
        : [[`${d1} cm`, `${c1} cm`, '㉠'], [`${d2} cm`, `${c2} cm`, '㉡']];
      const correct = `㉠ $${pi}$, ㉡ $${pi}$`;
      const wrongs = [
        `㉠ $${round2(pi - 0.04)}$, ㉡ $${round2(pi - 0.04)}$`,
        `㉠ $${round2(pi + 0.06)}$, ㉡ $${round2(pi + 0.06)}$`,
        `㉠ $${pi}$, ㉡ $${round2(pi * 2)}$`,
        `㉠ $${round2(pi / 2)}$, ㉡ $${round2(pi / 2)}$`,
        `㉠ $${d1}$, ㉡ $${d2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `원주와 지름의 관계를 나타낸 표입니다. 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCircleInfoSceneE226H',
          input: { mode: 'table', firstColShade: layout === 1, headers, rows }
        },
        choices,
        answer,
        solution: `$($원주$) \\div ($지름$) = ${c1} \\div ${d1} = ${pi}$, $${c2} \\div ${d2} = ${pi}$이므로 ㉠과 ㉡에 알맞은 수는 모두 $${pi}$이다.`
      };
    }
  });

  // 묶음 3 (번호 4) - 단계 3: 원주와 지름의 길이 관계 표에서 원주율 빈칸 채우기
  T.push({
    id: 'w63003',
    name: '표를 보고 원주율 구하기 (2단계)',
    pages: [4, 29, 30],
    level: 2,
    gen(R) {
      const pi = R.pick([3.14, 3.1, 3.12, 3.15, 3]);
      const dPool = [];
      for (let i = 3; i <= 30; i++) dPool.push(i);
      const [d1, d2] = R.sample(dPool, 2).sort((a, b) => a - b);
      const c1 = round2(d1 * pi);
      const c2 = round2(d2 * pi);
      const headers = ['', '원주', '지름', '원주율'];
      const rows = [
        ['(1)', `${c1} cm`, `${d1} cm`, '㉠'],
        ['(2)', `${c2} cm`, `${d2} cm`, '㉡']
      ];
      const correct = `㉠ $${pi}$, ㉡ $${pi}$`;
      const wrongs = [
        `㉠ $${round2(pi + 0.1)}$, ㉡ $${round2(pi + 0.1)}$`,
        `㉠ $${round2(pi - 0.1)}$, ㉡ $${round2(pi - 0.1)}$`,
        `㉠ $${pi}$, ㉡ $${round2(pi + 0.1)}$`,
        `㉠ $${round2(pi * 2)}$, ㉡ $${round2(pi * 2)}$`,
        `㉠ $${d1}$, ㉡ $${d2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `원주와 지름의 길이의 관계를 나타낸 표입니다. 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCircleInfoSceneE226H',
          input: { mode: 'table', firstColShade: true, headers, rows }
        },
        choices,
        answer,
        solution: `(원주율) $= ($원주$) \\div ($지름$)$이므로 $${c1} \\div ${d1} = ${pi}$, $${c2} \\div ${d2} = ${pi}$이다.`
      };
    }
  });

  // 묶음 4 (번호 5) - 단계 3: 나무의 둘레가 주어졌을 때 나무의 지름 구하기 (문장제)
  T.push({
    id: 'w63004',
    name: '나무의 둘레로 지름 구하기 (문장)',
    pages: [5],
    level: 3,
    gen(R) {
      const tree = R.pick(['나무', '소나무', '느티나무', '은행나무', '참나무', '자작나무']);
      const d = R.int(12, 65);
      const pi = R.pick([3.14, 3.1, 3]);
      const circ = round2(d * pi);
      return {
        question: `${tree}의 둘레가 $${circ}\\text{ cm}$일 때 ${tree}의 지름은 몇 $\\text{cm}$인지 구하세요. (원주율: $${pi}$)`,
        answer: d,
        solution: `(${tree}의 지름) $= ($둘레$) \\div ($원주율$) = ${circ} \\div ${pi} = ${d}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 4 (번호 6) - 단계 3: 나무 둘레 측정 그림을 보고 지름 구하기
  T.push({
    id: 'w63005',
    name: '나무의 둘레 그림을 보고 지름 구하기',
    pages: [6],
    level: 3,
    gen(R) {
      const d = R.int(12, 55);
      const pi = R.pick([3.14, 3.1, 3]);
      const circ = round2(d * pi);
      const startTick = Math.max(1, Math.floor(circ) - 1);
      return {
        question: `나무의 둘레가 그림과 같을 때 □ 안에 알맞은 나무의 지름을 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawTreeCircw630',
          input: { circLabel: `${circ} cm`, startTick, boxLabel: '□' }
        },
        answer: d,
        solution: `(나무의 지름) $= ($나무의 둘레$) \\div ($원주율$) = ${circ} \\div ${pi} = ${d}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 5 (번호 7, 8) - 단계 4: 색 테이프나 리본으로 만든 원의 지름 구하기
  T.push({
    id: 'w63006',
    name: '테이프를 붙여 만든 원의 지름 구하기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const item = R.pick(['색 테이프', '리본', '철사', '종이 띠', '노끈']);
      const d = R.int(10, 60);
      const pi = R.pick([3.14, 3.1, 3]);
      const circ = round2(d * pi);
      const color = R.pick(COLORS);
      return {
        question: `길이가 $${circ}\\text{ cm}$인 ${item}${H.josa(item, '을를')} 겹치지 않게 붙여서 원을 만들었습니다. 만들어진 원의 지름은 몇 $\\text{cm}$인지 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircSceneE223H',
          input: { mode: 'tapeRing', color }
        },
        answer: d,
        solution: `만들어진 원의 원주가 $${circ}\\text{ cm}$이므로 (지름) $= ${circ} \\div ${pi} = ${d}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 6 (번호 9, 10) - 단계 4: 원을 한없이 잘라 이어 붙인 직사각형의 가로와 세로 구하기
  T.push({
    id: 'w63007',
    name: '원을 잘라 이어 붙인 직사각형의 가로와 세로',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const r = R.int(3, 25);
      const pi = R.pick([3.14, 3.1, 3]);
      const halfCirc = round2(r * pi);
      const fullCirc = round2(2 * r * pi);
      const area = round2(r * r * pi);
      const correct = `㉠ $${halfCirc}$, ㉡ $${r}$`;
      const wrongs = [
        `㉠ $${fullCirc}$, ㉡ $${r}$`,
        `㉠ $${halfCirc}$, ㉡ $${r * 2}$`,
        `㉠ $${r}$, ㉡ $${halfCirc}$`,
        `㉠ $${area}$, ㉡ $${r}$`,
        `㉠ $${fullCirc}$, ㉡ $${r * 2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const askType = R.int(1, 2);
      const question = askType === 1
        ? `원을 한없이 잘라 이어 붙여서 직사각형을 만들었습니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요. (원주율: $${pi}$)`
        : `반지름이 $${r}\\text{ cm}$인 원을 한없이 잘게 잘라 이어 붙여서 직사각형을 만들었습니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요. (원주율: $${pi}$)`;
      return {
        question,
        figure: {
          tool: 'drawCircleEstE229H',
          input: {
            mode: 'circleToRect',
            rLabel: `${r} cm`,
            topLabel: '㉠ cm',
            sideLabel: '㉡ cm',
            color: R.pick(COLORS)
          }
        },
        choices,
        answer,
        solution: `직사각형의 가로 ㉠은 원주의 $\\frac{1}{2}$이므로 $${r} \\times 2 \\times ${pi} \\times \\frac{1}{2} = ${halfCirc}(\\text{cm})$이고, 세로 ㉡은 원의 반지름과 같으므로 $${r}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 7 (번호 11, 12) - 단계 4: 정사각형 안에 들어가는 가장 큰 원의 넓이 구하기
  T.push({
    id: 'w63008',
    name: '정사각형 안에 들어가는 가장 큰 원의 넓이',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const r = R.int(2, 25);
      const side = r * 2;
      const pi = R.pick([3.14, 3.1, 3]);
      const area = round2(r * r * pi);
      const color = R.pick(COLORS);
      const qMode = R.int(1, 2);
      const question = qMode === 1
        ? `한 변이 $${side}\\text{ cm}$인 정사각형 안에 들어가는 가장 큰 원의 넓이는 몇 $\\text{cm}^2$인지 구하세요. (원주율: $${pi}$)`
        : `한 변이 $${side}\\text{ cm}$인 정사각형 안에 가장 큰 원을 그린 것입니다. 원의 넓이는 몇 $\\text{cm}^2$인지 구하세요. (원주율: $${pi}$)`;
      return {
        question,
        figure: {
          tool: 'drawCircleBasicE226H',
          input: { mode: 'single', outerSq: true, sideLabel: `${side} cm`, color }
        },
        answer: area,
        solution: `정사각형 안에 들어가는 가장 큰 원의 지름은 $${side}\\text{ cm}$이므로 반지름은 $${r}\\text{ cm}$이다. 따라서 (원의 넓이) $= ${r} \\times ${r} \\times ${pi} = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 8 (번호 13) - 단계 4: 원 안과 밖의 정사각형의 넓이를 이용하여 원의 넓이 범위 구하기
  T.push({
    id: 'w63009',
    name: '원 안과 밖의 정사각형으로 원의 넓이 어림하기 (범위)',
    pages: [13],
    level: 4,
    gen(R) {
      const r = R.int(2, 30);
      const inArea = 2 * r * r;
      const outArea = 4 * r * r;
      const correct = `㉠ $${inArea}$, ㉡ $${outArea}$`;
      const wrongs = [
        `㉠ $${r * r}$, ㉡ $${outArea}$`,
        `㉠ $${inArea}$, ㉡ $${2 * r * r + r}$`,
        `㉠ $${outArea}$, ㉡ $${inArea}$`,
        `㉠ $${r * r}$, ㉡ $${inArea}$`,
        `㉠ $${4 * r}$, ㉡ $${8 * r}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `원 안의 정사각형의 넓이와 원 밖의 정사각형의 넓이를 이용하여 원의 넓이를 어림하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$($㉠ $\\text{cm}^2) < ($원의 넓이$) < ($㉡ $\\text{cm}^2)$`,
        figure: {
          tool: 'drawCircleEstE229H',
          input: { mode: 'inOutSquare', rLabel: `${r} cm`, split: true }
        },
        choices,
        answer,
        solution: `(원 안의 정사각형의 넓이) $= ${2 * r} \\times ${r} \\div 2 \\times 2 = ${inArea}(\\text{cm}^2)$이고, (원 밖의 정사각형의 넓이) $= ${2 * r} \\times ${2 * r} = ${outArea}(\\text{cm}^2)$이므로 ㉠은 $${inArea}$, ㉡은 $${outArea}$이다.`
      };
    }
  });

  // 묶음 9 (번호 14, 15) - 단계 3: 원 밖과 안의 정사각형의 넓이를 이용하여 바르게 어림한 원의 넓이 고르기
  T.push({
    id: 'w63010',
    name: '정사각형의 넓이를 이용하여 바르게 어림한 원의 넓이 고르기',
    pages: [14, 15],
    level: 3,
    gen(R) {
      const r = R.int(3, 25);
      const inArea = 2 * r * r;
      const outArea = 4 * r * r;
      const midArea = 3 * r * r;
      const low1 = Math.max(1, inArea - r * r);
      const low2 = inArea;
      const high1 = outArea;
      const high2 = outArea + r * r;
      const correct = `$${midArea}\\text{ cm}^2$`;
      const wrongs = [
        `$${low1}\\text{ cm}^2$`,
        `$${low2}\\text{ cm}^2$`,
        `$${high1}\\text{ cm}^2$`,
        `$${high2}\\text{ cm}^2$`,
        `$${outArea + 2 * r * r}\\text{ cm}^2$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const split = R.pick([true, false]);
      return {
        question: `원 밖에 있는 정사각형의 넓이와 원 안에 있는 정사각형의 넓이를 이용하여 원의 넓이가 몇 $\\text{cm}^2$인지 어림하려고 합니다. 바르게 어림한 것을 고르세요.`,
        figure: {
          tool: 'drawCircleEstE229H',
          input: { mode: 'inOutSquare', rLabel: `${r} cm`, split }
        },
        choices,
        answer,
        solution: `(원 안의 정사각형의 넓이) $= ${inArea}\\text{ cm}^2$이고, (원 밖의 정사각형의 넓이) $= ${outArea}\\text{ cm}^2$이므로 원의 넓이는 $${inArea}\\text{ cm}^2$보다 크고 $${outArea}\\text{ cm}^2$보다 작다. 따라서 바르게 어림한 것은 $${midArea}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 10 (번호 16) - 단계 4: 원을 한없이 잘게 잘라 붙인 직사각형의 넓이로 원의 넓이 구하기
  T.push({
    id: 'w63011',
    name: '직사각형의 넓이를 이용하여 원의 넓이 구하기',
    pages: [16],
    level: 4,
    gen(R) {
      const r = R.int(3, 25);
      const pi = R.pick([3.14, 3.1, 3]);
      const area = round2(r * r * pi);
      const color = R.pick(COLORS);
      return {
        question: `원을 한없이 잘게 나누어 붙여 직사각형을 만들었습니다. 이 직사각형의 넓이를 이용하여 원의 넓이는 몇 $\\text{cm}^2$인지 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircleAreaEstE226H',
          input: { mode: 'rectCut', rLabel: `${r} cm`, color }
        },
        answer: area,
        solution: `직사각형의 가로는 $${r} \\times ${pi} = ${round2(r * pi)}(\\text{cm})$이고 세로는 $${r}\\text{ cm}$이므로 (원의 넓이) $= ${round2(r * pi)} \\times ${r} = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 11, 12 (번호 17, 18, 19, 20) - 단계 2: 반지름이 주어진 원의 넓이 구하기
  T.push({
    id: 'w63012',
    name: '반지름이 주어진 원의 넓이 구하기',
    pages: [17, 18, 19, 20],
    level: 2,
    gen(R) {
      const r = R.int(2, 30);
      const pi = R.pick([3.14, 3.1, 3]);
      const area = round2(r * r * pi);
      const color = R.pick(COLORS);
      const qMode = R.int(1, 2);
      const question = qMode === 1
        ? `원의 넓이를 구하세요. (원주율: $${pi}$)`
        : `원의 넓이는 몇 $\\text{cm}^2$인지 구하세요. (원주율: $${pi}$)`;
      return {
        question,
        figure: {
          tool: 'drawCircleBasicE229H',
          input: { mode: 'singleCircle', dimType: 'r', label: `${r} cm`, color }
        },
        answer: area,
        solution: `(원의 넓이) $= ($반지름$) \\times ($반지름$) \\times ($원주율$) = ${r} \\times ${r} \\times ${pi} = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 13 (번호 21) - 단계 4: 조건이 다르게 주어진 원 중 넓이가 가장 넓은 원 고르기
  T.push({
    id: 'w63013',
    name: '넓이가 가장 넓은 원 찾기',
    pages: [21],
    level: 4,
    gen(R) {
      const pi = R.pick([3.14, 3.1, 3]);
      const rPool = [];
      for (let i = 2; i <= 18; i++) rPool.push(i);
      const [r1, r2, r3, r4, r5] = R.sample(rPool, 5);
      const makeDesc = (r, type) => {
        if (type === 0) return `반지름이 $${r}\\text{ cm}$인 원`;
        if (type === 1) return `지름이 $${r * 2}\\text{ cm}$인 원`;
        if (type === 2) return `넓이가 $${round2(r * r * pi)}\\text{ cm}^2$인 원`;
        return `원주가 $${round2(2 * r * pi)}\\text{ cm}$인 원`;
      };
      const items = [
        { r: r1, text: makeDesc(r1, 1) },
        { r: r2, text: makeDesc(r2, 0) },
        { r: r3, text: makeDesc(r3, 2) },
        { r: r4, text: makeDesc(r4, 3) },
        { r: r5, text: makeDesc(r5, R.int(0, 2)) }
      ];
      items.sort((a, b) => b.r - a.r);
      const correct = items[0].text;
      const wrongs = items.slice(1).map(x => x.text);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `넓이가 가장 넓은 원을 고르세요. (원주율: $${pi}$)`,
        choices,
        answer,
        solution: `원의 반지름이 길수록 원의 넓이가 넓다. 반지름이 $${items[0].r}\\text{ cm}$일 때 넓이가 $${round2(items[0].r * items[0].r * pi)}\\text{ cm}^2$로 가장 넓다.`
      };
    }
  });

  // 묶음 14 (번호 22, 23) - 단계 3: 두 원의 그림을 보고 넓이가 더 넓은 원의 반지름이나 지름 비교하기
  T.push({
    id: 'w63014',
    name: '두 원의 넓이 비교하기',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const pi = R.pick([3.14, 3.1, 3]);
      const rA = R.int(3, 14);
      const rB = R.int(Math.ceil(rA * 1.25), Math.floor(rA * 2));
      const swap = R.int(0, 1) === 1;
      const nameA = swap ? '나' : '가';
      const nameB = swap ? '가' : '나';
      const typeA = R.pick(['r', 'd']);
      const typeB = 'd';
      const labelA = typeA === 'r' ? `${rA} cm` : `${rA * 2} cm`;
      const labelB = `${rB * 2} cm`;
      const areaA = round2(rA * rA * pi);
      const areaB = round2(rB * rB * pi);
      const biggerName = nameB;
      const biggerArea = areaB;
      const smallerName = nameA;
      const smallerArea = areaA;
      const diffArea = round2(Math.abs(areaA - areaB));

      const correct = `${biggerName}, $${biggerArea}\\text{ cm}^2$`;
      const wrongs = [
        `${smallerName}, $${smallerArea}\\text{ cm}^2$`,
        `${biggerName}, $${smallerArea}\\text{ cm}^2$`,
        `${smallerName}, $${biggerArea}\\text{ cm}^2$`,
        `${biggerName}, $${round2(rB * 2 * pi)}\\text{ cm}^2$`,
        `${smallerName}, $${diffArea}\\text{ cm}^2$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(COLORS);
      return {
        question: `두 원 가와 나 중에서 넓이가 더 넓은 원의 기호와 그 원의 넓이를 바르게 짝 지은 것을 고르세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircleBasicE226H',
          input: {
            mode: 'twoCircles',
            left: { type: typeA, label: labelA, tag: nameA },
            right: { type: typeB, label: labelB, tag: nameB },
            color
          }
        },
        choices,
        answer,
        solution: `${nameA}의 반지름은 $${rA}\\text{ cm}$이므로 넓이는 $${rA} \\times ${rA} \\times ${pi} = ${areaA}(\\text{cm}^2)$이고, ${nameB}의 반지름은 $${rB}\\text{ cm}$이므로 넓이는 $${rB} \\times ${rB} \\times ${pi} = ${areaB}(\\text{cm}^2)$이다. 따라서 넓이가 더 넓은 원은 ${biggerName}이고 넓이는 $${biggerArea}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 15 (번호 24) - 단계 4: 정사각형 모양 피자와 원 모양 피자의 넓이 비교하기
  T.push({
    id: 'w63015',
    name: '정사각형 모양 피자와 원 모양 피자의 넓이 비교하기',
    pages: [24],
    level: 4,
    gen(R) {
      const pi = R.pick([3.14, 3.1, 3]);
      let side = R.int(16, 36);
      let r = R.int(9, 20);
      while (side * side === round2(r * r * pi)) {
        r += 1;
      }
      const d = r * 2;
      const sqArea = side * side;
      const cirArea = round2(r * r * pi);
      const better = cirArea > sqArea ? '원 모양 피자' : '정사각형 모양 피자';
      const worse = cirArea > sqArea ? '정사각형 모양 피자' : '원 모양 피자';
      const diff = round2(Math.abs(cirArea - sqArea));

      const correct = `${better} ($${diff}\\text{ cm}^2$ 더 넓음)`;
      const wrongs = [
        `${worse} ($${diff}\\text{ cm}^2$ 더 넓음)`,
        `${better} ($${round2(Math.abs(4 * side - d * pi))}\\text{ cm}^2$ 더 넓음)`,
        `${worse} ($${round2(Math.abs(4 * side - d * pi))}\\text{ cm}^2$ 더 넓음)`,
        `${better} ($${round2(diff / 2)}\\text{ cm}^2$ 더 넓음)`,
        `${worse} ($${round2(diff * 2)}\\text{ cm}^2$ 더 넓음)`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `정사각형 모양 피자와 원 모양 피자 중 하나를 선택하려고 합니다. 두 피자의 가격이 같다면 어느 피자를 선택해야 몇 $\\text{cm}^2$만큼 더 이득이 되는지 고르세요. (단, 피자의 두께는 생각하지 않고, 원주율은 $${pi}$입니다.)`,
        figure: {
          tool: 'drawPizzaComparew630',
          input: { sqSide: `${side} cm`, cirDiam: `${d} cm` }
        },
        choices,
        answer,
        solution: `(정사각형 모양 피자의 넓이) $= ${side} \\times ${side} = ${sqArea}(\\text{cm}^2)$이고, (원 모양 피자의 넓이) $= ${r} \\times ${r} \\times ${pi} = ${cirArea}(\\text{cm}^2)$이다. 따라서 ${better}가 $${diff}\\text{ cm}^2$만큼 더 넓어 이득이다.`
      };
    }
  });

  // 묶음 16-1 (번호 25, 26) - 단계 4: 정사각형 안의 사분원의 넓이 구하기
  T.push({
    id: 'w63016',
    name: '색칠한 사분원의 넓이 구하기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const r = R.int(2, 20) * 2;
      const pi = R.pick([3.14, 3.1, 3]);
      const area = round2(r * r * pi / 4);
      const color = R.pick(COLORS);
      return {
        question: `색칠한 부분의 넓이는 몇 $\\text{cm}^2$인지 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircleShadedE229H',
          input: { mode: 'squareQuarter', sideLabel: `${r} cm`, color }
        },
        answer: area,
        solution: `색칠한 부분은 반지름이 $${r}\\text{ cm}$인 원의 넓이의 $\\frac{1}{4}$이므로 $${r} \\times ${r} \\times ${pi} \\div 4 = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 16-2 (번호 27, 28) - 단계 4: 정사각형 안의 두 반원의 넓이 합 구하기
  T.push({
    id: 'w63017',
    name: '정사각형 안의 두 반원의 넓이 합 구하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const r = R.int(2, 25);
      const side = r * 2;
      const pi = R.pick([3.14, 3.1, 3]);
      const area = round2(r * r * pi);
      const color = R.pick(COLORS);
      return {
        question: `색칠한 부분의 넓이는 몇 $\\text{cm}^2$인지 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircleShadedE226H',
          input: { mode: 'twoSemiSq', sideLabel: `${side} cm`, color }
        },
        answer: area,
        solution: `색칠한 두 반원을 합치면 지름이 $${side}\\text{ cm}$(반지름 $${r}\\text{ cm}$)인 원 한 개와 같으므로 넓이는 $${r} \\times ${r} \\times ${pi} = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 18 (번호 31, 32) - 단계 2: 지름이 주어진 원의 원주 구하기
  T.push({
    id: 'w63018',
    name: '지름으로 원주 구하기',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const d = R.int(3, 45);
      const pi = R.pick([3.14, 3.1, 3]);
      const circ = round2(d * pi);
      const color = R.pick(COLORS);
      const isMc = R.int(1, 2) === 1;
      if (isMc) {
        const r = d / 2;
        const correct = `$${circ}\\text{ cm}$`;
        const wrongs = [
          `$${round2(r * pi)}\\text{ cm}$`,
          `$${round2(d * 2 * pi)}\\text{ cm}$`,
          `$${round2(r * r * pi)}\\text{ cm}$`,
          `$${d}\\text{ cm}$`,
          `$${round2(d * pi + 10)}\\text{ cm}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `원의 원주는 몇 $\\text{cm}$인지 고르세요. (원주율: $${pi}$)`,
          figure: {
            tool: 'drawCircleBasicE226H',
            input: { mode: 'single', dimType: 'd', dLabel: `${d} cm`, color }
          },
          choices,
          answer,
          solution: `(원주) $= ($지름$) \\times ($원주율$) = ${d} \\times ${pi} = ${circ}(\\text{cm})$이다.`
        };
      }
      return {
        question: `원의 원주는 몇 $\\text{cm}$인지 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircleBasicE226H',
          input: { mode: 'single', dimType: 'd', dLabel: `${d} cm`, color }
        },
        answer: circ,
        solution: `(원주) $= ($지름$) \\times ($원주율$) = ${d} \\times ${pi} = ${circ}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 19 (번호 33, 34) - 단계 3: 원주와 원주율이 주어졌을 때 원의 지름 구하기
  T.push({
    id: 'w63019',
    name: '원주를 이용하여 지름 구하기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const d = R.int(3, 45);
      const pi = R.pick([3.14, 3.1, 3]);
      const circ = round2(d * pi);
      const color = R.pick(COLORS);
      const showPiInBox = R.pick([true, false]);
      const infoBox = showPiInBox
        ? [`원주 : ${circ} cm`, `원주율 : ${pi}`]
        : [`원주 : ${circ} cm`];
      const question = showPiInBox
        ? `원의 지름은 몇 $\\text{cm}$인지 구하세요.`
        : `원의 지름은 몇 $\\text{cm}$인지 구하세요. (원주율: $${pi}$)`;
      return {
        question,
        figure: {
          tool: 'drawCircleBasicE226H',
          input: { mode: 'single', dimType: 'd', dLabel: '', infoBox, color }
        },
        answer: d,
        solution: `(지름) $= ($원주$) \\div ($원주율$) = ${circ} \\div ${pi} = ${d}(\\text{cm})$이다.`
      };
    }
  });

  return {
    unit: 'w630',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w630',e)}}
