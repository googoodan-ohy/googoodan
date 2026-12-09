// ---- w208
if(!CALLS['w208']){CALLS['w208']=1;try{
function escXmlw208(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function drawMiniItemw208(kind, cx, cy, r) {
  if (kind === '사과') {
    return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="' + r + '" fill="#E53935" stroke="#B71C1C" stroke-width="1.2"/>' +
      '<line x1="' + cx + '" y1="' + (cy - r + 1) + '" x2="' + cx + '" y2="' + (cy - r - 3) + '" stroke="#5D4037" stroke-width="1.5"/>' +
      '<ellipse cx="' + (cx + 3) + '" cy="' + (cy - r - 1) + '" rx="3.2" ry="1.8" fill="#43A047"/>';
  }
  if (kind === '복숭아') {
    return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="' + r + '" fill="#F8BBD0" stroke="#EC407A" stroke-width="1.2"/>' +
      '<path d="M ' + cx + ' ' + (cy - r + 1) + ' Q ' + (cx + 2) + ' ' + cy + ' ' + cx + ' ' + (cy + r) + '" fill="none" stroke="#EC407A" stroke-width="1"/>' +
      '<ellipse cx="' + (cx - 3) + '" cy="' + (cy - r) + '" rx="3" ry="1.7" fill="#43A047"/>';
  }
  if (kind === '귤') {
    return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="' + r + '" fill="#FB8C00" stroke="#EF6C00" stroke-width="1.2"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - r + 3) + '" r="2" fill="#43A047"/>';
  }
  if (kind === '밤') {
    return '<path d="M ' + (cx - r) + ' ' + (cy + 3) + ' Q ' + cx + ' ' + (cy - r - 4) + ' ' + (cx + r) + ' ' + (cy + 3) + ' Q ' + cx + ' ' + (cy + r + 2) + ' ' + (cx - r) + ' ' + (cy + 3) + ' Z" fill="#8D5524" stroke="#5D4037" stroke-width="1.2"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + r - 2) + '" rx="' + (r - 2.5) + '" ry="2.5" fill="#D7B38C"/>';
  }
  if (kind === '테니스공') {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#C0CA33" stroke="#827717" stroke-width="1.2"/>' +
      '<path d="M ' + (cx - r + 2) + ' ' + (cy - 4) + ' Q ' + cx + ' ' + cy + ' ' + (cx - r + 2) + ' ' + (cy + 4) + '" fill="none" stroke="#FFFFFF" stroke-width="1.3"/>' +
      '<path d="M ' + (cx + r - 2) + ' ' + (cy - 4) + ' Q ' + cx + ' ' + cy + ' ' + (cx + r - 2) + ' ' + (cy + 4) + '" fill="none" stroke="#FFFFFF" stroke-width="1.3"/>';
  }
  if (kind === '별') {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r + 1 : r * 0.45;
      pts.push((cx + Math.cos(ang) * rad).toFixed(1) + ',' + (cy + Math.sin(ang) * rad).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="#FDD835" stroke="#F9A825" stroke-width="1.2"/>';
  }
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>' +
    '<circle cx="' + (cx - 2.5) + '" cy="' + (cy - 2.5) + '" r="2" fill="#FFFFFF"/>';
}

/**
 * drawMultiWayCountw208(input) : 물건 그림과 (1) 하나씩 세기 사슬, (2) 뛰어 세기 수직선, (3) 묶어 세기 빈칸을 함께 그린다.
 * 필드: { kind: string, count: number, step: number, lineBlankVal: number, bundleSize: number }
 * 예시: { kind: '사과', count: 9, step: 3, lineBlankVal: 6, bundleSize: 3 }
 */
function drawMultiWayCountw208(input) {
  const kind = input.kind || '구슬';
  const count = input.count || 9;
  const step = input.step || 3;
  const lineBlankVal = input.lineBlankVal || step * 2;
  const bundleSize = input.bundleSize || step;
  const W = 336;
  const chainRows = Math.ceil(count / 6);
  const yChainStart = 80;
  const ySec2 = yChainStart + chainRows * 34 + 18;
  const yLine = ySec2 + 28;
  const ySec3 = yLine + 52;
  const H = ySec3 + 20;

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="12" y="10" width="312" height="44" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  const itemSpan = 284;
  for (let i = 0; i < count; i++) {
    const cx = 26 + (count === 1 ? itemSpan / 2 : (i * itemSpan) / (count - 1));
    out += drawMiniItemw208(kind, cx, 32, 8.5);
  }

  out += '<text x="12" y="72" font-size="15" font-weight="bold" fill="#1B3A5B">(1) 하나씩 세기</text>';
  const bw = 36, bh = 26, gap = 12;
  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / 6), c = i % 6;
    const bx = 20 + c * (bw + gap);
    const by = yChainStart + r * 34;
    if (c > 0) {
      out += '<line x1="' + (bx - gap) + '" y1="' + (by + bh / 2) + '" x2="' + bx + '" y2="' + (by + bh / 2) + '" stroke="#ED764B" stroke-width="2"/>';
    } else if (r > 0) {
      out += '<line x1="10" y1="' + (by + bh / 2) + '" x2="' + bx + '" y2="' + (by + bh / 2) + '" stroke="#ED764B" stroke-width="2" stroke-dasharray="3,2"/>';
    }
    const isLast = i === count - 1;
    const label = isLast ? '㉠' : (i < 4 ? String(i + 1) : '');
    out += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="5" fill="' + (isLast ? '#AEDDCF' : '#D9F0E9') + '" stroke="' + (isLast ? '#E2553A' : '#176E5C') + '" stroke-width="1.5"/>';
    if (label) {
      out += '<text x="' + (bx + bw / 2) + '" y="' + (by + 18) + '" font-size="15" font-weight="' + (isLast ? 'bold' : 'normal') + '" text-anchor="middle" fill="#1B3A5B">' + label + '</text>';
    }
  }

  out += '<text x="12" y="' + ySec2 + '" font-size="15" font-weight="bold" fill="#1B3A5B">(2) ' + step + '씩 뛰어 세기</text>';
  const lx0 = 20, lx1 = 316, lSpan = lx1 - lx0;
  for (let v = 0; v + step <= count; v += step) {
    const ax0 = lx0 + (v * lSpan) / count;
    const ax1 = lx0 + ((v + step) * lSpan) / count;
    const am = (ax0 + ax1) / 2;
    out += '<path d="M ' + ax0.toFixed(1) + ' ' + yLine + ' Q ' + am.toFixed(1) + ' ' + (yLine - 18) + ' ' + ax1.toFixed(1) + ' ' + yLine + '" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
  }
  out += '<line x1="' + (lx0 - 6) + '" y1="' + yLine + '" x2="' + (lx1 + 6) + '" y2="' + yLine + '" stroke="#1B3A5B" stroke-width="1.8"/>';
  for (let v = 0; v <= count; v++) {
    const tx = lx0 + (v * lSpan) / count;
    out += '<line x1="' + tx.toFixed(1) + '" y1="' + (yLine - 4) + '" x2="' + tx.toFixed(1) + '" y2="' + (yLine + 4) + '" stroke="#1B3A5B" stroke-width="1.5"/>';
    if (v === lineBlankVal) {
      out += '<rect x="' + (tx - 11).toFixed(1) + '" y="' + (yLine + 7) + '" width="22" height="22" rx="4" fill="#AEDDCF" stroke="#E2553A" stroke-width="1.5"/>';
      out += '<text x="' + tx.toFixed(1) + '" y="' + (yLine + 23) + '" font-size="15" font-weight="bold" text-anchor="middle" fill="#1B3A5B">㉡</text>';
    } else {
      out += '<text x="' + tx.toFixed(1) + '" y="' + (yLine + 23) + '" font-size="15" text-anchor="middle" fill="#1B3A5B">' + v + '</text>';
    }
  }

  out += '<text x="12" y="' + ySec3 + '" font-size="15" font-weight="bold" fill="#1B3A5B">(3) ' + bundleSize + '씩</text>';
  const c3x = bundleSize >= 10 ? 74 : 66;
  out += '<rect x="' + c3x + '" y="' + (ySec3 - 18) + '" width="26" height="24" rx="4" fill="#AEDDCF" stroke="#E2553A" stroke-width="1.5"/>';
  out += '<text x="' + (c3x + 13) + '" y="' + (ySec3 - 1) + '" font-size="15" font-weight="bold" text-anchor="middle" fill="#1B3A5B">㉢</text>';
  out += '<text x="' + (c3x + 32) + '" y="' + ySec3 + '" font-size="15" font-weight="bold" fill="#1B3A5B">묶음</text>';
  out += '</svg>';
  return out;
}

/**
 * drawDiaryw208(input) : 그림일기 표(날짜·날씨 머리글, 물건 그림 칸, 일기 글 칸)를 그린다.
 * 필드: { weather: string, kind: string, count: number, cols: number, lines: string[] }
 * 예시: { weather: '맑음', kind: '복숭아', count: 16, cols: 8, lines: ['복숭아를 2개씩 묶으면 ㉠묶음,', '4개씩 묶으면 ㉡묶음이었다.', '모두 ㉢개였다.'] }
 */
function drawDiaryw208(input) {
  const weather = input.weather || '맑음';
  const kind = input.kind || '복숭아';
  const count = input.count || 16;
  const cols = input.cols || 8;
  const lines = input.lines || [];
  const rows = Math.ceil(count / cols);
  const W = 336;
  const headH = 34;
  const itemH = rows * 28 + 16;
  const textH = lines.length * 24 + 16;
  const H = 20 + headH + itemH + textH;

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="10" y="10" width="316" height="' + (H - 20) + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  out += '<rect x="10" y="10" width="316" height="' + headH + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  out += '<line x1="150" y1="10" x2="150" y2="' + (10 + headH) + '" stroke="#176E5C" stroke-width="1.4"/>';
  out += '<line x1="230" y1="10" x2="230" y2="' + (10 + headH) + '" stroke="#176E5C" stroke-width="1.4"/>';
  out += '<text x="80" y="32" font-size="15" text-anchor="middle" fill="#1B3A5B">○월 ○일</text>';
  out += '<text x="190" y="32" font-size="15" text-anchor="middle" fill="#1B3A5B">날씨</text>';
  out += '<text x="278" y="32" font-size="15" text-anchor="middle" fill="#1B3A5B">' + escXmlw208(weather) + '</text>';

  const yItemTop = 10 + headH;
  const stepX = Math.min(28, 270 / Math.max(1, cols));
  const totalW = (cols - 1) * stepX;
  const startX = 168 - totalW / 2;
  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / cols), c = i % cols;
    const cx = startX + c * stepX;
    const cy = yItemTop + 22 + r * 28;
    out += drawMiniItemw208(kind, cx, cy, 9);
  }

  const yTextTop = yItemTop + itemH;
  out += '<line x1="10" y1="' + yTextTop + '" x2="326" y2="' + yTextTop + '" stroke="#176E5C" stroke-width="1.4"/>';
  for (let i = 0; i < lines.length; i++) {
    out += '<text x="20" y="' + (yTextTop + 25 + i * 24) + '" font-size="15" fill="#1B3A5B">' + escXmlw208(lines[i]) + '</text>';
  }
  out += '</svg>';
  return out;
}

