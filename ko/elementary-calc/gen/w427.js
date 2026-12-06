// ---- w427
if(!CALLS['w427']){CALLS['w427']=1;try{
/**
 * drawTableBlankGraphw427(input) : 자료 표와 빈칸(㉠, ㉡, ㉢ 또는 제목·눈금 빈칸)이 있는 빈 꺾은선그래프 틀을 위아래로 그린다.
 * 필드:
 *   table: { title: string, headers: string[], rows: (string|number)[][] }
 *   graph: { title?: string, titleBlank?: boolean, yUnit?: string, yLabel?: string, xLabel?: string, xUnit?: string, xTicks?: string[], yBlankBoxes?: number, wave?: boolean }
 * 예시: { table: { title: "채송화의 키", headers: ["날짜(일)", "3", "10", "17", "24"], rows: [["키(cm)", 1, 5, 9, 15]] }, graph: { title: "채송화의 키", yUnit: "㉠", yLabel: "㉡", xLabel: "㉢", xUnit: "(일)", xTicks: ["3", "10", "17", "24"], yBlankBoxes: 3 } }
 */
function drawTableBlankGraphw427(input) {
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const tb = input.table || { title: '', headers: [], rows: [[]] };
  const gr = input.graph || {};
  const cols = tb.headers.length || 5;
  const W = 330;
  const tX = 12, tW = W - 24;
  const firstColW = 78;
  const restColW = (tW - firstColW) / Math.max(1, cols - 1);
  const rowH = 26;
  const tTitleY = 22;
  const tTop = 30;
  const tRows = 1 + (tb.rows ? tb.rows.length : 1);
  const tBot = tTop + tRows * rowH;

  let curY = tBot + 18;
  let gTitleSvg = '';
  if (gr.titleBlank) {
    gTitleSvg = `<rect x="${W / 2 - 75}" y="${curY}" width="150" height="24" rx="2" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.3"/>`;
    curY += 32;
  } else if (gr.title) {
    gTitleSvg = `<text x="${W / 2}" y="${curY + 15}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(gr.title)}</text>`;
    curY += 26;
  }

  const gX = 24, gW = W - 48;
  const axisW = 72;
  const plotX = gX + axisW;
  const plotW = gW - axisW;
  const nSub = gr.wave ? 16 : 15;
  const subH = 8;
  const plotH = nSub * subH;
  const labelH = 38;
  const gH = plotH + labelH;
  const gTop = curY;
  const plotBot = gTop + plotH;
  const gBot = gTop + gH;
  const H = gBot + 12;

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  if (tb.title) {
    out += `<text x="${W / 2}" y="${tTitleY}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(tb.title)}</text>`;
  }

  out += `<rect x="${tX}" y="${tTop}" width="${tW}" height="${tRows * rowH}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  out += `<rect x="${tX}" y="${tTop}" width="${tW}" height="${rowH}" fill="#D9F0E9" stroke="none"/>`;
  out += `<rect x="${tX}" y="${tTop}" width="${firstColW}" height="${tRows * rowH}" fill="#D9F0E9" stroke="none"/>`;
  out += `<rect x="${tX}" y="${tTop}" width="${tW}" height="${tRows * rowH}" fill="none" stroke="#176E5C" stroke-width="1.5"/>`;

  for (let r = 1; r < tRows; r++) {
    const y = tTop + r * rowH;
    out += `<line x1="${tX}" y1="${y}" x2="${tX + tW}" y2="${y}" stroke="#176E5C" stroke-width="1.2"/>`;
  }

  for (let c = 0; c < cols; c++) {
    const cx = c === 0 ? tX : tX + firstColW + (c - 1) * restColW;
    const cw = c === 0 ? firstColW : restColW;
    if (c > 0) {
      out += `<line x1="${cx}" y1="${tTop}" x2="${cx}" y2="${tBot}" stroke="#176E5C" stroke-width="1.2"/>`;
    }
    out += `<text x="${cx + cw / 2}" y="${tTop + rowH / 2 + 5}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${esc(tb.headers[c])}</text>`;
    if (tb.rows) {
      for (let r = 0; r < tb.rows.length; r++) {
        const val = tb.rows[r][c];
        out += `<text x="${cx + cw / 2}" y="${tTop + (r + 1.5) * rowH + 5}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${esc(val)}</text>`;
      }
    }
  }

  out += gTitleSvg;

  out += `<rect x="${gX}" y="${plotBot}" width="${gW}" height="${labelH}" fill="#D9F0E9" stroke="none"/>`;
  out += `<rect x="${gX}" y="${gTop}" width="${gW}" height="${gH}" fill="none" stroke="#176E5C" stroke-width="1.5"/>`;

  const waveIdx1 = nSub - 2;
  const waveIdx2 = nSub - 1;
  for (let i = 1; i < nSub; i++) {
    if (gr.wave && (i === waveIdx1 || i === waveIdx2)) continue;
    const y = gTop + i * subH;
    const isMajor = i % 5 === 0;
    out += `<line x1="${plotX}" y1="${y}" x2="${gX + gW}" y2="${y}" stroke="${isMajor ? '#176E5C' : '#AEDDCF'}" stroke-width="${isMajor ? 1.2 : 0.9}"/>`;
  }

  if (gr.wave) {
    const wy1 = gTop + waveIdx1 * subH;
    const wy2 = wy1 + 4;
    const buildWave = (x0, x1, yBase) => {
      let d = `M ${x0} ${yBase}`;
      const step = 12;
      for (let x = x0; x < x1; x += step) {
        const nx = Math.min(x1, x + step);
        const mx = (x + nx) / 2;
        d += ` Q ${(x + mx) / 2} ${yBase - 3}, ${mx} ${yBase} Q ${(mx + nx) / 2} ${yBase + 3}, ${nx} ${yBase}`;
      }
      return d;
    };
    out += `<path d="${buildWave(gX, gX + gW, wy1)}" fill="none" stroke="#176E5C" stroke-width="1.2"/>`;
    out += `<path d="${buildWave(gX, gX + gW, wy2)}" fill="none" stroke="#176E5C" stroke-width="1.2"/>`;
  }

  const ticks = gr.xTicks || ['', '', '', ''];
  const nCols = ticks.length + 1;
  const colW = plotW / nCols;
  for (let i = 1; i < nCols; i++) {
    const vx = plotX + i * colW;
    out += `<line x1="${vx}" y1="${gTop}" x2="${vx}" y2="${plotBot}" stroke="#176E5C" stroke-width="1"/>`;
    const tk = ticks[i - 1];
    if (tk) {
      out += `<text x="${vx}" y="${plotBot + 22}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${esc(tk)}</text>`;
    }
  }

  out += `<line x1="${plotX}" y1="${gTop}" x2="${plotX}" y2="${gBot}" stroke="#176E5C" stroke-width="1.5"/>`;
  out += `<line x1="${gX}" y1="${plotBot}" x2="${gX + gW}" y2="${plotBot}" stroke="#176E5C" stroke-width="1.5"/>`;
  out += `<line x1="${gX}" y1="${gBot}" x2="${plotX}" y2="${plotBot}" stroke="#176E5C" stroke-width="1.2"/>`;

  if (gr.yUnit) {
    const uStr = gr.yUnit;
    if (/^[㉠㉡㉢]$/.test(uStr)) {
      out += `<text x="${gX + 26}" y="${gTop + 20}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">( ${esc(uStr)} )</text>`;
    } else {
      out += `<text x="${gX + 22}" y="${gTop + 20}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${esc(uStr)}</text>`;
    }
  }

  const nBoxes = gr.yBlankBoxes || 0;
  for (let b = 1; b <= nBoxes; b++) {
    const by = gTop + b * 5 * subH - 9;
    if (by + 18 < plotBot - 12) {
      out += `<rect x="${plotX - 30}" y="${by}" width="26" height="18" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>`;
    }
  }

  out += `<text x="${plotX - 5}" y="${plotBot - 3}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="end">0</text>`;

  if (gr.yLabel) {
    out += `<text x="${gX + 22}" y="${plotBot + 16}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${esc(gr.yLabel)}</text>`;
  }
  if (gr.xLabel) {
    out += `<text x="${plotX - 18}" y="${gBot - 5}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${esc(gr.xLabel)}</text>`;
  }
  if (gr.xUnit) {
    out += `<text x="${gX + gW - 6}" y="${gBot - 6}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="end">${esc(gr.xUnit)}</text>`;
  }

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawTableBlankGraphw427: function (input) { return drawTableBlankGraphw427(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2, 3) - 2단계
  T.push({
    id: 'w42701',
    name: '꺾은선그래프의 가로와 세로 눈금이 나타내는 것 찾기',
    pages: [1, 2, 3],
    level: 2,
    gen(R) {
      const themes = [
        { title: '교실의 온도', xLabel: '시각', xUnit: '(시)', yLabel: '온도', yUnit: '(°C)', cats: ['9', '10', '11', '12', '1'], yMax: 25, yStep: 1, yMajor: 5, base: [16, 18, 20, 22, 23] },
        { title: '거실의 기온', xLabel: '시각', xUnit: '(시)', yLabel: '기온', yUnit: '(°C)', cats: ['8', '9', '10', '11', '12'], yMax: 25, yStep: 1, yMajor: 5, base: [15, 17, 19, 21, 22] },
        { title: '강낭콩의 키', xLabel: '요일', xUnit: '(요일)', yLabel: '키', yUnit: '(cm)', cats: ['월', '화', '수', '목', '금'], yMax: 20, yStep: 1, yMajor: 5, base: [8, 10, 13, 15, 18] },
        { title: '민준이의 몸무게', xLabel: '연도', xUnit: '(년)', yLabel: '몸무게', yUnit: '(kg)', cats: ['2019', '2020', '2021', '2022', '2023'], yMax: 40, yStep: 2, yMajor: 10, base: [24, 26, 30, 32, 36] },
        { title: '박물관 방문자 수', xLabel: '월', xUnit: '(월)', yLabel: '방문자 수', yUnit: '(명)', cats: ['3', '4', '5', '6', '7'], yMax: 250, yStep: 10, yMajor: 50, base: [120, 150, 210, 180, 200] },
        { title: '하루 동안의 강수량', xLabel: '날짜', xUnit: '(일)', yLabel: '강수량', yUnit: '(mm)', cats: ['5', '6', '7', '8', '9'], yMax: 30, yStep: 2, yMajor: 10, base: [12, 18, 24, 14, 16] },
        { title: '공책 판매량', xLabel: '날짜', xUnit: '(일)', yLabel: '판매량', yUnit: '(권)', cats: ['1', '2', '3', '4', '5'], yMax: 50, yStep: 2, yMajor: 10, base: [24, 30, 28, 36, 42] },
        { title: '줄넘기 횟수', xLabel: '요일', xUnit: '(요일)', yLabel: '횟수', yUnit: '(회)', cats: ['월', '화', '수', '목', '금'], yMax: 50, yStep: 2, yMajor: 10, base: [22, 28, 34, 30, 40] }
      ];
      const th = R.pick(themes);
      const d = R.int(0, 2) * th.yStep;
      const vals = th.base.map(v => Math.min(th.yMax - th.yStep, v + d));
      const color = R.pick(['분홍', '파랑', '초록']);

      const correct = `㉠ ${th.xLabel}, ㉡ ${th.yLabel}`;
      const xu = th.xUnit.replace(/[()]/g, '');
      const yu = th.yUnit.replace(/[()]/g, '');
      const wrongs = [
        `㉠ ${th.yLabel}, ㉡ ${th.xLabel}`,
        `㉠ ${xu}, ㉡ ${yu}`,
        `㉠ ${yu}, ㉡ ${xu}`,
        `㉠ ${th.xLabel}, ㉡ ${yu}`,
        `㉠ ${xu}, ㉡ ${th.yLabel}`,
        `㉠ ${th.yLabel}, ㉡ ${yu}`,
        `㉠ ${th.yLabel}, ㉡ ${xu}`,
        `㉠ ${yu}, ㉡ ${th.xLabel}`,
        `㉠ ${xu}, ㉡ ${th.xLabel}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `꺾은선그래프를 보고 가로 눈금 ㉠과 세로 눈금 ㉡이 각각 무엇을 나타내는지 바르게 짝 지은 것을 고르세요.\n가로 눈금 ( ㉠ ), 세로 눈금 ( ㉡ )`,
        figure: {
          tool: 'drawLineGraphE152H',
          input: {
            title: th.title,
            yLabel: th.yLabel,
            yUnit: th.yUnit,
            xLabel: th.xLabel,
            xUnit: th.xUnit,
            categories: th.cats,
            yMin: 0,
            yMax: th.yMax,
            yStep: th.yStep,
            yMajor: th.yMajor,
            series: [{ color, values: vals }]
          }
        },
        choices,
        answer,
        solution: `꺾은선그래프에서 가로 눈금 ㉠은 ${th.xLabel}${H.josa(th.xLabel, '을를')} 나타내고, 세로 눈금 ㉡은 ${th.yLabel}${H.josa(th.yLabel, '을를')} 나타낸다.`
      };
    }
  });

  // 묶음 2 (문항 4, 5) - 3단계
  T.push({
    id: 'w42702',
    name: '꺾은선그래프에서 세로 눈금 한 칸의 크기 구하기',
    pages: [4, 5],
    level: 3,
    gen(R) {
      const names = ['지훈', '민서', '현우', '서연', '도윤', '하은'];
      const name = R.pick(names);
      const scenarios = [
        { desc: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 몸무게를 매년 1월에 조사하여`, title: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 몸무게`, steps: [2, 3], yLabel: '몸무게', unit: 'kg', xLabel: '연도', xUnit: '(년)', cats: ['2019', '2020', '2021', '2022'] },
        { desc: `화분에 심은 식물의 키를 매주 조사하여`, steps: [2, 3, 4], title: '식물의 키', yLabel: '키', unit: 'cm', xLabel: '주', xUnit: '(주)', cats: ['1', '2', '3', '4'] },
        { desc: `사과나무의 높이를 매년 조사하여`, steps: [5, 10, 20], title: '사과나무의 높이', yLabel: '높이', unit: 'cm', xLabel: '연도', xUnit: '(년)', cats: ['2020', '2021', '2022', '2023'] },
        { desc: `농장의 감자 수확량을 매년 조사하여`, steps: [2, 3, 4, 5, 10, 20], title: '감자 수확량', yLabel: '수확량', unit: 'kg', xLabel: '연도', xUnit: '(년)', cats: ['2018', '2019', '2020', '2021'] },
        { desc: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 멀리뛰기 기록을 매달 조사하여`, title: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 멀리뛰기 기록`, steps: [10], yLabel: '기록', unit: 'cm', xLabel: '월', xUnit: '(월)', cats: ['3', '4', '5', '6'] }
      ];
      const sc = R.pick(scenarios);
      const step = R.pick(sc.steps);
      const major = step * 5;
      const yMax = major * 3 + step * 3;
      const ticks = [4, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16];
      const picked = R.sample(ticks, 4).sort((a, b) => a - b);
      const vals = picked.map(t => t * step);

      return {
        question: `${sc.desc} 나타낸 꺾은선그래프입니다. 세로 눈금 한 칸은 몇 $\\text{${sc.unit}}$${sc.unit === 'kg' ? '을' : '를'} 나타내는지 수를 쓰세요.`,
        figure: {
          tool: 'drawLineGraphE152H',
          input: {
            title: sc.title,
            yLabel: sc.yLabel,
            yUnit: `(${sc.unit})`,
            xLabel: sc.xLabel,
            xUnit: sc.xUnit,
            categories: sc.cats,
            yMin: 0,
            yMax,
            yStep: step,
            yMajor: major,
            series: [{ color: R.pick(['분홍', '파랑', '초록']), values: vals }]
          }
        },
        answer: step,
        solution: `세로 눈금 $5$칸이 $${major}\\text{ ${sc.unit}}$를 나타내므로 세로 눈금 한 칸은 $${major}\\div 5=${step}(\\text{${sc.unit}})$이다.`
      };
    }
  });

  // 묶음 3 (문항 6, 7, 8, 9) - 2단계
  T.push({
    id: 'w42703',
    name: '꺾은선그래프에서 특정 때의 값 읽기',
    pages: [6, 7, 8, 9],
    level: 2,
    gen(R) {
      const scenarios = [
        {
          title: '학년별 몸무게', yLabel: '몸무게', unit: 'kg', xLabel: '학년', xUnit: '(학년)',
          cats: ['1', '2', '3', '4'], catText: (c) => `$${c}$학년 때의 몸무게`,
          step: 2, major: 10, minTick: 9, maxTick: 18
        },
        {
          title: '연도별 배 수확량', yLabel: '수확량', unit: 't', xLabel: '연도', xUnit: '(년)',
          cats: ['2019', '2020', '2021', '2022', '2023'], catText: (c) => `$${c}$년의 배 수확량`,
          step: 2, major: 10, minTick: 6, maxTick: 17
        },
        {
          title: '운동장의 온도', yLabel: '온도', unit: '°C', xLabel: '시각', xUnit: '(시)',
          cats: ['9', '10', '11', '12', '1'], catText: (c) => `$${c}$시의 운동장의 온도`,
          step: 1, major: 5, minTick: 5, maxTick: 16
        },
        {
          title: '월별 강수량', yLabel: '강수량', unit: 'mm', xLabel: '월', xUnit: '(월)',
          cats: ['4', '5', '6', '7', '8'], catText: (c) => `$${c}$월의 강수량`,
          step: 5, major: 25, minTick: 4, maxTick: 16
        }
      ];
      const sc = R.pick(scenarios);
      const yMax = sc.major * 3 + sc.step * 3;
      const pool = [];
      for (let t = sc.minTick; t <= sc.maxTick; t++) pool.push(t * sc.step);
      const vals = R.sample(pool, sc.cats.length);
      const askIdx = R.int(0, sc.cats.length - 1);
      const askCat = sc.cats[askIdx];
      const ans = vals[askIdx];
      const qSubj = sc.catText(askCat);

      return {
        question: `꺾은선그래프를 보고 ${qSubj}${H.josa(sc.yLabel, '은는')} 몇 $\\text{${sc.unit}}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawLineGraphE152H',
          input: {
            title: sc.title,
            yLabel: sc.yLabel,
            yUnit: `(${sc.unit})`,
            xLabel: sc.xLabel,
            xUnit: sc.xUnit,
            categories: sc.cats,
            yMin: 0,
            yMax,
            yStep: sc.step,
            yMajor: sc.major,
            series: [{ color: R.pick(['분홍', '파랑', '초록']), values: vals }]
          }
        },
        answer: ans,
        solution: `가로 눈금 ${askCat}${H.josa(askCat, '과와')} 만나는 점의 세로 눈금을 읽으면 $${ans}\\text{ ${sc.unit}}$이다.`
      };
    }
  });

  // 묶음 4 (문항 10, 11) - 3단계
  T.push({
    id: 'w42704',
    name: '꺾은선그래프를 보고 앞으로의 변화 예상하기',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const scenarios = [
        {
          title: '연도별 신생아 수', yLabel: '신생아 수', yUnit: '(명)', xLabel: '연도', xUnit: '(년)',
          cats: ['2009', '2010', '2011', '2012'], nextCat: '2013년', item: '신생아 수',
          dir: 'down', yMin: 200, yMax: 350, yStep: 10, yMajor: 50,
          base: [320, 290, 260, 230]
        },
        {
          title: '연도별 도서관 이용자 수', yLabel: '이용자 수', yUnit: '(명)', xLabel: '연도', xUnit: '(년)',
          cats: ['2019', '2020', '2021', '2022'], nextCat: '2023년', item: '도서관 이용자 수',
          dir: 'up', yMin: 100, yMax: 250, yStep: 10, yMajor: 50,
          base: [130, 160, 190, 220]
        },
        {
          title: '월별 전기 사용량', yLabel: '사용량', yUnit: '(kWh)', xLabel: '월', xUnit: '(월)',
          cats: ['9', '10', '11', '12'], nextCat: '다음 달', item: '전기 사용량',
          dir: 'up', yMin: 200, yMax: 350, yStep: 10, yMajor: 50,
          base: [220, 250, 280, 310]
        },
        {
          title: '월별 종이컵 사용량', yLabel: '사용량', yUnit: '(개)', xLabel: '월', xUnit: '(월)',
          cats: ['3', '4', '5', '6'], nextCat: '7월', item: '종이컵 사용량',
          dir: 'down', yMin: 100, yMax: 250, yStep: 10, yMajor: 50,
          base: [220, 190, 160, 130]
        },
        {
          title: '시간별 강당의 온도', yLabel: '온도', yUnit: '(°C)', xLabel: '시각', xUnit: '(시)',
          cats: ['9', '10', '11', '12'], nextCat: '오후 1시', item: '강당의 온도',
          dir: 'up', yMin: 15, yMax: 30, yStep: 1, yMajor: 5,
          base: [17, 19, 22, 25]
        },
        {
          title: '날짜별 저수지의 물 높이', yLabel: '물 높이', yUnit: '(cm)', xLabel: '날짜', xUnit: '(일)',
          cats: ['1', '2', '3', '4'], nextCat: '5일', item: '저수지의 물 높이',
          dir: 'down', yMin: 120, yMax: 270, yStep: 10, yMajor: 50,
          base: [240, 210, 180, 150]
        }
      ];
      const sc = R.pick(scenarios);
      const offset = R.int(-1, 1) * sc.yStep;
      const vals = sc.base.map(v => v + offset);

      const correct = sc.dir === 'down'
        ? `점점 줄어들고 있으므로 ${sc.nextCat}에는 줄어들 것입니다.`
        : `점점 늘어나고 있으므로 ${sc.nextCat}에는 늘어날 것입니다.`;
      const wrongs = sc.dir === 'down'
        ? [
            `점점 늘어나고 있으므로 ${sc.nextCat}에는 늘어날 것입니다.`,
            `변화가 없으므로 ${sc.nextCat}에도 변하지 않을 것입니다.`,
            `점점 줄어들고 있으므로 ${sc.nextCat}에는 크게 늘어날 것입니다.`,
            `점점 늘어나고 있으므로 ${sc.nextCat}에는 줄어들 것입니다.`
          ]
        : [
            `점점 줄어들고 있으므로 ${sc.nextCat}에는 줄어들 것입니다.`,
            `변화가 없으므로 ${sc.nextCat}에도 변하지 않을 것입니다.`,
            `점점 늘어나고 있으므로 ${sc.nextCat}에는 크게 줄어들 것입니다.`,
            `점점 줄어들고 있으므로 ${sc.nextCat}에는 늘어날 것입니다.`
          ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `꺾은선그래프를 보고 ${sc.nextCat}에는 ${sc.item}${H.josa(sc.item, '이가')} 어떻게 변할 것이라고 예상할 수 있는지 알맞은 것을 고르세요.`,
        figure: {
          tool: 'drawLineGraphE152H',
          input: {
            title: sc.title,
            yLabel: sc.yLabel,
            yUnit: sc.yUnit,
            xLabel: sc.xLabel,
            xUnit: sc.xUnit,
            categories: sc.cats,
            yMin: sc.yMin,
            yMax: sc.yMax,
            yStep: sc.yStep,
            yMajor: sc.yMajor,
            wave: true,
            series: [{ color: R.pick(['분홍', '파랑', '초록']), values: vals }]
          }
        },
        choices,
        answer,
        solution: `꺾은선그래프에서 ${sc.item}${H.josa(sc.item, '이가')} ${sc.dir === 'down' ? '점점 줄어들고 있으므로 앞으로도 줄어들' : '점점 늘어나고 있으므로 앞으로도 늘어날'} 것이라고 예상할 수 있다.`
      };
    }
  });

  // 묶음 5 (문항 12, 13) - 4단계
  T.push({
    id: 'w42705',
    name: '변화가 가장 큰 때와 가장 작은 때 찾기',
    pages: [12, 13],
    level: 4,
    gen(R) {
      const scenarios = [
        {
          desc: '어느 마을의 월별 재활용 쓰레기 양을 조사하여', title: '재활용 쓰레기 양',
          yLabel: '무게', yUnit: '(kg)', xLabel: '월', xUnit: '(월)',
          cats: ['7', '8', '9', '10', '11', '12'], fmt: (c) => `$${c}$월`,
          yMax: 44, yStep: 2, yMajor: 10, item: '재활용 쓰레기 양'
        },
        {
          desc: '어느 박물관의 방문객 수를 조사하여', title: '방문객 수',
          yLabel: '방문객 수', yUnit: '(명)', xLabel: '요일', xUnit: '(요일)',
          cats: ['화', '수', '목', '금', '토'], fmt: (c) => `${c}요일`,
          yMax: 440, yStep: 20, yMajor: 100, item: '방문객 수'
        },
        {
          desc: '서점이 문을 연 뒤 시간별 손님 수를 조사하여', title: '손님 수',
          yLabel: '손님 수', yUnit: '(명)', xLabel: '시각', xUnit: '(시)',
          cats: ['10', '11', '12', '1', '2', '3'], fmt: (c) => `$${c}$시`,
          yMax: 88, yStep: 4, yMajor: 20, item: '손님 수'
        },
        {
          desc: '과수원의 연도별 사과 수확량을 조사하여', title: '사과 수확량',
          yLabel: '수확량', yUnit: '(kg)', xLabel: '연도', xUnit: '(년)',
          cats: ['2018', '2019', '2020', '2021', '2022'], fmt: (c) => `$${c}$년`,
          yMax: 220, yStep: 10, yMajor: 50, item: '사과 수확량'
        }
      ];
      const sc = R.pick(scenarios);
      const askMax = R.int(0, 1) === 0;
      const n = sc.cats.length;
      const diffs = R.sample([1, 2, 3, 4, 6, 7], n - 1);
      const signs = diffs.map(() => R.pick([1, -1]));

      let ticks = [10];
      for (let i = 0; i < n - 1; i++) {
        let nxt = ticks[i] + signs[i] * diffs[i];
        if (nxt < 2 || nxt > 20) {
          nxt = ticks[i] - signs[i] * diffs[i];
        }
        ticks.push(nxt);
      }
      const minT = Math.min(...ticks);
      if (minT < 2) {
        const shift = 2 - minT;
        ticks = ticks.map(t => t + shift);
      }
      const maxT = Math.max(...ticks);
      if (maxT > 21) {
        const shift = maxT - 21;
        ticks = ticks.map(t => t - shift);
      }

      const vals = ticks.map(t => t * sc.yStep);
      const absDiffs = [];
      for (let i = 0; i < n - 1; i++) {
        absDiffs.push(Math.abs(vals[i + 1] - vals[i]));
      }

      let targetIdx = 0;
      for (let i = 1; i < absDiffs.length; i++) {
        if (askMax ? absDiffs[i] > absDiffs[targetIdx] : absDiffs[i] < absDiffs[targetIdx]) {
          targetIdx = i;
        }
      }

      const pairText = (i) => {
        const a = sc.fmt(sc.cats[i]);
        const b = sc.fmt(sc.cats[i + 1]);
        return `${a}${H.josa(a, '과와')} ${b} 사이`;
      };

      const correct = pairText(targetIdx);
      const wrongs = [];
      for (let i = 0; i < n - 1; i++) {
        if (i !== targetIdx) wrongs.push(pairText(i));
      }
      wrongs.push(`${sc.fmt(sc.cats[0])}${H.josa(sc.fmt(sc.cats[0]), '과와')} ${sc.fmt(sc.cats[2])} 사이`);
      wrongs.push(`${sc.fmt(sc.cats[1])}${H.josa(sc.fmt(sc.cats[1]), '과와')} ${sc.fmt(sc.cats[3])} 사이`);

      const { choices, answer } = H.choices(R, correct, wrongs);
      const qWord = askMax ? '변화가 가장 큰' : '변화가 가장 작은';

      return {
        question: `${sc.desc} 나타낸 꺾은선그래프입니다. ${sc.item}의 ${qWord} 때는 언제와 언제 사이인지 고르세요.`,
        figure: {
          tool: 'drawLineGraphE152H',
          input: {
            title: sc.title,
            yLabel: sc.yLabel,
            yUnit: sc.yUnit,
            xLabel: sc.xLabel,
            xUnit: sc.xUnit,
            categories: sc.cats,
            yMin: 0,
            yMax: sc.yMax,
            yStep: sc.yStep,
            yMajor: sc.yMajor,
            series: [{ color: R.pick(['분홍', '파랑', '초록']), values: vals }]
          }
        },
        choices,
        answer,
        solution: `점들을 이은 선분의 기울어진 정도가 가장 ${askMax ? '가파른' : '완만한'} 곳을 찾으면 ${correct}이다.`
      };
    }
  });

  // 묶음 6 (문항 14) - 4단계
  T.push({
    id: 'w42706',
    name: '물결선이 있는 꺾은선그래프에서 조사하지 않은 중간 값 예상하기 (소수 눈금)',
    pages: [14],
    level: 4,
    gen(R) {
      const names = ['이슬', '지민', '현서', '수아', '태민', '유진'];
      const name = R.pick(names);
      const startMonth = R.pick([3, 4, 5, 6, 7]);
      const cats = [0, 1, 2, 3, 4].map(i => String(startMonth + i));
      const baseInt = R.int(128, 142);
      const yMin = baseInt - 0.6;
      const yMax = baseInt + 2.4;

      const t0 = R.int(5, 8);
      const t1 = t0 + R.int(3, 5);
      const t2 = t1 + R.int(0, 2);
      const t3 = t2 + 4;
      const t4 = t3 + 8;
      const ticks = [t0, t1, t2, t3, t4];
      const vals = ticks.map(t => Number((yMin + t * 0.1).toFixed(1)));

      const askIdx = R.pick([2, 3]);
      const mAsk = cats[askIdx];
      const midVal = Number(((vals[askIdx] + vals[askIdx + 1]) / 2).toFixed(1));

      const correct = `약 $${midVal}\\text{ cm}$`;
      const wrongs = [
        `약 $${(midVal - 1).toFixed(1)}\\text{ cm}$`,
        `약 $${(midVal + 1).toFixed(1)}\\text{ cm}$`,
        `약 $${(midVal + 2).toFixed(1)}\\text{ cm}$`,
        `약 $${(midVal + 3).toFixed(1)}\\text{ cm}$`,
        `약 $${(midVal - 2).toFixed(1)}\\text{ cm}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 키를 매월 $1$일에 조사하여 나타낸 꺾은선그래프입니다. $${mAsk}$월 $16$일에 ${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 키는 약 몇 $\\text{cm}$인지 고르세요.`,
        figure: {
          tool: 'drawLineGraphE151H',
          input: {
            graphs: [{
              title: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 키`,
              yLabel: '키',
              yUnit: '(cm)',
              xLabel: '월',
              xUnit: '(월)',
              categories: cats,
              yMin,
              yMax,
              yStep: 0.1,
              yMajor: 0.5,
              wavy: true,
              series: [{ color: R.pick(['분홍', '파랑', '초록']), values: vals }]
            }]
          }
        },
        choices,
        answer,
        solution: `$${mAsk}$월 $16$일은 $${mAsk}$월 $1$일과 $${Number(mAsk) + 1}$월 $1$일의 가운데이므로 그래프에서 두 점의 가운데 높이를 읽으면 약 $${midVal}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 7 (문항 15) - 3단계
  T.push({
    id: 'w42707',
    name: '연도별 꺾은선그래프에서 중간 연도의 값 예상하기',
    pages: [15],
    level: 3,
    gen(R) {
      const startDecade = R.pick([1960, 1970, 1980]);
      const cats = [0, 1, 2, 3, 4].map(i => String(startDecade + i * 10));
      const baseInt = R.int(11, 14);
      const yMin = baseInt + 0.2;
      const yMax = yMin + 1.8;

      const t0 = R.int(2, 4);
      const t1 = t0 + 2;
      const t2 = t1 + 2;
      const t3 = t2 + 6;
      const t4 = t3 + 2;
      const ticks = [t0, t1, t2, t3, t4];
      const vals = ticks.map(t => Number((yMin + t * 0.1).toFixed(1)));

      const askIdx = R.pick([1, 2]);
      const midYear = startDecade + askIdx * 10 + 5;
      const midVal = Number(((vals[askIdx] + vals[askIdx + 1]) / 2).toFixed(1));

      const correct = `약 $${midVal}\\text{ °C}$`;
      const wrongs = [
        `약 $${(midVal - 5).toFixed(1)}\\text{ °C}$`,
        `약 $${(midVal - 3).toFixed(1)}\\text{ °C}$`,
        `약 $${(midVal + 2).toFixed(1)}\\text{ °C}$`,
        `약 $${(midVal + 5).toFixed(1)}\\text{ °C}$`,
        `약 $${(midVal + 3).toFixed(1)}\\text{ °C}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `지구 온난화로 인해 평균 기온이 올라가고 있습니다. 우리나라의 연평균 기온을 조사하여 나타낸 꺾은선그래프를 보고 $${midYear}$년의 연평균 기온은 약 몇 $\\text{°C}$인지 고르세요.`,
        figure: {
          tool: 'drawLineGraphE151H',
          input: {
            graphs: [{
              title: '우리나라의 연평균 기온',
              yLabel: '기온',
              yUnit: '(°C)',
              xLabel: '연도',
              xUnit: '(년)',
              categories: cats,
              yMin,
              yMax,
              yStep: 0.1,
              yMajor: 0.5,
              wavy: true,
              series: [{ color: R.pick(['분홍', '파랑', '초록']), values: vals }]
            }]
          }
        },
        choices,
        answer,
        solution: `$${midYear}$년은 $${cats[askIdx]}$년과 $${cats[askIdx + 1]}$년의 가운데이므로 두 연도의 점을 이은 선분의 가운데 눈금을 읽으면 약 $${midVal}\\text{ °C}$이다.`
      };
    }
  });

  // 묶음 8 (문항 16, 17, 18) - 2단계
  T.push({
    id: 'w42708',
    name: '표를 보고 꺾은선그래프의 가로와 세로에 나타낼 것 정하기',
    pages: [16, 17, 18],
    level: 2,
    gen(R) {
      const scenarios = [
        {
          title: '교실의 온도', h0: '시각(시)', r0: '온도(°C)',
          xName: '시각', yName: '온도', xUnit: '시', yUnit: '°C',
          cats: ['9', '10', '11', '12', '1'], base: [18, 20, 22, 23, 24]
        },
        {
          title: '월별 강수량', h0: '월(월)', r0: '강수량(mm)',
          xName: '월', yName: '강수량', xUnit: '월', yUnit: 'mm',
          cats: ['4', '5', '6', '7', '8'], base: [65, 80, 130, 240, 190]
        },
        {
          title: '날짜별 줄넘기 횟수', h0: '날짜(일)', r0: '횟수(회)',
          xName: '날짜', yName: '횟수', xUnit: '일', yUnit: '회',
          cats: ['1', '2', '3', '4', '5'], base: [30, 35, 42, 40, 50]
        },
        {
          title: '연도별 쌀 수확량', h0: '연도(년)', r0: '수확량(kg)',
          xName: '연도', yName: '수확량', xUnit: '년', yUnit: 'kg',
          cats: ['2019', '2020', '2021', '2022', '2023'], base: [120, 140, 135, 160, 175]
        },
        {
          title: '요일별 방문객 수', h0: '요일(요일)', r0: '방문객 수(명)',
          xName: '요일', yName: '방문객 수', xUnit: '요일', yUnit: '명',
          cats: ['월', '화', '수', '목', '금'], base: [45, 52, 60, 58, 75]
        },
        {
          title: '강낭콩의 키', h0: '날짜(일)', r0: '키(cm)',
          xName: '날짜', yName: '키', xUnit: '일', yUnit: 'cm',
          cats: ['5', '10', '15', '20', '25'], base: [3, 6, 10, 15, 21]
        }
      ];
      const sc = R.pick(scenarios);
      const d = R.int(1, 5);
      const vals = sc.base.map(v => v + d);

      const correct = `가로 눈금: ${sc.xName}, 세로 눈금: ${sc.yName}`;
      const wrongs = [
        `가로 눈금: ${sc.yName}, 세로 눈금: ${sc.xName}`,
        `가로 눈금: ${sc.yUnit}, 세로 눈금: ${sc.xUnit}`,
        `가로 눈금: ${sc.xName}, 세로 눈금: ${sc.xUnit}`,
        `가로 눈금: ${sc.yName}, 세로 눈금: ${sc.yUnit}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `조사한 표를 보고 꺾은선그래프를 그리려고 합니다. 가로 눈금과 세로 눈금에는 각각 무엇을 나타내면 좋을지 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphTableE152H',
          input: {
            title: sc.title,
            headers: [sc.h0, ...sc.cats],
            rows: [[sc.r0, ...vals]],
            rowHeader: true
          }
        },
        choices,
        answer,
        solution: `꺾은선그래프의 가로 눈금에는 ${sc.xName}${H.josa(sc.xName, '을를')} 나타내고, 세로 눈금에는 ${sc.yName}${H.josa(sc.yName, '을를')} 나타내는 것이 좋다.`
      };
    }
  });

  // 묶음 9 (문항 19, 20, 21, 22, 23, 24, 25) - 4단계
  T.push({
    id: 'w42709',
    name: '표를 보고 꺾은선그래프로 나타낼 때 가로·세로 항목과 단위 찾기 (4단계)',
    pages: [19, 20, 21, 22, 23, 24, 25],
    level: 4,
    gen(R) {
      const scenarios = [
        {
          desc: '채송화 씨를 심어 싹이 나기 시작하면서부터 일주일 간격으로 채송화의 키를 재어 기록한',
          title: '채송화의 키', h0: '날짜(일)', r0: '키(cm)',
          cats: ['3', '10', '17', '24'], xUnit: '(일)',
          a1: 'cm', a2: '키', a3: '날짜', base: [1, 5, 9, 15]
        },
        {
          desc: '현주가 매달 읽은 책의 수를 조사하여 기록한',
          title: '읽은 책의 수', h0: '월', r0: '책의 수(권)',
          cats: ['2', '3', '4', '5'], xUnit: '(월)',
          a1: '권', a2: '책의 수', a3: '월', base: [12, 15, 9, 13]
        },
        {
          desc: '효준이가 운동한 시간을 요일별로 기록한',
          title: '효준이의 운동 시간', h0: '요일', r0: '시간(분)',
          cats: ['월', '화', '수', '목'], xUnit: '(요일)',
          a1: '분', a2: '시간', a3: '요일', base: [80, 100, 60, 140]
        },
        {
          desc: '수환이가 하루에 수학 문제집을 몇 쪽씩 풀었는지 요일별로 기록한',
          title: '수환이의 수학 학습량', h0: '요일', r0: '학습량(쪽)',
          cats: ['월', '화', '수', '목'], xUnit: '(요일)',
          a1: '쪽', a2: '학습량', a3: '요일', base: [7, 6, 10, 14]
        },
        {
          desc: '지우가 매달 모은 저금통의 동전 수를 조사하여 기록한',
          title: '모은 동전 수', h0: '월', r0: '동전 수(개)',
          cats: ['3', '4', '5', '6'], xUnit: '(월)',
          a1: '개', a2: '동전 수', a3: '월', base: [20, 35, 25, 40]
        }
      ];
      const sc = R.pick(scenarios);
      const d = R.int(0, 3);
      const vals = sc.base.map(v => v + d);

      const correct = `㉠ ${sc.a1}, ㉡ ${sc.a2}, ㉢ ${sc.a3}`;
      const wrongs = [
        `㉠ ${sc.a2}, ㉡ ${sc.a1}, ㉢ ${sc.a3}`,
        `㉠ ${sc.a1}, ㉡ ${sc.a3}, ㉢ ${sc.a2}`,
        `㉠ ${sc.a3}, ㉡ ${sc.a2}, ㉢ ${sc.a1}`,
        `㉠ ${sc.a2}, ㉡ ${sc.a3}, ㉢ ${sc.a1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${sc.desc} 표를 보고 꺾은선그래프로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableBlankGraphw427',
          input: {
            table: {
              title: sc.title,
              headers: [sc.h0, ...sc.cats],
              rows: [[sc.r0, ...vals]]
            },
            graph: {
              title: sc.title,
              yUnit: '㉠',
              yLabel: '㉡',
              xLabel: '㉢',
              xUnit: sc.xUnit,
              xTicks: sc.cats,
              yBlankBoxes: 3
            }
          }
        },
        choices,
        answer,
        solution: `세로 눈금의 단위인 ㉠에는 ${sc.a1}, 세로 눈금이 나타내는 ㉡에는 ${sc.a2}, 가로 눈금이 나타내는 ㉢에는 ${sc.a3}${H.josa(sc.a3, '을를')} 써야 한다.`
      };
    }
  });

  // 묶음 10 (문항 26) - 3단계
  T.push({
    id: 'w42710',
    name: '표를 보고 꺾은선그래프로 나타낼 때 가로·세로 항목과 단위 찾기 (3단계)',
    pages: [26],
    level: 3,
    gen(R) {
      const names = ['도연', '민준', '서윤', '하준', '지아'];
      const name = R.pick(names);
      const scenarios = [
        {
          desc: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}가 일 년 동안 영화관을 몇 번 방문하였는지 기록한`,
          title: '영화관 방문 횟수', h0: '연도(년)', r0: '횟수(회)',
          cats: ['2018', '2019', '2020', '2021'], xUnit: '(년)',
          a1: '회', a2: '횟수', a3: '연도', base: [10, 8, 16, 9]
        },
        {
          desc: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}네 가족이 매년 캠핑을 간 횟수를 조사하여 기록한`,
          title: '캠핑을 간 횟수', h0: '연도(년)', r0: '횟수(번)',
          cats: ['2019', '2020', '2021', '2022'], xUnit: '(년)',
          a1: '번', a2: '횟수', a3: '연도', base: [6, 9, 12, 8]
        },
        {
          desc: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}네 농장의 연도별 사과 수확량을 기록한`,
          title: '사과 수확량', h0: '연도(년)', r0: '수확량(상자)',
          cats: ['2020', '2021', '2022', '2023'], xUnit: '(년)',
          a1: '상자', a2: '수확량', a3: '연도', base: [25, 30, 28, 35]
        },
        {
          desc: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}가 매달 미술관에 간 횟수를 기록한`,
          title: '미술관 방문 횟수', h0: '월(월)', r0: '횟수(회)',
          cats: ['3', '4', '5', '6'], xUnit: '(월)',
          a1: '회', a2: '횟수', a3: '월', base: [4, 7, 5, 9]
        }
      ];
      const sc = R.pick(scenarios);
      const d = R.int(0, 4);
      const vals = sc.base.map(v => v + d);

      const correct = `㉠ ${sc.a1}, ㉡ ${sc.a2}, ㉢ ${sc.a3}`;
      const wrongs = [
        `㉠ ${sc.a2}, ㉡ ${sc.a1}, ㉢ ${sc.a3}`,
        `㉠ ${sc.a1}, ㉡ ${sc.a3}, ㉢ ${sc.a2}`,
        `㉠ ${sc.a3}, ㉡ ${sc.a2}, ㉢ ${sc.a1}`,
        `㉠ ${sc.a2}, ㉡ ${sc.a3}, ㉢ ${sc.a1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${sc.desc} 표를 보고 꺾은선그래프로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableBlankGraphw427',
          input: {
            table: {
              title: sc.title,
              headers: [sc.h0, ...sc.cats],
              rows: [[sc.r0, ...vals]]
            },
            graph: {
              title: sc.title,
              yUnit: '㉠',
              yLabel: '㉡',
              xLabel: '㉢',
              xUnit: sc.xUnit,
              xTicks: sc.cats,
              yBlankBoxes: 3
            }
          }
        },
        choices,
        answer,
        solution: `세로 눈금의 단위인 ㉠에는 ${sc.a1}, 세로 눈금이 나타내는 ㉡에는 ${sc.a2}, 가로 눈금이 나타내는 ㉢에는 ${sc.a3}${H.josa(sc.a3, '을를')} 써야 한다.`
      };
    }
  });

  // 묶음 11 (문항 27, 28) - 3단계
  T.push({
    id: 'w42711',
    name: '표를 보고 꺾은선그래프를 그리는 데 꼭 필요한 눈금 범위 찾기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const names = ['세환', '민지', '준호', '소연', '태현', '나윤'];
      const name = R.pick(names);
      const mode = R.int(0, 1);
      let title, h0, r0, unit, cats, vals;

      if (mode === 0) {
        title = `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 키`;
        h0 = '월';
        r0 = '키(cm)';
        unit = 'cm';
        const mStart = R.pick([1, 2, 3, 4, 5]);
        cats = [0, 1, 2, 3, 4].map(i => String(mStart + i));
        const base = R.int(124, 138);
        const incs = [0, 0.4, 0.8, 1.6, 2.2];
        vals = incs.map(d => Number((base + d).toFixed(1)));
      } else {
        title = `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 몸무게`;
        h0 = '월';
        r0 = '몸무게(kg)';
        unit = 'kg';
        const mStart = R.pick([3, 4, 5, 6]);
        cats = [0, 1, 2, 3, 4].map(i => String(mStart + i));
        const base = R.int(28, 38);
        const incs = [0, 0.3, 0.7, 1.2, 1.8];
        vals = incs.map(d => Number((base + d).toFixed(1)));
      }

      const minV = vals[0];
      const maxV = vals[vals.length - 1];
      const correct = `$${minV}\\text{ ${unit}}$부터 $${maxV}\\text{ ${unit}}$까지`;
      const wrongs = [
        `$0\\text{ ${unit}}$부터 $${minV}\\text{ ${unit}}$까지`,
        `$${vals[1]}\\text{ ${unit}}$부터 $${maxV}\\text{ ${unit}}$까지`,
        `$${minV}\\text{ ${unit}}$부터 $${vals[3]}\\text{ ${unit}}$까지`,
        `$${vals[1]}\\text{ ${unit}}$부터 $${vals[3]}\\text{ ${unit}}$까지`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${title}를 조사하여 나타낸 표입니다. 꺾은선그래프를 그리는 데 꼭 필요한 부분은 몇 $\\text{${unit}}$부터 몇 $\\text{${unit}}$까지인지 고르세요.`,
        figure: {
          tool: 'drawGraphTableE152H',
          input: {
            title,
            headers: [h0, ...cats],
            rows: [[r0, ...vals]],
            rowHeader: true
          }
        },
        choices,
        answer,
        solution: `조사한 값 중 가장 작은 수가 $${minV}\\text{ ${unit}}$이고 가장 큰 수가 $${maxV}\\text{ ${unit}}$이므로 꼭 필요한 부분은 $${minV}\\text{ ${unit}}$부터 $${maxV}\\text{ ${unit}}$까지이다.`
      };
    }
  });

  // 묶음 12 (문항 29, 30) - 3단계
  T.push({
    id: 'w42712',
    name: '변화를 뚜렷하게 나타내기 위해 물결선으로 줄이기에 알맞은 범위 고르기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const scenarios = [
        {
          title: '월별 자전거 생산량', h0: '월(월)', r0: '생산량(대)', unit: '대',
          cats: ['5', '6', '7', '8', '9'], step: 500, item: '자전거 생산량'
        },
        {
          title: '요일별 줄넘기 횟수', h0: '요일', r0: '횟수(회)', unit: '회',
          cats: ['월', '화', '수', '목', '금'], step: 5, item: '줄넘기 횟수'
        },
        {
          title: '날짜별 박물관 관람객 수', h0: '날짜(일)', r0: '관람객 수(명)', unit: '명',
          cats: ['1', '2', '3', '4', '5'], step: 50, item: '관람객 수'
        },
        {
          title: '연도별 감자 수확량', h0: '연도(년)', r0: '수확량(kg)', unit: 'kg',
          cats: ['2019', '2020', '2021', '2022', '2023'], step: 100, item: '감자 수확량'
        }
      ];
      const sc = R.pick(scenarios);
      const k = R.int(4, 6);
      const cutVal = k * sc.step;
      const smallStep = sc.step / 5;
      const offsets = R.sample([1, 2, 3, 4, 5, 6, 7], 5);
      const vals = offsets.map(o => cutVal + o * smallStep);
      const minVal = Math.min(...vals);

      const correct = `$0\\text{ ${sc.unit}}$와 $${cutVal}\\text{ ${sc.unit}}$ 사이`;
      const wrongs = [
        `$0\\text{ ${sc.unit}}$와 $${(k + 3) * sc.step}\\text{ ${sc.unit}}$ 사이`,
        `$0\\text{ ${sc.unit}}$와 $${(k + 4) * sc.step}\\text{ ${sc.unit}}$ 사이`,
        `$0\\text{ ${sc.unit}}$와 $${(k + 1) * sc.step}\\text{ ${sc.unit}}$ 사이`,
        `$0\\text{ ${sc.unit}}$와 $${(k + 2) * sc.step}\\text{ ${sc.unit}}$ 사이`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `조사한 표를 보고 꺾은선그래프를 그릴 때 ${sc.item}의 변화를 뚜렷하게 나타내기 위하여 물결선으로 줄이기에 가장 알맞은 범위를 고르세요.`,
        figure: {
          tool: 'drawGraphTableE152H',
          input: {
            title: sc.title,
            headers: [sc.h0, ...sc.cats],
            rows: [[sc.r0, ...vals]],
            rowHeader: true
          }
        },
        choices,
        answer,
        solution: `가장 작은 값이 $${minVal}\\text{ ${sc.unit}}$이므로 $${minVal}\\text{ ${sc.unit}}$보다 작으면서 가장 가까운 눈금인 $${cutVal}\\text{ ${sc.unit}}$까지($0\\text{ ${sc.unit}}$와 $${cutVal}\\text{ ${sc.unit}}$ 사이)를 물결선으로 줄이는 것이 알맞다.`
      };
    }
  });

  // 묶음 13-1 (문항 31, 32, 33) - 3단계 (수 단답형)
  T.push({
    id: 'w42713',
    name: '표를 보고 꺾은선그래프로 나타낼 때 가장 큰 값의 월 구하기',
    pages: [31, 32, 33],
    level: 3,
    gen(R) {
      const names = ['하람', '정수', '민재', '서현', '도현', '수빈'];
      const name = R.pick(names);
      const mode = R.int(0, 2);
      let desc, title, h0, r0, yLabel, yUnit, xLabel, xUnit, cats, vals, askText;

      if (mode === 0) {
        desc = `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 몸무게를 매월 $1$일에 조사하여 나타낸 표입니다.`;
        title = `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 몸무게`;
        h0 = '월(월)';
        r0 = '몸무게(kg)';
        yLabel = '몸무게';
        yUnit = '(kg)';
        xLabel = '월';
        xUnit = '(월)';
        const mStart = R.pick([2, 3, 4, 5]);
        cats = [0, 1, 2, 3, 4].map(i => String(mStart + i));
        const base = R.int(32, 38);
        vals = [0, 0.2, 0.8, 0.9, 1.7].map(d => Number((base + d).toFixed(1)));
        askText = '몸무게가 가장 많이 나가는 때는 몇 월인지';
      } else if (mode === 1) {
        desc = `${name}네 집의 월별 수도 사용량을 조사하여 나타낸 표입니다.`;
        title = '수도 사용량';
        h0 = '월(월)';
        r0 = '사용량(t)';
        yLabel = '사용량';
        yUnit = '(t)';
        xLabel = '월';
        xUnit = '(월)';
        const mStart = R.pick([4, 5, 6, 7]);
        cats = [0, 1, 2, 3, 4].map(i => String(mStart + i));
        const pool = R.sample([22, 26, 28, 30, 34, 40, 44, 48], 5);
        vals = pool;
        askText = '수도 사용량이 가장 많은 때는 몇 월인지';
      } else {
        desc = `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}가 매월 읽은 책의 수를 조사하여 나타낸 표입니다.`;
        title = '읽은 책의 수';
        h0 = '월(월)';
        r0 = '책의 수(권)';
        yLabel = '책의 수';
        yUnit = '(권)';
        xLabel = '월';
        xUnit = '(월)';
        const mStart = R.pick([3, 4, 5, 6]);
        cats = [0, 1, 2, 3, 4].map(i => String(mStart + i));
        vals = R.sample([12, 15, 18, 21, 24, 27, 30], 5);
        askText = '책을 가장 많이 읽은 때는 몇 월인지';
      }

      let maxIdx = 0;
      for (let i = 1; i < vals.length; i++) {
        if (vals[i] > vals[maxIdx]) maxIdx = i;
      }
      const ans = Number(cats[maxIdx]);

      return {
        question: `${desc} 표를 보고 꺾은선그래프로 나타냈을 때, ${askText} 수를 쓰세요.`,
        figure: {
          tool: 'drawTableBlankGraphw427',
          input: {
            table: {
              title,
              headers: [h0, ...cats],
              rows: [[r0, ...vals]]
            },
            graph: {
              titleBlank: true,
              yUnit,
              yLabel,
              xLabel,
              xUnit,
              xTicks: ['', '', '', '', ''],
              wave: mode === 0
            }
          }
        },
        answer: ans,
        solution: `표에서 값이 가장 큰 때는 $${vals[maxIdx]}$인 $${ans}$월이다.`
      };
    }
  });

  // 묶음 13-2 (문항 34) - 3단계 (요일 객관식)
  T.push({
    id: 'w42714',
    name: '표를 보고 꺾은선그래프로 나타낼 때 가장 많은 요일 찾기',
    pages: [34],
    level: 3,
    gen(R) {
      const scenarios = [
        { title: '요일별 턱걸이 횟수', r0: '횟수(회)', yLabel: '횟수', yUnit: '(회)', item: '턱걸이 횟수가 가장 많은' },
        { title: '요일별 줄넘기 횟수', r0: '횟수(회)', yLabel: '횟수', yUnit: '(회)', item: '줄넘기 횟수가 가장 많은' },
        { title: '요일별 운동 시간', r0: '시간(분)', yLabel: '시간', yUnit: '(분)', item: '운동 시간이 가장 긴' },
        { title: '요일별 독서 시간', r0: '시간(분)', yLabel: '시간', yUnit: '(분)', item: '독서 시간이 가장 긴' }
      ];
      const sc = R.pick(scenarios);
      const cats = ['월', '화', '수', '목', '금'];
      const vals = R.sample([15, 18, 22, 25, 28, 32, 36, 40], 5);

      let maxIdx = 0;
      for (let i = 1; i < 5; i++) {
        if (vals[i] > vals[maxIdx]) maxIdx = i;
      }
      const correct = `${cats[maxIdx]}요일`;
      const wrongs = cats.filter((_, i) => i !== maxIdx).map(c => `${c}요일`);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `조사한 표를 보고 꺾은선그래프로 나타냈을 때, ${sc.item} 요일은 무슨 요일인지 고르세요.`,
        figure: {
          tool: 'drawTableBlankGraphw427',
          input: {
            table: {
              title: sc.title,
              headers: ['요일(요일)', ...cats],
              rows: [[sc.r0, ...vals]]
            },
            graph: {
              title: sc.title,
              yUnit: sc.yUnit,
              yLabel: sc.yLabel,
              xLabel: '요일',
              xUnit: '(요일)',
              xTicks: ['', '', '', '', ''],
              wave: true
            }
          }
        },
        choices,
        answer,
        solution: `표에서 값이 가장 큰 날은 $${vals[maxIdx]}$인 ${correct}이다.`
      };
    }
  });

  // 묶음 14 (문항 35, 36, 37) - 2단계
  T.push({
    id: 'w42715',
    name: '조사한 내용을 보고 표의 빈칸 채우기',
    pages: [35, 36, 37],
    level: 2,
    gen(R) {
      const names = ['서연', '서준', '민호', '지우', '하윤', '준서'];
      const name = R.pick(names);
      const scenarios = [
        {
          desc: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}네 농장의 딸기 수확량을 조사하여 나타낸 것입니다.`,
          title: '딸기 수확량', h0: '연도(년)', r0: '수확량(kg)', unit: 'kg',
          cats: ['2018', '2019', '2020', '2021', '2022'], catFmt: (c) => `${c}년`,
          pool: [185, 195, 220, 240, 260, 290, 310, 325, 350]
        },
        {
          desc: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}의 멀리뛰기 기록을 조사하여 나타낸 것입니다.`,
          title: '멀리뛰기 기록', h0: '요일', r0: '기록(cm)', unit: 'cm',
          cats: ['월', '화', '수', '목', '금'], catFmt: (c) => `${c}요일`,
          pool: [170, 175, 180, 185, 188, 190, 193, 196]
        },
        {
          desc: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}네 마을의 월별 재활용품 수거량을 조사하여 나타낸 것입니다.`,
          title: '재활용품 수거량', h0: '월(월)', r0: '수거량(kg)', unit: 'kg',
          cats: ['3', '4', '5', '6', '7'], catFmt: (c) => `${c}월`,
          pool: [120, 135, 150, 165, 180, 195, 210, 225]
        },
        {
          desc: `${(name.charCodeAt(name.length - 1) - 44032) % 28 ? name + '이' : name}가 요일별로 줄넘기한 횟수를 조사하여 나타낸 것입니다.`,
          title: '줄넘기 횟수', h0: '요일', r0: '횟수(회)', unit: '회',
          cats: ['월', '화', '수', '목', '금'], catFmt: (c) => `${c}요일`,
          pool: [110, 125, 130, 145, 150, 160, 175, 180]
        }
      ];
      const sc = R.pick(scenarios);
      const vals = R.sample(sc.pool, 5);
      const lines = [
        `${sc.catFmt(sc.cats[0])}: ${vals[0]} ${sc.unit}    ${sc.catFmt(sc.cats[1])}: ${vals[1]} ${sc.unit}`,
        `${sc.catFmt(sc.cats[2])}: ${vals[2]} ${sc.unit}    ${sc.catFmt(sc.cats[3])}: ${vals[3]} ${sc.unit}`,
        `${sc.catFmt(sc.cats[4])}: ${vals[4]} ${sc.unit}`
      ];

      const correct = `㉠ $${vals[0]}$, ㉡ $${vals[1]}$, ㉢ $${vals[2]}$, ㉣ $${vals[3]}$, ㉤ $${vals[4]}$`;
      const wrongs = [
        `㉠ $${vals[1]}$, ㉡ $${vals[0]}$, ㉢ $${vals[2]}$, ㉣ $${vals[3]}$, ㉤ $${vals[4]}$`,
        `㉠ $${vals[0]}$, ㉡ $${vals[2]}$, ㉢ $${vals[1]}$, ㉣ $${vals[3]}$, ㉤ $${vals[4]}$`,
        `㉠ $${vals[0]}$, ㉡ $${vals[1]}$, ㉢ $${vals[2]}$, ㉣ $${vals[4]}$, ㉤ $${vals[3]}$`,
        `㉠ $${vals[4]}$, ㉡ $${vals[3]}$, ㉢ $${vals[2]}$, ㉣ $${vals[1]}$, ㉤ $${vals[0]}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${sc.desc} 조사한 내용을 표로 나타낼 때 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGraphBoxE151H',
          input: {
            mode: 'boxAndTable',
            box: {
              lines,
              align: 'left'
            },
            table: {
              title: sc.title,
              headers: [sc.h0, ...sc.cats],
              rows: [[sc.r0, '㉠', '㉡', '㉢', '㉣', '㉤']],
              rowHeader: true
            }
          }
        },
        choices,
        answer,
        solution: `조사한 자료를 순서대로 표에 옮기면 ㉠은 $${vals[0]}$, ㉡은 $${vals[1]}$, ㉢은 $${vals[2]}$, ㉣은 $${vals[3]}$, ㉤은 $${vals[4]}$이다.`
      };
    }
  });

  // 묶음 15 (문항 38) - 3단계
  T.push({
    id: 'w42716',
    name: '꺾은선그래프를 보고 값 차례로 읽기',
    pages: [38],
    level: 3,
    gen(R) {
      const scenarios = [
        {
          title: '날짜별 박물관의 관람객 수', h0: '날짜(일)', r0: '관람객 수(명)',
          yLabel: '관람객 수', yUnit: '(명)', xLabel: '날짜', xUnit: '(일)',
          cats: ['1', '2', '3', '4', '5'], yMin: 100, yMax: 300, yStep: 20, yMajor: 100
        },
        {
          title: '날짜별 공책 판매량', h0: '날짜(일)', r0: '판매량(권)',
          yLabel: '판매량', yUnit: '(권)', xLabel: '날짜', xUnit: '(일)',
          cats: ['7', '8', '9', '10', '11'], yMin: 20, yMax: 40, yStep: 2, yMajor: 10
        },
        {
          title: '월별 도서관 방문자 수', h0: '월(월)', r0: '방문자 수(명)',
          yLabel: '방문자 수', yUnit: '(명)', xLabel: '월', xUnit: '(월)',
          cats: ['3', '4', '5', '6', '7'], yMin: 50, yMax: 250, yStep: 20, yMajor: 100
        },
        {
          title: '요일별 빵 판매량', h0: '요일(요일)', r0: '판매량(개)',
          yLabel: '판매량', yUnit: '(개)', xLabel: '요일', xUnit: '(요일)',
          cats: ['월', '화', '수', '목', '금'], yMin: 40, yMax: 140, yStep: 10, yMajor: 50
        }
      ];
      const sc = R.pick(scenarios);
      const ticks = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const vals = ticks.map(t => sc.yMin + t * sc.yStep);

      const correct = `㉠ $${vals[0]}$, ㉡ $${vals[1]}$, ㉢ $${vals[2]}$, ㉣ $${vals[3]}$, ㉤ $${vals[4]}$`;
      const wrongs = [
        `㉠ $${vals[1]}$, ㉡ $${vals[0]}$, ㉢ $${vals[2]}$, ㉣ $${vals[3]}$, ㉤ $${vals[4]}$`,
        `㉠ $${vals[0]}$, ㉡ $${vals[2]}$, ㉢ $${vals[1]}$, ㉣ $${vals[3]}$, ㉤ $${vals[4]}$`,
        `㉠ $${vals[0]}$, ㉡ $${vals[1]}$, ㉢ $${vals[2]}$, ㉣ $${vals[4]}$, ㉤ $${vals[3]}$`,
        `㉠ $${vals[0] + sc.yStep}$, ㉡ $${vals[1]}$, ㉢ $${vals[2]}$, ㉣ $${vals[3]}$, ㉤ $${vals[4]}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `꺾은선그래프의 값을 왼쪽부터 차례로 ㉠, ㉡, ㉢, ㉣, ㉤이라고 할 때, 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLineGraphE152H',
          input: {
            title: sc.title,
            yLabel: sc.yLabel,
            yUnit: sc.yUnit,
            xLabel: sc.xLabel,
            xUnit: sc.xUnit,
            categories: sc.cats,
            yMin: sc.yMin,
            yMax: sc.yMax,
            yStep: sc.yStep,
            yMajor: sc.yMajor,
            wave: true,
            series: [{ color: R.pick(['분홍', '파랑', '초록']), values: vals }]
          }
        },
        choices,
        answer,
        solution: `꺾은선그래프의 각 점의 눈금을 차례로 읽으면 ㉠은 $${vals[0]}$, ㉡은 $${vals[1]}$, ㉢은 $${vals[2]}$, ㉣은 $${vals[3]}$, ㉤은 $${vals[4]}$이다.`
      };
    }
  });

  // 묶음 16 (문항 39) - 4단계
  T.push({
    id: 'w42717',
    name: '전달에 비해 가장 많이 늘어난 때와 늘어난 양 구하기',
    pages: [39],
    level: 4,
    gen(R) {
      const scenarios = [
        {
          title: '월별 자전거 생산량', yLabel: '생산량', yUnit: '(대)', unit: '대',
          xLabel: '월', xUnit: '(월)', item: '자전거 생산량',
          yMin: 2000, yMax: 4500, yStep: 100, yMajor: 500
        },
        {
          title: '월별 박물관 관람객 수', yLabel: '관람객 수', yUnit: '(명)', unit: '명',
          xLabel: '월', xUnit: '(월)', item: '관람객 수',
          yMin: 1000, yMax: 3500, yStep: 100, yMajor: 500
        },
        {
          title: '월별 공책 판매량', yLabel: '판매량', yUnit: '(권)', unit: '권',
          xLabel: '월', xUnit: '(월)', item: '공책 판매량',
          yMin: 200, yMax: 450, yStep: 10, yMajor: 50
        },
        {
          title: '월별 도서관 대출 권수', yLabel: '대출 권수', yUnit: '(권)', unit: '권',
          xLabel: '월', xUnit: '(월)', item: '도서관 대출 권수',
          yMin: 400, yMax: 900, yStep: 20, yMajor: 100
        }
      ];
      const sc = R.pick(scenarios);
      const startM = R.pick([3, 4, 5, 6, 7]);
      const cats = [0, 1, 2, 3, 4].map(i => String(startM + i));

      const bigJumpIdx = R.int(0, 3);
      const smallDiffs = R.sample([2, 3, 4, -2, -3], 3);
      const bigJump = R.pick([8, 9, 10]);

      const ticks = [6];
      let sIdx = 0;
      for (let i = 0; i < 4; i++) {
        const d = i === bigJumpIdx ? bigJump : smallDiffs[sIdx++];
        ticks.push(ticks[i] + d);
      }
      const minT = Math.min(...ticks);
      if (minT < 2) {
        const shift = 2 - minT;
        for (let i = 0; i < 5; i++) ticks[i] += shift;
      }

      const vals = ticks.map(t => sc.yMin + t * sc.yStep);
      const ansMonth = cats[bigJumpIdx + 1];
      const ansDiff = bigJump * sc.yStep;

      const correct = `$${ansMonth}$월, $${ansDiff}\\text{ ${sc.unit}}$`;
      const wrongs = [];
      for (let i = 0; i < 4; i++) {
        const m = cats[i + 1];
        const df = Math.abs(vals[i + 1] - vals[i]);
        if (i !== bigJumpIdx) {
          wrongs.push(`$${m}$월, $${df}\\text{ ${sc.unit}}$`);
          wrongs.push(`$${m}$월, $${ansDiff}\\text{ ${sc.unit}}$`);
        }
      }
      wrongs.push(`$${ansMonth}$월, $${ansDiff + sc.yStep * 2}\\text{ ${sc.unit}}$`);
      wrongs.push(`$${ cats[bigJumpIdx] }$월, $${ansDiff}\\text{ ${sc.unit}}$`);

      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `꺾은선그래프를 보고 전달에 비해 ${sc.item}${H.josa(sc.item, '이가')} 가장 많이 늘어난 때는 몇 월이며 몇 $\\text{${sc.unit}}$ 늘어났는지 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLineGraphE152H',
          input: {
            title: sc.title,
            yLabel: sc.yLabel,
            yUnit: sc.yUnit,
            xLabel: sc.xLabel,
            xUnit: sc.xUnit,
            categories: cats,
            yMin: sc.yMin,
            yMax: sc.yMax,
            yStep: sc.yStep,
            yMajor: sc.yMajor,
            wave: true,
            series: [{ color: R.pick(['분홍', '파랑', '초록']), values: vals }]
          }
        },
        choices,
        answer,
        solution: `전달에 비해 가장 많이 늘어난 때는 $${cats[bigJumpIdx]}$월에서 $${ansMonth}$월로 변할 때인 $${ansMonth}$월이고, 늘어난 양은 $${vals[bigJumpIdx + 1]}-${vals[bigJumpIdx]}=${ansDiff}(\\text{${sc.unit}})$이다.`
      };
    }
  });

  return {
    unit: 'w427',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w427',e)}}
