// ---- w211
if(!CALLS['w211']){CALLS['w211']=1;try{
/**
 * drawColorGridw211(input) : 수 격자판에서 일부 칸을 색칠한 표를 그린다.
 * 필드: { grid: (number|string)[][], colored: [number, number][] }
 * 예시: { "grid": [[28, 6, 36], [8, 7, 25]], "colored": [[0,0], [0,2], [1,1]] }
 */
function drawColorGridw211(input) {
  const grid = input.grid || [];
  const rows = grid.length, cols = (grid[0] || []).length;
  const set = new Set((input.colored || []).map(p => p[0] + ',' + p[1]));
  const cell = 42, pad = 12;
  const W = cols * cell + pad * 2, H = rows * cell + pad * 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = pad + c * cell, y = pad + r * cell;
      const isCol = set.has(r + ',' + c);
      const fill = isCol ? '#AEDDCF' : '#FFFFFF';
      s += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${fill}" stroke="#176E5C" stroke-width="1.5"/>`;
      s += `<text x="${x + cell / 2}" y="${y + cell / 2 + 6}" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">${grid[r][c]}</text>`;
    }
  }
  s += '</svg>';
  return s;
}

/**
 * drawPathGridw211(input) : 출발에서 도착까지 수를 선으로 이은 격자판을 그린다.
 * 필드: { grid: (number|string)[][], path: [number, number][] }
 * 예시: { "grid": [[7,14,17,30],[10,21,28,35]], "path": [[0,0],[0,1],[1,1],[1,2]] }
 */
function drawPathGridw211(input) {
  const grid = input.grid || [];
  const path = input.path || [];
  const rows = grid.length, cols = (grid[0] || []).length;
  const cw = 56, ch = 46, padX = 44, padY = 14;
  const W = cols * cw + padX * 2, H = rows * ch + padY * 2;
  const cx = c => padX + c * cw + cw / 2;
  const cy = r => padY + r * ch + ch / 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (c + 1 < cols) s += `<line x1="${cx(c)}" y1="${cy(r)}" x2="${cx(c + 1)}" y2="${cy(r)}" stroke="#D9F0E9" stroke-width="4"/>`;
      if (r + 1 < rows) s += `<line x1="${cx(c)}" y1="${cy(r)}" x2="${cx(c)}" y2="${cy(r + 1)}" stroke="#D9F0E9" stroke-width="4"/>`;
    }
  }
  if (path.length > 0) {
    const p0 = path[0], pL = path[path.length - 1];
    s += `<text x="${padX - 18}" y="${cy(p0[0]) + 5}" text-anchor="middle" font-size="14" font-family="sans-serif" font-weight="bold" fill="#176E5C">출발</text>`;
    s += `<line x1="${padX - 4}" y1="${cy(p0[0])}" x2="${cx(p0[1]) - 22}" y2="${cy(p0[0])}" stroke="#E2553A" stroke-width="3"/>`;
    for (let i = 0; i < path.length - 1; i++) {
      const [r1, c1] = path[i], [r2, c2] = path[i + 1];
      s += `<line x1="${cx(c1)}" y1="${cy(r1)}" x2="${cx(c2)}" y2="${cy(r2)}" stroke="#E2553A" stroke-width="3.5"/>`;
    }
    s += `<line x1="${cx(pL[1]) + 22}" y1="${cy(pL[0])}" x2="${W - padX + 4}" y2="${cy(pL[0])}" stroke="#E2553A" stroke-width="3"/>`;
    s += `<text x="${W - padX + 18}" y="${cy(pL[0]) + 5}" text-anchor="middle" font-size="14" font-family="sans-serif" font-weight="bold" fill="#176E5C">도착</text>`;
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = cx(c) - 22, y = cy(r) - 16;
      s += `<rect x="${x}" y="${y}" width="44" height="32" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
      s += `<text x="${cx(c)}" y="${cy(r) + 6}" text-anchor="middle" font-size="16" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">${grid[r][c]}</text>`;
    }
  }
  s += '</svg>';
  return s;
}

/**
 * drawJumpBarw211(input) : 일정한 길이(cm)로 여러 번 뛴 막대와 호 그림을 그린다.
 * 필드: { stepCm: number, count: number, eq?: string }
 * 예시: { "stepCm": 9, "count": 3, "eq": "9 × ㉠ = ㉡ (cm)" }
 */
function drawJumpBarw211(input) {
  const stepCm = input.stepCm || 9;
  const count = input.count || 3;
  const W = 330, H = input.eq ? 115 : 85;
  const x0 = 18, x1 = W - 26, barY = 50, barW = x1 - x0;
  const seg = barW / count;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="${x0}" y="${barY}" width="${barW}" height="12" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<rect x="${x0}" y="${barY}" width="${barW}" height="4" fill="#ED764B"/>`;
  const fontSize = count >= 8 ? 12 : 15;
  for (let i = 0; i <= count; i++) {
    const x = x0 + i * seg;
    s += `<line x1="${x}" y1="${barY - 4}" x2="${x}" y2="${barY + 6}" stroke="#1B3A5B" stroke-width="1.5"/>`;
  }
  for (let i = 0; i < count; i++) {
    const sx = x0 + i * seg, ex = sx + seg, mx = (sx + ex) / 2;
    s += `<path d="M ${sx + 2} ${barY - 4} Q ${mx} ${barY - 26} ${ex - 2} ${barY - 4}" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,2"/>`;
    s += `<text x="${mx}" y="${barY - 22}" text-anchor="middle" font-size="${fontSize}" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">${stepCm} cm</text>`;
  }
  s += `<circle cx="${x1 + 8}" cy="${barY - 6}" r="6" fill="#ED764B" stroke="#176E5C" stroke-width="1.2"/>`;
  if (input.eq) {
    s += `<text x="${W / 2}" y="${H - 12}" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">${input.eq}</text>`;
  }
  s += '</svg>';
  return s;
}

/**
 * drawCenterWheelw211(input) : 가운데 수와 곱셈 연산으로 바깥 칸을 채우는 원형 곱셈 바퀴를 그린다.
 * 필드: { center: number|string, items: { op: string, outer: number|string }[] } (4개)
 * 예시: { "center": 1, "items": [{"op":"× 5","outer":5},{"op":"× 3","outer":"㉠"},{"op":"× 9","outer":"㉡"},{"op":"× 8","outer":"㉢"}] }
 */