/**
 * drawCubeTowersw208(input) : 세 사람이 쌓은 연결 모형 기둥을 나란히 그린다.
 * 필드: { towers: { name: string, count: number }[] }
 * 예시: { towers: [{ name: '은영', count: 3 }, { name: '지은', count: 6 }, { name: '준우', count: 9 }] }
 */
function drawCubeTowersw208(input) {
  const towers = input.towers || [];
  const maxC = Math.max(4, ...towers.map((t) => t.count));
  const cubeW = 30, cubeH = 16;
  const W = 300;
  const baseY = 20 + maxC * cubeH;
  const H = baseY + 38;
  const fills = ['#D9F0E9', '#AEDDCF', '#ED764B'];

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<line x1="20" y1="' + baseY + '" x2="280" y2="' + baseY + '" stroke="#1B3A5B" stroke-width="1.8"/>';
  for (let i = 0; i < towers.length; i++) {
    const t = towers[i];
    const cx = 60 + i * 90;
    const fill = fills[i % fills.length];
    for (let k = 0; k < t.count; k++) {
      const y = baseY - (k + 1) * cubeH;
      out += '<rect x="' + (cx - cubeW / 2) + '" y="' + y + '" width="' + cubeW + '" height="' + cubeH + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.3"/>';
      out += '<circle cx="' + cx + '" cy="' + (y + cubeH / 2) + '" r="2.2" fill="#FFFFFF" stroke="#176E5C" stroke-width="0.9"/>';
    }
    const topY = baseY - t.count * cubeH;
    out += '<rect x="' + (cx - 7) + '" y="' + (topY - 4) + '" width="14" height="4" fill="' + fill + '" stroke="#176E5C" stroke-width="1.2"/>';
    out += '<text x="' + cx + '" y="' + (baseY + 24) + '" font-size="16" font-weight="bold" text-anchor="middle" fill="#1B3A5B">' + escXmlw208(t.name) + '</text>';
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawMultiWayCountw208: function (input) { return drawMultiWayCountw208(input); },
  drawDiaryw208: function (input) { return drawDiaryw208(input); },
  drawCubeTowersw208: function (input) { return drawCubeTowersw208(input); }
};

REGISTER((function (H) {
  const T = [];

  const NAMES = ['민준', '서연', '지호', '하은', '도윤', '유리', '선우', '태연', '현준', '수안', '은우', '지민', '승우', '세영', '준우'];

  const ITEMS_E41 = [
    ['사과', '빨강', '개'],
    ['바나나', '노랑', '개'],
    ['귤', '주황', '개'],
    ['복숭아', '분홍', '개'],
    ['밤', '갈색', '개'],
    ['감', '주황', '개'],
    ['체리', '빨강', '개'],
    ['꽃', '분홍', '송이'],
    ['나뭇잎', '초록', '장'],
    ['별', '노랑', '개'],
    ['구슬', '파랑', '개'],
    ['풍선', '빨강', '개'],
    ['컵케이크', '분홍', '개'],
    ['쿠키', '갈색', '개'],
    ['공책', '파랑', '권'],
    ['종이학', '초록', '개'],
    ['팽이', '파랑', '개']
  ];

  const ITEMS_E42 = [
    ['바나나', '노랑', '개'],
    ['딸기', '빨강', '개'],
    ['귤', '주황', '개'],
    ['도토리', '갈색', '개'],
    ['감', '주황', '개'],
    ['체리', '빨강', '개'],
    ['꽃', '분홍', '송이'],
    ['별', '노랑', '개'],
    ['구슬', '파랑', '개'],
    ['풍선', '분홍', '개'],
    ['도넛', '갈색', '개'],
    ['컵케이크', '분홍', '개'],
    ['초콜릿', '갈색', '개'],
    ['연필', '노랑', '자루'],
    ['팽이', '파랑', '개']
  ];

  function fmtTuple(arr) {
    return arr.map((v) => '$' + v + '$').join(', ');
  }

  function makeTupleChoices(R, correctArr, candArrs) {
    const corr = fmtTuple(correctArr);
    const seen = new Set([corr]);
    const wrongs = [];
    for (const arr of candArrs) {
      if (arr.some((v) => v <= 0)) continue;
      const s = fmtTuple(arr);
      if (!seen.has(s)) {
        seen.add(s);
        wrongs.push(s);
      }
    }
    return H.choices(R, corr, wrongs);
  }

  // 묶음 1 (번호 1, 2 · 1단계)
  T.push({
    id: 'w20801',
    name: '하나씩 세어 개수 구하기',
    pages: [1, 2],
    level: 1,
    gen(R) {
      const useGrid = R.int(0, 1) === 1;
      let kind, color, unit, count, figure;
      if (!useGrid) {
        [kind, color, unit] = R.pick(ITEMS_E41);
        count = R.int(6, 10);
        figure = { tool: 'drawGroupCountE41H', input: { mode: 'row', kind, color, count } };
      } else {
        [kind, color, unit] = R.pick(ITEMS_E42);
        const rows = R.int(2, 3);
        const cols = R.int(4, 6);
        count = rows * cols;
        figure = { tool: 'drawMultGroupsE42H', input: { mode: 'grid', kind, color, rows, cols, boxed: true } };
      }
      const question = kind + H.josa(kind, '은는') + ' 모두 몇 ' + unit + '인지 하나씩 세어 구하세요.';
      const solution = '하나씩 차례로 세어 보면 모두 ' + H.m(count) + unit + H.josa(unit, '이다') + '.';
      return { question, figure, answer: count, solution };
    }
  });

  // 묶음 2 (번호 3 · 4단계)
  T.push({
    id: 'w20802',
    name: '여러 가지 방법으로 세기 (심화)',
    pages: [3],
    level: 4,
    gen(R) {
      const kind = R.pick(['사과', '복숭아', '귤', '밤', '구슬', '별']);
      const [step, groups] = R.pick([[2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [4, 2], [4, 3]]);
      const count = step * groups;
      const kIdx = R.int(2, groups);
      const lineBlankVal = step * kIdx;
      const figure = {
        tool: 'drawMultiWayCountw208',
        input: { kind, count, step, lineBlankVal, bundleSize: step }
      };
      const a1 = count, a2 = lineBlankVal, a3 = groups;
      const { choices, answer } = makeTupleChoices(R, [a1, a2, a3], [
        [a1, a2 - step > 0 ? a2 - step : a2 + step, a3],
        [a1, a2, a3 + 1],
        [a1 - 1, a2, a3],
        [a1, a2 + step, a3],
        [a1, a2, Math.max(1, a3 - 1)],
        [a1 + 1, a2 + step, a3 + 1],
        [a3, a2, a1]
      ]);
      const question = kind + H.josa(kind, '을를') + ' 여러 가지 방법으로 세어 보려고 합니다. 그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '하나씩 세면 마지막 수 ㉠은 ' + H.m(a1) + '이고, ' + H.m(step) + '씩 뛰어 세면 ㉡은 ' + H.m(a2) + ', ' + H.m(step) + '씩 묶으면 ㉢은 ' + H.m(a3) + '묶음이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 3 (번호 4 · 3단계)
  T.push({
    id: 'w20803',
    name: '뛰어 세기와 다른 단위로 묶어 세기',
    pages: [4],
    level: 3,
    gen(R) {
      const [kind, color] = R.pick(ITEMS_E41);
      const [count, stepA, bundleB] = R.pick([
        [8, 4, 2], [8, 2, 4], [10, 5, 2], [10, 2, 5],
        [12, 4, 3], [12, 3, 4], [12, 6, 2], [14, 7, 2],
        [15, 5, 3], [15, 3, 5], [16, 4, 2], [18, 6, 3]
      ]);
      const gA = count / stepA;
      const gB = count / bundleB;
      const k1 = Math.max(1, gA - 1), k2 = gA;
      const v1 = stepA * k1, v2 = stepA * k2;
      const figure = {
        tool: 'drawGroupCountE41H',
        input: { mode: 'numberLine', kind, color, count, step: stepA, blanks: { [v1]: '㉠', [v2]: '㉡' } }
      };
      const { choices, answer } = makeTupleChoices(R, [v1, v2, gB], [
        [v1, v2, gA],
        [v1, v2 + stepA, gB],
        [Math.max(1, v1 - 1), v2, gB],
        [v1 + 1, v2 + 1, gB],
        [v1, v2, gB + 1],
        [v1, v2, Math.max(1, gB - 1)],
        [v1 + stepA, v2 + stepA, gB + 1]
      ]);
      const question = kind + H.josa(kind, '을를') + ' 여러 가지 방법으로 세어 보려고 합니다. ' + kind + H.josa(kind, '은는') + ' 모두 몇 개입니까? ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• ' + H.m(bundleB) + '씩 묶어 세기: ' + H.m(bundleB) + '씩 ㉢묶음';
      const solution = H.m(stepA) + '씩 뛰어 세면 ㉠은 ' + H.m(v1) + ', ㉡은 ' + H.m(v2) + '이고, ' + H.m(bundleB) + '씩 묶으면 ' + H.m(gB) + '묶음이므로 ㉢은 ' + H.m(gB) + '이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 4 (번호 5, 6 · 3단계)
  T.push({
    id: 'w20804',
    name: '하나씩 세기, 뛰어 세기, 묶어 세기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const kind = R.pick(['복숭아', '사과', '귤', '밤', '테니스공', '별']);
      const [count, step, bundleSize] = R.pick([
        [6, 2, 3], [6, 3, 2], [8, 2, 4], [8, 4, 2],
        [9, 3, 3], [10, 2, 5], [10, 5, 2], [12, 3, 4], [12, 4, 3]
      ]);
      const jumps = count / step;
      const lineBlankVal = step * R.int(Math.max(1, jumps - 1), jumps);
      const bundleGroups = count / bundleSize;
      const figure = {
        tool: 'drawMultiWayCountw208',
        input: { kind, count, step, lineBlankVal, bundleSize }
      };
      const { choices, answer } = makeTupleChoices(R, [count, lineBlankVal, bundleGroups], [
        [count, lineBlankVal, jumps !== bundleGroups ? jumps : bundleGroups + 1],
        [count, lineBlankVal + step, bundleGroups],
        [count - 1, lineBlankVal, bundleGroups],
        [count, Math.max(1, lineBlankVal - 1), bundleGroups],
        [count, lineBlankVal, bundleGroups + 1],
        [count + 1, lineBlankVal + 1, bundleGroups],
        [count, lineBlankVal, Math.max(1, bundleGroups - 1)]
      ]);
      const question = kind + H.josa(kind, '은는') + ' 모두 몇 개인지 세어 보려고 합니다. 그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '하나씩 세면 ㉠은 ' + H.m(count) + ', ' + H.m(step) + '씩 뛰어 세면 ㉡은 ' + H.m(lineBlankVal) + ', ' + H.m(bundleSize) + '씩 묶으면 ㉢은 ' + H.m(bundleGroups) + '이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 5 (번호 7, 8 · 3단계)
  T.push({
    id: 'w20805',
    name: '묶어 세어 묶음 수와 전체 수 구하기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const [kind, color, unit] = R.pick(ITEMS_E42);
      const [rows, cols, perGroup] = R.pick([
        [2, 5, 2], [2, 6, 3], [2, 6, 4], [2, 7, 2], [2, 8, 4], [2, 8, 8],
        [3, 4, 3], [3, 4, 6], [3, 5, 5], [3, 6, 6], [3, 8, 8], [4, 5, 4],
        [4, 5, 5], [4, 6, 6], [4, 6, 8]
      ]);
      const total = rows * cols;
      const groups = total / perGroup;
      const figure = {
        tool: 'drawMultGroupsE42H',
        input: {
          mode: 'grid',
          kind,
          color,
          rows,
          cols,
          boxed: true,
          footer: [perGroup + '씩 묶으면 [㉠]묶음이므로 모두 [㉡]' + unit + '입니다.']
        }
      };
      const { choices, answer } = makeTupleChoices(R, [groups, total], [
        [perGroup, total],
        [groups + 1, total + perGroup],
        [Math.max(1, groups - 1), Math.max(1, total - perGroup)],
        [groups, total + perGroup],
        [groups + 1, total],
        [total, groups]
      ]);
      const question = kind + H.josa(kind, '을를') + ' ' + H.m(perGroup) + unit + '씩 묶어 세어 보려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(perGroup) + '씩 묶으면 ' + H.m(groups) + '묶음이므로 모두 ' + H.m(total) + unit + H.josa(unit, '이다') + '.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 6 (번호 9, 10 · 3단계)
  T.push({
    id: 'w20806',
    name: '묶어 세기 수 사슬 완성하기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const [kind, color, unit] = R.pick(ITEMS_E41);
      const perGroup = R.int(3, 8);
      const groups = R.int(3, 5);
      const chain = [];
      for (let i = 1; i <= groups; i++) {
        if (i === groups - 1) chain.push('㉠');
        else if (i === groups) chain.push('㉡');
        else chain.push(perGroup * i);
      }
      const v1 = perGroup * (groups - 1);
      const v2 = perGroup * groups;
      const figure = {
        tool: 'drawGroupCountE41H',
        input: { mode: 'bundleAndChain', kind, color, groups, perGroup, cols: perGroup, groupBorder: false, chain }
      };
      const { choices, answer } = makeTupleChoices(R, [v1, v2], [
        [v1 - 1, v2 - 1],
        [v1 + 1, v2 + 1],
        [v1, v2 + perGroup],
        [v1 + perGroup, v2 + perGroup],
        [Math.max(1, v1 - perGroup), v1],
        [v1 + 2, v2 + 2]
      ]);
      const question = kind + H.josa(kind, '은는') + ' 모두 몇 ' + unit + '인지 ' + H.m(perGroup) + '씩 묶어 세어 보려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(perGroup) + '씩 커지므로 ㉠은 ' + H.m(v1) + ', ㉡은 ' + H.m(v2) + '이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 7 (번호 11, 12, 13, 14 · 3단계)
  T.push({
    id: 'w20807',
    name: '몇씩 몇 묶음인지 세어 전체 수 구하기',
    pages: [11, 12, 13, 14],
    level: 3,
    gen(R) {
      const [kind, color, unit] = R.pick(ITEMS_E42);
      const perGroup = R.int(4, 9);
      let groups = R.int(2, 5);
      if (groups === perGroup) groups = groups === 5 ? 3 : groups + 1;
      const total = perGroup * groups;
      const container = R.pick(['box', 'plate', 'tray']);
      const figure = {
        tool: 'drawMultGroupsE42H',
        input: {
          mode: 'bundles',
          kind,
          color,
          perGroup,
          groups,
          container,
          footer: ['[㉠]씩 [㉡]묶음 ⇨ 모두 [㉢]' + unit]
        }
      };
      const { choices, answer } = makeTupleChoices(R, [perGroup, groups, total], [
        [groups, perGroup, total],
        [perGroup, groups + 1, total + perGroup],
        [perGroup + 1, groups, (perGroup + 1) * groups],
        [perGroup, groups, total + perGroup],
        [perGroup, Math.max(1, groups - 1), total],
        [groups, perGroup, perGroup + groups]
      ]);
      const question = kind + H.josa(kind, '을를') + ' 묶어 세어 보려고 합니다. 그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(perGroup) + '씩 ' + H.m(groups) + '묶음이므로 모두 ' + H.m(total) + unit + H.josa(unit, '이다') + '.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 8 (번호 15, 16 · 4단계)
  T.push({
    id: 'w20808',
    name: '묶어 세기를 바르게 설명한 사람 모두 고르기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const [kind, color] = R.pick(ITEMS_E41);
      const [total, cols, d1, d2] = R.pick([
        [12, 6, 6, 4], [14, 7, 7, 2], [15, 5, 5, 3],
        [16, 8, 2, 4], [18, 6, 6, 3], [20, 5, 5, 4], [24, 8, 8, 6]
      ]);
      const items = [];
      for (let i = 0; i < total; i++) items.push({ kind, color });
      const [p0, p1, p2] = R.sample(NAMES, 3);
      const skipSeq = [];
      for (let v = d2; v <= total; v += d2) skipSeq.push(v);
      const trueA = d1 + '개씩 묶으면 ' + (total / d1) + '묶음이야.';
      const trueB = skipSeq.join(', ') + H.josa(total, '으로') + ' 셀 수 있어.';
      const wrongG = Math.floor(total / d1) + 1;
      const falseC = '수는 ' + d1 + '씩 ' + wrongG + '묶음이야.';

      const wrongIdx = R.int(0, 2);
      const stmts = [];
      const rightNames = [];
      const truePool = R.shuffle([trueA, trueB]);
      let tPtr = 0;
      [p0, p1, p2].forEach((nm, idx) => {
        if (idx === wrongIdx) {
          stmts.push(nm + ': ' + falseC);
        } else {
          stmts.push(nm + ': ' + truePool[tPtr++]);
          rightNames.push(nm);
        }
      });

      const correct = rightNames.join(', ');
      const allCands = [p0, p1, p2, p0 + ', ' + p1, p0 + ', ' + p2, p1 + ', ' + p2].filter((x) => x !== correct);
      const { choices, answer } = H.choices(R, correct, allCands);
      const figure = {
        tool: 'drawClassifyBoxE41H',
        input: { mode: 'itemsAndBox', cols, items, boxLines: stmts }
      };
      const question = kind + H.josa(kind, '이가') + ' ' + H.m(total) + '개 있습니다. 바르게 설명한 사람을 모두 고르세요.';
      const solution = kind + H.josa(kind, '은는') + ' 모두 ' + H.m(total) + '개이므로 ' + H.m(d1) + '씩 ' + H.m(total / d1) + '묶음이다. 따라서 바르게 설명한 사람은 ' + correct + H.josa(rightNames[1], '이다') + '.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 9 (번호 17, 18 · 4단계)
  T.push({
    id: 'w20809',
    name: '그림일기를 읽고 묶어 세기 빈칸 채우기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const kind = R.pick(['복숭아', '사과', '귤', '밤', '테니스공', '별']);
      const weather = R.pick(['맑음', '흐림', '눈', '비']);
      const writer = R.pick(NAMES);
      const [count, cols, d1, d2] = R.pick([
        [12, 6, 2, 3], [12, 6, 2, 4], [12, 6, 3, 4],
        [14, 7, 2, 7], [15, 5, 3, 5], [16, 8, 2, 4],
        [16, 8, 2, 8], [18, 9, 2, 3], [18, 9, 3, 6], [20, 10, 2, 5]
      ]);
      const g1 = count / d1, g2 = count / d2;
      const lines = [
        kind + H.josa(kind, '을를') + ' 묶어서 세어 보았다.',
        d1 + '개씩 묶으면 ㉠묶음이고,',
        d2 + '개씩 묶으면 ㉡묶음이었다.',
        '모두 ㉢개라는 걸 알 수 있었다.'
      ];
      const figure = {
        tool: 'drawDiaryw208',
        input: { weather, kind, count, cols, lines }
      };
      const { choices, answer } = makeTupleChoices(R, [g1, g2, count], [
        [g1 + 1, g2, count],
        [g1, g2 + 1, count],
        [g1, g2, count + 2],
        [g2, g1, count],
        [g1 + 1, g2 + 1, count + 2],
        [Math.max(1, g1 - 1), g2, count]
      ]);
      const question = writer + '이의 일기를 읽고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(count) + '개를 ' + H.m(d1) + '개씩 묶으면 ' + H.m(g1) + '묶음, ' + H.m(d2) + '개씩 묶으면 ' + H.m(g2) + '묶음이고 전체는 ' + H.m(count) + '개이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 10 (번호 19, 20, 21, 22 · 3단계)
  T.push({
    id: 'w20810',
    name: '몇씩 몇 묶음을 몇의 몇 배로 나타내기',
    pages: [19, 20, 21, 22],
    level: 3,
    gen(R) {
      const [kind, color] = R.pick(ITEMS_E42);
      const a = R.int(2, 7);
      const b = R.int(2, 8);
      const container = R.pick(['plate', 'box', 'tray']);
      const figure = {
        tool: 'drawMultGroupsE42H',
        input: {
          mode: 'bundles',
          kind,
          color,
          perGroup: a,
          groups: b,
          container,
          footer: [a + '씩 [㉠]묶음은 ' + a + '의 [㉡]배입니다.']
        }
      };
      const { choices, answer } = makeTupleChoices(R, [b, b], [
        [b, a * b],
        [a, b],
        [b, a],
        [b + 1, b + 1],
        [Math.max(1, b - 1), Math.max(1, b - 1)],
        [a * b, b]
      ]);
      const question = '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(a) + '씩 ' + H.m(b) + '묶음은 ' + H.m(a) + '의 ' + H.m(b) + '배이므로 ㉠과 ㉡은 모두 ' + H.m(b) + '이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 11 (번호 23 · 4단계)
  T.push({
    id: 'w20811',
    name: '묶음 그림에 알맞은 묶어 세기와 배 고르기',
    pages: [23],
    level: 4,
    gen(R) {
      const [kind, color] = R.pick(ITEMS_E42);
      const a = R.int(2, 8);
      let b = R.int(2, 7);
      if (a === b) b = b === 7 ? 3 : b + 1;
      const container = R.pick(['plate', 'box', 'tray']);
      const figure = {
        tool: 'drawMultGroupsE42H',
        input: { mode: 'bundles', kind, color, perGroup: a, groups: b, container }
      };
      const fmt = (x, y, u, v) => '$' + x + '$씩 $' + y + '$묶음 — $' + u + '$의 $' + v + '$배';
      const corr = fmt(a, b, a, b);
      const wrongs = [
        fmt(b, a, b, a),
        fmt(a, b, b, a),
        fmt(b, a, a, b),
        fmt(a, b + 1, a, b + 1),
        fmt(a + 1, b, a + 1, b)
      ];
      const { choices, answer } = H.choices(R, corr, wrongs);
      const question = '그림을 보고 묶어 세기와 몇의 몇 배를 바르게 짝 지은 것을 고르세요.';
      const solution = '한 묶음에 ' + H.m(a) + '개씩 ' + H.m(b) + '묶음이므로 ' + H.m(a) + '씩 ' + H.m(b) + '묶음이고, ' + H.m(a) + '의 ' + H.m(b) + '배이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 12, 13 (번호 24, 25, 26, 27 · 3단계)
  T.push({
    id: 'w20812',
    name: '묶음 그림을 보고 몇씩 몇 묶음과 몇의 몇 배 구하기',
    pages: [24, 25, 26, 27],
    level: 3,
    gen(R) {
      const [kind, color] = R.pick([
        ['도넛', '갈색'], ['초콜릿', '갈색'], ['블록', '초록'],
        ['컵케이크', '분홍'], ['구슬', '파랑'], ['딸기', '빨강'], ['귤', '주황']
      ]);
      const a = R.int(3, 8);
      let b = R.int(2, 6);
      if (a === b) b = b === 6 ? 4 : b + 1;
      const container = kind === '블록' ? 'none' : 'box';
      const figure = {
        tool: 'drawMultGroupsE42H',
        input: {
          mode: 'bundles',
          kind,
          color,
          perGroup: a,
          groups: b,
          container,
          footer: ['[㉠]씩 [㉡]묶음이므로 [㉢]의 [㉣]배입니다.']
        }
      };
      const { choices, answer } = makeTupleChoices(R, [a, b, a, b], [
        [a, b, b, a],
        [b, a, b, a],
        [b, a, a, b],
        [a, b, a, a * b],
        [a, b + 1, a, b + 1],
        [a + 1, b, a + 1, b]
      ]);
      const question = '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(a) + '씩 ' + H.m(b) + '묶음이므로 ' + H.m(a) + '의 ' + H.m(b) + '배이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 14 (번호 28, 29, 30, 31 · 4단계)
  T.push({
    id: 'w20813',
    name: '두 모음을 비교하여 몇 배인지 구하기',
    pages: [28, 29, 30, 31],
    level: 4,
    gen(R) {
      const a = R.int(2, 5);
      const b = R.int(2, 7);
      if (R.int(0, 1) === 0) {
        const [kind] = R.pick(ITEMS_E42);
        const [n1, n2] = R.sample(NAMES, 2);
        const figure = {
          tool: 'drawCompareMultE42H',
          input: {
            mode: 'twoSets',
            kind,
            left: { name: n1, perGroup: a, groups: 1 },
            right: { name: n2, perGroup: a, groups: b }
          }
        };
        const question = n2 + H.josa(n2, '이가') + ' 가진 ' + kind + '의 수는 ' + n1 + H.josa(n1, '이가') + ' 가진 ' + kind + '의 수의 몇 배인지 구하세요.';
        const solution = H.m(a * b) + '개는 ' + H.m(a) + '개씩 ' + H.m(b) + '묶음이므로 ' + H.m(b) + '배이다.';
        return { question, figure, answer: b, solution };
      } else {
        const [[k1, c1], [k2, c2]] = R.sample(ITEMS_E41, 2);
        const figure = {
          tool: 'drawMultipleCompareE41H',
          input: {
            mode: 'twoGroups',
            left: { kind: k1, color: c1, count: a, cols: Math.min(a, 3) },
            right: { kind: k2, color: c2, groups: b, perGroup: a, cols: Math.min(a * b, 6) }
          }
        };
        const question = k2 + '의 수는 ' + k1 + '의 수의 몇 배인지 구하세요.';
        const solution = k1 + H.josa(k1, '은는') + ' ' + H.m(a) + '개이고 ' + k2 + H.josa(k2, '은는') + ' ' + H.m(a) + '씩 ' + H.m(b) + '묶음이므로 ' + H.m(b) + '배이다.';
        return { question, figure, answer: b, solution };
      }
    }
  });

  // 묶음 15 (번호 32, 33 · 3단계)
  T.push({
    id: 'w20814',
    name: '배열 그림을 두 가지 몇의 몇 배로 나타내기',
    pages: [32, 33],
    level: 3,
    gen(R) {
      const [kind, color] = R.pick(ITEMS_E42);
      const r = R.int(2, 5);
      let c = R.int(3, 8);
      if (r === c) c += 1;
      const figure = {
        tool: 'drawMultGroupsE42H',
        input: {
          mode: 'grid',
          kind,
          color,
          rows: r,
          cols: c,
          boxed: true,
          footer: [r + '의 [㉠]배    |    ' + c + '의 [㉡]배']
        }
      };
      const { choices, answer } = makeTupleChoices(R, [c, r], [
        [r, c],
        [c + 1, r],
        [c, r + 1],
        [r * c, r],
        [c, r * c],
        [Math.max(1, c - 1), r]
      ]);
      const question = kind + '의 수를 두 가지 방법으로 몇의 몇 배인지 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '전체 ' + H.m(r * c) + '개는 ' + H.m(r) + '씩 ' + H.m(c) + '묶음이므로 ' + H.m(r) + '의 ' + H.m(c) + '배이고, ' + H.m(c) + '씩 ' + H.m(r) + '묶음이므로 ' + H.m(c) + '의 ' + H.m(r) + '배이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 16 (번호 34, 35 · 3단계)
  T.push({
    id: 'w20815',
    name: '색 막대 길이의 배 구하기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const colorPairs = [
        ['노랑', '노란색'], ['빨강', '빨간색'], ['파랑', '파란색'],
        ['초록', '초록색'], ['분홍', '분홍색']
      ];
      const [[aCol, aLabel], [bCol, bLabel]] = R.sample(colorPairs, 2);
      const aLen = R.int(2, 3);
      const mult = R.int(2, 5);
      const bLen = aLen * mult;
      const figure = {
        tool: 'drawMultipleCompareE41H',
        input: { mode: 'bars', aLen, bLen, aColor: aCol, bColor: bCol }
      };
      const question = bLabel + ' 막대의 길이는 ' + aLabel + ' 막대의 길이의 몇 배인지 구하세요.';
      const solution = bLabel + ' 막대는 ' + aLabel + ' 막대 길이가 ' + H.m(mult) + '번 들어가므로 ' + H.m(mult) + '배이다.';
      return { question, figure, answer: mult, solution };
    }
  });

  // 묶음 17 (번호 36, 37 · 4단계)
  T.push({
    id: 'w20816',
    name: '세 사람이 쌓은 연결 모형 수의 배 각각 구하기',
    pages: [36, 37],
    level: 4,
    gen(R) {
      const [n1, n2, n3] = R.sample(NAMES, 3);
      const [h, m1, m2] = R.pick([
        [2, 2, 3], [2, 2, 4], [2, 2, 5], [2, 3, 4], [2, 3, 5], [2, 4, 5],
        [3, 2, 3], [3, 2, 4], [3, 3, 4], [4, 2, 3]
      ]);
      const swap = R.int(0, 1) === 1;
      const k1 = swap ? m2 : m1;
      const k2 = swap ? m1 : m2;
      const figure = {
        tool: 'drawCubeTowersw208',
        input: {
          towers: [
            { name: n1, count: h },
            { name: n2, count: h * k1 },
            { name: n3, count: h * k2 }
          ]
        }
      };
      const { choices, answer } = makeTupleChoices(R, [k1, k2], [
        [k2, k1],
        [k1 + 1, k2],
        [k1, k2 + 1],
        [h * k1, h * k2],
        [Math.max(1, k1 - 1), k2],
        [k1, Math.max(1, k2 - 1)]
      ]);
      const nn = x => H.josa(x, '이가') === '이' ? x + '이' : x;
      const question = nn(n2) + '와 ' + nn(n3) + '가 쌓은 연결 모형의 수는 ' + nn(n1) + '가 쌓은 연결 모형의 수의 몇 배인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• ' + n2 + ': ㉠배,  ' + n3 + ': ㉡배';
      const solution = nn(n1) + '는 ' + H.m(h) + '개, ' + nn(n2) + '는 ' + H.m(h * k1) + '개로 ' + H.m(k1) + '배이고, ' + nn(n3) + '는 ' + H.m(h * k2) + '개로 ' + H.m(k2) + '배이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 18 (번호 38, 39 · 3단계)
  T.push({
    id: 'w20817',
    name: '블록 묶음을 몇의 몇 배와 곱셈식으로 나타내기 (3단계)',
    pages: [38, 39],
    level: 3,
    gen(R) {
      const a = R.int(3, 9);
      const b = R.int(2, 7);
      const figure = {
        tool: 'drawMultGroupsE42H',
        input: {
          mode: 'bundles',
          kind: '블록',
          perGroup: a,
          groups: b,
          container: 'none',
          footer: [a + '씩 [㉠]묶음 ⇨ [㉡]의 [㉢]배 ⇨ ' + a + ' × [㉣]']
        }
      };
      const { choices, answer } = makeTupleChoices(R, [b, a, b, b], [
        [b, b, a, b],
        [a, a, b, b],
        [b, a, b, a * b],
        [b + 1, a, b + 1, b + 1],
        [Math.max(1, b - 1), a, Math.max(1, b - 1), Math.max(1, b - 1)],
        [b + 2, a, b + 2, b + 2],
        [b, a + 1, b, b]
      ]);
      const question = '블록을 ' + H.m(a) + '개씩 쌓은 것입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(a) + '씩 ' + H.m(b) + '묶음은 ' + H.m(a) + '의 ' + H.m(b) + '배이고 곱셈식으로 ' + H.m(a + ' \\times ' + b) + '로 나타낸다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 19 (번호 40, 41 · 2단계)
  T.push({
    id: 'w20818',
    name: '덧셈식을 곱셈식으로 나타내기',
    pages: [40, 41],
    level: 2,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(3, 9);
      const total = a * b;
      const addStr = Array(b).fill(a).join(' + ') + ' = ' + total;
      const figure = {
        tool: 'drawMultExprE42H',
        input: {
          mode: 'box',
          lines: [addStr, '⇨  ' + a + ' × [㉠] = [㉡]']
        }
      };
      const { choices, answer } = makeTupleChoices(R, [b, total], [
        [a, total],
        [b + 1, total + a],
        [Math.max(1, b - 1), total - a],
        [b, total + a],
        [b + 1, total],
        [total, b]
      ]);
      const question = '덧셈식을 곱셈식으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(a) + H.josa(a, '을를') + ' ' + H.m(b) + '번 더한 것이므로 ' + H.m(a + ' \\times ' + b + ' = ' + total) + '이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 20 (번호 42, 43 · 2단계)
  T.push({
    id: 'w20819',
    name: '블록 묶음을 몇의 몇 배와 곱셈식으로 나타내기 (2단계)',
    pages: [42, 43],
    level: 2,
    gen(R) {
      const a = R.int(2, 8);
      const b = R.int(2, 8);
      const figure = {
        tool: 'drawMultGroupsE42H',
        input: {
          mode: 'bundles',
          kind: '블록',
          perGroup: a,
          groups: b,
          container: 'none',
          footer: [a + '씩 [㉠]묶음 ⇨ [㉡]의 [㉢]배 ⇨ ' + a + ' × [㉣]']
        }
      };
      const { choices, answer } = makeTupleChoices(R, [b, a, b, b], [
        [b, b, a, b],
        [b, a, b, a * b],
        [b + 1, a, b + 1, b + 1],
        [Math.max(1, b - 1), a, Math.max(1, b - 1), Math.max(1, b - 1)],
        [b + 2, a, b + 2, b + 2],
        [b, a + 1, b, b],
        [a, b, a, a]
      ]);
      const question = '블록을 ' + H.m(a) + '개씩 쌓은 것입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(a) + '씩 ' + H.m(b) + '묶음은 ' + H.m(a) + '의 ' + H.m(b) + '배이고 ' + H.m(a + ' \\times ' + b) + '로 나타낸다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 21, 22 (번호 44, 45, 46, 47 · 3단계)
  T.push({
    id: 'w20820',
    name: '곱셈식과 덧셈식을 잘못 설명한 사람 고르기',
    pages: [44, 45, 46, 47],
    level: 3,
    gen(R) {
      const [kind, color] = R.pick(ITEMS_E41);
      const r = R.int(2, 4);
      let c = R.int(3, 6);
      if (r === c) c += 1;
      const total = r * c;
      const items = [];
      for (let i = 0; i < total; i++) items.push({ kind, color });

      const speakers = R.sample(NAMES, 5);
      const truePool = R.shuffle([
        r + '×' + c + '=' + total + H.josa(total, '이다').replace('다', '야') + '.',
        c + '×' + r + '=' + total + H.josa(total, '이다').replace('다', '야') + '.',
        Array(c).fill(r).join('+') + H.josa(r, '은는') + ' ' + r + '×' + c + H.josa(c, '과와') + ' 같아.',
        Array(r).fill(c).join('+') + H.josa(c, '은는') + ' ' + c + '×' + r + H.josa(r, '과와') + ' 같아.',
        r + '×' + c + H.josa(c, '은는') + " '" + r + ' 곱하기 ' + c + "'(이)라고 읽어."
      ]);

      const errType = R.int(0, 2);
      let falseStmt;
      let reason;
      if (errType === 0) {
        falseStmt = r + '×' + c + H.josa(c, '은는') + " '" + r + ' 더하기 ' + c + "'(이)라고 읽어.";
        reason = H.m(r + ' \\times ' + c) + H.josa(c, '은는') + " '" + r + ' 곱하기 ' + c + "'(이)라고 읽어야 한다.";
      } else if (errType === 1) {
        falseStmt = r + '×' + c + H.josa(c, '은는') + " '" + c + ' 곱하기 ' + r + "'(이)라고 읽어.";
        reason = H.m(r + ' \\times ' + c) + H.josa(c, '은는') + " '" + r + ' 곱하기 ' + c + "'(이)라고 읽어야 한다.";
      } else {
        falseStmt = Array(r).fill(c).join('+') + H.josa(c, '은는') + ' ' + c + '×' + (r + 1) + H.josa(r + 1, '과와') + ' 같아.';
        reason = H.m(c) + H.josa(c, '을를') + ' ' + H.m(r) + '번 더한 것은 ' + H.m(c + ' \\times ' + r) + H.josa(r, '과와') + ' 같다.';
      }

      const wrongIdx = R.int(0, 4);
      const boxLines = [];
      let ptr = 0;
      for (let i = 0; i < 5; i++) {
        if (i === wrongIdx) boxLines.push(speakers[i] + ': ' + falseStmt);
        else boxLines.push(speakers[i] + ': ' + truePool[ptr++]);
      }
      const wrongName = speakers[wrongIdx];
      const { choices, answer } = H.choices(R, wrongName, speakers.filter((s) => s !== wrongName));
      const figure = {
        tool: 'drawClassifyBoxE41H',
        input: { mode: 'itemsAndBox', cols: c, items, boxLines }
      };
      const question = kind + '의 곱셈식이나 덧셈식을 잘못 설명한 사람을 고르세요.';
      const solution = reason + ' 따라서 잘못 설명한 사람은 ' + wrongName + H.josa(wrongName, '이다') + '.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 23 (번호 48, 49, 50, 51 · 3단계)
  T.push({
    id: 'w20821',
    name: '묶음 그림을 덧셈식과 곱셈식으로 나타내어 개수 구하기',
    pages: [48, 49, 50, 51],
    level: 3,
    gen(R) {
      const [kind, color, unit] = R.pick(ITEMS_E42);
      const a = R.int(3, 8);
      let b = R.int(3, 5);
      if (a === b) b = b === 5 ? 3 : b + 1;
      const total = a * b;
      const container = R.pick(['box', 'plate']);
      const addParts = Array(b - 1).fill(a).join(' + ') + ' + [㉡] = [㉢]';
      const figure = {
        tool: 'drawMultGroupsE42H',
        input: {
          mode: 'bundles',
          kind,
          color,
          perGroup: a,
          groups: b,
          container,
          footer: [
            '(1) ' + a + '씩 [㉠]묶음입니다.',
            '(2) ' + addParts,
            '(3) [㉠] × ' + a + ' = [㉢]'
          ]
        }
      };
      const { choices, answer } = makeTupleChoices(R, [b, a, total], [
        [a, b, total],
        [b, b, total],
        [b, a, total + a],
        [b + 1, a, total + a],
        [b, a + 1, total],
        [Math.max(1, b - 1), a, total - a]
      ]);
      const question = kind + H.josa(kind, '은는') + ' 모두 몇 ' + unit + '인지 알아보려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(a) + '씩 ' + H.m(b) + '묶음이므로 ㉠은 ' + H.m(b) + ', 덧셈식에서 더하는 수 ㉡은 ' + H.m(a) + ', 전체 개수 ㉢은 ' + H.m(total) + '이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 24 (번호 52, 53 · 3단계)
  T.push({
    id: 'w20822',
    name: '배열 그림을 보고 만들 수 있는 곱셈식 모두 고르기',
    pages: [52, 53],
    level: 3,
    gen(R) {
      const [kind, color] = R.pick(ITEMS_E42);
      const [r, c, p, q] = R.pick([
        [3, 4, 2, 6], [2, 6, 3, 4], [2, 8, 4, 4], [3, 6, 2, 9],
        [2, 9, 3, 6], [3, 8, 6, 4], [4, 6, 8, 3], [4, 9, 6, 6]
      ]);
      const total = r * c;
      const validEqs = [
        r + '×' + c + '=' + total,
        c + '×' + r + '=' + total,
        p + '×' + q + '=' + total
      ];
      const wr = r + 1, wc = c;
      const invalidEq = wr + '×' + wc + '=' + (wr * wc);
      const tagged = R.shuffle([
        { eq: validEqs[0], ok: true },
        { eq: validEqs[1], ok: true },
        { eq: validEqs[2], ok: true },
        { eq: invalidEq, ok: false }
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const corrLabels = [];
      for (let i = 0; i < 4; i++) {
        if (tagged[i].ok) corrLabels.push(labels[i]);
      }
      const correct = corrLabels.join(', ');
      const allSubsets = [
        '㉠, ㉡, ㉢', '㉠, ㉡, ㉣', '㉠, ㉢, ㉣', '㉡, ㉢, ㉣',
        '㉠, ㉡', '㉠, ㉢', '㉠, ㉣', '㉡, ㉢', '㉡, ㉣', '㉢, ㉣'
      ].filter((s) => s !== correct);

      const { choices, answer } = H.choices(R, correct, allSubsets);
      const figure = {
        tool: 'drawMultGroupsE42H',
        input: {
          mode: 'grid',
          kind,
          color,
          rows: r,
          cols: c,
          boxed: true,
          footer: [
            '㉠ ' + tagged[0].eq + '      ㉡ ' + tagged[1].eq,
            '㉢ ' + tagged[2].eq + '      ㉣ ' + tagged[3].eq
          ]
        }
      };
      const question = '그림에서 만들 수 있는 곱셈식을 모두 찾아 고르세요.';
      const solution = '그림의 ' + kind + H.josa(kind, '은는') + ' 모두 ' + H.m(total) + '개이므로 곱이 ' + H.m(total) + '인 곱셈식은 ' + correct + '이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 25, 26 (번호 54, 55, 56, 57 · 2단계)
  T.push({
    id: 'w20823',
    name: '성냥개비 도형과 묶음 그림으로 곱셈식 세워 답 구하기',
    pages: [54, 55, 56, 57],
    level: 2,
    gen(R) {
      let itemName, unit, a, b, figure;
      if (R.int(0, 1) === 0) {
        a = R.int(3, 6);
        b = R.int(3, 7);
        itemName = '성냥개비';
        unit = '개';
        figure = { tool: 'drawPatternAndDotE42H', input: { mode: 'matchPolygons', sides: a, shown: b } };
      } else {
        const [kind, color, u] = R.pick([
          ['바나나', '노랑', '개'], ['체리', '빨강', '개'], ['꽃', '분홍', '송이'],
          ['도토리', '갈색', '개'], ['풍선', '분홍', '개'], ['성냥개비', '주황', '개']
        ]);
        a = R.int(3, 8);
        b = R.int(3, 6);
        itemName = kind;
        unit = u;
        figure = { tool: 'drawMultGroupsE42H', input: { mode: 'bundles', kind, color, perGroup: a, groups: b, container: 'none' } };
      }
      const total = a * b;
      const { choices, answer } = makeTupleChoices(R, [b, total], [
        [a, total],
        [b + 1, total + a],
        [Math.max(1, b - 1), total - a],
        [b, total + a],
        [b, a + b],
        [total, b]
      ]);
      const question = itemName + H.josa(itemName, '은는') + ' 모두 몇 ' + unit + '인지 곱셈식을 세워 구하려고 합니다. 그림에 보이는 것만 셉니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n[식] ' + H.m(a) + ' $\\times$ ㉠ $=$ ㉡\n[답] ㉡' + unit;
      const solution = H.m(a) + unit + '씩 ' + H.m(b) + '묶음이므로 ' + H.m(a + ' \\times ' + b + ' = ' + total) + '에서 모두 ' + H.m(total) + unit + H.josa(unit, '이다') + '.';
      return { question, figure, choices, answer, solution };
    }
  });

  return {
    unit: 'w208',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w208',e)}}
