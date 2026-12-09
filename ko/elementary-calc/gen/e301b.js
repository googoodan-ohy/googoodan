// ---- e301b
if(!CALLS['e301b']){CALLS['e301b']=1;try{
/**
 * drawVertSub4e301b(input)
 * 세 자리 또는 네 자리 수의 세로셈(자리 구분선, 받아내림 빈칸, 빗금 표시, 일반 빈칸)을 그린다.
 * input: {
 *   cols?: 3|4 (기본 a.length),
 *   dashed?: boolean,
 *   borrows?: (string|number|null)[],
 *   slashes?: boolean[],
 *   a: (string|number)[],
 *   b: (string|number)[],
 *   res?: (string|number)[]
 * }
 * 예시: { cols: 4, dashed: true, borrows: [null, '㉠', '㉡', '㉢'], slashes: [true, true, true, false], a: [1, 1, 0, 2], b: ['', 4, 6, 9], res: ['', '㉣', '㉤', '㉥'] }
 */
function drawVertSub4e301b(input) {
  const cols = input.cols || (input.a ? input.a.length : 3);
  const dashed = !!input.dashed;
  const borrows = input.borrows || null;
  const slashes = input.slashes || [];
  const a = input.a || [];
  const b = input.b || [];
  const res = input.res || null;

  const cw = 38;
  const opW = 30;
  const padX = 24;
  const W = padX * 2 + opW + cols * cw;

  const hasBorrows = Array.isArray(borrows) && borrows.some(x => x !== null && x !== undefined && x !== '');
  const hasRes = Array.isArray(res) && res.length > 0;

  let curY = 14;
  const borrowY = hasBorrows ? curY : -1;
  if (hasBorrows) curY += 38;
  const aY = curY;
  curY += 38;
  const bY = curY;
  curY += 38;
  const lineY = curY;
  const resY = hasRes ? lineY + 8 : -1;
  const H = hasRes ? resY + 42 : lineY + 14;

  const isBlankSym = (v) => typeof v === 'string' && /^[□㉠㉡㉢㉣㉤㉥㉦]$/.test(v);
  const colX = (i) => padX + opW + i * cw + cw / 2;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  if (dashed) {
    const topD = hasBorrows ? borrowY + 2 : aY;
    const botD = hasRes ? resY + 34 : lineY;
    for (let i = 0; i <= cols; i++) {
      const x = padX + opW + i * cw;
      svg += `<line x1="${x}" y1="${topD}" x2="${x}" y2="${botD}" stroke="#AEDDCF" stroke-width="1.5" stroke-dasharray="3,3"/>`;
    }
  }

  const drawCell = (val, cx, cy, small) => {
    if (val === null || val === undefined || val === '') return;
    const s = String(val);
    if (isBlankSym(s)) {
      const bw = small ? 30 : 32;
      const bh = small ? 28 : 30;
      const bx = cx - bw / 2;
      const by = cy + (32 - bh) / 2;
      svg += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      if (s !== '□') {
        svg += `<text x="${cx}" y="${cy + 22}" font-family="sans-serif" font-size="${small ? 16 : 18}" font-weight="bold" fill="#176E5C" text-anchor="middle">${s}</text>`;
      }
    } else {
      svg += `<text x="${cx}" y="${cy + 23}" font-family="sans-serif" font-size="${small ? 17 : 21}" font-weight="bold" fill="${small ? '#E2553A' : '#1B3A5B'}" text-anchor="middle">${s}</text>`;
    }
  };

  if (hasBorrows) {
    for (let i = 0; i < cols; i++) {
      drawCell(borrows[i], colX(i), borrowY, true);
    }
  }

  for (let i = 0; i < cols; i++) {
    const cx = colX(i);
    drawCell(a[i], cx, aY, false);
    if (slashes[i]) {
      svg += `<line x1="${cx - 10}" y1="${aY + 27}" x2="${cx + 10}" y2="${aY + 5}" stroke="#E2553A" stroke-width="2.2"/>`;
    }
  }

  svg += `<text x="${padX + opW / 2}" y="${bY + 23}" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
  for (let i = 0; i < cols; i++) {
    drawCell(b[i], colX(i), bY, false);
  }

  svg += `<line x1="${padX}" y1="${lineY}" x2="${W - padX}" y2="${lineY}" stroke="#1B3A5B" stroke-width="2.2"/>`;

  if (hasRes) {
    for (let i = 0; i < cols; i++) {
      drawCell(res[i], colX(i), resY, false);
    }
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawVertSub4e301b: drawVertSub4e301b
};

REGISTER((function (H) {
  const T = [];

  function digits3(n) {
    return [Math.floor(n / 100), Math.floor((n % 100) / 10), n % 10];
  }
  function digits4(n) {
    return [Math.floor(n / 1000), Math.floor((n % 1000) / 100), Math.floor((n % 100) / 10), n % 10];
  }

  // e301b01: p.1 받아내림 없는 세 자리 수 뺄셈 (자릿값 세로셈 칸 채우기)
  T.push({
    id: 'e301b01',
    name: '받아내림이 없는 (세 자리 수)−(세 자리 수) - 자리 맞추어 계산하기',
    pages: [1],
    level: 1,
    gen(R) {
      const a1 = R.int(2, 9), b1 = R.int(1, a1 - 1);
      const a2 = R.int(2, 9), b2 = R.int(1, a2 - 1);
      const a3 = R.int(1, 9), b3 = R.int(0, a3);
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const C = A - B;
      const [c1, c2, c3] = digits3(C);
      const correct = `${c1}, ${c2}, ${c3}`;
      const wrongs = [
        `${c1}, ${c3}, ${c2}`,
        `${c1 + 1}, ${c2}, ${c3}`,
        `${Math.max(1, c1 - 1)}, ${c2}, ${c3}`,
        `${c1}, ${(c2 + 1) % 10}, ${c3}`,
        `${c1}, ${c2}, ${(c3 + 2) % 10}`,
        `${c2}, ${c1}, ${c3}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertSub4e301b',
          input: {
            cols: 3,
            dashed: true,
            a: [a1, a2, a3],
            b: [b1, b2, b3],
            res: ['㉠', '㉡', '㉢']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `일의 자리부터 차례로 빼면 $${A}-${B}=${C}$이므로 ㉠은 $${c1}$, ㉡은 $${c2}$, ㉢은 $${c3}$이다.`
      };
    }
  });

  // e301b02: p.2 (1)~(8) 받아내림 없는 세 자리 수 뺄셈 (세로셈)
  T.push({
    id: 'e301b02',
    name: '받아내림이 없는 (세 자리 수)−(세 자리 수) - 세로셈',
    pages: [2],
    level: 1,
    gen(R) {
      const a1 = R.int(2, 9), b1 = R.int(1, a1 - 1);
      const a2 = R.int(1, 9), b2 = R.int(0, a2 - 1);
      const a3 = R.int(1, 9), b3 = R.int(0, a3 - 1);
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const ans = A - B;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVertSub4e301b',
          input: {
            cols: 3,
            a: [a1, a2, a3],
            b: [b1, b2, b3]
          }
        },
        answer: ans,
        solution: `각 자리 수끼리 빼면 $${A}-${B}=${ans}$이다.`
      };
    }
  });

  // e301b03: p.2 (9)~(10) 받아내림 없는 세 자리 수 뺄셈 (세로셈 빈칸 추론)
  T.push({
    id: 'e301b03',
    name: '받아내림이 없는 (세 자리 수)−(세 자리 수) - 세로셈 빈칸 채우기',
    pages: [2],
    level: 2,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(1, a1 - 1), c1 = a1 - b1;
      const a2 = R.int(2, 9), b2 = R.int(1, a2 - 1), c2 = a2 - b2;
      const a3 = R.int(2, 9), b3 = R.int(1, a3 - 1), c3 = a3 - b3;
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const C = A - B;

      const pat = R.int(0, 2);
      let rowA, rowB, rowC, v1, v2, v3;
      if (pat === 0) {
        rowA = ['㉠', a2, a3];
        rowB = [b1, '㉡', b3];
        rowC = [c1, c2, '㉢'];
        v1 = a1; v2 = b2; v3 = c3;
      } else if (pat === 1) {
        rowA = [a1, a2, a3];
        rowB = ['㉠', b2, '㉡'];
        rowC = [c1, '㉢', c3];
        v1 = b1; v2 = b3; v3 = c2;
      } else {
        rowA = [a1, '㉠', a3];
        rowB = [b1, b2, '㉡'];
        rowC = ['㉢', c2, c3];
        v1 = a2; v2 = b3; v3 = c1;
      }

      const correct = `${v1}, ${v2}, ${v3}`;
      const wrongs = [
        `${v1}, ${v3}, ${v2}`,
        `${v2}, ${v1}, ${v3}`,
        `${v1 + 1}, ${v2}, ${v3}`,
        `${Math.max(1, v1 - 1)}, ${v2}, ${v3}`,
        `${v1}, ${v2 + 1}, ${v3}`,
        `${v1}, ${v2}, ${v3 + 1}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertSub4e301b',
          input: {
            cols: 3,
            a: rowA,
            b: rowB,
            res: rowC
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${A}-${B}=${C}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // e301b04: p.2 (11)~(20) 받아내림 없는 세 자리 수 뺄셈 (가로셈)
  T.push({
    id: 'e301b04',
    name: '받아내림이 없는 (세 자리 수)−(세 자리 수) - 가로셈',
    pages: [2],
    level: 1,
    gen(R) {
      const a1 = R.int(2, 9), b1 = R.int(1, a1 - 1);
      const a2 = R.int(2, 9), b2 = R.int(0, a2 - 1);
      const a3 = R.int(2, 9), b3 = R.int(0, a3 - 1);
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const ans = A - B;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawEquationE07H',
          input: { mode: 'singleEq', text: `${A} - ${B}` }
        },
        answer: ans,
        solution: `각 자리 수끼리 빼면 $${A}-${B}=${ans}$이다.`
      };
    }
  });

  // e301b05: p.3 백의 자리 받아내림 한 번 있는 세 자리 수 뺄셈 (받아내림 칸 포함)
  T.push({
    id: 'e301b05',
    name: '받아내림이 한 번 있는 (세 자리 수)−(세 자리 수) - 받아내림 표시하여 계산하기',
    pages: [3],
    level: 2,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(1, a1 - 2);
      const a2 = R.int(1, 6), b2 = R.int(a2 + 1, 9);
      const a3 = R.int(1, 9), b3 = R.int(0, a3);
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const C = A - B;
      const [c1, c2, c3] = digits3(C);
      const rem1 = a1 - 1;

      const askTop = R.int(0, 1) === 0;
      if (askTop) {
        const correct = `${rem1}, 10`;
        const wrongs = [
          `${a1}, 10`,
          `${rem1}, ${a2 + 10}`,
          `${rem1 + 1}, 9`,
          `${Math.max(1, rem1 - 1)}, 10`,
          `${rem1}, 9`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈에서 받아내림을 나타낸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVertSub4e301b',
            input: {
              cols: 3,
              dashed: true,
              borrows: ['㉠', '㉡', null],
              slashes: [true, false, false],
              a: [a1, a2, a3],
              b: [b1, b2, b3],
              res: [c1, c2, c3]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `백의 자리 $${a1}$에서 $1$을 받아내림하면 백의 자리에 $${rem1}$이 남고 십의 자리로 $10$을 받아내림하므로 ㉠은 $${rem1}$, ㉡은 $10$이다.`
        };
      } else {
        const correct = `${c1}, ${c2}, ${c3}`;
        const wrongs = [
          `${c1 + 1}, ${c2}, ${c3}`,
          `${c1}, ${(c2 + 1) % 10}, ${c3}`,
          `${c1}, ${b2 - a2}, ${c3}`,
          `${c1 + 1}, ${b2 - a2}, ${c3}`,
          `${c2}, ${c1}, ${c3}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVertSub4e301b',
            input: {
              cols: 3,
              dashed: true,
              borrows: [rem1, 10, null],
              slashes: [true, false, false],
              a: [a1, a2, a3],
              b: [b1, b2, b3],
              res: ['㉠', '㉡', '㉢']
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `백의 자리에서 받아내림하여 계산하면 $${A}-${B}=${C}$이므로 ㉠은 $${c1}$, ㉡은 $${c2}$, ㉢은 $${c3}$이다.`
        };
      }
    }
  });

  // e301b06: p.4 (1)~(8) 받아내림 한 번 있는 세 자리 수 뺄셈 (세로셈)
  T.push({
    id: 'e301b06',
    name: '받아내림이 한 번 있는 (세 자리 수)−(세 자리 수) - 세로셈',
    pages: [4],
    level: 1,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(1, a1 - 2);
      const a2 = R.int(0, 7), b2 = R.int(a2 + 1, 9);
      const a3 = R.int(1, 9), b3 = R.int(0, a3);
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const ans = A - B;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVertSub4e301b',
          input: {
            cols: 3,
            a: [a1, a2, a3],
            b: [b1, b2, b3]
          }
        },
        answer: ans,
        solution: `백의 자리에서 받아내림하여 계산하면 $${A}-${B}=${ans}$이다.`
      };
    }
  });

  // e301b07: p.4 (9)~(10) 받아내림 한 번 있는 세 자리 수 뺄셈 (세로셈 빈칸 추론)
  T.push({
    id: 'e301b07',
    name: '받아내림이 한 번 있는 (세 자리 수)−(세 자리 수) - 세로셈 빈칸 채우기',
    pages: [4],
    level: 2,
    gen(R) {
      const a1 = R.int(4, 9), b1 = R.int(1, a1 - 2), c1 = a1 - 1 - b1;
      const a2 = R.int(1, 6), b2 = R.int(a2 + 1, 9), c2 = 10 + a2 - b2;
      const a3 = R.int(2, 9), b3 = R.int(1, a3 - 1), c3 = a3 - b3;
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const C = A - B;

      const pat = R.int(0, 1);
      let rowA, rowB, rowC, v1, v2, v3;
      if (pat === 0) {
        rowA = [a1, a2, a3];
        rowB = [b1, '㉠', b3];
        rowC = ['㉡', c2, '㉢'];
        v1 = b2; v2 = c1; v3 = c3;
      } else {
        rowA = [a1, a2, '㉠'];
        rowB = [b1, '㉡', b3];
        rowC = ['㉢', c2, c3];
        v1 = a3; v2 = b2; v3 = c1;
      }

      const correct = `${v1}, ${v2}, ${v3}`;
      const wrongs = [
        `${v1}, ${v2 + 1}, ${v3}`,
        `${v1}, ${v3}, ${v2}`,
        `${(v1 + 1) % 10 || 1}, ${v2}, ${v3}`,
        `${Math.max(1, v1 - 1)}, ${v2}, ${v3}`,
        `${v1}, ${v2}, ${(v3 + 1) % 10 || 1}`,
        `${v2}, ${v1}, ${v3}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertSub4e301b',
          input: {
            cols: 3,
            a: rowA,
            b: rowB,
            res: rowC
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${A}-${B}=${C}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // e301b08: p.4 (11)~(20) 받아내림 한 번 있는 세 자리 수 뺄셈 (가로셈)
  T.push({
    id: 'e301b08',
    name: '받아내림이 한 번 있는 (세 자리 수)−(세 자리 수) - 가로셈',
    pages: [4],
    level: 1,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(1, a1 - 2);
      const a2 = R.int(1, 7), b2 = R.int(a2 + 1, 9);
      const a3 = R.int(2, 9), b3 = R.int(0, a3 - 1);
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const ans = A - B;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawEquationE07H',
          input: { mode: 'singleEq', text: `${A} - ${B}` }
        },
        answer: ans,
        solution: `백의 자리에서 받아내림하여 계산하면 $${A}-${B}=${ans}$이다.`
      };
    }
  });

  // e301b09: p.5 받아내림 두 번 있는 세 자리 수 뺄셈 (받아내림 칸 포함)
  T.push({
    id: 'e301b09',
    name: '받아내림이 두 번 있는 (세 자리 수)−(세 자리 수) - 받아내림 표시하여 계산하기',
    pages: [5],
    level: 2,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(1, a1 - 2);
      const a2 = R.int(0, 7), b2 = R.int(a2, 9);
      const a3 = R.int(1, 7), b3 = R.int(a3 + 1, 9);
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const C = A - B;
      const [c1, c2, c3] = digits3(C);
      const top1 = a1 - 1;
      const top2 = a2 + 9;
      const top3 = 10;

      const askTop = R.int(0, 1) === 0;
      if (askTop) {
        const correct = `${top1}, ${top2}, ${top3}`;
        const wrongs = [
          `${top1}, ${a2 + 10}, ${top3}`,
          `${a1}, ${top2}, ${top3}`,
          `${top1}, ${top2}, ${10 + a3}`,
          `${top1 + 1}, ${top2 - 1}, ${top3}`,
          `${top1}, ${top2 + 1}, 9`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈에서 받아내림을 나타낸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVertSub4e301b',
            input: {
              cols: 3,
              dashed: true,
              borrows: ['㉠', '㉡', '㉢'],
              slashes: [true, true, false],
              a: [a1, a2, a3],
              b: [b1, b2, b3],
              res: [c1, c2, c3]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `십의 자리와 백의 자리에서 차례로 받아내림하면 위쪽 빈칸은 차례로 $${top1}$, $${top2}$, $${top3}$이다.`
        };
      } else {
        const correct = `${c1}, ${c2}, ${c3}`;
        const wrongs = [
          `${c1 + 1}, ${c2}, ${c3}`,
          `${c1}, ${(c2 + 1) % 10}, ${c3}`,
          `${c1}, ${c2}, ${(c3 + 1) % 10}`,
          `${c1}, ${c3}, ${c2}`,
          `${c1 + 1}, ${(c2 + 1) % 10}, ${c3}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVertSub4e301b',
            input: {
              cols: 3,
              dashed: true,
              borrows: [top1, top2, top3],
              slashes: [true, true, false],
              a: [a1, a2, a3],
              b: [b1, b2, b3],
              res: ['㉠', '㉡', '㉢']
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `받아내림을 두 번 하여 계산하면 $${A}-${B}=${C}$이므로 ㉠은 $${c1}$, ㉡은 $${c2}$, ㉢은 $${c3}$이다.`
        };
      }
    }
  });

  // e301b10: p.6 (1)~(12), p.7 (1)~(12) 받아내림 두 번 있는 세 자리 수 뺄셈 (세로셈)
  T.push({
    id: 'e301b10',
    name: '받아내림이 두 번 있는 (세 자리 수)−(세 자리 수) - 세로셈',
    pages: [6, 7],
    level: 2,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(1, a1 - 2);
      const a2 = R.int(0, 6), b2 = R.int(a2, 9);
      const a3 = R.int(1, 7), b3 = R.int(a3 + 1, 9);
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const ans = A - B;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVertSub4e301b',
          input: {
            cols: 3,
            a: [a1, a2, a3],
            b: [b1, b2, b3]
          }
        },
        answer: ans,
        solution: `십의 자리와 백의 자리에서 차례로 받아내림하여 계산하면 $${A}-${B}=${ans}$이다.`
      };
    }
  });

  // e301b11: p.6 (13)~(14), p.7 (13)~(14) 받아내림 두 번 있는 세 자리 수 뺄셈 (세로셈 빈칸 추론)
  T.push({
    id: 'e301b11',
    name: '받아내림이 두 번 있는 (세 자리 수)−(세 자리 수) - 세로셈 빈칸 채우기',
    pages: [6, 7],
    level: 3,
    gen(R) {
      const a1 = R.int(5, 9), b1 = R.int(1, a1 - 2), c1 = a1 - 1 - b1;
      const a2 = R.int(1, 5), b2 = R.int(a2 + 1, 8), c2 = 9 + a2 - b2;
      const a3 = R.int(1, 6), b3 = R.int(a3 + 1, 9), c3 = 10 + a3 - b3;
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const C = A - B;

      const pat = R.int(0, 2);
      let rowA, rowB, rowC, v1, v2, v3;
      if (pat === 0) {
        rowA = [a1, a2, '㉠'];
        rowB = [b1, '㉡', b3];
        rowC = ['㉢', c2, c3];
        v1 = a3; v2 = b2; v3 = c1;
      } else if (pat === 1) {
        rowA = ['㉠', a2, a3];
        rowB = [b1, '㉡', b3];
        rowC = [c1, c2, '㉢'];
        v1 = a1; v2 = b2; v3 = c3;
      } else {
        rowA = [a1, a2, a3];
        rowB = ['㉠', b2, '㉡'];
        rowC = [c1, '㉢', c3];
        v1 = b1; v2 = b3; v3 = c2;
      }

      const correct = `${v1}, ${v2}, ${v3}`;
      const wrongs = [
        `${v1}, ${v3}, ${v2}`,
        `${(v1 + 1) % 10 || 1}, ${v2}, ${v3}`,
        `${v1}, ${(v2 + 1) % 10 || 1}, ${v3}`,
        `${v1}, ${v2}, ${(v3 + 1) % 10 || 1}`,
        `${Math.max(1, v1 - 1)}, ${v2}, ${v3}`,
        `${v2}, ${v1}, ${v3}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertSub4e301b',
          input: {
            cols: 3,
            a: rowA,
            b: rowB,
            res: rowC
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `받아내림에 주의하여 계산하면 $${A}-${B}=${C}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // e301b12: p.8 화살표 뺄셈 도식 (받아내림 두 번 있는 세 자리 수 뺄셈)
  T.push({
    id: 'e301b12',
    name: '받아내림이 두 번 있는 (세 자리 수)−(세 자리 수) - 화살표 계산하기',
    pages: [8],
    level: 2,
    gen(R) {
      const a1 = R.int(3, 9), b1 = R.int(1, a1 - 1);
      const a2 = R.int(1, 6), b2 = R.int(a2, 9);
      const a3 = R.int(1, 7), b3 = R.int(a3 + 1, 9);
      const A = a1 * 100 + a2 * 10 + a3;
      const B = b1 * 100 + b2 * 10 + b3;
      const ans = A - B;
      return {
        question: '시작 수에서 뺄셈을 한 결과를 그림의 □ 안에 쓰세요.',
        figure: {
          tool: 'drawSubDiagramE36H',
          input: {
            mode: 'flow',
            start: A,
            steps: [{ op: `-${B}`, val: '□' }]
          }
        },
        answer: ans,
        solution: `$${A}-${B}=${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // e301b13: p.9 받아내림 세 번 있는 (네 자리 수)−(세 자리 수) (받아내림 칸 포함)
  T.push({
    id: 'e301b13',
    name: '받아내림이 세 번 있는 (네 자리 수)−(세 자리 수) - 받아내림 표시하여 계산하기',
    pages: [9],
    level: 3,
    gen(R) {
      const a2 = R.int(0, 6), b2 = R.int(a2, 9);
      const a3 = R.int(0, 7), b3 = R.int(a3, 9);
      const a4 = R.int(0, 7), b4 = R.int(a4 + 1, 9);
      const A = 1000 + a2 * 100 + a3 * 10 + a4;
      const B = b2 * 100 + b3 * 10 + b4;
      const C = A - B;
      const [c1, c2, c3] = digits3(C);
      const top2 = 9 + a2;
      const top3 = 9 + a3;
      const top4 = 10;

      const askTop = R.int(0, 1) === 0;
      if (askTop) {
        const correct = `${top2}, ${top3}, ${top4}`;
        const wrongs = [
          `${10 + a2}, ${top3}, ${top4}`,
          `${top2}, ${10 + a3}, ${top4}`,
          `${10 + a2}, ${10 + a3}, ${top4}`,
          `${top2}, ${top3}, ${10 + a4}`,
          `${top2 - 1}, ${top3}, 9`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈에서 받아내림을 나타낸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVertSub4e301b',
            input: {
              cols: 4,
              dashed: true,
              borrows: [null, '㉠', '㉡', '㉢'],
              slashes: [true, true, true, false],
              a: [1, a2, a3, a4],
              b: ['', b2, b3, b4],
              res: ['', c1, c2, c3]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `윗자리에서 차례로 받아내림하면 ㉠은 $${top2}$, ㉡은 $${top3}$, ㉢은 $${top4}$이다.`
        };
      } else {
        const correct = `${c1}, ${c2}, ${c3}`;
        const wrongs = [
          `${c1 + 1}, ${c2}, ${c3}`,
          `${c1}, ${(c2 + 1) % 10}, ${c3}`,
          `${c1}, ${c2}, ${(c3 + 1) % 10}`,
          `${c1 + 1}, ${(c2 + 1) % 10}, ${c3}`,
          `${c2}, ${c1}, ${c3}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVertSub4e301b',
            input: {
              cols: 4,
              dashed: true,
              borrows: [null, top2, top3, top4],
              slashes: [true, true, true, false],
              a: [1, a2, a3, a4],
              b: ['', b2, b3, b4],
              res: ['', '㉠', '㉡', '㉢']
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `받아내림을 세 번 하여 계산하면 $${A}-${B}=${C}$이므로 ㉠은 $${c1}$, ㉡은 $${c2}$, ㉢은 $${c3}$이다.`
        };
      }
    }
  });

  // e301b14: p.10 (1)~(12), p.11 (1)~(12), p.13 (1)~(12) 세 자리·네 자리 수 뺄셈 (세로셈)
  T.push({
    id: 'e301b14',
    name: '받아내림이 세 번 있는 (네 자리 수)−(세 자리 수) - 세로셈',
    pages: [10, 11, 13],
    level: 2,
    gen(R) {
      const a2 = R.int(0, 7), b2 = R.int(a2, 9);
      const a3 = R.int(0, 6), b3 = R.int(a3, 9);
      const a4 = R.int(0, 7), b4 = R.int(a4 + 1, 9);
      const A = 1000 + a2 * 100 + a3 * 10 + a4;
      const B = b2 * 100 + b3 * 10 + b4;
      const ans = A - B;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVertSub4e301b',
          input: {
            cols: 4,
            a: digits4(A),
            b: ['', b2, b3, b4]
          }
        },
        answer: ans,
        solution: `윗자리에서 차례로 받아내림하여 계산하면 $${A}-${B}=${ans}$이다.`
      };
    }
  });

  // e301b15: p.10 (13)~(14), p.11 (13)~(14), p.12, p.13 (13)~(14), p.14 연산 상자·격자표 종합
  T.push({
    id: 'e301b15',
    name: '(세 자리 수)−(세 자리 수), (네 자리 수)−(세 자리 수) - 연산 상자와 표 계산하기',
    pages: [10, 11, 12, 13, 14],
    level: 3,
    gen(R) {
      const kind = R.int(0, 2);
      if (kind === 0) {
        // p.12 연산 기계
        const a2 = R.int(0, 6), b2 = R.int(a2, 9);
        const a3 = R.int(0, 7), b3 = R.int(a3, 9);
        const a4 = R.int(0, 7), b4 = R.int(a4 + 1, 9);
        const A = 1000 + a2 * 100 + a3 * 10 + a4;
        const B = b2 * 100 + b3 * 10 + b4;
        const ans = A - B;
        return {
          question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawSubDiagramE62H',
            input: {
              mode: 'machine',
              start: A,
              opText: `− ${B}`,
              blank: '□'
            }
          },
          answer: ans,
          solution: `$${A}-${B}=${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
        };
      } else if (kind === 1) {
        // p.10, 11, 13 네 자리 수 - 세 자리 수 세로셈 빈칸
        const a2 = R.int(0, 5), b2 = R.int(a2 + 1, 8), c1 = 9 + a2 - b2;
        const a3 = R.int(1, 6), b3 = R.int(a3 + 1, 9), c2 = 9 + a3 - b3;
        const a4 = R.int(1, 6), b4 = R.int(a4 + 1, 9), c3 = 10 + a4 - b4;
        const A = 1000 + a2 * 100 + a3 * 10 + a4;
        const B = b2 * 100 + b3 * 10 + b4;
        const C = A - B;

        const pat = R.int(0, 1);
        let rowA, rowB, rowC, v1, v2, v3;
        if (pat === 0) {
          rowA = [1, a2, a3, '㉠'];
          rowB = ['', b2, '㉡', b4];
          rowC = ['', '㉢', c2, c3];
          v1 = a4; v2 = b3; v3 = c1;
        } else {
          rowA = [1, '㉠', a3, a4];
          rowB = ['', b2, '㉡', b4];
          rowC = ['', c1, c2, '㉢'];
          v1 = a2; v2 = b3; v3 = c3;
        }

        const correct = `${v1}, ${v2}, ${v3}`;
        const wrongs = [
          `${v1}, ${v3}, ${v2}`,
          `${(v1 + 1) % 10}, ${v2}, ${v3}`,
          `${v1}, ${(v2 + 1) % 10}, ${v3}`,
          `${v1}, ${v2}, ${(v3 + 1) % 10}`,
          `${v2}, ${v1}, ${v3}`,
          `${(v1 + 2) % 10}, ${v2}, ${v3}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVertSub4e301b',
            input: {
              cols: 4,
              a: rowA,
              b: rowB,
              res: rowC
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${A}-${B}=${C}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
        };
      } else {
        // p.14 가로·세로 뺄셈 격자표
        const n11 = R.int(750, 1250);
        const n12 = R.int(310, 580);
        const n21 = R.int(350, 560);
        const r1 = n11 - n12;
        const c1 = n11 - n21;
        const correct = `${r1}, ${c1}`;
        const wrongs = [
          `${c1}, ${r1}`,
          `${r1 + 10}, ${c1}`,
          `${r1}, ${c1 + 10}`,
          `${r1 - 10}, ${c1 - 10}`,
          `${r1 + 1}, ${c1 - 1}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '화살표 방향대로 뺄셈을 하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawCalcDiagramE63H',
            input: {
              mode: 'gridOp',
              topOp: '-',
              leftOp: '-',
              cells: [
                [n11, n12, '㉠'],
                [n21, null, null],
                ['㉡', null, null]
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `가로로 빼면 ㉠은 $${n11}-${n12}=${r1}$이고, 세로로 빼면 ㉡은 $${n11}-${n21}=${c1}$이다.`
        };
      }
    }
  });

  return {
    unit: 'e301b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e301b',e)}}
