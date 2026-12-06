// ---- w317
if(!CALLS['w317']){CALLS['w317']=1;try{
/**
 * drawVertPartial3w317(input) : (세 자리 수)×(한 자리 수)의 세로셈 부분곱 빈칸 도식을 그린다.
 * 필드:
 *   - a: [number, number, number] (세 자리 수의 각 자리 숫자)
 *   - b: number (곱하는 한 자리 수)
 *   - p1: (number|string)[] | string (일의 자리 곱. 문자열이면 빈칸 상자 하나)
 *   - p2: (number|string)[] | string (십의 자리 곱)
 *   - p3: (number|string)[] | string (백의 자리 곱)
 *   - sum: (number|string)[] | string (전체 합)
 * 예시: { "a": [4, 2, 5], "b": 4, "p1": "㉠", "p2": [8, 0], "p3": "㉡", "sum": "㉢" }
 */
function drawVertPartial3w317(input) {
  const a = input.a || [4, 2, 5];
  const b = input.b || 4;
  const rows = [input.p1, input.p2, input.p3, input.sum];
  const W = 220, H = 264;
  const cols = [58, 92, 126, 160];
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const txt = (x, y, s, col = '#1B3A5B', sz = 18) =>
    `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${sz}" font-weight="bold" fill="${col}" text-anchor="middle" dominant-baseline="central">${s}</text>`;
  for (let i = 0; i < 3; i++) svg += txt(cols[i + 1], 28, a[i]);
  svg += txt(cols[0], 62, '×');
  svg += txt(cols[3], 62, b);
  svg += `<line x1="42" y1="82" x2="180" y2="82" stroke="#1B3A5B" stroke-width="2"/>`;
  const yPos = [106, 144, 182, 232];
  for (let r = 0; r < 4; r++) {
    const val = rows[r];
    const y = yPos[r];
    if (r === 3) {
      svg += `<line x1="42" y1="206" x2="180" y2="206" stroke="#1B3A5B" stroke-width="2"/>`;
    }
    if (typeof val === 'string') {
      const span = r === 0 ? 2 : (r === 1 ? 3 : 4);
      const startCol = 4 - span;
      const x1 = cols[startCol] - 18;
      const x2 = cols[3] + 18;
      const bw = x2 - x1;
      svg += `<rect x="${x1}" y="${y - 15}" width="${bw}" height="30" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
      svg += txt(x1 + bw / 2, y, val, '#176E5C', 17);
    } else if (Array.isArray(val)) {
      const offset = 4 - val.length;
      for (let i = 0; i < val.length; i++) {
        if (val[i] !== '' && val[i] !== null && val[i] !== undefined) {
          svg += txt(cols[offset + i], y, val[i]);
        }
      }
    }
  }
  svg += `</svg>`;
  return svg;
}

/**
 * drawVert1x2w317(input) : (한 자리 수)×(두 자리 수)의 세로셈을 그린다.
 * 필드:
 *   - a: number (위쪽 한 자리 수)
 *   - b: [number, number] (아래쪽 두 자리 수의 각 자리 숫자)
 * 예시: { "a": 9, "b": [8, 2] }
 */
function drawVert1x2w317(input) {
  const a = input.a || 9;
  const b = input.b || [8, 2];
  const W = 180, H = 110;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const txt = (x, y, s) =>
    `<text x="${x}" y="${y}" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B" text-anchor="middle" dominant-baseline="central">${s}</text>`;
  svg += txt(128, 30, a);
  svg += txt(56, 66, '×');
  svg += txt(92, 66, b[0]);
  svg += txt(128, 66, b[1]);
  svg += `<line x1="40" y1="90" x2="148" y2="90" stroke="#1B3A5B" stroke-width="2"/>`;
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawVertPartial3w317: function (input) { return drawVertPartial3w317(input); },
  drawVert1x2w317: function (input) { return drawVert1x2w317(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계: 이어 곱하기 화살표 (세 자리 수 × 한 자리 수 × 한 자리 수)
  T.push({
    id: 'w31701',
    name: '이어 곱하기 화살표 도식',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const pairs = [[2, 3], [3, 2], [2, 4], [4, 2], [2, 2], [3, 3]];
      const [m1, m2] = R.pick(pairs);
      const prod = m1 * m2;
      const maxH = Math.floor(9 / prod);
      const h = R.int(1, Math.max(1, maxH));
      const t = R.int(0, 3);
      const o = R.int(2, 9);
      const start = h * 100 + t * 10 + o;
      const v1 = start * m1;
      const v2 = v1 * m2;
      const correct = `㉠ $${v1}$, ㉡ $${v2}$`;
      const wrongs = [
        `㉠ $${v1}$, ㉡ $${start * m2}$`,
        `㉠ $${v1 + 10}$, ㉡ $${(v1 + 10) * m2}$`,
        `㉠ $${start + m1}$, ㉡ $${(start + m1) * m2}$`,
        `㉠ $${v1}$, ㉡ $${v2 + 100}$`,
        `㉠ $${v1 - 10}$, ㉡ $${v2 - 10}$`,
        `㉠ $${start * m2}$, ㉡ $${v2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivFlowMatchE71H',
          input: {
            mode: 'arcFlow',
            start: start,
            steps: [
              { op: `× ${m1}`, val: '㉠' },
              { op: `× ${m2}`, val: '㉡' }
            ]
          }
        },
        choices,
        answer,
        solution: `$${start} \\times ${m1} = ${v1}$이므로 ㉠은 $${v1}$이고, $${v1} \\times ${m2} = ${v2}$이므로 ㉡은 $${v2}$이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 4단계: (세 자리 수)×(한 자리 수) 문장제
  T.push({
    id: 'w31702',
    name: '(세 자리 수)×(한 자리 수) 실생활 문제',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const items = [
        { item: '귤', box: '상자', unit: '개' },
        { item: '사과', box: '상자', unit: '개' },
        { item: '수학 문제집', box: '권', unit: '쪽' },
        { item: '동화책', box: '권', unit: '쪽' },
        { item: '색종이', box: '묶음', unit: '장' },
        { item: '구슬', box: '봉지', unit: '개' },
        { item: '사탕', box: '봉지', unit: '개' }
      ];
      const sc = R.pick(items);
      const a = R.int(11, 24) * 10 + R.pick([0, 2, 4, 5, 6, 8]);
      const b = R.int(3, 7);
      const ans = a * b;
      let question;
      if (sc.box === '권') {
        question = `${sc.item} 한 ${sc.box}의 쪽수는 $${a}$${sc.unit}입니다. 같은 ${sc.item} $${b}$${sc.box}의 전체 쪽수는 몇 ${sc.unit}인지 구하세요.`;
      } else {
        question = `${sc.item}${H.josa(sc.item, '이가')} 한 ${sc.box}에 $${a}$${sc.unit}씩 들어 있습니다. $${b}$${sc.box}에는 모두 몇 ${sc.unit}의 ${sc.item}${H.josa(sc.item, '이가')} 들어 있는지 구하세요.`;
      }
      return {
        question,
        answer: ans,
        solution: `(${sc.item}${sc.box === '권' ? '의 전체 쪽수' : '의 전체 수'}) $= ${a} \\times ${b} = ${ans}$(${sc.unit})이다.`
      };
    }
  });

  // 묶음 3 (번호 5, 6) - 4단계: (세 자리 수)×(한 자리 수) 세로셈 부분곱 빈칸
  T.push({
    id: 'w31703',
    name: '(세 자리 수)×(한 자리 수) 세로셈 부분곱 빈칸',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const h = R.int(3, 6);
      const t = R.int(2, 8);
      const o = R.int(2, 9);
      const b = R.int(2, 4);
      const numA = h * 100 + t * 10 + o;
      const v1 = o * b;
      const v2 = t * 10 * b;
      const v3 = h * 100 * b;
      const vSum = numA * b;
      const p2Arr = String(v2).split('').map(Number);
      const correct = `㉠ $${v1}$, ㉡ $${v3}$, ㉢ $${vSum}$`;
      const wrongs = [
        `㉠ $${v1}$, ㉡ $${h * b}$, ㉢ $${v1 + v2 + h * b}$`,
        `㉠ $${v1}$, ㉡ $${h * 10 * b}$, ㉢ $${vSum}$`,
        `㉠ $${v1 + 10}$, ㉡ $${v3}$, ㉢ $${vSum + 10}$`,
        `㉠ $${v1}$, ㉡ $${v3}$, ㉢ $${vSum - v2}$`,
        `㉠ $${o + b}$, ㉡ $${v3}$, ㉢ $${vSum}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertPartial3w317',
          input: {
            a: [h, t, o],
            b: b,
            p1: '㉠',
            p2: p2Arr,
            p3: '㉡',
            sum: '㉢'
          }
        },
        choices,
        answer,
        solution: `㉠은 $${o} \\times ${b} = ${v1}$, ㉡은 $${h * 100} \\times ${b} = ${v3}$이고, ㉢은 $${v1} + ${v2} + ${v3} = ${vSum}$이다.`
      };
    }
  });

  // 묶음 4 (번호 7, 8) - 1단계: (세 자리 수)×(한 자리 수) 가로셈
  T.push({
    id: 'w31704',
    name: '(세 자리 수)×(한 자리 수) 가로셈',
    pages: [7, 8],
    level: 1,
    gen(R) {
      const h = R.int(2, 8);
      const t = R.int(0, 8);
      const o = R.int(2, 9);
      const a = h * 100 + t * 10 + o;
      const b = R.int(3, 8);
      const ans = a * b;
      return {
        question: `다음을 계산하세요.\n$${a} \\times ${b} =$ □`,
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 5 (번호 9) - 1단계: (세 자리 수)×(한 자리 수) 세로셈
  T.push({
    id: 'w31705',
    name: '(세 자리 수)×(한 자리 수) 세로셈',
    pages: [9],
    level: 1,
    gen(R) {
      const h = R.int(2, 7);
      const t = R.int(2, 8);
      const o = R.int(3, 9);
      const a = h * 100 + t * 10 + o;
      const b = R.int(3, 8);
      const ans = a * b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMul3VertE84H',
          input: { mode: 'single', a: [h, t, o], b: b }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 6 (번호 10, 11) - 3단계: 곱이 가장 큰 것 고르기
  T.push({
    id: 'w31706',
    name: '(세 자리 수)×(한 자리 수) 곱이 가장 큰 식 고르기',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const pool = [];
      const seenVal = new Set();
      while (pool.length < 5) {
        const a = R.int(180, 790);
        const b = R.int(2, 9);
        const v = a * b;
        if (v >= 1200 && v <= 2600 && !seenVal.has(v)) {
          seenVal.add(v);
          pool.push({ a, b, v, expr: `$${a} \\times ${b}$` });
        }
      }
      pool.sort((x, y) => y.v - x.v);
      const correct = pool[0].expr;
      const wrongs = pool.slice(1).map(x => x.expr);
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solParts = choices.map((c, idx) => {
        const item = pool.find(p => p.expr === c);
        return `${['①', '②', '③', '④', '⑤'][idx]} $${item.a} \\times ${item.b} = ${item.v}$`;
      });
      return {
        question: '다음 중 곱이 가장 큰 것을 고르세요.',
        choices,
        answer,
        solution: `${solParts.join(', ')}이므로 곱이 가장 큰 것은 ${['①', '②', '③', '④', '⑤'][answer - 1]}이다.`
      };
    }
  });

  // 묶음 7, 11, 12 (번호 12, 23, 24, 25) - 2단계: (몇십)×(몇십) 세로셈
  T.push({
    id: 'w31707',
    name: '(몇십)×(몇십) 세로셈',
    pages: [12, 23, 24, 25],
    level: 2,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const ans = a * b * 100;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE87H',
          input: { mode: 'single', a: [a, 0], b: [b, 0] }
        },
        answer: ans,
        solution: `$${a * 10} \\times ${b * 10} = ${ans}$이다.`
      };
    }
  });

  // 묶음 8 (번호 13, 14), 묶음 10 (번호 22) - 2단계: (두 자리 수)×(몇십) 가로셈
  T.push({
    id: 'w31708',
    name: '(두 자리 수)×(몇십) 가로셈',
    pages: [13, 14, 22],
    level: 2,
    gen(R) {
      const a = R.int(2, 9) * 10 + R.pick([0, 2, 3, 4, 5, 6, 7, 8]);
      const b = R.int(2, 9) * 10;
      const ans = a * b;
      return {
        question: `다음을 계산하세요.\n$${a} \\times ${b} =$ □`,
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 8 (번호 15, 16, 17) - 2단계: (두 자리 수)×(두 자리 수) 가로셈
  T.push({
    id: 'w31709',
    name: '(두 자리 수)×(두 자리 수) 가로셈',
    pages: [15, 16, 17],
    level: 2,
    gen(R) {
      const a = R.int(12, 69);
      const b = R.int(12, 45);
      const ans = a * b;
      return {
        question: `다음을 계산하세요.\n$${a} \\times ${b} =$ □`,
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 9 (번호 18, 19, 20, 21) - 2단계: (몇십몇)×(몇십) 세로셈
  T.push({
    id: 'w31710',
    name: '(몇십몇)×(몇십) 세로셈',
    pages: [18, 19, 20, 21],
    level: 2,
    gen(R) {
      const a1 = R.int(2, 9);
      const a2 = R.int(2, 9);
      const b1 = R.int(2, 8);
      const a = a1 * 10 + a2;
      const b = b1 * 10;
      const ans = a * b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE93H',
          input: { mode: 'single', a: [a1, a2], b: [b1, 0] }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 13 (번호 26, 27) - 4단계: 주어진 식과 곱이 같은 식 고르기
  T.push({
    id: 'w31711',
    name: '곱이 같은 곱셈식 고르기',
    pages: [26, 27],
    level: 4,
    gen(R) {
      const sets = [
        { q: [32, 60], same: [[24, 80], [48, 40], [64, 30]], diff: [[23, 90], [16, 80], [64, 20], [36, 50], [28, 70]] },
        { q: [24, 60], same: [[18, 80], [36, 40], [48, 30]], diff: [[26, 50], [16, 70], [48, 20], [32, 40], [22, 70]] },
        { q: [36, 40], same: [[24, 60], [18, 80], [48, 30]], diff: [[34, 40], [28, 50], [72, 30], [16, 80], [42, 30]] },
        { q: [45, 40], same: [[30, 60], [20, 90], [60, 30]], diff: [[35, 50], [25, 70], [45, 30], [36, 40], [24, 80]] },
        { q: [28, 60], same: [[21, 80], [42, 40], [56, 30]], diff: [[24, 60], [32, 50], [14, 80], [56, 20], [38, 40]] },
        { q: [42, 40], same: [[24, 70], [56, 30], [21, 80]], diff: [[42, 30], [46, 40], [28, 50], [64, 30], [32, 60]] },
        { q: [16, 90], same: [[24, 60], [36, 40], [18, 80]], diff: [[16, 80], [26, 50], [32, 40], [28, 60], [48, 20]] }
      ];
      const s = R.pick(sets);
      const targetProd = s.q[0] * s.q[1];
      const ansPair = R.pick(s.same);
      const correct = `$${ansPair[0]} \\times ${ansPair[1]}$`;
      const wrongs = s.diff.filter((p, i) => s.diff.findIndex(x => x[0] * x[1] === p[0] * p[1]) === i).map(p => `$${p[0]} \\times ${p[1]}$`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${s.q[0]} \\times ${s.q[1]}$${H.josa(s.q[1], '과와')} 곱이 같은 것을 고르세요.`,
        choices,
        answer,
        solution: `$${s.q[0]} \\times ${s.q[1]} = ${targetProd}$이고, $${ansPair[0]} \\times ${ansPair[1]} = ${targetProd}$이므로 곱이 같다.`
      };
    }
  });

  // 묶음 14 (번호 28, 29) - 3단계: 곱의 크기가 나머지 넷과 다른 하나 고르기
  T.push({
    id: 'w31712',
    name: '곱이 다른 하나 고르기',
    pages: [28, 29],
    level: 3,
    gen(R) {
      const sets = [
        { prod: 1500, same: [[375, 4], [25, 60], [30, 50], [75, 20], [500, 3]], diff: [[45, 40], [35, 40], [25, 50], [65, 20], [45, 30]] },
        { prod: 1200, same: [[300, 4], [24, 50], [30, 40], [60, 20], [15, 80]], diff: [[35, 40], [25, 60], [45, 30], [16, 80], [24, 60]] },
        { prod: 1800, same: [[450, 4], [30, 60], [45, 40], [90, 20], [36, 50]], diff: [[35, 50], [25, 60], [45, 30], [36, 40], [60, 40]] },
        { prod: 2400, same: [[600, 4], [40, 60], [30, 80], [48, 50], [80, 30]], diff: [[45, 50], [36, 60], [48, 40], [35, 80], [60, 30]] },
        { prod: 1600, same: [[400, 4], [32, 50], [40, 40], [80, 20], [20, 80]], diff: [[36, 50], [45, 40], [32, 60], [25, 60], [50, 30]] }
      ];
      const s = R.pick(sets);
      const pickedSame = R.sample(s.same, 4);
      const pickedDiff = R.pick(s.diff);
      const correct = `$${pickedDiff[0]} \\times ${pickedDiff[1]}$`;
      const wrongs = pickedSame.map(p => `$${p[0]} \\times ${p[1]}$`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 곱셈의 결과가 다른 하나를 고르세요.',
        choices,
        answer,
        solution: `$${pickedDiff[0]} \\times ${pickedDiff[1]} = ${pickedDiff[0] * pickedDiff[1]}$이고, 나머지 넷의 곱은 모두 $${s.prod}$이다.`
      };
    }
  });

  // 묶음 15 (번호 30, 31) - 4단계: 계산 결과가 큰 것부터 차례로 나열하기
  T.push({
    id: 'w31713',
    name: '세 식의 계산 결과 크기 비교',
    pages: [30, 31],
    level: 4,
    gen(R) {
      let a1, a2, b1, b2, c1, c2, vA, vB, vC;
      while (true) {
        a1 = R.int(2, 5) * 10;
        a2 = R.int(3, 7);
        vA = a1 * a2 * 10;
        b1 = R.int(14, 34);
        b2 = R.int(4, 8) * 10;
        vB = b1 * b2;
        c1 = R.int(35, 75);
        c2 = R.int(2, 4) * 10;
        vC = c1 * c2;
        if (vA !== vB && vB !== vC && vA !== vC) break;
      }
      const items = [
        { k: '가', v: vA },
        { k: '나', v: vB },
        { k: '다', v: vC }
      ];
      items.sort((x, y) => y.v - x.v);
      const correct = `${items[0].k}, ${items[1].k}, ${items[2].k}`;
      const perms = [
        '가, 나, 다', '가, 다, 나', '나, 가, 다',
        '나, 다, 가', '다, 가, 나', '다, 나, 가'
      ].filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, perms);
      return {
        question: '계산 결과가 큰 것부터 차례로 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawTextBoxE54H',
          input: {
            mode: 'list',
            lines: [
              `가. ${a1} × (${a2}의 10배)`,
              `나. ${b1}의 ${b2}배`,
              `다. ${c1} × ${c2}`
            ]
          }
        },
        choices,
        answer,
        solution: `가: $${a1} \\times ${a2 * 10} = ${vA}$, 나: $${b1} \\times ${b2} = ${vB}$, 다: $${c1} \\times ${c2} = ${vC}$이므로 큰 것부터 차례로 나열하면 ${correct}이다.`
      };
    }
  });

  // 묶음 16 (번호 32, 33, 34, 35) - 4단계: (두 자리 수)×(몇십) 문장제
  T.push({
    id: 'w31714',
    name: '(두 자리 수)×(몇십) 실생활 문제',
    pages: [32, 33, 34, 35],
    level: 4,
    gen(R) {
      const names = ['효근', '지민', '서연', '민준', '현우', '수아'];
      const name = R.pick(names);
      const nm = name + (H.josa(name, '은는') === '은' ? '이' : '');
      const type = R.int(1, 3);
      if (type === 1) {
        const coin = R.pick([50, 100]);
        const cnt = R.int(16, 48);
        const ans = coin * cnt;
        return {
          question: `${nm}는 $${coin}$원짜리 동전 $${cnt}$개를 모았습니다. ${nm}가 모은 돈은 모두 얼마인지 구하세요.`,
          answer: ans,
          solution: `($${coin}$원짜리 동전 $${cnt}$개의 금액) $= ${coin} \\times ${cnt} = ${ans}$(원)이다.`
        };
      } else if (type === 2) {
        const perRow = R.int(16, 38);
        const rows = R.int(2, 5) * 10;
        const ans = perRow * rows;
        return {
          question: `운동장에 학생들이 $${perRow}$명씩 $${rows}$줄로 서 있습니다. 운동장에 서 있는 학생은 모두 몇 명인지 구하세요.`,
          answer: ans,
          solution: `(전체 학생 수) $= ${perRow} \\times ${rows} = ${ans}$(명)이다.`
        };
      } else {
        const len = R.int(35, 88);
        const count = R.int(2, 5) * 10;
        const ans = len * count;
        return {
          question: `길이가 $${len}\\text{ cm}$인 똑같은 색 테이프 $${count}$장을 겹치지 않게 길게 한 줄로 이어 붙였습니다. 이어 붙인 색 테이프의 전체 길이는 몇 $\\text{cm}$인지 구하세요.`,
          answer: ans,
          solution: `(색 테이프의 전체 길이) $= ${len} \\times ${count} = ${ans}(\\text{cm})$이다.`
        };
      }
    }
  });

  // 묶음 17 (번호 36, 37) - 4단계: 한 달 동안의 곱셈 문장제
  T.push({
    id: 'w31715',
    name: '한 달 동안의 총량 구하기',
    pages: [36, 37],
    level: 4,
    gen(R) {
      const names = ['명수', '경진', '지우', '하은', '도윤', '서준'];
      const name = R.pick(names);
      const nm = name + (H.josa(name, '은는') === '은' ? '이' : '');
      const months = [
        { m: 4, d: 30 },
        { m: 6, d: 30 },
        { m: 9, d: 30 },
        { m: 11, d: 30 }
      ];
      const mo = R.pick(months);
      const daily = R.int(15, 45);
      const ans = daily * mo.d;
      const tasks = [
        { q: `${nm}는 수학 문제를 하루에 $${daily}$개씩 풀려고 합니다. ${nm}가 $${mo.m}$월 한 달 동안 풀 수 있는 수학 문제는 모두 몇 개인지 구하세요.`, unit: '개' },
        { q: `${nm}는 매일 윗몸일으키기를 $${daily}$번씩 합니다. ${nm}가 $${mo.m}$월 한 달 동안 윗몸일으키기를 모두 몇 번 하는지 구하세요.`, unit: '번' },
        { q: `${nm}는 매일 줄넘기를 $${daily}$번씩 합니다. ${nm}가 $${mo.m}$월 한 달 동안 줄넘기를 모두 몇 번 하는지 구하세요.`, unit: '번' },
        { q: `${nm}는 동화책을 하루에 $${daily}$쪽씩 읽습니다. ${nm}가 $${mo.m}$월 한 달 동안 읽는 동화책은 모두 몇 쪽인지 구하세요.`, unit: '쪽' }
      ];
      const t = R.pick(tasks);
      return {
        question: t.q,
        answer: ans,
        solution: `$${mo.m}$월은 $${mo.d}$일까지 있으므로 $${daily} \\times ${mo.d} = ${ans}$(${t.unit})이다.`
      };
    }
  });

  // 묶음 18 (번호 38, 39) - 4단계: (몇십)×(몇십) 빈칸 구하기
  T.push({
    id: 'w31716',
    name: '(몇십)×(몇십) 곱셈식에서 빈칸 구하기',
    pages: [38, 39],
    level: 4,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const prod = a * b * 100;
      const subType = R.int(1, 2);
      if (subType === 1) {
        const ans = b * 10;
        return {
          question: '□ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawDivBoxE94H',
            input: {
              mode: 'eqBox',
              boxed: true,
              lines: [`${a * 10} × [□] = ${prod}`]
            }
          },
          answer: ans,
          solution: `$${a * 10} \\times ${ans} = ${prod}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
        };
      } else {
        const ans = b;
        return {
          question: '□ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawDivBoxE94H',
            input: {
              mode: 'eqBox',
              boxed: true,
              lines: [`${a * 10} × [□]0 = ${prod}`]
            }
          },
          answer: ans,
          solution: `$${a * 10} \\times ${b * 10} = ${prod}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
        };
      }
    }
  });

  // 묶음 19 (번호 40, 41, 42, 43, 44, 45, 46) - 1단계: (한 자리 수)×(두 자리 수) 세로셈
  T.push({
    id: 'w31717',
    name: '(한 자리 수)×(두 자리 수) 세로셈',
    pages: [40, 41, 42, 43, 44, 45, 46],
    level: 1,
    gen(R) {
      const a = R.int(3, 9);
      const b1 = R.int(2, 8);
      const b2 = R.int(2, 9);
      const b = b1 * 10 + b2;
      const ans = a * b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVert1x2w317',
          input: { a: a, b: [b1, b2] }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 20, 21 (번호 47, 48, 49, 50, 51, 52) - 1단계: (한 자리 수)×(두 자리 수) 가로셈
  T.push({
    id: 'w31718',
    name: '(한 자리 수)×(두 자리 수) 가로셈',
    pages: [47, 48, 49, 50, 51, 52],
    level: 1,
    gen(R) {
      const a = R.int(3, 9);
      const b = R.int(21, 89);
      const ans = a * b;
      return {
        question: `다음을 계산하세요.\n$${a} \\times ${b} =$ □`,
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 22 (번호 53, 54) - 1단계: (한 자리 수)×(두 자리 수) 화살표 연산
  T.push({
    id: 'w31719',
    name: '(한 자리 수)×(두 자리 수) 화살표 도식',
    pages: [53, 54],
    level: 1,
    gen(R) {
      const a = R.int(3, 9);
      const b = R.int(23, 79);
      const ans = a * b;
      const colors = ['분홍', '초록', '파랑', '노랑'];
      return {
        question: '빈칸 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMul2DiagE88H',
          input: {
            mode: 'arcFlow',
            start: a,
            op: `× ${b}`,
            blank: '□',
            color: R.pick(colors)
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 23 (번호 55, 56) - 4단계: 가장 작은 수와 가장 큰 수의 곱
  T.push({
    id: 'w31720',
    name: '가장 작은 수와 가장 큰 수의 곱 구하기',
    pages: [55, 56],
    level: 4,
    gen(R) {
      const small = R.int(4, 9);
      const mids = R.sample([17, 19, 24, 26, 32, 38, 41, 45, 52, 54], 2);
      const big = R.int(61, 89);
      const nums = R.shuffle([small, mids[0], mids[1], big]);
      const ans = small * big;
      return {
        question: '다음 수 중에서 가장 작은 수와 가장 큰 수의 곱을 구하세요.',
        figure: {
          tool: 'drawBoxDiagramE35H',
          input: {
            mode: 'numListBox',
            numbers: nums
          }
        },
        answer: ans,
        solution: `가장 작은 수는 $${small}$이고 가장 큰 수는 $${big}$이므로 두 수의 곱은 $${small} \\times ${big} = ${ans}$이다.`
      };
    }
  });

  // 묶음 24, 25 (번호 57, 58, 59, 60, 61) - 2단계: (두 자리 수)×(두 자리 수) 세로셈
  T.push({
    id: 'w31721',
    name: '(두 자리 수)×(두 자리 수) 세로셈',
    pages: [57, 58, 59, 60, 61],
    level: 2,
    gen(R) {
      const a1 = R.int(1, 4);
      const a2 = R.int(1, 7);
      const b1 = R.int(1, 3);
      const b2 = R.int(1, 7);
      const a = a1 * 10 + a2;
      const b = b1 * 10 + b2;
      const ans = a * b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE87H',
          input: { mode: 'single', a: [a1, a2], b: [b1, b2] }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 26, 27, 28 (번호 62, 63, 64, 65) - 2단계: (두 자리 수)×(두 자리 수) 상자 안의 가로식
  T.push({
    id: 'w31722',
    name: '(두 자리 수)×(두 자리 수) 식 상자 계산',
    pages: [62, 63, 64, 65],
    level: 2,
    gen(R) {
      const a = R.int(21, 64);
      const b = R.int(12, 27);
      const ans = a * b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulDiagramE87H',
          input: {
            mode: 'eqBox',
            boxed: true,
            rounded: true,
            lines: [`${a} × ${b}`]
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  return {
    unit: 'w317',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w317',e)}}
