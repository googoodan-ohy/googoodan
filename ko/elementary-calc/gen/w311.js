// ---- w311
if(!CALLS['w311']){CALLS['w311']=1;try{
/**
 * drawDigitalClockw311(input) : 디지털 시계와 빈칸 문장을 그린다.
 * 필드: { time: "9:35:20", color?: string, boxes?: string[] }
 * 예시: { "time": "9:35:20", "boxes": ["㉠시", "㉡분", "㉢초"] }
 */
function drawDigitalClockw311(input) {
  const time = input && input.time ? String(input.time) : '9:35:20';
  const boxes = (input && input.boxes) || [];
  const W = 280, H = boxes.length ? 150 : 110;
  const cx = W / 2;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // 시계 본체
  svg += `<rect x="${cx - 85}" y="18" width="170" height="68" rx="12" fill="#AEDDCF" stroke="#176E5C" stroke-width="2.5"/>`;
  svg += `<rect x="${cx - 75}" y="27" width="150" height="50" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  svg += `<text x="${cx}" y="61" text-anchor="middle" font-family="monospace, sans-serif" font-size="26" font-weight="bold" fill="#1B3A5B">${time}</text>`;
  // 받침
  svg += `<rect x="${cx - 60}" y="86" width="24" height="6" rx="2" fill="#176E5C"/>`;
  svg += `<rect x="${cx + 36}" y="86" width="24" height="6" rx="2" fill="#176E5C"/>`;
  if (boxes.length) {
    // 하단 빈칸 표시: 예 ["㉠", "시", "㉡", "분", "㉢", "초"]
    let totalW = 0;
    const parts = [];
    for (const b of boxes) {
      const m = String(b).match(/^([㉠㉡㉢□])(.*)$/);
      if (m) {
        parts.push({ type: 'box', sym: m[1] });
        totalW += 32;
        if (m[2]) { parts.push({ type: 'txt', text: m[2] }); totalW += m[2].length * 18 + 6; }
      } else {
        parts.push({ type: 'txt', text: String(b) });
        totalW += String(b).length * 18 + 6;
      }
    }
    let curX = (W - totalW) / 2;
    const by = 108;
    for (const p of parts) {
      if (p.type === 'box') {
        svg += `<rect x="${curX}" y="${by}" width="30" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
        if (p.sym !== '□') {
          svg += `<text x="${curX + 15}" y="${by + 21}" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${p.sym}</text>`;
        }
        curX += 32;
      } else {
        svg += `<text x="${curX + 3}" y="${by + 21}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${p.text}</text>`;
        curX += p.text.length * 18 + 6;
      }
    }
  }
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawDigitalClockw311: drawDigitalClockw311
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 단계 2): cm와 mm로 나타낸 길이 읽기
  T.push({
    id: 'w31101',
    name: '몇 cm 몇 mm 읽기',
    pages: [1],
    level: 2,
    gen(R) {
      const cm = R.int(1, 9);
      const mm = R.int(1, 9);
      const correct = `${cm} 센티미터 ${mm} 밀리미터`;
      const wrongs = [
        `${cm} 밀리미터 ${mm} 센티미터`,
        `${mm} 센티미터 ${cm} 밀리미터`,
        `${cm * 10 + mm} 센티미터`,
        `${cm} 센티미터 ${mm} 미터`,
        `${cm + 1} 센티미터 ${mm} 밀리미터`,
        `${cm} 센티미터 ${(mm % 9) + 1} 밀리미터`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '길이를 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawMathBoxE13H',
          input: { mode: 'singleBox', text: `${cm} cm ${mm} mm` }
        },
        choices,
        answer,
        solution: `$${cm}\\text{ cm }${mm}\\text{ mm}$는 ${cm} 센티미터 ${mm} 밀리미터라고 읽는다.`
      };
    }
  });

  // 묶음 2, 3, 7 (문항 2, 3, 4, 9, 단계 2): 몇 cm와 몇십 mm의 단위 변환
  T.push({
    id: 'w31102',
    name: 'cm와 mm 사이의 단위 바꾸기 (몇 cm = 몇십 mm)',
    pages: [2, 3, 4, 9],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      let b = R.int(1, 9);
      while (b === a) b = R.int(1, 9);
      const mode = R.pick(['cm_mm', 'mm_cm', 'cm_cm']);
      let lines, k1, k2, sol;
      if (mode === 'cm_mm') {
        lines = [`(1) ${a} cm = [㉠] mm`, `(2) ${b * 10} mm = [㉡] cm`];
        k1 = a * 10;
        k2 = b;
        sol = `$1\\text{ cm}=10\\text{ mm}$이므로 $${a}\\text{ cm}=${k1}\\text{ mm}$, $${b * 10}\\text{ mm}=${k2}\\text{ cm}$이다.`;
      } else if (mode === 'mm_cm') {
        lines = [`(1) ${a * 10} mm = [㉠] cm`, `(2) ${b} cm = [㉡] mm`];
        k1 = a;
        k2 = b * 10;
        sol = `$10\\text{ mm}=1\\text{ cm}$이므로 $${a * 10}\\text{ mm}=${k1}\\text{ cm}$, $${b}\\text{ cm}=${k2}\\text{ mm}$이다.`;
      } else {
        lines = [`(1) ${a} cm = [㉠] mm`, `(2) ${b} cm = [㉡] mm`];
        k1 = a * 10;
        k2 = b * 10;
        sol = `$1\\text{ cm}=10\\text{ mm}$이므로 $${a}\\text{ cm}=${k1}\\text{ mm}$, $${b}\\text{ cm}=${k2}\\text{ mm}$이다.`;
      }
      const correct = `㉠ ${k1}, ㉡ ${k2}`;
      const wrongs = [
        `㉠ ${k2}, ㉡ ${k1}`,
        `㉠ ${a}, ㉡ ${b}`,
        `㉠ ${a * 100}, ㉡ ${b}`,
        `㉠ ${k1 + 10}, ㉡ ${k2}`,
        `㉠ ${k1}, ㉡ ${k2 + 1}`,
        `㉠ ${a * 10}, ㉡ ${b * 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: { mode: 'eqLines', lines, alignLeft: true }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 4, 6 (문항 5, 6, 8, 단계 3): 몇 cm 몇 mm와 몇 mm의 단위 변환 (복합)
  T.push({
    id: 'w31103',
    name: '몇 cm 몇 mm와 몇 mm 바꾸기 (㉠, ㉡, ㉢)',
    pages: [5, 6, 8],
    level: 3,
    gen(R) {
      const is3Digit = R.int(0, 1) === 1;
      const cm1 = R.int(2, 9);
      const mm1 = R.int(1, 9);
      const total1 = cm1 * 10 + mm1;

      const cm2 = is3Digit ? R.int(11, 19) : R.int(2, 9);
      const mm2 = R.int(1, 9);
      const total2 = cm2 * 10 + mm2;

      const lines = [
        `(1) ${total1} mm = [㉠] cm [㉡] mm`,
        `(2) ${cm2} cm ${mm2} mm = [㉢] mm`
      ];
      const correct = `㉠ ${cm1}, ㉡ ${mm1}, ㉢ ${total2}`;
      const wrongs = [
        `㉠ ${mm1}, ㉡ ${cm1}, ㉢ ${total2}`,
        `㉠ ${cm1}, ㉡ ${mm1}, ㉢ ${cm2 + mm2}`,
        `㉠ ${cm1 * 10}, ㉡ ${mm1}, ㉢ ${total2}`,
        `㉠ ${cm1}, ㉡ ${mm1}, ㉢ ${cm2 * 100 + mm2}`,
        `㉠ ${cm1 + 1}, ㉡ ${mm1}, ㉢ ${total2 + 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: { mode: 'eqLines', lines, alignLeft: true }
        },
        choices,
        answer,
        solution: `$${total1}\\text{ mm}=${cm1}\\text{ cm }${mm1}\\text{ mm}$이고, $${cm2}\\text{ cm }${mm2}\\text{ mm}=${total2}\\text{ mm}$이다.`
      };
    }
  });

  // 묶음 5 (문항 7, 단계 2): 몇 cm 몇 mm를 mm로 바꾸기 (단답)
  T.push({
    id: 'w31104',
    name: '몇 cm 몇 mm를 mm로 바꾸기',
    pages: [7],
    level: 2,
    gen(R) {
      const cm = R.int(1, 9);
      const mm = R.int(1, 9);
      const ans = cm * 10 + mm;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: { mode: 'eqLines', lines: [`${cm} cm ${mm} mm = [□] mm`], boxed: true }
        },
        answer: ans,
        solution: `$${cm}\\text{ cm}=${cm * 10}\\text{ mm}$이므로 $${cm}\\text{ cm }${mm}\\text{ mm}=${ans}\\text{ mm}$이다.`
      };
    }
  });

  // 묶음 8 (문항 10, 11, 단계 3): 자를 보고 물건의 길이 읽기
  T.push({
    id: 'w31105',
    name: '자로 잰 물건의 길이 읽기',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const kind = R.pick(['못', '연필', '크레파스', '막대', '클립']);
      const color = R.pick(['초록', '파랑', '주황', '분홍']);
      const cm = R.int(2, 7);
      const mm = R.int(1, 9);
      const lenMm = cm * 10 + mm;
      const maxCm = cm + 2;
      const askMmOnly = R.int(0, 1) === 1;

      if (askMmOnly) {
        return {
          question: `그림을 보고 ${kind}의 길이는 몇 $\\text{mm}$인지 구하세요.`,
          figure: {
            tool: 'drawRulerMmE76H',
            input: { kind, color, startMm: 0, lenMm, maxCm, dashed: true }
          },
          answer: lenMm,
          solution: `${kind}의 길이는 $${cm}\\text{ cm }${mm}\\text{ mm}$이므로 $${lenMm}\\text{ mm}$이다.`
        };
      } else {
        const correct = `${cm} cm ${mm} mm (${lenMm} mm)`;
        const wrongs = [
          `${cm} cm ${mm + 1 <= 9 ? mm + 1 : mm - 1} mm (${cm * 10 + (mm + 1 <= 9 ? mm + 1 : mm - 1)} mm)`,
          `${cm + 1} cm ${mm} mm (${(cm + 1) * 10 + mm} mm)`,
          `${mm} cm ${cm} mm (${mm * 10 + cm} mm)`,
          `${cm} cm ${10 - mm} mm (${cm * 10 + 10 - mm} mm)`,
          `${cm - 1} cm ${mm} mm (${(cm - 1) * 10 + mm} mm)`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `그림을 보고 ${kind}의 길이를 바르게 나타낸 것을 고르세요.`,
          figure: {
            tool: 'drawRulerMmE76H',
            input: { kind, color, startMm: 0, lenMm, maxCm, dashed: true }
          },
          choices,
          answer,
          solution: `자의 눈금을 읽으면 ${kind}의 길이는 $${cm}\\text{ cm }${mm}\\text{ mm}$, 즉 $${lenMm}\\text{ mm}$이다.`
        };
      }
    }
  });

  // 묶음 9 (문항 12, 13, 14, 15, 단계 3): 여러 가지 물건·장소의 길이 어림하기
  T.push({
    id: 'w31106',
    name: '알맞은 길이와 거리 짝 짓기',
    pages: [12, 13, 14, 15],
    level: 3,
    gen(R) {
      const mmItems = [
        ['손바닥의 길이', '약 120 mm'],
        ['발바닥의 길이', '약 210 mm'],
        ['비커의 높이', '약 100 mm'],
        ['연필의 길이', '약 150 mm'],
        ['스마트폰의 긴 쪽의 길이', '약 145 mm']
      ];
      const mItems = [
        ['방문의 높이', '약 2 m'],
        ['자동차의 길이', '약 4 m'],
        ['수영장의 길이', '약 50 m'],
        ['교실의 긴 쪽의 길이', '약 8 m'],
        ['버스 한 대의 길이', '약 11 m']
      ];
      const kmItems = [
        ['호수의 둘레', '약 3 km'],
        ['서울에서 수원까지의 거리', '약 40 km'],
        ['한라산 둘레길의 거리', '약 70 km'],
        ['마라톤 코스의 길이', '약 42 km'],
        ['한강 다리의 길이', '약 1 km']
      ];
      const p1 = R.pick(mmItems);
      const p2 = R.pick(mItems);
      const p3 = R.pick(kmItems);
      const leftList = R.shuffle([p1, p2, p3]);
      const rightList = R.shuffle([p1[1], p2[1], p3[1]]);
      const labelsR = ['가', '나', '다'];

      const lines = [
        `(1) ${leftList[0][0]}          가  ${rightList[0]}`,
        `(2) ${leftList[1][0]}          나  ${rightList[1]}`,
        `(3) ${leftList[2][0]}          다  ${rightList[2]}`
      ];

      const ansIdx = leftList.map(item => labelsR[rightList.indexOf(item[1])]);
      const correct = `(1) ${ansIdx[0]}, (2) ${ansIdx[1]}, (3) ${ansIdx[2]}`;
      const perms = [
        ['가', '나', '다'],
        ['가', '다', '나'],
        ['나', '가', '다'],
        ['나', '다', '가'],
        ['다', '가', '나'],
        ['다', '나', '가']
      ];
      const wrongs = perms
        .map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`)
        .filter(s => s !== correct);

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '(1), (2), (3)에 알맞은 길이를 가, 나, 다에서 찾아 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines: [...lines.map(l => l.split('          ')[0]), ...lines.map(l => l.split('          ')[1])] }
        },
        choices,
        answer,
        solution: `${leftList[0][0]}는 ${leftList[0][1]}, ${leftList[1][0]}는 ${leftList[1][1]}, ${leftList[2][0]}는 ${leftList[2][1]}이다.`
      };
    }
  });

  // 묶음 10 (문항 16, 17, 단계 3): cm와 mm 중 알맞은 단위 고르기
  T.push({
    id: 'w31107',
    name: 'cm와 mm 중 알맞은 단위 고르기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const pool = [
        { text: '내 발의 길이는 약 220', unit: 'mm' },
        { text: '내 가방의 긴 쪽의 길이는 약 35', unit: 'cm' },
        { text: '내 손톱의 길이는 약 9', unit: 'mm' },
        { text: '볼펜의 길이는 약 14', unit: 'cm' },
        { text: '클립의 길이는 약 28', unit: 'mm' },
        { text: '수학책의 긴 쪽의 길이는 약 27', unit: 'cm' },
        { text: '지우개의 두께는 약 12', unit: 'mm' },
        { text: '필통의 긴 쪽의 길이는 약 21', unit: 'cm' }
      ];
      const picked = R.sample(pool, 3);
      const lines = [
        `(1) ${picked[0].text} [㉠]입니다.`,
        `(2) ${picked[1].text} [㉡]입니다.`,
        `(3) ${picked[2].text} [㉢]입니다.`
      ];
      const u1 = picked[0].unit, u2 = picked[1].unit, u3 = picked[2].unit;
      const correct = `㉠ ${u1}, ㉡ ${u2}, ㉢ ${u3}`;
      const allCombos = [
        ['cm', 'cm', 'cm'],
        ['cm', 'cm', 'mm'],
        ['cm', 'mm', 'cm'],
        ['cm', 'mm', 'mm'],
        ['mm', 'cm', 'cm'],
        ['mm', 'cm', 'mm'],
        ['mm', 'mm', 'cm'],
        ['mm', 'mm', 'mm']
      ];
      const wrongs = allCombos
        .map(c => `㉠ ${c[0]}, ㉡ ${c[1]}, ㉢ ${c[2]}`)
        .filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢ 안에 $\\text{cm}$와 $\\text{mm}$ 중 알맞은 단위를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: { mode: 'eqLines', lines: lines.map(l => l.replace('내 ', '').replace('의 길이는 약', ' 길이 약').replace('의 두께는 약', ' 두께 약').replace('입니다.', '')), alignLeft: true }
        },
        choices,
        answer,
        solution: `(1)은 $\\text{${u1}}$, (2)는 $\\text{${u2}}$, (3)은 $\\text{${u3}}$가 알맞다.`
      };
    }
  });

  // 묶음 11 (문항 18, 19, 20, 21, 단계 3): 길이 단위를 바르게 사용한 문장 찾기
  T.push({
    id: 'w31108',
    name: '길이 단위를 바르게 쓴 문장 고르기',
    pages: [18, 19, 20, 21],
    level: 3,
    gen(R) {
      const rights = [
        '클립의 짧은 쪽의 길이는 약 8 mm입니다.',
        '설악산의 높이는 약 1708 m입니다.',
        '거울의 긴 쪽의 길이는 약 60 cm입니다.',
        '공책의 긴 쪽의 길이는 약 25 cm입니다.',
        '지우개의 긴 쪽의 길이는 약 45 mm입니다.',
        '교실 문의 높이는 약 2 m입니다.'
      ];
      const wrongsPool = [
        '젓가락의 길이는 약 20 m입니다.',
        '한라산의 높이는 약 1947 mm입니다.',
        '공책의 긴 쪽의 길이는 약 25 km입니다.',
        '못의 길이는 약 5 m입니다.',
        '학교 복도의 긴 쪽의 길이는 약 80 mm입니다.',
        '필통의 짧은 쪽의 길이는 약 8 km입니다.',
        '빨대의 길이는 약 25 km입니다.',
        '지리산의 높이는 약 1915 cm입니다.',
        '연필의 길이는 약 15 km입니다.',
        '책상의 높이는 약 70 mm입니다.'
      ];
      const rightSent = R.pick(rights);
      const wrongSents = R.sample(wrongsPool, 3);
      const labels = ['가', '나', '다', '라'];
      const mixed = R.shuffle([
        { text: rightSent, ok: true },
        { text: wrongSents[0], ok: false },
        { text: wrongSents[1], ok: false },
        { text: wrongSents[2], ok: false }
      ]);
      const lines = mixed.map((item, idx) => `${labels[idx]}. ${item.text}`);
      const rightLabel = labels[mixed.findIndex(x => x.ok)];
      const wrongs = ['가', '나', '다', '라', '가, 나'].filter(x => x !== rightLabel);
      const { choices, answer } = H.choices(R, rightLabel, wrongs);
      return {
        question: '길이의 단위를 바르게 사용한 문장을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines: lines.map(l => l.replace('길이는 약', '길이 약').replace('높이는 약', '높이 약').replace('입니다.', '')) }
        },
        choices,
        answer,
        solution: `길이의 단위를 알맞게 사용한 문장은 ${rightLabel}이다.`
      };
    }
  });

  // 묶음 12 (문항 22, 23, 단계 1): 몇 km 몇 m 읽기
  T.push({
    id: 'w31109',
    name: '몇 km 몇 m 읽기',
    pages: [22, 23],
    level: 1,
    gen(R) {
      const km = R.int(1, 9);
      const m = R.int(1, 9) * 100;
      const correct = `${km} 킬로미터 ${m} 미터`;
      const wrongs = [
        `${km} 미터 ${m} 킬로미터`,
        `${km} 킬로미터 ${m} 밀리미터`,
        `${km} 센티미터 ${m} 미터`,
        `${km * 1000 + m} 킬로미터`,
        `${km + 1} 킬로미터 ${m} 미터`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '길이를 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawMathBoxE13H',
          input: { mode: 'singleBox', text: `${km} km ${m} m` }
        },
        choices,
        answer,
        solution: `$${km}\\text{ km }${m}\\text{ m}$는 ${km} 킬로미터 ${m} 미터라고 읽는다.`
      };
    }
  });

  // 묶음 13-1 (문항 24, 단계 3): 수직선에서 화살표가 가리키는 길이 (몇 km 몇 m)
  T.push({
    id: 'w31110',
    name: '수직선에서 몇 km 몇 m 읽기',
    pages: [24],
    level: 3,
    gen(R) {
      const km = R.int(1, 8);
      const tick = R.int(1, 9);
      const m = tick * 100;
      const correct = `㉠ ${km}, ㉡ ${m}`;
      const wrongs = [
        `㉠ ${km}, ㉡ ${tick * 10}`,
        `㉠ ${km + 1}, ㉡ ${m}`,
        `㉠ ${km}, ㉡ ${(10 - tick) * 100}`,
        `㉠ ${km}, ㉡ ${tick}`,
        `㉠ ${km + 1}, ㉡ ${(10 - tick) * 100}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '수직선에서 화살표가 가리키는 곳의 길이를 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLengthLineE76H',
          input: {
            mode: 'ticks',
            startLabel: `${km} km`,
            endLabel: `${km + 1} km`,
            divisions: 10,
            arrows: [{ idx: tick, pos: 'bot', boxes: ['㉠', '㉡'], units: ['km', 'm'] }]
          }
        },
        choices,
        answer,
        solution: `수직선의 작은 눈금 한 칸은 $100\\text{ m}$이므로 화살표가 가리키는 곳은 $${km}\\text{ km }${m}\\text{ m}$이다.`
      };
    }
  });

  // 묶음 13-2 (문항 25, 단계 3): 수직선에서 화살표가 가리키는 길이 (몇 m, 단답)
  T.push({
    id: 'w31111',
    name: '수직선에서 몇 m인지 구하기',
    pages: [25],
    level: 3,
    gen(R) {
      const km = R.int(1, 8);
      const tick1 = R.int(2, 4);
      const tick2 = R.int(6, 9);
      const ans = km * 1000 + tick2 * 100;
      return {
        question: '수직선을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawLengthLineE77H',
          input: {
            mode: 'numberLine',
            leftLabel: `${km} km`,
            rightLabel: `${km + 1} km`,
            divisions: 10,
            arrows: [
              { tick: tick1, dir: 'top', text: `${km} km ${tick1 * 100} m` },
              { tick: tick2, dir: 'bot', boxes: [{ sym: '□', unit: 'm' }] }
            ]
          }
        },
        answer: ans,
        solution: `작은 눈금 한 칸은 $100\\text{ m}$이므로 $${km}\\text{ km }${tick2 * 100}\\text{ m}=${ans}\\text{ m}$이다.`
      };
    }
  });

  // 묶음 14 (문항 26, 27, 단계 3): 몇 km 몇 m와 몇 m 관계있는 것끼리 짝 짓기
  T.push({
    id: 'w31112',
    name: '몇 km 몇 m와 몇 m 같은 길이 짝 짓기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const km = R.int(2, 9);
      const d = R.int(2, 9);
      const mode = R.int(0, 1);
      let pairs;
      if (mode === 0) {
        pairs = [
          [`${km} km ${d * 100} m`, `${km * 1000 + d * 100} m`],
          [`${km} km ${d * 10} m`, `${km * 1000 + d * 10} m`],
          [`${km} km ${d} m`, `${km * 1000 + d} m`]
        ];
      } else {
        const d2 = ((d % 8) + 1);
        pairs = [
          [`${km * 1000 + d * 100 + d2 * 10} m`, `${km} km ${d * 100 + d2 * 10} m`],
          [`${km * 1000 + d * 10 + d2} m`, `${km} km ${d * 10 + d2} m`],
          [`${km * 1000 + d * 100 + d2} m`, `${km} km ${d * 100 + d2} m`]
        ];
      }
      const leftList = pairs.map(p => p);
      const rightList = R.shuffle(pairs.map(p => p[1]));
      const labelsR = ['가', '나', '다'];
      const lines = [
        `(1) ${leftList[0][0]}          가  ${rightList[0]}`,
        `(2) ${leftList[1][0]}          나  ${rightList[1]}`,
        `(3) ${leftList[2][0]}          다  ${rightList[2]}`
      ];
      const ansIdx = leftList.map(item => labelsR[rightList.indexOf(item[1])]);
      const correct = `(1) ${ansIdx[0]}, (2) ${ansIdx[1]}, (3) ${ansIdx[2]}`;
      const perms = [
        ['가', '나', '다'],
        ['가', '다', '나'],
        ['나', '가', '다'],
        ['나', '다', '가'],
        ['다', '가', '나'],
        ['다', '나', '가']
      ];
      const wrongs = perms
        .map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`)
        .filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '(1), (2), (3)과 길이가 같은 것을 가, 나, 다에서 찾아 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines: [...lines.map(l => l.split('          ')[0]), ...lines.map(l => l.split('          ')[1])] }
        },
        choices,
        answer,
        solution: `$1\\text{ km}=1000\\text{ m}$이므로 (1)은 ${ansIdx[0]}, (2)는 ${ansIdx[1]}, (3)은 ${ansIdx[2]}와 길이가 같다.`
      };
    }
  });

  // 묶음 15 (문항 28, 단계 2): 길이가 1 km보다 긴 것 모두 찾기
  T.push({
    id: 'w31113',
    name: '길이가 1 km보다 긴 것 모두 고르기',
    pages: [28],
    level: 2,
    gen(R) {
      const longPool = [
        '자동차로 2시간 동안 갈 수 있는 거리',
        '서울에서 대전까지의 거리',
        '기차로 1시간 동안 갈 수 있는 거리',
        '서울에서 부산까지의 거리',
        '비행기로 1시간 동안 날아간 거리'
      ];
      const shortPool = [
        '내 방에서 화장실까지의 거리',
        '교실의 앞문에서 뒷문까지의 거리',
        '우리 집 거실의 긴 쪽의 길이',
        '학교 복도의 길이',
        '필통의 긴 쪽의 길이'
      ];
      const longs = R.sample(longPool, 2);
      const shorts = R.sample(shortPool, 2);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const mixed = R.shuffle([
        { text: longs[0], isLong: true },
        { text: longs[1], isLong: true },
        { text: shorts[0], isLong: false },
        { text: shorts[1], isLong: false }
      ]);
      const lines = mixed.map((item, idx) => `${labels[idx]}. ${item.text}`);
      const ansLabels = mixed
        .map((item, idx) => (item.isLong ? labels[idx] : null))
        .filter(Boolean);
      const correct = `${ansLabels[0]}, ${ansLabels[1]}`;
      const allPairs = ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ'];
      const wrongs = allPairs.filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '길이가 $1\\text{ km}$보다 긴 것을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines }
        },
        choices,
        answer,
        solution: `길이가 $1\\text{ km}$보다 긴 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 16 (문항 29, 단계 3): 길이가 1 km보다 긴 것 하나 찾기
  T.push({
    id: 'w31114',
    name: '길이가 1 km보다 긴 것 찾기',
    pages: [29],
    level: 3,
    gen(R) {
      const longPool = [
        '지리산의 높이',
        '설악산의 높이',
        '한라산의 높이',
        '서울에서 강릉까지의 거리',
        '마라톤 전체 코스의 길이'
      ];
      const shortPool = [
        '교실의 높이',
        '운동장 긴 쪽의 길이',
        '내 방의 긴 쪽의 길이',
        '교실 칠판의 가로 길이',
        '실내 수영장의 길이',
        '학교 복도의 길이'
      ];
      const longOne = R.pick(longPool);
      const shorts = R.sample(shortPool, 3);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const mixed = R.shuffle([
        { text: longOne, isLong: true },
        { text: shorts[0], isLong: false },
        { text: shorts[1], isLong: false },
        { text: shorts[2], isLong: false }
      ]);
      const lines = mixed.map((item, idx) => `${labels[idx]}. ${item.text}`);
      const rightLabel = labels[mixed.findIndex(x => x.isLong)];
      const wrongs = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㄱ, ㄷ'].filter(x => x !== rightLabel);
      const { choices, answer } = H.choices(R, rightLabel, wrongs);
      return {
        question: '길이가 $1\\text{ km}$보다 긴 것을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines }
        },
        choices,
        answer,
        solution: `${longOne}는 $1\\text{ km}$($=1000\\text{ m}$)보다 길다.`
      };
    }
  });

  // 묶음 17 (문항 30, 31, 단계 4): 그림을 보고 거리 어림하기
  T.push({
    id: 'w31115',
    name: '지도에서 거리 어림하기',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const placeSets = [
        [{ name: '학교', icon: '학교' }, { name: '마트', icon: '마트' }, { name: '병원', icon: '병원' }],
        [{ name: '학교', icon: '학교' }, { name: '우체국', icon: '우체국' }, { name: '공원', icon: '공원' }],
        [{ name: '도서관', icon: '도서관' }, { name: '우체국', icon: '우체국' }, { name: '병원', icon: '병원' }],
        [{ name: '집', icon: '집' }, { name: '마트', icon: '마트' }, { name: '공원', icon: '공원' }],
        [{ name: '집', icon: '집' }, { name: '학교', icon: '학교' }, { name: '도서관', icon: '도서관' }]
      ];
      const places = R.pick(placeSets);
      const unitKm = R.int(1, 5);
      const mult = 2;
      const totalKm = unitKm * mult;
      const p0 = places[0].name;
      const p1 = places[1].name;
      const p2 = places[2].name;

      // mult === 2 이면 세 지점 등간격, mult === 3 이면 p1~p2가 2배지만 lineRoute에서 시각적 안내를 위해 중간 지점을 두거나 어림
      const correct = `약 ${totalKm} km`;
      const wrongs = [1, 2, 3, 4, 5, 6, 8, 10, 12]
        .filter(x => x !== totalKm)
        .map(x => `약 ${x} km`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${p0}에서 ${p1}까지의 거리는 약 $${unitKm}\\text{ km}$이고, ${p1}에서 ${p2}까지의 거리는 ${p0}에서 ${p1}까지의 거리와 거의 같습니다. ${p0}에서 ${p2}까지의 거리는 약 몇 $\\text{km}$인지 고르세요.`,
        figure: {
          tool: 'drawMapRouteE77H',
          input: {
            mode: 'lineRoute',
            places,
            arcs: [{ from: 0, to: 1, label: `약 ${unitKm} km`, side: 'bot' }]
          }
        },
        choices,
        answer,
        solution: `${p0}에서 ${p2}까지의 거리는 ${p0}에서 ${p1}까지 거리의 약 $${mult}$배이므로 약 $${totalKm}\\text{ km}$이다.`
      };
    }
  });

  // 묶음 18 (문항 32, 33, 단계 2): 1초 또는 10초 동안 할 수 있는 일 고르기
  T.push({
    id: 'w31116',
    name: '짧은 시간(초) 동안 할 수 있는 일 고르기',
    pages: [32, 33],
    level: 2,
    gen(R) {
      const mode = R.pick(['10sec', '1sec']);
      if (mode === '10sec') {
        const rightPool = [
          '물 한 모금 마시기',
          '기지개 켜기',
          '손수건으로 손 닦기',
          '창문 열기',
          '칠판에 이름 쓰기'
        ];
        const wrongPool = [
          '1 km 달리기',
          '밤잠 자기',
          '목욕하기',
          '영화 한 편 보기',
          '산 정상까지 등산하기',
          '수영장에서 1시간 수영하기'
        ];
        const rightOne = R.pick(rightPool);
        const wrongs3 = R.sample(wrongPool, 3);
        const labels = ['가', '나', '다', '라'];
        const mixed = R.shuffle([
          { text: rightOne, ok: true },
          { text: wrongs3[0], ok: false },
          { text: wrongs3[1], ok: false },
          { text: wrongs3[2], ok: false }
        ]);
        const lines = mixed.map((item, idx) => `${labels[idx]}. ${item.text}`);
        const rightLabel = labels[mixed.findIndex(x => x.ok)];
        const wrongs = ['가', '나', '다', '라', '가, 나'].filter(x => x !== rightLabel);
        const { choices, answer } = H.choices(R, rightLabel, wrongs);
        return {
          question: '$10$초 동안 할 수 있는 일로 알맞은 것을 찾아 기호를 고르세요.',
          figure: {
            tool: 'drawClockBoxE24H',
            input: { lines, cols: 1 }
          },
          choices,
          answer,
          solution: `$10$초 동안 할 수 있는 일은 ${rightLabel}(${rightOne})이다.`
        };
      } else {
        const rightPool = [
          '박수 한 번 치기',
          '피아노 건반 한 번 누르기',
          '눈 한 번 깜빡이기',
          '구슬 한 개 내려놓기'
        ];
        const wrongPool = [
          '공원 한 바퀴 달리기',
          '동화책 한 권 읽기',
          '낮잠 자기',
          '목욕하기'
        ];
        const rights2 = R.sample(rightPool, 2);
        const wrong1 = R.pick(wrongPool);
        const labels = ['가', '나', '다'];
        const mixed = R.shuffle([
          { text: rights2[0], ok: true },
          { text: rights2[1], ok: true },
          { text: wrong1, ok: false }
        ]);
        const lines = mixed.map((item, idx) => `${labels[idx]}. ${item.text}`);
        const ansLabels = mixed
          .map((item, idx) => (item.ok ? labels[idx] : null))
          .filter(Boolean);
        const correct = `${ansLabels[0]}, ${ansLabels[1]}`;
        const allChoices = ['가', '나', '다', '가, 나', '가, 다', '나, 다'];
        const wrongs = allChoices.filter(x => x !== correct);
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '$1$초 동안 할 수 있는 일을 모두 찾아 바르게 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawClockBoxE24H',
            input: { lines, cols: 1 }
          },
          choices,
          answer,
          solution: `$1$초 동안 할 수 있는 일은 ${correct}이다.`
        };
      }
    }
  });

  // 묶음 19-1 (문항 34, 35(1), 36, 단계 2): 초바늘이 있는 아날로그 시계 읽기
  T.push({
    id: 'w31117',
    name: '초바늘이 있는 시계 보고 시각 읽기',
    pages: [34, 35, 36],
    level: 2,
    gen(R) {
      const hour = R.int(1, 11);
      const min = R.int(1, 11) * 5;
      let sec = R.int(1, 11) * 5;
      while (sec === min) sec = R.int(1, 11) * 5;
      const color = R.pick(['초록', '파랑', '분홍', '주황']);

      const correct = `${hour}시 ${min}분 ${sec}초`;
      const wrongs = [
        `${hour}시 ${sec}분 ${min}초`,
        `${hour}시 ${min}분 ${sec / 5}초`,
        `${hour}시 ${min / 5}분 ${sec}초`,
        `${(hour % 12) + 1}시 ${min}분 ${sec}초`,
        `${hour}시 ${(min + 5) % 60 || 5}분 ${sec}초`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '시계를 보고 시각을 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawSecClockE78H',
          input: { mode: 'single', hour, min, sec, color }
        },
        choices,
        answer,
        solution: `짧은바늘이 $${hour}$, 긴바늘이 $${min / 5}$, 초바늘이 $${sec / 5}$를 가리키므로 $${hour}$시 $${min}$분 $${sec}$초이다.`
      };
    }
  });

  // 묶음 19-2 (문항 35(2), 단계 2): 초가 표시된 디지털 시계 읽기
  T.push({
    id: 'w31118',
    name: '디지털 시계 보고 시각 읽기',
    pages: [35],
    level: 2,
    gen(R) {
      const hour = R.int(1, 12);
      const min = R.int(11, 59);
      const sec = R.int(11, 59);
      const timeStr = `${hour}:${min}:${sec}`;
      const correct = `㉠ ${hour}, ㉡ ${min}, ㉢ ${sec}`;
      const wrongs = [
        `㉠ ${hour}, ㉡ ${sec}, ㉢ ${min}`,
        `㉠ ${min}, ㉡ ${hour}, ㉢ ${sec}`,
        `㉠ ${hour + 1}, ㉡ ${min}, ㉢ ${sec}`,
        `㉠ ${hour}, ㉡ ${min + 1}, ㉢ ${sec}`,
        `㉠ ${hour}, ㉡ ${min}, ㉢ ${sec - 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '시계를 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDigitalClockw311',
          input: { time: timeStr, boxes: ['㉠시', '㉡분', '㉢초'] }
        },
        choices,
        answer,
        solution: `디지털 시계의 숫자는 차례로 시, 분, 초를 나타내므로 $${hour}$시 $${min}$분 $${sec}$초이다.`
      };
    }
  });

  // 묶음 20-1 (문항 37, 39, 단계 3): 몇 분 몇 초를 몇 초로 바꾸기 (단답)
  T.push({
    id: 'w31119',
    name: '몇 분 몇 초를 초로 바꾸기',
    pages: [37, 39],
    level: 3,
    gen(R) {
      const min = R.int(1, 8);
      const sec = R.int(11, 59);
      const total = min * 60 + sec;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: { mode: 'eqLines', lines: [`${min}분 ${sec}초 = [□]초`], boxed: true }
        },
        answer: total,
        solution: `$1\\text{분}=60\\text{초}$이므로 $${min}\\text{분}=${min * 60}\\text{초}$이고, $${min}\\text{분 }${sec}\\text{초}=${total}\\text{초}$이다.`
      };
    }
  });

  // 묶음 20-2 (문항 38, 40, 단계 3): 분과 초 사이의 단위 변환 (복합)
  T.push({
    id: 'w31120',
    name: '몇 분 몇 초와 몇 초 바꾸기 (㉠, ㉡, ㉢)',
    pages: [38, 40],
    level: 3,
    gen(R) {
      const m1 = R.int(2, 7);
      const s1 = R.int(1, 5) * 10 + R.pick([5, 0]);
      const tot1 = m1 * 60 + s1;

      let m2 = R.int(2, 7);
      while (m2 === m1) m2 = R.int(2, 7);
      const s2 = R.int(1, 5) * 10 + 5;
      const tot2 = m2 * 60 + s2;

      const order = R.int(0, 1);
      let lines, correct, wrongs, sol;
      if (order === 0) {
        lines = [
          `(1) ${m1}분 ${s1}초 = [㉠]초`,
          `(2) ${tot2}초 = [㉡]분 [㉢]초`
        ];
        correct = `㉠ ${tot1}, ㉡ ${m2}, ㉢ ${s2}`;
        wrongs = [
          `㉠ ${m1 * 100 + s1}, ㉡ ${m2}, ㉢ ${s2}`,
          `㉠ ${tot1}, ㉡ ${s2}, ㉢ ${m2}`,
          `㉠ ${tot1}, ㉡ ${Math.floor(tot2 / 100)}, ㉢ ${tot2 % 100}`,
          `㉠ ${tot1 + 10}, ㉡ ${m2}, ㉢ ${s2}`,
          `㉠ ${tot1}, ㉡ ${m2 + 1}, ㉢ ${s2}`
        ];
        sol = `$${m1}\\text{분 }${s1}\\text{초}=${tot1}\\text{초}$이고, $${tot2}\\text{초}=${m2}\\text{분 }${s2}\\text{초}$이다.`;
      } else {
        lines = [
          `(1) ${tot1}초 = [㉠]분 [㉡]초`,
          `(2) ${m2}분 ${s2}초 = [㉢]초`
        ];
        correct = `㉠ ${m1}, ㉡ ${s1}, ㉢ ${tot2}`;
        wrongs = [
          `㉠ ${s1}, ㉡ ${m1}, ㉢ ${tot2}`,
          `㉠ ${m1}, ㉡ ${s1}, ㉢ ${m2 * 100 + s2}`,
          `㉠ ${Math.floor(tot1 / 100)}, ㉡ ${tot1 % 100}, ㉢ ${tot2}`,
          `㉠ ${m1 + 1}, ㉡ ${s1}, ㉢ ${tot2}`,
          `㉠ ${m1}, ㉡ ${s1}, ㉢ ${tot2 + 10}`
        ];
        sol = `$${tot1}\\text{초}=${m1}\\text{분 }${s1}\\text{초}$이고, $${m2}\\text{분 }${s2}\\text{초}=${tot2}\\text{초}$이다.`;
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTimeCalcE78H',
          input: { mode: 'eqLines', lines, alignLeft: true }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 21 (문항 41, 42, 단계 3): 몇 분 몇 초와 몇 초 관계있는 것끼리 짝 짓기
  T.push({
    id: 'w31121',
    name: '몇 분 몇 초와 몇 초 같은 시간 짝 짓기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const mins = R.sample([2, 3, 4, 5, 6, 7], 3);
      const secs = [R.int(1, 5) * 10 + 5, R.int(1, 5) * 10, R.int(1, 9)];
      const pairs = [
        [`${mins[0]}분 ${secs[0]}초`, `${mins[0] * 60 + secs[0]}초`],
        [`${mins[1]}분 ${secs[1]}초`, `${mins[1] * 60 + secs[1]}초`],
        [`${mins[2]}분 ${secs[2]}초`, `${mins[2] * 60 + secs[2]}초`]
      ];
      const leftList = pairs.slice();
      const rightList = R.shuffle(pairs.map(p => p[1]));
      const labelsR = ['가', '나', '다'];
      const lines = [
        `(1) ${leftList[0][0]}          가  ${rightList[0]}`,
        `(2) ${leftList[1][0]}          나  ${rightList[1]}`,
        `(3) ${leftList[2][0]}          다  ${rightList[2]}`
      ];
      const ansIdx = leftList.map(item => labelsR[rightList.indexOf(item[1])]);
      const correct = `(1) ${ansIdx[0]}, (2) ${ansIdx[1]}, (3) ${ansIdx[2]}`;
      const perms = [
        ['가', '나', '다'],
        ['가', '다', '나'],
        ['나', '가', '다'],
        ['나', '다', '가'],
        ['다', '가', '나'],
        ['다', '나', '가']
      ];
      const wrongs = perms
        .map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`)
        .filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '(1), (2), (3)과 같은 시간을 가, 나, 다에서 찾아 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines: [...lines.map(l => l.split('          ')[0]), ...lines.map(l => l.split('          ')[1])] }
        },
        choices,
        answer,
        solution: `$1\\text{분}=60\\text{초}$이므로 (1)은 ${ansIdx[0]}, (2)는 ${ansIdx[1]}, (3)은 ${ansIdx[2]}와 같다.`
      };
    }
  });

  return {
    unit: 'w311',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w311',e)}}
