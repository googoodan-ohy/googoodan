// ---- e202c
if(!CALLS['e202c']){CALLS['e202c']=1;try{
/** drawBorrowVertStepe202c(input) : 십의 자리 사선 지움과 받아내림 빈칸이 있는 두 자리 수 세로 뺄셈을 그린다 (1쪽)
 *  input: { a:50, b:14, top:['㉠','㉡'], res:['㉢','㉣'] } */
function drawBorrowVertStepe202c(input) {
  const a = String(input.a), b = String(input.b);
  const top = input.top || ['㉠', '㉡'], res = input.res || ['㉢', '㉣'];
  const W = 200, H = 190, cx1 = 92, cx2 = 136;
  function box(cx, cy, txt) {
    const x = cx - 18, y = cy - 17;
    return '<rect x="' + x + '" y="' + y + '" width="36" height="34" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>' +
      (txt ? '<text x="' + cx + '" y="' + (cy + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + txt + '</text>' : '');
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' +
    box(cx1, 30, top[0]) + box(cx2, 30, top[1]) +
    '<text x="' + cx1 + '" y="84" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + a[0] + '</text>' +
    '<line x1="' + (cx1 - 10) + '" y1="88" x2="' + (cx1 + 10) + '" y2="64" stroke="#E2553A" stroke-width="2.4" stroke-linecap="round"/>' +
    '<text x="' + cx2 + '" y="84" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + a[1] + '</text>' +
    '<text x="54" y="122" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>' +
    '<text x="' + cx1 + '" y="122" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + b[0] + '</text>' +
    '<text x="' + cx2 + '" y="122" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + b[1] + '</text>' +
    '<line x1="42" y1="136" x2="162" y2="136" stroke="#1B3A5B" stroke-width="2"/>' +
    box(cx1, 162, res[0]) + box(cx2, 162, res[1]) +
    '</svg>';
}

/** drawSubGridArrows2x2e202c(input) : 가로·세로 뺄셈 화살표가 있는 3×3 뺄셈 격자 표를 그린다 (8쪽)
 *  input: { nums:[[74,28],[55,19]], right:['㉠','㉡'], bottom:['㉢','㉣'] } */
function drawSubGridArrows2x2e202c(input) {
  const nums = input.nums || [[74, 28], [55, 19]];
  const right = input.right || ['㉠', '㉡'], bottom = input.bottom || ['㉢', '㉣'];
  const W = 250, H = 195, x0 = 56, y0 = 44, cw = 58, ch = 42;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 위쪽 가로 화살표
  const ax1 = x0 + 6, ax2 = x0 + 2 * cw - 8, ay = 22, am = (ax1 + ax2) / 2;
  s += '<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 6) + '" y2="' + ay + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 12) + ',' + (ay - 7) + ' ' + (ax2 - 12) + ',' + (ay + 7) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + am + '" cy="' + ay + '" r="11" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + am + '" y="' + (ay + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>';
  // 왼쪽 세로 화살표
  const vx = 26, vy1 = y0 + 6, vy2 = y0 + 2 * ch - 6, vm = (vy1 + vy2) / 2;
  s += '<line x1="' + vx + '" y1="' + vy1 + '" x2="' + vx + '" y2="' + (vy2 - 6) + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + vx + ',' + vy2 + ' ' + (vx - 7) + ',' + (vy2 - 12) + ' ' + (vx + 7) + ',' + (vy2 - 12) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + vx + '" cy="' + vm + '" r="11" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + vx + '" y="' + (vm + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>';
  // 2x2 숫자 칸
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 27) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + nums[r][c] + '</text>';
    }
  }
  // 오른쪽 빈칸 2개
  for (let r = 0; r < 2; r++) {
    const x = x0 + 2 * cw, y = y0 + r * ch;
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<text x="' + (x + cw / 2) + '" y="' + (y + 27) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + right[r] + '</text>';
  }
  // 아래쪽 빈칸 2개
  for (let c = 0; c < 2; c++) {
    const x = x0 + c * cw, y = y0 + 2 * ch;
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<text x="' + (x + cw / 2) + '" y="' + (y + 27) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + bottom[c] + '</text>';
  }
  s += '</svg>';
  return s;
}

/** drawStarSolveFlowe202c(input) : ★가 들어간 덧셈식과 뺄셈으로 ★를 구하는 화살표 식을 그린다 (13쪽)
 *  input: { topEq:'36 + ★ = 52', subLeft:'52', subRight:'㉠', starVal:'㉡' } */
function drawStarSolveFlowe202c(input) {
  const topEq = input.topEq || '36 + ★ = 52';
  const L = String(input.subLeft || ''), R = String(input.subRight || ''), V = String(input.starVal || '');
  const isBoxL = /^[□㉠-㉭]$/.test(L), isBoxR = /^[□㉠-㉭]$/.test(R);
  const W = 290, H = 96;
  function token(x, y, txt, boxed) {
    if (boxed) {
      return '<rect x="' + (x - 18) + '" y="' + (y - 16) + '" width="36" height="32" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>' +
        '<text x="' + x + '" y="' + (y + 6) + '" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + txt + '</text>';
    }
    return '<text x="' + x + '" y="' + (y + 6) + '" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + txt + '</text>';
  }
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="14" y="8" width="150" height="32" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  s += '<text x="89" y="30" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + topEq + '</text>';
  // 화살표
  s += '<line x1="18" y1="68" x2="32" y2="68" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>';
  s += '<polygon points="36,68 28,62 28,74" fill="#ED764B"/>';
  s += token(62, 68, L, isBoxL);
  s += '<text x="90" y="74" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>';
  s += token(118, 68, R, isBoxR);
  s += '<text x="162" y="74" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">= ★,  ★ =</text>';
  s += token(258, 68, V, true);
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawBorrowVertStepe202c: function (input) { return drawBorrowVertStepe202c(input); },
  drawSubGridArrows2x2e202c: function (input) { return drawSubGridArrows2x2e202c(input); },
  drawStarSolveFlowe202c: function (input) { return drawStarSolveFlowe202c(input); }
};

REGISTER((function (H) {
  const T = [];

  function genBorrowPair(R, minT, maxT) {
    const t1 = R.int(minT || 3, maxT || 9);
    const u1 = R.int(0, 8);
    const t2 = R.int(1, t1 - 1);
    const u2 = R.int(u1 + 1, 9);
    return [t1 * 10 + u1, t2 * 10 + u2];
  }

  // e202c01: 1쪽 - 받아내림 표시가 있는 세로셈
  T.push({
    id: 'e202c01',
    name: '받아내림 과정을 나타내는 세로셈',
    pages: [1],
    level: 1,
    gen(R) {
      const t1 = R.int(4, 8);
      const u1 = R.pick([0, 0, 0, 1, 2, 3, 4, 5, 6]);
      const t2 = R.int(1, t1 - 2);
      const u2 = R.int(u1 + 1, 9);
      const a = t1 * 10 + u1, b = t2 * 10 + u2, diff = a - b;
      const g1 = t1 - 1, g2 = 10, g3 = Math.floor(diff / 10), g4 = diff % 10;
      const correct = g1 + ', ' + g2 + ', ' + g3 + ', ' + g4;
      const wrongs = [
        t1 + ', ' + g2 + ', ' + g3 + ', ' + g4,
        g1 + ', ' + (10 + u1) + ', ' + g3 + ', ' + g4,
        g1 + ', ' + g2 + ', ' + (g3 + 1) + ', ' + g4,
        g1 + ', ' + g2 + ', ' + g3 + ', ' + Math.abs(u1 - u2),
        t1 + ', ' + g2 + ', ' + (g3 + 1) + ', ' + g4,
        g1 + ', 1, ' + g3 + ', ' + g4
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBorrowVertStepe202c', input: { a, b, top: ['㉠', '㉡'], res: ['㉢', '㉣'] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '십의 자리에서 $10$을 받아내림하면 ㉠은 $' + g1 + '$, ㉡은 $10$이고, $' + a + '-' + b + '=' + diff + '$이므로 ㉢은 $' + g3 + '$, ㉣은 $' + g4 + '$이다.'
      };
    }
  });

  // e202c02: 2, 3, 5, 7쪽 (1)~(12) - 받아내림이 있는 두 자리 수 세로셈
  T.push({
    id: 'e202c02',
    name: '받아내림이 있는 (두 자리 수) − (두 자리 수) 세로셈',
    pages: [2, 3, 5, 7],
    level: 1,
    gen(R) {
      const [a, b] = genBorrowPair(R, 2, 9);
      const ans = a - b;
      return {
        question: '다음을 계산하세요.',
        figure: { tool: 'drawVerticalWS', input: { top: String(a), bottom: String(b), op: '-', result: '□' } },
        answer: ans,
        solution: '일의 자리끼리 뺄 수 없으므로 십의 자리에서 $10$을 받아내림하여 계산하면 $' + a + '-' + b + '=' + ans + '$이다.'
      };
    }
  });

  // e202c03: 2, 3, 5, 7쪽 (13)~(14) - 빈칸이 있는 세로셈 (자릿수 퍼즐)
  T.push({
    id: 'e202c03',
    name: '세로셈에서 빈칸에 알맞은 숫자 찾기',
    pages: [2, 3, 5, 7],
    level: 3,
    gen(R) {
      const [a, b] = genBorrowPair(R, 4, 8);
      const diff = a - b;
      const t1 = Math.floor(a / 10), u1 = a % 10;
      const t2 = Math.floor(b / 10), u2 = b % 10;
      const t3 = Math.floor(diff / 10), u3 = diff % 10;
      const mode = R.int(1, 3);
      let topStr, botStr, resStr, g1, g2;
      if (mode === 1) {
        // 예: 40 - 2㉠ = ㉡9
        topStr = String(a);
        botStr = t2 + '㉠';
        resStr = '㉡' + u3;
        g1 = u2; g2 = t3;
      } else if (mode === 2) {
        // 예: 63 - ㉠9 = 2㉡
        topStr = String(a);
        botStr = '㉠' + u2;
        resStr = t3 + '㉡';
        g1 = t2; g2 = u3;
      } else {
        // 예: 5㉠ - 35 = ㉡7
        topStr = t1 + '㉠';
        botStr = String(b);
        resStr = '㉡' + u3;
        g1 = u1; g2 = t3;
      }
      const correct = g1 + ', ' + g2;
      const wrongs = [
        ((g1 + 1) % 10) + ', ' + g2,
        g1 + ', ' + (g2 + 1),
        ((g1 + 9) % 10) + ', ' + (g2 + 1),
        g2 + ', ' + g1,
        ((g1 + 2) % 10) + ', ' + Math.max(1, g2 - 1),
        g1 + ', ' + Math.max(1, g2 - 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawVerticalWS', input: { top: topStr, bottom: botStr, op: '-', result: resStr } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '받아내림이 있는 뺄셈식 $' + a + '-' + b + '=' + diff + '$이므로 ㉠은 $' + g1 + '$, ㉡은 $' + g2 + '$이다.'
      };
    }
  });

  // e202c04: 4쪽 - 받아내림이 있는 두 자리 수 가로셈
  T.push({
    id: 'e202c04',
    name: '받아내림이 있는 (두 자리 수) − (두 자리 수) 가로셈',
    pages: [4],
    level: 1,
    gen(R) {
      const [a, b] = genBorrowPair(R, 2, 9);
      const ans = a - b;
      return {
        question: '다음을 계산하세요.\n$' + a + '-' + b + '=$ □',
        answer: ans,
        solution: '십의 자리에서 $10$을 받아내림하여 계산하면 $' + a + '-' + b + '=' + ans + '$이다.'
      };
    }
  });

  // e202c05: 6쪽 - 화살표 연산이 달린 뺄셈 표
  T.push({
    id: 'e202c05',
    name: '표에서 일정한 수를 빼기',
    pages: [6],
    level: 2,
    gen(R) {
      const subT = R.int(1, 3), subU = R.int(4, 9);
      const sub = subT * 10 + subU;
      const pool = [];
      for (let t = subT + 1; t <= 9; t++) {
        for (let u = 0; u < subU; u++) {
          pool.push(t * 10 + u);
        }
      }
      const picked = R.sample(pool, 4).sort((x, y) => x - y);
      const ans = picked.map(v => v - sub);
      const correct = ans.join(', ');
      const wrongs = [
        [ans[0] + 10, ans[1], ans[2], ans[3]].join(', '),
        [ans[0], ans[1] + 10, ans[2], ans[3]].join(', '),
        [ans[0], ans[1], ans[2] + 1, ans[3]].join(', '),
        [ans[0], ans[1], ans[2], ans[3] - 1].join(', '),
        [ans[0] - 1, ans[1] + 1, ans[2], ans[3]].join(', '),
        ans.map(v => v + 10).join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubTableArce102b',
          input: {
            op: '-' + sub,
            rows: [
              [picked[0], '㉠'],
              [picked[1], '㉡'],
              [picked[2], '㉢'],
              [picked[3], '㉣']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '왼쪽 수에서 각각 $' + sub + '$' + H.josa(sub, '을를') + ' 빼면 ㉠은 $' + ans[0] + '$, ㉡은 $' + ans[1] + '$, ㉢은 $' + ans[2] + '$, ㉣은 $' + ans[3] + '$이다.'
      };
    }
  });

  // e202c06: 8쪽 - 가로·세로 뺄셈 격자 표
  T.push({
    id: 'e202c06',
    name: '가로와 세로로 빼는 격자 표',
    pages: [8],
    level: 2,
    gen(R) {
      let a11, a12, a21, a22;
      while (true) {
        const t11 = R.int(6, 9), u11 = R.int(0, 5);
        const t12 = R.int(3, t11 - 1), u12 = R.int(u11 + 1, 7);
        const t21 = R.int(3, t11 - 1), u21 = R.int(u11 + 1, 7);
        const t22 = R.int(1, Math.min(t12, t21) - 1), u22 = R.int(Math.max(u12, u21) + 1, 9);
        a11 = t11 * 10 + u11;
        a12 = t12 * 10 + u12;
        a21 = t21 * 10 + u21;
        a22 = t22 * 10 + u22;
        if (a11 !== a12 && a21 !== a22) break;
      }
      const g1 = a11 - a12, g2 = a21 - a22, g3 = a11 - a21, g4 = a12 - a22;
      const correct = [g1, g2, g3, g4].join(', ');
      const wrongs = [
        [g1 + 10, g2, g3, g4].join(', '),
        [g1, g2 + 10, g3, g4].join(', '),
        [g1, g2, g3 + 10, g4].join(', '),
        [g1, g2, g3, g4 + 10].join(', '),
        [g3, g4, g1, g2].join(', '),
        [g1 - 1, g2 + 1, g3, g4].join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '화살표 방향으로 계산할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubGridArrows2x2e202c',
          input: {
            nums: [[a11, a12], [a21, a22]],
            right: ['㉠', '㉡'],
            bottom: ['㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가로로 빼면 $' + a11 + '-' + a12 + '=' + g1 + '$, $' + a21 + '-' + a22 + '=' + g2 + '$이고, 세로로 빼면 $' + a11 + '-' + a21 + '=' + g3 + '$, $' + a12 + '-' + a22 + '=' + g4 + '$이다.'
      };
    }
  });

  // e202c07: 9쪽 (1)(3)(5)(7) - 덧셈식을 뺄셈식 2개로 나타내기 (일부 수 제시)
  T.push({
    id: 'e202c07',
    name: '덧셈식을 2개의 뺄셈식으로 나타내기 (일부 빈칸)',
    pages: [9],
    level: 2,
    gen(R) {
      const [c, a] = genBorrowPair(R, 4, 9);
      const b = c - a;
      const style = R.int(1, 3);
      let branches, ansArr;
      if (style === 1) {
        branches = [c + ' - [㉠] = ' + b, '[㉡] - ' + b + ' = ' + a];
        ansArr = [a, c];
      } else if (style === 2) {
        branches = [c + ' - [㉠] = [㉡]', c + ' - ' + b + ' = [㉢]'];
        ansArr = [a, b, a];
      } else {
        branches = [c + ' - [㉠] = ' + b, c + ' - [㉡] = [㉢]'];
        ansArr = [a, b, a];
      }
      const correct = ansArr.join(', ');
      const wrongs = ansArr.length === 2
        ? [
            [b, c].join(', '),
            [c, a].join(', '),
            [a, b].join(', '),
            [a + 10, c].join(', '),
            [b, a].join(', ')
          ]
        : [
            [a, b, c].join(', '),
            [a, b, b].join(', '),
            [b, a, b].join(', '),
            [c, b, a].join(', '),
            [a, c, b].join(', ')
          ];
      const ch = H.choices(R, correct, wrongs);
      const labels = ansArr.length === 2 ? '㉠, ㉡' : '㉠, ㉡, ㉢';
      return {
        question: '덧셈식을 뺄셈식으로 나타낼 때 ' + labels + '에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawRelatedEqsE37H',
          input: {
            mode: 'arrowBranch',
            layout: 'below',
            sourceEq: a + ' + ' + b + ' = ' + c,
            branches
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '+' + b + '=' + c + '$를 두 개의 뺄셈식으로 나타내면 $' + c + '-' + a + '=' + b + '$, $' + c + '-' + b + '=' + a + '$이다.'
      };
    }
  });

  // e202c08: 9쪽 (2)(4)(6)(8) - 뺄셈식을 덧셈식 2개로 나타내기 (일부 수 제시)
  T.push({
    id: 'e202c08',
    name: '뺄셈식을 2개의 덧셈식으로 나타내기 (일부 빈칸)',
    pages: [9],
    level: 2,
    gen(R) {
      const [c, a] = genBorrowPair(R, 4, 8);
      const b = c - a;
      const style = R.int(1, 2);
      let branches, ansArr;
      if (style === 1) {
        branches = ['[㉠] + ' + a + ' = ' + c, '[㉡] + ' + b + ' = ' + c];
        ansArr = [b, a];
      } else {
        branches = ['[㉠] + ' + a + ' = [㉡]', a + ' + [㉢] = ' + c];
        ansArr = [b, c, b];
      }
      const correct = ansArr.join(', ');
      const wrongs = ansArr.length === 2
        ? [
            [a, b].join(', '),
            [c, a].join(', '),
            [b, c].join(', '),
            [a, c].join(', '),
            [b + 10, a].join(', ')
          ]
        : [
            [a, c, b].join(', '),
            [b, a, c].join(', '),
            [b, c, a].join(', '),
            [c, b, a].join(', '),
            [a, c, a].join(', ')
          ];
      const ch = H.choices(R, correct, wrongs);
      const labels = ansArr.length === 2 ? '㉠, ㉡' : '㉠, ㉡, ㉢';
      return {
        question: '뺄셈식을 덧셈식으로 나타낼 때 ' + labels + '에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawRelatedEqsE37H',
          input: {
            mode: 'arrowBranch',
            layout: 'below',
            sourceEq: c + ' - ' + a + ' = ' + b,
            branches
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + c + '-' + a + '=' + b + '$를 두 개의 덧셈식으로 나타내면 $' + b + '+' + a + '=' + c + '$, $' + a + '+' + b + '=' + c + '$이다.'
      };
    }
  });

  // e202c09: 10쪽 (1)(3)(5)(7) - 선분 그림을 보고 덧셈식을 뺄셈식으로 나타내기
  T.push({
    id: 'e202c09',
    name: '선분 그림을 보고 덧셈식을 뺄셈식으로 나타내기',
    pages: [10],
    level: 2,
    gen(R) {
      const [c, a] = genBorrowPair(R, 3, 9);
      const b = c - a;
      const style = R.int(1, 2);
      let branchEqs, ansArr;
      if (style === 1) {
        branchEqs = [c + ' - [㉠] = ' + b, '[㉡] - ' + b + ' = ' + a];
        ansArr = [a, c];
      } else {
        branchEqs = [c + ' - [㉠] = [㉡]', c + ' - ' + b + ' = [㉢]'];
        ansArr = [a, b, a];
      }
      const correct = ansArr.join(', ');
      const wrongs = ansArr.length === 2
        ? [
            [b, c].join(', '),
            [c, a].join(', '),
            [a, b].join(', '),
            [b, a].join(', '),
            [a + 10, c].join(', ')
          ]
        : [
            [a, b, c].join(', '),
            [a, b, b].join(', '),
            [b, a, b].join(', '),
            [c, b, a].join(', '),
            [a, c, b].join(', ')
          ];
      const ch = H.choices(R, correct, wrongs);
      const labels = ansArr.length === 2 ? '㉠, ㉡' : '㉠, ㉡, ㉢';
      return {
        question: '그림을 보고 덧셈식을 뺄셈식으로 나타낼 때 ' + labels + '에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPartWholeE37H',
          input: {
            style: 'line',
            total: c,
            left: a,
            right: b,
            mainEq: a + ' + ' + b + ' = ' + c,
            branchEqs
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '전체가 $' + c + '$이고 두 부분이 $' + a + '$, $' + b + '$이므로 $' + c + '-' + a + '=' + b + '$, $' + c + '-' + b + '=' + a + '$이다.'
      };
    }
  });

  // e202c10: 10쪽 (2)(4)(6)(8) - 선분 그림을 보고 뺄셈식을 덧셈식으로 나타내기
  T.push({
    id: 'e202c10',
    name: '선분 그림을 보고 뺄셈식을 덧셈식으로 나타내기',
    pages: [10],
    level: 2,
    gen(R) {
      const [c, a] = genBorrowPair(R, 4, 9);
      const b = c - a;
      const style = R.int(1, 2);
      let branchEqs, ansArr;
      if (style === 1) {
        branchEqs = ['[㉠] + ' + a + ' = ' + c, '[㉡] + ' + b + ' = ' + c];
        ansArr = [b, a];
      } else {
        branchEqs = ['[㉠] + ' + a + ' = [㉡]', a + ' + [㉢] = ' + c];
        ansArr = [b, c, b];
      }
      const correct = ansArr.join(', ');
      const wrongs = ansArr.length === 2
        ? [
            [a, b].join(', '),
            [c, a].join(', '),
            [b, c].join(', '),
            [a, c].join(', '),
            [b + 10, a].join(', ')
          ]
        : [
            [a, c, b].join(', '),
            [b, a, c].join(', '),
            [b, c, a].join(', '),
            [c, b, a].join(', '),
            [a, c, a].join(', ')
          ];
      const ch = H.choices(R, correct, wrongs);
      const labels = ansArr.length === 2 ? '㉠, ㉡' : '㉠, ㉡, ㉢';
      return {
        question: '그림을 보고 뺄셈식을 덧셈식으로 나타낼 때 ' + labels + '에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPartWholeE37H',
          input: {
            style: 'line',
            total: c,
            left: a,
            right: b,
            mainEq: c + ' - ' + a + ' = ' + b,
            branchEqs
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + c + '-' + a + '=' + b + '$를 두 개의 덧셈식으로 나타내면 $' + b + '+' + a + '=' + c + '$, $' + a + '+' + b + '=' + c + '$이다.'
      };
    }
  });

  // e202c11: 11쪽 - 덧셈식과 뺄셈식의 관계로 식 전체 나타내기
  T.push({
    id: 'e202c11',
    name: '덧셈식을 뺄셈식으로, 뺄셈식을 덧셈식으로 나타내기',
    pages: [11],
    level: 2,
    gen(R) {
      const [c, a] = genBorrowPair(R, 4, 9);
      const b = c - a;
      const isAdd = R.int(0, 1) === 0;
      if (isAdd) {
        const correct = c + ' − ' + a + ' = ' + b + ', ' + c + ' − ' + b + ' = ' + a;
        const wrongs = [
          c + ' − ' + a + ' = ' + a + ', ' + c + ' − ' + b + ' = ' + b,
          b + ' − ' + a + ' = ' + c + ', ' + a + ' − ' + b + ' = ' + c,
          c + ' − ' + b + ' = ' + b + ', ' + c + ' − ' + a + ' = ' + a,
          (c + 10) + ' − ' + a + ' = ' + b + ', ' + c + ' − ' + b + ' = ' + a,
          c + ' + ' + a + ' = ' + b + ', ' + c + ' + ' + b + ' = ' + a
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 덧셈식을 뺄셈식 2개로 바르게 나타낸 것을 고르세요.',
          figure: {
            tool: 'drawRelatedEqsE37H',
            input: {
              mode: 'arrowBranch',
              layout: 'below',
              sourceEq: a + ' + ' + b + ' = ' + c,
              branches: ['[㉠] - [㉡] = [㉢]', '[㉣] - [㉤] = [㉥]']
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '덧셈식 $' + a + '+' + b + '=' + c + '$를 뺄셈식 2개로 나타내면 $' + c + '-' + a + '=' + b + '$, $' + c + '-' + b + '=' + a + '$이다.'
        };
      } else {
        const correct = b + ' + ' + a + ' = ' + c + ', ' + a + ' + ' + b + ' = ' + c;
        const wrongs = [
          c + ' + ' + a + ' = ' + b + ', ' + c + ' + ' + b + ' = ' + a,
          b + ' + ' + c + ' = ' + a + ', ' + a + ' + ' + c + ' = ' + b,
          b + ' + ' + a + ' = ' + (c - 10) + ', ' + a + ' + ' + b + ' = ' + (c - 10),
          b + ' + ' + b + ' = ' + c + ', ' + a + ' + ' + a + ' = ' + c,
          c + ' − ' + b + ' = ' + a + ', ' + b + ' + ' + a + ' = ' + c
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 뺄셈식을 덧셈식 2개로 바르게 나타낸 것을 고르세요.',
          figure: {
            tool: 'drawRelatedEqsE37H',
            input: {
              mode: 'arrowBranch',
              layout: 'below',
              sourceEq: c + ' - ' + a + ' = ' + b,
              branches: ['[㉠] + [㉡] = [㉢]', '[㉣] + [㉤] = [㉥]']
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '뺄셈식 $' + c + '-' + a + '=' + b + '$를 덧셈식 2개로 나타내면 $' + b + '+' + a + '=' + c + '$, $' + a + '+' + b + '=' + c + '$이다.'
        };
      }
    }
  });

  // e202c12: 12쪽 - 계산을 하고 덧셈식·뺄셈식 관계로 나타내기
  T.push({
    id: 'e202c12',
    name: '계산을 하고 덧셈식을 뺄셈식으로, 뺄셈식을 덧셈식으로 나타내기',
    pages: [12],
    level: 3,
    gen(R) {
      const [c, a] = genBorrowPair(R, 5, 9);
      const b = c - a;
      const isAdd = R.int(0, 1) === 0;
      if (isAdd) {
        const correct = '㉠ ' + c + ',  ' + c + ' − ' + a + ' = ' + b + ',  ' + c + ' − ' + b + ' = ' + a;
        const wrongs = [
          '㉠ ' + (c - 10) + ',  ' + (c - 10) + ' − ' + a + ' = ' + b + ',  ' + (c - 10) + ' − ' + b + ' = ' + a,
          '㉠ ' + c + ',  ' + a + ' − ' + b + ' = ' + c + ',  ' + b + ' − ' + a + ' = ' + c,
          '㉠ ' + (c + 10) + ',  ' + (c + 10) + ' − ' + a + ' = ' + b + ',  ' + (c + 10) + ' − ' + b + ' = ' + a,
          '㉠ ' + c + ',  ' + c + ' − ' + a + ' = ' + a + ',  ' + c + ' − ' + b + ' = ' + b,
          '㉠ ' + (c - 1) + ',  ' + (c - 1) + ' − ' + a + ' = ' + b + ',  ' + (c - 1) + ' − ' + b + ' = ' + a
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '덧셈을 계산하여 ㉠을 구하고 뺄셈식 2개로 바르게 나타낸 것을 고르세요.',
          figure: {
            tool: 'drawRelatedEqsE37H',
            input: {
              mode: 'arrowBranch',
              layout: 'below',
              sourceEq: a + ' + ' + b + ' = ㉠',
              branches: ['[㉡] - [㉢] = [㉣]', '[㉤] - [㉥] = [㉦]']
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + a + '+' + b + '=' + c + '$이므로 ㉠은 $' + c + '$이고, 뺄셈식 2개로 나타내면 $' + c + '-' + a + '=' + b + '$, $' + c + '-' + b + '=' + a + '$이다.'
        };
      } else {
        const correct = '㉠ ' + b + ',  ' + b + ' + ' + a + ' = ' + c + ',  ' + a + ' + ' + b + ' = ' + c;
        const wrongs = [
          '㉠ ' + (b + 10) + ',  ' + (b + 10) + ' + ' + a + ' = ' + c + ',  ' + a + ' + ' + (b + 10) + ' = ' + c,
          '㉠ ' + b + ',  ' + c + ' + ' + a + ' = ' + b + ',  ' + a + ' + ' + c + ' = ' + b,
          '㉠ ' + (b - 1) + ',  ' + (b - 1) + ' + ' + a + ' = ' + c + ',  ' + a + ' + ' + (b - 1) + ' = ' + c,
          '㉠ ' + b + ',  ' + b + ' + ' + c + ' = ' + a + ',  ' + c + ' + ' + b + ' = ' + a,
          '㉠ ' + (b + 1) + ',  ' + (b + 1) + ' + ' + a + ' = ' + c + ',  ' + a + ' + ' + (b + 1) + ' = ' + c
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '뺄셈을 계산하여 ㉠을 구하고 덧셈식 2개로 바르게 나타낸 것을 고르세요.',
          figure: {
            tool: 'drawRelatedEqsE37H',
            input: {
              mode: 'arrowBranch',
              layout: 'below',
              sourceEq: c + ' − ' + a + ' = ㉠',
              branches: ['[㉡] + [㉢] = [㉣]', '[㉤] + [㉥] = [㉦]']
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + c + '-' + a + '=' + b + '$이므로 ㉠은 $' + b + '$이고, 덧셈식 2개로 나타내면 $' + b + '+' + a + '=' + c + '$, $' + a + '+' + b + '=' + c + '$이다.'
        };
      }
    }
  });

  // e202c13: 13쪽 - 덧셈식에서 ★의 값 구하기 (과정이 있는 식)
  T.push({
    id: 'e202c13',
    name: '뺄셈식을 이용하여 덧셈식의 ★ 값 구하기',
    pages: [13],
    level: 2,
    gen(R) {
      const [c, a] = genBorrowPair(R, 4, 9);
      const star = c - a;
      const starFirst = R.int(0, 1) === 1;
      const topEq = starFirst ? '★ + ' + a + ' = ' + c : a + ' + ★ = ' + c;
      const blankLeft = R.int(0, 1) === 1;
      let subLeft, subRight, g1, g2;
      if (blankLeft) {
        subLeft = '㉠';
        subRight = String(a);
        g1 = c;
        g2 = star;
      } else {
        subLeft = String(c);
        subRight = '㉠';
        g1 = a;
        g2 = star;
      }
      const correct = g1 + ', ' + g2;
      const wrongs = [
        g1 + ', ' + (g2 + 10),
        (blankLeft ? a : c) + ', ' + g2,
        g2 + ', ' + g1,
        g1 + ', ' + (g2 - 1),
        (g1 + 10) + ', ' + g2,
        (blankLeft ? a : c) + ', ' + (g2 + 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '덧셈과 뺄셈의 관계를 이용하여 ★의 값을 구할 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStarSolveFlowe202c',
          input: { topEq, subLeft, subRight, starVal: '㉡' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + c + '-' + a + '=★$이므로 ㉠은 $' + g1 + '$이고, 계산하면 ★인 ㉡은 $' + star + '$이다.'
      };
    }
  });

  // e202c14: 14쪽 - 덧셈식에서 □의 값 구하기
  T.push({
    id: 'e202c14',
    name: '덧셈식에서 □의 값 구하기',
    pages: [14],
    level: 2,
    gen(R) {
      const [c, a] = genBorrowPair(R, 3, 9);
      const ans = c - a;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n$' + a + '+$ □ $=' + c + '$',
        answer: ans,
        solution: '덧셈과 뺄셈의 관계에 따라 $' + c + '-' + a + '=' + ans + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  return {
    unit: 'e202c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e202c',e)}}
