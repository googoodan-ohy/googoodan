// ---- w502
if(!CALLS['w502']){CALLS['w502']=1;try{
/**
 * drawStepFillw502(input) : 문장 상자와 단계별 빈칸 등식(㉠~㉥)을 그린다.
 * 필드:
 *   - story: string[] (상자 안의 문제 문장 줄 배열)
 *   - q1Label: string (첫째 단계 설명)
 *   - eq1: { prefix: string, b1: string, mid: string, b2: string, unit: string }
 *   - q2Label: string (둘째 단계 설명)
 *   - eq2: { b1: string, mid: string, b2: string, unit: string }
 *   - q3Label: string (셋째 단계 설명)
 *   - eq3: { prefix: string, b1: string, mid1: string, b2: string, mid2: string, b3: string, unit: string }
 * 예시: { story:['연필이 24자루 있었는데...'], q1Label:'(1) 선물로 받은 후 연필의 수는', eq1:{prefix:'24 + ',b1:'㉠',mid:' = ',b2:'㉡',unit:'(자루)입니다.'}, ... }
 */
function drawStepFillw502(input) {
  const story = input.story || [];
  const boxH = story.length * 24 + 20;
  const W = 336;
  const H = boxH + 250;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const drawBox = (x, y, label) =>
    `<rect x="${x}" y="${y}" width="32" height="28" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>` +
    `<text x="${x + 16}" y="${y + 20}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(label)}</text>`;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="8" y="8" width="${W - 16}" height="${boxH}" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  story.forEach((line, i) => {
    svg += `<text x="18" y="${32 + i * 24}" font-family="sans-serif" font-size="15" fill="#1B3A5B">${esc(line)}</text>`;
  });

  const y1 = boxH + 34;
  svg += `<text x="10" y="${y1}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${esc(input.q1Label)}</text>`;
  const e1 = input.eq1;
  const y1e = y1 + 12;
  svg += `<text x="26" y="${y1e + 20}" font-family="sans-serif" font-size="16" fill="#1B3A5B">${esc(e1.prefix)}</text>`;
  svg += drawBox(74, y1e, e1.b1);
  svg += `<text x="112" y="${y1e + 20}" font-family="sans-serif" font-size="16" fill="#1B3A5B">${esc(e1.mid)}</text>`;
  svg += drawBox(132, y1e, e1.b2);
  svg += `<text x="172" y="${y1e + 20}" font-family="sans-serif" font-size="15" fill="#1B3A5B">${esc(e1.unit)}</text>`;

  const y2 = y1e + 54;
  svg += `<text x="26" y="${y2}" font-family="sans-serif" font-size="15" fill="#1B3A5B">${esc(input.q2Label)}</text>`;
  const e2 = input.eq2;
  const y2e = y2 + 10;
  svg += drawBox(26, y2e, e2.b1);
  svg += `<text x="66" y="${y2e + 20}" font-family="sans-serif" font-size="16" fill="#1B3A5B">${esc(e2.mid)}</text>`;
  svg += drawBox(122, y2e, e2.b2);
  svg += `<text x="162" y="${y2e + 20}" font-family="sans-serif" font-size="15" fill="#1B3A5B">${esc(e2.unit)}</text>`;

  const y3 = y2e + 56;
  svg += `<text x="10" y="${y3}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${esc(input.q3Label)}</text>`;
  const e3 = input.eq3;
  const y3e = y3 + 12;
  svg += `<text x="26" y="${y3e + 20}" font-family="sans-serif" font-size="16" fill="#1B3A5B">${esc(e3.prefix)}</text>`;
  svg += drawBox(74, y3e, e3.b1);
  svg += `<text x="112" y="${y3e + 20}" font-family="sans-serif" font-size="16" fill="#1B3A5B">${esc(e3.mid1)}</text>`;
  svg += drawBox(132, y3e, e3.b2);
  svg += `<text x="170" y="${y3e + 20}" font-family="sans-serif" font-size="16" fill="#1B3A5B">${esc(e3.mid2)}</text>`;
  svg += drawBox(190, y3e, e3.b3);
  svg += `<text x="230" y="${y3e + 20}" font-family="sans-serif" font-size="15" fill="#1B3A5B">${esc(e3.unit)}</text>`;

  svg += `</svg>`;
  return svg;
}

/**
 * drawCipherTablew502(input) : 혼합 계산식 3개가 든 상자와 2단 암호표를 그린다.
 * 필드:
 *   - exprs: string[] (계산식 3개, 예: ['8 + 18 − 6 =', '4 × 9 ÷ 2 =', '27 − 64 ÷ 8 + 4 ='])
 *   - labels: string[] (빈칸 기호 3개, 예: ['㉠', '㉡', '㉢'])
 *   - nums1: number[] (윗단 수 6개)
 *   - chars1: string[] (윗단 글자 6개)
 *   - nums2: number[] (아랫단 수 6개)
 *   - chars2: string[] (아랫단 글자 6개)
 * 예시: { exprs:['8 + 18 − 6 =','4 × 9 ÷ 2 =','27 − 64 ÷ 8 + 4 ='], labels:['㉠','㉡','㉢'], nums1:[15,16,17,18,19,20], chars1:['거','놀','즐','랑','아','사'], nums2:[21,22,23,24,25,26], chars2:['마','좋','해','고','워','줘'] }
 */
function drawCipherTablew502(input) {
  const exprs = input.exprs || [];
  const labels = input.labels || ['㉠', '㉡', '㉢'];
  const nums1 = input.nums1 || [];
  const chars1 = input.chars1 || [];
  const nums2 = input.nums2 || [];
  const chars2 = input.chars2 || [];
  const W = 320;
  const H = 290;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="24" y="10" width="${W - 48}" height="108" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;

  exprs.forEach((ex, i) => {
    const y = 38 + i * 32;
    svg += `<text x="40" y="${y}" font-family="sans-serif" font-size="16" fill="#1B3A5B">${esc(ex)}</text>`;
    const bx = 46 + ex.length * 8.8;
    svg += `<rect x="${bx}" y="${y - 19}" width="26" height="24" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>`;
    svg += `<text x="${bx + 13}" y="${y - 1}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(labels[i] || '')}</text>`;
  });

  svg += `<text x="${W / 2}" y="144" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">[암호표]</text>`;

  const tx = 22;
  const ty = 154;
  const cw = 46;
  const rh = 30;
  const rows = [
    { data: nums1, header: true },
    { data: chars1, header: false },
    { data: nums2, header: true },
    { data: chars2, header: false }
  ];

  rows.forEach((row, r) => {
    const ry = ty + r * rh;
    row.data.forEach((cell, c) => {
      const cx = tx + c * cw;
      const fill = row.header ? '#AEDDCF' : '#FFFFFF';
      svg += `<rect x="${cx}" y="${ry}" width="${cw}" height="${rh}" fill="${fill}" stroke="#176E5C" stroke-width="1.2"/>`;
      svg += `<text x="${cx + cw / 2}" y="${ry + 21}" font-family="sans-serif" font-size="15" font-weight="${row.header ? 'bold' : 'normal'}" fill="#1B3A5B" text-anchor="middle">${esc(cell)}</text>`;
    });
  });

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawStepFillw502: function (input) {
    return drawStepFillw502(input);
  },
  drawCipherTablew502: function (input) {
    return drawCipherTablew502(input);
  }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1, 2 (문항 1, 2) - 3단계: 괄호가 있는 덧셈과 뺄셈의 혼합 계산 a - (b + c)
  T.push({
    id: 'w50201',
    name: '괄호가 있는 덧셈과 뺄셈의 혼합 계산',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const b = R.int(12, 39);
      const c = R.int(11, 29);
      const sum = b + c;
      const ans = R.int(12, 38);
      const a = sum + ans;
      return {
        question: `다음 식을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} − (${b} + ${c})`]
          }
        },
        answer: ans,
        solution: `괄호 안을 먼저 계산하면 $${b} + ${c} = ${sum}$이고, $${a} - ${sum} = ${ans}$이다.`
      };
    }
  });

  // 묶음 3 (문항 3, 4) - 3단계: 괄호가 없을 때와 있을 때의 덧셈·뺄셈 계산 결과 비교
  T.push({
    id: 'w50202',
    name: '덧셈과 뺄셈에서 괄호 유무에 따른 크기 비교',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const mode = R.int(1, 2);
      let leftExpr, rightExpr, v1, v2;
      if (mode === 1) {
        const a = R.int(21, 45);
        const b = R.int(25, 49);
        const c = R.int(18, a + b - 10);
        const d = R.int(18, 35);
        const e = R.int(18, 35);
        const f = d + e + R.int(8, 25);
        v1 = a + b - c;
        v2 = f - (d + e);
        leftExpr = `${a}+${b}-${c}`;
        rightExpr = `${f}-(${d}+${e})`;
      } else {
        const b = R.int(15, 38);
        const c = R.int(12, 25);
        const a = b + c + R.int(7, 25);
        v1 = a - b + c;
        v2 = a - (b + c);
        leftExpr = `${a}-${b}+${c}`;
        rightExpr = `${a}-(${b}+${c})`;
      }
      const sign = v1 > v2 ? '>' : v1 < v2 ? '<' : '=';
      const correct = `$${leftExpr} ${sign} ${rightExpr}$`;
      const wrongs = ['>', '=', '<']
        .filter((s) => s !== sign)
        .map((s) => `$${leftExpr} ${s} ${rightExpr}$`);
      wrongs.push(
        `$${leftExpr} = ${v1 + 3}$`,
        `$${rightExpr} = ${v2 + 5}$`,
        `$${leftExpr} ${sign === '>' ? '<' : '>'} ${v1}$`
      );
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `두 식의 계산 결과를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawExprBoxE158H',
          input: {
            mode: 'circleCompare',
            expr: `${leftExpr.replace(/-/g, '−')} ○ ${rightExpr.replace(/-/g, '−')}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${leftExpr} = ${v1}$이고, $${rightExpr} = ${v2}$이므로 $${leftExpr} ${sign} ${rightExpr}$이다.`
      };
    }
  });

  // 묶음 4 (문항 5) - 4단계: 거스름돈 구하기 문장제
  T.push({
    id: 'w50203',
    name: '물건을 사고 받는 거스름돈 구하기',
    pages: [5],
    level: 4,
    gen(R) {
      const name = R.pick(['정희', '민수', '지영', '현우', '수아', '도윤']);
      const pair = R.pick([
        ['과자 한 개', '아이스크림 한 개'],
        ['공책 한 권', '연필 한 자루'],
        ['지우개 한 개', '자 한 개'],
        ['빵 한 개', '우유 한 개'],
        ['스티커 한 장', '색종이 한 묶음']
      ]);
      const p1 = R.int(25, 48) * 10;
      const p2 = R.int(25, 45) * 10;
      const pay = R.pick([1000, 1500, 2000]);
      const ans = pay - (p1 + p2);
      return {
        question: `${name}${H.josa(name, '은는')} $${p1}$원짜리 ${pair[0]}${H.josa(pair[0], '과와')} $${p2}$원짜리 ${pair[1]}${H.josa(pair[1], '을를')} 사고 $${pay}$원을 냈습니다. ${name}${H.josa(name, '이가')} 거스름돈으로 얼마를 받아야 하는지 구하세요.`,
        figure: {
          tool: 'drawSceneE157H',
          input: {
            mode: 'menu',
            items: [
              { title: pair[0].split(' ')[0], price: `${p1}원` },
              { title: pair[1].split(' ')[0], price: `${p2}원` }
            ]
          }
        },
        answer: ans,
        solution: `거스름돈은 $${pay} - (${p1} + ${p2}) = ${pay} - ${p1 + p2} = ${ans}$(원)이다.`
      };
    }
  });

  // 묶음 5 (문항 6, 7) - 3단계: 덧셈과 뺄셈의 혼합 계산식에 알맞은 문제를 만든 사람 고르기
  T.push({
    id: 'w50204',
    name: '덧셈과 뺄셈의 혼합 계산식에 알맞은 문제 찾기',
    pages: [6, 7],
    level: 3,
    gen(R) {
      const names = R.sample(['소연', '민규', '호준', '민주', '서준', '하은', '지호', '예원', '태민', '유나'], 5);
      const type = R.int(1, 2);
      let a, b, c, ans, exprTex, rightStory, wrongStories;

      if (type === 1) {
        a = R.pick([18, 20, 24, 30, 36]);
        b = R.int(4, 8);
        c = R.int(3, 9);
        if (b === c) c++;
        ans = a - b + c;
        exprTex = `${a} - ${b} + ${c} = ${ans}`;
        rightStory = `${names[0]}: 버스에 $${a}$명이 타고 있었는데 정류장에서 $${b}$명이 내리고 $${c}$명이 탔습니다. 버스에 타고 있는 사람은 몇 명입니까?`;
        wrongStories = [
          `${names[1]}: 한 바구니에 달걀이 $${a}$개씩 들어 있습니다. 이 달걀을 $${b}$판 사서 $${c}$명의 학생에게 똑같이 나누어 주면 한 사람에게 몇 개씩 나누어 주면 됩니까?`,
          `${names[2]}: 공책이 $${a}$권 있었는데 친구에게 $${b}$권을 선물로 받고 동생에게 $${c}$권을 주었습니다. 남은 공책은 몇 권입니까?`,
          `${names[3]}: 사탕이 $${a}$개 있었는데 오전에는 $${b}$개를 먹고 오후에도 $${c}$개를 먹었습니다. 남은 사탕은 몇 개입니까?`,
          `${names[4]}: 한 상자에 사과가 $${a}$개씩 $${b}$상자 있습니다. 그중에서 $${c}$개를 먹었다면 남은 사과는 몇 개입니까?`
        ];
      } else {
        a = R.pick([15, 18, 20, 24, 28]);
        b = R.int(3, 7);
        c = R.int(4, 9);
        if (b === c) c++;
        ans = a + b - c;
        exprTex = `${a} + ${b} - ${c} = ${ans}`;
        rightStory = `${names[0]}: 접시에 쿠키가 $${a}$개 있습니다. 아버지가 쿠키를 $${b}$개 사 와 접시 위에 올려놓았고, 그 후 어머니가 $${c}$개 먹었습니다. 접시 위에 남아 있는 쿠키는 몇 개입니까?`;
        wrongStories = [
          `${names[1]}: 한 묶음에 $${a}$자루씩 있는 색연필을 $${b}$묶음 사서 친구 $${c}$명에게 똑같이 나누어 주었습니다. 한 사람마다 받는 색연필은 몇 자루입니까?`,
          `${names[2]}: 구슬이 $${a}$개 있었는데 친구에게 $${b}$개를 주고 동생에게 $${c}$개를 받았습니다. 지금 가지고 있는 구슬은 몇 개입니까?`,
          `${names[3]}: 스티커가 $${a}$장 있었는데 어제 $${b}$장을 모으고 오늘도 $${c}$장을 모았습니다. 모은 스티커는 모두 몇 장입니까?`,
          `${names[4]}: 길이가 $${a}\\text{ cm}$인 테이프에서 $${b}\\text{ cm}$를 잘라 내고 다시 $${c}\\text{ cm}$를 잘라 냈습니다. 남은 테이프는 몇 $\\text{cm}$입니까?`
        ];
      }

      const ch = H.choices(R, rightStory, wrongStories);
      return {
        question: `계산식 $${exprTex}$에 알맞은 문제를 만든 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${exprTex}$은 처음 수 $${a}$에서 ${type === 1 ? `$${b}$만큼 줄어들고 $${c}$만큼 늘어나는` : `$${b}$만큼 늘어나고 $${c}$만큼 줄어드는`} 상황의 문제를 찾으면 된다.`
      };
    }
  });

  // 묶음 6 (문항 8, 9) - 4단계: 덧셈과 뺄셈의 단계별 빈칸 채워 하나의 식으로 나타내기
  T.push({
    id: 'w50205',
    name: '두 식을 하나의 덧셈·뺄셈 혼합 계산식으로 나타내기',
    pages: [8, 9],
    level: 4,
    gen(R) {
      const item = R.pick([
        { name: '연필', unit: '자루' },
        { name: '공책', unit: '권' },
        { name: '색연필', unit: '자루' },
        { name: '지우개', unit: '개' },
        { name: '스티커', unit: '장' }
      ]);
      const a = R.int(15, 29);
      const b = R.int(5, 12);
      const c = R.int(6, 15);
      const step1 = a + b;
      const ans = step1 - c;

      const correct = `㉠ $${b}$, ㉡ $${step1}$, ㉢ $${ans}$, ㉣ $${b}$, ㉤ $${c}$, ㉥ $${ans}$`;
      const wrongs = [
        `㉠ $${b}$, ㉡ $${step1}$, ㉢ $${ans + 2}$, ㉣ $${b}$, ㉤ $${c}$, ㉥ $${ans + 2}$`,
        `㉠ $${c}$, ㉡ $${a + c}$, ㉢ $${ans}$, ㉣ $${c}$, ㉤ $${b}$, ㉥ $${ans}$`,
        `㉠ $${b}$, ㉡ $${a - b}$, ㉢ $${a - b + c}$, ㉣ $${b}$, ㉤ $${c}$, ㉥ $${a - b + c}$`,
        `㉠ $${b}$, ㉡ $${step1}$, ㉢ $${ans}$, ㉣ $${c}$, ㉤ $${b}$, ㉥ $${ans}$`,
        `㉠ $${b}$, ㉡ $${step1 + 1}$, ㉢ $${ans + 1}$, ㉣ $${b}$, ㉤ $${c}$, ㉥ $${ans + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `남은 ${item.name}${H.josa(item.name, '은는')} 몇 ${item.unit}인지 알아보려고 합니다. ㉠~㉥에 알맞은 수를 차례로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawStepFillw502',
          input: {
            story: [
              `${item.name}${H.josa(item.name, '이가')} ${a}${item.unit} 있었는데`,
              `선물로 ${item.name} ${b}${item.unit}${H.josa(item.unit, '을를')} 받은 후`,
              `${c}${item.unit}${H.josa(item.unit, '을를')} 동생에게 주었습니다.`,
              `남은 ${item.name}${H.josa(item.name, '은는')} 몇 ${item.unit}입니까?`
            ],
            q1Label: `(1) 선물로 ${item.name}${H.josa(item.name, '을를')} 받은 후 ${item.name}의 수는`,
            eq1: { prefix: `${a} + `, b1: '㉠', mid: ' = ', b2: '㉡', unit: `(${item.unit})입니다.` },
            q2Label: `동생에게 준 후 남은 ${item.name}의 수는`,
            eq2: { b1: '㉡', mid: ` − ${c} = `, b2: '㉢', unit: `(${item.unit})입니다.` },
            q3Label: `(2) (1)의 두 식을 하나의 식으로 나타내면`,
            eq3: { prefix: `${a} + `, b1: '㉣', mid1: ' − ', b2: '㉤', mid2: ' = ', b3: '㉥', unit: `(${item.unit})입니다.` }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `선물로 받은 후 수는 $${a} + ${b} = ${step1}$(${item.unit})이고, 동생에게 준 후 남은 수는 $${step1} - ${c} = ${ans}$(${item.unit})이다. 하나의 식으로 나타내면 $${a} + ${b} - ${c} = ${ans}$이다.`
      };
    }
  });

  // 묶음 7 (문항 10) - 3단계: 세 자리 수 - 두 자리 수 × 한 자리 수 + 두 자리 수
  T.push({
    id: 'w50206',
    name: '덧셈, 뺄셈, 곱셈이 섞여 있는 식 계산하기 (1)',
    pages: [10],
    level: 3,
    gen(R) {
      const b = R.int(11, 19);
      const c = R.int(4, 8);
      const prod = b * c;
      const a = R.int(prod + 150, 650);
      const d = R.int(25, 95);
      const ans = a - prod + d;
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} − ${b} × ${c} + ${d}`]
          }
        },
        answer: ans,
        solution: `곱셈을 먼저 계산하면 $${b} \\times ${c} = ${prod}$이므로 $${a} - ${prod} + ${d} = ${a - prod} + ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 8 (문항 11) - 3단계: 세 자리 수 + 두 자리 수 - 한 자리 수 × 한 자리 수
  T.push({
    id: 'w50207',
    name: '덧셈, 뺄셈, 곱셈이 섞여 있는 식 계산하기 (2)',
    pages: [11],
    level: 3,
    gen(R) {
      const a = R.int(101, 180);
      const b = R.int(12, 39);
      const c = R.int(4, 9);
      const d = R.int(4, 9);
      const prod = c * d;
      const ans = a + b - prod;
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} + ${b} − ${c} × ${d}`]
          }
        },
        answer: ans,
        solution: `곱셈을 먼저 계산하면 $${c} \\times ${d} = ${prod}$이고, 앞에서부터 차례로 계산하면 $${a} + ${b} - ${prod} = ${a + b} - ${prod} = ${ans}$이다.`
      };
    }
  });

  // 묶음 9, 10, 14 (문항 12, 13, 14, 18) - 3단계: (a + b) × c - d 계산하기
  T.push({
    id: 'w50208',
    name: '괄호가 있는 덧셈, 뺄셈, 곱셈의 혼합 계산 (1)',
    pages: [12, 13, 14, 18],
    level: 3,
    gen(R) {
      const a = R.int(3, 9);
      const b = R.int(3, 9);
      const c = R.int(4, 9);
      const prod = (a + b) * c;
      const d = R.int(12, prod - 10);
      const ans = prod - d;
      return {
        question: `다음 식을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`(${a} + ${b}) × ${c} − ${d}`]
          }
        },
        answer: ans,
        solution: `괄호 안을 먼저 계산하면 $${a} + ${b} = ${a + b}$이고, 곱셈을 계산하면 $${a + b} \\times ${c} = ${prod}$이므로 $${prod} - ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 11 (문항 15) - 2단계: 세 자리 수 - 두 자리 수 × 한 자리 수 + 두 자리 수
  T.push({
    id: 'w50209',
    name: '덧셈, 뺄셈, 곱셈이 섞여 있는 식의 계산 (2단계)',
    pages: [15],
    level: 2,
    gen(R) {
      const b = R.int(11, 18);
      const c = R.int(3, 7);
      const prod = b * c;
      const a = R.int(200, 580);
      const d = R.int(20, 89);
      const ans = a - prod + d;
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} − ${b} × ${c} + ${d}`]
          }
        },
        answer: ans,
        solution: `$${b} \\times ${c} = ${prod}$을 먼저 계산한 뒤 앞에서부터 차례로 계산하면 $${a} - ${prod} + ${d} = ${a - prod} + ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 12 (문항 16) - 2단계: 두 자리 수 - 한 자리 수 × 한 자리 수 + 두 자리 수
  T.push({
    id: 'w50210',
    name: '두 자리 수의 덧셈, 뺄셈, 곱셈 혼합 계산 (1)',
    pages: [16],
    level: 2,
    gen(R) {
      const b = R.int(4, 9);
      const c = R.int(4, 9);
      const prod = b * c;
      const a = R.int(prod + 11, 89);
      const d = R.int(11, 29);
      const ans = a - prod + d;
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} − ${b} × ${c} + ${d}`]
          }
        },
        answer: ans,
        solution: `곱셈을 먼저 계산하면 $${b} \\times ${c} = ${prod}$이므로 $${a} - ${prod} + ${d} = ${a - prod} + ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 13 (문항 17) - 2단계: 두 자리 수 + 한 자리 수 × 한 자리 수 - 한 자리 수
  T.push({
    id: 'w50211',
    name: '두 자리 수의 덧셈, 뺄셈, 곱셈 혼합 계산 (2)',
    pages: [17],
    level: 2,
    gen(R) {
      const a = R.int(14, 49);
      const b = R.int(3, 9);
      const c = R.int(4, 9);
      const d = R.int(5, 19);
      const prod = b * c;
      const ans = a + prod - d;
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} + ${b} × ${c} − ${d}`]
          }
        },
        answer: ans,
        solution: `곱셈을 먼저 계산하면 $${b} \\times ${c} = ${prod}$이므로 $${a} + ${prod} - ${d} = ${a + prod} - ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 15 (문항 19) - 3단계: (a + b) × c - d 객관식
  T.push({
    id: 'w50212',
    name: '괄호가 있는 덧셈, 뺄셈, 곱셈의 혼합 계산 값 고르기',
    pages: [19],
    level: 3,
    gen(R) {
      const a = R.int(4, 9);
      const b = R.int(3, 8);
      const c = R.int(4, 8);
      const prod = (a + b) * c;
      const d = R.int(11, prod - 12);
      const ans = prod - d;
      const wrongs = [
        ans - 2,
        ans - 1,
        ans + 1,
        ans + 2,
        a + b * c - d > 0 ? a + b * c - d : ans + 3
      ];
      const ch = H.choices(R, `$${ans}$`, wrongs.map((w) => `$${w}$`));
      return {
        question: `다음 식을 계산한 값을 고르세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`(${a} + ${b}) × ${c} − ${d}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `괄호 안을 먼저 계산하면 $${a} + ${b} = ${a + b}$이고, $${a + b} \\times ${c} - ${d} = ${prod} - ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 16 (문항 20) - 3단계: a + (b - c) × d 계산하기
  T.push({
    id: 'w50213',
    name: '괄호가 있는 덧셈, 뺄셈, 곱셈의 혼합 계산 (2)',
    pages: [20],
    level: 3,
    gen(R) {
      const a = R.int(12, 38);
      const diff = R.int(4, 9);
      const c = R.int(11, 22);
      const b = c + diff;
      const d = R.int(4, 9);
      const ans = a + diff * d;
      return {
        question: `다음 식을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} + (${b} − ${c}) × ${d}`]
          }
        },
        answer: ans,
        solution: `괄호 안을 먼저 계산하면 $${b} - ${c} = ${diff}$이고, 곱셈을 계산하면 $${diff} \\times ${d} = ${diff * d}$이므로 $${a} + ${diff * d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 17 (문항 21, 22) - 4단계: 계산 결과가 가장 큰 식 고르기
  T.push({
    id: 'w50214',
    name: '혼합 계산의 결과가 가장 큰 식 고르기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const items = [];

      const a1 = R.int(40, 65), b1 = R.int(70, 95), c1 = R.int(35, 48);
      items.push({ tex: `$${a1} + ${b1} - ${c1} \\times 2$`, val: a1 + b1 - c1 * 2 });

      const a2 = R.int(21, 34), b2 = R.int(31, 45), d2 = R.int(40, 65);
      items.push({ tex: `$(${a2} + ${b2}) \\times 3 - ${d2}$`, val: (a2 + b2) * 3 - d2 });

      const b3 = R.int(11, 16), c3 = R.int(3, 7), a3 = R.int(180, 210);
      items.push({ tex: `$${a3} - (${b3} + ${c3}) \\times 6$`, val: a3 - (b3 + c3) * 6 });

      const a4 = R.int(41, 52), b4 = R.int(11, 18), d4 = R.int(60, 90);
      items.push({ tex: `$(${a4} - ${b4}) \\times 4 - ${d4}$`, val: (a4 - b4) * 4 - d4 });

      const a5 = R.int(85, 110), b5 = R.int(25, 35), d5 = R.int(11, 19);
      items.push({ tex: `$${a5} + ${b5} \\times 3 - ${d5}$`, val: a5 + b5 * 3 - d5 });

      items.sort((x, y) => y.val - x.val);
      if (items[0].val === items[1].val) return this.gen(R);

      const correct = items[0].tex;
      const wrongs = items.slice(1).map((x) => x.tex);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 중 계산 결과가 가장 큰 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `각 식을 계산해 보면 ${items.map((x) => `${x.tex} $= ${x.val}$`).join(', ')}이므로 계산 결과가 가장 큰 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 18 (문항 23, 24) - 4단계: 두 식의 계산 결과와 기준 수의 차 비교
  T.push({
    id: 'w50215',
    name: '기준 수에 더 가까운 혼합 계산식과 계산 결과 찾기',
    pages: [23, 24],
    level: 4,
    gen(R) {
      const target = R.pick([40, 50, 60]);
      const a1 = R.int(6, 9), b1 = R.int(12, 16), c1 = R.int(6, 9), d1 = R.int(4, 9);
      const v1 = a1 * (b1 - c1) + d1;
      const b2 = R.int(3, 6), c2 = R.int(3, 6), d2 = R.int(3, 5), a2 = R.int(62, 85);
      let v2 = a2 - (b2 + c2) * d2;
      let a2Adj = a2;
      if (Math.abs(v1 - target) === Math.abs(v2 - target)) {
        a2Adj += 3;
        v2 += 3;
      }

      const dGa = Math.abs(v1 - target);
      const dNa = Math.abs(v2 - target);
      const winLabel = dGa < dNa ? '가' : '나';
      const winVal = dGa < dNa ? v1 : v2;

      return {
        question: `가와 나 중에서 계산 결과가 $${target}$에 더 가까운 식의 계산 결과를 구하세요.`,
        figure: {
          tool: 'drawCalcBoxE157H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `가. ${a1} × (${b1} − ${c1}) + ${d1}`,
              `나. ${a2Adj} − (${b2} + ${c2}) × ${d2}`
            ]
          }
        },
        answer: winVal,
        solution: `가를 계산하면 $${v1}$이고 나를 계산하면 $${v2}$이다. 따라서 $${target}$에 더 가까운 식은 ${winLabel}이고 그 계산 결과는 $${winVal}$이다.`
      };
    }
  });

  // 묶음 19 (문항 25, 26, 27) - 2단계: 세 자리 수 - 세 자리 수 ÷ 한 자리 수 + 두 자리 수
  T.push({
    id: 'w50216',
    name: '덧셈, 뺄셈, 나눗셈이 섞여 있는 식 계산하기 (1)',
    pages: [25, 26, 27],
    level: 2,
    gen(R) {
      const c = R.int(3, 8);
      const q = R.int(26, 48);
      const b = c * q;
      const a = R.int(q + 45, 160);
      const d = R.int(12, 39);
      const ans = a - q + d;
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} − ${b} ÷ ${c} + ${d}`]
          }
        },
        answer: ans,
        solution: `나눗셈을 먼저 계산하면 $${b} \\div ${c} = ${q}$이므로 $${a} - ${q} + ${d} = ${a - q} + ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 20, 24 (문항 28, 33) - 2단계: 두 자리 수 + 두 자리 수 ÷ 한 자리 수 - 두 자리 수
  T.push({
    id: 'w50217',
    name: '덧셈, 뺄셈, 나눗셈이 섞여 있는 식 계산하기 (2)',
    pages: [28, 33],
    level: 2,
    gen(R) {
      const c = R.int(4, 9);
      const q = R.int(6, 11);
      const b = c * q;
      const a = R.int(45, 89);
      const d = R.int(18, a + q - 15);
      const ans = a + q - d;
      return {
        question: `다음 식을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} + ${b} ÷ ${c} − ${d}`]
          }
        },
        answer: ans,
        solution: `나눗셈을 먼저 계산하면 $${b} \\div ${c} = ${q}$이므로 $${a} + ${q} - ${d} = ${a + q} - ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 21, 26 (문항 29, 30, 35) - 3단계: (a + b) ÷ c - d 계산하기
  T.push({
    id: 'w50218',
    name: '괄호가 있는 덧셈, 뺄셈, 나눗셈의 혼합 계산 (1)',
    pages: [29, 30, 35],
    level: 3,
    gen(R) {
      const c = R.int(11, 16);
      const q = R.int(7, 12);
      const sum = c * q;
      const b = R.int(18, 39);
      const a = sum - b;
      const d = R.int(2, q - 2);
      const ans = q - d;
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`(${a} + ${b}) ÷ ${c} − ${d}`]
          }
        },
        answer: ans,
        solution: `괄호 안을 먼저 계산하면 $${a} + ${b} = ${sum}$이고, 나눗셈을 계산하면 $${sum} \\div ${c} = ${q}$이므로 $${q} - ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 22 (문항 31) - 3단계: (a + b) - c ÷ d 계산하기
  T.push({
    id: 'w50219',
    name: '괄호가 있는 덧셈, 뺄셈, 나눗셈의 혼합 계산 (2)',
    pages: [31],
    level: 3,
    gen(R) {
      const a = R.int(25, 55);
      const b = R.int(15, 39);
      const d = R.int(4, 9);
      const q = R.int(5, 11);
      const c = d * q;
      const ans = a + b - q;
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`(${a} + ${b}) − ${c} ÷ ${d}`]
          }
        },
        answer: ans,
        solution: `괄호 안을 먼저 계산하면 $${a} + ${b} = ${a + b}$이고, 나눗셈을 계산하면 $${c} \\div ${d} = ${q}$이므로 $${a + b} - ${q} = ${ans}$이다.`
      };
    }
  });

  // 묶음 23 (문항 32) - 2단계: 두 자리 수 - 두 자리 수 + 두 자리 수 ÷ 한 자리 수
  T.push({
    id: 'w50220',
    name: '덧셈, 뺄셈, 나눗셈이 섞여 있는 식 계산하기 (3)',
    pages: [32],
    level: 2,
    gen(R) {
      const a = R.int(45, 85);
      const b = R.int(11, 29);
      const d = R.int(4, 9);
      const q = R.int(5, 9);
      const c = d * q;
      const ans = a - b + q;
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} − ${b} + ${c} ÷ ${d}`]
          }
        },
        answer: ans,
        solution: `나눗셈을 먼저 계산하면 $${c} \\div ${d} = ${q}$이고, 앞에서부터 차례로 계산하면 $${a} - ${b} + ${q} = ${a - b} + ${q} = ${ans}$이다.`
      };
    }
  });

  // 묶음 25 (문항 34) - 3단계: a - (b + c) ÷ d + e 계산하기
  T.push({
    id: 'w50221',
    name: '괄호가 있는 덧셈, 뺄셈, 나눗셈의 혼합 계산 (3)',
    pages: [34],
    level: 3,
    gen(R) {
      const d = R.int(2, 6);
      const q = R.int(12, 24);
      const sum = d * q;
      const c = R.int(7, 19);
      const b = sum - c;
      const a = R.int(q + 25, 89);
      const e = R.int(4, 18);
      const ans = a - q + e;
      return {
        question: `다음 식을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} − (${b} + ${c}) ÷ ${d} + ${e}`]
          }
        },
        answer: ans,
        solution: `괄호 안을 먼저 계산하면 $${b} + ${c} = ${sum}$이고, 나눗셈을 계산하면 $${sum} \\div ${d} = ${q}$이므로 $${a} - ${q} + ${e} = ${a - q} + ${e} = ${ans}$이다.`
      };
    }
  });

  // 묶음 27 (문항 36) - 3단계: a + (b - c ÷ d) ÷ e 계산하기
  T.push({
    id: 'w50222',
    name: '괄호 안에 뺄셈과 나눗셈이 있는 혼합 계산',
    pages: [36],
    level: 3,
    gen(R) {
      const a = R.int(5, 19);
      const d = R.int(3, 8);
      const q1 = R.int(4, 9);
      const c = d * q1;
      const e = R.int(3, 7);
      const q2 = R.int(11, 19);
      const b = e * q2 + q1;
      const ans = a + q2;
      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} + (${b} − ${c} ÷ ${d}) ÷ ${e}`]
          }
        },
        answer: ans,
        solution: `괄호 안의 나눗셈을 먼저 계산하면 $${c} \\div ${d} = ${q1}$이고, $${b} - ${q1} = ${b - q1}$이다. 이어서 $${b - q1} \\div ${e} = ${q2}$이므로 $${a} + ${q2} = ${ans}$이다.`
      };
    }
  });

  // 묶음 28 (문항 37, 38) - 3단계: 계산 결과가 다른 하나 고르기
  T.push({
    id: 'w50223',
    name: '계산 결과가 다른 혼합 계산식 고르기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const target = R.int(16, 26);
      const diffVal = target + R.pick([-6, -4, 4, 6]);

      const d1 = R.int(3, 6), q1 = R.int(4, 8);
      const e1 = `$${diffVal + q1} - ${d1 * q1} \\div ${d1}$`;

      let c2 = R.int(4, 7), d2 = R.int(5, 8);
      while (c2 * d2 === target) d2 = R.int(5, 9);
      const prod2 = c2 * d2;
      const e2 = prod2 > target ? `$${c2} \\times ${d2} - ${prod2 - target}$` : `$${target - prod2} + ${c2} \\times ${d2}$`;

      const b3 = R.int(3, 6), c3 = R.int(3, 5);
      const sub3 = (b3 + c3) * 2;
      const e3 = `$${target + sub3} - (${b3} + ${c3}) \\times 2$`;

      const q4 = R.int(6, 9), c4 = R.int(3, 6), b4 = R.int(9, 14);
      const div4 = (b4 - c4) * q4;
      const e4 = target >= q4 ? `$${div4} \\div (${b4} - ${c4}) + ${target - q4}$` : `$${div4} \\div (${b4} - ${c4}) - ${q4 - target}$`;

      const d5 = R.int(3, 6), q5 = R.int(4, 7);
      let a5 = R.int(q5 + 3, 18);
      if (a5 - q5 === target) a5 -= 1;
      const rem5 = target - (a5 - q5);
      const e5 = rem5 >= 0 ? `$${a5} - ${d5 * q5} \\div ${d5} + ${rem5}$` : `$${a5 - rem5} - ${d5 * q5} \\div ${d5} + ${-rem5}$`;

      const ch = H.choices(R, e1, [e2, e3, e4, e5]);
      return {
        question: `계산 결과가 다른 하나를 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${e1}의 계산 결과는 $${diffVal}$이고, 나머지 네 식의 계산 결과는 모두 $${target}$이다.`
      };
    }
  });

  // 묶음 29 (문항 39, 40) - 4단계: 등식이 성립하도록 알맞은 곳에 ( ) 표시한 식 고르기
  T.push({
    id: 'w50224',
    name: '등식이 성립하도록 괄호 묶기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const c = R.int(2, 5);
      const d = R.int(3, 6);
      const q = R.int(4, 8);
      const b = (c + d) * q * c;
      const a = R.int(q + 25, 79);
      const ans = a - b / (c + d);

      const correct = `$${a} - ${b} \\div (${c} + ${d}) = ${ans}$`;
      const wrongs = [
        `$(${a} - ${b}) \\div ${c} + ${d} = ${ans}$`,
        `$${a} - (${b} \\div ${c}) + ${d} = ${ans}$`,
        `$(${a} - ${b} \\div ${c}) + ${d} = ${ans}$`,
        `$${a} - (${b} \\div ${c} + ${d}) = ${ans}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 등식이 성립하도록 알맞은 곳에 $(\\quad)$ 표시를 한 것을 고르세요.`,
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [`${a} − ${b} ÷ ${c} + ${d} = ${ans}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${c} + ${d} = ${c + d}$을 먼저 계산해야 하므로 $${a} - ${b} \\div (${c} + ${d}) = ${a} - ${b / (c + d)} = ${ans}$이다.`
      };
    }
  });

  // 묶음 30 (문항 41, 42) - 4단계: 혼합 계산 결과에 해당하는 글자를 암호표에서 찾아 암호 풀기
  T.push({
    id: 'w50225',
    name: '혼합 계산을 하여 암호표에서 암호 풀기',
    pages: [41, 42],
    level: 4,
    gen(R) {
      const sender = R.pick(['상호', '지현', '민재', '서윤', '도현', '하린']);
      const base = R.int(15, 32);
      const chars = ['거', '놀', '즐', '랑', '아', '사', '마', '좋', '해', '고', '워', '줘'];
      const words = [
        { w: '사랑해', idx: [5, 3, 8] },
        { w: '고마워', idx: [9, 6, 10] },
        { w: '즐거워', idx: [2, 0, 10] },
        { w: '좋아해', idx: [7, 4, 8] },
        { w: '놀아줘', idx: [1, 4, 11] }
      ];
      const picked = R.pick(words);
      const v1 = base + picked.idx[0];
      const v2 = base + picked.idx[1];
      const v3 = base + picked.idx[2];

      const b1 = R.int(11, 19);
      const c1 = R.int(4, 9);
      const a1 = v1 - b1 + c1;
      const ex1 = `${a1} + ${b1} − ${c1} =`;

      const c2 = R.int(4, 8);
      const q2 = R.int(5, 9);
      const b2 = c2 * q2;
      const a2 = v2 + q2;
      const ex2 = `${a2} − ${b2} ÷ ${c2} =`;

      const c3 = R.int(3, 7);
      const q3 = R.int(6, 11);
      const b3 = c3 * q3;
      const d3 = R.int(2, 6);
      const a3 = v3 - q3 + d3;
      const ex3 = `${a3} + ${b3} ÷ ${c3} − ${d3} =`;

      const nums1 = [base, base + 1, base + 2, base + 3, base + 4, base + 5];
      const chars1 = chars.slice(0, 6);
      const nums2 = [base + 6, base + 7, base + 8, base + 9, base + 10, base + 11];
      const chars2 = chars.slice(6, 12);

      const wrongs = words.filter((x) => x.w !== picked.w).map((x) => x.w);
      wrongs.push('고마해', '사랑워');
      const ch = H.choices(R, picked.w, wrongs);

      return {
        question: `${sender}${H.josa(sender, '이가')} 친구에게 보낸 암호편지입니다. ㉠, ㉡, ㉢의 계산 결과에 해당하는 글자를 암호표에서 차례대로 찾아 암호를 바르게 푼 것을 고르세요.`,
        figure: {
          tool: 'drawCipherTablew502',
          input: {
            exprs: [ex1, ex2, ex3],
            labels: ['㉠', '㉡', '㉢'],
            nums1,
            chars1,
            nums2,
            chars2
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $= ${v1}$, ㉡ $= ${v2}$, ㉢ $= ${v3}$이므로 암호표에서 글자를 차례대로 찾으면 '${picked.w}'이다.`
      };
    }
  });

  return {
    unit: 'w502',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w502',e)}}
