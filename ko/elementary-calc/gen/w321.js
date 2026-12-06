// ---- w321
if(!CALLS['w321']){CALLS['w321']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1, 5, 6, 7 (번호 1, 2, 7, 8, 9) · 1단계: (두 자리 수)÷(한 자리 수) 나누어떨어지는 세로셈
  T.push({
    id: 'w32101',
    name: '(두 자리 수)÷(한 자리 수) 세로셈',
    pages: [1, 2, 7, 8, 9],
    level: 1,
    gen(R) {
      const pairs = [];
      for (let d = 2; d <= 8; d++) {
        for (let q = 11; q <= 29; q++) {
          const n = d * q;
          if (n >= 24 && n <= 98 && q % 10 !== 0) pairs.push([d, q, n]);
        }
      }
      const [d, q, n] = R.pick(pairs);
      return {
        question: '나눗셈을 계산하세요.',
        figure: { tool: 'drawLongDivE91H', input: { mode: 'basic', d, dividend: n } },
        answer: q,
        solution: `$${n} \\div ${d} = ${q}$이다.`
      };
    }
  });

  // 묶음 2 (번호 3) · 2단계: 화살표 연산 상자 (몇십몇)÷(몇) 객관식
  T.push({
    id: 'w32102',
    name: '(두 자리 수)÷(한 자리 수) 연산 상자 (객관식)',
    pages: [3],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let d = 2; d <= 8; d++) {
        for (let q = 12; q <= 48; q++) {
          const n = d * q;
          if (n >= 36 && n <= 98 && q % 10 !== 0) pairs.push([d, q, n]);
        }
      }
      const [d, q, n] = R.pick(pairs);
      const { choices, answer } = H.choices(R, '$' + q + '$', [
        '$' + (q - 10 > 0 ? q - 10 : q + 4) + '$',
        '$' + (q - 6 > 0 ? q - 6 : q + 5) + '$',
        '$' + (q - 2) + '$',
        '$' + (q + 1) + '$',
        '$' + (q + 2) + '$',
        '$' + (q + 10) + '$'
      ]);
      return {
        question: '㉠에 알맞은 수를 고르세요.',
        figure: { tool: 'drawMulDiagramE48H', input: { mode: 'flowOp', start: n, op: `÷ ${d}`, end: '㉠' } },
        choices,
        answer,
        solution: `$${n} \\div ${d} = ${q}$이므로 ㉠에 알맞은 수는 $${q}$이다.`
      };
    }
  });

  // 묶음 3 (번호 4, 5) · 4단계: 몫이 다른 하나 찾기
  T.push({
    id: 'w32103',
    name: '몫이 다른 나눗셈 찾기',
    pages: [4, 5],
    level: 4,
    gen(R) {
      const useTen = R.int(0, 1) === 0;
      const labels = R.pick([['가', '나', '다', '라'], ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ']]);
      let eqs = [], sameQ, diffQ, oddIdx;
      if (useTen) {
        sameQ = R.pick([11, 12, 13, 14, 15, 16]);
        diffQ = R.pick([10, 12, 13, 14, 15].filter(x => x !== sameQ));
        const ds = R.sample([2, 3, 4, 5, 6, 7, 8], 4);
        oddIdx = R.int(0, 3);
        eqs = ds.map((d, i) => {
          const q = i === oddIdx ? diffQ : sameQ;
          return { d, q, n: d * q };
        });
        while (eqs.some(e => e.n > 99)) {
          sameQ = 11;
          diffQ = 10;
          eqs = ds.map((d, i) => ({ d, q: i === oddIdx ? diffQ : sameQ, n: d * (i === oddIdx ? diffQ : sameQ) }));
        }
      } else {
        sameQ = R.int(6, 9);
        diffQ = R.pick([6, 7, 8, 9].filter(x => x !== sameQ));
        const ds = R.sample([3, 4, 5, 6, 7, 8, 9], 4);
        oddIdx = R.int(0, 3);
        eqs = ds.map((d, i) => {
          const q = i === oddIdx ? diffQ : sameQ;
          return { d, q, n: d * q };
        });
      }
      const lines = eqs.map((e, i) => `${labels[i]}. ${e.n} ÷ ${e.d}`);
      const choices = [...labels, '없음'];
      const answer = oddIdx + 1;
      const solParts = eqs.map((e, i) => `${labels[i]}. $${e.n} \\div ${e.d} = ${e.q}$`).join(', ');
      return {
        question: '몫이 다른 하나를 찾아 기호를 고르세요.',
        figure: { tool: 'drawDivDiagramE70H', input: { mode: 'textBox', lines, cols: 2 } },
        choices,
        answer,
        solution: `${solParts}이므로 몫이 다른 것은 ${labels[oddIdx]}이다.`
      };
    }
  });

  // 묶음 4 (번호 6) · 1단계: (두 자리 수)÷(한 자리 수) 가로셈
  T.push({
    id: 'w32104',
    name: '(두 자리 수)÷(한 자리 수) 가로셈',
    pages: [6],
    level: 1,
    gen(R) {
      const pairs = [];
      for (let d = 2; d <= 8; d++) {
        for (let q = 12; q <= 29; q++) {
          const n = d * q;
          if (n >= 32 && n <= 98 && q % 10 !== 0) pairs.push([d, q, n]);
        }
      }
      const [d, q, n] = R.pick(pairs);
      return {
        question: `나눗셈을 계산하세요.`,
        figure: { tool: 'drawMathBoxE13H', input: { mode: 'singleBox', text: `${n} ÷ ${d}` } },
        answer: q,
        solution: `$${n} \\div ${d} = ${q}$이다.`
      };
    }
  });

  // 묶음 8 (번호 10, 11) · 1단계: 화살표·타원 나눗셈 도식 빈칸 채우기
  T.push({
    id: 'w32105',
    name: '(두 자리 수)÷(한 자리 수) 연산 도식',
    pages: [10, 11],
    level: 1,
    gen(R) {
      const pairs = [];
      for (let d = 2; d <= 8; d++) {
        for (let q = 12; q <= 34; q++) {
          const n = d * q;
          if (n >= 36 && n <= 98 && q % 10 !== 0) pairs.push([d, q, n]);
        }
      }
      const [d, q, n] = R.pick(pairs);
      const style = R.int(0, 1);
      const figure = style === 0
        ? { tool: 'drawMulDiagramE48H', input: { mode: 'flowOp', start: n, op: `÷ ${d}`, end: '□' } }
        : { tool: 'drawDivDiagramE91H', input: { mode: 'ovalDiv', a: n, b: d, blank: '□', color: R.pick(['노랑', '파랑', '초록', '분홍']) } };
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: q,
        solution: `$${n} \\div ${d} = ${q}$이므로 □ 안에 알맞은 수는 $${q}$이다.`
      };
    }
  });

  // 묶음 9 (번호 12) · 4단계: 몫이 큰 것부터 순서대로 나열하기
  T.push({
    id: 'w32106',
    name: '몫의 크기 비교하여 순서대로 나열하기',
    pages: [12],
    level: 4,
    gen(R) {
      const qs = R.sample([12, 13, 14, 15, 16, 17, 18, 19], 3);
      const ds = R.sample([2, 3, 4, 5, 6], 3);
      const labels = ['가', '나', '다'];
      const items = [0, 1, 2].map(i => ({ label: labels[i], d: ds[i], q: qs[i], n: ds[i] * qs[i] }));
      const lines = items.map(it => `${it.label}. ${it.n} ÷ ${it.d}`);
      const sorted = items.slice().sort((a, b) => b.q - a.q).map(it => it.label);
      const correct = sorted.join(', ');
      const perms = [
        '가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'
      ].filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, perms);
      const solParts = items.map(it => `${it.label}: $${it.n} \\div ${it.d} = ${it.q}$`).join(', ');
      return {
        question: '몫이 큰 것부터 순서대로 바르게 나열한 것을 고르세요.',
        figure: { tool: 'drawDivDiagramE70H', input: { mode: 'textBox', lines, cols: 1 } },
        choices,
        answer,
        solution: `${solParts}이므로 몫이 큰 것부터 순서대로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 10 (번호 13) · 4단계: □ ÷ a = b 에서 □ 구하기
  T.push({
    id: 'w32107',
    name: '곱셈과 나눗셈의 관계로 나누어지는 수 구하기',
    pages: [13],
    level: 4,
    gen(R) {
      const pairs = [];
      for (let d = 2; d <= 7; d++) {
        for (let q = 12; q <= 48; q++) {
          const n = d * q;
          if (n >= 36 && n <= 98) pairs.push([d, q, n]);
        }
      }
      const [d, q, n] = R.pick(pairs);
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawDivBoxE94H', input: { mode: 'eqRow', parts: ['[□]', `÷ ${d} = ${q}`] } },
        answer: n,
        solution: `$\\text{□} \\div ${d} = ${q}$에서 $\\text{□} = ${q} \\times ${d} = ${n}$이다.`
      };
    }
  });

  // 묶음 11 (번호 14, 15, 16, 17, 18, 19) · 1단계: (세 자리 수)÷(한 자리 수) 몫과 나머지 가로셈
  T.push({
    id: 'w32108',
    name: '(세 자리 수)÷(한 자리 수)의 몫과 나머지',
    pages: [14, 15, 16, 17, 18, 19],
    level: 1,
    gen(R) {
      const d = R.int(2, 9);
      const q = R.int(85, 290);
      const r = R.int(1, d - 1);
      const n = d * q + r;
      const correct = `㉠ $${q}$, ㉡ $${r}$`;
      const wrongs = [
        `㉠ $${q}$, ㉡ $${r === d - 1 ? 1 : r + 1}$`,
        `㉠ $${q + 1}$, ㉡ $${r}$`,
        `㉠ $${q - 1}$, ㉡ $${r}$`,
        `㉠ $${q + 10}$, ㉡ $${r}$`,
        `㉠ $${q}$, ㉡ $${r === 1 ? d - 1 : r - 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBoxTableE95H', input: { mode: 'eqLines', lines: [`${n} ÷ ${d} = [㉠] … [㉡]`] } },
        choices,
        answer,
        solution: `$${n} \\div ${d} = ${q} \\cdots ${r}$이므로 ㉠은 $${q}$, ㉡은 $${r}$이다.`
      };
    }
  });

  // 묶음 12 (번호 20, 21) · 2단계: 나눗셈 표에서 몫과 나머지 구하기
  T.push({
    id: 'w32109',
    name: '나눗셈 표에서 몫과 나머지 구하기',
    pages: [20, 21],
    level: 2,
    gen(R) {
      const d1 = R.int(3, 8);
      let d2 = R.int(4, 9);
      if (d2 === d1) d2 = d1 === 9 ? 7 : d1 + 1;
      const q1 = R.int(90, 180), r1 = R.int(1, d1 - 1), n1 = d1 * q1 + r1;
      const q2 = R.int(80, 150), r2 = R.int(1, d2 - 1), n2 = d2 * q2 + r2;
      const correct = `㉠ $${q1}$, ㉡ $${r1}$, ㉢ $${q2}$, ㉣ $${r2}$`;
      const wrongs = [
        `㉠ $${q1}$, ㉡ $${r1 === d1 - 1 ? 1 : r1 + 1}$, ㉢ $${q2}$, ㉣ $${r2}$`,
        `㉠ $${q1 + 1}$, ㉡ $${r1}$, ㉢ $${q2 - 1}$, ㉣ $${r2}$`,
        `㉠ $${q1}$, ㉡ $${r1}$, ㉢ $${q2 + 1}$, ㉣ $${r2 === d2 - 1 ? 1 : r2 + 1}$`,
        `㉠ $${q1 - 1}$, ㉡ $${r1}$, ㉢ $${q2}$, ㉣ $${r2 === 1 ? 2 : r2 - 1}$`,
        `㉠ $${q1 + 2}$, ㉡ $${r1}$, ㉢ $${q2 + 2}$, ㉣ $${r2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에는 몫과 나머지를, ㉢, ㉣에는 몫과 나머지를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBoxTableE95H',
          input: {
            mode: 'table',
            topCircle: '÷',
            headers: ['나누어지는 수', '나누는 수', '몫', '나머지'],
            rows: [
              [String(n1), String(d1), '㉠', '㉡'],
              [String(n2), String(d2), '㉢', '㉣']
            ]
          }
        },
        choices,
        answer,
        solution: `$${n1} \\div ${d1} = ${q1} \\cdots ${r1}$이고, $${n2} \\div ${d2} = ${q2} \\cdots ${r2}$이다.`
      };
    }
  });

  // 묶음 13 (번호 22, 23, 24) · 4단계: (세 자리 수)÷(한 자리 수) 문장제
  T.push({
    id: 'w32110',
    name: '(세 자리 수)÷(한 자리 수) 활용 문장제',
    pages: [22, 23, 24],
    level: 4,
    gen(R) {
      const type = R.int(0, 2);
      const d = R.int(2, 8);
      const q = R.int(110, 240);
      const n = d * q;
      if (type === 0) {
        const item = R.pick(['도화지', '색종이', '한지']);
        return {
          question: `${item} $${n}$장을 한 명에게 $${d}$장씩 나누어 주려고 합니다. ${item}를 몇 명에게 나누어 줄 수 있는지 구하세요.`,
          answer: q,
          solution: `($${item}$ 수)$\\div$(한 명에게 주는 수)$= ${n} \\div ${d} = ${q}$(명)에게 나누어 줄 수 있다.`
        };
      } else if (type === 1) {
        return {
          question: `학생 $${n}$명을 한 모둠에 $${d}$명씩 모둠을 만들려고 합니다. 모두 몇 모둠을 만들 수 있는지 구하세요.`,
          answer: q,
          solution: `(전체 학생 수)$\\div$(한 모둠의 학생 수)$= ${n} \\div ${d} = ${q}$(모둠)을 만들 수 있다.`
        };
      } else {
        const item = R.pick(['사탕', '구슬', '초콜릿', '쿠키']);
        return {
          question: `${item} $${n}$개를 한 봉지에 $${d}$개씩 나누어 담으려고 합니다. 모두 몇 봉지에 담을 수 있는지 구하세요.`,
          answer: q,
          solution: `(${item} 수)$\\div$(한 봉지에 담는 수)$= ${n} \\div ${d} = ${q}$(봉지)에 담을 수 있다.`
        };
      }
    }
  });

  // 묶음 14 (번호 25, 26) · 4단계: 잘못된 세로 나눗셈을 바르게 고쳐 몫과 나머지 구하기
  T.push({
    id: 'w32111',
    name: '잘못된 세로 나눗셈 바르게 계산하기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const d = R.int(3, 6);
      const qT = R.int(1, Math.floor(90 / d / 10));
      const qO = R.int(2, Math.min(8, Math.floor((98 - d * qT * 10) / d)));
      const q = qT * 10 + qO;
      const r = R.int(1, d - 1);
      const n = d * q + r;
      const digs = String(n).split('').map(Number);

      // 잘못된 계산: 일의 자리 몫을 1 작게 적어 나머지가 d보다 크거나 같게 된 경우
      const wqO = qO - 1;
      const bring2 = n - d * qT * 10;
      const wSub3 = d * wqO;
      const wRem3 = bring2 - wSub3;

      const pad3 = (val, endIdx) => {
        const s = String(val).split('');
        const arr = ['', ''];
        for (let i = 0; i < s.length; i++) {
          arr[endIdx - (s.length - 1 - i)] = s[i];
        }
        return arr;
      };

      const wrongRows = [
        { vals: [String(d * qT), ''], line: true },
        { vals: pad3(bring2, 1), line: false },
        { vals: pad3(wSub3, 1), line: true },
        { vals: pad3(wRem3, 1), line: false }
      ];

      const correct = `몫 $${q}$, 나머지 $${r}$`;
      const wrongs = [
        `몫 $${qT * 10 + wqO}$, 나머지 $${wRem3}$`,
        `몫 $${q}$, 나머지 $${r === d - 1 ? 1 : r + 1}$`,
        `몫 $${q + 1}$, 나머지 $${r}$`,
        `몫 $${q - 1}$, 나머지 $${r}$`,
        `몫 $${q + 10}$, 나머지 $${r}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산했을 때의 몫과 나머지를 고르세요.',
        figure: {
          tool: 'drawLongDivE90H',
          input: {
            mode: 'wrongFix',
            d,
            dividend: digs,
            wrongQ: [String(qT), String(wqO)],
            wrongRows,
            q: ['', ''],
            rows: []
          }
        },
        choices,
        answer,
        solution: `나머지가 나누는 수 $${d}$보다 작아야 하므로 바르게 계산하면 $${n} \\div ${d} = ${q} \\cdots ${r}$이다. 따라서 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 15 (번호 27) · 3단계: 나눗셈을 계산하고 곱셈으로 확인하기
  T.push({
    id: 'w32112',
    name: '나눗셈 계산하고 확인하기',
    pages: [27],
    level: 3,
    gen(R) {
      const d = R.int(3, 9);
      const q = R.int(32, 98);
      const n = d * q;
      const correct = `㉠ $${q}$, ㉡ $${q}$, ㉢ $${n}$`;
      const wrongs = [
        `㉠ $${q}$, ㉡ $${d}$, ㉢ $${n}$`,
        `㉠ $${q + 1}$, ㉡ $${q + 1}$, ㉢ $${n}$`,
        `㉠ $${q - 1}$, ㉡ $${q - 1}$, ㉢ $${n}$`,
        `㉠ $${q}$, ㉡ $${q}$, ㉢ $${n - d}$`,
        `㉠ $${q + 2}$, ㉡ $${q + 2}$, ㉢ $${n + d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하고 맞게 계산했는지 확인하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivDiagramE70H',
          input: {
            mode: 'textBox',
            lines: [
              `${n} ÷ ${d}`,
              '몫: [㉠]',
              `확인: ${d} × [㉡] = [㉢]`
            ]
          }
        },
        choices,
        answer,
        solution: `$${n} \\div ${d} = ${q}$이므로 몫 ㉠은 $${q}$이고, 확인식에서 $${d} \\times ${q} = ${n}$이므로 ㉡은 $${q}$, ㉢은 $${n}$이다.`
      };
    }
  });

  // 묶음 16 (번호 28, 29) · 3단계: 주어진 나눗셈식에 대한 옳은 설명 고르기
  T.push({
    id: 'w32113',
    name: '나눗셈식에 대한 옳은 설명 찾기',
    pages: [28, 29],
    level: 3,
    gen(R) {
      const d = R.int(3, 9);
      const qT = R.int(4, 8) * 10;
      const q = qT + R.int(2, 8);
      const n = d * q;
      const type = R.int(0, 1);
      let lines, sol;
      if (type === 0) {
        lines = [
          `${n} ÷ ${d}`,
          `가. 몫은 ${qT}보다 작습니다.`,
          '나. 나누어떨어집니다.',
          '다. 나머지가 있습니다.'
        ];
        sol = `$${n} \\div ${d} = ${q}$이므로 몫은 $${qT}$보다 크고 나누어떨어진다. 따라서 옳은 설명은 나이다.`;
      } else {
        lines = [
          `${n} ÷ ${d}`,
          `가. 몫은 ${qT}보다 작습니다.`,
          `나. 몫은 ${q}입니다.`,
          `다. 나머지가 ${R.int(1, d - 1)}입니다.`
        ];
        sol = `$${n} \\div ${d} = ${q}$이므로 몫은 $${q}$이고 나머지는 없다. 따라서 옳은 설명은 나이다.`;
      }
      const { choices, answer } = H.choices(R, '나', ['가', '다', '가, 나', '나, 다']);
      return {
        question: '주어진 나눗셈식에 대한 옳은 설명을 찾아 기호를 고르세요.',
        figure: { tool: 'drawDivDiagramE70H', input: { mode: 'textBox', lines, cols: 1 } },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 17 (번호 30, 31) · 4단계: 어떤 수로 나누었을 때 나머지가 가장 큰/작은 수 찾기
  T.push({
    id: 'w32114',
    name: '나머지가 가장 큰 수 또는 가장 작은 수 찾기',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const d = R.int(5, 9);
      const askMax = R.int(0, 1) === 0;
      const rems = R.sample(Array.from({ length: d }, (_, i) => i), 5);
      rems.sort((a, b) => a - b);
      const targetRem = askMax ? rems[4] : rems[0];
      const nums = rems.map(rem => d * R.int(35, 115) + rem);
      const correctNum = nums[askMax ? 4 : 0];
      const wrongNums = nums.filter(x => x !== correctNum);
      const { choices, answer } = H.choices(R, '$' + correctNum + '$', wrongNums.map(x => '$' + x + '$'));
      const solList = nums.map((num, idx) => `$${num} \\div ${d} = ${Math.floor(num / d)} \\cdots ${rems[idx]}$`).join(', ');
      return {
        question: `${H.m(d, '으로')} 나누었을 때 나머지가 가장 ${askMax ? '큰' : '작은'} 수를 고르세요.`,
        choices,
        answer,
        solution: `${solList}이므로 나머지가 가장 ${askMax ? '큰' : '작은'} 수는 $${correctNum}$이다.`
      };
    }
  });

  // 묶음 18 (번호 32, 33) · 4단계: 어림한 몫과 실제 계산한 몫의 차 구하기
  T.push({
    id: 'w32115',
    name: '어림한 몫과 계산한 몫의 차 구하기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const name = R.pick(['찬희', '수영', '민준', '서연', '지호', '하은']);
      const d = R.int(2, 9);
      const qT = R.int(12, 28) * 10;
      const diff = R.int(1, 8);
      const sign = R.pick([-1, 1]);
      const q = qT + sign * diff;
      const n = d * q;
      return {
        question: `${name}${H.josa(name, '은는')} $${n} \\div ${d}$의 몫을 ${H.m(qT, '으로')} 어림하였습니다. ${name}${H.josa(name, '이가')} 어림한 몫과 나눗셈을 계산했을 때의 몫의 차를 구하세요.`,
        answer: diff,
        solution: `$${n} \\div ${d} = ${q}$이므로 어림한 몫 $${qT}$과 계산한 몫 $${q}$의 차는 $${Math.max(qT, q)} - ${Math.min(qT, q)} = ${diff}$이다.`
      };
    }
  });

  // 묶음 19 (번호 34, 35) · 4단계: 나눗셈이 나누어떨어지게 하는 일의 자리 숫자 찾기
  T.push({
    id: 'w32116',
    name: '나누어떨어지게 하는 빈칸의 숫자 찾기',
    pages: [34, 35],
    level: 4,
    gen(R) {
      const d = R.pick([3, 4, 6, 7, 8, 9]);
      const prefix = R.int(21, 95);
      const valid = [];
      const invalid = [];
      for (let k = 1; k <= 9; k++) {
        if ((prefix * 10 + k) % d === 0) valid.push(k);
        else invalid.push(k);
      }
      if (valid.length === 0) {
        // 항상 해가 존재하지만 안전장치
        valid.push(d);
      }
      const correctDigit = R.pick(valid);
      const wrongDigits = R.sample(invalid, 4);
      const { choices, answer } = H.choices(R, '$' + correctDigit + '$', wrongDigits.map(x => '$' + x + '$'));
      const fullNum = prefix * 10 + correctDigit;
      return {
        question: '다음 나눗셈을 나누어떨어지게 하려고 합니다. □ 안에 들어갈 수 있는 수를 고르세요.',
        figure: { tool: 'drawDivBoxE94H', input: { mode: 'eqBox', boxed: true, lines: [`${prefix}[□] ÷ ${d}`] } },
        choices,
        answer,
        solution: `□ 안에 $${correctDigit}$을 넣으면 $${fullNum} \\div ${d} = ${fullNum / d}$로 나누어떨어진다.`
      };
    }
  });

  // 묶음 20 (번호 36, 37) · 2단계: 그림을 보고 몫과 나머지 구하기
  T.push({
    id: 'w32117',
    name: '그림을 보고 몫과 나머지 구하기',
    pages: [36, 37],
    level: 2,
    gen(R) {
      const perGroup = R.int(2, 4);
      const groups = R.int(2, 3);
      const rem = R.int(1, perGroup - 1);
      const total = perGroup * groups + rem;
      const color = R.pick(['파랑', '빨강', '초록', '노랑']);
      const correct = `㉠ $${groups}$, ㉡ $${rem}$`;
      const wrongs = [
        `㉠ $${rem}$, ㉡ $${groups}$`,
        `㉠ $${groups + 1}$, ㉡ $${rem}$`,
        `㉠ $${groups}$, ㉡ $${rem === perGroup - 1 ? 1 : rem + 1}$`,
        `㉠ $${perGroup}$, ㉡ $${rem}$`,
        `㉠ $${groups - 1 > 0 ? groups - 1 : groups + 2}$, ㉡ $${rem}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivModelE94H',
          input: {
            mode: 'itemGroups',
            kind: '구슬',
            color,
            total,
            perGroup,
            groups,
            rem,
            eq: `${total} ÷ ${perGroup} = [㉠] … [㉡]`
          }
        },
        choices,
        answer,
        solution: `구슬 $${total}$개를 $${perGroup}$개씩 묶으면 $${groups}$묶음이 되고 $${rem}$개가 남으므로 ㉠은 $${groups}$, ㉡은 $${rem}$이다.`
      };
    }
  });

  // 묶음 21, 22 (번호 38, 39, 40, 41) · 1단계: 곱셈구구 범위의 몫과 나머지 가로셈
  T.push({
    id: 'w32118',
    name: '곱셈구구 범위의 몫과 나머지 가로셈',
    pages: [38, 39, 40, 41],
    level: 1,
    gen(R) {
      const d = R.int(3, 9);
      const q = R.int(3, 9);
      const r = R.int(1, d - 1);
      const n = d * q + r;
      const correct = `㉠ $${q}$, ㉡ $${r}$`;
      const wrongs = [
        `㉠ $${r}$, ㉡ $${q}$`,
        `㉠ $${q + 1}$, ㉡ $${r}$`,
        `㉠ $${q - 1}$, ㉡ $${r}$`,
        `㉠ $${q}$, ㉡ $${r === d - 1 ? 1 : r + 1}$`,
        `㉠ $${q}$, ㉡ $${d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBoxTableE95H', input: { mode: 'eqLines', lines: [`${n} ÷ ${d} = [㉠] … [㉡]`] } },
        choices,
        answer,
        solution: `$${d} \\times ${q} = ${d * q}$이고 $${n} - ${d * q} = ${r}$이므로 $${n} \\div ${d} = ${q} \\cdots ${r}$이다. 따라서 ㉠은 $${q}$, ㉡은 $${r}$이다.`
      };
    }
  });

  // 묶음 23 (번호 42, 43) · 1단계: 곱셈구구 범위의 세로 나눗셈 몫과 나머지
  T.push({
    id: 'w32119',
    name: '곱셈구구 범위의 몫과 나머지 세로셈',
    pages: [42, 43],
    level: 1,
    gen(R) {
      const d = R.int(3, 9);
      const q = R.int(3, 9);
      const r = R.int(1, d - 1);
      const n = d * q + r;
      const correct = `몫 $${q}$, 나머지 $${r}$`;
      const wrongs = [
        `몫 $${r}$, 나머지 $${q}$`,
        `몫 $${q + 1}$, 나머지 $${r}$`,
        `몫 $${q - 1}$, 나머지 $${r}$`,
        `몫 $${q}$, 나머지 $${r === d - 1 ? 1 : r + 1}$`,
        `몫 $${q}$, 나머지 $${d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 하고 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawLongDivE91H', input: { mode: 'basic', d, dividend: n } },
        choices,
        answer,
        solution: `$${n} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 24 (번호 44, 45, 46, 47, 48) · 1단계: (두 자리 수)÷(한 자리 수) 세로 나눗셈 몫과 나머지
  T.push({
    id: 'w32120',
    name: '(두 자리 수)÷(한 자리 수)의 몫과 나머지 세로셈',
    pages: [44, 45, 46, 47, 48],
    level: 1,
    gen(R) {
      const d = R.int(2, 8);
      const maxQ = Math.floor(98 / d);
      const q = R.int(11, maxQ);
      const r = R.int(1, Math.min(d - 1, 99 - d * q));
      const n = d * q + r;
      const correct = `몫 $${q}$, 나머지 $${r}$`;
      const wrongs = [
        `몫 $${q + 1}$, 나머지 $${r}$`,
        `몫 $${q - 1}$, 나머지 $${r}$`,
        `몫 $${q}$, 나머지 $${r === d - 1 ? 1 : r + 1}$`,
        `몫 $${q + 2}$, 나머지 $${r}$`,
        `몫 $${q}$, 나머지 $${d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 구한 것을 고르세요.',
        figure: { tool: 'drawLongDivE91H', input: { mode: 'basic', d, dividend: n } },
        choices,
        answer,
        solution: `$${n} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 25 (번호 49, 50, 51, 52, 53) · 1단계: 상자 안의 (두 자리 수)÷(한 자리 수) 몫과 나머지
  T.push({
    id: 'w32121',
    name: '(두 자리 수)÷(한 자리 수)의 몫과 나머지 가로셈',
    pages: [49, 50, 51, 52, 53],
    level: 1,
    gen(R) {
      const d = R.int(3, 8);
      const maxQ = Math.floor(98 / d);
      const q = R.int(11, maxQ);
      const r = R.int(1, Math.min(d - 1, 99 - d * q));
      const n = d * q + r;
      const correct = `몫 $${q}$, 나머지 $${r}$`;
      const wrongs = [
        `몫 $${q + 1}$, 나머지 $${r}$`,
        `몫 $${q - 1}$, 나머지 $${r}$`,
        `몫 $${q}$, 나머지 $${r === d - 1 ? 1 : r + 1}$`,
        `몫 $${q + 2}$, 나머지 $${r}$`,
        `몫 $${q}$, 나머지 $${d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 구한 것을 고르세요.',
        figure: { tool: 'drawMathBoxE13H', input: { mode: 'singleBox', text: `${n} ÷ ${d}` } },
        choices,
        answer,
        solution: `$${n} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 26 (번호 54, 55) · 3단계: 나머지가 같은 나눗셈 찾기
  T.push({
    id: 'w32122',
    name: '나머지가 같은 나눗셈식 찾기',
    pages: [54, 55],
    level: 3,
    gen(R) {
      const targetRem = R.int(1, 4);
      const dBase = R.int(targetRem + 1, 8);
      const qBase = R.int(3, 12);
      const nBase = dBase * qBase + targetRem;

      const dAns = R.pick([3, 4, 5, 6, 7, 8, 9].filter(x => x > targetRem && x !== dBase));
      const qAns = R.int(3, 11);
      const nAns = dAns * qAns + targetRem;

      const wrongEqs = [];
      const usedRems = new Set([targetRem]);
      for (let d = 3; d <= 9; d++) {
        for (let r = 1; r < d; r++) {
          if (!usedRems.has(r) && wrongEqs.length < 5) {
            const q = R.int(3, 11);
            wrongEqs.push({ n: d * q + r, d, r });
            usedRems.add(r);
          }
        }
      }
      while (wrongEqs.length < 5) {
        const d = R.int(5, 9);
        const r = targetRem === 1 ? 2 : 1;
        const q = R.int(4, 11);
        wrongEqs.push({ n: d * q + r, d, r });
      }

      const seen = [nAns / dAns];
      for (const e of wrongEqs) {
        while (seen.some(v => Math.abs(v - e.n / e.d) < 1e-9)) e.n += e.d;
        seen.push(e.n / e.d);
      }

      const { choices, answer } = H.choices(
        R,
        `$${nAns} \\div ${dAns}$`,
        wrongEqs.map(e => `$${e.n} \\div ${e.d}$`)
      );

      return {
        question: '다음 나눗셈과 나머지가 같은 것을 고르세요.',
        figure: { tool: 'drawMathBoxE13H', input: { mode: 'singleBox', text: `${nBase} ÷ ${dBase}` } },
        choices,
        answer,
        solution: `$${nBase} \\div ${dBase} = ${qBase} \\cdots ${targetRem}$이므로 나머지는 $${targetRem}$이다. $${nAns} \\div ${dAns} = ${qAns} \\cdots ${targetRem}$이므로 나머지가 $${targetRem}$으로 같다.`
      };
    }
  });

  // 묶음 27 (번호 56, 57) · 2단계: 어떤 수로 나누었을 때 나머지가 될 수 없는 수 찾기
  T.push({
    id: 'w32123',
    name: '나머지가 될 수 없는 수 찾기',
    pages: [56, 57],
    level: 2,
    gen(R) {
      const d = R.int(5, 9);
      const validRems = [];
      for (let r = 1; r < d; r++) validRems.push(r);
      const pickedValid = R.sample(validRems, 4);
      const invalidRem = d + R.int(0, 3);
      const { choices, answer } = H.choices(
        R,
        '$' + invalidRem + '$',
        pickedValid.map(x => '$' + x + '$')
      );
      return {
        question: `어떤 수를 ${H.m(d, '으로')} 나누었을 때 나머지가 될 수 없는 수를 고르세요.`,
        choices,
        answer,
        solution: `나머지는 나누는 수인 $${d}$보다 항상 작아야 하므로 $${invalidRem}$${H.josa(invalidRem, '은는')} 나머지가 될 수 없다.`
      };
    }
  });

  // 묶음 28 (번호 58, 59) · 4단계: 몫과 나머지를 구하는 실생활 문장제
  T.push({
    id: 'w32124',
    name: '몫과 나머지 실생활 문장제',
    pages: [58, 59],
    level: 4,
    gen(R) {
      const type = R.int(0, 1);
      const d = R.int(4, 8);
      const q = R.int(4, 9);
      const r = R.int(1, d - 1);
      const n = d * q + r;
      if (type === 0) {
        const flower = R.pick(['국화', '장미', '튤립', '해바라기']);
        const correct = `$${q}$묶음, $${r}$송이`;
        const wrongs = [
          `$${r}$묶음, $${q}$송이`,
          `$${q + 1}$묶음, $${r}$송이`,
          `$${q}$묶음, $${r === d - 1 ? 1 : r + 1}$송이`,
          `$${q - 1}$묶음, $${r}$송이`,
          `$${q}$묶음, $${d}$송이`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `${flower} $${n}$송이를 $${d}$송이씩 묶으려고 합니다. 몇 묶음이 되고 몇 송이가 남는지 바르게 짝 지은 것을 고르세요.`,
          choices,
          answer,
          solution: `$${n} \\div ${d} = ${q} \\cdots ${r}$이므로 $${q}$묶음이 되고 $${r}$송이가 남는다.`
        };
      } else {
        const name = R.pick(['주연', '민수', '서아', '도윤', '지우']);
        const correct = `$${q}$조, $${r}$명`;
        const wrongs = [
          `$${r}$조, $${q}$명`,
          `$${q + 1}$조, $${r}$명`,
          `$${q}$조, $${r === d - 1 ? 1 : r + 1}$명`,
          `$${q - 1}$조, $${r}$명`,
          `$${q}$조, $${d}$명`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 반 학생은 $${n}$명입니다. 한 조에 $${d}$명씩 나누면 모두 몇 조가 되고 남은 학생은 몇 명인지 바르게 짝 지은 것을 고르세요.`,
          choices,
          answer,
          solution: `$${n} \\div ${d} = ${q} \\cdots ${r}$이므로 모두 $${q}$조가 되고 남은 학생은 $${r}$명이다.`
        };
      }
    }
  });

  // 묶음 29 (번호 60, 61) · 3단계: 세로 나눗셈이 나누어떨어지도록 일의 자리 숫자들을 모두 구하기
  T.push({
    id: 'w32125',
    name: '세로 나눗셈이 나누어떨어지게 하는 일의 자리 숫자 모두 찾기',
    pages: [60, 61],
    level: 3,
    gen(R) {
      const cases = [
        { d: 3, t: 2 }, { d: 3, t: 4 }, { d: 3, t: 5 }, { d: 3, t: 7 }, { d: 3, t: 8 },
        { d: 4, t: 2 }, { d: 4, t: 3 }, { d: 4, t: 5 }, { d: 4, t: 6 }, { d: 4, t: 7 }, { d: 4, t: 9 },
        { d: 2, t: 3 }, { d: 2, t: 5 }, { d: 2, t: 7 }, { d: 2, t: 1 }, { d: 2, t: 9 },
        { d: 3, t: 1 }, { d: 3, t: 6 }, { d: 3, t: 9 }, { d: 4, t: 1 }, { d: 4, t: 8 }
      ];
      const { d, t } = R.pick(cases);
      const valid = [];
      for (let k = 1; k <= 9; k++) {
        if ((t * 10 + k) % d === 0) valid.push(k);
      }
      const correct = valid.map(x => '$' + x + '$').join(', ');
      const wrongs = [];
      for (let shift of [1, 2, -1]) {
        const w = valid.map(x => ((x - 1 + shift + 9) % 9) + 1).sort((a, b) => a - b);
        wrongs.push(w.map(x => '$' + x + '$').join(', '));
      }
      wrongs.push('$1$, $3$, $5$');
      wrongs.push('$2$, $4$, $6$');
      wrongs.push('$3$, $6$, $9$');
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '다음 나눗셈이 나누어떨어질 때, $1$부터 $9$까지의 수 중에서 □ 안에 들어갈 수 있는 수를 작은 수부터 모두 바르게 나열한 것을 고르세요.',
        figure: { tool: 'drawLongDivE90H', input: { mode: 'basic', d, dividend: [t, '□'] } },
        choices,
        answer,
        solution: `$${t * 10} + \\text{□}$가 $${d}$로 나누어떨어져야 하므로 □ 안에 들어갈 수 있는 수는 ${correct}이다.`
      };
    }
  });

  // 묶음 30 (번호 62, 63) · 3단계: 나머지가 다른 나눗셈 찾기
  T.push({
    id: 'w32126',
    name: '나머지가 다른 나눗셈 찾기',
    pages: [62, 63],
    level: 3,
    gen(R) {
      const sameRem = R.int(1, 3);
      const diffRem = sameRem === 3 ? 2 : sameRem + 1;
      const ds = R.sample([4, 5, 6, 7, 8, 9], 4);
      const oddIdx = R.int(0, 3);
      const labels = ['가', '나', '다', '라'];
      const items = ds.map((d, i) => {
        const r = i === oddIdx ? diffRem : sameRem;
        const maxQ = Math.floor((98 - r) / d);
        const q = R.int(11, maxQ);
        return { label: labels[i], d, q, r, n: d * q + r };
      });
      const lines = items.map(it => `${it.label}. ${it.n} ÷ ${it.d}`);
      const choices = ['가', '나', '다', '라', '없음'];
      const answer = oddIdx + 1;
      const solParts = items.map(it => `${it.label}. $${it.n} \\div ${it.d} = ${it.q} \\cdots ${it.r}$`).join(', ');
      return {
        question: '나눗셈 중에서 나머지가 다른 하나를 찾아 기호를 고르세요.',
        figure: { tool: 'drawDivDiagramE70H', input: { mode: 'textBox', lines, cols: 2 } },
        choices,
        answer,
        solution: `${solParts}이므로 나머지가 다른 것은 ${labels[oddIdx]}이다.`
      };
    }
  });

  return {
    unit: 'w321',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w321',e)}}
