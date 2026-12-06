// ---- w617
if(!CALLS['w617']){CALLS['w617']=1;try{
REGISTER((function (H) {
  // FIXQ: 수식 밖 분수·\, 간격·=$ 꼴 보정 (검증 병렬 B)
  function FIXQ(q) {
    const fx = s => {
      if (typeof s !== 'string') return s;
      s = s.replace(/\\,\\text\{ ?/g, '\\text{ ').replace(/\\,/g, ' ').replace(/\\;/g, ' ').replace(/\\!/g, '');
      s = s.replace(/=\$ (\d*(?:\\frac\{\d+\}\{\d+\})?)/g, '= $1$');
      const p = s.split('$');
      if (p.length % 2 === 1) for (let i = 0; i < p.length; i += 2) p[i] = p[i].replace(/(\d*\\frac\{\d+\}\{\d+\})/g, '$$$1$$');
      return p.join('$');
    };
    q.question = fx(q.question); q.solution = fx(q.solution);
    if (q.choices) q.choices = q.choices.map(fx);
    return q;
  }

  const T = [];

  function mTeX(n, d) {
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    if (d === 1) return '$' + n + '$';
    const w = Math.floor(n / d), r = n % d;
    if (w === 0) return '$\\frac{' + r + '}{' + d + '}$';
    return '$' + w + '\\frac{' + r + '}{' + d + '}$';
  }

  function fracW(n, d) {
    const L = [], seen = new Set([mTeX(n, d)]);
    const add = (a, b) => {
      if (a > 0 && b > 0) {
        const s = mTeX(a, b);
        if (!seen.has(s)) { seen.add(s); L.push(s); }
      }
    };
    add(d, n);
    add(n + 1, d);
    if (n > 1) add(n - 1, d);
    add(n, d + 1);
    if (d > 2) add(n, d - 1);
    add(n + d, d);
    add(n + 2, d);
    add(n, d + 2);
    return L;
  }

  // 묶음 1 (1~2번, 2단계)
  T.push({
    id: 'w61701',
    name: '분모가 같은 (진분수)÷(단위분수) - 막대 모형',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const den = R.int(3, 12);
      const a = R.int(2, den - 1);
      const color = R.pick(['주황', '파랑', '초록', '노랑', '분홍', '보라']);
      const ticks = [{ idx: 0, label: '0' }];
      for (let i = 1; i <= Math.min(a, 4); i++) {
        ticks.push({ idx: i, label: 'F(' + i + ',' + den + ')' });
      }
      if (a > 4) ticks.push({ idx: a, label: 'F(' + a + ',' + den + ')' });
      ticks.push({ idx: den, label: '1' });

      const correct = `${a}, 1, ${a}`;
      const wrongs = [
        `1, ${a}, ${a}`,
        `${a}, ${den}, ${a}`,
        `${den}, 1, ${den}`,
        `${a}, 1, ${den}`,
        `${a + 1}, 1, ${a + 1}`,
        `${a - 1 || 2}, 1, ${a}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBarE217H',
          input: {
            parts: den,
            shaded: a,
            ticks,
            eq: `F(${a},${den}) ÷ F(1,${den}) = [㉠] ÷ [㉡] = [㉢]`,
            color
          }
        },
        choices,
        answer,
        solution: `$\\frac{${a}}{${den}} \\div \\frac{1}{${den}} = ${a} \\div 1 = ${a}$이므로 ㉠은 $${a}$, ㉡은 $1$, ㉢은 $${a}$이다.`
      };
    }
  });

  // 묶음 2 (3~4번, 3단계)
  T.push({
    id: 'w61702',
    name: '단위분수의 개수로 (진분수)÷(진분수) 계산하기 (나누어떨어지는 경우)',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const pairs = [];
      for (let d = 5; d <= 19; d++) {
        for (let b = 2; b < d; b++) {
          for (let q = 2; b * q < d; q++) {
            pairs.push([d, b * q, b, q]);
          }
        }
      }
      const [den, a, b, q] = R.pick(pairs);
      const fA = `\\frac{${a}}{${den}}`;
      const fB = `\\frac{${b}}{${den}}`;
      const correct = `${a}, ${b}, ${q}`;
      const wrongs = [
        `${b}, ${a}, ${q}`,
        `${a}, ${b}, ${a - b}`,
        `${a}, ${den}, ${q}`,
        `${den}, ${b}, ${q}`,
        `${a}, ${b}, ${q + 1}`,
        `${a}, ${b}, ${a}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${fA} \\div ${fB}$${H.josa(fB, '을를')} 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [
              `F(${a},${den})${H.josa(fA, '은는')} F(1,${den})이 [㉠] 개이고, F(${b},${den})${H.josa(fB, '은는')} F(1,${den})이`,
              `[㉡] 개이므로 F(${a},${den}) ÷ F(${b},${den}) = [㉢] 입니다.`
            ],
            boxed: true,
            align: 'left'
          }
        },
        choices,
        answer,
        solution: `$${fA}$${H.josa(fA, '은는')} $\\frac{1}{${den}}$이 $${a}$개이고, $${fB}$${H.josa(fB, '은는')} $\\frac{1}{${den}}$이 $${b}$개이므로 $${fA} \\div ${fB} = ${a} \\div ${b} = ${q}$이다.`
      };
    }
  });

  // 묶음 3, 4, 6, 7 (5~7, 10~15번, 2단계)
  T.push({
    id: 'w61703',
    name: '분모가 같고 나누어떨어지는 (진분수)÷(진분수)',
    pages: [5, 6, 7, 10, 11, 12, 13, 14, 15],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let d = 5; d <= 25; d++) {
        for (let b = 1; b < d; b++) {
          for (let q = 2; b * q < d; q++) {
            pairs.push([d, b * q, b, q]);
          }
        }
      }
      const [den, a, b, q] = R.pick(pairs);
      const rounded = R.pick([true, false]);
      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: [`F(${a},${den}) ÷ F(${b},${den})`],
            rounded
          }
        },
        answer: q,
        solution: `분모가 같으므로 분자끼리 나누면 $\\frac{${a}}{${den}} \\div \\frac{${b}}{${den}} = ${a} \\div ${b} = ${q}$이다.`
      };
    }
  });

  // 묶음 5 (8~9번, 2단계)
  T.push({
    id: 'w61704',
    name: '분모가 같은 (진분수)÷(진분수) 계산하기',
    pages: [8, 9],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let d = 5; d <= 19; d++) {
        for (let a = 3; a < d; a++) {
          for (let b = 1; b < a; b++) {
            pairs.push([d, a, b]);
          }
        }
      }
      const [den, a, b] = R.pick(pairs);
      const rounded = R.pick([true, false]);
      const correct = mTeX(a, b);
      const wrongs = fracW(a, b);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '계산한 값으로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: [`F(${a},${den}) ÷ F(${b},${den})`],
            rounded
          }
        },
        choices,
        answer,
        solution: `$\\frac{${a}}{${den}} \\div \\frac{${b}}{${den}} = ${a} \\div ${b}$이므로 계산한 값은 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (16~17번, 4단계)
  T.push({
    id: 'w61705',
    name: '분모가 같은 (진분수)÷(진분수)의 몫의 크기 비교',
    pages: [16, 17],
    level: 4,
    gen(R) {
      const mode = R.pick(['min', 'max']);
      const targetQ = mode === 'min' ? R.int(2, 3) : R.int(5, 7);
      const otherQ = mode === 'min' ? R.int(targetQ + 1, targetQ + 3) : R.int(2, targetQ - 1);

      const makeExpr = (q, usedD) => {
        const cands = [];
        for (let d = 5; d <= 23; d++) {
          if (usedD.has(d)) continue;
          for (let b = 1; b * q < d; b++) {
            cands.push([d, b * q, b]);
          }
        }
        const [d, a, b] = R.pick(cands);
        usedD.add(d);
        return `$\\frac{${a}}{${d}} \\div \\frac{${b}}{${d}}$`;
      };

      const usedD = new Set();
      const correct = makeExpr(targetQ, usedD);
      const wrongs = [];
      for (let i = 0; i < 6; i++) {
        wrongs.push(makeExpr(otherQ, usedD));
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      const word = mode === 'min' ? '작은' : '큰';
      return {
        question: `계산 결과가 가장 ${word} 것을 고르세요.`,
        choices,
        answer,
        solution: `${correct}의 계산 결과는 $${targetQ}$이고, 나머지 식의 계산 결과는 모두 $${otherQ}$이므로 가장 ${word} 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 9 (18~23번, 4단계)
  T.push({
    id: 'w61706',
    name: '분모가 같은 (진분수)÷(진분수) 문장제 - 몇 도막인지 구하기',
    pages: [18, 19, 20, 21, 22, 23],
    level: 4,
    gen(R) {
      const pairs = [];
      for (let d = 7; d <= 23; d++) {
        for (let b = 2; b < d; b++) {
          for (let q = 2; b * q < d; q++) {
            pairs.push([d, b * q, b, q]);
          }
        }
      }
      const [den, a, b, q] = R.pick(pairs);
      const item = R.pick(['끈', '색 테이프', '나무 막대', '리본', '철사', '노끈']);
      const unit = R.pick(['\\text{m}', '\\text{cm}']);
      return {
        question: `길이가 $\\frac{${a}}{${den}}\\,${unit}$인 ${item}${H.josa(item, '을를')} $\\frac{${b}}{${den}}\\,${unit}$씩 자르면 모두 몇 도막이 되는지 구하세요.`,
        answer: q,
        solution: `(전체 길이)$\\div$(한 도막의 길이)$= \\frac{${a}}{${den}} \\div \\frac{${b}}{${den}} = ${a} \\div ${b} = ${q}$(도막)이다.`
      };
    }
  });

  // 묶음 10 (24~25번, 3단계)
  T.push({
    id: 'w61707',
    name: '분모가 같은 (진분수)÷(진분수)에서 잘못 계산한 곳 찾아 바르게 계산하기',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const pairs = [];
      for (let d = 11; d <= 31; d++) {
        for (let b = 2; b < d; b++) {
          for (let q = 2; b * q < d; q++) {
            pairs.push([d, b * q, b, q]);
          }
        }
      }
      const [den, a, b, q] = R.pick(pairs);
      return {
        question: '다음 식에서 잘못 계산한 곳을 찾아 바르게 계산한 값을 구하세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [`F(${a},${den}) ÷ F(${b},${den}) = F(${a} ÷ ${b},${den}) = F(${q},${den})`],
            boxed: true,
            align: 'center'
          }
        },
        answer: q,
        solution: `분모가 같은 분수의 나눗셈은 분자끼리 나누어 계산하므로 $\\frac{${a}}{${den}} \\div \\frac{${b}}{${den}} = ${a} \\div ${b} = ${q}$이다.`
      };
    }
  });

  // 묶음 11 (26~29번, 3단계)
  T.push({
    id: 'w61708',
    name: '단위분수의 개수로 (진분수)÷(진분수) 계산하기 (몫이 대분수인 경우)',
    pages: [26, 27, 28, 29],
    level: 3,
    gen(R) {
      const pairs = [];
      for (let d = 6; d <= 17; d++) {
        for (let a = 5; a < d; a++) {
          for (let b = 2; b < a; b++) {
            if (a % b !== 0 && H.gcd(a, b) === 1) {
              pairs.push([d, a, b]);
            }
          }
        }
      }
      const [den, a, b] = R.pick(pairs);
      const w = Math.floor(a / b);
      const r = a % b;
      const fA = `\\frac{${a}}{${den}}`;
      const fB = `\\frac{${b}}{${den}}`;
      const correct = `${a}, ${b}, ${w}, ${r}, ${b}`;
      const wrongs = [
        `${b}, ${a}, ${w}, ${r}, ${b}`,
        `${a}, ${b}, ${w}, ${b}, ${r}`,
        `${a}, ${b}, ${r}, ${w}, ${b}`,
        `${a}, ${b}, ${w}, ${r}, ${den}`,
        `${a}, ${den}, ${w}, ${r}, ${b}`,
        `${a}, ${b}, ${w + 1}, ${r}, ${b}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [
              `F(${a},${den})${H.josa(fA, '은는')} F(1,${den})이 [㉠] 개, F(${b},${den})${H.josa(fB, '은는')} F(1,${den})이 [㉡] 개입니다.`
            ],
            below: [
              `→ F(${a},${den}) ÷ F(${b},${den}) = [㉠] ÷ [㉡] = M([㉢],[㉣],[㉤])`
            ],
            boxed: true,
            align: 'left'
          }
        },
        choices,
        answer,
        solution: `$${fA}$${H.josa(fA, '은는')} $\\frac{1}{${den}}$이 $${a}$개, $${fB}$${H.josa(fB, '은는')} $\\frac{1}{${den}}$이 $${b}$개이므로 $${fA} \\div ${fB} = ${a} \\div ${b} = ${w}\\frac{${r}}{${b}}$이다.`
      };
    }
  });

  // 묶음 12 (30~31번, 3단계)
  T.push({
    id: 'w61709',
    name: '<보기>와 같은 방법으로 분모가 같은 (진분수)÷(진분수) 계산하기',
    pages: [30, 31],
    level: 3,
    gen(R) {
      const mode = R.pick(['imp', 'prop']);
      const pairs = [];
      for (let d = 5; d <= 17; d++) {
        for (let a = 2; a < d; a++) {
          for (let b = 2; b < d; b++) {
            if (a === b || H.gcd(a, b) !== 1) continue;
            if (mode === 'imp' && a > b) pairs.push([d, a, b]);
            if (mode === 'prop' && a < b) pairs.push([d, a, b]);
          }
        }
      }
      const [den, a, b] = R.pick(pairs);
      const exLine = mode === 'imp'
        ? 'F(9,10) ÷ F(7,10) = 9 ÷ 7 = F(9,7) = M(1,2,7)'
        : 'F(5,13) ÷ F(9,13) = 5 ÷ 9 = F(5,9)';
      const correct = mTeX(a, b);
      const wrongs = fracW(a, b);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같은 방법으로 계산한 값으로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            example: { title: '<보기>', lines: [exLine] },
            lines: [`F(${a},${den}) ÷ F(${b},${den})`]
          }
        },
        choices,
        answer,
        solution: `분모가 같으므로 분자끼리 나누면 $\\frac{${a}}{${den}} \\div \\frac{${b}}{${den}} = ${a} \\div ${b} =$ ${correct.slice(1, -1)}이다.`
      };
    }
  });

  // 묶음 13 (32~33번, 4단계)
  T.push({
    id: 'w61710',
    name: '분모가 같은 (진분수)÷(진분수)와 자연수의 나눗셈, 몫 짝 짓기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const pairs = [];
      for (let d = 5; d <= 19; d++) {
        for (let a = 3; a < d; a++) {
          for (let b = 2; b < d; b++) {
            if (a !== b) pairs.push([d, a, b]);
          }
        }
      }
      const [den, a, b] = R.pick(pairs);
      const qStr = mTeX(a, b).slice(1, -1);
      const qRev = mTeX(b, a).slice(1, -1);
      const qAlt1 = mTeX(a, den).slice(1, -1);
      const qAlt2 = mTeX(b, den).slice(1, -1);
      const qAlt3 = mTeX(a + 1, b).slice(1, -1);

      const correct = `$${a} \\div ${b}$, $${qStr}$`;
      const wrongs = [
        `$${b} \\div ${a}$, $${qRev}$`,
        `$${a} \\div ${b}$, $${qRev}$`,
        `$${b} \\div ${a}$, $${qStr}$`,
        `$${a} \\div ${den}$, $${qAlt1}$`,
        `$${b} \\div ${den}$, $${qAlt2}$`,
        `$${a} \\div ${b}$, $${qAlt3}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 나눗셈식과 계산 결과가 같은 자연수의 나눗셈식, 그 몫을 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: [`F(${a},${den}) ÷ F(${b},${den})`],
            rounded: true
          }
        },
        choices,
        answer,
        solution: `$\\frac{${a}}{${den}} \\div \\frac{${b}}{${den}} = ${a} \\div ${b} = ${qStr}$이다.`
      };
    }
  });

  // 묶음 14 (34~37번, 3단계)
  T.push({
    id: 'w61711',
    name: '분모가 같은 (진분수)÷(진분수)의 계산 결과 크기 비교',
    pages: [34, 35, 36, 37],
    level: 3,
    gen(R) {
      const cands = [];
      for (let d1 = 6; d1 <= 17; d1++) {
        for (let a1 = 2; a1 < d1; a1++) {
          for (let b1 = 2; b1 < d1; b1++) {
            if (a1 === b1) continue;
            cands.push([d1, a1, b1]);
          }
        }
      }
      const [d1, a1, b1] = R.pick(cands);
      let [d2, a2, b2] = R.pick(cands);
      if (R.int(1, 3) === 1) {
        a2 = a1; b2 = b1;
        d2 = d1 + R.int(1, 5);
      } else if (d1 === d2 && a1 === a2 && b1 === b2) {
        d2 += 2; a2 = Math.min(a2 + 1, d2 - 1);
      }

      const lhs = `\\frac{${a1}}{${d1}} \\div \\frac{${b1}}{${d1}}`;
      const rhs = `\\frac{${a2}}{${d2}} \\div \\frac{${b2}}{${d2}}`;
      const cmp = a1 * b2 > a2 * b1 ? '>' : a1 * b2 < a2 * b1 ? '<' : '=';
      const otherCmps = ['>', '=', '<'].filter(x => x !== cmp);

      const altL = `\\frac{${b1}}{${d1}} \\div \\frac{${a1}}{${d1}}`;
      const altR = `\\frac{${b2}}{${d2}} \\div \\frac{${a2}}{${d2}}`;
      const altCmp = b1 * a2 > b2 * a1 ? '>' : b1 * a2 < b2 * a1 ? '<' : '=';
      const wrongAltCmps = ['>', '=', '<'].filter(x => x !== altCmp);

      const correct = `$${lhs} ${cmp} ${rhs}$`;
      const wrongs = [
        `$${lhs} ${otherCmps[0]} ${rhs}$`,
        `$${lhs} ${otherCmps[1]} ${rhs}$`,
        `$${altL} ${wrongAltCmps[0]} ${altR}$`,
        `$${altL} ${wrongAltCmps[1]} ${altR}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 나눗셈식의 계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [`F(${a1},${d1}) ÷ F(${b1},${d1}) (O) F(${a2},${d2}) ÷ F(${b2},${d2})`],
            boxed: true,
            align: 'center'
          }
        },
        choices,
        answer,
        solution: `$${lhs} = ${mTeX(a1, b1).slice(1, -1)}$, $${rhs} = ${mTeX(a2, b2).slice(1, -1)}$이므로 $${lhs} ${cmp} ${rhs}$이다.`
      };
    }
  });

  // 묶음 15 (38~41번, 4단계)
  T.push({
    id: 'w61712',
    name: '분모가 같은 (진분수)÷(진분수) 문장제 - 몇 배인지 구하기',
    pages: [38, 39, 40, 41],
    level: 4,
    gen(R) {
      const pairs = [];
      for (let d = 5; d <= 17; d++) {
        for (let a = 3; a < d; a++) {
          for (let b = 2; b < a; b++) {
            if (a % b !== 0 && H.gcd(a, b) === 1) {
              pairs.push([d, a, b]);
            }
          }
        }
      }
      const [den, a, b] = R.pick(pairs);
      const [p1, p2] = R.sample(['도현', '지아', '희재', '민아', '경수', '혜미', '준호', '서연'], 2);
      const n1 = p1 + (/[가-힣]/.test(p1) && (p1.charCodeAt(p1.length - 1) - 0xac00) % 28 !== 0 ? '이' : '');
      const n2 = p2 + (/[가-힣]/.test(p2) && (p2.charCodeAt(p2.length - 1) - 0xac00) % 28 !== 0 ? '이' : '');
      const drink = R.pick(['물', '주스', '우유', '식혜', '매실차']);

      const correct = mTeX(a, b);
      const wrongs = fracW(a, b);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${drink}${H.josa(drink, '을를')} ${n1}는 $\\frac{${a}}{${den}}\\,\\text{L}$, ${n2}는 $\\frac{${b}}{${den}}\\,\\text{L}$ 마셨습니다. ${n1}가 마신 ${drink}의 양은 ${n2}가 마신 ${drink}의 양의 몇 배인지 고르세요.`,
        choices,
        answer,
        solution: `$\\frac{${a}}{${den}} \\div \\frac{${b}}{${den}} = ${a} \\div ${b} =$ ${correct.slice(1, -1)}(배)이다.`
      };
    }
  });

  // 묶음 16 (42~47번, 3단계)
  T.push({
    id: 'w61713',
    name: '분모가 다른 (진분수)÷(진분수)를 통분하여 계산하는 과정',
    pages: [42, 43, 44, 45, 46, 47],
    level: 3,
    gen(R) {
      const cands = [];
      for (let d1 = 3; d1 <= 15; d1++) {
        for (let d2 = 3; d2 <= 15; d2++) {
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 40) continue;
          for (let a1 = 1; a1 < d1; a1++) {
            if (H.gcd(a1, d1) !== 1) continue;
            for (let a2 = 1; a2 < d2; a2++) {
              if (H.gcd(a2, d2) !== 1) continue;
              const n1 = a1 * (L / d1);
              const n2 = a2 * (L / d2);
              if (n1 !== n2) cands.push([a1, d1, a2, d2, L, n1, n2]);
            }
          }
        }
      }
      const [a1, d1, a2, d2, L, n1, n2] = R.pick(cands);
      const isDiv = n1 % n2 === 0;
      const lines = isDiv
        ? [
            `F(${a1},${d1}) ÷ F(${a2},${d2}) = F([㉠],${L}) ÷ F([㉡],${L})`,
            `= [㉠] ÷ [㉡] = [㉢]`
          ]
        : [
            `F(${a1},${d1}) ÷ F(${a2},${d2}) = F([㉠],${L}) ÷ F([㉡],${L}) = [㉠] ÷ [㉡]`,
            `= F([㉢],[㉣])`
          ];

      const correct = isDiv ? `${n1}, ${n2}, ${n1 / n2}` : `${n1}, ${n2}, ${n1}, ${n2}`;
      const wrongs = isDiv
        ? [
            `${n2}, ${n1}, ${n1 / n2}`,
            `${a1}, ${a2}, ${n1 / n2}`,
            `${n1}, ${n2}, ${n1}`,
            `${n1}, ${n2}, ${n1 - n2}`,
            `${n1 + 1}, ${n2}, ${n1 / n2 + 1}`
          ]
        : [
            `${n2}, ${n1}, ${n2}, ${n1}`,
            `${n1}, ${n2}, ${n2}, ${n1}`,
            `${a1}, ${a2}, ${a1}, ${a2}`,
            `${n1}, ${n2}, ${n1}, ${L}`,
            `${n1}, ${a2}, ${n1}, ${a2}`
          ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const qAsk = isDiv
        ? '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.'
        : '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요. (분수는 약분하지 않고 씁니다.)';
      return {
        question: qAsk,
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines,
            boxed: false,
            align: 'center'
          }
        },
        choices,
        answer,
        solution: `두 분수를 분모의 최소공배수인 $${L}$${H.josa(L, '으로')} 통분하면 $\\frac{${a1}}{${d1}} \\div \\frac{${a2}}{${d2}} = \\frac{${n1}}{${L}} \\div \\frac{${n2}}{${L}} = ${n1} \\div ${n2} = ${mTeX(n1, n2).slice(1, -1)}$이다.`
      };
    }
  });

  // 묶음 17 (48~52번, 3단계)
  T.push({
    id: 'w61714',
    name: '분모가 다른 (진분수)÷(진분수) 계산하기',
    pages: [48, 49, 50, 51, 52],
    level: 3,
    gen(R) {
      const cands = [];
      for (let d1 = 3; d1 <= 16; d1++) {
        for (let d2 = 3; d2 <= 16; d2++) {
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 48) continue;
          for (let a1 = 1; a1 < d1; a1++) {
            if (H.gcd(a1, d1) !== 1) continue;
            for (let a2 = 1; a2 < d2; a2++) {
              if (H.gcd(a2, d2) !== 1) continue;
              cands.push([a1, d1, a2, d2, L]);
            }
          }
        }
      }
      const [a1, d1, a2, d2, L] = R.pick(cands);
      const n1 = a1 * (L / d1);
      const n2 = a2 * (L / d2);
      const rounded = R.pick([true, false]);
      const correct = mTeX(n1, n2);
      const wrongs = fracW(n1, n2);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 분수를 통분하여 계산한 값을 기약분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: [`F(${a1},${d1}) ÷ F(${a2},${d2})`],
            rounded
          }
        },
        choices,
        answer,
        solution: `$\\frac{${a1}}{${d1}} \\div \\frac{${a2}}{${d2}} = \\frac{${n1}}{${L}} \\div \\frac{${n2}}{${L}} = ${n1} \\div ${n2} =$ ${correct.slice(1, -1)}이다.`
      };
    }
  });

  // 묶음 18 (53~54번, 3단계)
  T.push({
    id: 'w61715',
    name: '나눗셈 표에서 분모가 다른 (진분수)÷(진분수) 계산하기',
    pages: [53, 54],
    level: 3,
    gen(R) {
      const cands = [];
      for (let d1 = 4; d1 <= 15; d1++) {
        for (let d2 = 3; d2 <= 12; d2++) {
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 36) continue;
          for (let a1 = 1; a1 < d1; a1++) {
            if (H.gcd(a1, d1) !== 1) continue;
            for (let a2 = 1; a2 < d2; a2++) {
              if (H.gcd(a2, d2) !== 1) continue;
              cands.push([a1, d1, a2, d2, a1 * d2, d1 * a2]);
            }
          }
        }
      }
      const [a1, d1, a2, d2, p1, q1] = R.pick(cands);
      const [b1, e1, b2, e2, p2, q2] = R.pick(cands);
      const ans1 = mTeX(p1, q1);
      const ans2 = mTeX(p2, q2);
      const rev1 = mTeX(q1, p1);
      const rev2 = mTeX(q2, p2);
      const alt1 = mTeX(p1 + q1, q1);
      const alt2 = mTeX(p2 + q2, q2);

      const correct = `${ans1}, ${ans2}`;
      const wrongs = [
        `${rev1}, ${ans2}`,
        `${ans1}, ${rev2}`,
        `${rev1}, ${rev2}`,
        `${alt1}, ${ans2}`,
        `${ans1}, ${alt2}`,
        `${ans2}, ${ans1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 기약분수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracFlowTableE217H',
          input: {
            mode: 'divTable',
            rows: [
              [`F(${a1},${d1})`, `F(${a2},${d2})`, '㉠'],
              [`F(${b1},${e1})`, `F(${b2},${e2})`, '㉡']
            ],
            color: R.pick(['보라', '파랑', '초록', '주황'])
          }
        },
        choices,
        answer,
        solution: `㉠ $\\frac{${a1}}{${d1}} \\div \\frac{${a2}}{${d2}} =$ ${ans1.slice(1, -1)}, ㉡ $\\frac{${b1}}{${e1}} \\div \\frac{${b2}}{${e2}} =$ ${ans2.slice(1, -1)}이다.`
      };
    }
  });

  // 묶음 19 (55번, 3단계)
  T.push({
    id: 'w61716',
    name: '분모가 배수 관계인 (진분수)÷(진분수)의 계산 결과 찾기',
    pages: [55],
    level: 3,
    gen(R) {
      const cands = [];
      for (let d1 = 2; d1 <= 9; d1++) {
        for (let k = 2; k <= 4; k++) {
          const d2 = d1 * k;
          for (let a1 = 1; a1 < d1; a1++) {
            if (H.gcd(a1, d1) !== 1) continue;
            for (let a2 = 1; a2 < d2; a2++) {
              if (H.gcd(a2, d2) !== 1) continue;
              cands.push([a1, d1, a2, d2, a1 * k, a2]);
            }
          }
        }
      }
      const [a1, d1, a2, d2, n1, n2] = R.pick(cands);
      const correct = mTeX(n1, n2);
      const wrongs = fracW(n1, n2);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 나눗셈식의 계산 결과로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: [`F(${a1},${d1}) ÷ F(${a2},${d2})`],
            rounded: true
          }
        },
        choices,
        answer,
        solution: `$\\frac{${a1}}{${d1}} \\div \\frac{${a2}}{${d2}} = \\frac{${n1}}{${d2}} \\div \\frac{${n2}}{${d2}} = ${n1} \\div ${n2} =$ ${correct.slice(1, -1)}이다.`
      };
    }
  });

  // 묶음 20 (56번, 4단계)
  T.push({
    id: 'w61717',
    name: '분모가 다른 (진분수)÷(진분수)를 통분하여 자연수의 나눗셈과 몫 짝 짓기',
    pages: [56],
    level: 4,
    gen(R) {
      const cands = [];
      for (let d2 = 3; d2 <= 9; d2++) {
        for (let k = 2; k <= 3; k++) {
          const d1 = d2 * k;
          for (let a2 = 1; a2 < d2; a2++) {
            const n2 = a2 * k;
            for (let q = 2; n2 * q < d1; q++) {
              const n1 = n2 * q;
              cands.push([n1, d1, a2, d2, n2, q]);
            }
          }
        }
      }
      const [n1, d1, a2, d2, n2, q] = R.pick(cands);
      const correct = `$${n1} \\div ${n2}$, $${q}$`;
      const wrongs = [
        `$${n1} \\div ${a2}$, $${mTeX(n1, a2).slice(1, -1)}$`,
        `$${n2} \\div ${n1}$, $${mTeX(n2, n1).slice(1, -1)}$`,
        `$${n1} \\div ${n2}$, $${q + 1}$`,
        `$${n1} \\div ${d2}$, $${mTeX(n1, d2).slice(1, -1)}$`,
        `$${n1} \\div ${n2}$, $${q - 1 || 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 나눗셈식을 통분하여 나타낸 자연수의 나눗셈식과 그 계산 결과를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: [`F(${n1},${d1}) ÷ F(${a2},${d2})`],
            rounded: true
          }
        },
        choices,
        answer,
        solution: `$\\frac{${n1}}{${d1}} \\div \\frac{${a2}}{${d2}} = \\frac{${n1}}{${d1}} \\div \\frac{${n2}}{${d1}} = ${n1} \\div ${n2} = ${q}$이다.`
      };
    }
  });

  // 묶음 21 (57~58번, 4단계)
  T.push({
    id: 'w61718',
    name: '가장 큰 수를 가장 작은 수로 나눈 몫 구하기',
    pages: [57, 58],
    level: 4,
    gen(R) {
      const pool = [
        [6, 7], [5, 6], [4, 5], [3, 4], [7, 8], [5, 9], [4, 7], [3, 5],
        [3, 8], [2, 5], [2, 7], [1, 4], [1, 5], [1, 6], [1, 8], [1, 9], [1, 10]
      ];
      const picked = R.sample(pool, 4);
      const sorted = picked.slice().sort((x, y) => x[0] * y[1] - y[0] * x[1]);
      const minF = sorted[0];
      const maxF = sorted[3];

      const num = maxF[0] * minF[1];
      const den = maxF[1] * minF[0];
      const L = H.lcm(maxF[1], minF[1]);
      const n1 = maxF[0] * (L / maxF[1]);
      const n2 = minF[0] * (L / minF[1]);

      const lineStr = picked.map(([a, b]) => `F(${a},${b})`).join('     ');
      const correct = mTeX(num, den);
      const wrongs = [
        mTeX(sorted[2][0] * minF[1], sorted[2][1] * minF[0]),
        mTeX(maxF[0] * sorted[1][1], maxF[1] * sorted[1][0]),
        ...fracW(num, den)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '가장 큰 수를 가장 작은 수로 나눈 몫을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [lineStr],
            boxed: true,
            align: 'center'
          }
        },
        choices,
        answer,
        solution: `가장 큰 수는 $\\frac{${maxF[0]}}{${maxF[1]}}$이고 가장 작은 수는 $\\frac{${minF[0]}}{${minF[1]}}$이므로 $\\frac{${maxF[0]}}{${maxF[1]}} \\div \\frac{${minF[0]}}{${minF[1]}} = \\frac{${n1}}{${L}} \\div \\frac{${n2}}{${L}} = ${n1} \\div ${n2} =$ ${correct.slice(1, -1)}이다.`
      };
    }
  });

  // 묶음 22 (59~62번, 4단계)
  T.push({
    id: 'w61719',
    name: '분모가 다른 (진분수)÷(진분수)에서 잘못된 곳을 찾아 바르게 계산하기',
    pages: [59, 60, 61, 62],
    level: 4,
    gen(R) {
      const cands = [];
      for (let d1 = 4; d1 <= 12; d1++) {
        for (let d2 = 3; d2 <= 9; d2++) {
          if (d1 === d2 || H.gcd(d1, d2) !== 1) continue;
          for (let a1 = 2; a1 < d1; a1++) {
            if (H.gcd(a1, d1) !== 1) continue;
            for (let a2 = 2; a2 < a1 && a2 < d2; a2++) {
              if (H.gcd(a2, d2) !== 1) continue;
              cands.push([a1, d1, a2, d2]);
            }
          }
        }
      }
      const [a1, d1, a2, d2] = R.pick(cands);
      const L = d1 * d2;
      const n1 = a1 * d2;
      const n2 = a2 * d1;

      const wWrong = Math.floor(a1 / a2);
      const rWrong = a1 % a2;
      const wrongRhs = rWrong === 0
        ? `${wWrong}`
        : `F(${a1},${a2}) = M(${wWrong},${rWrong},${a2})`;

      const correct = mTeX(n1, n2);
      const wrongs = [
        mTeX(a1, a2),
        ...fracW(n1, n2)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산한 값을 기약분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [`F(${a1},${d1}) ÷ F(${a2},${d2}) = ${a1} ÷ ${a2} = ${wrongRhs}`],
            boxed: true,
            align: 'center'
          }
        },
        choices,
        answer,
        solution: `분모가 다르므로 통분하여 계산하면 $\\frac{${a1}}{${d1}} \\div \\frac{${a2}}{${d2}} = \\frac{${n1}}{${L}} \\div \\frac{${n2}}{${L}} = ${n1} \\div ${n2} =$ ${correct.slice(1, -1)}이다.`
      };
    }
  });

  return {
    unit: 'w617',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w617',e)}}
