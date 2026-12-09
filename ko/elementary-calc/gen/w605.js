// ---- w605
if(!CALLS['w605']){CALLS['w605']=1;try{
/**
 * drawPolyQuizTablew605(input) : 각뿔의 밑면 다각형 그림이 들어간 성질 표를 그린다.
 * 필드: headers (string[], 예: ["각뿔의 밑면의 모양", "4", "6"] - 첫 행의 숫자 문자열은 정다각형 변의 수로 그림),
 *      rows ((string|number)[][], 예: [["옆면의 수(개)", "㉠", "㉡"], ...])
 * 예시: { headers: ["각뿔의 밑면의 모양", "3", "5"], rows: [["옆면의 수(개)", "㉠", "㉡"], ["꼭짓점의 수(개)", "㉢", "㉣"], ["모서리의 수(개)", "㉤", "㉥"]] }
 */
function drawPolyQuizTablew605(input) {
  const headers = input.headers || ['각뿔의 밑면의 모양', '3', '5'];
  const rows = input.rows || [];
  const W = 330, pad = 10;
  const colW = [130, 90, 90];
  const topH = 68, rowH = 34;
  const H = pad * 2 + topH + rows.length * rowH;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const x0 = pad, x1 = x0 + colW[0], x2 = x1 + colW[1], x3 = x2 + colW[2];
  const y0 = pad;

  // 배경 채움
  s += `<rect x="${x0}" y="${y0}" width="${colW[0]}" height="${topH + rows.length * rowH}" fill="#D9F0E9" stroke="none"/>`;
  s += `<rect x="${x1}" y="${y0}" width="${colW[1] + colW[2]}" height="${topH}" fill="#FFFFFF" stroke="none"/>`;
  s += `<rect x="${x1}" y="${y0 + topH}" width="${colW[1] + colW[2]}" height="${rows.length * rowH}" fill="#FFFFFF" stroke="none"/>`;

  // 첫 칸 제목 (두 줄 지원)
  const hLines = String(headers[0]).split('\n');
  if (hLines.length === 1 && hLines[0].length > 6) {
    const mid = Math.ceil(hLines[0].length / 2);
    hLines[0] = String(headers[0]).slice(0, 6);
    hLines[1] = String(headers[0]).slice(6).trim();
  }
  if (hLines.length >= 2) {
    s += `<text x="${x0 + colW[0] / 2}" y="${y0 + topH / 2 - 6}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${hLines[0]}</text>`;
    s += `<text x="${x0 + colW[0] / 2}" y="${y0 + topH / 2 + 15}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${hLines[1]}</text>`;
  } else {
    s += `<text x="${x0 + colW[0] / 2}" y="${y0 + topH / 2 + 5}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${hLines[0]}</text>`;
  }

  // 정다각형 그리기
  for (let c = 1; c <= 2; c++) {
    const n = parseInt(headers[c], 10) || 3;
    const cx = (c === 1 ? x1 : x2) + colW[c] / 2;
    const cy = y0 + topH / 2;
    const r = 23;
    const pts = [];
    const rot = -Math.PI / 2 + (n % 2 === 0 ? Math.PI / n : 0);
    for (let i = 0; i < n; i++) {
      const a = rot + (2 * Math.PI * i) / n;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    s += `<polygon points="${pts.join(' ')}" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="1.6"/>`;
  }

  // 행 내용
  for (let r = 0; r < rows.length; r++) {
    const ry = y0 + topH + r * rowH;
    const cy = ry + rowH / 2 + 5;
    s += `<text x="${x0 + colW[0] / 2}" y="${cy}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${rows[r][0]}</text>`;
    s += `<text x="${x1 + colW[1] / 2}" y="${cy}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${rows[r][1]}</text>`;
    s += `<text x="${x2 + colW[2] / 2}" y="${cy}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${rows[r][2]}</text>`;
  }

  // 테두리 및 격자선
  s += `<rect x="${x0}" y="${y0}" width="${colW[0] + colW[1] + colW[2]}" height="${topH + rows.length * rowH}" fill="none" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<line x1="${x1}" y1="${y0}" x2="${x1}" y2="${y0 + topH + rows.length * rowH}" stroke="#176E5C" stroke-width="1.4"/>`;
  s += `<line x1="${x2}" y1="${y0}" x2="${x2}" y2="${y0 + topH + rows.length * rowH}" stroke="#176E5C" stroke-width="1.4"/>`;
  s += `<line x1="${x0}" y1="${y0 + topH}" x2="${x3}" y2="${y0 + topH}" stroke="#176E5C" stroke-width="1.4"/>`;
  for (let r = 1; r < rows.length; r++) {
    const ry = y0 + topH + r * rowH;
    s += `<line x1="${x0}" y1="${ry}" x2="${x3}" y2="${ry}" stroke="#176E5C" stroke-width="1.2"/>`;
  }

  s += `</svg>`;
  return s;
}

/**
 * drawPyramidMeasurew605(input) : 각뿔의 높이를 삼각자와 자로 재는 그림을 그린다.
 * 필드: n (밑면 변의 수 3~6), hCm (높이 눈금 5~8)
 * 예시: { n: 4, hCm: 6 }
 */
function drawPyramidMeasurew605(input) {
  const n = input.n || 4;
  const hCm = input.hCm || 6;
  const W = 280, H = 220;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const baseY = 192;
  const unit = 17;
  const apexY = baseY - hCm * unit;
  const apexX = 115;

  // 밑면 꼭짓점
  let bPts = [];
  if (n === 3) {
    bPts = [[55, baseY - 12], [110, baseY], [170, baseY - 14]];
  } else if (n === 4) {
    bPts = [[52, baseY - 18], [85, baseY], [168, baseY], [140, baseY - 22]];
  } else if (n === 5) {
    bPts = [[50, baseY - 15], [75, baseY], [145, baseY], [172, baseY - 16], [115, baseY - 28]];
  } else {
    bPts = [[48, baseY - 14], [72, baseY], [138, baseY], [172, baseY - 14], [148, baseY - 28], [82, baseY - 28]];
  }

  // 각뿔 채움
  const frontPoly = [ [apexX, apexY], bPts[0], bPts[1], bPts[2] ];
  if (n >= 5) frontPoly.push(bPts[3]);
  s += `<polygon points="${frontPoly.map(p => p.join(',')).join(' ')}" fill="#D9F0E9" stroke="none"/>`;

  // 숨은 모서리 (점선)
  const backIdx = n === 3 ? [] : (n === 4 ? [3] : (n === 5 ? [4] : [4, 5]));
  for (let i = 0; i < bPts.length; i++) {
    const ni = (i + 1) % bPts.length;
    const isBack = backIdx.includes(i) || backIdx.includes(ni) || (n === 3 && i === 2);
    if (isBack) {
      s += `<line x1="${bPts[i][0]}" y1="${bPts[i][1]}" x2="${bPts[ni][0]}" y2="${bPts[ni][1]}" stroke="#176E5C" stroke-width="1.3" stroke-dasharray="4,3"/>`;
    }
  }
  for (const bi of backIdx) {
    s += `<line x1="${apexX}" y1="${apexY}" x2="${bPts[bi][0]}" y2="${bPts[bi][1]}" stroke="#176E5C" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  }

  // 높이 점선
  const footX = apexX, footY = baseY - 9;
  s += `<line x1="${apexX}" y1="${apexY}" x2="${footX}" y2="${footY}" stroke="#E2553A" stroke-width="1.5" stroke-dasharray="3,3"/>`;

  // 보이는 모서리 (실선)
  for (let i = 0; i < bPts.length; i++) {
    const ni = (i + 1) % bPts.length;
    const isBack = backIdx.includes(i) || backIdx.includes(ni) || (n === 3 && i === 2);
    if (!isBack) {
      s += `<line x1="${bPts[i][0]}" y1="${bPts[i][1]}" x2="${bPts[ni][0]}" y2="${bPts[ni][1]}" stroke="#1B3A5B" stroke-width="1.7"/>`;
    }
  }
  for (let i = 0; i < bPts.length; i++) {
    if (!backIdx.includes(i)) {
      s += `<line x1="${apexX}" y1="${apexY}" x2="${bPts[i][0]}" y2="${bPts[i][1]}" stroke="#1B3A5B" stroke-width="1.7"/>`;
    }
  }

  // 자 (오른쪽 세로)
  const rx = 200, rw = 28, ryTop = baseY - 9 * unit - 8, rh = 9 * unit + 16;
  s += `<rect x="${rx}" y="${ryTop}" width="${rw}" height="${rh}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>`;
  for (let cm = 0; cm <= 9; cm++) {
    const y = baseY - cm * unit;
    s += `<line x1="${rx}" y1="${y}" x2="${rx + 10}" y2="${y}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    s += `<text x="${rx + 18}" y="${y + 5}" font-size="13" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${cm}</text>`;
    if (cm < 9) {
      const ym = y - unit / 2;
      s += `<line x1="${rx}" y1="${ym}" x2="${rx + 6}" y2="${ym}" stroke="#1B3A5B" stroke-width="1"/>`;
    }
  }

  // 삼각자 (꼭짓점에서 자까지 수평)
  const sqTopY = apexY - 24;
  s += `<polygon points="${apexX},${apexY} ${rx},${apexY} ${rx},${sqTopY}" fill="#D9F0E9" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<circle cx="${rx - 18}" cy="${apexY - 9}" r="4.5" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.2"/>`;

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawPolyQuizTablew605: function (input) { return drawPolyQuizTablew605(input); },
  drawPyramidMeasurew605: function (input) { return drawPyramidMeasurew605(input); }
};

REGISTER((function (H) {
  const T = [];
  const COLORS = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
  const KOR_LABELS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ'];
  const NUM_PREFIX = { 3: '삼', 4: '사', 5: '오', 6: '육', 7: '칠', 8: '팔', 9: '구', 10: '십' };

  // 묶음 1, 2 (번호 1, 2, 3, 4, 5, 6) - 3단계: 각뿔의 밑면과 옆면 기호로 찾기
  T.push({
    id: 'w60501',
    name: '각뿔에서 밑면 또는 옆면이 아닌 면 찾기',
    pages: [1, 2, 3, 4, 5, 6],
    level: 3,
    gen(R) {
      const n = R.int(4, 7);
      const color = R.pick(COLORS);
      const startIdx = R.int(0, 3);
      const verts = KOR_LABELS.slice(startIdx, startIdx + n + 1);
      const apex = verts[0];
      const baseVerts = verts.slice(1);
      const baseName = '면 ' + baseVerts.join('');

      const sideNames = [];
      for (let i = 0; i < n; i++) {
        const v1 = baseVerts[i];
        const v2 = baseVerts[(i + 1) % n];
        sideNames.push(R.pick([`면 ${apex}${v1}${v2}`, `면 ${apex}${v2}${v1}`]));
      }
      const wrongs = R.sample(sideNames, 4);
      const askType = R.pick([
        '각뿔에서 옆면이 아닌 것을 고르세요.',
        '각뿔에서 옆면이 아닌 면은 어느 것인지 고르세요.',
        '각뿔에서 밑면은 어느 것인지 고르세요.'
      ]);
      const ch = H.choices(R, baseName, wrongs);
      return {
        question: askType,
        figure: { tool: 'drawPyramidE204H', input: { n, color, verts } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `각뿔에서 밑면은 ${baseName}이고, 옆면은 모두 삼각형 모양의 면이다.`
      };
    }
  });

  // 묶음 3 (번호 7) - 2단계: 각뿔의 옆면의 수 (기호 없음)
  T.push({
    id: 'w60502',
    name: '각뿔의 옆면의 수 구하기 (기본)',
    pages: [7],
    level: 2,
    gen(R) {
      const n = R.int(3, 8);
      const color = R.pick(COLORS);
      const orientation = R.pick(['up', 'down', 'left']);
      const ask = R.pick(['옆면', '면', '모서리', '꼭짓점']);
      let ans = n;
      let sol = `${NUM_PREFIX[n]}각뿔의 옆면은 밑면의 변의 수와 같으므로 $${n}$개이다.`;
      if (ask === '면') {
        ans = n + 1;
        sol = `${NUM_PREFIX[n]}각뿔의 면은 밑면 $1$개와 옆면 $${n}$개로 모두 $${ans}$개이다.`;
      } else if (ask === '모서리') {
        ans = n * 2;
        sol = `${NUM_PREFIX[n]}각뿔의 모서리는 $${n} \\times 2 = ${ans}$(개)이다.`;
      } else if (ask === '꼭짓점') {
        ans = n + 1;
        sol = `${NUM_PREFIX[n]}각뿔의 꼭짓점은 $${n} + 1 = ${ans}$(개)이다.`;
      }
      return {
        question: `다음 각뿔의 ${ask}${H.josa(ask, '은는')} 몇 개인지 구하세요.`,
        figure: { tool: 'drawPyramidE204H', input: { n, color, orientation } },
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 4 (번호 8) - 3단계: 꼭짓점 기호가 있는 각뿔에서 옆면의 수 구하기
  T.push({
    id: 'w60503',
    name: '기호가 표시된 각뿔의 옆면의 수 구하기',
    pages: [8],
    level: 3,
    gen(R) {
      const n = R.int(4, 8);
      const color = R.pick(COLORS);
      const startIdx = R.int(0, 2);
      const verts = KOR_LABELS.slice(startIdx, startIdx + n + 1);
      const ask = R.pick(['옆면', '면', '모서리', '꼭짓점']);
      let ans = n;
      let sol = `밑면이 ${NUM_PREFIX[n]}각형인 ${NUM_PREFIX[n]}각뿔이므로 옆면은 $${n}$개이다.`;
      if (ask === '면') {
        ans = n + 1;
        sol = `${NUM_PREFIX[n]}각뿔의 면은 밑면 $1$개와 옆면 $${n}$개를 더하여 $${ans}$개이다.`;
      } else if (ask === '모서리') {
        ans = n * 2;
        sol = `${NUM_PREFIX[n]}각뿔의 모서리는 $${n} \\times 2 = ${ans}$(개)이다.`;
      } else if (ask === '꼭짓점') {
        ans = n + 1;
        sol = `${NUM_PREFIX[n]}각뿔의 꼭짓점은 $${n} + 1 = ${ans}$(개)이다.`;
      }
      return {
        question: `각뿔에서 ${ask}${H.josa(ask, '은는')} 몇 개인지 구하세요.`,
        figure: { tool: 'drawPyramidE204H', input: { n, color, verts } },
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 5 (번호 9, 10, 11, 12) - 4단계: 두 각뿔에서 서로 같은 것 찾기
  T.push({
    id: 'w60504',
    name: '두 각뿔에서 서로 같은 성질 고르기',
    pages: [9, 10, 11, 12],
    level: 4,
    gen(R) {
      const n1 = R.int(3, 8);
      let n2 = R.int(3, 8);
      while (n2 === n1) n2 = R.int(3, 8);
      const color1 = R.pick(COLORS);
      const color2 = R.pick(COLORS);
      const correct = R.pick(['밑면의 수', '옆면의 모양', '각뿔의 꼭짓점의 수']);
      const wrongPool = [
        '면의 수',
        '옆면의 수',
        '밑면의 모양',
        '꼭짓점의 수',
        '각뿔의 이름',
        '모서리의 수',
        '한 밑면의 변의 수'
      ];
      const ch = H.choices(R, correct, R.sample(wrongPool, 5));
      return {
        question: `두 각뿔에서 서로 같은 것을 고르세요.`,
        figure: {
          tool: 'drawPyramidE204H',
          input: { n: n1, color: color1, second: { n: n2, color: color2 } }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${NUM_PREFIX[n1]}각뿔과 ${NUM_PREFIX[n2]}각뿔은 모두 각뿔이므로 밑면이 $1$개이고, 옆면의 모양은 삼각형이며, 각뿔의 꼭짓점은 $1$개로 같다.`
      };
    }
  });

  // 묶음 6 (번호 13, 14, 15, 16) - 3단계: 각뿔의 그림을 보고 이름 고르기
  T.push({
    id: 'w60505',
    name: '각뿔의 그림을 보고 이름 알기',
    pages: [13, 14, 15, 16],
    level: 3,
    gen(R) {
      const n = R.int(3, 8);
      const color = R.pick(COLORS);
      const isTent = R.int(0, 2) === 0;
      const orientation = isTent ? 'up' : R.pick(['up', 'down', 'left']);
      const correct = `${NUM_PREFIX[n]}각뿔`;
      const wrongs = [];
      for (let k = 3; k <= 9; k++) {
        if (k !== n) wrongs.push(`${NUM_PREFIX[k]}각뿔`);
      }
      wrongs.push(`${NUM_PREFIX[n]}각기둥`);
      const ch = H.choices(R, correct, R.shuffle(wrongs));
      const qText = isTent
        ? '텐트는 야영을 할 때 비바람과 햇빛을 막기 위해 기둥을 세우고 천을 씌워 만든 것입니다. 다음 텐트 모양의 각뿔의 이름을 고르세요.'
        : '다음 각뿔의 이름을 고르세요.';
      return {
        question: qText,
        figure: {
          tool: 'drawPyramidE204H',
          input: { n, color, orientation, tent: isTent }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `밑면의 모양이 ${NUM_PREFIX[n]}각형인 각뿔이므로 ${correct}이다.`
      };
    }
  });

  // 묶음 7 (번호 17, 18, 19, 20) - 4단계: 각뿔의 밑면의 모양 표 완성하기
  T.push({
    id: 'w60506',
    name: '각뿔의 밑면 모양에 따른 구성 요소의 수 표 완성하기',
    pages: [17, 18, 19, 20],
    level: 4,
    gen(R) {
      const n1 = R.int(3, 8);
      let n2 = R.int(3, 8);
      while (n2 === n1) n2 = R.int(3, 8);

      const vals1 = [n1, n1 + 1, n1 * 2];
      const vals2 = [n2, n2 + 1, n2 * 2];
      const rowNames = ['옆면의 수(개)', '꼭짓점의 수(개)', '모서리의 수(개)'];

      const r1 = R.int(0, 2);
      const r2 = R.int(0, 2);

      const rows = [];
      for (let i = 0; i < 3; i++) {
        const c1 = i === r1 ? '㉠' : String(vals1[i]);
        const c2 = i === r2 ? '㉡' : String(vals2[i]);
        rows.push([rowNames[i], c1, c2]);
      }

      const ans1 = vals1[r1];
      const ans2 = vals2[r2];
      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const wrongs = [
        `㉠ $${ans1 + 1}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${ans2 + 1}$`,
        `㉠ $${vals1[(r1 + 1) % 3]}$, ㉡ $${vals2[(r2 + 1) % 3]}$`,
        `㉠ $${vals1[(r1 + 2) % 3]}$, ㉡ $${vals2[(r2 + 2) % 3]}$`,
        `㉠ $${ans2}$, ㉡ $${ans1}$`,
        `㉠ $${n1 * 2}$, ㉡ $${n2 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `표를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPolyQuizTablew605',
          input: {
            headers: ['각뿔의 밑면의\n모양', String(n1), String(n2)],
            rows
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${NUM_PREFIX[n1]}각뿔의 ${rowNames[r1].replace('(개)', '')}는 ㉠ $${ans1}$이고, ${NUM_PREFIX[n2]}각뿔의 ${rowNames[r2].replace('(개)', '')}는 ㉡ $${ans2}$이다.`
      };
    }
  });

  // 묶음 8 (번호 21, 22, 23, 24) - 2단계: 밑면의 모양을 보고 각뿔의 이름 찾기
  T.push({
    id: 'w60507',
    name: '밑면의 모양을 보고 각뿔의 이름 찾기',
    pages: [21, 22, 23, 24],
    level: 2,
    gen(R) {
      const n = R.int(3, 9);
      const color = R.pick(COLORS);
      const correct = `${NUM_PREFIX[n]}각뿔`;
      const wrongs = [];
      for (let k = 3; k <= 9; k++) {
        if (k !== n) wrongs.push(`${NUM_PREFIX[k]}각뿔`);
      }
      wrongs.push(`${NUM_PREFIX[n]}각기둥`);
      const ch = H.choices(R, correct, R.shuffle(wrongs));
      return {
        question: `밑면의 모양이 다음 그림과 같은 각뿔의 이름을 고르세요.`,
        figure: {
          tool: 'drawFaces2DE201H',
          input: { mode: 'regPoly', n, color }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `각뿔의 이름은 밑면의 모양을 따라 정한다. 밑면이 ${NUM_PREFIX[n]}각형이므로 ${correct}이다.`
      };
    }
  });

  // 묶음 9 (번호 25, 26) - 2단계: 각뿔의 높이 구하기
  T.push({
    id: 'w60508',
    name: '각뿔의 그림을 보고 높이 구하기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const n = R.int(3, 6);
      const color = R.pick(COLORS);
      const h = R.int(5, 18);
      const edge = h + R.int(2, 6);
      const b1 = R.int(3, 12);
      const b2 = R.int(3, 12);
      const hasB2 = R.int(0, 1) === 0;
      const dims = { edge: `${edge} cm`, base1: `${b1} cm` };
      if (hasB2) dims.base2 = `${b2} cm`;

      return {
        question: `각뿔의 높이는 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawPyramidE204H',
          input: {
            n,
            color,
            heightLine: { show: true, rightAngle: true, label: `${h} cm` },
            dims
          }
        },
        answer: h,
        solution: `각뿔의 높이는 각뿔의 꼭짓점에서 밑면에 수직으로 그은 선분의 길이이므로 $${h}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 10 (번호 27, 28) - 2단계: 입체도형 그림에서 각기둥 찾기
  T.push({
    id: 'w60509',
    name: '여러 입체도형 중에서 각기둥 찾기',
    pages: [27, 28],
    level: 2,
    gen(R) {
      const prismTypes = ['prism3', 'prism4', 'prism5', 'prism6'];
      const nonPrismTypes = ['cone', 'sphere', 'cylinder', 'pyramid3', 'pyramid4', 'pyramid5', 'frustum4'];
      const p1 = R.pick(prismTypes);
      const others = R.sample(nonPrismTypes, 4);
      const all = R.shuffle([
        { type: p1, isPrism: true },
        ...others.map(t => ({ type: t, isPrism: false }))
      ]);
      const labels = ['①', '②', '③', '④', '⑤'];
      let ans = 1;
      const items = all.map((it, idx) => {
        if (it.isPrism) ans = idx + 1;
        return {
          label: labels[idx],
          type: it.type,
          color: COLORS[(idx + R.int(0, 6)) % COLORS.length]
        };
      });

      return {
        question: `다음 입체도형 중에서 각기둥을 고르세요.`,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 3, items }
        },
        choices: labels,
        answer: ans,
        solution: `서로 평행하고 합동인 두 다각형 밑면이 있고 옆면이 모두 직사각형인 입체도형은 ${labels[ans - 1]}이다.`
      };
    }
  });

  // 묶음 11 (번호 29) - 3단계: 가~바 중 각기둥을 모두 찾아 짝 지은 것 고르기
  T.push({
    id: 'w60510',
    name: '가~바 입체도형 중에서 각기둥 모두 찾기',
    pages: [29],
    level: 3,
    gen(R) {
      const prismPool = ['prism3', 'prism4', 'prism5', 'prism6'];
      const nonPrismPool = ['cone', 'pyramid3', 'pyramid4', 'pyramid5', 'cylinder', 'frustum4', 'sphere'];
      const pickedPrisms = R.sample(prismPool, 2);
      const pickedOthers = R.sample(nonPrismPool, 4);
      const raw = R.shuffle([
        { type: pickedPrisms[0], isPrism: true, lying: R.int(0, 1) === 1 },
        { type: pickedPrisms[1], isPrism: true, lying: false },
        ...pickedOthers.map(t => ({ type: t, isPrism: false, lying: t === 'cylinder' && R.int(0, 1) === 1 }))
      ]);
      const korIdx = ['가', '나', '다', '라', '마', '바'];
      const correctLabels = [];
      const wrongLabels = [];
      const items = raw.map((it, i) => {
        if (it.isPrism) correctLabels.push(korIdx[i]);
        else wrongLabels.push(korIdx[i]);
        return {
          label: korIdx[i],
          type: it.type,
          lying: it.lying,
          color: COLORS[(i + R.int(0, 6)) % COLORS.length]
        };
      });

      const correct = `${correctLabels[0]}, ${correctLabels[1]}`;
      const wrongs = [
        `${correctLabels[0]}, ${wrongLabels[0]}`,
        `${correctLabels[1]}, ${wrongLabels[1]}`,
        `${wrongLabels[0]}, ${wrongLabels[1]}`,
        `${wrongLabels[1]}, ${wrongLabels[2]}`,
        `${correctLabels[0]}, ${wrongLabels[2]}`
      ].map(pair => {
        const p = pair.split(', ').sort();
        return `${p[0]}, ${p[1]}`;
      });
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `각기둥을 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 3, boxed: true, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `밑면이 서로 평행하고 합동인 다각형이며 옆면이 모두 직사각형인 각기둥은 ${correct}이다.`
      };
    }
  });

  // 묶음 12 (번호 30) - 3단계: 여러 입체도형 중 각뿔 찾아 고르기
  T.push({
    id: 'w60511',
    name: '여러 입체도형 중에서 각뿔 찾기',
    pages: [30],
    level: 3,
    gen(R) {
      const pyrPool = ['pyramid3', 'pyramid4', 'pyramid5'];
      const otherPool = ['prism3', 'prism4', 'prism5', 'frustum3', 'frustum4', 'cone', 'cylinder', 'frustumCone'];
      const p = R.pick(pyrPool);
      const others = R.sample(otherPool, 4);
      const all = R.shuffle([
        { type: p, isPyr: true },
        ...others.map(t => ({ type: t, isPyr: false }))
      ]);
      const korIdx = ['가', '나', '다', '라', '마'];
      let correct = '가';
      const items = all.map((it, i) => {
        if (it.isPyr) correct = korIdx[i];
        return {
          label: korIdx[i],
          type: it.type,
          color: COLORS[(i + R.int(0, 6)) % COLORS.length]
        };
      });
      const ch = H.choices(R, correct, korIdx.filter(k => k !== correct));

      return {
        question: `다음 입체도형 중에서 각뿔을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 5, boxed: true, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `밑면이 다각형이고 옆면이 모두 삼각형인 각뿔은 ${correct}이다.`
      };
    }
  });

  // 묶음 13 (번호 31) - 3단계: 사각기둥(직육면체)의 모든 모서리의 길이의 합
  T.push({
    id: 'w60512',
    name: '사각기둥의 모든 모서리의 길이의 합 구하기',
    pages: [31],
    level: 3,
    gen(R) {
      const w = R.int(6, 18);
      const d = R.int(3, 12);
      const h = R.int(4, 15);
      const color = R.pick(COLORS);
      const ans = (w + d + h) * 4;
      return {
        question: `다음 각기둥의 모든 모서리의 길이의 합은 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawPrismE198H',
          input: {
            type: 'cuboid',
            color,
            dims: [
              { edge: 'w', label: `${w} cm` },
              { edge: 'd', label: `${d} cm` },
              { edge: 'h', label: `${h} cm` }
            ]
          }
        },
        answer: ans,
        solution: `길이가 $${w}\\text{ cm}$, $${d}\\text{ cm}$, $${h}\\text{ cm}$인 모서리가 각각 $4$개씩 있으므로 모든 모서리의 길이의 합은 $(${w} + ${d} + ${h}) \\times 4 = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 14 (번호 32) - 4단계: 옆면 직사각형 그림으로 주어진 각기둥의 모든 모서리의 길이의 합
  T.push({
    id: 'w60513',
    name: '옆면 직사각형이 주어진 각기둥의 모든 모서리의 길이의 합',
    pages: [32],
    level: 4,
    gen(R) {
      const n = R.int(3, 8);
      const w = R.int(4, 14);
      let h = R.int(4, 15);
      while (h === w) h = R.int(4, 15);
      const color = R.pick(COLORS);
      const givenHeight = R.pick([w, h]);
      const baseEdge = givenHeight === w ? h : w;
      const ans = baseEdge * (2 * n) + givenHeight * n;

      return {
        question: `옆면이 그림과 같은 합동인 직사각형 $${n}$개로 이루어진 각기둥이 있습니다. 이 각기둥의 높이가 $${givenHeight}\\text{ cm}$일 때, 모든 모서리의 길이의 합은 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawFaces2DE201H',
          input: {
            mode: 'rect',
            color,
            wLabel: `${baseEdge} cm`,
            hLabel: `${givenHeight} cm`
          }
        },
        answer: ans,
        solution: `각기둥의 높이가 $${givenHeight}\\text{ cm}$이므로 한 밑면의 한 변의 길이는 $${baseEdge}\\text{ cm}$이다. 따라서 모든 모서리의 길이의 합은 $${baseEdge} \\times ${2 * n} + ${givenHeight} \\times ${n} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 15 (번호 33, 34) - 3단계: 각기둥과 각뿔에 대해 잘못(또는 바르게) 설명한 것 고르기
  T.push({
    id: 'w60514',
    name: '각기둥과 각뿔의 성질 설명 중 틀린 것 찾기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const n = R.int(3, 10);
      const pName = `${NUM_PREFIX[n]}각기둥`;
      const yName = `${NUM_PREFIX[n]}각뿔`;

      const wrongType = R.int(0, 3);
      let correct = '';
      if (wrongType === 0) {
        const fakeEdges = R.pick([n * 2, n * 2 + 1, n * 3 - 2]);
        correct = `${pName}은 모서리가 $${fakeEdges}$개입니다.`;
      } else if (wrongType === 1) {
        const fakeVerts = R.pick([n, n * 2, n + 2]);
        correct = `${yName}은 꼭짓점이 $${fakeVerts}$개입니다.`;
      } else if (wrongType === 2) {
        const fakeFaces = R.pick([n, n + 1, n * 2]);
        correct = `${pName}은 면이 $${fakeFaces}$개입니다.`;
      } else {
        correct = `${yName}은 옆면이 직사각형입니다.`;
      }

      const trueStatements = [
        `${pName}과 ${yName}은 밑면이 ${NUM_PREFIX[n]}각형입니다.`,
        `${yName}은 꼭짓점이 $${n + 1}$개입니다.`,
        `${yName}은 옆면이 삼각형입니다.`,
        `${pName}은 모서리가 $${n * 3}$개입니다.`,
        `${pName}과 ${yName}은 옆면이 모두 $${n}$개입니다.`,
        `${pName}은 밑면이 $2$개이고, ${yName}은 밑면이 $1$개입니다.`
      ];
      const ch = H.choices(R, correct, R.sample(trueStatements, 4));

      return {
        question: `다음 중 ${pName}과 ${yName}에 대해 잘못 설명한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${pName}은 면이 $${n + 2}$개, 꼭짓점이 $${n * 2}$개, 모서리가 $${n * 3}$개이고, ${yName}은 면이 $${n + 1}$개, 꼭짓점이 $${n + 1}$개, 모서리가 $${n * 2}$개이며 옆면의 모양은 삼각형이다.`
      };
    }
  });

  // 묶음 16 (번호 35, 36) - 4단계: 각기둥과 각뿔의 꼭짓점, 면, 모서리 수 표 완성하기
  T.push({
    id: 'w60515',
    name: '각기둥과 각뿔의 구성 요소의 수 비교 표 완성하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const n1 = R.int(3, 9);
      const n2 = R.int(3, 9);
      const withSolid = R.int(0, 1) === 0 && n1 <= 6 && n2 <= 6;
      const color = R.pick(COLORS);

      const pVals = [n1 * 2, n1 + 2, n1 * 3];
      const yVals = [n2 + 1, n2 + 1, n2 * 2];
      const colNames = ['꼭짓점의 수(개)', '면의 수(개)', '모서리의 수(개)'];

      const c1 = R.int(0, 2);
      const c2 = R.int(0, 2);

      const row1 = [`${NUM_PREFIX[n1]}각기둥`];
      const row2 = [`${NUM_PREFIX[n2]}각뿔`];
      for (let j = 0; j < 3; j++) {
        row1.push(j === c1 ? '㉠' : String(pVals[j]));
        row2.push(j === c2 ? '㉡' : String(yVals[j]));
      }

      const ans1 = pVals[c1];
      const ans2 = yVals[c2];
      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const wrongs = [
        `㉠ $${ans1 + 1}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${ans2 + 1}$`,
        `㉠ $${pVals[(c1 + 1) % 3]}$, ㉡ $${yVals[(c2 + 1) % 3]}$`,
        `㉠ $${pVals[(c1 + 2) % 3]}$, ㉡ $${yVals[(c2 + 2) % 3]}$`,
        `㉠ $${n1 + 1}$, ㉡ $${n2 * 3}$`,
        `㉠ $${ans2}$, ㉡ $${ans1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      const fig = withSolid
        ? {
            tool: 'drawPyramidE204H',
            input: {
              prismCompare: {
                prismN: n1,
                pyrN: n2,
                color,
                table: {
                  headers: ['도형', ...colNames],
                  rows: [row1, row2]
                }
              }
            }
          }
        : {
            tool: 'drawRoundTableE179H',
            input: {
              headers: ['도형', ...colNames],
              rows: [row1, row2],
              firstColShade: true,
              headerColor: color
            }
          };

      return {
        question: `표의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${NUM_PREFIX[n1]}각기둥의 ${colNames[c1].replace('(개)', '')}는 ㉠ $${ans1}$이고, ${NUM_PREFIX[n2]}각뿔의 ${colNames[c2].replace('(개)', '')}는 ㉡ $${ans2}$이다.`
      };
    }
  });

  // 묶음 17 (번호 37) - 4단계: 입체도형(각기둥과 각뿔)을 보고 밑면·옆면의 모양과 수 표 완성하기
  T.push({
    id: 'w60516',
    name: '각기둥과 각뿔의 밑면·옆면의 모양과 수 표 완성하기',
    pages: [37],
    level: 4,
    gen(R) {
      const n1 = R.int(3, 6);
      const n2 = R.int(3, 6);
      const color = R.pick(COLORS);

      const mode = R.int(0, 1);
      let rows, correct, wrongs, sol;
      if (mode === 0) {
        rows = [
          ['밑면의 모양', `${NUM_PREFIX[n1]}각형`, `${NUM_PREFIX[n2]}각형`],
          ['옆면의 모양', '㉠', '삼각형'],
          ['밑면의 수(개)', '2', '㉡'],
          ['옆면의 수(개)', String(n1), '㉢']
        ];
        correct = `㉠ 직사각형, ㉡ $1$, ㉢ $${n2}$`;
        wrongs = [
          `㉠ 삼각형, ㉡ $1$, ㉢ $${n2}$`,
          `㉠ 직사각형, ㉡ $2$, ㉢ $${n2}$`,
          `㉠ 직사각형, ㉡ $1$, ㉢ $${n2 + 1}$`,
          `㉠ ${NUM_PREFIX[n1]}각형, ㉡ $1$, ㉢ $${n2}$`,
          `㉠ 직사각형, ㉡ $2$, ㉢ $${n2 * 2}$`
        ];
        sol = `각기둥의 옆면의 모양은 ㉠ 직사각형이고, ${NUM_PREFIX[n2]}각뿔의 밑면의 수는 ㉡ $1$, 옆면의 수는 ㉢ $${n2}$이다.`;
      } else {
        rows = [
          ['밑면의 모양', `${NUM_PREFIX[n1]}각형`, '㉠'],
          ['옆면의 모양', '직사각형', '삼각형'],
          ['밑면의 수(개)', '㉡', '1'],
          ['옆면의 수(개)', '㉢', String(n2)]
        ];
        correct = `㉠ ${NUM_PREFIX[n2]}각형, ㉡ $2$, ㉢ $${n1}$`;
        wrongs = [
          `㉠ ${NUM_PREFIX[n2]}각형, ㉡ $1$, ㉢ $${n1}$`,
          `㉠ 삼각형, ㉡ $2$, ㉢ $${n1}$`,
          `㉠ ${NUM_PREFIX[n2]}각형, ㉡ $2$, ㉢ $${n1 + 2}$`,
          `㉠ 직사각형, ㉡ $1$, ㉢ $${n1 * 2}$`,
          `㉠ ${NUM_PREFIX[n2]}각형, ㉡ $1$, ㉢ $${n1 + 1}$`
        ];
        sol = `각뿔의 밑면의 모양은 ㉠ ${NUM_PREFIX[n2]}각형이고, ${NUM_PREFIX[n1]}각기둥의 밑면의 수는 ㉡ $2$, 옆면의 수는 ㉢ $${n1}$이다.`;
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: `입체도형 왼쪽(가)과 오른쪽(나)을 보고 표의 ㉠, ㉡, ㉢에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPyramidE204H',
          input: {
            prismCompare: {
              prismN: n1,
              pyrN: n2,
              color,
              table: {
                headers: ['도형', '가', '나'],
                rows
              }
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 18 (번호 38) - 2단계: 밑면의 꼭짓점(또는 변)의 수로 각뿔의 이름 구하기
  T.push({
    id: 'w60517',
    name: '밑면의 꼭짓점의 수로 각뿔의 이름 찾기 (2단계)',
    pages: [38],
    level: 2,
    gen(R) {
      const n = R.int(3, 9);
      const elem = R.pick(['밑면의 꼭짓점', '밑면의 변', '옆면']);
      const correct = `${NUM_PREFIX[n]}각뿔`;
      const wrongs = [];
      for (let k = 3; k <= 9; k++) {
        if (k !== n) wrongs.push(`${NUM_PREFIX[k]}각뿔`);
      }
      wrongs.push(`${NUM_PREFIX[n]}각기둥`);
      const ch = H.choices(R, correct, R.shuffle(wrongs));
      return {
        question: `${elem}이 $${n}$개인 각뿔의 이름을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${elem}이 $${n}$개인 각뿔은 밑면이 ${NUM_PREFIX[n]}각형이므로 ${correct}이다.`
      };
    }
  });

  // 묶음 19 (번호 39) - 3단계: 밑면의 꼭짓점(또는 전체 꼭짓점/모서리)의 수로 각뿔의 이름 구하기
  T.push({
    id: 'w60518',
    name: '구성 요소의 수로 각뿔의 이름 찾기 (3단계)',
    pages: [39],
    level: 3,
    gen(R) {
      const n = R.int(3, 9);
      const qType = R.int(0, 2);
      let qText, solText;
      if (qType === 0) {
        qText = `밑면의 꼭짓점이 $${n}$개인 각뿔의 이름을 고르세요.`;
        solText = `밑면의 꼭짓점이 $${n}$개이므로 밑면은 ${NUM_PREFIX[n]}각형이고, 각뿔의 이름은 ${NUM_PREFIX[n]}각뿔이다.`;
      } else if (qType === 1) {
        qText = `꼭짓점이 모두 $${n + 1}$개인 각뿔의 이름을 고르세요.`;
        solText = `각뿔의 꼭짓점의 수는 (밑면의 변의 수)$+1$이므로 밑면의 변의 수는 $${n}$개이다. 따라서 ${NUM_PREFIX[n]}각뿔이다.`;
      } else {
        qText = `모서리가 모두 $${n * 2}$개인 각뿔의 이름을 고르세요.`;
        solText = `각뿔의 모서리의 수는 (밑면의 변의 수)$\\times 2$이므로 밑면의 변의 수는 $${n}$개이다. 따라서 ${NUM_PREFIX[n]}각뿔이다.`;
      }
      const correct = `${NUM_PREFIX[n]}각뿔`;
      const wrongs = [];
      for (let k = 3; k <= 10; k++) {
        if (k !== n) wrongs.push(`${NUM_PREFIX[k]}각뿔`);
      }
      const ch = H.choices(R, correct, R.shuffle(wrongs));
      return {
        question: qText,
        choices: ch.choices,
        answer: ch.answer,
        solution: solText
      };
    }
  });

  // 묶음 20 (번호 40, 41) - 4단계: 각뿔의 성질을 이용해 세 자리 금고 비밀번호 구하기
  T.push({
    id: 'w60519',
    name: '각뿔의 구성 요소의 수로 세 자리 비밀번호 구하기',
    pages: [40, 41],
    level: 4,
    gen(R) {
      const pool = [
        { text: '삼각뿔의 밑면의 수', val: 1 },
        { text: '사각뿔의 밑면의 수', val: 1 },
        { text: '오각뿔의 밑면의 수', val: 1 },
        { text: '육각뿔의 밑면의 수', val: 1 },
        { text: '칠각뿔의 밑면의 수', val: 1 },
        { text: '팔각뿔의 밑면의 수', val: 1 },
        { text: '삼각뿔의 옆면의 수', val: 3 },
        { text: '사각뿔의 옆면의 수', val: 4 },
        { text: '오각뿔의 옆면의 수', val: 5 },
        { text: '육각뿔의 옆면의 수', val: 6 },
        { text: '칠각뿔의 옆면의 수', val: 7 },
        { text: '팔각뿔의 옆면의 수', val: 8 },
        { text: '구각뿔의 옆면의 수', val: 9 },
        { text: '삼각뿔의 면의 수', val: 4 },
        { text: '사각뿔의 면의 수', val: 5 },
        { text: '오각뿔의 면의 수', val: 6 },
        { text: '육각뿔의 면의 수', val: 7 },
        { text: '칠각뿔의 면의 수', val: 8 },
        { text: '팔각뿔의 면의 수', val: 9 },
        { text: '삼각뿔의 꼭짓점의 수', val: 4 },
        { text: '사각뿔의 꼭짓점의 수', val: 5 },
        { text: '오각뿔의 꼭짓점의 수', val: 6 },
        { text: '육각뿔의 꼭짓점의 수', val: 7 },
        { text: '칠각뿔의 꼭짓점의 수', val: 8 },
        { text: '팔각뿔의 꼭짓점의 수', val: 9 },
        { text: '삼각뿔의 모서리의 수', val: 6 },
        { text: '사각뿔의 모서리의 수', val: 8 }
      ];
      const picked = R.sample(pool, 3);
      const d1 = picked[0].val;
      const d2 = picked[1].val;
      const d3 = picked[2].val;
      const ans = d1 * 100 + d2 * 10 + d3;
      const color = R.pick(COLORS);

      return {
        question: `다음을 보고 세 자리 금고의 비밀번호를 구하세요. (백의 자리 숫자: ㉠, 십의 자리 숫자: ㉡, 일의 자리 숫자: ㉢)`,
        figure: {
          tool: 'drawRoundBoxE179H',
          input: {
            mode: 'textBox',
            accentColor: color,
            title: '비밀번호: ㉠ ㉡ ㉢',
            lines: [
              `㉠ ${picked[0].text}`,
              `㉡ ${picked[1].text}`,
              `㉢ ${picked[2].text}`
            ],
            align: 'left'
          }
        },
        answer: ans,
        solution: `㉠ $= ${d1}$, ㉡ $= ${d2}$, ㉢ $= ${d3}$이므로 금고의 비밀번호는 $${ans}$이다.`
      };
    }
  });

  // 묶음 21 (번호 42) - 4단계: 화살표가 각뿔의 높이를 바르게 나타낸 것 찾기
  T.push({
    id: 'w60520',
    name: '화살표가 각뿔의 높이를 바르게 나타낸 그림 고르기',
    pages: [42],
    level: 4,
    gen(R) {
      const correctMode = R.pick(['outsideH', 'insideH']);
      const wrongModes = ['slant', 'face', 'baseEdge', 'downVert'];
      const items = R.shuffle([correctMode, ...wrongModes]);
      const ans = items.indexOf(correctMode) + 1;
      const labels = ['①', '②', '③', '④', '⑤'];

      return {
        question: `다음 중 화살표가 각뿔의 높이를 바르게 나타내고 있는 것을 고르세요.`,
        figure: {
          tool: 'drawPyramidChoicesE204H',
          input: { mode: 'heightChoices', items }
        },
        choices: labels,
        answer: ans,
        solution: `각뿔의 높이는 각뿔의 꼭짓점에서 밑면에 수직으로 그은 선분의 길이이므로 바르게 나타낸 것은 ${labels[ans - 1]}이다.`
      };
    }
  });

  // 묶음 22 (번호 43) - 3단계: 삼각자와 자로 각뿔의 무엇을 재는 그림인지 고르기
  T.push({
    id: 'w60521',
    name: '자와 삼각자로 각뿔의 높이를 재는 방법과 값 알기',
    pages: [43],
    level: 3,
    gen(R) {
      const n = R.int(3, 6);
      const hCm = R.int(5, 8);
      const askWhat = R.int(0, 1) === 0;

      if (askWhat) {
        const correct = '높이';
        const wrongs = ['옆면의 넓이', '밑면의 둘레', '모서리의 길이', '꼭짓점의 수', '밑면의 변의 길이'];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음은 각뿔의 무엇을 재는 그림인지 고르세요.`,
          figure: {
            tool: 'drawPyramidMeasurew605',
            input: { n, hCm }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `각뿔의 꼭짓점에 삼각자의 직각 부분을 맞추고 밑면에 수직으로 자를 세워 각뿔의 높이를 재는 그림이다.`
        };
      } else {
        return {
          question: `자와 삼각자를 사용하여 각뿔의 높이를 재었습니다. 이 각뿔의 높이는 몇 $\\text{cm}$인지 구하세요.`,
          figure: {
            tool: 'drawPyramidMeasurew605',
            input: { n, hCm }
          },
          answer: hCm,
          solution: `자의 눈금 $0$부터 각뿔의 꼭짓점과 맞닿은 눈금까지 읽으면 각뿔의 높이는 $${hCm}\\text{ cm}$이다.`
        };
      }
    }
  });

  // 묶음 23 (번호 44) - 3단계: 밑면 그림이 주어질 때 각뿔의 모서리(또는 꼭짓점, 면)의 수 구하기
  T.push({
    id: 'w60522',
    name: '밑면이 그림과 같은 각뿔의 모서리의 수 구하기',
    pages: [44],
    level: 3,
    gen(R) {
      const n = R.int(3, 9);
      const color = R.pick(COLORS);
      const target = R.pick(['모서리', '꼭짓점', '면']);
      let ans = n * 2;
      let sol = `밑면이 ${NUM_PREFIX[n]}각형이므로 ${NUM_PREFIX[n]}각뿔이다. ${NUM_PREFIX[n]}각뿔의 모서리는 $${n} \\times 2 = ${ans}$(개)이다.`;
      if (target === '꼭짓점') {
        ans = n + 1;
        sol = `밑면이 ${NUM_PREFIX[n]}각형이므로 ${NUM_PREFIX[n]}각뿔이다. ${NUM_PREFIX[n]}각뿔의 꼭짓점은 $${n} + 1 = ${ans}$(개)이다.`;
      } else if (target === '면') {
        ans = n + 1;
        sol = `밑면이 ${NUM_PREFIX[n]}각형이므로 ${NUM_PREFIX[n]}각뿔이다. ${NUM_PREFIX[n]}각뿔의 면은 $${n} + 1 = ${ans}$(개)이다.`;
      }

      return {
        question: `밑면이 다음 그림과 같은 각뿔의 ${target}${H.josa(target, '은는')} 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawFaces2DE201H',
          input: { mode: 'regPoly', n, color }
        },
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 24 (번호 45) - 4단계: 밑면의 모양이 그림과 같은 각뿔에서 꼭짓점, 면, 모서리의 수의 합 구하기
  T.push({
    id: 'w60523',
    name: '밑면이 그림과 같은 각뿔의 꼭짓점, 면, 모서리의 수의 합',
    pages: [45],
    level: 4,
    gen(R) {
      const n = R.int(3, 10);
      const color = R.pick(COLORS);
      const v = n + 1;
      const f = n + 1;
      const e = n * 2;
      const ans = v + f + e;

      return {
        question: `밑면의 모양이 그림과 같은 각뿔에서 꼭짓점, 면, 모서리의 수의 합은 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawFaces2DE201H',
          input: { mode: 'regPoly', n, color }
        },
        answer: ans,
        solution: `밑면이 ${NUM_PREFIX[n]}각형이므로 ${NUM_PREFIX[n]}각뿔이다. 꼭짓점은 $${v}$개, 면은 $${f}$개, 모서리는 $${e}$개이므로 합은 $${v} + ${f} + ${e} = ${ans}$(개)이다.`
      };
    }
  });

  // 묶음 25, 26 (번호 46, 47) - 4단계: 밑면과 옆면의 모양이 주어진 각뿔의 모든 모서리의 길이의 합
  T.push({
    id: 'w60524',
    name: '밑면과 옆면이 주어진 각뿔의 모든 모서리의 길이의 합',
    pages: [46, 47],
    level: 4,
    gen(R) {
      const n = R.int(3, 9);
      const bLen = R.int(3, 12);
      const sLen = bLen + R.int(2, 10);
      const color = R.pick(COLORS);
      const ans = (bLen + sLen) * n;

      return {
        question: `밑면과 옆면의 모양이 그림과 같은 각뿔의 모든 모서리의 길이의 합은 몇 $\\text{cm}$인지 구하세요. (단, 밑면은 정다각형이고 옆모서리의 길이는 모두 같습니다.)`,
        figure: {
          tool: 'drawFaces2DE201H',
          input: {
            mode: 'facePair',
            n,
            sideType: 'tri',
            color,
            baseLabel: `${bLen} cm`,
            sideLabel: `${sLen} cm`,
            captions: ['밑면', '옆면']
          }
        },
        answer: ans,
        solution: `밑면이 정${NUM_PREFIX[n]}각형이므로 길이가 $${bLen}\\text{ cm}$인 밑면의 모서리가 $${n}$개, 길이가 $${sLen}\\text{ cm}$인 옆면의 모서리가 $${n}$개 있다. 따라서 모든 모서리의 길이의 합은 $${bLen} \\times ${n} + ${sLen} \\times ${n} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 27 (번호 48) - 4단계: 조건 상자가 설명하는 입체도형의 이름 찾기
  T.push({
    id: 'w60525',
    name: '설명에 알맞은 입체도형의 이름 고르기',
    pages: [48],
    level: 4,
    gen(R) {
      const n = R.int(3, 9);
      const isPyr = R.int(0, 2) !== 0;

      let lines, correct, sol;
      if (isPyr) {
        const clueType = R.int(0, 2);
        const thirdLine =
          clueType === 0
            ? `면은 $${n + 1}$개입니다.`
            : clueType === 1
            ? `모서리는 $${n * 2}$개입니다.`
            : `꼭짓점은 $${n + 1}$개입니다.`;
        lines = ['밑면은 $1$개입니다.', '옆면은 모두 삼각형입니다.', thirdLine];
        correct = `${NUM_PREFIX[n]}각뿔`;
        sol = `밑면이 $1$개이고 옆면이 모두 삼각형이므로 각뿔이다. ${thirdLine.replace('입니다.', '')}이므로 ${correct}이다.`;
      } else {
        const clueType = R.int(0, 2);
        const thirdLine =
          clueType === 0
            ? `면은 $${n + 2}$개입니다.`
            : clueType === 1
            ? `모서리는 $${n * 3}$개입니다.`
            : `꼭짓점은 $${n * 2}$개입니다.`;
        lines = ['서로 평행하고 합동인 밑면이 $2$개입니다.', '옆면은 모두 직사각형입니다.', thirdLine];
        correct = `${NUM_PREFIX[n]}각기둥`;
        sol = `밑면이 $2$개이고 옆면이 모두 직사각형이므로 각기둥이다. ${thirdLine.replace('입니다.', '')}이므로 ${correct}이다.`;
      }

      const wrongs = [];
      for (let k = 3; k <= 9; k++) {
        if (k !== n) wrongs.push(`${NUM_PREFIX[k]}각뿔`);
        if (k !== n) wrongs.push(`${NUM_PREFIX[k]}각기둥`);
      }
      wrongs.push(isPyr ? `${NUM_PREFIX[n]}각기둥` : `${NUM_PREFIX[n]}각뿔`);
      const ch = H.choices(R, correct, R.shuffle(wrongs));

      return {
        question: `다음에서 설명하는 입체도형의 이름을 고르세요.`,
        figure: {
          tool: 'drawBoxTableE201H',
          input: {
            mode: 'box',
            bullets: true,
            lines: lines.map(l => l.replace(/\$/g, ''))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 28 (번호 49, 50) - 3단계: 꼭짓점(또는 모서리, 면)의 수가 주어진 각뿔의 다른 구성 요소의 수 구하기
  T.push({
    id: 'w60526',
    name: '꼭짓점의 수가 주어진 각뿔의 밑면의 변 또는 면의 수 구하기',
    pages: [49, 50],
    level: 3,
    gen(R) {
      const n = R.int(3, 10);
      const givenType = R.pick(['꼭짓점', '모서리', '면']);
      const givenVal = givenType === '모서리' ? n * 2 : n + 1;

      const askList = ['한 밑면의 변', '면', '모서리', '꼭짓점', '옆면'].filter(a => a !== givenType);
      const askType = R.pick(askList);

      let ans = n;
      if (askType === '면' || askType === '꼭짓점') ans = n + 1;
      else if (askType === '모서리') ans = n * 2;
      else ans = n;

      return {
        question: `${givenType}이 $${givenVal}$개인 각뿔이 있습니다. 이 각뿔의 ${askType}${H.josa(askType, '은는')} 몇 개인지 구하세요.`,
        answer: ans,
        solution: `${givenType}이 $${givenVal}$개인 각뿔은 ${NUM_PREFIX[n]}각뿔이므로 ${askType}의 수는 $${ans}$개이다.`
      };
    }
  });

  // 묶음 29 (번호 51) - 3단계: 여러 입체도형 중 각기둥이 아닌 것의 개수 구하기
  T.push({
    id: 'w60527',
    name: '여러 입체도형 중 각기둥이 아닌 것의 개수 구하기',
    pages: [51],
    level: 3,
    gen(R) {
      const prismPool = ['prism3', 'prism4', 'prism5', 'prism6', 'trapPrism', 'cuboid'];
      const nonPrismPool = ['frustumCone', 'pyramid3', 'pyramid4', 'pyramid5', 'frustum3', 'frustum4', 'cone', 'cylinder', 'sphere'];

      const numPrism = R.int(2, 5);
      const numNon = 8 - numPrism;
      const pickedP = R.sample(prismPool, numPrism).map(t => ({
        type: t,
        lying: R.int(0, 1) === 1
      }));
      const pickedN = R.sample(nonPrismPool, numNon).map(t => ({
        type: t,
        lying: false
      }));
      const all = R.shuffle([...pickedP, ...pickedN]).map((it, i) => ({
        type: it.type,
        lying: it.lying,
        color: COLORS[(i + R.int(0, 6)) % COLORS.length]
      }));

      const askNon = R.int(0, 1) === 0;
      const ans = askNon ? numNon : numPrism;
      const qText = askNon
        ? '다음 입체도형 중에서 각기둥이 아닌 것은 모두 몇 개인지 구하세요.'
        : '다음 입체도형 중에서 각기둥은 모두 몇 개인지 구하세요.';

      return {
        question: qText,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 4, items: all }
        },
        answer: ans,
        solution: `전체 $8$개의 입체도형 중에서 각기둥은 $${numPrism}$개이고, 각기둥이 아닌 도형은 $${numNon}$개이다.`
      };
    }
  });

  // 묶음 30 (번호 52) - 3단계: 여러 입체도형 중 각뿔은 모두 몇 개인지 구하기
  T.push({
    id: 'w60528',
    name: '여러 입체도형 중 각뿔의 개수 구하기',
    pages: [52],
    level: 3,
    gen(R) {
      const pyrPool = ['pyramid3', 'pyramid4', 'pyramid5', 'pyramid3', 'pyramid4'];
      const otherPool = ['prism3', 'prism4', 'prism5', 'prism6', 'cone', 'cylinder', 'frustum4', 'cuboid'];

      const total = R.pick([5, 6]);
      const numPyr = R.int(1, total - 1);
      const numOther = total - numPyr;

      const pickedPyr = R.sample(pyrPool, numPyr);
      const pickedOther = R.sample(otherPool, numOther);
      const all = R.shuffle([...pickedPyr, ...pickedOther]).map((t, i) => ({
        type: t,
        color: COLORS[(i + R.int(0, 6)) % COLORS.length]
      }));

      return {
        question: `다음 입체도형 중에서 각뿔은 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: total, boxed: true, items: all }
        },
        answer: numPyr,
        solution: `밑면이 다각형이고 옆면이 모두 삼각형인 각뿔은 모두 $${numPyr}$개이다.`
      };
    }
  });

  return {
    unit: 'w605',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w605',e)}}
