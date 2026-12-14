// ---- w509
if(!CALLS['w509']){CALLS['w509']=1;try{
/**
 * drawShapeArrAndTablew509(input) : 도형 배열(사각형+원, 사각형+삼각형 등)과 필요 시 아래에 가로 대응표를 함께 그린다.
 * 필드:
 *   kind: 'sqCircle' | 'triSq' (기본 'sqCircle')
 *   steps: 단계 수 배열 (예: [1, 2, 3])
 *   ratio: 사각형 1개당 원의 수, 또는 삼각형 1개당 사각형의 수 (예: 2, 3)
 *   tableRows: 선택. 2행 배열 (예: [["사각형의 수(개)", 1, 2, 3, 4, "……"], ["원의 수(개)", 2, 4, "㉠", "㉡", "……"]])
 * 예시: { "kind": "sqCircle", "steps": [1, 2, 3], "ratio": 2, "tableRows": [["사각형의 수(개)", 1, 2, 3, 4, "……"], ["원의 수(개)", 2, 4, "㉠", "㉡", "……"]] }
 */
function drawShapeArrAndTablew509(input) {
  const kind = input.kind || 'sqCircle';
  const steps = input.steps || [1, 2, 3];
  const ratio = input.ratio || 2;
  const tableRows = input.tableRows || null;
  const W = 330;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  let svgParts = [];
  let curY = 12;

  if (kind === 'sqCircle') {
    const sqS = 22;
    const r = Math.min(7, Math.floor(sqS / (2 * ratio)) + 1);
    const stepWidths = steps.map(s => s * sqS);
    const arrowW = 18;
    const totalW = stepWidths.reduce((a, b) => a + b, 0) + (steps.length - 1) * arrowW;
    let curX = Math.max(10, Math.floor((W - totalW) / 2));
    const sqY = curY;
    const cirY = sqY + sqS + r + 2;

    steps.forEach((s, idx) => {
      for (let i = 0; i < s; i++) {
        const x = curX + i * sqS;
        svgParts.push(`<rect x="${x}" y="${sqY}" width="${sqS}" height="${sqS}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`);
        for (let c = 0; c < ratio; c++) {
          const cx = x + (sqS / ratio) * (c + 0.5);
          svgParts.push(`<circle cx="${cx.toFixed(1)}" cy="${cirY}" r="${r - 0.8}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.4"/>`);
        }
      }
      curX += s * sqS;
      if (idx < steps.length - 1) {
        const ax = curX + arrowW / 2;
        const ay = sqY + sqS / 2 + 4;
        svgParts.push(`<path d="M ${ax - 5} ${ay} L ${ax + 3} ${ay} M ${ax} ${ay - 4} L ${ax + 4} ${ay} L ${ax} ${ay + 4}" stroke="#ED764B" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
        curX += arrowW;
      }
    });
    curY = cirY + r + 14;
  } else if (kind === 'triSq') {
    const sqW = 13, sqH = 18, triH = 15;
    const stepWidths = steps.map(s => s * ratio * sqW);
    const arrowW = 16;
    const totalW = stepWidths.reduce((a, b) => a + b, 0) + (steps.length - 1) * arrowW;
    let curX = Math.max(8, Math.floor((W - totalW) / 2));
    const triTopY = curY;
    const sqTopY = triTopY + triH;

    steps.forEach((s, idx) => {
      for (let t = 0; t < s; t++) {
        const tx = curX + t * ratio * sqW;
        const tw = ratio * sqW;
        svgParts.push(`<polygon points="${tx},${sqTopY} ${tx + tw / 2},${triTopY} ${tx + tw},${sqTopY}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.4"/>`);
        for (let q = 0; q < ratio; q++) {
          const qx = tx + q * sqW;
          svgParts.push(`<rect x="${qx}" y="${sqTopY}" width="${sqW}" height="${sqH}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>`);
        }
      }
      curX += s * ratio * sqW;
      if (idx < steps.length - 1) {
        const ax = curX + arrowW / 2;
        const ay = triTopY + (triH + sqH) / 2;
        svgParts.push(`<path d="M ${ax - 4} ${ay} L ${ax + 3} ${ay} M ${ax} ${ay - 3.5} L ${ax + 3.5} ${ay} L ${ax} ${ay + 3.5}" stroke="#ED764B" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
        curX += arrowW;
      }
    });
    curY = sqTopY + sqH + 12;
  }

  if (tableRows && tableRows.length === 2) {
    const cols = tableRows[0].length;
    const headW = 112;
    const cellW = Math.floor((W - 16 - headW) / (cols - 1));
    const tableW = headW + cellW * (cols - 1);
    const startX = Math.floor((W - tableW) / 2);
    const rowH = 30;

    for (let r = 0; r < 2; r++) {
      const y = curY + r * rowH;
      for (let c = 0; c < cols; c++) {
        const x = c === 0 ? startX : startX + headW + (c - 1) * cellW;
        const cw = c === 0 ? headW : cellW;
        const fill = c === 0 ? '#D9F0E9' : '#FFFFFF';
        svgParts.push(`<rect x="${x}" y="${y}" width="${cw}" height="${rowH}" fill="${fill}" stroke="#176E5C" stroke-width="1.4"/>`);
        const val = String(tableRows[r][c]);
        const cx = x + cw / 2;
        const cy = y + rowH / 2 + 5;
        if (val === '□' || val === '㉠' || val === '㉡' || val === '㉢' || val === '㉣') {
          svgParts.push(`<rect x="${cx - 11}" y="${y + 4}" width="22" height="22" rx="3" fill="#FFFFFF" stroke="#E2553A" stroke-width="1.6"/>`);
          if (val !== '□') {
            svgParts.push(`<text x="${cx}" y="${cy}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">${esc(val)}</text>`);
          }
        } else {
          svgParts.push(`<text x="${cx}" y="${cy}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${esc(val)}</text>`);
        }
      }
    }
    curY += rowH * 2 + 10;
  }

  const H = Math.max(60, curY);
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svgParts.join('')}</svg>`;
}

/**
 * drawMatchstickTowerw509(input) : 성냥개비로 만든 다각형 탑(1층, 2층 등)을 순서대로 그린다.
 * 필드:
 *   sides: 다각형의 변의 수 (3, 4, 5, 6 중 하나, 기본 4)
 *   floors: 층 수 배열 (기본 [1, 2])
 * 예시: { "sides": 4, "floors": [1, 2] }
 */
function drawMatchstickTowerw509(input) {
  const sides = input.sides || 4;
  const floors = input.floors || [1, 2];
  const W = 310, H = 135;
  let svg = [];

  function matchstick(x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    const hx = x1 + dx * 0.85, hy = y1 + dy * 0.85;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#D9F0E9" stroke-width="5" stroke-linecap="round"/>` +
           `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#176E5C" stroke-width="1.6" stroke-linecap="round"/>` +
           `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="3.2" fill="#E2553A"/>`;
  }

  function polyPoints(cx, cy, R, n, rotDeg) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = ((rotDeg + (360 / n) * i) * Math.PI) / 180;
      pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
    }
    return pts;
  }

  const centers = [85, 225];
  const cy = 54;
  const baseR = 36;
  const baseRot = sides === 4 ? 45 : sides === 3 ? -90 : -90;

  floors.forEach((fl, idx) => {
    const cx = centers[idx];
    for (let f = 0; f < fl; f++) {
      const rot = baseRot + f * (180 / sides);
      const r = baseR - f * 2;
      const pts = polyPoints(cx, cy, r, sides, rot);
      for (let i = 0; i < sides; i++) {
        const p1 = pts[i], p2 = pts[(i + 1) % sides];
        svg.push(matchstick(p1[0], p1[1], p2[0], p2[1]));
      }
    }
    svg.push(`<text x="${cx}" y="118" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${fl}층</text>`);
  });

  svg.push(`<path d="M 145 54 L 163 54 M 158 49 L 164 54 L 158 59" stroke="#ED764B" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);

  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg.join('')}</svg>`;
}

