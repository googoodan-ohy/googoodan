// ---- w401
if(!CALLS['w401']){CALLS['w401']=1;try{
/**
 * drawCubeBlocksW401(input) : 1000을 나타내는 큰 정육면체 수 모형 묶음과 아래 화살표·빈칸 상자를 그린다.
 * 필드: { count: number, unitText?: string, answerBox?: string }
 * 예시: { "count": 9, "unitText": "은 1000을 나타냅니다.", "answerBox": "□" }
 */
function drawCubeBlocksW401(input) {
  const count = Math.max(1, Math.min(10, Number(input.count) || 9));
  const unitText = input.unitText || '은 1000을 나타냅니다.';
  const answerBox = input.answerBox !== undefined ? String(input.answerBox) : '□';

  function cubeSvg(x, y, s) {
    const dx = s * 0.42, dy = s * 0.24;
    const x0 = x, y0 = y + dy;
    const x1 = x + dx, y1 = y;
    const x2 = x + dx + s, y2 = y;
    const x3 = x + s, y3 = y + dy;
    const x4 = x, y4 = y + dy + s;
    const x5 = x + s, y5 = y + dy + s;
    const x6 = x + dx + s, y6 = y + s;
    let out = '';
    out += `<polygon points="${x0},${y0} ${x1},${y1} ${x2},${y2} ${x3},${y3}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
    out += `<polygon points="${x0},${y0} ${x3},${y3} ${x5},${y5} ${x4},${y4}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>`;
    out += `<polygon points="${x3},${y3} ${x2},${y2} ${x6},${y6} ${x5},${y5}" fill="#8CCBB8" stroke="#176E5C" stroke-width="1.2"/>`;
    for (let i = 1; i <= 2; i++) {
      const t = i / 3;
      const fy = y0 + s * t;
      out += `<line x1="${x0}" y1="${fy}" x2="${x3}" y2="${fy}" stroke="#176E5C" stroke-width="0.6"/>`;
      const fx = x0 + s * t;
      out += `<line x1="${fx}" y1="${y0}" x2="${fx}" y2="${y4}" stroke="#176E5C" stroke-width="0.6"/>`;
      out += `<line x1="${fx}" y1="${y0}" x2="${fx + dx}" y2="${y1}" stroke="#176E5C" stroke-width="0.6"/>`;
      const tx = x0 + dx * t, ty = y0 - dy * t;
      out += `<line x1="${tx}" y1="${ty}" x2="${tx + s}" y2="${ty}" stroke="#176E5C" stroke-width="0.6"/>`;
      const rx = x3 + dx * t, ry = y3 - dy * t;
      out += `<line x1="${rx}" y1="${ry}" x2="${rx}" y2="${ry + s}" stroke="#176E5C" stroke-width="0.6"/>`;
      out += `<line x1="${x3}" y1="${y3 + s * t}" x2="${x2}" y2="${y2 + s * t}" stroke="#176E5C" stroke-width="0.6"/>`;
    }
    return out;
  }

  const W = 320, H = 228;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += cubeSvg(16, 10, 22);
  svg += `<text x="54" y="30" font-family="sans-serif" font-size="15" fill="#1B3A5B">${unitText}</text>`;

  svg += `<rect x="16" y="46" width="288" height="108" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;
  const cols = 5;
  const s = 26;
  const gapX = 52, gapY = 46;
  const startX = 32, startY = 56;
  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    svg += cubeSvg(startX + c * gapX, startY + r * gapY, s);
  }

  svg += `<polygon points="154,160 166,160 166,170 172,170 160,182 148,170 154,170" fill="#D9F0E9" stroke="#ED764B" stroke-width="1.5"/>`;
  svg += `<rect x="115" y="186" width="90" height="32" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="160" y="208" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${answerBox}</text>`;
  svg += `</svg>`;
  return svg;
}

/**
 * drawMakeSumBarW401(input) : 모아서 목표 수가 되도록 나눈 막대 표를 그린다.
 * 필드: { total: string|number, rows: [string|number, string|number, number?][] }
 * 예시: { "total": 10000, "rows": [["7000", "㉠", 0.65], ["㉡", "4000", 0.55], ["2000", "㉢", 0.3]] }
 */
function drawMakeSumBarW401(input) {
  const total = String(input.total !== undefined ? input.total : 10000);
  const rows = input.rows || [];
  const W = 300, rowH = 32;
  const H = 20 + (rows.length + 1) * rowH;
  const x0 = 20, barW = 260, y0 = 10;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="${x0}" y="${y0}" width="${barW}" height="${rowH}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="${x0 + barW / 2}" y="${y0 + 22}" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${total}</text>`;

  for (let i = 0; i < rows.length; i++) {
    const [leftVal, rightVal, ratioRaw] = rows[i];
    const ratio = Math.max(0.25, Math.min(0.75, Number(ratioRaw) || 0.5));
    const y = y0 + (i + 1) * rowH;
    const splitX = Math.round(x0 + barW * ratio);
    svg += `<rect x="${x0}" y="${y}" width="${barW}" height="${rowH}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;
    svg += `<line x1="${splitX}" y1="${y}" x2="${splitX}" y2="${y + rowH}" stroke="#176E5C" stroke-width="1.6"/>`;
    svg += `<text x="${(x0 + splitX) / 2}" y="${y + 22}" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#1B3A5B">${leftVal}</text>`;
    svg += `<text x="${(splitX + x0 + barW) / 2}" y="${y + 22}" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#1B3A5B">${rightVal}</text>`;
  }
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawCubeBlocksW401: function (input) { return drawCubeBlocksW401(input); },
  drawMakeSumBarW401: function (input) { return drawMakeSumBarW401(input); }
};

REGISTER((function (H) {
  const T = [];

  const DIGITS_KO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];

  function readUnder10000(n) {
    if (n === 0) return '';
    const d1000 = Math.floor(n / 1000);
    const d100 = Math.floor((n % 1000) / 100);
    const d10 = Math.floor((n % 100) / 10);
    const d1 = n % 10;
    let s = '';
    if (d1000 > 0) s += (d1000 === 1 ? '' : DIGITS_KO[d1000]) + '천';
    if (d100 > 0) s += (d100 === 1 ? '' : DIGITS_KO[d100]) + '백';
    if (d10 > 0) s += (d10 === 1 ? '' : DIGITS_KO[d10]) + '십';
    if (d1 > 0) s += DIGITS_KO[d1];
    return s;
  }

  function read5Digit(n) {
    const man = Math.floor(n / 10000);
    const rest = n % 10000;
    const manStr = (man === 1 ? '일' : DIGITS_KO[man]) + '만';
    const restStr = readUnder10000(rest);
    return restStr ? manStr + ' ' + restStr : manStr;
  }

  // 묶음 1 (문항 1), 묶음 19 (문항 41, 42): 지폐 묶음으로 만 또는 몇천 알아보기 (3단계)
  T.push({
    id: 'w40101',
    name: '1000원짜리 지폐로 몇천과 만 알아보기',
    pages: [1, 41, 42],
    level: 3,
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const count = R.int(5, 10);
        const ans = count * 1000;
        return {
          question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawMoneyE98H',
            input: {
              mode: 'grid',
              bills: [{ val: 1000, count }],
              sentence: `1000원짜리 지폐가 ${count}장이면 [□]원입니다.`
            }
          },
          answer: ans,
          solution: `$1000$원짜리 지폐가 $${count}$장이면 $${ans}$원이다.`
        };
      } else if (mode === 2) {
        const count = R.pick([2, 4, 6, 8, 10]);
        const ans = count * 5000;
        return {
          question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawMoneyE98H',
            input: {
              mode: 'grid',
              bills: [{ val: 5000, count: Math.min(count, 10) }],
              sentence: `5000원짜리 지폐가 ${count}장이면 [□]원입니다.`
            }
          },
          answer: ans,
          solution: `$5000$원짜리 지폐가 $${count}$장이면 $${ans}$원이다.`
        };
      } else {
        const count = R.int(5, 10);
        const item = R.pick(['인형', '장난감', '축구공', '동화책', '필통']);
        const ans = count * 1000;
        return {
          question: '물건의 가격이 얼마인지 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawMoneyE98H',
            input: {
              mode: 'grid',
              toy: true,
              bills: [{ val: 1000, count }],
              sentence: `→ ${item}${H.josa(item, '은는')} [□]원입니다.`
            }
          },
          answer: ans,
          solution: `$1000$원짜리 지폐가 $${count}$장이므로 ${item}의 가격은 $${ans}$원이다.`
        };
      }
    }
  });

  // 묶음 1 (문항 2): 수 모형으로 몇천과 만 알아보기 (3단계)
  T.push({
    id: 'w40102',
    name: '1000 모형으로 수 알아보기',
    pages: [2],
    level: 3,
    gen(R) {
      const count = R.int(5, 10);
      const unit = R.pick([1000, 10000]);
      const ans = count * unit;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawCubeBlocksW401',
          input: {
            count,
            unitText: `은 ${unit}을 나타냅니다.`,
            answerBox: '□'
          }
        },
        answer: ans,
        solution: `$${unit}$ 모형이 $${count}$개이므로 $${ans}$이다.`
      };
    }
  });

  // 묶음 2 (문항 3, 4): 몇만 읽기 (1단계)
  T.push({
    id: 'w40103',
    name: '몇만 읽기',
    pages: [3, 4],
    level: 1,
    gen(R) {
      const d = R.int(1, 9);
      const num = d * 10000;
      const correct = (d === 1 ? '만(또는 일만)' : DIGITS_KO[d] + '만');
      const ansText = DIGITS_KO[d] + '만';
      const wrongs = [
        DIGITS_KO[d] + '천',
        DIGITS_KO[d] + '백',
        DIGITS_KO[(d % 9) + 1] + '만',
        DIGITS_KO[((d + 1) % 9) + 1] + '만',
        DIGITS_KO[d] + '십만'
      ];
      const ch = H.choices(R, ansText, wrongs);
      const askType = R.int(1, 2);
      if (askType === 1) {
        return {
          question: '다음 수를 바르게 읽은 것을 고르세요.',
          figure: {
            tool: 'drawNumDiagE98H',
            input: { mode: 'textBox', lines: [String(num)] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${num}$은 ${correct}이라고 읽는다.`
        };
      } else {
        const wNum = [
          d * 1000,
          d * 100,
          ((d % 9) + 1) * 10000,
          (((d + 1) % 9) + 1) * 10000,
          d * 100000
        ].map(String);
        const ch2 = H.choices(R, String(num), wNum);
        return {
          question: '다음이 나타내는 수를 바르게 쓴 것을 고르세요.',
          figure: {
            tool: 'drawNumDiagE98H',
            input: { mode: 'textBox', lines: [ansText] }
          },
          choices: ch2.choices,
          answer: ch2.answer,
          solution: `${ansText}은 $${num}$이라 쓴다.`
        };
      }
    }
  });

  // 묶음 3 (문항 5, 6): 모아서 10000 또는 몇만이 되는 수 찾기 (3단계)
  T.push({
    id: 'w40104',
    name: '모아서 10000이 되는 수 찾기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const mult = R.pick([1, 2, 3, 5]);
      const total = 10000 * mult;
      const triples = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const a1 = triples[0] * 1000 * mult, b1 = total - a1;
      const b2 = triples[1] * 1000 * mult, a2 = total - b2;
      const a3 = triples[2] * 1000 * mult, b3 = total - a3;

      const ans1 = b1, ans2 = a2, ans3 = b3;
      const correct = `${ans1}, ${ans2}, ${ans3}`;
      const wrongs = [
        `${ans1 + 1000 * mult}, ${ans2}, ${ans3}`,
        `${ans1}, ${ans2 + 1000 * mult}, ${ans3}`,
        `${ans1}, ${ans2}, ${ans3 + 1000 * mult}`,
        `${a1}, ${b2}, ${a3}`,
        `${ans2}, ${ans1}, ${ans3}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `모아서 $${total}$이 되도록 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMakeSumBarW401',
          input: {
            total,
            rows: [
              [String(a1), '㉠', Math.max(0.3, Math.min(0.7, a1 / total))],
              ['㉡', String(b2), Math.max(0.3, Math.min(0.7, a2 / total))],
              [String(a3), '㉢', Math.max(0.3, Math.min(0.7, a3 / total))]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${total}$이 되어야 하므로 ㉠은 $${ans1}$, ㉡은 $${ans2}$, ㉢은 $${ans3}$이다.`
      };
    }
  });

  // 묶음 4 (문항 7, 8): 10000이 몇 개인 수 쓰고 읽기 (2단계)
  T.push({
    id: 'w40105',
    name: '10000이 몇 개인 수 쓰고 읽기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const k = R.int(2, 9);
      const num = k * 10000;
      const kor = DIGITS_KO[k] + '만';
      const correct = `${num}, ${kor}`;
      const wrongs = [
        `${k * 1000}, ${DIGITS_KO[k]}천`,
        `${num}, ${DIGITS_KO[k]}천`,
        `${k * 1000}, ${kor}`,
        `${k * 100000}, ${DIGITS_KO[k]}십만`,
        `${((k % 8) + 2) * 10000}, ${DIGITS_KO[(k % 8) + 2]}만`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumDiagE98H',
          input: {
            mode: 'textBox',
            lines: [
              `10000이 ${k}개이면 [㉠] 또는 ${k}만이라`,
              `쓰고, [㉡]이라고 읽습니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$10000$이 $${k}$개이면 $${num}$이라 쓰고 ${kor}이라고 읽는다.`
      };
    }
  });

  // 묶음 5 (문항 9, 10, 11, 12): 10000을 나타내는 수가 아닌(다른) 것 찾기 (3단계)
  T.push({
    id: 'w40106',
    name: '10000을 나타내는 수가 다른 것 찾기',
    pages: [9, 10, 11, 12],
    level: 3,
    gen(R) {
      const mult = R.pick([1, 2, 3, 4, 5]);
      const target = 10000 * mult;
      const a = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]) * 1000 * mult;
      const b = target - a;
      const c = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]) * 100;
      const d = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]) * 10;
      const e = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]);

      const truePool = [
        `$1000$이 $${10 * mult}$개인 수`,
        `$100$이 $${100 * mult}$개인 수`,
        `$${a}$보다 $${b}$ 큰 수`,
        `$${target - c}$보다 $${c}$ 큰 수`,
        `$${target - d}$보다 $${d}$ 큰 수`,
        `$${target - e}$보다 $${e}$ 큰 수`,
        `$${a}$에 $${b}$${H.josa(b, '을를')} 더한 수`,
        `$${10 * mult}$${H.josa(10 * mult, '을를')} $1000$배 한 수`,
        `$${100 * mult}$${H.josa(100 * mult, '을를')} $100$배 한 수`
      ];

      const falseItem = R.pick([
        { text: `$${100 * mult}$${H.josa(100 * mult, '을를')} $1000$배 한 수`, val: 100000 * mult },
        { text: `$${target - 100}$보다 $10$ 큰 수`, val: target - 90 },
        { text: `$${target - 2000}$보다 $1000$ 큰 수`, val: target - 1000 },
        { text: `$100$이 $${10 * mult}$개인 수`, val: 1000 * mult },
        { text: `$${target - 1000}$보다 $100$ 큰 수`, val: target - 900 }
      ]);

      const trues = R.sample(truePool, 4);
      const ch = H.choices(R, falseItem.text, trues);
      const qType = R.int(1, 2);
      const question = qType === 1
        ? `$${target}$을 나타내는 수가 아닌 것을 고르세요.`
        : '다음 중 나타내는 수가 다른 하나를 고르세요.';

      return {
        question,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${falseItem.text}는 $${falseItem.val}$이고, 나머지는 모두 $${target}$이다.`
      };
    }
  });

  // 묶음 6 (문항 13, 14): 10000원이 되려면 필요한 지폐와 동전 수 (3단계)
  T.push({
    id: 'w40107',
    name: '몇만 원이 되는 지폐와 동전의 수',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const billPair = R.pick([
        { val: 1000, count: 10 },
        { val: 5000, count: 2 },
        { val: 1000, count: 20 },
        { val: 5000, count: 4 },
        { val: 1000, count: 30 },
        { val: 1000, count: 40 },
        { val: 1000, count: 50 },
        { val: 5000, count: 6 }
      ]);
      const total = billPair.val * billPair.count;
      const coinPairs = R.pick([
        [500, 100],
        [100, 10],
        [500, 10]
      ]);
      const c1 = coinPairs[0], c2 = coinPairs[1];
      const ans1 = total / c1, ans2 = total / c2;
      const correct = `${ans1}, ${ans2}`;
      const wrongs = [
        `${ans1 / 10}, ${ans2}`,
        `${ans1}, ${ans2 / 10}`,
        `${ans1 * 10}, ${ans2}`,
        `${ans2}, ${ans1}`,
        `${ans1 / 10}, ${ans2 / 10}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${total}$원이 되려면 각각의 돈이 얼마만큼 필요한지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMoneyE109H',
          input: {
            bill: billPair,
            coins: [
              { label: '(1)', val: c1, blank: '㉠' },
              { label: '(2)', val: c2, blank: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${total}$원이 되려면 $${c1}$원짜리는 $${ans1}$개, $${c2}$원짜리는 $${ans2}$개 필요하다.`
      };
    }
  });

  // 묶음 7 (문항 15, 16, 17, 18): 다섯 자리 수의 각 자리 숫자와 나타내는 값 표 (3단계)
  T.push({
    id: 'w40108',
    name: '다섯 자리 수의 자릿값 표 완성하기',
    pages: [15, 16, 17, 18],
    level: 3,
    gen(R) {
      const digits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const num = digits[0] * 10000 + digits[1] * 1000 + digits[2] * 100 + digits[3] * 10 + digits[4];
      const vals = [digits[0] * 10000, digits[1] * 1000, digits[2] * 100, digits[3] * 10, digits[4]];

      const pattern = R.int(1, 3);
      let r1, r2, ansArr;
      if (pattern === 1) {
        // ㉠, ㉡, ㉢ (3개 빈칸: 천의 자리 값, 백의 자리 숫자, 십의 자리 값)
        r1 = ['숫자', String(digits[0]), String(digits[1]), '㉡', String(digits[3]), String(digits[4])];
        r2 = ['나타내는 수', String(vals[0]), '㉠', String(vals[2]), '㉢', String(vals[4])];
        ansArr = [vals[1], digits[2], vals[3]];
      } else if (pattern === 2) {
        // ㉠, ㉡, ㉢ (3개 빈칸: 만의 자리 값, 천의 자리 숫자, 일의 자리 값)
        r1 = ['숫자', String(digits[0]), '㉡', String(digits[2]), String(digits[3]), String(digits[4])];
        r2 = ['나타내는 수', '㉠', String(vals[1]), String(vals[2]), String(vals[3]), '㉢'];
        ansArr = [vals[0], digits[1], vals[4]];
      } else {
        // ㉠, ㉡, ㉢, ㉣ (4개 빈칸: 만의 자리 값, 천의 자리 숫자, 백의 자리 값, 일의 자리 숫자)
        r1 = ['숫자', String(digits[0]), '㉡', String(digits[2]), String(digits[3]), '㉣'];
        r2 = ['나타내는 수', '㉠', String(vals[1]), '㉢', String(vals[3]), String(vals[4])];
        ansArr = [vals[0], digits[1], vals[2], digits[4]];
      }

      const correct = ansArr.join(', ');
      const wrongs = [
        ansArr.map((v, i) => (i === 0 ? v / 10 : v)).join(', '),
        ansArr.map((v, i) => (i === 1 ? v * 100 : v)).join(', '),
        ansArr.map((v, i) => (i === 2 ? (v >= 10 ? v / 10 : v * 10) : v)).join(', '),
        ansArr.slice().reverse().join(', '),
        ansArr.map((v, i) => (i === 0 ? v / 100 : i === 2 ? v * 10 : v)).join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      const labelsStr = ansArr.length === 3 ? '㉠, ㉡, ㉢' : '㉠, ㉡, ㉢, ㉣';

      return {
        question: `$${num}$에 대하여 표의 ${labelsStr}에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawNumDiagE98H',
          input: {
            mode: 'placeTable',
            digits: r1.slice(1),
            vals: r2.slice(1)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `각 자리의 숫자와 자릿값을 차례로 구하면 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (문항 19, 20): 다섯 자리 수 읽기 (1단계)
  T.push({
    id: 'w40109',
    name: '다섯 자리 수 읽기',
    pages: [19, 20],
    level: 1,
    gen(R) {
      const hasZero = R.int(0, 1);
      const d = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      if (hasZero === 1) {
        const zPos = R.pick([1, 2, 3]);
        d[zPos] = 0;
      }
      const num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      const correct = read5Digit(num);

      const n1 = d[0] * 10000 + d[2] * 1000 + d[1] * 100 + d[3] * 10 + d[4];
      const n2 = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[4] * 10 + d[3];
      const n3 = ((d[0] % 9) + 1) * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      const n4 = d[0] * 10000 + d[1] * 1000 + ((d[2] + 2) % 9 + 1) * 100 + d[3] * 10 + d[4];
      const n5 = d[0] * 10000 + ((d[1] + 3) % 9 + 1) * 1000 + d[2] * 100 + d[3] * 10 + d[4];

      const wrongs = [n1, n2, n3, n4, n5].map(read5Digit);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 수를 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawNumDiagE98H',
          input: { mode: 'textBox', lines: [String(num)] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${num}$${H.josa(num, '은는')} ${correct}${H.josa(correct, '으로')} 읽는다.`
      };
    }
  });

  // 묶음 9 (문항 21, 22, 23, 24): 다섯 자리 수를 각 자리 수의 합으로 나타내기 (3단계)
  T.push({
    id: 'w40110',
    name: '다섯 자리 수를 각 자리 숫자가 나타내는 값의 합으로 나타내기',
    pages: [21, 22, 23, 24],
    level: 3,
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const d = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
        const num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
        const v0 = d[0] * 10000, v1 = d[1] * 1000, v2 = d[2] * 100, v3 = d[3] * 10, v4 = d[4];
        const correct = `${v0}, ${v2}, ${v3}`;
        const wrongs = [
          `${v0 / 10}, ${v2}, ${v3}`,
          `${v0}, ${v2 * 10}, ${v3}`,
          `${v0}, ${v2}, ${d[3]}`,
          `${d[0]}, ${d[2]}, ${d[3]}`,
          `${v0}, ${v3}, ${v2}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '수를 <보기>와 같이 나타낼 때 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawNumDiagE98H',
            input: {
              mode: 'textBox',
              example: '63257 = 60000 + 3000 + 200 + 50 + 7',
              eq: `${num} = [㉠] + ${v1} + [㉡] + [㉢] + ${v4}`
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${num} = ${v0} + ${v1} + ${v2} + ${v3} + ${v4}$이므로 ㉠은 $${v0}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
        };
      } else {
        const d = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        const zPattern = R.int(1, 2);
        let num, v1, v2, v3;
        if (zPattern === 1) {
          // AB0C0
          num = d[0] * 10000 + d[1] * 1000 + d[2] * 10;
          v1 = d[0] * 10000; v2 = d[1] * 1000; v3 = d[2] * 10;
        } else {
          // A0BC0
          num = d[0] * 10000 + d[1] * 100 + d[2] * 10;
          v1 = d[0] * 10000; v2 = d[1] * 100; v3 = d[2] * 10;
        }
        const correct = `${v1}, ${v2}, ${v3}`;
        const wrongs = [
          `${v1 / 10}, ${v2}, ${v3}`,
          `${v1}, ${v2 * 10}, ${v3}`,
          `${v1}, ${v2}, ${v3 / 10}`,
          `${d[0]}, ${d[1]}, ${d[2]}`,
          `${v1}, ${v3}, ${v2}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '수를 <보기>와 같이 나타낼 때 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawNumDiagE98H',
            input: {
              mode: 'textBox',
              example: '32006 = 30000 + 2000 + 6',
              eq: `${num} = [㉠] + [㉡] + [㉢]`
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${num} = ${v1} + ${v2} + ${v3}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
        };
      }
    }
  });

  // 묶음 10 (문항 25, 26): 다섯 자리 수 읽기와 수 알맞게 짝 짓기 (3단계)
  T.push({
    id: 'w40111',
    name: '다섯 자리 수와 읽기를 바르게 짝 짓기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(1, 9);
      let c = R.int(1, 9);
      if (c === b) c = (c % 9) + 1;

      const pairType = R.int(1, 2);
      let n1, n2, n3;
      if (pairType === 1) {
        n1 = a * 10000 + b * 100 + c * 10;
        n2 = a * 10000 + b * 1000 + c * 10;
        n3 = a * 10000 + b * 1000 + c;
      } else {
        n1 = a * 10000 + b * 100 + c * 10 + 5;
        n2 = a * 10000 + b * 1000 + c * 100 + 5;
        n3 = a * 10000 + b * 1000 + c * 10 + 5;
      }

      const items = R.shuffle([
        { num: n1, read: read5Digit(n1) },
        { num: n2, read: read5Digit(n2) }
      ]);
      const rightOrder = R.shuffle([items[0].num, items[1].num]);
      const gaNum = rightOrder[0], naNum = rightOrder[1];

      const ans1 = items[0].num === gaNum ? '가' : '나';
      const ans2 = items[1].num === gaNum ? '가' : '나';
      const correct = `(1) ${ans1} (${items[0].num}), (2) ${ans2} (${items[1].num})`;
      const wrong1 = `(1) ${ans2} (${items[1].num}), (2) ${ans1} (${items[0].num})`;
      const wrong2 = `(1) ${ans1} (${n3}), (2) ${ans2} (${items[1].num})`;
      const wrong3 = `(1) ${ans2} (${items[0].num}), (2) ${ans1} (${items[1].num})`;
      const wrong4 = `(1) ${ans1} (${items[0].num}), (2) ${ans2} (${n3})`;

      const ch = H.choices(R, correct, [wrong1, wrong2, wrong3, wrong4]);

      return {
        question: '(1), (2)와 같은 수를 가, 나에서 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumDiagE98H',
          input: {
            mode: 'pills',
            rows: [[`가: ${gaNum}`, `(1) ${items[0].read}`], [`나: ${naNum}`, `(2) ${items[1].read}`]]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) ${items[0].read}은 $${items[0].num}$(${ans1})이고, (2) ${items[1].read}은 $${items[1].num}$(${ans2})이다.`
      };
    }
  });

  // 묶음 11 (문항 27, 28, 29, 30): 다섯 자리 수 쓰고 읽기 짝 상자 (2단계)
  T.push({
    id: 'w40112',
    name: '다섯 자리 수 쓰고 읽기',
    pages: [27, 28, 29, 30],
    level: 2,
    gen(R) {
      function make5DigitWithZero() {
        const d = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
        const zPos = R.pick([1, 2, 3, 4]);
        d[zPos] = 0;
        return d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      }
      const exDigits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const nEx = exDigits[0] * 10000 + exDigits[1] * 1000 + exDigits[2] * 100 + exDigits[3] * 10 + exDigits[4];
      const n1 = make5DigitWithZero();
      let n2 = make5DigitWithZero();
      while (n2 === n1) n2 = make5DigitWithZero();

      const rEx = read5Digit(nEx);
      const r1 = read5Digit(n1);
      const r2 = read5Digit(n2);

      const correct = `${n1}, ${r2}`;
      const n1Wrong1 = n1 + (n1 % 1000 < 900 ? 100 : -100);
      const n1Wrong2 = Math.floor(n1 / 10000) * 10000 + (n1 % 1000) * 10;
      const n2Wrong = n2 + (n2 % 1000 < 900 ? 100 : -100);

      const wrongs = [
        `${n1Wrong1}, ${r2}`,
        `${n1}, ${read5Digit(n2Wrong)}`,
        `${n1Wrong2}, ${r2}`,
        `${n1Wrong1}, ${read5Digit(n2Wrong)}`,
        `${n2}, ${r1}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumDiagE98H',
          input: {
            mode: 'pills',
            rows: [[String(nEx), rEx], ['(㉠)', r1], [String(n2), '(㉡)']]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${r1}은 $${n1}$이라 쓰고, $${n2}$${H.josa(n2, '은는')} ${r2}이라고 읽는다.`
      };
    }
  });

  // 묶음 12 (문항 31, 32): 10000 쓰고 읽기 (2단계)
  T.push({
    id: 'w40113',
    name: '9000보다 1000 큰 수, 9999 다음의 수 쓰고 읽기',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const k = R.int(1, 9);
      const target = k * 10000;
      const kor = k === 1 ? '만' : DIGITS_KO[k] + '만';
      const mode = R.int(1, 2);

      if (mode === 1) {
        const step = R.pick([1000, 100, 10, 1]);
        const base = target - step;
        const correct = `${target}, ${kor}`;
        const wrongs = [
          `${k * 1000}, ${k === 1 ? '천' : DIGITS_KO[k] + '천'}`,
          `${target}, ${k === 1 ? '천' : DIGITS_KO[k] + '천'}`,
          `${k * 1000}, ${kor}`,
          `${target * 10}, ${k === 1 ? '십만' : DIGITS_KO[k] + '십만'}`,
          `${(k + 1) * 10000}, ${DIGITS_KO[k + 1] || '십'}만`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '㉠, ㉡에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawNumDiagE98H',
            input: {
              mode: 'textBox',
              lines: [
                `${base}보다 ${step} 큰 수를 [㉠] 또는`,
                `${k}만이라 쓰고, [㉡]이라고 읽습니다.`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${base}$보다 $${step}$ 큰 수는 $${target}$이라 쓰고 ${kor}이라고 읽는다.`
        };
      } else {
        const prev = target - 1;
        const correct = `${target}, ${kor}`;
        const wrongs = [
          `${k * 1000}, ${k === 1 ? '천' : DIGITS_KO[k] + '천'}`,
          `${k * 1000}, ${kor}`,
          `${target}, ${k === 1 ? '천' : DIGITS_KO[k] + '천'}`,
          `${target * 10}, ${k === 1 ? '십만' : DIGITS_KO[k] + '십만'}`,
          `${prev + 10}, ${kor}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$${prev}$ 다음의 수를 바르게 쓰고 읽은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${prev}$ 다음의 수는 $${target}$이고, ${kor}이라고 읽는다.`
        };
      }
    }
  });

  // 묶음 13 (문항 33): 규칙에 따라 뛰어 세어 빈칸 채우기 (3단계)
  T.push({
    id: 'w40114',
    name: '규칙에 따라 뛰어 세기 (1)',
    pages: [33],
    level: 3,
    gen(R) {
      const k = R.int(1, 5);
      const target = k * 10000;
      const step = R.pick([10, 100, 1000]);
      const seq = [target - 4 * step, target - 3 * step, target - 2 * step, target - step, target];
      const pattern = R.int(1, 2);
      let items, ans1, ans2;
      if (pattern === 1) {
        items = [seq[0], '㉠', seq[2], '㉡', seq[4]];
        ans1 = seq[1]; ans2 = seq[3];
      } else {
        items = [seq[0], seq[1], '㉠', seq[3], '㉡'];
        ans1 = seq[2]; ans2 = seq[4];
      }

      const correct = `${ans1}, ${ans2}`;
      const wrongs = [
        `${ans1 - step}, ${ans2}`,
        `${ans1}, ${ans2 + step}`,
        `${ans1 + step}, ${ans2 - step}`,
        `${ans2}, ${ans1}`,
        `${ans1 + 1}, ${ans2 + 1}`
      ];
      const ch = H.choices(R, correct, wrongs);
      const color = R.pick(['파랑', '초록', '노랑', '분홍']);

      return {
        question: '규칙에 따라 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumDiagE98H',
          input: { mode: 'chain', items, color }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${step}$씩 커지는 규칙이므로 ㉠은 $${ans1}$, ㉡은 $${ans2}$이다.`
      };
    }
  });

  // 묶음 14 (문항 34): 규칙에 따라 뛰어 세어 빈칸 채우기 (2단계)
  T.push({
    id: 'w40115',
    name: '규칙에 따라 뛰어 세기 (2)',
    pages: [34],
    level: 2,
    gen(R) {
      const k = R.int(1, 5);
      const target = k * 10000;
      const step = R.pick([1, 10, 100]);
      const seq = [target - 4 * step, target - 3 * step, target - 2 * step, target - step, target];
      const items = [seq[0], seq[1], '㉠', seq[3], '㉡'];
      const ans1 = seq[2], ans2 = seq[4];

      const correct = `${ans1}, ${ans2}`;
      const wrongs = [
        `${ans1 - step}, ${ans2}`,
        `${ans1}, ${ans2 - step}`,
        `${ans1 + step}, ${ans2}`,
        `${ans2}, ${ans1}`,
        `${ans1}, ${ans2 / 10}`
      ];
      const ch = H.choices(R, correct, wrongs);
      const color = R.pick(['파랑', '초록', '노랑']);

      return {
        question: '규칙에 따라 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumDiagE98H',
          input: { mode: 'chain', items, color }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${step}$씩 커지는 규칙이므로 ㉠은 $${ans1}$, ㉡은 $${ans2}$이다.`
      };
    }
  });

  // 묶음 15 (문항 35, 36): 10000은 얼마보다 얼마 큰 수인지 알아보기 (3단계)
  T.push({
    id: 'w40116',
    name: '10000보다 얼마 작은 수 알아보기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const mult = R.pick([1, 2, 3, 5]);
      const target = 10000 * mult;
      const mode = R.int(1, 2);

      if (mode === 1) {
        const d = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        const s1 = d[0] * 1000 * mult, s2 = d[1] * 1000 * mult, s3 = d[2] * 1000 * mult;
        const a1 = target - s1, a2 = target - s2, a3 = target - s3;
        const correct = `${a1}, ${a2}, ${a3}`;
        const wrongs = [
          `${a1 + 1000 * mult}, ${a2}, ${a3}`,
          `${a1}, ${a2 + 1000 * mult}, ${a3}`,
          `${a1}, ${a2}, ${a3 + 1000 * mult}`,
          `${s1}, ${s2}, ${s3}`,
          `${a2}, ${a1}, ${a3}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawNumDiagE98H',
            input: {
              mode: 'bracket',
              left: `${target}은`,
              lines: [
                `[㉠]보다 ${s1} 큰 수`,
                `[㉡]보다 ${s2} 큰 수`,
                `[㉢]보다 ${s3} 큰 수`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${target}$은 $${a1}$보다 $${s1}$, $${a2}$보다 $${s2}$, $${a3}$보다 $${s3}$ 큰 수이다.`
        };
      } else {
        const step1 = R.pick([1000, 2000, 3000, 100, 200]) * mult;
        const base1 = target - step1;
        const step2 = R.pick([100, 10, 1].filter(x => x * mult !== step1)) * mult;
        const base2 = target - step2;

        const correct = `${step1}, ${base2}`;
        const wrongs = [
          `${step1 / 10}, ${base2}`,
          `${step1}, ${target - step2 * 10}`,
          `${base1}, ${step2}`,
          `${step1 * 10}, ${base2}`,
          `${step1}, ${base2 - 100 * mult}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawNumDiagE98H',
            input: {
              mode: 'textBox',
              lines: [
                `${target}은 ${base1}보다 [㉠] 큰 수이고,`,
                `[㉡]보다 ${step2} 큰 수입니다.`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${target}$은 $${base1}$보다 $${step1}$ 큰 수이고, $${base2}$보다 $${step2}$ 큰 수이다.`
        };
      }
    }
  });

  // 묶음 16 (문항 37): 10000은 몇의 몇 배인지 단답 (2단계)
  T.push({
    id: 'w40117',
    name: '10000이 몇의 몇 배인지 구하기',
    pages: [37],
    level: 2,
    gen(R) {
      const k = R.int(1, 9);
      const target = k * 10000;
      const unit = R.pick([1000, 100, 10, 1]);
      const ans = target / unit;
      return {
        question: '다음에서 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawNumDiagE98H',
          input: {
            mode: 'textBox',
            lines: [`${target}은 ${unit}의 [□]배입니다.`]
          }
        },
        answer: ans,
        solution: `$${target}$은 $${unit}$의 $${ans}$배이다.`
      };
    }
  });

  // 묶음 17 (문항 38): 10000은 1000, 100, 10, 1의 몇 배인지 괄호 그림 (3단계)
  T.push({
    id: 'w40118',
    name: '10000과 1000, 100, 10, 1의 배수 관계',
    pages: [38],
    level: 3,
    gen(R) {
      const k = R.int(1, 9);
      const target = k * 10000;
      const a1 = k * 10, a2 = k * 100, a3 = k * 1000, a4 = k * 10000;
      const correct = `${a1}, ${a2}, ${a3}, ${a4}`;
      const wrongs = [
        `${k}, ${a1}, ${a2}, ${a3}`,
        `${a2}, ${a3}, ${a4}, ${a4 * 10}`,
        `${a4}, ${a3}, ${a2}, ${a1}`,
        `${a1}, ${a2}, ${a4}, ${a3}`,
        `${a1 * 10}, ${a2}, ${a3}, ${a4}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumDiagE98H',
          input: {
            mode: 'bracket',
            left: `${target}은`,
            items: [
              '1000의 [㉠]',
              '100의 [㉡]',
              '10의 [㉢]',
              '1의 [㉣]'
            ],
            right: '배입니다.'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${target}$은 $1000$의 $${a1}$배, $100$의 $${a2}$배, $10$의 $${a3}$배, $1$의 $${a4}$배이다.`
      };
    }
  });

  // 묶음 18 (문항 39, 40): 10000원으로 물건을 사고 남은 값 구하기 문장제 (4단계)
  T.push({
    id: 'w40119',
    name: '10000원으로 물건을 살 때 다른 물건의 가격 구하기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const name = R.pick(['지원이', '수림이', '민준이', '서연이', '하준이', '도윤이']);
      const item1 = R.pick(['생일 카드', '공책', '색연필', '연필 묶음', '스케치북']);
      const item2 = R.pick(['선물', '필통', '동화책', '인형', '장난감']);
      const total = R.pick([10000, 20000, 30000, 50000]);
      const p2 = R.int(1, (total / 1000) - 1) * 1000;
      const ans = total - p2;

      return {
        question: `${name}는 $${total}$원을 모두 이용하여 ${item1}${H.josa(item1, '과와')} $${p2}$원짜리 ${item2}${H.josa(item2, '을를')} 샀습니다. ${name}가 산 ${item1}의 가격은 몇 원인지 구하세요.`,
        answer: ans,
        solution: `$${total}$원에서 $${p2}$원을 빼면 ${item1}의 가격은 $${total} - ${p2} = ${ans}$(원)이다.`
      };
    }
  });

  // 묶음 20 (문항 43, 44): 밑줄 친 숫자가 나타내는 값이 같은 수 찾기 (3단계)
  T.push({
    id: 'w40120',
    name: '다섯 자리 수에서 밑줄 친 숫자가 나타내는 값이 같은 수 찾기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const targetDigit = R.int(2, 9);
      const targetPos = R.int(0, 3); // 0:만, 1:천, 2:백, 3:십

      function makeNumWithDigitAt(digit, pos) {
        const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== digit);
        const picked = R.sample(pool, 4);
        picked.splice(pos, 0, digit);
        return picked.join('');
      }

      const mainNum = makeNumWithDigitAt(targetDigit, targetPos);
      const ansNum = makeNumWithDigitAt(targetDigit, targetPos);

      const otherPositions = [0, 1, 2, 3, 4].filter(p => p !== targetPos);
      const wrongNums = otherPositions.map(p => makeNumWithDigitAt(targetDigit, p));

      const allChoices = R.shuffle([
        { text: ansNum, uIdx: targetPos, isCorrect: true },
        ...wrongNums.map((txt, idx) => ({ text: txt, uIdx: otherPositions[idx], isCorrect: false }))
      ]);

      const ansIdx = allChoices.findIndex(x => x.isCorrect) + 1;
      const placeNames = ['만', '천', '백', '십', '일'];
      const placeValues = [10000, 1000, 100, 10, 1];
      const val = targetDigit * placeValues[targetPos];

      return {
        question: `다음 수에서 밑줄 친 숫자 $${targetDigit}$${H.josa(targetDigit, '이가')} 나타내는 값과 $${mainNum}$에서 숫자 $${targetDigit}$${H.josa(targetDigit, '이')} 나타내는 값이 같은 것을 고르세요.`,
        figure: {
          tool: 'drawUnderlineNumE109H',
          input: {
            mode: 'choices5',
            items: allChoices.map(x => ({ text: x.text, uIdx: x.uIdx }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx,
        solution: `$${mainNum}$에서 숫자 $${targetDigit}$${H.josa(targetDigit, '은는')} ${placeNames[targetPos]}의 자리 숫자이므로 $${val}$을 나타낸다. 따라서 나타내는 값이 같은 것은 ${['①', '②', '③', '④', '⑤'][ansIdx - 1]}이다.`
      };
    }
  });

  // 묶음 21 (문항 45, 46): 수직선에서 화살표가 가리키는 수와 가장 가까운 수 찾기 (3단계)
  T.push({
    id: 'w40121',
    name: '수직선에서 화살표가 가리키는 수 어림하기',
    pages: [45, 46],
    level: 3,
    gen(R) {
      const startMan = R.int(0, 4);
      const labels = [0, 1, 2, 3].map(i => String((startMan + i) * 10000));
      const arrowIdx = R.pick([1, 2, 3]);
      const tickVal = (startMan + arrowIdx) * 10000;
      const side = R.pick(['left', 'right']);

      let offset;
      if (side === 'left') {
        offset = R.pick([-3500, -3200, -2900, -2600]);
      } else {
        offset = R.pick([2600, 2900, 3200, 3500]);
      }
      if (arrowIdx === 3 && offset > 0) offset = -offset;
      const useSide = offset < 0 ? 'left' : 'right';
      const correctVal = tickVal + offset;

      const wrongPool = [
        tickVal - offset * 2,
        tickVal + (side === 'left' ? 4500 : -4500),
        tickVal + (side === 'left' ? -6500 : 6500),
        tickVal + (side === 'left' ? -8800 : 8500),
        (startMan + ((arrowIdx % 3) + 1)) * 10000 + (side === 'left' ? 2500 : -2500)
      ].concat([2000, 5500, 14500, 17000, 23500, 27000].map(x => startMan * 10000 + x)).filter(v => v > startMan * 10000 && v < (startMan + 3) * 10000 + 5000 && Math.abs(v - correctVal) >= 2000);

      const ch = H.choices(R, String(correctVal), wrongPool.map(String));

      return {
        question: '수직선에서 화살표 ㉠이 가리키는 수와 가장 가까운 수를 고르세요.',
        figure: {
          tool: 'drawBigNumFlowE110H',
          input: {
            mode: 'numberLine',
            divisions: 3,
            labels: labels.map((text, i) => ({ idx: i, text })),
            arrows: [{ idx: arrowIdx + offset / 10000, label: '㉠' }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `화살표는 $${tickVal}$에서 ${useSide === 'left' ? '왼쪽' : '오른쪽'}으로 조금 떨어진 곳에 있으므로 가장 가까운 수는 $${correctVal}$이다.`
      };
    }
  });

  // 묶음 22 (문항 47, 48): 천만 단위 수의 자릿값 표와 각 자리 수의 합 (3단계)
  T.push({
    id: 'w40122',
    name: '천만 자리 수의 자릿값 표와 각 자리 숫자가 나타내는 값의 합',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const d = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const num = d[0] * 10000000 + d[1] * 1000000 + d[2] * 100000 + d[3] * 10000;
      const v0 = d[0] * 10000000, v1 = d[1] * 1000000, v2 = d[2] * 100000, v3 = d[3] * 10000;

      const mode = R.int(1, 2);
      if (mode === 1) {
        // 문항 47형: 표에 ㉠, ㉡, 식에 ㉢, ㉣
        const correct = `${d[1]}, ${d[3]}, ${v0}, ${v2}`;
        const wrongs = [
          `${v1}, ${v3}, ${v0}, ${v2}`,
          `${d[1]}, ${d[3]}, ${v0 / 10}, ${v2}`,
          `${d[1]}, ${d[3]}, ${v0}, ${v2 / 10}`,
          `${d[1]}, ${d[3]}, ${d[0]}, ${d[2]}`,
          `${d[3]}, ${d[1]}, ${v2}, ${v0}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$${num}$을 표와 식으로 나타낸 것입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawPlaceDiagE109H',
            input: {
              mode: 'placeTable',
              digits: [d[0], '[㉠]', d[2], '[㉡]', 0, 0, 0, 0],
              eqLines: [
                `${num} = [㉢] + ${v1}`,
                `+ [㉣] + ${v3}`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `백만의 자리 숫자 ㉠은 $${d[1]}$, 만의 자리 숫자 ㉡은 $${d[3]}$이고, 천만의 자리 숫자가 나타내는 값 ㉢은 $${v0}$, 십만의 자리 숫자가 나타내는 값 ㉣은 $${v2}$이다.`
        };
      } else {
        // 문항 48형: 표는 모두 숫자, 식에 ㉠, ㉡, ㉢, ㉣
        const correct = `${v0}, ${v1}, ${v2}, ${v3}`;
        const wrongs = [
          `${v0 / 10}, ${v1}, ${v2}, ${v3}`,
          `${v0}, ${v1 / 10}, ${v2}, ${v3}`,
          `${v0}, ${v1}, ${v2}, ${v3 / 10}`,
          `${d[0]}, ${d[1]}, ${d[2]}, ${d[3]}`,
          `${v0}, ${v2}, ${v1}, ${v3}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '표를 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawPlaceDiagE109H',
            input: {
              mode: 'placeTable',
              digits: [d[0], d[1], d[2], d[3], 0, 0, 0, 0],
              eqLines: [
                `${num} = [㉠] + [㉡]`,
                `+ [㉢] + [㉣]`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${num} = ${v0} + ${v1} + ${v2} + ${v3}$이므로 차례로 $${v0}$, $${v1}$, $${v2}$, $${v3}$이다.`
        };
      }
    }
  });

  // 묶음 23 (문항 49, 50, 51, 52): 만이 몇 개인 수(십만, 백만, 천만 단위) 쓰고 읽기 (2단계)
  T.push({
    id: 'w40123',
    name: '만이 몇 개인 수 쓰고 읽기',
    pages: [49, 50, 51, 52],
    level: 2,
    gen(R) {
      const len = R.pick([3, 4]);
      let k;
      if (len === 3) {
        const d1 = R.int(1, 9);
        const d2 = R.int(0, 9);
        const d3 = R.int(1, 9);
        k = d1 * 100 + d2 * 10 + d3;
      } else {
        const d1 = R.int(1, 9);
        const d2 = R.pick([0, R.int(1, 9)]);
        const d3 = d2 === 0 ? R.int(1, 9) : 0;
        const d4 = R.int(1, 9);
        k = d1 * 1000 + d2 * 100 + d3 * 10 + d4;
      }

      const num = k * 10000;
      const kor = readUnder10000(k) + '만';
      const correct = `${num}, ${kor}`;

      const kWrong1 = k + 10;
      const kWrong2 = k + 100;
      const wrongs = [
        `${num / 10}, ${kor}`,
        `${num * 10}, ${kor}`,
        `${num}, ${readUnder10000(kWrong1)}만`,
        `${num / 10}, ${readUnder10000(kWrong2)}만`,
        `${k * 1000}, ${readUnder10000(k)}천`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumCardBoxE109H',
          input: {
            mode: 'textBox',
            lines: [
              `만이 ${k}개이면 [㉠] 또는 ${k}만이라`,
              `쓰고, [㉡]이라고 읽습니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `만이 $${k}$개이면 $${num}$이라 쓰고 ${kor}이라고 읽는다.`
      };
    }
  });

  // 묶음 24 (문항 53, 54, 55, 56): 십만·백만·천만 단위에서 나타내는 수가 다른 하나 찾기 (3단계)
  T.push({
    id: 'w40124',
    name: '십만, 백만, 천만 단위에서 나타내는 수가 다른 것 찾기',
    pages: [53, 54, 55, 56],
    level: 3,
    gen(R) {
      const k = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 25, 30, 45]);
      const target = k * 1000000; // k백만
      const kor = readUnder10000(k * 100) + '만';

      const truePool = [
        kor,
        `$10000$이 $${k * 100}$개인 수`,
        `$10$만이 $${k * 10}$개인 수`,
        `$100$만이 $${k}$개인 수`,
        `$10$만의 $${k * 10}$배인 수`,
        `$1$만의 $${k * 100}$배인 수`,
        `$1000$이 $${k * 1000}$개인 수`
      ];

      const falseObj = R.pick([
        { text: `$10000$이 $${k * 10}$개인 수`, val: `${k * 10}만` },
        { text: `$1$만이 $${k * 10}$개인 수`, val: `${k * 10}만` },
        { text: `$10$이 $${k * 1000}$개인 수`, val: `${k}만` },
        { text: `$10$만이 $${k}$개인 수`, val: `${k * 10}만` },
        { text: `$100$만이 $${k * 10}$개인 수`, val: `${k * 1000}만` }
      ]);

      const trues = R.sample(truePool, 4);
      const ch = H.choices(R, falseObj.text, trues);

      return {
        question: '다음 중 나타내는 수가 다른 하나를 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${falseObj.text}는 $${falseObj.val}$을 나타내고, 나머지는 모두 $${k * 100}$만($${target}$)을 나타낸다.`
      };
    }
  });

  // 묶음 25 (문항 57, 58): 숫자 k가 나타내는 값이 주어진 큰 수 찾기 (3단계)
  T.push({
    id: 'w40125',
    name: '숫자가 나타내는 값이 주어진 수 찾기',
    pages: [57, 58],
    level: 3,
    gen(R) {
      const targetDigit = R.int(2, 9);
      const pow = R.pick([4, 5, 6, 7]); // 10^4(만) ~ 10^7(천만)
      const targetVal = targetDigit * Math.pow(10, pow);
      const numLen = 8; // 여덟 자리 수 (천만 단위)
      const targetIdx = numLen - 1 - pow; // 왼쪽에서부터의 인덱스

      function make8DigitWith(digit, pos) {
        const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== digit);
        const picked = R.sample(pool, 7);
        picked.splice(pos, 0, digit);
        return picked.join('');
      }

      const correctNum = make8DigitWith(targetDigit, targetIdx);
      const otherPositions = [0, 1, 2, 3, 4, 5, 6, 7].filter(p => p !== targetIdx);
      const wrongPositions = R.sample(otherPositions, 5);
      const wrongNums = wrongPositions.map(p => make8DigitWith(targetDigit, p));

      const ch = H.choices(R, correctNum, wrongNums);
      const placeNameMap = {
        4: '만',
        5: '십만',
        6: '백만',
        7: '천만'
      };

      return {
        question: `다음 수에서 숫자 $${targetDigit}$${H.josa(targetDigit, '이가')} 나타내는 수가 $${targetVal}$인 수를 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `숫자 $${targetDigit}$${H.josa(targetDigit, '이가')} $${targetVal}$을 나타내려면 ${placeNameMap[pow]}의 자리 숫자가 $${targetDigit}$이어야 하므로 정답은 $${correctNum}$이다.`
      };
    }
  });

  return {
    unit: 'w401',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w401',e)}}
