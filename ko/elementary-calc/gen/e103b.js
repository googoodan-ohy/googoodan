// ---- e103b
if(!CALLS['e103b']){CALLS['e103b']=1;try{
/** drawBeadRingsAdde103b(input) : 10개씩 꿴 구슬 고리 묶음과 낱개 구슬 상자 및 아래 덧셈식을 그린다 (1쪽)
 *  input: { tens:4, ones:5, eq:'40 + 5 = □' } */
function drawBeadRingsAdde103b(input) {
  const tens = input.tens || 4;
  const ones = input.ones || 1;
  const eq = input.eq || (tens * 10 + ' + ' + ones + ' = □');
  const W = 320, H = 135;
  const ringColors = ['#f4a7b9', '#a8d8b9', '#f9d27d', '#a0c4e2', '#d2b4de', '#f5b082', '#a8d8b9', '#f4a7b9', '#f9d27d', '#a0c4e2'];
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="14" y="10" width="292" height="68" rx="6" fill="#ffffff" stroke="#888888" stroke-width="1.5"/>';
  const startX = 48, gapX = 52, cy = 44, R = 17;
  for (let t = 0; t < tens; t++) {
    const cx = startX + t * gapX;
    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#666666" stroke-width="1.2"/>';
    for (let k = 0; k < 10; k++) {
      const ang = (k * 36 - 90) * Math.PI / 180;
      const bx = (cx + R * Math.cos(ang)).toFixed(1);
      const by = (cy + R * Math.sin(ang)).toFixed(1);
      svg += '<circle cx="' + bx + '" cy="' + by + '" r="4.8" fill="' + ringColors[k] + '" stroke="#444444" stroke-width="1"/>';
    }
  }
  const ox = startX + tens * gapX + 12;
  if (ones === 10) {
    for (let k = 0; k < 10; k++) {
      const ang = (k * 36 - 90) * Math.PI / 180;
      const bx = (ox + 4 + R * Math.cos(ang)).toFixed(1);
      const by = (cy + R * Math.sin(ang)).toFixed(1);
      svg += '<circle cx="' + bx + '" cy="' + by + '" r="4.8" fill="' + ringColors[k] + '" stroke="#444444" stroke-width="1"/>';
    }
  } else {
    const pos = [
      [0, -14], [14, -10], [-12, 2], [2, 2], [16, 4],
      [-10, 15], [4, 16], [18, 15], [-14, -11]
    ];
    for (let i = 0; i < ones; i++) {
      const p = pos[i % pos.length];
      const bx = ox + 4 + p[0];
      const by = cy + p[1];
      svg += '<circle cx="' + bx + '" cy="' + by + '" r="4.8" fill="' + ringColors[i % 10] + '" stroke="#444444" stroke-width="1"/>';
    }
  }
  const parts = eq.split('□');
  if (parts.length === 2) {
    svg += '<text x="148" y="112" font-family="sans-serif" font-size="20" font-weight="bold" fill="#222222" text-anchor="end">' + parts[0] + '</text>';
    svg += '<rect x="156" y="90" width="38" height="32" rx="4" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>';
  } else {
    svg += '<text x="160" y="112" font-family="sans-serif" font-size="20" font-weight="bold" fill="#222222" text-anchor="middle">' + eq + '</text>';
  }
  svg += '</svg>';
  return svg;
}

/** drawStepOneFlowe103b(input) : 이전 수·다음 수 화살표 흐름과 아래 +1/-1 식을 그린다 (3, 4, 5, 6, 7, 8쪽)
 *  input: { mode:'next'|'prev'|'stripAndFlow'|'bothWithEq', n:12, labels:['㉠','㉡','㉢','㉣'] } */
function drawStepOneFlowe103b(input) {
  const mode = input.mode || 'next';
  const n = input.n;
  const L = input.labels || ['㉠', '㉡', '㉢', '㉣'];
  const drawBox = (x, y, w, h, txt, round) => {
    const r = round ? 8 : 3;
    let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>';
    if (txt) s += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222222" text-anchor="middle">' + txt + '</text>';
    return s;
  };
  const drawArrow = (x1, x2, y, topTxt) => {
    const dir = x2 > x1 ? 1 : -1;
    const tip = x2;
    const base = x2 - dir * 10;
    let s = '<line x1="' + x1 + '" y1="' + y + '" x2="' + base + '" y2="' + y + '" stroke="#9cc4cc" stroke-width="4"/>';
    s += '<polygon points="' + tip + ',' + y + ' ' + base + ',' + (y - 6) + ' ' + base + ',' + (y + 6) + '" fill="#9cc4cc"/>';
    if (topTxt) {
      s += '<text x="' + ((x1 + x2) / 2) + '" y="' + (y - 10) + '" font-family="sans-serif" font-size="15" fill="#222222" text-anchor="middle">' + topTxt + '</text>';
    }
    return s;
  };
  if (mode === 'next' || mode === 'prev') {
    const W = 280, H = 125;
    let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    if (mode === 'next') {
      svg += '<text x="55" y="44" font-family="sans-serif" font-size="20" font-weight="bold" fill="#222222" text-anchor="middle">' + n + '</text>';
      svg += drawArrow(80, 175, 38, '다음 수');
      svg += drawBox(185, 18, 44, 40, L[0], true);
    } else {
      svg += drawBox(50, 18, 44, 40, L[0], true);
      svg += drawArrow(195, 102, 38, '이전 수');
      svg += '<text x="220" y="44" font-family="sans-serif" font-size="20" font-weight="bold" fill="#222222" text-anchor="middle">' + n + '</text>';
    }
    const op = mode === 'next' ? '+' : '-';
    svg += '<text x="155" y="102" font-family="sans-serif" font-size="20" font-weight="bold" fill="#222222" text-anchor="end">' + n + ' ' + op + ' 1 =</text>';
    svg += drawBox(166, 80, 44, 34, L[1], false);
    svg += '</svg>';
    return svg;
  }
  if (mode === 'stripAndFlow') {
    const W = 336, H = 105;
    let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    svg += '<rect x="10" y="20" width="40" height="36" rx="6" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>';
    svg += '<text x="30" y="44" font-family="sans-serif" font-size="17" font-weight="bold" fill="#222222" text-anchor="middle">' + L[0] + '</text>';
    svg += '<rect x="50" y="20" width="40" height="36" fill="#fdebd0" stroke="#f0b04a" stroke-width="2"/>';
    svg += '<text x="70" y="44" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222222" text-anchor="middle">' + n + '</text>';
    svg += '<rect x="90" y="20" width="40" height="36" rx="6" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>';
    svg += '<text x="110" y="44" font-family="sans-serif" font-size="17" font-weight="bold" fill="#222222" text-anchor="middle">' + L[1] + '</text>';
    svg += '<path d="M 66 58 Q 48 74 32 60" fill="none" stroke="#9cc4cc" stroke-width="2"/>';
    svg += '<polygon points="30,58 37,60 33,65" fill="#9cc4cc"/>';
    svg += '<path d="M 74 58 Q 92 74 108 60" fill="none" stroke="#9cc4cc" stroke-width="2"/>';
    svg += '<polygon points="110,58 107,65 103,60" fill="#9cc4cc"/>';
    svg += '<text x="45" y="88" font-family="sans-serif" font-size="13" fill="#222222" text-anchor="middle">이전 수</text>';
    svg += '<text x="95" y="88" font-family="sans-serif" font-size="13" fill="#222222" text-anchor="middle">다음 수</text>';
    svg += drawBox(152, 20, 38, 36, L[2], true);
    svg += drawArrow(226, 196, 38, '-1');
    svg += '<text x="242" y="44" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222222" text-anchor="middle">' + n + '</text>';
    svg += drawArrow(258, 288, 38, '+1');
    svg += drawBox(292, 20, 38, 36, L[3], true);
    svg += '</svg>';
    return svg;
  }
  const W = 300, H = 160;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += drawBox(20, 18, 42, 38, L[0], true);
  svg += drawArrow(126, 68, 37, '이전 수');
  svg += '<text x="150" y="44" font-family="sans-serif" font-size="19" font-weight="bold" fill="#222222" text-anchor="middle">' + n + '</text>';
  svg += drawArrow(174, 232, 37, '다음 수');
  svg += drawBox(238, 18, 42, 38, L[1], true);
  svg += '<text x="155" y="96" font-family="sans-serif" font-size="19" font-weight="bold" fill="#222222" text-anchor="end">' + n + ' + 1 =</text>';
  svg += drawBox(165, 74, 42, 32, L[2], false);
  svg += '<text x="155" y="138" font-family="sans-serif" font-size="19" font-weight="bold" fill="#222222" text-anchor="end">' + n + ' - 1 =</text>';
  svg += drawBox(165, 116, 42, 32, L[3], false);
  svg += '</svg>';
  return svg;
}

/** drawBetweenBoxArrowe103b(input) : 두 수 상자와 화살표, 괄호 빈칸을 그린다 (12쪽)
 *  input: { pairText:'42와 44', blank:'□' } */
function drawBetweenBoxArrowe103b(input) {
  const pairText = input.pairText || '42와 44';
  const blank = input.blank || '□';
  const W = 310, H = 64;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="14" y="12" width="110" height="40" rx="6" fill="#fdebd0" stroke="#f0b04a" stroke-width="2"/>';
  svg += '<text x="69" y="38" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222222" text-anchor="middle">' + pairText + '</text>';
  svg += '<line x1="138" y1="32" x2="156" y2="32" stroke="#a3c9a8" stroke-width="4" stroke-linecap="round"/>';
  svg += '<polygon points="164,32 153,25 153,39" fill="#a3c9a8"/>';
  svg += '<text x="176" y="38" font-family="sans-serif" font-size="20" fill="#222222">(</text>';
  svg += '<text x="235" y="38" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222222" text-anchor="middle">' + blank + '</text>';
  svg += '<text x="288" y="38" font-family="sans-serif" font-size="20" fill="#222222">)</text>';
  svg += '</svg>';
  return svg;
}

/** drawCompareBundlesAndCubese103b(input) : 막대 묶음 또는 수 모형 두 상자와 아래 비교 문장을 그린다 (13, 14쪽)
 *  input: { kind:'sticks'|'bars'|'cubes', left:26, right:32, lines:['26은 32보다 ( 큽니다, 작습니다 ).'] } */
function drawCompareBundlesAndCubese103b(input) {
  const kind = input.kind || 'sticks';
  const left = input.left || 26;
  const right = input.right || 32;
  const lines = input.lines || [];
  const W = 336, boxH = 96, H = boxH + 22 + lines.length * 28;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  const drawSide = (x0, y0, w, h, val, isRight) => {
    let s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" rx="8" fill="#ffffff" stroke="#d9b38c" stroke-width="2"/>';
    const tens = Math.floor(val / 10);
    const ones = val % 10;
    if (kind === 'sticks') {
      const cMain = isRight ? '#e06688' : '#7eb85c';
      const cDark = isRight ? '#b33c5e' : '#568c38';
      const startX = x0 + 10;
      for (let t = 0; t < tens; t++) {
        const bx = startX + t * 23;
        const by = y0 + 16;
        for (let k = 0; k < 4; k++) {
          s += '<rect x="' + (bx + k * 4) + '" y="' + by + '" width="3.5" height="60" rx="1" fill="' + cMain + '" stroke="' + cDark + '" stroke-width="0.7"/>';
        }
        s += '<rect x="' + (bx - 1) + '" y="' + (by + 24) + '" width="18" height="13" rx="2" fill="#f5d76e" stroke="#c9a536" stroke-width="0.8"/>';
        s += '<text x="' + (bx + 8) + '" y="' + (by + 34) + '" font-family="sans-serif" font-size="9.5" font-weight="bold" fill="#222222" text-anchor="middle">10</text>';
      }
      const ox = startX + tens * 23 + 3;
      for (let i = 0; i < ones; i++) {
        const sx = ox + i * 5.2;
        s += '<rect x="' + sx + '" y="' + (y0 + 20) + '" width="3.5" height="56" rx="1" fill="' + cMain + '" stroke="' + cDark + '" stroke-width="0.7"/>';
      }
    } else if (kind === 'bars') {
      const bx = x0 + 14;
      for (let t = 0; t < tens; t++) {
        const by = y0 + 10 + t * 14;
        s += '<rect x="' + bx + '" y="' + by + '" width="110" height="10" fill="#2b3e99" stroke="#1a2666" stroke-width="0.8"/>';
        for (let k = 1; k < 10; k++) {
          s += '<line x1="' + (bx + k * 11) + '" y1="' + by + '" x2="' + (bx + k * 11) + '" y2="' + (by + 10) + '" stroke="#7c8fe0" stroke-width="0.7"/>';
        }
      }
      const oy = y0 + 12 + tens * 14;
      for (let i = 0; i < ones; i++) {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const cx = bx + col * 22;
        const cy = oy + row * 13;
        s += '<rect x="' + cx + '" y="' + cy + '" width="11" height="10" fill="#2b3e99" stroke="#1a2666" stroke-width="0.8"/>';
      }
    } else {
      const bx = x0 + 14;
      for (let t = 0; t < tens; t++) {
        const by = y0 + 10 + t * 14;
        s += '<rect x="' + bx + '" y="' + by + '" width="110" height="10" fill="#5b8bd9" stroke="#365d9e" stroke-width="0.8"/>';
        for (let k = 1; k < 10; k++) {
          s += '<line x1="' + (bx + k * 11) + '" y1="' + by + '" x2="' + (bx + k * 11) + '" y2="' + (by + 10) + '" stroke="#a6c4f2" stroke-width="0.7"/>';
        }
      }
      const oy = y0 + 12 + tens * 14;
      for (let i = 0; i < ones; i++) {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const cx = bx + col * 22;
        const cy = oy + row * 13;
        s += '<rect x="' + cx + '" y="' + cy + '" width="11" height="10" fill="#e66c55" stroke="#b34430" stroke-width="0.8"/>';
      }
    }
    return s;
  };

  svg += drawSide(10, 8, 154, boxH, left, false);
  svg += drawSide(172, 8, 154, boxH, right, true);
  for (let i = 0; i < lines.length; i++) {
    svg += '<text x="168" y="' + (boxH + 34 + i * 26) + '" font-family="sans-serif" font-size="16" font-weight="bold" fill="#222222" text-anchor="middle">' + lines[i] + '</text>';
  }
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawBeadRingsAdde103b,
  drawStepOneFlowe103b,
  drawBetweenBoxArrowe103b,
  drawCompareBundlesAndCubese103b
};

REGISTER((function (H) {
  const T = [];

  const SINO_TENS = ['', '십', '이십', '삼십', '사십', '오십'];
  const SINO_ONES = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const NATIVE_TENS = ['', '열', '스물', '서른', '마흔', '쉰'];
  const NATIVE_ONES = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];

  function readSino(n) {
    const t = Math.floor(n / 10), o = n % 10;
    return SINO_TENS[t] + SINO_ONES[o];
  }
  function readNative(n) {
    const t = Math.floor(n / 10), o = n % 10;
    return NATIVE_TENS[t] + NATIVE_ONES[o];
  }

  // e103b01: 1쪽 - 구슬 그림을 보고 40 + 몇 계산하기
  T.push({
    id: 'e103b01',
    name: '몇십몇 알아보기 - 구슬 묶음과 덧셈식',
    pages: [1],
    level: 1,
    gen(R) {
      const tens = R.pick([4, 3, 2, 4]);
      const ones = R.int(1, 10);
      const ans = tens * 10 + ones;
      const base = tens * 10;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawBeadRingsAdde103b',
          input: { tens, ones, eq: base + ' + ' + ones + ' = □' }
        },
        answer: ans,
        solution: '$' + base + '+' + ones + '=' + ans + '$' + H.josa(ans, '이다') + '.'
      };
    }
  });

  // e103b02: 2쪽 상단 - 41~50을 두 가지로 읽기
  T.push({
    id: 'e103b02',
    name: '몇십몇을 두 가지로 읽기',
    pages: [2],
    level: 1,
    gen(R) {
      const n = R.int(21, 50);
      const sino = readSino(n);
      const native = readNative(n);
      const swap = R.int(0, 1) === 1;
      const correct = swap ? native + ', ' + sino : sino + ', ' + native;
      const pool = [];
      for (const d of [-10, -2, -1, 1, 2, 10]) {
        const m = n + d;
        if (m >= 11 && m <= 50) {
          pool.push(swap ? readNative(m) + ', ' + readSino(m) : readSino(m) + ', ' + readNative(m));
          pool.push(swap ? readNative(n) + ', ' + readSino(m) : readSino(n) + ', ' + readNative(m));
          pool.push(swap ? readNative(m) + ', ' + readSino(n) : readSino(m) + ', ' + readNative(n));
        }
      }
      const { choices, answer } = H.choices(R, correct, pool);
      return {
        question: '다음 수를 두 가지로 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawCardLayoutE09H',
          input: { mode: 'cardsRow', cards: [n], tinted: true }
        },
        choices,
        answer,
        solution: H.m(n, '은는') + ' ' + sino + ' 또는 ' + native + H.josa(native, '으로') + ' 읽는다.'
      };
    }
  });

  // e103b03: 2쪽 하단 - 10개씩 묶음과 낱개
  T.push({
    id: 'e103b03',
    name: '몇십몇을 10개씩 묶음과 낱개로 나타내기',
    pages: [2],
    level: 1,
    gen(R) {
      let n = R.int(21, 49);
      while (n % 10 === 0) n = R.int(21, 49);
      const t = Math.floor(n / 10);
      const o = n % 10;
      const correct = t + ', ' + o;
      const wrongs = [
        o + ', ' + t,
        (t * 10) + ', ' + o,
        (t + 1) + ', ' + o,
        (t - 1) + ', ' + o,
        t + ', ' + ((o + 1) % 10),
        t + ', ' + ((o + 9) % 10)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: H.m(n, '은는') + ' $10$개씩 묶음 ㉠개와 낱개 ㉡개입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        choices,
        answer,
        solution: H.m(n, '은는') + ' $10$개씩 묶음 $' + t + '$개와 낱개 $' + o + '$개이다.'
      };
    }
  });

  // e103b04: 3쪽 (1),(3),(5),(7) - 다음 수와 +1
  T.push({
    id: 'e103b04',
    name: '50까지의 수에서 다음 수와 더하기 1',
    pages: [3],
    level: 1,
    gen(R) {
      const n = R.int(10, 49);
      const ans = n + 1;
      const correct = ans + ', ' + ans;
      const wrongs = [
        (n - 1) + ', ' + (n - 1),
        ans + ', ' + (n - 1),
        (n - 1) + ', ' + ans,
        (n + 2) + ', ' + (n + 2),
        n + ', ' + ans
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepOneFlowe103b',
          input: { mode: 'next', n, labels: ['㉠', '㉡'] }
        },
        choices,
        answer,
        solution: '$' + n + '$의 바로 다음 수는 $' + ans + '$이므로 $' + n + '+1=' + ans + '$' + H.josa(ans, '이다') + '.'
      };
    }
  });

  // e103b05: 3쪽 (2),(4),(6),(8) - 이전 수와 -1
  T.push({
    id: 'e103b05',
    name: '50까지의 수에서 이전 수와 빼기 1',
    pages: [3],
    level: 1,
    gen(R) {
      const n = R.int(11, 49);
      const ans = n - 1;
      const correct = ans + ', ' + ans;
      const wrongs = [
        (n + 1) + ', ' + (n + 1),
        ans + ', ' + (n + 1),
        (n + 1) + ', ' + ans,
        (n - 2) + ', ' + (n - 2),
        n + ', ' + ans
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepOneFlowe103b',
          input: { mode: 'prev', n, labels: ['㉠', '㉡'] }
        },
        choices,
        answer,
        solution: '$' + n + '$의 바로 이전 수는 $' + ans + '$이므로 $' + n + '-1=' + ans + '$' + H.josa(ans, '이다') + '.'
      };
    }
  });

  // e103b06: 4쪽 - 수 띠(이전 수, 다음 수)와 -1, +1 화살표
  T.push({
    id: 'e103b06',
    name: '이전 수·다음 수와 -1, +1',
    pages: [4],
    level: 2,
    gen(R) {
      const n = R.int(11, 49);
      const prev = n - 1, next = n + 1;
      const correct = prev + ', ' + next + ', ' + prev + ', ' + next;
      const wrongs = [
        next + ', ' + prev + ', ' + next + ', ' + prev,
        prev + ', ' + next + ', ' + next + ', ' + prev,
        next + ', ' + prev + ', ' + prev + ', ' + next,
        (n - 2) + ', ' + (n + 2) + ', ' + (n - 2) + ', ' + (n + 2),
        prev + ', ' + (n + 2) + ', ' + prev + ', ' + (n + 2)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepOneFlowe103b',
          input: { mode: 'stripAndFlow', n, labels: ['㉠', '㉡', '㉢', '㉣'] }
        },
        choices,
        answer,
        solution: '$' + n + '$보다 $1$ 작은 이전 수는 $' + prev + '$이고, $1$ 큰 다음 수는 $' + next + '$' + H.josa(next, '이다') + '.'
      };
    }
  });

  // e103b07: 5, 6, 7, 8쪽 - 이전 수·다음 수 화살표와 +1, -1 식
  T.push({
    id: 'e103b07',
    name: '50까지의 수에서 이전 수·다음 수와 +1, -1 식',
    pages: [5, 6, 7, 8],
    level: 2,
    gen(R) {
      const n = R.int(10, 49);
      const prev = n - 1, next = n + 1;
      const correct = prev + ', ' + next + ', ' + next + ', ' + prev;
      const wrongs = [
        prev + ', ' + next + ', ' + prev + ', ' + next,
        next + ', ' + prev + ', ' + next + ', ' + prev,
        next + ', ' + prev + ', ' + prev + ', ' + next,
        (prev - 1) + ', ' + next + ', ' + next + ', ' + (prev - 1),
        prev + ', ' + (next + 1) + ', ' + (next + 1) + ', ' + prev
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepOneFlowe103b',
          input: { mode: 'bothWithEq', n, labels: ['㉠', '㉡', '㉢', '㉣'] }
        },
        choices,
        answer,
        solution: '$' + n + '$의 이전 수는 $' + prev + '$, 다음 수는 $' + next + '$이고, $' + n + '+1=' + next + '$, $' + n + '-1=' + prev + '$' + H.josa(prev, '이다') + '.'
      };
    }
  });

  // e103b08: 9쪽 (1)~(6) - 동그라미 연결 그림(사이의 수 1개, 캡션 있음)
  T.push({
    id: 'e103b08',
    name: '두 수 사이의 수 (1개, 설명 그림)',
    pages: [9],
    level: 1,
    gen(R) {
      const n = R.int(11, 48);
      return {
        question: '빈 곳에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawCellsWS',
          input: {
            cells: [String(n), '□', String(n + 2)],
            shape: 'circle',
            captions: [{ at: 1, text: '사이의 수' }]
          }
        },
        answer: n + 1,
        solution: H.m(n, '과와') + ' $' + (n + 2) + '$ 사이의 수는 $' + (n + 1) + '$' + H.josa(n + 1, '이다') + '.'
      };
    }
  });

  // e103b09: 9쪽 (7)~(8) - 동그라미 연결 그림(사이의 수 2개, 캡션 있음)
  T.push({
    id: 'e103b09',
    name: '두 수 사이의 수 (2개, 설명 그림)',
    pages: [9],
    level: 2,
    gen(R) {
      const n = R.int(11, 47);
      const a = n + 1, b = n + 2;
      const correct = a + ', ' + b;
      const wrongs = [
        b + ', ' + a,
        n + ', ' + a,
        b + ', ' + (n + 3),
        (n - 1) + ', ' + a,
        a + ', ' + (n + 3)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCellsWS',
          input: {
            cells: [String(n), '㉠', '㉡', String(n + 3)],
            shape: 'circle',
            captions: [{ at: 1.5, text: '사이의 수' }]
          }
        },
        choices,
        answer,
        solution: H.m(n, '과와') + ' $' + (n + 3) + '$ 사이의 수는 $' + a + '$, $' + b + '$' + H.josa(b, '이다') + '.'
      };
    }
  });

  // e103b10: 10쪽 (1)~(4) - 문장으로 두 수 사이의 수(1개) 구하기
  T.push({
    id: 'e103b10',
    name: '두 수 사이의 수 문장 완성하기 (1개)',
    pages: [10],
    level: 1,
    gen(R) {
      const n = R.int(11, 48);
      return {
        question: H.m(n, '과와') + ' $' + (n + 2) + '$ 사이의 수는 □입니다. □ 안에 알맞은 수를 쓰세요.',
        answer: n + 1,
        solution: '$' + n + '$보다 크고 $' + (n + 2) + '$보다 작은 수는 $' + (n + 1) + '$' + H.josa(n + 1, '이다') + '.'
      };
    }
  });

  // e103b11: 10쪽 (5)~(12) - 문장으로 두 수 사이의 수(여러 개) 구하기
  T.push({
    id: 'e103b11',
    name: '두 수 사이의 수 문장 완성하기 (여러 개)',
    pages: [10],
    level: 2,
    gen(R) {
      const k = R.pick([2, 2, 3, 3, 4, 5]);
      const n = R.int(11, 50 - k - 1);
      const end = n + k + 1;
      const seq = [];
      for (let i = 1; i <= k; i++) seq.push(n + i);
      const correct = seq.join(', ');
      const makeSeq = (start, len) => {
        const arr = [];
        for (let i = 0; i < len; i++) arr.push(start + i);
        return arr.join(', ');
      };
      const wrongs = [
        makeSeq(n, k),
        makeSeq(n + 2, k),
        makeSeq(n - 1, k),
        seq.slice().reverse().join(', '),
        makeSeq(n + 1, k - 1) + ', ' + end
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: H.m(n, '과와') + ' $' + end + '$ 사이의 수를 모두 바르게 나열한 것을 고르세요.',
        choices,
        answer,
        solution: H.m(n, '과와') + ' $' + end + '$ 사이의 수는 ' + seq.map(x => '$' + x + '$').join(', ') + H.josa(seq[seq.length - 1], '이다') + '.'
      };
    }
  });

  // e103b12: 11쪽 (1)~(10) - 동그라미 연결 빈칸 채우기
  T.push({
    id: 'e103b12',
    name: '동그라미 수 연결에서 사이의 수 채우기',
    pages: [11],
    level: 1,
    gen(R) {
      const two = R.int(0, 1) === 1;
      if (!two) {
        const n = R.int(11, 48);
        return {
          question: '빈 곳에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawCellsWS',
            input: { cells: [String(n), '□', String(n + 2)], shape: 'circle' }
          },
          answer: n + 1,
          solution: H.m(n, '과와') + ' $' + (n + 2) + '$ 사이의 수는 $' + (n + 1) + '$' + H.josa(n + 1, '이다') + '.'
        };
      }
      const n = R.int(11, 47);
      const a = n + 1, b = n + 2;
      const correct = a + ', ' + b;
      const wrongs = [
        b + ', ' + a,
        n + ', ' + a,
        b + ', ' + (n + 3),
        (n - 1) + ', ' + a,
        a + ', ' + (n + 3)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCellsWS',
          input: { cells: [String(n), '㉠', '㉡', String(n + 3)], shape: 'circle' }
        },
        choices,
        answer,
        solution: H.m(n, '과와') + ' $' + (n + 3) + '$ 사이의 수는 $' + a + '$, $' + b + '$' + H.josa(b, '이다') + '.'
      };
    }
  });

  // e103b13: 11쪽 (11)~(12) - 동그라미 연결 양끝 빈칸 채우기
  T.push({
    id: 'e103b13',
    name: '동그라미 수 연결에서 양끝 수 채우기',
    pages: [11],
    level: 2,
    gen(R) {
      const n = R.int(12, 48);
      const left = n - 1, right = n + 2;
      const correct = left + ', ' + right;
      const wrongs = [
        right + ', ' + left,
        (n - 2) + ', ' + right,
        left + ', ' + (n + 3),
        n + ', ' + (n + 3),
        (n - 2) + ', ' + (n + 1)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCellsWS',
          input: { cells: ['㉠', String(n), String(n + 1), '㉡'], shape: 'circle' }
        },
        choices,
        answer,
        solution: '$' + n + '$의 바로 앞의 수는 $' + left + '$이고, $' + (n + 1) + '$의 바로 다음 수는 $' + right + '$' + H.josa(right, '이다') + '.'
      };
    }
  });

  // e103b14: 12쪽 - 상자 안의 두 수 사이의 수 찾기
  T.push({
    id: 'e103b14',
    name: '상자 안의 두 수 사이의 수 구하기',
    pages: [12],
    level: 2,
    gen(R) {
      const k = R.pick([1, 1, 2, 2, 3, 4, 5]);
      const n = R.int(11, 50 - k - 1);
      const end = n + k + 1;
      const pairText = n + H.josa(n, '과와') + ' ' + end;
      if (k === 1) {
        return {
          question: '두 수 사이의 수를 구해 보세요.',
          figure: {
            tool: 'drawBetweenBoxArrowe103b',
            input: { pairText, blank: '□' }
          },
          answer: n + 1,
          solution: H.m(n, '과와') + ' $' + end + '$ 사이의 수는 $' + (n + 1) + '$' + H.josa(n + 1, '이다') + '.'
        };
      }
      const seq = [];
      for (let i = 1; i <= k; i++) seq.push(n + i);
      const correct = seq.join(', ');
      const makeSeq = (start, len) => {
        const arr = [];
        for (let i = 0; i < len; i++) arr.push(start + i);
        return arr.join(', ');
      };
      const wrongs = [
        makeSeq(n, k),
        makeSeq(n + 2, k),
        makeSeq(n - 1, k),
        seq.slice().reverse().join(', '),
        makeSeq(n + 1, k - 1) + ', ' + end
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 수 사이의 수를 모두 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawBetweenBoxArrowe103b',
          input: { pairText, blank: '㉠' }
        },
        choices,
        answer,
        solution: H.m(n, '과와') + ' $' + end + '$ 사이의 수는 ' + seq.map(x => '$' + x + '$').join(', ') + H.josa(seq[seq.length - 1], '이다') + '.'
      };
    }
  });

  // e103b15: 13, 14쪽 - 묶음·모형 그림을 보고 두 수의 크기 비교하기
  T.push({
    id: 'e103b15',
    name: '묶음과 모형 그림을 보고 두 수의 크기 비교하기',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const kind = R.pick(['sticks', 'bars', 'cubes']);
      const sameTens = R.int(0, 1) === 1;
      let left, right;
      if (sameTens) {
        const t = R.int(1, 4);
        const o1 = R.int(1, 9);
        let o2 = R.int(1, 9);
        while (o2 === o1) o2 = R.int(1, 9);
        left = t * 10 + o1;
        right = t * 10 + o2;
      } else {
        const t1 = R.int(1, 4);
        let t2 = R.int(1, 4);
        while (t2 === t1) t2 = R.int(1, 4);
        left = t1 * 10 + R.int(1, 9);
        right = t2 * 10 + R.int(1, 9);
      }
      const subType = R.int(0, 1);
      if (subType === 0) {
        const w1 = left > right ? '큽니다' : '작습니다';
        const w2 = right > left ? '큽니다' : '작습니다';
        const correct = w1 + ', ' + w2;
        const wrongs = [
          w2 + ', ' + w1,
          '큽니다, 큽니다',
          '작습니다, 작습니다',
          w1 + ', 같음',
          '같음, ' + w2
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const j1 = H.josa(left, '은는');
        const j2 = H.josa(right, '은는');
        return {
          question: '그림을 보고 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawCompareBundlesAndCubese103b',
            input: {
              kind,
              left,
              right,
              lines: [
                left + j1 + ' ' + right + '보다 ㉠( 큽니다, 작습니다 ).',
                right + j2 + ' ' + left + '보다 ㉡( 큽니다, 작습니다 ).'
              ]
            }
          },
          choices,
          answer,
          solution: H.m(left, '은는') + ' $' + right + '$보다 ' + (left > right ? '크고' : '작고') + ', ' + H.m(right, '은는') + ' $' + left + '$보다 ' + (right > left ? '크다' : '작다') + '.'
        };
      }
      const big = Math.max(left, right);
      const small = Math.min(left, right);
      const correct = big + ', ' + small + ', ' + small + ', ' + big;
      const wrongs = [
        small + ', ' + big + ', ' + big + ', ' + small,
        big + ', ' + small + ', ' + big + ', ' + small,
        small + ', ' + big + ', ' + small + ', ' + big,
        (big + 1) + ', ' + small + ', ' + small + ', ' + (big + 1),
        big + ', ' + (small - 1) + ', ' + (small - 1) + ', ' + big
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const jBig = H.josa(big, '은는');
      const jSmall = H.josa(small, '은는');
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCompareBundlesAndCubese103b',
          input: {
            kind,
            left,
            right,
            lines: [
              '[ ㉠ ]' + jBig + ' [ ㉡ ]보다 큽니다.',
              '[ ㉢ ]' + jSmall + ' [ ㉣ ]보다 작습니다.'
            ]
          }
        },
        choices,
        answer,
        solution: '왼쪽은 $' + left + '$, 오른쪽은 $' + right + '$이므로 ' + H.m(big, '은는') + ' $' + small + '$보다 크고, ' + H.m(small, '은는') + ' $' + big + '$보다 작다.'
      };
    }
  });

  return {
    unit: 'e103b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e103b',e)}}
