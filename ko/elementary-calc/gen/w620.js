// ---- w620
if(!CALLS['w620']){CALLS['w620']=1;try{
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

  function fStr(a, d) {
    return Number.isInteger(a) ? a.toFixed(d) : String(Number(a.toFixed(d)));
  }

  // 묶음 1 (번호 1, 2) - 4단계
  T.push({
    id: 'w62001',
    name: '(자연수)÷(진분수) 문장제 - 전체 걸리는 시간 구하기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const items = [
        { obj: '전기 자동차는 배터리의', act: '충전하는', act2: '충전되는', end: '완전히 충전하는' },
        { obj: '휴대 전화는 배터리의', act: '충전하는', act2: '충전되는', end: '완전히 충전하는' },
        { obj: '물탱크에 물을 전체의', act: '채우는', act2: '채워지는', end: '물을 가득 채우는' },
        { obj: '수영장에 물을 전체의', act: '채우는', act2: '채워지는', end: '물을 가득 채우는' },
        { obj: '컴퓨터는 파일의', act: '내려받는', act2: '내려받는', end: '모두 내려받는' }
      ];
      const it = R.pick(items);
      let b, a;
      while (true) {
        b = R.int(5, 16);
        a = R.int(2, b - 1);
        if (H.gcd(a, b) === 1) break;
      }
      const k = R.int(2, 9);
      const t = a * k;
      const ans = b * k;
      return {
        question: `어느 ${it.obj} $\\frac{${a}}{${b}}$만큼 ${it.act} 데 $${t}$분이 걸렸습니다. 매 시간마다 ${it.act2} 양이 일정할 때 ${it.end} 데 걸리는 시간은 몇 분인지 구하세요.`,
        answer: ans,
        solution: `$${t} \\div \\frac{${a}}{${b}} = (${t} \\div ${a}) \\times ${b} = ${k} \\times ${b} = ${ans}$(분)이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4, 5, 6) - 4단계
  T.push({
    id: 'w62002',
    name: '(자연수)÷(진분수) 문장제 - 거리의 몇 배인지 구하기',
    pages: [3, 4, 5, 6],
    level: 4,
    gen(R) {
      const places = [
        ['집', '기차역', '버스 터미널'],
        ['학교', '도서관', '공원'],
        ['집', '박물관', '우체국'],
        ['마을 회관', '병원', '소방서'],
        ['집', '수영장', '문구점']
      ];
      const [p0, p1, p2] = R.pick(places);
      let b, a;
      while (true) {
        b = R.int(3, 9);
        a = R.int(2, b - 1);
        if (H.gcd(a, b) === 1) break;
      }
      const k = R.int(2, 6);
      const dist1 = a * k;
      const ans = b * k;
      return {
        question: `${p0}에서 ${p1}까지의 거리는 $${dist1}\\text{ km}$이고, ${p0}에서 ${p2}까지의 거리는 $\\frac{${a}}{${b}}\\text{ km}$입니다. ${p0}에서 ${p1}까지의 거리는 ${p0}에서 ${p2}까지의 거리의 몇 배인지 구하세요.`,
        answer: ans,
        solution: `$${dist1} \\div \\frac{${a}}{${b}} = (${dist1} \\div ${a}) \\times ${b} = ${k} \\times ${b} = ${ans}$(배)이다.`
      };
    }
  });

  // 묶음 3 (번호 7, 8) - 3단계
  T.push({
    id: 'w62003',
    name: '(자연수)÷(단위분수) 계산 결과가 다른 하나 찾기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const targets = [12, 16, 18, 20, 24, 30, 36, 40, 48, 60];
      let target, pairs;
      while (true) {
        target = R.pick(targets);
        pairs = [];
        for (let a = 2; a <= 15; a++) {
          if (target % a === 0) {
            const b = target / a;
            if (b >= 2 && b <= 15) pairs.push([a, b]);
          }
        }
        if (pairs.length >= 4) break;
      }
      const chosen4 = R.sample(pairs, 4);
      const wrongs = chosen4.map(([a, b]) => `$${a} \\div \\frac{1}{${b}}$`);

      let diffA, diffB;
      while (true) {
        diffA = R.int(2, 12);
        diffB = R.int(2, 12);
        if (diffA * diffB !== target) break;
      }
      const correct = `$${diffA} \\div \\frac{1}{${diffB}}$`;
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `계산 결과가 다른 하나를 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${diffA} \\div \\frac{1}{${diffB}} = ${diffA * diffB}$이고, 나머지 넷의 계산 결과는 모두 $${target}$이다.`
      };
    }
  });

  // 묶음 4 (번호 9, 10) - 3단계
  T.push({
    id: 'w62004',
    name: '(자연수)÷(진분수) 계산 과정 빈칸 채우기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      let b, a;
      while (true) {
        b = R.int(3, 11);
        a = R.int(2, b - 1);
        if (H.gcd(a, b) === 1) break;
      }
      const k = R.int(2, 7);
      const n = a * k;
      const ans = b * k;
      const correct = `$${a}$, $${b}$, $${ans}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${ans}$`,
        `$${a}$, $${b}$, $${n * b}$`,
        `$${a}$, $${b}$, $${k * a}$`,
        `$${b}$, $${a}$, $${k * a}$`,
        `$${a}$, $${b}$, $${ans + b}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [`${n} ÷ F(${a},${b}) = (${n} ÷ [㉠]) × [㉡] = [㉢]`],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n} \\div \\frac{${a}}{${b}} = (${n} \\div ${a}) \\times ${b} = ${k} \\times ${b} = ${ans}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${ans}$이다.`
      };
    }
  });

  // 묶음 5 (번호 11, 12) - 3단계
  T.push({
    id: 'w62005',
    name: '<보기>와 같은 방법으로 (자연수)÷(진분수) 계산하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      let eb, ea, b, a;
      while (true) {
        eb = R.int(3, 7);
        ea = R.int(2, eb - 1);
        if (H.gcd(ea, eb) === 1) break;
      }
      const ek = R.int(2, 5);
      const en = ea * ek;
      const eAns = eb * ek;

      while (true) {
        b = R.int(3, 11);
        a = R.int(2, b - 1);
        if (H.gcd(a, b) === 1 && (b !== eb || a !== ea)) break;
      }
      const k = R.int(2, 7);
      const n = a * k;
      const ans = b * k;

      return {
        question: `<보기>와 같은 방법으로 계산해 보세요.`,
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            title: '<보기>',
            lines: [`${en} ÷ F(${ea},${eb}) = (${en} ÷ ${ea}) × ${eb} = ${eAns}`],
            boxed: true,
            align: 'center',
            below: [`${n} ÷ F(${a},${b})`]
          }
        },
        answer: ans,
        solution: `$${n} \\div \\frac{${a}}{${b}} = (${n} \\div ${a}) \\times ${b} = ${k} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 6 (번호 13, 14) - 4단계
  T.push({
    id: 'w62006',
    name: '분수의 나눗셈 계산 결과가 다른 하나 찾기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const target = R.pick([12, 15, 16, 18, 20, 24, 28, 30, 36]);
      const exprs = [];
      for (let b = 3; b <= 9; b++) {
        for (let a = 2; a < b; a++) {
          if (H.gcd(a, b) === 1 && (target * a) % b === 0) {
            const n = (target * a) / b;
            if (n >= 2 && n <= 30) {
              exprs.push(`$${n} \\div \\frac{${a}}{${b}}$`);
            }
          }
        }
      }
      for (let d = 11; d <= 45; d++) {
        for (let c = 2; c <= 5; c++) {
          if (c * target < d && H.gcd(c, d) === 1) {
            exprs.push(`$\\frac{${c * target}}{${d}} \\div \\frac{${c}}{${d}}$`);
          }
        }
      }
      const wrongs = R.sample(exprs, 4);

      const diffTarget = target + R.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      let correct = '';
      if (R.int(0, 1) === 0) {
        let fb = R.int(3, 8), fa = R.int(2, fb - 1);
        while (H.gcd(fa, fb) !== 1) {
          fb = R.int(3, 8);
          fa = R.int(2, fb - 1);
        }
        const fn = fa * R.int(2, 6);
        const fAns = (fn / fa) * fb;
        if (fAns !== target) {
          correct = `$${fn} \\div \\frac{${fa}}{${fb}}$`;
        }
      }
      if (!correct) {
        const d = R.int(diffTarget * 2 + 1, diffTarget * 3 + 5);
        correct = `$\\frac{${diffTarget * 2}}{${d}} \\div \\frac{2}{${d}}$`;
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `계산 결과가 다른 하나는 어느 것인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${correct}의 계산 결과만 다르고, 나머지 넷의 계산 결과는 모두 $${target}$이다.`
      };
    }
  });

  // 묶음 7 (번호 15, 16) - 3단계
  T.push({
    id: 'w62007',
    name: '분모가 10인 분수의 나눗셈으로 고쳐서 계산하기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      let b, q, a;
      while (true) {
        b = R.int(4, 48);
        if (b % 10 === 0) continue;
        q = R.int(3, 24);
        a = b * q;
        if (a % 10 !== 0 && a < 950) break;
      }
      const aStr = (a / 10).toFixed(1);
      const bStr = (b / 10).toFixed(1);
      const correct = `$${a}$, $${b}$, $${b}$, $${q}$`;
      const wrongs = [
        `$${a}$, $${b}$, $${a}$, $${q}$`,
        `$${aStr}$, $${bStr}$, $${b}$, $${q}$`,
        `$${a}$, $${b}$, $${b}$, $${q + 2}$`,
        `$${b}$, $${a}$, $${b}$, $${q}$`,
        `$${a}$, $${b}$, $${b * 10}$, $${q}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `소수의 나눗셈을 분수의 나눗셈으로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'fracConvert',
            lhs: `${aStr} ÷ ${bStr}`,
            num1: '[㉠]',
            den1: 10,
            num2: '[㉡]',
            den2: 10,
            a: a,
            b: '[㉢]',
            res: '[㉣]'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr} \\div ${bStr} = \\frac{${a}}{10} \\div \\frac{${b}}{10} = ${a} \\div ${b} = ${q}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${b}$, ㉣은 $${q}$이다.`
      };
    }
  });

  // 묶음 8 (번호 17, 18, 19, 20) - 2단계
  T.push({
    id: 'w62008',
    name: '(소수 한 자리 수)÷(소수 한 자리 수) 가로셈',
    pages: [17, 18, 19, 20],
    level: 2,
    gen(R) {
      let b, q, a;
      while (true) {
        b = R.int(12, 95);
        if (b % 10 === 0) continue;
        q = R.int(4, 58);
        a = b * q;
        if (a % 10 !== 0 && a <= 3500) break;
      }
      const aStr = (a / 10).toFixed(1);
      const bStr = (b / 10).toFixed(1);
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'box',
            lines: [`${aStr} ÷ ${bStr}`],
            rounded: true,
            align: 'center'
          }
        },
        answer: q,
        solution: `$${aStr} \\div ${bStr} = ${a} \\div ${b} = ${q}$이다.`
      };
    }
  });

  // 묶음 9, 26 (번호 21, 22, 67) - 2단계(67), 3단계(21,22)로 단계가 다르므로 나눔
  // 묶음 9 (번호 21, 22) - 3단계
  T.push({
    id: 'w62009',
    name: '(소수 한 자리 수)÷(소수 한 자리 수) 크기 비교 (3단계)',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const mode = 0;
      let L, Rexpr, cmp;
      if (mode === 0) {
        let b1, q1, a1, b2, q2, a2;
        while (true) {
          b1 = R.int(12, 65);
          if (b1 % 10 === 0) continue;
          q1 = R.int(5, 25);
          a1 = b1 * q1;
          if (a1 % 10 !== 0) break;
        }
        while (true) {
          b2 = R.int(12, 65);
          if (b2 % 10 === 0 || b2 === b1) continue;
          q2 = q1 + R.pick([-3, -2, -1, 1, 2, 3]);
          a2 = b2 * q2;
          if (q2 > 2 && a2 % 10 !== 0) break;
        }
        L = `${(a1 / 10).toFixed(1)} \\div ${(b1 / 10).toFixed(1)}`;
        Rexpr = `${(a2 / 10).toFixed(1)} \\div ${(b2 / 10).toFixed(1)}`;
        cmp = q1 > q2 ? '>' : '<';
      } else {
        let b1, q1, a1;
        while (true) {
          b1 = R.int(12, 55);
          if (b1 % 10 === 0) continue;
          q1 = R.int(4, 18);
          a1 = b1 * q1;
          if (a1 % 10 !== 0) break;
        }
        const aStr = (a1 / 10).toFixed(1);
        const bStr = (b1 / 10).toFixed(1);
        L = `${aStr} \\div ${bStr}`;
        Rexpr = `${aStr}`;
        cmp = '<';
      }
      const figL = L.replace(/\\div/g, '÷');
      const figR = Rexpr.replace(/\\div/g, '÷');
      const correct = `$${L} ${cmp} ${Rexpr}$`;
      const opp = cmp === '>' ? '<' : '>';
      const wrongs = [
        `$${L} ${opp} ${Rexpr}$`,
        `$${L} = ${Rexpr}$`,
        `$${Rexpr} ${cmp} ${L}$`,
        `$${Rexpr} = ${L}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `두 값의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE199H',
          input: {
            mode: 'compare',
            left: figL,
            right: figR,
            circleLabel: '○'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `계산 결과를 비교하면 $${L} ${cmp} ${Rexpr}$이다.`
      };
    }
  });

  // 묶음 10 (번호 23, 24) - 2단계
  T.push({
    id: 'w62010',
    name: '화살표 연산 흐름에서 (소수 한 자리 수)÷(소수 한 자리 수)',
    pages: [23, 24],
    level: 2,
    gen(R) {
      let b, q, a;
      while (true) {
        b = R.int(4, 45);
        if (b % 10 === 0) continue;
        q = R.int(3, 25);
        a = b * q;
        if (a % 10 !== 0 && a < 900) break;
      }
      const aStr = (a / 10).toFixed(1);
      const bStr = (b / 10).toFixed(1);
      const color = R.pick(['초록', '노랑', '파랑', '주황']);
      return {
        question: `빈칸에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecFlowE218H',
          input: {
            mode: 'arc',
            nodes: [aStr, '[□]'],
            ops: [`÷ ${bStr}`],
            color: color
          }
        },
        answer: q,
        solution: `$${aStr} \\div ${bStr} = ${a} \\div ${b} = ${q}$이다.`
      };
    }
  });

  // 묶음 11 (번호 25, 26) - 4단계
  T.push({
    id: 'w62011',
    name: '(소수 한 자리 수)÷(소수 한 자리 수) 문장제',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const types = [
        (aStr, bStr) => `띠 $${aStr}\\text{ cm}$를 잘라 한 개의 길이가 $${bStr}\\text{ cm}$인 종이 꽃가루를 만들려고 합니다. 종이 꽃가루를 몇 개 만들 수 있는지 구하세요.`,
        (aStr, bStr) => `찰흙이 $${aStr}\\text{ kg}$ 있습니다. 찰흙을 한 사람에게 $${bStr}\\text{ kg}$씩 나누어 준다면 몇 명에게 나누어 줄 수 있는지 구하세요.`,
        (aStr, bStr) => `주스 $${aStr}\\text{ L}$를 한 컵에 $${bStr}\\text{ L}$씩 나누어 담으려고 합니다. 몇 개의 컵에 담을 수 있는지 구하세요.`,
        (aStr, bStr) => `철사 $${aStr}\\text{ m}$를 한 도막이 $${bStr}\\text{ m}$가 되도록 자르려고 합니다. 철사를 몇 도막으로 자를 수 있는지 구하세요.`,
        (aStr, bStr) => `밀가루 $${aStr}\\text{ kg}$을 한 봉지에 $${bStr}\\text{ kg}$씩 나누어 담으려고 합니다. 몇 봉지에 담을 수 있는지 구하세요.`
      ];
      let b, q, a;
      while (true) {
        b = R.int(4, 18);
        if (b % 10 === 0) continue;
        q = R.int(6, 45);
        a = b * q;
        if (a % 10 !== 0) break;
      }
      const aStr = (a / 10).toFixed(1);
      const bStr = (b / 10).toFixed(1);
      const qFn = R.pick(types);
      return {
        question: qFn(aStr, bStr),
        answer: q,
        solution: `$${aStr} \\div ${bStr} = ${a} \\div ${b} = ${q}$이다.`
      };
    }
  });

  // 묶음 12 (번호 27, 28) - 3단계
  T.push({
    id: 'w62012',
    name: '분모가 100인 분수의 나눗셈으로 고쳐서 계산하기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      let b, q, a;
      while (true) {
        b = R.int(12, 195);
        if (b % 10 === 0) continue;
        q = R.int(11, 130);
        a = b * q;
        if (a % 10 !== 0 && a >= 1000 && a <= 9900) break;
      }
      const aStr = (a / 100).toFixed(2);
      const bStr = (b / 100).toFixed(2);
      const correct = `$${a}$, $${b}$, $${b}$, $${q}$`;
      const wrongs = [
        `$${a}$, $${b}$, $${a}$, $${q}$`,
        `$${aStr}$, $${bStr}$, $${b}$, $${q}$`,
        `$${a}$, $${b}$, $${b}$, $${q + 10}$`,
        `$${b}$, $${a}$, $${b}$, $${q}$`,
        `$${a}$, $${b}$, $${b * 10}$, $${q}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `소수의 나눗셈을 분수의 나눗셈으로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'fracConvert',
            lhs: `${aStr} ÷ ${bStr}`,
            num1: '[㉠]',
            den1: 100,
            num2: '[㉡]',
            den2: 100,
            a: a,
            b: '[㉢]',
            res: '[㉣]'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr} \\div ${bStr} = \\frac{${a}}{100} \\div \\frac{${b}}{100} = ${a} \\div ${b} = ${q}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${b}$, ㉣은 $${q}$이다.`
      };
    }
  });

  // 묶음 13 (번호 29, 30, 31, 32) - 2단계
  T.push({
    id: 'w62013',
    name: '(소수 두 자리 수)÷(소수 두 자리 수) 세로셈',
    pages: [29, 30, 31, 32],
    level: 2,
    gen(R) {
      let b, q, a;
      while (true) {
        b = R.int(17, 355);
        if (b % 10 === 0) continue;
        q = R.int(6, 28);
        a = b * q;
        if (a % 10 !== 0 && a < 9500) break;
      }
      const aStr = (a / 100).toFixed(2);
      const bStr = (b / 100).toFixed(2);
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawDecLongDivE218H',
          input: {
            mode: 'simple',
            d: bStr,
            dividend: aStr,
            boxed: true
          }
        },
        answer: q,
        solution: `$${aStr} \\div ${bStr} = ${a} \\div ${b} = ${q}$이다.`
      };
    }
  });

  // 묶음 14 (번호 33, 34) - 3단계
  T.push({
    id: 'w62014',
    name: '잘못 계산한 세로셈 바르게 계산하기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      let b, q, a, p1, rem1;
      while (true) {
        b = R.int(12, 48);
        if (b % 10 === 0) continue;
        const qTens = R.int(1, 3);
        const qOnes = R.int(2, 8);
        q = qTens * 10 + qOnes;
        a = b * q;
        p1 = b * qTens;
        rem1 = a - p1 * 10;
        if (a >= 100 && a <= 999 && p1 >= 10 && p1 <= 99 && rem1 >= 100 && rem1 <= 999 && a % 10 !== 0) break;
      }
      const dStr = (b / 100).toFixed(2);
      const divStr = (a / 100).toFixed(2);
      const wrongQ = (q / 100).toFixed(2);
      const p1Str = String(p1).split('');
      const rem1Str = String(rem1).split('');
      return {
        question: `잘못 계산한 곳을 찾아 바르게 계산하여 몫을 구하세요.`,
        figure: {
          tool: 'drawDecLongDivE218H',
          input: {
            mode: 'wrongFix',
            d: dStr,
            dividend: divStr,
            wrongQ: wrongQ,
            showRightDiv: true,
            rows: [
              { vals: [p1Str.join('')], line: true },
              { vals: [rem1Str.join('')] },
              { vals: [rem1Str.join('')], line: true },
              { vals: ['0'] }
            ]
          }
        },
        answer: q,
        solution: `나누는 수와 나누어지는 수의 소수점을 오른쪽으로 두 자리씩 옮겨서 계산하면 $${divStr} \\div ${dStr} = ${a} \\div ${b} = ${q}$이다.`
      };
    }
  });

  // 묶음 15, 27 (번호 35, 36, 68) - 4단계 (형식·묻는 것·수 범위·단계가 같으므로 합침)
  T.push({
    id: 'w62015',
    name: '소수의 나눗셈 계산 결과 크기 비교 (4단계)',
    pages: [35, 36, 68],
    level: 4,
    gen(R) {
      const decDigits = 2;
      const scale = decDigits === 1 ? 10 : 100;
      let b1, q1, a1, b2, q2, a2;
      while (true) {
        b1 = R.int(decDigits === 1 ? 12 : 24, decDigits === 1 ? 65 : 230);
        if (b1 % 10 === 0) continue;
        q1 = R.int(11, 22);
        a1 = b1 * q1;
        if (a1 % 10 !== 0) break;
      }
      while (true) {
        b2 = R.int(decDigits === 1 ? 12 : 24, decDigits === 1 ? 65 : 230);
        if (b2 % 10 === 0 || b2 === b1) continue;
        q2 = q1 + R.pick([-3, -2, -1, 1, 2, 3]);
        a2 = b2 * q2;
        if (q2 >= 8 && a2 % 10 !== 0) break;
      }
      const a1Str = (a1 / scale).toFixed(decDigits);
      const b1Str = (b1 / scale).toFixed(decDigits);
      const a2Str = (a2 / scale).toFixed(decDigits);
      const b2Str = (b2 / scale).toFixed(decDigits);

      const L = `${a1Str} \\div ${b1Str}`;
      const Rexpr = `${a2Str} \\div ${b2Str}`;
      const cmp = q1 > q2 ? '>' : '<';
      const opp = cmp === '>' ? '<' : '>';

      const correct = `$${L} ${cmp} ${Rexpr}$`;
      const wrongs = [
        `$${L} ${opp} ${Rexpr}$`,
        `$${L} = ${Rexpr}$`,
        `$${Rexpr} ${cmp} ${L}$`,
        `$${Rexpr} = ${L}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `계산 결과를 비교하여 두 값의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE199H',
          input: {
            mode: 'compare',
            left: `${a1Str} ÷ ${b1Str}`,
            right: `${a2Str} ÷ ${b2Str}`,
            circleLabel: '○'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${L} = ${q1}$, $${Rexpr} = ${q2}$이므로 $${L} ${cmp} ${Rexpr}$이다.`
      };
    }
  });

  // 묶음 16 (번호 37, 38, 39, 40, 41, 42) - 4단계
  T.push({
    id: 'w62016',
    name: '(소수 두 자리 수)÷(소수 두 자리 수) 문장제',
    pages: [37, 38, 39, 40, 41, 42],
    level: 4,
    gen(R) {
      const templates = [
        (aStr, bStr) => `털실 $${aStr}\\text{ m}$를 $${bStr}\\text{ m}$씩 잘라 고리를 만들려고 합니다. 고리를 몇 개 만들 수 있는지 구하세요.`,
        (aStr, bStr) => `끈 $${aStr}\\text{ m}$를 한 도막이 $${bStr}\\text{ m}$가 되도록 잘라 고리를 만들려고 합니다. 고리를 몇 개 만들 수 있는지 구하세요.`,
        (aStr, bStr) => `길이가 $${aStr}\\text{ m}$인 노란색 리본을 한 도막이 $${bStr}\\text{ m}$가 되도록 자르려고 합니다. 리본은 몇 도막이 되는지 구하세요.`,
        (aStr, bStr) => `사과주스 $${aStr}\\text{ L}$를 병 한 개에 $${bStr}\\text{ L}$씩 나누어 담으려고 합니다. 필요한 병은 몇 개인지 구하세요.`,
        (aStr, bStr) => `참기름 $${aStr}\\text{ L}$를 한 병에 $${bStr}\\text{ L}$씩 나누어 담으려고 합니다. 필요한 병은 몇 개인지 구하세요.`
      ];
      let b, q, a;
      while (true) {
        b = R.int(6, 405);
        if (b % 10 === 0) continue;
        q = R.int(5, 35);
        a = b * q;
        if (a % 10 !== 0 && a <= 8500) break;
      }
      const aStr = (a / 100).toFixed(2);
      const bStr = (b / 100).toFixed(2);
      const qFn = R.pick(templates);
      return {
        question: qFn(aStr, bStr),
        answer: q,
        solution: `$${aStr} \\div ${bStr} = ${a} \\div ${b} = ${q}$이다.`
      };
    }
  });

  // 묶음 17 (번호 43, 44) - 4단계
  T.push({
    id: 'w62017',
    name: '나누어지는 수와 나누는 수를 100배 하여 계산하기',
    pages: [43, 44],
    level: 4,
    gen(R) {
      let b, q10, a;
      while (true) {
        b = R.int(12, 45);
        if (b % 10 === 0) continue;
        q10 = R.int(21, 89);
        if (q10 % 10 === 0) continue;
        a = b * q10;
        if (a % 10 !== 0 && a >= 100 && a <= 2500) break;
      }
      const aStr = (a / 100).toFixed(2);
      const bStr = (b / 10).toFixed(1);
      const b100 = b * 10;
      const qStr = (q10 / 10).toFixed(1);

      const correct = `$100$, $${a}$, $${qStr}$`;
      const wrongs = [
        `$10$, $${a}$, $${qStr}$`,
        `$100$, $${(a / 10).toFixed(1)}$, $${qStr}$`,
        `$100$, $${a}$, $${q10}$`,
        `$10$, $${a}$, $${q10}$`,
        `$100$, $${b100}$, $${qStr}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'box',
            lines: [
              `${aStr} ÷ ${bStr}는 ${aStr}과 ${bStr}을 각각`,
              `[㉠] 배씩 하여 계산하면`,
              `[㉡] ÷ ${b100} = [㉢] 입니다.`
            ],
            rounded: false,
            align: 'left'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}$과 $${bStr}$을 각각 $100$배씩 하여 계산하면 $${a} \\div ${b100} = ${qStr}$이므로 ㉠은 $100$, ㉡은 $${a}$, ㉢은 $${qStr}$이다.`
      };
    }
  });

  // 묶음 18 (번호 45, 46, 47, 48) - 2단계
  T.push({
    id: 'w62018',
    name: '(소수 두 자리 수)÷(소수 한 자리 수) 세로셈',
    pages: [45, 46, 47, 48],
    level: 2,
    gen(R) {
      let b, q10, a;
      while (true) {
        b = R.int(12, 48);
        if (b % 10 === 0) continue;
        q10 = R.int(14, 86);
        if (q10 % 10 === 0) continue;
        a = b * q10;
        if (a % 10 !== 0 && a >= 200 && a <= 3000) break;
      }
      const aStr = (a / 100).toFixed(2);
      const bStr = (b / 10).toFixed(1);
      const ans = Number((q10 / 10).toFixed(1));
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawDecLongDivE215H',
          input: {
            mode: 'simple',
            d: bStr,
            dividend: aStr
          }
        },
        answer: ans,
        solution: `$${aStr} \\div ${bStr} = ${(a / 10).toFixed(1)} \\div ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 19 (번호 49, 50) - 3단계
  T.push({
    id: 'w62019',
    name: '나눗셈 표에서 몫이 소수 한 자리 수인 나눗셈',
    pages: [49, 50],
    level: 3,
    gen(R) {
      let b1, q1, a1, b2, q2, a2;
      while (true) {
        b1 = R.int(12, 38);
        if (b1 % 10 === 0) continue;
        q1 = R.int(16, 68);
        if (q1 % 10 === 0) continue;
        a1 = b1 * q1;
        if (a1 % 10 !== 0 && a1 <= 1500) break;
      }
      while (true) {
        b2 = R.int(6, 29);
        if (b2 % 10 === 0 || b2 === b1) continue;
        q2 = R.int(16, 68);
        if (q2 % 10 === 0 || q2 === q1) continue;
        a2 = b2 * q2;
        if (a2 % 10 !== 0 && a2 <= 1500) break;
      }
      const a1Str = (a1 / 100).toFixed(2), b1Str = (b1 / 10).toFixed(1), q1Str = (q1 / 10).toFixed(1);
      const a2Str = (a2 / 100).toFixed(2), b2Str = (b2 / 10).toFixed(1), q2Str = (q2 / 10).toFixed(1);

      const correct = `$${q1Str}$, $${q2Str}$`;
      const wrongs = [
        `$${q2Str}$, $${q1Str}$`,
        `$${q1}$, $${q2}$`,
        `$${(q1 / 100).toFixed(2)}$, $${(q2 / 100).toFixed(2)}$`,
        `$${((q1 + 10) / 10).toFixed(1)}$, $${q2Str}$`,
        `$${q1Str}$, $${((q2 + 10) / 10).toFixed(1)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivFlowE199H',
          input: {
            mode: 'divTable',
            rows: [
              [a1Str, b1Str, '㉠'],
              [a2Str, b2Str, '㉡']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $${a1Str} \\div ${b1Str} = ${q1Str}$, ㉡ $${a2Str} \\div ${b2Str} = ${q2Str}$이다.`
      };
    }
  });

  // 묶음 20 (번호 51, 52) - 4단계 (선 잇기는 금지이므로 소수점 위치가 다른 몫을 알맞게 짝 지은 객관식으로 변환)
  T.push({
    id: 'w62020',
    name: '자릿수가 다른 소수의 나눗셈 몫 구하기',
    pages: [51, 52],
    level: 4,
    gen(R) {
      let b, q, a;
      while (true) {
        b = R.int(8, 39);
        if (b % 10 === 0) continue;
        q = R.int(23, 86);
        if (q % 10 === 0) continue;
        a = b * q;
        if (a % 10 !== 0) break;
      }
      const mode = R.int(0, 1);
      let expr1, expr2, ans1, ans2;
      if (mode === 0) {
        // 몫이 q, q/10 인 경우 (예: 62.5 ÷ 2.5 = 25, 4.25 ÷ 1.7 = 2.5 또는 같은 숫자 배열)
        expr1 = `${(a / 10).toFixed(1)} ÷ ${(b / 10).toFixed(1)}`;
        ans1 = String(q);
        expr2 = `${(a / 100).toFixed(2)} ÷ ${(b / 10).toFixed(1)}`;
        ans2 = (q / 10).toFixed(1);
      } else {
        expr1 = `${(a / 100).toFixed(2)} ÷ ${(b / 10).toFixed(1)}`;
        ans1 = (q / 10).toFixed(1);
        expr2 = `${(a / 100).toFixed(2)} ÷ ${(b / 100).toFixed(2)}`;
        ans2 = String(q);
      }
      const ans3 = (q / 100).toFixed(2);
      const correct = `(1) $${ans1}$, (2) $${ans2}$`;
      const wrongs = [
        `(1) $${ans2}$, (2) $${ans1}$`,
        `(1) $${ans1}$, (2) $${ans3}$`,
        `(1) $${ans3}$, (2) $${ans2}$`,
        `(1) $${ans2}$, (2) $${ans3}$`,
        `(1) $${ans3}$, (2) $${ans1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `(1)과 (2)의 계산 결과를 차례로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'box',
            lines: [
              `(1) ${expr1}`,
              `(2) ${expr2}`
            ],
            rounded: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${expr1.replace('÷', '\\div')} = ${ans1}$, (2) $${expr2.replace('÷', '\\div')} = ${ans2}$이다.`
      };
    }
  });

  // 묶음 21 (번호 53, 54) - 4단계
  T.push({
    id: 'w62021',
    name: '소수의 나눗셈과 몫이 같은 자연수의 나눗셈 고르기',
    pages: [53, 54],
    level: 4,
    gen(R) {
      let b, q, a;
      while (true) {
        b = R.int(12, 48);
        if (b % 10 === 0) continue;
        q = R.int(8, 35);
        a = b * q;
        if (a % 10 !== 0 && a >= 120 && a <= 990) break;
      }
      const aStr = (a / 100).toFixed(2);
      const bStr = (b / 10).toFixed(1);
      const a10 = (a / 10).toFixed(1);
      const b100 = b * 10;

      const correct = `$${a} \\div ${b100}$`;
      const wrongs = [
        `$${a10} \\div ${bStr}$`,
        `$${aStr} \\div ${b}$`,
        `$${a} \\div ${b}$`,
        `$${a10} \\div ${b100}$`,
        `$${a * 10} \\div ${b100}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `주어진 나눗셈을 계산하려고 합니다. 몫이 같은 나눗셈으로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'box',
            lines: [`${aStr} ÷ ${bStr}`],
            rounded: false,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나누어지는 수와 나누는 수에 각각 $100$을 곱하면 $${aStr} \\div ${bStr} = ${a} \\div ${b100}$이다.`
      };
    }
  });

  // 묶음 22 (번호 55, 56, 57, 58) - 2단계
  T.push({
    id: 'w62022',
    name: '수직선을 이용하여 소수의 나눗셈의 몫 어림하기',
    pages: [55, 56, 57, 58],
    level: 2,
    gen(R) {
      const dRound = R.int(2, 9);
      const d = dRound + R.pick([-0.2, -0.1, 0.1, 0.2]);
      const qEst = R.int(2, 9);
      const aRound = dRound * qEst;
      const delta = R.pick([-0.3, -0.2, -0.1, 0.1, 0.2, 0.3]);
      const aVal = Number((aRound + delta).toFixed(1));
      const dStr = d.toFixed(1);
      const aStr = aVal.toFixed(1);

      const startTick = Math.max(1, aRound - R.int(1, 3));
      const ticks = [startTick, startTick + 1, startTick + 2, startTick + 3, startTick + 4];

      return {
        question: `수직선을 이용하여 몫을 어림하고 어림값으로 알맞은 몫을 구하세요.`,
        figure: {
          tool: 'drawDecFlowLineE215H',
          input: {
            mode: 'numberLine',
            ticks: ticks,
            arrowVal: aVal,
            footer: `${aStr} ÷ ${dStr} 의 몫은 약 [□]입니다.`
          }
        },
        answer: qEst,
        solution: `$${aStr}$은 $${aRound}$에 가깝고 $${dStr}$은 $${dRound}$에 가까우므로 $${aStr} \\div ${dStr}$의 몫은 $${aRound} \\div ${dRound} = ${qEst}$에 가깝다.`
      };
    }
  });

  // 묶음 23 (번호 59, 60, 61, 62) - 4단계
  T.push({
    id: 'w62023',
    name: '어림하여 몫이 기준보다 큰(작은) 소수의 나눗셈 고르기',
    pages: [59, 60, 61, 62],
    level: 4,
    gen(R) {
      const target = R.int(4, 8);
      const askGreater = R.int(0, 1) === 0;

      function makeExpr(q10) {
        while (true) {
          const b = R.int(11, 45);
          if (b % 10 === 0) continue;
          const a = b * q10;
          if (a % 10 !== 0) {
            return `$${(a / 100).toFixed(2)} \\div ${(b / 10).toFixed(1)}$`;
          }
        }
      }

      let correct, wrongs = [];
      if (askGreater) {
        const cQ = target * 10 + R.pick([1, 2, 3, 4]);
        correct = makeExpr(cQ);
        const wQs = [
          target * 10 - 9,
          target * 10 - 7,
          target * 10 - 5,
          target * 10 - 3,
          target * 10 - 1
        ];
        wrongs = wQs.map(q => makeExpr(q));
      } else {
        const cQ = target * 10 - R.pick([6, 7, 8, 9]);
        correct = makeExpr(cQ);
        const wQs = [
          target * 10 + 1,
          target * 10 + 2,
          target * 10 + 3,
          target * 10 + 5,
          target * 10 + 7
        ];
        wrongs = wQs.map(q => makeExpr(q));
      }

      const ch = H.choices(R, correct, wrongs);
      const word = askGreater ? '큰' : '작은';
      return {
        question: `어림하여 몫이 $${target}$보다 ${word} 나눗셈은 어느 것인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `각 나눗셈의 몫을 구하거나 어림하면 몫이 $${target}$보다 ${word} 나눗셈은 ${correct}이다.`
      };
    }
  });

  // 묶음 24 (번호 63, 64) - 4단계
  T.push({
    id: 'w62024',
    name: '(소수 두 자리 수)÷(소수 두 자리 수)에서 몫이 기준보다 큰 나눗셈 고르기',
    pages: [63, 64],
    level: 4,
    gen(R) {
      const target = R.pick([6, 7, 8, 9, 11, 12]);
      const okq = x => x % 10 !== 0;
      function makeExpr2(q) {
        while (true) {
          const b = R.int(5, 32);
          if (b % 10 === 0) continue;
          const a = b * q;
          if (a % 10 !== 0) {
            return `$${(a / 100).toFixed(2)} \\div ${(b / 100).toFixed(2)}$`;
          }
        }
      }
      const cQ = R.pick([1, 2, 3].map(d => target + d).filter(okq));
      const pool = [target, target - 1, target - 2, target - 3, target - 4].filter(okq);
      const correct = makeExpr2(cQ);
      const wrongs = [pool[0], pool[1], pool[2], pool[3], pool[0]].map(q => makeExpr2(q));
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `어림하여 몫이 $${target}$보다 큰 나눗셈은 어느 것인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${correct} $= ${cQ}$이므로 몫이 $${target}$보다 크다.`
      };
    }
  });

  // 묶음 25 (번호 65, 66) - 3단계
  T.push({
    id: 'w62025',
    name: '자연수의 나눗셈을 이용하여 10배 화살표로 소수의 나눗셈 계산하기',
    pages: [65, 66],
    level: 3,
    gen(R) {
      let b, q, a;
      while (true) {
        b = R.int(3, 9);
        q = R.int(23, 94);
        a = b * q;
        if (a % 10 !== 0 && a >= 120 && a <= 890) break;
      }
      const aStr = (a / 10).toFixed(1);
      const bStr = (b / 10).toFixed(1);

      const correct = `$${b}$, $${q}$, $${q}$`;
      const wrongs = [
        `$${b}$, $${q}$, $${(q / 10).toFixed(1)}$`,
        `$${bStr}$, $${q}$, $${q}$`,
        `$${b}$, $${(q / 10).toFixed(1)}$, $${q}$`,
        `$${b * 10}$, $${q}$, $${q}$`,
        `$${b}$, $${q + 10}$, $${q + 10}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${a} \\div ${b}$${H.josa(String(b), '을를')} 이용하여 $${aStr} \\div ${bStr}$${H.josa(bStr, '을를')} 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'scaleFlow',
            a: aStr,
            b: bStr,
            scaleA: '10배',
            scaleB: '10배',
            natA: a,
            natB: '[㉠]',
            natRes: '[㉡]',
            finalRes: '[㉢]'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나누어지는 수와 나누는 수를 각각 $10$배 하면 몫이 같으므로 $${a} \\div ${b} = ${q}$, $${aStr} \\div ${bStr} = ${q}$이다. 따라서 ㉠은 $${b}$, ㉡은 $${q}$, ㉢은 $${q}$이다.`
      };
    }
  });

  // 묶음 26 (번호 67) - 2단계
  T.push({
    id: 'w62026',
    name: '나누는 수에 따른 나눗셈의 몫과 나누어지는 수의 크기 비교 (2단계)',
    pages: [67],
    level: 2,
    gen(R) {
      const small = R.int(0, 1) === 0; // 나누는 수가 1보다 작은 경우
      let b, q, a;
      while (true) {
        b = small ? R.int(2, 9) : R.int(12, 58);
        if (b % 10 === 0) continue;
        q = R.int(3, 19);
        a = b * q;
        if (a % 10 !== 0) break;
      }
      const aStr = (a / 10).toFixed(1);
      const bStr = (b / 10).toFixed(1);
      const L = `${aStr} \\div ${bStr}`;
      const Rexpr = `${aStr}`;
      const cmp = small ? '>' : '<';
      const opp = small ? '<' : '>';
      const correct = `$${L} ${cmp} ${Rexpr}$`;
      const wrongs = [
        `$${L} ${opp} ${Rexpr}$`,
        `$${L} = ${Rexpr}$`,
        `$${Rexpr} ${cmp} ${L}$`,
        `$${Rexpr} = ${L}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `두 값의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE199H',
          input: {
            mode: 'compare',
            left: `${aStr} ÷ ${bStr}`,
            right: aStr,
            circleLabel: '○'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: small ? `$1$보다 작은 수로 나누었으므로 몫은 나누어지는 수보다 크다. 따라서 $${L} ${cmp} ${Rexpr}$이다.` : `$1$보다 큰 수로 나누었으므로 몫은 나누어지는 수보다 작다. 따라서 $${L} ${cmp} ${Rexpr}$이다.`
      };
    }
  });

  return {
    unit: 'w620',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w620',e)}}
