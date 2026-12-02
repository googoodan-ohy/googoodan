// ---- e403c
if(!CALLS['e403c']){CALLS['e403c']=1;try{
function escE403c(s) {
  return String(s === undefined || s === null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * drawWheelReme403c(input) : 가운데 수를 안쪽 원의 4개 수로 나누어 바깥 원에 몫을, 모서리 상자에 나머지를 쓰는 나눗셈 원판을 그린다.
 * 필드: center (가운데 수), inner (길이 4 배열: [좌상, 우상, 우하, 좌하]), outer (길이 4 배열: 몫), rem (길이 4 배열: 나머지)
 * 예시: { center: 85, inner: [21, 36, 16, 42], outer: ['㉠', 2, 5, 2], rem: ['㉡', 13, 5, 1] }
 */
function drawWheelReme403c(input) {
  const center = input.center;
  const inner = input.inner || [21, 36, 16, 42];
  const outer = input.outer || ['', '', '', ''];
  const rem = input.rem || ['', '', '', ''];
  const W = 320, H = 250, cx = 160, cy = 125;
  const rOut = 78, rIn = 46, rDia = 21;

  const inPos = [
    [cx - 21, cy - 21],
    [cx + 21, cy - 21],
    [cx + 21, cy + 21],
    [cx - 21, cy + 21]
  ];
  const outPos = [
    [cx - 44, cy - 44],
    [cx + 44, cy - 44],
    [cx + 44, cy + 44],
    [cx - 44, cy + 44]
  ];
  const arrows = [
    [cx - 57, cy - 57, cx - 72, cy - 72],
    [cx + 57, cy - 57, cx + 72, cy - 72],
    [cx + 57, cy + 57, cx + 72, cy + 72],
    [cx - 57, cy + 57, cx - 72, cy + 72]
  ];
  const boxes = [
    [22, 16, 56, 34],
    [242, 16, 56, 34],
    [242, 200, 56, 34],
    [22, 200, 56, 34]
  ];

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<circle cx="${cx}" cy="${cy}" r="${rOut}" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  s += `<path d="M ${cx} ${cy} L ${cx - rIn} ${cy} A ${rIn} ${rIn} 0 0 1 ${cx} ${cy - rIn} Z" fill="#D9F0E9"/>`;
  s += `<path d="M ${cx} ${cy} L ${cx} ${cy - rIn} A ${rIn} ${rIn} 0 0 1 ${cx + rIn} ${cy} Z" fill="#AEDDCF"/>`;
  s += `<path d="M ${cx} ${cy} L ${cx + rIn} ${cy} A ${rIn} ${rIn} 0 0 1 ${cx} ${cy + rIn} Z" fill="#D9F0E9"/>`;
  s += `<path d="M ${cx} ${cy} L ${cx} ${cy + rIn} A ${rIn} ${rIn} 0 0 1 ${cx - rIn} ${cy} Z" fill="#AEDDCF"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${rIn}" fill="none" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<line x1="${cx - rOut}" y1="${cy}" x2="${cx + rOut}" y2="${cy}" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<line x1="${cx}" y1="${cy - rOut}" x2="${cx}" y2="${cy + rOut}" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<polygon points="${cx},${cy - rDia} ${cx + rDia},${cy} ${cx},${cy + rDia} ${cx - rDia},${cy}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">${escE403c(center)}</text>`;

  for (let i = 0; i < 4; i++) {
    s += `<text x="${inPos[i][0]}" y="${inPos[i][1] + 6}" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">${escE403c(inner[i])}</text>`;
    const ov = String(outer[i]);
    const oCol = /[㉠㉡㉢㉣□]/.test(ov) ? '#E2553A' : '#1B3A5B';
    s += `<text x="${outPos[i][0]}" y="${outPos[i][1] + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="${oCol}">${escE403c(ov)}</text>`;

    const [x1, y1, x2, y2] = arrows[i];
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const px = -uy, py = ux;
    const hx1 = x2 - ux * 8 + px * 5, hy1 = y2 - uy * 8 + py * 5;
    const hx2 = x2 - ux * 8 - px * 5, hy2 = y2 - uy * 8 - py * 5;
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round"/>`;
    s += `<polyline points="${hx1.toFixed(1)},${hy1.toFixed(1)} ${x2},${y2} ${hx2.toFixed(1)},${hy2.toFixed(1)}" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;

    const [bx, by, bw, bh] = boxes[i];
    const rv = String(rem[i]);
    const rCol = /[㉠㉡㉢㉣□]/.test(rv) ? '#E2553A' : '#1B3A5B';
    s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<text x="${bx + bw / 2}" y="${by + bh / 2 + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="${rCol}">${escE403c(rv)}</text>`;
  }

  s += `</svg>`;
  return s;
}

/**
 * drawSplitDivTablee403c(input) : 위쪽에 연산 화살표가 있고 왼쪽 두 수를 가운데 수로 나눈 몫을 오른쪽 두 칸에 쓰는 표를 그린다.
 * 필드: top (왼쪽 위 수), bot (왼쪽 아래 수), div (가운데 나누는 수), topAns (오른쪽 위 칸), botAns (오른쪽 아래 칸), op (연산 기호, 기본 '÷')
 * 예시: { top: 408, bot: 884, div: 17, topAns: '㉠', botAns: '㉡' }
 */
function drawSplitDivTablee403c(input) {
  const top = input.top;
  const bot = input.bot;
  const div = input.div;
  const topAns = input.topAns !== undefined ? input.topAns : '㉠';
  const botAns = input.botAns !== undefined ? input.botAns : '㉡';
  const op = input.op || '÷';
  const W = 280, H = 175;
  const tx = 25, ty = 46, cw = 76, ch = 56;

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<line x1="${tx + 12}" y1="22" x2="${tx + cw * 2 - 14}" y2="22" stroke="#AEDDCF" stroke-width="6" stroke-linecap="round"/>`;
  s += `<polygon points="${tx + cw * 2 - 4},22 ${tx + cw * 2 - 18},14 ${tx + cw * 2 - 18},30" fill="#AEDDCF"/>`;
  s += `<circle cx="${tx + cw}" cy="22" r="13" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>`;
  s += `<text x="${tx + cw}" y="28" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${escE403c(op)}</text>`;

  s += `<rect x="${tx}" y="${ty}" width="${cw}" height="${ch}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<rect x="${tx}" y="${ty + ch}" width="${cw}" height="${ch}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<rect x="${tx + cw}" y="${ty}" width="${cw}" height="${ch * 2}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<rect x="${tx + cw * 2}" y="${ty}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<rect x="${tx + cw * 2}" y="${ty + ch}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;

  s += `<text x="${tx + cw / 2}" y="${ty + ch / 2 + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${escE403c(top)}</text>`;
  s += `<text x="${tx + cw / 2}" y="${ty + ch * 1.5 + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${escE403c(bot)}</text>`;
  s += `<text x="${tx + cw * 1.5}" y="${ty + ch + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${escE403c(div)}</text>`;

  const c1 = /[㉠㉡㉢㉣□]/.test(String(topAns)) ? '#E2553A' : '#1B3A5B';
  const c2 = /[㉠㉡㉢㉣□]/.test(String(botAns)) ? '#E2553A' : '#1B3A5B';
  s += `<text x="${tx + cw * 2.5}" y="${ty + ch / 2 + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="${c1}">${escE403c(topAns)}</text>`;
  s += `<text x="${tx + cw * 2.5}" y="${ty + ch * 1.5 + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="${c2}">${escE403c(botAns)}</text>`;

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawWheelReme403c,
  drawSplitDivTablee403c
};

REGISTER((function (H) {
  const T = [];

  function genTwoDigitDivWithRem(R) {
    for (let k = 0; k < 200; k++) {
      const d = R.int(11, 45);
      const maxQ = Math.floor(98 / d);
      if (maxQ < 2) continue;
      const q = R.int(2, maxQ);
      const maxR = Math.min(d - 1, 99 - d * q);
      if (maxR < 1) continue;
      const r = R.int(1, maxR);
      const a = d * q + r;
      if (a >= 37 && a <= 99) return { a, d, q, r };
    }
    return { a: 65, d: 14, q: 4, r: 9 };
  }

  function genThreeDigitExactDiv(R, minA, maxA, minD, maxD) {
    for (let k = 0; k < 300; k++) {
      const d = R.int(minD, maxD);
      const minQ = Math.max(11, Math.ceil(minA / d));
      const maxQ = Math.min(89, Math.floor(maxA / d));
      if (minQ > maxQ) continue;
      const q = R.int(minQ, maxQ);
      const a = d * q;
      if (a >= minA && a <= maxA) return { a, d, q };
    }
    return { a: 735, d: 35, q: 21 };
  }

  function genThreeByTwoSingleQRem(R) {
    for (let k = 0; k < 300; k++) {
      const d = R.int(18, 97);
      const minQ = Math.max(2, Math.ceil(110 / d));
      const maxQ = Math.min(9, Math.floor(890 / d));
      if (minQ > maxQ) continue;
      const q = R.int(minQ, maxQ);
      const maxR = Math.min(d - 1, 899 - d * q);
      if (maxR < 1 || d * q < 100) continue;
      const r = R.int(1, maxR);
      const a = d * q + r;
      if (a >= 117 && a <= 865) return { a, d, q, r, prod: d * q };
    }
    return { a: 193, d: 42, q: 4, r: 25, prod: 168 };
  }

  // e403c01: 나머지가 있는 (두 자리 수)÷(두 자리 수) 몫과 나머지 구하기 (1, 3쪽)
  T.push({
    id: 'e403c01',
    name: '나머지가 있는 (두 자리 수)÷(두 자리 수)의 몫과 나머지',
    pages: [1, 3],
    level: 2,
    gen(R) {
      const { a, d, q, r } = genTwoDigitDivWithRem(R);
      const style = R.pick(['rect', 'rounded', 'pink', 'bluePill']);
      const figure = {
        tool: 'drawDivBoxE118H',
        input: {
          mode: 'box',
          style,
          lines: [`${a} ÷ ${d}`, '몫 ( ㉠ )   나머지 ( ㉡ )']
        }
      };
      const correct = `㉠ $${q}$, ㉡ $${r}$`;
      const wrongs = [];
      if (q > 1 && r + d < 99) wrongs.push(`㉠ $${q - 1}$, ㉡ $${r + d}$`);
      if (r > 1) wrongs.push(`㉠ $${q}$, ㉡ $${r - 1}$`);
      if (r + 1 < d) wrongs.push(`㉠ $${q}$, ㉡ $${r + 1}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${r}$`);
      if (q !== r) wrongs.push(`㉠ $${r}$, ㉡ $${q}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${Math.max(1, d - r)}$`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫 ㉠과 나머지 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$이고 나머지는 $${r}$이다.`
      };
    }
  });

  // e403c02: 나머지가 있는 (두 자리 수)÷(두 자리 수) 계산하고 검산하기 (2쪽)
  T.push({
    id: 'e403c02',
    name: '나머지가 있는 (두 자리 수)÷(두 자리 수)와 검산식',
    pages: [2],
    level: 2,
    gen(R) {
      const { a, d, q, r } = genTwoDigitDivWithRem(R);
      const prod = d * q;
      const figure = {
        tool: 'drawVertCalcE117H',
        input: {
          mode: 'divCheck',
          d,
          dividend: String(a).split('').map(Number),
          q: ['', '㉠'],
          rows: [
            { vals: String(prod).split('').map(Number), line: true },
            { vals: ['㉡'] }
          ],
          check: { a: d, b: '㉠', c: '㉡', res: a }
        }
      };
      const correct = `㉠ $${q}$, ㉡ $${r}$`;
      const wrongs = [];
      if (q > 1) wrongs.push(`㉠ $${q - 1}$, ㉡ $${r + d}$`);
      if (r > 1) wrongs.push(`㉠ $${q}$, ㉡ $${r - 1}$`);
      if (r + 1 < d) wrongs.push(`㉠ $${q}$, ㉡ $${r + 1}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${r}$`);
      if (q !== r) wrongs.push(`㉠ $${r}$, ㉡ $${q}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${Math.max(1, d - r)}$`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 하고 검산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이고, 검산식은 $${d} \\times ${q} + ${r} = ${a}$이다. 따라서 ㉠은 $${q}$, ㉡은 $${r}$이다.`
      };
    }
  });

  // e403c03: 원판에서 가운데 수를 바깥의 수로 나눈 몫과 나머지 구하기 (4쪽)
  T.push({
    id: 'e403c03',
    name: '원판에서 (두 자리 수)÷(두 자리 수)의 몫과 나머지',
    pages: [4],
    level: 3,
    gen(R) {
      const center = R.int(68, 97);
      const pool = [];
      for (let d = 12; d <= 47; d++) {
        const q = Math.floor(center / d);
        const r = center % d;
        if (q >= 2 && r >= 1) pool.push(d);
      }
      const inner = R.sample(pool, 4);
      const askIdx = R.int(0, 3);
      const outer = [];
      const rem = [];
      for (let i = 0; i < 4; i++) {
        const qi = Math.floor(center / inner[i]);
        const ri = center % inner[i];
        if (i === askIdx) {
          outer.push('㉠');
          rem.push('㉡');
        } else {
          outer.push(qi);
          rem.push(ri);
        }
      }
      const d = inner[askIdx];
      const q = Math.floor(center / d);
      const r = center % d;
      const figure = {
        tool: 'drawWheelReme403c',
        input: { center, inner, outer, rem }
      };
      const correct = `㉠ $${q}$, ㉡ $${r}$`;
      const wrongs = [];
      if (q > 1) wrongs.push(`㉠ $${q - 1}$, ㉡ $${r + d}$`);
      if (r > 1) wrongs.push(`㉠ $${q}$, ㉡ $${r - 1}$`);
      if (r + 1 < d) wrongs.push(`㉠ $${q}$, ㉡ $${r + 1}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${r}$`);
      if (q !== r) wrongs.push(`㉠ $${r}$, ㉡ $${q}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${Math.max(1, d - r)}$`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '가운데 마름모 안의 수를 안쪽 원의 수로 나누어 몫은 큰 원의 빈칸에, 나머지는 바깥 상자에 쓰려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${center} \\div ${d} = ${q} \\cdots ${r}$이므로 몫 ㉠은 $${q}$이고, 나머지 ㉡은 $${r}$이다.`
      };
    }
  });

  // e403c04: 나누어떨어지는 (세 자리 수)÷(두 자리 수) 세로셈 (5쪽)
  T.push({
    id: 'e403c04',
    name: '나누어떨어지는 (세 자리 수)÷(두 자리 수) 세로셈',
    pages: [5],
    level: 2,
    gen(R) {
      const { a, d, q } = genThreeDigitExactDiv(R, 300, 984, 12, 43);
      const boxColor = R.pick(['초록', '주황', '파랑', '보라']);
      const figure = {
        tool: 'drawLongDivE94H',
        input: {
          mode: 'simple',
          d,
          dividend: a,
          boxColor,
          rounded: true
        }
      };
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure,
        answer: q,
        solution: `$${d} \\times ${q} = ${a}$이므로 $${a} \\div ${d} = ${q}$이다.`
      };
    }
  });

  // e403c05: 나누어떨어지는 (세 자리 수)÷(두 자리 수) 연산 기계 (6쪽)
  T.push({
    id: 'e403c05',
    name: '나누어떨어지는 (세 자리 수)÷(두 자리 수) - 연산 기계',
    pages: [6],
    level: 2,
    gen(R) {
      const { a, d, q } = genThreeDigitExactDiv(R, 544, 962, 15, 43);
      const color = R.pick(['주황', '초록', '파랑', '분홍', '보라', '노랑']);
      const figure = {
        tool: 'drawDivMachineE120H',
        input: {
          dir: 'v',
          start: a,
          op: `÷ ${d}`,
          q: '□',
          color
        }
      };
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: q,
        solution: `$${a} \\div ${d} = ${q}$이므로 □ 안에 알맞은 수는 $${q}$이다.`
      };
    }
  });

  // e403c06: 나누어떨어지는 (세 자리 수)÷(두 자리 수) 화살표 흐름도 (7쪽)
  T.push({
    id: 'e403c06',
    name: '나누어떨어지는 (세 자리 수)÷(두 자리 수) - 화살표 계산',
    pages: [7],
    level: 2,
    gen(R) {
      const { a, d, q } = genThreeDigitExactDiv(R, 528, 936, 12, 44);
      const figure = {
        tool: 'drawMulDivBoxE117H',
        input: {
          mode: 'flowOp',
          start: a,
          op: `÷ ${d}`,
          blank: '□'
        }
      };
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: q,
        solution: `$${a} \\div ${d} = ${q}$이므로 □ 안에 알맞은 수는 $${q}$이다.`
      };
    }
  });

  // e403c07: 나누어떨어지는 (세 자리 수)÷(두 자리 수) 표 채우기 (8쪽)
  T.push({
    id: 'e403c07',
    name: '나누어떨어지는 (세 자리 수)÷(두 자리 수) - 표 계산',
    pages: [8],
    level: 2,
    gen(R) {
      let d = 17, q1 = 24, q2 = 52;
      for (let k = 0; k < 200; k++) {
        const candD = R.int(12, 64);
        const minQ = Math.max(11, Math.ceil(408 / candD));
        const maxQ = Math.min(82, Math.floor(966 / candD));
        if (maxQ - minQ < 3) continue;
        const qs = R.sample(
          Array.from({ length: maxQ - minQ + 1 }, (_, i) => minQ + i),
          2
        );
        d = candD;
        q1 = qs[0];
        q2 = qs[1];
        break;
      }
      const a1 = d * q1;
      const a2 = d * q2;
      const figure = {
        tool: 'drawSplitDivTablee403c',
        input: {
          top: a1,
          bot: a2,
          div: d,
          topAns: '㉠',
          botAns: '㉡'
        }
      };
      const correct = `㉠ $${q1}$, ㉡ $${q2}$`;
      const wrongs = [
        `㉠ $${q2}$, ㉡ $${q1}$`,
        `㉠ $${q1 + 1}$, ㉡ $${q2}$`,
        `㉠ $${q1}$, ㉡ $${q2 + 1}$`,
        `㉠ $${Math.max(11, q1 - 1)}$, ㉡ $${q2}$`,
        `㉠ $${q1}$, ㉡ $${Math.max(11, q2 - 1)}$`,
        `㉠ $${q1 + 2}$, ㉡ $${Math.max(11, q2 - 2)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '표를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a1} \\div ${d} = ${q1}$, $${a2} \\div ${d} = ${q2}$이므로 ㉠은 $${q1}$, ㉡은 $${q2}$이다.`
      };
    }
  });

  // e403c08: 몫이 한 자리 수이고 나머지가 있는 (세 자리 수)÷(두 자리 수) 세로셈 빈칸 채우기 (9쪽)
  T.push({
    id: 'e403c08',
    name: '몫이 한 자리 수이고 나머지가 있는 (세 자리 수)÷(두 자리 수) 세로셈 과정',
    pages: [9],
    level: 2,
    gen(R) {
      const { a, d, q, r, prod } = genThreeByTwoSingleQRem(R);
      const figure = {
        tool: 'drawLongDivE119H',
        input: {
          mode: 'single',
          items: [
            {
              d,
              dividend: a,
              q: ['㉠'],
              rows: [
                { vals: ['㉡'], line: true },
                { vals: ['㉢'] }
              ]
            }
          ]
        }
      };
      const correct = `㉠ $${q}$, ㉡ $${prod}$, ㉢ $${r}$`;
      const wrongs = [];
      if (q > 1) {
        wrongs.push(`㉠ $${q - 1}$, ㉡ $${d * (q - 1)}$, ㉢ $${a - d * (q - 1)}$`);
      }
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${d * (q + 1)}$, ㉢ $${r}$`);
      if (r > 1) {
        wrongs.push(`㉠ $${q}$, ㉡ $${prod}$, ㉢ $${r - 1}$`);
      }
      if (r + 1 < d) {
        wrongs.push(`㉠ $${q}$, ㉡ $${prod}$, ㉢ $${r + 1}$`);
      }
      wrongs.push(`㉠ $${q}$, ㉡ $${prod + 10}$, ㉢ $${r}$`);
      wrongs.push(`㉠ $${q}$, ㉡ $${Math.max(100, prod - 10)}$, ㉢ $${r + 10}$`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\div ${d}$에서 몫 ㉠은 $${q}$이고, $${d} \\times ${q} = ${prod}$이므로 ㉡은 $${prod}$이다. 나머지 ㉢은 $${a} - ${prod} = ${r}$이다.`
      };
    }
  });

  // e403c09: 몫이 한 자리 수이고 나머지가 있는 (세 자리 수)÷(두 자리 수) 계산하고 검산하기 (10, 12쪽)
  T.push({
    id: 'e403c09',
    name: '몫이 한 자리 수이고 나머지가 있는 (세 자리 수)÷(두 자리 수)와 검산식',
    pages: [10, 12],
    level: 2,
    gen(R) {
      const { a, d, q, r, prod } = genThreeByTwoSingleQRem(R);
      const figure = {
        tool: 'drawVertCalcE117H',
        input: {
          mode: 'divCheck',
          d,
          dividend: String(a).split('').map(Number),
          q: ['', '', '㉠'],
          rows: [
            { vals: String(prod).split('').map(Number), line: true },
            { vals: ['㉡'] }
          ],
          check: { a: d, b: '㉠', c: '㉡', res: a }
        }
      };
      const correct = `㉠ $${q}$, ㉡ $${r}$`;
      const wrongs = [];
      if (q > 1) wrongs.push(`㉠ $${q - 1}$, ㉡ $${r + d}$`);
      if (r > 1) wrongs.push(`㉠ $${q}$, ㉡ $${r - 1}$`);
      if (r + 1 < d) wrongs.push(`㉠ $${q}$, ㉡ $${r + 1}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${r}$`);
      if (q !== r) wrongs.push(`㉠ $${r}$, ㉡ $${q}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${Math.max(1, d - r)}$`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 하고 검산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이고, 검산식은 $${d} \\times ${q} + ${r} = ${a}$이다. 따라서 ㉠은 $${q}$, ㉡은 $${r}$이다.`
      };
    }
  });

  // e403c10: 몫이 한 자리 수이고 나머지가 있는 (세 자리 수)÷(두 자리 수)의 몫과 나머지 구하기 (11쪽)
  T.push({
    id: 'e403c10',
    name: '몫이 한 자리 수이고 나머지가 있는 (세 자리 수)÷(두 자리 수)의 몫과 나머지',
    pages: [11],
    level: 2,
    gen(R) {
      const { a, d, q, r } = genThreeByTwoSingleQRem(R);
      const style = R.pick(['rect', 'rounded', 'pink', 'bluePill']);
      const figure = {
        tool: 'drawDivBoxE118H',
        input: {
          mode: 'box',
          style,
          lines: [`${a} ÷ ${d}`, '몫 ( ㉠ )   나머지 ( ㉡ )']
        }
      };
      const correct = `㉠ $${q}$, ㉡ $${r}$`;
      const wrongs = [];
      if (q > 1) wrongs.push(`㉠ $${q - 1}$, ㉡ $${r + d}$`);
      if (r > 1) wrongs.push(`㉠ $${q}$, ㉡ $${r - 1}$`);
      if (r + 1 < d) wrongs.push(`㉠ $${q}$, ㉡ $${r + 1}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${r}$`);
      if (q !== r) wrongs.push(`㉠ $${r}$, ㉡ $${q}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${Math.max(1, d - r)}$`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫 ㉠과 나머지 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$이고 나머지는 $${r}$이다.`
      };
    }
  });

  // e403c11: 몫의 크기가 큰 순서대로 번호 쓰기 (13쪽)
  T.push({
    id: 'e403c11',
    name: '몫이 한 자리 수인 (세 자리 수)÷(두 자리 수)의 몫 크기 비교',
    pages: [13],
    level: 3,
    gen(R) {
      const qs = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3);
      const items = qs.map((q) => {
        for (let k = 0; k < 100; k++) {
          const d = R.int(24, 94);
          if (d * q < 100 || d * q > 720) continue;
          const r = R.int(1, Math.min(d - 1, 750 - d * q));
          const a = d * q + r;
          if (a >= 108 && a <= 724) return { a, d, q, r };
        }
        const d = 35;
        const r = 12;
        return { a: d * q + r, d, q, r };
      });

      const figure = {
        tool: 'drawDivBoxE118H',
        input: {
          mode: 'box',
          cols: 3,
          style: 'rounded',
          lines: [
            `${items[0].a} ÷ ${items[0].d}`,
            `${items[1].a} ÷ ${items[1].d}`,
            `${items[2].a} ÷ ${items[2].d}`,
            '[㉠]',
            '[㉡]',
            '[㉢]'
          ]
        }
      };

      const ranks = [0, 1, 2].map((i) => {
        let rank = 1;
        for (let j = 0; j < 3; j++) {
          if (items[j].q > items[i].q) rank++;
        }
        return rank;
      });

      const perms = [
        [1, 2, 3],
        [1, 3, 2],
        [2, 1, 3],
        [2, 3, 1],
        [3, 1, 2],
        [3, 2, 1]
      ];
      const fmt = (arr) => `㉠ $${arr[0]}$, ㉡ $${arr[1]}$, ㉢ $${arr[2]}$`;
      const correct = fmt(ranks);
      const wrongs = perms.map(fmt).filter((s) => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '몫의 크기가 큰 순서대로 $1$, $2$, $3$을 쓰려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${items[0].a} \\div ${items[0].d} = ${items[0].q} \\cdots ${items[0].r}$, $${items[1].a} \\div ${items[1].d} = ${items[1].q} \\cdots ${items[1].r}$, $${items[2].a} \\div ${items[2].d} = ${items[2].q} \\cdots ${items[2].r}$이므로 몫이 큰 순서대로 번호를 쓰면 ㉠은 $${ranks[0]}$, ㉡은 $${ranks[1]}$, ㉢은 $${ranks[2]}$이다.`
      };
    }
  });

  // e403c12: 몫이 한 자리 수이고 나머지가 있는 (세 자리 수)÷(두 자리 수) 연산 기계 (14쪽)
  T.push({
    id: 'e403c12',
    name: '몫이 한 자리 수이고 나머지가 있는 (세 자리 수)÷(두 자리 수) - 연산 기계',
    pages: [14],
    level: 2,
    gen(R) {
      const { a, d, q, r } = genThreeByTwoSingleQRem(R);
      const color = R.pick(['주황', '초록', '파랑', '분홍', '보라', '노랑']);
      const figure = {
        tool: 'drawDivMachineE120H',
        input: {
          dir: 'v',
          start: a,
          op: `÷ ${d}`,
          q: '㉠',
          r: '㉡',
          color
        }
      };
      const correct = `㉠ $${q}$, ㉡ $${r}$`;
      const wrongs = [];
      if (q > 1) wrongs.push(`㉠ $${q - 1}$, ㉡ $${r + d}$`);
      if (r > 1) wrongs.push(`㉠ $${q}$, ㉡ $${r - 1}$`);
      if (r + 1 < d) wrongs.push(`㉠ $${q}$, ㉡ $${r + 1}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${r}$`);
      if (q !== r) wrongs.push(`㉠ $${r}$, ㉡ $${q}$`);
      wrongs.push(`㉠ $${q + 1}$, ㉡ $${Math.max(1, d - r)}$`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림의 네모 칸 ㉠에 몫을, 동그라미 칸 ㉡에 나머지를 쓰려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이므로 몫 ㉠은 $${q}$이고 나머지 ㉡은 $${r}$이다.`
      };
    }
  });

  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e403c02', 'e403c09', 'e403c12'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e403c',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e403c',e)}}
