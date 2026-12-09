// ---- e301a
if(!CALLS['e301a']){CALLS['e301a']=1;try{
/**
 * drawVertAdd4e301a(input) : 세 자리 수 덧셈에서 합이 네 자리 수(또는 세 자리 수)가 되는 세로셈(자리 점선, 받아올림 상자, 빈칸 ㉠~㉤)을 그린다.
 * 필드:
 *   - a: (number|string)[] (길이 3, [백, 십, 일])
 *   - b: (number|string)[] (길이 3, [백, 십, 일])
 *   - res: (number|string)[] (길이 3 또는 4, [천, 백, 십, 일] 또는 [백, 십, 일])
 *   - carries?: (number|string|null)[] (길이 2, [백의 자리 위 받아올림, 십의 자리 위 받아올림])
 *   - dashed?: boolean (자리 구분 점선 표시 여부)
 * 예시: { a: [4, 9, 6], b: [9, 6, 8], res: ["㉢", "㉣", "㉤", "★"], carries: ["㉠", "㉡"], dashed: true }
 */
function drawVertAdd4e301a(input) {
  const a = input.a || [0, 0, 0];
  const b = input.b || [0, 0, 0];
  const res = input.res || [];
  const carries = input.carries || null;
  const dashed = !!input.dashed;

  const is4 = res.length === 4;
  const colW = 42;
  const x0 = 56;
  const hasCarry = carries && carries.some((c) => c !== null && c !== undefined && c !== '');
  const yTop = 16;
  const yCarry = yTop + 18;
  const yA = hasCarry ? yCarry + 40 : yTop + 26;
  const yB = yA + 40;
  const yLine = yB + 16;
  const yRes = yLine + 32;
  const W = 250;
  const H = yRes + 26;

  const cx = (col) => x0 + col * colW + colW / 2;
  const isSym = (v) => typeof v === 'string' && /^[㉠-㉯□★]$/.test(v);

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  if (dashed) {
    const dashTop = hasCarry ? yCarry - 16 : yA - 22;
    const dashBot = yRes + 16;
    for (let c = 1; c <= 4; c++) {
      const lx = x0 + c * colW;
      out += `<line x1="${lx}" y1="${dashTop}" x2="${lx}" y2="${dashBot}" stroke="#AEDDCF" stroke-width="1.3" stroke-dasharray="3,3"/>`;
    }
  }

  function drawCell(col, y, val, small) {
    if (val === null || val === undefined || val === '') return;
    const x = cx(col);
    const s = String(val);
    if (isSym(s)) {
      const bw = small ? 26 : 32;
      const bh = small ? 26 : 32;
      const fs = small ? 15 : 17;
      out += `<rect x="${x - bw / 2}" y="${y - bh / 2 - 1}" width="${bw}" height="${bh}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
      if (s !== '□') {
        out += `<text x="${x}" y="${y + 5}" text-anchor="middle" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B">${s}</text>`;
      }
    } else {
      const fs = small ? 16 : 21;
      out += `<text x="${x}" y="${y + 7}" text-anchor="middle" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B">${s}</text>`;
    }
  }

  if (hasCarry) {
    if (carries[0] !== null && carries[0] !== undefined) drawCell(1, yCarry, carries[0], true);
    if (carries[1] !== null && carries[1] !== undefined) drawCell(2, yCarry, carries[1], true);
  }

  for (let i = 0; i < 3; i++) {
    drawCell(i + 1, yA, a[i], false);
    drawCell(i + 1, yB, b[i], false);
  }

  out += `<text x="${cx(0) - 4}" y="${yB + 7}" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B">+</text>`;
  out += `<line x1="${x0 - 10}" y1="${yLine}" x2="${x0 + 4 * colW + 6}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;

  if (is4) {
    for (let i = 0; i < 4; i++) drawCell(i, yRes, res[i], false);
  } else {
    for (let i = 0; i < 3; i++) drawCell(i + 1, yRes, res[i], false);
  }

  out += `</svg>`;
  return out;
}

/**
 * drawMachineAdde301a(input) : 위에서 수가 들어가고 가운데 연산 상자(+수)를 거쳐 아래 빈칸으로 나오는 연산 기계를 그린다.
 * 필드:
 *   - inVal: number|string (들어가는 수)
 *   - opText: string (가운데 상자 안의 연산, 예: '+ 858')
 *   - outVal: number|string (나오는 칸 표시, 예: '□' 또는 '㉠')
 * 예시: { inVal: 377, opText: "+ 858", outVal: "□" }
 */
function drawMachineAdde301a(input) {
  const inVal = input.inVal !== undefined ? String(input.inVal) : '';
  const opText = input.opText || '';
  const outVal = input.outVal !== undefined ? String(input.outVal) : '□';
  const W = 230;
  const H = 172;

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  out += `<text x="68" y="26" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">${inVal}</text>`;

  out += `<path d="M 48 34 L 53 54 L 36 54 Q 24 54 24 66 L 24 98 Q 24 110 36 110 L 138 110 L 133 128 M 169 128 L 164 110 L 194 110 Q 206 110 206 98 L 206 66 Q 206 54 194 54 L 83 54 L 88 34" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>`;

  out += `<line x1="68" y1="33" x2="68" y2="48" stroke="#ED764B" stroke-width="3.2" stroke-linecap="round"/>`;
  out += `<polygon points="61,45 75,45 68,53" fill="#ED764B"/>`;

  out += `<text x="115" y="89" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">${opText}</text>`;

  out += `<line x1="151" y1="112" x2="151" y2="126" stroke="#ED764B" stroke-width="3.2" stroke-linecap="round"/>`;
  out += `<polygon points="144,123 158,123 151,131" fill="#ED764B"/>`;

  out += `<rect x="113" y="134" width="76" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  if (outVal && outVal !== '□') {
    out += `<text x="151" y="155" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">${outVal}</text>`;
  }

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawVertAdd4e301a: function (input) { return drawVertAdd4e301a(input); },
  drawMachineAdde301a: function (input) { return drawMachineAdde301a(input); }
};

