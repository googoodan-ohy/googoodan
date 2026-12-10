// ---- e404b
if(!CALLS['e404b']){CALLS['e404b']=1;try{
REGISTER((function (H) {
  const T = [];

  function mfTex(w, n, d) {
    if (n <= 0) return '$' + w + '$';
    return '$' + (w > 0 ? w : '') + '\\frac{' + n + '}{' + d + '}$';
  }

  function mfToolF(w, n, d) {
    if (n <= 0) return String(w);
    return w > 0 ? 'F(' + w + ',' + n + ',' + d + ')' : 'F(' + n + ',' + d + ')';
  }

  // 1. (자연수)-(진분수) 빈칸 채우기 (1쪽)
  T.push({
    id: 'e404b01',
    name: '(자연수)−(진분수) 계산 과정 빈칸 채우기',
    pages: [1],
    level: 1,
    gen(R) {
      const d = R.int(2, 10);
      const n = R.int(1, d - 1);
      const w = R.int(2, 9);
      const w1 = w - 1;
      const ansN = d - n;

      const expr = w + ' - F(' + n + ',' + d + ') = [㉠] F([㉡],' + d + ') - F([㉢],' + d + ') = [㉣] F([㉤],' + d + ')';
      const correct = w1 + ', ' + d + ', ' + n + ', ' + w1 + ', ' + ansN;
      const wrongs = [
        w + ', ' + d + ', ' + n + ', ' + w + ', ' + ansN,
        w1 + ', ' + n + ', ' + n + ', ' + w1 + ', ' + ansN,
        w1 + ', ' + d + ', ' + n + ', ' + w1 + ', ' + n,
        w1 + ', ' + (d - 1 || 1) + ', ' + n + ', ' + w1 + ', ' + ansN,
        w + ', ' + d + ', ' + n + ', ' + w1 + ', ' + (ansN + 1 <= d ? ansN + 1 : 1),
        w1 + ', ' + d + ', ' + d + ', ' + w1 + ', ' + ansN
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '식에서 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE132H',
          input: { mode: 'eq', expr }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + ' - \\frac{' + n + '}{' + d + '} = ' + w1 + '\\frac{' + d + '}{' + d + '} - \\frac{' + n + '}{' + d + '} = ' + w1 + '\\frac{' + ansN + '}{' + d + '}$이므로 차례로 $' + w1 + '$, $' + d + '$, $' + n + '$, $' + w1 + '$, $' + ansN + '$이다.'
      };
    }
  });

  // 2. (자연수)-(진분수) 계산하기 (2쪽)
  T.push({
    id: 'e404b02',
    name: '(자연수)−(진분수) 계산하기',
    pages: [2],
    level: 2,
    gen(R) {
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20];
      const d = R.pick(dens);
      const n = R.int(1, d - 1);
      const w = R.int(2, 9);
      const w1 = w - 1;
      const ansN = d - n;

      const correct = mfTex(w1, ansN, d);
      const wrongs = [
        mfTex(w, ansN, d),
        mfTex(w1, n, d),
        mfTex(w, n, d),
        mfTex(w1, ansN > 1 ? ansN - 1 : ansN + 1, d),
        mfTex(w1 > 1 ? w1 - 1 : w1 + 2, ansN, d),
        mfTex(w1, Math.min(d - 1, ansN + 1 === d ? 1 : ansN + 1), d)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 식을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE130H',
          input: { mode: 'box', lines: [w + ' - F(' + n + ',' + d + ')'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + ' - \\frac{' + n + '}{' + d + '} = ' + w1 + '\\frac{' + d + '}{' + d + '} - \\frac{' + n + '}{' + d + '} = ' + w1 + '\\frac{' + ansN + '}{' + d + '}$이다.'
      };
    }
  });

  // 3. (자연수)-(대분수) 방법 1 빈칸 채우기 (3쪽 (1)~(3))
  T.push({
    id: 'e404b03',
    name: '(자연수)−(대분수) 자연수에서 1만큼을 분수로 바꾸어 빼기',
    pages: [3],
    level: 2,
    gen(R) {
      const d = R.int(3, 9);
      const n = R.int(1, d - 1);
      const w2 = R.int(1, 3);
      const w1 = R.int(w2 + 2, 7);
      const a = w1 - 1;
      const diffW = a - w2;
      const diffN = d - n;

      const l1 = w1 + ' - ' + w2 + ' F(' + n + ',' + d + ') = [㉠] F([㉡],' + d + ') - ' + w2 + ' F(' + n + ',' + d + ')';
      const l2 = '= ( [㉠] - ' + w2 + ' ) + ( F([㉡],' + d + ') - F(' + n + ',' + d + ') ) = [㉢] + F([㉣],' + d + ') = [㉢] F([㉣],' + d + ')';

      const correct = a + ', ' + d + ', ' + diffW + ', ' + diffN;
      const wrongs = [
        w1 + ', ' + d + ', ' + (w1 - w2) + ', ' + diffN,
        a + ', ' + n + ', ' + diffW + ', ' + diffN,
        a + ', ' + d + ', ' + diffW + ', ' + n,
        a + ', ' + d + ', ' + (w1 - w2) + ', ' + diffN,
        w1 + ', ' + d + ', ' + diffW + ', ' + n,
        a + ', ' + (d - 1) + ', ' + diffW + ', ' + diffN
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '식에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE134H',
          input: { mode: 'lines', lines: [l1, l2], align: 'left' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + ' = ' + a + '\\frac{' + d + '}{' + d + '}$이므로 자연수끼리 빼면 $' + a + ' - ' + w2 + ' = ' + diffW + '$, 분수끼리 빼면 $\\frac{' + d + '}{' + d + '} - \\frac{' + n + '}{' + d + '} = \\frac{' + diffN + '}{' + d + '}$이다. 따라서 ㉠ $' + a + '$, ㉡ $' + d + '$, ㉢ $' + diffW + '$, ㉣ $' + diffN + '$이다.'
      };
    }
  });

  // 4. (자연수)-(대분수) 방법 2 빈칸 채우기 (3쪽 (4)~(6))
  T.push({
    id: 'e404b04',
    name: '(자연수)−(대분수) 가분수로 바꾸어 빼기',
    pages: [3],
    level: 2,
    gen(R) {
      const d = R.int(3, 9);
      const n = R.int(1, d - 1);
      const w2 = R.int(1, 3);
      const w1 = R.int(w2 + 2, 6);
      const imp1 = w1 * d;
      const imp2 = w2 * d + n;
      const diffImp = imp1 - imp2;
      const ansW = Math.floor(diffImp / d);
      const ansN = diffImp % d;

      const expr = w1 + ' - ' + w2 + ' F(' + n + ',' + d + ') = F(' + imp1 + ',' + d + ') - F([㉠],' + d + ') = F([㉡],' + d + ') = [㉢] F([㉣],' + d + ')';
      const correct = imp2 + ', ' + diffImp + ', ' + ansW + ', ' + ansN;
      const wrongs = [
        (w2 * d) + ', ' + (imp1 - w2 * d) + ', ' + (w1 - w2) + ', ' + n,
        imp2 + ', ' + diffImp + ', ' + (w1 - w2) + ', ' + ansN,
        imp2 + ', ' + (imp1 - n) + ', ' + ansW + ', ' + ansN,
        (w2 + n) + ', ' + (imp1 - w2 - n) + ', ' + ansW + ', ' + ansN,
        imp2 + ', ' + diffImp + ', ' + ansW + ', ' + n,
        (imp2 + 1) + ', ' + (diffImp - 1) + ', ' + ansW + ', ' + ansN
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '식에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE132H',
          input: { mode: 'eq', expr }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w2 + '\\frac{' + n + '}{' + d + '} = \\frac{' + imp2 + '}{' + d + '}$이므로 $\\frac{' + imp1 + '}{' + d + '} - \\frac{' + imp2 + '}{' + d + '} = \\frac{' + diffImp + '}{' + d + '} = ' + ansW + '\\frac{' + ansN + '}{' + d + '}$이다. 따라서 차례로 $' + imp2 + '$, $' + diffImp + '$, $' + ansW + '$, $' + ansN + '$이다.'
      };
    }
  });

  // 5. (자연수)-(대분수) 계산하기 (4쪽)
  T.push({
    id: 'e404b05',
    name: '(자연수)−(대분수) 계산하기',
    pages: [4],
    level: 2,
    gen(R) {
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 17];
      const d = R.pick(dens);
      const n = R.int(1, d - 1);
      const w2 = R.int(1, 9);
      const w1 = R.int(w2 + 1, Math.min(12, w2 + 6));
      const ansW = w1 - 1 - w2;
      const ansN = d - n;

      const correct = mfTex(ansW, ansN, d);
      const wrongs = [
        mfTex(ansW + 1, ansN, d),
        mfTex(ansW, n, d),
        mfTex(ansW + 1, n, d),
        mfTex(ansW, ansN > 1 ? ansN - 1 : ansN + 1, d),
        mfTex(ansW + 2, ansN, d),
        mfTex(ansW > 0 ? ansW - 1 : ansW + 2, n, d),
        mfTex(ansW + 3, ansN, d),
        mfTex(ansW + 2, n, d),
        mfTex(ansW + 3, n, d)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 식을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE130H',
          input: { mode: 'box', lines: [w1 + ' - M(' + w2 + ',' + n + ',' + d + ')'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + ' - ' + w2 + '\\frac{' + n + '}{' + d + '} = ' + (w1 - 1) + '\\frac{' + d + '}{' + d + '} - ' + w2 + '\\frac{' + n + '}{' + d + '} = ' + (ansW > 0 ? ansW : '') + '\\frac{' + ansN + '}{' + d + '}$이다.'
      };
    }
  });

  // 6. 받아내림이 있는 대분수의 뺄셈 - 방법 1 빈칸 채우기 (5쪽 (1)~(3))
  T.push({
    id: 'e404b06',
    name: '받아내림이 있는 대분수의 뺄셈 - 자연수에서 1만큼을 분수로 바꾸어 빼기',
    pages: [5],
    level: 2,
    gen(R) {
      const d = R.int(3, 8);
      const n2 = R.int(2, d - 1);
      const n1 = R.int(1, n2 - 1);
      const w2 = R.int(1, 3);
      const w1 = R.int(w2 + 2, 7);

      const a = w1 - 1;
      const b = d + n1;
      const c = a - w2;
      const e = b - n2;

      const l1 = w1 + ' F(' + n1 + ',' + d + ') - ' + w2 + ' F(' + n2 + ',' + d + ') = [㉠] F([㉡],' + d + ') - ' + w2 + ' F(' + n2 + ',' + d + ')';
      const l2 = '= ( [㉠] - ' + w2 + ' ) + ( F([㉡],' + d + ') - F(' + n2 + ',' + d + ') ) = [㉢] + F([㉣],' + d + ') = [㉢] F([㉣],' + d + ')';

      const correct = a + ', ' + b + ', ' + c + ', ' + e;
      const wrongs = [
        w1 + ', ' + b + ', ' + (w1 - w2) + ', ' + e,
        a + ', ' + d + ', ' + c + ', ' + (d - n2 + n1),
        a + ', ' + b + ', ' + (w1 - w2) + ', ' + e,
        a + ', ' + b + ', ' + c + ', ' + (n2 - n1),
        w1 + ', ' + d + ', ' + c + ', ' + e,
        a + ', ' + (d + n2) + ', ' + c + ', ' + e
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '식에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE134H',
          input: { mode: 'lines', lines: [l1, l2], align: 'left' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + '\\frac{' + n1 + '}{' + d + '} = ' + a + '\\frac{' + b + '}{' + d + '}$이므로 자연수끼리 빼면 $' + a + ' - ' + w2 + ' = ' + c + '$, 분수끼리 빼면 $\\frac{' + b + '}{' + d + '} - \\frac{' + n2 + '}{' + d + '} = \\frac{' + e + '}{' + d + '}$이다. 따라서 ㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$, ㉣ $' + e + '$이다.'
      };
    }
  });

  // 7. 받아내림이 있는 대분수의 뺄셈 - 방법 2 빈칸 채우기 (5쪽 (4)~(6))
  T.push({
    id: 'e404b07',
    name: '받아내림이 있는 대분수의 뺄셈 - 가분수로 바꾸어 빼기',
    pages: [5],
    level: 2,
    gen(R) {
      const d = R.int(3, 8);
      const n2 = R.int(2, d - 1);
      const n1 = R.int(1, n2 - 1);
      const w2 = R.int(1, 3);
      const w1 = R.int(w2 + 2, 7);

      const imp1 = w1 * d + n1;
      const imp2 = w2 * d + n2;
      const diffImp = imp1 - imp2;
      const ansW = Math.floor(diffImp / d);
      const ansN = diffImp % d;

      const expr = w1 + ' F(' + n1 + ',' + d + ') - ' + w2 + ' F(' + n2 + ',' + d + ') = F([㉠],' + d + ') - F([㉡],' + d + ') = F([㉢],' + d + ') = [㉣] F([㉤],' + d + ')';
      const correct = imp1 + ', ' + imp2 + ', ' + diffImp + ', ' + ansW + ', ' + ansN;
      const wrongs = [
        (w1 * d) + ', ' + imp2 + ', ' + (w1 * d - imp2) + ', ' + ansW + ', ' + ansN,
        imp1 + ', ' + imp2 + ', ' + diffImp + ', ' + (w1 - w2) + ', ' + ansN,
        imp1 + ', ' + (w2 * d) + ', ' + diffImp + ', ' + ansW + ', ' + ansN,
        imp1 + ', ' + imp2 + ', ' + diffImp + ', ' + ansW + ', ' + (n2 - n1),
        (imp1 + 1) + ', ' + imp2 + ', ' + (diffImp + 1) + ', ' + ansW + ', ' + ansN,
        imp1 + ', ' + (imp2 - 1) + ', ' + (diffImp + 1) + ', ' + ansW + ', ' + ansN
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '식에서 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE132H',
          input: { mode: 'eq', expr }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + '\\frac{' + n1 + '}{' + d + '} = \\frac{' + imp1 + '}{' + d + '}$, $' + w2 + '\\frac{' + n2 + '}{' + d + '} = \\frac{' + imp2 + '}{' + d + '}$이므로 빼면 $\\frac{' + diffImp + '}{' + d + '} = ' + ansW + '\\frac{' + ansN + '}{' + d + '}$이다.'
      };
    }
  });

  // 8. 받아내림이 있는 대분수의 뺄셈 계산하기 (6쪽, 7쪽)
  T.push({
    id: 'e404b08',
    name: '받아내림이 있는 대분수의 뺄셈 계산하기',
    pages: [6, 7],
    level: 2,
    gen(R) {
      const dens = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 18, 20];
      const d = R.pick(dens);
      const n2 = R.int(2, d - 1);
      const n1 = R.int(1, n2 - 1);
      const w2 = R.int(1, 6);
      const w1 = R.int(w2 + 1, Math.min(11, w2 + 5));

      const ansW = w1 - 1 - w2;
      const ansN = d + n1 - n2;

      const correct = mfTex(ansW, ansN, d);
      const wrongs = [
        mfTex(ansW + 1, ansN, d),
        mfTex(ansW, n2 - n1, d),
        mfTex(ansW + 1, n2 - n1, d),
        mfTex(ansW, ansN > 1 ? ansN - 1 : ansN + 1, d),
        mfTex(ansW + 2, ansN, d),
        mfTex(ansW > 0 ? ansW - 1 : ansW + 2, n2 - n1, d),
        mfTex(ansW + 3, ansN, d),
        mfTex(ansW + 2, n2 - n1, d)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 식을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE130H',
          input: { mode: 'box', lines: ['M(' + w1 + ',' + n1 + ',' + d + ') - M(' + w2 + ',' + n2 + ',' + d + ')'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + '\\frac{' + n1 + '}{' + d + '} - ' + w2 + '\\frac{' + n2 + '}{' + d + '} = ' + (w1 - 1) + '\\frac{' + (d + n1) + '}{' + d + '} - ' + w2 + '\\frac{' + n2 + '}{' + d + '} = ' + (ansW > 0 ? ansW : '') + '\\frac{' + ansN + '}{' + d + '}$이다.'
      };
    }
  });

  // 9. 받아내림이 있는 대분수의 두 번 뺄셈 화살표 도식 (8쪽)
  T.push({
    id: 'e404b09',
    name: '받아내림이 있는 대분수의 연속 뺄셈 (화살표 도식)',
    pages: [8],
    level: 3,
    gen(R) {
      const dens = [4, 5, 6, 7, 8, 9, 10, 13];
      const d = R.pick(dens);

      // 두 단계 모두 받아내림이 일어나도록 구성: n1 < n2 이고 (d + n1 - n2) < n3
      // 즉 d + n1 < n2 + n3. n2, n3 <= d - 1 이므로 n2 + n3 >= d + 2 여야 함.
      const n2 = R.int(Math.floor(d / 2) + 1, d - 1);
      const minN3 = Math.max(2, d + 2 - n2);
      const n3 = R.int(minN3, d - 1);
      const maxN1 = Math.min(n2 - 1, n2 + n3 - d - 1);
      const n1 = R.int(1, Math.max(1, maxN1));

      const w2 = R.int(1, 5);
      const w3 = R.int(1, 4);
      const extraW = R.int(0, 3);
      const w1 = w2 + w3 + 2 + extraW;

      const midW = w1 - 1 - w2;
      const midN = d + n1 - n2;

      const endW = midW - 1 - w3;
      const endN = d + midN - n3;

      const midStr = mfTex(midW, midN, d);
      const endStr = mfTex(endW, endN, d);

      const correct = '㉠ ' + midStr + ', ㉡ ' + endStr;
      const wrongs = [
        '㉠ ' + mfTex(midW + 1, midN, d) + ', ㉡ ' + mfTex(endW + 1, endN, d),
        '㉠ ' + midStr + ', ㉡ ' + mfTex(endW + 1, endN, d),
        '㉠ ' + mfTex(midW + 1, n2 - n1, d) + ', ㉡ ' + endStr,
        '㉠ ' + midStr + ', ㉡ ' + mfTex(endW, Math.abs(n3 - midN) || 1, d),
        '㉠ ' + mfTex(midW, n2 - n1, d) + ', ㉡ ' + mfTex(endW, endN > 1 ? endN - 1 : endN + 1, d),
        '㉠ ' + mfTex(midW + 1, midN, d) + ', ㉡ ' + endStr
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '빈 곳 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE132H',
          input: {
            mode: 'flow',
            start: mfToolF(w1, n1, d),
            steps: [
              { op: '− ' + mfToolF(w2, n2, d), val: '㉠' },
              { op: '− ' + mfToolF(w3, n3, d), val: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + w1 + '\\frac{' + n1 + '}{' + d + '} - ' + w2 + '\\frac{' + n2 + '}{' + d + '} = ' + (midW > 0 ? midW : '') + '\\frac{' + midN + '}{' + d + '}$이고, ㉡은 $' + (midW > 0 ? midW : '') + '\\frac{' + midN + '}{' + d + '} - ' + w3 + '\\frac{' + n3 + '}{' + d + '} = ' + (endW > 0 ? endW : '') + '\\frac{' + endN + '}{' + d + '}$이다.'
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
  T.forEach((t) => { if (t.id === 'e404b03') { const g = t.gen; t.gen = (R) => { const r = g(R); const L = r.figure.input.lines, head = L[0].split(' = ')[0], P = L[1].replace(/^= /, '').split(' = '); r.figure = { tool: 'drawFracBoxE132H', input: { mode: 'eq', expr: head + ' = ' + P[0] + ' = ' + P[P.length - 1] } }; return r; }; } });
  T.forEach((t) => { const g = t.gen; t.gen = (R) => { const r = boxTo(g(R)); if (r.figure.input.expr) r.figure.input.expr = r.figure.input.expr.replace(/ - /g, ' − '); return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e404b06'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e404b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e404b',e)}}
