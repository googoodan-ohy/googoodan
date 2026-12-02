// ---- e306b
if(!CALLS['e306b']){CALLS['e306b']=1;try{
/**
 * drawDivTableReme306b(input) : 나눗셈 화살표 표(몫 상자 + 나머지 원)를 그린다.
 * 필드: { rows: [{ a: number, b: number, q: string|number, r: string|number }] }
 * 예시: { "rows": [{ "a": 52, "b": 3, "q": "㉠", "r": "㉡" }, { "a": 65, "b": 4, "q": "㉢", "r": "㉣" }] }
 */
function drawDivTableReme306b(input) {
  const rows = input.rows || [];
  const n = rows.length;
  const W = 310;
  const rowH = 44;
  const topY = 48;
  const H = topY + n * rowH + 16;
  const x0 = 22, w1 = 62, w2 = 54, w3 = 66, lineW = 28, cR = 17;
  const cx = x0 + w1 + w2 + w3 + lineW + cR;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const ay = 24;
  s += `<line x1="${x0 + 10}" y1="${ay}" x2="${x0 + w1 + w2 - 14}" y2="${ay}" stroke="#ED764B" stroke-width="5" stroke-linecap="round"/>`;
  s += `<polygon points="${x0 + w1 + w2 - 4},${ay} ${x0 + w1 + w2 - 18},${ay - 8} ${x0 + w1 + w2 - 18},${ay + 8}" fill="#ED764B"/>`;
  const midX = x0 + w1;
  s += `<circle cx="${midX}" cy="${ay}" r="13" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  s += `<text x="${midX}" y="${ay + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">÷</text>`;
  for (let i = 0; i < n; i++) {
    const r = rows[i];
    const y = topY + i * rowH;
    const cy = y + rowH / 2;
    s += `<rect x="${x0}" y="${y}" width="${w1}" height="${rowH}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<rect x="${x0 + w1}" y="${y}" width="${w2}" height="${rowH}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<rect x="${x0 + w1 + w2}" y="${y}" width="${w3}" height="${rowH}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<text x="${x0 + w1 / 2}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${r.a}</text>`;
    s += `<text x="${x0 + w1 + w2 / 2}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${r.b}</text>`;
    s += `<text x="${x0 + w1 + w2 + w3 / 2}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#E2553A">${r.q}</text>`;
    s += `<line x1="${x0 + w1 + w2 + w3}" y1="${cy}" x2="${cx - cR}" y2="${cy}" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${cR}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#E2553A">${r.r}</text>`;
  }
  s += `</svg>`;
  return s;
}

/**
 * drawCompareRemBoxese306b(input) : 두 나눗셈식 상자를 나란히 그린다.
 * 필드: { left: string, right: string }
 * 예시: { "left": "20 ÷ 3", "right": "18 ÷ 7" }
 */
function drawCompareRemBoxese306b(input) {
  const W = 300, H = 68;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const items = [
    { label: '㉠', expr: input.left, x: 14 },
    { label: '㉡', expr: input.right, x: 162 }
  ];
  for (const it of items) {
    s += `<rect x="${it.x}" y="12" width="124" height="44" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
    s += `<text x="${it.x + 62}" y="40" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${it.label} ${it.expr}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawDivTableReme306b,
  drawCompareRemBoxese306b
};

REGISTER((function (H) {
  const T = [];

  function genType1Pool() {
    const pool = [];
    for (let d = 2; d <= 9; d++) {
      for (let q = 2; q <= 9; q++) {
        for (let r = 1; r < d; r++) {
          const N = d * q + r;
          if (N >= 11 && N <= 85 && Math.floor(N / 10) < d && d * q >= 10) {
            pool.push({ N, d, q, p: d * q, r });
          }
        }
      }
    }
    return pool;
  }
  const POOL1 = genType1Pool();

  function genType2Pool() {
    const pool = [];
    for (let d = 2; d <= 8; d++) {
      for (let q1 = 1; q1 <= 4; q1++) {
        for (let q2 = 1; q2 <= 9; q2++) {
          const q = q1 * 10 + q2;
          for (let r = 1; r < d; r++) {
            const N = d * q + r;
            const p1 = d * q1 * 10;
            const rem1 = N - p1;
            const p2 = d * q2;
            if (N >= 31 && N <= 99 && rem1 >= 10 && p2 >= 10) {
              pool.push({ N, d, q, q1, q2, p1, rem1, p2, r });
            }
          }
        }
      }
    }
    return pool;
  }
  const POOL2 = genType2Pool();

  // e306b01: 나머지가 있는 (몇십몇)÷(몇) 세로셈 빈칸 채우기 (몫이 한 자리 수) - p.1
  T.push({
    id: 'e306b01',
    name: '나머지가 있는 (몇십몇)÷(몇) 세로셈 빈칸 채우기 (몫이 한 자리 수)',
    pages: [1],
    level: 1,
    gen(R) {
      const it = R.pick(POOL1);
      const { N, d, q, p, r } = it;
      const d1 = Math.floor(N / 10), d0 = N % 10;
      const figure = {
        tool: 'drawLongDivE94H',
        input: {
          mode: 'steps',
          d,
          dividend: [d1, d0],
          q: ['', '[㉠]'],
          rows: [
            { wide: { start: 0, span: 2, label: '[㉡]' }, line: true },
            { cells: ['', '[㉢]'] }
          ]
        }
      };
      const correct = `$${q}$, $${p}$, $${r}$`;
      const wrongs = [
        `$${q}$, $${p}$, $${r + 1}$`,
        `$${q - 1}$, $${d * (q - 1)}$, $${r}$`,
        `$${q + 1}$, $${d * (q + 1)}$, $${r}$`,
        `$${q}$, $${d * (q - 1)}$, $${r + 1}$`,
        `$${r}$, $${p}$, $${q}$`,
        `$${q}$, $${p + d}$, $${r}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N}\\div${d}=${q}\\cdots${r}$이므로 ㉠은 $${q}$, ㉡은 $${d}\\times${q}=${p}$, ㉢은 $${N}-${p}=${r}$이다.`
      };
    }
  });

  // e306b02: 나머지가 있는 (몇십몇)÷(몇) 세로셈 계산하기 (몫이 한 자리 수) - p.2, 3, 5
  T.push({
    id: 'e306b02',
    name: '나머지가 있는 (몇십몇)÷(몇) 세로셈 계산하기 (몫이 한 자리 수)',
    pages: [2, 3, 5],
    level: 2,
    gen(R) {
      const it = R.pick(POOL1);
      const { N, d, q, p, r } = it;
      const figure = {
        tool: 'drawLongDivE91H',
        input: { mode: 'basic', d, dividend: N }
      };
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q}$, 나머지: $${r === 1 ? 2 : r - 1}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${r}$, 나머지: $${q}$`,
        `몫: $${q}$, 나머지: $${r + 1}$`,
        `몫: $${q - 1}$, 나머지: $${r + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 구한 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${d}\\times${q}=${p}$이고 $${N}-${p}=${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // e306b03: 나머지가 있는 (몇십몇)÷(몇) 가로셈의 몫과 나머지 구하기 (몫이 한 자리 수) - p.4
  T.push({
    id: 'e306b03',
    name: '나머지가 있는 (몇십몇)÷(몇) 가로셈의 몫과 나머지 구하기 (몫이 한 자리 수)',
    pages: [4],
    level: 2,
    gen(R) {
      const it = R.pick(POOL1);
      const { N, d, q, p, r } = it;
      const figure = {
        tool: 'drawMathBoxE13H',
        input: { mode: 'singleBox', text: `${N} ÷ ${d}` }
      };
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q}$, 나머지: $${r + 1}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${r}$, 나머지: $${q}$`,
        `몫: $${q}$, 나머지: $${r === 1 ? 2 : r - 1}$`,
        `몫: $${q + 1}$, 나머지: $${r + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N}\\div${d}=${q}\\cdots${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // e306b04: 나머지가 더 큰 나눗셈식 찾기 - p.6
  T.push({
    id: 'e306b04',
    name: '나머지가 더 큰 나눗셈식과 나머지 구하기',
    pages: [6],
    level: 2,
    gen(R) {
      let a = R.pick(POOL1);
      let b = R.pick(POOL1);
      while (a.r === b.r || a.N === b.N) {
        b = R.pick(POOL1);
      }
      const bigLabel = a.r > b.r ? '㉠' : '㉡';
      const bigRem = Math.max(a.r, b.r);
      const smallRem = Math.min(a.r, b.r);
      const figure = {
        tool: 'drawCompareRemBoxese306b',
        input: { left: `${a.N} ÷ ${a.d}`, right: `${b.N} ÷ ${b.d}` }
      };
      const correct = `${bigLabel}, 나머지: $${bigRem}$`;
      const otherLabel = bigLabel === '㉠' ? '㉡' : '㉠';
      const wrongs = [
        `${otherLabel}, 나머지: $${bigRem}$`,
        `${bigLabel}, 나머지: $${smallRem}$`,
        `${otherLabel}, 나머지: $${smallRem}$`,
        `${bigLabel}, 나머지: $${a.q}$`,
        `${otherLabel}, 나머지: $${b.q}$`,
        `${bigLabel}, 나머지: $${bigRem + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 나눗셈식 중에서 나머지가 더 큰 식의 기호와 그 나머지를 바르게 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $${a.N}\\div${a.d}=${a.q}\\cdots${a.r}$, ㉡ $${b.N}\\div${b.d}=${b.q}\\cdots${b.r}$이므로 나머지가 더 큰 식은 ${bigLabel}이고 나머지는 $${bigRem}$이다.`
      };
    }
  });

  // e306b05: 내림이 있고 나머지가 있는 (몇십몇)÷(몇) 세로셈 빈칸 채우기 - p.7
  T.push({
    id: 'e306b05',
    name: '내림이 있고 나머지가 있는 (몇십몇)÷(몇) 세로셈 빈칸 채우기',
    pages: [7],
    level: 2,
    gen(R) {
      const it = R.pick(POOL2.filter(x => x.q1 === 1 && x.p1 / 10 < 10));
      const { N, d, q, q1, q2, p1, rem1, p2, r } = it;
      const d1 = Math.floor(N / 10), d0 = N % 10;
      const p1Tens = p1 / 10;
      const figure = {
        tool: 'drawLongDivE94H',
        input: {
          mode: 'steps',
          d,
          dividend: [d1, d0],
          q: [String(q1), '[㉠]'],
          rows: [
            { cells: [String(p1Tens), ''], line: true },
            { wide: { start: 0, span: 2, label: '[㉡]' } },
            { wide: { start: 0, span: 2, label: '[㉢]' }, line: true },
            { cells: ['', '[㉣]'] }
          ]
        }
      };
      const correct = `$${q2}$, $${rem1}$, $${p2}$, $${r}$`;
      const wrongs = [
        `$${q2}$, $${rem1}$, $${p2}$, $${r + 1}$`,
        `$${q2 - 1 > 0 ? q2 - 1 : q2 + 1}$, $${rem1}$, $${p2}$, $${r}$`,
        `$${q2}$, $${rem1 - 1}$, $${p2}$, $${r}$`,
        `$${q2}$, $${p2}$, $${rem1}$, $${r}$`,
        `$${q2 + 1}$, $${rem1}$, $${d * (q2 + 1)}$, $${r}$`,
        `$${q2}$, $${rem1}$, $${p2 - d > 0 ? p2 - d : p2 + d}$, $${r}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N}-${p1}=${rem1}$이므로 ㉡은 $${rem1}$이다. $${rem1}\\div${d}=${q2}\\cdots${r}$이므로 ㉠은 $${q2}$, ㉢은 $${d}\\times${q2}=${p2}$, ㉣은 $${r}$이다.`
      };
    }
  });

  // e306b06: 내림이 있고 나머지가 있는 (몇십몇)÷(몇) 세로셈 계산하기 - p.8, 9, 11
  T.push({
    id: 'e306b06',
    name: '내림이 있고 나머지가 있는 (몇십몇)÷(몇) 세로셈 계산하기',
    pages: [8, 9, 11],
    level: 2,
    gen(R) {
      const it = R.pick(POOL2);
      const { N, d, q, r } = it;
      const figure = {
        tool: 'drawLongDivE91H',
        input: { mode: 'basic', d, dividend: N }
      };
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q}$, 나머지: $${r === 1 ? 2 : r - 1}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${r + 1}$`,
        `몫: $${q - 10 > 0 ? q - 10 : q + 10}$, 나머지: $${r}$`,
        `몫: $${q + 1}$, 나머지: $${r + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 구한 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N}\\div${d}=${q}\\cdots${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // e306b07: 내림이 있고 나머지가 있는 (몇십몇)÷(몇) 가로셈의 몫과 나머지 구하기 - p.10
  T.push({
    id: 'e306b07',
    name: '내림이 있고 나머지가 있는 (몇십몇)÷(몇) 가로셈의 몫과 나머지 구하기',
    pages: [10],
    level: 2,
    gen(R) {
      const it = R.pick(POOL2);
      const { N, d, q, r } = it;
      const figure = {
        tool: 'drawMathBoxE13H',
        input: { mode: 'singleBox', text: `${N} ÷ ${d}` }
      };
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q}$, 나머지: $${r + 1}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${r === 1 ? 2 : r - 1}$`,
        `몫: $${q - 1}$, 나머지: $${r + 1}$`,
        `몫: $${q + 2}$, 나머지: $${r}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N}\\div${d}=${q}\\cdots${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // e306b08: 화살표 나눗셈 표에서 몫과 나머지 구하기 - p.12
  T.push({
    id: 'e306b08',
    name: '나눗셈 표에서 몫과 나머지 채우기',
    pages: [12],
    level: 2,
    gen(R) {
      const r1 = R.pick(POOL2.filter(x => x.N >= 52));
      let r2 = R.pick(POOL2.filter(x => x.N >= 52));
      while (r2.N === r1.N) {
        r2 = R.pick(POOL2.filter(x => x.N >= 52));
      }
      const figure = {
        tool: 'drawDivTableReme306b',
        input: {
          rows: [
            { a: r1.N, b: r1.d, q: '㉠', r: '㉡' },
            { a: r2.N, b: r2.d, q: '㉢', r: '㉣' }
          ]
        }
      };
      const correct = `$${r1.q}$, $${r1.r}$, $${r2.q}$, $${r2.r}$`;
      const wrongs = [
        `$${r1.q}$, $${r1.r}$, $${r2.q}$, $${r2.r + 1}$`,
        `$${r1.q - 1}$, $${r1.r}$, $${r2.q}$, $${r2.r}$`,
        `$${r1.q}$, $${r1.r + 1}$, $${r2.q - 1}$, $${r2.r}$`,
        `$${r1.q + 1}$, $${r1.r}$, $${r2.q + 1}$, $${r2.r}$`,
        `$${r2.q}$, $${r2.r}$, $${r1.q}$, $${r1.r}$`,
        `$${r1.q}$, $${r1.r}$, $${r2.q - 1}$, $${r2.r}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 하여 네모 안에는 몫을, 동그라미 안에는 나머지를 쓰려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${r1.N}\\div${r1.d}=${r1.q}\\cdots${r1.r}$이므로 ㉠은 $${r1.q}$, ㉡은 $${r1.r}$이고, $${r2.N}\\div${r2.d}=${r2.q}\\cdots${r2.r}$이므로 ㉢은 $${r2.q}$, ㉣은 $${r2.r}$이다.`
      };
    }
  });

  // e306b09: 나머지가 없는 (세 자리 수)÷(한 자리 수) 세로셈 빈칸 채우기 (몫이 세 자리 수) - p.13 (1),(2),(4)
  const POOL3_3DIGIT = [];
  for (let d = 2; d <= 9; d++) {
    for (let h = 1; h <= 4; h++) {
      for (let t = 0; t <= 9; t++) {
        const q = h * 100 + t * 10;
        const N = d * q;
        if (N >= 200 && N <= 990 && d * h < 10) {
          if (t === 0 || ((Math.floor(N / 100) - d * h) * 10 + Math.floor((N % 100) / 10) >= 10)) {
            POOL3_3DIGIT.push({ N, d, q, h, t });
          }
        }
      }
    }
  }

  T.push({
    id: 'e306b09',
    name: '나머지가 없는 (세 자리 수)÷(한 자리 수) 세로셈 빈칸 채우기 (몫이 세 자리 수)',
    pages: [13],
    level: 2,
    gen(R) {
      const it = R.pick(POOL3_3DIGIT.filter(x => x.t > 0));
      const { N, d, q, h, t } = it;
      const d2 = Math.floor(N / 100), d1 = Math.floor((N % 100) / 10), d0 = N % 10;
      const p1 = d * h;
      const rem1 = (d2 - p1) * 10 + d1;
      const p2 = d * t;
      const figure = {
        tool: 'drawLongDivE94H',
        input: {
          mode: 'steps',
          d,
          dividend: [d2, d1, d0],
          q: ['[㉠]', String(t), '0'],
          rows: [
            { cells: [String(p1), '', ''], line: true },
            { wide: { start: 0, span: 2, label: '[㉡]' } },
            { wide: { start: 0, span: 2, label: '[㉢]' }, line: true },
            { cells: ['', '', '0'] }
          ]
        }
      };
      const correct = `$${h}$, $${rem1}$, $${p2}$`;
      const wrongs = [
        `$${h + 1}$, $${rem1}$, $${p2}$`,
        `$${h}$, $${rem1 - d}$, $${p2}$`,
        `$${h}$, $${rem1}$, $${p2 - d}$`,
        `$${t}$, $${rem1}$, $${p2}$`,
        `$${h}$, $${rem1 + 10}$, $${p2}$`,
        `$${h + 1}$, $${rem1 + d}$, $${p2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N}\\div${d}=${q}$이므로 백의 자리 몫 ㉠은 $${h}$이고, ㉡과 ㉢은 모두 $${d}\\times${t}=${p2}$이다.`
      };
    }
  });

  // e306b10: 나머지가 없는 (세 자리 수)÷(한 자리 수) 세로셈 빈칸 채우기 (몫이 두 자리 수) - p.13 (3),(5),(6)
  const POOL3_2DIGIT = [];
  for (let d = 2; d <= 9; d++) {
    for (let q1 = 2; q1 <= 9; q1++) {
      for (let q0 = 1; q0 <= 9; q0++) {
        const q = q1 * 10 + q0;
        const N = d * q;
        const d2 = Math.floor(N / 100);
        const p1 = d * q1;
        const rem1 = N - p1 * 10;
        if (N >= 105 && N <= 891 && d2 < d && p1 >= 10 && rem1 >= 10) {
          POOL3_2DIGIT.push({ N, d, q, q1, q0, p1, rem1 });
        }
      }
    }
  }

  T.push({
    id: 'e306b10',
    name: '나머지가 없는 (세 자리 수)÷(한 자리 수) 세로셈 빈칸 채우기 (몫이 두 자리 수)',
    pages: [13],
    level: 2,
    gen(R) {
      const it = R.pick(POOL3_2DIGIT);
      const { N, d, q, q1, q0, p1, rem1 } = it;
      const d2 = Math.floor(N / 100), d1 = Math.floor((N % 100) / 10), d0 = N % 10;
      const figure = {
        tool: 'drawLongDivE94H',
        input: {
          mode: 'steps',
          d,
          dividend: [d2, d1, d0],
          q: ['', '[㉠]', String(q0)],
          rows: [
            { wide: { start: 0, span: 2, label: '[㉡]' }, line: true },
            { wide: { start: 1, span: 2, label: String(rem1) } },
            { wide: { start: 1, span: 2, label: '[㉢]' }, line: true },
            { cells: ['', '', '0'] }
          ]
        }
      };
      const correct = `$${q1}$, $${p1}$, $${rem1}$`;
      const wrongs = [
        `$${q1}$, $${p1}$, $${rem1 - d}$`,
        `$${q1 - 1}$, $${d * (q1 - 1)}$, $${rem1}$`,
        `$${q1 + 1}$, $${d * (q1 + 1)}$, $${rem1}$`,
        `$${q0}$, $${p1}$, $${rem1}$`,
        `$${q1}$, $${rem1}$, $${p1}$`,
        `$${q1}$, $${p1 - d}$, $${rem1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N}\\div${d}=${q}$이므로 십의 자리 몫 ㉠은 $${q1}$, ㉡은 $${d}\\times${q1}=${p1}$, ㉢은 $${d}\\times${q0}=${rem1}$이다.`
      };
    }
  });

  // e306b11: 나머지가 없는 (세 자리 수)÷(한 자리 수) 세로셈 계산하기 - p.14
  const POOL3_ALL = [];
  for (let d = 2; d <= 9; d++) {
    for (let q = 21; q <= 300; q++) {
      const N = d * q;
      if (N >= 105 && N <= 880) {
        POOL3_ALL.push({ N, d, q });
      }
    }
  }

  T.push({
    id: 'e306b11',
    name: '나머지가 없는 (세 자리 수)÷(한 자리 수) 세로셈 계산하기',
    pages: [14],
    level: 2,
    gen(R) {
      const it = R.pick(POOL3_ALL);
      const { N, d, q } = it;
      const figure = {
        tool: 'drawLongDivE91H',
        input: { mode: 'basic', d, dividend: N }
      };
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure,
        answer: q,
        solution: `$${N}\\div${d}=${q}$이므로 몫은 $${q}$이다.`
      };
    }
  });

    // 세 자리 나누어지는 수는 자리 배열로 넘기는 도구를 쓴다(두 자리까지만 그려지는 도구 대신)
  T.forEach(x => { if (x.id !== 'e306b11') return; const g = x.gen; x.gen = R => { const q = g(R), i = q.figure.input; q.figure = { tool: 'drawLongDivE90H', input: { mode: 'basic', d: i.d, dividend: String(i.dividend).split('').map(Number) } }; return q; }; });
return {
    unit: 'e306b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e306b',e)}}
