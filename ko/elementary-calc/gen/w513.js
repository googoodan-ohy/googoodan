// ---- w513
if(!CALLS['w513']){CALLS['w513']=1;try{
REGISTER((function (H) {
  const T = [];

  function mTex(w, n, d) {
    if (n === 0) return String(w);
    return (w ? w + '' : '') + '\\frac{' + n + '}{' + d + '}';
  }
  function mReduced(totalN, d) {
    const g = H.gcd(totalN, d) || 1;
    const rn = totalN / g, rd = d / g;
    const w = Math.floor(rn / rd), rem = rn % rd;
    return mTex(w, rem, rd);
  }
  function fracChoices(R, totalN, d, rawW) {
    const ans = '$' + mReduced(totalN, d) + '$';
    const wList = [];
    for (const x of rawW) if (x && x !== ans) wList.push(x);
    for (const dn of [1, -1, 2, -2, 3, -3, 4, -4, 5]) {
      if (totalN + dn > 0) wList.push('$' + mReduced(totalN + dn, d) + '$');
    }
    return H.choices(R, ans, wList);
  }

  // 묶음 1 (1, 2, 3, 4번), 묶음 17 중 46번: 통분하여 진분수 덧셈·뺄셈 빈칸 채우기
  T.push({
    id: 'w51301',
    name: '통분하여 분수의 덧셈과 뺄셈 빈칸 채우기',
    pages: [1, 2, 3, 4, 46],
    level: 3,
    gen(R) {
      const isSub = R.int(0, 2) === 0;
      const pairs = [
        [2, 3], [2, 5], [2, 7], [3, 4], [3, 5], [3, 7], [3, 8], [4, 5], [4, 7],
        [4, 9], [5, 6], [5, 8], [6, 8], [6, 9], [6, 10], [8, 12], [9, 12], [10, 15], [15, 20]
      ];
      let d1, d2, n1, n2, L, a, b, c;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        if (!isSub && a + b < L) { c = a + b; break; }
        if (isSub && a > b) { c = a - b; break; }
      }
      const op = isSub ? '-' : '+';
      const eq = `F(${n1},${d1}) ${op} F(${n2},${d2}) = F([㉠],${L}) ${op} F([㉡],${L}) = F([㉢],${L})`;
      const ans = `$${a}$, $${b}$, $${c}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${c}$`,
        `$${a}$, $${b}$, $${isSub ? a + b : Math.abs(a - b) || 1}$`,
        `$${n1}$, $${n2}$, $${isSub ? Math.max(1, n1 - n2) : n1 + n2}$`,
        `$${a + 1}$, $${b}$, $${c + 1}$`,
        `$${a}$, $${b + 1}$, $${c + 1}$`,
        `$${a + 2}$, $${b}$, $${c + 2}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines: [eq] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}} ${op} \\frac{${n2}}{${d2}} = \\frac{${a}}{${L}} ${op} \\frac{${b}}{${L}} = \\frac{${c}}{${L}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  // 묶음 2 중 진분수 덧셈·뺄셈 (5, 9, 12번)
  T.push({
    id: 'w51302',
    name: '받아올림이 없는 진분수의 덧셈과 뺄셈',
    pages: [5, 9, 12],
    level: 3,
    gen(R) {
      const isSub = R.int(0, 2) === 0;
      const pairs = [
        [2, 3], [2, 5], [2, 7], [2, 9], [3, 4], [3, 5], [3, 7], [3, 8], [3, 10], [3, 11],
        [4, 5], [4, 7], [4, 9], [5, 6], [5, 7], [5, 8], [5, 9], [6, 8], [8, 12], [10, 15]
      ];
      let d1, d2, n1, n2, L, a, b, c;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        if (!isSub && a + b < L) { c = a + b; break; }
        if (isSub && a > b) { c = a - b; break; }
      }
      const op = isSub ? '-' : '+';
      const ch = fracChoices(R, c, L, [
        '$' + mReduced(isSub ? Math.max(1, n1 - n2) : n1 + n2, d1 + d2) + '$',
        '$' + mReduced(isSub ? Math.max(1, n1 - n2) : n1 + n2, L) + '$',
        '$' + mReduced(isSub ? a + b : Math.max(1, Math.abs(a - b)), L) + '$'
      ]);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines: [`F(${n1},${d1}) ${op} F(${n2},${d2})`] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}} ${op} \\frac{${n2}}{${d2}} = \\frac{${a}}{${L}} ${op} \\frac{${b}}{${L}} = ${mReduced(c, L)}$이다.`
      };
    }
  });

  // 묶음 2 중 대분수 뺄셈 (6, 7, 8, 10, 11번)
  T.push({
    id: 'w51303',
    name: '분모가 다른 대분수의 뺄셈',
    pages: [6, 7, 8, 10, 11],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 3], [2, 5], [3, 4], [3, 5], [3, 7], [3, 8], [3, 9], [4, 5], [4, 7],
        [4, 9], [5, 6], [5, 8], [6, 8], [6, 9], [8, 12], [9, 12], [10, 15]
      ];
      let d1, d2, n1, n2, w1, w2, L, a, b, total1, total2, diff;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        w2 = R.int(1, 4);
        w1 = w2 + R.int(1, 4);
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        if (a === b) continue;
        total1 = w1 * L + a;
        total2 = w2 * L + b;
        diff = total1 - total2;
        if (diff > L) break;
      }
      const hasUnit = R.int(0, 2) === 0;
      const unit = hasUnit ? R.pick(['cm', 'm']) : '';
      const line = hasUnit ? `M(${w1},${n1},${d1}) ${unit} - M(${w2},${n2},${d2}) ${unit}` : `M(${w1},${n1},${d1}) - M(${w2},${n2},${d2})`;
      const ansTex = mReduced(diff, L);
      const ansStr = hasUnit ? `$${ansTex}\\text{ ${unit}}$` : `$${ansTex}$`;
      const rawW = [];
      for (const dn of [1, -1, 2, -2, L, -L, Math.abs(a - b)]) {
        if (diff + dn > 0 && diff + dn !== diff) {
          const t = mReduced(diff + dn, L);
          rawW.push(hasUnit ? `$${t}\\text{ ${unit}}$` : `$${t}$`);
        }
      }
      const ch = H.choices(R, ansStr, rawW);
      return {
        question: hasUnit ? '단위에 맞게 계산한 값을 고르세요.' : '다음을 계산한 값을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines: [line] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} - ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${a}}{${L}} - ${w2}\\frac{${b}}{${L}} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 3 (13, 14번): 음료 만들기 문장제 (진분수 덧셈, 합 < 1)
  T.push({
    id: 'w51304',
    name: '음료 만들기 - 진분수의 덧셈 활용',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const names = ['지우', '민성', '서연', '하준', '도윤', '지민', '수아', '태민'];
      const fruits = ['매실', '딸기', '오렌지', '포도', '레몬', '복숭아', '블루베리', '사과'];
      const drinks = ['음료', '주스', '에이드'];
      const name = R.pick(names);
      const fruit = R.pick(fruits);
      const drink = R.pick(drinks);
      const fullDrink = `${fruit} ${drink}`;
      const pairs = [
        [4, 6], [4, 10], [5, 10], [6, 8], [6, 9], [6, 15], [8, 12], [9, 12], [10, 15], [3, 8], [4, 9], [5, 8]
      ];
      let d1, d2, n1, n2, L, a, b, c;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, Math.min(3, d1 - 1));
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        if (a + b < L) { c = a + b; break; }
      }
      const ch = fracChoices(R, c, L, [
        '$' + mReduced(n1 + n2, d1 + d2) + '$',
        '$' + mReduced(Math.max(1, Math.abs(a - b)), L) + '$'
      ]);
      const lines = [
        `① 컵에 ${fruit} 원액 ${n1}/${d1} L를 넣습니다.`,
        `② 그 컵에 물 ${n2}/${d2} L를 넣습니다.`,
        `③ 원액과 물이 잘 섞이게 젓습니다.`
      ];
      return {
        question: `${name}${H.josa(name, '은는')} 다음과 같이 ${fullDrink}${H.josa(fullDrink, '을를')} 만들었습니다. ${name}${H.josa(name, '이가')} 만든 ${fullDrink}${H.josa(fullDrink, '은는')} 몇 $\\text{L}$인지 기약분수로 구한 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE170H',
          input: { mode: 'box', title: `${fullDrink} 만드는 방법`, align: 'left', rounded: true, lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${a}}{${L}} + \\frac{${b}}{${L}} = ${mReduced(c, L)}\\text{ (L)}$이다.`
      };
    }
  });

  // 묶음 4 중 15번: 그림을 보고 진분수 덧셈 빈칸 3개 채우기 (합 > 1)
  T.push({
    id: 'w51305',
    name: '사각형 그림을 보고 진분수의 덧셈 빈칸 채우기',
    pages: [15],
    level: 4,
    gen(R) {
      const pairs = [[3, 2], [5, 2], [4, 3], [5, 3], [7, 2], [7, 3]];
      let r, c, n1, n2, L, a, b, rem;
      while (true) {
        [r, c] = R.pick(pairs);
        n1 = R.int(1, r - 1);
        n2 = R.int(1, c - 1);
        if (H.gcd(n1, r) > 1 || H.gcd(n2, c) > 1) continue;
        L = r * c;
        a = n1 * c;
        b = n2 * r;
        if (a + b > L) { rem = a + b - L; break; }
      }
      const col = R.pick(['초록', '파랑', '보라', '주황', '분홍']);
      const ans = `$${a}$, $${b}$, $${rem}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${rem}$`,
        `$${a}$, $${b}$, $${a + b}$`,
        `$${n1}$, $${n2}$, $${rem}$`,
        `$${a + 1}$, $${b}$, $${rem + 1}$`,
        `$${a}$, $${b + 1}$, $${rem + 1}$`,
        `$${a}$, $${b}$, $${Math.max(1, rem - 1)}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracVisualE169H',
          input: {
            mode: 'gridAdd',
            rows: r,
            cols: c,
            g1: { count: a, dir: 'h', color: col },
            g2: { count: b, dir: 'v', color: col },
            resGrids: [{ c1: a, c2: L - a }, { c1: 0, c2: rem }],
            eqLines: [`F(${n1},${r}) + F(${n2},${c}) = F([㉠],${L}) + F([㉡],${L}) = M(1,[㉢],${L})`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${r}} + \\frac{${n2}}{${c}} = \\frac{${a}}{${L}} + \\frac{${b}}{${L}} = 1\\frac{${rem}}{${L}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${rem}$이다.`
      };
    }
  });

  // 묶음 4 중 16번: 그림을 보고 진분수 덧셈 결과 구하기 (합 > 1)
  T.push({
    id: 'w51306',
    name: '사각형 그림을 보고 진분수의 합 구하기',
    pages: [16],
    level: 4,
    gen(R) {
      const pairs = [[3, 2], [5, 2], [4, 3], [5, 3], [7, 2], [7, 3]];
      let r, c, n1, n2, L, a, b, sum;
      while (true) {
        [r, c] = R.pick(pairs);
        n1 = R.int(1, r - 1);
        n2 = R.int(1, c - 1);
        if (H.gcd(n1, r) > 1 || H.gcd(n2, c) > 1) continue;
        L = r * c;
        a = n1 * c;
        b = n2 * r;
        if (a + b > L) { sum = a + b; break; }
      }
      const col = R.pick(['노랑', '초록', '파랑', '보라', '분홍']);
      const ch = fracChoices(R, sum, L, [
        '$' + mReduced(n1 + n2, r + c) + '$',
        '$' + mReduced(sum - L, L) + '$'
      ]);
      return {
        question: '그림을 보고 ㉠에 알맞은 분수를 고르세요.',
        figure: {
          tool: 'drawFracVisualE169H',
          input: {
            mode: 'gridAdd',
            rows: r,
            cols: c,
            g1: { count: a, dir: 'h', color: col },
            g2: { count: b, dir: 'v', color: col },
            resGrids: [{ c1: a, c2: L - a }, { c1: 0, c2: sum - L }],
            eqLines: [`F(${n1},${r}) + F(${n2},${c}) = [㉠]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${r}} + \\frac{${n2}}{${c}} = \\frac{${a}}{${L}} + \\frac{${b}}{${L}} = \\frac{${sum}}{${L}} = 1\\frac{${sum - L}}{${L}}$이다.`
      };
    }
  });

  // 묶음 5 (17번): 두 분모의 곱을 공통분모로 하여 진분수 덧셈 과정 빈칸 채우기
  T.push({
    id: 'w51307',
    name: '두 분모의 곱을 공통분모로 하여 진분수 더하기 (과정)',
    pages: [17],
    level: 3,
    gen(R) {
      const pairs = [[2, 3], [2, 5], [2, 7], [3, 4], [3, 5], [3, 7], [3, 8], [4, 5], [4, 7], [4, 9], [5, 6], [5, 7], [5, 8]];
      let d1, d2, n1, n2, P, a, b, sum, rem;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        P = d1 * d2;
        a = n1 * d2;
        b = n2 * d1;
        sum = a + b;
        if (sum > P) { rem = sum - P; break; }
      }
      const lines = [
        `F(${n1},${d1}) + F(${n2},${d2}) = F(${n1}×${d2},${d1}×${d2}) + F(${n2}×${d1},${d2}×${d1})`,
        `= F([㉠],${P}) + F([㉡],${P}) = F([㉢],${P}) = M(1,[㉣],${P})`
      ];
      const ans = `$${a}$, $${b}$, $${sum}$, $${rem}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${sum}$, $${rem}$`,
        `$${a}$, $${b}$, $${sum}$, $${sum}$`,
        `$${a}$, $${b}$, $${rem}$, $${sum}$`,
        `$${d2}$, $${d1}$, $${sum}$, $${rem}$`,
        `$${a + 1}$, $${b}$, $${sum + 1}$, $${rem + 1}$`,
        `$${a}$, $${b + 1}$, $${sum + 1}$, $${rem + 1}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${a}}{${P}} + \\frac{${b}}{${P}} = \\frac{${sum}}{${P}} = 1\\frac{${rem}}{${P}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${sum}$, ㉣은 $${rem}$이다.`
      };
    }
  });

  // 묶음 6 (18번): 두 분모의 최소공배수를 공통분모로 하여 진분수 덧셈 과정 빈칸 채우기
  T.push({
    id: 'w51308',
    name: '최소공배수를 공통분모로 하여 진분수 더하기 (과정)',
    pages: [18],
    level: 4,
    gen(R) {
      const pairs = [
        [4, 6], [6, 8], [6, 9], [6, 10], [8, 10], [8, 12], [9, 12], [9, 15], [10, 12], [10, 15], [12, 15], [12, 16]
      ];
      let d1, d2, n1, n2, L, m1, m2, a, b, sum, rem;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        m1 = L / d1;
        m2 = L / d2;
        a = n1 * m1;
        b = n2 * m2;
        sum = a + b;
        if (sum > L && H.gcd(sum, L) === 1) { rem = sum - L; break; }
      }
      const lines = [
        `F(${n1},${d1}) + F(${n2},${d2}) = F(${n1}×${m1},${d1}×${m1}) + F(${n2}×${m2},${d2}×${m2})`,
        `= F([㉠],${L}) + F([㉡],${L}) = F([㉢],${L}) = M(1,[㉣],${L})`
      ];
      const ans = `$${a}$, $${b}$, $${sum}$, $${rem}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${sum}$, $${rem}$`,
        `$${a}$, $${b}$, $${sum}$, $${sum}$`,
        `$${a}$, $${b}$, $${rem}$, $${sum}$`,
        `$${m1}$, $${m2}$, $${sum}$, $${rem}$`,
        `$${a + 1}$, $${b}$, $${sum + 1}$, $${rem + 1}$`,
        `$${a}$, $${b + 1}$, $${sum + 1}$, $${rem + 1}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${a}}{${L}} + \\frac{${b}}{${L}} = \\frac{${sum}}{${L}} = 1\\frac{${rem}}{${L}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${sum}$, ㉣은 $${rem}$이다.`
      };
    }
  });

  // 묶음 7 (19, 20, 21, 22번): 받아올림이 있는 진분수의 덧셈
  T.push({
    id: 'w51309',
    name: '받아올림이 있는 진분수의 덧셈',
    pages: [19, 20, 21, 22],
    level: 4,
    gen(R) {
      const pairs = [
        [2, 3], [3, 4], [3, 5], [4, 5], [4, 7], [4, 9], [5, 6], [5, 7], [5, 8], [5, 9],
        [6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 15], [12, 20], [12, 30]
      ];
      let d1, d2, n1, n2, L, a, b, sum;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        sum = a + b;
        if (sum > L) break;
      }
      const ch = fracChoices(R, sum, L, [
        '$' + mReduced(n1 + n2, d1 + d2) + '$',
        '$' + mReduced(sum - L, L) + '$'
      ]);
      return {
        question: '다음을 계산하여 대분수로 나타낸 것을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines: [`F(${n1},${d1}) + F(${n2},${d2})`] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${a}}{${L}} + \\frac{${b}}{${L}} = \\frac{${sum}}{${L}} = ${mReduced(sum, L)}$이다.`
      };
    }
  });

  // 묶음 8 (23, 24, 25번): 받아올림이 있는 진분수의 덧셈 문장제
  T.push({
    id: 'w51310',
    name: '받아올림이 있는 진분수의 덧셈 문장제',
    pages: [23, 24, 25],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      const pairs = [
        [2, 5], [3, 4], [3, 5], [3, 8], [4, 5], [5, 6], [5, 8], [6, 8], [8, 12], [10, 15], [12, 20], [20, 60]
      ];
      let d1, d2, n1, n2, L, a, b, sum;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        sum = a + b;
        if (sum > L) break;
      }
      let question, unit;
      if (mode === 0) {
        const vegs = [['오이', '당근'], ['감자', '고구마'], ['사과', '배'], ['딸기', '포도'], ['양파', '무'], ['토마토', '참외']];
        const [v1, v2] = R.pick(vegs);
        unit = 'kg';
        question = `${v1}${H.josa(v1, '이가')} $\\frac{${n1}}{${d1}}\\text{ kg}$ 있고, ${v2}${H.josa(v2, '은는')} $\\frac{${n2}}{${d2}}\\text{ kg}$ 있습니다. ${v1}${H.josa(v1, '과와')} ${v2}${H.josa(v2, '은는')} 모두 몇 $\\text{kg}$인지 고르세요.`;
      } else {
        const names = ['성재', '민지', '현우', '수빈', '준호', '예린', '태호', '소연'];
        const acts = ['줄넘기를', '자전거 타기를', '달리기를', '독서를', '피아노 연습을'];
        const name = R.pick(names);
        const act = R.pick(acts);
        unit = '시간';
        question = `${name}${H.josa(name, '은는')} ${act} 오늘 오전에 $\\frac{${n1}}{${d1}}$시간, 오후에 $\\frac{${n2}}{${d2}}$시간 동안 했습니다. ${name}${H.josa(name, '은는')} 오늘 오전과 오후에 ${act} 모두 몇 시간 했는지 고르세요.`;
      }
      const ch = fracChoices(R, sum, L, [
        '$' + mReduced(n1 + n2, d1 + d2) + '$',
        '$' + mReduced(sum - L, L) + '$'
      ]);
      return {
        question,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${a}}{${L}} + \\frac{${b}}{${L}} = ${mReduced(sum, L)}$(${unit})이다.`
      };
    }
  });

  // 묶음 9 (26, 27번): 잘못 계산한 진분수의 덧셈 바르게 계산하기
  T.push({
    id: 'w51311',
    name: '잘못 계산한 진분수의 덧셈 바르게 계산하기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const names = ['시윤', '다래', '지호', '은서', '준서', '하은', '우진', '채원'];
      const name = R.pick(names);
      const pairs = [[3, 4], [4, 5], [4, 10], [5, 6], [5, 8], [6, 8], [7, 8], [8, 11], [6, 10], [8, 12]];
      let d1, d2, n1, n2, L, a, b, sum;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        sum = a + b;
        if (sum > L) break;
      }
      const wrongB = Math.min(L - 1, b + R.pick([2, 3, 4]));
      const wrongSum = a + wrongB;
      const wW = Math.floor(wrongSum / L);
      const wRem = wrongSum % L || 1;
      const line = `F(${n1},${d1}) + F(${n2},${d2}) = F(${a},${L}) + F(${wrongB},${L}) = F(${wrongSum},${L}) = M(${wW},${wRem},${L})`;
      const ch = fracChoices(R, sum, L, [
        '$' + mReduced(wrongSum, L) + '$',
        '$' + mReduced(n1 + n2, d1 + d2) + '$'
      ]);
      return {
        question: `${name}이가 잘못 계산한 식입니다. 틀린 부분을 찾아 바르게 계산한 값을 고르세요.`,
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines: [line] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `바르게 통분하여 계산하면 $\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${a}}{${L}} + \\frac{${b}}{${L}} = \\frac{${sum}}{${L}} = ${mReduced(sum, L)}$이다.`
      };
    }
  });

  // 묶음 10 (28, 29, 30, 31번): 받아올림이 없는 대분수의 덧셈 과정 빈칸 채우기
  T.push({
    id: 'w51312',
    name: '받아올림이 없는 대분수의 덧셈 (과정)',
    pages: [28, 29, 30, 31],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 3], [2, 5], [3, 4], [3, 5], [3, 8], [4, 5], [4, 8], [5, 6], [6, 8], [8, 12], [6, 9], [10, 15]
      ];
      let d1, d2, n1, n2, w1, w2, L, a, b, c;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        if (a + b < L) {
          c = a + b;
          w1 = R.int(1, 6);
          w2 = R.int(1, 5);
          break;
        }
      }
      const wSum = w1 + w2;
      const lines = [
        `M(${w1},${n1},${d1}) + M(${w2},${n2},${d2}) = M(${w1},[㉠],${L}) + M(${w2},[㉡],${L})`,
        `= (${w1} + ${w2}) + ( F([㉠],${L}) + F([㉡],${L}) )`,
        `= ${wSum} + F([㉢],${L}) = M(${wSum},[㉢],${L})`
      ];
      const ans = `$${a}$, $${b}$, $${c}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${c}$`,
        `$${n1}$, $${n2}$, $${n1 + n2}$`,
        `$${a}$, $${b}$, $${Math.max(1, Math.abs(a - b))}$`,
        `$${a + 1}$, $${b}$, $${c + 1}$`,
        `$${a}$, $${b + 1}$, $${c + 1}$`,
        `$${a + 2}$, $${b}$, $${c + 2}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${a}}{${L}} + ${w2}\\frac{${b}}{${L}} = ${wSum}\\frac{${c}}{${L}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  // 묶음 11 (32, 33번): <보기>와 같이 가분수로 바꾸어 대분수 덧셈하기
  T.push({
    id: 'w51313',
    name: '<보기>와 같이 가분수로 바꾸어 대분수 더하기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const pairs = [
        [2, 3], [3, 4], [3, 5], [4, 5], [3, 9], [4, 6], [6, 8], [4, 9], [5, 6]
      ];
      let d1, d2, n1, n2, w1, w2, L, imp1, imp2, a, b, sum;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        w1 = R.int(1, 4);
        w2 = R.int(1, 4);
        L = H.lcm(d1, d2);
        imp1 = w1 * d1 + n1;
        imp2 = w2 * d2 + n2;
        a = imp1 * (L / d1);
        b = imp2 * (L / d2);
        sum = a + b;
        if ((n1 * (L / d1) + n2 * (L / d2)) > L) break;
      }
      const exLines = [
        'M(2,3,5) + M(1,2,3) = F(13,5) + F(5,3) = F(39,15) + F(25,15)',
        '= F(64,15) = M(4,4,15)'
      ];
      const probLine = `M(${w1},${n1},${d1}) + M(${w2},${n2},${d2})`;
      const ch = fracChoices(R, sum, L, [
        '$' + mReduced(sum - L, L) + '$',
        '$' + mReduced(sum + L, L) + '$'
      ]);
      return {
        question: '<보기>와 같은 방법으로 계산하여 기약분수로 나타낸 것을 고르세요.',
        figure: { tool: 'drawFracBoxE171H', input: { mode: 'exampleBox', exLines, probLine } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = \\frac{${imp1}}{${d1}} + \\frac{${imp2}}{${d2}} = \\frac{${a}}{${L}} + \\frac{${b}}{${L}} = \\frac{${sum}}{${L}} = ${mReduced(sum, L)}$이다.`
      };
    }
  });

  // 묶음 12 (34, 35, 36, 37번) + 묶음 13 (38번): 받아올림이 없는 대분수의 덧셈
  T.push({
    id: 'w51314',
    name: '받아올림이 없는 대분수의 덧셈',
    pages: [34, 35, 36, 37, 38],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 3], [2, 5], [3, 4], [3, 5], [3, 7], [4, 5], [5, 6], [6, 7], [6, 8], [6, 15], [8, 12], [9, 12], [10, 15]
      ];
      let d1, d2, n1, n2, w1, w2, L, a, b, sum;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        if (a + b < L) {
          w1 = R.int(1, 6);
          w2 = R.int(1, 10);
          sum = (w1 + w2) * L + a + b;
          break;
        }
      }
      const ch = fracChoices(R, sum, L, [
        '$' + mReduced((w1 + w2) * (d1 + d2) + n1 + n2, d1 + d2) + '$',
        '$' + mReduced(sum + L, L) + '$'
      ]);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines: [`M(${w1},${n1},${d1}) + M(${w2},${n2},${d2})`] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${a}}{${L}} + ${w2}\\frac{${b}}{${L}} = ${mReduced(sum, L)}$이다.`
      };
    }
  });

  // 묶음 14 (39, 40, 41번): 한 분모가 다른 분모의 배수인 받아올림 있는 대분수의 덧셈 (3단계)
  T.push({
    id: 'w51315',
    name: '받아올림이 있는 대분수의 덧셈 (한 분모가 다른 분모의 배수)',
    pages: [39, 40, 41],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 4], [2, 6], [2, 8], [2, 10], [3, 6], [3, 9], [3, 12], [4, 8], [4, 12], [5, 10], [5, 15], [6, 12]
      ];
      let d1, d2, n1, n2, w1, w2, L, a, b, sum;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        if (a + b > L) {
          w1 = R.int(1, 6);
          w2 = R.int(1, 5);
          sum = (w1 + w2) * L + a + b;
          break;
        }
      }
      const ch = fracChoices(R, sum, L, [
        '$' + mReduced(sum - L, L) + '$',
        '$' + mReduced((w1 + w2) * L + n1 + n2, L) + '$'
      ]);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines: [`M(${w1},${n1},${d1}) + M(${w2},${n2},${d2})`] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${a}}{${L}} + ${w2}\\frac{${b}}{${L}} = ${mReduced(sum, L)}$이다.`
      };
    }
  });

  // 묶음 15 (42번): 받아올림이 있는 대분수의 덧셈 (4단계)
  T.push({
    id: 'w51316',
    name: '받아올림이 있는 대분수의 덧셈',
    pages: [42],
    level: 4,
    gen(R) {
      const pairs = [
        [2, 3], [3, 4], [3, 5], [4, 5], [4, 7], [4, 9], [5, 6], [5, 7], [5, 8], [6, 8], [6, 9], [8, 12], [9, 12]
      ];
      let d1, d2, n1, n2, w1, w2, L, a, b, sum;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        if (a + b > L) {
          w1 = R.int(1, 6);
          w2 = R.int(1, 5);
          sum = (w1 + w2) * L + a + b;
          break;
        }
      }
      const ch = fracChoices(R, sum, L, [
        '$' + mReduced(sum - L, L) + '$',
        '$' + mReduced(sum + L, L) + '$'
      ]);
      return {
        question: '계산한 값을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines: [`M(${w1},${n1},${d1}) + M(${w2},${n2},${d2})`] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${a}}{${L}} + ${w2}\\frac{${b}}{${L}} = ${mReduced(sum, L)}$이다.`
      };
    }
  });

  // 묶음 16 (43, 44번): 받아올림이 있는 대분수의 덧셈 문장제
  T.push({
    id: 'w51317',
    name: '받아올림이 있는 대분수의 덧셈 문장제',
    pages: [43, 44],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      const pairs = [
        [2, 3], [3, 4], [3, 5], [4, 5], [4, 7], [5, 6], [5, 8], [7, 8], [6, 8], [8, 12]
      ];
      let d1, d2, n1, n2, w1, w2, L, a, b, sum;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        if (a + b > L) {
          w1 = R.int(1, 5);
          w2 = R.int(1, 4);
          sum = (w1 + w2) * L + a + b;
          break;
        }
      }
      let question, unit;
      if (mode === 0) {
        const colors = [['노란색', '빨간색'], ['파란색', '초록색'], ['하얀색', '검은색'], ['주황색', '보라색']];
        const [c1, c2] = R.pick(colors);
        unit = 'L';
        question = `${c1} 페인트는 $${w1}\\frac{${n1}}{${d1}}\\text{ L}$, ${c2} 페인트는 $${w2}\\frac{${n2}}{${d2}}\\text{ L}$ 있습니다. ${c1} 페인트와 ${c2} 페인트는 모두 몇 $\\text{L}$인지 고르세요.`;
      } else {
        const names = [['문희', '도균'], ['지민', '현우'], ['서연', '태민'], ['수아', '하준'], ['민서', '건우']];
        const mids = ['학교', '도서관', '우체국', '공원', '서점'];
        const [p1, p2] = R.pick(names);
        const mid = R.pick(mids);
        unit = 'km';
        question = `${p1}네 집에서 ${mid}까지의 거리는 $${w1}\\frac{${n1}}{${d1}}\\text{ km}$이고, ${mid}에서 ${p2}${H.josa(p2, '이') === '이' ? '이' : ''}네 집까지의 거리는 $${w2}\\frac{${n2}}{${d2}}\\text{ km}$입니다. ${p1}네 집에서 ${mid}${H.josa(mid, '을를')} 지나 ${p2}${H.josa(p2, '이') === '이' ? '이' : ''}네 집까지의 거리는 몇 $\\text{km}$인지 고르세요.`;
      }
      const ch = fracChoices(R, sum, L, [
        '$' + mReduced(sum - L, L) + '$',
        '$' + mReduced(sum + L, L) + '$'
      ]);
      return {
        question,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${a}}{${L}} + ${w2}\\frac{${b}}{${L}} = ${mReduced(sum, L)}\\text{ (${unit})}$이다.`
      };
    }
  });

  // 묶음 17 중 45, 47번: 띠 모형을 보고 진분수의 뺄셈 빈칸 채우기
  T.push({
    id: 'w51318',
    name: '띠 그림을 보고 진분수의 뺄셈 빈칸 채우기',
    pages: [45, 47],
    level: 3,
    gen(R) {
      const pairs = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [3, 8]];
      let d1, d2, n1, n2, L, a, b, c;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = H.lcm(d1, d2);
        a = n1 * (L / d1);
        b = n2 * (L / d2);
        if (a > b) { c = a - b; break; }
      }
      const col = R.pick(['초록', '노랑', '파랑', '분홍', '보라', '주황']);
      const ans = `$${a}$, $${b}$, $${c}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${c}$`,
        `$${a}$, $${b}$, $${a + b}$`,
        `$${n1}$, $${n2}$, $${Math.max(1, n1 - n2)}$`,
        `$${a + 1}$, $${b}$, $${c + 1}$`,
        `$${a}$, $${b + 1}$, $${Math.max(1, c - 1)}$`,
        `$${a + 2}$, $${b}$, $${c + 2}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracVisualE169H',
          input: {
            mode: 'tapeSub',
            aNum: n1,
            aDen: d1,
            bNum: n2,
            bDen: d2,
            commonDen: L,
            color: col,
            eqLines: [`F(${n1},${d1}) - F(${n2},${d2}) = F([㉠],${L}) - F([㉡],${L}) = F([㉢],${L})`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}} = \\frac{${a}}{${L}} - \\frac{${b}}{${L}} = \\frac{${c}}{${L}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  // 묶음 17 중 48번: 격자 사각형 모형을 보고 진분수의 뺄셈 빈칸 채우기
  T.push({
    id: 'w51319',
    name: '사각형 격자 그림을 보고 진분수의 뺄셈 빈칸 채우기',
    pages: [48],
    level: 3,
    gen(R) {
      const pairs = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7]];
      let d1, d2, n1, n2, L, a, b, c;
      while (true) {
        [d1, d2] = R.pick(pairs);
        if (R.int(0, 1)) [d1, d2] = [d2, d1];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) continue;
        L = d1 * d2;
        a = n1 * d2;
        b = n2 * d1;
        if (a > b) { c = a - b; break; }
      }
      const col = R.pick(['파랑', '초록', '주황', '분홍', '보라']);
      const ans = `$${a}$, $${b}$, $${c}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${c}$`,
        `$${a}$, $${b}$, $${a + b}$`,
        `$${n1}$, $${n2}$, $${Math.max(1, n1 - n2)}$`,
        `$${a + 1}$, $${b}$, $${c + 1}$`,
        `$${a}$, $${b + 1}$, $${Math.max(1, c - 1)}$`,
        `$${a + 2}$, $${b}$, $${c + 2}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracVisualE170H',
          input: {
            mode: 'gridEquivSub',
            n1,
            d1,
            n2,
            d2,
            color1: col,
            color2: col,
            eq: `${n1}/${d1} - ${n2}/${d2} = [㉠]/${L} - [㉡]/${L} = [㉢]/${L}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}} = \\frac{${a}}{${L}} - \\frac{${b}}{${L}} = \\frac{${c}}{${L}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  return {
    unit: 'w513',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w513',e)}}