function drawCenterWheelw211(input) {
  const W = 220, H = 220, cx = 110, cy = 110;
  const rOut = 92, rMid = 56, rIn = 24;
  const items = input.items || [];
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<circle cx="${cx}" cy="${cy}" r="${rOut}" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${rMid}" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<line x1="${cx - rOut}" y1="${cy}" x2="${cx + rOut}" y2="${cy}" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<line x1="${cx}" y1="${cy - rOut}" x2="${cx}" y2="${cy + rOut}" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${rIn}" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>`;
  s += `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="18" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">${input.center}</text>`;
  const dirs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (let i = 0; i < 4 && i < items.length; i++) {
    const [dx, dy] = dirs[i];
    const r1 = (rIn + rMid) / 2, r2 = (rMid + rOut) / 2;
    const x1 = cx + dx * r1 * 0.707, y1 = cy + dy * r1 * 0.707;
    const x2 = cx + dx * r2 * 0.707, y2 = cy + dy * r2 * 0.707;
    s += `<text x="${x1}" y="${y1 + 5}" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">${items[i].op}</text>`;
    s += `<text x="${x2}" y="${y2 + 6}" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">${items[i].outer}</text>`;
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawColorGridw211,
  drawPathGridw211,
  drawJumpBarw211,
  drawCenterWheelw211
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계
  T.push({
    id: 'w21101',
    name: '곱셈구구의 값 알맞게 짝 짓기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const dan = R.pick([6, 7, 8, 9]);
      const bs = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3);
      const prods = bs.map(b => dan * b);
      const perm = R.shuffle([0, 1, 2]);
      const labels = ['가', '나', '다'];
      const rightItems = perm.map((idx, i) => ({ label: labels[i], text: String(prods[idx]) }));
      const ansLabels = [0, 1, 2].map(i => labels[perm.indexOf(i)]);
      const correct = `(1) ${ansLabels[0]}, (2) ${ansLabels[1]}, (3) ${ansLabels[2]}`;
      const allPerms = [
        [0, 1, 2], [0, 2, 1], [1, 0, 2],
        [1, 2, 0], [2, 0, 1], [2, 1, 0]
      ];
      const wrongs = allPerms
        .map(p => `(1) ${labels[p[0]]}, (2) ${labels[p[1]]}, (3) ${labels[p[2]]}`)
        .filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${dan}$단 곱셈구구의 값을 찾아 알맞게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMulTableDiagramE46H',
          input: {
            mode: 'textBox',
            lines: [
              `(1) ${dan} × ${bs[0]}     ${rightItems[0].label}. ${rightItems[0].text}`,
              `(2) ${dan} × ${bs[1]}     ${rightItems[1].label}. ${rightItems[1].text}`,
              `(3) ${dan} × ${bs[2]}     ${rightItems[2].label}. ${rightItems[2].text}`
            ],
            cols: 1
          }
        },
        choices,
        answer,
        solution: `$${dan} \\times ${bs[0]} = ${prods[0]}$, $${dan} \\times ${bs[1]} = ${prods[1]}$, $${dan} \\times ${bs[2]} = ${prods[2]}$이므로 알맞게 짝 지은 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 2 (번호 3) - 2단계
  T.push({
    id: 'w21102',
    name: '수직선을 보고 곱셈식 나타내기',
    pages: [3],
    level: 2,
    gen(R) {
      const dan = R.pick([6, 7, 8, 9]);
      const count = R.int(3, 7);
      const total = dan * count;
      const correct = `㉠ $${count}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${count}$, ㉡ $${total + dan}$`,
        `㉠ $${count}$, ㉡ $${total - dan}$`,
        `㉠ $${count + 1}$, ㉡ $${total + dan}$`,
        `㉠ $${count - 1}$, ㉡ $${total - dan}$`,
        `㉠ $${count + 1}$, ㉡ $${total}$`,
        `㉠ $${dan}$, ㉡ $${total}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'numberLine',
            start: 0,
            end: total,
            step: dan,
            majorStep: dan,
            jumps: { count, size: dan },
            eq: `${dan} × ㉠ = ㉡`
          }
        },
        choices,
        answer,
        solution: `$${dan}$씩 $${count}$번 뛰었으므로 $${dan} \\times ${count} = ${total}$이다. 따라서 ㉠은 $${count}$, ㉡은 $${total}$이다.`
      };
    }
  });

  // 묶음 3 (번호 4) - 3단계
  T.push({
    id: 'w21103',
    name: '색 테이프의 전체 길이를 곱셈식으로 나타내기',
    pages: [4],
    level: 3,
    gen(R) {
      const len = R.pick([6, 7, 8, 9]);
      const cnt = R.int(4, 9);
      const total = len * cnt;
      const correct = `㉠ $${cnt}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${cnt}$, ㉡ $${total + len}$`,
        `㉠ $${cnt}$, ㉡ $${total - len}$`,
        `㉠ $${cnt - 1}$, ㉡ $${total - len}$`,
        `㉠ $${cnt + 1}$, ㉡ $${total + len}$`,
        `㉠ $${cnt - 1}$, ㉡ $${total}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `길이가 $${len}\\text{ cm}$인 색 테이프 $${cnt}$개를 겹치지 않게 이었습니다. 색 테이프의 전체 길이는 몇 $\\text{cm}$인지 곱셈식으로 나타낼 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        choices,
        answer,
        solution: `$${len}\\text{ cm}$인 색 테이프가 $${cnt}$개이므로 $${len} \\times ${cnt} = ${total}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 4 - 유형 A (번호 5, 7) - 4단계: 격자판에서 잘못 색칠한 수 찾기
  T.push({
    id: 'w21104',
    name: '곱셈구구의 값에서 잘못 색칠한 수 찾기',
    pages: [5, 7],
    level: 4,
    gen(R) {
      const dan = R.pick([6, 7, 8, 9]);
      const mults = [];
      for (let i = 1; i <= 9; i++) mults.push(dan * i);
      const nonMults = [];
      for (let v = 11; v <= 89; v++) {
        if (v % dan !== 0) nonMults.push(v);
      }
      const pickedMults = R.sample(mults, 7);
      const wrongColored = R.sample(nonMults, 2).sort((a, b) => a - b);
      const restNonMults = R.sample(nonMults.filter(x => !wrongColored.includes(x)), 11);

      const allPositions = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) allPositions.push([r, c]);
      const shuffledPos = R.shuffle(allPositions);
      const coloredPos = shuffledPos.slice(0, 9);
      const uncoloredPos = shuffledPos.slice(9);

      const coloredVals = R.shuffle([...pickedMults, ...wrongColored]);
      const grid = Array.from({ length: 4 }, () => Array(5).fill(0));
      coloredPos.forEach(([r, c], idx) => { grid[r][c] = coloredVals[idx]; });
      uncoloredPos.forEach(([r, c], idx) => { grid[r][c] = restNonMults[idx]; });

      const correct = `$${wrongColored[0]}$, $${wrongColored[1]}$`;
      const otherColored = pickedMults.slice().sort((a, b) => a - b);
      const wrongs = [
        `$${wrongColored[0]}$, $${otherColored[0]}$`,
        `$${otherColored[0]}$, $${wrongColored[1]}$`,
        `$${otherColored[1]}$, $${otherColored[2]}$`,
        `$${wrongColored[0]}$, $${otherColored[3]}$`,
        `$${otherColored[2]}$, $${wrongColored[1]}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${dan}$단 곱셈구구의 값에 색칠한 수 중에서 잘못 색칠한 수를 모두 찾아 작은 수부터 차례로 쓴 것을 고르세요.`,
        figure: {
          tool: 'drawColorGridw211',
          input: { grid, colored: coloredPos }
        },
        choices,
        answer,
        solution: `$${dan}$단 곱셈구구의 값이 아닌데 색칠한 수는 $${wrongColored[0]}$, $${wrongColored[1]}$이다.`
      };
    }
  });

  // 묶음 4 - 유형 B (번호 6) - 4단계: 선으로 이은 수 중 잘못 이은 수 찾기
  T.push({
    id: 'w21105',
    name: '곱셈구구의 값을 이은 선에서 잘못 이은 수 찾기',
    pages: [6],
    level: 4,
    gen(R) {
      const dan = R.pick([6, 7, 8, 9]);
      const path = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [3, 2], [3, 3]];
      const mults = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => dan * i));
      const nonMults = [];
      for (let v = 12; v <= 85; v++) if (v % dan !== 0) nonMults.push(v);
      const pickedNon = R.sample(nonMults, 12);

      const wrongIdxPair = R.pick([[2, 4], [3, 5], [4, 5], [1, 4], [2, 5]]);
      const w1 = pickedNon[0], w2 = pickedNon[1];

      const grid = Array.from({ length: 4 }, () => Array(4).fill(0));
      const pathSet = new Set(path.map(p => p[0] + ',' + p[1]));
      let mIdx = 0;
      const pathVals = [];
      path.forEach(([r, c], idx) => {
        if (idx === wrongIdxPair[0]) { grid[r][c] = w1; pathVals.push(w1); }
        else if (idx === wrongIdxPair[1]) { grid[r][c] = w2; pathVals.push(w2); }
        else { grid[r][c] = mults[mIdx++]; pathVals.push(grid[r][c]); }
      });
      let nIdx = 2;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (!pathSet.has(r + ',' + c)) grid[r][c] = pickedNon[nIdx++];
        }
      }

      const correct = `$${w1}$, $${w2}$`;
      const rightPathVals = pathVals.filter(v => v !== w1 && v !== w2);
      const wrongs = [
        `$${w1}$, $${rightPathVals[0]}$`,
        `$${rightPathVals[1]}$, $${w2}$`,
        `$${w2}$, $${w1}$`,
        `$${rightPathVals[0]}$, $${rightPathVals[2]}$`,
        `$${w1}$, $${rightPathVals[3]}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${dan}$단 곱셈구구의 값을 선으로 이은 수 중에서 잘못 이은 수를 모두 찾아 차례로 쓴 것을 고르세요.`,
        figure: {
          tool: 'drawPathGridw211',
          input: { grid, path }
        },
        choices,
        answer,
        solution: `선으로 이은 수 중에서 $${dan}$단 곱셈구구의 값이 아닌 수는 차례로 $${w1}$, $${w2}$이다.`
      };
    }
  });

  // 묶음 5 (번호 8) - 4단계
  T.push({
    id: 'w21106',
    name: '곱셈구구를 이용하여 여러 가지 방법으로 계산하기',
    pages: [8],
    level: 4,
    gen(R) {
      const rows = R.pick([3, 4, 5, 6, 7, 8, 9]);
      const [n1, n2] = R.pick([['정연', '승우'], ['지아', '현우'], ['수아', '민호']]);
      const [cols, subCols, times] = R.pick([
        [6, 2, 3],
        [8, 2, 4]
      ]);
      const kind = R.pick(['자동차', '사과', '풍선', '인형', '사탕', '구슬']);
      const subProd = rows * subCols;
      const prevProd = rows * (cols - 1);
      const halfCols = cols / 2;
      const halfProd = rows * halfCols;
      const rightText = cols % 2 === 0
        ? `${rows}×${halfCols}${H.josa(halfCols, '이가')} 두 번 들어 있어서 ${halfProd}${H.josa(halfProd, '을를')} 두 번 더했어.`
        : `${rows}×3이 세 번 들어 있어서 ${rows * 3}${H.josa(rows * 3, '을를')} 세 번 더했어.`;

      const correct = `㉠ $${times}$, ㉡ $${subProd}$, ㉢ $${times}$`;
      const wrongs = [
        `㉠ $${subCols}$, ㉡ $${subProd}$, ㉢ $${subCols}$`,
        `㉠ $${times}$, ㉡ $${rows * times}$, ㉢ $${times}$`,
        `㉠ $${times}$, ㉡ $${subProd}$, ㉢ $${subCols}$`,
        `㉠ $${times + 1}$, ㉡ $${subProd}$, ㉢ $${times + 1}$`,
        `㉠ $${subCols}$, ㉡ $${rows * cols}$, ㉢ $${times}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${n1}${n1 === '정연' ? '이' : ''}와 ${n2}${n2 === '승우' || n2 === '민호' ? '는' : '는'} 곱셈구구를 이용하여 $${rows} \\times ${cols}$의 값을 구했습니다. [설명]의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n${n1}: ${rows}×${cols - 1}${H.josa(cols - 1, '은는')} ${prevProd}이니까 ${prevProd}에 ${rows}${H.josa(rows, '을를')} 더했어.\n${n2}: ${rightText}\n[설명] $${rows} \\times ${subCols}$${H.josa(subCols, '이가')} ㉠번 들어 있으므로 ㉡${H.josa(subProd, '을를')} ㉢번 더합니다.`,
        choices,
        answer,
        solution: `$${rows} \\times ${cols}$에는 $${rows} \\times ${subCols} = ${subProd}$${H.josa(subProd, '이가')} $${times}$번 들어 있으므로 $${subProd}$${H.josa(subProd, '을를')} $${times}$번 더한다.`
      };
    }
  });

  // 묶음 6 (번호 9) - 3단계
  T.push({
    id: 'w21107',
    name: '배열을 묶어 곱셈구구 계산 방법 알아보기',
    pages: [9],
    level: 3,
    gen(R) {
      const a = R.pick([6, 7, 8, 9]);
      const [b, g1, s1, s2] = R.pick([
        [9, 3, 4, 5],
        [9, 3, 5, 4],
        [9, 3, 2, 7],
        [8, 2, 3, 5],
        [8, 4, 5, 3],
        [6, 2, 4, 2],
        [6, 3, 2, 4]
      ]);
      const k1 = b / g1;
      const kind = R.pick(['방석', '쿠키', '사과', '별', '구슬']);
      const figKind = kind === '쿠키' ? '접시빵' : kind;
      const correct = `㉠ $${k1}$, ㉡ $${s2}$`;
      const wrongs = [
        `㉠ $${g1}$, ㉡ $${s2}$`,
        `㉠ $${k1}$, ㉡ $${s1}$`,
        `㉠ $${k1 + 1}$, ㉡ $${s2}$`,
        `㉠ $${k1}$, ㉡ $${s2 + 1}$`,
        `㉠ $${g1}$, ㉡ $${s1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${a} \\times ${b}$${H.josa(b, '을를')} 두 가지 방법으로 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n[방법 1] $${a} \\times ${g1}$${H.josa(g1, '을를')} ㉠번 더하면 됩니다.\n[방법 2] $${a} \\times ${s1}$${H.josa(s1, '과와')} $${a} \\times$㉡${H.josa(s2, '을를')} 더하면 됩니다.`,
        figure: {
          tool: 'drawMulGroupsE48H',
          input: { mode: 'grid', rows: b, cols: a, kind: '구슬' }
        },
        choices,
        answer,
        solution: `$${a} \\times ${b}$는 $${a} \\times ${g1}$${H.josa(g1, '을를')} $${k1}$번 더하거나, $${a} \\times ${s1}$${H.josa(s1, '과와')} $${a} \\times ${s2}$${H.josa(s2, '을를')} 더하여 구할 수 있다.`
      };
    }
  });

  // 묶음 7 (번호 10, 11) - 2단계
  T.push({
    id: 'w21108',
    name: '묶음 그림을 보고 곱셈식으로 나타내기',
    pages: [10, 11],
    level: 2,
    gen(R) {
      const perGroup = R.pick([6, 7, 8, 9]);
      const groups = R.int(4, 9);
      const total = perGroup * groups;
      const item = R.pick([
        { kind: '구슬', container: 'bag', unit: '개' },
        { kind: '사탕', container: 'bag', unit: '개' },
        { kind: '귤', container: 'basket', unit: '개' },
        { kind: '사과', container: 'box', unit: '개' },
        { kind: '꽃', container: 'plate', unit: '송이' }
      ]);
      const color = R.pick(['빨강', '주황', '노랑', '초록', '파랑', '분홍']);
      const correct = `㉠ $${groups}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${groups}$, ㉡ $${total + perGroup}$`,
        `㉠ $${groups}$, ㉡ $${total - perGroup}$`,
        `㉠ $${groups + 1}$, ㉡ $${total + perGroup}$`,
        `㉠ $${groups - 1}$, ㉡ $${total - perGroup}$`,
        `㉠ $${perGroup}$, ㉡ $${total}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${item.kind}${H.josa(item.kind, '은는')} 모두 몇 ${item.unit}인지 곱셈식으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${perGroup} \\times$㉠ $=$ ㉡`,
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: item.kind,
            color,
            container: item.container,
            groups,
            perGroup,
            cols: groups <= 5 ? groups : Math.ceil(groups / 2)
          }
        },
        choices,
        answer,
        solution: `$${perGroup}$${item.unit}씩 $${groups}$묶음이므로 $${perGroup} \\times ${groups} = ${total}$(${item.unit})이다.`
      };
    }
  });

  // 묶음 8 (번호 12) - 4단계
  T.push({
    id: 'w21109',
    name: '곱셈구구로 뛴 전체 거리 구하기 (1)',
    pages: [12],
    level: 4,
    gen(R) {
      const stepCm = R.pick([3, 4, 5, 6, 7, 8, 9]);
      const count = R.int(2, 5);
      
      const total = stepCm * count;
      const correct = `㉠ $${count}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${count}$, ㉡ $${total + stepCm}$`,
        `㉠ $${count}$, ㉡ $${total - stepCm}$`,
        `㉠ $${count + 1}$, ㉡ $${total + stepCm}$`,
        `㉠ $${count - 1}$, ㉡ $${total - stepCm}$`,
        `㉠ $${stepCm}$, ㉡ $${total}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${stepCm}$단 곱셈구구를 이용해 뛴 전체 거리를 구하려고 합니다. 몇 $\\text{cm}$인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawJumpBarw211',
          input: {
            stepCm,
            count,
            eq: `${stepCm} × ㉠ = ㉡ (cm)`
          }
        },
        choices,
        answer,
        solution: `$${stepCm}\\text{ cm}$씩 $${count}$번 뛰었으므로 전체 거리는 $${stepCm} \\times ${count} = ${total}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 9 (번호 13) - 3단계
  T.push({
    id: 'w21110',
    name: '곱셈구구로 뛴 전체 거리 구하기 (2)',
    pages: [13],
    level: 3,
    gen(R) {
      const stepCm = R.pick([3, 4, 5, 6, 7, 8, 9]);
      const count = R.int(5, 7);
      const total = stepCm * count;
      const correct = `㉠ $${count}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${count}$, ㉡ $${total + stepCm}$`,
        `㉠ $${count}$, ㉡ $${total - stepCm}$`,
        `㉠ $${count - 1}$, ㉡ $${total - stepCm}$`,
        `㉠ $${count - 1}$, ㉡ $${total}$`,
        `㉠ $${stepCm}$, ㉡ $${total}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${stepCm}$단 곱셈구구를 이용해 뛴 전체 거리를 구하려고 합니다. 몇 $\\text{cm}$인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawJumpBarw211',
          input: {
            stepCm,
            count,
            eq: `${stepCm} × ㉠ = ㉡ (cm)`
          }
        },
        choices,
        answer,
        solution: `$${stepCm}\\text{ cm}$씩 $${count}$번 뛰었으므로 전체 거리는 $${stepCm} \\times ${count} = ${total}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 10 (번호 14) - 3단계
  T.push({
    id: 'w21111',
    name: '곱셈구구의 값을 찾아 차례로 고르기',
    pages: [14],
    level: 3,
    gen(R) {
      const dan = R.pick([6, 7, 8, 9]);
      const bs = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((a, b) => a - b);
      const ans = bs.map(b => dan * b);
      const wrongVals = bs.map(b => {
        const d = R.pick([-1, 1]);
        const nb = Math.max(1, Math.min(9, b + d));
        return nb === b ? dan * b + 2 : dan * nb - (R.pick([1, 2]));
      });
      const lines = bs.map((b, i) => {
        const pair = R.shuffle([ans[i], wrongVals[i]]);
        return `(${i + 1}) ${dan} × ${b}  →  [ ${pair[0]} , ${pair[1]} ]`;
      });
      const correct = `$${ans[0]}$, $${ans[1]}$, $${ans[2]}$, $${ans[3]}$`;
      const wrongs = [
        `$${wrongVals[0]}$, $${ans[1]}$, $${ans[2]}$, $${ans[3]}$`,
        `$${ans[0]}$, $${wrongVals[1]}$, $${ans[2]}$, $${ans[3]}$`,
        `$${ans[0]}$, $${ans[1]}$, $${wrongVals[2]}$, $${ans[3]}$`,
        `$${ans[0]}$, $${ans[1]}$, $${ans[2]}$, $${wrongVals[3]}$`,
        `$${wrongVals[0]}$, $${wrongVals[1]}$, $${ans[2]}$, $${ans[3]}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${dan}$단 곱셈구구의 값을 찾아 (1)부터 (4)까지 알맞은 수를 차례로 쓴 것을 고르세요.`,
        figure: {
          tool: 'drawMulTableDiagramE46H',
          input: {
            mode: 'textBox',
            lines,
            cols: 1
          }
        },
        choices,
        answer,
        solution: `$${dan} \\times ${bs[0]} = ${ans[0]}$, $${dan} \\times ${bs[1]} = ${ans[1]}$, $${dan} \\times ${bs[2]} = ${ans[2]}$, $${dan} \\times ${bs[3]} = ${ans[3]}$이므로 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 11 (번호 15, 16) - 4단계
  T.push({
    id: 'w21112',
    name: '수 카드를 한 번씩 사용하여 곱셈식 완성하기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const candidates = [
        { dan: 9, b: 2, t: 1, o: 8, cards: [1, 2, 8] },
        { dan: 9, b: 3, t: 2, o: 7, cards: [2, 3, 7] },
        { dan: 9, b: 4, t: 3, o: 6, cards: [3, 4, 6] },
        { dan: 9, b: 6, t: 5, o: 4, cards: [4, 5, 6] },
        { dan: 9, b: 7, t: 6, o: 3, cards: [3, 6, 7] },
        { dan: 9, b: 8, t: 7, o: 2, cards: [2, 7, 8] },
        { dan: 8, b: 2, t: 1, o: 6, cards: [1, 2, 6] },
        { dan: 8, b: 7, t: 5, o: 6, cards: [5, 6, 7] },
        { dan: 8, b: 9, t: 7, o: 2, cards: [2, 7, 9] },
        { dan: 7, b: 2, t: 1, o: 4, cards: [1, 2, 4] },
        { dan: 7, b: 4, t: 2, o: 8, cards: [2, 4, 8] },
        { dan: 7, b: 5, t: 3, o: 5, cards: [3, 5, 7] },
        { dan: 7, b: 6, t: 4, o: 2, cards: [2, 4, 6] },
        { dan: 7, b: 8, t: 5, o: 6, cards: [5, 6, 8] },
        { dan: 7, b: 9, t: 6, o: 3, cards: [3, 6, 9] }
      ].filter(x => new Set([x.b, x.t, x.o]).size === 3);

      const target = R.pick(candidates);
      const exPool = candidates.filter(x => x.dan === target.dan && x.b !== target.b);
      const ex = R.pick(exPool);

      const correct = `㉠ $${target.b}$, ㉡ $${target.t}$, ㉢ $${target.o}$`;
      const [c0, c1, c2] = target.cards;
      const allPerms = [
        [c0, c1, c2], [c0, c2, c1], [c1, c0, c2],
        [c1, c2, c0], [c2, c0, c1], [c2, c1, c0]
      ];
      const wrongs = allPerms
        .map(p => `㉠ $${p[0]}$, ㉡ $${p[1]}$, ㉢ $${p[2]}$`)
        .filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같이 수 카드를 한 번씩만 사용하여 곱셈식을 만들려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulTableDiagramE46H',
          input: {
            mode: 'cardsEq',
            example: {
              cards: ex.cards,
              eq: [ex.dan, '×', ex.b, '=', ex.t, ex.o]
            },
            cards: target.cards,
            eq: [target.dan, '×', '㉠', '=', '㉡', '㉢']
          }
        },
        choices,
        answer,
        solution: `수 카드 $${c0}$, $${c1}$, $${c2}$${H.josa(c2, '을를')} 한 번씩 사용하면 $${target.dan} \\times ${target.b} = ${target.t * 10 + target.o}$이므로 ㉠은 $${target.b}$, ㉡은 $${target.t}$, ㉢은 $${target.o}$이다.`
      };
    }
  });

  // 묶음 12 (번호 17, 18) - 4단계
  T.push({
    id: 'w21113',
    name: '물건의 수를 여러 가지 곱셈식으로 나타내기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const preset = R.pick([
        { rows: 4, cols: 9, total: 36, f1: 4, b1: 9, f2: 6, b2: 6 },
        { rows: 4, cols: 9, total: 36, f1: 6, b1: 6, f2: 9, b2: 4 },
        { rows: 8, cols: 9, total: 72, f1: 8, b1: 9, f2: 9, b2: 8 },
        { rows: 6, cols: 8, total: 48, f1: 6, b1: 8, f2: 8, b2: 6 },
        { rows: 3, cols: 8, total: 24, f1: 4, b1: 6, f2: 8, b2: 3 },
        { rows: 4, cols: 6, total: 24, f1: 4, b1: 6, f2: 3, b2: 8 },
        { rows: 6, cols: 9, total: 54, f1: 6, b1: 9, f2: 9, b2: 6 },
        { rows: 7, cols: 8, total: 56, f1: 7, b1: 8, f2: 8, b2: 7 }
      ]);
      const kind = R.pick(['구슬', '사탕', '사과', '귤', '딸기']);
      const color = R.pick(['초록', '파랑', '주황', '분홍', '빨강']);
      const { rows, cols, total, f1, b1, f2, b2 } = preset;
      const correct = `㉠ $${b1}$, ㉡ $${total}$, ㉢ $${b2}$, ㉣ $${total}$`;
      const wrongs = [
        `㉠ $${b2}$, ㉡ $${total}$, ㉢ $${b1}$, ㉣ $${total}$`,
        `㉠ $${b1}$, ㉡ $${total - f1}$, ㉢ $${b2}$, ㉣ $${total - f2}$`,
        `㉠ $${b1 + 1}$, ㉡ $${total + f1}$, ㉢ $${b2}$, ㉣ $${total}$`,
        `㉠ $${b1}$, ㉡ $${total}$, ㉢ $${b2 + 1}$, ㉣ $${total + f2}$`,
        `㉠ $${f1}$, ㉡ $${total}$, ㉢ $${f2}$, ㉣ $${total}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${kind}${H.josa(kind, '은는')} 모두 몇 개인지 여러 가지 곱셈식으로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${f1} \\times$㉠ $=$ ㉡\n$${f2} \\times$㉢ $=$ ㉣`,
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'grid',
            kind,
            color,
            rows,
            cols
          }
        },
        choices,
        answer,
        solution: `${kind}${H.josa(kind, '은는')} 모두 $${total}$개이므로 $${f1} \\times ${b1} = ${total}$, $${f2} \\times ${b2} = ${total}$이다.`
      };
    }
  });

  // 묶음 13 - 유형 A (번호 19) - 3단계: 도형 모양 만드는 데 필요한 개수
  T.push({
    id: 'w21114',
    name: '다각형 모양을 만드는 데 필요한 개수 구하기',
    pages: [19],
    level: 3,
    gen(R) {
      const shapeInfo = R.pick([
        { name: '삼각형', sides: 3 },
        { name: '사각형', sides: 4 },
        { name: '오각형', sides: 5 },
        { name: '육각형', sides: 6 }
      ]);
      const count = R.int(4, 9);
      const total = shapeInfo.sides * count;
      const toolName = R.pick(['색연필', '성냥개비', '막대']);
      const unit = toolName === '색연필' ? '자루' : '개';
      const correct = `㉠ $${count}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${count}$, ㉡ $${total + shapeInfo.sides}$`,
        `㉠ $${count}$, ㉡ $${total - shapeInfo.sides}$`,
        `㉠ $${count + 1}$, ㉡ $${total + shapeInfo.sides}$`,
        `㉠ $${count - 1}$, ㉡ $${total - shapeInfo.sides}$`,
        `㉠ $${shapeInfo.sides}$, ㉡ $${total}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${shapeInfo.name} 모양 한 개를 만드는 데 ${toolName}${H.josa(toolName, '이가')} $${shapeInfo.sides}$${unit} 필요합니다. ${shapeInfo.name} 모양 $${count}$개를 만드는 데 필요한 ${toolName}${H.josa(toolName, '은는')} 모두 몇 ${unit}인지 곱셈식으로 나타낼 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${shapeInfo.sides} \\times$㉠ $=$ ㉡ (${unit})`,
        choices,
        answer,
        solution: `${shapeInfo.name} 모양 한 개에 $${shapeInfo.sides}$${unit}씩 $${count}$개이므로 $${shapeInfo.sides} \\times ${count} = ${total}$(${unit})이다.`
      };
    }
  });

  // 묶음 13 - 유형 B (번호 20) - 3단계: 긴 의자에 앉을 수 있는 사람 수
  T.push({
    id: 'w21115',
    name: '긴 의자에 앉을 수 있는 사람 수 구하기',
    pages: [20],
    level: 3,
    gen(R) {
      const perBench = R.pick([3, 4, 5, 6, 7]);
      const benches = R.int(3, 6);
      const total = perBench * benches;
      const correct = `㉠ $${benches}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${benches}$, ㉡ $${total + perBench}$`,
        `㉠ $${benches}$, ㉡ $${total - perBench}$`,
        `㉠ $${benches + 1}$, ㉡ $${total + perBench}$`,
        `㉠ $${benches - 1}$, ㉡ $${total - perBench}$`,
        `㉠ $${perBench}$, ㉡ $${total}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `운동장에 $${perBench}$명씩 앉을 수 있는 긴 의자가 $${benches}$개 있습니다. 모두 몇 명이 앉을 수 있는지 곱셈식으로 나타낼 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${perBench} \\times$㉠ $=$ ㉡ (명)`,
        figure: {
          tool: 'drawSceneMultE47H',
          input: {
            mode: 'benches',
            benches
          }
        },
        choices,
        answer,
        solution: `긴 의자 한 개에 $${perBench}$명씩 $${benches}$개이므로 모두 $${perBench} \\times ${benches} = ${total}$(명)이 앉을 수 있다.`
      };
    }
  });

  // 묶음 14 (번호 21) - 4단계
  T.push({
    id: 'w21116',
    name: '상자에 들어 있는 물건의 수를 곱셈구구로 구하기',
    pages: [21],
    level: 4,
    gen(R) {
      const perGroup = R.pick([5, 6, 7, 8, 9]);
      const groups = R.int(2, 5);
      const total = perGroup * groups;
      const kind = R.pick(['사과', '귤', '복숭아', '배', '딸기']);
      const color = R.pick(['빨강', '주황', '노랑', '분홍']);
      const correct = `㉠ $${groups}$, ㉡ $${groups}$, ㉢ $${total}$`;
      const wrongs = [
        `㉠ $${groups}$, ㉡ $${groups}$, ㉢ $${total + perGroup}$`,
        `㉠ $${groups}$, ㉡ $${perGroup}$, ㉢ $${total}$`,
        `㉠ $${perGroup}$, ㉡ $${groups}$, ㉢ $${total}$`,
        `㉠ $${groups + 1}$, ㉡ $${groups + 1}$, ㉢ $${total + perGroup}$`,
        `㉠ $${groups}$, ㉡ $${groups}$, ㉢ $${total - perGroup}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `상자 한 개에 ${kind}${H.josa(kind, '이가')} $${perGroup}$개씩 들어 있습니다. 상자 $${groups}$개에 들어 있는 ${kind}${H.josa(kind, '은는')} 모두 몇 개인지 구할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) 상자는 모두 ㉠개이고, ${kind}${H.josa(kind, '은는')} 한 상자에 $${perGroup}$개씩 들어 있습니다.\n(2) 상자 $${groups}$개에 들어 있는 ${kind}${H.josa(kind, '은는')} 모두 $${perGroup} \\times$㉡ $=$ ㉢(개)입니다.`,
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind,
            color,
            container: 'box',
            groups,
            perGroup,
            cols: groups
          }
        },
        choices,
        answer,
        solution: `${kind}${H.josa(kind, '은는')} 한 상자에 $${perGroup}$개씩 들어 있으므로, 상자 $${groups}$개에는 모두 $${perGroup} \\times ${groups} = ${total}$(개)가 들어 있다.`
      };
    }
  });

  // 묶음 15 (번호 22) - 3단계
  T.push({
    id: 'w21117',
    name: '교실 그림을 보고 곱셈구구로 개수 구하기',
    pages: [22],
    level: 3,
    gen(R) {
      const perGroup = R.pick([4, 5, 6, 7, 8]);
      const groups = R.int(2, 5);
      const total = perGroup * groups;
      const item = R.pick([
        { name: '책꽂이', lineUnit: '줄', itemUnit: '칸' },
        { name: '사물함', lineUnit: '줄', itemUnit: '칸' },
        { name: '창문', lineUnit: '줄', itemUnit: '칸' },
        { name: '게시판 그림', lineUnit: '줄', itemUnit: '장' }
      ]);
      const correct = `㉠ $${groups}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${groups}$, ㉡ $${total + perGroup}$`,
        `㉠ $${groups}$, ㉡ $${total - perGroup}$`,
        `㉠ $${groups + 1}$, ㉡ $${total + perGroup}$`,
        `㉠ $${perGroup}$, ㉡ $${total}$`,
        `㉠ $${groups - 1}$, ㉡ $${total - perGroup}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `교실에 있는 ${item.name}${H.josa(item.name, '이가')} 한 ${item.lineUnit}에 $${perGroup}$${item.itemUnit}씩 $${groups}$${item.lineUnit}로 되어 있습니다. ${item.name}${H.josa(item.name, '은는')} 모두 몇 ${item.itemUnit}인지 구할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${perGroup} \\times$㉠ $=$ ㉡ (${item.itemUnit})`,
        choices,
        answer,
        solution: `한 ${item.lineUnit}에 $${perGroup}$${item.itemUnit}씩 $${groups}$${item.lineUnit}이므로 모두 $${perGroup} \\times ${groups} = ${total}$(${item.itemUnit})이다.`
      };
    }
  });

  // 묶음 16, 18 - 유형 A (번호 23, 27) - 2단계: 접시에 1개씩 두 줄 곱셈식
  T.push({
    id: 'w21118',
    name: '접시에 1개씩 놓인 물건의 수를 곱셈식으로 나타내기',
    pages: [23, 27],
    level: 2,
    gen(R) {
      const [p1, p2] = R.pick([
        [2, 3], [2, 4], [3, 4], [3, 5], [4, 5], [2, 5], [2, 6], [3, 6]
      ]);
      const item = R.pick([
        { kind: '사과', color: '빨강', unit: '개' },
        { kind: '쿠키', color: '주황', unit: '개' },
        { kind: '딸기', color: '빨강', unit: '개' }
      ]);
      const correct = `㉠ $${p1}$, ㉡ $${p1}$, ㉢ $${p2}$, ㉣ $${p2}$`;
      const wrongs = [
        `㉠ $${p1}$, ㉡ $1$, ㉢ $${p2}$, ㉣ $1$`,
        `㉠ $${p2}$, ㉡ $${p2}$, ㉢ $${p1}$, ㉣ $${p1}$`,
        `㉠ $${p1}$, ㉡ $${p1 + 1}$, ㉢ $${p2}$, ㉣ $${p2 + 1}$`,
        `㉠ $1$, ㉡ $${p1}$, ㉢ $1$, ㉣ $${p2}$`,
        `㉠ $${p1}$, ㉡ $${p1}$, ㉢ $${p2}$, ㉣ $${p2 + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `접시 한 개에 ${item.kind}${H.josa(item.kind, '이가')} $1$${item.unit}씩 있습니다. ${item.kind}${H.josa(item.kind, '은는')} 몇 ${item.unit}인지 곱셈식으로 나타낼 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMulDiagramE49H',
          input: {
            mode: 'plateMul',
            kind: item.kind,
            color: item.color,
            rows: [
              { plates: p1, perPlate: 1, eq: [1, '×', '㉠', '=', '㉡'] },
              { plates: p2, perPlate: 1, eq: [1, '×', '㉢', '=', '㉣'] }
            ]
          }
        },
        choices,
        answer,
        solution: `$1 \\times ${p1} = ${p1}$, $1 \\times ${p2} = ${p2}$이므로 ㉠은 $${p1}$, ㉡은 $${p1}$, ㉢은 $${p2}$, ㉣은 $${p2}$이다.`
      };
    }
  });

  // 묶음 16, 18 - 유형 B (번호 24, 28) - 2단계: 1개씩 여러 그릇 곱셈식
  T.push({
    id: 'w21119',
    name: '1의 단 곱셈구구를 곱셈식으로 나타내기',
    pages: [24, 28],
    level: 2,
    gen(R) {
      const groups = R.int(3, 8);
      const item = R.pick([
        { kind: '딸기', unit: '개', name: '딸기' },
        { kind: '사과', unit: '개', name: '사과' },
        { kind: '구슬', unit: '개', name: '구슬' },
        { kind: '사탕', unit: '개', name: '사탕' },
        { kind: '귤', unit: '개', name: '귤' }
      ]);
      const correct = `㉠ $${groups}$, ㉡ $${groups}$`;
      const wrongs = [
        `㉠ $${groups}$, ㉡ $1$`,
        `㉠ $1$, ㉡ $${groups}$`,
        `㉠ $${groups + 1}$, ㉡ $${groups + 1}$`,
        `㉠ $${groups - 1}$, ㉡ $${groups - 1}$`,
        `㉠ $${groups}$, ㉡ $${groups + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${item.name}의 수를 곱셈식으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$1 \\times$㉠ $=$ ㉡`,
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: item.kind,
            container: 'plate',
            cols: 4,
            groups,
            perGroup: 1
          }
        },
        choices,
        answer,
        solution: `$1$개씩 $${groups}$묶음이므로 $1 \\times ${groups} = ${groups}$이다.`
      };
    }
  });

  // 묶음 17 - 유형 A (번호 25) - 3단계: 동심원 곱셈 바퀴 (가운데 × 1)
  T.push({
    id: 'w21120',
    name: '곱셈 바퀴의 빈칸에 알맞은 수 찾기 (1)',
    pages: [25],
    level: 3,
    gen(R) {
      const m = R.pick([1, 2, 3, 4, 5]);
      const nums = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const a0 = nums[0] * m, a1 = nums[1] * m, a2 = nums[2] * m, a3 = nums[3] * m;
      const pairs = [
        { inner: nums[0], outer: a0 },
        { inner: nums[1], outer: '㉠' },
        { inner: nums[2], outer: '㉡' },
        { inner: '㉢', outer: a3 }
      ];
      const correct = `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${nums[3]}$`;
      const wrongs = [
        `㉠ $${a1 + m}$, ㉡ $${a2}$, ㉢ $${nums[3]}$`,
        `㉠ $${a1}$, ㉡ $${a2 + m}$, ㉢ $${nums[3]}$`,
        `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3 + m}$`,
        `㉠ $${a2}$, ㉡ $${a1}$, ㉢ $${nums[3]}$`,
        `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${nums[3] + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '곱셈을 이용하여 빈칸을 채울 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE49H',
          input: {
            mode: 'wheel',
            op: `× ${m}`,
            pairs
          }
        },
        choices,
        answer,
        solution: `$${nums[1]} \\times ${m} = ${a1}$, $${nums[2]} \\times ${m} = ${a2}$, $${nums[3]} \\times ${m} = ${a3}$이므로 ㉠은 $${a1}$, ㉡은 $${a2}$, ㉢은 $${nums[3]}$이다.`
      };
    }
  });

  // 묶음 17 - 유형 B (번호 26) - 3단계: 가운데 수가 있는 곱셈 바퀴
  T.push({
    id: 'w21121',
    name: '곱셈 바퀴의 빈칸에 알맞은 수 찾기 (2)',
    pages: [26],
    level: 3,
    gen(R) {
      const center = R.pick([1, 2, 3, 4, 5]);
      const nums = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const v0 = center * nums[0], v1 = center * nums[1], v2 = center * nums[2], v3 = center * nums[3];
      const items = [
        { op: `× ${nums[0]}`, outer: v0 },
        { op: `× ${nums[1]}`, outer: '㉠' },
        { op: `× ${nums[2]}`, outer: '㉡' },
        { op: `× ${nums[3]}`, outer: '㉢' }
      ];
      const correct = `㉠ $${v1}$, ㉡ $${v2}$, ㉢ $${v3}$`;
      const wrongs = [
        `㉠ $${v1 + center}$, ㉡ $${v2}$, ㉢ $${v3}$`,
        `㉠ $${v1}$, ㉡ $${v2 + center}$, ㉢ $${v3}$`,
        `㉠ $${v1}$, ㉡ $${v2}$, ㉢ $${v3 + center}$`,
        `㉠ $${v2}$, ㉡ $${v1}$, ㉢ $${v3}$`,
        `㉠ $${v1}$, ㉡ $${v3}$, ㉢ $${v2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '곱셈을 이용하여 빈칸을 채울 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCenterWheelw211',
          input: { center, items }
        },
        choices,
        answer,
        solution: `$${center} \\times ${nums[1]} = ${v1}$, $${center} \\times ${nums[2]} = ${v2}$, $${center} \\times ${nums[3]} = ${v3}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // 묶음 19 - 유형 A (번호 29, 31) - 4단계: 원판 돌리기 점수
  T.push({
    id: 'w21122',
    name: '원판을 돌려서 얻은 점수 구하기',
    pages: [29, 31],
    level: 4,
    gen(R) {
      const name = R.pick(['혜민', '민준', '서연', '지민', '하은']);
      const v1 = R.pick([1, 2, 3, 4, 5]);
      const v2 = 0;
      const c0 = R.int(1, 5);
      const c1 = R.int(1, 4);
      const totalLoops = c0 + c1;
      const ans = v2 * c0 + v1 * c1;
      return {
        question: `원판을 돌려서 멈췄을 때 가리키는 수만큼 점수를 얻는 놀이를 하였습니다. ${name}이가 원판을 $${totalLoops}$번 돌려서 $0$이 $${c0}$번, $${v1}$${H.josa(v1, '이가')} $${c1}$번 나왔습니다. ${name}이가 얻은 점수는 몇 점인지 구하세요.`,
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'spinner',
            values: [v1, v2],
            colors: ['#AEDDCF', '#FBD0BF']
          }
        },
        answer: ans,
        solution: `$0$이 $${c0}$번 나왔으므로 $0 \\times ${c0} = 0$(점)이고, $${v1}$${H.josa(v1, '이가')} $${c1}$번 나왔으므로 $${v1} \\times ${c1} = ${v1 * c1}$(점)이다. 따라서 얻은 점수는 모두 $${ans}$점이다.`
      };
    }
  });

  // 묶음 19 - 유형 B (번호 30) - 4단계: 과녁 맞히기 점수
  T.push({
    id: 'w21123',
    name: '과녁 맞히기로 얻은 점수 구하기',
    pages: [30],
    level: 4,
    gen(R) {
      const name = R.pick(['슬아', '도윤이', '지아', '현우', '수아']);
      const z1 = R.pick([1, 2, 3]);
      const z2 = z1 + R.pick([1, 2, 3]);
      const c0 = R.int(1, 3);
      const c1 = R.int(1, 3);
      const c2 = R.int(0, 2);
      const darts = [
        ...Array(c0).fill(0),
        ...Array(c1).fill(1),
        ...Array(c2).fill(2)
      ];
      const ans = 0 * c0 + z1 * c1 + z2 * c2;
      return {
        question: `${name}가 과녁 맞히기를 하여 $0$점을 $${c0}$번, $${z1}$점을 $${c1}$번, $${z2}$점을 $${c2}$번 맞혔습니다. ${name}가 얻은 점수는 모두 몇 점인지 구하세요.`,
        answer: ans,
        solution: `$0 \\times ${c0} = 0$(점), $${z1} \\times ${c1} = ${z1 * c1}$(점), $${z2} \\times ${c2} = ${z2 * c2}$(점)이므로 얻은 점수는 모두 $0 + ${z1 * c1} + ${z2 * c2} = ${ans}$(점)이다.`
      };
    }
  });

  // 묶음 20 (번호 32, 33) - 3단계
  T.push({
    id: 'w21124',
    name: '빈칸에 알맞은 수를 써넣어 곱셈표 완성하기',
    pages: [32, 33],
    level: 3,
    gen(R) {
      const [r1, r2] = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 2).sort((a, b) => a - b);
      const c1 = 1;
      const c2 = R.pick([3, 4, 5, 6, 7, 8, 9]);
      const v1 = r1 * c1, v2 = r1 * c2, v3 = r2 * c1, v4 = r2 * c2;
      const correct = `㉠ $${v1}$, ㉡ $${v2}$, ㉢ $${v3}$, ㉣ $${v4}$`;
      const wrongs = [
        `㉠ $${r1 + c1}$, ㉡ $${v2}$, ㉢ $${r2 + c1}$, ㉣ $${v4}$`,
        `㉠ $${v1}$, ㉡ $${v2 + r1}$, ㉢ $${v3}$, ㉣ $${v4 + r2}$`,
        `㉠ $${v3}$, ㉡ $${v4}$, ㉢ $${v1}$, ㉣ $${v2}$`,
        `㉠ $${v1}$, ㉡ $${v4}$, ㉢ $${v3}$, ㉣ $${v2}$`,
        `㉠ $${v1}$, ㉡ $${v2 - r1}$, ㉢ $${v3}$, ㉣ $${v4 - r2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '곱셈표를 완성하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulTableE49H',
          input: {
            mode: 'mulTable',
            rowHeaders: [r1, r2],
            colHeaders: [c1, c2],
            cells: [
              ['㉠', '㉡'],
              ['㉢', '㉣']
            ]
          }
        },
        choices,
        answer,
        solution: `$${r1} \\times ${c1} = ${v1}$, $${r1} \\times ${c2} = ${v2}$, $${r2} \\times ${c1} = ${v3}$, $${r2} \\times ${c2} = ${v4}$이다.`
      };
    }
  });

  // 묶음 21 (번호 34, 35) - 3단계
  T.push({
    id: 'w21125',
    name: '곱셈표의 규칙을 이용하여 빈칸의 값 구하기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const rStart = R.pick([4, 5, 6]);
      const cStart = R.pick([4, 5, 6]);
      const rEnd = R.pick([10, 11, 12]);
      const cEnd = R.pick([10, 11]);
      const rowHeaders = [];
      for (let r = rStart; r <= rEnd; r++) rowHeaders.push(r);
      const colHeaders = [];
      for (let c = cStart; c <= cEnd; c++) colHeaders.push(c);
      const cells = rowHeaders.map((r, ri) =>
        colHeaders.map((c, ci) => {
          if (ri === rowHeaders.length - 1 && ci === colHeaders.length - 1) return '★';
          if (r <= 9 && c <= 9) return r * c;
          return '';
        })
      );
      const ans = rEnd * cEnd;
      return {
        question: '곱셈표의 규칙을 이용하여 ★에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawMulTableE49H',
          input: {
            mode: 'mulTable',
            rowHeaders,
            colHeaders,
            cells
          }
        },
        answer: ans,
        solution: `$${rEnd}$행은 오른쪽으로 갈수록 $${rEnd}$씩 커지므로 $${rEnd} \\times 9 = ${rEnd * 9}$에서 $${rEnd}$씩 $${cEnd - 9}$번 더 커지면 $${ans}$이다.`
      };
    }
  });

  // 묶음 22 (번호 36) - 3단계
  T.push({
    id: 'w21126',
    name: '곱셈표에서 곱이 같은 곱셈구구 찾기',
    pages: [36],
    level: 3,
    gen(R) {
      const [a, b] = R.pick([
        [5, 6], [6, 8], [5, 8], [6, 7], [6, 9], [7, 8], [7, 9], [8, 9], [5, 7], [5, 9]
      ]);
      const askA = R.pick([true, false]) ? a : b;
      const askB = askA === a ? b : a;
      const rowHeaders = [5, 6, 7, 8, 9];
      const colHeaders = [5, 6, 7, 8, 9];
      const blanks = new Set(['5,8', '6,5', '7,9', '8,8', '9,6']);
      blanks.delete(`${a},${b}`);
      blanks.delete(`${b},${a}`);
      const cells = rowHeaders.map(r =>
        colHeaders.map(c => (blanks.has(`${r},${c}`) ? '' : r * c))
      );
      const correct = `㉠ $${askB}$, ㉡ $${askA}$`;
      const wrongs = [
        `㉠ $${askA - 1}$, ㉡ $${askB}$`,
        `㉠ $${askB}$, ㉡ $${askB}$`,
        `㉠ $${askB - 1}$, ㉡ $${askA}$`,
        `㉠ $${askB}$, ㉡ $${askA + 1}$`,
        `㉠ $${askA - 1}$, ㉡ $${askB + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `곱셈표에서 $${askA} \\times ${askB}$${H.josa(askB, '과와')} 곱이 같은 다른 곱셈구구를 찾으려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n㉠ $\\times$ ㉡`,
        figure: {
          tool: 'drawMulTableE49H',
          input: {
            mode: 'mulTable',
            rowHeaders,
            colHeaders,
            cells
          }
        },
        choices,
        answer,
        solution: `$${askA} \\times ${askB} = ${askA * askB}$이고, 곱이 같은 다른 곱셈구구는 $${askB} \\times ${askA} = ${askA * askB}$이므로 ㉠은 $${askB}$, ㉡은 $${askA}$이다.`
      };
    }
  });

  // 묶음 23 (번호 37, 38) - 4단계
  T.push({
    id: 'w21127',
    name: '두 단의 곱셈구구의 값이 모두 되는 수의 개수 구하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const [d1, d2] = R.pick([
        [2, 4], [3, 6], [4, 8], [2, 6], [3, 9]
      ]);
      const set1 = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => d1 * i));
      const set2 = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => d2 * i));
      const isBoth = n => set1.has(n) && set2.has(n);

      const mode = R.pick(['seq', 'random']);
      let grid;
      if (mode === 'seq') {
        const rows = R.pick([2, 3]);
        const start = R.pick([1, 10]);
        grid = [];
        for (let r = 0; r < rows; r++) {
          const row = [];
          for (let c = 0; c < 9; c++) row.push(start + r * 9 + c);
          grid.push(row);
        }
      } else {
        const bothPool = [];
        const otherPool = [];
        for (let v = 1; v <= 45; v++) {
          if (isBoth(v)) bothPool.push(v);
          else otherPool.push(v);
        }
        const targetAns = R.int(2, Math.min(4, bothPool.length));
        const picked = R.shuffle([
          ...R.sample(bothPool, targetAns),
          ...R.sample(otherPool, 10 - targetAns)
        ]);
        grid = [picked.slice(0, 5), picked.slice(5, 10)];
      }

      const matched = [];
      for (const row of grid) {
        for (const v of row) {
          if (isBoth(v)) matched.push(v);
        }
      }
      matched.sort((a, b) => a - b);
      return {
        question: `표에서 $${d1}$단 곱셈구구의 값도 되고 $${d2}$단 곱셈구구의 값도 되는 수는 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawColorGridw211',
          input: { grid, colored: [] }
        },
        answer: matched.length,
        solution: `표에서 $${d1}$단 곱셈구구의 값도 되고 $${d2}$단 곱셈구구의 값도 되는 수는 ${matched.map(x => `$${x}$`).join(', ')} 모두 $${matched.length}$개이다.`
      };
    }
  });

  return {
    unit: 'w211',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w211',e)}}
