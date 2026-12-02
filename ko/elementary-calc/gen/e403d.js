// ---- e403d
if(!CALLS['e403d']){CALLS['e403d']=1;try{
/**
 * drawDivOrderBoxese403d(input) : 3개의 나눗셈 식 상자와 그 아래에 번호를 써넣는 빈칸 상자를 그린다.
 * 필드: exprs(식 문자열 3개 배열), blanks(아래 상자 표시 문자열 3개 배열)
 * 예시: { exprs: ["368 ÷ 14", "648 ÷ 25", "614 ÷ 32"], blanks: ["㉠", "㉡", "㉢"] }
 */
function drawDivOrderBoxese403d(input) {
  const exprs = input.exprs || [];
  const blanks = input.blanks || ["㉠", "㉡", "㉢"];
  const W = 330, H = 96;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const xs = [10, 118, 226];
  for (let i = 0; i < 3; i++) {
    const x = xs[i];
    s += `<rect x="${x}" y="10" width="94" height="36" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${x + 47}" y="34" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${exprs[i] || ""}</text>`;
    const b = blanks[i] || "";
    const isBlank = b === "□" || /[㉠-㉭]/.test(b);
    s += `<rect x="${x + 31}" y="54" width="32" height="32" rx="4" fill="#FFFFFF" stroke="${isBlank ? '#E2553A' : '#176E5C'}" stroke-width="1.8"/>`;
    if (b && b !== "□") {
      s += `<text x="${x + 47}" y="76" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">${b}</text>`;
    }
  }
  s += `</svg>`;
  return s;
}

/**
 * drawCrossDivGride403d(input) : 가로·세로 방향으로 나누어 몫은 사각형 칸에, 나머지는 타원 칸에 적는 2x2 나눗셈 표를 그린다.
 * 필드: cells([[a,b],[c,d]]), hQ([위몫,아래몫]), hR([위나머지,아래나머지]), vQ([왼몫,오른몫]), vR([왼나머지,오른나머지])
 * 예시: { cells: [[854, 65], [54, 12]], hQ: ["㉠", "14"], hR: ["㉡", "6"], vQ: ["15", "5"], vR: ["44", "5"] }
 */
function drawCrossDivGride403d(input) {
  const cells = input.cells || [[854, 65], [54, 12]];
  const hQ = input.hQ || ["", ""];
  const hR = input.hR || ["", ""];
  const vQ = input.vQ || ["", ""];
  const vR = input.vR || ["", ""];
  const W = 310, H = 225;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 상단 가로 화살표와 ÷
  s += `<line x1="58" y1="22" x2="155" y2="22" stroke="#ED764B" stroke-width="3"/>`;
  s += `<polygon points="152,16 164,22 152,28" fill="#ED764B"/>`;
  s += `<circle cx="108" cy="22" r="11" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="108" y="27" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>`;

  // 좌측 세로 화살표와 ÷
  s += `<line x1="26" y1="52" x2="26" y2="120" stroke="#ED764B" stroke-width="3"/>`;
  s += `<polygon points="20,117 26,129 32,117" fill="#ED764B"/>`;
  s += `<circle cx="26" cy="85" r="11" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="26" y="90" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>`;

  const x0 = 50, y0 = 42, cw = 58, ch = 42;
  // 2x2 수 칸
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
      s += `<text x="${x + cw / 2}" y="${y + 27}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${cells[r][c]}</text>`;
    }
  }

  function drawVal(val, cx, cy) {
    if (!val || val === "□") return "";
    const isSym = /[㉠-㉭]/.test(String(val));
    const col = isSym ? "#E2553A" : "#1B3A5B";
    return `<text x="${cx}" y="${cy}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${col}" text-anchor="middle">${val}</text>`;
  }

  // 오른쪽 몫(사각형) + 나머지(타원)
  for (let r = 0; r < 2; r++) {
    const qx = x0 + 2 * cw, qy = y0 + r * ch;
    const isHQS = hQ[r] === "□" || /[㉠-㉭]/.test(String(hQ[r]));
    s += `<rect x="${qx}" y="${qy}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="${isHQS ? '#E2553A' : '#176E5C'}" stroke-width="1.5"/>`;
    s += drawVal(hQ[r], qx + cw / 2, qy + 27);

    const rx = qx + cw + 38, ry = qy + ch / 2;
    const isHRS = hR[r] === "□" || /[㉠-㉭]/.test(String(hR[r]));
    s += `<line x1="${qx + cw}" y1="${ry}" x2="${rx - 26}" y2="${ry}" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<ellipse cx="${rx}" cy="${ry}" rx="26" ry="18" fill="#FFFFFF" stroke="${isHRS ? '#E2553A' : '#176E5C'}" stroke-width="1.5"/>`;
    s += drawVal(hR[r], rx, ry + 6);
  }

  // 아래쪽 몫(사각형) + 나머지(타원)
  for (let c = 0; c < 2; c++) {
    const qx = x0 + c * cw, qy = y0 + 2 * ch;
    const isVQS = vQ[c] === "□" || /[㉠-㉭]/.test(String(vQ[c]));
    s += `<rect x="${qx}" y="${qy}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="${isVQS ? '#E2553A' : '#176E5C'}" stroke-width="1.5"/>`;
    s += drawVal(vQ[c], qx + cw / 2, qy + 27);

    const rx = qx + cw / 2, ry = qy + ch + 30;
    const isVRS = vR[c] === "□" || /[㉠-㉭]/.test(String(vR[c]));
    s += `<line x1="${rx}" y1="${qy + ch}" x2="${rx}" y2="${ry - 18}" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<ellipse cx="${rx}" cy="${ry}" rx="26" ry="18" fill="#FFFFFF" stroke="${isVRS ? '#E2553A' : '#176E5C'}" stroke-width="1.5"/>`;
    s += drawVal(vR[c], rx, ry + 6);
  }

  s += `</svg>`;
  return s;
}

