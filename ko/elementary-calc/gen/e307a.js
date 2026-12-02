// ---- e307a
if(!CALLS['e307a']){CALLS['e307a']=1;try{
/**
 * drawCompareCircleE307a(input) : 두 분수 사이에 크기 비교 동그라미(㉠)가 있는 그림을 그린다.
 * - left: { w?: number, n: number, d: number }
 * - right: { w?: number, n: number, d: number }
 * - mark?: string (기본 '㉠')
 * 예시: { left: { n: 11, d: 4 }, right: { n: 13, d: 4 }, mark: '㉠' }
 */
function drawCompareCircleE307a(input) {
  const mark = input.mark || '㉠';
  const W = 280, H = 76, cy = 38;
  function fracSvg(f, cx) {
    const hasW = f.w !== undefined && f.w !== null && f.w !== '';
    const fx = hasW ? cx + 10 : cx;
    const wx = cx - 14;
    let s = '';
    if (hasW) {
      s += `<text x="${wx}" y="${cy + 6}" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.w}</text>`;
    }
    s += `<text x="${fx}" y="${cy - 10}" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.n}</text>`;
    s += `<line x1="${fx - 15}" y1="${cy}" x2="${fx + 15}" y2="${cy}" stroke="#1B3A5B" stroke-width="2"/>`;
    s += `<text x="${fx}" y="${cy + 20}" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.d}</text>`;
    return s;
  }
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="12" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  out += fracSvg(input.left, 78);
  out += `<circle cx="140" cy="${cy}" r="18" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  out += `<text x="140" y="${cy + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">${mark}</text>`;
  out += fracSvg(input.right, 202);
  out += `</svg>`;
  return out;
}

/**
 * drawTournamentE307a(input) : 4개의 분수를 토너먼트 대진표 모양으로 비교하여 빈칸(㉠, ㉡, ㉢)에 더 큰 분수를 넣는 그림을 그린다.
 * - bottom: { w?: number, n: number, d: number }[] (길이 4)
 * - labels?: string[] (기본 ['㉠', '㉡', '㉢'] : 왼쪽 중간, 오른쪽 중간, 맨 위 순서)
 * 예시: { bottom: [{ n: 11, d: 6 }, { n: 13, d: 6 }, { n: 15, d: 6 }, { n: 10, d: 6 }], labels: ['㉠', '㉡', '㉢'] }
 */
function drawTournamentE307a(input) {
  const W = 310, H = 220;
  const labels = input.labels || ['㉠', '㉡', '㉢'];
  const bot = input.bottom;
  const xs = [44, 114, 196, 266];
  const midXs = [79, 231];
  const topX = 155;

  function drawFracInBox(f, cx, cy) {
    const hasW = f.w !== undefined && f.w !== null && f.w !== '';
    const fx = hasW ? cx + 8 : cx;
    const wx = cx - 12;
    let s = '';
    if (hasW) {
      s += `<text x="${wx}" y="${cy + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.w}</text>`;
    }
    s += `<text x="${fx}" y="${cy - 8}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.n}</text>`;
    s += `<line x1="${fx - 12}" y1="${cy}" x2="${fx + 12}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    s += `<text x="${fx}" y="${cy + 17}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.d}</text>`;
    return s;
  }

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 연결선 (아래 -> 중간)
  const yBotTop = 156, yMidLine1 = 143, yMidBot = 130;
  out += `<path d="M ${xs[0]} ${yBotTop} L ${xs[0]} ${yMidLine1} L ${xs[1]} ${yMidLine1} L ${xs[1]} ${yBotTop}" fill="none" stroke="#ED764B" stroke-width="2"/>`;
  out += `<line x1="${midXs[0]}" y1="${yMidLine1}" x2="${midXs[0]}" y2="${yMidBot}" stroke="#ED764B" stroke-width="2"/>`;

  out += `<path d="M ${xs[2]} ${yBotTop} L ${xs[2]} ${yMidLine1} L ${xs[3]} ${yMidLine1} L ${xs[3]} ${yBotTop}" fill="none" stroke="#ED764B" stroke-width="2"/>`;
  out += `<line x1="${midXs[1]}" y1="${yMidLine1}" x2="${midXs[1]}" y2="${yMidBot}" stroke="#ED764B" stroke-width="2"/>`;

  // 연결선 (중간 -> 위)
  const yMidTop = 80, yMidLine2 = 67, yTopBot = 54;
  out += `<path d="M ${midXs[0]} ${yMidTop} L ${midXs[0]} ${yMidLine2} L ${midXs[1]} ${yMidLine2} L ${midXs[1]} ${yMidTop}" fill="none" stroke="#ED764B" stroke-width="2"/>`;
  out += `<line x1="${topX}" y1="${yMidLine2}" x2="${topX}" y2="${yTopBot}" stroke="#ED764B" stroke-width="2"/>`;

  // 맨 위 상자 (labels[2])
  out += `<rect x="${topX - 28}" y="8" width="56" height="46" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  out += `<text x="${topX}" y="37" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[2]}</text>`;

  // 중간 상자 2개 (labels[0], labels[1])
  for (let i = 0; i < 2; i++) {
    const cx = midXs[i];
    out += `<rect x="${cx - 28}" y="80" width="56" height="50" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
    out += `<text x="${cx}" y="111" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[i]}</text>`;
  }

  // 아래 분수 상자 4개
  for (let i = 0; i < 4; i++) {
    const cx = xs[i];
    out += `<rect x="${cx - 28}" y="156" width="56" height="54" rx="8" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>`;
    out += drawFracInBox(bot[i], cx, 183);
  }

  out += `</svg>`;
  return out;
}

