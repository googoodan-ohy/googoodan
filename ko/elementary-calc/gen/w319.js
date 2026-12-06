// ---- w319
if(!CALLS['w319']){CALLS['w319']=1;try{
/**
 * drawMunsalMulw319(input) : 문살 곱셈 방법 보기 상자와 아래 빈칸 식을 그린다.
 * 필드: { exA: number, exB: number, probA: number, probB: number, blanks: string[] }
 * 예시: { exA: 23, exB: 14, probA: 36, probB: 12, blanks: ['㉠','㉡','㉢','㉣'] }
 */
function drawMunsalMulw319(input) {
  const exA = input.exA || 23, exB = input.exB || 14;
  const probA = input.probA || 36, probB = input.probB || 12;
  const blanks = input.blanks || ['㉠', '㉡', '㉢', '㉣'];
  const a1 = Math.floor(exA / 10), a0 = exA % 10;
  const b1 = Math.floor(exB / 10), b0 = exB % 10;
  const hCnt = a1 * b1, tCnt = a1 * b0 + a0 * b1, oCnt = a0 * b0;
  const hVal = hCnt * 100, tVal = tCnt * 10, oVal = oCnt;
  const tot = exA * exB;

  const W = 336, H = 206;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="8" y="8" width="${W - 16}" height="148" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;

  function hGroup(x0, yCenter, n, len) {
    const gap = 4.5, startY = yCenter - ((n - 1) * gap) / 2;
    const ys = [];
    for (let i = 0; i < n; i++) {
      const y = startY + i * gap;
      ys.push(y);
      s += `<line x1="${x0}" y1="${y}" x2="${x0 + len}" y2="${y}" stroke="#1B3A5B" stroke-width="1.3"/>`;
    }
    return ys;
  }
  function vGroup(xCenter, y0, n, len) {
    const gap = 4.5, startX = xCenter - ((n - 1) * gap) / 2;
    const xs = [];
    for (let i = 0; i < n; i++) {
      const x = startX + i * gap;
      xs.push(x);
      s += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + len}" stroke="#1B3A5B" stroke-width="1.3"/>`;
    }
    return xs;
  }

  // Step 1
  s += `<text x="19" y="47" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${a1}</text>`;
  s += `<text x="19" y="85" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${a0}</text>`;
  hGroup(27, 42, a1, 56);
  hGroup(27, 80, a0, 56);

  // Arrow 1
  s += `<path d="M90 61 L101 61 M97 57 L101 61 L97 65" fill="none" stroke="#ED764B" stroke-width="1.5"/>`;

  // Step 2
  s += `<text x="112" y="47" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${a1}</text>`;
  s += `<text x="112" y="85" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${a0}</text>`;
  s += `<text x="137" y="25" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${b1}</text>`;
  s += `<text x="167" y="25" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${b0}</text>`;
  hGroup(120, 42, a1, 64);
  hGroup(120, 80, a0, 64);
  vGroup(137, 29, b1, 68);
  vGroup(167, 29, b0, 68);

  // Arrow 2
  s += `<path d="M191 61 L202 61 M198 57 L202 61 L198 65" fill="none" stroke="#ED764B" stroke-width="1.5"/>`;

  // Step 3
  s += `<text x="213" y="47" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${a1}</text>`;
  s += `<text x="213" y="85" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${a0}</text>`;
  s += `<text x="238" y="25" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${b1}</text>`;
  s += `<text x="268" y="25" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${b0}</text>`;

  // Highlighted regions in Step 3
  s += `<ellipse cx="238" cy="42" rx="11" ry="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1"/>`;
  s += `<ellipse cx="253" cy="61" rx="26" ry="12" transform="rotate(-48 253 61)" fill="#AEDDCF" fill-opacity="0.65" stroke="#176E5C" stroke-width="1"/>`;
  s += `<ellipse cx="268" cy="80" rx="12" ry="11" fill="#ED764B" fill-opacity="0.25" stroke="#E2553A" stroke-width="1"/>`;

  const ys1 = hGroup(221, 42, a1, 64);
  const ys0 = hGroup(221, 80, a0, 64);
  const xs1 = vGroup(238, 29, b1, 68);
  const xs0 = vGroup(268, 29, b0, 68);

  for (const x of xs1) for (const y of ys1) s += `<circle cx="${x}" cy="${y}" r="1.8" fill="#176E5C"/>`;
  for (const x of xs0) for (const y of ys1) s += `<circle cx="${x}" cy="${y}" r="1.8" fill="#E2553A"/>`;
  for (const x of xs1) for (const y of ys0) s += `<circle cx="${x}" cy="${y}" r="1.8" fill="#E2553A"/>`;
  for (const x of xs0) for (const y of ys0) s += `<circle cx="${x}" cy="${y}" r="1.8" fill="#1B3A5B"/>`;

  s += `<text x="304" y="34" font-size="11" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">백의</text>`;
  s += `<text x="304" y="46" font-size="11" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">자리</text>`;
  s += `<text x="304" y="62" font-size="11" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">십의</text>`;
  s += `<text x="304" y="74" font-size="11" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">자리</text>`;
  s += `<text x="304" y="90" font-size="11" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">일의</text>`;
  s += `<text x="304" y="102" font-size="11" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">자리</text>`;

  // Formula inside box
  s += `<text x="168" y="125" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${exA} × ${exB} = ${hVal} + ${tVal} + ${oVal} = ${tot}</text>`;
  s += `<text x="168" y="144" font-size="12" fill="#176E5C" text-anchor="middle" font-family="sans-serif">(100이 ${hCnt}개, 10이 ${tCnt}개, 1이 ${oCnt}개)</text>`;

  // Bottom equation with 4 blanks
  s += `<text x="48" y="187" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif" font-weight="bold">${probA} × ${probB} =</text>`;
  const bx = [92, 146, 200, 260];
  const ops = ['+', '+', '='];
  for (let i = 0; i < 4; i++) {
    s += `<rect x="${bx[i]}" y="168" width="36" height="28" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${bx[i] + 18}" y="188" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${blanks[i]}</text>`;
    if (i < 3) {
      s += `<text x="${bx[i] + 45}" y="187" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${ops[i]}</text>`;
    }
  }
  s += `</svg>`;
  return s;
}

/**
 * drawVowelGridw319(input) : 3×3 나눗셈 격자 판을 그린다.
 * 필드: { cells: string[][] } (3행 3열 나눗셈 식 문자열 배열)
 * 예시: { cells: [["20 ÷ 2", "40 ÷ 4", "60 ÷ 6"], ["60 ÷ 2", "80 ÷ 8", "80 ÷ 2"], ["40 ÷ 2", "90 ÷ 9", "60 ÷ 3"]] }
 */
function drawVowelGridw319(input) {
  const cells = input.cells || [];
  const W = 280, H = 136;
  const cw = 84, ch = 38, x0 = 14, y0 = 11;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
      const txt = (cells[r] && cells[r][c]) ? cells[r][c] : '';
      s += `<text x="${x + cw / 2}" y="${y + 25}" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${txt}</text>`;
    }
  }
  s += `</svg>`;
  return s;
}

