// ---- w510
if(!CALLS['w510']){CALLS['w510']=1;try{
REGISTER((function (H) {
const fixEq = (x) => x.replace(/(\[[^\]]+\]|\d+)\/(\[[^\]]+\]|\d+)/g, (m, a, b) => (a[0] === '[' || b[0] === '[') ? `F(${a}, ${b})` : m);
  const T = [];
  const COLORS = ['분홍', '초록', '파랑', '주황', '보라'];

  // 묶음 1 (번호 1, 2, 3) - 3단계
  T.push({
    id: 'w51001',
    name: '그림을 보고 크기가 같은 분수 찾기',
    pages: [1, 2, 3],
    level: 3,
    gen(R) {
      const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]];
      const [n, d] = R.pick(bases);
      const color = R.pick(COLORS);
      const mode = R.int(1, 3);
      let items, ansN, ansD, qText, solText;

      if (mode === 1) {
        const k2 = 2, k3 = R.pick([3, 4]);
        ansN = n * k3; ansD = d * k3;
        items = [
          { rows: d, cols: 1, shadedRows: n, color },
          { rows: d, cols: k2, shadedRows: n, color },
          { rows: d, cols: k3, shadedRows: n, color }
        ];
        qText = '세 분수는 크기가 같은 분수입니다. □ 안에 알맞은 분수를 고르세요.';
        solText = `$\\frac{${n}}{${d}}$과 크기가 같고 전체를 $${ansD}$칸으로 나눈 것 중 $${ansN}$칸이므로 $\\frac{${ansN}}{${ansD}}$이다.`;
      } else if (mode === 2) {
        const k1 = R.pick([2, 3]);
        ansN = n; ansD = d;
        items = [
          { rows: d, cols: k1, shadedRows: n, color },
          { rows: d, cols: 1, shadedRows: n, color }
        ];
        qText = '두 분수는 크기가 같은 분수입니다. □ 안에 알맞은 분수를 고르세요.';
        solText = `$\\frac{${n * k1}}{${d * k1}}$과 크기가 같고 전체를 $${ansD}$칸으로 나눈 것 중 $${ansN}$칸이므로 $\\frac{${ansN}}{${ansD}}$이다.`;
      } else {
        const k2 = 2, k3 = R.pick([3, 4]);
        ansN = n * k3; ansD = d * k3;
        items = [
          { cols: d, rows: 1, shadedCols: n, color },
          { cols: d, rows: k2, shadedCols: n, color },
          { cols: d, rows: k3, shadedCols: n, color }
        ];
        qText = '세 분수는 크기가 같은 분수입니다. □ 안에 알맞은 분수를 고르세요.';
        solText = `$\\frac{${n}}{${d}}$과 크기가 같고 전체를 $${ansD}$칸으로 나눈 것 중 $${ansN}$칸이므로 $\\frac{${ansN}}{${ansD}}$이다.`;
      }

      const bottomEq = mode === 2
        ? [`${n * items[0].cols}/${d * items[0].cols}`, '[□]']
        : [`${n}/${d}`, `${n * 2}/${d * 2}`, '[□]'];

      const correct = `$\\frac{${ansN}}{${ansD}}$`;
      const wrongs = [
        `$\\frac{${Math.max(1, ansN - 1)}}{${ansD}}$`,
        `$\\frac{${ansN + 1}}{${ansD}}$`,
        `$\\frac{${ansN}}{${ansD + 1}}$`,
        `$\\frac{${ansN}}{${Math.max(2, ansD - 1)}}$`,
        `$\\frac{${ansN + 2}}{${ansD + 2}}$`,
        `$\\frac{${ansD}}{${ansN}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: qText,
        figure: {
          tool: 'drawFracVisualE164H',
          input: { mode: 'gridSquares', items, bottomEq }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: solText
      };
    }
  });

  // 묶음 2 (번호 4) - 4단계
  T.push({
    id: 'w51002',
    name: '분모와 분자에 같은 수를 곱하여 크기가 같은 분수 만들기 (1)',
    pages: [4],
    level: 4,
    gen(R) {
      const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7], [5, 7], [3, 8], [5, 8], [7, 8], [4, 9], [5, 9], [7, 9]];
      const [n, d] = R.pick(pairs);
      const k1 = R.int(2, 4);
      const k2 = R.int(k1 + 1, k1 + 3);
      const k3 = R.int(k2 + 1, k2 + 4);

      const line = `${n}/${d} = F(${n} × ${k1}, ${d} × ${k1}) = F(${n} × ${k2}, ${d} × [㉠]) = F(${n} × [㉡], ${d} × ${k3})`;
      const correct = `$${k2}$, $${k3}$`;
      const wrongs = [
        `$${k3}$, $${k2}$`,
        `$${k1}$, $${k3}$`,
        `$${k2}$, $${k1}$`,
        `$${k2 + 1}$, $${k3}$`,
        `$${k2}$, $${k3 + 1}$`,
        `$${n}$, $${d}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines: [fixEq(line)], boxed: false }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모와 분자에 같은 수를 곱해야 하므로 ㉠은 $${k2}$, ㉡은 $${k3}$이다.`
      };
    }
  });

  // 묶음 3 (번호 5) - 3단계
  T.push({
    id: 'w51003',
    name: '분모와 분자에 같은 수를 곱하여 크기가 같은 분수 만들기 (2)',
    pages: [5],
    level: 3,
    gen(R) {
      const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [5, 7], [3, 8], [5, 8], [7, 9]];
      const [n, d] = R.pick(pairs);
      const k1 = R.int(2, 4);
      const k2 = R.int(k1 + 1, k1 + 3);
      const k3 = R.int(k2 + 1, k2 + 3);

      const line = `${n}/${d} = F(${n} × [㉠], ${d} × ${k1}) = F(${n} × ${k2}, ${d} × [㉡]) = F(${n} × [㉢], ${d} × ${k3})`;
      const correct = `$${k1}$, $${k2}$, $${k3}$`;
      const wrongs = [
        `$${k2}$, $${k1}$, $${k3}$`,
        `$${k1}$, $${k3}$, $${k2}$`,
        `$${k3}$, $${k2}$, $${k1}$`,
        `$${k1 + 1}$, $${k2}$, $${k3}$`,
        `$${k1}$, $${k2 + 1}$, $${k3}$`,
        `$${n}$, $${k2}$, $${d}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines: [fixEq(line)], boxed: false }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모와 분자에 $0$이 아닌 같은 수를 곱해야 하므로 ㉠은 $${k1}$, ㉡은 $${k2}$, ㉢은 $${k3}$이다.`
      };
    }
  });

  // 묶음 4 (번호 6) - 4단계
  T.push({
    id: 'w51004',
    name: '분모와 분자를 같은 수로 나누어 크기가 같은 분수 만들기 (1)',
    pages: [6],
    level: 4,
    gen(R) {
      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]];
      const [bn, bd] = R.pick(bases);
      const multSets = [
        [12, 6, 3],
        [12, 4, 2],
        [10, 5, 2],
        [15, 5, 3],
        [18, 9, 3],
        [18, 6, 2],
        [20, 10, 4],
        [20, 5, 2]
      ];
      const [m1, m2, m3] = R.pick(multSets);
      const N = bn * m1, D = bd * m1;

      const line = `${N}/${D} = F(${N} ÷ ${m1}, ${D} ÷ [㉠]) = F(${N} ÷ [㉡], ${D} ÷ ${m2}) = F(${N} ÷ [㉢], ${D} ÷ ${m3})`;
      const correct = `$${m1}$, $${m2}$, $${m3}$`;
      const wrongs = [
        `$${m2}$, $${m1}$, $${m3}$`,
        `$${m1}$, $${m3}$, $${m2}$`,
        `$${m3}$, $${m2}$, $${m1}$`,
        `$${m1}$, $${m2 + 1}$, $${m3}$`,
        `$${m1 - 1}$, $${m2}$, $${m3}$`,
        `$${bn}$, $${m2}$, $${bd}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines: [fixEq(line)], boxed: false }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모와 분자를 $0$이 아닌 같은 수로 나누어야 하므로 ㉠은 $${m1}$, ㉡은 $${m2}$, ㉢은 $${m3}$이다.`
      };
    }
  });

  // 묶음 5, 26 (번호 7, 35, 36) - 4단계
  T.push({
    id: 'w51005',
    name: '분모와 분자를 같은 수로 나누어 크기가 같은 분수 만들기 (2)',
    pages: [7, 35, 36],
    level: 4,
    gen(R) {
      const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [3, 7], [4, 7], [5, 8]];
      const [bn, bd] = R.pick(bases);
      const k = R.int(3, 13);
      const N = bn * k, D = bd * k;
      const mode = R.int(1, 3);

      let line, a, b, c;
      if (mode === 1) {
        line = `${N}/${D} = F(${N} ÷ [㉠], ${D} ÷ ${k}) = [㉡]/[㉢]`;
        a = k; b = bn; c = bd;
      } else if (mode === 2) {
        line = `${N}/${D} = F(${N} ÷ ${k}, ${D} ÷ [㉠]) = [㉡]/[㉢]`;
        a = k; b = bn; c = bd;
      } else {
        line = `${N}/${D} = F(${N} ÷ [㉠], ${D} ÷ [㉡]) = [㉢]/${bd}`;
        a = k; b = k; c = bn;
      }

      const correct = `$${a}$, $${b}$, $${c}$`;
      const wrongs = [
        `$${a}$, $${c}$, $${b}$`,
        `$${b}$, $${a}$, $${c}$`,
        `$${a + 1}$, $${b}$, $${c}$`,
        `$${a}$, $${b + 1}$, $${c}$`,
        `$${a}$, $${b}$, $${c + 1}$`,
        `$${N}$, $${bn}$, $${bd}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines: [fixEq(line)], boxed: false }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모와 분자를 각각 $${k}$${H.josa(k, '으로')} 나누면 $\\frac{${bn}}{${bd}}$${H.josa(H.frac(bn, bd), '이가')} 되므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  // 묶음 6 (번호 8) - 2단계
  T.push({
    id: 'w51006',
    name: '크기가 같은 분수를 바르게 만든 것 찾기 (1)',
    pages: [8],
    level: 2,
    gen(R) {
      const bases = [[2, 3], [1, 2], [3, 4], [2, 5], [3, 5], [4, 5]];
      const [bn, bd] = R.pick(bases);
      const k = R.int(2, 5);
      const N = bn * k, D = bd * k;
      const isDiv = R.int(0, 1) === 1;
      const m = isDiv ? k : R.int(2, 4);

      const correct = isDiv
        ? `$\\frac{${N}}{${D}} = \\frac{${N} \\div ${m}}{${D} \\div ${m}}$`
        : `$\\frac{${N}}{${D}} = \\frac{${N} \\times ${m}}{${D} \\times ${m}}$`;

      const wrongs = [
        `$\\frac{${N}}{${D}} = \\frac{${N} + ${m}}{${D} + ${m}}$`,
        `$\\frac{${N}}{${D}} = \\frac{${N} - ${Math.min(N - 1, m)}}{${D} - ${Math.min(N - 1, m)}}$`,
        `$\\frac{${N}}{${D}} = \\frac{${N} \\times 0}{${D} \\times 0}$`,
        `$\\frac{${N}}{${D}} = \\frac{${D} - ${m}}{${D} + ${m}}$`,
        `$\\frac{${N}}{${D}} = \\frac{${N} \\times ${m}}{${D} \\div ${m}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 중에서 크기가 같은 분수를 바르게 만든 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모와 분자에 $0$이 아닌 같은 수를 곱하거나 나누어야 크기가 같은 분수가 된다.`
      };
    }
  });

  // 묶음 7 (번호 9) - 3단계
  T.push({
    id: 'w51007',
    name: '크기가 같은 분수를 만드는 방법을 바르게 나타낸 것 찾기',
    pages: [9],
    level: 3,
    gen(R) {
      const bases = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6]];
      const [bn, bd] = R.pick(bases);
      const k = R.int(2, 5);
      const N = bn * k, D = bd * k;
      const k2 = k === 2 ? 3 : 2;

      const correct = `$\\frac{${N}}{${D}} = \\frac{${N} \\div ${k}}{${D} \\div ${k}}$`;
      const wrongs = [
        `$\\frac{${N}}{${D}} = \\frac{${N} \\div ${N}}{${D} \\div ${k}}$`,
        `$\\frac{${N}}{${D}} = \\frac{${N} - ${k}}{${D} - ${k}}$`,
        `$\\frac{${N}}{${D}} = \\frac{${N} + ${k}}{${D} + ${k}}$`,
        `$\\frac{${N}}{${D}} = \\frac{${N} \\div ${k}}{${D} \\div ${k2}}$`,
        `$\\frac{${N}}{${D}} = \\frac{${N} \\times ${k}}{${D} \\times ${k2}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 중 크기가 같은 분수를 만드는 방법을 바르게 나타낸 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모와 분자를 $0$이 아닌 같은 수인 $${k}$${H.josa(k, '으로')} 나눈 것이 바르게 나타낸 것이다.`
      };
    }
  });

  // 묶음 8 (번호 10) - 3단계
  T.push({
    id: 'w51008',
    name: '주어진 분수와 크기가 같은 분수 모두 고르기',
    pages: [10],
    level: 3,
    gen(R) {
      const bases = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [5, 8]];
      const [n, d] = R.pick(bases);
      const mults = R.sample([2, 3, 4, 5, 6, 7], 4);
      const [m1, m2, m3, m4] = mults;

      const c1 = [n * m1, d * m1];
      const c2 = [n * m2, d * m2];
      const w1 = [n * m3 - 1, d * m3];
      const w2 = [n * m4, d * m4 + 2];

      const allFour = R.shuffle([
        { f: c1, ok: true },
        { f: c2, ok: true },
        { f: w1, ok: false },
        { f: w2, ok: false }
      ]);

      const rightList = allFour.map(x => `${x.f[0]}/${x.f[1]}`);
      const okItems = allFour.filter(x => x.ok).map(x => `\\frac{${x.f[0]}}{${x.f[1]}}`);
      const noItems = allFour.filter(x => !x.ok).map(x => `\\frac{${x.f[0]}}{${x.f[1]}}`);

      const correct = `$${okItems[0]}$, $${okItems[1]}$`;
      const wrongs = [
        `$${noItems[0]}$, $${okItems[0]}$`,
        `$${noItems[0]}$, $${okItems[1]}$`,
        `$${noItems[1]}$, $${okItems[0]}$`,
        `$${noItems[1]}$, $${okItems[1]}$`,
        `$${noItems[0]}$, $${noItems[1]}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '왼쪽의 분수와 크기가 같은 분수를 모두 고른 것을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE164H',
          input: {
            mode: 'box',
            splitBoxes: { left: `${n}/${d}`, right: rightList, arrow: true }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n}}{${d}}$의 분모와 분자에 각각 $${m1}$, $${m2}$${H.josa(m2, '을를')} 곱하면 $${okItems[0]}$, $${okItems[1]}$${H.josa(okItems[1], '이가')} 된다.`
      };
    }
  });

  // 묶음 9 (번호 11) - 2단계
  T.push({
    id: 'w51009',
    name: '크기가 다른 분수 찾기',
    pages: [11],
    level: 2,
    gen(R) {
      const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]];
      const [n, d] = R.pick(bases);
      const mults = R.sample([2, 3, 4, 5, 6, 7, 8, 9, 10], 5);

      const wm = mults[0];
      const wn = n * wm;
      const wd = d * wm + R.pick([1, 2]);
      const correct = `$\\frac{${wn}}{${wd}}$`;

      const wrongs = mults.slice(1).map(m => `$\\frac{${n * m}}{${d * m}}$`);
      // 같은 값 필터링을 우회하기 위해 번호+분수 형태가 아닌, H.choices가 다른 값만 필터링하므로
      // 여기서는 오답들이 서로 같은 분수값이라 H.choices의 fv 필터에 걸리지 않도록 공백이나 형태를 조정하는 대신
      // 직접 choices 배열을 구성하지 않고 H.choices가 fv 중복 제거를 피하도록 수식 뒤에 보이지 않는 공백을 넣음
      const paddedWrongs = wrongs.map((w, idx) => `$\\frac{${n * mults[idx + 1]}}{${d * mults[idx + 1]}}$` + ' '.repeat(idx));
      // 단, H.choices 내부에서 trim() 후 fv()를 계산하므로 fv가 null이 되도록 텍스트를 포함하거나 직접 섞음
      const rawChoices = [
        correct,
        ...wrongs
      ];
      const idxOrder = R.shuffle([0, 1, 2, 3, 4]);
      const choices = idxOrder.map(i => rawChoices[i]);
      const answer = idxOrder.indexOf(0) + 1;

      return {
        question: `다음 중에서 $\\frac{${n}}{${d}}$${H.josa(H.frac(n, d), '과와')} 크기가 다른 분수는 어느 것인지 고르세요.`,
        choices,
        answer,
        solution: `$\\frac{${n}}{${d}}$의 분모와 분자에 같은 수를 곱해도 ${correct}${H.josa(correct, '은는')} 만들 수 없다.`
      };
    }
  });

  // 묶음 10 (번호 12) - 3단계
  T.push({
    id: 'w51010',
    name: '등분된 사각형 그림을 보고 크기가 같은 분수 완성하기',
    pages: [12],
    level: 3,
    gen(R) {
      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]];
      const [n, d] = R.pick(bases);
      const color = R.pick(COLORS);
      const k2 = 2, k3 = R.pick([3, 4]);

      const a = n * k2;
      const b = d * k3;
      const items = [
        { cols: d, rows: 1, shadedCols: n, color },
        { cols: d, rows: k2, shadedCols: n, color },
        { cols: d, rows: k3, shadedCols: n, color }
      ];
      const bottomEq = [`${n}/${d}`, '=', `[㉠]/${d * k2}`, '=', `${n * k3}/[㉡]`];

      const correct = `$${a}$, $${b}$`;
      const wrongs = [
        `$${b}$, $${a}$`,
        `$${a + 1}$, $${b}$`,
        `$${a}$, $${b + d}$`,
        `$${n * k3}$, $${d * k2}$`,
        `$${a - 1}$, $${b - 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 크기가 같은 분수가 되도록 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracVisualE164H',
          input: { mode: 'gridSquares', items, bottomEq }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체를 똑같이 나눈 칸 수와 색칠한 칸 수를 세어 보면 $\\frac{${n}}{${d}} = \\frac{${a}}{${d * k2}} = \\frac{${n * k3}}{${b}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$이다.`
      };
    }
  });

  // 묶음 11 (번호 13) - 2단계
  T.push({
    id: 'w51011',
    name: '등분된 사각형 그림을 보고 약분하여 크기가 같은 분수 완성하기',
    pages: [13],
    level: 2,
    gen(R) {
      const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5]];
      const [bn, bd] = R.pick(bases);
      const color = R.pick(COLORS);
      const [k1, k2] = R.pick([[4, 2], [6, 3], [6, 2]]);

      const N1 = bn * k1, D1 = bd * k1;
      const a = bn * k2, b = bn;

      const items = [
        { cols: k1, rows: bd, shadedRows: bn, color },
        { cols: k2, rows: bd, shadedRows: bn, color },
        { cols: 1, rows: bd, shadedRows: bn, color }
      ];
      const bottomEq = [`${N1}/${D1}`, '=', `[㉠]/${bd * k2}`, '=', `[㉡]/${bd}`];

      const correct = `$${a}$, $${b}$`;
      const wrongs = [
        `$${b}$, $${a}$`,
        `$${a + 1}$, $${b}$`,
        `$${a}$, $${b + 1}$`,
        `$${bd * k2}$, $${bd}$`,
        `$${a + 2}$, $${b + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 크기가 같은 분수가 되도록 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracVisualE164H',
          input: { mode: 'gridSquares', items, bottomEq }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `색칠한 부분을 비교하면 $\\frac{${N1}}{${D1}} = \\frac{${a}}{${bd * k2}} = \\frac{${b}}{${bd}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$이다.`
      };
    }
  });

  // 묶음 12 (번호 14, 15) - 3단계
  T.push({
    id: 'w51012',
    name: '수직선을 보고 크기가 같은 분수 찾기',
    pages: [14, 15],
    level: 3,
    gen(R) {
      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]];
      const [bn, bd] = R.pick(bases);
      const k = R.pick([2, 3]);
      const color = R.pick(COLORS);

      const eq1 = [bn * k, bd * k];
      const eq2 = [bn, bd];
      const diffN = bn === 1 ? 2 : bn - 1;
      const diff = [diffN, bd];

      const pos = R.pick([0, 1, 2]); // diff가 들어갈 위치
      const list = [];
      let eqIdx = 0;
      for (let i = 0; i < 3; i++) {
        if (i === pos) {
          list.push({ n: diff[0], d: diff[1], isEq: false });
        } else {
          const pair = eqIdx === 0 ? eq1 : eq2;
          list.push({ n: pair[0], d: pair[1], isEq: true });
          eqIdx++;
        }
      }

      const items = list.map(x => ({
        parts: x.d,
        shaded: x.n,
        color,
        leftFrac: `${x.n}/${x.d}`
      }));

      const correct = `$\\frac{${eq1[0]}}{${eq1[1]}}$, $\\frac{${eq2[0]}}{${eq2[1]}}$`;
      const wrongs = [
        `$\\frac{${eq1[0]}}{${eq1[1]}}$, $\\frac{${diff[0]}}{${diff[1]}}$`,
        `$\\frac{${diff[0]}}{${diff[1]}}$, $\\frac{${eq2[0]}}{${eq2[1]}}$`,
        `$\\frac{${eq2[0]}}{${eq2[1]}}$, $\\frac{${diff[0]}}{${diff[1]}}$`,
        `$\\frac{${diff[0]}}{${diff[1]}}$, $\\frac{${eq1[0]}}{${eq1[1]}}$`,
        `$\\frac{${eq1[0] + 1}}{${eq1[1]}}$, $\\frac{${eq2[0]}}{${eq2[1]}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수직선을 보고 크기가 같은 두 분수를 위에서부터 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracVisualE164H',
          input: { mode: 'numberLines', items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `수직선에서 색칠한 막대의 길이가 같은 두 분수는 $\\frac{${eq1[0]}}{${eq1[1]}}$${H.josa(H.frac(eq1[0], eq1[1]), '과와')} $\\frac{${eq2[0]}}{${eq2[1]}}$이다.`
      };
    }
  });

  // 묶음 13 (번호 16) - 2단계
  T.push({
    id: 'w51013',
    name: '등분된 사각형을 보고 크기가 같은 분수 찾기',
    pages: [16],
    level: 2,
    gen(R) {
      const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]];
      const [bn, bd] = R.pick(bases);
      const color = R.pick(COLORS);
      const k1 = R.pick([2, 3]);
      const isExpand = R.int(0, 1) === 1;

      let n1, d1, ansN, ansD, items;
      if (isExpand) {
        n1 = bn; d1 = bd;
        ansN = bn * k1; ansD = bd * k1;
        items = [
          { cols: bd, rows: 1, shadedCols: bn, color },
          { cols: bd, rows: k1, shadedCols: bn, color }
        ];
      } else {
        n1 = bn * k1; d1 = bd * k1;
        ansN = bn; ansD = bd;
        items = [
          { cols: bd, rows: k1, shadedCols: bn, color },
          { cols: bd, rows: 1, shadedCols: bn, color }
        ];
      }

      const bottomEq = [`${n1}/${d1}`, '[□]'];
      const correct = `$\\frac{${ansN}}{${ansD}}$`;
      const wrongs = [
        `$\\frac{${Math.max(1, ansN - 1)}}{${ansD}}$`,
        `$\\frac{${ansN + 1}}{${ansD}}$`,
        `$\\frac{${ansN}}{${ansD + 1}}$`,
        `$\\frac{${ansN}}{${Math.max(2, ansD - 1)}}$`,
        `$\\frac{${ansD}}{${ansN}}$`,
        `$\\frac{${ansN + 1}}{${ansD + 1}}$`,
        `$\\frac{${ansN + 1}}{${ansD + 2}}$`,
        `$\\frac{${ansN + 2}}{${ansD + 1}}$`,
        `$\\frac{${ansN}}{${ansD + 2}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '두 분수는 크기가 같은 분수입니다. □ 안에 알맞은 분수를 고르세요.',
        figure: {
          tool: 'drawFracVisualE164H',
          input: { mode: 'gridSquares', items, bottomEq }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체를 똑같이 $${ansD}$칸으로 나눈 것 중 $${ansN}$칸이 색칠되어 있으므로 $\\frac{${ansN}}{${ansD}}$이다.`
      };
    }
  });

  // 묶음 14 (번호 17, 18) - 3단계
  T.push({
    id: 'w51014',
    name: '원 그림을 보고 크기가 같은 분수 찾기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [3, 8], [5, 8]];
      const [bn, bd] = R.pick(bases);
      const k = R.pick([2, 3]);
      const color = R.pick(COLORS);

      const eqSmall = [bn, bd];
      const eqLarge = [bn * k, bd * k];
      const diffD = bd === 4 ? 5 : (bd === 3 ? 5 : 4);
      const diffN = Math.min(diffD - 1, Math.max(1, bn + 1));
      const diff = [diffN, diffD];

      const list = R.shuffle([eqSmall, eqLarge, diff]);
      const items = list.map(([n, d]) => ({
        parts: d,
        shaded: n,
        labelFrac: `${n}/${d}`,
        fracPos: 'below',
        color
      }));

      const correct = `$\\frac{${eqSmall[0]}}{${eqSmall[1]}}$, $\\frac{${eqLarge[0]}}{${eqLarge[1]}}$`;
      const wrongs = [
        `$\\frac{${eqLarge[0]}}{${eqLarge[1]}}$, $\\frac{${eqSmall[0]}}{${eqSmall[1]}}$`,
        `$\\frac{${eqSmall[0]}}{${eqSmall[1]}}$, $\\frac{${diff[0]}}{${diff[1]}}$`,
        `$\\frac{${diff[0]}}{${diff[1]}}$, $\\frac{${eqLarge[0]}}{${eqLarge[1]}}$`,
        `$\\frac{${eqLarge[0]}}{${eqLarge[1]}}$, $\\frac{${diff[0]}}{${diff[1]}}$`,
        `$\\frac{${diff[0]}}{${diff[1]}}$, $\\frac{${eqSmall[0]}}{${eqSmall[1]}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 크기가 같은 두 분수를 찾아 분자가 작은 분수부터 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracVisualE164H',
          input: { mode: 'circles', items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `색칠한 부분의 넓이가 같은 두 분수는 $\\frac{${eqSmall[0]}}{${eqSmall[1]}}$${H.josa(H.frac(eqSmall[0], eqSmall[1]), '과와')} $\\frac{${eqLarge[0]}}{${eqLarge[1]}}$이다.`
      };
    }
  });

  // 묶음 15 (번호 19, 20) - 4단계
  T.push({
    id: 'w51015',
    name: '크기가 같은 분수의 활용 (피자, 케이크)',
    pages: [19, 20],
    level: 4,
    gen(R) {
      const foods = ['피자', '케이크', '호떡', '파전'];
      const names = [['고운', '용훈'], ['선화', '현석'], ['지민', '태현'], ['민서', '준호'], ['수아', '도윤']];
      const food = R.pick(foods);
      const [p1, p2] = R.pick(names);

      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6]];
      const [n, d] = R.pick(bases);
      const k = R.int(2, 4);
      const d2 = d * k;
      const ans = n * k;
      const color = R.pick(COLORS);

      return {
        question: `같은 크기의 ${food} 두 판을 사 와서 ${p1}이는 똑같이 $${d}$조각으로 나누어 $${n}$조각을 먹었고, ${p2}이는 똑같이 $${d2}$조각으로 나누었습니다. ${p1}이와 같은 양을 먹으려면 ${p2}이는 몇 조각을 먹어야 하는지 구하세요.`,
        figure: {
          tool: 'drawFracVisualE164H',
          input: {
            mode: 'circles',
            items: [
              { parts: d, shaded: n, labelFrac: p1, fracPos: 'below', color },
              { parts: d2, shaded: 0, labelFrac: p2, fracPos: 'below', color }
            ]
          }
        },
        answer: ans,
        solution: `$\\frac{${n}}{${d}} = \\frac{${n} \\times ${k}}{${d} \\times ${k}} = \\frac{${ans}}{${d2}}$이므로 ${p2}이는 $${ans}$조각을 먹어야 한다.`
      };
    }
  });

  // 묶음 16 (번호 21, 22) - 3단계
  T.push({
    id: 'w51016',
    name: '그림을 보고 분모와 분자에 같은 수를 곱해 크기가 같은 분수 만들기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]];
      const [n, d] = R.pick(bases);
      const k1 = R.pick([2, 3]);
      const k2 = k1 + R.pick([1, 2]);
      const color = R.pick(COLORS);
      const isStrips = R.int(0, 1) === 0;

      let figure;
      if (isStrips) {
        figure = {
          tool: 'drawFracVisualE164H',
          input: {
            mode: 'strips',
            items: [
              { parts: d, shaded: n, color, show01: true, rightFrac: `${n}/${d}` },
              { parts: d * k1, shaded: n * k1, color, show01: true, rightFrac: '' },
              { parts: d * k2, shaded: n * k2, color, show01: true, rightFrac: '' }
            ]
          }
        };
      } else {
        figure = {
          tool: 'drawFracVisualE164H',
          input: {
            mode: 'gridSquares',
            items: [
              { cols: 1, rows: d, shadedRows: n, color },
              { cols: k1, rows: d, shadedRows: n, color },
              { cols: k2, rows: d, shadedRows: n, color }
            ],
            bottomEq: [`${n}/${d}`]
          }
        };
      }

      const correct = `$${k1}$, $${k1}$, $${k2}$, $${k2}$`;
      const wrongs = [
        `$${k1}$, $${k2}$, $${k1}$, $${k2}$`,
        `$${k2}$, $${k2}$, $${k1}$, $${k1}$`,
        `$${n * k1}$, $${d * k1}$, $${n * k2}$, $${d * k2}$`,
        `$${k1}$, $${k1}$, $${k2 + 1}$, $${k2 + 1}$`,
        `$${k1 + 1}$, $${k1 + 1}$, $${k2}$, $${k2}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 크기가 같은 분수가 되도록 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n\n$$\\frac{${n}}{${d}} = \\frac{${n} \\times \\text{㉠}}{${d} \\times \\text{㉡}} = \\frac{${n} \\times \\text{㉢}}{${d} \\times \\text{㉣}}$$`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모와 분자에 각각 $${k1}$${H.josa(k1, '을를')} 곱하고, $${k2}$${H.josa(k2, '을를')} 곱한 것이므로 차례로 $${k1}$, $${k1}$, $${k2}$, $${k2}$이다.`
      };
    }
  });

  // 묶음 17 (번호 23) - 3단계
  T.push({
    id: 'w51017',
    name: '색칠한 부분을 보고 나눗셈으로 크기가 같은 분수 나타내기 (1)',
    pages: [23],
    level: 3,
    gen(R) {
      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]];
      const [bn, bd] = R.pick(bases);
      const k = R.pick([2, 3, 4]);
      const N = bn * k, D = bd * k;
      const color = R.pick(COLORS);

      const items = [
        { cols: bd, rows: k, shadedCols: bn, color },
        { cols: bd, rows: 1, shadedCols: bn, color }
      ];
      const bottomEq = [`${N}/${D}`];

      const correct = `$${k}$, $${bn}$, $${bd}$`;
      const wrongs = [
        `$${k}$, $${bd}$, $${bn}$`,
        `$${bn}$, $${k}$, $${bd}$`,
        `$${k + 1}$, $${bn}$, $${bd}$`,
        `$${k}$, $${bn + 1}$, $${bd}$`,
        `$${N}$, $${bn}$, $${bd}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림의 색칠한 부분을 분수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n\n$$\\frac{${N}}{${D}} = \\frac{${N} \\div \\text{㉠}}{${D} \\div ${k}} = \\frac{\\text{㉡}}{\\text{㉢}}$$`,
        figure: {
          tool: 'drawFracVisualE164H',
          input: { mode: 'gridSquares', items, bottomEq }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모와 분자를 각각 $${k}$${H.josa(k, '으로')} 나누면 $\\frac{${bn}}{${bd}}$${H.josa(H.frac(bn, bd), '이가')} 되므로 ㉠은 $${k}$, ㉡은 $${bn}$, ㉢은 $${bd}$이다.`
      };
    }
  });

  // 묶음 18 (번호 24) - 2단계
  T.push({
    id: 'w51018',
    name: '색칠한 부분을 보고 나눗셈으로 크기가 같은 분수 나타내기 (2)',
    pages: [24],
    level: 2,
    gen(R) {
      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [5, 6]];
      const [bn, bd] = R.pick(bases);
      const k = R.pick([2, 3]);
      const N = bn * k, D = bd * k;
      const color = R.pick(COLORS);

      const items = [
        { cols: bd, rows: k, shadedCols: bn, color },
        { cols: bd, rows: 1, shadedCols: bn, color }
      ];
      const bottomEq = [`${N}/${D}`];

      const correct = `$${k}$, $${bn}$, $${bd}$`;
      const wrongs = [
        `$${k}$, $${bd}$, $${bn}$`,
        `$${bn}$, $${k}$, $${bd}$`,
        `$${k + 1}$, $${bn}$, $${bd}$`,
        `$${k}$, $${bn + 1}$, $${bd}$`,
        `$${D}$, $${bn}$, $${bd}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림의 색칠한 부분을 분수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n\n$$\\frac{${N}}{${D}} = \\frac{${N} \\div \\text{㉠}}{${D} \\div ${k}} = \\frac{\\text{㉡}}{\\text{㉢}}$$`,
        figure: {
          tool: 'drawFracVisualE164H',
          input: { mode: 'gridSquares', items, bottomEq }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모와 분자를 각각 $${k}$${H.josa(k, '으로')} 나누면 $\\frac{${bn}}{${bd}}$${H.josa(H.frac(bn, bd), '이가')} 되므로 ㉠은 $${k}$, ㉡은 $${bn}$, ㉢은 $${bd}$이다.`
      };
    }
  });

  // 묶음 19, 20 (번호 25, 26) - 3단계
  T.push({
    id: 'w51019',
    name: '곱셈으로 크기가 같은 분수 연속해서 만들기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [5, 8]];
      const [n, d] = R.pick(bases);
      const mults = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => a - b);
      const [k1, k2, k3] = mults;

      const a = n * k1;
      const b = d * k2;
      const c = n * k3;

      const line = `${n}/${d} = [㉠]/${d * k1} = ${n * k2}/[㉡] = [㉢]/${d * k3}`;
      const correct = `$${a}$, $${b}$, $${c}$`;
      const wrongs = [
        `$${a}$, $${c}$, $${b}$`,
        `$${b}$, $${a}$, $${c}$`,
        `$${a + n}$, $${b}$, $${c}$`,
        `$${a}$, $${b + d}$, $${c}$`,
        `$${a}$, $${b}$, $${c + n}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '크기가 같은 분수가 되도록 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines: [fixEq(line)], boxed: false }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n}}{${d}}$의 분모와 분자에 각각 $${k1}$, $${k2}$, $${k3}$${H.josa(k3, '을를')} 곱하면 $\\frac{${a}}{${d * k1}} = \\frac{${n * k2}}{${b}} = \\frac{${c}}{${d * k3}}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  // 묶음 21 (번호 27) - 4단계
  T.push({
    id: 'w51020',
    name: '나눗셈으로 크기가 같은 분수 연속해서 만들기 (1)',
    pages: [27],
    level: 4,
    gen(R) {
      const bases = [[1, 2], [2, 3], [3, 4], [2, 5], [3, 5]];
      const [bn, bd] = R.pick(bases);
      const M = 12; // 약수: 1, 2, 3, 4, 6, 12
      const N = bn * M, D = bd * M;
      // 2, 3, 4, 6, 12로 나눈 5단계 중 3단계 선택
      const divs = [2, 3, 4, 6];
      const [d1, d2, d3] = R.sample(divs, 3).sort((a, b) => a - b);

      const n1 = N / d1, den1 = D / d1; // ㉠ = den1
      const n2 = N / d2, den2 = D / d2; // ㉡ = n2
      const n3 = N / d3, den3 = D / d3; // ㉢ = den3

      const line = `${N}/${D} = ${n1}/[㉠] = [㉡]/${den2} = ${n3}/[㉢] = ${bn}/${bd}`;
      const correct = `$${den1}$, $${n2}$, $${den3}$`;
      const wrongs = [
        `$${n2}$, $${den1}$, $${den3}$`,
        `$${den1}$, $${den3}$, $${n2}$`,
        `$${den1 + bd}$, $${n2}$, $${den3}$`,
        `$${den1}$, $${n2 + bn}$, $${den3}$`,
        `$${den1}$, $${n2}$, $${den3 + bd}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '크기가 같은 분수가 되도록 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines: [fixEq(line)], boxed: false }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${N}}{${D}}$의 분모와 분자를 각각 $${d1}$, $${d2}$, $${d3}$${H.josa(d3, '으로')} 나누면 ㉠은 $${den1}$, ㉡은 $${n2}$, ㉢은 $${den3}$이다.`
      };
    }
  });

  // 묶음 22 (번호 28) - 3단계
  T.push({
    id: 'w51021',
    name: '나눗셈으로 크기가 같은 분수 연속해서 만들기 (2)',
    pages: [28],
    level: 3,
    gen(R) {
      const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]];
      const [bn, bd] = R.pick(bases);
      const multSets = [[8, 4, 2, 1], [12, 6, 3, 1], [12, 6, 2, 1], [16, 8, 4, 2], [18, 9, 3, 1]];
      const [m0, m1, m2, m3] = R.pick(multSets);

      const N = bn * m0, D = bd * m0;
      const a = bn * m1, b = bn * m2, c = bn * m3;
      const d1 = bd * m1, d2 = bd * m2, d3 = bd * m3;

      const line = `${N}/${D} = [㉠]/${d1} = [㉡]/${d2} = [㉢]/${d3}`;
      const correct = `$${a}$, $${b}$, $${c}$`;
      const wrongs = [
        `$${c}$, $${b}$, $${a}$`,
        `$${a}$, $${c}$, $${b}$`,
        `$${a + 1}$, $${b}$, $${c}$`,
        `$${a}$, $${b + 1}$, $${c}$`,
        `$${a}$, $${b}$, $${c + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines: [fixEq(line)], boxed: false }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모가 줄어든 배수만큼 분자도 같은 수로 나누면 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  // 묶음 23 (번호 29, 30) - 3단계
  T.push({
    id: 'w51022',
    name: '크기가 같은 분수끼리 짝 짓기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const pool = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [3, 8], [5, 9], [4, 9]];
      const [b1, b2, b3] = R.sample(pool, 3);

      const k1L = R.int(1, 3), k1R = R.int(4, 6);
      const k2L = R.int(1, 3), k2R = R.int(4, 6);
      const k3L = R.int(1, 3), k3R = R.int(4, 6);

      const L1 = `${b1[0] * k1L}/${b1[1] * k1L}`;
      const L2 = `${b2[0] * k2L}/${b2[1] * k2L}`;
      const L3 = `${b3[0] * k3L}/${b3[1] * k3L}`;

      const R1 = `${b1[0] * k1R}/${b1[1] * k1R}`;
      const R2 = `${b2[0] * k2R}/${b2[1] * k2R}`;
      const R3 = `${b3[0] * k3R}/${b3[1] * k3R}`;

      const labels = ['가', '나', '다'];
      const order = R.shuffle([0, 1, 2]);
      const rightArr = [R1, R2, R3];
      const shuffledRight = order.map((idx, i) => `${labels[i]} : ${rightArr[idx]}`);

      const ans1 = labels[order.indexOf(0)];
      const ans2 = labels[order.indexOf(1)];
      const ans3 = labels[order.indexOf(2)];

      const correct = `(1) ${ans1}, (2) ${ans2}, (3) ${ans3}`;
      const perms = [
        ['가', '나', '다'],
        ['가', '다', '나'],
        ['나', '가', '다'],
        ['나', '다', '가'],
        ['다', '가', '나'],
        ['다', '나', '가']
      ];
      const wrongs = perms
        .map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`)
        .filter(s => s !== correct);

      const ch = H.choices(R, correct, wrongs);

      return {
        question: '(1), (2), (3)의 분수와 크기가 같은 분수를 오른쪽에서 찾아 기호를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE164H',
          input: {
            mode: 'box',
            lines: [
              `(1) ${L1}          ${shuffledRight[0]}`,
              `(2) ${L2}          ${shuffledRight[1]}`,
              `(3) ${L3}          ${shuffledRight[2]}`
            ],
            align: 'left'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `각 분수를 기약분수로 나타내어 비교하면 (1)은 ${ans1}, (2)는 ${ans2}, (3)은 ${ans3}와 크기가 같다.`
      };
    }
  });

  // 묶음 24 (번호 31, 32) - 3단계
  T.push({
    id: 'w51023',
    name: '주어진 분수와 크기가 같은 분수 모두 찾아 기호 고르기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const bases = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6]];
      const [bn, bd] = R.pick(bases);
      const k0 = R.int(6, 12);
      const N = bn * k0, D = bd * k0;

      const mults = R.sample([2, 3, 4, 5], 4);
      const [m1, m2, m3, m4] = mults;

      const c1 = [bn * m1, bd * m1];
      const c2 = [bn * m2, bd * m2];
      const w1 = [bn * m3 - 1, bd * m3];
      const w2 = [bn * m4 + 1, bd * m4];

      const labels = ['가', '나', '다', '라'];
      const items = R.shuffle([
        { f: c1, ok: true },
        { f: c2, ok: true },
        { f: w1, ok: false },
        { f: w2, ok: false }
      ]);

      const rightStr = items.map((x, i) => `${labels[i]}. ${x.f[0]}/${x.f[1]}`);
      const okLabels = items.map((x, i) => (x.ok ? labels[i] : null)).filter(Boolean);

      const correct = `${okLabels[0]}, ${okLabels[1]}`;
      const allPairs = [
        '가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'
      ];
      const wrongs = allPairs.filter(p => p !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '주어진 분수와 크기가 같은 분수를 모두 찾아 기호를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE164H',
          input: {
            mode: 'box',
            splitBoxes: { left: `${N}/${D}`, right: rightStr, leftShaded: true }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${N}}{${D}}$${H.josa(H.frac(N, D), '을를')} 약분하면 $\\frac{${bn}}{${bd}}$이므로 크기가 같은 분수는 ${correct}이다.`
      };
    }
  });

  // 묶음 25 (번호 33, 34) - 3단계
  T.push({
    id: 'w51024',
    name: '대화를 읽고 크기가 같은 분수 만들기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const namePairs = [['선미', '민기'], ['예지', '준서'], ['하은', '도윤'], ['서연', '지호']];
      const [p1, p2] = R.pick(namePairs);
      const bases = [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5]];
      const [bn, bd] = R.pick(bases);
      const k1 = R.int(4, 10);
      const N = bn * k1, D = bd * k1;
      const mMul = R.int(2, 4);

      const isTopBlank = R.int(0, 1) === 0;
      let frac1Str, frac2Str, a, b;

      if (isTopBlank) {
        a = N * mMul;
        b = bd;
        frac1Str = `[㉠]/${D * mMul}`;
        frac2Str = `${bn}/[㉡]`;
      } else {
        a = D * mMul;
        b = bd;
        frac1Str = `${N * mMul}/[㉠]`;
        frac2Str = `${bn}/[㉡]`;
      }

      const correct = `$${a}$, $${b}$`;
      const wrongs = [
        `$${b}$, $${a}$`,
        `$${a + N}$, $${b}$`,
        `$${a}$, $${b + 1}$`,
        `$${a - N}$, $${b + 2}$`,
        `$${N}$, $${D}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${p1}${H.josa(p1, '과와')} ${p2}의 대화를 읽고 $\\frac{${N}}{${D}}$${H.josa(H.frac(N, D), '과와')} 크기가 같은 분수를 만들려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE164H',
          input: {
            mode: 'box',
            align: 'left',
            fontSize: 16,
            lines: [
              `${p1}: 분모와 분자에 각각 0이 아닌`,
              `같은 수를 곱하면 ${frac1Str} 이 돼.`,
              `${p2}: 분모와 분자를 각각 0이 아닌`,
              `같은 수로 나누면 ${frac2Str} 이 돼.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${N}}{${D}}$의 분모와 분자에 $${mMul}$${H.josa(mMul, '을를')} 곱하면 ㉠은 $${a}$이고, $${k1}$${H.josa(k1, '으로')} 나누면 ㉡은 $${b}$이다.`
      };
    }
  });

  // 묶음 27 (번호 37, 38) - 3단계
  T.push({
    id: 'w51025',
    name: '기약분수 찾기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const irredPool = [[3, 7], [4, 9], [8, 35], [17, 23], [5, 12], [7, 15], [9, 16], [11, 18], [5, 14], [7, 20], [13, 24]];
      const redBases = [[1, 4], [2, 3], [3, 4], [3, 5], [4, 7], [4, 9], [3, 10], [5, 8], [2, 7], [5, 6]];

      const [in1, id1] = R.pick(irredPool);
      const correct = `$\\frac{${in1}}{${id1}}$`;

      const pickedBases = R.sample(redBases, 6);
      const mults = [2, 3, 4, 5, 6];
      const wrongs = pickedBases.map(([bn, bd], idx) => {
        const k = mults[idx % mults.length];
        return `$\\frac{${bn * k}}{${bd * k}}$`;
      });

      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 중 기약분수는 어느 것인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모와 분자의 공약수가 $1$뿐인 분수는 ${correct}이다.`
      };
    }
  });

  // 묶음 28 (번호 39, 40) - 4단계
  T.push({
    id: 'w51026',
    name: '공약수를 이용하여 분수 약분하기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const bases = [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [5, 8]];
      const [bn, bd] = R.pick(bases);
      const gPool = [6, 8, 9, 10, 12, 14, 15];
      const g = R.pick(gPool);
      const N = bn * g, D = bd * g;
      const divs = H.divisors(g); // 1 포함, 마지막은 g
      const dMid = divs[1]; // 1 다음으로 작은 공약수

      const nMid = N / dMid;
      const dMidDen = D / dMid;

      const lines = [
        `• ${D}${H.josa(D, '과와')} ${N}의 최대공약수는 [㉠] 입니다.`,
        `• ${N}/${D} = F(${N} ÷ ${dMid}, ${D} ÷ [㉡]) = ${nMid}/${dMidDen}`,
        `• ${N}/${D} = F(${N} ÷ ${g}, ${D} ÷ ${g}) = [㉢]/${bd}`
      ];

      const a = g, b = dMid, c = bn;
      const correct = `$${a}$, $${b}$, $${c}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${c}$`,
        `$${a}$, $${c}$, $${b}$`,
        `$${a}$, $${b}$, $${bd}$`,
        `$${a + 1}$, $${b}$, $${c}$`,
        `$${a}$, $${b + 1}$, $${c}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$\\frac{${N}}{${D}}$${H.josa(H.frac(N, D), '을를')} 약분하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines: lines.map(fixEq), boxed: true, align: 'left' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${D}$${H.josa(D, '과와')} $${N}$의 최대공약수는 $${a}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  // 묶음 29 (번호 41, 42) - 2단계
  T.push({
    id: 'w51027',
    name: '기약분수로 나타내기',
    pages: [41, 42],
    level: 2,
    gen(R) {
      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [2, 7], [3, 7], [4, 7], [5, 7], [3, 8], [5, 8], [5, 14], [3, 11]];
      const [bn, bd] = R.pick(bases);
      const k = R.int(2, 9);
      const N = bn * k, D = bd * k;

      const correct = `$\\frac{${bn}}{${bd}}$`;
      const wrongs = [
        `$\\frac{${Math.max(1, bn - 1)}}{${bd}}$`,
        `$\\frac{${bn + 1}}{${bd}}$`,
        `$\\frac{${bn}}{${bd + 1}}$`,
        `$\\frac{${bn}}{${Math.max(2, bd - 1)}}$`,
        `$\\frac{${bn + 2}}{${bd + 1}}$`,
        `$\\frac{${bd}}{${bn}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$\\frac{${N}}{${D}}$${H.josa(H.frac(N, D), '을를')} 기약분수로 나타낸 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${N}}{${D}}$의 분모와 분자를 최대공약수인 $${k}$${H.josa(k, '으로')} 나누면 $\\frac{${bn}}{${bd}}$이다.`
      };
    }
  });

  // 묶음 30 (번호 43, 44, 45) - 4단계
  T.push({
    id: 'w51028',
    name: '전체에 대한 부분의 비를 기약분수로 나타내기',
    pages: [43, 44, 45],
    level: 4,
    gen(R) {
      const contexts = [
        { container: '바구니', totalItem: '과일', partItem: '사과' },
        { container: '유리병', totalItem: '구슬', partItem: '파란색 구슬' },
        { container: '상자', totalItem: '색연필', partItem: '빨간색 색연필' },
        { container: '꽃밭', totalItem: '꽃', partItem: '장미꽃' },
        { container: '책꽂이', totalItem: '책', partItem: '동화책' }
      ];
      const ctx = R.pick(contexts);
      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8]];
      const [bn, bd] = R.pick(bases);
      const k = R.int(12, 35);
      const total = bd * k;
      const part = bn * k;

      const correct = `$\\frac{${bn}}{${bd}}$`;
      const wrongs = [
        `$\\frac{${Math.max(1, bn - 1)}}{${bd}}$`,
        `$\\frac{${bn + 1}}{${bd}}$`,
        `$\\frac{${bn}}{${bd + 1}}$`,
        `$\\frac{${bd - bn}}{${bd + 1}}$`,
        `$\\frac{${bn + 2}}{${bd + 3}}$`,
        `$\\frac{${bd}}{${bn}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${ctx.container}에 ${ctx.totalItem}${H.josa(ctx.totalItem, '이가')} 모두 $${total}$개 들어 있습니다. 이 중 $${part}$개가 ${ctx.partItem}입니다. 전체 ${ctx.totalItem} 중 ${ctx.partItem}이 차지하는 양은 전체의 얼마인지 기약분수로 나타낸 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체에 대한 ${ctx.partItem}의 수를 분수로 나타내면 $\\frac{${part}}{${total}}$이고, 분모와 분자를 최대공약수인 $${k}$${H.josa(k, '으로')} 나누어 기약분수로 나타내면 $\\frac{${bn}}{${bd}}$이다.`
      };
    }
  });

  return {
    unit: 'w510',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const r = H.norm(t.gen(H.rng(seed)));
      if (typeId === 'w51022' && r.figure && r.figure.tool === 'drawFracDiagramE164H' && r.figure.input) r.figure.input.fontSize = 15;
      return r;
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w510',e)}}
