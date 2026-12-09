// ---- e507a
if(!CALLS['e507a']){CALLS['e507a']=1;try{
/**
 * drawArcMulBoxe507a(input) : 둥근 네모 두 개와 위쪽 곡선 화살표(타원 안 곱하는 수) 도식을 그린다.
 * 필드: { left: string, mult: string, right: string }
 * 예시: { left: '0.4', mult: '3', right: '□' }
 */
function drawArcMulBoxe507a(input) {
  const left = String(input.left ?? '');
  const mult = String(input.mult ?? '');
  const right = String(input.right ?? '');
  const W = 240, H = 132;
  const boxBox = (x, y, text) => {
    if (text === '□' || text === '㉠' || text === '㉡') {
      const lbl = text === '□' ? '' : `<text x="${x + 30}" y="${y + 37}" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${text}</text>`;
      return `<rect x="${x}" y="${y}" width="60" height="60" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="2.2"/>` + lbl;
    }
    return `<rect x="${x}" y="${y}" width="60" height="60" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>` +
      `<text x="${x + 30}" y="${y + 37}" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${text}</text>`;
  };
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">` +
    `<path d="M 65 58 Q 120 4 172 54" fill="none" stroke="#ED764B" stroke-width="3.2" stroke-linecap="round"/>` +
    `<polygon points="175,58 164,53 173,44" fill="#ED764B"/>` +
    `<ellipse cx="120" cy="27" rx="24" ry="15" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>` +
    `<text x="120" y="33" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${mult}</text>` +
    boxBox(35, 60, left) +
    boxBox(145, 60, right) +
    `</svg>`;
}

/**
 * drawArrowEqChaine507a(input) : 화살표(➔)로 이어진 곱셈 단계 식 상자를 그린다.
 * 필드: { steps: { text: string, blank?: string }[] }
 * 예시: { steps: [{ text: '16 × 2 = 32' }, { text: '1.6 × 2 = ', blank: '□' }] }
 */
function drawArrowEqChaine507a(input) {
  const steps = input.steps || [];
  const n = steps.length;
  const W = 336, rowH = 44, H = n * rowH + 20;
  let body = `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="12" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  for (let i = 0; i < n; i++) {
    const st = steps[i];
    const cy = 20 + i * rowH + 16;
    let x = 24;
    if (i > 0) {
      body += `<path d="M ${x} ${cy - 5} L ${x + 12} ${cy - 5} L ${x + 12} ${cy - 10} L ${x + 22} ${cy - 2} L ${x + 12} ${cy + 6} L ${x + 12} ${cy + 1} L ${x} ${cy + 1} Z" fill="#ED764B"/>`;
      x += 32;
    }
    const t = String(st.text || '');
    body += `<text x="${x}" y="${cy + 4}" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${t}</text>`;
    if (st.blank) {
      const bx = x + t.length * 10.5 + 6;
      const by = cy - 15;
      const lbl = st.blank === '□' ? '' : `<text x="${bx + 26}" y="${cy + 4}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${st.blank}</text>`;
      body += `<rect x="${bx}" y="${by}" width="52" height="30" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>` + lbl;
    }
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const NEW_TOOLS = {
  drawArcMulBoxe507a,
  drawArrowEqChaine507a
};

REGISTER((function (H) {
  const T = [];

  const fmtDec = (num, d) => {
    const s = (num / d).toFixed(d === 10 ? 1 : d === 100 ? 2 : 3);
    return Number(s);
  };

  // p.1: 자연수의 곱셈을 이용하여 (0.a) × b 계산하기
  T.push({
    id: 'e507a01',
    name: '자연수의 곱셈을 이용하여 (1보다 작은 소수)×(자연수) 계산하기',
    pages: [1],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const natProd = a * b;
      const ans = fmtDec(natProd, 10);
      const decA = `0.${a}`;
      return {
        question: '자연수의 곱셈을 이용하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: [
              `${a} × ${b} = ${natProd}`,
              `${decA} × ${b} = [□]`
            ]
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${natProd}$이고 곱하는 소수가 자연수의 $\\frac{1}{10}$배이므로 $${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // p.2, 4: (1보다 작은 소수)×(자연수) 가로셈
  T.push({
    id: 'e507a02',
    name: '(1보다 작은 소수)×(자연수) 계산하기',
    pages: [2, 4],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const ans = fmtDec(a * b, 10);
      const decA = `0.${a}`;
      const color = R.pick(['초록', '주황', '노랑', '파랑', '보라', '분홍']);
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.\n$${decA} \\times ${b} =$ □`,
        figure: {
          tool: 'drawDecDiagramE143H',
          input: {
            mode: 'flow',
            start: decA,
            op: `× ${b}`,
            blank: '□',
            color
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${a * b}$이므로 소수점을 찍으면 $${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // p.3: <보기>와 같이 (1보다 작은 소수)×(자연수)를 분수로 고쳐서 계산하기
  T.push({
    id: 'e507a03',
    name: '분수의 곱셈으로 (1보다 작은 소수)×(자연수) 계산하기',
    pages: [3],
    level: 2,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const prod = a * b;
      const ans = fmtDec(prod, 10);
      const decA = `0.${a}`;
      const correct = `${a}, ${prod}, ${ans}`;
      const wrongs = [
        `${a}, ${prod}, ${prod}`,
        `${b}, ${prod}, ${ans}`,
        `${a}, ${a + b}, ${fmtDec(a + b, 10)}`,
        `${a * 10}, ${prod}, ${ans}`,
        `${a}, ${prod + 10}, ${fmtDec(prod + 10, 10)}`,
        `${b}, ${a + b}, ${ans}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같이 소수를 분수로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecMulStepE189H',
          input: {
            mode: 'fracEq',
            example: [`0.5 × 7 = F(5,10) × 7 = F(5 × 7,10) = F(35,10) = 3.5`],
            lines: [`${decA} × ${b} = F([㉠],10) × ${b} = F([㉠] × ${b},10) = F([㉡],10) = [㉢]`],
            boxed: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${decA} = \\frac{${a}}{10}$이므로 ㉠은 $${a}$, ㉡은 $${a} \\times ${b} = ${prod}$, ㉢은 $\\frac{${prod}}{10} = ${ans}$이다.`
      };
    }
  });

  // p.5: 표에서 (1보다 작은 소수)와 (자연수)의 곱 구하기
  T.push({
    id: 'e507a04',
    name: '소수와 자연수의 곱 구하기 (1보다 작은 소수)',
    pages: [5],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 10);
      const ans = fmtDec(a * b, 10);
      const decA = `0.${a}`;
      const color = R.pick(['주황', '노랑', '초록', '파랑', '분홍', '보라']);
      return {
        question: '$' + decA + ' \\times ' + b + '$의 값을 구하여 □ 안에 쓰세요.',
        figure: {
          tool: 'drawDecMulFlowE189H',
          input: {
            mode: 'mulGrid',
            sub: 'pair',
            a: decA,
            b: String(b),
            blank: '□',
            color,
            rounded: true
          }
        },
        answer: ans,
        solution: `$${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // p.6: 화살표 도식의 빈 곳에 알맞은 수 써넣기
  T.push({
    id: 'e507a05',
    name: '화살표 그림을 보고 (1보다 작은 소수)×(자연수) 계산하기',
    pages: [6],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 8);
      const ans = fmtDec(a * b, 10);
      const decA = `0.${a}`;
      return {
        question: '$' + decA + ' \\times ' + b + '$의 값을 빈 곳에 쓰세요.',
        figure: {
          tool: 'drawArcMulBoxe507a',
          input: {
            left: decA,
            mult: String(b),
            right: '□'
          }
        },
        answer: ans,
        solution: `$${decA}$에 $${b}$${H.josa(b, '을를')} 곱하면 $${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // p.7 (1)~(4): 자연수의 곱셈을 이용하여 (소수 한 자리 수)×(자연수) 계산하기
  T.push({
    id: 'e507a06',
    name: '자연수의 곱셈을 이용하여 (소수 한 자리 수)×(자연수) 계산하기',
    pages: [7],
    level: 1,
    gen(R) {
      const tens = R.int(1, 9);
      const ones = R.int(1, 9);
      const natA = tens * 10 + ones;
      const b = R.int(2, 9);
      const natProd = natA * b;
      const decA = `${tens}.${ones}`;
      const ans = fmtDec(natProd, 10);
      return {
        question: '자연수의 곱셈을 이용하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawArrowEqChaine507a',
          input: {
            steps: [
              { text: `${natA} × ${b} = ${natProd}` },
              { text: `${decA} × ${b} = `, blank: '□' }
            ]
          }
        },
        answer: ans,
        solution: `$${natA} \\times ${b} = ${natProd}$이고 $${decA}$는 $${natA}$의 $\\frac{1}{10}$배이므로 $${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // p.7 (5)~(10): 자연수의 곱셈을 이용하여 (소수 두 자리 수)×(자연수) 계산하기
  T.push({
    id: 'e507a07',
    name: '자연수의 곱셈을 이용하여 (소수 두 자리 수)×(자연수) 계산하기',
    pages: [7],
    level: 2,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(1, 9);
      const u = R.int(1, 9);
      const natA = h * 100 + t * 10 + u;
      const b = R.int(2, 9);
      const natProd = natA * b;
      const decA = `${h}.${t}${u}`;
      const ans = fmtDec(natProd, 100);
      return {
        question: '자연수의 곱셈을 이용하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawArrowEqChaine507a',
          input: {
            steps: [
              { text: `${natA} × ${b} = ${natProd}` },
              { text: `${decA} × ${b} = `, blank: '□' }
            ]
          }
        },
        answer: ans,
        solution: `$${natA} \\times ${b} = ${natProd}$이고 $${decA}$는 $${natA}$의 $\\frac{1}{100}$배이므로 $${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // p.8, 10, 12 (1)~(10): (1보다 큰 소수 한 자리 수)×(자연수) 계산하기
  T.push({
    id: 'e507a08',
    name: '(1보다 큰 소수 한 자리 수)×(자연수) 계산하기',
    pages: [8, 10, 12],
    level: 1,
    gen(R) {
      const tens = R.int(1, 9);
      const ones = R.int(1, 9);
      const natA = tens * 10 + ones;
      const b = R.int(2, 9);
      const decA = `${tens}.${ones}`;
      const ans = fmtDec(natA * b, 10);
      const color = R.pick(['초록', '주황', '노랑', '파랑', '보라', '분홍']);
      return {
        question: `다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$${decA} \\times ${b} =$ □`,
        figure: {
          tool: 'drawDecFlowCalcE190H',
          input: {
            mode: 'flow',
            style: 'box',
            start: decA,
            steps: [{ op: `× ${b}`, out: '□' }],
            color
          }
        },
        answer: ans,
        solution: `$${natA} \\times ${b} = ${natA * b}$이므로 소수점을 찍으면 $${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // p.8, 10, 12 (11)~(14): (1보다 큰 소수 두 자리 수)×(자연수) 계산하기
  T.push({
    id: 'e507a09',
    name: '(1보다 큰 소수 두 자리 수)×(자연수) 계산하기',
    pages: [8, 10, 12],
    level: 2,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(0, 9);
      const u = R.int(1, 9);
      const natA = h * 100 + t * 10 + u;
      const b = R.int(2, 9);
      const decA = `${h}.${t}${u}`;
      const ans = fmtDec(natA * b, 100);
      const color = R.pick(['주황', '보라', '초록', '노랑', '파랑', '분홍']);
      return {
        question: `다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$${decA} \\times ${b} =$ □`,
        figure: {
          tool: 'drawDecFlowCalcE190H',
          input: {
            mode: 'flow',
            style: 'box',
            start: decA,
            steps: [{ op: `× ${b}`, out: '□' }],
            color
          }
        },
        answer: ans,
        solution: `$${natA} \\times ${b} = ${natA * b}$이고 소수 두 자리 수이므로 $${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // p.9 (1)~(12): <보기>와 같이 (1보다 큰 소수 한 자리 수)×(자연수)를 분수로 고쳐서 계산하기
  T.push({
    id: 'e507a10',
    name: '분수의 곱셈으로 (1보다 큰 소수 한 자리 수)×(자연수) 계산하기',
    pages: [9],
    level: 2,
    gen(R) {
      const tens = R.int(1, 9);
      const ones = R.int(1, 9);
      const natA = tens * 10 + ones;
      const b = R.int(2, 9);
      const prod = natA * b;
      const decA = `${tens}.${ones}`;
      const ans = fmtDec(prod, 10);
      const correct = `${natA}, ${prod}, ${ans}`;
      const wrongs = [
        `${natA}, ${prod}, ${fmtDec(prod, 100)}`,
        `${tens + ones}, ${prod}, ${ans}`,
        `${natA}, ${natA + b}, ${fmtDec(natA + b, 10)}`,
        `${natA}, ${prod + 10}, ${fmtDec(prod + 10, 10)}`,
        `${b}, ${prod}, ${ans}`,
        `${natA}, ${prod}, ${prod}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같이 소수를 분수로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecMulStepE189H',
          input: {
            mode: 'fracEq',
            example: [`1.2 × 4 = F(12,10) × 4 = F(12 × 4,10) = F(48,10) = 4.8`],
            lines: [`${decA} × ${b} = F([㉠],10) × ${b} = F([㉠] × ${b},10) = F([㉡],10) = [㉢]`],
            boxed: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${decA} = \\frac{${natA}}{10}$이므로 ㉠은 $${natA}$, ㉡은 $${natA} \\times ${b} = ${prod}$, ㉢은 $\\frac{${prod}}{10} = ${ans}$이다.`
      };
    }
  });

  // p.9 (13)~(14): <보기>와 같이 (1보다 큰 소수 두 자리 수)×(자연수)를 분수로 고쳐서 계산하기
  T.push({
    id: 'e507a11',
    name: '분수의 곱셈으로 (1보다 큰 소수 두 자리 수)×(자연수) 계산하기',
    pages: [9],
    level: 2,
    gen(R) {
      const h = R.int(1, 5);
      const t = R.int(0, 9);
      const u = R.int(2, 9);
      const natA = h * 100 + t * 10 + u;
      const b = R.int(2, 9);
      const prod = natA * b;
      const decA = `${h}.${t}${u}`;
      const ans = fmtDec(prod, 100);
      const correct = `${natA}, ${prod}, ${ans}`;
      const wrongs = [
        `${natA}, ${prod}, ${fmtDec(prod, 10)}`,
        `${h * 10 + u}, ${prod}, ${ans}`,
        `${natA}, ${prod + 100}, ${fmtDec(prod + 100, 100)}`,
        `${natA}, ${natA + b}, ${ans}`,
        `${b}, ${prod}, ${ans}`,
        `${natA}, ${prod}, ${prod}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같이 소수를 분수로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecMulStepE189H',
          input: {
            mode: 'fracEq',
            example: [`1.2 × 4 = F(12,10) × 4 = F(12 × 4,10) = F(48,10) = 4.8`],
            lines: [`${decA} × ${b} = F([㉠],100) × ${b} = F([㉠] × ${b},100) = F([㉡],100) = [㉢]`],
            boxed: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${decA} = \\frac{${natA}}{100}$이므로 ㉠은 $${natA}$, ㉡은 $${natA} \\times ${b} = ${prod}$, ㉢은 $\\frac{${prod}}{100} = ${ans}$이다.`
      };
    }
  });

  // p.11: 표에서 (1보다 큰 소수)와 (자연수)의 곱 구하기
  T.push({
    id: 'e507a12',
    name: '소수와 자연수의 곱 구하기 (1보다 큰 소수)',
    pages: [11],
    level: 2,
    gen(R) {
      const place = R.pick([1, 2, 2, 3]);
      let natA, decA, den;
      if (place === 1) {
        const h = R.int(1, 9), t = R.int(1, 9);
        natA = h * 10 + t;
        decA = `${h}.${t}`;
        den = 10;
      } else if (place === 2) {
        const h = R.int(1, 7), t = R.int(0, 9), u = R.int(2, 9);
        natA = h * 100 + t * 10 + u;
        decA = `${h}.${t}${u}`;
        den = 100;
      } else {
        const h = R.int(1, 3), t = R.int(0, 9), u = R.int(0, 9), k = R.int(2, 9);
        natA = h * 1000 + t * 100 + u * 10 + k;
        decA = `${h}.${t}${u}${k}`;
        den = 1000;
      }
      const b = R.int(3, 12);
      const ans = fmtDec(natA * b, den);
      const color = R.pick(['주황', '노랑', '초록', '파랑', '분홍', '보라']);
      return {
        question: '소수와 자연수의 곱을 구하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecMulFlowE189H',
          input: {
            mode: 'mulGrid',
            sub: 'pair',
            a: decA,
            b: String(b),
            blank: '□',
            color,
            rounded: true
          }
        },
        answer: ans,
        solution: `$${decA} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // p.13 (1)~(4): 자연수의 곱셈을 이용하여 (자연수)×(0.a) 계산하기
  T.push({
    id: 'e507a13',
    name: '자연수의 곱셈을 이용하여 (자연수)×(소수 한 자리 수) 계산하기',
    pages: [13],
    level: 1,
    gen(R) {
      const a = R.int(4, 29);
      const b = R.int(2, 9);
      const natProd = a * b;
      const decB = `0.${b}`;
      const ans = fmtDec(natProd, 10);
      const correct = `${natProd}, ${ans}`;
      const wrongs = [
        `${natProd}, ${fmtDec(natProd, 100)}`,
        `${natProd}, ${natProd}`,
        `${a + b}, ${fmtDec(a + b, 10)}`,
        `${natProd + a}, ${fmtDec(natProd + a, 10)}`,
        `${natProd - b}, ${ans}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '자연수의 곱셈을 이용하여 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawArrowEqChaine507a',
          input: {
            steps: [
              { text: `${a} × ${decB}` },
              { text: `${a} × ${b} = `, blank: '㉠' },
              { text: `${a} × ${decB} = `, blank: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = ${natProd}$이고 곱하는 수가 $\\frac{1}{10}$배이므로 ㉠은 $${natProd}$, ㉡은 $${ans}$이다.`
      };
    }
  });

  // p.13 (5)~(6): 자연수의 곱셈을 이용하여 (자연수)×(0.ab) 계산하기
  T.push({
    id: 'e507a14',
    name: '자연수의 곱셈을 이용하여 (자연수)×(소수 두 자리 수) 계산하기',
    pages: [13],
    level: 2,
    gen(R) {
      const a = R.int(11, 29);
      const t = R.int(1, 8);
      const u = R.int(2, 9);
      const b = t * 10 + u;
      const natProd = a * b;
      const decB = `0.${t}${u}`;
      const ans = fmtDec(natProd, 100);
      const correct = `${natProd}, ${ans}`;
      const wrongs = [
        `${natProd}, ${fmtDec(natProd, 10)}`,
        `${natProd}, ${natProd}`,
        `${natProd + 10}, ${fmtDec(natProd + 10, 100)}`,
        `${a * t}, ${ans}`,
        `${natProd - a}, ${fmtDec(natProd - a, 100)}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '자연수의 곱셈을 이용하여 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawArrowEqChaine507a',
          input: {
            steps: [
              { text: `${a} × ${decB}` },
              { text: `${a} × ${b} = `, blank: '㉠' },
              { text: `${a} × ${decB} = `, blank: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = ${natProd}$이고 곱하는 수가 $\\frac{1}{100}$배이므로 ㉠은 $${natProd}$, ㉡은 $${ans}$이다.`
      };
    }
  });

  // p.14: (자연수)×(1보다 작은 소수) 계산하기
  T.push({
    id: 'e507a15',
    name: '(자연수)×(1보다 작은 소수) 계산하기',
    pages: [14],
    level: 2,
    gen(R) {
      const twoPlaces = R.int(0, 1) === 1;
      let a, bNat, decB, den;
      if (!twoPlaces) {
        a = R.int(2, 30);
        bNat = R.int(2, 9);
        decB = `0.${bNat}`;
        den = 10;
      } else {
        a = R.int(9, 87);
        const t = R.int(0, 7);
        const u = R.int(2, 9);
        bNat = t * 10 + u;
        decB = `0.${t}${u}`;
        den = 100;
      }
      const ans = fmtDec(a * bNat, den);
      const color = R.pick(['초록', '주황', '노랑', '파랑', '보라', '분홍']);
      return {
        question: `다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$${a} \\times ${decB} =$ □`,
        figure: {
          tool: 'drawDecMulFlowE189H',
          input: {
            mode: 'flow',
            start: String(a),
            steps: [{ op: `× ${decB}`, val: '□' }],
            color,
            rounded: true
          }
        },
        answer: ans,
        solution: `$${a} \\times ${bNat} = ${a * bNat}$에서 곱하는 수가 $\\frac{1}{${den}}$배이므로 $${a} \\times ${decB} = ${ans}$이다.`
      };
    }
  });

  // 로컬 보정(입력·발문만): 풀이 줄 둘레 상자는 폭이 모자라 끄고, 그림에 있는 식 줄은 발문에서 뺌
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R), I = r.figure && r.figure.input; if (I && I.mode === 'fracEq') I.boxed = false; if (r.figure && /e507a(02|08|09|15)$/.test(t.id)) r.question = r.question.split(String.fromCharCode(10))[0]; return r; }; });
  return {
    unit: 'e507a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e507a',e)}}
