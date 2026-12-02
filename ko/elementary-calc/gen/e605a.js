// ---- e605a
if(!CALLS['e605a']){CALLS['e605a']=1;try{
/**
 * drawLongDivBoxe605a(input) : 소수 나눗셈 세로셈과 빈칸 상자를 그린다.
 * 필드:
 *  - divisor: 나누는 수 문자열 또는 '□', '㉠' (예: '0.4', '2.4', '□')
 *  - dividend: 나누어지는 수 토큰 배열 (예: ['2', '.', '8'], ['2', '8', '.', '㉠'])
 *  - q: 몫 토큰 배열 (예: ['[㉠]'], ['□', '2'], ['8'])
 *  - rows: 아래 계산 줄 배열 [{ tokens: 배열, colStart?: 정수, line?: 불리언, mergedBox?: 불리언 }]
 *    - tokens의 원소가 '[□]' 또는 '[㉠]' 이면 빈칸 상자로 그리고, mergedBox:true 이면 토큰 전체를 하나의 긴 빈칸 상자로 그린다.
 * 예시: { divisor: '0.4', dividend: ['2', '.', '8'], q: ['[㉠]'], rows: [{ tokens: ['[㉡]'], colStart: 0, line: true, mergedBox: true }, { tokens: ['0'], colStart: 2 }] }
 */
function drawLongDivBoxe605a(input) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const divisor = String(input.divisor || '');
  const dividend = input.dividend || [];
  const q = input.q || [];
  const rows = input.rows || [];

  const isBoxToken = (t) => /^\[.*\]$/.test(String(t)) || t === '□' || t === '㉠' || t === '㉡' || t === '㉢' || t === '㉣' || t === '㉤';
  const boxLabel = (t) => {
    const s = String(t);
    if (s.startsWith('[') && s.endsWith(']')) return s.slice(1, -1);
    return s;
  };

  // 각 열의 x 중심 좌표 계산 (소수점은 좁은 열로 처리)
  const colWidths = dividend.map((t) => (t === '.' ? 14 : 32));
  const divBox = isBoxToken(divisor);
  const divW = divBox ? 44 : Math.max(36, divisor.length * 14 + 10);
  const leftPad = 24;
  const bracketX = leftPad + divW + 8;
  const startX = bracketX + 12;

  const colX = [];
  let curX = startX;
  for (let i = 0; i < colWidths.length; i++) {
    colX.push(curX + colWidths[i] / 2);
    curX += colWidths[i];
  }
  const endX = curX + 8;
  const totalW = Math.min(340, Math.max(180, endX + 24));

  const rowH = 36;
  const qY = 28;
  const divY = 66;
  const totalH = divY + 20 + rows.length * rowH + 16;

  const out = [];
  out.push(`<svg viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" xmlns="http://www.w3.org/2000/svg">`);

  const drawBox = (cx, cy, w, h, label) => {
    const x = cx - w / 2;
    const y = cy - h / 2;
    out.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`);
    if (label && label !== ' ') {
      out.push(`<text x="${cx.toFixed(1)}" y="${(cy + 6).toFixed(1)}" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${esc(label)}</text>`);
    }
  };

  const drawText = (cx, cy, txt) => {
    out.push(`<text x="${cx.toFixed(1)}" y="${(cy + 6).toFixed(1)}" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">${esc(txt)}</text>`);
  };

  // 몫 (q): 오른쪽 정렬로 소수점 아닌 열에 배치하거나, colStart 지정 가능
  const nonDotCols = [];
  for (let i = 0; i < dividend.length; i++) {
    if (dividend[i] !== '.') nonDotCols.push(i);
  }
  const qOffset = Math.max(0, nonDotCols.length - q.length);
  for (let i = 0; i < q.length; i++) {
    const tok = q[i];
    if (tok === '' || tok === null) continue;
    const colIdx = nonDotCols[qOffset + i] !== undefined ? nonDotCols[qOffset + i] : dividend.length - 1;
    const cx = colX[colIdx];
    if (isBoxToken(tok)) {
      drawBox(cx, qY, 28, 28, boxLabel(tok));
    } else {
      drawText(cx, qY, tok);
    }
  }

  // 나눗셈 기호 (괄호와 윗선)
  const topLineY = divY - 20;
  const botCurveY = divY + 12;
  out.push(`<path d="M ${(bracketX - 4).toFixed(1)} ${topLineY} Q ${(bracketX + 5).toFixed(1)} ${((topLineY + botCurveY) / 2).toFixed(1)} ${(bracketX - 4).toFixed(1)} ${botCurveY}" fill="none" stroke="#1B3A5B" stroke-width="2"/>`);
  out.push(`<line x1="${(bracketX - 4).toFixed(1)}" y1="${topLineY}" x2="${endX.toFixed(1)}" y2="${topLineY}" stroke="#1B3A5B" stroke-width="2"/>`);

  // 나누는 수
  const divCx = leftPad + divW / 2;
  if (divBox) {
    drawBox(divCx, divY, 38, 28, boxLabel(divisor));
  } else {
    drawText(divCx, divY, divisor);
  }

  // 나누어지는 수
  for (let i = 0; i < dividend.length; i++) {
    const tok = dividend[i];
    const cx = colX[i];
    if (isBoxToken(tok)) {
      drawBox(cx, divY, 28, 28, boxLabel(tok));
    } else {
      drawText(cx, divY, tok);
    }
  }

  // 아래 계산 줄들
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    const ry = divY + (r + 1) * rowH;
    const tokens = row.tokens || [];
    const cStart = row.colStart !== undefined ? row.colStart : Math.max(0, nonDotCols.length - tokens.length);

    if (row.mergedBox) {
      const firstCol = nonDotCols[cStart] !== undefined ? nonDotCols[cStart] : 0;
      const lastCol = nonDotCols[Math.min(nonDotCols.length - 1, cStart + (row.span || nonDotCols.length) - 1)];
      const x1 = colX[firstCol] - 14;
      const x2 = colX[lastCol] + 14;
      const cx = (x1 + x2) / 2;
      drawBox(cx, ry, Math.max(36, x2 - x1), 28, boxLabel(tokens[0]));
    } else {
      for (let i = 0; i < tokens.length; i++) {
        const tok = tokens[i];
        if (tok === '' || tok === null) continue;
        const colIdx = row.rawCols ? cStart + i : (nonDotCols[cStart + i] !== undefined ? nonDotCols[cStart + i] : dividend.length - 1);
        const cx = colX[colIdx];
        if (isBoxToken(tok)) {
          drawBox(cx, ry, 28, 28, boxLabel(tok));
        } else {
          drawText(cx, ry, tok);
        }
      }
    }

    if (row.line) {
      const lineY = ry + 18;
      out.push(`<line x1="${(bracketX + 2).toFixed(1)}" y1="${lineY}" x2="${endX.toFixed(1)}" y2="${lineY}" stroke="#1B3A5B" stroke-width="1.8"/>`);
    }
  }

  out.push(`</svg>`);
  return out.join('');
}

