// ---- e602b
if(!CALLS['e602b']){CALLS['e602b']=1;try{
function escXe602b(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function drawBlankBoxe602b(x, y, w, h, label, fs) {
  const rx = 4;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>` +
    (label && label !== '□' ? `<text x="${x + w / 2}" y="${y + h / 2 + (fs || 15) * 0.35}" font-family="sans-serif" font-size="${fs || 15}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escXe602b(label)}</text>` : '');
}

/**
 * drawFracDivZeroStepe602b(input) : 몫의 소수 첫째 자리에 0이 있는 (소수)÷(자연수)의 분수 변환 계산 과정을 그린다.
 * 필드: { a: string, d: number|string, b1: string, b2: string, b3: string, b4: string }
 * 예시: { "a": "8.2", "d": 4, "b1": "㉠", "b2": "㉡", "b3": "㉢", "b4": "㉣" }
 */
function drawFracDivZeroStepe602b(input) {
  const a = String(input.a), d = String(input.d);
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡', b3 = input.b3 || '㉢', b4 = input.b4 || '㉣';
  const W = 336, H = 96, cy = 48;
  const lhs = `${a} ÷ ${d} =`;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<text x="10" y="${cy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${escXe602b(lhs)}</text>`;

  const x1 = 86, bw1 = 36, bh = 24;
  s += drawBlankBoxe602b(x1, cy - 28, bw1, bh, b1, 14);
  s += `<line x1="${x1 - 2}" y1="${cy}" x2="${x1 + bw1 + 2}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${x1 + bw1 / 2}" y="${cy + 18}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">100</text>`;

  const xOp = x1 + bw1 + 6;
  s += `<text x="${xOp}" y="${cy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">÷ ${escXe602b(d)} =</text>`;

  const x2 = xOp + 42, bw2 = 34;
  s += drawBlankBoxe602b(x2, cy - 28, bw2, bh, b2, 14);
  s += `<text x="${x2 + bw2 + 3}" y="${cy - 11}" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1B3A5B">÷ ${escXe602b(d)}</text>`;
  const fw2 = bw2 + 28;
  s += `<line x1="${x2 - 2}" y1="${cy}" x2="${x2 + fw2}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${x2 + fw2 / 2}" y="${cy + 18}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">100</text>`;

  const xEq2 = x2 + fw2 + 5;
  s += `<text x="${xEq2}" y="${cy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">=</text>`;

  const x3 = xEq2 + 13, bw3 = 36;
  s += drawBlankBoxe602b(x3, cy - 28, bw3, bh, b3, 14);
  s += `<line x1="${x3 - 2}" y1="${cy}" x2="${x3 + bw3 + 2}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${x3 + bw3 / 2}" y="${cy + 18}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">100</text>`;

  const xEq3 = x3 + bw3 + 5;
  s += `<text x="${xEq3}" y="${cy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">=</text>`;

  const x4 = xEq3 + 12, bw4 = 38;
  s += drawBlankBoxe602b(x4, cy - 12, bw4, bh, b4, 14);

  s += `</svg>`;
  return s;
}

/**
 * drawNatDivFracStepe602b(input) : (자연수)÷(자연수)의 몫을 분수를 거쳐 소수로 나타내는 식을 그린다.
 * 필드: { a: number|string, d: number|string, den10: number|string, b1: string, b2: string, b3: string }
 * 예시: { "a": 2, "d": 5, "den10": 10, "b1": "㉠", "b2": "㉡", "b3": "㉢" }
 */
function drawNatDivFracStepe602b(input) {
  const a = String(input.a), d = String(input.d), den10 = String(input.den10 || 10);
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡', b3 = input.b3 || '㉢';
  const W = 290, H = 92, cy = 46;
  const lhs = `${a} ÷ ${d} =`;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<text x="16" y="${cy + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${escXe602b(lhs)}</text>`;

  const x1 = 92, bw = 40, bh = 25;
  s += drawBlankBoxe602b(x1, cy - 29, bw, bh, b1, 15);
  s += `<line x1="${x1 - 2}" y1="${cy}" x2="${x1 + bw + 2}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${x1 + bw / 2}" y="${cy + 19}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${escXe602b(d)}</text>`;

  const xEq1 = x1 + bw + 10;
  s += `<text x="${xEq1}" y="${cy + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">=</text>`;

  const x2 = xEq1 + 16;
  s += drawBlankBoxe602b(x2, cy - 29, bw, bh, b2, 15);
  s += `<line x1="${x2 - 2}" y1="${cy}" x2="${x2 + bw + 2}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${x2 + bw / 2}" y="${cy + 19}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${escXe602b(den10)}</text>`;

  const xEq2 = x2 + bw + 10;
  s += `<text x="${xEq2}" y="${cy + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">=</text>`;

  const x3 = xEq2 + 16;
  s += drawBlankBoxe602b(x3, cy - 13, 46, bh, b3, 15);

  s += `</svg>`;
  return s;
}

/**
 * drawEstDotCarde602b(input) : 어림셈 식과 몫의 소수점 위치 찾기 상자를 그린다.
 * 필드: { expr: string, b1: string, b2: string, b3: string, digits: string[], dotLabels: [string, string] }
 * 예시: { "expr": "12.84 ÷ 3", "b1": "㉠", "b2": "㉡", "b3": "㉢", "digits": ["4","2","8"], "dotLabels": ["㉣","㉤"] }
 */
function drawEstDotCarde602b(input) {
  const expr = String(input.expr || '');
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡', b3 = input.b3 || '㉢';
  const digits = input.digits || ['4', '2', '8'];
  const dl = input.dotLabels || ['㉣', '㉤'];
  const W = 310, H = 162;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="12" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<text x="${W / 2}" y="38" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escXe602b(expr)}</text>`;

  s += `<rect x="28" y="54" width="46" height="24" rx="12" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>`;
  s += `<text x="51" y="71" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">어림</text>`;

  s += drawBlankBoxe602b(86, 53, 38, 26, b1, 15);
  s += `<text x="134" y="71" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>`;
  s += drawBlankBoxe602b(144, 53, 34, 26, b2, 15);

  s += `<path d="M 188 66 L 202 66 M 197 61 L 203 66 L 197 71" fill="none" stroke="#ED764B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<text x="217" y="71" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">약</text>`;
  s += drawBlankBoxe602b(230, 53, 42, 26, b3, 15);

  s += `<rect x="28" y="102" width="46" height="24" rx="12" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>`;
  s += `<text x="51" y="119" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">몫</text>`;

  const x0 = 96, step = 42;
  for (let i = 0; i < digits.length; i++) {
    const dx = x0 + i * step;
    s += `<text x="${dx}" y="118" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escXe602b(digits[i])}</text>`;
    if (i < digits.length - 1) {
      s += drawBlankBoxe602b(dx + 10, 114, 22, 22, dl[i], 13);
    }
  }

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawFracDivZeroStepe602b,
  drawNatDivFracStepe602b,
  drawEstDotCarde602b
};

REGISTER((function (H) {
  const T = [];

  function fmtDec(n, scale) {
    const s = (n / scale).toFixed(scale === 100 ? 2 : 1);
    return s.replace(/\.?0+$/, '');
  }

  // Type 1: Page 1 - 몫의 소수 첫째 자리에 0이 있는 (소수)÷(자연수) 분수 변환 과정
  T.push({
    id: 'e602b01',
    name: '몫의 소수 첫째 자리에 0이 있는 (소수)÷(자연수) - 분수로 계산하기',
    pages: [1],
    level: 2,
    gen(R) {
      const d = R.int(2, 9);
      const qInt = R.int(1, 7);
      const qHund = R.int(1, 9);
      let q100 = qInt * 100 + qHund;
      let a100 = q100 * d;
      if (a100 % 10 === 0 && R.int(0, 1) === 0) {
        // 1 decimal place like 8.2 ÷ 4 = 2.05
      }
      const aStr = fmtDec(a100, 100);
      const qStr = (q100 / 100).toFixed(2);

      const figure = {
        tool: 'drawFracDivZeroStepe602b',
        input: { a: aStr, d, b1: '㉠', b2: '㉡', b3: '㉢', b4: '㉣' }
      };

      const correct = `${a100}, ${a100}, ${q100}, ${qStr}`;
      const qNoZero = `${qInt}.${qHund}`;
      const a10 = Math.round(a100 / 10);
      const wrongs = [
        `${a100}, ${a100}, ${q100}, ${qNoZero}`,
        `${a10}, ${a10}, ${q100}, ${qStr}`,
        `${a100}, ${q100}, ${a100}, ${qStr}`,
        `${a100}, ${a100}, ${qInt * 10 + qHund}, ${qNoZero}`,
        `${a100}, ${a100}, ${q100 + 10}, ${(q100 + 10) / 100}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${aStr} = \\frac{${a100}}{100}$이므로 $${aStr} \\div ${d} = \\frac{${a100}}{100} \\div ${d} = \\frac{${a100} \\div ${d}}{100} = \\frac{${q100}}{100} = ${qStr}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // Type 2: Pages 2, 3 - 몫의 소수 첫째 자리에 0이 있는 (소수)÷(자연수) 세로셈
  T.push({
    id: 'e602b02',
    name: '몫의 소수 첫째 자리에 0이 있는 (소수)÷(자연수) 세로셈',
    pages: [2, 3],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let d = 2; d <= 9; d++) {
        for (let qi = 1; qi <= 24; qi++) {
          for (let qh = 1; qh <= 9; qh++) {
            const q100 = qi * 100 + qh;
            const a100 = q100 * d;
            if (a100 <= 9800) pairs.push([d, qi, qh, q100, a100]);
          }
        }
      }
      const [d, qi, qh, q100, a100] = R.pick(pairs);
      const aStr = fmtDec(a100, 100);
      const ans = Number((q100 / 100).toFixed(2));

      const figure = {
        tool: 'drawDecLongDivE202H',
        input: { mode: 'simple', d, dividend: aStr }
      };
      const question = `나눗셈을 계산하여 몫을 구하세요.`;
      const solution = `$${aStr} \\div ${d} = ${ans}$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  // Type 3: Page 4 - 몫의 소수 첫째 자리에 0이 있는 (소수)÷(자연수) 나눗셈 표
  T.push({
    id: 'e602b03',
    name: '몫의 소수 첫째 자리에 0이 있는 (소수)÷(자연수) - 나눗셈 표',
    pages: [4],
    level: 2,
    gen(R) {
      const sameD = R.int(0, 1) === 0;
      const d1 = R.int(2, 9);
      const d2 = sameD ? d1 : R.pick([2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d1));
      const qi1 = R.int(2, 20), qh1 = R.int(1, 9);
      let qi2 = R.int(2, 20), qh2 = R.int(1, 9);
      if (qi1 === qi2 && qh1 === qh2) qi2 = (qi2 % 19) + 2;

      const q1_100 = qi1 * 100 + qh1;
      const q2_100 = qi2 * 100 + qh2;
      const a1Str = fmtDec(q1_100 * d1, 100);
      const a2Str = fmtDec(q2_100 * d2, 100);
      const q1Str = (q1_100 / 100).toFixed(2);
      const q2Str = (q2_100 / 100).toFixed(2);
      const w1Str = `${qi1}.${qh1}`;
      const w2Str = `${qi2}.${qh2}`;

      const colors = ['초록', '분홍', '파랑', '노랑', '보라'];
      const figure = {
        tool: 'drawDecDivVisualE202H',
        input: {
          mode: 'divTable',
          color: R.pick(colors),
          rows: [
            [a1Str, String(d1), '㉠'],
            [a2Str, String(d2), '㉡']
          ]
        }
      };

      const correct = `${q1Str}, ${q2Str}`;
      const wrongs = [
        `${w1Str}, ${w2Str}`,
        `${q1Str}, ${w2Str}`,
        `${w1Str}, ${q2Str}`,
        `${q2Str}, ${q1Str}`,
        `${(q1_100 / 10).toFixed(1)}, ${(q2_100 / 10).toFixed(1)}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${a1Str} \\div ${d1} = ${q1Str}$이고, $${a2Str} \\div ${d2} = ${q2Str}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // Type 4: Page 5 - (자연수)÷(자연수)의 몫을 분수를 거쳐 소수로 나타내기
  T.push({
    id: 'e602b04',
    name: '(자연수)÷(자연수)의 몫을 분수로 나타낸 뒤 소수로 나타내기',
    pages: [5],
    level: 2,
    gen(R) {
      const denList = [
        { d: 2, den10: 10, mult: 5 },
        { d: 5, den10: 10, mult: 2 },
        { d: 4, den10: 100, mult: 25 },
        { d: 20, den10: 100, mult: 5 },
        { d: 25, den10: 100, mult: 4 },
        { d: 50, den10: 100, mult: 2 }
      ];
      const { d, den10, mult } = R.pick(denList);
      const cands = [];
      const maxA = d <= 5 ? 19 : 79;
      for (let a = 1; a <= maxA; a++) {
        if (a % d !== 0 && H.gcd(a, d) === 1) cands.push(a);
      }
      const a = R.pick(cands);
      const num10 = a * mult;
      const decStr = fmtDec(num10, den10);

      const figure = {
        tool: 'drawNatDivFracStepe602b',
        input: { a, d, den10, b1: '㉠', b2: '㉡', b3: '㉢' }
      };

      const correct = `${a}, ${num10}, ${decStr}`;
      const wrongs = [
        `${a}, ${a}, ${decStr}`,
        `${d}, ${num10}, ${decStr}`,
        `${a}, ${num10}, ${fmtDec(num10, den10 === 10 ? 100 : 10)}`,
        `${a}, ${a * 10}, ${fmtDec(a * 10, den10)}`,
        `${num10}, ${a}, ${decStr}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `빈칸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${a} \\div ${d} = \\frac{${a}}{${d}} = \\frac{${num10}}{${den10}} = ${decStr}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // Type 5: Pages 6, 7 - (자연수)÷(자연수)의 몫을 소수로 나타내기 세로셈
  T.push({
    id: 'e602b05',
    name: '(자연수)÷(자연수)의 몫을 소수로 나타내기 - 세로셈',
    pages: [6, 7],
    level: 2,
    gen(R) {
      const divisors = [2, 4, 5, 6, 8, 12, 15, 16, 20, 25, 50];
      const d = R.pick(divisors);
      const validA = [];
      for (let a = 3; a <= 78; a++) {
        if (a % d === 0) continue;
        if ((a * 100) % d === 0) validA.push(a);
      }
      const a = R.pick(validA);
      const ans = Number((a / d).toFixed(2));

      const figure = {
        tool: 'drawDecLongDivE202H',
        input: { mode: 'simple', d, dividend: String(a) }
      };
      const question = `나눗셈의 몫을 소수로 나타내세요.`;
      const solution = `$${a} \\div ${d} = ${ans}$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  // Type 6: Page 8 - (자연수)÷(자연수)의 몫을 소수로 나타내기 (화살표 연산 흐름)
  T.push({
    id: 'e602b06',
    name: '(자연수)÷(자연수)의 몫을 소수로 나타내기 - 화살표 상자',
    pages: [8],
    level: 2,
    gen(R) {
      const divisors = [2, 4, 5, 6, 8, 12, 15, 16, 18, 20, 25];
      const d = R.pick(divisors);
      const validA = [];
      for (let a = 6; a <= 89; a++) {
        if (a % d === 0) continue;
        if ((a * 100) % d === 0) validA.push(a);
      }
      const a = R.pick(validA);
      const ans = Number((a / d).toFixed(2));

      const figure = {
        tool: 'drawDecDivFlowE199H',
        input: {
          mode: 'arcFlow',
          start: String(a),
          steps: [{ op: `÷ ${d}`, val: '□' }],
          color: R.pick(['초록', '주황', '파랑', '보라'])
        }
      };
      const question = `빈칸에 알맞은 수를 소수로 쓰세요.`;
      const solution = `$${a} \\div ${d} = ${ans}$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  // Type 7: Pages 9, 10 - 몫을 어림하여 소수점 위치 찾기
  T.push({
    id: 'e602b07',
    name: '몫을 어림하여 소수점의 위치 찾기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      // Pick whether true quotient is X.YZ (dot at ㉣) or XY.Z (dot at ㉤)
      const dotAtFirst = R.int(0, 1) === 0;
      const d = R.int(2, 7);
      let d1, d2, d3, qVal, aVal, estQ, estA;

      if (dotAtFirst) {
        // Quotient X.YZ, where YZ >= 85 or YZ <= 15 so X.YZ * d is close to (X+1)*d or X*d
        const roundUp = R.int(0, 1) === 0;
        d1 = R.int(2, 8);
        if (roundUp) {
          const yz = R.int(86, 98);
          d2 = Math.floor(yz / 10);
          d3 = yz % 10;
          estQ = d1 + 1;
        } else {
          const yz = R.int(4, 14);
          d2 = Math.floor(yz / 10);
          d3 = yz % 10;
          estQ = d1;
        }
        const q100 = d1 * 100 + d2 * 10 + d3;
        const a100 = q100 * d;
        aVal = fmtDec(a100, 100);
        qVal = (q100 / 100).toFixed(2);
        estA = estQ * d;
      } else {
        // Quotient XY.Z, where XY is 12..26 and Z is 1..4 or 6..9
        const xy = R.int(12, 24);
        d1 = Math.floor(xy / 10);
        d2 = xy % 10;
        d3 = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
        const q10 = xy * 10 + d3;
        const a10 = q10 * d;
        aVal = fmtDec(a10, 10);
        qVal = (q10 / 10).toFixed(1);
        estQ = d3 >= 5 ? xy + 1 : xy;
        estA = estQ * d;
      }

      const expr = `${aVal} ÷ ${d}`;
      const digits = [String(d1), String(d2), String(d3)];
      const dotPos = dotAtFirst ? '㉣' : '㉤';
      const wrongPos = dotAtFirst ? '㉤' : '㉣';

      const figure = {
        tool: 'drawEstDotCarde602b',
        input: {
          expr,
          b1: '㉠',
          b2: '㉡',
          b3: '㉢',
          digits,
          dotLabels: ['㉣', '㉤']
        }
      };

      const correct = `${estA}, ${d}, ${estQ}, ${dotPos}`;
      const wrongs = [
        `${estA}, ${d}, ${estQ}, ${wrongPos}`,
        `${estA + d}, ${d}, ${estQ + 1}, ${wrongPos}`,
        `${estA}, ${d}, ${estQ * 10}, ${wrongPos}`,
        `${estQ}, ${d}, ${estA}, ${dotPos}`,
        `${estA - d > 0 ? estA - d : estA + d}, ${d}, ${estQ}, ${dotPos}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `어림셈으로 빈칸 ㉠, ㉡, ㉢에 알맞은 수를 구하고, 몫의 소수점 위치(㉣, ㉤)를 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${aVal}$을 $${estA}$${H.josa(estA, '으로')} 어림하면 $${estA} \\div ${d} = ${estQ}$이므로 몫은 약 $${estQ}$이다. 따라서 몫은 $${qVal}$이므로 소수점의 위치는 ${dotPos}이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e602b01') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawFracDivZeroStepe602b') f.tool = 'drawFracDivZeroStepe602bFix3'; return r; }; });
  T.forEach(t => { if (t.id !== 'e602b04') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawNatDivFracStepe602b') f.tool = 'drawNatDivFracStepe602bFix3'; return r; }; });
  return {
    unit: 'e602b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e602b',e)}}
