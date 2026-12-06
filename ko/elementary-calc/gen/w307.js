// ---- w307
if(!CALLS['w307']){CALLS['w307']=1;try{
REGISTER((function (H) {
  const T = [];

  // 번호 1 · 묶음 1 · 3단계
  T.push({
    id: 'w30701',
    name: '그림을 보고 곱셈식과 나눗셈식 완성하기',
    pages: [1],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [2, 8], [2, 9],
        [3, 4], [3, 5], [3, 6], [3, 7], [3, 8], [3, 9],
        [4, 5], [4, 6], [4, 7], [4, 8], [4, 9],
        [5, 6], [5, 7], [5, 8], [5, 9]
      ];
      const [r, c] = R.pick(pairs);
      const [a, b] = R.int(0, 1) ? [r, c] : [c, r];
      const total = a * b;
      const kinds = [
        ['구슬', '파랑'], ['사과', '빨강'], ['딸기', '빨강'], ['귤', '주황'],
        ['별', '노랑'], ['쿠키', '노랑'], ['바둑돌', '파랑'], ['떡', '분홍']
      ];
      const [kind, color] = R.pick(kinds);
      const rows = Math.min(a, b);
      const cols = Math.max(a, b);
      const figure = {
        tool: 'drawDivItemsE69H',
        input: {
          mode: 'grid',
          kind,
          color,
          rows,
          cols,
          boxed: true,
          eqs: [
            `${a} × [㉠] = ${total}`,
            `${total} ÷ ${a} = [㉡]`,
            `${total} ÷ ${b} = [㉢]`
          ]
        }
      };
      const correct = `${b}, ${b}, ${a}`;
      const wrongs = [
        `${a}, ${b}, ${a}`,
        `${b}, ${a}, ${b}`,
        `${a}, ${a}, ${b}`,
        `${b}, ${b}, ${b}`,
        `${b + 1}, ${b + 1}, ${a}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\times ${b} = ${total}$이므로 $${total} \\div ${a} = ${b}$, $${total} \\div ${b} = ${a}$이다. 따라서 ㉠은 $${b}$, ㉡은 $${b}$, ㉢은 $${a}$이다.`
      };
    }
  });

  // 번호 2 · 묶음 1 · 3단계
  T.push({
    id: 'w30702',
    name: '곱셈식으로 나눗셈식 2개 만들기',
    pages: [2],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 5], [2, 7], [2, 9], [3, 4], [3, 5], [3, 7], [3, 8], [3, 9],
        [4, 5], [4, 6], [4, 7], [4, 8], [4, 9], [5, 6], [5, 7], [5, 8], [5, 9],
        [6, 7], [6, 8], [6, 9], [7, 8], [7, 9], [8, 9]
      ];
      const [p1, p2] = R.pick(pairs);
      const [a, b] = R.int(0, 1) ? [p1, p2] : [p2, p1];
      const total = a * b;
      const figure = {
        tool: 'drawDivDiagramE69H',
        input: {
          mode: 'boxAndEqs',
          topText: `${a} × ${b} = ${total}`,
          lines: [
            `${total} ÷ [㉠] = ${a}`,
            `${total} ÷ [㉡] = [㉢]`
          ]
        }
      };
      const correct = `${b}, ${a}, ${b}`;
      const wrongs = [
        `${a}, ${b}, ${a}`,
        `${b}, ${b}, ${b}`,
        `${a}, ${a}, ${b}`,
        `${b}, ${a}, ${a}`,
        `${b + 1}, ${a}, ${b + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '주어진 곱셈식으로 나눗셈식 $2$개를 만들려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${a} \\times ${b} = ${total}$에서 나눗셈식 $2$개는 $${total} \\div ${b} = ${a}$와 $${total} \\div ${a} = ${b}$이다. 따라서 ㉠은 $${b}$, ㉡은 $${a}$, ㉢은 $${b}$이다.`
      };
    }
  });

  // 번호 3, 11 · 묶음 2, 7 · 3단계
  T.push({
    id: 'w30703',
    name: '몫을 구할 때 필요한 곱셈식 기호 찾기 (3단계)',
    pages: [3, 11],
    level: 3,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const total = a * b;
      const labels = ['가', '나', '다', '라', '마'];
      const correctEq = `${a} × ${b} = ${total}`;
      const candSet = new Set([correctEq]);
      const distList = [
        `${b} × ${(a % 8) + 2} = ${b * ((a % 8) + 2)}`,
        `${a} × ${b === 9 ? 8 : b + 1} = ${a * (b === 9 ? 8 : b + 1)}`,
        `${a} × ${b === 2 ? 3 : b - 1} = ${a * (b === 2 ? 3 : b - 1)}`,
        `${a === 9 ? 8 : a + 1} × ${b} = ${(a === 9 ? 8 : a + 1) * b}`,
        `${a === 2 ? 3 : a - 1} × ${b} = ${(a === 2 ? 3 : a - 1) * b}`,
        `${a === 9 ? 7 : a + 2} × ${b === 2 ? 4 : b - 1} = ${(a === 9 ? 7 : a + 2) * (b === 2 ? 4 : b - 1)}`
      ];
      for (const d of distList) {
        if (candSet.size < 5) candSet.add(d);
      }
      const eqArr = R.shuffle(Array.from(candSet));
      const correctIdx = eqArr.indexOf(correctEq);
      const correctLabel = labels[correctIdx];
      const items = eqArr.map((eq, i) => `${labels[i]}. ${eq}`);
      const figure = {
        tool: 'drawMathBoxE13H',
        input: {
          mode: 'gridBox',
          cols: 2,
          items
        }
      };
      return {
        question: `$${total} \\div ${a} =$ □의 몫을 구할 때 필요한 곱셈식을 찾아 기호를 고르세요.`,
        figure,
        choices: labels,
        answer: correctIdx + 1,
        solution: `$${total} \\div ${a}$의 몫은 $${a}$의 단 곱셈구구인 $${a} \\times ${b} = ${total}$을 이용하여 구할 수 있으므로 정답은 ${correctLabel}이다.`
      };
    }
  });

  // 번호 4, 12 · 묶음 3, 8 · 2단계
  T.push({
    id: 'w30704',
    name: '몫을 구할 때 필요한 곱셈식 고르기',
    pages: [4, 12],
    level: 2,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const total = a * b;
      const correct = `$${a} \\times ${b} = ${total}$`;
      const wrongs = [];
      for (let k = 2; k <= 9; k++) {
        if (k !== b) wrongs.push(`$${a} \\times ${k} = ${a * k}$`);
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));
      return {
        question: `$${total} \\div ${a}$의 몫을 구할 때 필요한 곱셈식을 고르세요.`,
        choices,
        answer,
        solution: `$${total} \\div ${a}$의 몫은 $${a} \\times ${b} = ${total}$을 이용하여 구할 수 있다.`
      };
    }
  });

  // 번호 5 · 묶음 4 · 3단계
  T.push({
    id: 'w30705',
    name: '나눗셈식을 곱셈식 2개로 나타내기 (1)',
    pages: [5],
    level: 3,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const total = a * b;
      const figure = {
        tool: 'drawDivDiagramE69H',
        input: {
          mode: 'branch',
          left: `${total} ÷ ${a} = [㉠]`,
          right: [
            `[㉡] × ${a} = ${total}`,
            `${a} × [㉢] = ${total}`
          ]
        }
      };
      const correct = `${b}, ${b}, ${b}`;
      const wrongs = [
        `${a}, ${a}, ${a}`,
        `${b}, ${a}, ${b}`,
        `${b}, ${b}, ${a}`,
        `${a}, ${b}, ${b}`,
        `${b + 1}, ${b + 1}, ${b + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${total} \\div ${a} = ${b}$이므로 $${b} \\times ${a} = ${total}$, $${a} \\times ${b} = ${total}$이다. 따라서 ㉠, ㉡, ㉢에 알맞은 수는 모두 $${b}$이다.`
      };
    }
  });

  // 번호 6 · 묶음 4 · 3단계
  T.push({
    id: 'w30706',
    name: '나눗셈식을 곱셈식 2개로 나타내기 (2)',
    pages: [6],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 5], [2, 7], [2, 9], [3, 4], [3, 5], [3, 7], [3, 8], [3, 9],
        [4, 5], [4, 6], [4, 7], [4, 8], [4, 9], [5, 6], [5, 7], [5, 8], [5, 9],
        [6, 7], [6, 8], [6, 9], [7, 8], [7, 9], [8, 9]
      ];
      const [p1, p2] = R.pick(pairs);
      const [a, b] = R.int(0, 1) ? [p1, p2] : [p2, p1];
      const total = a * b;
      const figure = {
        tool: 'drawDivDiagramE69H',
        input: {
          mode: 'branch',
          left: `${total} ÷ ${a} = [㉠]`,
          right: [
            `[㉡] × ${b} = ${total}`,
            `[㉢] × ${a} = ${total}`
          ]
        }
      };
      const correct = `${b}, ${a}, ${b}`;
      const wrongs = [
        `${b}, ${b}, ${a}`,
        `${a}, ${b}, ${a}`,
        `${b}, ${a}, ${a}`,
        `${a}, ${a}, ${b}`,
        `${b + 1}, ${a}, ${b + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${total} \\div ${a} = ${b}$이고, $${a} \\times ${b} = ${total}$, $${b} \\times ${a} = ${total}$이다. 따라서 ㉠은 $${b}$, ㉡은 $${a}$, ㉢은 $${b}$이다.`
      };
    }
  });

  // 번호 7, 8 · 묶음 5 · 3단계
  T.push({
    id: 'w30707',
    name: '물건 배열을 보고 곱셈식과 나눗셈식 나타내기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 5], [2, 6], [2, 7], [2, 8], [3, 4], [3, 5], [3, 6], [3, 7], [3, 8],
        [4, 5], [4, 6], [4, 7], [4, 8], [5, 6], [5, 7], [5, 8]
      ];
      const [r, c] = R.pick(pairs);
      const total = r * c;
      const [a, b] = R.int(0, 1) ? [c, r] : [r, c];
      const kinds = [
        ['빵', '주황'], ['당근', '주황'], ['사과', '빨강'], ['딸기', '빨강'],
        ['귤', '주황'], ['쿠키', '노랑'], ['송편', '초록'], ['별', '노랑']
      ];
      const [kind, color] = R.pick(kinds);
      const figure = {
        tool: 'drawDivItemsE69H',
        input: {
          mode: 'grid',
          kind,
          color,
          rows: r,
          cols: c,
          boxed: true,
          eqs: [
            `곱셈식   ${a} × [㉠] = [㉡]`,
            `나눗셈식   [㉡] ÷ ${a} = [㉠] ,   [㉡] ÷ [㉢] = ${a}`
          ]
        }
      };
      const correct = `${b}, ${total}, ${b}`;
      const wrongs = [
        `${a}, ${total}, ${a}`,
        `${b}, ${total}, ${a}`,
        `${a}, ${total}, ${b}`,
        `${b + 1}, ${total + a}, ${b + 1}`,
        `${b}, ${total - a}, ${b}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `${kind}${H.josa(kind, '이가')} $${a}$개씩 $${b}$줄이므로 $${a} \\times ${b} = ${total}$이다. 나눗셈식으로 나타내면 $${total} \\div ${a} = ${b}$, $${total} \\div ${b} = ${a}$이므로 ㉠은 $${b}$, ㉡은 $${total}$, ㉢은 $${b}$이다.`
      };
    }
  });

  // 번호 9, 10 · 묶음 6 · 3단계
  T.push({
    id: 'w30708',
    name: '수 카드 3장으로 곱셈식과 나눗셈식 만들기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const pairs = [
        [3, 4], [3, 5], [3, 6], [3, 7], [3, 8], [3, 9],
        [4, 5], [4, 6], [4, 7], [4, 8], [4, 9],
        [5, 6], [5, 7], [5, 8], [5, 9],
        [6, 7], [6, 8], [6, 9], [7, 8], [7, 9], [8, 9]
      ];
      const [p1, p2] = R.pick(pairs);
      const [a, b] = R.int(0, 1) ? [p1, p2] : [p2, p1];
      const total = a * b;
      const figure = {
        tool: 'drawDivDiagramE69H',
        input: {
          mode: 'cardsEqs',
          cards: [a, b, total],
          colors: R.sample(['노랑', '초록', '파랑', '분홍'], 3),
          eqs: [
            `곱셈식 : [㉠] × ${b} = [㉡] ,   ${b} × ${a} = ${total}`,
            `나눗셈식 : [㉡] ÷ ${a} = ${b} ,   ${total} ÷ [㉢] = ${a}`
          ]
        }
      };
      const correct = `${a}, ${total}, ${b}`;
      const wrongs = [
        `${b}, ${total}, ${a}`,
        `${a}, ${total}, ${a}`,
        `${b}, ${total}, ${b}`,
        `${total}, ${a}, ${b}`,
        `${a}, ${b}, ${total}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '수 카드를 한 번씩만 사용하여 곱셈식 $2$개와 나눗셈식 $2$개를 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `수 카드 $${a}$, $${b}$, $${total}$로 곱셈식 $${a} \\times ${b} = ${total}$과 나눗셈식 $${total} \\div ${b} = ${a}$를 만들 수 있다. 따라서 ㉠은 $${a}$, ㉡은 $${total}$, ㉢은 $${b}$이다.`
      };
    }
  });

  // 번호 13, 14, 15, 16 · 묶음 9 · 1단계
  T.push({
    id: 'w30709',
    name: '곱셈구구로 나눗셈의 몫 구하기',
    pages: [13, 14, 15, 16],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const total = a * b;
      const figure = {
        tool: 'drawDivBoxE68H',
        input: {
          mode: 'eqOnly',
          line: `${total} ÷ ${a} = □`
        }
      };
      return {
        question: '나눗셈의 몫을 구해 □ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: b,
        solution: `$${a} \\times ${b} = ${total}$이므로 $${total} \\div ${a} = ${b}$이다.`
      };
    }
  });

  // 번호 17 · 묶음 10 · 3단계
  T.push({
    id: 'w30710',
    name: '가장 큰 수를 가장 작은 수로 나눈 몫 구하기 (3단계)',
    pages: [17],
    level: 3,
    gen(R) {
      const min = R.int(2, 9);
      const q = R.int(4, 9);
      const max = min * q;
      const mids = [];
      for (let v = min + 1; v < max; v++) mids.push(v);
      const [m1, m2] = R.sample(mids, 2);
      const items = R.shuffle([min, max, m1, m2]).map(String);
      const figure = {
        tool: 'drawMathBoxE13H',
        input: {
          mode: 'gridBox',
          cols: 4,
          items
        }
      };
      return {
        question: '가장 큰 수를 가장 작은 수로 나눈 몫을 구하세요.',
        figure,
        answer: q,
        solution: `가장 큰 수는 $${max}$이고 가장 작은 수는 $${min}$이므로 $${max} \\div ${min} = ${q}$이다.`
      };
    }
  });

  // 번호 18 · 묶음 11 · 4단계
  T.push({
    id: 'w30711',
    name: '가장 큰 수를 가장 작은 수로 나눈 몫 구하기 (4단계)',
    pages: [18],
    level: 4,
    gen(R) {
      const min = R.int(3, 9);
      const q = R.int(5, 9);
      const max = min * q;
      const mids = [];
      for (let v = min + 1; v < max; v++) mids.push(v);
      const [m1, m2] = R.sample(mids, 2);
      const items = R.shuffle([min, max, m1, m2]).map(String);
      const figure = {
        tool: 'drawMathBoxE13H',
        input: {
          mode: 'gridBox',
          cols: 4,
          items
        }
      };
      return {
        question: '가장 큰 수를 가장 작은 수로 나눈 몫을 구하세요.',
        figure,
        answer: q,
        solution: `가장 큰 수는 $${max}$이고 가장 작은 수는 $${min}$이므로 $${max} \\div ${min} = ${q}$이다.`
      };
    }
  });

  // 번호 19 · 묶음 12 · 4단계
  T.push({
    id: 'w30712',
    name: '4개의 나눗셈에서 몫이 큰 것부터 차례로 나열하기 (4단계)',
    pages: [19],
    level: 4,
    gen(R) {
      const qs = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const labels = ['가', '나', '다', '라'];
      const exprs = qs.map((q, i) => {
        const d = R.int(2, 9);
        return { label: labels[i], q, text: `${labels[i]}. ${d * q} ÷ ${d}` };
      });
      const figure = {
        tool: 'drawMathBoxE13H',
        input: {
          mode: 'gridBox',
          cols: 2,
          items: exprs.map(x => x.text)
        }
      };
      const sorted = exprs.slice().sort((a, b) => b.q - a.q).map(x => x.label);
      const correct = sorted.join(', ');
      const wrongs = [
        sorted.slice().reverse().join(', '),
        [sorted[1], sorted[0], sorted[2], sorted[3]].join(', '),
        [sorted[0], sorted[2], sorted[1], sorted[3]].join(', '),
        [sorted[0], sorted[1], sorted[3], sorted[2]].join(', '),
        [sorted[2], sorted[0], sorted[1], sorted[3]].join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solParts = exprs.map(x => `$${x.text.replace('÷', '\\div ')} = ${x.q}$`).join(', ');
      return {
        question: '몫이 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `${solParts}이므로 몫이 큰 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 번호 20 · 묶음 13 · 3단계
  T.push({
    id: 'w30713',
    name: '3개의 나눗셈에서 몫이 큰 것부터 차례로 나열하기',
    pages: [20],
    level: 3,
    gen(R) {
      const qs = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ'];
      const exprs = qs.map((q, i) => {
        const d = R.int(2, 9);
        return { label: labels[i], q, text: `${labels[i]}. ${d * q} ÷ ${d}` };
      });
      const figure = {
        tool: 'drawInfoBoxE34H',
        input: {
          cols: 3,
          lines: exprs.map(x => x.text)
        }
      };
      const sorted = exprs.slice().sort((a, b) => b.q - a.q).map(x => x.label);
      const correct = sorted.join(', ');
      const perms = [
        [sorted[0], sorted[2], sorted[1]].join(', '),
        [sorted[1], sorted[0], sorted[2]].join(', '),
        [sorted[1], sorted[2], sorted[0]].join(', '),
        [sorted[2], sorted[0], sorted[1]].join(', '),
        [sorted[2], sorted[1], sorted[0]].join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, perms);
      const solParts = exprs.map(x => `$${x.text.replace('÷', '\\div ')} = ${x.q}$`).join(', ');
      return {
        question: '나눗셈의 몫이 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `${solParts}이므로 몫이 큰 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 번호 21, 22, 23, 24 · 묶음 14 · 4단계
  T.push({
    id: 'w30714',
    name: '나눗셈의 몫을 구하는 문장제',
    pages: [21, 22, 23, 24],
    level: 4,
    gen(R) {
      const a = R.int(3, 9);
      const b = R.int(3, 9);
      const total = a * b;
      const templates = [
        {
          q: `골프공이 $${total}$개 있습니다. 한 상자에 $${a}$개씩 나누어 담으려고 합니다. 상자는 모두 몇 개 필요한지 구하세요.`,
          s: `$${total} \\div ${a} = ${b}$이므로 상자는 모두 $${b}$개 필요하다.`
        },
        {
          q: `공책 $${total}$권을 $${a}$명에게 똑같이 나누어 주려고 합니다. 한 명에게 공책을 몇 권씩 줄 수 있는지 구하세요.`,
          s: `$${total} \\div ${a} = ${b}$이므로 한 명에게 $${b}$권씩 줄 수 있다.`
        },
        {
          q: `야영에 참가한 사람이 모두 $${total}$명입니다. 한 텐트에 $${a}$명씩 들어간다면 텐트는 모두 몇 개 필요한지 구하세요.`,
          s: `$${total} \\div ${a} = ${b}$이므로 텐트는 모두 $${b}$개 필요하다.`
        },
        {
          q: `사과 $${total}$개를 한 봉지에 $${a}$개씩 나누어 담으려고 합니다. 봉지는 모두 몇 개 필요한지 구하세요.`,
          s: `$${total} \\div ${a} = ${b}$이므로 봉지는 모두 $${b}$개 필요하다.`
        },
        {
          q: `색연필 $${total}$자루를 $${a}$명에게 똑같이 나누어 주려고 합니다. 한 명에게 색연필을 몇 자루씩 줄 수 있는지 구하세요.`,
          s: `$${total} \\div ${a} = ${b}$이므로 한 명에게 $${b}$자루씩 줄 수 있다.`
        }
      ];
      const tpl = R.pick(templates);
      return {
        question: tpl.q,
        answer: b,
        solution: tpl.s
      };
    }
  });

  // 번호 25, 26 · 묶음 15 · 4단계
  T.push({
    id: 'w30715',
    name: '□를 사용한 나눗셈식을 찾아 기호와 답 구하기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const a = R.int(3, 9);
      const b = R.int(3, 9);
      const total = a * b;
      const labels = ['가', '나', '다'];
      const eqForms = [
        { text: `${total} ÷ □ = ${a}`, isCorrect: true },
        { text: `□ ÷ ${a} = ${total}`, isCorrect: false },
        { text: `${a} ÷ □ = ${total}`, isCorrect: false }
      ];
      const shuffled = R.shuffle(eqForms);
      const correctIdx = shuffled.findIndex(x => x.isCorrect);
      const correctLabel = labels[correctIdx];
      const wrongLabel1 = labels[(correctIdx + 1) % 3];
      const wrongLabel2 = labels[(correctIdx + 2) % 3];

      const lines = shuffled.map((x, i) => `${labels[i]}. ${x.text}`);
      const figure = {
        tool: 'drawInfoBoxE34H',
        input: { lines }
      };

      const scenarios = [
        `물 $${total}$통을 매일 똑같이 몇 통씩 사용하면 $${a}$일이 걸립니다. 하루에 몇 통씩 사용할 수 있는지 □를 사용하여 나눗셈식으로 나타낸 기호와 그 답을 바르게 짝 지은 것을 고르세요.`,
        `가게에서 음료수 $${total}$병을 매일 똑같이 몇 병씩 팔면 $${a}$일이 걸립니다. 하루에 몇 병씩 팔 수 있는지 □를 사용하여 나눗셈식으로 나타낸 기호와 그 답을 바르게 짝 지은 것을 고르세요.`,
        `쌀 $${total}$포대를 매일 똑같이 몇 포대씩 사용하면 $${a}$일이 걸립니다. 하루에 몇 포대씩 사용할 수 있는지 □를 사용하여 나눗셈식으로 나타낸 기호와 그 답을 바르게 짝 지은 것을 고르세요.`
      ];
      const question = R.pick(scenarios);
      const correct = `${correctLabel}, ${b}`;
      const wrongs = [
        `${correctLabel}, ${a}`,
        `${wrongLabel1}, ${b}`,
        `${wrongLabel2}, ${b}`,
        `${wrongLabel1}, ${a}`,
        `${correctLabel}, ${b === 9 ? 8 : b + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices,
        answer,
        solution: `나눗셈식으로 나타내면 $${total} \\div \\text{□} = ${a}$(기호 ${correctLabel})이고, $${a} \\times ${b} = ${total}$이므로 $\\text{□} = ${b}$이다.`
      };
    }
  });

  // 번호 27, 28 · 묶음 16 · 3단계
  T.push({
    id: 'w30716',
    name: '같은 수를 여러 번 빼는 뺄셈식을 나눗셈식으로 나타내기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const q = R.int(3, 5);
      const step = R.int(3, 8);
      const total = step * q;
      const kinds = [
        ['연필', '초록', '자루'],
        ['물고기', '파랑', '마리'],
        ['사과', '빨강', '개'],
        ['당근', '주황', '개'],
        ['딸기', '빨강', '개'],
        ['쿠키', '노랑', '개']
      ];
      const [kind, color, unit] = R.pick(kinds);
      const subTerms = Array(q - 1).fill(step).join(' − ');
      const figure = {
        tool: 'drawDivItemsE69H',
        input: {
          mode: 'grid',
          kind,
          color,
          rows: Math.min(step, q),
          cols: Math.max(step, q),
          boxed: true,
          eqs: [
            `${total} − ${subTerms} − [㉠] = 0`,
            `⇒ ${total} ÷ [㉡] = [㉢]`
          ]
        }
      };
      const correct = `${step}, ${step}, ${q}`;
      const wrongs = [
        `${step}, ${q}, ${q}`,
        `${q}, ${step}, ${q}`,
        `${q}, ${q}, ${step}`,
        `${step}, ${step}, ${q + 1}`,
        `${step}, ${step}, ${q - 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${kind} $${total}$${unit}를 $${step}$${unit}씩 나누어 주려고 합니다. 그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${total}$에서 $${step}${H.josa(step, '을를')}$ $${q}$번 빼면 $0$이 되므로 $${total} \\div ${step} = ${q}$이다. 따라서 ㉠은 $${step}$, ㉡은 $${step}$, ㉢은 $${q}$이다.`
      };
    }
  });

  // 번호 29, 30 · 묶음 17 · 2단계
  T.push({
    id: 'w30717',
    name: '나눗셈식과 관계있는 뺄셈식 고르기',
    pages: [29, 30],
    level: 2,
    gen(R) {
      const d = R.int(3, 9);
      const q = R.int(3, 6);
      const total = d * q;
      const makeSub = (tot, st, cnt) => `$${tot} - ${Array(cnt).fill(st).join(' - ')} = 0$`;
      const correct = makeSub(total, d, q);

      const d2 = d === 9 ? 8 : d + 1;
      const q2 = q === 6 ? 5 : q + 1;
      const wrongs = [
        makeSub(total, q, d),
        makeSub(total, d, q2),
        makeSub(d2 * q, d2, q),
        makeSub(d * q2, d, q2),
        makeSub(total, d2, q)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const figure = {
        tool: 'drawDivBoxE68H',
        input: {
          mode: 'eqOnly',
          line: `${total} ÷ ${d} = ${q}`
        }
      };
      return {
        question: '다음 나눗셈식과 관계있는 뺄셈식을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${total} \\div ${d} = ${q}$는 $${total}$에서 $${d}${H.josa(d, '을를')}$ $${q}$번 빼면 $0$이 되는 것과 같으므로 ${correct}이다.`
      };
    }
  });

  // 번호 31, 32, 33, 34 · 묶음 18 · 4단계
  T.push({
    id: 'w30718',
    name: '문제에 알맞은 나눗셈식 고르기',
    pages: [31, 32, 33, 34],
    level: 4,
    gen(R) {
      const a = R.int(3, 9);
      const b = R.int(3, 9);
      const total = a * b;
      const scenarios = [
        `사과가 ${total}개 있습니다. 접시 하나에 ${a}개씩 담으려고 합니다. 접시는 몇 개 필요한가요?`,
        `주사위가 ${total}개 있습니다. 한 주머니에 ${a}개씩 넣으려고 합니다. 주머니는 몇 개 필요한가요?`,
        `붙임 딱지 ${total}장을 한 명에게 ${a}장씩 나누어 주려고 합니다. 몇 명에게 나누어 줄 수 있습니까?`,
        `귤이 ${total}개 있습니다. 한 바구니에 ${a}개씩 담으려고 합니다. 바구니는 몇 개 필요한가요?`,
        `연필 ${total}자루를 한 필통에 ${a}자루씩 넣으려고 합니다. 필통은 몇 개 필요한가요?`
      ];
      const text = R.pick(scenarios);
      const figure = {
        tool: 'drawInfoBoxE34H',
        input: { lines: [text] }
      };
      const alt = a === b ? (a === 9 ? 8 : a + 1) : b;
      const correct = `$${total} \\div ${a}$`;
      const wrongs = [
        `$${total} \\times ${a}$`,
        `$${a} \\div ${total}$`,
        `$${total} - ${a}$`,
        `$${total} \\div ${alt}$`,
        `$${total} + ${a}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 문제에 알맞은 식을 고르세요.',
        figure,
        choices,
        answer,
        solution: `전체 $${total}$개를 $${a}$개씩 나누는 것이므로 알맞은 식은 $${total} \\div ${a}$이다.`
      };
    }
  });

  // 번호 35, 36 · 묶음 19 · 4단계
  T.push({
    id: 'w30719',
    name: '그림을 보고 묶음 수 나눗셈식 완성하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const rows = R.int(3, 5);
      const cols = R.int(4, 7);
      const total = rows * cols;
      const perGroup = R.int(0, 1) ? rows : cols;
      const groups = total / perGroup;
      const items = [
        { kind: '사과', color: '빨강', unit: '개', target: '한 접시에', askUnit: '접시', askText: '몇 접시가 되는지' },
        { kind: '딸기', color: '빨강', unit: '개', target: '한 접시에', askUnit: '접시', askText: '몇 접시가 되는지' },
        { kind: '귤', color: '주황', unit: '개', target: '한 바구니에', askUnit: '바구니', askText: '몇 바구니가 되는지' },
        { kind: '쿠키', color: '노랑', unit: '개', target: '한 명에게', askUnit: '명', askText: '모두 몇 명에게 나누어 줄 수 있는지' },
        { kind: '별', color: '노랑', unit: '개', target: '한 명에게', askUnit: '명', askText: '모두 몇 명에게 나누어 줄 수 있는지' }
      ];
      const item = R.pick(items);
      const figure = {
        tool: 'drawDivItemsE69H',
        input: {
          mode: 'grid',
          kind: item.kind,
          color: item.color,
          rows,
          cols,
          boxed: true,
          eq: `${total} ÷ [㉠] = [㉡] (${item.askUnit})`
        }
      };
      const correct = `${perGroup}, ${groups}`;
      const wrongs = [
        `${groups}, ${perGroup}`,
        `${perGroup}, ${groups + 1}`,
        `${perGroup}, ${groups - 1}`,
        `${perGroup + 1}, ${groups}`,
        `${total}, ${perGroup}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${item.kind} $${total}$${item.unit}를 ${item.target} $${perGroup}$${item.unit}씩 나누려고 합니다. ${item.askText} 구하는 식에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${total}$${item.unit}를 $${perGroup}$${item.unit}씩 나누면 $${total} \\div ${perGroup} = ${groups}$(${item.askUnit})이다. 따라서 ㉠은 $${perGroup}$, ㉡은 $${groups}$이다.`
      };
    }
  });

  // 번호 37, 38 · 묶음 20 · 4단계
  T.push({
    id: 'w30720',
    name: '묶는 개수를 달리하여 나눗셈식 완성하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const pairs = [
        [3, 4], [3, 5], [3, 6], [3, 7], [3, 8],
        [4, 5], [4, 6], [4, 7], [5, 6]
      ];
      const [p1, p2] = R.pick(pairs);
      const [a, b] = R.int(0, 1) ? [p1, p2] : [p2, p1];
      const total = a * b;
      const items = [
        { kind: '연필', color: '초록', unit: '자루', container: '필통 한 개에', cUnit: '필통', cCountUnit: '개에 나누어 넣을' },
        { kind: '쿠키', color: '노랑', unit: '개', container: '한 명에게', cUnit: '', cCountUnit: '명에게 나누어 줄' },
        { kind: '사과', color: '빨강', unit: '개', container: '한 접시에', cUnit: '접시', cCountUnit: '개에 나누어 담을' },
        { kind: '딸기', color: '빨강', unit: '개', container: '한 명에게', cUnit: '', cCountUnit: '명에게 나누어 줄' },
        { kind: '구슬', color: '파랑', unit: '개', container: '한 주머니에', cUnit: '주머니', cCountUnit: '개에 나누어 넣을' }
      ];
      const item = R.pick(items);
      const rows = Math.min(a, b);
      const cols = Math.max(a, b);
      const prefix = item.cUnit ? `${item.cUnit} ` : '';
      const figure = {
        tool: 'drawDivItemsE69H',
        input: {
          mode: 'grid',
          kind: item.kind,
          color: item.color,
          rows,
          cols,
          boxed: true,
          eqs: [
            `(1) ${a}${item.unit}씩 담으면: 모두 [㉠]${item.cCountUnit.split(' ')[0].replace('에', '')}`,
            `⇒ [나눗셈식] ${total} ÷ ${a} = [㉠]`,
            `(2) ${b}${item.unit}씩 담으면: 모두 [㉡]${item.cCountUnit.split(' ')[0].replace('에', '')}`,
            `⇒ [나눗셈식] ${total} ÷ [㉢] = [㉡]`
          ]
        }
      };
      const correct = `${b}, ${a}, ${b}`;
      const wrongs = [
        `${a}, ${b}, ${a}`,
        `${b}, ${a}, ${a}`,
        `${b}, ${b}, ${a}`,
        `${a}, ${a}, ${b}`,
        `${b + 1}, ${a}, ${b + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${item.kind} $${total}$${item.unit}를 똑같이 나누려고 합니다. 그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${a}$${item.unit}씩 나누면 $${total} \\div ${a} = ${b}$이므로 ㉠은 $${b}$이고, $${b}$${item.unit}씩 나누면 $${total} \\div ${b} = ${a}$이므로 ㉡은 $${a}$, ㉢은 $${b}$이다.`
      };
    }
  });

  // 번호 39, 40 · 묶음 21 · 2단계
  T.push({
    id: 'w30721',
    name: '몫을 구할 때 필요한 곱셈식 기호 찾기 (2단계)',
    pages: [39, 40],
    level: 2,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const total = a * b;
      const labels = ['가', '나', '다', '라', '마'];
      const correctEq = `${a} × ${b} = ${total}`;
      const candSet = new Set([correctEq]);
      const distList = [
        `${b} × ${(a % 8) + 2} = ${b * ((a % 8) + 2)}`,
        `${a} × ${b === 9 ? 8 : b + 1} = ${a * (b === 9 ? 8 : b + 1)}`,
        `${a} × ${b === 2 ? 3 : b - 1} = ${a * (b === 2 ? 3 : b - 1)}`,
        `${a === 9 ? 8 : a + 1} × ${b} = ${(a === 9 ? 8 : a + 1) * b}`,
        `${a === 2 ? 3 : a - 1} × ${b} = ${(a === 2 ? 3 : a - 1) * b}`,
        `${a === 9 ? 7 : a + 2} × ${b === 2 ? 4 : b - 1} = ${(a === 9 ? 7 : a + 2) * (b === 2 ? 4 : b - 1)}`
      ];
      for (const d of distList) {
        if (candSet.size < 5) candSet.add(d);
      }
      const eqArr = R.shuffle(Array.from(candSet));
      const correctIdx = eqArr.indexOf(correctEq);
      const correctLabel = labels[correctIdx];
      const items = eqArr.map((eq, i) => `${labels[i]}. ${eq}`);
      const figure = {
        tool: 'drawMathBoxE13H',
        input: {
          mode: 'gridBox',
          cols: 2,
          items
        }
      };
      return {
        question: `$${total} \\div ${a} =$ □의 몫을 구할 때 필요한 곱셈식을 찾아 기호를 고르세요.`,
        figure,
        choices: labels,
        answer: correctIdx + 1,
        solution: `$${total} \\div ${a}$의 몫은 $${a}$의 단 곱셈구구인 $${a} \\times ${b} = ${total}$을 이용하여 구할 수 있으므로 정답은 ${correctLabel}이다.`
      };
    }
  });

  // 번호 41, 42 · 묶음 22 · 3단계
  T.push({
    id: 'w30722',
    name: '나눗셈식을 보고 필요한 곱셈식과 몫 짝 짓기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const total = a * b;
      const b2 = b === 9 ? 8 : b + 1;
      const b3 = b === 2 ? 3 : b - 1;
      const a2 = a === b ? (a === 9 ? 8 : a + 1) : b;

      const figure = {
        tool: 'drawDivBoxE68H',
        input: {
          mode: 'eqOnly',
          line: `${total} ÷ ${a} = □`
        }
      };
      const correct = `$${a} \\times ${b} = ${total}$, 몫: $${b}$`;
      const wrongs = [
        `$${a} \\times ${b} = ${total}$, 몫: $${a}$`,
        `$${a} \\times ${b2} = ${a * b2}$, 몫: $${b2}$`,
        `$${a} \\times ${b3} = ${a * b3}$, 몫: $${b3}$`,
        `$${a2} \\times ${b} = ${a2 * b}$, 몫: $${b}$`,
        `$${b} \\times ${b2} = ${b * b2}$, 몫: $${a}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 나눗셈식의 몫을 구할 때 필요한 곱셈식과 그 몫을 바르게 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${total} \\div ${a}$의 몫은 곱셈식 $${a} \\times ${b} = ${total}$을 이용하여 구할 수 있고, 몫은 $${b}$이다.`
      };
    }
  });

  // 번호 43, 44 · 묶음 23 · 3단계
  T.push({
    id: 'w30723',
    name: '나눗셈의 몫의 크기 비교하여 차례로 나열하기 (3단계)',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const isFour = R.int(0, 1) === 1;
      const count = isFour ? 4 : 3;
      const desc = R.int(0, 1) === 1;
      const qs = R.sample([2, 3, 4, 5, 6, 7, 8, 9], count);
      const labels = isFour ? ['가', '나', '다', '라'] : ['ㄱ', 'ㄴ', 'ㄷ'];
      const exprs = qs.map((q, i) => {
        const d = R.int(2, 9);
        return { label: labels[i], q, text: `${labels[i]}. ${d * q} ÷ ${d}` };
      });
      const figure = isFour
        ? {
            tool: 'drawMathBoxE13H',
            input: { mode: 'gridBox', cols: 2, items: exprs.map(x => x.text) }
          }
        : {
            tool: 'drawInfoBoxE34H',
            input: { cols: 3, lines: exprs.map(x => x.text) }
          };
      const sorted = exprs
        .slice()
        .sort((a, b) => (desc ? b.q - a.q : a.q - b.q))
        .map(x => x.label);
      const correct = sorted.join(', ');
      const wrongs = isFour
        ? [
            sorted.slice().reverse().join(', '),
            [sorted[1], sorted[0], sorted[2], sorted[3]].join(', '),
            [sorted[0], sorted[2], sorted[1], sorted[3]].join(', '),
            [sorted[0], sorted[1], sorted[3], sorted[2]].join(', '),
            [sorted[2], sorted[0], sorted[1], sorted[3]].join(', ')
          ]
        : [
            [sorted[0], sorted[2], sorted[1]].join(', '),
            [sorted[1], sorted[0], sorted[2]].join(', '),
            [sorted[1], sorted[2], sorted[0]].join(', '),
            [sorted[2], sorted[0], sorted[1]].join(', '),
            [sorted[2], sorted[1], sorted[0]].join(', ')
          ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const dirWord = desc ? '큰' : '작은';
      const solParts = exprs.map(x => `$${x.text.replace('÷', '\\div ')} = ${x.q}$`).join(', ');
      return {
        question: `몫이 ${dirWord} 것부터 차례로 기호를 바르게 나열한 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `${solParts}이므로 몫이 ${dirWord} 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 번호 45, 46 · 묶음 24 · 4단계
  T.push({
    id: 'w30724',
    name: '문장을 읽고 나눗셈식과 답 완성하기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const a = R.int(3, 9);
      const b = R.int(3, 9);
      const total = a * b;
      const scenarios = [
        {
          q: `공책 $${total}$권을 $${a}$묶음으로 똑같이 나누어 끈으로 묶으려고 합니다. 한 묶음에 공책을 몇 권씩 묶으면 되는지 구하려고 할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          unit: '권'
        },
        {
          q: `장미 $${total}$송이를 꽃병 $${a}$개에 똑같이 나누어 꽂으려고 합니다. 꽃병 한 개에 몇 송이씩 꽂으면 되는지 구하려고 할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          unit: '송이'
        },
        {
          q: `사탕 $${total}$개를 봉지 $${a}$개에 똑같이 나누어 담으려고 합니다. 봉지 한 개에 몇 개씩 담으면 되는지 구하려고 할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          unit: '개'
        },
        {
          q: `연필 $${total}$자루를 $${a}$명에게 똑같이 나누어 주려고 합니다. 한 명에게 몇 자루씩 주면 되는지 구하려고 할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          unit: '자루'
        }
      ];
      const sc = R.pick(scenarios);
      const figure = {
        tool: 'drawDivDiagramE70H',
        input: {
          mode: 'textBox',
          lines: [
            `식 : [㉠] ÷ [㉡] = [㉢]`,
            `답 : [㉢]${sc.unit}`
          ]
        }
      };
      const correct = `${total}, ${a}, ${b}`;
      const wrongs = [
        `${total}, ${b}, ${a}`,
        `${a}, ${total}, ${b}`,
        `${total}, ${a}, ${b === 9 ? 8 : b + 1}`,
        `${total}, ${a === 9 ? 8 : a + 1}, ${b}`,
        `${b}, ${a}, ${total}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: sc.q,
        figure,
        choices,
        answer,
        solution: `나눗셈식으로 나타내면 $${total} \\div ${a} = ${b}$이므로 ㉠은 $${total}$, ㉡은 $${a}$, ㉢은 $${b}$이다.`
      };
    }
  });

  // 번호 47, 48 · 묶음 25 · 3단계
  T.push({
    id: 'w30725',
    name: '나눗셈의 몫에 맞는 글자 찾아 낱말 만들기',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const words = [
        ['비', '상', '수', '학'],
        ['바', '이', '올', '린'],
        ['무', '지', '개', '빛'],
        ['해', '바', '라', '기'],
        ['코스', '모', '스', '꽃'].map(s => s[0]),
        ['민', '들', '레', '꽃'],
        ['하', '늘', '구', '름'],
        ['종', '이', '접', '기']
      ];
      const word = R.pick(words);
      const startQ = R.int(2, 6);
      const quotients = [startQ, startQ + 1, startQ + 2, startQ + 3];
      const orderIdx = R.shuffle([0, 1, 2, 3]);
      const pairs = orderIdx.map(idx => {
        const q = quotients[idx];
        const d = R.int(2, 9);
        return {
          letter: word[idx],
          expr: `${d * q} ÷ ${d}`
        };
      });
      const figure = {
        tool: 'drawDivDiagramE70H',
        input: {
          mode: 'letterTable',
          pairs,
          quotients,
          blanks: ['㉠', '㉡', '㉢', '㉣']
        }
      };
      const correct = word.join(', ');
      const perms = [
        [word[1], word[0], word[2], word[3]].join(', '),
        [word[0], word[2], word[1], word[3]].join(', '),
        [word[0], word[1], word[3], word[2]].join(', '),
        [word[2], word[1], word[0], word[3]].join(', '),
        [word[3], word[2], word[1], word[0]].join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, perms);
      const solList = quotients.map((q, i) => `몫이 $${q}$인 글자는 '${word[i]}'`).join(', ');
      return {
        question: '나눗셈의 몫을 구하여 몫에 맞는 글자를 표의 빈칸에 써넣을 때, ㉠, ㉡, ㉢, ㉣에 들어갈 글자를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `${solList}이므로 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 번호 49, 50 · 묶음 26 · 3단계
  T.push({
    id: 'w30726',
    name: '물건을 똑같이 나누어 담을 때 한 곳에 담는 개수 구하기',
    pages: [49, 50],
    level: 3,
    gen(R) {
      const groups = R.int(2, 6);
      const perGroup = R.int(3, 9);
      const total = groups * perGroup;
      const items = [
        { kind: '사과', color: '빨강', container: '바구니' },
        { kind: '딸기', color: '빨강', container: '접시' },
        { kind: '귤', color: '주황', container: '바구니' },
        { kind: '쿠키', color: '노랑', container: '접시' },
        { kind: '구슬', color: '파랑', container: '상자' },
        { kind: '당근', color: '주황', container: '바구니' }
      ];
      const item = R.pick(items);
      const rows = groups <= 3 ? groups : (total % 2 === 0 ? 2 : 3);
      const cols = total / rows;
      const figure = {
        tool: 'drawDivItemsE69H',
        input: {
          mode: 'itemsAndBoxes',
          kind: item.kind,
          color: item.color,
          rows,
          cols,
          boxed: true,
          strip: groups,
          footer: `${item.container} 1개에 ${item.kind}${H.josa(item.kind, '을를')} [□]개씩 담을 수 있습니다.`
        }
      };
      return {
        question: `${item.kind} $${total}$개를 ${item.container} $${groups}$개에 똑같이 나누어 담으려고 합니다. 그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure,
        answer: perGroup,
        solution: `$${total} \\div ${groups} = ${perGroup}$이므로 ${item.container} $1$개에 ${item.kind}${H.josa(item.kind, '을를')} $${perGroup}$개씩 담을 수 있다.`
      };
    }
  });

  return {
    unit: 'w307',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w307',e)}}
