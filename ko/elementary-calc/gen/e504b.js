// ---- e504b
if(!CALLS['e504b']){CALLS['e504b']=1;try{
/**
 * drawOpGrid2x2e504b(input) : 2×2 분수 덧셈·뺄셈 표(위쪽·왼쪽 화살표에 연산 기호, 2×2 입력 칸과 오른쪽·아래쪽 결과 칸)를 그린다.
 * 필드:
 *   op: '+' | '−' (연산 기호)
 *   cells: [[r1c1, r1c2, r1res], [r2c1, r2c2, r2res], [c1res, c2res]]
 *          각 칸 문자열은 'n/d' (진분수), 'w n/d' (대분수), '㉠'~'㉣' 또는 '□' (빈칸)
 * 예시: { op: '+', cells: [['3/5', '2/3', '㉠'], ['5/6', '8/9', '㉡'], ['㉢', '㉣']] }
 */
function drawOpGrid2x2e504b(input) {
  const op = input.op === '-' ? '−' : (input.op || '+');
  const cells = input.cells || [['1/2', '1/3', '㉠'], ['1/4', '1/5', '㉡'], ['㉢', '㉣']];
  const W = 310, H = 250;
  const x0 = 64, y0 = 48, cw = 74, ch = 60;
  const out = [];
  out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">');

  // 위쪽 화살표와 연산 기호
  const ax1 = x0 + 8, ax2 = x0 + cw * 2 - 8, ay = 22, amx = (ax1 + ax2) / 2;
  out.push('<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 8) + '" y2="' + ay + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>');
  out.push('<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 12) + ',' + (ay - 7) + ' ' + (ax2 - 12) + ',' + (ay + 7) + '" fill="#ED764B"/>');
  out.push('<circle cx="' + amx + '" cy="' + ay + '" r="13" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>');
  out.push('<text x="' + amx + '" y="' + (ay + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + op + '</text>');

  // 왼쪽 화살표와 연산 기호
  const ly1 = y0 + 8, ly2 = y0 + ch * 2 - 8, lx = 30, lmy = (ly1 + ly2) / 2;
  out.push('<line x1="' + lx + '" y1="' + ly1 + '" x2="' + lx + '" y2="' + (ly2 - 8) + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>');
  out.push('<polygon points="' + lx + ',' + ly2 + ' ' + (lx - 7) + ',' + (ly2 - 12) + ' ' + (lx + 7) + ',' + (ly2 - 12) + '" fill="#ED764B"/>');
  out.push('<circle cx="' + lx + '" cy="' + lmy + '" r="13" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>');
  out.push('<text x="' + lx + '" y="' + (lmy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + op + '</text>');

  function renderCellContent(str, cx, cy) {
    const s = String(str || '').trim();
    if (!s) return;
    if (s === '□' || /^[㉠-㉭]$/.test(s)) {
      const bw = 32, bh = 32;
      out.push('<rect x="' + (cx - bw / 2) + '" y="' + (cy - bh / 2) + '" width="' + bw + '" height="' + bh + '" rx="5" fill="#FFFFFF" stroke="#E2553A" stroke-width="2"/>');
      if (s !== '□') {
        out.push('<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A">' + s + '</text>');
      }
      return;
    }
    const mMix = s.match(/^(\d+)\s+(\d+)\/(\d+)$/);
    if (mMix) {
      const w = mMix[1], n = mMix[2], d = mMix[3];
      const wx = cx - 14, fx = cx + 6;
      out.push('<text x="' + wx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + w + '</text>');
      out.push('<text x="' + fx + '" y="' + (cy - 6) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + n + '</text>');
      out.push('<line x1="' + (fx - 13) + '" y1="' + (cy - 1) + '" x2="' + (fx + 13) + '" y2="' + (cy - 1) + '" stroke="#1B3A5B" stroke-width="1.6"/>');
      out.push('<text x="' + fx + '" y="' + (cy + 16) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + d + '</text>');
      return;
    }
    const mFrac = s.match(/^(\d+)\/(\d+)$/);
    if (mFrac) {
      const n = mFrac[1], d = mFrac[2];
      out.push('<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + n + '</text>');
      out.push('<line x1="' + (cx - 13) + '" y1="' + (cy - 1) + '" x2="' + (cx + 13) + '" y2="' + (cy - 1) + '" stroke="#1B3A5B" stroke-width="1.6"/>');
      out.push('<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + d + '</text>');
      return;
    }
    out.push('<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + s + '</text>');
  }

  for (let r = 0; r < 3; r++) {
    const cols = r < 2 ? 3 : 2;
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      const isInput = r < 2 && c < 2;
      const fill = isInput ? '#D9F0E9' : '#FFFFFF';
      out.push('<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>');
      const val = (cells[r] && cells[r][c]) || '';
      renderCellContent(val, x + cw / 2, y + ch / 2);
    }
  }

  out.push('</svg>');
  return out.join('');
}

const NEW_TOOLS = {
  drawOpGrid2x2e504b: drawOpGrid2x2e504b
};

REGISTER((function (H) {
  const T = [];

  // 분수 도우미
  const DEN_PAIRS = [
    [2, 3], [2, 5], [2, 7], [2, 9],
    [3, 4], [3, 5], [3, 7], [3, 8], [3, 10],
    [4, 5], [4, 6], [4, 7], [4, 9], [4, 10],
    [5, 6], [5, 7], [5, 8], [5, 9], [5, 12],
    [6, 8], [6, 9], [6, 10], [6, 15],
    [7, 9], [7, 12], [8, 10], [8, 12], [8, 15],
    [9, 12], [9, 15], [10, 12], [10, 15], [12, 15], [15, 18], [15, 20]
  ];
  const MULT_PAIRS = [
    [2, 4], [2, 6], [2, 8], [2, 10], [2, 12],
    [3, 6], [3, 9], [3, 12], [3, 15], [3, 18],
    [4, 8], [4, 12], [4, 16], [4, 20],
    [5, 10], [5, 15], [5, 20],
    [6, 12], [6, 18], [7, 14], [7, 21],
    [8, 16], [8, 24], [9, 18], [9, 27], [11, 33]
  ];

  function texFrac(w, n, d) {
    if (n === 0) return String(w);
    const g = H.gcd(n, d);
    const nn = n / g, dd = d / g;
    const extraW = Math.floor(nn / dd);
    const rem = nn % dd;
    const tw = w + extraW;
    if (rem === 0) return String(tw);
    return (tw > 0 ? tw : '') + '\\frac{' + rem + '}{' + dd + '}';
  }

  function texChoice(w, n, d) {
    return '$' + texFrac(w, n, d) + '$';
  }

  function toolFrac(w, n, d) {
    const g = H.gcd(n, d);
    const nn = n / g, dd = d / g;
    if (w > 0) return 'M(' + w + ',' + nn + ',' + dd + ')';
    return 'F(' + nn + ',' + dd + ')';
  }

  function gridFrac(w, n, d) {
    const g = H.gcd(n, d);
    const nn = n / g, dd = d / g;
    if (w > 0) return w + ' ' + nn + '/' + dd;
    return nn + '/' + dd;
  }

  function pickNoBorrowSub(R, pool) {
    for (let tr = 0; tr < 200; tr++) {
      const pair = R.pick(pool);
      const flip = R.int(0, 1) === 1;
      const d1 = flip ? pair[1] : pair[0];
      const d2 = flip ? pair[0] : pair[1];
      const n1 = R.int(1, d1 - 1);
      const n2 = R.int(1, d2 - 1);
      if (H.gcd(n1, d1) !== 1 && R.int(0, 2) > 0) continue;
      if (H.gcd(n2, d2) !== 1 && R.int(0, 2) > 0) continue;
      const L = H.lcm(d1, d2);
      const c1 = n1 * (L / d1), c2 = n2 * (L / d2);
      if (c1 <= c2) continue;
      const w2 = R.int(1, 5);
      const w1 = R.int(w2 + 1, Math.min(7, w2 + 4));
      return { w1, n1, d1, w2, n2, d2, L, c1, c2 };
    }
    return { w1: 3, n1: 2, d1: 3, w2: 1, n2: 1, d2: 2, L: 6, c1: 4, c2: 3 };
  }

  function pickBorrowSub(R, pool) {
    for (let tr = 0; tr < 200; tr++) {
      const pair = R.pick(pool);
      const flip = R.int(0, 1) === 1;
      const d1 = flip ? pair[1] : pair[0];
      const d2 = flip ? pair[0] : pair[1];
      const n1 = R.int(1, d1 - 1);
      const n2 = R.int(1, d2 - 1);
      if (H.gcd(n1, d1) !== 1 && R.int(0, 2) > 0) continue;
      if (H.gcd(n2, d2) !== 1 && R.int(0, 2) > 0) continue;
      const L = H.lcm(d1, d2);
      const c1 = n1 * (L / d1), c2 = n2 * (L / d2);
      if (c1 >= c2) continue;
      const w2 = R.int(1, 5);
      const w1 = R.int(w2 + 1, Math.min(8, w2 + 4));
      return { w1, n1, d1, w2, n2, d2, L, c1, c2 };
    }
    return { w1: 3, n1: 1, d1: 3, w2: 1, n2: 5, d2: 6, L: 6, c1: 2, c2: 5 };
  }

  function makeMixedSubWrongs(w, num, L, n1, d1, n2, d2) {
    const list = [];
    if (w > 1) list.push(texChoice(w - 1, num, L));
    list.push(texChoice(w + 1, num, L));
    if (num > 1) list.push(texChoice(w, num - 1, L));
    if (num + 1 < L) list.push(texChoice(w, num + 1, L));
    if (num + 2 < L) list.push(texChoice(w, num + 2, L));
    if (num > 2) list.push(texChoice(w, num - 2, L));
    const rawDiff = Math.abs(n1 - n2) || 1;
    list.push(texChoice(w, rawDiff, L));
    list.push(texChoice(w + 1, rawDiff, L));
    return list;
  }

  // 1. p1: 받아내림이 없는 (대분수)-(대분수) 계산
  T.push({
    id: 'e504b01',
    name: '받아내림이 없는 (대분수)−(대분수) 계산하기',
    pages: [1],
    level: 2,
    gen(R) {
      const pool = DEN_PAIRS.concat(MULT_PAIRS);
      const P = pickNoBorrowSub(R, pool);
      const { w1, n1, d1, w2, n2, d2, L, c1, c2 } = P;
      const rw = w1 - w2, rn = c1 - c2;
      const correct = texChoice(rw, rn, L);
      const wrongs = makeMixedSubWrongs(rw, rn, L, n1, d1, n2, d2);
      const { choices, answer } = H.choices(R, correct, wrongs);
      const qExpr = w1 + '\\frac{' + n1 + '}{' + d1 + '}-' + w2 + '\\frac{' + n2 + '}{' + d2 + '}';
      const step1 = w1 + '\\frac{' + c1 + '}{' + L + '}-' + w2 + '\\frac{' + c2 + '}{' + L + '}';
      const resTex = texFrac(rw, rn, L);
      return {
        question: '다음을 계산했을 때 알맞은 값을 고르세요.\n$' + qExpr + '$',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [toolFrac(w1, n1, d1) + ' - ' + toolFrac(w2, n2, d2)]
          }
        },
        choices,
        answer,
        solution: '$' + qExpr + '=' + step1 + '=' + resTex + '$이다.'
      };
    }
  });

  // 2. p2: 받아내림이 없는 (대분수)-(대분수) 화살표 연산
  T.push({
    id: 'e504b02',
    name: '받아내림이 없는 (대분수)−(대분수) 화살표 빈칸 채우기',
    pages: [2],
    level: 2,
    gen(R) {
      const pool = DEN_PAIRS.concat(MULT_PAIRS);
      const P = pickNoBorrowSub(R, pool);
      const { w1, n1, d1, w2, n2, d2, L, c1, c2 } = P;
      const rw = w1 - w2, rn = c1 - c2;
      const correct = texChoice(rw, rn, L);
      const wrongs = makeMixedSubWrongs(rw, rn, L, n1, d1, n2, d2);
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['노랑', '초록', '파랑', '분홍', '보라']);
      const qExpr = w1 + '\\frac{' + n1 + '}{' + d1 + '}-' + w2 + '\\frac{' + n2 + '}{' + d2 + '}';
      const step1 = w1 + '\\frac{' + c1 + '}{' + L + '}-' + w2 + '\\frac{' + c2 + '}{' + L + '}';
      const resTex = texFrac(rw, rn, L);
      return {
        question: '그림을 보고 ㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracFlowE171H',
          input: {
            mode: 'arcFlow',
            start: toolFrac(w1, n1, d1),
            ops: ['- ' + toolFrac(w2, n2, d2)],
            end: '[㉠]',
            boxColor: color
          }
        },
        choices,
        answer,
        solution: '$' + qExpr + '=' + step1 + '=' + resTex + '$이므로 ㉠에 알맞은 수는 $' + resTex + '$이다.'
      };
    }
  });

  // 3. p3 (1)(3)(5): 받아내림이 있는 대분수의 뺄셈 - 자연수 부분에서 1을 받아내림하여 계산하는 과정
  T.push({
    id: 'e504b03',
    name: '받아내림이 있는 (대분수)−(대분수) 과정 채우기 (받아내림 방법)',
    pages: [3],
    level: 3,
    gen(R) {
      const smallPairs = [
        [2, 3], [2, 5], [2, 6], [3, 4], [3, 5], [3, 6], [4, 5], [4, 6], [5, 6], [6, 8], [4, 8]
      ];
      const P = pickBorrowSub(R, smallPairs);
      const { w1, n1, d1, w2, n2, d2, L, c1, c2 } = P;
      const b1 = c1 + L;
      const rw = w1 - 1 - w2;
      const rn = b1 - c2;
      const resTool = toolFrac(rw, rn, L);
      const resTex = texFrac(rw, rn, L);
      // ㉠: c1 (또는 c2), ㉡: b1, ㉢: 결과 분자 rn (기약 전 분자)
      const correct = '$' + c1 + '$, $' + b1 + '$, $' + rn + '$';
      const wrongs = [
        '$' + c1 + '$, $' + (c1 + d1) + '$, $' + rn + '$',
        '$' + n1 + '$, $' + b1 + '$, $' + rn + '$',
        '$' + c1 + '$, $' + b1 + '$, $' + (c2 - c1) + '$',
        '$' + c2 + '$, $' + b1 + '$, $' + rn + '$',
        '$' + c1 + '$, $' + (b1 - 1) + '$, $' + (rn - 1 > 0 ? rn - 1 : rn + 1) + '$',
        '$' + (c1 + 1) + '$, $' + (b1 + 1) + '$, $' + (rn + 1) + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const line1 = toolFrac(w1, n1, d1) + ' - ' + toolFrac(w2, n2, d2) + ' = ' + w1 + ' F([㉠],' + L + ') - ' + w2 + ' F(' + c2 + ',' + L + ')';
      const line2 = '= ' + (w1 - 1) + ' F([㉡],' + L + ') - ' + w2 + ' F(' + c2 + ',' + L + ') = ' + rw + ' F([㉢],' + L + ')' + (H.gcd(rn, L) > 1 ? ' = ' + resTool : '');
      return {
        question: '다음은 자연수 부분에서 $1$을 받아내림하여 대분수의 뺄셈을 계산하는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: {
            mode: 'box',
            boxed: true,
            align: 'left',
            lines: [line1, line2]
          }
        },
        choices,
        answer,
        solution: '두 분수를 통분하면 $' + w1 + '\\frac{' + c1 + '}{' + L + '}-' + w2 + '\\frac{' + c2 + '}{' + L + '}$이고, 자연수에서 $1$을 받아내림하면 $' + (w1 - 1) + '\\frac{' + b1 + '}{' + L + '}-' + w2 + '\\frac{' + c2 + '}{' + L + '}=' + rw + '\\frac{' + rn + '}{' + L + '}$이다. 따라서 ㉠은 $' + c1 + '$, ㉡은 $' + b1 + '$, ㉢은 $' + rn + '$이다.'
      };
    }
  });

  // 4. p3 (2)(4)(6): 받아내림이 있는 대분수의 뺄셈 - 가분수로 나타내어 계산하는 과정
  T.push({
    id: 'e504b04',
    name: '받아내림이 있는 (대분수)−(대분수) 과정 채우기 (가분수 방법)',
    pages: [3],
    level: 3,
    gen(R) {
      const smallPairs = [
        [2, 3], [2, 5], [2, 6], [3, 4], [3, 5], [3, 6], [4, 5], [4, 6], [5, 6], [6, 8], [4, 8]
      ];
      const P = pickBorrowSub(R, smallPairs);
      const { w1, n1, d1, w2, n2, d2, L, c1, c2 } = P;
      const imp1 = w1 * d1 + n1;
      const imp2 = w2 * d2 + n2;
      const t1 = imp1 * (L / d1);
      const t2 = imp2 * (L / d2);
      const diff = t1 - t2;
      const rw = Math.floor(diff / L);
      const rn = diff % L;
      const resTool = toolFrac(rw, rn, L);
      // ㉠: imp1, ㉡: t1, ㉢: diff
      const correct = '$' + imp1 + '$, $' + t1 + '$, $' + diff + '$';
      const wrongs = [
        '$' + (w1 + n1) + '$, $' + t1 + '$, $' + diff + '$',
        '$' + imp1 + '$, $' + (t1 - L) + '$, $' + diff + '$',
        '$' + imp1 + '$, $' + t1 + '$, $' + (diff + L) + '$',
        '$' + imp2 + '$, $' + t2 + '$, $' + diff + '$',
        '$' + imp1 + '$, $' + t1 + '$, $' + (diff - 2 > 0 ? diff - 2 : diff + 2) + '$',
        '$' + (imp1 + 1) + '$, $' + (t1 + L / d1) + '$, $' + (diff + 1) + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const line1 = toolFrac(w1, n1, d1) + ' - ' + toolFrac(w2, n2, d2) + ' = F([㉠],' + d1 + ') - F(' + imp2 + ',' + d2 + ')';
      const line2 = '= F([㉡],' + L + ') - F(' + t2 + ',' + L + ') = F([㉢],' + L + ') = ' + resTool;
      return {
        question: '다음은 대분수를 가분수로 나타내어 계산하는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: {
            mode: 'box',
            boxed: true,
            align: 'left',
            lines: [line1, line2]
          }
        },
        choices,
        answer,
        solution: '대분수를 가분수로 나타내면 $\\frac{' + imp1 + '}{' + d1 + '}-\\frac{' + imp2 + '}{' + d2 + '}=\\frac{' + t1 + '}{' + L + '}-\\frac{' + t2 + '}{' + L + '}=\\frac{' + diff + '}{' + L + '}=' + texFrac(rw, rn, L) + '$이다. 따라서 ㉠은 $' + imp1 + '$, ㉡은 $' + t1 + '$, ㉢은 $' + diff + '$이다.'
      };
    }
  });

  // 5. p4, p5: 받아내림이 있는 (대분수)-(대분수) 계산
  T.push({
    id: 'e504b05',
    name: '받아내림이 있는 (대분수)−(대분수) 계산하기',
    pages: [4, 5],
    level: 3,
    gen(R) {
      const pool = DEN_PAIRS.concat(MULT_PAIRS);
      const P = pickBorrowSub(R, pool);
      const { w1, n1, d1, w2, n2, d2, L, c1, c2 } = P;
      const b1 = c1 + L;
      const rw = w1 - 1 - w2;
      const rn = b1 - c2;
      const correct = texChoice(rw, rn, L);
      const wrongs = makeMixedSubWrongs(rw, rn, L, n1, d1, n2, d2);
      wrongs.push(texChoice(w1 - w2, c2 - c1, L));
      const { choices, answer } = H.choices(R, correct, wrongs);
      const qExpr = w1 + '\\frac{' + n1 + '}{' + d1 + '}-' + w2 + '\\frac{' + n2 + '}{' + d2 + '}';
      const step1 = (w1 - 1) + '\\frac{' + b1 + '}{' + L + '}-' + w2 + '\\frac{' + c2 + '}{' + L + '}';
      const resTex = texFrac(rw, rn, L);
      return {
        question: '다음을 계산했을 때 알맞은 값을 고르세요.\n$' + qExpr + '$',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [toolFrac(w1, n1, d1) + ' - ' + toolFrac(w2, n2, d2)]
          }
        },
        choices,
        answer,
        solution: '$' + qExpr + '=' + step1 + '=' + resTex + '$이다.'
      };
    }
  });

  // 6. p6: 받아내림이 있는 (대분수)-(대분수) 화살표 연산
  T.push({
    id: 'e504b06',
    name: '받아내림이 있는 (대분수)−(대분수) 화살표 빈칸 채우기',
    pages: [6],
    level: 3,
    gen(R) {
      const pool = DEN_PAIRS.concat(MULT_PAIRS);
      const P = pickBorrowSub(R, pool);
      const { w1, n1, d1, w2, n2, d2, L, c1, c2 } = P;
      const b1 = c1 + L;
      const rw = w1 - 1 - w2;
      const rn = b1 - c2;
      const correct = texChoice(rw, rn, L);
      const wrongs = makeMixedSubWrongs(rw, rn, L, n1, d1, n2, d2);
      wrongs.push(texChoice(w1 - w2, c2 - c1, L));
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['노랑', '초록', '파랑', '분홍', '보라']);
      const qExpr = w1 + '\\frac{' + n1 + '}{' + d1 + '}-' + w2 + '\\frac{' + n2 + '}{' + d2 + '}';
      const step1 = (w1 - 1) + '\\frac{' + b1 + '}{' + L + '}-' + w2 + '\\frac{' + c2 + '}{' + L + '}';
      const resTex = texFrac(rw, rn, L);
      return {
        question: '그림을 보고 ㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracFlowE171H',
          input: {
            mode: 'arcFlow',
            start: toolFrac(w1, n1, d1),
            ops: ['- ' + toolFrac(w2, n2, d2)],
            end: '[㉠]',
            boxColor: color
          }
        },
        choices,
        answer,
        solution: '$' + qExpr + '=' + step1 + '=' + resTex + '$이므로 ㉠에 알맞은 수는 $' + resTex + '$이다.'
      };
    }
  });

  // 7. p7 (1)~(6): 진분수끼리의 덧셈 계산하기
  T.push({
    id: 'e504b07',
    name: '분모가 다른 진분수의 덧셈 계산하기',
    pages: [7],
    level: 2,
    gen(R) {
      const pool = [
        [2, 5], [3, 6], [4, 8], [4, 7], [7, 14], [3, 9],
        [2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [6, 8], [6, 9], [5, 10], [4, 12], [6, 15]
      ];
      const pair = R.pick(pool);
      const flip = R.int(0, 1) === 1;
      const d1 = flip ? pair[1] : pair[0];
      const d2 = flip ? pair[0] : pair[1];
      let n1 = R.int(1, d1 - 1);
      let n2 = R.int(1, d2 - 1);
      if (H.gcd(n1, d1) > 1 && d1 > 4) n1 = 1;
      if (H.gcd(n2, d2) > 1 && d2 > 4) n2 = 1;
      const L = H.lcm(d1, d2);
      const c1 = n1 * (L / d1), c2 = n2 * (L / d2);
      const sum = c1 + c2;
      const correct = texChoice(0, sum, L);
      const wrongs = [
        texChoice(0, sum + 1, L),
        sum > 1 ? texChoice(0, sum - 1, L) : texChoice(0, sum + 3, L),
        texChoice(0, sum + 2, L),
        texChoice(0, n1 + n2, d1 + d2),
        texChoice(0, n1 + n2, L),
        sum > 2 ? texChoice(0, sum - 2, L) : texChoice(0, sum + 4, L)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const qExpr = '\\frac{' + n1 + '}{' + d1 + '}+\\frac{' + n2 + '}{' + d2 + '}';
      const step1 = '\\frac{' + c1 + '}{' + L + '}+\\frac{' + c2 + '}{' + L + '}';
      const resTex = texFrac(0, sum, L);
      return {
        question: '다음을 계산했을 때 알맞은 값을 고르세요.\n$' + qExpr + '$',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [toolFrac(0, n1, d1) + ' + ' + toolFrac(0, n2, d2)]
          }
        },
        choices,
        answer,
        solution: '$' + qExpr + '=' + step1 + '=' + resTex + '$이다.'
      };
    }
  });

  // 8. p7 (7)~(12): 대분수끼리의 덧셈 계산하기
  T.push({
    id: 'e504b08',
    name: '분모가 다른 대분수의 덧셈 계산하기',
    pages: [7],
    level: 2,
    gen(R) {
      const pool = [
        [5, 6], [6, 8], [4, 9], [3, 7], [11, 33], [10, 15],
        [3, 4], [4, 5], [5, 8], [6, 9], [8, 12], [9, 12], [6, 10], [4, 6]
      ];
      const pair = R.pick(pool);
      const flip = R.int(0, 1) === 1;
      const d1 = flip ? pair[1] : pair[0];
      const d2 = flip ? pair[0] : pair[1];
      let n1 = R.int(1, d1 - 1);
      let n2 = R.int(1, d2 - 1);
      const L = H.lcm(d1, d2);
      const c1 = n1 * (L / d1), c2 = n2 * (L / d2);
      const w1 = R.int(1, 3), w2 = R.int(1, 3);
      const sum = c1 + c2;
      const correct = texChoice(w1 + w2, sum, L);
      const wrongs = [
        texChoice(w1 + w2, sum + 1, L),
        sum > 1 ? texChoice(w1 + w2, sum - 1, L) : texChoice(w1 + w2, sum + 3, L),
        texChoice(w1 + w2 + 1, sum, L),
        w1 + w2 > 1 ? texChoice(w1 + w2 - 1, sum, L) : texChoice(w1 + w2 + 2, sum, L),
        texChoice(w1 + w2, n1 + n2, L),
        texChoice(w1 + w2, sum + 2, L)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const qExpr = w1 + '\\frac{' + n1 + '}{' + d1 + '}+' + w2 + '\\frac{' + n2 + '}{' + d2 + '}';
      const step1 = w1 + '\\frac{' + c1 + '}{' + L + '}+' + w2 + '\\frac{' + c2 + '}{' + L + '}';
      const resTex = texFrac(w1 + w2, sum, L);
      return {
        question: '다음을 계산했을 때 알맞은 값을 고르세요.\n$' + qExpr + '$',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [toolFrac(w1, n1, d1) + ' + ' + toolFrac(w2, n2, d2)]
          }
        },
        choices,
        answer,
        solution: '$' + qExpr + '=' + step1 + '=' + resTex + '$이다.'
      };
    }
  });

  // 9. p8 (1)~(4): 진분수 2×2 가로·세로 덧셈 표 채우기
  T.push({
    id: 'e504b09',
    name: '진분수의 가로·세로 덧셈 표 빈칸 채우기',
    pages: [8],
    level: 3,
    gen(R) {
      const denSets = [
        [5, 3, 6, 9],
        [4, 8, 5, 10],
        [2, 10, 14, 7],
        [11, 8, 7, 6],
        [3, 4, 6, 8],
        [5, 4, 10, 8],
        [3, 5, 9, 15],
        [4, 6, 8, 12]
      ];
      const ds = R.pick(denSets);
      const d11 = ds[0], d12 = ds[1], d21 = ds[2], d22 = ds[3];
      const n11 = R.int(1, d11 - 1);
      const n12 = R.int(1, d12 - 1);
      const n21 = R.int(1, d21 - 1);
      const n22 = R.int(1, d22 - 1);

      function addF(na, da, nb, db) {
        const L = H.lcm(da, db);
        const s = na * (L / da) + nb * (L / db);
        return { s, L, tex: texFrac(0, s, L), grid: gridFrac(Math.floor(s / L), s % L, L) };
      }

      const r1 = addF(n11, d11, n12, d12);
      const r2 = addF(n21, d21, n22, d22);
      const c1 = addF(n11, d11, n21, d21);
      const c2 = addF(n12, d12, n22, d22);

      // 4개 결과 칸 중 2개를 ㉠, ㉡으로 묻고 나머지 2개는 채워 줌
      const mode = R.int(0, 1); // 0: 가로합 ㉠, 세로합 ㉡ / 1: 두 가로합 또는 두 세로합
      let cells, ansA, ansB, expA, expB;
      if (mode === 0) {
        cells = [
          [gridFrac(0, n11, d11), gridFrac(0, n12, d12), '㉠'],
          [gridFrac(0, n21, d21), gridFrac(0, n22, d22), r2.grid],
          ['㉡', c2.grid]
        ];
        ansA = r1;
        ansB = c1;
        expA = '\\frac{' + n11 + '}{' + d11 + '}+\\frac{' + n12 + '}{' + d12 + '}=' + r1.tex;
        expB = '\\frac{' + n11 + '}{' + d11 + '}+\\frac{' + n21 + '}{' + d21 + '}=' + c1.tex;
      } else {
        cells = [
          [gridFrac(0, n11, d11), gridFrac(0, n12, d12), r1.grid],
          [gridFrac(0, n21, d21), gridFrac(0, n22, d22), '㉠'],
          [c1.grid, '㉡']
        ];
        ansA = r2;
        ansB = c2;
        expA = '\\frac{' + n21 + '}{' + d21 + '}+\\frac{' + n22 + '}{' + d22 + '}=' + r2.tex;
        expB = '\\frac{' + n12 + '}{' + d12 + '}+\\frac{' + n22 + '}{' + d22 + '}=' + c2.tex;
      }

      const correct = '$' + ansA.tex + '$, $' + ansB.tex + '$';
      const wA1 = texFrac(0, ansA.s + 1, ansA.L);
      const wA2 = texFrac(0, Math.max(1, ansA.s - 1), ansA.L);
      const wB1 = texFrac(0, ansB.s + 1, ansB.L);
      const wB2 = texFrac(0, Math.max(1, ansB.s - 1), ansB.L);
      const wrongs = [
        '$' + wA1 + '$, $' + ansB.tex + '$',
        '$' + ansA.tex + '$, $' + wB1 + '$',
        '$' + wA2 + '$, $' + wB2 + '$',
        '$' + ansB.tex + '$, $' + ansA.tex + '$',
        '$' + wA1 + '$, $' + wB1 + '$',
        '$' + wA2 + '$, $' + ansB.tex + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '화살표 방향으로 두 분수를 더하여 빈칸을 채우려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOpGrid2x2e504b',
          input: { op: '+', cells }
        },
        choices,
        answer,
        solution: '㉠은 $' + expA + '$이고, ㉡은 $' + expB + '$이다.'
      };
    }
  });

  // 10. p8 (5)~(6): 대분수 2×2 가로·세로 덧셈 표 채우기
  T.push({
    id: 'e504b10',
    name: '대분수의 가로·세로 덧셈 표 빈칸 채우기',
    pages: [8],
    level: 3,
    gen(R) {
      const denSets = [
        [15, 6, 3, 2],
        [21, 14, 7, 21],
        [4, 6, 8, 3],
        [5, 10, 15, 6],
        [6, 9, 3, 6],
        [8, 12, 4, 6]
      ];
      const ds = R.pick(denSets);
      const d11 = ds[0], d12 = ds[1], d21 = ds[2], d22 = ds[3];
      const n11 = R.int(1, d11 - 1), w11 = R.int(1, 2);
      const n12 = R.int(1, d12 - 1), w12 = R.int(1, 2);
      const n21 = R.int(1, d21 - 1), w21 = R.int(1, 2);
      const n22 = R.int(1, d22 - 1), w22 = R.int(1, 2);

      function addM(wa, na, da, wb, nb, db) {
        const L = H.lcm(da, db);
        const s = na * (L / da) + nb * (L / db);
        const tw = wa + wb + Math.floor(s / L);
        const rem = s % L;
        return { w: tw, rem, L, tex: texFrac(wa + wb, s, L), grid: gridFrac(tw, rem, L) };
      }

      const r1 = addM(w11, n11, d11, w12, n12, d12);
      const r2 = addM(w21, n21, d21, w22, n22, d22);
      const c1 = addM(w11, n11, d11, w21, n21, d21);
      const c2 = addM(w12, n12, d12, w22, n22, d22);

      const mode = R.int(0, 1);
      let cells, ansA, ansB, expA, expB;
      if (mode === 0) {
        cells = [
          [gridFrac(w11, n11, d11), gridFrac(w12, n12, d12), '㉠'],
          [gridFrac(w21, n21, d21), gridFrac(w22, n22, d22), r2.grid],
          ['㉡', c2.grid]
        ];
        ansA = r1;
        ansB = c1;
        expA = w11 + '\\frac{' + n11 + '}{' + d11 + '}+' + w12 + '\\frac{' + n12 + '}{' + d12 + '}=' + r1.tex;
        expB = w11 + '\\frac{' + n11 + '}{' + d11 + '}+' + w21 + '\\frac{' + n21 + '}{' + d21 + '}=' + c1.tex;
      } else {
        cells = [
          [gridFrac(w11, n11, d11), gridFrac(w12, n12, d12), r1.grid],
          [gridFrac(w21, n21, d21), gridFrac(w22, n22, d22), '㉠'],
          [c1.grid, '㉡']
        ];
        ansA = r2;
        ansB = c2;
        expA = w21 + '\\frac{' + n21 + '}{' + d21 + '}+' + w22 + '\\frac{' + n22 + '}{' + d22 + '}=' + r2.tex;
        expB = w12 + '\\frac{' + n12 + '}{' + d12 + '}+' + w22 + '\\frac{' + n22 + '}{' + d22 + '}=' + c2.tex;
      }

      const correct = '$' + ansA.tex + '$, $' + ansB.tex + '$';
      const wA1 = texFrac(ansA.w, ansA.rem + 1, ansA.L);
      const wA2 = texFrac(ansA.w + 1, ansA.rem || 1, ansA.L);
      const wB1 = texFrac(ansB.w, ansB.rem + 1, ansB.L);
      const wB2 = texFrac(ansB.w + 1, ansB.rem || 1, ansB.L);
      const wrongs = [
        '$' + wA1 + '$, $' + ansB.tex + '$',
        '$' + ansA.tex + '$, $' + wB1 + '$',
        '$' + wA2 + '$, $' + wB2 + '$',
        '$' + ansB.tex + '$, $' + ansA.tex + '$',
        '$' + wA1 + '$, $' + wB1 + '$',
        '$' + wA2 + '$, $' + ansB.tex + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '화살표 방향으로 두 대분수를 더하여 빈칸을 채우려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOpGrid2x2e504b',
          input: { op: '+', cells }
        },
        choices,
        answer,
        solution: '㉠은 $' + expA + '$이고, ㉡은 $' + expB + '$이다.'
      };
    }
  });

  // 11. p9 (1)~(6): 진분수끼리의 뺄셈 계산하기
  T.push({
    id: 'e504b11',
    name: '분모가 다른 진분수의 뺄셈 계산하기',
    pages: [9],
    level: 2,
    gen(R) {
      const pool = [
        [10, 15], [3, 9], [6, 10], [2, 10], [9, 15], [8, 10],
        [3, 4], [4, 5], [5, 6], [6, 8], [6, 9], [8, 12], [4, 6], [5, 10]
      ];
      const P = pickNoBorrowSub(R, pool);
      const { n1, d1, n2, d2, L, c1, c2 } = P;
      const diff = c1 - c2;
      const correct = texChoice(0, diff, L);
      const wrongs = [
        texChoice(0, diff + 1, L),
        diff > 1 ? texChoice(0, diff - 1, L) : texChoice(0, diff + 3, L),
        texChoice(0, diff + 2, L),
        texChoice(0, Math.abs(n1 - n2) || 1, L),
        texChoice(0, c1 + c2, L),
        diff > 2 ? texChoice(0, diff - 2, L) : texChoice(0, diff + 4, L)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const qExpr = '\\frac{' + n1 + '}{' + d1 + '}-\\frac{' + n2 + '}{' + d2 + '}';
      const step1 = '\\frac{' + c1 + '}{' + L + '}-\\frac{' + c2 + '}{' + L + '}';
      const resTex = texFrac(0, diff, L);
      return {
        question: '다음을 계산했을 때 알맞은 값을 고르세요.\n$' + qExpr + '$',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [toolFrac(0, n1, d1) + ' - ' + toolFrac(0, n2, d2)]
          }
        },
        choices,
        answer,
        solution: '$' + qExpr + '=' + step1 + '=' + resTex + '$이다.'
      };
    }
  });

  // 12. p9 (7)~(12): 대분수끼리의 뺄셈 종합 계산하기 (받아내림 있음/없음 모두 포함)
  T.push({
    id: 'e504b12',
    name: '분모가 다른 대분수의 뺄셈 종합 계산하기',
    pages: [9],
    level: 3,
    gen(R) {
      const pool = [
        [4, 8], [4, 10], [8, 24], [8, 20], [4, 12], [5, 16],
        [3, 6], [6, 8], [6, 9], [8, 12], [10, 15], [4, 6]
      ];
      const borrow = R.int(0, 1) === 1;
      const P = borrow ? pickBorrowSub(R, pool) : pickNoBorrowSub(R, pool);
      const { w1, n1, d1, w2, n2, d2, L, c1, c2 } = P;
      const rw = borrow ? w1 - 1 - w2 : w1 - w2;
      const rn = borrow ? c1 + L - c2 : c1 - c2;
      const correct = texChoice(rw, rn, L);
      const wrongs = makeMixedSubWrongs(rw, rn, L, n1, d1, n2, d2);
      const { choices, answer } = H.choices(R, correct, wrongs);
      const qExpr = w1 + '\\frac{' + n1 + '}{' + d1 + '}-' + w2 + '\\frac{' + n2 + '}{' + d2 + '}';
      const step1 = borrow
        ? (w1 - 1) + '\\frac{' + (c1 + L) + '}{' + L + '}-' + w2 + '\\frac{' + c2 + '}{' + L + '}'
        : w1 + '\\frac{' + c1 + '}{' + L + '}-' + w2 + '\\frac{' + c2 + '}{' + L + '}';
      const resTex = texFrac(rw, rn, L);
      return {
        question: '다음을 계산했을 때 알맞은 값을 고르세요.\n$' + qExpr + '$',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [toolFrac(w1, n1, d1) + ' - ' + toolFrac(w2, n2, d2)]
          }
        },
        choices,
        answer,
        solution: '$' + qExpr + '=' + step1 + '=' + resTex + '$이다.'
      };
    }
  });

  // 13. p10 (1)~(3): 진분수 2×2 가로·세로 뺄셈 표 채우기
  T.push({
    id: 'e504b13',
    name: '진분수의 가로·세로 뺄셈 표 빈칸 채우기',
    pages: [10],
    level: 3,
    gen(R) {
      // r1c1 > r1c2, r2c1 > r2c2, r1c1 > r2c1, r1c2 > r2c2 를 모두 만족하는 진분수 4개 생성
      const denSets = [
        [7, 3, 9, 4],
        [10, 6, 8, 7],
        [12, 10, 6, 15],
        [8, 4, 6, 5],
        [9, 5, 6, 8],
        [10, 4, 5, 8],
        [12, 6, 8, 9]
      ];
      let d11 = 7, n11 = 5, d12 = 3, n12 = 2, d21 = 9, n21 = 5, d22 = 4, n22 = 1;
      for (let tr = 0; tr < 200; tr++) {
        const ds = R.pick(denSets);
        const aD = ds[0], bD = ds[1], cD = ds[2], eD = ds[3];
        const aN = R.int(1, aD - 1);
        const bN = R.int(1, bD - 1);
        const cN = R.int(1, cD - 1);
        const eN = R.int(1, eD - 1);
        if (aN * bD > bN * aD && cN * eD > eN * cD && aN * cD > cN * aD && bN * eD > eN * bD) {
          d11 = aD; n11 = aN;
          d12 = bD; n12 = bN;
          d21 = cD; n21 = cN;
          d22 = eD; n22 = eN;
          break;
        }
      }

      function subF(na, da, nb, db) {
        const L = H.lcm(da, db);
        const s = na * (L / da) - nb * (L / db);
        return { s, L, tex: texFrac(0, s, L), grid: gridFrac(0, s, L) };
      }

      const r1 = subF(n11, d11, n12, d12);
      const r2 = subF(n21, d21, n22, d22);
      const c1 = subF(n11, d11, n21, d21);
      const c2 = subF(n12, d12, n22, d22);

      const mode = R.int(0, 1);
      let cells, ansA, ansB, expA, expB;
      if (mode === 0) {
        cells = [
          [gridFrac(0, n11, d11), gridFrac(0, n12, d12), '㉠'],
          [gridFrac(0, n21, d21), gridFrac(0, n22, d22), r2.grid],
          ['㉡', c2.grid]
        ];
        ansA = r1;
        ansB = c1;
        expA = '\\frac{' + n11 + '}{' + d11 + '}-\\frac{' + n12 + '}{' + d12 + '}=' + r1.tex;
        expB = '\\frac{' + n11 + '}{' + d11 + '}-\\frac{' + n21 + '}{' + d21 + '}=' + c1.tex;
      } else {
        cells = [
          [gridFrac(0, n11, d11), gridFrac(0, n12, d12), r1.grid],
          [gridFrac(0, n21, d21), gridFrac(0, n22, d22), '㉠'],
          [c1.grid, '㉡']
        ];
        ansA = r2;
        ansB = c2;
        expA = '\\frac{' + n21 + '}{' + d21 + '}-\\frac{' + n22 + '}{' + d22 + '}=' + r2.tex;
        expB = '\\frac{' + n12 + '}{' + d12 + '}-\\frac{' + n22 + '}{' + d22 + '}=' + c2.tex;
      }

      const correct = '$' + ansA.tex + '$, $' + ansB.tex + '$';
      const wA1 = texFrac(0, ansA.s + 1, ansA.L);
      const wA2 = texFrac(0, ansA.s > 1 ? ansA.s - 1 : ansA.s + 2, ansA.L);
      const wB1 = texFrac(0, ansB.s + 1, ansB.L);
      const wB2 = texFrac(0, ansB.s > 1 ? ansB.s - 1 : ansB.s + 2, ansB.L);
      const wrongs = [
        '$' + wA1 + '$, $' + ansB.tex + '$',
        '$' + ansA.tex + '$, $' + wB1 + '$',
        '$' + wA2 + '$, $' + wB2 + '$',
        '$' + ansB.tex + '$, $' + ansA.tex + '$',
        '$' + wA1 + '$, $' + wB1 + '$',
        '$' + wA2 + '$, $' + ansB.tex + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '화살표 방향으로 두 분수를 빼서 빈칸을 채우려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOpGrid2x2e504b',
          input: { op: '−', cells }
        },
        choices,
        answer,
        solution: '㉠은 $' + expA + '$이고, ㉡은 $' + expB + '$이다.'
      };
    }
  });

  // 14. p10 (4)~(6): 대분수 2×2 가로·세로 뺄셈 표 채우기
  T.push({
    id: 'e504b14',
    name: '대분수의 가로·세로 뺄셈 표 빈칸 채우기',
    pages: [10],
    level: 3,
    gen(R) {
      const denSets = [
        [4, 5, 6, 9],
        [7, 14, 42, 21],
        [5, 16, 10, 8],
        [3, 4, 6, 8],
        [6, 4, 9, 12],
        [8, 6, 4, 12]
      ];
      const ds = R.pick(denSets);
      const d11 = ds[0], d12 = ds[1], d21 = ds[2], d22 = ds[3];
      const n11 = R.int(1, d11 - 1);
      const n12 = R.int(1, d12 - 1);
      const n21 = R.int(1, d21 - 1);
      const n22 = R.int(1, d22 - 1);
      const w22 = 1;
      const w12 = R.int(2, 3);
      const w21 = R.int(3, 5);
      const w11 = R.int(Math.max(w12, w21) + 2, 7);

      function subM(wa, na, da, wb, nb, db) {
        const L = H.lcm(da, db);
        const ca = na * (L / da), cb = nb * (L / db);
        const total = (wa - wb) * L + (ca - cb);
        const tw = Math.floor(total / L);
        const rem = total % L;
        return { w: tw, rem, L, tex: texFrac(tw, rem, L), grid: gridFrac(tw, rem, L) };
      }

      const r1 = subM(w11, n11, d11, w12, n12, d12);
      const r2 = subM(w21, n21, d21, w22, n22, d22);
      const c1 = subM(w11, n11, d11, w21, n21, d21);
      const c2 = subM(w12, n12, d12, w22, n22, d22);

      const mode = R.int(0, 1);
      let cells, ansA, ansB, expA, expB;
      if (mode === 0) {
        cells = [
          [gridFrac(w11, n11, d11), gridFrac(w12, n12, d12), '㉠'],
          [gridFrac(w21, n21, d21), gridFrac(w22, n22, d22), r2.grid],
          ['㉡', c2.grid]
        ];
        ansA = r1;
        ansB = c1;
        expA = w11 + '\\frac{' + n11 + '}{' + d11 + '}-' + w12 + '\\frac{' + n12 + '}{' + d12 + '}=' + r1.tex;
        expB = w11 + '\\frac{' + n11 + '}{' + d11 + '}-' + w21 + '\\frac{' + n21 + '}{' + d21 + '}=' + c1.tex;
      } else {
        cells = [
          [gridFrac(w11, n11, d11), gridFrac(w12, n12, d12), r1.grid],
          [gridFrac(w21, n21, d21), gridFrac(w22, n22, d22), '㉠'],
          [c1.grid, '㉡']
        ];
        ansA = r2;
        ansB = c2;
        expA = w21 + '\\frac{' + n21 + '}{' + d21 + '}-' + w22 + '\\frac{' + n22 + '}{' + d22 + '}=' + r2.tex;
        expB = w12 + '\\frac{' + n12 + '}{' + d12 + '}-' + w22 + '\\frac{' + n22 + '}{' + d22 + '}=' + c2.tex;
      }

      const correct = '$' + ansA.tex + '$, $' + ansB.tex + '$';
      const wA1 = texFrac(ansA.w, ansA.rem + 1, ansA.L);
      const wA2 = texFrac(ansA.w + 1, ansA.rem || 1, ansA.L);
      const wB1 = texFrac(ansB.w, ansB.rem + 1, ansB.L);
      const wB2 = texFrac(ansB.w + 1, ansB.rem || 1, ansB.L);
      const wrongs = [
        '$' + wA1 + '$, $' + ansB.tex + '$',
        '$' + ansA.tex + '$, $' + wB1 + '$',
        '$' + wA2 + '$, $' + wB2 + '$',
        '$' + ansB.tex + '$, $' + ansA.tex + '$',
        '$' + wA1 + '$, $' + wB1 + '$',
        '$' + wA2 + '$, $' + ansB.tex + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '화살표 방향으로 두 대분수를 빼서 빈칸을 채우려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOpGrid2x2e504b',
          input: { op: '−', cells }
        },
        choices,
        answer,
        solution: '㉠은 $' + expA + '$이고, ㉡은 $' + expB + '$이다.'
      };
    }
  });

  // 로컬 보정: 그림과 같은 식 줄은 발문에서 빼고, 약분 안 된 분수가 나오는 seed 는 건너뜀(그림과 값 표기 일치)
  T.forEach(t => { const g = t.gen; if (!/e504b(01|03|05|07|08|11|12)$/.test(t.id) || /03$/.test(t.id)) return;
    t.gen = R => { let r; for (let k = 0; k < 60; k++) { r = g(R); const e = r.question.split(String.fromCharCode(10))[1] || ''; const bad = [...e.matchAll(/frac\{(\d+)\}\{(\d+)\}/g)].some(m => H.gcd(+m[1], +m[2]) > 1); if (!bad) break; } r.question = r.question.split(String.fromCharCode(10))[0].replace('다음을 계산했을 때', '그림의 식을 계산했을 때'); return r; }; });
  return {
    unit: 'e504b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e504b',e)}}
