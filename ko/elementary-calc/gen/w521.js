// ---- w521
if(!CALLS['w521']){CALLS['w521']=1;try{
/**
 * drawSignTablew521(input) : 안내 표지판과 그 아래 표를 함께 그린다.
 * 필드:
 *   signLines: string[] (표지판 안의 글 줄들)
 *   tableTitle?: string (표 제목)
 *   rows: (string|number)[][] (표의 행들, 첫 열은 헤더)
 * 예시: { "signLines": ["키 140 cm 이상", "탑승 가능"], "tableTitle": "수희네 모둠 친구들의 키", "rows": [["이름", "수희", "은미"], ["키(cm)", 138, 140]] }
 */
function drawSignTablew521(input) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const signLines = input.signLines || [];
  const title = input.tableTitle || '';
  const rows = input.rows || [];
  const cols = rows[0] ? rows[0].length : 1;
  const W = 336;
  const signW = 148, signH = 48, signX = (W - signW) / 2, signY = 10;
  const postH = 18;
  const titleY = signY + signH + postH + (title ? 20 : 4);
  const tableY = titleY + (title ? 10 : 0);
  const tableW = W - 16, tableX = 8;
  const firstColW = 58;
  const cellW = (tableW - firstColW) / Math.max(1, cols - 1);
  const rowH = 30;
  const H = tableY + rows.length * rowH + 12;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // 기둥 및 받침
  svg += `<rect x="${W / 2 - 5}" y="${signY + signH}" width="10" height="${postH}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
  svg += `<line x1="${W / 2 - 22}" y1="${signY + signH + postH}" x2="${W / 2 + 22}" y2="${signY + signH + postH}" stroke="#176E5C" stroke-width="2.5" stroke-linecap="round"/>`;
  // 표지판
  svg += `<rect x="${signX}" y="${signY}" width="${signW}" height="${signH}" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  signLines.forEach((line, idx) => {
    const ty = signY + (signLines.length === 1 ? 30 : 21 + idx * 18);
    svg += `<text x="${W / 2}" y="${ty}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(line)}</text>`;
  });
  // 표 제목
  if (title) {
    svg += `<text x="${W / 2}" y="${titleY}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(title)}</text>`;
  }
  // 표
  rows.forEach((row, r) => {
    const ry = tableY + r * rowH;
    row.forEach((cell, c) => {
      const cx = c === 0 ? tableX : tableX + firstColW + (c - 1) * cellW;
      const cw = c === 0 ? firstColW : cellW;
      const fill = (c === 0 || r === 0) ? '#D9F0E9' : '#FFFFFF';
      svg += `<rect x="${cx}" y="${ry}" width="${cw}" height="${rowH}" fill="${fill}" stroke="#176E5C" stroke-width="1.2"/>`;
      svg += `<text x="${cx + cw / 2}" y="${ry + 20}" font-size="15" fill="#1B3A5B" text-anchor="middle">${esc(cell)}</text>`;
    });
  });
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawSignTablew521: drawSignTablew521
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계
  T.push({
    id: 'w52101',
    name: '이상과 이하의 개수 각각 구하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const start = R.int(10, 85);
      const len = R.pick([6, 7, 8]);
      const nums = [];
      for (let i = 0; i < len; i++) nums.push(start + i);
      const midIdx = R.int(1, len - 2);
      const target = nums[midIdx];
      const cntGe = len - midIdx;
      const cntLe = midIdx + 1;
      const correct = `$${cntGe}$개, $${cntLe}$개`;
      const wrongs = [
        `$${cntGe - 1}$개, $${cntLe - 1}$개`,
        `$${cntGe - 1}$개, $${cntLe}$개`,
        `$${cntGe}$개, $${cntLe - 1}$개`,
        `$${cntLe}$개, $${cntGe}$개`,
        `$${cntGe + 1}$개, $${cntLe + 1}$개`,
        `$${cntLe - 1}$개, $${cntGe - 1}$개`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 수 중에서 $${target}$ 이상인 수의 개수와 $${target}$ 이하인 수의 개수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawRangeBoxE176H',
          input: { mode: 'numBox', items: nums.map(String) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${target}$ 이상인 수는 $${target}$보다 크거나 같은 수이므로 $${cntGe}$개이고, $${target}$ 이하인 수는 $${target}$보다 작거나 같은 수이므로 $${cntLe}$개이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 2단계
  T.push({
    id: 'w52102',
    name: '이상·이하를 수직선에 나타낸 것 고르기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const base = R.int(10, 85);
      const offset = R.int(3, 5);
      const start = base - offset;
      const end = start + 8;
      const isGe = R.pick([true, false]);
      const term = isGe ? '이상' : '이하';

      const allItems = [
        { key: 'ge_inc', from: base, fromInc: true, rightArrow: true },
        { key: 'gt_exc', from: base, fromInc: false, rightArrow: true },
        { key: 'le_inc', from: base, fromInc: true, leftArrow: true },
        { key: 'lt_exc', from: base, fromInc: false, leftArrow: true },
        { key: 'shift', from: isGe ? base + 1 : base - 1, fromInc: true, rightArrow: isGe, leftArrow: !isGe }
      ];
      const targetKey = isGe ? 'ge_inc' : 'le_inc';
      const shuffled = R.shuffle(allItems);
      const ans = shuffled.findIndex(x => x.key === targetKey) + 1;

      return {
        question: `수의 범위를 수직선에 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawRangeLineE176H',
          input: {
            mode: 'choices',
            prompt: `${base} ${term}인 수`,
            start: start,
            end: end,
            items: shuffled.map(x => ({
              from: x.from,
              fromInc: x.fromInc,
              rightArrow: !!x.rightArrow,
              leftArrow: !!x.leftArrow
            }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `$${base}$ ${term}인 수는 $${base}${H.josa(base, '을를')}$ 포함하므로 $${base}$에 점(●)을 찍고 ${isGe ? '오른쪽' : '왼쪽'}으로 선을 그어 나타낸다.`
      };
    }
  });

  // 묶음 3 (번호 5) - 2단계
  T.push({
    id: 'w52103',
    name: '주어진 자연수 중 이상·이하인 수의 개수',
    pages: [5],
    level: 2,
    gen(R) {
      const step = R.pick([5, 10]);
      const target = R.int(8, 25) * step;
      const offsets = R.shuffle([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 6);
      if (!offsets.includes(0)) offsets[0] = 0;
      const nums = R.shuffle(offsets.map(d => target + d * step));
      const isLe = R.pick([true, false]);
      const term = isLe ? '이하' : '이상';
      const valid = nums.filter(x => isLe ? x <= target : x >= target);
      const ans = valid.length;
      return {
        question: `$${target}$ ${term}인 수는 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawRangeBoxE176H',
          input: { mode: 'numBox', items: nums.map(String) }
        },
        answer: ans,
        solution: `$${target}$ ${term}인 수는 $${valid.join(', ')}$${H.josa(String(valid[valid.length - 1]), '으로')} 모두 $${ans}$개이다.`
      };
    }
  });

  // 묶음 4 (번호 6) - 3단계
  T.push({
    id: 'w52104',
    name: '소수가 섞인 수 중 이상·이하인 수의 개수',
    pages: [6],
    level: 3,
    gen(R) {
      const target = R.int(15, 45);
      const cands = [
        target,
        target - 2,
        target + 1,
        target + 3,
        +(target - 0.2).toFixed(1),
        +(target - 2.1).toFixed(1),
        +(target - 4.5).toFixed(1),
        +(target + 0.4).toFixed(1),
        +(target + 1.8).toFixed(1)
      ];
      const picked = R.sample(cands.slice(1), 7);
      picked.push(target);
      const nums = R.shuffle(picked);
      const isLe = R.pick([true, false]);
      const term = isLe ? '이하' : '이상';
      const valid = nums.filter(x => isLe ? x <= target : x >= target);
      const ans = valid.length;
      return {
        question: `$${target}$ ${term}인 수는 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawRangeBoxE176H',
          input: { mode: 'numBox', cols: 4, items: nums.map(String) }
        },
        answer: ans,
        solution: `$${target}$ ${term}인 수는 $${valid.join(', ')}$${H.josa(String(valid[valid.length - 1]), '으로')} 모두 $${ans}$개이다.`
      };
    }
  });

  // 묶음 5 (번호 7, 8, 9, 10) - 2단계
  T.push({
    id: 'w52105',
    name: '수직선에 나타낸 수의 범위 읽기 (이상·이하)',
    pages: [7, 8, 9, 10],
    level: 2,
    gen(R) {
      const start = R.int(4, 70);
      const len = R.pick([6, 9, 10]);
      const end = start + len;
      const at = R.int(start + 2, end - 2);
      const isGe = R.pick([true, false]);
      const term = isGe ? '이상' : '이하';
      const correct = `$${at}$ ${term}인 수`;
      const wrongs = [
        `$${at}$ ${isGe ? '이하' : '이상'}인 수`,
        `$${at}$ ${isGe ? '초과' : '미만'}인 수`,
        `$${start}$ 이상인 수`,
        `$${end}$ 이하인 수`,
        `$${at}${H.josa(at, '과와')}$ 같은 수`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `수직선에 나타낸 수의 범위를 바르게 쓴 것을 고르세요.`,
        figure: {
          tool: 'drawRangeLineE176H',
          input: {
            mode: 'single',
            start: start,
            end: end,
            from: at,
            fromInc: true,
            rightArrow: isGe,
            leftArrow: !isGe
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${at}$에 점(●)이 찍혀 있고 ${isGe ? '오른쪽' : '왼쪽'}으로 선이 그어져 있으므로 $${at}$ ${term}인 수이다.`
      };
    }
  });

  // 묶음 6 (번호 11, 12) - 3단계
  T.push({
    id: 'w52106',
    name: '표를 보고 이상·이하인 사람 수 구하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const names = R.sample(['우진', '명주', '경희', '원재', '경석', '철희', '경은', '혜미', '주희', '소영', '선혜', '승우'], 6);
      const scenario = R.pick([
        { title: '턱걸이 횟수', header: '횟수(번)', unit: '번', target: R.int(15, 25), dec: false },
        { title: '윗몸일으키기 횟수', header: '횟수(번)', unit: '번', target: R.int(30, 45), dec: false },
        { title: '몸무게', header: '몸무게(kg)', unit: 'kg', target: R.int(38, 45), dec: true },
        { title: '제기차기 기록', header: '횟수(번)', unit: '번', target: R.int(18, 28), dec: false }
      ]);
      const target = scenario.target;
      const isLe = R.pick([true, false]);
      const term = isLe ? '이하' : '이상';
      const diffs = scenario.dec
        ? R.shuffle([-3, -1.5, -0.9, 0, 1.8, 3.4, -2.2, 2.5]).slice(0, 5)
        : R.shuffle([-5, -3, -2, 1, 2, 3, 4]).slice(0, 5);
      diffs.push(0);
      const vals = R.shuffle(diffs).map(d => scenario.dec ? +(target + d).toFixed(1) : target + d);
      const validNames = [];
      vals.forEach((v, i) => {
        if (isLe ? v <= target : v >= target) validNames.push(names[i]);
      });
      const ans = validNames.length;
      return {
        question: `${names[0]}${H.josa(names[0], '이') === '이' ? '이' : ''}네 모둠 학생들의 ${scenario.title}${H.josa(scenario.title, '을를')} 나타낸 표입니다. 기록이 $${target}\\text{ ${scenario.unit}}$ ${term}인 학생은 모두 몇 명인지 구하세요.`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            title: scenario.title,
            rowHeader: true,
            rows: [
              ['이름', ...names],
              [scenario.header, ...vals]
            ]
          }
        },
        answer: ans,
        solution: `$${target}\\text{ ${scenario.unit}}$ ${term}인 학생은 ${validNames.join(', ')}${H.josa(validNames[validNames.length - 1], '으로')} 모두 $${ans}$명이다.`
      };
    }
  });

  // 묶음 7 (번호 13) - 2단계
  T.push({
    id: 'w52107',
    name: '실생활 조건에서 이상인 사람 수 구하기',
    pages: [13],
    level: 2,
    gen(R) {
      const target = R.pick([60, 65, 70]);
      const diffs = R.shuffle([-5, -4, -2, -1, 1, 2, 3, 5]).slice(0, 4);
      diffs.push(0);
      const ages = diffs.map(d => target + d).sort((a, b) => a - b);
      const valid = ages.filter(a => a >= target);
      const ans = valid.length;
      return {
        question: `경로 우대용 교통카드를 받을 수 있는 나이는 $${target}$세 이상입니다. 경로 우대용 교통카드를 받을 수 있는 사람은 모두 몇 명인지 구하세요.`,
        figure: {
          tool: 'drawRangeBoxE176H',
          input: { mode: 'numBox', items: ages.map(a => `${a}세`) }
        },
        answer: ans,
        solution: `$${target}$세 이상인 나이는 ${valid.map(a => `$${a}$세`).join(', ')}이므로 모두 $${ans}$명이다.`
      };
    }
  });

  // 묶음 8 (번호 14) - 3단계
  T.push({
    id: 'w52108',
    name: '표지판의 조건을 만족하는 학생 모두 찾기',
    pages: [14],
    level: 3,
    gen(R) {
      const names = R.sample(['수희', '은미', '현아', '성호', '정호', '시후', '민준', '지아', '서연', '도윤'], 6);
      const limit = R.pick([130, 135, 140, 145]);
      const underDiffs = R.sample([-8, -6, -4, -3, -2, -1], 3);
      const overDiffs = [0, ...R.sample([2, 3, 5, 7, 8, 9], 2)];
      const allDiffs = R.shuffle([...underDiffs, ...overDiffs]);
      const heights = allDiffs.map(d => limit + d);

      const okIndices = [];
      const noIndices = [];
      heights.forEach((h, i) => {
        if (h >= limit) okIndices.push(i);
        else noIndices.push(i);
      });

      const correct = okIndices.map(i => names[i]).join(', ');
      const wrongs = [
        okIndices.filter(i => heights[i] > limit).map(i => names[i]).join(', '),
        [...okIndices.slice(0, 2), noIndices[0]].sort((a, b) => a - b).map(i => names[i]).join(', '),
        [okIndices[0], ...noIndices.slice(0, 2)].sort((a, b) => a - b).map(i => names[i]).join(', '),
        noIndices.map(i => names[i]).join(', '),
        [...okIndices, noIndices[0]].sort((a, b) => a - b).map(i => names[i]).join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${names[0]}네 모둠 학생들이 놀이기구를 타려고 줄을 서 있습니다. 이 놀이기구를 탈 수 있는 학생을 모두 고르세요.`,
        figure: {
          tool: 'drawSignTablew521',
          input: {
            signLines: [`키 ${limit} cm 이상`, `탑승 가능`],
            tableTitle: `${names[0]}네 모둠 친구들의 키`,
            rows: [
              ['이름', ...names],
              ['키(cm)', ...heights]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `키가 $${limit}\\text{ cm}$ 이상인 학생은 ${correct}이다.`
      };
    }
  });

  // 묶음 9 (번호 15, 16) - 3단계
  T.push({
    id: 'w52109',
    name: '소수·분수가 섞인 수에서 초과·미만인 수의 개수',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const target = R.int(22, 50);
      const isGt = R.pick([true, false]);
      const term = isGt ? '초과' : '미만';
      const useFrac = R.pick([true, false]);

      const raw = [
        { val: target, str: String(target) },
        { val: target - 4.5, str: (target - 4.5).toFixed(1) },
        { val: target - 3.9, str: (target - 3.9).toFixed(1) },
        { val: target - 0.2, str: (target - 0.2).toFixed(1) },
        { val: target + 4, str: String(target + 4) },
        { val: target + 6.4, str: (target + 6.4).toFixed(1) },
        useFrac
          ? { val: target - 2.75, str: (target - 2.75).toFixed(2) }
          : { val: target - 5.1, str: (target - 5.1).toFixed(1) }
      ];
      const items = R.shuffle(raw);
      const valid = items.filter(x => isGt ? x.val > target : x.val < target);
      const ans = valid.length;
      return {
        question: `다음 수 중에서 $${target}$ ${term}인 수는 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawRangeBoxE176H',
          input: { mode: 'numBox', items: items.map(x => x.str) }
        },
        answer: ans,
        solution: `$${target}$ ${term}인 수는 $${target}$${H.josa(target, '을를')} 포함하지 않고 $${target}$보다 ${isGt ? '큰' : '작은'} 수이므로 모두 $${ans}$개이다.`
      };
    }
  });

  // 묶음 10 (번호 17, 18) - 2단계
  T.push({
    id: 'w52110',
    name: '초과·미만을 수직선에 바르게 나타낸 것 고르기',
    pages: [17, 18],
    level: 2,
    gen(R) {
      const base = R.int(8, 60);
      const start = base - 3;
      const end = base + 4;
      const isGt = R.pick([true, false]);
      const term = isGt ? '초과' : '미만';

      const allItems = [
        { key: 'gt_exc', from: base, fromInc: false, rightArrow: true },
        { key: 'ge_inc', from: base, fromInc: true, rightArrow: true },
        { key: 'lt_exc', from: base, fromInc: false, leftArrow: true },
        { key: 'le_inc', from: base, fromInc: true, leftArrow: true },
        { key: 'shift', from: isGt ? base + 1 : base - 1, fromInc: false, rightArrow: isGt, leftArrow: !isGt }
      ];
      const targetKey = isGt ? 'gt_exc' : 'lt_exc';
      const shuffled = R.shuffle(allItems);
      const ans = shuffled.findIndex(x => x.key === targetKey) + 1;

      return {
        question: `수의 범위를 수직선에 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawRangeLineE176H',
          input: {
            mode: 'choices',
            prompt: `${base} ${term}인 수`,
            start: start,
            end: end,
            items: shuffled.map(x => ({
              from: x.from,
              fromInc: x.fromInc,
              rightArrow: !!x.rightArrow,
              leftArrow: !!x.leftArrow
            }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `$${base}$ ${term}인 수는 $${base}${H.josa(base, '을를')}$ 포함하지 않으므로 $${base}$에 점(○)을 그리고 ${isGt ? '오른쪽' : '왼쪽'}으로 선을 그어 나타낸다.`
      };
    }
  });

  // 묶음 11 - 1 (번호 19, 21) - 3단계
  T.push({
    id: 'w52111',
    name: '표를 보고 키가 초과인 학생 수 고르기',
    pages: [19, 21],
    level: 3,
    gen(R) {
      const names = R.sample(['민수', '지은', '태호', '수빈', '재현', '하린', '서준', '예은', '도현', '윤서'], 8);
      const baseInt = R.int(140, 158);
      const baseDec = R.pick([2, 4, 5, 6, 8]);
      const target = +(baseInt + baseDec / 10).toFixed(1);
      const diffs = R.shuffle([-2.4, -1.3, -0.5, 0, 0.3, 0.8, 1.4, 2.1, 2.9, 3.5]).slice(0, 7);
      if (!diffs.includes(0)) diffs[0] = 0;
      const heights = R.shuffle(diffs.map(d => +(target + d).toFixed(1)));
      const isGt = R.pick([true, false]);
      const term = isGt ? '초과' : '미만';
      const cnt = heights.filter(h => isGt ? h > target : h < target).length;

      const correct = `$${cnt}$명`;
      const wrongs = [
        `$${Math.max(1, cnt - 1)}$명`,
        `$${cnt + 1}$명`,
        `$${cnt + 2}$명`,
        `$${Math.max(1, cnt - 2)}$명`,
        `$${cnt + 3}$명`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `학생들의 키를 조사하여 나타낸 표입니다. 키가 $${target}\\text{ cm}$ ${term}인 학생은 모두 몇 명인지 고르세요.`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            rowHeader: true,
            rows: [
              ['이름', ...names.slice(0, 7)],
              ['키(cm)', ...heights]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${target}\\text{ cm}$ ${term}${H.josa(term, '은는')} $${target}\\text{ cm}$를 포함하지 않으므로 조건에 맞는 학생은 모두 $${cnt}$명이다.`
      };
    }
  });

  // 묶음 11 - 2 (번호 20, 22) - 3단계
  T.push({
    id: 'w52112',
    name: '표를 보고 점수가 초과인 사람 수 구하기',
    pages: [20, 22],
    level: 3,
    gen(R) {
      const names = R.sample(['민수', '지은', '태호', '수빈', '재현', '하린', '서준', '예은', '도현', '윤서'], 6);
      const subj = R.pick(['수학', '국어', '과학', '사회', '영어']);
      const target = R.pick([75, 80, 85, 90]);
      const diffs = R.shuffle([-8, -5, -3, -1, 1, 3, 5, 7, 9]).slice(0, 5);
      diffs.push(0);
      const scores = R.shuffle(diffs.map(d => target + d));
      const isGt = R.pick([true, false]);
      const term = isGt ? '초과' : '미만';
      const valid = scores.filter(s => isGt ? s > target : s < target);
      const ans = valid.length;
      return {
        question: `학생들의 ${subj} 점수를 나타낸 표입니다. ${subj} 점수가 $${target}$점 ${term}인 사람은 모두 몇 명인지 구하세요.`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            rowHeader: true,
            rows: [
              ['이름', ...names],
              ['점수(점)', ...scores]
            ]
          }
        },
        answer: ans,
        solution: `$${target}$점 ${term}인 점수는 $${target}$점을 포함하지 않으므로 ${valid.length ? `$${valid.join(', ')}$점이고 ` : '해당하는 점수가 없고 '}모두 $${ans}$명이다.`
      };
    }
  });

  // 묶음 12 (번호 23, 24) - 1단계
  T.push({
    id: 'w52113',
    name: '주어진 수 미만·이하인 자연수의 개수',
    pages: [23, 24],
    level: 1,
    gen(R) {
      const n = R.int(6, 35);
      const isLt = R.pick([true, false]);
      const term = isLt ? '미만' : '이하';
      const ans = isLt ? n - 1 : n;
      return {
        question: `$${n}$ ${term}인 자연수는 모두 몇 개인지 구하세요.`,
        answer: ans,
        solution: `$${n}$ ${term}인 자연수는 $1$부터 $${ans}$까지의 자연수이므로 모두 $${ans}$개이다.`
      };
    }
  });

  // 묶음 13 (번호 25, 26) - 3단계
  T.push({
    id: 'w52114',
    name: '초과와 미만에 대한 바른 설명 고르기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const a = R.int(20, 75);
      const b = R.int(12, 55);
      const c = R.int(30, 85);
      const mode = R.int(1, 4);

      let correct = '';
      if (mode === 1) {
        correct = `$${b - 1}, ${b}, ${b + 1}$ 중에서 $${b}$ 초과인 수에 포함되는 수는 $${b + 1}$뿐입니다.`;
      } else if (mode === 2) {
        correct = `$${a}${H.josa(a, '은는')}$ $${a}$ 초과인 수에 포함되지 않습니다.`;
      } else if (mode === 3) {
        correct = `$${b - 1}, ${b}, ${b + 1}$ 중에서 $${b}$ 미만인 수에 포함되는 수는 $${b - 1}$뿐입니다.`;
      } else {
        correct = `$${a}${H.josa(a, '은는')}$ $${a}$ 미만인 수에 포함되지 않습니다.`;
      }

      const wrongs = [
        `$${a}${H.josa(a, '은는')}$ $${a}$ 미만인 수에 포함됩니다.`,
        `$${a}${H.josa(a, '은는')}$ $${a}$ 초과인 수에 포함됩니다.`,
        `$${c}, ${c + 1}, ${c + 2}$ 중에서 $${c}$ 미만인 수에 포함되는 수는 $${c}$뿐입니다.`,
        `$${c - 1}, ${c}, ${c + 1}$ 중에서 $${c}$ 초과인 수에 포함되는 수는 $${c}, ${c + 1}$입니다.`,
        `$${b}${H.josa(b, '은는')}$ $${b}$ 이상인 수에 포함되지 않습니다.`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `수의 범위에 대해 바르게 설명한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `초과와 미만은 기준이 되는 수를 포함하지 않으므로 올바른 설명은 ${ch.answer}번이다.`
      };
    }
  });

  // 묶음 14 - 1 (번호 27) - 4단계
  T.push({
    id: 'w52115',
    name: '육교를 통과할 수 있는 트럭의 수 구하기',
    pages: [27],
    level: 4,
    gen(R) {
      const limitM = R.pick([3, 4]);
      const limitCm = limitM * 100;
      const kPass = R.int(3, 6);
      const exactCount = R.pick([0, 1]);
      const underCms = R.sample([10, 20, 25, 35, 50, 75, 80, 90], kPass - exactCount).map(c => (limitM - 1) * 100 + c);
      const overCms = R.sample([5, 15, 20, 30, 45, 60, 105, 110, 120], 9 - kPass).map(c => limitM * 100 + c);
      const allCms = R.shuffle([...underCms, ...(exactCount === 1 ? [limitCm] : []), ...overCms]);
      const labels = ['가', '나', '다', '라', '마', '바', '사', '아', '자'];
      const fmt = (cm) => {
        const m = Math.floor(cm / 100);
        const r = cm % 100;
        return r === 0 ? `${m} m` : `${m} m ${r} cm`;
      };
      const rows = [
        [labels[0], fmt(allCms[0]), labels[3], fmt(allCms[3]), labels[6], fmt(allCms[6])],
        [labels[1], fmt(allCms[1]), labels[4], fmt(allCms[4]), labels[7], fmt(allCms[7])],
        [labels[2], fmt(allCms[2]), labels[5], fmt(allCms[5]), labels[8], fmt(allCms[8])]
      ];
      const ans = allCms.filter(c => c <= limitCm).length;
      return {
        question: `다음은 트럭의 높이를 나타낸 표입니다. 높이가 $${limitM}\\text{ m}$인 육교를 통과할 수 있는 트럭은 모두 몇 대인지 구하세요.`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            title: '트럭의 높이',
            rows: rows
          }
        },
        answer: ans,
        solution: `높이가 $${limitM}\\text{ m}$인 육교를 통과하려면 트럭의 높이가 $${limitM}\\text{ m}$ 이하이어야 하므로 모두 $${ans}$대이다.`
      };
    }
  });

  // 묶음 14 - 2 (번호 28) - 4단계
  T.push({
    id: 'w52116',
    name: '주차장을 통과할 수 있는 차 모두 고르기',
    pages: [28],
    level: 4,
    gen(R) {
      const limitM = R.pick([2.5, 2.8, 3.2, 3.5]);
      const limitCm = Math.round(limitM * 100);
      const labels = ['가', '나', '다', '라', '마', '바'];

      const okVals = [
        limitCm - 10,
        limitCm - 20,
        limitCm - 40
      ];
      const noVals = [
        limitCm, // 같은 높이지만 번호 28 정답 기준(미만 또는 확실히 작은 값)과 혼동 없도록 초과 값들로 구성
        limitCm + 20,
        limitCm + 60,
        limitCm + 80
      ];
      const pickedNo = R.sample(noVals.slice(1), 3);
      const combined = R.shuffle([
        { ok: true, cm: okVals[0], useDec: false },
        { ok: true, cm: okVals[1], useDec: true },
        { ok: true, cm: okVals[2], useDec: false },
        { ok: false, cm: pickedNo[0], useDec: true },
        { ok: false, cm: pickedNo[1], useDec: true },
        { ok: false, cm: pickedNo[2], useDec: false }
      ]);

      const fmt = (item) => {
        const m = Math.floor(item.cm / 100);
        const r = item.cm % 100;
        if (r === 0) return `${m} m`;
        if (item.useDec && r % 10 === 0) return `${(item.cm / 100).toFixed(1)} m`;
        return `${m} m ${r} cm`;
      };

      const rows = [
        ['차', '차의 높이', '차', '차의 높이'],
        [labels[0], fmt(combined[0]), labels[3], fmt(combined[3])],
        [labels[1], fmt(combined[1]), labels[4], fmt(combined[4])],
        [labels[2], fmt(combined[2]), labels[5], fmt(combined[5])]
      ];

      const okIdx = [];
      const noIdx = [];
      combined.forEach((x, i) => {
        if (x.ok) okIdx.push(i);
        else noIdx.push(i);
      });

      const correct = okIdx.map(i => labels[i]).join(', ');
      const wrongs = [
        [okIdx[0], okIdx[1], noIdx[0]].sort((a, b) => a - b).map(i => labels[i]).join(', '),
        [okIdx[0], noIdx[0], noIdx[1]].sort((a, b) => a - b).map(i => labels[i]).join(', '),
        [okIdx[1], okIdx[2], noIdx[1]].sort((a, b) => a - b).map(i => labels[i]).join(', '),
        noIdx.map(i => labels[i]).join(', '),
        [okIdx[2], noIdx[0], noIdx[2]].sort((a, b) => a - b).map(i => labels[i]).join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `주차장의 높이가 $${limitM}\\text{ m}$입니다. 이 주차장을 통과할 수 있는 차를 모두 고른 것을 찾으세요.`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            title: '차의 높이',
            rows: rows
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ m}=100\\text{ cm}$이므로 차의 높이가 $${limitM}\\text{ m}$($${limitCm}\\text{ cm}$) 이하인 차는 ${correct}이다.`
      };
    }
  });

  // 묶음 15 (번호 29, 30) - 3단계
  T.push({
    id: 'w52117',
    name: '양 끝이 있는 수직선의 수의 범위와 알맞은 말 짝 짓기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const a = R.int(3, 25);
      const b = a + R.int(4, 12);
      const configs = [
        { fromInc: true, toInc: true, t1: '이상', t2: '이하' },
        { fromInc: true, toInc: false, t1: '이상', t2: '미만' },
        { fromInc: false, toInc: true, t1: '초과', t2: '이하' },
        { fromInc: false, toInc: false, t1: '초과', t2: '미만' }
      ];
      const picked = R.pick(configs);
      const correct = `$${a}$ ${picked.t1} $${b}$ ${picked.t2}인 수`;
      const wrongs = configs
        .filter(c => !(c.t1 === picked.t1 && c.t2 === picked.t2))
        .map(c => `$${a}$ ${c.t1} $${b}$ ${c.t2}인 수`);
      wrongs.push(`$${a - 1}$ 이상 $${b + 1}$ 이하인 수`);
      wrongs.push(`$${a}$ 이상 $${b + 1}$ 미만인 수`);

      const ch = H.choices(R, correct, wrongs);
      return {
        question: `수직선에 나타낸 수의 범위를 바르게 말한 것을 고르세요.`,
        figure: {
          tool: 'drawRangeLineE176H',
          input: {
            mode: 'single',
            start: a - 2,
            end: b + 2,
            from: a,
            to: b,
            fromInc: picked.fromInc,
            toInc: picked.toInc
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$에 점(${picked.fromInc ? '●' : '○'})이 있고 $${b}$에 점(${picked.toInc ? '●' : '○'})이 있으므로 $${a}$ ${picked.t1} $${b}$ ${picked.t2}인 수이다.`
      };
    }
  });

  // 묶음 16 (번호 31, 32) - 4단계
  T.push({
    id: 'w52118',
    name: '주어진 수 중에서 두 범위 조건을 만족하는 수의 개수',
    pages: [31, 32],
    level: 4,
    gen(R) {
      const low = R.int(35, 145);
      const high = low + R.int(5, 10);
      const lowInc = R.pick([true, false]);
      const highInc = R.pick([true, false]);
      const tLow = lowInc ? '이상' : '초과';
      const tHigh = highInc ? '이하' : '미만';

      const pool = [
        low - 3,
        +(low - 1.6).toFixed(1),
        low,
        +(low + 0.8).toFixed(1),
        +(low + 2.5).toFixed(1),
        low + 4,
        +(high - 1.2).toFixed(1),
        high,
        +(high + 1.8).toFixed(1),
        +(high + 4.7).toFixed(1)
      ];
      const nums = R.shuffle(pool);
      const valid = nums.filter(x => (lowInc ? x >= low : x > low) && (highInc ? x <= high : x < high));
      const ans = valid.length;
      return {
        question: `다음 수 중에서 $${low}$ ${tLow} $${high}$ ${tHigh}인 수는 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawRangeBoxE176H',
          input: { mode: 'numBox', cols: 5, items: nums.map(String) }
        },
        answer: ans,
        solution: `$${low}$ ${tLow} $${high}$ ${tHigh}인 수는 $${valid.join(', ')}$${H.josa(String(valid[valid.length - 1]), '으로')} 모두 $${ans}$개이다.`
      };
    }
  });

  // 묶음 17 (번호 33, 34, 35) - 4단계
  T.push({
    id: 'w52119',
    name: '주어진 수를 포함하는 수의 범위 모두 찾기',
    pages: [33, 34, 35],
    level: 4,
    gen(R) {
      const x = R.int(25, 85);
      const d1 = R.int(2, 5);
      const d2 = R.int(2, 5);
      const rawItems = [
        { inc: false, text: `${x} 초과 ${x + d1} 이하인 수` },
        { inc: true, text: `${x - 1} 이상 ${x + d2} 미만인 수` },
        { inc: true, text: `${x - d1} 이상 ${x} 이하인 수` },
        { inc: false, text: `${x - d2} 초과 ${x} 미만인 수` }
      ];
      const shuffled = R.shuffle(rawItems);
      const labels = ['가', '나', '다', '라'];
      const lines = shuffled.map((it, i) => `${labels[i]}. ${it.text}`);
      const okLabels = [];
      const noLabels = [];
      shuffled.forEach((it, i) => {
        if (it.inc) okLabels.push(labels[i]);
        else noLabels.push(labels[i]);
      });

      const correct = okLabels.join(', ');
      const wrongs = [
        [okLabels[0], noLabels[0]].sort().join(', '),
        [okLabels[0], noLabels[1]].sort().join(', '),
        [okLabels[1], noLabels[0]].sort().join(', '),
        [okLabels[1], noLabels[1]].sort().join(', '),
        noLabels.join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${x}${H.josa(x, '을를')}$ 포함하는 수의 범위를 모두 찾아 기호를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableBoxE177H',
          input: { mode: 'box', align: 'left', lines: lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `초과와 미만은 경계가 되는 수를 포함하지 않고, 이상과 이하는 포함하므로 $${x}${H.josa(x, '을를')}$ 포함하는 수의 범위는 ${correct}이다.`
      };
    }
  });

  // 묶음 18 (번호 36) - 3단계
  T.push({
    id: 'w52120',
    name: '주어진 수를 포함하는 수의 범위가 아닌 것 고르기',
    pages: [36],
    level: 3,
    gen(R) {
      const x = R.int(25, 90);
      const mode = R.int(1, 3);
      let correct = '';
      if (mode === 1) correct = `$${x - 5}$ 초과 $${x - 1}$ 이하인 수`;
      else if (mode === 2) correct = `$${x - 4}$ 이상 $${x}$ 미만인 수`;
      else correct = `$${x}$ 초과 $${x + 5}$ 이하인 수`;

      const wrongs = [
        `$${x - 1}$ 이상인 수`,
        `$${x}$ 이하인 수`,
        `$${x - 4}$ 초과 $${x + 1}$ 미만인 수`,
        `$${x}$ 이상 $${x + 5}$ 이하인 수`,
        `$${x - 3}$ 이상 $${x}$ 이하인 수`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${x}${H.josa(x, '을를')}$ 포함하는 수의 범위가 아닌 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${correct}에는 $${x}${H.josa(x, '이가')}$ 포함되지 않는다.`
      };
    }
  });

  // 묶음 19 (번호 37, 38) - 3단계
  T.push({
    id: 'w52121',
    name: '수직선에 나타낸 범위에 포함되는 가장 큰·작은 자연수 구하기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const start = R.int(10, 80);
      const end = start + 10;
      const from = start + R.int(2, 4);
      const to = from + R.int(4, 5);
      const fromInc = R.pick([true, false]);
      const toInc = R.pick([true, false]);
      const askMin = R.pick([true, false]);
      const ans = askMin ? (fromInc ? from : from + 1) : (toInc ? to : to - 1);
      const word = askMin ? '가장 작은' : '가장 큰';
      const boundVal = askMin ? from : to;
      const boundInc = askMin ? fromInc : toInc;

      return {
        question: `수직선에 나타낸 수의 범위에 포함되는 ${word} 자연수를 구하세요.`,
        figure: {
          tool: 'drawRangeLineE176H',
          input: {
            mode: 'single',
            start: start,
            end: end,
            from: from,
            to: to,
            fromInc: fromInc,
            toInc: toInc
          }
        },
        answer: ans,
        solution: `$${boundVal}$에 점(${boundInc ? '●' : '○'})이 표시되어 있으므로 $${boundVal}${H.josa(boundVal, '을를')}$ ${boundInc ? '포함한다' : '포함하지 않는다'}. 따라서 범위에 포함되는 ${word} 자연수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 20 - 1 (번호 39, 41) - 3단계
  T.push({
    id: 'w52122',
    name: '점수별 상품표를 보고 받을 수 있는 상품 고르기',
    pages: [39, 41],
    level: 3,
    gen(R) {
      const items = R.sample(['텔레비전', '진공청소기', '전화기', '공중전화카드', '선풍기', '헤드폰', '텀블러', '문화상품권'], 4);
      const b1 = R.pick([200, 300, 400]);
      const step = R.pick([200, 300]);
      const b2 = b1 + step;
      const b3 = b2 + step;
      const b4 = b3 + step;

      const tier = R.int(0, 3);
      let score = 0;
      if (tier === 0) score = b4 + R.pick([50, 100, 200]);
      else if (tier === 1) score = R.pick([b3 + 100, b4]);
      else if (tier === 2) score = R.pick([b2 + 100, b3]);
      else score = R.pick([b1 + 100, b2]);

      const rows = [
        ['점수', '상품'],
        [`${b4}점 초과`, items[0]],
        [`${b3}점 초과 ${b4}점 이하`, items[1]],
        [`${b2}점 초과 ${b3}점 이하`, items[2]],
        [`${b1}점 초과 ${b2}점 이하`, items[3]]
      ];
      const correct = items[tier];
      const others = items.filter((_, i) => i !== tier);
      const extra = ['노트북', '자전거', '우산'].filter(x => !items.includes(x));
      const ch = H.choices(R, correct, [...others, ...extra]);

      return {
        question: `어느 백화점의 고객 카드 점수별 보너스 상품을 나타낸 표입니다. 점수가 $${score}$점일 때, 받을 수 있는 상품을 고르세요.`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            title: '점수별 상품표',
            rows: rows
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${score}$점이 속하는 수의 범위를 표에서 찾으면 받을 수 있는 상품은 ${correct}이다.`
      };
    }
  });

  // 묶음 20 - 2 (번호 40) - 3단계
  T.push({
    id: 'w52123',
    name: '체급별 몸무게 표를 보고 체급 고르기',
    pages: [40],
    level: 3,
    gen(R) {
      const classes = ['핀급', '플라이급', '밴텀급', '페더급', '라이트급'];
      const b1 = R.pick([31, 32, 33, 34]);
      const b2 = b1 + 2;
      const b3 = b2 + 2;
      const b4 = b3 + 2;
      const b5 = b4 + 3;

      const name = R.pick(['준하', '민호', '서준', '지훈', '태민', '현우']);
      const tier = R.int(0, 4);
      let weight = 0;
      if (tier === 0) weight = R.pick([b1 - 1, b1]);
      else if (tier === 1) weight = R.pick([b1 + 1, b2]);
      else if (tier === 2) weight = R.pick([b2 + 1, b3]);
      else if (tier === 3) weight = R.pick([b3 + 1, b4]);
      else weight = R.pick([b4 + 1, b5]);

      const rows = [
        ['체급', '몸무게의 범위(kg)'],
        [classes[0], `${b1} 이하`],
        [classes[1], `${b1} 초과 ${b2} 이하`],
        [classes[2], `${b2} 초과 ${b3} 이하`],
        [classes[3], `${b3} 초과 ${b4} 이하`],
        [classes[4], `${b4} 초과 ${b5} 이하`]
      ];
      const correct = classes[tier];
      const wrongs = classes.filter((_, i) => i !== tier);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `태권도의 각 체급별 몸무게의 범위를 나타낸 표입니다. ${name}의 몸무게가 $${weight}\\text{ kg}$일 때 ${name}의 체급을 고르세요.`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            title: '체급별 몸무게(초등학생용)',
            rows: rows
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${weight}\\text{ kg}$이 속하는 몸무게의 범위를 찾으면 ${name}의 체급은 ${correct}이다.`
      };
    }
  });

  // 묶음 21 - 1 (번호 42) - 4단계
  T.push({
    id: 'w52124',
    name: '두 표를 보고 같은 체급에 속한 학생 모두 찾기',
    pages: [42],
    level: 4,
    gen(R) {
      const names = R.sample(['영우', '창서', '현수', '주원', '인성', '수환', '민재', '도윤', '지호', '건우'], 6);
      const mainName = names[0];
      const others = names.slice(1);

      const b1 = R.pick([32, 33]);
      const b2 = b1 + 2;
      const b3 = b2 + 2;
      const b4 = b3 + 3;

      const mainWeight = +(b3 + 0.8).toFixed(1);
      const otherWeights = [
        { match: false, w: b3 }, // 경계값(초과이므로 불포함)
        { match: false, w: +(b1 + 1.7).toFixed(1) },
        { match: false, w: +(b2 + 1.9).toFixed(1) },
        { match: true, w: b4 }, // 경계값(이하이므로 포함)
        { match: true, w: +(b3 + 2.2).toFixed(1) }
      ];
      const shuffledOthers = R.shuffle(otherWeights);

      const okNames = [];
      const noNames = [];
      shuffledOthers.forEach((item, idx) => {
        if (item.match) okNames.push(others[idx]);
        else noNames.push(others[idx]);
      });

      const correct = okNames.join(', ');
      const wrongs = [
        [okNames[0], noNames[0]].join(', '),
        [okNames[1], noNames[0]].join(', '),
        [okNames[0], noNames[1]].join(', '),
        [noNames[0], noNames[1]].join(', '),
        [okNames[0], okNames[1], noNames[0]].join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${mainName}네 학교 남자 태권도 선수들의 몸무게와 체급별 몸무게를 나타낸 표입니다. ${mainName}${H.josa(mainName, "과와")} 같은 체급에 속한 학생을 모두 고르세요.`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'twoTables',
            top: {
              title: `${mainName}네 학교 남자 태권도 선수들의 몸무게`,
              rowHeader: true,
              rows: [
                ['이름', mainName, ...others],
                ['몸무게(kg)', mainWeight, ...shuffledOthers.map(x => x.w)]
              ]
            },
            bot: {
              title: '체급별 몸무게(초등학교 남학생용)',
              rows: [
                ['체급', '몸무게(kg)'],
                ['핀급', `${b1} 이하`],
                ['플라이급', `${b1} 초과 ${b2} 이하`],
                ['밴텀급', `${b2} 초과 ${b3} 이하`],
                ['페더급', `${b3} 초과 ${b4} 이하`],
                ['라이트급', `${b4} 초과`]
              ]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${mainName}의 몸무게는 $${mainWeight}\\text{ kg}$이므로 페더급($${b3}\\text{ kg}$ 초과 $${b4}\\text{ kg}$ 이하)이다. 같은 체급에 속한 학생은 ${correct}이다.`
      };
    }
  });

  // 묶음 21 - 2 (번호 43) - 4단계
  T.push({
    id: 'w52125',
    name: '두 표를 보고 주차 요금이 같은 자동차 고르기',
    pages: [43],
    level: 4,
    gen(R) {
      const t1 = R.pick([20, 30, 40]);
      const t2 = t1 * 2;
      const t3 = t2 * 2;
      const f2 = R.pick([2000, 3000, 4000]);
      const f3 = f2 + 3000;
      const f4 = f3 + 3000;

      const targetTier = R.pick([0, 1, 2]);
      let gaTime = 0;
      let matchTime = 0;
      let otherTimes = [];

      if (targetTier === 0) {
        gaTime = t1;
        matchTime = t1 - 15;
        otherTimes = [t1 + 15, t2, t2 + 5, t2 + 35];
      } else if (targetTier === 1) {
        gaTime = t2;
        matchTime = t1 + 15;
        otherTimes = [t1 - 10, t1, t2 + 10, t3];
      } else {
        gaTime = t2 + 15;
        matchTime = t3;
        otherTimes = [t1 - 10, t1, t1 + 15, t2];
      }

      const labels = ['나', '다', '라', '마', '바'];
      const matchIdx = R.int(0, 4);
      const times = [];
      let oIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (i === matchIdx) times.push(matchTime);
        else times.push(otherTimes[oIdx++]);
      }

      const correct = `${labels[matchIdx]} 자동차`;
      const wrongs = labels.filter((_, i) => i !== matchIdx).map(l => `${l} 자동차`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `어느 주차장의 주차 요금과 자동차별 주차 시간을 나타낸 표입니다. 가 자동차와 주차 요금이 같은 자동차를 고르세요.`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'twoTables',
            top: {
              title: '주차 요금',
              rows: [
                ['주차 시간(분)', '요금(원)'],
                [`${t1} 이하`, '무료'],
                [`${t1} 초과 ${t2} 이하`, String(f2)],
                [`${t2} 초과 ${t3} 이하`, String(f3)],
                [`${t3} 초과`, String(f4)]
              ]
            },
            bot: {
              title: '자동차별 주차 시간',
              rows: [
                ['자동차', '주차 시간(분)', '자동차', '주차 시간(분)'],
                ['가', gaTime, '라', times[2]],
                ['나', times[0], '마', times[3]],
                ['다', times[1], '바', times[4]]
              ]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가 자동차의 주차 시간은 $${gaTime}$분이므로 같은 요금 구간에 속하는 자동차는 주차 시간이 $${matchTime}$분인 ${correct}이다.`
      };
    }
  });

  // 묶음 22 (번호 44) - 2단계
  T.push({
    id: 'w52126',
    name: '이상·이하인 수가 아닌 것 고르기',
    pages: [44],
    level: 2,
    gen(R) {
      const target = R.int(15, 85);
      const isGe = R.pick([true, false]);
      const term = isGe ? '이상' : '이하';
      const correct = isGe ? `$${target - 1}$` : `$${target + 1}$`;
      const wrongs = isGe
        ? [`$${target}$`, `$${target + 1}$`, `$${target + 2}$`, `$${target + 4}$`, `$${target + 6}$`]
        : [`$${target}$`, `$${target - 1}$`, `$${target - 2}$`, `$${target - 4}$`, `$${target - 6}$`];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 중 $${target}$ ${term}인 수가 아닌 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${target}$ ${term}인 수는 $${target}${H.josa(target, '을를')}$ 포함하여 $${target}$보다 ${isGe ? '크거나' : '작거나'} 같은 수이므로 ${correct}${H.josa(correct, '은는')} 해당하지 않는다.`
      };
    }
  });

  // 묶음 23, 24 통합 (번호 45, 46) - 2단계
  T.push({
    id: 'w52127',
    name: '소수가 포함된 수 중에서 이상·이하인 수 고르기',
    pages: [45, 46],
    level: 2,
    gen(R) {
      const target = R.int(12, 65);
      const isLe = R.pick([true, false]);
      const term = isLe ? '이하' : '이상';
      const askExact = R.pick([true, false]);

      let correctVal;
      if (askExact) {
        correctVal = target;
      } else {
        const diff = R.pick([0.2, 0.7, 1.1, 2.4]);
        correctVal = isLe ? +(target - diff).toFixed(1) : +(target + diff).toFixed(1);
      }
      const correct = `$${correctVal}$`;

      const wrongOffsets = [0.3, 0.9, 1.1, 2, 3, 3.7];
      const wrongs = wrongOffsets.map(d => {
        const v = isLe ? +(target + d).toFixed(1) : +(target - d).toFixed(1);
        return `$${v}$`;
      });
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 중 $${target}$ ${term}인 수를 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${target}$ ${term}인 수는 $${target}$보다 ${isLe ? '작거나' : '크거나'} 같은 수이므로 ${correct}이다.`
      };
    }
  });

  return {
    unit: 'w521',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w521',e)}}
