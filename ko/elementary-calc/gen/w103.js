// ---- w103
if(!CALLS['w103']){CALLS['w103']=1;try{
/**
 * drawDominoEqw103(input) : 도미노 점(또는 보기 상자 포함)과 덧셈·뺄셈식을 그린다.
 * input: {
 *   mode: 'add' | 'subExample',
 *   left: number, right: number,
 *   eq: string[], // 예: ['4', '+', '㉠', '=', '㉡'] 또는 ['㉠', '−', '㉡', '=', '㉢']
 *   exampleLeft?: number, exampleRight?: number, exampleText?: string
 * }
 */
function drawDominoEqw103(input) {
  const mode = input.mode || 'add';
  const left = input.left || 0;
  const right = input.right || 0;
  const eq = input.eq || [];

  function pipCoords(n, x0, y0, size) {
    const cx = x0 + size / 2, cy = y0 + size / 2;
    const d = size * 0.26;
    const L = cx - d, R = cx + d, T = cy - d, B = cy + d;
    if (n === 0) return [];
    if (n === 1) return [[cx, cy]];
    if (n === 2) return [[L, T], [R, B]];
    if (n === 3) return [[L, T], [cx, cy], [R, B]];
    if (n === 4) return [[L, T], [R, T], [L, B], [R, B]];
    if (n === 5) return [[L, T], [R, T], [cx, cy], [L, B], [R, B]];
    return [[L, T], [R, T], [L, cy], [R, cy], [L, B], [R, B]];
  }

  function renderDomino(x, y, size, n1, n2, fill) {
    let s = `<rect x="${x}" y="${y}" width="${size * 2}" height="${size}" rx="6" fill="${fill}" stroke="#176E5C" stroke-width="2.2"/>`;
    s += `<line x1="${x + size}" y1="${y}" x2="${x + size}" y2="${y + size}" stroke="#176E5C" stroke-width="2"/>`;
    for (const [px, py] of pipCoords(n1, x, y, size)) {
      s += `<circle cx="${px}" cy="${py}" r="4.5" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.2"/>`;
    }
    for (const [px, py] of pipCoords(n2, x + size, y, size)) {
      s += `<circle cx="${px}" cy="${py}" r="4.5" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.2"/>`;
    }
    return s;
  }

  function renderEq(cx, y, tokens) {
    const step = 36;
    const startX = cx - ((tokens.length - 1) * step) / 2;
    let s = '';
    tokens.forEach((tk, i) => {
      const tx = startX + i * step;
      if (/^[㉠㉡㉢㉣□]$/.test(tk)) {
        s += `<rect x="${tx - 15}" y="${y - 16}" width="30" height="30" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
        if (tk !== '□') {
          s += `<text x="${tx}" y="${y + 5}" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${tk}</text>`;
        }
      } else {
        s += `<text x="${tx}" y="${y + 6}" font-size="20" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${tk}</text>`;
      }
    });
    return s;
  }

  if (mode === 'subExample') {
    const W = 320, H = 220;
    const exL = input.exampleLeft !== undefined ? input.exampleLeft : 3;
    const exR = input.exampleRight !== undefined ? input.exampleRight : 0;
    const exText = input.exampleText || `${exL} − ${exR} = ${exL - exR}`;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect x="16" y="14" width="288" height="84" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    svg += `<rect x="28" y="6" width="54" height="20" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
    svg += `<text x="55" y="21" font-size="13" font-weight="bold" fill="#1B3A5B" text-anchor="middle">&lt;보기&gt;</text>`;
    svg += renderDomino(34, 32, 52, exL, exR, '#AEDDCF');
    svg += `<text x="160" y="64" font-size="18" font-weight="bold" fill="#ED764B" text-anchor="middle">⇨</text>`;
    svg += `<text x="232" y="64" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${exText}</text>`;
    svg += renderDomino(104, 112, 56, left, right, '#AEDDCF');
    svg += renderEq(160, 194, eq);
    svg += `</svg>`;
    return svg;
  }

  const W = 260, H = 140;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += renderDomino(70, 16, 60, left, right, '#AEDDCF');
  svg += renderEq(130, 110, eq);
  svg += `</svg>`;
  return svg;
}

/**
 * drawSubReadWritew103(input) : 동물/곤충 그림과 뺄셈식 [쓰기], [읽기] 빈칸을 그린다.
 * input: {
 *   kind: '새' | '벌' | '나비',
 *   stay: number, leave: number,
 *   writeEq: string[], // 길이 5, 예: ['7', '−', '㉠', '=', '㉡']
 *   readA: number, readB: number,
 *   b1: string, b2: string, b3: string, b4: string // ㉢, ㉣, ㉤, ㉥
 * }
 */
function drawSubReadWritew103(input) {
  const W = 330, H = 220;
  const kind = input.kind || '새';
  const stay = input.stay || 3;
  const leave = input.leave || 4;
  const writeEq = input.writeEq || ['7', '−', '㉠', '=', '㉡'];
  const readA = input.readA || 7;
  const readB = input.readB || 4;

  function drawCreature(x, y, fly) {
    if (kind === '벌') {
      return `<g transform="translate(${x},${y})">
        <ellipse cx="0" cy="-7" rx="5" ry="7" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.2"/>
        <ellipse cx="0" cy="0" rx="10" ry="7" fill="#F6C945" stroke="#1B3A5B" stroke-width="1.5"/>
        <line x1="-3" y1="-6" x2="-3" y2="6" stroke="#1B3A5B" stroke-width="2"/>
        <line x1="3" y1="-6" x2="3" y2="6" stroke="#1B3A5B" stroke-width="2"/>
        <circle cx="${fly ? 6 : -6}" cy="-1" r="1.3" fill="#1B3A5B"/>
      </g>`;
    }
    if (kind === '나비') {
      return `<g transform="translate(${x},${y})">
        <circle cx="-6" cy="-4" r="6" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.3"/>
        <circle cx="6" cy="-4" r="6" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.3"/>
        <circle cx="-5" cy="4" r="5" fill="#F6C945" stroke="#1B3A5B" stroke-width="1.3"/>
        <circle cx="5" cy="4" r="5" fill="#F6C945" stroke="#1B3A5B" stroke-width="1.3"/>
        <line x1="0" y1="-8" x2="0" y2="8" stroke="#1B3A5B" stroke-width="2.2"/>
      </g>`;
    }
    return `<g transform="translate(${x},${y})">
      <circle cx="0" cy="0" r="8" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.4"/>
      <circle cx="${fly ? 6 : -5}" cy="-5" r="5.5" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.4"/>
      <polygon points="${fly ? '11,-5 16,-3 11,-1' : '-10,-5 -15,-3 -10,-1'}" fill="#F6C945" stroke="#1B3A5B" stroke-width="1"/>
      <circle cx="${fly ? 7 : -6}" cy="-6" r="1.2" fill="#1B3A5B"/>
    </g>`;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="12" y="10" width="306" height="82" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  svg += `<line x1="20" y1="74" x2="175" y2="74" stroke="#176E5C" stroke-width="3" stroke-linecap="round"/>`;

  for (let i = 0; i < stay; i++) {
    const cx = 36 + i * 26;
    svg += drawCreature(cx, 62, false);
  }
  for (let j = 0; j < leave; j++) {
    const cx = 185 + (j % 3) * 40;
    const cy = 32 + Math.floor(j / 3) * 28;
    svg += drawCreature(cx, cy, true);
  }

  function boxOrText(x, y, tk, w) {
    const bw = w || 28;
    if (/^[㉠㉡㉢㉣㉤㉥□]$/.test(tk)) {
      let r = `<rect x="${x - bw / 2}" y="${y - 14}" width="${bw}" height="26" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
      if (tk !== '□') {
        r += `<text x="${x}" y="${y + 5}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${tk}</text>`;
      }
      return r;
    }
    return `<text x="${x}" y="${y + 5}" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${tk}</text>`;
  }

  svg += `<text x="16" y="122" font-size="15" font-weight="bold" fill="#176E5C">[쓰기]</text>`;
  writeEq.forEach((tk, i) => {
    svg += boxOrText(84 + i * 32, 117, tk, 28);
  });

  svg += `<text x="16" y="162" font-size="15" font-weight="bold" fill="#176E5C">[읽기]</text>`;
  svg += `<text x="68" y="162" font-size="15" font-weight="bold" fill="#1B3A5B">· ${readA}</text>`;
  svg += boxOrText(114, 157, input.b1 || '㉢', 40);
  svg += `<text x="155" y="162" font-size="15" font-weight="bold" fill="#1B3A5B">${readB}${[2, 4, 5, 9].includes(readB) ? '는' : '은'}</text>`;
  svg += boxOrText(192, 157, input.b2 || '㉣', 28);
  svg += `<text x="255" y="162" font-size="15" font-weight="bold" fill="#1B3A5B">[과와] 같습니다.</text>`.replace('[과와]', [2, 4, 5, 9].includes(readA - readB) ? '와' : '과');

  const josaB = [2, 4, 5, 9].includes(readA) ? '와' : '과';
  svg += `<text x="68" y="198" font-size="15" font-weight="bold" fill="#1B3A5B">· ${readA}${josaB} ${readB}의</text>`;
  svg += boxOrText(162, 193, input.b3 || '㉤', 34);
  svg += `<text x="190" y="198" font-size="15" font-weight="bold" fill="#1B3A5B">는</text>`;
  svg += boxOrText(218, 193, input.b4 || '㉥', 28);
  svg += `<text x="260" y="198" font-size="15" font-weight="bold" fill="#1B3A5B">입니다.</text>`;

  svg += `</svg>`;
  return svg;
}

/**
 * drawPairBeadSubw103(input) : 위쪽 두 종류 물건 1:1 짝짓기 + 아래쪽 두 줄 구슬과 뺄셈식을 그린다.
 * input: {
 *   topKind: '나비'|'강아지'|'벌'|'사과',
 *   botKind: '꽃'|'고양이'|'연필'|'귤',
 *   topCount: number, botCount: number,
 *   eq: string[] // 예: ['7', '−', '㉠', '=', '㉡']
 * }
 */
function drawPairBeadSubw103(input) {
  const W = 310, H = 225;
  const topCount = input.topCount || 6;
  const botCount = input.botCount || 4;
  const topKind = input.topKind || '나비';
  const botKind = input.botKind || '꽃';
  const eq = input.eq || [String(topCount), '−', '㉠', '=', '㉡'];

  function drawIcon(kind, x, y) {
    if (kind === '나비') {
      return `<g transform="translate(${x},${y})">
        <circle cx="-5" cy="-3" r="5" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/>
        <circle cx="5" cy="-3" r="5" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/>
        <circle cx="-4" cy="4" r="4" fill="#F6C945" stroke="#1B3A5B" stroke-width="1.2"/>
        <circle cx="4" cy="4" r="4" fill="#F6C945" stroke="#1B3A5B" stroke-width="1.2"/>
        <line x1="0" y1="-7" x2="0" y2="7" stroke="#1B3A5B" stroke-width="2"/>
      </g>`;
    }
    if (kind === '꽃') {
      return `<g transform="translate(${x},${y})">
        <line x1="0" y1="2" x2="0" y2="11" stroke="#176E5C" stroke-width="2.2"/>
        <path d="M-6,2 Q-6,-7 -3,-3 Q0,-8 3,-3 Q6,-7 6,2 Z" fill="#E2553A" stroke="#1B3A5B" stroke-width="1.2"/>
      </g>`;
    }
    if (kind === '강아지') {
      return `<g transform="translate(${x},${y})">
        <ellipse cx="-6" cy="-3" rx="3" ry="5" fill="#C68B59" stroke="#1B3A5B" stroke-width="1.2"/>
        <ellipse cx="6" cy="-3" rx="3" ry="5" fill="#C68B59" stroke="#1B3A5B" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="7" fill="#E6B88A" stroke="#1B3A5B" stroke-width="1.3"/>
        <circle cx="-2.5" cy="-1" r="1.2" fill="#1B3A5B"/>
        <circle cx="2.5" cy="-1" r="1.2" fill="#1B3A5B"/>
        <circle cx="0" cy="2" r="1.5" fill="#1B3A5B"/>
      </g>`;
    }
    if (kind === '고양이') {
      return `<g transform="translate(${x},${y})">
        <polygon points="-7,-2 -5,-9 -1,-5" fill="#F6C945" stroke="#1B3A5B" stroke-width="1.2"/>
        <polygon points="7,-2 5,-9 1,-5" fill="#F6C945" stroke="#1B3A5B" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="7" fill="#F6C945" stroke="#1B3A5B" stroke-width="1.3"/>
        <circle cx="-2.5" cy="-1" r="1.2" fill="#1B3A5B"/>
        <circle cx="2.5" cy="-1" r="1.2" fill="#1B3A5B"/>
      </g>`;
    }
    if (kind === '사과') {
      return `<g transform="translate(${x},${y})">
        <circle cx="0" cy="1" r="7" fill="#E2553A" stroke="#1B3A5B" stroke-width="1.2"/>
        <line x1="0" y1="-6" x2="2" y2="-9" stroke="#176E5C" stroke-width="1.8"/>
      </g>`;
    }
    return `<g transform="translate(${x},${y})">
      <circle cx="0" cy="1" r="7" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/>
      <circle cx="0" cy="-6" r="2" fill="#176E5C"/>
    </g>`;
  }

  const step = Math.min(34, Math.floor(240 / Math.max(topCount, 1)));
  const startX = 155 - ((topCount - 1) * step) / 2;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="16" y="10" width="278" height="82" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  for (let i = 0; i < topCount; i++) {
    const cx = startX + i * step;
    svg += drawIcon(topKind, cx, 30);
    if (i < botCount) {
      svg += `<line x1="${cx}" y1="41" x2="${cx}" y2="57" stroke="#E2553A" stroke-width="1.8" stroke-dasharray="3,2"/>`;
      svg += drawIcon(botKind, cx, 70);
    }
  }

  svg += `<rect x="16" y="100" width="278" height="72" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  for (let i = 0; i < topCount; i++) {
    const cx = startX + i * step;
    svg += `<circle cx="${cx}" cy="119" r="8" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
    if (i < botCount) {
      svg += `<line x1="${cx}" y1="128" x2="${cx}" y2="143" stroke="#E2553A" stroke-width="1.8"/>`;
      svg += `<circle cx="${cx}" cy="152" r="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    }
  }

  const eqStep = 34;
  const eqStart = 155 - ((eq.length - 1) * eqStep) / 2;
  eq.forEach((tk, i) => {
    const tx = eqStart + i * eqStep;
    if (/^[㉠㉡㉢□]$/.test(tk)) {
      svg += `<rect x="${tx - 14}" y="184" width="28" height="28" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
      if (tk !== '□') {
        svg += `<text x="${tx}" y="204" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${tk}</text>`;
      }
    } else {
      svg += `<text x="${tx}" y="205" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${tk}</text>`;
    }
  });

  svg += `</svg>`;
  return svg;
}

/**
 * drawOpCircleBoxw103(input) : 상자 안에 'a ○ b = c' 모양의 연산 기호 빈칸 식을 그린다.
 * input: { a: number, b: number, c: number }
 */
function drawOpCircleBoxw103(input) {
  const W = 250, H = 84;
  const a = input.a !== undefined ? input.a : 5;
  const b = input.b !== undefined ? input.b : 5;
  const c = input.c !== undefined ? input.c : 0;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="15" y="12" width="220" height="60" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  svg += `<text x="62" y="50" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
  svg += `<circle cx="98" cy="42" r="14" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  svg += `<text x="134" y="50" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;
  svg += `<text x="162" y="50" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>`;
  svg += `<text x="190" y="50" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${c}</text>`;
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawDominoEqw103,
  drawSubReadWritew103,
  drawPairBeadSubw103,
  drawOpCircleBoxw103
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 2단계: 그림을 보고 알맞은 덧셈식 고르기
  T.push({
    id: 'w10301',
    name: '그림을 보고 알맞은 덧셈식 고르기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const a = R.int(1, 5);
      const b = R.int(1, Math.min(6, 9 - a));
      const sum = a + b;
      const mode = R.pick(['tray', 'animals']);
      let figure;
      if (mode === 'tray') {
        const kind = R.pick(['밤', '사과', '귤']);
        figure = {
          tool: 'drawCompareMatchE07H',
          input: { mode: 'trayPlates', kind, left: a, right: b }
        };
      } else {
        const pair = R.pick([
          ['오리', '닭'],
          ['강아지', '고양이'],
          ['토끼', '다람쥐']
        ]);
        figure = {
          tool: 'drawSceneStoryE05H',
          input: { mode: 'meadowAnimals', kind1: pair[0], count1: a, kind2: pair[1], count2: b }
        };
      }
      const correct = `$${a}+${b}=${sum}$`;
      const wrongs = [
        `$${a}+${b}=${sum + 1}$`,
        `$${a}+${b + 1}=${sum + 1}$`,
        `$${a + 1}+${b}=${sum + 1}$`,
        `$${b}+${a}=${sum > 2 ? sum - 1 : sum + 2}$`,
        `$${Math.max(1, a - 1)}+${b}=${Math.max(1, a - 1) + b}$`,
        `$${a}+${Math.max(1, b - 1)}=${a + Math.max(1, b - 1)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 알맞은 덧셈식을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `왼쪽에 $${a}$개, 오른쪽에 $${b}$개가 있으므로 덧셈식으로 나타내면 $${a}+${b}=${sum}$이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 2단계: 도미노 그림을 보고 덧셈식 완성하기
  T.push({
    id: 'w10302',
    name: '도미노를 보고 덧셈식 쓰기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const a = R.int(1, 5);
      const b = R.int(1, Math.min(6, 9 - a));
      const sum = a + b;
      const figure = {
        tool: 'drawDominoEqw103',
        input: {
          mode: 'add',
          left: a,
          right: b,
          eq: [String(a), '+', '㉠', '=', '㉡']
        }
      };
      const correct = `㉠ $${b}$, ㉡ $${sum}$`;
      const wrongs = [
        `㉠ $${b}$, ㉡ $${sum + 1}$`,
        `㉠ $${a}$, ㉡ $${sum}$`,
        `㉠ $${b + 1}$, ㉡ $${sum + 1}$`,
        `㉠ $${Math.max(1, b - 1)}$, ㉡ $${sum}$`,
        `㉠ $${b}$, ㉡ $${Math.max(2, sum - 1)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `왼쪽의 점 $${a}$개와 오른쪽의 점 $${b}$개를 더하면 $${a}+${b}=${sum}$이므로 ㉠은 $${b}$, ㉡은 $${sum}$이다.`
      };
    }
  });

  // 묶음 3 (번호 5, 6) - 3단계: 합이 같은 덧셈식 찾기 (교환법칙)
  T.push({
    id: 'w10303',
    name: '합이 같은 덧셈식 고르기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const a = R.int(1, 7);
      let b = R.int(1, 9 - a);
      if (a === b) b = a === 1 ? 2 : a - 1;
      const sum = a + b;
      const figure = {
        tool: 'drawEquationE07H',
        input: { mode: 'singleEq', text: `${a} + ${b}` }
      };
      const correct = `$${b}+${a}$`;
      const wrongs = [];
      for (let x = 1; x <= 7; x++) {
        for (let y = 1; y <= 9 - x; y++) {
          if (x + y !== sum) wrongs.push(`$${x}+${y}$`);
        }
      }
      const ch = H.choices(R, correct, R.sample(wrongs, 6));
      return {
        question: '다음 덧셈식과 합이 같은 덧셈식을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}+${b}=${sum}$이고, 두 수를 바꾸어 더해도 합이 같으므로 $${b}+${a}=${sum}$이다.`
      };
    }
  });

  // 묶음 4 (번호 7) - 3단계: 이야기 그림에 알맞은 덧셈식과 합 찾기
  T.push({
    id: 'w10304',
    name: '그림에 알맞은 덧셈식과 합 찾기',
    pages: [7],
    level: 3,
    gen(R) {
      let a1 = R.int(2, 4), b1 = R.int(1, 4);
      let a2 = R.int(4, 6), b2 = R.int(1, 9 - a2);
      if (a1 + b1 === a2 + b2) b2 = b2 === 1 ? 2 : b2 - 1;
      const askFirst = R.int(0, 1) === 0;
      const figure = {
        tool: 'drawSceneE07H',
        input: {
          mode: 'bikeAndBench',
          bikes2: a1,
          bikes3: b1,
          seated: a2,
          standing: b2,
          ga: `${a2} + ${b2} = ㉠`,
          na: `${a1} + ${b1} = ㉡`
        }
      };
      const targetLabel = askFirst ? '(1)' : '(2)';
      const correctCode = askFirst ? '나' : '가';
      const blankSym = askFirst ? '㉡' : '㉠';
      const ansVal = askFirst ? a1 + b1 : a2 + b2;
      const otherVal = askFirst ? a2 + b2 : a1 + b1;

      const correct = `${correctCode}, $${ansVal}$`;
      const wrongs = [
        `${correctCode === '가' ? '나' : '가'}, $${ansVal}$`,
        `${correctCode === '가' ? '나' : '가'}, $${otherVal}$`,
        `${correctCode}, $${ansVal + 1}$`,
        `${correctCode}, $${Math.max(2, ansVal - 1)}$`,
        `${correctCode === '가' ? '나' : '가'}, $${ansVal + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림 ${targetLabel}에 알맞은 덧셈식의 기호와 ${blankSym}에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: askFirst
          ? `그림 (1)은 두발자전거 $${a1}$대와 세발자전거 $${b1}$대이므로 식은 나($${a1}+${b1}=${a1 + b1}$)이고, ㉡은 $${a1 + b1}$이다.`
          : `그림 (2)는 의자에 앉은 어린이 $${a2}$명과 서 있는 어린이 $${b2}$명이므로 식은 가($${a2}+${b2}=${a2 + b2}$)이고, ㉠은 $${a2 + b2}$이다.`
      };
    }
  });

  // 묶음 5 (번호 8) - 2단계: 덧셈식을 계산하고 알맞은 그림 찾기
  T.push({
    id: 'w10305',
    name: '덧셈식을 계산하고 알맞은 그림 고르기',
    pages: [8],
    level: 2,
    gen(R) {
      const a = R.int(2, 6);
      const b = R.int(1, 9 - a);
      const sum = a + b;
      let a2 = R.int(2, 6);
      let b2 = R.int(1, 9 - a2);
      if (a2 === a && b2 === b) b2 = b2 < 9 - a2 ? b2 + 1 : Math.max(1, b2 - 1);
      if (a2 === a && b2 === b) a2 = a2 === 2 ? 3 : 2;

      const gaCorrect = R.int(0, 1) === 0;
      const s1 = gaCorrect ? { label: '가', type: 'cows', a, b } : { label: '가', type: 'cows', a: a2, b: b2 };
      const s2 = gaCorrect ? { label: '나', type: 'giraffes', a: a2, b: b2 } : { label: '나', type: 'giraffes', a, b };

      const figure = {
        tool: 'drawSceneStoryE05H',
        input: {
          mode: 'compareScenes',
          s1,
          s2,
          exprs: [{ label: '식', text: `${a} + ${b} = ㉠` }]
        }
      };
      const ansCode = gaCorrect ? '가' : '나';
      const wrongCode = gaCorrect ? '나' : '가';
      const correct = `㉠ $${sum}$, ${ansCode}`;
      const wrongs = [
        `㉠ $${sum}$, ${wrongCode}`,
        `㉠ $${a2 + b2 !== sum ? a2 + b2 : sum + 1}$, ${wrongCode}`,
        `㉠ $${sum + 1}$, ${ansCode}`,
        `㉠ $${Math.max(2, sum - 1)}$, ${ansCode}`,
        `㉠ $${sum + 1}$, ${wrongCode}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '덧셈식의 ㉠에 알맞은 수와 덧셈식에 알맞은 그림의 기호를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}+${b}=${sum}$이므로 ㉠은 $${sum}$이고, 왼쪽에 $${a}$마리, 오른쪽에 $${b}$마리가 있는 그림은 ${ansCode}이다.`
      };
    }
  });

  // 묶음 6 (번호 9, 10) - 3단계: 합이 같은 덧셈식 고르기 (규칙/모둠)
  T.push({
    id: 'w10306',
    name: '빈칸에 알맞은 합이 같은 덧셈식 고르기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const sum = R.int(6, 9);
      const allPairs = [];
      for (let a = 1; a < sum; a++) {
        allPairs.push([a, sum - a]);
      }
      const picked = R.sample(allPairs, 4);
      const shown = picked.slice(0, 3);
      const ansPair = picked[3];

      const useAnimal = R.int(0, 1) === 0;
      let figure;
      if (useAnimal) {
        figure = {
          tool: 'drawSceneE07H',
          input: {
            mode: 'animalSpeech',
            items: [
              { animal: '호랑이', expr: `${shown[0][0]}+${shown[0][1]}` },
              { animal: '토끼', expr: `${shown[1][0]}+${shown[1][1]}` },
              { animal: '닭', expr: `${shown[2][0]}+${shown[2][1]}` },
              { animal: '돼지', expr: '□' }
            ]
          }
        };
      } else {
        const names = R.sample(['재영', '서현', '준석', '해승', '민아', '도윤'], 4);
        figure = {
          tool: 'drawMatchGridE22H',
          input: {
            mode: 'table',
            headers: names,
            rows: [[`${shown[0][0]}+${shown[0][1]}`, `${shown[1][0]}+${shown[1][1]}`, `${shown[2][0]}+${shown[2][1]}`, '□']]
          }
        };
      }

      const correct = `$${ansPair[0]}+${ansPair[1]}$`;
      const wrongs = [];
      for (let x = 1; x <= 7; x++) {
        for (let y = 1; y <= 9 - x; y++) {
          if (x + y !== sum) wrongs.push(`$${x}+${y}$`);
        }
      }
      const ch = H.choices(R, correct, R.sample(wrongs, 6));
      return {
        question: '합이 같은 덧셈식을 쓰려고 합니다. 빈칸에 알맞은 덧셈식을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 덧셈식의 합이 모두 $${sum}$이므로 빈칸에 알맞은 합이 $${sum}$인 덧셈식은 $${ansPair[0]}+${ansPair[1]}$이다.`
      };
    }
  });

  // 묶음 7 (번호 11, 12) - 3단계: 그림에 알맞은 뺄셈식 고르기
  T.push({
    id: 'w10307',
    name: '이야기 그림에 알맞은 뺄셈식 고르기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      let dogs = R.int(3, 5), cats = R.int(1, dogs - 1);
      let sheepTotal = R.int(5, 8), sheepOut = R.int(1, 3);
      if (dogs === sheepTotal && cats === sheepOut) sheepTotal = sheepTotal < 8 ? sheepTotal + 1 : sheepTotal - 1;
      const sheepIn = sheepTotal - sheepOut;

      const figure = {
        tool: 'drawSceneE07H',
        input: {
          mode: 'petAndSheep',
          dogs,
          cats,
          sheepIn,
          sheepOut
        }
      };

      const askFirst = R.int(0, 1) === 0;
      const total = askFirst ? dogs : sheepTotal;
      const sub = askFirst ? cats : sheepOut;
      const diff = total - sub;

      const correct = `$${total}-${sub}=${diff}$`;
      const wrongs = [
        `$${total}-${diff}=${sub}$`,
        `$${total + 1}-${sub}=${diff + 1}$`,
        `$${total}-${sub}=${diff + 1}$`,
        `$${askFirst ? sheepTotal : dogs}-${askFirst ? sheepOut : cats}=${askFirst ? sheepIn : dogs - cats}$`,
        `$${total}+${sub}=${total + sub}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: askFirst
          ? '왼쪽 그림에서 강아지가 고양이보다 몇 마리 더 많은지 나타낸 뺄셈식을 고르세요.'
          : '오른쪽 그림에서 울타리 안에 남은 양은 몇 마리인지 나타낸 뺄셈식을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: askFirst
          ? `강아지 $${dogs}$마리와 고양이 $${cats}$마리를 하나씩 짝 지어 빼면 $${dogs}-${cats}=${diff}$이다.`
          : `처음 양 $${sheepTotal}$마리에서 울타리 밖으로 나간 $${sheepOut}$마리를 빼면 $${sheepTotal}-${sheepOut}=${diff}$이다.`
      };
    }
  });

  // 묶음 8, 16 (번호 13, 27, 28, 29, 30) - 3단계: 먹거나 터진 물건 그림을 보고 뺄셈식 완성하기
  T.push({
    id: 'w10308',
    name: '덜어내기 그림을 보고 뺄셈식 완성하기',
    pages: [13, 27, 28, 29, 30],
    level: 3,
    gen(R) {
      const total = R.int(5, 9);
      const sub = R.int(1, total - 2);
      const left = total - sub;
      const type = R.pick(['빵', '풍선']);
      let figure, descText;
      if (type === '빵') {
        figure = {
          tool: 'drawSceneStoryE05H',
          input: { mode: 'eatenItems', kind: '빵', left, eaten: sub }
        };
        descText = `빵 $${sub}$개를 먹었습니다.`;
      } else {
        figure = {
          tool: 'drawSceneE13H',
          input: { mode: 'poppedBalloons', left, popped: sub }
        };
        descText = `풍선 $${sub}$개가 터졌습니다.`;
      }

      const correct = `㉠ $${total}$, ㉡ $${left}$`;
      const wrongs = [
        `㉠ $${left}$, ㉡ $${total}$`,
        `㉠ $${total}$, ㉡ $${sub}$`,
        `㉠ $${total - 1}$, ㉡ $${left - 1 > 0 ? left - 1 : left + 1}$`,
        `㉠ $${total + 1}$, ㉡ $${left}$`,
        `㉠ $${left}$, ㉡ $${sub}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 뺄셈식의 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(${descText})\n㉠ $-$ $${sub}$ $=$ ㉡`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `처음에 있던 $${total}$개에서 $${sub}$개를 빼면 $${left}$개가 남으므로 $${total}-${sub}=${left}$이다. 따라서 ㉠은 $${total}$, ㉡은 $${left}$이다.`
      };
    }
  });

  // 묶음 9 (번호 14) - 4단계: 마신 주스 컵 그림을 보고 뺄셈식 완성하기
  T.push({
    id: 'w10309',
    name: '주스 컵 그림을 보고 뺄셈식 완성하기',
    pages: [14],
    level: 4,
    gen(R) {
      const total = R.int(5, 9);
      const empty = R.int(1, total - 2);
      const full = total - empty;
      const figure = {
        tool: 'drawSceneE07H',
        input: {
          mode: 'juiceCups',
          full,
          empty,
          text: `주스 ${empty}컵을 마셨습니다.`,
          eq: ['㉠', '−', String(empty), '=', '㉡']
        }
      };
      const correct = `㉠ $${total}$, ㉡ $${full}$`;
      const wrongs = [
        `㉠ $${full}$, ㉡ $${total}$`,
        `㉠ $${total}$, ㉡ $${empty}$`,
        `㉠ $${total + 1}$, ㉡ $${full + 1}$`,
        `㉠ $${total - 1}$, ㉡ $${full}$`,
        `㉠ $${full}$, ㉡ $${empty}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 보고 뺄셈식의 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `주스 $${total}$컵 중에서 $${empty}$컵을 마셔서 $${full}$컵이 남았으므로 $${total}-${empty}=${full}$이다. 따라서 ㉠은 $${total}$, ㉡은 $${full}$이다.`
      };
    }
  });

  // 묶음 10 (번호 15, 16) - 3단계: 그림에 알맞은 뺄셈식을 쓰고 읽기
  T.push({
    id: 'w10310',
    name: '그림에 알맞은 뺄셈식을 쓰고 읽기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const total = R.int(5, 9);
      const leave = R.int(1, total - 2);
      const stay = total - leave;
      const kind = R.pick(['새', '벌', '나비']);
      const hideTotal = R.int(0, 1) === 0;
      const writeEq = hideTotal
        ? ['㉠', '−', String(leave), '=', '㉡']
        : [String(total), '−', '㉠', '=', '㉡'];

      const figure = {
        tool: 'drawSubReadWritew103',
        input: {
          kind,
          stay,
          leave,
          writeEq,
          readA: total,
          readB: leave,
          b1: '㉢',
          b2: '㉣',
          b3: '㉤',
          b4: '㉥'
        }
      };

      const v1 = hideTotal ? total : leave;
      const v2 = stay;
      const correct = `㉠ $${v1}$, ㉡ $${v2}$, ㉢ 빼기, ㉣ $${stay}$, ㉤ 차, ㉥ $${stay}$`;
      const wrongs = [
        `㉠ $${v2}$, ㉡ $${v1}$, ㉢ 빼기, ㉣ $${stay}$, ㉤ 차, ㉥ $${stay}$`,
        `㉠ $${v1}$, ㉡ $${v2}$, ㉢ 더하기, ㉣ $${stay}$, ㉤ 합, ㉥ $${stay}$`,
        `㉠ $${v1}$, ㉡ $${v2}$, ㉢ 빼기, ㉣ $${leave}$, ㉤ 차, ㉥ $${leave}$`,
        `㉠ $${v1 + 1}$, ㉡ $${v2}$, ㉢ 빼기, ㉣ $${stay}$, ㉤ 차, ㉥ $${stay}$`,
        `㉠ $${v1}$, ㉡ $${v2 + 1}$, ㉢ 빼기, ㉣ $${stay + 1}$, ㉤ 차, ㉥ $${stay + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림에 알맞은 뺄셈식을 쓰고 읽으려고 합니다. ㉠~㉥에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체 $${total}$마리에서 날아간 $${leave}$마리를 빼면 $${total}-${leave}=${stay}$이다. 읽을 때는 '$${total}$ 빼기 $${leave}$${H.josa(leave, '은는')} $${stay}$${H.josa(stay, '과와')} 같습니다', '$${total}$${H.josa(total, '과와')} $${leave}$의 차는 $${stay}$입니다'라고 읽는다.`
      };
    }
  });

  // 묶음 11 (번호 17, 18) - 3단계: 입체 모양의 수 비교하여 뺄셈식 쓰기
  T.push({
    id: 'w10311',
    name: '입체 모양의 수를 세어 뺄셈하기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const moreCount = R.int(4, 7);
      const lessCount = R.int(2, moreCount - 1);
      const diff = moreCount - lessCount;
      const sphereMore = R.int(0, 1) === 0;

      let figure;
      if (sphereMore) {
        const extraBalls = moreCount - lessCount;
        figure = {
          tool: 'drawSceneE07H',
          input: {
            mode: 'blocksOnBoard',
            boxes: lessCount,
            extraBalls,
            eq: ['㉠', '−', '㉡', '=', '㉢']
          }
        };
      } else {
        const parts = [{ type: 'box', x: 160, y: 135, w: 220, h: 18, d: 60, color: '노랑' }];
        const boxTotal = moreCount - 1;
        const step = Math.floor(180 / Math.max(boxTotal, 1));
        for (let i = 0; i < boxTotal; i++) {
          const bx = 80 + i * step;
          parts.push({ type: 'box', x: bx, y: 112, w: 26, h: 20, d: 26, color: '초록' });
          if (i < lessCount) {
            parts.push({ type: 'sphere', x: bx, y: 92, r: 10, color: '파랑' });
          }
        }
        figure = {
          tool: 'drawBlockModelE04H',
          input: { mode: 'single', models: [{ parts }] }
        };
      }

      const moreName = sphereMore ? '공 모양' : '상자 모양';
      const lessName = sphereMore ? '상자 모양' : '공 모양';

      const correct = `㉠ $${moreCount}$, ㉡ $${lessCount}$, ㉢ $${diff}$`;
      const wrongs = [
        `㉠ $${lessCount}$, ㉡ $${moreCount}$, ㉢ $${diff}$`,
        `㉠ $${moreCount}$, ㉡ $${lessCount}$, ㉢ $${diff + 1}$`,
        `㉠ $${moreCount - 1}$, ㉡ $${lessCount}$, ㉢ $${Math.max(1, diff - 1)}$`,
        `㉠ $${moreCount}$, ㉡ $${lessCount + 1}$, ㉢ $${Math.max(1, diff - 1)}$`,
        `㉠ $${moreCount + 1}$, ㉡ $${lessCount}$, ㉢ $${diff + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${moreName}은 ${lessName}보다 몇 개 더 많은지 알아보려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요. (단, ㉠은 ${moreName}의 수, ㉡은 ${lessName}의 수입니다.)\n㉠ $-$ ㉡ $=$ ㉢`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${moreName}은 $${moreCount}$개, ${lessName}은 $${lessCount}$개이므로 $${moreCount}-${lessCount}=${diff}$(개) 더 많다.`
      };
    }
  });

  // 묶음 12 (번호 19, 20) - 2단계: 사선으로 지운 동그라미 그림을 보고 뺄셈식 쓰기
  T.push({
    id: 'w10312',
    name: '지운 동그라미 그림을 보고 뺄셈식 쓰기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const total = R.int(4, 9);
      const strike = R.int(1, total - 1);
      const left = total - strike;
      const figure = {
        tool: 'drawMathDiagramE05H',
        input: { mode: 'strikeCircles', total, strike }
      };
      const correct = `㉠ $${total}$, ㉡ $${strike}$, ㉢ $${left}$`;
      const wrongs = [
        `㉠ $${total}$, ㉡ $${left}$, ㉢ $${strike}$`,
        `㉠ $${left}$, ㉡ $${strike}$, ㉢ $${total}$`,
        `㉠ $${total}$, ㉡ $${strike}$, ㉢ $${left + 1}$`,
        `㉠ $${total - 1}$, ㉡ $${strike}$, ㉢ $${Math.max(1, left - 1)}$`,
        `㉠ $${total + 1}$, ㉡ $${strike}$, ㉢ $${left + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 뺄셈식의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n㉠ $-$ ㉡ $=$ ㉢',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체 동그라미 $${total}$개에서 $${strike}$개를 지우면 $${left}$개가 남으므로 $${total}-${strike}=${left}$이다.`
      };
    }
  });

  // 묶음 13 (번호 21, 22) - 3단계: 하나씩 연결한 그림과 구슬을 보고 뺄셈하기
  T.push({
    id: 'w10313',
    name: '하나씩 연결한 그림을 보고 뺄셈하기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const topCount = R.int(4, 8);
      const botCount = R.int(1, topCount - 1);
      const diff = topCount - botCount;
      const pair = R.pick([
        ['나비', '꽃'],
        ['강아지', '고양이'],
        ['사과', '귤']
      ]);
      const figure = {
        tool: 'drawPairBeadSubw103',
        input: {
          topKind: pair[0],
          botKind: pair[1],
          topCount,
          botCount,
          eq: [String(topCount), '−', '㉠', '=', '㉡']
        }
      };
      const correct = `㉠ $${botCount}$, ㉡ $${diff}$`;
      const wrongs = [
        `㉠ $${diff}$, ㉡ $${botCount}$`,
        `㉠ $${botCount}$, ㉡ $${diff + 1}$`,
        `㉠ $${topCount}$, ㉡ $${diff}$`,
        `㉠ $${botCount + 1}$, ㉡ $${Math.max(1, diff - 1)}$`,
        `㉠ $${Math.max(1, botCount - 1)}$, ㉡ $${diff + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 뺄셈식의 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${topCount}$개와 $${botCount}$개를 하나씩 짝 지으면 $${diff}$개가 남으므로 $${topCount}-${botCount}=${diff}$이다. 따라서 ㉠은 $${botCount}$, ㉡은 $${diff}$이다.`
      };
    }
  });

  // 묶음 14 (번호 23, 24) - 3단계: 덜어내기와 비교하기 그림에 알맞은 동그라미 모델 찾기
  T.push({
    id: 'w10314',
    name: '그림에 알맞은 뺄셈 모형 고르기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const t1 = R.int(5, 8), s1 = R.int(2, t1 - 2);
      const t2 = R.int(5, 8), s2 = R.int(2, t2 - 2);
      const kind1 = R.pick(['파인애플', '귤', '바나나']);
      const kind2 = R.pick(['사과', '밤', '사탕']);

      const figure = {
        tool: 'drawCompareMatchE07H',
        input: {
          mode: 'subCompareGrid',
          top: [
            { type: 'arrow', kind: kind1, total: t1, sub: s1 },
            { type: 'pair', kind: kind2, total: t2, sub: s2 }
          ],
          choices: [
            { label: '가', type: 'pair', kind: '구슬', total: t2, sub: s2 },
            { label: '나', type: 'cross', total: t1, sub: s1 }
          ]
        }
      };

      const askFirst = R.int(0, 1) === 0;
      const targetNum = askFirst ? '(1)' : '(2)';
      const ansCode = askFirst ? '나' : '가';
      const wrongCode = askFirst ? '가' : '나';
      const total = askFirst ? t1 : t2;
      const sub = askFirst ? s1 : s2;
      const diff = total - sub;

      const correct = `${ansCode}, $${total}-${sub}=${diff}$`;
      const wrongs = [
        `${wrongCode}, $${total}-${sub}=${diff}$`,
        `${ansCode}, $${total}-${diff}=${sub}$`,
        `${wrongCode}, $${total}-${diff}=${sub}$`,
        `${ansCode}, $${total}-${sub}=${diff + 1}$`,
        `${wrongCode}, $${askFirst ? t2 : t1}-${askFirst ? s2 : s1}=${askFirst ? t2 - s2 : t1 - s1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림 ${targetNum}에 알맞은 구슬 그림의 기호와 뺄셈식을 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: askFirst
          ? `그림 (1)은 전체 $${t1}$개에서 $${s1}$개를 덜어내는 것이므로 동그라미 $${s1}$개를 지운 '나'와 같고, 뺄셈식은 $${t1}-${s1}=${t1 - s1}$이다.`
          : `그림 (2)는 $${t2}$개와 $${s2}$개를 하나씩 짝 지어 비교하는 것이므로 '가'와 같고, 뺄셈식은 $${t2}-${s2}=${t2 - s2}$이다.`
      };
    }
  });

  // 묶음 15 (번호 25, 26) - 3단계: 1:1 짝짓기 그림을 보고 알맞은 뺄셈식 고르기
  T.push({
    id: 'w10315',
    name: '짝짓기 그림을 보고 알맞은 뺄셈식 고르기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const topCount = R.int(5, 9);
      const botCount = R.int(2, topCount - 1);
      const diff = topCount - botCount;
      const pair = R.pick([
        ['사과', '귤'],
        ['사탕', '구슬'],
        ['바나나', '밤'],
        ['파인애플', '초콜릿']
      ]);
      const figure = {
        tool: 'drawCompareMatchE07H',
        input: {
          mode: 'pairItems',
          topKind: pair[0],
          topCount,
          botKind: pair[1],
          botCount
        }
      };
      const correct = `$${topCount}-${botCount}=${diff}$`;
      const wrongs = [
        `$${topCount}-${diff}=${botCount}$`,
        `$${topCount - 1}-${botCount}=${Math.max(1, diff - 1)}$`,
        `$${topCount + 1}-${botCount}=${diff + 1}$`,
        `$${topCount}-${botCount}=${diff + 1}$`,
        `$${botCount}+${diff}=${topCount}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 알맞은 뺄셈식을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `위쪽에 $${topCount}$개, 아래쪽에 $${botCount}$개가 있으므로 하나씩 짝 지어 비교하면 $${topCount}-${botCount}=${diff}$이다.`
      };
    }
  });

  // 묶음 17 (번호 31, 32) - 3단계: 차가 같은 뺄셈식 고르기
  T.push({
    id: 'w10316',
    name: '빈칸에 알맞은 차가 같은 뺄셈식 고르기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const diff = R.int(2, 5);
      const allPairs = [];
      for (let a = diff + 1; a <= 9; a++) {
        allPairs.push([a, a - diff]);
      }
      const picked = R.sample(allPairs, 4);
      const shown = picked.slice(0, 3);
      const ansPair = picked[3];

      const useAnimal = R.int(0, 1) === 0;
      let figure;
      if (useAnimal) {
        figure = {
          tool: 'drawSceneE07H',
          input: {
            mode: 'animalSpeech',
            items: [
              { animal: '호랑이', expr: `${shown[0][0]}−${shown[0][1]}` },
              { animal: '토끼', expr: `${shown[1][0]}−${shown[1][1]}` },
              { animal: '닭', expr: `${shown[2][0]}−${shown[2][1]}` },
              { animal: '돼지', expr: '□' }
            ]
          }
        };
      } else {
        const names = R.sample(['승민', '세영', '민준', '은성', '지우', '하준'], 4);
        figure = {
          tool: 'drawMatchGridE22H',
          input: {
            mode: 'table',
            headers: names,
            rows: [[`${shown[0][0]}−${shown[0][1]}`, `${shown[1][0]}−${shown[1][1]}`, `${shown[2][0]}−${shown[2][1]}`, '□']]
          }
        };
      }

      const correct = `$${ansPair[0]}-${ansPair[1]}$`;
      const wrongs = [];
      for (let a = 3; a <= 9; a++) {
        for (let b = 1; b < a; b++) {
          if (a - b !== diff) wrongs.push(`$${a}-${b}$`);
        }
      }
      const ch = H.choices(R, correct, R.sample(wrongs, 6));
      return {
        question: '차가 같은 뺄셈식을 쓰려고 합니다. 빈칸에 알맞은 뺄셈식을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 뺄셈식의 차가 모두 $${diff}$이므로 빈칸에 알맞은 차가 $${diff}$인 뺄셈식은 $${ansPair[0]}-${ansPair[1]}$이다.`
      };
    }
  });

  // 묶음 18 (번호 33, 34) - 3단계: 화살표 연산을 따라 계산하기
  T.push({
    id: 'w10317',
    name: '화살표 연산을 따라 계산하기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const start = R.int(4, 9);
      const sub = R.int(1, start - 1);
      const mid = start - sub;
      const add = R.int(1, 9 - mid);
      const end = mid + add;

      const figure = {
        tool: 'drawDiagramE21H',
        input: {
          mode: 'flowOp',
          start,
          steps: [
            { op: `−${sub}`, val: '' },
            { op: `+${add}`, val: '□' }
          ]
        }
      };
      return {
        question: '□에 알맞은 수를 구하세요.',
        figure,
        answer: end,
        solution: `$${start}-${sub}=${mid}$이고, $${mid}+${add}=${end}$이므로 □에 알맞은 수는 $${end}$이다.`
      };
    }
  });

  // 묶음 19 (번호 35, 36) - 3단계: 수첩 격자에서 합이 같은 칸을 색칠해 보이는 숫자 찾기
  T.push({
    id: 'w10318',
    name: '합이 같은 칸을 색칠해 보이는 숫자 찾기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const targetSum = R.int(5, 9);
      const PATTERNS = {
        1: [
          [0, 1, 0],
          [0, 1, 0],
          [0, 1, 0],
          [0, 1, 0],
          [0, 1, 0]
        ],
        2: [
          [1, 1, 1],
          [0, 0, 1],
          [1, 1, 1],
          [1, 0, 0],
          [1, 1, 1]
        ],
        3: [
          [1, 1, 1],
          [0, 0, 1],
          [1, 1, 1],
          [0, 0, 1],
          [1, 1, 1]
        ],
        4: [
          [1, 0, 1],
          [1, 0, 1],
          [1, 1, 1],
          [0, 0, 1],
          [0, 0, 1]
        ],
        7: [
          [1, 1, 1],
          [0, 0, 1],
          [0, 0, 1],
          [0, 0, 1],
          [0, 0, 1]
        ]
      };
      const digit = R.pick([1, 2, 3, 4, 7]);
      const pat = PATTERNS[digit];

      const goodExprs = [];
      for (let a = 0; a <= targetSum; a++) {
        goodExprs.push(`${a}+${targetSum - a}`);
      }
      const badExprs = [];
      for (let s = 3; s <= 9; s++) {
        if (s === targetSum) continue;
        for (let a = 0; a <= s; a++) {
          badExprs.push(`${a}+${s - a}`);
        }
      }

      const cells = [];
      for (let r = 0; r < 5; r++) {
        const row = [];
        for (let c = 0; c < 4; c++) {
          const isShaded = c >= 1 && pat[r][c - 1] === 1;
          row.push(isShaded ? R.pick(goodExprs) : R.pick(badExprs));
        }
        cells.push(row);
      }

      const headers = cells[0];
      const rows = cells.slice(1);
      const figure = {
        tool: 'drawMatchGridE22H',
        input: { mode: 'table', headers, rows }
      };

      return {
        question: `표에서 합이 $${targetSum}$${H.josa(targetSum, '이가')} 되는 칸을 모두 찾으면 어떤 숫자가 보이는지 쓰세요.`,
        figure,
        answer: digit,
        solution: `합이 $${targetSum}$${H.josa(targetSum, '이가')} 되는 덧셈식이 적힌 칸을 모두 찾으면 숫자 $${digit}$ 모양이 된다.`
      };
    }
  });

  // 묶음 20, 22 (번호 37, 38, 41) - 2단계: 모두 빼서 0이 되는 뺄셈하기
  T.push({
    id: 'w10319',
    name: '그림을 보고 같은 수끼리 뺄셈하기',
    pages: [37, 38, 41],
    level: 2,
    gen(R) {
      const n = R.int(2, 8);
      const mode = R.pick(['vases', 'plates']);
      let figure;
      if (mode === 'vases') {
        figure = {
          tool: 'drawSceneE13H',
          input: {
            mode: 'twoVasesZero',
            left: n,
            right: 0,
            eq: [String(n), '−', '㉠', '=', '㉡']
          }
        };
      } else {
        figure = {
          tool: 'drawSceneE13H',
          input: {
            mode: 'twoPlatesSub',
            left: n,
            right: 0,
            eq: [String(n), '−', '㉠', '=', '㉡']
          }
        };
      }

      const correct = `㉠ $${n}$, ㉡ $0$`;
      const wrongs = [
        `㉠ $0$, ㉡ $${n}$`,
        `㉠ $${n}$, ㉡ $1$`,
        `㉠ $${n - 1}$, ㉡ $1$`,
        `㉠ $${n - 1}$, ㉡ $0$`,
        `㉠ $1$, ㉡ $${n - 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 뺄셈식의 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n}$개가 모두 없어졌으므로 $${n}-${n}=0$이다. 따라서 ㉠은 $${n}$, ㉡은 $0$이다.`
      };
    }
  });

  // 묶음 21 (번호 39, 40) - 2단계: ○ 안에 알맞은 연산 기호와 이유 고르기
  T.push({
    id: 'w10320',
    name: '빈칸에 알맞은 연산 기호 고르기',
    pages: [39, 40],
    level: 2,
    gen(R) {
      const n = R.int(1, 9);
      const isZeroResult = R.int(0, 1) === 0;
      const a = n;
      const b = isZeroResult ? n : 0;
      const c = isZeroResult ? 0 : n + n;
      const actualC = isZeroResult ? 0 : n;
      const actualB = isZeroResult ? n : R.int(1, 9 - n);
      const opIsMinus = isZeroResult ? true : R.int(0, 1) === 0;

      let lhs1, lhs2, rhs, ansOp, ansReason;
      if (isZeroResult) {
        lhs1 = n;
        lhs2 = n;
        rhs = 0;
        ansOp = '$-$';
        ansReason = `$${n}$에서 $${n}$${H.josa(n, '을를')} 빼면 $0$이 됩니다.`;
      } else if (opIsMinus) {
        lhs1 = n + actualB;
        lhs2 = actualB;
        rhs = n;
        ansOp = '$-$';
        ansReason = `$${lhs1}$에서 $${lhs2}$${H.josa(lhs2, '을를')} 빼면 $${rhs}$${H.josa(rhs, '이가')} 됩니다.`;
      } else {
        lhs1 = n;
        lhs2 = actualB;
        rhs = n + actualB;
        ansOp = '$+$';
        ansReason = `$${lhs1}$에 $${lhs2}$${H.josa(lhs2, '을를')} 더하면 $${rhs}$${H.josa(rhs, '이가')} 됩니다.`;
      }

      const figure = {
        tool: 'drawOpCircleBoxw103',
        input: { a: lhs1, b: lhs2, c: rhs }
      };

      const wrongOp = ansOp === '$-$' ? '$+$' : '$-$';
      const correct = `${ansOp}, ${ansReason}`;
      const wrongs = [
        `${wrongOp}, ${ansReason}`,
        `${wrongOp}, $${lhs1}$에 $${lhs2}$${H.josa(lhs2, '을를')} 더하면 $${rhs}$${H.josa(rhs, '이가')} 됩니다.`.replace(ansReason, `$${lhs1}$에 $${lhs2}$${H.josa(lhs2, '을를')} 더하면 $${lhs1 + lhs2 + 1}$${H.josa(lhs1 + lhs2 + 1, '이가')} 됩니다.`),
        `${ansOp}, $${lhs1}$에서 $${lhs2}$${H.josa(lhs2, '을를')} 빼면 $${lhs1 + lhs2}$${H.josa(lhs1 + lhs2, '이가')} 됩니다.`,
        `${wrongOp}, $${lhs1}$에서 $${lhs2}$${H.josa(lhs2, '을를')} 빼면 $${rhs}$${H.josa(rhs, '이가')} 됩니다.`,
        `${ansOp}, $${lhs1}$에 $${lhs2}$${H.josa(lhs2, '을를')} 더하면 $0$이 됩니다.`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '○ 안에 $+$, $-$ 중 알맞은 기호와 그 까닭을 바르게 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${lhs1}${ansOp === '$-$' ? '-' : '+'}${lhs2}=${rhs}$이므로 ○ 안에 알맞은 기호는 ${ansOp}이다.`
      };
    }
  });

  // 묶음 23 (번호 42) - 3단계: <보기>와 같이 0을 빼는 도미노 뺄셈식 쓰기
  T.push({
    id: 'w10321',
    name: '보기를 보고 0을 빼는 뺄셈식 쓰기',
    pages: [42],
    level: 3,
    gen(R) {
      const exL = R.int(2, 5);
      let left = R.int(1, 6);
      if (left === exL) left = left === 6 ? 1 : left + 1;

      const figure = {
        tool: 'drawDominoEqw103',
        input: {
          mode: 'subExample',
          exampleLeft: exL,
          exampleRight: 0,
          exampleText: `${exL} − 0 = ${exL}`,
          left,
          right: 0,
          eq: ['㉠', '−', '㉡', '=', '㉢']
        }
      };

      const correct = `㉠ $${left}$, ㉡ $0$, ㉢ $${left}$`;
      const wrongs = [
        `㉠ $${left}$, ㉡ $0$, ㉢ $0$`,
        `㉠ $0$, ㉡ $${left}$, ㉢ $${left}$`,
        `㉠ $${left}$, ㉡ $1$, ㉢ $${left - 1}$`,
        `㉠ $${exL}$, ㉡ $0$, ㉢ $${exL}$`,
        `㉠ $${left}$, ㉡ $${left}$, ㉢ $0$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같이 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `왼쪽에 점이 $${left}$개, 오른쪽에 점이 $0$개이므로 $${left}-0=${left}$이다. 따라서 ㉠은 $${left}$, ㉡은 $0$, ㉢은 $${left}$이다.`
      };
    }
  });

    T.forEach(t => { const g = t.gen; t.gen = R => { const q = g(R);
    if (t.id === 'w10301' && /토끼|다람쥐|오리/.test(JSON.stringify(q))) return JSON.parse(JSON.stringify(q).replace(/토끼/g, '강아지').replace(/다람쥐/g, '강아지').replace(/오리/g, '강아지'));
    return q; }; });
    T.forEach(t => { const g = t.gen; t.gen = R => { const q = g(R); const f = q.figure;
    if (t.id === 'w10308' && f.input.mode === 'poppedBalloons') {
      const m = f.input.popped; q.figure = { tool: 'drawSceneStoryE05H', input: { mode: 'eatenItems', kind: '빵', left: f.input.left, eaten: m } };
      q.question = q.question.replace('(풍선 $' + m + '$개가 터졌습니다.)', '(빵 $' + m + '$개를 먹었습니다.)'); q.solution = q.solution.replace(/풍선/g, '빵');
    }
    if (t.id === 'w10305') q.solution = q.solution.replace(/마리/g, '명');
    return q; }; });
    T.forEach(t => { if (t.id !== 'w10301') return; const g = t.gen; t.gen = R => { let q = g(R); for (let i = 0; i < 30 && q.figure.tool === 'drawSceneStoryE05H'; i++) q = g(R); return q; }; });
  return {
    unit: 'w103',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w103',e)}}