/**
 * drawHorizToVertBlanksw319(input) : 가로 나눗셈식을 세로 나눗셈식으로 나타낸 빈칸 도식을 그린다.
 * 필드: { eqText: string, dBlank: string, qBlank: string, aBlank: string }
 * 예시: { eqText: "42 ÷ 2 = 21", dBlank: "㉠", qBlank: "㉡", aBlank: "㉢" }
 */
function drawHorizToVertBlanksw319(input) {
  const eqText = input.eqText || '42 ÷ 2 = 21';
  const dBlank = input.dBlank || '㉠';
  const qBlank = input.qBlank || '㉡';
  const aBlank = input.aBlank || '㉢';
  const W = 310, H = 110;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<text x="68" y="75" font-size="18" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif" font-weight="bold">${eqText}</text>`;
  s += `<path d="M138 69 L158 69 M152 63 L158 69 L152 75" fill="none" stroke="#ED764B" stroke-width="2.2"/>`;

  function box(x, y, label) {
    s += `<rect x="${x}" y="${y}" width="38" height="30" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${x + 19}" y="${y + 21}" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${label}</text>`;
  }

  // ㉡ (quotient on top)
  box(232, 14, qBlank);
  // ㉠ (divisor on left)
  box(172, 54, dBlank);
  // division bracket
  s += `<path d="M216 50 Q225 69 216 88" fill="none" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<line x1="216" y1="50" x2="282" y2="50" stroke="#1B3A5B" stroke-width="2"/>`;
  // ㉢ (dividend inside)
  box(232, 56, aBlank);

  s += `</svg>`;
  return s;
}

/**
 * drawLongDivOrderw319(input) : 기호(㉠~㉣)가 붙은 4개의 세로 나눗셈 상자를 그린다.
 * 필드: { items: [{ label: string, d: number, a: number }] }
 * 예시: { items: [{ label: "㉠", d: 3, a: 90 }, { label: "㉡", d: 2, a: 64 }, { label: "㉢", d: 6, a: 84 }, { label: "㉣", d: 7, a: 84 }] }
 */
