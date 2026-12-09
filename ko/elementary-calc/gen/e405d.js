// ---- e405d
if(!CALLS['e405d']){CALLS['e405d']=1;try{
/**
 * drawChuteDecE405D(input) : 위에서 수가 들어가 가운데 상자의 연산을 거쳐 아래 빈칸으로 나오는 깔때기 모양 연산 도식을 그린다.
 * 필드: top(위쪽 수 문자열), op(연산 문자열, 예: '− 0.17'), bot(아래쪽 빈칸 표시, 기본 '□')
 * 예시: { "top": "0.48", "op": "− 0.17", "bot": "□" }
 */
function drawChuteDecE405D(input) {
  const top = String(input.top ?? '');
  const op = String(input.op ?? '').replace(/-/g, '−');
  const bot = String(input.bot ?? '□');
  const W = 240, H = 188;
  const s = [];
  s.push(`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`);
  s.push(`<text x="78" y="28" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${top}</text>`);
  s.push(`<path d="M 30 62 L 60 62 L 54 42 M 96 62 L 102 42 M 96 62 L 204 62 Q 214 62 214 72 L 214 106 Q 214 116 204 116 L 180 116 L 186 136 M 138 136 L 144 116 M 144 116 L 30 116 Q 20 116 20 106 L 20 72 Q 20 62 30 62 Z" fill="#D9F0E9" stroke="none"/>`);
  s.push(`<path d="M 54 42 L 60 62 L 30 62 Q 20 62 20 72 L 20 106 Q 20 116 30 116 L 144 116 L 138 136 M 186 136 L 180 116 L 204 116 Q 214 116 214 106 L 214 72 Q 214 62 204 62 L 96 62 L 102 42" fill="none" stroke="#176E5C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
  s.push(`<line x1="78" y1="36" x2="78" y2="54" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>`);
  s.push(`<polyline points="71,48 78,56 85,48" fill="none" stroke="#ED764B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
  s.push(`<text x="117" y="95" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${op}</text>`);
  s.push(`<line x1="162" y1="118" x2="162" y2="136" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>`);
  s.push(`<polyline points="155,130 162,138 169,130" fill="none" stroke="#ED764B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
  s.push(`<rect x="130" y="144" width="64" height="34" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`);
  if (bot && bot !== '□') {
    s.push(`<text x="162" y="167" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A">${bot}</text>`);
  }
  s.push(`</svg>`);
  return s.join('');
}

const NEW_TOOLS = {
  drawChuteDecE405D: drawChuteDecE405D
};

REGISTER((function (H) {
  const T = [];

  function f2(n) {
    return (n / 100).toFixed(2);
  }
  function f1(n) {
    return (n / 10).toFixed(1);
  }
  function dec(n) {
    return Number((n / 100).toFixed(2));
  }
  function pairChoices(R, a, b, maxA = 9, maxB = 9, minA = 1, minB = 1) {
    const correct = `㉠ $${a}$, ㉡ $${b}$`;
    const cand = [
      [a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1],
      [b, a], [a + 1, b + 1], [a - 1, b - 1], [a + 1, b - 1],
      [a - 1, b + 1], [a + 2, b], [a, b + 2], [a - 2, b], [a, b - 2]
    ];
    const wrongs = [];
    for (const [x, y] of cand) {
      if (x >= minA && x <= maxA && y >= minB && y <= maxB && !(x === a && y === b)) {
        wrongs.push(`㉠ $${x}$, ㉡ $${y}$`);
      }
    }
    for (let x = minA; x <= maxA && wrongs.length < 8; x++) {
      for (let y = minB; y <= maxB && wrongs.length < 8; y++) {
        if (x !== a || y !== b) wrongs.push(`㉠ $${x}$, ㉡ $${y}$`);
      }
    }
    return H.choices(R, correct, wrongs);
  }

  // 1. 1보다 작은 소수 두 자리 수의 뺄셈 (세로셈) - p.1, 3
  T.push({
    id: 'e405d01',
    name: '1보다 작은 소수 두 자리 수의 뺄셈 (세로셈)',
    pages: [1, 3],
    level: 1,
    gen(R) {
      const borrow = R.int(0, 1) === 1;
      let a1, a2, b1, b2;
      if (!borrow) {
        a1 = R.int(2, 9);
        b1 = R.int(1, a1);
        a2 = R.int(2, 9);
        b2 = R.int(1, a2);
        if (a1 === b1 && a2 === b2) a2 = Math.min(9, a2 + 1);
      } else {
        a1 = R.int(3, 9);
        b1 = R.int(0, a1 - 1);
        a2 = R.int(1, 8);
        b2 = R.int(a2 + 1, 9);
        if (b1 === 0 && a1 - 1 === 0) a1 = 4;
      }
      const A = a1 * 10 + a2;
      const B = b1 * 10 + b2;
      const C = A - B;
      const aStr = f2(A);
      const bStr = f2(B);
      const ans = dec(C);
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '-', a: aStr, b: bStr }
        },
        answer: ans,
        solution: `$${aStr}-${bStr}=${ans}$이다.`
      };
    }
  });

  // 2. 1보다 작은 소수 두 자리 수의 뺄셈 세로셈 빈칸 채우기 - p.1, 3
  T.push({
    id: 'e405d02',
    name: '1보다 작은 소수 두 자리 수의 뺄셈 세로셈 빈칸 채우기',
    pages: [1, 3],
    level: 3,
    gen(R) {
      const pat = R.int(0, 2);
      let a1, a2, b1, b2;
      a1 = R.int(3, 9);
      b1 = R.int(1, a1 - 1);
      if (R.int(0, 1) === 0) {
        a2 = R.int(2, 9);
        b2 = R.int(1, a2 - 1);
      } else {
        if (a1 - b1 < 2) a1 = Math.min(9, b1 + 2);
        a2 = R.int(1, 7);
        b2 = R.int(a2 + 1, 9);
      }
      const A = a1 * 10 + a2;
      const B = b1 * 10 + b2;
      const C = A - B;
      const c1 = Math.floor(C / 10);
      const c2 = C % 10;

      let rows, g, n;
      if (pat === 0) {
        g = a1; n = b2;
        rows = [
          [0, '.', '㉠', a2],
          [0, '.', b1, '㉡'],
          [0, '.', c1, c2]
        ];
      } else if (pat === 1) {
        g = b2; n = c1;
        rows = [
          [0, '.', a1, a2],
          [0, '.', b1, '㉠'],
          [0, '.', '㉡', c2]
        ];
      } else {
        g = b1; n = c2;
        rows = [
          [0, '.', a1, a2],
          [0, '.', '㉠', b2],
          [0, '.', c1, '㉡']
        ];
      }
      const ch = pairChoices(R, g, n, 9, 9, 0, 0);
      return {
        question: `㉠과 ㉡에 들어갈 수를 차례로 바르게 짝 지은 보기를 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: { mode: 'puzzleVert', op: '-', rows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${f2(A)}-${f2(B)}=${dec(C)}$이므로 ㉠은 $${g}$, ㉡은 $${n}$이다.`
      };
    }
  });

  // 3. 1보다 작은 소수 두 자리 수의 뺄셈 (화살표 연산) - p.2
  T.push({
    id: 'e405d03',
    name: '1보다 작은 소수 두 자리 수의 뺄셈 (화살표 연산)',
    pages: [2],
    level: 2,
    gen(R) {
      const borrow = R.int(0, 1) === 1;
      let a1, a2, b1, b2;
      if (!borrow) {
        a1 = R.int(3, 9);
        b1 = R.int(1, a1 - 1);
        a2 = R.int(3, 9);
        b2 = R.int(1, a2 - 1);
      } else {
        a1 = R.int(4, 9);
        b1 = R.int(0, a1 - 2);
        a2 = R.int(1, 7);
        b2 = R.int(a2 + 1, 9);
      }
      const A = a1 * 10 + a2;
      const B = b1 * 10 + b2;
      const C = A - B;
      const aStr = f2(A);
      const bStr = f2(B);
      const ans = dec(C);
      const color = R.pick(['초록', '노랑', '파랑', '분홍']);
      return {
        question: `□ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecDiagramE143H',
          input: { mode: 'flow', start: aStr, op: `- ${bStr}`, blank: '□', color }
        },
        answer: ans,
        solution: `$${aStr}-${bStr}=${ans}$이다.`
      };
    }
  });

  // 4. 1보다 작은 소수 두 자리 수의 뺄셈 (깔때기 상자) - p.4
  T.push({
    id: 'e405d04',
    name: '1보다 작은 소수 두 자리 수의 뺄셈 (연산 상자)',
    pages: [4],
    level: 2,
    gen(R) {
      const borrow = R.int(0, 1) === 1;
      let a1, a2, b1, b2;
      if (!borrow) {
        a1 = R.int(4, 9);
        b1 = R.int(1, a1 - 1);
        a2 = R.int(3, 9);
        b2 = R.int(1, a2 - 1);
      } else {
        a1 = R.int(4, 9);
        b1 = R.int(1, a1 - 2);
        a2 = R.int(1, 7);
        b2 = R.int(a2 + 1, 9);
      }
      const A = a1 * 10 + a2;
      const B = b1 * 10 + b2;
      const C = A - B;
      const aStr = f2(A);
      const bStr = f2(B);
      const ans = dec(C);
      return {
        question: `□ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawChuteDecE405D',
          input: { top: aStr, op: `− ${bStr}`, bot: '□' }
        },
        answer: ans,
        solution: `$${aStr}-${bStr}=${ans}$이다.`
      };
    }
  });

  // 5. 1보다 큰 소수 두 자리 수의 뺄셈 (받아내림 표시 세로셈) - p.5
  T.push({
    id: 'e405d05',
    name: '1보다 큰 소수 두 자리 수의 뺄셈 (받아내림 과정)',
    pages: [5],
    level: 2,
    gen(R) {
      const sub = R.int(0, 2);
      let a0, a1, a2, b0, b1, b2, borrows, top1, top2;
      if (sub === 0) {
        // 소수 둘째 자리에서만 받아내림: 예 5.73 - 1.58
        a0 = R.int(3, 8);
        b0 = R.int(1, a0 - 1);
        a1 = R.int(3, 8);
        b1 = R.int(1, a1 - 1);
        a2 = R.int(1, 7);
        b2 = R.int(a2 + 1, 9);
        top1 = a1 - 1;
        top2 = 10;
        borrows = ['', String(top1), String(top2)];
      } else if (sub === 1) {
        // 소수 첫째 자리에서만 받아내림: 예 7.48 - 5.65
        a0 = R.int(3, 8);
        b0 = R.int(1, a0 - 1);
        a1 = R.int(1, 7);
        b1 = R.int(a1 + 1, 9);
        a2 = R.int(3, 9);
        b2 = R.int(1, a2 - 1);
        top1 = a0 - 1;
        top2 = 10;
        borrows = [String(top1), String(top2), ''];
      } else {
        // 두 번 받아내림: 예 6.35 - 1.67
        a0 = R.int(3, 8);
        b0 = R.int(1, a0 - 1);
        a1 = R.int(2, 6);
        b1 = R.int(a1, 9);
        a2 = R.int(1, 7);
        b2 = R.int(a2 + 1, 9);
        top1 = a0 - 1;
        top2 = 10 + a1 - 1;
        borrows = [String(top1), String(top2), '10'];
      }
      const A = a0 * 100 + a1 * 10 + a2;
      const B = b0 * 100 + b1 * 10 + b2;
      const C = A - B;
      const aStr = f2(A);
      const bStr = f2(B);
      const ans = dec(C);
      return {
        question: `세로셈을 보고 계산 결과를 쓰세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '-', a: aStr, b: bStr, borrows }
        },
        answer: ans,
        solution: `소수점의 자리를 맞추어 빼면 $${aStr}-${bStr}=${ans}$이다.`
      };
    }
  });

  // 6. 1보다 큰 소수 두 자리 수의 뺄셈 (세로셈) - p.6, 8, 9
  T.push({
    id: 'e405d06',
    name: '1보다 큰 소수 두 자리 수의 뺄셈 (세로셈)',
    pages: [6, 8, 9],
    level: 2,
    gen(R) {
      const isTwoDigitInt = R.int(1, 5) === 1;
      const a0 = isTwoDigitInt ? R.int(10, 15) : R.int(2, 9);
      const b0 = R.int(1, Math.min(9, a0 - 1));
      const a1 = R.int(0, 9);
      const a2 = R.int(1, 9);
      let b1 = R.int(1, 9);
      let b2 = R.int(1, 9);
      if (a0 === b0 && a1 * 10 + a2 <= b1 * 10 + b2) {
        b1 = Math.max(1, a1 - 1);
      }
      const A = a0 * 100 + a1 * 10 + a2;
      const B = b0 * 100 + b1 * 10 + b2;
      const C = A - B;
      const aStr = f2(A);
      const bStr = f2(B);
      const ans = dec(C);
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '-', a: aStr, b: bStr }
        },
        answer: ans,
        solution: `$${aStr}-${bStr}=${ans}$이다.`
      };
    }
  });

  // 7. 1보다 큰 소수 두 자리 수의 뺄셈 세로셈 빈칸 채우기 - p.6, 8, 9
  T.push({
    id: 'e405d07',
    name: '1보다 큰 소수 두 자리 수의 뺄셈 세로셈 빈칸 채우기',
    pages: [6, 8, 9],
    level: 3,
    gen(R) {
      const pat = R.int(0, 3);
      const a0 = R.int(4, 9);
      const b0 = R.int(1, a0 - 2);
      const a1 = R.int(2, 8);
      const a2 = R.int(1, 8);
      const b1 = R.int(1, 8);
      let b2 = R.int(1, 9);
      if (b2 === a2) b2 = (b2 % 9) + 1;

      const A = a0 * 100 + a1 * 10 + a2;
      const B = b0 * 100 + b1 * 10 + b2;
      const C = A - B;
      const c0 = Math.floor(C / 100);
      const c1 = Math.floor((C % 100) / 10);
      const c2 = C % 10;

      let rows, g, n;
      if (pat === 0) {
        g = a2; n = c1;
        rows = [
          [a0, '.', a1, '㉠'],
          [b0, '.', b1, b2],
          [c0, '.', '㉡', c2]
        ];
      } else if (pat === 1) {
        g = b1; n = c2;
        rows = [
          [a0, '.', a1, a2],
          [b0, '.', '㉠', b2],
          [c0, '.', c1, '㉡']
        ];
      } else if (pat === 2) {
        g = b2; n = c0;
        rows = [
          [a0, '.', a1, a2],
          [b0, '.', b1, '㉠'],
          ['㉡', '.', c1, c2]
        ];
      } else {
        g = a0; n = c1;
        rows = [
          ['㉠', '.', a1, a2],
          [b0, '.', b1, b2],
          [c0, '.', '㉡', c2]
        ];
      }
      const ch = pairChoices(R, g, n, 9, 9, 0, 0);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: { mode: 'puzzleVert', op: '-', rows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${f2(A)}-${f2(B)}=${dec(C)}$이므로 ㉠은 $${g}$, ㉡은 $${n}$이다.`
      };
    }
  });

  // 8. 0.01의 개수로 1보다 큰 소수 두 자리 수의 뺄셈하기 - p.7
  T.push({
    id: 'e405d08',
    name: '0.01의 개수로 1보다 큰 소수 두 자리 수의 뺄셈하기',
    pages: [7],
    level: 2,
    gen(R) {
      const a0 = R.int(2, 9);
      const b0 = R.int(1, a0 - 1);
      const a1 = R.int(2, 8);
      const a2 = R.int(1, 9);
      const b1 = R.int(1, 9);
      const b2 = R.int(1, 9);
      const A = a0 * 100 + a1 * 10 + a2;
      const B = b0 * 100 + b1 * 10 + b2;
      const C = A - B;
      const aStr = f2(A);
      const bStr = f2(B);
      const cStr = f2(C);
      const ask = R.int(0, 1);

      if (ask === 0) {
        const blanks = [String(A), String(B), '㉠', '㉡'];
        const correct = `㉠ $${C}$, ㉡ $${cStr}$`;
        const wrongs = [
          `㉠ $${C + 10}$, ㉡ $${f2(C + 10)}$`,
          `㉠ $${C - 10}$, ㉡ $${f2(C - 10)}$`,
          `㉠ $${C}$, ㉡ $${(C / 10).toFixed(1)}$`,
          `㉠ $${C + 1}$, ㉡ $${f2(C + 1)}$`,
          `㉠ $${C - 1}$, ㉡ $${f2(C - 1)}$`,
          `㉠ $${A + B}$, ㉡ $${f2(A + B)}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDecVertE143H',
            input: { mode: 'unitSplit', op: '-', a: aStr, b: bStr, unit: '0.01', blanks }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${aStr}$은 $0.01$이 $${A}$개, $${bStr}$은 $0.01$이 $${B}$개이므로 빼면 $0.01$이 $${C}$개이다. 따라서 ㉠은 $${C}$, ㉡은 $${cStr}$이다.`
        };
      } else {
        const blanks = ['㉠', '㉡', String(C), cStr];
        const correct = `㉠ $${A}$, ㉡ $${B}$`;
        const wrongs = [
          `㉠ $${B}$, ㉡ $${A}$`,
          `㉠ $${A + 10}$, ㉡ $${B}$`,
          `㉠ $${A}$, ㉡ $${B + 10}$`,
          `㉠ $${A - 10}$, ㉡ $${B}$`,
          `㉠ $${A}$, ㉡ $${B - 10}$`,
          `㉠ $${A + 1}$, ㉡ $${B - 1}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDecVertE143H',
            input: { mode: 'unitSplit', op: '-', a: aStr, b: bStr, unit: '0.01', blanks }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${aStr}$은 $0.01$이 $${A}$개이고, $${bStr}$은 $0.01$이 $${B}$개이므로 ㉠은 $${A}$, ㉡은 $${B}$이다.`
        };
      }
    }
  });

  // 9. 1보다 큰 소수 두 자리 수의 뺄셈 (화살표 연산) - p.10
  T.push({
    id: 'e405d09',
    name: '1보다 큰 소수 두 자리 수의 뺄셈 (화살표 연산)',
    pages: [10],
    level: 2,
    gen(R) {
      const a0 = R.int(3, 12);
      const b0 = R.int(1, Math.min(9, a0 - 1));
      const a1 = R.int(1, 8);
      const a2 = R.int(1, 9);
      const b1 = R.int(2, 9);
      const b2 = R.int(1, 9);
      const A = a0 * 100 + a1 * 10 + a2;
      const B = b0 * 100 + b1 * 10 + b2;
      const C = A - B;
      const aStr = f2(A);
      const bStr = f2(B);
      const ans = dec(C);
      const color = R.pick(['초록', '노랑', '파랑', '분홍']);
      return {
        question: `□ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecDiagramE143H',
          input: { mode: 'flow', start: aStr, op: `- ${bStr}`, blank: '□', color }
        },
        answer: ans,
        solution: `$${aStr}-${bStr}=${ans}$이다.`
      };
    }
  });

  // 10. 자릿수가 다른 소수의 뺄셈 (받아내림 표시 세로셈) - p.11
  T.push({
    id: 'e405d10',
    name: '자릿수가 다른 소수의 뺄셈 (받아내림 과정)',
    pages: [11],
    level: 2,
    gen(R) {
      const sub = R.int(0, 1);
      if (sub === 0) {
        // 소수 한 자리 수 - 소수 두 자리 수: 예 2.9 - 1.71, 6.5 - 4.95
        const twoBorrow = R.int(0, 1) === 1;
        const a0 = R.int(2, 9);
        const b0 = R.int(1, a0 - 1);
        let a1, b1;
        if (!twoBorrow) {
          a1 = R.int(3, 9);
          b1 = R.int(1, a1 - 1);
        } else {
          a1 = R.int(1, 7);
          b1 = R.int(a1, 9);
        }
        const b2 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10;
        const B = b0 * 100 + b1 * 10 + b2;
        const C = A - B;
        const aStr = f1(a0 * 10 + a1);
        const bStr = f2(B);
        const ans = dec(C);
        const borrows = !twoBorrow
          ? ['', String(a1 - 1), '10']
          : [String(a0 - 1), String(10 + a1 - 1), '10'];
        return {
          question: `세로셈을 보고 계산 결과를 쓰세요.`,
          figure: {
            tool: 'drawDecVertCalcE142H',
            input: { mode: 'vert', op: '-', a: aStr, b: bStr, borrows }
          },
          answer: ans,
          solution: `$${aStr}$을 $${f2(A)}$으로 생각하여 계산하면 $${aStr}-${bStr}=${ans}$이다.`
        };
      } else {
        // 소수 두 자리 수 - 소수 한 자리 수: 예 5.27 - 2.9, 7.05 - 6.5
        const borrow = R.int(0, 1) === 1;
        const a0 = R.int(3, 9);
        const b0 = R.int(1, a0 - 1);
        let a1, b1;
        if (borrow) {
          a1 = R.int(0, 6);
          b1 = R.int(a1 + 1, 9);
        } else {
          a1 = R.int(3, 9);
          b1 = R.int(1, a1 - 1);
        }
        const a2 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10 + a2;
        const B = b0 * 100 + b1 * 10;
        const C = A - B;
        const aStr = f2(A);
        const bStr = f1(b0 * 10 + b1);
        const ans = dec(C);
        const borrows = borrow ? [String(a0 - 1), '10', ''] : undefined;
        return {
          question: `세로셈을 보고 계산 결과를 쓰세요.`,
          figure: {
            tool: 'drawDecVertCalcE142H',
            input: { mode: 'vert', op: '-', a: aStr, b: bStr, borrows }
          },
          answer: ans,
          solution: `소수점의 자리를 맞추어 계산하면 $${aStr}-${bStr}=${ans}$이다.`
        };
      }
    }
  });

  // 11. 자릿수가 다른 소수의 뺄셈 (세로셈) - p.12, 13, 15
  T.push({
    id: 'e405d11',
    name: '자릿수가 다른 소수의 뺄셈 (세로셈)',
    pages: [12, 13, 15],
    level: 2,
    gen(R) {
      const sub = R.int(0, 1);
      const isTwoDigitInt = R.int(1, 6) === 1;
      const a0 = isTwoDigitInt ? R.int(10, 16) : R.int(1, 9);
      const b0 = R.int(0, Math.min(9, a0 - 1));
      if (sub === 0) {
        // 소수 한 자리 - 소수 두 자리
        const a1 = R.int(1, 9);
        let b1 = R.int(1, 9);
        const b2 = R.int(1, 9);
        if (a0 === b0 && b1 >= a1) b1 = Math.max(1, a1 - 1);
        const A = a0 * 100 + a1 * 10;
        const B = b0 * 100 + b1 * 10 + b2;
        const C = A - B;
        const aStr = f1(a0 * 10 + a1);
        const bStr = f2(B);
        const ans = dec(C);
        return {
          question: `다음을 계산하세요.`,
          figure: {
            tool: 'drawDecVertCalcE142H',
            input: { mode: 'vert', op: '-', a: aStr, b: bStr }
          },
          answer: ans,
          solution: `$${aStr}-${bStr}=${ans}$이다.`
        };
      } else {
        // 소수 두 자리 - 소수 한 자리
        const a1 = R.int(0, 8);
        const a2 = R.int(1, 9);
        let b1 = R.int(1, 9);
        if (a0 === b0 && b1 > a1) b1 = Math.max(1, a1);
        const A = a0 * 100 + a1 * 10 + a2;
        const B = b0 * 100 + b1 * 10;
        const C = A - B;
        const aStr = f2(A);
        const bStr = f1(b0 * 10 + b1);
        const ans = dec(C);
        return {
          question: `다음을 계산하세요.`,
          figure: {
            tool: 'drawDecVertCalcE142H',
            input: { mode: 'vert', op: '-', a: aStr, b: bStr }
          },
          answer: ans,
          solution: `$${aStr}-${bStr}=${ans}$이다.`
        };
      }
    }
  });

  // 12. 자릿수가 다른 소수의 뺄셈 세로셈 빈칸 채우기 - p.12, 13, 15
  T.push({
    id: 'e405d12',
    name: '자릿수가 다른 소수의 뺄셈 세로셈 빈칸 채우기',
    pages: [12, 13, 15],
    level: 3,
    gen(R) {
      const pat = R.int(0, 3);
      let rows, g, n, aStr, bStr, ans;
      if (pat === 0) {
        // 예: 4.[㉠] - 3.32 = 1.3[㉡]
        const a0 = R.int(4, 9);
        const b0 = R.int(1, a0 - 1);
        const a1 = R.int(4, 9);
        const b1 = R.int(1, a1 - 1);
        const b2 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10;
        const B = b0 * 100 + b1 * 10 + b2;
        const C = A - B;
        const c0 = Math.floor(C / 100);
        const c1 = Math.floor((C % 100) / 10);
        const c2 = C % 10;
        g = a1; n = c2;
        aStr = f1(a0 * 10 + a1);
        bStr = f2(B);
        ans = dec(C);
        rows = [
          [a0, '.', '㉠', ''],
          [b0, '.', b1, b2],
          [c0, '.', c1, '㉡']
        ];
      } else if (pat === 1) {
        // 예: 3.71 - 1.[㉠] = [㉡].91
        const a0 = R.int(3, 9);
        const b0 = R.int(1, a0 - 2);
        const a1 = R.int(1, 6);
        const b1 = R.int(a1 + 1, 9);
        const a2 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10 + a2;
        const B = b0 * 100 + b1 * 10;
        const C = A - B;
        const c0 = Math.floor(C / 100);
        const c1 = Math.floor((C % 100) / 10);
        const c2 = C % 10;
        g = b1; n = c0;
        aStr = f2(A);
        bStr = f1(b0 * 10 + b1);
        ans = dec(C);
        rows = [
          [a0, '.', a1, a2],
          [b0, '.', '㉠', ''],
          ['㉡', '.', c1, c2]
        ];
      } else if (pat === 2) {
        // 예: 9.4 - 6.[㉠]2 = [㉡].98
        const a0 = R.int(4, 9);
        const b0 = R.int(1, a0 - 2);
        const a1 = R.int(2, 7);
        const b1 = R.int(a1, 8);
        const b2 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10;
        const B = b0 * 100 + b1 * 10 + b2;
        const C = A - B;
        const c0 = Math.floor(C / 100);
        const c1 = Math.floor((C % 100) / 10);
        const c2 = C % 10;
        g = b1; n = c0;
        aStr = f1(a0 * 10 + a1);
        bStr = f2(B);
        ans = dec(C);
        rows = [
          [a0, '.', a1, ''],
          [b0, '.', '㉠', b2],
          ['㉡', '.', c1, c2]
        ];
      } else {
        // 예: [㉠].82 - 5.9 = 1.[㉡]2
        const a0 = R.int(4, 9);
        const b0 = R.int(1, a0 - 2);
        const a1 = R.int(1, 7);
        const b1 = R.int(a1 + 1, 9);
        const a2 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10 + a2;
        const B = b0 * 100 + b1 * 10;
        const C = A - B;
        const c0 = Math.floor(C / 100);
        const c1 = Math.floor((C % 100) / 10);
        const c2 = C % 10;
        g = a0; n = c1;
        aStr = f2(A);
        bStr = f1(b0 * 10 + b1);
        ans = dec(C);
        rows = [
          ['㉠', '.', a1, a2],
          [b0, '.', b1, ''],
          [c0, '.', '㉡', c2]
        ];
      }
      const ch = pairChoices(R, g, n, 9, 9, 1, 1);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: { mode: 'puzzleVert', op: '-', rows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}-${bStr}=${ans}$이므로 ㉠은 $${g}$, ㉡은 $${n}$이다.`
      };
    }
  });

  // 13. 잘못된 소수의 뺄셈 찾아 바르게 계산하기 - p.14
  T.push({
    id: 'e405d13',
    name: '잘못된 소수의 뺄셈 바르게 계산하기',
    pages: [14],
    level: 3,
    gen(R) {
      const sub = R.int(0, 1);
      let aStr, bStr, wrongStr, ans;
      if (sub === 0) {
        // 소수 두 자리 수 - 소수 한 자리 수에서 끝자리를 맞춰 뺀 오류: 예 3.54 - 1.2 -> 3.42
        const a0 = R.int(2, 9);
        const b0 = R.int(1, Math.min(6, a0 - 1));
        const a1 = R.int(0, 7);
        const a2 = R.int(1, 8);
        const b1 = R.int(2, 9);
        const A = a0 * 100 + a1 * 10 + a2;
        const B = b0 * 100 + b1 * 10;
        const wrongVal = A - (b0 * 10 + b1);
        aStr = f2(A);
        bStr = f1(b0 * 10 + b1);
        wrongStr = f2(wrongVal);
        ans = dec(A - B);
      } else {
        // 소수 한 자리 수 - 소수 두 자리 수에서 끝자리를 그냥 내리거나 잘못 맞춘 오류: 예 2.6 - 1.87 -> 0.87
        const a0 = R.int(3, 8);
        const b0 = R.int(1, a0 - 1);
        const a1 = R.int(1, 6);
        const b1 = R.int(a1 + 1, 9);
        const b2 = R.int(2, 8);
        const A = a0 * 100 + a1 * 10;
        const B = b0 * 100 + b1 * 10 + b2;
        const wrongVal = (a0 * 10 + a1 - (b0 * 10 + b1)) * 10 + b2;
        aStr = f1(a0 * 10 + a1);
        bStr = f2(B);
        wrongStr = f2(Math.max(11, wrongVal));
        ans = dec(A - B);
      }
      return {
        question: `잘못된 계산입니다. 바르게 계산한 값을 쓰세요.`,
        figure: {
          tool: 'drawDecWrongFixE146H',
          input: { op: '-', a: aStr, b: bStr, wrong: wrongStr }
        },
        answer: ans,
        solution: `소수점의 자리를 맞추어 계산하면 $${aStr}-${bStr}=${ans}$이다.`
      };
    }
  });

  // 14. 두 소수의 차 구하기 (표) - p.16
  T.push({
    id: 'e405d14',
    name: '두 소수의 차 구하기 (표)',
    pages: [16],
    level: 2,
    gen(R) {
      const sub = R.int(0, 1);
      const isTwoDigitInt = R.int(1, 5) === 1;
      const a0 = isTwoDigitInt ? R.int(11, 19) : R.int(2, 9);
      const b0 = R.int(0, Math.min(10, a0 - 1));
      let aStr, bStr, ans;
      if (sub === 0) {
        const a1 = R.int(1, 8);
        const b1 = R.int(1, 9);
        const b2 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10;
        const B = b0 * 100 + b1 * 10 + b2;
        aStr = f1(a0 * 10 + a1);
        bStr = f2(B);
        ans = dec(A - B);
      } else {
        const a1 = R.int(1, 8);
        const a2 = R.int(1, 9);
        const b1 = R.int(1, 9);
        const A = a0 * 100 + a1 * 10 + a2;
        const B = b0 * 100 + b1 * 10;
        aStr = f2(A);
        bStr = f1(b0 * 10 + b1);
        ans = dec(A - B);
      }
      return {
        question: `빈칸에 두 수의 차를 쓰세요.`,
        figure: {
          tool: 'drawDecDiagramE143H',
          input: { mode: 'diffTable', left: aStr, right: bStr, blank: '□□□□' }
        },
        answer: ans,
        solution: `$${aStr}-${bStr}=${ans}$이다.`
      };
    }
  });

    T.forEach((t) => { const g = t.gen; t.gen = (R) => { const r = g(R), I = r.figure && r.figure.input;
    if (I && 'borrows' in I) { if (!I.borrows || (Array.isArray(I.borrows) && String(I.a).replace('.', '').length < String(I.b).replace('.', '').length)) delete I.borrows; else if (Array.isArray(I.borrows)) { const top = I.borrows.slice(); top.splice(String(I.a).indexOf('.'), 0, '');
      I.borrows = { top: top, slash: top.map((v) => v !== '' && v !== '10') }; } }
    return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e405d04'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e405d',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e405d',e)}}
