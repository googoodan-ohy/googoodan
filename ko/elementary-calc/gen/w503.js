// ---- w503
if(!CALLS['w503']){CALLS['w503']=1;try{
function fixQ(id, q, R) {
  if (id === 'w50307') { q.figure.input.lines = [q.figure.input.lines[0]]; return q; }
  if (id === 'w50322') {
    const L = ['가', '나', '다', '라'], P = L.slice();
    for (let i = 3; i > 0; i--) { const j = R.int(0, i); const t = P[i]; P[i] = P[j]; P[j] = t; }
    const m = x => x.replace(/(^|→ |는 )([가나다라])(?=$| →|이다)/g, (a, p0, c) => p0 + P[L.indexOf(c)]);
    q.figure.input.ops = q.figure.input.ops.map(o => ({ idx: o.idx, label: P[L.indexOf(o.label)] }));
    q.choices = q.choices.map(m);
    q.solution = q.solution.replace(/[가나다라]( → [가나다라]){3}/g, x => x.split(' → ').map(c => P[L.indexOf(c)]).join(' → '));
    return q;
  }
  if (id !== 'w50301') return q;
  const rows = q.figure.input.lines.map(l => l.replace(/^[가나]\. /, '').split(' = '));
  const val = e => Function('return ' + e.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'))();
  const tex = (e, v) => '$' + e.replace(/×/g, '\\times ').replace(/÷/g, '\\div ').replace(/−/g, '-') + ' = ' + v + '$';
  const good = rows.find(r => val(r[0]) === +r[1]), bad = rows.find(r => val(r[0]) !== +r[1]);
  const g = +good[1], b = val(bad[0]);
  const all = [tex(good[0], g), tex(bad[0], bad[1]), tex(good[0], g + 2), tex(good[0], g + 10), tex(bad[0], b + 2)];
  const order = [0, 1, 2, 3, 4];
  for (let i = 4; i > 0; i--) { const j = R.int(0, i); const t = order[i]; order[i] = order[j]; order[j] = t; }
  return { question: '바르게 계산한 것을 고르세요.', choices: order.map(i => all[i]), answer: order.indexOf(0) + 1, solution: q.solution.replace(/바르게 계산한 것은 [가나]이다\./, '바르게 계산한 것은 ' + tex(good[0], g) + '이다.') };
}
REGISTER((function (H) {
  const T = [];

  // 묶음 1: 문항 1, 2 (3단계)
  T.push({
    id: 'w50301',
    name: '덧셈·뺄셈, 곱셈·나눗셈에서 바르게 계산한 것 찾기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      let b, c, d, p, q, r;
      if (R.int(0, 1) === 0) {
        b = R.int(6, 15);
        c = R.int(6, 15);
        d = R.int(b + c + 5, 65);
        q = R.int(3, 9);
        const quot = R.int(4, 12);
        p = q * quot;
        r = R.int(2, 6);
        const wrongAns = d - b + c;
        const rightAns = quot * r;
        const line1 = `${d} − (${b} + ${c}) = ${wrongAns}`;
        const line2 = `${p} ÷ ${q} × ${r} = ${rightAns}`;
        const rightIsGa = R.int(0, 1) === 0;
        const ga = rightIsGa ? line2 : line1;
        const na = rightIsGa ? line1 : line2;
        const ansStr = rightIsGa ? '가' : '나';

        const w1 = `${d} − (${b} + ${c}) = ${d - (b + c) + R.pick([-2, 2, 4])}`;
        const w2 = `${p} ÷ ${q} × ${r} = ${rightAns + R.pick([-r, r, 2])}`;
        const w3 = `${d} − ${b} + ${c} = ${d - (b + c)}`;

        return {
          question: '바르게 계산한 것을 찾아 기호를 고르세요.',
          figure: {
            tool: 'drawCalcBoxE156H',
            input: { mode: 'box', lines: [`가. ${ga}`, `나. ${na}`], align: 'left' }
          },
          ...H.choices(R, ansStr, [
            rightIsGa ? '나' : '가',
            `가 (${w1})`,
            `나 (${w2})`,
            `가 (${w3})`,
            '모두 바르다'
          ]),
          solution: `$${d} - (${b} + ${c}) = ${d} - ${b + c} = ${d - (b + c)}$이고, $${p} \\div ${q} \\times ${r} = ${quot} \\times ${r} = ${rightAns}$이므로 바르게 계산한 것은 ${ansStr}이다.`
        };
      } else {
        q = R.int(2, 6);
        r = R.int(3, 9) * q;
        const mult = R.int(2, 6);
        p = (r / q) * mult;
        while ((p * q) % r !== 0 || p * q === r) {
          p += r / q;
        }
        const realVal1 = (p * q) / r;
        const wrongVal1 = realVal1 + R.pick([5, 10, 3, 6]);

        b = R.int(12, 28);
        c = R.int(5, 15);
        d = R.int(b + c + 10, 70);
        const rightVal2 = d - (b + c);

        const line1 = `${p} × ${q} ÷ ${r} = ${wrongVal1}`;
        const line2 = `${d} − (${b} + ${c}) = ${rightVal2}`;
        const rightIsGa = R.int(0, 1) === 0;
        const ga = rightIsGa ? line2 : line1;
        const na = rightIsGa ? line1 : line2;
        const ansStr = rightIsGa ? '가' : '나';

        return {
          question: '바르게 계산한 것을 찾아 기호를 고르세요.',
          figure: {
            tool: 'drawCalcBoxE156H',
            input: { mode: 'box', lines: [`가. ${ga}`, `나. ${na}`], align: 'left' }
          },
          ...H.choices(R, ansStr, [
            rightIsGa ? '나' : '가',
            `가 ($${p} \\times ${q} \\div ${r} = ${realVal1 + 2}$)`,
            `나 ($${d} - (${b} + ${c}) = ${d - b + c}$)`,
            `가 ($${d} - (${b} + ${c}) = ${rightVal2 + 10}$)`,
            '모두 틀렸다'
          ]),
          solution: `$${p} \\times ${q} \\div ${r} = ${p * q} \\div ${r} = ${realVal1}$이고, $${d} - (${b} + ${c}) = ${d} - ${b + c} = ${rightVal2}$이므로 바르게 계산한 것은 ${ansStr}이다.`
        };
      }
    }
  });

  // 묶음 2: 문항 3, 4 (3단계) & 묶음 10: 문항 18 (2단계)
  // 단계가 다르므로 분리 (문항 3, 4는 level 3 / 문항 18은 level 2)
  T.push({
    id: 'w50302',
    name: '곱셈과 나눗셈의 혼합 계산 순서 빈칸 채우기 (3단계)',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const isDivFirst = R.int(0, 1) === 0;
      let a, b, c, step1, step2, op1, op2;
      if (isDivFirst) {
        b = R.int(3, 9);
        step1 = R.int(4, 15);
        a = b * step1;
        c = R.int(2, 9);
        step2 = step1 * c;
        op1 = '÷';
        op2 = '×';
      } else {
        a = R.int(3, 9);
        b = R.int(6, 18);
        step1 = a * b;
        const divs = H.divisors(step1).filter(d => d >= 2 && d <= 9 && d !== a && d !== b);
        c = divs.length ? R.pick(divs) : 2;
        if (step1 % c !== 0) {
          b *= c;
          step1 = a * b;
        }
        step2 = step1 / c;
        op1 = '×';
        op2 = '÷';
      }

      const correct = `㉠ ${step1}, ㉡ ${step2}`;
      const wrongs = [
        `㉠ ${step2}, ㉡ ${step1}`,
        `㉠ ${step1 + b}, ㉡ ${step2 + c}`,
        `㉠ ${isDivFirst ? b * c : Math.max(1, Math.floor(b / c))}, ㉡ ${step2 + 3}`,
        `㉠ ${step1}, ㉡ ${step2 + R.pick([-2, 2, 4])}`,
        `㉠ ${step1 + R.pick([-1, 1, 3])}, ㉡ ${step2}`
      ];

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderCalcE156H',
          input: {
            mode: 'brackets',
            tokens: [String(a), op1, String(b), op2, String(c)],
            brackets: [{ from: 0, to: 2 }, { from: 'step1', to: 4 }],
            rhsLines: [`= [㉠] ${op2} ${c}`, '= [㉡]']
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `앞에서부터 차례대로 계산하면 $${a} ${op1 === '÷' ? '\\div' : '\\times'} ${b} = ${step1}$이므로 ㉠은 $${step1}$이고, $${step1} ${op2 === '÷' ? '\\div' : '\\times'} ${c} = ${step2}$이므로 ㉡은 $${step2}$이다.`
      };
    }
  });

  // 묶음 3, 4, 5, 6, 14: 문항 5, 6, 7, 8, 9, 10, 11, 22 (모두 2단계, 괄호 없는 곱셈·나눗셈 혼합 계산)
  // 문항 5,6,7,8 (나눗셈 먼저), 문항 9,10,11,22 (곱셈 먼저) -> 형식·수범위에 따라 묶음별로 생성기 구성
  T.push({
    id: 'w50303',
    name: '나눗셈이 앞에 있는 곱셈과 나눗셈의 혼합 계산',
    pages: [5, 6, 7, 8],
    level: 2,
    gen(R) {
      const b = R.int(2, 9);
      const q = R.int(3, 12);
      const a = b * q;
      const c = R.int(2, 9);
      const ans = q * c;
      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} ÷ ${b} × ${c}`] }
        },
        answer: ans,
        solution: `앞에서부터 차례대로 계산하면 $${a} \\div ${b} \\times ${c} = ${q} \\times ${c} = ${ans}$이다.`
      };
    }
  });

  // 묶음 5, 6, 14: 문항 9, 10, 11, 22 (2단계, 곱셈이 앞에 있는 곱셈·나눗셈 혼합 계산)
  T.push({
    id: 'w50304',
    name: '곱셈이 앞에 있는 곱셈과 나눗셈의 혼합 계산',
    pages: [9, 10, 11, 22],
    level: 2,
    gen(R) {
      const ans = R.int(6, 25);
      const c = R.int(6, 40);
      const prod = ans * c;
      const divs = H.divisors(prod).filter(d => d >= 4 && d <= 35 && prod / d >= 4 && prod / d <= 35);
      let a, b;
      if (divs.length > 0) {
        a = R.pick(divs);
        b = prod / a;
      } else {
        a = ans;
        b = c;
      }
      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} × ${b} ÷ ${c}`] }
        },
        answer: ans,
        solution: `앞에서부터 차례대로 계산하면 $${a} \\times ${b} \\div ${c} = ${a * b} \\div ${c} = ${ans}$이다.`
      };
    }
  });

  // 묶음 7: 문항 12, 13 (3단계, 계산 결과의 크기 비교)
  T.push({
    id: 'w50305',
    name: '곱셈과 나눗셈 혼합 계산 결과의 크기 비교',
    pages: [12, 13],
    level: 3,
    gen(R) {
      function makeExpr() {
        if (R.int(0, 1) === 0) {
          const c = R.int(3, 15);
          const ans = R.int(8, 35);
          const prod = c * ans;
          const divs = H.divisors(prod).filter(d => d >= 3 && d <= 40 && prod / d >= 3 && prod / d <= 40);
          const a = divs.length ? R.pick(divs) : ans;
          const b = prod / a;
          return { str: `${a} × ${b} ÷ ${c}`, tex: `${a} \\times ${b} \\div ${c}`, val: ans, step1: a * b };
        } else {
          const b = R.int(2, 12);
          const q = R.int(4, 25);
          const a = b * q;
          const c = R.int(2, 9);
          return { str: `${a} ÷ ${b} × ${c}`, tex: `${a} \\div ${b} \\times ${c}`, val: q * c, step1: q };
        }
      }

      const left = makeExpr();
      let right = makeExpr();
      let tries = 0;
      while (right.str === left.str && tries < 10) {
        right = makeExpr();
        tries++;
      }

      const cmp = left.val > right.val ? '>' : left.val < right.val ? '<' : '=';
      const correct = `$${left.tex} ${cmp} ${right.tex}$`;
      const otherCmps = ['>', '=', '<'].filter(x => x !== cmp);

      const wrongs = [
        `$${left.tex} ${otherCmps[0]} ${right.tex}$`,
        `$${left.tex} ${otherCmps[1]} ${right.tex}$`,
        `$${left.tex} = ${left.val + R.pick([2, 3, 5])}$`,
        `$${right.tex} = ${right.val + R.pick([3, 4, 6])}$`,
        `$${left.tex} ${cmp === '>' ? '<' : '>'} ${left.val}$`
      ];

      return {
        question: '두 식의 계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawExprBoxE158H',
          input: { mode: 'circleCompare', expr: `${left.str} ○ ${right.str}` }
        },
        ...H.choices(R, correct, wrongs),
        solution: `$${left.tex} = ${left.val}$이고, $${right.tex} = ${right.val}$이므로 $${left.val} ${cmp} ${right.val}$이다.`
      };
    }
  });

  // 묶음 8: 문항 14, 15 (4단계, 곱셈과 나눗셈 문장제)
  T.push({
    id: 'w50306',
    name: '곱셈과 나눗셈의 혼합 계산 실생활 문제',
    pages: [14, 15],
    level: 4,
    gen(R) {
      const items = [
        { item: '사탕', pack: '봉지', unit: '개' },
        { item: '초콜릿', pack: '상자', unit: '개' },
        { item: '쿠키', pack: '봉지', unit: '개' },
        { item: '연필', pack: '타', unit: '자루' },
        { item: '색종이', pack: '묶음', unit: '장' },
        { item: '구슬', pack: '주머니', unit: '개' }
      ];
      const it = R.pick(items);
      const c = R.int(3, 9);
      const mult = R.int(3, 8);
      const a = c * mult;
      const b = R.int(12, 48);
      const ans = (a * b) / c;

      return {
        question: `${it.item}${H.josa(it.item, '이가')} 한 ${it.pack}에 $${a}$${it.unit}씩 들어 있습니다. ${it.item} $${b}$${it.pack}${H.josa(it.pack, '을를')} $${c}$명의 어린이에게 똑같이 나누어 주려고 합니다. 한 사람에게 몇 ${it.unit}씩 나누어 줄 수 있는지 구하세요.`,
        answer: ans,
        solution: `전체 ${it.item}의 수는 $${a} \\times ${b} = ${a * b}$(${it.unit})이므로 한 사람에게 $${a} \\times ${b} \\div ${c} = ${ans}$(${it.unit})씩 나누어 줄 수 있다.`
      };
    }
  });

  // 묶음 9: 문항 16, 17 (3단계, 계산이 잘못된 곳을 찾아 바르게 계산하기)
  T.push({
    id: 'w50307',
    name: '곱셈과 나눗셈 혼합 계산에서 잘못된 곳 바르게 고치기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const b = R.int(2, 6);
      const c = R.int(2, 6);
      const bc = b * c;
      const k = R.int(2, 6);
      const a = bc * k;
      const wrongStep1 = bc;
      const wrongAns = k;
      const rightStep1 = a / b;
      const rightAns = rightStep1 * c;

      const correct = `㉠ ${rightStep1}, ㉡ ${rightAns}`;
      const wrongs = [
        `㉠ ${wrongStep1}, ㉡ ${wrongAns}`,
        `㉠ ${rightStep1}, ㉡ ${rightAns + b}`,
        `㉠ ${wrongStep1}, ㉡ ${rightAns}`,
        `㉠ ${rightStep1 + c}, ㉡ ${rightAns}`,
        `㉠ ${rightAns}, ㉡ ${rightStep1}`
      ];

      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [
              `${a} ÷ ${b} × ${c} = ${a} ÷ ${wrongStep1} = ${wrongAns}`,
              `${a} ÷ ${b} × ${c} = [㉠] × ${c} = [㉡]`
            ],
            arrowDown: [`${a} ÷ ${b} × ${c} = [㉠] × ${c} = [㉡]`]
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `곱셈과 나눗셈이 섞여 있는 식은 앞에서부터 차례대로 계산해야 한다. $${a} \\div ${b} = ${rightStep1}$이므로 ㉠은 $${rightStep1}$이고, $${rightStep1} \\times ${c} = ${rightAns}$이므로 ㉡은 $${rightAns}$이다.`
      };
    }
  });

  // 묶음 10: 문항 18 (2단계)
  T.push({
    id: 'w50308',
    name: '곱셈과 나눗셈의 혼합 계산 순서 빈칸 채우기 (2단계)',
    pages: [18],
    level: 2,
    gen(R) {
      const b = R.int(3, 9);
      const step1 = R.int(4, 12);
      const a = b * step1;
      const c = R.int(2, 9);
      const step2 = step1 * c;

      const correct = `㉠ ${step1}, ㉡ ${step2}`;
      const wrongs = [
        `㉠ ${step2}, ㉡ ${step1}`,
        `㉠ ${b * c}, ㉡ ${step2}`,
        `㉠ ${step1}, ㉡ ${step2 + c}`,
        `㉠ ${step1 + 1}, ㉡ ${step2 + c}`,
        `㉠ ${step1}, ㉡ ${step1 + c}`
      ];

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderCalcE156H',
          input: {
            mode: 'brackets',
            tokens: [String(a), '÷', String(b), '×', String(c)],
            brackets: [{ from: 0, to: 2 }, { from: 'step1', to: 4 }],
            rhsLines: [`= [㉠] × ${c}`, '= [㉡]']
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `앞에서부터 차례대로 계산하면 $${a} \\div ${b} = ${step1}$이므로 ㉠은 $${step1}$이고, $${step1} \\times ${c} = ${step2}$이므로 ㉡은 $${step2}$이다.`
      };
    }
  });

  // 묶음 11: 문항 19 (2단계, 트리형 곱셈·나눗셈 순서)
  T.push({
    id: 'w50309',
    name: '곱셈과 나눗셈의 혼합 계산 순서 (가지 그림)',
    pages: [19],
    level: 2,
    gen(R) {
      const b = R.int(3, 9);
      const step1 = R.int(6, 16);
      const a = b * step1;
      const c = R.int(3, 12);
      const step2 = step1 * c;

      const correct = `㉠ ${step1}, ㉡ ${step2}`;
      const wrongs = [
        `㉠ ${step2}, ㉡ ${step1}`,
        `㉠ ${b * c}, ㉡ ${step2}`,
        `㉠ ${step1}, ㉡ ${step2 + step1}`,
        `㉠ ${step1 + 2}, ㉡ ${step2}`,
        `㉠ ${step1}, ㉡ ${step1 + c}`
      ];

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderCalcE156H',
          input: {
            mode: 'tree',
            tokens: [String(a), '÷', String(b), '×', String(c)],
            aIdx: 0,
            bIdx: 2,
            box1: '㉠',
            cIdx: 4,
            box2: '㉡',
            rhsBlank: '㉡'
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `앞에서부터 차례대로 계산하면 $${a} \\div ${b} = ${step1}$이므로 ㉠은 $${step1}$이고, $${step1} \\times ${c} = ${step2}$이므로 ㉡은 $${step2}$이다.`
      };
    }
  });

  // 묶음 12: 문항 20 (2단계, 괄호가 있는 곱셈·나눗셈 순서 괄호 도식)
  T.push({
    id: 'w50310',
    name: '괄호가 있는 곱셈과 나눗셈의 계산 순서 빈칸 채우기',
    pages: [20],
    level: 2,
    gen(R) {
      const b = R.int(2, 6);
      const c = R.int(3, 8);
      const step1 = b * c;
      const step2 = R.int(3, 9);
      const a = step1 * step2;

      const correct = `㉠ ${step1}, ㉡ ${step2}`;
      const wrongs = [
        `㉠ ${step2}, ㉡ ${step1}`,
        `㉠ ${b + c}, ㉡ ${step2}`,
        `㉠ ${step1}, ㉡ ${step2 + 2}`,
        `㉠ ${step1 + b}, ㉡ ${step2}`,
        `㉠ ${Math.floor(a / b)}, ㉡ ${step2 * c}`
      ];

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderCalcE156H',
          input: {
            mode: 'brackets',
            tokens: [String(a), '÷', `(${b}`, '×', `${c})`],
            brackets: [{ from: 2, to: 4 }, { from: 0, to: 'step1' }],
            rhsLines: [`= ${a} ÷ [㉠]`, '= [㉡]']
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `( ) 안을 먼저 계산하면 $${b} \\times ${c} = ${step1}$이므로 ㉠은 $${step1}$이고, $${a} \\div ${step1} = ${step2}$이므로 ㉡은 $${step2}$이다.`
      };
    }
  });

  // 묶음 13: 문항 21 (2단계, 괄호가 있는 곱셈·나눗셈 트리형)
  T.push({
    id: 'w50311',
    name: '괄호가 있는 곱셈과 나눗셈의 계산 순서 (가지 그림)',
    pages: [21],
    level: 2,
    gen(R) {
      const a = R.int(3, 9);
      const c = R.int(3, 9);
      const step1 = R.int(8, 22);
      const b = c * step1;
      const step2 = a * step1;

      const correct = `㉠ ${step1}, ㉡ ${step2}`;
      const wrongs = [
        `㉠ ${step2}, ㉡ ${step1}`,
        `㉠ ${step1}, ㉡ ${step2 + a}`,
        `㉠ ${step1 + 2}, ㉡ ${step2}`,
        `㉠ ${a * c}, ㉡ ${step2}`,
        `㉠ ${step1}, ㉡ ${a + step1}`
      ];

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderCalcE156H',
          input: {
            mode: 'tree',
            tokens: [String(a), '×', `(${b}`, '÷', `${c})`],
            aIdx: 2,
            bIdx: 4,
            box1: '㉠',
            cIdx: 0,
            box2: '㉡',
            rhsBlank: '㉡'
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `( ) 안을 먼저 계산하면 $${b} \\div ${c} = ${step1}$이므로 ㉠은 $${step1}$이고, $${a} \\times ${step1} = ${step2}$이므로 ㉡은 $${step2}$이다.`
      };
    }
  });

  // 묶음 15, 16: 문항 23, 24 (2단계, a × (b ÷ c) 계산하기)
  T.push({
    id: 'w50312',
    name: '괄호 안에 나눗셈이 있는 곱셈과 나눗셈의 혼합 계산',
    pages: [23, 24],
    level: 2,
    gen(R) {
      const a = R.int(6, 19);
      const c = R.int(3, 9);
      const q = R.int(5, 16);
      const b = c * q;
      const ans = a * q;

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} × (${b} ÷ ${c})`] }
        },
        answer: ans,
        solution: `( ) 안을 먼저 계산하면 $${a} \\times (${b} \\div ${c}) = ${a} \\times ${q} = ${ans}$이다.`
      };
    }
  });

  // 묶음 17: 문항 25 (2단계, a ÷ (b × c) 계산하기)
  T.push({
    id: 'w50313',
    name: '괄호 안에 곱셈이 있는 곱셈과 나눗셈의 혼합 계산',
    pages: [25],
    level: 2,
    gen(R) {
      const b = R.int(3, 9);
      const c = R.int(4, 12);
      const prod = b * c;
      const ans = R.int(2, 9);
      const a = prod * ans;

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} ÷ (${b} × ${c})`] }
        },
        answer: ans,
        solution: `( ) 안을 먼저 계산하면 $${a} \\div (${b} \\times ${c}) = ${a} \\div ${prod} = ${ans}$이다.`
      };
    }
  });

  // 묶음 18: 문항 26, 27 (3단계, 선 잇기 -> 두 식의 계산 결과를 차례로 짝 짓기)
  T.push({
    id: 'w50314',
    name: '괄호가 있는 식과 없는 식의 계산 결과 찾기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const b = R.int(3, 8);
      const c = R.int(2, 5);
      const bc = b * c;
      const k = R.int(3, 9);
      const a = bc * k;
      const ans1 = k; // a ÷ (b × c)

      let p, q, r, ans2, expr2, tex2;
      if (R.int(0, 1) === 0) {
        r = R.int(2, 6);
        const mult = R.int(2, 6);
        p = r * mult;
        q = R.int(3, 7);
        ans2 = (p * q) / r;
        expr2 = `${p} × ${q} ÷ ${r}`;
        tex2 = `${p} \\times ${q} \\div ${r}`;
      } else {
        q = R.int(3, 9);
        const quot = R.int(4, 12);
        p = q * quot;
        r = R.int(2, 6);
        ans2 = quot * r;
        expr2 = `${p} ÷ ${q} × ${r}`;
        tex2 = `${p} \\div ${q} \\times ${r}`;
      }

      const wrongVal = (a / b) * c;
      const correct = `(1) ${ans1}, (2) ${ans2}`;
      const wrongs = [
        `(1) ${ans2}, (2) ${ans1}`,
        `(1) ${wrongVal}, (2) ${ans2}`,
        `(1) ${ans1}, (2) ${ans2 + R.pick([3, 5, -2])}`,
        `(1) ${wrongVal}, (2) ${ans1}`,
        `(1) ${ans1 + c}, (2) ${ans2}`
      ];

      return {
        question: '(1), (2)의 계산 결과를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'labeledList',
            items: [
              { label: '(1)', text: `${a} ÷ (${b} × ${c})` },
              { label: '(2)', text: expr2 }
            ]
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `(1) $${a} \\div (${b} \\times ${c}) = ${a} \\div ${bc} = ${ans1}$이고, (2) $${tex2} = ${ans2}$이다.`
      };
    }
  });

  // 묶음 19: 문항 28, 29 (4단계, 문제를 하나의 식으로 나타내기)
  T.push({
    id: 'w50315',
    name: '문제를 곱셈과 나눗셈의 혼합 계산식으로 나타내기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const names = ['주원', '민호', '서연', '지후', '하은', '도윤'];
      const items = [
        { name: '붙임 딱지', unit: '장' },
        { name: '클립', unit: '개' },
        { name: '색종이', unit: '장' },
        { name: '사탕', unit: '개' },
        { name: '연필', unit: '자루' }
      ];
      const person = R.pick(names);
      const it = R.pick(items);
      const b = R.int(3, 6);
      let c = R.int(4, 8);
      if (c === b) c = b + 2;
      const perStudent = R.int(2, 6);
      const a = b * c * perStudent;

      const useParen = R.int(0, 1) === 0;
      const correct = useParen
        ? `$${a} \\div (${b} \\times ${c})$`
        : `$${a} \\div ${c} \\div ${b}$`;

      const wrongs = [
        `$${a} \\div ${c} \\times ${b}$`,
        `$${a} \\div ${b} \\times ${c}$`,
        `$${a} \\times (${b} \\times ${c})$`,
        `$${a} \\div (${b} + ${c})$`,
        `$${a} \\times ${b} \\div ${c}$`
      ];

      return {
        question: '다음 문제를 하나의 식으로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `${person}${H.josa(person, '은는') === '은' ? '이네' : '네'} 반 학생은 ${b}명씩 ${c}모둠입니다.`,
              `${it.name} ${a}${it.unit}${H.josa(it.unit, '을를')} ${person}${H.josa(person, '은는') === '은' ? '이네' : '네'} 반 학생들에게`,
              `똑같이 나누어 주려고 합니다.`,
              `한 사람에게 몇 ${it.unit}씩 나누어 주면 됩니까?`
            ]
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `전체 학생 수는 $${b} \\times ${c} = ${b * c}$(명)이므로 한 사람에게 나누어 줄 ${it.name} 수를 식으로 나타내면 ${correct}(또는 $${useParen ? `${a} \\div ${c} \\div ${b}` : `${a} \\div (${b} \\times ${c})`}$)이다.`
      };
    }
  });

  // 묶음 20: 문항 30, 31 (4단계, 모둠별 나누어 줄 물건 수 구하기)
  T.push({
    id: 'w50316',
    name: '모둠 수를 구하여 필요한 물건의 수 구하기',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const names = ['미진', '나리', '현우', '수빈', '태민', '유진'];
      const items = [
        { name: '찰흙', unit: '덩이' },
        { name: '색종이', unit: '장' },
        { name: '도화지', unit: '장' },
        { name: '가위', unit: '개' },
        { name: '풀', unit: '개' }
      ];
      const person = R.pick(names);
      const it = R.pick(items);
      const b = R.int(3, 6);
      const groups = R.int(5, 9);
      const a = b * groups;
      const c = R.int(4, 12);
      const ans = groups * c;

      return {
        question: `${person}${H.josa(person, '은는') === '은' ? '이네' : '네'} 반 학생 $${a}$명을 $${b}$명씩 모둠으로 만들었습니다. 각 모둠에 ${it.name}${H.josa(it.name, '을를')} $${c}$${it.unit}씩 나누어 주려면 필요한 ${it.name}${H.josa(it.name, '은는')} 모두 몇 ${it.unit}인지 구하세요.`,
        answer: ans,
        solution: `모둠 수는 $${a} \\div ${b} = ${groups}$(모둠)이므로 필요한 ${it.name}${H.josa(it.name, '은는')} 모두 $${a} \\div ${b} \\times ${c} = ${ans}$(${it.unit})이다.`
      };
    }
  });

  // 묶음 21: 문항 32, 33 (2단계, 식을 계산하는 순서를 바르게 설명한 것 찾기)
  T.push({
    id: 'w50317',
    name: '괄호가 있는 혼합 계산의 계산 순서 설명 찾기',
    pages: [32, 33],
    level: 2,
    gen(R) {
      let exprStr, rightDesc, wrongDesc1, wrongDesc2, wrongDesc3, wrongDesc4;
      if (R.int(0, 1) === 0) {
        const b = R.int(6, 15);
        const c = R.int(4, 12);
        const sum = b + c;
        const q = R.int(2, 5);
        const a = sum * q;
        const d = R.int(a + 10, 80);
        exprStr = `${d} − ${a} ÷ (${b} + ${c})`;
        rightDesc = `( ) 안에 있는 $${b} + ${c}$${H.josa(c, '을를')} 가장 먼저 계산합니다.`;
        wrongDesc1 = `앞에서부터 차례대로 $${d} - ${a}$${H.josa(a, '을를')} 먼저 계산합니다.`;
        wrongDesc2 = `나눗셈인 $${a} \\div ${b}$${H.josa(b, '을를')} 가장 먼저 계산합니다.`;
        wrongDesc3 = `$${d} - ${a}$${H.josa(a, '을를')} 계산한 뒤 $${b} + ${c}$${H.josa(c, '을를')} 계산합니다.`;
        wrongDesc4 = `뒤에서부터 차례대로 계산합니다.`;
      } else {
        const b = R.int(4, 15);
        const q = R.int(3, 9);
        const diff = b * R.int(2, 6);
        const a = diff + b;
        const c = R.int(5, 20);
        exprStr = `(${a} − ${b}) ÷ ${diff / R.int(2, 3) || 2} + ${c}`;
        const div = H.divisors(diff).filter(x => x >= 2 && x <= 9)[0] || 2;
        exprStr = `(${a} − ${b}) ÷ ${div} + ${c}`;
        rightDesc = `( ) 안에 있는 $${a} - ${b}$${H.josa(b, '을를')} 가장 먼저 계산합니다.`;
        wrongDesc1 = `$${div} + ${c}$${H.josa(c, '을를')} 가장 먼저 계산합니다.`;
        wrongDesc2 = `$${b} \\div ${div}$${H.josa(div, '을를')} 가장 먼저 계산합니다.`;
        wrongDesc3 = `덧셈을 나눗셈보다 먼저 계산합니다.`;
        wrongDesc4 = `뒤에서부터 차례대로 계산합니다.`;
      }

      return {
        question: '식을 계산하는 순서를 바르게 설명한 것을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [exprStr] }
        },
        ...H.choices(R, rightDesc, [wrongDesc1, wrongDesc2, wrongDesc3, wrongDesc4]),
        solution: `( )가 있는 식은 ( ) 안을 가장 먼저 계산해야 한다.`
      };
    }
  });

  // 묶음 22: 문항 34, 35, 36, 37 (3단계, 괄호가 있는 사칙 혼합 계산)
  T.push({
    id: 'w50318',
    name: '괄호가 있는 자연수의 혼합 계산',
    pages: [34, 35, 36, 37],
    level: 3,
    gen(R) {
      if (R.int(0, 1) === 0) {
        const a = R.int(10, 35);
        const c = R.int(6, 19);
        const diff = R.int(5, 15);
        const b = c + diff;
        const d = R.int(3, 8);
        const ans = a + diff * d;
        return {
          question: '계산을 하세요.',
          figure: {
            tool: 'drawCalcBoxE156H',
            input: { mode: 'box', lines: [`${a} + (${b} − ${c}) × ${d}`] }
          },
          answer: ans,
          solution: `( ) 안을 먼저 계산하면 $${a} + (${b} - ${c}) \\times ${d} = ${a} + ${diff} \\times ${d} = ${a} + ${diff * d} = ${ans}$이다.`
        };
      } else {
        const a = R.int(3, 12);
        const b = R.int(4, 12);
        const sum = a + b;
        const c = R.int(3, 7);
        const prod = sum * c;
        const d = R.int(10, prod - 5);
        const ans = prod - d;
        return {
          question: '계산을 하세요.',
          figure: {
            tool: 'drawCalcBoxE156H',
            input: { mode: 'box', lines: [`(${a} + ${b}) × ${c} − ${d}`] }
          },
          answer: ans,
          solution: `( ) 안을 먼저 계산하면 $(${a} + ${b}) \\times ${c} - ${d} = ${sum} \\times ${c} - ${d} = ${prod} - ${d} = ${ans}$이다.`
        };
      }
    }
  });

  // 묶음 23: 문항 38, 39 (3단계, 계산 결과가 다른 것 찾기)
  T.push({
    id: 'w50319',
    name: '혼합 계산에서 계산 결과가 다른 식 찾기',
    pages: [38, 39],
    level: 3,
    gen(R) {
      const target = R.int(12, 25);

      // 4개는 target과 같고 1개만 다르게 구성
      const c1 = R.int(2, 6);
      const b1 = R.int(3, 8);
      const a1 = target - b1 * c1;
      const e1 = a1 > 0
        ? `$${a1} + ${b1} \\times ${c1}$`
        : `$${target + b1 * c1} - ${b1} \\times ${c1}$`;

      const d2 = R.int(3, 7);
      const q2 = R.int(3, 9);
      const b2 = d2 * q2;
      const a2 = target + q2;
      const e2 = `$${a2} - ${b2} \\div ${d2}$`;

      const p3 = R.int(3, 8);
      const q3 = R.int(2, 6);
      const m3 = R.int(2, 3);
      const a3 = target + (p3 + q3) * m3;
      const e3 = `$${a3} - (${p3} + ${q3}) \\times ${m3}$`;

      const sub4 = R.int(4, 9);
      const div4 = R.int(3, 7);
      const q4 = R.int(3, 6);
      const num4 = div4 * q4;
      const add4 = target - q4;
      const e4 = add4 > 0
        ? `$${num4} \\div (${div4 + sub4} - ${sub4}) + ${add4}$`
        : `$${num4 + div4 * Math.abs(add4)} \\div (${div4 + sub4} - ${sub4}) - ${Math.abs(add4)}$`;

      // 정답 (계산 결과가 다른 식)
      const diffTarget = target + R.pick([6, 8, -4, 10]);
      const dw = R.int(3, 6);
      const qw = R.int(4, 9);
      const bw = dw * qw;
      const aw = diffTarget + qw;
      const correctExpr = `$${aw} - ${bw} \\div ${dw}$`;

      return {
        question: '계산 결과가 다른 하나를 고르세요.',
        ...H.choices(R, correctExpr, [e1, e2, e3, e4]),
        solution: `${correctExpr}의 계산 결과는 $${diffTarget}$이고, 나머지 식의 계산 결과는 모두 $${target}$이다.`
      };
    }
  });

  // 묶음 24: 문항 40, 41 (3단계, 등식이 성립하도록 ( ) 묶기)
  T.push({
    id: 'w50320',
    name: '등식이 성립하도록 알맞은 곳에 괄호 넣기',
    pages: [40, 41],
    level: 3,
    gen(R) {
      if (R.int(0, 1) === 0) {
        // a - b ÷ (c + d) = ans
        const c = R.int(2, 6);
        const d = R.int(2, 6);
        const sum = c + d;
        let q = R.int(3, 8);
        if (q === c) q = c + 1;
        const b = sum * q;
        while (b % c === 0) {
          // 괄호 없을 때와 결과가 확실히 다르게
          break;
        }
        const a = R.int(b + 10, 80);
        const ans = a - q;

        const correct = `$${a} - ${b} \\div (${c} + ${d}) = ${ans}$`;
        const wrongs = [
          `$(${a} - ${b}) \\div ${c} + ${d} = ${ans}$`,
          `$${a} - (${b} \\div ${c}) + ${d} = ${ans}$`,
          `$(${a} - ${b} \\div ${c}) + ${d} = ${ans}$`,
          `$${a} - (${b} \\div ${c} + ${d}) = ${ans}$`
        ];

        return {
          question: '다음 등식이 성립하도록 알맞은 곳에 ( )를 표시한 것을 고르세요.',
          figure: {
            tool: 'drawCalcBoxE156H',
            input: { mode: 'box', lines: [`${a} − ${b} ÷ ${c} + ${d} = ${ans}`] }
          },
          ...H.choices(R, correct, wrongs),
          solution: `$${a} - ${b} \\div (${c} + ${d}) = ${a} - ${b} \\div ${sum} = ${a} - ${q} = ${ans}$이므로 $${c} + ${d}$에 ( )를 표시해야 한다.`
        };
      } else {
        // a ÷ (b - c) + d = ans
        const c = R.int(6, 15);
        const diff = R.int(3, 8);
        const b = c + diff;
        const q = R.int(4, 12);
        const a = diff * q;
        const d = R.int(15, 45);
        const ans = q + d;

        const correct = `$${a} \\div (${b} - ${c}) + ${d} = ${ans}$`;
        const wrongs = [
          `$(${a} \\div ${b}) - ${c} + ${d} = ${ans}$`,
          `$${a} \\div ${b} - (${c} + ${d}) = ${ans}$`,
          `$(${a} \\div ${b} - ${c}) + ${d} = ${ans}$`,
          `$${a} \\div (${b} - ${c} + ${d}) = ${ans}$`
        ];

        return {
          question: '다음 등식이 성립하도록 알맞은 곳에 ( )를 표시한 것을 고르세요.',
          figure: {
            tool: 'drawCalcBoxE156H',
            input: { mode: 'box', lines: [`${a} ÷ ${b} − ${c} + ${d} = ${ans}`] }
          },
          ...H.choices(R, correct, wrongs),
          solution: `$${a} \\div (${b} - ${c}) + ${d} = ${a} \\div ${diff} + ${d} = ${q} + ${d} = ${ans}$이므로 $${b} - ${c}$에 ( )를 표시해야 한다.`
        };
      }
    }
  });

  // 묶음 25: 문항 42, 43 (4단계, 남학생·여학생 모둠 전체 인원 구하기)
  T.push({
    id: 'w50321',
    name: '괄호가 있는 혼합 계산 실생활 문제 (전체 사람 수)',
    pages: [42, 43],
    level: 4,
    gen(R) {
      const names = ['지윤', '정민', '민준', '서현', '하준', '수아'];
      const groups = [
        { place: '반', unit: '모둠', m: '남학생', f: '여학생' },
        { place: '동아리', unit: '팀', m: '남자', f: '여자' },
        { place: '합창단', unit: '모둠', m: '남학생', f: '여학생' }
      ];
      const person = R.pick(names);
      const g = R.pick(groups);
      const a = R.int(3, 8);
      const b = R.int(3, 8);
      const c = R.int(3, 7);
      const ans = (a + b) * c;

      return {
        question: `${person}${H.josa(person, '은는') === '은' ? '이네' : '네'} ${g.place}의 한 ${g.unit}은 ${g.m} $${a}$명, ${g.f} $${b}$명입니다. 모두 $${c}$${g.unit}일 때 ${person}${H.josa(person, '은는') === '은' ? '이네' : '네'} ${g.place} 전체 사람은 몇 명인지 구하세요.`,
        answer: ans,
        solution: `한 ${g.unit}의 사람 수는 $${a} + ${b} = ${a + b}$(명)이므로 전체 사람 수는 $(${a} + ${b}) \\times ${c} = ${ans}$(명)이다.`
      };
    }
  });

  // 묶음 26: 문항 44, 45 (3단계, 계산 순서에 맞게 차례로 기호 고르기)
  T.push({
    id: 'w50322',
    name: '혼합 계산에서 계산 순서에 맞게 기호 나열하기',
    pages: [44, 45],
    level: 3,
    gen(R) {
      if (R.int(0, 1) === 0) {
        // a - b × c + d ÷ e -> 순서: 나(×), 라(÷), 가(−), 다(+)
        const b = R.int(4, 9);
        const c = R.int(3, 8);
        const a = R.int(b * c + 10, 95);
        const e = R.int(3, 9);
        const d = e * R.int(4, 9);
        const expr = `${a} − ${b} × ${c} + ${d} ÷ ${e}`;
        const correct = '나 → 라 → 가 → 다';
        const wrongs = [
          '가 → 나 → 다 → 라',
          '나 → 가 → 라 → 다',
          '라 → 나 → 다 → 가',
          '나 → 다 → 라 → 가',
          '가 → 다 → 나 → 라'
        ];
        return {
          question: '계산 순서에 맞게 기호를 차례로 바르게 나열한 것을 고르세요.',
          figure: {
            tool: 'drawCalcStepE158H',
            input: {
              mode: 'opArrows',
              expr,
              ops: [
                { idx: 1, label: '가' },
                { idx: 3, label: '나' },
                { idx: 5, label: '다' },
                { idx: 7, label: '라' }
              ]
            }
          },
          ...H.choices(R, correct, wrongs),
          solution: `곱셈과 나눗셈을 덧셈과 뺄셈보다 먼저 계산하고, 각각은 앞에서부터 차례대로 계산하므로 계산 순서는 나 → 라 → 가 → 다이다.`
        };
      } else {
        // a + (b + c) × d ÷ e -> 순서: 나(+), 다(×), 라(÷), 가(+)
        const a = R.int(50, 250);
        const b = R.int(2, 7);
        const c = R.int(3, 7);
        const sum = b + c;
        const d = R.int(2, 6);
        const prod = sum * d;
        const divs = H.divisors(prod).filter(x => x >= 2 && x <= 9);
        const e = divs.length ? R.pick(divs) : 2;
        const expr = `${a} + (${b} + ${c}) × ${d} ÷ ${e}`;
        const correct = '나 → 다 → 라 → 가';
        const wrongs = [
          '가 → 나 → 다 → 라',
          '나 → 가 → 다 → 라',
          '나 → 라 → 다 → 가',
          '다 → 라 → 나 → 가',
          '나 → 다 → 가 → 라'
        ];
        return {
          question: '계산 순서에 맞게 기호를 차례로 바르게 나열한 것을 고르세요.',
          figure: {
            tool: 'drawCalcStepE158H',
            input: {
              mode: 'opArrows',
              expr,
              ops: [
                { idx: 1, label: '가' },
                { idx: 3, label: '나' },
                { idx: 5, label: '다' },
                { idx: 7, label: '라' }
              ]
            }
          },
          ...H.choices(R, correct, wrongs),
          solution: `( ) 안을 가장 먼저 계산한 뒤 곱셈과 나눗셈을 앞에서부터 차례대로 계산하고 마지막에 덧셈을 계산하므로 나 → 다 → 라 → 가 순서이다.`
        };
      }
    }
  });

  // 묶음 27: 문항 46, 47 (3단계, 괄호·곱셈·나눗셈·덧셈 혼합 계산 단계별 빈칸)
  T.push({
    id: 'w50323',
    name: '괄호가 있는 혼합 계산의 단계별 빈칸 채우기',
    pages: [46, 47],
    level: 3,
    gen(R) {
      const a = R.int(3, 9);
      const c = R.int(5, 14);
      const step1 = R.int(4, 9); // ㉠ = b - c
      const b = c + step1;
      const step2 = a * step1; // ㉡ = a × ㉠
      const e = R.int(3, 8);
      const step3 = R.int(11, 18); // ㉢ = d ÷ e
      const d = e * step3;
      const step4 = step2 + step3; // ㉣ = ㉡ + ㉢

      const correct = `㉠ ${step1}, ㉡ ${step2}, ㉢ ${step3}, ㉣ ${step4}`;
      const wrongs = [
        `㉠ ${step1}, ㉡ ${step2}, ㉢ ${step3}, ㉣ ${step4 + a}`,
        `㉠ ${step1}, ㉡ ${step3}, ㉢ ${step2}, ㉣ ${step4}`,
        `㉠ ${b + c}, ㉡ ${a * (b + c)}, ㉢ ${step3}, ㉣ ${a * (b + c) + step3}`,
        `㉠ ${step1}, ㉡ ${step2 + a}, ㉢ ${step3}, ㉣ ${step4 + a}`,
        `㉠ ${step1}, ㉡ ${step2}, ㉢ ${step3 + 2}, ㉣ ${step4 + 2}`
      ];

      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderTreeE157H',
          input: {
            mode: 'single',
            tokens: [String(a), '×', `(${b}`, '−', `${c})`, '+', String(d), '÷', String(e)],
            steps: [
              { from: 2, to: 4, label: '①', level: 1 },
              { from: 0, to: 's0', label: '②', level: 2 },
              { from: 6, to: 8, label: '③', level: 1 },
              { from: 's1', to: 's2', label: '④', level: 3 }
            ],
            eqRows: [
              `${a} × [㉠] + ${d} ÷ ${e}`,
              `[㉡] + ${d} ÷ ${e}`,
              `[㉡] + [㉢]`,
              `[㉣]`
            ]
          }
        },
        ...H.choices(R, correct, wrongs),
        solution: `① $${b} - ${c} = ${step1}$이므로 ㉠은 $${step1}$, ② $${a} \\times ${step1} = ${step2}$이므로 ㉡은 $${step2}$, ③ $${d} \\div ${e} = ${step3}$이므로 ㉢은 $${step3}$, ④ $${step2} + ${step3} = ${step4}$이므로 ㉣은 $${step4}$이다.`
      };
    }
  });

  // 묶음 28: 문항 48, 49 (3단계, 사칙연산 혼합 계산 a - b ÷ c + d × e)
  T.push({
    id: 'w50324',
    name: '덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있는 식 계산하기',
    pages: [48, 49],
    level: 3,
    gen(R) {
      const c = R.int(3, 9);
      const q = R.int(6, 15);
      const b = c * q;
      const d = R.int(3, 9);
      const e = R.int(6, 15);
      const prod = d * e;
      const a = R.int(q + 30, 180);
      const ans = a - q + prod;

      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} − ${b} ÷ ${c} + ${d} × ${e}`] }
        },
        answer: ans,
        solution: `나눗셈과 곱셈을 먼저 계산하면 $${a} - ${b} \\div ${c} + ${d} \\times ${e} = ${a} - ${q} + ${prod} = ${a - q} + ${prod} = ${ans}$이다.`
      };
    }
  });

  return {
    unit: 'w503',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(fixQ(t.id, t.gen(H.rng(seed)), H.rng(seed + 7)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w503',e)}}