function drawLongDivOrderw319(input) {
  const items = input.items || [];
  const W = 310, H = 126;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="6" fill="#D9F0E9" fill-opacity="0.35" stroke="#176E5C" stroke-width="1.5"/>`;
  const pos = [
    [32, 24],
    [172, 24],
    [32, 74],
    [172, 74]
  ];
  for (let i = 0; i < items.length && i < 4; i++) {
    const [x, y] = pos[i];
    const it = items[i];
    s += `<text x="${x}" y="${y + 23}" font-size="16" fill="#E2553A" font-family="sans-serif" font-weight="bold">${it.label}</text>`;
    s += `<text x="${x + 34}" y="${y + 24}" font-size="18" fill="#1B3A5B" text-anchor="end" font-family="sans-serif">${it.d}</text>`;
    s += `<path d="M${x + 39} ${y + 5} Q${x + 46} ${y + 18} ${x + 39} ${y + 31}" fill="none" stroke="#1B3A5B" stroke-width="1.8"/>`;
    s += `<line x1="${x + 39}" y1="${y + 5}" x2="${x + 84}" y2="${y + 5}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    const aStr = String(it.a);
    s += `<text x="${x + 52}" y="${y + 25}" font-size="18" fill="#1B3A5B" font-family="sans-serif" letter-spacing="4">${aStr}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawMunsalMulw319: function (input) { return drawMunsalMulw319(input); },
  drawVowelGridw319: function (input) { return drawVowelGridw319(input); },
  drawHorizToVertBlanksw319: function (input) { return drawHorizToVertBlanksw319(input); },
  drawLongDivOrderw319: function (input) { return drawLongDivOrderw319(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 4단계: 곱의 크기 비교
  T.push({
    id: 'w31901',
    name: '곱의 크기 비교하기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const isThreeByOne = R.int(0, 1) === 1;
      let a1, b1, a2, b2;
      if (isThreeByOne) {
        a1 = R.int(210, 890);
        b1 = R.int(3, 9);
      } else {
        a1 = R.int(21, 89);
        b1 = R.int(21, 89);
      }
      a2 = R.int(25, 89);
      b2 = R.int(25, 89);
      if (a1 === a2 && b1 === b2) b2 = b2 < 89 ? b2 + 1 : b2 - 1;

      const v1 = a1 * b1;
      const v2 = a2 * b2;
      const L = `${a1} \\times ${b1}`;
      const Rg = `${a2} \\times ${b2}`;
      const correctOp = v1 > v2 ? '>' : v1 < v2 ? '<' : '=';
      const correct = `$${L} ${correctOp} ${Rg}$`;

      const altA = a1 + R.pick([-10, 10, 20]);
      const altB = b2 + R.pick([-10, 10]);
      const wrongs = [
        `$${L} ${correctOp === '>' ? '<' : '>'} ${Rg}$`,
        `$${L} = ${Rg}$`,
        `$${altA} \\times ${b1} = ${Rg}$`,
        `$${L} = ${a2} \\times ${altB}$`,
        `$${altA} \\times ${b1} ${v1 >= v2 ? '<' : '>'} ${Rg}$`
      ];
      const isTrue = w => { const m = w.match(/(\d+) \\times (\d+) ([<>=]) (\d+) \\times (\d+)/); const x = m[1] * m[2], y = m[4] * m[5]; return (x > y ? '>' : x < y ? '<' : '=') === m[3]; };
      const extra = `$${a2} \\times ${b2} ${correctOp === '>' ? '>' : '<'} ${a1} \\times ${b1}$`;
      const ch = H.choices(R, correct, wrongs.concat([extra]).filter(w => !isTrue(w)));
      return {
        question: `두 곱의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawDecimalBoxE84H',
          input: { mode: 'compareCircle', left: `${a1} × ${b1}`, right: `${a2} × ${b2}` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${L} = ${v1}$, $${Rg} = ${v2}$이므로 $${L} ${correctOp} ${Rg}$이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 4단계: 문살 곱셈 방법
  T.push({
    id: 'w31902',
    name: '문살 곱셈 방법으로 계산하기',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const a1 = R.int(2, 6), a0 = R.int(2, 8);
      const b1 = R.int(1, 5), b0 = R.int(2, 7);
      const probA = a1 * 10 + a0;
      const probB = b1 * 10 + b0;
      const p1 = a1 * b1 * 100;
      const p2 = (a1 * b0 + a0 * b1) * 10;
      const p3 = a0 * b0;
      const tot = probA * probB;

      const correct = `${p1}, ${p2}, ${p3}, ${tot}`;
      const wrongs = [
        `${p1}, ${p2 + 10}, ${p3}, ${tot + 10}`,
        `${a1 * b1 * 10}, ${p2}, ${p3}, ${a1 * b1 * 10 + p2 + p3}`,
        `${p1}, ${a1 * b0 * 10}, ${p3}, ${p1 + a1 * b0 * 10 + p3}`,
        `${p1}, ${a0 * b1 * 10}, ${p3}, ${p1 + a0 * b1 * 10 + p3}`,
        `${p1 + 100}, ${p2}, ${p3}, ${tot + 100}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음은 중국에서 유래한 문살 곱셈 방법으로 $23 \\times 14$를 계산한 것입니다. 문살 곱셈 방법으로 $${probA} \\times ${probB}$를 계산할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMunsalMulw319',
          input: { exA: 23, exB: 14, probA, probB, blanks: ['㉠', '㉡', '㉢', '㉣'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$100$이 $${a1} \\times ${b1} = ${a1 * b1}$개이므로 ㉠$= ${p1}$, $10$이 $${a1} \\times ${b0} + ${a0} \\times ${b1} = ${a1 * b0 + a0 * b1}$개이므로 ㉡$= ${p2}$, $1$이 $${a0} \\times ${b0} = ${p3}$개이므로 ㉢$= ${p3}$이다. 따라서 ㉣$= ${p1} + ${p2} + ${p3} = ${tot}$이다.`
      };
    }
  });

  // 묶음 3 (번호 5, 6, 7, 8, 9, 10) - 1단계: 두 자리 수 ÷ 한 자리 수 가로셈
  T.push({
    id: 'w31903',
    name: '(두 자리 수) ÷ (한 자리 수) 가로셈',
    pages: [5, 6, 7, 8, 9, 10],
    level: 1,
    gen(R) {
      const pairs = [
        [60, 2], [80, 2], [40, 2], [60, 3], [90, 3], [80, 4],
        [46, 2], [64, 2], [84, 2], [39, 3], [69, 3], [96, 3],
        [48, 4], [84, 4], [55, 5], [66, 6], [77, 7], [88, 8], [99, 9],
        [72, 6], [84, 7], [96, 8], [75, 5], [52, 4]
      ];
      const [a, b] = R.pick(pairs);
      const ans = a / b;
      return {
        question: `나눗셈을 계산해 보세요.`,
        figure: {
          tool: 'drawMathBoxE13H',
          input: { mode: 'singleBox', text: `${a} ÷ ${b}` }
        },
        answer: ans,
        solution: `$${a} \\div ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 4 (번호 11, 12) - 2단계: 두 나눗셈식 계산하기
  T.push({
    id: 'w31904',
    name: '두 나눗셈의 몫 구하기',
    pages: [11, 12],
    level: 2,
    gen(R) {
      const isTens = R.int(0, 1) === 0;
      let a1, b1, a2, b2;
      if (isTens) {
        const list = [[40, 2], [60, 2], [80, 2], [60, 3], [90, 3], [80, 4], [50, 5], [70, 7], [90, 9]];
        [[a1, b1], [a2, b2]] = R.sample(list, 2);
      } else {
        const list = [[24, 2], [28, 2], [46, 2], [64, 2], [82, 2], [36, 3], [39, 3], [63, 3], [93, 3], [48, 4], [84, 4], [55, 5], [66, 6]];
        [[a1, b1], [a2, b2]] = R.sample(list, 2);
      }
      const q1 = a1 / b1, q2 = a2 / b2;
      const correct = `㉠ ${q1}, ㉡ ${q2}`;
      const wrongs = [
        `㉠ ${q2}, ㉡ ${q1}`,
        `㉠ ${q1 + 10}, ㉡ ${q2}`,
        `㉠ ${q1}, ㉡ ${q2 + 10}`,
        `㉠ ${q1 + 1}, ㉡ ${q2 - 1}`,
        `㉠ ${q1 - 1}, ㉡ ${q2 + 1}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivDiagramE70H',
          input: {
            mode: 'eqLines',
            lines: [`(1) ${a1} ÷ ${b1} = [㉠]`, `(2) ${a2} ÷ ${b2} = [㉡]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\div ${b1} = ${q1}$이므로 ㉠$= ${q1}$이고, $${a2} \\div ${b2} = ${q2}$이므로 ㉡$= ${q2}$이다.`
      };
    }
  });

  // 묶음 5 (번호 13, 14, 15) - 1단계: 도식 빈칸에 알맞은 몫 구하기
  T.push({
    id: 'w31905',
    name: '나눗셈 도식의 빈칸 채우기',
    pages: [13, 14, 15],
    level: 1,
    gen(R) {
      const style = R.pick(['ribbon', 'arc', 'flow']);
      const list = [
        [40, 2], [60, 2], [80, 2], [60, 3], [90, 3], [40, 4], [80, 4],
        [48, 2], [62, 2], [84, 2], [39, 3], [63, 3], [93, 3], [44, 4], [88, 4], [55, 5], [77, 7]
      ];
      const [a, b] = R.pick(list);
      const ans = a / b;
      let figure;
      if (style === 'ribbon') {
        figure = {
          tool: 'drawMulDiagramE86H',
          input: { mode: 'ribbon', left: a, op: `÷ ${b}`, blank: '□' }
        };
      } else if (style === 'arc') {
        figure = {
          tool: 'drawMul2DiagE88H',
          input: { mode: 'arcFlow', start: a, op: `÷ ${b}`, blank: '□', color: R.pick(['분홍', '초록', '파랑']) }
        };
      } else {
        figure = {
          tool: 'drawMulDiagramE48H',
          input: { mode: 'flowOp', start: a, op: `÷ ${b}`, end: '□' }
        };
      }
      return {
        question: `□ 안에 알맞은 수를 쓰세요.`,
        figure,
        answer: ans,
        solution: `$${a} \\div ${b} = ${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 6 (번호 16, 17) - 2단계: 몇십 ÷ 몇의 몫 크기 비교
  T.push({
    id: 'w31906',
    name: '(몇십) ÷ (몇)의 몫의 크기 비교하기',
    pages: [16, 17],
    level: 2,
    gen(R) {
      const list = [
        [40, 2], [60, 2], [80, 2], [30, 3], [60, 3], [90, 3],
        [40, 4], [80, 4], [50, 5], [60, 6], [70, 7], [80, 8], [90, 9]
      ];
      const [[a1, b1], [a2, b2]] = R.sample(list, 2);
      const q1 = a1 / b1, q2 = a2 / b2;
      const op = q1 > q2 ? '>' : q1 < q2 ? '<' : '=';
      const L = `${a1} \\div ${b1}`, Rg = `${a2} \\div ${b2}`;
      const correct = `$${L} ${op} ${Rg}$`;

      const otherOps = ['>', '<', '='].filter(x => x !== op);
      const wrongs = otherOps.map(o => `$${L} ${o} ${Rg}$`);
      const rest = R.shuffle(list.filter(p => !(p[0] === a1 && p[1] === b1) && !(p[0] === a2 && p[1] === b2)));
      for (const p of rest.slice(0, 3)) {
        const x = p[0] / p[1];
        const bad = R.pick(['>', '<', '='].filter(o => o !== (x > q2 ? '>' : x < q2 ? '<' : '=')));
        wrongs.push(`$${p[0]} \\div ${p[1]} ${bad} ${Rg}$`);
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `두 나눗셈의 몫의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawDecimalBoxE84H',
          input: { mode: 'compareCircle', left: `${a1} ÷ ${b1}`, right: `${a2} ÷ ${b2}` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${L} = ${q1}$, $${Rg} = ${q2}$이므로 $${L} ${op} ${Rg}$이다.`
      };
    }
  });

  // 묶음 7 (번호 18, 19, 20, 21, 22, 23) - 4단계: (몇십) ÷ (몇) 문장제
  T.push({
    id: 'w31907',
    name: '(몇십) ÷ (몇)의 활용 문장제',
    pages: [18, 19, 20, 21, 22, 23],
    level: 4,
    gen(R) {
      const pairs = [
        [40, 2], [60, 2], [80, 2], [60, 3], [90, 3], [80, 4], [50, 5], [60, 6], [80, 8]
      ];
      const [total, div] = R.pick(pairs);
      const ans = total / div;
      const items = [
        { name: '색연필', unit: '자루' },
        { name: '초콜릿', unit: '개' },
        { name: '수수깡', unit: '개' },
        { name: '귤', unit: '개' },
        { name: '연필', unit: '자루' },
        { name: '사탕', unit: '개' }
      ];
      const it = R.pick(items);
      const isQuotient = R.int(0, 1) === 0;
      let question;
      if (isQuotient) {
        question = `${it.name} $${total}$${it.unit}를 한 명에게 $${div}$${it.unit}씩 똑같이 나누어 주려고 합니다. ${it.name}을 몇 명에게 나누어 줄 수 있는지 구해 보세요.`;
      } else {
        question = `${it.name} $${total}$${it.unit}를 $${div}$명이 똑같이 나누어 가지려고 합니다. 한 사람이 몇 ${it.unit}씩 가지게 되는지 구해 보세요.`;
      }
      return {
        question,
        answer: ans,
        solution: `$${total} \\div ${div} = ${ans}$이므로 답은 $${ans}$이다.`
      };
    }
  });

  // 묶음 8 (번호 24, 25) - 4단계: 몫이 10(또는 20, 30)인 나눗셈을 색칠했을 때 나타나는 한글 모음
  T.push({
    id: 'w31908',
    name: '몫이 같은 나눗셈을 찾아 한글 모음 만들기',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const targetQ = 10;
      const yesPool = [];
      const noPool = [];
      for (let d = 2; d <= 9; d++) {
        for (const q of [10, 20, 30, 40]) {
          if (d * q <= 90) {
            const expr = `${d * q} ÷ ${d}`;
            if (q === targetQ) yesPool.push(expr);
            else noPool.push(expr);
          }
        }
      }
      const shapes = [
        { vowel: 'ㅏ', mask: [[1, 0, 0], [1, 1, 0], [1, 0, 0]] },
        { vowel: 'ㅓ', mask: [[0, 0, 1], [0, 1, 1], [0, 0, 1]] },
        { vowel: 'ㅗ', mask: [[0, 1, 0], [0, 1, 0], [1, 1, 1]] },
        { vowel: 'ㅜ', mask: [[1, 1, 1], [0, 1, 0], [0, 1, 0]] },
        { vowel: 'ㅡ', mask: [[0, 0, 0], [1, 1, 1], [0, 0, 0]] }
      ];
      const sh = R.pick(shapes);
      const yesPick = R.shuffle(yesPool);
      const noPick = R.shuffle(noPool);
      let yi = 0, ni = 0;
      const cells = [[], [], []];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          if (sh.mask[r][c] === 1) {
            cells[r][c] = yesPick[yi++ % yesPick.length];
          } else {
            cells[r][c] = noPick[ni++ % noPick.length];
          }
        }
      }
      const allVowels = ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ'];
      const ch = H.choices(R, sh.vowel, allVowels.filter(v => v !== sh.vowel));
      return {
        question: `몫이 $${targetQ}$인 나눗셈을 모두 찾아 색칠하였을 때 나타나는 한글 모음을 고르세요.`,
        figure: {
          tool: 'drawVowelGridw319',
          input: { cells }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `몫이 $${targetQ}$인 칸을 모두 색칠하면 한글 모음 '${sh.vowel}' 모양이 나타난다.`
      };
    }
  });

  // 묶음 9 (번호 26, 27) - 3단계: 가로 나눗셈식을 세로 나눗셈식으로 나타내기
  T.push({
    id: 'w31909',
    name: '나눗셈식을 세로로 나타내기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const list = [
        [24, 2], [28, 2], [42, 2], [46, 2], [48, 2], [62, 2], [64, 2], [82, 2], [84, 2], [86, 2],
        [36, 3], [39, 3], [63, 3], [69, 3], [93, 3], [96, 3],
        [44, 4], [48, 4], [84, 4], [88, 4], [55, 5], [66, 6], [77, 7], [88, 8], [99, 9]
      ];
      const [a, d] = R.pick(list);
      const q = a / d;
      const correct = `㉠ ${d}, ㉡ ${q}, ㉢ ${a}`;
      const wrongs = [
        `㉠ ${q}, ㉡ ${d}, ㉢ ${a}`,
        `㉠ ${d}, ㉡ ${a}, ㉢ ${q}`,
        `㉠ ${a}, ㉡ ${q}, ㉢ ${d}`,
        `㉠ ${a}, ㉡ ${d}, ㉢ ${q}`,
        `㉠ ${d}, ㉡ ${q + 1}, ㉢ ${a}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `나눗셈식을 세로로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawHorizToVertBlanksw319',
          input: { eqText: `${a} ÷ ${d} = ${q}`, dBlank: '㉠', qBlank: '㉡', aBlank: '㉢' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\div ${d} = ${q}$에서 나누는 수 ㉠은 $${d}$, 몫 ㉡은 $${q}$, 나누어지는 수 ㉢은 $${a}$이다.`
      };
    }
  });

  // 묶음 10 (번호 28, 29, 30, 31) - 2단계: 내림이 없는 두 세로 나눗셈 계산
  T.push({
    id: 'w31910',
    name: '내림이 없는 두 나눗셈의 몫 구하기',
    pages: [28, 29, 30, 31],
    level: 2,
    gen(R) {
      const list = [
        [24, 2], [26, 2], [28, 2], [42, 2], [46, 2], [48, 2], [62, 2], [64, 2], [82, 2], [84, 2], [86, 2],
        [36, 3], [39, 3], [63, 3], [69, 3], [93, 3], [96, 3],
        [48, 4], [84, 4], [88, 4]
      ];
      const [[a1, b1], [a2, b2]] = R.sample(list, 2);
      const q1 = a1 / b1, q2 = a2 / b2;
      const correct = `(1) ${q1}, (2) ${q2}`;
      const wrongs = [
        `(1) ${q2}, (2) ${q1}`,
        `(1) ${q1 + 10}, (2) ${q2}`,
        `(1) ${q1}, (2) ${q2 + 10}`,
        `(1) ${q1 + 1}, (2) ${q2 - 1}`,
        `(1) ${q1 - 1}, (2) ${q2 + 1}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `(1), (2)의 나눗셈의 몫을 차례로 바르게 구한 것을 고르세요.\n(1) $${a1} \\div ${b1}$   (2) $${a2} \\div ${b2}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${a1} \\div ${b1} = ${q1}$, (2) $${a2} \\div ${b2} = ${q2}$이다.`
      };
    }
  });

  // 묶음 11 (번호 32) - 2단계: 내림이 없는 세로 나눗셈
  T.push({
    id: 'w31911',
    name: '내림이 없는 (몇십몇) ÷ (몇) 세로셈',
    pages: [32],
    level: 2,
    gen(R) {
      const list = [
        [24, 2], [26, 2], [28, 2], [42, 2], [46, 2], [48, 2], [62, 2], [64, 2], [68, 2], [82, 2], [84, 2], [86, 2],
        [36, 3], [39, 3], [63, 3], [69, 3], [93, 3], [96, 3],
        [48, 4], [84, 4], [88, 4], [55, 5], [66, 6], [77, 7], [88, 8], [99, 9]
      ];
      const [a, d] = R.pick(list);
      const ans = a / d;
      return {
        question: `나눗셈의 몫을 구해 보세요.`,
        figure: {
          tool: 'drawLongDivE91H',
          input: { mode: 'basic', d, dividend: a }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 12 (번호 33, 34, 35, 36, 37, 38) - 2단계: 세로 나눗셈 (몇십÷몇, 내림이 있는 나눗셈 포함)
  T.push({
    id: 'w31912',
    name: '(두 자리 수) ÷ (한 자리 수) 세로셈',
    pages: [33, 34, 35, 36, 37, 38],
    level: 2,
    gen(R) {
      const list = [
        [48, 2], [64, 2], [84, 2], [96, 3], [84, 4],
        [50, 5], [60, 2], [80, 4], [90, 3], [60, 3], [70, 7], [80, 2],
        [65, 5], [75, 5], [85, 5], [90, 5], [70, 5], [60, 4], [80, 5], [72, 6], [84, 7]
      ];
      const [a, d] = R.pick(list);
      const ans = a / d;
      return {
        question: `나눗셈을 계산해 보세요.`,
        figure: {
          tool: 'drawLongDivE91H',
          input: { mode: 'basic', d, dividend: a }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 13 (번호 39, 40, 41, 42, 43) - 2단계: 상자 안 가로 나눗셈
  T.push({
    id: 'w31913',
    name: '상자 안의 나눗셈 계산하기',
    pages: [39, 40, 41, 42, 43],
    level: 2,
    gen(R) {
      const list = [
        [60, 2], [80, 2], [60, 3], [90, 3], [80, 4],
        [48, 2], [64, 2], [86, 2], [69, 3], [96, 3], [84, 4], [55, 5], [66, 6], [77, 7], [88, 8],
        [84, 6], [72, 6], [96, 6], [75, 5], [85, 5], [72, 4], [91, 7], [96, 8]
      ];
      const [a, d] = R.pick(list);
      const ans = a / d;
      return {
        question: `나눗셈을 계산해 보세요.`,
        figure: {
          tool: 'drawDivDiagramE70H',
          input: { mode: 'textBox', lines: [`${a} ÷ ${d}`] }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 14 (번호 44, 45) - 3단계: 연속 화살표 나눗셈
  T.push({
    id: 'w31914',
    name: '연속 나눗셈 도식의 빈칸 채우기',
    pages: [44, 45],
    level: 3,
    gen(R) {
      const triples = [
        [96, 3, 4], [96, 2, 4], [96, 4, 2], [84, 2, 3], [84, 3, 2],
        [72, 2, 3], [72, 3, 2], [64, 2, 4], [48, 2, 3], [48, 2, 4],
        [24, 2, 3], [36, 3, 2], [60, 2, 3], [60, 3, 2], [80, 2, 4],
        [90, 3, 3], [88, 2, 4], [96, 2, 3], [75, 5, 3], [90, 5, 3]
      ];
      const [start, d1, d2] = R.pick(triples);
      const v1 = start / d1;
      const v2 = v1 / d2;
      const correct = `㉠ ${v1}, ㉡ ${v2}`;
      const wrongs = [
        `㉠ ${v2}, ㉡ ${v1}`,
        `㉠ ${v1}, ㉡ ${v2 + 2}`,
        `㉠ ${v1 + d1}, ㉡ ${v2 + 1}`,
        `㉠ ${start / d2}, ㉡ ${v2}`,
        `㉠ ${v1 - 2}, ㉡ ${v2 - 1}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivFlowMatchE71H',
          input: {
            mode: 'arcFlow',
            start,
            steps: [
              { op: `÷ ${d1}`, val: '㉠' },
              { op: `÷ ${d2}`, val: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${start} \\div ${d1} = ${v1}$이므로 ㉠$= ${v1}$이고, $${v1} \\div ${d2} = ${v2}$이므로 ㉡$= ${v2}$이다.`
      };
    }
  });

  // 묶음 15 (번호 46, 47) - 3단계: 몫이 다른 하나 찾기
  T.push({
    id: 'w31915',
    name: '몫이 다른 나눗셈 찾기',
    pages: [46, 47],
    level: 3,
    gen(R) {
      const qGroups = [
        { q: 11, oddQ: 10, eqs: ['22 ÷ 2', '33 ÷ 3', '44 ÷ 4', '55 ÷ 5', '66 ÷ 6', '77 ÷ 7', '88 ÷ 8', '99 ÷ 9'], odds: ['20 ÷ 2', '40 ÷ 4', '60 ÷ 6', '80 ÷ 8'] },
        { q: 12, oddQ: 13, eqs: ['24 ÷ 2', '36 ÷ 3', '48 ÷ 4', '60 ÷ 5', '72 ÷ 6', '84 ÷ 7', '96 ÷ 8'], odds: ['26 ÷ 2', '39 ÷ 3', '52 ÷ 4', '65 ÷ 5'] },
        { q: 14, oddQ: 12, eqs: ['28 ÷ 2', '42 ÷ 3', '56 ÷ 4', '70 ÷ 5', '84 ÷ 6', '98 ÷ 7'], odds: ['24 ÷ 2', '36 ÷ 3', '48 ÷ 4', '72 ÷ 6'] },
        { q: 16, oddQ: 15, eqs: ['32 ÷ 2', '48 ÷ 3', '64 ÷ 4', '80 ÷ 5', '96 ÷ 6'], odds: ['30 ÷ 2', '45 ÷ 3', '60 ÷ 4', '75 ÷ 5'] },
        { q: 20, oddQ: 30, eqs: ['40 ÷ 2', '60 ÷ 3', '80 ÷ 4'], odds: ['60 ÷ 2', '90 ÷ 3'] },
        { q: 32, oddQ: 12, eqs: ['64 ÷ 2', '96 ÷ 3'], odds: ['48 ÷ 4', '36 ÷ 3', '72 ÷ 6'] }
      ];
      const grp = R.pick(qGroups);
      const use4 = grp.eqs.length >= 3 && R.int(0, 1) === 0;
      const count = use4 ? 4 : 3;
      const labels = use4 ? ['가', '나', '다', '라'] : ['가', '나', '다'];
      const samePick = R.sample(grp.eqs, count - 1);
      const oddExpr = R.pick(grp.odds);
      const oddIdx = R.int(0, count - 1);

      const lines = [];
      let si = 0;
      for (let i = 0; i < count; i++) {
        const ex = i === oddIdx ? oddExpr : samePick[si++];
        lines.push(`${labels[i]}. ${ex}`);
      }
      const correct = labels[oddIdx];
      const fillers = use4 ? ['가, 나'] : ['가, 나', '나, 다'];
      const ch = H.choices(R, correct, labels.filter(x => x !== correct).concat(fillers));
      return {
        question: `몫이 다른 하나를 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawDivDiagramE70H',
          input: { mode: 'textBox', lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${ correct }는 몫이 $${grp.oddQ}$이고, 나머지는 모두 몫이 $${grp.q}$이다.`
      };
    }
  });

  // 묶음 16 (번호 48, 49, 50, 51) - 4단계: 내림이 없는 (몇십몇) ÷ (몇) 문장제
  T.push({
    id: 'w31916',
    name: '내림이 없는 (몇십몇) ÷ (몇) 문장제',
    pages: [48, 49, 50, 51],
    level: 4,
    gen(R) {
      const scenarios = [
        { type: 'team', divs: [2, 3], qs: [11, 12, 13, 14, 21, 22, 23, 31, 32] },
        { type: 'fruit', divs: [2, 3, 4], qs: [11, 12, 13, 14, 21, 22] },
        { type: 'friends', divs: [3, 4], qs: [11, 12, 13, 21, 22] }
      ];
      const sc = R.pick(scenarios);
      const d = R.pick(sc.divs);
      const validQs = sc.qs.filter(q => (q % 10) * d < 10 && Math.floor(q / 10) * d < 10);
      const q = R.pick(validQs);
      const total = d * q;

      let question;
      if (sc.type === 'team') {
        const game = R.pick(['피구', '줄다리기', '발야구', '달리기']);
        const teamWord = d === 2 ? '두 편' : '세 편';
        question = `학생 $${total}$명이 ${teamWord}으로 똑같이 나누어서 ${game} 시합을 하려고 합니다. 한 편을 몇 명씩 하면 되는지 구해 보세요.`;
      } else if (sc.type === 'fruit') {
        const fruit = R.pick(['단감', '사과', '배', '참외', '복숭아']);
        const famWord = d === 2 ? '두 가구' : d === 3 ? '세 가구' : '네 가구';
        question = `한 상자에 ${fruit}${H.josa(fruit, '이가')} $${total}$개 들어 있습니다. ${famWord}에서 똑같이 나누어 먹으려고 합니다. 한 가구에서 먹을 수 있는 ${fruit}${H.josa(fruit, '은는')} 몇 개인지 구해 보세요.`;
      } else {
        const names3 = ['혜진, 혜정, 혜림이는', '민수, 지우, 도윤이는', '서연, 하은, 지민이는'];
        const names4 = ['민준, 서준, 도윤, 예준이는', '수아, 지아, 서아, 윤아는'];
        const who = d === 3 ? R.pick(names3) : R.pick(names4);
        const item = R.pick(['구슬', '사탕', '딱지', '스티커']);
        question = `${who} $${total}$개의 ${item}${H.josa(item, '을를')} 똑같이 나누어 가지려고 합니다. 한 사람이 몇 개씩 가지면 되는지 구해 보세요.`;
      }
      return {
        question,
        answer: q,
        solution: `$${total} \\div ${d} = ${q}$이므로 답은 $${q}$이다.`
      };
    }
  });

  // 묶음 17 (번호 52, 53) - 2단계: 내림이 있는 (몇십몇) ÷ (몇) 세로셈 (몫이 10대)
  T.push({
    id: 'w31917',
    name: '내림이 있는 (몇십몇) ÷ (몇) 세로셈 (1)',
    pages: [52, 53],
    level: 2,
    gen(R) {
      const list = [
        [32, 2], [34, 2], [36, 2], [38, 2],
        [42, 3], [45, 3], [48, 3],
        [52, 4], [56, 4], [64, 4], [68, 4], [72, 4], [76, 4],
        [65, 5], [75, 5], [85, 5], [95, 5],
        [72, 6], [78, 6], [84, 6], [96, 6],
        [84, 7], [91, 7], [98, 7],
        [96, 8]
      ];
      const [a, d] = R.pick(list);
      const ans = a / d;
      return {
        question: `나눗셈을 계산해 보세요.`,
        figure: {
          tool: 'drawLongDivE91H',
          input: { mode: 'basic', d, dividend: a }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 18 (번호 54) - 2단계: 내림이 있는 (몇십몇) ÷ (몇) 세로셈 (2)
  T.push({
    id: 'w31918',
    name: '내림이 있는 (몇십몇) ÷ (몇) 세로셈 (2)',
    pages: [54],
    level: 2,
    gen(R) {
      const list = [
        [52, 2], [54, 2], [56, 2], [58, 2], [72, 2], [74, 2], [76, 2], [78, 2], [92, 2], [94, 2], [96, 2], [98, 2],
        [51, 3], [54, 3], [57, 3], [72, 3], [75, 3], [78, 3], [81, 3], [84, 3], [87, 3],
        [60, 4], [64, 4], [68, 4], [72, 4], [76, 4], [92, 4], [96, 4]
      ];
      const [a, d] = R.pick(list);
      const ans = a / d;
      return {
        question: `나눗셈을 계산해 보세요.`,
        figure: {
          tool: 'drawLongDivE91H',
          input: { mode: 'basic', d, dividend: a }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 19 (번호 55, 56, 57) - 2단계: 내림이 있는 두 나눗셈 가로셈
  T.push({
    id: 'w31919',
    name: '내림이 있는 두 나눗셈 계산하기',
    pages: [55, 56, 57],
    level: 2,
    gen(R) {
      const list = [
        [72, 6], [84, 6], [96, 6], [78, 6],
        [65, 5], [75, 5], [85, 5], [95, 5],
        [52, 4], [56, 4], [68, 4], [76, 4],
        [42, 3], [48, 3], [54, 3], [57, 3], [72, 3], [84, 3],
        [84, 7], [91, 7], [98, 7], [96, 8]
      ];
      const [[a1, b1], [a2, b2]] = R.sample(list, 2);
      const q1 = a1 / b1, q2 = a2 / b2;
      const correct = `㉠ ${q1}, ㉡ ${q2}`;
      const wrongs = [
        `㉠ ${q2}, ㉡ ${q1}`,
        `㉠ ${q1 + 1}, ㉡ ${q2}`,
        `㉠ ${q1}, ㉡ ${q2 + 1}`,
        `㉠ ${q1 + 2}, ㉡ ${q2 - 1}`,
        `㉠ ${q1 - 1}, ㉡ ${q2 + 2}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivDiagramE70H',
          input: {
            mode: 'eqLines',
            lines: [`(1) ${a1} ÷ ${b1} = [㉠]`, `(2) ${a2} ÷ ${b2} = [㉡]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\div ${b1} = ${q1}$이므로 ㉠$= ${q1}$이고, $${a2} \\div ${b2} = ${q2}$이므로 ㉡$= ${q2}$이다.`
      };
    }
  });

  // 묶음 20 (번호 58, 59) - 3단계: 몫이 같은 것끼리 / 알맞은 몫 짝 짓기 (선 잇기 금지 → 객관식 전환)
  T.push({
    id: 'w31920',
    name: '나눗셈의 몫을 비교하여 알맞게 짝 짓기',
    pages: [58, 59],
    level: 3,
    gen(R) {
      const pool = [
        { q: 12, eqs: ['36 ÷ 3', '48 ÷ 4', '60 ÷ 5', '72 ÷ 6', '84 ÷ 7', '96 ÷ 8'] },
        { q: 13, eqs: ['39 ÷ 3', '52 ÷ 4', '65 ÷ 5', '78 ÷ 6', '91 ÷ 7'] },
        { q: 14, eqs: ['42 ÷ 3', '56 ÷ 4', '70 ÷ 5', '84 ÷ 6', '98 ÷ 7'] },
        { q: 15, eqs: ['45 ÷ 3', '60 ÷ 4', '75 ÷ 5', '90 ÷ 6'] },
        { q: 16, eqs: ['48 ÷ 3', '64 ÷ 4', '80 ÷ 5', '96 ÷ 6'] },
        { q: 17, eqs: ['51 ÷ 3', '68 ÷ 4', '85 ÷ 5'] },
        { q: 18, eqs: ['54 ÷ 3', '72 ÷ 4', '90 ÷ 5'] },
        { q: 19, eqs: ['57 ÷ 3', '76 ÷ 4', '95 ÷ 5'] }
      ];
      const picked = R.sample(pool, 3);
      const [g1, g2, g3] = picked;
      const e1 = R.pick(g1.eqs), e2 = R.pick(g2.eqs), e3 = R.pick(g3.eqs);

      const correct = `(1) ${g1.q}, (2) ${g2.q}, (3) ${g3.q}`;
      const wrongs = [
        `(1) ${g2.q}, (2) ${g1.q}, (3) ${g3.q}`,
        `(1) ${g1.q}, (2) ${g3.q}, (3) ${g2.q}`,
        `(1) ${g3.q}, (2) ${g2.q}, (3) ${g1.q}`,
        `(1) ${g2.q}, (2) ${g3.q}, (3) ${g1.q}`,
        `(1) ${g3.q}, (2) ${g1.q}, (3) ${g2.q}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 세 나눗셈의 몫을 (1), (2), (3)의 순서대로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivDiagramE70H',
          input: {
            mode: 'textBox',
            lines: [`(1) ${e1}`, `(2) ${e2}`, `(3) ${e3}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${e1.replace('÷', '\\div')} = ${g1.q}$, (2) $${e2.replace('÷', '\\div')} = ${g2.q}$, (3) $${e3.replace('÷', '\\div')} = ${g3.q}$이다.`
      };
    }
  });

  // 묶음 21 (번호 60) - 4단계: 4개의 세로 나눗셈의 몫이 큰 것부터 차례로 기호 쓰기
  T.push({
    id: 'w31921',
    name: '세로 나눗셈의 몫의 크기 비교하기',
    pages: [60],
    level: 4,
    gen(R) {
      const pool = [
        { q: 32, d: 2, a: 64 },
        { q: 30, d: 3, a: 90 },
        { q: 28, d: 3, a: 84 },
        { q: 24, d: 4, a: 96 },
        { q: 21, d: 4, a: 84 },
        { q: 18, d: 5, a: 90 },
        { q: 16, d: 6, a: 96 },
        { q: 14, d: 6, a: 84 },
        { q: 13, d: 7, a: 91 },
        { q: 12, d: 7, a: 84 }
      ];
      const picked = R.sample(pool, 4);
      const syms = ['㉠', '㉡', '㉢', '㉣'];
      const items = picked.map((p, i) => ({ label: syms[i], d: p.d, a: p.a, q: p.q }));
      const sorted = items.slice().sort((x, y) => y.q - x.q);
      const ord = sorted.map(x => x.label);

      const correct = `${ord[0]}, ${ord[1]}, ${ord[2]}, ${ord[3]}`;
      const wrongs = [
        `${ord[1]}, ${ord[0]}, ${ord[2]}, ${ord[3]}`,
        `${ord[0]}, ${ord[2]}, ${ord[1]}, ${ord[3]}`,
        `${ord[3]}, ${ord[2]}, ${ord[1]}, ${ord[0]}`,
        `${ord[2]}, ${ord[0]}, ${ord[1]}, ${ord[3]}`,
        `${ord[0]}, ${ord[1]}, ${ord[3]}, ${ord[2]}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `몫이 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawLongDivOrderw319',
          input: { items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $${items[0].a} \\div ${items[0].d} = ${items[0].q}$, ㉡ $${items[1].a} \\div ${items[1].d} = ${items[1].q}$, ㉢ $${items[2].a} \\div ${items[2].d} = ${items[2].q}$, ㉣ $${items[3].a} \\div ${items[3].d} = ${items[3].q}$이므로 몫이 큰 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 22 (번호 61) - 3단계: 3개의 가로 나눗셈의 몫이 큰 것부터 순서대로 고르기
  T.push({
    id: 'w31922',
    name: '가로 나눗셈의 몫의 크기 비교하기',
    pages: [61],
    level: 3,
    gen(R) {
      const pool = [
        { q: 19, a: 57, d: 3 },
        { q: 18, a: 72, d: 4 },
        { q: 17, a: 85, d: 5 },
        { q: 16, a: 48, d: 3 },
        { q: 15, a: 30, d: 2 },
        { q: 14, a: 84, d: 6 },
        { q: 13, a: 65, d: 5 },
        { q: 12, a: 84, d: 7 }
      ];
      const picked = R.sample(pool, 3);
      const syms = ['가', '나', '다'];
      const items = picked.map((p, i) => ({ label: syms[i], a: p.a, d: p.d, q: p.q }));
      const sorted = items.slice().sort((x, y) => y.q - x.q);
      const ord = sorted.map(x => x.label);

      const correct = `${ord[0]}, ${ord[1]}, ${ord[2]}`;
      const wrongs = [
        `${ord[0]}, ${ord[2]}, ${ord[1]}`,
        `${ord[1]}, ${ord[0]}, ${ord[2]}`,
        `${ord[1]}, ${ord[2]}, ${ord[0]}`,
        `${ord[2]}, ${ord[0]}, ${ord[1]}`,
        `${ord[2]}, ${ord[1]}, ${ord[0]}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `몫이 큰 것부터 순서대로 기호를 바르게 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawDivDiagramE70H',
          input: {
            mode: 'textBox',
            lines: items.map(it => `${it.label}. ${it.a} ÷ ${it.d}`)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가. $${items[0].a} \\div ${items[0].d} = ${items[0].q}$, 나. $${items[1].a} \\div ${items[1].d} = ${items[1].q}$, 다. $${items[2].a} \\div ${items[2].d} = ${items[2].q}$이므로 몫이 큰 것부터 순서대로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 23 (번호 62, 63, 64, 65) - 4단계: 내림이 있는 (몇십몇) ÷ (몇) 문장제
  T.push({
    id: 'w31923',
    name: '내림이 있는 (몇십몇) ÷ (몇) 문장제',
    pages: [62, 63, 64, 65],
    level: 4,
    gen(R) {
      const pairs = [
        [76, 4], [68, 4], [72, 4], [92, 4], [96, 4],
        [75, 5], [85, 5], [95, 5],
        [78, 6], [84, 6], [96, 6],
        [84, 7], [91, 7], [98, 7],
        [96, 8], [57, 3], [72, 3], [84, 3]
      ];
      const [total, d] = R.pick(pairs);
      const ans = total / d;
      const mode = R.int(0, 2);
      let question;
      if (mode === 0) {
        const paper = R.pick(['색종이', '도화지', '한지']);
        question = `${paper} $${total}$장을 한 사람에게 $${d}$장씩 나누어 주면 몇 명에게 나누어 줄 수 있는지 구해 보세요.`;
      } else if (mode === 1) {
        const fruit = R.pick(['사과', '배', '귤', '토마토', '감자']);
        question = `${fruit} $${total}$개를 한 봉지에 $${d}$개씩 담으려고 합니다. ${fruit}${H.josa(fruit, '은는')} 모두 몇 봉지가 되는지 구해 보세요.`;
      } else {
        const paper = R.pick(['색종이', '색도화지', '스티커']);
        question = `${paper} $${total}$장을 $${d}$명에게 똑같이 나누어 주려고 합니다. 한 명에게 몇 장씩 나누어 줄 수 있는지 구해 보세요.`;
      }
      return {
        question,
        answer: ans,
        solution: `$${total} \\div ${d} = ${ans}$이므로 답은 $${ans}$이다.`
      };
    }
  });

  // 묶음 24 (번호 66, 67) - 4단계: 잘못된 세로 나눗셈을 바르게 고쳐 계산하기
  T.push({
    id: 'w31924',
    name: '잘못된 나눗셈을 바르게 고쳐 계산하기',
    pages: [66, 67],
    level: 4,
    gen(R) {
      const list = [
        [48, 3], [54, 3], [57, 3],
        [56, 4], [64, 4], [68, 4], [72, 4], [76, 4],
        [65, 5], [75, 5], [85, 5], [95, 5],
        [72, 6], [78, 6], [84, 6], [96, 6],
        [84, 7], [91, 7], [98, 7],
        [96, 8]
      ];
      const [a, d] = R.pick(list);
      const ans = a / d;
      const aDigits = [Math.floor(a / 10), a % 10];
      const sub1 = d * 10;
      const rem1 = a - sub1;
      return {
        question: `계산에서 잘못된 곳을 찾아 바르게 고쳐 계산했을 때의 몫을 구해 보세요.`,
        figure: {
          tool: 'drawLongDivE94H',
          input: {
            mode: 'wrongFix',
            d,
            dividend: aDigits,
            wrongQ: [1, 0],
            wrongRows: [
              { cells: [Math.floor(sub1 / 10), sub1 % 10], line: true },
              { cells: [Math.floor(rem1 / 10), rem1 % 10] }
            ]
          }
        },
        answer: ans,
        solution: `나머지 $${rem1}$이 나누는 수 $${d}$보다 크므로 $${rem1} \\div ${d} = ${rem1 / d}$을 더 계산해야 한다. 따라서 바른 몫은 $${ans}$이다.`
      };
    }
  });

  // 묶음 25 (번호 68, 69) - 3단계: 나눗셈의 몫과 나머지 각각 구하기
  T.push({
    id: 'w31925',
    name: '나눗셈의 몫과 나머지 구하기',
    pages: [68, 69],
    level: 3,
    gen(R) {
      const d = R.int(3, 8);
      const q = R.int(12, Math.floor(98 / d));
      const r = R.int(0, d - 1);
      const a = d * q + r;

      const correct = `몫: ${q}, 나머지: ${r}`;
      const rAlt1 = (r + 1) % d;
      const rAlt2 = (r + 2) % d;
      const wrongs = [
        `몫: ${q}, 나머지: ${rAlt1}`,
        `몫: ${q - 1}, 나머지: ${r + d}`,
        `몫: ${q + 1}, 나머지: ${r}`,
        `몫: ${q - 1}, 나머지: ${rAlt2}`,
        `몫: ${q + 2}, 나머지: ${rAlt1}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `나눗셈의 몫과 나머지를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLongDivE91H',
          input: { mode: 'basic', d, dividend: a }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${d} \\times ${q} + ${r} = ${a}$이므로 $${a} \\div ${d}$의 몫은 $${q}$이고 나머지는 $${r}$이다.`
      };
    }
  });

  return {
    unit: 'w319',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w319',e)}}
