// ---- w601
if(!CALLS['w601']){CALLS['w601']=1;try{
/**
 * drawStackedBarsDivw601(input) : 1÷d, 2÷d, 3÷d 등 (자연수)÷(자연수)의 몫을 막대와 수직선으로 차례대로 비교하는 그림을 그린다.
 * - 필드:
 *   - den: number (나누는 수, 3~7)
 *   - rows: { num: number, topVal: string|number }[] (각 줄의 나누어지는 수 num과 분자 위치에 표시할 값 또는 '㉠','㉡','㉢' 빈칸 기호)
 * - 예시: { "den": 5, "rows": [{ "num": 1, "topVal": "1" }, { "num": 2, "topVal": "㉠" }, { "num": 3, "topVal": "㉡" }] }
 */
function drawStackedBarsDivw601(input) {
  const den = Number(input.den) || 5;
  const rows = input.rows || [];
  const maxNum = rows.reduce((m, r) => Math.max(m, Number(r.num) || 1), 1);
  const W = 336;
  const rowH = 104;
  const H = rows.length * rowH + 12;
  const barX = 76;
  const maxBarW = W - barX - 18;
  const unitW = Math.min(82, Math.floor(maxBarW / maxNum));
  const subW = unitW / den;
  const barH = 20;

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const num = Number(r.num) || 1;
    const topStr = String(r.topVal);
    const isBlank = /^[㉠㉡㉢㉣□]$/.test(topStr);
    const y0 = 10 + i * rowH;
    const by = y0 + 18;
    const totalW = num * unitW;

    out += `<text x="${barX - 12}" y="${by + 15}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="end">${num} ÷ ${den}</text>`;

    for (let k = 0; k < num; k++) {
      const sx = barX + k * unitW;
      out += `<rect x="${sx.toFixed(1)}" y="${by}" width="${subW.toFixed(1)}" height="${barH}" fill="#AEDDCF"/>`;
    }

    for (let s = 1; s < num * den; s++) {
      if (s % den === 0) continue;
      const lx = barX + s * subW;
      out += `<line x1="${lx.toFixed(1)}" y1="${by}" x2="${lx.toFixed(1)}" y2="${by + barH}" stroke="#176E5C" stroke-width="1" stroke-dasharray="2,2"/>`;
    }

    for (let k = 1; k < num; k++) {
      const lx = barX + k * unitW;
      out += `<line x1="${lx.toFixed(1)}" y1="${by}" x2="${lx.toFixed(1)}" y2="${by + barH}" stroke="#176E5C" stroke-width="1.6"/>`;
    }

    out += `<rect x="${barX}" y="${by}" width="${totalW.toFixed(1)}" height="${barH}" fill="none" stroke="#176E5C" stroke-width="1.8"/>`;

    for (let k = 0; k <= num; k++) {
      const tx = barX + k * unitW;
      out += `<text x="${tx.toFixed(1)}" y="${by - 4}" font-family="sans-serif" font-size="14" fill="#1B3A5B" text-anchor="middle">${k}</text>`;
    }

    const ly = by + barH + 10;
    out += `<line x1="${barX}" y1="${ly}" x2="${(barX + totalW).toFixed(1)}" y2="${ly}" stroke="#1B3A5B" stroke-width="1.3"/>`;
    for (let s = 0; s <= num * den; s++) {
      const tx = barX + s * subW;
      const th = s % den === 0 ? 4 : 2.5;
      out += `<line x1="${tx.toFixed(1)}" y1="${ly - th}" x2="${tx.toFixed(1)}" y2="${ly + th}" stroke="#1B3A5B" stroke-width="1.1"/>`;
    }

    for (let k = 1; k < num; k++) {
      const fromX = barX + k * unitW + subW * 0.5;
      const toX = barX + (k + 0.5) * subW;
      const midY = by + barH + 3;
      out += `<path d="M ${fromX.toFixed(1)} ${by + barH} L ${fromX.toFixed(1)} ${midY} L ${toX.toFixed(1)} ${midY} L ${toX.toFixed(1)} ${by + barH}" fill="none" stroke="#ED764B" stroke-width="1.1"/>`;
    }

    const bEnd = barX + num * subW;
    const bMid = barX + (num * subW) / 2;
    const bY = ly + 5;
    out += `<path d="M ${barX} ${bY} L ${barX} ${bY + 4} L ${bEnd.toFixed(1)} ${bY + 4} L ${bEnd.toFixed(1)} ${bY}" fill="none" stroke="#E2553A" stroke-width="1.3"/>`;
    out += `<line x1="${bMid.toFixed(1)}" y1="${bY + 4}" x2="${bMid.toFixed(1)}" y2="${bY + 9}" stroke="#E2553A" stroke-width="1.3"/>`;

    const fx = Math.max(barX + 14, bMid);
    const fLineY = bY + 34;
    if (isBlank) {
      out += `<rect x="${(fx - 12).toFixed(1)}" y="${bY + 10}" width="24" height="21" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
      if (topStr !== '□') {
        out += `<text x="${fx.toFixed(1)}" y="${bY + 26}" font-family="sans-serif" font-size="14" fill="#1B3A5B" text-anchor="middle">${topStr}</text>`;
      }
    } else {
      out += `<text x="${fx.toFixed(1)}" y="${bY + 27}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${topStr}</text>`;
    }
    out += `<line x1="${(fx - 15).toFixed(1)}" y1="${fLineY}" x2="${(fx + 15).toFixed(1)}" y2="${fLineY}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    out += `<text x="${fx.toFixed(1)}" y="${fLineY + 16}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${den}</text>`;
  }

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawStackedBarsDivw601: function (input) { return drawStackedBarsDivw601(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2, 3, 4) - 3단계
  T.push({
    id: 'w60101',
    name: '막대 그림으로 1÷(자연수)를 이용하여 (자연수)÷(자연수)의 몫 구하기',
    pages: [1, 2, 3, 4],
    level: 3,
    gen(R) {
      const den = R.int(3, 7);
      const mode = R.pick(['two_12', 'two_23', 'three_234']);
      let rows, correct, wrongs, qText, solText;

      if (mode === 'two_12') {
        const b = R.int(2, den - 1);
        rows = [
          { num: 1, topVal: '?' },
          { num: b, topVal: '?' }
        ];
        correct = `$1$, $${b}$`;
        wrongs = [
          `$1$, $${b + 1}$`,
          `$2$, $${b}$`,
          `$${b}$, $1$`,
          `$1$, $${den}$`,
          `$${den}$, $${b}$`
        ];
        qText = '그림의 물음표에 알맞은 수를 위에서부터 차례로 짝 지은 것을 고르세요.';
        solText = `$1 \\div ${den} = \\frac{1}{${den}}$이고, $${b} \\div ${den}$은 $\\frac{1}{${den}}$이 $${b}$개이므로 $\\frac{${b}}{${den}}$이다. 따라서 위에서부터 $1$, $${b}$이다.`;
      } else if (mode === 'two_23') {
        const pairs = [];
        for (let a = 2; a < den; a++) {
          for (let b = a + 1; b <= den; b++) pairs.push([a, b]);
        }
        const [a, b] = R.pick(pairs);
        rows = [
          { num: 1, topVal: '1' },
          { num: a, topVal: '?' },
          { num: b, topVal: '?' }
        ];
        correct = `$${a}$, $${b}$`;
        wrongs = [
          `$${a - 1}$, $${b}$`,
          `$${a}$, $${b + 1}$`,
          `$${b}$, $${a}$`,
          `$1$, $${a}$`,
          `$${a + 1}$, $${b + 1}$`
        ];
        qText = '그림의 물음표에 알맞은 수를 위에서부터 차례로 짝 지은 것을 고르세요.';
        solText = `$1 \\div ${den} = \\frac{1}{${den}}$이므로 $${a} \\div ${den} = \\frac{${a}}{${den}}$, $${b} \\div ${den} = \\frac{${b}}{${den}}$이다. 따라서 위에서부터 $${a}$, $${b}$이다.`;
      } else {
        const d = Math.max(5, den);
        const triples = [];
        for (let a = 2; a <= d - 2; a++) {
          for (let b = a + 1; b <= d - 1; b++) {
            for (let c = b + 1; c <= d; c++) triples.push([a, b, c]);
          }
        }
        const [a, b, c] = R.pick(triples);
        rows = [
          { num: 1, topVal: '1' },
          { num: a, topVal: '?' },
          { num: b, topVal: '?' },
          { num: c, topVal: '?' }
        ];
        correct = `$${a}$, $${b}$, $${c}$`;
        wrongs = [
          `$1$, $${a}$, $${b}$`,
          `$${a}$, $${b}$, $${c + 1}$`,
          `$${a + 1}$, $${b + 1}$, $${c + 1}$`,
          `$${c}$, $${b}$, $${a}$`,
          `$${a}$, $${c}$, $${b}$`
        ];
        qText = '그림의 물음표에 알맞은 수를 위에서부터 차례로 짝 지은 것을 고르세요.';
        solText = `$1 \\div ${d} = \\frac{1}{${d}}$이므로 위에서부터 $${a}$, $${b}$, $${c}$이다.`;
        return {
          question: qText,
          figure: { tool: 'drawStackedBarsDivw601', input: { den: d, rows } },
          ...H.choices(R, correct, wrongs),
          solution: solText
        };
      }

      return {
        question: qText,
        figure: { tool: 'drawStackedBarsDivw601', input: { den, rows } },
        ...H.choices(R, correct, wrongs),
        solution: solText
      };
    }
  });

  // 묶음 2 (문항 5, 6) - 3단계
  T.push({
    id: 'w60102',
    name: '(자연수)÷(자연수)의 몫을 분수로 나타내기 (상자)',
    pages: [5, 6],
    level: 3,
    gen(R) {
      let a = R.int(1, 16);
      let b = R.int(a + 1, 19);
      const color = R.pick(['파랑', '초록', '노랑', '보라', '분홍', '주황']);
      const correct = `$\\frac{${a}}{${b}}$`;
      const wrongs = [
        `$\\frac{${b}}{${a}}$`,
        `$\\frac{${a}}{${b + 1}}$`,
        `$\\frac{${a + 1}}{${b}}$`,
        `$\\frac{1}{${b}}$`,
        `$\\frac{${b - a}}{${b}}$`,
        `$\\frac{${a}}{${b + 2}}$`,
        `$\\frac{${a + 2}}{${b}}$`,
        `$\\frac{${b}}{${b + a}}$`
      ];
      return {
        question: '나눗셈의 몫을 분수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracFlowE171H',
          input: { mode: 'arcFlow', start: `${a}`, ops: [`÷ ${b}`], end: '?', boxColor: color, ovalColor: '노랑' }
        },
        ...H.choices(R, correct, wrongs),
        solution: `$${a} \\div ${b}$의 몫을 분수로 나타내면 $\\frac{${a}}{${b}}$이다.`
      };
    }
  });

  // 묶음 3, 4 (문항 7, 8, 9) - 2단계
  T.push({
    id: 'w60103',
    name: '1÷(자연수)의 몫을 분수로 나타내기',
    pages: [7, 8, 9],
    level: 2,
    gen(R) {
      const b = R.int(2, 25);
      const color = R.pick(['파랑', '초록', '보라', '주황', '분홍']);
      const useBar = b <= 10 && R.int(0, 1) === 0;
      const figure = useBar
        ? { tool: 'drawDivVisualE197H', input: { mode: 'barDiv', den: b, shaded: 1, color } }
        : { tool: 'drawFracBoxE181H', input: { lines: [`1 ÷ ${b}`], boxed: true, rounded: true, align: 'center' } };
      const correct = `$\\frac{1}{${b}}$`;
      const wrongs = [
        `$\\frac{${b}}{1}$`,
        `$\\frac{1}{${b + 1}}$`,
        `$\\frac{2}{${b}}$`,
        `$\\frac{1}{${Math.max(2, b - 1)}}$`,
        `$\\frac{${b - 1}}{${b}}$`,
        `$\\frac{1}{${b + 2}}$`,
        `$\\frac{3}{${b}}$`,
        `$\\frac{${b + 1}}{${b}}$`
      ];
      return {
        question: '나눗셈의 몫을 분수로 바르게 나타낸 것을 고르세요.',
        figure,
        ...H.choices(R, correct, wrongs),
        solution: `$1 \\div ${b}$의 몫을 분수로 나타내면 $\\frac{1}{${b}}$이다.`
      };
    }
  });

  // 묶음 5 (문항 10, 11, 12, 13, 14, 15, 16) - 2단계
  T.push({
    id: 'w60104',
    name: '나누어지는 수가 나누는 수보다 작은 (자연수)÷(자연수)의 몫',
    pages: [10, 11, 12, 13, 14, 15, 16],
    level: 2,
    gen(R) {
      const b = R.int(4, 23);
      const a = R.int(2, b - 1);
      const correct = `$\\frac{${a}}{${b}}$`;
      const wrongs = [
        `$\\frac{${b}}{${a}}$`,
        `$\\frac{1}{${b}}$`,
        `$\\frac{${a}}{${b + 1}}$`,
        `$\\frac{${a + 1}}{${b}}$`,
        `$\\frac{${Math.max(1, a - 1)}}{${b}}$`
      ];
      return {
        question: '나눗셈의 몫을 분수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: { lines: [`${a} ÷ ${b}`], boxed: true, align: 'center' }
        },
        ...H.choices(R, correct, wrongs),
        solution: `$${a} \\div ${b}$의 몫은 나누어지는 수 $${a}$${H.josa(a, '이가')} 분자, 나누는 수 $${b}$${H.josa(b, '이가')} 분모가 되어 $\\frac{${a}}{${b}}$이다.`
      };
    }
  });

  // 묶음 6-1 (문항 17, 18, 20) - 2단계 (진분수 또는 가분수로 나타내기)
  T.push({
    id: 'w60105',
    name: '(자연수)÷(자연수)의 몫을 가분수로 나타내기',
    pages: [17, 18, 20],
    level: 2,
    gen(R) {
      const b = R.int(2, 15);
      let a = R.int(b + 1, b * 4 - 1);
      if (a % b === 0) a += 1;
      const q = Math.floor(a / b);
      const r = a % b;
      const correct = `$\\frac{${a}}{${b}}$`;
      const wrongs = [
        `$\\frac{${b}}{${a}}$`,
        `$${q}\\frac{${r}}{${b}}$`,
        `$\\frac{${a + 1}}{${b}}$`,
        `$\\frac{${a}}{${b + 1}}$`,
        `$\\frac{${r}}{${b}}$`
      ];
      return {
        question: '나눗셈의 몫을 가분수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: { lines: [`${a} ÷ ${b}`], boxed: true, align: 'center' }
        },
        ...H.choices(R, correct, wrongs),
        solution: `$${a} \\div ${b}$의 몫을 가분수로 나타내면 $\\frac{${a}}{${b}}$이다.`
      };
    }
  });

  // 묶음 6-2 (문항 19, 21) - 2단계 (대분수로 나타내기)
  T.push({
    id: 'w60106',
    name: '(자연수)÷(자연수)의 몫을 대분수로 나타내기',
    pages: [19, 21],
    level: 2,
    gen(R) {
      const b = R.int(3, 13);
      const q = R.int(1, 4);
      const r = R.int(1, b - 1);
      const a = q * b + r;
      const correct = `$${q}\\frac{${r}}{${b}}$`;
      const wrongs = [
        `$\\frac{${a}}{${b}}$`,
        `$${q}\\frac{${b}}{${r}}$`,
        `$${q + 1}\\frac{${r}}{${b}}$`,
        `$${q}\\frac{${r === b - 1 ? 1 : r + 1}}{${b}}$`,
        `$${r}\\frac{${q}}{${b}}$`
      ];
      return {
        question: '나눗셈의 몫을 대분수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: { lines: [`${a} ÷ ${b}`], boxed: true, align: 'center' }
        },
        ...H.choices(R, correct, wrongs),
        solution: `$${a} \\div ${b} = \\frac{${a}}{${b}} = ${q}\\frac{${r}}{${b}}$이다.`
      };
    }
  });

  // 묶음 7, 11 (문항 22, 23, 37) - 3단계 (나눗셈의 몫을 분수로 잘못 나타낸 것 찾기)
  T.push({
    id: 'w60107',
    name: '나눗셈의 몫을 분수로 잘못 나타낸 것 고르기 (3단계)',
    pages: [22, 23, 37],
    level: 3,
    gen(R) {
      const pairs = [];
      const used = new Set();
      while (pairs.length < 5) {
        const a = R.int(2, 19);
        const b = R.int(3, 23);
        if (a === b) continue;
        const key = `${a}/${b}`;
        if (used.has(key)) continue;
        used.add(key);
        pairs.push([a, b]);
      }
      const [wa, wb] = pairs[0];
      const correct = `$${wa} \\div ${wb} = \\frac{${wb}}{${wa}}$`;
      const wrongs = pairs.slice(1).map(([a, b]) => `$${a} \\div ${b} = \\frac{${a}}{${b}}$`);
      return {
        question: '나눗셈의 몫을 분수로 잘못 나타낸 것을 고르세요.',
        ...H.choices(R, correct, wrongs),
        solution: `$${wa} \\div ${wb}$의 몫을 분수로 바르게 나타내면 $\\frac{${wa}}{${wb}}$이다.`
      };
    }
  });

  // 묶음 8 (문항 24, 25, 26, 27, 28, 29) - 4단계
  T.push({
    id: 'w60108',
    name: '실생활에서 똑같이 나눈 한 몫을 분수로 나타내기',
    pages: [24, 25, 26, 27, 28, 29],
    level: 4,
    gen(R) {
      const sc = R.pick(['fruit', 'juice', 'candy', 'tape', 'clay']);
      const name = R.pick(['연정이', '지환이', '민서', '도윤이', '서윤이', '하준이', '지우', '시우']);
      let a, b, question, unit;

      if (sc === 'fruit') {
        const fruit = R.pick(['사과', '배', '오렌지', '복숭아', '참외', '토마토']);
        b = R.int(3, 13);
        a = R.int(2, b - 1);
        unit = '개';
        question = `${fruit} $${a}$개를 $${b}$명이 똑같이 나누어 먹으려고 합니다. 한 사람이 먹게 될 양은 몇 개인지 고르세요.`;
      } else if (sc === 'juice') {
        const drink = R.pick(['주스', '우유', '식혜', '보리차', '매실차']);
        b = R.int(4, 14);
        a = R.int(2, b - 1);
        unit = '\\text{L}';
        question = `${name}는 ${drink} $${a}\\text{ L}$를 $${b}$일 동안 똑같이 나누어 모두 마셨습니다. ${name}가 하루에 마신 ${drink}는 몇 $\\text{L}$인지 고르세요.`;
      } else if (sc === 'candy') {
        const item = R.pick(['사탕', '밀가루', '설탕', '쌀', '콩']);
        b = R.int(4, 15);
        a = R.int(2, b - 1);
        unit = '\\text{kg}';
        question = `${item} $${a}\\text{ kg}$을 $${b}$개의 봉지에 똑같이 나누어 담으려고 합니다. 한 봉지에 몇 $\\text{kg}$씩 담으면 되는지 고르세요.`;
      } else if (sc === 'tape') {
        const item = R.pick(['색 테이프', '리본', '노끈', '끈']);
        b = R.int(4, 15);
        a = R.int(2, b - 1);
        unit = '\\text{m}';
        question = `${name}네 모둠은 $${b}$명입니다. 길이가 $${a}\\text{ m}$인 ${item}${H.josa(item, '을를')} 똑같이 나누어 가진다면 한 사람이 가지게 되는 ${item}의 길이는 몇 $\\text{m}$인지 고르세요.`;
      } else {
        b = R.int(4, 13);
        a = R.int(2, b - 1);
        unit = '\\text{kg}';
        question = `찰흙 $${a}\\text{ kg}$을 $${b}$명이 똑같이 나누어 쓰려고 합니다. 한 사람이 쓰게 되는 찰흙은 몇 $\\text{kg}$인지 고르세요.`;
      }

      const correct = `$\\frac{${a}}{${b}}\\text{ }${unit}$`;
      const wrongs = [
        `$\\frac{${b}}{${a}}\\text{ }${unit}$`,
        `$\\frac{1}{${b}}\\text{ }${unit}$`,
        `$\\frac{${a}}{${b + 1}}\\text{ }${unit}$`,
        `$\\frac{${a + 1}}{${b}}\\text{ }${unit}$`,
        `$\\frac{${Math.max(1, a - 1)}}{${b}}\\text{ }${unit}$`
      ];

      return {
        question,
        ...H.choices(R, correct, wrongs),
        solution: `$${a} \\div ${b} = \\frac{${a}}{${b}}$이므로 한 몫은 $\\frac{${a}}{${b}}\\text{ }${unit}$이다.`
      };
    }
  });

  // 묶음 9-1 (문항 30, 32, 34, 35) - 3단계 (원 등분 그림으로 가분수 분자·분모 쓰기)
  T.push({
    id: 'w60109',
    name: '원 등분 그림을 보고 (자연수)÷(자연수)의 몫을 가분수로 나타내기',
    pages: [30, 32, 34, 35],
    level: 3,
    gen(R) {
      const b = R.int(3, 6);
      let a = R.int(b + 1, 9);
      if (a % b === 0) a = Math.min(9, a + 1);
      const color = R.pick(['보라', '초록', '주황', '파랑', '분홍']);
      const correct = `$${a}$, $${b}$`;
      const wrongs = [
        `$${b}$, $${a}$`,
        `$1$, $${b}$`,
        `$${a}$, $${a}$`,
        `$${a - 1}$, $${b}$`,
        `$${a}$, $${b + 1}$`
      ];
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivVisualE197H',
          input: {
            mode: 'circlesDiv',
            count: a,
            parts: b,
            shaded: 1,
            color,
            eq: `${a} ÷ ${b} = F([㉠],[㉡])`,
            boxedEq: true
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `원 $${a}$개를 각각 $${b}$등분한 것 중 하나씩 색칠했으므로 $\\frac{1}{${b}}$이 $${a}$개이다. 따라서 $${a} \\div ${b} = \\frac{${a}}{${b}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$이다.`
      };
    }
  });

  // 묶음 9-2 (문항 31, 33) - 3단계 (원 등분 그림으로 가분수와 대분수로 나타내기)
  T.push({
    id: 'w60110',
    name: '원 등분 그림을 보고 (자연수)÷(자연수)의 몫을 가분수와 대분수로 나타내기',
    pages: [31, 33],
    level: 3,
    gen(R) {
      const b = R.int(3, 6);
      const q = R.int(1, 2);
      const r = R.int(1, b - 1);
      const a = q * b + r;
      const color = R.pick(['주황', '초록', '보라', '파랑', '분홍']);
      const correct = `$\\frac{${a}}{${b}}$, $${q}\\frac{${r}}{${b}}$`;
      const wrongs = [
        `$\\frac{${b}}{${a}}$, $${q}\\frac{${r}}{${b}}$`,
        `$\\frac{${a}}{${b}}$, $${q}\\frac{${b}}{${r}}$`,
        `$\\frac{${a}}{${b}}$, $${q + 1}\\frac{${r}}{${b}}$`,
        `$\\frac{${r}}{${b}}$, $${q}\\frac{${r}}{${b}}$`,
        `$\\frac{${a + 1}}{${b}}$, $${q}\\frac{${r}}{${b}}$`
      ];
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 분수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivVisualE197H',
          input: {
            mode: 'circlesDiv',
            count: a,
            parts: b,
            shaded: 1,
            color,
            eq: `${a} ÷ ${b} = [㉠] = [㉡]`,
            boxedEq: false
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `$${a} \\div ${b}$는 $\\frac{1}{${b}}$이 $${a}$개이므로 가분수로 나타내면 $\\frac{${a}}{${b}}$이고, 대분수로 나타내면 $${q}\\frac{${r}}{${b}}$이다.`
      };
    }
  });

  // 묶음 10 (문항 36) - 2단계 (나눗셈의 몫을 분수로 잘못 나타낸 것 고르기)
  T.push({
    id: 'w60111',
    name: '나눗셈의 몫을 분수로 잘못 나타낸 것 고르기 (2단계)',
    pages: [36],
    level: 2,
    gen(R) {
      const pairs = [];
      const used = new Set();
      while (pairs.length < 5) {
        const a = R.int(1, 15);
        const b = R.int(2, 17);
        if (a === b) continue;
        const key = `${a}/${b}`;
        if (used.has(key)) continue;
        used.add(key);
        pairs.push([a, b]);
      }
      const [wa, wb] = pairs[0];
      const correct = `$${wa} \\div ${wb} = \\frac{${wb}}{${wa}}$`;
      const wrongs = pairs.slice(1).map(([a, b]) => `$${a} \\div ${b} = \\frac{${a}}{${b}}$`);
      return {
        question: '나눗셈의 몫을 분수로 잘못 나타낸 것을 고르세요.',
        ...H.choices(R, correct, wrongs),
        solution: `$${wa} \\div ${wb}$의 몫을 분수로 나타내면 $\\frac{${wa}}{${wb}}$이다.`
      };
    }
  });

  // 묶음 12 (문항 38, 39) - 4단계 (식탁 위 빵 나누어 먹기)
  T.push({
    id: 'w60112',
    name: '빵을 똑같이 나누어 먹을 때 한 사람이 먹는 양 구하기',
    pages: [38, 39],
    level: 4,
    gen(R) {
      const people = R.int(3, 7);
      let breads = R.int(people + 1, people * 2 + 3);
      if (breads % people === 0) breads += 1;
      const q = Math.floor(breads / people);
      const r = breads % people;
      const useMixed = R.int(0, 1) === 0;
      const correct = useMixed ? `$${q}\\frac{${r}}{${people}}$개` : `$\\frac{${breads}}{${people}}$개`;
      const wrongs = useMixed
        ? [
            `$${q}\\frac{${people}}{${r}}$개`,
            `$\\frac{${people}}{${breads}}$개`,
            `$${q + 1}\\frac{${r}}{${people}}$개`,
            `$${q}\\frac{${r === people - 1 ? 1 : r + 1}}{${people}}$개`,
            `$\\frac{${r}}{${people}}$개`
          ]
        : [
            `$\\frac{${people}}{${breads}}$개`,
            `$\\frac{${breads + 1}}{${people}}$개`,
            `$\\frac{${breads}}{${people + 1}}$개`,
            `$\\frac{${r}}{${people}}$개`,
            `$\\frac{1}{${people}}$개`
          ];
      return {
        question: `빵 $${breads}$개를 $${people}$명이 똑같이 나누어 먹으려고 합니다. 한 사람이 먹을 수 있는 빵은 몇 개인지 고르세요.`,
        figure: {
          tool: 'drawDivSceneE197H',
          input: { mode: 'tableBreads', people, breads, seed: `b-${people}-${breads}` }
        },
        ...H.choices(R, correct, wrongs),
        solution: `$(\\text{빵의 수}) \\div (\\text{사람 수}) = ${breads} \\div ${people} = \\frac{${breads}}{${people}} = ${q}\\frac{${r}}{${people}}$(개)이다.`
      };
    }
  });

  // 묶음 13 (문항 40) - 3단계 (길이를 똑같이 자른 한 도막의 길이)
  T.push({
    id: 'w60113',
    name: '똑같이 자른 한 도막의 길이를 분수로 나타내기',
    pages: [40],
    level: 3,
    gen(R) {
      const item = R.pick(['철사', '나무 막대', '색 테이프', '리본', '노끈', '파이프']);
      const b = R.int(3, 12);
      let a = R.int(b + 1, b * 3 - 1);
      if (a % b === 0) a += 1;
      const q = Math.floor(a / b);
      const r = a % b;
      const color = R.pick(['파랑', '초록', '주황', '보라', '분홍']);
      const correct = `$\\frac{${a}}{${b}}\\text{ m}$`;
      const wrongs = [
        `$\\frac{${b}}{${a}}\\text{ m}$`,
        `$\\frac{${a + 1}}{${b}}\\text{ m}$`,
        `$\\frac{${a}}{${b + 1}}\\text{ m}$`,
        `$\\frac{${r}}{${b}}\\text{ m}$`,
        `$\\frac{1}{${b}}\\text{ m}$`
      ];
      return {
        question: `${item} $${a}\\text{ m}$를 똑같이 $${b}$도막으로 잘랐습니다. ${item} 한 도막의 길이는 몇 $\\text{m}$인지 고르세요.`,
        figure: {
          tool: 'drawFracGridTapeE99H',
          input: { mode: 'tapeArc', totalParts: b, arcParts: 1, arcLabel: '? m', color }
        },
        ...H.choices(R, correct, wrongs),
        solution: `${item} 한 도막의 길이는 $${a} \\div ${b} = \\frac{${a}}{${b}}\\text{ (m)}$ (또는 $${q}\\frac{${r}}{${b}}\\text{ m}$)이다.`
      };
    }
  });

  // 묶음 14, 15, 16 (문항 41, 42, 43, 44, 45, 46) - 3단계 (나눗셈을 분수의 곱셈으로 나타내기)
  T.push({
    id: 'w60114',
    name: '(자연수)÷(자연수)를 분수의 곱셈으로 나타내기',
    pages: [41, 42, 43, 44, 45, 46],
    level: 3,
    gen(R) {
      let a = R.int(2, 17);
      let b = R.int(3, 19);
      if (a === b) b += 1;
      const correct = `$1$, $${b}$`;
      const wrongs = [
        `$${a}$, $${b}$`,
        `$1$, $${a}$`,
        `$${b}$, $1$`,
        `$${b}$, $${a}$`,
        `$1$, $${b + 1}$`
      ];
      return {
        question: '나눗셈을 분수의 곱셈으로 나타내려고 합니다. ㉠, ㉡에 알맞은 자연수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDivEqE203H',
          input: {
            mode: 'steps',
            lines: [`${a} ÷ ${b} = ${a} × F([㉠],[㉡])`],
            boxed: true
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `$${a} \\div ${b}$를 분수의 곱셈으로 나타내면 $${a} \\times \\frac{1}{${b}}$이므로 ㉠은 $1$, ㉡은 $${b}$이다.`
      };
    }
  });

  // 묶음 17 (문항 47, 48) - 2단계 (나눗셈과 관계있는 분수의 곱셈 찾기)
  T.push({
    id: 'w60115',
    name: '(자연수)÷(자연수)와 같은 분수의 곱셈 고르기',
    pages: [47, 48],
    level: 2,
    gen(R) {
      let a = R.int(2, 16);
      let b = R.int(3, 17);
      if (a === b) b += 1;
      const correct = `$${a} \\times \\frac{1}{${b}}$`;
      const wrongs = [
        `$${b} \\times \\frac{1}{${a}}$`,
        `$${a} \\times \\frac{1}{${b + 1}}$`,
        `$${a + 1} \\times \\frac{1}{${b}}$`,
        `$\\frac{1}{${a}} \\times \\frac{1}{${b}}$`,
        `$${a} \\times \\frac{${b}}{1}$`
      ];
      return {
        question: '주어진 나눗셈을 분수의 곱셈으로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: { lines: [`${a} ÷ ${b}`], boxed: true, rounded: true, align: 'center' }
        },
        ...H.choices(R, correct, wrongs),
        solution: `$${a} \\div ${b}$는 $${a}$의 $\\frac{1}{${b}}$이므로 $${a} \\times \\frac{1}{${b}}$와 같다.`
      };
    }
  });

  // 묶음 18 (문항 49, 50) - 4단계 (둘레가 주어진 정다각형의 한 변의 길이)
  T.push({
    id: 'w60116',
    name: '둘레가 주어진 정다각형의 한 변의 길이 구하기',
    pages: [49, 50],
    level: 4,
    gen(R) {
      const shapes = [
        { name: '정삼각형', sides: 3 },
        { name: '정사각형', sides: 4 },
        { name: '정오각형', sides: 5 },
        { name: '정육각형', sides: 6 }
      ];
      const sh = R.pick(shapes);
      const b = sh.sides;
      const q = R.int(2, 5);
      const r = R.int(1, b - 1);
      const a = q * b + r;
      const color = R.pick(['초록', '파랑', '보라', '주황', '분홍']);
      const correct = `$${q}\\frac{${r}}{${b}}\\text{ cm}$`;
      const wrongs = [
        `$${q - 1}\\frac{${r}}{${b}}\\text{ cm}$`,
        `$${q + 1}\\frac{${r}}{${b}}\\text{ cm}$`,
        `$${q}\\frac{${r === b - 1 ? 1 : r + 1}}{${b}}\\text{ cm}$`,
        `$${q - 1}\\frac{${r === b - 1 ? 1 : r + 1}}{${b}}\\text{ cm}$`,
        `$${q}\\frac{${b}}{${r}}\\text{ cm}$`
      ];
      return {
        question: `둘레가 $${a}\\text{ cm}$인 ${sh.name}이 있습니다. 이 ${sh.name}의 한 변의 길이는 몇 $\\text{cm}$인지 고르세요.`,
        figure: {
          tool: 'drawFracDivModelE203H',
          input: { mode: 'regPoly', sides: b, color }
        },
        ...H.choices(R, correct, wrongs),
        solution: `${sh.name}은 $${b}$개의 변의 길이가 모두 같으므로 한 변의 길이는 $${a} \\div ${b} = \\frac{${a}}{${b}} = ${q}\\frac{${r}}{${b}}\\text{ (cm)}$이다.`
      };
    }
  });

  return {
    unit: 'w601',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w601',e)}}
