// ---- w507
if(!CALLS['w507']){CALLS['w507']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2, 3): 약수와 배수의 관계가 아닌 것 고르기
  T.push({
    id: 'w50701',
    name: '약수와 배수의 관계가 아닌 것 고르기',
    pages: [1, 2, 3],
    level: 2,
    gen(R) {
      const pool = [16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 56, 60];
      const n = R.pick(pool);
      const divs = H.divisors(n).filter(d => d > 1 && d < n);
      const muls = [n * 2, n * 3];
      const rels = [...divs, n, ...muls];
      const correctRel = R.sample(rels, 4);

      const nonRels = [];
      for (let x = 2; x <= n * 2; x++) {
        if (n % x !== 0 && x % n !== 0) nonRels.push(x);
      }
      const wrongCandidates = R.sample(nonRels, 8);
      const ansVal = wrongCandidates[0];

      const chObj = H.choices(R, '$' + ansVal + '$', correctRel.map(v => '$' + v + '$'));
      return {
        question: `${H.m(n, '과와')} 약수와 배수의 관계가 아닌 것을 고르세요.`,
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `${H.m(ansVal, '은는')} $${n}$의 약수도 아니고 배수도 아니다.`
      };
    }
  });

  // 묶음 1 (번호 4): 상자에서 약수와 배수의 관계인 수 찾기
  T.push({
    id: 'w50702',
    name: '상자에서 약수와 배수의 관계인 수 찾기',
    pages: [4],
    level: 2,
    gen(R) {
      const pool = [12, 14, 15, 16, 18, 20, 21, 24, 27, 28, 30, 32, 35, 36, 40, 42];
      const n = R.pick(pool);
      const divs = H.divisors(n).filter(d => d > 1 && d < n);
      const ans = R.pick(divs);

      const nonRels = [];
      for (let x = 3; x <= n + 15; x++) {
        if (n % x !== 0 && x % n !== 0) nonRels.push(x);
      }
      const others = R.sample(nonRels, 3);
      const cards = R.shuffle([ans, ...others]);

      return {
        question: `${H.m(n, '과와')} 약수와 배수의 관계인 수를 찾아 쓰세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [cards.join('       ')],
            boxed: true,
            align: 'center'
          }
        },
        answer: ans,
        solution: `$${n} \\div ${ans} = ${n / ans}$이므로 ${H.m(ans, '은는')} $${n}$의 약수이고, ${H.m(n, '은는')} $${ans}$의 배수이다.`
      };
    }
  });

  // 묶음 2 (번호 5): 두 수의 공약수 모두 구하기
  T.push({
    id: 'w50703',
    name: '두 수의 공약수 모두 구하기',
    pages: [5],
    level: 3,
    gen(R) {
      const gPool = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20];
      const g = R.pick(gPool);
      const coprimes = [[1, 2], [1, 3], [2, 3], [2, 5], [3, 4], [3, 5]];
      const [p, q] = R.pick(coprimes);
      const [a, b] = R.shuffle([g * p, g * q]).sort((x, y) => x - y);

      const cDivs = H.divisors(g);
      const correctStr = cDivs.map(v => '$' + v + '$').join(', ');

      const wrongs = [];
      const aDivs = H.divisors(a);
      const bDivs = H.divisors(b);
      if (aDivs.join(',') !== cDivs.join(',')) wrongs.push(aDivs.map(v => '$' + v + '$').join(', '));
      if (bDivs.join(',') !== cDivs.join(',')) wrongs.push(bDivs.map(v => '$' + v + '$').join(', '));
      if (cDivs.length > 2) {
        wrongs.push(cDivs.slice(1).map(v => '$' + v + '$').join(', '));
        wrongs.push(cDivs.slice(0, -1).map(v => '$' + v + '$').join(', '));
      }
      for (const extra of [g * 2, g + 1, g + 2, 2, 3, 4, 5, 6]) {
        if (!cDivs.includes(extra)) {
          const arr = [...cDivs, extra].sort((x, y) => x - y);
          wrongs.push(arr.map(v => '$' + v + '$').join(', '));
        }
      }

      const chObj = H.choices(R, correctStr, wrongs);
      return {
        question: `${H.m(a, '과와')} $${b}$의 공약수를 작은 수부터 모두 바르게 구한 것을 고르세요.`,
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `$${a}$의 약수는 ${aDivs.map(v => '$' + v + '$').join(', ')}이고, $${b}$의 약수는 ${bDivs.map(v => '$' + v + '$').join(', ')}이므로 공약수는 ${correctStr}이다.`
      };
    }
  });

  // 묶음 2 (번호 6): 표를 보고 두 수의 공약수 구하기
  T.push({
    id: 'w50704',
    name: '표를 보고 두 수의 공약수 구하기',
    pages: [6],
    level: 3,
    gen(R) {
      const gPool = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18];
      const g = R.pick(gPool);
      const coprimes = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]];
      const [p, q] = R.pick(coprimes);
      const [a, b] = [g * p, g * q];

      const aDivs = H.divisors(a);
      const bDivs = H.divisors(b);
      const cDivs = H.divisors(g);
      const correctStr = cDivs.map(v => '$' + v + '$').join(', ');

      const wrongs = [];
      wrongs.push(cDivs.slice(1).map(v => '$' + v + '$').join(', '));
      wrongs.push(cDivs.slice(0, -1).map(v => '$' + v + '$').join(', '));
      for (const d of [...aDivs, ...bDivs, g * 2, g + 2]) {
        if (!cDivs.includes(d)) {
          const arr = [...cDivs, d].sort((x, y) => x - y);
          wrongs.push(arr.map(v => '$' + v + '$').join(', '));
        }
      }

      const chObj = H.choices(R, correctStr, wrongs);
      return {
        question: `표를 보고 ${H.m(a, '과와')} $${b}$의 공약수를 작은 수부터 모두 바르게 구한 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'table',
            rows: [
              [`${a}의 약수`, aDivs.join(', ')],
              [`${b}의 약수`, bDivs.join(', ')]
            ],
            leftHeader: true
          }
        },
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `${H.m(a, '과와')} $${b}$의 공통인 약수를 찾으면 ${correctStr}이다.`
      };
    }
  });

  // 묶음 3 (번호 7, 8, 9, 10): 두 수의 최대공약수와 최소공배수 구하기
  T.push({
    id: 'w50705',
    name: '두 수의 최대공약수와 최소공배수 구하기',
    pages: [7, 8, 9, 10],
    level: 3,
    gen(R) {
      const gPool = [4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24, 28];
      const g = R.pick(gPool);
      const coprimes = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [5, 7], [2, 7], [3, 7]];
      const [p, q] = R.pick(coprimes);
      const a = g * p, b = g * q;
      const l = g * p * q;

      const correctStr = `㉠ $${g}$, ㉡ $${l}$`;
      const wrongs = [
        `㉠ $${l}$, ㉡ $${g}$`,
        `㉠ $${g}$, ㉡ $${l * 2}$`,
        `㉠ $${g * 2}$, ㉡ $${l}$`,
        `㉠ $${g}$, ㉡ $${a * b}$`,
        `㉠ $${p}$, ㉡ $${l}$`,
        `㉠ $${g}$, ㉡ $${g * (p + q)}$`
      ];

      const chObj = H.choices(R, correctStr, wrongs);
      const useParen = R.int(0, 1) === 0;
      const lineText = useParen ? `(${a},  ${b})` : `${a}        ${b}`;

      return {
        question: `두 수의 최대공약수 ㉠과 최소공배수 ㉡을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [lineText],
            boxed: true,
            align: 'center',
            belowLines: ['최대공약수 : [㉠],  최소공배수 : [㉡]']
          }
        },
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `${H.m(a, '과와')} $${b}$의 최대공약수는 $${g}$이고, 최소공배수는 $${g} \\times ${p} \\times ${q} = ${l}$이다.`
      };
    }
  });

  // 묶음 4 (번호 11, 12): 최대공약수가 주어질 때 공약수가 아닌 것 고르기
  T.push({
    id: 'w50706',
    name: '최대공약수가 주어질 때 공약수가 아닌 것 고르기',
    pages: [11, 12],
    level: 2,
    gen(R) {
      const gPool = [12, 16, 18, 20, 24, 27, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60];
      const g = R.pick(gPool);
      const divs = H.divisors(g);
      const fourDivs = R.sample(divs, 4);

      const nonDivs = [];
      for (let x = 2; x < g; x++) {
        if (g % x !== 0) nonDivs.push(x);
      }
      const wrongVal = R.pick(nonDivs);

      const chObj = H.choices(R, '$' + wrongVal + '$', fourDivs.map(v => '$' + v + '$'));
      return {
        question: `어떤 두 수의 최대공약수가 $${g}$일 때, 두 수의 공약수가 아닌 것을 고르세요.`,
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `두 수의 공약수는 최대공약수인 $${g}$의 약수와 같다. ${H.m(wrongVal, '은는')} $${g}$의 약수가 아니므로 공약수가 아니다.`
      };
    }
  });

  // 묶음 5 (번호 13, 14): 두 수의 공배수 중 가장 큰 두 자리 수 구하기
  T.push({
    id: 'w50707',
    name: '두 수의 공배수 중 가장 큰 두 자리 수 구하기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const pairs = [
        [4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 16], [12, 18],
        [14, 21], [15, 20], [16, 24], [18, 24], [6, 10], [8, 10], [9, 15],
        [10, 12], [12, 15], [15, 25], [16, 20], [18, 30], [20, 30], [8, 14]
      ];
      const [a, b] = R.shuffle(R.pick(pairs));
      const l = H.lcm(a, b);
      const maxTwoDigit = Math.floor(99 / l) * l;

      return {
        question: `다음 두 수의 공배수 중에서 가장 큰 두 자리 수를 구하세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`${a}          ${b}`],
            boxed: true,
            align: 'center'
          }
        },
        answer: maxTwoDigit,
        solution: `${H.m(a, '과와')} $${b}$의 최소공배수는 $${l}$이다. $${l}$의 배수 중에서 가장 큰 두 자리 수는 $${maxTwoDigit}$이다.`
      };
    }
  });

  // 묶음 6 (번호 15, 16): 직사각형 카드를 늘어놓아 가장 작은 정사각형 만들기
  T.push({
    id: 'w50708',
    name: '직사각형 카드로 가장 작은 정사각형 만들기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const pairs = [
        [4, 6], [6, 8], [6, 9], [8, 10], [8, 12], [9, 12], [10, 15], [12, 15],
        [12, 16], [12, 18], [14, 21], [15, 20], [15, 25], [16, 20], [16, 24],
        [18, 24], [18, 30], [20, 25], [20, 30], [24, 36], [25, 45], [30, 45]
      ];
      const [w, h] = R.pick(pairs);
      const l = H.lcm(w, h);
      const item = R.pick(['카드', '색종이', '타일', '종이']);

      return {
        question: `가로가 $${w}\\text{ cm}$, 세로가 $${h}\\text{ cm}$인 직사각형 모양의 ${item + H.josa(item, '을를')} 겹치지 않게 늘어놓아 만들 수 있는 가장 작은 정사각형의 한 변의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        answer: l,
        solution: `만들 수 있는 가장 작은 정사각형의 한 변의 길이는 ${H.m(w, '과와')} $${h}$의 최소공배수인 $${l}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 7 (번호 17, 18): 곱셈식을 보고 약수와 배수 모두 찾기
  T.push({
    id: 'w50709',
    name: '곱셈식을 보고 약수와 배수 모두 찾기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      // 약수가 정확히 4개인 수 (p*q 또는 p^3)
      const nums = [6, 8, 10, 14, 15, 21, 22, 26, 27, 33, 34, 35, 38, 39, 46, 51, 55, 57, 58, 62, 65];
      const n = R.pick(nums);
      const divs = H.divisors(n); // [1, d1, d2, n]
      const eq1 = `${n} = ${divs[0]} × ${divs[3]}`;
      const eq2 = `${n} = ${divs[1]} × ${divs[2]}`;

      const correctStr = divs.map(v => '$' + v + '$').join(', ');
      const wrongs = [
        [divs[0], divs[1], divs[2], divs[3] + 1].map(v => '$' + v + '$').join(', '),
        [divs[0], divs[1], divs[2] + 1, divs[3]].map(v => '$' + v + '$').join(', '),
        [divs[0], divs[1] + 1, divs[2], divs[3]].map(v => '$' + v + '$').join(', '),
        [divs[0], divs[1], divs[2] + 2, divs[3]].map(v => '$' + v + '$').join(', '),
        [2, divs[1], divs[2], divs[3]].sort((a, b) => a - b).map(v => '$' + v + '$').join(', '),
        [divs[0], divs[1], divs[2], n * 2].map(v => '$' + v + '$').join(', ')
      ];

      const chObj = H.choices(R, correctStr, wrongs);
      return {
        question: `다음 식을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 작은 수부터 차례로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`${eq1}        ${eq2}`],
            boxed: true,
            align: 'center',
            belowLines: [
              `(1) ${n}${H.josa(n, '은는')} [㉠], [㉡], [㉢], [㉣]의 배수입니다.`,
              `(2) [㉠], [㉡], [㉢], [㉣]${H.josa(divs[3], '은는')} ${n}의 약수입니다.`
            ]
          }
        },
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `$${eq1}$, $${eq2}$에서 ${H.m(n, '은는')} ${correctStr}의 배수이고, ${correctStr}${H.josa(divs[3], '은는')} $${n}$의 약수이다.`
      };
    }
  });

  // 묶음 8 (번호 19, 20): 곱셈식을 보고 약수와 배수 관계 바르게 설명한 것 고르기
  T.push({
    id: 'w50710',
    name: '곱셈식을 보고 약수와 배수의 관계 설명 고르기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const pairs = [
        [3, 7], [3, 8], [3, 9], [4, 6], [4, 7], [4, 8], [4, 9],
        [5, 6], [5, 7], [5, 8], [5, 9], [6, 7], [6, 8], [6, 9],
        [7, 8], [7, 9], [8, 9], [4, 5], [3, 5], [3, 6]
      ];
      const [a, b] = R.pick(pairs);
      const c = a * b;
      const divCnt = H.divisors(c).length;

      const correctCandidates = [
        `${H.m(c, '은는')} $${a}$의 배수입니다.`,
        `${H.m(c, '은는')} $${b}$의 배수입니다.`,
        `${H.m(a, '은는')} $${c}$의 약수입니다.`,
        `${H.m(b, '은는')} $${c}$의 약수입니다.`
      ];
      const correctStr = R.pick(correctCandidates);

      const wrongs = [
        `${H.m(c, '은는')} $${a}$의 약수입니다.`,
        `${H.m(c, '은는')} $${b}$의 약수입니다.`,
        `${H.m(a, '은는')} $${c}$의 배수입니다.`,
        `${H.m(b, '은는')} $${c}$의 배수입니다.`,
        `$${c}$의 약수는 모두 $2$개입니다.`,
        `$${c}$의 약수는 모두 $${divCnt + 2}$개입니다.`
      ];

      const chObj = H.choices(R, correctStr, wrongs);
      return {
        question: `식을 보고 바르게 설명한 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`${a} × ${b} = ${c}`],
            boxed: true,
            align: 'center'
          }
        },
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `$${a} \\times ${b} = ${c}$에서 ${H.m(a, '과와')} ${H.m(b, '은는')} $${c}$의 약수이고, ${H.m(c, '은는')} ${H.m(a, '과와')} $${b}$의 배수이다.`
      };
    }
  });

  // 묶음 9 (번호 21): 오른쪽 수가 왼쪽 수의 배수일 때 □ 안에 들어갈 수의 개수
  T.push({
    id: 'w50711',
    name: '배수 관계일 때 빈칸에 들어갈 수의 개수 구하기',
    pages: [21],
    level: 3,
    gen(R) {
      const pool = [12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48];
      const n = R.pick(pool);
      const divs = H.divisors(n);
      const cnt = divs.length;

      return {
        question: `오른쪽 수가 왼쪽 수의 배수일 때, □ 안에 들어갈 수 있는 수는 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`( [□] ,  ${n} )`],
            boxed: true,
            align: 'center'
          }
        },
        answer: cnt,
        solution: `${H.m(n, '이')} □의 배수이므로 □는 $${n}$의 약수이다. $${n}$의 약수는 ${divs.map(v => '$' + v + '$').join(', ')}이므로 모두 $${cnt}$개이다.`
      };
    }
  });

  // 묶음 9 (번호 22): 오른쪽 수가 왼쪽 수의 배수일 때 □ 안에 들어갈 모든 수의 합
  T.push({
    id: 'w50712',
    name: '배수 관계일 때 빈칸에 들어갈 모든 수의 합 구하기',
    pages: [22],
    level: 3,
    gen(R) {
      const pool = [10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 35, 36, 40, 42, 45];
      const n = R.pick(pool);
      const divs = H.divisors(n);
      const sum = divs.reduce((acc, v) => acc + v, 0);

      return {
        question: `오른쪽 수가 왼쪽 수의 배수일 때, □ 안에 들어갈 수 있는 모든 수의 합을 구하세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`( [□] ,  ${n} )`],
            boxed: true,
            rounded: true,
            align: 'center'
          }
        },
        answer: sum,
        solution: `□ 안에 들어갈 수 있는 수는 $${n}$의 약수인 ${divs.map(v => '$' + v + '$').join(', ')}이므로 모든 수의 합은 $${divs.join(' + ')} = ${sum}$이다.`
      };
    }
  });

  // 묶음 10 (번호 23, 24): 두 문장의 빈칸에 공통으로 들어갈 수 찾기
  T.push({
    id: 'w50713',
    name: '약수와 배수 문장에 공통으로 들어갈 수 찾기',
    pages: [23, 24],
    level: 4,
    gen(R) {
      const pairs = [
        [3, 4], [3, 5], [3, 7], [3, 8], [4, 5], [4, 6], [4, 7], [4, 9],
        [5, 6], [5, 7], [5, 8], [6, 7], [6, 8], [6, 9], [7, 8], [7, 9],
        [8, 9], [4, 10], [6, 10], [8, 12]
      ];
      const [a, b] = R.pick(pairs);
      const l = H.lcm(a, b);
      const k = R.int(1, 3);
      const ans = l * k;

      const wrongPool = [];
      for (let m = 2; m <= 9; m++) {
        const v1 = a * m;
        if (v1 % b !== 0) wrongPool.push(v1);
        const v2 = b * m;
        if (v2 % a !== 0) wrongPool.push(v2);
      }
      wrongPool.push(l + a, l + b, l * 2 + 1, l * 3 - 1);
      const wrongs = [...new Set(wrongPool)].filter(x => x % a !== 0 || x % b !== 0).map(v => '$' + v + '$');

      const chObj = H.choices(R, '$' + ans + '$', wrongs);
      return {
        question: `다음 중 □ 안에 공통으로 들어갈 수 있는 수를 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [
              `• ${a}${H.josa(a, '과와')} ${b}${H.josa(b, '은는')} [□]의 약수입니다.`,
              `• [□]은/는 ${a}${H.josa(a, '과와')} ${b}의 배수입니다.`
            ],
            boxed: true,
            align: 'left'
          }
        },
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `□ 안에 공통으로 들어갈 수는 ${H.m(a, '과와')} $${b}$의 공배수이다. 최소공배수가 $${l}$이므로 공배수인 ${H.m(ans, '이')} 들어갈 수 있다.`
      };
    }
  });

  // 묶음 11 (번호 25, 26): 두 수의 배수를 보고 공배수와 최소공배수 구하기
  T.push({
    id: 'w50714',
    name: '배수 나열을 보고 공배수와 최소공배수 구하기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [4, 6], [6, 8], [6, 9],
        [4, 10], [6, 10], [8, 12], [9, 12], [3, 7], [2, 7], [5, 6],
        [3, 8], [4, 7], [5, 8], [6, 7], [8, 10]
      ];
      const [a, b] = R.pick(pairs);
      const l = H.lcm(a, b);
      const cMuls = [l, l * 2, l * 3];

      const aMuls = [];
      const bMuls = [];
      for (let i = 1; i <= 9; i++) {
        aMuls.push(a * i);
        bMuls.push(b * i);
      }

      const correctStr = `공배수: $${cMuls[0]}$, $${cMuls[1]}$, $${cMuls[2]}$ (최소공배수 $${l}$)`;
      const wrongs = [
        `공배수: $${cMuls[0]}$, $${cMuls[1]}$, $${cMuls[2]}$ (최소공배수 $${cMuls[2]}$)`,
        `공배수: $${a * b}$, $${a * b * 2}$, $${a * b * 3}$ (최소공배수 $${l}$)`,
        `공배수: $${l}$, $${l + a}$, $${l + b}$ (최소공배수 $${l}$)`,
        `공배수: $${cMuls[1]}$, $${cMuls[2]}$, $${l * 4}$ (최소공배수 $${cMuls[1]}$)`,
        `공배수: $${a}$, $${b}$, $${l}$ (최소공배수 $${a}$)`
      ];

      const chObj = H.choices(R, correctStr, wrongs);
      return {
        question: `${H.m(a, '과와')} $${b}$의 공배수를 작은 수부터 $3$개 찾고, 최소공배수를 바르게 구한 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [
              `${a}의 배수 : ${aMuls.slice(0, 7).join(', ')},`,
              `            ${aMuls.slice(7).join(', ')} ……`,
              `${b}의 배수 : ${bMuls.slice(0, 7).join(', ')},`,
              `            ${bMuls.slice(7).join(', ')} ……`
            ],
            boxed: true,
            align: 'left'
          }
        },
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `${H.m(a, '과와')} $${b}$의 공배수를 작은 수부터 $3$개 쓰면 $${cMuls[0]}$, $${cMuls[1]}$, $${cMuls[2]}$이고, 그중 가장 작은 수인 최소공배수는 $${l}$이다.`
      };
    }
  });

  // 묶음 12 (번호 27, 28): 두 수의 최소공배수 찾기 (선 잇기 -> 단답/객관식 변환)
  T.push({
    id: 'w50715',
    name: '두 수의 최소공배수 바르게 짝 짓기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const pool = [
        [16, 24], [27, 36], [56, 63], [14, 49], [18, 24], [32, 12],
        [12, 18], [15, 20], [16, 20], [20, 30], [24, 36], [14, 21],
        [18, 30], [24, 32], [15, 25], [21, 28], [28, 42], [30, 45],
        [12, 20], [18, 27], [20, 28], [25, 35]
      ];
      const [a, b] = R.pick(pool);
      const l = H.lcm(a, b);
      const color = R.pick(['노랑', '파랑', '초록', '분홍']);

      return {
        question: `상자에 적힌 두 수의 최소공배수를 구하세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`${a}          ${b}`],
            boxed: true,
            align: 'center'
          }
        },
        answer: l,
        solution: `${H.m(a, '과와')} $${b}$의 최대공약수는 $${H.gcd(a, b)}$이므로 최소공배수는 $${l}$이다.`
      };
    }
  });

  // 묶음 13 (번호 29): 두 수의 공배수가 되는 수 고르기
  T.push({
    id: 'w50716',
    name: '두 수의 배수가 모두 되는 수 고르기',
    pages: [29],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 3], [3, 6], [2, 5], [5, 10], [3, 5], [4, 6], [3, 4], [2, 9], [3, 9], [4, 5]
      ];
      const [a, b] = R.pick(pairs);
      const l = H.lcm(a, b);

      const k = R.int(20, 300);
      const ans = l * k;

      const wrongs = [];
      while (wrongs.length < 6) {
        const w = R.int(100, 3500);
        if (w % l !== 0 && !wrongs.includes(w)) {
          wrongs.push(w);
        }
      }

      const chObj = H.choices(R, '$' + ans + '$', wrongs.map(v => '$' + v + '$'));
      return {
        question: `$${a}$의 배수도 되고, $${b}$의 배수도 되는 수를 고르세요.`,
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `$${a}$의 배수도 되고 $${b}$의 배수도 되는 수는 두 수의 최소공배수인 $${l}$의 배수이므로 $${ans}$이다.`
      };
    }
  });

  // 묶음 14 (번호 30): 두 수의 공배수가 아닌 것 고르기
  T.push({
    id: 'w50717',
    name: '두 수의 공배수가 아닌 것 고르기',
    pages: [30],
    level: 2,
    gen(R) {
      const pairs = [
        [12, 18], [16, 48], [12, 36], [15, 45], [14, 42], [18, 36], [15, 30],
        [16, 24], [12, 16], [15, 20], [18, 24], [20, 30], [14, 21], [16, 32],
        [12, 20], [18, 54], [24, 36], [10, 25], [12, 30], [20, 40]
      ];
      const [a, b] = R.pick(pairs);
      const l = H.lcm(a, b);

      const muls = [l, l * 2, l * 3, l * 4, l * 5, l * 6];
      const fourMuls = R.sample(muls, 4);

      const wrongVal = l * R.int(2, 5) + R.pick([a, Math.floor(l / 2), 10, 4]);
      const finalWrong = wrongVal % l === 0 ? wrongVal + 2 : wrongVal;

      const chObj = H.choices(R, '$' + finalWrong + '$', fourMuls.map(v => '$' + v + '$'));
      return {
        question: `다음 중 ${H.m(a, '과와')} $${b}$의 공배수가 아닌 것을 고르세요.`,
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `${H.m(a, '과와')} $${b}$의 공배수는 최소공배수인 $${l}$의 배수이다. ${H.m(finalWrong, '은는')} $${l}$의 배수가 아니므로 공배수가 아니다.`
      };
    }
  });

  // 묶음 15 (번호 31): 두 수의 공배수 중에서 100보다 작은 수 구하기
  T.push({
    id: 'w50718',
    name: '두 수의 공배수 중 100보다 작은 수 구하기',
    pages: [31],
    level: 4,
    gen(R) {
      // 최소공배수가 50~99 사이여서 100보다 작은 공배수가 유일한 두 수
      const pairs = (() => { const r = []; for (let x = 6; x <= 48; x++) for (let y = x + 1; y <= 48; y++) { const l = H.lcm(x, y); if (l >= 50 && l < 100 && l !== y && y % x) r.push([x, y]); } return r; })()
      .filter(([x, y]) => {
        const l = H.lcm(x, y);
        return l >= 50 && l < 100;
      });
      const [a, b] = R.pick(pairs);
      const l = H.lcm(a, b);

      return {
        question: `${H.m(a, '과와')} $${b}$의 공배수 중에서 $100$보다 작은 수를 구하세요.`,
        answer: l,
        solution: `${H.m(a, '과와')} $${b}$의 최소공배수는 $${l}$이므로 $100$보다 작은 공배수는 $${l}$이다.`
      };
    }
  });

  // 묶음 16 (번호 32): 나눗셈식을 보고 약수를 작은 수부터 구하기
  T.push({
    id: 'w50719',
    name: '나눗셈식을 보고 약수 구하기',
    pages: [32],
    level: 2,
    gen(R) {
      const nums = [6, 8, 10, 14, 15, 21, 22, 26, 27, 33, 34, 35, 38, 39, 46, 51, 55, 57, 58, 62, 65];
      const n = R.pick(nums);
      const divs = H.divisors(n); // [1, d1, d2, n]

      const correctStr = `㉠ $${divs[1]}$, ㉡ $${divs[2]}$, ㉢ $${divs[3]}$`;
      const wrongs = [
        `㉠ $${divs[2]}$, ㉡ $${divs[1]}$, ㉢ $${divs[3]}$`,
        `㉠ $${divs[1]}$, ㉡ $${divs[2] + 1}$, ㉢ $${divs[3]}$`,
        `㉠ $${divs[1] + 1}$, ㉡ $${divs[2]}$, ㉢ $${divs[3]}$`,
        `㉠ $${divs[1]}$, ㉡ $${divs[2]}$, ㉢ $${divs[3] * 2}$`,
        `㉠ $${divs[0]}$, ㉡ $${divs[1]}$, ㉢ $${divs[2]}$`
      ];

      const chObj = H.choices(R, correctStr, wrongs);
      return {
        question: `다음을 보고 $${n}$의 약수를 작은 것부터 차례로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE159H',
          input: {
            mode: 'box',
            lines: [
              `${n} ÷ ${divs[0]} = ${divs[3]}      ${n} ÷ ${divs[1]} = ${divs[2]}`,
              `${n} ÷ ${divs[2]} = ${divs[1]}      ${n} ÷ ${divs[3]} = ${divs[0]}`
            ],
            below: [`${n}의 약수는 1, [㉠], [㉡], [㉢]입니다.`]
          }
        },
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `$${n}$을 나누어떨어지게 하는 수는 $${divs[0]}$, $${divs[1]}$, $${divs[2]}$, $${divs[3]}$이므로 ㉠ $${divs[1]}$, ㉡ $${divs[2]}$, ㉢ $${divs[3]}$이다.`
      };
    }
  });

  // 묶음 16 (번호 33): 나눗셈식 빈칸을 채워 약수 구하기
  T.push({
    id: 'w50720',
    name: '나눗셈식의 빈칸을 채워 약수 구하기',
    pages: [33],
    level: 2,
    gen(R) {
      const nums = [6, 8, 10, 14, 15, 21, 22, 26, 27, 33, 34, 35, 38, 39, 46, 51, 55, 57, 58, 62, 65];
      const n = R.pick(nums);
      const divs = H.divisors(n); // [1, d1, d2, n]

      const correctStr = divs.map(v => '$' + v + '$').join(', ');
      const wrongs = [
        [divs[0], divs[1] + 1, divs[2], divs[3]].map(v => '$' + v + '$').join(', '),
        [divs[0], divs[1], divs[2] + 1, divs[3]].map(v => '$' + v + '$').join(', '),
        [divs[0], divs[1], divs[2], divs[3] * 2].map(v => '$' + v + '$').join(', '),
        [divs[1], divs[2], divs[3], divs[3] * 2].map(v => '$' + v + '$').join(', '),
        [divs[0], divs[1] + 2, divs[2] + 2, divs[3]].map(v => '$' + v + '$').join(', ')
      ];

      const chObj = H.choices(R, correctStr, wrongs);
      return {
        question: `나눗셈을 이용하여 $${n}$의 약수를 구하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 작은 순서대로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [
              `${n} ÷ [㉠] = ${divs[3]}`,
              `${n} ÷ [㉡] = ${divs[2]}`,
              `${n} ÷ [㉢] = ${divs[1]}`,
              `${n} ÷ [㉣] = ${divs[0]}`
            ],
            cols: 2,
            belowLines: [`⇨ ${n}의 약수 : [㉠], [㉡], [㉢], [㉣]`]
          }
        },
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `$${n} \\div ${divs[0]} = ${divs[3]}$, $${n} \\div ${divs[1]} = ${divs[2]}$, $${n} \\div ${divs[2]} = ${divs[1]}$, $${n} \\div ${divs[3]} = ${divs[0]}$이므로 $${n}$의 약수는 ${correctStr}이다.`
      };
    }
  });

  // 묶음 17 (번호 34, 35): 수 배열표에서 배수의 개수 각각 구하기
  T.push({
    id: 'w50721',
    name: '수 배열표에서 배수의 개수 구하기',
    pages: [34, 35],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1); // 0: 8x5 (40칸, 두 배수), 1: 10x5 (50칸, 세 배수)
      if (mode === 0) {
        const start = R.pick([20, 30, 40, 50, 60]);
        const end = start + 39;
        const rows = [];
        for (let r = 0; r < 5; r++) {
          const row = [];
          for (let c = 0; c < 8; c++) row.push(start + r * 8 + c);
          rows.push(row);
        }
        const pairs = [[6, 9], [7, 11], [5, 8], [6, 11], [7, 9], [8, 11], [4, 9], [5, 7]];
        const [a, b] = R.pick(pairs);
        let cntA = 0, cntB = 0;
        for (let x = start; x <= end; x++) {
          if (x % a === 0) cntA++;
          if (x % b === 0) cntB++;
        }

        const correctStr = `$${a}$의 배수: $${cntA}$개, $${b}$의 배수: $${cntB}$개`;
        const wrongs = [
          `$${a}$의 배수: $${cntA + 1}$개, $${b}$의 배수: $${cntB}$개`,
          `$${a}$의 배수: $${cntA}$개, $${b}$의 배수: $${cntB + 1}$개`,
          `$${a}$의 배수: $${Math.max(1, cntA - 1)}$개, $${b}$의 배수: $${cntB}$개`,
          `$${a}$의 배수: $${cntA}$개, $${b}$의 배수: $${Math.max(1, cntB - 1)}$개`,
          `$${a}$의 배수: $${cntB}$개, $${b}$의 배수: $${cntA}$개`,
          `$${a}$의 배수: $${cntA + 1}$개, $${b}$의 배수: $${cntB + 1}$개`
        ];

        const chObj = H.choices(R, correctStr, wrongs);
        return {
          question: `수 배열표에서 $${a}$의 배수와 $${b}$의 배수는 각각 몇 개인지 바르게 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDivBoxE160H',
            input: { mode: 'table', rows }
          },
          choices: chObj.choices,
          answer: chObj.answer,
          solution: `$${start}$부터 $${end}$까지의 수 중에서 $${a}$의 배수는 $${cntA}$개이고, $${b}$의 배수는 $${cntB}$개이다.`
        };
      } else {
        const start = R.pick([11, 21, 31, 41, 51]);
        const end = start + 49;
        const rows = [];
        for (let r = 0; r < 5; r++) {
          const row = [];
          for (let c = 0; c < 10; c++) row.push(start + r * 10 + c);
          rows.push(row);
        }
        const triples = [[4, 6, 9], [3, 5, 8], [4, 7, 9], [5, 6, 8], [4, 5, 9], [6, 7, 11]];
        const [a, b, c] = R.pick(triples);
        let cntA = 0, cntB = 0, cntC = 0;
        for (let x = start; x <= end; x++) {
          if (x % a === 0) cntA++;
          if (x % b === 0) cntB++;
          if (x % c === 0) cntC++;
        }

        const correctStr = `$${a}$의 배수: $${cntA}$개, $${b}$의 배수: $${cntB}$개, $${c}$의 배수: $${cntC}$개`;
        const wrongs = [
          `$${a}$의 배수: $${cntA + 1}$개, $${b}$의 배수: $${cntB}$개, $${c}$의 배수: $${cntC}$개`,
          `$${a}$의 배수: $${cntA}$개, $${b}$의 배수: $${cntB + 1}$개, $${c}$의 배수: $${cntC}$개`,
          `$${a}$의 배수: $${cntA}$개, $${b}$의 배수: $${cntB}$개, $${c}$의 배수: $${cntC + 1}$개`,
          `$${a}$의 배수: $${cntA - 1}$개, $${b}$의 배수: $${cntB}$개, $${c}$의 배수: $${cntC}$개`,
          `$${a}$의 배수: $${cntA}$개, $${b}$의 배수: $${cntB - 1}$개, $${c}$의 배수: $${cntC + 1}$개`
        ];

        const chObj = H.choices(R, correctStr, wrongs);
        return {
          question: `수 배열표에서 $${a}$의 배수, $${b}$의 배수, $${c}$의 배수는 각각 몇 개인지 바르게 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDivBoxE160H',
            input: { mode: 'table', rows }
          },
          choices: chObj.choices,
          answer: chObj.answer,
          solution: `$${start}$부터 $${end}$까지의 수 중에서 $${a}$의 배수는 $${cntA}$개, $${b}$의 배수는 $${cntB}$개, $${c}$의 배수는 $${cntC}$개이다.`
        };
      }
    }
  });

  // 묶음 18 (번호 36, 37): 두 수가 약수와 배수의 관계인 것 모두 찾기 (선 잇기 -> 객관식 변환)
  T.push({
    id: 'w50722',
    name: '약수와 배수의 관계인 수 모두 고르기',
    pages: [36, 37],
    level: 3,
    gen(R) {
      const presets = [
        { d: 4, cards: [27, 24, 36] },
        { d: 9, cards: [27, 24, 36] },
        { d: 6, cards: [27, 24, 36] },
        { d: 5, cards: [45, 72, 80] },
        { d: 8, cards: [45, 72, 80] },
        { d: 9, cards: [45, 72, 80] },
        { d: 7, cards: [42, 56, 65] },
        { d: 8, cards: [48, 60, 72] },
        { d: 6, cards: [42, 50, 54] },
        { d: 4, cards: [32, 46, 52] },
        { d: 7, cards: [35, 48, 63] },
        { d: 9, cards: [54, 64, 81] },
        { d: 6, cards: [36, 48, 56] },
        { d: 8, cards: [40, 54, 64] },
        { d: 5, cards: [35, 48, 60] },
        { d: 3, cards: [24, 35, 42] },
        { d: 7, cards: [28, 45, 49] },
        { d: 4, cards: [28, 38, 44] },
        { d: 6, cards: [30, 44, 66] },
        { d: 9, cards: [36, 50, 63] }
      ];
      const item = R.pick(presets);
      const d = item.d;
      const shuffled = R.shuffle(item.cards);
      const labels = ['가', '나', '다'];
      const ansLabels = [];
      for (let i = 0; i < 3; i++) {
        if (shuffled[i] % d === 0) ansLabels.push(labels[i]);
      }
      const correctStr = ansLabels.join(', ');
      const allCombs = ['가', '나', '다', '가, 나', '가, 다', '나, 다', '가, 나, 다'].filter(s => s !== correctStr);

      const chObj = H.choices(R, correctStr, allCombs);
      return {
        question: `다음 카드 중에서 ${H.m(d, '과와')} 약수와 배수의 관계인 것을 모두 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'cards',
            cards: [`가: ${shuffled[0]}`, `나: ${shuffled[1]}`, `다: ${shuffled[2]}`],
            colors: ['노랑', '파랑', '초록']
          }
        },
        choices: chObj.choices,
        answer: chObj.answer,
        solution: `${H.m(d, '로')} 나누어떨어지는 수는 ${ansLabels.map(l => `${l}($${shuffled[labels.indexOf(l)]}$)`).join(', ')}이므로 ${correctStr}이다.`
      };
    }
  });

  // 묶음 19 (번호 38): 두 종류의 물건을 남김없이 똑같이 나누어 줄 수 있는 최대 학생 수
  T.push({
    id: 'w50723',
    name: '물건을 똑같이 나누어 줄 수 있는 최대 학생 수 구하기',
    pages: [38],
    level: 4,
    gen(R) {
      const gPool = [6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24];
      const g = R.pick(gPool);
      const coprimes = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [5, 7], [3, 7], [5, 8]];
      const [p, q] = R.pick(coprimes);
      const [a, b] = R.shuffle([g * p, g * q]);

      const items = R.pick([
        ['공책', '권', '자', '개'],
        ['연필', '자루', '지우개', '개'],
        ['사탕', '개', '초콜릿', '개'],
        ['사과', '개', '배', '개'],
        ['색종이', '장', '도화지', '장'],
        ['귤', '개', '딸기', '개']
      ]);
      const [item1, unit1, item2, unit2] = items;

      return {
        question: `${item1} $${a}$${unit1}${H.josa(unit1, '과와')} ${item2} $${b}$${unit2}${H.josa(unit2, '을를')} 될 수 있는 대로 많은 학생에게 남김없이 똑같이 나누어 주려고 합니다. 몇 명까지 나누어 줄 수 있는지 구하세요.`,
        answer: g,
        solution: `될 수 있는 대로 많은 학생에게 나누어 주려면 ${H.m(a, '과와')} $${b}$의 최대공약수를 구해야 한다. 두 수의 최대공약수는 $${g}$이므로 $${g}$명까지 나누어 줄 수 있다.`
      };
    }
  });

  return {
    unit: 'w507',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w507',e)}}
