// ---- w501
if(!CALLS['w501']){CALLS['w501']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1~4, 단계 2): 덧셈과 뺄셈의 혼합 계산에서 먼저 계산할 부분
  T.push({
    id: 'w50101',
    name: '덧셈과 뺄셈의 혼합 계산 - 먼저 계산하는 부분',
    pages: [1, 2, 3, 4],
    level: 2,
    gen(R) {
      const op1 = R.pick(['+', '-']);
      const op2 = op1 === '+' ? '-' : '+';
      let a = R.int(35, 89), b = R.int(12, 34), c = R.int(12, 39);
      while (a === b || b === c || a === c) {
        b = R.int(12, 34);
        c = R.int(12, 39);
      }
      if (op1 === '-' && a - b + c <= 0) a += 30;
      if (op1 === '+' && a + b - c <= 0) c = R.int(12, a + b - 5);

      const s1 = op1 === '+' ? '+' : '−';
      const s2 = op2 === '+' ? '+' : '−';
      const exprFig = `${a} ${s1} ${b} ${s2} ${c}`;
      const correct = `$${a}${op1}${b}$`;
      const wrongs = [
        `$${a}${op2}${b}$`,
        `$${b}${op2}${c}$`,
        `$${b}${op1}${c}$`,
        `$${a}${op2}${c}$`,
        `$${a}${op1}${c}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식에서 가장 먼저 계산해야 하는 것을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [exprFig], align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `덧셈과 뺄셈이 섞여 있는 식은 앞에서부터 차례대로 계산하므로 ${correct}${H.josa(b, '을를')} 가장 먼저 계산한다.`
      };
    }
  });

  // 묶음 2, 24 (번호 5, 6, 42, 단계 3): 덧셈과 뺄셈의 혼합 계산 순서 빈칸
  T.push({
    id: 'w50102',
    name: '덧셈과 뺄셈의 혼합 계산 - 빈칸 채우기',
    pages: [5, 6, 42],
    level: 3,
    gen(R) {
      const op1 = R.pick(['+', '-']);
      const op2 = op1 === '+' ? '-' : '+';
      let a = R.int(35, 69), b = R.int(12, 29), c = R.int(12, 39);
      let k1 = op1 === '+' ? a + b : a - b;
      if (op2 === '-' && k1 <= c) c = R.int(11, k1 - 5);
      const k2 = op2 === '+' ? k1 + c : k1 - c;

      const s1 = op1 === '+' ? '+' : '−';
      const s2 = op2 === '+' ? '+' : '−';
      const correct = `$${k1}$, $${k2}$`;
      const b2c = op2 === '+' ? b + c : Math.abs(b - c);
      const w1 = op1 === '+' ? a + b2c : Math.abs(a - b2c);
      const wrongs = [
        `$${k1}$, $${op2 === '+' ? Math.abs(k1 - c) : k1 + c}$`,
        `$${b2c}$, $${w1}$`,
        `$${k1 + 10}$, $${k2 + 10}$`,
        `$${k2}$, $${k1}$`,
        `$${k1 - 1}$, $${k2 - 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderCalcE156H',
          input: {
            mode: 'brackets',
            tokens: [String(a), s1, String(b), s2, String(c)],
            brackets: [{ from: 0, to: 2 }, { from: 'step1', to: 4 }],
            rhsLines: [`= [㉠] ${s2} ${c}`, '= [㉡]']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `앞에서부터 차례로 계산하면 $${a}${op1}${b}=${k1}$이므로 ㉠은 $${k1}$이고, $${k1}${op2}${c}=${k2}$이므로 ㉡은 $${k2}$이다.`
      };
    }
  });

  // 묶음 3, 4, 28 (번호 7, 8, 9, 46, 단계 2): 세 수의 덧셈과 뺄셈의 혼합 계산
  T.push({
    id: 'w50103',
    name: '세 수의 덧셈과 뺄셈 혼합 계산',
    pages: [7, 8, 9, 46],
    level: 2,
    gen(R) {
      const op1 = R.pick(['+', '-']);
      const op2 = op1 === '+' ? '-' : '+';
      let a = R.int(24, 79), b = R.int(8, 39), c = R.int(12, 48);
      if (op1 === '-' && a <= b) a = b + R.int(12, 35);
      const step1 = op1 === '+' ? a + b : a - b;
      if (op2 === '-' && step1 <= c) c = R.int(8, step1 - 5);
      const ans = op2 === '+' ? step1 + c : step1 - c;

      const s1 = op1 === '+' ? '+' : '−';
      const s2 = op2 === '+' ? '+' : '−';
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} ${s1} ${b} ${s2} ${c}`], align: 'center' }
        },
        answer: ans,
        solution: `앞에서부터 차례로 계산하면 $${a}${op1}${b}${op2}${c}=${step1}${op2}${c}=${ans}$이다.`
      };
    }
  });

  // 묶음 5, 6 (번호 10, 11, 단계 3): 네 수의 덧셈과 뺄셈의 혼합 계산
  T.push({
    id: 'w50104',
    name: '네 수의 덧셈과 뺄셈 혼합 계산',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const pattern = R.pick([
        ['+', '-', '+'],
        ['-', '+', '+'],
        ['+', '+', '-'],
        ['-', '+', '-']
      ]);
      let a = R.int(16, 48), b = R.int(4, 19), c = R.int(8, 25), d = R.int(12, 35);
      if (pattern[0] === '-' && a <= b) a = b + R.int(10, 25);
      const s1 = pattern[0] === '+' ? a + b : a - b;
      if (pattern[1] === '-' && s1 <= c) c = R.int(4, s1 - 3);
      const s2 = pattern[1] === '+' ? s1 + c : s1 - c;
      if (pattern[2] === '-' && s2 <= d) d = R.int(4, s2 - 3);
      const ans = pattern[2] === '+' ? s2 + d : s2 - d;

      const sym = (op) => (op === '+' ? '+' : '−');
      const line = `${a} ${sym(pattern[0])} ${b} ${sym(pattern[1])} ${c} ${sym(pattern[2])} ${d}`;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [line], align: 'center' }
        },
        answer: ans,
        solution: `앞에서부터 차례로 계산하면 $${a}${pattern[0]}${b}${pattern[1]}${c}${pattern[2]}${d}=${s1}${pattern[1]}${c}${pattern[2]}${d}=${s2}${pattern[2]}${d}=${ans}$이다.`
      };
    }
  });

  // 묶음 7 (번호 12, 13, 단계 3): 덧셈과 뺄셈의 혼합 계산 결과 크기 비교
  T.push({
    id: 'w50105',
    name: '덧셈과 뺄셈의 혼합 계산 결과 비교',
    pages: [12, 13],
    level: 3,
    gen(R) {
      const mode = R.pick(['3term', '4term']);
      let leftTex, rightTex, leftFig, rightFig, lv, rv;
      if (mode === '3term') {
        const a = R.int(55, 85), b = R.int(25, 50), c = R.int(15, 35);
        const d = R.int(25, 45), e = R.int(25, 45), f = R.int(25, 45);
        lv = a - b + c;
        rv = d + e - f;
        leftTex = `${a}-${b}+${c}`;
        rightTex = `${d}+${e}-${f}`;
        leftFig = `${a} − ${b} + ${c}`;
        rightFig = `${d} + ${e} − ${f}`;
      } else {
        const a = R.int(25, 45), b = R.int(6, 15), c = R.int(10, 20), d = R.int(6, 15);
        const e = R.int(35, 55), f = R.int(12, 22), g = R.int(5, 15), h = R.int(3, 10);
        lv = a + b - c + d;
        rv = e - f + g - h;
        leftTex = `${a}+${b}-${c}+${d}`;
        rightTex = `${e}-${f}+${g}-${h}`;
        leftFig = `${a} + ${b} − ${c} + ${d}`;
        rightFig = `${e} − ${f} + ${g} − ${h}`;
      }
      const sign = lv > rv ? '>' : lv < rv ? '<' : '=';
      const wSigns = ['>', '=', '<'].filter((s) => s !== sign);
      const correct = `$${leftTex} ${sign} ${rightTex}$`;
      const wrongs = [
        `$${leftTex} ${wSigns[0]} ${rightTex}$`,
        `$${leftTex} ${wSigns[1]} ${rightTex}$`,
        `$${leftTex} = ${lv + 10}$`,
        `$${rv + 3} = ${rightTex}$`,
        `$${lv} ${wSigns[1]} ${rv}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawExprBoxE158H',
          input: { mode: 'circleCompare', expr: `${leftFig} ○ ${rightFig}` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${leftTex}=${lv}$, $${rightTex}=${rv}$이므로 $${leftTex} ${sign} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 8 (번호 14, 15, 단계 4): 덧셈과 뺄셈의 혼합 계산 문장제
  T.push({
    id: 'w50106',
    name: '덧셈과 뺄셈의 혼합 계산 실생활 문제',
    pages: [14, 15],
    level: 4,
    gen(R) {
      const type = R.int(1, 3);
      if (type === 1) {
        const init = R.int(3, 8) * 1000;
        const spend = R.int(4, 9) * 100 + 50;
        const earn = R.int(2, 7) * 100;
        const item = R.pick(['아이스크림', '과자', '공책', '연필', '음료수']);
        const ans = init - spend + earn;
        return {
          question: `저금통에 들어 있던 $${init}$원 중에서 $${spend}$원으로 ${item}${H.josa(item, '을를')} 사고 심부름값 $${earn}$원을 넣었습니다. 저금통에 들어 있는 돈은 몇 원인지 구하세요.`,
          answer: ans,
          solution: `$${init}-${spend}+${earn}=${init - spend}+${earn}=${ans}$(원)이다.`
        };
      } else if (type === 2) {
        const name = R.pick(['진우', '민서', '지훈', '서연', '하준']);
        const init = R.int(800, 1400) + R.int(11, 89);
        const out = R.int(12, 29);
        const come = R.int(7, 25);
        const ans = init - out + come;
        return {
          question: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 학교 학생은 $${init}$명입니다. 그중에서 $${out}$명은 전학을 가고, $${come}$명이 전학을 왔습니다. 지금 ${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 학교 학생 수는 몇 명인지 구하세요.`,
          answer: ans,
          solution: `$${init}-${out}+${come}=${init - out}+${come}=${ans}$(명)이다.`
        };
      } else {
        const init = R.int(35, 65);
        const off = R.int(8, 19);
        const on = R.int(9, 22);
        const ans = init - off + on;
        return {
          question: `$${init}$명이 타고 있던 버스에서 이번 정류장에 $${off}$명이 내리고 $${on}$명이 탔습니다. 지금 버스에 타고 있는 사람은 몇 명인지 구하세요.`,
          answer: ans,
          solution: `$${init}-${off}+${on}=${init - off}+${on}=${ans}$(명)이다.`
        };
      }
    }
  });

  // 묶음 9 (번호 16, 17, 단계 4): 식이 성립하도록 ○ 안에 +, - 넣기
  T.push({
    id: 'w50107',
    name: '식이 성립하도록 +, - 기호 넣기',
    pages: [16, 17],
    level: 4,
    gen(R) {
      const firstMinus = R.pick([true, false]);
      const a = R.int(31, 65), b = R.int(12, 26), c = R.int(4, 11);
      const res = firstMinus ? a - b + c : a + b - c;
      const correct = firstMinus ? '$-$, $+$ ' : '$+$, $-$';
      const corrClean = firstMinus ? '$-$, $+$'.trim() : '$+$, $-$';
      const wrongs = [
        firstMinus ? '$+$, $-$' : '$-$, $+$'.trim(),
        '$+$, $+$'.trim(),
        '$-$, $-$'.trim(),
        '$\\times$, $-$',
        '$+$, $\\div$'
      ];
      const ch = H.choices(R, corrClean, wrongs);
      const eqTex = firstMinus ? `${a}-${b}+${c}=${res}` : `${a}+${b}-${c}=${res}`;
      return {
        question: '식이 성립하도록 ○ 안에 $+$, $-$를 차례로 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} ○ ${b} ○ ${c} = ${res}`], align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${eqTex}$이므로 ○ 안에 차례로 들어갈 기호는 ${corrClean}이다.`
      };
    }
  });

  // 묶음 10 (번호 18: 괄호 번호 고르기, 단계 2)
  T.push({
    id: 'w50108',
    name: '덧셈, 뺄셈, 곱셈의 혼합 계산 - 먼저 계산할 번호',
    pages: [18],
    level: 2,
    gen(R) {
      const mulPos = R.pick([1, 2, 3]); // 1: ①, 2: ②, 3: ③
      let a = R.int(12, 28), b = R.int(3, 9), c = R.int(4, 9), d = R.int(6, 15), e = R.int(5, 14);
      let tokens, correctIdx, mulExpr;
      if (mulPos === 1) {
        b = R.int(3, 7);
        a = R.int(4, 8);
        c = R.int(12, 25);
        d = R.int(5, 11);
        e = R.int(4, 9);
        tokens = [String(a), '×', String(b), '+', String(c), '−', String(d), '+', String(e)];
        correctIdx = '①';
        mulExpr = `$${a}\\times ${b}$`;
      } else if (mulPos === 2) {
        a = R.int(12, 25);
        b = R.int(3, 7);
        c = R.int(4, 9);
        d = R.int(5, 10);
        e = R.int(4, 9);
        tokens = [String(a), '+', String(b), '×', String(c), '−', String(d), '−', String(e)];
        correctIdx = '②';
        mulExpr = `$${b}\\times ${c}$`;
      } else {
        a = R.int(25, 45);
        b = R.int(8, 15);
        c = R.int(3, 6);
        d = R.int(3, 7);
        e = R.int(4, 11);
        tokens = [String(a), '−', String(b), '+', String(c), '×', String(d), '−', String(e)];
        correctIdx = '③';
        mulExpr = `$${c}\\times ${d}$`;
      }
      const f = R.int(2, 9);
      tokens.push('+', String(f));
      const ch = { choices: ['①', '②', '③', '④', '⑤'], answer: ['①', '②', '③', '④', '⑤'].indexOf(correctIdx) + 1 };
      return {
        question: '다음 식을 계산할 때 가장 먼저 계산해야 하는 부분을 고르세요.',
        figure: {
          tool: 'drawOrderTreeE157H',
          input: {
            mode: 'single',
            tokens,
            steps: [
              { from: 0, to: 2, label: '①', level: 1 },
              { from: 2, to: 4, label: '②', level: 1 },
              { from: 4, to: 6, label: '③', level: 1 },
              { from: 6, to: 8, label: '④', level: 1 },
              { from: 8, to: 10, label: '⑤', level: 1 }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `덧셈, 뺄셈, 곱셈이 섞여 있는 식에서는 곱셈인 ${mulExpr} 부분(${correctIdx})을 가장 먼저 계산한다.`
      };
    }
  });

  // 묶음 10 (번호 19: 먼저 계산할 식 고르기, 단계 2)
  T.push({
    id: 'w50109',
    name: '덧셈, 뺄셈, 곱셈의 혼합 계산 - 먼저 계산할 식',
    pages: [19],
    level: 2,
    gen(R) {
      const b = R.int(12, 28), c = R.int(2, 4);
      const a = b * c + R.int(15, 45);
      const d = R.int(6, 25);
      const op1 = R.pick(['-', '+']);
      const op2 = op1 === '-' ? '+' : '-';
      const s1 = op1 === '+' ? '+' : '−';
      const s2 = op2 === '+' ? '+' : '−';
      const correct = `$${b}\\times ${c}$`;
      const wrongs = [
        `$${a}${op1}${b}$`,
        `$${c}${op2}${d}$`,
        `$${b}${op2}${d}$`,
        `$${a}${op2}${d}$`,
        `$${a}\\times ${c}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식을 계산할 때 가장 먼저 계산해야 하는 것을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} ${s1} ${b} × ${c} ${s2} ${d}`], align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `덧셈, 뺄셈, 곱셈이 섞여 있는 식에서는 곱셈인 ${correct}${H.josa(c, '을를')} 가장 먼저 계산한다.`
      };
    }
  });

  // 묶음 11 (번호 20, 21, 22, 단계 2): 덧셈, 뺄셈, 곱셈이 섞여 있는 식 계산
  T.push({
    id: 'w50110',
    name: '덧셈, 뺄셈, 곱셈이 섞여 있는 식의 계산',
    pages: [20, 21, 22],
    level: 2,
    gen(R) {
      const style = R.pick(['mulMid', 'mulEnd']);
      let line, ans, sol;
      if (style === 'mulMid') {
        const b = R.int(11, 24), c = R.int(4, 8);
        const a = R.int(200, 600);
        const d = R.int(25, 95);
        ans = a - b * c + d;
        line = `${a} − ${b} × ${c} + ${d}`;
        sol = `곱셈을 먼저 계산하면 $${a}-${b}\\times ${c}+${d}=${a}-${b * c}+${d}=${a - b * c}+${d}=${ans}$이다.`;
      } else {
        const a = R.int(45, 95), b = R.int(15, 39);
        const c = R.int(12, 24), d = R.int(3, 6);
        ans = a - b + c * d;
        line = `${a} − ${b} + ${c} × ${d}`;
        sol = `곱셈을 먼저 계산하면 $${a}-${b}+${c}\\times ${d}=${a}-${b}+${c * d}=${a - b}+${c * d}=${ans}$이다.`;
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [line], align: 'center' }
        },
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 12 (번호 23, 24, 단계 3): 덧셈, 뺄셈, 곱셈이 섞여 있는 식 계산 (한자리·두자리)
  T.push({
    id: 'w50111',
    name: '덧셈, 뺄셈, 곱셈의 혼합 계산 연습',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const pattern = R.int(1, 3);
      let line, ans, sol;
      if (pattern === 1) {
        const a = R.int(3, 15), b = R.int(2, 8), c = R.int(6, 14), d = R.int(10, 25);
        const op2 = R.pick(['+', '-']);
        const mul = b * c;
        const dVal = op2 === '-' ? R.int(5, a + mul - 3) : d;
        ans = op2 === '+' ? a + mul + dVal : a + mul - dVal;
        line = `${a} + ${b} × ${c} ${op2 === '+' ? '+' : '−'} ${dVal}`;
        sol = `곱셈을 먼저 계산하면 $${a}+${b}\\times ${c}${op2}${dVal}=${a}+${mul}${op2}${dVal}=${a + mul}${op2}${dVal}=${ans}$이다.`;
      } else if (pattern === 2) {
        const c = R.int(5, 9), d = R.int(4, 8);
        const b = R.int(3, 15);
        const a = c * d - b + R.int(8, 30);
        ans = a + b - c * d;
        line = `${a} + ${b} − ${c} × ${d}`;
        sol = `곱셈을 먼저 계산하면 $${a}+${b}-${c}\\times ${d}=${a}+${b}-${c * d}=${a + b}-${c * d}=${ans}$이다.`;
      } else {
        const a = R.int(35, 65), b = R.int(12, 29);
        const c = R.int(3, 8), d = R.int(4, 9);
        ans = a - b + c * d;
        line = `${a} − ${b} + ${c} × ${d}`;
        sol = `곱셈을 먼저 계산하면 $${a}-${b}+${c}\\times ${d}=${a}-${b}+${c * d}=${a - b}+${c * d}=${ans}$이다.`;
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [line], align: 'center' }
        },
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 13 (번호 25, 26, 27, 단계 4): 덧셈, 뺄셈, 곱셈의 혼합 계산 문장제
  T.push({
    id: 'w50112',
    name: '덧셈, 뺄셈, 곱셈의 혼합 계산 실생활 문제',
    pages: [25, 26, 27],
    level: 4,
    gen(R) {
      const type = R.int(1, 2);
      if (type === 1) {
        const name = R.pick(['범석', '서준', '지아', '현우', '수빈']);
        const b1 = R.int(22, 39), b2 = R.int(31, 49);
        const friends = R.int(3, 6), per = R.int(5, 8);
        const ans = b1 + b2 - friends * per;
        return {
          question: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 반 학급 문고에는 동화책이 $${b1}$권, 위인전이 $${b2}$권 꽂혀 있습니다. 이 중에서 $${friends}$명의 친구가 $${per}$권씩 빌려 갔습니다. 남아 있는 책은 몇 권인지 구하세요.`,
          answer: ans,
          solution: `$${b1}+${b2}-${friends}\\times ${per}=${b1 + b2}-${friends * per}=${ans}$(권)이다.`
        };
      } else {
        const item = R.pick(['구슬', '사탕', '공깃돌', '스티커']);
        const rPer = R.int(6, 9), rBags = R.int(6, 9);
        const bPer = R.int(4, 7), bBags = R.int(3, 5);
        const ans = rPer * rBags - bPer * bBags;
        return {
          question: `빨간 ${item}${H.josa(item, '이가')} $${rPer}$개씩 들어 있는 주머니가 $${rBags}$개, 파란 ${item}${H.josa(item, '이가')} $${bPer}$개씩 들어 있는 주머니가 $${bBags}$개 있습니다. 빨간 ${item}${H.josa(item, '은는')} 파란 ${item}보다 몇 개 더 많은지 구하세요.`,
          answer: ans,
          solution: `$${rPer}\\times ${rBags}-${bPer}\\times ${bBags}=${rPer * rBags}-${bPer * bBags}=${ans}$(개)이다.`
        };
      }
    }
  });

  // 묶음 14 (번호 28, 단계 3): 계산 순서를 잘못 나타낸 것 고르기 (괄호 없는 식)
  T.push({
    id: 'w50113',
    name: '괄호가 없는 혼합 계산 - 계산 순서가 잘못된 것',
    pages: [28],
    level: 3,
    gen(R) {
      const a1 = R.int(12, 25), b1 = R.int(3, 6), c1 = R.int(11, 29), d1 = R.int(4, 15);
      const a2 = R.int(21, 45), c2 = R.int(4, 9), b2 = c2 * R.int(3, 8), d2 = R.int(1, 9);
      const a3 = R.int(46, 65), b3 = R.int(4, 9), c3 = R.int(2, 5), d3 = R.int(15, 45);
      const a4 = R.int(30, 55), c4 = R.int(3, 7), b4 = c4 * R.int(3, 8), d4 = R.int(4, 15);
      const a5 = R.int(5, 19), b5 = R.int(4, 9), c5 = R.int(3, 7), d5 = R.int(3, 15);

      const correctItems = [
        {
          tokens: [String(a1), '×', String(b1), '−', String(c1), '+', String(d1)],
          steps: [
            { from: 0, to: 2, label: '①', level: 1 },
            { from: 's0', to: 4, label: '②', level: 2 },
            { from: 's1', to: 6, label: '③', level: 3 }
          ]
        },
        {
          tokens: [String(a2), '+', String(b2), '÷', String(c2), '−', String(d2)],
          steps: [
            { from: 2, to: 4, label: '①', level: 1 },
            { from: 0, to: 's0', label: '②', level: 2 },
            { from: 's1', to: 6, label: '③', level: 3 }
          ]
        },
        {
          tokens: [String(a4), '−', String(b4), '÷', String(c4), '+', String(d4)],
          steps: [
            { from: 2, to: 4, label: '①', level: 1 },
            { from: 0, to: 's0', label: '②', level: 2 },
            { from: 's1', to: 6, label: '③', level: 3 }
          ]
        },
        {
          tokens: [String(a5), '+', String(b5), '×', String(c5), '−', String(d5)],
          steps: [
            { from: 2, to: 4, label: '①', level: 1 },
            { from: 0, to: 's0', label: '②', level: 2 },
            { from: 's1', to: 6, label: '③', level: 3 }
          ]
        }
      ];

      const wrongItem = {
        tokens: [String(a3), '−', String(b3), '×', String(c3), '+', String(d3)],
        steps: [
          { from: 0, to: 2, label: '①', level: 1 },
          { from: 's0', to: 4, label: '②', level: 2 },
          { from: 's1', to: 6, label: '③', level: 3 }
        ]
      };

      const shuf = R.shuffle(correctItems);
      const ansIdx = R.int(0, 4);
      shuf.splice(ansIdx, 0, wrongItem);
      const labels = ['①', '②', '③', '④', '⑤'];

      return {
        question: '계산 순서를 잘못 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawOrderTreeE157H',
          input: { mode: 'choices5', items: shuf }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `${labels[ansIdx]}에서 뺄셈과 곱셈이 섞여 있을 때는 곱셈인 $${b3}\\times ${c3}$부터 먼저 계산해야 한다.`
      };
    }
  });

  // 묶음 15 (번호 29, 단계 4): 계산 순서가 잘못된 것 고르기 (괄호 포함)
  T.push({
    id: 'w50114',
    name: '괄호가 있는 혼합 계산 - 계산 순서가 잘못된 것',
    pages: [29],
    level: 4,
    gen(R) {
      const c1 = R.int(4, 8), b1 = c1 * R.int(3, 7), a1 = R.int(25, 45), d1 = R.int(8, 19);
      const b2 = R.int(3, 6), a2 = b2 * R.int(4, 8), c2 = R.int(1, 3), d2 = R.int(7, 18);
      const d3 = R.int(3, 6), diff3 = d3 * R.int(3, 7), c3 = R.int(8, 19), b3 = c3 + diff3, a3 = R.int(10, 25);
      const diff4 = R.int(4, 9), a4 = diff4 * R.int(4, 8), c4 = R.int(9, 17), b4 = c4 + diff4, d4 = R.int(10, 25);
      const b5 = R.int(4, 9), c5 = R.int(3, 6), a5 = (b5 + c5) * R.int(4, 7), d5 = R.int(1, 3);

      const correctItems = [
        {
          tokens: [String(a1), '−', String(b1), '÷', String(c1), '+', String(d1)],
          steps: [
            { from: 2, to: 4, label: '①', level: 1 },
            { from: 0, to: 's0', label: '②', level: 2 },
            { from: 's1', to: 6, label: '③', level: 3 }
          ]
        },
        {
          tokens: [String(a2), '÷', String(b2), '−', String(c2), '+', String(d2)],
          steps: [
            { from: 0, to: 2, label: '①', level: 1 },
            { from: 's0', to: 4, label: '②', level: 2 },
            { from: 's1', to: 6, label: '③', level: 3 }
          ]
        },
        {
          tokens: [String(a3), '+', '(', String(b3), '−', String(c3), ')', '÷', String(d3)],
          steps: [
            { from: 3, to: 5, label: '①', level: 1 },
            { from: 's0', to: 8, label: '②', level: 2 },
            { from: 0, to: 's1', label: '③', level: 3 }
          ]
        },
        {
          tokens: [String(a4), '÷', '(', String(b4), '−', String(c4), ')', '+', String(d4)],
          steps: [
            { from: 3, to: 5, label: '①', level: 1 },
            { from: 0, to: 's0', label: '②', level: 2 },
            { from: 's1', to: 8, label: '③', level: 3 }
          ]
        }
      ];

      const wrongItem = {
        tokens: [String(a5), '÷', '(', String(b5), '+', String(c5), ')', '−', String(d5)],
        steps: [
          { from: 3, to: 5, label: '①', level: 1 },
          { from: 's0', to: 8, label: '②', level: 2 },
          { from: 0, to: 's1', label: '③', level: 3 }
        ]
      };

      const shuf = R.shuffle(correctItems);
      const ansIdx = R.int(0, 4);
      shuf.splice(ansIdx, 0, wrongItem);
      const labels = ['①', '②', '③', '④', '⑤'];

      return {
        question: '계산 순서가 잘못된 것을 고르세요.',
        figure: {
          tool: 'drawOrderTreeE157H',
          input: { mode: 'choices5', items: shuf }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `${labels[ansIdx]}에서는 괄호 안($${b5}+${c5}$)을 계산한 다음 나눗셈을 먼저 계산하고 마지막에 $${d5}$를 빼야 한다.`
      };
    }
  });

  // 묶음 16 (번호 30, 단계 2) & 묶음 17 (번호 31, 단계 3): 덧셈, 뺄셈, 나눗셈 혼합 계산 단계별 빈칸
  for (const info of [
    { id: 'w50115', name: '덧셈, 뺄셈, 나눗셈의 혼합 계산 - 빈칸 채우기 (1)', pages: [30], level: 2 },
    { id: 'w50116', name: '덧셈, 뺄셈, 나눗셈의 혼합 계산 - 빈칸 채우기 (2)', pages: [31], level: 3 }
  ]) {
    T.push({
      id: info.id,
      name: info.name,
      pages: info.pages,
      level: info.level,
      gen(R) {
        const c = R.int(3, 8);
        const k1 = R.int(6, 15);
        const b = c * k1;
        const a = R.int(k1 + 25, 95);
        const d = R.int(9, 25);
        const k2 = a - k1;
        const k3 = k2 + d;

        const correct = `$${k1}$, $${k2}$, $${k3}$`;
        const wrongs = [
          `$${k1}$, $${a + k1}$, $${a + k1 + d}$`,
          `$${k1 + 1}$, $${k2 - 1}$, $${k3 - 1}$`,
          `$${k2}$, $${k1}$, $${k3}$`,
          `$${k1}$, $${k2}$, $${k2 - d}$`,
          `$${k1 + 2}$, $${k2 - 2}$, $${k3}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawOrderCalcE156H',
            input: {
              mode: 'stepEq',
              lhs: `${a} − ${b} ÷ ${c} + ${d}`,
              lines: [`= ${a} − [㉠] + ${d}`, `= [㉡] + ${d}`, '= [㉢]']
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `나눗셈을 먼저 계산하면 $${b}\\div ${c}=${k1}$이므로 ㉠은 $${k1}$, $${a}-${k1}=${k2}$이므로 ㉡은 $${k2}$, $${k2}+${d}=${k3}$이므로 ㉢은 $${k3}$이다.`
        };
      }
    });
  }

  // 묶음 18 (번호 32, 33, 단계 3): 덧셈, 뺄셈, 나눗셈(괄호 포함)의 혼합 계산
  T.push({
    id: 'w50117',
    name: '덧셈, 뺄셈, 나눗셈과 괄호가 있는 혼합 계산',
    pages: [32, 33],
    level: 3,
    gen(R) {
      const mode = R.pick(['noParenSub', 'noParenAdd', 'withParen']);
      let line, ans, sol;
      if (mode === 'noParenSub') {
        const c = R.int(11, 18), q = R.int(3, 6), b = c * q;
        const d = R.int(3, 12);
        const a = q + d + R.int(15, 45);
        ans = a - q - d;
        line = `${a} − ${b} ÷ ${c} − ${d}`;
        sol = `나눗셈을 먼저 계산하면 $${a}-${b}\\div ${c}-${d}=${a}-${q}-${d}=${a - q}-${d}=${ans}$이다.`;
      } else if (mode === 'noParenAdd') {
        const c = R.int(12, 19), q = R.int(3, 5), b = c * q;
        const a = R.int(18, 45);
        const d = R.int(8, a + q - 5);
        ans = a + q - d;
        line = `${a} + ${b} ÷ ${c} − ${d}`;
        sol = `나눗셈을 먼저 계산하면 $${a}+${b}\\div ${c}-${d}=${a}+${q}-${d}=${a + q}-${d}=${ans}$이다.`;
      } else {
        const d = R.int(2, 6), q = R.int(8, 16);
        const sum = d * q;
        const c = R.int(3, 9);
        const b = sum - c;
        const a = q + R.int(18, 45);
        ans = a - q;
        line = `${a} − (${b} + ${c}) ÷ ${d}`;
        sol = `괄호 안을 먼저 계산한 뒤 나눗셈을 하면 $${a}-(${b}+${c})\\div ${d}=${a}-${sum}\\div ${d}=${a}-${q}=${ans}$이다.`;
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [line], align: 'center' }
        },
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 19 (번호 34, 35, 단계 4): 계산이 잘못된 곳을 찾아 바르게 계산하기
  T.push({
    id: 'w50118',
    name: '잘못된 계산을 바르게 계산하기',
    pages: [34, 35],
    level: 4,
    gen(R) {
      const op1 = R.pick(['-', '+']);
      const op2 = op1 === '-' ? '+' : '-';
      const c = R.int(6, 12);
      const q1 = R.int(8, 15);
      const b = c * q1;
      const qWrong = op1 === '-' ? q1 + R.int(3, 9) : q1 + R.int(10, 20);
      const a = op1 === '-' ? b + c * qWrong : c * qWrong - b;
      const d = R.int(7, 19);

      const wrongStep1 = op1 === '-' ? a - b : a + b;
      const wrongStep2 = wrongStep1 / c;
      const wrongAns = op2 === '+' ? wrongStep2 + d : wrongStep2 - d;

      const rightStep1 = op1 === '-' ? a - q1 : a + q1;
      const ans = op2 === '+' ? rightStep1 + d : rightStep1 - d;

      const s1 = op1 === '+' ? '+' : '−';
      const s2 = op2 === '+' ? '+' : '−';
      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산한 값을 구하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `${a} ${s1} ${b} ÷ ${c} ${s2} ${d} = ${wrongStep1} ÷ ${c} ${s2} ${d}`,
              `                     = ${wrongStep2} ${s2} ${d}`,
              `                     = ${wrongAns}`
            ]
          }
        },
        answer: ans,
        solution: `나눗셈을 먼저 계산해야 하므로 $${a}${op1}${b}\\div ${c}${op2}${d}=${a}${op1}${q1}${op2}${d}=${rightStep1}${op2}${d}=${ans}$이다.`
      };
    }
  });

  // 묶음 20 (번호 36, 37, 단계 3): 식이 성립하도록 □ 안에 +, - 넣기 (나눗셈 포함)
  T.push({
    id: 'w50119',
    name: '나눗셈이 있는 식에서 □ 안에 알맞은 기호 고르기',
    pages: [36, 37],
    level: 3,
    gen(R) {
      const isPlus = R.pick([true, false]);
      const c = R.int(6, 9);
      const q = R.int(5, 9);
      const b = c * q;
      const a = R.int(q + 12, 55);
      const res = isPlus ? a + q : a - q;
      const correct = isPlus ? '$+$' : '$-$';
      const wrongs = [isPlus ? '$-$' : '$+$', '$\\times$', '$\\div$', '$=$'];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '식이 성립하도록 □ 안에 들어갈 알맞은 기호를 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} [□] ${b} ÷ ${c} = ${res}`], align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${b}\\div ${c}=${q}$이고 $${a}${isPlus ? '+' : '-'}${q}=${res}$이므로 □ 안에 들어갈 기호는 ${correct}이다.`
      };
    }
  });

  // 묶음 21 (번호 38, 39, 단계 4): 부등식을 만족하는 □ 안의 자연수 개수
  T.push({
    id: 'w50120',
    name: '크기 비교 식에서 □ 안에 들어갈 자연수의 개수',
    pages: [38, 39],
    level: 4,
    gen(R) {
      const type = R.int(1, 2);
      if (type === 1) {
        const d = R.int(6, 9), q = R.int(9, 15), c = d * q;
        const b = R.int(15, 29);
        const ans = R.int(5, 14);
        const a = b + q - ans - 1;
        return {
          question: '□ 안에 들어갈 수 있는 자연수는 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawCalcBoxE156H',
            input: { mode: 'box', lines: [`[□] + ${a} < ${b} + ${c} ÷ ${d}`], align: 'center' }
          },
          answer: ans,
          solution: `$${b}+${c}\\div ${d}=${b}+${q}=${b + q}$이므로 $\\text{□}+${a}<${b + q}$에서 □ 안에 들어갈 수 있는 자연수는 $1$부터 $${ans}$까지 모두 $${ans}$개이다.`
        };
      } else {
        const c = R.int(6, 12), q1 = R.int(2, 4);
        const a = R.int(8, 16), b = R.int(6, 12);
        if ((a * b) % c !== 0) {
          // ensure exact division
        }
        const k = R.int(2, 4);
        const c2 = R.int(6, 9), b2 = R.int(3, 6);
        const a2 = c2 * k;
        const lhs = (a2 * b2) / c2; // k * b2 (9~24)
        const e = R.int(12, 18), q2 = R.int(3, 5), d = e * q2;
        // need lhs < q2 * □, for □ in 1..9
        const minBox = Math.floor(lhs / q2) + 1;
        const ans = 9 - minBox + 1;
        return {
          question: '$1$부터 $9$까지의 자연수 중에서 □ 안에 들어갈 수 있는 수는 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawCalcBoxE156H',
            input: { mode: 'box', lines: [`${a2} × ${b2} ÷ ${c2} < ${d} ÷ ${e} × [□]`], align: 'center' }
          },
          answer: ans,
          solution: `$${a2}\\times ${b2}\\div ${c2}=${lhs}$이고 $${d}\\div ${e}=${q2}$이므로 $${lhs}<${q2}\\times \\text{□}$가 되려면 □ 안에는 $${minBox}$부터 $9$까지 모두 $${ans}$개의 수가 들어갈 수 있다.`
        };
      }
    }
  });

  // 묶음 22, 23 (번호 40, 41, 단계 2): 괄호가 있는 덧셈과 뺄셈에서 가장 먼저 계산할 부분
  T.push({
    id: 'w50121',
    name: '괄호가 있는 식에서 가장 먼저 계산할 부분',
    pages: [40, 41],
    level: 2,
    gen(R) {
      const opOut = R.pick(['+', '-']);
      const opIn = R.pick(['+', '-']);
      const b = R.int(42, 85), c = R.int(18, 39);
      const inVal = opIn === '+' ? b + c : b - c;
      let a = opOut === '-' ? inVal + R.int(25, 65) : R.int(14, 55);
      while (a === b || a === c) a++;
      const sOut = opOut === '+' ? '+' : '−';
      const sIn = opIn === '+' ? '+' : '−';
      const correct = `$${b}${opIn}${c}$`;
      const wrongs = [`$${a}+${b}$`, `$${a}+${c}$`, `$${a}-${b}$`, `$${a}-${c}$`];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식에서 가장 먼저 계산해야 하는 것을 고르세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [`${a} ${sOut} (${b} ${sIn} ${c})`], align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `괄호가 있는 식은 괄호 안을 가장 먼저 계산하므로 ${correct}${H.josa(c, '을를')} 가장 먼저 계산한다.`
      };
    }
  });

  // 묶음 25 (번호 43, 단계 3): 덧셈과 뺄셈의 혼합 계산 트리 빈칸 채우기
  T.push({
    id: 'w50122',
    name: '덧셈과 뺄셈의 혼합 계산 - 순서도 빈칸 채우기',
    pages: [43],
    level: 3,
    gen(R) {
      const op1 = R.pick(['-', '+']);
      const op2 = op1 === '-' ? '+' : '-';
      const a = R.int(28, 65), b = R.int(7, 22);
      const k1 = op1 === '+' ? a + b : a - b;
      const c = op2 === '-' ? R.int(8, k1 - 5) : R.int(12, 29);
      const k2 = op2 === '+' ? k1 + c : k1 - c;

      const s1 = op1 === '+' ? '+' : '−';
      const s2 = op2 === '+' ? '+' : '−';
      const correct = `$${k1}$, $${k2}$`;
      const wrongs = [
        `$${k1}$, $${op2 === '+' ? Math.abs(k1 - c) : k1 + c}$`,
        `$${b + c}$, $${Math.abs(a - (b + c))}$`,
        `$${k2}$, $${k1}$`,
        `$${k1 + 2}$, $${k2 + 2}$`,
        `$${k1 - 2}$, $${k2 - 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderCalcE156H',
          input: {
            mode: 'tree',
            tokens: [String(a), s1, String(b), s2, String(c)],
            aIdx: 0,
            bIdx: 2,
            box1: '㉠',
            cIdx: 4,
            box2: '㉡',
            rhsBlank: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `앞에서부터 차례로 계산하면 $${a}${op1}${b}=${k1}$이므로 ㉠은 $${k1}$이고, $${k1}${op2}${c}=${k2}$이므로 ㉡은 $${k2}$이다.`
      };
    }
  });

  // 묶음 26 (번호 44, 단계 3): 괄호가 있는 덧셈과 뺄셈의 혼합 계산 빈칸 (등식형)
  T.push({
    id: 'w50123',
    name: '괄호가 있는 덧셈과 뺄셈의 혼합 계산 - 등식 빈칸 채우기',
    pages: [44],
    level: 3,
    gen(R) {
      const op1 = R.pick(['-', '+']);
      const op2 = R.pick(['+', '-']);
      const b = R.int(22, 48), c = R.int(11, 21);
      const k1 = op2 === '+' ? b + c : b - c;
      const a = op1 === '-' ? k1 + R.int(10, 35) : R.int(25, 55);
      const k2 = op1 === '-' ? a - k1 : a + k1;

      const s1 = op1 === '+' ? '+' : '−';
      const s2 = op2 === '+' ? '+' : '−';
      const correct = `$${k1}$, $${k2}$`;
      const wrongs = [
        `$${k1}$, $${op1 === '-' ? a + k1 : Math.abs(a - k1)}$`,
        `$${op1 === '-' ? Math.abs(a - b) : a + b}$, $${k2 + c}$`,
        `$${k2}$, $${k1}$`,
        `$${k1 + 10}$, $${Math.abs(k2 - 10)}$`,
        `$${k1 - 2}$, $${k2 + 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderCalcE156H',
          input: {
            mode: 'brackets',
            tokens: [String(a), s1, `(${b}`, s2, `${c})`],
            brackets: [{ from: 2, to: 4 }, { from: 0, to: 'step1' }],
            rhsLines: [`= ${a} ${s1} [㉠]`, '= [㉡]']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `괄호 안을 먼저 계산하면 $${b}${op2}${c}=${k1}$이므로 ㉠은 $${k1}$이고, $${a}${op1}${k1}=${k2}$이므로 ㉡은 $${k2}$이다.`
      };
    }
  });

  // 묶음 27 (번호 45, 단계 3): 괄호가 있는 덧셈과 뺄셈의 혼합 계산 트리 빈칸 채우기
  T.push({
    id: 'w50124',
    name: '괄호가 있는 덧셈과 뺄셈의 혼합 계산 - 순서도 빈칸 채우기',
    pages: [45],
    level: 3,
    gen(R) {
      const op1 = R.pick(['+', '-']);
      const op2 = R.pick(['-', '+']);
      const b = R.int(35, 59), c = R.int(14, 29);
      const k1 = op2 === '+' ? b + c : b - c;
      const a = op1 === '-' ? k1 + R.int(15, 45) : R.int(28, 65);
      const k2 = op1 === '+' ? a + k1 : a - k1;

      const s1 = op1 === '+' ? '+' : '−';
      const s2 = op2 === '+' ? '+' : '−';
      const correct = `$${k1}$, $${k2}$`;
      const wrongs = [
        `$${k1}$, $${op1 === '+' ? Math.abs(a - k1) : a + k1}$`,
        `$${a + b}$, $${a + b - c}$`,
        `$${k2}$, $${k1}$`,
        `$${k1 + 5}$, $${k2 + 5}$`,
        `$${k1 - 3}$, $${k2 - 3}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderCalcE156H',
          input: {
            mode: 'tree',
            tokens: [String(a), s1, `(${b}`, s2, `${c})`],
            aIdx: 2,
            bIdx: 4,
            box1: '㉠',
            cIdx: 0,
            box2: '㉡',
            rhsBlank: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `괄호 안을 먼저 계산하면 $${b}${op2}${c}=${k1}$이므로 ㉠은 $${k1}$이고, $${a}${op1}${k1}=${k2}$이므로 ㉡은 $${k2}$이다.`
      };
    }
  });

  return {
    unit: 'w501',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w501',e)}}
