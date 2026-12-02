// ---- e504a
if(!CALLS['e504a']){CALLS['e504a']=1;try{
REGISTER((function (H) {
  const T = [];

  function texM(w, n, d) {
    const g = H.gcd(n, d);
    n /= g; d /= g;
    w += Math.floor(n / d);
    n %= d;
    if (n === 0) return String(w);
    return (w > 0 ? String(w) : '') + '\\frac{' + n + '}{' + d + '}';
  }

  function tokM(w, n, d) {
    const g = H.gcd(n, d);
    n /= g; d /= g;
    w += Math.floor(n / d);
    n %= d;
    if (n === 0) return String(w);
    return w > 0 ? 'M(' + w + ',' + n + ',' + d + ')' : 'F(' + n + ',' + d + ')';
  }

  // 1. p1: 받아올림이 없는 (진분수)+(진분수) 통분 과정 빈칸 채우기
  T.push({
    id: 'e504a01',
    name: '받아올림이 없는 (진분수)+(진분수) - 통분하여 계산하기',
    pages: [1],
    level: 1,
    gen(R) {
      const pool = [];
      const dens = [3, 4, 5, 6, 7, 8, 9, 10, 12];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2 || d1 % d2 === 0 || d2 % d1 === 0) continue;
          const L = H.lcm(d1, d2);
          if (L > 45) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const sum = n1 * m1 + n2 * m2;
              if (sum < L && H.gcd(sum, L) === 1) {
                pool.push([n1, d1, n2, d2, L, m1, m2, n1 * m1, n2 * m2, sum]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, m1, m2, a1, a2, sum] = R.pick(pool);
      const variant = R.int(0, 1);
      let line1, line2, ans, wList, sol;

      if (variant === 0) {
        line1 = `F(${n1},${d1}) + F(${n2},${d2}) = F(${n1}×[㉠],${d1}×${m1}) + F(${n2}×[㉡],${d2}×${m2})`;
        line2 = `= F(${a1},${L}) + F(${a2},${L}) = F([㉢],${L})`;
        ans = `$${m1}$, $${m2}$, $${sum}$`;
        wList = [
          `$${m2}$, $${m1}$, $${sum}$`,
          `$${m1}$, $${m2}$, $${n1 + n2}$`,
          `$${d2}$, $${d1}$, $${sum}$`,
          `$${m1}$, $${m2}$, $${sum + 1}$`,
          `$${m1 + 1}$, $${m2}$, $${sum + d1}$`
        ];
        sol = `두 분모를 $${L}$${H.josa(L, '으로')} 통분하면 ㉠은 $${m1}$, ㉡은 $${m2}$이고, 분자끼리 더하면 ㉢은 $${a1}+${a2}=${sum}$이다.`;
      } else {
        line1 = `F(${n1},${d1}) + F(${n2},${d2}) = F(${n1}×${m1},${d1}×${m1}) + F(${n2}×${m2},${d2}×${m2})`;
        line2 = `= F([㉠],${L}) + F([㉡],${L}) = F([㉢],${L})`;
        ans = `$${a1}$, $${a2}$, $${sum}$`;
        wList = [
          `$${a2}$, $${a1}$, $${sum}$`,
          `$${n1}$, $${n2}$, $${n1 + n2}$`,
          `$${a1}$, $${a2}$, $${sum + 1}$`,
          `$${a1 + m1}$, $${a2}$, $${sum + m1}$`,
          `$${a1}$, $${a2 + m2}$, $${sum + m2}$`
        ];
        sol = `통분한 분자는 ㉠이 $${n1}\\times${m1}=${a1}$, ㉡이 $${n2}\\times${m2}=${a2}$이고, ㉢은 $${a1}+${a2}=${sum}$이다.`;
      }

      const figure = {
        tool: 'drawFracBoxE169H',
        input: { mode: 'box', boxed: true, lines: [line1, line2] }
      };
      const question = '그림의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const { choices, answer } = H.choices(R, ans, wList);
      return { question, figure, choices, answer, solution: sol };
    }
  });

  // 2. p2: 받아올림이 없는 (진분수)+(진분수) 계산하기
  T.push({
    id: 'e504a02',
    name: '받아올림이 없는 (진분수)+(진분수) 계산하기',
    pages: [2],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 56) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const sum = n1 * m1 + n2 * m2;
              if (sum < L) {
                pool.push([n1, d1, n2, d2, L, n1 * m1, n2 * m2, sum]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, a1, a2, sum] = R.pick(pool);
      const g = H.gcd(sum, L);
      const rn = sum / g, rd = L / g;
      const ans = `$\\frac{${rn}}{${rd}}$`;
      const wrongs = [
        `$\\frac{${n1 + n2}}{${d1 + d2}}$`,
        `$\\frac{${n1 + n2}}{${L}}$`,
        `$\\frac{${rn + 1 < rd ? rn + 1 : rn - 1}}{${rd}}$`,
        `$\\frac{${Math.abs(a1 - a2) || 1}}{${L}}$`,
        `$\\frac{${sum + 1}}{${L}}$`,
        `$\\frac{${rn}}{${rd + 2}}$`
      ];
      const figure = {
        tool: 'drawFracBoxE171H',
        input: { mode: 'box', boxed: true, rounded: true, lines: [`F(${n1},${d1}) + F(${n2},${d2})`] }
      };
      const question = '다음을 계산한 값을 고르세요.';
      const redStr = g > 1 ? `=$\\frac{${rn}}{${rd}}$` : '';
      const solution = `$\\frac{${n1}}{${d1}}+\\frac{${n2}}{${d2}}=\\frac{${a1}}{${L}}+\\frac{${a2}}{${L}}=\\frac{${sum}}{${L}}$${redStr}이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 3. p3: 받아올림이 있는 (진분수)+(진분수) 통분 과정 빈칸 채우기
  T.push({
    id: 'e504a03',
    name: '받아올림이 있는 (진분수)+(진분수) - 통분하여 계산하기',
    pages: [3],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 30) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const sum = n1 * m1 + n2 * m2;
              if (sum > L && sum < 2 * L && H.gcd(sum, L) === 1) {
                pool.push([n1, d1, n2, d2, L, n1 * m1, n2 * m2, sum, sum - L]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, a1, a2, sum, rem] = R.pick(pool);
      const line = `F(${n1},${d1}) + F(${n2},${d2}) = F([㉠],${L}) + F([㉡],${L}) = F([㉢],${L}) = M(1,[㉣],${L})`;
      const figure = {
        tool: 'drawFracBoxE169H',
        input: { mode: 'box', boxed: true, lines: [line] }
      };
      const ans = `$${a1}$, $${a2}$, $${sum}$, $${rem}$`;
      const wrongs = [
        `$${a2}$, $${a1}$, $${sum}$, $${rem}$`,
        `$${a1}$, $${a2}$, $${sum}$, $${sum}$`,
        `$${n1}$, $${n2}$, $${n1 + n2}$, $${rem}$`,
        `$${a1}$, $${a2}$, $${sum + 1}$, $${rem + 1}$`,
        `$${a1}$, $${a2}$, $${sum}$, $${L - rem}$`
      ];
      const question = '그림의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = `분모를 $${L}$${H.josa(L, '으로')} 통분하면 $\\frac{${a1}}{${L}}+\\frac{${a2}}{${L}}=\\frac{${sum}}{${L}}=1\\frac{${rem}}{${L}}$이므로 ㉠은 $${a1}$, ㉡은 $${a2}$, ㉢은 $${sum}$, ㉣은 $${rem}$이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 4. p4: 받아올림이 있는 (진분수)+(진분수) 계산하기
  T.push({
    id: 'e504a04',
    name: '받아올림이 있는 (진분수)+(진분수) 계산하기',
    pages: [4],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 18, 20];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 60) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const sum = n1 * m1 + n2 * m2;
              if (sum > L && sum < 2 * L) {
                pool.push([n1, d1, n2, d2, L, n1 * m1, n2 * m2, sum]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, a1, a2, sum] = R.pick(pool);
      const rem = sum - L;
      const g = H.gcd(rem, L);
      const rn = rem / g, rd = L / g;
      const ans = `$1\\frac{${rn}}{${rd}}$`;
      const wrongs = [
        `$\\frac{${rn}}{${rd}}$`,
        `$1\\frac{${rn + 1 < rd ? rn + 1 : rn - 1}}{${rd}}$`,
        `$1\\frac{${n1 + n2}}{${L}}$`,
        `$2\\frac{${rn}}{${rd}}$`,
        `$1\\frac{${rd - rn}}{${rd}}$`
      ];
      const figure = {
        tool: 'drawFracBoxE171H',
        input: { mode: 'box', boxed: true, rounded: true, lines: [`F(${n1},${d1}) + F(${n2},${d2})`] }
      };
      const question = '다음을 계산한 값을 고르세요.';
      const solution = `$\\frac{${n1}}{${d1}}+\\frac{${n2}}{${d2}}=\\frac{${a1}}{${L}}+\\frac{${a2}}{${L}}=\\frac{${sum}}{${L}}=1\\frac{${rn}}{${rd}}$이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 5. p5: 받아올림이 있는 (대분수)+(대분수) 계산 과정 빈칸 채우기
  T.push({
    id: 'e504a05',
    name: '받아올림이 있는 (대분수)+(대분수) - 계산 과정 알기',
    pages: [5],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [2, 3, 4, 5, 6, 8, 9, 10, 12];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 36) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const sum = n1 * m1 + n2 * m2;
              if (sum > L && sum < 2 * L && H.gcd(sum - L, L) === 1) {
                pool.push([n1, d1, n2, d2, L, n1 * m1, n2 * m2, sum, sum - L]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, a1, a2, sum, rem] = R.pick(pool);
      const w1 = R.int(1, 4), w2 = R.int(1, 5);
      const wSum = w1 + w2;
      const lines = [
        `M(${w1},${n1},${d1}) + M(${w2},${n2},${d2}) = M(${w1},[㉠],${L}) + M(${w2},[㉡],${L})`,
        `= (${w1} + ${w2}) + ( F(${a1},${L}) + F(${a2},${L}) )`,
        `= ${wSum} + F([㉢],${L}) = ${wSum} + M(1,${rem},${L}) = M([㉣],${rem},${L})`
      ];
      const figure = {
        tool: 'drawFracBoxE169H',
        input: { mode: 'box', boxed: true, lines }
      };
      const ans = `$${a1}$, $${a2}$, $${sum}$, $${wSum + 1}$`;
      const wrongs = [
        `$${a2}$, $${a1}$, $${sum}$, $${wSum + 1}$`,
        `$${a1}$, $${a2}$, $${sum}$, $${wSum}$`,
        `$${a1}$, $${a2}$, $${rem}$, $${wSum + 1}$`,
        `$${n1}$, $${n2}$, $${n1 + n2}$, $${wSum + 1}$`,
        `$${a1}$, $${a2}$, $${sum + 1}$, $${wSum + 2}$`
      ];
      const question = '그림의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = `분모를 $${L}$${H.josa(L, '으로')} 통분하면 ㉠은 $${a1}$, ㉡은 $${a2}$이고, 분자끼리 더하면 ㉢은 $${sum}$이다. 자연수끼리 더한 값에 받아올림한 $1$을 더하면 ㉣은 $${wSum}+1=${wSum + 1}$이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 6. p6, 7: 받아올림이 있는 (대분수)+(대분수) 계산하기
  T.push({
    id: 'e504a06',
    name: '받아올림이 있는 (대분수)+(대분수) 계산하기',
    pages: [6, 7],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 18, 20];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 45) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const sum = n1 * m1 + n2 * m2;
              if (sum > L && sum < 2 * L) {
                pool.push([n1, d1, n2, d2, L, n1 * m1, n2 * m2, sum]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, a1, a2, sum] = R.pick(pool);
      const w1 = R.int(1, 6), w2 = R.int(1, 5);
      const rem = sum - L;
      const g = H.gcd(rem, L);
      const rn = rem / g, rd = L / g;
      const fw = w1 + w2 + 1;
      const ans = `$${fw}\\frac{${rn}}{${rd}}$`;
      const wrongs = [
        `$${w1 + w2}\\frac{${rn}}{${rd}}$`,
        `$${fw}\\frac{${rn + 1 < rd ? rn + 1 : rn - 1}}{${rd}}$`,
        `$${fw + 1}\\frac{${rn}}{${rd}}$`,
        `$${fw}\\frac{${rd - rn}}{${rd}}$`,
        `$${w1 + w2}\\frac{${n1 + n2}}{${L}}$`
      ];
      const figure = {
        tool: 'drawFracBoxE171H',
        input: { mode: 'box', boxed: true, rounded: true, lines: [`M(${w1},${n1},${d1}) + M(${w2},${n2},${d2})`] }
      };
      const question = '다음을 계산한 값을 고르세요.';
      const solution = `$${w1}\\frac{${n1}}{${d1}}+${w2}\\frac{${n2}}{${d2}}=${w1}\\frac{${a1}}{${L}}+${w2}\\frac{${a2}}{${L}}=${w1 + w2}+\\frac{${sum}}{${L}}=${fw}\\frac{${rn}}{${rd}}$이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 7. p8: 받아올림이 있는 (대분수)+(대분수) - 화살표 연산
  T.push({
    id: 'e504a07',
    name: '받아올림이 있는 (대분수)+(대분수) - 화살표 연산',
    pages: [8],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 22];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 36) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const sum = n1 * m1 + n2 * m2;
              if (sum > L && sum < 2 * L) {
                pool.push([n1, d1, n2, d2, L, n1 * m1, n2 * m2, sum]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, a1, a2, sum] = R.pick(pool);
      const w1 = R.int(1, 3), w2 = R.int(1, 2);
      const rem = sum - L;
      const g = H.gcd(rem, L);
      const rn = rem / g, rd = L / g;
      const fw = w1 + w2 + 1;
      const color = R.pick(['노랑', '파랑', '초록', '분홍', '보라']);

      const figure = {
        tool: 'drawFracDiagramE169H',
        input: {
          mode: 'flow',
          start: `M(${w1},${n1},${d1})`,
          op: `+ M(${w2},${n2},${d2})`,
          out: '[㉠]',
          color
        }
      };
      const ans = `$${fw}\\frac{${rn}}{${rd}}$`;
      const wrongs = [
        `$${w1 + w2}\\frac{${rn}}{${rd}}$`,
        `$${fw}\\frac{${rn + 1 < rd ? rn + 1 : rn - 1}}{${rd}}$`,
        `$${fw + 1}\\frac{${rn}}{${rd}}$`,
        `$${fw}\\frac{${rd - rn}}{${rd}}$`,
        `$${w1 + w2}\\frac{${a1 + a2 - L + 1}}{${L}}$`
      ];
      const question = '그림의 ㉠에 알맞은 수를 고르세요.';
      const solution = `$${w1}\\frac{${n1}}{${d1}}+${w2}\\frac{${n2}}{${d2}}=${w1}\\frac{${a1}}{${L}}+${w2}\\frac{${a2}}{${L}}=${w1 + w2}+1\\frac{${rem}}{${L}}=${fw}\\frac{${rn}}{${rd}}$이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 8. p9: 받아내림이 없는 (진분수)-(진분수) 통분 과정 빈칸 채우기
  T.push({
    id: 'e504a08',
    name: '받아내림이 없는 (진분수)−(진분수) - 통분하여 계산하기',
    pages: [9],
    level: 1,
    gen(R) {
      const pool = [];
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2 || d1 % d2 === 0 || d2 % d1 === 0) continue;
          const L = H.lcm(d1, d2);
          if (L > 36) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const diff = n1 * m1 - n2 * m2;
              if (diff > 0 && H.gcd(diff, L) === 1) {
                pool.push([n1, d1, n2, d2, L, m1, m2, n1 * m1, n2 * m2, diff]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, m1, m2, a1, a2, diff] = R.pick(pool);
      const variant = R.int(0, 1);
      let line1, line2, ans, wList, sol;

      if (variant === 0) {
        line1 = `F(${n1},${d1}) - F(${n2},${d2}) = F(${n1}×[㉠],${d1}×${m1}) - F(${n2}×[㉡],${d2}×${m2})`;
        line2 = `= F(${a1},${L}) - F(${a2},${L}) = F([㉢],${L})`;
        ans = `$${m1}$, $${m2}$, $${diff}$`;
        wList = [
          `$${m2}$, $${m1}$, $${diff}$`,
          `$${m1}$, $${m2}$, $${a1 + a2}$`,
          `$${d2}$, $${d1}$, $${diff}$`,
          `$${m1}$, $${m2}$, $${diff + 1}$`,
          `$${m1 + 1}$, $${m2}$, $${diff + 2}$`
        ];
        sol = `두 분모를 $${L}$${H.josa(L, '으로')} 통분하면 ㉠은 $${m1}$, ㉡은 $${m2}$이고, 분자끼리 빼면 ㉢은 $${a1}-${a2}=${diff}$이다.`;
      } else {
        line1 = `F(${n1},${d1}) - F(${n2},${d2}) = F(${n1}×${m1},${d1}×${m1}) - F(${n2}×${m2},${d2}×${m2})`;
        line2 = `= F([㉠],${L}) - F([㉡],${L}) = F([㉢],${L})`;
        ans = `$${a1}$, $${a2}$, $${diff}$`;
        wList = [
          `$${a2}$, $${a1}$, $${diff}$`,
          `$${a1}$, $${a2}$, $${a1 + a2}$`,
          `$${n1}$, $${n2}$, $${Math.abs(n1 - n2) || 1}$`,
          `$${a1}$, $${a2}$, $${diff + 1}$`,
          `$${a1 + m1}$, $${a2}$, $${diff + m1}$`
        ];
        sol = `통분한 분자는 ㉠이 $${n1}\\times${m1}=${a1}$, ㉡이 $${n2}\\times${m2}=${a2}$이고, ㉢은 $${a1}-${a2}=${diff}$이다.`;
      }

      const figure = {
        tool: 'drawFracBoxE169H',
        input: { mode: 'box', boxed: true, lines: [line1, line2] }
      };
      const question = '그림의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const { choices, answer } = H.choices(R, ans, wList);
      return { question, figure, choices, answer, solution: sol };
    }
  });

  // 9. p10, 11: 받아내림이 없는 (진분수)-(진분수) 계산하기
  T.push({
    id: 'e504a09',
    name: '받아내림이 없는 (진분수)−(진분수) 계산하기',
    pages: [10, 11],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 48) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const diff = n1 * m1 - n2 * m2;
              if (diff > 0) {
                pool.push([n1, d1, n2, d2, L, n1 * m1, n2 * m2, diff]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, a1, a2, diff] = R.pick(pool);
      const g = H.gcd(diff, L);
      const rn = diff / g, rd = L / g;
      const ans = `$\\frac{${rn}}{${rd}}$`;
      const wrongs = [
        `$\\frac{${rn + 1 < rd ? rn + 1 : rn - 1 || 1}}{${rd}}$`,
        `$\\frac{${Math.abs(n1 - n2) || 1}}{${Math.abs(d1 - d2) || L}}$`,
        `$\\frac{${a1 + a2}}{${L}}$`,
        `$\\frac{${diff + 2}}{${L}}$`,
        `$\\frac{${rn}}{${rd + 2}}$`,
        `$\\frac{${rn}}{${rd + 1}}$`,
        `$\\frac{${rn}}{${rd + 3}}$`,
        `$\\frac{${rn}}{${rd + 4}}$`,
        `$\\frac{${rn}}{${rd + 5}}$`
      ];
      const figure = {
        tool: 'drawFracBoxE171H',
        input: { mode: 'box', boxed: true, rounded: true, lines: [`F(${n1},${d1}) - F(${n2},${d2})`] }
      };
      const question = '다음을 계산한 값을 고르세요.';
      const redStr = g > 1 ? `=$\\frac{${rn}}{${rd}}$` : '';
      const solution = `$\\frac{${n1}}{${d1}}-\\frac{${n2}}{${d2}}=\\frac{${a1}}{${L}}-\\frac{${a2}}{${L}}=\\frac{${diff}}{${L}}$${redStr}이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 10. p12: 받아내림이 없는 (진분수)-(진분수) - 화살표 연산
  T.push({
    id: 'e504a10',
    name: '받아내림이 없는 (진분수)−(진분수) - 화살표 연산',
    pages: [12],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 15, 21];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 60) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const diff = n1 * m1 - n2 * m2;
              if (diff > 0) {
                pool.push([n1, d1, n2, d2, L, n1 * m1, n2 * m2, diff]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, a1, a2, diff] = R.pick(pool);
      const g = H.gcd(diff, L);
      const rn = diff / g, rd = L / g;
      const color = R.pick(['노랑', '파랑', '초록', '분홍', '보라']);

      const figure = {
        tool: 'drawFracDiagramE169H',
        input: {
          mode: 'flow',
          start: `F(${n1},${d1})`,
          op: `- F(${n2},${d2})`,
          out: '[㉠]',
          color
        }
      };
      const ans = `$\\frac{${rn}}{${rd}}$`;
      const wrongs = [
        `$\\frac{${rn + 1 < rd ? rn + 1 : rn - 1 || 1}}{${rd}}$`,
        `$\\frac{${a1 + a2}}{${L}}$`,
        `$\\frac{${Math.abs(n1 - n2) || 1}}{${L}}$`,
        `$\\frac{${diff + 1}}{${L}}$`,
        `$\\frac{${rn}}{${rd + 2}}$`,
        `$\\frac{${rn}}{${rd + 1}}$`,
        `$\\frac{${rn}}{${rd + 3}}$`,
        `$\\frac{${rn}}{${rd + 4}}$`,
        `$\\frac{${rn}}{${rd + 5}}$`
      ];
      const question = '그림의 ㉠에 알맞은 수를 고르세요.';
      const redStr = g > 1 ? `=$\\frac{${rn}}{${rd}}$` : '';
      const solution = `$\\frac{${n1}}{${d1}}-\\frac{${n2}}{${d2}}=\\frac{${a1}}{${L}}-\\frac{${a2}}{${L}}=\\frac{${diff}}{${L}}$${redStr}이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 11. p13(1,3,5): 받아내림이 없는 (대분수)-(대분수) - 자연수는 자연수끼리, 분수는 분수끼리 빼기
  T.push({
    id: 'e504a11',
    name: '받아내림이 없는 (대분수)−(대분수) - 자연수와 진분수끼리 빼기',
    pages: [13],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [3, 4, 5, 6, 7, 8, 9, 12, 18];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 36) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const diff = n1 * m1 - n2 * m2;
              if (diff > 0 && H.gcd(diff, L) === 1) {
                pool.push([n1, d1, n2, d2, L, n1 * m1, n2 * m2, diff]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, a1, a2, diff] = R.pick(pool);
      const w2 = R.int(1, 3), w1 = w2 + R.int(1, 4);
      const wDiff = w1 - w2;
      const lines = [
        `M(${w1},${n1},${d1}) - M(${w2},${n2},${d2}) = (${w1} - ${w2}) + ( F([㉠],${L}) - F([㉡],${L}) )`,
        `= [㉢] + F([㉣],${L}) = M(${wDiff},${diff},${L})`
      ];
      const figure = {
        tool: 'drawFracBoxE169H',
        input: { mode: 'box', boxed: true, lines }
      };
      const ans = `$${a1}$, $${a2}$, $${wDiff}$, $${diff}$`;
      const wrongs = [
        `$${a2}$, $${a1}$, $${wDiff}$, $${diff}$`,
        `$${a1}$, $${a2}$, $${w1 + w2}$, $${diff}$`,
        `$${a1}$, $${a2}$, $${wDiff}$, $${a1 + a2}$`,
        `$${n1}$, $${n2}$, $${wDiff}$, $${diff}$`,
        `$${a1}$, $${a2}$, $${wDiff + 1}$, $${diff + 1}$`
      ];
      const question = '그림의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = `분모를 $${L}$${H.josa(L, '으로')} 통분하면 ㉠은 $${a1}$, ㉡은 $${a2}$이다. 자연수끼리 빼면 ㉢은 $${w1}-${w2}=${wDiff}$이고, 분자끼리 빼면 ㉣은 $${a1}-${a2}=${diff}$이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 12. p13(2,4,6): 받아내림이 없는 (대분수)-(대분수) - 가분수로 나타내어 빼기
  T.push({
    id: 'e504a12',
    name: '받아내림이 없는 (대분수)−(대분수) - 가분수로 나타내어 빼기',
    pages: [13],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [3, 4, 5, 6, 7, 9];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 28) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const diff = n1 * m1 - n2 * m2;
              if (diff > 0 && H.gcd(diff, L) === 1) {
                pool.push([n1, d1, n2, d2, L, m1, m2, diff]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, m1, m2, diff] = R.pick(pool);
      const w2 = R.int(1, 2), w1 = w2 + R.int(1, 3);
      const imp1 = w1 * d1 + n1, imp2 = w2 * d2 + n2;
      const t1 = imp1 * m1, t2 = imp2 * m2;
      const tDiff = t1 - t2;
      const wDiff = w1 - w2;

      const lines = [
        `M(${w1},${n1},${d1}) - M(${w2},${n2},${d2}) = F([㉠],${d1}) - F([㉡],${d2})`,
        `= F(${t1},${L}) - F(${t2},${L}) = F([㉢],${L}) = M(${wDiff},[㉣],${L})`
      ];
      const figure = {
        tool: 'drawFracBoxE169H',
        input: { mode: 'box', boxed: true, lines }
      };
      const ans = `$${imp1}$, $${imp2}$, $${tDiff}$, $${diff}$`;
      const wrongs = [
        `$${imp2}$, $${imp1}$, $${tDiff}$, $${diff}$`,
        `$${imp1}$, $${imp2}$, $${t1 + t2}$, $${diff}$`,
        `$${imp1}$, $${imp2}$, $${tDiff}$, $${tDiff}$`,
        `$${w1 + n1}$, $${w2 + n2}$, $${tDiff}$, $${diff}$`,
        `$${imp1}$, $${imp2}$, $${tDiff + L}$, $${diff + 1}$`
      ];
      const question = '그림의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = `대분수를 가분수로 나타내면 ㉠은 $${imp1}$, ㉡은 $${imp2}$이고, 통분하여 빼면 ㉢은 $${t1}-${t2}=${tDiff}$이다. 이를 대분수로 고치면 $${wDiff}\\frac{${diff}}{${L}}$이므로 ㉣은 $${diff}$이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  // 13. p14: 받아내림이 없는 (대분수)-(대분수) 계산하기
  T.push({
    id: 'e504a13',
    name: '받아내림이 없는 (대분수)−(대분수) 계산하기',
    pages: [14],
    level: 2,
    gen(R) {
      const pool = [];
      const dens = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18];
      for (let i = 0; i < dens.length; i++) {
        for (let j = 0; j < dens.length; j++) {
          const d1 = dens[i], d2 = dens[j];
          if (d1 === d2) continue;
          const L = H.lcm(d1, d2);
          if (L > 72) continue;
          const m1 = L / d1, m2 = L / d2;
          for (let n1 = 1; n1 < d1; n1++) {
            if (H.gcd(n1, d1) > 1) continue;
            for (let n2 = 1; n2 < d2; n2++) {
              if (H.gcd(n2, d2) > 1) continue;
              const diff = n1 * m1 - n2 * m2;
              if (diff > 0) {
                pool.push([n1, d1, n2, d2, L, n1 * m1, n2 * m2, diff]);
              }
            }
          }
        }
      }
      const [n1, d1, n2, d2, L, a1, a2, diff] = R.pick(pool);
      const w2 = R.int(1, 4), w1 = w2 + R.int(1, 5);
      const wDiff = w1 - w2;
      const g = H.gcd(diff, L);
      const rn = diff / g, rd = L / g;
      const ans = `$${wDiff}\\frac{${rn}}{${rd}}$`;
      const wrongs = [
        `$${wDiff + 1}\\frac{${rn}}{${rd}}$`,
        `$${wDiff}\\frac{${rn + 1 < rd ? rn + 1 : rn - 1 || 1}}{${rd}}$`,
        `$${w1 + w2}\\frac{${rn}}{${rd}}$`,
        `$${wDiff}\\frac{${rn}}{${rd + 1}}$`,
        `$${wDiff > 1 ? wDiff - 1 : wDiff + 2}\\frac{${rn}}{${rd}}$`
      ];
      const figure = {
        tool: 'drawFracBoxE171H',
        input: { mode: 'box', boxed: true, rounded: true, lines: [`M(${w1},${n1},${d1}) - M(${w2},${n2},${d2})`] }
      };
      const question = '다음을 계산한 값을 고르세요.';
      const solution = `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=${w1}\\frac{${a1}}{${L}}-${w2}\\frac{${a2}}{${L}}=(${w1}-${w2})+\\frac{${diff}}{${L}}=${wDiff}\\frac{${rn}}{${rd}}$이다.`;
      const { choices, answer } = H.choices(R, ans, wrongs);
      return { question, figure, choices, answer, solution };
    }
  });

  return {
    unit: 'e504a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e504a',e)}}
