// ---- e305a
if(!CALLS['e305a']){CALLS['e305a']=1;try{
/**
 * drawExamplePartialCarrye305a(input) : <보기>의 부분곱 세로셈과 올림 세로셈, 그리고 오른쪽 문제의 부분곱·올림 빈칸 세로셈을 그린다.
 * 필드:
 *   - ex: { a: number, b: number } (<보기>의 세 자리 수 a와 한 자리 수 b)
 *   - prob: { a: number, b: number, blanks: [string, string, string, string, string] }
 *     (blanks: [일의 자리 부분곱, 십의 자리 부분곱, 백의 자리 부분곱, 전체 곱, 올림수 표기])
 * 예시: { ex: { a: 328, b: 6 }, prob: { a: 548, b: 5, blanks: ['㉠', '㉡', '㉢', '㉣', '2, 4'] } }
 */
function drawExamplePartialCarrye305a(input) {
  const ex = input.ex || { a: 328, b: 6 };
  const prob = input.prob || { a: 548, b: 5, blanks: ['㉠', '㉡', '㉢', '㉣'] };
  const W = 340, H = 216;
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ARROW = '#ED764B', C_ACC = '#E2553A', C_TEXT = '#1B3A5B';

  const exH = Math.floor(ex.a / 100), exT = Math.floor((ex.a % 100) / 10), exO = ex.a % 10;
  const exP1 = exO * ex.b, exP2 = exT * 10 * ex.b, exP3 = exH * 100 * ex.b, exRes = ex.a * ex.b;
  const exC1 = Math.floor((exO * ex.b) / 10);
  const exC2 = Math.floor((exT * ex.b + exC1) / 10);

  const prH = Math.floor(prob.a / 100), prT = Math.floor((prob.a % 100) / 10), prO = prob.a % 10;
  const b1 = (prob.blanks && prob.blanks[0]) || '㉠';
  const b2 = (prob.blanks && prob.blanks[1]) || '㉡';
  const b3 = (prob.blanks && prob.blanks[2]) || '㉢';
  const b4 = (prob.blanks && prob.blanks[3]) || '㉣';
  const prC1 = Math.floor((prO * prob.b) / 10);
  const prC2 = Math.floor((prT * prob.b + prC1) / 10);

  function digits4(n) {
    const s = String(n);
    const out = ['', '', '', ''];
    for (let i = 0; i < s.length; i++) out[4 - s.length + i] = s[i];
    return out;
  }

  function drawRowDigits(x0, y, arr, dx, color, size) {
    let s = '';
    for (let i = 0; i < 4; i++) {
      if (arr[i] !== '' && arr[i] !== undefined) {
        s += `<text x="${x0 + i * dx}" y="${y}" font-size="${size || 15}" font-family="sans-serif" font-weight="bold" fill="${color || C_TEXT}" text-anchor="middle">${arr[i]}</text>`;
      }
    }
    return s;
  }

  function drawBox(x, y, w, h, label, fill, stroke) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill || C_FILL}" stroke="${stroke || C_BORDER}" stroke-width="1.5"/>`;
    if (label) {
      s += `<text x="${x + w / 2}" y="${y + h / 2 + 5}" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_ACC}" text-anchor="middle">${label}</text>`;
    }
    return s;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // Left <보기> box
  svg += `<rect x="8" y="18" width="154" height="190" rx="8" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.5"/>`;
  svg += `<rect x="16" y="8" width="44" height="20" rx="5" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.2"/>`;
  svg += `<text x="38" y="23" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">보기</text>`;

  // Example top: partial product vertical (left inside box) & short vertical with carries (right inside box)
  const exX1 = 22, dx1 = 15;
  svg += drawRowDigits(exX1, 52, ['', exH, exT, exO], dx1);
  svg += `<text x="${exX1 - 2}" y="72" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;
  svg += drawRowDigits(exX1, 72, ['', '', '', ex.b], dx1);
  svg += `<line x1="${exX1 - 8}" y1="79" x2="${exX1 + 3 * dx1 + 8}" y2="79" stroke="${C_TEXT}" stroke-width="1.5"/>`;

  svg += drawRowDigits(exX1, 98, digits4(exP1), dx1, C_BORDER);
  svg += drawRowDigits(exX1, 118, digits4(exP2), dx1, C_BORDER);
  svg += drawRowDigits(exX1, 138, digits4(exP3), dx1, C_BORDER);
  svg += `<line x1="${exX1 - 8}" y1="145" x2="${exX1 + 3 * dx1 + 8}" y2="145" stroke="${C_TEXT}" stroke-width="1.5"/>`;
  svg += drawRowDigits(exX1, 165, digits4(exRes), dx1, C_TEXT);

  // Example compact vertical below/right in <보기>
  const exX2 = 104, dx2 = 14;
  if (exC2 > 0) svg += `<text x="${exX2 + dx2}" y="35" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_ACC}" text-anchor="middle">${exC2}</text>`;
  if (exC1 > 0) svg += `<text x="${exX2 + 2 * dx2}" y="35" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_ACC}" text-anchor="middle">${exC1}</text>`;
  svg += drawRowDigits(exX2, 52, ['', exH, exT, exO], dx2);
  svg += `<text x="${exX2}" y="72" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;
  svg += drawRowDigits(exX2, 72, ['', '', '', ex.b], dx2);
  svg += `<line x1="${exX2 - 6}" y1="79" x2="${exX2 + 3 * dx2 + 8}" y2="79" stroke="${C_TEXT}" stroke-width="1.5"/>`;
  svg += drawRowDigits(exX2, 98, digits4(exRes), dx2, C_TEXT);

  // Problem on the right side
  const prX1 = 184, pdx = 17;
  svg += drawRowDigits(prX1, 52, ['', prH, prT, prO], pdx);
  svg += `<text x="${prX1 - 2}" y="72" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;
  svg += drawRowDigits(prX1, 72, ['', '', '', prob.b], pdx);
  svg += `<line x1="${prX1 - 8}" y1="79" x2="${prX1 + 3 * pdx + 10}" y2="79" stroke="${C_TEXT}" stroke-width="1.5"/>`;

  // 3 partial boxes + 1 total box
  const rightEdge = prX1 + 3 * pdx + 8;
  svg += drawBox(rightEdge - 42, 84, 42, 22, b1);
  svg += drawBox(rightEdge - 56, 110, 56, 22, b2);
  svg += drawBox(rightEdge - 70, 136, 70, 22, b3);
  svg += `<line x1="${prX1 - 8}" y1="163" x2="${rightEdge + 2}" y2="163" stroke="${C_TEXT}" stroke-width="1.5"/>`;
  svg += drawBox(rightEdge - 70, 169, 70, 24, b4);

  // Problem compact vertical on far right
  const prX2 = 276, pdx2 = 16;
  svg += drawBox(prX2 + pdx2 - 8, 16, 16, 20, prC2 > 0 ? String(prC2) : '');
  svg += drawBox(prX2 + 2 * pdx2 - 8, 16, 16, 20, prC1 > 0 ? String(prC1) : '');
  svg += drawRowDigits(prX2, 52, ['', prH, prT, prO], pdx2);
  svg += `<text x="${prX2}" y="72" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;
  svg += drawRowDigits(prX2, 72, ['', '', '', prob.b], pdx2);
  svg += `<line x1="${prX2 - 6}" y1="79" x2="${prX2 + 3 * pdx2 + 10}" y2="79" stroke="${C_TEXT}" stroke-width="1.5"/>`;
  svg += drawBox(prX2 - 4, 84, 3 * pdx2 + 12, 24, b4);

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawExamplePartialCarrye305a: function (input) {
    return drawExamplePartialCarrye305a(input);
  }
};

REGISTER((function (H) {
  const T = [];

  function genNoCarryPair(R) {
    const b = R.int(2, 9);
    const maxD = Math.floor(9 / b);
    const h = R.int(1, maxD);
    const t = R.int(1, maxD);
    const o = R.int(1, maxD);
    return { a: h * 100 + t * 10 + o, b, h, t, o };
  }

  function genOnesCarryOnlyPair(R) {
    const candidates = [];
    for (let b = 2; b <= 8; b++) {
      for (let o = 2; o <= 9; o++) {
        const prodO = o * b;
        if (prodO < 10) continue;
        const c1 = Math.floor(prodO / 10);
        for (let t = 0; t <= 4; t++) {
          if (t * b + c1 >= 10) continue;
          for (let h = 1; h <= 4; h++) {
            if (h * b >= 10) continue;
            candidates.push({ a: h * 100 + t * 10 + o, b, h, t, o, c1 });
          }
        }
      }
    }
    return R.pick(candidates);
  }

  function genOnesCarryNoZeroPair(R) {
    const candidates = [];
    for (let b = 2; b <= 8; b++) {
      for (let o = 2; o <= 9; o++) {
        const prodO = o * b;
        if (prodO < 10) continue;
        const c1 = Math.floor(prodO / 10);
        for (let t = 1; t <= 4; t++) {
          if (t * b + c1 >= 10) continue;
          for (let h = 1; h <= 4; h++) {
            if (h * b >= 10) continue;
            candidates.push({ a: h * 100 + t * 10 + o, b, h, t, o, c1 });
          }
        }
      }
    }
    return R.pick(candidates);
  }

  function genTensHundredsCarryPair(R, allowZeroTens) {
    const candidates = [];
    for (let b = 2; b <= 9; b++) {
      for (let h = 1; h <= 9; h++) {
        for (let t = allowZeroTens ? 0 : 1; t <= 9; t++) {
          for (let o = 1; o <= 9; o++) {
            const c1 = Math.floor((o * b) / 10);
            const c2 = Math.floor((t * b + c1) / 10);
            const c3 = Math.floor((h * b + c2) / 10);
            if (c2 > 0 || c3 > 0) {
              candidates.push({ a: h * 100 + t * 10 + o, b, h, t, o, c1, c2, c3 });
            }
          }
        }
      }
    }
    return R.pick(candidates);
  }

  function genAllCarryPartialPair(R) {
    const candidates = [];
    for (let b = 4; b <= 9; b++) {
      for (let h = 2; h <= 7; h++) {
        for (let t = 3; t <= 6; t++) {
          for (let o = 2; o <= 8; o++) {
            const c1 = Math.floor((o * b) / 10);
            const c2 = Math.floor((t * b + c1) / 10);
            if (c1 > 0 && c2 > 0 && h * b + c2 >= 10) {
              candidates.push({ a: h * 100 + t * 10 + o, b, h, t, o, c1, c2 });
            }
          }
        }
      }
    }
    return R.pick(candidates);
  }

  // 01. page 1 상단: 올림이 없는 (세 자리 수)×(한 자리 수) 가르기 곱셈
  T.push({
    id: 'e305a01',
    name: '올림이 없는 (세 자리 수)×(한 자리 수) - 자리별 가르기 계산',
    pages: [1],
    level: 1,
    gen(R) {
      const { a, b, h, t, o } = genNoCarryPair(R);
      const pH = h * 100 * b;
      const pT = t * 10 * b;
      const pO = o * b;
      const ans = a * b;
      const correct = `$${pH}$, $${pT}$, $${pO}$, $${ans}$`;
      const wrongs = [
        `$${h * b}$, $${t * b}$, $${pO}$, $${ans}$`,
        `$${pH}$, $${pT}$, $${pO}$, $${pH + pT + o}$`,
        `$${pH}$, $${t * b}$, $${pO}$, $${pH + t * b + pO}$`,
        `$${pH + 100}$, $${pT}$, $${pO}$, $${ans + 100}$`,
        `$${pH}$, $${pT + 10}$, $${pO}$, $${ans + 10}$`,
        `$${pH}$, $${pT}$, $${o + b}$, $${pH + pT + o + b}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE85H',
          input: {
            mode: 'splitBracket',
            a,
            b,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${h * 100} \\times ${b} = ${pH}$, $${t * 10} \\times ${b} = ${pT}$, $${o} \\times ${b} = ${pO}$이므로 모두 더하면 $${pH} + ${pT} + ${pO} = ${ans}$이다.`
      };
    }
  });

  // 02. page 1 하단: 올림이 없는 (세 자리 수)×(한 자리 수) 단계별 세로셈
  T.push({
    id: 'e305a02',
    name: '올림이 없는 (세 자리 수)×(한 자리 수) - 단계별 세로셈',
    pages: [1],
    level: 1,
    gen(R) {
      const { a, b, h, t, o } = genNoCarryPair(R);
      const d1 = o * b;
      const d2 = t * b;
      const d3 = h * b;
      const ans = a * b;
      const correct = `$${d1}$, $${d2}${d1}$, $${ans}$`;
      const wrongs = [
        `$${d1}$, $${d1}${d2}$, $${d1 * 100 + d2 * 10 + d3}$`,
        `$${o + b}$, $${d2}${d1}$, $${ans}$`,
        `$${d1}$, $${(t + b) % 10 || 1}${d1}$, $${d3 * 100 + ((t + b) % 10 || 1) * 10 + d1}$`,
        `$${d1}$, $${d2}${d1}$, $${(h + b) * 100 + d2 * 10 + d1}$`,
        `$${d2}$, $${d2}${d1}$, $${ans}$`,
        `$${d1}$, $${d3}${d1}$, $${d2 * 100 + d3 * 10 + d1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈의 계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulVert3E85H',
          input: {
            mode: 'steps',
            a: [h, t, o],
            b,
            steps: [
              { res: ['', '', '㉠'] },
              { res: ['', '㉡', d1] },
              { res: ['㉢', d2, d1] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `일의 자리 $${o} \\times ${b} = ${d1}$이므로 ㉠은 $${d1}$, 십의 자리 $${t} \\times ${b} = ${d2}$를 써서 두 자리 수는 $${d2}${d1}$, 백의 자리 $${h} \\times ${b} = ${d3}$을 써서 전체 곱은 $${ans}$이다.`
      };
    }
  });

  // Fix e305a02 step labels so ㉠, ㉡, ㉢ directly match individual digits in the figure
  T[T.length - 1].gen = function (R) {
    const { a, b, h, t, o } = genNoCarryPair(R);
    const d1 = o * b;
    const d2 = t * b;
    const d3 = h * b;
    const ans = a * b;
    const correct = `$${d1}$, $${d2}$, $${d3}$`;
    const wrongs = [
      `$${d1}$, $${d3}$, $${d2}$`,
      `$${o + b}$, $${d2}$, $${d3}$`,
      `$${d1}$, $${t + b}$, $${d3}$`,
      `$${d1}$, $${d2}$, $${h + b}$`,
      `$${d2}$, $${d1}$, $${d3}$`,
      `$${o + b}$, $${t + b}$, $${h + b}$`
    ];
    const ch = H.choices(R, correct, wrongs);
    return {
      question: '세로셈의 계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
      figure: {
        tool: 'drawMulVert3E85H',
        input: {
          mode: 'steps',
          a: [h, t, o],
          b,
          steps: [
            { res: ['', '', '㉠'] },
            { res: ['', '㉡', d1] },
            { res: ['㉢', d2, d1] }
          ]
        }
      },
      choices: ch.choices,
      answer: ch.answer,
      solution: `일의 자리부터 차례로 계산하면 $${o} \\times ${b} = ${d1}$, $${t} \\times ${b} = ${d2}$, $${h} \\times ${b} = ${d3}$이므로 ㉠은 $${d1}$, ㉡은 $${d2}$, ㉢은 $${d3}$이고 계산 결과는 $${ans}$이다.`
    };
  };

  // 03. pages 2, 3: 올림이 없는 (세 자리 수)×(한 자리 수) 세로셈
  T.push({
    id: 'e305a03',
    name: '올림이 없는 (세 자리 수)×(한 자리 수) - 세로셈',
    pages: [2, 3],
    level: 1,
    gen(R) {
      const { a, b, h, t, o } = genNoCarryPair(R);
      const ans = a * b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVert3E85H',
          input: {
            mode: 'single',
            a: [h, t, o],
            b
          }
        },
        answer: ans,
        solution: `일의 자리부터 차례로 곱하면 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 04. page 4: 올림이 없는 (세 자리 수)×(한 자리 수) 화살표 연산
  T.push({
    id: 'e305a04',
    name: '올림이 없는 (세 자리 수)×(한 자리 수) - 화살표 계산',
    pages: [4],
    level: 1,
    gen(R) {
      const { a, b } = genNoCarryPair(R);
      const ans = a * b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE85H',
          input: {
            mode: 'arcOp',
            start: a,
            op: `× ${b}`,
            end: '□'
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 05. page 5 상단: 일의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) 가르기 곱셈
  T.push({
    id: 'e305a05',
    name: '일의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) - 자리별 가르기 계산',
    pages: [5],
    level: 2,
    gen(R) {
      const { a, b, h, t, o } = genOnesCarryNoZeroPair(R);
      const pH = h * 100 * b;
      const pT = t * 10 * b;
      const pO = o * b;
      const ans = a * b;
      const correct = `$${pH}$, $${pT}$, $${pO}$, $${ans}$`;
      const wrongs = [
        `$${pH}$, $${pT}$, $${pO}$, $${pH + pT + (pO % 10)}$`,
        `$${h * b}$, $${t * b}$, $${pO}$, $${ans}$`,
        `$${pH}$, $${t * b}$, $${pO}$, $${pH + t * b + pO}$`,
        `$${pH}$, $${pT + 10}$, $${pO}$, $${ans + 10}$`,
        `$${pH + 100}$, $${pT}$, $${pO}$, $${ans + 100}$`,
        `$${pH}$, $${pT}$, $${o + b}$, $${pH + pT + o + b}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE85H',
          input: {
            mode: 'splitBracket',
            a,
            b,
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${h * 100} \\times ${b} = ${pH}$, $${t * 10} \\times ${b} = ${pT}$, $${o} \\times ${b} = ${pO}$이므로 모두 더하면 $${pH} + ${pT} + ${pO} = ${ans}$이다.`
      };
    }
  });

  // 06. page 5 하단: 일의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) 단계별 세로셈
  T.push({
    id: 'e305a06',
    name: '일의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) - 단계별 세로셈',
    pages: [5],
    level: 2,
    gen(R) {
      const { a, b, h, t, o, c1 } = genOnesCarryNoZeroPair(R);
      const d1 = (o * b) % 10;
      const d2 = t * b + c1;
      const d3 = h * b;
      const ans = a * b;
      const correct = `$${c1}$, $${d1}$, $${d2}$, $${d3}$`;
      const wrongs = [
        `$${c1}$, $${d1}$, $${t * b}$, $${d3}$`,
        `$${d1 || 1}$, $${c1}$, $${d2}$, $${d3}$`,
        `$${c1}$, $${d1}$, $${d2}$, $${d3 + c1}$`,
        `$${c1 + 1}$, $${d1}$, $${d2 + 1}$, $${d3}$`,
        `$${c1}$, $${(d1 + 2) % 9 + 1}$, $${d2}$, $${d3}$`,
        `$${c1}$, $${d1}$, $${t * b}$, $${d3 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈의 계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulVert3E85H',
          input: {
            mode: 'steps',
            a: [h, t, o],
            b,
            steps: [
              { carries: ['', '㉠', ''], res: ['', '', '㉡'] },
              { carries: ['', '㉠', ''], res: ['', '㉢', d1] },
              { carries: ['', '㉠', ''], res: ['㉣', d2, d1] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${o} \\times ${b} = ${o * b}$이므로 올림한 수 ㉠은 $${c1}$, 일의 자리 ㉡은 $${d1}$이다. 십의 자리는 $${t} \\times ${b} + ${c1} = ${d2}$이므로 ㉢은 $${d2}$, 백의 자리는 $${h} \\times ${b} = ${d3}$이므로 ㉣은 $${d3}$이고 곱은 $${ans}$이다.`
      };
    }
  });

  // 07. pages 6, 7: 일의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) 세로셈
  T.push({
    id: 'e305a07',
    name: '일의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) - 세로셈',
    pages: [6, 7],
    level: 2,
    gen(R) {
      const { a, b, h, t, o, c1 } = genOnesCarryOnlyPair(R);
      const ans = a * b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVert3E85H',
          input: {
            mode: 'single',
            a: [h, t, o],
            b
          }
        },
        answer: ans,
        solution: `일의 자리에서 올림한 수 $${c1}$을 십의 자리 계산에 더하면 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 08. page 8: 일의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) 화살표 연산
  T.push({
    id: 'e305a08',
    name: '일의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) - 화살표 계산',
    pages: [8],
    level: 2,
    gen(R) {
      const { a, b } = genOnesCarryOnlyPair(R);
      const ans = a * b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE85H',
          input: {
            mode: 'arcOp',
            start: a,
            op: `× ${b}`,
            end: '□'
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 09. page 9: 십의 자리, 백의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) 단계별 세로셈
  T.push({
    id: 'e305a09',
    name: '십의 자리, 백의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) - 단계별 세로셈',
    pages: [9],
    level: 3,
    gen(R) {
      const subType = R.int(1, 3);
      if (subType === 1) {
        // (1) 십의 자리에서만 백의 자리로 올림 (세 자리 결과)
        const cands = [];
        for (let b = 2; b <= 4; b++) {
          for (let o = 1; o <= 4; o++) {
            if (o * b >= 10) continue;
            for (let t = 4; t <= 9; t++) {
              const prodT = t * b;
              if (prodT < 10) continue;
              const c2 = Math.floor(prodT / 10);
              for (let h = 1; h <= 2; h++) {
                if (h * b + c2 >= 10) continue;
                cands.push({ a: h * 100 + t * 10 + o, b, h, t, o, c2 });
              }
            }
          }
        }
        const { a, b, h, t, o, c2 } = R.pick(cands);
        const d1 = o * b;
        const d2 = (t * b) % 10;
        const d3 = h * b + c2;
        const correct = `$${d1}$, $${c2}$, $${d2}$, $${d3}$`;
        const wrongs = [
          `$${d1}$, $${c2}$, $${d2}$, $${h * b}$`,
          `$${d1}$, $${d2 || 1}$, $${c2}$, $${d3}$`,
          `$${d1}$, $${c2 + 1}$, $${d2}$, $${d3 + 1}$`,
          `$${o + b}$, $${c2}$, $${d2}$, $${d3}$`,
          `$${d1}$, $${c2}$, $${(d2 + 2) % 9 + 1}$, $${d3}$`,
          `$${d1}$, $${c2}$, $${d2}$, $${d3 + c2}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈의 계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawMulVert3E85H',
            input: {
              mode: 'steps',
              a: [h, t, o],
              b,
              steps: [
                { res: ['', '', '㉠'] },
                { carries: ['㉡', '', ''], res: ['', '㉢', d1] },
                { carries: ['㉡', '', ''], res: ['㉣', d2, d1] }
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `일의 자리는 $${o} \\times ${b} = ${d1}$이므로 ㉠은 $${d1}$이다. 십의 자리는 $${t} \\times ${b} = ${t * b}$이므로 올림한 수 ㉡은 $${c2}$, 십의 자리 ㉢은 $${d2}$이고, 백의 자리 ㉣은 $${h} \\times ${b} + ${c2} = ${d3}$이다.`
        };
      } else if (subType === 2) {
        // (2) 백의 자리에서만 천의 자리로 올림 (네 자리 결과)
        const cands = [];
        for (let b = 2; b <= 4; b++) {
          for (let o = 1; o <= 4; o++) {
            if (o * b >= 10) continue;
            for (let t = 1; t <= 4; t++) {
              if (t * b >= 10) continue;
              for (let h = 4; h <= 9; h++) {
                if (h * b < 10) continue;
                cands.push({ a: h * 100 + t * 10 + o, b, h, t, o });
              }
            }
          }
        }
        const { a, b, h, t, o } = R.pick(cands);
        const d1 = o * b;
        const d2 = t * b;
        const prodH = h * b;
        const ans = a * b;
        const correct = `$${d1}$, $${d2}$, $${prodH}$`;
        const wrongs = [
          `$${d1}$, $${d2}$, $${h + b}$`,
          `$${o + b}$, $${d2}$, $${prodH}$`,
          `$${d1}$, $${t + b}$, $${prodH}$`,
          `$${d2}$, $${d1}$, $${prodH}$`,
          `$${d1}$, $${d2}$, $${prodH + b}$`,
          `$${d1}$, $${d2}$, $${prodH - b}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈의 계산 과정에서 ㉠, ㉡에 알맞은 한 자리 수와 ㉢에 알맞은 두 자리 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawMulVert3E85H',
            input: {
              mode: 'steps',
              a: [h, t, o],
              b,
              steps: [
                { res: ['', '', '㉠'] },
                { res: ['', '㉡', d1] },
                { res: ['㉢', d2, d1] }
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${o} \\times ${b} = ${d1}$이므로 ㉠은 $${d1}$, $${t} \\times ${b} = ${d2}$이므로 ㉡은 $${d2}$, $${h} \\times ${b} = ${prodH}$이므로 ㉢은 $${prodH}$이고 전체 곱은 $${ans}$이다.`
        };
      } else {
        // (3) 일, 십, 백의 자리에서 모두 올림
        const { a, b, h, t, o, c1, c2 } = genAllCarryPartialPair(R);
        const d1 = (o * b) % 10;
        const d2 = (t * b + c1) % 10;
        const prodH = h * b + c2;
        const ans = a * b;
        const correct = `$${c1}$, $${d1}$, $${c2}$, $${d2}$, $${prodH}$`;
        const wrongs = [
          `$${c1}$, $${d1}$, $${c2}$, $${d2}$, $${h * b}$`,
          `$${c1}$, $${d1}$, $${c2}$, $${(t * b) % 10}$, $${prodH}$`,
          `$${c2}$, $${d1}$, $${c1}$, $${d2}$, $${prodH}$`,
          `$${c1}$, $${d1}$, $${c2 + 1}$, $${d2}$, $${prodH + 1}$`,
          `$${c1}$, $${d1}$, $${c2}$, $${d2}$, $${prodH + c1}$`,
          `$${c1 + 1}$, $${d1}$, $${c2}$, $${(d2 + 1) % 10}$, $${prodH}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈의 계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 한 자리 수와 ㉤에 알맞은 두 자리 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawMulVert3E85H',
            input: {
              mode: 'steps',
              a: [h, t, o],
              b,
              steps: [
                { carries: ['', '㉠', ''], res: ['', '', '㉡'] },
                { carries: ['㉢', '㉠', ''], res: ['', '㉣', d1] },
                { carries: ['㉢', '㉠', ''], res: ['㉤', d2, d1] }
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${o} \\times ${b} = ${o * b}$에서 ㉠은 $${c1}$, ㉡은 $${d1}$이고, $${t} \\times ${b} + ${c1} = ${t * b + c1}$에서 ㉢은 $${c2}$, ㉣은 $${d2}$이다. 백의 자리 계산은 $${h} \\times ${b} + ${c2} = ${prodH}$이므로 ㉤은 $${prodH}$이고 전체 곱은 $${ans}$이다.`
        };
      }
    }
  });

  // 10. page 11: <보기>와 같이 부분곱과 올림 세로셈으로 계산하기
  T.push({
    id: 'e305a10',
    name: '십의 자리, 백의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) - <보기>와 같이 계산하기',
    pages: [11],
    level: 3,
    gen(R) {
      const { a, b, h, t, o } = genAllCarryPartialPair(R);
      const p1 = o * b;
      const p2 = t * 10 * b;
      const p3 = h * 100 * b;
      const ans = a * b;
      const correct = `$${p1}$, $${p2}$, $${p3}$, $${ans}$`;
      const wrongs = [
        `$${p1}$, $${t * b}$, $${h * b}$, $${ans}$`,
        `$${p1}$, $${p2}$, $${p3}$, $${p1 + p2 + h * b}$`,
        `$${p1}$, $${p2 + 10}$, $${p3}$, $${ans + 10}$`,
        `$${p1}$, $${p2}$, $${p3 + 100}$, $${ans + 100}$`,
        `$${p1}$, $${t * b}$, $${p3}$, $${p1 + t * b + p3}$`,
        `$${o + b}$, $${p2}$, $${p3}$, $${o + b + p2 + p3}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같이 계산할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawExamplePartialCarrye305a',
          input: {
            ex: { a: 328, b: 6 },
            prob: { a, b, blanks: ['㉠', '㉡', '㉢', '㉣'] }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${o} \\times ${b} = ${p1}$, $${t * 10} \\times ${b} = ${p2}$, $${h * 100} \\times ${b} = ${p3}$이고, 이를 모두 더하면 $${p1} + ${p2} + ${p3} = ${ans}$이다.`
      };
    }
  });

  // 11. pages 10, 12, 13: 십의 자리, 백의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) 세로셈
  T.push({
    id: 'e305a11',
    name: '십의 자리, 백의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) - 세로셈',
    pages: [10, 12, 13],
    level: 2,
    gen(R) {
      const { a, b, h, t, o } = genTensHundredsCarryPair(R, true);
      const ans = a * b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVert3E85H',
          input: {
            mode: 'single',
            a: [h, t, o],
            b
          }
        },
        answer: ans,
        solution: `일의 자리부터 차례로 계산하고 올림한 수를 더하면 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 12. page 14: 십의 자리, 백의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) 화살표 연산
  T.push({
    id: 'e305a12',
    name: '십의 자리, 백의 자리에서 올림이 있는 (세 자리 수)×(한 자리 수) - 화살표 계산',
    pages: [14],
    level: 2,
    gen(R) {
      const { a, b } = genTensHundredsCarryPair(R, false);
      const ans = a * b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE85H',
          input: {
            mode: 'arcOp',
            start: a,
            op: `× ${b}`,
            end: '□'
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 입력 모양 맞춤(도구 입력 필드)
  const box = v => /^[㉠-㉭]$/.test(String(v)) ? '[' + v + ']' : v;
  const fixFig = q => {
    const i = q.figure && q.figure.input;
    if (!i) return q;
    if (i.mode === 'steps') i.steps = i.steps.map((x, k) => Object.assign({ a: i.a, b: i.b, res: x.res.map(box) }, x.carries && k < 2 ? { carries: [""].concat(x.carries.map(box)) } : {}));
    if (i.mode === 'splitBracket') {
      const a = i.a, b = i.b, h = Math.floor(a / 100), t = Math.floor(a / 10) % 10, o = a % 10;
      q.figure.input = { mode: 'splitBracket', leftExpr: a + ' × ' + b, rows: [h * 100, t * 10, o].map((v, k) => v + ' × ' + b + ' = [' + i.blanks[k] + ']'), totalLabel: i.blanks[3] };
    }
    return q;
  };
  T.forEach(x => { const g = x.gen; x.gen = R => fixFig(g(R)); });
  return {
    unit: 'e305a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e305a',e)}}
