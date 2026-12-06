// ---- w506
if(!CALLS['w506']){CALLS['w506']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1) - 2단계
  T.push({
    id: 'w50601',
    name: '공약수가 주어질 때 최대공약수 구하기',
    pages: [1],
    level: 2,
    gen(R) {
      const gList = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 27, 28, 30, 32, 35, 36, 40, 45, 49];
      const g = R.pick(gList);
      const divs = H.divisors(g);
      const divStr = divs.map(d => '$' + d + '$').join(', ');
      return {
        question: `어떤 두 수의 공약수가 ${divStr}입니다. 이 두 수의 최대공약수를 구하세요.`,
        answer: g,
        solution: `공약수 중에서 가장 큰 수가 최대공약수이므로 최대공약수는 $${g}$이다.`
      };
    }
  });

  // 묶음 2 (번호 2, 3) - 3단계
  T.push({
    id: 'w50602',
    name: '여러 수의 곱으로 나타내어 최대공약수 구하기',
    pages: [2, 3],
    level: 3,
    gen(R) {
      const p1 = R.pick([2, 3, 5]);
      const p2 = R.pick([2, 3, 5, 7]);
      const c1 = Math.min(p1, p2), c2 = Math.max(p1, p2);
      const pairs = [[2, 3], [2, 5], [2, 7], [3, 5], [3, 7], [5, 7], [2, 9], [3, 4], [3, 8], [5, 9]];
      const [u, v] = R.pick(pairs);
      const fac = (n) => {
        const res = [];
        let x = n;
        for (let d = 2; d <= x; d++) {
          while (x % d === 0) { res.push(d); x /= d; }
        }
        return res;
      };
      const fA = [...fac(c1 * c2 * u)].sort((a, b) => a - b);
      const fB = [...fac(c1 * c2 * v)].sort((a, b) => a - b);
      const A = c1 * c2 * u;
      const B = c1 * c2 * v;
      const g = c1 * c2;
      const mode = R.int(0, 1);

      const strA = `${A} = ${fA.join(' × ')}`;
      const strB = `${B} = ${fB.join(' × ')}`;
      const below = mode === 0
        ? [`(${A}${H.josa(A, '과와')} ${B}의 최대공약수) = ${c1} × [㉠] = [㉡]`]
        : [
            `공통으로 곱해진 수는 ${c1}${H.josa(c1, '과와')} [㉠]이므로 ${A}${H.josa(A, '과와')} ${B}의`,
            `최대공약수는 ${c1} × [㉠] = [㉡]입니다.`
          ];

      const correct = `$㉠: ${c2}, ㉡: ${g}$`;
      const wrongs = [
        `$㉠: ${c1}, ㉡: ${c1 * c1}$`,
        `$㉠: ${c2}, ㉡: ${c1 + c2}$`,
        `$㉠: ${u}, ㉡: ${c1 * u}$`,
        `$㉠: ${v}, ㉡: ${c1 * v}$`,
        `$㉠: ${c2 + 1}, ㉡: ${c1 * (c2 + 1)}$`,
        `$㉠: ${g}, ㉡: ${c1 * g}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `식을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE159H',
          input: {
            mode: 'box',
            rounded: mode === 1,
            lines: [`${strA}     ${strB}`],
            below
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${A}$${H.josa(A, '과와')} $${B}$에 공통으로 곱해진 수는 $${c1}$${H.josa(c1, '과와')} $${c2}$이므로 ㉠은 $${c2}$이고, 최대공약수 ㉡은 $${c1} \\times ${c2} = ${g}$이다.`
      };
    }
  });

  // 묶음 3 (번호 4, 5) - 3단계
  T.push({
    id: 'w50603',
    name: '두 수의 최대공약수 구하기',
    pages: [4, 5],
    level: 3,
    gen(R) {
      const g = R.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 18]);
      const coprimes = [[2, 3], [2, 5], [2, 7], [3, 4], [3, 5], [3, 7], [3, 8], [4, 5], [4, 7], [5, 6], [5, 7], [5, 8], [5, 9]];
      const [u, v] = R.shuffle(R.pick(coprimes));
      const a = g * u, b = g * v;
      const color = R.pick(['보라', '초록', '노랑', '파랑', '분홍']);
      return {
        question: `두 수의 최대공약수를 구하세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'cards',
            cards: [String(a), String(b)],
            colors: [color, color]
          }
        },
        answer: g,
        solution: `$${a}$${H.josa(a, '과와')} $${b}$의 최대공약수는 $${g}$이다.`
      };
    }
  });

  // 묶음 4 (번호 6, 7) - 3단계
  T.push({
    id: 'w50604',
    name: '두 수의 공약수 모두 구하기',
    pages: [6, 7],
    level: 3,
    gen(R) {
      const gList = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 25, 27, 28];
      const g = R.pick(gList);
      const coprimes = [[1, 2], [1, 3], [2, 3], [2, 5], [3, 4], [3, 5]];
      const [u, v] = R.shuffle(R.pick(coprimes));
      const a = g * u, b = g * v;
      const divs = H.divisors(g);
      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(divs);

      const wSet = [];
      for (const wg of [g + 1, g + 2, g - 1, g * 2, g + 3, g + 4]) {
        if (wg > 1 && wg !== g) {
          wSet.push(fmt(H.divisors(wg)));
        }
      }
      if (divs.length >= 3) {
        wSet.push(fmt(divs.slice(1)));
        wSet.push(fmt(divs.slice(0, -1)));
      }
      wSet.push(fmt([...divs, g * 2]));

      const useBox = R.int(0, 1) === 1;
      const ch = H.choices(R, correct, wSet);
      const res = {
        question: useBox
          ? `두 수의 공약수를 모두 구한 것을 고르세요.`
          : `${H.m(a, '과와')} $${b}$의 공약수를 작은 수부터 모두 구한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$${H.josa(a, '과와')} $${b}$의 최대공약수는 $${g}$이므로 공약수는 $${g}$의 약수인 ${correct}이다.`
      };
      if (useBox) {
        res.figure = {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            lines: [`(${a}, ${b})`],
            align: 'center'
          }
        };
      }
      return res;
    }
  });

  // 묶음 5 (번호 8) - 4단계
  T.push({
    id: 'w50605',
    name: '약수를 보고 두 수의 공약수와 최대공약수 구하기',
    pages: [8],
    level: 4,
    gen(R) {
      const gList = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18];
      const g = R.pick(gList);
      const coprimes = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]];
      const [u, v] = R.pick(coprimes);
      const a = g * u, b = g * v;
      const divA = H.divisors(a);
      const divB = H.divisors(b);
      const divG = H.divisors(g);

      const fmt = (arr, maxG) => `공약수: ${arr.map(x => '$' + x + '$').join(', ')}, 최대공약수: $${maxG}$`;
      const correct = fmt(divG, g);
      const wrongs = [
        fmt(divG.slice(1), g),
        fmt(divG, divG[divG.length - 2] || 1),
        fmt(divA, a),
        fmt(divB, b),
        fmt([...divG, a], a),
        fmt(divG.slice(0, -1), divG[divG.length - 2] || 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${H.m(a, '과와')} $${b}$의 공약수와 최대공약수를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `${a}의 약수 : ${divA.join(', ')}`,
              `${b}의 약수 : ${divB.join(', ')}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$${H.josa(a, '과와')} $${b}$의 공통인 약수는 ${divG.map(x => '$' + x + '$').join(', ')}이고, 그중 가장 큰 수인 최대공약수는 $${g}$이다.`
      };
    }
  });

  // 묶음 6 (번호 9) - 3단계
  T.push({
    id: 'w50606',
    name: '두 수의 약수를 보고 공약수와 최대공약수 빈칸 채우기',
    pages: [9],
    level: 3,
    gen(R) {
      const gList = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15];
      const g = R.pick(gList);
      const coprimes = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7]];
      const [u, v] = R.pick(coprimes);
      const a = g * u, b = g * v;
      const divA = H.divisors(a);
      const divB = H.divisors(b);
      const divG = H.divisors(g);

      const fmt = (arr, maxG) => `㉠: ${arr.map(x => '$' + x + '$').join(', ')}, ㉡: $${maxG}$`;
      const correct = fmt(divG, g);
      const wrongs = [
        fmt(divG.slice(1), g),
        fmt(divG, divG[divG.length - 2] || 1),
        fmt(divA, a),
        fmt(divB, b),
        fmt([...divG, a], a),
        fmt(divG.slice(0, -1), divG[divG.length - 2] || 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${H.m(a, '과와')} $${b}$의 공약수와 최대공약수를 구하려고 합니다. ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `• ${a}의 약수 : ${divA.join(', ')}`,
              `• ${b}의 약수 : ${divB.join(', ')}`
            ],
            belowLines: [
              `공약수 ( [㉠] )`,
              `최대공약수 ( [㉡] )`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$${H.josa(a, '과와')} $${b}$의 공약수 ㉠은 ${divG.map(x => '$' + x + '$').join(', ')}이고, 최대공약수 ㉡은 $${g}$이다.`
      };
    }
  });

  // 묶음 7 (번호 10, 11) - 4단계
  T.push({
    id: 'w50607',
    name: '직사각형 모양 종이를 가장 큰 정사각형으로 자르기',
    pages: [10, 11],
    level: 4,
    gen(R) {
      const g = R.pick([4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20]);
      const coprimes = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [3, 7], [4, 7]];
      const [u, v] = R.pick(coprimes);
      const w = g * u, h = g * v;
      const hasFig = R.int(0, 1) === 0;
      const color = R.pick(['주황', '노랑', '파랑', '초록', '분홍']);
      const name = R.pick(['세호', '지민', '서준', '하은', '도윤', '수아']);

      if (hasFig) {
        return {
          question: `그림과 같은 직사각형 모양의 종이를 크기가 같은 정사각형 모양으로 남는 부분 없이 자르려고 합니다. 가장 큰 정사각형 모양으로 자르려면 한 변의 길이를 몇 $\\text{cm}$로 해야 하는지 구하세요.`,
          figure: {
            tool: 'drawRectBalloonE159H',
            input: {
              mode: 'rect',
              wLabel: `${w} cm`,
              hLabel: `${h} cm`,
              vertical: h > w,
              color
            }
          },
          answer: g,
          solution: `가장 큰 정사각형의 한 변의 길이는 $${w}$${H.josa(w, '과와')} $${h}$의 최대공약수인 $${g}\\text{ cm}$이다.`
        };
      } else {
        return {
          question: `${name}${H.josa(name, '은는')} 가로가 $${w}\\text{ cm}$, 세로가 $${h}\\text{ cm}$인 직사각형 모양의 종이를 크기가 같은 정사각형 모양으로 남는 부분 없이 자르려고 합니다. 가장 큰 정사각형 모양으로 자르려면 정사각형의 한 변의 길이를 몇 $\\text{cm}$로 해야 하는지 구하세요.`,
          answer: g,
          solution: `가장 큰 정사각형의 한 변의 길이는 가로 $${w}\\text{ cm}$와 세로 $${h}\\text{ cm}$의 최대공약수인 $${g}\\text{ cm}$로 해야 한다.`
        };
      }
    }
  });

  // 묶음 8 (번호 12, 13) - 4단계
  T.push({
    id: 'w50608',
    name: '공약수에 대해 잘못 말한 사람 찾기',
    pages: [12, 13],
    level: 4,
    gen(R) {
      const gList = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18];
      const g = R.pick(gList);
      const coprimes = [[2, 3], [3, 4], [3, 5], [4, 5], [5, 7], [6, 7], [7, 9]];
      const [u, v] = R.pick(coprimes);
      const a = g * u, b = g * v;
      const divs = H.divisors(g);
      const wrongMax = R.int(0, 1) === 0 ? divs[divs.length - 2] : g * 2;

      const namesPool = ['지연', '승민', '경원', '서준', '하늘', '인수', '민서', '도현', '수빈', '태윤'];
      const names = R.sample(namesPool, 5);
      const talkers = names;

      const statements = [
        { ok: true, text: `${a}${H.josa(a, '과와')} ${b}의 공약수는 두 수를 모두 나누어떨어지게 할 수 있어.` },
        { ok: true, text: `${a}${H.josa(a, '과와')} ${b}의 공약수 중에서 가장 작은 수는 1이야.` },
        { ok: false, text: `${a}${H.josa(a, '과와')} ${b}의 공약수 중에서 가장 큰 수는 ${wrongMax}${H.josa(wrongMax, '이가') === '이' ? '이야' : '야'}.` },
        { ok: true, text: `1은 ${a}${H.josa(a, '과와')} ${b}의 공약수야.` },
        { ok: true, text: `${a}${H.josa(a, '과와')} ${b}의 공약수는 최대공약수의 약수야.` }
      ];
      const shuffledSt = R.shuffle(statements);
      let wrongName = '';
      const lines = talkers.map((nm, idx) => {
        if (!shuffledSt[idx].ok) wrongName = nm;
        return `• ${nm} : ${shuffledSt[idx].text}`;
      });

      const ch = { choices: talkers, answer: talkers.indexOf(wrongName) + 1 };
      return {
        question: `대화를 읽고 공약수에 대해 잘못 말한 사람을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            align: 'left',
            lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$${H.josa(a, '과와')} $${b}$의 공약수 중에서 가장 큰 수는 최대공약수인 $${g}$이므로 잘못 말한 사람은 ${wrongName}이다.`
      };
    }
  });

  // 묶음 9-1 (번호 14) - 2단계
  T.push({
    id: 'w50609',
    name: '몇 배 한 수로 배수 구하기',
    pages: [14],
    level: 2,
    gen(R) {
      const n = R.int(2, 9);
      const k1 = R.int(2, 4);
      const k2 = k1 + 1;
      const k3 = k1 + 2;

      const lines = [
        `${n}${H.josa(n, '을를')} 1배 한 수는 ${n}입니다.  → ${n} × 1 = ${n}`,
        `${n}${H.josa(n, '을를')} ${k1}배 한 수는 ${n * k1}입니다.  → ${n} × [㉠] = ${n * k1}`,
        `${n}${H.josa(n, '을를')} ${k2}배 한 수는 [㉡]입니다.  → ${n} × ${k2} = [㉡]`,
        `${n}${H.josa(n, '을를')} [㉢]배 한 수는 ${n * k3}입니다.  → ${n} × [㉢] = ${n * k3}`
      ];

      const fmt = (a, b, c) => `$㉠: ${a}, ㉡: ${b}, ㉢: ${c}$`;
      const correct = fmt(k1, n * k2, k3);
      const wrongs = [
        fmt(n * k1, n * k2, k3),
        fmt(k1, k2, k3),
        fmt(k1, n * k2, n * k3),
        fmt(k1 + 1, n * (k2 + 1), k3 + 1),
        fmt(k1, n * k2 + n, k3),
        fmt(k2, n * k1, k3)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `곱셈식을 이용하여 $${n}$의 배수를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            align: 'left',
            lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n}$${H.josa(n, '을를')} $${k1}$배 한 수는 $${n} \\times ${k1} = ${n * k1}$이므로 ㉠은 $${k1}$, $${k2}$배 한 수 ㉡은 $${n * k2}$, $${n * k3}$은 $${n}$${H.josa(n, '을를')} $${k3}$배 한 수이므로 ㉢은 $${k3}$이다.`
      };
    }
  });

  // 묶음 9-2 (번호 15) - 2단계
  T.push({
    id: 'w50610',
    name: '곱셈식 표를 이용하여 배수 구하기',
    pages: [15],
    level: 2,
    gen(R) {
      const n = R.int(2, 19);
      const pattern = R.int(0, 1);
      let rows, seq, a, b, c, d;
      if (pattern === 0) {
        rows = [
          [`${n} × 1 = ${n}`, `${n} × 2 = [㉠]`, `${n} × 3 = ${n * 3}`],
          [`${n} × 4 = [㉡]`, `${n} × 5 = ${n * 5}`, `${n} × 6 = [㉢]`]
        ];
        seq = [n, '㉠', n * 3, '㉣', n * 5, '㉢'];
        a = n * 2; b = n * 4; c = n * 6; d = n * 4;
      } else {
        rows = [
          [`${n} × 1 = ${n}`, `${n} × 2 = ${n * 2}`, `${n} × 3 = [㉠]`],
          [`${n} × 4 = [㉡]`, `${n} × 5 = [㉢]`, `${n} × 6 = ${n * 6}`]
        ];
        seq = [n, n * 2, '㉠', '㉡', '㉢', '㉣'];
        a = n * 3; b = n * 4; c = n * 5; d = n * 6;
      }

      const fmt = (x1, x2, x3, x4) => `$㉠: ${x1}, ㉡: ${x2}, ㉢: ${x3}, ㉣: ${x4}$`;
      const correct = fmt(a, b, c, d);
      const wrongs = [
        fmt(a + n, b, c, d),
        fmt(a, b + n, c, d),
        fmt(a, b, c + n, d),
        fmt(a, b, c, d + n),
        fmt(2, 4, 6, 4),
        fmt(a - 1, b + 1, c, d)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${n}$의 배수를 곱셈식을 이용하여 구하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawBoxGridE161H',
          input: {
            mode: 'mulGrid',
            rows,
            seqLabel: `${n}의 배수`,
            seq
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n}$에 $1, 2, 3, 4, 5, 6$을 차례로 곱하면 $${n}, ${n * 2}, ${n * 3}, ${n * 4}, ${n * 5}, ${n * 6}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$, ㉣은 $${d}$이다.`
      };
    }
  });

  // 묶음 10 (번호 16) - 2단계
  T.push({
    id: 'w50611',
    name: '주어진 수 중에서 배수 찾기',
    pages: [16],
    level: 2,
    gen(R) {
      const n = R.int(3, 9);
      const k = R.int(12, 95);
      const ans = n * k;
      const others = [];
      while (others.length < 4) {
        const cand = R.int(25, 850);
        if (cand % n !== 0 && !others.includes(cand)) others.push(cand);
      }
      const nums = R.shuffle([ans, ...others]);
      return {
        question: `다음 중 $${n}$의 배수를 찾아 쓰세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [nums.join(',  ')]
          }
        },
        answer: ans,
        solution: `$${ans} \\div ${n} = ${k}$이므로 $${n}$의 배수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 11 (번호 17) - 3단계
  T.push({
    id: 'w50612',
    name: '배수를 모두 찾아 작은 수부터 차례로 고르기',
    pages: [17],
    level: 3,
    gen(R) {
      const n = R.int(4, 9);
      const mults = [];
      while (mults.length < 3) {
        const m = n * R.int(2, 25);
        if (!mults.includes(m)) mults.push(m);
      }
      mults.sort((a, b) => a - b);

      const nonMults = [];
      while (nonMults.length < 7) {
        const v = R.int(11, 230);
        if (v % n !== 0 && !nonMults.includes(v)) nonMults.push(v);
      }
      const all = R.shuffle([...mults, ...nonMults]);
      const row1 = all.slice(0, 5).join('    ');
      const row2 = all.slice(5, 10).join('    ');

      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(mults);
      const wrongs = [
        fmt([mults[0], mults[1], nonMults[0]].sort((a, b) => a - b)),
        fmt([mults[0], nonMults[1], mults[2]].sort((a, b) => a - b)),
        fmt([nonMults[0], mults[1], mults[2]].sort((a, b) => a - b)),
        fmt([nonMults[0], nonMults[1], nonMults[2]].sort((a, b) => a - b)),
        fmt([mults[0], mults[1]]),
        fmt([...mults, nonMults[3]].sort((a, b) => a - b))
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${n}$의 배수를 모두 찾아 작은 수부터 차례로 쓴 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [row1, row2]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n}$${H.josa(n, '으로')} 나누어떨어지는 수를 찾아 작은 수부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 12 (번호 18, 19, 20, 21) - 3단계
  T.push({
    id: 'w50613',
    name: '곱셈식을 보고 약수와 배수의 관계 알아보기',
    pages: [18, 19, 20, 21],
    level: 3,
    gen(R) {
      const candidates = [6, 8, 10, 12, 14, 15, 18, 20, 21, 22, 26, 27, 28, 32, 33, 34, 35, 38, 39, 44, 45, 46, 50, 51, 52, 55];
      const N = R.pick(candidates);
      const divs = H.divisors(N);
      const eqs = [];
      for (let i = 0; i < divs.length / 2; i++) {
        eqs.push(`${N} = ${divs[i]} × ${divs[divs.length - 1 - i]}`);
      }

      const isSixDiv = divs.length === 6;
      const unknowns = isSixDiv ? divs.slice(2) : divs;
      const prefix = isSixDiv ? `${divs[0]}, ${divs[1]}, ` : ``;
      const lastUnknown = unknowns[3];

      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(unknowns);
      const wrongs = [
        fmt([unknowns[0], unknowns[1], unknowns[2], unknowns[3] + 2]),
        fmt([unknowns[0] + 1, unknowns[1], unknowns[2], unknowns[3]]),
        fmt([unknowns[0], unknowns[1] + 1, unknowns[2], unknowns[3]]),
        fmt([unknowns[0], unknowns[1], unknowns[2] + 1, unknowns[3]]),
        fmt([unknowns[0], unknowns[1], unknowns[2] + 2, unknowns[3] + 1]),
        fmt([unknowns[0] + 1, unknowns[1] + 1, unknowns[2] + 1, unknowns[3]])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 식을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 작은 수부터 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            rounded: isSixDiv,
            lines: [eqs.join('     ')],
            belowLines: [
              `(1) ${N}${H.josa(N, '은는')} ${prefix}[㉠], [㉡], [㉢], [㉣]의 배수입니다.`,
              `(2) ${prefix}[㉠], [㉡], [㉢], [㉣]은 ${N}의 약수입니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N}$의 약수는 ${divs.map(x => '$' + x + '$').join(', ')}이므로 ㉠, ㉡, ㉢, ㉣에 알맞은 수는 차례로 ${correct}이다.`
      };
    }
  });

  // 묶음 13 (번호 22, 23, 24) - 3단계
  T.push({
    id: 'w50614',
    name: '두 수가 약수와 배수의 관계인 것 찾기',
    pages: [22, 23, 24],
    level: 3,
    gen(R) {
      const findNot = R.int(0, 1) === 0;
      const makeRel = (used) => {
        while (true) {
          const a = R.int(4, 19);
          const k = R.int(3, 9);
          const b = a * k;
          const pair = R.int(0, 1) === 0 ? `$(${a}, ${b})$` : `$(${b}, ${a})$`;
          if (!used.has(pair)) { used.add(pair); return pair; }
        }
      };
      const makeNonRel = (used) => {
        while (true) {
          const a = R.int(6, 19);
          const k = R.int(3, 9);
          const r = R.int(1, a - 1);
          const b = a * k + r;
          const pair = R.int(0, 1) === 0 ? `$(${a}, ${b})$` : `$(${b}, ${a})$`;
          if (!used.has(pair)) { used.add(pair); return pair; }
        }
      };

      const used = new Set();
      let correct, wrongs, qText, solText;
      if (findNot) {
        correct = makeNonRel(used);
        wrongs = [makeRel(used), makeRel(used), makeRel(used), makeRel(used), makeRel(used)];
        qText = `두 수가 약수와 배수의 관계가 아닌 것을 고르세요.`;
        solText = `${correct}은 두 수가 서로 나누어떨어지지 않으므로 약수와 배수의 관계가 아니다.`;
      } else {
        correct = makeRel(used);
        wrongs = [makeNonRel(used), makeNonRel(used), makeNonRel(used), makeNonRel(used), makeNonRel(used)];
        qText = `두 수가 서로 약수와 배수의 관계인 것을 고르세요.`;
        solText = `${correct}은 큰 수가 작은 수로 나누어떨어지므로 서로 약수와 배수의 관계이다.`;
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: qText,
        choices: ch.choices,
        answer: ch.answer,
        solution: solText
      };
    }
  });

  // 묶음 14 (번호 25) - 4단계
  T.push({
    id: 'w50615',
    name: '약수와 배수의 관계인 것을 모두 찾기',
    pages: [25],
    level: 4,
    gen(R) {
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const relCount = R.pick([2, 3]);
      const isRelArr = R.shuffle([true, true, relCount === 3, false]);
      const lines = [];
      const relLabels = [];

      for (let i = 0; i < 4; i++) {
        const a = R.int(5, 17);
        const k = R.int(3, 12);
        const b = isRelArr[i] ? a * k : a * k + R.int(1, a - 1);
        const p = R.int(0, 1) === 0 ? `(${a}, ${b})` : `(${b}, ${a})`;
        lines.push(`${labels[i]} ${p}`);
        if (isRelArr[i]) relLabels.push(labels[i]);
      }

      const correct = relLabels.join(', ');
      const allCombos = [
        '㉠, ㉡', '㉠, ㉢', '㉠, ㉣', '㉡, ㉢', '㉡, ㉣', '㉢, ㉣',
        '㉠, ㉡, ㉢', '㉠, ㉡, ㉣', '㉠, ㉢, ㉣', '㉡, ㉢, ㉣'
      ].filter(c => c !== correct);
      const ch = H.choices(R, correct, R.shuffle(allCombos));
      return {
        question: `두 수가 약수와 배수의 관계인 것을 모두 고른 것을 찾으세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            cols: 2,
            lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `큰 수가 작은 수로 나누어떨어지는 두 수를 모두 찾으면 ${correct}이다.`
      };
    }
  });

  // 묶음 15 (번호 26, 27) - 4단계
  T.push({
    id: 'w50616',
    name: '일정한 간격으로 출발하는 버스 횟수 구하기',
    pages: [26, 27],
    level: 4,
    gen(R) {
      const startPlace = R.pick(['터미널', '정류장', '기차역', '주민센터']);
      const endPlace = R.pick(['수족관', '학교', '도서관', '박물관', '식물원']);
      const startHour = R.int(6, 8);
      const durationHours = R.pick([1, 2, 3]);
      const endHour = startHour + durationHours;
      const totalMins = durationHours * 60;
      const step = R.pick([6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 18, 20, 25]);
      const count = Math.floor(totalMins / step) + 1;

      return {
        question: `${startPlace}에서 ${endPlace}${H.josa(endPlace, '으로')} 가는 버스가 오전 $${startHour}$시부터 $${step}$분 간격으로 출발합니다. 오전 $${endHour}$시까지 버스는 모두 몇 번 출발하는지 구하세요.`,
        answer: count,
        solution: `오전 $${startHour}$시부터 오전 $${endHour}$시까지는 $${totalMins}$분 동안이고, $${totalMins} \\div ${step} = ${Math.floor(totalMins / step)}$(번)에 처음 출발한 $1$번을 더하면 모두 $${count}$번 출발한다.`
      };
    }
  });

  // 묶음 16 (번호 28) - 4단계
  T.push({
    id: 'w50617',
    name: '조건을 만족하는 두 자리 배수의 개수 구하기',
    pages: [28],
    level: 4,
    gen(R) {
      const n = R.int(4, 9);
      const m = R.pick([30, 40, 50, 60, 70, 80]);
      const isGreater = R.int(0, 1) === 0;
      let count = 0;
      const list = [];
      for (let x = 10; x <= 99; x++) {
        if (x % n === 0) {
          if (isGreater && x > m) { count++; list.push(x); }
          if (!isGreater && x < m) { count++; list.push(x); }
        }
      }
      if (count === 0) {
        for (let x = 10; x <= 99; x++) {
          if (x % n === 0 && x > 40) { count++; list.push(x); }
        }
      }
      const cond2 = isGreater ? `㉡ ${m}보다 큰 수입니다.` : `㉡ ${m}보다 작은 수입니다.`;
      return {
        question: `다음 조건을 모두 만족하는 자연수는 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            rounded: true,
            align: 'left',
            lines: [
              `㉠ 두 자리 수입니다.`,
              cond2,
              `㉢ ${n}의 배수입니다.`
            ]
          }
        },
        answer: count,
        solution: `조건을 만족하는 수는 ${list.map(x => '$' + x + '$').join(', ')}이므로 모두 $${count}$개이다.`
      };
    }
  });

  // 묶음 17 (번호 29, 30) - 3단계
  T.push({
    id: 'w50618',
    name: '두 수의 공배수를 가장 작은 수부터 3개 구하기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 3], [2, 5], [2, 7], [3, 4], [3, 5], [3, 7], [4, 5], [4, 6], [4, 10],
        [6, 8], [6, 9], [6, 10], [8, 10], [8, 12], [9, 12], [10, 15], [12, 16], [12, 18], [15, 20], [16, 24]
      ];
      const [a, b] = R.pick(pairs);
      const L = H.lcm(a, b);
      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt([L, L * 2, L * 3]);
      const g = H.gcd(a, b);
      const prod = a * b;
      const wrongs = [
        fmt([L * 2, L * 3, L * 4]),
        fmt([a, a * 2, a * 3]),
        fmt([b, b * 2, b * 3]),
        fmt([L, L * 2, L * 4]),
        fmt([L + a, L * 2, L * 3]),
        fmt([prod, prod * 2, prod * 3]),
        fmt([g, L, L * 2])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${H.m(a, '과와')} $${b}$의 공배수를 가장 작은 수부터 차례로 $3$개 쓴 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$${H.josa(a, '과와')} $${b}$의 최소공배수는 $${L}$이므로 공배수를 가장 작은 수부터 $3$개 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 18 (번호 31, 32) - 3단계
  T.push({
    id: 'w50619',
    name: '최소공배수가 주어질 때 공배수 구하기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const L = R.pick([8, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 28, 30, 32, 35, 36, 40]);
      const k = R.pick([3, 4]);
      const mults = [];
      for (let i = 1; i <= k; i++) mults.push(L * i);
      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(mults);

      const wrongs = [
        fmt(mults.map(x => x + L)),
        fmt(mults.map((x, idx) => idx === k - 1 ? x + L : x)),
        fmt(mults.map((x, idx) => idx === 1 ? x + 5 : x)),
        fmt(Array.from({ length: k }, (_, i) => L + i * 10)),
        fmt(Array.from({ length: k }, (_, i) => (L + 2) * (i + 1))),
        fmt(Array.from({ length: k }, (_, i) => L * (i + 2)))
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `어떤 두 수의 최소공배수가 $${L}$일 때, 이 두 수의 공배수를 가장 작은 수부터 차례로 $${k}$개 구한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 수의 공배수는 최소공배수인 $${L}$의 배수이므로 가장 작은 수부터 $${k}$개 구하면 ${correct}이다.`
      };
    }
  });

  // 묶음 19, 20 (번호 33, 34) - 2단계, 3단계 분리
  function genDivisorsEq(R) {
    const p1 = R.pick([2, 3, 5]);
    const p2 = R.pick([5, 7, 11, 13, 17].filter(x => x !== p1));
    const n = p1 * p2;
    const d1 = 1, d2 = Math.min(p1, p2), d3 = Math.max(p1, p2), d4 = n;

    const fmt = (a, b, c, d) => `$㉠: ${a}, ㉡: ${b}, ㉢: ${c}, ㉣: ${d}$`;
    const correct = fmt(d1, d2, d3, d4);
    const wrongs = [
      fmt(d1, d2 + 1, d3, d4),
      fmt(d1, d2, d3 + 1, d4),
      fmt(d2, d3, d4, d4 * 2),
      fmt(d4, d3, d2, d1),
      fmt(d1, d2, d3, d4 - 1),
      fmt(d1 + 1, d2, d3, d4)
    ];
    const ch = H.choices(R, correct, wrongs);
    return {
      question: `$${n}$의 약수를 구하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
      figure: {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          cols: 2,
          lines: [
            `${n} ÷ [㉠] = ${d4}`,
            `${n} ÷ [㉡] = ${d3}`,
            `${n} ÷ [㉢] = ${d2}`,
            `${n} ÷ [㉣] = ${d1}`
          ],
          belowLines: [
            `⇨ ${n}의 약수 : [㉠], [㉡], [㉢], [㉣]`
          ]
        }
      },
      choices: ch.choices,
      answer: ch.answer,
      solution: `$${n}$${H.josa(n, '을를')} 나누어떨어지게 하는 수는 $${d1}, ${d2}, ${d3}, ${d4}$이므로 ㉠은 $${d1}$, ㉡은 $${d2}$, ㉢은 $${d3}$, ㉣은 $${d4}$이다.`
    };
  }

  // 묶음 19 (번호 33) - 3단계
  T.push({
    id: 'w50620',
    name: '나눗셈식을 이용하여 약수 모두 구하기 (3단계)',
    pages: [33],
    level: 3,
    gen: genDivisorsEq
  });

  // 묶음 20 (번호 34) - 2단계
  T.push({
    id: 'w50621',
    name: '나눗셈식을 이용하여 약수 구하기 (2단계)',
    pages: [34],
    level: 2,
    gen: genDivisorsEq
  });

  // 묶음 21 (번호 35, 36) - 2단계
  T.push({
    id: 'w50622',
    name: '어떤 수의 배수를 가장 작은 수부터 차례로 구하기',
    pages: [35, 36],
    level: 2,
    gen(R) {
      const n = R.int(4, 19);
      const k = R.pick([3, 4, 5]);
      const mults = Array.from({ length: k }, (_, i) => n * (i + 1));
      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(mults);
      const wrongs = [
        fmt(mults.map(x => x + n)),
        fmt(mults.map((x, idx) => idx === k - 1 ? x + n : x)),
        fmt(mults.map((x, idx) => idx === 1 ? x + 2 : x)),
        fmt(Array.from({ length: k }, (_, i) => (n + 1) * (i + 1))),
        fmt(Array.from({ length: k }, (_, i) => (n - 1) * (i + 1))),
        fmt(Array.from({ length: k }, (_, i) => n + i * 2))
      ];
      const ch = H.choices(R, correct, wrongs);
      const useBox = R.int(0, 1) === 0;
      const res = {
        question: useBox
          ? `배수를 가장 작은 수부터 차례로 $${k}$개 쓴 것을 고르세요.`
          : `$${n}$의 배수를 가장 작은 수부터 차례로 $${k}$개 쓴 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n}$에 $1, 2, 3, \\dots$을 차례로 곱한 수이므로 가장 작은 수부터 $${k}$개 쓰면 ${correct}이다.`
      };
      if (useBox) {
        res.figure = {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [`${n}의 배수`]
          }
        };
      }
      return res;
    }
  });

  // 묶음 22 (번호 37, 38) - 2단계
  T.push({
    id: 'w50623',
    name: '어떤 수의 약수 모두 구하기',
    pages: [37, 38],
    level: 2,
    gen(R) {
      const candidates = [8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 35, 36];
      const n = R.pick(candidates);
      const divs = H.divisors(n);
      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(divs);

      const wrongs = [];
      for (const wn of [n + 1, n - 1, n + 2, n - 2, n + 3, n + 4]) {
        if (wn > 2) wrongs.push(fmt(H.divisors(wn)));
      }
      if (divs.length >= 3) {
        wrongs.push(fmt(divs.slice(1)));
        wrongs.push(fmt(divs.slice(0, -1)));
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${n}$의 약수를 작은 수부터 모두 구한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n}$${H.josa(n, '을를')} 나누어떨어지게 하는 수를 작은 수부터 모두 구하면 ${correct}이다.`
      };
    }
  });

  // 묶음 23 (번호 39, 40) - 2단계
  T.push({
    id: 'w50624',
    name: '곱셈식을 보고 약수와 배수 바르게 설명한 것 고르기',
    pages: [39, 40],
    level: 2,
    gen(R) {
      const pairs = [
        [3, 7], [4, 7], [4, 9], [5, 7], [5, 8], [5, 9], [6, 7], [6, 8], [6, 9],
        [7, 8], [7, 9], [8, 9], [3, 8], [4, 6], [6, 5], [8, 6], [9, 6], [7, 5], [9, 4], [8, 5]
      ];
      const [a, b] = R.pick(pairs);
      const c = a * b;
      const divCount = H.divisors(c).length;

      const truePool = [
        `$${c}$${H.josa(c, '은는')} $${a}$의 배수입니다.`,
        `$${c}$${H.josa(c, '은는')} $${b}$의 배수입니다.`,
        `$${a}$${H.josa(a, '은는')} $${c}$의 약수입니다.`,
        `$${b}$${H.josa(b, '은는')} $${c}$의 약수입니다.`,
        `$${a}$${H.josa(a, '과와')} $${b}$${H.josa(b, '은는')} $${c}$의 약수입니다.`,
        `$${c}$${H.josa(c, '은는')} $${a}$${H.josa(a, '과와')} $${b}$의 배수입니다.`
      ];
      const falsePool = [
        `$${c}$${H.josa(c, '은는')} $${a}$의 약수입니다.`,
        `$${c}$${H.josa(c, '은는')} $${b}$의 약수입니다.`,
        `$${a}$${H.josa(a, '은는')} $${c}$의 배수입니다.`,
        `$${b}$${H.josa(b, '은는')} $${c}$의 배수입니다.`,
        `$${c}$의 약수는 모두 $2$개입니다.`,
        `$${a}$${H.josa(a, '과와')} $${b}$${H.josa(b, '은는')} 약수와 배수의 관계입니다.`
      ];

      const correct = R.pick(truePool);
      const ch = H.choices(R, correct, R.shuffle(falsePool));
      return {
        question: `식을 보고 바르게 설명한 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [`${a} × ${b} = ${c}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = ${c}$에서 $${c}$${H.josa(c, '은는')} $${a}$${H.josa(a, '과와')} $${b}$의 배수이고, $${a}$${H.josa(a, '과와')} $${b}$${H.josa(b, '은는')} $${c}$의 약수이다.`
      };
    }
  });

  return {
    unit: 'w506',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w506',e)}}