const NEW_TOOLS = {
  drawLongDivBoxe605a: function (input) {
    return drawLongDivBoxe605a(input);
  }
};

REGISTER((function (H) {
  const T = [];

  // 1쪽 (1)~(4): (소수 한 자리 수)÷(소수 한 자리 수) 분수의 나눗셈으로 바꾸어 계산하기
  T.push({
    id: 'e605a01',
    name: '(소수 한 자리 수)÷(소수 한 자리 수)를 분수의 나눗셈으로 계산하기',
    pages: [1],
    level: 1,
    gen(R) {
      const bInt = R.int(2, 9);
      const q = R.int(2, 9);
      const aInt = bInt * q;
      const aStr = (aInt / 10).toFixed(1);
      const bStr = (bInt / 10).toFixed(1);

      const mode = R.int(1, 3);
      let num1, num2, natA, natB, res, correct, wrongs, qText;
      if (mode === 1) {
        // ㉠: 첫째 분자, ㉡: 몫
        num1 = '[㉠]';
        num2 = bInt;
        natA = aInt;
        natB = bInt;
        res = '[㉡]';
        correct = `${aInt}, ${q}`;
        wrongs = [
          `${aStr}, ${q}`,
          `${aInt}, ${q + 1}`,
          `${bInt}, ${q}`,
          `${aInt * 10}, ${q}`,
          `${aInt}, ${q > 2 ? q - 1 : q + 2}`
        ];
        qText = '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      } else if (mode === 2) {
        // ㉠: 둘째 분자, ㉡: 몫
        num1 = aInt;
        num2 = '[㉠]';
        natA = aInt;
        natB = bInt;
        res = '[㉡]';
        correct = `${bInt}, ${q}`;
        wrongs = [
          `${bStr}, ${q}`,
          `${bInt}, ${q + 1}`,
          `${aInt}, ${q}`,
          `${bInt * 10}, ${q}`,
          `${bInt}, ${q > 2 ? q - 1 : q + 2}`
        ];
        qText = '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      } else {
        // ㉠: 나누는 자연수, ㉡: 몫
        num1 = aInt;
        num2 = bInt;
        natA = aInt;
        natB = '[㉠]';
        res = '[㉡]';
        correct = `${bInt}, ${q}`;
        wrongs = [
          `${bStr}, ${q}`,
          `${aInt}, ${q}`,
          `${bInt}, ${q + 1}`,
          `${bInt * 10}, ${q}`,
          `${bInt}, ${q > 2 ? q - 1 : q + 2}`
        ];
        qText = '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      }

      const figure = {
        tool: 'drawDecDivBoxE215H',
        input: {
          mode: 'fracConvert',
          lhs: `${aStr} ÷ ${bStr}`,
          num1,
          den1: 10,
          num2,
          den2: 10,
          a: natA,
          b: natB,
          res
        }
      };

      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${aStr} \\div ${bStr} = \\frac{${aInt}}{10} \\div \\frac{${bInt}}{10} = ${aInt} \\div ${bInt} = ${q}$이다.`;
      return { question: qText, figure, choices, answer, solution };
    }
  });

  // 1쪽 (5)~(7): (소수 한 자리 수)÷(소수 한 자리 수) 세로셈 빈칸 채우기
  T.push({
    id: 'e605a02',
    name: '(소수 한 자리 수)÷(소수 한 자리 수) 세로셈 빈칸 채우기',
    pages: [1],
    level: 1,
    gen(R) {
      const bInt = R.int(3, 9);
      const q = R.int(3, 9);
      const aInt = bInt * q;
      if (aInt < 12) return this.gen(R);
      const aStr = (aInt / 10).toFixed(1);
      const bStr = (bInt / 10).toFixed(1);

      const figure = {
        tool: 'drawLongDivBoxe605a',
        input: {
          divisor: bStr,
          dividend: [String(Math.floor(aInt / 10)), '.', String(aInt % 10)],
          q: ['[㉠]'],
          rows: [
            { tokens: ['[㉡]'], colStart: 0, span: 2, mergedBox: true, line: true },
            { tokens: ['0'], colStart: 1 }
          ]
        }
      };

      const correct = `${q}, ${aInt}`;
      const wrongs = [
        `${q}, ${aStr}`,
        `${q + 1}, ${aInt}`,
        `${q}, ${bInt * (q + 1)}`,
        `${q > 2 ? q - 1 : q + 2}, ${aInt}`,
        `${q * 10}, ${aInt}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '세로셈을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = `$${aStr}$과 $${bStr}$의 소수점을 오른쪽으로 한 자리씩 옮겨서 계산하면 몫 ㉠은 $${q}$이고, $${bInt} \\times ${q} = ${aInt}$이므로 ㉡은 $${aInt}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 2쪽 (1)~(12), 3쪽 (1)~(12): (소수 한 자리 수)÷(소수 한 자리 수) 세로셈
  T.push({
    id: 'e605a03',
    name: '(소수 한 자리 수)÷(소수 한 자리 수) 세로셈',
    pages: [2, 3],
    level: 2,
    gen(R) {
      const subType = R.int(1, 3);
      let bInt, q;
      if (subType === 1) {
        // 0.x ÷ 0.y = 한 자리 자연수
        bInt = R.int(3, 9);
        q = R.int(2, 9);
        if (bInt * q < 12) q = Math.ceil(12 / bInt);
      } else if (subType === 2) {
        // xx.x ÷ 0.y = 두 자리 자연수
        bInt = R.int(3, 9);
        q = R.int(12, 28);
      } else {
        // xx.x ÷ x.y = 자연수
        bInt = R.int(12, 43);
        if (bInt % 10 === 0) bInt += 3;
        q = R.int(3, 23);
      }
      const aInt = bInt * q;
      const aStr = (aInt / 10).toFixed(1);
      const bStr = (bInt / 10).toFixed(1);

      const figure = {
        tool: 'drawDecLongDivE215H',
        input: {
          mode: 'simple',
          d: bStr,
          dividend: aStr
        }
      };

      const question = '다음을 계산하세요.';
      const answer = q;
      const solution = `나누는 수와 나누어지는 수의 소수점을 오른쪽으로 한 자리씩 옮겨서 계산하면 $${aStr} \\div ${bStr} = ${aInt} \\div ${bInt} = ${q}$이다.`;
      return { question, figure, answer, solution };
    }
  });

  // 2쪽 (13)~(15), 3쪽 (13)~(15): (소수 한 자리 수)÷(소수 한 자리 수) 세로셈의 빈칸 찾기
  T.push({
    id: 'e605a04',
    name: '(소수 한 자리 수)÷(소수 한 자리 수) 세로셈에서 빈칸에 알맞은 수 구하기',
    pages: [2, 3],
    level: 2,
    gen(R) {
      const form = R.int(1, 3);
      if (form === 1) {
        // (13)번 형태: 0.b ) a1.㉠, 몫 q, 아래 a1 ㉡, 나머지 0
        const bInt = R.int(4, 9);
        const q = R.int(4, 9);
        const aInt = bInt * q;
        if (aInt < 20) return this.gen(R);
        const a1 = Math.floor(aInt / 10);
        const a2 = aInt % 10;
        const bStr = (bInt / 10).toFixed(1);

        const figure = {
          tool: 'drawLongDivBoxe605a',
          input: {
            divisor: bStr,
            dividend: [String(a1), '.', '□'],
            q: [String(q)],
            rows: [
              { tokens: [String(a1), '□'], colStart: 0, line: true },
              { tokens: ['0'], colStart: 1 }
            ]
          }
        };

        const question = '세로셈에서 두 □ 안에 공통으로 들어갈 알맞은 수를 쓰세요.';
        const answer = a2;
        const solution = `$${bInt} \\times ${q} = ${aInt}$이므로 □ 안에 들어갈 알맞은 수는 $${a2}$이다.`;
        return { question, figure, answer, solution };
      } else if (form === 2) {
        // (15)번 형태: □ ) a.b, 몫 q (단답)
        let bInt = R.int(12, 29);
        if (bInt % 10 === 0) bInt += 3;
        const q = R.int(3, 7);
        const aInt = bInt * q;
        const aStr = (aInt / 10).toFixed(1);
        const bVal = Number((bInt / 10).toFixed(1));
        const aDigits = String(aInt).split('');

        const figure = {
          tool: 'drawLongDivBoxe605a',
          input: {
            divisor: '□',
            dividend: aStr.split(''),
            q: [String(q)],
            rows: [
              { tokens: aDigits, colStart: 0, line: true },
              { tokens: ['0'], colStart: aDigits.length - 1 }
            ]
          }
        };

        const question = '세로셈에서 □ 안에 알맞은 수를 쓰세요.';
        const answer = bVal;
        const solution = `$${aStr} \\div \\text{□} = ${q}$이므로 $\\text{□} = ${aStr} \\div ${q} = ${bVal}$이다.`;
        return { question, figure, answer, solution };
      } else {
        // (14)번 형태: 2자리 몫 세로셈의 빈칸 (㉠, ㉡, ㉢)
        let bInt = R.int(12, 26);
        if (bInt % 10 === 0) bInt += 2;
        const q2 = R.int(2, 6);
        const q = 10 + q2;
        const aInt = bInt * q;
        if (aInt < 100 || aInt >= 1000) return this.gen(R);
        const rem1 = aInt - bInt * 10;
        if (rem1 < 10 || rem1 >= 100) return this.gen(R);

        const aDigits = String(aInt).split('');
        const bDigits = String(bInt).split('');
        const remDigits = String(rem1).split('');
        const bStr = (bInt / 10).toFixed(1);

        const figure = {
          tool: 'drawLongDivBoxe605a',
          input: {
            divisor: bStr,
            dividend: [aDigits[0], aDigits[1], '.', '㉡'],
            q: ['㉠', String(q2)],
            rows: [
              { tokens: bDigits, colStart: 0, line: true },
              { tokens: [remDigits[0], '㉢'], colStart: 1 },
              { tokens: [remDigits[0], remDigits[1]], colStart: 1, line: true },
              { tokens: ['0'], colStart: 2 }
            ]
          }
        };

        const correct = `1, ${aDigits[2]}, ${remDigits[1]}`;
        const wrongs = [
          `1, ${remDigits[1]}, ${aDigits[2]}`,
          `2, ${aDigits[2]}, ${remDigits[1]}`,
          `1, ${(Number(aDigits[2]) + 2) % 10}, ${remDigits[1]}`,
          `1, ${aDigits[2]}, ${(Number(remDigits[1]) + 2) % 10}`,
          `10, ${aDigits[2]}, ${remDigits[1]}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const question = '세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        const solution = `몫의 십의 자리 ㉠은 $1$이고, $${bInt} \\times ${q2} = ${rem1}$이므로 ㉢은 $${remDigits[1]}$, $${bInt * 10} + ${rem1} = ${aInt}$이므로 ㉡은 $${aDigits[2]}$이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  // 4쪽 (1)~(12): (소수 한 자리 수)÷(소수 한 자리 수) 화살표 연산
  T.push({
    id: 'e605a05',
    name: '(소수 한 자리 수)÷(소수 한 자리 수) 화살표 연산',
    pages: [4],
    level: 1,
    gen(R) {
      const subType = R.int(1, 2);
      let bInt, q;
      if (subType === 1) {
        bInt = R.int(3, 9);
        q = R.int(4, 33);
      } else {
        bInt = R.int(12, 45);
        if (bInt % 10 === 0) bInt += 4;
        q = R.int(5, 19);
      }
      const aInt = bInt * q;
      const aStr = (aInt / 10).toFixed(1);
      const bStr = (bInt / 10).toFixed(1);
      const color = R.pick(['초록', '주황', '파랑']);

      const figure = {
        tool: 'drawDecFlowLineE215H',
        input: {
          mode: 'arcFlow',
          start: aStr,
          op: `÷ ${bStr}`,
          out: '□',
          color
        }
      };

      const question = '그림을 보고 □ 안에 알맞은 수를 쓰세요.';
      const answer = q;
      const solution = `$${aStr} \\div ${bStr} = ${aInt} \\div ${bInt} = ${q}$이다.`;
      return { question, figure, answer, solution };
    }
  });

  // 5쪽 (1)~(3): (소수 두 자리 수)÷(소수 두 자리 수) 분수의 나눗셈으로 바꾸어 계산하기
  T.push({
    id: 'e605a06',
    name: '(소수 두 자리 수)÷(소수 두 자리 수)를 분수의 나눗셈으로 계산하기',
    pages: [5],
    level: 1,
    gen(R) {
      let bInt = R.int(15, 95);
      if (bInt % 10 === 0) bInt += 2;
      const q = R.int(3, 21);
      const aInt = bInt * q;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);

      const mode = R.int(1, 3);
      let num1, num2, natA, natB, res, correct, wrongs;
      if (mode === 1) {
        num1 = '[㉠]';
        num2 = bInt;
        natA = aInt;
        natB = bInt;
        res = '[㉡]';
        correct = `${aInt}, ${q}`;
        wrongs = [
          `${aStr}, ${q}`,
          `${aInt}, ${q + 1}`,
          `${bInt}, ${q}`,
          `${aInt * 10}, ${q}`,
          `${aInt}, ${q > 2 ? q - 1 : q + 2}`
        ];
      } else if (mode === 2) {
        num1 = aInt;
        num2 = '[㉠]';
        natA = aInt;
        natB = bInt;
        res = '[㉡]';
        correct = `${bInt}, ${q}`;
        wrongs = [
          `${bStr}, ${q}`,
          `${bInt}, ${q + 1}`,
          `${aInt}, ${q}`,
          `${bInt * 10}, ${q}`,
          `${bInt}, ${q > 2 ? q - 1 : q + 2}`
        ];
      } else {
        num1 = aInt;
        num2 = bInt;
        natA = '[㉠]';
        natB = bInt;
        res = '[㉡]';
        correct = `${aInt}, ${q}`;
        wrongs = [
          `${aStr}, ${q}`,
          `${bInt}, ${q}`,
          `${aInt}, ${q + 1}`,
          `${aInt * 10}, ${q}`,
          `${aInt}, ${q > 2 ? q - 1 : q + 2}`
        ];
      }

      const figure = {
        tool: 'drawDecDivBoxE215H',
        input: {
          mode: 'fracConvert',
          lhs: `${aStr} ÷ ${bStr}`,
          num1,
          den1: 100,
          num2,
          den2: 100,
          a: natA,
          b: natB,
          res
        }
      };

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = `$${aStr} \\div ${bStr} = \\frac{${aInt}}{100} \\div \\frac{${bInt}}{100} = ${aInt} \\div ${bInt} = ${q}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 5쪽 (4)~(6): (소수 두 자리 수)÷(소수 두 자리 수) 세로셈 빈칸 채우기
  T.push({
    id: 'e605a07',
    name: '(소수 두 자리 수)÷(소수 두 자리 수) 세로셈 빈칸 채우기',
    pages: [5],
    level: 1,
    gen(R) {
      let bInt = R.int(32, 145);
      if (bInt % 10 === 0) bInt += 3;
      const q = R.int(3, 9);
      const aInt = bInt * q;
      if (aInt < 100 || aInt >= 1000) return this.gen(R);
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);

      const figure = {
        tool: 'drawLongDivBoxe605a',
        input: {
          divisor: bStr,
          dividend: aStr.split(''),
          q: ['[㉠]'],
          rows: [
            { tokens: ['[㉡]'], colStart: 0, span: 3, mergedBox: true, line: true },
            { tokens: ['0'], colStart: 2 }
          ]
        }
      };

      const correct = `${q}, ${aInt}`;
      const wrongs = [
        `${q}, ${aStr}`,
        `${q + 1}, ${aInt}`,
        `${q}, ${bInt * (q + 1)}`,
        `${q > 2 ? q - 1 : q + 2}, ${aInt}`,
        `${q * 10}, ${aInt}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '세로셈을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = `$${aStr}$과 $${bStr}$의 소수점을 오른쪽으로 두 자리씩 옮겨서 계산하면 몫 ㉠은 $${q}$이고, $${bInt} \\times ${q} = ${aInt}$이므로 ㉡은 $${aInt}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 6쪽 (1)~(12), 7쪽 (1)~(12): (소수 두 자리 수)÷(소수 두 자리 수) 세로셈
  T.push({
    id: 'e605a08',
    name: '(소수 두 자리 수)÷(소수 두 자리 수) 세로셈',
    pages: [6, 7],
    level: 2,
    gen(R) {
      const subType = R.int(1, 3);
      let bInt, q;
      if (subType === 1) {
        bInt = R.int(12, 97);
        if (bInt % 10 === 0) bInt += 3;
        q = R.int(3, 9);
      } else if (subType === 2) {
        bInt = R.int(12, 65);
        if (bInt % 10 === 0) bInt += 4;
        q = R.int(12, 41);
      } else {
        bInt = R.int(108, 574);
        if (bInt % 10 === 0) bInt += 6;
        q = R.int(3, 27);
      }
      const aInt = bInt * q;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);

      const figure = {
        tool: 'drawDecLongDivE218H',
        input: {
          mode: 'simple',
          d: bStr,
          dividend: aStr
        }
      };

      const question = '다음을 계산하세요.';
      const answer = q;
      const solution = `나누는 수와 나누어지는 수의 소수점을 오른쪽으로 두 자리씩 옮겨서 계산하면 $${aStr} \\div ${bStr} = ${aInt} \\div ${bInt} = ${q}$이다.`;
      return { question, figure, answer, solution };
    }
  });

  // 8쪽 (1)~(12): (소수 두 자리 수)÷(소수 두 자리 수) 화살표 연산
  T.push({
    id: 'e605a09',
    name: '(소수 두 자리 수)÷(소수 두 자리 수) 화살표 연산',
    pages: [8],
    level: 2,
    gen(R) {
      const subType = R.int(1, 2);
      let bInt, q;
      if (subType === 1) {
        bInt = R.int(8, 66);
        if (bInt % 10 === 0) bInt += 2;
        q = R.int(6, 32);
      } else {
        bInt = R.int(124, 1536);
        if (bInt % 10 === 0) bInt += 7;
        q = R.int(3, 27);
      }
      const aInt = bInt * q;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const color = R.pick(['초록', '주황', '파랑']);

      const figure = {
        tool: 'drawDecFlowE218H',
        input: {
          mode: 'arc',
          nodes: [aStr, '□'],
          ops: [`÷ ${bStr}`],
          color
        }
      };

      const question = '그림을 보고 □ 안에 알맞은 수를 쓰세요.';
      const answer = q;
      const solution = `$${aStr} \\div ${bStr} = ${aInt} \\div ${bInt} = ${q}$이다.`;
      return { question, figure, answer, solution };
    }
  });

  // 9쪽 (1)~(6): 자연수의 나눗셈을 이용하여 자릿수가 다른 두 소수의 나눗셈 계산하기
  T.push({
    id: 'e605a10',
    name: '자연수의 나눗셈을 이용하여 자릿수가 다른 두 소수의 나눗셈 계산하기',
    pages: [9],
    level: 2,
    gen(R) {
      const caseType = R.int(1, 2);
      let aStr, bStr, scale, natA, natB, qVal;
      if (caseType === 1) {
        // 9쪽 (1)번 형태: (자연수) ÷ (소수 한 자리 수) -> 10배
        const bHalf = R.int(3, 15);
        const bInt = bHalf * 2 + 1; // 홀수 (예: 15, 25, 35, 45)
        const q = R.int(2, 8) * 2; // 짝수 몫 -> aInt가 10의 배수
        const aInt = bInt * q;
        if (aInt % 10 !== 0) return this.gen(R);
        aStr = String(aInt / 10);
        bStr = (bInt / 10).toFixed(1);
        scale = 10;
        natA = aInt;
        natB = bInt;
        qVal = q;
      } else {
        // 9쪽 (2)~(6)번 형태: (소수 두 자리 수) ÷ (소수 한 자리 수), 몫이 소수 한 자리 수 -> 100배
        let bInt = R.int(6, 36);
        if (bInt % 10 === 0) bInt += 4;
        let qInt = R.int(12, 68);
        if (qInt % 10 === 0) qInt += 2;
        const aInt = bInt * qInt;
        aStr = (aInt / 100).toFixed(2);
        bStr = (bInt / 10).toFixed(1);
        scale = 100;
        natA = aInt;
        natB = bInt * 10;
        qVal = Number((qInt / 10).toFixed(1));
      }

      const figure = {
        tool: 'drawDecDivBoxE215H',
        input: {
          mode: 'scaleFlow',
          a: aStr,
          b: bStr,
          finalRes: '[㉡]',
          scaleA: '[㉠]배',
          scaleB: '[㉠]배',
          natA,
          natB,
          natRes: '[㉡]'
        }
      };

      const correct = `${scale}, ${qVal}`;
      const otherScale = scale === 10 ? 100 : 10;
      const wrongs = [
        `${otherScale}, ${qVal}`,
        `${scale}, ${Number((qVal * 10).toFixed(1))}`,
        `${scale}, ${Number((qVal + 1).toFixed(1))}`,
        `${otherScale}, ${Number((qVal * 10).toFixed(1))}`,
        `${scale}, ${Number((qVal > 1.5 ? qVal - 1 : qVal + 2).toFixed(1))}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = `$${aStr}$과 $${bStr}$을 각각 $${scale}$배 하면 $${natA} \\div ${natB} = ${qVal}$이므로 ㉠은 $${scale}$, ㉡은 $${qVal}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 10쪽 (1)~(12), 11쪽 (1)~(12), 13쪽 (1)~(12): (소수 두 자리 수)÷(소수 한 자리 수) 세로셈
  T.push({
    id: 'e605a11',
    name: '(소수 두 자리 수)÷(소수 한 자리 수) 세로셈',
    pages: [10, 11, 13],
    level: 2,
    gen(R) {
      const subType = R.int(1, 3);
      let bInt, qInt;
      if (subType === 1) {
        bInt = R.int(4, 9);
        qInt = R.int(14, 96);
        if (qInt % 10 === 0) qInt += 3;
      } else if (subType === 2) {
        bInt = R.int(12, 94);
        if (bInt % 10 === 0) bInt += 3;
        qInt = R.int(13, 93);
        if (qInt % 10 === 0) qInt += 4;
      } else {
        bInt = R.int(125, 502);
        if (bInt % 10 === 0) bInt += 5;
        qInt = R.int(11, 58);
        if (qInt % 10 === 0) qInt += 2;
      }
      const aInt = bInt * qInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 10).toFixed(1);
      const qVal = Number((qInt / 10).toFixed(1));

      const figure = {
        tool: 'drawDecLongDivE218H',
        input: {
          mode: 'simple',
          d: bStr,
          dividend: aStr
        }
      };

      const question = '다음을 계산하세요.';
      const answer = qVal;
      const solution = `나누는 수와 나누어지는 수의 소수점을 오른쪽으로 한 자리씩 옮겨서 계산하면 $${aStr} \\div ${bStr} = ${(aInt / 10).toFixed(1)} \\div ${bInt} = ${qVal}$이다.`;
      return { question, figure, answer, solution };
    }
  });

  // 12쪽 (1)~(12): (소수 두 자리 수)÷(소수 한 자리 수) 화살표 연산
  T.push({
    id: 'e605a12',
    name: '(소수 두 자리 수)÷(소수 한 자리 수) 화살표 연산',
    pages: [12],
    level: 2,
    gen(R) {
      const subType = R.int(1, 2);
      let bInt, qInt;
      if (subType === 1) {
        bInt = R.int(9, 94);
        if (bInt % 10 === 0) bInt += 2;
        qInt = R.int(17, 83);
        if (qInt % 10 === 0) qInt += 4;
      } else {
        bInt = R.int(112, 423);
        if (bInt % 10 === 0) bInt += 3;
        qInt = R.int(24, 72);
        if (qInt % 10 === 0) qInt += 6;
      }
      const aInt = bInt * qInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 10).toFixed(1);
      const qVal = Number((qInt / 10).toFixed(1));
      const color = R.pick(['초록', '주황', '파랑']);

      const figure = {
        tool: 'drawDecFlowE218H',
        input: {
          mode: 'arc',
          nodes: [aStr, '□'],
          ops: [`÷ ${bStr}`],
          color
        }
      };

      const question = '그림을 보고 □ 안에 알맞은 수를 쓰세요.';
      const answer = qVal;
      const solution = `$${aStr} \\div ${bStr} = ${(aInt / 10).toFixed(1)} \\div ${bInt} = ${qVal}$이다.`;
      return { question, figure, answer, solution };
    }
  });

  // 14쪽 (1)~(12): 큰 수를 작은 수로 나누기
  T.push({
    id: 'e605a13',
    name: '두 소수 중 큰 수를 작은 수로 나누기',
    pages: [14],
    level: 2,
    gen(R) {
      const subType = R.int(1, 2);
      let bInt, qInt;
      if (subType === 1) {
        bInt = R.int(7, 93);
        if (bInt % 10 === 0) bInt += 3;
        qInt = R.int(23, 71);
        if (qInt % 10 === 0) qInt += 4;
      } else {
        bInt = R.int(114, 258);
        if (bInt % 10 === 0) bInt += 4;
        qInt = R.int(22, 126);
        if (qInt % 10 === 0) qInt += 6;
      }
      const aInt = bInt * qInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 10).toFixed(1);
      const qVal = Number((qInt / 10).toFixed(1));

      const swap = R.int(0, 1) === 1;
      const left = swap ? bStr : aStr;
      const right = swap ? aStr : bStr;
      const color = R.pick(['초록', '주황', '파랑']);

      const figure = {
        tool: 'drawDecDivBoxE215H',
        input: {
          mode: 'pairTable',
          left,
          right,
          bottom: '□',
          color
        }
      };

      const question = '큰 수를 작은 수로 나누어 □ 안에 알맞은 몫을 쓰세요.';
      const answer = qVal;
      const solution = `$${aStr} > ${bStr}$이므로 큰 수를 작은 수로 나누면 $${aStr} \\div ${bStr} = ${qVal}$이다.`;
      return { question, figure, answer, solution };
    }
  });

  return {
    unit: 'e605a',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e605a',e)}}
