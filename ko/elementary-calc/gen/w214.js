// ---- w214
if(!CALLS['w214']){CALLS['w214']=1;try{
/**
 * drawMinuteTickWheelw214(input) : 시계 둘레에 15, 30, 45분 원과 작은 눈금이 가리키는 분을 묻는 원(㉠, ㉡, ㉢, ㉣)을 그린다.
 * 필드: { hour: number, min: number, targets: { min: number, label: string }[] }
 * 예시: { hour: 5, min: 0, targets: [{ min: 3, label: '㉡' }, { min: 24, label: '㉣' }, { min: 39, label: '㉢' }, { min: 51, label: '㉠' }] }
 */
function drawMinuteTickWheelw214(input) {
  const hour = input.hour || 5, min = input.min || 0, targets = input.targets || [];
  const W = 280, H = 280, cx = 140, cy = 140, rClock = 76, rOuter = 114;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<circle cx="${cx}" cy="${cy}" r="${rClock}" fill="#FFFFFF" stroke="#176E5C" stroke-width="4"/>`;
  for (let m = 0; m < 60; m++) {
    const ang = (m * 6 - 90) * Math.PI / 180;
    const is5 = m % 5 === 0;
    const r1 = is5 ? rClock - 9 : rClock - 5;
    const r2 = rClock - 1;
    s += `<line x1="${(cx + r1 * Math.cos(ang)).toFixed(1)}" y1="${(cy + r1 * Math.sin(ang)).toFixed(1)}" x2="${(cx + r2 * Math.cos(ang)).toFixed(1)}" y2="${(cy + r2 * Math.sin(ang)).toFixed(1)}" stroke="#1B3A5B" stroke-width="${is5 ? 2 : 1}"/>`;
  }
  for (let h = 1; h <= 12; h++) {
    const ang = (h * 30 - 90) * Math.PI / 180;
    const rn = rClock - 20;
    s += `<text x="${(cx + rn * Math.cos(ang)).toFixed(1)}" y="${(cy + rn * Math.sin(ang) + 5).toFixed(1)}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${h}</text>`;
  }
  const hAng = ((hour % 12) * 30 + min * 0.5 - 90) * Math.PI / 180;
  const mAng = (min * 6 - 90) * Math.PI / 180;
  s += `<line x1="${cx}" y1="${cy}" x2="${(cx + 38 * Math.cos(hAng)).toFixed(1)}" y2="${(cy + 38 * Math.sin(hAng)).toFixed(1)}" stroke="#176E5C" stroke-width="4.5" stroke-linecap="round"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${(cx + 56 * Math.cos(mAng)).toFixed(1)}" y2="${(cy + 56 * Math.sin(mAng)).toFixed(1)}" stroke="#E2553A" stroke-width="3" stroke-linecap="round"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="4" fill="#1B3A5B"/>`;

  for (const fm of [15, 30, 45]) {
    const ang = (fm * 6 - 90) * Math.PI / 180;
    const bx = cx + rOuter * Math.cos(ang), by = cy + rOuter * Math.sin(ang);
    s += `<line x1="${(cx + (rClock + 2) * Math.cos(ang)).toFixed(1)}" y1="${(cy + (rClock + 2) * Math.sin(ang)).toFixed(1)}" x2="${(cx + (rOuter - 19) * Math.cos(ang)).toFixed(1)}" y2="${(cy + (rOuter - 19) * Math.sin(ang)).toFixed(1)}" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="18" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
    s += `<text x="${bx.toFixed(1)}" y="${(by + 5).toFixed(1)}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${fm}</text>`;
  }
  for (const t of targets) {
    const ang = (t.min * 6 - 90) * Math.PI / 180;
    const bx = cx + rOuter * Math.cos(ang), by = cy + rOuter * Math.sin(ang);
    s += `<line x1="${(cx + (rClock - 2) * Math.cos(ang)).toFixed(1)}" y1="${(cy + (rClock - 2) * Math.sin(ang)).toFixed(1)}" x2="${(cx + (rOuter - 19) * Math.cos(ang)).toFixed(1)}" y2="${(cy + (rOuter - 19) * Math.sin(ang)).toFixed(1)}" stroke="#E2553A" stroke-width="1.8"/>`;
    s += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="18" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
    s += `<text x="${bx.toFixed(1)}" y="${(by + 6).toFixed(1)}" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${t.label}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawMinuteTickWheelw214: function (input) { return drawMinuteTickWheelw214(input); }
};

REGISTER((function (H) {
  const T = [];
  const COLORS = ['초록', '파랑', '보라', '노랑', '분홍'];

  // 묶음 1 (번호 1, 2) - 2단계
  T.push({
    id: 'w21401',
    name: '시계의 숫자가 나타내는 분 (5분 단위)',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const hour = R.int(1, 11);
      const min = R.pick([5, 10, 15, 20, 25, 35, 40, 45, 50, 55]);
      const nums = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 5).sort((a, b) => a - b);
      const ansArr = nums.map(n => n * 5);
      const correct = ansArr.join(', ');
      const wrongs = [
        nums.map(n => n).join(', '),
        ansArr.map((v, i) => i === 1 ? v + 5 : v).join(', '),
        ansArr.map((v, i) => i === 2 ? v - 5 : v).join(', '),
        ansArr.map((v, i) => i === 3 ? v + 5 : v).join(', '),
        ansArr.map((v, i) => i === 4 ? (v === 55 ? 50 : v + 5) : v).join(', '),
        ansArr.map((v, i) => i === 0 ? v + 5 : v).join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `시계에서 각각의 숫자가 몇 분을 나타내는지 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawClockDiagramE52H',
          input: { mode: 'minuteWheel', hour, min, color: R.pick(COLORS), blanks: nums }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `시계의 긴바늘이 가리키는 숫자 $1$부터 $11$까지는 $5$부터 $5$씩 커지므로 차례로 $${ansArr.join(', ')}$이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 3단계
  T.push({
    id: 'w21402',
    name: '짧은바늘과 긴바늘을 보고 시각 읽기 (5분 단위)',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const h = R.int(1, 11);
      const nextH = h + 1;
      const mNum = R.int(1, 11);
      const min = mNum * 5;
      const correct = `${nextH}, ${mNum}, ${h}, ${min}`;
      const wrongs = [
        `${nextH}, ${min}, ${h}, ${min}`,
        `${h}, ${mNum}, ${h}, ${mNum}`,
        `${nextH}, ${mNum}, ${nextH}, ${min}`,
        `${nextH}, ${mNum}, ${h}, ${mNum}`,
        `${nextH}, ${mNum + 1}, ${h}, ${(mNum + 1) * 5}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `시계를 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) 짧은바늘은 $${h}$${H.josa(h, '과와')} ㉠ 사이를 가리키고 있습니다.\n(2) 긴바늘은 ㉡을 가리키고 있습니다.\n(3) 시계가 나타내는 시각은 ㉢시 ㉣분입니다.`,
        figure: {
          tool: 'drawClockE24H',
          input: { mode: 'single', hour: h, min, color: R.pick(COLORS) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `짧은바늘은 $${h}$${H.josa(h, '과와')} $${nextH}$ 사이를 가리키고, 긴바늘은 $${mNum}$${H.josa(mNum, '을를')} 가리키므로 시각은 $${h}$시 $${min}$분이다.`
      };
    }
  });

  // 묶음 3 (번호 5, 6, 7, 8) - 2단계
  T.push({
    id: 'w21403',
    name: '시계를 보고 몇 시 몇 분인지 읽기',
    pages: [5, 6, 7, 8],
    level: 2,
    gen(R) {
      const h = R.int(1, 12);
      const prevH = h === 1 ? 12 : h - 1;
      const nextH = h === 12 ? 1 : h + 1;
      const min = R.int(1, 11) * 5 + R.int(-2, 2);
      const correct = `${h}, ${min}`;
      const near5 = Math.round(min / 5);
      const wrongs = [
        `${nextH}, ${min}`,
        `${prevH}, ${min}`,
        `${h}, ${min + 1}`,
        `${h}, ${min - 1}`,
        `${h}, ${near5 > 0 ? near5 : 1}`,
        `${h}, ${min + 5 <= 59 ? min + 5 : min - 5}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `시계를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawClockDiagramE52H',
          input: { mode: 'clockBoxes', hour: h, min, color: R.pick(COLORS), rows: [['㉠', '시', '㉡', '분']] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `짧은바늘이 $${h}$${H.josa(h, '과와')} $${nextH}$ 사이를 가리키고 긴바늘이 작은 눈금 $${min}$칸을 가리키므로 $${h}$시 $${min}$분이다.`
      };
    }
  });

  // 묶음 4 (번호 9, 10) - 3단계
  T.push({
    id: 'w21404',
    name: '시각을 바르게 읽었는지 판단하여 간식 찾기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const snacksPool = [
        ['상추', '당근', '치즈'],
        ['상추', '사과', '고구마'],
        ['딸기', '바나나', '포도'],
        ['우유', '빵', '쿠키']
      ];
      const snacks = R.pick(snacksPool);
      const h1 = R.int(1, 11);
      const mNum1 = R.int(1, 11);
      const m1 = mNum1 * 5 + R.pick([0, 1, 2, 3, 4]);
      const ok1 = R.pick([true, false]);
      const read1 = ok1 ? `${h1}시 ${m1}분` : `${h1}시 ${mNum1}분`;

      const h2 = R.int(1, 11);
      const mNum2 = R.int(1, 11);
      const m2 = mNum2 * 5 + R.pick([0, 1, 2, 3, 4]);
      const ok2 = R.pick([true, false]);
      const read2 = ok2 ? `${h2}시 ${m2}분` : (m2 % 5 === 0 ? `${h2}시 ${mNum2}분` : `${h2}시 ${m2 - 5 > 0 ? m2 - 5 : m2 + 5}분`);

      let ansSnack;
      if (!ok1) ansSnack = snacks[0];
      else if (!ok2) ansSnack = snacks[1];
      else ansSnack = snacks[2];

      const otherSnacks = ['수박', '귤', '토마토', '옥수수', '복숭아'].filter(x => !snacks.includes(x));
      const wrongs = [...snacks.filter(x => x !== ansSnack), ...otherSnacks];
      const ch = H.choices(R, ansSnack, wrongs);

      return {
        question: `토끼가 읽은 시각이 맞으면 오른쪽 화살표로, 틀리면 아래쪽 화살표로 가서 먹게 되는 간식을 고르세요.`,
        figure: {
          tool: 'drawClockSceneE52H',
          input: {
            mode: 'snackFlow',
            name: '토끼',
            kind: 'rabbit',
            step1: { hour: h1, min: m1, read: read1, ok: ok1, snack: snacks[0] },
            step2: { hour: h2, min: m2, read: read2, ok: ok2, snackDown: snacks[1], snackRight: snacks[2] }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `첫째 시계는 $${h1}$시 $${m1}$분이고 둘째 시계는 $${h2}$시 $${m2}$분이므로 화살표를 따라가면 ${ansSnack}${H.josa(ansSnack, '을를')} 먹게 된다.`
      };
    }
  });

  // 묶음 5 (번호 11, 12) - 3단계
  T.push({
    id: 'w21405',
    name: '시각을 잘못 읽은 이유와 올바른 시각 구하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const name = R.pick(['세린', '지훈', '서준', '하은', '도윤']);
      const h = R.int(1, 11);
      const mNum = R.int(1, 11);
      const min = mNum * 5;
      const correct = `${min}, ${mNum}, ${h}, ${min}`;
      const wrongs = [
        `${mNum}, ${min}, ${h}, ${min}`,
        `${min}, ${mNum}, ${h}, ${mNum}`,
        `${min}, ${mNum}, ${mNum}, ${h}`,
        `${min + 5}, ${mNum}, ${h}, ${min + 5}`,
        `${min}, ${mNum + 1}, ${h}, ${min}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${name}이는 시계를 보고 $${h}$시 $${mNum}$분이라고 시각을 잘못 읽었습니다. 시각을 잘못 읽은 이유와 올바른 시각을 구할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n[이유] 긴바늘이 가리키는 $${mNum}$${H.josa(mNum, '을를')} ㉠분이라고 읽어야 하는데 ㉡분이라고 잘못 읽었습니다.\n[올바른 시각] ㉢시 ㉣분`,
        figure: {
          tool: 'drawClockE24H',
          input: { mode: 'single', hour: h, min, color: R.pick(COLORS) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `긴바늘이 가리키는 숫자 $${mNum}$${H.josa(mNum, '은는')} $${min}$분을 나타내므로 올바른 시각은 $${h}$시 $${min}$분이다.`
      };
    }
  });

  // 묶음 6 (번호 13, 14) - 2단계
  T.push({
    id: 'w21406',
    name: '시계의 작은 눈금이 나타내는 분 읽기 (1분 단위)',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const hour = R.int(1, 11);
      const q1 = R.pick([1, 2, 3, 4, 6, 7, 8, 9, 11]);
      const q2 = R.pick([19, 21, 22, 23, 24, 26]);
      const q3 = R.pick([34, 36, 37, 38, 39, 41]);
      const q4 = R.pick([49, 51, 52, 53, 54, 56, 57, 58, 59]);
      const labels = R.shuffle(['㉠', '㉡', '㉢', '㉣']);
      const mins = [q1, q2, q3, q4];
      const targets = mins.map((m, i) => ({ min: m, label: labels[i] }));
      const map = {};
      targets.forEach(t => { map[t.label] = t.min; });
      const ansArr = [map['㉠'], map['㉡'], map['㉢'], map['㉣']];
      const correct = ansArr.join(', ');
      const wrongs = [
        [ansArr[0] + 1, ansArr[1], ansArr[2], ansArr[3]].join(', '),
        [ansArr[0], ansArr[1] - 1, ansArr[2], ansArr[3]].join(', '),
        [ansArr[0], ansArr[1], ansArr[2] + 1, ansArr[3]].join(', '),
        [ansArr[0], ansArr[1], ansArr[2], ansArr[3] - 1].join(', '),
        [ansArr[0] - 1, ansArr[1] + 1, ansArr[2], ansArr[3]].join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `시계를 보고 몇 분을 나타내는지 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMinuteTickWheelw214',
          input: { hour, min: 0, targets }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `작은 눈금 한 칸은 $1$분을 나타내므로 차례로 $${ansArr.join(', ')}$이다.`
      };
    }
  });

  // 묶음 7 (번호 15, 16) - 3단계
  T.push({
    id: 'w21407',
    name: '같은 시각을 나타내는 시계 고르기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const h = R.int(1, 11);
      const nextH = h === 12 ? 1 : h + 1;
      const prevH = h === 1 ? 12 : h - 1;
      const m = R.pick([14, 18, 21, 24, 26, 33, 37, 42, 48, 52, 53]);
      const padM = m < 10 ? '0' + m : String(m);
      const digitalText = `${h}:${padM}`;
      const ansIdx = R.int(0, 4);
      const distractors = R.shuffle([
        { hour: nextH, min: m },
        { hour: prevH, min: m },
        { hour: h, min: (m + 15) % 60 || 10 },
        { hour: h, min: (m + 30) % 60 || 20 },
        { hour: nextH, min: (m + 20) % 60 || 15 }
      ]).slice(0, 4);
      const clockChoices = [];
      let dIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) clockChoices.push({ hour: h, min: m });
        else {
          const d = distractors[dIdx++];
          clockChoices.push({ hour: d.hour, min: d.min });
        }
      }
      return {
        question: `디지털시계와 같은 시각을 나타내는 시계를 고르세요.`,
        figure: {
          tool: 'drawClockE24H',
          input: {
            mode: 'choices',
            topDigital: digitalText,
            choices: clockChoices
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `$${h}$시 $${m}$분을 나타낸 시계는 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 8 (번호 17, 18) - 2단계
  T.push({
    id: 'w21408',
    name: '생활 장면과 시계를 보고 시각 읽기',
    pages: [17, 18],
    level: 2,
    gen(R) {
      const name = R.pick(['지훈', '대웅', '민준', '서연', '하은']);
      const isBrush = R.pick([true, false]);
      const scene = isBrush ? 'brush' : 'school';
      const actText = isBrush ? '양치를 하였습니다' : '학교에 갔습니다';
      const h = R.int(7, 8);
      const m = R.pick([12, 14, 17, 19, 23, 27, 32, 38]);
      const correct = `${h}, ${m}`;
      const wrongs = [
        `${h + 1}, ${m}`,
        `${h}, ${m + 1}`,
        `${h}, ${m - 1}`,
        `${h}, ${m + 5}`,
        `${h - 1}, ${m}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n${name}이는 ㉠시 ㉡분에 ${actText}.`,
        figure: {
          tool: 'drawClockSceneE52H',
          input: { mode: 'activityClock', scene, name, hour: h, min: m, color: R.pick(COLORS) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `시계가 나타내는 시각은 $${h}$시 $${m}$분이다.`
      };
    }
  });

  // 묶음 9 (번호 19, 20) - 4단계
  T.push({
    id: 'w21409',
    name: '바늘의 위치 설명을 보고 시각 구하기',
    pages: [19, 20],
    level: 4,
    gen(R) {
      const h = R.int(1, 11);
      const nextH = h + 1;
      const mNum = R.int(1, 11);
      const extra = R.int(1, 4);
      const min = mNum * 5 + extra;
      const correct = `${h}시 ${min}분`;
      const wrongs = [
        `${nextH}시 ${min}분`,
        `${h}시 ${mNum + extra}분`,
        `${h}시 ${mNum * 5 - extra}분`,
        `${h}시 ${(mNum + 1) * 5 + extra}분`,
        `${nextH}시 ${mNum + extra}분`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `설명이 나타내는 시계의 시각은 몇 시 몇 분인지 고르세요.`,
        figure: {
          tool: 'drawClockDiagramE52H',
          input: {
            mode: 'textBox',
            bullets: true,
            lines: [
              `짧은바늘은 ${h}${H.josa(h, '과와')} ${nextH} 사이를 가리킵니다.`,
              `긴바늘은 ${mNum}에서 작은 눈금으로 ${extra}칸 더 간 곳을 가리킵니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `짧은바늘이 $${h}$${H.josa(h, '과와')} $${nextH}$ 사이를 가리키므로 $${h}$시이고, 긴바늘이 $${mNum}$($${mNum * 5}$분)에서 작은 눈금으로 $${extra}$칸 더 갔으므로 $${min}$분이다. 따라서 $${h}$시 $${min}$분이다.`
      };
    }
  });

  // 묶음 10 (번호 21, 22) - 3단계
  T.push({
    id: 'w21410',
    name: '여러 가지 방법으로 시각 읽기 (몇 시 몇 분 전)',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const h = R.int(1, 11);
      const nextH = h + 1;
      const min = R.pick([45, 50, 55]);
      const diff = 60 - min;
      const correct = `${h}, ${min}, ${diff}, ${nextH}, ${diff}`;
      const wrongs = [
        `${nextH}, ${min}, ${diff}, ${nextH}, ${diff}`,
        `${h}, ${min}, ${diff}, ${h}, ${diff}`,
        `${h}, ${min / 5}, ${diff}, ${nextH}, ${diff}`,
        `${h}, ${min}, ${diff + 5}, ${nextH}, ${diff + 5}`,
        `${h}, ${min}, ${min}, ${nextH}, ${min}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `여러 가지 방법으로 시계의 시각을 읽어 보려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) 시계가 나타내는 시각은 ㉠시 ㉡분입니다.\n(2) $${nextH}$시가 되려면 ㉢분이 더 지나야 합니다.\n(3) 이 시각은 ㉣시 ㉤분 전입니다.`,
        figure: {
          tool: 'drawClockE24H',
          input: { mode: 'single', hour: h, min, color: R.pick(COLORS) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${h}$시 $${min}$분은 $${nextH}$시가 되기 $${diff}$분 전이므로 $${nextH}$시 $${diff}$분 전이다.`
      };
    }
  });

  // 묶음 11 (번호 23) - 3단계
  T.push({
    id: 'w21411',
    name: '몇 시 몇 분과 몇 시 몇 분 전 바꾸어 나타내기',
    pages: [23],
    level: 3,
    gen(R) {
      const h1 = R.int(1, 11);
      const nextH1 = h1 + 1;
      const m1 = R.pick([45, 50, 55]);
      const diff1 = 60 - m1;

      const h2 = R.int(2, 11);
      const prevH2 = h2 - 1;
      const diff2 = R.pick([5, 10, 15]);
      const m2 = 60 - diff2;

      const correct = `${diff1}, ${prevH2}, ${m2}`;
      const wrongs = [
        `${diff1}, ${h2}, ${m2}`,
        `${m1}, ${prevH2}, ${m2}`,
        `${diff1}, ${prevH2}, ${diff2}`,
        `${diff1 + 5}, ${prevH2}, ${m2 - 5}`,
        `${diff1}, ${h2 + 1}, ${m2}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${h1}$시 $${m1}$분은 $${nextH1}$시 ㉠분 전입니다.\n(2) $${h2}$시 $${diff2}$분 전은 ㉡시 ㉢분입니다.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${h1}$시 $${m1}$분은 $${nextH1}$시 $${diff1}$분 전이고, (2) $${h2}$시 $${diff2}$분 전은 $${prevH2}$시 $${m2}$분이다.`
      };
    }
  });

  // 묶음 12 (번호 24) - 2단계
  T.push({
    id: 'w21412',
    name: '몇 시 몇 분을 몇 시 몇 분 전으로 나타내기 (단답)',
    pages: [24],
    level: 2,
    gen(R) {
      const h = R.int(1, 11);
      const nextH = h + 1;
      const m = R.pick([45, 50, 55]);
      const diff = 60 - m;
      return {
        question: `□ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawClockDiagramE52H',
          input: {
            mode: 'textBox',
            bullets: false,
            lines: [`${h}시 ${m}분은 ${nextH}시 □분 전입니다.`]
          }
        },
        answer: diff,
        solution: `$1$시간은 $60$분이므로 $${h}$시 $${m}$분은 $${nextH}$시 $${diff}$분 전이다.`
      };
    }
  });

  // 묶음 13 (번호 25, 26) - 3단계
  T.push({
    id: 'w21413',
    name: '시계를 보고 몇 시 몇 분 전으로 바르게 나타낸 것 고르기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const h = R.int(1, 11);
      const nextH = h + 1;
      const m = R.pick([45, 50, 55]);
      const diff = 60 - m;
      const correct = `${nextH}시 ${diff}분 전`;
      const wrongs = [
        `${h}시 ${diff}분 전`,
        `${nextH}시 ${m}분 전`,
        `${h}시 ${m}분 전`,
        `${nextH + 1}시 ${diff}분 전`,
        `${nextH}시 ${diff === 5 ? 10 : 5}분 전`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `시계가 나타내는 시각을 바르게 읽은 것을 고르세요.`,
        figure: {
          tool: 'drawClockE24H',
          input: { mode: 'single', hour: h, min: m, color: R.pick(COLORS) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `시계가 나타내는 시각은 $${h}$시 $${m}$분이므로 $${nextH}$시 $${diff}$분 전이다.`
      };
    }
  });

  // 묶음 14 (번호 27, 28) - 3단계
  T.push({
    id: 'w21414',
    name: '시계를 보고 두 가지 방법으로 시각 쓰기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const h = R.int(1, 11);
      const nextH = h + 1;
      const m = R.pick([45, 50, 55]);
      const diff = 60 - m;
      const correct = `${m}, ${diff}`;
      const wrongs = [
        `${diff}, ${m}`,
        `${m / 5}, ${diff}`,
        `${m}, ${diff + 5}`,
        `${m - 5}, ${diff}`,
        `${m}, ${m / 5}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `시계를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawClockDiagramE52H',
          input: {
            mode: 'clockBoxes',
            hour: h,
            min: m,
            color: R.pick(COLORS),
            rows: [
              [`${h}시`, '㉠', '분'],
              [`${nextH}시`, '㉡', '분 전']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `시계가 나타내는 시각은 $${h}$시 $${m}$분이고, $${nextH}$시 $${diff}$분 전이다.`
      };
    }
  });

  // 묶음 15 (번호 29, 30) - 3단계
  T.push({
    id: 'w21415',
    name: '시계를 보고 옳게 말한 사람 찾기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const names = R.sample(['한나', '정호', '윤서', '기철', '예서', '은우', '경민', '지민'], 5);
      const h = R.int(2, 10);
      const nextH = h + 1;
      const m = R.pick([45, 50, 55]);
      const diff = 60 - m;
      const mNum = m / 5;
      const ansIdx = R.int(0, 4);

      const trueText = R.pick([
        `${nextH}시 ${diff}분 전이야.`,
        `${nextH}시가 되려면 ${diff}분이 더 지나야 해.`
      ]);
      const falseTexts = [
        `${nextH}시 ${m}분이야.`,
        `${h}시 ${mNum}분이야.`,
        `${h}시가 되려면 ${diff}분이 더 지나야 해.`,
        `${h}시 ${diff}분 전이라고 말할 수 있어.`
      ];
      const lines = [];
      let fIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) lines.push(`${names[i]} : ${trueText}`);
        else lines.push(`${names[i]} : ${falseTexts[fIdx++]}`);
      }
      return {
        question: `시계가 $${h}$시 $${m}$분을 나타낼 때, 옳게 말한 사람을 고르세요.`,
        figure: {
          tool: 'drawClockDiagramE52H',
          input: { mode: 'textBox', bullets: true, lines }
        },
        choices: names,
        answer: ansIdx + 1,
        solution: `시계가 나타내는 시각은 $${h}$시 $${m}$분($${nextH}$시 $${diff}$분 전)이므로 옳게 말한 사람은 ${names[ansIdx]}이다.`
      };
    }
  });

  // 묶음 16-A (번호 31) - 3단계
  T.push({
    id: 'w21416',
    name: '시간과 분의 관계 (단위 바꾸기 종합)',
    pages: [31],
    level: 3,
    gen(R) {
      const h1 = R.int(1, 3);
      const m1 = h1 * 60;
      const h2 = R.int(1, 3);
      const r2 = R.pick([10, 20, 30, 40, 50]);
      const total2 = h2 * 60 + r2;
      const h3 = R.int(1, 2);
      const r3 = R.pick([15, 25, 35, 45]);
      const total3 = h3 * 60 + r3;

      const correct = `${h1}, ${total2}, ${h3}, ${r3}`;
      const wrongs = [
        `${h1}, ${h2 * 100 + r2}, ${h3}, ${r3}`,
        `${h1}, ${total2}, ${h3}, ${total3 - h3 * 100 > 0 ? total3 - h3 * 100 : r3 + 10}`,
        `${h1 + 1}, ${total2}, ${h3}, ${r3}`,
        `${h1}, ${total2 + 10}, ${h3}, ${r3}`,
        `${h1}, ${total2}, ${h3 + 1}, ${r3}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawClockDiagramE52H',
          input: {
            mode: 'textBox',
            bullets: false,
            lines: [
              `(1) ${m1}분 = ㉠시간`,
              `(2) ${h2}시간 ${r2}분 = ㉡분`,
              `(3) ${total3}분 = ㉢시간 ㉣분`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1$시간$=60$분이므로 $${m1}$분$=${h1}$시간, $${h2}$시간 $${r2}$분$=${total2}$분, $${total3}$분$=${h3}$시간 $${r3}$분이다.`
      };
    }
  });

  // 묶음 16-B (번호 32) - 3단계
  T.push({
    id: 'w21417',
    name: '분을 시간으로, 몇 시간 몇 분을 분으로 바꾸기',
    pages: [32],
    level: 3,
    gen(R) {
      const h1 = R.int(2, 5);
      const m1 = h1 * 60;
      const h2 = R.int(1, 2);
      const r2 = R.pick([15, 25, 35, 45, 55]);
      const total2 = h2 * 60 + r2;

      const correct = `${h1}, ${total2}`;
      const wrongs = [
        `${h1}, ${h2 * 100 + r2}`,
        `${h1 - 1}, ${total2}`,
        `${h1 + 1}, ${total2}`,
        `${h1}, ${total2 + 10}`,
        `${h1}, ${total2 - 10}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawClockDiagramE52H',
          input: {
            mode: 'textBox',
            bullets: false,
            lines: [
              `(1) ${m1}분 = ㉠시간`,
              `(2) ${h2}시간 ${r2}분 = ㉡분`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1$시간$=60$분이므로 $${m1}$분$=${h1}$시간이고, $${h2}$시간 $${r2}$분$=${total2}$분이다.`
      };
    }
  });

  // 묶음 17 (번호 33, 34) - 4단계
  T.push({
    id: 'w21418',
    name: '두 시계와 시간 띠를 보고 걸린 시간 구하기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const h = R.int(1, 10);
      const m1 = R.pick([0, 10, 20]);
      const m2 = R.pick([30, 40, 50]);
      const diff = m2 - m1;
      return {
        question: `두 시계를 보고 시간이 몇 분 지났는지 구하세요.`,
        figure: {
          tool: 'drawClockTimeE53H',
          input: {
            mode: 'twoClocks',
            c1: { hour: h, min: m1 },
            c2: { hour: h, min: m2 },
            color: R.pick(COLORS),
            arrow: true,
            strip: { startH: h, hours: 1 }
          }
        },
        answer: diff,
        solution: `$${h}$시${m1 ? ` $${m1}$분` : ''}부터 $${h}$시 $${m2}$분까지 지난 시간은 $${diff}$분이다.`
      };
    }
  });

  // 묶음 18 (번호 35, 36) - 3단계
  T.push({
    id: 'w21419',
    name: '시계가 나타내는 시각에서 몇 분 후의 시각 구하기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const h = R.int(1, 11);
      const m1 = R.pick([5, 10, 15, 20]);
      const addM = R.pick([15, 20, 25, 30, 35]);
      const m2 = m1 + addM;
      const correct = `${h}, ${m2}`;
      const wrongs = [
        `${h + 1}, ${m2}`,
        `${h}, ${m2 - 5}`,
        `${h}, ${m2 + 5}`,
        `${h}, ${m1}`,
        `${h + 1}, ${m2 - 10}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `시계를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n시계가 나타내는 시각에서 $${addM}$분 후의 시각은 ㉠시 ㉡분입니다.`,
        figure: {
          tool: 'drawClockE24H',
          input: { mode: 'single', hour: h, min: m1, color: R.pick(COLORS) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `시계가 나타내는 시각은 $${h}$시 $${m1}$분이므로 $${addM}$분 후의 시각은 $${h}$시 $${m2}$분이다.`
      };
    }
  });

  return {
    unit: 'w214',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w214',e)}}
