// ---- w535
if(!CALLS['w535']){CALLS['w535']=1;try{
/**
 * drawPlaceGridVertw535(input) : <보기>와 함께 자릿값 격자에 맞춘 소수 세로셈 그림을 그린다.
 * 필드: exExpr(보기 가로식), exRows(보기 3×3 격자 배열), exDots([r,c] 소수점 위치), probExpr(문제 가로식), probRows(문제 3×3 격자 배열, '㉠' 등 빈칸 포함), probDots([r,c] 소수점 위치)
 * 예시: { exExpr:'3 × 0.5', exRows:[['','','3'],['×','0','5'],['','1','5']], exDots:[[1,1],[2,1]], probExpr:'9 × 0.7', probRows:[['','','㉠'],['×','㉡','㉢'],['','㉣','㉤']], probDots:[[1,1],[2,1]] }
 */
function drawPlaceGridVertw535(input) {
  const W = 330, H = 195;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function drawGrid(ox, oy, expr, rows, dots) {
    let out = '';
    const cw = 32, ch = 32;
    out += `<text x="${ox + 1.5 * cw}" y="${oy - 12}" font-size="17" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle" font-weight="bold">${esc(expr)}</text>`;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const x = ox + c * cw, y = oy + r * ch;
        out += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="3,2"/>`;
        const val = (rows[r] && rows[r][c]) ? String(rows[r][c]) : '';
        if (/^[㉠㉡㉢㉣㉤□]$/.test(val)) {
          out += `<rect x="${x + 4}" y="${y + 4}" width="${cw - 8}" height="${ch - 8}" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>`;
          if (val !== '□') {
            out += `<text x="${x + cw / 2}" y="${y + ch / 2 + 5}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${esc(val)}</text>`;
          }
        } else if (val) {
          out += `<text x="${x + cw / 2}" y="${y + ch / 2 + 6}" font-size="17" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${esc(val)}</text>`;
        }
      }
    }
    out += `<line x1="${ox}" y1="${oy + 2 * ch}" x2="${ox + 3 * cw}" y2="${oy + 2 * ch}" stroke="#1B3A5B" stroke-width="2"/>`;
    for (const [dr, dc] of (dots || [])) {
      const dx = ox + (dc + 1) * cw, dy = oy + (dr + 1) * ch - 5;
      out += `<circle cx="${dx}" cy="${dy}" r="2.3" fill="#E2553A"/>`;
    }
    return out;
  }
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="10" y="16" width="150" height="168" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  svg += `<rect x="20" y="8" width="46" height="22" rx="5" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>`;
  svg += `<text x="43" y="24" font-size="14" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle" font-weight="bold">보기</text>`;
  svg += drawGrid(37, 64, input.exExpr, input.exRows, input.exDots);
  svg += drawGrid(205, 64, input.probExpr, input.probRows, input.probDots);
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawPlaceGridVertw535: function (input) { return drawPlaceGridVertw535(input); }
};

