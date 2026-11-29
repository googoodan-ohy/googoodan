(()=>{})();

REGISTER((function(){
const GEN = {
  types: [{id:'t01'},{id:'t02'},{id:'t03'},{id:'t04'},{id:'t07'},{id:'t12'},{id:'t13'}],
  make(typeId, seed) {
    let s = (Number(seed) >>> 0) + 1;
    const rand = () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s;
    };
    const pick = (arr) => arr[rand() % arr.length];
    const randInt = (min, max) => min + (rand() % (max - min + 1));
    const getDivisors = (n) => {
      const d = [];
      for (let i = 1; i <= n; i++) {
        if (n % i === 0) d.push(i);
      }
      return d;
    };
    const isPrime = (n) => {
      if (n < 2) return false;
      for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return false;
      }
      return true;
    };
    const factorize = (n) => {
      const res = [];
      let temp = n;
      for (let p = 2; p * p <= temp; p++) {
        if (temp % p === 0) {
          let c = 0;
          while (temp % p === 0) {
            c++;
            temp = Math.floor(temp / p);
          }
          res.push([p, c]);
        }
      }
      if (temp > 1) res.push([temp, 1]);
      return res;
    };
    const fmtFactors = (pairs) => {
      return pairs.map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join(' \\times ');
    };
    const placeChoices = (correctStr, wrongArr) => {
      const ansIdx = rand() % 5;
      const wCopy = wrongArr.slice(0, 4);
      for (let i = wCopy.length - 1; i > 0; i--) {
        const j = rand() % (i + 1);
        const tmp = wCopy[i];
        wCopy[i] = wCopy[j];
        wCopy[j] = tmp;
      }
      const choices = [];
      let wIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) choices.push(correctStr);
        else choices.push(wCopy[wIdx++]);
      }
      return { choices, answer: ansIdx + 1 };
    };
    if (typeId === 't01') {
      const sub = rand() % 3;
      if (sub === 0) {
        const pool = [18, 20, 24, 28, 32, 36, 40, 42, 48, 50, 54, 56, 63, 70, 72, 80, 84, 90, 96];
        const N = pick(pool);
        const divs = getDivisors(N);
        const ans = divs[divs.length - 2];
        return {
          question: `자연수 $${N}$의 약수 중에서 $${N}$을 제외한 가장 큰 수를 구하세요.`,
          answer: ans,
          solution: `$${N}$의 약수는 $${divs.join(', ')}$이므로 $${N}$을 제외한 가장 큰 약수는 $${ans}$이다.`
        };
      } else if (sub === 1) {
        const m = pick([8, 9, 11, 12, 14, 15, 16, 18, 19]);
        const M = pick([85, 95, 110, 125, 135, 150, 160, 175]);
        const ans = Math.floor(M / m);
        const rem = M % m;
        return {
          question: `$1$부터 $${M}$까지의 자연수 중에서 $${m}$의 배수는 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `$${M} = ${m} \\times ${ans} + ${rem}$이므로 $${M}$ 이하의 자연수 중 $${m}$의 배수는 $${m} \\times 1$부터 $${m} \\times ${ans}$까지 모두 $${ans}$개이다.`
        };
      } else {
        const m = pick([9, 11, 13, 15, 16, 17, 18]);
        const k = randInt(7, 13);
        const low = m * k;
        const high = m * (k + 1);
        const isLow = (rand() % 2) === 0;
        const offset = randInt(1, Math.floor((m - 1) / 2));
        const target = isLow ? low + offset : high - offset;
        const ans = isLow ? low : high;
        const diffLow = target - low;
        const diffHigh = high - target;
        return {
          question: `$${target}$에 가장 가까운 $${m}$의 배수를 구하세요.`,
          answer: ans,
          solution: `$${target}$ 주변의 $${m}$의 배수는 $${m} \\times ${k} = ${low}$, $${m} \\times ${k + 1} = ${high}$이고, $${target}$과의 차가 각각 $${diffLow}$, $${diffHigh}$이므로 가장 가까운 배수는 $${ans}$이다.`
        };
      }
    }
    if (typeId === 't02') {
      const sub = rand() % 3;
      if (sub === 0) {
        const primes = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 79, 83, 97];
        const comps = [9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 55, 57, 63, 65, 69, 77, 81, 85, 87, 91, 93];
        const pList = [];
        while (pList.length < 2) {
          const p = pick(primes);
          if (!pList.includes(p)) pList.push(p);
        }
        const cList = [1];
        while (cList.length < 5) {
          const c = pick(comps);
          if (!cList.includes(c)) cList.push(c);
        }
        const all = pList.concat(cList).sort((a, b) => a - b);
        const ans = pList[0] + pList[1];
        return {
          question: `다음 수 중에서 소수를 모두 찾아 그 합을 구하세요.\n$${all.join(', ')}$`,
          answer: ans,
          solution: `$1$은 소수도 합성수도 아니고 주어진 수 중 소수는 $${pList.sort((a, b) => a - b).join(', ')}$이므로 그 합은 $${pList[0]} + ${pList[1]} = ${ans}$이다.`
        };
      } else if (sub === 1) {
        const ranges = [
          [11, 25], [15, 29], [20, 35], [22, 38], [25, 42], [30, 46], [32, 48], [35, 50]
        ];
        const [A, B] = pick(ranges);
        const pInRange = [];
        for (let i = A; i <= B; i++) {
          if (isPrime(i)) pInRange.push(i);
        }
        const ans = pInRange.length;
        return {
          question: `$${A}$ 이상 $${B}$ 이하의 자연수 중에서 소수는 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `$${A}$ 이상 $${B}$ 이하의 소수는 $${pInRange.join(', ')}$이므로 모두 $${ans}$개이다.`
        };
      } else {
        const N = randInt(16, 28);
        const pList = [];
        for (let i = 2; i <= N; i++) {
          if (isPrime(i)) pList.push(i);
        }
        const ans = N - 1 - pList.length;
        return {
          question: `$1$부터 $${N}$까지의 자연수 중에서 합성수는 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `$1$부터 $${N}$까지의 자연수 중 $1$은 소수도 합성수도 아니고 소수는 $${pList.join(', ')}$의 $${pList.length}$개이므로 합성수의 개수는 $${N} - 1 - ${pList.length} = ${ans}$이다.`
        };
      }
    }
    if (typeId === 't03') {
      const sub = rand() % 3;
      const truePool = [
        '가장 작은 소수는 $2$이다.',
        '짝수인 소수는 $2$뿐이다.',
        '$1$은 소수도 아니고 합성수도 아니다.',
        '소수의 약수는 $1$과 자기 자신뿐이다.',
        '$10$ 이하의 소수는 $4$개이다.',
        '가장 작은 합성수는 $4$이다.',
        '모든 합성수는 약수가 $3$개 이상이다.',
        '$2$보다 큰 짝수는 모두 합성수이다.',
        '자연수는 $1$, 소수, 합성수로 분류할 수 있다.',
        '$15$ 이하의 소수는 모두 $6$개이다.'
      ];
      const falsePool = [
        '모든 소수는 홀수이다.',
        '가장 작은 합성수는 $2$이다.',
        '소수가 아닌 자연수는 모두 합성수이다.',
        '약수가 $2$개인 합성수가 존재한다.',
        '두 소수의 합은 항상 합성수이다.',
        '$1$은 가장 작은 소수이다.',
        '홀수는 모두 소수이다.',
        '소수의 약수의 개수는 $3$이다.',
        '가장 작은 소수는 $3$이다.',
        '합성수의 약수의 개수는 항상 $3$이다.'
      ];
      if (sub === 0) {
        const tStmt = pick(truePool);
        const fStmts = [];
        while (fStmts.length < 4) {
          const f = pick(falsePool);
          if (!fStmts.includes(f)) fStmts.push(f);
        }
        const { choices, answer } = placeChoices(tStmt, fStmts);
        return {
          question: `소수와 합성수에 대한 설명으로 옳은 것을 고르세요.`,
          choices,
          answer,
          solution: `$1$은 소수도 합성수도 아니며, 소수는 약수가 $2$개인 자연수이고 합성수는 약수가 $3$개 이상인 자연수이므로 옳은 설명은 ${answer}번이다.`
        };
      } else if (sub === 1) {
        const fStmt = pick(falsePool);
        const tStmts = [];
        while (tStmts.length < 4) {
          const t = pick(truePool);
          if (!tStmts.includes(t)) tStmts.push(t);
        }
        const { choices, answer } = placeChoices(fStmt, tStmts);
        return {
          question: `소수와 합성수에 대한 설명으로 옳지 않은 것을 고르세요.`,
          choices,
          answer,
          solution: `$2$는 짝수인 소수이고 $1$은 소수도 합성수도 아니며 가장 작은 합성수는 $4$이므로 옳지 않은 설명은 ${answer}번이다.`
        };
      } else {
        const items = [
          { label: 'ㄱ', text: truePool[rand() % 5], isT: true },
          { label: 'ㄴ', text: falsePool[rand() % 5], isT: false },
          { label: 'ㄷ', text: truePool[5 + (rand() % 5)], isT: true },
          { label: 'ㄹ', text: falsePool[5 + (rand() % 5)], isT: false }
        ];
        if ((rand() % 2) === 0) {
          items[1].text = truePool[(rand() % 3) + 2];
          if (items[1].text === items[0].text || items[1].text === items[2].text) {
            items[1].text = '$5$는 홀수인 소수이다.';
          }
          items[1].isT = true;
        }
        const boxText = items.map(it => `${it.label}. ${it.text}`).join('\n');
        const trueLabels = items.filter(it => it.isT).map(it => it.label).join(', ');
        const ans = items.filter(it => it.isT).length;
        return {
          question: `다음 보기 중에서 옳은 설명은 모두 몇 개인지 구하세요.\n${boxText}`,
          answer: ans,
          solution: `보기 중 옳은 설명은 ${trueLabels}이므로 모두 $${ans}$개이다.`
        };
      }
    }
    if (typeId === 't04') {
      const sub = rand() % 3;
      const primes = [2, 3, 5, 7, 11, 13];
      if (sub === 0) {
        const idx1 = rand() % 4;
        const idx2 = idx1 + 1 + (rand() % (6 - idx1 - 1));
        const p = primes[idx1];
        const q = primes[idx2];
        const a = randInt(2, 4);
        const b = randInt(2, 4);
        const multList = [];
        for (let i = 0; i < a; i++) multList.push(p);
        for (let i = 0; i < b; i++) multList.push(q);
        const expr = multList.join(' \\times ');
        const ans = a + b;
        return {
          question: `다음 식을 거듭제곱으로 나타낼 때, 두 자연수 $a$와 $b$의 합 $a + b$의 값을 구하세요.\n$${expr} = ${p}^{a} \\times ${q}^{b}$`,
          answer: ans,
          solution: `$${p}$을 $${a}$번, $${q}$를 $${b}$번 곱하였으므로 $a = ${a}$, $b = ${b}$이고 $a + b = ${ans}$이다.`
        };
      } else if (sub === 1) {
        const idx1 = rand() % 4;
        const idx2 = idx1 + 1 + (rand() % (6 - idx1 - 1));
        const p = primes[idx1];
        const q = primes[idx2];
        const a = randInt(2, 4);
        const b = randInt(2, 4);
        const multList = [];
        for (let i = 0; i < a; i++) multList.push(p);
        for (let i = 0; i < b; i++) multList.push(q);
        const expr = `\\frac{1}{${multList.join(' \\times ')}}`;
        const correct = `$\\frac{1}{${p}^{${a}} \\times ${q}^{${b}}}$`;
        const w1 = `$\\frac{1}{${p}^{${b}} \\times ${q}^{${a}}}$`;
        const w2 = `$\\frac{1}{${p}^{${a}} \\times ${q}^{${b + 1}}}$`;
        const w3 = `$${p}^{${a}} \\times ${q}^{${b}}$`;
        const w4 = `$\\frac{1}{${p}^{${a + 1}} \\times ${q}^{${b + 1}}}$`;
        if (a === b) {
          const w1Alt = `$\\frac{1}{${p}^{${a + 1}} \\times ${q}^{${b}}}$`;
          const { choices, answer } = placeChoices(correct, [w1Alt, w2, w3, w4]);
          return {
            question: `다음 식을 거듭제곱으로 바르게 나타낸 것을 고르세요.\n$${expr}$`,
            choices,
            answer,
            solution: `분모에 $${p}$을 $${a}$번, $${q}$를 $${b}$번 곱하였으므로 ${correct}로 나타낼 수 있다.`
          };
        }
        const { choices, answer } = placeChoices(correct, [w1, w2, w3, w4]);
        return {
          question: `다음 식을 거듭제곱으로 바르게 나타낸 것을 고르세요.\n$${expr}$`,
          choices,
          answer,
          solution: `분모에 $${p}$을 $${a}$번, $${q}$를 $${b}$번 곱하였으므로 ${correct}로 나타낼 수 있다.`
        };
      } else {
        const pairs = [[2, 5], [3, 7], [2, 7], [3, 5], [5, 11], [2, 11]];
        const [c, d] = pick(pairs);
        const k = randInt(3, 6);
        const fracList = [];
        for (let i = 0; i < k; i++) fracList.push(`\\frac{${c}}{${d}}`);
        const expr = fracList.join(' \\times ');
        return {
          question: `다음 식에서 $\\square$ 안에 알맞은 자연수를 구하세요.\n$${expr} = \\left(\\frac{${c}}{${d}}\\right)^{\\square}$`,
          answer: k,
          solution: `$\\frac{${c}}{${d}}$을 $${k}$번 곱하였으므로 $\\square$ 안에 알맞은 수는 $${k}$이다.`
        };
      }
    }
    ;
    ;
    if (typeId === 't07') {
      const sub = rand() % 2;
      if (sub === 0) {
        const a = randInt(1, 3);
        const b = randInt(1, 2);
        const c = randInt(1, 2);
        const N = Math.pow(2, a) * Math.pow(3, b) * Math.pow(5, c);
        const fStr = fmtFactors(factorize(N));
        const ans = a + b + c;
        return {
          question: `자연수 $${N}$을 소인수분해하면 $2^{a} \\times 3^{b} \\times 5^{c}$입니다. 세 자연수 $a$, $b$, $c$에 대하여 $a + b + c$의 값을 구하세요.`,
          answer: ans,
          solution: `$${N} = ${fStr}$이므로 $a = ${a}$, $b = ${b}$, $c = ${c}$가 되어 $a + b + c = ${ans}$이다.`
        };
      } else {
        const pool = [56, 72, 84, 96, 108, 112, 126, 132, 144, 150, 168, 180, 196, 216, 252];
        const N = pick(pool);
        const facts = factorize(N);
        const correctStr = `$${fmtFactors(facts)}$`;
        const val = (P) => P.reduce((v, [p, e]) => v * Math.pow(p, e), 1);
        const cand = [];
        facts.forEach((_, i) => {
          cand.push(facts.map(([p, e], j) => [p, j === i ? e + 1 : e]));
          if (facts[i][1] > 1) cand.push(facts.map(([p, e], j) => [p, j === i ? e - 1 : e]));
        });
        cand.push(facts.map(([p, e]) => [p, e + 1]));
        cand.push(facts.map(([p, e]) => [p === 2 ? 3 : (p === 3 ? 5 : 7), e]));
        const seen = new Set([N]);
        const wrongs = [];
        const start = rand() % cand.length;
        for (let k = 0; k < cand.length && wrongs.length < 4; k++) {
          const P = cand[(start + k) % cand.length];
          if (!seen.has(val(P))) { seen.add(val(P)); wrongs.push(`$${fmtFactors(P)}$`); }
        }
        const { choices, answer } = placeChoices(correctStr, wrongs);
        return {
          question: `자연수 $${N}$을 바르게 소인수분해한 것을 고르세요.`,
          choices,
          answer,
          solution: `$${N}$을 소인수들의 곱으로만 나타내면 ${correctStr}이다.`
        };
      }
    }
    ;
    ;
    ;
    ;
    if (typeId === 't12') {
      const sub = rand() % 3;
      if (sub === 0) {
        const p1 = pick([2, 3]);
        const p2 = pick([5, 7]);
        const p3 = pick([11, 13]);
        const e1 = randInt(1, 4);
        const e2 = randInt(1, 3);
        const e3 = randInt(1, 3);
        const expr = fmtFactors([[p1, e1], [p2, e2], [p3, e3]]);
        const ans = (e1 + 1) * (e2 + 1) * (e3 + 1);
        return {
          question: `$${expr}$의 약수의 개수를 구하세요.`,
          answer: ans,
          solution: `각 소인수의 지수에 $1$을 더하여 곱하면 $\\left(${e1} + 1\\right) \\times \\left(${e2} + 1\\right) \\times \\left(${e3} + 1\\right) = ${ans}$이므로 약수의 개수는 $${ans}$이다.`
        };
      } else if (sub === 1) {
        const pool = [72, 80, 96, 108, 120, 140, 150, 160, 168, 180, 200, 216, 240, 250, 252, 300, 350, 360];
        const N = pick(pool);
        const facts = factorize(N);
        const fStr = fmtFactors(facts);
        let ans = 1;
        const multParts = [];
        for (const [, e] of facts) {
          ans *= (e + 1);
          multParts.push(`\\left(${e} + 1\\right)`);
        }
        return {
          question: `자연수 $${N}$의 약수의 개수를 구하세요.`,
          answer: ans,
          solution: `$${N} = ${fStr}$이므로 약수의 개수는 $${multParts.join(' \\times ')} = ${ans}$이다.`
        };
      } else {
        const pairs = [
          [12, 15], [12, 18], [14, 21], [15, 20], [16, 24], [18, 20], [18, 24], [20, 24], [20, 25], [24, 30]
        ];
        const [A, B] = pick(pairs);
        const N = A * B;
        const facts = factorize(N);
        const fStr = fmtFactors(facts);
        let ans = 1;
        const multParts = [];
        for (const [, e] of facts) {
          ans *= (e + 1);
          multParts.push(`\\left(${e} + 1\\right)`);
        }
        return {
          question: `$${A} \\times ${B}$의 약수의 개수를 구하세요.`,
          answer: ans,
          solution: `$${A} \\times ${B} = ${fStr}$이므로 약수의 개수는 $${multParts.join(' \\times ')} = ${ans}$이다.`
        };
      }
    }
    const sub = rand() % 3;
    if (sub === 0) {
      const p1 = pick([2, 3]);
      const p2 = pick([5, 7, 11]);
      const e2 = randInt(1, 4);
      const a = randInt(2, 6);
      const D = (a + 1) * (e2 + 1);
      const p2Str = e2 === 1 ? `${p2}` : `${p2}^{${e2}}`;
      return {
        question: `$${p1}^{a} \\times ${p2Str}$의 약수의 개수가 $${D}$일 때, 자연수 $a$의 값을 구하세요.`,
        answer: a,
        solution: `약수의 개수는 $\\left(a + 1\\right) \\times \\left(${e2} + 1\\right) = ${D}$이므로 $a + 1 = ${a + 1}$에서 $a = ${a}$이다.`
      };
    } else if (sub === 1) {
      const p1 = pick([2, 3]);
      const p2 = pick([5, 7]);
      const p3 = pick([11, 13]);
      const e1 = randInt(1, 3);
      const e2 = randInt(1, 3);
      const a = randInt(2, 5);
      const D = (e1 + 1) * (e2 + 1) * (a + 1);
      const p1Str = e1 === 1 ? `${p1}` : `${p1}^{${e1}}`;
      const p2Str = e2 === 1 ? `${p2}` : `${p2}^{${e2}}`;
      return {
        question: `$${p1Str} \\times ${p2Str} \\times ${p3}^{a}$의 약수의 개수가 $${D}$일 때, 자연수 $a$의 값을 구하세요.`,
        answer: a,
        solution: `$\\left(${e1} + 1\\right) \\times \\left(${e2} + 1\\right) \\times \\left(a + 1\\right) = ${D}$이므로 $${(e1 + 1) * (e2 + 1)} \\times \\left(a + 1\\right) = ${D}$에서 $a = ${a}$이다.`
      };
    } else {
      const configs = [
        { M: 8, p: 2, e1: 3, q: 3 },
        { M: 9, p: 3, e1: 2, q: 5 },
        { M: 16, p: 2, e1: 4, q: 7 },
        { M: 25, p: 5, e1: 2, q: 3 },
        { M: 27, p: 3, e1: 3, q: 2 }
      ];
      const { M, p, e1, q } = pick(configs);
      const a = randInt(2, 5);
      const D = (e1 + 1) * (a + 1);
      return {
        question: `$${M} \\times ${q}^{a}$의 약수의 개수가 $${D}$일 때, 자연수 $a$의 값을 구하세요.`,
        answer: a,
        solution: `$${M} = ${p}^{${e1}}$이므로 $${p}^{${e1}} \\times ${q}^{a}$의 약수의 개수는 $\\left(${e1} + 1\\right) \\times \\left(a + 1\\right) = ${D}$${H.josa(String(D), '이가')} 되어 $a = ${a}$이다.`
      };
    }
  }
};
if (typeof window !== 'undefined') window.GEN = GEN;
if (typeof module !== 'undefined') module.exports = GEN;
(function () {
  const BATCHIM = '0136 78'.replace(' ', '');
  const PAIR = { '을': '을를', '를': '을를', '은': '은는', '는': '은는', '과': '과와', '와': '과와' };
  const fix = (text) => text.replace(/\$([^$]*)\$(으로|로|을|를|은|는|과|와)(?=[\s,.]|$)/g, (all, m, j) => {
    let t = m.split('=').pop(), final, rieul = false;
    if (/\^\{[^{}]*\}\s*(\\right\))?\s*$/.test(t)) final = true;
    else {
      if (t.includes('\\frac')) t = t.slice(t.lastIndexOf('\\frac')).match(/^\\frac\{([^{}]*)\}/)[1];
      const d = t.match(/(\d)\D*$/);
      if (!d) return all;
      final = BATCHIM.includes(d[1]); rieul = '178'.includes(d[1]);
    }
    const w = (j === '로' || j === '으로') ? (final && !rieul ? '으로' : '로') : PAIR[j][final ? 0 : 1];
    return '$' + m + '$' + w;
  });
  const make = GEN.make;
  GEN.make = function (t, seed) {
    const r = make.call(GEN, t, seed);
    r.question = fix(r.question); r.solution = fix(r.solution);
    if (r.choices) r.choices = r.choices.map(fix);
    return r;
  };
})();
return {unit:'m1_factor', types:GEN.types.map(t=>({id:'factor'+t.id})), make:(id,seed)=>GEN.make(id.slice(6),seed)};})());

;

(function (REGISTER0, H) {
const DEC = (m) => { const v = +(+m).toFixed(9); if ((String(v).split('.')[1] || '').length > 4) throw new Error('긴 소수'); return String(v); };
const SUP = { 2: '²', 3: '³' };
const UNIT = (s) => s.replace(/(c?m)\$\^\{([23])\}\$\$/g, (a, u, n) => u + SUP[n]).replace(/(\$[^$]*\\(?:right\)|pi))\s+(c?m)\^\{([23])\}$/, (a, e, u, n) => e + '$ ' + u + SUP[n]).replace(/\$ (c?m)\^\{([23])\}/g, (a, u, n) => '$ ' + u + SUP[n])
  .replace('길이뿐만 아니라 모든 내각의 크기도 같아야', '길이와 모든 내각의 크기가 각각 같아야').replace('크기뿐만 아니라 모든 변의 길이도 같아야', '크기와 모든 변의 길이가 각각 같아야').replace('모두 고른 것을 찾으세요', '모두 고른 것을 고르세요').replace(/\\;/g, '\\quad ');

const VAL = (c) => { const t = c.replace(/\$/g, '').replace(/\\times/g, '*').replace(/\^\{(\d+)\}/g, '**$1'); return /^[\d\s*]+$/.test(t) ? Function('return ' + t)() : c; };
const TX = (s) => typeof s !== 'string' ? s : UNIT(s).replace(/\d+\.\d{7,}/g, DEC).split('$').map((p, i) => i % 2 ? p.replace(/\/\//g, '\\parallel ').replace(/\^\{o\}/g, '^{\\circ}').replace(/\^\{circ\}/g, '^{\\circ}').replace(/\\angle(?=[A-Z])/g, '\\angle ') : p.replace(/\/\//g, '∥')).join('$');
const FIX = (g) => { const orig = g.make; const gd = H.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) { r.choices = r.choices.map(TX); if (new Set(r.choices.map(VAL)).size < r.choices.length) throw new Error('보기 같은 값'); }
  else if (typeof r.answer === 'number') r.answer = +DEC(r.answer.toFixed(10)); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER) {
REGISTER((function (H) {
  const T = [];
  const PSMALL = [2, 3, 5, 7, 11, 13];
  ;
  const listTex = (arr) => arr.map(x => '$' + x + '$').join(', ');
  const mulTex = (arr) => arr.join(' \\times ');


  T.push({
    id: 'factor01', gen(R) {
      const pool = [10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49, 50, 52, 54, 55, 56, 58, 60, 62, 63, 64, 65, 66, 68, 70, 72, 75, 76, 77, 78, 80, 84, 85, 88, 90, 95, 96, 98, 100, 105];
      const n = R.pick(pool), ds = H.divisors(n), form = R.int(0, 2);
      if (form === 0) {
        const corr = listTex(ds), wrongs = [];
        if (ds.length > 2) wrongs.push(listTex(ds.filter((_, i) => i !== 1)));
        for (const extra of [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]) {
          if (!ds.includes(extra) && extra < n) wrongs.push(listTex([...ds, extra].sort((a, b) => a - b)));
          if (wrongs.length >= 6) break;
        }
        const ch = H.choices(R, corr, wrongs);
        return { question: `$${n}$의 약수를 모두 고르세요.`, choices: ch.choices, answer: ch.answer, solution: `$${n}$의 약수는 ${corr}이다.` };
      }
      if (form === 1) {
        const non = [];
        for (let x = 2; x < n; x++) if (n % x !== 0) non.push(x);
        const w = R.pick(non.slice(0, 15)), pool4 = R.sample(ds, Math.min(4, ds.length));
        while (pool4.length < 4) pool4.push(ds[pool4.length % ds.length]);
        const ch = H.choices(R, '$' + w + '$', pool4.map(x => '$' + x + '$'));
        return { question: `다음 중 $${n}$의 약수가 아닌 것을 고르세요.`, choices: ch.choices, answer: ch.answer, solution: `$${n}$의 약수는 ${listTex(ds)}이므로 $${w}$${H.josa(w, '은는')} 약수가 아니다.` };
      }
      const sum = ds.reduce((a, b) => a + b, 0);
      return { question: `$${n}$의 모든 약수의 합을 구하세요.`, answer: sum, solution: `$${n}$의 약수는 ${listTex(ds)}이므로 그 합은 $${sum}$이다.` };
    }
  });


  T.push({
    id: 'factor02', gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const m = R.int(6, 19), L = R.int(8, 25) * 10;
        const cnt = Math.floor(L / m);
        const q = R.int(0, 1) === 0
          ? `$${L}$ 이하의 자연수 중 $${m}$의 배수는 모두 몇 개인지 구하세요.`
          : `$1$부터 $${L}$까지의 자연수 중에서 $${m}$의 배수의 개수를 구하세요.`;
        return { question: q, answer: cnt, solution: `$${L} = ${m} \\times ${cnt} + ${L % m}$이므로 $${L}$ 이하의 $${m}$의 배수는 $${cnt}$개이다.` };
      }
      if (form === 1) {
        const m = R.int(6, 19), L = R.int(8, 25) * 10;
        const cnt = Math.floor((L - 1) / m);
        return { question: `$${L}$보다 작은 자연수 중 $${m}$의 배수의 개수를 구하세요.`, answer: cnt, solution: `$${L}$보다 작은 자연수는 $${L - 1}$ 이하이므로 $${L - 1} = ${m} \\times ${cnt} + ${(L - 1) % m}$에서 $${m}$의 배수는 $${cnt}$개이다.` };
      }
      const m = R.int(7, 19), q = R.int(8, 18);
      const rem = R.pick([1, 2, 3, m - 3, m - 2, m - 1].filter(r => r > 0 && r < m && r * 2 !== m));
      const N = m * q + rem;
      const low = m * q, high = m * (q + 1);
      const ans = (N - low < high - N) ? low : high;
      return { question: `$${N}$에 가장 가까운 $${m}$의 배수를 구하세요.`, answer: ans, solution: `$${N}$ 주변의 $${m}$의 배수는 $${low}$, $${high}$이고, 각각의 차는 $${N - low}$, $${high - N}$이므로 가장 가까운 배수는 $${ans}$이다.` };
    }
  });


  T.push({
    id: 'factor03', gen(R) {
      const primes = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
      const comps = [6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 25, 26, 27, 28, 33, 34, 35, 38, 39, 45, 46, 49, 51, 55, 57, 62, 65, 77, 85, 91];
      const isP = R.int(0, 1) === 0;
      const n = isP ? R.pick(primes) : R.pick(comps);
      const ds = H.divisors(n), kind = isP ? '소수' : '합성수', other = isP ? '합성수' : '소수';
      const corr = `약수: ${listTex(ds)}, ${kind}`;
      const wrongs = [`약수: ${listTex(ds)}, ${other}`];
      if (isP) {
        for (const d of [2, 3, 7, 9]) if (d < n) wrongs.push(`약수: $1$, $${d}$, $${n}$, 합성수`);
        for (const d of [2, 3, 7]) if (d < n) wrongs.push(`약수: $1$, $${d}$, $${n}$, 소수`);
      } else {
        wrongs.push(`약수: $1$, $${n}$, 소수`);
        wrongs.push(`약수: $1$, $${n}$, 합성수`);
        if (ds.length > 3) wrongs.push(`약수: ${listTex(ds.filter((_, i) => i !== 1))}, 합성수`);
      }
      const ch = H.choices(R, corr, wrongs);
      return {
        question: `$${n}$의 약수를 모두 구하고, 소수인지 합성수인지 바르게 짝지은 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `$${n}$의 약수는 ${listTex(ds)}이므로 약수가 $${ds.length}$개이다. 따라서 $${n}$${H.josa(n, '은는')} ${kind}이다.`
      };
    }
  });


  ;


  T.push({
    id: 'factor05', gen(R) {
      const trues = [
        '$2$보다 큰 소수는 모두 홀수이다.',
        '$1$과 합성수가 아닌 자연수는 모두 소수이다.',
        '두 번째로 작은 합성수는 $6$이다.',
        '가장 작은 소수는 $2$이다.',
        '가장 작은 합성수는 $4$이다.',
        '소수의 약수는 $2$개이다.',
        '합성수의 약수는 $3$개 이상이다.',
        '짝수인 소수는 $2$뿐이다.',
        '$1$은 소수도 아니고 합성수도 아니다.',
        '$20$ 이하의 소수는 $8$개이다.',
        '$10$ 이하의 소수는 $4$개이다.',
        '$10$ 이하의 합성수는 $5$개이다.',
        '가장 작은 소수와 가장 작은 합성수의 합은 $6$이다.',
        '자연수는 $1$, 소수, 합성수로 이루어져 있다.'
      ];
      const falses = [
        '소수는 모두 홀수이다.',
        '합성수가 아닌 자연수는 모두 소수이다.',
        '자연수는 $1$과 소수로 이루어져 있다.',
        '가장 작은 합성수는 $6$이다.',
        '가장 작은 합성수는 $2$이다.',
        '가장 작은 소수는 $1$이다.',
        '소수가 아닌 자연수는 모두 합성수이다.',
        '$1$은 소수이고 합성수이다.',
        '소수 중에 약수가 $1$개인 수가 있다.',
        '소수의 약수는 $3$개이다.',
        '짝수는 모두 합성수이다.',
        '홀수는 모두 소수이다.',
        '두 소수의 곱은 항상 소수이다.',
        '$10$ 이하의 소수는 $5$개이다.',
        '합성수의 약수는 항상 $3$개이다.'
      ];
      const askTrue = R.int(0, 1) === 0;
      const corr = askTrue ? R.pick(trues) : R.pick(falses);
      const wrongs = R.sample(askTrue ? falses : trues, 4);
      const ch = H.choices(R, corr, wrongs);
      return {
        question: `다음 소수와 합성수에 대한 설명 중 ${askTrue ? '옳은' : '옳지 않은'} 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `$1$은 소수도 합성수도 아니며, 가장 작은 소수는 $2$(유일한 짝수 소수), 가장 작은 합성수는 $4$이다. 따라서 ${askTrue ? '옳은' : '옳지 않은'} 설명은 '${corr}'이다.`
      };
    }
  });


  T.push({
    id: 'factor06', gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const b = R.pick([2, 3, 5, 7, 11, 13, 17, 19, 23]), e = R.int(3, 7);
        const lhs = Array(e).fill(b).join(' \\times ');
        return {
          question: `다음 $\\square$ 안에 알맞은 수를 구하세요.\n$${lhs} = ${b}^{\\square}$`,
          answer: e,
          solution: `$${b}$${H.josa(b, '을를')} $${e}$번 곱하였으므로 지수는 $${e}$이다.`
        };
      }
      const ps = R.sample(PSMALL, R.int(2, 3)).sort((a, b) => a - b);
      const es = ps.map(() => R.int(1, 4));
      if (es.every(e => e === 1)) es[0] = R.int(2, 4);
      const expanded = [];
      ps.forEach((p, i) => { for (let k = 0; k < es[i]; k++) expanded.push(p); });
      const lhs = mulTex(expanded);
      const pairs = ps.map((p, i) => [p, es[i]]);
      const corr = '$' + H.factorTex(pairs) + '$';
      if (form === 1) {
        const wrongs = [
          '$' + ps.map((p, i) => `${p} \\times ${es[i]}`).join(' \\times ') + '$',
          '$' + H.factorTex(ps.map((p, i) => [p, es[i] + 1])) + '$',
          '$' + ps.map((p, i) => `${es[i]}^{${p}}`).join(' \\times ') + '$',
          '$' + H.factorTex(ps.map((p, i) => [p, Math.max(1, es[(i + 1) % es.length])])) + '$',
          '$' + H.factorTex(ps.map((p, i) => [p, es[i] === 1 ? 2 : es[i] - 1])) + '$'
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `$${lhs}$${H.josa(expanded[expanded.length - 1], '을를')} 거듭제곱으로 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `같은 수끼리 묶어 거듭제곱으로 나타내면 $${lhs} = ${H.factorTex(pairs)}$이다.`
        };
      }
      const sum = es.reduce((a, b) => a + b, 0);
      const vars = ['a', 'b', 'c'].slice(0, ps.length);
      const rhs = ps.map((p, i) => `${p}^{${vars[i]}}`).join(' \\times ');
      return {
        question: `$${lhs} = ${rhs}$일 때, 자연수 ${vars.map(v => '$' + v + '$').join(', ')}에 대하여 $${vars.join(' + ')}$의 값을 구하세요.`,
        answer: sum,
        solution: `$${lhs} = ${ps.map((p, i) => `${p}^{${es[i]}}`).join(' \\times ')}$이므로 ${vars.map((v, i) => `$${v} = ${es[i]}$`).join(', ')}이다. 따라서 합은 $${sum}$이다.`
      };
    }
  });


  T.push({
    id: 'factor07', gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const ps = R.sample(PSMALL, R.int(2, 3)).sort((a, b) => a - b);
        const es = ps.map(() => R.int(1, 4));
        if (es.every(e => e === 1)) es[0] = 3;
        const exp = [];
        ps.forEach((p, i) => { for (let k = 0; k < es[i]; k++) exp.push(p); });
        const pairs = ps.map((p, i) => [p, es[i]]);
        const corr = `$\\frac{1}{${H.factorTex(pairs)}}$`;
        const wrongs = [
          `$-${H.factorTex(pairs)}$`,
          `$\\frac{1}{${H.factorTex(ps.map((p, i) => [p, es[i] + 1]))}}$`,
          `$${H.factorTex(pairs)}$`,
          `$\\frac{1}{${ps.map((p, i) => `${es[i]}^{${p}}`).join(' \\times ')}}$`,
          `$\\frac{1}{${H.factorTex(ps.map((p, i) => [p, es[i] === 1 ? 2 : es[i] - 1]))}}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `다음 식을 거듭제곱으로 바르게 나타낸 것을 고르세요.\n$\\frac{1}{${mulTex(exp)}}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `분모의 같은 수끼리 거듭제곱으로 나타내면 $\\frac{1}{${H.factorTex(pairs)}}$이다.`
        };
      }
      if (form === 1) {
        const d = R.pick([3, 5, 7, 11, 13, 17]), n = R.pick([1, 2, 3, 4].filter(x => x < d && H.gcd(x, d) === 1));
        const e = R.int(3, 6);
        const fTex = `\\frac{${n}}{${d}}`;
        const lhs = Array(e).fill(fTex).join(' \\times ');
        const corr = `$\\left(${fTex}\\right)^{${e}}$`;
        const wrongs = [
          `$\\frac{${n}}{${d}^{${e}}}$`,
          `$\\left(${fTex}\\right)^{${e + 1}}$`,
          `$\\left(\\frac{${d}}{${n}}\\right)^{${e}}$`,
          `$\\frac{${n} \\times ${e}}{${d} \\times ${e}}$`,
          `$\\left(${fTex}\\right)^{${e - 1}}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `다음 식을 거듭제곱으로 바르게 나타낸 것을 고르세요.\n$${lhs}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${fTex}$${H.josa(n, '을를')} $${e}$번 곱한 것이므로 $\\left(${fTex}\\right)^{${e}}$이다.`
        };
      }
      const ps = R.sample([2, 3, 5, 7, 11], 2).sort((a, b) => a - b);
      const e1 = R.int(2, 4), e2 = R.int(2, 4);
      const terms = [...Array(e1).fill(`\\frac{1}{${ps[0]}}`), ...Array(e2).fill(`\\frac{1}{${ps[1]}}`)];
      const corr = `$\\left(\\frac{1}{${ps[0]}}\\right)^{${e1}} \\times \\left(\\frac{1}{${ps[1]}}\\right)^{${e2}}$`;
      const wrongs = [
        `$\\left(\\frac{1}{${ps[0]}}\\right)^{${e2}} \\times \\left(\\frac{1}{${ps[1]}}\\right)^{${e1}}$`,
        `$\\left(\\frac{1}{${ps[0]} \\times ${ps[1]}}\\right)^{${e1 + e2}}$`,
        `$\\left(\\frac{1}{${ps[0]}}\\right)^{${e1 + 1}} \\times \\left(\\frac{1}{${ps[1]}}\\right)^{${e2}}$`,
        `$${ps[0]}^{${e1}} \\times ${ps[1]}^{${e2}}$`
      ];
      const ch = H.choices(R, corr, wrongs);
      return {
        question: `다음 식을 거듭제곱으로 바르게 나타낸 것을 고르세요.\n$${terms.join(' \\times ')}$`,
        choices: ch.choices, answer: ch.answer,
        solution: `$\\frac{1}{${ps[0]}}$을 $${e1}$번, $\\frac{1}{${ps[1]}}$을 $${e2}$번 곱하였으므로 ${corr}이다.`
      };
    }
  });


  ;


  T.push({
    id: 'factor09', gen(R) {
      const isFrac = R.int(0, 1) === 0;
      if (!isFrac) {
        const b = R.int(2, 15), e = R.int(2, 20);
        if (b === e) return this.gen(R);
        const mode = R.int(0, 2);
        if (mode === 0) {
          const corr = `밑: $${b}$, 지수: $${e}$`;
          const wrongs = [
            `밑: $${e}$, 지수: $${b}$`,
            `밑: $${b}$, 지수: $${b * e}$`,
            `밑: $${b * e}$, 지수: $${e}$`,
            `밑: $${b + e}$, 지수: $${e}$`
          ];
          const ch = H.choices(R, corr, wrongs);
          return { question: `거듭제곱 $${b}^{${e}}$의 밑과 지수를 바르게 짝지은 것을 고르세요.`, choices: ch.choices, answer: ch.answer, solution: `$${b}^{${e}}$에서 밑은 $${b}$이고 지수는 $${e}$이다.` };
        }
        const askBase = mode === 1;
        return {
          question: `거듭제곱 $${b}^{${e}}$의 ${askBase ? '밑을' : '지수를'} 구하세요.`,
          answer: askBase ? b : e,
          solution: `$${b}^{${e}}$에서 밑은 $${b}$이고 지수는 $${e}$이다.`
        };
      }
      const d = R.int(3, 12), n = R.pick([1, 2, 3, 4, 5, 7].filter(x => x < d && H.gcd(x, d) === 1));
      const e = R.int(2, 9);
      const fTex = `\\frac{${n}}{${d}}`;
      const corr = `밑: $${fTex}$, 지수: $${e}$`;
      const wrongs = [
        `밑: $${e}$, 지수: $${fTex}$`,
        `밑: $${d}$, 지수: $${e}$`,
        `밑: $${n}$, 지수: $${e}$`,
        n === 1 ? `밑: $${fTex}$, 지수: $${d === e ? d + e : d}$` : `밑: $\\frac{${d}}{${n}}$, 지수: $${e}$`
      ];
      const ch = H.choices(R, corr, wrongs);
      return {
        question: `다음 거듭제곱에서 밑과 지수를 바르게 짝지은 것을 고르세요.\n$\\left(${fTex}\\right)^{${e}}$`,
        choices: ch.choices, answer: ch.answer,
        solution: `$\\left(${fTex}\\right)^{${e}}$에서 거듭제곱의 밑은 $${fTex}$이고 지수는 $${e}$이다.`
      };
    }
  });


  T.push({
    id: 'factor10', gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const p1 = R.pick([2, 3]), e1 = R.int(2, 3), p2 = R.pick([3, 5, 7, 11, 13].filter(x => x !== p1));
        const n = Math.pow(p1, e1) * p2;
        const lines = [];
        let cur = n;
        for (let i = 0; i < e1; i++) { lines.push(`$${p1}\\;)\\;${cur}$`); cur /= p1; }
        lines.push(`몫: $${cur}$`);
        const askA = R.int(0, 1) === 0;
        const expr = askA ? `${p1}^{a} \\times ${p2}` : `${p1}^{${e1}} \\times b`;
        const target = askA ? 'a' : 'b';
        const ans = askA ? e1 : p2;
        return {
          question: `다음은 $${n}$${H.josa(n, '을를')} 소인수분해 하는 과정입니다. $${n} = ${expr}$일 때, 자연수 $${target}$의 값을 구하세요.\n${lines.join('\n')}`,
          answer: ans,
          solution: `$${n}$${H.josa(n, '을를')} 소인수분해 하면 $${n} = ${p1}^{${e1}} \\times ${p2}$이므로 $${target} = ${ans}$이다.`
        };
      }
      if (form === 1) {
        const p1 = R.pick([2, 3, 5, 7]), p2 = R.pick([2, 3, 5].filter(x => x !== p1));
        const n = p1 * Math.pow(p2, 3);
        const n1 = n / p2, n2 = n1 / p2;
        return {
          question: `다음은 $${n}$${H.josa(n, '을를')} 소인수분해 하는 과정입니다. $a + b$의 값을 구하세요.\n$${n} = ${p2} \\times ${n1}$, $${n1} = ${p2} \\times ${n2}$, $${n2} = ${p2} \\times a$\n따라서 $${n} = a \\times b^{3}$`,
          answer: p1 + p2,
          solution: `$${n2} = ${p2} \\times ${p1}$이므로 $a = ${p1}$, $b = ${p2}$이다. 따라서 $a + b = ${p1 + p2}$이다.`
        };
      }
      const pool = [24, 28, 36, 40, 45, 48, 50, 54, 56, 60, 63, 72, 75, 80, 84, 85, 90, 96, 98, 108, 112, 120, 126, 132, 135, 140, 144, 150, 160, 168, 175, 180, 196, 200, 210, 225, 240, 252];
      const n = R.pick(pool), pairs = H.factor(n);
      const corr = '$' + H.factorTex(pairs) + '$';
      const wrongs = [
        '$' + H.factorTex(pairs.map(([p, e], i) => [p, i === 0 ? e + 1 : e])) + '$',
        '$' + H.factorTex(pairs.map(([p, e], i) => [p, i === pairs.length - 1 ? e + 1 : e])) + '$',
        '$' + pairs.map(([p, e]) => (e > 1 ? Math.pow(p, e) : p)).join(' \\times ') + '$',
        '$' + H.factorTex(pairs.map(([p, e]) => [p, e === 1 ? 2 : e - 1])) + '$',
        '$' + H.factorTex(pairs.map(([p, e], i) => [p, pairs[(i + 1) % pairs.length][1] + (pairs.length === 1 ? 1 : 0)])) + '$'
      ];
      const ch = H.choices(R, corr, wrongs);
      return {
        question: `$${n}$${H.josa(n, '을를')} 바르게 소인수분해 한 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `$${n}$${H.josa(n, '을를')} 소수의 곱으로 나타내면 $${n} = ${H.factorTex(pairs)}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'factor12', gen(R) {
      const makeSq = () => {
        const ps = R.sample([2, 3, 5, 7, 11, 13, 17, 19, 23], R.int(2, 3)).sort((a, b) => a - b);
        const pairs = ps.map(p => [p, R.pick([2, 4, 6, 8])]);
        return '$' + H.factorTex(pairs) + '$';
      };
      const makeNonSq = () => {
        const ps = R.sample([2, 3, 5, 7, 11, 13, 17, 19, 23], R.int(2, 4)).sort((a, b) => a - b);
        const es = ps.map(() => R.int(1, 6));
        if (es.every(e => e % 2 === 0)) es[R.int(0, es.length - 1)] += 1;
        return '$' + H.factorTex(ps.map((p, i) => [p, es[i]])) + '$';
      };
      const askSq = R.int(0, 1) === 0;
      const corr = askSq ? makeSq() : makeNonSq();
      const wrongs = [];
      for (let i = 0; i < 12 && wrongs.length < 5; i++) {
        const w = askSq ? makeNonSq() : makeSq();
        if (w !== corr && !wrongs.includes(w)) wrongs.push(w);
      }
      const ch = H.choices(R, corr, wrongs);
      return {
        question: `다음 중 어떤 자연수의 제곱인 수가 ${askSq ? '되는' : '아닌'} 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `어떤 자연수의 제곱인 수는 소인수분해 하였을 때 모든 소인수의 지수가 짝수여야 한다. 따라서 조건을 만족하는 것은 ${corr}이다.`
      };
    }
  });


  ;


  ;


  ;


  T.push({
    id: 'factor16', gen(R) {
      const form = R.int(0, 3);
      if (form === 0) {
        const p = R.pick([2, 3, 5, 7, 11, 13]), e = R.int(4, 15);
        return {
          question: `$${p}^{${e}}$의 약수의 개수를 구하세요.`,
          answer: e + 1,
          solution: `$${p}^{${e}}$의 약수의 개수는 지수에 $1$을 더한 $${e} + 1 = ${e + 1}$이다.`
        };
      }
      if (form === 1) {
        const ps = R.sample([2, 3, 5, 7, 11, 13], R.int(2, 3)).sort((a, b) => a - b);
        const es = ps.map(() => R.int(1, 5));
        if (es.every(e => e === 1)) es[0] = 2;
        const pairs = ps.map((p, i) => [p, es[i]]);
        const ans = es.reduce((acc, e) => acc * (e + 1), 1);
        const tex = H.factorTex(pairs);
        const calc = es.map(e => `\\left(${e} + 1\\right)`).join(' \\times ');
        return {
          question: `$${tex}$의 약수의 개수를 구하세요.`,
          answer: ans,
          solution: `$${tex}$의 약수의 개수는 $${calc} = ${ans}$이다.`
        };
      }
      if (form === 2) {
        const pool = [48, 54, 60, 72, 80, 84, 90, 96, 100, 108, 112, 120, 126, 135, 140, 144, 150, 160, 168, 180, 196, 200, 210, 216, 225, 240, 250, 252, 264, 270, 280, 300, 350, 360, 400, 450, 500, 968];
        const n = R.pick(pool), pairs = H.factor(n);
        const ans = pairs.reduce((acc, [, e]) => acc * (e + 1), 1);
        const calc = pairs.map(([, e]) => `\\left(${e} + 1\\right)`).join(' \\times ');
        return {
          question: `$${n}$의 약수의 개수를 구하세요.`,
          answer: ans,
          solution: `$${n} = ${H.factorTex(pairs)}$이므로 약수의 개수는 $${calc} = ${ans}$이다.`
        };
      }
      const aPool = [10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 32, 35, 36];
      const [a, b] = R.sample(aPool, 2);
      const n = a * b, pairs = H.factor(n);
      const ans = pairs.reduce((acc, [, e]) => acc * (e + 1), 1);
      const calc = pairs.map(([, e]) => `\\left(${e} + 1\\right)`).join(' \\times ');
      return {
        question: `$${a} \\times ${b}$의 약수의 개수를 구하세요.`,
        answer: ans,
        solution: `$${a} \\times ${b} = ${H.factorTex(pairs)}$이므로 약수의 개수는 $${calc} = ${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'factor17', gen(R) {
      const k = R.int(2, 3);
      const ps = R.sample([2, 3, 5, 7, 11], k).sort((a, b) => a - b);
      const es = ps.map(() => R.int(1, 5));
      const aIdx = R.int(0, k - 1);
      const aVal = es[aIdx];
      const total = es.reduce((acc, e) => acc * (e + 1), 1);
      const terms = ps.map((p, i) => {
        if (i === aIdx) return `${p}^{a}`;
        return es[i] === 1 ? `${p}` : `${p}^{${es[i]}}`;
      }).join(' \\times ');
      const lhs = ps.map((_, i) => i === aIdx ? `\\left(a + 1\\right)` : `\\left(${es[i]} + 1\\right)`).join(' \\times ');
      return {
        question: `$${terms}$의 약수의 개수가 $${total}$일 때, 자연수 $a$의 값을 구하세요.`,
        answer: aVal,
        solution: `약수의 개수가 $${total}$이므로 $${lhs} = ${total}$에서 $a + 1 = ${aVal + 1}$, 즉 $a = ${aVal}$이다.`
      };
    }
  });

  return {
    unit: 'm1_factor',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(FIX);
})(REGISTER, H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];
  const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
  const pw = (b, e) => (e === 1 ? String(b) : b + '^{' + e + '}');

  T.push({
    id: 'c1m1factorn001',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const n = R.int(12, 80);
        const d = H.divisors(n);
        const w = [];
        for (let i = 2; i < n && w.length < 8; i++) if (n % i !== 0) w.push(i);
        const ok = R.int(0, 1) === 0;
        if (ok) {
          const a = R.pick(d.slice(1, -1).length ? d.slice(1, -1) : d);
          const ch = H.choices(R, '$' + a + '$', w.map(x => '$' + x + '$'));
          return {
            question: `다음 중 $${n}$의 약수인 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$${n}$의 약수는 $${d.join(', ')}$이므로 약수인 것은 $${a}$이다.`
          };
        } else {
          const a = R.pick(w);
          const pool = d.length >= 4 ? d : [...d, n * 2, n * 3, n * 4];
          const ch = H.choices(R, '$' + a + '$', R.shuffle(pool).map(x => '$' + x + '$'));
          return {
            question: `다음 중 $${n}$의 약수가 아닌 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$${n}$의 약수는 $${d.join(', ')}$이므로 약수가 아닌 것은 $${a}$이다.`
          };
        }
      }
      if (m === 1) {
        const k = R.int(6, 19);
        const M = R.int(80, 250);
        const sub = R.int(0, 1);
        const lim = sub === 0 ? M : M - 1;
        const ans = Math.floor(lim / k);
        const txt = sub === 0 ? `$${M}$ 이하의 자연수 중` : `$${M}$보다 작은 자연수 중`;
        return {
          question: `${txt} $${k}$의 배수의 개수를 구하세요.`,
          answer: ans,
          solution: `$${k}\\times 1=${k}$, $${k}\\times 2=${2 * k}$, $\\cdots$, $${k}\\times ${ans}=${k * ans}$이므로 $${ans}$개이다.`
        };
      }
      const k = R.int(7, 19);
      const q = R.int(8, 25);
      const r = R.int(1, k - 1);
      if (2 * r === k) r = 1;
      const M = k * q + r;
      const n1 = k * q, n2 = k * (q + 1);
      const ans = M - n1 < n2 - M ? n1 : n2;
      return {
        question: `$${M}$에 가장 가까운 $${k}$의 배수를 구하세요.`,
        answer: ans,
        solution: `$${k}\\times ${q}=${n1}$, $${k}\\times ${q + 1}=${n2}$이므로 $${M}$에 가장 가까운 $${k}$의 배수는 $${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factorn002',
    gen(R) {
      const m = R.int(0, 3);
      const pr = [], cp = [];
      for (let i = 2; i <= 97; i++) (H.isPrime(i) ? pr : cp).push(i);
      if (m === 0) {
        const askP = R.int(0, 1) === 0;
        const a = R.pick(askP ? pr : cp);
        const w = R.sample(askP ? [...cp, 1] : [...pr, 1], 8);
        const ch = H.choices(R, '$' + a + '$', w.map(x => '$' + x + '$'));
        return {
          question: `다음 중 ${askP ? '소수' : '합성수'}인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: askP
            ? `$${a}$의 약수는 $1$, $${a}$뿐이므로 ${H.m(a, '은는')} 소수이다.`
            : `$${a}$의 약수는 $${H.divisors(a).join(', ')}$이므로 ${H.m(a, '은는')} 합성수이다.`
        };
      }
      if (m === 1) {
        const askP = R.int(0, 1) === 0;
        const k = R.int(1, 5);
        const pPick = R.sample(pr.slice(0, 20), askP ? k : 6 - k);
        const cPick = R.sample(cp.slice(0, 25), askP ? 5 - k : k);
        const box = R.shuffle([1, ...pPick, ...cPick]).sort((a, b) => a - b);
        const tList = box.filter(x => (askP ? H.isPrime(x) : x > 1 && !H.isPrime(x)));
        return {
          question: `다음 수 중에서 ${askP ? '소수' : '합성수'}의 개수를 구하세요.\n$${box.join(', ')}$`,
          answer: tList.length,
          solution: `$1$은 소수도 합성수도 아니므로 주어진 수 중 ${askP ? '소수' : '합성수'}는 $${tList.join(', ')}$의 $${tList.length}$개이다.`
        };
      }
      if (m === 2) {
        const b = R.int(15, 50);
        const askP = R.int(0, 1) === 0;
        const list = [];
        for (let i = 2; i <= b; i++) if (askP ? H.isPrime(i) : !H.isPrime(i)) list.push(i);
        return {
          question: `$1$부터 $${b}$까지의 자연수 중 ${askP ? '소수' : '합성수'}의 개수를 구하세요.`,
          answer: list.length,
          solution: `$1$부터 $${b}$까지의 자연수 중 ${askP ? '소수' : '합성수'}는 $${list.join(', ')}$의 $${list.length}$개이다.`
        };
      }
      const a = R.pick([10, 15, 20, 25, 30]);
      const b = a + R.pick([10, 15, 20]);
      const list = [];
      for (let i = a; i < b; i++) if (H.isPrime(i)) list.push(i);
      const sumAsk = R.int(0, 1) === 0;
      if (sumAsk) {
        const s = list.reduce((x, y) => x + y, 0);
        return {
          question: `$${a}$ 이상 $${b}$ 미만의 자연수 중에서 모든 소수의 합을 구하세요.`,
          answer: s,
          solution: `$${a}$ 이상 $${b}$ 미만의 소수는 $${list.join(', ')}$이므로 그 합은 $${s}$이다.`
        };
      }
      return {
        question: `$${a}$ 이상 $${b}$ 미만의 자연수 중에서 소수의 개수를 구하세요.`,
        answer: list.length,
        solution: `$${a}$ 이상 $${b}$ 미만의 소수는 $${list.join(', ')}$의 $${list.length}$개이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factorn003',
    gen(R) {
      const n = R.pick([10, 15, 20, 25, 30]);
      const pCnt = [];
      for (let i = 2; i <= n; i++) if (H.isPrime(i)) pCnt.push(i);
      const k = pCnt.length;
      const p0 = R.pick([3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]);
      const c0 = R.pick([9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57, 91]);
      const T_POOL = [
        `가장 작은 소수는 $2$이다.`,
        `가장 작은 합성수는 $4$이다.`,
        `$1$은 소수도 아니고 합성수도 아니다.`,
        `소수의 약수는 $2$개이다.`,
        `합성수의 약수는 $3$개 이상이다.`,
        `짝수인 소수는 $2$뿐이다.`,
        `$2$를 제외한 모든 소수는 홀수이다.`,
        `$2$보다 큰 모든 짝수는 합성수이다.`,
        `$${n}$ 이하의 소수는 $${k}$개이다.`,
        `${H.m(p0, '은는')} 약수가 $2$개뿐인 자연수이다.`,
        `${H.m(c0, '은는')} 홀수이지만 합성수이다.`,
        `자연수는 $1$, 소수, 합성수로 나눌 수 있다.`
      ];
      const F_POOL = [
        `가장 작은 소수는 $1$이다.`,
        `가장 작은 합성수는 $2$이다.`,
        `$1$은 소수이다.`,
        `모든 짝수는 합성수이다.`,
        `모든 홀수는 소수이다.`,
        ` 모든 소수는 홀수이다.`,
        `자연수는 소수와 합성수로만 이루어져 있다.`,
        `소수의 약수는 $1$개이다.`,
        `합성수의 약수는 항상 $3$개이다.`,
        `$${n}$ 이하의 소수는 $${k + 1}$개이다.`,
        `$${n}$ 이하의 소수는 $${k - 1}$개이다.`,
        `${H.m(c0, '은는')} 소수이다.`,
        `${H.m(p0, '은는')} 합성수이다.`
      ];
      const askTrue = R.int(0, 1) === 0;
      if (askTrue) {
        const ans = R.pick(T_POOL).trim();
        const wr = R.sample(F_POOL, 6).map(s => s.trim());
        const ch = H.choices(R, ans, wr);
        return {
          question: `다음 설명 중 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `옳은 설명은 '${ans}'이다.`
        };
      } else {
        const ans = R.pick(F_POOL).trim();
        const wr = R.sample(T_POOL, 6).map(s => s.trim());
        const ch = H.choices(R, ans, wr);
        return {
          question: `다음 설명 중 옳지 않은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `옳지 않은 설명은 '${ans}'이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1factorn004',
    gen(R) {
      const m = R.int(0, 3);
      if (m === 0) {
        const b = R.pick([2, 3, 5, 7, 11, 13, 17, 19]);
        const e = R.int(3, 6);
        const mul = Array(e).fill(b).join(' \\times ');
        if (R.int(0, 1) === 0) {
          return {
            question: `다음 $\\square$ 안에 알맞은 수를 구하세요.\n$${mul} = \\square^{${e}}$`,
            answer: b,
            solution: `$${b}$을 $${e}$번 곱하였으므로 $${mul} = ${b}^{${e}}$이다. 따라서 $\\square = ${b}$이다.`
          };
        }
        return {
          question: `다음 $\\square$ 안에 알맞은 수를 구하세요.\n$${mul} = ${b}^{\\square}$`,
          answer: e,
          solution: `$${b}$을 $${e}$번 곱하였으므로 $${mul} = ${b}^{${e}}$이다. 따라서 $\\square = ${e}$이다.`
        };
      }
      if (m === 1) {
        const [p1, p2] = R.sample([2, 3, 5, 7, 11, 13, 17], 2).sort((a, b) => a - b);
        const e1 = R.int(2, 4), e2 = R.int(2, 4);
        const mul = [...Array(e1).fill(p1), ...Array(e2).fill(p2)].join(' \\times ');
        return {
          question: `다음 등식을 만족시키는 두 자연수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.\n$${mul} = ${p1}^{a} \\times ${p2}^{b}$`,
          answer: e1 + e2,
          solution: `$${mul} = ${p1}^{${e1}} \\times ${p2}^{${e2}}$이므로 $a=${e1}$, $b=${e2}$이다. 따라서 $a+b=${e1 + e2}$이다.`
        };
      }
      if (m === 2) {
        const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11, 13], 3).sort((a, b) => a - b);
        const e1 = R.int(2, 4), e2 = R.int(1, 3), e3 = R.int(2, 4);
        const arr = R.shuffle([...Array(e1).fill(p1), ...Array(e2).fill(p2), ...Array(e3).fill(p3)]);
        const mul = arr.join(' \\times ');
        const corr = `$${pw(p1, e1)} \\times ${pw(p2, e2)} \\times ${pw(p3, e3)}$`;
        const wr = [
          `$${pw(p1, e1 + 1)} \\times ${pw(p2, e2)} \\times ${pw(p3, e3)}$`,
          `$${pw(p1, e1)} \\times ${pw(p2, e2 + 1)} \\times ${pw(p3, e3)}$`,
          `$${pw(p1, e1)} \\times ${pw(p2, e2)} \\times ${pw(p3, e3 - 1)}$`,
          `$${pw(p1, e3)} \\times ${pw(p2, e2)} \\times ${pw(p3, e1)}$`,
          `$${p1 * e1} \\times ${p2 * e2} \\times ${p3 * e3}$`,
          `$${pw(p1, e1 - 1)} \\times ${pw(p2, e2 + 1)} \\times ${pw(p3, e3)}$`
        ];
        const ch = H.choices(R, corr, wr);
        return {
          question: `다음을 거듭제곱으로 나타낸 것을 고르세요.\n$${mul}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${mul} = ${pw(p1, e1)} \\times ${pw(p2, e2)} \\times ${pw(p3, e3)}$이다.`
        };
      }
      const sub = R.int(0, 1);
      if (sub === 0) {
        const [p1, p2] = R.sample([2, 3, 5, 7, 11], 2).sort((a, b) => a - b);
        const e1 = R.int(2, 4), e2 = R.int(2, 4);
        const den = [...Array(e1).fill(p1), ...Array(e2).fill(p2)].join(' \\times ');
        const corr = `$\\frac{1}{${pw(p1, e1)} \\times ${pw(p2, e2)}}$`;
        const wr = [
          `$\\frac{1}{${pw(p1, e1 + 1)} \\times ${pw(p2, e2)}}$`,
          `$\\frac{1}{${pw(p1, e1)} \\times ${pw(p2, e2 - 1)}}$`,
          `$${pw(p1, e1)} \\times ${pw(p2, e2)}$`,
          `$\\frac{1}{${p1 * e1} \\times ${p2 * e2}}$`,
          `$\\frac{${e1 + e2}}{${p1} \\times ${p2}}$`
        ];
        const ch = H.choices(R, corr, wr);
        return {
          question: `다음을 거듭제곱으로 나타낸 것을 고르세요.\n$\\frac{1}{${den}}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{1}{${den}} = \\frac{1}{${pw(p1, e1)} \\times ${pw(p2, e2)}}$이다.`
        };
      }
      const p = R.pick([3, 5, 7, 11, 13, 17]);
      const a = R.pick([1, 2, 3, 5].filter(x => x < p && H.gcd(x, p) === 1));
      const e = R.int(3, 5);
      const mul = Array(e).fill(`\\frac{${a}}{${p}}`).join(' \\times ');
      const corr = `$\\left(\\frac{${a}}{${p}}\\right)^{${e}}$`;
      const wr = [
        `$\\left(\\frac{${a}}{${p}}\\right)^{${e + 1}}$`,
        `$\\left(\\frac{${a}}{${p}}\\right)^{${e - 1}}$`,
        `$\\frac{${a} \\times ${e}}{${p}}$`,
        `$\\frac{${a}}{${p} \\times ${e}}$`,
        `$\\left(\\frac{${p}}{${a}}\\right)^{${e}}$`
      ];
      const ch = H.choices(R, corr, wr);
      return {
        question: `다음을 거듭제곱으로 나타낸 것을 고르세요.\n$${mul}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${mul} = \\left(\\frac{${a}}{${p}}\\right)^{${e}}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factorn005',
    gen(R) {
      const m = R.int(0, 2);
      const PAIRS = [
        [2, 3, 8], [2, 4, 16], [2, 5, 32], [2, 6, 64], [2, 7, 128],
        [3, 2, 9], [3, 3, 27], [3, 4, 81], [3, 5, 243],
        [4, 2, 16], [4, 3, 64], [5, 2, 25], [5, 3, 125], [5, 4, 625],
        [6, 2, 36], [6, 3, 216], [7, 2, 49], [7, 3, 343],
        [8, 2, 64], [9, 2, 81], [10, 3, 1000], [11, 2, 121], [12, 2, 144], [13, 2, 169], [15, 2, 225]
      ];
      if (m === 0) {
        const [b, e, v] = R.pick(PAIRS);
        return {
          question: `${H.m(v, '을를')} $${b}$의 거듭제곱 $${b}^{n}$으로 나타낼 때, 자연수 $n$의 값을 구하세요.`,
          answer: e,
          solution: `$${v} = ${Array(e).fill(b).join(' \\times ')} = ${b}^{${e}}$이므로 $n=${e}$이다.`
        };
      }
      if (m === 1) {
        const [b, e, v] = R.pick(PAIRS);
        const corr = `$\\left(\\frac{1}{${b}}\\right)^{${e}}$`;
        const wr = [
          `$\\left(\\frac{1}{${b}}\\right)^{${e + 1}}$`,
          `$\\left(\\frac{1}{${b}}\\right)^{${e === 2 ? 4 : e - 1}}$`,
          `$\\frac{1}{${b} \\times ${e}}$`,
          `$\\left(\\frac{1}{${e}}\\right)^{${b}}$`,
          `$${b}^{${e}}$`
        ];
        const ch = H.choices(R, corr, wr);
        return {
          question: `다음 수를 $\\frac{1}{${b}}$의 거듭제곱으로 나타낸 것을 고르세요.\n$\\frac{1}{${v}}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{1}{${v}} = \\left(\\frac{1}{${b}}\\right)^{${e}}$이다.`
        };
      }
      const [b, e, v] = R.pick(PAIRS);
      const wPairs = R.sample(PAIRS.filter(x => x[0] !== b), 5);
      const corr = `$${b}^{${e}} = ${v}$`;
      const wr = wPairs.map(([wb, we, wv], idx) =>
        idx % 2 === 0 ? `$${wb}^{${we}} = ${wb * we}$` : `$${wb}^{${we}} = ${wv + wb}$`
      );
      const ch = H.choices(R, corr, wr);
      return {
        question: `다음 등식 중 옳은 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${b}^{${e}} = ${Array(e).fill(b).join(' \\times ')} = ${v}$이므로 옳은 것은 $${b}^{${e}} = ${v}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factorn006',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const b = R.int(2, 19);
        const e = R.int(2, 25);
        if (b === e) e++;
        const sub = R.int(0, 2);
        if (sub === 0) {
          return {
            question: `다음 거듭제곱의 밑을 구하세요.\n$${b}^{${e}}$`,
            answer: b,
            solution: `$${b}^{${e}}$에서 곱하는 수가 $${b}$이므로 밑은 $${b}$이다.`
          };
        }
        if (sub === 1) {
          return {
            question: `다음 거듭제곱의 지수를 구하세요.\n$${b}^{${e}}$`,
            answer: e,
            solution: `$${b}^{${e}}$에서 $${b}$이 곱해진 횟수가 $${e}$이므로 지수는 $${e}$이다.`
          };
        }
        return {
          question: `거듭제곱 $${b}^{${e}}$의 밑을 $a$, 지수를 $b$라 할 때, $a+b$의 값을 구하세요.`,
          answer: b + e,
          solution: `$${b}^{${e}}$의 밑은 $a=${b}$, 지수는 $b=${e}$이므로 $a+b=${b + e}$이다.`
        };
      }
      if (m === 1) {
        const d = R.int(3, 15);
        const n = R.pick([1, 2, 3, 4, 5, 7].filter(x => x < d && H.gcd(x, d) === 1));
        const e = R.int(2, 12);
        const sub = R.int(0, 1);
        if (sub === 0) {
          return {
            question: `다음 거듭제곱의 지수를 구하세요.\n$\\left(\\frac{${n}}{${d}}\\right)^{${e}}$`,
            answer: e,
            solution: `$\\left(\\frac{${n}}{${d}}\\right)^{${e}}$에서 밑은 $\\frac{${n}}{${d}}$이고 지수는 $${e}$이다.`
          };
        }
        const corr = `$\\frac{${n}}{${d}}$`;
        const wr = [`$${e}$`, `$\\frac{${d}}{${n}}$`, `$${n}$`, `$${d}$`, `$\\frac{${n}}{${e}}$`];
        const ch = H.choices(R, corr, wr);
        return {
          question: `다음 거듭제곱의 밑을 고르세요.\n$\\left(\\frac{${n}}{${d}}\\right)^{${e}}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\left(\\frac{${n}}{${d}}\\right)^{${e}}$에서 곱하는 수가 $\\frac{${n}}{${d}}$이므로 밑은 $\\frac{${n}}{${d}}$이다.`
        };
      }
      const b1 = R.int(2, 12), e1 = R.int(2, 15);
      const b2 = R.int(2, 12), e2 = R.int(2, 15);
      return {
        question: `$${b1}^{${e1}}$의 밑을 $a$, $${b2}^{${e2}}$의 지수를 $b$라 할 때, $a+b$의 값을 구하세요.`,
        answer: b1 + e2,
        solution: `$${b1}^{${e1}}$의 밑은 $a=${b1}$이고, $${b2}^{${e2}}$의 지수는 $b=${e2}$이므로 $a+b=${b1 + e2}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factorn007',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const [p1, p2] = R.sample([2, 3, 5, 7, 11, 13, 17, 19], 2).sort((a, b) => a - b);
        const e1 = R.int(2, 4);
        const N = Math.pow(p1, e1) * p2;
        if (R.int(0, 1) === 0) {
          return {
            question: `다음은 자연수 ${H.m(N, '을를')} 소인수분해 한 것이다. $\\square$ 안에 알맞은 수를 구하세요.\n$${N} = ${p1}^{\\square} \\times ${p2}$`,
            answer: e1,
            solution: `$${N} = ${p1}^{${e1}} \\times ${p2}$이므로 $\\square = ${e1}$이다.`
          };
        }
        return {
          question: `다음은 자연수 ${H.m(N, '을를')} 소인수분해 한 것이다. $\\square$ 안에 알맞은 소수를 구하세요.\n$${N} = ${p1}^{${e1}} \\times \\square$`,
          answer: p2,
          solution: `$${N} = ${p1}^{${e1}} \\times ${p2}$이므로 $\\square = ${p2}$이다.`
        };
      }
      if (m === 1) {
        const [p1, p2] = R.sample([2, 3, 5, 7, 11], 2).sort((a, b) => a - b);
        const e1 = R.int(1, 4), e2 = R.int(1, 3);
        const N = Math.pow(p1, e1) * Math.pow(p2, e2);
        return {
          question: `${H.m(N, '을를')} 소인수분해 하면 $${p1}^{a} \\times ${p2}^{b}$일 때, 자연수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.`,
          answer: e1 + e2,
          solution: `$${N} = ${H.factorTex(H.factor(N))}$이므로 $a=${e1}$, $b=${e2}$이다. 따라서 $a+b=${e1 + e2}$이다.`
        };
      }
      const pList = R.sample([2, 3, 5, 7, 11, 13], 3).sort((a, b) => a - b);
      const e1 = R.int(1, 3), e2 = R.int(1, 2), e3 = 1;
      const N = Math.pow(pList[0], e1) * Math.pow(pList[1], e2) * pList[2];
      const f = H.factor(N);
      const corr = '$' + H.factorTex(f) + '$';
      const wr = [
        '$' + H.factorTex([[pList[0], e1 + 1], [pList[1], e2], [pList[2], e3]]) + '$',
        '$' + H.factorTex([[pList[0], e1], [pList[1], e2 + 1], [pList[2], e3]]) + '$',
        '$' + H.factorTex([[pList[0], e1], [pList[1], e2], [pList[2], e3 + 1]]) + '$',
        '$' + H.factorTex([[pList[0], e1 + 2], [pList[1], e2]]) + '$',
        '$' + H.factorTex([[pList[0], e2], [pList[1], e1 + 1], [pList[2], e3]]) + '$'
      ];
      const ch = H.choices(R, corr, wr);
      return {
        question: `다음 수를 소인수분해한 것을 고르세요.\n$${N}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N}$을 소인수분해하면 $${H.factorTex(f)}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factorn008',
    gen(R) {
      const m = R.int(0, 2);
      const k = R.int(2, 3);
      const ps = R.sample([2, 3, 5, 7, 11, 13, 17, 19, 23], k).sort((a, b) => a - b);
      const es = ps.map((p, i) => (p <= 5 && i === 0 ? R.int(1, 3) : p <= 7 ? R.int(1, 2) : 1));
      let N = 1;
      for (let i = 0; i < k; i++) N *= Math.pow(ps[i], es[i]);
      const fTex = H.factorTex(H.factor(N));
      if (m === 0) {
        const sum = ps.reduce((a, b) => a + b, 0);
        return {
          question: `${H.m(N, '을를')} 소인수분해 하여 $${N}$의 모든 소인수의 합을 구하세요.`,
          answer: sum,
          solution: `$${N} = ${fTex}$이므로 소인수는 $${ps.join(', ')}$이다. 따라서 모든 소인수의 합은 $${sum}$이다.`
        };
      }
      if (m === 1) {
        const mx = ps[ps.length - 1];
        return {
          question: `자연수 $${N}$의 소인수 중에서 가장 큰 수를 구하세요.`,
          answer: mx,
          solution: `$${N} = ${fTex}$이므로 소인수는 $${ps.join(', ')}$이고, 가장 큰 소인수는 $${mx}$이다.`
        };
      }
      const otherP = P.filter(x => !ps.includes(x));
      const notPrime = [4, 6, 8, 9, 12, 15].filter(x => N % x === 0);
      const ok = R.int(0, 1) === 0;
      if (ok) {
        const a = R.pick(ps);
        const w = [...otherP, ...notPrime, 1].slice(0, 8);
        const ch = H.choices(R, '$' + a + '$', w.map(x => '$' + x + '$'));
        return {
          question: `다음 중 $${N}$의 소인수인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${N} = ${fTex}$이므로 소인수는 $${ps.join(', ')}$이다.`
        };
      } else {
        const ps3 = R.sample([2, 3, 5, 7, 11, 13, 17], 4).sort((a, b) => a - b);
        const N2 = ps3[0] * ps3[1] * ps3[2] * ps3[3];
        const a = R.pick(P.filter(x => !ps3.includes(x)));
        const ch = H.choices(R, '$' + a + '$', ps3.map(x => '$' + x + '$'));
        return {
          question: `다음 중 $${N2}$의 소인수가 아닌 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${N2} = ${H.factorTex(H.factor(N2))}$이므로 소인수는 $${ps3.join(', ')}$이고, $${a}$은 소인수가 아니다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1factorn009',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11, 13], 3).sort((a, b) => a - b);
        const e1 = R.pick([2, 4, 6]), e2 = R.pick([2, 4]);
        const corr = `$${p1}^{${e1}} \\times ${p2}^{${e2}}$`;
        const wr = [
          `$${p1}^{${e1 + 1}} \\times ${p2}^{${e2}}$`,
          `$${p1}^{${e1}} \\times ${p2}^{${e2 + 1}}$`,
          `$${p1}^{${e1 - 1}} \\times ${p2}^{${e2}} \\times ${p3}^{2}$`,
          `$${p1}^{${e1}} \\times ${p2}^{${e2}} \\times ${p3}^{3}$`,
          `$${p1}^{3} \\times ${p2}^{5}$`
        ];
        const ch = H.choices(R, corr, wr);
        return {
          question: `다음 중 어떤 자연수의 제곱인 수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `소인수의 지수가 모두 짝수인 수가 어떤 자연수의 제곱이므로 ${corr}이다.`
        };
      }
      if (m === 1) {
        const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11, 13, 17], 3).sort((a, b) => a - b);
        const oddCount = R.int(1, 2);
        const e1 = R.pick([1, 3]), e2 = oddCount === 2 ? R.pick([1, 3]) : R.pick([2, 4]), e3 = R.pick([2, 4]);
        const pairs = R.shuffle([[p1, e1], [p2, e2], [p3, e3]]).sort((a, b) => a[0] - b[0]);
        const tex = H.factorTex(pairs);
        let ans = 1;
        const odds = [];
        for (const [p, e] of pairs) if (e % 2 === 1) { ans *= p; odds.push(p); }
        return {
          question: `${H.m(tex, '에')} 자연수를 곱하여 어떤 자연수의 제곱이 되게 하려고 할 때, 곱해야 할 가장 작은 자연수를 구하세요.`,
          answer: ans,
          solution: `소인수의 지수가 모두 짝수가 되어야 하고 지수가 홀수인 소인수는 $${odds.join(', ')}$이므로 곱해야 할 가장 작은 자연수는 $${ans}$이다.`
        };
      }
      const sq = R.pick([2, 3, 4, 5, 6, 7]);
      const kList = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 21, 22, 30];
      const ans = R.pick(kList);
      const N = sq * sq * ans;
      const fTex = H.factorTex(H.factor(N));
      return {
        question: `${H.m(N, '에')} 자연수를 곱하여 어떤 자연수의 제곱이 되도록 할 때, 곱해야 하는 가장 작은 자연수를 구하세요.`,
        answer: ans,
        solution: `$${N} = ${fTex}$이므로 소인수의 지수가 모두 짝수가 되도록 곱해야 하는 가장 작은 자연수는 $${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factorn010',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11, 13], 3).sort((a, b) => a - b);
        const oddCount = R.int(1, 2);
        const e1 = R.pick([1, 3, 5]), e2 = oddCount === 2 ? R.pick([1, 3]) : R.pick([2, 4]), e3 = R.pick([2, 4]);
        const pairs = R.shuffle([[p1, e1], [p2, e2], [p3, e3]]).sort((a, b) => a[0] - b[0]);
        const tex = H.factorTex(pairs);
        let ans = 1;
        const odds = [];
        for (const [p, e] of pairs) if (e % 2 === 1) { ans *= p; odds.push(p); }
        return {
          question: `${H.m(tex, '을를')} 자연수로 나누어 어떤 자연수의 제곱이 되게 할 때, 나누어야 할 가장 작은 자연수를 구하세요.`,
          answer: ans,
          solution: `지수가 홀수인 소인수는 $${odds.join(', ')}$이므로 나누어야 할 가장 작은 자연수는 $${ans}$이다.`
        };
      }
      if (m === 1) {
        const sq = R.pick([2, 3, 4, 5, 6, 7, 8]);
        const ans = R.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 21]);
        const N = sq * sq * ans;
        const fTex = H.factorTex(H.factor(N));
        return {
          question: `${H.m(N, '을를')} 자연수 $x$로 나누어 어떤 자연수의 제곱이 되도록 할 때, 가장 작은 자연수 $x$의 값을 구하세요.`,
          answer: ans,
          solution: `$${N} = ${fTex}$이므로 소인수의 지수가 모두 짝수가 되도록 하는 가장 작은 자연수는 $x=${ans}$이다.`
        };
      }
      const b = R.pick([2, 3, 4, 5, 6]);
      const a = R.pick([2, 3, 5, 6, 7, 10, 11, 13, 15]);
      const N = b * b * a;
      const fTex = H.factorTex(H.factor(N));
      return {
        question: `$\\frac{${N}}{a} = b^{2}$을 만족시키는 가장 작은 자연수 $a$와 그때의 자연수 $b$에 대하여 $a+b$의 값을 구하세요.`,
        answer: a + b,
        solution: `$${N} = ${fTex}$이므로 가장 작은 자연수는 $a=${a}$이고, 이때 $b^{2}=${b * b}$에서 $b=${b}$이다. 따라서 $a+b=${a + b}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factorn011',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const [p1, p2] = R.sample([2, 3, 5, 7, 11], 2).sort((a, b) => a - b);
        const e1 = R.int(2, 3), e2 = R.int(2, 3);
        const p3 = R.pick([2, 3, 5, 7, 11, 13].filter(x => x !== p1 && x !== p2));
        const target = `${pw(p1, e1)} \\times ${pw(p2, e2)}`;
        const divs = [];
        for (let i = 0; i <= e1; i++) {
          for (let j = 0; j <= e2; j++) {
            if (i === 0 && j === 0) divs.push('1');
            else if (i === 0) divs.push(pw(p2, j));
            else if (j === 0) divs.push(pw(p1, i));
            else divs.push(`${pw(p1, i)} \\times ${pw(p2, j)}`);
          }
        }
        const wr = [
          pw(p1, e1 + 1),
          pw(p2, e2 + 1),
          `${pw(p1, e1 + 1)} \\times ${p2}`,
          `${p1} \\times ${pw(p2, e2 + 1)}`,
          `${p1} \\times ${p2} \\times ${p3}`,
          `${pw(p1, 2)} \\times ${p3}`
        ];
        const askOk = R.int(0, 1) === 0;
        if (askOk) {
          const c = '$' + R.pick(divs) + '$';
          const ch = H.choices(R, c, wr.map(x => '$' + x + '$'));
          return {
            question: `다음 중 $${target}$의 약수인 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$${target}$의 약수는 ($${pw(p1, e1)}$의 약수)$\\times$($${pw(p2, e2)}$의 약수) 꼴이므로 ${c}이다.`
          };
        } else {
          const c = '$' + R.pick(wr) + '$';
          const ch = H.choices(R, c, R.sample(divs, 6).map(x => '$' + x + '$'));
          return {
            question: `다음 중 $${target}$의 약수가 아닌 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$${target}$의 약수는 ($${pw(p1, e1)}$의 약수)$\\times$($${pw(p2, e2)}$의 약수) 꼴이므로 약수가 아닌 것은 ${c}이다.`
          };
        }
      }
      if (m === 1) {
        const [p1, p2] = R.sample([2, 3, 5, 7], 2).sort((a, b) => a - b);
        const e1 = R.int(1, 3), e2 = R.int(1, 2);
        const N = Math.pow(p1, e1) * Math.pow(p2, e2);
        const d = H.divisors(N);
        const sum = d.reduce((a, b) => a + b, 0);
        return {
          question: `$${pw(p1, e1)} \\times ${pw(p2, e2)}$의 모든 약수의 합을 구하세요.`,
          answer: sum,
          solution: `$${pw(p1, e1)} \\times ${pw(p2, e2)} = ${N}$의 약수는 $${d.join(', ')}$이므로 그 합은 $${sum}$이다.`
        };
      }
      const [p1, p2] = R.sample([2, 3, 5, 7, 11, 13], 2).sort((a, b) => a - b);
      const e1 = R.int(2, 4), e2 = R.int(1, 2);
      const N = Math.pow(p1, e1) * Math.pow(p2, e2);
      const d = H.divisors(N);
      const ans = d[d.length - 2];
      return {
        question: `자연수 ${H.m(N, '을를')} 소인수분해 하여 약수를 구할 때, $${N}$의 약수 중에서 두 번째로 큰 수를 구하세요.`,
        answer: ans,
        solution: `$${N} = ${H.factorTex(H.factor(N))}$의 약수는 $${d.join(', ')}$이므로 두 번째로 큰 약수는 $${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factorn012',
    gen(R) {
      const m = R.int(0, 3);
      if (m === 0) {
        const p = R.pick([2, 3, 5, 7, 11, 13]);
        const e = R.int(4, 15);
        return {
          question: `다음 수의 약수의 개수를 구하세요.\n$${p}^{${e}}$`,
          answer: e + 1,
          solution: `$${p}^{${e}}$의 약수의 개수는 $${e}+1=${e + 1}$이다.`
        };
      }
      if (m === 1) {
        const k = R.int(2, 3);
        const ps = R.sample([2, 3, 5, 7, 11, 13, 17, 19], k).sort((a, b) => a - b);
        const es = ps.map(() => R.int(1, 4));
        const pairs = ps.map((p, i) => [p, es[i]]);
        const tex = H.factorTex(pairs);
        const ans = es.reduce((a, b) => a * (b + 1), 1);
        const fStr = es.map(e => `(${e}+1)`).join(' \\times ');
        return {
          question: `다음 수의 약수의 개수를 구하세요.\n$${tex}$`,
          answer: ans,
          solution: `$${tex}$의 약수의 개수는 $${fStr} = ${ans}$이다.`
        };
      }
      if (m === 2) {
        const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11, 13], 3).sort((a, b) => a - b);
        const e1 = R.int(1, 4), e2 = R.int(1, 3), e3 = R.int(0, 1);
        const N = Math.pow(p1, e1) * Math.pow(p2, e2) * Math.pow(p3, e3);
        const f = H.factor(N);
        const ans = f.reduce((a, [, e]) => a * (e + 1), 1);
        const fStr = f.map(([, e]) => `(${e}+1)`).join(' \\times ');
        return {
          question: `다음 수의 약수의 개수를 구하세요.\n$${N}$`,
          answer: ans,
          solution: `$${N} = ${H.factorTex(f)}$이므로 약수의 개수는 $${fStr} = ${ans}$이다.`
        };
      }
      const A = R.pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25]);
      const B = R.pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25]);
      const N = A * B;
      const f = H.factor(N);
      const ans = f.reduce((a, [, e]) => a * (e + 1), 1);
      const fStr = f.map(([, e]) => `(${e}+1)`).join(' \\times ');
      return {
        question: `다음 수의 약수의 개수를 구하세요.\n$${A} \\times ${B}$`,
        answer: ans,
        solution: `$${A} \\times ${B} = ${H.factorTex(f)}$이므로 약수의 개수는 $${fStr} = ${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factorn013',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const [p1, p2] = R.sample([2, 3, 5, 7, 11, 13], 2).sort((a, b) => a - b);
        const a = R.int(1, 6), e2 = R.int(1, 5);
        const cnt = (a + 1) * (e2 + 1);
        const first = R.int(0, 1) === 0;
        const expr = first ? `${p1}^{a} \\times ${pw(p2, e2)}` : `${pw(p1, e2)} \\times ${p2}^{a}`;
        return {
          question: `$${expr}$의 약수의 개수가 $${cnt}$일 때, 자연수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `$(a+1) \\times (${e2}+1) = ${cnt}$에서 $a+1 = ${a + 1}$이므로 $a=${a}$이다.`
        };
      }
      if (m === 1) {
        const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11, 13], 3).sort((a, b) => a - b);
        const e1 = R.int(1, 4), e2 = R.int(1, 4), a = R.int(1, 5);
        const cnt = (e1 + 1) * (e2 + 1) * (a + 1);
        const pos = R.int(0, 2);
        const t1 = pos === 0 ? `${p1}^{a}` : pw(p1, e1);
        const t2 = pos === 1 ? `${p2}^{a}` : pw(p2, pos === 0 ? e1 : e2);
        const t3 = pos === 2 ? `${p3}^{a}` : pw(p3, e2);
        const expr = `${t1} \\times ${t2} \\times ${t3}`;
        return {
          question: `$${expr}$의 약수의 개수가 $${cnt}$일 때, 자연수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `$(${e1}+1) \\times (${e2}+1) \\times (a+1) = ${cnt}$에서 $a+1 = ${a + 1}$이므로 $a=${a}$이다.`
        };
      }
      const p1 = R.pick([2, 3, 5]);
      const p2 = R.pick([3, 5, 7, 11].filter(x => x !== p1));
      const e1 = R.int(1, 3), a = R.int(1, 5);
      const K = Math.pow(p1, e1);
      const cnt = (e1 + 1) * (a + 1);
      return {
        question: `$${K} \\times ${p2}^{a}$의 약수의 개수가 $${cnt}$일 때, 자연수 $a$의 값을 구하세요.`,
        answer: a,
        solution: `$${K} \\times ${p2}^{a} = ${pw(p1, e1)} \\times ${p2}^{a}$이므로 $(${e1}+1) \\times (a+1) = ${cnt}$에서 $a+1=${a + 1}$, $a=${a}$이다.`
      };
    }
  });

  return {
    unit: 'm1_factor',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1factorn001", "c1m1factorn002", "c1m1factorn003", "c1m1factorn004", "c1m1factorn007", "c1m1factorn008", "c2m1factorn009", "c1m1factorn010", "c1m1factorn011", "c1m1factorn012", "c1m1factorn013"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];

  T.push({
    id: 'c1m1factor01',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const n = R.int(12, 96);
        const divs = H.divisors(n);
        const ans = divs.length;
        return {
          question: `다음 수의 약수의 개수를 구하세요.\n$${n}$`,
          answer: ans,
          solution: `${H.m(n, '의')} 약수는 $${divs.join(', ')}$이므로 모두 $${ans}$개이다.`
        };
      } else if (mode === 2) {
        const n = R.int(10, 50);
        const divs = H.divisors(n);
        const ans = divs.reduce((a, b) => a + b, 0);
        return {
          question: `다음 수의 모든 약수의 합을 구하세요.\n$${n}$`,
          answer: ans,
          solution: `${H.m(n, '의')} 약수는 $${divs.join(', ')}$이므로 그 합은 $${ans}$이다.`
        };
      } else {
        const k = R.int(6, 19);
        const lim = R.pick([80, 90, 100, 120, 150, 200]);
        const ans = Math.floor(lim / k);
        return {
          question: `$${lim}$ 이하의 자연수 중 다음 수의 배수의 개수를 구하세요.\n$${k}$`,
          answer: ans,
          solution: `$${lim} \\div ${k} = ${ans}\\cdots${lim % k}$이므로 ${H.m(k, '의')} 배수는 $${ans}$개이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1factor02',
    gen(R) {
      const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
      const comps = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 45, 49, 51, 55, 57, 63, 65, 77, 81, 85, 87, 91, 93, 95];
      const mode = R.int(1, 3);
      if (mode === 1) {
        const p = R.pick(primes);
        const w = R.sample(comps, 6).map(x => `$${x}$`);
        const ch = H.choices(R, `$${p}$`, w);
        return {
          question: `다음 수 중에서 소수를 고르세요.\n${ch.choices.join(', ')}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${H.m(p, '은는')} $1$과 자기 자신만을 약수로 가지므로 소수이다.`
        };
      } else if (mode === 2) {
        const c = R.pick(comps);
        const w = R.sample(primes, 6).map(x => `$${x}$`);
        const ch = H.choices(R, `$${c}$`, w);
        return {
          question: `다음 수 중에서 합성수를 고르세요.\n${ch.choices.join(', ')}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${H.m(c, '은는')} 약수가 $3$개 이상이므로 합성수이다.`
        };
      } else {
        const a = R.int(5, 25);
        const b = a + R.int(12, 25);
        const ps = primes.filter(x => x >= a && x <= b);
        return {
          question: `$${a}$ 이상 $${b}$ 이하의 자연수 중에서 소수의 개수를 구하세요.\n$${a}, ${a + 1}, \\cdots, ${b}$`,
          answer: ps.length,
          solution: `$${a}$ 이상 $${b}$ 이하의 소수는 $${ps.join(', ')}$이므로 모두 $${ps.length}$개이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1factor03',
    gen(R) {
      const mode = R.int(1, 3);
      const ps = R.sample([2, 3, 5, 7, 11, 13], 2).sort((a, b) => a - b);
      const p = ps[0], q = ps[1];
      const a = R.int(2, 4), b = R.int(2, 4);
      if (mode === 1) {
        const expr = [...Array(a).fill(p), ...Array(b).fill(q)].join(' \\times ');
        const ans = `$${p}^{${a}} \\times ${q}^{${b}}$`;
        const w = [
          `$${p}^{${b}} \\times ${q}^{${a}}$`,
          `$${p}^{${a + 1}} \\times ${q}^{${b}}$`,
          `$${p}^{${a}} \\times ${q}^{${b + 1}}$`,
          `$${a}^{${p}} \\times ${b}^{${q}}$`,
          `$${p * a} \\times ${q * b}$`,
          `$${p}^{${a - 1}} \\times ${q}^{${b}}$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음을 거듭제곱으로 나타낸 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${H.m(p, '을를')} $${a}$번, ${H.m(q, '을를')} $${b}$번 곱하였으므로 ${ans}이다.`
        };
      } else if (mode === 2) {
        const expr = `\\frac{1}{${[...Array(a).fill(p), ...Array(b).fill(q)].join(' \\times ')}}`;
        const ans = `$\\frac{1}{${p}^{${a}} \\times ${q}^{${b}}}$`;
        const w = [
          `$\\frac{1}{${p}^{${b}} \\times ${q}^{${a}}}$`,
          `$\\frac{1}{${p}^{${a + 1}} \\times ${q}^{${b}}}$`,
          `$\\frac{1}{${p}^{${a}} \\times ${q}^{${b + 1}}}$`,
          `$${p}^{${a}} \\times ${q}^{${b}}$`,
          `$\\frac{1}{${a}^{${p}} \\times ${b}^{${q}}}$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음을 거듭제곱으로 나타낸 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `분모에 ${H.m(p, '을를')} $${a}$번, ${H.m(q, '을를')} $${b}$번 곱하였으므로 ${ans}이다.`
        };
      } else {
        const expr = Array(a).fill(`\\frac{${p}}{${q}}`).join(' \\times ');
        const ans = `$\\left(\\frac{${p}}{${q}}\\right)^{${a}}$`;
        const w = [
          `$\\left(\\frac{${q}}{${p}}\\right)^{${a}}$`,
          `$\\left(\\frac{${p}}{${q}}\\right)^{${a + 1}}$`,
          `$\\frac{${p}}{${q}^{${a}}}$`,
          `$\\frac{${p}^{${a}}}{${q}}$`,
          `$\\left(\\frac{${p}}{${q}}\\right)^{${a - 1}}$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음을 거듭제곱으로 나타낸 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${p}}{${q}}$${H.josa(`\\frac{${p}}{${q}}`, '을를')} $${a}$번 곱하였으므로 ${ans}이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1factor04',
    gen(R) {
      const pairs = [
        [2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [2, 8],
        [3, 2], [3, 3], [3, 4], [3, 5],
        [4, 2], [4, 3], [4, 4],
        [5, 2], [5, 3], [5, 4],
        [6, 2], [6, 3],
        [7, 2], [7, 3],
        [8, 2], [9, 2], [10, 2], [10, 3], [10, 4], [11, 2], [12, 2], [13, 2], [15, 2]
      ];
      const [b, e] = R.pick(pairs);
      const val = Math.pow(b, e);
      const mode = R.int(1, 3);
      if (mode === 1) {
        return {
          question: `다음 수를 밑이 $${b}$인 거듭제곱으로 나타낼 때, 지수를 구하세요.\n$${val}$`,
          answer: e,
          solution: `$${val} = ${b}^{${e}}$이므로 지수는 $${e}$이다.`
        };
      } else if (mode === 2) {
        return {
          question: `다음 수를 밑이 $\\frac{1}{${b}}$인 거듭제곱으로 나타낼 때, 지수를 구하세요.\n$\\frac{1}{${val}}$`,
          answer: e,
          solution: `$\\frac{1}{${val}} = \\left(\\frac{1}{${b}}\\right)^{${e}}$이므로 지수는 $${e}$이다.`
        };
      } else {
        return {
          question: `다음 거듭제곱의 값을 구하세요.\n$${b}^{${e}}$`,
          answer: val,
          solution: `$${b}^{${e}} = ${val}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1factor05',
    gen(R) {
      let n = 1, f = [];
      for (let k = 0; k < 20; k++) {
        const ps = R.sample([2, 3, 5, 7, 11], R.int(2, 3)).sort((a, b) => a - b);
        n = 1;
        f = [];
        for (const p of ps) {
          const e = p <= 3 ? R.int(1, 3) : R.int(1, 2);
          n *= Math.pow(p, e);
          f.push([p, e]);
        }
        if (n >= 24 && n <= 500) break;
      }
      const ans = `$${H.factorTex(f)}$`;
      const wrongs = [];
      for (let i = 0; i < f.length; i++) {
        const c1 = f.map(([p, e], j) => [p, i === j ? e + 1 : e]);
        wrongs.push(`$${H.factorTex(c1)}$`);
        if (f[i][1] > 1) {
          const c2 = f.map(([p, e], j) => [p, i === j ? e - 1 : e]);
          wrongs.push(`$${H.factorTex(c2)}$`);
        }
      }
      if (f.length >= 2) {
        const c3 = f.map(([p, e], j) => [p, j === 0 ? f[1][1] : j === 1 ? f[0][1] : e]);
        wrongs.push(`$${H.factorTex(c3)}$`);
      }
      wrongs.push(`$${H.factorTex([[f[0][0], f[0][1] + 2], ...f.slice(1)])}$`);
      wrongs.push(`$${H.factorTex([...f, [13, 1]])}$`);
      const ch = H.choices(R, ans, wrongs);
      return {
        question: `다음 수를 소인수분해한 것을 고르세요.\n$${n}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n} = ${H.factorTex(f)}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factor06',
    gen(R) {
      const ps = R.sample([2, 3, 5, 7, 11, 13], R.int(2, 3)).sort((a, b) => a - b);
      let n = 1;
      for (const p of ps) {
        const e = p <= 3 ? R.int(1, 3) : 1;
        n *= Math.pow(p, e);
      }
      const f = H.factor(n);
      const pList = f.map(x => x[0]);
      const mode = R.int(1, 3);
      if (mode === 1) {
        const sum = pList.reduce((a, b) => a + b, 0);
        return {
          question: `다음 수의 모든 소인수의 합을 구하세요.\n$${n}$`,
          answer: sum,
          solution: `$${n} = ${H.factorTex(f)}$이므로 소인수는 $${pList.join(', ')}$이고, 그 합은 $${sum}$이다.`
        };
      } else if (mode === 2) {
        const maxP = pList[pList.length - 1];
        return {
          question: `다음 수의 소인수 중에서 가장 큰 수를 구하세요.\n$${n}$`,
          answer: maxP,
          solution: `$${n} = ${H.factorTex(f)}$이므로 소인수는 $${pList.join(', ')}$이고, 가장 큰 소인수는 $${maxP}$이다.`
        };
      } else {
        return {
          question: `다음 수의 소인수의 개수를 구하세요.\n$${n}$`,
          answer: pList.length,
          solution: `$${n} = ${H.factorTex(f)}$이므로 소인수는 $${pList.join(', ')}$의 $${pList.length}$개이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1factor07',
    gen(R) {
      const ps = R.sample([2, 3, 5, 7, 11], R.int(2, 3)).sort((a, b) => a - b);
      const oddPs = R.sample(ps, R.int(1, 2)).sort((a, b) => a - b);
      const pairs = [];
      let ans = 1, n = 1;
      for (const p of ps) {
        const isOdd = oddPs.includes(p);
        const e = isOdd ? R.pick([1, 3]) : 2;
        pairs.push([p, e]);
        n *= Math.pow(p, e);
        if (isOdd) ans *= p;
      }
      const tex = H.factorTex(pairs);
      const useNum = n <= 400 && R.int(0, 1) === 0;
      const disp = useNum ? String(n) : tex;
      const mulDiv = R.int(0, 1) === 0 ? '곱하여' : '나누어';
      const action = mulDiv === '곱하여' ? '곱해야' : '나누어야';
      return {
        question: `다음 수에 자연수를 ${mulDiv} 어떤 자연수의 제곱이 되게 할 때, ${action} 할 가장 작은 자연수를 구하세요.\n$${disp}$`,
        answer: ans,
        solution: `${useNum ? `$${n} = ${tex}$에서 지` : '지'}수가 홀수인 소인수는 $${oddPs.join(', ')}$이므로 ${action} 할 가장 작은 자연수는 $${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1factor08',
    gen(R) {
      const ps = R.sample([2, 3, 5, 7, 11], 2).sort((a, b) => a - b);
      const p1 = ps[0], p2 = ps[1];
      const e1 = R.int(2, 4), e2 = R.int(2, 4);
      const baseTex = H.factorTex([[p1, e1], [p2, e2]]);
      const askNot = R.int(0, 1) === 0;
      const validList = [
        `$1$`,
        `$${p1}$`,
        `$${p2}$`,
        `$${H.factorTex([[p1, R.int(1, e1)], [p2, R.int(1, e2)]])}$`,
        `$${H.factorTex([[p1, e1]])}$`,
        `$${H.factorTex([[p2, e2]])}$`,
        `$${H.factorTex([[p1, e1 - 1], [p2, e2 - 1]])}$`
      ];
      const invalidList = [
        `$${H.factorTex([[p1, e1 + 1]])}$`,
        `$${H.factorTex([[p2, e2 + 1]])}$`,
        `$${H.factorTex([[p1, e1 + 1], [p2, 1]])}$`,
        `$${H.factorTex([[p1, 1], [p2, e2 + 1]])}$`,
        `$${H.factorTex([[p1, 1], [13, 1]])}$`,
        `$${H.factorTex([[p1, e1], [p2, e2 + 2]])}$`
      ];
      if (askNot) {
        const correct = R.pick(invalidList);
        const ch = H.choices(R, correct, validList);
        return {
          question: `다음 수의 약수가 아닌 것을 고르세요.\n$${baseTex}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${baseTex}$의 약수는 소인수 $${p1}, ${p2}$의 지수가 각각 $${e1}, ${e2}$ 이하이어야 하므로 약수가 아닌 것은 ${correct}이다.`
        };
      } else {
        const correct = `$${H.factorTex([[p1, R.int(1, e1)], [p2, R.int(1, e2)]])}$`;
        const ch = H.choices(R, correct, invalidList);
        return {
          question: `다음 수의 약수인 것을 고르세요.\n$${baseTex}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${baseTex}$의 약수는 소인수 $${p1}, ${p2}$의 지수가 각각 $${e1}, ${e2}$ 이하인 수이므로 ${correct}이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1factor09',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const ps = R.sample([2, 3, 5, 7, 11], R.int(2, 3)).sort((a, b) => a - b);
        const f = ps.map(p => [p, R.int(1, 4)]);
        const ans = f.reduce((acc, [, e]) => acc * (e + 1), 1);
        const tex = H.factorTex(f);
        const prodTex = f.map(([, e]) => `(${e}+1)`).join(' \\times ');
        return {
          question: `다음 수의 약수의 개수를 구하세요.\n$${tex}$`,
          answer: ans,
          solution: `약수의 개수는 $${prodTex} = ${ans}$이다.`
        };
      } else if (mode === 2) {
        const ps = R.sample([2, 3, 5, 7], 2).sort((a, b) => a - b);
        const e1 = R.int(1, 4), e2 = R.int(1, 3);
        const n = Math.pow(ps[0], e1) * Math.pow(ps[1], e2);
        const f = H.factor(n);
        const ans = f.reduce((acc, [, e]) => acc * (e + 1), 1);
        return {
          question: `다음 수의 약수의 개수를 구하세요.\n$${n}$`,
          answer: ans,
          solution: `$${n} = ${H.factorTex(f)}$이므로 약수의 개수는 $${f.map(([, e]) => `(${e}+1)`).join(' \\times ')} = ${ans}$이다.`
        };
      } else {
        const a = R.int(6, 20), b = R.int(6, 20);
        const n = a * b;
        const f = H.factor(n);
        const ans = f.reduce((acc, [, e]) => acc * (e + 1), 1);
        return {
          question: `다음 수의 약수의 개수를 구하세요.\n$${a} \\times ${b}$`,
          answer: ans,
          solution: `$${a} \\times ${b} = ${n} = ${H.factorTex(f)}$이므로 약수의 개수는 $${f.map(([, e]) => `(${e}+1)`).join(' \\times ')} = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1factor10',
    gen(R) {
      const k = R.int(2, 3);
      const ps = R.sample([2, 3, 5, 7, 11], k).sort((a, b) => a - b);
      const a = R.int(1, 6);
      const idx = R.int(0, k - 1);
      const exps = ps.map((_, i) => (i === idx ? a : R.int(1, 4)));
      const tot = exps.reduce((acc, e) => acc * (e + 1), 1);
      const tex = ps.map((p, i) => {
        if (i === idx) return `${p}^{a}`;
        return exps[i] === 1 ? `${p}` : `${p}^{${exps[i]}}`;
      }).join(' \\times ');
      const otherProd = exps.reduce((acc, e, i) => (i === idx ? acc : acc * (e + 1)), 1);
      return {
        question: `다음 수의 약수의 개수가 $${tot}$일 때, 자연수 $a$의 값을 구하세요.\n$${tex}$`,
        answer: a,
        solution: `$${otherProd} \\times (a+1) = ${tot}$에서 $a+1 = ${tot / otherProd}$이므로 $a = ${a}$이다.`
      };
    }
  });

  T.push({
    id: 'c2m1factor01',
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const n = R.int(6, 80);
        const divs = H.divisors(n);
        const isP = H.isPrime(n);
        const kind = isP ? '소수' : '합성수';
        const other = isP ? '합성수' : '소수';
        const ans = `약수의 개수: $${divs.length}$, ${kind}`;
        const wrongs = [
          `약수의 개수: $${divs.length}$, ${other}`,
          `약수의 개수: $${divs.length + 1}$, ${kind}`,
          `약수의 개수: $${divs.length + 1}$, ${other}`,
          `약수의 개수: $${Math.max(1, divs.length - 1)}$, ${kind}`,
          `약수의 개수: $${divs.length + 2}$, ${other}`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다음 수의 약수의 개수와 소수인지 합성수인지를 바르게 짝지은 것을 고르세요.\n$${n}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${H.m(n, '의')} 약수는 $${divs.join(', ')}$로 $${divs.length}$개이므로 ${kind}이다.`
        };
      } else {
        const truePool = [
          '$1$은 소수도 아니고 합성수도 아니다.',
          '가장 작은 소수는 $2$이다.',
          '소수의 약수는 $2$개이다.',
          '$2$보다 큰 소수는 모두 홀수이다.',
          '짝수인 소수는 $2$뿐이다.',
          '합성수는 약수가 $3$개 이상인 자연수이다.',
          '가장 작은 합성수는 $4$이다.',
          '자연수는 $1$, 소수, 합성수로 이루어져 있다.',
          '$10$ 이하의 소수는 $4$개이다.'
        ];
        const falsePool = [
          '$1$은 소수이다.',
          '$1$은 소수이고 합성수이다.',
          '소수의 약수는 $3$개이다.',
          '모든 소수는 홀수이다.',
          '가장 작은 소수는 $1$이다.',
          '가장 작은 합성수는 $2$이다.',
          '가장 작은 합성수는 $6$이다.',
          '소수가 아닌 자연수는 모두 합성수이다.',
          '합성수가 아닌 자연수는 모두 소수이다.',
          '두 소수의 합은 항상 짝수이다.',
          '소수 중에 약수가 $1$개인 수가 있다.'
        ];
        const askTrue = R.int(0, 1) === 0;
        const correct = R.pick(askTrue ? truePool : falsePool);
        const wrongs = R.sample(askTrue ? falsePool : truePool, 5);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `소수와 합성수에 대한 설명으로 ${askTrue ? '옳은' : '옳지 않은'} 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${askTrue ? '옳은' : '옳지 않은'} 설명은 「${correct}」이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1factor02',
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const p = R.pick([2, 3, 5, 7, 11, 13, 17, 19]);
        const e = R.int(3, 7);
        const lhs = Array(e).fill(p).join(' \\times ');
        return {
          question: `다음 $\\square$ 안에 알맞은 수를 구하세요.\n$${lhs} = ${p}^{\\square}$`,
          answer: e,
          solution: `${H.m(p, '을를')} $${e}$번 곱하였으므로 $\\square = ${e}$이다.`
        };
      } else {
        const ps = R.sample([2, 3, 5, 7, 11, 13], 3).sort((a, b) => a - b);
        const e1 = R.int(1, 3), e2 = R.int(2, 4), e3 = R.int(2, 4);
        const lhs = [...Array(e1).fill(ps[0]), ...Array(e2).fill(ps[1]), ...Array(e3).fill(ps[2])].join(' \\times ');
        const p1Tex = e1 === 1 ? `${ps[0]}` : `${ps[0]}^{${e1}}`;
        return {
          question: `다음에서 자연수 $a, b$에 대하여 $a+b$의 값을 구하세요.\n$${lhs} = ${p1Tex} \\times ${ps[1]}^{a} \\times ${ps[2]}^{b}$`,
          answer: e2 + e3,
          solution: `$a = ${e2}$, $b = ${e3}$이므로 $a+b = ${e2 + e3}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1factor03',
    gen(R) {
      const isFrac = R.int(0, 1) === 0;
      const e = R.int(2, 16);
      if (!isFrac) {
        const b = R.int(2, 15);
        const ask = R.int(1, 3);
        const label = ask === 1 ? '밑을' : ask === 2 ? '지수를' : '밑과 지수의 합을';
        const ans = ask === 1 ? b : ask === 2 ? e : b + e;
        return {
          question: `다음 거듭제곱에서 ${label} 구하세요.\n$${b}^{${e}}$`,
          answer: ans,
          solution: `$${b}^{${e}}$에서 밑은 $${b}$, 지수는 $${e}$이므로 구하는 값은 $${ans}$이다.`
        };
      } else {
        let num = R.int(1, 9), den = R.int(2, 11);
        while (H.gcd(num, den) !== 1 || num >= den) {
          num = R.int(1, 9);
          den = R.int(2, 11);
        }
        const fTex = `\\frac{${num}}{${den}}`;
        if (R.int(0, 1) === 0) {
          return {
            question: `다음 거듭제곱에서 지수를 구하세요.\n$\\left(${fTex}\\right)^{${e}}$`,
            answer: e,
            solution: `$\\left(${fTex}\\right)^{${e}}$에서 밑은 $${fTex}$이고 지수는 $${e}$이다.`
          };
        } else {
          const ans = `$${fTex}$`;
          const wrongs = [
            `$${e}$`,
            `$\\frac{${den}}{${num}}$`,
            `$${num}$`,
            `$${den}$`,
            `$\\frac{${num}}{${e}}$`,
            `$\\frac{${e}}{${den}}$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다음 거듭제곱에서 밑을 고르세요.\n$\\left(${fTex}\\right)^{${e}}$`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$\\left(${fTex}\\right)^{${e}}$에서 밑은 $${fTex}$이고 지수는 $${e}$이다.`
          };
        }
      }
    }
  });

  T.push({
    id: 'c2m1factor04',
    gen(R) {
      const ps = R.sample([2, 3, 5, 7, 11], R.int(2, 3)).sort((a, b) => a - b);
      const exps = ps.map(p => (p <= 3 ? R.int(2, 4) : R.int(1, 2)));
      const n = ps.reduce((acc, p, i) => acc * Math.pow(p, exps[i]), 1);
      if (ps.length === 2) {
        const [p1, p2] = ps;
        const [e1, e2] = exps;
        return {
          question: `다음은 자연수를 소인수분해 한 결과입니다. 자연수 $a, b$에 대하여 $a+b$의 값을 구하세요.\n$${n} = ${p1}^{a} \\times ${p2}^{b}$`,
          answer: e1 + e2,
          solution: `$${n} = ${H.factorTex([[p1, e1], [p2, e2]])}$이므로 $a = ${e1}$, $b = ${e2}$이고 $a+b = ${e1 + e2}$이다.`
        };
      } else {
        const [p1, p2, p3] = ps;
        const [e1, e2, e3] = exps;
        return {
          question: `다음은 자연수를 소인수분해 한 결과입니다. 자연수 $a, b, c$에 대하여 $a+b+c$의 값을 구하세요.\n$${n} = ${p1}^{a} \\times ${p2}^{b} \\times ${p3}^{c}$`,
          answer: e1 + e2 + e3,
          solution: `$${n} = ${H.factorTex([[p1, e1], [p2, e2], [p3, e3]])}$이므로 $a = ${e1}$, $b = ${e2}$, $c = ${e3}$이고 $a+b+c = ${e1 + e2 + e3}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm1_factor',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1factor01", "c1m1factor02", "c1m1factor04", "c1m1factor05", "c1m1factor06", "c1m1factor07", "c1m1factor08", "c1m1factor09", "c1m1factor10", "c2m1factor01", "c2m1factor02", "c2m1factor04"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(TX); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];
  ;


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'factx06',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const pairs = [[2, 4], [2, 5], [2, 6], [2, 7], [3, 3], [3, 4], [3, 5], [5, 3], [5, 4], [7, 3], [11, 2], [13, 2]];
        const [b, e] = R.pick(pairs);
        const val = b ** e;
        const ans = b + e;
        return {
          question: `분수 $\\frac{1}{${val}}$을 $\\left(\\frac{1}{a}\\right)^{b}$ ($a$는 소수, $b$는 자연수) 꼴로 나타낼 때, $a+b$의 값을 구하세요.`,
          answer: ans,
          solution: `$${val}=${b}^{${e}}$이므로 $\\frac{1}{${val}}=\\left(\\frac{1}{${b}}\\right)^{${e}}$이다. 따라서 $a=${b}$, $b=${e}$이므로 $a+b=${ans}$이다.`
        };
      } else if (style === 1) {
        const pairs = [[2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [5, 3], [5, 4], [6, 3], [7, 3]];
        const [a, x] = R.pick(pairs);
        const [b, y] = R.pick(pairs.filter(([p]) => p !== a));
        const A = a ** x, B = b ** y;
        const ans = x + y;
        return {
          question: `$${a}^{x}=${A}$, $\\left(\\frac{1}{${b}}\\right)^{y}=\\frac{1}{${B}}$일 때, 두 자연수 $x$, $y$의 합 $x+y$를 구하세요.`,
          answer: ans,
          solution: `$${A}=${a}^{${x}}$이므로 $x=${x}$이고, $${B}=${b}^{${y}}$이므로 $y=${y}$이다. 따라서 $x+y=${x}+${y}=${ans}$이다.`
        };
      } else {
        const b = R.pick([2, 3, 5, 7, 10]);
        const e = R.int(3, 12);
        const ans = b + e;
        return {
          question: `거듭제곱 $${b}^{${e}}$의 밑을 $a$, 지수를 $b$라 할 때, $a+b$의 값을 구하세요.`,
          answer: ans,
          solution: `$${b}^{${e}}$에서 밑은 $a=${b}$, 지수는 $b=${e}$이므로 $a+b=${b}+${e}=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'factx07',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const A = R.pick([12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30]);
        const B = R.pick([10, 12, 15, 18, 20, 24, 25, 28, 32, 36]);
        const N = A * B;
        const f = H.factor(N);
        const ans = f.reduce((acc, [, e]) => acc * (e + 1), 1);
        const prodTex = f.map(([, e]) => `(${e}+1)`).join('\\times ');
        return {
          question: `$${A}\\times ${B}$의 약수의 개수를 구하세요.`,
          answer: ans,
          solution: `$${A}\\times ${B}=${N}=${H.factorTex(f)}$이므로 약수의 개수는 $${prodTex}=${ans}$이다.`
        };
      } else if (style === 1) {
        const A = R.pick([24, 36, 40, 45, 48, 54, 60, 72, 80, 90, 100, 108, 120, 144]);
        const B = R.pick([28, 32, 42, 50, 56, 63, 75, 84, 96, 98, 112, 126, 150]);
        const fA = H.factor(A), fB = H.factor(B);
        const cA = fA.reduce((acc, [, e]) => acc * (e + 1), 1);
        const cB = fB.reduce((acc, [, e]) => acc * (e + 1), 1);
        const ans = cA + cB;
        return {
          question: `자연수 $${A}$의 약수의 개수를 $a$, $${B}$의 약수의 개수를 $b$라 할 때, $a+b$의 값을 구하세요.`,
          answer: ans,
          solution: `$${A}=${H.factorTex(fA)}$이므로 $a=${cA}$이고, $${B}=${H.factorTex(fB)}$이므로 $b=${cB}$이다. 따라서 $a+b=${cA}+${cB}=${ans}$이다.`
        };
      } else {
        const p = R.pick([2, 3, 5, 7, 11]);
        const e = R.int(4, 15);
        const ans = e + 1;
        return {
          question: `거듭제곱 $${p}^{${e}}$의 약수의 개수를 구하세요.`,
          answer: ans,
          solution: `소수 $${p}$의 거듭제곱 $${p}^{${e}}$의 약수의 개수는 지수에 $1$을 더한 $${e}+1=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'factx08',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const [p1, p2] = R.sample([2, 3, 5, 7], 2).sort((a, b) => a - b);
        const e1 = R.int(1, 3), a = R.int(1, 3);
        const cnt = (e1 + 1) * (a + 1);
        const ans = (p1 ** e1) * (p2 ** a);
        const p1Tex = e1 === 1 ? `${p1}` : `${p1}^{${e1}}`;
        return {
          question: `자연수 $N=${p1Tex}\\times ${p2}^{a}$의 약수의 개수가 $${cnt}$일 때, 자연수 $N$의 값을 구하세요.`,
          answer: ans,
          solution: `약수의 개수가 $(${e1}+1)\\times(a+1)=${cnt}$이므로 $a+1=${a + 1}$에서 $a=${a}$이다. 따라서 $N=${p1Tex}\\times ${p2}^{${a}}=${ans}$이다.`
        };
      } else if (style === 1) {
        const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11], 3).sort((a, b) => a - b);
        const e1 = R.int(1, 4), e2 = R.int(1, 4), a = R.int(1, 5);
        const cnt = (e1 + 1) * (e2 + 1) * (a + 1);
        const t1 = e1 === 1 ? `${p1}` : `${p1}^{${e1}}`;
        const t2 = e2 === 1 ? `${p2}` : `${p2}^{${e2}}`;
        return {
          question: `$${t1}\\times ${t2}\\times ${p3}^{a}$의 약수의 개수가 $${cnt}$일 때, 자연수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `$(${e1}+1)\\times(${e2}+1)\\times(a+1)=${cnt}$에서 $${(e1 + 1) * (e2 + 1)}\\times(a+1)=${cnt}$이므로 $a+1=${a + 1}$, $a=${a}$이다.`
        };
      } else {
        const [p1, p2] = R.sample([2, 3, 5, 7], 2);
        const e1 = R.int(1, 3), a = R.int(1, 4);
        const base = p1 ** e1;
        const cnt = (e1 + 1) * (a + 1);
        return {
          question: `$${base}\\times ${p2}^{a}$의 약수의 개수가 $${cnt}$일 때, 자연수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `$${base}=${p1}^{${e1}}$이므로 약수의 개수는 $(${e1}+1)\\times(a+1)=${cnt}$이다. 따라서 $a+1=${a + 1}$에서 $a=${a}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'factx09',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const N = R.pick([10, 14, 15, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 35, 38, 39, 40, 42, 44, 45, 50, 62, 75, 105]);
        const divs = H.divisors(N);
        const ans = divs.reduce((s, x) => s + x, 0);
        return {
          question: `자연수 $${N}$의 모든 약수의 합을 구하세요.`,
          answer: ans,
          solution: `$${N}$의 약수는 $${divs.join(', ')}$이므로 그 합은 $${ans}$이다.`
        };
      } else if (style === 1) {
        const m = R.pick([7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19]);
        const target = R.int(110, 250);
        const k = Math.floor(target / m);
        const c1 = m * k, c2 = m * (k + 1);
        if (target - c1 === c2 - target) {
          return {
            question: `$${target}$보다 작은 자연수 중에서 가장 큰 $${m}$의 배수를 구하세요.`,
            answer: c1,
            solution: `$${target}=${m}\\times ${k}+${target - c1}$이므로 $${target}$보다 작은 가장 큰 $${m}$의 배수는 $${m}\\times ${k}=${c1}$이다.`
          };
        }
        const ans = (target - c1 < c2 - target) ? c1 : c2;
        return {
          question: `${H.m(target, '에')} 가장 가까운 $${m}$의 배수를 구하세요.`,
          answer: ans,
          solution: `$${target}$ 근처의 $${m}$의 배수는 $${m}\\times ${k}=${c1}$${H.josa(c1, '과와')} $${m}\\times ${k + 1}=${c2}$이다. 따라서 $${target}$에 더 가까운 수는 $${ans}$이다.`
        };
      } else {
        const m = R.pick([7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 19, 21]);
        const low = R.pick([20, 30, 40, 50]);
        const high = R.pick([120, 150, 180, 200]);
        const ans = Math.floor(high / m) - Math.floor((low - 1) / m);
        return {
          question: `$${low}$ 이상 $${high}$ 이하의 자연수 중에서 $${m}$의 배수는 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `$${high}$ 이하의 $${m}$의 배수는 $${Math.floor(high / m)}$개이고, $${low - 1}$ 이하의 $${m}$의 배수는 $${Math.floor((low - 1) / m)}$개이므로 구하는 개수는 $${ans}$개이다.`
        };
      }
    }
  });


  T.push({
    id: 'factx10',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const ranges = [[10, 20], [10, 25], [15, 30], [20, 35], [20, 40], [25, 45], [30, 50], [1, 15], [5, 20]];
        const [a, b] = R.pick(ranges);
        const ps = [];
        for (let i = a; i < b; i++) if (H.isPrime(i)) ps.push(i);
        const ans = ps.reduce((s, x) => s + x, 0);
        return {
          question: `$${a}$ 이상 $${b}$ 미만의 자연수 중에서 소수를 모두 찾아 그 합을 구하세요.`,
          answer: ans,
          solution: `$${a}$ 이상 $${b}$ 미만의 소수는 $${ps.join(', ')}$이므로 그 합은 $${ans}$이다.`
        };
      } else if (style === 1) {
        const N = R.pick([15, 18, 20, 22, 24, 25, 28, 30, 32, 35, 40]);
        const comps = [];
        for (let i = 1; i <= N; i++) if (i > 1 && !H.isPrime(i)) comps.push(i);
        const ans = comps.length;
        return {
          question: `$1$부터 $${N}$까지의 자연수 중에서 합성수의 개수를 구하세요.`,
          answer: ans,
          solution: `$1$은 소수도 아니고 합성수도 아니므로 $1$과 소수를 제외한 합성수는 $${comps.join(', ')}$의 $${ans}$개이다.`
        };
      } else {
        const pPool = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89];
        const cPool = [4, 6, 8, 9, 12, 15, 21, 25, 26, 27, 32, 33, 35, 38, 39, 45, 49, 51, 57, 58, 63, 65, 77, 81, 87, 91];
        const pickedP = R.sample(pPool, R.int(2, 4));
        const pickedC = R.sample(cPool, R.int(3, 4));
        const list = R.shuffle([1, ...pickedP, ...pickedC]);
        const ans = pickedP.reduce((s, x) => s + x, 0);
        return {
          question: `다음 수 중에서 소수를 모두 찾아 그 합을 구하세요.\n$${list.sort((a, b) => a - b).join(', ')}$`,
          answer: ans,
          solution: `$1$은 소수도 아니고 합성수도 아니며, 주어진 수 중 소수는 $${pickedP.sort((a, b) => a - b).join(', ')}$이다. 따라서 그 합은 $${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'factx11',
    gen(R) {
      const trues = [
        '$2$보다 큰 소수는 모두 홀수이다.',
        '$1$과 합성수가 아닌 자연수는 모두 소수이다.',
        '두 번째로 작은 합성수는 $6$이다.',
        '가장 작은 소수는 $2$이고 가장 작은 합성수는 $4$이다.',
        '소수의 약수는 $1$과 자기 자신뿐이므로 $2$개이다.',
        '합성수의 약수의 개수는 $3$개 이상이다.',
        '$20$ 이하의 소수는 모두 $8$개이다.',
        '짝수인 소수는 $2$뿐이다.',
        '$10$보다 작은 합성수는 $4$, $6$, $8$, $9$의 $4$개이다.'
      ];
      const falses = [
        '자연수는 소수와 합성수로 이루어져 있다.',
        '소수는 모두 홀수이다.',
        '합성수가 아닌 자연수는 모두 소수이다.',
        '가장 작은 합성수는 $6$이다.',
        '가장 작은 합성수는 $2$이다.',
        '소수가 아닌 자연수는 모두 합성수이다.',
        '$1$은 소수이면서 합성수이다.',
        '소수 중에 약수가 $1$개인 수가 있다.',
        '소수의 약수는 $3$개이다.',
        '홀수는 모두 소수이다.',
        '두 소수의 합은 항상 합성수이다.'
      ];
      const askTrue = R.int(0, 1) === 0;
      if (askTrue) {
        const c = R.pick(trues);
        const w = R.sample(falses, 4);
        const ch = H.choices(R, c, w);
        return {
          question: `다음 중 소수와 합성수에 대한 설명으로 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `옳은 설명은 '${c}'이다. $1$은 소수도 아니고 합성수도 아니며, $2$는 짝수인 소수이고, 가장 작은 합성수는 $4$이다.`
        };
      } else {
        const c = R.pick(falses);
        const w = R.sample(trues, 4);
        const ch = H.choices(R, c, w);
        return {
          question: `다음 중 소수와 합성수에 대한 설명으로 옳지 않은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `옳지 않은 설명은 '${c}'이다. 자연수는 $1$, 소수, 합성수로 이루어져 있으며 가장 작은 소수는 $2$, 가장 작은 합성수는 $4$이다.`
        };
      }
    }
  });


  T.push({
    id: 'factx12',
    gen(R) {
      const style = R.int(0, 1);
      if (style === 0) {
        const [p1, p2] = R.sample([2, 3, 5, 7], 2).sort((a, b) => a - b);
        const e1 = R.int(2, 4), e2 = R.int(1, 3);
        const N = (p1 ** e1) * (p2 ** e2);
        const ans = e1 + e2;
        return {
          question: `자연수 $${N}$${H.josa(N, '을를')} 소인수분해하면 $${p1}^{a}\\times ${p2}^{b}$일 때, 두 자연수 $a$, $b$의 합 $a+b$를 구하세요.`,
          answer: ans,
          solution: `$${N}=${H.factorTex([[p1, e1], [p2, e2]])}$이므로 $a=${e1}$, $b=${e2}$이다. 따라서 $a+b=${e1}+${e2}=${ans}$이다.`
        };
      } else {
        const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11], 3).sort((a, b) => a - b);
        const e1 = R.int(1, 3), e2 = R.int(1, 2), e3 = 1;
        const N = (p1 ** e1) * (p2 ** e2) * (p3 ** e3);
        const ans = e1 + e2 + p3;
        return {
          question: `자연수 $${N}$${H.josa(N, '을를')} 소인수분해하면 $${p1}^{a}\\times ${p2}^{b}\\times c$ ($c$는 소수)일 때, $a+b+c$의 값을 구하세요.`,
          answer: ans,
          solution: `$${N}=${H.factorTex([[p1, e1], [p2, e2], [p3, 1]])}$이므로 $a=${e1}$, $b=${e2}$, $c=${p3}$이다. 따라서 $a+b+c=${e1}+${e2}+${p3}=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'factx13',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const [p1, p2] = R.sample([2, 3, 5, 7, 11, 13], 2).sort((a, b) => a - b);
        const e1 = R.int(2, 4), e2 = R.int(2, 4);
        const multTex = [...Array(e1).fill(p1), ...Array(e2).fill(p2)].join('\\times ');
        const ans = e1 + e2;
        return {
          question: `$${multTex}=${p1}^{a}\\times ${p2}^{b}$일 때, 두 자연수 $a$, $b$의 합 $a+b$를 구하세요.`,
          answer: ans,
          solution: `$${p1}$${H.josa(p1, '을를')} $${e1}$번, $${p2}$${H.josa(p2, '을를')} $${e2}$번 곱하였으므로 $a=${e1}$, $b=${e2}$이다. 따라서 $a+b=${ans}$이다.`
        };
      } else if (style === 1) {
        const [p1, p2] = R.sample([2, 3, 5, 7, 11, 17], 2).sort((a, b) => a - b);
        const e1 = R.int(2, 4), e2 = R.int(2, 4);
        const multTex = [...Array(e1).fill(p1), ...Array(e2).fill(p2)].join('\\times ');
        const ans = e1 + e2;
        return {
          question: `$\\frac{1}{${multTex}}=\\frac{1}{${p1}^{a}\\times ${p2}^{b}}$일 때, 두 자연수 $a$, $b$의 합 $a+b$를 구하세요.`,
          answer: ans,
          solution: `분모는 $${p1}^{${e1}}\\times ${p2}^{${e2}}$이므로 $a=${e1}$, $b=${e2}$이다. 따라서 $a+b=${ans}$이다.`
        };
      } else {
        const [p1, p2] = R.sample([2, 3, 5, 7, 11], 2).sort((a, b) => a - b);
        const e1 = R.int(2, 4), e2 = R.int(2, 3);
        const f1 = `\\frac{1}{${p1}}`, f2 = `\\frac{1}{${p2}}`;
        const multTex = [...Array(e1).fill(f1), ...Array(e2).fill(f2)].join('\\times ');
        const ans = e1 + e2;
        return {
          question: `$${multTex}=\\left(\\frac{1}{${p1}}\\right)^{a}\\times \\left(\\frac{1}{${p2}}\\right)^{b}$일 때, 자연수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.`,
          answer: ans,
          solution: `$\\frac{1}{${p1}}$을 $${e1}$번, $\\frac{1}{${p2}}$을 $${e2}$번 곱하였으므로 $a=${e1}$, $b=${e2}$이고 $a+b=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'factx14',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const M = R.pick([30, 50, 60, 80, 100, 130, 150, 200]);
        const list = [];
        for (const p of [2, 3, 5, 7, 11, 13]) if (p * p <= M) list.push(p * p);
        const ans = list.length;
        return {
          question: `$${M}$ 이하의 자연수 중에서 약수의 개수가 $3$개인 자연수는 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `약수의 개수가 $3$개인 자연수는 $(소수)^{2}$ 꼴이다. $${M}$ 이하인 수는 $${list.join(', ')}$이므로 모두 $${ans}$개이다.`
        };
      } else if (style === 1) {
        const p = R.pick([2, 3, 5]);
        const e = R.int(2, 5);
        const N = p ** e;
        const ans = e + 1;
        const c = `$${N}$`;
        const wrongs = [12, 18, 20, 24, 28, 30, 36, 40, 45, 48, 50, 60].filter(x => H.divisors(x).length !== ans).slice(0, 6).map(x => `$${x}$`);
        const ch = H.choices(R, c, wrongs);
        return {
          question: `다음 중 약수의 개수가 $${ans}$개인 자연수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${N}=${p}^{${e}}$이므로 약수의 개수는 $${e}+1=${ans}$개이다.`
        };
      } else {
        const [p1, p2] = R.sample([2, 3, 5, 7], 2).sort((a, b) => a - b);
        const e1 = R.int(1, 3), e2 = R.int(1, 3);
        const N1 = (p1 ** e1) * (p2 ** e2);
        const cnt = (e1 + 1) * (e2 + 1);
        const p3 = R.pick([2, 3, 5, 7, 11]);
        const e3 = R.int(1, 2);

        if (cnt % (e3 + 1) === 0 && p3 !== 11) {
          const q = R.pick([2, 3, 5, 7, 11].filter(x => x !== p3));
          const a = cnt / (e3 + 1) - 1;
          const t3 = e3 === 1 ? `${p3}` : `${p3}^{${e3}}`;
          return {
            question: `두 자연수 $${N1}$${H.josa(N1, '과와')} $${t3}\\times ${q}^{a}$의 약수의 개수가 서로 같을 때, 자연수 $a$의 값을 구하세요.`,
            answer: a,
            solution: `$${N1}=${H.factorTex(H.factor(N1))}$의 약수의 개수는 $(${e1}+1)\\times(${e2}+1)=${cnt}$이다. 따라서 $(${e3}+1)\\times(a+1)=${cnt}$에서 $a=${a}$이다.`
          };
        } else {
          const a = cnt - 1;
          return {
            question: `자연수 $${N1}$의 약수의 개수와 $2^{a}$의 약수의 개수가 서로 같을 때, 자연수 $a$의 값을 구하세요.`,
            answer: a,
            solution: `$${N1}=${H.factorTex(H.factor(N1))}$의 약수의 개수는 $(${e1}+1)\\times(${e2}+1)=${cnt}$이고, $2^{a}$의 약수의 개수는 $a+1$이므로 $a=${a}$이다.`
          };
        }
      }
    }
  });

  return {
    unit: 'm1_factor',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["factx06","factx07","factx08","factx09","factx10","factx11","factx12","factx13","factx14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

