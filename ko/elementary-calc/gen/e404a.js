// ---- e404a
if(!CALLS['e404a']){CALLS['e404a']=1;try{
/**
 * drawStepEqe404a(input) : 분수의 덧셈과 뺄셈 단계별 빈칸 계산식을 그린다.
 * - mode: 'p1'(진분수 덧셈1) | 'p3'(진분수 덧셈2) | 'p5a'(진분수 뺄셈) | 'p5b'(1-진분수) | 'p7'(대분수 덧셈1) | 'p9a'(대분수 덧셈2-자연수분수) | 'p9b'(대분수 덧셈2-가분수) | 'p13'(대분수 뺄셈)
 * - d, a, b, w1?, w2?, blanks: string[]
 * - 예시: { mode: 'p1', d: 5, a: 1, b: 2, blanks: ['㉠', '㉡', '㉢'] }
 */
function drawStepEqe404a(input) {
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_TEXT = '#1B3A5B';
  const mode = input.mode, d = input.d, a = input.a, b = input.b, w1 = input.w1 || 1, w2 = input.w2 || 1, B = input.blanks || [];
  let svg = '';
  const txt = (x, y, s, sz = 16, anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${sz}" font-weight="bold" fill="${C_TEXT}" text-anchor="${anchor}" dominant-baseline="central">${s}</text>`;
  const line = (x1, y1, x2, y2, w = 1.6) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C_TEXT}" stroke-width="${w}" stroke-linecap="round"/>`;
  const box = (cx, cy, label, bw = 22, bh = 22) => {
    const x = cx - bw / 2, y = cy - bh / 2;
    let r = `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="3" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.5"/>`;
    if (label && label !== '□') r += txt(cx, cy, label, 14);
    return r;
  };
  const valOrBox = (cx, cy, v, bw = 22, bh = 22, sz = 15) => {
    const s = String(v);
    if (s === '□' || /[㉠-㉭]/.test(s)) return box(cx, cy, s, bw, bh);
    return txt(cx, cy, s, sz);
  };
  const frac = (cx, cy, num, den, bw = 22, bh = 20, sz = 15) => {
    let r = valOrBox(cx, cy - 13, num, bw, bh, sz);
    r += line(cx - 13, cy, cx + 13, cy);
    r += txt(cx, cy + 13, den, sz);
    return r;
  };
  const mfrac = (cx, cy, w, num, den, bw = 20, bh = 20, sz = 15) => {
    let r = valOrBox(cx - 13, cy, w, bw, bh, sz);
    r += frac(cx + 9, cy, num, den, bw, bh, sz);
    return r;
  };
  const combFrac = (cx, cy, n1, op, n2, den, bw = 22, bh = 20) => {
    let r = valOrBox(cx - 18, cy - 13, n1, bw, bh, 15);
    r += txt(cx, cy - 13, op, 15);
    r += valOrBox(cx + 18, cy - 13, n2, bw, bh, 15);
    r += line(cx - 32, cy, cx + 32, cy);
    r += txt(cx, cy + 13, den, 15);
    return r;
  };

  if (mode === 'p1' || mode === 'p5a') {
    const op = mode === 'p1' ? '+' : '−';
    const W = 280, H = 68, cy = 34;
    svg += frac(32, cy, a, d);
    svg += txt(56, cy, op);
    svg += frac(80, cy, b, d);
    svg += txt(106, cy, '=');
    svg += combFrac(152, cy, B[0], op, B[1], d);
    svg += txt(198, cy, '=');
    svg += frac(226, cy, B[2], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p3') {
    const W = 330, H = 68, cy = 34;
    svg += frac(26, cy, a, d);
    svg += txt(48, cy, '+');
    svg += frac(70, cy, b, d);
    svg += txt(94, cy, '=');
    svg += combFrac(136, cy, B[0], '+', B[1], d);
    svg += txt(178, cy, '=');
    svg += frac(202, cy, B[2], d);
    svg += txt(226, cy, '=');
    svg += mfrac(262, cy, B[3], B[4], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p5b') {
    const W = 330, H = 68, cy = 34;
    svg += txt(20, cy, '1');
    svg += txt(38, cy, '−');
    svg += frac(60, cy, a, d);
    svg += txt(84, cy, '=');
    svg += frac(108, cy, B[0], d);
    svg += txt(132, cy, '−');
    svg += frac(156, cy, a, d);
    svg += txt(180, cy, '=');
    svg += combFrac(222, cy, B[1], '−', a, d);
    svg += txt(264, cy, '=');
    svg += frac(290, cy, B[2], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p7' || mode === 'p13') {
    const op = mode === 'p7' ? '+' : '−';
    const W = 340, H = 124, cy1 = 32, cy2 = 92;
    svg += mfrac(28, cy1, w1, a, d);
    svg += txt(60, cy1, op);
    svg += mfrac(90, cy1, w2, b, d);
    svg += txt(122, cy1, '=');
    svg += txt(140, cy1, '(');
    svg += valOrBox(156, cy1, B[0], 20, 20);
    svg += txt(174, cy1, op);
    svg += valOrBox(192, cy1, B[1], 20, 20);
    svg += txt(208, cy1, ')');
    svg += txt(222, cy1, '+');
    svg += txt(236, cy1, '(');
    svg += frac(256, cy1, B[2], d, 20, 18);
    svg += txt(278, cy1, op);
    svg += frac(300, cy1, B[3], d, 20, 18);
    svg += txt(320, cy1, ')');

    svg += txt(94, cy2, '=');
    svg += valOrBox(118, cy2, B[4], 22, 22);
    svg += txt(142, cy2, '+');
    svg += frac(168, cy2, B[5], d, 22, 20);
    svg += txt(196, cy2, '=');
    svg += mfrac(230, cy2, B[6], B[7], d, 22, 20);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p9a') {
    const W = 340, H = 124, cy1 = 32, cy2 = 92;
    svg += mfrac(28, cy1, w1, a, d);
    svg += txt(60, cy1, '+');
    svg += mfrac(90, cy1, w2, b, d);
    svg += txt(122, cy1, '=');
    svg += txt(140, cy1, '(');
    svg += valOrBox(156, cy1, B[0], 20, 20);
    svg += txt(174, cy1, '+');
    svg += valOrBox(192, cy1, B[1], 20, 20);
    svg += txt(208, cy1, ')');
    svg += txt(222, cy1, '+');
    svg += txt(236, cy1, '(');
    svg += frac(256, cy1, B[2], d, 20, 18);
    svg += txt(278, cy1, '+');
    svg += frac(300, cy1, B[3], d, 20, 18);
    svg += txt(320, cy1, ')');

    svg += txt(42, cy2, '=');
    svg += valOrBox(66, cy2, B[4], 22, 20);
    svg += txt(88, cy2, '+');
    svg += frac(112, cy2, B[5], d, 22, 20);
    svg += txt(138, cy2, '=');
    svg += valOrBox(160, cy2, B[6], 22, 20);
    svg += txt(182, cy2, '+');
    svg += mfrac(214, cy2, B[7], B[8], d, 20, 20);
    svg += txt(246, cy2, '=');
    svg += mfrac(278, cy2, B[9], B[10], d, 20, 20);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p9b') {
    const W = 310, H = 68, cy = 34;
    svg += mfrac(30, cy, w1, a, d);
    svg += txt(62, cy, '+');
    svg += mfrac(94, cy, w2, b, d);
    svg += txt(126, cy, '=');
    svg += frac(150, cy, w1 * d + a, d);
    svg += txt(174, cy, '+');
    svg += frac(198, cy, B[0], d);
    svg += txt(222, cy, '=');
    svg += frac(246, cy, B[1], d);
    svg += txt(270, cy, '=');
    svg += mfrac(296, cy, B[2], B[3], d, 20, 20);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  return `<svg viewBox="0 0 100 40" width="100" height="40" xmlns="http://www.w3.org/2000/svg"></svg>`;
}

/**
 * drawAddGrid2x2e404a(input) : 가로·세로 화살표가 있는 2x2 대분수 덧셈 표를 그린다.
 * - cells: [[r1c1, r1c2], [r2c1, r2c2]] (각 원소는 {w, n, d})
 * - blanks: [우상, 우하, 좌하, 중하] 표기 배열 (예: ['㉠','㉡','㉢','㉣'] 또는 ['□','','',''])
 * - 예시: { cells: [[{w:1,n:4,d:5},{w:3,n:2,d:5}],[{w:2,n:3,d:5},{w:1,n:3,d:5}]], blanks: ['㉠','㉡','㉢','㉣'] }
 */
function drawAddGrid2x2e404a(input) {
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ARROW = '#ED764B', C_TEXT = '#1B3A5B';
  const W = 270, H = 226, ox = 56, oy = 46, cw = 64, ch = 54;
  const cells = input.cells, B = input.blanks || ['㉠', '㉡', '㉢', '㉣'];
  const txt = (x, y, s, sz = 16) =>
    `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${sz}" font-weight="bold" fill="${C_TEXT}" text-anchor="middle" dominant-baseline="central">${s}</text>`;
  const mfrac = (cx, cy, m) => {
    let r = txt(cx - 12, cy, m.w, 16);
    r += txt(cx + 6, cy - 11, m.n, 14);
    r += `<line x1="${cx - 3}" y1="${cy}" x2="${cx + 15}" y2="${cy}" stroke="${C_TEXT}" stroke-width="1.5"/>`;
    r += txt(cx + 6, cy + 11, m.d, 14);
    return r;
  };
  let svg = '';
  // 상단 화살표 (+)
  svg += `<line x1="${ox + 6}" y1="${oy - 22}" x2="${ox + cw * 2 - 14}" y2="${oy - 22}" stroke="${C_ARROW}" stroke-width="4" stroke-linecap="round"/>`;
  svg += `<polygon points="${ox + cw * 2 - 4},${oy - 22} ${ox + cw * 2 - 18},${oy - 29} ${ox + cw * 2 - 18},${oy - 15}" fill="${C_ARROW}"/>`;
  svg += `<circle cx="${ox + cw}" cy="${oy - 22}" r="12" fill="#FFFFFF" stroke="${C_ARROW}" stroke-width="2"/>`;
  svg += txt(ox + cw, oy - 22, '+', 16);

  // 좌측 화살표 (+)
  svg += `<line x1="${ox - 24}" y1="${oy + 6}" x2="${ox - 24}" y2="${oy + ch * 2 - 14}" stroke="${C_ARROW}" stroke-width="4" stroke-linecap="round"/>`;
  svg += `<polygon points="${ox - 24},${oy + ch * 2 - 4} ${ox - 31},${oy + ch * 2 - 18} ${ox - 17},${oy + ch * 2 - 18}" fill="${C_ARROW}"/>`;
  svg += `<circle cx="${ox - 24}" cy="${oy + ch}" r="12" fill="#FFFFFF" stroke="${C_ARROW}" stroke-width="2"/>`;
  svg += txt(ox - 24, oy + ch, '+', 16);

  // 2x2 수 칸 + 우측 2칸 + 하단 2칸
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) continue;
      const x = ox + c * cw, y = oy + r * ch;
      const isAns = r === 2 || c === 2;
      svg += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${isAns ? C_DARK : C_FILL}" stroke="${C_BORDER}" stroke-width="1.6"/>`;
      if (!isAns) {
        svg += mfrac(x + cw / 2, y + ch / 2, cells[r][c]);
      }
    }
  }
  const pos = [
    [ox + cw * 2.5, oy + ch * 0.5, B[0]],
    [ox + cw * 2.5, oy + ch * 1.5, B[1]],
    [ox + cw * 0.5, oy + ch * 2.5, B[2]],
    [ox + cw * 1.5, oy + ch * 2.5, B[3]]
  ];
  for (const [cx, cy, label] of pos) {
    if (label && label !== '□') svg += txt(cx, cy, label, 17);
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

const NEW_TOOLS = {
  drawStepEqe404a: function (input) { return drawStepEqe404a(input); },
  drawAddGrid2x2e404a: function (input) { return drawAddGrid2x2e404a(input); }
};

REGISTER((function (H) {
  const T = [];

  const tf = (n, d) => `\\frac{${n}}{${d}}`;
  const tmf = (w, n, d) => `${w}\\frac{${n}}{${d}}`;

  // 1. p.4 (PDF page 1): 진분수의 덧셈 (1) - 단계별 빈칸 채우기
  T.push({
    id: 'e404a01',
    name: '진분수의 덧셈 (1) - 계산 과정 빈칸 채우기',
    pages: [1],
    level: 1,
    gen(R) {
      const d = R.int(3, 13);
      const a = R.int(1, d - 2);
      const b = R.int(1, d - 1 - a);
      const s = a + b;
      const correct = `$${a}$, $${b}$, $${s}$`;
      const wrongs = [
        `$${a}$, $${b}$, $${s + 1}$`,
        `$${b}$, $${a}$, $${s}$`,
        `$${a}$, $${d}$, $${a + d}$`,
        `$${a}$, $${b}$, $${d}$`,
        `$${a + 1}$, $${b}$, $${s + 1}$`,
        `$${a}$, $${b}$, $${Math.max(1, s - 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepEqe404a',
          input: { mode: 'p1', d, a, b, blanks: ['㉠', '㉡', '㉢'] }
        },
        choices,
        answer,
        solution: `분모는 그대로 두고 분자끼리 더하면 $\\frac{${a}+${b}}{${d}}=\\frac{${s}}{${d}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${s}$이다.`
      };
    }
  });

  // 2. p.5 (PDF page 2): 진분수의 덧셈 (1) - 합이 진분수인 진분수끼리의 덧셈 계산
  T.push({
    id: 'e404a02',
    name: '진분수의 덧셈 (1) - 계산하기',
    pages: [2],
    level: 1,
    gen(R) {
      const d = R.int(4, 30);
      const a = R.int(1, d - 2);
      const b = R.int(1, d - 1 - a);
      const s = a + b;
      const correct = `$${tf(s, d)}$`;
      const wrongs = [
        `$${tf(s, d + d)}$`,
        `$${tf(Math.min(d - 1, s + 1), d)}$`,
        `$${tf(Math.max(1, s - 1), d)}$`,
        `$${tf(s + 2, d)}$`,
        `$${tf(Math.max(1, Math.abs(a - b)), d)}$`,
        `$${tf(s, d + 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const useCircle = d <= 12 && R.int(0, 1) === 0;
      const colors = ['주황', '초록', '파랑', '분홍', '보라'];
      const c1 = R.pick(colors);
      const c2 = R.pick(colors.filter(c => c !== c1));
      const figure = useCircle
        ? { tool: 'drawFracVisualE130H', input: { mode: 'circleAdd', parts: d, n1: a, n2: b, c1, c2 } }
        : { tool: 'drawFracDiagramE130H', input: { mode: 'box', lines: [`F(${a},${d}) + F(${b},${d})`] } };
      return {
        question: `다음 덧셈을 계산한 값을 고르세요.\n$${tf(a, d)}+${tf(b, d)}$`,
        figure,
        choices,
        answer,
        solution: `$${tf(a, d)}+${tf(b, d)}=\\frac{${a}+${b}}{${d}}=${tf(s, d)}$이다.`
      };
    }
  });

  // 3. p.6 (PDF page 3): 진분수의 덧셈 (2) - 단계별 빈칸 채우기
  T.push({
    id: 'e404a03',
    name: '진분수의 덧셈 (2) - 계산 과정 빈칸 채우기',
    pages: [3],
    level: 2,
    gen(R) {
      const d = R.int(4, 13);
      const a = R.int(2, d - 1);
      const b = R.int(d + 1 - a, d - 1);
      const s = a + b;
      const rem = s - d;
      const correct = `$${a}$, $${b}$, $${s}$, $1$, $${rem}$`;
      const wrongs = [
        `$${a}$, $${b}$, $${s}$, $1$, $${s}$`,
        `$${a}$, $${b}$, $${s + 1}$, $1$, $${rem + 1}$`,
        `$${b}$, $${a}$, $${s}$, $1$, $${rem}$`,
        `$${a}$, $${b}$, $${s}$, $2$, $${rem}$`,
        `$${a}$, $${b}$, $${s}$, $1$, $${Math.max(1, d - rem)}$`,
        `$${a}$, $${b}$, $${d}$, $1$, $${rem}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepEqe404a',
          input: { mode: 'p3', d, a, b, blanks: ['㉠', '㉡', '㉢', '㉣', '㉤'] }
        },
        choices,
        answer,
        solution: `$\\frac{${a}}{${d}}+\\frac{${b}}{${d}}=\\frac{${a}+${b}}{${d}}=\\frac{${s}}{${d}}=1\\frac{${rem}}{${d}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${s}$, ㉣은 $1$, ㉤은 $${rem}$이다.`
      };
    }
  });

  // 4. p.7 (PDF page 4): 진분수의 덧셈 (2) - 합이 1보다 큰 진분수끼리의 덧셈 계산
  T.push({
    id: 'e404a04',
    name: '진분수의 덧셈 (2) - 계산하기',
    pages: [4],
    level: 2,
    gen(R) {
      const d = R.int(3, 31);
      const a = R.int(2, d - 1);
      const b = R.int(d + 1 - a, d - 1);
      const s = a + b;
      const rem = s - d;
      const correct = `$${tmf(1, rem, d)}$`;
      const wrongs = [
        `$${tmf(1, Math.min(d - 1, rem + 1), d)}$`,
        `$${tmf(1, Math.max(1, rem - 1), d)}$`,
        `$${tmf(2, rem, d)}$`,
        `$${tf(rem, d)}$`,
        `$${tmf(1, Math.max(1, d - rem), d)}$`,
        `$${tf(s, d + d)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const usePie = d <= 10 && R.int(0, 1) === 0;
      const colors = ['주황', '초록', '파랑', '분홍', '보라'];
      const c1 = R.pick(colors);
      const c2 = R.pick(colors.filter(c => c !== c1));
      const figure = usePie
        ? { tool: 'drawFracVisualE132H', input: { mode: 'pieAdd', den: d, n1: a, n2: b, color1: c1, color2: c2 } }
        : { tool: 'drawFracDiagramE130H', input: { mode: 'box', lines: [`F(${a},${d}) + F(${b},${d})`] } };
      return {
        question: `다음 덧셈을 계산한 값을 고르세요.\n$${tf(a, d)}+${tf(b, d)}$`,
        figure,
        choices,
        answer,
        solution: `$${tf(a, d)}+${tf(b, d)}=${tf(s, d)}=${tmf(1, rem, d)}$이다.`
      };
    }
  });

  // 5. p.8 (PDF page 5) 앞부분(1~6번): 진분수끼리의 뺄셈 - 계산 과정 빈칸 채우기
  T.push({
    id: 'e404a05',
    name: '진분수의 뺄셈 - 진분수끼리의 뺄셈 과정 빈칸 채우기',
    pages: [5],
    level: 1,
    gen(R) {
      const d = R.int(3, 9);
      const a = R.int(2, d - 1);
      const b = R.int(1, a - 1);
      const diff = a - b;
      const correct = `$${a}$, $${b}$, $${diff}$`;
      const wrongs = [
        `$${a}$, $${b}$, $${a + b}$`,
        `$${b}$, $${a}$, $${diff}$`,
        `$${a}$, $${b}$, $${diff + 1}$`,
        `$${d}$, $${b}$, $${d - b}$`,
        `$${a}$, $${d}$, $${diff}$`,
        `$${a}$, $${b}$, $${Math.max(1, diff - 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepEqe404a',
          input: { mode: 'p5a', d, a, b, blanks: ['㉠', '㉡', '㉢'] }
        },
        choices,
        answer,
        solution: `분모는 그대로 두고 분자끼리 빼면 $\\frac{${a}-${b}}{${d}}=\\frac{${diff}}{${d}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${diff}$이다.`
      };
    }
  });

  // 6. p.8 (PDF page 5) 뒷부분(7~10번): 1-(진분수) - 계산 과정 빈칸 채우기
  T.push({
    id: 'e404a06',
    name: '진분수의 뺄셈 - 1에서 진분수 빼기 과정 빈칸 채우기',
    pages: [5],
    level: 2,
    gen(R) {
      const d = R.int(4, 9);
      const a = R.int(1, d - 1);
      const diff = d - a;
      const correct = `$${d}$, $${d}$, $${diff}$`;
      const wrongs = [
        `$${d}$, $${a}$, $${diff}$`,
        `$1$, $1$, $${diff}$`,
        `$${d}$, $${d}$, $${a}$`,
        `$${d}$, $${d}$, $${Math.min(d - 1, diff + 1)}$`,
        `$${d + 1}$, $${d + 1}$, $${diff + 1}$`,
        `$${d}$, $${d}$, $${Math.max(1, diff - 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepEqe404a',
          input: { mode: 'p5b', d, a, b: 1, blanks: ['㉠', '㉡', '㉢'] }
        },
        choices,
        answer,
        solution: `$1$을 $\\frac{${d}}{${d}}$로 바꾸어 계산하면 $1-\\frac{${a}}{${d}}=\\frac{${d}}{${d}}-\\frac{${a}}{${d}}=\\frac{${d}-${a}}{${d}}=\\frac{${diff}}{${d}}$이므로 ㉠은 $${d}$, ㉡은 $${d}$, ㉢은 $${diff}$이다.`
      };
    }
  });

  // 7. p.9 (PDF page 6) 앞부분(1~14번): 진분수끼리의 뺄셈 계산하기
  T.push({
    id: 'e404a07',
    name: '진분수의 뺄셈 - 진분수끼리의 뺄셈 계산하기',
    pages: [6],
    level: 1,
    gen(R) {
      const d = R.int(4, 17);
      const a = R.int(2, d - 1);
      const b = R.int(1, a - 1);
      const diff = a - b;
      const correct = `$${tf(diff, d)}$`;
      const wrongs = [
        `$${tf(a + b, d)}$`,
        `$${tf(Math.min(d - 1, diff + 1), d)}$`,
        `$${tf(Math.max(1, diff - 1), d)}$`,
        `$${tf(diff, d + d)}$`,
        `$${tf(d - a, d)}$`,
        `$${tf(diff + 2, d)}$`,
        `$${tf(diff, d + 1)}$`,
        `$${tf(diff + 1, d + 1)}$`,
        `$${tf(a, d + d)}$`,
        `$${tf(diff, d + 2)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const useBar = d <= 10 && R.int(0, 1) === 0;
      const color = R.pick(['파랑', '초록', '주황', '분홍', '보라']);
      const figure = useBar
        ? { tool: 'drawFracVisualE133H', input: { mode: 'bars', total: 1, den: d, shaded: a, cross: b, color } }
        : { tool: 'drawFracDiagramE130H', input: { mode: 'box', lines: [`F(${a},${d}) - F(${b},${d})`] } };
      return {
        question: `다음 뺄셈을 계산한 값을 고르세요.\n$${tf(a, d)}-${tf(b, d)}$`,
        figure,
        choices,
        answer,
        solution: `$${tf(a, d)}-${tf(b, d)}=\\frac{${a}-${b}}{${d}}=${tf(diff, d)}$이다.`
      };
    }
  });

  // 8. p.9 (PDF page 6) 뒷부분(15~20번): 1-(진분수) 계산하기
  T.push({
    id: 'e404a08',
    name: '진분수의 뺄셈 - 1에서 진분수 빼기 계산하기',
    pages: [6],
    level: 2,
    gen(R) {
      const d = R.int(3, 15);
      const a = R.int(1, d - 1);
      const diff = d - a;
      const correct = `$${tf(diff, d)}$`;
      const wrongs = [
        `$${tf(a, d)}$`,
        `$${tf(Math.min(d - 1, diff + 1), d)}$`,
        `$${tf(Math.max(1, diff - 1), d)}$`,
        `$${tmf(1, a, d)}$`,
        `$${tmf(1, diff, d)}$`,
        `$${tf(diff, d + 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const useCircle = d <= 10 && R.int(0, 1) === 0;
      const color = R.pick(['분홍', '초록', '주황', '파랑', '보라']);
      const figure = useCircle
        ? { tool: 'drawFracVisualE133H', input: { mode: 'circles', total: 1, den: d, shaded: d, cross: a, color } }
        : { tool: 'drawFracDiagramE130H', input: { mode: 'box', lines: [`1 - F(${a},${d})`] } };
      return {
        question: `다음 뺄셈을 계산한 값을 고르세요.\n$1-${tf(a, d)}$`,
        figure,
        choices,
        answer,
        solution: `$1-${tf(a, d)}=${tf(d, d)}-${tf(a, d)}=${tf(diff, d)}$이다.`
      };
    }
  });

  // 9. p.10 (PDF page 7): 대분수의 덧셈 (1) - 단계별 빈칸 채우기
  T.push({
    id: 'e404a09',
    name: '대분수의 덧셈 (1) - 계산 과정 빈칸 채우기',
    pages: [7],
    level: 2,
    gen(R) {
      const d = R.int(4, 9);
      const w1 = R.int(1, 3);
      const w2 = R.int(1, 5);
      const a = R.int(1, d - 2);
      const b = R.int(1, d - 1 - a);
      const ws = w1 + w2;
      const ns = a + b;
      const modeAsk = R.int(0, 1);
      const blanks = modeAsk === 0
        ? [w1, w2, a, b, '㉠', '㉡', '㉢', '㉣']
        : ['㉠', '㉡', '㉢', '㉣', ws, ns, ws, ns];
      const correct = modeAsk === 0
        ? `$${ws}$, $${ns}$, $${ws}$, $${ns}$`
        : `$${w1}$, $${w2}$, $${a}$, $${b}$`;
      const wrongs = modeAsk === 0
        ? [
            `$${ws}$, $${ns}$, $${ws + 1}$, $${ns}$`,
            `$${ws + 1}$, $${ns}$, $${ws + 1}$, $${ns}$`,
            `$${ws}$, $${ns + 1}$, $${ws}$, $${ns + 1}$`,
            `$${w1}$, $${ns}$, $${ws}$, $${ns}$`,
            `$${ws}$, $${a}$, $${ws}$, $${ns}$`,
            `$${ws}$, $${d}$, $${ws}$, $${d}$`
          ]
        : [
            `$${w1}$, $${a}$, $${w2}$, $${b}$`,
            `$${a}$, $${b}$, $${w1}$, $${w2}$`,
            `$${w2}$, $${w1}$, $${b}$, $${a}$`,
            `$${w1}$, $${w2}$, $${a}$, $${ns}$`,
            `$${w1}$, $${w2 + 1}$, $${a}$, $${b}$`,
            `$${w1}$, $${w2}$, $${d}$, $${b}$`
          ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepEqe404a',
          input: { mode: 'p7', d, a, b, w1, w2, blanks }
        },
        choices,
        answer,
        solution: `자연수 부분끼리 더하면 $${w1}+${w2}=${ws}$이고 진분수 부분끼리 더하면 $\\frac{${a}}{${d}}+\\frac{${b}}{${d}}=\\frac{${ns}}{${d}}$이므로 합은 $${tmf(ws, ns, d)}$이다.`
      };
    }
  });

  // 10. p.11 (PDF page 8): 대분수의 덧셈 (1) - 계산하기
  T.push({
    id: 'e404a10',
    name: '대분수의 덧셈 (1) - 계산하기',
    pages: [8],
    level: 2,
    gen(R) {
      const d = R.int(3, 20);
      const w1 = R.int(1, 4);
      const w2 = R.int(1, 5);
      const a = R.int(1, d - 2);
      const b = R.int(1, d - 1 - a);
      const ws = w1 + w2;
      const ns = a + b;
      const correct = `$${tmf(ws, ns, d)}$`;
      const wrongs = [
        `$${tmf(ws + 1, ns, d)}$`,
        `$${tmf(Math.max(1, ws - 1), ns, d)}$`,
        `$${tmf(ws, Math.min(d - 1, ns + 1), d)}$`,
        `$${tmf(ws, Math.max(1, ns - 1), d)}$`,
        `$${tmf(ws, ns, d + d)}$`,
        `$${tf(ns, d)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const useFlow = R.int(0, 1) === 0;
      const figure = useFlow
        ? { tool: 'drawFracDiagramE135H', input: { mode: 'flow', left: `${w1} ${a}/${d}`, op: `+${w2} ${b}/${d}`, right: '' } }
        : { tool: 'drawFracDiagramE130H', input: { mode: 'box', lines: [`M(${w1},${a},${d}) + M(${w2},${b},${d})`] } };
      return {
        question: `다음 덧셈을 계산한 값을 고르세요.\n$${tmf(w1, a, d)}+${tmf(w2, b, d)}$`,
        figure,
        choices,
        answer,
        solution: `$${tmf(w1, a, d)}+${tmf(w2, b, d)}=(${w1}+${w2})+\\left(${tf(a, d)}+${tf(b, d)}\\right)=${ws}+${tf(ns, d)}=${tmf(ws, ns, d)}$이다.`
      };
    }
  });

  // 11. p.12 (PDF page 9) 홀수번(1, 3, 5번): 대분수의 덧셈 (2) - 방법 1(자연수와 진분수 나누어 더하기) 빈칸
  T.push({
    id: 'e404a11',
    name: '대분수의 덧셈 (2) - 자연수와 진분수로 나누어 계산하기 빈칸',
    pages: [9],
    level: 3,
    gen(R) {
      const d = R.int(4, 9);
      const w1 = R.int(1, 3);
      const w2 = R.int(1, 3);
      const a = R.int(2, d - 1);
      const b = R.int(d + 1 - a, d - 1);
      const ws = w1 + w2;
      const ns = a + b;
      const rem = ns - d;
      const fw = ws + 1;
      const blanks = [w1, w2, a, b, '㉠', '㉡', ws, 1, '㉢', '㉣', '㉤'];
      const correct = `$${ws}$, $${ns}$, $${rem}$, $${fw}$, $${rem}$`;
      const wrongs = [
        `$${ws}$, $${ns}$, $${rem}$, $${ws}$, $${rem}$`,
        `$${ws}$, $${ns}$, $${ns}$, $${fw}$, $${ns}$`,
        `$${ws + 1}$, $${ns}$, $${rem}$, $${fw + 1}$, $${rem}$`,
        `$${ws}$, $${ns}$, $${rem + 1}$, $${fw}$, $${rem + 1}$`,
        `$${ws}$, $${d}$, $${rem}$, $${fw}$, $${rem}$`,
        `$${ws}$, $${ns}$, $${d - rem}$, $${fw}$, $${d - rem}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepEqe404a',
          input: { mode: 'p9a', d, a, b, w1, w2, blanks }
        },
        choices,
        answer,
        solution: `$(${w1}+${w2})+\\left(${tf(a, d)}+${tf(b, d)}\\right)=${ws}+${tf(ns, d)}=${ws}+1${tf(rem, d)}=${tmf(fw, rem, d)}$이므로 ㉠은 $${ws}$, ㉡은 $${ns}$, ㉢은 $${rem}$, ㉣은 $${fw}$, ㉤은 $${rem}$이다.`
      };
    }
  });

  // 12. p.12 (PDF page 9) 짝수번(2, 4, 6번): 대분수의 덧셈 (2) - 방법 2(가분수로 바꾸어 더하기) 빈칸
  T.push({
    id: 'e404a12',
    name: '대분수의 덧셈 (2) - 가분수로 바꾸어 계산하기 빈칸',
    pages: [9],
    level: 3,
    gen(R) {
      const d = R.int(4, 9);
      const w1 = R.int(1, 3);
      const w2 = R.int(1, 3);
      const a = R.int(2, d - 1);
      const b = R.int(d + 1 - a, d - 1);
      const imp1 = w1 * d + a;
      const imp2 = w2 * d + b;
      const tot = imp1 + imp2;
      const fw = w1 + w2 + 1;
      const rem = a + b - d;
      const correct = `$${imp2}$, $${tot}$, $${fw}$, $${rem}$`;
      const wrongs = [
        `$${imp2}$, $${tot}$, $${w1 + w2}$, $${rem}$`,
        `$${w2 + b}$, $${imp1 + w2 + b}$, $${fw}$, $${rem}$`,
        `$${imp2}$, $${tot + 1}$, $${fw}$, $${rem + 1}$`,
        `$${imp2 + 1}$, $${tot + 1}$, $${fw}$, $${rem}$`,
        `$${imp2}$, $${tot}$, $${fw}$, $${a + b}$`,
        `$${imp1}$, $${tot}$, $${fw}$, $${rem}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepEqe404a',
          input: { mode: 'p9b', d, a, b, w1, w2, blanks: ['㉠', '㉡', '㉢', '㉣'] }
        },
        choices,
        answer,
        solution: `$${tmf(w1, a, d)}+${tmf(w2, b, d)}=${tf(imp1, d)}+${tf(imp2, d)}=${tf(tot, d)}=${tmf(fw, rem, d)}$이므로 ㉠은 $${imp2}$, ㉡은 $${tot}$, ㉢은 $${fw}$, ㉣은 $${rem}$이다.`
      };
    }
  });

  // 13. p.13, p.14 (PDF page 10, 11): 대분수의 덧셈 (2) - 계산하기
  T.push({
    id: 'e404a13',
    name: '대분수의 덧셈 (2) - 계산하기',
    pages: [10, 11],
    level: 2,
    gen(R) {
      const d = R.int(3, 20);
      const w1 = R.int(1, 7);
      const w2 = R.int(1, 6);
      const a = R.int(2, d - 1);
      const b = R.int(d + 1 - a, d - 1);
      const fw = w1 + w2 + 1;
      const rem = a + b - d;
      const correct = `$${tmf(fw, rem, d)}$`;
      const wrongs = [
        `$${tmf(w1 + w2, rem, d)}$`,
        `$${tmf(fw + 1, rem, d)}$`,
        `$${tmf(fw, Math.min(d - 1, rem + 1), d)}$`,
        `$${tmf(fw, Math.max(1, rem - 1), d)}$`,
        `$${tmf(w1 + w2, a + b, d)}$`,
        `$${tmf(fw, Math.max(1, d - rem), d)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const useFlow = R.int(0, 1) === 0;
      const figure = useFlow
        ? { tool: 'drawFracDiagramE135H', input: { mode: 'flow', left: `${w1} ${a}/${d}`, op: `+${w2} ${b}/${d}`, right: '' } }
        : { tool: 'drawFracDiagramE130H', input: { mode: 'box', lines: [`M(${w1},${a},${d}) + M(${w2},${b},${d})`] } };
      return {
        question: `다음 덧셈을 계산한 값을 고르세요.\n$${tmf(w1, a, d)}+${tmf(w2, b, d)}$`,
        figure,
        choices,
        answer,
        solution: `$${tmf(w1, a, d)}+${tmf(w2, b, d)}=(${w1}+${w2})+\\left(${tf(a, d)}+${tf(b, d)}\\right)=${w1 + w2}+${tf(a + b, d)}=${tmf(fw, rem, d)}$이다.`
      };
    }
  });

  // 14. p.15 (PDF page 12): 대분수의 덧셈 (2) - 가로·세로 덧셈 표 빈칸 채우기
  T.push({
    id: 'e404a14',
    name: '대분수의 덧셈 (2) - 덧셈 표 빈칸 채우기',
    pages: [12],
    level: 3,
    gen(R) {
      const d = R.int(5, 13);
      const mkPair = () => {
        const n1 = R.int(2, d - 1);
        const n2 = R.int(d + 1 - n1, d - 1);
        return [n1, n2];
      };
      const [n11, n12] = mkPair();
      const n21 = R.int(Math.max(2, d + 1 - n11), d - 1);
      const n22 = R.int(Math.max(2, d + 1 - n12, d + 1 - n21), d - 1);
      const w11 = R.int(1, 5), w12 = R.int(1, 3), w21 = R.int(1, 3), w22 = R.int(1, 3);
      const cells = [
        [{ w: w11, n: n11, d }, { w: w12, n: n12, d }],
        [{ w: w21, n: n21, d }, { w: w22, n: n22, d }]
      ];
      const addM = (m1, m2) => {
        const s = m1.n + m2.n;
        const carry = Math.floor(s / d);
        const rem = s % d;
        return rem === 0 ? `${m1.w + m2.w + carry}` : tmf(m1.w + m2.w + carry, rem, d);
      };
      const r1 = addM(cells[0][0], cells[0][1]);
      const r2 = addM(cells[1][0], cells[1][1]);
      const c1 = addM(cells[0][0], cells[1][0]);
      const c2 = addM(cells[0][1], cells[1][1]);

      const pairIdx = R.int(0, 1);
      const blanks = pairIdx === 0 ? ['㉠', '㉡', '', ''] : ['', '', '㉠', '㉡'];
      const ans1 = pairIdx === 0 ? r1 : c1;
      const ans2 = pairIdx === 0 ? r2 : c2;
      const correct = `$${ans1}$, $${ans2}$`;

      const fakeM = (m1, m2, dw, dn) => {
        const s = m1.n + m2.n;
        const w = Math.max(1, m1.w + m2.w + 1 + dw);
        const rem = Math.max(1, Math.min(d - 1, (s % d || 1) + dn));
        return tmf(w, rem, d);
      };
      const p1a = pairIdx === 0 ? cells[0][0] : cells[0][0];
      const p1b = pairIdx === 0 ? cells[0][1] : cells[1][0];
      const p2a = pairIdx === 0 ? cells[1][0] : cells[0][1];
      const p2b = pairIdx === 0 ? cells[1][1] : cells[1][1];

      const wrongs = [
        `$${fakeM(p1a, p1b, -1, 0)}$, $${ans2}$`,
        `$${ans1}$, $${fakeM(p2a, p2b, -1, 0)}$`,
        `$${fakeM(p1a, p1b, -1, 0)}$, $${fakeM(p2a, p2b, -1, 0)}$`,
        `$${fakeM(p1a, p1b, 0, 1)}$, $${ans2}$`,
        `$${ans1}$, $${fakeM(p2a, p2b, 0, 1)}$`,
        `$${ans2}$, $${ans1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '화살표 방향대로 더하여 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawAddGrid2x2e404a',
          input: { cells, blanks }
        },
        choices,
        answer,
        solution: `㉠은 $${tmf(p1a.w, p1a.n, d)}+${tmf(p1b.w, p1b.n, d)}=${ans1}$이고, ㉡은 $${tmf(p2a.w, p2a.n, d)}+${tmf(p2b.w, p2b.n, d)}=${ans2}$이다.`
      };
    }
  });

  // 15. p.16 (PDF page 13): 받아내림이 없는 대분수의 뺄셈 - 계산 과정 빈칸 채우기
  T.push({
    id: 'e404a15',
    name: '받아내림이 없는 대분수의 뺄셈 - 계산 과정 빈칸 채우기',
    pages: [13],
    level: 2,
    gen(R) {
      const d = R.int(3, 9);
      const w1 = R.int(2, 5);
      const w2 = R.int(1, w1 - 1);
      const a = R.int(2, d - 1);
      const b = R.int(1, a - 1);
      const wd = w1 - w2;
      const nd = a - b;
      const modeAsk = R.int(0, 1);
      const blanks = modeAsk === 0
        ? [w1, w2, a, b, '㉠', '㉡', '㉢', '㉣']
        : ['㉠', '㉡', '㉢', '㉣', wd, nd, wd, nd];
      const correct = modeAsk === 0
        ? `$${wd}$, $${nd}$, $${wd}$, $${nd}$`
        : `$${w1}$, $${w2}$, $${a}$, $${b}$`;
      const wrongs = modeAsk === 0
        ? [
            `$${w1 + w2}$, $${nd}$, $${w1 + w2}$, $${nd}$`,
            `$${wd}$, $${a + b}$, $${wd}$, $${a + b}$`,
            `$${wd + 1}$, $${nd}$, $${wd + 1}$, $${nd}$`,
            `$${wd}$, $${nd + 1}$, $${wd}$, $${nd + 1}$`,
            `$${wd}$, $${nd}$, $${wd + 1}$, $${nd}$`,
            `$${w1}$, $${nd}$, $${wd}$, $${nd}$`
          ]
        : [
            `$${w1}$, $${a}$, $${w2}$, $${b}$`,
            `$${a}$, $${b}$, $${w1}$, $${w2}$`,
            `$${w2}$, $${w1}$, $${b}$, $${a}$`,
            `$${w1}$, $${w2}$, $${b}$, $${a}$`,
            `$${w1}$, $${w2}$, $${a}$, $${nd}$`,
            `$${w1 + 1}$, $${w2}$, $${a}$, $${b}$`
          ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepEqe404a',
          input: { mode: 'p13', d, a, b, w1, w2, blanks }
        },
        choices,
        answer,
        solution: `자연수 부분끼리 빼면 $${w1}-${w2}=${wd}$이고 진분수 부분끼리 빼면 $\\frac{${a}}{${d}}-\\frac{${b}}{${d}}=\\frac{${nd}}{${d}}$이므로 차는 $${tmf(wd, nd, d)}$이다.`
      };
    }
  });

    const boxTo = (r) => {
    if (r.figure && r.figure.tool === 'drawFracDiagramE130H' && r.figure.input.mode === 'box') {
      const e = r.figure.input.lines[0].replace(/M\((\d+),(\d+),(\d+)\)/g, '$1 F($2,$3)').replace(/ - /g, ' − ');
      r.figure = { tool: 'drawFracBoxE132H', input: { mode: 'eq', expr: e + ' = [㉠]' } };
      r.question = r.question.split('\n')[0].replace(/다음 (덧셈|뺄셈|식)을 계산한 값을 고르세요\./, '㉠에 알맞은 값을 고르세요.');
    }
    return r;
  };
  T.forEach((t) => { const g = t.gen; t.gen = (R) => boxTo(g(R)); });
  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e404a12'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e404a12') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawStepEqe404aFix2') f.tool = 'drawStepEqe404aFix3'; return r; }; });
  return {
    unit: 'e404a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e404a',e)}}
