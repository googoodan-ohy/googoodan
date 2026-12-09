// ---- w316
if(!CALLS['w316']){CALLS['w316']=1;try{
/**
 * drawGridAnswerw316(input)
 * <보기> 상자와 3x3 기호·수 표, 아래 곱셈식 4개를 그린다.
 * input: {
 *   exEq: "232 × 2 = 464",
 *   exAns: 464,
 *   cells: [464, {label:"가", val:946}, {label:"나", val:864}, ...], // 길이 9
 *   eqs: [{text:"432 × 2 =", sym:"㉠"}, ...] // 길이 4
 * }
 */
function drawGridAnswerw316(input) {
  const W = 330, H = 260;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // <보기> 상자
  s += `<rect x="15" y="12" width="300" height="44" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="35" y="30" font-size="14" font-weight="bold" fill="#176E5C">&lt;보기&gt;</text>`;
  s += `<text x="165" y="44" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${input.exEq}</text>`;

  // 3x3 표
  const gx = 75, gy = 68, cw = 60, ch = 34;
  for (let i = 0; i < 9; i++) {
    const r = Math.floor(i / 3), c = i % 3;
    const x = gx + c * cw, y = gy + r * ch;
    const cell = input.cells[i];
    const isEx = (typeof cell === 'number' || !cell.label);
    const fill = isEx ? '#AEDDCF' : '#FFFFFF';
    s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${fill}" stroke="#176E5C" stroke-width="1.5"/>`;
    if (isEx) {
      const val = typeof cell === 'number' ? cell : cell.val;
      s += `<text x="${x + cw / 2}" y="${y + 23}" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${val}</text>`;
    } else {
      s += `<text x="${x + 6}" y="${y + 14}" font-size="12" font-weight="bold" fill="#176E5C">${cell.label}</text>`;
      s += `<text x="${x + cw / 2 + 4}" y="${y + 25}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${cell.val}</text>`;
    }
  }

  // 아래 4개 식
  const pos = [
    { x: 20, y: 198 },
    { x: 175, y: 198 },
    { x: 20, y: 238 },
    { x: 175, y: 238 }
  ];
  for (let i = 0; i < 4; i++) {
    const eq = input.eqs[i];
    const p = pos[i];
    s += `<text x="${p.x + 85}" y="${p.y}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="end">${eq.text}</text>`;
    s += `<rect x="${p.x + 92}" y="${p.y - 18}" width="42" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${p.x + 113}" y="${p.y}" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">${eq.sym}</text>`;
  }
  s += `</svg>`;
  return s;
}

/**
 * drawPartialVertw316(input)
 * 세 자리 수 × 한 자리 수의 자리별 부분곱 세로셈을 그린다.
 * input: {
 *   a: [2, 6, 3],
 *   b: 3,
 *   rows: [ [9], [1, 8, 0], "㉡" ], // 각 행은 숫자 배열(우측 정렬) 또는 빈칸 기호 문자열(상자)
 *   sum: "㉢" // 숫자 배열 또는 빈칸 기호 문자열(상자)
 * }
 */
function drawPartialVertw316(input) {
  const W = 240, H = 225;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const cx = [80, 115, 150, 185]; // 천, 백, 십, 일 자리 중심 x
  const a = input.a;
  const startA = 4 - a.length;
  for (let i = 0; i < a.length; i++) {
    s += `<text x="${cx[startA + i]}" y="32" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a[i]}</text>`;
  }
  s += `<text x="${cx[0]}" y="60" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>`;
  s += `<text x="${cx[3]}" y="60" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${input.b}</text>`;
  s += `<line x1="60" y1="70" x2="205" y2="70" stroke="#1B3A5B" stroke-width="2"/>`;

  let y = 96;
  for (let r = 0; r < input.rows.length; r++) {
    const row = input.rows[r];
    if (typeof row === 'string') {
      const boxW = r === 0 ? 36 : 125;
      const boxX = 200 - boxW;
      s += `<rect x="${boxX}" y="${y - 20}" width="${boxW}" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
      s += `<text x="${boxX + boxW / 2}" y="${y - 2}" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">${row}</text>`;
    } else if (Array.isArray(row)) {
      const st = 4 - row.length;
      for (let i = 0; i < row.length; i++) {
        s += `<text x="${cx[st + i]}" y="${y - 1}" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${row[i]}</text>`;
      }
    }
    y += 32;
  }

  s += `<line x1="60" y1="${y - 16}" x2="205" y2="${y - 16}" stroke="#1B3A5B" stroke-width="2"/>`;
  const sum = input.sum;
  if (typeof sum === 'string') {
    const boxW = 125, boxX = 200 - boxW;
    s += `<rect x="${boxX}" y="${y - 8}" width="${boxW}" height="28" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${boxX + boxW / 2}" y="${y + 11}" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">${sum}</text>`;
  } else if (Array.isArray(sum)) {
    const st = 4 - sum.length;
    for (let i = 0; i < sum.length; i++) {
      s += `<text x="${cx[st + i]}" y="${y + 12}" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${sum[i]}</text>`;
    }
  }
  s += `</svg>`;
  return s;
}

/**
 * drawLTableMulw316(input)
 * 가로·세로 ㄱ자 모양 곱셈 표와 화살표를 그린다.
 * input: {
 *   center: 132,
 *   rightFactor: 3,
 *   downFactor: 2,
 *   rightBlank: "㉠",
 *   downBlank: "㉡"
 * }
 */
function drawLTableMulw316(input) {
  const W = 280, H = 185;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const gx = 55, gy = 40, cw = 68, ch = 42;

  // 위쪽 화살표와 ×
  s += `<line x1="${gx + 10}" y1="20" x2="${gx + cw * 2 - 10}" y2="20" stroke="#ED764B" stroke-width="2.5"/>`;
  s += `<polygon points="${gx + cw * 2 - 4},20 ${gx + cw * 2 - 14},15 ${gx + cw * 2 - 14},25" fill="#ED764B"/>`;
  s += `<circle cx="${gx + cw}" cy="20" r="11" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="${gx + cw}" y="25" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>`;

  // 왼쪽 화살표와 ×
  s += `<line x1="28" y1="${gy + 8}" x2="28" y2="${gy + ch * 2 - 8}" stroke="#ED764B" stroke-width="2.5"/>`;
  s += `<polygon points="28,${gy + ch * 2 - 2} 23,${gy + ch * 2 - 12} 33,${gy + ch * 2 - 12}" fill="#ED764B"/>`;
  s += `<circle cx="28" cy="${gy + ch}" r="11" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="28" y="${gy + ch + 5}" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>`;

  // 가로 3칸: (0,0), (0,1), (0,2)
  const cells = [
    { r: 0, c: 0, text: String(input.center), fill: '#D9F0E9', color: '#1B3A5B' },
    { r: 0, c: 1, text: String(input.rightFactor), fill: '#D9F0E9', color: '#1B3A5B' },
    { r: 0, c: 2, text: String(input.rightBlank), fill: '#FFFFFF', color: '#E2553A' },
    { r: 1, c: 0, text: String(input.downFactor), fill: '#D9F0E9', color: '#1B3A5B' },
    { r: 2, c: 0, text: String(input.downBlank), fill: '#FFFFFF', color: '#E2553A' }
  ];
  for (const cell of cells) {
    const x = gx + cell.c * cw, y = gy + cell.r * ch;
    s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${cell.fill}" stroke="#176E5C" stroke-width="2"/>`;
    s += `<text x="${x + cw / 2}" y="${y + 27}" font-size="17" font-weight="bold" fill="${cell.color}" text-anchor="middle">${cell.text}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawGridAnswerw316,
  drawPartialVertw316,
  drawLTableMulw316
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2, 3, 4) - 3단계
  T.push({
    id: 'w31601',
    name: '자리별 곱으로 세 자리 수와 한 자리 수의 곱 구하기',
    pages: [1, 2, 3, 4],
    level: 3,
    gen(R) {
      const pairs = [
        [1, 2, 3, 2], [1, 2, 3, 3], [1, 3, 2, 2], [1, 3, 2, 3], [1, 2, 4, 2],
        [1, 4, 2, 2], [2, 1, 2, 3], [2, 1, 2, 4], [2, 1, 3, 2], [2, 1, 3, 3],
        [2, 1, 4, 2], [2, 2, 1, 3], [2, 2, 1, 4], [2, 2, 3, 2], [2, 2, 4, 2],
        [2, 3, 1, 2], [2, 3, 1, 3], [2, 3, 2, 2], [2, 4, 1, 2], [3, 1, 2, 2],
        [3, 1, 2, 3], [3, 1, 3, 2], [3, 1, 3, 3], [3, 2, 1, 2], [3, 2, 1, 3],
        [3, 2, 2, 2], [3, 2, 3, 2], [3, 2, 4, 2], [3, 3, 1, 2], [3, 3, 2, 2],
        [4, 1, 2, 2], [4, 2, 1, 2], [4, 2, 3, 2]
      ];
      const [h, t, o, b] = R.pick(pairs);
      const a = h * 100 + t * 10 + o;
      const p1 = h * 100 * b;
      const p2 = t * 10 * b;
      const p3 = o * b;
      const ans = a * b;

      const correct = `$${p1}$, $${p2}$, $${p3}$, $${ans}$`;
      const wrongs = [
        `$${h * 10 * b}$, $${p2}$, $${p3}$, $${h * 10 * b + p2 + p3}$`,
        `$${p1}$, $${t * b}$, $${p3}$, $${p1 + t * b + p3}$`,
        `$${p1}$, $${p2}$, $${o + b}$, $${p1 + p2 + o + b}$`,
        `$${p1}$, $${p2}$, $${p3}$, $${ans + 10}$`,
        `$${p1}$, $${p2}$, $${p3}$, $${ans - 10}$`,
        `$${p1 + 100}$, $${p2}$, $${p3}$, $${ans + 100}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMul3DiagramE84H',
          input: {
            mode: 'splitBracket',
            a,
            b,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${h * 100} \\times ${b} = ${p1}$, $${t * 10} \\times ${b} = ${p2}$, $${o} \\times ${b} = ${p3}$이고 이를 모두 더하면 $${p1} + ${p2} + ${p3} = ${ans}$이다.`
      };
    }
  });

  // 묶음 2, 4 (번호 5, 6, 7, 8, 10, 11) - 2단계
  T.push({
    id: 'w31602',
    name: '세 자리 수와 한 자리 수의 곱셈 세로셈 (일의 자리 올림 또는 0)',
    pages: [5, 6, 7, 8, 10, 11],
    level: 2,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 4; h++) {
        for (let t = 1; t <= 4; t++) {
          for (let o = 0; o <= 9; o++) {
            for (let b = 2; b <= 4; b++) {
              if (h * b < 10 && t * b + Math.floor((o * b) / 10) < 10) {
                if (o === 0 || o * b >= 10) {
                  pool.push([h, t, o, b]);
                }
              }
            }
          }
        }
      }
      const [h, t, o, b] = R.pick(pool);
      const a = h * 100 + t * 10 + o;
      const ans = a * b;
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawMul3VertE84H',
          input: { mode: 'single', a: [h, t, o], b }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 3, 5, 24 (번호 9, 12, 60) - 2단계
  T.push({
    id: 'w31603',
    name: '받아올림이 없는 세 자리 수와 한 자리 수의 곱셈 세로셈',
    pages: [9, 12, 60],
    level: 2,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 4; h++) {
        for (let t = 0; t <= 4; t++) {
          for (let o = 1; o <= 4; o++) {
            for (let b = 2; b <= 4; b++) {
              if (h * b < 10 && t * b < 10 && o * b < 10) {
                pool.push([h, t, o, b]);
              }
            }
          }
        }
      }
      const [h, t, o, b] = R.pick(pool);
      const a = h * 100 + t * 10 + o;
      const ans = a * b;
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawMul3VertE84H',
          input: { mode: 'single', a: [h, t, o], b }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 6, 7, 23 (번호 13, 14, 58, 59) - 2단계
  T.push({
    id: 'w31604',
    name: '받아올림이 없는 세 자리 수와 한 자리 수의 곱셈 가로셈',
    pages: [13, 14, 58, 59],
    level: 2,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 4; h++) {
        for (let t = 1; t <= 4; t++) {
          for (let o = 1; o <= 4; o++) {
            for (let b = 2; b <= 4; b++) {
              if (h * b < 10 && t * b < 10 && o * b < 10) {
                pool.push([h, t, o, b]);
              }
            }
          }
        }
      }
      const [h, t, o, b] = R.pick(pool);
      const a = h * 100 + t * 10 + o;
      const ans = a * b;
      const colors = ['초록', '파랑', '분홍', '노랑', '보라'];
      const shapes = ['rect', 'circle'];
      return {
        question: `빈칸에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawMulDiagramE72H',
          input: {
            mode: 'prodBox',
            a,
            b,
            shape: R.pick(shapes),
            color: R.pick(colors),
            blank: '□'
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 8 (번호 15, 16) - 4단계
  T.push({
    id: 'w31605',
    name: '곱이 가장 큰 곱셈식 찾기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 8; h++) {
        for (let t = 0; t <= 8; t++) {
          for (let o = 1; o <= 8; o++) {
            for (let b = 2; b <= 4; b++) {
              if (h * b < 10 && t * b < 10 && o * b < 10) {
                const a = h * 100 + t * 10 + o;
                const prod = a * b;
                if (prod >= 350 && prod <= 999) {
                  pool.push({ a, b, prod });
                }
              }
            }
          }
        }
      }
      const picked = [];
      const usedProd = new Set();
      const shuffled = R.shuffle(pool);
      for (const item of shuffled) {
        if (!usedProd.has(item.prod)) {
          usedProd.add(item.prod);
          picked.push(item);
          if (picked.length === 5) break;
        }
      }
      picked.sort((x, y) => y.prod - x.prod);
      const best = picked[0];
      const correct = `$${best.a} \\times ${best.b}$`;
      const wrongs = picked.slice(1).map(x => `$${x.a} \\times ${x.b}$`);
      const ch = H.choices(R, correct, wrongs);
      const solParts = ch.choices.map((c, idx) => {
        const it = picked.find(p => `$${p.a} \\times ${p.b}$` === c);
        return `${idx + 1}번: $${it.a} \\times ${it.b} = ${it.prod}$`;
      });

      return {
        question: `곱이 가장 큰 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${solParts.join(', ')}이므로 곱이 가장 큰 것은 ${ch.answer}번이다.`
      };
    }
  });

  // 묶음 9 (번호 17, 18, 19, 20, 21, 22) - 4단계
  T.push({
    id: 'w31606',
    name: '받아올림이 없는 세 자리 수와 한 자리 수의 곱셈 문장제',
    pages: [17, 18, 19, 20, 21, 22],
    level: 4,
    gen(R) {
      const names = ['광현', '영수', '지민', '서연', '민준', '하은', '도윤', '수아'];
      const name = R.pick(names);
      const nm = name + (H.josa(name, '은는') === '은' ? '이' : '');
      const scen = R.int(1, 4);

      if (scen === 1) {
        const items = ['붙임 딱지', '색종이', '연필', '지우개', '구슬'];
        const item = R.pick(items);
        const h = R.int(1, 3), t = R.int(1, 3);
        const a = h * 100 + t * 10;
        const b = R.int(2, Math.floor(9 / Math.max(h, t)));
        const ans = a * b;
        return {
          question: `한 개에 $${a}$원 하는 ${item}${H.josa(item, '이가')} 있습니다. ${nm}가 ${item}${H.josa(item, '을를')} $${b}$개 산다면 얼마를 내야 하는지 구하세요.`,
          answer: ans,
          solution: `(${item} 한 개의 값)$\\times$(산 개수) $= ${a} \\times ${b} = ${ans}$(원)이다.`
        };
      } else if (scen === 2) {
        const acts = ['줄넘기', '윗몸 일으키기', '제기차기'];
        const act = R.pick(acts);
        const h = R.int(1, 3), t = R.int(0, 2), o = R.int(1, 3);
        const a = h * 100 + t * 10 + o;
        const b = R.int(2, Math.floor(9 / Math.max(h, t, o)));
        const ans = a * b;
        return {
          question: `${nm}는 하루에 $${a}$번씩 ${act}${H.josa(act, '을를')} 합니다. $${b}$일 동안 ${act}${H.josa(act, '을를')} 한다면 모두 몇 번을 하게 되는지 구하세요.`,
          answer: ans,
          solution: `(하루에 하는 횟수)$\\times$(날수) $= ${a} \\times ${b} = ${ans}$(번)이다.`
        };
      } else if (scen === 3) {
        const places = [['서울', '대전'], ['서울', '강릉'], ['부산', '대구'], ['광주', '전주']];
        const [p1, p2] = R.pick(places);
        const h = R.int(2, 4), t = R.int(1, 4), o = R.int(1, 4);
        const a = h * 100 + t * 10 + o;
        const b = 2;
        const ans = a * b;
        return {
          question: `한 번에 승객이 $${a}$명 탈 수 있는 열차가 빈자리 없이 ${p1}${H.josa(p1, '과와')} ${p2}${H.josa(p2, '을를')} 한 번 오갈 때, 탈 수 있는 승객은 모두 몇 명인지 구하세요.`,
          answer: ans,
          solution: `한 번 오가는 것은 $2$번 이동하는 것이므로 $${a} \\times 2 = ${ans}$(명)이다.`
        };
      } else {
        const foods = ['사탕', '초콜릿', '쿠키', '젤리', '밤'];
        const food = R.pick(foods);
        const h = R.int(1, 2), t = R.int(1, 2), o = R.int(1, 2);
        const a = h * 100 + t * 10 + o;
        const b = R.int(2, 4);
        const ans = a * b;
        return {
          question: `${food}${H.josa(food, '이가')} 한 봉지에 $${a}$개씩 들어 있습니다. $${b}$봉지에 들어 있는 ${food}${H.josa(food, '은는')} 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `(한 봉지의 수)$\\times$(봉지 수) $= ${a} \\times ${b} = ${ans}$(개)이다.`
        };
      }
    }
  });

  // 묶음 10 (번호 23, 24) - 4단계
  T.push({
    id: 'w31607',
    name: '곱셈의 계산 결과를 표에서 찾아 기호 쓰기',
    pages: [23, 24],
    level: 4,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 4; h++) {
        for (let t = 1; t <= 4; t++) {
          for (let o = 0; o <= 4; o++) {
            for (let b = 2; b <= 4; b++) {
              if (h * b < 10 && t * b < 10 && o * b < 10) {
                const a = h * 100 + t * 10 + o;
                const prod = a * b;
                pool.push({ a, b, prod });
              }
            }
          }
        }
      }
      const picked = [];
      const usedProd = new Set();
      for (const it of R.shuffle(pool)) {
        if (!usedProd.has(it.prod)) {
          usedProd.add(it.prod);
          picked.push(it);
          if (picked.length === 9) break;
        }
      }
      const ex = picked[0];
      const probs = picked.slice(1, 5);
      const others = picked.slice(5, 9);

      const eightProds = R.shuffle([...probs.map(x => x.prod), ...others.map(x => x.prod)]);
      const labels = ['가', '나', '다', '라', '마', '바', '사', '아'];
      const cellObjs = eightProds.map((val, idx) => ({ label: labels[idx], val }));
      const cells = [ex.prod, ...cellObjs];

      const syms = ['㉠', '㉡', '㉢', '㉣'];
      const eqs = probs.map((p, idx) => ({
        text: `${p.a} × ${p.b} =`,
        sym: syms[idx]
      }));

      const ansLabels = probs.map(p => cellObjs.find(c => c.val === p.prod).label);
      const correct = ansLabels.join(', ');

      const wrongs = [];
      for (let i = 0; i < 15; i++) {
        const w = R.sample(labels, 4).join(', ');
        if (w !== correct && !wrongs.includes(w)) wrongs.push(w);
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `<보기>와 같이 계산 결과를 찾아 ㉠, ㉡, ㉢, ㉣에 알맞은 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGridAnswerw316',
          input: {
            exEq: `${ex.a} × ${ex.b} = ${ex.prod}`,
            exAns: ex.prod,
            cells,
            eqs
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${probs[0].a} \\times ${probs[0].b} = ${probs[0].prod}$(${ansLabels[0]}), $${probs[1].a} \\times ${probs[1].b} = ${probs[1].prod}$(${ansLabels[1]}), $${probs[2].a} \\times ${probs[2].b} = ${probs[2].prod}$(${ansLabels[2]}), $${probs[3].a} \\times ${probs[3].b} = ${probs[3].prod}$(${ansLabels[3]})이다.`
      };
    }
  });

  // 묶음 11 (번호 25, 26, 27, 28) - 3단계
  T.push({
    id: 'w31608',
    name: '세 자리 수와 한 자리 수의 부분곱 세로셈 빈칸 채우기',
    pages: [25, 26, 27, 28],
    level: 3,
    gen(R) {
      const subType = R.int(1, 3);
      if (subType === 1) {
        // 3개의 빈칸: 일의 자리 곱(㉠), 백의 자리 곱(㉡), 전체 합(㉢)
        const pool = [];
        for (let h = 1; h <= 3; h++) {
          for (let t = 4; t <= 8; t++) {
            for (let o = 1; o <= 3; o++) {
              for (let b = 2; b <= 3; b++) {
                if (o * b < 10 && t * b >= 10 && h * b + Math.floor((t * b) / 10) < 10) {
                  pool.push([h, t, o, b]);
                }
              }
            }
          }
        }
        const [h, t, o, b] = R.pick(pool);
        const a = h * 100 + t * 10 + o;
        const p1 = o * b;
        const p2 = t * 10 * b;
        const p3 = h * 100 * b;
        const ans = a * b;
        const p2Arr = String(p2).split('').map(Number);

        const correct = `$${p1}$, $${p3}$, $${ans}$`;
        const wrongs = [
          `$${p1}$, $${h * 10 * b}$, $${p1 + p2 + h * 10 * b}$`,
          `$${p1 * 10}$, $${p3}$, $${ans}$`,
          `$${p1}$, $${p3}$, $${ans - 100}$`,
          `$${p1}$, $${p3 + 100}$, $${ans + 100}$`,
          `$${o + b}$, $${p3}$, $${o + b + p2 + p3}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawPartialVertw316',
            input: {
              a: [h, t, o],
              b,
              rows: ['㉠', p2Arr, '㉡'],
              sum: '㉢'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `㉠은 $${o} \\times ${b} = ${p1}$, ㉡은 $${h * 100} \\times ${b} = ${p3}$, ㉢은 $${p1} + ${p2} + ${p3} = ${ans}$이다.`
        };
      } else if (subType === 2) {
        // 2개의 빈칸: 백의 자리 곱(㉠), 전체 합(㉡)
        const pool = [];
        for (let h = 4; h <= 8; h++) {
          for (let t = 1; t <= 3; t++) {
            for (let o = 1; o <= 3; o++) {
              for (let b = 2; b <= 3; b++) {
                if (o * b < 10 && t * b < 10 && h * b >= 10) {
                  pool.push([h, t, o, b]);
                }
              }
            }
          }
        }
        const [h, t, o, b] = R.pick(pool);
        const a = h * 100 + t * 10 + o;
        const p1 = o * b;
        const p2 = t * 10 * b;
        const p3 = h * 100 * b;
        const ans = a * b;

        const correct = `$${p3}$, $${ans}$`;
        const wrongs = [
          `$${h * 10 * b}$, $${p1 + p2 + h * 10 * b}$`,
          `$${h * b}$, $${p1 + p2 + h * b}$`,
          `$${p3}$, $${ans + 100}$`,
          `$${p3}$, $${ans - 10}$`,
          `$${p3 - 100}$, $${ans - 100}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `세로셈을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawPartialVertw316',
            input: {
              a: [h, t, o],
              b,
              rows: [[p1], String(p2).split('').map(Number), '㉠'],
              sum: '㉡'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `㉠은 $${h * 100} \\times ${b} = ${p3}$이고, ㉡은 $${p1} + ${p2} + ${p3} = ${ans}$이다.`
        };
      } else {
        // 3개의 빈칸: 십의 자리 곱(㉠), 백의 자리 곱(㉡), 전체 합(㉢)
        const pool = [];
        for (let h = 4; h <= 8; h++) {
          for (let t = 1; t <= 4; t++) {
            for (let o = 1; o <= 4; o++) {
              for (let b = 2; b <= 3; b++) {
                if (o * b < 10 && t * b < 10 && h * b >= 10) {
                  pool.push([h, t, o, b]);
                }
              }
            }
          }
        }
        const [h, t, o, b] = R.pick(pool);
        const a = h * 100 + t * 10 + o;
        const p1 = o * b;
        const p2 = t * 10 * b;
        const p3 = h * 100 * b;
        const ans = a * b;

        const correct = `$${p2}$, $${p3}$, $${ans}$`;
        const wrongs = [
          `$${t * b}$, $${p3}$, $${p1 + t * b + p3}$`,
          `$${p2}$, $${h * 10 * b}$, $${p1 + p2 + h * 10 * b}$`,
          `$${p2}$, $${p3}$, $${ans + 100}$`,
          `$${p2 + 10}$, $${p3}$, $${ans + 10}$`,
          `$${p2}$, $${p3 - 100}$, $${ans - 100}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawPartialVertw316',
            input: {
              a: [h, t, o],
              b,
              rows: [[p1], '㉠', '㉡'],
              sum: '㉢'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `㉠은 $${t * 10} \\times ${b} = ${p2}$, ㉡은 $${h * 100} \\times ${b} = ${p3}$, ㉢은 $${p1} + ${p2} + ${p3} = ${ans}$이다.`
        };
      }
    }
  });

  // 묶음 12 (번호 29, 30) - 2단계
  T.push({
    id: 'w31609',
    name: '세 자리 수와 한 자리 수의 곱셈 계산 결과 짝 짓기',
    pages: [29, 30],
    level: 2,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 3; h++) {
        for (let t = 0; t <= 7; t++) {
          for (let o = 2; o <= 9; o++) {
            for (let b = 2; b <= 6; b++) {
              const a = h * 100 + t * 10 + o;
              const prod = a * b;
              if (prod >= 400 && prod < 1000 && (o * b >= 10 || t * b >= 10)) {
                pool.push({ a, b, prod });
              }
            }
          }
        }
      }
      const picked = [];
      const usedProd = new Set();
      for (const it of R.shuffle(pool)) {
        if (!usedProd.has(it.prod)) {
          usedProd.add(it.prod);
          picked.push(it);
          if (picked.length === 3) break;
        }
      }

      const rightProds = R.shuffle(picked.map(x => x.prod));
      const labels = ['가', '나', '다'];
      const rightItems = rightProds.map((p, i) => ({ label: labels[i], prod: p }));

      const ansLabels = picked.map(p => rightItems.find(r => r.prod === p.prod).label);
      const correct = `(1) ${ansLabels[0]}, (2) ${ansLabels[1]}, (3) ${ansLabels[2]}`;

      const perms = [
        ['가', '나', '다'], ['가', '다', '나'], ['나', '가', '다'],
        ['나', '다', '가'], ['다', '가', '나'], ['다', '나', '가']
      ];
      const wrongs = perms
        .map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`)
        .filter(s => s !== correct);

      const ch = H.choices(R, correct, wrongs);

      return {
        question: `(1), (2), (3)의 계산 결과를 찾아 알맞은 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTextBoxE54H',
          input: {
            mode: 'list',
            cols: 2,
            lines: [
              `(1) ${picked[0].a} × ${picked[0].b}`,
              `(2) ${picked[1].a} × ${picked[1].b}`,
              `(3) ${picked[2].a} × ${picked[2].b}`,
              `가. ${rightItems[0].prod}`,
              `나. ${rightItems[1].prod}`,
              `다. ${rightItems[2].prod}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${picked[0].a} \\times ${picked[0].b} = ${picked[0].prod}$(${ansLabels[0]}), (2) $${picked[1].a} \\times ${picked[1].b} = ${picked[1].prod}$(${ansLabels[1]}), (3) $${picked[2].a} \\times ${picked[2].b} = ${picked[2].prod}$(${ansLabels[2]})이다.`
      };
    }
  });

  // 묶음 13 (번호 31, 32, 33, 34) - 2단계
  T.push({
    id: 'w31610',
    name: '세 자리 수와 한 자리 수의 곱과 세 자리 수의 크기 비교',
    pages: [31, 32, 33, 34],
    level: 2,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 3; h++) {
        for (let t = 2; t <= 9; t++) {
          for (let o = 2; o <= 8; o++) {
            for (let b = 2; b <= 4; b++) {
              const a = h * 100 + t * 10 + o;
              const prod = a * b;
              if (prod >= 250 && prod <= 950) {
                pool.push({ a, b, prod });
              }
            }
          }
        }
      }
      const picked = R.sample(pool, 5);
      const correctIdx = R.int(0, 4);
      const ops = ['>', '<', '='];

      const items = picked.map((it, idx) => {
        const isCorrect = idx === correctIdx;
        const delta = R.pick([-40, -30, -20, -15, 15, 20, 30, 40, 0]);
        let rhs = it.prod + delta;
        if (rhs < 100) rhs = it.prod + 25;
        const trueOp = it.prod > rhs ? '>' : (it.prod < rhs ? '<' : '=');
        let shownOp = trueOp;
        if (!isCorrect) {
          const otherOps = ops.filter(o => o !== trueOp);
          shownOp = R.pick(otherOps);
        }
        return {
          text: `$${it.a} \\times ${it.b} ${shownOp} ${rhs}$`,
          isCorrect,
          a: it.a,
          b: it.b,
          prod: it.prod,
          rhs,
          trueOp
        };
      });

      const correctItem = items.find(x => x.isCorrect);
      const wrongItems = items.filter(x => !x.isCorrect);
      const ch = H.choices(R, correctItem.text, wrongItems.map(x => x.text));

      return {
        question: `두 값의 크기를 바르게 비교한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${correctItem.a} \\times ${correctItem.b} = ${correctItem.prod}$이므로 $${correctItem.a} \\times ${correctItem.b} ${correctItem.trueOp} ${correctItem.rhs}$이다.`
      };
    }
  });

  // 묶음 14 (번호 35, 36) - 2단계
  T.push({
    id: 'w31611',
    name: '변의 길이가 모두 같은 다각형의 변의 길이의 합 구하기',
    pages: [35, 36],
    level: 2,
    gen(R) {
      const sides = R.pick([3, 4]);
      const h = R.int(1, sides === 3 ? 3 : 2);
      const t = R.int(0, 2);
      const o = R.int(4, 9);
      const a = h * 100 + t * 10 + o;
      const ans = a * sides;
      const shapeName = sides === 3 ? '정삼각형' : '정사각형';
      const countName = sides === 3 ? '세 변' : '네 변';

      return {
        question: `그림과 같이 한 변의 길이가 $${a}\\text{ cm}$인 ${shapeName}이 있습니다. 이 도형의 ${countName}의 길이의 합은 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawMulGeoE85H',
          input: {
            mode: 'regPoly',
            sides,
            label: `${a} cm`,
            allSides: true
          }
        },
        answer: ans,
        solution: `한 변의 길이가 $${a}\\text{ cm}$이고 변이 $${sides}$개이므로 $${a} \\times ${sides} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 15, 20 (번호 37, 38, 39, 47) - 1단계
  T.push({
    id: 'w31612',
    name: '받아올림이 있는 세 자리 수와 한 자리 수의 곱셈 가로셈 (곱이 네 자리 수)',
    pages: [37, 38, 39, 47],
    level: 1,
    gen(R) {
      const pool = [];
      for (let h = 2; h <= 7; h++) {
        for (let t = 0; t <= 8; t++) {
          for (let o = 3; o <= 9; o++) {
            for (let b = 4; b <= 9; b++) {
              const a = h * 100 + t * 10 + o;
              const prod = a * b;
              if (prod >= 1200 && o * b >= 10) {
                pool.push([a, b, prod]);
              }
            }
          }
        }
      }
      const [a, b, ans] = R.pick(pool);
      const colors = ['초록', '파랑', '분홍', '노랑', '보라'];
      return {
        question: `$${a} \\times ${b}$의 값을 구하여 빈칸에 쓰세요.`,
        figure: {
          tool: 'drawMulDiagramE72H',
          input: {
            mode: 'prodBox',
            a,
            b,
            shape: R.pick(['rect', 'circle']),
            color: R.pick(colors),
            blank: '□'
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 16, 17, 18, 19, 28 (번호 40, 41, 42, 43, 44, 45, 46, 66, 67) - 1단계
  T.push({
    id: 'w31613',
    name: '받아올림이 있는 세 자리 수와 한 자리 수의 곱셈 세로셈',
    pages: [40, 41, 42, 43, 44, 45, 46, 66, 67],
    level: 1,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 6; h++) {
        for (let t = 1; t <= 8; t++) {
          for (let o = 3; o <= 9; o++) {
            for (let b = 2; b <= 5; b++) {
              if (o * b >= 10) {
                pool.push([h, t, o, b]);
              }
            }
          }
        }
      }
      const [h, t, o, b] = R.pick(pool);
      const a = h * 100 + t * 10 + o;
      const ans = a * b;
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawMul3VertE84H',
          input: { mode: 'single', a: [h, t, o], b }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 21 (번호 48, 49) - 3단계
  T.push({
    id: 'w31614',
    name: '화살표 규칙에 따라 두 번 곱하기',
    pages: [48, 49],
    level: 3,
    gen(R) {
      const sub = R.int(1, 2);
      let start, m1, m2;
      if (sub === 1) {
        start = R.int(120, 320);
        m1 = R.int(2, 4);
        m2 = R.int(2, 5);
      } else {
        start = R.int(6, 9);
        m1 = R.int(12, 24);
        m2 = R.int(4, 8);
      }
      const mid = start * m1;
      const ans = mid * m2;

      return {
        question: `그림을 보고 ㉠에 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawDivFlowMatchE71H',
          input: {
            mode: 'arcFlow',
            start,
            steps: [
              { op: `× ${m1}`, val: '' },
              { op: `× ${m2}`, val: '㉠' }
            ]
          }
        },
        answer: ans,
        solution: `$${start} \\times ${m1} = ${mid}$이고, $${mid} \\times ${m2} = ${ans}$이므로 ㉠에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 22 (번호 50, 51, 52, 53, 54, 55, 56, 57) - 4단계
  T.push({
    id: 'w31615',
    name: '받아올림이 있는 세 자리 수와 한 자리 수의 곱셈 문장제',
    pages: [50, 51, 52, 53, 54, 55, 56, 57],
    level: 4,
    gen(R) {
      const scen = R.int(1, 5);
      const names = ['주성', '지우', '하준', '서윤', '민재', '수빈'];
      const name = R.pick(names);
      const nm = name + (H.josa(name, '은는') === '은' ? '이' : '');

      if (scen === 1) {
        const crafts = ['꽃 모양', '별 모양', '리본 장식', '선물 상자'];
        const craft = R.pick(crafts);
        const a = R.int(125, 285);
        const b = R.int(4, 9);
        const ans = a * b;
        return {
          question: `${craft} 한 개를 만드는 데 $${a}\\text{ cm}$의 리본이 필요합니다. ${craft} $${b}$개를 만드는 데 필요한 리본은 모두 몇 $\\text{cm}$인지 구하세요.`,
          answer: ans,
          solution: `(${craft} 한 개에 필요한 리본의 길이)$\\times$(만드는 개수) $= ${a} \\times ${b} = ${ans}(\\text{cm})$이다.`
        };
      } else if (scen === 2) {
        const a = R.int(155, 195);
        const b = R.int(5, 9);
        const ans = a * b;
        return {
          question: `${nm}는 중국 돈 $${b}$위안을 가지고 있습니다. 중국 돈 $1$위안이 우리나라 돈 $${a}$원과 같다면, ${nm}가 가진 중국 돈을 우리나라 돈으로 바꾸면 얼마인지 구하세요.`,
          answer: ans,
          solution: `($1$위안의 값)$\\times$(가진 위안 수) $= ${a} \\times ${b} = ${ans}$(원)이다.`
        };
      } else if (scen === 3) {
        const places = ['영화관에서 영화를', '과학관에서 우주 영상을', '박물관에서 안내 영상을'];
        const place = R.pick(places);
        const a = R.int(235, 485);
        const b = R.int(4, 8);
        const ans = a * b;
        return {
          question: `${place} 한 번 상영할 때마다 $${a}$명의 관객이 보았습니다. $${b}$번 상영했다면 모두 몇 명의 관객이 보았는지 구하세요.`,
          answer: ans,
          solution: `(한 번에 본 관객 수)$\\times$(상영 횟수) $= ${a} \\times ${b} = ${ans}$(명)이다.`
        };
      } else if (scen === 4) {
        const items = ['밤', '호두', '귤', '사과', '딸기'];
        const item = R.pick(items);
        const a = R.int(245, 585);
        const b = R.int(4, 8);
        const ans = a * b;
        return {
          question: `한 상자에 $${a}$개씩 들어 있는 ${item}${H.josa(item, '이가')} $${b}$상자 있습니다. $${b}$상자에 들어 있는 ${item}${H.josa(item, '은는')} 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `(한 상자에 들어 있는 수)$\\times$(상자 수) $= ${a} \\times ${b} = ${ans}$(개)이다.`
        };
      } else {
        const fruits = ['감', '배', '복숭아', '참외', '오렌지'];
        const fruit = R.pick(fruits);
        const a = R.int(215, 475);
        const b = R.int(4, 9);
        const ans = a * b;
        return {
          question: `한 개에 $${a}$원 하는 ${fruit} $${b}$개의 값은 얼마인지 구하세요.`,
          answer: ans,
          solution: `(${fruit} 한 개의 값)$\\times$(개수) $= ${a} \\times ${b} = ${ans}$(원)이다.`
        };
      }
    }
  });

  // 묶음 25 (번호 61) - 2단계
  T.push({
    id: 'w31616',
    name: '상자 안의 세 자리 수와 한 자리 수의 곱셈 세로셈',
    pages: [61],
    level: 2,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 4; h++) {
        for (let t = 1; t <= 4; t++) {
          for (let o = 1; o <= 4; o++) {
            for (let b = 2; b <= 4; b++) {
              if (h * b < 10 && t * b < 10 && o * b < 10) {
                pool.push([h, t, o, b]);
              }
            }
          }
        }
      }
      const [h, t, o, b] = R.pick(pool);
      const a = h * 100 + t * 10 + o;
      const ans = a * b;
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawMulVert3E85H',
          input: { mode: 'single', a: [h, t, o], b, boxed: true }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 26 (번호 62, 63) - 3단계
  T.push({
    id: 'w31617',
    name: '가로와 세로 곱셈 표에서 빈칸 채우기',
    pages: [62, 63],
    level: 3,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 3; h++) {
        for (let t = 1; t <= 4; t++) {
          for (let o = 1; o <= 4; o++) {
            const maxB = Math.floor(9 / Math.max(h, t, o));
            if (maxB >= 3) {
              for (let rF = 2; rF <= maxB; rF++) {
                for (let dF = 2; dF <= maxB; dF++) {
                  if (rF !== dF) {
                    pool.push([h * 100 + t * 10 + o, rF, dF]);
                  }
                }
              }
            }
          }
        }
      }
      const [center, rF, dF] = R.pick(pool);
      const ans1 = center * rF;
      const ans2 = center * dF;

      const correct = `$${ans1}$, $${ans2}$`;
      const wrongs = [
        `$${ans2}$, $${ans1}$`,
        `$${ans1 + 10}$, $${ans2}$`,
        `$${ans1}$, $${ans2 + 10}$`,
        `$${ans1 - 10}$, $${ans2 - 10}$`,
        `$${center + rF}$, $${center + dF}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLTableMulw316',
          input: {
            center,
            rightFactor: rF,
            downFactor: dF,
            rightBlank: '㉠',
            downBlank: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠은 $${center} \\times ${rF} = ${ans1}$이고, ㉡은 $${center} \\times ${dF} = ${ans2}$이다.`
      };
    }
  });

  // 묶음 27 (번호 64, 65) - 3단계
  T.push({
    id: 'w31618',
    name: '두 곱셈식의 계산 결과 크기 비교하기',
    pages: [64, 65],
    level: 3,
    gen(R) {
      const pool = [];
      for (let h = 1; h <= 4; h++) {
        for (let t = 1; t <= 4; t++) {
          for (let o = 1; o <= 4; o++) {
            for (let b = 2; b <= 4; b++) {
              if (h * b < 10 && t * b < 10 && o * b < 10) {
                const a = h * 100 + t * 10 + o;
                pool.push({ a, b, prod: a * b });
              }
            }
          }
        }
      }
      const pairs = [];
      const shuffled = R.shuffle(pool);
      for (let i = 0; i < shuffled.length - 1 && pairs.length < 5; i += 2) {
        const left = shuffled[i];
        const right = shuffled[i + 1];
        if (left.a !== right.a || left.b !== right.b) {
          pairs.push({ left, right });
        }
      }

      const correctIdx = R.int(0, 4);
      const ops = ['>', '<', '='];

      const items = pairs.map((p, idx) => {
        const isCorrect = idx === correctIdx;
        const p1 = p.left.prod;
        const p2 = p.right.prod;
        const trueOp = p1 > p2 ? '>' : (p1 < p2 ? '<' : '=');
        let shownOp = trueOp;
        if (!isCorrect) {
          shownOp = R.pick(ops.filter(o => o !== trueOp));
        }
        return {
          text: `$${p.left.a} \\times ${p.left.b} ${shownOp} ${p.right.a} \\times ${p.right.b}$`,
          isCorrect,
          left: p.left,
          right: p.right,
          trueOp
        };
      });

      const correctItem = items.find(x => x.isCorrect);
      const wrongItems = items.filter(x => !x.isCorrect);
      const ch = H.choices(R, correctItem.text, wrongItems.map(x => x.text));

      return {
        question: `두 곱셈식의 크기를 바르게 비교한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${correctItem.left.a} \\times ${correctItem.left.b} = ${correctItem.left.prod}$, $${correctItem.right.a} \\times ${correctItem.right.b} = ${correctItem.right.prod}$이므로 $${correctItem.left.a} \\times ${correctItem.left.b} ${correctItem.trueOp} ${correctItem.right.a} \\times ${correctItem.right.b}$이다.`
      };
    }
  });

  return {
    unit: 'w316',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w316',e)}}