/**
 * drawConvertCompareE307a(input) : 대분수를 가분수로, 또는 가분수를 대분수로 바꾸어 크기를 비교하는 단계 그림을 그린다.
 * - mode: 'toImproper' | 'toMixed'
 * - w: number, n: number, d: number, impN: number
 * - josa1: string ('과' 또는 '와'), josa2: string ('과' 또는 '와')
 * 예시: { mode: 'toImproper', w: 2, n: 1, d: 2, impN: 7, josa1: '와', josa2: '와' }
 */
function drawConvertCompareE307a(input) {
  const W = 336, H = 152;
  const w = input.w, n = input.n, d = input.d, impN = input.impN;
  const j1 = input.josa1 || '과', j2 = input.josa2 || '과';

  function drawFrac(num, den, cx, cy) {
    let s = `<text x="${cx}" y="${cy - 8}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${num}</text>`;
    s += `<line x1="${cx - 11}" y1="${cy}" x2="${cx + 11}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    s += `<text x="${cx}" y="${cy + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${den}</text>`;
    return s;
  }

  function drawMix(wh, num, den, cx, cy) {
    let s = `<text x="${cx - 12}" y="${cy + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${wh}</text>`;
    s += drawFrac(num, den, cx + 6, cy);
    return s;
  }

  function drawBox(cx, cy, label, wBox, hBox) {
    const bw = wBox || 26, bh = hBox || 24;
    let s = `<rect x="${cx - bw / 2}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<text x="${cx}" y="${cy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">${label}</text>`;
    return s;
  }

  function drawArrow(x, y) {
    let s = `<line x1="${x - 7}" y1="${y}" x2="${x + 5}" y2="${y}" stroke="#ED764B" stroke-width="2.2"/>`;
    s += `<polygon points="${x + 8},${y} ${x + 1},${y - 5} ${x + 1},${y + 5}" fill="#ED764B"/>`;
    return s;
  }

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;

  const y1 = 44;
  if (input.mode === 'toImproper') {
    // • w n/d -> w와 n/d -> [㉠]/d 과 n/d -> [㉡]/[㉢]
    out += `<circle cx="18" cy="${y1}" r="3" fill="#1B3A5B"/>`;
    out += drawMix(w, n, d, 42, y1);
    out += drawArrow(70, y1);
    out += `<text x="96" y="${y1 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${w}${j1}</text>`;
    out += drawFrac(n, d, 124, y1);
    out += drawArrow(148, y1);
    // [㉠]/d
    out += drawBox(176, y1 - 14, '㉠', 26, 22);
    out += `<line x1="162" y1="${y1 + 1}" x2="190" y2="${y1 + 1}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    out += `<text x="176" y="${y1 + 18}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${d}</text>`;
    out += `<text x="202" y="${y1 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${j2}</text>`;
    out += drawFrac(n, d, 224, y1);
    out += drawArrow(248, y1);
    // [㉡]/[㉢]
    out += drawBox(282, y1 - 14, '㉡', 28, 22);
    out += `<line x1="266" y1="${y1 + 1}" x2="298" y2="${y1 + 1}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    out += drawBox(282, y1 + 15, '㉢', 28, 22);

    // 둘째 줄: -> w n/d (㉣) impN/d
    const y2 = 110;
    out += drawArrow(62, y2);
    out += drawMix(w, n, d, 100, y2);
    out += `<circle cx="144" cy="${y2}" r="15" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    out += `<text x="144" y="${y2 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">㉣</text>`;
    out += drawFrac(impN, d, 184, y2);
  } else {
    // mode === 'toMixed'
    // • impN/d -> [㉠]/d 과 rem/d -> [㉡]과 rem/d -> [㉢] [㉣]/d
    const rem = impN % d;
    out += `<circle cx="16" cy="${y1}" r="3" fill="#1B3A5B"/>`;
    out += drawFrac(impN, d, 36, y1);
    out += drawArrow(60, y1);
    // [㉠]/d
    out += drawBox(86, y1 - 14, '㉠', 26, 22);
    out += `<line x1="72" y1="${y1 + 1}" x2="100" y2="${y1 + 1}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    out += `<text x="86" y="${y1 + 18}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${d}</text>`;
    out += `<text x="111" y="${y1 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${j1}</text>`;
    out += drawFrac(rem, d, 131, y1);
    out += drawArrow(153, y1);
    // [㉡]과 rem/d
    out += drawBox(178, y1, '㉡', 24, 24);
    out += `<text x="199" y="${y1 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${j2}</text>`;
    out += drawFrac(rem, d, 220, y1);
    out += drawArrow(243, y1);
    // [㉢] [㉣]/d
    out += drawBox(270, y1, '㉢', 24, 24);
    out += drawBox(302, y1 - 14, '㉣', 26, 22);
    out += `<line x1="288" y1="${y1 + 1}" x2="316" y2="${y1 + 1}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    out += `<text x="302" y="${y1 + 18}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${d}</text>`;

    // 둘째 줄: -> w n/d (㉤) impN/d
    const y2 = 110;
    out += drawArrow(62, y2);
    out += drawMix(w, n, d, 100, y2);
    out += `<circle cx="144" cy="${y2}" r="15" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    out += `<text x="144" y="${y2 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">㉤</text>`;
    out += drawFrac(impN, d, 184, y2);
  }

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawCompareCircleE307a: function (input) { return drawCompareCircleE307a(input); },
  drawTournamentE307a: function (input) { return drawTournamentE307a(input); },
  drawConvertCompareE307a: function (input) { return drawConvertCompareE307a(input); }
};

REGISTER((function (H) {
  const T = [];

  // e307a01 : 80쪽 (1), (2), (3), (5) - 분모가 같은 가분수의 크기 비교 (>, <)
  T.push({
    id: 'e307a01',
    name: '분모가 같은 가분수의 크기 비교',
    pages: [1],
    level: 1,
    gen(R) {
      const d = R.int(3, 8);
      const n1 = R.int(d + 1, d * 3 + 2);
      let n2 = R.int(d + 1, d * 3 + 2);
      while (n2 === n1) n2 = R.int(d + 1, d * 3 + 2);

      const ansSym = n1 > n2 ? '>' : '<';
      const wrongSym = n1 > n2 ? '<' : '>';
      const f1 = `\\frac{${n1}}{${d}}`;
      const f2 = `\\frac{${n2}}{${d}}`;

      const correct = `$${ansSym}$ (더 큰 분수: $${n1 > n2 ? f1 : f2}$)`;
      const wrongs = [
        `$${wrongSym}$ (더 큰 분수: $${n1 > n2 ? f2 : f1}$)`,
        `$${ansSym}$ (더 큰 분수: $${n1 > n2 ? f2 : f1}$)`,
        `$${wrongSym}$ (더 큰 분수: $${n1 > n2 ? f1 : f2}$)`,
        `$=$ (두 분수의 크기가 같음)`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `두 가분수의 크기를 비교하여 ㉠에 알맞은 기호와 더 큰 분수를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCompareCircleE307a',
          input: { left: { n: n1, d }, right: { n: n2, d }, mark: '㉠' }
        },
        choices,
        answer,
        solution: `분모가 같은 가분수는 분자가 클수록 더 크다. $${n1} ${ansSym} ${n2}$이므로 $${f1} ${ansSym} ${f2}$이다.`
      };
    }
  });

  // e307a02 : 80쪽 (4), (6), (7), (8) - 분모가 같은 대분수의 크기 비교 (>, <)
  T.push({
    id: 'e307a02',
    name: '분모가 같은 대분수의 크기 비교',
    pages: [1],
    level: 1,
    gen(R) {
      const d = R.int(4, 7);
      const sameWhole = R.int(0, 1) === 1;
      let w1, w2, n1, n2;
      if (sameWhole) {
        w1 = R.int(1, 2);
        w2 = w1;
        n1 = R.int(1, d - 1);
        n2 = R.int(1, d - 1);
        while (n2 === n1) n2 = R.int(1, d - 1);
      } else {
        w1 = R.int(1, 2);
        w2 = w1 === 1 ? 2 : 1;
        n1 = R.int(1, d - 1);
        n2 = R.int(1, d - 1);
        while (n1 === n2) n2 = R.int(1, d - 1);
      }

      const v1 = w1 * d + n1;
      const v2 = w2 * d + n2;
      const ansSym = v1 > v2 ? '>' : '<';
      const wrongSym = v1 > v2 ? '<' : '>';
      const f1 = `${w1}\\frac{${n1}}{${d}}`;
      const f2 = `${w2}\\frac{${n2}}{${d}}`;

      const correct = `$${ansSym}$ (더 큰 분수: $${v1 > v2 ? f1 : f2}$)`;
      const wrongs = [
        `$${wrongSym}$ (더 큰 분수: $${v1 > v2 ? f2 : f1}$)`,
        `$${ansSym}$ (더 큰 분수: $${v1 > v2 ? f2 : f1}$)`,
        `$${wrongSym}$ (더 큰 분수: $${v1 > v2 ? f1 : f2}$)`,
        `$=$ (두 분수의 크기가 같음)`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const reason = sameWhole
        ? `자연수가 $${w1}$${H.josa(w1, '으로')} 같으므로 분자를 비교하면 $${n1} ${ansSym} ${n2}$이다.`
        : `자연수를 비교하면 $${w1} ${ansSym} ${w2}$이다.`;

      return {
        question: `두 대분수의 크기를 비교하여 ㉠에 알맞은 기호와 더 큰 분수를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCompareCircleE307a',
          input: { left: { w: w1, n: n1, d }, right: { w: w2, n: n2, d }, mark: '㉠' }
        },
        choices,
        answer,
        solution: `${reason} 따라서 $${f1} ${ansSym} ${f2}$이다.`
      };
    }
  });

  // e307a03 : 81쪽 (1)~(4) - 가분수 크기 비교 토너먼트 (더 큰 분수 쓰기)
  T.push({
    id: 'e307a03',
    name: '분모가 같은 가분수 비교해 더 큰 분수 찾기',
    pages: [2],
    level: 2,
    gen(R) {
      const d = R.int(4, 7);
      const pool = [];
      for (let k = d + 3; k <= d * 2 + 5; k++) pool.push(k);
      const nums = R.sample(pool, 4);
      const [n1, n2, n3, n4] = nums;

      const m1 = Math.max(n1, n2);
      const m2 = Math.max(n3, n4);
      const top = Math.max(m1, m2);
      const min1 = Math.min(n1, n2);
      const min2 = Math.min(n3, n4);

      const fmt = (a, b, c) => `㉠ $\\frac{${a}}{${d}}$, ㉡ $\\frac{${b}}{${d}}$, ㉢ $\\frac{${c}}{${d}}$`;
      const correct = fmt(m1, m2, top);
      const wrongs = [
        fmt(m1, m2, Math.min(m1, m2)),
        fmt(min1, m2, Math.max(min1, m2)),
        fmt(m1, min2, Math.max(m1, min2)),
        fmt(min1, min2, Math.min(min1, min2)),
        fmt(m2, m1, top)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `두 분수의 크기를 비교하여 더 큰 분수를 빈칸에 쓰려고 합니다. ㉠, ㉡, ㉢에 알맞은 분수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTournamentE307a',
          input: {
            bottom: [
              { n: n1, d },
              { n: n2, d },
              { n: n3, d },
              { n: n4, d }
            ],
            labels: ['㉠', '㉡', '㉢']
          }
        },
        choices,
        answer,
        solution: `$\\frac{${n1}}{${d}}$${H.josa(n1, '과와')} $\\frac{${n2}}{${d}}$ 중 더 큰 분수는 ㉠ $\\frac{${m1}}{${d}}$이고, $\\frac{${n3}}{${d}}$${H.josa(n3, '과와')} $\\frac{${n4}}{${d}}$ 중 더 큰 분수는 ㉡ $\\frac{${m2}}{${d}}$이다. ㉠과 ㉡ 중 더 큰 분수는 ㉢ $\\frac{${top}}{${d}}$이다.`
      };
    }
  });

  // e307a04 : 81쪽 (5)~(6) - 대분수 크기 비교 토너먼트 (더 큰 분수 쓰기)
  T.push({
    id: 'e307a04',
    name: '분모가 같은 대분수 비교해 더 큰 분수 찾기',
    pages: [2],
    level: 2,
    gen(R) {
      const d = R.int(5, 8);
      const pool = [];
      for (let w = 1; w <= 2; w++) {
        for (let n = 1; n < d; n++) {
          pool.push({ w, n, d, val: w * d + n });
        }
      }
      const picked = R.sample(pool, 4);
      const [f1, f2, f3, f4] = picked;

      const m1 = f1.val > f2.val ? f1 : f2;
      const m2 = f3.val > f4.val ? f3 : f4;
      const top = m1.val > m2.val ? m1 : m2;
      const min1 = f1.val < f2.val ? f1 : f2;
      const min2 = f3.val < f4.val ? f3 : f4;

      const str = (f) => `${f.w}\\frac{${f.n}}{${f.d}}`;
      const fmt = (a, b, c) => `㉠ $${str(a)}$, ㉡ $${str(b)}$, ㉢ $${str(c)}$`;

      const correct = fmt(m1, m2, top);
      const wrongs = [
        fmt(m1, m2, m1.val < m2.val ? m1 : m2),
        fmt(min1, m2, min1.val > m2.val ? min1 : m2),
        fmt(m1, min2, m1.val > min2.val ? m1 : min2),
        fmt(min1, min2, min1.val < min2.val ? min1 : min2),
        fmt(m2, m1, top)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `두 분수의 크기를 비교하여 더 큰 분수를 빈칸에 쓰려고 합니다. ㉠, ㉡, ㉢에 알맞은 분수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTournamentE307a',
          input: {
            bottom: [f1, f2, f3, f4],
            labels: ['㉠', '㉡', '㉢']
          }
        },
        choices,
        answer,
        solution: `자연수가 클수록, 자연수가 같으면 분자가 클수록 더 크다. 따라서 ㉠은 $${str(m1)}$, ㉡은 $${str(m2)}$, ㉢은 $${str(top)}$이다.`
      };
    }
  });

  // e307a05 : 82쪽 (1)~(4) 윗부분 - 대분수를 가분수로 나타내어 크기 비교하기
  T.push({
    id: 'e307a05',
    name: '대분수를 가분수로 나타내어 크기 비교하기',
    pages: [3],
    level: 3,
    gen(R) {
      const d = R.int(2, 6);
      const w = R.int(2, 3);
      const n = R.int(1, d - 1);
      const convN = w * d + n;

      // 가분수 분자 impN (convN 과 다르고, d로 나누어떨어지지 않게)
      const candidates = [];
      for (let k = d * 2 + 1; k <= d * 4 - 1; k++) {
        if (k !== convN && k % d !== 0) candidates.push(k);
      }
      const impN = R.pick(candidates);

      const wd = w * d;
      const sym = convN > impN ? '>' : '<';
      const wrongSym = convN > impN ? '<' : '>';

      const fmt = (a, b, c, s) => `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$, ㉣ $${s}$`;
      const correct = fmt(wd, convN, d, sym);
      const wrongs = [
        fmt(wd, convN, d, wrongSym),
        fmt(w + d, w + d + n, d, sym),
        fmt(wd, wd, d, sym),
        fmt(wd, d, convN, sym),
        fmt(w, convN, d, wrongSym)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `$${w}\\frac{${n}}{${d}}$${H.josa(d, '과와')} $\\frac{${impN}}{${d}}$의 크기를 가분수로 나타내어 비교하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수와 ㉣에 알맞은 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawConvertCompareE307a',
          input: {
            mode: 'toImproper',
            w,
            n,
            d,
            impN,
            josa1: H.josa(w, '과와'),
            josa2: H.josa(d, '과와')
          }
        },
        choices,
        answer,
        solution: `$${w}=\\frac{${wd}}{${d}}$이므로 $${w}\\frac{${n}}{${d}}=\\frac{${convN}}{${d}}$이다. $\\frac{${convN}}{${d}} ${sym} \\frac{${impN}}{${d}}$이므로 $${w}\\frac{${n}}{${d}} ${sym} \\frac{${impN}}{${d}}$이다.`
      };
    }
  });

  // e307a06 : 82쪽 (1)~(4) 아랫부분 - 가분수를 대분수로 나타내어 크기 비교하기
  T.push({
    id: 'e307a06',
    name: '가분수를 대분수로 나타내어 크기 비교하기',
    pages: [3],
    level: 3,
    gen(R) {
      const d = R.int(2, 6);
      const w = R.int(2, 3);
      const n = R.int(1, d - 1);
      const convN = w * d + n;

      // 가분수 impN = impW * d + rem
      const candidates = [];
      for (let iw = 2; iw <= 3; iw++) {
        for (let r = 1; r < d; r++) {
          const val = iw * d + r;
          if (val !== convN) candidates.push({ val, iw, r });
        }
      }
      const picked = R.pick(candidates);
      const impN = picked.val;
      const impW = picked.iw;
      const rem = picked.r;
      const mult = impW * d;

      const sym = convN > impN ? '>' : '<';
      const wrongSym = convN > impN ? '<' : '>';

      const fmt = (a, b, c, e, s) => `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$, ㉣ $${e}$, ㉤ $${s}$`;
      const correct = fmt(mult, impW, impW, rem, sym);
      const wrongs = [
        fmt(mult, impW, impW, rem, wrongSym),
        fmt(impN - 1, impW, impW, rem, sym),
        fmt(mult, impW, rem, impW, sym),
        fmt(d, impW, impW, rem, wrongSym),
        fmt(mult, mult, impW, rem, sym)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `$${w}\\frac{${n}}{${d}}$${H.josa(d, '과와')} $\\frac{${impN}}{${d}}$의 크기를 대분수로 나타내어 비교하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수와 ㉤에 알맞은 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawConvertCompareE307a',
          input: {
            mode: 'toMixed',
            w,
            n,
            d,
            impN,
            josa1: H.josa(d, '과와'),
            josa2: H.josa(impW, '과와')
          }
        },
        choices,
        answer,
        solution: `$\\frac{${impN}}{${d}}$은 $\\frac{${mult}}{${d}}$${H.josa(d, '과와')} $\\frac{${rem}}{${d}}$이므로 $${impW}\\frac{${rem}}{${d}}$이다. $${w}\\frac{${n}}{${d}} ${sym} ${impW}\\frac{${rem}}{${d}}$이므로 $${w}\\frac{${n}}{${d}} ${sym} \\frac{${impN}}{${d}}$이다.`
      };
    }
  });

  // e307a07 : 83쪽 (1)~(18) - 분모가 같은 대분수와 가분수의 크기 비교 (>, =, <)
  T.push({
    id: 'e307a07',
    name: '분모가 같은 대분수와 가분수의 크기 비교',
    pages: [4],
    level: 2,
    gen(R) {
      const d = R.int(3, 15);
      const w = R.int(1, 5);
      const n = R.int(1, d - 1);
      const mixVal = w * d + n;

      // 비교 결과: >, =, < 중 고르게
      const rel = R.pick(['>', '=', '<']);
      let impVal;
      if (rel === '=') {
        impVal = mixVal;
      } else if (rel === '>') {
        // mixVal 이 왼쪽이든 오른쪽이든 두 수가 다르게
        const diff = R.int(1, Math.min(4, mixVal - d));
        impVal = R.int(0, 1) === 0 ? mixVal - diff : mixVal + R.int(1, 4);
      } else {
        impVal = R.int(0, 1) === 0 ? mixVal + R.int(1, 4) : Math.max(d + 1, mixVal - R.int(1, 3));
        if (impVal === mixVal) impVal = mixVal + 1;
      }

      const mixLeft = R.int(0, 1) === 0;
      const leftObj = mixLeft ? { w, n, d } : { n: impVal, d };
      const rightObj = mixLeft ? { n: impVal, d } : { w, n, d };
      const leftVal = mixLeft ? mixVal : impVal;
      const rightVal = mixLeft ? impVal : mixVal;

      const ansSym = leftVal > rightVal ? '>' : leftVal < rightVal ? '<' : '=';
      const fMix = `${w}\\frac{${n}}{${d}}`;
      const fImp = `\\frac{${impVal}}{${d}}`;
      const fLeft = mixLeft ? fMix : fImp;
      const fRight = mixLeft ? fImp : fMix;

      const correct = `$${ansSym}$ ($${fMix} = \\frac{${mixVal}}{${d}}$)`;
      const otherSyms = ['>', '=', '<'].filter(s => s !== ansSym);
      const wrongVal1 = w + n + d;
      const wrongVal2 = w * n + d;

      const wrongs = [
        `$${otherSyms[0]}$ ($${fMix} = \\frac{${mixVal}}{${d}}$)`,
        `$${otherSyms[1]}$ ($${fMix} = \\frac{${mixVal}}{${d}}$)`,
        `$${otherSyms[0]}$ ($${fMix} = \\frac{${wrongVal1}}{${d}}$)`,
        `$${ansSym}$ ($${fMix} = \\frac{${wrongVal2}}{${d}}$)`,
        `$${otherSyms[1]}$ ($${fMix} = \\frac{${wrongVal2}}{${d}}$)`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `두 분수의 크기를 비교하여 ㉠에 알맞은 기호와 대분수를 가분수로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawCompareCircleE307a',
          input: { left: leftObj, right: rightObj, mark: '㉠' }
        },
        choices,
        answer,
        solution: `$${fMix}$${H.josa(d, '을를')} 가분수로 나타내면 $\\frac{${mixVal}}{${d}}$이다. 따라서 $${fLeft} ${ansSym} ${fRight}$이다.`
      };
    }
  });

  return {
    unit: 'e307a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e307a',e)}}
