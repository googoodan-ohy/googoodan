// ---- w318
if(!CALLS['w318']){CALLS['w318']=1;try{
/**
 * drawWordCodew318(input) : <보기>에 수와 글자가 적힌 카드 4장을 보여 주고, 아래에 두 곱셈식과 빈칸을 그린다.
 * 필드:
 *   cards: { num: number, ch: string }[] (길이 4)
 *   eq1: string, eq2: string
 *   b1: string, b2: string (빈칸 기호, 예: '㉠', '㉡')
 * 예시: { cards: [{num:287,ch:'학'},{num:234,ch:'수'},{num:254,ch:'교'},{num:247,ch:'박'}], eq1: '3 × 78', eq2: '7 × 41', b1: '㉠', b2: '㉡' }
 */
function drawWordCodew318(input) {
  const cards = input.cards || [];
  const eq1 = input.eq1 || '';
  const eq2 = input.eq2 || '';
  const b1 = input.b1 || '㉠';
  const b2 = input.b2 || '㉡';
  const W = 280, H = 260;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="40" y="12" width="200" height="145" rx="6" fill="none" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<text x="54" y="34" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">&lt;보기&gt;</text>`;
  const pos = [
    { x: 58, y: 44 },
    { x: 148, y: 44 },
    { x: 58, y: 100 },
    { x: 148, y: 100 }
  ];
  for (let i = 0; i < 4; i++) {
    const c = cards[i] || { num: '', ch: '' };
    const p = pos[i];
    s += `<rect x="${p.x}" y="${p.y}" width="74" height="46" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${p.x + 37}" y="${p.y + 19}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${c.num}</text>`;
    s += `<text x="${p.x + 37}" y="${p.y + 39}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${c.ch}</text>`;
  }
  const bx = [58, 148];
  const eqs = [eq1, eq2];
  const bs = [b1, b2];
  for (let i = 0; i < 2; i++) {
    const x = bx[i];
    s += `<rect x="${x}" y="170" width="74" height="36" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${x + 37}" y="194" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${eqs[i]}</text>`;
    s += `<rect x="${x}" y="206" width="74" height="40" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${x + 37}" y="232" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A">${bs[i]}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawWordCodew318: drawWordCodew318
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2, 3, 4) - 3단계: 두 자리 수 × 두 자리 수 계산 결과 짝 짓기
  T.push({
    id: 'w31801',
    name: '두 자리 수의 곱셈 결과 짝 짓기',
    pages: [1, 2, 3, 4],
    level: 3,
    gen(R) {
      let a1, b1, a2, b2, p1, p2;
      while (true) {
        a1 = R.int(12, 69);
        b1 = R.int(12, 59);
        a2 = R.int(12, 69);
        b2 = R.int(12, 59);
        if (a1 % 10 === 0 || b1 % 10 === 0 || a2 % 10 === 0 || b2 % 10 === 0) continue;
        p1 = a1 * b1;
        p2 = a2 * b2;
        if (p1 !== p2 && p1 >= 150 && p2 >= 150) break;
      }
      const correct = `㉠ $${p1}$, ㉡ $${p2}$`;
      const wrongs = [
        `㉠ $${p2}$, ㉡ $${p1}$`,
        `㉠ $${p1 + 10}$, ㉡ $${p2}$`,
        `㉠ $${p1}$, ㉡ $${p2 + 10}$`,
        `㉠ $${p1 - 10}$, ㉡ $${p2 - 10}$`,
        `㉠ $${p1 + a1}$, ㉡ $${p2 + a2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE87H',
          input: {
            mode: 'eqBox',
            boxed: true,
            lines: [`(1) ${a1} × ${b1} = [㉠]`, `(2) ${a2} × ${b2} = [㉡]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\times ${b1} = ${p1}$이고, $${a2} \\times ${b2} = ${p2}$이다.`
      };
    }
  });

  // 묶음 2 (번호 5, 6) - 4단계: 잘못된 부분곱 세로셈 바르게 계산하기
  T.push({
    id: 'w31802',
    name: '잘못된 세로셈 바르게 계산하기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const a1 = R.int(2, 8), a0 = R.int(1, 9);
      const b1 = R.int(1, 4), b0 = R.int(2, 8);
      const a = a1 * 10 + a0;
      const b = b1 * 10 + b0;
      const p1 = a * b0;
      const p2 = a * b1;
      const wrongSum = p1 + p2;
      const ans = a * b;
      return {
        question: '다음에서 잘못된 부분을 찾아 바르게 계산한 값을 쓰세요.',
        figure: {
          tool: 'drawMul2VertE88H',
          input: {
            mode: 'wrongPartial',
            a: a,
            b: b,
            p1: p1,
            p2: p2,
            wrongSum: wrongSum
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b1 * 10} = ${p2 * 10}$이므로 자리에 맞추어 더하면 $${p1} + ${p2 * 10} = ${ans}$이다.`
      };
    }
  });

  // 묶음 3, 5, 6, 14(가로셈) (번호 7, 11, 12, 32) - 2단계: (몇십몇)×(몇십몇) 가로셈
  T.push({
    id: 'w31803',
    name: '(몇십몇)×(몇십몇) 가로셈',
    pages: [7, 11, 12, 32],
    level: 2,
    gen(R) {
      let a, b;
      while (true) {
        a = R.int(14, 79);
        b = R.int(13, 69);
        if (a % 10 !== 0 && b % 10 !== 0) break;
      }
      const ans = a * b;
      return {
        question: '계산해 보세요.',
        figure: {
          tool: 'drawMulDiagramE87H',
          input: {
            mode: 'eqBox',
            boxed: true,
            lines: [`${a} × ${b} = [□]`]
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 4 (번호 8, 9, 10) - 2단계: 두 자리 수의 곱셈 두 식 계산하기
  T.push({
    id: 'w31804',
    name: '두 자리 수의 곱셈 두 개 계산하기 (2단계)',
    pages: [8, 9, 10],
    level: 2,
    gen(R) {
      let a1, b1, a2, b2;
      while (true) {
        a1 = R.int(13, 68);
        b1 = R.int(23, 84);
        a2 = R.int(14, 69);
        b2 = R.int(24, 86);
        if (a1 % 10 !== 0 && b1 % 10 !== 0 && a2 % 10 !== 0 && b2 % 10 !== 0 && a1 !== a2) break;
      }
      const p1 = a1 * b1;
      const p2 = a2 * b2;
      const correct = `㉠ $${p1}$, ㉡ $${p2}$`;
      const wrongs = [
        `㉠ $${p2}$, ㉡ $${p1}$`,
        `㉠ $${p1 + 100}$, ㉡ $${p2}$`,
        `㉠ $${p1}$, ㉡ $${p2 + 100}$`,
        `㉠ $${p1 - 10}$, ㉡ $${p2 + 10}$`,
        `㉠ $${a1 * (b1 % 10) + a1 * Math.floor(b1 / 10)}$, ㉡ $${p2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE87H',
          input: {
            mode: 'eqBox',
            boxed: true,
            lines: [`(1) ${a1} × ${b1} = [㉠]`, `(2) ${a2} × ${b2} = [㉡]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\times ${b1} = ${p1}$이고, $${a2} \\times ${b2} = ${p2}$이다.`
      };
    }
  });

  // 묶음 7-A (번호 13, 14) - 2단계: 연산 기계에서 (몇십몇)×(몇십몇)
  T.push({
    id: 'w31805',
    name: '연산 상자에서 두 자리 수의 곱셈',
    pages: [13, 14],
    level: 2,
    gen(R) {
      let a, b;
      while (true) {
        a = R.int(21, 79);
        b = R.int(23, 89);
        if (a % 10 !== 0 && b % 10 !== 0) break;
      }
      const ans = a * b;
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE86H',
          input: {
            mode: 'machine',
            inp: a,
            op: `× ${b}`,
            out: '□'
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 7-B (번호 15, 16) - 2단계: 화살표 도식에서 (몇십)×(몇십)
  T.push({
    id: 'w31806',
    name: '화살표 도식에서 (몇십)×(몇십)',
    pages: [15, 16],
    level: 2,
    gen(R) {
      const a = R.int(2, 9) * 10;
      const b = R.int(2, 9) * 10;
      const ans = a * b;
      const color = R.pick(['분홍', '초록', '파랑', '노랑']);
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMul2DiagE88H',
          input: {
            mode: 'arcFlow',
            start: a,
            op: `× ${b}`,
            blank: '□',
            color: color
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 8 (번호 17, 18) - 3단계: 두 곱셈식의 크기 비교 (3단계)
  T.push({
    id: 'w31807',
    name: '두 자리 수의 곱의 크기 비교 (3단계)',
    pages: [17, 18],
    level: 3,
    gen(R) {
      let a1, b1, a2, b2, p1, p2;
      while (true) {
        const useTens = R.int(0, 1) === 0;
        a1 = useTens ? R.int(2, 9) * 10 : R.int(23, 89);
        b1 = useTens ? R.int(3, 9) * 10 : R.int(23, 79);
        a2 = R.int(32, 88);
        b2 = R.int(32, 78);
        if (a2 % 10 === 0 || b2 % 10 === 0) continue;
        p1 = a1 * b1;
        p2 = a2 * b2;
        if (p1 !== p2 && Math.abs(p1 - p2) < 900) break;
      }
      const op = p1 > p2 ? '>' : '<';
      const wOp = p1 > p2 ? '<' : '>';
      const correct = `$${a1} \\times ${b1} ${op} ${a2} \\times ${b2}$`;
      const wrongs = [
        `$${a1} \\times ${b1} ${wOp} ${a2} \\times ${b2}$`,
        `$${a1} \\times ${b1} = ${a2} \\times ${b2}$`,
        `$${a1} \\times ${b1} = ${p2}$`,
        `$${a2} \\times ${b2} = ${p1}$`,
        `$${a1} \\times ${b1} ${wOp} ${p1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecimalBoxE84H',
          input: {
            mode: 'compareCircle',
            left: `${a1} × ${b1}`,
            right: `${a2} × ${b2}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\times ${b1} = ${p1}$, $${a2} \\times ${b2} = ${p2}$이므로 $${a1} \\times ${b1} ${op} ${a2} \\times ${b2}$이다.`
      };
    }
  });

  // 묶음 9 (번호 19, 20) - 4단계: 10과 1의 개수로 나타낸 두 수의 곱
  T.push({
    id: 'w31808',
    name: '10과 1의 개수로 나타낸 두 수의 곱',
    pages: [19, 20],
    level: 4,
    gen(R) {
      const t1 = R.int(2, 8);
      const o1 = R.int(2, 9);
      const t2 = R.int(2, 7);
      const o2 = R.int(11, 28);
      if (o2 % 10 === 0) return this.gen(R);
      const n1 = t1 * 10 + o1;
      const n2 = t2 * 10 + o2;
      const ans = n1 * n2;
      return {
        question: '㉠과 ㉡의 곱을 구하세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: {
            lines: [
              `㉠ 10이 ${t1}개, 1이 ${o1}개인 수`,
              `㉡ 10이 ${t2}개, 1이 ${o2}개인 수`
            ]
          }
        },
        answer: ans,
        solution: `㉠은 $${n1}$이고 ㉡은 $${n2}$이므로 두 수의 곱은 $${n1} \\times ${n2} = ${ans}$이다.`
      };
    }
  });

  // 묶음 10 (번호 21, 22, 23, 24, 25, 26) - 4단계: 최대 정원 안내판 문장제
  T.push({
    id: 'w31809',
    name: '탈것의 최대 정원 구하기',
    pages: [21, 22, 23, 24, 25, 26],
    level: 4,
    gen(R) {
      const vehicle = R.pick([
        { name: '케이블카', title: '케 이 블 카', unit: '대' },
        { name: '승강기', title: '승 강 기', unit: '대' },
        { name: '보트', title: '보 트', unit: '대' },
        { name: '관람차', title: '관 람 차', unit: '대' }
      ]);
      const cap = R.int(14, 28);
      let cnt = R.int(35, 78);
      if (cnt % 10 === 0) cnt += 3;
      const ans = cap * cnt;
      return {
        question: `${vehicle.name}에는 안전을 위하여 한 ${vehicle.unit}에 탈 수 있는 최대 정원이 다음과 같이 표시되어 있습니다. ${vehicle.name} $${cnt}$${vehicle.unit}에 탈 수 있는 최대 정원은 모두 몇 명인지 구하세요.`,
        figure: {
          tool: 'drawMulSceneE87H',
          input: {
            mode: 'signboard',
            title: vehicle.title,
            text: `최대 정원 ${cap}명`
          }
        },
        answer: ans,
        solution: `(최대 정원) $= ${cap} \\times ${cnt} = ${ans}$(명)이다.`
      };
    }
  });

  // 묶음 11 (번호 27, 28) - 3단계: 몇십을 곱하는 단계별 계산 원리
  T.push({
    id: 'w31810',
    name: '(몇십몇)×(몇십)의 단계별 계산',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const a = R.int(12, 79);
      if (a % 10 === 0) return this.gen(R);
      const bDigit = R.int(2, 9);
      const b = bDigit * 10;
      const mid = a * bDigit;
      const prod = a * b;
      const style = R.int(0, 1);
      let lines, v1, v2, v3, wrongs;
      if (style === 0) {
        // 15 × 30 = 15 × [㉠] × 10 = [㉡] × 10 = [㉢]
        v1 = bDigit; v2 = mid; v3 = prod;
        lines = [
          `${a} × ${b} = ${a} × [㉠] × 10`,
          `= [㉡] × 10 = [㉢]`
        ];
        wrongs = [
          `㉠ $${b}$, ㉡ $${mid}$, ㉢ $${prod}$`,
          `㉠ $${bDigit}$, ㉡ $${a * 10}$, ㉢ $${prod}$`,
          `㉠ $${bDigit}$, ㉡ $${mid}$, ㉢ $${mid}$`,
          `㉠ $${10}$, ㉡ $${mid}$, ㉢ $${prod}$`,
          `㉠ $${bDigit}$, ㉡ $${mid + a}$, ㉢ $${(mid + a) * 10}$`
        ];
      } else {
        // 73 × 20 = 73 × 2 × [㉠] = 146 × [㉡] = [㉢]
        v1 = 10; v2 = 10; v3 = prod;
        lines = [
          `${a} × ${b} = ${a} × ${bDigit} × [㉠]`,
          `= ${mid} × [㉡]`,
          `= [㉢]`
        ];
        wrongs = [
          `㉠ $${bDigit}$, ㉡ $${10}$, ㉢ $${prod}$`,
          `㉠ $${10}$, ㉡ $${bDigit}$, ㉢ $${prod}$`,
          `㉠ $${10}$, ㉡ $${10}$, ㉢ $${mid}$`,
          `㉠ $${b}$, ㉡ $${b}$, ㉢ $${prod}$`,
          `㉠ $${10}$, ㉡ $${10}$, ㉢ $${prod + 100}$`
        ];
      }
      const correct = `㉠ $${v1}$, ㉡ $${v2}$, ㉢ $${v3}$`;
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE86H',
          input: {
            mode: 'eqSteps',
            boxed: true,
            lines: lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = ${a} \\times ${bDigit} \\times 10 = ${mid} \\times 10 = ${prod}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // 묶음 12 (번호 29) - 2단계: (몇십)×(몇십) 계산하기
  T.push({
    id: 'w31811',
    name: '(몇십)×(몇십) 계산하기',
    pages: [29],
    level: 2,
    gen(R) {
      const a = R.int(2, 9) * 10;
      const b = R.int(2, 9) * 10;
      const ans = a * b;
      const shape = R.pick(['rect', 'circle']);
      const color = R.pick(['초록', '파랑', '분홍', '노랑']);
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE72H',
          input: {
            mode: 'prodBox',
            a: a,
            b: b,
            shape: shape,
            color: color,
            blank: '□'
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 13, 14(세로셈) (번호 30, 31) - 2단계: (몇십몇)×(몇십) 세로셈
  T.push({
    id: 'w31812',
    name: '(몇십몇)×(몇십) 세로셈',
    pages: [30, 31],
    level: 2,
    gen(R) {
      const a1 = R.int(2, 9), a0 = R.int(1, 9);
      const b1 = R.int(2, 9);
      const a = a1 * 10 + a0;
      const b = b1 * 10;
      const ans = a * b;
      return {
        question: '계산해 보세요.',
        figure: {
          tool: 'drawMulVertE87H',
          input: {
            mode: 'single',
            a: [a1, a0],
            b: [b1, 0]
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 15 (번호 33, 34) - 4단계: 상자에 담긴 물건을 나누어 줄 수 있는지 알아보기
  T.push({
    id: 'w31813',
    name: '물건의 수를 구하여 사람 수와 비교하기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const item = R.pick(['과자', '음료수', '사과', '빵', '우유']);
      const perBox = R.int(24, 58);
      if (perBox % 10 === 0) return this.gen(R);
      const boxes = R.int(3, 8) * 10;
      const total = perBox * boxes;
      const diff = R.pick([-200, -150, -100, -60, 60, 100, 150, 200]);
      const people = Math.round((total + diff) / 100) * 100;
      if (people === total || people <= 0) return this.gen(R);
      const canGive = total > people ? '있습니다' : '없습니다';
      const moreOrLess = total > people ? '많이' : '적게';
      const wCan = total > people ? '없습니다' : '있습니다';
      const wMore = total > people ? '적게' : '많이';
      const correct = `㉠ ${canGive}, ㉡ $${total}$, ㉢ ${moreOrLess}`;
      const wrongs = [
        `㉠ ${wCan}, ㉡ $${total}$, ㉢ ${wMore}`,
        `㉠ ${canGive}, ㉡ $${total}$, ㉢ ${wMore}`,
        `㉠ ${wCan}, ㉡ $${total}$, ㉢ ${moreOrLess}`,
        `㉠ ${canGive}, ㉡ $${total - 100}$, ㉢ ${moreOrLess}`,
        `㉠ ${wCan}, ㉡ $${total + 100}$, ㉢ ${wMore}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${item}${H.josa(item, '이가')} 한 상자에 $${perBox}$개씩 들어 있습니다. $${boxes}$상자에 들어 있는 ${item}${H.josa(item, '을를')} $${people}$명에게 한 개씩 나누어 줄 수 있는지 알아보려고 합니다. ㉠, ㉡, ㉢에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawInfoBoxE34H',
          input: {
            lines: [
              `${people}명에게 나누어 줄 수 ( ㉠ ).`,
              `${perBox} × ${boxes} = [ ㉡ ]이므로`,
              `${item}${H.josa(item, '이가')} ${people}개보다 ( ㉢ )`,
              `있기 때문입니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${perBox} \\times ${boxes} = ${total}$이므로 ${item}${H.josa(item, '이가')} $${people}$개보다 ${moreOrLess} 있어서 나누어 줄 수 ${canGive}.`
      };
    }
  });

  // 묶음 16-A (번호 35) - 3단계: 모눈종이를 보고 (몇)×(몇십몇) 단계별 계산하기
  T.push({
    id: 'w31814',
    name: '모눈종이를 보고 (몇)×(몇십몇) 단계별 계산하기',
    pages: [35],
    level: 3,
    gen(R) {
      const a = R.int(3, 9);
      const b1 = R.int(1, 2) * 10;
      const b2 = R.int(3, 8);
      const b = b1 + b2;
      const p1 = a * b1;
      const p2 = a * b2;
      const total = a * b;
      const correct = `㉠ $${b}$, ㉡ $${total}$`;
      const wrongs = [
        `㉠ $${b1}$, ㉡ $${p1}$`,
        `㉠ $${b2}$, ㉡ $${p2}$`,
        `㉠ $${b}$, ㉡ $${p1 + b2}$`,
        `㉠ $${b}$, ㉡ $${total + 10}$`,
        `㉠ $${b + a}$, ㉡ $${a * (b + a)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '모눈종이를 보고 색칠된 전체 모눈의 수를 곱셈식으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE93H',
          input: {
            mode: 'grid1x2',
            a: a,
            b1: b1,
            b2: b2
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b1} = ${p1}$, $${a} \\times ${b2} = ${p2}$이므로 두 값을 더하면 $${a} \\times ${b} = ${total}$이다.`
      };
    }
  });

  // 묶음 16-B (번호 36) - 3단계: 모눈종이를 보고 (몇)×(몇십몇)의 곱 구하기
  T.push({
    id: 'w31815',
    name: '모눈종이를 보고 (몇)×(몇십몇) 계산하기',
    pages: [36],
    level: 3,
    gen(R) {
      const a = R.int(3, 9);
      const b1 = R.int(1, 2) * 10;
      const b2 = R.int(2, 9);
      const b = b1 + b2;
      const ans = a * b;
      return {
        question: '모눈종이를 보고 ㉡에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE93H',
          input: {
            mode: 'grid1x2',
            a: a,
            b1: b1,
            b2: b2
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b1} = ${a * b1}$, $${a} \\times ${b2} = ${a * b2}$이므로 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 17 (번호 37) - 1단계: (한 자리 수)×(두 자리 수) 세로셈
  T.push({
    id: 'w31816',
    name: '(한 자리 수)×(두 자리 수) 세로셈',
    pages: [37],
    level: 1,
    gen(R) {
      const a = R.int(3, 9);
      const b1 = R.int(2, 9), b0 = R.int(2, 9);
      const b = b1 * 10 + b0;
      const ans = a * b;
      return {
        question: '계산해 보세요.',
        figure: {
          tool: 'drawMulVertE87H',
          input: {
            mode: 'single',
            a: ['', a],
            b: [b1, b0]
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 18 (번호 38, 39) - 1단계: 한 자리 수와 두 자리 수의 곱 구하기
  T.push({
    id: 'w31817',
    name: '한 자리 수와 두 자리 수의 곱 구하기',
    pages: [38, 39],
    level: 1,
    gen(R) {
      const a = R.int(3, 9);
      let b = R.int(23, 89);
      if (b % 10 === 0) b += 5;
      const ans = a * b;
      return {
        question: '두 수의 곱을 구하세요.',
        figure: {
          tool: 'drawBoxDiagramE35H',
          input: {
            mode: 'numListBox',
            numbers: [a, b]
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 19 (번호 40, 41) - 4단계: 곱이 가장 큰/작은 것을 찾아 곱 쓰기
  T.push({
    id: 'w31818',
    name: '곱이 가장 크거나 작은 것의 곱 구하기',
    pages: [40, 41],
    level: 4,
    gen(R) {
      const items = [];
      const usedP = new Set();
      while (items.length < 3) {
        const a = R.int(3, 9);
        const b = R.int(22, 89);
        if (b % 10 === 0) continue;
        const p = a * b;
        if (!usedP.has(p) && p >= 120 && p <= 650) {
          usedP.add(p);
          items.push({ a, b, p, expr: `${a} × ${b}` });
        }
      }
      const findMax = R.int(0, 1) === 1;
      const prods = items.map(x => x.p);
      const ans = findMax ? Math.max(...prods) : Math.min(...prods);
      const word = findMax ? '큰' : '작은';
      return {
        question: `곱이 가장 ${word} 것을 찾아 그 곱을 쓰세요.`,
        figure: {
          tool: 'drawInfoBoxE34H',
          input: {
            cols: 3,
            lines: items.map(x => x.expr)
          }
        },
        answer: ans,
        solution: `$${items[0].a} \\times ${items[0].b} = ${items[0].p}$, $${items[1].a} \\times ${items[1].b} = ${items[1].p}$, $${items[2].a} \\times ${items[2].b} = ${items[2].p}$이므로 곱이 가장 ${word} 것의 곱은 $${ans}$이다.`
      };
    }
  });

  // 묶음 20 (번호 42, 43) - 4단계: (한 자리 수)×(두 자리 수) 문장제
  T.push({
    id: 'w31819',
    name: '(한 자리 수)×(두 자리 수) 문장제',
    pages: [42, 43],
    level: 4,
    gen(R) {
      const item = R.pick([
        { name: '빵', container: '봉지', unit: '개' },
        { name: '사탕', container: '봉지', unit: '개' },
        { name: '쿠키', container: '상자', unit: '개' },
        { name: '귤', container: '봉지', unit: '개' },
        { name: '연필', container: '통', unit: '자루' }
      ]);
      const a = R.int(4, 9);
      let b = R.int(14, 48);
      if (b % 10 === 0) b += 2;
      const ans = a * b;
      return {
        question: `${item.name}${H.josa(item.name, '을를')} 한 ${item.container}에 $${a}$${item.unit}씩 $${b}$${item.container}에 담았습니다. ${item.container}에 담은 ${item.name}${H.josa(item.name, '은는')} 모두 몇 ${item.unit}인지 구하세요.`,
        answer: ans,
        solution: `(${item.name}의 수) $= ${a} \\times ${b} = ${ans}$(${item.unit})이다.`
      };
    }
  });

  // 묶음 21 (번호 44, 45) - 3단계: 계산 결과에 알맞은 글자를 찾아 낱말 만들기
  T.push({
    id: 'w31820',
    name: '계산 결과에 알맞은 글자를 찾아 낱말 만들기',
    pages: [44, 45],
    level: 3,
    gen(R) {
      const wordSet = R.pick([
        { c1: '수', c2: '학', d1: '교', d2: '박' },
        { c1: '공', c2: '책', d1: '가', d2: '인' },
        { c1: '우', c2: '산', d1: '양', d2: '물' },
        { c1: '학', c2: '교', d1: '수', d2: '실' },
        { c1: '사', c2: '과', d1: '포', d2: '도' },
        { c1: '나', c2: '무', d1: '하', d2: '늘' }
      ]);
      let a1, b1, a2, b2, p1, p2, w1, w2;
      while (true) {
        a1 = R.int(3, 9);
        b1 = R.int(24, 89);
        a2 = R.int(3, 9);
        b2 = R.int(24, 89);
        if (b1 % 10 === 0 || b2 % 10 === 0) continue;
        p1 = a1 * b1;
        p2 = a2 * b2;
        w1 = p1 + R.pick([10, -10, 20]);
        w2 = p2 + R.pick([10, -10, 20]);
        const set = new Set([p1, p2, w1, w2]);
        if (set.size === 4 && w1 > 50 && w2 > 50) break;
      }
      const cards = R.shuffle([
        { num: p1, ch: wordSet.c1 },
        { num: p2, ch: wordSet.c2 },
        { num: w1, ch: wordSet.d1 },
        { num: w2, ch: wordSet.d2 }
      ]);
      const correct = `${wordSet.c1}${wordSet.c2}`;
      const wrongs = [
        `${wordSet.c2}${wordSet.c1}`,
        `${wordSet.c1}${wordSet.d1}`,
        `${wordSet.d1}${wordSet.c2}`,
        `${wordSet.d2}${wordSet.c2}`,
        `${wordSet.c1}${wordSet.d2}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과에 알맞은 글자를 <보기>에서 찾아 ㉠, ㉡에 차례로 써넣어 만든 단어를 고르세요.',
        figure: {
          tool: 'drawWordCodew318',
          input: {
            cards: cards,
            eq1: `${a1} × ${b1}`,
            eq2: `${a2} × ${b2}`,
            b1: '㉠',
            b2: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\times ${b1} = ${p1}$이므로 '${wordSet.c1}', $${a2} \\times ${b2} = ${p2}$이므로 '${wordSet.c2}'이다. 따라서 만들어진 단어는 '${correct}'이다.`
      };
    }
  });

  // 묶음 22, 29 (번호 46, 47, 60, 61) - 3단계: 2×2 분할 모눈종이를 보고 곱셈식 완성하기
  T.push({
    id: 'w31821',
    name: '모눈종이를 보고 (몇십몇)×(몇십몇) 계산하기',
    pages: [46, 47, 60, 61],
    level: 3,
    gen(R) {
      const a1 = R.int(1, 3) * 10;
      const a2 = R.int(2, 8);
      const b1 = R.int(1, 2) * 10;
      const b2 = R.int(2, 7);
      const a = a1 + a2;
      const b = b1 + b2;
      const prod = a * b;
      const correct = `㉠ $${b}$, ㉡ $${prod}$`;
      const wrongs = [
        `㉠ $${b1}$, ㉡ $${prod}$`,
        `㉠ $${b}$, ㉡ $${a1 * b1 + a2 * b2}$`,
        `㉠ $${a}$, ㉡ $${prod}$`,
        `㉠ $${b}$, ㉡ $${prod + 10}$`,
        `㉠ $${b + 10}$, ㉡ $${prod + a * 10}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `모눈종이를 보고 색칠된 전체 모눈의 수를 곱셈식으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${a} \\times$ ㉠ $=$ ㉡`,
        figure: {
          tool: 'drawMulDiagramE93H',
          input: {
            mode: 'grid2x2',
            a1: a1,
            a2: a2,
            b1: b1,
            b2: b2
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가로는 $${a1} + ${a2} = ${a}$, 세로는 $${b1} + ${b2} = ${b}$이므로 전체 모눈의 수는 $${a} \\times ${b} = ${prod}$이다.`
      };
    }
  });

  // 묶음 23, 24, 25 (번호 48, 49, 50, 51) - 2단계: (몇십몇)×(몇십몇) 세로셈
  T.push({
    id: 'w31822',
    name: '(몇십몇)×(몇십몇) 세로셈',
    pages: [48, 49, 50, 51],
    level: 2,
    gen(R) {
      const a1 = R.int(1, 8), a0 = R.int(1, 9);
      const b1 = R.int(1, 8), b0 = R.int(1, 9);
      const a = a1 * 10 + a0;
      const b = b1 * 10 + b0;
      const ans = a * b;
      return {
        question: '계산해 보세요.',
        figure: {
          tool: 'drawMulVertE87H',
          input: {
            mode: 'single',
            a: [a1, a0],
            b: [b1, b0]
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 26 (번호 52, 53) - 4단계: 두 곱셈식의 계산 결과 크기 비교 (4단계)
  T.push({
    id: 'w31823',
    name: '두 자리 수의 곱의 크기 비교 (4단계)',
    pages: [52, 53],
    level: 4,
    gen(R) {
      let a1, b1, a2, b2, p1, p2;
      while (true) {
        a1 = R.int(41, 89);
        b1 = R.int(12, 29);
        a2 = R.int(31, 69);
        b2 = R.int(21, 39);
        if (a1 % 10 === 0 || b1 % 10 === 0 || a2 % 10 === 0 || b2 % 10 === 0) continue;
        p1 = a1 * b1;
        p2 = a2 * b2;
        if (p1 !== p2 && Math.abs(p1 - p2) < 400) break;
      }
      const op = p1 > p2 ? '>' : '<';
      const wOp = p1 > p2 ? '<' : '>';
      const correct = `$${a1} \\times ${b1} ${op} ${a2} \\times ${b2}$`;
      const wrongs = [
        `$${a1} \\times ${b1} ${wOp} ${a2} \\times ${b2}$`,
        `$${a1} \\times ${b1} = ${a2} \\times ${b2}$`,
        `$${a1} \\times ${b1} = ${p2}$`,
        `$${a2} \\times ${b2} = ${p1}$`,
        `$${a1} \\times ${b1} ${wOp} ${p1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecimalBoxE84H',
          input: {
            mode: 'compareCircle',
            left: `${a1} × ${b1}`,
            right: `${a2} × ${b2}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\times ${b1} = ${p1}$, $${a2} \\times ${b2} = ${p2}$이므로 $${a1} \\times ${b1} ${op} ${a2} \\times ${b2}$이다.`
      };
    }
  });

  // 묶음 27 (번호 54, 55, 56, 57) - 4단계: (두 자리 수)×(두 자리 수) 문장제
  T.push({
    id: 'w31824',
    name: '(두 자리 수)×(두 자리 수) 문장제',
    pages: [54, 55, 56, 57],
    level: 4,
    gen(R) {
      const scenario = R.pick([
        { type: 'bag', item: '사탕', container: '봉지', unit: '개' },
        { type: 'bag', item: '사과', container: '상자', unit: '개' },
        { type: 'bag', item: '귤', container: '상자', unit: '개' },
        { type: 'fish', name: '윤석이', item: '물고기밥', unit: '알' },
        { type: 'fish', name: '민지', item: '물고기밥', unit: '알' }
      ]);
      let a = R.int(14, 56);
      let b = R.int(11, 34);
      if (a % 10 === 0) a += 2;
      if (b % 10 === 0) b += 3;
      const ans = a * b;
      let q, sol;
      if (scenario.type === 'bag') {
        q = `한 ${scenario.container}에 ${scenario.item}${H.josa(scenario.item, '이가')} $${a}$${scenario.unit}씩 들어 있습니다. $${b}$${scenario.container}에 들어 있는 ${scenario.item}${H.josa(scenario.item, '은는')} 모두 몇 ${scenario.unit}인지 구하세요.`;
        sol = `(${scenario.item}의 수) $= ${a} \\times ${b} = ${ans}$(${scenario.unit})이다.`;
      } else {
        q = `${scenario.name}${H.josa(scenario.name, '은는')} 어항의 금붕어에게 ${scenario.item}${H.josa(scenario.item, '을를')} 하루에 $${a}$${scenario.unit}씩 줍니다. ${scenario.name}${H.josa(scenario.name, '이가')} $${b}$일 동안 준 ${scenario.item}${H.josa(scenario.item, '은는')} 모두 몇 ${scenario.unit}인지 구하세요.`;
        sol = `(준 ${scenario.item}의 수) $= ${a} \\times ${b} = ${ans}$(${scenario.unit})이다.`;
      }
      return {
        question: q,
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 28 (번호 58, 59) - 3단계: 몇십몇을 몇십으로 어림하여 곱 구하기
  T.push({
    id: 'w31825',
    name: '두 자리 수의 곱셈 어림하기',
    pages: [58, 59],
    level: 3,
    gen(R) {
      const t1 = R.int(2, 8);
      const o1 = R.pick([1, 2, 3, 7, 8, 9]);
      const t2 = R.int(2, 8);
      const o2 = R.pick([1, 2, 3, 7, 8, 9]);
      const a = t1 * 10 + o1;
      const b = t2 * 10 + o2;
      const ra = Math.round(a / 10) * 10;
      const rb = Math.round(b / 10) * 10;
      const est = ra * rb;
      const altA = o1 >= 5 ? t1 * 10 : (t1 + 1) * 10;
      const altB = o2 >= 5 ? t2 * 10 : (t2 + 1) * 10;
      const correct = `㉠ $${ra}$, ㉡ $${rb}$, ㉢ $${est}$`;
      const wrongs = [
        `㉠ $${altA}$, ㉡ $${rb}$, ㉢ $${altA * rb}$`,
        `㉠ $${ra}$, ㉡ $${altB}$, ㉢ $${ra * altB}$`,
        `㉠ $${altA}$, ㉡ $${altB}$, ㉢ $${altA * altB}$`,
        `㉠ $${ra}$, ㉡ $${rb}$, ㉢ $${est / 10}$`,
        `㉠ $${ra}$, ㉡ $${rb}$, ㉢ $${a * b}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${a} \\times ${b}$${H.m(b, '을를').slice(b.toString().length + 2)} 어림하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요. (곱하는 두 수는 각각 가까운 몇십으로 어림합니다.)`,
        figure: {
          tool: 'drawMulDiagramE87H',
          input: {
            mode: 'eqBox',
            boxed: true,
            lines: ['[㉠] × [㉡] = [㉢]']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$${H.m(a, '은는').slice(a.toString().length + 2)} $${ra}$으로, $${b}$${H.m(b, '은는').slice(b.toString().length + 2)} $${rb}$으로 어림할 수 있으므로 $${ra} \\times ${rb} = ${est}$이다.`
      };
    }
  });

  // 묶음 30 (번호 62) - 3단계: 두 자리 수의 곱셈 두 식 계산하기 (3단계)
  T.push({
    id: 'w31826',
    name: '두 자리 수의 곱셈 두 개 계산하기 (3단계)',
    pages: [62],
    level: 3,
    gen(R) {
      let a1, b1, a2, b2;
      while (true) {
        a1 = R.int(23, 78);
        b1 = R.int(34, 89);
        a2 = R.int(24, 79);
        b2 = R.int(35, 88);
        if (a1 % 10 !== 0 && b1 % 10 !== 0 && a2 % 10 !== 0 && b2 % 10 !== 0 && a1 !== a2) break;
      }
      const p1 = a1 * b1;
      const p2 = a2 * b2;
      const correct = `㉠ $${p1}$, ㉡ $${p2}$`;
      const wrongs = [
        `㉠ $${p2}$, ㉡ $${p1}$`,
        `㉠ $${p1 + 100}$, ㉡ $${p2}$`,
        `㉠ $${p1}$, ㉡ $${p2 + 100}$`,
        `㉠ $${p1 - 10}$, ㉡ $${p2 + 10}$`,
        `㉠ $${a1 * (b1 % 10) + a1 * Math.floor(b1 / 10)}$, ㉡ $${p2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE87H',
          input: {
            mode: 'eqBox',
            boxed: true,
            lines: [`(1) ${a1} × ${b1} = [㉠]`, `(2) ${a2} × ${b2} = [㉡]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\times ${b1} = ${p1}$이고, $${a2} \\times ${b2} = ${p2}$이다.`
      };
    }
  });

  return {
    unit: 'w318',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w318',e)}}
