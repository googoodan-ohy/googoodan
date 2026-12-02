// ---- e405c
if(!CALLS['e405c']){CALLS['e405c']=1;try{
/**
 * drawVertMachineE405C(input)
 * - 소수 한 자리 수의 뺄셈 세로 연산 상자 도식(10쪽)을 그린다.
 * - 필드: top(위쪽 시작 수 문자열), op(가운데 연산 문자열, 예: "−0.3"), blank(아래쪽 빈칸 표시, 예: "□")
 * - 예시: { "top": "0.7", "op": "−0.1", "blank": "□" }
 */
function drawVertMachineE405C(input) {
  const top = String(input.top || '0.7');
  const op = String(input.op || '−0.1').replace(/-/g, '−');
  const blank = String(input.blank || '□');
  const W = 220, H = 175;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<text x="72" y="26" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${top}</text>`;
  s += `<path d="M 55 34 L 58 52 L 86 52 L 89 34" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<path d="M 72 32 L 72 47 M 66 41 L 72 48 L 78 41" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<rect x="30" y="52" width="160" height="52" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<text x="110" y="85" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${op}</text>`;
  s += `<path d="M 131 104 L 134 122 L 162 122 L 165 104" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<path d="M 148 106 L 148 121 M 142 115 L 148 122 L 154 115" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<rect x="122" y="128" width="52" height="36" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  if (blank && blank !== '□') {
    s += `<text x="148" y="152" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${blank}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawVertMachineE405C: drawVertMachineE405C
};

REGISTER((function (H) {
  const T = [];

  function f1(n) { return (n / 10).toFixed(1); }
  function f2(n) { return (n / 100).toFixed(2); }

  // 1. 1쪽 (1)~(12): 자릿수가 다른 소수의 덧셈 세로셈
  T.push({
    id: 'e405c01',
    name: '자릿수가 다른 소수의 덧셈 (세로셈)',
    pages: [1],
    level: 1,
    gen(R) {
      const order = R.int(0, 1); // 0: 한 자리 + 두 자리, 1: 두 자리 + 한 자리
      const a1 = R.int(3, 87); // 0.3 ~ 8.7
      let b2 = R.int(9, 971);
      if (b2 % 10 === 0) b2 += R.int(1, 9);
      const A = order === 0 ? a1 * 10 : b2;
      const B = order === 0 ? b2 : a1 * 10;
      const aStr = order === 0 ? f1(a1) : f2(b2);
      const bStr = order === 0 ? f2(b2) : f1(a1);
      const sum = A + B;
      const ans = Number(f2(sum));
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '+', a: aStr, b: bStr }
        },
        answer: ans,
        solution: `소수점의 자리를 맞추어 더하면 $${aStr}+${bStr}=${f2(sum)}$이다.`
      };
    }
  });

  // 2. 1쪽 (13)~(14): 자릿수가 다른 소수의 덧셈 빈칸 채우기
  T.push({
    id: 'e405c02',
    name: '자릿수가 다른 소수의 덧셈 (빈칸 2개)',
    pages: [1],
    level: 3,
    gen(R) {
      const pat = R.int(0, 1);
      let rows, kVal, nVal, aStr, bStr, sStr;
      if (pat === 0) {
        // (13)형: A.a1 + B.[㉠]b2 = [㉡].s1 s2
        const A = R.int(2, 7);
        const a1 = R.int(4, 9);
        const B = R.int(1, 9 - A - 1);
        const b1 = R.int(10 - a1, 9);
        const b2 = R.int(1, 9);
        const sum100 = (A * 10 + a1) * 10 + (B * 100 + b1 * 10 + b2);
        const S = Math.floor(sum100 / 100);
        const s1 = Math.floor((sum100 % 100) / 10);
        const s2 = sum100 % 10;
        kVal = b1;
        nVal = S;
        aStr = `${A}.${a1}`;
        bStr = `${B}.${b1}${b2}`;
        sStr = `${S}.${s1}${s2}`;
        rows = [
          [A, '.', a1, ''],
          [B, '.', '㉠', b2],
          ['㉡', '.', s1, s2]
        ];
      } else {
        // (14)형: A.a1 a2 + [㉠].b1 = S1 S2 . [㉡] s2
        const A = R.int(5, 9);
        const a1 = R.int(4, 9);
        const a2 = R.int(1, 9);
        const B = R.int(10 - A, 8);
        const b1 = R.int(10 - a1, 9);
        const sum100 = (A * 100 + a1 * 10 + a2) + (B * 10 + b1) * 10;
        const S = Math.floor(sum100 / 100);
        const s1 = Math.floor((sum100 % 100) / 10);
        const s2 = sum100 % 10;
        kVal = B;
        nVal = s1;
        aStr = `${A}.${a1}${a2}`;
        bStr = `${B}.${b1}`;
        sStr = `${S}.${s1}${s2}`;
        rows = [
          ['', A, '.', a1, a2],
          ['', '㉠', '.', b1, ''],
          [Math.floor(S / 10), S % 10, '.', '㉡', s2]
        ];
      }
      const correct = `㉠ $${kVal}$, ㉡ $${nVal}$`;
      const wrongs = [];
      for (const dk of [-1, 1, 2, -2]) {
        for (const dn of [-1, 1, 2]) {
          const wk = kVal + dk, wn = nVal + dn;
          if (wk >= 1 && wk <= 9 && wn >= 1 && wn <= 9) {
            wrongs.push(`㉠ $${wk}$, ㉡ $${wn}$`);
          }
        }
      }
      wrongs.push(`㉠ $${nVal}$, ㉡ $${kVal}$`);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `계산식에서 ㉠, ㉡에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: { mode: 'puzzleVert', op: '+', rows: rows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}+${bStr}=${sStr}$이므로 ㉠은 $${kVal}$, ㉡은 $${nVal}$이다.`
      };
    }
  });

  // 3. 2쪽 (1)~(12): 잘못된 곳을 찾아 바르게 계산하기 (자릿수가 다른 소수의 덧셈)
  T.push({
    id: 'e405c03',
    name: '자릿수가 다른 소수의 덧셈 (잘못된 계산 고치기)',
    pages: [2],
    level: 2,
    gen(R) {
      const mode = R.int(0, 1);
      let aStr, bStr, wrongStr, ansStr;
      if (mode === 0) {
        // 한 자리(A) + 두 자리(B), A를 오른쪽 끝에 맞춰 잘못 더함
        const a10 = R.int(12, 148); // 1.2 ~ 14.8
        let b100 = R.int(25, 584);
        if (b100 % 10 === 0) b100 += R.int(1, 9);
        aStr = f1(a10);
        bStr = f2(b100);
        wrongStr = f2(a10 + b100);
        ansStr = f2(a10 * 10 + b100);
      } else {
        // 두 자리(A) + 한 자리(B), B를 오른쪽 끝에 맞춰 잘못 더함
        let a100 = R.int(53, 648);
        if (a100 % 10 === 0) a100 += R.int(1, 9);
        const b10 = R.int(14, 157);
        aStr = f2(a100);
        bStr = f1(b10);
        wrongStr = f2(a100 + b10);
        ansStr = f2(a100 + b10 * 10);
      }
      return {
        question: `잘못된 계산을 보고 바르게 계산한 값을 구하세요.`,
        figure: {
          tool: 'drawDecWrongFixE146H',
          input: { op: '+', a: aStr, b: bStr, wrong: wrongStr }
        },
        answer: Number(ansStr),
        solution: `소수점의 자리를 맞추어 바르게 계산하면 $${aStr}+${bStr}=${ansStr}$이다.`
      };
    }
  });

  // 4. 3쪽 (1)~(4): 막대 그림을 보고 소수 한 자리 수의 뺄셈하기
  T.push({
    id: 'e405c04',
    name: '소수 한 자리 수의 뺄셈 (0.1의 개수와 막대 그림)',
    pages: [3],
    level: 1,
    gen(R) {
      const a = R.int(4, 9);
      const b = R.int(1, a - 1);
      const diff = a - b;
      const aStr = f1(a), bStr = f1(b), dStr = f1(diff);
      const correct = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${diff}$, ㉣ $${dStr}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${diff}$, ㉣ $${diff}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${a + b}$, ㉣ $${f1(a + b)}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${diff}$, ㉣ $${dStr}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${diff + 1}$, ㉣ $${f1(diff + 1)}$`,
        `㉠ $${a + 1}$, ㉡ $${b}$, ㉢ $${diff + 1}$, ㉣ $${f1(diff + 1)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: {
            mode: 'tenthUnit',
            op: '-',
            a: aStr,
            b: bStr,
            unitLabel: '0.1',
            b1: '㉠',
            b2: '㉡',
            b3: '㉢',
            b4: '㉣',
            bar: [a, b]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}$은 $0.1$이 $${a}$개, $${bStr}$은 $0.1$이 $${b}$개이므로 $${aStr}-${bStr}$은 $0.1$이 $${diff}$개인 $${dStr}$이다.`
      };
    }
  });

  // 5. 4, 6, 7, 9쪽 (1)~(12): 소수 한 자리 수의 뺄셈 (세로셈)
  T.push({
    id: 'e405c05',
    name: '소수 한 자리 수의 뺄셈 (세로셈)',
    pages: [4, 6, 7, 9],
    level: 1,
    gen(R) {
      const borrow = R.int(0, 1);
      let a, b;
      if (borrow === 0) {
        a = R.int(2, 9);
        b = R.int(1, a - 1);
      } else {
        a = R.int(11, 18);
        const a1 = a % 10;
        b = R.int(a1 + 1, 9);
      }
      const aStr = f1(a), bStr = f1(b), dStr = f1(a - b);
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '-', a: aStr, b: bStr }
        },
        answer: Number(dStr),
        solution: `소수점의 자리를 맞추어 빼면 $${aStr}-${bStr}=${dStr}$이다.`
      };
    }
  });

  // 6. 4, 6, 7, 9쪽 (13)~(14): 소수 한 자리 수의 뺄셈 빈칸 채우기
  T.push({
    id: 'e405c06',
    name: '소수 한 자리 수의 뺄셈 (빈칸 2개)',
    pages: [4, 6, 7, 9],
    level: 2,
    gen(R) {
      const pat = R.int(0, 3);
      let rows, kVal, nVal, aStr, bStr, dStr;
      if (pat === 0) {
        // 0.a1 - 0.[㉠] = [㉡].d1
        const a1 = R.int(3, 9);
        const b1 = R.int(1, a1 - 1);
        const d1 = a1 - b1;
        kVal = b1; nVal = 0;
        aStr = `0.${a1}`; bStr = `0.${b1}`; dStr = `0.${d1}`;
        rows = [[0, '.', a1], [0, '.', '㉠'], ['㉡', '.', d1]];
      } else if (pat === 1) {
        // [㉠].a1 - 0.b1 = 0.[㉡] (받아내림)
        const a1 = R.int(1, 7);
        const b1 = R.int(a1 + 1, 9);
        const d1 = 10 + a1 - b1;
        kVal = 1; nVal = d1;
        aStr = `1.${a1}`; bStr = `0.${b1}`; dStr = `0.${d1}`;
        rows = [['㉠', '.', a1], [0, '.', b1], [0, '.', '㉡']];
      } else if (pat === 2) {
        // 1.[㉠] - 0.b1 = [㉡].d1
        const a1 = R.int(1, 7);
        const b1 = R.int(a1 + 1, 9);
        const d1 = 10 + a1 - b1;
        kVal = a1; nVal = 0;
        aStr = `1.${a1}`; bStr = `0.${b1}`; dStr = `0.${d1}`;
        rows = [[1, '.', '㉠'], [0, '.', b1], ['㉡', '.', d1]];
      } else {
        // [㉠].a1 - 0.[㉡] = 0.d1
        const a1 = R.int(1, 7);
        const b1 = R.int(a1 + 1, 9);
        const d1 = 10 + a1 - b1;
        kVal = 1; nVal = b1;
        aStr = `1.${a1}`; bStr = `0.${b1}`; dStr = `0.${d1}`;
        rows = [['㉠', '.', a1], [0, '.', '㉡'], [0, '.', d1]];
      }
      const correct = `㉠ $${kVal}$, ㉡ $${nVal}$`;
      const wrongs = [];
      for (const dk of [0, 1, -1, 2]) {
        for (const dn of [1, -1, 2, -2]) {
          const wk = kVal + dk, wn = nVal + dn;
          if (wk >= 0 && wk <= 9 && wn >= 0 && wn <= 9 && !(dk === 0 && dn === 0)) {
            wrongs.push(`㉠ $${wk}$, ㉡ $${wn}$`);
          }
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `계산식에서 ㉠, ㉡에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: { mode: 'puzzleVert', op: '-', rows: rows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}-${bStr}=${dStr}$이므로 ㉠은 $${kVal}$, ㉡은 $${nVal}$이다.`
      };
    }
  });

  // 7. 5쪽 (1)~(10): 0.1의 개수로 소수 한 자리 수의 뺄셈하기
  T.push({
    id: 'e405c07',
    name: '소수 한 자리 수의 뺄셈 (0.1의 개수로 계산하기)',
    pages: [5],
    level: 2,
    gen(R) {
      const borrow = R.int(0, 1);
      let a, b;
      if (borrow === 0) {
        a = R.int(4, 9);
        b = R.int(1, a - 1);
      } else {
        a = R.int(12, 17);
        b = R.int((a % 10) + 1, 9);
      }
      const diff = a - b;
      const aStr = f1(a), bStr = f1(b), dStr = f1(diff);
      const correct = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${diff}$, ㉣ $${dStr}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${diff}$, ㉣ $${diff}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${a + b}$, ㉣ $${f1(a + b)}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${diff + 1}$, ㉣ $${f1(diff + 1)}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${diff}$, ㉣ $${dStr}$`,
        `㉠ $${a - 1}$, ㉡ $${b}$, ㉢ $${diff - 1}$, ㉣ $${f1(diff - 1)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `소수의 뺄셈을 하는 과정입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecCalcE144H',
          input: {
            mode: 'placeBreakdown',
            op: '-',
            a: Number(aStr),
            b: Number(bStr),
            unit: '0.1',
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}$은 $0.1$이 $${a}$개, $${bStr}$은 $0.1$이 $${b}$개이므로 빼면 $0.1$이 $${diff}$개인 $${dStr}$이 된다.`
      };
    }
  });

  // 8. 8쪽 (1)~(12): 화살표 흐름 도식으로 소수 한 자리 수의 뺄셈하기
  T.push({
    id: 'e405c08',
    name: '소수 한 자리 수의 뺄셈 (가로 화살표 도식)',
    pages: [8],
    level: 1,
    gen(R) {
      const borrow = R.int(0, 1);
      let a, b;
      if (borrow === 0) {
        a = R.int(4, 9);
        b = R.int(1, a - 1);
      } else {
        a = R.int(11, 18);
        b = R.int((a % 10) + 1, 9);
      }
      const aStr = f1(a), bStr = f1(b), dStr = f1(a - b);
      const color = R.pick(['초록', '파랑', '주황', '보라']);
      return {
        question: `빈칸에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecDiagramE143H',
          input: { mode: 'flow', start: aStr, op: `− ${bStr}`, blank: '□', color: color }
        },
        answer: Number(dStr),
        solution: `$${aStr}-${bStr}=${dStr}$이다.`
      };
    }
  });

  // 9. 10쪽 (1)~(10): 세로 연산 상자로 소수 한 자리 수의 뺄셈하기
  T.push({
    id: 'e405c09',
    name: '소수 한 자리 수의 뺄셈 (세로 연산 상자)',
    pages: [10],
    level: 1,
    gen(R) {
      const borrow = R.int(0, 1);
      let a, b;
      if (borrow === 0) {
        a = R.int(4, 9);
        b = R.int(1, a - 1);
      } else {
        a = R.int(11, 17);
        b = R.int((a % 10) + 1, 9);
      }
      const aStr = f1(a), bStr = f1(b), dStr = f1(a - b);
      return {
        question: `□ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawVertMachineE405C',
          input: { top: aStr, op: `−${bStr}`, blank: '□' }
        },
        answer: Number(dStr),
        solution: `$${aStr}$에서 $${bStr}$을 빼면 $${aStr}-${bStr}=${dStr}$이다.`
      };
    }
  });

  // 10. 11쪽 (1)~(4): 받아내림이 없는 소수 두 자리 수의 뺄셈 자릿값 세로셈
  T.push({
    id: 'e405c10',
    name: '소수 두 자리 수의 뺄셈 (자릿값 빈칸 채우기 - 받아내림 없음)',
    pages: [11],
    level: 1,
    gen(R) {
      const a1 = R.int(4, 9), a2 = R.int(3, 9);
      const b1 = R.int(1, a1 - 1), b2 = R.int(1, a2 - 1);
      const d1 = a1 - b1, d2 = a2 - b2;
      const aStr = `0.${a1}${a2}`, bStr = `0.${b1}${b2}`, dStr = `0.${d1}${d2}`;
      const correct = `㉠ $0$, ㉡ $${d1}$, ㉢ $${d2}$`;
      const wrongs = [
        `㉠ $0$, ㉡ $${d2}$, ㉢ $${d1}$`,
        `㉠ $1$, ㉡ $${d1}$, ㉢ $${d2}$`,
        `㉠ $0$, ㉡ $${d1 + 1}$, ㉢ $${d2}$`,
        `㉠ $0$, ㉡ $${d1}$, ㉢ $${d2 + 1}$`,
        `㉠ $0$, ㉡ $${d1 - 1 >= 0 ? d1 - 1 : d1 + 2}$, ㉢ $${d2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `계산식에서 ㉠, ㉡, ㉢에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: {
            mode: 'puzzleVert',
            op: '-',
            rows: [
              [0, '.', a1, a2],
              [0, '.', b1, b2],
              ['㉠', '.', '㉡', '㉢']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `같은 자리 숫자끼리 빼면 $${aStr}-${bStr}=${dStr}$이므로 ㉠은 $0$, ㉡은 $${d1}$, ㉢은 $${d2}$이다.`
      };
    }
  });

  // 11. 11쪽 (5)~(8): 받아내림이 있는 소수 두 자리 수의 뺄셈 자릿값 세로셈
  T.push({
    id: 'e405c11',
    name: '소수 두 자리 수의 뺄셈 (받아내림 표시와 빈칸 채우기)',
    pages: [11],
    level: 2,
    gen(R) {
      const a1 = R.int(5, 9), a2 = R.int(1, 7);
      const b1 = R.int(1, a1 - 1), b2 = R.int(a2 + 1, 9);
      const top1 = a1 - 1;
      const d1 = top1 - b1, d2 = 10 + a2 - b2;
      const aStr = `0.${a1}${a2}`, bStr = `0.${b1}${b2}`, dStr = `0.${d1}${d2}`;
      const correct = `㉠ $${top1}$, ㉡ $10$, ㉢ $0$, ㉣ $${d1}$, ㉤ $${d2}$`;
      const wrongs = [
        `㉠ $${a1}$, ㉡ $10$, ㉢ $0$, ㉣ $${d1 + 1}$, ㉤ $${d2}$`,
        `㉠ $${top1}$, ㉡ $1$, ㉢ $0$, ㉣ $${d1}$, ㉤ $${d2}$`,
        `㉠ $${top1}$, ㉡ $10$, ㉢ $0$, ㉣ $${d2}$, ㉤ $${d1}$`,
        `㉠ $${top1}$, ㉡ $10$, ㉢ $1$, ㉣ $${d1}$, ㉤ $${d2}$`,
        `㉠ $${top1}$, ㉡ $10$, ㉢ $0$, ㉣ $${d1}$, ㉤ $${b2 - a2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `받아내림하여 소수의 뺄셈을 하는 과정입니다. ㉠~㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: {
            mode: 'placeVert',
            op: '-',
            a: [0, a1, a2],
            b: [0, b1, b2],
            topMarks: ['', '㉠', '㉡'],
            slashA1: true,
            res: ['㉢', '㉣', '㉤']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `소수 첫째 자리에서 받아내림하면 위쪽 빈칸은 ㉠ $${top1}$, ㉡ $10$이고, $${aStr}-${bStr}=${dStr}$이므로 ㉢ $0$, ㉣ $${d1}$, ㉤ $${d2}$이다.`
      };
    }
  });

  // 12. 12, 14쪽 (1)~(12): 소수 두 자리 수의 뺄셈 (세로셈)
  T.push({
    id: 'e405c12',
    name: '소수 두 자리 수의 뺄셈 (세로셈)',
    pages: [12, 14],
    level: 1,
    gen(R) {
      const borrow = R.int(0, 1);
      let a1, a2, b1, b2;
      if (borrow === 0) {
        a1 = R.int(2, 9);
        a2 = R.int(2, 9);
        b1 = R.int(0, a1 - 1);
        b2 = R.int(1, a2 - 1);
      } else {
        a1 = R.int(3, 9);
        a2 = R.int(1, 7);
        b1 = R.int(0, a1 - 2);
        b2 = R.int(a2 + 1, 9);
      }
      const A = a1 * 10 + a2, B = b1 * 10 + b2;
      const aStr = f2(A), bStr = f2(B), dStr = f2(A - B);
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '-', a: aStr, b: bStr }
        },
        answer: Number(dStr),
        solution: `소수점의 자리를 맞추어 빼면 $${aStr}-${bStr}=${dStr}$이다.`
      };
    }
  });

  // 13. 12, 14쪽 (13)~(14): 소수 두 자리 수의 뺄셈 빈칸 채우기
  T.push({
    id: 'e405c13',
    name: '소수 두 자리 수의 뺄셈 (빈칸 2개)',
    pages: [12, 14],
    level: 3,
    gen(R) {
      const pat = R.int(0, 3);
      let rows, kVal, nVal, aStr, bStr, dStr;
      if (pat === 0) {
        // 12쪽 (13): 0.a1[㉠] - 0.b1 b2 = 0.[㉡]d2 (받아내림 없음)
        const a1 = R.int(4, 9), b1 = R.int(1, a1 - 1);
        const b2 = R.int(1, 6), d2 = R.int(1, 9 - b2);
        const a2 = b2 + d2, d1 = a1 - b1;
        kVal = a2; nVal = d1;
        aStr = `0.${a1}${a2}`; bStr = `0.${b1}${b2}`; dStr = `0.${d1}${d2}`;
        rows = [[0, '.', a1, '㉠'], [0, '.', b1, b2], [0, '.', '㉡', d2]];
      } else if (pat === 1) {
        // 12쪽 (14): 0.a1 a2 - 0.[㉠]b2 = 0.d1[㉡] (받아내림 있음)
        const a1 = R.int(5, 9), a2 = R.int(1, 7);
        const b1 = R.int(1, a1 - 2), b2 = R.int(a2 + 1, 9);
        const d1 = a1 - 1 - b1, d2 = 10 + a2 - b2;
        kVal = b1; nVal = d2;
        aStr = `0.${a1}${a2}`; bStr = `0.${b1}${b2}`; dStr = `0.${d1}${d2}`;
        rows = [[0, '.', a1, a2], [0, '.', '㉠', b2], [0, '.', d1, '㉡']];
      } else if (pat === 2) {
        // 14쪽 (13): 0.a1 a2 - 0.[㉠]b2 = 0.d1[㉡] (받아내림 없음)
        const a1 = R.int(4, 9), a2 = R.int(3, 9);
        const b1 = R.int(1, a1 - 1), b2 = R.int(1, a2 - 1);
        const d1 = a1 - b1, d2 = a2 - b2;
        kVal = b1; nVal = d2;
        aStr = `0.${a1}${a2}`; bStr = `0.${b1}${b2}`; dStr = `0.${d1}${d2}`;
        rows = [[0, '.', a1, a2], [0, '.', '㉠', b2], [0, '.', d1, '㉡']];
      } else {
        // 14쪽 (14): 0.a1[㉠] - 0.b1 b2 = 0.[㉡]d2 (받아내림 있음)
        const a1 = R.int(5, 9), b1 = R.int(1, a1 - 1);
        const a2 = R.int(1, 6), b2 = R.int(a2 + 1, 9);
        const d1 = a1 - 1 - b1, d2 = 10 + a2 - b2;
        kVal = a2; nVal = d1;
        aStr = `0.${a1}${a2}`; bStr = `0.${b1}${b2}`; dStr = `0.${d1}${d2}`;
        rows = [[0, '.', a1, '㉠'], [0, '.', b1, b2], [0, '.', '㉡', d2]];
      }
      const correct = `㉠ $${kVal}$, ㉡ $${nVal}$`;
      const wrongs = [];
      for (const dk of [-1, 1, 2, -2]) {
        for (const dn of [-1, 1, 2, 0]) {
          const wk = kVal + dk, wn = nVal + dn;
          if (wk >= 0 && wk <= 9 && wn >= 0 && wn <= 9 && !(dk === 0 && dn === 0)) {
            wrongs.push(`㉠ $${wk}$, ㉡ $${wn}$`);
          }
        }
      }
      wrongs.push(`㉠ $${nVal}$, ㉡ $${kVal}$`);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `계산식에서 ㉠, ㉡에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: { mode: 'puzzleVert', op: '-', rows: rows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}-${bStr}=${dStr}$이므로 ㉠은 $${kVal}$, ㉡은 $${nVal}$이다.`
      };
    }
  });

  // 14. 13쪽 (1)~(10): 0.01의 개수로 소수 두 자리 수의 뺄셈하기
  T.push({
    id: 'e405c14',
    name: '소수 두 자리 수의 뺄셈 (0.01의 개수로 계산하기)',
    pages: [13],
    level: 2,
    gen(R) {
      const borrow = R.int(0, 1);
      let a1, a2, b1, b2;
      if (borrow === 0) {
        a1 = R.int(4, 9); a2 = R.int(3, 9);
        b1 = R.int(1, a1 - 1); b2 = R.int(1, a2 - 1);
      } else {
        a1 = R.int(4, 9); a2 = R.int(1, 7);
        b1 = R.int(1, a1 - 2); b2 = R.int(a2 + 1, 9);
      }
      const A = a1 * 10 + a2, B = b1 * 10 + b2;
      const diff = A - B;
      const aStr = f2(A), bStr = f2(B), dStr = f2(diff);
      const correct = `㉠ $${A}$, ㉡ $${B}$, ㉢ $${diff}$, ㉣ $${dStr}$`;
      const wrongs = [
        `㉠ $${A}$, ㉡ $${B}$, ㉢ $${diff}$, ㉣ $${f1(diff)}$`,
        `㉠ $${A}$, ㉡ $${B}$, ㉢ $${diff + 10}$, ㉣ $${f2(diff + 10)}$`,
        `㉠ $${A}$, ㉡ $${B}$, ㉢ $${diff + 1}$, ㉣ $${f2(diff + 1)}$`,
        `㉠ $${B}$, ㉡ $${A}$, ㉢ $${diff}$, ㉣ $${dStr}$`,
        `㉠ $${A}$, ㉡ $${B}$, ㉢ $${A + B}$, ㉣ $${f2(A + B)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `소수 두 자리 수의 뺄셈을 하는 과정입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecCalcE144H',
          input: {
            mode: 'placeBreakdown',
            op: '-',
            a: Number(aStr),
            b: Number(bStr),
            unit: '0.01',
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}$은 $0.01$이 $${A}$개, $${bStr}$은 $0.01$이 $${B}$개이므로 빼면 $0.01$이 $${diff}$개인 $${dStr}$이 된다.`
      };
    }
  });

    T.forEach((t) => { if (t.id === 'e405c04') { const g = t.gen; t.gen = (R) => { const r = g(R), b = r.figure.input.bar; r.figure.input.bar = [b[0] - b[1], b[1]]; return r; }; } });
  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e405c11'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e405c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e405c',e)}}
