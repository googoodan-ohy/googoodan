// ---- e502a
if(!CALLS['e502a']){CALLS['e502a']=1;try{
REGISTER((function (H) {
  const T = [];

  function flatFactors(n) {
    const r = [];
    let x = n;
    for (let p = 2; x > 1; p++) {
      while (x % p === 0) {
        r.push(p);
        x /= p;
      }
    }
    return r;
  }

  function primeSteps(a, b) {
    let x = a, y = b;
    const steps = [];
    for (let p = 2; p <= Math.min(x, y); p++) {
      while (x % p === 0 && y % p === 0) {
        steps.push({ d: p, nums: [x, y] });
        x /= p;
        y /= p;
      }
    }
    return { steps, bottom: [x, y] };
  }

  // 1. Page 1: 나눗셈식을 이용하여 약수 구하기
  T.push({
    id: 'e502a01',
    name: '나눗셈식을 이용하여 약수 구하기',
    pages: [1],
    level: 1,
    gen(R) {
      const nums = [
        4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 25, 26, 27, 28, 32, 33, 35, 38, 39, 44, 45, 50
      ];
      const n = R.pick(nums);
      const divs = H.divisors(n);
      const k = divs.length;
      const idx = R.sample(
        Array.from({ length: k }, (_, i) => i),
        3
      ).sort((a, b) => a - b);
      const sym = ['[㉠]', '[㉡]', '[㉢]'];
      const map = {};
      idx.forEach((v, i) => {
        map[v] = sym[i];
      });

      const eqs = divs.map((d, i) => `${n} ÷ ${map[i] || d} = ${n / d}`);
      const lines = [];
      for (let i = 0; i < eqs.length; i += 2) {
        lines.push(eqs.slice(i, i + 2).join('     '));
      }
      const divList = divs.map((d, i) => map[i] || d).join(', ');

      const a = divs[idx[0]],
        b = divs[idx[1]],
        c = divs[idx[2]];
      const correct = `$${a}$, $${b}$, $${c}$`;
      const wrongs = [
        `$${a}$, $${b}$, $${c + 1}$`,
        `$${a + 1}$, $${b}$, $${c}$`,
        `$${a}$, $${b + 1}$, $${c}$`,
        `$${b}$, $${a}$, $${c}$`,
        `$${a}$, $${c}$, $${b}$`,
        `$${Math.max(1, a - 1)}$, $${b}$, $${c + 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${n}$의 약수를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE159H',
          input: {
            mode: 'box',
            boxed: true,
            lines,
            below: [`⇨ ${n}의 약수: ${divList}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n}$을 나누어떨어지게 하는 수는 $${divs.join(', ')}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  // 2. Pages 2, 3: 어떤 수의 약수 모두 구하기
  T.push({
    id: 'e502a02',
    name: '어떤 수의 약수 모두 구하기',
    pages: [2, 3],
    level: 1,
    gen(R) {
      const nums = [
        10, 12, 14, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 35, 36, 38, 39, 40, 42, 44, 45, 48, 50, 51, 52, 54, 56, 60, 63, 64, 68, 72, 75, 81
      ];
      const n = R.pick(nums);
      const color = R.pick(['노랑', '파랑', '초록', '분홍', '보라', '주황']);
      const divs = H.divisors(n);
      const fmt = (arr) => arr.map((x) => `$${x}$`).join(', ');
      const correct = fmt(divs);

      const nonDivs = [];
      for (let i = 2; i < n; i++) {
        if (n % i !== 0) nonDivs.push(i);
      }

      const wrongs = [];
      if (divs.length > 2) {
        wrongs.push(fmt(divs.filter((_, i) => i !== 1)));
        wrongs.push(fmt(divs.filter((_, i) => i !== divs.length - 2)));
      }
      if (nonDivs.length > 0) {
        const nd1 = nonDivs[0];
        const nd2 = nonDivs[Math.min(1, nonDivs.length - 1)];
        const nd3 = nonDivs[Math.floor(nonDivs.length / 2)];
        wrongs.push(fmt([...divs, nd1].sort((a, b) => a - b)));
        if (nd2 !== nd1) wrongs.push(fmt([...divs, nd2].sort((a, b) => a - b)));
        if (divs.length > 2) {
          const rep1 = divs.slice();
          rep1[1] = nd1;
          wrongs.push(fmt(Array.from(new Set(rep1)).sort((a, b) => a - b)));
          const rep2 = divs.slice();
          rep2[rep2.length - 2] = nd3;
          wrongs.push(fmt(Array.from(new Set(rep2)).sort((a, b) => a - b)));
        }
      }
      wrongs.push(fmt(divs.slice(0, -1)));
      wrongs.push(fmt(divs.slice(1)));

      const ch = H.choices(R, correct, wrongs);
      return {
        question: `풍선에 적힌 수의 약수를 모두 구한 것을 고르세요.`,
        figure: {
          tool: 'drawRectBalloonE159H',
          input: { mode: 'balloon', num: n, color }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n}$을 나누어떨어지게 하는 수를 모두 찾으면 $${divs.join(', ')}$이다.`
      };
    }
  });

  // 3. Page 4: 왼쪽 수가 오른쪽 수의 약수가 되는 것 찾기
  T.push({
    id: 'e502a03',
    name: '왼쪽 수가 오른쪽 수의 약수인 것 찾기',
    pages: [4],
    level: 2,
    gen(R) {
      const truePairs = [
        [3, 21], [8, 64], [6, 48], [3, 27], [5, 20], [9, 108], [1, 30], [14, 98],
        [11, 121], [12, 48], [13, 39], [4, 32], [8, 56], [7, 49], [15, 45], [5, 105],
        [4, 28], [6, 54], [7, 63], [8, 72], [9, 81], [12, 60], [15, 75], [16, 48]
      ];
      const falsePairs = [
        [5, 33], [7, 45], [2, 15], [10, 55], [8, 14], [4, 38], [12, 32], [7, 51],
        [21, 43], [7, 60], [8, 54], [12, 88], [9, 50], [14, 76], [6, 82], [9, 98],
        [3, 25], [4, 30], [6, 40], [7, 50], [8, 60], [11, 45], [13, 50], [15, 65]
      ];
      const tPick = R.sample(truePairs, 2);
      const fPick = R.sample(falsePairs, 2);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const combined = R.shuffle([
        { p: tPick[0], ok: true },
        { p: tPick[1], ok: true },
        { p: fPick[0], ok: false },
        { p: fPick[1], ok: false }
      ]);

      const items = combined.map((x, i) => ({
        left: `${labels[i]} ${x.p[0]}`,
        right: `${x.p[1]}`
      }));
      const ansIdx = [];
      combined.forEach((x, i) => {
        if (x.ok) ansIdx.push(labels[i]);
      });
      const correct = ansIdx.join(', ');

      const allPairs = [
        '㉠, ㉡', '㉠, ㉢', '㉠, ㉣', '㉡, ㉢', '㉡, ㉣', '㉢, ㉣'
      ];
      const wrongs = allPairs.filter((s) => s !== correct);
      const ch = H.choices(R, correct, wrongs);
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '보라']);

      const okExp = combined
        .map((x, i) => (x.ok ? `${labels[i]} $${x.p[1]} \\div ${x.p[0]} = ${x.p[1] / x.p[0]}$` : null))
        .filter(Boolean)
        .join(', ');

      return {
        question: `왼쪽 수가 오른쪽 수의 약수가 되는 것을 모두 찾아 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE159H',
          input: { mode: 'pairs', items, color }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${okExp}이므로 나누어떨어지는 것은 ${correct}이다.`
      };
    }
  });

  // 4. Page 5: 곱셈식을 이용하여 배수 구하기
  T.push({
    id: 'e502a04',
    name: '곱셈식을 이용하여 배수 구하기',
    pages: [5],
    level: 1,
    gen(R) {
      const nums = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25];
      const n = R.pick(nums);
      const hidePair = R.pick([
        [1, 3],
        [2, 3],
        [1, 4],
        [2, 4],
        [3, 4]
      ]);
      const h1 = hidePair[0], h2 = hidePair[1];

      const lines = [1, 2, 3, 4].map((k) => {
        const res = k === h1 ? '[㉠]' : k === h2 ? '[㉡]' : n * k;
        return `${n}${H.josa(n, '을를')} ${k}배 한 수 ⇨ ${n} × ${k} = ${res}`;
      });
      const seq = [1, 2, 3, 4].map((k) => (k === 4 ? '[㉢]' : n * k)).join(', ');

      const a = n * h1, b = n * h2, c = n * 4;
      const correct = `$${a}$, $${b}$, $${c}$`;
      const wrongs = [
        `$${a}$, $${b}$, $${n * 5}$`,
        `$${a + n}$, $${b}$, $${c}$`,
        `$${a}$, $${b + n}$, $${c}$`,
        `$${b}$, $${a}$, $${c}$`,
        `$${a}$, $${b}$, $${c - n}$`,
        `$${a + 1}$, $${b + 1}$, $${c}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${H.m(n, '을를')} $1$배, $2$배, $3$배, $4$배 한 수를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            boxed: true,
            cols: 1,
            lines,
            belowLines: [`${n}의 배수: ${seq} ……`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n} \\times ${h1} = ${a}$, $${n} \\times ${h2} = ${b}$, $${n} \\times 4 = ${c}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  // 5. Page 6: 어떤 수의 배수를 가장 작은 수부터 구하기
  T.push({
    id: 'e502a05',
    name: '어떤 수의 배수를 작은 수부터 구하기',
    pages: [6],
    level: 1,
    gen(R) {
      const nums = [
        4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 28, 30, 32, 33
      ];
      const n = R.pick(nums);
      const k = R.int(3, 6);
      const seq = [1, 2, 3, 4, 5, 6].map((i) => (i === k ? '□' : n * i));
      const answer = n * k;

      return {
        question: `다음은 $${n}$의 배수를 가장 작은 수부터 차례로 $6$개 나타낸 것입니다. □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'table',
            headers: [`${n}의 배수`, ...seq.slice(0, 5)],
            rows: [['⇨', ...seq.slice(1)]],
            leftHeader: true
          }
        },
        answer,
        solution: `$${n}$의 배수를 가장 작은 수부터 $6$개 쓰면 $${[1, 2, 3, 4, 5, 6].map((i) => n * i).join(', ')}$이므로 □ 안에 알맞은 수는 $${n} \\times ${k} = ${answer}$이다.`
      };
    }
  });

  // 6. Page 7 (1)~(2): 약수를 나열하여 공약수와 최대공약수 구하기
  T.push({
    id: 'e502a06',
    name: '약수를 나열하여 공약수와 최대공약수 구하기',
    pages: [7],
    level: 2,
    gen(R) {
      const pairs = [
        [6, 10], [15, 20], [8, 12], [9, 15], [10, 15], [12, 16], [12, 18], [14, 21],
        [16, 20], [16, 24], [18, 24], [18, 27], [20, 25], [20, 30], [21, 28], [24, 32],
        [24, 36], [27, 36], [30, 45], [32, 40], [36, 48], [40, 50], [45, 60], [12, 20]
      ];
      const [a, b] = R.pick(pairs);
      const da = H.divisors(a);
      const db = H.divisors(b);
      const cd = H.divisors(H.gcd(a, b));
      const g = H.gcd(a, b);

      const lines = [
        `${a}의 약수: ${da.join(', ')}`,
        `${b}의 약수: ${db.join(', ')}`,
        `${a}${H.josa(a, '과와')} ${b}의 공약수: ${cd.slice(0, -1).join(', ')}, [㉠]`,
        `${a}${H.josa(a, '과와')} ${b}의 최대공약수: [㉡]`
      ];

      const correct = `$${g}$, $${g}$`;
      const wrongs = [
        `$${cd[cd.length - 2] || 1}$, $${g}$`,
        `$${g}$, $${a}$`,
        `$${g}$, $${b}$`,
        `$${g * 2}$, $${g * 2}$`,
        `$${g}$, $${H.lcm(a, b)}$`,
        `$1$, $${g}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 수의 공약수와 최대공약수를 구하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            boxed: true,
            cols: 1,
            align: 'left',
            lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$${H.josa(a, '과와')} $${b}$의 공약수는 $${cd.join(', ')}$이고, 공약수 중에서 가장 큰 수인 최대공약수는 $${g}$이므로 ㉠은 $${g}$, ㉡은 $${g}$이다.`
      };
    }
  });

  // 7. Page 7 (3)~(4): 두 수를 곱으로 나타내어 최대공약수 구하기 (빈칸)
  T.push({
    id: 'e502a07',
    name: '두 수를 곱으로 나타내어 최대공약수 구하기 (빈칸)',
    pages: [7],
    level: 2,
    gen(R) {
      const items = [
        [8, 12], [18, 27], [12, 16], [12, 18], [12, 20], [16, 20], [16, 24], [18, 24],
        [20, 28], [20, 30], [24, 30], [24, 36], [28, 42], [30, 42], [30, 45], [36, 45],
        [36, 54], [40, 60], [42, 63], [45, 60], [24, 40], [18, 30], [20, 36], [28, 36]
      ];
      const [a, b] = R.pick(items);
      const fa = flatFactors(a);
      const fb = flatFactors(b);
      const g = H.gcd(a, b);
      const fg = flatFactors(g);

      const v1 = fa[fa.length - 1];
      const v2 = fb[fb.length - 1];
      const line1 = `${a} = ${fa.slice(0, -1).join(' × ')} × [㉠]`;
      const line2 = `${b} = ${fb.slice(0, -1).join(' × ')} × [㉡]`;
      const line3 = `⇨ 최대공약수: ${fg.join(' × ')} = [㉢]`;

      const correct = `$${v1}$, $${v2}$, $${g}$`;
      const wrongs = [
        `$${v2}$, $${v1}$, $${g}$`,
        `$${v1}$, $${v2}$, $${g * 2}$`,
        `$${v1 + 1}$, $${v2}$, $${g}$`,
        `$${v1}$, $${v2 + 1}$, $${g}$`,
        `$${v1}$, $${v2}$, $${H.lcm(a, b)}$`,
        `$${v1}$, $${v2}$, $${fg[0]}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 수를 곱으로 나타내어 최대공약수를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            boxed: true,
            cols: 1,
            align: 'left',
            lines: [line1, line2],
            belowLines: [line3]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} = ${fa.join(' \\times ')}$, $${b} = ${fb.join(' \\times ')}$이고 공통인 부분의 곱은 $${fg.join(' \\times ')} = ${g}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${g}$이다.`
      };
    }
  });

  // 8. Page 7 (5)~(6): 공약수로 나누어 최대공약수 구하기 (빈칸)
  T.push({
    id: 'e502a08',
    name: '공약수로 나누어 최대공약수 구하기 (빈칸)',
    pages: [7],
    level: 2,
    gen(R) {
      const items = [
        [16, 20], [20, 30], [12, 18], [12, 20], [16, 24], [18, 27], [18, 30], [20, 28],
        [24, 30], [24, 36], [24, 42], [28, 42], [30, 42], [30, 45], [32, 40], [36, 45],
        [36, 54], [40, 50], [42, 63], [45, 63], [48, 60], [50, 70], [54, 72], [60, 75]
      ];
      const [a, b] = R.pick(items);
      const ps = primeSteps(a, b);
      const d1 = ps.steps[0].d;
      const d2 = ps.steps[1].d;
      const q1 = a / d1, q2 = b / d1;
      const b1 = q1 / d2, b2 = q2 / d2;
      const g = d1 * d2;

      const correct = `$${d2}$, $${b2}$, $${g}$`;
      const wrongs = [
        `$${d1}$, $${b2}$, $${g}$`,
        `$${d2}$, $${b1}$, $${g}$`,
        `$${d2}$, $${b2}$, $${g * b1 * b2}$`,
        `$${d2 + 1}$, $${b2}$, $${g}$`,
        `$${d2}$, $${b2 + 1}$, $${g}$`,
        `$${b2}$, $${d2}$, $${g}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 수의 공약수로 나누어 최대공약수를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLadderE160H',
          input: {
            boxed: true,
            steps: [
              { d: d1, nums: [a, b] },
              { d: '[㉠]', nums: [q1, q2] }
            ],
            bottom: [b1, '[㉡]'],
            footer: [`⇨ 최대공약수: ${d1} × [㉠] = [㉢]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${q1}$${H.josa(q1, '과와')} $${q2}$을 공약수 $${d2}$${H.josa(d2, '으로')} 나누면 몫은 $${b1}$, $${b2}$이고 최대공약수는 $${d1} \\times ${d2} = ${g}$이다. 따라서 ㉠은 $${d2}$, ㉡은 $${b2}$, ㉢은 $${g}$이다.`
      };
    }
  });

  // 9. Pages 8, 10: <보기>와 같이 공약수로 나누어 최대공약수 구하기
  T.push({
    id: 'e502a09',
    name: '보기와 같이 공약수로 나누어 최대공약수 구하기',
    pages: [8, 10],
    level: 2,
    gen(R) {
      const pairs = [
        [12, 30], [16, 28], [18, 24], [20, 32], [36, 54], [45, 63], [60, 75],
        [16, 44], [15, 75], [20, 50], [27, 45], [30, 48], [36, 90], [42, 105],
        [12, 18], [16, 24], [20, 30], [24, 36], [28, 42], [32, 48], [36, 60], [40, 60], [48, 72], [54, 72]
      ];
      const exList = [
        { a: 16, b: 28 },
        { a: 24, b: 42 }
      ];
      const ex = R.pick(exList);
      const exPs = primeSteps(ex.a, ex.b);
      const exDivs = exPs.steps.map((s) => s.d);
      const exGcd = H.gcd(ex.a, ex.b);

      const [a, b] = R.pick(pairs);
      const answer = H.gcd(a, b);
      const ps = primeSteps(a, b);
      const divs = ps.steps.map((s) => s.d);

      return {
        question: `<보기>와 같은 방법으로 두 수의 최대공약수를 구하여 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawLadderE160H',
          input: {
            example: {
              title: '보기',
              steps: exPs.steps,
              bottom: exPs.bottom,
              footer: [`최대공약수: ${exDivs.join(' × ')} = ${exGcd}`]
            },
            steps: [{ d: '', nums: [a, b] }],
            footer: ['⇨ 최대공약수: [□]']
          }
        },
        answer,
        solution: `$${a}$${H.josa(a, '과와')} $${b}$을 공약수로 차례로 나누면 나누는 수들의 곱은 $${divs.join(' \\times ')} = ${answer}$이므로 최대공약수는 $${answer}$이다.`
      };
    }
  });

  // 10. Page 9: <보기>와 같이 두 수를 곱으로 나타내어 최대공약수 구하기
  T.push({
    id: 'e502a10',
    name: '보기와 같이 곱으로 나타내어 최대공약수 구하기',
    pages: [9],
    level: 2,
    gen(R) {
      const pairs = [
        [10, 15], [16, 40], [14, 49], [24, 28], [27, 36], [30, 42], [48, 72], [88, 32], [90, 60],
        [12, 18], [16, 24], [18, 27], [20, 30], [21, 35], [24, 36], [28, 42], [32, 48], [36, 54],
        [40, 56], [42, 63], [45, 60], [50, 75], [54, 81], [60, 84]
      ];
      const [a, b] = R.pick(pairs);
      const answer = H.gcd(a, b);
      const fa = flatFactors(a);
      const fb = flatFactors(b);
      const fg = flatFactors(answer);

      return {
        question: `<보기>와 같은 방법으로 $${a}$${H.josa(a, '과와')} $${b}$의 최대공약수를 구하여 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            title: '보기',
            boxed: true,
            cols: 1,
            align: 'left',
            lines: [
              '8 = 2 × 2 × 2',
              '20 = 2 × 2 × 5',
              '⇨ 최대공약수: 2 × 2 = 4'
            ],
            belowLines: [
              `${a} = ${fa.join(' × ')}`,
              `${b} = ${fb.join(' × ')}`,
              '⇨ 최대공약수: [□]'
            ]
          }
        },
        answer,
        solution: `$${a} = ${fa.join(' \\times ')}$, $${b} = ${fb.join(' \\times ')}$에서 공통인 수들의 곱은 $${fg.join(' \\times ') + (fg.length > 1 ? ' = ' + answer : '')}$이므로 최대공약수는 $${answer}$이다.`
      };
    }
  });

  // 11. Page 11 (1)~(2): 배수를 나열하여 공배수와 최소공배수 구하기
  T.push({
    id: 'e502a11',
    name: '배수를 나열하여 공배수와 최소공배수 구하기',
    pages: [11],
    level: 2,
    gen(R) {
      const pairs = [
        [2, 4], [6, 12], [2, 3], [2, 6], [3, 4], [3, 6], [3, 9], [4, 6],
        [4, 8], [4, 12], [5, 10], [5, 15], [6, 8], [6, 9], [6, 18], [7, 14],
        [8, 12], [8, 16], [9, 12], [9, 18], [10, 15], [10, 20], [12, 18], [12, 24]
      ];
      const [a, b] = R.pick(pairs);
      const ma = [1, 2, 3, 4].map((i) => a * i);
      const mb = [1, 2, 3, 4].map((i) => b * i);
      const l = H.lcm(a, b);
      const cm = [l, l * 2];

      const lines = [
        `${a}의 배수: ${ma.join(', ')} ……`,
        `${b}의 배수: ${mb.join(', ')} ……`,
        `${a}${H.josa(a, '과와')} ${b}의 공배수: [㉠], [㉡] ……`,
        `${a}${H.josa(a, '과와')} ${b}의 최소공배수: [㉢]`
      ];

      const correct = `$${cm[0]}$, $${cm[1]}$, $${l}$`;
      const wrongs = [
        `$${cm[0]}$, $${cm[1]}$, $${cm[1]}$`,
        `$${a}$, $${b}$, $${l}$`,
        `$${cm[0]}$, $${cm[0] + a}$, $${l}$`,
        `$${cm[1]}$, $${l * 3}$, $${cm[1]}$`,
        `$${H.gcd(a, b)}$, $${cm[0]}$, $${H.gcd(a, b)}$`,
        `$${cm[0]}$, $${cm[1]}$, $${a * b + l}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 수의 공배수와 최소공배수를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            boxed: true,
            cols: 1,
            align: 'left',
            lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$${H.josa(a, '과와')} $${b}$의 공배수는 $${cm[0]}$, $${cm[1]}$ ……이고 가장 작은 공배수인 최소공배수는 $${l}$이므로 ㉠은 $${cm[0]}$, ㉡은 $${cm[1]}$, ㉢은 $${l}$이다.`
      };
    }
  });

  // 12. Page 11 (3)~(4): 두 수를 곱으로 나타내어 최소공배수 구하기 (빈칸)
  T.push({
    id: 'e502a12',
    name: '두 수를 곱으로 나타내어 최소공배수 구하기 (빈칸)',
    pages: [11],
    level: 2,
    gen(R) {
      const items = [
        [12, 15], [18, 27], [8, 12], [8, 20], [9, 12], [9, 15], [10, 15], [12, 18],
        [12, 20], [14, 21], [15, 20], [15, 25], [16, 24], [18, 24], [18, 30], [20, 28],
        [20, 30], [21, 28], [24, 36], [27, 36], [28, 42], [30, 45], [36, 45], [36, 54]
      ];
      const [a, b] = R.pick(items);
      const fa = flatFactors(a);
      const fb = flatFactors(b);
      const l = H.lcm(a, b);
      const g = H.gcd(a, b);
      const fg = flatFactors(g);
      const ra = flatFactors(a / g);
      const rb = flatFactors(b / g);
      const fl = [...fg, ...ra, ...rb];

      const v1 = fa[fa.length - 1];
      const v2 = fb[fb.length - 1];
      const line1 = `${a} = ${fa.slice(0, -1).join(' × ')} × [㉠]`;
      const line2 = `${b} = ${fb.slice(0, -1).join(' × ')} × [㉡]`;
      const line3 = `⇨ ${a}${H.josa(a, '과와')} ${b}의 최소공배수: ${fl.join(' × ')} = [㉢]`;

      const correct = `$${v1}$, $${v2}$, $${l}$`;
      const wrongs = [
        `$${v2}$, $${v1}$, $${l}$`,
        `$${v1}$, $${v2}$, $${g}$`,
        `$${v1}$, $${v2}$, $${a * b}$`,
        `$${v1 + 1}$, $${v2}$, $${l}$`,
        `$${v1}$, $${v2 + 1}$, $${l}$`,
        `$${v1}$, $${v2}$, $${l * 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 수를 곱으로 나타내어 최소공배수를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            boxed: true,
            cols: 1,
            align: 'left',
            lines: [line1, line2],
            belowLines: [line3]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} = ${fa.join(' \\times ')}$, $${b} = ${fb.join(' \\times ')}$이고 최소공배수는 $${fl.join(' \\times ')} = ${l}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${l}$이다.`
      };
    }
  });

  // 13. Page 11 (5)~(6): 공약수로 나누어 최소공배수 구하기 (빈칸)
  T.push({
    id: 'e502a13',
    name: '공약수로 나누어 최소공배수 구하기 (빈칸)',
    pages: [11],
    level: 2,
    gen(R) {
      const items = [
        [48, 54], [27, 36], [8, 12], [12, 16], [12, 18], [12, 20], [16, 20], [16, 24],
        [18, 24], [18, 30], [20, 28], [20, 30], [24, 30], [24, 36], [28, 42], [30, 42],
        [30, 45], [32, 40], [36, 45], [36, 54], [40, 50], [42, 63], [45, 63], [54, 72]
      ];
      const [a, b] = R.pick(items);
      const ps = primeSteps(a, b);
      const d1 = ps.steps[0].d;
      const d2 = ps.steps[1].d;
      const q1 = a / d1, q2 = b / d1;
      const b1 = q1 / d2, b2 = q2 / d2;
      const l = d1 * d2 * b1 * b2;

      const correct = `$${d2}$, $${b1}$, $${b2}$, $${l}$`;
      const wrongs = [
        `$${d1}$, $${b1}$, $${b2}$, $${l}$`,
        `$${d2}$, $${b2}$, $${b1}$, $${l}$`,
        `$${d2}$, $${b1}$, $${b2}$, $${d1 * d2}$`,
        `$${d2}$, $${b1}$, $${b2}$, $${l * 2}$`,
        `$${d2 + 1}$, $${b1}$, $${b2}$, $${l}$`,
        `$${d2}$, $${b1 + 1}$, $${b2}$, $${l}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 수의 공약수로 나누어 최소공배수를 구하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLadderE160H',
          input: {
            boxed: true,
            steps: [
              { d: d1, nums: [a, b] },
              { d: '[㉠]', nums: [q1, q2] }
            ],
            bottom: ['[㉡]', '[㉢]'],
            footer: [`⇨ ${a}${H.josa(a, '과와')} ${b}의 최소공배수: ${d1} × [㉠] × [㉡] × [㉢] = [㉣]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${q1}$${H.josa(q1, '과와')} $${q2}$을 공약수 $${d2}$${H.josa(d2, '으로')} 나누면 몫은 $${b1}$, $${b2}$이고 최소공배수는 $${d1} \\times ${d2} \\times ${b1} \\times ${b2} = ${l}$이다. 따라서 ㉠은 $${d2}$, ㉡은 $${b1}$, ㉢은 $${b2}$, ㉣은 $${l}$이다.`
      };
    }
  });

  // 14. Pages 12, 14: <보기>와 같이 공약수로 나누어 최소공배수 구하기
  T.push({
    id: 'e502a14',
    name: '보기와 같이 공약수로 나누어 최소공배수 구하기',
    pages: [12, 14],
    level: 2,
    gen(R) {
      const pairs = [
        [4, 6], [9, 15], [12, 16], [20, 32], [24, 40], [45, 54], [48, 72],
        [4, 10], [18, 8], [15, 20], [20, 36], [32, 56], [42, 14], [45, 60],
        [6, 10], [8, 14], [12, 18], [14, 21], [16, 24], [18, 27], [24, 36], [28, 42], [30, 45], [36, 54]
      ];
      const exList = [
        { a: 10, b: 20 },
        { a: 12, b: 16 }
      ];
      const ex = R.pick(exList);
      const exPs = primeSteps(ex.a, ex.b);
      const exDivs = exPs.steps.map((s) => s.d);
      const exLcm = H.lcm(ex.a, ex.b);

      const [a, b] = R.pick(pairs);
      const answer = H.lcm(a, b);
      const ps = primeSteps(a, b);
      const factors = [...ps.steps.map((s) => s.d), ...ps.bottom];

      return {
        question: `<보기>와 같은 방법으로 두 수의 최소공배수를 구하여 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawLadderE160H',
          input: {
            example: {
              title: '보기',
              steps: exPs.steps,
              bottom: exPs.bottom,
              footer: [`최소공배수: ${[...exDivs, ...exPs.bottom].join(' × ')} = ${exLcm}`]
            },
            steps: [{ d: '', nums: [a, b] }],
            footer: ['⇨ 최소공배수: [□]']
          }
        },
        answer,
        solution: `$${a}$${H.josa(a, '과와')} $${b}$을 공약수로 나누어 나누는 수와 마지막 몫을 모두 곱하면 $${factors.join(' \\times ')} = ${answer}$이므로 최소공배수는 $${answer}$이다.`
      };
    }
  });

  // 15. Page 13: <보기>와 같이 두 수를 곱으로 나타내어 최소공배수 구하기
  T.push({
    id: 'e502a15',
    name: '보기와 같이 곱으로 나타내어 최소공배수 구하기',
    pages: [13],
    level: 2,
    gen(R) {
      const pairs = [
        [8, 10], [10, 15], [14, 21], [16, 24], [28, 42], [30, 18], [36, 54], [45, 27], [72, 84],
        [8, 12], [9, 15], [12, 18], [12, 20], [15, 25], [16, 20], [18, 24], [20, 30], [21, 35],
        [24, 36], [27, 36], [30, 45], [32, 48], [40, 60], [48, 72]
      ];
      const [a, b] = R.pick(pairs);
      const answer = H.lcm(a, b);
      const fa = flatFactors(a);
      const fb = flatFactors(b);
      const g = H.gcd(a, b);
      const fl = [...flatFactors(g), ...flatFactors(a / g), ...flatFactors(b / g)];

      return {
        question: `<보기>와 같은 방법으로 $${a}$${H.josa(a, '과와')} $${b}$의 최소공배수를 구하여 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            title: '보기',
            boxed: true,
            cols: 1,
            align: 'left',
            lines: [
              '12 = 2 × 2 × 3',
              '30 = 2 × 3 × 5',
              '⇨ 최소공배수: 2 × 3 × 2 × 5 = 60'
            ],
            belowLines: [
              `${a} = ${fa.join(' × ')}`,
              `${b} = ${fb.join(' × ')}`,
              '⇨ 최소공배수: [□]'
            ]
          }
        },
        answer,
        solution: `$${a} = ${fa.join(' \\times ')}$, $${b} = ${fb.join(' \\times ')}$에서 공통인 부분과 나머지 수를 곱하면 $${fl.join(' \\times ')} = ${answer}$이므로 최소공배수는 $${answer}$이다.`
      };
    }
  });

  // 로컬 보정(값·입력만): 05 표는 한 줄로 이어지는 배수 6개, 08·13 은 마지막 두 몫이 서로소인 판만
  T.forEach(t => { const g = t.gen;
    if (t.id === 'e502a05') t.gen = R => { const r = g(R), I = r.figure.input, b = parseInt(I.headers[0], 10), k = Math.round(Number(r.answer) / b); const v = [1, 2, 3, 4, 5, 6].map(i => i === k ? '□' : i * b); I.headers = [I.headers[0], v[0], v[1], v[2]]; I.rows = [['⇨', v[3], v[4], v[5]]]; return r; };
    if (t.id === 'e502a08' || t.id === 'e502a13') t.gen = R => { for (let n = 0; n < 200; n++) { const r = g(R), c = r.figure.input.steps[1].nums, k = Number(String(r.choices[r.answer - 1]).match(/\d+/)[0]); if (H.gcd(c[0], c[1]) === k) return r; } throw new Error('서로소 판 없음'); };
  });
  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e502a08', 'e502a13', 'e502a14'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e502a',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e502a',e)}}
