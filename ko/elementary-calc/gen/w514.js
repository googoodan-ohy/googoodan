// ---- w514
if(!CALLS['w514']){CALLS['w514']=1;try{
REGISTER((function (H) {
  const T = [];

  function texF(n, d) {
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    if (d === 1) return String(n);
    if (n > d) return Math.floor(n / d) + '\\frac{' + (n % d) + '}{' + d + '}';
    return '\\frac{' + n + '}{' + d + '}';
  }

  function texFNR(w, n, d) {
    if (w > 0 && n > 0) return w + '\\frac{' + n + '}{' + d + '}';
    if (w > 0 && n === 0) return String(w);
    return '\\frac{' + n + '}{' + d + '}';
  }

  function fChoices(R, n, d, extra) {
    const g = H.gcd(n, d) || 1;
    const rn = n / g, rd = d / g;
    const cor = '$' + texF(rn, rd) + '$';
    const cand = [...(extra || [])];
    for (const dn of [-3, -2, -1, 1, 2, 3, 4, 5]) {
      if (rn + dn > 0) cand.push('$' + texF(rn + dn, rd) + '$');
    }
    for (const dd of [-2, -1, 1, 2, 3]) {
      if (rd + dd > 1 && rn > 0) cand.push('$' + texF(rn, rd + dd) + '$');
    }
    if (rn > rd) {
      const w = Math.floor(rn / rd), r = rn % rd;
      if (w > 1) cand.push('$' + texFNR(w - 1, r, rd) + '$');
      cand.push('$' + texFNR(w + 1, r, rd) + '$');
      if (r + 1 < rd) cand.push('$' + texFNR(w, r + 1, rd) + '$');
      if (r > 1) cand.push('$' + texFNR(w, r - 1, rd) + '$');
    }
    return H.choices(R, cor, cand);
  }

  // 묶음 1 (번호 1, 2) - 3단계: 두 분모의 곱을 공통분모로 하여 진분수의 뺄셈하기 (빈칸 채우기)
  T.push({
    id: 'w51401',
    name: '분모의 곱으로 통분하여 진분수의 뺄셈하기 (빈칸)',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const pairs = [
        [3, 4], [3, 5], [3, 7], [3, 8], [4, 5], [4, 7], [4, 9],
        [5, 6], [5, 7], [5, 8], [5, 9], [6, 7], [7, 8], [7, 9], [8, 9]
      ];
      let d1, d2, n1, n2;
      while (true) {
        const p = R.pick(pairs);
        if (R.int(0, 1) === 0) { d1 = p[0]; d2 = p[1]; } else { d1 = p[1]; d2 = p[0]; }
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1 && n1 * d2 > n2 * d1) break;
      }
      const cd = d1 * d2;
      const a = n1 * d2;
      const b = n2 * d1;
      const diff = a - b;
      const mode = R.int(0, 1);

      let lines, cor, wrongs;
      if (mode === 0) {
        lines = [
          `F(${n1},${d1}) − F(${n2},${d2}) = F(${n1}×[㉠],${d1}×${d2}) − F(${n2}×[㉡],${d2}×${d1}) = F([㉢],${cd}) − F(${b},${cd})`,
          `= F([㉣],${cd})`
        ];
        cor = `${d2}, ${d1}, ${a}, ${diff}`;
        wrongs = [
          `${d1}, ${d2}, ${a}, ${diff}`,
          `${d2}, ${d1}, ${b}, ${diff}`,
          `${d2}, ${d1}, ${a}, ${a + b}`,
          `${d1}, ${d2}, ${b}, ${diff}`,
          `${d2}, ${d1}, ${a + 1}, ${diff + 1}`
        ];
      } else {
        lines = [
          `F(${n1},${d1}) − F(${n2},${d2}) = F(${n1}×[㉠],${d1}×${d2}) − F(${n2}×[㉡],${d2}×${d1})`,
          `= F([㉢],${cd}) − F(${b},${cd}) = F([㉣],${cd})`
        ];
        cor = `${d2}, ${d1}, ${a}, ${diff}`;
        wrongs = [
          `${d1}, ${d2}, ${a}, ${diff}`,
          `${d2}, ${d1}, ${b}, ${diff}`,
          `${d2}, ${d1}, ${a}, ${a + b}`,
          `${d1}, ${d2}, ${b}, ${diff}`,
          `${d2}, ${d1}, ${a - 1}, ${diff - 1}`
        ];
      }

      const ch = H.choices(R, cor, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawFracBoxE169H', input: { mode: 'box', boxed: true, lines } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}}-\\frac{${n2}}{${d2}}=\\frac{${n1}\\times ${d2}}{${d1}\\times ${d2}}-\\frac{${n2}\\times ${d1}}{${d2}\\times ${d1}}=\\frac{${a}}{${cd}}-\\frac{${b}}{${cd}}=\\frac{${diff}}{${cd}}$이므로 ㉠은 $${d2}$, ㉡은 $${d1}$, ㉢은 $${a}$, ㉣은 $${diff}$이다.`
      };
    }
  });

  // 묶음 2, 19 (번호 3, 4, 5, 6, 7, 8, 41) - 3단계: 받아내림이 없는 이분모 진분수의 뺄셈
  T.push({
    id: 'w51402',
    name: '이분모 진분수의 뺄셈',
    pages: [3, 4, 5, 6, 7, 8, 41],
    level: 3,
    gen(R) {
      let d1, d2, n1, n2;
      while (true) {
        d1 = R.int(3, 15);
        d2 = R.int(3, 15);
        if (d1 === d2 || d1 % d2 === 0 || d2 % d1 === 0) continue;
        if (H.lcm(d1, d2) > 90) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * d2 > n2 * d1) break;
      }
      const L = H.lcm(d1, d2);
      const a = n1 * (L / d1);
      const b = n2 * (L / d2);
      const diff = a - b;
      const g = H.gcd(diff, L);
      const rn = diff / g, rd = L / g;

      const ch = fChoices(R, rn, rd, [
        '$' + texF(Math.abs(n1 - n2) || 1, Math.abs(d1 - d2) || 2) + '$',
        '$' + texF(n1 + n2, d1 + d2) + '$',
        '$' + texF(a + b, L) + '$'
      ]);

      return {
        question: '다음을 계산하면 얼마인지 고르세요.',
        figure: {
          tool: 'drawFracBoxE169H',
          input: { mode: 'box', boxed: true, lines: [`F(${n1},${d1}) − F(${n2},${d2})`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}}-\\frac{${n2}}{${d2}}=\\frac{${a}}{${L}}-\\frac{${b}}{${L}}=${texF(rn, rd)}$이다.`
      };
    }
  });

  // 묶음 3 (번호 9, 10) - 4단계: 이분모 진분수의 뺄셈 계산 결과 찾기 (선 잇기 변형)
  T.push({
    id: 'w51403',
    name: '두 진분수의 뺄셈식 계산 결과 짝 짓기',
    pages: [9, 10],
    level: 4,
    gen(R) {
      function makePair(usedL) {
        while (true) {
          const d1 = R.int(4, 16);
          const d2 = R.int(4, 16);
          if (d1 === d2 || d1 % d2 === 0 || d2 % d1 === 0) continue;
          const L = H.lcm(d1, d2);
          if (L < 20 || L > 80 || usedL.has(L)) continue;
          const n1 = R.int(1, d1 - 1);
          const n2 = R.int(1, d2 - 1);
          if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
          const a = n1 * (L / d1), b = n2 * (L / d2);
          if (a <= b) continue;
          const diff = a - b;
          if (H.gcd(diff, L) !== 1) continue;
          usedL.add(L);
          return { d1, d2, n1, n2, L, diff };
        }
      }
      const usedL = new Set();
      const p1 = makePair(usedL);
      const p2 = makePair(usedL);

      const cor = `(1) $\\frac{${p1.diff}}{${p1.L}}$, (2) $\\frac{${p2.diff}}{${p2.L}}$`;
      const w1 = `(1) $\\frac{${p2.diff}}{${p2.L}}$, (2) $\\frac{${p1.diff}}{${p1.L}}$`;
      const w2 = `(1) $\\frac{${p1.diff + 2}}{${p1.L}}$, (2) $\\frac{${p2.diff}}{${p2.L}}$`;
      const w3 = `(1) $\\frac{${p1.diff}}{${p1.L}}$, (2) $\\frac{${p2.diff + 2}}{${p2.L}}$`;
      const w4 = `(1) $\\frac{${p1.diff + 2}}{${p1.L}}$, (2) $\\frac{${p2.diff + 2}}{${p2.L}}$`;
      const w5 = `(1) $\\frac{${Math.max(1, p1.diff - 2)}}{${p1.L}}$, (2) $\\frac{${p2.diff}}{${p2.L}}$`;

      const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
      return {
        question: '(1)과 (2)의 계산 결과를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [
              `(1) F(${p1.n1},${p1.d1}) − F(${p1.n2},${p1.d2})`,
              `(2) F(${p2.n1},${p2.d1}) − F(${p2.n2},${p2.d2})`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $\\frac{${p1.n1}}{${p1.d1}}-\\frac{${p1.n2}}{${p1.d2}}=\\frac{${p1.diff}}{${p1.L}}$, (2) $\\frac{${p2.n1}}{${p2.d1}}-\\frac{${p2.n2}}{${p2.d2}}=\\frac{${p2.diff}}{${p2.L}}$이다.`
      };
    }
  });

  // 묶음 4 - 유형 A (번호 11, 12, 13) - 4단계: 이분모 진분수의 뺄셈 문장제
  T.push({
    id: 'w51404',
    name: '이분모 진분수의 뺄셈 문장제',
    pages: [11, 12, 13],
    level: 4,
    gen(R) {
      let d1, d2, n1, n2;
      while (true) {
        d1 = R.int(4, 15);
        d2 = R.int(4, 15);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 72) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * d2 > n2 * d1) break;
      }
      const L = H.lcm(d1, d2);
      const a = n1 * (L / d1), b = n2 * (L / d2);
      const diff = a - b;
      const g = H.gcd(diff, L);
      const rn = diff / g, rd = L / g;

      const names = ['현선', '민준', '서연', '지호', '수빈', '하은', '도윤', '예은'];
      const name = R.pick(names);
      const tpl = R.int(0, 2);
      let qText, unit;
      if (tpl === 0) {
        const bev = R.pick(['물', '주스', '우유', '보리차']);
        unit = 'L';
        qText = `${name}이는 $\\frac{${n1}}{${d1}}\\text{ L}$의 ${bev} 중에서 $\\frac{${n2}}{${d2}}\\text{ L}$의 ${bev + H.josa(bev, '을를')} 마셨습니다. 남은 ${bev + H.josa(bev, '은는')} 몇 $\\text{L}$인지 고르세요.`;
      } else if (tpl === 1) {
        const item = R.pick(['털실', '리본', '색 테이프', '철사']);
        const c1 = R.pick(['빨간색', '노란색', '분홍색']);
        const c2 = R.pick(['초록색', '파란색', '보라색']);
        unit = 'm';
        qText = `만들기를 하는 데 ${c1} ${item} $\\frac{${n1}}{${d1}}\\text{ m}$와 ${c2} ${item} $\\frac{${n2}}{${d2}}\\text{ m}$를 사용했습니다. ${c1} ${item + H.josa(item, '은는')} ${c2} ${item}보다 몇 $\\text{m}$ 더 많이 사용했는지 고르세요.`;
      } else {
        const food = R.pick(['밀가루', '설탕', '쌀', '감자']);
        unit = 'kg';
        qText = `${name}네 집에 ${food + H.josa(food, '이가')} $\\frac{${n1}}{${d1}}\\text{ kg}$ 있었습니다. 그중에서 요리하는 데 $\\frac{${n2}}{${d2}}\\text{ kg}$을 사용했다면 남은 ${food + H.josa(food, '은는')} 몇 $\\text{kg}$인지 고르세요.`;
      }

      const raw = fChoices(R, rn, rd, ['$' + texF(a + b, L) + '$']);
      const choices = raw.choices.map(c => c.slice(0, -1) + '\\text{ ' + unit + '}$');
      return {
        question: qText,
        choices,
        answer: raw.answer,
        solution: `$\\frac{${n1}}{${d1}}-\\frac{${n2}}{${d2}}=\\frac{${a}}{${L}}-\\frac{${b}}{${L}}=${texF(rn, rd)}\\text{ (${unit})}$이다.`
      };
    }
  });

  // 묶음 4 - 유형 B (번호 14) - 4단계: 두 진분수의 크기를 비교하여 누가 얼마나 더 많은지 구하기
  T.push({
    id: 'w51405',
    name: '두 진분수의 크기 비교와 차 구하기 문장제',
    pages: [14],
    level: 4,
    gen(R) {
      let d1, d2, n1, n2;
      while (true) {
        d1 = R.int(4, 16);
        d2 = R.int(4, 16);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 64) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * d2 !== n2 * d1) break;
      }
      const L = H.lcm(d1, d2);
      const a = n1 * (L / d1), b = n2 * (L / d2);
      const diff = Math.abs(a - b);
      const g = H.gcd(diff, L);
      const rn = diff / g, rd = L / g;

      const pairs = [['선아', '민혁'], ['지민', '태현'], ['수아', '도윤'], ['하은', '준서'], ['서연', '시우']];
      const [p1, p2] = R.pick(pairs);
      const item = R.pick([
        { place: '갯벌에서 조개', verb: '캤', unit: 'kg' },
        { place: '농장에서 딸기', verb: '땄', unit: 'kg' },
        { place: '밭에서 고구마', verb: '캤', unit: 'kg' },
        { place: '과수원에서 사과', verb: '땄', unit: 'kg' }
      ]);

      const win = a > b ? p1 : p2;
      const lose = a > b ? p2 : p1;
      const fStr = texF(rn, rd);
      const fW1 = texF(rn + 1, rd);
      const fW2 = texF(Math.max(1, rn - 1 === 0 ? rn + 2 : rn - 1), rd);
      const fW3 = texF(rn + 3, rd);

      const cor = `${win}, $${fStr}\\text{ ${item.unit}}$`;
      const wrongs = [
        `${lose}, $${fStr}\\text{ ${item.unit}}$`,
        `${win}, $${fW1}\\text{ ${item.unit}}$`,
        `${lose}, $${fW1}\\text{ ${item.unit}}$`,
        `${win}, $${fW2}\\text{ ${item.unit}}$`,
        `${lose}, $${fW3}\\text{ ${item.unit}}$`
      ];
      const ch = H.choices(R, cor, wrongs);

      return {
        question: `${p1}${H.josa(p1, '은는')} ${item.place}를 $\\frac{${n1}}{${d1}}\\text{ ${item.unit}}$ ${item.verb}고, ${p2}${H.josa(p2, '은는')} $\\frac{${n2}}{${d2}}\\text{ ${item.unit}}$ ${item.verb}습니다. 누가 몇 $\\text{${item.unit}}$ 더 많이 ${item.verb}는지 바르게 짝 지은 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}}=\\frac{${a}}{${L}}$, $\\frac{${n2}}{${d2}}=\\frac{${b}}{${L}}$이므로 ${win}가 $\\frac{${diff}}{${L}}=${fStr}\\text{ (${item.unit})}$ 더 많이 ${item.verb}다.`
      };
    }
  });

  // 묶음 5 (번호 15, 16, 17) - 4단계: 그림을 보고 받아내림이 없는 대분수의 뺄셈 빈칸 채우기
  T.push({
    id: 'w51406',
    name: '그림을 보고 대분수의 뺄셈하기 (빈칸)',
    pages: [15, 16, 17],
    level: 4,
    gen(R) {
      const configs = [
        { rows: 3, cols: 2, d1: 3, d2: 2 },
        { rows: 3, cols: 2, d1: 2, d2: 3 },
        { rows: 5, cols: 2, d1: 5, d2: 2 },
        { rows: 5, cols: 2, d1: 2, d2: 5 },
        { rows: 7, cols: 2, d1: 7, d2: 2 },
        { rows: 7, cols: 2, d1: 2, d2: 7 }
      ];
      const cfg = R.pick(configs);
      const { rows, cols, d1, d2 } = cfg;
      const L = rows * cols;
      let n1, n2;
      while (true) {
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (n1 * (L / d1) > n2 * (L / d2)) break;
      }
      const a = n1 * (L / d1);
      const b = n2 * (L / d2);
      const diff = a - b;
      const g = H.gcd(diff, L);
      const rn = diff / g, rd = L / g;
      const color = R.pick(['노랑', '파랑', '초록', '주황', '분홍']);

      const figType = 0;
      let figure, cor, wrongs;
      if (figType === 0) {
        figure = {
          tool: 'drawFracVisualE169H',
          input: {
            mode: 'gridSub',
            rows,
            cols,
            c1: color,
            c2: '파랑',
            left: [L, L, a],
            mid: [L, b],
            right: [L, diff],
            eqLines: [
              `M(2,${n1},${d1}) − M(1,${n2},${d2}) = M(2,[㉠],${L}) − M(1,[㉡],${L})`,
              `= (2 − 1) + (F([㉠],${L}) − F([㉡],${L})) = [㉢]`
            ]
          }
        };
      } else {
        figure = {
          tool: 'drawFracVisualE170H',
          input: {
            mode: 'gridSubX',
            wholes: 2,
            num: a,
            den: L,
            cross: L + b,
            color,
            eq: `2 ${n1}/${d1} - 1 ${n2}/${d2} = 2 [㉠]/${L} - 1 [㉡]/${L} = [㉢]`
          }
        };
      }

      cor = `$${a}$, $${b}$, $1\\frac{${rn}}{${rd}}$`;
      wrongs = [
        `$${b}$, $${a}$, $1\\frac{${rn}}{${rd}}$`,
        `$${a}$, $${b}$, $1\\frac{${Math.min(rd - 1, rn + 1)}}{${rd}}$`,
        `$${n1}$, $${n2}$, $1\\frac{${rn}}{${rd}}$`,
        `$${a}$, $${b}$, $\\frac{${rn}}{${rd}}$`,
        `$${a + 1}$, $${b}$, $1\\frac{${Math.min(rd - 1, rn + 1)}}{${rd}}$`
      ];
      const ch = H.choices(R, cor, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$2\\frac{${n1}}{${d1}}-1\\frac{${n2}}{${d2}}=2\\frac{${a}}{${L}}-1\\frac{${b}}{${L}}=1\\frac{${rn}}{${rd}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $1\\frac{${rn}}{${rd}}$이다.`
      };
    }
  });

  // 묶음 6 (번호 18) - 3단계: 그림을 보고 받아내림이 없는 대분수의 뺄셈하기
  T.push({
    id: 'w51407',
    name: '그림을 보고 받아내림이 없는 대분수의 뺄셈하기',
    pages: [18],
    level: 3,
    gen(R) {
      const pairs = [[3, 4], [3, 5], [2, 5], [4, 5], [2, 3], [3, 7], [4, 7]];
      let d1, d2, n1, n2;
      while (true) {
        const p = R.pick(pairs);
        if (R.int(0, 1) === 0) { d1 = p[0]; d2 = p[1]; } else { d1 = p[1]; d2 = p[0]; }
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (n1 * d2 > n2 * d1) break;
      }
      const w1 = 2;
      const w2 = 1;
      const L = d1 * d2;
      const a = n1 * d2, b = n2 * d1;
      const diff = a - b;
      const dw = w1 - w2;
      const g = H.gcd(diff, L);
      const rn = diff / g, rd = L / g;
      const totalNum = dw * rd + rn;

      const color = R.pick(['파랑', '주황', '초록', '노랑', '분홍']);
      const ch = fChoices(R, totalNum, rd, [
        '$' + texFNR(dw, a + b, L) + '$',
        '$' + texF(rn, rd) + '$'
      ]);

      return {
        question: '그림을 보고 ㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracVisualE170H',
          input: {
            mode: 'gridSubX',
            wholes: w1,
            num: a,
            den: L,
            cross: w2 * L + b,
            color,
            eq: `${w1} ${n1}/${d1} - ${w2} ${n2}/${d2} = [㉠]`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=${w1}\\frac{${a}}{${L}}-${w2}\\frac{${b}}{${L}}=${dw}\\frac{${rn}}{${rd}}$이다.`
      };
    }
  });

  // 묶음 7 (번호 19) - 4단계: <보기>와 같이 대분수를 가분수로 고쳐서 뺄셈하기 (받아내림 없음)
  T.push({
    id: 'w51408',
    name: '보기와 같이 대분수의 뺄셈하기 (4단계)',
    pages: [19],
    level: 4,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(4, 12);
        d2 = R.int(4, 12);
        if (d1 === d2 || d1 % d2 === 0 || d2 % d1 === 0) continue;
        const L = H.lcm(d1, d2);
        if (L > 60) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * (L / d1) > n2 * (L / d2)) {
          w1 = R.int(2, 5);
          w2 = R.int(1, w1 - 1);
          break;
        }
      }
      const L = H.lcm(d1, d2);
      const imp1 = w1 * d1 + n1;
      const imp2 = w2 * d2 + n2;
      const a = imp1 * (L / d1);
      const b = imp2 * (L / d2);
      const diff = a - b;
      const ch = fChoices(R, diff, L);

      return {
        question: '<보기>와 같이 계산했을 때 알맞은 값을 고르세요.',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'example',
            title: '<보기>',
            exLines: [
              'M(2,5,8) − M(1,1,6) = F(21,8) − F(7,6) = F(63,24) − F(28,24)',
              '= F(35,24) = M(1,11,24)'
            ],
            probLines: [`M(${w1},${n1},${d1}) − M(${w2},${n2},${d2})`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=\\frac{${imp1}}{${d1}}-\\frac{${imp2}}{${d2}}=\\frac{${a}}{${L}}-\\frac{${b}}{${L}}=${texF(diff, L)}$이다.`
      };
    }
  });

  // 묶음 8 (번호 20) - 3단계: <보기>와 같이 대분수를 가분수로 고쳐서 뺄셈하고 기약분수로 나타내기
  T.push({
    id: 'w51409',
    name: '보기와 같이 대분수의 뺄셈하여 기약분수로 나타내기 (3단계)',
    pages: [20],
    level: 3,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(4, 12);
        d2 = R.int(4, 12);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 60) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        const a = n1 * (L / d1), b = n2 * (L / d2);
        if (a > b && H.gcd(a - b, L) > 1) {
          w1 = R.int(4, 9);
          w2 = R.int(1, w1 - 2);
          break;
        }
      }
      const L = H.lcm(d1, d2);
      const imp1 = w1 * d1 + n1;
      const imp2 = w2 * d2 + n2;
      const a = imp1 * (L / d1);
      const b = imp2 * (L / d2);
      const diff = a - b;
      const ch = fChoices(R, diff, L);

      return {
        question: '<보기>와 같이 계산하여 기약분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'example',
            title: '<보기>',
            exLines: [
              'M(2,5,6) − M(1,1,8) = F(17,6) − F(9,8) = F(68,24) − F(27,24)',
              '= F(41,24)'
            ],
            probLines: [`M(${w1},${n1},${d1}) − M(${w2},${n2},${d2})`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=\\frac{${imp1}}{${d1}}-\\frac{${imp2}}{${d2}}=\\frac{${a}}{${L}}-\\frac{${b}}{${L}}=${texF(diff, L)}$이다.`
      };
    }
  });

  // 묶음 9 (번호 21) - 4단계: 대분수의 덧셈식과 뺄셈식의 크기 비교
  T.push({
    id: 'w51410',
    name: '대분수의 덧셈식과 뺄셈식의 크기 비교',
    pages: [21],
    level: 4,
    gen(R) {
      let w1, n1, d1, w2, n2, d2, w3, n3, d3, w4, n4, d4;
      let val1, L1, val2, L2;
      while (true) {
        d1 = R.int(3, 9); d2 = R.int(3, 9);
        if (d1 === d2) continue;
        n1 = R.int(1, d1 - 1); n2 = R.int(1, d2 - 1);
        if (n1 * d2 + n2 * d1 >= d1 * d2) continue;
        w1 = R.int(1, 3); w2 = R.int(1, 3);
        L1 = H.lcm(d1, d2);
        val1 = (w1 + w2) * L1 + n1 * (L1 / d1) + n2 * (L1 / d2);

        d3 = R.int(3, 9); d4 = R.int(3, 9);
        if (d3 === d4) continue;
        n3 = R.int(1, d3 - 1); n4 = R.int(1, d4 - 1);
        if (n3 * d4 <= n4 * d3) continue;
        w4 = R.int(1, 3); w3 = w4 + w1 + w2 + R.int(-1, 1);
        if (w3 <= w4) continue;
        L2 = H.lcm(d3, d4);
        val2 = (w3 - w4) * L2 + n3 * (L2 / d3) - n4 * (L2 / d4);

        if (val1 * L2 !== val2 * L1) break;
      }

      const eqA = `$${w1}\\frac{${n1}}{${d1}}+${w2}\\frac{${n2}}{${d2}}$`;
      const eqB = `$${w3}\\frac{${n3}}{${d3}}-${w4}\\frac{${n4}}{${d4}}$`;
      const gt = val1 * L2 > val2 * L1;
      const cor = `${eqA} $${gt ? '>' : '<'}$ ${eqB}`;
      const w1s = `${eqA} $${gt ? '<' : '>'}$ ${eqB}`;
      const w2s = `${eqA} $=$ ${eqB}`;
      const w3s = `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}} > ${w3}\\frac{${n3}}{${d3}}+${w4}\\frac{${n4}}{${d4}}$`;
      const w4s = `$${w1}\\frac{${n1}}{${d1}}+${w2}\\frac{${n2}}{${d2}} = ${w3}\\frac{${n3}}{${d3}}+${w4}\\frac{${n4}}{${d4}}$`;

      const ch = H.choices(R, cor, [w1s, w2s, w3s, w4s]);
      return {
        question: '두 식의 계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE168H',
          input: {
            mode: 'compare',
            left: `M(${w1},${n1},${d1}) + M(${w2},${n2},${d2})`,
            right: `M(${w3},${n3},${d3}) − M(${w4},${n4},${d4})`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${eqA} $=${texF(val1, L1)}$이고, ${eqB} $=${texF(val2, L2)}$이므로 ${cor}이다.`
      };
    }
  });

  // 묶음 10 (번호 22) - 4단계: 받아내림이 없는 대분수의 뺄셈 문장제 (상자와 물건의 무게)
  T.push({
    id: 'w51411',
    name: '받아내림이 없는 대분수의 뺄셈 문장제',
    pages: [22],
    level: 4,
    gen(R) {
      const pairs = [[6, 8], [8, 12], [9, 12], [10, 15], [12, 18], [18, 24], [8, 10], [6, 9]];
      let d1, d2, n1, n2;
      while (true) {
        const p = R.pick(pairs);
        if (R.int(0, 1) === 0) { d1 = p[0]; d2 = p[1]; } else { d1 = p[1]; d2 = p[0]; }
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1 && n1 * d2 > n2 * d1) break;
      }
      const w1 = R.int(8, 20);
      const w2 = R.int(1, 2);
      const L = H.lcm(d1, d2);
      const a = n1 * (L / d1), b = n2 * (L / d2);
      const diffN = (w1 - w2) * L + (a - b);

      const veg = R.pick(['당근', '사과', '배', '감자', '고구마', '귤', '양파']);
      const cont = R.pick(['상자', '바구니']);

      const raw = fChoices(R, diffN, L);
      const choices = raw.choices.map(c => c.slice(0, -1) + '\\text{ kg}$');
      return {
        question: `${veg + H.josa(veg, '이가')} 들어 있는 ${cont}의 무게를 달아 보았더니 $${w1}\\frac{${n1}}{${d1}}\\text{ kg}$이었습니다. 빈 ${cont}의 무게가 $${w2}\\frac{${n2}}{${d2}}\\text{ kg}$이라면, ${veg}의 무게는 몇 $\\text{kg}$인지 고르세요.`,
        choices,
        answer: raw.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=${w1}\\frac{${a}}{${L}}-${w2}\\frac{${b}}{${L}}=${texF(diffN, L)}\\text{ (kg)}$이다.`
      };
    }
  });

  // 묶음 11 (번호 23) - 3단계: 어떤 수에 더해야 할 것을 잘못하여 빼었더니 ~가 되었을 때 바르게 계산하기
  T.push({
    id: 'w51412',
    name: '잘못 계산한 식에서 바르게 계산한 값 구하기',
    pages: [23],
    level: 3,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(3, 12);
        d2 = R.int(3, 12);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 48) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        w1 = R.int(1, 3);
        w2 = R.int(2, 4);
        break;
      }
      const L = H.lcm(d1, d2);
      const v1 = (w1 * d1 + n1) * (L / d1);
      const v2 = (w2 * d2 + n2) * (L / d2);
      const someNum = v2 + v1;
      const corNum = someNum + v1;

      const ch = fChoices(R, corNum, L, [
        '$' + texF(someNum, L) + '$',
        '$' + texF(Math.abs(v2 - v1) || 1, L) + '$'
      ]);

      const f1 = `${w1}\\frac{${n1}}{${d1}}`;
      const f2 = `${w2}\\frac{${n2}}{${d2}}`;
      return {
        question: `어떤 수에 ${H.m(f1, '을를')} 더해야 할 것을 잘못하여 빼었더니 ${H.m(f2, '이가')} 되었습니다. 바르게 계산하면 얼마인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `(어떤 수) $=${f2}+${f1}=${texF(someNum, L)}$이므로 바르게 계산하면 $${texF(someNum, L)}+${f1}=${texF(corNum, L)}$이다.`
      };
    }
  });

  // 묶음 12 (번호 24) - 4단계: 그림을 보고 받아내림이 있는 대분수의 뺄셈 빈칸 채우기
  T.push({
    id: 'w51413',
    name: '그림을 보고 받아내림이 있는 대분수의 뺄셈하기 (빈칸)',
    pages: [24],
    level: 4,
    gen(R) {
      const configs = [
        { rows: 3, cols: 2, d1: 3, d2: 2 },
        { rows: 3, cols: 2, d1: 2, d2: 3 },
        { rows: 5, cols: 2, d1: 5, d2: 2 },
        { rows: 5, cols: 2, d1: 2, d2: 5 },
        { rows: 7, cols: 2, d1: 7, d2: 2 },
        { rows: 7, cols: 2, d1: 2, d2: 7 }
      ];
      const cfg = R.pick(configs);
      const { rows, cols, d1, d2 } = cfg;
      const L = rows * cols;
      let n1, n2;
      while (true) {
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (n1 * (L / d1) < n2 * (L / d2)) break;
      }
      const a = n1 * (L / d1);
      const b = n2 * (L / d2);
      const aBorrow = L + a;
      const diff = aBorrow - b;
      const g = H.gcd(diff, L);
      const rn = diff / g, rd = L / g;
      const color = R.pick(['초록', '노랑', '파랑', '주황', '분홍']);

      const figure = {
        tool: 'drawFracVisualE169H',
        input: {
          mode: 'gridSub',
          rows,
          cols,
          c1: color,
          c2: color,
          left: [L, L, a],
          mid: [L, b],
          right: [diff],
          eqLines: [
            `M(2,${n1},${d1}) − M(1,${n2},${d2}) = M(2,[㉠],${L}) − M(1,[㉡],${L}) = M(1,[㉢],${L}) − M(1,[㉡],${L})`,
            `= (1 − 1) + (F([㉢],${L}) − F([㉡],${L})) = [㉣]`
          ]
        }
      };

      const cor = `$${a}$, $${b}$, $${aBorrow}$, $\\frac{${rn}}{${rd}}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${aBorrow}$, $\\frac{${rn}}{${rd}}$`,
        `$${a}$, $${b}$, $${a + 10}$, $\\frac{${rn}}{${rd}}$`,
        `$${a}$, $${b}$, $${aBorrow}$, $1\\frac{${rn}}{${rd}}$`,
        `$${n1}$, $${n2}$, $${L + n1}$, $\\frac{${rn}}{${rd}}$`,
        `$${a}$, $${b}$, $${aBorrow}$, $\\frac{${Math.max(1, rn - 1)}}{${rd}}$`
      ];
      const ch = H.choices(R, cor, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$2\\frac{${n1}}{${d1}}-1\\frac{${n2}}{${d2}}=2\\frac{${a}}{${L}}-1\\frac{${b}}{${L}}=1\\frac{${aBorrow}}{${L}}-1\\frac{${b}}{${L}}=\\frac{${rn}}{${rd}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${aBorrow}$, ㉣은 $\\frac{${rn}}{${rd}}$이다.`
      };
    }
  });

  // 묶음 13 (번호 25) - 3단계: 그림을 보고(X표) 받아내림이 있는 대분수와 진분수의 뺄셈하기
  T.push({
    id: 'w51414',
    name: '그림을 보고 받아내림이 있는 대분수의 뺄셈하기',
    pages: [25],
    level: 3,
    gen(R) {
      const pairs = [
        { d1: 8, d2: 4 }, { d1: 6, d2: 3 }, { d1: 6, d2: 2 },
        { d1: 8, d2: 2 }, { d1: 9, d2: 3 }, { d1: 10, d2: 5 },
        { d1: 10, d2: 2 }, { d1: 12, d2: 4 }, { d1: 12, d2: 3 }
      ];
      let d1, d2, n1, n2;
      while (true) {
        const p = R.pick(pairs);
        d1 = p.d1; d2 = p.d2;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 < n2 * (d1 / d2)) break;
      }
      const cross = n2 * (d1 / d2);
      const diff = d1 + n1 - cross;
      const color = R.pick(['주황', '파랑', '초록', '노랑', '분홍']);
      const ch = fChoices(R, diff, d1);

      return {
        question: '그림을 보고 ㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracVisualE170H',
          input: {
            mode: 'gridSubX',
            wholes: 1,
            num: n1,
            den: d1,
            cross,
            color,
            eq: `1 ${n1}/${d1} - ${n2}/${d2} = [㉠]`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\frac{${n1}}{${d1}}-\\frac{${n2}}{${d2}}=1\\frac{${n1}}{${d1}}-\\frac{${cross}}{${d1}}=\\frac{${d1 + n1}}{${d1}}-\\frac{${cross}}{${d1}}=${texF(diff, d1)}$이다.`
      };
    }
  });

  // 묶음 14 - 유형 A (번호 26) - 3단계: 자연수에서 1을 빌려 대분수의 뺄셈하기 (빈칸)
  T.push({
    id: 'w51415',
    name: '받아내림하여 대분수의 뺄셈하기 (빈칸)',
    pages: [26],
    level: 3,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(3, 10);
        d2 = R.int(3, 10);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 40) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * (L / d1) < n2 * (L / d2)) {
          w2 = R.int(1, 3);
          w1 = w2 + 1;
          break;
        }
      }
      const L = H.lcm(d1, d2);
      const a = n1 * (L / d1);
      const b = n2 * (L / d2);
      const aBorrow = L + a;
      const diff = aBorrow - b;

      const cor = `${a}, ${aBorrow}, ${diff}`;
      const wrongs = [
        `${b}, ${aBorrow}, ${diff}`,
        `${a}, ${a + 10}, ${diff}`,
        `${a}, ${aBorrow}, ${diff + 2}`,
        `${n1}, ${L + n1}, ${L + n1 - b}`,
        `${a}, ${L - a}, ${diff}`
      ];
      const ch = H.choices(R, cor, wrongs);

      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [
              `M(${w1},${n1},${d1}) − M(${w2},${n2},${d2}) = M(${w1},[㉠],${L}) − M(${w2},${b},${L}) = M(${w2},[㉡],${L}) − M(${w2},${b},${L})`,
              `= F([㉢],${L})`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=${w1}\\frac{${a}}{${L}}-${w2}\\frac{${b}}{${L}}=${w2}\\frac{${aBorrow}}{${L}}-${w2}\\frac{${b}}{${L}}=\\frac{${diff}}{${L}}$이므로 ㉠은 $${a}$, ㉡은 $${aBorrow}$, ㉢은 $${diff}$이다.`
      };
    }
  });

  // 묶음 14 - 유형 B (번호 27) - 3단계: 대분수를 가분수로 고쳐서 뺄셈하기 (빈칸)
  T.push({
    id: 'w51416',
    name: '대분수를 가분수로 고쳐서 뺄셈하기 (빈칸)',
    pages: [27],
    level: 3,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(3, 8);
        d2 = R.int(3, 8);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 36) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * (L / d1) < n2 * (L / d2)) {
          w2 = R.int(1, 2);
          w1 = w2 + R.int(1, 2);
          const diff = ((w1 * d1 + n1) * (L / d1)) - ((w2 * d2 + n2) * (L / d2));
          if (H.gcd(diff, L) === 1) break;
        }
      }
      const L = H.lcm(d1, d2);
      const imp1 = w1 * d1 + n1;
      const imp2 = w2 * d2 + n2;
      const a = imp1 * (L / d1);
      const b = imp2 * (L / d2);
      const diff = a - b;

      const cor = `$${imp1}$, $${imp2}$, $${a}$, $${b}$, $${texF(diff, L)}$`;
      const wrongs = [
        `$${imp2}$, $${imp1}$, $${a}$, $${b}$, $${texF(diff, L)}$`,
        `$${imp1}$, $${imp2}$, $${b}$, $${a}$, $${texF(diff, L)}$`,
        `$${imp1}$, $${imp2}$, $${a}$, $${b}$, $${texF(diff + L, L)}$`,
        `$${w1 + n1}$, $${w2 + n2}$, $${a}$, $${b}$, $${texF(diff, L)}$`,
        `$${imp1}$, $${imp2}$, $${a}$, $${b}$, $${texF(diff + 1, L)}$`
      ];
      const ch = H.choices(R, cor, wrongs);

      return {
        question: '대분수를 가분수로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE169H',
          input: {
            mode: 'box',
            boxed: true,
            lines: [
              `M(${w1},${n1},${d1}) − M(${w2},${n2},${d2}) = F([㉠],${d1}) − F([㉡],${d2})`,
              `= F([㉢],${L}) − F([㉣],${L}) = [㉤]`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=\\frac{${imp1}}{${d1}}-\\frac{${imp2}}{${d2}}=\\frac{${a}}{${L}}-\\frac{${b}}{${L}}=${texF(diff, L)}$이다.`
      };
    }
  });

  // 묶음 15 - 유형 A (번호 28, 30, 31, 32, 33, 34, 35) - 4단계: 받아내림이 있는 대분수의 뺄셈 문장제
  T.push({
    id: 'w51417',
    name: '받아내림이 있는 대분수의 뺄셈 문장제',
    pages: [28, 30, 31, 32, 33, 34, 35],
    level: 4,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(3, 14);
        d2 = R.int(3, 14);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 60) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * (L / d1) < n2 * (L / d2)) {
          w2 = R.int(1, 2);
          w1 = w2 + R.int(1, 2);
          break;
        }
      }
      const L = H.lcm(d1, d2);
      const a = (w1 * d1 + n1) * (L / d1);
      const b = (w2 * d2 + n2) * (L / d2);
      const diff = a - b;

      const names = ['다훈', '혜경', '하나', '재혁', '민서', '준호', '지아', '도현'];
      const nA = R.pick(names);
      const nB = R.pick(names.filter(x => x !== nA));
      const tpl = R.int(0, 3);
      let qText, unit;
      if (tpl === 0) {
        const bev = R.pick(['물', '우유', '오렌지주스', '매실차']);
        unit = 'L';
        qText = `${nA}이는 ${bev + H.josa(bev, '을를')} $${w1}\\frac{${n1}}{${d1}}\\text{ L}$ 사서 $${w2}\\frac{${n2}}{${d2}}\\text{ L}$를 마셨습니다. 남은 ${bev}의 양은 몇 $\\text{L}$인지 고르세요.`;
      } else if (tpl === 1) {
        const bev = R.pick(['우유', '주스', '보리차', '식혜']);
        unit = 'L';
        qText = `냉장고에 ${bev + H.josa(bev, '이가')} $${w1}\\frac{${n1}}{${d1}}\\text{ L}$ 있었습니다. ${nA}${H.josa(nA, '이') === '이' ? '이' : ''}네 가족이 ${bev + H.josa(bev, '을를')} 마셨더니 $${w2}\\frac{${n2}}{${d2}}\\text{ L}$ 남았습니다. ${nA}${H.josa(nA, '이') === '이' ? '이' : ''}네 가족이 마신 ${bev + H.josa(bev, '은는')} 모두 몇 $\\text{L}$인지 고르세요.`;
      } else if (tpl === 2) {
        const item = R.pick(['책가방', '여행 가방', '소포 상자']);
        unit = 'kg';
        qText = `${nA}의 ${item} 무게는 $${w1}\\frac{${n1}}{${d1}}\\text{ kg}$이고, ${nB}이의 ${item} 무게는 ${nA}의 ${item} 무게보다 $${w2}\\frac{${n2}}{${d2}}\\text{ kg}$ 더 가볍습니다. ${nB}이의 ${item} 무게는 몇 $\\text{kg}$인지 고르세요.`;
      } else {
        const ing = R.pick(['밀가루', '설탕', '찹쌀가루']);
        const food = R.pick(['빵', '쿠키', '떡']);
        unit = 'kg';
        qText = `${ing} $${w1}\\frac{${n1}}{${d1}}\\text{ kg}$ 중에서 ${food + H.josa(food, '을를')} 만들고 남은 양이 $${w2}\\frac{${n2}}{${d2}}\\text{ kg}$이었습니다. ${food + H.josa(food, '을를')} 만드는 데 사용한 ${ing + H.josa(ing, '은는')} 몇 $\\text{kg}$인지 고르세요.`;
      }

      const raw = fChoices(R, diff, L);
      const choices = raw.choices.map(c => c.slice(0, -1) + '\\text{ ' + unit + '}$');
      return {
        question: qText,
        choices,
        answer: raw.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=${texF(diff, L)}\\text{ (${unit})}$이다.`
      };
    }
  });

  // 묶음 15 - 유형 B (번호 29) - 4단계: 두 색 테이프(끈) 그림을 보고 길이의 차 구하기
  T.push({
    id: 'w51418',
    name: '두 색 테이프의 길이의 차 구하기 (그림)',
    pages: [29],
    level: 4,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(2, 9);
        d2 = R.int(3, 12);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 48) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * (L / d1) < n2 * (L / d2)) {
          w2 = R.int(1, 3);
          w1 = w2 + R.int(1, 2);
          break;
        }
      }
      const L = H.lcm(d1, d2);
      const a = (w1 * d1 + n1) * (L / d1);
      const b = (w2 * d2 + n2) * (L / d2);
      const diff = a - b;

      const c1 = R.pick(['파랑', '초록', '노랑']);
      const c2 = R.pick(['분홍', '주황', '보라']);

      const raw = fChoices(R, diff, L);
      const choices = raw.choices.map(c => c.slice(0, -1) + '\\text{ m}$');
      return {
        question: '두 색 테이프의 길이의 차는 몇 $\\text{m}$인지 고르세요.',
        figure: {
          tool: 'drawFracVisualE169H',
          input: {
            mode: 'ropes',
            items: [
              { num: w1 * d1 + n1, den: d1 * (w1 + 1), label: `M(${w1},${n1},${d1}) m`, color: c1 },
              { num: w2 * d2 + n2, den: d2 * (w1 + 1), label: `M(${w2},${n2},${d2}) m`, color: c2 }
            ]
          }
        },
        choices,
        answer: raw.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=${texF(diff, L)}\\text{ (m)}$이다.`
      };
    }
  });

  // 묶음 16 (번호 36, 37) - 3단계: 받아내림이 있는 대분수의 뺄셈을 두 가지 방법으로 계산하기
  T.push({
    id: 'w51419',
    name: '대분수의 뺄셈을 두 가지 방법으로 계산하기 (빈칸)',
    pages: [36, 37],
    level: 3,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(2, 9);
        d2 = R.int(2, 9);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 36) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * (L / d1) < n2 * (L / d2)) {
          w2 = R.int(1, 2);
          w1 = w2 + R.int(2, 3);
          const diffFrac = L + n1 * (L / d1) - n2 * (L / d2);
          if (H.gcd(diffFrac, L) === 1) break;
        }
      }
      const L = H.lcm(d1, d2);
      const a = n1 * (L / d1);
      const b = n2 * (L / d2);
      const aBorrow = L + a;
      const diffFrac = aBorrow - b;
      const resW = w1 - 1 - w2;
      const imp1 = w1 * d1 + n1;
      const imp2 = w2 * d2 + n2;
      const impA = imp1 * (L / d1);
      const impB = imp2 * (L / d2);

      const cor = `${aBorrow}, ${diffFrac}, ${imp1}, ${impA}`;
      const wrongs = [
        `${a}, ${diffFrac}, ${imp1}, ${impA}`,
        `${aBorrow}, ${diffFrac + 1}, ${imp1}, ${impA}`,
        `${aBorrow}, ${diffFrac}, ${w1 + n1}, ${impA}`,
        `${aBorrow}, ${diffFrac}, ${imp1}, ${impB}`,
        `${a + 10}, ${diffFrac}, ${imp1}, ${impA}`
      ];
      const ch = H.choices(R, cor, wrongs);

      return {
        question: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}$를 두 가지 방법으로 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE168H',
          input: {
            mode: 'eqSteps',
            sections: [
              {
                title: '(1) 자연수는 자연수끼리, 분수는 분수끼리 계산하기',
                lines: [
                  `M(${w1},${n1},${d1}) − M(${w2},${n2},${d2}) = M(${w1},${a},${L}) − M(${w2},${b},${L}) = M(${w1 - 1},[㉠],${L}) − M(${w2},${b},${L})`,
                  `= (${w1 - 1} − ${w2}) + (F([㉠],${L}) − F(${b},${L})) = M(${resW},[㉡],${L})`
                ]
              },
              {
                title: '(2) 대분수를 가분수로 나타내어 계산하기',
                lines: [
                  `M(${w1},${n1},${d1}) − M(${w2},${n2},${d2}) = F([㉢],${d1}) − F(${imp2},${d2}) = F([㉣],${L}) − F(${impB},${L})`,
                  `= F(${impA - impB},${L}) = M(${resW},[㉡],${L})`
                ]
              }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${a}}{${L}}=${w1 - 1}\\frac{${aBorrow}}{${L}}$이므로 ㉠은 $${aBorrow}$, ㉡은 $${diffFrac}$이고, $${w1}\\frac{${n1}}{${d1}}=\\frac{${imp1}}{${d1}}=\\frac{${impA}}{${L}}$이므로 ㉢은 $${imp1}$, ㉣은 $${impA}$이다.`
      };
    }
  });

  // 묶음 17, 18 (번호 38, 39, 40) - 3단계: 합이 1보다 큰 이분모 진분수의 덧셈을 계산하여 대분수로 나타내기
  T.push({
    id: 'w51420',
    name: '이분모 진분수의 덧셈하여 대분수로 나타내기',
    pages: [38, 39, 40],
    level: 3,
    gen(R) {
      let d1, d2, n1, n2;
      while (true) {
        d1 = R.int(3, 20);
        d2 = R.int(3, 20);
        if (d1 === d2 || d1 % d2 === 0 || d2 % d1 === 0) continue;
        const L = H.lcm(d1, d2);
        if (L > 72) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        const sum = n1 * (L / d1) + n2 * (L / d2);
        if (sum > L) break;
      }
      const L = H.lcm(d1, d2);
      const a = n1 * (L / d1), b = n2 * (L / d2);
      const sum = a + b;
      const ch = fChoices(R, sum, L);

      return {
        question: '다음을 계산하여 대분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE169H',
          input: { mode: 'box', boxed: true, lines: [`F(${n1},${d1}) + F(${n2},${d2})`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}}+\\frac{${n2}}{${d2}}=\\frac{${a}}{${L}}+\\frac{${b}}{${L}}=\\frac{${sum}}{${L}}=${texF(sum, L)}$이다.`
      };
    }
  });

  // 묶음 20 (번호 42, 43) - 4단계: 상자 안의 두 대분수의 차 구하기 (받아내림 있음)
  T.push({
    id: 'w51421',
    name: '두 대분수의 차 구하기',
    pages: [42, 43],
    level: 4,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(2, 10);
        d2 = R.int(2, 10);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 48) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * (L / d1) < n2 * (L / d2)) {
          w2 = R.int(1, 4);
          w1 = w2 + R.int(1, 3);
          break;
        }
      }
      const L = H.lcm(d1, d2);
      const v1 = (w1 * d1 + n1) * (L / d1);
      const v2 = (w2 * d2 + n2) * (L / d2);
      const diff = v1 - v2;

      const swap = R.int(0, 1) === 1;
      const leftStr = swap ? `M(${w2},${n2},${d2})` : `M(${w1},${n1},${d1})`;
      const rightStr = swap ? `M(${w1},${n1},${d1})` : `M(${w2},${n2},${d2})`;
      const ch = fChoices(R, diff, L);

      return {
        question: '두 분수의 차를 구해 보세요.',
        figure: {
          tool: 'drawFracBoxE169H',
          input: { mode: 'box', boxed: true, cols: 2, lines: [leftStr, rightStr] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} > ${w2}\\frac{${n2}}{${d2}}$이므로 두 분수의 차는 $${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=${texF(diff, L)}$이다.`
      };
    }
  });

  // 묶음 21 - 유형 A (번호 44) - 4단계: 선분 호 도식에서 부분 길이(대분수의 차) 구하기
  T.push({
    id: 'w51422',
    name: '선분 도식에서 빈칸에 알맞은 분수 구하기',
    pages: [44],
    level: 4,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(4, 12);
        d2 = R.int(2, 10);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 48) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * (L / d1) < n2 * (L / d2)) {
          w2 = R.int(2, 5);
          w1 = w2 + R.int(3, 6);
          break;
        }
      }
      const L = H.lcm(d1, d2);
      const v1 = (w1 * d1 + n1) * (L / d1);
      const v2 = (w2 * d2 + n2) * (L / d2);
      const diff = v1 - v2;

      const askLeft = R.int(0, 1) === 0;
      const leftStr = askLeft ? '[㉠]' : `${w2} ${n2}/${d2}`;
      const rightStr = askLeft ? `${w2} ${n2}/${d2}` : '[㉠]';
      const color = R.pick(['초록', '주황', '파랑', '보라']);
      const ch = fChoices(R, diff, L);

      return {
        question: '그림을 보고 ㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracFlowMapE170H',
          input: {
            mode: 'segArc',
            total: `${w1} ${n1}/${d1}`,
            left: leftStr,
            right: rightStr,
            style: 'line',
            color
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=${texF(diff, L)}$이다.`
      };
    }
  });

  // 묶음 21 - 유형 B (번호 45) - 4단계: 연산 흐름 상자에서 받아내림이 있는 대분수의 뺄셈하기
  T.push({
    id: 'w51423',
    name: '연산 상자에서 대분수의 뺄셈하기',
    pages: [45],
    level: 4,
    gen(R) {
      let d1, d2, n1, n2, w1, w2;
      while (true) {
        d1 = R.int(3, 12);
        d2 = R.int(2, 10);
        if (d1 === d2) continue;
        const L = H.lcm(d1, d2);
        if (L > 48) continue;
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * (L / d1) < n2 * (L / d2)) {
          w2 = R.int(1, 3);
          w1 = w2 + R.int(1, 3);
          break;
        }
      }
      const L = H.lcm(d1, d2);
      const v1 = (w1 * d1 + n1) * (L / d1);
      const v2 = (w2 * d2 + n2) * (L / d2);
      const diff = v1 - v2;
      const color = R.pick(['노랑', '파랑', '초록', '분홍', '보라']);
      const ch = fChoices(R, diff, L);

      return {
        question: '㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracDiagramE169H',
          input: {
            mode: 'flow',
            start: `M(${w1},${n1},${d1})`,
            op: `− M(${w2},${n2},${d2})`,
            out: '[㉠]',
            color
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d1}}-${w2}\\frac{${n2}}{${d2}}=${texF(diff, L)}$이다.`
      };
    }
  });

  return {
    unit: 'w514',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const r = H.norm(t.gen(H.rng(seed)));
      const sp = (x) => String(x).replace(/\((?=[FM]\()/g, '( ').replace(/([\)\]])\)(?=\s|$)/g, '$1 )');
      if (r.figure && r.figure.input) {
        const I = r.figure.input;
        if (Array.isArray(I.lines)) I.lines = I.lines.map(sp);
        if (Array.isArray(I.eqLines)) I.eqLines = I.eqLines.map(sp);
        if (typeof I.eq === 'string') I.eq = sp(I.eq);
      }
      return r;
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w514',e)}}