/**
 * drawDivCheckRowe403d(input) : 나눗셈 가로식(A ÷ B = [몫] … [나머지])과 아래의 검산식(검산 B × [몫] + [나머지] = [나누어지는 수])을 그린다.
 * 필드: dividend(나누어지는 수), divisor(나누는 수), q(몫 칸), r(나머지 칸), cq(검산 몫 칸), cr(검산 나머지 칸), cdiv(검산 결과 칸)
 * 예시: { dividend: 244, divisor: 17, q: "㉠", r: "㉡", cq: "㉠", cr: "㉡", cdiv: "㉢" }
 */
function drawDivCheckRowe403d(input) {
  const dividend = input.dividend;
  const divisor = input.divisor;
  const q = input.q || "㉠";
  const r = input.r || "㉡";
  const cq = input.cq || "㉠";
  const cr = input.cr || "㉡";
  const cdiv = input.cdiv || "㉢";
  const W = 330, H = 98;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function box(x, y, w, h, val) {
    const isSym = val === "□" || /[㉠-㉭]/.test(String(val));
    let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#FFFFFF" stroke="${isSym ? '#E2553A' : '#176E5C'}" stroke-width="1.6"/>`;
    if (val && val !== "□") {
      out += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${isSym ? '#E2553A' : '#1B3A5B'}" text-anchor="middle">${val}</text>`;
    }
    return out;
  }

  // 첫 줄: 244 ÷ 17 = [q] … [r]
  s += `<text x="16" y="32" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${dividend} ÷ ${divisor} =</text>`;
  s += box(132, 10, 42, 30, q);
  s += `<text x="184" y="32" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">…</text>`;
  s += box(206, 10, 42, 30, r);

  // 둘째 줄: [검산] 17 × [cq] + [cr] = [cdiv]
  s += `<rect x="16" y="57" width="38" height="24" rx="5" fill="#ED764B"/>`;
  s += `<text x="35" y="74" font-family="sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle">검산</text>`;
  s += `<text x="64" y="76" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${divisor} ×</text>`;
  s += box(112, 54, 42, 30, cq);
  s += `<text x="162" y="76" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>`;
  s += box(180, 54, 42, 30, cr);
  s += `<text x="230" y="76" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">=</text>`;
  s += box(248, 54, 54, 30, cdiv);

  s += `</svg>`;
  return s;
}

