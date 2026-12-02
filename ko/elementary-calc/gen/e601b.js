// ---- e601b
if(!CALLS['e601b']){CALLS['e601b']=1;try{
REGISTER((function (H) {
  const T = [];

  function fmt(n, d) {
    const g = H.gcd(n, d) || 1;
    const rn = n / g, rd = d / g;
    if (rd === 1) return '$' + rn + '$';
    if (rn > rd) {
      const w = Math.floor(rn / rd), rem = rn % rd;
      return '$' + w + '\\frac{' + rem + '}{' + rd + '}$';
    }
    return '$\\frac{' + rn + '}{' + rd + '}$';
  }

  function makeFracWrongs(n, d, c) {
    const W = [
      fmt(n * c, d),
      fmt(d, n * c),
      fmt(n + 1, d * c),
      fmt(n, d * c + 1),
      fmt(n, d + c),
      fmt(Math.max(1, n - 1), d * c),
      fmt(n + 2, d * c),
      fmt(n, Math.max(2, d * c - 1)),
      fmt(n + c, d * c)
    ];
    if (n % c === 0 && n / c >= 1) W.unshift(fmt(n / c, d * c));
    return W;
  }

  // 1. (진분수)÷(자연수) 곱셈으로 나타내어 계산하기 (1쪽)
  T.push({
    id: 'e601b01',
    name: '(진분수)÷(자연수)를 곱셈으로 나타내어 계산하기',
    pages: [1],
    level: 1,
    gen(R) {
      let d, n, c;
      do {
        d = R.int(2, 13);
        n = R.int(1, d - 1);
        c = R.int(2, 9);
      } while (H.gcd(n, d) !== 1 || H.gcd(n, c) !== 1);

      const ansN = n;
      const ansD = d * c;
      const correct = '$1$, $' + c + '$, $' + ansN + '$, $' + ansD + '$';
      const wrongs = [
        '$' + c + '$, $1$, $' + (n * c) + '$, $' + d + '$',
        '$1$, $' + c + '$, $' + ansN + '$, $' + (d + c) + '$',
        '$1$, $' + d + '$, $' + ansN + '$, $' + (d * d) + '$',
        '$1$, $' + c + '$, $' + (ansN + 1) + '$, $' + ansD + '$',
        '$' + n + '$, $' + c + '$, $' + (n * n) + '$, $' + ansD + '$',
        '$1$, $' + c + '$, $' + ansD + '$, $' + ansN + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDivEqE203H',
          input: {
            mode: 'steps',
            boxed: true,
            lines: ['F(' + n + ',' + d + ') ÷ ' + c + ' = F(' + n + ',' + d + ') × F([㉠],[㉡]) = F([㉢],[㉣])']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + c + ' = \\frac{' + n + '}{' + d + '} \\times \\frac{1}{' + c + '} = \\frac{' + ansN + '}{' + ansD + '}$이므로 ㉠은 $1$, ㉡은 $' + c + '$, ㉢은 $' + ansN + '$, ㉣은 $' + ansD + '$이다.'
      };
    }
  });

  // 2. (진분수)÷(자연수) 계산하기 (2~3쪽)
  T.push({
    id: 'e601b02',
    name: '(진분수)÷(자연수) 계산하기',
    pages: [2, 3],
    level: 2,
    gen(R) {
      let d, n, c;
      do {
        d = R.int(3, 21);
        n = R.int(1, Math.min(d - 1, 17));
        c = R.int(2, 20);
      } while (H.gcd(n, d) !== 1);

      const g = H.gcd(n, c);
      const ansN = n / g;
      const ansD = d * (c / g);
      const correct = fmt(ansN, ansD);
      const wrongs = makeFracWrongs(n, d, c);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈을 하여 기약분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: {
            mode: 'box',
            boxed: true,
            align: 'center',
            lines: ['F(' + n + ',' + d + ') ÷ ' + c]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + c + ' = \\frac{' + n + '}{' + d + '} \\times \\frac{1}{' + c + '} = \\frac{' + ansN + '}{' + ansD + '}$이다.'
      };
    }
  });

  // 3. (진분수)÷(자연수) 빈칸 채우기 - 화살표 도식 (4쪽)
  T.push({
    id: 'e601b03',
    name: '(진분수)÷(자연수) 화살표 연산하기',
    pages: [4],
    level: 2,
    gen(R) {
      let d, n, c;
      do {
        d = R.int(4, 18);
        n = R.int(2, Math.min(d - 1, 11));
        c = R.int(2, 22);
      } while (H.gcd(n, d) !== 1);

      const g = H.gcd(n, c);
      const ansN = n / g;
      const ansD = d * (c / g);
      const correct = fmt(ansN, ansD);
      const wrongs = makeFracWrongs(n, d, c);
      const ch = H.choices(R, correct, wrongs);
      const boxCol = R.pick(['파랑', '초록', '분홍', '보라']);
      const ovalCol = R.pick(['노랑', '주황', '파랑']);

      return {
        question: '빈 곳에 알맞은 기약분수를 고르세요.',
        figure: {
          tool: 'drawFracFlowE171H',
          input: {
            mode: 'arcFlow',
            start: 'F(' + n + ',' + d + ')',
            ops: ['÷ ' + c],
            end: '㉠',
            boxColor: boxCol,
            ovalColor: ovalCol
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + c + ' = \\frac{' + n + '}{' + d + '} \\times \\frac{1}{' + c + '} = \\frac{' + ansN + '}{' + ansD + '}$이다.'
      };
    }
  });

  // 4. (가분수)÷(자연수) 곱셈으로 나타내어 계산하기 (5쪽)
  T.push({
    id: 'e601b04',
    name: '(가분수)÷(자연수)를 곱셈으로 나타내어 계산하기',
    pages: [5],
    level: 1,
    gen(R) {
      let d, n, c;
      do {
        d = R.int(2, 12);
        n = R.int(d + 1, Math.min(d * 3 + 1, 17));
        c = R.int(2, 8);
      } while (H.gcd(n, d) !== 1 || H.gcd(n, c) !== 1);

      const ansN = n;
      const ansD = d * c;
      const correct = '$1$, $' + c + '$, $' + ansN + '$, $' + ansD + '$';
      const wrongs = [
        '$' + c + '$, $1$, $' + (n * c) + '$, $' + d + '$',
        '$1$, $' + c + '$, $' + ansN + '$, $' + (d + c) + '$',
        '$1$, $' + d + '$, $' + ansN + '$, $' + (d * d) + '$',
        '$1$, $' + c + '$, $' + (ansN + 1) + '$, $' + ansD + '$',
        '$' + n + '$, $' + c + '$, $' + (n * n) + '$, $' + ansD + '$',
        '$1$, $' + c + '$, $' + ansD + '$, $' + ansN + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDivEqE203H',
          input: {
            mode: 'steps',
            boxed: true,
            lines: ['F(' + n + ',' + d + ') ÷ ' + c + ' = F(' + n + ',' + d + ') × F([㉠],[㉡]) = F([㉢],[㉣])']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + c + ' = \\frac{' + n + '}{' + d + '} \\times \\frac{1}{' + c + '} = \\frac{' + ansN + '}{' + ansD + '}$이므로 ㉠은 $1$, ㉡은 $' + c + '$, ㉢은 $' + ansN + '$, ㉣은 $' + ansD + '$이다.'
      };
    }
  });

  // 5. (가분수)÷(자연수) 계산하기 (6~7쪽)
  T.push({
    id: 'e601b05',
    name: '(가분수)÷(자연수) 계산하기',
    pages: [6, 7],
    level: 2,
    gen(R) {
      let d, n, c;
      do {
        d = R.int(2, 20);
        n = R.int(d + 1, Math.min(d * 5, 77));
        c = R.int(2, 26);
      } while (H.gcd(n, d) !== 1);

      const g = H.gcd(n, c);
      const ansN = n / g;
      const ansD = d * (c / g);
      const correct = fmt(ansN, ansD);
      const wrongs = makeFracWrongs(n, d, c);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈을 하여 기약분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: {
            mode: 'box',
            boxed: true,
            align: 'center',
            lines: ['F(' + n + ',' + d + ') ÷ ' + c]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + c + ' = \\frac{' + n + '}{' + d + '} \\times \\frac{1}{' + c + '} = ' + correct.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  // 6. (가분수)÷(자연수) 빈칸 채우기 - 화살표 도식 (8쪽)
  T.push({
    id: 'e601b06',
    name: '(가분수)÷(자연수) 화살표 연산하기',
    pages: [8],
    level: 2,
    gen(R) {
      let d, n, c;
      do {
        d = R.int(2, 18);
        n = R.int(d + 1, Math.min(d * 4 + 3, 35));
        c = R.int(2, 18);
      } while (H.gcd(n, d) !== 1);

      const g = H.gcd(n, c);
      const ansN = n / g;
      const ansD = d * (c / g);
      const correct = fmt(ansN, ansD);
      const wrongs = makeFracWrongs(n, d, c);
      const ch = H.choices(R, correct, wrongs);
      const boxCol = R.pick(['파랑', '초록', '분홍', '보라']);
      const ovalCol = R.pick(['노랑', '주황', '파랑']);

      return {
        question: '빈 곳에 알맞은 기약분수를 고르세요.',
        figure: {
          tool: 'drawFracFlowE171H',
          input: {
            mode: 'arcFlow',
            start: 'F(' + n + ',' + d + ')',
            ops: ['÷ ' + c],
            end: '㉠',
            boxColor: boxCol,
            ovalColor: ovalCol
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + c + ' = \\frac{' + n + '}{' + d + '} \\times \\frac{1}{' + c + '} = ' + correct.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  // 7. (대분수)÷(자연수) 가분수와 곱셈으로 나타내어 계산하기 (9쪽)
  T.push({
    id: 'e601b07',
    name: '(대분수)÷(자연수)를 곱셈으로 나타내어 계산하기',
    pages: [9],
    level: 2,
    gen(R) {
      let w, d, r, c, impN;
      do {
        w = R.int(1, 4);
        d = R.int(2, 9);
        r = R.int(1, d - 1);
        c = R.int(2, 9);
        impN = w * d + r;
      } while (H.gcd(r, d) !== 1 || H.gcd(impN, c) !== 1);

      const ansN = impN;
      const ansD = d * c;
      const correct = '$' + impN + '$, $' + d + '$, $1$, $' + c + '$, $' + ansN + '$, $' + ansD + '$';
      const wrongs = [
        '$' + (w + r) + '$, $' + d + '$, $1$, $' + c + '$, $' + (w + r) + '$, $' + ansD + '$',
        '$' + impN + '$, $' + d + '$, $' + c + '$, $1$, $' + (impN * c) + '$, $' + d + '$',
        '$' + (w * r + d) + '$, $' + d + '$, $1$, $' + c + '$, $' + (w * r + d) + '$, $' + ansD + '$',
        '$' + impN + '$, $' + d + '$, $1$, $' + c + '$, $' + ansN + '$, $' + (d + c) + '$',
        '$' + r + '$, $' + d + '$, $1$, $' + c + '$, $' + r + '$, $' + ansD + '$',
        '$' + impN + '$, $' + c + '$, $1$, $' + d + '$, $' + ansN + '$, $' + ansD + '$'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢, ㉣, ㉤, ㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDivEqE203H',
          input: {
            mode: 'steps',
            boxed: true,
            lines: ['M(' + w + ',' + r + ',' + d + ') ÷ ' + c + ' = F([㉠],[㉡]) × F([㉢],[㉣]) = F([㉤],[㉥])']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + r + '}{' + d + '} \\div ' + c + ' = \\frac{' + impN + '}{' + d + '} \\times \\frac{1}{' + c + '} = \\frac{' + ansN + '}{' + ansD + '}$이므로 차례로 $' + impN + '$, $' + d + '$, $1$, $' + c + '$, $' + ansN + '$, $' + ansD + '$이다.'
      };
    }
  });

  // 8. (대분수)÷(자연수) 계산하기 (10~11쪽)
  T.push({
    id: 'e601b08',
    name: '(대분수)÷(자연수) 계산하기',
    pages: [10, 11],
    level: 2,
    gen(R) {
      let w, d, r, c;
      do {
        w = R.int(1, 8);
        d = R.int(2, 20);
        r = R.int(1, Math.min(d - 1, 13));
        c = R.int(2, 15);
      } while (H.gcd(r, d) !== 1);

      const impN = w * d + r;
      const g = H.gcd(impN, c);
      const ansN = impN / g;
      const ansD = d * (c / g);
      const correct = fmt(ansN, ansD);
      const wrongs = [
        ...makeFracWrongs(impN, d, c),
        fmt(w * c + r, d * c),
        fmt(r, d * c)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈을 하여 기약분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: {
            mode: 'box',
            boxed: true,
            align: 'center',
            lines: ['M(' + w + ',' + r + ',' + d + ') ÷ ' + c]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + r + '}{' + d + '} \\div ' + c + ' = \\frac{' + impN + '}{' + d + '} \\times \\frac{1}{' + c + '} = ' + correct.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  // 9. (대분수)÷(자연수) 빈칸 채우기 - 화살표 도식 (12쪽)
  T.push({
    id: 'e601b09',
    name: '(대분수)÷(자연수) 화살표 연산하기',
    pages: [12],
    level: 2,
    gen(R) {
      let w, d, r, c;
      do {
        w = R.int(2, 8);
        d = R.int(2, 15);
        r = R.int(1, Math.min(d - 1, 5));
        c = R.int(3, 12);
      } while (H.gcd(r, d) !== 1);

      const impN = w * d + r;
      const g = H.gcd(impN, c);
      const ansN = impN / g;
      const ansD = d * (c / g);
      const correct = fmt(ansN, ansD);
      const wrongs = [
        ...makeFracWrongs(impN, d, c),
        fmt(w * c + r, d * c),
        fmt(r, d * c)
      ];
      const ch = H.choices(R, correct, wrongs);
      const boxCol = R.pick(['파랑', '초록', '분홍', '보라']);
      const ovalCol = R.pick(['노랑', '주황', '파랑']);

      return {
        question: '빈 곳에 알맞은 기약분수를 고르세요.',
        figure: {
          tool: 'drawFracFlowE171H',
          input: {
            mode: 'arcFlow',
            start: 'M(' + w + ',' + r + ',' + d + ')',
            ops: ['÷ ' + c],
            end: '㉠',
            boxColor: boxCol,
            ovalColor: ovalCol
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + r + '}{' + d + '} \\div ' + c + ' = \\frac{' + impN + '}{' + d + '} \\times \\frac{1}{' + c + '} = ' + correct.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  // 로컬 보정(발문만): 화살표 그림의 빈 곳 기호
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R); if (r.figure && r.figure.tool === 'drawFracFlowE171H' && !r.question.includes('㉠')) r.question = '빈 곳 ㉠에 알맞은 수를 고르세요.'; return r; }; });
  return {
    unit: 'e601b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e601b',e)}}
