// ---- w210
if(!CALLS['w210']){CALLS['w210']=1;try{
/**
 * drawWaterBottlesw210(input) : 물병을 하루 마시는 양(perGroup)씩 묶어 날짜(groups)만큼 그린다.
 * 필드: { groups: number, perGroup: number }
 * 예시: { "groups": 4, "perGroup": 2 }
 */
function drawWaterBottlesw210(input) {
  const groups = input.groups || 4;
  const perGroup = input.perGroup || 2;
  const bw = 16, bh = 38, gap = 6, gGap = 16;
  const gw = perGroup * bw + (perGroup - 1) * gap;
  const totalW = groups * gw + (groups - 1) * gGap;
  const W = Math.min(340, Math.max(180, totalW + 30));
  const H = 64;
  const sx = (W - totalW) / 2;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  for (let g = 0; g < groups; g++) {
    const gx = sx + g * (gw + gGap);
    for (let i = 0; i < perGroup; i++) {
      const x = gx + i * (bw + gap);
      const y = 14;
      svg += `<rect x="${x + 4}" y="${y - 6}" width="8" height="5" rx="1" fill="#176E5C"/>`;
      svg += `<path d="M${x + 3},${y - 1} L${x + 13},${y - 1} L${x + 15},${y + 6} L${x + 15},${y + bh} Q${x + 15},${y + bh + 2} ${x + 13},${y + bh + 2} L${x + 3},${y + bh + 2} Q${x + 1},${y + bh + 2} ${x + 1},${y + bh} L${x + 1},${y + 6} Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
      svg += `<rect x="${x + 2}" y="${y + 12}" width="12" height="18" fill="#AEDDCF"/>`;
    }
  }
  svg += `</svg>`;
  return svg;
}

/**
 * drawWoodBlocksTapeW210(input) : 단위 길이 나무 막대 1개와 여러 개를 이어 붙인 막대 및 전체 길이 빈칸(□)을 그린다.
 * 필드: { unitLen: number, count: number, blank?: string }
 * 예시: { "unitLen": 5, "count": 3, "blank": "□" }
 */
function drawWoodBlocksTapeW210(input) {
  const unitLen = input.unitLen || 5;
  const count = input.count || 3;
  const blank = input.blank || '□';
  const W = 320, H = 135;
  const bw = Math.min(62, Math.floor(240 / count));
  const bh = 22, dx = 8, dy = -6;
  const x0 = 36, y1 = 22, y2 = 68;

  function block3D(x, y, w, h) {
    let s = '';
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<polygon points="${x},${y} ${x + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w},${y}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<polygon points="${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + h + dy} ${x + w},${y + h}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
    return s;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += block3D(x0, y1, bw, bh);
  svg += `<path d="M${x0},${y1 + bh + 4} Q${x0 + bw / 2},${y1 + bh + 12} ${x0 + bw},${y1 + bh + 4}" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="2,2"/>`;
  svg += `<text x="${x0 + bw / 2}" y="${y1 + bh + 22}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${unitLen} cm</text>`;

  for (let i = count - 1; i >= 0; i--) {
    svg += block3D(x0 + i * bw, y2, bw, bh);
  }
  const totalW = count * bw;
  const midX = x0 + totalW / 2;
  svg += `<path d="M${x0},${y2 + bh + 4} Q${midX},${y2 + bh + 18} ${x0 + totalW},${y2 + bh + 4}" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,2"/>`;
  const boxW = 34, boxH = 26;
  const bx = midX - boxW / 2 - 14, by = y2 + bh + 12;
  svg += `<rect x="${bx}" y="${by}" width="${boxW}" height="${boxH}" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  if (blank !== '□') {
    svg += `<text x="${bx + boxW / 2}" y="${by + 19}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${blank}</text>`;
  }
  svg += `<text x="${bx + boxW + 6}" y="${by + 19}" font-size="16" fill="#1B3A5B" font-family="sans-serif">cm</text>`;
  svg += `</svg>`;
  return svg;
}

/**
 * drawJumpNumberLinew210(input) : 수직선 위에 일정한 간격의 점선 화살표 점프와 눈금/빈칸을 그린다.
 * 필드: { step: number, jumps: number, showJumpLabel?: boolean, tickLabels: { index: number, text: string|number }[], eq?: (string|number)[] }
 * 예시: { "step": 8, "jumps": 7, "showJumpLabel": false, "tickLabels": [{"index":0,"text":0},{"index":2,"text":16},{"index":4,"text":32},{"index":7,"text":"□"}] }
 */
function drawJumpNumberLinew210(input) {
  const jumps = input.jumps || 6;
  const step = input.step || 7;
  const showJumpLabel = !!input.showJumpLabel;
  const tickLabels = input.tickLabels || [];
  const eq = input.eq || null;

  const W = 330;
  const H = eq ? 115 : 78;
  const x0 = 24, x1 = W - 24;
  const yLine = showJumpLabel ? 36 : 28;
  const dx = (x1 - x0) / jumps;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<line x1="${x0 - 6}" y1="${yLine}" x2="${x1 + 8}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;

  for (let i = 0; i < jumps; i++) {
    const sx = x0 + i * dx;
    const ex = x0 + (i + 1) * dx;
    const mx = (sx + ex) / 2;
    const cy = yLine - Math.min(20, dx * 0.48);
    svg += `<path d="M${sx + 1},${yLine - 2} Q${mx},${cy} ${ex - 2},${yLine - 2}" fill="none" stroke="#ED764B" stroke-width="1.6" stroke-dasharray="3,2"/>`;
    svg += `<polygon points="${ex - 1},${yLine - 1} ${ex - 6},${yLine - 5} ${ex - 2},${yLine - 7}" fill="#ED764B"/>`;
    if (showJumpLabel) {
      svg += `<text x="${mx}" y="${yLine - 13}" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${step}</text>`;
    }
  }

  const labelMap = {};
  for (const t of tickLabels) labelMap[t.index] = String(t.text);

  for (let i = 0; i <= jumps; i++) {
    const x = x0 + i * dx;
    const isEnd = i === 0 || i === jumps || labelMap[i] !== undefined;
    const th = isEnd ? 6 : 4;
    svg += `<line x1="${x}" y1="${yLine - th}" x2="${x}" y2="${yLine + th}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    if (labelMap[i] !== undefined) {
      const txt = labelMap[i];
      if (txt === '□') {
        svg += `<rect x="${x - 13}" y="${yLine + 10}" width="26" height="22" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
      } else {
        svg += `<text x="${x}" y="${yLine + 25}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${txt}</text>`;
      }
    }
  }

  if (eq) {
    const ey = yLine + 56;
    let exStart = W / 2 - (eq.length * 24) / 2;
    for (const item of eq) {
      const s = String(item);
      if (s === '□' || s === '㉠' || s === '㉡') {
        svg += `<rect x="${exStart}" y="${ey - 18}" width="28" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
        if (s !== '□') {
          svg += `<text x="${exStart + 14}" y="${ey - 1}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${s}</text>`;
        }
        exStart += 34;
      } else {
        svg += `<text x="${exStart + 8}" y="${ey}" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${s}</text>`;
        exStart += 22;
      }
    }
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawWaterBottlesw210,
  drawWoodBlocksTapeW210,
  drawJumpNumberLinew210
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1: 문항 1, 2 (2단계)
  T.push({
    id: 'w21001',
    name: '묶음 그림을 덧셈식과 곱셈식으로 나타내기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const perGroup = R.pick([2, 3, 4]);
      const groups = R.int(3, 8);
      const itemPool = [
        { kind: '풍선', color: '분홍', container: 'none', name: '풍선' },
        { kind: '구슬', color: '초록', container: 'box', name: '야구공' },
        { kind: '사과', color: '빨강', container: 'plate', name: '사과' },
        { kind: '사탕', color: '주황', container: 'bag', name: '사탕' },
        { kind: '귤', color: '노랑', container: 'basket', name: '귤' }
      ];
      const item = R.pick(itemPool);
      const total = perGroup * groups;
      const addStr = Array(groups).fill(perGroup).join('+');
      return {
        question: `${item.name}${H.josa(item.name, '은는')} 모두 몇 개인지 덧셈식과 곱셈식으로 나타내려고 합니다. □ 안에 공통으로 들어갈 알맞은 수를 쓰세요.\n덧셈식: $${addStr}=$ □\n곱셈식: $${perGroup} \\times ${groups}=$ □`,
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: '원',
            color: item.color,
            container: item.container,
            groups,
            perGroup,
            cols: groups
          }
        },
        answer: total,
        solution: `$${perGroup}$씩 $${groups}$묶음이므로 덧셈식 $${addStr}=${total}$, 곱셈식 $${perGroup} \\times ${groups}=${total}$이다.`
      };
    }
  });

  // 묶음 2: 문항 3, 4 (2단계)
  T.push({
    id: 'w21002',
    name: '곱셈구구의 값 알맞게 짝 짓기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const dan = R.pick([2, 3, 4, 5]);
      const nums = R.sample([3, 4, 5, 6, 7, 8, 9], 3);
      const [b1, b2, b3] = nums;
      const v1 = dan * b1, v2 = dan * b2, v3 = dan * b3;
      const correct = `(1) $${v1}$, (2) $${v2}$, (3) $${v3}$`;
      const w1 = `(1) $${v2}$, (2) $${v1}$, (3) $${v3}$`;
      const w2 = `(1) $${v1}$, (2) $${v3}$, (3) $${v2}$`;
      const w3 = `(1) $${v3}$, (2) $${v2}$, (3) $${v1}$`;
      const w4 = `(1) $${v2}$, (2) $${v3}$, (3) $${v1}$`;
      const w5 = `(1) $${v3}$, (2) $${v1}$, (3) $${v2}$`;
      const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: `$${dan}$단 곱셈구구의 값을 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMulBoxE48H',
          input: {
            mode: 'textBox',
            lines: [
              `(1) ${dan} × ${b1}`,
              `(2) ${dan} × ${b2}`,
              `(3) ${dan} × ${b3}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${dan} \\times ${b1} = ${v1}$, (2) $${dan} \\times ${b2} = ${v2}$, (3) $${dan} \\times ${b3} = ${v3}$이다.`
      };
    }
  });

  // 묶음 3: 문항 5 (4단계)
  T.push({
    id: 'w21003',
    name: '매일 마시는 물의 양을 곱셈으로 구하기',
    pages: [5],
    level: 4,
    gen(R) {
      const name = R.pick(['지원이', '민준이', '서연이', '하은이', '도윤이']);
      const perDay = R.pick([2, 3, 4]);
      const days = R.int(3, perDay === 4 ? 3 : perDay === 3 ? 4 : 6);
      const total = perDay * days;
      return {
        question: `${name}는 매일 물을 $${perDay}$병씩 마십니다. ${name}가 $${days}$일 동안 마시는 물은 모두 몇 병인지 구하세요.`,
        figure: {
          tool: 'drawWaterBottlesw210',
          input: { groups: days, perGroup: perDay }
        },
        answer: total,
        solution: `하루에 $${perDay}$병씩 $${days}$일 동안 마시므로 $${perDay} \\times ${days} = ${total}$(병)이다.`
      };
    }
  });

  // 묶음 4: 문항 6 (2단계)
  T.push({
    id: 'w21004',
    name: '자전거의 바퀴 수를 곱셈식으로 나타내기',
    pages: [6],
    level: 2,
    gen(R) {
      const count = R.int(2, 9);
      const place = R.pick(['공원에', '학교 앞에', '가게에', '보관소에']);
      const total = 2 * count;
      const correct = `$2 \\times ${count} = ${total}$`;
      const wrongs = [
        `$2 \\times ${count} = ${total + 2}$`,
        `$2 \\times ${count + 1} = ${total + 2}$`,
        `$3 \\times ${count} = ${3 * count}$`,
        `$2 + ${count} = ${2 + count}$`,
        `$2 \\times ${count} = ${Math.max(2, total - 2)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${place} 두발자전거가 있습니다. 자전거 한 대의 바퀴는 $2$개입니다. 자전거 $${count}$대의 바퀴는 모두 몇 개인지 곱셈식으로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawMultGroupsE47H',
          input: {
            mode: 'grid',
            kind: '자전거',
            rows: 1,
            cols: count
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `자전거 한 대의 바퀴가 $2$개씩 $${count}$대이므로 곱셈식으로 나타내면 $2 \\times ${count} = ${total}$이다.`
      };
    }
  });

  // 묶음 5: 문항 7, 8 (4단계)
  T.push({
    id: 'w21005',
    name: '2단 곱셈구구에서 곱이 얼마나 더 큰지 알아보기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const c1 = R.int(3, 6);
      const diff = R.pick([1, 2]);
      const c2 = c1 + diff;
      const v1 = 2 * c1;
      const ans = 2 * diff;
      const color = R.pick(['초록', '파랑', '주황', '분홍']);
      return {
        question: `$2 \\times ${c1} = ${v1}$입니다. $2 \\times ${c2}$${H.josa(c2, '은는').replace(String(c2), '')} $${v1}$보다 얼마나 더 큰지 그림의 빈 상자에 동그라미를 그려서 나타내려고 합니다. 동그라미를 몇 개 그려야 하는지 구하세요.`,
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: '구슬',
            color,
            container: 'box',
            groups: c2,
            emptyGroups: diff,
            perGroup: 2,
            cols: 4
          }
        },
        answer: ans,
        solution: `$2 \\times ${c2}$${H.josa(c2, '은는').replace(String(c2), '')} $2 \\times ${c1}$보다 $2$씩 $${diff}$묶음이 더 많으므로 동그라미를 $2 \\times ${diff} = ${ans}$(개) 그려야 한다.`
      };
    }
  });

  // 묶음 6: 문항 9, 10, 11, 12 (2단계)
  T.push({
    id: 'w21006',
    name: '5개씩 묶어 곱셈식으로 나타내기',
    pages: [9, 10, 11, 12],
    level: 2,
    gen(R) {
      const rows = R.int(2, 8);
      const kind = R.pick(['사과', '귤', '딸기', '구슬', '사탕']);
      const total = 5 * rows;
      const correct = `㉠ $${rows}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${rows}$, ㉡ $${total + 5}$`,
        `㉠ $${rows + 1}$, ㉡ $${total + 5}$`,
        `㉠ $5$, ㉡ $${total}$`,
        `㉠ $${rows}$, ㉡ $${5 + rows}$`,
        `㉠ $${Math.max(1, rows - 1)}$, ㉡ $${Math.max(5, total - 5)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$5$개씩 묶어 곱셈식으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMultGroupsE47H',
          input: {
            mode: 'grid',
            kind,
            rows,
            cols: 5,
            eq: ['5', '×', '㉠', '=', '㉡']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$5$개씩 $${rows}$줄이므로 $5 \\times ${rows} = ${total}$이다. 따라서 ㉠은 $${rows}$, ㉡은 $${total}$이다.`
      };
    }
  });

  // 묶음 7: 문항 13, 14, 15, 16 (3단계)
  T.push({
    id: 'w21007',
    name: '곱셈구구를 계산하는 방법으로 알맞은 것 모두 고르기',
    pages: [13, 14, 15, 16],
    level: 3,
    gen(R) {
      const dan = R.pick([4, 5, 6, 7]);
      const scenarios = [
        {
          b: 6,
          lines: [
            `ㄱ. ${dan} × 5에 ${dan}${H.josa(dan, '을를')} 더합니다.`,
            `ㄴ. ${dan} × 4에 ${dan} × 2를 더합니다.`,
            `ㄷ. ${dan} × 2를 두 번 더합니다.`
          ],
          ans: 'ㄱ, ㄴ',
          sol: `ㄷ. $${dan} \\times 2$를 세 번 더해야 $${dan} \\times 6$이 된다.`
        },
        {
          b: 9,
          lines: [
            `ㄱ. ${dan} × 8에 ${dan}${H.josa(dan, '을를')} 더합니다.`,
            `ㄴ. ${dan} × 3에 ${dan} × 2를 더합니다.`,
            `ㄷ. ${dan} × 3을 3번 더합니다.`
          ],
          ans: 'ㄱ, ㄷ',
          sol: `ㄴ. $${dan} \\times 3$에 $${dan} \\times 6$을 더해야 $${dan} \\times 9$가 된다.`
        },
        {
          b: 6,
          lines: [
            `ㄱ. ${dan} × 7에서 ${dan}${H.josa(dan, '을를')} 뺍니다.`,
            `ㄴ. ${dan} × 2에 ${dan} × 3을 더합니다.`,
            `ㄷ. ${dan} × 3을 두 번 더합니다.`
          ],
          ans: 'ㄱ, ㄷ',
          sol: `ㄴ. $${dan} \\times 2$에 $${dan} \\times 4$를 더해야 $${dan} \\times 6$이 된다.`
        },
        {
          b: 8,
          lines: [
            `ㄱ. ${dan} × 4를 두 번 더합니다.`,
            `ㄴ. ${dan} × 7에 ${dan}${H.josa(dan, '을를')} 더합니다.`,
            `ㄷ. ${dan} × 5에 ${dan} × 2를 더합니다.`
          ],
          ans: 'ㄱ, ㄴ',
          sol: `ㄷ. $${dan} \\times 5$에 $${dan} \\times 3$을 더해야 $${dan} \\times 8$이 된다.`
        },
        {
          b: 4,
          lines: [
            `ㄱ. ${dan} × 5에서 ${dan}${H.josa(dan, '을를')} 뺍니다.`,
            `ㄴ. ${dan} × 2를 두 번 더합니다.`,
            `ㄷ. ${dan} × 2에 ${dan}${H.josa(dan, '을를')} 더합니다.`
          ],
          ans: 'ㄱ, ㄴ',
          sol: `ㄷ. $${dan} \\times 2$에 $${dan}${H.josa(dan, '을를')}$ 더하면 $${dan} \\times 3$이 된다.`
        }
      ];
      const sc = R.pick(scenarios);
      const expr = `${dan} \\times ${sc.b}`;
      const allChoices = ['ㄱ', 'ㄴ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'];
      const wrongs = allChoices.filter(x => x !== sc.ans);
      const ch = H.choices(R, sc.ans, wrongs);
      return {
        question: `${H.m(expr, '을를')} 계산하는 방법으로 알맞은 것을 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines: sc.lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${expr}$을 계산하는 방법으로 알맞은 것은 ${sc.ans}이다. ${sc.sol}`
      };
    }
  });

  // 묶음 8: 문항 17, 18 (3단계)
  T.push({
    id: 'w21008',
    name: '이어 붙인 나무 막대의 전체 길이 구하기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const unitLen = R.pick([3, 4, 5, 6, 7]);
      const count = R.int(3, 6);
      const total = unitLen * count;
      return {
        question: `나무 막대 한 개의 길이는 $${unitLen}\\text{ cm}$입니다. 나무 막대 $${count}$개의 길이는 몇 $\\text{cm}$인지 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawWoodBlocksTapeW210',
          input: { unitLen, count, blank: '□' }
        },
        answer: total,
        solution: `$${unitLen}\\text{ cm}$인 나무 막대 $${count}$개의 길이는 $${unitLen} \\times ${count} = ${total}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 9: 문항 19, 20 (2단계)
  T.push({
    id: 'w21009',
    name: '3개씩 묶인 물건의 수를 곱셈식으로 나타내기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const groups = R.int(3, 8);
      const items = [
        { kind: ' 빵', realKind: '빵', color: '주황', container: 'plate', name: '도넛' },
        { kind: '구슬', realKind: '구슬', color: '파랑', container: 'box', name: '구슬' },
        { kind: '사탕', realKind: '사탕', color: '분홍', container: 'bag', name: '사탕' },
        { kind: '딸기', realKind: '딸기', color: '빨강', container: 'plate', name: '딸기' },
        { kind: '귤', realKind: '귤', color: '노랑', container: 'basket', name: '귤' }
      ];
      const item = R.pick(items);
      const total = 3 * groups;
      const correct = `㉠ $${groups}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${groups}$, ㉡ $${total + 3}$`,
        `㉠ $${groups + 1}$, ㉡ $${total + 3}$`,
        `㉠ $3$, ㉡ $${total}$`,
        `㉠ $${groups}$, ㉡ $${3 + groups}$`,
        `㉠ $${ groups - 1 }$, ㉡ $${ total - 3 }$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${item.name}${H.josa(item.name, '이가')} 몇 묶음 있는지 곱셈식으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$3 \\times$ ㉠ $=$ ㉡`,
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: item.realKind,
            color: item.color,
            container: item.container,
            groups,
            perGroup: 3,
            cols: Math.min(groups, 4)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$3$개씩 $${groups}$묶음이므로 $3 \\times ${groups} = ${total}$이다. 따라서 ㉠은 $${groups}$, ㉡은 $${total}$이다.`
      };
    }
  });

  // 묶음 10: 문항 21, 22, 23, 24 (2단계)
  T.push({
    id: 'w21010',
    name: '6개씩 묶인 물건의 수를 곱셈식으로 나타내기',
    pages: [21, 22, 23, 24],
    level: 2,
    gen(R) {
      const groups = R.int(3, 9);
      const items = [
        { kind: '복숭아', color: '분홍', container: 'box', name: '복숭아' },
        { kind: '빵', color: '주황', container: 'box', name: '과자' },
        { kind: '구슬', color: '노랑', container: 'box', name: '야구공' },
        { kind: '사과', color: '빨강', container: 'basket', name: '사과' },
        { kind: '배', color: '노랑', container: 'box', name: '배' }
      ];
      const item = R.pick(items);
      const total = 6 * groups;
      const correct = `㉠ $${groups}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${groups}$, ㉡ $${total + 6}$`,
        `㉠ $${groups + 1}$, ㉡ $${total + 6}$`,
        `㉠ $6$, ㉡ $${total}$`,
        `㉠ $${groups}$, ㉡ $${6 + groups}$`,
        `㉠ $${groups - 1}$, ㉡ $${total - 6}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${item.name}${H.josa(item.name, '은는')} 모두 몇 개인지 곱셈식으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$6 \\times$ ㉠ $=$ ㉡`,
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: '원',
            color: item.color,
            container: item.container,
            groups,
            perGroup: 6,
            cols: groups <= 4 ? groups : Math.ceil(groups / 2)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `한 상자에 $6$개씩 $${groups}$상자이므로 $6 \\times ${groups} = ${total}$이다. 따라서 ㉠은 $${groups}$, ㉡은 $${total}$이다.`
      };
    }
  });

  // 묶음 11: 문항 25, 26 (2단계)
  T.push({
    id: 'w21011',
    name: '수직선을 보고 곱셈구구의 값 구하기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const end = R.pick([20, 30]);
      const step = R.pick([2, 3, 4, 5]);
      const count = R.int(3, Math.min(9, Math.floor(end / step)));
      const total = step * count;
      return {
        question: `곱셈식을 수직선에 나타낸 것입니다. □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'numberLine',
            start: 0,
            end,
            step: 1,
            majorStep: 5,
            jumps: { count, size: step },
            eq: `${step} × ${count} = □`
          }
        },
        answer: total,
        solution: `$${step}$씩 $${count}$번 뛰었으므로 $${step} \\times ${count} = ${total}$이다.`
      };
    }
  });

  // 묶음 12: 문항 27, 28 (3단계)
  T.push({
    id: 'w21012',
    name: '배열된 물건의 수를 구하는 방법으로 틀린 것 찾기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 8], [3, 6], [3, 8], [2, 6], [4, 6]
      ];
      const [rows, cols] = R.pick(pairs);
      const total = rows * cols;
      const altPairs = {
        12: [3, 4],
        16: [4, 4],
        18: [6, 3],
        24: [6, 4]
      };
      const [a1, a2] = altPairs[total];
      const items = [
        { kind: '별', name: '별 모양' },
        { kind: '붙임딱지', name: '딱지' },
        { kind: '사과', name: '사과' },
        { kind: '구슬', name: '구슬' },
        { kind: '바둑돌', name: '바둑돌' }
      ];
      const item = R.pick(items);
      const wrongCount = R.pick([rows - 1, rows + 1, cols - 1]);
      const wrongStep = cols;
      const correctChoice = `${wrongStep}씩 ${wrongCount}번 더해서 구합니다.`;
      const rightChoices = [
        `${rows}${H.josa(rows, '과와')} ${cols}의 곱으로 구합니다.`,
        `${a1} × ${a2}${H.josa(a2, '을를')} 이용하여 구합니다.`,
        `${cols}씩 ${rows}번 더해서 구합니다.`,
        `${rows}씩 ${cols}번 더해서 구합니다.`
      ];
      const ch = H.choices(R, correctChoice, rightChoices);
      return {
        question: `${item.name}의 수를 구하는 방법으로 틀린 것을 고르세요.`,
        figure: {
          tool: 'drawMultGroupsE47H',
          input: {
            mode: 'grid',
            kind: item.kind,
            rows,
            cols
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${item.name}의 수는 모두 $${rows} \\times ${cols} = ${total}$(개)인데, $${wrongStep}$씩 $${wrongCount}$번 더하면 $${wrongStep * wrongCount}$이므로 틀렸다.`
      };
    }
  });

  // 묶음 13: 문항 29, 30 (3단계)
  T.push({
    id: 'w21013',
    name: '곱셈식에 맞게 빈칸에 더 그려야 할 개수 구하기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const perGroup = R.pick([3, 4, 5, 6]);
      const totalGroups = R.int(4, 7);
      const emptyGroups = R.int(1, totalGroups - 2);
      const filledGroups = totalGroups - emptyGroups;
      const item = R.pick([
        { kind: '구슬', color: '파랑', container: 'box', place: '빈칸' },
        { kind: '딸기', color: '빨강', container: 'plate', place: '빈 접시' },
        { kind: '사과', color: '빨강', container: 'plate', place: '빈 접시' },
        { kind: '사탕', color: '분홍', container: 'box', place: '빈 상자' }
      ]);
      const ans = perGroup * emptyGroups;
      return {
        question: `곱셈식을 보고 ${item.place}에 알맞은 수만큼 동그라미를 그리려고 합니다. 동그라미를 모두 몇 개 그려야 하는지 구하세요.\n$${perGroup} \\times ${totalGroups} = ${perGroup * totalGroups}$`,
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: '원',
            color: item.color,
            container: item.container,
            groups: totalGroups,
            emptyGroups,
            perGroup,
            cols: Math.min(totalGroups, 4)
          }
        },
        answer: ans,
        solution: `한 묶음에 $${perGroup}$개씩 빈 곳이 $${emptyGroups}$개이므로 동그라미를 $${perGroup} \\times ${emptyGroups} = ${ans}$(개) 그려야 한다.`
      };
    }
  });

  // 묶음 14: 문항 31, 32 (2단계)
  T.push({
    id: 'w21014',
    name: '8개씩 묶인 물건의 수를 곱셈식으로 나타내기',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const groups = R.int(2, 7);
      const items = [
        { kind: '딸기', name: '딸기', unit: '개' },
        { kind: '사과', name: '사과', unit: '개' },
        { kind: '구슬', name: '구슬', unit: '개' },
        { kind: '사탕', name: '사탕', unit: '개' }
      ];
      const item = R.pick(items);
      const total = 8 * groups;
      const correct = `㉠ $${groups}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${groups}$, ㉡ $${total + 8}$`,
        `㉠ $${groups + 1}$, ㉡ $${total + 8}$`,
        `㉠ $8$, ㉡ $${total}$`,
        `㉠ $${groups}$, ㉡ $${8 + groups}$`,
        `㉠ $${Math.max(1, groups - 1)}$, ㉡ $${Math.max(8, total - 8)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${item.name}${H.josa(item.name, '은는')} 모두 몇 ${item.unit}인지 곱셈식으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$8 \\times$ ㉠ $=$ ㉡`,
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: item.kind,
            container: 'plate',
            cols: 4,
            groups,
            perGroup: 8
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$8$${item.unit}씩 $${groups}$묶음이므로 $8 \\times ${groups} = ${total}$이다. 따라서 ㉠은 $${groups}$, ㉡은 $${total}$이다.`
      };
    }
  });

  // 묶음 15: 문항 33, 34 (4단계)
  T.push({
    id: 'w21015',
    name: '표에서 두 단의 곱셈구구의 값이 모두 되는 수의 개수 구하기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const pairPool = [
        { d1: 4, d2: 8, common: [8, 16, 24, 32] },
        { d1: 3, d2: 6, common: [6, 12, 18, 24] },
        { d1: 2, d2: 4, common: [4, 8, 12, 16] },
        { d1: 3, d2: 9, common: [9, 18, 27] }
      ];
      const p = R.pick(pairPool);
      const maxPick = Math.min(4, p.common.length);
      const ansCount = R.int(2, maxPick);
      const pickedCommon = R.sample(p.common, ansCount);

      const nonCommon = [];
      for (let n = 2; n <= 39; n++) {
        const in1 = n % p.d1 === 0 && n / p.d1 >= 1 && n / p.d1 <= 9;
        const in2 = n % p.d2 === 0 && n / p.d2 >= 1 && n / p.d2 <= 9;
        if (!(in1 && in2)) nonCommon.push(n);
      }

      const gridSize = R.pick([18, 24]);
      const cols = 6;
      const rows = gridSize / cols;
      const others = R.sample(nonCommon, gridSize - ansCount);
      const allNums = R.shuffle([...pickedCommon, ...others]);

      const cellRows = [];
      for (let r = 0; r < rows; r++) {
        cellRows.push(allNums.slice(r * cols, (r + 1) * cols));
      }

      const sortedPicked = pickedCommon.slice().sort((a, b) => a - b);
      return {
        question: `표에서 $${p.d1}$단 곱셈구구의 값도 되고 $${p.d2}$단 곱셈구구의 값도 되는 수를 모두 찾아 색칠하려고 합니다. 색칠해야 하는 수는 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'table',
            headers: cellRows[0],
            rows: cellRows.slice(1),
            headerColor: '#ffffff'
          }
        },
        answer: ansCount,
        solution: `표에서 $${p.d1}$단 곱셈구구의 값도 되고 $${p.d2}$단 곱셈구구의 값도 되는 수는 $${sortedPicked.join(', ')}$${H.josa(sortedPicked[sortedPicked.length - 1], '으로')} 모두 $${ansCount}$개이다.`
      };
    }
  });

  // 묶음 16: 문항 35, 36 (4단계)
  T.push({
    id: 'w21016',
    name: '물건의 수를 여러 가지 곱셈식으로 나타내기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const configs = [
        { total: 16, r: 4, c: 4, f1: 2, f2: 8, a1: 8, a2: 2 },
        { total: 24, r: 3, c: 8, f1: 4, f2: 6, a1: 6, a2: 4 },
        { total: 24, r: 4, c: 6, f1: 3, f2: 8, a1: 8, a2: 3 },
        { total: 12, r: 3, c: 4, f1: 2, f2: 6, a1: 6, a2: 2 },
        { total: 18, r: 3, c: 6, f1: 2, f2: 9, a1: 9, a2: 2 }
      ];
      const cfg = R.pick(configs);
      const item = R.pick([
        { kind: '사탕', name: '사탕' },
        { kind: '구슬', name: '구슬' },
        { kind: '사과', name: '사과' },
        { kind: '초콜릿', name: '초콜릿' }
      ]);
      const correct = `㉠ $${cfg.a1}$, ㉡ $${cfg.a2}$, ㉢ $${cfg.total}$`;
      const wrongs = [
        `㉠ $${cfg.a2}$, ㉡ $${cfg.a1}$, ㉢ $${cfg.total}$`,
        `㉠ $${cfg.a1}$, ㉡ $${cfg.a2}$, ㉢ $${cfg.total + cfg.r}$`,
        `㉠ $${cfg.a1 + 1}$, ㉡ $${cfg.a2}$, ㉢ $${cfg.total}$`,
        `㉠ $${cfg.a1}$, ㉡ $${cfg.a2 + 1}$, ㉢ $${cfg.total}$`,
        `㉠ $${cfg.c}$, ㉡ $${cfg.r}$, ㉢ $${cfg.total - cfg.r}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${item.name}${H.josa(item.name, '은는')} 모두 몇 개인지 여러 가지 곱셈식으로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${cfg.r} \\times ${cfg.c} =$ ㉢\n$${cfg.f1} \\times$ ㉠ $=$ ㉢\n$${cfg.f2} \\times$ ㉡ $=$ ㉢`,
        figure: {
          tool: 'drawMultGroupsE47H',
          input: {
            mode: 'grid',
            kind: item.kind,
            rows: cfg.r,
            cols: cfg.c
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${item.name}${H.josa(item.name, '은는')} 모두 $${cfg.r} \\times ${cfg.c} = ${cfg.total}$(개)이므로 ㉢은 $${cfg.total}$이다. $${cfg.f1} \\times ${cfg.a1} = ${cfg.total}$, $${cfg.f2} \\times ${cfg.a2} = ${cfg.total}$이므로 ㉠은 $${cfg.a1}$, ㉡은 $${cfg.a2}$이다.`
      };
    }
  });

  // 묶음 17: 문항 37, 38 (4단계)
  T.push({
    id: 'w21017',
    name: '곱셈구구를 나타낸 수직선에서 끝 눈금의 수 구하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const step = R.pick([3, 4, 5, 6, 7, 8, 9]);
      const jumps = R.int(5, 9);
      const total = step * jumps;
      return {
        question: `곱셈구구를 나타낸 수직선입니다. □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawJumpNumberLinew210',
          input: {
            step,
            jumps,
            showJumpLabel: false,
            tickLabels: [
              { index: 0, text: 0 },
              { index: 2, text: step * 2 },
              { index: 4, text: step * 4 },
              { index: jumps, text: '□' }
            ]
          }
        },
        answer: total,
        solution: `수직선의 눈금 한 칸은 $${step * 2}$의 반인 $${step}$이다. $${step}$씩 $${jumps}$번 뛰어 세었으므로 □ 안에 알맞은 수는 $${step} \\times ${jumps} = ${total}$이다.`
      };
    }
  });

  // 묶음 18: 문항 39, 40 (2단계)
  T.push({
    id: 'w21018',
    name: '수직선을 보고 곱셈식 완성하기',
    pages: [39, 40],
    level: 2,
    gen(R) {
      const step = R.pick([4, 5, 6, 7, 8, 9]);
      const jumps = R.int(4, 8);
      const total = step * jumps;
      const tickLabels = [];
      for (let i = 0; i <= jumps; i++) {
        tickLabels.push({ index: i, text: i * step });
      }
      const correct = `㉠ $${jumps}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${jumps}$, ㉡ $${total + step}$`,
        `㉠ $${jumps + 1}$, ㉡ $${total + step}$`,
        `㉠ $${step}$, ㉡ $${total}$`,
        `㉠ $${jumps - 1}$, ㉡ $${total - step}$`,
        `㉠ $${jumps}$, ㉡ $${step + jumps}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `수직선을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawJumpNumberLinew210',
          input: {
            step,
            jumps,
            showJumpLabel: true,
            tickLabels,
            eq: [step, '×', '㉠', '=', '㉡']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${step}$씩 $${jumps}$번 뛰었으므로 $${step} \\times ${jumps} = ${total}$이다. 따라서 ㉠은 $${jumps}$, ㉡은 $${total}$이다.`
      };
    }
  });

  return {
    unit: 'w210',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w210',e)}}