/**
 * drawWheelDivReme403d(input) : 가운데 마름모 안의 수를 안쪽 원의 4개 수로 나누어 몫은 큰 원의 빈칸에, 나머지는 바깥 둥근 사각형에 적는 도식을 그린다.
 * 필드: center(가운데 세 자리 수), divisors([좌상,우상,좌하,우하]), quotients([좌상,우상,좌하,우하]), remainders([좌상,우상,좌하,우하])
 * 예시: { center: 708, divisors: [63, 29, 55, 34], quotients: ["㉠", "24", "12", "20"], remainders: ["㉡", "12", "48", "28"] }
 */
function drawWheelDivReme403d(input) {
  const center = input.center;
  const d = input.divisors || [63, 29, 55, 34];
  const q = input.quotients || ["", "", "", ""];
  const r = input.remainders || ["", "", "", ""];
  const W = 320, H = 230;
  const cx = 160, cy = 115, R1 = 80, R2 = 48;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 큰 원과 안쪽 원, 십자선
  s += `<circle cx="${cx}" cy="${cy}" r="${R1}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R2}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<line x1="${cx - R1}" y1="${cy}" x2="${cx + R1}" y2="${cy}" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<line x1="${cx}" y1="${cy - R1}" x2="${cx}" y2="${cy + R1}" stroke="#176E5C" stroke-width="1.5"/>`;

  // 가운데 마름모
  s += `<polygon points="${cx},${cy - 24} ${cx + 28},${cy} ${cx},${cy + 24} ${cx - 28},${cy}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="${cx}" y="${cy + 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${center}</text>`;

  // 안쪽 4개 나누는 수 (좌상, 우상, 좌하, 우하)
  const dPos = [
    [cx - 22, cy - 16],
    [cx + 22, cy - 16],
    [cx - 22, cy + 26],
    [cx + 22, cy + 26]
  ];
  for (let i = 0; i < 4; i++) {
    s += `<text x="${dPos[i][0]}" y="${dPos[i][1]}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${d[i]}</text>`;
  }

  // 큰 원의 4개 몫
  const qPos = [
    [cx - 44, cy - 38],
    [cx + 44, cy - 38],
    [cx - 44, cy + 49],
    [cx + 44, cy + 49]
  ];
  for (let i = 0; i < 4; i++) {
    const val = q[i];
    if (val && val !== "□") {
      const isSym = /[㉠-㉭]/.test(String(val));
      s += `<text x="${qPos[i][0]}" y="${qPos[i][1]}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${isSym ? '#E2553A' : '#1B3A5B'}" text-anchor="middle">${val}</text>`;
    }
  }

  // 네 모서리 화살표와 나머지 상자
  const arrows = [
    [cx - 58, cy - 58, cx - 72, cy - 72],
    [cx + 58, cy - 58, cx + 72, cy - 72],
    [cx - 58, cy + 58, cx - 72, cy + 72],
    [cx + 58, cy + 58, cx + 72, cy + 72]
  ];
  const rBoxes = [
    [16, 12],
    [252, 12],
    [16, 184],
    [252, 184]
  ];
  for (let i = 0; i < 4; i++) {
    const [x1, y1, x2, y2] = arrows[i];
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round"/>`;
    const dx = x2 - x1, dy = y2 - y1;
    const ux = dx > 0 ? 1 : -1, uy = dy > 0 ? 1 : -1;
    s += `<polyline points="${x2 - ux * 7},${y2} ${x2},${y2} ${x2},${y2 - uy * 7}" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;

    const [bx, by] = rBoxes[i];
    const val = r[i];
    const isSym = val === "□" || /[㉠-㉭]/.test(String(val));
    s += `<rect x="${bx}" y="${by}" width="52" height="34" rx="7" fill="#FFFFFF" stroke="${isSym ? '#E2553A' : '#176E5C'}" stroke-width="1.6"/>`;
    if (val && val !== "□") {
      s += `<text x="${bx + 26}" y="${by + 23}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${isSym ? '#E2553A' : '#1B3A5B'}" text-anchor="middle">${val}</text>`;
    }
  }

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawDivOrderBoxese403d: function (input) { return drawDivOrderBoxese403d(input); },
  drawCrossDivGride403d: function (input) { return drawCrossDivGride403d(input); },
  drawDivCheckRowe403d: function (input) { return drawDivCheckRowe403d(input); },
  drawWheelDivReme403d: function (input) { return drawWheelDivReme403d(input); }
};

REGISTER((function (H) {
  const T = [];

  // 몫이 두 자리 수이고 나머지가 있는 (세 자리 수) ÷ (두 자리 수) 생성 도우미
  function makeTwoDigitDiv(R) {
    for (let tries = 0; tries < 200; tries++) {
      const d = R.int(12, 74);
      const maxQ = Math.min(45, Math.floor((989 - (d - 1)) / d));
      if (maxQ < 11) continue;
      const q = R.int(11, maxQ);
      const q1 = Math.floor(q / 10);
      const q2 = q % 10;
      if (q2 === 0) continue;
      const r = R.int(1, d - 1);
      const dividend = d * q + r;
      if (dividend < 200 || dividend > 989) continue;
      const p1 = d * q1;
      const top2 = Math.floor(dividend / 10);
      const sub1 = top2 - p1;
      if (sub1 <= 0) continue;
      const rem1 = sub1 * 10 + (dividend % 10);
      const p2 = d * q2;
      if (rem1 - p2 !== r) continue;
      return { d, dividend, q, r, q1, q2, p1, rem1, p2 };
    }
    return { d: 18, dividend: 507, q: 28, r: 3, q1: 2, q2: 8, p1: 36, rem1: 147, p2: 144 };
  }

  // e403d01: page 1 - 세로셈의 계산 과정 빈칸 채우기
  T.push({
    id: 'e403d01',
    name: '몫이 두 자리 수이고 나머지가 있는 (세 자리 수)÷(두 자리 수) 세로셈 빈칸 채우기',
    pages: [1],
    level: 2,
    gen(R) {
      const { d, dividend, q, r, p1, rem1, p2 } = makeTwoDigitDiv(R);
      const mode = R.int(0, 1);
      let qRow, r1Val, r2Val, r3Val, r4Val, correct, wrongs;

      if (mode === 0) {
        // ㉠: 몫, ㉡: 첫 부분곱(d*q1), ㉢: 나머지
        qRow = ["[㉠]"];
        r1Val = ["[㉡]", ""];
        r2Val = [String(rem1)];
        r3Val = [String(p2)];
        r4Val = ["[㉢]"];
        correct = `㉠ ${q}, ㉡ ${p1}, ㉢ ${r}`;
        wrongs = [
          `㉠ ${q}, ㉡ ${p1 * 10}, ㉢ ${r}`,
          `㉠ ${q + 1}, ㉡ ${p1}, ㉢ ${r}`,
          `㉠ ${q - 1}, ㉡ ${p1}, ㉢ ${r}`,
          `㉠ ${q}, ㉡ ${p2}, ㉢ ${r}`,
          `㉠ ${q}, ㉡ ${p1}, ㉢ ${ r + 1 < d ? r + 1 : r - 1 || 1 }`
        ];
      } else {
        // ㉠: 몫, ㉡: 뺀 뒤 내려온 수(rem1), ㉢: 둘째 부분곱(p2), ㉣: 나머지(r) -> 3개만 물어보기: ㉠ 몫, ㉡ rem1, ㉢ 나머지
        qRow = ["[㉠]"];
        r1Val = [String(p1), ""];
        r2Val = ["[㉡]"];
        r3Val = [String(p2)];
        r4Val = ["[㉢]"];
        correct = `㉠ ${q}, ㉡ ${rem1}, ㉢ ${r}`;
        wrongs = [
          `㉠ ${q}, ㉡ ${Math.floor(rem1 / 10)}, ㉢ ${r}`,
          `㉠ ${q + 1}, ㉡ ${rem1}, ㉢ ${r}`,
          `㉠ ${q - 1}, ㉡ ${rem1}, ㉢ ${r}`,
          `㉠ ${q}, ㉡ ${p2}, ㉢ ${r}`,
          `㉠ ${q}, ㉡ ${rem1}, ㉢ ${r + 1 < d ? r + 1 : r - 1 || 1}`
        ];
      }

      const figure = {
        tool: 'drawLongDivE119H',
        input: {
          mode: 'single',
          items: [{
            d: d,
            dividend: dividend,
            q: qRow,
            rows: [
              { vals: r1Val, line: true },
              { vals: r2Val },
              { vals: r3Val, line: true },
              { vals: r4Val }
            ]
          }]
        }
      };

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 알맞은 수는 차례로 ${correct}이다.`
      };
    }
  });

  // e403d02: page 2, 4 - 세로 나눗셈을 하고 검산하기
  T.push({
    id: 'e403d02',
    name: '세로 나눗셈을 하고 검산식 고르기',
    pages: [2, 4],
    level: 2,
    gen(R) {
      const { d, dividend, q, r } = makeTwoDigitDiv(R);
      const figure = {
        tool: 'drawLongDivE119H',
        input: {
          mode: 'single',
          items: [{
            d: d,
            dividend: dividend
          }]
        }
      };

      const correct = `$${d} \\times ${q} + ${r} = ${dividend}$`;
      const rAlt1 = r + 1 < d ? r + 1 : r - 1 || 1;
      const wrongs = [
        `$${d} \\times ${q + 1} + ${r} = ${dividend}$`,
        `$${d} \\times ${q - 1} + ${r} = ${dividend}$`,
        `$${d} \\times ${q} + ${rAlt1} = ${dividend}$`,
        `$${q} \\times ${r} + ${d} = ${dividend}$`,
        `$${d} \\times ${r} + ${q} = ${dividend}$`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하고 바르게 검산한 식을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 검산식은 $${d} \\times ${q} + ${r} = ${dividend}$이다.`
      };
    }
  });

  // e403d03: page 3 - 가로식 나눗셈의 몫과 나머지 구하기
  T.push({
    id: 'e403d03',
    name: '몫이 두 자리 수인 (세 자리 수)÷(두 자리 수)의 몫과 나머지 구하기',
    pages: [3],
    level: 2,
    gen(R) {
      const { d, dividend, q, r } = makeTwoDigitDiv(R);
      const figure = {
        tool: 'drawDivBoxE118H',
        input: {
          mode: 'box',
          style: 'rounded',
          lines: [`${dividend} ÷ ${d}`, `몫 ( ㉠ )   나머지 ( ㉡ )`]
        }
      };

      const correct = `㉠ ${q}, ㉡ ${r}`;
      const rAlt1 = r + 1 < d ? r + 1 : r - 1 || 1;
      const rAlt2 = r + 2 < d ? r + 2 : (r > 2 ? r - 2 : 1);
      const wrongs = [
        `㉠ ${q + 1}, ㉡ ${r}`,
        `㉠ ${q - 1}, ㉡ ${r}`,
        `㉠ ${q}, ㉡ ${rAlt1}`,
        `㉠ ${q + 1}, ㉡ ${rAlt1}`,
        `㉠ ${q - 1}, ㉡ ${rAlt2}`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫 ㉠과 나머지 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // e403d04: page 5 - 몫의 크기가 큰 순서대로 번호 쓰기
  T.push({
    id: 'e403d04',
    name: '몫의 크기가 큰 순서대로 번호 매기기',
    pages: [5],
    level: 3,
    gen(R) {
      const items = [];
      const usedQ = new Set();
      while (items.length < 3) {
        const prob = makeTwoDigitDiv(R);
        if (!usedQ.has(prob.q)) {
          usedQ.add(prob.q);
          items.push(prob);
        }
      }

      const exprs = items.map(x => `${x.dividend} ÷ ${x.d}`);
      const figure = {
        tool: 'drawDivOrderBoxese403d',
        input: {
          exprs,
          blanks: ['㉠', '㉡', '㉢']
        }
      };

      // 큰 순서대로 1, 2, 3 매기기
      const sortedQs = items.map(x => x.q).slice().sort((a, b) => b - a);
      const ranks = items.map(x => sortedQs.indexOf(x.q) + 1);
      const correct = `㉠ ${ranks[0]}, ㉡ ${ranks[1]}, ㉢ ${ranks[2]}`;
      const perms = [
        [1, 2, 3], [1, 3, 2], [2, 1, 3],
        [2, 3, 1], [3, 1, 2], [3, 2, 1]
      ];
      const wrongs = perms
        .map(p => `㉠ ${p[0]}, ㉡ ${p[1]}, ㉢ ${p[2]}`)
        .filter(s => s !== correct);

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '몫의 크기가 큰 순서대로 빈칸 ㉠, ㉡, ㉢에 $1$, $2$, $3$을 알맞게 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `세 나눗셈의 몫은 차례로 $${items[0].q}$, $${items[1].q}$, $${items[2].q}$이므로 큰 순서대로 번호를 매기면 ${correct}이다.`
      };
    }
  });

  // e403d05: page 6 - 연산 기계에서 몫과 나머지 구하기
  T.push({
    id: 'e403d05',
    name: '나눗셈 연산 기계에서 몫과 나머지 구하기',
    pages: [6],
    level: 2,
    gen(R) {
      const { d, dividend, q, r } = makeTwoDigitDiv(R);
      const color = R.pick(['주황', '초록', '파랑', '분홍', '보라', '노랑']);
      const figure = {
        tool: 'drawDivMachineE120H',
        input: {
          dir: 'v',
          start: dividend,
          op: `÷ ${d}`,
          q: '㉠',
          r: '㉡',
          color: color
        }
      };

      const correct = `㉠ ${q}, ㉡ ${r}`;
      const rAlt1 = r + 1 < d ? r + 1 : r - 1 || 1;
      const rAlt2 = r + 2 < d ? r + 2 : (r > 2 ? r - 2 : 1);
      const wrongs = [
        `㉠ ${q + 1}, ㉡ ${r}`,
        `㉠ ${q - 1}, ㉡ ${r}`,
        `㉠ ${q}, ㉡ ${rAlt1}`,
        `㉠ ${q + 1}, ㉡ ${rAlt1}`,
        `㉠ ${q - 1}, ㉡ ${rAlt2}`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 몫 ㉠과 나머지 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 ㉠은 $${q}$, ㉡은 $${r}$이다.`
      };
    }
  });

  // e403d06: page 7 - 나머지의 크기가 큰 순서대로 번호 쓰기 (몫이 한 자리 수인 나눗셈 종합)
  T.push({
    id: 'e403d06',
    name: '나머지의 크기가 큰 순서대로 번호 매기기',
    pages: [7],
    level: 3,
    gen(R) {
      const items = [];
      const usedR = new Set();
      while (items.length < 3) {
        const d = R.int(34, 93);
        const minQ = Math.max(1, Math.ceil(120 / d));
        const maxQ = Math.min(9, Math.floor((890 - (d - 1)) / d));
        if (minQ > maxQ) continue;
        const q = R.int(minQ, maxQ);
        const r = R.int(2, d - 1);
        const dividend = d * q + r;
        if (dividend < 124 || dividend > 875) continue;
        if (!usedR.has(r)) {
          usedR.add(r);
          items.push({ d, dividend, q, r });
        }
      }

      const exprs = items.map(x => `${x.dividend} ÷ ${x.d}`);
      const figure = {
        tool: 'drawDivOrderBoxese403d',
        input: {
          exprs,
          blanks: ['㉠', '㉡', '㉢']
        }
      };

      const sortedRs = items.map(x => x.r).slice().sort((a, b) => b - a);
      const ranks = items.map(x => sortedRs.indexOf(x.r) + 1);
      const correct = `㉠ ${ranks[0]}, ㉡ ${ranks[1]}, ㉢ ${ranks[2]}`;
      const perms = [
        [1, 2, 3], [1, 3, 2], [2, 1, 3],
        [2, 3, 1], [3, 1, 2], [3, 2, 1]
      ];
      const wrongs = perms
        .map(p => `㉠ ${p[0]}, ㉡ ${p[1]}, ㉢ ${p[2]}`)
        .filter(s => s !== correct);

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나머지의 크기가 큰 순서대로 빈칸 ㉠, ㉡, ㉢에 $1$, $2$, $3$을 알맞게 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `세 나눗셈의 나머지는 차례로 $${items[0].r}$, $${items[1].r}$, $${items[2].r}$이므로 큰 순서대로 번호를 매기면 ${correct}이다.`
      };
    }
  });

  // e403d07: page 8 - 가로·세로 나눗셈 표에서 몫과 나머지 구하기
  T.push({
    id: 'e403d07',
    name: '가로·세로 나눗셈 표에서 몫과 나머지 구하기',
    pages: [8],
    level: 3,
    gen(R) {
      let a, b, c, d;
      for (let tries = 0; tries < 300; tries++) {
        d = R.int(12, 31);
        const qC = R.int(2, 4);
        const rC = R.int(1, d - 1);
        c = d * qC + rC;
        if (c < 41 || c > 85) continue;

        const qB = R.int(2, 5);
        const rB = R.int(1, d - 1);
        b = d * qB + rB;
        if (b < 57 || b > 67) continue;

        const qA = R.int(11, 15);
        const rA = R.int(1, b - 1);
        a = b * qA + rA;
        if (a < 650 || a > 960) continue;
        if (a % c === 0) continue;
        break;
      }
      if (!a) { a = 854; b = 65; c = 54; d = 12; }

      const hQVals = [Math.floor(a / b), Math.floor(c / d)];
      const hRVals = [a % b, c % d];
      const vQVals = [Math.floor(a / c), Math.floor(b / d)];
      const vRVals = [a % c, b % d];

      // 4가지 나눗셈(가로 위, 가로 아래, 세로 왼쪽, 세로 오른쪽) 중 하나를 ㉠(몫), ㉡(나머지)으로 묻기
      const target = R.int(0, 3);
      const hQ = hQVals.map(String);
      const hR = hRVals.map(String);
      const vQ = vQVals.map(String);
      const vR = vRVals.map(String);

      let ansQ, ansR, divA, divB;
      if (target === 0) {
        hQ[0] = '㉠'; hR[0] = '㉡';
        ansQ = hQVals[0]; ansR = hRVals[0]; divA = a; divB = b;
      } else if (target === 1) {
        hQ[1] = '㉠'; hR[1] = '㉡';
        ansQ = hQVals[1]; ansR = hRVals[1]; divA = c; divB = d;
      } else if (target === 2) {
        vQ[0] = '㉠'; vR[0] = '㉡';
        ansQ = vQVals[0]; ansR = vRVals[0]; divA = a; divB = c;
      } else {
        vQ[1] = '㉠'; vR[1] = '㉡';
        ansQ = vQVals[1]; ansR = vRVals[1]; divA = b; divB = d;
      }

      const figure = {
        tool: 'drawCrossDivGride403d',
        input: {
          cells: [[a, b], [c, d]],
          hQ, hR, vQ, vR
        }
      };

      const correct = `㉠ ${ansQ}, ㉡ ${ansR}`;
      const rAlt1 = ansR + 1 < divB ? ansR + 1 : ansR - 1 || 1;
      const rAlt2 = ansR + 2 < divB ? ansR + 2 : (ansR > 2 ? ansR - 2 : 1);
      const wrongs = [
        `㉠ ${ansQ + 1}, ㉡ ${ansR}`,
        `㉠ ${ansQ - 1 || 1}, ㉡ ${ansR}`,
        `㉠ ${ansQ}, ㉡ ${rAlt1}`,
        `㉠ ${ansQ + 1}, ㉡ ${rAlt1}`,
        `㉠ ${ansQ}, ㉡ ${rAlt2}`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '화살표 방향으로 나눗셈을 하여 사각형 안에는 몫을, 원 안에는 나머지를 쓰려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${divA} \\div ${divB} = ${ansQ} \\cdots ${ansR}$이므로 몫 ㉠은 $${ansQ}$, 나머지 ㉡은 $${ansR}$이다.`
      };
    }
  });

  // e403d08: page 9 - 가로 나눗셈과 검산식 빈칸 채우기
  T.push({
    id: 'e403d08',
    name: '나눗셈을 하고 검산식의 빈칸 채우기',
    pages: [9],
    level: 2,
    gen(R) {
      const { d, dividend, q, r } = makeTwoDigitDiv(R);
      const figure = {
        tool: 'drawDivCheckRowe403d',
        input: {
          dividend: dividend,
          divisor: d,
          q: '㉠',
          r: '㉡',
          cq: '㉠',
          cr: '㉡',
          cdiv: '㉢'
        }
      };

      const correct = `㉠ ${q}, ㉡ ${r}, ㉢ ${dividend}`;
      const rAlt1 = r + 1 < d ? r + 1 : r - 1 || 1;
      const wrongs = [
        `㉠ ${q + 1}, ㉡ ${r}, ㉢ ${dividend}`,
        `㉠ ${q - 1}, ㉡ ${r}, ㉢ ${dividend}`,
        `㉠ ${q}, ㉡ ${rAlt1}, ㉢ ${dividend}`,
        `㉠ ${q}, ㉡ ${r}, ㉢ ${d * q}`,
        `㉠ ${r}, ㉡ ${q}, ㉢ ${dividend}`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 하고 검산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이고 검산식은 $${d} \\times ${q} + ${r} = ${dividend}$이므로 알맞은 수는 차례로 ${correct}이다.`
      };
    }
  });

  // e403d09: page 10 - 원판에서 가운데 수를 나누어 몫과 나머지 쓰기
  T.push({
    id: 'e403d09',
    name: '원판에서 가운데 수를 나누어 몫과 나머지 구하기',
    pages: [10],
    level: 3,
    gen(R) {
      const center = R.int(480, 947);
      const divisors = [];
      while (divisors.length < 4) {
        const dv = R.int(13, 82);
        if (!divisors.includes(dv) && center % dv !== 0 && Math.floor(center / dv) >= 10) {
          divisors.push(dv);
        }
      }

      const qVals = divisors.map(dv => Math.floor(center / dv));
      const rVals = divisors.map(dv => center % dv);

      const askIdx = R.int(0, 3);
      const quotients = qVals.map((v, i) => (i === askIdx ? '㉠' : String(v)));
      const remainders = rVals.map((v, i) => (i === askIdx ? '㉡' : String(v)));

      const figure = {
        tool: 'drawWheelDivReme403d',
        input: {
          center,
          divisors,
          quotients,
          remainders
        }
      };

      const ansQ = qVals[askIdx];
      const ansR = rVals[askIdx];
      const askDiv = divisors[askIdx];

      const correct = `㉠ ${ansQ}, ㉡ ${ansR}`;
      const rAlt1 = ansR + 1 < askDiv ? ansR + 1 : ansR - 1 || 1;
      const rAlt2 = ansR + 2 < askDiv ? ansR + 2 : (ansR > 2 ? ansR - 2 : 1);
      const wrongs = [
        `㉠ ${ansQ + 1}, ㉡ ${ansR}`,
        `㉠ ${ansQ - 1}, ㉡ ${ansR}`,
        `㉠ ${ansQ}, ㉡ ${rAlt1}`,
        `㉠ ${ansQ + 1}, ㉡ ${rAlt1}`,
        `㉠ ${ansQ - 1}, ㉡ ${rAlt2}`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '가운데 마름모 안의 수를 나누어 몫은 큰 원의 빈칸에, 나머지는 화살표 끝의 빈칸에 쓰려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${center} \\div ${askDiv} = ${ansQ} \\cdots ${ansR}$이므로 몫 ㉠은 $${ansQ}$, 나머지 ㉡은 $${ansR}$이다.`
      };
    }
  });

    T.forEach((t) => { if (t.id === 'e403d01') { const g = t.gen; t.gen = (R) => { const r = g(R), it = r.figure.input.items[0], f = (x) => (typeof x === 'string' ? x.split('[').join('').split(']').join('') : x);
    it.q = it.q.map(f); it.rows.forEach((w) => { w.vals = w.vals.map(f); }); return r; }; } });
  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e403d05'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e403d',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e403d',e)}}
