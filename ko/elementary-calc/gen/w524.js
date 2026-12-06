// ---- w524
if(!CALLS['w524']){CALLS['w524']=1;try{
/**
 * drawArrowLinesw524(input) : 가, 나 두 수직선에 아래 방향 화살표(↓)로 수의 위치를 나타낸다.
 * 필드: { items: [{ label: string, start: number, end: number, step: number, majorStep: number, arrowAt: number }] }
 * 예시: { "items": [{ "label": "가", "start": 1760, "end": 1770, "step": 1, "majorStep": 5, "arrowAt": 1762 }, { "label": "나", "start": 1760, "end": 1770, "step": 1, "majorStep": 5, "arrowAt": 1767 }] }
 */
function drawArrowLinesw524(input) {
  const items = (input && input.items) || [];
  const W = 330;
  const rowH = 74;
  const H = Math.max(90, items.length * rowH + 16);
  const xL = 52;
  const xR = 304;
  const span = xR - xL;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const y = 38 + i * rowH;
    const s = Number(it.start);
    const e = Number(it.end);
    const step = Number(it.step) || 1;
    const major = Number(it.majorStep) || step * 5;
    const total = e - s || 1;
    out += '<text x="24" y="' + (y + 5) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + it.label + '</text>';
    out += '<line x1="' + (xL - 10) + '" y1="' + y + '" x2="' + (xR + 10) + '" y2="' + y + '" stroke="#1B3A5B" stroke-width="1.8"/>';
    const nTicks = Math.round(total / step);
    for (let k = 0; k <= nTicks; k++) {
      const val = s + k * step;
      const x = xL + ((val - s) / total) * span;
      const isMajor = Math.round((val - s) % major) === 0;
      const th = isMajor ? 7 : 4;
      out += '<line x1="' + x.toFixed(1) + '" y1="' + (y - th) + '" x2="' + x.toFixed(1) + '" y2="' + (y + th) + '" stroke="#1B3A5B" stroke-width="' + (isMajor ? '1.8' : '1.2') + '"/>';
      if (isMajor) {
        out += '<text x="' + x.toFixed(1) + '" y="' + (y + 24) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">' + val + '</text>';
      }
    }
    if (typeof it.arrowAt === 'number') {
      const ax = xL + ((it.arrowAt - s) / total) * span;
      const ay1 = y - 28;
      const ay2 = y - 9;
      out += '<line x1="' + ax.toFixed(1) + '" y1="' + ay1 + '" x2="' + ax.toFixed(1) + '" y2="' + (ay2 - 3) + '" stroke="#E2553A" stroke-width="2"/>';
      out += '<polygon points="' + ax.toFixed(1) + ',' + ay2 + ' ' + (ax - 4.5).toFixed(1) + ',' + (ay2 - 7) + ' ' + (ax + 4.5).toFixed(1) + ',' + (ay2 - 7) + '" fill="#E2553A"/>';
    }
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawArrowLinesw524: function (input) { return drawArrowLinesw524(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2, 3, 4 · 3단계) : 수의 범위를 수직선에 바르게 나타낸 것 고르기
  T.push({
    id: 'w52401',
    name: '수의 범위를 수직선에 나타내기',
    pages: [1, 2, 3, 4],
    level: 3,
    gen(R) {
      const start = R.int(10, 42);
      const a = start + R.int(1, 2);
      const b = a + R.int(3, 5);
      const end = b + R.int(1, 2);
      const fromInc = R.pick([true, false]);
      const toInc = R.pick([true, false]);
      const w1 = fromInc ? '이상' : '초과';
      const w2 = toInc ? '이하' : '미만';

      const allCombos = [
        { from: a, to: b, fromInc: true, toInc: true },
        { from: a, to: b, fromInc: true, toInc: false },
        { from: a, to: b, fromInc: false, toInc: true },
        { from: a, to: b, fromInc: false, toInc: false },
        { from: a - 1, to: b, fromInc: !fromInc, toInc: toInc },
        { from: a, to: b + 1, fromInc: fromInc, toInc: !toInc }
      ];
      const correctStr = JSON.stringify({ from: a, to: b, fromInc, toInc });
      const wrongs = allCombos.filter(c => JSON.stringify(c) !== correctStr);
      const pickedWrongs = R.sample(wrongs, 4);
      const ansIdx = R.int(0, 4);
      const items = pickedWrongs.slice();
      items.splice(ansIdx, 0, { from: a, to: b, fromInc, toInc });

      const labels = ['가', '나', '다', '라', '마'];
      const lineItems = items.map((it, idx) => ({
        label: labels[idx],
        start: start,
        end: end,
        step: 1,
        majorStep: 1,
        from: it.from,
        to: it.to,
        fromClosed: it.fromInc,
        toClosed: it.toInc,
        color: '분홍'
      }));

      const figure = {
        tool: 'drawRangeLineE178H',
        input: { items: lineItems }
      };

      const question = '$' + a + '$ ' + w1 + ' $' + b + '$ ' + w2 + '인 수의 범위를 수직선에 바르게 나타낸 것을 고르세요.';
      const choices = ['가', '나', '다', '라', '마'];
      const answer = ansIdx + 1;
      const s1 = fromInc ? '점 $' + a + '$' + H.josa(a, '을를') + ' 색칠하고' : '점 $' + a + '$' + H.josa(a, '을를') + ' 비우고';
      const s2 = toInc ? '점 $' + b + '$' + H.josa(b, '을를') + ' 색칠하여' : '점 $' + b + '$' + H.josa(b, '을를') + ' 비워서';
      const solution = '$' + a + '$ ' + w1 + ' $' + b + '$ ' + w2 + '인 수는 ' + s1 + ', ' + s2 + ' 두 점을 선분으로 이은 ' + labels[ansIdx] + '이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 2 (번호 5, 6 · 4단계) : 어림한 수의 크기를 비교하기
  T.push({
    id: 'w52402',
    name: '어림한 수의 크기 비교하기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const th = R.int(2, 8);
      const hu = R.int(1, 8);
      const te = R.int(1, 8);
      const on = R.int(1, 9);
      const n = th * 1000 + hu * 100 + te * 10 + on;

      const mode = R.int(0, 3);
      let lineA, lineB, valA, valB;
      if (mode === 0) {
        lineA = n + H.josa(n, '을를') + ' 올림하여 십의 자리까지 나타낸 수';
        lineB = n + H.josa(n, '을를') + ' 버림하여 백의 자리까지 나타낸 수';
        valA = Math.ceil(n / 10) * 10;
        valB = Math.floor(n / 100) * 100;
      } else if (mode === 1) {
        lineA = n + H.josa(n, '을를') + ' 버림하여 십의 자리까지 나타낸 수';
        lineB = n + H.josa(n, '을를') + ' 올림하여 백의 자리까지 나타낸 수';
        valA = Math.floor(n / 10) * 10;
        valB = Math.ceil(n / 100) * 100;
      } else if (mode === 2) {
        lineA = n + H.josa(n, '을를') + ' 올림하여 백의 자리까지 나타낸 수';
        lineB = n + H.josa(n, '을를') + ' 버림하여 천의 자리까지 나타낸 수';
        valA = Math.ceil(n / 100) * 100;
        valB = Math.floor(n / 1000) * 1000;
      } else {
        lineA = n + H.josa(n, '을를') + ' 버림하여 백의 자리까지 나타낸 수';
        lineB = n + H.josa(n, '을를') + ' 올림하여 천의 자리까지 나타낸 수';
        valA = Math.floor(n / 100) * 100;
        valB = Math.ceil(n / 1000) * 1000;
      }

      const askLarger = R.pick([true, false]);
      const answer = askLarger ? Math.max(valA, valB) : Math.min(valA, valB);
      const targetWord = askLarger ? '더 큰 수' : '더 작은 수';

      const figure = {
        tool: 'drawTableBoxE177H',
        input: {
          mode: 'box',
          align: 'left',
          lines: [
            '가. ' + lineA,
            '나. ' + lineB
          ]
        }
      };

      const question = '가와 나의 수를 각각 어림하여 구한 후, 크기를 비교하여 ' + targetWord + '는 얼마인지 쓰세요.';
      const solution = '가는 $' + valA + '$' + H.josa(valA, '이고') + ', 나는 $' + valB + '$이므로 ' + targetWord + '는 $' + answer + '$이다.';
      return { question, figure, answer, solution };
    }
  });

  // 묶음 3 (번호 7, 8 · 4단계) : 주어진 수를 포함하는 수의 범위 모두 찾기
  T.push({
    id: 'w52403',
    name: '주어진 수를 포함하는 수의 범위 찾기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const x = R.int(25, 92);
      const d1 = R.int(2, 5);
      const d2 = R.int(2, 5);
      const d3 = R.int(2, 5);
      const d4 = R.int(2, 5);

      const pool = [
        { text: x + ' 초과 ' + (x + d1) + ' 이하인 수', inc: false },
        { text: (x - d2) + ' 초과 ' + x + ' 미만인 수', inc: false },
        { text: (x + 1) + ' 이상 ' + (x + 1 + d1) + ' 미만인 수', inc: false },
        { text: (x - 1 - d2) + ' 이상 ' + (x - 1) + ' 이하인 수', inc: false },
        { text: (x - d3) + ' 이상 ' + (x + d4) + ' 미만인 수', inc: true },
        { text: (x - d3) + ' 이상 ' + x + ' 이하인 수', inc: true },
        { text: (x - d4) + ' 초과 ' + (x + d3) + ' 이하인 수', inc: true },
        { text: x + ' 이상 ' + (x + d4) + ' 미만인 수', inc: true }
      ];

      const trues = R.sample(pool.filter(p => p.inc), 2);
      const falses = R.sample(pool.filter(p => !p.inc), 2);
      const four = R.shuffle([trues[0], trues[1], falses[0], falses[1]]);
      const labels = ['가', '나', '다', '라'];
      const lines = four.map((it, i) => labels[i] + '. ' + it.text);

      const ansLabels = [];
      for (let i = 0; i < 4; i++) {
        if (four[i].inc) ansLabels.push(labels[i]);
      }
      const correct = ansLabels.join(', ');
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correct);

      const figure = {
        tool: 'drawTableBoxE177H',
        input: {
          mode: 'box',
          align: 'left',
          lines: lines
        }
      };

      const ch = H.choices(R, correct, wrongs);
      const question = H.m(x, '을를') + ' 포함하는 수의 범위를 모두 찾아 기호를 바르게 짝 지은 것을 고르세요.';
      const solution = H.m(x, '을를') + ' 포함하는 수의 범위는 ' + correct + '이다.';
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 4 (번호 9, 10 · 4단계) : 수직선을 보고 반올림하여 나타내기
  T.push({
    id: 'w52404',
    name: '수직선을 보고 반올림하기',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const isTen = R.pick([true, false]);
      let n, low, high, mid, step, majorStep, unitWord;
      if (isTen) {
        const base = R.int(110, 890) * 10;
        const d = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
        n = base + d;
        low = base;
        high = base + 10;
        mid = base + 5;
        step = 1;
        majorStep = 5;
        unitWord = '몇십';
      } else {
        const base = R.int(11, 89) * 100;
        const d = R.pick([10, 20, 30, 40, 60, 70, 80, 90]);
        n = base + d;
        low = base;
        high = base + 100;
        mid = base + 50;
        step = 10;
        majorStep = 50;
        unitWord = '몇백';
      }

      const otherD = low + high - n;
      const gaIsCorrect = R.pick([true, false]);
      const arrowGa = gaIsCorrect ? n : otherD;
      const arrowNa = gaIsCorrect ? otherD : n;
      const correctLabel = gaIsCorrect ? '가' : '나';
      const wrongLabel = gaIsCorrect ? '나' : '가';
      const closer = (n - low < mid - low) ? low : high;
      const farther = (closer === low) ? high : low;

      const figure = {
        tool: 'drawArrowLinesw524',
        input: {
          items: [
            { label: '가', start: low, end: high, step: step, majorStep: majorStep, arrowAt: arrowGa },
            { label: '나', start: low, end: high, step: step, majorStep: majorStep, arrowAt: arrowNa }
          ]
        }
      };

      const correct = '㉠ ' + correctLabel + ', ㉡ $' + closer + '$, ㉢ $' + closer + '$';
      const wrongs = [
        '㉠ ' + correctLabel + ', ㉡ $' + farther + '$, ㉢ $' + farther + '$',
        '㉠ ' + correctLabel + ', ㉡ $' + closer + '$, ㉢ $' + farther + '$',
        '㉠ ' + wrongLabel + ', ㉡ $' + closer + '$, ㉢ $' + closer + '$',
        '㉠ ' + wrongLabel + ', ㉡ $' + farther + '$, ㉢ $' + farther + '$',
        '㉠ ' + wrongLabel + ', ㉡ $' + farther + '$, ㉢ $' + closer + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      const question = H.m(n, '은는') + ' 약 ' + unitWord + '인지 반올림하여 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.\n'
        + '• ' + H.m(n, '을를') + ' 수직선에 ↓로 바르게 나타낸 것은 ㉠입니다.\n'
        + '• ' + H.m(n, '은는') + ' $' + low + '$' + H.josa(low, '과와') + ' $' + high + '$ 중에서 ㉡에 더 가깝습니다.\n'
        + '• ' + H.m(n, '을를') + ' 약 ' + unitWord + '으로 나타내면 ㉢입니다.';
      const solution = H.m(n, '을를') + ' 수직선에 바르게 나타낸 것은 ' + correctLabel + '이고, $' + closer + '$에 더 가까우므로 약 ' + unitWord + '으로 나타내면 $' + closer + '$이다.';
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 5 (번호 11, 12, 13, 14 · 3단계) : 묶음 단위로 담아 팔 때 버림 활용하기
  T.push({
    id: 'w52405',
    name: '상자에 담아 포장할 수 있는 양 구하기 (버림)',
    pages: [11, 12, 13, 14],
    level: 3,
    gen(R) {
      const items = [
        { place: '어느 공장에서', item: '탁구공', unit: '개', verb: '만들었습니다' },
        { place: '공장에서', item: '장난감', unit: '개', verb: '만들었습니다' },
        { place: '과수원에서', item: '사과', unit: '개', verb: '수확하였습니다' },
        { place: '농장에서', item: '매실', unit: 'kg', verb: '수확하였습니다' },
        { place: '농장에서', item: '감자', unit: 'kg', verb: '수확하였습니다' },
        { place: '제과점에서', item: '쿠키', unit: '개', verb: '구웠습니다' }
      ];
      const it = R.pick(items);
      const pack = R.pick([10, 100]);
      const n = R.int(12, 95) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      const answer = Math.floor(n / pack) * pack;
      const rem = n % pack;

      const question = it.place + ' ' + it.item + H.josa(it.item, '을를') + ' $' + n + '$ ' + it.unit + ' ' + it.verb + '. 한 상자에 $' + pack + '$ ' + it.unit + '씩 담아 팔려고 할 때, 팔 수 있는 ' + it.item + H.josa(it.item, '은는') + ' 모두 몇 ' + it.unit + '인지 쓰세요.';
      const solution = '$' + n + '$에서 $' + pack + '$보다 작은 $' + rem + '$' + H.josa(rem, '은는') + ' 한 상자를 채울 수 없으므로 버림하면 팔 수 있는 ' + it.item + H.josa(it.item, '은는') + ' $' + answer + '$ ' + it.unit + '이다.';
      return { question, answer, solution };
    }
  });

  // 묶음 6 (번호 15 · 4단계) : 두 표를 보고 같은 등급(체급)에 속한 사람 찾기
  T.push({
    id: 'w52406',
    name: '표를 보고 같은 체급에 속한 선수 찾기',
    pages: [15],
    level: 4,
    gen(R) {
      const allNames = ['형구', '윤석', '준혁', '범준', '용성', '민호', '태양', '지훈', '현우', '성민'];
      const picked = R.sample(allNames, 6);
      const targetName = picked[0];
      const friendNames = picked.slice(1);

      const base = R.pick([26, 28, 30, 32]);
      const grades = [
        { name: '플라이급', low: base, high: base + 2 },
        { name: '밴텀급', low: base + 2, high: base + 4 },
        { name: '페더급', low: base + 4, high: base + 6 },
        { name: '라이트급', low: base + 6, high: base + 8 }
      ];

      const gIdx = R.int(0, 3);
      const g = grades[gIdx];
      const targetW = g.low + 1;
      const sameW = g.high;

      const otherWeights = [];
      for (let i = 0; i < 4; i++) {
        if (i !== gIdx) {
          otherWeights.push(grades[i].low + 1);
          otherWeights.push(grades[i].high);
        }
      }
      otherWeights.push(base);
      const pickedOthers = R.sample(otherWeights, 4);

      const correctFriend = friendNames[0];
      const friendList = [
        { name: correctFriend, w: sameW },
        { name: friendNames[1], w: pickedOthers[0] },
        { name: friendNames[2], w: pickedOthers[1] },
        { name: friendNames[3], w: pickedOthers[2] },
        { name: friendNames[4], w: pickedOthers[3] }
      ];
      const shuffledFriends = R.shuffle(friendList);

      const rowNames = ['이름', targetName, ...shuffledFriends.map(f => f.name)];
      const rowWeights = ['몸무게(kg)', targetW, ...shuffledFriends.map(f => f.w)];

      const gradeRows = grades.map(gr => [gr.name, gr.low + ' 초과 ' + gr.high + ' 이하']);

      const figure = {
        tool: 'drawTableBoxE177H',
        input: {
          mode: 'table',
          tables: [
            {
              title: '태권도 선수들의 몸무게',
              rowHeader: true,
              rows: [rowNames, rowWeights]
            },
            {
              title: '체급별 몸무게',
              headers: ['체급', '몸무게(kg)'],
              rows: gradeRows
            }
          ]
        }
      };

      const ch = H.choices(R, correctFriend, friendNames.slice(1));
      const question = targetName + '네 학교 태권도 선수들의 몸무게와 체급별 몸무게를 나타낸 표입니다. ' + targetName + H.josa(targetName, '과와') + ' 같은 체급에 속한 선수의 이름을 고르세요.';
      const solution = targetName + '의 몸무게는 $' + targetW + '\\text{ kg}$이므로 ' + g.name + '($' + g.low + '$ 초과 $' + g.high + '$ 이하)에 속한다. 따라서 같은 체급에 속한 선수는 몸무게가 $' + sameW + '\\text{ kg}$인 ' + correctFriend + '이다.';
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 7 (번호 16, 17 · 3단계) : 수를 올림하여 주어진 자리까지 나타내기 (표)
  T.push({
    id: 'w52407',
    name: '수를 올림하여 천의 자리, 만의 자리까지 나타내기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const m = R.int(1, 8);
      const th = R.int(1, 8);
      const hu = R.int(1, 9);
      const te = R.int(1, 9);
      const on = R.int(1, 9);
      const n = m * 10000 + th * 1000 + hu * 100 + te * 10 + on;

      const upTh = Math.ceil(n / 1000) * 1000;
      const upM = Math.ceil(n / 10000) * 10000;
      const downTh = Math.floor(n / 1000) * 1000;
      const downM = Math.floor(n / 10000) * 10000;

      const figure = {
        tool: 'drawRoundTableE179H',
        input: {
          headers: ['수', '천의 자리까지', '만의 자리까지'],
          rows: [[String(n), '㉠', '㉡']],
          firstColShade: true,
          headerColor: R.pick(['파랑', '초록', '주황'])
        }
      };

      const correct = '㉠ $' + upTh + '$, ㉡ $' + upM + '$';
      const wrongs = [
        '㉠ $' + downTh + '$, ㉡ $' + upM + '$',
        '㉠ $' + upTh + '$, ㉡ $' + downM + '$',
        '㉠ $' + downTh + '$, ㉡ $' + downM + '$',
        '㉠ $' + (upTh + 1000) + '$, ㉡ $' + upM + '$',
        '㉠ $' + upTh + '$, ㉡ $' + (upM + 10000) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = '수를 올림하여 표의 빈칸에 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(n, '을를') + ' 올림하여 천의 자리까지 나타내면 $' + upTh + '$' + H.josa(upTh, '이고') + ', 만의 자리까지 나타내면 $' + upM + '$이다.';
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 8 (번호 18, 19 · 4단계) : 지폐로만 계산할 때 내야 하는 금액 (올림)
  T.push({
    id: 'w52408',
    name: '지폐로만 계산할 때 내야 하는 금액 구하기 (올림)',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const names = ['종훈', '영우', '지민', '수아', '민재', '하은', '도윤', '서연'];
      const items = [
        { item: '바지', bill: 10000 },
        { item: '운동화', bill: 10000 },
        { item: '가방', bill: 10000 },
        { item: '학용품', bill: 1000 },
        { item: '필통', bill: 1000 },
        { item: '동화책', bill: 1000 }
      ];
      const name = R.pick(names);
      const it = R.pick(items);
      let price;
      if (it.bill === 10000) {
        price = R.int(1, 7) * 10000 + R.int(1, 9) * 1000;
      } else {
        price = R.int(2, 8) * 1000 + R.int(1, 9) * 100 + R.pick([0, 50]);
      }
      const answer = Math.ceil(price / it.bill) * it.bill;

      const question = name + '이는 $' + price + '$원짜리 ' + it.item + H.josa(it.item, '을를') + ' 사려고 합니다. ' + it.item + ' 값을 $' + it.bill + '$원짜리 지폐로만 계산하려면 얼마를 내야 하는지 쓰세요.';
      const solution = '$' + price + '$원을 $' + it.bill + '$원짜리 지폐로만 내려면 올림하여 $' + answer + '$원을 내야 한다.';
      return { question, answer, solution };
    }
  });

  // 묶음 9 (번호 20, 21 · 4단계) : 상자를 모두 실으려고 할 때 필요한 트럭 수 (올림)
  T.push({
    id: 'w52409',
    name: '상자를 모두 싣는 데 필요한 트럭 수 구하기 (올림)',
    pages: [20, 21],
    level: 4,
    gen(R) {
      const fruits = ['배', '사과', '귤', '감자', '양파', '토마토', '복숭아'];
      const fruit = R.pick(fruits);
      const cap = R.pick([10, 100]);
      const n = (cap === 100)
        ? R.int(2, 9) * 100 + R.int(11, 98)
        : R.int(12, 88) * 10 + R.int(1, 9);
      const totalRounded = Math.ceil(n / cap) * cap;
      const answer = totalRounded / cap;

      const question = fruit + ' $' + n + '$상자를 트럭에 모두 실으려고 합니다. 트럭 한 대에 $' + cap + '$상자씩 실을 수 있을 때, 트럭은 최소 몇 대 필요한지 쓰세요.';
      const solution = '$' + n + '$상자를 모두 실으려면 올림하여 $' + totalRounded + '$상자를 실을 수 있어야 하므로 트럭은 최소 $' + answer + '$대 필요하다.';
      return { question, answer, solution };
    }
  });

  // 묶음 10 (번호 22, 23 · 3단계) : 수를 버림하여 표의 빈칸에 나타내기
  T.push({
    id: 'w52410',
    name: '수를 버림하여 자리별로 나타내기',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const isFiveDigit = R.pick([true, false]);
      let headers, rows, correct, wrongs, solText;

      if (isFiveDigit) {
        const n1 = R.int(2, 8) * 10000 + R.int(1, 8) * 1000 + R.int(1, 8) * 100 + R.int(11, 98);
        const n2 = R.int(2, 8) * 10000 + R.int(1, 8) * 1000 + R.int(1, 8) * 100 + R.int(11, 98);
        const a1H = Math.floor(n1 / 100) * 100;
        const a1Th = Math.floor(n1 / 1000) * 1000;
        const a1M = Math.floor(n1 / 10000) * 10000;
        const a2H = Math.floor(n2 / 100) * 100;
        const a2Th = Math.floor(n2 / 1000) * 1000;
        const a2M = Math.floor(n2 / 10000) * 10000;

        headers = ['수', '백의 자리까지', '천의 자리까지', '만의 자리까지'];
        rows = [
          [String(n1), String(a1H), '㉠', '㉡'],
          [String(n2), '㉢', '㉣', String(a2M)]
        ];
        correct = '㉠ $' + a1Th + '$, ㉡ $' + a1M + '$, ㉢ $' + a2H + '$, ㉣ $' + a2Th + '$';
        wrongs = [
          '㉠ $' + (a1Th + 1000) + '$, ㉡ $' + a1M + '$, ㉢ $' + a2H + '$, ㉣ $' + a2Th + '$',
          '㉠ $' + a1Th + '$, ㉡ $' + (a1M + 10000) + '$, ㉢ $' + a2H + '$, ㉣ $' + a2Th + '$',
          '㉠ $' + a1Th + '$, ㉡ $' + a1M + '$, ㉢ $' + (a2H + 100) + '$, ㉣ $' + a2Th + '$',
          '㉠ $' + a1Th + '$, ㉡ $' + a1M + '$, ㉢ $' + a2H + '$, ㉣ $' + (a2Th + 1000) + '$',
          '㉠ $' + (a1Th + 1000) + '$, ㉡ $' + (a1M + 10000) + '$, ㉢ $' + (a2H + 100) + '$, ㉣ $' + (a2Th + 1000) + '$'
        ];
        solText = H.m(n1, '을를') + ' 버림하여 천, 만의 자리까지 나타내면 각각 $' + a1Th + '$, $' + a1M + '$' + H.josa(a1M, '이고') + ', ' + H.m(n2, '을를') + ' 버림하여 백, 천의 자리까지 나타내면 각각 $' + a2H + '$, $' + a2Th + '$이다.';
      } else {
        const n1 = R.int(2, 8) * 1000 + R.int(1, 8) * 100 + R.int(11, 98);
        const n2 = R.int(2, 8) * 1000 + R.int(1, 8) * 100 + R.int(11, 98);
        const a1H = Math.floor(n1 / 100) * 100;
        const a1Th = Math.floor(n1 / 1000) * 1000;
        const a2H = Math.floor(n2 / 100) * 100;
        const a2Th = Math.floor(n2 / 1000) * 1000;

        headers = ['수', '백의 자리까지', '천의 자리까지'];
        rows = [
          [String(n1), '㉠', '㉡'],
          [String(n2), '㉢', '㉣']
        ];
        correct = '㉠ $' + a1H + '$, ㉡ $' + a1Th + '$, ㉢ $' + a2H + '$, ㉣ $' + a2Th + '$';
        wrongs = [
          '㉠ $' + (a1H + 100) + '$, ㉡ $' + a1Th + '$, ㉢ $' + a2H + '$, ㉣ $' + a2Th + '$',
          '㉠ $' + a1H + '$, ㉡ $' + (a1Th + 1000) + '$, ㉢ $' + a2H + '$, ㉣ $' + a2Th + '$',
          '㉠ $' + a1H + '$, ㉡ $' + a1Th + '$, ㉢ $' + (a2H + 100) + '$, ㉣ $' + a2Th + '$',
          '㉠ $' + a1H + '$, ㉡ $' + a1Th + '$, ㉢ $' + a2H + '$, ㉣ $' + (a2Th + 1000) + '$',
          '㉠ $' + (a1H + 100) + '$, ㉡ $' + (a1Th + 1000) + '$, ㉢ $' + (a2H + 100) + '$, ㉣ $' + (a2Th + 1000) + '$'
        ];
        solText = H.m(n1, '을를') + ' 버림하여 백, 천의 자리까지 나타내면 각각 $' + a1H + '$, $' + a1Th + '$' + H.josa(a1Th, '이고') + ', ' + H.m(n2, '을를') + ' 버림하여 백, 천의 자리까지 나타내면 각각 $' + a2H + '$, $' + a2Th + '$이다.';
      }

      const figure = {
        tool: 'drawRoundTableE179H',
        input: {
          headers: headers,
          rows: rows,
          firstColShade: true,
          headerColor: R.pick(['파랑', '초록', '보라'])
        }
      };

      const ch = H.choices(R, correct, wrongs);
      const question = '수를 버림하여 표의 빈칸에 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      return { question, figure, choices: ch.choices, answer: ch.answer, solution: solText };
    }
  });

  // 묶음 11 (번호 24, 25 · 3단계) : 버림하여 소수 첫째 자리까지 나타낸 수가 같은 것 찾기
  T.push({
    id: 'w52411',
    name: '버림하여 소수 첫째 자리까지 나타낸 수가 같은 것 찾기',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const w = R.int(11, 29);
      const d1 = R.int(2, 7);
      const targetStr = w + '.' + d1;

      const s1 = w + '.' + d1 + '' + R.int(1, 4) + '' + R.int(1, 9);
      const s2 = w + '.' + d1 + '' + R.int(6, 9);
      const s3 = (w - 1) + '.9' + R.int(4, 8) + '' + R.int(1, 9);
      const s4 = w + '.' + (d1 + 2) + '' + R.int(1, 9);
      const s5 = w + '.' + (d1 - 1) + '' + R.int(5, 9) + '' + R.int(1, 9);

      const otherPair = R.sample([s3, s4, s5], 2);
      const rawItems = [
        { val: s1, match: true },
        { val: s2, match: true },
        { val: otherPair[0], match: false },
        { val: otherPair[1], match: false }
      ];
      const shuffled = R.shuffle(rawItems);
      const labels = ['가', '나', '다', '라'];
      const boxItems = shuffled.map((it, i) => labels[i] + '. ' + it.val);

      const ansLabels = [];
      for (let i = 0; i < 4; i++) {
        if (shuffled[i].match) ansLabels.push(labels[i]);
      }
      const correct = ansLabels.join(', ');
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correct);

      const figure = {
        tool: 'drawRangeBoxE176H',
        input: {
          mode: 'numBox',
          cols: 2,
          items: boxItems
        }
      };

      const ch = H.choices(R, correct, wrongs);
      const question = '버림하여 소수 첫째 자리까지 나타낸 수가 같은 것 두 개를 찾아 바르게 짝 지은 것을 고르세요.';
      const solution = correct + '의 두 수를 버림하여 소수 첫째 자리까지 나타내면 모두 $' + targetStr + '$' + H.josa(targetStr, '으로') + ' 같다.';
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 12 (번호 26, 27, 28, 29 · 4단계) : 10개씩 또는 100개씩 상자에 담을 때 최대 몇 개까지 담을 수 있는지 구하기
  T.push({
    id: 'w52412',
    name: '10개씩 또는 100개씩 상자에 담을 수 있는 최대 개수 구하기',
    pages: [26, 27, 28, 29],
    level: 4,
    gen(R) {
      const crops = [
        { place: '과수원에서', name: '귤', verb: '수확하였습니다' },
        { place: '밭에서', name: '오이', verb: '수확하였습니다' },
        { place: '밭에서', name: '고구마', verb: '캤습니다' },
        { place: '과수원에서', name: '배', verb: '수확하였습니다' },
        { place: '농장에서', name: '토마토', verb: '수확하였습니다' },
        { place: '밭에서', name: '옥수수', verb: '수확하였습니다' }
      ];
      const c = R.pick(crops);
      const n = R.int(3, 9) * 100 + R.int(2, 9) * 10 + R.int(1, 9);
      const ans10 = Math.floor(n / 10) * 10;
      const ans100 = Math.floor(n / 100) * 100;

      const correct = '㉠ $' + ans10 + '$개, ㉡ $' + ans100 + '$개';
      const wrongs = [
        '㉠ $' + (ans10 + 10) + '$개, ㉡ $' + ans100 + '$개',
        '㉠ $' + ans10 + '$개, ㉡ $' + (ans100 + 100) + '$개',
        '㉠ $' + (ans10 + 10) + '$개, ㉡ $' + (ans100 + 100) + '$개',
        '㉠ $' + ans100 + '$개, ㉡ $' + ans10 + '$개',
        '㉠ $' + (ans10 - 10) + '$개, ㉡ $' + ans100 + '$개'
      ];
      const ch = H.choices(R, correct, wrongs);

      const question = c.place + ' ' + c.name + H.josa(c.name, '을를') + ' $' + n + '$개 ' + c.verb + '. ' + c.name + H.josa(c.name, '을를') + ' 한 상자에 $10$개씩 또는 $100$개씩 담으려고 할 때, ㉠과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n'
        + '• 한 상자에 $10$개씩 담는다면 ' + c.name + H.josa(c.name, '을를') + ' 최대 ㉠까지 담을 수 있습니다.\n'
        + '• 한 상자에 $100$개씩 담는다면 ' + c.name + H.josa(c.name, '을를') + ' 최대 ㉡까지 담을 수 있습니다.';
      const solution = '$' + n + '$개를 $10$개씩 담으면 버림하여 십의 자리까지 나타낸 $' + ans10 + '$개까지, $100$개씩 담으면 버림하여 백의 자리까지 나타낸 $' + ans100 + '$개까지 담을 수 있다.';
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 13 (번호 30, 31 · 4단계) : 버림하여 천의 자리까지 나타낸 수를 보고 빈칸의 숫자 구하기
  T.push({
    id: 'w52413',
    name: '버림한 결과를 보고 빈칸에 알맞은 숫자 구하기',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const m = R.int(2, 9);
      const th = R.int(1, 9);
      const hu = R.int(1, 9);
      const te = R.int(1, 9);
      const on = R.int(1, 9);
      const target = (m * 10 + th) * 1000;

      const figure = {
        tool: 'drawBlankNumBoxE184H',
        input: {
          mode: 'numWithBlank',
          tokens: [String(m), { blank: '□' }, String(hu), String(te), String(on)]
        }
      };

      const question = '다음 다섯 자리 수를 버림하여 천의 자리까지 나타내면 $' + target + '$입니다. □ 안에 알맞은 숫자를 쓰세요.';
      const solution = '버림하여 천의 자리까지 나타낸 수가 $' + target + '$이므로 천의 자리 숫자인 □ 안에 알맞은 숫자는 $' + th + '$이다.';
      return { question, figure, answer: th, solution };
    }
  });

  // 묶음 14 (번호 32, 33 · 2단계) : 버림을 바르게 설명한 것 고르기
  T.push({
    id: 'w52414',
    name: '버림을 바르게 설명한 것 고르기',
    pages: [32, 33],
    level: 2,
    gen(R) {
      const nums = [];
      while (nums.length < 5) {
        const v = R.int(2, 9) * 1000 + R.int(2, 8) * 100 + R.int(2, 8) * 10 + R.int(2, 9);
        if (!nums.includes(v)) nums.push(v);
      }

      const places = [
        { name: '십의 자리', div: 10 },
        { name: '백의 자리', div: 100 },
        { name: '천의 자리', div: 1000 }
      ];
      const p0 = R.pick(places);
      const correctVal = Math.floor(nums[0] / p0.div) * p0.div;
      const correct = '$' + nums[0] + '$' + H.josa(nums[0], '을를') + ' 버림하여 ' + p0.name + '까지 나타내면 $' + correctVal + '$입니다.';

      const w1 = '$' + nums[1] + '$' + H.josa(nums[1], '을를') + ' 버림하여 백의 자리까지 나타내면 $' + (Math.floor(nums[1] / 10) * 10) + '$입니다.';
      const w2 = '$' + nums[2] + '$' + H.josa(nums[2], '을를') + ' 버림하여 백의 자리까지 나타내면 $' + (Math.ceil(nums[2] / 100) * 100) + '$입니다.';
      const w3 = '$' + nums[3] + '$' + H.josa(nums[3], '을를') + ' 버림하여 천의 자리까지 나타내면 $' + (Math.floor(nums[3] / 100) * 100) + '$입니다.';
      const w4 = '$' + nums[4] + '$' + H.josa(nums[4], '을를') + ' 버림하여 천의 자리까지 나타내면 $' + (Math.ceil(nums[4] / 1000) * 1000) + '$입니다.';

      const ch = H.choices(R, correct, [w1, w2, w3, w4]);
      const question = '버림에 대하여 바르게 설명한 것을 고르세요.';
      const solution = H.m(nums[0], '을를') + ' 버림하여 ' + p0.name + '까지 나타내면 ' + p0.name + ' 아래 수를 모두 $0$으로 나타내므로 $' + correctVal + '$이다.';
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 15 (번호 34, 35, 36, 37 · 1단계) : 주어진 자리에서 반올림하여 나타내기
  T.push({
    id: 'w52415',
    name: '주어진 자리에서 반올림하여 나타내기',
    pages: [34, 35, 36, 37],
    level: 1,
    gen(R) {
      const th = R.int(1, 8);
      const hu = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const te = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const on = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const n = th * 1000 + hu * 100 + te * 10 + on;

      const places = [
        { fromName: '일의 자리', toName: '십의 자리', div: 10, digit: on },
        { fromName: '십의 자리', toName: '백의 자리', div: 100, digit: te },
        { fromName: '백의 자리', toName: '천의 자리', div: 1000, digit: hu }
      ];
      const p = R.pick(places);
      const answer = Math.round(n / p.div) * p.div;

      const figure = {
        tool: 'drawTableBoxE177H',
        input: {
          mode: 'box',
          align: 'center',
          lines: [n + ' (' + p.fromName + ')']
        }
      };

      const question = '다음 수를 주어진 자리에서 반올림하여 나타내세요.';
      const upDown = p.digit >= 5 ? '올림' : '버림';
      const solution = H.m(n, '의') + ' ' + p.fromName + ' 숫자가 $' + p.digit + '$이므로 ' + upDown + '하여 ' + p.toName + '까지 나타내면 $' + answer + '$이다.';
      return { question, figure, answer, solution };
    }
  });

  // 묶음 16 (번호 38, 39 · 1단계) : <보기>와 같이 소수를 반올림하여 나타내기
  T.push({
    id: 'w52416',
    name: '소수를 반올림하여 주어진 자리까지 나타내기',
    pages: [38, 39],
    level: 1,
    gen(R) {
      const w = R.int(1, 9);
      const d1 = R.int(1, 8);
      const d2 = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const d3 = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const numStr = w + '.' + d1 + '' + d2 + '' + d3;
      const numVal = Number(numStr);

      const toFirst = R.pick([true, false]);
      const placeName = toFirst ? '소수 첫째 자리' : '소수 둘째 자리';
      const answer = toFirst
        ? Number((Math.round(numVal * 10) / 10).toFixed(1))
        : Number((Math.round(numVal * 100) / 100).toFixed(2));

      const figure = {
        tool: 'drawRoundBoxE179H',
        input: {
          mode: 'textBox',
          title: '<보기>',
          align: 'left',
          accentColor: '파랑',
          lines: [
            '• 4.273을 반올림하여 소수 첫째 자리까지',
            '  나타내면 4.3입니다.',
            '• 7.184를 반올림하여 소수 둘째 자리까지',
            '  나타내면 7.18입니다.'
          ]
        }
      };

      const question = '<보기>와 같이 $' + numStr + '$' + H.josa(numStr, '을를') + ' 반올림하여 ' + placeName + '까지 나타내면 얼마인지 쓰세요.';
      const checkDigit = toFirst ? d2 : d3;
      const checkPlace = toFirst ? '소수 둘째 자리' : '소수 셋째 자리';
      const solution = '$' + numStr + '$에서 ' + checkPlace + ' 숫자가 $' + checkDigit + '$이므로 반올림하여 ' + placeName + '까지 나타내면 $' + answer + '$이다.';
      return { question, figure, answer, solution };
    }
  });

  // 묶음 17 (번호 40 · 2단계) : 조건에 맞는 수 하나 고르기 (초과/미만/이상/이하)
  T.push({
    id: 'w52417',
    name: '수의 범위에 속하는 수 고르기',
    pages: [40],
    level: 2,
    gen(R) {
      const x = R.int(15, 85);
      const isOver = R.pick([true, false]);
      const word = isOver ? '초과' : '미만';

      let correct, wrongs;
      if (isOver) {
        correct = '$' + (x + R.int(2, 8)) + '$';
        wrongs = [
          '$' + x + '$',
          '$' + (x - 1) + '$',
          '$' + (x - R.int(2, 5)) + '$',
          '$' + (x - R.int(6, 11)) + '$'
        ];
      } else {
        correct = '$' + (x - R.int(2, 8)) + '$';
        wrongs = [
          '$' + x + '$',
          '$' + (x + 1) + '$',
          '$' + (x + R.int(2, 5)) + '$',
          '$' + (x + R.int(6, 11)) + '$'
        ];
      }

      const ch = H.choices(R, correct, wrongs);
      const question = H.m(x) + ' ' + word + '인 수는 어느 것인지 고르세요.';
      const desc = isOver ? '보다 큰 수' : '보다 작은 수';
      const solution = H.m(x) + ' ' + word + '인 수는 $' + x + '$' + desc + '이므로 ' + correct + '이다.';
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 18 (번호 41 · 2단계) : 조건에 맞는 수 모두 찾기
  T.push({
    id: 'w52418',
    name: '수의 범위에 속하는 수 모두 찾기',
    pages: [41],
    level: 2,
    gen(R) {
      const x = R.int(14, 75);
      const isOver = R.pick([true, false]);
      const word = isOver ? '초과' : '미만';

      let v1, v2, f1, f2, f3;
      if (isOver) {
        v1 = x + R.int(2, 5);
        v2 = x + R.int(6, 11);
        f1 = x;
        f2 = x - R.int(2, 5);
        f3 = x - R.int(6, 11);
      } else {
        v1 = x - R.int(2, 5);
        v2 = x - R.int(6, 11);
        f1 = x;
        f2 = x + R.int(2, 5);
        f3 = x + R.int(6, 11);
      }

      const raw = [
        { val: v1, ok: true },
        { val: v2, ok: true },
        { val: f1, ok: false },
        { val: f2, ok: false },
        { val: f3, ok: false }
      ];
      const shuffled = R.shuffle(raw);

      const figure = {
        tool: 'drawRangeBoxE176H',
        input: {
          mode: 'numBox',
          items: shuffled.map(it => String(it.val))
        }
      };

      const okVals = shuffled.filter(it => it.ok).map(it => it.val);
      const noVals = shuffled.filter(it => !it.ok).map(it => it.val);
      const correct = '$' + okVals[0] + '$, $' + okVals[1] + '$';
      const wrongs = [
        '$' + f1 + '$, $' + okVals[0] + '$',
        '$' + f1 + '$, $' + okVals[1] + '$',
        '$' + noVals[0] + '$, $' + noVals[1] + '$',
        '$' + noVals[1] + '$, $' + noVals[2] + '$',
        '$' + noVals[0] + '$, $' + okVals[0] + '$'
      ];

      const ch = H.choices(R, correct, wrongs);
      const question = '다음 수 중에서 $' + x + '$ ' + word + '인 수를 모두 찾아 바르게 짝 지은 것을 고르세요.';
      const desc = isOver ? '보다 큰 수' : '보다 작은 수';
      const solution = H.m(x) + ' ' + word + '인 수는 $' + x + '$' + desc + '이므로 ' + correct + '이다.';
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 19 (번호 42 · 2단계) : 상자 안에서 주어진 범위에 속하는 수의 개수 구하기
  T.push({
    id: 'w52419',
    name: '수의 범위에 속하는 수의 개수 구하기',
    pages: [42],
    level: 2,
    gen(R) {
      const x = R.int(8, 25) * 10;
      const isAtMost = R.pick([true, false]);
      const word = isAtMost ? '이하' : '이상';
      const answer = R.int(2, 4);

      const insidePool = isAtMost
        ? [x, x - 5, x - 15, x - 25, x - 35]
        : [x, x + 5, x + 15, x + 25, x + 35];
      const outsidePool = isAtMost
        ? [x + 10, x + 20, x + 30, x + 40, x + 50]
        : [x - 10, x - 20, x - 30, x - 40, x - 50];

      const pickedIn = [x, ...R.sample(insidePool.slice(1), answer - 1)];
      const pickedOut = R.sample(outsidePool, 6 - answer);
      const allNums = R.shuffle([...pickedIn, ...pickedOut]);

      const figure = {
        tool: 'drawRangeBoxE176H',
        input: {
          mode: 'numBox',
          items: allNums.map(String)
        }
      };

      const question = '다음 수 중에서 $' + x + '$ ' + word + '인 수는 모두 몇 개인지 쓰세요.';
      const inList = allNums.filter(v => (isAtMost ? v <= x : v >= x)).map(v => '$' + v + '$').join(', ');
      const solution = H.m(x) + ' ' + word + '인 수는 ' + inList + '이므로 모두 $' + answer + '$개이다.';
      return { question, figure, answer, solution };
    }
  });

  // 묶음 20 (번호 43, 44 · 3단계) : 수를 올림, 버림, 반올림하여 천의 자리까지 나타내기 (표)
  T.push({
    id: 'w52420',
    name: '수를 올림, 버림, 반올림하여 천의 자리까지 나타내기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const th = R.int(1, 8);
      const hu = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
      const te = R.int(1, 9);
      const on = R.int(1, 9);
      const n = th * 1000 + hu * 100 + te * 10 + on;

      const vUp = Math.ceil(n / 1000) * 1000;
      const vDown = Math.floor(n / 1000) * 1000;
      const vRound = Math.round(n / 1000) * 1000;
      const vRoundOther = (vRound === vUp) ? vDown : vUp;

      const figure = {
        tool: 'drawRoundTableE179H',
        input: {
          headers: ['수', '올림', '버림', '반올림'],
          rows: [[String(n), '㉠', '㉡', '㉢']],
          firstColShade: true,
          headerColor: R.pick(['파랑', '초록', '주황'])
        }
      };

      const correct = '㉠ $' + vUp + '$, ㉡ $' + vDown + '$, ㉢ $' + vRound + '$';
      const wrongs = [
        '㉠ $' + vUp + '$, ㉡ $' + vDown + '$, ㉢ $' + vRoundOther + '$',
        '㉠ $' + vDown + '$, ㉡ $' + vUp + '$, ㉢ $' + vRound + '$',
        '㉠ $' + vDown + '$, ㉡ $' + vUp + '$, ㉢ $' + vRoundOther + '$',
        '㉠ $' + (vUp + 1000) + '$, ㉡ $' + vDown + '$, ㉢ $' + vRound + '$',
        '㉠ $' + vUp + '$, ㉡ $' + (vDown + 1000) + '$, ㉢ $' + vRoundOther + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = '수를 올림, 버림, 반올림하여 천의 자리까지 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = H.m(n, '을를') + ' 천의 자리까지 나타내면 올림은 $' + vUp + '$, 버림은 $' + vDown + '$, 반올림은 $' + vRound + '$이다.';
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 21 (번호 45, 46 · 4단계) : 올림하여 백의 자리까지 나타내면 주어진 수가 되는 수 고르기
  T.push({
    id: 'w52421',
    name: '올림하여 주어진 수가 되는 수 찾기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const targetH = R.int(15, 85);
      const target = targetH * 100;
      const base = (targetH - 1) * 100;

      const cNum = base + R.int(1, 99);
      const w1 = base;
      const w2 = target + R.int(1, 49);
      const w3 = target + R.int(51, 99);
      const w4 = base - R.int(1, 99);
      const w5 = base - R.int(101, 199);

      const correct = '$' + cNum + '$';
      const wrongs = ['$' + w1 + '$', '$' + w2 + '$', '$' + w3 + '$', '$' + w4 + '$', '$' + w5 + '$'];

      const ch = H.choices(R, correct, wrongs);
      const question = '올림하여 백의 자리까지 나타내면 $' + target + '$' + H.josa(target, '이가') + ' 되는 수를 고르세요.';
      const solution = '올림하여 백의 자리까지 나타내면 $' + target + '$' + H.josa(target, '이가') + ' 되는 자연수는 $' + (base + 1) + '$ 이상 $' + target + '$ 이하인 수이므로 $' + cNum + '$이다.';
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  return {
    unit: 'w524',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w524',e)}}
