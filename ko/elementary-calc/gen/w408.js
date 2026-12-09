// ---- w408
if(!CALLS['w408']){CALLS['w408']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1: 번호 1, 2, 3 (3단계) - (세 자리 수)÷(몇십) 세로셈 몫과 나머지
  T.push({
    id: 'w40801',
    name: '(세 자리 수)÷(몇십)의 몫과 나머지',
    pages: [1, 2, 3],
    level: 3,
    gen(R) {
      const dTen = R.int(3, 9);
      const d = dTen * 10;
      const q = R.int(3, 9);
      const r = R.int(11, d - 1);
      const dividend = d * q + r;
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${r + 10 < d ? r + 10 : r - 10}$`,
        `몫: $${q + 1}$, 나머지: $${Math.max(1, d - r)}$`,
        `몫: $${q - 1}$, 나머지: $${Math.max(1, r - 5)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: { mode: 'single', d, dividend }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 2: 번호 4, 5 (4단계) - 나눗셈 계산 및 확인식 빈칸
  T.push({
    id: 'w40802',
    name: '(세 자리 수)÷(몇십)의 계산과 확인',
    pages: [4, 5],
    level: 4,
    gen(R) {
      const dTen = R.int(3, 9);
      const d = dTen * 10;
      const q = R.int(3, 9);
      const r = R.int(11, d - 1);
      const dividend = d * q + r;
      const p = d * q;
      const correct = `㉠ $${q}$, ㉡ $${p}$, ㉢ $${r}$, ㉣ $${dividend}$`;
      const wrongs = [
        `㉠ $${q}$, ㉡ $${p}$, ㉢ $${r + 10 < d ? r + 10 : r - 10}$, ㉣ $${dividend}$`,
        `㉠ $${q + 1}$, ㉡ $${d * (q + 1)}$, ㉢ $${r}$, ㉣ $${dividend}$`,
        `㉠ $${q - 1}$, ㉡ $${d * (q - 1)}$, ㉢ $${r}$, ㉣ $${dividend}$`,
        `㉠ $${q}$, ㉡ $${p + 10}$, ㉢ $${r}$, ㉣ $${dividend + 10}$`,
        `㉠ $${q}$, ㉡ $${p}$, ㉢ $${r}$, ㉣ $${p}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하고 결과가 맞는지 확인하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: {
            mode: 'single',
            d,
            dividend,
            check: `[확인] ${d} × [㉠] = [㉡], [㉡] + [㉢] = [㉣]`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 $${d} \\times ${q} = ${p}$, $${p} + ${r} = ${dividend}$이다.`
      };
    }
  });

  // 묶음 3: 번호 6, 7 (3단계) - 나누어떨어지는 나눗셈의 몫 구하기
  T.push({
    id: 'w40803',
    name: '나누어떨어지는 (세 자리 수)÷(몇십)의 몫',
    pages: [6, 7],
    level: 3,
    gen(R) {
      const d1 = R.int(2, 8) * 10;
      const q1 = R.int(4, 9);
      const a1 = d1 * q1;

      const d2 = R.int(3, 9) * 10;
      const q2 = R.int(3, 8);
      const r2 = R.int(1, 7) * 10;
      const a2 = d2 * q2 + (r2 === d2 ? 10 : r2);

      const d3 = R.int(4, 9) * 10;
      const q3 = R.int(3, 8);
      const r3 = R.int(1, 7) * 10;
      const a3 = d3 * q3 + (r3 === d3 ? 20 : r3);

      if (a2 % d2 === 0 || a3 % d3 === 0 || a2 === a1 || a3 === a1) return this.gen(R);
      const exprs = R.shuffle([
        `${a1} ÷ ${d1}`,
        `${a2} ÷ ${d2}`,
        `${a3} ÷ ${d3}`
      ]);

      return {
        question: '나누어떨어지는 나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'box',
            cols: 3,
            lines: exprs
          }
        },
        answer: q1,
        solution: `$${a1} \\div ${d1} = ${q1}$로 나누어떨어지므로 몫은 $${q1}$이다.`
      };
    }
  });

  // 묶음 4-1: 번호 8, 10, 12, 14 (4단계) - 똑같이 나누어 주기 빈칸 있는 문장제
  T.push({
    id: 'w40804',
    name: '(세 자리 수)÷(몇십) 문장제 - 상자 빈칸',
    pages: [8, 10, 12, 14],
    level: 4,
    gen(R) {
      const items = [
        { name: '연필', unit: '자루', person: '어린이' },
        { name: '색연필', unit: '자루', person: '학생' },
        { name: '공책', unit: '권', person: '친구' },
        { name: '지우개', unit: '개', person: '학생' },
        { name: '사탕', unit: '개', person: '어린이' }
      ];
      const it = R.pick(items);
      const d = R.int(3, 8) * 10;
      const q = R.int(4, 9);
      const r = R.int(11, d - 1);
      const total = d * q + r;

      const correct = `㉠ $${q}$, ㉡ $${r}$`;
      const wrongs = [
        `㉠ $${q}$, ㉡ $${r + 10 < d ? r + 10 : r - 10}$`,
        `㉠ $${q + 1}$, ㉡ $${r}$`,
        `㉠ $${q - 1}$, ㉡ $${r}$`,
        `㉠ $${r}$, ㉡ $${q}$`,
        `㉠ $${q + 1}$, ㉡ $${Math.max(1, d - r)}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${total}$${it.unit}의 ${it.name}${H.josa(it.name, '을를')} $${d}$명의 ${it.person}에게 똑같이 나누어 주려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'box',
            lines: [`한 사람에게 [㉠]${it.unit}씩 주고,`, `[㉡]${it.unit}${H.josa(it.unit, '이가')} 남습니다.`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${total} \\div ${d} = ${q} \\cdots ${r}$이므로 한 사람에게 $${q}$${it.unit}씩 주고, $${r}$${it.unit}${H.josa(it.unit, '이가')} 남는다.`
      };
    }
  });

  // 묶음 4-2: 번호 9, 11, 13, 15 (4단계) - 묶음/도막 나누기 문장제
  T.push({
    id: 'w40805',
    name: '(세 자리 수)÷(몇십) 문장제 - 몫과 나머지',
    pages: [9, 11, 13, 15],
    level: 4,
    gen(R) {
      const mode = R.int(1, 3);
      let d, q, r, total, question, correct, wrongs, sol;
      if (mode === 1) {
        const foods = [
          { item: '쿠키', cont: '봉지' },
          { item: '달걀', cont: '판' },
          { item: '사과', cont: '상자' },
          { item: '초콜릿', cont: '봉지' }
        ];
        const f = R.pick(foods);
        d = R.int(2, 6) * 10;
        q = R.int(5, 9);
        r = R.int(5, d - 1);
        total = d * q + r;
        question = `${f.item}${H.josa(f.item, '이가')} $${total}$개 있습니다. 이 ${f.item}${H.josa(f.item, '을를')} 한 ${f.cont}에 $${d}$개씩 담으면 몇 ${f.cont}가 되고, 몇 개가 남는지 바르게 짝 지은 것을 고르세요.`;
        correct = `$${q}$${f.cont}, $${r}$개`;
        wrongs = [
          `$${q + 1}$${f.cont}, $${r}$개`,
          `$${q - 1}$${f.cont}, $${r}$개`,
          `$${q}$${f.cont}, $${r + 5 < d ? r + 5 : r - 4}$개`,
          `$${q + 1}$${f.cont}, $${Math.max(1, d - r)}$개`,
          `$${q - 1}$${f.cont}, $${Math.max(1, r - 3)}$개`
        ];
        sol = `$${total} \\div ${d} = ${q} \\cdots ${r}$이므로 $${q}$${f.cont}가 되고, $${r}$개가 남는다.`;
      } else if (mode === 2) {
        const tapes = ['리본', '색 테이프', '노끈', '줄'];
        const t = R.pick(tapes);
        d = R.int(4, 9) * 10;
        q = R.int(4, 9);
        r = R.int(5, d - 1);
        total = d * q + r;
        question = `${t} $${total}\\text{ cm}$를 한 도막이 $${d}\\text{ cm}$가 되게 자르려고 합니다. 몇 도막이 되고, 몇 $\\text{cm}$가 남는지 바르게 짝 지은 것을 고르세요.`;
        correct = `$${q}$도막, $${r}\\text{ cm}$`;
        wrongs = [
          `$${q + 1}$도막, $${r}\\text{ cm}$`,
          `$${q - 1}$도막, $${r}\\text{ cm}$`,
          `$${q}$도막, $${r + 10 < d ? r + 10 : r - 4}\\text{ cm}$`,
          `$${q + 1}$도막, $${Math.max(1, d - r)}\\text{ cm}$`,
          `$${q - 1}$도막, $${Math.max(1, r - 3)}\\text{ cm}$`
        ];
        sol = `$${total} \\div ${d} = ${q} \\cdots ${r}$이므로 $${q}$도막이 되고, $${r}\\text{ cm}$가 남는다.`;
      } else {
        const shapes = ['집 모양', '별 모양', '꽃 모양', '상자 모양'];
        const s = R.pick(shapes);
        d = R.int(5, 9) * 10;
        q = R.int(4, 8);
        r = R.int(11, d - 1);
        total = d * q + r;
        question = `${s}을 한 개 만드는 데 철사가 $${d}\\text{ cm}$ 필요하다고 합니다. 길이가 $${total}\\text{ cm}$인 철사로 똑같은 ${s}을 몇 개까지 만들 수 있고, 몇 $\\text{cm}$가 남는지 바르게 짝 지은 것을 고르세요.`;
        correct = `$${q}$개, $${r}\\text{ cm}$`;
        wrongs = [
          `$${q + 1}$개, $${r}\\text{ cm}$`,
          `$${q - 1}$개, $${r}\\text{ cm}$`,
          `$${q}$개, $${r + 10 < d ? r + 10 : r - 10}\\text{ cm}$`,
          `$${q + 1}$개, $${Math.max(1, d - r)}\\text{ cm}$`,
          `$${q - 1}$개, $${Math.max(1, r - 5)}\\text{ cm}$`
        ];
        sol = `$${total} \\div ${d} = ${q} \\cdots ${r}$이므로 $${q}$개까지 만들 수 있고, $${r}\\text{ cm}$가 남는다.`;
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 5: 번호 16, 17 (3단계) - 곱셈식을 보고 세로 나눗셈 빈칸 채우기
  T.push({
    id: 'w40806',
    name: '곱셈식을 이용하여 (두 자리 수)÷(두 자리 수) 계산하기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const d = R.int(14, 34);
      const q = R.int(2, Math.min(4, Math.floor(88 / d)));
      const p = d * q;
      const r = R.int(2, Math.min(d - 1, 98 - p));
      const dividend = p + r;
      const startK = Math.max(1, q - 1);
      const mulHints = [
        `${d} × ${startK} = ${d * startK}`,
        `${d} × ${startK + 1} = ${d * (startK + 1)}`,
        `${d} × ${startK + 2} = ${d * (startK + 2)}`
      ];
      const correct = `㉠ $${q}$, ㉡ $${p}$, ㉢ $${r}$`;
      const wrongs = [
        `㉠ $${q}$, ㉡ $${p}$, ㉢ $${r + 2 < d ? r + 2 : r - 1}$`,
        `㉠ $${q + 1}$, ㉡ $${d * (q + 1)}$, ㉢ $${r}$`,
        `㉠ $${q - 1}$, ㉡ $${d * (q - 1)}$, ㉢ $${r}$`,
        `㉠ $${q}$, ㉡ $${d * (q + 1)}$, ㉢ $${Math.abs(d * (q + 1) - dividend) || 1}$`,
        `㉠ $${q + 1}$, ㉡ $${p}$, ㉢ $${r}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱셈식을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE120H',
          input: {
            mulHints,
            d: [String(d)],
            dividend,
            q: ['㉠'],
            rows: [
              { vals: ['㉡'], line: true },
              { vals: ['㉢'] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${d} \\times ${q} = ${p}$이므로 몫 ㉠은 $${q}$이고, ㉡은 $${p}$, 나머지 ㉢은 $${dividend} - ${p} = ${r}$이다.`
      };
    }
  });

  // 묶음 6, 7, 8: 번호 18, 19, 20, 21, 22 (1단계) - 나누어떨어지는 (두 자리 수)÷(두 자리 수) 세로셈
  T.push({
    id: 'w40807',
    name: '나누어떨어지는 (두 자리 수)÷(두 자리 수)',
    pages: [18, 19, 20, 21, 22],
    level: 1,
    gen(R) {
      const pairs = [];
      for (let d = 12; d <= 32; d++) {
        if (d % 10 === 0) continue;
        for (let q = 3; q <= 8; q++) {
          if (d * q >= 40 && d * q <= 98) {
            pairs.push([d, q, d * q]);
          }
        }
      }
      const [d, q, dividend] = R.pick(pairs);
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: { mode: 'single', d, dividend }
        },
        answer: q,
        solution: `$${d} \\times ${q} = ${dividend}$이므로 $${dividend} \\div ${d} = ${q}$이다.`
      };
    }
  });

  // 묶음 9, 10, 11: 번호 23, 24, 25, 26 (1단계) - 나머지가 있는 (두 자리 수)÷(두 자리 수) 세로셈
  T.push({
    id: 'w40808',
    name: '나머지가 있는 (두 자리 수)÷(두 자리 수)',
    pages: [23, 24, 25, 26],
    level: 1,
    gen(R) {
      const d = R.int(13, 39);
      const maxQ = Math.floor(88 / d);
      const q = R.int(2, Math.max(2, maxQ));
      const r = R.int(2, Math.min(d - 1, 98 - d * q));
      const dividend = d * q + r;
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${r + 3 < d ? r + 3 : r - 1}$`,
        `몫: $${q + 1}$, 나머지: $${Math.max(1, d - r)}$`,
        `몫: $${q}$, 나머지: $${r + 1 < d ? r + 1 : r - 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: { mode: 'single', d, dividend }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 12: 번호 27, 28 (3단계) - 몫이 주어진 값인 식을 쓴 사람 찾기
  T.push({
    id: 'w40809',
    name: '몫이 알맞은 나눗셈식을 쓴 사람 찾기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const namesPool = ['미영', '경준', '하나', '은지', '경석', '현경', '민준', '서연', '지후', '하은'];
      const names = R.sample(namesPool, 5);
      const targetQ = R.int(4, 7);

      const dAns = R.int(12, Math.floor(96 / targetQ));
      const aAns = dAns * targetQ;

      const othersQ = [2, 3, 4, 5, 6, 7, 8].filter(q => q !== targetQ);
      const chosenQs = R.sample(othersQ, 4);

      const lines = [];
      const ansIdx = R.int(0, 4);
      let wIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) {
          lines.push(`${names[i]}: ${aAns} ÷ ${dAns}`);
        } else {
          const q = chosenQs[wIdx++];
          const d = R.int(11, Math.min(32, Math.floor(96 / q)));
          lines.push(`${names[i]}: ${d * q} ÷ ${d}`);
        }
      }

      return {
        question: `몫이 $${targetQ}$인 식을 쓴 사람을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'box',
            lines
          }
        },
        choices: names,
        answer: ansIdx + 1,
        solution: `${names[ansIdx]}${H.josa(names[ansIdx], '이가')} 쓴 식 $${aAns} \\div ${dAns} = ${targetQ}$이므로 몫이 $${targetQ}$인 식을 쓴 사람은 ${names[ansIdx]}${H.josa(names[ansIdx], '이다')}.`
      };
    }
  });

  // 묶음 13: 번호 29, 30 (3단계) - 나누어떨어지는 나눗셈이 되도록 보기에서 수 고르기
  T.push({
    id: 'w40810',
    name: '나누어떨어지는 나눗셈 만들기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const d = R.int(14, 24);
      const q = R.int(3, Math.floor(96 / d));
      const dividend = d * q;
      const bogi = [d - 1, d, d + 1];
      return {
        question: '나누어떨어지는 나눗셈을 만들려고 합니다. <보기>에서 알맞은 수를 골라 □ 안에 쓰세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'box',
            lines: ['<보기>', `${bogi[0]}       ${bogi[1]}       ${bogi[2]}`],
            footer: `${dividend} ÷ □`
          }
        },
        answer: d,
        solution: `$${dividend} \\div ${d} = ${q}$로 나누어떨어지므로 □ 안에 알맞은 수는 $${d}$이다.`
      };
    }
  });

  // 묶음 14: 번호 31, 32 (4단계) - (두 자리 수)÷(두 자리 수) 문장제
  T.push({
    id: 'w40811',
    name: '(두 자리 수)÷(두 자리 수) 문장제',
    pages: [31, 32],
    level: 4,
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const names = ['민기', '수아', '도윤', '지민', '하준'];
        const name = R.pick(names);
        const d = R.int(12, 18);
        const q = R.int(3, Math.floor(85 / d));
        const r = R.int(2, Math.min(d - 1, 98 - d * q));
        const total = d * q + r;
        const correct = `$${q}$모둠, $${r}$명`;
        const wrongs = [
          `$${q + 1}$모둠, $${r}$명`,
          `$${q - 1}$모둠, $${r}$명`,
          `$${q}$모둠, $${r + 2 < d ? r + 2 : r - 1}$명`,
          `$${q + 1}$모둠, $${Math.max(1, d - r)}$명`,
          `$${q}$모둠, $${r + 1 < d ? r + 1 : r - 2}$명`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${name}네 반 학생 $${total}$명이 $${d}$명씩 모둠을 이루면 몇 모둠이 되고, 몇 명이 남는지 바르게 짝 지은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${total} \\div ${d} = ${q} \\cdots ${r}$이므로 $${q}$모둠이 되고, $${r}$명이 남는다.`
        };
      } else {
        const items = [
          { mat: '색 테이프', prod: '리본' },
          { mat: '리본 끈', prod: '꽃장식' },
          { mat: '철사', prod: '고리' },
          { mat: '종이 띠', prod: '왕관' }
        ];
        const it = R.pick(items);
        const d = R.int(16, 29);
        const q = R.int(2, Math.floor(85 / d));
        const r = R.int(3, Math.min(d - 1, 98 - d * q));
        const total = d * q + r;
        const correct = `$${q}$개, $${r}\\text{ cm}$`;
        const wrongs = [
          `$${q + 1}$개, $${r}\\text{ cm}$`,
          `$${q - 1}$개, $${r}\\text{ cm}$`,
          `$${q}$개, $${r + 3 < d ? r + 3 : r - 1}\\text{ cm}$`,
          `$${q + 1}$개, $${Math.max(1, d - r)}\\text{ cm}$`,
          `$${q}$개, $${r + 1 < d ? r + 1 : r - 2}\\text{ cm}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `길이가 $${total}\\text{ cm}$인 ${it.mat}${H.josa(it.mat, '이가')} 있습니다. 이 ${it.mat}${H.josa(it.mat, '을를')} $${d}\\text{ cm}$씩 잘라 ${it.prod}${H.josa(it.prod, '을를')} 몇 개 만들 수 있는지, 남은 ${it.mat}${H.josa(it.mat, '은는')} 몇 $\\text{cm}$인지 바르게 짝 지은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${total} \\div ${d} = ${q} \\cdots ${r}$이므로 ${it.prod}${H.josa(it.prod, '은는')} $${q}$개를 만들 수 있고, 남은 ${it.mat}${H.josa(it.mat, '은는')} $${r}\\text{ cm}$이다.`
        };
      }
    }
  });

  // 묶음 15: 번호 33, 34 (3단계) - 계산이 잘못된 부분을 찾아 바르게 계산하기
  T.push({
    id: 'w40812',
    name: '잘못된 나눗셈을 바르게 계산하기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const d = R.int(14, 24);
      const q = R.int(3, Math.floor(88 / d));
      const r = R.int(2, Math.min(d - 1, 98 - d * q));
      const dividend = d * q + r;
      const wrongQ = q - 1;
      const wrongP = d * wrongQ;
      const wrongR = dividend - wrongP;

      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${wrongQ}$, 나머지: $${wrongR}$`,
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${r + 2 < d ? r + 2 : r - 1}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${wrongR}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '계산이 잘못된 부분을 찾아 바르게 계산했을 때의 몫과 나머지를 고르세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: {
            mode: 'wrongToRight',
            d,
            dividend: [Math.floor(dividend / 10), dividend % 10],
            wrongQ: ['', wrongQ],
            wrongRows: [
              { vals: [Math.floor(wrongP / 10), wrongP % 10], line: true },
              { vals: [Math.floor(wrongR / 10), wrongR % 10] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나머지가 나누는 수 $${d}$보다 작아야 하므로 몫을 $${q}$로 고치면 $${dividend} \\div ${d} = ${q} \\cdots ${r}$이다.`
      };
    }
  });

  // 묶음 16: 번호 35 (4단계) - 바르게 계산한 나눗셈 찾기
  T.push({
    id: 'w40813',
    name: '바르게 계산한 나눗셈 찾기',
    pages: [35],
    level: 4,
    gen(R) {
      const labels = ['가', '나', '다', '라', '마'];
      const ansIdx = R.int(0, 2);
      const ds = R.sample([12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24], 3);
      const items = [];
      let solText = '';

      for (let i = 0; i < 3; i++) {
        const d = ds[i];
        const q = R.int(3, Math.floor(82 / d));
        const r = R.int(2, Math.min(d - 2, 95 - d * q));
        const dividend = d * q + r;

        if (i === ansIdx) {
          const p = d * q;
          items.push({
            label: `${labels[i]}.`,
            d,
            dividend: [Math.floor(dividend / 10), dividend % 10],
            q: ['', q],
            rows: [
              { vals: [Math.floor(p / 10), p % 10], line: true },
              { vals: r >= 10 ? [Math.floor(r / 10), r % 10] : ['', r] }
            ]
          });
          solText = `${labels[i]}는 $${dividend} \\div ${d} = ${q} \\cdots ${r}$이고 나머지 $${r}$이 나누는 수 $${d}$보다 작으므로 바르게 계산했다.`;
        } else {
          const wQ = q - 1;
          const wP = d * wQ;
          const wR = dividend - wP;
          items.push({
            label: `${labels[i]}.`,
            d,
            dividend: [Math.floor(dividend / 10), dividend % 10],
            q: ['', wQ],
            rows: [
              { vals: [Math.floor(wP / 10), wP % 10], line: true },
              { vals: [Math.floor(wR / 10), wR % 10] }
            ]
          });
        }
      }

      return {
        question: '바르게 계산한 나눗셈을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: {
            mode: 'multi',
            layout: 'col',
            items
          }
        },
        choices: ['가', '나', '다', '가, 나', '나, 다'],
        answer: ansIdx + 1,
        solution: solText
      };
    }
  });

  // 묶음 17: 번호 36, 37 (2단계) - 어림한 나눗셈의 몫으로 적절한 것 고르기
  T.push({
    id: 'w40814',
    name: '나눗셈의 몫 어림하기',
    pages: [36, 37],
    level: 2,
    gen(R) {
      const dTen = R.int(2, 9) * 10;
      const d = R.pick([dTen - 2, dTen - 1, dTen + 1, dTen + 2]);
      const q = R.int(3, 8);
      const aTen = dTen * q;
      const dividend = R.pick([aTen - 2, aTen - 1, aTen + 1, aTen + 2]);
      const qAlt = q < 8 ? q + 1 : q - 1;
      const qMin = Math.min(q, qAlt);
      const qMax = Math.max(q, qAlt);

      return {
        question: '어림한 나눗셈의 몫으로 가장 적절한 것을 찾아 쓰세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'estimate',
            expr: `${dividend} ÷ ${d}`,
            lines: [`${qMin}       ${qMax}       ${qMin * 10}       ${qMax * 10}`]
          }
        },
        answer: q,
        solution: `$${dividend}$을 $${aTen}$으로, $${d}$를 $${dTen}$으로 어림하면 $${aTen} \\div ${dTen} = ${q}$이므로 어림한 몫으로 가장 적절한 것은 $${q}$이다.`
      };
    }
  });

  // 묶음 18, 19: 번호 38, 39, 40, 41, 42, 43 (2단계) - (세 자리 수)÷(두 자리 수) 세로셈 몫이 한 자리 수
  T.push({
    id: 'w40815',
    name: '몫이 한 자리 수인 (세 자리 수)÷(두 자리 수) 세로셈',
    pages: [38, 39, 40, 41, 42, 43],
    level: 2,
    gen(R) {
      const d = R.int(23, 89);
      if (d % 10 === 0) return this.gen(R);
      const minQ = Math.max(3, Math.ceil(110 / d));
      const q = R.int(minQ, 9);
      const r = R.int(5, d - 1);
      const dividend = d * q + r;
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${r + 5 < d ? r + 5 : r - 3}$`,
        `몫: $${q + 1}$, 나머지: $${Math.max(1, d - r)}$`,
        `몫: $${q - 1}$, 나머지: $${Math.max(1, r - 2)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: {
            mode: 'single',
            d,
            dividend,
            boxed: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 20, 21: 번호 44, 45, 46, 47 (2단계) - (세 자리 수)÷(두 자리 수) 가로셈 몫이 한 자리 수
  T.push({
    id: 'w40816',
    name: '몫이 한 자리 수인 (세 자리 수)÷(두 자리 수) 가로셈',
    pages: [44, 45, 46, 47],
    level: 2,
    gen(R) {
      const d = R.int(13, 89);
      if (d % 10 === 0) return this.gen(R);
      const minQ = Math.max(4, Math.ceil(105 / d));
      const q = R.int(minQ, 9);
      const r = R.int(1, d - 1);
      const dividend = d * q + r;
      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${r + 3 < d ? r + 3 : (r > 1 ? r - 1 : 2)}$`,
        `몫: $${q + 1}$, 나머지: $${Math.max(1, d - r)}$`,
        `몫: $${q - 1}$, 나머지: $${r + 2 < d ? r + 2 : 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하여 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'box',
            lines: [`${dividend} ÷ ${d}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // 묶음 22: 번호 48, 49 (4단계) - 가장 큰 수를 가장 작은 수로 나눈 몫과 나머지
  T.push({
    id: 'w40817',
    name: '가장 큰 수를 가장 작은 수로 나눈 몫과 나머지',
    pages: [48, 49],
    level: 4,
    gen(R) {
      const minN = R.int(4, 8) * 10;
      const q = R.int(5, 9);
      const r = R.int(5, minN - 5);
      const maxN = minN * q + r;

      const mid1 = R.int(minN + 12, minN + 35);
      const mid2 = R.int(mid1 + 50, maxN - 40);
      const nums = R.shuffle([minN, mid1, mid2, maxN]);

      const correct = `몫: $${q}$, 나머지: $${r}$`;
      const wrongs = [
        `몫: $${q + 1}$, 나머지: $${r}$`,
        `몫: $${q - 1}$, 나머지: $${r}$`,
        `몫: $${q}$, 나머지: $${r + 5 < minN ? r + 5 : r - 3}$`,
        `몫: $${Math.floor(maxN / mid1)}$, 나머지: $${maxN % mid1 || 1}$`,
        `몫: $${q + 1}$, 나머지: $${Math.max(1, minN - r)}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '가장 큰 수를 가장 작은 수로 나눈 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'box',
            cols: 4,
            lines: nums.map(String)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가장 큰 수는 $${maxN}$이고 가장 작은 수는 $${minN}$이므로 $${maxN} \\div ${minN} = ${q} \\cdots ${r}$이다.`
      };
    }
  });

  // 묶음 23: 번호 50, 51 (4단계) - 상자에 담아 팔기 문장제 (버림)
  T.push({
    id: 'w40818',
    name: '상자에 담아 팔 수 있는 상자 수 구하기',
    pages: [50, 51],
    level: 4,
    gen(R) {
      const fruits = ['사과', '딸기', '배', '복숭아', '귤', '토마토', '감'];
      const f = R.pick(fruits);
      const d = R.int(25, 65);
      const q = R.int(5, 9);
      const r = R.int(5, d - 1);
      const total = d * q + r;
      return {
        question: `${f} $${total}$개를 한 상자에 $${d}$개씩 담아서 팔려고 합니다. 몇 상자까지 팔 수 있는지 구하세요.`,
        answer: q,
        solution: `$${total} \\div ${d} = ${q} \\cdots ${r}$이므로 남은 $${r}$개는 한 상자를 채울 수 없어 $${q}$상자까지 팔 수 있다.`
      };
    }
  });

  // 묶음 24: 번호 52, 53 (4단계) - 세로셈 벌레먹은 셈(복면산)에서 ★ 구하기
  T.push({
    id: 'w40819',
    name: '(세 자리 수)÷(몇십) 세로셈에서 빈칸 숫자 구하기',
    pages: [52, 53],
    level: 4,
    gen(R) {
      const dTen = R.int(4, 9);
      const d = dTen * 10;
      const q = R.int(4, 9);
      const prod = d * q;
      const pH = Math.floor(prod / 100);
      const pT = Math.floor((prod % 100) / 10);

      if (pT === 0 || pT === 9) return this.gen(R);

      const rT = R.int(1, Math.min(dTen - 1, 9 - pT));
      const rO = R.int(1, 9);
      const star = pT + rT;
      const dividend = pH * 100 + star * 10 + rO;

      return {
        question: '(세 자리 수)$\\div$(두 자리 수)의 계산식입니다. ★에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawLongDivE120H',
          input: {
            d: [String(d)],
            dividend: [pH, '★', rO],
            q: ['□'],
            rows: [
              { vals: [pH, pT, '□'], line: true },
              { vals: [rT, '□'] }
            ],
            boxed: true
          }
        },
        answer: star,
        solution: `$${d} \\times ${q} = ${prod}$이고 십의 자리 계산에서 $\\text{★} - ${pT} = ${rT}$이므로 $\\text{★} = ${pT} + ${rT} = ${star}$이다.`
      };
    }
  });

  // 묶음 25: 번호 54, 55, 56, 57 (2단계) - 몫이 두 자리 수인 나누어떨어지는 (세 자리 수)÷(두 자리 수)
  T.push({
    id: 'w40820',
    name: '몫이 두 자리 수인 나누어떨어지는 (세 자리 수)÷(두 자리 수)',
    pages: [54, 55, 56, 57],
    level: 2,
    gen(R) {
      const d = R.int(18, 76);
      if (d % 10 === 0) return this.gen(R);
      const maxQ = Math.floor(980 / d);
      const q = R.int(12, Math.min(35, maxQ));
      if (q % 10 === 0) return this.gen(R);
      const dividend = d * q;
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: { mode: 'single', d, dividend }
        },
        answer: q,
        solution: `$${d} \\times ${q} = ${dividend}$이므로 $${dividend} \\div ${d} = ${q}$이다.`
      };
    }
  });

  // 묶음 26: 번호 58, 59 (3단계) - 몫이 두 자리 수인 나눗셈 계산하고 검산하기
  T.push({
    id: 'w40821',
    name: '몫이 두 자리 수인 나눗셈의 계산과 검산',
    pages: [58, 59],
    level: 3,
    gen(R) {
      const d = R.int(23, 58);
      if (d % 10 === 0) return this.gen(R);
      const maxQ = Math.floor(950 / d);
      const q = R.int(14, Math.min(28, maxQ));
      const r = R.int(5, d - 1);
      const dividend = d * q + r;

      const correct = `㉠ $${q}$, ㉡ $${r}$, ㉢ $${dividend}$`;
      const wrongs = [
        `㉠ $${q}$, ㉡ $${r + 2 < d ? r + 2 : r - 1}$, ㉢ $${dividend}$`,
        `㉠ $${q + 1}$, ㉡ $${r}$, ㉢ $${dividend}$`,
        `㉠ $${q - 1}$, ㉡ $${r}$, ㉢ $${dividend}$`,
        `㉠ $${r}$, ㉡ $${q}$, ㉢ $${dividend}$`,
        `㉠ $${q}$, ㉡ $${r}$, ㉢ $${d * q}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈을 계산하고 검산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE118H',
          input: {
            mode: 'single',
            d,
            dividend,
            boxed: false,
            check: `검산 : ${d} × [㉠] + [㉡] = [㉢]`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 검산식은 $${d} \\times ${q} + ${r} = ${dividend}$이다.`
      };
    }
  });

  return {
    unit: 'w408',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w408',e)}}
