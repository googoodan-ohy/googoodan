// ---- w627
if(!CALLS['w627']){CALLS['w627']=1;try{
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

  // 묶음 1, 22 (문항 1, 2, 3, 4, 41, 42) - 2단계
  T.push({
    id: 'w62701',
    name: '비율이 같은 비를 찾아 비례식으로 나타내기',
    pages: [1, 2, 3, 4, 41, 42],
    level: 2,
    gen(R) {
      let a = R.int(2, 9), b = R.int(2, 9);
      while (a === b) b = R.int(2, 9);
      const k = R.int(2, 5);
      const ca = a * k, cb = b * k;

      const d1 = `${b} : ${a}`;
      const d2 = `${a * (k + 1)} : ${b * k}`;
      const d3 = `${a * k} : ${b * (k + 1)}`;
      const pool = R.shuffle([`${ca} : ${cb}`, d1, d2, d3]);

      const question = `비 $${a} : ${b}$${H.josa(b, '과와')} 비율이 같은 비를 찾아 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawRatioBoxE222H',
        input: {
          mode: 'box',
          lines: [pool.join(',      ')],
          footer: `${a} : ${b} = [㉠] : [㉡]`
        }
      };

      const correct = `$${ca}$, $${cb}$`;
      const wrongs = [
        `$${cb}$, $${ca}$`,
        `$${b}$, $${a}$`,
        `$${a * (k + 1)}$, $${b * k}$`,
        `$${a * k}$, $${b * (k + 1)}$`,
        `$${a + k}$, $${b + k}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `비 $${a} : ${b}$의 전항과 후항에 각각 $${k}$${H.josa(k, '을를')} 곱하면 $${ca} : ${cb}$이므로 ㉠은 $${ca}$, ㉡은 $${cb}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 2 (문항 5, 6) - 3단계
  T.push({
    id: 'w62702',
    name: '상황을 보고 비례식 세우기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const items = [
        ['쿠키', '개', '달걀', '개'],
        ['빵', '개', '달걀', '개'],
        ['마들렌', '개', '버터', '조각'],
        ['피자', '판', '치즈', '장'],
        ['김밥', '줄', '단무지', '개'],
        ['케이크', '개', '딸기', '개']
      ];
      const [item1, u1, item2, u2] = R.pick(items);
      let a = R.int(2, 7), b = R.int(2, 9);
      while (H.gcd(a, b) !== 1) b = R.int(2, 9);
      const k = R.int(2, 4);
      const ca = a * k, cb = b * k;

      const question = `${item1}${H.josa(item1, '과와')} ${item2}의 수를 보고 비례식을 세울 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawPropDiagramE228H',
        input: {
          mode: 'boxEq',
          bullets: [
            `${item1} ${a}${u1}를 만드는 데 ${item2} ${b}${u2}가 필요합니다.`,
            `${item1} ${ca}${u1}를 만드는 데 ${item2} ${cb}${u2}가 필요합니다.`
          ],
          eq: `(${item1}) : (${item2}) -> ${a} : [㉠] = [㉡] : [㉢]`
        }
      };

      const correct = `$${b}$, $${ca}$, $${cb}$`;
      const wrongs = [
        `$${b}$, $${cb}$, $${ca}$`,
        `$${ca}$, $${b}$, $${cb}$`,
        `$${cb}$, $${ca}$, $${b}$`,
        `$${a}$, $${ca}$, $${cb}$`,
        `$${b}$, $${ca}$, $${b * (k + 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${item1}의 수와 ${item2}의 수의 비를 비례식으로 나타내면 $${a} : ${b} = ${ca} : ${cb}$이므로 ㉠은 $${b}$, ㉡은 $${ca}$, ㉢은 $${cb}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 3 (문항 7, 8) - 3단계
  T.push({
    id: 'w62703',
    name: '주어진 비율이 되도록 비례식 완성하기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 3], [3, 4], [2, 5], [3, 5], [4, 5],
        [5, 6], [3, 7], [4, 7], [5, 7], [3, 8], [5, 8], [7, 8]
      ];
      const [n, d] = R.pick(pairs);
      const k1 = R.int(2, 4);
      const k2 = R.int(k1 + 1, 7);
      const a1 = n * k1, b1 = d * k1;
      const a2 = n * k2, b2 = d * k2;

      const question = `각 비율이 $\\frac{${n}}{${d}}$${H.josa(n, '이가')} 되도록 할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawPropBoxE225H',
        input: {
          mode: 'box',
          lines: [`${a1} : [㉠] = ${a2} : [㉡]`],
          borderColor: '초록'
        }
      };

      const correct = `$${b1}$, $${b2}$`;
      const wrongs = [
        `$${b2}$, $${b1}$`,
        `$${b1 + d}$, $${b2}$`,
        `$${b1}$, $${b2 + d}$`,
        `$${a1 + d}$, $${a2 + d}$`,
        `$${d * (k1 + 1)}$, $${d * (k2 + 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `비율이 $\\frac{${n}}{${d}}$이므로 전항과 후항의 비가 $${n} : ${d}$이다. $${a1} : ${b1} = ${a2} : ${b2}$이므로 ㉠은 $${b1}$, ㉡은 $${b2}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 4 (문항 9) - 3단계
  T.push({
    id: 'w62704',
    name: '비례식의 성질을 이용하여 옳은 비례식 찾기',
    pages: [9],
    level: 3,
    gen(R) {
      let a = R.int(2, 7), b = R.int(2, 8);
      while (H.gcd(a, b) !== 1) b = R.int(2, 8);
      const k = R.int(2, 5);
      const correct = R.pick([
        `$${a} : ${b} = ${a * k} : ${b * k}$`,
        `$${a * k} : ${b * k} = ${a} : ${b}$`
      ]);

      const wrongs = [];
      while (wrongs.length < 6) {
        const p = R.int(2, 9), q = R.int(2, 9);
        if (p === q) continue;
        const m1 = R.int(2, 4), m2 = R.int(2, 4);
        const r = R.pick([p * m1, p + m1, q * m1]);
        const s = R.pick([q * m2 + 1, q + m1, p * m2]);
        if (p * s !== q * r && r > 0 && s > 0) {
          wrongs.push(`$${p} : ${q} = ${r} : ${s}$`);
        }
      }

      const question = `비례식의 성질을 이용하여 옳은 비례식을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `비례식에서 외항의 곱과 내항의 곱이 같으므로 옳은 비례식은 ${correct}이다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 5 (문항 10, 11) - 3단계
  T.push({
    id: 'w62705',
    name: '옳지 않은 비례식 찾기',
    pages: [10, 11],
    level: 3,
    gen(R) {
      let a = R.int(2, 9), b = R.int(2, 9);
      while (a === b) b = R.int(2, 9);
      const k = R.int(2, 5);
      const wrongA = a * k;
      const wrongB = b * k + R.pick([-2, -1, 1, 2, 4]);
      const correct = `$${a} : ${b} = ${wrongA} : ${wrongB}$`;

      const wrongs = [];
      const used = new Set([`${a}:${b}`]);
      while (wrongs.length < 6) {
        let p = R.int(1, 11), q = R.int(2, 11);
        if (p === q || used.has(`${p}:${q}`)) continue;
        used.add(`${p}:${q}`);
        const m = R.int(2, 6);
        wrongs.push(`$${p} : ${q} = ${p * m} : ${q * m}$`);
      }

      const question = `비례식이 옳지 않은 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${a} : ${b} = ${wrongA} : ${wrongB}$에서 외항의 곱은 $${a} \\times ${wrongB} = ${a * wrongB}$이고 내항의 곱은 $${b} \\times ${wrongA} = ${b * wrongA}$이므로 옳지 않다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 6 (문항 12) - 2단계
  T.push({
    id: 'w62706',
    name: '실생활 조건을 보고□를 사용하여 비례식 세우기',
    pages: [12],
    level: 2,
    gen(R) {
      const contexts = [
        (a, b, c) => [
          `톱니의 수의 비가 $${a} : ${b}$인 두 톱니바퀴 ㉮, ㉯가 맞물려 돌아가고 있습니다. ㉮가 $${c}$번 돌 때 ㉯가 도는 횟수를 □번이라 하여 세운 비례식으로 알맞은 것을 고르세요.`,
          `$${a} : ${b} = □ : ${c}$`,
          [
            `$${a} : ${c} = □ : ${b}$`,
            `$□ : ${b} = ${c} : ${a}$`,
            `$${a} : □ = ${c} : ${b}$`,
            `$${b} : □ = ${c} : ${a}$`,
            `$${a} : ${b} = ${c} : □$`
          ],
          `톱니의 수와 회전수의 비는 반비례하므로 ㉯가 도는 횟수와 ㉮가 도는 횟수의 비가 $${a} : ${b}$이다. 따라서 $${a} : ${b} = □ : ${c}$이다.`
        ],
        (a, b, c) => [
          `가로와 세로의 비가 $${a} : ${b}$인 직사각형 모양의 액자가 있습니다. 가로가 $${c}\\text{ cm}$일 때 세로를 $□\\text{ cm}$라 하여 세운 비례식으로 알맞은 것을 고르세요.`,
          `$${a} : ${b} = ${c} : □$`,
          [
            `$${a} : ${c} = □ : ${b}$`,
            `$${b} : ${a} = ${c} : □$`,
            `$□ : ${a} = ${c} : ${b}$`,
            `$${b} : □ = ${c} : ${a}$`,
            `$${a} : ${b} = □ : ${c}$`
          ],
          `가로와 세로의 비가 $${a} : ${b}$이므로 $${a} : ${b} = ${c} : □$이다.`
        ],
        (a, b, c) => [
          `흰색 물감과 빨간색 물감을 $${a} : ${b}$의 비로 섞어 분홍색 물감을 만들려고 합니다. 흰색 물감이 $${c}\\text{ mL}$일 때 필요한 빨간색 물감의 양을 $□\\text{ mL}$라 하여 세운 비례식으로 알맞은 것을 고르세요.`,
          `$${a} : ${b} = ${c} : □$`,
          [
            `$${a} : ${c} = □ : ${b}$`,
            `$${b} : ${a} = ${c} : □$`,
            `$□ : ${a} = ${c} : ${b}$`,
            `$${b} : □ = ${c} : ${a}$`,
            `$${a} : ${b} = □ : ${c}$`
          ],
          `흰색 물감과 빨간색 물감의 양의 비가 $${a} : ${b}$이므로 $${a} : ${b} = ${c} : □$이다.`
        ]
      ];
      let a = R.int(3, 9), b = R.int(3, 9);
      while (H.gcd(a, b) !== 1) b = R.int(3, 9);
      const k = R.int(4, 9);
      const fn = R.pick(contexts);
      const c = fn === contexts[0] ? b * k : a * k;
      const [question, correct, wrongs, solution] = fn(a, b, c);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return { question, choices, answer, solution };
    }
  });

  // 묶음 7 (문항 13) - 4단계
  T.push({
    id: 'w62707',
    name: '문장제 문제를 풀기 위한 비례식 찾기',
    pages: [13],
    level: 4,
    gen(R) {
      let a = R.int(2, 8), b = R.int(2, 8);
      while (a === b) b = R.int(2, 8);
      let d = R.int(5, 15);
      while (d === a || d === b) d = R.int(5, 15);

      const scenes = [
        [
          `높이가 $${a}\\text{ m}$인 국기 게양대의 그림자 길이가 $${b}\\text{ m}$입니다.`,
          `같은 시각에 생긴 옆 건물의 그림자 길이가 $${d}\\text{ m}$라면 옆 건물의 높이는 몇 $\\text{m}$입니까?`,
          '옆 건물의 높이', 'm'
        ],
        [
          `길이가 $${a}\\text{ m}$인 막대의 그림자 길이가 $${b}\\text{ m}$입니다.`,
          `같은 시각에 서 있는 나무의 그림자 길이가 $${d}\\text{ m}$라면 나무의 높이는 몇 $\\text{m}$입니까?`,
          '나무의 높이', 'm'
        ],
        [
          `밀가루 $${a}$컵으로 식빵 $${b}$개를 만들 수 있습니다.`,
          `식빵 $${d}$개를 만들려면 밀가루는 몇 컵 필요합니까?`,
          '필요한 밀가루의 양', '컵'
        ]
      ];
      const [line1, line2, target, unit] = R.pick(scenes);

      const question = `다음 문제를 풀 때, ${target}를 $□\\text{ ${unit}}$라 하여 세운 비례식으로 알맞은 것을 고르세요.`;
      const figure = {
        tool: 'drawPropDiagramE228H',
        input: {
          mode: 'boxEq',
          bullets: [line1, line2].map(x => x.replace(/\\text\{\s*([^}]*)\}/g, ' $1').replace(/\$/g, '').replace(/\s+/g, ' '))
        }
      };

      const correct = `$${a} : ${b} = □ : ${d}$`;
      const wrongs = [
        `$${a} : ${d} = □ : ${b}$`,
        `$${a} : □ = ${d} : ${b}$`,
        `$${a} : ${b} = ${d} : □$`,
        `$□ : ${a} = ${b} : ${d}$`,
        `$${b} : ${a} = □ : ${d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `주어진 조건의 비를 차례로 나타내면 $${a} : ${b} = □ : ${d}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 8, 23 (문항 14, 43, 44) - 4단계
  T.push({
    id: 'w62708',
    name: '비례식을 활용하여 실생활 문제 해결하기',
    pages: [14, 43, 44],
    level: 4,
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const d1 = R.int(3, 8);
        const payPerDay = R.int(6, 15) * 1000;
        const p1 = d1 * payPerDay;
        let d2 = R.int(12, 30);
        while (d2 === d1) d2 = R.int(12, 30);
        const ans = d2 * payPerDay;
        const question = `어떤 사람이 $${d1}$일간 일을 하고 $${p1}$원을 받았습니다. 이 사람이 같은 조건으로 $${d2}$일간 일을 하면 몇 원을 받는지 구하세요.`;
        const solution = `$${d1} : ${p1} = ${d2} : □$에서 $□ = ${p1} \\times ${d2} \\div ${d1} = ${ans}$(원)이다.`;
        return { question, answer: ans, solution };
      } else if (mode === 2) {
        const l1 = R.int(3, 9);
        const gPerL = R.int(25, 45);
        const g1 = l1 * gPerL;
        let l2 = R.int(10, 25);
        while (l2 === l1) l2 = R.int(10, 25);
        const ans = l2 * gPerL;
        const question = `$${l1}\\text{ L}$의 바닷물을 증발시키면 $${g1}\\text{ g}$의 소금을 얻습니다. 같은 농도의 바닷물 $${l2}\\text{ L}$를 증발시키면 소금은 몇 $\\text{g}$ 나오는지 구하세요.`;
        const solution = `$${l1} : ${g1} = ${l2} : □$에서 $□ = ${g1} \\times ${l2} \\div ${l1} = ${ans}$($\\text{g}$)이다.`;
        return { question, answer: ans, solution };
      } else {
        const w1 = R.int(2, 6);
        const perUnit = R.int(15, 45);
        const s1 = w1 * perUnit;
        const k = R.int(3, 9);
        const s2 = s1 * k;
        const ans = w1 * k;
        const question = `사탕수수 $${w1}\\text{ kg}$으로 설탕 $${s1}\\text{ g}$을 만들 수 있습니다. 설탕 $${s2}\\text{ g}$을 만들려면 사탕수수는 몇 $\\text{kg}$ 필요한지 구하세요.`;
        const solution = `$${w1} : ${s1} = □ : ${s2}$에서 $□ = ${w1} \\times ${s2} \\div ${s1} = ${ans}$($\\text{kg}$)이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  // 묶음 9 (문항 15, 16) - 4단계
  T.push({
    id: 'w62709',
    name: '비례배분 식을 완성하여 몫 구하기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const pairs = [
        ['형', '동생'], ['언니', '동생'], ['오빠', '동생'], ['누나', '동생']
      ];
      const [p1, p2] = R.pick(pairs);
      let a = R.int(1, 5), b = R.int(1, 5);
      while (a === b) b = R.int(1, 5);
      const sum = a + b;
      const unit = R.int(5, 25) * 100;
      const total = sum * unit;
      const askFirst = R.int(0, 1) === 0;
      const targetPerson = askFirst ? p1 : p2;
      const targetNum = askFirst ? a : b;
      const otherNum = askFirst ? b : a;
      const ansVal = targetNum * unit;

      const question = `용돈 $${total}$원을 ${p1}${H.josa(p1, '과와')} ${p2}이 $${a} : ${b}$${H.josa(b, '으로')} 나누어 가지려고 합니다. ${targetPerson}${H.josa(targetPerson, '이가')} 얼마를 가질 수 있는지 구하려고 할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'eqLines',
          lines: [`${total} × F([㉠], ${a} + ${b}) = [㉡] (원)`],
          boxed: true,
          align: 'center'
        }
      };

      const correct = `$${targetNum}$, $${ansVal}$`;
      const wrongs = [
        `$${otherNum}$, $${otherNum * unit}$`,
        `$${targetNum}$, $${otherNum * unit}$`,
        `$${otherNum}$, $${ansVal}$`,
        `$${sum}$, $${ansVal}$`,
        `$${targetNum}$, $${ansVal + unit}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `전체 $${total}$원의 $\\frac{${targetNum}}{${a}+${b}}$만큼 가지므로 ㉠은 $${targetNum}$이고, ㉡은 $${total} \\times \\frac{${targetNum}}{${sum}} = ${ansVal}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 10 (문항 17, 18, 19, 20) - 4단계
  T.push({
    id: 'w62710',
    name: '비례배분 계산 과정의 빈칸 채우기',
    pages: [17, 18, 19, 20],
    level: 4,
    gen(R) {
      let a = R.int(2, 7), b = R.int(1, 6);
      while (a === b || H.gcd(a, b) !== 1) b = R.int(1, 6);
      const sum = a + b;
      const mult = R.int(3, 20) * (R.int(0, 1) === 0 ? 1 : 10);
      const total = sum * mult;
      const resA = a * mult;
      const resB = b * mult;
      const items = [
        ['', ''], ['리본 ', 'cm'], ['색 테이프 ', 'cm'], ['끈 ', 'cm']
      ];
      const [prefix, unit] = R.pick(items);
      const valText = unit ? `$${total}\\text{ ${unit}}$` : `$${total}$`;

      const question = `${prefix}${valText}${H.josa(unit || total, '을를')} $${a} : ${b}$${H.josa(b, '으로')} 비례배분하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawPropDiagramE228H',
        input: {
          mode: 'divSteps',
          total: total,
          boxed: false,
          ...(unit ? { unit: unit } : {}),
          sumDen: sum,
          rows: [
            { num: a, denA: a, denB: '[㉠]', resNum: a, res: '[㉡]' },
            { num: b, denA: a, denB: b, resNum: b, res: '[㉢]' }
          ]
        }
      };

      const correct = `$${b}$, $${resA}$, $${resB}$`;
      const wrongs = [
        `$${a}$, $${resA}$, $${resB}$`,
        `$${b}$, $${resB}$, $${resA}$`,
        `$${sum}$, $${resA}$, $${resB}$`,
        `$${b}$, $${resA + mult}$, $${resB - mult}$`,
        `$${a}$, $${resB}$, $${resA}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `비의 전항과 후항의 합은 $${a} + ${b} = ${sum}$이므로 ㉠은 $${b}$이다. 따라서 ㉡은 $${total} \\times \\frac{${a}}{${sum}} = ${resA}$, ㉢은 $${total} \\times \\frac{${b}}{${sum}} = ${resB}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 11 (문항 21, 22, 23, 24) - 4단계
  T.push({
    id: 'w62711',
    name: '실생활에서 전체를 주어진 비로 비례배분하기',
    pages: [21, 22, 23, 24],
    level: 4,
    gen(R) {
      let a = R.int(2, 7), b = R.int(2, 7);
      while (H.gcd(a, b) !== 1) b = R.int(2, 7);
      const sum = a + b;
      const mult = R.int(4, 15);
      const total = sum * mult;
      const askFirst = R.int(0, 1) === 0;
      const ans = (askFirst ? a : b) * mult;

      const templates = [
        () => {
          const names = R.sample(['제현', '민수', '새롬', '혜리', '지우', '서연'], 2);
          const item = R.pick([['붙임 딱지', '장'], ['젤리', '개'], ['사탕', '개'], ['구슬', '개'], ['색종이', '장']]);
          const target = askFirst ? names[0] : names[1];
          return `${item[0]} $${total}$${item[1]}${H.josa(item[1], '을를')} ${names[0]}${H.josa(names[0], '과와')} ${names[1]}${H.josa(names[1], '이가')} $${a} : ${b}$의 비로 나누어 가지려고 합니다. ${target}${H.josa(target, '이가')} 가지게 되는 ${item[0]}${H.josa(item[0], '은는')} 몇 ${item[1]}인지 구하세요.`;
        },
        () => {
          const colors = R.pick([['빨간', '파란'], ['노란', '초록'], ['검은', '파란']]);
          const item = R.pick([['색연필', '자루'], ['볼펜', '자루'], ['공책', '권']]);
          const target = askFirst ? colors[0] : colors[1];
          return `${colors[0]} ${item[0]}${H.josa(item[0], '과와')} ${colors[1]} ${item[0]}${H.josa(item[0], '이가')} $${a} : ${b}$의 비로 있습니다. ${item[0]}${H.josa(item[0], '이가')} 모두 $${total}$${item[1]}${H.josa(item[1], '이다') === '이다' ? '이라면' : '라면'}, ${target} ${item[0]}${H.josa(item[0], '은는')} 몇 ${item[1]}인지 구하세요.`;
        }
      ];

      const question = R.pick(templates)();
      const targetNum = askFirst ? a : b;
      const solution = `$${total} \\times \\frac{${targetNum}}{${a}+${b}} = ${total} \\times \\frac{${targetNum}}{${sum}} = ${ans}$이다.`;
      return { question, answer: ans, solution };
    }
  });

  // 묶음 12 (문항 25, 26) - 2단계
  T.push({
    id: 'w62712',
    name: '비율이 같은 비 찾기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      let a = R.int(2, 8), b = R.int(2, 9);
      while (H.gcd(a, b) !== 1) b = R.int(2, 9);

      const isMultiply = R.int(0, 1) === 0;
      let qA, qB, cA, cB;
      if (isMultiply) {
        qA = a; qB = b;
        const k = R.int(3, 8);
        cA = a * k; cB = b * k;
      } else {
        const k = R.int(3, 7);
        qA = a * k; qB = b * k;
        cA = a; cB = b;
      }

      const question = `비율이 $${qA} : ${qB}$${H.josa(qB, '과와')} 같은 것을 고르세요.`;
      const correct = `$${cA} : ${cB}$`;
      const wrongs = [
        `$${cB} : ${cA}$`,
        `$${a * 2} : ${b * 3}$`,
        `$${a * 3} : ${b * 4}$`,
        `$${a * 4} : ${b * 3}$`,
        `$${cA + a} : ${cB}$`,
        `$${cA} : ${cB + b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `비의 전항과 후항에 0이 아닌 같은 수를 곱하거나 나누어도 비율은 같으므로 비율이 $${qA} : ${qB}$${H.josa(qB, '과와')} 같은 것은 $${cA} : ${cB}$이다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 13 (문항 27) - 4단계
  T.push({
    id: 'w62713',
    name: '소수의 비를 가장 간단한 자연수의 비로 나타내기 (소수 한 자리와 두 자리)',
    pages: [27],
    level: 4,
    gen(R) {
      // 한쪽은 소수 첫째 자리, 한쪽은 소수 둘째 자리
      const g = R.pick([2, 4, 5, 8]);
      let p = R.int(3, 25), q = R.int(3, 35);
      while (H.gcd(p, q) !== 1 || (p * g) % 10 !== 0 || (q * g) % 10 === 0 || (q * g) % 100 === 0) {
        p = R.int(3, 25);
        q = R.int(3, 35);
      }
      const swap = R.int(0, 1) === 0;
      const n1 = swap ? q : p;
      const n2 = swap ? p : q;
      const v1 = ((n1 * g) / 100).toString();
      const v2 = ((n2 * g) / 100).toString();

      const question = `다음 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`;
      const figure = {
        tool: 'drawRatioBoxE222H',
        input: {
          mode: 'box',
          lines: [`${v1} : ${v2}`]
        }
      };

      const correct = `$${n1} : ${n2}$`;
      const wrongs = [
        `$${n2} : ${n1}$`,
        `$${n1 * g} : ${n2 * g}$`,
        `$${n1 * 2} : ${n2 * 2}$`,
        `$${n1 + 1} : ${n2}$`,
        `$${n1} : ${n2 + 2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `전항과 후항에 각각 $100$을 곱한 뒤 최대공약수 $${g}$${H.josa(g, '으로')} 나누면 $${n1} : ${n2}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 14 (문항 28) - 4단계
  T.push({
    id: 'w62714',
    name: '소수 두 자리 수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [28],
    level: 4,
    gen(R) {
      const g = R.pick([3, 4, 6, 8, 9, 12, 15, 16]);
      let p = R.int(2, 15), q = R.int(2, 15);
      while (H.gcd(p, q) !== 1 || (p * g) % 10 === 0 || (q * g) % 10 === 0) {
        p = R.int(2, 15);
        q = R.int(2, 15);
      }
      const v1 = ((p * g) / 100).toFixed(2);
      const v2 = ((q * g) / 100).toFixed(2);

      const question = `다음 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`;
      const figure = {
        tool: 'drawRatioBoxE222H',
        input: {
          mode: 'box',
          lines: [`${v1} : ${v2}`]
        }
      };

      const correct = `$${p} : ${q}$`;
      const wrongs = [
        `$${q} : ${p}$`,
        `$${p * g} : ${q * g}$`,
        `$${p * 2} : ${q * 2}$`,
        `$${p + 1} : ${q}$`,
        `$${p} : ${q + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${v1} : ${v2}$의 전항과 후항에 $100$을 곱하여 $${p * g} : ${q * g}$${H.josa(q * g, '으로')} 만든 뒤 $${g}$${H.josa(g, '으로')} 나누면 $${p} : ${q}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 15 (문항 29) - 4단계
  T.push({
    id: 'w62715',
    name: '분모가 서로소인 진분수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [29],
    level: 4,
    gen(R) {
      let d1 = R.int(3, 9), d2 = R.int(3, 9);
      while (H.gcd(d1, d2) !== 1) d2 = R.int(3, 9);
      let n1 = R.int(1, d1 - 1), n2 = R.int(1, d2 - 1);
      while (H.gcd(n1, d1) !== 1) n1 = R.int(1, d1 - 1);
      while (H.gcd(n2, d2) !== 1) n2 = R.int(1, d2 - 1);

      const a = n1 * d2, b = n2 * d1;
      const g = H.gcd(a, b);
      const ca = a / g, cb = b / g;

      const question = `$\\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}}$를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`;
      const correct = `$${ca} : ${cb}$`;
      const wrongs = [
        `$${cb} : ${ca}$`,
        `$${n1 * n2} : ${d1 * d2}$`,
        `$${d1 * d2} : ${n1 * n2}$`,
        `$${n1} : ${n2}$`,
        `$${d2} : ${d1}$`,
        `$${ca + 1} : ${cb}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `전항과 후항에 분모의 최소공배수인 $${d1 * d2}$${H.josa(d1 * d2, '을를')} 곱하고 간단히 하면 $${ca} : ${cb}$이다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 16 (문항 30) - 4단계
  T.push({
    id: 'w62716',
    name: '진분수의 비를 가장 간단한 자연수의 비로 나타내기 (상자)',
    pages: [30],
    level: 4,
    gen(R) {
      const pairs = [
        [4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 15], [12, 16], [12, 18]
      ];
      const [d1, d2] = R.pick(pairs);
      const swap = R.int(0, 1) === 0;
      const den1 = swap ? d2 : d1;
      const den2 = swap ? d1 : d2;
      let n1 = R.int(1, den1 - 1), n2 = R.int(1, den2 - 1);
      while (H.gcd(n1, den1) !== 1) n1 = R.int(1, den1 - 1);
      while (H.gcd(n2, den2) !== 1) n2 = R.int(1, den2 - 1);

      const l = H.lcm(den1, den2);
      const a = n1 * (l / den1), b = n2 * (l / den2);
      const g = H.gcd(a, b);
      const ca = a / g, cb = b / g;

      const question = `다음 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`;
      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'eqLines',
          lines: [`${n1}/${den1} : ${n2}/${den2}`],
          boxed: true,
          align: 'center'
        }
      };

      const correct = `$${ca} : ${cb}$`;
      const wrongs = [
        `$${cb} : ${ca}$`,
        `$${n1 * den2} : ${n2 * den1}$`,
        `$${n1} : ${n2}$`,
        `$${ca * 2} : ${cb * 2}$`,
        `$${ca + 1} : ${cb}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `전항과 후항에 분모의 최소공배수인 $${l}$${H.josa(l, '을를')} 곱하고 간단히 하면 $${ca} : ${cb}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 17 (문항 31) - 4단계
  T.push({
    id: 'w62717',
    name: '분수와 소수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [31],
    level: 4,
    gen(R) {
      const den = R.pick([2, 4, 5, 8]);
      const whole = R.int(1, 4);
      let rem = R.int(1, den - 1);
      while (H.gcd(rem, den) !== 1) rem = R.int(1, den - 1);
      const num1 = whole * den + rem; // num1 / den

      let dec10 = R.int(11, 59);
      while (dec10 % 10 === 0) dec10 = R.int(11, 59);
      const decStr = (dec10 / 10).toFixed(1);

      // (num1 / den) : (dec10 / 10) = (num1 * 10) : (dec10 * den)
      const a = num1 * 10, b = dec10 * den;
      const g = H.gcd(a, b);
      const ca = a / g, cb = b / g;

      const question = `$${whole}\\frac{${rem}}{${den}} : ${decStr}$${H.josa(decStr, '을를')} 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`;
      const correct = `$${ca} : ${cb}$`;
      const wrongs = [
        `$${cb} : ${ca}$`,
        `$${num1} : ${dec10}$`,
        `$${ca * 2} : ${cb * 2}$`,
        `$${ca + 1} : ${cb}$`,
        `$${ca} : ${cb + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${whole}\\frac{${rem}}{${den}} : ${decStr} = \\frac{${num1}}{${den}} : \\frac{${dec10}}{10}$에서 전항과 후항을 자연수로 고쳐 간단히 하면 $${ca} : ${cb}$이다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 18 (문항 32, 33) - 2단계
  T.push({
    id: 'w62718',
    name: '비례식에서 외항과 내항 찾기',
    pages: [32, 33],
    level: 2,
    gen(R) {
      let a = R.int(2, 9), b = R.int(2, 9);
      while (a === b) b = R.int(2, 9);
      const k = R.int(2, 5);
      const c = a * k, d = b * k;
      const askOuter = R.int(0, 1) === 0;
      const termName = askOuter ? '외항' : '내항';

      const question = `다음 비례식에서 ${termName}을 바르게 나타낸 것을 고르세요.`;
      const figure = {
        tool: 'drawPropBoxE225H',
        input: {
          mode: 'box',
          lines: [`${a} : ${b} = ${c} : ${d}`],
          borderColor: '초록'
        }
      };

      const correct = askOuter ? `$${a}$, $${d}$` : `$${b}$, $${c}$`;
      const wrongs = [
        askOuter ? `$${b}$, $${c}$` : `$${a}$, $${d}$`,
        `$${a}$, $${b}$`,
        `$${c}$, $${d}$`,
        `$${a}$, $${c}$`,
        `$${b}$, $${d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `비례식 $${a} : ${b} = ${c} : ${d}$에서 바깥쪽에 있는 두 항 $${a}$, $${d}$는 외항이고, 안쪽에 있는 두 항 $${b}$, $${c}$는 내항이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 19 (문항 34, 35) - 3단계
  T.push({
    id: 'w62719',
    name: '비례식이 되도록 빈칸에 알맞은 비 고르기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      let a = R.int(2, 9), b = R.int(2, 9);
      while (H.gcd(a, b) !== 1) b = R.int(2, 9);
      const k = R.int(2, 5);
      const ca = a * k, cb = b * k;

      const question = `비례식이 되도록 □ 안에 알맞은 비를 고르세요.`;
      const figure = {
        tool: 'drawRatioBoxE222H',
        input: {
          mode: 'box',
          lines: [`${a} : ${b} = (  □  )`]
        }
      };

      const correct = `$${ca} : ${cb}$`;
      const wrongs = [
        `$${cb} : ${ca}$`,
        `$${b} : ${a}$`,
        `$${a * 2} : ${b * 3}$`,
        `$\\frac{1}{${a}} : \\frac{1}{${b}}$`,
        `$${a + k} : ${b + k}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${a} : ${b}$의 전항과 후항에 각각 $${k}$${H.josa(k, '을를')} 곱하면 $${ca} : ${cb}$이므로 비례식이 된다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 20 (문항 36, 37, 38, 39) - 4단계
  T.push({
    id: 'w62720',
    name: '비례식의 성질을 이용하여 □ 안에 알맞은 수 구하기',
    pages: [36, 37, 38, 39],
    level: 4,
    gen(R) {
      let a = R.int(2, 9), b = R.int(2, 9);
      while (H.gcd(a, b) !== 1) b = R.int(2, 9);
      const k = R.int(2, 9);
      const c = a * k, d = b * k;
      const pos = R.int(0, 3);
      let expr, ans, sol;
      if (pos === 0) {
        expr = `[□] : ${b} = ${c} : ${d}`;
        ans = a;
        sol = `외항의 곱과 내항의 곱이 같으므로 $□ \\times ${d} = ${b} \\times ${c}$, $□ = ${b * c} \\div ${d} = ${a}$이다.`;
      } else if (pos === 1) {
        expr = `${a} : [□] = ${c} : ${d}`;
        ans = b;
        sol = `외항의 곱과 내항의 곱이 같으므로 $□ \\times ${c} = ${a} \\times ${d}$, $□ = ${a * d} \\div ${c} = ${b}$이다.`;
      } else if (pos === 2) {
        expr = `${a} : ${b} = [□] : ${d}`;
        ans = c;
        sol = `외항의 곱과 내항의 곱이 같으므로 $${b} \\times □ = ${a} \\times ${d}$, $□ = ${a * d} \\div ${b} = ${c}$이다.`;
      } else {
        expr = `${a} : ${b} = ${c} : [□]`;
        ans = d;
        sol = `외항의 곱과 내항의 곱이 같으므로 $${a} \\times □ = ${b} \\times ${c}$, $□ = ${b * c} \\div ${a} = ${d}$이다.`;
      }

      const question = `비례식에서 □ 안에 알맞은 수를 구하세요.`;
      const figure = {
        tool: 'drawRatioBoxE222H',
        input: {
          mode: 'box',
          lines: [expr]
        }
      };
      return { question, figure, answer: ans, solution: sol };
    }
  });

  // 묶음 21 (문항 40) - 4단계
  T.push({
    id: 'w62721',
    name: '높이가 같은 두 도형의 밑변의 길이의 비를 이용하여 넓이 구하기',
    pages: [40],
    level: 4,
    gen(R) {
      let a = R.int(2, 6), b = R.int(2, 8);
      while (a === b) b = R.int(2, 8);
      const mult = R.int(2, 5);
      const baseA = a * mult, baseB = b * mult;
      const unitArea = R.int(5, 25);
      const areaA = a * unitArea;
      const areaB = b * unitArea;
      const shape = R.pick(['삼각형', '평행사변형']);

      const question = `높이가 같은 두 ${shape} (가)와 (나)가 있습니다. (가), (나)의 밑변의 길이가 각각 $${baseA}\\text{ cm}$, $${baseB}\\text{ cm}$라고 할 때, (가)의 넓이가 $${areaA}\\text{ cm}^2$이면 (나)의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`;
      const solution = `높이가 같은 두 ${shape}의 넓이의 비는 밑변의 길이의 비와 같으므로 $${baseA} : ${baseB} = ${areaA} : □$에서 $□ = ${areaA} \\times ${baseB} \\div ${baseA} = ${areaB}$($\\text{cm}^2$)이다.`;
      return { question, answer: areaB, solution };
    }
  });

  // 묶음 24 (문항 45, 46) - 4단계
  T.push({
    id: 'w62722',
    name: '그림을 보고 물건을 주어진 비로 비례배분하기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      let a = R.int(1, 4), b = R.int(1, 5);
      while (a + b > 7) { a = R.int(1, 3); b = R.int(1, 4); }
      const sum = a + b;
      const mult = R.int(2, 3);
      const total = sum * mult;
      const ansA = a * mult, ansB = b * mult;

      const items = [
        ['사과', '빨강'], ['귤', '주황'], ['구슬', '파랑'], ['구슬', '초록'], ['구슬', '보라']
      ];
      const [kind, color] = R.pick(items);

      const question = `${kind} $${total}$개를 $${a} : ${b}$${H.josa(b, '으로')} 비례배분하여 그림으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawPropItemsE228H',
        input: {
          mode: 'splitBoxes',
          kind: kind,
          color: color,
          count: total,
          blanks: ['㉠', '㉡']
        }
      };

      const correct = `$${ansA}$개, $${ansB}$개`;
      const wrongs = [
        `$${ansB}$개, $${ansA}$개`,
        `$${a}$개, $${b}$개`,
        `$${ansA + 1}$개, $${ansB - 1}$개`,
        `$${ansA - 1}$개, $${ansB + 1}$개`,
        `$${b}$개, $${a}$개`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `전체 $${total}$개를 $${a} : ${b}$${H.josa(b, '으로')} 비례배분하면 ㉠은 $${total} \\times \\frac{${a}}{${sum}} = ${ansA}$(개), ㉡은 $${total} \\times \\frac{${b}}{${sum}} = ${ansB}$(개)이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 25 (문항 47, 48) - 4단계
  T.push({
    id: 'w62723',
    name: '끈이나 철사의 길이를 주어진 비로 나누기',
    pages: [47, 48],
    level: 4,
    gen(R) {
      let a = R.int(1, 5), b = R.int(2, 7);
      while (H.gcd(a, b) !== 1) b = R.int(2, 7);
      const sum = a + b;
      const mult = R.int(12, 35);
      const total = sum * mult;
      const ansA = a * mult, ansB = b * mult;
      const item = R.pick(['끈', '철사', '리본', '색 테이프']);

      const question = `길이가 $${total}\\text{ cm}$인 ${item}${H.josa(item, '을를')} 주어진 비로 나누려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawPropDiagramE228H',
        input: {
          mode: 'splitPair',
          val: total,
          ratio: `${a} : ${b}`,
          pink: true,
          blanks: ['㉠', '㉡']
        }
      };

      const correct = `$${ansA}$, $${ansB}$`;
      const wrongs = [
        `$${ansB}$, $${ansA}$`,
        `$${ansA + mult}$, $${ansB - mult}$`,
        `$${ansA - mult}$, $${ansB + mult}$`,
        `$${a * 10}$, $${b * 10}$`,
        `$${ansA + a}$, $${ansB - a}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${total}\\text{ cm}$를 $${a} : ${b}$${H.josa(b, '으로')} 비례배분하면 ㉠은 $${total} \\times \\frac{${a}}{${sum}} = ${ansA}$, ㉡은 $${total} \\times \\frac{${b}}{${sum}} = ${ansB}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 26, 27 (문항 49, 50) - 4단계
  T.push({
    id: 'w62724',
    name: '비의 성질(곱셈)을 이용하여 비례식의 빈칸 채우기',
    pages: [49, 50],
    level: 4,
    gen(R) {
      let a = R.int(2, 9), b = R.int(2, 9);
      while (a === b) b = R.int(2, 9);
      const k = R.int(2, 7);
      const ca = a * k, cb = b * k;

      const question = `비의 성질을 이용하여 비례식을 완성할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawRatioFlowE222H',
        input: {
          mode: 'arrows',
          left: `${a} : ${b}`,
          right: `${ca} : [㉢]`,
          topOp: '× [㉠]',
          botOp: '× [㉡]',
          eqSign: true
        }
      };

      const correct = `$${k}$, $${k}$, $${cb}$`;
      const wrongs = [
        `$${k}$, $${k}$, $${ca}$`,
        `$${a}$, $${b}$, $${cb}$`,
        `$${k}$, $${b}$, $${cb}$`,
        `$${k + 1}$, $${k + 1}$, $${b * (k + 1)}$`,
        `$${b}$, $${k}$, $${cb}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `전항 $${a}$에 $${k}$${H.josa(k, '을를')} 곱하면 $${ca}$이므로 ㉠과 ㉡은 모두 $${k}$이고, 후항 $${b}$에 $${k}$${H.josa(k, '을를')} 곱하면 ㉢은 $${cb}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 28, 29 (문항 51, 52) - 3단계
  T.push({
    id: 'w62725',
    name: '비의 성질(나눗셈)을 이용하여 비율이 같은 비 만들기',
    pages: [51, 52],
    level: 3,
    gen(R) {
      let a = R.int(2, 9), b = R.int(2, 9);
      while (H.gcd(a, b) !== 1) b = R.int(2, 9);
      const k = R.int(3, 9);
      const la = a * k, lb = b * k;

      const question = `비의 성질을 이용하여 비율이 같은 비를 만들려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const figure = {
        tool: 'drawRatioFlowE222H',
        input: {
          mode: 'arrows',
          pill: true,
          left: `${la} : ${lb}`,
          right: `[㉡] : ${b}`,
          topOp: '÷ [㉠]',
          botOp: '÷ [㉢]',
          colors: ['초록', '파랑']
        }
      };

      const correct = `$${k}$, $${a}$, $${k}$`;
      const wrongs = [
        `$${a}$, $${k}$, $${a}$`,
        `$${k}$, $${b}$, $${k}$`,
        `$${b}$, $${a}$, $${b}$`,
        `$${k}$, $${a}$, $${b}$`,
        `$${k + 1}$, $${a}$, $${k + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `후항 $${lb}$${H.josa(lb, '을를')} $${k}$${H.josa(k, '으로')} 나누면 $${b}$이므로 ㉠과 ㉢은 $${k}$이고, 전항 $${la}$${H.josa(la, '을를')} $${k}$${H.josa(k, '으로')} 나누면 ㉡은 $${a}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 30 (문항 53, 54) - 3단계
  T.push({
    id: 'w62726',
    name: '실생활의 소수 기록의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [53, 54],
    level: 3,
    gen(R) {
      const names = R.sample(['태주', '유리', '선호', '병지', '민준', '서연', '하은', '도윤'], 2);
      const isJump = R.int(0, 1) === 0;
      let a, b, g;
      if (isJump) {
        g = R.pick([2, 3, 4]);
        a = R.int(5, 12);
        b = R.int(5, 12);
        while (H.gcd(a, b) !== 1 || (a * g) % 10 === 0 || (b * g) % 10 === 0) {
          a = R.int(5, 12);
          b = R.int(5, 12);
        }
      } else {
        g = 1;
        a = R.int(81, 119);
        b = R.int(81, 119);
        while (H.gcd(a, b) !== 1 || a % 10 === 0 || b % 10 === 0) {
          a = R.int(81, 119);
          b = R.int(81, 119);
        }
      }
      const v1 = ((a * g) / 10).toFixed(1);
      const v2 = ((b * g) / 10).toFixed(1);

      const question = isJump
        ? `${names[0]}의 멀리뛰기 기록은 $${v1}\\text{ m}$이고 ${names[1]}의 멀리뛰기 기록은 $${v2}\\text{ m}$입니다. ${names[0]}의 멀리뛰기 기록과 ${names[1]}의 멀리뛰기 기록의 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`
        : `$50\\text{ m}$ 달리기 기록이 ${names[0]}는 $${v1}$초, ${names[1]}는 $${v2}$초였습니다. ${names[0]}의 $50\\text{ m}$ 달리기 기록과 ${names[1]}의 $50\\text{ m}$ 달리기 기록의 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`;

      const correct = `$${a} : ${b}$`;
      const wrongs = [
        `$${b} : ${a}$`,
        `$${a + 1} : ${b}$`,
        `$${a} : ${b + 1}$`,
        `$${a * 2} : ${b * 2}$`,
        `$${a - 1} : ${b + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${v1} : ${v2}$의 전항과 후항에 각각 $10$을 곱한 뒤 가장 간단한 자연수의 비로 나타내면 $${a} : ${b}$이다.`;
      return { question, choices, answer, solution };
    }
  });

  return {
    unit: 'w627',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w627',e)}}
