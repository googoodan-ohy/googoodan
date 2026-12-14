// ---- w504
if(!CALLS['w504']){CALLS['w504']=1;try{
/**
 * drawStepLinew504(input) : 등식 풀이 과정의 각 줄 오른쪽에 점선과 번호(①~④)를 붙인 상자를 그린다.
 * - input: { expr: string, steps: { text: string, label: string }[] }
 * - 예시: { expr: "13 + 42 ÷ 3 × 2 − 8", steps: [{ text: "= 13 + 14 × 2 − 8", label: "①" }, ...] }
 */
function drawStepLinew504(input) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const steps = input.steps || [];
  const W = 320, rowH = 30, padY = 20;
  const H = padY * 2 + (steps.length + 1) * rowH;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  out += `<text x="26" y="${padY + 20}" font-family="sans-serif" font-size="16" fill="#1B3A5B" font-weight="bold">${esc(input.expr)}</text>`;
  for (let i = 0; i < steps.length; i++) {
    const y = padY + 20 + (i + 1) * rowH;
    out += `<text x="26" y="${y}" font-family="sans-serif" font-size="16" fill="#1B3A5B">${esc(steps[i].text)}</text>`;
    out += `<line x1="215" y1="${y - 5}" x2="262" y2="${y - 5}" stroke="#ED764B" stroke-width="2" stroke-dasharray="3,3"/>`;
    out += `<text x="272" y="${y}" font-family="sans-serif" font-size="16" fill="#E2553A" font-weight="bold">${esc(steps[i].label)}</text>`;
  }
  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawStepLinew504: drawStepLinew504
};

function fixQ(id, q) {
  const R = H.rng((q.question.length * 131 + JSON.stringify(q.figure || '').split('').reduce((x, c) => (x * 31 + c.charCodeAt(0)) % 1000003, 7)) % 1000003 + 1);
  if (id === 'w50408') {
    const m = q.figure.input.expr.match(/^(\d+) ÷ (\d+) \+ (\d+) − (\d+)$/);
    const a = +m[1], b = +m[2], c = +m[3], d = +m[4], k = R.int(0, 2);
    q.figure.input.expr = [`${a} ÷ ${b} + ${c} − ${d}`, `${c} + ${a} ÷ ${b} − ${d}`, `${c} − ${d} + ${a} ÷ ${b}`][k];
    const right = ['①', '②', '③'][k];
    q.choices = ['①', '②', '③', '①, ②', '②, ③'];
    q.answer = k + 1;
    q.solution = `나눗셈이 덧셈, 뺄셈보다 먼저이므로 ${right}($${a} \\div ${b}$)을 가장 먼저 계산한다.`;
    return q;
  }
  if (id === 'w50428' && R.int(0, 2) === 0) {
    const b = R.int(3, 7), c = R.int(3, 8), e = R.int(2, 9), d = e + R.int(3, 12), a = b * c + R.int(8, 45);
    q.figure.input.expr = `${a} − ${b} × ${c} + ( ${d} − ${e} )`;
    q.figure.input.ops = [{ idx: 1, label: '가' }, { idx: 3, label: '나' }, { idx: 5, label: '다' }, { idx: 8, label: '라' }];
    q.choices = ['가', '나', '다', '라', '가, 라'];
    q.answer = 4;
    q.solution = `괄호가 있는 식에서는 괄호 안을 가장 먼저 계산해야 하므로 라($${d} - ${e}$)를 가장 먼저 계산한다.`;
    return q;
  }
  if (id === 'w50414' && R.int(0, 2) === 0) {
    const c = R.int(3, 6), k = R.int(11, 18), b = c * k, a = R.int(11, 25), d = R.int(2, 4), e = R.int(5, 15);
    const p = k * d, s = a + p, last = s - e, wrong = last + R.pick([10, 2, -2]);
    q.figure.input = { expr: `${a} + ${b} ÷ ${c} × ${d} − ${e}`, steps: [
      { text: `= ${a} + ${k} × ${d} − ${e}`, label: '①' }, { text: `= ${a} + ${p} − ${e}`, label: '②' },
      { text: `= ${s} − ${e}`, label: '③' }, { text: `= ${wrong}`, label: '④' }] };
    q.choices = ['①', '②', '③', '④', '없음'];
    q.answer = 4;
    q.solution = `③까지는 바르게 계산했지만 $${s} - ${e} = ${last}$이므로 가장 처음으로 잘못된 곳은 ④이다.`;
    return q;
  }
  if (id !== 'w50414' && id !== 'w50418') return q;
  const right = q.choices[q.answer - 1];
  const list = id === 'w50414' ? ['①', '②', '③', '④', '없음'] : ['가', '나', '가, 나', '없음', '알 수 없음'];
  q.choices = list; q.answer = list.indexOf(right) + 1;
  return q;
}
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1) - 3단계
  T.push({
    id: 'w50401',
    name: '곱셈, 나눗셈, 덧셈의 혼합 계산',
    pages: [1],
    level: 3,
    gen(R) {
      let a, b, c, d, prod, quot, ans;
      while (true) {
        c = R.pick([6, 8, 10, 12, 15]);
        quot = R.int(3, 9);
        prod = c * quot;
        const divs = [];
        for (let i = 2; i <= 9; i++) {
          if (prod % i === 0 && prod / i >= 11 && prod / i <= 35) divs.push(i);
        }
        if (divs.length > 0) {
          b = R.pick(divs);
          a = prod / b;
          d = R.int(11, 29);
          ans = quot + d;
          break;
        }
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} × ${b} ÷ ${c} + ${d}`] }
        },
        answer: ans,
        solution: `곱셈과 나눗셈을 앞에서부터 차례로 계산하면 $${a} \\times ${b} \\div ${c} = ${prod} \\div ${c} = ${quot}$이고, 여기에 $${d}$${H.josa(d, '을를')} 더하면 $${quot} + ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 2 (번호 2, 3, 4) - 3단계
  T.push({
    id: 'w50402',
    name: '괄호가 있는 사칙연산 혼합 계산 (객관식)',
    pages: [2, 3, 4],
    level: 3,
    gen(R) {
      const c = R.int(4, 9);
      const q = R.int(4, 9);
      const b = c * q;
      const a = R.int(q + 35, 95);
      const e = R.int(5, 12);
      const diff = R.int(4, 9);
      const d = e + diff;
      const f = R.int(3, 8);
      const ans = a - q + diff * f;
      const w1 = a - q + diff + f;
      const w2 = a - b + diff * f > 0 ? a - b + diff * f : ans + 12;
      const w3 = (a - q + diff) * f;
      const w4 = ans + f;
      const w5 = ans - f;
      const ch = H.choices(R, ans, [w1, w2, w3, w4, w5, ans + 10, ans - 9]);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} − ${b} ÷ ${c} + (${d} − ${e}) × ${f}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `괄호 안을 먼저 계산하면 $${d} - ${e} = ${diff}$이다. 나눗셈과 곱셈을 계산하면 $${b} \\div ${c} = ${q}$, $${diff} \\times ${f} = ${diff * f}$이므로 $${a} - ${q} + ${diff * f} = ${ans}$이다.`
      };
    }
  });

  // 묶음 3 (번호 5) - 3단계
  T.push({
    id: 'w50403',
    name: '두 괄호와 곱셈, 나눗셈의 혼합 계산',
    pages: [5],
    level: 3,
    gen(R) {
      const e = R.int(3, 8);
      const q = R.int(3, 8);
      const diff = e * q;
      const d = R.int(8, 19);
      const c = d + diff;
      const a = R.int(3, 9);
      const b = R.int(2, 8);
      const sum = a + b;
      const ans = sum * q;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`(${a} + ${b}) × (${c} − ${d}) ÷ ${e}`] }
        },
        answer: ans,
        solution: `괄호 안을 먼저 계산하면 $${a} + ${b} = ${sum}$, $${c} - ${d} = ${diff}$이다. 앞에서부터 차례로 계산하면 $${sum} \\times ${diff} \\div ${e} = ${sum * diff} \\div ${e} = ${ans}$이다.`
      };
    }
  });

  // 묶음 4 (번호 6, 7) - 4단계
  T.push({
    id: 'w50404',
    name: '계산 결과가 다른 하나 찾기',
    pages: [6, 7],
    level: 4,
    gen(R) {
      const target = R.int(32, 55);
      const delta = R.pick([-6, -4, -3, 3, 4, 6]);
      const oddIdx = R.int(0, 2);
      const vals = [target, target, target];
      vals[oddIdx] = target + delta;

      // 식 가: A + (B - C) ÷ D × E = vals[0]
      const d1 = R.int(3, 6), q1 = R.int(3, 5), e1 = R.int(2, 4);
      const c1 = R.int(3, 9), b1 = c1 + d1 * q1;
      const a1 = vals[0] - q1 * e1;
      const expr1 = `${a1} + (${b1} − ${c1}) ÷ ${d1} × ${e1}`;

      // 식 나: A × B - C + D ÷ E = vals[1]
      const a2 = R.int(7, 9), b2 = R.int(9, 12);
      const e2 = R.int(3, 6), q2 = R.int(4, 9), d2 = e2 * q2;
      const c2 = a2 * b2 + q2 - vals[1];
      const expr2 = `${a2} × ${b2} − ${c2} + ${d2} ÷ ${e2}`;

      // 식 다: A - B × C + D ÷ E = vals[2]
      const b3 = R.int(3, 6), c3 = R.int(4, 7);
      const e3 = R.int(3, 6), q3 = R.int(3, 8), d3 = e3 * q3;
      const a3 = vals[2] + b3 * c3 - q3;
      const expr3 = `${a3} − ${b3} × ${c3} + ${d3} ÷ ${e3}`;

      const labels = ['가', '나', '다'];
      const correctLabel = labels[oddIdx];
      const ch = H.choices(R, correctLabel, ['가', '나', '다', '가, 나', '나, 다']);

      return {
        question: '계산 결과가 다른 하나를 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawCalcBoxE157H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [`가. ${expr1}`, `나. ${expr2}`, `다. ${expr3}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가의 계산 결과는 $${vals[0]}$, 나의 계산 결과는 $${vals[1]}$, 다의 계산 결과는 $${vals[2]}$이므로 계산 결과가 다른 하나는 ${correctLabel}이다.`
      };
    }
  });

  // 묶음 5 (번호 8, 9) - 4단계
  T.push({
    id: 'w50405',
    name: '학용품의 전체 무게 구하기 (연필 한 타)',
    pages: [8, 9],
    level: 4,
    gen(R) {
      const noteW = R.pick([80, 90, 100, 110, 120]);
      const penOne = R.int(20, 32);
      const dozenW = penOne * 12;
      const eraserW = R.pick([20, 25, 30, 35, 40]);
      const noteCnt = R.int(2, 5);
      const penCnt = R.int(3, 8);
      const eraserCnt = R.int(1, 5);
      const ans = noteW * noteCnt + penOne * penCnt + eraserW * eraserCnt;

      return {
        question: `공책 한 권의 무게는 $${noteW}\\text{ g}$, 연필 한 타의 무게는 $${dozenW}\\text{ g}$, 지우개 한 개의 무게는 $${eraserW}\\text{ g}$입니다. 공책 $${noteCnt}$권, 연필 $${penCnt}$자루, 지우개 $${eraserCnt}$개의 무게는 모두 몇 $\\text{g}$인지 구하세요.`,
        answer: ans,
        solution: `연필 한 타는 $12$자루이므로 연필 한 자루의 무게는 $${dozenW} \\div 12 = ${penOne}(\\text{g})$이다. 따라서 전체 무게는 $${noteW} \\times ${noteCnt} + ${penOne} \\times ${penCnt} + ${eraserW} \\times ${eraserCnt} = ${noteW * noteCnt} + ${penOne * penCnt} + ${eraserW * eraserCnt} = ${ans}(\\text{g})$이다.`
      };
    }
  });

  // 묶음 6 (번호 10, 11) - 2단계
  T.push({
    id: 'w50406',
    name: '덧셈과 뺄셈이 섞여 있는 식에서 가장 먼저 계산할 부분',
    pages: [10, 11],
    level: 2,
    gen(R) {
      const a = R.int(35, 79);
      const b = R.int(12, 29);
      let c = R.int(13, 38);
      while (c === b) c = R.int(13, 38);
      const correct = `$${a} - ${b}$`;
      const wrongs = [
        `$${a} + ${b}$`,
        `$${b} + ${c}$`,
        `$${b} - ${c}$`,
        `$${a} + ${c}$`,
        `$${a} - ${c}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식에서 가장 먼저 계산해야 하는 것을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} − ${b} + ${c}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `덧셈과 뺄셈이 섞여 있는 식은 앞에서부터 차례로 계산하므로 $${a} - ${b}$${H.josa(b, '을를')} 가장 먼저 계산해야 한다.`
      };
    }
  });

  // 묶음 7 (번호 12) - 2단계
  T.push({
    id: 'w50407',
    name: '덧셈, 뺄셈, 나눗셈이 섞여 있는 식에서 가장 먼저 계산할 부분',
    pages: [12],
    level: 2,
    gen(R) {
      const c = R.int(3, 9);
      const q = R.int(2, 6);
      const b = c * q;
      const a = R.int(15, 45);
      const d = R.int(5, 14);
      const e = R.int(2, d - 1);
      const correct = `$${b} \\div ${c}$`;
      const wrongs = [
        `$${a} + ${b}$`,
        `$${a} \\div ${c}$`,
        `$${c} - ${d}$`,
        `$${d} - ${e}$`,
        `$${b} - ${d}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식에서 가장 먼저 계산해야 할 것을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} + ${b} ÷ ${c} − ${d} − ${e}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `덧셈, 뺄셈, 나눗셈이 섞여 있는 식에서는 나눗셈인 $${b} \\div ${c}$${H.josa(c, '을를')} 가장 먼저 계산한다.`
      };
    }
  });

  // 묶음 8 (번호 13) - 2단계
  T.push({
    id: 'w50408',
    name: '괄호로 표시된 계산 순서 중 가장 먼저 계산할 번호 고르기',
    pages: [13],
    level: 2,
    gen(R) {
      const b = R.int(3, 9);
      const q = R.int(3, 9);
      const a = b * q;
      const c = R.int(35, 75);
      const d = R.int(11, 29);
      const ch = H.choices(R, '①', ['②', '③', '①, ②', '②, ③']);
      return {
        question: '다음 식을 계산할 때 가장 먼저 계산해야 하는 부분의 기호를 고르세요.',
        figure: {
          tool: 'drawCalcStepE158H',
          input: {
            mode: 'brackets',
            expr: `${a} ÷ ${b} + ${c} − ${d}`,
            brackets: [
              { from: [0, 2], label: '①' },
              { from: [2, 4], label: '②' },
              { from: [4, 6], label: '③' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나눗셈이 덧셈, 뺄셈보다 먼저이므로 ①($${a} \\div ${b}$)을 가장 먼저 계산한다.`
      };
    }
  });

  // 묶음 9 (번호 14, 15) - 2단계
  T.push({
    id: 'w50409',
    name: '화살표 기호(가, 나, 다)의 계산 순서 찾기',
    pages: [14, 15],
    level: 2,
    gen(R) {
      const type = R.int(1, 3);
      let expr, correct, sol;
      if (type === 1) {
        const b = R.int(2, 6), c = R.int(2, 6);
        const a = R.int(b * c + 3, b * c + 25), d = R.int(4, 18);
        expr = `${a} − ${b} × ${c} + ${d}`;
        correct = '나, 가, 다';
        sol = `곱셈(나)을 먼저 계산하고, 뺄셈(가)과 덧셈(다)을 앞에서부터 차례로 계산하므로 나, 가, 다 순서이다.`;
      } else if (type === 2) {
        const a = R.int(3, 8), b = R.int(4, 8);
        const c = R.int(5, a * b - 4), d = R.int(3, 15);
        expr = `${a} × ${b} − ${c} + ${d}`;
        correct = '가, 나, 다';
        sol = `곱셈(가)을 먼저 계산하고, 뺄셈(나)과 덧셈(다)을 앞에서부터 차례로 계산하므로 가, 나, 다 순서이다.`;
      } else {
        const d = R.int(3, 7), q = R.int(3, 8), c = d * q;
        const a = R.int(12, 35), b = R.int(8, 25);
        expr = `${a} + ${b} − ${c} ÷ ${d}`;
        correct = '다, 가, 나';
        sol = `나눗셈(다)을 먼저 계산하고, 덧셈(가)과 뺄셈(나)을 앞에서부터 차례로 계산하므로 다, 가, 나 순서이다.`;
      }
      const allOrders = ['가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'];
      const ch = H.choices(R, correct, allOrders.filter(x => x !== correct));
      return {
        question: '계산 순서에 맞게 기호를 차례대로 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawCalcStepE158H',
          input: {
            mode: 'opArrows',
            expr: expr,
            ops: [
              { idx: 1, label: '가' },
              { idx: 3, label: '나' },
              { idx: 5, label: '다' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 10 (번호 16) - 3단계
  T.push({
    id: 'w50410',
    name: '세 자리 수와 곱셈, 덧셈, 뺄셈의 혼합 계산',
    pages: [16],
    level: 3,
    gen(R) {
      const a = R.int(310, 680);
      const b = R.int(11, 19);
      const c = R.int(4, 9);
      const d = R.int(45, 98);
      const prod = b * c;
      const ans = a - prod + d;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} − ${b} × ${c} + ${d}`] }
        },
        answer: ans,
        solution: `곱셈을 먼저 계산하면 $${b} \\times ${c} = ${prod}$이고, 앞에서부터 뺄셈과 덧셈을 차례로 계산하면 $${a} - ${prod} + ${d} = ${a - prod} + ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 11 (번호 17) - 3단계
  T.push({
    id: 'w50411',
    name: '두 자리 수와 한 자리 수의 곱셈, 덧셈, 뺄셈 혼합 계산',
    pages: [17],
    level: 3,
    gen(R) {
      const b = R.int(3, 9);
      const c = R.int(4, 9);
      const prod = b * c;
      const a = R.int(prod + 15, 95);
      const d = R.int(3, 18);
      const ans = a - prod + d;
      return {
        question: '다음을 계산하세요.\n$$ ' + `${a} - ${b} \\times ${c} + ${d}` + ' $$',
        answer: ans,
        solution: `곱셈을 먼저 계산하면 $${b} \\times ${c} = ${prod}$이고, 뺄셈과 덧셈을 차례로 계산하면 $${a} - ${prod} + ${d} = ${a - prod} + ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 12 (번호 18) - 3단계
  T.push({
    id: 'w50412',
    name: '세 자리 수의 뺄셈, 나눗셈, 덧셈 혼합 계산',
    pages: [18],
    level: 3,
    gen(R) {
      const c = R.int(3, 8);
      const q = R.int(26, 48);
      const b = c * q;
      const a = R.int(101, 160);
      const d = R.int(12, 39);
      const ans = a - q + d;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} − ${b} ÷ ${c} + ${d}`] }
        },
        answer: ans,
        solution: `나눗셈을 먼저 계산하면 $${b} \\div ${c} = ${q}$이고, 뺄셈과 덧셈을 차례로 계산하면 $${a} - ${q} + ${d} = ${a - q} + ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 13 (번호 19) - 3단계
  T.push({
    id: 'w50413',
    name: '두 자리 수에서 세 자리 수 나눗셈 결과를 빼고 더하는 혼합 계산',
    pages: [19],
    level: 3,
    gen(R) {
      const c = R.int(6, 9);
      const q = R.int(14, 24);
      const b = c * q;
      const a = R.int(q + 4, q + 25);
      const d = R.int(11, 29);
      const ans = a - q + d;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} − ${b} ÷ ${c} + ${d}`] }
        },
        answer: ans,
        solution: `나눗셈을 먼저 계산하면 $${b} \\div ${c} = ${q}$이고, 앞에서부터 차례로 계산하면 $${a} - ${q} + ${d} = ${a - q} + ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 14 (번호 20, 21) - 3단계
  T.push({
    id: 'w50414',
    name: '계산 순서에 맞게 계산할 때 가장 처음으로 잘못된 곳 찾기',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const type = R.int(1, 2);
      let expr, steps, correct, sol;
      if (type === 1) {
        // 13 + 42 ÷ 3 × 2 - 8 꼴 (②에서 덧셈을 곱셈보다 먼저 계산)
        const c = R.int(3, 6), q = R.int(11, 18), b = c * q;
        const a = R.int(11, 25), d = R.int(2, 4), e = R.int(5, 15);
        const s1 = a + q;
        const s2 = s1 * d;
        const s3 = s2 - e;
        expr = `${a} + ${b} ÷ ${c} × ${d} − ${e}`;
        steps = [
          { text: `= ${a} + ${q} × ${d} − ${e}`, label: '①' },
          { text: `= ${s1} × ${d} − ${e}`, label: '②' },
          { text: `= ${s2} − ${e}`, label: '③' },
          { text: `= ${s3}`, label: '④' }
        ];
        correct = '②';
        sol = `①에서 $${b} \\div ${c} = ${q}$${H.josa(q, '을를')} 계산한 뒤에는 곱셈인 $${q} \\times ${d}$${H.josa(d, '을를')} 먼저 계산해야 하므로 가장 처음으로 잘못된 곳은 ②이다.`;
      } else {
        // 42 - 8 × 5 ÷ 4 + 22 꼴 (③에서 뒤의 덧셈을 앞의 뺄셈보다 먼저 계산)
        const d = R.int(4, 6), q = R.int(6, 12), prod = d * q;
        let b = 0, c = 0;
        for (let i = 3; i <= 9; i++) {
          if (prod % i === 0 && prod / i >= 3 && prod / i <= 15) { b = i; c = prod / i; break; }
        }
        if (!b) { b = d; c = q; }
        const e = R.int(12, 25);
        const a = R.int(q + e + 5, q + e + 35);
        const wSum = q + e;
        const wAns = a - wSum;
        expr = `${a} − ${b} × ${c} ÷ ${d} + ${e}`;
        steps = [
          { text: `= ${a} − ${prod} ÷ ${d} + ${e}`, label: '①' },
          { text: `= ${a} − ${q} + ${e}`, label: '②' },
          { text: `= ${a} − ${wSum}`, label: '③' },
          { text: `= ${wAns}`, label: '④' }
        ];
        correct = '③';
        sol = `②까지 계산한 뒤 뺄셈과 덧셈은 앞에서부터 차례로 계산해야 하므로 $${a} - ${q}$${H.josa(q, '을를')} 먼저 계산해야 한다. 따라서 가장 처음으로 잘못된 곳은 ③이다.`;
      }
      const ch = H.choices(R, correct, ['①', '②', '③', '④', '없음']);
      return {
        question: '계산 순서에 맞게 계산할 때 가장 처음으로 잘못된 곳을 고르세요.',
        figure: {
          tool: 'drawStepLinew504',
          input: { expr: expr, steps: steps }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 15 (번호 22) - 3단계
  T.push({
    id: 'w50415',
    name: '괄호의 위치가 다른 식 중 계산 결과가 가장 큰 것 찾기',
    pages: [22],
    level: 3,
    gen(R) {
      const b = R.int(4, 9);
      const q = R.int(5, 9);
      const a = b * q;
      const c = R.int(4, 9);
      const d = R.int(2, 5);
      // (a ÷ b + c) × d 가 가장 크다
      const correct = `$(${a} \\div ${b} + ${c}) \\times ${d}$`;
      const w1 = `$${a} \\div (${b} + ${c}) \\times ${d}$`;
      const w2 = `$(${a} \\div ${b}) + ${c} \\times ${d}$`;
      const w3 = `$${a} \\div ${b} \\times ${d} + ${c}$`;
      const w4 = `$${a} \\div ${b} + ${c} + ${d}$`;
      const ch = H.choices(R, correct, [w1, w2, w3, w4]);
      return {
        question: '다음 중 계산 결과가 가장 큰 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `$(${a} \\div ${b} + ${c}) \\times ${d} = (${q} + ${c}) \\times ${d} = ${(q + c) * d}$이고, $${a} \\div ${b} + ${c} \\times ${d} = ${q} + ${c * d} = ${q + c * d}$이므로 $(${a} \\div ${b} + ${c}) \\times ${d}$의 계산 결과가 가장 크다.`
      };
    }
  });

  // 묶음 16 (번호 23) - 4단계
  T.push({
    id: 'w50416',
    name: '다섯 가지 혼합 계산식 중 계산 결과가 가장 큰 것 고르기',
    pages: [23],
    level: 4,
    gen(R) {
      // 5개의 서로 다른 식을 만들고 가장 큰 값을 정답으로
      let items;
      while (true) {
        const a1 = R.int(25, 45), b1 = R.int(2, 4), c1 = R.int(12, 19), d1 = R.int(10, 20);
        const v1 = a1 + b1 * c1 - d1;

        const a2 = R.int(50, 75), b2 = R.int(20, 35), c2 = R.int(3, 6), d2 = R.int(4, 7);
        const v2 = a2 - b2 + c2 * d2;

        const a3 = R.int(5, 8), b3 = R.int(11, 16), c3 = R.int(3, 5), d3 = R.int(20, 35);
        const v3 = a3 * (b3 - c3) + d3;

        const a4 = R.int(32, 48), b4 = R.int(12, 18), c4 = R.int(2, 3), d4 = R.int(15, 25);
        const v4 = (a4 - b4) * c4 - d4;

        const diff5 = R.int(4, 7), q5 = R.int(18, 29), a5 = diff5 * q5;
        const b5 = R.int(11, 18), c5 = b5 - diff5, d5 = R.int(2, 3);
        const v5 = q5 * d5;

        const vals = [v1, v2, v3, v4, v5];
        const maxV = Math.max(...vals);
        if (vals.filter(x => x === maxV).length === 1 && new Set(vals).size === 5) {
          items = [
            { tex: `$${a1} + ${b1} \\times ${c1} - ${d1}$`, val: v1 },
            { tex: `$${a2} - ${b2} + ${c2} \\times ${d2}$`, val: v2 },
            { tex: `$${a3} \\times (${b3} - ${c3}) + ${d3}$`, val: v3 },
            { tex: `$(${a4} - ${b4}) \\times ${c4} - ${d4}$`, val: v4 },
            { tex: `$${a5} \\div (${b5} - ${c5}) \\times ${d5}$`, val: v5 }
          ];
          break;
        }
      }
      items.sort((x, y) => y.val - x.val);
      const correct = items[0].tex;
      const wrongs = items.slice(1).map(x => x.tex);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과가 가장 큰 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `각 식을 계산하면 ${items[0].tex} $= ${items[0].val}$이므로 계산 결과가 가장 큰 것은 ${items[0].tex}이다.`
      };
    }
  });

  // 묶음 17 (번호 24, 25) - 3단계
  T.push({
    id: 'w50417',
    name: '부등식을 만족하는 □ 안에 들어갈 가장 작은 자연수 구하기',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const c = R.int(2, 5);
      const q1 = R.int(4, 9);
      const b = c * q1;
      const q2 = R.int(4, 9);
      const a = q1 * q2;
      const d = R.int(2, 5);
      const lhs = q2 * d;
      const ans = lhs + 1;
      return {
        question: '□ 안에 들어갈 수 있는 가장 작은 자연수는 얼마인지 구하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} ÷ (${b} ÷ ${c}) × ${d} < [□]`] }
        },
        answer: ans,
        solution: `괄호 안을 먼저 계산하면 $${b} \\div ${c} = ${q1}$이고, 차례로 계산하면 $${a} \\div ${q1} \\times ${d} = ${q2} \\times ${d} = ${lhs}$이다. 따라서 $${lhs} <$ □이므로 □ 안에 들어갈 수 있는 가장 작은 자연수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 18 (번호 26, 27) - 3단계
  T.push({
    id: 'w50418',
    name: '혼합 계산의 계산 순서를 바르게 나타낸 기호 고르기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const b = R.int(3, 7);
      const c = R.int(2, 6);
      const d = R.int(3, 7);
      const prod = b * (c + d);
      const a = R.int(prod + 12, 98);
      // Keep the trailing operand single digit so the expression and its
      // order arrows stay clear inside the fixed-width comparison card.
      const e = R.int(5, 9);
      const opLast = R.pick(['−', '+']);
      const tokens = [String(a), '−', String(b), '×', '(', String(c), '+', String(d), ')', opLast, String(e)];

      const rightSteps = [
        { from: 5, to: 7, label: '①', level: 1 },
        { from: 2, to: 's0', label: '②', level: 2 },
        { from: 0, to: 's1', label: '③', level: 3 },
        { from: 's2', to: 10, label: '④', level: 4 }
      ];
      const wrongSteps = [
        { from: 5, to: 7, label: '①', level: 1 },
        { from: 2, to: 's0', label: '②', level: 2 },
        { from: 's1', to: 10, label: '③', level: 3 },
        { from: 0, to: 's2', label: '④', level: 4 }
      ];

      const isGaCorrect = R.int(0, 1) === 1;
      const items = isGaCorrect
        ? [
            { label: '가', tokens: tokens, steps: rightSteps },
            { label: '나', tokens: tokens, steps: wrongSteps }
          ]
        : [
            { label: '가', tokens: tokens, steps: wrongSteps },
            { label: '나', tokens: tokens, steps: rightSteps }
          ];
      const correct = isGaCorrect ? '가' : '나';
      const ch = H.choices(R, correct, ['가', '나', '가, 나', '없음', '모두 맞음']);

      return {
        question: '계산 순서를 바르게 나타낸 것의 기호를 고르세요.',
        figure: {
          tool: 'drawOrderTreeE157H',
          input: { mode: 'twoCompare', items: items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `괄호 안($${c} + ${d}$)을 ①로 계산하고 곱셈을 ②로 계산한 뒤, 뺄셈과 ${opLast === '+' ? '덧셈' : '뺄셈'}을 앞에서부터 차례로 ③, ④로 계산해야 하므로 바르게 나타낸 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 19 (번호 28) - 3단계
  T.push({
    id: 'w50419',
    name: '세 자리 수와 나눗셈, 곱셈이 섞인 혼합 계산',
    pages: [28],
    level: 3,
    gen(R) {
      const c = R.int(4, 9);
      const q = R.int(6, 12);
      const b = c * q;
      const a = R.int(110, 190);
      const d = R.int(3, 8);
      const e = R.int(11, 18);
      const prod = d * e;
      const ans = a - q + prod;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} − ${b} ÷ ${c} + ${d} × ${e}`] }
        },
        answer: ans,
        solution: `나눗셈과 곱셈을 먼저 계산하면 $${b} \\div ${c} = ${q}$, $${d} \\times ${e} = ${prod}$이다. 앞에서부터 차례로 계산하면 $${a} - ${q} + ${prod} = ${a - q} + ${prod} = ${ans}$이다.`
      };
    }
  });

  // 묶음 20 (번호 29) - 3단계
  T.push({
    id: 'w50420',
    name: '세 자리 수 나눗셈과 뺄셈, 곱셈의 혼합 계산',
    pages: [29],
    level: 3,
    gen(R) {
      const b = R.int(6, 9);
      const q = R.int(24, 42);
      const a = b * q;
      const c = R.int(11, q - 5);
      const d = R.int(3, 7);
      const e = R.int(11, 16);
      const prod = d * e;
      const ans = q - c + prod;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} ÷ ${b} − ${c} + ${d} × ${e}`] }
        },
        answer: ans,
        solution: `나눗셈과 곱셈을 먼저 계산하면 $${a} \\div ${b} = ${q}$, $${d} \\times ${e} = ${prod}$이다. 차례로 계산하면 $${q} - ${c} + ${prod} = ${q - c} + ${prod} = ${ans}$이다.`
      };
    }
  });

  // 묶음 21 (번호 30) - 3단계
  T.push({
    id: 'w50421',
    name: '나눗셈과 곱셈이 이어진 사칙연산 혼합 계산',
    pages: [30],
    level: 3,
    gen(R) {
      const c = R.int(5, 9);
      const q = R.int(4, 9);
      const b = c * q;
      const d = R.int(4, 8);
      const mid = q * d;
      const a = R.int(mid + 15, 98);
      const e = R.int(11, 16);
      const f = R.int(3, 6);
      const prod = e * f;
      const ans = a - mid + prod;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} − ${b} ÷ ${c} × ${d} + ${e} × ${f}`] }
        },
        answer: ans,
        solution: `$${b} \\div ${c} \\times ${d} = ${q} \\times ${d} = ${mid}$이고, $${e} \\times ${f} = ${prod}$이므로 $${a} - ${mid} + ${prod} = ${a - mid} + ${prod} = ${ans}$이다.`
      };
    }
  });

  // 묶음 22 (번호 31) - 3단계
  T.push({
    id: 'w50422',
    name: '덧셈, 나눗셈, 뺄셈, 곱셈의 혼합 계산',
    pages: [31],
    level: 3,
    gen(R) {
      const c = R.int(3, 7);
      const q = R.int(14, 25);
      const b = c * q;
      const a = R.int(31, 55);
      const d = R.int(3, 6);
      const e = R.int(4, 7);
      const prod = d * e;
      const ans = a + q - prod;
      return {
        question: '다음을 계산하세요.\n$$ ' + `${a} + ${b} \\div ${c} - ${d} \\times ${e}` + ' $$',
        answer: ans,
        solution: `나눗셈과 곱셈을 먼저 계산하면 $${b} \\div ${c} = ${q}$, $${d} \\times ${e} = ${prod}$이다. 차례로 계산하면 $${a} + ${q} - ${prod} = ${a + q} - ${prod} = ${ans}$이다.`
      };
    }
  });

  // 묶음 23 (번호 32) - 3단계
  T.push({
    id: 'w50423',
    name: '괄호와 곱셈, 나눗셈이 섞인 혼합 계산',
    pages: [32],
    level: 3,
    gen(R) {
      const e = R.pick([6, 8, 9, 12]);
      const q = R.int(3, 8);
      const prod = e * q;
      let diff = 0, d = 0;
      for (let i = 3; i <= 8; i++) {
        if (prod % i === 0 && prod / i >= 6 && prod / i <= 18) { d = i; diff = prod / i; break; }
      }
      if (!d) { d = 3; diff = e * q / 3; }
      const c = R.int(4, 12);
      const b = c + diff;
      const a = R.int(15, 45);
      const ans = a + q;
      return {
        question: '다음을 계산하세요.\n$$ ' + `${a} + (${b} - ${c}) \\times ${d} \\div ${e}` + ' $$',
        answer: ans,
        solution: `괄호 안을 먼저 계산하면 $${b} - ${c} = ${diff}$이고, 곱셈과 나눗셈을 차례로 계산하면 $${diff} \\times ${d} \\div ${e} = ${prod} \\div ${e} = ${q}$이다. 따라서 $${a} + ${q} = ${ans}$이다.`
      };
    }
  });

  // 묶음 24 - 유형 A (번호 33) - 4단계
  T.push({
    id: 'w50424',
    name: '괄호의 위치가 다른 네 식 중 계산 결과가 가장 큰 것 찾기 (4단계)',
    pages: [33],
    level: 4,
    gen(R) {
      const b = R.int(4, 9);
      const q = R.int(5, 9);
      const a = b * q;
      const c = R.int(4, 9);
      const d = R.int(2, 5);
      const correct = `$(${a} \\div ${b} + ${c}) \\times ${d}$`;
      const w1 = `$${a} \\div ${b} + (${c} \\times ${d})$`;
      const w2 = `$(${a} \\div ${b}) + ${c} \\times ${d}$`;
      const w3 = `$${a} \\div ${b} \\times ${d} + ${c}$`;
      const w4 = `$${a} \\div ${b} + ${c} - ${d}$`;
      const ch = H.choices(R, correct, [w1, w2, w3, w4]);
      return {
        question: '다음 중 계산 결과가 가장 큰 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `$(${a} \\div ${b} + ${c}) \\times ${d} = (${q} + ${c}) \\times ${d} = ${(q + c) * d}$이고, $${a} \\div ${b} + ${c} \\times ${d} = ${q} + ${c * d} = ${q + c * d}$이므로 $(${a} \\div ${b} + ${c}) \\times ${d}$의 계산 결과가 가장 크다.`
      };
    }
  });

  // 묶음 24 - 유형 B (번호 34) - 4단계
  T.push({
    id: 'w50425',
    name: '세 식(가, 나, 다) 중 계산 결과가 가장 큰 것의 기호 고르기',
    pages: [34],
    level: 4,
    gen(R) {
      let expr1, expr2, expr3, v1, v2, v3;
      while (true) {
        // 가: A - B ÷ C + D ÷ E
        const c1 = R.int(2, 4), q1a = R.int(12, 22), b1 = c1 * q1a;
        const e1 = R.int(11, 15), q1b = R.int(3, 6), d1 = e1 * q1b;
        const a1 = R.int(q1a + 15, q1a + 35);
        v1 = a1 - q1a + q1b;
        expr1 = `${a1} − ${b1} ÷ ${c1} + ${d1} ÷ ${e1}`;

        // 나: A × B + C ÷ D - E
        const a2 = R.int(6, 9), b2 = R.int(3, 5);
        const d2 = R.int(3, 6), q2 = R.int(11, 18), c2 = d2 * q2;
        const e2 = R.int(11, 20);
        v2 = a2 * b2 + q2 - e2;
        expr2 = `${a2} × ${b2} + ${c2} ÷ ${d2} − ${e2}`;

        // 다: A + B ÷ C × D - E
        const c3 = R.int(7, 12), q3 = R.int(4, 6), b3 = c3 * q3;
        const d3 = R.int(20, 26), a3 = R.int(4, 12);
        const e3 = R.int(70, 95);
        v3 = a3 + q3 * d3 - e3;
        expr3 = `${a3} + ${b3} ÷ ${c3} × ${d3} − ${e3}`;

        const maxV = Math.max(v1, v2, v3);
        if (v3 > 0 && [v1, v2, v3].filter(x => x === maxV).length === 1 && new Set([v1, v2, v3]).size === 3) {
          break;
        }
      }
      const vals = [v1, v2, v3];
      const labels = ['가', '나', '다'];
      const maxIdx = vals.indexOf(Math.max(...vals));
      const correct = labels[maxIdx];
      const ch = H.choices(R, correct, ['가', '나', '다', '가, 나', '나, 다']);

      return {
        question: '계산 결과가 가장 큰 것을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawCalcBoxE157H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [`가. ${expr1}`, `나. ${expr2}`, `다. ${expr3}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가의 계산 결과는 $${v1}$, 나의 계산 결과는 $${v2}$, 다의 계산 결과는 $${v3}$이므로 계산 결과가 가장 큰 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 25 (번호 35, 36) - 4단계
  T.push({
    id: 'w50426',
    name: '부등식을 만족하는 □ 안에 들어갈 수 있는 자연수의 개수 구하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const b = R.int(4, 9);
      const c = R.int(4, 8);
      const prod = b * c;
      const e = R.int(4, 9);
      const q = R.int(3, Math.min(11, Math.floor((prod - 10) / 2)));
      const d = e * q;
      const rhs = prod - q;
      const ans = R.int(2, 7);
      const a = rhs - ans - 1;
      return {
        question: '□ 안에 들어갈 수 있는 자연수는 모두 몇 개인지 구하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} + [□] < ${b} × ${c} − ${d} ÷ ${e}`] }
        },
        answer: ans,
        solution: `오른쪽 식을 계산하면 $${b} \\times ${c} - ${d} \\div ${e} = ${prod} - ${q} = ${rhs}$이다. $${a} +$ □ $< ${rhs}$에서 □ 안에 들어갈 수 있는 자연수는 $1$부터 $${ans}$까지이므로 모두 $${ans}$개이다.`
      };
    }
  });

  // 묶음 26 (번호 37) - 3단계
  T.push({
    id: 'w50427',
    name: '식이 성립하도록 □ 안에 알맞은 연산 기호 고르기',
    pages: [37],
    level: 3,
    gen(R) {
      const opIdx = R.int(0, 3);
      const ops = ['+', '−', '×', '÷'];
      const texOps = ['$+$', '$-$', '$\\times$', '$\\div$'];
      let a, b, c, d, res, sol;
      c = R.int(2, 7);
      d = R.int(3, 7);
      const sum = c + d;
      b = R.int(4, 9);
      if (opIdx === 3) {
        // a ÷ b × (c + d) = res
        let q = R.int(5, 9);
        if (q * sum === b * q + b * sum) q += 1;
        a = b * q;
        res = q * sum;
        sol = `□ 안에 $\\div$를 넣으면 $${a} \\div ${b} \\times (${c} + ${d}) = ${q} \\times ${sum} = ${res}$이 되어 식이 성립한다.`;
      } else if (opIdx === 0) {
        a = R.int(15, 45);
        if (a * sum === (a + b * sum) * b) a += 1;
        res = a + b * sum;
        sol = `□ 안에 $+$를 넣으면 $${a} + ${b} \\times (${c} + ${d}) = ${a} + ${b * sum} = ${res}$이 되어 식이 성립한다.`;
      } else if (opIdx === 1) {
        a = R.int(b * sum + 8, b * sum + 40);
        if ((a / b) * sum === a - b * sum) a += 1;
        res = a - b * sum;
        sol = `□ 안에 $-$를 넣으면 $${a} - ${b} \\times (${c} + ${d}) = ${a} - ${b * sum} = ${res}$이 되어 식이 성립한다.`;
      } else {
        a = R.int(2, 5);
        res = a * b * sum;
        sol = `□ 안에 $\\times$를 넣으면 $${a} \\times ${b} \\times (${c} + ${d}) = ${a * b} \\times ${sum} = ${res}$이 되어 식이 성립한다.`;
      }
      const correct = texOps[opIdx];
      const ch = H.choices(R, correct, [...texOps, '$=$']);
      return {
        question: '식이 성립하도록 □에 들어갈 연산 기호를 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} [□] ${b} × (${c} + ${d}) = ${res}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 27 (번호 38, 39) - 2단계
  T.push({
    id: 'w50428',
    name: '화살표 기호(가, 나, 다, 라) 중 가장 먼저 계산해야 하는 부분 고르기',
    pages: [38, 39],
    level: 2,
    gen(R) {
      const type = R.int(1, 2);
      let expr, ops, correct, sol;
      if (type === 1) {
        // 70 - (15 - 6) × 7 + 11 : 나(괄호 안)
        const c = R.int(4, 9), diff = R.int(4, 9), b = c + diff;
        const d = R.int(4, 8), a = R.int(diff * d + 5, 90), e = R.int(8, 25);
        expr = `${a} − ( ${b} − ${c} ) × ${d} + ${e}`;
        ops = [
          { idx: 1, label: '가' },
          { idx: 4, label: '나' },
          { idx: 7, label: '다' },
          { idx: 9, label: '라' }
        ];
        correct = '나';
        sol = `괄호가 있는 식에서는 괄호 안을 가장 먼저 계산해야 하므로 나($${b} - ${c}$)를 가장 먼저 계산한다.`;
      } else {
        // 50 - 4 × (3 + 4) + 27 : 다(괄호 안)
        const b = R.int(3, 7), c = R.int(3, 8), d = R.int(2, 7);
        const a = R.int(b * (c + d) + 5, 95), e = R.int(11, 29);
        expr = `${a} − ${b} × ( ${c} + ${d} ) + ${e}`;
        ops = [
          { idx: 1, label: '가' },
          { idx: 3, label: '나' },
          { idx: 6, label: '다' },
          { idx: 9, label: '라' }
        ];
        correct = '다';
        sol = `괄호가 있는 식에서는 괄호 안을 가장 먼저 계산해야 하므로 다($${c} + ${d}$)를 가장 먼저 계산한다.`;
      }
      const ch = H.choices(R, correct, ['가', '나', '다', '라', '가, 라']);
      return {
        question: '가장 먼저 계산해야 하는 부분을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawCalcStepE158H',
          input: { mode: 'opArrows', expr: expr, ops: ops }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 28 (번호 40, 41) - 3단계
  T.push({
    id: 'w50429',
    name: '괄호가 있는 식과 없는 식의 계산 결과 크기 비교',
    pages: [40, 41],
    level: 3,
    gen(R) {
      const type = R.int(1, 2);
      let leftText, rightText, leftTex, rightTex, vL, vR;
      if (type === 1) {
        const a = R.int(22, 45), b = R.int(35, 55), c = R.int(25, a + b - 10);
        vL = a + b - c;
        const e = R.int(18, 35), f = R.int(22, 39), d = R.int(e + f + 8, 95);
        vR = d - (e + f);
        leftText = `${a} + ${b} − ${c}`;
        rightText = `${d} − (${e} + ${f})`;
        leftTex = `${a} + ${b} - ${c}`;
        rightTex = `${d} - (${e} + ${f})`;
      } else {
        const a = R.int(12, 28), c = R.int(18, 32), b = R.int(c + 15, 75);
        vL = a + (b - c);
        const d = R.int(28, 48), e = R.int(4, 12), f = R.int(15, 29), g = R.int(11, 24);
        vR = d - e + f - g;
        leftText = `${a} + (${b} − ${c})`;
        rightText = `${d} − ${e} + ${f} − ${g}`;
        leftTex = `${a} + (${b} - ${c})`;
        rightTex = `${d} - ${e} + ${f} - ${g}`;
      }
      const sign = vL > vR ? '>' : vL < vR ? '<' : '=';
      const wSigns = ['>', '=', '<'].filter(s => s !== sign);
      const correct = `$${leftTex} ${sign} ${rightTex}$`;
      const wrongs = [
        `$${leftTex} ${wSigns[0]} ${rightTex}$`,
        `$${leftTex} ${wSigns[1]} ${rightTex}$`,
        `$${vL} ${wSigns[0]} ${vR}$`,
        `$${vL} ${wSigns[1]} ${vR}$`,
        `$${vL + 5} = ${vR}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawExprBoxE158H',
          input: { mode: 'circleCompare', expr: `${leftText} ○ ${rightText}` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `왼쪽 식을 계산하면 $${leftTex} = ${vL}$이고, 오른쪽 식을 계산하면 $${rightTex} = ${vR}$이므로 $${leftTex} ${sign} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 29 (번호 42, 43) - 3단계
  T.push({
    id: 'w50430',
    name: '두 혼합 계산식의 계산 결과 차례로 구하기',
    pages: [42, 43],
    level: 3,
    gen(R) {
      // (1) a - b × c ÷ d + e
      const d1 = R.pick([2, 4, 6, 8]);
      const q1 = R.int(3, 6);
      const prod1 = d1 * q1;
      let b1 = 0, c1 = 0;
      for (let i = 2; i <= 9; i++) {
        if (prod1 % i === 0 && prod1 / i >= 2 && prod1 / i <= 12) { b1 = i; c1 = prod1 / i; break; }
      }
      if (!b1) { b1 = d1; c1 = q1; }
      const a1 = R.int(q1 + 10, 45);
      const e1 = R.int(11, 25);
      const ans1 = a1 - q1 + e1;

      // (2) a + b × (c - d) ÷ e
      const e2 = R.int(2, 6);
      const diff2 = e2;
      const d2 = R.int(8, 19);
      const c2 = d2 + diff2;
      const b2 = R.int(2, 6);
      const a2 = R.int(6, 18);
      const ans2 = a2 + b2;

      const correct = `$${ans1}$, $${ans2}$`;
      const wrongs = [
        `$${ans1 + d1}$, $${ans2}$`,
        `$${ans1}$, $${ans2 + e2}$`,
        `$${ans2}$, $${ans1}$`,
        `$${ans1 - 2}$, $${ans2 + 2}$`,
        `$${ans1 + 3}$, $${ans2 - 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawExprBoxE158H',
          input: {
            mode: 'twoCompare',
            eq1: `${a1} − ${b1} × ${c1} ÷ ${d1} + ${e1} = [㉠]`,
            eq2: `${a2} + ${b2} × (${c2} − ${d2}) ÷ ${e2} = [㉡]`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `첫째 식은 $${a1} - ${prod1} \\div ${d1} + ${e1} = ${a1} - ${q1} + ${e1} = ${ans1}$이므로 ㉠ $= ${ans1}$이고, 둘째 식은 $${a2} + ${b2} \\times ${diff2} \\div ${e2} = ${a2} + ${b2} = ${ans2}$이므로 ㉡ $= ${ans2}$이다.`
      };
    }
  });

  // 묶음 30 (번호 44, 45) - 4단계
  T.push({
    id: 'w50431',
    name: '괄호 유무만 다른 두 식 ㉠과 ㉡의 계산 결과의 차 구하기',
    pages: [44, 45],
    level: 4,
    gen(R) {
      let a, b, c, d, v1, v2, ans;
      while (true) {
        b = R.int(3, 8);
        c = R.int(3, 7);
        const sum = b + c;
        const mult = H.lcm(b, sum);
        a = mult * R.int(1, 4);
        if (a <= 150) {
          d = R.int(2, 6);
          v1 = a / b + c * d;
          v2 = (a / sum) * d;
          ans = Math.abs(v1 - v2);
          if (ans > 0) break;
        }
      }
      return {
        question: '㉠과 ㉡의 계산 결과의 차를 구하세요.',
        figure: {
          tool: 'drawCalcBoxE157H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `㉠ ${a} ÷ ${b} + ${c} × ${d}`,
              `㉡ ${a} ÷ (${b} + ${c}) × ${d}`
            ]
          }
        },
        answer: ans,
        solution: `㉠ $= ${a / b} + ${c * d} = ${v1}$이고, ㉡ $= ${a} \\div ${b + c} \\times ${d} = ${a / (b + c)} \\times ${d} = ${v2}$이다. 따라서 두 계산 결과의 차는 $${Math.max(v1, v2)} - ${Math.min(v1, v2)} = ${ans}$이다.`
      };
    }
  });

  return {
    unit: 'w504',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(fixQ(t.id, t.gen(H.rng(seed)), H.rng(seed + 7)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w504',e)}}
