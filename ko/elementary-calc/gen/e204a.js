// ---- e204a
if(!CALLS['e204a']){CALLS['e204a']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['민트', '분홍', '초록', '노랑', '파랑'];

  function makeChain6(R, step, minStart, maxStart, numBlanks) {
    const start = R.int(minStart, maxStart);
    const vals = [];
    for (let i = 0; i < 6; i++) vals.push(start + i * step);
    let idxs;
    if (numBlanks === 2) {
      const pairs = [[1, 4], [2, 4], [2, 5], [3, 4], [3, 5], [4, 5]];
      idxs = R.pick(pairs);
    } else {
      const triples = [[1, 3, 4], [1, 3, 5], [1, 4, 5], [2, 3, 5], [2, 4, 5], [3, 4, 5], [0, 4, 5]];
      idxs = R.pick(triples).filter(i => i !== 0 || start + 5 * step <= 9990);
      if (idxs.length < 3) idxs = [2, 4, 5];
    }
    const labels = ['㉠', '㉡', '㉢'];
    const items = vals.slice();
    const ansVals = [];
    for (let k = 0; k < idxs.length; k++) {
      items[idxs[k]] = labels[k];
      ansVals.push(vals[idxs[k]]);
    }
    return { start, step, vals, items, ansVals };
  }

  // 1쪽 상단: 1000씩 뛰어서 세기
  T.push({
    id: 'e204a01',
    name: '1000씩 뛰어서 세기',
    pages: [1],
    level: 1,
    gen(R) {
      const base = R.pick([0, 100, 200, 300, 400, 500, 600, 700, 800, 900]);
      const tStart = R.int(1, 4);
      const start = tStart * 1000 + base;
      const step = 1000;
      const vals = [0, 1, 2, 3, 4, 5].map(i => start + i * step);
      const pairs = [[2, 5], [3, 5], [4, 5], [1, 4], [2, 4]];
      const [i1, i2] = R.pick(pairs);
      const items = vals.slice();
      items[i1] = '㉠';
      items[i2] = '㉡';
      const v1 = vals[i1], v2 = vals[i2];
      const correct = `$${v1}$, $${v2}$`;
      const wrongs = [
        `$${v1 + 100}$, $${v2 + 100}$`,
        `$${v1 - 1000}$, $${v2}$`,
        `$${v1}$, $${v2 + 1000}$`,
        `$${v1 + 1000}$, $${v2 + 1000}$`,
        `$${v2}$, $${v1}$`,
        `$${v1 - 100}$, $${v2 - 100}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '$1000$씩 뛰어서 셀 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: { mode: 'chain', color: R.pick(COLORS), sequences: [{ items, perRow: 3 }] }
        },
        choices,
        answer,
        solution: `$1000$씩 뛰어서 세면 천의 자리 숫자가 $1$씩 커지므로 ㉠은 $${v1}$, ㉡은 $${v2}$이다.`
      };
    }
  });

  // 1쪽 하단: 100씩 뛰어서 세기
  T.push({
    id: 'e204a02',
    name: '100씩 뛰어서 세기',
    pages: [1],
    level: 1,
    gen(R) {
      const th = R.int(1, 9);
      const hStart = R.int(0, 4);
      const tail = R.pick([0, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90]);
      const start = th * 1000 + hStart * 100 + tail;
      const step = 100;
      const vals = [0, 1, 2, 3, 4, 5].map(i => start + i * step);
      const pairs = [[2, 4], [3, 4], [3, 5], [2, 5], [1, 4]];
      const [i1, i2] = R.pick(pairs);
      const items = vals.slice();
      items[i1] = '㉠';
      items[i2] = '㉡';
      const v1 = vals[i1], v2 = vals[i2];
      const correct = `$${v1}$, $${v2}$`;
      const wrongs = [
        `$${v1 + 10}$, $${v2 + 10}$`,
        `$${v1 + 100}$, $${v2 + 100}$`,
        `$${v1 - 100}$, $${v2}$`,
        `$${v1}$, $${v2 + 100}$`,
        `$${v2}$, $${v1}$`,
        `$${v1 + 1000 > 9999 ? v1 - 1000 : v1 + 1000}$, $${v2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '$100$씩 뛰어서 셀 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: { mode: 'chain', color: R.pick(COLORS), sequences: [{ items, perRow: 3 }] }
        },
        choices,
        answer,
        solution: `$100$씩 뛰어서 세면 백의 자리 숫자가 $1$씩 커지므로 ㉠은 $${v1}$, ㉡은 $${v2}$이다.`
      };
    }
  });

  // 2쪽 상단: 10씩 뛰어서 세기
  T.push({
    id: 'e204a03',
    name: '10씩 뛰어서 세기',
    pages: [2],
    level: 1,
    gen(R) {
      const th = R.int(1, 9);
      const h = R.int(1, 9);
      const tStart = R.int(1, 4);
      const start = th * 1000 + h * 100 + tStart * 10;
      const step = 10;
      const vals = [0, 1, 2, 3, 4, 5].map(i => start + i * step);
      const pairs = [[1, 4], [2, 4], [3, 4], [2, 5], [3, 5]];
      const [i1, i2] = R.pick(pairs);
      const items = vals.slice();
      items[i1] = '㉠';
      items[i2] = '㉡';
      const v1 = vals[i1], v2 = vals[i2];
      const correct = `$${v1}$, $${v2}$`;
      const wrongs = [
        `$${v1 + 1}$, $${v2 + 1}$`,
        `$${v1 + 10}$, $${v2 + 10}$`,
        `$${v1 - 10}$, $${v2}$`,
        `$${v1}$, $${v2 + 10}$`,
        `$${v2}$, $${v1}$`,
        `$${v1 + 100 > 9999 ? v1 - 100 : v1 + 100}$, $${v2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '$10$씩 뛰어서 셀 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: { mode: 'chain', color: R.pick(COLORS), sequences: [{ items, perRow: 3 }] }
        },
        choices,
        answer,
        solution: `$10$씩 뛰어서 세면 십의 자리 숫자가 $1$씩 커지므로 ㉠은 $${v1}$, ㉡은 $${v2}$이다.`
      };
    }
  });

  // 2쪽 하단: 1씩 뛰어서 세기
  T.push({
    id: 'e204a04',
    name: '1씩 뛰어서 세기',
    pages: [2],
    level: 1,
    gen(R) {
      const th = R.int(1, 9);
      const h = R.int(1, 9);
      const te = R.int(1, 8);
      const oStart = R.int(1, 4);
      const start = th * 1000 + h * 100 + te * 10 + oStart;
      const step = 1;
      const vals = [0, 1, 2, 3, 4, 5].map(i => start + i * step);
      const pairs = [[1, 4], [2, 4], [3, 4], [2, 5], [3, 5]];
      const [i1, i2] = R.pick(pairs);
      const items = vals.slice();
      items[i1] = '㉠';
      items[i2] = '㉡';
      const v1 = vals[i1], v2 = vals[i2];
      const correct = `$${v1}$, $${v2}$`;
      const wrongs = [
        `$${v1 + 10}$, $${v2 + 10}$`,
        `$${v1 + 1}$, $${v2 + 1}$`,
        `$${v1 - 1}$, $${v2}$`,
        `$${v1}$, $${v2 + 1}$`,
        `$${v2}$, $${v1}$`,
        `$${v1 + 2}$, $${v2 + 2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '$1$씩 뛰어서 셀 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: { mode: 'chain', color: R.pick(COLORS), sequences: [{ items, perRow: 3 }] }
        },
        choices,
        answer,
        solution: `$1$씩 뛰어서 세면 일의 자리 숫자가 $1$씩 커지므로 ㉠은 $${v1}$, ㉡은 $${v2}$이다.`
      };
    }
  });

  // 3, 5, 7쪽: 뛰어 세는 규칙을 찾아 빈 곳에 알맞은 수 쓰기
  T.push({
    id: 'e204a05',
    name: '뛰어 세는 규칙을 찾아 빈칸 채우기',
    pages: [3, 5, 7],
    level: 2,
    gen(R) {
      const step = R.pick([1, 5, 10, 50, 100, 500, 1000]);
      let start;
      if (step === 1000) start = R.int(1, 4) * 1000 + R.int(1, 9) * 100 + R.int(0, 9) * 10 + R.int(0, 9);
      else if (step === 500) start = R.int(2, 6) * 1000 + R.pick([0, 500]);
      else if (step === 100) start = R.int(1, 9) * 1000 + R.int(0, 4) * 100 + R.int(1, 9) * 10 + R.int(0, 9);
      else if (step === 50) start = R.int(1, 8) * 1000 + R.int(1, 7) * 100 + R.pick([0, 50]);
      else if (step === 10) start = R.int(1, 9) * 1000 + R.int(1, 8) * 100 + R.int(2, 7) * 10 + R.int(0, 9);
      else if (step === 5) start = R.int(1, 8) * 1000 + R.int(1, 8) * 100 + R.int(2, 7) * 10 + R.pick([0, 3, 5]);
      else start = R.int(1, 9) * 1000 + R.int(1, 8) * 100 + R.int(2, 9) * 10 + R.int(2, 8);

      const vals = [0, 1, 2, 3, 4, 5].map(i => start + i * step);
      const triples = [[1, 3, 5], [1, 4, 5], [2, 3, 5], [2, 4, 5], [3, 4, 5]];
      const [i1, i2, i3] = R.pick(triples);
      const items = vals.slice();
      items[i1] = '㉠';
      items[i2] = '㉡';
      items[i3] = '㉢';
      const v1 = vals[i1], v2 = vals[i2], v3 = vals[i3];
      const correct = `$${v1}$, $${v2}$, $${v3}$`;
      const wrongs = [
        `$${v1 + step}$, $${v2 + step}$, $${v3 + step}$`,
        `$${v1 - step}$, $${v2}$, $${v3}$`,
        `$${v1}$, $${v2 + step}$, $${v3 + step}$`,
        `$${v1}$, $${v2}$, $${v3 + step}$`,
        `$${v1 + (step === 1 ? 10 : 1)}$, $${v2 + (step === 1 ? 10 : 1)}$, $${v3 + (step === 1 ? 10 : 1)}$`,
        `$${v2}$, $${v1}$, $${v3}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '뛰어 세는 규칙을 찾아 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: { mode: 'chain', color: R.pick(COLORS), sequences: [{ items, perRow: 3 }] }
        },
        choices,
        answer,
        solution: `$${step}$씩 뛰어서 세는 규칙이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // 4쪽: 몇씩 뛰어서 센 것인지 쓰기
  T.push({
    id: 'e204a06',
    name: '몇씩 뛰어서 센 것인지 찾기',
    pages: [4],
    level: 1,
    gen(R) {
      const step = R.pick([1, 10, 50, 100, 1000]);
      let start;
      if (step === 1000) start = R.int(1, 6) * 1000 + R.int(1, 9) * 100 + R.int(0, 9) * 10 + R.int(0, 9);
      else if (step === 100) start = R.int(1, 9) * 1000 + R.int(1, 6) * 100 + R.int(0, 9) * 10 + R.int(0, 9);
      else if (step === 50) start = R.int(1, 8) * 1000 + R.int(1, 7) * 100 + R.pick([0, 50]);
      else if (step === 10) start = R.int(1, 9) * 1000 + R.int(0, 9) * 100 + R.int(1, 6) * 10 + R.int(0, 9);
      else start = R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 8) * 10 + R.int(1, 6);

      const items = [0, 1, 2, 3].map(i => start + i * step);
      return {
        question: '몇씩 뛰어서 센 것인지 쓰세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: { mode: 'chain', color: R.pick(COLORS), sequences: [{ items, perRow: 4 }] }
        },
        answer: step,
        solution: `$${items[0]}$부터 $${items[1]}$, $${items[2]}$, $${items[3]}$까지 $${step}$씩 커지므로 $${step}$씩 뛰어서 센 것이다.`
      };
    }
  });

  // 6쪽: 수의 규칙을 찾아 빈칸과 규칙 문장 완성하기
  T.push({
    id: 'e204a07',
    name: '수의 규칙과 다음 수 찾기',
    pages: [6],
    level: 2,
    gen(R) {
      const step = R.pick([1, 10, 50, 100, 1000]);
      let start;
      if (step === 1000) start = R.int(1, 2) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10;
      else if (step === 100) start = R.int(1, 8) * 1000 + R.int(1, 2) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      else if (step === 50) start = R.int(1, 8) * 1000 + R.int(1, 5) * 100 + R.pick([20, 70]);
      else if (step === 10) start = R.int(1, 9) * 1000 + R.int(0, 8) * 100 + R.int(1, 3) * 10 + R.int(1, 9);
      else start = R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(0, 8) * 10 + R.int(1, 3);

      const given = [0, 1, 2, 3].map(i => start + i * step);
      const b1 = start + 4 * step;
      const b2 = start + 5 * step;
      const b3 = start + 6 * step;
      const correct = `$${b1}$, $${b2}$, $${b3}$, $${step}$`;
      const altStep = step === 1 ? 10 : step === 10 ? 100 : step === 100 ? 1000 : step === 1000 ? 100 : 10;
      const wrongs = [
        `$${b1}$, $${b2}$, $${b3}$, $${altStep}$`,
        `$${b1 + step}$, $${b2 + step}$, $${b3 + step}$, $${step}$`,
        `$${b1}$, $${b2 + step}$, $${b3 + step}$, $${step}$`,
        `$${start + 3 * step + altStep}$, $${start + 3 * step + 2 * altStep}$, $${start + 3 * step + 3 * altStep}$, $${altStep}$`,
        `$${b1 - step}$, $${b1}$, $${b2}$, $${step}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '수의 규칙을 찾아 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawRuleBoxAndFlowe201a',
          input: { given, blanks: ['㉠', '㉡', '㉢'], ruleBlank: '㉣', dir: 'up' }
        },
        choices,
        answer,
        solution: `$${start}$부터 $${step}$씩 커지는 규칙이므로 ㉠은 $${b1}$, ㉡은 $${b2}$, ㉢은 $${b3}$, ㉣은 $${step}$이다.`
      };
    }
  });

  // 8쪽: 수 배열표를 보고 빈칸 채우기
  T.push({
    id: 'e204a08',
    name: '수 배열표에서 빈칸 찾기',
    pages: [8],
    level: 2,
    gen(R) {
      const colStep = R.pick([1, 10, 50, 100, 200]);
      const rowStep = colStep === 100 || colStep === 200 ? 1000 : colStep === 50 ? 1000 : R.pick([100, 1000]);
      let start;
      if (rowStep === 1000) {
        const th = R.int(1, 5);
        const h = colStep >= 100 ? R.int(1, 2) : R.int(0, 5);
        const te = colStep === 10 ? R.int(1, 5) : colStep === 50 ? 0 : R.int(1, 2);
        const on = colStep === 1 ? R.int(1, 5) : 0;
        start = th * 1000 + h * 100 + te * 10 + on;
      } else {
        const th = R.int(1, 8);
        const h = R.int(1, 4);
        const te = colStep === 10 ? R.int(1, 5) : R.int(1, 8);
        const on = colStep === 1 ? R.int(1, 5) : 0;
        start = th * 1000 + h * 100 + te * 10 + on;
      }

      const rows = [];
      for (let r = 0; r < 5; r++) {
        const row = [];
        for (let c = 0; c < 4; c++) {
          row.push(start + r * rowStep + c * colStep);
        }
        rows.push(row);
      }

      const posList = [
        [[1, 1], [2, 2], [3, 3]],
        [[1, 3], [2, 2], [4, 0]],
        [[1, 1], [2, 3], [3, 0]],
        [[2, 1], [2, 2], [3, 1]],
        [[0, 3], [2, 2], [4, 1]]
      ];
      const [[r1, c1], [r2, c2], [r3, c3]] = R.pick(posList);
      const v1 = rows[r1][c1], v2 = rows[r2][c2], v3 = rows[r3][c3];
      rows[r1][c1] = '㉠';
      rows[r2][c2] = '㉡';
      rows[r3][c3] = '㉢';

      const correct = `$${v1}$, $${v2}$, $${v3}$`;
      const wrongs = [
        `$${v1 + colStep}$, $${v2 + colStep}$, $${v3 + colStep}$`,
        `$${v1 - colStep}$, $${v2}$, $${v3}$`,
        `$${v1}$, $${v2 + colStep}$, $${v3}$`,
        `$${v1 + rowStep}$, $${v2}$, $${v3 - colStep}$`,
        `$${v2}$, $${v1}$, $${v3}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '수 배열표를 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumberGridE32H',
          input: { mode: 'grid', rows }
        },
        choices,
        answer,
        solution: `오른쪽으로 $${colStep}$씩, 아래로 $${rowStep}$씩 커지는 수 배열표이므로 ㉠은 $${v1}$, ㉡은 $${v2}$, ㉢은 $${v3}$이다.`
      };
    }
  });

  // 9쪽: 자릿값 비교 선이 있는 네 자리 수 크기 비교
  T.push({
    id: 'e204a09',
    name: '네 자리 수의 크기 비교 (자릿값 비교)',
    pages: [9],
    level: 1,
    gen(R) {
      const placeIdx = R.int(0, 3); // 0:천, 1:백, 2:십, 3:일
      const d = [R.int(1, 9), R.int(0, 9), R.int(0, 9), R.int(0, 9)];
      const e = d.slice();
      let da = R.int(placeIdx === 0 ? 1 : 0, 9);
      let db = R.int(placeIdx === 0 ? 1 : 0, 9);
      while (da === db) db = R.int(placeIdx === 0 ? 1 : 0, 9);
      d[placeIdx] = da;
      e[placeIdx] = db;
      for (let i = placeIdx + 1; i < 4; i++) {
        d[i] = R.int(0, 9);
        e[i] = R.int(0, 9);
      }
      const a = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      const b = e[0] * 1000 + e[1] * 100 + e[2] * 10 + e[3];
      const sym = a > b ? '>' : '<';
      const placeNames = ['천', '백', '십', '일'];
      const pName = placeNames[placeIdx];

      const correct = `${sym} (${pName}의 자리: $${da} ${sym} ${db}$)`;
      const oppSym = a > b ? '<' : '>';
      const otherIdx = (placeIdx + 1) % 4;
      const otherName = placeNames[otherIdx];
      const wrongs = [
        `${oppSym} (${pName}의 자리: $${da} ${oppSym} ${db}$)`,
        `${oppSym} (${pName}의 자리: $${da} ${sym} ${db}$)`,
        `= (${pName}의 자리: $${da} = ${db}$)`,
        `${sym} (${otherName}의 자리 비교)`,
        `${oppSym} (${otherName}의 자리 비교)`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 수의 크기를 비교하여 ㉠에 알맞은 기호와 비교한 자리를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTwoNumCircleComparee201a',
          input: { a, b, blank: '㉠' }
        },
        choices,
        answer,
        solution: `${pName}의 자리 숫자를 비교하면 $${da} ${sym} ${db}$이므로 $${a} ${sym} ${b}$이다.`
      };
    }
  });

  // 10, 11, 13쪽: 두 수의 크기 비교 (네 자리 수와 세 자리 수 포함)
  T.push({
    id: 'e204a10',
    name: '두 수의 크기 비교',
    pages: [10, 11, 13],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let k = 0; k < 3; k++) {
        const mode = R.int(0, 4);
        let a, b;
        if (mode === 0) {
          const three = R.int(750, 999);
          const four = R.int(1000, 3000);
          if (R.int(0, 1) === 0) { a = three; b = four; } else { a = four; b = three; }
        } else {
          const p = mode - 1;
          const d = [R.int(1, 9), R.int(0, 9), R.int(0, 9), R.int(0, 9)];
          const e = d.slice();
          let da = R.int(p === 0 ? 1 : 0, 9);
          let db = R.int(p === 0 ? 1 : 0, 9);
          while (da === db) db = R.int(p === 0 ? 1 : 0, 9);
          d[p] = da; e[p] = db;
          for (let i = p + 1; i < 4; i++) { d[i] = R.int(0, 9); e[i] = R.int(0, 9); }
          a = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
          b = e[0] * 1000 + e[1] * 100 + e[2] * 10 + e[3];
        }
        pairs.push([a, b, a > b ? '>' : '<']);
      }
      const labels = ['㉠', '㉡', '㉢'];
      const lines = pairs.map((p, i) => [String(p[0]), labels[i], String(p[1])]);
      const s0 = pairs[0][2], s1 = pairs[1][2], s2 = pairs[2][2];
      const correct = `${s0}, ${s1}, ${s2}`;
      const allCombos = [
        '>, >, >', '>, >, <', '>, <, >', '>, <, <',
        '<, >, >', '<, >, <', '<, <, >', '<, <, <'
      ].filter(c => c !== correct);
      const { choices, answer } = H.choices(R, correct, allCombos);
      return {
        question: '두 수의 크기를 비교하여 ㉠, ㉡, ㉢에 알맞은 기호를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLinesWS',
          input: { lines, boxed: true }
        },
        choices,
        answer,
        solution: `$${pairs[0][0]} ${s0} ${pairs[0][1]}$, $${pairs[1][0]} ${s1} ${pairs[1][1]}$, $${pairs[2][0]} ${s2} ${pairs[2][1]}$이다.`
      };
    }
  });

  // 12쪽 상단: 세 수 중 가장 큰 수 찾기
  T.push({
    id: 'e204a11',
    name: '세 수 중 가장 큰 수 찾기',
    pages: [12],
    level: 2,
    gen(R) {
      const style = R.int(0, 2);
      let nums = [];
      if (style === 0) {
        const ths = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        nums = ths.map(t => t * 1000 + R.int(0, 999));
      } else if (style === 1) {
        const th = R.int(1, 9);
        const hs = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        nums = hs.map(h => th * 1000 + h * 100 + R.int(0, 99));
      } else {
        const th = R.int(1, 9), h = R.int(0, 9), te = R.int(0, 9);
        const os = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        nums = os.map(o => th * 1000 + h * 100 + te * 10 + o);
      }
      nums = R.shuffle(nums);
      const ans = Math.max(...nums);
      return {
        question: '가장 큰 수를 쓰세요.',
        figure: {
          tool: 'drawPinkOrderBoxe103c',
          input: { nums }
        },
        answer: ans,
        solution: `세 수 $${nums[0]}$, $${nums[1]}$, $${nums[2]}$ 중에서 가장 큰 수는 $${ans}$이다.`
      };
    }
  });

  // 12쪽 하단: 세 수 중 가장 작은 수 찾기
  T.push({
    id: 'e204a12',
    name: '세 수 중 가장 작은 수 찾기',
    pages: [12],
    level: 2,
    gen(R) {
      const style = R.int(0, 2);
      let nums = [];
      if (style === 0) {
        const ths = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        nums = ths.map(t => t * 1000 + R.int(0, 999));
      } else if (style === 1) {
        const th = R.int(1, 9);
        const hs = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        nums = hs.map(h => th * 1000 + h * 100 + R.int(0, 99));
      } else {
        const th = R.int(1, 9), h = R.int(0, 9), te = R.int(0, 9);
        const os = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        nums = os.map(o => th * 1000 + h * 100 + te * 10 + o);
      }
      nums = R.shuffle(nums);
      const ans = Math.min(...nums);
      return {
        question: '가장 작은 수를 쓰세요.',
        figure: {
          tool: 'drawPinkOrderBoxe103c',
          input: { nums }
        },
        answer: ans,
        solution: `세 수 $${nums[0]}$, $${nums[1]}$, $${nums[2]}$ 중에서 가장 작은 수는 $${ans}$이다.`
      };
    }
  });

  // 14쪽: 큰 수부터 차례로 쓰기
  T.push({
    id: 'e204a13',
    name: '큰 수부터 차례로 나열하기',
    pages: [14],
    level: 2,
    gen(R) {
      const style = R.int(0, 3);
      let nums = [];
      if (style === 0) {
        nums = [R.int(900, 999), R.int(1001, 1500), R.int(1501, 2500)];
      } else if (style === 1) {
        const ths = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        nums = ths.map(t => t * 1000 + R.int(10, 999));
      } else if (style === 2) {
        const th = R.int(2, 9);
        const hs = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        nums = hs.map(h => th * 1000 + h * 100 + R.int(10, 99));
      } else {
        const th = R.int(2, 9), h = R.int(1, 9);
        const ts = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        nums = ts.map(te => th * 1000 + h * 100 + te * 10 + R.int(1, 9));
      }
      nums = R.shuffle(nums);
      const sorted = nums.slice().sort((a, b) => b - a);
      const [x, y, z] = sorted;
      const correct = `$${x}$, $${y}$, $${z}$`;
      const perms = [
        `$${x}$, $${z}$, $${y}$`,
        `$${y}$, $${x}$, $${z}$`,
        `$${y}$, $${z}$, $${x}$`,
        `$${z}$, $${x}$, $${y}$`,
        `$${z}$, $${y}$, $${x}$`
      ];
      const { choices, answer } = H.choices(R, correct, perms);
      return {
        question: '큰 수부터 차례로 나열한 것을 고르세요.',
        figure: {
          tool: 'drawPinkOrderBoxe103c',
          input: { nums }
        },
        choices,
        answer,
        solution: `$${x} > ${y} > ${z}$이므로 큰 수부터 차례로 쓰면 $${x}$, $${y}$, $${z}$이다.`
      };
    }
  });

  return {
    unit: 'e204a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e204a',e)}}
