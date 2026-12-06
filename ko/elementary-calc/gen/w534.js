// ---- w534
if(!CALLS['w534']){CALLS['w534']=1;try{
function escW534(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * drawPartialVertW534(input) : 소수의 곱셈 세로셈과 부분곱 빈칸(㉠, ㉡, ㉢, ㉣)을 그린다.
 * 필드: a(위쪽 수 문자열), b(아래쪽 수 문자열), steps(부분곱·결과 행 배열: {label:'㉠', shift:0})
 * 예시: { a: "5.9", b: "3.7", steps: [{label:"㉠", shift:0}, {label:"㉡", shift:1}, {label:"㉢", shift:0, isTotal:true}] }
 */
function drawPartialVertW534(input) {
  const a = String(input.a || '5.9');
  const b = String(input.b || '3.7');
  const steps = input.steps || [
    { label: '㉠', shift: 0 },
    { label: '㉡', shift: 1 },
    { label: '㉢', shift: 0, isTotal: true }
  ];
  const W = 240;
  const rowH = 38;
  const H = 95 + steps.length * rowH;
  const rightX = 185;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<text x="${rightX}" y="34" text-anchor="end" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B" letter-spacing="3">${escW534(a)}</text>`;
  out += `<text x="72" y="66" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">×</text>`;
  out += `<text x="${rightX}" y="66" text-anchor="end" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B" letter-spacing="3">${escW534(b)}</text>`;
  out += `<line x1="60" y1="78" x2="198" y2="78" stroke="#1B3A5B" stroke-width="2"/>`;

  let curY = 86;
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i];
    if (st.isTotal) {
      out += `<line x1="60" y1="${curY}" x2="198" y2="${curY}" stroke="#1B3A5B" stroke-width="2"/>`;
      curY += 6;
    }
    const shiftPx = (st.shift || 0) * 18;
    const bw = st.isTotal ? 84 : 66;
    const bh = 28;
    const bx = rightX - bw - shiftPx + 4;
    const by = curY;
    out += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
    out += `<text x="${bx + bw / 2}" y="${by + 20}" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">${escW534(st.label)}</text>`;
    curY += bh + 8;
  }
  out += `</svg>`;
  return out;
}

/**
 * drawWrongReasonW534(input) : 소수의 곱셈 잘못된 세로셈과 <바르게 고치기>, <잘못된 이유> 상자를 그린다.
 * 필드: a, b, p1, p2, wrongRes, reasonLines(문자열 배열)
 * 예시: { a: "2.8", b: "1.6", p1: "168", p2: "28", wrongRes: "44.8", reasonLines: [...] }
 */
function drawWrongReasonW534(input) {
  const a = String(input.a || '2.8');
  const b = String(input.b || '1.6');
  const p1 = String(input.p1 || '168');
  const p2 = String(input.p2 || '28');
  const wrongRes = String(input.wrongRes || '44.8');
  const lines = input.reasonLines || [
    '소수 한 자리 수와 소수 한 자리 수의 곱은 소',
    '수점을 ㉡(왼쪽, 오른쪽)으로 ㉢(한, 두) 자리',
    '옮겨서 찍어야 하는데 ㉣(한, 두) 자리만 옮겼',
    '습니다.'
  ];
  const W = 336;
  const boxY = 172;
  const boxH = 26 + lines.length * 24;
  const H = boxY + boxH + 10;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 왼쪽 잘못된 계산
  const lx = 110;
  out += `<text x="${lx}" y="30" text-anchor="end" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" letter-spacing="4">${escW534(a)}</text>`;
  out += `<text x="32" y="54" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">×</text>`;
  out += `<text x="${lx}" y="54" text-anchor="end" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" letter-spacing="4">${escW534(b)}</text>`;
  out += `<line x1="22" y1="63" x2="118" y2="63" stroke="#1B3A5B" stroke-width="1.6"/>`;
  out += `<text x="${lx}" y="84" text-anchor="end" font-family="sans-serif" font-size="17" fill="#1B3A5B" letter-spacing="5">${escW534(p1)}</text>`;
  out += `<text x="${lx - 16}" y="108" text-anchor="end" font-family="sans-serif" font-size="17" fill="#1B3A5B" letter-spacing="5">${escW534(p2)}</text>`;
  out += `<line x1="22" y1="117" x2="118" y2="117" stroke="#1B3A5B" stroke-width="1.6"/>`;
  out += `<text x="${lx}" y="140" text-anchor="end" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" letter-spacing="3">${escW534(wrongRes)}</text>`;

  // 화살표
  out += `<text x="142" y="58" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#ED764B">→</text>`;

  // 오른쪽 <바르게 고치기>
  out += `<rect x="166" y="10" width="156" height="142" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;
  out += `<text x="244" y="32" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#176E5C">&lt;바르게 고치기&gt;</text>`;
  const rx = 286;
  out += `<text x="${rx}" y="60" text-anchor="end" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" letter-spacing="4">${escW534(a)}</text>`;
  out += `<text x="204" y="84" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">×</text>`;
  out += `<text x="${rx}" y="84" text-anchor="end" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" letter-spacing="4">${escW534(b)}</text>`;
  out += `<line x1="192" y1="94" x2="296" y2="94" stroke="#1B3A5B" stroke-width="1.6"/>`;
  out += `<rect x="206" y="102" width="84" height="28" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  out += `<text x="248" y="122" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">㉠</text>`;

  // 아래 <잘못된 이유>
  out += `<rect x="10" y="${boxY}" width="316" height="${boxH}" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  out += `<text x="22" y="${boxY + 23}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#176E5C">&lt;잘못된 이유&gt;</text>`;
  for (let i = 0; i < lines.length; i++) {
    out += `<text x="22" y="${boxY + 47 + i * 23}" font-family="sans-serif" font-size="15" fill="#1B3A5B">${escW534(lines[i])}</text>`;
  }
  out += `</svg>`;
  return out;
}

/**
 * drawGridVertExampleW534(input) : <보기>와 같이 점선 모눈 칸에 맞춘(자연수)×(소수) 세로셈을 그린다.
 * 필드: exA(보기 자연수), exB(보기 소수 첫째 자리 숫자의 문자), exR1(보기 곱의 일의 자리), exR2(보기 곱의 소수 첫째 자리), probA(문제 자연수), probB(문제 소수 문자열)
 * 예시: { exA: "4", exB: "3", exR1: "1", exR2: "2", probA: "7", probB: "0.6" }
 */
function drawGridVertExampleW534(input) {
  const exA = String(input.exA || '4');
  const exB = String(input.exB || '3');
  const exR1 = String(input.exR1 || '1');
  const exR2 = String(input.exR2 || '2');
  const probA = String(input.probA || '7');
  const probB = String(input.probB || '0.6');

  const W = 336;
  const H = 205;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 보기 외곽 상자
  out += `<rect x="12" y="18" width="150" height="176" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  out += `<rect x="24" y="8" width="46" height="22" rx="5" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.4"/>`;
  out += `<text x="47" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">보기</text>`;

  out += `<text x="87" y="52" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${escW534(exA)} × 0.${escW534(exB)}</text>`;

  function drawGrid3x3(gx, gy, cells, showDotRow2, showDotRow3) {
    const cw = 36, ch = 36;
    out += `<rect x="${gx}" y="${gy}" width="${cw * 3}" height="${ch * 3}" fill="none" stroke="#176E5C" stroke-width="1.4" stroke-dasharray="4,3"/>`;
    for (let i = 1; i < 3; i++) {
      out += `<line x1="${gx + cw * i}" y1="${gy}" x2="${gx + cw * i}" y2="${gy + ch * 3}" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="4,3"/>`;
      out += `<line x1="${gx}" y1="${gy + ch * i}" x2="${gx + cw * 3}" y2="${gy + ch * i}" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="4,3"/>`;
    }
    out += `<line x1="${gx}" y1="${gy + ch * 2}" x2="${gx + cw * 3}" y2="${gy + ch * 2}" stroke="#1B3A5B" stroke-width="2"/>`;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const val = cells[r][c];
        if (!val) continue;
        const cx = gx + c * cw + cw / 2;
        const cy = gy + r * ch + 25;
        if (/^[㉠-㉤]$/.test(val)) {
          out += `<circle cx="${cx}" cy="${gy + r * ch + ch / 2}" r="12" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
          out += `<text x="${cx}" y="${cy - 1}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${val}</text>`;
        } else {
          out += `<text x="${cx}" y="${cy}" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${escW534(val)}</text>`;
        }
      }
    }
    if (showDotRow2) {
      out += `<circle cx="${gx + cw * 2}" cy="${gy + ch * 2 - 7}" r="2.3" fill="#E2553A"/>`;
    }
    if (showDotRow3) {
      out += `<circle cx="${gx + cw * 2}" cy="${gy + ch * 3 - 7}" r="2.3" fill="#E2553A"/>`;
    }
  }

  drawGrid3x3(33, 68, [
    ['', '', exA],
    ['×', '0', exB],
    ['', exR1, exR2]
  ], true, true);

  // 오른쪽 문제
  out += `<text x="248" y="52" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${escW534(probA)} × ${escW534(probB)}</text>`;
  drawGrid3x3(194, 68, [
    ['', '', '㉠'],
    ['×', '㉡', '㉢'],
    ['', '㉣', '㉤']
  ], true, true);

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawPartialVertW534: function (input) { return drawPartialVertW534(input); },
  drawWrongReasonW534: function (input) { return drawWrongReasonW534(input); },
  drawGridVertExampleW534: function (input) { return drawGridVertExampleW534(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계: 모눈종이를 이용한 (소수 한 자리 수)×(소수 한 자리 수)
  T.push({
    id: 'w53401',
    name: '모눈종이로 (0.몇)×(0.몇) 알아보기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const aInt = R.int(2, 9);
      let bInt = R.int(2, 9);
      while (aInt === bInt && R.int(0, 1) === 0) bInt = R.int(2, 9);
      const a = (aInt / 10).toFixed(1);
      const b = (bInt / 10).toFixed(1);
      const cells = aInt * bInt;
      const prod = (cells / 100).toFixed(2).replace(/0$/, '');
      const prodNum = Number((cells / 100).toFixed(2));
      const prodStr = String(prodNum);
      const color = R.pick(['주황', '분홍', '초록', '파랑', '보라', '노랑']);

      const correct = `㉠ $${cells}$, ㉡ $${prodStr}$`;
      const wrongs = [
        `㉠ $${cells}$, ㉡ $${(cells / 10).toFixed(1)}$`,
        `㉠ $${cells}$, ㉡ $${(cells / 1000).toFixed(3)}$`,
        `㉠ $${aInt + bInt}$, ㉡ $${((aInt + bInt) / 100).toFixed(2)}$`,
        `㉠ $${cells * 10}$, ㉡ $${prodStr}$`,
        `㉠ $${cells + 10}$, ㉡ $${((cells + 10) / 100).toFixed(2)}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${a} \\times ${b}$${H.josa(b, '은는')} 얼마인지 알아보려고 합니다. 그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecGridGeoE190H',
          input: {
            mode: 'mulGrid',
            cols: 10,
            rows: 10,
            a: Number(a),
            b: Number(b),
            color: color,
            footerLines: [
              '모눈 한 칸의 크기는 0.01이고, 색칠한 부분은',
              '모눈 [㉠]칸으로 이루어져 있으므로',
              `${a} × ${b} = [㉡]입니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `색칠한 부분은 가로 $10$칸 중 $${aInt}$칸, 세로 $10$칸 중 $${bInt}$칸이므로 모눈 $${aInt} \\times ${bInt} = ${cells}$(칸)이다. 모눈 한 칸의 크기가 $0.01$이므로 $${a} \\times ${b} = ${prodStr}$이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4, 5) - 3단계: (소수 한 자리 수)×(소수 한 자리 수) 세로셈 부분곱 빈칸
  T.push({
    id: 'w53402',
    name: '(소수 한 자리 수)×(소수 한 자리 수) 세로셈 과정',
    pages: [3, 4, 5],
    level: 3,
    gen(R) {
      const a1 = R.int(1, 8), a2 = R.int(2, 9);
      const b1 = R.int(1, 7), b2 = R.int(2, 9);
      const intA = a1 * 10 + a2;
      const intB = b1 * 10 + b2;
      const aStr = `${a1}.${a2}`;
      const bStr = `${b1}.${b2}`;
      const g1 = intA * b2;
      const g2 = intA * b1;
      const totalInt = intA * intB;
      const g3 = Number((totalInt / 100).toFixed(2));

      const correct = `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3}$`;
      const wrongs = [
        `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${Number((totalInt / 10).toFixed(1))}$`,
        `㉠ $${g2}$, ㉡ $${g1}$, ㉢ $${g3}$`,
        `㉠ $${g1}$, ㉡ $${g2 * 10}$, ㉢ $${g3}$`,
        `㉠ $${(g1 / 10).toFixed(1)}$, ㉡ $${(g2 / 10).toFixed(1)}$, ㉢ $${g3}$`,
        `㉠ $${g1 + 10}$, ㉡ $${g2}$, ㉢ $${Number(((totalInt + 10) / 100).toFixed(2))}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPartialVertW534',
          input: {
            a: aStr,
            b: bStr,
            steps: [
              { label: '㉠', shift: 0 },
              { label: '㉡', shift: 1 },
              { label: '㉢', shift: 0, isTotal: true }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${intA} \\times ${b2} = ${g1}$이므로 ㉠은 $${g1}$, $${intA} \\times ${b1} = ${g2}$이므로 ㉡은 $${g2}$이고, 소수점을 찍어 계산한 결과 ㉢은 $${g3}$이다.`
      };
    }
  });

  // 묶음 3 (번호 6) - 3단계: (소수 두 자리 수)×(소수 두 자리 수) 세로셈 4단 부분곱 빈칸
  T.push({
    id: 'w53403',
    name: '(소수 두 자리 수)×(소수 두 자리 수) 세로셈 과정',
    pages: [6],
    level: 3,
    gen(R) {
      const a1 = R.int(1, 4), a2 = R.int(1, 5), a3 = R.int(2, 6);
      const b1 = R.int(1, 2), b2 = R.int(1, 4), b3 = R.int(2, 5);
      const intA = a1 * 100 + a2 * 10 + a3;
      const intB = b1 * 100 + b2 * 10 + b3;
      const aStr = `${a1}.${a2}${a3}`;
      const bStr = `${b1}.${b2}${b3}`;
      const g1 = intA * b3;
      const g2 = intA * b2;
      const g3 = intA * b1;
      const totalInt = intA * intB;
      const g4 = Number((totalInt / 10000).toFixed(4));

      const correct = `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3}$, ㉣ $${g4}$`;
      const wrongs = [
        `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3}$, ㉣ $${Number((totalInt / 1000).toFixed(3))}$`,
        `㉠ $${g3}$, ㉡ $${g2}$, ㉢ $${g1}$, ㉣ $${g4}$`,
        `㉠ $${g1}$, ㉡ $${g2 * 10}$, ㉢ $${g3 * 100}$, ㉣ $${g4}$`,
        `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3}$, ㉣ $${Number((totalInt / 100).toFixed(2))}$`,
        `㉠ $${g1 + intA}$, ㉡ $${g2}$, ㉢ $${g3}$, ㉣ $${Number(((totalInt + intA) / 10000).toFixed(4))}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `세로셈에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPartialVertW534',
          input: {
            a: aStr,
            b: bStr,
            steps: [
              { label: '㉠', shift: 0 },
              { label: '㉡', shift: 1 },
              { label: '㉢', shift: 2 },
              { label: '㉣', shift: 0, isTotal: true }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${intA} \\times ${b3} = ${g1}$, $${intA} \\times ${b2} = ${g2}$, $${intA} \\times ${b1} = ${g3}$이므로 ㉠은 $${g1}$, ㉡은 $${g2}$, ㉢은 $${g3}$이고 소수 네 자리 수로 나타내면 ㉣은 $${g4}$이다.`
      };
    }
  });

  // 묶음 4 (번호 7, 8, 9) - 2단계: (0.몇)×(0.몇) 가로셈
  T.push({
    id: 'w53404',
    name: '(0.몇)×(0.몇) 가로셈 계산하기',
    pages: [7, 8, 9],
    level: 2,
    gen(R) {
      const aInt = R.int(2, 9);
      const bInt = R.int(2, 9);
      const a = `0.${aInt}`;
      const b = `0.${bInt}`;
      const ans = Number(((aInt * bInt) / 100).toFixed(2));
      return {
        question: `다음을 계산하세요.\n$${a} \\times ${b} =$ □`,
        answer: ans,
        solution: `$${aInt} \\times ${bInt} = ${aInt * bInt}$이고 소수점 아래 자릿수가 두 자리이므로 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 5 (번호 10, 11) - 3단계: (0.몇몇)×(0.몇) 세로셈
  T.push({
    id: 'w53405',
    name: '(소수 두 자리 수)×(소수 한 자리 수) 세로셈',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const a1 = R.int(1, 9), a2 = R.int(1, 9);
      const b1 = R.int(2, 9);
      const intA = a1 * 10 + a2;
      const aStr = `0.${a1}${a2}`;
      const bStr = `0.${b1}`;
      const ans = Number(((intA * b1) / 1000).toFixed(3));
      return {
        question: `다음 세로셈을 계산하세요.`,
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: aStr,
            b: bStr
          }
        },
        answer: ans,
        solution: `$${intA} \\times ${b1} = ${intA * b1}$이므로 소수점을 찍으면 $${aStr} \\times ${bStr} = ${ans}$이다.`
      };
    }
  });

  // 묶음 5-2 (번호 12) - 3단계: (세 자리 자연수)×(소수 두 자리 수) 세로셈
  T.push({
    id: 'w53406',
    name: '(세 자리 자연수)×(소수 두 자리 수) 세로셈',
    pages: [12],
    level: 3,
    gen(R) {
      const intA = R.int(11, 35) * 10 + R.int(1, 9);
      const b1 = R.int(1, 4), b2 = R.int(1, 8), b3 = R.int(2, 9);
      const intB = b1 * 100 + b2 * 10 + b3;
      const aStr = String(intA);
      const bStr = `${b1}.${b2}${b3}`;
      const ans = Number(((intA * intB) / 100).toFixed(2));
      return {
        question: `다음 세로셈을 계산하세요.`,
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: aStr,
            b: bStr
          }
        },
        answer: ans,
        solution: `$${intA} \\times ${intB} = ${intA * intB}$이고 소수 두 자리 수이므로 $${aStr} \\times ${bStr} = ${ans}$이다.`
      };
    }
  });

  // 묶음 6 (번호 13, 14, 15, 16) - 4단계: 소수의 곱셈 크기 비교
  T.push({
    id: 'w53407',
    name: '소수의 곱셈 계산 결과 크기 비교하기',
    pages: [13, 14, 15, 16],
    level: 4,
    gen(R) {
      const a1 = R.int(3, 9);
      const a2 = R.int(21, 89);
      const b1 = R.int(31, 89);
      let b2 = R.int(3, 9);
      while (a1 * a2 === b1 * b2) {
        b2 = R.int(3, 9);
      }
      const leftA = `0.${a1}`;
      const leftB = `0.${a2}`;
      const rightA = `0.${b1}`;
      const rightB = `0.${b2}`;
      const vL = Number(((a1 * a2) / 1000).toFixed(3));
      const vR = Number(((b1 * b2) / 1000).toFixed(3));
      const sym = vL > vR ? '>' : '<';
      const wrongSym = vL > vR ? '<' : '>';

      const c1 = R.int(2, 8);
      const c2 = R.int(11, 44);
      const d1 = c2 * 2;
      const d2 = Math.floor(c1 / 2) || 1;
      const eqA1 = `0.${d2 * 2}`;
      const eqA2 = `0.${c2}`;
      const eqB1 = `0.${d1}`;
      const eqB2 = `0.${d2}`;

      const correct = `$${leftA} \\times ${leftB} ${sym} ${rightA} \\times ${rightB}$`;
      const wrongs = [
        `$${leftA} \\times ${leftB} ${wrongSym} ${rightA} \\times ${rightB}$`,
        `$${leftA} \\times ${leftB} = ${rightA} \\times ${rightB}$`,
        `$${eqA1} \\times ${eqA2} > ${eqB1} \\times ${eqB2}$`,
        `$${eqA1} \\times ${eqA2} < ${eqB1} \\times ${eqB2}$`,
        `$0.${a1} \\times 0.${b2} > 0.${a1} \\times 0.${b2 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 곱셈식의 계산 결과를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'compare',
            left: `${leftA} × ${leftB}`,
            right: `${rightA} × ${rightB}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${leftA} \\times ${leftB} = ${vL}$, $${rightA} \\times ${rightB} = ${vR}$이므로 $${leftA} \\times ${leftB} ${sym} ${rightA} \\times ${rightB}$이다.`
      };
    }
  });

  // 묶음 7 (번호 17, 18, 19, 20) - 4단계: 10 cm×10 cm 모눈 위 색종이(학 종이)의 넓이
  T.push({
    id: 'w53408',
    name: '모눈을 보고 정사각형·직사각형 색종이의 넓이 구하기',
    pages: [17, 18, 19, 20],
    level: 4,
    gen(R) {
      const wHalf = R.int(9, 19); // 4.5 ~ 9.5
      const isSquare = R.int(0, 1) === 0;
      const hHalf = isSquare ? wHalf : R.int(9, 19);
      const wCm = wHalf * 0.5;
      const hCm = hHalf * 0.5;
      const ans = Number((wCm * hCm).toFixed(2));
      const colorName = R.pick(['초록', '노랑', '분홍', '파랑', '주황', '보라']);
      const itemLabel = isSquare ? R.pick(['학 종이', `${colorName}색 색종이`]) : `${colorName}색 색종이`;

      return {
        question: `그림과 같은 ${itemLabel}의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: isSquare && itemLabel === '학 종이' ? {
          tool: 'drawDecGridGeoE190H',
          input: {
            mode: 'origamiGrid',
            sideCm: wCm,
            color: colorName
          }
        } : {
          tool: 'drawDecGeoE191H',
          input: {
            mode: 'gridPaper',
            wCm: wCm,
            hCm: hCm,
            color: colorName
          }
        },
        answer: ans,
        solution: `모눈 한 칸의 길이는 $0.5\\text{ cm}$이므로 가로가 $${wCm}\\text{ cm}$, 세로가 $${hCm}\\text{ cm}$이다. 따라서 넓이는 $${wCm} \\times ${hCm} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 8 (번호 21, 22) - 4단계: 직사각형 넓이 소수 곱셈 세로셈에서 잘못된 계산 고치기와 이유
  T.push({
    id: 'w53409',
    name: '소수 곱셈 세로셈에서 잘못된 부분 고치기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const name = R.pick(['지우', '정국', '민준', '서연', '도윤', '하은', '시우', '지호']);
      const a1 = R.int(1, 4), a2 = R.int(2, 9);
      const b1 = R.int(1, 3), b2 = R.int(2, 8);
      const intA = a1 * 10 + a2;
      const intB = b1 * 10 + b2;
      const aStr = `${a1}.${a2}`;
      const bStr = `${b1}.${b2}`;
      const p1 = String(intA * b2);
      const p2 = String(intA * b1);
      const prodInt = intA * intB;
      const rightRes = Number((prodInt / 100).toFixed(2));
      const wrongRes = (prodInt / 10).toFixed(1);

      const correct = `㉠ $${rightRes}$, ㉡ 왼쪽, ㉢ 두, ㉣ 한`;
      const wrongs = [
        `㉠ $${rightRes}$, ㉡ 오른쪽, ㉢ 두, ㉣ 한`,
        `㉠ $${rightRes}$, ㉡ 왼쪽, ㉢ 한, ㉣ 두`,
        `㉠ $${Number((prodInt / 1000).toFixed(3))}$, ㉡ 왼쪽, ㉢ 두, ㉣ 한`,
        `㉠ $${wrongRes}$, ㉡ 왼쪽, ㉢ 두, ㉣ 한`,
        `㉠ $${rightRes}$, ㉡ 오른쪽, ㉢ 한, ㉣ 두`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${name}${H.josa(name, '은는')} 가로가 $${aStr}\\text{ m}$, 세로가 $${bStr}\\text{ m}$인 직사각형의 넓이를 다음과 같이 구했습니다. 계산에서 잘못된 부분을 바르게 고치고 잘못된 이유를 완성할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 것을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawWrongReasonW534',
          input: {
            a: aStr,
            b: bStr,
            p1: p1,
            p2: p2,
            wrongRes: wrongRes,
            reasonLines: [
              '소수 한 자리 수와 소수 한 자리 수의 곱은 소',
              '수점을 ㉡(왼쪽, 오른쪽)으로 ㉢(한, 두) 자리',
              '옮겨서 찍어야 하는데 ㉣(한, 두) 자리만 옮겼',
              '습니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${intA} \\times ${intB} = ${prodInt}$에서 소수 한 자리 수와 소수 한 자리 수의 곱이므로 소수점을 왼쪽으로 두 자리 옮겨 찍으면 $${rightRes}$이다.`
      };
    }
  });

  // 묶음 9 (번호 23, 24) - 3단계: <보기>와 같이 분수의 곱셈으로 고쳐서 계산하기
  T.push({
    id: 'w53410',
    name: '분수의 곱셈으로 고쳐서 (0.몇)×(0.몇몇) 계산하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const exA = R.int(3, 8), exB = R.int(3, 9);
      const exProd = exA * exB;
      const exDec = (exProd / 100).toFixed(2);

      const a = R.int(2, 9);
      let b = R.int(11, 49);
      while (b % 10 === 0) b = R.int(11, 49);
      const bStr = `0.${b}`;
      const prod = a * b;
      const ansDec = Number((prod / 1000).toFixed(3));

      const correct = `㉠ $${b}$, ㉡ $${b}$, ㉢ $${prod}$, ㉣ $${ansDec}$`;
      const wrongs = [
        `㉠ $${b}$, ㉡ $${b}$, ㉢ $${prod}$, ㉣ $${Number((prod / 100).toFixed(2))}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${prod}$, ㉣ $${ansDec}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${prod}$, ㉣ $${ansDec}$`,
        `㉠ $${b}$, ㉡ $${b}$, ㉢ $${prod * 10}$, ㉣ $${ansDec}$`,
        `㉠ $${b}$, ㉡ $${b}$, ㉢ $${prod + a}$, ㉣ $${Number(((prod + a) / 1000).toFixed(3))}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `<보기>와 같은 방법으로 계산할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecFracCalcE190H',
          input: {
            mode: 'fracEq',
            example: [
              `0.${exA} × 0.${exB} = F(${exA},10) × F(${exB},10) = F(${exA} × ${exB},100)`,
              `= F(${exProd},100) = ${exDec}`
            ],
            lines: [
              `0.${a} × ${bStr} = F(${a},10) × F([㉠],100) = F(${a} × [㉡],1000)`,
              `= F([㉢],1000) = [㉣]`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$0.${a} \\times ${bStr} = \\frac{${a}}{10} \\times \\frac{${b}}{100} = \\frac{${a} \\times ${b}}{1000} = \\frac{${prod}}{1000} = ${ansDec}$이므로 ㉠은 $${b}$, ㉡은 $${b}$, ㉢은 $${prod}$, ㉣은 $${ansDec}$이다.`
      };
    }
  });

  // 묶음 10 (번호 25, 26) - 4단계: 수학 일기 - 소수점 위치가 달라도 곱이 같은 이유 (분수 변환)
  T.push({
    id: 'w53411',
    name: '두 소수의 곱셈 결과가 같은 이유 알아보기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      let intA = R.int(12, 89);
      let intB = R.int(12, 89);
      if (intA % 10 === 0) intA += 3;
      if (intB % 10 === 0) intB += 7;
      const prod = intA * intB;
      const mode = R.int(0, 1);
      // mode 0: 0.AB * CD 와 A.B * C.D -> 1/100
      // mode 1: A.B * C.D 와 AB * 0.CD -> 1/100
      const a1 = (intA / 100).toFixed(2);
      const b1 = String(intB);
      const a2 = (intA / 10).toFixed(1);
      const b2 = (intB / 10).toFixed(1);
      const b3 = (intB / 100).toFixed(2);

      const pair1 = mode === 0 ? `${a1} × ${b1}` : `${a2} × ${b2}`;
      const pair2 = mode === 0 ? `${a2} × ${b2}` : `${intA} × ${b3}`;

      const correct = `㉠ 분수, ㉡ $100$`;
      const wrongs = [
        `㉠ 분수, ㉡ $10$`,
        `㉠ 분수, ㉡ $1000$`,
        `㉠ 자연수, ㉡ $100$`,
        `㉠ 자연수, ㉡ $10$`,
        `㉠ 소수, ㉡ $1000$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `글을 읽고 그 이유를 설명할 때 ㉠, ㉡에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecFracCalcE190H',
          input: {
            mode: 'diaryReason',
            title: '수학 일기',
            diaryLines: [
              `${intA} × ${intB} = ${prod}임을 이용하여 ${pair1}와`,
              `${pair2}의 값이 같다는 것을 알았다.`
            ],
            reasonLines: [
              `[이유] ${pair1}와 ${pair2}에서 소수를 [㉠]로 나`,
              `타내면 ${intA} × ${intB}의 곱에 F(1,[㉡])을 곱한 것과`,
              `같기 때문입니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 곱셈식에서 소수를 분수로 나타내면 모두 $${intA} \\times ${intB}$의 곱에 $\\frac{1}{100}$을 곱한 것과 같으므로 계산 결과가 같다.`
      };
    }
  });

  // 묶음 11, 24 (번호 27, 28, 51, 52) - 3단계(27,28), 4단계(51,52): (0.몇)×(0.몇몇) 또는 (0.몇몇)×(0.몇몇) 세로셈 부분곱 빈칸
  T.push({
    id: 'w53412',
    name: '$1$보다 작은 소수끼리의 곱셈 세로셈 과정 (3단계)',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const isTwoByTwo = R.int(0, 1) === 1;
      const intA = isTwoByTwo ? R.int(12, 89) : R.int(2, 9);
      const b1 = R.int(2, 9), b2 = R.int(2, 9);
      const intB = b1 * 10 + b2;
      const aStr = isTwoByTwo ? `0.${intA < 10 ? '0' + intA : intA}` : `0.${intA}`;
      const bStr = `0.${b1}${b2}`;
      const g1 = intA * b2;
      const g2 = intA * b1;
      const totalInt = intA * intB;
      const den = isTwoByTwo ? 10000 : 1000;
      const decDigits = isTwoByTwo ? 4 : 3;
      const g3 = Number((totalInt / den).toFixed(decDigits));

      const correct = `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3}$`;
      const wrongs = [
        `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${Number((totalInt / (den / 10)).toFixed(decDigits - 1))}$`,
        `㉠ $${g2}$, ㉡ $${g1}$, ㉢ $${g3}$`,
        `㉠ $${g1}$, ㉡ $${g2 * 10}$, ㉢ $${g3}$`,
        `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${Number((totalInt / (den * 10)).toFixed(decDigits + 1))}$`,
        `㉠ $${g1 + intA}$, ㉡ $${g2}$, ㉢ $${Number(((totalInt + intA) / den).toFixed(decDigits))}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPartialVertW534',
          input: {
            a: aStr,
            b: bStr,
            steps: [
              { label: '㉠', shift: 0 },
              { label: '㉡', shift: 1 },
              { label: '㉢', shift: 0, isTotal: true }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${intA} \\times ${b2} = ${g1}$이므로 ㉠은 $${g1}$, $${intA} \\times ${b1} = ${g2}$이므로 ㉡은 $${g2}$이고, 소수점 아래 자릿수에 맞추어 소수점을 찍으면 ㉢은 $${g3}$이다.`
      };
    }
  });

  // 묶음 24 (번호 51, 52) - 4단계
  T.push({
    id: 'w53413',
    name: '$1$보다 작은 소수끼리의 곱셈 세로셈 과정 (4단계)',
    pages: [51, 52],
    level: 4,
    gen(R) {
      const a1 = R.int(1, 8), a2 = R.int(2, 9);
      const b1 = R.int(2, 8), b2 = R.int(2, 9);
      const intA = a1 * 10 + a2;
      const intB = b1 * 10 + b2;
      const aStr = `0.${a1}${a2}`;
      const bStr = `0.${b1}${b2}`;
      const g1 = intA * b2;
      const g2 = intA * b1;
      const totalInt = intA * intB;
      const g3 = Number((totalInt / 10000).toFixed(4));

      const correct = `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3}$`;
      const wrongs = [
        `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${Number((totalInt / 1000).toFixed(3))}$`,
        `㉠ $${g2}$, ㉡ $${g1}$, ㉢ $${g3}$`,
        `㉠ $${g1}$, ㉡ $${g2 * 10}$, ㉢ $${g3}$`,
        `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${Number((totalInt / 100).toFixed(2))}$`,
        `㉠ $${g1 + intA}$, ㉡ $${g2}$, ㉢ $${Number(((totalInt + intA) / 10000).toFixed(4))}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPartialVertW534',
          input: {
            a: aStr,
            b: bStr,
            steps: [
              { label: '㉠', shift: 0 },
              { label: '㉡', shift: 1 },
              { label: '㉢', shift: 0, isTotal: true }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${intA} \\times ${b2} = ${g1}$이므로 ㉠은 $${g1}$, $${intA} \\times ${b1} = ${g2}$이므로 ㉡은 $${g2}$이고, 소수 네 자리 수로 소수점을 찍으면 ㉢은 $${g3}$이다.`
      };
    }
  });

  // 묶음 12 (번호 29, 30) - 4단계: 값을 어림하여 곱의 소수점을 찍고 이유 고르기
  T.push({
    id: 'w53414',
    name: '곱을 어림하여 소수점 위치 찾기와 이유 설명하기',
    pages: [29, 30],
    level: 4,
    gen(R) {
      let a1 = R.int(1, 4), b1 = R.int(2, 4);
      while (a1 * b1 > 9) { a1 = R.int(1, 4); b1 = R.int(2, 4); }
      const a2 = R.int(0, 2), a3 = R.int(1, 9), b2 = 1;
      const intA = a1 * 100 + a2 * 10 + a3;
      const intB = b1 * 10 + b2;
      const prodInt = intA * intB;
      const decA = `${a1}.${a2}${a3}`;
      const decB = `${b1}.${b2}`;
      const approxA = a1;
      const approxProd = a1 * b1;
      const fakeProd = Number((approxProd * 10).toFixed(0));
      const realAns = Number((prodInt / 1000).toFixed(3));
      const digitsSpaced = String(prodInt).split('').join(' ');

      const correct = `곱: $${realAns}$, ㉠ $${b1}$, ㉡ $${approxProd}$`;
      const wrongs = [
        `곱: $${realAns}$, ㉠ $${b1}$, ㉡ $${fakeProd}$`,
        `곱: $${realAns}$, ㉠ $${b1 + 1}$, ㉡ $${approxProd}$`,
        `곱: $${Number((prodInt / 100).toFixed(2))}$, ㉠ $${b1}$, ㉡ $${fakeProd}$`,
        `곱: $${Number((prodInt / 100).toFixed(2))}$, ㉠ $${b1}$, ㉡ $${approxProd}$`,
        `곱: $${realAns}$, ㉠ $${b1 + 1}$, ㉡ $${fakeProd}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${intA} \\times ${intB} = ${prodInt}$입니다. $${decA} \\times ${decB}$의 값을 어림하여 계산 결과와 이유의 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `          ${decA} × ${decB} = ${digitsSpaced}`,
              `이유 : ${decA} × ${decB}을 ${approxA}의 ㉠(${b1}, ${b1 + 1})배 정도로 어림하`,
              `       면 ㉡(${approxProd}, ${fakeProd})보다 조금 더 큰 값이기 때문입`,
              `       니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${decA} \\times ${decB}$을 $${approxA}$의 $${b1}$배 정도로 어림하면 $${approxA} \\times ${b1} = ${approxProd}$보다 조금 더 큰 값이므로 소수점을 찍으면 $${realAns}$이다.`
      };
    }
  });

  // 묶음 13 (번호 31, 32) - 4단계: 소수의 곱셈 실생활 문장제
  T.push({
    id: 'w53415',
    name: '소수의 곱셈을 이용한 실생활 문제 해결하기',
    pages: [31, 32],
    level: 4,
    gen(R) {
      const sub = R.int(0, 2);
      if (sub === 0) {
        const insect = R.pick(['개미', '달팽이', '애벌레', '무당벌레']);
        let speedInt = R.int(24, 89);
        let timeInt = R.int(12, 48);
        if (speedInt % 10 === 0) speedInt += 3;
        if (timeInt % 10 === 0) timeInt += 4;
        const speed = (speedInt / 100).toFixed(2);
        const time = (timeInt / 10).toFixed(1);
        const ans = Number(((speedInt * timeInt) / 1000).toFixed(3));
        return {
          question: `$1$분 동안에 $${speed}\\text{ m}$를 갈 수 있는 ${insect}${H.josa(insect, '이가')} 있습니다. 이 ${insect}${H.josa(insect, '이가')} $${time}$분 동안 간 거리는 몇 $\\text{m}$인지 구하세요.`,
          answer: ans,
          solution: `($1$분 동안 가는 거리)$\\times$(시간)$= ${speed} \\times ${time} = ${ans}(\\text{m})$이다.`
        };
      } else if (sub === 1) {
        const item = R.pick(['모래', '쌀', '자갈', '흙', '비료']);
        const wInt = R.int(112, 249) * 10 + R.int(2, 9);
        const cInt = R.int(11, 24) * 10 + R.int(2, 9);
        const weight = (wInt / 100).toFixed(2);
        const count = (cInt / 10).toFixed(1);
        const ans = Number(((wInt * cInt) / 1000).toFixed(3));
        return {
          question: `${item} $1$포대의 무게는 $${weight}\\text{ kg}$입니다. 같은 무게의 ${item} $${count}$포대의 무게는 몇 $\\text{kg}$인지 구하세요.`,
          answer: ans,
          solution: `($1$포대의 무게)$\\times$(포대 수)$= ${weight} \\times ${count} = ${ans}(\\text{kg})$이다.`
        };
      } else {
        const drink = R.pick(['주스', '우유', '생수', '보리차']);
        const vInt = R.int(12, 38) * 10 + R.int(2, 9);
        let cInt = R.int(12, 36);
        if (cInt % 10 === 0) cInt += 3;
        const vol = (vInt / 100).toFixed(2);
        const cnt = (cInt / 10).toFixed(1);
        const ans = Number(((vInt * cInt) / 1000).toFixed(3));
        return {
          question: `한 병에 $${vol}\\text{ L}$씩 들어 있는 ${drink}가 있습니다. 이 ${drink} $${cnt}$병에 들어 있는 양은 모두 몇 $\\text{L}$인지 구하세요.`,
          answer: ans,
          solution: `$${vol} \\times ${cnt} = ${ans}(\\text{L})$이다.`
        };
      }
    }
  });

  // 묶음 14 (번호 33, 34) - 2단계: 자연수에 ×0.1, ×0.01, ×0.001 갈래 흐름
  T.push({
    id: 'w53416',
    name: '자연수에 $0.1$, $0.01$, $0.001$ 곱하기',
    pages: [33, 34],
    level: 2,
    gen(R) {
      const n = R.int(12, 98);
      const num = n % 10 === 0 ? n + 3 : n;
      const g1 = (num / 10).toFixed(1);
      const g2 = (num / 100).toFixed(2);
      const g3 = (num / 1000).toFixed(3);
      const color = R.pick(['보라', '노랑', '분홍', '초록', '파랑', '주황']);

      const correct = `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3}$`;
      const wrongs = [
        `㉠ $${g2}$, ㉡ $${g3}$, ㉢ $${(num / 10000).toFixed(4)}$`,
        `㉠ $${num * 10}$, ㉡ $${num * 100}$, ㉢ $${num * 1000}$`,
        `㉠ $${g1}$, ㉡ $${g3}$, ㉢ $${g2}$`,
        `㉠ $${g3}$, ㉡ $${g2}$, ㉢ $${g1}$`,
        `㉠ $${num}$, ㉡ $${g1}$, ㉢ $${g2}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecFlowCalcE190H',
          input: {
            mode: 'branch3',
            start: String(num),
            rows: [
              { op: '× 0.1', out: '㉠' },
              { op: '× 0.01', out: '㉡' },
              { op: '× 0.001', out: '㉢' }
            ],
            color: color
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$0.1$, $0.01$, $0.001$을 곱하면 소수점이 왼쪽으로 각각 $1$자리, $2$자리, $3$자리씩 옮겨지므로 ㉠은 $${g1}$, ㉡은 $${g2}$, ㉢은 $${g3}$이다.`
      };
    }
  });

  // 묶음 15 (번호 35) - 2단계: 소수에 ×10, ×100, ×1000 갈래 흐름
  T.push({
    id: 'w53417',
    name: '소수에 $10$, $100$, $1000$ 곱하기 (흐름도)',
    pages: [35],
    level: 2,
    gen(R) {
      const n = R.int(12, 98);
      const num = n % 10 === 0 ? n + 4 : n;
      const startDec = (num / 100).toFixed(2);
      const g1 = (num / 10).toFixed(1);
      const g2 = String(num);
      const g3 = String(num * 10);
      const color = R.pick(['노랑', '보라', '초록', '분홍', '파랑', '주황']);

      const correct = `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3}$`;
      const wrongs = [
        `㉠ $${g2}$, ㉡ $${g3}$, ㉢ $${num * 100}$`,
        `㉠ $${(num / 1000).toFixed(3)}$, ㉡ $${(num / 10000).toFixed(4)}$, ㉢ $${(num / 100000).toFixed(5)}$`,
        `㉠ $${g1}$, ㉡ $${g3}$, ㉢ $${g2}$`,
        `㉠ $${startDec}$, ㉡ $${g1}$, ㉢ $${g2}$`,
        `㉠ $${g3}$, ㉡ $${g2}$, ㉢ $${g1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecFlowCalcE190H',
          input: {
            mode: 'branch3',
            start: startDec,
            rows: [
              { op: '× 10', out: '㉠' },
              { op: '× 100', out: '㉡' },
              { op: '× 1000', out: '㉢' }
            ],
            color: color
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$10$, $100$, $1000$을 곱하면 소수점이 오른쪽으로 각각 $1$자리, $2$자리, $3$자리씩 옮겨지므로 ㉠은 $${g1}$, ㉡은 $${g2}$, ㉢은 $${g3}$이다.`
      };
    }
  });

  // 묶음 16 (번호 36) - 3단계: 10×소수, 100×소수, 1000×소수
  T.push({
    id: 'w53418',
    name: '소수점의 위치를 생각하여 $10$, $100$, $1000$과 소수의 곱 구하기',
    pages: [36],
    level: 3,
    gen(R) {
      const d1 = R.int(1, 9), d2 = R.int(1, 9), d3 = R.int(1, 9), d4 = R.int(1, 9);
      const decStr = `${d1}.${d2}${d3}${d4}`;
      const g1 = `${d1}${d2}.${d3}${d4}`;
      const g2 = `${d1}${d2}${d3}.${d4}`;
      const g3 = `${d1}${d2}${d3}${d4}`;

      const correct = `㉠ $${g1}$, ㉡ $${g2}$, ㉢ $${g3}$`;
      const wrongs = [
        `㉠ $${g2}$, ㉡ $${g3}$, ㉢ $${g3}0$`,
        `㉠ $0.${d1}${d2}${d3}${d4}$, ㉡ $${decStr}$, ㉢ $${g1}$`,
        `㉠ $${g1}$, ㉡ $${g3}$, ㉢ $${g2}$`,
        `㉠ $${g3}$, ㉡ $${g2}$, ㉢ $${g1}$`,
        `㉠ $${decStr}$, ㉡ $${g1}$, ㉢ $${g2}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `소수점의 위치를 생각하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: [
              `10 × ${decStr} = [㉠]`,
              `100 × ${decStr} = [㉡]`,
              `1000 × ${decStr} = [㉢]`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `곱하는 수가 $10$, $100$, $1000$이 되면 소수점이 오른쪽으로 각각 $1$자리, $2$자리, $3$자리씩 옮겨지므로 ㉠은 $${g1}$, ㉡은 $${g2}$, ㉢은 $${g3}$이다.`
      };
    }
  });

  // 묶음 17, 20 (번호 37, 38, 43, 44) - 4단계: 자연수의 곱셈식을 이용하여 □ 안의 수 구하기
  T.push({
    id: 'w53419',
    name: '자연수의 곱셈을 이용하여 소수의 곱셈 식에서 빈칸 구하기',
    pages: [37, 38, 43, 44],
    level: 4,
    gen(R) {
      let a = R.int(13, 89);
      let b = R.int(13, 89);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 7;
      const prod = a * b;
      const mode = R.int(0, 2);

      if (mode === 0) {
        // 0.0AB * C.D = □ 또는 0.AB * C.D = □
        const shiftA = R.pick([2, 3]);
        const shiftB = 1;
        const decA = (a / Math.pow(10, shiftA)).toFixed(shiftA);
        const decB = (b / 10).toFixed(1);
        const ans = Number((prod / Math.pow(10, shiftA + shiftB)).toFixed(shiftA + shiftB));
        return {
          question: `$${a} \\times ${b} = ${prod}$을 이용하여 □ 안에 알맞은 수를 쓰세요.\n$${decA} \\times ${decB} =$ □`,
          answer: ans,
          solution: `$${decA}$${H.josa(decA, '은는')} $${a}$의 $\\frac{1}{${Math.pow(10, shiftA)}}$배이고 $${decB}$${H.josa(decB, '은는')} $${b}$의 $\\frac{1}{10}$배이므로 곱은 $${prod}$의 $\\frac{1}{${Math.pow(10, shiftA + shiftB)}}$배인 $${ans}$이다.`
        };
      } else if (mode === 1) {
        // 0.AB * □ = prod / 1000 -> □ = C.D
        const decA = (a / 100).toFixed(2);
        const ans = Number((b / 10).toFixed(1));
        const decProd = Number((prod / 1000).toFixed(3));
        return {
          question: `$${a} \\times ${b} = ${prod}$입니다. □ 안에 알맞은 수를 쓰세요.\n$${decA} \\times$ □ $= ${decProd}$`,
          answer: ans,
          solution: `$${decA}$${H.josa(decA, '은는')} $${a}$의 $\\frac{1}{100}$배이고 계산 결과 $${decProd}$${H.josa(decProd, '은는')} $${prod}$의 $\\frac{1}{1000}$배이므로 □ 안에는 $${b}$의 $\\frac{1}{10}$배인 $${ans}$${H.josa(String(ans), '이가')} 들어간다.`
        };
      } else {
        // A.B * □ = prod / 1000 -> □ = 0.CD
        const decA = (a / 10).toFixed(1);
        const ans = Number((b / 100).toFixed(2));
        const decProd = Number((prod / 1000).toFixed(3));
        return {
          question: `$${a} \\times ${b} = ${prod}$을 이용하여 □ 안에 알맞은 수를 쓰세요.\n$${decA} \\times$ □ $= ${decProd}$`,
          answer: ans,
          solution: `$${decA}$${H.josa(decA, '은는')} $${a}$의 $\\frac{1}{10}$배이고 곱 $${decProd}$${H.josa(decProd, '은는')} $${prod}$의 $\\frac{1}{1000}$배이므로 □ 안에는 $${b}$의 $\\frac{1}{100}$배인 $${ans}$${H.josa(String(ans), '이가')} 들어간다.`
        };
      }
    }
  });

  // 묶음 18 (번호 39, 40) - 4단계: 자연수의 곱셈을 이용하여 소수의 곱셈 계산 결과 바르게 짝 짓기 (선 잇기 변형)
  T.push({
    id: 'w53420',
    name: '자연수의 곱셈을 이용하여 소수의 곱셈 결과 짝 짓기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      let a = R.int(14, 89);
      let b = R.int(14, 89);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 6;
      const prod = a * b;

      const sub = R.int(0, 1);
      const a1 = sub === 0 ? (a / 10).toFixed(1) : (a / 100).toFixed(2);
      const b1 = (b / 10).toFixed(1);
      const ans1 = Number((prod / (sub === 0 ? 100 : 1000)).toFixed(sub === 0 ? 2 : 3));

      const a2 = sub === 0 ? (a / 100).toFixed(2) : (a / 10).toFixed(1);
      const b2 = sub === 0 ? (b / 100).toFixed(2) : (b / 10).toFixed(1);
      const ans2 = Number((prod / (sub === 0 ? 10000 : 100)).toFixed(sub === 0 ? 4 : 2));

      const extra = Number((prod / (sub === 0 ? 1000 : 10)).toFixed(sub === 0 ? 3 : 1));

      const correct = `(1) $${ans1}$, (2) $${ans2}$`;
      const wrongs = [
        `(1) $${ans2}$, (2) $${ans1}$`,
        `(1) $${ans1}$, (2) $${extra}$`,
        `(1) $${extra}$, (2) $${ans2}$`,
        `(1) $${extra}$, (2) $${ans1}$`,
        `(1) $${ans2}$, (2) $${extra}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${a} \\times ${b} = ${prod}$입니다. (1)과 (2)의 계산 결과를 차례로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [
              `(1) ${a1} × ${b1}          (2) ${a2} × ${b2}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = ${prod}$에서 소수점 아래 자릿수만큼 소수점을 옮기면 (1) $${a1} \\times ${b1} = ${ans1}$, (2) $${a2} \\times ${b2} = ${ans2}$이다.`
      };
    }
  });

  // 묶음 19 (번호 41, 42) - 4단계: 곱의 소수점을 잘못 찍은 것 찾기
  T.push({
    id: 'w53421',
    name: '곱의 소수점을 잘못 찍은 식 찾기',
    pages: [41, 42],
    level: 4,
    gen(R) {
      let a = R.int(12, 89);
      let b = R.int(12, 89);
      while ((a * b) % 10 === 0) {
        a = R.int(12, 89);
        b = R.int(12, 89);
      }
      const prod = a * b;

      const cases = [
        { sa: 1, sb: 0 },
        { sa: 2, sb: 0 },
        { sa: 1, sb: 1 },
        { sa: 2, sb: 1 },
        { sa: 1, sb: 2 },
        { sa: 2, sb: 2 },
        { sa: 3, sb: 0 }
      ];
      const picked = R.sample(cases, 5);
      const wrongIdx = R.int(0, 4);

      function fmtShift(num, s) {
        if (s === 0) return String(num);
        return Number((num / Math.pow(10, s)).toFixed(s));
      }

      const wrItem = picked[wrongIdx];
      const wrA = fmtShift(a, wrItem.sa);
      const wrB = fmtShift(b, wrItem.sb);
      const trueShift = wrItem.sa + wrItem.sb;
      const fakeShift = trueShift >= 2 ? trueShift - 1 : trueShift + 1;
      const wrRes = fmtShift(prod, fakeShift);
      const trueRes = fmtShift(prod, trueShift);

      const correct = `$${wrA} \\times ${wrB} = ${wrRes}$`;
      const wrongs = [];
      for (let i = 0; i < 5; i++) {
        if (i === wrongIdx) continue;
        const it = picked[i];
        const fa = fmtShift(a, it.sa);
        const fb = fmtShift(b, it.sb);
        const fr = fmtShift(prod, it.sa + it.sb);
        wrongs.push(`$${fa} \\times ${fb} = ${fr}$`);
      }
      // 추가 오답(참인 식)
      const rest = cases.filter(x => !picked.includes(x));
      for (const it of rest) {
        wrongs.push(`$${fmtShift(a, it.sa)} \\times ${fmtShift(b, it.sb)} = ${fmtShift(prod, it.sa + it.sb)}$`);
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${a} \\times ${b} = ${prod}$입니다. 곱의 소수점을 잘못 찍은 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${wrA} \\times ${wrB}$은 소수점 아래 자릿수의 합이 $${trueShift}$자리이므로 계산 결과는 $${trueRes}$이다.`
      };
    }
  });

  // 묶음 21 (번호 45, 46) - 4단계: (0.몇)×(자연수)를 분수의 곱셈과 자연수의 곱셈 두 가지 방법으로 계산하기
  T.push({
    id: 'w53422',
    name: '(소수 한 자리 수)×(자연수)의 두 가지 계산 방법',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const a = R.int(2, 9);
      let b = R.int(2, 9);
      while ((a * b) % 10 === 0) b = R.int(2, 9);
      const decA = `0.${a}`;
      const prod = a * b;
      const decProd = Number((prod / 10).toFixed(1));

      const correct = `㉠ $${a}$, ㉡ $${prod}$, ㉢ $${decProd}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${prod}$, ㉢ $${Number((prod / 100).toFixed(2))}$`,
        `㉠ $${b}$, ㉡ $${prod}$, ㉢ $${decProd}$`,
        `㉠ $${a}$, ㉡ $${decProd}$, ㉢ $${prod}$`,
        `㉠ $${prod}$, ㉡ $${a}$, ㉢ $${decProd}$`,
        `㉠ $${a * 10}$, ㉡ $${prod * 10}$, ㉢ $${decProd}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${decA} \\times ${b}$${H.josa(String(b), '을를')} 두 가지 방법으로 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecMulStepE189H',
          input: {
            mode: 'twoMethods',
            m1: [
              `${decA} × ${b} = F([㉠],10) × ${b} = F([㉠] × ${b},10) = F([㉡],10) = [㉢]`
            ],
            m2Left: [
              `${a} × ${b} = [㉡]`,
              `⇨ ${decA} × ${b} = [㉢]`
            ],
            m2Right: [
              { a: String(a), b: String(b), res: '[㉡]' },
              { a: decA, b: String(b), res: '[㉢]' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${decA} = \\frac{${a}}{10}$이므로 ㉠은 $${a}$이고, $${a} \\times ${b} = ${prod}$이므로 ㉡은 $${prod}$, 소수로 나타내면 ㉢은 $${decProd}$이다.`
      };
    }
  });

  // 묶음 22 (번호 47, 48) - 2단계: (소수 두 자리 수)×(한 자리 자연수) 화살표 흐름 계산
  T.push({
    id: 'w53423',
    name: '(소수 두 자리 수)×(한 자리 자연수) 흐름도 계산하기',
    pages: [47, 48],
    level: 2,
    gen(R) {
      let aInt = R.int(12, 98);
      if (aInt % 10 === 0) aInt += 3;
      const b = R.int(2, 9);
      const decA = (aInt / 100).toFixed(2);
      const ans = Number(((aInt * b) / 100).toFixed(2));
      const color = R.pick(['주황', '초록', '노랑', '분홍', '파랑', '보라']);

      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecFlowCalcE190H',
          input: {
            mode: 'flow',
            style: 'arc',
            start: decA,
            steps: [{ op: `× ${b}`, out: '□' }],
            color: color
          }
        },
        answer: ans,
        solution: `$${aInt} \\times ${b} = ${aInt * b}$이므로 소수점을 찍으면 $${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 23 (번호 49, 50) - 3단계: 곱셈 화살표 표에서 (0.몇)×(자연수) 두 개 구하기
  T.push({
    id: 'w53424',
    name: '표를 보고 (소수 한 자리 수)×(자연수) 계산하기',
    pages: [49, 50],
    level: 3,
    gen(R) {
      const a1 = R.int(2, 9);
      let a2 = R.int(2, 9);
      while (a2 === a1) a2 = R.int(2, 9);
      const b1 = R.int(3, 9);
      let b2 = R.int(3, 9);
      while (b2 === b1) b2 = R.int(3, 9);

      const dec1 = `0.${a1}`;
      const dec2 = `0.${a2}`;
      const ans1 = Number(((a1 * b1) / 10).toFixed(1));
      const ans2 = Number(((a2 * b2) / 10).toFixed(1));

      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const wrongs = [
        `㉠ $${ans2}$, ㉡ $${ans1}$`,
        `㉠ $${a1 * b1}$, ㉡ $${a2 * b2}$`,
        `㉠ $${Number(((a1 * b1) / 100).toFixed(2))}$, ㉡ $${Number(((a2 * b2) / 100).toFixed(2))}$`,
        `㉠ $${ans1}$, ㉡ $${a2 * b2}$`,
        `㉠ $${Number(((a1 * b2) / 10).toFixed(1))}$, ㉡ $${Number(((a2 * b1) / 10).toFixed(1))}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecTableReasonE191H',
          input: {
            mode: 'mulTable',
            rows: [
              [dec1, String(b1), '㉠'],
              [dec2, String(b2), '㉡']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dec1} \\times ${b1} = ${ans1}$이므로 ㉠은 $${ans1}$이고, $${dec2} \\times ${b2} = ${ans2}$이므로 ㉡은 $${ans2}$이다.`
      };
    }
  });

  // 묶음 25, 26 (번호 53, 54, 55) - 3단계: <보기>와 같이 자릿값 모눈 칸에 맞추어 (자연수)×(0.몇) 세로셈 계산하기
  T.push({
    id: 'w53425',
    name: '<보기>와 같이 세로셈으로 (자연수)×(0.몇) 계산하기',
    pages: [53, 54, 55],
    level: 3,
    gen(R) {
      const pairs = [];
      for (let a = 3; a <= 9; a++) {
        for (let b = 2; b <= 9; b++) {
          if (a * b >= 12 && (a * b) % 10 !== 0) {
            pairs.push([a, b]);
          }
        }
      }
      const picked = R.sample(pairs, 2);
      const exA = picked[0][0], exB = picked[0][1];
      const exProd = exA * exB;
      const exR1 = Math.floor(exProd / 10);
      const exR2 = exProd % 10;

      const pA = picked[1][0], pB = picked[1][1];
      const pProd = pA * pB;
      const pR1 = Math.floor(pProd / 10);
      const pR2 = pProd % 10;

      const correct = `㉠ $${pA}$, ㉡ $0$, ㉢ $${pB}$, ㉣ $${pR1}$, ㉤ $${pR2}$`;
      const wrongs = [
        `㉠ $${pA}$, ㉡ $0$, ㉢ $${pB}$, ㉣ $${pR2}$, ㉤ $${pR1}$`,
        `㉠ $${pB}$, ㉡ $0$, ㉢ $${pA}$, ㉣ $${pR1}$, ㉤ $${pR2}$`,
        `㉠ $${pA}$, ㉡ $${pB}$, ㉢ $0$, ㉣ $${pR1}$, ㉤ $${pR2}$`,
        `㉠ $${pA}$, ㉡ $0$, ㉢ $${pB}$, ㉣ $0$, ㉤ $${pProd}$`,
        `㉠ $${pA}$, ㉡ $1$, ㉢ $${pB}$, ㉣ $${pR1 + 1}$, ㉤ $${pR2}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `<보기>와 같이 세로셈으로 계산할 때 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGridVertExampleW534',
          input: {
            exA: String(exA),
            exB: String(exB),
            exR1: String(exR1),
            exR2: String(exR2),
            probA: String(pA),
            probB: `0.${pB}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${pA} \\times 0.${pB}$을 세로로 쓰면 위 칸에 ㉠ $${pA}$, 아래 칸에 ㉡ $0$, ㉢ $${pB}$를 쓰고 계산 결과 $${pR1}.${pR2}$에서 ㉣은 $${pR1}$, ㉤은 $${pR2}$이다.`
      };
    }
  });

  // 묶음 27 (번호 56) - 2단계: (0.몇)×(두 자리 자연수) 가로셈
  T.push({
    id: 'w53426',
    name: '(소수 한 자리 수)×(두 자리 자연수) 계산하기',
    pages: [56],
    level: 2,
    gen(R) {
      const aInt = R.int(2, 9);
      let b = R.int(12, 49);
      if (b % 10 === 0) b += 3;
      const decA = `0.${aInt}`;
      const ans = Number(((aInt * b) / 10).toFixed(1));
      return {
        question: `다음을 계산하세요.\n$${decA} \\times ${b} =$ □`,
        answer: ans,
        solution: `$${aInt} \\times ${b} = ${aInt * b}$이고 소수 한 자리 수이므로 $${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 28 (번호 57) - 2단계: (소수 두 자리 수)×(한 자리 자연수) 가로셈
  T.push({
    id: 'w53427',
    name: '(소수 두 자리 수)×(한 자리 자연수) 가로셈 계산하기',
    pages: [57],
    level: 2,
    gen(R) {
      const a1 = R.int(1, 8);
      const a2 = R.int(0, 4);
      const a3 = R.int(2, 9);
      const intA = a1 * 100 + a2 * 10 + a3;
      const b = R.int(2, 9);
      const decA = `${a1}.${a2}${a3}`;
      const ans = Number(((intA * b) / 100).toFixed(2));
      return {
        question: `다음을 계산하세요.\n$${decA} \\times ${b} =$ □`,
        answer: ans,
        solution: `$${intA} \\times ${b} = ${intA * b}$이고 소수 두 자리 수이므로 $${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  return {
    unit: 'w534',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w534',e)}}
