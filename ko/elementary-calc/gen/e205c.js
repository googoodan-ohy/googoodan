// ---- e205c
if(!CALLS['e205c']){CALLS['e205c']=1;try{
/**
 * drawStepMulDiagramE205C(input) : 단의 곱셈구구가 몇씩 커지는지 나타내는 계단식 화살표 곱셈 그림(5쪽)을 그린다.
 * 필드:
 *   - dan: number (왼쪽 원 안의 단 수, 예: 6~9)
 *   - mults: (number|string)[] (가운데 세로로 놓인 곱하는 수 4개, 예: [2, 3, 4, 5] 또는 [5, 6, 7, '㉠'])
 *   - prods: (number|string)[] (오른쪽 곱 결과 칸 4개, 예: [12, '㉠', '㉡', '㉢'])
 *   - steps: (number|string)[] (오른쪽 '+ □' 칸 3개, 예: ['㉣', '㉣', '㉣'] 또는 [6, 6, 6])
 * 예시: { "dan": 6, "mults": [2, 3, 4, 5], "prods": [12, "㉠", "㉡", "㉢"], "steps": ["㉣", "㉣", "㉣"] }
 */
function drawStepMulDiagramE205C(input) {
  const dan = input.dan;
  const mults = input.mults || [];
  const prods = input.prods || [];
  const steps = input.steps || [];
  const W = 310, H = 224;
  const ys = [34, 84, 134, 184];
  const cy = 109;
  const isBlank = (v) => v === '' || v === '□' || /^[㉠-㉭]$/.test(String(v));
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 왼쪽 단 원과 × 기호
  s += '<circle cx="30" cy="' + cy + '" r="18" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="30" y="' + (cy + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + dan + '</text>';
  s += '<text x="61" y="' + (cy + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">×</text>';

  // 곱하는 수 감싸는 배경 틀
  s += '<rect x="76" y="10" width="44" height="198" rx="14" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
  // 곱 결과 감싸는 배경 틀
  s += '<rect x="158" y="10" width="64" height="198" rx="14" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';

  for (let i = 0; i < 4; i++) {
    const y = ys[i];
    const m = mults[i];
    const p = prods[i];
    const mBlank = isBlank(m);
    const pBlank = isBlank(p);

    // 곱하는 수 칸
    s += '<rect x="81" y="' + (y - 18) + '" width="34" height="36" rx="10" fill="' + (mBlank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.8"/>';
    if (m !== '' && m !== '□') {
      s += '<text x="98" y="' + (y + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="' + (mBlank ? '#E2553A' : '#1B3A5B') + '">' + m + '</text>';
    }

    // 가운데 화살표
    s += '<line x1="126" y1="' + y + '" x2="147" y2="' + y + '" stroke="#ED764B" stroke-width="2.2"/>';
    s += '<polygon points="153,' + y + ' 145,' + (y - 4.5) + ' 145,' + (y + 4.5) + '" fill="#ED764B"/>';

    // 곱 결과 칸
    s += '<rect x="163" y="' + (y - 18) + '" width="54" height="36" rx="10" fill="' + (pBlank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.8"/>';
    if (p !== '' && p !== '□') {
      s += '<text x="190" y="' + (y + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="' + (pBlank ? '#E2553A' : '#1B3A5B') + '">' + p + '</text>';
    }
  }

  // 오른쪽 곡선 화살표와 + □ 칸
  for (let i = 0; i < 3; i++) {
    const y1 = ys[i] + 6;
    const y2 = ys[i + 1] - 6;
    const ym = (ys[i] + ys[i + 1]) / 2;
    const st = steps[i];
    const stBlank = isBlank(st);

    s += '<path d="M 218 ' + y1 + ' Q 238 ' + ym + ' 220 ' + y2 + '" fill="none" stroke="#ED764B" stroke-width="2"/>';
    s += '<polygon points="218,' + (y2 + 2) + ' 226,' + (y2 - 1) + ' 221,' + (y2 - 6) + '" fill="#ED764B"/>';

    s += '<text x="247" y="' + (ym + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';
    s += '<rect x="260" y="' + (ym - 16) + '" width="36" height="32" rx="6" fill="' + (stBlank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.8"/>';
    if (st !== '' && st !== '□') {
      s += '<text x="278" y="' + (ym + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + (stBlank ? '#E2553A' : '#1B3A5B') + '">' + st + '</text>';
    }
  }

  s += '</svg>';
  return s;
}

/**
 * drawCrossGridMulE205C(input) : 가로·세로 방향으로 곱하는 3×3 격자 곱셈 퍼즐(12쪽)을 그린다.
 * 필드:
 *   - grid: [ [a, b, r1], [c, d, r2], [c1, c2, null] ] (3×3 배열, 오른쪽 아래 칸은 비움)
 * 예시: { "grid": [[6, 9, 54], [7, 2, "㉠"], ["㉡", "㉢", null]] }
 */
function drawCrossGridMulE205C(input) {
  const g = input.grid || [[6, 9, 54], [7, 2, '㉠'], ['㉡', '㉢', null]];
  const W = 250, H = 205;
  const x0 = 56, y0 = 46, cw = 56, ch = 46;
  const isBlank = (v) => v === '' || v === '□' || /^[㉠-㉭]$/.test(String(v));
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 위쪽 가로 화살표와 × 원
  const ax1 = x0 + 6, ax2 = x0 + cw * 2 - 6, ay = 22, amx = (ax1 + ax2) / 2;
  s += '<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 6) + '" y2="' + ay + '" stroke="#AEDDCF" stroke-width="4"/>';
  s += '<polygon points="' + (ax2 + 2) + ',' + ay + ' ' + (ax2 - 10) + ',' + (ay - 7) + ' ' + (ax2 - 10) + ',' + (ay + 7) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + amx + '" cy="' + ay + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + amx + '" y="' + (ay + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>';

  // 왼쪽 세로 화살표와 × 원
  const vy1 = y0 + 6, vy2 = y0 + ch * 2 - 6, vx = 26, vmy = (vy1 + vy2) / 2;
  s += '<line x1="' + vx + '" y1="' + vy1 + '" x2="' + vx + '" y2="' + (vy2 - 6) + '" stroke="#AEDDCF" stroke-width="4"/>';
  s += '<polygon points="' + vx + ',' + (vy2 + 2) + ' ' + (vx - 7) + ',' + (vy2 - 10) + ' ' + (vx + 7) + ',' + (vy2 - 10) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + vx + '" cy="' + vmy + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + vx + '" y="' + (vmy + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>';

  // 격자 칸 그리기
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) continue;
      const x = x0 + c * cw;
      const y = y0 + r * ch;
      const val = g[r][c];
      const inner = r < 2 && c < 2;
      const bl = isBlank(val);
      const fill = bl ? '#FFFFFF' : (inner ? '#D9F0E9' : '#F4FBF8');
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>';
      if (val !== '' && val !== '□' && val !== null && val !== undefined) {
        s += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="' + (bl ? '#E2553A' : '#1B3A5B') + '">' + val + '</text>';
      }
    }
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawStepMulDiagramE205C: drawStepMulDiagramE205C,
  drawCrossGridMulE205C: drawCrossGridMulE205C
};

REGISTER((function (H) {
  const T = [];

  // e205c01 : 1쪽 (1)~(6) 그림을 보고 8의 단, 9의 단 곱셈하기
  T.push({
    id: 'e205c01',
    name: '그림을 보고 8, 9의 단 곱셈하기',
    pages: [1],
    level: 1,
    gen(R) {
      const dan = R.pick([8, 9]);
      const mult = R.int(2, 6);
      const ans = dan * mult;
      const items = [
        { kind: '구슬', color: '파랑', wrap: 'bag' },
        { kind: '사과', color: '빨강', wrap: 'box' },
        { kind: '꽃', color: '노랑', wrap: 'none' },
        { kind: '쿠키', color: '분홍', wrap: 'bag' },
        { kind: '딸기', color: '빨강', wrap: 'plate' },
        { kind: '감', color: '주황', wrap: 'plate' }
      ];
      const item = R.pick(items);
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulGroupsE48H',
          input: {
            mode: 'boxes',
            kind: item.kind,
            color: item.color,
            groups: mult,
            perGroup: dan,
            wrap: item.wrap,
            eq: dan + ' × ' + mult + ' = □'
          }
        },
        answer: ans,
        solution: '$' + dan + '$씩 $' + mult + '$묶음이므로 $' + dan + '\\times' + mult + '=' + ans + '$이다.'
      };
    }
  });

  // e205c02 : 1쪽 (7)~(8) 수직선을 보고 8의 단, 9의 단 곱셈식 완성하기
  T.push({
    id: 'e205c02',
    name: '수직선을 보고 8, 9의 단 곱셈식 나타내기',
    pages: [1],
    level: 2,
    gen(R) {
      const dan = R.pick([8, 9]);
      const maxJump = dan === 8 ? 5 : 4;
      const mult = R.int(2, maxJump);
      const ans = dan * mult;
      const correct = mult + ', ' + ans;
      const wrongs = [
        (mult + 1) + ', ' + (dan * (mult + 1)),
        (mult - 1 || 2) + ', ' + (dan * (mult - 1 || 2)),
        mult + ', ' + (ans + dan),
        mult + ', ' + (ans - dan),
        (mult + 1) + ', ' + ans,
        dan + ', ' + ans
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'numberLine',
            start: 0,
            end: 40,
            step: 1,
            majorStep: 5,
            jumps: { count: mult, size: dan },
            eq: dan + ' × ㉠ = ㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '수직선에서 $' + dan + '$씩 $' + mult + '$번 뛰었으므로 $' + dan + '\\times' + mult + '=' + ans + '$이다. 따라서 ㉠은 $' + mult + '$, ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // e205c03 : 2쪽, 3쪽 8의 단과 9의 단 곱셈구구 계산하기
  T.push({
    id: 'e205c03',
    name: '8의 단과 9의 단 곱셈구구 계산하기',
    pages: [2, 3],
    level: 1,
    gen(R) {
      const dan = R.pick([8, 9]);
      const mult = R.int(1, 9);
      const ans = dan * mult;
      return {
        question: '곱셈을 하세요.\n$' + dan + '\\times' + mult + '=$ □',
        answer: ans,
        solution: '$' + dan + '\\times' + mult + '=' + ans + '$이다.'
      };
    }
  });

  // e205c04 : 4쪽 화살표 연산으로 8의 단과 9의 단 곱셈하기
  T.push({
    id: 'e205c04',
    name: '화살표 곱셈하기 (8, 9의 단)',
    pages: [4],
    level: 1,
    gen(R) {
      const dan = R.pick([8, 9]);
      const mult = R.int(2, 9);
      const ans = dan * mult;
      return {
        question: '빈 곳에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'flowOp',
            start: dan,
            op: '× ' + mult,
            end: '□'
          }
        },
        answer: ans,
        solution: '$' + dan + '\\times' + mult + '=' + ans + '$이므로 빈 곳에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // e205c05 : 5쪽 (1) 유형 - 6, 7, 8, 9의 단 곱셈구구에서 곱이 커지는 규칙 알기
  T.push({
    id: 'e205c05',
    name: '6, 7, 8, 9의 단 곱셈구구의 규칙 알기 (1)',
    pages: [5],
    level: 2,
    gen(R) {
      const dan = R.int(6, 9);
      const startM = R.int(1, 6);
      const m0 = startM, m1 = startM + 1, m2 = startM + 2, m3 = startM + 3;
      const p0 = dan * m0, p1 = dan * m1, p2 = dan * m2, p3 = dan * m3;
      const correct = p1 + ', ' + p2 + ', ' + p3 + ', ' + dan;
      const wrongs = [
        (p1 + 1) + ', ' + p2 + ', ' + p3 + ', ' + dan,
        p1 + ', ' + (p2 + dan) + ', ' + (p3 + dan) + ', ' + dan,
        p1 + ', ' + p2 + ', ' + p3 + ', ' + (dan + 1),
        (p0 + 1) + ', ' + (p0 + 2) + ', ' + (p0 + 3) + ', 1',
        p1 + ', ' + p2 + ', ' + (p3 - dan) + ', ' + dan,
        (p1 - dan) + ', ' + p2 + ', ' + p3 + ', ' + (dan - 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepMulDiagramE205C',
          input: {
            dan: dan,
            mults: [m0, m1, m2, m3],
            prods: [p0, '㉠', '㉡', '㉢'],
            steps: ['㉣', '㉣', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + dan + '$의 단 곱셈구구는 곱이 $' + dan + '$씩 커지므로 ㉠은 $' + p1 + '$, ㉡은 $' + p2 + '$, ㉢은 $' + p3 + '$이고, ㉣은 $' + dan + '$이다.'
      };
    }
  });

  // e205c06 : 5쪽 (2)~(4) 유형 - 곱하는 수와 곱의 빈칸 함께 찾기
  T.push({
    id: 'e205c06',
    name: '6, 7, 8, 9의 단 곱셈구구의 규칙 알기 (2)',
    pages: [5],
    level: 2,
    gen(R) {
      const dan = R.int(6, 9);
      const startM = R.int(2, 6);
      const ms = [startM, startM + 1, startM + 2, startM + 3];
      const ps = ms.map(m => dan * m);
      const variant = R.pick([0, 1]);
      let mults, prods, correct, wrongs, sol;
      if (variant === 0) {
        // (2), (3)처럼 4번째 곱하는 수가 빈칸이고 2, 3번째 곱이 빈칸
        mults = [ms[0], ms[1], ms[2], '㉠'];
        prods = [ps[0], '㉡', '㉢', ps[3]];
        correct = ms[3] + ', ' + ps[1] + ', ' + ps[2] + ', ' + dan;
        wrongs = [
          (ms[3] + 1) + ', ' + ps[1] + ', ' + ps[2] + ', ' + dan,
          ms[3] + ', ' + (ps[1] + dan) + ', ' + ps[2] + ', ' + dan,
          ms[3] + ', ' + ps[1] + ', ' + (ps[2] + dan) + ', ' + dan,
          ms[3] + ', ' + ps[1] + ', ' + ps[2] + ', ' + (dan + 1),
          (ms[3] - 1) + ', ' + ps[2] + ', ' + ps[1] + ', ' + dan
        ];
        sol = '곱하는 수는 $1$씩 커지므로 ㉠은 $' + ms[3] + '$이고, 곱은 $' + dan + '$씩 커지므로 ㉡은 $' + ps[1] + '$, ㉢은 $' + ps[2] + '$, ㉣은 $' + dan + '$이다.';
      } else {
        // (4)처럼 3번째 곱하는 수가 빈칸이고 2, 4번째 곱이 빈칸
        mults = [ms[0], ms[1], '㉠', ms[3]];
        prods = [ps[0], '㉡', ps[2], '㉢'];
        correct = ms[2] + ', ' + ps[1] + ', ' + ps[3] + ', ' + dan;
        wrongs = [
          (ms[2] + 1) + ', ' + ps[1] + ', ' + ps[3] + ', ' + dan,
          ms[2] + ', ' + (ps[1] + dan) + ', ' + ps[3] + ', ' + dan,
          ms[2] + ', ' + ps[1] + ', ' + (ps[3] - dan) + ', ' + dan,
          ms[2] + ', ' + ps[1] + ', ' + ps[3] + ', ' + (dan - 1),
          ms[3] + ', ' + ps[2] + ', ' + ps[3] + ', ' + dan
        ];
        sol = '곱하는 수는 $1$씩 커지므로 ㉠은 $' + ms[2] + '$이고, 곱은 $' + dan + '$씩 커지므로 ㉡은 $' + ps[1] + '$, ㉢은 $' + ps[3] + '$, ㉣은 $' + dan + '$이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepMulDiagramE205C',
          input: {
            dan: dan,
            mults: mults,
            prods: prods,
            steps: ['㉣', '㉣', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // e205c07 : 6쪽, 7쪽, 9쪽, 11쪽 6, 7, 8, 9의 단 곱셈구구 계산하기
  T.push({
    id: 'e205c07',
    name: '6, 7, 8, 9의 단 곱셈구구 계산하기',
    pages: [6, 7, 9, 11],
    level: 1,
    gen(R) {
      const dan = R.int(6, 9);
      const mult = R.int(1, 9);
      const ans = dan * mult;
      return {
        question: '곱셈을 하세요.\n$' + dan + '\\times' + mult + '=$ □',
        answer: ans,
        solution: '$' + dan + '\\times' + mult + '=' + ans + '$이다.'
      };
    }
  });

  // e205c08 : 8쪽 (1)~(4) 1줄 곱셈표 빈칸 채우기
  T.push({
    id: 'e205c08',
    name: '1줄 곱셈표에서 빈칸 채우기 (6, 7, 8, 9의 단)',
    pages: [8],
    level: 2,
    gen(R) {
      const dan = R.int(6, 9);
      const cols = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 7);
      const blankIdx = R.sample([0, 1, 2, 3, 4, 5, 6], 2).sort((a, b) => a - b);
      const b1 = blankIdx[0], b2 = blankIdx[1];
      const row = cols.map((c, idx) => (idx === b1 ? '㉠' : idx === b2 ? '㉡' : dan * c));
      const a1 = dan * cols[b1];
      const a2 = dan * cols[b2];
      const correct = a1 + ', ' + a2;
      const wrongs = [
        a2 + ', ' + a1,
        (a1 + dan) + ', ' + a2,
        a1 + ', ' + (a2 + dan),
        (a1 - dan > 0 ? a1 - dan : a1 + dan) + ', ' + (a2 + dan),
        (a1 + 1) + ', ' + (a2 - 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱셈표의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulTableE49H',
          input: {
            mode: 'mulTable',
            rowHeaders: [dan],
            colHeaders: cols,
            cells: [row]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + dan + '\\times' + cols[b1] + '=' + a1 + '$이고, ㉡은 $' + dan + '\\times' + cols[b2] + '=' + a2 + '$이다.'
      };
    }
  });

  // e205c09 : 8쪽 (5)~(6) 2줄 곱셈표 빈칸 채우기
  T.push({
    id: 'e205c09',
    name: '2줄 곱셈표에서 빈칸 채우기 (6, 7, 8, 9의 단)',
    pages: [8],
    level: 2,
    gen(R) {
      const dans = R.sample([6, 7, 8, 9], 2).sort((a, b) => a - b);
      const d1 = dans[0], d2 = dans[1];
      const cols = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 7);
      const idx1 = R.int(0, 6);
      let idx2 = R.int(0, 6);
      if (idx2 === idx1) idx2 = (idx1 + 3) % 7;
      const row1 = cols.map((c, i) => (i === idx1 ? '㉠' : d1 * c));
      const row2 = cols.map((c, i) => (i === idx2 ? '㉡' : d2 * c));
      const a1 = d1 * cols[idx1];
      const a2 = d2 * cols[idx2];
      const correct = a1 + ', ' + a2;
      const wrongs = [
        (d2 * cols[idx1]) + ', ' + (d1 * cols[idx2]),
        (a1 + d1) + ', ' + a2,
        a1 + ', ' + (a2 + d2),
        a2 + ', ' + a1,
        (a1 - d1 > 0 ? a1 - d1 : a1 + d1) + ', ' + (a2 + d2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱셈표의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulTableE49H',
          input: {
            mode: 'mulTable',
            rowHeaders: [d1, d2],
            colHeaders: cols,
            cells: [row1, row2]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + d1 + '\\times' + cols[idx1] + '=' + a1 + '$이고, ㉡은 $' + d2 + '\\times' + cols[idx2] + '=' + a2 + '$이다.'
      };
    }
  });

  // e205c10 : 10쪽 원형 곱셈판 빈 곳 채우기
  T.push({
    id: 'e205c10',
    name: '원형 곱셈판에서 빈 곳에 알맞은 수 찾기',
    pages: [10],
    level: 2,
    gen(R) {
      const dan = R.int(6, 9);
      const inners = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const outers = inners.map(v => dan * v);
      const labels = ['㉠', '㉡', '㉢'];
      // 1칸은 예시로 보여주고 나머지 3칸을 ㉠, ㉡, ㉢으로 질문
      const showIdx = R.int(0, 3);
      const shownOuter = [];
      const ansList = [];
      const multList = [];
      let k = 0;
      for (let i = 0; i < 4; i++) {
        if (i === showIdx) {
          shownOuter.push(outers[i]);
        } else {
          shownOuter.push(labels[k++]);
          ansList.push(outers[i]);
          multList.push(inners[i]);
        }
      }
      const correct = ansList.join(', ');
      const wrongs = [
        (ansList[0] + dan) + ', ' + ansList[1] + ', ' + ansList[2],
        ansList[0] + ', ' + (ansList[1] + dan) + ', ' + ansList[2],
        ansList[0] + ', ' + ansList[1] + ', ' + (ansList[2] + dan),
        ansList[1] + ', ' + ansList[0] + ', ' + ansList[2],
        ansList[0] + ', ' + ansList[2] + ', ' + ansList[1]
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'wheel',
            center: dan,
            inner: inners,
            outer: shownOuter
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가운데 수 $' + dan + '$과 안쪽 수를 각각 곱하면 ㉠은 $' + dan + '\\times' + multList[0] + '=' + ansList[0] + '$, ㉡은 $' + dan + '\\times' + multList[1] + '=' + ansList[1] + '$, ㉢은 $' + dan + '\\times' + multList[2] + '=' + ansList[2] + '$이다.'
      };
    }
  });

  // e205c11 : 12쪽 (1)~(6) 가로·세로 곱셈 격자 빈칸 채우기
  T.push({
    id: 'e205c11',
    name: '가로·세로 곱셈 격자 완성하기 (1)',
    pages: [12],
    level: 2,
    gen(R) {
      const a = R.int(6, 9);
      const b = R.int(6, 9);
      const c = R.int(6, 9);
      const d = R.int(2, 9);
      const r1 = a * b;
      const r2 = c * d;
      const c1 = a * c;
      const c2 = b * d;
      // 3개를 ㉠, ㉡, ㉢으로 묻고 1개는 보여줌
      const showWhich = R.int(0, 3);
      const vals = [r1, r2, c1, c2];
      const exprs = [
        a + '\\times' + b + '=' + r1,
        c + '\\times' + d + '=' + r2,
        a + '\\times' + c + '=' + c1,
        b + '\\times' + d + '=' + c2
      ];
      const labels = ['㉠', '㉡', '㉢'];
      const cells = [];
      const ans = [];
      const solParts = [];
      let k = 0;
      for (let i = 0; i < 4; i++) {
        if (i === showWhich) {
          cells.push(vals[i]);
        } else {
          const lb = labels[k++];
          cells.push(lb);
          ans.push(vals[i]);
          solParts.push(lb + '은 $' + exprs[i] + '$');
        }
      }
      const correct = ans.join(', ');
      const wrongs = [
        (ans[0] + a) + ', ' + ans[1] + ', ' + ans[2],
        ans[0] + ', ' + (ans[1] + c) + ', ' + ans[2],
        ans[0] + ', ' + ans[1] + ', ' + (ans[2] + b),
        ans[1] + ', ' + ans[0] + ', ' + ans[2],
        ans[0] + ', ' + ans[2] + ', ' + ans[1]
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCrossGridMulE205C',
          input: {
            grid: [
              [a, b, cells[0]],
              [c, d, cells[1]],
              [cells[2], cells[3], null]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '화살표 방향대로 곱하면 ' + solParts.join(', ') + '이다.'
      };
    }
  });

  // e205c12 : 12쪽 (7)~(8) 가로·세로 곱셈 격자에서 곱하는 수 역추적하기
  T.push({
    id: 'e205c12',
    name: '가로·세로 곱셈 격자 완성하기 (2)',
    pages: [12],
    level: 3,
    gen(R) {
      const a = R.int(6, 9);
      const b = R.int(6, 9);
      const c = R.int(6, 9);
      const d = R.int(3, 8);
      const r1 = a * b;
      const r2 = c * d;
      const c1 = a * c;
      const c2 = b * d;
      const variant = R.pick([0, 1]);
      let grid, ans, sol;
      if (variant === 0) {
        // (7)번 모양: d가 ㉠, r1이 ㉡, c1이 ㉢
        grid = [
          [a, b, '㉡'],
          [c, '㉠', r2],
          ['㉢', c2, null]
        ];
        ans = [d, r1, c1];
        sol = '$' + c + '\\times$㉠$=' + r2 + '$이므로 ㉠은 $' + d + '$이고, ㉡은 $' + a + '\\times' + b + '=' + r1 + '$, ㉢은 $' + a + '\\times' + c + '=' + c1 + '$이다.';
      } else {
        // (8)번 모양: b가 ㉠, c가 ㉡, r2가 ㉢, c2가 ㉣ 중 3개(㉠, ㉡, ㉢)
        grid = [
          [a, '㉠', r1],
          ['㉡', d, '㉢'],
          [c1, c2, null]
        ];
        ans = [b, c, r2];
        sol = '$' + a + '\\times$㉠$=' + r1 + '$이므로 ㉠은 $' + b + '$, $' + a + '\\times$㉡$=' + c1 + '$이므로 ㉡은 $' + c + '$, ㉢은 $' + c + '\\times' + d + '=' + r2 + '$이다.';
      }
      const correct = ans.join(', ');
      const wrongs = [
        (ans[0] + 1) + ', ' + ans[1] + ', ' + ans[2],
        ans[0] + ', ' + (ans[1] + 1) + ', ' + ans[2],
        ans[0] + ', ' + ans[1] + ', ' + (ans[2] + a),
        (ans[0] - 1) + ', ' + ans[1] + ', ' + (ans[2] - d),
        ans[1] + ', ' + ans[0] + ', ' + ans[2]
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCrossGridMulE205C',
          input: { grid: grid }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // e205c13 : 13쪽 (1), (3), (5) 그림을 보고 1의 단 곱셈하기
  T.push({
    id: 'e205c13',
    name: '그림을 보고 1의 단 곱셈구구 알기',
    pages: [13],
    level: 1,
    gen(R) {
      const mult = R.int(2, 9);
      const items = [
        { kind: '사과', color: '빨강', wrap: 'plate' },
        { kind: '딸기', color: '빨강', wrap: 'plate' },
        { kind: '감', color: '주황', wrap: 'box' },
        { kind: '쿠키', color: '분홍', wrap: 'bag' },
        { kind: '구슬', color: '파랑', wrap: 'bag' }
      ];
      const item = R.pick(items);
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulGroupsE48H',
          input: {
            mode: 'boxes',
            kind: item.kind,
            color: item.color,
            groups: mult,
            perGroup: 1,
            wrap: item.wrap,
            eq: '1 × ' + mult + ' = □'
          }
        },
        answer: mult,
        solution: '$1$씩 $' + mult + '$묶음이므로 $1\\times' + mult + '=' + mult + '$이다.'
      };
    }
  });

  // e205c14 : 13쪽 (2), (4), (6) 그림을 보고 0의 곱 알기
  T.push({
    id: 'e205c14',
    name: '그림을 보고 0의 곱 알기',
    pages: [13],
    level: 1,
    gen(R) {
      const mult = R.int(2, 9);
      const items = [
        { kind: '사과', color: '빨강', wrap: 'plate' },
        { kind: '구슬', color: '파랑', wrap: 'bag' },
        { kind: '감', color: '주황', wrap: 'box' },
        { kind: '딸기', color: '빨강', wrap: 'plate' }
      ];
      const item = R.pick(items);
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulGroupsE48H',
          input: {
            mode: 'boxes',
            kind: item.kind,
            color: item.color,
            groups: mult,
            perGroup: 0,
            wrap: item.wrap,
            eq: '0 × ' + mult + ' = □'
          }
        },
        answer: 0,
        solution: '그릇에 아무것도 없으므로 $0\\times' + mult + '=0$이다.'
      };
    }
  });

  // e205c15 : 14쪽 1의 단 곱셈구구와 0의 곱 계산하기
  T.push({
    id: 'e205c15',
    name: '1의 단 곱셈구구와 0의 곱 계산하기',
    pages: [14],
    level: 1,
    gen(R) {
      const mode = R.pick(['one', 'zeroLeft', 'zeroRight']);
      const n = R.int(1, 9);
      let a, b, ans, sol;
      if (mode === 'one') {
        a = 1; b = n; ans = n;
        sol = '$1$과 어떤 수의 곱은 항상 어떤 수이므로 $1\\times' + n + '=' + n + '$이다.';
      } else if (mode === 'zeroLeft') {
        a = 0; b = n; ans = 0;
        sol = '$0$과 어떤 수의 곱은 항상 $0$이므로 $0\\times' + n + '=0$이다.';
      } else {
        a = n; b = 0; ans = 0;
        sol = '어떤 수와 $0$의 곱은 항상 $0$이므로 $' + n + '\\times0=0$이다.';
      }
      return {
        question: '곱셈을 하세요.\n$' + a + '\\times' + b + '=$ □',
        answer: ans,
        solution: sol
      };
    }
  });

  return {
    unit: 'e205c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e205c',e)}}
