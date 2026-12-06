// ---- w621
if(!CALLS['w621']){CALLS['w621']=1;try{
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


  // FIXFIG: drawDecLongDivE218H 입력 정규화 (steps: 몫 배열·행 vals·열 맞춤, wrongFix: wrongQ·vals) (검증 병렬 B)
  function FIXFIG(q) {
    const f = q.figure;
    if (!f || f.tool !== 'drawDecLongDivE218H') return q;
    const I = f.input;
    if (I.mode === 'wrongFix') {
      if (I.q !== undefined) { I.wrongQ = String(I.q); delete I.q; }
      I.rows = (I.rows || []).map(r => ({ vals: r.vals || [String(r.val)], line: !!r.line }));
      if (I.showRightDiv === undefined) I.showRightDiv = true;
      return q;
    }
    if (I.mode !== 'steps' || !I.rows || I.rows.some(r => r.vals)) return q;
    const D = String(I.dividend).replace('.', '').replace(/^0+/, '');
    const dInt = Number(String(I.d).replace('.', '').replace(/^0+/, ''));
    const n = D.length;
    const seq = [];
    let rem = 0, started = false;
    for (let i = 0; i < n; i++) {
      const cur = rem * 10 + Number(D[i]);
      if (!started && cur < dInt) { rem = cur; continue; }
      started = true;
      const qd = Math.floor(cur / dInt), prod = qd * dInt;
      rem = cur - prod;
      seq.push({ end: i, line: true, kind: 'prod' });
      seq.push({ end: i < n - 1 ? i + 1 : i, line: false, kind: 'next' });
    }
    // 마지막 단계의 다음 행(나머지)은 같은 열
    const rows = I.rows;
    if (seq.length !== rows.length) throw new Error('세로셈 행 수 불일치 ' + seq.length + ' ' + rows.length);
    I.rows = rows.map((r, k) => {
      const e = seq[k].end, v = String(r.val), vals = new Array(n).fill('');
      if (v[0] === '[') vals[e] = v; else for (let j = 0; j < v.length; j++) { const c = e - v.length + 1 + j; if (c >= 0) vals[c] = v[j]; }
      return { vals, line: !!r.line };
    });
    I.dividend = String(I.dividend).replace(/^0+(?=\.)/, '');
    I.q = [].concat(I.q);
    return q;
  }

  const T = [];

  // 묶음 1 (번호 1, 2) - 4단계
  T.push({
    id: 'w62101',
    name: '(소수 한 자리 수)÷(소수 한 자리 수) 문장제 (몫이 자연수)',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const items = [
          { name: '노끈', unit: 'm', piece: '도막' },
          { name: '리본', unit: 'm', piece: '도막' },
          { name: '철사', unit: 'm', piece: '도막' },
          { name: '색 테이프', unit: 'm', piece: '도막' },
          { name: '나무 막대', unit: 'm', piece: '도막' }
        ];
        const it = R.pick(items);
        let d10 = R.int(12, 48);
        if (d10 % 10 === 0) d10 += 3;
        const q = R.int(11, 29);
        const total10 = d10 * q;
        const dStr = (d10 / 10).toFixed(1);
        const totalStr = (total10 / 10).toFixed(1);
        return {
          question: `길이가 $${totalStr}\\text{ ${it.unit}}$인 ${it.name}${H.josa(it.name, '을를')} $${dStr}\\text{ ${it.unit}}$씩 자른다면, 모두 몇 ${it.piece}이 되는지 구하세요.`,
          answer: q,
          solution: `(${it.name}의 전체 길이)$\\div$(한 ${it.piece}의 길이)$=${totalStr}\\div${dStr}=${total10}\\div${d10}=${q}$(${it.piece})이다.`
        };
      } else {
        const plants = ['강낭콩 줄기', '해바라기', '옥수수', '대나무 순', '완두콩 줄기'];
        const pl = R.pick(plants);
        let d10 = R.int(12, 45);
        if (d10 % 10 === 0) d10 += 3;
        const q = R.int(12, 35);
        const total10 = d10 * q;
        const dStr = (d10 / 10).toFixed(1);
        const totalStr = (total10 / 10).toFixed(1);
        return {
          question: `어떤 ${pl}${H.josa(pl, '이가')} 하루에 $${dStr}\\text{ mm}$씩 자란다면, 이 식물이 $${totalStr}\\text{ mm}$ 자라는 데 며칠이 걸리는지 구하세요.`,
          answer: q,
          solution: `$${totalStr}\\div${dStr}=${total10}\\div${d10}=${q}$이므로 $${q}$일이 걸린다.`
        };
      }
    }
  });

  // 묶음 2 (번호 3) - 4단계
  T.push({
    id: 'w62102',
    name: '자연수의 나눗셈을 이용하여 필요한 주머니 수 구하기',
    pages: [3],
    level: 4,
    gen(R) {
      const grains = ['쌀', '보리', '콩', '팥', '밀가루', '설탕', '소금'];
      const gr = R.pick(grains);
      const d10 = R.int(2, 9);
      const q = R.int(12, 28);
      const a10 = d10 * q;
      const aStr = (a10 / 10).toFixed(1);
      const dStr = (d10 / 10).toFixed(1);

      const correct = `㉠ $${aStr}$, ㉡ $10$, ㉢ $${a10}$, ㉣ $${q}$$`;
      const wrongs = [
        `㉠ $${aStr}$, ㉡ $100$, ㉢ $${a10 * 10}$, ㉣ $${q}$$`,
        `㉠ $${aStr}$, ㉡ $10$, ㉢ $${aStr}$, ㉣ $${q}$$`,
        `㉠ $${a10}$, ㉡ $10$, ㉢ $${a10}$, ㉣ $${q}$$`,
        `㉠ $${aStr}$, ㉡ $10$, ㉢ $${a10}$, ㉣ $${(q / 10).toFixed(1)}$$`,
        `㉠ $${dStr}$, ㉡ $10$, ㉢ $${a10}$, ㉣ $${q}$$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${gr} $${aStr}\\text{ kg}$을 주머니 한 개에 $${dStr}\\text{ kg}$씩 나누어 담으려고 합니다. 필요한 주머니는 몇 개인지 자연수의 나눗셈을 이용하여 구할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `• 필요한 주머니의 수를 구하는 식: [㉠] ÷ ${dStr}`,
              `• 나누는 수와 나누어지는 수를 똑같이 [㉡]배 하면`,
              `  [㉢] ÷ ${d10} = [㉣]`,
              `• 필요한 주머니는 [㉣]개입니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}\\div${dStr}$에서 나누어지는 수와 나누는 수를 똑같이 $10$배 하면 $${a10}\\div${d10}=${q}$이므로 필요한 주머니는 $${q}$개이다.`
      };
    }
  });

  // 묶음 3 (번호 4) - 3단계
  T.push({
    id: 'w62103',
    name: '자연수의 나눗셈을 이용하여 (소수 두 자리 수)÷(소수 두 자리 수) 계산하기 (1)',
    pages: [4],
    level: 3,
    gen(R) {
      let b100 = R.int(12, 48);
      if (b100 % 10 === 0) b100 += 2;
      const q = R.int(2, 19);
      const a100 = b100 * q;
      const aStr = (a100 / 100).toFixed(2);
      const bStr = (b100 / 100).toFixed(2);

      const correct = `㉠ $100$, ㉡ $${a100}$, ㉢ $${b100}$, ㉣ $${q}$$`;
      const wrongs = [
        `㉠ $10$, ㉡ $${(a100 / 10).toFixed(1)}$, ㉢ $${(b100 / 10).toFixed(1)}$, ㉣ $${q}$$`,
        `㉠ $100$, ㉡ $${a100}$, ㉢ $${b100}$, ㉣ $${q * 10}$$`,
        `㉠ $100$, ㉡ $${(a100 / 10).toFixed(1)}$, ㉢ $${b100}$, ㉣ $${q}$$`,
        `㉠ $10$, ㉡ $${a100}$, ㉢ $${b100}$, ㉣ $${q}$$`,
        `㉠ $100$, ㉡ $${a100}$, ㉢ $${b100}$, ㉣ $${(q / 10).toFixed(1)}$$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `자연수의 나눗셈을 이용하여 $${aStr}\\div${bStr}$${H.josa(bStr, '을를')} 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'scaleFlow',
            a: aStr,
            b: bStr,
            scaleA: '[㉠]배',
            scaleB: '[㉠]배',
            natA: '[㉡]',
            natB: '[㉢]',
            natRes: '[㉣]',
            finalRes: '[㉣]'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나누어지는 수와 나누는 수를 각각 $100$배 하면 $${a100}\\div${b100}=${q}$이므로 $${aStr}\\div${bStr}=${q}$이다.`
      };
    }
  });

  // 묶음 4 (번호 5) - 4단계
  T.push({
    id: 'w62104',
    name: '자연수의 나눗셈을 이용하여 (소수 두 자리 수)÷(소수 두 자리 수) 계산하기 (2)',
    pages: [5],
    level: 4,
    gen(R) {
      let b100 = R.int(12, 89);
      if (b100 % 10 === 0) b100 += 3;
      const q = R.int(11, 35);
      const a100 = b100 * q;
      const aStr = (a100 / 100).toFixed(2);
      const bStr = (b100 / 100).toFixed(2);

      const ansIdx = R.int(0, 4);
      const trueItems = [
        `㉠: $100$`,
        `㉡: $${a100}$`,
        `㉢: $${q}$`,
        `㉣: $${b100}$`,
        `㉤: $${q}$`
      ];
      const falseItems = [
        `㉠: $10$`,
        `㉡: $${(a100 / 10).toFixed(1)}$`,
        `㉢: $${(q / 10).toFixed(1)}$`,
        `㉣: $${bStr}$`,
        `㉤: $${(q / 10).toFixed(1)}$`
      ];
      const correct = trueItems[ansIdx];
      const wrongs = falseItems.filter((_, i) => i !== ansIdx);
      wrongs.push(`㉢: $${q * 10}$`);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `자연수의 나눗셈을 이용하여 소수의 나눗셈을 계산하려고 합니다. 빈칸에 알맞은 수를 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'scaleFlow',
            a: aStr,
            b: bStr,
            scaleA: '[㉠]배',
            scaleB: '100배',
            natA: '[㉡]',
            natB: '[㉣]',
            natRes: '[㉢]',
            finalRes: '[㉤]'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}$과 $${bStr}$을 각각 $100$배 하면 $${a100}\\div${b100}=${q}$이므로 ㉠ $100$, ㉡ $${a100}$, ㉢ $${q}$, ㉣ $${b100}$, ㉤ $${q}$이다.`
      };
    }
  });

  // 묶음 5 (번호 6, 7) - 3단계
  T.push({
    id: 'w62105',
    name: '(소수 두 자리 수)÷(소수 두 자리 수) 연산 상자',
    pages: [6, 7],
    level: 3,
    gen(R) {
      let b100 = R.int(12, 79);
      if (b100 % 10 === 0) b100 += 3;
      const q = R.int(12, 45);
      const a100 = b100 * q;
      const aStr = (a100 / 100).toFixed(2);
      const bStr = (b100 / 100).toFixed(2);
      const useMachine = R.int(0, 1) === 0;
      const colors = ['주황', '초록', '파랑', '보라'];
      const col = R.pick(colors);

      const fig = useMachine
        ? {
            tool: 'drawDecFlowLineE215H',
            input: { mode: 'machine', start: aStr, op: `÷ ${bStr}`, out: '[□]', color: col }
          }
        : {
            tool: 'drawDecFlowE218H',
            input: { mode: 'wave', cells: [aStr, '÷', bStr, '=', '[□]'] }
          };

      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: fig,
        answer: q,
        solution: `$${aStr}\\div${bStr}=${a100}\\div${b100}=${q}$이다.`
      };
    }
  });

  // 묶음 6 (번호 8, 9) - 4단계
  T.push({
    id: 'w62106',
    name: '조건을 만족하는 소수의 나눗셈식 찾고 계산하기',
    pages: [8, 9],
    level: 4,
    gen(R) {
      let b100 = R.int(8, 49);
      if (b100 % 10 === 0) b100 += 3;
      const q = R.int(6, 35);
      const a100 = b100 * q;
      const aStr = (a100 / 100).toFixed(2);
      const bStr = (b100 / 100).toFixed(2);

      const correct = `㉠ $${aStr}$, ㉡ $${bStr}$, ㉢ $${q}$, ㉣ $100$$`;
      const wrongs = [
        `㉠ $${(a100 / 10).toFixed(1)}$, ㉡ $${(b100 / 10).toFixed(1)}$, ㉢ $${q}$, ㉣ $10$$`,
        `㉠ $${aStr}$, ㉡ $${bStr}$, ㉢ $${(q / 10).toFixed(1)}$, ㉣ $100$$`,
        `㉠ $${aStr}$, ㉡ $${bStr}$, ㉢ $${q * 100}$, ㉣ $100$$`,
        `㉠ $${a100}$, ㉡ $${b100}$, ㉢ $${q}$, ㉣ $100$$`,
        `㉠ $${aStr}$, ㉡ $${bStr}$, ㉢ $${q}$, ㉣ $10$$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `<조건>을 만족하는 소수의 나눗셈식을 찾아 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'twoStepBox',
            topLines: [
              `<조건>`,
              `• ${a100} ÷ ${b100}${H.josa(String(b100), '을를')} 이용하여 풀 수 있습니다.`,
              `• 두 수를 각각 100배 하면 ${a100} ÷ ${b100}`
            ],
            botLines: [
              `식: [㉠] ÷ [㉡] = [㉢]`,
              `이유: ${a100}${H.josa(String(a100), '과와')} ${b100}${H.josa(String(b100), '을를')} 각각`,
              `F(1,[㉣])배 하면 [㉠]과 [㉡]이 됩니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a100}$${H.josa(String(a100), '과와')} $${b100}$${H.josa(String(b100), '을를')} 각각 $\\frac{1}{100}$배 하면 $${aStr}$${H.josa(aStr, '과와')} $${bStr}$${H.josa(bStr, '이가')} 되므로 나눗셈식은 $${aStr}\\div${bStr}=${q}$이다.`
      };
    }
  });

  // 묶음 7 (번호 10) - 4단계
  T.push({
    id: 'w62107',
    name: '(소수 두 자리 수)÷(소수 두 자리 수) 세로셈 빈칸 채우기 (몫이 두 자리 자연수)',
    pages: [10],
    level: 4,
    gen(R) {
      let d = R.int(112, 249);
      if (d % 10 === 0) d += 3;
      const q2 = R.int(2, 9);
      const q = 10 + q2;
      const a = d * q;
      const prod2 = d * q2;
      const dStr = (d / 100).toFixed(2);
      const aStr = (a / 100).toFixed(2);

      const correct = `㉠ $${q}$, ㉡ $${prod2}$, ㉢ $${prod2}$$`;
      const wrongs = [
        `㉠ $${(q / 10).toFixed(1)}$, ㉡ $${prod2}$, ㉢ $${prod2}$$`,
        `㉠ $${q}$, ㉡ $${(prod2 / 100).toFixed(2)}$, ㉢ $${(prod2 / 100).toFixed(2)}$$`,
        `㉠ $${q}$, ㉡ $${d}$, ㉢ $${prod2}$$`,
        `㉠ $${q2}$, ㉡ $${prod2}$, ㉢ $${prod2}$$`,
        `㉠ $${q * 10}$, ㉡ $${prod2}$, ㉢ $${prod2}$$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecLongDivE218H',
          input: {
            mode: 'steps',
            d: dStr,
            dividend: aStr,
            shift: 2,
            q: '[㉠]',
            rows: [
              { val: String(d), line: true },
              { val: '[㉡]', box: true },
              { val: '[㉢]', box: true, line: true },
              { val: '0' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `소수점을 오른쪽으로 두 자리씩 옮기면 $${a}\\div${d}=${q}$이고, $${d}\\times${q2}=${prod2}$이므로 ㉠ $${q}$, ㉡ $${prod2}$, ㉢ $${prod2}$이다.`
      };
    }
  });

  // 묶음 8 (번호 11) - 3단계
  T.push({
    id: 'w62108',
    name: '(소수 두 자리 수)÷(소수 두 자리 수) 세로셈 빈칸 채우기 (몫이 한 자리 자연수)',
    pages: [11],
    level: 3,
    gen(R) {
      let d = R.int(12, 89);
      if (d % 10 === 0) d += 3;
      const q = R.int(2, 9);
      const a = d * q;
      const dStr = (d / 100).toFixed(2);
      const aStr = (a / 100).toFixed(2);

      const correct = `㉠ $${q}$, ㉡ $${a}$$`;
      const wrongs = [
        `㉠ $${(q / 10).toFixed(1)}$, ㉡ $${a}$$`,
        `㉠ $${q}$, ㉡ $${aStr}$$`,
        `㉠ $${q * 10}$, ㉡ $${a}$$`,
        `㉠ $${(q / 10).toFixed(1)}$, ㉡ $${aStr}$$`,
        `㉠ $${q + 1}$, ㉡ $${d * (q + 1)}$$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `세로셈을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecLongDivE218H',
          input: {
            mode: 'steps',
            d: dStr,
            dividend: aStr,
            shift: 2,
            q: '[㉠]',
            rows: [
              { val: '[㉡]', box: true, line: true },
              { val: '0' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나누는 수와 나누어지는 수의 소수점을 오른쪽으로 $2$자리씩 옮겨 계산하면 $${a}\\div${d}=${q}$이므로 ㉠ $${q}$, ㉡ $${a}$이다.`
      };
    }
  });

  // 묶음 9 (번호 12, 13) - 3단계
  T.push({
    id: 'w62109',
    name: '100배씩 하여 (소수 두 자리 수)÷(소수 한 자리 수) 계산하기',
    pages: [12, 13],
    level: 3,
    gen(R) {
      let b10 = R.int(12, 48);
      if (b10 % 10 === 0) b10 += 4;
      let q10 = R.int(12, 58);
      while ((b10 * q10) % 10 === 0) {
        q10 = R.int(12, 58);
      }
      const a100 = b10 * q10;
      const b100 = b10 * 10;
      const aStr = (a100 / 100).toFixed(2);
      const bStr = (b10 / 10).toFixed(1);
      const qStr = (q10 / 10).toFixed(1);

      const correct = `㉠ $100$, ㉡ $${a100}$, ㉢ $${qStr}$$`;
      const wrongs = [
        `㉠ $10$, ㉡ $${(a100 / 10).toFixed(1)}$, ㉢ $${qStr}$$`,
        `㉠ $100$, ㉡ $${a100}$, ㉢ $${q10}$$`,
        `㉠ $100$, ㉡ $${(a100 / 10).toFixed(1)}$, ㉢ $${qStr}$$`,
        `㉠ $10$, ㉡ $${a100}$, ㉢ $${q10}$$`,
        `㉠ $100$, ㉡ $${a100}$, ㉢ $${(q10 / 100).toFixed(2)}$$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `나눗셈을 계산하는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecBoxE218H',
          input: {
            mode: 'box',
            lines: [
              `${aStr} ÷ ${bStr}${H.josa(bStr, '은는')} ${aStr}${H.josa(aStr, '과와')} ${bStr}${H.josa(bStr, '을를')} 각각`,
              `[㉠]배씩 하여 계산하면`,
              `[㉡] ÷ ${b100} = [㉢]입니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}$과 $${bStr}$을 각각 $100$배씩 하면 $${a100}\\div${b100}=${qStr}$이다.`
      };
    }
  });

  // 묶음 10 (번호 14, 15) - 3단계
  T.push({
    id: 'w62110',
    name: '소수의 나눗셈 세로셈 빈칸 채우기 (몫이 소수 한 자리 수)',
    pages: [14, 15],
    level: 3,
    gen(R) {
      let d = R.int(18, 78);
      if (d % 10 === 0) d += 3;
      const q1 = R.int(1, 5);
      const q2 = R.int(2, 9);
      const q10 = q1 * 10 + q2;
      const a10 = d * q10;
      const prod1 = d * q1;
      const prod2 = d * q2;

      const scale = 1000;
      const dStr = (d / 100).toFixed(2);
      const aStr = scale === 100 ? (a10 / 100).toFixed(2) : (a10 / 1000).toFixed(3);
      const qStr = (q10 / 10).toFixed(1);

      const correct = `㉠ $${qStr}$, ㉡ $${prod1}$, ㉢ $${prod2}$, ㉣ $${prod2}$$`;
      const wrongs = [
        `㉠ $${q10}$, ㉡ $${prod1}$, ㉢ $${prod2}$, ㉣ $${prod2}$$`,
        `㉠ $${(q10 / 100).toFixed(2)}$, ㉡ $${prod1}$, ㉢ $${prod2}$, ㉣ $${prod2}$$`,
        `㉠ $${qStr}$, ㉡ $${prod2}$, ㉢ $${prod1}$, ㉣ $${prod1}$$`,
        `㉠ $${qStr}$, ㉡ $${prod1 * 10}$, ㉢ $${prod2}$, ㉣ $${prod2}$$`,
        `㉠ $${q1}.${q2 + 1}$, ㉡ $${prod1}$, ㉢ $${prod2}$, ㉣ $${prod2}$$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `세로셈을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecLongDivE218H',
          input: {
            mode: 'steps',
            d: dStr,
            dividend: aStr,
            shift: 2,
            q: '[㉠]',
            rows: [
              { val: '[㉡]', box: true, line: true },
              { val: '[㉢]', box: true },
              { val: '[㉣]', box: true, line: true },
              { val: '0' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나누는 수의 소수점을 오른쪽으로 $2$자리 옮기고 나누어지는 수의 소수점도 오른쪽으로 $2$자리 옮겨 계산하면 몫은 $${qStr}$이고, ㉡ $${prod1}$, ㉢ $${prod2}$, ㉣ $${prod2}$이다.`
      };
    }
  });

  // 묶음 11 (번호 16, 17) - 3단계
  T.push({
    id: 'w62111',
    name: '소수의 나눗셈 몫을 찾아 바르게 짝 짓기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      let d10 = R.int(13, 59);
      if (d10 % 10 === 0) d10 += 3;
      let qBase = R.int(12, 48);
      if (qBase % 10 === 0) qBase += 5;

      const d1Str = (d10 / 10).toFixed(1);
      let d2_10 = R.int(13, 59);
      while (d2_10 === d10 || d2_10 % 10 === 0) d2_10 = R.int(13, 59);
      const d2Str = (d2_10 / 10).toFixed(1);

      const mode = R.int(0, 1);
      let a1Str, a2Str, ans1, ans2;
      const vNat = String(qBase);
      const vDec1 = (qBase / 10).toFixed(1);
      const vDec2 = (qBase / 100).toFixed(2);

      if (mode === 0) {
        a1Str = ((d10 * qBase) / 10).toFixed(1);
        a2Str = ((d2_10 * qBase) / 100).toFixed(2);
        ans1 = vNat;
        ans2 = vDec1;
      } else {
        a1Str = ((d10 * qBase) / 100).toFixed(2);
        a2Str = ((d2_10 * qBase) / 10).toFixed(1);
        ans1 = vDec1;
        ans2 = vNat;
      }

      const correct = `(1) $${ans1}$, (2) $${ans2}$$`;
      const wrongs = [
        `(1) $${ans2}$, (2) $${ans1}$$`,
        `(1) $${vDec2}$, (2) $${ans2}$$`,
        `(1) $${ans1}$, (2) $${vDec2}$$`,
        `(1) $${vDec2}$, (2) $${vDec1}$$`,
        `(1) $${vNat}$, (2) $${vNat}$$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `나눗셈을 계산하여 (1)과 (2)의 몫을 차례로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecBoxE218H',
          input: {
            mode: 'box',
            lines: [
              `(1) ${a1Str} ÷ ${d1Str}`,
              `(2) ${a2Str} ÷ ${d2Str}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${a1Str}\\div${d1Str}=${ans1}$이고, (2) $${a2Str}\\div${d2Str}=${ans2}$이다.`
      };
    }
  });

  // 묶음 12 (번호 18, 19) - 4단계
  T.push({
    id: 'w62112',
    name: '(소수 두 자리 수)÷(소수 한 자리 수) 문장제 (몫이 소수 한 자리 수)',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      let d10 = R.int(12, 48);
      if (d10 % 10 === 0) d10 += 4;
      let q10 = R.int(12, 58);
      if (q10 % 10 === 0) q10 += 3;
      while ((d10 * q10) % 10 === 0) {
        q10 = R.int(12, 58);
        if (q10 % 10 === 0) q10 += 3;
      }
      const a100 = d10 * q10;
      const aStr = (a100 / 100).toFixed(2);
      const dStr = (d10 / 10).toFixed(1);
      const qVal = Number((q10 / 10).toFixed(1));

      if (mode === 0) {
        const logs = ['통나무', '쇠막대', '철근', '각목', '대나무'];
        const lg = R.pick(logs);
        return {
          question: `굵기가 일정한 ${lg} $${dStr}\\text{ m}$의 무게는 $${aStr}\\text{ kg}$입니다. 이 ${lg} $1\\text{ m}$의 무게는 몇 $\\text{kg}$인지 구하세요.`,
          answer: qVal,
          solution: `(${lg} $1\\text{ m}$의 무게)$=${aStr}\\div${dStr}=${qVal}(\\text{kg})$이다.`
        };
      } else {
        const names = [
          ['동진이', '미선이'],
          ['서준이', '지우'],
          ['민준이', '서연이'],
          ['도윤이', '하은이'],
          ['시우', '지민이']
        ];
        const [n1, n2] = R.pick(names);
        let d2_10 = R.int(220, 380);
        if (d2_10 % 10 === 0) d2_10 += 4;
        let q2_10 = R.int(12, 24);
        if (q2_10 % 10 === 0) q2_10 += 2;
        while ((d2_10 * q2_10) % 10 === 0) q2_10 += 1;
        const a2_100 = d2_10 * q2_10;
        const a2Str = (a2_100 / 100).toFixed(2);
        const d2Str = (d2_10 / 10).toFixed(1);
        const q2Val = Number((q2_10 / 10).toFixed(1));
        return {
          question: `${n1}의 몸무게는 $${a2Str}\\text{ kg}$이고, ${n2}의 몸무게는 $${d2Str}\\text{ kg}$입니다. ${n1}의 몸무게는 ${n2}의 몸무게의 몇 배인지 구하세요.`,
          answer: q2Val,
          solution: `$${a2Str}\\div${d2Str}=${q2Val}$이므로 ${n1}의 몸무게는 ${n2}의 몸무게의 $${q2Val}$배이다.`
        };
      }
    }
  });

  // 묶음 13 (번호 20, 21) - 3단계
  T.push({
    id: 'w62113',
    name: '소수점을 잘못 찍은 세로셈을 바르게 계산하기 (몫이 소수)',
    pages: [20, 21],
    level: 3,
    gen(R) {
      let d = R.int(24, 148);
      if (d % 10 === 0) d += 3;
      const q1 = R.int(1, 5);
      const q2 = R.int(2, 8);
      const q10 = q1 * 10 + q2;
      const a10 = d * q10;
      const prod1 = d * q1;
      const rem1 = a10 - prod1 * 10;
      const prod2 = d * q2;

      const dStr = (d / 100).toFixed(2);
      const aStr = (a10 / 1000).toFixed(3);
      const wrongQ = (q10 / 100).toFixed(2);
      const rightQ = Number((q10 / 10).toFixed(1));

      return {
        question: `잘못 계산한 세로셈입니다. 바르게 계산하여 몫을 구하세요.`,
        figure: {
          tool: 'drawDecLongDivE218H',
          input: {
            mode: 'wrongFix',
            d: dStr,
            dividend: aStr,
            q: wrongQ,
            rows: [
              { val: String(prod1), line: true },
              { val: String(rem1) },
              { val: String(prod2), line: true },
              { val: '0' }
            ]
          }
        },
        answer: rightQ,
        solution: `나누는 수와 나누어지는 수의 소수점을 오른쪽으로 $2$자리씩 옮겨서 계산하면 바른 몫은 $${rightQ}$이다.`
      };
    }
  });

  // 묶음 14 (번호 22) - 4단계
  T.push({
    id: 'w62114',
    name: '소수의 나눗셈에서 몫이 다른 하나 찾기',
    pages: [22],
    level: 4,
    gen(R) {
      let qSame10 = R.int(12, 38);
      if (qSame10 % 10 === 0) qSame10 += 3;
      let qDiff10;
      do { qDiff10 = qSame10 + R.pick([-2, -1, 1, 2]); } while (qDiff10 % 10 === 0);

      const dList = R.sample([14, 16, 18, 22, 24, 26, 28, 32, 34, 36, 38, 42, 44, 46, 48], 5);
      const oddIdx = R.int(0, 4);
      const choices = dList.map((d10, idx) => {
        const q10 = idx === oddIdx ? qDiff10 : qSame10;
        const a100 = d10 * q10;
        const aStr = (a100 / 100).toFixed(2);
        const dStr = (d10 / 10).toFixed(1);
        return `$${aStr}\\div${dStr}$`;
      });

      const qSameStr = (qSame10 / 10).toFixed(1);
      const qDiffStr = (qDiff10 / 10).toFixed(1);

      return {
        question: `다음 중 나눗셈의 몫이 다른 하나를 고르세요.`,
        choices: choices,
        answer: oddIdx + 1,
        solution: `${oddIdx + 1}번의 몫은 $${qDiffStr}$이고, 나머지 나눗셈의 몫은 모두 $${qSameStr}$이다.`
      };
    }
  });

  // 묶음 15 (번호 23, 24) - 4단계
  T.push({
    id: 'w62115',
    name: '나누는 수나 나누어지는 수가 10배, 100배 될 때의 몫 구하기',
    pages: [23, 24],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const d = R.int(2, 9);
        const q = R.int(4, 19);
        const a = d * q;
        const q1 = q;
        const q2 = q * 10;
        const q3 = q * 100;
        const correct = `㉠ $${q1}$, ㉡ $${q2}$, ㉢ $${q3}$$`;
        const wrongs = [
          `㉠ $${q1}$, ㉡ $${(q / 10).toFixed(1)}$, ㉢ $${(q / 100).toFixed(2)}$$`,
          `㉠ $${q1}$, ㉡ $${q1}$, ㉢ $${q1}$$`,
          `㉠ $${q2}$, ㉡ $${q3}$, ㉢ $${q3 * 10}$$`,
          `㉠ $${q1}$, ㉡ $${q2}$, ㉢ $${q2}$$`,
          `㉠ $${q1}$, ㉡ $${q3}$, ㉢ $${q2}$$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `나눗셈의 규칙을 이용하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDecBoxE218H',
            input: {
              mode: 'box',
              lines: [
                `${a} ÷ ${d} = [㉠]`,
                `${a} ÷ 0.${d} = [㉡]`,
                `${a} ÷ 0.0${d} = [㉢]`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `나누어지는 수가 같을 때 나누는 수가 $\\frac{1}{10}$배, $\\frac{1}{100}$배가 되면 몫은 $10$배, $100$배가 되므로 ㉠ $${q1}$, ㉡ $${q2}$, ㉢ $${q3}$이다.`
        };
      } else {
        const d = R.int(2, 9);
        let q10 = R.int(123, 689);
        if (q10 % 10 === 0) q10 += 4;
        const a1000 = d * q10;
        const a1Str = (a1000 / 1000).toFixed(3);
        const a2Str = (a1000 / 100).toFixed(2);
        const a3Str = String(a1000);
        const q1Str = (q10 / 10).toFixed(1);
        const q2Str = String(q10);
        const q3Str = String(q10 * 100);
        const correct = `㉠ $${q1Str}$, ㉡ $${q2Str}$, ㉢ $${q3Str}$$`;
        const wrongs = [
          `㉠ $${q1Str}$, ㉡ $${q2Str}$, ㉢ $${q10 * 10}$$`,
          `㉠ $${(q10 / 100).toFixed(2)}$, ㉡ $${q1Str}$, ㉢ $${q2Str}$$`,
          `㉠ $${q2Str}$, ㉡ $${q10 * 10}$, ㉢ $${q3Str}$$`,
          `㉠ $${q1Str}$, ㉡ $${q1Str}$, ㉢ $${q2Str}$$`,
          `㉠ $${q1Str}$, ㉡ $${q3Str}$, ㉢ $${q2Str}$$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `나눗셈의 규칙을 이용하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDecBoxE218H',
            input: {
              mode: 'box',
              lines: [
                `${a1Str} ÷ 0.0${d} = [㉠]`,
                `${a2Str} ÷ 0.0${d} = [㉡]`,
                `${a3Str} ÷ 0.0${d} = [㉢]`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `나누는 수가 같을 때 나누어지는 수가 $10$배, $1000$배가 되면 몫도 $10$배, $1000$배가 되므로 ㉠ $${q1Str}$, ㉡ $${q2Str}$, ㉢ $${q3Str}$이다.`
        };
      }
    }
  });

  // 묶음 16, 17 (번호 25, 26, 27, 28, 29) - 2단계
  T.push({
    id: 'w62116',
    name: '(자연수)÷(소수 한 자리 수) 세로셈',
    pages: [25, 26, 27, 28, 29],
    level: 2,
    gen(R) {
      const pairs = [
        [2, 5],
        [4, 5],
        [5, 2],
        [5, 4],
        [5, 6],
        [5, 8],
        [6, 5],
        [8, 5]
      ];
      const [f1, f2] = R.pick(pairs);
      const m1 = R.int(2, 17);
      const m2 = R.int(3, 19);
      const d10 = f1 * m1;
      if (d10 % 10 === 0) return this.gen(R);
      const q = f2 * m2;
      const a = (d10 * q) / 10;
      const dStr = (d10 / 10).toFixed(1);

      return {
        question: `다음 나눗셈을 계산하여 몫을 구하세요.`,
        figure: {
          tool: 'drawDecLongDivE218H',
          input: { mode: 'simple', d: dStr, dividend: String(a), boxed: true }
        },
        answer: q,
        solution: `$${a}\\div${dStr}=${a * 10}\\div${d10}=${q}$이다.`
      };
    }
  });

  // 묶음 18 (번호 30, 31) - 2단계
  T.push({
    id: 'w62117',
    name: '(자연수)÷(소수 두 자리 수) 호 화살표 연산 (2단계)',
    pages: [30, 31],
    level: 2,
    gen(R) {
      const dChoices = [125, 175, 225, 275, 325, 375, 118, 236, 148, 124, 155, 245, 115, 135, 165, 185, 215];
      const d100 = R.pick(dChoices);
      const g = H.gcd(d100, 100);
      const step = 100 / g;
      const k = R.int(1, 3);
      const q = step * k;
      const a = (d100 * q) / 100;
      const dStr = (d100 / 100).toFixed(2);
      const colors = ['보라', '초록', '주황', '파랑'];

      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecFlowE218H',
          input: { mode: 'arc', nodes: [String(a), '[□]'], ops: [`÷ ${dStr}`], color: R.pick(colors) }
        },
        answer: q,
        solution: `$${a}\\div${dStr}=${a * 100}\\div${d100}=${q}$이다.`
      };
    }
  });

  // 묶음 19 (번호 32, 33) - 3단계
  T.push({
    id: 'w62118',
    name: '소수의 나눗셈 몫의 크기 비교하기',
    pages: [32, 33],
    level: 3,
    gen(R) {
      let d1_100 = R.pick([56, 64, 72, 84, 112, 128, 144, 168, 224, 256]);
      const q1 = R.int(18, 42);
      const a1_100 = d1_100 * q1;
      const a1Str = (a1_100 / 100).toFixed(2);
      const d1Str = (d1_100 / 100).toFixed(2);

      const d2_100 = R.pick([125, 175, 225, 275, 325, 375]);
      const g = H.gcd(d2_100, 100);
      const step = 100 / g;
      const k = R.int(4, 10);
      const q2 = step * k;
      const a2 = (d2_100 * q2) / 100;
      const d2Str = (d2_100 / 100).toFixed(2);

      const L = `${a1Str}\\div${d1Str}`;
      const R_expr = `${a2}\\div${d2Str}`;
      const sym = q1 > q2 ? '>' : q1 < q2 ? '<' : '=';
      const w1 = q1 > q2 ? '<' : '>';
      const w2 = q1 === q2 ? '>' : '=';

      const correct = `$${L} ${sym} ${R_expr}$`;
      const wrongs = [
        `$${L} ${w1} ${R_expr}$`,
        `$${L} ${w2} ${R_expr}$`,
        `$${L} ${sym === '>' ? '<' : '>'} ${q2}$`,
        `$${q1} ${w1} ${R_expr}$`,
        `$${q1} ${w2} ${q2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `두 나눗셈의 계산 결과를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawDecDivBoxE199H',
          input: {
            mode: 'compare',
            left: `${a1Str} ÷ ${d1Str}`,
            right: `${a2} ÷ ${d2Str}`,
            circleLabel: '○'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1Str}\\div${d1Str}=${q1}$이고, $${a2}\\div${d2Str}=${q2}$이므로 $${q1} ${sym} ${q2}$이다.`
      };
    }
  });

  // 묶음 20 (번호 34, 35) - 3단계
  T.push({
    id: 'w62119',
    name: '주어진 나눗셈식을 이용하여 소수점의 위치가 다른 나눗셈의 몫 구하기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      let d10 = R.int(115, 295);
      if (d10 % 10 === 0) d10 += 4;
      const q = R.int(11, 24);
      const a10 = d10 * q;

      const aBase = (a10 / 10).toFixed(1);
      const dBase = (d10 / 10).toFixed(1);

      const q10 = String(q * 10);
      const qDec = (q / 100).toFixed(2);
      const q1 = (q / 10).toFixed(1);

      const e1 = `${a10} ÷ ${dBase}`;
      const e2 = `${aBase} ÷ ${(d10 / 100).toFixed(2)}`;
      const e3 = `${(a10 / 1000).toFixed(3)} ÷ ${dBase}`;

      const mode = R.int(0, 1);
      if (mode === 0) {
        const correct = `(1) $${q10}$, (2) $${q10}$, (3) $${qDec}$$`;
        const wrongs = [
          `(1) $${q10}$, (2) $${qDec}$, (3) $${q10}$$`,
          `(1) $${qDec}$, (2) $${q10}$, (3) $${qDec}$$`,
          `(1) $${q10}$, (2) $${q1}$, (3) $${qDec}$$`,
          `(1) $${q1}$, (2) $${q10}$, (3) $${q1}$$`,
          `(1) $${qDec}$, (2) $${qDec}$, (3) $${q10}$$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$${aBase}\\div${dBase}=${q}$입니다. 이를 이용하여 (1), (2), (3)의 몫을 차례로 바르게 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDecBoxE218H',
            input: {
              mode: 'box',
              lines: [
                `(1) ${e1}`,
                `(2) ${e2}`,
                `(3) ${e3}`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `(1) 나누어지는 수가 $10$배이므로 몫은 $${q10}$이다. (2) 나누는 수가 $\\frac{1}{10}$배이므로 몫은 $${q10}$이다. (3) 나누어지는 수가 $\\frac{1}{100}$배이므로 몫은 $${qDec}$이다.`
        };
      } else {
        const correct = `(1) $${qDec}$, (2) $${q10}$, (3) $${q10}$$`;
        const wrongs = [
          `(1) $${q10}$, (2) $${q10}$, (3) $${qDec}$$`,
          `(1) $${qDec}$, (2) $${qDec}$, (3) $${q10}$$`,
          `(1) $${q1}$, (2) $${q10}$, (3) $${q10}$$`,
          `(1) $${qDec}$, (2) $${q10}$, (3) $${q1}$$`,
          `(1) $${q10}$, (2) $${qDec}$, (3) $${q10}$$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$${aBase}\\div${dBase}=${q}$입니다. 이를 이용하여 (1), (2), (3)의 몫을 차례로 바르게 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDecBoxE218H',
            input: {
              mode: 'box',
              lines: [
                `(1) ${e3}`,
                `(2) ${e2}`,
                `(3) ${e1}`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `(1) 나누어지는 수가 $\\frac{1}{100}$배이므로 몫은 $${qDec}$이다. (2) 나누는 수가 $\\frac{1}{10}$배이므로 몫은 $${q10}$이다. (3) 나누어지는 수가 $10$배이므로 몫은 $${q10}$이다.`
        };
      }
    }
  });

  // 묶음 21 (번호 36, 37) - 4단계
  T.push({
    id: 'w62120',
    name: '두 나눗셈의 몫의 합 또는 차 구하기',
    pages: [36, 37],
    level: 4,
    gen(R) {
      const d1_100 = R.pick([125, 175, 225, 275, 325, 375]);
      const g1 = H.gcd(d1_100, 100);
      const step1 = 100 / g1;
      const q1 = step1 * R.int(3, 7);
      const a1 = (d1_100 * q1) / 100;
      const d1Str = (d1_100 / 100).toFixed(2);

      const mode = R.int(0, 1);
      if (mode === 0) {
        let m = R.int(12, 34);
        if (m % 2 === 0 || m % 5 === 0) m += 1;
        const d2_10 = m * 2;
        const q2 = 5 * R.int(1, 4);
        const a2 = (d2_10 * q2) / 10;
        const d2Str = (d2_10 / 10).toFixed(1);
        const ans = q1 + q2;

        return {
          question: `다음 두 나눗셈의 몫의 합을 구하세요.`,
          figure: {
            tool: 'drawDecBoxE218H',
            input: {
              mode: 'box',
              cols: 2,
              lines: [`${a1} ÷ ${d1Str}`, `${a2} ÷ ${d2Str}`]
            }
          },
          answer: ans,
          solution: `$${a1}\\div${d1Str}=${q1}$이고, $${a2}\\div${d2Str}=${q2}$이므로 두 몫의 합은 $${q1}+${q2}=${ans}$이다.`
        };
      } else {
        const d2_100 = R.pick([108, 116, 124, 132, 144, 156, 216]);
        const g2 = H.gcd(d2_100, 100);
        const step2 = 100 / g2;
        const q2 = step2 * 1;
        const a2 = (d2_100 * q2) / 100;
        const d2Str = (d2_100 / 100).toFixed(2);
        const diff = Math.abs(q1 - q2);
        if (diff === 0) return this.gen(R);

        return {
          question: `다음 두 나눗셈의 몫의 차는 얼마인지 구하세요.`,
          figure: {
            tool: 'drawDecBoxE218H',
            input: {
              mode: 'box',
              cols: 2,
              lines: [`${a1} ÷ ${d1Str}`, `${a2} ÷ ${d2Str}`]
            }
          },
          answer: diff,
          solution: `$${a1}\\div${d1Str}=${q1}$이고, $${a2}\\div${d2Str}=${q2}$이므로 두 몫의 차는 $${Math.max(q1, q2)}-${Math.min(q1, q2)}=${diff}$이다.`
        };
      }
    }
  });

  // 묶음 22 (번호 38, 39) - 3단계
  T.push({
    id: 'w62121',
    name: '소수점을 잘못 옮긴 (자연수)÷(소수) 세로셈을 바르게 계산하기',
    pages: [38, 39],
    level: 3,
    gen(R) {
      let d10, q;
      while (true) {
        d10 = R.int(12, 98);
        q = R.int(12, 59);
        if (d10 % 10 === 0 || q % 10 === 0) continue;
        if ((d10 * q) % 10 === 0 && (d10 * q) / 10 < 600) break;
      }
      const a = (d10 * q) / 10;
      const q1 = Math.floor(q / 10);
      const q2 = q % 10;
      const prod1 = d10 * q1;
      const rem1 = a * 10 - prod1 * 10;
      const prod2 = d10 * q2;

      const dStr = (d10 / 10).toFixed(1);
      const wrongQ = (q / 10).toFixed(1);

      return {
        question: `잘못 계산한 세로셈입니다. 바르게 계산하여 몫을 구하세요.`,
        figure: {
          tool: 'drawDecLongDivE218H',
          input: {
            mode: 'wrongFix',
            d: dStr,
            dividend: String(a),
            q: wrongQ,
            rows: [
              { val: String(prod1), line: true },
              { val: String(rem1) },
              { val: String(prod2), line: true },
              { val: '0' }
            ]
          }
        },
        answer: q,
        solution: `나누는 수와 나누어지는 수의 소수점을 똑같이 오른쪽으로 한 자리씩 옮겨 $${a * 10}\\div${d10}$으로 계산하면 바른 몫은 $${q}$이다.`
      };
    }
  });

  // 묶음 23, 24 (번호 40, 41) - 3단계
  T.push({
    id: 'w62122',
    name: '나누어지는 수와 나누는 수를 10배 하여 (자연수)÷(소수 한 자리 수) 계산하기',
    pages: [40, 41],
    level: 3,
    gen(R) {
      let m = R.int(11, 39);
      if (m % 2 === 0 || m % 5 === 0) m += 1;
      const pair = R.pick([
        [2, 5],
        [5, 2],
        [4, 5],
        [5, 4],
        [5, 6],
        [5, 8],
        [6, 5],
        [8, 5]
      ]);
      const d10 = m * pair[0];
      const q = pair[1];
      const a = (d10 * q) / 10;
      const dStr = (d10 / 10).toFixed(1);

      const correct = `㉠ $10$, ㉡ $${q}$, ㉢ $${q}$, ㉣ $10$$`;
      const wrongs = [
        `㉠ $100$, ㉡ $${q}$, ㉢ $${q}$, ㉣ $100$$`,
        `㉠ $10$, ㉡ $${q * 10}$, ㉢ $${q}$, ㉣ $10$$`,
        `㉠ $10$, ㉡ $${(q / 10).toFixed(1)}$, ㉢ $${q}$, ㉣ $10$$`,
        `㉠ $10$, ㉡ $${q}$, ㉢ $${q * 10}$, ㉣ $10$$`,
        `㉠ $100$, ㉡ $${q}$, ㉢ $${q * 10}$, ㉣ $10$$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `나눗셈의 성질을 이용하여 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecBoxE218H',
          input: {
            mode: 'scalePair',
            topScale: '[㉠]배',
            botScale: '[㉣]배',
            left: `${a} ÷ ${dStr} = [㉡]`,
            right: `${a * 10} ÷ ${d10} = [㉢]`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나누어지는 수와 나누는 수를 각각 $10$배 해도 몫은 같으므로 $${a}\\div${dStr}=${a * 10}\\div${d10}=${q}$이다.`
      };
    }
  });

  // 묶음 25 (번호 42, 43) - 3단계
  T.push({
    id: 'w62123',
    name: '자연수의 나눗셈으로 바꾸어 (자연수)÷(소수 두 자리 수) 계산하기',
    pages: [42, 43],
    level: 3,
    gen(R) {
      const d100 = R.pick([125, 175, 225, 275, 325, 375, 425, 475, 525, 575, 625, 675, 725, 775, 825, 875]);
      const g = H.gcd(d100, 100);
      const step = 100 / g;
      const k = R.int(1, 3);
      const q = step * k;
      const a = (d100 * q) / 100;
      const a100 = a * 100;
      const dStr = (d100 / 100).toFixed(2);

      const correct = `㉠ $${a100}$, ㉡ $${q}$$`;
      const wrongs = [
        `㉠ $${a * 10}$, ㉡ $${q}$$`,
        `㉠ $${a100}$, ㉡ $${q * 10}$$`,
        `㉠ $${a100}$, ㉡ $${(q / 10).toFixed(1)}$$`,
        `㉠ $${a}$, ㉡ $${q}$$`,
        `㉠ $${a * 10}$, ㉡ $${(q / 10).toFixed(1)}$$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `자연수의 나눗셈으로 바꾸어 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecBoxE218H',
          input: {
            mode: 'box',
            lines: [`${a} ÷ ${dStr} = [㉠] ÷ ${d100} = [㉡]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나누어지는 수와 나누는 수를 각각 $100$배 하면 $${a}\\div${dStr}=${a100}\\div${d100}=${q}$이다.`
      };
    }
  });

  // 묶음 26 (번호 44, 45, 46) - 1단계
  T.push({
    id: 'w62124',
    name: '(자연수)÷(소수 두 자리 수) 세로셈 (1단계)',
    pages: [44, 45, 46],
    level: 1,
    gen(R) {
      const dChoices = [125, 175, 225, 275, 325, 375, 425, 156, 312, 628, 314, 148, 224, 112, 136, 272];
      const d100 = R.pick(dChoices);
      const g = H.gcd(d100, 100);
      const step = 100 / g;
      const k = R.int(1, 3);
      const q = step * k;
      const a = (d100 * q) / 100;
      const dStr = (d100 / 100).toFixed(2);

      return {
        question: `다음 나눗셈을 계산하여 몫을 구하세요.`,
        figure: {
          tool: 'drawDecLongDivE218H',
          input: { mode: 'simple', d: dStr, dividend: String(a), boxed: true }
        },
        answer: q,
        solution: `$${a}\\div${dStr}=${a * 100}\\div${d100}=${q}$이다.`
      };
    }
  });

  // 묶음 27, 28 (번호 47, 48, 49) - 1단계
  T.push({
    id: 'w62125',
    name: '소수의 나눗셈 호 화살표 연산 (1단계)',
    pages: [47, 48, 49],
    level: 1,
    gen(R) {
      const mode = 1; // 0 은 w62117 과 같은 꼴이라 뺌(검증 병렬 B)
      const colors = ['보라', '초록', '주황', '파랑'];
      if (mode === 0) {
        const dChoices = [125, 175, 225, 275, 325, 375, 118, 236, 148, 124, 155, 245];
        const d100 = R.pick(dChoices);
        const g = H.gcd(d100, 100);
        const step = 100 / g;
        const q = step * R.int(1, 2);
        const a = (d100 * q) / 100;
        const dStr = (d100 / 100).toFixed(2);

        return {
          question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
          figure: {
            tool: 'drawDecFlowE218H',
            input: { mode: 'arc', nodes: [String(a), '[□]'], ops: [`÷ ${dStr}`], color: R.pick(colors) }
          },
          answer: q,
          solution: `$${a}\\div${dStr}=${a * 100}\\div${d100}=${q}$이다.`
        };
      } else {
        let d10 = R.int(12, 48);
        if (d10 % 10 === 0) d10 += 5;
        let q = R.int(11, 35);
        while ((d10 * q) % 10 === 0) q += 1;
        const a10 = d10 * q;
        const aStr = (a10 / 10).toFixed(1);
        const dStr = (d10 / 10).toFixed(1);

        return {
          question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
          figure: {
            tool: 'drawDecFlowE218H',
            input: { mode: 'arc', nodes: [aStr, '[□]'], ops: [`÷ ${dStr}`], color: R.pick(colors) }
          },
          answer: q,
          solution: `$${aStr}\\div${dStr}=${a10}\\div${d10}=${q}$이다.`
        };
      }
    }
  });

  // 묶음 29 (번호 50, 51) - 4단계
  T.push({
    id: 'w62126',
    name: '어림하여 몫이 기준 수보다 크거나 작은 나눗셈 고르기',
    pages: [50, 51],
    level: 4,
    gen(R) {
      const k = R.int(4, 9);
      const isGreater = R.int(0, 1) === 0;
      const dPool = R.sample([15, 24, 25, 32, 35, 36, 45, 48, 55, 64, 75], 5);

      const qTarget = isGreater ? k + R.pick([1, 2, 3]) : k - R.pick([1, 2]);
      const otherQs = isGreater
        ? [k, k, k - 1, k - 2]
        : [k, k, k + 1, k + 2];

      const ansIdx = R.int(0, 4);
      let oPtr = 0;
      const choices = dPool.map((d10, idx) => {
        const q = idx === ansIdx ? qTarget : otherQs[oPtr++];
        const aVal = (d10 * q) / 10;
        const aStr = Number.isInteger(aVal) ? String(aVal) : aVal.toFixed(1);
        const dStr = (d10 / 10).toFixed(1);
        return `$${aStr}\\div${dStr}$`;
      });

      const condWord = isGreater ? '큰' : '작은';
      return {
        question: `어림하여 몫이 $${k}$보다 ${condWord} 나눗셈을 고르세요.`,
        choices: choices,
        answer: ansIdx + 1,
        solution: `${ansIdx + 1}번의 몫은 $${qTarget}$이므로 $${k}$보다 ${isGreater ? '크다' : '작다'}.`
      };
    }
  });

  // 묶음 30 (번호 52, 53) - 1단계
  T.push({
    id: 'w62127',
    name: '자연수를 소수로 나눈 몫을 표의 빈칸에 쓰기',
    pages: [52, 53],
    level: 1,
    gen(R) {
      const dChoices = [125, 175, 225, 275, 325, 375, 115, 135, 145, 165, 185, 215, 235, 245, 124, 148];
      const d100 = R.pick(dChoices);
      const g = H.gcd(d100, 100);
      const step = 100 / g;
      const k = R.int(1, 2);
      const q = step * k;
      const a = (d100 * q) / 100;
      const dStr = (d100 / 100).toFixed(2);
      const colors = ['보라', '초록', '주황', '파랑'];

      return {
        question: `왼쪽 수를 오른쪽 수로 나눈 몫을 구하세요.`,
        figure: {
          tool: 'drawDecBoxE218H',
          input: {
            mode: 'pairBoxes',
            vals: [String(a), dStr],
            color: R.pick(colors)
          }
        },
        answer: q,
        solution: `$${a}\\div${dStr}=${a * 100}\\div${d100}=${q}$이다.`
      };
    }
  });

  return {
    unit: 'w621',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXFIG(FIXQ(H.norm(t.gen(H.rng(seed)))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w621',e)}}