REGISTER((function (H) {
  const T = [];

  function genNoCarryPair(R, allowZero) {
    const minD = allowZero ? 0 : 1;
    const h1 = R.int(1, 8), h2 = R.int(1, 9 - h1);
    const t1 = R.int(minD, 8), t2 = R.int(minD, 9 - t1);
    const o1 = R.int(1, 8), o2 = R.int(1, 9 - o1);
    return { a: h1 * 100 + t1 * 10 + o1, b: h2 * 100 + t2 * 10 + o2, dA: [h1, t1, o1], dB: [h2, t2, o2] };
  }

  function genOneCarryTenPair(R, allowZero) {
    const h1 = R.int(1, 7), h2 = R.int(1, 8 - h1);
    const t1 = R.int(2, 9), t2 = R.int(10 - t1, 9);
    const o1 = allowZero ? R.int(0, 8) : R.int(1, 8);
    const o2 = allowZero ? R.int(0, 9 - o1) : R.int(1, 9 - o1);
    return { a: h1 * 100 + t1 * 10 + o1, b: h2 * 100 + t2 * 10 + o2, dA: [h1, t1, o1], dB: [h2, t2, o2] };
  }

  function genTwoCarryPair(R, allowZero) {
    const h1 = R.int(1, 7), h2 = R.int(1, 8 - h1);
    const t1 = R.int(1, 9);
    const t2Min = Math.max(allowZero ? 0 : 1, 9 - t1);
    const t2 = R.int(t2Min, 9);
    const o1 = R.int(2, 9), o2 = R.int(10 - o1, 9);
    return { a: h1 * 100 + t1 * 10 + o1, b: h2 * 100 + t2 * 10 + o2, dA: [h1, t1, o1], dB: [h2, t2, o2] };
  }

  function genThreeCarryPair(R, allowZero) {
    const h1 = R.int(1, 9);
    const h2 = R.int(Math.max(1, 9 - h1), 9);
    const t1 = R.int(1, 9);
    const t2Min = Math.max(allowZero ? 0 : 1, 9 - t1);
    const t2 = R.int(t2Min, 9);
    const o1 = R.int(2, 9), o2 = R.int(10 - o1, 9);
    return { a: h1 * 100 + t1 * 10 + o1, b: h2 * 100 + t2 * 10 + o2, dA: [h1, t1, o1], dB: [h2, t2, o2] };
  }

  function digits3(n) {
    return [Math.floor(n / 100), Math.floor((n % 100) / 10), n % 10];
  }

  function digits4(n) {
    return [Math.floor(n / 1000), Math.floor((n % 1000) / 100), Math.floor((n % 100) / 10), n % 10];
  }

  // e301a01: p.1 받아올림이 없는 세 자리 수 덧셈 (자리별 빈칸 채우기)
  T.push({
    id: 'e301a01',
    name: '받아올림이 없는 (세 자리 수)+(세 자리 수) - 자리별 계산',
    pages: [1],
    level: 1,
    gen(R) {
      const { a, b, dA, dB } = genNoCarryPair(R, false);
      const sum = a + b;
      const dS = digits3(sum);
      const correct = `㉠ ${dS[0]}, ㉡ ${dS[1]}, ㉢ ${dS[2]}`;
      const wrongs = [
        `㉠ ${dS[2]}, ㉡ ${dS[1]}, ㉢ ${dS[0]}`,
        `㉠ ${dS[0]}, ㉡ ${dS[2]}, ㉢ ${dS[1]}`,
        `㉠ ${Math.min(9, dS[0] + 1)}, ㉡ ${dS[1]}, ㉢ ${dS[2]}`,
        `㉠ ${dS[0]}, ㉡ ${Math.min(9, dS[1] + 1)}, ㉢ ${dS[2]}`,
        `㉠ ${dS[0]}, ㉡ ${dS[1]}, ㉢ ${Math.max(2, dS[2] - 1)}`,
        `㉠ ${Math.max(2, dS[0] - 1)}, ㉡ ${dS[1]}, ㉢ ${dS[2]}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertAdd4e301a',
          input: { a: dA, b: dB, res: ['㉠', '㉡', '㉢'], dashed: true }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}+${b}=${sum}$이므로 ㉠은 $${dS[0]}$, ㉡은 $${dS[1]}$, ㉢은 $${dS[2]}$이다.`
      };
    }
  });

  // e301a02: p.2 (1)~(8) 받아올림이 없는 세 자리 수 세로셈
  T.push({
    id: 'e301a02',
    name: '받아올림이 없는 (세 자리 수)+(세 자리 수) - 세로셈',
    pages: [2],
    level: 1,
    gen(R) {
      const { a, b, dA, dB } = genNoCarryPair(R, true);
      const sum = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVertAddE61H',
          input: { mode: 'normal', a: dA, b: dB }
        },
        answer: sum,
        solution: `각 자리 수를 맞추어 더하면 $${a}+${b}=${sum}$이다.`
      };
    }
  });

  // e301a03: p.2 (9)~(10) 받아올림이 없는 세 자리 수 세로셈 벌레먹은 셈
  T.push({
    id: 'e301a03',
    name: '받아올림이 없는 (세 자리 수)+(세 자리 수) - 빈칸 세로셈',
    pages: [2],
    level: 2,
    gen(R) {
      const { a, b, dA, dB } = genNoCarryPair(R, true);
      const sum = a + b;
      const dS = digits3(sum);
      const pat = R.int(0, 1);
      let rowA, rowB, rowS, v1, v2, v3;
      if (pat === 0) {
        // 백의 자리(합), 십의 자리(둘째 수), 일의 자리(첫째 수)
        rowA = [dA[0], dA[1], '㉠'];
        rowB = [dB[0], '㉡', dB[2]];
        rowS = ['㉢', dS[1], dS[2]];
        v1 = dA[2]; v2 = dB[1]; v3 = dS[0];
      } else {
        // 백의 자리(첫째 수), 십의 자리(둘째 수), 일의 자리(합)
        rowA = ['㉠', dA[1], dA[2]];
        rowB = [dB[0], '㉡', dB[2]];
        rowS = [dS[0], dS[1], '㉢'];
        v1 = dA[0]; v2 = dB[1]; v3 = dS[2];
      }
      const correct = `㉠ ${v1}, ㉡ ${v2}, ㉢ ${v3}`;
      const wrongs = [
        `㉠ ${v2}, ㉡ ${v1}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${v3}, ㉢ ${v2}`,
        `㉠ ${(v1 + 1) % 9 + 1}, ㉡ ${v2}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${(v2 + 1) % 9 + 1}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${v2}, ㉢ ${(v3 + 1) % 9 + 1}`,
        `㉠ ${(v1 + 2) % 9 + 1}, ㉡ ${(v2 + 1) % 9 + 1}, ㉢ ${v3}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertAdd4e301a',
          input: { a: rowA, b: rowB, res: rowS }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}+${b}=${sum}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // e301a04: p.2 (11)~(20) 받아올림이 없는 세 자리 수 가로셈
  T.push({
    id: 'e301a04',
    name: '받아올림이 없는 (세 자리 수)+(세 자리 수) - 가로셈',
    pages: [2],
    level: 1,
    gen(R) {
      const { a, b } = genNoCarryPair(R, true);
      const sum = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawAddDiagramE61H',
          input: { mode: 'singleEq', text: `${a} + ${b}` }
        },
        answer: sum,
        solution: `일의 자리, 십의 자리, 백의 자리끼리 차례로 더하면 $${a}+${b}=${sum}$이다.`
      };
    }
  });

  // e301a05: p.3 십의 자리에서 받아올림이 한 번 있는 세 자리 수 덧셈 (받아올림 칸 + 합 빈칸)
  T.push({
    id: 'e301a05',
    name: '십의 자리에서 받아올림이 있는 (세 자리 수)+(세 자리 수) - 자리별 계산',
    pages: [3],
    level: 1,
    gen(R) {
      const { a, b, dA, dB } = genOneCarryTenPair(R, false);
      const sum = a + b;
      const dS = digits3(sum);
      const correct = `㉠ 1, ㉡ ${dS[0]}, ㉢ ${dS[1]}, ㉣ ${dS[2]}`;
      const wrongs = [
        `㉠ 1, ㉡ ${dS[0] - 1}, ㉢ ${dS[1]}, ㉣ ${dS[2]}`,
        `㉠ 1, ㉡ ${dS[0]}, ㉢ ${(dS[1] + 1) % 10}, ㉣ ${dS[2]}`,
        `㉠ 2, ㉡ ${dS[0]}, ㉢ ${dS[1]}, ㉣ ${dS[2]}`,
        `㉠ 1, ㉡ ${dS[0]}, ㉢ ${dS[2]}, ㉣ ${dS[1]}`,
        `㉠ 1, ㉡ ${dS[0] + 1}, ㉢ ${dS[1]}, ㉣ ${dS[2]}`,
        `㉠ 1, ㉡ ${dS[0]}, ㉢ ${dS[1]}, ㉣ ${Math.max(1, dS[2] - 1)}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertAdd4e301a',
          input: { a: dA, b: dB, res: ['㉡', '㉢', '㉣'], carries: ['㉠', null], dashed: true }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `십의 자리에서 받아올림한 수 ㉠은 $1$이고, $${a}+${b}=${sum}$이므로 ㉡은 $${dS[0]}$, ㉢은 $${dS[1]}$, ㉣은 $${dS[2]}$이다.`
      };
    }
  });

  // e301a06: p.4 (1)~(8) 십의 자리에서 받아올림이 한 번 있는 세 자리 수 세로셈
  T.push({
    id: 'e301a06',
    name: '십의 자리에서 받아올림이 있는 (세 자리 수)+(세 자리 수) - 세로셈',
    pages: [4],
    level: 1,
    gen(R) {
      const { a, b, dA, dB } = genOneCarryTenPair(R, false);
      const sum = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVertAddE61H',
          input: { mode: 'normal', a: dA, b: dB }
        },
        answer: sum,
        solution: `십의 자리에서 백의 자리로 받아올림하여 계산하면 $${a}+${b}=${sum}$이다.`
      };
    }
  });

  // e301a07: p.4 (9)~(10) 십의 자리에서 받아올림이 한 번 있는 세 자리 수 빈칸 세로셈
  T.push({
    id: 'e301a07',
    name: '십의 자리에서 받아올림이 있는 (세 자리 수)+(세 자리 수) - 빈칸 세로셈',
    pages: [4],
    level: 2,
    gen(R) {
      const { a, b, dA, dB } = genOneCarryTenPair(R, true);
      const sum = a + b;
      const dS = digits3(sum);
      const pat = R.int(0, 1);
      let rowA, rowB, rowS, v1, v2, v3;
      if (pat === 0) {
        // p.4 (9)형: 첫째 수 일의 자리, 둘째 수 백의 자리, 합 십의 자리
        rowA = [dA[0], dA[1], '㉠'];
        rowB = ['㉡', dB[1], dB[2]];
        rowS = [dS[0], '㉢', dS[2]];
        v1 = dA[2]; v2 = dB[0]; v3 = dS[1];
      } else {
        // p.4 (10)형: 첫째 수 일의 자리, 합 백의 자리, 합 십의 자리
        rowA = [dA[0], dA[1], '㉠'];
        rowB = [dB[0], dB[1], dB[2]];
        rowS = ['㉡', '㉢', dS[2]];
        v1 = dA[2]; v2 = dS[0]; v3 = dS[1];
      }
      const correct = `㉠ ${v1}, ㉡ ${v2}, ㉢ ${v3}`;
      const wrongs = [
        `㉠ ${v1}, ㉡ ${Math.max(1, v2 - 1)}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${Math.min(9, v2 + 1)}, ㉢ ${v3}`,
        `㉠ ${(v1 + 1) % 9 + 1}, ㉡ ${v2}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${v2}, ㉢ ${(v3 + 1) % 10}`,
        `㉠ ${v2}, ㉡ ${v1}, ㉢ ${v3}`,
        `㉠ ${(v1 + 2) % 9 + 1}, ㉡ ${Math.max(1, v2 - 1)}, ㉢ ${v3}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertAdd4e301a',
          input: { a: rowA, b: rowB, res: rowS }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `십의 자리에서 받아올림한 $1$을 생각하여 계산하면 $${a}+${b}=${sum}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // e301a08: p.4 (11)~(20) 십의 자리에서 받아올림이 한 번 있는 세 자리 수 가로셈
  T.push({
    id: 'e301a08',
    name: '십의 자리에서 받아올림이 있는 (세 자리 수)+(세 자리 수) - 가로셈',
    pages: [4],
    level: 1,
    gen(R) {
      const { a, b } = genOneCarryTenPair(R, true);
      const sum = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawAddDiagramE61H',
          input: { mode: 'singleEq', text: `${a} + ${b}` }
        },
        answer: sum,
        solution: `십의 자리에서 받아올림하여 계산하면 $${a}+${b}=${sum}$이다.`
      };
    }
  });

  // e301a09: p.5 받아올림이 두 번 있는 세 자리 수 덧셈 (받아올림 2칸 + 합 3칸)
  T.push({
    id: 'e301a09',
    name: '받아올림이 두 번 있는 (세 자리 수)+(세 자리 수) - 자리별 계산',
    pages: [5],
    level: 2,
    gen(R) {
      const { a, b, dA, dB } = genTwoCarryPair(R, false);
      const sum = a + b;
      const dS = digits3(sum);
      const correct = `㉠ 1, ㉡ 1, ㉢ ${dS[0]}, ㉣ ${dS[1]}, ㉤ ${dS[2]}`;
      const wrongs = [
        `㉠ 1, ㉡ 1, ㉢ ${dS[0] - 1}, ㉣ ${dS[1]}, ㉤ ${dS[2]}`,
        `㉠ 1, ㉡ 1, ㉢ ${dS[0]}, ㉣ ${(dS[1] + 9) % 10}, ㉤ ${dS[2]}`,
        `㉠ 1, ㉡ 1, ㉢ ${dS[0]}, ㉣ ${dS[2]}, ㉤ ${dS[1]}`,
        `㉠ 1, ㉡ 2, ㉢ ${dS[0]}, ㉣ ${dS[1]}, ㉤ ${dS[2]}`,
        `㉠ 1, ㉡ 1, ㉢ ${Math.min(9, dS[0] + 1)}, ㉣ ${dS[1]}, ㉤ ${dS[2]}`,
        `㉠ 1, ㉡ 1, ㉢ ${dS[0] - 1}, ㉣ ${(dS[1] + 9) % 10}, ㉤ ${dS[2]}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈을 보고 ㉠~㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertAdd4e301a',
          input: { a: dA, b: dB, res: ['㉢', '㉣', '㉤'], carries: ['㉠', '㉡'], dashed: true }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `일의 자리와 십의 자리에서 각각 $1$씩 받아올림하므로 ㉠은 $1$, ㉡은 $1$이고, $${a}+${b}=${sum}$이므로 ㉢은 $${dS[0]}$, ㉣은 $${dS[1]}$, ㉤은 $${dS[2]}$이다.`
      };
    }
  });

  // e301a10: p.6 (1)~(12), p.7 (1)~(12) 받아올림이 두 번 있는 세 자리 수 세로셈
  T.push({
    id: 'e301a10',
    name: '받아올림이 두 번 있는 (세 자리 수)+(세 자리 수) - 세로셈',
    pages: [6, 7],
    level: 2,
    gen(R) {
      const { a, b, dA, dB } = genTwoCarryPair(R, true);
      const sum = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVertAddE61H',
          input: { mode: 'normal', a: dA, b: dB }
        },
        answer: sum,
        solution: `일의 자리와 십의 자리에서 받아올림하여 계산하면 $${a}+${b}=${sum}$이다.`
      };
    }
  });

  // e301a11: p.6 (13)~(14), p.7 (13)~(14) 받아올림이 두 번 있는 세 자리 수 빈칸 세로셈
  T.push({
    id: 'e301a11',
    name: '받아올림이 두 번 있는 (세 자리 수)+(세 자리 수) - 빈칸 세로셈',
    pages: [6, 7],
    level: 3,
    gen(R) {
      const { a, b, dA, dB } = genTwoCarryPair(R, false);
      const sum = a + b;
      const dS = digits3(sum);
      const pat = R.int(0, 2);
      let rowA, rowB, rowS, v1, v2, v3;
      if (pat === 0) {
        // p.6 (13), p.7 (14)형: 둘째 수 백의 자리, 둘째 수 일의 자리, 합 십의 자리
        rowA = [dA[0], dA[1], dA[2]];
        rowB = ['㉠', dB[1], '㉡'];
        rowS = [dS[0], '㉢', dS[2]];
        v1 = dB[0]; v2 = dB[2]; v3 = dS[1];
      } else if (pat === 1) {
        // p.6 (14)형: 첫째 수 일의 자리, 둘째 수 십의 자리, 합 백의 자리
        rowA = [dA[0], dA[1], '㉠'];
        rowB = [dB[0], '㉡', dB[2]];
        rowS = ['㉢', dS[1], dS[2]];
        v1 = dA[2]; v2 = dB[1]; v3 = dS[0];
      } else {
        // p.7 (13)형: 첫째 수 백의 자리, 둘째 수 십의 자리, 합 일의 자리
        rowA = ['㉠', dA[1], dA[2]];
        rowB = [dB[0], '㉡', dB[2]];
        rowS = [dS[0], dS[1], '㉢'];
        v1 = dA[0]; v2 = dB[1]; v3 = dS[2];
      }
      const correct = `㉠ ${v1}, ㉡ ${v2}, ㉢ ${v3}`;
      const wrongs = [
        `㉠ ${Math.min(9, v1 + 1)}, ㉡ ${v2}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${Math.min(9, v2 + 1)}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${v2}, ㉢ ${(v3 + 9) % 10}`,
        `㉠ ${Math.max(1, v1 - 1)}, ㉡ ${Math.min(9, v2 + 1)}, ㉢ ${v3}`,
        `㉠ ${v2}, ㉡ ${v1}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${Math.max(1, v2 - 1)}, ㉢ ${(v3 + 1) % 10}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertAdd4e301a',
          input: { a: rowA, b: rowB, res: rowS }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `일의 자리와 십의 자리에서 받아올림한 수를 생각하면 $${a}+${b}=${sum}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // e301a12: p.8 받아올림이 두 번 있는 세 자리 수 덧셈 (화살표 연산)
  T.push({
    id: 'e301a12',
    name: '받아올림이 두 번 있는 (세 자리 수)+(세 자리 수) - 화살표 덧셈',
    pages: [8],
    level: 2,
    gen(R) {
      const { a, b } = genTwoCarryPair(R, true);
      const sum = a + b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFlowWS',
          input: { nodes: [String(a), '□'], arrows: [{ label: `+${b}`, dir: 1 }], box: [1] }
        },
        answer: sum,
        solution: `$${a}+${b}=${sum}$이므로 □ 안에 알맞은 수는 $${sum}$이다.`
      };
    }
  });

  // e301a13: p.9 받아올림이 세 번 있는 세 자리 수 덧셈 (자리별 계산, 합 4자리)
  T.push({
    id: 'e301a13',
    name: '받아올림이 세 번 있는 (세 자리 수)+(세 자리 수) - 자리별 계산',
    pages: [9],
    level: 2,
    gen(R) {
      const { a, b, dA, dB } = genThreeCarryPair(R, false);
      const sum = a + b;
      const dS = digits4(sum);
      const correct = `㉠ ${dS[0]}, ㉡ ${dS[1]}, ㉢ ${dS[2]}, ㉣ ${dS[3]}`;
      const wrongs = [
        `㉠ ${dS[0]}, ㉡ ${(dS[1] + 9) % 10}, ㉢ ${dS[2]}, ㉣ ${dS[3]}`,
        `㉠ ${dS[0]}, ㉡ ${dS[1]}, ㉢ ${(dS[2] + 9) % 10}, ㉣ ${dS[3]}`,
        `㉠ ${dS[0]}, ㉡ ${dS[2]}, ㉢ ${dS[1]}, ㉣ ${dS[3]}`,
        `㉠ ${dS[0]}, ㉡ ${(dS[1] + 1) % 10}, ㉢ ${dS[2]}, ㉣ ${dS[3]}`,
        `㉠ ${dS[0]}, ㉡ ${dS[1]}, ㉢ ${dS[2]}, ㉣ ${(dS[3] + 1) % 10}`,
        `㉠ ${dS[0]}, ㉡ ${(dS[1] + 9) % 10}, ㉢ ${(dS[2] + 9) % 10}, ㉣ ${dS[3]}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertAdd4e301a',
          input: { a: dA, b: dB, res: ['㉠', '㉡', '㉢', '㉣'], carries: [1, 1], dashed: true }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `일의 자리, 십의 자리, 백의 자리에서 차례로 받아올림하면 $${a}+${b}=${sum}$이므로 ㉠은 $${dS[0]}$, ㉡은 $${dS[1]}$, ㉢은 $${dS[2]}$, ㉣은 $${dS[3]}$이다.`
      };
    }
  });

  // e301a14: p.10 (1)~(12), p.11 (1)~(12) 받아올림이 세 번 있는 세 자리 수 세로셈
  T.push({
    id: 'e301a14',
    name: '받아올림이 세 번 있는 (세 자리 수)+(세 자리 수) - 세로셈',
    pages: [10, 11],
    level: 2,
    gen(R) {
      const { a, b, dA, dB } = genThreeCarryPair(R, false);
      const sum = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVertAddE61H',
          input: { mode: 'normal', a: dA, b: dB }
        },
        answer: sum,
        solution: `일의 자리, 십의 자리, 백의 자리에서 차례로 받아올림하여 계산하면 $${a}+${b}=${sum}$이다.`
      };
    }
  });

  // e301a15: p.10 (13)~(14), p.11 (13)~(14) 받아올림이 세 번 있는 세 자리 수 빈칸 세로셈
  T.push({
    id: 'e301a15',
    name: '받아올림이 세 번 있는 (세 자리 수)+(세 자리 수) - 빈칸 세로셈',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const { a, b, dA, dB } = genThreeCarryPair(R, false);
      const sum = a + b;
      const dS = digits4(sum);
      const pat = R.int(0, 3);
      let rowA, rowB, rowS, v1, v2, v3;
      if (pat === 0) {
        // p.10 (13)형: 둘째 수 백의 자리, 둘째 수 일의 자리, 합 십의 자리
        rowA = [dA[0], dA[1], dA[2]];
        rowB = ['㉠', dB[1], '㉡'];
        rowS = [dS[0], dS[1], '㉢', dS[3]];
        v1 = dB[0]; v2 = dB[2]; v3 = dS[2];
      } else if (pat === 1) {
        // p.10 (14)형: 첫째 수 백의 자리, 둘째 수 십의 자리, 합 일의 자리
        rowA = ['㉠', dA[1], dA[2]];
        rowB = [dB[0], '㉡', dB[2]];
        rowS = [dS[0], dS[1], dS[2], '㉢'];
        v1 = dA[0]; v2 = dB[1]; v3 = dS[3];
      } else if (pat === 2) {
        // p.11 (13)형: 첫째 수 일의 자리, 둘째 수 십의 자리, 합 백의 자리
        rowA = [dA[0], dA[1], '㉠'];
        rowB = [dB[0], '㉡', dB[2]];
        rowS = [dS[0], '㉢', dS[2], dS[3]];
        v1 = dA[2]; v2 = dB[1]; v3 = dS[1];
      } else {
        // p.11 (14)형: 첫째 수 백의 자리, 둘째 수 일의 자리, 합 십의 자리
        rowA = ['㉠', dA[1], dA[2]];
        rowB = [dB[0], dB[1], '㉡'];
        rowS = [dS[0], dS[1], '㉢', dS[3]];
        v1 = dA[0]; v2 = dB[2]; v3 = dS[2];
      }
      const correct = `㉠ ${v1}, ㉡ ${v2}, ㉢ ${v3}`;
      const wrongs = [
        `㉠ ${Math.max(1, v1 - 1)}, ㉡ ${v2}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${Math.max(1, v2 - 1)}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${v2}, ㉢ ${(v3 + 9) % 10}`,
        `㉠ ${Math.min(9, v1 + 1)}, ㉡ ${v2}, ㉢ ${(v3 + 1) % 10}`,
        `㉠ ${v2}, ㉡ ${v1}, ㉢ ${v3}`,
        `㉠ ${Math.max(1, v1 - 1)}, ㉡ ${Math.min(9, v2 + 1)}, ㉢ ${v3}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertAdd4e301a',
          input: { a: rowA, b: rowB, res: rowS }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `각 자리의 받아올림을 생각하여 계산하면 $${a}+${b}=${sum}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  return {
    unit: 'e301a',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e301a',e)}}
