// ---- w623
if(!CALLS['w623']){CALLS['w623']=1;try{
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

  // 도우미: 3x3 또는 2x3 높이 격자에서 위/앞/옆 2D 격자(3x3) 생성
  function makeViews3x3(grid) {
    const R = grid.length, C = grid[0].length;
    const top = Array.from({ length: R }, (_, r) =>
      Array.from({ length: C }, (_, c) => (grid[r][c] > 0 ? 1 : 0))
    );
    // 앞: 각 열의 최댓값 (3행으로 표현, 아래부터 채움)
    const maxH = 3;
    const colMax = Array.from({ length: C }, (_, c) => {
      let m = 0;
      for (let r = 0; r < R; r++) if (grid[r][c] > m) m = grid[r][c];
      return m;
    });
    const front = Array.from({ length: maxH }, (_, hr) =>
      Array.from({ length: C }, (_, c) => (colMax[c] >= maxH - hr ? 1 : 0))
    );
    // 옆(오른쪽에서 봄): 뒤쪽 행(r=0)이 오른쪽 열(c=R-1)로 감 -> c_side = R - 1 - r
    const rowMax = Array.from({ length: R }, (_, r) => {
      let m = 0;
      for (let c = 0; c < C; c++) if (grid[r][c] > m) m = grid[r][c];
      return m;
    });
    const side = Array.from({ length: maxH }, (_, hr) =>
      Array.from({ length: R }, (_, sc) => {
        const r = R - 1 - sc;
        return rowMax[r] >= maxH - hr ? 1 : 0;
      })
    );
    return { top, front, side };
  }

  function gridEq(g1, g2) {
    return JSON.stringify(g1) === JSON.stringify(g2);
  }

  function sumGrid(g) {
    let s = 0;
    for (const row of g) for (const v of row) s += Number(v) || 0;
    return s;
  }

  function makeLayerGrids(grid, maxL) {
    const R = grid.length, C = grid[0].length;
    const layers = [];
    for (let l = 1; l <= maxL; l++) {
      layers.push(
        Array.from({ length: R }, (_, r) =>
          Array.from({ length: C }, (_, c) => (grid[r][c] >= l ? 1 : 0))
        )
      );
    }
    return layers;
  }

  // 묶음 1 (번호 1, 2, 3, 4) - 4단계: 소수의 나눗셈의 몫의 크기 비교
  T.push({
    id: 'w62301',
    name: '소수의 나눗셈의 몫의 크기 비교',
    pages: [1, 2, 3, 4],
    level: 4,
    gen(R) {
      const mode = R.int(1, 3);
      let d1, q1, d2, q2, a1, a2;
      if (mode === 1) {
        // 소수 한 자리 ÷ 소수 한 자리
        d1 = R.int(3, 9) / 10;
        q1 = R.int(42, 95) / 10;
        d2 = R.int(3, 9) / 10;
        if (d2 === d1) d2 = ((Math.round(d1 * 10) % 7) + 3) / 10;
        const diff = R.pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]) / 10;
        q2 = +(q1 + diff).toFixed(1);
        a1 = +(d1 * q1).toFixed(2);
        a2 = +(d2 * q2).toFixed(2);
      } else if (mode === 2) {
        // 소수 두 자리 ÷ 소수 두 자리 (몫이 자연수)
        d1 = R.int(12, 48) / 100;
        q1 = R.int(11, 26);
        d2 = R.int(12, 48) / 100;
        if (d2 === d1) d2 = +((d1 * 100 + 3) / 100).toFixed(2);
        const diff = R.pick([-3, -2, -1, 0, 1, 2, 3]);
        q2 = q1 + diff;
        a1 = +(d1 * q1).toFixed(2);
        a2 = +(d2 * q2).toFixed(2);
      } else {
        // 소수 세 자리 ÷ 소수 두 자리 (몫이 소수 한 자리)
        d1 = R.int(111, 459) / 100;
        if (Math.round(d1 * 100) % 10 === 0) d1 = +(d1 + 0.03).toFixed(2);
        q1 = R.int(25, 65) / 10;
        if (Math.round(q1 * 10) % 10 === 0) q1 = +(q1 + 0.5).toFixed(1);
        d2 = R.int(111, 459) / 100;
        if (Math.round(d2 * 100) % 10 === 0) d2 = +(d2 + 0.07).toFixed(2);
        const diff = R.pick([-4, -2, 0, 2, 4]) / 10;
        q2 = +(q1 + diff).toFixed(1);
        a1 = +(d1 * q1).toFixed(3);
        a2 = +(d2 * q2).toFixed(3);
      }
      const leftStr = `${a1} ÷ ${d1}`;
      const rightStr = `${a2} ÷ ${d2}`;
      const leftTex = `${a1} \\div ${d1}`;
      const rightTex = `${a2} \\div ${d2}`;
      const sign = q1 > q2 ? '>' : q1 < q2 ? '<' : '=';
      const correct = `$${leftTex} ${sign} ${rightTex}$`;

      // 오답 보기: 두 부등호 방향 바꾸기 및 숫자 변형
      const otherSigns = ['>', '=', '<'].filter(s => s !== sign);
      const wrongs = [
        `$${leftTex} ${otherSigns[0]} ${rightTex}$`,
        `$${leftTex} ${otherSigns[1]} ${rightTex}$`,
        `$${leftTex} = ${+(q1 + 1).toFixed(1)}$`,
        `$${rightTex} = ${+(q2 + 1).toFixed(1)}$`,
        `$${leftTex} ${otherSigns[0]} ${+(q2).toFixed(1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE199H',
          input: { mode: 'compare', left: leftStr, right: rightStr, circleLabel: '○' }
        },
        choices,
        answer,
        solution: `$${leftTex} = ${q1}$, $${rightTex} = ${q2}$이므로 $${leftTex} ${sign} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 2 (번호 5, 6) - 4단계: 삼각형의 넓이와 밑변으로 높이 구하기
  T.push({
    id: 'w62302',
    name: '삼각형의 넓이와 밑변으로 높이 구하기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const baseInt = R.int(32, 288);
      const base = +(baseInt / 10).toFixed(1);
      // base * height 가 짝수가 되도록 선택 (나누기 2 했을 때 소수 두 자리 이하)
      let hInt = R.int(22, 188);
      if ((baseInt * hInt) % 2 !== 0) hInt += 1;
      if (baseInt % 10 === 0) return this.gen(R);
      if (hInt % 10 === 0) hInt += 2;
      const height = +(hInt / 10).toFixed(1);
      const area = +((base * height) / 2).toFixed(2);
      const color = R.pick(['초록', '주황', '파랑', '보라']);

      return {
        question: `다음 삼각형의 넓이는 $${area}\\text{ cm}^2$이고 밑변의 길이는 $${base}\\text{ cm}$입니다. 이 삼각형의 높이는 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawDecSceneE218H',
          input: { mode: 'triangle', area: `${area} cm²`, base: `${base} cm`, color }
        },
        answer: height,
        solution: `(삼각형의 높이) $= (\\text{넓이}) \\times 2 \\div (\\text{밑변}) = ${area} \\times 2 \\div ${base} = ${+(area * 2).toFixed(2)} \\div ${base} = ${height}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 3 (번호 7, 8) - 3단계: 몇 배인지 반올림하여 나타내기 (문장제)
  T.push({
    id: 'w62303',
    name: '몇 배인지 반올림하여 구하기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const items = [
        { a: '필통', b: '연필', prop: '무게', unit: 'g', mode: 1 },
        { a: '사전', b: '공책', prop: '무게', unit: 'g', mode: 1 },
        { a: '수박', b: '참외', prop: '무게', unit: 'kg', mode: 1 },
        { a: '주전자', b: '양동이', prop: '물의 양', unit: 'L', mode: 2 },
        { a: '큰 물통', b: '작은 물통', prop: '물의 양', unit: 'L', mode: 2 },
        { a: '긴 리본', b: '짧은 리본', prop: '길이', unit: 'm', mode: 2 }
      ];
      const it = R.pick(items);
      let valA, valB, placeText, roundDigit, ans, q3;
      if (it.mode === 1) {
        // 소수 첫째 자리까지 (소수 둘째 자리에서 반올림)
        const bInt = R.int(112, 249);
        if (bInt % 10 === 0) return this.gen(R);
        valB = +(bInt / 10).toFixed(1);
        const aInt = R.int(bInt * 12, bInt * 42);
        if (aInt % bInt === 0 || (aInt * 10) % bInt === 0 || aInt % 10 === 0) return this.gen(R);
        valA = +(aInt / 10).toFixed(1);
        const raw = valA / valB;
        q3 = Math.floor(raw * 100) / 100;
        ans = +(Math.round(raw * 10) / 10).toFixed(1);
        // 반올림 경계 오류 방지
        if (Math.abs(raw * 10 - Math.floor(raw * 10) - 0.5) < 1e-6) return this.gen(R);
        placeText = '소수 첫째 자리';
        roundDigit = q3.toFixed(2);
      } else {
        // 소수 둘째 자리까지 (소수 셋째 자리에서 반올림)
        const bInt = R.int(112, 239);
        if (bInt % 10 === 0) return this.gen(R);
        valB = +(bInt / 10).toFixed(1);
        const aInt = R.int(Math.floor(bInt * 1.15 * 10), Math.floor(bInt * 3.45 * 10));
        if (aInt % 10 === 0 || (aInt * 100) % (bInt * 10) === 0) return this.gen(R);
        valA = +(aInt / 100).toFixed(2);
        const raw = valA / valB;
        q3 = Math.floor(raw * 1000) / 1000;
        ans = +(Math.round(raw * 100) / 100).toFixed(2);
        if (Math.abs(raw * 100 - Math.floor(raw * 100) - 0.5) < 1e-6) return this.gen(R);
        placeText = '소수 둘째 자리';
        roundDigit = q3.toFixed(3);
      }

      const josaA = H.josa(it.a, '은는');
      const josaB = H.josa(it.b, '은는');
      return {
        question: `${it.a}의 ${it.prop}는 $${valA}\\text{ ${it.unit}}$이고, ${it.b}의 ${it.prop}는 $${valB}\\text{ ${it.unit}}$입니다. ${it.a}의 ${it.prop}는 ${it.b}의 ${it.prop}의 몇 배인지 반올림하여 ${placeText}까지 나타내세요.`,
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: {
            mode: 'pairTable',
            left: `${it.a} ${valA}${it.unit}`,
            right: `${it.b} ${valB}${it.unit}`,
            color: R.pick(['초록', '주황', '파랑'])
          }
        },
        answer: ans,
        solution: `$${valA} \\div ${valB} = ${roundDigit}\\cdots$이므로 반올림하여 ${placeText}까지 나타내면 $${ans}$배이다.`
      };
    }
  });

  // 묶음 4 (번호 9, 10) - 3단계: 세로셈을 보고 몫을 반올림하는 자리와 값 고르기
  T.push({
    id: 'w62304',
    name: '세로셈을 보고 몫을 반올림하여 나타내기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      // a < d 인 자연수 나눗셈 a ÷ d (세 자리 몫까지 나누어떨어지지 않는 경우)
      const pairs = [
        [3, 7], [4, 7], [5, 7], [6, 7], [2, 7],
        [4, 9], [5, 9], [7, 9], [8, 9],
        [3, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11],
        [4, 13], [5, 13], [6, 13], [7, 13], [8, 13], [9, 13], [11, 13],
        [5, 17], [7, 17], [9, 17], [11, 17], [12, 17], [14, 17],
        [5, 19], [7, 19], [9, 19], [11, 19], [13, 19]
      ];
      const [a, d] = R.pick(pairs);
      const targetPlace = R.pick([1, 2]); // 1: 소수 첫째 자리까지, 2: 소수 둘째 자리까지

      // 3자리 세로셈 단계 계산
      const r0 = a * 10;
      const q1 = Math.floor(r0 / d);
      const p1 = q1 * d;
      const rem1 = r0 - p1;

      const r1 = rem1 * 10;
      const q2 = Math.floor(r1 / d);
      const p2 = q2 * d;
      const rem2 = r1 - p2;

      const r2 = rem2 * 10;
      const q3 = Math.floor(r2 / d);
      const p3 = q3 * d;
      const rem3 = r2 - p3;

      const tok = (n, len) => String(n).padStart(len, ' ').split('');
      const rows = [
        { tokens: tok(p1, 2), colStart: 0, line: true },
        { tokens: [...tok(rem1, 2), '0'], colStart: 0 },
        { tokens: tok(p2, 3), colStart: 0, line: true },
        { tokens: [...tok(rem2, 3), '0'], colStart: 0 },
        { tokens: tok(p3, 4), colStart: 0, line: true },
        { tokens: tok(rem3, 4), colStart: 0 }
      ];

      const raw = a / d;
      let placeWord, roundFromWord, correctVal, wrongVal1, wrongVal2;
      if (targetPlace === 1) {
        placeWord = '소수 첫째 자리';
        roundFromWord = '둘째';
        correctVal = (Math.round(raw * 10) / 10).toFixed(1);
        wrongVal1 = (Math.floor(raw * 10) / 10).toFixed(1);
        if (wrongVal1 === correctVal) wrongVal1 = ((Math.floor(raw * 10) + 1) / 10).toFixed(1);
        wrongVal2 = (Math.round(raw * 100) / 100).toFixed(2);
      } else {
        placeWord = '소수 둘째 자리';
        roundFromWord = '셋째';
        correctVal = (Math.round(raw * 100) / 100).toFixed(2);
        wrongVal1 = (Math.floor(raw * 100) / 100).toFixed(2);
        if (wrongVal1 === correctVal) wrongVal1 = ((Math.floor(raw * 100) + 1) / 100).toFixed(2);
        wrongVal2 = (Math.round(raw * 10) / 10).toFixed(1);
      }

      const correct = `㉠ ${roundFromWord}, ㉡ $${correctVal}$`;
      const otherWords = ['첫째', '둘째', '셋째'].filter(w => w !== roundFromWord);
      const wrongs = [
        `㉠ ${roundFromWord}, ㉡ $${wrongVal1}$`,
        `㉠ ${otherWords[0]}, ㉡ $${correctVal}$`,
        `㉠ ${otherWords[0]}, ㉡ $${wrongVal1}$`,
        `㉠ ${otherWords[1]}, ㉡ $${correctVal}$`,
        `㉠ ${otherWords[1]}, ㉡ $${wrongVal2}$`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$${a} \\div ${d}$의 몫을 반올림하여 나타내려고 합니다. 나눗셈을 보고 ㉠, ㉡에 알맞은 말과 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLongDivRoundE221H',
          input: {
            d: String(d),
            dividend: `${a}.`,
            q: ['0', '.', String(q1), String(q2), String(q3), '……'],
            rows,
            dotArrow: true,
            frame: 'pink',
            bottomBox: {
              lines: [
                `${a} ÷ ${d}의 몫을 반올림하여 ${placeWord}까지`,
                `나타내려면 소수 [㉠] 자리에서 반올림해야`,
                `하므로 몫은 [㉡]입니다.`
              ]
            }
          }
        },
        choices,
        answer,
        solution: `${placeWord}까지 나타내려면 소수 ${roundFromWord} 자리에서 반올림해야 하므로 몫은 $${correctVal}$이다.`
      };
    }
  });

  // 묶음 5 (번호 11) - 3단계: 나눗셈의 몫을 반올림하여 소수 첫째 자리까지 구하기
  T.push({
    id: 'w62305',
    name: '몫을 반올림하여 소수 첫째 자리까지 구하기',
    pages: [11],
    level: 3,
    gen(R) {
      const d = R.int(11, 39);
      if (d % 10 === 0) return this.gen(R);
      const a = R.int(13, 98);
      if (a % 10 === 0 || a % d === 0 || (a * 10) % d === 0 || (a * 100) % d === 0) return this.gen(R);
      const raw = a / d;
      if (Math.abs(raw * 10 - Math.floor(raw * 10) - 0.5) < 1e-6) return this.gen(R);
      const q2 = (Math.floor(raw * 100) / 100).toFixed(2);
      const ans = +(Math.round(raw * 10) / 10).toFixed(1);

      return {
        question: '다음 나눗셈의 몫을 반올림하여 소수 첫째 자리까지 구하세요.',
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: { mode: 'box', lines: [`${a} ÷ ${d}`], rounded: true }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${q2}\\cdots$이므로 소수 둘째 자리에서 반올림하여 소수 첫째 자리까지 나타내면 $${ans}$이다.`
      };
    }
  });

  // 묶음 6 (번호 12) - 3단계: 몫을 소수 둘째 자리에서 반올림하여 나타내기
  T.push({
    id: 'w62306',
    name: '몫을 소수 둘째 자리에서 반올림하여 나타내기',
    pages: [12],
    level: 3,
    gen(R) {
      const d = R.int(6, 29);
      if (d % 10 === 0) return this.gen(R);
      const a = R.int(4, 89);
      if (a % 10 === 0 || a % d === 0 || (a * 10) % d === 0 || (a * 100) % d === 0) return this.gen(R);
      const raw = a / d;
      if (Math.abs(raw * 10 - Math.floor(raw * 10) - 0.5) < 1e-6) return this.gen(R);
      const q2 = (Math.floor(raw * 100) / 100).toFixed(2);
      const ans = +(Math.round(raw * 10) / 10).toFixed(1);

      return {
        question: '다음 나눗셈의 몫을 소수 둘째 자리에서 반올림하여 나타내세요.',
        figure: {
          tool: 'drawDecDivBoxE215H',
          input: { mode: 'box', lines: [`${a} ÷ ${d}`], rounded: true }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${q2}\\cdots$이므로 소수 둘째 자리에서 반올림하여 나타내면 $${ans}$이다.`
      };
    }
  });

  // 묶음 7 (번호 13, 14) - 4단계: 표를 보고 평균을 반올림하여 소수 둘째 자리까지 구하기
  T.push({
    id: 'w62307',
    name: '달리기 평균 기록을 반올림하여 구하기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const namesPool = ['도영', '지수', '재민', '민규', '재경', '민지', '서연', '하준', '지우', '도윤', '수아', '시우'];
      const names = R.sample(namesPool, 3);
      const dist = R.pick([50, 100]);
      const base = dist === 50 ? R.int(720, 960) : R.int(1650, 2150);
      const v1 = base + R.int(-85, 85);
      const v2 = base + R.int(-85, 85);
      let v3 = base + R.int(-85, 85);
      const sumInt = v1 + v2 + v3;
      if (sumInt % 3 === 0 || v1 % 10 === 0 || v2 % 10 === 0 || v3 % 10 === 0) return this.gen(R);

      const s1 = (v1 / 100).toFixed(2);
      const s2 = (v2 / 100).toFixed(2);
      const s3 = (v3 / 100).toFixed(2);
      const sumVal = +(sumInt / 100).toFixed(2);
      const raw = sumVal / 3;
      const q3 = (Math.floor(raw * 1000) / 1000).toFixed(3);
      const ans = +(Math.round(raw * 100) / 100).toFixed(2);

      return {
        question: `${names[0]}네 모둠 학생들의 $${dist}\\text{ m}$ 달리기 평균 기록은 몇 초인지 반올림하여 소수 둘째 자리까지 나타내세요.`,
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'table',
            headers: ['이름', '기록(초)'],
            rows: [
              [names[0], s1],
              [names[1], s2],
              [names[2], s3]
            ]
          }
        },
        answer: ans,
        solution: `세 학생의 기록의 합은 $${s1} + ${s2} + ${s3} = ${sumVal}$(초)이므로 평균 기록은 $${sumVal} \\div 3 = ${q3}\\cdots$에서 반올림하여 소수 둘째 자리까지 나타내면 $${ans}$초이다.`
      };
    }
  });

  // 묶음 8 (번호 15) - 4단계: 여러 방향에서 본 그림으로 알맞은 조형물 위치/방향 찾기
  T.push({
    id: 'w62308',
    name: '여러 방향에서 본 모습과 알맞은 방향 찾기',
    pages: [15],
    level: 4,
    gen(R) {
      const kinds = [
        { kind: 'building', name: '건물' },
        { kind: 'snowman', name: '눈사람' },
        { kind: 'mushroom', name: '버섯 조형물' },
        { kind: 'cubeBalls', name: '조형물' }
      ];
      const k = R.pick(kinds);
      const dirs = [
        { dir: 'front', desc: '앞쪽' },
        { dir: 'back', desc: '뒤쪽' },
        { dir: 'left', desc: '왼쪽' },
        { dir: 'right', desc: '오른쪽' }
      ];
      const target = R.pick(dirs);
      const labelSets = [
        ['가', '나', '다', '라', '마'],
        ['민수', '지우', '태호', '서연', '하늘'],
        ['수아', '민준', '지호', '도현', '서윤'],
        ['지원', '현우', '유진', '동하', '예은']
      ];
      const labels = R.shuffle(R.pick(labelSets));
      // 좌표 배치: 상(back), 좌(left), 하좌(front), 하우(extra), 우(right)
      const coords = [
        { pos: 'back', x: 220, y: 28 },
        { pos: 'left', x: 85, y: 90 },
        { pos: 'front', x: 165, y: 142 },
        { pos: 'extra', x: 300, y: 142 },
        { pos: 'right', x: 355, y: 90 }
      ];
      const markers = coords.map((c, i) => ({ label: labels[i], x: c.x, y: c.y, pos: c.pos }));
      const correctMarker = markers.find(m => m.pos === target.dir);
      const correct = correctMarker.label;
      const wrongs = markers.filter(m => m.label !== correct).map(m => m.label);

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${k.name}${H.josa(k.name, '을를')} 어느 위치에서 보고 그린 그림입니다. 오른쪽 그림을 본 위치를 고르세요.`,
        figure: {
          tool: 'drawViewSceneE216H',
          input: {
            mode: 'sculpture',
            kind: k.kind,
            markers: markers.map(m => ({ label: m.label, x: m.x, y: m.y })),
            views: [{ label: '본 모양', dir: target.dir }]
          }
        },
        choices,
        answer,
        solution: `오른쪽 그림은 ${k.name}의 ${target.desc}에서 본 모양이므로 ${correct} 위치에서 본 것이다.`
      };
    }
  });

  // 묶음 9, 10, 11 (번호 16~23) - 4단계: 쌓기나무 모양과 위에서 본 모양을 보고 앞과 옆에서 본 모양 찾기
  T.push({
    id: 'w62309',
    name: '위에서 본 모양을 보고 앞과 옆에서 본 모양 찾기',
    pages: [16, 17, 18, 19, 20, 21, 22, 23],
    level: 4,
    gen(R) {
      // 앞, 옆 모양이 서로 다른 3x3 쌓기나무 배치 풀
      const pool = [
        [[2, 1, 0], [1, 1, 0], [1, 0, 0]],
        [[3, 1, 0], [2, 1, 0], [1, 0, 0]],
        [[2, 2, 0], [1, 0, 0], [1, 0, 0]],
        [[1, 2, 1], [1, 0, 0], [0, 0, 0]],
        [[2, 1, 1], [1, 1, 0], [0, 0, 0]],
        [[3, 2, 0], [1, 1, 0], [0, 0, 0]],
        [[1, 2, 0], [2, 1, 0], [1, 0, 0]],
        [[2, 1, 0], [3, 1, 0], [1, 0, 0]],
        [[1, 3, 1], [1, 1, 0], [0, 0, 0]],
        [[2, 1, 2], [1, 0, 0], [1, 0, 0]],
        [[3, 1, 1], [1, 2, 0], [0, 0, 0]],
        [[1, 1, 2], [2, 1, 0], [0, 0, 0]],
        [[2, 3, 1], [1, 1, 0], [0, 0, 0]],
        [[1, 2, 3], [1, 1, 0], [0, 0, 0]],
        [[3, 2, 1], [1, 0, 0], [1, 0, 0]],
        [[2, 0, 0], [2, 1, 1], [1, 0, 0]]
      ];
      const grid = R.pick(pool);
      const { top, front, side } = makeViews3x3(grid);
      if (gridEq(front, side)) return this.gen(R);

      // 오답용 제3의 2D 모양 생성 (front를 좌우 반전 또는 변형)
      const revFront = front.map(row => row.slice().reverse());
      let third = revFront;
      if (gridEq(third, front) || gridEq(third, side)) {
        third = side.map(row => row.slice().reverse());
      }
      if (gridEq(third, front) || gridEq(third, side)) {
        third = [[0, 0, 1], [1, 1, 1], [1, 1, 1]];
      }

      const items = R.shuffle([
        { kind: 'front', g: front },
        { kind: 'side', g: side },
        { kind: 'other', g: third }
      ]);
      const korLabels = ['가', '나', '다'];
      const choiceFigs = items.map((it, i) => ({ label: korLabels[i], grid: it.g }));
      const fLabel = korLabels[items.findIndex(it => it.kind === 'front')];
      const sLabel = korLabels[items.findIndex(it => it.kind === 'side')];

      const allPairs = [
        ['가', '나'], ['가', '다'], ['나', '가'], ['나', '다'], ['다', '가'], ['다', '나']
      ];
      const correct = `앞: ${fLabel}, 옆: ${sLabel}`;
      const wrongs = allPairs
        .filter(([a, b]) => !(a === fLabel && b === sLabel))
        .map(([a, b]) => `앞: ${a}, 옆: ${b}`);

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '쌓기나무로 쌓은 모양과 위에서 본 모양입니다. 앞과 옆에서 본 모양을 각각 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCubeStackE216H',
          input: {
            grid,
            arrows: true,
            sideGrid: { title: '위', grid: top },
            choices: choiceFigs
          }
        },
        choices,
        answer,
        solution: `앞에서 본 모양은 ${fLabel}이고, 옆에서 본 모양은 ${sLabel}이다.`
      };
    }
  });

  // 묶음 12, 21 (번호 24, 25, 26, 27, 39, 40) - 3·4단계: 쌓기나무 모양을 보고 위에서 본 모양(마름모 격자) 고르기
  // 단계가 4단계(24~27)와 3단계(39, 40)로 나뉘므로 각각 분리
  function genTopDiamondChoice(R) {
    const footprints = [
      [[1, 1, 0], [1, 0, 0], [1, 0, 0]],
      [[1, 1, 1], [0, 0, 1], [0, 0, 0]],
      [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
      [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
      [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
      [[1, 1, 1], [0, 1, 0], [0, 0, 0]],
      [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
      [[1, 1, 0], [1, 1, 0], [0, 1, 0]],
      [[1, 0, 0], [1, 1, 0], [0, 1, 1]],
      [[1, 1, 1], [1, 0, 0], [0, 0, 0]]
    ];
    const picked = R.sample(footprints, 5);
    const targetFp = picked[0];
    // 높이를 1~3으로 부여하여 3D 모양 생성
    const heights = targetFp.map(row =>
      row.map(v => (v ? R.int(1, 3) : 0))
    );
    // 최소 한 칸은 2층 이상이 되도록 보장
    let has2 = false;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (heights[r][c] >= 2) has2 = true;
    if (!has2) {
      outer: for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          if (heights[r][c] > 0) {
            heights[r][c] = R.int(2, 3);
            break outer;
          }
        }
      }
    }

    const order = R.shuffle([0, 1, 2, 3, 4]);
    const korLabels = ['가', '나', '다', '라', '마'];
    const figChoices = order.map((idx, i) => ({
      label: korLabels[i],
      type: 'diamond',
      grid: picked[idx]
    }));
    const correctLabel = korLabels[order.indexOf(0)];
    const wrongs = korLabels.filter(l => l !== correctLabel);
    const { choices, answer } = H.choices(R, correctLabel, wrongs);

    return {
      question: '쌓기나무로 쌓은 모양입니다. 위에서 본 모양으로 알맞은 기호를 고르세요.',
      figure: {
        tool: 'drawCube3DE219H',
        input: {
          mode: 'single',
          left: { heights },
          choices: figChoices
        }
      },
      choices,
      answer,
      solution: `쌓기나무가 놓인 자리(1층 모양)를 위에서 내려다본 모양과 같은 것은 ${correctLabel}이다.`
    };
  }

  T.push({
    id: 'w62310',
    name: '쌓기나무로 쌓은 모양을 보고 위에서 본 모양 찾기 (4단계)',
    pages: [24, 25, 26, 27],
    level: 4,
    gen(R) {
      return genTopDiamondChoice(R);
    }
  });

  // 묶음 13 (번호 28) - 4단계: 위, 앞, 옆에서 본 모양인지 구분하기
  T.push({
    id: 'w62311',
    name: '쌓기나무를 본 방향(위, 앞, 옆) 구분하기',
    pages: [28],
    level: 4,
    gen(R) {
      const pool = [
        [[2, 1, 0], [1, 0, 0], [1, 1, 0]],
        [[3, 1, 0], [1, 1, 0], [1, 0, 0]],
        [[1, 2, 1], [1, 0, 0], [1, 0, 0]],
        [[2, 0, 0], [2, 1, 1], [1, 0, 0]],
        [[1, 1, 2], [1, 0, 0], [2, 0, 0]],
        [[3, 2, 0], [1, 0, 0], [1, 1, 0]],
        [[2, 1, 1], [1, 2, 0], [0, 0, 0]],
        [[1, 3, 0], [2, 1, 0], [0, 1, 0]]
      ];
      const grid = R.pick(pool);
      const count = sumGrid(grid);
      const { top, front, side } = makeViews3x3(grid);
      if (gridEq(top, front) || gridEq(top, side) || gridEq(front, side)) return this.gen(R);

      const dirList = [
        { name: '위', g: top },
        { name: '앞', g: front },
        { name: '옆', g: side }
      ];
      const pickedTwo = R.sample(dirList, 2);
      const d1 = pickedTwo[0].name;
      const d2 = pickedTwo[1].name;

      const allPairs = [
        ['위', '앞'], ['위', '옆'], ['앞', '위'], ['앞', '옆'], ['옆', '위'], ['옆', '앞']
      ];
      const correct = `(1) ${d1}, (2) ${d2}`;
      const wrongs = allPairs
        .filter(([a, b]) => !(a === d1 && b === d2))
        .map(([a, b]) => `(1) ${a}, (2) ${b}`);

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `쌓기나무 $${count}$개로 쌓은 모양을 보고 위에서 본 모양은 '위', 앞에서 본 모양은 '앞', 옆에서 본 모양은 '옆'이라고 할 때, (1)과 (2)에 알맞은 말을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCubeStackE216H',
          input: {
            grid,
            arrows: true,
            choices: [
              { label: '(1)', grid: pickedTwo[0].g },
              { label: '(2)', grid: pickedTwo[1].g }
            ]
          }
        },
        choices,
        answer,
        solution: `(1)은 ${d1}에서 본 모양이고, (2)는 ${d2}에서 본 모양이다.`
      };
    }
  });

  // 묶음 14, 16, 17 (번호 29, 30, 33, 34) - 층별 모양을 보고 쌓은 입체 모양 찾기
  // 4단계(29, 30, 33)와 3단계(34)로 분리
  function genLayersTo3DChoice(R) {
    const pool = [
      [[3, 2, 1], [1, 1, 0], [0, 0, 0]],
      [[2, 3, 1], [1, 1, 0], [0, 0, 0]],
      [[1, 2, 3], [1, 1, 0], [0, 0, 0]],
      [[3, 1, 0], [2, 2, 1], [0, 0, 0]],
      [[2, 2, 1], [3, 1, 0], [0, 0, 0]],
      [[1, 3, 2], [1, 1, 0], [1, 0, 0]],
      [[3, 2, 0], [1, 2, 1], [0, 0, 0]],
      [[2, 1, 0], [3, 2, 1], [1, 0, 0]],
      [[3, 1, 1], [2, 2, 0], [1, 0, 0]],
      [[1, 2, 1], [3, 2, 0], [1, 0, 0]]
    ];
    const picked = R.sample(pool, 5);
    const target = picked[0];
    const [l1, l2, l3] = makeLayerGrids(target, 3);

    const order = R.shuffle([0, 1, 2, 3, 4]);
    const korLabels = ['가', '나', '다', '라', '마'];
    const figChoices = order.map((idx, i) => ({
      label: korLabels[i],
      heights: picked[idx],
      frontArrow: true
    }));
    const correctLabel = korLabels[order.indexOf(0)];
    const wrongs = korLabels.filter(l => l !== correctLabel);
    const { choices, answer } = H.choices(R, correctLabel, wrongs);

    return {
      question: '쌓기나무로 쌓은 모양을 층별로 나타낸 것입니다. 쌓기나무로 쌓은 모양으로 알맞은 기호를 고르세요.',
      figure: {
        tool: 'drawCube3DE219H',
        input: {
          mode: 'viewsAndChoices',
          layers: [
            { label: '1층', grid: l1, frontArrow: true },
            { label: '2층', grid: l2, frontArrow: true },
            { label: '3층', grid: l3, frontArrow: true }
          ],
          choices: figChoices
        }
      },
      choices,
      answer,
      solution: `1층, 2층, 3층에 놓인 쌓기나무의 위치와 개수를 차례로 쌓은 모양은 ${correctLabel}이다.`
    };
  }

  T.push({
    id: 'w62312',
    name: '층별로 나타낸 모양을 보고 쌓은 모양 찾기 (4단계)',
    pages: [29, 30, 33],
    level: 4,
    gen(R) {
      return genLayersTo3DChoice(R);
    }
  });

  // 묶음 15 (번호 31, 32) - 4단계: 쌓기나무 모양을 보고 위에서 본 모양에 수를 쓴 것 찾기
  T.push({
    id: 'w62313',
    name: '쌓기나무 모양을 보고 위에서 본 모양에 수를 쓴 것 찾기',
    pages: [31, 32],
    level: 4,
    gen(R) {
      const pool = [
        [[3, 2, 1], [3, 1, 0], [1, 0, 0]],
        [[2, 3, 1], [2, 2, 0], [1, 0, 0]],
        [[2, 2, 1], [3, 1, 0], [2, 0, 0]],
        [[0, 0, 2], [3, 1, 1], [0, 0, 1]],
        [[0, 0, 2], [2, 3, 1], [0, 0, 1]],
        [[0, 0, 1], [2, 1, 3], [0, 0, 1]],
        [[3, 1, 2], [1, 2, 0], [1, 0, 0]],
        [[1, 3, 2], [2, 1, 0], [1, 0, 0]],
        [[2, 1, 3], [1, 2, 0], [2, 0, 0]],
        [[3, 2, 2], [1, 3, 0], [1, 0, 0]]
      ];
      const picked = R.sample(pool, 5);
      const target = picked[0];

      const order = R.shuffle([0, 1, 2, 3, 4]);
      const korLabels = ['가', '나', '다', '라', '마'];
      const figChoices = order.map((idx, i) => ({
        label: korLabels[i],
        grid: picked[idx]
      }));
      const correctLabel = korLabels[order.indexOf(0)];
      const wrongs = korLabels.filter(l => l !== correctLabel);
      const { choices, answer } = H.choices(R, correctLabel, wrongs);

      return {
        question: '쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼습니다. 알맞은 기호를 고르세요.',
        figure: {
          tool: 'drawCubeStackE216H',
          input: {
            grid: target,
            arrows: true,
            choices: figChoices
          }
        },
        choices,
        answer,
        solution: `각 자리에 쌓인 쌓기나무의 층수를 위에서 본 모양의 각 칸에 바르게 쓴 것은 ${correctLabel}이다.`
      };
    }
  });

  // 묶음 17 (번호 34) - 3단계: 층별로 나타낸 모양을 보고 쌓은 모양 찾기
  T.push({
    id: 'w62314',
    name: '층별로 나타낸 모양을 보고 쌓은 모양 찾기 (3단계)',
    pages: [34],
    level: 3,
    gen(R) {
      return genLayersTo3DChoice(R);
    }
  });

  // 묶음 18, 19 (번호 35, 36) - 2·3단계: 1층 모양을 보고 쌓을 수 있는 2층과 3층 모양 찾기
  function genPossibleUpperLayers(R) {
    // 1층(5~6칸) ⊃ 2층(3~4칸) ⊃ 3층(1~2칸) 이고, 나머지 2개는 1층 바깥에 칸이 있는 오답
    const sets = [
      {
        l1: [[1, 1, 1], [1, 1, 0], [1, 0, 0]],
        l2: [[1, 1, 0], [1, 1, 0], [0, 0, 0]],
        l3: [[1, 1, 0], [0, 1, 0], [0, 0, 0]],
        w1: [[0, 1, 1], [0, 1, 1], [0, 0, 0]],
        w2: [[0, 0, 0], [1, 1, 0], [1, 1, 0]]
      },
      {
        l1: [[1, 1, 1], [0, 1, 0], [0, 1, 0]],
        l2: [[1, 1, 0], [0, 1, 0], [0, 1, 0]],
        l3: [[0, 1, 0], [0, 1, 0], [0, 0, 0]],
        w1: [[1, 1, 0], [1, 0, 0], [0, 0, 0]],
        w2: [[1, 0, 0], [1, 0, 0], [1, 0, 0]]
      },
      {
        l1: [[1, 0, 0], [1, 1, 1], [1, 1, 0]],
        l2: [[1, 0, 0], [1, 1, 0], [1, 0, 0]],
        l3: [[0, 0, 0], [1, 1, 0], [0, 0, 0]],
        w1: [[1, 1, 0], [1, 1, 0], [0, 0, 0]],
        w2: [[0, 1, 1], [0, 1, 0], [0, 0, 0]]
      },
      {
        l1: [[0, 1, 1], [1, 1, 1], [0, 1, 0]],
        l2: [[0, 1, 1], [0, 1, 1], [0, 0, 0]],
        l3: [[0, 1, 0], [0, 1, 1], [0, 0, 0]],
        w1: [[1, 1, 0], [1, 0, 0], [0, 0, 0]],
        w2: [[0, 0, 0], [1, 0, 0], [1, 1, 0]]
      },
      {
        l1: [[1, 1, 0], [1, 1, 1], [0, 0, 1]],
        l2: [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
        l3: [[1, 0, 0], [0, 1, 0], [0, 0, 0]],
        w1: [[0, 1, 1], [0, 0, 1], [0, 0, 0]],
        w2: [[0, 0, 0], [1, 0, 0], [1, 1, 0]]
      },
      {
        l1: [[1, 1, 1], [1, 0, 1], [1, 0, 0]],
        l2: [[1, 1, 1], [1, 0, 0], [0, 0, 0]],
        l3: [[1, 1, 0], [1, 0, 0], [0, 0, 0]],
        w1: [[0, 1, 0], [1, 1, 0], [0, 0, 0]],
        w2: [[0, 0, 0], [0, 1, 1], [0, 0, 1]]
      }
    ];
    const s = R.pick(sets);
    const cand = R.shuffle([
      { kind: 'l2', g: s.l2 },
      { kind: 'l3', g: s.l3 },
      { kind: 'w1', g: s.w1 },
      { kind: 'w2', g: s.w2 }
    ]);
    const korLabels = ['가', '나', '다', '라'];
    const choiceItems = cand.map((c, i) => ({
      label: korLabels[i],
      grid: c.g,
      arrow: '앞'
    }));
    const l2Label = korLabels[cand.findIndex(c => c.kind === 'l2')];
    const l3Label = korLabels[cand.findIndex(c => c.kind === 'l3')];

    const correct = `㉠ ${l2Label}, ㉡ ${l3Label}`;
    const allPairs = [];
    for (const a of korLabels) {
      for (const b of korLabels) {
        if (a !== b && !(a === l2Label && b === l3Label)) {
          allPairs.push(`㉠ ${a}, ㉡ ${b}`);
        }
      }
    }
    const { choices, answer } = H.choices(R, correct, allPairs);

    return {
      question: '쌓기나무로 1층 위에 2층과 3층을 쌓으려고 합니다. 1층 모양을 보고 쌓을 수 있는 2층(㉠)과 3층(㉡)으로 알맞은 모양을 차례로 짝 지은 것을 고르세요. (단, 2층과 3층의 모양은 다릅니다.)',
      figure: {
        tool: 'drawLayerGridE216H',
        input: {
          top: [
            { label: '1층', badge: '층', grid: s.l1, arrow: '앞' }
          ],
          choices: {
            cols: 2,
            items: choiceItems
          }
        }
      },
      choices,
      answer,
      solution: `윗층의 쌓기나무는 아랫층에 쌓기나무가 있는 자리에만 놓을 수 있으므로 1층 모양에 포함되는 ${l2Label}와 ${l3Label} 중 ${l2Label}가 2층(㉠), ${l3Label}에 포함되는 ${l3Label}가 3층(㉡)이다.`
    };
  }

  T.push({
    id: 'w62315',
    name: '1층 모양을 보고 쌓을 수 있는 2층과 3층 모양 찾기 (2단계)',
    pages: [35],
    level: 2,
    gen(R) {
      return genPossibleUpperLayers(R);
    }
  });

  T.push({
    id: 'w62316',
    name: '1층 모양을 보고 쌓을 수 있는 2층과 3층 모양 찾기 (3단계)',
    pages: [36],
    level: 3,
    gen(R) {
      return genPossibleUpperLayers(R);
    }
  });

  // 묶음 21 (번호 39, 40) - 3단계: 쌓기나무 모양을 보고 위에서 본 모양 찾기
  T.push({
    id: 'w62317',
    name: '쌓기나무로 쌓은 모양을 보고 위에서 본 모양 찾기 (3단계)',
    pages: [39, 40],
    level: 3,
    gen(R) {
      return genTopDiamondChoice(R);
    }
  });

  // 묶음 22, 25 (번호 41, 42, 46, 47, 48, 49, 50) - 4단계: 입체 모양과 위에서 본 모양으로 쌓기나무 개수 구하기
  T.push({
    id: 'w62318',
    name: '입체 모양과 위에서 본 모양으로 쌓기나무 개수 구하기',
    pages: [41, 42, 46, 47, 48, 49, 50],
    level: 4,
    gen(R) {
      // 보이지 않는 뒤에 숨은 칸이 없는 명확한 3x3 높이 배열 풀
      const pool = [
        [[3, 2, 1], [1, 1, 0], [0, 0, 0]], // 8
        [[3, 2, 1], [2, 1, 0], [0, 0, 0]], // 9
        [[3, 2, 2], [1, 1, 0], [0, 0, 0]], // 9
        [[2, 3, 1], [1, 1, 1], [0, 0, 0]], // 9
        [[1, 2, 3], [1, 1, 1], [0, 0, 0]], // 9
        [[3, 2, 1], [2, 1, 0], [1, 0, 0]], // 10
        [[3, 3, 1], [2, 1, 0], [1, 0, 0]], // 11
        [[3, 2, 1], [2, 2, 1], [1, 0, 0]], // 12
        [[2, 2, 1], [2, 1, 1], [1, 1, 0]], // 11
        [[3, 1, 0], [2, 2, 1], [1, 1, 0]], // 11
        [[2, 3, 2], [1, 2, 1], [0, 1, 0]], // 12
        [[3, 2, 2], [2, 2, 1], [1, 0, 0]], // 13
        [[2, 1, 1], [1, 1, 0], [1, 0, 0]], // 7
        [[2, 2, 1], [1, 1, 0], [1, 0, 0]], // 8
        [[3, 1, 1], [2, 1, 0], [1, 1, 0]], // 10
        [[2, 3, 1], [2, 1, 1], [0, 0, 0]]  // 10
      ];
      // 앞(첫 행)·왼쪽(첫 열)에서 낮아지는 계단 모양을 더 만들어 가짓수를 늘림 (검증 병렬 B)
      const more = [];
      const rec = (i, g) => {
        if (i === 9) { const sm = g.flat().reduce((x, y) => x + y, 0); if (g[0][0] >= 2 && sm >= 7 && sm <= 13) more.push(g.map(r => r.slice())); return; }
        const r = Math.floor(i / 3), c = i % 3, mx = Math.min(3, r > 0 ? g[r - 1][c] : 3, c > 0 ? g[r][c - 1] : 3);
        for (let v = 0; v <= mx; v++) { g[r][c] = v; rec(i + 1, g); }
        g[r][c] = 0;
      };
      rec(0, [[0, 0, 0], [0, 0, 0], [0, 0, 0]]);
      const heights = R.pick(pool.concat(more));
      const topDiamond = heights.map(row => row.map(v => (v > 0 ? 1 : 0)));
      const ans = sumGrid(heights);

      return {
        question: '주어진 모양과 똑같은 모양으로 쌓는 데 필요한 쌓기나무의 개수는 몇 개인지 구하세요.',
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'single',
            left: { heights },
            topDiamond
          }
        },
        answer: ans,
        solution: `위에서 본 모양의 각 자리에 쌓인 쌓기나무의 수를 모두 더하면 $${ans}$개이다.`
      };
    }
  });

  // 묶음 23 (번호 43, 44) - 4단계: 위와 앞에서 본 모양으로 옆에서 본 모양 찾기
  T.push({
    id: 'w62319',
    name: '위와 앞에서 본 모양을 보고 옆에서 본 모양 찾기',
    pages: [43, 44],
    level: 4,
    gen(R) {
      // 쌓기나무 총 개수와 위, 앞에서 본 모양으로 옆에서 본 모양이 하나로 결정되는 배치들
      const pool = [
        [[2, 1, 0], [2, 1, 0], [1, 1, 0]], // 8개, 열최대 [2,1,0], 행최대 [2,2,1]
        [[2, 1, 0], [1, 1, 0], [1, 1, 0]], // 7개, 열최대 [2,1,0], 행최대 [2,1,1]
        [[3, 1, 0], [1, 1, 0], [1, 1, 0]], // 8개, 열최대 [3,1,0], 행최대 [3,1,1]
        [[1, 2, 0], [1, 2, 0], [1, 1, 0]], // 8개, 열최대 [1,2,0], 행최대 [2,2,1]
        [[1, 2, 1], [1, 1, 0], [1, 1, 0]], // 8개, 열최대 [1,2,1], 행최대 [2,1,1]
        [[2, 1, 1], [2, 1, 0], [1, 1, 0]], // 9개, 열최대 [2,1,1], 행최대 [2,2,1]
        [[3, 2, 0], [1, 1, 0], [1, 1, 0]], // 9개, 열최대 [3,2,0], 행최대 [3,1,1]
        [[2, 2, 1], [1, 1, 0], [1, 1, 0]]  // 9개, 열최대 [2,2,1], 행최대 [2,1,1]
      ];
      const grid = R.pick(pool);
      const count = sumGrid(grid);
      const { top, front, side } = makeViews3x3(grid);

      // 오답용 옆모양 4개 생성
      const altPools = [
        [[0, 0, 1], [0, 1, 1], [1, 1, 1]],
        [[0, 1, 1], [0, 1, 1], [1, 1, 1]],
        [[0, 0, 0], [0, 0, 1], [1, 1, 1]],
        [[0, 0, 0], [0, 1, 1], [1, 1, 1]],
        [[0, 0, 0], [1, 0, 1], [1, 1, 1]],
        [[0, 0, 1], [0, 0, 1], [1, 1, 1]],
        [[1, 0, 0], [1, 1, 0], [1, 1, 1]],
        [[0, 1, 0], [0, 1, 1], [1, 1, 1]]
      ].filter(g => !gridEq(g, side));

      const wrongGrids = R.sample(altPools, 4);
      const allGrids = [side, ...wrongGrids];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const korLabels = ['가', '나', '다', '라', '마'];
      const choiceItems = order.map((idx, i) => ({
        label: korLabels[i],
        grid: allGrids[idx]
      }));
      const correctLabel = korLabels[order.indexOf(0)];
      const wrongs = korLabels.filter(l => l !== correctLabel);
      const { choices, answer } = H.choices(R, correctLabel, wrongs);

      return {
        question: `쌓기나무 $${count}$개로 쌓은 모양을 위와 앞에서 본 모양입니다. 옆에서 본 모양으로 알맞은 기호를 고르세요.`,
        figure: {
          tool: 'drawLayerGridE216H',
          input: {
            top: [
              { label: '위', badge: '위', grid: top },
              { label: '앞', badge: '앞', grid: front }
            ],
            choices: {
              cols: 3,
              items: choiceItems
            }
          }
        },
        choices,
        answer,
        solution: `위에서 본 모양과 앞에서 본 모양, 전체 쌓기나무 개수($${count}$개)를 맞추어 각 줄의 최고 높이를 구하면 옆에서 본 모양은 ${correctLabel}이다.`
      };
    }
  });

  // 묶음 24 (번호 45) - 4단계: 위, 앞, 옆에서 본 모양을 보고 알맞은 입체 모양 고르기
  T.push({
    id: 'w62320',
    name: '위, 앞, 옆에서 본 모양과 같은 입체도형 찾기',
    pages: [45],
    level: 4,
    gen(R) {
      const pool = [
        [[0, 0, 0], [2, 1, 1], [0, 0, 0]],
        [[0, 0, 0], [1, 1, 2], [0, 0, 0]],
        [[2, 1, 0], [0, 1, 0], [0, 0, 0]],
        [[1, 2, 0], [0, 1, 0], [0, 0, 0]],
        [[1, 1, 0], [2, 0, 0], [0, 0, 0]],
        [[2, 1, 1], [1, 0, 0], [0, 0, 0]],
        [[1, 1, 2], [0, 0, 1], [0, 0, 0]],
        [[3, 1, 1], [0, 0, 0], [0, 0, 0]],
        [[1, 2, 1], [0, 1, 0], [0, 0, 0]],
        [[2, 2, 1], [0, 1, 0], [0, 0, 0]]
      ];
      const picked = R.sample(pool, 5);
      const target = picked[0];
      const { top, front, side } = makeViews3x3(target);

      const order = R.shuffle([0, 1, 2, 3, 4]);
      const korLabels = ['가', '나', '다', '라', '마'];
      const figChoices = order.map((idx, i) => ({
        label: korLabels[i],
        heights: picked[idx],
        frontArrow: true
      }));
      const correctLabel = korLabels[order.indexOf(0)];
      const wrongs = korLabels.filter(l => l !== correctLabel);
      const { choices, answer } = H.choices(R, correctLabel, wrongs);

      return {
        question: '위, 앞, 옆에서 본 모양이 다음과 같은 것을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'viewsAndChoices',
            views: { top, front, side },
            choices: figChoices
          }
        },
        choices,
        answer,
        solution: `주어진 위, 앞, 옆에서 본 모양과 각 줄의 위치·층수가 모두 일치하는 모양은 ${correctLabel}이다.`
      };
    }
  });

  // 묶음 26 (번호 51, 52) - 4단계: 입체 모양을 보고 위에서 본 모양이 될 수 없는 것 찾기
  T.push({
    id: 'w62321',
    name: '위에서 본 모양이 될 수 없는 것 찾기',
    pages: [51, 52],
    level: 4,
    gen(R) {
      // 뒤쪽(r=0, c=0)이 앞쪽 높은 기둥(r=1,c=1 등)에 가려져 있을 수도 있고 없을 수도 있는 입체 모양
      // 보이는 칸들은 반드시 있어야 하고, 가려진 칸(0,0)은 0 또는 1 가능.
      // 될 수 없는 모양은 보이는 칸이 빠졌거나 보이지 않는 엉뚱한 자리에 칸이 있는 모양.
      const cases = [
        {
          // 앞쪽/옆쪽이 높아서 (0,0) 또는 (0,1) 뒷자리가 가려질 수 있는 3x3 모양들
          heights: [[1, 3, 2], [2, 2, 1], [0, 1, 1]],
          valid: [
            [[1, 1, 1], [1, 1, 1], [0, 1, 1]],
            [[0, 1, 1], [1, 1, 1], [0, 1, 1]],
            [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
            [[0, 1, 1], [1, 1, 1], [1, 1, 1]]
          ],
          invalid: [
            [[1, 1, 0], [1, 1, 1], [0, 1, 1]], // 보이는 (0,2) 자리가 빠짐
            [[1, 1, 1], [0, 1, 1], [0, 1, 1]], // 보이는 (1,0) 자리가 빠짐
            [[1, 1, 1], [1, 1, 1], [0, 0, 1]]  // 보이는 (2,1) 자리가 빠짐
          ]
        },
        {
          heights: [[1, 2, 3], [2, 3, 1], [1, 1, 0]],
          valid: [
            [[1, 1, 1], [1, 1, 1], [1, 1, 0]],
            [[0, 1, 1], [1, 1, 1], [1, 1, 0]],
            [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
            [[0, 1, 1], [1, 1, 1], [1, 1, 1]]
          ],
          invalid: [
            [[1, 1, 1], [1, 1, 0], [1, 1, 0]], // 보이는 (1,2) 자리가 빠짐
            [[1, 1, 1], [1, 1, 1], [0, 1, 0]], // 보이는 (2,0) 자리가 빠짐
            [[1, 0, 1], [1, 1, 1], [1, 1, 0]]  // 보이는 (0,1) 자리가 빠짐
          ]
        },
        {
          heights: [[1, 3, 1], [3, 2, 1], [1, 1, 0]],
          valid: [
            [[1, 1, 1], [1, 1, 1], [1, 1, 0]],
            [[0, 1, 1], [1, 1, 1], [1, 1, 0]],
            [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
            [[0, 1, 1], [1, 1, 1], [1, 1, 1]]
          ],
          invalid: [
            [[1, 1, 1], [1, 1, 1], [1, 0, 0]], // 보이는 (2,1) 빠짐
            [[1, 1, 0], [1, 1, 1], [1, 1, 0]], // 보이는 (0,2) 빠짐
            [[0, 1, 1], [0, 1, 1], [1, 1, 0]]  // 보이는 (1,0) 빠짐
          ]
        },
        {
          heights: [[1, 2, 2], [2, 3, 2], [0, 1, 1]],
          valid: [
            [[1, 1, 1], [1, 1, 1], [0, 1, 1]],
            [[0, 1, 1], [1, 1, 1], [0, 1, 1]],
            [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
            [[0, 1, 1], [1, 1, 1], [1, 1, 1]]
          ],
          invalid: [
            [[1, 1, 1], [1, 1, 1], [0, 1, 0]], // 보이는 (2,2) 빠짐
            [[1, 1, 1], [0, 1, 1], [0, 1, 1]], // 보이는 (1,0) 빠짐
            [[0, 0, 1], [1, 1, 1], [0, 1, 1]]  // 보이는 (0,1) 빠짐
          ]
        }
      ];

      const cs = R.pick(cases);
      const badGrid = R.pick(cs.invalid);
      const allGrids = [badGrid, ...cs.valid];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const korLabels = ['가', '나', '다', '라', '마'];
      const figChoices = order.map((idx, i) => ({
        label: korLabels[i],
        type: 'diamond',
        grid: allGrids[idx]
      }));
      const correctLabel = korLabels[order.indexOf(0)];
      const wrongs = korLabels.filter(l => l !== correctLabel);
      const { choices, answer } = H.choices(R, correctLabel, wrongs);

      return {
        question: '다음 모양을 보고 위에서 본 모양이 될 수 없는 것을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'single',
            left: { heights: cs.heights },
            choices: figChoices
          }
        },
        choices,
        answer,
        solution: `앞에서 보이는 자리에 있는 쌓기나무가 위에서 본 모양에 빠져 있으므로 위에서 본 모양이 될 수 없는 것은 ${correctLabel}이다.`
      };
    }
  });

  // 묶음 27 (번호 53, 54) - 4단계: 쌓기나무의 개수가 여러 가지 나올 수 있는 모양 찾기
  T.push({
    id: 'w62322',
    name: '쌓기나무의 개수가 여러 가지로 나오는 모양 찾기',
    pages: [53, 54],
    level: 4,
    gen(R) {
      // 정답(모호함): 뒤쪽 칸(0,0)이 위에서 본 모양에 색칠되어 있고 앞쪽 높은 기둥(2~3층)에 가려져 1개인지 2개인지 알 수 없는 모양
      const ambigPool = [
        [[1, 3, 0], [3, 2, 0], [0, 0, 0]], // (0,0)이 (0,1)=3, (1,0)=3 뒤에 가려짐 (위 모양에는 (0,0)=1 표시)
        [[1, 3, 2], [3, 2, 1], [0, 0, 0]],
        [[1, 2, 0], [2, 3, 0], [0, 0, 0]], // (0,0)이 (1,1)=3 뒤에 가려짐
        [[1, 3, 1], [2, 3, 1], [1, 1, 0]],
        [[1, 2, 2], [3, 3, 1], [1, 0, 0]]
      ];
      // 오답(확정됨): 뒤쪽이 가장 높고 앞쪽이 낮아서 모든 칸의 높이가 한눈에 보이는 모양
      const clearPool = [
        [[3, 2, 1], [1, 1, 0], [0, 0, 0]],
        [[3, 3, 2], [1, 1, 1], [0, 0, 0]],
        [[2, 2, 1], [1, 1, 0], [1, 0, 0]],
        [[3, 2, 0], [2, 1, 0], [1, 1, 0]],
        [[3, 2, 2], [2, 1, 1], [1, 0, 0]],
        [[2, 3, 2], [1, 1, 1], [0, 1, 0]]
      ];

      const ambigH = R.pick(ambigPool);
      const clearHs = R.sample(clearPool, 4);
      const allH = [ambigH, ...clearHs];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const korLabels = ['가', '나', '다', '라', '마'];

      const items = order.map((idx, i) => {
        const h = allH[idx];
        const td = h.map(row => row.map(v => (v > 0 ? 1 : 0)));
        return {
          label: korLabels[i],
          heights: h,
          topDiamond: td
        };
      });

      const correctLabel = korLabels[order.indexOf(0)];
      const wrongs = korLabels.filter(l => l !== correctLabel);
      const { choices, answer } = H.choices(R, correctLabel, wrongs);

      return {
        question: '쌓기나무로 쌓은 모양과 위에서 본 모양입니다. 쌓기나무의 개수가 여러 가지로 나올 수 있는 모양을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'pairs',
            items
          }
        },
        choices,
        answer,
        solution: `${correctLabel}는 앞쪽의 높은 쌓기나무 뒤에 가려진 자리에 쌓기나무가 몇 개 쌓여 있는지 알 수 없으므로 쌓기나무의 개수가 여러 가지로 나올 수 있다.`
      };
    }
  });

  return {
    unit: 'w623',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w623',e)}}
