// ---- w409
if(!CALLS['w409']){CALLS['w409']=1;try{
/**
 * drawBase10Divw409(input) : 수 모형(백 모형 1개 + 십 모형 t개)을 십 모형 묶음으로 나누는 그림과 가로식·세로 나눗셈 빈칸을 그린다.
 * 필드: { d: number(30 등 몇십), q: number(묶음 수, 3~6), blanks: [string, string, string] (예: ['㉠','㉡','㉢']) }
 * 예시: { d: 30, q: 4, blanks: ['㉠','㉡','㉢'] }
 */
function drawBase10Divw409(input) {
  const d = Number(input.d) || 30;
  const q = Number(input.q) || 4;
  const dividend = d * q;
  const tTotal = dividend / 10;
  const tExtra = tTotal - 10;
  const bpt = d / 10;
  const bl = input.blanks || ['㉠', '㉡', '㉢'];

  const W = 336, H = 205;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const hx = 14, hy = 16, hSize = 44;
  s += `<rect x="${hx}" y="${hy}" width="${hSize}" height="${hSize}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>`;
  for (let i = 1; i < 10; i++) {
    const p = (hSize / 10) * i;
    s += `<line x1="${hx + p}" y1="${hy}" x2="${hx + p}" y2="${hy + hSize}" stroke="#176E5C" stroke-width="0.6"/>`;
    s += `<line x1="${hx}" y1="${hy + p}" x2="${hx + hSize}" y2="${hy + p}" stroke="#176E5C" stroke-width="0.6"/>`;
  }

  const barW = 5, barGap = 2.5;
  for (let i = 0; i < tExtra; i++) {
    const bx = hx + hSize + 7 + i * (barW + barGap);
    s += `<rect x="${bx}" y="${hy}" width="${barW}" height="${hSize}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1"/>`;
    for (let k = 1; k < 10; k++) {
      const py = hy + (hSize / 10) * k;
      s += `<line x1="${bx}" y1="${py}" x2="${bx + barW}" y2="${py}" stroke="#176E5C" stroke-width="0.5"/>`;
    }
  }

  const ax = hx + hSize + 7 + tExtra * (barW + barGap) + 6;
  const ay = hy + hSize / 2;
  s += `<line x1="${ax}" y1="${ay}" x2="${ax + 14}" y2="${ay}" stroke="#ED764B" stroke-width="2.5"/>`;
  s += `<polygon points="${ax + 19},${ay} ${ax + 12},${ay - 5} ${ax + 12},${ay + 5}" fill="#ED764B"/>`;

  const gx0 = ax + 26;
  const gPad = 3, gGap = 6;
  const gW = bpt * barW + (bpt - 1) * 2 + gPad * 2;
  for (let g = 0; g < q; g++) {
    const gx = gx0 + g * (gW + gGap);
    s += `<rect x="${gx}" y="${hy - 4}" width="${gW}" height="${hSize + 8}" rx="4" fill="none" stroke="#E2553A" stroke-width="1.3" stroke-dasharray="3,2"/>`;
    for (let b = 0; b < bpt; b++) {
      const bx = gx + gPad + b * (barW + 2);
      s += `<rect x="${bx}" y="${hy}" width="${barW}" height="${hSize}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1"/>`;
      for (let k = 1; k < 10; k++) {
        const py = hy + (hSize / 10) * k;
        s += `<line x1="${bx}" y1="${py}" x2="${bx + barW}" y2="${py}" stroke="#176E5C" stroke-width="0.5"/>`;
      }
    }
  }

  function drawBox(x, y, w, h, label) {
    let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    if (label && label !== '□') {
      out += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${label}</text>`;
    }
    return out;
  }

  s += `<text x="16" y="136" font-family="sans-serif" font-size="18" fill="#1B3A5B">${dividend} ÷ ${d} =</text>`;
  s += drawBox(118, 116, 34, 28, bl[0]);

  const vx = 228, vy = 114;
  s += drawBox(vx + 36, vy - 34, 34, 28, bl[1]);
  s += `<text x="${vx - 10}" y="${vy + 22}" font-family="sans-serif" font-size="18" fill="#1B3A5B" text-anchor="end">${d}</text>`;
  s += `<path d="M ${vx - 4} ${vy} Q ${vx + 4} ${vy + 14} ${vx - 4} ${vy + 28}" fill="none" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<line x1="${vx - 4}" y1="${vy}" x2="${vx + 76}" y2="${vy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  const dStr = String(dividend);
  for (let i = 0; i < dStr.length; i++) {
    s += `<text x="${vx + 16 + i * 20}" y="${vy + 22}" font-family="sans-serif" font-size="18" fill="#1B3A5B" text-anchor="middle">${dStr[i]}</text>`;
  }
  s += drawBox(vx + 8, vy + 32, 64, 28, bl[2]);
  s += `<line x1="${vx - 6}" y1="${vy + 66}" x2="${vx + 76}" y2="${vy + 66}" stroke="#1B3A5B" stroke-width="1.5"/>`;
  s += `<text x="${vx + 56}" y="${vy + 86}" font-family="sans-serif" font-size="18" fill="#1B3A5B" text-anchor="middle">0</text>`;

  s += `</svg>`;
  return s;
}

/**
 * drawEstMulw409(input) : 세 자리 수 × 두 자리 수의 어림 곱셈 가로 빈칸 식과 실제 세로셈 상자를 함께 그린다.
 * 필드: { a: number, b: number, blanks: [string, string, string, string] }
 * 예시: { a: 379, b: 42, blanks: ['㉠','㉡','㉢','㉣'] }
 */
function drawEstMulw409(input) {
  const a = Number(input.a) || 379;
  const b = Number(input.b) || 42;
  const bl = input.blanks || ['㉠', '㉡', '㉢', '㉣'];
  const W = 320, H = 205;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function drawBox(x, y, w, h, label, fill) {
    let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill || '#D9F0E9'}" stroke="#176E5C" stroke-width="1.5"/>`;
    if (label && label !== '□') {
      out += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${label}</text>`;
    }
    return out;
  }

  s += `<text x="108" y="32" font-family="sans-serif" font-size="18" fill="#1B3A5B" text-anchor="end">${a} × ${b} =</text>`;
  s += drawBox(116, 12, 58, 28, bl[0]);
  s += `<text x="188" y="32" font-family="sans-serif" font-size="18" fill="#1B3A5B" text-anchor="middle">×</text>`;
  s += drawBox(202, 12, 54, 28, bl[1]);

  s += `<text x="108" y="68" font-family="sans-serif" font-size="18" fill="#1B3A5B" text-anchor="end">=</text>`;
  s += drawBox(116, 48, 86, 28, bl[2]);

  const bx = 95, by = 90, bw = 130, bh = 104;
  s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="6" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
  const aStr = String(a), bStr = String(b);
  for (let i = 0; i < 3; i++) {
    s += `<text x="${bx + 54 + i * 22}" y="${by + 26}" font-family="sans-serif" font-size="18" fill="#1B3A5B" text-anchor="middle">${aStr[i]}</text>`;
  }
  s += `<text x="${bx + 28}" y="${by + 50}" font-family="sans-serif" font-size="18" fill="#1B3A5B" text-anchor="middle">×</text>`;
  for (let i = 0; i < 2; i++) {
    s += `<text x="${bx + 76 + i * 22}" y="${by + 50}" font-family="sans-serif" font-size="18" fill="#1B3A5B" text-anchor="middle">${bStr[i]}</text>`;
  }
  s += `<line x1="${bx + 14}" y1="${by + 58}" x2="${bx + bw - 14}" y2="${by + 58}" stroke="#176E5C" stroke-width="1.6"/>`;
  s += drawBox(bx + 22, by + 66, 86, 28, bl[3], '#D9F0E9');

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawBase10Divw409,
  drawEstMulw409
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2) - 3단계
  T.push({
    id: 'w40901',
    name: '몫이 두 자리 수인 나눗셈 고르기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      function makeOneDigit() {
        const d = R.int(18, 89);
        const q = R.int(3, 9);
        const r = R.int(0, d - 1);
        const a = d * q + r;
        if (a < 100 || a >= d * 10) return makeOneDigit();
        return { a, d, q, expr: `${a} ÷ ${d}`, tex: `$${a} \\div ${d}$` };
      }
      function makeTwoDigit() {
        const d = R.int(12, 48);
        const q = R.int(11, Math.min(35, Math.floor(980 / d)));
        const r = R.int(0, d - 1);
        const a = d * q + r;
        if (a < 100 || a > 999 || a < d * 10) return makeTwoDigit();
        return { a, d, q, expr: `${a} ÷ ${d}`, tex: `$${a} \\div ${d}$` };
      }

      if (R.int(0, 1) === 0) {
        const labels = ['가', '나', '다', '라'];
        const idxs = R.sample([0, 1, 2, 3], 2).sort((x, y) => x - y);
        const items = [];
        for (let i = 0; i < 4; i++) {
          const it = idxs.includes(i) ? makeTwoDigit() : makeOneDigit();
          items.push({ label: labels[i], ...it });
        }
        const ansStr = `${labels[idxs[0]]}, ${labels[idxs[1]]}`;
        const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
        const wrongs = allPairs.filter(p => p !== ansStr);
        const { choices, answer } = H.choices(R, ansStr, wrongs);
        return {
          question: '몫이 두 자리 수인 나눗셈을 모두 고른 것을 고르세요.',
          figure: {
            tool: 'drawMulBoxE116H',
            input: {
              mode: 'eqBox',
              boxed: true,
              cols: 2,
              lines: items.map(x => `${x.label}. ${x.expr}`)
            }
          },
          choices,
          answer,
          solution: items.map(x => `${x.label}. $${x.a} \\div ${x.d}$의 몫은 $${x.q}$`).join(', ') + `이므로 몫이 두 자리 수인 것은 ${ansStr}이다.`
        };
      } else {
        const twoItem = makeTwoDigit();
        const oneItems = [];
        const used = new Set([twoItem.expr]);
        while (oneItems.length < 4) {
          const it = makeOneDigit();
          if (!used.has(it.expr)) {
            used.add(it.expr);
            oneItems.push(it);
          }
        }
        const { choices, answer } = H.choices(R, twoItem.tex, oneItems.map(x => x.tex));
        return {
          question: '몫이 두 자리 수인 나눗셈을 고르세요.',
          choices,
          answer,
          solution: `${twoItem.tex}의 몫은 $${twoItem.q}$이므로 두 자리 수이다.`
        };
      }
    }
  });

  // 묶음 2 (문항 3, 4) - 3단계
  T.push({
    id: 'w40902',
    name: '몫과 나머지를 바르게 구한 친구 찾기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const names = R.sample(['수진', '주형', '태양', '슬기', '민호', '지우', '하린', '도윤'], 5);
      const d = R.int(14, 34);
      const q = R.int(14, 28);
      const r = R.int(2, d - 3);
      const a = d * q + r;
      const rightName = names[0];
      const wrongName = names[1];
      const showOrder = R.shuffle([
        { name: rightName, q, r },
        { name: wrongName, q: q - 1, r: r + d },
        { name: names[2], q: q + 1, r },
        { name: names[3], q, r: r + 1 },
        { name: names[4], q: q - 1, r }
      ]);
      const { choices, answer } = H.choices(R, rightName, names.slice(1));
      return {
        question: `$${a} \\div ${d}$의 몫과 나머지를 바르게 구한 친구의 이름을 고르세요.`,
        figure: {
          tool: 'drawMulBoxE116H',
          input: {
            mode: 'eqBox',
            boxed: true,
            lines: showOrder.map(p => `${p.name}: 몫은 ${p.q}이고 나머지는 ${p.r}이야.`)
          }
        },
        choices,
        answer,
        solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다. 나머지는 나누는 수보다 작아야 하므로 바르게 구한 친구는 ${rightName}이다.`
      };
    }
  });

  // 묶음 3 (문항 5, 6) - 4단계
  T.push({
    id: 'w40903',
    name: '테이프나 끈을 잘라 나누어 주기 (몫과 나머지)',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      const d = R.int(24, 48);
      const q = R.int(14, 26);
      const r = R.int(6, d - 4);
      const total = d * q + r;
      const item = R.pick(['끈', '리본', '색 테이프', '털실']);

      if (mode === 0) {
        const correct = `$${q}$명, $${r}\\text{ cm}$`;
        const wrongs = [
          `$${q - 1}$명, $${r + d}\\text{ cm}$`,
          `$${q + 1}$명, $${r}\\text{ cm}$`,
          `$${q}$명, $${d - r}\\text{ cm}$`,
          `$${r}$명, $${q}\\text{ cm}$`,
          `$${q + 2}$명, $${r - 2}\\text{ cm}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `$${total}\\text{ cm}$의 ${item}${H.josa(item, '을를')} 한 사람에게 $${d}\\text{ cm}$씩 나누어 주려고 합니다. 몇 명에게 줄 수 있고, 몇 $\\text{cm}$가 남는지 차례로 짝 지은 것을 고르세요.`,
          choices,
          answer,
          solution: `$${total} \\div ${d} = ${q} \\cdots ${r}$이므로 $${q}$명에게 줄 수 있고, $${r}\\text{ cm}$가 남는다.`
        };
      } else {
        const correct = `$${q}$개, $${r}\\text{ cm}$`;
        const wrongs = [
          `$${q - 1}$개, $${r + d}\\text{ cm}$`,
          `$${q + 1}$개, $${r}\\text{ cm}$`,
          `$${q}$개, $${d - r}\\text{ cm}$`,
          `$${r}$개, $${q}\\text{ cm}$`,
          `$${q + 2}$개, $${r - 2}\\text{ cm}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `길이가 $${total}\\text{ cm}$인 ${item}${H.josa(item, '을를')} 한 도막이 $${d}\\text{ cm}$씩 되게 잘랐습니다. $${d}\\text{ cm}$짜리 도막이 몇 개 생기고, 남은 ${item}의 길이는 몇 $\\text{cm}$인지 차례로 짝 지은 것을 고르세요.`,
          choices,
          answer,
          solution: `$${total} \\div ${d} = ${q} \\cdots ${r}$이므로 도막은 $${q}$개 생기고, 남은 길이는 $${r}\\text{ cm}$이다.`
        };
      }
    }
  });

  // 묶음 4 (문항 7, 8) - 4단계
  T.push({
    id: 'w40904',
    name: '수 카드로 가장 큰 세 자리 수와 가장 작은 두 자리 수 만들어 나누기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const digits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const sorted = digits.slice().sort((a, b) => a - b);
      const d = sorted[0] * 10 + sorted[1];
      const a = sorted[4] * 100 + sorted[3] * 10 + sorted[2];
      const q = Math.floor(a / d);
      const r = a % d;
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q - 1}$, 나머지: $${r + 2}$`,
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${(r + 3) % d || 1}$`,
        `몫: $${q + 2}$, 나머지: $${(r + 1) % d || 2}$`,
        `몫: $${q - 2 > 0 ? q - 2 : q + 3}$, 나머지: $${(r + 5) % d || 3}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '수 카드를 한 번씩만 사용하여 가장 큰 세 자리 수와 가장 작은 두 자리 수를 만들었을 때, (세 자리 수) $\\div$ (두 자리 수)의 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'cards',
            cards: digits
          }
        },
        choices,
        answer,
        solution: `가장 큰 세 자리 수는 $${a}$이고 가장 작은 두 자리 수는 $${d}$이다. $${a} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 5 (문항 9, 10) - 3단계
  T.push({
    id: 'w40905',
    name: '수 모형을 이용하여 몇백몇십 ÷ 몇십 계산하기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const pairs = [
        [30, 4], [30, 5], [30, 6],
        [40, 3], [40, 4],
        [50, 3]
      ];
      const [d, q] = R.pick(pairs);
      const dividend = d * q;
      const correct = `$${q}$, $${q}$, $${dividend}$`;
      const wrongs = [
        `$${q}$, $${q * 10}$, $${dividend}$`,
        `$${q}$, $${q}$, $${dividend / 10}$`,
        `$${q * 10}$, $${q * 10}$, $${dividend}$`,
        `$${q + 1}$, $${q + 1}$, $${dividend}$`,
        `$${q - 1}$, $${q - 1}$, $${d * (q - 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `수 모형을 이용하여 $${dividend} \\div ${d}$${H.josa(d, '을를')} 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawBase10Divw409',
          input: {
            d,
            q,
            blanks: ['㉠', '㉡', '㉢']
          }
        },
        choices,
        answer,
        solution: `$${dividend}$을 $${d}$씩 묶으면 $${q}$묶음이므로 ㉠ $= ${q}$, ㉡ $= ${q}$이고, $${d} \\times ${q} = ${dividend}$이므로 ㉢ $= ${dividend}$이다.`
      };
    }
  });

  // 묶음 6 (문항 11) - 2단계
  T.push({
    id: 'w40906',
    name: '나머지가 없는 몇백몇십 ÷ 몇십 (가로셈)',
    pages: [11],
    level: 2,
    gen(R) {
      const b = R.int(2, 9) * 10;
      const q = R.int(3, 9);
      const a = b * q;
      const bSmall = b / 10;
      const aSmall = a / 10;
      return {
        question: '나눗셈을 계산하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'box',
            style: 'rounded',
            lines: [`${a} ÷ ${b} = [□]`]
          }
        },
        answer: q,
        solution: `$${aSmall} \\div ${bSmall} = ${q}$이므로 $${a} \\div ${b} = ${q}$이다.`
      };
    }
  });

  // 묶음 7 (문항 12) - 2단계
  T.push({
    id: 'w40907',
    name: '나머지가 없는 몇백몇십 ÷ 몇십 (세로셈)',
    pages: [12],
    level: 2,
    gen(R) {
      const d = R.int(2, 9) * 10;
      const q = R.int(3, 9);
      const a = d * q;
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: {
            mode: 'single',
            d,
            dividend: String(a).split('').map(Number)
          }
        },
        answer: q,
        solution: `$${d} \\times ${q} = ${a}$이므로 $${a} \\div ${d}$의 몫은 $${q}$이다.`
      };
    }
  });

  // 묶음 8, 9, 10 (문항 13, 14, 15) - 3단계
  T.push({
    id: 'w40908',
    name: '나머지가 있는 세 자리 수 ÷ 몇십 (세로셈)',
    pages: [13, 14, 15],
    level: 3,
    gen(R) {
      const d = R.int(3, 8) * 10;
      const q = R.int(4, 9);
      const r = R.int(11, d - 3);
      const a = d * q + r;
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q - 1}$, 나머지: $${r + d}$`,
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${d - r > 0 ? d - r : r + 2}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${r + 10 < d ? r + 10 : r - 5}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: {
            mode: 'single',
            d,
            dividend: String(a).split('').map(Number)
          }
        },
        choices,
        answer,
        solution: `$${d} \\times ${q} = ${d * q}$이고 $${a} - ${d * q} = ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 11 (문항 16, 17) - 3단계
  T.push({
    id: 'w40909',
    name: '큰 수를 작은 수로 나눈 몫과 나머지 구하기 (몇십으로 나누기)',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const d = R.int(3, 8) * 10;
      const q = R.int(4, 9);
      const r = R.int(4, d - 3);
      const a = d * q + r;
      const pair = R.int(0, 1) === 0 ? [d, a] : [a, d];
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q - 1}$, 나머지: $${r + d}$`,
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${d - r > 0 ? d - r : r + 2}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q + 2}$, 나머지: $${r + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '큰 수를 작은 수로 나누었을 때의 몫과 나머지를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'box',
            cols: 2,
            lines: [String(pair[0]), String(pair[1])]
          }
        },
        choices,
        answer,
        solution: `$${a} > ${d}$이므로 $${a} \\div ${d} = ${q} \\cdots ${r}$이다. 따라서 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 12 (문항 18, 19) - 4단계
  T.push({
    id: 'w40910',
    name: '몇백몇십 ÷ 몇십의 몫의 크기 비교하기',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const askMax = R.int(0, 1) === 0;
      const qs = R.sample([3, 4, 5, 6, 7, 8, 9], 5).sort((a, b) => a - b);
      const targetQ = askMax ? qs[4] : qs[0];
      const items = qs.map(q => {
        const d = R.int(2, 9) * 10;
        const a = d * q;
        return { q, d, a, tex: `$${a} \\div ${d}$` };
      });
      const targetItem = items.find(x => x.q === targetQ);
      const wrongItems = items.filter(x => x.q !== targetQ);
      const { choices, answer } = H.choices(R, targetItem.tex, wrongItems.map(x => x.tex));
      return {
        question: `다음 나눗셈 중에서 몫이 가장 ${askMax ? '큰' : '작은'} 것을 고르세요.`,
        choices,
        answer,
        solution: items.map(x => `$${x.a} \\div ${x.d} = ${x.q}$`).join(', ') + `이므로 몫이 가장 ${askMax ? '큰' : '작은'} 것은 ${targetItem.tex}이다.`
      };
    }
  });

  // 묶음 13 (문항 20, 21) - 2단계
  T.push({
    id: 'w40911',
    name: '같은 수를 여러 번 빼어 몇백몇십 ÷ 몇십 계산하기',
    pages: [20, 21],
    level: 2,
    gen(R) {
      const d = R.int(2, 6) * 10;
      const q = R.int(4, 7);
      const a = d * q;
      const subChain = Array(q).fill('[㉠]').join(' − ');
      const correct = `$${d}$, $${q}$`;
      const wrongs = [
        `$${q}$, $${d}$`,
        `$${d / 10}$, $${q}$`,
        `$${d}$, $${q + 1}$`,
        `$${d}$, $${q - 1}$`,
        `$${d + 10}$, $${q}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${a} \\div ${d}$${H.josa(d, '을를')} 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMulBoxE116H',
          input: {
            mode: 'eqBox',
            boxed: true,
            lines: [
              `${a} − ${Array(3).fill('[㉠]').join(' − ')}`,
              `− ${Array(q - 3).fill('[㉠]').join(' − ')} = 0`,
              `→ ${a} ÷ ${d} = [㉡]`
            ]
          }
        },
        choices,
        answer,
        solution: `$${a}$에서 $${d}$을 $${q}$번 빼면 $0$이 되므로 ㉠ $= ${d}$, ㉡ $= ${q}$이다.`
      };
    }
  });

  // 묶음 14 (문항 22, 23) - 2단계
  T.push({
    id: 'w40912',
    name: '두 자리 수 ÷ 두 자리 수 세로셈 빈칸 채우기 (나머지 있음)',
    pages: [22, 23],
    level: 2,
    gen(R) {
      const d = R.int(13, 24);
      const q = R.int(3, Math.floor(96 / d));
      const prod = d * q;
      const rMax = Math.min(d - 1, 99 - prod);
      const r = R.int(1, rMax);
      const a = prod + r;
      const correct = `$${q}$, $${prod}$, $${r}$`;
      const wrongs = [
        `$${q - 1}$, $${d * (q - 1)}$, $${r + d}$`,
        `$${q + 1}$, $${d * (q + 1)}$, $${r}$`,
        `$${q}$, $${prod}$, $${r + 1}$`,
        `$${q}$, $${a}$, $${r}$`,
        `$${r}$, $${prod}$, $${q}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE119H',
          input: {
            mode: 'single',
            items: [{
              d: [String(d)],
              dividend: a,
              q: ['㉠'],
              rows: [
                { vals: ['㉡'], line: true },
                { vals: ['㉢'] }
              ]
            }]
          }
        },
        choices,
        answer,
        solution: `$${d} \\times ${q} = ${prod}$이고 $${a} - ${prod} = ${r}$이므로 ㉠ $= ${q}$, ㉡ $= ${prod}$, ㉢ $= ${r}$이다.`
      };
    }
  });

  // 묶음 15 (문항 24) - 2단계
  T.push({
    id: 'w40913',
    name: '나머지가 없는 두 자리 수 ÷ 두 자리 수 계산하기',
    pages: [24],
    level: 2,
    gen(R) {
      const d = R.int(12, 32);
      const q = R.int(3, Math.floor(98 / d));
      const a = d * q;
      return {
        question: '나눗셈을 계산하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'box',
            style: 'rounded',
            lines: [`${a} ÷ ${d} = [□]`]
          }
        },
        answer: q,
        solution: `$${d} \\times ${q} = ${a}$이므로 $${a} \\div ${d} = ${q}$이다.`
      };
    }
  });

  // 묶음 16 (문항 25) - 4단계
  T.push({
    id: 'w40914',
    name: '바르게 계산한 세로 나눗셈 찾기',
    pages: [25],
    level: 4,
    gen(R) {
      function makeRight() {
        const d = R.int(13, 23);
        const q = R.int(3, Math.floor(95 / d));
        const r = R.int(2, Math.min(d - 2, 98 - d * q));
        const a = d * q + r;
        const p = d * q;
        return {
          d,
          dividend: [Math.floor(a / 10), a % 10],
          q: ['', q],
          rows: [
            { vals: [Math.floor(p / 10), p % 10], line: true },
            { vals: r >= 10 ? [Math.floor(r / 10), r % 10] : ['', r] }
          ],
          desc: `$${a} \\div ${d} = ${q} \\cdots ${r}$`
        };
      }
      function makeWrongRemBig() {
        const d = R.int(13, 21);
        const trueQ = R.int(3, Math.floor(92 / d));
        const r = R.int(1, Math.min(d - 2, 97 - d * trueQ));
        const a = d * trueQ + r;
        const wq = trueQ - 1;
        const wp = d * wq;
        const wr = a - wp;
        return {
          d,
          dividend: [Math.floor(a / 10), a % 10],
          q: ['', wq],
          rows: [
            { vals: [Math.floor(wp / 10), wp % 10], line: true },
            { vals: [Math.floor(wr / 10), wr % 10] }
          ],
          desc: `나머지 $${wr}$${H.josa(wr, '이가')} 나누는 수 $${d}$ 이상`
        };
      }
      function makeWrongRemEqual() {
        const d = R.int(13, 21);
        const trueQ = R.int(3, Math.floor(92 / d));
        const a = d * trueQ;
        const wq = trueQ - 1;
        const wp = d * wq;
        const wr = d;
        return {
          d,
          dividend: [Math.floor(a / 10), a % 10],
          q: ['', wq],
          rows: [
            { vals: [Math.floor(wp / 10), wp % 10], line: true },
            { vals: [Math.floor(wr / 10), wr % 10] }
          ],
          desc: `나머지 $${wr}$${H.josa(wr, '이가')} 나누는 수 $${d}$${H.josa(d, '과와')} 같음`
        };
      }

      const labels = ['가', '나', '다'];
      const rightIdx = R.int(0, 2);
      const wrongBuilders = R.shuffle([makeWrongRemBig, makeWrongRemEqual]);
      const items = [];
      let wPtr = 0;
      for (let i = 0; i < 3; i++) {
        const obj = i === rightIdx ? makeRight() : wrongBuilders[wPtr++]();
        items.push({ label: labels[i], ...obj });
      }
      const rightLabel = labels[rightIdx];
      const { choices, answer } = H.choices(R, rightLabel, ['가', '나', '다', '가, 나', '나, 다'].filter(x => x !== rightLabel));
      return {
        question: '바르게 계산한 나눗셈을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: {
            mode: 'multi',
            layout: 'col',
            items
          }
        },
        choices,
        answer,
        solution: `나머지는 나누는 수보다 작아야 하므로 바르게 계산한 나눗셈은 ${rightLabel}(${items[rightIdx].desc})이다.`
      };
    }
  });

  // 묶음 17 (문항 26, 27) - 4단계
  T.push({
    id: 'w40915',
    name: '몫과 나머지가 같은 나눗셈 고르기',
    pages: [26, 27],
    level: 4,
    gen(R) {
      const qr = R.int(2, 4);
      const dRight = R.int(21, Math.floor((98 - qr) / qr));
      const aRight = dRight * qr + qr;
      const rightTex = `$${aRight} \\div ${dRight}$`;

      const wrongs = [];
      const used = new Set([rightTex]);
      while (wrongs.length < 5) {
        const d = R.int(14, 38);
        const q = R.int(2, Math.floor(96 / d));
        let r = R.int(1, Math.min(d - 1, 98 - d * q));
        if (r === q) r = (r % (d - 1)) + 1;
        if (r === q) continue;
        const a = d * q + r;
        const tex = `$${a} \\div ${d}$`;
        if (!used.has(tex)) {
          used.add(tex);
          wrongs.push(tex);
        }
      }
      const { choices, answer } = H.choices(R, rightTex, wrongs);
      return {
        question: '몫과 나머지가 같은 나눗셈을 고르세요.',
        choices,
        answer,
        solution: `$${aRight} \\div ${dRight} = ${qr} \\cdots ${qr}$이므로 몫과 나머지가 모두 $${qr}$${H.josa(qr, '으로')} 같다.`
      };
    }
  });

  // 묶음 18 (문항 28, 29) - 4단계
  T.push({
    id: 'w40916',
    name: '물건을 똑같이 나누어 주기 (두 자리 수 ÷ 두 자리 수)',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const item = R.pick([
        { name: '연필', unit: '자루', target: '학생들' },
        { name: '색종이', unit: '장', target: '친구들' },
        { name: '공책', unit: '권', target: '학생들' },
        { name: '사탕', unit: '개', target: '친구들' },
        { name: '붓', unit: '자루', target: '모둠원들' }
      ]);
      const d = R.int(12, 24);
      const q = R.int(3, Math.floor(96 / d));
      const a = d * q;
      return {
        question: `${item.name} $${a}$${item.unit}를 $${d}$명의 ${item.target}에게 똑같이 나누어 주려고 합니다. 한 명에게 몇 ${item.unit}씩 나누어 줄 수 있는지 구하세요.`,
        answer: q,
        solution: `$${a} \\div ${d} = ${q}$이므로 한 명에게 $${q}$${item.unit}씩 나누어 줄 수 있다.`
      };
    }
  });

  // 묶음 19 (문항 30, 31) - 4단계
  T.push({
    id: 'w40917',
    name: '봉지에 담아 포장할 수 있는 봉지 수 구하기 (두 자리 수 ÷ 두 자리 수)',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const item = R.pick(['빵', '쿠키', '사과', '귤', '도넛', '호두과자']);
      const d = R.int(13, 23);
      const q = R.int(3, Math.floor(95 / d));
      const r = R.int(1, Math.min(d - 1, 98 - d * q));
      const a = d * q + r;
      return {
        question: `${item} $${a}$개를 한 봉지에 $${d}$개씩 담아서 포장하려고 합니다. 몇 봉지까지 포장할 수 있는지 구하세요.`,
        answer: q,
        solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이므로 $${q}$봉지까지 포장할 수 있고 $${r}$개가 남는다.`
      };
    }
  });

  // 묶음 20 (문항 32, 33) - 4단계
  T.push({
    id: 'w40918',
    name: '나누는 수, 몫, 나머지로 어떤 수 구하기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const d = R.int(12, 19);
      const q = R.int(4, Math.floor(94 / d));
      const r = R.int(2, Math.min(d - 1, 98 - d * q));
      const a = d * q + r;
      return {
        question: `어떤 수를 $${d}$${H.josa(d, '으로')} 나누었더니 몫이 $${q}$이고, 나머지가 $${r}$이었습니다. 어떤 수를 구하세요.`,
        answer: a,
        solution: `(어떤 수) $= ${d} \\times ${q} + ${r} = ${d * q} + ${r} = ${a}$이다.`
      };
    }
  });

  // 묶음 21 (문항 34, 35) - 2단계
  T.push({
    id: 'w40919',
    name: '나머지가 없는 세 자리 수 ÷ 두 자리 수 세로셈 빈칸 채우기',
    pages: [34, 35],
    level: 2,
    gen(R) {
      const d = R.int(22, 48);
      const q = R.int(Math.ceil(105 / d), Math.min(9, Math.floor(380 / d)));
      const a = d * q;
      const correct = `$${q}$, $${a}$, $${q}$`;
      const wrongs = [
        `$${q - 1}$, $${d * (q - 1)}$, $${q - 1}$`,
        `$${q + 1}$, $${d * (q + 1)}$, $${q + 1}$`,
        `$${q}$, $${a}$, $${d}$`,
        `$${q}$, $${d}$, $${q}$`,
        `$${q + 1}$, $${a}$, $${q}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE119H',
          input: {
            mode: 'single',
            items: [{
              d: [String(d)],
              dividend: a,
              q: ['㉠'],
              rows: [
                { vals: ['㉡'], line: true },
                { vals: [0] }
              ],
              footerLines: [`→ ${a} ÷ ${d} = [㉢]`]
            }]
          }
        },
        choices,
        answer,
        solution: `$${d} \\times ${q} = ${a}$이므로 ㉠ $= ${q}$, ㉡ $= ${a}$이고, $${a} \\div ${d} = ${q}$이므로 ㉢ $= ${q}$이다.`
      };
    }
  });

  // 묶음 22, 23 (문항 36, 37) - 3단계
  T.push({
    id: 'w40920',
    name: '나머지가 있는 세 자리 수 ÷ 두 자리 수 (몫이 한 자리 수) 세로셈 빈칸',
    pages: [36, 37],
    level: 3,
    gen(R) {
      const d = R.int(16, 64);
      const q = R.int(Math.max(4, Math.ceil(105 / d)), 9);
      const prod = d * q;
      const r = R.int(2, d - 2);
      const a = prod + r;
      const correct = `$${q}$, $${prod}$, $${r}$`;
      const wrongs = [
        `$${q - 1}$, $${d * (q - 1)}$, $${r + d}$`,
        `$${q + 1}$, $${d * (q + 1)}$, $${r}$`,
        `$${q}$, $${prod}$, $${r + 2}$`,
        `$${q}$, $${a}$, $${r}$`,
        `$${r}$, $${prod}$, $${q}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE119H',
          input: {
            mode: 'single',
            items: [{
              d: [String(d)],
              dividend: a,
              q: ['㉠'],
              rows: [
                { vals: ['㉡'], line: true },
                { vals: ['㉢'] }
              ]
            }]
          }
        },
        choices,
        answer,
        solution: `$${d} \\times ${q} = ${prod}$이고 $${a} - ${prod} = ${r}$이므로 ㉠ $= ${q}$, ㉡ $= ${prod}$, ㉢ $= ${r}$이다.`
      };
    }
  });

  // 묶음 24 (문항 38, 39) - 4단계
  T.push({
    id: 'w40921',
    name: '세 자리 수 ÷ 두 자리 수의 계산과 검산식 빈칸 채우기',
    pages: [38, 39],
    level: 4,
    gen(R) {
      if (R.int(0, 1) === 0) {
        const d = R.int(45, 89);
        const q = R.int(5, 9);
        const r = R.int(6, d - 4);
        const a = d * q + r;
        const correct = `$${q}$, $${r}$, $${a}$`;
        const wrongs = [
          `$${r}$, $${q}$, $${a}$`,
          `$${q}$, $${r}$, $${d * q}$`,
          `$${q - 1}$, $${r + d}$, $${a}$`,
          `$${q + 1}$, $${r}$, $${a}$`,
          `$${q}$, $${r + 2}$, $${a + 2}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '나눗셈을 하고 검산을 한 것입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawLongDivE119H',
            input: {
              mode: 'single',
              items: [{
                d: [String(d)],
                dividend: a,
                footerLines: [`(검산) ${d} × [㉠] + [㉡] = [㉢]`]
              }]
            }
          },
          choices,
          answer,
          solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이므로 검산식은 $${d} \\times ${q} + ${r} = ${a}$이다. 따라서 ㉠ $= ${q}$, ㉡ $= ${r}$, ㉢ $= ${a}$이다.`
        };
      } else {
        const d = R.int(13, 28);
        const q = R.int(Math.ceil(102 / d), 9);
        const prod = d * q;
        const r = R.int(1, d - 2);
        const a = prod + r;
        const correct = `$${q}$, $${prod}$, $${r}$, $${a}$`;
        const wrongs = [
          `$${q}$, $${a}$, $${r}$, $${prod}$`,
          `$${q - 1}$, $${d * (q - 1)}$, $${r + d}$, $${a}$`,
          `$${q}$, $${prod}$, $${r + 1}$, $${a + 1}$`,
          `$${r}$, $${prod}$, $${q}$, $${a}$`,
          `$${q + 1}$, $${d * (q + 1)}$, $${r}$, $${a}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '나눗셈을 하고 검산을 한 것입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawLongDivE119H',
            input: {
              mode: 'single',
              items: [{
                d: [String(d)],
                dividend: a,
                q: ['㉠'],
                rows: [
                  { vals: ['㉡'], line: true },
                  { vals: ['㉢'] }
                ],
                footerLines: [
                  `(검산) ${d} × [㉠] + [㉢]`,
                  `= [㉡] + [㉢] = [㉣]`
                ]
              }]
            }
          },
          choices,
          answer,
          solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이고 $${d} \\times ${q} = ${prod}$이므로 ㉠ $= ${q}$, ㉡ $= ${prod}$, ㉢ $= ${r}$, ㉣ $= ${a}$이다.`
        };
      }
    }
  });

  // 묶음 25 (문항 40, 41) - 4단계
  T.push({
    id: 'w40922',
    name: '주어진 나눗셈과 나머지가 같은 나눗셈 찾기',
    pages: [40, 41],
    level: 4,
    gen(R) {
      const d0 = R.int(13, 19);
      const q0 = R.int(4, Math.floor(92 / d0));
      const r0 = R.int(1, 6);
      const a0 = d0 * q0 + r0;

      const dRight = R.int(16, 45);
      const qRight = R.int(Math.ceil(105 / dRight), 9);
      const aRight = dRight * qRight + r0;
      const rightTex = `$${aRight} \\div ${dRight}$`;

      const wrongs = [];
      const used = new Set([rightTex]);
      while (wrongs.length < 5) {
        const d = R.int(17, 52);
        const q = R.int(Math.ceil(105 / d), 9);
        let r = R.int(1, d - 1);
        if (r === r0) r = r0 + 2;
        const a = d * q + r;
        const tex = `$${a} \\div ${d}$`;
        if (!used.has(tex)) {
          used.add(tex);
          wrongs.push(tex);
        }
      }
      const { choices, answer } = H.choices(R, rightTex, wrongs);
      return {
        question: `$${a0} \\div ${d0}$${H.josa(d0, '과와')} 나머지가 같은 나눗셈을 고르세요.`,
        choices,
        answer,
        solution: `$${a0} \\div ${d0} = ${q0} \\cdots ${r0}$이므로 나머지는 $${r0}$이다. $${aRight} \\div ${dRight} = ${qRight} \\cdots ${r0}$이므로 나머지가 $${r0}$${H.josa(r0, '으로')} 같다.`
      };
    }
  });

  // 묶음 26 (문항 42, 43) - 4단계
  T.push({
    id: 'w40923',
    name: '학급 수 또는 상자 수 구하기 (나머지가 없는 세 자리 수 ÷ 두 자리 수)',
    pages: [42, 43],
    level: 4,
    gen(R) {
      if (R.int(0, 1) === 0) {
        const d = R.int(24, 38);
        const q = R.int(6, 9);
        const a = d * q;
        return {
          question: `어느 학교의 $4$학년 학생은 $${a}$명입니다. 한 반의 학생 수를 $${d}$명으로 한다면 모두 몇 반이 되는지 구하세요.`,
          answer: q,
          solution: `$${a} \\div ${d} = ${q}$이므로 모두 $${q}$반이 된다.`
        };
      } else {
        const fruit = R.pick(['사과', '배', '복숭아', '참외', '감']);
        const d = R.int(24, 45);
        const q = R.int(6, 9);
        const a = d * q;
        return {
          question: `농장에서 ${fruit}${H.josa(fruit, '을를')} $${a}$개 수확했습니다. 한 상자에 $${d}$개씩 담으려고 하면 모두 몇 상자를 만들 수 있는지 구하세요.`,
          answer: q,
          solution: `$${a} \\div ${d} = ${q}$이므로 모두 $${q}$상자를 만들 수 있다.`
        };
      }
    }
  });

  // 묶음 27 (문항 44) - 4단계
  T.push({
    id: 'w40924',
    name: '상자에 담아 팔 수 있는 상자 수 구하기 (나머지가 있는 세 자리 수 ÷ 두 자리 수)',
    pages: [44],
    level: 4,
    gen(R) {
      const fruit = R.pick(['사과', '배', '귤', '토마토', '감', '키위']);
      const d = R.int(26, 48);
      const q = R.int(6, 9);
      const r = R.int(5, d - 3);
      const a = d * q + r;
      return {
        question: `${fruit} $${a}$개를 한 상자에 $${d}$개씩 담아서 팔려고 합니다. 몇 상자까지 팔 수 있는지 구하세요.`,
        answer: q,
        solution: `$${a} \\div ${d} = ${q} \\cdots ${r}$이므로 남는 $${r}$개는 한 상자를 채울 수 없어 $${q}$상자까지 팔 수 있다.`
      };
    }
  });

  // 묶음 28 (문항 45, 46) - 4단계
  T.push({
    id: 'w40925',
    name: '세 자리 수 ÷ 두 자리 수의 몫의 크기 비교하기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      if (R.int(0, 1) === 0) {
        const qs = R.sample([16, 18, 21, 24, 27, 30, 32], 5).sort((a, b) => a - b);
        const maxQ = qs[4];
        const items = qs.map(q => {
          const d = R.int(18, Math.min(48, Math.floor(960 / q)));
          const r = R.int(1, d - 1);
          const a = d * q + r;
          return { a, d, q, r, tex: `$${a} \\div ${d}$` };
        });
        const rightItem = items.find(x => x.q === maxQ);
        const wrongItems = items.filter(x => x.q !== maxQ);
        const { choices, answer } = H.choices(R, rightItem.tex, wrongItems.map(x => x.tex));
        return {
          question: '다음 중 나눗셈의 몫이 가장 큰 것을 고르세요.',
          choices,
          answer,
          solution: items.map(x => `${x.tex}의 몫은 $${x.q}$`).join(', ') + `이므로 몫이 가장 큰 것은 ${rightItem.tex}이다.`
        };
      } else {
        const labels = ['가', '나', '다', '라'];
        const qs = R.sample([5, 6, 7, 8, 9], 4);
        const items = qs.map((q, idx) => {
          const d = R.pick([14, 20, 30, 34, 40, 50, 60, 70]);
          const r = d % 10 === 0 ? R.int(0, 1) * R.int(1, 9) : R.int(1, 6);
          const a = d * q + r;
          return { label: labels[idx], a, d, q, expr: `${a} ÷ ${d}` };
        });
        const sortedLabels = items.slice().sort((x, y) => x.q - y.q).map(x => x.label);
        const ansStr = sortedLabels.join(', ');
        const wrongs = [];
        const seen = new Set([ansStr]);
        while (wrongs.length < 5) {
          const perm = R.shuffle(labels).join(', ');
          if (!seen.has(perm)) {
            seen.add(perm);
            wrongs.push(perm);
          }
        }
        const { choices, answer } = H.choices(R, ansStr, wrongs);
        return {
          question: '몫이 작은 것부터 차례대로 기호를 바르게 나열한 것을 고르세요.',
          figure: {
            tool: 'drawMulBoxE116H',
            input: {
              mode: 'eqBox',
              boxed: true,
              cols: 2,
              lines: items.map(x => `${x.label}. ${x.expr}`)
            }
          },
          choices,
          answer,
          solution: items.map(x => `${x.label}. $${x.a} \\div ${x.d}$의 몫은 $${x.q}$`).join(', ') + `이므로 몫이 작은 것부터 차례대로 쓰면 ${ansStr}이다.`
        };
      }
    }
  });

  // 묶음 29 (문항 47, 48) - 4단계
  T.push({
    id: 'w40926',
    name: '전체 값과 개수로 한 장(한 개)의 값 구하기',
    pages: [47, 48],
    level: 4,
    gen(R) {
      const name = R.pick(['혜진', '소라', '민준', '서연', '지훈', '하은']);
      const item = R.pick([
        { name: '색 도화지', unit: '장' },
        { name: '색종이', unit: '장' },
        { name: '붙임딱지', unit: '장' },
        { name: '엽서', unit: '장' }
      ]);
      const d = R.int(14, 28);
      const q = R.int(25, Math.min(60, Math.floor(980 / d)));
      const a = d * q;
      return {
        question: `${name}이는 ${item.name} $${d}$${item.unit}을 $${a}$원에 샀습니다. ${item.name} 한 ${item.unit}의 값은 몇 원인지 구하세요.`,
        answer: q,
        solution: `$${a} \\div ${d} = ${q}$이므로 ${item.name} 한 ${item.unit}의 값은 $${q}$원이다.`
      };
    }
  });

  // 묶음 30 (문항 49, 50) - 3단계
  T.push({
    id: 'w40927',
    name: '세 자리 수 × 두 자리 수의 어림셈과 실제 계산하기',
    pages: [49, 50],
    level: 3,
    gen(R) {
      const aH = R.int(2, 7);
      const aTail = R.int(0, 1) === 0 ? R.int(75, 94) : R.int(11, 24);
      const a = aH * 100 + aTail;
      const aRound = Math.round(a / 100) * 100;

      const bT = R.int(2, 6);
      const bO = R.int(1, 3);
      const b = bT * 10 + bO;
      const bRound = bT * 10;

      const estProd = aRound * bRound;
      const realProd = a * b;

      const correct = `$${aRound}$, $${bRound}$, $${estProd}$, $${realProd}$`;
      const wrongA = aTail >= 50 ? aRound - 100 : aRound + 100;
      const wrongs = [
        `$${wrongA}$, $${bRound}$, $${wrongA * bRound}$, $${realProd}$`,
        `$${aRound}$, $${bRound + 10}$, $${aRound * (bRound + 10)}$, $${realProd}$`,
        `$${aRound}$, $${bRound}$, $${estProd / 10}$, $${realProd}$`,
        `$${aRound}$, $${bRound}$, $${estProd}$, $${realProd + a}$`,
        `$${aRound}$, $${bRound}$, $${estProd}$, $${realProd - b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세 자리 수를 몇백으로, 두 자리 수를 몇십으로 어림하여 계산하고, 실제로 계산한 값을 구하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawEstMulw409',
          input: {
            a,
            b,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `$${a}$을 몇백으로 어림하면 $${aRound}$이고, $${b}$를 몇십으로 어림하면 $${bRound}$이므로 $${aRound} \\times ${bRound} = ${estProd}$이다. 실제로 계산하면 $${a} \\times ${b} = ${realProd}$이다.`
      };
    }
  });

  return {
    unit: 'w409',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w409',e)}}
