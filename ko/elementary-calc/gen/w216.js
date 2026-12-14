// ---- w216
if(!CALLS['w216']){CALLS['w216']=1;try{
/**
 * drawCustomw216(input) : 날씨 달력·표·그래프(weather), 주사위 눈 조사표(dice), 두 그래프 비교(compareGraphs)를 그린다.
 * - mode: 'weather' | 'dice' | 'compareGraphs'
 * - 예시: { mode: 'dice', rolls: [1,3,5,2,4,6,1,2,3,4,5,6], showTally: true, counts: [2,2,2,2,2,2], blanks: ['㉠','㉡','㉢','㉣','㉤','㉥'] }
 */
function drawCustomw216(input) {
  const mode = input.mode || 'dice';
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_MARK = '#ED764B', C_ACC = '#E2553A', C_TXT = '#1B3A5B';

  function drawDie(x, y, s, val) {
    let out = `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="4" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.5"/>`;
    const c = s / 2, d = s * 0.27, r = Math.max(2, s * 0.085);
    const pts = {
      1: [[c, c]],
      2: [[c - d, c - d], [c + d, c + d]],
      3: [[c - d, c - d], [c, c], [c + d, c + d]],
      4: [[c - d, c - d], [c + d, c - d], [c - d, c + d], [c + d, c + d]],
      5: [[c - d, c - d], [c + d, c - d], [c, c], [c - d, c + d], [c + d, c + d]],
      6: [[c - d, c - d], [c + d, c - d], [c - d, c], [c + d, c], [c - d, c + d], [c + d, c + d]]
    }[val] || [];
    for (const [px, py] of pts) out += `<circle cx="${x + px}" cy="${y + py}" r="${r}" fill="${C_TXT}"/>`;
    return out;
  }

  function drawTally(cx, cy, cnt) {
    let out = '';
    const startX = cx - 10;
    for (let i = 0; i < cnt; i++) {
      if (i < 4) {
        const lx = startX + i * 5;
        out += `<line x1="${lx}" y1="${cy - 8}" x2="${lx - 3}" y2="${cy + 8}" stroke="${C_MARK}" stroke-width="1.8" stroke-linecap="round"/>`;
      } else if (i === 4) {
        out += `<line x1="${startX - 4}" y1="${cy - 2}" x2="${startX + 18}" y2="${cy + 4}" stroke="${C_MARK}" stroke-width="1.8" stroke-linecap="round"/>`;
      }
    }
    return out;
  }

  function drawWeatherIcon(cx, cy, kind) {
    if (kind === '맑음') {
      let s = `<circle cx="${cx}" cy="${cy}" r="5.5" fill="${C_ACC}"/>`;
      for (let a = 0; a < 8; a++) {
        const rad = (a * Math.PI) / 4;
        s += `<line x1="${(cx + Math.cos(rad) * 7.2).toFixed(1)}" y1="${(cy + Math.sin(rad) * 7.2).toFixed(1)}" x2="${(cx + Math.cos(rad) * 9.8).toFixed(1)}" y2="${(cy + Math.sin(rad) * 9.8).toFixed(1)}" stroke="${C_ACC}" stroke-width="1.4" stroke-linecap="round"/>`;
      }
      return s;
    }
    if (kind === '흐림') {
      return `<path d="M ${cx - 6} ${cy + 4} Q ${cx - 9} ${cy + 4} ${cx - 9} ${cy + 1} Q ${cx - 9} ${cy - 2} ${cx - 5} ${cy - 3} Q ${cx - 3} ${cy - 7} ${cx + 2} ${cy - 6} Q ${cx + 6} ${cy - 6} ${cx + 7} ${cy - 2} Q ${cx + 10} ${cy - 1} ${cx + 9} ${cy + 2} Q ${cx + 9} ${cy + 4} ${cx + 6} ${cy + 4} Z" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.3"/>`;
    }
    if (kind === '비') {
      return `<path d="M ${cx - 8} ${cy} Q ${cx} ${cy - 9} ${cx + 8} ${cy} Z" fill="${C_MARK}" stroke="${C_BORDER}" stroke-width="1.2"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + 6}" stroke="${C_TXT}" stroke-width="1.4"/><path d="M ${cx} ${cy + 6} Q ${cx - 2.5} ${cy + 8.5} ${cx - 4} ${cy + 6}" fill="none" stroke="${C_TXT}" stroke-width="1.3"/>`;
    }
    return `<circle cx="${cx}" cy="${cy + 3}" r="5" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.3"/><circle cx="${cx}" cy="${cy - 4.5}" r="3.5" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.3"/>`;
  }

  if (mode === 'dice') {
    const rolls = input.rolls || [];
    const cols = 6, rows = Math.ceil(rolls.length / cols);
    const cellW = 48, cellH = 42, gridW = cols * cellW, gridX = (340 - gridW) / 2;
    let y = 12;
    let body = `<rect x="${gridX}" y="${y}" width="${gridW}" height="${rows * cellH}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.5"/>`;
    for (let i = 0; i < rolls.length; i++) {
      const r = Math.floor(i / cols), c = i % cols;
      const cx = gridX + c * cellW, cy = y + r * cellH;
      body += `<rect x="${cx}" y="${cy}" width="${cellW}" height="${cellH}" fill="none" stroke="${C_BORDER}" stroke-width="1"/>`;
      body += drawDie(cx + 10, cy + 7, 28, rolls[i]);
    }
    y += rows * cellH + 26;
    body += `<text x="170" y="${y}" font-size="16" font-weight="bold" fill="${C_TXT}" text-anchor="middle">나온 눈의 횟수</text>`;
    y += 10;
    const tX = 12, tW = 316, c0 = 52, cStep = 37, cLast = tW - c0 - cStep * 6;
    const h1 = 36, hTally = input.showTally ? 34 : 0, h2 = 34;
    const totalH = h1 + hTally + h2;
    body += `<rect x="${tX}" y="${y}" width="${tW}" height="${totalH}" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.5"/>`;
    body += `<rect x="${tX}" y="${y}" width="${c0}" height="${totalH}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1"/>`;
    body += `<rect x="${tX + c0}" y="${y}" width="${tW - c0}" height="${h1}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1"/>`;
    if (hTally > 0) {
      body += `<rect x="${tX + c0 + cStep * 6}" y="${y}" width="${cLast}" height="${h1 + hTally}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1"/>`;
      body += `<text x="${tX + c0 + cStep * 6 + cLast / 2}" y="${y + (h1 + hTally) / 2 + 5}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">합계</text>`;
      body += `<line x1="${tX + c0}" y1="${y + h1 + hTally}" x2="${tX + tW}" y2="${y + h1 + hTally}" stroke="${C_BORDER}" stroke-width="1"/>`;
    } else {
      body += `<text x="${tX + c0 + cStep * 6 + cLast / 2}" y="${y + h1 / 2 + 5}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">합계</text>`;
    }
    body += `<line x1="${tX}" y1="${y + h1}" x2="${tX + c0 + cStep * 6}" y2="${y + h1}" stroke="${C_BORDER}" stroke-width="1"/>`;
    body += `<text x="${tX + c0 / 2}" y="${y + h1 / 2 + 5}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">눈</text>`;
    const midY2 = y + h1 + (hTally + h2) / 2;
    body += `<text x="${tX + c0 / 2}" y="${midY2 - 3}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">횟수</text>`;
    body += `<text x="${tX + c0 / 2}" y="${midY2 + 15}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">(번)</text>`;

    const counts = input.counts || [2, 2, 2, 2, 2, 2];
    const blanks = input.blanks || ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
    for (let i = 0; i < 6; i++) {
      const x0 = tX + c0 + i * cStep;
      body += `<line x1="${x0}" y1="${y}" x2="${x0}" y2="${y + totalH}" stroke="${C_BORDER}" stroke-width="1"/>`;
      body += drawDie(x0 + 6.5, y + 6, 24, i + 1);
      if (hTally > 0) body += drawTally(x0 + cStep / 2, y + h1 + hTally / 2, counts[i]);
      body += `<text x="${x0 + cStep / 2}" y="${y + h1 + hTally + h2 / 2 + 5}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${blanks[i]}</text>`;
    }
    const xSum = tX + c0 + 6 * cStep;
    body += `<line x1="${xSum}" y1="${y}" x2="${xSum}" y2="${y + totalH}" stroke="${C_BORDER}" stroke-width="1"/>`;
    body += `<text x="${xSum + cLast / 2}" y="${y + h1 + hTally + h2 / 2 + 5}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${rolls.length}</text>`;
    const H = y + totalH + 12;
    return `<svg viewBox="0 0 340 ${H}" width="340" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  if (mode === 'compareGraphs') {
    const cats = input.categories || ['영국', '독일', '프랑스'];
    const counts = input.counts || [3, 1, 2];
    const catLabel = input.catLabel || '나라';
    const title = input.title || '가고 싶어 하는 나라별 학생 수';
    const topValid = !!input.topValid;
    const symTop = input.symTop || 'O', symBot = input.symBot || '/';
    const badCol = input.badCol || 0;

    function renderOne(y0, label, isValid, sym) {
      let s = `<text x="20" y="${y0 + 16}" font-size="16" font-weight="bold" fill="${C_TXT}">${label}</text>`;
      s += `<text x="175" y="${y0 + 16}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${title}</text>`;
      const gx = 24, gy = y0 + 26, c0 = 88, cW = Math.floor((292 - c0) / cats.length), rH = 24, maxV = 4;
      const totalW = c0 + cW * cats.length, totalH = rH * maxV + 36;
      s += `<rect x="${gx}" y="${gy}" width="${totalW}" height="${totalH}" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.5"/>`;
      s += `<rect x="${gx}" y="${gy}" width="${c0}" height="${totalH}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1"/>`;
      s += `<rect x="${gx}" y="${gy + rH * maxV}" width="${totalW}" height="36" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1"/>`;
      for (let v = 1; v <= maxV; v++) {
        const ry = gy + (maxV - v) * rH;
        s += `<line x1="${gx}" y1="${ry}" x2="${gx + totalW}" y2="${ry}" stroke="${C_BORDER}" stroke-width="1"/>`;
        s += `<text x="${gx + c0 / 2}" y="${ry + 17}" font-size="15" fill="${C_TXT}" text-anchor="middle">${v}</text>`;
      }
      const by = gy + rH * maxV;
      s += `<line x1="${gx}" y1="${by}" x2="${gx + totalW}" y2="${by}" stroke="${C_BORDER}" stroke-width="1"/>`;
      s += `<line x1="${gx}" y1="${by + 36}" x2="${gx + c0}" y2="${by}" stroke="${C_BORDER}" stroke-width="1"/>`;
      s += `<rect x="${gx + 2}" y="${by + 6}" width="${c0 - 4}" height="18" fill="${C_FILL}"/>`;
      s += `<text x="${gx + 34}" y="${by + 15}" font-size="13" fill="${C_TXT}" text-anchor="middle">학생 수(명)</text>`;
      s += `<text x="${gx + c0 - 20}" y="${by + 31}" font-size="13" fill="${C_TXT}" text-anchor="middle">${catLabel}</text>`;

      for (let i = 0; i < cats.length; i++) {
        const cx = gx + c0 + i * cW;
        s += `<line x1="${cx}" y1="${gy}" x2="${cx}" y2="${gy + totalH}" stroke="${C_BORDER}" stroke-width="1"/>`;
        s += `<text x="${cx + cW / 2}" y="${by + 23}" font-size="15" fill="${C_TXT}" text-anchor="middle">${cats[i]}</text>`;
        const cnt = counts[i];
        const levels = [];
        if (isValid || i !== badCol) {
          for (let k = 1; k <= cnt; k++) levels.push(k);
        } else {
          for (let k = 1; k < cnt; k++) levels.push(k);
          levels.push(maxV);
        }
        for (const lv of levels) {
          const sy = gy + (maxV - lv) * rH + rH / 2;
          const sx = cx + cW / 2;
          if (sym === 'O') {
            s += `<circle cx="${sx}" cy="${sy}" r="6.5" fill="none" stroke="${C_MARK}" stroke-width="2"/>`;
          } else {
            s += `<line x1="${sx - 5}" y1="${sy + 6}" x2="${sx + 5}" y2="${sy - 6}" stroke="${C_MARK}" stroke-width="2" stroke-linecap="round"/>`;
          }
        }
      }
      return { svg: s, h: totalH + 34 };
    }

    const g1 = renderOne(8, '(가)', topValid, symTop);
    const g2 = renderOne(8 + g1.h + 10, '(나)', !topValid, symBot);
    const H = 8 + g1.h + 10 + g2.h + 8;
    return `<svg viewBox="0 0 340 ${H}" width="340" height="${H}" xmlns="http://www.w3.org/2000/svg">${g1.svg}${g2.svg}</svg>`;
  }

  // mode === 'weather'
  const month = input.month || 12;
  const startCol = input.startCol || 4;
  const daysWeather = input.daysWeather || [];
  const totalDays = daysWeather.length;
  const calX = 18, calW = 304, colW = calW / 7;
  let y = 24;
  let body = `<text x="170" y="${y}" font-size="16" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${month}월 날씨</text>`;
  y += 10;
  const daysHeader = ['일', '월', '화', '수', '목', '금', '토'];
  const numRows = Math.ceil((startCol + totalDays) / 7);
  const hdrH = 24, cellH = 30, calH = hdrH + numRows * cellH;
  body += `<rect x="${calX}" y="${y}" width="${calW}" height="${calH}" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.5"/>`;
  body += `<rect x="${calX}" y="${y}" width="${calW}" height="${hdrH}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1"/>`;
  for (let c = 0; c < 7; c++) {
    const cx = calX + c * colW;
    if (c > 0) body += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + calH}" stroke="${C_BORDER}" stroke-width="1"/>`;
    const colTxt = c === 0 ? C_ACC : C_TXT;
    body += `<text x="${cx + colW / 2}" y="${y + 17}" font-size="15" font-weight="bold" fill="${colTxt}" text-anchor="middle">${daysHeader[c]}</text>`;
  }
  for (let r = 1; r <= numRows; r++) {
    const ry = y + hdrH + (r - 1) * cellH;
    body += `<line x1="${calX}" y1="${ry}" x2="${calX + calW}" y2="${ry}" stroke="${C_BORDER}" stroke-width="1"/>`;
  }
  for (let d = 0; d < totalDays; d++) {
    const idx = startCol + d;
    const r = Math.floor(idx / 7), c = idx % 7;
    const cx = calX + c * colW, cy = y + hdrH + r * cellH;
    body += `<text x="${cx + 4}" y="${cy + 13}" font-size="12" fill="${c === 0 ? C_ACC : C_TXT}">${d + 1}</text>`;
    body += drawWeatherIcon(cx + colW / 2 + 5, cy + 17, daysWeather[d]);
  }
  y += calH + 16;
  const wKinds = ['맑음', '흐림', '비', '눈'];
  for (let i = 0; i < 4; i++) {
    const lx = 48 + i * 68;
    body += drawWeatherIcon(lx, y, wKinds[i]);
    body += `<text x="${lx + 14}" y="${y + 5}" font-size="14" fill="${C_TXT}">${wKinds[i]}</text>`;
  }
  y += 22;

  if (input.tableCells) {
    body += `<text x="170" y="${y + 12}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${month}월 날씨별 날수</text>`;
    y += 20;
    const tx = 14, tw = 312, c0 = 68, cw = (tw - c0) / 5, th = 58;
    body += `<rect x="${tx}" y="${y}" width="${tw}" height="${th}" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.5"/>`;
    body += `<rect x="${tx}" y="${y}" width="${tw}" height="29" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1"/>`;
    body += `<rect x="${tx}" y="${y}" width="${c0}" height="${th}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1"/>`;
    body += `<line x1="${tx}" y1="${y + 29}" x2="${tx + tw}" y2="${y + 29}" stroke="${C_BORDER}" stroke-width="1"/>`;
    body += `<text x="${tx + c0 / 2}" y="${y + 20}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">날씨</text>`;
    body += `<text x="${tx + c0 / 2}" y="${y + 49}" font-size="14" font-weight="bold" fill="${C_TXT}" text-anchor="middle">날수(일)</text>`;
    const headers = ['맑음', '흐림', '비', '눈', '합계'];
    for (let i = 0; i < 5; i++) {
      const cx = tx + c0 + i * cw;
      body += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + th}" stroke="${C_BORDER}" stroke-width="1"/>`;
      body += `<text x="${cx + cw / 2}" y="${y + 20}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${headers[i]}</text>`;
      body += `<text x="${cx + cw / 2}" y="${y + 49}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${input.tableCells[i]}</text>`;
    }
    y += th + 14;
  }

  if (input.showEmptyGraph) {
    const maxV = input.maxVal || 9;
    body += `<text x="170" y="${y + 12}" font-size="15" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${month}월 날씨별 날수</text>`;
    y += 20;
    const gx = 38, gw = 264, c0 = 68, cw = (gw - c0) / 4, rh = 20, gh = maxV * rh + 34;
    body += `<rect x="${gx}" y="${y}" width="${gw}" height="${gh}" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.5"/>`;
    body += `<rect x="${gx}" y="${y}" width="${c0}" height="${gh}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1"/>`;
    body += `<rect x="${gx}" y="${y + maxV * rh}" width="${gw}" height="34" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1"/>`;
    for (let v = 1; v <= maxV; v++) {
      const ry = y + (maxV - v) * rh;
      body += `<line x1="${gx}" y1="${ry}" x2="${gx + gw}" y2="${ry}" stroke="${C_BORDER}" stroke-width="1"/>`;
      body += `<text x="${gx + c0 / 2}" y="${ry + 15}" font-size="14" fill="${C_TXT}" text-anchor="middle">${v}</text>`;
    }
    const by = y + maxV * rh;
    body += `<line x1="${gx}" y1="${by}" x2="${gx + gw}" y2="${by}" stroke="${C_BORDER}" stroke-width="1"/>`;
    body += `<line x1="${gx}" y1="${by + 34}" x2="${gx + c0}" y2="${by}" stroke="${C_BORDER}" stroke-width="1"/>`;
    body += `<rect x="${gx + 2}" y="${by + 2}" width="${c0 - 4}" height="17" fill="${C_FILL}"/>`;
    body += `<text x="${gx + 26}" y="${by + 14}" font-size="12" fill="${C_TXT}" text-anchor="middle">날수(일)</text>`;
    body += `<text x="${gx + c0 - 16}" y="${by + 30}" font-size="12" fill="${C_TXT}" text-anchor="middle">날씨</text>`;
    for (let i = 0; i < 4; i++) {
      const cx = gx + c0 + i * cw;
      body += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + gh}" stroke="${C_BORDER}" stroke-width="1"/>`;
      body += `<text x="${cx + cw / 2}" y="${by + 22}" font-size="15" fill="${C_TXT}" text-anchor="middle">${wKinds[i]}</text>`;
    }
    y += gh + 10;
  }

  return `<svg viewBox="0 0 340 ${y}" width="340" height="${y}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const NEW_TOOLS = {
  drawCustomw216: function (input) { return drawCustomw216(input); }
};

REGISTER((function (H) {
  const T = [];

  const NAMES = ['건우', '지훈', '아연', '민서', '인호', '성재', '민아', '지아', '유리', '현중', '서현', '지환', '유나', '민지', '정호', '형진', '세희', '규빈', '예슬', '소영', '범형', '정아', '도일', '윤희', '준우', '재석', '승미', '재상', '인아', '형주', '채린', '정우'];
  const THEMES = [
    { topic: '꽃', items: ['튤립', '장미', '백합', '국화', '해바라기'] },
    { topic: '과일', items: ['사과', '포도', '귤', '복숭아', '배'] },
    { topic: '곤충', items: ['나비', '잠자리', '무당벌레', '사슴벌레'] },
    { topic: '음식', items: ['떡볶이', '어묵', '김밥', '피자', '만두'] }
  ];

  // 묶음 1 - 문항 1 (2단계)
  T.push({
    id: 'w21601',
    name: '조사한 자료에서 학생이 좋아하는 것 찾기',
    pages: [1],
    level: 2,
    gen(R) {
      const th = R.pick(THEMES);
      const kinds = th.items.slice(0, 4);
      const names = R.sample(NAMES, 12);
      const leader = names[0];
      const targetName = R.pick(names);
      const items = names.map(n => ({ kind: R.pick(kinds), name: n }));
      const ansKind = items.find(x => x.name === targetName).kind;
      const wrongs = th.items.filter(x => x !== ansKind);
      const extra = th.topic === '곤충' ? ['개미', '매미'] : [];
      const { choices, answer } = H.choices(R, ansKind, [...wrongs, ...extra]);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 ${th.topic}${H.josa(th.topic, '을를')} 조사하였습니다. ${targetName}${H.josa(targetName, '이가')} 좋아하는 ${th.topic}${H.josa(th.topic, '은는')} 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSurveyE57H',
          input: {
            mode: 'grid',
            title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 ${th.topic}`,
            cols: 6,
            items
          }
        },
        choices,
        answer,
        solution: `조사한 자료에서 ${targetName}${H.josa(targetName, '은는') === '은' ? '이의' : '의'} 이름 위에 있는 그림을 찾으면 ${ansKind}이다.`
      };
    }
  });

  // 묶음 1 - 문항 2 (2단계)
  T.push({
    id: 'w21602',
    name: '특정 항목을 좋아하는 학생 모두 찾기',
    pages: [2],
    level: 2,
    gen(R) {
      const th = R.pick(THEMES);
      const kinds = R.sample(th.items, 3);
      const names = R.sample(NAMES, 9);
      const leader = names[0];
      const targetKind = kinds[0];
      const otherKinds = [kinds[1], kinds[2]];
      const targetIdx = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8], 2).sort((a, b) => a - b);
      const items = names.map((n, i) => ({
        kind: targetIdx.includes(i) ? targetKind : otherKinds[i % 2],
        name: n
      }));
      const ansNames = `${names[targetIdx[0]]}, ${names[targetIdx[1]]}`;
      const others = names.filter((_, i) => !targetIdx.includes(i));
      const wrongs = [
        `${names[targetIdx[0]]}, ${others[0]}`,
        `${others[1]}, ${names[targetIdx[1]]}`,
        `${others[0]}, ${others[1]}`,
        `${others[2]}, ${others[3]}`,
        `${others[4]}, ${others[5]}`
      ];
      const { choices, answer } = H.choices(R, ansNames, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 ${th.topic}${H.josa(th.topic, '을를')} 조사하였습니다. ${targetKind}${H.josa(targetKind, '을를')} 좋아하는 학생의 이름을 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSurveyE57H',
          input: {
            mode: 'grid',
            title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 ${th.topic}`,
            cols: 3,
            items,
            legend: kinds.map(k => ({ kind: k, label: k }))
          }
        },
        choices,
        answer,
        solution: `${targetKind}${H.josa(targetKind, '을를')} 좋아하는 학생은 ${ansNames}이다.`
      };
    }
  });

  // 묶음 2 - 문항 3, 4 (2단계)
  T.push({
    id: 'w21603',
    name: '조사한 자료에서 전체 학생 수 구하기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const th = R.pick(THEMES);
      const kinds = th.items.slice(0, 4);
      const total = R.pick([12, 15, 16, 18, 20, 21]);
      const cols = total <= 16 ? 4 : 5;
      const names = R.sample(NAMES, total);
      const leader = names[0];
      const groupName = total <= 16 ? '모둠' : '반';
      const items = names.map(n => ({ kind: R.pick(kinds), name: n }));
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} ${groupName} 학생들이 좋아하는 ${th.topic}${H.josa(th.topic, '을를')} 조사하였습니다. ${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} ${groupName} 학생은 모두 몇 명인지 구하세요.`,
        figure: {
          tool: 'drawSurveyE57H',
          input: {
            mode: 'grid',
            title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} ${groupName} 학생들이 좋아하는 ${th.topic}`,
            cols,
            items,
            legend: kinds.map(k => ({ kind: k, label: k }))
          }
        },
        answer: total,
        solution: `조사한 자료의 학생 수를 모두 세어 보면 $${total}$명이다.`
      };
    }
  });

  // 묶음 3, 11 - 문항 5, 17 (3단계)
  T.push({
    id: 'w21604',
    name: '조사한 자료를 보고 표 완성하기',
    pages: [5, 17],
    level: 3,
    gen(R) {
      const th = R.pick(THEMES);
      const kinds = R.sample(th.items, 3);
      const c1 = R.int(3, 6), c2 = R.int(2, 5), c3 = R.int(2, 5);
      const sum = c1 + c2 + c3;
      const names = R.sample(NAMES, sum);
      const leader = names[0];
      const kindList = R.shuffle([
        ...Array(c1).fill(kinds[0]),
        ...Array(c2).fill(kinds[1]),
        ...Array(c3).fill(kinds[2])
      ]);
      const items = names.map((n, i) => ({ kind: kindList[i], name: n }));
      const correct = `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3}$, ㉣ $${sum}$`;
      const wrongs = [
        `㉠ $${c1 + 1}$, ㉡ $${c2 - 1}$, ㉢ $${c3}$, ㉣ $${sum}$`,
        `㉠ $${c1}$, ㉡ $${c2 + 1}$, ㉢ $${c3 - 1}$, ㉣ $${sum}$`,
        `㉠ $${c2}$, ㉡ $${c1}$, ㉢ $${c3}$, ㉣ $${sum}$`,
        `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3}$, ㉣ $${sum + 1}$`,
        `㉠ $${c1 - 1}$, ㉡ $${c2}$, ㉢ $${c3 + 1}$, ㉣ $${sum}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 ${th.topic}${H.josa(th.topic, '을를')} 조사하여 표로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSurveyE57H',
          input: {
            mode: 'grid',
            title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 ${th.topic}`,
            cols: sum <= 12 ? 4 : 5,
            items,
            table: {
              title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 ${th.topic}별 학생 수`,
              headers: [th.topic, kinds[0], kinds[1], kinds[2], '합계'],
              rows: [['학생 수(명)', '㉠', '㉡', '㉢', '㉣']]
            }
          }
        },
        choices,
        answer,
        solution: `${kinds[0]}${H.josa(kinds[0], '은는')} $${c1}$명, ${kinds[1]}${H.josa(kinds[1], '은는')} $${c2}$명, ${kinds[2]}${H.josa(kinds[2], '은는')} $${c3}$명이고 합계는 $${c1}+${c2}+${c3}=${sum}$(명)이다.`
      };
    }
  });

  // 묶음 3 - 문항 6 (3단계)
  T.push({
    id: 'w21605',
    name: '날씨 달력을 보고 표 완성하기',
    pages: [6],
    level: 3,
    gen(R) {
      const mInfo = R.pick([
        { month: 12, days: 31, startCol: 4 },
        { month: 1, days: 31, startCol: 2 },
        { month: 3, days: 31, startCol: 5 },
        { month: 11, days: 30, startCol: 3 }
      ]);
      const c1 = R.int(8, 11), c2 = R.int(6, 9), c3 = R.int(5, 7);
      const c4 = mInfo.days - c1 - c2 - c3;
      const daysWeather = R.shuffle([
        ...Array(c1).fill('맑음'),
        ...Array(c2).fill('흐림'),
        ...Array(c3).fill('비'),
        ...Array(c4).fill('눈')
      ]);
      const sum = mInfo.days;
      const correct = `㉠ $${c2}$, ㉡ $${c3}$, ㉢ $${c4}$, ㉣ $${sum}$`;
      const wrongs = [
        `㉠ $${c2 + 1}$, ㉡ $${c3 - 1}$, ㉢ $${c4}$, ㉣ $${sum}$`,
        `㉠ $${c2 - 1}$, ㉡ $${c3 + 1}$, ㉢ $${c4}$, ㉣ $${sum}$`,
        `㉠ $${c2}$, ㉡ $${c3 + 1}$, ㉢ $${c4 - 1}$, ㉣ $${sum}$`,
        `㉠ $${c2}$, ㉡ $${c3}$, ㉢ $${c4}$, ㉣ $${sum - 1}$`,
        `㉠ $${c3}$, ㉡ $${c2}$, ㉢ $${c4}$, ㉣ $${sum}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `어느 해 $${mInfo.month}$월의 날씨를 조사하였습니다. 자료를 보고 표의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCustomw216',
          input: {
            mode: 'weather',
            month: mInfo.month,
            startCol: mInfo.startCol,
            daysWeather,
            tableCells: [String(c1), '㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `달력에서 날씨별 날수를 세어 보면 흐림은 $${c2}$일, 비는 $${c3}$일, 눈은 $${c4}$일이고 합계는 $${sum}$일이다.`
      };
    }
  });

  // 묶음 4 - 문항 7 (3단계)
  T.push({
    id: 'w21606',
    name: '흩어진 학용품의 수를 세어 표로 나타내기',
    pages: [7],
    level: 3,
    gen(R) {
      const pool = ['연필', '지우개', '가위', '공책', '책', '가방'];
      const kinds = R.sample(pool, 4);
      const c1 = R.int(2, 5), c2 = R.int(1, 4), c3 = R.int(1, 3), c4 = R.int(2, 4);
      const sum = c1 + c2 + c3 + c4;
      const items = R.shuffle([
        ...Array(c1).fill(0).map(() => ({ kind: kinds[0] })),
        ...Array(c2).fill(0).map(() => ({ kind: kinds[1] })),
        ...Array(c3).fill(0).map(() => ({ kind: kinds[2] })),
        ...Array(c4).fill(0).map(() => ({ kind: kinds[3] }))
      ]);
      const correct = `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3}$, ㉣ $${c4}$, ㉤ $${sum}$`;
      const wrongs = [
        `㉠ $${c1 + 1}$, ㉡ $${c2 - 1 > 0 ? c2 - 1 : c2 + 1}$, ㉢ $${c3}$, ㉣ $${c4}$, ㉤ $${sum}$`,
        `㉠ $${c1}$, ㉡ $${c2 + 1}$, ㉢ $${c3}$, ㉣ $${c4 - 1 > 0 ? c4 - 1 : c4 + 1}$, ㉤ $${sum}$`,
        `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3 + 1}$, ㉣ $${c4}$, ㉤ $${sum + 1}$`,
        `㉠ $${c2}$, ㉡ $${c1}$, ㉢ $${c3}$, ㉣ $${c4}$, ㉤ $${sum}$`,
        `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c4}$, ㉣ $${c3}$, ㉤ $${sum}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `학용품의 수를 세어 표로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSurveyE57H',
          input: {
            mode: 'scattered',
            items,
            table: {
              title: '학용품 수',
              headers: ['학용품', kinds[0], kinds[1], kinds[2], kinds[3], '합계'],
              rows: [['학용품 수(개)', '㉠', '㉡', '㉢', '㉣', '㉤']]
            }
          }
        },
        choices,
        answer,
        solution: `${kinds[0]}${H.josa(kinds[0], '은는')} $${c1}$개, ${kinds[1]}${H.josa(kinds[1], '은는')} $${c2}$개, ${kinds[2]}${H.josa(kinds[2], '은는')} $${c3}$개, ${kinds[3]}${H.josa(kinds[3], '은는')} $${c4}$개이고 합계는 $${sum}$개이다.`
      };
    }
  });

  // 묶음 4 - 문항 8 (3단계)
  T.push({
    id: 'w21607',
    name: '놀이 결과를 보고 맞힌 횟수를 표로 나타내기',
    pages: [8],
    level: 3,
    gen(R) {
      const game = R.pick([
        { title: '다트 놀이 결과', countTitle: '화살을 맞힌 횟수', act: '화살을 맞히면' },
        { title: '고리 던지기 결과', countTitle: '고리를 건 횟수', act: '고리를 걸면' },
        { title: '농구 골 넣기 결과', countTitle: '골을 넣은 횟수', act: '골을 넣으면' }
      ]);
      const names = R.sample(NAMES, 3);
      const rounds = 6;
      const counts = [R.int(2, 5), R.int(2, 5), R.int(2, 5)];
      const gridRows = names.map((n, i) => {
        const marks = R.shuffle([
          ...Array(counts[i]).fill('O'),
          ...Array(rounds - counts[i]).fill('X')
        ]);
        return { name: n, marks };
      });
      const [c1, c2, c3] = counts;
      const sum = c1 + c2 + c3;
      const correct = `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3}$, ㉣ $${sum}$`;
      const wrongs = [
        `㉠ $${6 - c1}$, ㉡ $${6 - c2}$, ㉢ $${6 - c3}$, ㉣ $${18 - sum}$`,
        `㉠ $${c1 + 1}$, ㉡ $${c2 - 1}$, ㉢ $${c3}$, ㉣ $${sum}$`,
        `㉠ $${c1}$, ㉡ $${c2 + 1}$, ㉢ $${c3 - 1}$, ㉣ $${sum}$`,
        `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3}$, ㉣ $${sum + 1}$`,
        `㉠ $${c2}$, ㉡ $${c1}$, ㉢ $${c3}$, ㉣ $${sum}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${game.act} ○표, 그렇지 않으면 ×표를 하여 나타낸 것입니다. 표의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphComboE58H',
          input: {
            coinGrid: {
              title: game.title,
              cols: ['1회', '2회', '3회', '4회', '5회', '6회'],
              rows: gridRows
            },
            tables: [
              {
                title: game.countTitle,
                headers: ['이름', names[0], names[1], names[2], '합계'],
                rows: [['횟수(번)', '㉠', '㉡', '㉢', '㉣']]
              }
            ]
          }
        },
        choices,
        answer,
        solution: `○표의 수를 세어 보면 ${names[0]}이는 $${c1}$번, ${names[1]}이는 $${c2}$번, ${names[2]}이는 $${c3}$번이고 합계는 $${sum}$번이다.`
      };
    }
  });

  // 묶음 5 - 문항 9 (3단계)
  T.push({
    id: 'w21608',
    name: '조사한 자료를 보고 특정 항목의 학생 수 구하기',
    pages: [9],
    level: 3,
    gen(R) {
      const th = R.pick(THEMES);
      const kinds = th.items.slice(0, 4);
      const counts = [R.int(2, 5), R.int(2, 5), R.int(1, 3), R.int(1, 3)];
      const sum = counts[0] + counts[1] + counts[2] + counts[3];
      const names = R.sample(NAMES, sum);
      const leader = names[0];
      const kindList = R.shuffle([
        ...Array(counts[0]).fill(kinds[0]),
        ...Array(counts[1]).fill(kinds[1]),
        ...Array(counts[2]).fill(kinds[2]),
        ...Array(counts[3]).fill(kinds[3])
      ]);
      const items = names.map((n, i) => ({ kind: kindList[i], name: n }));
      const askIdx = R.int(0, 3);
      const askKind = kinds[askIdx];
      const ans = counts[askIdx];
      const rowCells = ['학생 수(명)', '', '', '', '', ''];
      rowCells[askIdx + 1] = '□';
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 ${th.topic}${H.josa(th.topic, '을를')} 조사하였습니다. 자료를 보고 ${askKind}${H.josa(askKind, '을를')} 좋아하는 학생은 몇 명인지 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawSurveyE57H',
          input: {
            mode: 'grid',
            title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 ${th.topic}`,
            cols: 4,
            items,
            table: {
              title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 ${th.topic}별 학생 수`,
              headers: [th.topic, kinds[0], kinds[1], kinds[2], kinds[3], '합계'],
              rows: [rowCells]
            }
          }
        },
        answer: ans,
        solution: `조사한 자료에서 ${askKind}${H.josa(askKind, '을를')} 좋아하는 학생 수를 세어 보면 $${ans}$명이다.`
      };
    }
  });

  // 묶음 6 - 문항 10 (2단계)
  T.push({
    id: 'w21609',
    name: '특정 음식을 좋아하는 학생 수 구하기',
    pages: [10],
    level: 2,
    gen(R) {
      const foods = ['김밥', '떡볶이', '어묵', '피자', '만두'];
      const kinds = R.sample(foods, 4);
      const counts = [R.int(2, 5), R.int(2, 4), R.int(2, 4), R.int(1, 3)];
      const sum = counts[0] + counts[1] + counts[2] + counts[3];
      const names = R.sample(NAMES, sum);
      const leader = names[0];
      const kindList = R.shuffle([
        ...Array(counts[0]).fill(kinds[0]),
        ...Array(counts[1]).fill(kinds[1]),
        ...Array(counts[2]).fill(kinds[2]),
        ...Array(counts[3]).fill(kinds[3])
      ]);
      const items = names.map((n, i) => ({ kind: kindList[i], name: n }));
      const askIdx = R.int(0, 3);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 분식을 조사하였습니다. ${kinds[askIdx]}${H.josa(kinds[askIdx], '을를')} 좋아하는 학생은 몇 명인지 구하세요.`,
        figure: {
          tool: 'drawSurveyE57H',
          input: {
            mode: 'grid',
            title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 좋아하는 분식`,
            cols: 4,
            items,
            legend: kinds.map(k => ({ kind: k, label: k }))
          }
        },
        answer: counts[askIdx],
        solution: `그림에서 ${kinds[askIdx]}${H.josa(kinds[askIdx], '을를')} 좋아하는 학생을 세어 보면 $${counts[askIdx]}$명이다.`
      };
    }
  });

  // 묶음 7 - 문항 11, 12 (3단계)
  T.push({
    id: 'w21610',
    name: '자료를 조사하여 표로 나타내는 순서 찾기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const subj = R.pick([
        { topic: '한 달 동안 읽은 책 수', board: '한 달 동안 읽은 책 수' },
        { topic: '좋아하는 운동', board: '좋아하는 운동' },
        { topic: '좋아하는 계절', board: '좋아하는 계절' },
        { topic: '가고 싶은 체험 학습 장소', board: '가고 싶은 체험 학습 장소' }
      ]);
      const steps = [
        { step: 0, type: 'discuss', text: `우리 반 친구들의 ${subj.topic}${H.josa(subj.topic, '을를')} 조사해 보자.` },
        { step: 1, type: 'discuss', text: `어떤 방법으로 조사할까? 붙임딱지를 붙여 달라고 하자.` },
        { step: 2, type: 'sticker', text: `친구들이 각자 해당하는 곳에 붙임딱지를 붙였어.`, boardTitle: subj.board },
        { step: 3, type: 'table', text: `친구들이 붙인 붙임딱지의 수를 세어 표로 나타내어 보자.` }
      ];
      const shuffled = R.shuffle(steps);
      const labels = ['가', '나', '다', '라'];
      const panels = shuffled.map((s, i) => ({
        label: labels[i],
        type: s.type,
        text: s.text,
        ...(s.boardTitle ? { boardTitle: s.boardTitle } : {})
      }));
      const order = [0, 1, 2, 3].map(st => labels[shuffled.findIndex(x => x.step === st)]);
      const correct = `${order[0]} → ${order[1]} → ${order[2]} → ${order[3]}`;
      const wrongs = [
        `${order[0]} → ${order[2]} → ${order[1]} → ${order[3]}`,
        `${order[1]} → ${order[0]} → ${order[2]} → ${order[3]}`,
        `${order[0]} → ${order[1]} → ${order[3]} → ${order[2]}`,
        `${order[2]} → ${order[1]} → ${order[0]} → ${order[3]}`,
        `${order[1]} → ${order[2]} → ${order[0]} → ${order[3]}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `자료를 조사하여 표로 나타내려고 합니다. 순서에 맞게 기호를 차례로 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawOrderPanelsE57H',
          input: {
            panels,
            orderBoxes: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `조사할 주제를 정하고, 조사 방법을 정한 뒤, 붙임딱지로 자료를 조사하여, 수를 세어 표로 나타낸다. 따라서 바른 순서는 ${correct}이다.`
      };
    }
  });

  // 묶음 8 - 문항 13, 14 (3단계)
  T.push({
    id: 'w21611',
    name: '주사위 눈의 횟수를 세어 표 완성하기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const total = R.pick([12, 18]);
      const counts = [1, 1, 1, 1, 1, 1];
      let rem = total - 6;
      while (rem > 0) {
        const idx = R.int(0, 5);
        if (counts[idx] < 5) {
          counts[idx]++;
          rem--;
        }
      }
      const rolls = R.shuffle([
        ...Array(counts[0]).fill(1),
        ...Array(counts[1]).fill(2),
        ...Array(counts[2]).fill(3),
        ...Array(counts[3]).fill(4),
        ...Array(counts[4]).fill(5),
        ...Array(counts[5]).fill(6)
      ]);
      const showTally = total === 12;
      const fmt = (arr) => `㉠ $${arr[0]}$, ㉡ $${arr[1]}$, ㉢ $${arr[2]}$, ㉣ $${arr[3]}$, ㉤ $${arr[4]}$, ㉥ $${arr[5]}$`;
      const correct = fmt(counts);
      const w1 = counts.slice(); w1[0]++; w1[1] = Math.max(1, w1[1] - 1);
      const w2 = counts.slice(); w2[2]++; w2[3] = Math.max(1, w2[3] - 1);
      const w3 = counts.slice(); w3[4]++; w3[5] = Math.max(1, w3[5] - 1);
      const w4 = [counts[1], counts[0], counts[2], counts[3], counts[4], counts[5]];
      const w5 = [counts[0], counts[1], counts[3], counts[2], counts[5], counts[4]];
      const { choices, answer } = H.choices(R, correct, [fmt(w1), fmt(w2), fmt(w3), fmt(w4), fmt(w5)]);
      return {
        question: `주사위를 $${total}$번 굴려서 나온 눈입니다. 나온 눈의 횟수를 표로 나타낼 때 ㉠~㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCustomw216',
          input: {
            mode: 'dice',
            rolls,
            showTally,
            counts,
            blanks: ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥']
          }
        },
        choices,
        answer,
        solution: `주사위의 눈이 $1$부터 $6$까지 나온 횟수를 각각 세어 보면 차례로 $${counts[0]}$번, $${counts[1]}$번, $${counts[2]}$번, $${counts[3]}$번, $${counts[4]}$번, $${counts[5]}$번이다.`
      };
    }
  });

  // 묶음 9 - 문항 15 (4단계)
  T.push({
    id: 'w21612',
    name: '모양을 만든 조각 수를 세어 표로 나타내기',
    pages: [15],
    level: 4,
    gen(R) {
      const cTri = R.int(5, 8), cSq = R.int(2, 4), cRhom = R.int(2, 4), cTrap = R.int(2, 4);
      const sum = cTri + cSq + cRhom + cTrap;
      const pieces = [];
      const hexPts = [
        [[170, 95], [146, 55], [194, 55]],
        [[170, 95], [194, 55], [218, 95]],
        [[170, 95], [218, 95], [194, 135]],
        [[170, 95], [194, 135], [146, 135]],
        [[170, 95], [146, 135], [122, 95]],
        [[170, 95], [122, 95], [146, 55]],
        [[146, 55], [170, 18], [194, 55]],
        [[146, 135], [170, 172], [194, 135]]
      ];
      for (let i = 0; i < cTri; i++) pieces.push({ type: 'tri', pts: hexPts[i] });
      const sqPts = [
        [[92, 55], [122, 55], [122, 85], [92, 85]],
        [[218, 55], [248, 55], [248, 85], [218, 85]],
        [[92, 105], [122, 105], [122, 135], [92, 135]],
        [[218, 105], [248, 105], [248, 135], [218, 135]]
      ];
      for (let i = 0; i < cSq; i++) pieces.push({ type: 'sq', pts: sqPts[i] });
      const rhomPts = [
        [[55, 70], [82, 55], [92, 85], [65, 100]],
        [[258, 55], [285, 70], [275, 100], [248, 85]],
        [[55, 120], [82, 135], [92, 105], [65, 90]],
        [[258, 135], [285, 120], [275, 90], [248, 105]]
      ];
      for (let i = 0; i < cRhom; i++) pieces.push({ type: 'rhom', pts: rhomPts[i] });
      const trapPts = [
        [[85, 22], [135, 22], [146, 48], [74, 48]],
        [[205, 22], [255, 22], [266, 48], [194, 48]],
        [[85, 168], [135, 168], [146, 142], [74, 142]],
        [[205, 168], [255, 168], [266, 142], [194, 142]]
      ];
      for (let i = 0; i < cTrap; i++) pieces.push({ type: 'trap', pts: trapPts[i] });

      pieces.forEach(p => {
        if (p.type !== 'rhom' && p.type !== 'trap') return;
        const x = p.pts.reduce((a, q) => a + q[0], 0) / p.pts.length, y = p.pts.reduce((a, q) => a + q[1], 0) / p.pts.length;
        const [w, h] = p.type === 'rhom' ? [15, 13] : [19, 6];
        p.pts = [[x, y - h], [x + w, y], [x, y + h], [x - w, y]];
        p.type = p.type === 'rhom' ? 'rhomB' : 'rhomT';
      });
      pieces.forEach(p => { p.pts = p.pts.map(([x, y]) => [170 + (x - 170) * 0.9, 2 + y * 0.76]); });
      const correct = `㉠ $${cTri}$, ㉡ $${cSq}$, ㉢ $${cRhom}$, ㉣ $${cTrap}$, ㉤ $${sum}$`;
      const wrongs = [
        `㉠ $${cTri - 1}$, ㉡ $${cSq + 1}$, ㉢ $${cRhom}$, ㉣ $${cTrap}$, ㉤ $${sum}$`,
        `㉠ $${cTri + 1}$, ㉡ $${cSq}$, ㉢ $${cRhom - 1}$, ㉣ $${cTrap}$, ㉤ $${sum}$`,
        `㉠ $${cTri}$, ㉡ $${cSq}$, ㉢ $${cTrap}$, ㉣ $${cRhom}$, ㉤ $${sum}$`,
        `㉠ $${cTri}$, ㉡ $${cSq + 1}$, ㉢ $${cRhom}$, ㉣ $${cTrap}$, ㉤ $${sum + 1}$`,
        `㉠ $${cSq}$, ㉡ $${cTri}$, ㉢ $${cRhom}$, ㉣ $${cTrap}$, ㉤ $${sum}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `여러 조각으로 모양을 만들었습니다. 사용한 조각의 수를 표로 나타낼 때 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPatternRhythmE57H',
          input: {
            mode: 'blocks',
            pieces,
            table: {
              title: '사용한 조각 수',
              headers: ['조각', 'tri', 'sq', 'rhom', 'trap', '합계'],
              values: ['㉠', '㉡', '㉢', '㉣', '㉤']
            }
          }
        },
        choices,
        answer,
        solution: `모양에 사용한 조각 수를 세어 보면 삼각형은 $${cTri}$개, 사각형은 $${cSq}$개, 넓은 마름모는 $${cRhom}$개, 좁은 마름모는 $${cTrap}$개이고 합계는 $${sum}$개이다.`
      };
    }
  });

  // 묶음 10 - 문항 16 (3단계)
  T.push({
    id: 'w21613',
    name: '모양을 만든 조각 수를 세어 표로 나타내기',
    pages: [16],
    level: 3,
    gen(R) {
      const cTri = R.int(3, 5), cSq = R.int(2, 4), cRhom = R.int(2, 3), cTrap = R.int(1, 3);
      const sum = cTri + cSq + cRhom + cTrap;
      const pieces = [];
      const triPts = [
        [[80, 75], [108, 55], [108, 95]],
        [[80, 115], [108, 95], [108, 135]],
        [[235, 35], [205, 55], [235, 55]],
        [[235, 155], [205, 135], [235, 135]],
        [[265, 95], [235, 75], [235, 115]]
      ];
      for (let i = 0; i < cTri; i++) pieces.push({ type: 'tri', pts: triPts[i] });
      const sqPts = [
        [[110, 80], [140, 80], [140, 110], [110, 110]],
        [[142, 80], [172, 80], [172, 110], [142, 110]],
        [[174, 80], [204, 80], [204, 110], [174, 110]],
        [[142, 48], [172, 48], [172, 78], [142, 78]]
      ];
      for (let i = 0; i < cSq; i++) pieces.push({ type: 'sq', pts: sqPts[i] });
      const rhomPts = [
        [[205, 55], [235, 55], [235, 85], [205, 85]],
        [[205, 105], [235, 105], [235, 135], [205, 135]],
        [[142, 112], [172, 112], [172, 142], [142, 142]]
      ];
      for (let i = 0; i < cRhom; i++) pieces.push({ type: 'rhom', pts: rhomPts[i] });
      const trapPts = [
        [[205, 55], [235, 70], [235, 120], [205, 135]],
        [[110, 48], [140, 48], [140, 78], [110, 68]],
        [[110, 142], [140, 142], [140, 112], [110, 122]]
      ];
      for (let i = 0; i < cTrap; i++) pieces.push({ type: 'trap', pts: trapPts[i] });

      pieces.forEach(p => {
        if (p.type !== 'rhom' && p.type !== 'trap') return;
        const x = p.pts.reduce((a, q) => a + q[0], 0) / p.pts.length, y = p.pts.reduce((a, q) => a + q[1], 0) / p.pts.length;
        const [w, h] = p.type === 'rhom' ? [15, 13] : [19, 6];
        p.pts = [[x, y - h], [x + w, y], [x, y + h], [x - w, y]];
        p.type = p.type === 'rhom' ? 'rhomB' : 'rhomT';
      });
      pieces.forEach(p => { p.pts = p.pts.map(([x, y]) => [170 + (x - 170) * 0.9, 2 + y * 0.76]); });
      const correct = `㉠ $${cTri}$, ㉡ $${cSq}$, ㉢ $${cRhom}$, ㉣ $${cTrap}$, ㉤ $${sum}$`;
      const wrongs = [
        `㉠ $${cTri + 1}$, ㉡ $${cSq - 1}$, ㉢ $${cRhom}$, ㉣ $${cTrap}$, ㉤ $${sum}$`,
        `㉠ $${cTri - 1}$, ㉡ $${cSq + 1}$, ㉢ $${cRhom}$, ㉣ $${cTrap}$, ㉤ $${sum}$`,
        `㉠ $${cTri}$, ㉡ $${cSq}$, ㉢ $${cRhom + 1}$, ㉣ $${cTrap}$, ㉤ $${sum + 1}$`,
        `㉠ $${cSq}$, ㉡ $${cTri}$, ㉢ $${cRhom}$, ㉣ $${cTrap}$, ㉤ $${sum}$`,
        `㉠ $${cTri}$, ㉡ $${cSq}$, ㉢ $${cTrap}$, ㉣ $${cRhom}$, ㉤ $${sum}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `여러 조각으로 모양을 만들었습니다. 사용한 조각 수를 표로 나타낼 때 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPatternRhythmE57H',
          input: {
            mode: 'blocks',
            pieces,
            table: {
              title: '사용한 조각 수',
              headers: ['조각', 'tri', 'sq', 'rhom', 'trap', '합계'],
              values: ['㉠', '㉡', '㉢', '㉣', '㉤']
            }
          }
        },
        choices,
        answer,
        solution: `각 조각의 수를 세어 보면 삼각형 $${cTri}$개, 사각형 $${cSq}$개, 넓은 마름모 $${cRhom}$개, 좁은 마름모 $${cTrap}$개이고 합계는 $${sum}$개이다.`
      };
    }
  });

  // 묶음 11 - 문항 18 (3단계)
  T.push({
    id: 'w21614',
    name: '조사한 자료표를 보고 항목별 학생 수 표 완성하기',
    pages: [18],
    level: 3,
    gen(R) {
      const ctx = R.pick([
        { title: '책을 읽은 시간', col: '시간', cats: ['30분', '1시간', '2시간'] },
        { title: '운동한 시간', col: '시간', cats: ['30분', '1시간', '2시간'] },
        { title: '줄넘기한 횟수', col: '횟수', cats: ['30번', '40번', '50번'] }
      ]);
      const c1 = R.int(2, 4), c2 = R.int(2, 4), c3 = 9 - c1 - c2;
      const names = R.sample(NAMES, 9);
      const leader = names[0];
      const vals = R.shuffle([
        ...Array(c1).fill(ctx.cats[0]),
        ...Array(c2).fill(ctx.cats[1]),
        ...Array(c3).fill(ctx.cats[2])
      ]);
      const rawRows = [
        [names[0], vals[0], names[1], vals[1], names[2], vals[2]],
        [names[3], vals[3], names[4], vals[4], names[5], vals[5]],
        [names[6], vals[6], names[7], vals[7], names[8], vals[8]]
      ];
      const correct = `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3}$, ㉣ $9$`;
      const wrongs = [
        `㉠ $${c1 + 1}$, ㉡ $${c2 - 1}$, ㉢ $${c3}$, ㉣ $9$`,
        `㉠ $${c1 - 1}$, ㉡ $${c2 + 1}$, ㉢ $${c3}$, ㉣ $9$`,
        `㉠ $${c1}$, ㉡ $${c2 + 1}$, ㉢ $${c3 - 1}$, ㉣ $9$`,
        `㉠ $${c2}$, ㉡ $${c1}$, ㉢ $${c3}$, ㉣ $9$`,
        `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3}$, ㉣ $10$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 어제 하루 동안 ${ctx.title}${H.josa(ctx.title, '을를')} 조사하였습니다. 자료를 보고 표의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphComboE58H',
          input: {
            tables: [
              {
                title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 ${ctx.title}`,
                headers: ['이름', ctx.col, '이름', ctx.col, '이름', ctx.col],
                rows: rawRows
              },
              {
                title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 ${ctx.title}별 학생 수`,
                headers: [ctx.col, ctx.cats[0], ctx.cats[1], ctx.cats[2], '합계'],
                rows: [['학생 수(명)', '㉠', '㉡', '㉢', '㉣']]
              }
            ]
          }
        },
        choices,
        answer,
        solution: `${ctx.cats[0]}은 $${c1}$명, ${ctx.cats[1]}은 $${c2}$명, ${ctx.cats[2]}은 $${c3}$명이고 합계는 $9$명이다.`
      };
    }
  });

  // 묶음 12 - 문항 19, 20 (3단계)
  T.push({
    id: 'w21615',
    name: '표를 보고 그래프로 나타내는 순서 찾기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const ctx = R.pick([
        { topic: '간식', cats: ['떡볶이', '순대', '튀김'], sym: '○' },
        { topic: '과일', cats: ['사과', '포도', '귤'], sym: '○' },
        { topic: '운동', cats: ['축구', '피구', '줄넘기'], sym: '×' }
      ]);
      const c1 = R.int(4, 8), c2 = R.int(3, 6), c3 = R.int(3, 6);
      const sum = c1 + c2 + c3;
      const leader = R.pick(NAMES);
      const rawSteps = [
        { step: 0, text: `가로와 세로에 어떤 것을 나타낼지 정합니다.` },
        { step: 1, text: `가로와 세로를 각각 몇 칸으로 할지 정합니다.` },
        { step: 2, text: `그래프에 ${ctx.sym}를 자료의 수만큼 나타냅니다.` },
        { step: 3, text: `그래프의 제목을 씁니다.` }
      ];
      const shuffled = R.shuffle(rawSteps);
      const labels = ['가', '나', '다', '라'];
      const lines = shuffled.map((s, i) => `${labels[i]}. ${s.text}`);
      const order = [0, 1, 2, 3].map(st => labels[shuffled.findIndex(x => x.step === st)]);
      const correct = `${order[0]} → ${order[1]} → ${order[2]} → ${order[3]}`;
      const wrongs = [
        `${order[1]} → ${order[0]} → ${order[2]} → ${order[3]}`,
        `${order[0]} → ${order[2]} → ${order[1]} → ${order[3]}`,
        `${order[2]} → ${order[1]} → ${order[0]} → ${order[3]}`,
        `${order[0]} → ${order[1]} → ${order[3]} → ${order[2]}`,
        `${order[3]} → ${order[0]} → ${order[1]} → ${order[2]}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 학생들이 좋아하는 ${ctx.topic}별 학생 수를 표로 나타내었습니다. 표를 보고 그래프로 나타내는 순서에 맞게 기호를 차례로 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawGraphComboE58H',
          input: {
            tables: [
              {
                title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 학생들이 좋아하는 ${ctx.topic}별 학생 수`,
                headers: [ctx.topic, ctx.cats[0], ctx.cats[1], ctx.cats[2], '합계'],
                rows: [['학생 수(명)', c1, c2, c3, sum]]
              }
            ],
            box: { lines }
          }
        },
        choices,
        answer,
        solution: `가로와 세로에 나타낼 것을 정하고(${order[0]}), 칸 수를 정한 뒤(${order[1]}), ${ctx.sym}로 자료의 수만큼 나타내고(${order[2]}), 그래프의 제목을 쓴다(${order[3]}).`
      };
    }
  });

  // 묶음 13 - 문항 21, 22, 23, 24 (3단계)
  T.push({
    id: 'w21616',
    name: '바르게 나타낸 그래프 찾기',
    pages: [21, 22, 23, 24],
    level: 3,
    gen(R) {
      const ctx = R.pick([
        { label: '나라', title: '가고 싶어 하는 나라별 학생 수', cats: ['영국', '독일', '프랑스'] },
        { label: '나라', title: '가고 싶어 하는 나라별 학생 수', cats: ['네덜란드', '중국', '핀란드'] },
        { label: '섬', title: '가고 싶어 하는 섬별 학생 수', cats: ['제주도', '울릉도', '독도'] },
        { label: '산', title: '가고 싶어 하는 산별 학생 수', cats: ['한라산', '설악산', '지리산'] }
      ]);
      const counts = R.shuffle([3, 2, 1]);
      const badCol = counts.findIndex(c => c === 2 || c === 3);
      const topValid = R.pick([true, false]);
      const symTop = R.pick(['O', '/']);
      const symBot = symTop === 'O' ? '/' : 'O';
      const validGraph = topValid ? '(가)' : '(나)';
      const wrongGraph = topValid ? '(나)' : '(가)';
      const maxCat = ctx.cats[counts.indexOf(3)];
      const minCat = ctx.cats[counts.indexOf(1)];
      const midCat = ctx.cats[counts.indexOf(2)];
      const leader = R.pick(NAMES);

      const correct = `바른 그래프: ${validGraph}, 가장 많은 곳: ${maxCat}`;
      const wrongs = [
        `바른 그래프: ${validGraph}, 가장 많은 곳: ${midCat}`,
        `바른 그래프: ${validGraph}, 가장 많은 곳: ${minCat}`,
        `바른 그래프: ${wrongGraph}, 가장 많은 곳: ${maxCat}`,
        `바른 그래프: ${wrongGraph}, 가장 많은 곳: ${midCat}`,
        `바른 그래프: ${wrongGraph}, 가장 많은 곳: ${minCat}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반에서 조사한 결과는 ${ctx.cats.map((cat, i) => `${cat} ${counts[i]}명`).join(', ')}입니다. 이 결과를 바르게 나타낸 그래프의 기호와 학생이 가장 많이 가고 싶어 하는 ${ctx.label}${H.josa(ctx.label, '을를')} 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCustomw216',
          input: {
            mode: 'compareGraphs',
            categories: ctx.cats,
            counts,
            catLabel: ctx.label,
            title: ctx.title,
            topValid,
            symTop,
            symBot,
            badCol
          }
        },
        choices,
        answer,
        solution: `그래프는 아래에서부터 빈칸 없이 차례로 그려야 하므로 바르게 나타낸 그래프는 ${validGraph}이고, 가장 많은 학생이 가고 싶어 하는 ${ctx.label}${H.josa(ctx.label, '은는')} ${maxCat}이다.`
      };
    }
  });

  // 묶음 14 - 문항 25, 26 (2단계)
  T.push({
    id: 'w21617',
    name: '그래프의 가로와 세로에 나타낸 것 알기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const ctx = R.pick([
        { title: '모둠 학생들이 좋아하는 채소별 학생 수', xLabel: '채소', yLabel: '학생 수(명)', yShort: '학생 수', cats: ['당근', '오이', '무', '감자'] },
        { title: '일주일 동안 먹은 과일별 수', xLabel: '과일', yLabel: '수(개)', yShort: '과일 수', cats: ['배', '복숭아', '감', '사과'] },
        { title: '모둠 학생들이 좋아하는 간식별 학생 수', xLabel: '간식', yLabel: '학생 수(명)', yShort: '학생 수', cats: ['떡볶이', '김밥', '만두', '피자'] },
        { title: '모둠 학생들이 좋아하는 꽃별 학생 수', xLabel: '꽃', yLabel: '학생 수(명)', yShort: '학생 수', cats: ['장미', '튤립', '백합', '국화'] }
      ]);
      const counts = [R.int(2, 4), R.int(1, 4), R.int(2, 4), R.int(1, 3)];
      const sym = R.pick(['O', 'X']);
      const correct = `가로: ${ctx.xLabel}, 세로: ${ctx.yShort}`;
      const wrongs = [
        `가로: ${ctx.yShort}, 세로: ${ctx.xLabel}`,
        `가로: ${ctx.xLabel}, 세로: ${ctx.cats[0]}`,
        `가로: ${ctx.cats[0]}, 세로: ${ctx.yShort}`,
        `가로: 합계, 세로: ${ctx.xLabel}`,
        `가로: ${ctx.yShort}, 세로: 합계`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `조사한 자료를 나타낸 그래프입니다. 그래프의 가로와 세로에 나타낸 것을 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphE57H',
          input: {
            graph: {
              title: ctx.title,
              dir: 'v',
              maxVal: 4,
              xLabel: ctx.xLabel,
              yLabel: ctx.yLabel,
              categories: ctx.cats,
              symbol: sym,
              counts
            }
          }
        },
        choices,
        answer,
        solution: `그래프의 가로에는 ${ctx.xLabel}${H.josa(ctx.xLabel, '을를')} 나타내었고, 세로에는 ${ctx.yShort}${H.josa(ctx.yShort, '을를')} 나타내었다.`
      };
    }
  });

  // 묶음 15 - 문항 27 (4단계)
  T.push({
    id: 'w21618',
    name: '그래프를 보고 전체 수와 가장 많은·적은 항목 찾기',
    pages: [27],
    level: 4,
    gen(R) {
      const ctx = R.pick([
        { topic: '악기', verb: '배우고 싶은', cats: ['오카리나', '플루트', '피아노', '단소'] },
        { topic: '운동', verb: '좋아하는', cats: ['줄넘기', '태권도', '수영', '피구'] },
        { topic: '채소', verb: '좋아하는', cats: ['파프리카', '시금치', '당근', '오이'] }
      ]);
      const leader = R.pick(NAMES);
      const rawCounts = R.shuffle([2, 3, 4, 6]);
      const sum = rawCounts.reduce((a, b) => a + b, 0);
      const maxCat = ctx.cats[rawCounts.indexOf(6)];
      const minCat = ctx.cats[rawCounts.indexOf(2)];
      const others = ctx.cats.filter(c => c !== maxCat && c !== minCat);

      const correct = `㉠ $${sum}$, ㉡ ${maxCat}, ㉢ ${minCat}`;
      const wrongs = [
        `㉠ $${sum}$, ㉡ ${minCat}, ㉢ ${maxCat}`,
        `㉠ $${sum}$, ㉡ ${maxCat}, ㉢ ${others[0]}`,
        `㉠ $${sum}$, ㉡ ${others[1]}, ㉢ ${minCat}`,
        `㉠ $${sum + 1}$, ㉡ ${maxCat}, ㉢ ${minCat}`,
        `㉠ $${sum - 1}$, ㉡ ${maxCat}, ㉢ ${minCat}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 학생들이 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '을를')} 조사하여 나타낸 그래프입니다. ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphE57H',
          input: {
            graph: {
              title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 학생들이 ${ctx.verb} ${ctx.topic}별 학생 수`,
              dir: 'h',
              maxVal: 6,
              xLabel: '학생 수(명)',
              yLabel: ctx.topic,
              categories: ctx.cats,
              symbol: '/',
              counts: rawCounts
            },
            footerBox: {
              lines: [
                `• ${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 학생은 모두 ( ㉠ )명입니다.`,
                `• 가장 많은 학생이 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '은는')} ( ㉡ )이고,`,
                `  가장 적은 학생이 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '은는')} ( ㉢ )입니다.`
              ]
            }
          }
        },
        choices,
        answer,
        solution: `전체 학생 수는 $${rawCounts.join('+')}=${sum}$(명)이다. 가장 많은 학생이 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '은는')} ${maxCat}($6$명)이고, 가장 적은 학생이 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '은는')} ${minCat}($2$명)이다.`
      };
    }
  });

  // 묶음 16 - 문항 28 (3단계)
  T.push({
    id: 'w21619',
    name: '그래프를 보고 일기 완성하기',
    pages: [28],
    level: 3,
    gen(R) {
      const ctx = R.pick([
        { topic: '채소', cats: ['파프리카', '시금치', '당근', '오이'] },
        { topic: '과일', cats: ['사과', '포도', '딸기', '복숭아'] },
        { topic: '간식', cats: ['떡볶이', '김밥', '만두', '튀김'] }
      ]);
      const leader = R.pick(NAMES);
      const rawCounts = R.shuffle([2, 3, 4, 5]);
      const maxCat = ctx.cats[rawCounts.indexOf(5)];
      const minCat = ctx.cats[rawCounts.indexOf(2)];
      const others = ctx.cats.filter(c => c !== maxCat && c !== minCat);

      const correct = `㉠ ${maxCat}, ㉡ ${minCat}`;
      const wrongs = [
        `㉠ ${minCat}, ㉡ ${maxCat}`,
        `㉠ ${maxCat}, ㉡ ${others[0]}`,
        `㉠ ${others[0]}, ㉡ ${minCat}`,
        `㉠ ${others[1]}, ㉡ ${minCat}`,
        `㉠ ${maxCat}, ㉡ ${others[1]}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 학생들이 좋아하는 ${ctx.topic}${H.josa(ctx.topic, '을를')} 조사하여 나타낸 그래프입니다. 그래프를 보고 일기의 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphComboE58H',
          input: {
            graph: {
              title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 학생들이 좋아하는 ${ctx.topic}별 학생 수`,
              dir: 'h',
              catLabel: ctx.topic,
              valLabel: '학생 수(명)',
              categories: ctx.cats,
              maxVal: 5,
              symbol: 'X',
              counts: rawCounts
            },
            diary: {
              title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 친구들은 어떤 ${ctx.topic}${H.josa(ctx.topic, '을를')} 좋아할까?`,
              weather: '흐림',
              lines: [
                `우리 반 친구 중 가장 많은 친구들이 좋아하는`,
                `${ctx.topic}${H.josa(ctx.topic, '은는')} ( ㉠ )이고, 가장 적은 친구들이`,
                `좋아하는 ${ctx.topic}${H.josa(ctx.topic, '은는')} ( ㉡ )이다.`
              ]
            }
          }
        },
        choices,
        answer,
        solution: `그래프에서 × 표시가 가장 많은 것은 ${maxCat}($5$명)이고, 가장 적은 것은 ${minCat}($2$명)이다.`
      };
    }
  });

  // 묶음 17 - 문항 29, 30, 31, 32 (3단계)
  T.push({
    id: 'w21620',
    name: '두 반의 표에서 가장 많은 항목 각각 찾기',
    pages: [29, 30, 31, 32],
    level: 3,
    gen(R) {
      const ctx = R.pick([
        { topic: '운동', verb: '좋아하는', cats1: ['줄넘기', '축구', '야구', '피구'], cats2: ['줄넘기', '축구', '농구', '피구'] },
        { topic: '계절', verb: '태어난', cats1: ['봄', '여름', '가을', '겨울'], cats2: ['봄', '여름', '가을', '겨울'] },
        { topic: '색깔', verb: '좋아하는', cats1: ['노랑', '초록', '분홍', '파랑'], cats2: ['노랑', '초록', '빨강', '파랑'] }
      ]);
      const [n1, n2] = R.sample(NAMES, 2);
      const c1 = R.shuffle([3, 4, 5, 8]);
      const c2 = R.shuffle([3, 4, 6, 9]);
      const sum1 = c1.reduce((a, b) => a + b, 0);
      const sum2 = c2.reduce((a, b) => a + b, 0);
      const max1 = ctx.cats1[c1.indexOf(8)];
      const max2 = ctx.cats2[c2.indexOf(9)];
      const min1 = ctx.cats1[c1.indexOf(3)];
      const min2 = ctx.cats2[c2.indexOf(3)];
      const mid1 = ctx.cats1[c1.indexOf(5)];
      const mid2 = ctx.cats2[c2.indexOf(6)];

      const correct = `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 반: ${max1}, ${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 반: ${max2}`;
      const wrongs = [
        `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 반: ${max2}, ${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 반: ${max1}`,
        `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 반: ${max1}, ${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 반: ${mid2}`,
        `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 반: ${mid1}, ${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 반: ${max2}`,
        `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 반: ${min1}, ${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 반: ${min2}`,
        `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 반: ${mid1}, ${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 반: ${mid2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 반과 ${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 반 학생들이 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '을를')} 각각 조사하여 나타낸 표입니다. 두 반에서 가장 많은 학생이 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '은는')} 각각 무엇인지 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphComboE58H',
          input: {
            tables: [
              {
                title: `${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 반 학생들이 ${ctx.verb} ${ctx.topic}별 학생 수`,
                headers: [ctx.topic, ...ctx.cats1, '합계'],
                rows: [['학생 수(명)', ...c1, sum1]]
              },
              {
                title: `${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 반 학생들이 ${ctx.verb} ${ctx.topic}별 학생 수`,
                headers: [ctx.topic, ...ctx.cats2, '합계'],
                rows: [['학생 수(명)', ...c2, sum2]]
              }
            ]
          }
        },
        choices,
        answer,
        solution: `표에서 학생 수가 가장 많은 것을 찾으면 ${n1}${H.josa(n1, '은는') === '은' ? '이네' : '네'} 반은 ${max1}($8$명)이고, ${n2}${H.josa(n2, '은는') === '은' ? '이네' : '네'} 반은 ${max2}($9$명)이다.`
      };
    }
  });

  // 묶음 18 - 문항 33, 34 (4단계)
  T.push({
    id: 'w21621',
    name: '두 반의 표를 보고 전체 학생이 가장 좋아하는 항목 찾기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const ctx = R.pick([
        { place: '놀이공원', topic: '놀이기구', verb: '타고 싶어 하는', cats: ['목마', '보트', '열차', '바이킹'], extra: '관람차' },
        { place: '운동회', topic: '운동 종목', verb: '하고 싶어 하는', cats: ['닭싸움', '줄다리기', '2인 3각', '씨름'], extra: '이어달리기' }
      ]);
      // Ensure one category has the largest sum across class 1 and class 2, while another category might be highest in class 1 alone
      const idxOrder = R.shuffle([0, 1, 2, 3]);
      const c1 = [0, 0, 0, 0], c2 = [0, 0, 0, 0];
      // winner: 6 + 8 = 14
      c1[idxOrder[0]] = 6; c2[idxOrder[0]] = 8;
      // runner-up (highest in class 1): 8 + 4 = 12
      c1[idxOrder[1]] = 8; c2[idxOrder[1]] = 4;
      // third: 5 + 6 = 11
      c1[idxOrder[2]] = 5; c2[idxOrder[2]] = 6;
      // fourth: 3 + 5 = 8
      c1[idxOrder[3]] = 3; c2[idxOrder[3]] = 5;

      const sum1 = c1.reduce((a, b) => a + b, 0);
      const sum2 = c2.reduce((a, b) => a + b, 0);
      const ansCat = ctx.cats[idxOrder[0]];
      const wrongs = [ctx.cats[idxOrder[1]], ctx.cats[idxOrder[2]], ctx.cats[idxOrder[3]], ctx.extra];
      const { choices, answer } = H.choices(R, ansCat, wrongs);
      return {
        question: `$1$반과 $2$반 학생들이 ${ctx.place}에서 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '을를')} 조사하여 나타낸 표입니다. $1$반과 $2$반 학생들이 가장 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '은는')} 무엇인지 고르세요.`,
        figure: {
          tool: 'drawGraphComboE58H',
          input: {
            tables: [
              {
                title: `${ctx.verb} ${ctx.topic}별 1반 학생 수`,
                headers: [ctx.topic, ...ctx.cats, '합계'],
                rows: [['학생 수(명)', ...c1, sum1]]
              },
              {
                title: `${ctx.verb} ${ctx.topic}별 2반 학생 수`,
                headers: [ctx.topic, ...ctx.cats, '합계'],
                rows: [['학생 수(명)', ...c2, sum2]]
              }
            ]
          }
        },
        choices,
        answer,
        solution: `$1$반과 $2$반의 학생 수를 더하면 ${ctx.cats.map((c, i) => `${c} $${c1[i]}+${c2[i]}=${c1[i] + c2[i]}$(명)`).join(', ')}이므로 가장 많은 학생이 ${ctx.verb} 것은 ${ansCat}이다.`
      };
    }
  });

  // 묶음 19 - 문항 35, 36 (3단계)
  T.push({
    id: 'w21622',
    name: '그래프에서 가장 많은·적은 항목 찾기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const ctx = R.pick([
        { topic: '악기', verb: '배우고 싶은', cats: ['리코더', '바이올린', '오카리나', '피아노'], extra: '장구' },
        { topic: '계절', verb: '좋아하는', cats: ['봄', '여름', '가을', '겨울'], extra: '장마철' },
        { topic: '과일', verb: '좋아하는', cats: ['사과', '포도', '딸기', '귤'], extra: '수박' }
      ]);
      const askMax = R.pick([true, false]);
      const leader = R.pick(NAMES);
      const counts = R.shuffle([1, 2, 3, 5]);
      const ansCat = ctx.cats[counts.indexOf(askMax ? 5 : 1)];
      const wrongs = [...ctx.cats.filter(c => c !== ansCat), ctx.extra];
      const { choices, answer } = H.choices(R, ansCat, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '을를')} 조사하여 나타낸 그래프입니다. 가장 ${askMax ? '많은' : '적은'} 학생이 ${ctx.verb} ${ctx.topic}${H.josa(ctx.topic, '은는')} 무엇인지 고르세요.`,
        figure: {
          tool: 'drawGraphE57H',
          input: {
            graph: {
              title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 모둠 학생들이 ${ctx.verb} ${ctx.topic}별 학생 수`,
              dir: 'v',
              maxVal: 5,
              xLabel: ctx.topic,
              yLabel: '학생 수(명)',
              categories: ctx.cats,
              symbol: 'O',
              counts
            }
          }
        },
        choices,
        answer,
        solution: `그래프에서 ○ 표시가 가장 ${askMax ? '많은' : '적은'} 것을 찾으면 ${ansCat}($${askMax ? 5 : 1}$명)이다.`
      };
    }
  });

  // 묶음 20 - 문항 37, 38 (3단계)
  T.push({
    id: 'w21623',
    name: '그래프에서 기준보다 많은 항목 모두 찾기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const ctx = R.pick([
        { topic: '과자', cats: ['초코 과자', '감자 과자', '새우 과자', '양파 과자'] },
        { topic: '과일', cats: ['딸기', '수박', '배', '감'] },
        { topic: '채소', cats: ['당근', '오이', '무', '감자'] }
      ]);
      const leader = R.pick(NAMES);
      const cut = R.pick([2, 3]);
      const highVals = cut === 2 ? [3, 4] : [4, 5];
      const lowVals = cut === 2 ? [1, 2] : [2, 3];
      const highIdx = R.sample([0, 1, 2, 3], 2).sort((a, b) => a - b);
      const lowIdx = [0, 1, 2, 3].filter(i => !highIdx.includes(i));
      const counts = [0, 0, 0, 0];
      counts[highIdx[0]] = highVals[0];
      counts[highIdx[1]] = highVals[1];
      counts[lowIdx[0]] = lowVals[0];
      counts[lowIdx[1]] = lowVals[1];

      const correct = `${ctx.cats[highIdx[0]]}, ${ctx.cats[highIdx[1]]}`;
      const wrongs = [
        `${ctx.cats[highIdx[0]]}, ${ctx.cats[lowIdx[0]]}`,
        `${ctx.cats[lowIdx[0]]}, ${ctx.cats[highIdx[1]]}`,
        `${ctx.cats[lowIdx[0]]}, ${ctx.cats[lowIdx[1]]}`,
        `${ctx.cats[highIdx[0]]}, ${ctx.cats[lowIdx[1]]}`,
        `${ctx.cats[lowIdx[1]]}, ${ctx.cats[highIdx[1]]}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 학생들이 좋아하는 ${ctx.topic}${H.josa(ctx.topic, '을를')} 조사하여 나타낸 그래프입니다. $${cut}$명보다 많은 학생들이 좋아하는 ${ctx.topic}${H.josa(ctx.topic, '을를')} 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphE57H',
          input: {
            graph: {
              title: `좋아하는 ${ctx.topic}별 학생 수`,
              dir: 'v',
              maxVal: 5,
              xLabel: ctx.topic,
              yLabel: '학생 수(명)',
              categories: ctx.cats,
              symbol: 'O',
              counts
            }
          }
        },
        choices,
        answer,
        solution: `$${cut}$명보다 많은 학생이 좋아하는 ${ctx.topic}${H.josa(ctx.topic, '은는')} ○가 $${cut + 1}$개 이상인 ${correct}이다.`
      };
    }
  });

  // 묶음 21 - 문항 39 (4단계)
  T.push({
    id: 'w21624',
    name: '주사위 눈 그래프에서 두 번째로 많은 눈의 수 구하기',
    pages: [39],
    level: 4,
    gen(R) {
      const rank = R.pick(['두 번째로 많은', '두 번째로 적은']);
      const counts = R.shuffle([1, 2, 3, 4, 5, 2]);
      // Make sure top 2 or bottom 2 are unique!
      const uniqueCounts = R.shuffle([1, 2, 3, 4, 5, 6]);
      // Max val 5: let's use [1, 2, 3, 4, 5] and one duplicate in the middle (e.g. 3)
      const vals = R.shuffle([1, 2, 3, 3, 4, 5]);
      const targetVal = rank === '두 번째로 많은' ? 4 : 2;
      const ans = vals.indexOf(targetVal) + 1;
      return {
        question: `주사위를 여러 번 굴려서 나온 눈의 횟수를 나타낸 그래프입니다. 나온 횟수가 ${rank} 눈의 수를 구하세요.`,
        figure: {
          tool: 'drawGraphE57H',
          input: {
            graph: {
              title: '나온 눈의 횟수',
              dir: 'h',
              maxVal: 5,
              xLabel: '횟수(번)',
              yLabel: '눈',
              categories: ['6', '5', '4', '3', '2', '1'],
              symbol: 'O',
              counts: [vals[5], vals[4], vals[3], vals[2], vals[1], vals[0]],
              diceAxis: true
            }
          }
        },
        answer: ans,
        solution: `나온 횟수가 가장 ${rank.includes('많은') ? '많은 눈은 $5$번이고, 두 번째로 많은 눈은 $4$번 나온' : '적은 눈은 $1$번이고, 두 번째로 적은 눈은 $2$번 나온'} $${ans}$이다.`
      };
    }
  });

  // 묶음 21 - 문항 40 (4단계)
  T.push({
    id: 'w21625',
    name: '그래프에서 두 번째로 많은·적은 항목 찾기',
    pages: [40],
    level: 4,
    gen(R) {
      const ctx = R.pick([
        { topic: '음료수', cats: ['주스', '우유', '콜라', '코코아'], extra: '사이다' },
        { topic: '과일', cats: ['사과', '포도', '복숭아', '귤'], extra: '수박' },
        { topic: '운동', cats: ['축구', '피구', '줄넘기', '농구'], extra: '야구' }
      ]);
      const leader = R.pick(NAMES);
      const rank = R.pick(['두 번째로 많은', '두 번째로 적은']);
      const counts = R.shuffle([1, 3, 4, 5]);
      const targetCnt = rank === '두 번째로 많은' ? 4 : 3;
      const ansCat = ctx.cats[counts.indexOf(targetCnt)];
      const wrongs = [...ctx.cats.filter(c => c !== ansCat), ctx.extra];
      const { choices, answer } = H.choices(R, ansCat, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 학생들이 좋아하는 ${ctx.topic}${H.josa(ctx.topic, '을를')} 조사하여 나타낸 그래프입니다. 좋아하는 학생 수가 ${rank} ${ctx.topic}${H.josa(ctx.topic, '은는')} 무엇인지 고르세요.`,
        figure: {
          tool: 'drawGraphE57H',
          input: {
            graph: {
              title: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 반 학생들이 좋아하는 ${ctx.topic}별 학생 수`,
              dir: 'v',
              maxVal: 5,
              xLabel: ctx.topic,
              yLabel: '학생 수(명)',
              categories: ctx.cats,
              symbol: 'O',
              counts
            }
          }
        },
        choices,
        answer,
        solution: `학생 수를 비교하면 $5 > 4 > 3 > 1$이므로 좋아하는 학생 수가 ${rank} ${ctx.topic}${H.josa(ctx.topic, '은는')} $${targetCnt}$명인 ${ansCat}이다.`
      };
    }
  });

  // 묶음 22, 24, 26 - 문항 41, 43, 45 (4단계)
  T.push({
    id: 'w21626',
    name: '날씨 달력을 보고 표와 그래프로 나타내기',
    pages: [41, 43, 45],
    level: 4,
    gen(R) {
      const startCol = R.int(0, 5);
      const totalDays = 28;
      const c1 = R.int(7, 8), c2 = R.int(6, 8), c3 = R.int(5, 7);
      const c4 = totalDays - c1 - c2 - c3;
      const daysWeather = R.shuffle([
        ...Array(c1).fill('맑음'),
        ...Array(c2).fill('흐림'),
        ...Array(c3).fill('비'),
        ...Array(c4).fill('눈')
      ]);
      const correct = `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3}$, ㉣ $${c4}$, ㉤ $28$`;
      const wrongs = [
        `㉠ $${c1 + 1}$, ㉡ $${c2 - 1}$, ㉢ $${c3}$, ㉣ $${c4}$, ㉤ $28$`,
        `㉠ $${c1 - 1}$, ㉡ $${c2 + 1}$, ㉢ $${c3}$, ㉣ $${c4}$, ㉤ $28$`,
        `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3 + 1}$, ㉣ $${c4 - 1}$, ㉤ $28$`,
        `㉠ $${c2}$, ㉡ $${c1}$, ㉢ $${c3}$, ㉣ $${c4}$, ㉤ $28$`,
        `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${c3}$, ㉣ $${c4}$, ㉤ $30$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `어느 해 $2$월 날씨를 조사하여 표와 그래프로 나타내려고 합니다. 표의 빈칸(㉠~㉤)과 그래프에 날씨별로 그려야 할 ×의 수(㉠~㉣)에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCustomw216',
          input: {
            mode: 'weather',
            month: 2,
            startCol,
            daysWeather,
            tableCells: ['㉠', '㉡', '㉢', '㉣', '㉤'],
            showEmptyGraph: true,
            maxVal: Math.max(8, ...['맑음', '흐림', '비', '눈'].map(k => daysWeather.filter(w => w === k).length))
          }
        },
        choices,
        answer,
        solution: `달력에서 날씨별 날수를 세어 보면 맑음 $${c1}$일, 흐림 $${c2}$일, 비 $${c3}$일, 눈 $${c4}$일이고 합계는 $28$일이다. 그래프에도 각 날수만큼 ×를 그린다.`
      };
    }
  });

  // 묶음 23 - 문항 42 (3단계)
  T.push({
    id: 'w21627',
    name: '날씨 달력과 표를 보고 그래프에 그릴 기호 수 구하기',
    pages: [42],
    level: 3,
    gen(R) {
      const mInfo = R.pick([
        { month: 12, days: 31, startCol: 4 },
        { month: 1, days: 31, startCol: 1 },
        { month: 11, days: 30, startCol: 2 }
      ]);
      const c1 = R.int(8, 9), c2 = R.int(7, 8), c3 = R.int(6, 7);
      const c4 = mInfo.days - c1 - c2 - c3;
      const daysWeather = R.shuffle([
        ...Array(c1).fill('맑음'),
        ...Array(c2).fill('흐림'),
        ...Array(c3).fill('비'),
        ...Array(c4).fill('눈')
      ]);
      const correct = `맑음: $${c1}$개, 흐림: $${c2}$개, 비: $${c3}$개, 눈: $${c4}$개`;
      const wrongs = [
        `맑음: $${c1 - 1}$개, 흐림: $${c2 + 1}$개, 비: $${c3}$개, 눈: $${c4}$개`,
        `맑음: $${c1}$개, 흐림: $${c2 - 1}$개, 비: $${c3 + 1}$개, 눈: $${c4}$개`,
        `맑음: $${c2}$개, 흐림: $${c1}$개, 비: $${c3}$개, 눈: $${c4}$개`,
        `맑음: $${c1}$개, 흐림: $${c2}$개, 비: $${c4}$개, 눈: $${c3}$개`,
        `맑음: $${c1 + 1}$개, 흐림: $${c2}$개, 비: $${c3 - 1}$개, 눈: $${c4}$개`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `어느 해 $${mInfo.month}$월의 날씨를 조사하여 나타낸 표입니다. 표를 보고 ○를 이용하여 그래프로 나타낼 때 날씨별로 ○를 몇 개씩 그려야 하는지 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCustomw216',
          input: {
            mode: 'weather',
            month: mInfo.month,
            startCol: mInfo.startCol,
            daysWeather,
            tableCells: [String(c1), String(c2), String(c3), String(c4), String(mInfo.days)],
            showEmptyGraph: true,
            maxVal: Math.max(9, ...['맑음', '흐림', '비', '눈'].map(k => daysWeather.filter(w => w === k).length))
          }
        },
        choices,
        answer,
        solution: `표의 날수만큼 ○를 그려야 하므로 맑음 $${c1}$개, 흐림 $${c2}$개, 비 $${c3}$개, 눈 $${c4}$개를 그려야 한다.`
      };
    }
  });

  // 묶음 25 - 문항 44 (3단계)
  T.push({
    id: 'w21628',
    name: '과목별 시간 수 표를 보고 그래프에 그릴 기호 수 구하기',
    pages: [44],
    level: 3,
    gen(R) {
      const cats = ['국어', '수학', '통합', '창·체'];
      const c1 = R.int(5, 7), c2 = R.int(4, 6), c3 = R.int(5, 7), c4 = R.int(3, 5);
      const sum = c1 + c2 + c3 + c4;
      const correct = `국어: $${c1}$개, 수학: $${c2}$개, 통합: $${c3}$개, 창·체: $${c4}$개`;
      const wrongs = [
        `국어: $${c1 - 1}$개, 수학: $${c2 + 1}$개, 통합: $${c3}$개, 창·체: $${c4}$개`,
        `국어: $${c1}$개, 수학: $${c2}$개, 통합: $${c3 - 1}$개, 창·체: $${c4 + 1}$개`,
        `국어: $${c2}$개, 수학: $${c1}$개, 통합: $${c3}$개, 창·체: $${c4}$개`,
        `국어: $${c1}$개, 수학: $${c3}$개, 통합: $${c2}$개, 창·체: $${c4}$개`,
        `국어: $${c1 + 1}$개, 수학: $${c2}$개, 통합: $${c3}$개, 창·체: $${c4 - 1}$개`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `과목별 시간 수를 나타낸 표를 보고 ○를 이용하여 그래프로 나타내려고 합니다. 과목별로 ○를 몇 개씩 그려야 하는지 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphComboE58H',
          input: {
            tables: [
              {
                title: '과목별 시간 수',
                headers: ['과목', ...cats, '합계'],
                rows: [['수(시간)', c1, c2, c3, c4, sum]]
              }
            ],
            graph: {
              title: '과목별 시간 수',
              dir: 'v',
              catLabel: '과목',
              valLabel: '수(시간)',
              categories: cats,
              maxVal: 7,
              symbol: 'O',
              counts: []
            }
          }
        },
        choices,
        answer,
        solution: `표의 과목별 시간 수만큼 ○를 그려야 하므로 국어 $${c1}$개, 수학 $${c2}$개, 통합 $${c3}$개, 창·체 $${c4}$개를 그려야 한다.`
      };
    }
  });

  // 묶음 27 - 문항 46 (3단계)
  T.push({
    id: 'w21629',
    name: '학급 시간표와 표를 보고 그래프에 그릴 기호 수 구하기',
    pages: [46],
    level: 3,
    gen(R) {
      const leader = R.pick(NAMES);
      const cats = ['국어', '수학', '통합', '창·체'];
      const c1 = R.int(6, 7), c2 = R.int(4, 6), c3 = R.int(5, 7);
      const c4 = 22 - c1 - c2 - c3;
      const pool = R.shuffle([
        ...Array(c1).fill('국어'),
        ...Array(c2).fill('수학'),
        ...Array(c3).fill('통합'),
        ...Array(c4).fill('창·체')
      ]);
      const periods = [
        [pool[0], pool[1], pool[2], pool[3], pool[4]],
        [pool[5], pool[6], pool[7], pool[8], pool[9]],
        [pool[10], pool[11], pool[12], pool[13], pool[14]],
        [pool[15], pool[16], pool[17], pool[18], pool[19]],
        ['', pool[20], '', pool[21], '']
      ];
      const correct = `국어: $${c1}$개, 수학: $${c2}$개, 통합: $${c3}$개, 창·체: $${c4}$개`;
      const wrongs = [
        `국어: $${c1 - 1}$개, 수학: $${c2 + 1}$개, 통합: $${c3}$개, 창·체: $${c4}$개`,
        `국어: $${c1}$개, 수학: $${c2 - 1}$개, 통합: $${c3 + 1}$개, 창·체: $${c4}$개`,
        `국어: $${c2}$개, 수학: $${c1}$개, 통합: $${c3}$개, 창·체: $${c4}$개`,
        `국어: $${c1}$개, 수학: $${c2}$개, 통합: $${c4}$개, 창·체: $${c3}$개`,
        `국어: $${c1}$개, 수학: $${c2 + 1}$개, 통합: $${c3}$개, 창·체: $${c4 - 1}$개`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${leader}${H.josa(leader, '은는') === '은' ? '이네' : '네'} 학급 시간표와 표입니다. 표를 보고 ○를 이용하여 그래프로 나타낼 때 과목별로 ○를 몇 개씩 그려야 하는지 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphComboE58H',
          input: {
            timetable: {
              title: '학급 시간표',
              days: ['월', '화', '수', '목', '금'],
              periods
            },
            tables: [
              {
                title: '과목별 시간 수',
                headers: ['과목', ...cats, '합계'],
                rows: [['수(시간)', c1, c2, c3, c4, 22]]
              }
            ],
            graph: {
              title: '과목별 시간 수',
              dir: 'v',
              catLabel: '과목',
              valLabel: '수(시간)',
              categories: cats,
              maxVal: 7,
              symbol: 'O',
              counts: []
            }
          }
        },
        choices,
        answer,
        solution: `표에 나타난 과목별 시간 수에 맞게 국어는 $${c1}$개, 수학은 $${c2}$개, 통합은 $${c3}$개, 창·체는 $${c4}$개의 ○를 그려야 한다.`
      };
    }
  });

  return {
    unit: 'w216',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w216',e)}}