const NEW_TOOLS = {
  drawShapeArrAndTablew509: function (input) { return drawShapeArrAndTablew509(input); },
  drawMatchstickTowerw509: function (input) { return drawMatchstickTowerw509(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2, 3, 4, 5, 6) - 3단계
  T.push({
    id: 'w50901',
    name: '구체물 상황과 대응 관계 식 모두 찾기',
    pages: [1, 2, 3, 4, 5, 6],
    level: 3,
    gen(R) {
      const scenes = [
        { kind: '접시', item1: '접시', unit1: '개', item2: '사과', unit2: '개', color: '빨강' },
        { kind: '접시', item1: '접시', unit1: '개', item2: '귤', unit2: '개', color: '주황' },
        { kind: '바구니', item1: '바구니', unit1: '개', item2: '딸기', unit2: '개', color: '빨강' },
        { kind: '꽃', item1: '꽃', unit1: '송이', item2: '꽃잎', unit2: '장', color: '분홍' },
        { kind: '책상', item1: '책상', unit1: '개', item2: '의자', unit2: '개', color: '노랑' },
        { kind: '원탁', item1: '탁자', unit1: '개', item2: '의자', unit2: '개', color: '초록' }
      ];
      const sc = R.pick(scenes);
      // The shared flower renderer always draws six petals. Keep the stated
      // per-flower count aligned with that picture.
      const k = sc.kind === '꽃' ? 6 : R.int(2, 6);
      const count = R.int(2, 5);
      const symPairs = [['△', '☆'], ['◎', '☆'], ['○', '☆'], ['◎', '▽'], ['△', '○']];
      const [s1, s2] = R.pick(symPairs);

      const good1 = [`${s1} × ${k} = ${s2}`, `${s2} ÷ ${k} = ${s1}`];
      const bad1 = [`${s2} × ${k} = ${s1}`, `${s1} + ${k} = ${s2}`, `${s2} − ${k} = ${s1}`, `${s1} ÷ ${k} = ${s2}`, `${s1} − ${k} = ${s2}`];
      const all4 = R.sample([...good1, ...R.sample(bad1, 2)], 4);
      const marks4 = ['가', '나', '다', '라'];
      const boxLines = all4.map((t, i) => `${marks4[i]}. ${t}`);
      const ansStr = all4.map((t, i) => good1.includes(t) ? marks4[i] : '').filter(Boolean).join(', ');
      const wrongs = [];
      for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) { const t = `${marks4[a]}, ${marks4[b]}`; if (t !== ansStr) wrongs.push(t); }
      const ch = H.choices(R, ansStr, wrongs);

      const question = `${sc.item1} 한 ${sc.unit1}에 ${sc.item2}${H.josa(sc.item2, '이가')} $${k}$${sc.unit2}씩 있습니다. ${sc.item1}의 수를 ${s1}, ${sc.item2}의 수를 ${s2}${(H.josa(s2, '이가') === '이' ? '이라' : '라')}고 할 때, 두 양 사이의 대응 관계를 식으로 바르게 나타낸 것을 모두 고르세요.`;
      const figure = {
        tool: 'drawCorrespItemsE162H',
        input: {
          mode: 'rowItems',
          kind: sc.kind,
          count: count,
          subCount: k,
          color: sc.color,
          boxLines: boxLines
        }
      };
      const solution = `${sc.item2}의 수(${s2})는 ${sc.item1}의 수(${s1})의 $${k}$배이므로 $${s1} \\times ${k} = ${s2}$ 또는 $${s2} \\div ${k} = ${s1}$로 나타낼 수 있다. 따라서 바르게 나타낸 것은 ${ansStr}이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 2 (문항 7, 8) - 3단계
  T.push({
    id: 'w50902',
    name: '대응 관계 식에 알맞은 상황 고르기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const names = R.sample(['지우', '현준', '선우', '서영', '민준', '하은', '도윤', '서연', '시우', '지아'], 5);
      const symPairs = [['△', '◎'], ['△', '○'], ['☆', '△'], ['☆', '○']];
      const [s1, s2] = R.pick(symPairs);
      const isMult = R.int(0, 1) === 1;
      const k = R.int(2, 7);

      let topBox, correctStmt, wrongStmts;
      if (isMult) {
        topBox = `${s1} × ${k} = ${s2}`;
        const ctx = R.pick([
          { a: '공책 묶음의 수', b: '공책의 수', u: '권' },
          { a: '상자의 수', b: '구슬의 수', u: '개' },
          { a: '꽃병의 수', b: '꽃의 수', u: '송이' },
          { a: '모둠의 수', b: '학생의 수', u: '명' }
        ]);
        correctStmt = `${ctx.b}(${s2})는 ${ctx.a}(${s1})의 ${k}배입니다.`;
        wrongStmts = [
          `동화책의 수(${s2})는 과학책의 수(${s1})보다 ${k}권 많습니다.`,
          `동생의 나이(${s2})는 형의 나이(${s1})보다 ${k}살 적습니다.`,
          `${ctx.a}(${s1})는 ${ctx.b}(${s2})의 ${k}배입니다.`,
          `사과의 수(${s2})와 배의 수(${s1})의 합은 ${k}개입니다.`
        ];
      } else {
        const isAdd = R.int(0, 1) === 1;
        topBox = isAdd ? `${s1} + ${k} = ${s2}` : `${s1} − ${k} = ${s2}`;
        if (!isAdd) {
          correctStmt = `동생의 나이(${s2})는 형의 나이(${s1})보다 ${k}살 더 적습니다.`;
          wrongStmts = [
            `사과의 수(${s2})는 배의 수(${s1})보다 ${k}개 많습니다.`,
            `공책의 수(${s2})는 필통의 수(${s1})의 ${k}배입니다.`,
            `형의 나이(${s1})는 동생의 나이(${s2})보다 ${k}살 더 적습니다.`,
            `연필의 수(${s2})는 지우개의 수(${s1})를 ${k}${H.josa(k, '으로')} 나눈 몫입니다.`
          ];
        } else {
          correctStmt = `사과의 수(${s2})는 배의 수(${s1})보다 ${k}개 더 많습니다.`;
          wrongStmts = [
            `동생의 나이(${s2})는 형의 나이(${s1})보다 ${k}살 더 적습니다.`,
            `공책의 수(${s2})는 필통의 수(${s1})의 ${k}배입니다.`,
            `배의 수(${s1})는 사과의 수(${s2})보다 ${k}개 더 많습니다.`,
            `구슬의 수(${s2})는 상자의 수(${s1})를 ${k}${H.josa(k, '으로')} 나눈 몫입니다.`
          ];
        }
      }

      const idxAns = R.int(0, 4);
      const lines = [];
      let wIdx = 0;
      for (let i = 0; i < 5; i++) {
        const st = i === idxAns ? correctStmt : wrongStmts[wIdx++];
        lines.push(`• ${names[i]}: ${st}`);
      }

      const ch = H.choices(R, names[idxAns], names.filter((_, i) => i !== idxAns));
      const question = `대응 관계를 나타낸 식을 보고, 식에 알맞은 상황을 만든 사람을 고르세요.\n\n${lines.join('\n')}`;
      const figure = {
        tool: 'drawCorrespDiagramE162H',
        input: {
          mode: 'box',
          topBox: topBox,
          lines: []
        }
      };
      const solution = `주어진 식 $${topBox.replace('×', '\\times').replace('−', '-')}$에 알맞은 상황을 말한 사람은 ${names[idxAns]}이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 3 (문항 9, 10) - 2단계
  T.push({
    id: 'w50903',
    name: '그림에서 서로 대응하는 두 양 찾기',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const items = [
        { kind: '꽃', main: '꽃의 수', sub: '꽃잎의 수', w1: '꽃잎의 색', w2: '줄기의 모양', w3: '꽃의 크기', w4: '잎의 모양', color: '분홍', subCount: 5 },
        { kind: '바구니', main: '바구니의 수', sub: '과일의 수', w1: '바구니의 색', w2: '바구니의 모양', w3: '과일의 맛', w4: '바구니의 크기', color: '주황', subCount: 4 },
        { kind: '접시', main: '접시의 수', sub: '사탕의 수', w1: '접시의 색', w2: '접시의 모양', w3: '사탕의 맛', w4: '접시의 두께', color: '파랑', subCount: 3 },
        { kind: '책상', main: '책상의 수', sub: '의자의 수', w1: '책상의 색', w2: '책상의 모양', w3: '의자의 무게', w4: '책상의 재질', color: '노랑', subCount: 2 },
        { kind: '원탁', main: '탁자의 수', sub: '의자의 수', w1: '탁자의 색', w2: '탁자의 모양', w3: '의자의 높이', w4: '탁자의 크기', color: '초록', subCount: 4 }
      ];
      const it = Object.assign({}, R.pick(items), { color: R.pick(['분홍', '주황', '파랑', '노랑', '초록', '보라']) });
      const count = R.int(2, 5);
      const correct = `${it.main}와 ${it.sub}`;
      const wrongs = [
        `${it.main}와 ${it.w1}`,
        `${it.main}와 ${it.w2}`,
        `${it.w1}과 ${it.w3}`,
        `${it.w2}과 ${it.w4}`
      ];
      const ch = H.choices(R, correct, wrongs);

      const question = `그림에서 서로 대응하는 두 양끼리 바르게 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawCorrespItemsE162H',
        input: {
          mode: 'rowItems',
          kind: it.kind,
          count: count,
          subCount: it.subCount,
          color: it.color
        }
      };
      const solution = `${it.main}가 $1$개씩 늘어날 때마다 ${it.sub}가 $${it.subCount}$개씩 늘어나므로 서로 대응하는 두 양은 ${correct}이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 4 (문항 11, 12) - 3단계
  T.push({
    id: 'w50904',
    name: '다각형과 변의 수 표에서 대응 관계 설명 고르기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const polys = [
        { name: '삼각형', k: 3 },
        { name: '사각형', k: 4 },
        { name: '오각형', k: 5 },
        { name: '육각형', k: 6 },
        { name: '칠각형', k: 7 },
        { name: '팔각형', k: 8 },
        { name: '구각형', k: 9 },
        { name: '십각형', k: 10 }
      ];
      const p = R.pick(polys);
      const modeType = R.int(0, 1);
      const st = R.int(1, 3);
      const ns = [0, 1, 2, 3, 4].map(i => st + i);

      const rows = [
        [`${p.name}의 수(개)`, ...ns],
        ['변의 수(개)', ...ns.map(n => n * p.k)]
      ];

      let correct, wrongs;
      if (modeType === 0) {
        correct = `${p.name}의 변의 수는 ${p.name}의 수의 $${p.k}$배입니다.`;
        wrongs = [
          `${p.name}의 변의 수는 ${p.name}의 수보다 $${p.k - 1}$ 큽니다.`,
          `${p.name}의 변의 수는 ${p.name}의 수를 $${p.k}$${H.josa(p.k, '으로')} 나눈 몫입니다.`,
          `${p.name}의 수는 ${p.name}의 변의 수의 $${p.k}$배입니다.`,
          `${p.name}의 변의 수는 ${p.name}의 수보다 $${p.k}$ 작습니다.`
        ];
      } else {
        correct = `${p.name}의 변의 수를 $${p.k}$${H.josa(p.k, '으로')} 나누면 ${p.name}의 수와 같습니다.`;
        wrongs = [
          `${p.name}의 변의 수에 $${p.k}$${H.josa(p.k, '을를')} 곱하면 ${p.name}의 수와 같습니다.`,
          `${p.name}의 변의 수에서 $${p.k}$${H.josa(p.k, '을를')} 빼면 ${p.name}의 수와 같습니다.`,
          `${p.name}의 수를 $${p.k}$${H.josa(p.k, '으로')} 나누면 ${p.name}의 변의 수와 같습니다.`,
          `${p.name}의 수에 $${p.k - 1}$${H.josa(p.k - 1, '을를')} 더하면 ${p.name}의 변의 수와 같습니다.`
        ];
      }

      const ch = H.choices(R, correct, wrongs);
      const question = `${p.name}의 수와 ${p.name}의 변의 수 사이의 대응 관계를 나타낸 표입니다. 두 양 사이의 대응 관계를 바르게 설명한 것을 고르세요.`;
      const figure = {
        tool: 'drawCorrespTableE162H',
        input: {
          mode: 'hTable',
          rows: rows
        }
      };
      const solution = `${p.name} $1$개의 변은 $${p.k}$개이므로 ${p.name}의 변의 수는 ${p.name}의 수의 $${p.k}$배이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 5 (문항 13, 14) - 2단계
  T.push({
    id: 'w50905',
    name: '생활 속 두 양 사이의 배수 대응 관계 구하기',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const items = [
        { a: '케이크', ua: '개', b: '달걀', ub: '개' },
        { a: '빵', ua: '개', b: '달걀', ub: '개' },
        { a: '피자', ua: '판', b: '치즈', ub: '장' },
        { a: '김밥', ua: '줄', b: '단무지', ub: '개' },
        { a: '샌드위치', ua: '개', b: '식빵', ub: '장' },
        { a: '화분', ua: '개', b: '꽃씨', ub: '개' },
        { a: '상자', ua: '개', b: '사과', ub: '개' }
      ];
      const it = R.pick(items);
      const k = R.int(2, 9);

      const question = `${it.a} $1$${it.ua}를 만드는 데 ${it.b}${H.josa(it.b, '이가')} $${k}$${it.ub} 필요합니다. ${it.a}의 수와 ${it.b}의 수 사이의 대응 관계를 알아보려고 합니다. □ 안에 알맞은 수를 쓰세요.`;
      const figure = {
        tool: 'drawCorrespDiagramE162H',
        input: {
          mode: 'box',
          lines: [`${it.b}의 수는 ${it.a}의 수의 [□]배입니다.`]
        }
      };
      const solution = `${it.a} $1$${it.ua}마다 ${it.b}${H.josa(it.b, '이가')} $${k}$${it.ub}씩 필요하므로 ${it.b}의 수는 ${it.a}의 수의 $${k}$배이다.`;

      return { question, figure, answer: k, solution };
    }
  });

  // 묶음 6 (문항 15, 16) - 3단계
  T.push({
    id: 'w50906',
    name: '도형의 배열을 보고 대응 관계 표 완성하기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const sh = { s2: '원' };
      const k = R.int(2, 7);
      const mode = R.int(0, 3);
      const blanks = [[2, 3], [0, 1, 2, 3], [0, 1], [1, 3]][mode];
      const marks = ['㉠', '㉡', '㉢', '㉣'];
      const vals = [1, 2, 3, 4].map(n => n * k);
      const row2 = vals.map((v, i) => blanks.includes(i) ? marks[blanks.indexOf(i)] : v);
      const tableRows = [['사각형의 수(개)', 1, 2, 3, 4, '……'], [`${sh.s2}의 수(개)`, ...row2, '……']];
      const fmt = (arr) => blanks.map((b, i) => `${marks[i]} $${arr[b]}$`).join(', ');
      const correct = fmt(vals);
      const bl = blanks.length;
      const alt = (f) => fmt(vals.map((v, i) => f(v, i)));
      const wrongs = [
        alt((v, i) => v + 1),
        alt((v, i) => v - 1),
        alt((v, i) => (i + 1)),
        alt((v, i) => (i + 1) + k),
        alt((v, i) => v + k),
        alt((v, i) => v - k + (i === 3 ? 1 : 0)),
        alt((v, i) => (i === 3 ? v + 1 : v)),
        alt((v, i) => (i === 2 ? v + 1 : v))
      ];
      const qText = bl === 2 ? `도형의 배열을 보고 사각형의 수와 ${sh.s2}의 수 사이의 대응 관계를 표로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.` : `사각형의 수와 ${sh.s2}의 수 사이의 대응 관계를 표로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;

      const ch = H.choices(R, correct, wrongs);
      const figure = {
        tool: 'drawShapeArrAndTablew509',
        input: {
          kind: 'sqCircle',
          steps: [1, 2, 3],
          ratio: k,
          tableRows: tableRows
        }
      };
      const solution = `사각형이 $1$개 늘어날 때마다 ${sh.s2}은 $${k}$개씩 늘어나므로 ${sh.s2}의 수는 사각형의 수의 $${k}$배이다. 따라서 빈칸에 알맞은 수는 ${correct}이다.`;

      return { question: qText, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 7 (문항 17) - 3단계
  T.push({
    id: 'w50907',
    name: '도형의 배열에서 사각형과 삼각형의 나눗셈 대응 관계',
    pages: [17],
    level: 3,
    gen(R) {
      const k = R.int(2, 7);
      const mode = R.int(0, 1);
      const stepOpts = [[1, 2], [2, 3], [1, 2, 3], [1, 3]].filter(st => st.reduce((x, y) => x + y, 0) * k * 13 + (st.length - 1) * 16 <= 300);
      const stepsPick = R.pick(stepOpts);
      let lineText;
      if (mode === 0) {
        lineText = '사각형의 수는 삼각형의 수의 [□]배입니다.';
      } else {
        lineText = '삼각형의 수를 [□]배 하면 사각형의 수와 같습니다.';
      }

      const question = `도형의 배열을 보고 사각형의 수와 삼각형의 수 사이의 대응 관계를 알아보려고 합니다. □ 안에 알맞은 수를 쓰세요.`;
      const figure = {
        tool: 'drawShapeArrAndTablew509',
        input: {
          kind: 'triSq',
          steps: stepsPick,
          ratio: k
        }
      };
      const solution = `삼각형 $1$개마다 사각형이 $${k}$개씩 있으므로 사각형의 수는 삼각형의 수의 $${k}$배이다. 따라서 □ 안에 알맞은 수는 $${k}$이다.`;

      return {
        question: question + `\n\n• ${lineText.replace('[□]', '□')}`,
        figure,
        answer: k,
        solution
      };
    }
  });

  // 묶음 8 (문항 18) - 2단계
  T.push({
    id: 'w50908',
    name: '도형 배열에서 두 도형 수의 차 구하기',
    pages: [18],
    level: 2,
    gen(R) {
      const diff = R.int(1, 8);
      const isLess = R.int(0, 1) === 1;
      const steps = [1, 2, 3, 4];

      let kind, s1, s2, lineStr;
      if (diff === 1) {
        kind = 'colPair';
        s1 = '노란 사각형';
        s2 = '분홍 사각형';
      } else {
        kind = 'overlapDiamonds';
        s1 = '사각형';
        s2 = '꼭짓점 묶음';
      }

      const pairs = [
        ['사각형', '원'],
        ['파란 타일', '초록 타일'],
        ['흰 바둑돌', '검은 바둑돌'],
        ['의자', '탁자']
      ];
      const [nameA, nameB] = R.pick(pairs);
      const startA = R.int(1, 4);
      const rows = [
        [`${nameA}의 수(개)`, startA, startA + 1, startA + 2, startA + 3],
        [`${nameB}의 수(개)`, startA + diff, startA + 1 + diff, startA + 2 + diff, startA + 3 + diff]
      ];

      if (isLess) {
        lineStr = `${nameA}의 수는 ${nameB}의 수보다 [□]만큼 더 작습니다.`;
      } else {
        lineStr = `${nameB}의 수는 ${nameA}의 수보다 [□]만큼 더 큽니다.`;
      }

      const question = `표를 보고 ${nameA}의 수와 ${nameB}의 수 사이의 대응 관계를 알아보려고 합니다. □ 안에 알맞은 수를 쓰세요.`;
      const figure = {
        tool: 'drawCorrespTableE162H',
        input: {
          mode: 'hTable',
          rows: rows,
          boxLines: [lineStr]
        }
      };
      const solution = `${nameA}의 수는 ${nameB}의 수보다 항상 $${diff}$만큼 더 작으므로 □ 안에 알맞은 수는 $${diff}$이다.`;

      return { question, figure, answer: diff, solution };
    }
  });

  // 묶음 9 (문항 19, 20) - 2단계
  T.push({
    id: 'w50909',
    name: '다각형의 수와 변의 수 사이의 대응 관계 식 고르기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const polys = [
        { name: '삼각형', k: 3 },
        { name: '사각형', k: 4 },
        { name: '오각형', k: 5 },
        { name: '육각형', k: 6 },
        { name: '칠각형', k: 7 },
        { name: '팔각형', k: 8 },
        { name: '구각형', k: 9 },
        { name: '십각형', k: 10 },
        { name: '십일각형', k: 11 },
        { name: '십이각형', k: 12 },
        { name: '십오각형', k: 15 }
      ];
      const p = R.pick(polys);
      const rev = R.int(0, 1) === 1;

      let correct, wrongs;
      if (!rev) {
        correct = `(${p.name}의 수) $\\times ${p.k} =$ (변의 수)`;
        wrongs = [
          `(${p.name}의 수) $\\div ${p.k} =$ (변의 수)`,
          `(${p.name}의 수) $+ ${p.k} =$ (변의 수)`,
          `(${p.name}의 수) $- ${p.k} =$ (변의 수)`,
          `(변의 수) $\\times ${p.k} =$ (${p.name}의 수)`
        ];
      } else {
        correct = `(변의 수) $\\div ${p.k} =$ (${p.name}의 수)`;
        wrongs = [
          `(변의 수) $\\times ${p.k} =$ (${p.name}의 수)`,
          `(변의 수) $+ ${p.k} =$ (${p.name}의 수)`,
          `(변의 수) $- ${p.k} =$ (${p.name}의 수)`,
          `(${p.name}의 수) $\\div ${p.k} =$ (변의 수)`
        ];
      }

      const ch = H.choices(R, correct, wrongs);
      const question = `${p.name}의 수와 변의 수 사이의 대응 관계를 알아보려고 합니다. ${p.name}의 수와 변의 수 사이의 대응 관계를 바르게 나타낸 것을 고르세요.`;
      const solution = `${p.name} $1$개의 변의 수는 $${p.k}$개이므로 ${correct}이다.`;

      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 10 (문항 21, 22) - 4단계
  T.push({
    id: 'w50910',
    name: '저금 금액 대응표에서 빈칸에 알맞은 수 찾기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const pairs = [
        { p1: '형', p2: '동생', unit: '주일', init: 2000, step: 1000 },
        { p1: '형', p2: '동생', unit: '일', init: 500, step: 200 },
        { p1: '언니', p2: '동생', unit: '주일', init: 3000, step: 1000 },
        { p1: '오빠', p2: '여동생', unit: '일', init: 1000, step: 500 },
        { p1: '누나', p2: '남동생', unit: '주일', init: 1500, step: 500 },
        { p1: '형', p2: '동생', unit: '일', init: 800, step: 300 }
      ];
      const pr = Object.assign({}, R.pick(pairs), { init: R.pick([500, 800, 1000, 1500, 2000, 2500, 3000]), step: R.pick([100, 200, 300, 500, 1000]) });
      const timeLabel = pr.unit === '주일' ? '1주일에' : '매일';
      const nextLabel = pr.unit === '주일' ? '다음 주부터' : '다음 날부터';

      const a3 = pr.init + 3 * pr.step;
      const a4 = pr.init + 4 * pr.step;
      const b2 = 2 * pr.step;
      const b3 = 3 * pr.step;
      const b4 = 4 * pr.step;

      const rows = [
        ['저금 시작', pr.init, 0],
        [`1${pr.unit} 후`, pr.init + pr.step, pr.step],
        [`2${pr.unit} 후`, pr.init + 2 * pr.step, '㉢'],
        [`3${pr.unit} 후`, '㉠', '㉣'],
        [`4${pr.unit} 후`, '㉡', '㉤'],
        ['⋮', '⋮', '⋮']
      ];

      const askType = R.int(0, 1);
      let question, correct, wrongs, solution;
      if (askType === 0) {
        question = `${pr.p1}${H.josa(pr.p1, '과와')} ${pr.p2}이 저금을 하려고 합니다. ${pr.p1}${H.josa(pr.p1, '은는')} 가지고 있던 $${pr.init}$원을 먼저 저금통에 넣었고, 두 사람은 ${nextLabel} ${timeLabel} $${pr.step}$원씩 저금을 하기로 했습니다. 표의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        correct = `㉠ $${a3}$, ㉡ $${a4}$, ㉢ $${b2}$`;
        wrongs = [
          `㉠ $${a3}$, ㉡ $${a4}$, ㉢ $${b3}$`,
          `㉠ $${a3 - pr.step}$, ㉡ $${a3}$, ㉢ $${b2}$`,
          `㉠ $${a4}$, ㉡ $${a4 + pr.step}$, ㉢ $${b2}$`,
          `㉠ $${a3}$, ㉡ $${a4 + pr.step}$, ㉢ $${b2 - pr.step}$`,
          `㉠ $${b3}$, ㉡ $${b4}$, ㉢ $${a3}$`
        ];
        solution = `${pr.p1}${H.josa(pr.p1, '이가')} 모은 돈은 ${pr.p2}${H.josa(pr.p2, '이가')} 모은 돈보다 항상 $${pr.init}$원 더 많고 ${timeLabel} $${pr.step}$원씩 늘어난다. 따라서 ㉠은 $${a3}$, ㉡은 $${a4}$, ㉢은 $${b2}$이다.`;
      } else {
        question = `${pr.p1}${H.josa(pr.p1, '과와')} ${pr.p2}이 저금을 하려고 합니다. ${pr.p1}${H.josa(pr.p1, '은는')} 가지고 있던 $${pr.init}$원을 먼저 저금통에 넣었고, 두 사람은 ${nextLabel} ${timeLabel} $${pr.step}$원씩 저금을 하기로 했습니다. 표의 ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        correct = `㉢ $${b2}$, ㉣ $${b3}$, ㉤ $${b4}$`;
        wrongs = [
          `㉢ $${b2}$, ㉣ $${b3}$, ㉤ $${b4 + pr.step}$`,
          `㉢ $${pr.step}$, ㉣ $${b2}$, ㉤ $${b3}$`,
          `㉢ $${b3}$, ㉣ $${b4}$, ㉤ $${b4 + pr.step}$`,
          `㉢ $${b2 + pr.init}$, ㉣ $${b3 + pr.init}$, ㉤ $${b4 + pr.init}$`,
          `㉢ $${b2}$, ㉣ $${b3 + pr.step}$, ㉤ $${b4}$`
        ];
        solution = `${pr.p2}은 ${timeLabel} $${pr.step}$원씩 저금하므로 ㉢은 $${b2}$, ㉣은 $${b3}$, ㉤은 $${b4}$이다.`;
      }

      const ch = H.choices(R, correct, wrongs);
      const figure = {
        tool: 'drawCorrespTableE162H',
        input: {
          mode: 'vTable',
          headers: ['', `${pr.p1}이 모은 돈\n(원)`, `${pr.p2}이 모은 돈\n(원)`],
          rows: rows
        }
      };

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 11 (문항 23, 24, 25, 26) - 4단계
  T.push({
    id: 'w50911',
    name: '두 양 사이의 대응 관계를 잘못 설명한 사람 찾기',
    pages: [23, 24, 25, 26],
    level: 4,
    gen(R) {
      const names = R.sample(['예지', '우빈', '준영', '현지', '소라', '연서', '하늘', '태경', '민서', '도현'], 5);
      const scenarios = [
        { a: '학생', ua: '명', b: '공책', ub: '권', k: R.int(2, 6) },
        { a: '상자', ua: '개', b: '공깃돌', ub: '개', k: R.int(5, 9) },
        { a: '사람', ua: '명', b: '귤', ub: '개', k: R.int(3, 7) },
        { a: '봉지', ua: '개', b: '사탕', ub: '개', k: R.int(4, 8) },
        { a: '바구니', ua: '개', b: '사과', ub: '개', k: R.int(3, 6) }
      ];
      const sc = R.pick(scenarios);
      const k = sc.k;
      const nTest = R.int(4, 9);

      const wrongIdx = R.int(0, 4);
      const wrongType = R.int(0, 1);
      let wrongStmt;
      if (wrongType === 0) {
        wrongStmt = `◇ × ${k} = ☆에서 ◇는 ${sc.b}의 수, ☆은 ${sc.a}의 수야.`;
      } else {
        wrongStmt = `${sc.b}의 수를 ●, ${sc.a}의 수를 ◆라 하면 ◆ ÷ ${k} = ●이야.`;
      }

      const rightPool = [
        `${sc.a}의 수를 ○, ${sc.b}의 수를 △라 하면 △ ÷ ${k} = ○야.`,
        `${sc.a} ${nTest}${sc.ua}에게 필요한 ${sc.b}는 ${nTest * k}${sc.ub}야.`,
        `◇ × ${k} = ▽에서 ◇는 ${sc.a}의 수야.`,
        `${sc.a}의 수를 알면 ${sc.b}의 수도 알 수 있어.`,
        `${sc.b}의 수는 ${sc.a}의 수에 따라 변해.`
      ];

      const lines = [];
      let rIdx = 0;
      for (let i = 0; i < 5; i++) {
        const st = i === wrongIdx ? wrongStmt : rightPool[rIdx++];
        lines.push(`• ${names[i]}: ${st}`);
      }

      const ch = H.choices(R, names[wrongIdx], names.filter((_, i) => i !== wrongIdx));
      const question = `${sc.a} $1$${sc.ua}당 ${sc.b}${H.josa(sc.b, '이가')} $${k}$${sc.ub}씩 있습니다. ${sc.a}의 수와 ${sc.b}의 수 사이의 대응 관계를 잘못 설명한 사람을 고르세요.\n\n${lines.join('\n')}`;
      const solution = `${sc.b}의 수는 ${sc.a}의 수에 $${k}$${H.josa(k, '을를')} 곱한 값과 같으므로, 두 기호를 바꾸어 잘못 설명한 사람은 ${names[wrongIdx]}이다.`;

      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 12, 14 (문항 27, 28, 33, 34) - 3단계
  T.push({
    id: 'w50912',
    name: '표를 보고 두 양 사이의 대응 관계 식 찾기',
    pages: [27, 28, 33, 34],
    level: 3,
    gen(R) {
      const items = [
        { a: '개미', ua: '마리', b: '다리', ub: '개', k: 6 },
        { a: '거미', ua: '마리', b: '다리', ub: '개', k: 8 },
        { a: '잠자리', ua: '마리', b: '날개', ub: '장', k: 4 },
        { a: '트럭', ua: '대', b: '바퀴', ub: '개', k: 12 },
        { a: '자동차', ua: '대', b: '바퀴', ub: '개', k: 4 },
        { a: '자전거', ua: '대', b: '바퀴', ub: '개', k: 2 },
        { a: '문어', ua: '마리', b: '다리', ub: '개', k: 8 }
      ];
      const it = R.pick(items);
      const k = it.k;
      const xs = R.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 5).sort((a, b) => a - b);
      const x0 = xs[0];
      const diff = x0 * k - x0;

      const symPairs = [['△', '○'], ['◎', '△'], ['☆', '○']];
      const [s1, s2] = R.pick(symPairs);
      const isDivAns = R.int(0, 1) === 1;

      const rows = [
        [`${it.a}의 수(${it.ua})`, ...xs],
        [`${it.b}의 수(${it.ub})`, ...xs.map(x => x * k)]
      ];

      let correct, wrongs;
      if (!isDivAns) {
        correct = `$${s1} \\times ${k} = ${s2}$`;
        wrongs = [
          `$${s1} + ${diff} = ${s2}$`,
          `$${s2} + ${diff} = ${s1}$`,
          `$${s2} \\times ${k} = ${s1}$`,
          `$${s1} \\div ${k} = ${s2}$`
        ];
      } else {
        correct = `$${s2} \\div ${k} = ${s1}$`;
        wrongs = [
          `$${s1} + ${diff} = ${s2}$`,
          `$${s2} + ${diff} = ${s1}$`,
          `$${s2} \\times ${k} = ${s1}$`,
          `$${s1} \\div ${k} = ${s2}$`
        ];
      }

      const ch = H.choices(R, correct, wrongs);
      const question = `표를 보고 ${it.a}의 수를 ${s1}, ${it.a} ${it.b}의 수를 ${s2}${(H.josa(s2, '이가') === '이' ? '이라' : '라')}고 할 때 두 양 사이의 대응 관계를 식으로 바르게 나타낸 것을 고르세요.`;
      const figure = {
        tool: 'drawCorrespTableE162H',
        input: {
          mode: 'hTable',
          rows: rows
        }
      };
      const solution = `${it.b}의 수(${s2})는 ${it.a}의 수(${s1})의 $${k}$배이므로 ${correct}로 나타낼 수 있다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 13-1 (문항 29, 30, 31) - 3단계
  T.push({
    id: 'w50913',
    name: '두 사람의 나이 대응표 완성하기',
    pages: [29, 30, 31],
    level: 3,
    gen(R) {
      const pairs = [
        ['오빠', '선아'],
        ['진규', '동생'],
        ['언니', '민지'],
        ['형', '준호'],
        ['누나', '태민']
      ];
      const [p1, p2] = R.pick(pairs);
      const start1 = R.int(10, 15);
      const diff = R.int(2, 6);
      const mode4 = R.int(0, 1) === 1;

      let rows, correct, wrongs;
      if (!mode4) {
        const a1 = start1 + 2 - diff;
        const a2 = start1 + 3 - diff;
        const a3 = start1 + 4 - diff;
        rows = [
          [`${p1}의 나이(살)`, start1, start1 + 1, start1 + 2, start1 + 3, start1 + 4],
          [`${p2}의 나이(살)`, start1 - diff, start1 + 1 - diff, '㉠', '㉡', '㉢']
        ];
        correct = `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3}$`;
        wrongs = [
          `㉠ $${a1 - 1}$, ㉡ $${a2 - 1}$, ㉢ $${a3 - 1}$`,
          `㉠ $${a1 + 1}$, ㉡ $${a2 + 1}$, ㉢ $${a3 + 1}$`,
          `㉠ $${a1}$, ㉡ $${a1 + 2}$, ㉢ $${a1 + 4}$`,
          `㉠ $${start1 + 2 + diff}$, ㉡ $${start1 + 3 + diff}$, ㉢ $${start1 + 4 + diff}$`,
          `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3 + 1}$`
        ];
      } else {
        const a1 = start1 - diff;
        const a2 = start1 + 1 - diff;
        const a3 = start1 + 2 - diff;
        const a4 = start1 + 3 - diff;
        rows = [
          [`${p1}의 나이(살)`, start1, start1 + 1, start1 + 2, start1 + 3, '……'],
          [`${p2}의 나이(살)`, '㉠', '㉡', '㉢', '㉣', '……']
        ];
        correct = `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3}$, ㉣ $${a4}$`;
        wrongs = [
          `㉠ $${a1 - 1}$, ㉡ $${a2 - 1}$, ㉢ $${a3 - 1}$, ㉣ $${a4 - 1}$`,
          `㉠ $${a1 + 1}$, ㉡ $${a2 + 1}$, ㉢ $${a3 + 1}$, ㉣ $${a4 + 1}$`,
          `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3}$, ㉣ $${a4 + 1}$`,
          `㉠ $${a2}$, ㉡ $${a3}$, ㉢ $${a4}$, ㉣ $${a4 + 1}$`,
          `㉠ $${start1 + diff}$, ㉡ $${start1 + 1 + diff}$, ㉢ $${start1 + 2 + diff}$, ㉣ $${start1 + 3 + diff}$`
        ];
      }

      const ch = H.choices(R, correct, wrongs);
      const extraText = mode4 ? `${p2}의 나이가 ${p1}의 나이보다 $${diff}$살 적을 때, ` : '';
      const blankNames = mode4 ? '㉠, ㉡, ㉢, ㉣' : '㉠, ㉡, ㉢';
      const question = `${extraText}${p1}의 나이와 ${p2}의 나이 사이의 대응 관계를 표로 나타내려고 합니다. ${blankNames}에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawCorrespTableE162H',
        input: {
          mode: 'hTable',
          rows: rows
        }
      };
      const solution = `${p2}의 나이는 ${p1}의 나이보다 항상 $${diff}$살 적으므로 빈칸에 알맞은 수는 ${correct}이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 13-2 (문항 32) - 3단계
  T.push({
    id: 'w50914',
    name: '탁자와 의자의 수 대응표 완성하기',
    pages: [32],
    level: 3,
    gen(R) {
      const k = R.int(3, 8);
      const st = R.int(1, 3);
      const [t1, c1] = R.pick([['탁자', '의자'], ['책상', '의자'], ['원탁', '의자'], ['식탁', '의자'], ['작업대', '의자']]);
      const ns = [0, 1, 2, 3].map(i => st + i);
      const rows = [
        [`${t1}의 수`, ...ns],
        [`${c1}의 수`, k * ns[0], '㉠', '㉡', '㉢']
      ];

      const a1 = k * ns[1], a2 = k * ns[2], a3 = k * ns[3];
      const correct = `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3}$`;
      const wrongs = [
        `㉠ $${k + 1}$, ㉡ $${k + 2}$, ㉢ $${k + 3}$`,
        `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3 + k}$`,
        `㉠ $${a1 - 1}$, ㉡ $${a2 - 1}$, ㉢ $${a3 - 1}$`,
        `㉠ $${a1 + 2}$, ㉡ $${a2 + 2}$, ㉢ $${a3 + 2}$`,
        `㉠ $${a2}$, ㉡ $${a3}$, ㉢ $${a3 + k}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = `${t1} $1$개에 ${c1}가 $${k}$개씩 놓여 있습니다. ${t1}의 수와 ${c1}의 수 사이의 대응 관계를 알고 표를 완성할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawCorrespTableE162H',
        input: {
          mode: 'hTable',
          rows: rows
        }
      };
      const solution = `${c1}의 수는 ${t1}의 수의 $${k}$배이므로 ㉠은 $${a1}$, ㉡은 $${a2}$, ㉢은 $${a3}$이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 15, 22-1 (문항 35, 45) - 3단계 (문항 35 기준)
  T.push({
    id: 'w50915',
    name: '기호 대응표를 보고 옳은 식 두 개 고르기 (3단계)',
    pages: [35],
    level: 3,
    gen(R) {
      const symPairs = [['★', '◎'], ['▲', '●'], ['◇', '△'], ['☆', '◇']];
      const [s1, s2] = R.pick(symPairs);
      const k = R.int(2, 7);
      const diff = k - 1;

      const rows = [
        [s1, 1, 2, 3, 4],
        [s2, k, k * 2, k * 3, k * 4]
      ];

      const good = [`${s2} = ${s1} × ${k}`, `${s1} = ${s2} ÷ ${k}`];
      const bad = [`${s1} = ${s2} + ${diff}`, `${s1} = ${s2} − ${diff}`, `${s2} = ${s1} ÷ ${k}`, `${s2} = ${s1} − ${diff}`, `${s1} = ${s2} × ${k}`];
      const all5 = R.sample([...good, ...R.sample(bad, 3)], 5);
      const marks5 = ['㉠', '㉡', '㉢', '㉣', '㉤'];
      const lab = all5.map((t, i) => `${marks5[i]} ${t}`);
      const boxLines = [`${lab[0]}        ${lab[1]}`, `${lab[2]}        ${lab[3]}`, lab[4]];
      const okI = all5.map((t, i) => good.includes(t) ? i : -1).filter(i => i >= 0);
      const correct = okI.map(i => marks5[i]).join(', ');
      const wrongs = [];
      for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) { const t = `${marks5[a]}, ${marks5[b]}`; if (t !== correct) wrongs.push(t); }
      const ch = H.choices(R, correct, wrongs);

      const question = `${s1}${H.josa(s1, '과와')} ${s2} 사이의 관계를 표로 나타낸 것입니다. ${s1}${H.josa(s1, '과와')} ${s2} 사이의 관계를 식으로 바르게 나타낸 것을 모두 고르세요.`;
      const figure = {
        tool: 'drawCorrespTableE162H',
        input: {
          mode: 'hTable',
          rows: rows,
          boxLines: boxLines
        }
      };
      const solution = `${s2}는 ${s1}의 $${k}$배이므로 $${s2} = ${s1} \\times ${k}$ 또는 $${s1} = ${s2} \\div ${k}$이다. 따라서 옳은 것은 ${correct}이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 22-1 (문항 45) - 4단계
  T.push({
    id: 'w50916',
    name: '기호 대응표를 보고 옳은 식 두 개 고르기 (4단계)',
    pages: [45],
    level: 4,
    gen(R) {
      const symPairs = [['★', '◎'], ['▲', '●'], ['■', '●'], ['☆', '◎']];
      const [s1, s2] = R.pick(symPairs);
      const k = R.int(3, 8);
      const start = R.int(1, 3);
      const xs = [start, start + 1, start + 2, start + 3];
      const diff = start * k - start;

      const rows = [
        [s1, ...xs],
        [s2, ...xs.map(x => x * k)]
      ];

      const good = [`${s2} = ${s1} × ${k}`, `${s1} = ${s2} ÷ ${k}`];
      const bad = [`${s1} = ${s2} + ${diff}`, `${s1} = ${s2} − ${diff}`, `${s2} = ${s1} ÷ ${k}`, `${s2} = ${s1} − ${diff}`, `${s1} = ${s2} × ${k}`];
      const all5 = R.sample([...good, ...R.sample(bad, 3)], 5);
      const marks5 = ['㉠', '㉡', '㉢', '㉣', '㉤'];
      const lab = all5.map((t, i) => `${marks5[i]} ${t}`);
      // Keep each relation on its own row so the first choice label stays clear of the frame.
      const boxLines = lab;
      const okI = all5.map((t, i) => good.includes(t) ? i : -1).filter(i => i >= 0);
      const correct = okI.map(i => marks5[i]).join(', ');
      const wrongs = [];
      for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) { const t = `${marks5[a]}, ${marks5[b]}`; if (t !== correct) wrongs.push(t); }
      const ch = H.choices(R, correct, wrongs);

      const question = `${s1}${H.josa(s1, '과와')} ${s2} 사이의 관계를 표로 나타낸 것입니다. ${s1}${H.josa(s1, '과와')} ${s2} 사이의 관계를 식으로 바르게 나타낸 것을 모두 고르세요.`;
      const figure = {
        tool: 'drawCorrespTableE162H',
        input: {
          mode: 'hTable',
          rows: rows,
          boxLines: boxLines
        }
      };
      const solution = `${s2}는 ${s1}에 $${k}$${H.josa(k, '을를')} 곱한 수와 같으므로 $${s2} = ${s1} \\times ${k}$ 또는 $${s1} = ${s2} \\div ${k}$이다. 따라서 옳은 것은 ${correct}이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 16 (문항 36) - 4단계
  T.push({
    id: 'w50917',
    name: '정사각형 분할 규칙에서 두 기호 사이의 대응 관계 식 찾기',
    pages: [36],
    level: 4,
    gen(R) {
      const symPairs = [['◇', '◆'], ['△', '▲'], ['○', '●'], ['☆', '★'], ['◎', '◉']];
      const [s1, s2] = R.pick(symPairs);
      const st = R.int(1, 4);
      const ns = [0, 1, 2, 3].map(i => st + i);

      const rows = [
        [`나누는 수(${s1})`, ...ns],
        [`칸의 수(${s2})`, ...ns.map(n => n * n)]
      ];

      const correct = `$${s2} = ${s1} \\times ${s1}$`;
      const wrongs = [
        `$${s2} = ${s1} \\times 1$`,
        `$${s2} = ${s1} \\times 2$`,
        `$${s2} = ${s1} \\times 3$`,
        `$${s2} = ${s1} \\times 4$`,
        `$${s2} = ${s1} + 6$`
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = `정사각형의 가로와 세로를 각각 같은 수(${s1})로 나눌 때 생기는 작은 정사각형(${s2})의 수를 나타낸 표입니다. ${s1}${H.josa(s1, '과와')} ${s2} 사이의 대응 관계를 식으로 바르게 나타낸 것을 고르세요.`;
      const figure = {
        tool: 'drawCorrespTableE162H',
        input: {
          mode: 'hTable',
          rows: rows
        }
      };
      const solution = `가로와 세로를 각각 ${s1}칸으로 나누면 작은 정사각형의 수(${s2})는 $${s1} \\times ${s1}$개이므로 ${correct}이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 17 (문항 37) - 4단계
  T.push({
    id: 'w50918',
    name: '기호를 사용하여 곱셈 대응 관계 식의 빈칸 채우기',
    pages: [37],
    level: 4,
    gen(R) {
      const items = [
        { a: '상자', ua: '개', b: '배구공', ub: '개' },
        { a: '봉지', ua: '봉지', b: '사탕', ub: '개' },
        { a: '바구니', ua: '개', b: '귤', ub: '개' },
        { a: '모둠', ua: '모둠', b: '학생', ub: '명' },
        { a: '필통', ua: '개', b: '연필', ub: '자루' },
        { a: '꽃병', ua: '개', b: '장미', ub: '송이' }
      ];
      const it = R.pick(items);
      const k = R.int(3, 9);
      const xs = [1, 2, 3, 4];
      const rows = [
        [`${it.a}의 수(${it.ua})`, ...xs],
        [`${it.b}의 수(${it.ub})`, ...xs.map(x => x * k)]
      ];

      const question = `${it.a}의 수와 ${it.b}의 수 사이의 대응 관계를 나타낸 표입니다. ${it.a}의 수를 ☆, ${it.b}의 수를 △라고 할 때, ☆과 △ 사이의 대응 관계를 나타낸 식에서 □ 안에 알맞은 수를 쓰세요.\n\n$$\\triangle = \\text{☆} \\times \\text{□}$$`;
      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'rowHeader',
          rows: rows,
          headerColor: R.pick(['초록', '파랑', '노랑', '주황'])
        }
      };
      const solution = `${it.b}의 수(△)는 ${it.a}의 수(☆)의 $${k}$배이므로 $\\triangle = \\text{☆} \\times ${k}$이다. 따라서 □ 안에 알맞은 수는 $${k}$이다.`;

      return { question, figure, answer: k, solution };
    }
  });

  // 묶음 18 (문항 38) - 3단계
  T.push({
    id: 'w50919',
    name: '기호를 사용하여 덧셈·뺄셈 대응 관계 식의 빈칸 채우기',
    pages: [38],
    level: 3,
    gen(R) {
      const pairs = [
        ['오빠', '동생'],
        ['언니', '동생'],
        ['형', '동생'],
        ['누나', '동생'],
        ['삼촌', '조카']
      ];
      const [p1, p2] = R.pick(pairs);
      const diff = p1 === '삼촌' ? R.int(15, 25) : R.int(2, 8);
      const start = R.int(10, 16);
      const xs = [start, start + 1, start + 2, start + 3];
      const rows = [
        [`${p1}의 나이(살)`, ...xs],
        [`${p2}의 나이(살)`, ...xs.map(x => x - diff)]
      ];

      const isSub = R.int(0, 1) === 1;
      const eqTex = isSub ? `▲ = ● - \\text{□}` : `● = ▲ + \\text{□}`;

      const question = `${p1}의 나이를 ●, ${p2}의 나이를 ▲라고 할 때, ●와 ▲ 사이의 대응 관계를 식으로 나타내려고 합니다. 표를 보고 □ 안에 알맞은 수를 쓰세요.\n\n$$${eqTex}$$`;
      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'rowHeader',
          rows: rows,
          headerColor: R.pick(['분홍', '초록', '파랑', '노랑'])
        }
      };
      const solution = `${p2}의 나이(▲)는 ${p1}의 나이(●)보다 $${diff}$살 적으므로 □ 안에 알맞은 수는 $${diff}$이다.`;

      return { question, figure, answer: diff, solution };
    }
  });

  // 묶음 19-1 (문항 39) - 3단계
  T.push({
    id: 'w50920',
    name: '그림을 보고 두 양이 늘어나는 규칙과 배수 관계 찾기',
    pages: [39],
    level: 3,
    gen(R) {
      const items = [
        { kind: '꽃', main: '꽃', u1: '송이', sub: '꽃잎', u2: '장', color: '분홍', k: R.int(4, 6) },
        { kind: '바구니', main: '바구니', u1: '개', sub: '사과', u2: '개', color: '빨강', k: R.int(3, 5) },
        { kind: '접시', main: '접시', u1: '개', sub: '귤', u2: '개', color: '주황', k: R.int(3, 6) },
        { kind: '책상', main: '책상', u1: '개', sub: '의자', u2: '개', color: '노랑', k: 2 },
        { kind: '원탁', main: '탁자', u1: '개', sub: '의자', u2: '개', color: '초록', k: R.int(3, 5) }
      ];
      const it = Object.assign({}, R.pick(items), { color: R.pick(['분홍', '주황', '파랑', '노랑', '초록', '보라']) });
      const cnt20 = R.int(2, 5);
      const k = it.k;

      const boxLines = [
        `• ${it.main}${H.josa(it.main, '이가')} 1${it.u1}씩 늘어날 때마다 ${it.sub}의 수는 [㉠]${it.u2}씩 늘어납니다.`,
        `• ${it.sub}의 수는 ${it.main}의 수의 [㉡]배입니다.`
      ];

      const correct = `㉠ $${k}$, ㉡ $${k}$`;
      const wrongs = [
        `㉠ $1$, ㉡ $${k}$`,
        `㉠ $${k}$, ㉡ $${k + 1}$`,
        `㉠ $${k - 1}$, ㉡ $${k - 1}$`,
        `㉠ $${k + 1}$, ㉡ $${k + 1}$`,
        `㉠ $${k * 2}$, ㉡ $${k}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = `${it.main}의 수와 ${it.sub}의 수 사이에는 어떤 대응 관계가 있는지 알아보려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawCorrespItemsE162H',
        input: {
          mode: 'rowItems',
          kind: it.kind,
          count: cnt20,
          subCount: k,
          color: it.color,
          boxLines: boxLines
        }
      };
      const solution = `${it.main}${H.josa(it.main, '이가')} $1$${it.u1}씩 늘어날 때마다 ${it.sub}의 수는 $${k}$${it.u2}씩 늘어나므로 ${it.sub}의 수는 ${it.main}의 수의 $${k}$배이다. 따라서 ㉠은 $${k}$, ㉡은 $${k}$이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 19-2 (문항 40) - 3단계
  T.push({
    id: 'w50921',
    name: '동물과 탈것의 수와 다리·바퀴 수의 배수 관계',
    pages: [40],
    level: 3,
    gen(R) {
      const items = [
        { a: '사슴벌레', b: '사슴벌레 다리', k: 6 },
        { a: '무당벌레', b: '무당벌레 다리', k: 6 },
        { a: '거미', b: '거미 다리', k: 8 },
        { a: '문어', b: '문어 다리', k: 8 },
        { a: '오징어', b: '오징어 다리', k: 10 },
        { a: '강아지', b: '강아지 다리', k: 4 },
        { a: '두발자전거', b: '자전거 바퀴', k: 2 },
        { a: '세발자전거', b: '자전거 바퀴', k: 3 },
        { a: '개미', b: '개미 다리', k: 6 },
        { a: '파리', b: '파리 다리', k: 6 },
        { a: '잠자리', b: '잠자리 다리', k: 6 },
        { a: '메뚜기', b: '메뚜기 다리', k: 6 },
        { a: '오리', b: '오리 다리', k: 2 },
        { a: '닭', b: '닭 다리', k: 2 },
        { a: '소', b: '소 다리', k: 4 },
        { a: '말', b: '말 다리', k: 4 },
        { a: '토끼', b: '토끼 다리', k: 4 },
        { a: '오토바이', b: '오토바이 바퀴', k: 2 },
        { a: '승용차', b: '승용차 바퀴', k: 4 },
        { a: '불가사리', b: '불가사리 팔', k: 5 }
      ];
      const it = R.pick(items);
      const k = it.k;

      const question = `${it.a}의 수와 ${it.b}의 수 사이의 대응 관계를 알아보려고 합니다. □ 안에 알맞은 수를 쓰세요.`;
      const figure = {
        tool: 'drawCorrespDiagramE162H',
        input: {
          mode: 'box',
          lines: [`${it.b}의 수는 ${it.a}의 수의 [□]배입니다.`]
        }
      };
      const unit21 = ['두발자전거', '세발자전거', '오토바이', '승용차'].includes(it.a) ? '대' : '마리';
      const solution = `${it.a} $1$${unit21}에 ${it.b}${H.josa(it.b, '은는')} $${k}$개씩 있으므로 ${it.b}의 수는 ${it.a}의 수의 $${k}$배이다.`;

      return { question, figure, answer: k, solution };
    }
  });

  // 묶음 20 (문항 41, 42) - 3단계
  T.push({
    id: 'w50922',
    name: '대응표를 보고 두 양의 차 또는 합 구하기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const isSum = R.int(0, 1) === 1;
      let question, figure, ans, solution;

      if (!isSum) {
        const pairs = [
          ['민우', '형'],
          ['지민', '언니'],
          ['현우', '누나'],
          ['서연', '오빠'],
          ['동생', '형']
        ];
        const [p1, p2] = R.pick(pairs);
        const start = R.int(8, 14);
        const diff = R.int(2, 7);
        const xs = [start, start + 1, start + 2, start + 3, start + 4];
        const rows = [
          [`${p1}의 나이`, ...xs],
          [`${p2}의 나이`, ...xs.map(x => x + diff)]
        ];
        const line = `${p2}의 나이는 ${p1}의 나이보다 [□]살 더 많습니다.`;
        question = `${p1}의 나이와 ${p2}의 나이 사이의 대응 관계를 나타낸 표입니다. 설명에서 □ 안에 알맞은 수를 쓰세요.`;
        figure = {
          tool: 'drawCorrespTableE162H',
          input: {
            mode: 'hTable',
            rows: rows,
            boxLines: [line]
          }
        };
        ans = diff;
        solution = `${p2}의 나이는 ${p1}의 나이보다 항상 $${diff}$살 더 많으므로 □ 안에 알맞은 수는 $${diff}$이다.`;
      } else {
        const scenarios = [
          { a: '낮의 길이', b: '밤의 길이', unit: '시간', sum: 24, start: 9 },
          { a: '오전에 읽은 쪽수', b: '오후에 읽은 쪽수', unit: '쪽', sum: R.int(20, 35), start: 8 },
          { a: '남학생 수', b: '여학생 수', unit: '명', sum: R.int(22, 30), start: 10 },
          { a: '빨간 구슬의 수', b: '파란 구슬의 수', unit: '개', sum: R.int(18, 28), start: 7 }
        ];
        const sc = R.pick(scenarios);
        const xs = [sc.start, sc.start + 1, sc.start + 2, sc.start + 3, sc.start + 4];
        const rows = [
          [sc.a, ...xs],
          [sc.b, ...xs.map(x => sc.sum - x)]
        ];
        const line = `${sc.a}${H.josa(sc.a, '과와')} ${sc.b}의 합은 [□]${sc.unit}입니다.`;
        question = `${sc.a}${H.josa(sc.a, '과와')} ${sc.b} 사이의 대응 관계를 나타낸 표입니다. 설명에서 □ 안에 알맞은 수를 쓰세요.`;
        figure = {
          tool: 'drawCorrespTableE162H',
          input: {
            mode: 'hTable',
            rows: rows,
            boxLines: [line]
          }
        };
        ans = sc.sum;
        solution = `표를 보면 ${sc.a}${H.josa(sc.a, '과와')} ${sc.b}의 합은 항상 $${sc.sum}$${sc.unit}이므로 □ 안에 알맞은 수는 $${sc.sum}$이다.`;
      }

      return { question, figure, answer: ans, solution };
    }
  });

  // 묶음 21-1 (문항 43) - 4단계
  T.push({
    id: 'w50923',
    name: '성냥개비 다각형 탑의 층수와 성냥개비 수의 대응 관계',
    pages: [43],
    level: 4,
    gen(R) {
      const names = ['지율이', '민준이', '서연이', '하준이', '수아'];
      const name = R.pick(names);
      const sides = R.pick([3, 4, 5, 6]);
      const symPairs = [['●', '■'], ['▲', '●'], ['★', '■'], ['◆', '●']];
      const [s1, s2] = R.pick(symPairs);

      const correct = `$${s2} = ${s1} \\times ${sides}$`;
      const wrongs = [
        `$${s2} = ${s1} + ${sides}$`,
        `$${s2} = ${s1} - ${sides}$`,
        `$${s2} = ${s1} \\div ${sides}$`,
        `$${s1} = ${s2} \\times ${sides}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = `${name}는 성냥개비를 사용하여 다음 그림과 같은 모양의 탑을 만들려고 합니다. ${s1}층을 만들기 위하여 성냥개비를 ${s2}개 사용하였을 때, ${s1}${H.josa(s1, '과와')} ${s2} 사이의 관계를 식으로 바르게 나타낸 것을 고르세요.`;
      const figure = {
        tool: 'drawMatchstickTowerw509',
        input: {
          sides: sides,
          floors: [1, 2]
        }
      };
      const solution = `탑이 $1$층 높아질 때마다 성냥개비가 $${sides}$개씩 더 필요하므로 ${s2}은 ${s1}의 $${sides}$배이다. 따라서 식으로 나타내면 ${correct}이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 21-2 (문항 44) - 4단계
  T.push({
    id: 'w50924',
    name: '테이프를 자른 횟수와 도막의 수 사이의 관계 식 모두 찾기',
    pages: [44],
    level: 4,
    gen(R) {
      const mats = ['색 테이프', '리본', '끈', '철사', '막대'];
      const mat = R.pick(mats);
      const symPairs = [['▲', '●'], ['★', '◎'], ['■', '●'], ['△', '○']];
      const [s1, s2] = R.pick(symPairs);

      const good = [`${s2} = ${s1} + 1`, `${s1} = ${s2} − 1`];
      const bad = [`${s2} = ${s1} − 1`, `${s2} = ${s1} + 2`, `${s1} = ${s2} + 1`, `${s1} = ${s2} − 2`, `${s2} = ${s1} × 2`];
      const all = R.sample([...good, ...R.sample(bad, 3)], 5);
      const marks = ['㉠', '㉡', '㉢', '㉣', '㉤'];
      const lines = all.map((t, i) => `${marks[i]} ${t}`);
      const okIdx = all.map((t, i) => good.includes(t) ? i : -1).filter(i => i >= 0);
      const correct = okIdx.map(i => marks[i]).join(', ');
      const wrongs = [];
      for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) { const t = `${marks[a]}, ${marks[b]}`; if (t !== correct) wrongs.push(t); }
      const ch = H.choices(R, correct, wrongs);

      const question = `${mat}를 자르고 있습니다. 자른 횟수를 ${s1}, 도막의 수를 ${s2}${(H.josa(s2, '이가') === '이' ? '이라' : '라')}고 할 때, ${s1}${H.josa(s1, '과와')} ${s2} 사이의 관계를 바르게 나타낸 것을 모두 고르세요.\n\n${lines.join('\n')}`;
      const figure = {
        tool: 'drawCorrespItemsE162H',
        input: {
          mode: 'cutStrip',
          style: ['끈', '철사'].includes(mat) ? 'rope' : 'bars',
          rows: R.int(3, 5)
        }
      };
      const solution = `도막의 수(${s2})는 자른 횟수(${s1})보다 항상 $1$만큼 더 크므로 $${s2} = ${s1} + 1$ 또는 $${s1} = ${s2} - 1$이다. 따라서 옳은 것은 ${correct}이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 22-2 (문항 46) - 4단계
  T.push({
    id: 'w50925',
    name: '표를 보고 두 기호 사이의 나눗셈 대응 관계 식 찾기',
    pages: [46],
    level: 4,
    gen(R) {
      const symPairs = [['●', '■'], ['▲', '●'], ['★', '■'], ['◆', '●']];
      const [s1, s2] = R.pick(symPairs);
      const k = R.int(3, 7);
      const start = R.int(2, 5);
      const ys = [start, start + 1, start + 2, start + 3, start + 4];
      const xs = ys.map(y => y * k);
      const diff = xs[0] - ys[0];

      const rows = [
        [s1, ...xs],
        [s2, ...ys]
      ];

      const correct = `$${s2} = ${s1} \\div ${k}$`;
      const wrongs = [
        `$${s2} = ${s1} + ${k}$`,
        `$${s2} = ${s1} - ${k}$`,
        `$${s2} = ${s1} \\times ${k}$`,
        `$${s2} = ${s1} - ${diff}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = `${s1}${H.josa(s1, '과와')} ${s2} 사이의 대응 관계를 나타낸 표입니다. 두 기호 사이의 대응 관계를 식으로 바르게 나타낸 것을 고르세요.`;
      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'rowHeader',
          rows: rows,
          headerColor: R.pick(['파랑', '초록', '노랑', '분홍'])
        }
      };
      const solution = `${s2}는 ${s1}을 $${k}$${H.josa(k, '으로')} 나눈 몫과 같으므로 ${correct}이다.`;

      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  return {
    unit: 'w509',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w509',e)}}