REGISTER((function (H) {
  const T = [];

  const roundDec = (n, d = 6) => Number(n.toFixed(d));
  const fmtDec = (n, d = 6) => String(roundDec(n, d));

  // 묶음 1, 25 (문항 1, 2, 41, 42, 43, 44) - 3단계
  T.push({
    id: 'w53501',
    name: '소수의 곱셈 어림하여 기준수와 비교하기',
    pages: [1, 2, 41, 42, 43, 44],
    level: 3,
    gen(R) {
      const isGreater = R.pick([true, false]);
      const aInt = R.int(2, 8);
      const bInt = R.int(2, 6);
      const target = aInt * bInt;
      const labels = ['가', '나', '다'];
      const ansIdx = R.int(0, 2);

      const makeExpr = (wantGreater) => {
        const mode = R.int(1, 3);
        if (wantGreater) {
          if (mode === 1) {
            const da = roundDec(aInt + R.int(1, 3) / 10, 2);
            const db = roundDec(bInt + R.int(1, 3) / 10, 2);
            return `${da} × ${db}`;
          } else if (mode === 2) {
            const da = roundDec(aInt + R.int(2, 4) / 10, 2);
            return `${da} × ${bInt}`;
          } else {
            const db = roundDec(bInt + R.int(12, 35) / 100, 2);
            return `${aInt} × ${db}`;
          }
        } else {
          if (mode === 1) {
            const da = roundDec(aInt - R.int(1, 3) / 10, 2);
            const db = roundDec(bInt - R.int(1, 3) / 10, 2);
            return `${da} × ${db}`;
          } else if (mode === 2) {
            const da = roundDec(aInt - R.int(2, 4) / 10, 2);
            return `${da} × ${bInt}`;
          } else {
            const db = roundDec(bInt - R.int(12, 35) / 100, 2);
            return `${aInt} × ${db}`;
          }
        }
      };

      const exprs = [];
      for (let i = 0; i < 3; i++) {
        const wantG = (i === ansIdx) ? isGreater : !isGreater;
        let ex = makeExpr(wantG);
        while (exprs.includes(ex)) ex = makeExpr(wantG);
        exprs.push(ex);
      }

      const lineStr = labels.map((lb, i) => `${lb}. ${exprs[i]}`).join('   ');
      const cmpWord = isGreater ? '큰' : '작은';
      const correctLabel = labels[ansIdx];
      const texAns = exprs[ansIdx].replace('×', '\\times');

      const { choices, answer } = H.choices(R, correctLabel, [
        ...labels.filter(x => x !== correctLabel),
        '가, 나',
        '나, 다',
        '가, 다'
      ]);

      return {
        question: `어림하여 계산 결과가 $${target}$보다 ${cmpWord} 것을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [lineStr],
            align: 'center'
          }
        },
        choices,
        answer,
        solution: `${correctLabel}의 $${texAns}$을 어림하면 계산 결과가 $${target}$보다 ${ isGreater ? '크다' : '작다' }.`
      };
    }
  });

  // 묶음 2 (문항 3, 4) - 3단계
  T.push({
    id: 'w53502',
    name: '자연수의 곱셈을 이용하여 소수의 곱셈 결과 짝 짓기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      let a = R.int(12, 89);
      if (a % 10 === 0) a += 3;
      let b = R.int(12, 89);
      if (b % 10 === 0) b += 7;
      if ((a * b) % 10 === 0) b += 1;
      const prod = a * b;

      const a1 = fmtDec(a / 10, 1);
      const a2 = fmtDec(a / 100, 2);
      const useTenthsB = R.pick([true, false]);
      const bStr = useTenthsB ? fmtDec(b / 10, 1) : fmtDec(b / 100, 2);
      const shift1 = useTenthsB ? 100 : 1000;
      const shift2 = useTenthsB ? 1000 : 10000;

      const v1 = fmtDec(prod / shift1, 4);
      const v2 = fmtDec(prod / shift2, 4);
      const v3 = fmtDec(prod / (shift1 / 10), 4);

      const rightVals = [v2, v1, v3]; // 가, 나, 다 오름차순
      const rLabels = ['(가)', '(나)', '(다)'];
      const ans1 = '(나)';
      const ans2 = '(가)';

      const correct = `(1) ${ans1}, (2) ${ans2}`;
      const wrongs = [
        `(1) (다), (2) (나)`,
        `(1) (다), (2) (가)`,
        `(1) (가), (2) (나)`,
        `(1) (나), (2) (다)`,
        `(1) (가), (2) (다)`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `$${a} \\times ${b} = ${prod}$입니다. (1), (2)에 알맞은 계산 결과를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMatchCardsE159H',
          input: {
            left: [
              { label: '(1)', text: `${a1} × ${bStr}` },
              { label: '(2)', text: `${a2} × ${bStr}` }
            ],
            right: [
              { label: rLabels[0], text: rightVals[0] },
              { label: rLabels[1], text: rightVals[1] },
              { label: rLabels[2], text: rightVals[2] }
            ],
            colorL: R.pick(['분홍', '보라', '파랑']),
            colorR: R.pick(['주황', '노랑', '초록'])
          }
        },
        choices,
        answer,
        solution: `$${a1} \\times ${bStr} = ${v1}$이므로 (1)은 (나)이고, $${a2} \\times ${bStr} = ${v2}$이므로 (2)는 (가)이다.`
      };
    }
  });

  // 묶음 3 (문항 5, 6) - 4단계
  T.push({
    id: 'w53503',
    name: '소수의 곱셈 계산 결과 크기 비교하기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const findSmallest = R.pick([true, false]);
      const items = [];
      const usedVals = new Set();

      while (items.length < 5) {
        const type = R.int(1, 3);
        let a, b;
        if (type === 1) {
          a = R.int(6, 29);
          b = roundDec(R.int(12, 39) / 10, 1);
          if (R.int(0, 9) % 10 === 0) b = roundDec(b + 0.1, 1);
        } else if (type === 2) {
          a = R.int(12, 39);
          b = roundDec(R.int(31, 94) / 100, 2);
          if (Math.round(b * 100) % 10 === 0) b = roundDec(b + 0.03, 2);
        } else {
          a = R.int(11, 28);
          b = roundDec(R.int(13, 38) / 10, 1);
        }
        const val = roundDec(a * b, 4);
        if (!usedVals.has(val)) {
          usedVals.add(val);
          items.push({ tex: `$${a} \\times ${b}$`, val });
        }
      }

      const sorted = items.slice().sort((x, y) => findSmallest ? x.val - y.val : y.val - x.val);
      const correctItem = sorted[0];
      const wrongItems = sorted.slice(1).map(x => x.tex);
      const { choices, answer } = H.choices(R, correctItem.tex, [...wrongItems, `$19 \\times 2.1$`]);

      const summary = items.map(x => `${x.tex.slice(0, -1)} = ${x.val}$`).join(', ');
      return {
        question: `다음 중 계산 결과가 가장 ${findSmallest ? '작은' : '큰'} 것을 고르세요.`,
        choices,
        answer,
        solution: `${summary}이므로 계산 결과가 가장 ${findSmallest ? '작은' : '큰'} 것은 ${correctItem.tex}이다.`
      };
    }
  });

  // 묶음 4 (문항 7, 8) - 3단계
  T.push({
    id: 'w53504',
    name: '소수점의 위치를 옮겨 계산 결과가 같은 식 찾기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const mode = R.pick(['twoDigit', 'oneDigit']);
      let a, b, l1, l2, r1, r2;
      if (mode === 'twoDigit') {
        a = R.int(12, 89);
        if (a % 10 === 0) a += 3;
        b = R.int(12, 89);
        if (b % 10 === 0) b += 7;
        const a1 = fmtDec(a / 10, 1), a2 = fmtDec(a / 100, 2);
        const b1 = fmtDec(b / 10, 1), b2 = fmtDec(b / 100, 2);
        l1 = `${a1} × ${b1}`;
        l2 = `${a2} × ${b1}`;
        r1 = `${a1} × ${b2}`; // = l2
        r2 = `${a} × ${b2}`;  // = l1
      } else {
        a = R.int(2, 9);
        b = R.int(2, 9);
        if (a === b) b = (b % 8) + 2;
        const a1 = fmtDec(a / 10, 1), a2 = fmtDec(a / 100, 2);
        const b1 = fmtDec(b / 10, 1), b2 = fmtDec(b / 100, 2);
        l1 = `${a1} × ${b1}`;
        l2 = `${a1} × ${b}`;
        r1 = `${b1} × ${a}`;  // = l2
        r2 = `${b} × ${a2}`;  // = l1
      }

      const swapRight = R.pick([true, false]);
      const gaText = swapRight ? r2 : r1;
      const naText = swapRight ? r1 : r2;
      const ans1 = swapRight ? '가' : '나';
      const ans2 = swapRight ? '나' : '가';

      const correct = `(1) ${ans1}, (2) ${ans2}`;
      const wrongs = [
        `(1) ${ans2}, (2) ${ans1}`,
        `(1) ${ans1}, (2) ${ans1}`,
        `(1) ${ans2}, (2) ${ans2}`,
        '바르게 짝 지은 것이 없습니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `계산 결과가 같은 것끼리 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMatchCardsE159H',
          input: {
            left: [
              { label: '(1)', text: l1 },
              { label: '(2)', text: l2 }
            ],
            right: [
              { label: '가', text: gaText },
              { label: '나', text: naText }
            ],
            colorL: R.pick(['초록', '파랑']),
            colorR: R.pick(['보라', '노랑'])
          }
        },
        choices,
        answer,
        solution: `(1) $${l1.replace('×', '\\times')}$${H.josa(l1, '은는')} ${ans1}와 같고, (2) $${l2.replace('×', '\\times')}$${H.josa(l2, '은는')} ${ans2}와 같다.`
      };
    }
  });

  // 묶음 5 (문항 9, 10) - 3단계
  T.push({
    id: 'w53505',
    name: '(소수 한 자리 수)×(소수 한 자리 수)를 분수로 고쳐 계산하기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const prod = a * b;
      const decA = fmtDec(a / 10, 1);
      const decB = fmtDec(b / 10, 1);
      const decRes = fmtDec(prod / 100, 2);

      const type = R.pick([1, 2]);
      let line, correct, wrongs, qText;
      if (type === 1) {
        line = `${decA} × ${decB} = F(${a},10) × F([㉠],10) = F([㉡],[㉢]) = [㉣]`;
        correct = `㉠ ${b}, ㉡ ${prod}, ㉢ 100, ㉣ ${decRes}`;
        wrongs = [
          `㉠ ${b}, ㉡ ${prod}, ㉢ 10, ㉣ ${fmtDec(prod / 10, 1)}`,
          `㉠ ${a}, ㉡ ${prod}, ㉢ 100, ㉣ ${decRes}`,
          `㉠ ${b}, ㉡ ${a + b}, ㉢ 100, ㉣ ${fmtDec((a + b) / 100, 2)}`,
          `㉠ ${b}, ㉡ ${prod}, ㉢ 100, ㉣ ${fmtDec(prod / 10, 1)}`,
          `㉠ ${b}, ㉡ ${prod}, ㉢ 1000, ㉣ ${fmtDec(prod / 1000, 3)}`
        ];
        qText = `소수를 분수로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      } else {
        line = `${decA} × ${decB} = F([㉠],10) × F(${b},10) = F([㉡],100) = [㉢]`;
        correct = `㉠ ${a}, ㉡ ${prod}, ㉢ ${decRes}`;
        wrongs = [
          `㉠ ${a}, ㉡ ${prod}, ㉢ ${fmtDec(prod / 10, 1)}`,
          `㉠ ${b}, ㉡ ${prod}, ㉢ ${decRes}`,
          `㉠ ${a}, ㉡ ${a + b}, ㉢ ${fmtDec((a + b) / 100, 2)}`,
          `㉠ ${a * 10}, ㉡ ${prod}, ㉢ ${decRes}`,
          `㉠ ${a}, ㉡ ${prod * 10}, ㉢ ${fmtDec(prod / 10, 1)}`
        ];
        qText = `소수를 분수로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: qText,
        figure: {
          tool: 'drawDecFracCalcE190H',
          input: {
            mode: 'fracEq',
            lines: [line]
          }
        },
        choices,
        answer,
        solution: `$${decA} \\times ${decB} = \\frac{${a}}{10} \\times \\frac{${b}}{10} = \\frac{${prod}}{100} = ${decRes}$이다.`
      };
    }
  });

  // 묶음 6, 8 (문항 11, 13, 14) - 3단계
  T.push({
    id: 'w53506',
    name: '자연수의 곱셈을 이용하여 (소수 한 자리 수)×(소수 한 자리 수) 세로셈하기',
    pages: [11, 13, 14],
    level: 3,
    gen(R) {
      let a = R.int(2, 9);
      let b = R.int(2, 9);
      if ((a * b) % 10 === 0) b = (b % 8) + 2;
      const prod = a * b;
      const decA = fmtDec(a / 10, 1);
      const decB = fmtDec(b / 10, 1);
      const decRes = fmtDec(prod / 100, 2);

      const correct = `㉠ ${prod}, ㉡ ${decRes}`;
      const wrongs = [
        `㉠ ${prod}, ㉡ ${fmtDec(prod / 10, 1)}`,
        `㉠ ${prod}, ㉡ ${fmtDec(prod / 1000, 3)}`,
        `㉠ ${a + b}, ㉡ ${fmtDec((a + b) / 100, 2)}`,
        `㉠ ${fmtDec(prod / 10, 1)}, ㉡ ${decRes}`,
        `㉠ ${prod * 10}, ㉡ ${fmtDec(prod / 10, 1)}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'toNatural',
            a: decA,
            b: decB,
            intA: String(a),
            intB: String(b),
            b1: '㉠',
            b2: '㉡'
          }
        },
        choices,
        answer,
        solution: `$${a} \\times ${b} = ${prod}$이므로 $${decA} \\times ${decB} = ${decRes}$이다. 따라서 ㉠은 $${prod}$, ㉡은 $${decRes}$이다.`
      };
    }
  });

  // 묶음 7 (문항 12) - 2단계
  T.push({
    id: 'w53507',
    name: '자연수의 곱셈으로 소수 한 자리 수의 곱셈 구하기',
    pages: [12],
    level: 2,
    gen(R) {
      let a = R.int(2, 9);
      let b = R.int(2, 9);
      if ((a * b) % 10 === 0) b = (b % 8) + 2;
      const prod = a * b;
      const decA = fmtDec(a / 10, 1);
      const decB = fmtDec(b / 10, 1);
      const ans = roundDec(prod / 100, 2);

      return {
        question: `다음은 소수의 곱셈 과정입니다. □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: [`${a} × ${b} = ${prod}  ⇨  ${decA} × ${decB} = [□]`]
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${prod}$에서 곱하는 두 수가 각각 $\\frac{1}{10}$배가 되었으므로 $${decA} \\times ${decB} = ${ans}$이다.`
      };
    }
  });

  // 묶음 9, 27 (문항 15, 47) - 3단계
  T.push({
    id: 'w53508',
    name: '두 자리 자연수의 곱셈을 이용하여 소수 한 자리 수의 곱셈하기',
    pages: [15, 47],
    level: 3,
    gen(R) {
      let a = R.int(12, 89);
      if (a % 10 === 0) a += 3;
      let b = R.int(12, 89);
      if (b % 10 === 0) b += 7;
      if ((a * b) % 10 === 0) b += 1;
      const prod = a * b;
      const decA = fmtDec(a / 10, 1);
      const decB = fmtDec(b / 10, 1);
      const decRes = fmtDec(prod / 100, 2);

      const correct = `㉠ ${prod}, ㉡ ${decRes}`;
      const wrongs = [
        `㉠ ${prod}, ㉡ ${fmtDec(prod / 10, 1)}`,
        `㉠ ${prod}, ㉡ ${fmtDec(prod / 1000, 3)}`,
        `㉠ ${fmtDec(prod / 10, 1)}, ㉡ ${decRes}`,
        `㉠ ${prod + 10}, ㉡ ${fmtDec((prod + 10) / 100, 2)}`,
        `㉠ ${prod - 10}, ㉡ ${fmtDec((prod - 10) / 100, 2)}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `자연수의 곱셈을 이용하여 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'toNatural',
            a: decA,
            b: decB,
            intA: String(a),
            intB: String(b),
            b1: '㉠',
            b2: '㉡'
          }
        },
        choices,
        answer,
        solution: `$${a} \\times ${b} = ${prod}$이므로 $${decA} \\times ${decB} = ${decRes}$이다. 따라서 ㉠은 $${prod}$, ㉡은 $${decRes}$이다.`
      };
    }
  });

  // 묶음 10 (문항 16) - 2단계
  T.push({
    id: 'w53509',
    name: '0보다 작은 소수 한 자리 수끼리의 곱셈',
    pages: [16],
    level: 2,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const decA = fmtDec(a / 10, 1);
      const decB = fmtDec(b / 10, 1);
      const ans = roundDec((a * b) / 100, 2);

      return {
        question: `계산을 하세요.\n$${decA} \\times ${decB} =$ □`,
        figure: {
          tool: 'drawDecFlowCalcE190H',
          input: {
            mode: 'flow',
            style: 'box',
            start: decA,
            steps: [{ op: `× ${decB}`, out: '□' }],
            color: R.pick(['노랑', '주황', '초록', '파랑', '분홍'])
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${a * b}$이므로 소수점 아래 자릿수에 맞추어 소수점을 찍으면 $${decA} \\times ${decB} = ${ans}$이다.`
      };
    }
  });

  // 묶음 11 (문항 17) - 3단계
  T.push({
    id: 'w53510',
    name: '(소수 세 자리 수)×(소수 한 자리 수) 세로셈',
    pages: [17],
    level: 3,
    gen(R) {
      let a = R.int(102, 489);
      if (a % 10 === 0) a += 3;
      let b = R.int(2, 9);
      if ((a * b) % 10 === 0) a += 1;

      const decA = fmtDec(a / 1000, 3);
      const decB = fmtDec(b / 10, 1);
      const ans = roundDec((a * b) / 10000, 4);

      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: decA,
            b: decB
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${a * b}$이고 소수점 아래 자릿수가 모두 $4$자리이므로 $${decA} \\times ${decB} = ${ans}$이다.`
      };
    }
  });

  // 묶음 12 (문항 18) - 3단계
  T.push({
    id: 'w53511',
    name: '0보다 작은 소수끼리의 곱셈 두 문제 풀기',
    pages: [18],
    level: 3,
    gen(R) {
      let a1 = R.int(2, 9);
      let b1 = R.int(2, 9);
      if ((a1 * b1) % 10 === 0) b1 = (b1 % 8) + 2;

      let a2 = R.int(2, 9);
      let b2 = R.int(12, 89);
      if (b2 % 10 === 0) b2 += 3;
      if ((a2 * b2) % 10 === 0) b2 += 1;

      const dA1 = fmtDec(a1 / 10, 1), dB1 = fmtDec(b1 / 10, 1);
      const dA2 = fmtDec(a2 / 10, 1), dB2 = fmtDec(b2 / 100, 2);
      const res1 = fmtDec((a1 * b1) / 100, 2);
      const res2 = fmtDec((a2 * b2) / 1000, 3);

      const correct = `㉠ ${res1}, ㉡ ${res2}`;
      const wrongs = [
        `㉠ ${fmtDec((a1 * b1) / 10, 1)}, ㉡ ${res2}`,
        `㉠ ${res1}, ㉡ ${fmtDec((a2 * b2) / 100, 2)}`,
        `㉠ ${fmtDec((a1 * b1) / 10, 1)}, ㉡ ${fmtDec((a2 * b2) / 100, 2)}`,
        `㉠ ${fmtDec((a1 * b1) / 1000, 3)}, ㉡ ${res2}`,
        `㉠ ${res1}, ㉡ ${fmtDec((a2 * b2) / 10, 1)}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `계산을 하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'left',
            lines: [
              `(1) ${dA1} × ${dB1} = [㉠]`,
              `(2) ${dA2} × ${dB2} = [㉡]`
            ]
          }
        },
        choices,
        answer,
        solution: `(1) $${dA1} \\times ${dB1} = ${res1}$이고, (2) $${dA2} \\times ${dB2} = ${res2}$이다.`
      };
    }
  });

  // 묶음 13 (문항 19, 20) - 3단계
  T.push({
    id: 'w53512',
    name: '소수 한 자리 수끼리의 곱셈 계산 결과 짝 짓기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const pairs = [];
      const usedProds = new Set();
      while (pairs.length < 3) {
        let a = R.int(12, 68);
        if (a % 10 === 0) a += 3;
        let b = R.int(4, 19);
        if (b === 10) b = 11;
        const prod = a * b;
        if (prod % 10 === 0) continue;
        if (!usedProds.has(prod)) {
          usedProds.add(prod);
          const da = fmtDec(a / 10, 1);
          const db = fmtDec(b / 10, 1);
          const res = fmtDec(prod / 100, 2);
          pairs.push({ expr: `${da} × ${db}`, res });
        }
      }

      const perms = [
        [2, 0, 1], // (1)다 (2)가 (3)나
        [2, 1, 0], // (1)다 (2)나 (3)가
        [1, 2, 0], // (1)나 (2)다 (3)가
        [1, 0, 2], // (1)나 (2)가 (3)다
        [0, 2, 1]  // (1)가 (2)다 (3)나
      ];
      const chosenPerm = R.pick(perms);
      const rTexts = ['', '', ''];
      for (let i = 0; i < 3; i++) {
        rTexts[chosenPerm[i]] = pairs[i].res;
      }
      const korLabels = ['가', '나', '다'];
      const correct = `(1) ${korLabels[chosenPerm[0]]}, (2) ${korLabels[chosenPerm[1]]}, (3) ${korLabels[chosenPerm[2]]}`;
      const wrongs = perms
        .map(p => `(1) ${korLabels[p[0]]}, (2) ${korLabels[p[1]]}, (3) ${korLabels[p[2]]}`)
        .filter(s => s !== correct);
      wrongs.push(`(1) 가, (2) 나, (3) 다`);

      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `계산한 값을 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMatchCardsE159H',
          input: {
            left: [
              { label: '(1)', text: pairs[0].expr },
              { label: '(2)', text: pairs[1].expr },
              { label: '(3)', text: pairs[2].expr }
            ],
            right: [
              { label: '가', text: rTexts[0] },
              { label: '나', text: rTexts[1] },
              { label: '다', text: rTexts[2] }
            ],
            colorL: R.pick(['주황', '보라', '분홍']),
            colorR: R.pick(['파랑', '초록', '노랑'])
          }
        },
        choices,
        answer,
        solution: `(1) $${pairs[0].expr.replace('×', '\\times')} = ${pairs[0].res}$, (2) $${pairs[1].expr.replace('×', '\\times')} = ${pairs[1].res}$, (3) $${pairs[2].expr.replace('×', '\\times')} = ${pairs[2].res}$이다.`
      };
    }
  });

  // 묶음 14 (문항 21, 22) - 3단계
  T.push({
    id: 'w53513',
    name: '모눈종이 위 정사각형 모양 색종이의 넓이 구하기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const mode = R.pick(['origami', 'colored']);
      if (mode === 'origami') {
        const halfSteps = R.pick([7, 9, 11, 13, 15, 17]);
        const side = halfSteps * 0.5;
        const ans = roundDec(side * side, 2);
        return {
          question: `학 종이를 사용하여 종이학을 접었습니다. 학 종이의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
          figure: {
            tool: 'drawDecGridGeoE190H',
            input: {
              mode: 'origamiGrid',
              sideCm: side,
              color: R.pick(['초록', '노랑', '주황', '분홍', '보라'])
            }
          },
          answer: ans,
          solution: `모눈 한 칸의 길이는 $0.5\\text{ cm}$이므로 학 종이의 한 변의 길이는 $${side}\\text{ cm}$이다. 따라서 넓이는 $${side} \\times ${side} = ${ans}(\\text{cm}^2)$이다.`
        };
      } else {
        const steps = R.pick([7, 8, 9, 11, 12, 13, 14, 15, 16, 17]);
        const side = roundDec(steps * 0.5, 1);
        const ans = roundDec(side * side, 2);
        const colorName = R.pick(['보라', '초록', '분홍', '주황', '파랑']);
        return {
          question: `${colorName}색 색종이의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
          figure: {
            tool: 'drawDecGeoE191H',
            input: {
              mode: 'gridPaper',
              wCm: side,
              hCm: side,
              color: colorName
            }
          },
          answer: ans,
          solution: `색종이의 가로와 세로는 각각 $${side}\\text{ cm}$이므로 넓이는 $${side} \\times ${side} = ${ans}(\\text{cm}^2)$이다.`
        };
      }
    }
  });

  // 묶음 15 (문항 23, 24) - 2단계
  T.push({
    id: 'w53514',
    name: '소수에 10, 100, 1000 곱하기',
    pages: [23, 24],
    level: 2,
    gen(R) {
      let n = R.int(12, 98);
      if (n % 10 === 0) n += 3;
      const isHundredths = R.pick([true, false]);
      const startVal = isHundredths ? fmtDec(n / 100, 2) : fmtDec(n / 1000, 3);
      const v1 = isHundredths ? fmtDec(n / 10, 1) : fmtDec(n / 100, 2);
      const v2 = isHundredths ? String(n) : fmtDec(n / 10, 1);
      const v3 = isHundredths ? String(n * 10) : String(n);

      const correct = `㉠ ${v1}, ㉡ ${v2}, ㉢ ${v3}`;
      const wrongs = [
        `㉠ ${v2}, ㉡ ${v3}, ㉢ ${Number(v3) * 10}`,
        `㉠ ${startVal}, ㉡ ${v1}, ㉢ ${v2}`,
        `㉠ ${v1}, ㉡ ${v3}, ㉢ ${v2}`,
        `㉠ ${v2}, ㉡ ${v1}, ㉢ ${v3}`,
        `㉠ ${v1}, ㉡ ${v2}, ㉢ ${Number(v3) * 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `빈 곳에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecFlowCalcE190H',
          input: {
            mode: 'branch3',
            start: startVal,
            rows: [
              { op: '× 10', out: '㉠' },
              { op: '× 100', out: '㉡' },
              { op: '× 1000', out: '㉢' }
            ],
            color: R.pick(['보라', '주황', '초록', '분홍'])
          }
        },
        choices,
        answer,
        solution: `소수에 $10$, $100$, $1000$을 곱하면 소수점이 오른쪽으로 각각 $1$자리, $2$자리, $3$자리씩 옮겨지므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // 묶음 16, 17 (문항 25, 26) - 2단계
  T.push({
    id: 'w53515',
    name: '자연수에 0.1, 0.01, 0.001 곱하기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const isThreeDigit = R.pick([true, false]);
      let n = isThreeDigit ? R.int(112, 989) : R.int(12, 98);
      if (n % 10 === 0) n += 3;

      const v1 = fmtDec(n / 10, 1);
      const v2 = fmtDec(n / 100, 2);
      const v3 = fmtDec(n / 1000, 3);

      const correct = `㉠ ${v1}, ㉡ ${v2}, ㉢ ${v3}`;
      const wrongs = [
        `㉠ ${v2}, ㉡ ${v3}, ㉢ ${fmtDec(n / 10000, 4)}`,
        `㉠ ${n}, ㉡ ${v1}, ㉢ ${v2}`,
        `㉠ ${v1}, ㉡ ${v3}, ㉢ ${v2}`,
        `㉠ ${v2}, ㉡ ${v1}, ㉢ ${v3}`,
        `㉠ ${v3}, ㉡ ${v2}, ㉢ ${v1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const useBranchTool = R.pick([true, false]);
      const figure = useBranchTool
        ? {
            tool: 'drawDecMulFlowE189H',
            input: {
              mode: 'branch',
              start: String(n),
              ops: ['× 0.1', '× 0.01', '× 0.001'],
              blanks: ['㉠', '㉡', '㉢']
            }
          }
        : {
            tool: 'drawDecFlowCalcE190H',
            input: {
              mode: 'branch3',
              start: String(n),
              rows: [
                { op: '× 0.1', out: '㉠' },
                { op: '× 0.01', out: '㉡' },
                { op: '× 0.001', out: '㉢' }
              ],
              color: R.pick(['초록', '보라', '파랑'])
            }
          };

      return {
        question: `빈 곳에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `자연수에 $0.1$, $0.01$, $0.001$을 곱하면 소수점이 왼쪽으로 각각 $1$자리, $2$자리, $3$자리씩 옮겨지므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // 묶음 18 (문항 27, 28) - 3단계
  T.push({
    id: 'w53516',
    name: '주어진 곱셈식을 이용하여 소수점 위치가 다른 곱셈하기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const mode = R.pick(['fromInt', 'fromDec']);
      if (mode === 'fromInt') {
        let a = R.int(12, 49);
        if (a % 10 === 0) a += 3;
        let b = R.int(112, 349);
        if (b % 10 === 0) b += 7;
        if ((a * b) % 10 === 0) b += 1;
        const prod = a * b;
        const shift = R.pick([10, 100]);
        const decA = fmtDec(a / shift, 2);
        const ans = roundDec(prod / shift, 2);

        return {
          question: `$${a} \\times ${b} = ${prod}$${H.josa(prod, '을를')} 이용하여 □ 안에 알맞은 수를 쓰세요.`,
          figure: {
            tool: 'drawFracBoxE166H',
            input: {
              mode: 'eqLines',
              boxed: true,
              align: 'center',
              lines: [`${decA} × ${b} = [□]`]
            }
          },
          answer: ans,
          solution: `곱하는 수가 $\\frac{1}{${shift}}$배가 되었으므로 계산 결과도 $\\frac{1}{${shift}}$배가 되어 $${decA} \\times ${b} = ${ans}$이다.`
        };
      } else {
        let a = R.int(12, 49);
        if (a % 10 === 0) a += 3;
        let b = R.int(11, 29);
        if (b % 10 === 0) b += 3;
        const prod = a * b;
        const exA = fmtDec(a / 10, 1);
        const exRes = fmtDec(prod / 10, 1);
        const probA = fmtDec(a / 1000, 3);
        const ans = roundDec(prod / 1000, 3);

        return {
          question: `<보기>를 이용하여 계산해 보세요.\n$${probA} \\times ${b} =$ □`,
          figure: {
            tool: 'drawDivBoxE160H',
            input: {
              mode: 'box',
              title: '<보기>',
              lines: [`${exA} × ${b} = ${exRes}`],
              align: 'center'
            }
          },
          answer: ans,
          solution: `$${probA}$${H.josa(probA, '은는')} $${exA}$의 $\\frac{1}{100}$배이므로 계산 결과도 $${exRes}$의 $\\frac{1}{100}$배인 $${ans}$이다.`
        };
      }
    }
  });

  // 묶음 19, 21 (문항 29, 30, 33, 34) - 4단계
  T.push({
    id: 'w53517',
    name: '자연수의 곱셈식을 이용하여 소수점 아래 자릿수가 다른 세 식 계산하기',
    pages: [29, 30, 33, 34],
    level: 4,
    gen(R) {
      const orderMode = R.pick(['2x3', '3x2']);
      let a, b;
      if (orderMode === '2x3') {
        a = R.int(12, 69);
        if (a % 10 === 0) a += 3;
        b = R.int(112, 589);
        if (b % 10 === 0) b += 7;
      } else {
        a = R.int(112, 489);
        if (a % 10 === 0) a += 3;
        b = R.int(12, 69);
        if (b % 10 === 0) b += 7;
      }
      if ((a * b) % 10 === 0) b += 1;
      const prod = a * b;

      const a1 = fmtDec(a / 10, 1);
      const a2 = fmtDec(a / 100, 2);
      const a3 = fmtDec(a / 1000, 3);

      const v1 = fmtDec(prod / 10, 1);
      const v2 = fmtDec(prod / 100, 2);
      const v3 = fmtDec(prod / 1000, 3);

      const correct = `㉠ ${v1}, ㉡ ${v2}, ㉢ ${v3}`;
      const wrongs = [
        `㉠ ${v2}, ㉡ ${v3}, ㉢ ${fmtDec(prod / 10000, 4)}`,
        `㉠ ${prod}, ㉡ ${v1}, ㉢ ${v2}`,
        `㉠ ${v1}, ㉡ ${v3}, ㉢ ${v2}`,
        `㉠ ${v2}, ㉡ ${v1}, ㉢ ${v3}`,
        `㉠ ${v3}, ㉡ ${v2}, ㉢ ${v1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `$${a} \\times ${b} = ${prod}$${H.josa(prod, '을를')} 이용하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'left',
            lines: [
              `(1) ${a1} × ${b} = [㉠]`,
              `(2) ${a2} × ${b} = [㉡]`,
              `(3) ${a3} × ${b} = [㉢]`
            ]
          }
        },
        choices,
        answer,
        solution: `곱하는 수가 $\\frac{1}{10}$배, $\\frac{1}{100}$배, $\\frac{1}{1000}$배가 되면 계산 결과도 각각 $\\frac{1}{10}$배, $\\frac{1}{100}$배, $\\frac{1}{1000}$배가 되므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // 묶음 20 (문항 31, 32) - 3단계
  T.push({
    id: 'w53518',
    name: '자연수의 곱셈식을 이용하여 (자연수)×(소수) 결과 짝 짓기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      let a = R.int(21, 89);
      if (a % 10 === 0) a += 3;
      let b = R.int(12, 69);
      if (b % 10 === 0) b += 7;
      if ((a * b) % 10 === 0) b += 1;
      const prod = a * b;

      const b1 = fmtDec(b / 10, 1);
      const b2 = fmtDec(b / 100, 2);
      const b3 = fmtDec(b / 1000, 3);

      const v1 = fmtDec(prod / 10, 1);
      const v2 = fmtDec(prod / 100, 2);
      const v3 = fmtDec(prod / 1000, 3);

      // 가: v3, 나: v1, 다: v2 (원본 배열과 동일한 구조)
      const correct = `(1) 나, (2) 다, (3) 가`;
      const wrongs = [
        `(1) 다, (2) 나, (3) 가`,
        `(1) 나, (2) 가, (3) 다`,
        `(1) 가, (2) 다, (3) 나`,
        `(1) 가, (2) 나, (3) 다`,
        `(1) 다, (2) 가, (3) 나`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `$${a} \\times ${b} = ${prod}$일 때 (1), (2), (3)의 계산 결과를 찾아 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMatchCardsE159H',
          input: {
            left: [
              { label: '(1)', text: `${a} × ${b1}` },
              { label: '(2)', text: `${a} × ${b2}` },
              { label: '(3)', text: `${a} × ${b3}` }
            ],
            right: [
              { label: '가', text: v3 },
              { label: '나', text: v1 },
              { label: '다', text: v2 }
            ],
            colorL: R.pick(['초록', '파랑', '보라']),
            colorR: R.pick(['노랑', '분홍', '주황'])
          }
        },
        choices,
        answer,
        solution: `(1) $${a} \\times ${b1} = ${v1}$(나), (2) $${a} \\times ${b2} = ${v2}$(다), (3) $${a} \\times ${b3} = ${v3}$(가)이다.`
      };
    }
  });

  // 묶음 22 (문항 35, 36) - 4단계
  T.push({
    id: 'w53519',
    name: '물건 10개, 100개, 1000개의 무게 구하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const items = [
        { name: '빈 생수병', unit: '개', action: '옮기려고' },
        { name: '색도화지', unit: '장', action: '묶어 포장하려고' },
        { name: '플라스틱 컵', unit: '개', action: '상자에 담으려고' },
        { name: '종이봉투', unit: '장', action: '묶음으로 포장하려고' },
        { name: '고무지우개', unit: '개', action: '포장하려고' },
        { name: '건전지', unit: '개', action: '상자에 넣으려고' }
      ];
      const item = R.pick(items);
      let w = R.int(12, 98);
      if (w % 10 === 0) w += 3;

      const w1 = fmtDec(w / 1000, 3);
      const w10 = fmtDec(w / 100, 2);
      const w100 = fmtDec(w / 10, 1);
      const w1000 = String(w);
      const u = item.unit;

      const correct = `10${u}: ${w10} kg, 100${u}: ${w100} kg, 1000${u}: ${w1000} kg`;
      const wrongs = [
        `10${u}: ${w1} kg, 100${u}: ${w10} kg, 1000${u}: ${w100} kg`,
        `10${u}: ${w100} kg, 100${u}: ${w1000} kg, 1000${u}: ${w * 10} kg`,
        `10${u}: ${w10} kg, 100${u}: ${w1000} kg, 1000${u}: ${w100} kg`,
        `10${u}: ${w100} kg, 100${u}: ${w10} kg, 1000${u}: ${w1000} kg`,
        `10${u}: ${w10} kg, 100${u}: ${w100} kg, 1000${u}: ${w * 10} kg`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `어느 공장에서 ${item.name}${H.josa(item.name, '을를')} ${item.action} 합니다. ${item.name} 한 ${u}의 무게가 $${w1}\\text{ kg}$일 때, ${item.name} $10$${u}, $100$${u}, $1000$${u}의 무게는 각각 몇 $\\text{kg}$인지 차례로 구한 것을 고르세요.`,
        choices,
        answer,
        solution: `$${w1}$에 $10$, $100$, $1000$을 차례로 곱하면 $10$${u}${H.josa(u, '은는')} $${w10}\\text{ kg}$, $100$${u}${H.josa(u, '은는')} $${w100}\\text{ kg}$, $1000$${u}${H.josa(u, '은는')} $${w1000}\\text{ kg}$이다.`
      };
    }
  });

  // 묶음 23 (문항 37, 38) - 4단계
  T.push({
    id: 'w53520',
    name: '자연수의 곱셈식을 이용하여 곱해진 소수 구하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      let a = R.int(12, 89);
      if (a % 10 === 0) a += 3;
      let b = R.int(12, 89);
      if (b % 10 === 0) b += 7;
      if ((a * b) % 10 === 0) b += 1;
      const prod = a * b;

      const mode = R.pick([1, 2]);
      let s1, s2;
      if (mode === 1) {
        s1 = 100;
        s2 = 1000;
      } else {
        s1 = 10;
        s2 = 100;
      }

      const res1 = fmtDec(prod / s1, 3);
      const res2 = fmtDec(prod / s2, 3);
      const ans1 = fmtDec(b / s1, 3);
      const ans2 = fmtDec(a / s2, 3);

      const correct = `㉠ ${ans1}, ㉡ ${ans2}`;
      const wrongs = [
        `㉠ ${fmtDec(b / (s1 * 10), 4)}, ㉡ ${ans2}`,
        `㉠ ${ans1}, ㉡ ${fmtDec(a / (s2 / 10), 3)}`,
        `㉠ ${fmtDec(b / (s1 / 10), 3)}, ㉡ ${fmtDec(a / (s2 * 10), 4)}`,
        `㉠ ${ans2}, ㉡ ${ans1}`,
        `㉠ ${fmtDec(b / (s1 * 10), 4)}, ㉡ ${fmtDec(a / (s2 / 10), 3)}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `$${a} \\times ${b} = ${prod}$${H.josa(prod, '을를')} 이용하여 ㉠, ㉡에 알맞은 수를 각각 차례로 구한 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: [`${a} × [㉠] = ${res1}     [㉡] × ${b} = ${res2}`]
          }
        },
        choices,
        answer,
        solution: `$${res1}$${H.josa(res1, '은는')} $${prod}$의 $\\frac{1}{${s1}}$배이므로 ㉠은 $${b}$의 $\\frac{1}{${s1}}$배인 $${ans1}$이고, $${res2}$${H.josa(res2, '은는')} $${prod}$의 $\\frac{1}{${s2}}$배이므로 ㉡은 $${a}$의 $\\frac{1}{${s2}}$배인 $${ans2}$이다.`
      };
    }
  });

  // 묶음 24 (문항 39, 40) - 3단계
  T.push({
    id: 'w53521',
    name: '소수 두 자리 수끼리의 곱셈을 어림하여 알맞은 계산 결과 찾기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      let a = R.int(31, 94);
      if (a % 10 === 0) a += 3;
      let b = R.int(31, 94);
      if (b % 10 === 0) b += 7;
      const prod = a * b;

      const decA = fmtDec(a / 100, 2);
      const decB = fmtDec(b / 100, 2);

      const vCorrect = fmtDec(prod / 10000, 4);
      const vMid = fmtDec(prod / 1000, 4);
      const vBig = fmtDec(prod / 100, 4);

      const orderType = R.pick([1, 2]);
      let ga, na, da, correctLabel;
      if (orderType === 1) {
        ga = vBig; na = vMid; da = vCorrect;
        correctLabel = '다';
      } else {
        ga = vCorrect; na = vMid; da = vBig;
        correctLabel = '가';
      }

      const { choices, answer } = H.choices(R, correctLabel, [
        ...['가', '나', '다'].filter(x => x !== correctLabel),
        '가, 나',
        '나, 다',
        '가, 다'
      ]);

      return {
        question: `$${decA} \\times ${decB}$의 값을 어림해서 알맞은 계산 결과를 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`가. ${ga}     나. ${na}     다. ${da}`],
            align: 'center'
          }
        },
        choices,
        answer,
        solution: `$1$보다 작은 두 소수 $${decA}$${H.josa(decA, '과와')} $${decB}$의 곱은 $1$보다 작으므로 알맞은 계산 결과는 ${correctLabel}. $${vCorrect}$이다.`
      };
    }
  });

  // 묶음 26 (문항 45, 46) - 3단계
  T.push({
    id: 'w53522',
    name: '소수의 곱셈과 배 표현을 어림하여 기준수보다 큰 것 찾기',
    pages: [45, 46],
    level: 3,
    gen(R) {
      const aInt = R.int(3, 7);
      const bInt = R.int(2, 4);
      const target = aInt * bInt;
      const labels = ['가', '나', '다'];
      const ansIdx = R.int(0, 2);
      const useWordStyle = R.pick([true, false]);

      const formatItem = (a, b, idx) => {
        if (!useWordStyle || idx === 2) return `${a} × ${b}`;
        if (idx === 0) return `${a}의 ${b}배`;
        return `${a}의 ${b}배`;
      };

      const lines = [];
      let ansExpr = '';
      for (let i = 0; i < 3; i++) {
        let da, db;
        if (i === ansIdx) {
          da = roundDec(aInt + R.int(4, 9) / 10, 1);
          db = roundDec(bInt + R.int(1, 3) / 10, 1);
        } else if (i === (ansIdx + 1) % 3) {
          da = roundDec(aInt + R.int(1, 3) / 10, 1);
          db = roundDec(bInt - R.int(1, 2) / 10, 1);
          while (da * db >= target - 0.3) db = roundDec(db - 0.1, 1);
        } else {
          da = roundDec((aInt * bInt) - R.int(1, 2) / 10, 1);
          db = roundDec(0.8 + R.int(0, 1) / 10, 1);
          if (!useWordStyle) {
            da = roundDec(aInt - R.int(2, 4) / 10, 1);
            db = roundDec(bInt + R.int(1, 2) / 10, 1);
            while (da * db >= target - 0.3) da = roundDec(da - 0.1, 1);
          }
        }
        const txt = formatItem(da, db, i);
        if (i === ansIdx) ansExpr = txt;
        lines.push(`${labels[i]}. ${txt}`);
      }

      const correctLabel = labels[ansIdx];
      const { choices, answer } = H.choices(R, correctLabel, [
        ...labels.filter(x => x !== correctLabel),
        '가, 나',
        '나, 다',
        '가, 다'
      ]);

      return {
        question: `어림하여 계산 결과가 $${target}$보다 큰 것을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines,
            align: 'left'
          }
        },
        choices,
        answer,
        solution: `${correctLabel}(${ansExpr})를 어림하면 $${aInt} \\times ${bInt} = ${target}$보다 크다.`
      };
    }
  });

  // 묶음 28 (문항 48) - 3단계
  T.push({
    id: 'w53523',
    name: '(세 자리 자연수)×(소수 한 자리 수) 세로셈',
    pages: [48],
    level: 3,
    gen(R) {
      let a = R.int(121, 689);
      if (a % 10 === 0) a += 3;
      let b = R.int(12, 49);
      if (b % 10 === 0) b += 7;
      if ((a * b) % 10 === 0) b += 1;

      const decB = fmtDec(b / 10, 1);
      const ans = roundDec((a * b) / 10, 1);

      return {
        question: `계산해 보세요.`,
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: String(a),
            b: decB
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${a * b}$이므로 소수점 아래 첫째 자리까지 나타내면 $${a} \\times ${decB} = ${ans}$이다.`
      };
    }
  });

  // 묶음 29 (문항 49) - 3단계
  T.push({
    id: 'w53524',
    name: '<보기>와 같이 자릿값 격자에 맞추어 (자연수)×(소수 한 자리 수) 세로셈하기',
    pages: [49],
    level: 3,
    gen(R) {
      let a = R.int(3, 9);
      let b = R.int(2, 9);
      while (a * b < 12 || (a * b) % 10 === 0) {
        a = R.int(3, 9);
        b = R.int(2, 9);
      }
      const prod = a * b;
      const pTens = Math.floor(prod / 10);
      const pOnes = prod % 10;
      const decB = fmtDec(b / 10, 1);

      let exA = 3, exB = 5;
      if (a === 3 && b === 5) { exA = 4; exB = 3; }
      const exProd = exA * exB;
      const exTens = Math.floor(exProd / 10);
      const exOnes = exProd % 10;

      const correct = `㉠ ${a}, ㉡ 0, ㉢ ${b}, ㉣ ${pTens}, ㉤ ${pOnes}`;
      const wrongs = [
        `㉠ ${a}, ㉡ ${b}, ㉢ 0, ㉣ ${pTens}, ㉤ ${pOnes}`,
        `㉠ ${a}, ㉡ 0, ㉢ ${b}, ㉣ ${pOnes}, ㉤ ${pTens}`,
        `㉠ ${b}, ㉡ 0, ㉢ ${a}, ㉣ ${pTens}, ㉤ ${pOnes}`,
        `㉠ ${a}, ㉡ 0, ㉢ ${b}, ㉣ 0, ㉤ ${pTens}`,
        `㉠ ${a}, ㉡ 1, ㉢ ${b}, ㉣ ${pTens}, ㉤ ${pOnes}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `<보기>와 같이 세로셈으로 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceGridVertw535',
          input: {
            exExpr: `${exA} × 0.${exB}`,
            exRows: [
              ['', '', String(exA)],
              ['×', '0', String(exB)],
              ['', String(exTens), String(exOnes)]
            ],
            exDots: [[1, 1], [2, 1]],
            probExpr: `${a} × ${decB}`,
            probRows: [
              ['', '', '㉠'],
              ['×', '㉡', '㉢'],
              ['', '㉣', '㉤']
            ],
            probDots: [[1, 1], [2, 1]]
          }
        },
        choices,
        answer,
        solution: `$${a} \\times ${decB} = ${fmtDec(prod / 10, 1)}$이므로 ㉠은 $${a}$, ㉡은 $0$, ㉢은 $${b}$, ㉣은 $${pTens}$, ㉤은 $${pOnes}$이다.`
      };
    }
  });

  // 묶음 30 (문항 50, 51) - 3단계
  T.push({
    id: 'w53525',
    name: '0.5 또는 1과 가까운 소수의 곱을 어림하여 자연수와 비교하기',
    pages: [50, 51],
    level: 3,
    gen(R) {
      const k = R.int(2, 6);
      const nEven = 2 * k;
      const nOdd = 2 * k + 1;
      const labels = ['가', '나', '다'];
      const ansIdx = R.int(0, 2);

      // 정답: nOdd * (0.5 이상 소수) > k
      const dGreater = roundDec(0.5 + R.int(0, 4) / 100, 2);
      // 오답 1: nEven * (0.5 미만 소수) < k
      const dLessHalf = roundDec(0.45 + R.int(1, 4) / 100, 2);
      // 오답 2: k * (1 미만 소수) < k
      const dLessOne = roundDec(0.85 + R.int(1, 12) / 100, 2);

      const makeText = (n, d, style) => {
        if (style === 0) return `${n}의 ${d}`;
        if (style === 1) return `${n}의 ${d}배`;
        return `${n} × ${d}`;
      };

      const styles = R.shuffle([0, 1, 2]);
      const items = ['', '', ''];
      items[ansIdx] = makeText(nOdd, dGreater, styles[0]);
      items[(ansIdx + 1) % 3] = makeText(nEven, dLessHalf, styles[1]);
      items[(ansIdx + 2) % 3] = makeText(k, dLessOne, styles[2]);

      const lines = labels.map((lb, i) => `${lb}. ${items[i]}`);
      const correctLabel = labels[ansIdx];

      const { choices, answer } = H.choices(R, correctLabel, [
        ...labels.filter(x => x !== correctLabel),
        '가, 나',
        '나, 다',
        '가, 다'
      ]);

      return {
        question: `어림하여 계산 결과가 $${k}$보다 큰 것을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines,
            align: 'left'
          }
        },
        choices,
        answer,
        solution: `$${nOdd}$의 $0.5$배가 $${fmtDec(nOdd * 0.5, 1)}$이므로 ${correctLabel}(${items[ansIdx]})의 계산 결과는 $${k}$보다 크다.`
      };
    }
  });

  return {
    unit: 'w535',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const q = t.gen(H.rng(seed));
      // 선 잇기 금지: 짝 맞추기 카드 그림은 두 줄 목록 상자로 바꾼다(보기는 그대로 번호 고르기)
      if (q.figure && q.figure.tool === 'drawMatchCardsE159H') {
        const I = q.figure.input;
        q.figure = { tool: 'drawDivBoxE160H', input: { mode: 'box', align: 'center', lines: [I.left.map(x => x.label + ' ' + x.text).join('     '), I.right.map(x => '(' + x.label.replace(/[()]/g, '') + ') ' + x.text).join('     ')] } };
      }
      return H.norm(q);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w535',e)}}
