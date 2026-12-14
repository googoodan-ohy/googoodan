// ---- w324
if(!CALLS['w324']){CALLS['w324']=1;try{
/**
 * drawFracRemainw324(input) : 좌측 분수 상자와 우측 동그라미 배열 그림
 * 필드: { num: number, den: number, total: number }
 * 예시: { num: 4, den: 7, total: 7 }
 */
function drawFracRemainw324(input) {
  const num = input.num || 4, den = input.den || 7, total = input.total || den;
  const topCnt = Math.floor(total / 2), botCnt = total - topCnt;
  const W = 280, H = 120;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="20" y="20" width="60" height="60" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<text x="50" y="42" font-size="18" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${num}</text>`;
  s += `<line x1="36" y1="49" x2="64" y2="49" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<text x="50" y="69" font-size="18" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${den}</text>`;
  s += `<rect x="80" y="20" width="170" height="85" fill="none" stroke="#176E5C" stroke-width="2"/>`;
  const r = 10, gap = 28;
  const startTop = 165 - ((topCnt - 1) * gap) / 2;
  for (let i = 0; i < topCnt; i++) {
    s += `<circle cx="${startTop + i * gap}" cy="46" r="${r}" fill="none" stroke="#1B3A5B" stroke-width="1.8"/>`;
  }
  const startBot = 165 - ((botCnt - 1) * gap) / 2;
  for (let i = 0; i < botCnt; i++) {
    s += `<circle cx="${startBot + i * gap}" cy="78" r="${r}" fill="none" stroke="#1B3A5B" stroke-width="1.8"/>`;
  }
  s += `</svg>`;
  return s;
}

/**
 * drawUnitGridBandw324(input) : 2행 빈 모눈 격자 띠 그림
 * 필드: { cols: number, dashed?: boolean }
 * 예시: { cols: 14, dashed: false }
 */
function drawUnitGridBandw324(input) {
  const cols = input.cols || 8, dashed = !!input.dashed;
  const W = 320, H = 80;
  const pad = 16, gw = W - pad * 2, gh = 48, cw = gw / cols, ch = gh / 2;
  const dashAttr = dashed ? ` stroke-dasharray="4,3"` : ``;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="${pad}" y="16" width="${gw}" height="${gh}" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<line x1="${pad}" y1="${16 + ch}" x2="${pad + gw}" y2="${16 + ch}" stroke="#176E5C" stroke-width="1.5"${dashAttr}/>`;
  for (let c = 1; c < cols; c++) {
    const x = (pad + c * cw).toFixed(1);
    s += `<line x1="${x}" y1="16" x2="${x}" y2="${16 + gh}" stroke="#176E5C" stroke-width="1.5"${dashAttr}/>`;
  }
  s += `</svg>`;
  return s;
}

/**
 * drawColorGroupCirclew324(input) : 색깔별 묶음 원과 3명의 설명 상자 그림
 * 필드: { perGroup: number, groups: string[], talks: { name: string, colorName: string, itemName: string, totG: number, myG: number, num: number, den: number }[] }
 * 예시: { perGroup: 4, groups: ['흰','파랑','파랑','파랑','빨강','빨강'], talks: [...] }
 */
function drawColorGroupCirclew324(input) {
  const perGroup = input.perGroup || 4;
  const groups = input.groups || ['흰', '파랑', '파랑', '빨강', '빨강'];
  const talks = input.talks || [];
  const G = groups.length;
  const W = 330, H = 265;
  const cmap = { '흰': '#FFFFFF', '파랑': '#4A90E2', '빨강': '#E2553A', '초록': '#3BB273', '노랑': '#F5C542', '검정': '#4A5568' };
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const maxR = Math.min(22, Math.floor((W - 24) / (G * 2.25)));
  const gap = maxR * 2.25;
  const startX = W / 2 - ((G - 1) * gap) / 2;
  const cy = 34;
  for (let i = 0; i < G; i++) {
    const cx = startX + i * gap;
    const fill = cmap[groups[i]] || '#AEDDCF';
    s += `<circle cx="${cx}" cy="${cy}" r="${maxR}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
    const ir = Math.max(4, Math.floor(maxR * 0.3));
    const off = maxR * 0.42;
    const pts = perGroup === 2 ? [[-off, 0], [off, 0]]
      : perGroup === 3 ? [[0, -off * 0.85], [-off * 0.85, off * 0.7], [off * 0.85, off * 0.7]]
      : [[-off * 0.8, -off * 0.8], [off * 0.8, -off * 0.8], [-off * 0.8, off * 0.8], [off * 0.8, off * 0.8]];
    for (const [dx, dy] of pts) {
      s += `<circle cx="${(cx + dx).toFixed(1)}" cy="${(cy + dy).toFixed(1)}" r="${ir}" fill="${fill}" stroke="#1B3A5B" stroke-width="1.2"/>`;
    }
  }
  s += `<rect x="12" y="68" width="${W - 24}" height="186" rx="6" fill="none" stroke="#176E5C" stroke-width="1.8"/>`;
  for (let i = 0; i < talks.length; i++) {
    const t = talks[i];
    const y0 = 95 + i * 58;
    // The particle attaches to 묶음, which always has a final consonant.
    const josa1 = '이니까';
    s += `<text x="22" y="${y0}" font-size="15" font-family="sans-serif" fill="#1B3A5B">${t.name}: ${t.colorName} ${t.itemName}은 ${t.totG}묶음 중에서 ${t.myG}묶음${josa1}</text>`;
    s += `<text x="58" y="${y0 + 25}" font-size="15" font-family="sans-serif" fill="#1B3A5B">전체의</text>`;
    const fx = 115;
    s += `<text x="${fx}" y="${y0 + 15}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${t.num}</text>`;
    s += `<line x1="${fx - 10}" y1="${y0 + 20}" x2="${fx + 10}" y2="${y0 + 20}" stroke="#1B3A5B" stroke-width="1.5"/>`;
    s += `<text x="${fx}" y="${y0 + 35}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${t.den}</text>`;
    const josa2 = /[2459]$/.test(String(t.num)) ? '야.' : '이야.';
    s += `<text x="${fx + 16}" y="${y0 + 25}" font-size="15" font-family="sans-serif" fill="#1B3A5B">${josa2}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawFracRemainw324,
  drawUnitGridBandw324,
  drawColorGroupCirclew324
};

REGISTER((function (H) {
  const T = [];

  function fracW(n, d) {
    const S = new Set();
    const out = [];
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    const reduced = (a, b) => {
      const g = gcd(a, b);
      return `${a / g}/${b / g}`;
    };
    S.add(reduced(n, d));
    const cand = [
      `\\frac{${d}}{${n}}`,
      `\\frac{${n}}{${d * 2}}`,
      `\\frac{${Math.max(1, d - n)}}{${d}}`,
      `\\frac{${n + 1}}{${d}}`,
      `\\frac{${Math.max(1, n - 1)}}{${d}}`,
      `\\frac{${n}}{${d + 1}}`,
      `\\frac{${n + 1}}{${d + 1}}`,
      `\\frac{${n + 2}}{${d + 3}}`
    ];
    for (const c of cand) {
      const s = `$${c}$`;
      const [, a, b] = c.match(/\\frac\{(\d+)\}\{(\d+)\}/) || [];
      const value = a ? reduced(Number(a), Number(b)) : c;
      if (!S.has(value)) {
        S.add(value);
        out.push(s);
      }
    }
    return out;
  }

  function pairW(a, b, extras) {
    const S = new Set([`$${a}$, $${b}$`]);
    const out = [];
    const list = [
      [b, a],
      ...(extras || []),
      [a + 1, b],
      [Math.max(1, a - 1), b],
      [a, b + 1],
      [a, Math.max(1, b - 1)],
      [a + 1, b + 1],
      [a + 2, b]
    ];
    for (const [x, y] of list) {
      if (x > 0 && y > 0) {
        const s = `$${x}$, $${y}$`;
        if (!S.has(s)) {
          S.add(s);
          out.push(s);
        }
      }
    }
    return out;
  }

  // w32401: 묶음 1 (번호 1), 묶음 3 (번호 5, 6, 7, 8) - 1단계
  T.push({
    id: 'w32401',
    name: '묶음 그림을 보고 색칠한 부분을 분수로 나타내기 (1단계)',
    pages: [1, 5, 6, 7, 8],
    level: 1,
    gen(R) {
      const rows = R.int(1, 4);
      const cols = R.int(3, 6);
      const sCols = R.int(1, cols - 1);
      const color = R.pick(['빨강', '주황', '초록', '파랑', '보라', '분홍']);
      const ans = `$\\frac{${sCols}}{${cols}}$`;
      const wrongs = fracW(sCols, cols);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `색칠한 부분을 분수로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind: '원',
            color,
            rows,
            cols,
            groupBy: 'col',
            shadedCols: sCols,
            outerBox: true
          }
        },
        choices,
        answer,
        solution: `전체를 똑같이 $${cols}$묶음으로 나눈 것 중의 $${sCols}$묶음이므로 전체의 $\\frac{${sCols}}{${cols}}$이다.`
      };
    }
  });

  // w32402: 묶음 1 (번호 2) - 1단계
  T.push({
    id: 'w32402',
    name: '묶음 그림을 보고 분수의 분자 구하기',
    pages: [2],
    level: 1,
    gen(R) {
      const kind = R.pick(['사과', '딸기', '구슬', '도토리', '원']);
      const color = R.pick(['빨강', '주황', '초록', '파랑', '보라', '분홍']);
      const totalGroups = R.int(3, 6);
      const perGroup = R.int(2, 4);
      const coloredGroups = R.int(1, totalGroups - 1);
      return {
        question: `색칠한 부분을 분수로 나타내려고 합니다. ㉠에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawObjectFracE100H',
          input: {
            mode: 'coloredGroups',
            kind,
            color,
            totalGroups,
            perGroup,
            coloredGroups,
            blankDen: totalGroups
          }
        },
        answer: coloredGroups,
        solution: `전체 $${totalGroups}$묶음 중에서 색칠한 부분은 $${coloredGroups}$묶음이므로 ㉠에 알맞은 수는 $${coloredGroups}$이다.`
      };
    }
  });

  // w32403: 묶음 2 (번호 3, 4), 묶음 11 (번호 23, 25) - 3단계
  T.push({
    id: 'w32403',
    name: '몇씩 묶어 부분은 전체의 몇 분의 몇인지 구하기',
    pages: [3, 4, 23, 25],
    level: 3,
    gen(R) {
      const kind = R.pick(['구슬', '사과', '딸기', '도토리']);
      const color = R.pick(['빨강', '주황', '초록', '파랑', '보라']);
      const groups = R.int(3, 7);
      const perGroup = R.int(2, 5);
      const total = groups * perGroup;
      const partGroups = R.int(1, groups - 1);
      const part = partGroups * perGroup;
      const ans = `$${partGroups}$, $${groups}$`;
      const wrongs = pairW(partGroups, groups, [[part, total], [perGroup, groups], [partGroups, total]]);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawObjectFracE100H',
          input: {
            mode: 'groups',
            kind,
            color,
            total,
            perGroup,
            groups,
            text: `${total}${H.josa(total, '을를')} ${perGroup}씩 묶으면 ${part}${H.josa(part, '은는')} ${total}의 [㉠/㉡]입니다.`
          }
        },
        choices,
        answer,
        solution: `$${total}$${H.josa(total, '을를')} $${perGroup}$씩 묶으면 $${groups}$묶음이고, $${part}$${H.josa(part, '은는')} $${partGroups}$묶음이므로 $${total}$의 $\\frac{${partGroups}}{${groups}}$이다.`
      };
    }
  });

  // w32404: 묶음 4 (번호 9, 10) - 3단계
  T.push({
    id: 'w32404',
    name: '주어진 분수만큼 색칠했을 때 남은 동그라미의 수 구하기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const den = R.int(4, 9);
      const num = R.int(1, den - 1);
      const mult = den <= 6 ? R.pick([1, 1, 2]) : 1;
      const total = den * mult;
      const shaded = num * mult;
      const remain = total - shaded;
      return {
        question: `주어진 분수만큼 ○를 색칠했을 때 남은 ○의 수를 구하세요.`,
        figure: {
          tool: 'drawFracRemainw324',
          input: { num, den, total }
        },
        answer: remain,
        solution: `전체 $${total}$개의 $\\frac{${num}}{${den}}$${H.josa(`\\frac{${num}}{${den}}`, '은는')} $${shaded}$개이므로 색칠하고 남은 ○는 $${total}-${shaded}=${remain}$(개)이다.`
      };
    }
  });

  // w32405: 묶음 5 (번호 11) - 2단계
  T.push({
    id: 'w32405',
    name: '묶음 그림을 보고 전체의 단위분수만큼은 얼마인지 구하기',
    pages: [11],
    level: 2,
    gen(R) {
      const kind = R.pick(['포도', '사과', '딸기', '꽃', '구슬', '오렌지']);
      const color = R.pick(['보라', '빨강', '초록', '파랑', '주황']);
      const cols = R.int(3, 6);
      const rows = R.int(2, 4);
      const total = rows * cols;
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.\n$${total}$의 $\\frac{1}{${cols}}$${H.josa(`\\frac{1}{${cols}}`, '은는')} □입니다.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols,
            groupBy: 'col',
            shadedCols: 0,
            outerBox: true
          }
        },
        answer: rows,
        solution: `$${total}$개를 똑같이 $${cols}$묶음으로 나누면 한 묶음에 $${rows}$개씩이므로 $${total}$의 $\\frac{1}{${cols}}$${H.josa(`\\frac{1}{${cols}}`, '은는')} $${rows}$이다.`
      };
    }
  });

  // w32406: 묶음 6 (번호 12) - 3단계
  T.push({
    id: 'w32406',
    name: '묶음 그림을 보고 전체의 진분수만큼은 얼마인지 구하기',
    pages: [12],
    level: 3,
    gen(R) {
      const kind = R.pick(['도토리', '사과', '딸기', '구슬']);
      const color = R.pick(['주황', '빨강', '초록', '파랑']);
      const groups = R.int(3, 6);
      const perGroup = R.int(2, 5);
      const total = groups * perGroup;
      const num = R.int(2, groups - 1);
      const ans = num * perGroup;
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawObjectFracE100H',
          input: {
            mode: 'groups',
            kind,
            color,
            total,
            perGroup,
            groups,
            text: `${total}의 [${num}/${groups}]${H.josa(`\\frac{${num}}{${groups}}`, '은는')} [□]입니다.`
          }
        },
        answer: ans,
        solution: `$${total}$개를 똑같이 $${groups}$묶음으로 나누면 $1$묶음은 $${perGroup}$개이고, $${num}$묶음은 $${ans}$개이므로 $${total}$의 $\\frac{${num}}{${groups}}$${H.josa(`\\frac{${num}}{${groups}}`, '은는')} $${ans}$이다.`
      };
    }
  });

  // w32407: 묶음 7 (번호 13, 14) - 3단계
  T.push({
    id: 'w32407',
    name: '그림을 보고 전체의 단위분수 두 값 구하기 (3단계)',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const kind = R.pick(['오렌지', '구슬', '사과', '딸기']);
      const color = R.pick(['주황', '초록', '빨강', '파랑']);
      const pairList = [
        [3, 4, 3, 4], [2, 6, 3, 4], [3, 5, 3, 5], [3, 6, 3, 6],
        [4, 5, 4, 5], [4, 6, 4, 6], [2, 8, 4, 4], [4, 8, 4, 4]
      ];
      const [d1, d2, rows, cols] = R.pick(pairList);
      const total = rows * cols;
      const a1 = total / d1;
      const a2 = total / d2;
      const ans = `$${a1}$, $${a2}$`;
      const wrongs = pairW(a1, a2, [[d1, d2], [a1 + 1, a2 - 1], [a1 * 2, a2]]);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${total}$의 $\\frac{1}{${d1}}$${H.josa(`\\frac{1}{${d1}}`, '은는')} ㉠입니다.\n(2) $${total}$의 $\\frac{1}{${d2}}$${H.josa(`\\frac{1}{${d2}}`, '은는')} ㉡입니다.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols,
            groupBy: 'none',
            outerBox: true
          }
        },
        choices,
        answer,
        solution: `$${total}$의 $\\frac{1}{${d1}}$${H.josa(`\\frac{1}{${d1}}`, '은는')} $${a1}$이고, $${total}$의 $\\frac{1}{${d2}}$${H.josa(`\\frac{1}{${d2}}`, '은는')} $${a2}$이다.`
      };
    }
  });

  // w32408: 묶음 8 (번호 15, 16, 17, 18) - 3단계
  T.push({
    id: 'w32408',
    name: '그림을 보고 전체의 분수만큼인 수 구하기',
    pages: [15, 16, 17, 18],
    level: 3,
    gen(R) {
      const kind = R.pick(['사과', '야구공', '딸기', '오렌지', '구슬', '꽃']);
      const color = R.pick(['빨강', '주황', '파랑', '초록', '분홍']);
      const configs = [
        [3, 6, 3, 6], [3, 6, 2, 9], [4, 6, 3, 8], [4, 6, 4, 6],
        [3, 7, 3, 7], [3, 5, 3, 5], [4, 5, 4, 5], [3, 4, 3, 4]
      ];
      const [rows, cols, d1, d2] = R.pick(configs);
      const total = rows * cols;
      const n2 = R.int(2, d2 - 1);
      const a1 = total / d1;
      const a2 = (total / d2) * n2;
      const ans = `$${a1}$, $${a2}$`;
      const wrongs = pairW(a1, a2, [[total / d2, a1], [d1, a2], [a1, total - a2]]);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${total}$의 $\\frac{1}{${d1}}$${H.josa(`\\frac{1}{${d1}}`, '은는')} ㉠입니다.\n(2) $${total}$의 $\\frac{${n2}}{${d2}}$${H.josa(`\\frac{${n2}}{${d2}}`, '은는')} ㉡입니다.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols,
            groupBy: 'none',
            outerBox: true
          }
        },
        choices,
        answer,
        solution: `$${total}$의 $\\frac{1}{${d1}}$${H.josa(`\\frac{1}{${d1}}`, '은는')} $${a1}$이고, $${total}$의 $\\frac{${n2}}{${d2}}$${H.josa(`\\frac{${n2}}{${d2}}`, '은는')} $${a2}$이다.`
      };
    }
  });

  // w32409: 묶음 9 (번호 19, 20) - 4단계
  T.push({
    id: 'w32409',
    name: '전체의 몇 분의 몇만큼을 구하는 문장제',
    pages: [19, 20],
    level: 4,
    gen(R) {
      const name = R.pick(['가은', '서진', '민수', '지우', '하은', '도윤']);
      const items = [
        ['딸기', '개', '먹었습니다', '먹은 딸기는 몇 개인지'],
        ['사과', '개', '이웃에게 나누어 주었습니다', '나누어 준 사과는 몇 개인지'],
        ['라면', '봉지', '먹었습니다', '먹은 라면은 몇 봉지인지'],
        ['색종이', '장', '사용했습니다', '사용한 색종이는 몇 장인지'],
        ['구슬', '개', '친구에게 주었습니다', '친구에게 준 구슬은 몇 개인지']
      ];
      const [item, unit, act, ask] = R.pick(items);
      const den = R.int(3, 8);
      const per = R.int(3, 7);
      const total = den * per;
      const num = R.int(2, den - 1);
      const ans = num * per;
      const fracStr = `\\frac{${num}}{${den}}`;
      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} ${item} $${total}$${unit} 중에서 $${fracStr}$${H.josa(fracStr, '을를')} ${act}. ${name}${H.josa(name, '은는') === '은' ? '이가' : '가'} ${ask} 구하세요.`,
        answer: ans,
        solution: `$${total}$${unit}를 똑같이 $${den}$묶음으로 나누면 $1$묶음은 $${per}$${unit}이므로 $${total}$의 $${fracStr}$${H.josa(fracStr, '은는')} $${ans}$${unit}이다.`
      };
    }
  });

  // w32410: 묶음 10 (번호 21) - 3단계
  T.push({
    id: 'w32410',
    name: '전체의 분수만큼 색칠한 두 가지 색 꽃의 수 구하기 (3단계)',
    pages: [21],
    level: 3,
    gen(R) {
      const cols = R.int(4, 8);
      const rows = R.int(2, 3);
      const total = rows * cols;
      const den = cols;
      let n1 = R.int(1, den - 1);
      while (n1 === den - n1) n1 = R.int(1, den - 1);
      const n2 = den - n1;
      const [c1, c2] = R.pick([['빨간색', '노란색'], ['분홍색', '파란색'], ['노란색', '보라색']]);
      const CM = { '빨간색': '빨강', '노란색': '노랑', '분홍색': '분홍', '파란색': '파랑', '보라색': '보라' };
      const a1 = rows * n1;
      const a2 = rows * n2;
      const ans = `$${a1}$, $${a2}$`;
      const wrongs = pairW(a1, a2, [[n1, n2], [a1 + rows, Math.max(1, a2 - rows)]]);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${total}$의 $\\frac{${n1}}{${den}}$${H.josa(`\\frac{${n1}}{${den}}`, '은는')} ${c1} 꽃입니다. $\\rightarrow$ ㉠개\n(2) $${total}$의 $\\frac{${n2}}{${den}}$${H.josa(`\\frac{${n2}}{${den}}`, '은는')} ${c2} 꽃입니다. $\\rightarrow$ ㉡개`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind: '꽃',
            color: CM[c1],
            splitColors: [CM[c1], CM[c2], n1],
            rows,
            cols,
            groupBy: 'none',
            outerBox: true
          }
        },
        choices,
        answer,
        solution: `$${total}$의 $\\frac{${n1}}{${den}}$${H.josa(`\\frac{${n1}}{${den}}`, '은는')} $${a1}$개이고, $${total}$의 $\\frac{${n2}}{${den}}$${H.josa(`\\frac{${n2}}{${den}}`, '은는')} $${a2}$개이다.`
      };
    }
  });

  // w32411: 묶음 10 (번호 22) - 3단계
  T.push({
    id: 'w32411',
    name: '띠에 두 가지 색으로 분수만큼 색칠할 때 칸 수 구하기',
    pages: [22],
    level: 3,
    gen(R) {
      const pairs = [[6, 3], [8, 4], [9, 3], [10, 5], [12, 3], [12, 4], [12, 6]];
      const [total, den] = R.pick(pairs);
      let n1 = R.int(1, den - 1);
      while (n1 === den - n1) n1 = R.int(1, den - 1);
      const n2 = den - n1;
      const [c1, c2] = R.pick([['노란색', '초록색'], ['파란색', '분홍색'], ['주황색', '보라색']]);
      const a1 = (total / den) * n1;
      const a2 = (total / den) * n2;
      const ans = `$${a1}$, $${a2}$`;
      const wrongs = pairW(a1, a2, [[n1, n2], [den, total - den]]);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `띠 모양의 전체 칸을 ${c1}과 ${c2} 두 가지 색으로 나누어 색칠합니다. 그림의 조건에 맞는 ㉠, ㉡의 수를 차례로 짝 지은 것을 고르세요.\n• ${c1}으로 색칠한 칸 수: ㉠칸\n• ${c2}로 색칠한 칸 수: ㉡칸`,
        figure: {
          tool: 'drawFracDiagramE100H',
          input: {
            mode: 'condGrid',
            conds: [`${c1} : ${total}의 [${n1}/${den}]`, `${c2} : ${total}의 [${n2}/${den}]`],
            rows: total > 10 ? 2 : 1,
            cols: total > 10 ? total / 2 : total
          }
        },
        choices,
        answer,
        solution: `$${total}$의 $\\frac{${n1}}{${den}}$${H.josa(`\\frac{${n1}}{${den}}`, '은는')} $${a1}$칸이고, $${total}$의 $\\frac{${n2}}{${den}}$${H.josa(`\\frac{${n2}}{${den}}`, '은는')} $${a2}$칸이다.`
      };
    }
  });

  // w32412: 묶음 11 (번호 24, 26) - 3단계
  T.push({
    id: 'w32412',
    name: '그림을 보고 한 묶음과 여러 묶음이 전체의 몇 분의 몇인지 구하기',
    pages: [24, 26],
    level: 3,
    gen(R) {
      const kind = R.pick(['사과', '딸기', '오렌지', '구슬', '야구공']);
      const color = R.pick(['빨강', '주황', '초록', '파랑']);
      const cols = R.int(4, 7);
      const rows = R.int(2, 4);
      const total = rows * cols;
      const m = R.int(2, cols - 1);
      const part = m * rows;
      const ans = `$\\frac{${m}}{${cols}}$`;
      const wrongs = fracW(m, cols);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `그림을 보고 $${total}$${H.josa(total, '을를')} $${rows}$씩 묶을 때, $${part}$${H.josa(part, '은는')} $${total}$의 얼마인지 고르세요.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols,
            groupBy: 'col',
            shadedCols: 0,
            outerBox: true
          }
        },
        choices,
        answer,
        solution: `$${total}$${H.josa(total, '을를')} $${rows}$씩 묶으면 전체는 $${cols}$묶음이고, $${part}$${H.josa(part, '은는')} $${m}$묶음이므로 $${total}$의 $\\frac{${m}}{${cols}}$이다.`
      };
    }
  });

  // w32413: 묶음 12 (번호 27, 29, 30, 31) - 3단계
  T.push({
    id: 'w32413',
    name: '똑같이 묶음으로 나누어 부분은 전체의 얼마인지 구하기',
    pages: [27, 29, 30, 31],
    level: 3,
    gen(R) {
      const kind = R.pick(['딸기', '사과', '포도', '오렌지', '구슬']);
      const color = R.pick(['빨강', '주황', '보라', '파랑']);
      const groups = R.int(3, 6);
      const perGroup = R.int(2, 4);
      const total = groups * perGroup;
      const m = R.int(1, groups - 1);
      const part = m * perGroup;
      const ans = `$${m}$, $${groups}$`;
      const wrongs = pairW(m, groups, [[part, total], [perGroup, groups]]);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `${kind} $${total}$개를 똑같이 $${groups}$묶음으로 나누었습니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• ${kind} $${part}$개는 $${groups}$묶음 중에서 ㉠묶음이므로 전체의 $\\frac{㉠}{㉡}$입니다.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'splitArrow',
            kind,
            color,
            total,
            cols: Math.min(6, total / 2),
            groups,
            perGroup
          }
        },
        choices,
        answer,
        solution: `${kind} $${total}$개를 똑같이 $${groups}$묶음으로 나누면 한 묶음은 $${perGroup}$개이다. $${part}$개는 $${m}$묶음이므로 전체의 $\\frac{${m}}{${groups}}$이다.`
      };
    }
  });

  // w32414: 묶음 12 (번호 28) - 3단계
  T.push({
    id: 'w32414',
    name: '가로 묶음 그림을 보고 색칠한 부분을 분수로 나타내기',
    pages: [28],
    level: 3,
    gen(R) {
      const kind = R.pick(['오렌지', '사과', '딸기', '구슬', '원']);
      const color = R.pick(['주황', '빨강', '파랑', '초록']);
      const rows = R.int(2, 4);
      const cols = R.int(3, 6);
      const sRows = R.int(1, rows - 1);
      const ans = `$\\frac{${sRows}}{${rows}}$`;
      const wrongs = fracW(sRows, rows);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `그림을 보고 색칠한 부분은 $${rows}$묶음 중에서 $${sRows}$묶음이므로 전체의 얼마인지 고르세요.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols,
            groupBy: 'row',
            shadedRows: sRows,
            outerBox: true
          }
        },
        choices,
        answer,
        solution: `색칠한 부분은 전체 $${rows}$묶음 중에서 $${sRows}$묶음이므로 전체의 $\\frac{${sRows}}{${rows}}$이다.`
      };
    }
  });

  // w32415: 묶음 13 (번호 32) - 3단계
  T.push({
    id: 'w32415',
    name: '물건을 몇 개씩 묶어 부분은 전체의 몇 분의 몇인지 구하기 (3단계)',
    pages: [32],
    level: 3,
    gen(R) {
      const kind = R.pick(['사과', '딸기', '오렌지', '토마토', '구슬'].filter(x => ['사과', '딸기', '오렌지', '구슬'].includes(x)));
      const color = R.pick(['빨강', '주황', '초록', '파랑']);
      const rows = R.int(3, 6);
      const cols = R.int(3, 6);
      const total = rows * cols;
      const m = R.int(2, rows - 1);
      const part = m * cols;
      const ans = `$\\frac{${m}}{${rows}}$`;
      const wrongs = fracW(m, rows);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `${kind} $${total}$개를 $${cols}$개씩 묶을 때, $${part}$${H.josa(part, '은는')} $${total}$의 얼마인지 고르세요.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols,
            groupBy: 'none',
            outerBox: false
          }
        },
        choices,
        answer,
        solution: `$${total}$개를 $${cols}$개씩 묶으면 $${rows}$묶음이고, $${part}$${H.josa(part, '은는')} $${m}$묶음이므로 $${total}$의 $\\frac{${m}}{${rows}}$이다.`
      };
    }
  });

  // w32416: 묶음 13 (번호 33), 묶음 17 (번호 38) - 3단계
  T.push({
    id: 'w32416',
    name: '모눈 격자를 몇씩 묶어 부분은 전체의 몇 분의 몇인지 구하기',
    pages: [33, 38],
    level: 3,
    gen(R) {
      const groups = R.int(4, 8);
      const perGroup = R.pick([2, 4]);
      const cols = (groups * perGroup) / 2;
      const total = groups * perGroup;
      const m = R.int(2, groups - 1);
      const part = m * perGroup;
      const dashed = R.pick([true, false]);
      const ans = `$${m}$, $${groups}$`;
      const wrongs = pairW(m, groups, [[1, groups], [part, total], [perGroup, groups]]);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• $${total}$${H.josa(total, '을를')} $${perGroup}$씩 묶으면 $${part}$${H.josa(part, '은는')} $${total}$의 $\\frac{㉠}{㉡}$입니다.`,
        figure: {
          tool: 'drawUnitGridBandw324',
          input: { cols, dashed }
        },
        choices,
        answer,
        solution: `$${total}$칸을 $${perGroup}$칸씩 묶으면 $${groups}$묶음이고, $${part}$칸은 $${m}$묶음이므로 $${total}$의 $\\frac{${m}}{${groups}}$이다.`
      };
    }
  });

  // w32417: 묶음 14 (번호 34) - 2단계
  T.push({
    id: 'w32417',
    name: '색칠한 묶음 수를 세어 분수로 나타내기',
    pages: [34],
    level: 2,
    gen(R) {
      const kind = R.pick(['오렌지', '사과', '딸기', '구슬', '원']);
      const color = R.pick(['주황', '빨강', '파랑', '초록']);
      const cols = R.int(3, 6);
      const rows = R.int(2, 3);
      const sCols = R.int(1, cols - 1);
      const ans = `$${sCols}$, $\\frac{${sCols}}{${cols}}$`;
      const wrongs = [
        `$${sCols}$, $\\frac{${cols}}{${sCols}}$`,
        `$${cols - sCols}$, $\\frac{${cols - sCols}}{${cols}}$`,
        `$${sCols * rows}$, $\\frac{${sCols}}{${cols * rows}}$`,
        `$${cols}$, $\\frac{${sCols}}{${cols}}$`,
        `$${sCols + 1}$, $\\frac{${sCols + 1}}{${cols}}$`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `색칠한 ${kind}${H.josa(kind, '을를')} 분수로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• 색칠한 부분은 $${cols}$묶음 중에서 ㉠묶음이므로 전체의 ㉡입니다.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols,
            groupBy: 'col',
            shadedCols: sCols,
            outerBox: true
          }
        },
        choices,
        answer,
        solution: `색칠한 부분은 전체 $${cols}$묶음 중에서 $${sCols}$묶음이므로 전체의 $\\frac{${sCols}}{${cols}}$이다.`
      };
    }
  });

  // w32418: 묶음 15 (번호 35, 36) - 2단계
  T.push({
    id: 'w32418',
    name: '묶음 그림을 보고 색칠한 부분을 분수로 나타내기 (2단계)',
    pages: [35, 36],
    level: 2,
    gen(R) {
      const dir = R.pick(['col', 'row']);
      const rows = dir === 'col' ? R.int(2, 4) : R.int(3, 5);
      const cols = dir === 'col' ? R.int(3, 5) : R.int(2, 4);
      const den = dir === 'col' ? cols : rows;
      const num = R.int(1, den - 1);
      const color = R.pick(['빨강', '주황', '초록', '파랑', '보라']);
      const ans = `$\\frac{${num}}{${den}}$`;
      const wrongs = fracW(num, den);
      const { choices, answer } = H.choices(R, ans, wrongs);
      const figInput = {
        mode: 'grid',
        kind: '원',
        color,
        rows,
        cols,
        groupBy: dir,
        outerBox: true
      };
      if (dir === 'col') figInput.shadedCols = num;
      else figInput.shadedRows = num;
      return {
        question: `색칠한 부분은 전체의 얼마인지 분수로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: figInput
        },
        choices,
        answer,
        solution: `전체를 똑같이 $${den}$묶음으로 나눈 것 중의 $${num}$묶음이므로 전체의 $\\frac{${num}}{${den}}$이다.`
      };
    }
  });

  // w32419: 묶음 16 (번호 37) - 2단계
  T.push({
    id: 'w32419',
    name: '물건을 몇 개씩 묶어 부분은 전체의 몇 분의 몇인지 구하기 (2단계)',
    pages: [37],
    level: 2,
    gen(R) {
      const kind = R.pick(['사과', '딸기', '오렌지', '구슬']);
      const color = R.pick(['빨강', '주황', '초록', '파랑']);
      const rows = R.int(3, 6);
      const cols = R.int(3, 6);
      const total = rows * cols;
      const m = R.int(2, rows - 1);
      const part = m * cols;
      const ans = `$\\frac{1}{${rows}}$, $\\frac{${m}}{${rows}}$`;
      const wrongs = [
        `$\\frac{1}{${cols}}$, $\\frac{${m}}{${cols}}$`,
        `$\\frac{${cols}}{${total}}$, $\\frac{${m}}{${total}}$`,
        `$\\frac{1}{${rows}}$, $\\frac{${rows - m}}{${rows}}$`,
        `$\\frac{2}{${rows}}$, $\\frac{${m}}{${rows}}$`,
        `$\\frac{1}{${rows + 1}}$, $\\frac{${m}}{${rows + 1}}$`,
        `$\\frac{1}{${rows}}$, $\\frac{${m + 1}}{${rows}}$`,
        `$\\frac{1}{${rows + 2}}$, $\\frac{${m}}{${rows + 2}}$`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `${kind} $${total}$개를 $${cols}$개씩 묶을 때, ㉠, ㉡에 알맞은 분수를 차례로 짝 지은 것을 고르세요.\n(1) $${cols}$${H.josa(cols, '은는')} $${total}$의 ㉠입니다.\n(2) $${part}$${H.josa(part, '은는')} $${total}$의 ㉡입니다.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols,
            groupBy: 'none',
            outerBox: false
          }
        },
        choices,
        answer,
        solution: `$${total}$개를 $${cols}$개씩 묶으면 전체는 $${rows}$묶음이다. 따라서 $${cols}$${H.josa(cols, '은는')} $${total}$의 $\\frac{1}{${rows}}$이고, $${part}$${H.josa(part, '은는')} $${total}$의 $\\frac{${m}}{${rows}}$이다.`
      };
    }
  });

  // w32420: 묶음 18 (번호 39, 40) - 4단계
  T.push({
    id: 'w32420',
    name: '색칠한 부분이 주어진 분수와 같은 그림 두 개 고르기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const den = R.int(3, 4);
      const num = R.int(1, den - 1);
      const wNum = num === 1 ? 2 : num - 1;
      const pairIdx = R.int(0, 4);
      const pairNames = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라'];
      const correctSet = [
        [true, true, false, false],
        [true, false, true, false],
        [true, false, false, true],
        [false, true, true, false],
        [false, true, false, true]
      ][pairIdx];
      const color = R.pick(['주황', '분홍', '초록', '파랑', '보라']);
      const items = [
        { label: '가', rows: den, cols: 3, dir: 'h', colored: (correctSet[0] ? num : wNum) * 3, color },
        { label: '나', rows: 4, cols: den, dir: 'v', colored: correctSet[1] ? num : wNum, color },
        { label: '다', rows: 1, cols: den * 2, dir: 'g', gSize: 2, colored: (correctSet[2] ? num : wNum) * 2, color },
        { label: '라', rows: 1, cols: den * 2, dir: 'g', gSize: 2, colored: (correctSet[3] ? num : wNum) * 2, color }
      ];
      const choices = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라'];
      const answer = pairIdx + 1;
      return {
        question: `색칠한 부분이 전체의 $\\frac{${num}}{${den}}$인 것을 모두 고른 것을 고르세요.`,
        figure: {
          tool: 'drawObjectFracE100H',
          input: {
            mode: 'groupChoicesBox',
            items
          }
        },
        choices,
        answer,
        solution: `전체를 똑같이 $${den}$묶음으로 나눈 것 중의 $${num}$묶음에 색칠한 것은 ${pairNames[pairIdx]}이다.`
      };
    }
  });

  // w32421: 묶음 19 (번호 41, 42) - 4단계
  T.push({
    id: 'w32421',
    name: '부분은 전체의 몇 분의 몇인지 바르게 설명한 사람 고르기',
    pages: [41, 42],
    level: 4,
    gen(R) {
      const itemName = '공';
      const perGroup = R.pick([2, 3, 4]);
      const c1 = { code: '흰', name: '흰' };
      const c2 = R.pick([{ code: '파랑', name: '파란' }, { code: '초록', name: '초록' }, { code: '검정', name: '검정' }]);
      const c3 = R.pick([{ code: '빨강', name: '빨간' }, { code: '노랑', name: '노란' }]);
      const g1 = R.int(1, 2);
      const g2 = R.int(2, 3);
      const g3 = R.int(2, 3);
      const totG = g1 + g2 + g3;
      const groups = [];
      for (let i = 0; i < g1; i++) groups.push(c1.code);
      for (let i = 0; i < g2; i++) groups.push(c2.code);
      for (let i = 0; i < g3; i++) groups.push(c3.code);

      const allNames = R.sample(['준', '솔', '빈', '결', '별', '윤', '훈', '찬'], 5);
      const [n1, n2, n3] = allNames;
      const whoRight = R.int(0, 2);

      const t1 = whoRight === 0
        ? { name: n1, colorName: c1.name, itemName, totG, myG: g1, num: g1, den: totG }
        : { name: n1, colorName: c1.name, itemName, totG: totG - 1, myG: g1, num: g1, den: totG - 1 };
      const t2 = whoRight === 1
        ? { name: n2, colorName: c2.name, itemName, totG, myG: g2, num: g2, den: totG }
        : { name: n2, colorName: c2.name, itemName, totG, myG: g2, num: totG, den: g2 };
      const t3 = whoRight === 2
        ? { name: n3, colorName: c3.name, itemName, totG, myG: g3, num: g3, den: totG }
        : { name: n3, colorName: c3.name, itemName, totG: totG - 1, myG: g3, num: g3, den: totG - 1 };

      const correctName = [n1, n2, n3][whoRight];
      const wrongNames = allNames.filter(x => x !== correctName);
      const { choices, answer } = H.choices(R, correctName, wrongNames);
      const rightTalk = [t1, t2, t3][whoRight];
      return {
        question: `그림을 보고 부분은 전체의 몇 분의 몇인지 바르게 설명한 사람을 고르세요.`,
        figure: {
          tool: 'drawColorGroupCirclew324',
          input: {
            perGroup,
            groups,
            talks: [t1, t2, t3]
          }
        },
        choices,
        answer,
        solution: `전체 $${totG}$묶음 중에서 ${rightTalk.colorName} ${itemName}은 $${rightTalk.myG}$묶음이므로 전체의 $\\frac{${rightTalk.myG}}{${totG}}$이다. 따라서 바르게 설명한 사람은 ${correctName}이다.`
      };
    }
  });

  // w32422: 묶음 20 (번호 43, 44) - 3단계
  T.push({
    id: 'w32422',
    name: '묶음으로 나타낸 분수와 전체의 분수만큼인 값 구하기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const kind = R.pick(['구슬', '사과', '딸기', '오렌지']);
      const color = R.pick(['초록', '노랑', '파랑', '분홍', '주황']);
      const rows = R.int(3, 5);
      const cols = R.int(4, 7);
      const total = rows * cols;
      const m1 = R.int(2, cols - 1);
      const part1 = m1 * rows;
      const m2 = R.int(1, cols - 1);
      const part2 = m2 * rows;
      const ans = `$\\frac{${m1}}{${cols}}$, $${part2}$`;
      const wrongs = [
        `$\\frac{${m1}}{${rows}}$, $${part2}$`,
        `$\\frac{${cols}}{${m1}}$, $${part2}$`,
        `$\\frac{${m1}}{${cols}}$, $${m2}$`,
        `$\\frac{${m1}}{${cols}}$, $${part1}$`,
        `$\\frac{${m2}}{${cols}}$, $${part2 + rows}$`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${total}$${H.josa(total, '을를')} $${rows}$씩 묶으면 $${part1}$${H.josa(part1, '은는')} $${total}$의 ㉠입니다.\n(2) $${total}$의 $\\frac{${m2}}{${cols}}$${H.josa(`\\frac{${m2}}{${cols}}`, '은는')} ㉡입니다.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols,
            groupBy: 'none',
            outerBox: true
          }
        },
        choices,
        answer,
        solution: `$${total}$${H.josa(total, '을를')} $${rows}$씩 묶으면 $${cols}$묶음이므로 $${part1}$${H.josa(part1, '은는')} $${total}$의 $\\frac{${m1}}{${cols}}$이고, $${total}$의 $\\frac{${m2}}{${cols}}$${H.josa(`\\frac{${m2}}{${cols}}`, '은는')} $${part2}$이다.`
      };
    }
  });

  // w32423: 묶음 21 (번호 45) - 2단계
  T.push({
    id: 'w32423',
    name: '전체의 분수만큼 색칠한 두 가지 색 꽃의 수 구하기 (2단계)',
    pages: [45],
    level: 2,
    gen(R) {
      const cols = R.int(4, 8);
      const rows = R.int(2, 3);
      const total = rows * cols;
      const den = cols;
      let n1 = R.int(1, den - 1);
      while (n1 === den - n1) n1 = R.int(1, den - 1);
      const n2 = den - n1;
      const [c1, c2] = R.pick([['빨간색', '노란색'], ['분홍색', '노란색'], ['보라색', '빨간색']]);
      const CM = { '빨간색': '빨강', '노란색': '노랑', '분홍색': '분홍', '파란색': '파랑', '보라색': '보라' };
      const a1 = rows * n1;
      const a2 = rows * n2;
      const ans = `$${a1}$, $${a2}$`;
      const wrongs = pairW(a1, a2, [[n1, n2], [a1 + rows, Math.max(1, a2 - rows)]]);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${total}$의 $\\frac{${n1}}{${den}}$${H.josa(`\\frac{${n1}}{${den}}`, '은는')} ${c1} 꽃입니다. $\\rightarrow$ ㉠개\n(2) $${total}$의 $\\frac{${n2}}{${den}}$${H.josa(`\\frac{${n2}}{${den}}`, '은는')} ${c2} 꽃입니다. $\\rightarrow$ ㉡개`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind: '꽃',
            color: CM[c1],
            splitColors: [CM[c1], CM[c2], n1],
            rows,
            cols,
            groupBy: 'none',
            outerBox: true
          }
        },
        choices,
        answer,
        solution: `$${total}$의 $\\frac{${n1}}{${den}}$${H.josa(`\\frac{${n1}}{${den}}`, '은는')} $${a1}$개이고, $${total}$의 $\\frac{${n2}}{${den}}$${H.josa(`\\frac{${n2}}{${den}}`, '은는')} $${a2}$개이다.`
      };
    }
  });

  // w32424: 묶음 22 (번호 46) - 3단계
  T.push({
    id: 'w32424',
    name: '조건에 맞게 색칠하여 무늬를 꾸밀 때 각 색깔의 개수 구하기',
    pages: [46],
    level: 3,
    gen(R) {
      const cols = R.int(4, 8);
      const rows = 2;
      const total = rows * cols;
      const den = cols;
      const n1 = R.int(1, den - 1);
      const n2 = den - n1;
      const [c1, c2] = R.pick([['분홍색', '노란색'], ['파란색', '초록색'], ['주황색', '보라색']]);
      const a1 = rows * n1;
      const a2 = rows * n2;
      const ans = `$${a1}$, $${a2}$`;
      const wrongs = pairW(a1, a2, [[n1, n2], [den, total - den]]);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `<조건>에 맞게 색칠하여 무늬를 꾸미려고 합니다. ${c1}과 ${c2}으로 색칠할 모양은 각각 몇 개인지 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE100H',
          input: {
            mode: 'condGrid',
            conds: [`${c1} : ${total}의 [${n1}/${den}]`, `${c2} : ${total}의 [${n2}/${den}]`],
            rows,
            cols
          }
        },
        choices,
        answer,
        solution: `$${total}$의 $\\frac{${n1}}{${den}}$${H.josa(`\\frac{${n1}}{${den}}`, '은는')} $${a1}$개이고, $${total}$의 $\\frac{${n2}}{${den}}$${H.josa(`\\frac{${n2}}{${den}}`, '은는')} $${a2}$개이다.`
      };
    }
  });

  // w32425: 묶음 23 (번호 47, 48) - 2단계
  T.push({
    id: 'w32425',
    name: '그림을 보고 전체의 단위분수 두 값 구하기 (2단계)',
    pages: [47, 48],
    level: 2,
    gen(R) {
      const kind = R.pick(['오렌지', '딸기', '사과', '구슬']);
      const color = R.pick(['주황', '빨강', '초록', '파랑']);
      const pairList = [
        [2, 6, 3, 4], [3, 6, 3, 6], [3, 8, 3, 8], [4, 8, 4, 6],
        [3, 4, 3, 4], [2, 5, 2, 5], [3, 5, 3, 5], [4, 6, 4, 6]
      ];
      const [d1, d2, rows, cols] = R.pick(pairList);
      const total = rows * cols;
      const a1 = total / d1;
      const a2 = total / d2;
      const ans = `$${a1}$, $${a2}$`;
      const wrongs = pairW(a1, a2, [[d1, d2], [a1 + 2, a2 + 1]]);
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${total}$의 $\\frac{1}{${d1}}$${H.josa(`\\frac{1}{${d1}}`, '은는')} ㉠입니다.\n(2) $${total}$의 $\\frac{1}{${d2}}$${H.josa(`\\frac{1}{${d2}}`, '은는')} ㉡입니다.`,
        figure: {
          tool: 'drawFracItemsE99H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols,
            groupBy: 'none',
            outerBox: true
          }
        },
        choices,
        answer,
        solution: `$${total}$의 $\\frac{1}{${d1}}$${H.josa(`\\frac{1}{${d1}}`, '은는')} $${a1}$이고, $${total}$의 $\\frac{1}{${d2}}$${H.josa(`\\frac{1}{${d2}}`, '은는')} $${a2}$이다.`
      };
    }
  });

  // w32426: 묶음 24 (번호 49, 50) - 2단계
  T.push({
    id: 'w32426',
    name: '눈금 띠를 보고 길이의 단위분수만큼은 몇 cm인지 구하기',
    pages: [49, 50],
    level: 2,
    gen(R) {
      const parts = R.int(3, 6);
      const unitLen = R.int(2, 4);
      const maxCm = parts * unitLen;
      const color = R.pick(['분홍', '초록', '파랑', '노랑', '보라']);
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawFracDiagramE100H',
          input: {
            mode: 'cmStrip',
            maxCm,
            parts,
            color,
            text: `${maxCm} cm의 [1/${parts}]${H.josa(`\\frac{1}{${parts}}`, '은는')} [□] cm입니다.`
          }
        },
        answer: unitLen,
        solution: `$${maxCm}\\text{ cm}$를 똑같이 $${parts}$등분 한 것 중의 $1$칸은 $${unitLen}\\text{ cm}$이다.`
      };
    }
  });

  // w32427: 묶음 25 (번호 51), 묶음 26 (번호 52) - 3단계
  T.push({
    id: 'w32427',
    name: '눈금 띠를 보고 길이의 진분수만큼은 몇 cm인지 구하기',
    pages: [51, 52],
    level: 3,
    gen(R) {
      const parts = R.int(3, 6);
      const unitLen = R.int(2, 5);
      const maxCm = parts * unitLen;
      const num = R.int(2, parts - 1);
      const ans = num * unitLen;
      const stepByUnit = R.pick([true, false]);
      const ticks = [];
      const step = stepByUnit ? unitLen : 1;
      for (let v = 0; v <= maxCm; v += step) ticks.push(v);
      const color = R.pick(['노랑', '초록', '파랑', '분홍', '주황']);
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.\n$${maxCm}\\text{ cm}$의 $\\frac{${num}}{${parts}}$${H.josa(`\\frac{${num}}{${parts}}`, '은는')} □ $\\text{cm}$입니다.`,
        figure: {
          tool: 'drawFracGridTapeE99H',
          input: {
            mode: 'rulerStrip',
            maxVal: maxCm,
            unit: 'cm',
            ticks: maxCm,
            stripParts: parts,
            color
          }
        },
        answer: ans,
        solution: `$${maxCm}\\text{ cm}$를 똑같이 $${parts}$등분 하면 $1$칸은 $${unitLen}\\text{ cm}$이므로 $${maxCm}\\text{ cm}$의 $\\frac{${num}}{${parts}}$${H.josa(`\\frac{${num}}{${parts}}`, '은는')} $${ans}\\text{ cm}$이다.`
      };
    }
  });

  // w32428: 묶음 27 (번호 53, 54) - 3단계
  T.push({
    id: 'w32428',
    name: '눈금 띠에 조건에 맞게 색칠할 때 각 색깔의 칸 수 구하기',
    pages: [53, 54],
    level: 3,
    gen(R) {
      const den = R.int(3, 6);
      const unit = R.int(2, 4);
      const total = den * unit;
      const n1 = R.int(1, den - 1);
      const n2 = den - n1;
      const [c1, c2] = R.pick([['초록색', '보라색'], ['파란색', '분홍색'], ['노란색', '주황색']]);
      const a1 = n1 * unit;
      const a2 = n2 * unit;
      const ans = `$${a1}$칸, $${a2}$칸`;
      const wrongs = [
        `$${a2}$칸, $${a1}$칸`,
        `$${n1}$칸, $${n2}$칸`,
        `$${a1 + unit}$칸, $${Math.max(1, a2 - unit)}$칸`,
        `$${unit}$칸, $${total - unit}$칸`,
        `$${a1 + 1}$칸, $${a2 + 1}$칸`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `조건에 맞게 규칙을 만들어 색칠하려고 합니다. ${c1}과 ${c2}은 각각 몇 칸인지 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE100H',
          input: {
            mode: 'condGrid',
            conds: [`${c1}: ${total}의 [${n1}/${den}]`, `${c2}: ${total}의 [${n2}/${den}]`],
            rows: unit,
            cols: den
          }
        },
        choices,
        answer,
        solution: `$${total}$의 $\\frac{${n1}}{${den}}$${H.josa(`\\frac{${n1}}{${den}}`, '은는')} $${a1}$칸이고, $${total}$의 $\\frac{${n2}}{${den}}$${H.josa(`\\frac{${n2}}{${den}}`, '은는')} $${a2}$칸이다.`
      };
    }
  });

  // w32429: 묶음 28 (번호 55, 56) - 3단계
  T.push({
    id: 'w32429',
    name: '시계를 보고 1시간의 분수만큼은 몇 분인지 구하기',
    pages: [55, 56],
    level: 3,
    gen(R) {
      const den = R.pick([2, 3, 4, 5, 6, 10, 12]);
      const num = R.int(1, den - 1);
      const ans = (60 / den) * num;
      const color = R.pick(['초록', '파랑', '주황', '분홍', '보라']);
      const fracStr = `\\frac{${num}}{${den}}`;
      return {
        question: `시계를 보고 $1$시간의 $${fracStr}$${H.josa(fracStr, '은는')} 몇 분인지 구하세요.`,
        figure: {
          tool: 'drawClockE24H',
          input: {
            mode: 'single',
            hour: 12,
            min: 0,
            color
          }
        },
        answer: ans,
        solution: `$1$시간은 $60$분이고, $60$분을 똑같이 $${den}$으로 나눈 것 중의 $${num}$만큼은 $${ans}$분이다.`
      };
    }
  });

  return {
    unit: 'w324',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w324',e)}}
