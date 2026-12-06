// ---- w217
if(!CALLS['w217']){CALLS['w217']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1) + 묶음 5 (번호 7): 2단계
  T.push({
    id: 'w21701',
    name: '무늬에서 반복되는 색의 규칙 찾기 (빈칸 채우기)',
    pages: [1, 7],
    level: 2,
    gen(R) {
      const palette = [
        ['빨강', '초록', '노랑', '빨간', '초록', '노란'],
        ['파랑', '노랑', '분홍', '파란', '노란', '분홍'],
        ['초록', '노랑', '파랑', '초록', '노란', '파란'],
        ['분홍', '파랑', '초록', '분홍', '파란', '초록'],
        ['노랑', '빨강', '파랑', '노란', '빨간', '파란'],
        ['보라', '노랑', '초록', '보라', '노란', '초록']
      ];
      const p = R.pick(palette);
      const perm = R.shuffle([0, 1, 2]);
      const c = perm.map(i => p[i]);
      const cname = perm.map(i => p[i + 3]);

      const row1 = [], row2 = [];
      const offset = R.pick([1, 2]);
      for (let i = 0; i < 8; i++) {
        row1.push({ shape: 'circle', color: c[i % 3] });
        row2.push({ shape: 'circle', color: c[(i + offset) % 3] });
      }

      const figure = {
        tool: 'drawPatternGridE59H',
        input: {
          mode: 'grid',
          callouts: [
            { col: 0, text: cname[0] + '색' },
            { col: 1, text: cname[1] + '색' },
            { col: 2, text: cname[2] + '색' }
          ],
          rows: [row1, row2],
          ruleLines: [`${cname[0]}색, ㉠색, ㉡색이 반복되는 규칙이 있습니다.`]
        }
      };

      const correct = `${cname[1]}, ${cname[2]}`;
      const allColors = ['빨간', '초록', '노란', '파란', '분홍', '보라'];
      const other = allColors.filter(x => !cname.includes(x));
      const wrongs = [
        `${cname[2]}, ${cname[1]}`,
        `${cname[0]}, ${cname[1]}`,
        `${cname[1]}, ${cname[0]}`,
        `${cname[2]}, ${cname[0]}`,
        `${cname[1]}, ${other[0]}`,
        `${other[0]}, ${cname[2]}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '무늬에서 규칙을 찾아 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `첫째 줄을 보면 ${cname[0]}색, ${cname[1]}색, ${cname[2]}색이 반복되므로 ㉠은 ${cname[1]}, ㉡은 ${cname[2]}이다.`
      };
    }
  });

  // 묶음 1 (번호 2): 2단계
  T.push({
    id: 'w21702',
    name: '단추 무늬에서 반복되는 색 고르기',
    pages: [2],
    level: 2,
    gen(R) {
      const sets = [
        { c: ['노랑', '분홍', '초록'], n: ['노란색', '분홍색', '초록색'] },
        { c: ['빨강', '파랑', '노랑'], n: ['빨간색', '파란색', '노란색'] },
        { c: ['파랑', '노랑', '보라'], n: ['파란색', '노란색', '보라색'] },
        { c: ['분홍', '초록', '파랑'], n: ['분홍색', '초록색', '파란색'] },
        { c: ['초록', '노랑', '빨강'], n: ['초록색', '노란색', '빨간색'] }
      ];
      const s = R.pick(sets);
      const patTypes = [
        [0, 1, 2, 2],
        [0, 1, 1, 2],
        [0, 0, 1, 2],
        [0, 1, 2, 0]
      ];
      const pat = R.pick(patTypes);
      const row = [];
      for (let i = 0; i < 12; i++) {
        row.push({ shape: 'circle', color: s.c[pat[i % 4]] });
      }

      const figure = {
        tool: 'drawPatternGridE59H',
        input: {
          mode: 'grid',
          rows: [row]
        }
      };

      const correct = pat.map(i => s.n[i]).join(', ');
      const wrongs = [
        [s.n[0], s.n[1], s.n[2]].join(', '),
        [s.n[1], s.n[2], s.n[0]].join(', '),
        [s.n[0], s.n[2], s.n[1], s.n[2]].join(', '),
        [s.n[0], s.n[1], s.n[2], s.n[1]].join(', '),
        [s.n[1], s.n[0], s.n[2], s.n[2]].join(', '),
        [s.n[2], s.n[1], s.n[0]].join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '반복되는 색으로 알맞은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `${correct}이 되풀이되므로 반복되는 색은 ${correct}이다.`
      };
    }
  });

  // 묶음 2 (번호 3): 2단계
  T.push({
    id: 'w21703',
    name: '규칙을 찾아 빈칸에 알맞은 모양 고르기 (1줄)',
    pages: [3],
    level: 2,
    gen(R) {
      const shapes = [
        { s: 'heart', n: '하트' },
        { s: 'diamond', n: '마름모' },
        { s: 'star', n: '별' },
        { s: 'circle', n: '동그라미' },
        { s: 'tri', n: '세모' },
        { s: 'square', n: '네모' }
      ];
      const colors = [
        { c: '분홍', n: '분홍색' },
        { c: '초록', n: '초록색' },
        { c: '파랑', n: '파란색' },
        { c: '노랑', n: '노란색' },
        { c: '보라', n: '보라색' }
      ];
      const shPick = R.sample(shapes, 3);
      const colPick = R.sample(colors, 2);
      const mainColor = colPick[0];
      const subColor = colPick[1];

      const patLen = R.pick([2, 3]);
      const pat = patLen === 2 ? [shPick[0], shPick[1]] : [shPick[0], shPick[1], shPick[1]];
      const row = [];
      for (let i = 0; i < 6; i++) {
        row.push({ shape: pat[i % pat.length].s, color: mainColor.c });
      }
      row.push({ shape: 'blank', text: '㉠' });

      const ansShape = pat[6 % pat.length];
      const choiceItems = [
        { shape: ansShape.s, color: mainColor.c, label: `${mainColor.n} ${ansShape.n}` },
        { shape: shPick[0].s === ansShape.s ? shPick[1].s : shPick[0].s, color: mainColor.c, label: `${mainColor.n} ${shPick[0].s === ansShape.s ? shPick[1].n : shPick[0].n}` },
        { shape: shPick[2].s, color: mainColor.c, label: `${mainColor.n} ${shPick[2].n}` },
        { shape: ansShape.s, color: subColor.c, label: `${subColor.n} ${ansShape.n}` },
        { shape: shPick[2].s, color: subColor.c, label: `${subColor.n} ${shPick[2].n}` }
      ];
      const idx = R.shuffle([0, 1, 2, 3, 4]);
      const figChoices = idx.map(i => ({ shape: choiceItems[i].shape, color: choiceItems[i].color }));
      const answer = idx.indexOf(0) + 1;

      const figure = {
        tool: 'drawPatternGridE59H',
        input: {
          mode: 'grid',
          rows: [row],
          choices: figChoices
        }
      };

      const patDesc = pat.map(x => `${mainColor.n} ${x.n}`).join(', ');
      return {
        question: '규칙을 찾아 ㉠에 알맞은 모양을 고르세요.',
        figure,
        choices: ['①', '②', '③', '④', '⑤'],
        answer,
        solution: `${patDesc}${H.josa(patDesc, '이가')} 반복되므로 ㉠에 알맞은 모양은 ${choiceItems[0].label}인 ${['①', '②', '③', '④', '⑤'][answer - 1]}이다.`
      };
    }
  });

  // 묶음 3 (번호 4): 3단계
  T.push({
    id: 'w21704',
    name: '규칙을 찾아 빈칸 2개에 알맞은 모양 고르기 (2차원)',
    pages: [4],
    level: 3,
    gen(R) {
      const shapes = [
        { s: 'circle', n: '동그라미' },
        { s: 'diamond', n: '마름모' },
        { s: 'star', n: '별' },
        { s: 'heart', n: '하트' },
        { s: 'tri', n: '세모' },
        { s: 'square', n: '네모' }
      ];
      const colors = ['초록', '파랑', '분홍', '보라', '노랑'];
      const col = R.pick(colors);
      const sp = R.sample(shapes, 3);

      const shift = R.pick([1, 2]);
      const rows = [];
      for (let r = 0; r < 3; r++) {
        const row = [];
        for (let c = 0; c < 7; c++) {
          if (r === 2 && c === 5) row.push({ shape: 'blank', text: '㉠' });
          else if (r === 2 && c === 6) row.push({ shape: 'blank', text: '㉡' });
          else row.push({ shape: sp[(c + r * shift) % 3].s, color: col });
        }
        rows.push(row);
      }

      const ansA = sp[(5 + 2 * shift) % 3];
      const ansB = sp[(6 + 2 * shift) % 3];

      const allPairs = [
        [ansA, ansB],
        [ansB, ansA],
        [sp[0], sp[0]],
        [sp[1], sp[1]],
        [sp[2], sp[2]],
        [ansA, sp.find(x => x !== ansA && x !== ansB)],
        [sp.find(x => x !== ansA && x !== ansB), ansB]
      ];
      const uniquePairs = [];
      const seen = new Set();
      for (const p of allPairs) {
        const k = p[0].s + '_' + p[1].s;
        if (!seen.has(k)) {
          seen.add(k);
          uniquePairs.push(p);
        }
        if (uniquePairs.length === 5) break;
      }

      const order = R.shuffle([0, 1, 2, 3, 4]);
      const figChoices = order.map(i => [
        { shape: uniquePairs[i][0].s, color: col },
        { shape: uniquePairs[i][1].s, color: col }
      ]);
      const answer = order.indexOf(0) + 1;

      const figure = {
        tool: 'drawPatternGridE59H',
        input: {
          mode: 'grid',
          boxed: true,
          rows,
          choices: figChoices
        }
      };

      const thirdOrder = [sp[(2 * shift) % 3].n, sp[(1 + 2 * shift) % 3].n, sp[(2 + 2 * shift) % 3].n].join(', ');
      return {
        question: '그림을 보고 규칙을 찾아 ㉠, ㉡에 알맞은 모양을 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ['①', '②', '③', '④', '⑤'],
        answer,
        solution: `셋째 줄은 ${thirdOrder}${H.josa(thirdOrder, '이가')} 반복되므로 ㉠에는 ${ansA.n}, ㉡에는 ${ansB.n}${H.josa(ansB.n, '이가')} 들어가야 한다.`
      };
    }
  });

  // 묶음 4 (번호 5, 6): 4단계
  T.push({
    id: 'w21705',
    name: '무늬의 규칙을 수로 바꾸어 나타내기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const modeType = R.pick(['suits', 'circles']);
      let items, descText;
      if (modeType === 'suits') {
        const colors = ['초록', '파랑', '보라', '분홍'];
        const col = R.pick(colors);
        const suitPool = [
          { shape: 'club', color: col, name: '♣' },
          { shape: 'spade', color: col, name: '♠' },
          { shape: 'heart', color: col, name: '♥' }
        ];
        items = R.shuffle(suitPool);
        descText = `${items[0].name}은 $1$, ${items[1].name}은 $2$, ${items[2].name}은 $3$으로`;
      } else {
        const colPool = [
          { shape: 'circle', color: '초록', name: '초록색 동그라미' },
          { shape: 'circle', color: '보라', name: '보라색 동그라미' },
          { shape: 'circle', color: '파랑', name: '파란색 동그라미' },
          { shape: 'circle', color: '분홍', name: '분홍색 동그라미' },
          { shape: 'circle', color: '노랑', name: '노란색 동그라미' }
        ];
        items = R.sample(colPool, 3);
        descText = `${items[0].name}는 $1$, ${items[1].name}는 $2$, ${items[2].name}는 $3$으로`;
      }

      const R_CNT = R.pick([3, 4]);
      const C_CNT = 7;
      const shift = R.pick([1, 2]);

      const rows = [];
      const numVal = [];
      for (let r = 0; r < R_CNT; r++) {
        const row = [];
        const nRow = [];
        for (let c = 0; c < C_CNT; c++) {
          const idx = (c + r * shift) % 3;
          row.push({ shape: items[idx].shape, color: items[idx].color });
          nRow.push(idx + 1);
        }
        rows.push(row);
        numVal.push(nRow);
      }

      // 3 positions for ㉠, ㉡, ㉢
      const posOptions = [
        [[0, 5], [1, 2], [2, 5]],
        [[1, 6], [2, 4], [R_CNT - 1, 6]],
        [[0, 6], [1, 3], [2, 5]],
        [[0, 4], [1, 5], [2, 6]]
      ];
      const pos = R.pick(posOptions);
      const ansA = numVal[pos[0][0]][pos[0][1]];
      const ansB = numVal[pos[1][0]][pos[1][1]];
      const ansC = numVal[pos[2][0]][pos[2][1]];

      const numGrid = [];
      for (let r = 0; r < R_CNT; r++) {
        const nr = [];
        for (let c = 0; c < C_CNT; c++) {
          if (r === pos[0][0] && c === pos[0][1]) nr.push('㉠');
          else if (r === pos[1][0] && c === pos[1][1]) nr.push('㉡');
          else if (r === pos[2][0] && c === pos[2][1]) nr.push('㉢');
          else if (r === 0 && c < 5) nr.push(numVal[r][c]);
          else if (r > 0 && c < 4 && R_CNT === 4) nr.push(numVal[r][c]);
          else nr.push('');
        }
        numGrid.push(nr);
      }

      const figure = {
        tool: 'drawPatternGridE59H',
        input: {
          mode: 'convert',
          rows,
          numGrid
        }
      };

      const correct = `${ansA}, ${ansB}, ${ansC}`;
      const wrongs = [];
      for (let a = 1; a <= 3; a++) {
        for (let b = 1; b <= 3; b++) {
          for (let c = 1; c <= 3; c++) {
            const s = `${a}, ${b}, ${c}`;
            if (s !== correct) wrongs.push(s);
          }
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));

      return {
        question: `그림을 보고 규칙을 찾아 ${descText} 바꾸어 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `무늬를 수로 바꾸면 첫째 줄은 $1, 2, 3$이 반복되고 아래 줄로 내려갈수록 시작하는 수가 달라진다. 따라서 ㉠은 $${ansA}$, ㉡은 $${ansB}$, ㉢은 $${ansC}$이다.`
      };
    }
  });

  // 묶음 6 (번호 8): 3단계
  T.push({
    id: 'w21706',
    name: '사각형 타일 무늬의 규칙 설명 고르기',
    pages: [8],
    level: 3,
    gen(R) {
      const colorSets = [
        { c: ['흰색', '갈색', '회색'], n: ['흰색', '갈색', '회색'] },
        { c: ['노랑', '파랑', '분홍'], n: ['노란색', '파란색', '분홍색'] },
        { c: ['초록', '흰색', '노랑'], n: ['초록색', '흰색', '노란색'] },
        { c: ['분홍', '보라', '흰색'], n: ['분홍색', '보라색', '흰색'] },
        { c: ['파랑', '노랑', '초록'], n: ['파란색', '노란색', '초록색'] }
      ];
      const cs = R.pick(colorSets);
      const perm = R.shuffle([0, 1, 2]);
      const c = perm.map(i => cs.c[i]);
      const n = perm.map(i => cs.n[i]);

      const patTypes = [
        [0, 1, 0, 2], // A, B, A, C
        [0, 1, 2, 1], // A, B, C, B
        [0, 1, 2]     // A, B, C
      ];
      const pat = R.pick(patTypes);
      const len = pat.length;
      const shift = R.pick([1, len - 1]);

      const rows = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let col = 0; col < 7; col++) {
          row.push(c[pat[(col + r * shift) % len]]);
        }
        rows.push(row);
      }

      const figure = {
        tool: 'drawPatternGridE59H',
        input: {
          mode: 'grid',
          bordered: true,
          rows
        }
      };

      const patNames = pat.map(i => n[i]).join(', ');
      const correct = `가로로 ${patNames}이 반복되는 규칙이 있습니다.`;
      const altPats = [
        [n[0], n[1], n[2]].join(', '),
        [n[0], n[2], n[1]].join(', '),
        [n[0], n[1], n[0], n[2]].join(', '),
        [n[0], n[2], n[0], n[1]].join(', '),
        [n[0], n[1], n[2], n[1]].join(', '),
        [n[1], n[0], n[2], n[0]].join(', '),
        [n[2], n[1], n[0]].join(', ')
      ].filter(s => s !== patNames);

      const wrongs = altPats.map(s => `가로로 ${s}이 반복되는 규칙이 있습니다.`);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '무늬의 규칙을 바르게 설명한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `첫째 줄을 가로로 살펴보면 ${patNames}이 반복되는 규칙이 있다.`
      };
    }
  });

  // 묶음 7 (번호 9): 4단계
  T.push({
    id: 'w21707',
    name: '삼각형 안의 점의 위치 규칙 찾기 (빈칸 2개)',
    pages: [9],
    level: 4,
    gen(R) {
      const colors = ['하늘', '노랑', '분홍', '파랑', '초록'];
      const color = R.pick(colors);
      // dotPos: 0(위), 1(오른쪽아래), 2(왼쪽아래)
      const legendOrder = R.shuffle([0, 1, 2]);
      const labels = ['가', '나', '다'];
      const legend = [
        { label: '가', pos: legendOrder[0] },
        { label: '나', pos: legendOrder[1] },
        { label: '다', pos: legendOrder[2] }
      ];

      const startPos = R.int(0, 2);
      const step = R.pick([1, 2]); // 1: 시계방향, 2: 반시계방향
      const seqPos = [];
      for (let i = 0; i < 8; i++) {
        seqPos.push((startPos + i * step) % 3);
      }

      const items = [];
      for (let i = 0; i < 6; i++) {
        items.push({ dotPos: seqPos[i] });
      }
      items.push({ label: '㉠' });
      items.push({ label: '㉡' });

      const figure = {
        tool: 'drawGeoPatternE59H',
        input: {
          mode: 'triDots',
          sub: 'zigzag',
          color,
          items: items.map(x => x.label || [0, 2, 1][x.dotPos]),
          legend: legend.map(l => ({ label: l.label, pos: [0, 2, 1][l.pos] }))
        }
      };

      const posToLabel = (p) => labels[legendOrder.indexOf(p)];
      const ansA = posToLabel(seqPos[6]);
      const ansB = posToLabel(seqPos[7]);
      const correct = `㉠ ${ansA}, ㉡ ${ansB}`;

      const wrongs = [];
      for (const a of labels) {
        for (const b of labels) {
          const s = `㉠ ${a}, ㉡ ${b}`;
          if (s !== correct) wrongs.push(s);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));

      const dirStr = step === 1 ? '시계 방향' : '시계 반대 방향';
      return {
        question: '규칙을 찾아 삼각형 안에 점을 알맞게 그리려고 합니다. <보기>에서 ㉠, ㉡에 알맞은 모양을 찾아 기호를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `삼각형 안의 점이 ${dirStr}으로 한 칸씩 옮겨지는 규칙이므로 ㉠에는 ${ansA}, ㉡에는 ${ansB}가 알맞다.`
      };
    }
  });

  // 묶음 8 (번호 10): 3단계
  T.push({
    id: 'w21708',
    name: '삼각형 안의 점의 위치 규칙 찾기 (빈칸 1개)',
    pages: [10],
    level: 3,
    gen(R) {
      const colors = ['초록', '하늘', '파랑', '분홍', '보라'];
      const color = R.pick(colors);
      const legendOrder = R.shuffle([0, 1, 2]);
      const labels = ['가', '나', '다'];
      const legend = [
        { label: '가', pos: legendOrder[0] },
        { label: '나', pos: legendOrder[1] },
        { label: '다', pos: legendOrder[2] }
      ];

      const startPos = R.int(0, 2);
      const step = R.pick([1, 2]);
      const blankIdx = R.int(5, 7);

      const items = [];
      for (let i = 0; i < 8; i++) {
        if (i === blankIdx) items.push({ label: '㉠' });
        else items.push({ dotPos: (startPos + i * step) % 3 });
      }

      const figure = {
        tool: 'drawGeoPatternE59H',
        input: {
          mode: 'triDots',
          sub: 'zigzag',
          color,
          items: items.map(x => x.label || [0, 2, 1][x.dotPos]),
          legend: legend.map(l => ({ label: l.label, pos: [0, 2, 1][l.pos] }))
        }
      };

      const ansPos = (startPos + blankIdx * step) % 3;
      const ansLabel = labels[legendOrder.indexOf(ansPos)];
      const posNames = ['위쪽', '오른쪽 아래', '왼쪽 아래'];
      const correct = `${ansLabel} (${posNames[ansPos]}에 점이 있는 삼각형)`;

      const wrongs = [];
      for (let i = 0; i < 3; i++) {
        const l = labels[i];
        const p = legendOrder[i];
        if (l !== ansLabel) {
          wrongs.push(`${l} (${posNames[p]}에 점이 있는 삼각형)`);
        }
      }
      // 5지선다를 위해 설명 조합 오답 추가
      for (let i = 0; i < 3; i++) {
        const l = labels[i];
        const wrongP = (legendOrder[i] + 1) % 3;
        wrongs.push(`${l} (${posNames[wrongP]}에 점이 있는 삼각형)`);
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      const dirStr = step === 1 ? '시계 방향' : '시계 반대 방향';

      return {
        question: '규칙을 찾아 삼각형 안에 점을 알맞게 그리려고 합니다. <보기>에서 ㉠에 알맞은 모양을 고르세요.',
        figure,
        choices,
        answer,
        solution: `삼각형 안의 점이 ${dirStr}으로 돌아가며 찍히는 규칙이므로 ㉠에 알맞은 모양은 ${ansLabel}이다.`
      };
    }
  });

  // 묶음 9 (번호 11): 4단계
  T.push({
    id: 'w21709',
    name: '<보기>와 같은 규칙으로 색칠된 모양 고르기 (4등분)',
    pages: [11],
    level: 4,
    gen(R) {
      const colors = ['파랑', '분홍', '초록', '노랑', '보라'];
      const [c1, c2] = R.sample(colors, 2);
      const types = R.pick([
        ['circle', 'hbar'],
        ['hbar', 'circle']
      ]);

      const patList = [
        { counts: [1, 2, 3, 4, 1, 2], desc: '색칠한 칸이 $1$칸, $2$칸, $3$칸, $4$칸이 반복되는 규칙' },
        { counts: [4, 3, 2, 1, 4, 3], desc: '색칠한 칸이 $4$칸, $3$칸, $2$칸, $1$칸이 반복되는 규칙' },
        { counts: [1, 3, 2, 4, 1, 3], desc: '색칠한 칸이 $1$칸, $3$칸, $2$칸, $4$칸이 반복되는 규칙' },
        { counts: [2, 3, 4, 2, 3, 4], desc: '색칠한 칸이 $2$칸, $3$칸, $4$칸이 반복되는 규칙' }
      ];
      const pat = R.pick(patList);
      const blankIdx = R.int(3, 5);
      const ansCount = pat.counts[blankIdx];

      const seqCounts = pat.counts.map((v, i) => (i === blankIdx ? 'blank' : v));

      const choicePool = [
        { count: ansCount },
        { count: (ansCount % 4) + 1 },
        { count: ((ansCount + 1) % 4) + 1 },
        { count: ((ansCount + 2) % 4) + 1 },
        { count: 0 }
      ];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const figChoices = order.map(i => choicePool[i]);
      const answer = order.indexOf(0) + 1;

      const figure = {
        tool: 'drawGeoPatternE59H',
        input: {
          mode: 'fractionSeq',
          example: { type: types[0], color: c1, counts: pat.counts },
          seq: { type: types[1], color: c2, counts: seqCounts },
          choices: figChoices.map(c => c.count)
        }
      };

      return {
        question: '<보기>와 같은 규칙에 따라 빈 곳에 알맞은 모양을 고르세요.',
        figure,
        choices: ['①', '②', '③', '④', '⑤'],
        answer,
        solution: `<보기>는 ${pat.desc}이므로 빈 곳에는 $${ansCount}$칸 색칠된 ${['①', '②', '③', '④', '⑤'][answer - 1]}이 알맞다.`
      };
    }
  });

  // 묶음 10 (번호 12): 3단계
  T.push({
    id: 'w21710',
    name: '<보기>와 같은 규칙으로 색칠된 원 모양 고르기',
    pages: [12],
    level: 3,
    gen(R) {
      const colors = ['초록', '분홍', '파랑', '노랑', '보라'];
      const [c1, c2] = R.sample(colors, 2);

      const patList = [
        { counts: [1, 2, 3, 1, 2, 3], desc: '$1$칸, $2$칸, $3$칸이 반복되는 규칙' },
        { counts: [1, 2, 4, 1, 2, 4], desc: '$1$칸, $2$칸, $4$칸이 반복되는 규칙' },
        { counts: [3, 2, 1, 3, 2, 1], desc: '$3$칸, $2$칸, $1$칸이 반복되는 규칙' },
        { counts: [2, 3, 1, 2, 3, 1], desc: '$2$칸, $3$칸, $1$칸이 반복되는 규칙' },
        { counts: [1, 3, 2, 1, 3, 2], desc: '$1$칸, $3$칸, $2$칸이 반복되는 규칙' }
      ];
      const pat = R.pick(patList);
      const blankIdx = R.int(3, 5);
      const ansCount = pat.counts[blankIdx];

      const seqCounts = pat.counts.map((v, i) => (i === blankIdx ? 'blank' : v));

      const choicePool = [
        { count: ansCount },
        { count: (ansCount % 4) + 1 },
        { count: ((ansCount + 1) % 4) + 1 },
        { count: ((ansCount + 2) % 4) + 1 },
        { count: 0 }
      ];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const figChoices = order.map(i => choicePool[i]);
      const answer = order.indexOf(0) + 1;

      const figure = {
        tool: 'drawGeoPatternE59H',
        input: {
          mode: 'fractionSeq',
          example: { type: 'vbar', color: c1, counts: pat.counts },
          seq: { type: 'circle', color: c2, counts: seqCounts },
          choices: figChoices.map(c => c.count)
        }
      };

      return {
        question: '<보기>와 같은 규칙에 따라 도형을 그린 것입니다. 빈 곳에 알맞은 모양을 고르세요.',
        figure,
        choices: ['①', '②', '③', '④', '⑤'],
        answer,
        solution: `<보기>는 색칠한 부분이 ${pat.desc}이므로 빈 곳에는 $${ansCount}$칸 색칠된 ${['①', '②', '③', '④', '⑤'][answer - 1]}이 알맞다.`
      };
    }
  });

  // 묶음 11 (번호 13): 4단계
  T.push({
    id: 'w21711',
    name: '구슬 목걸이의 규칙 찾아 빈 곳에 알맞은 색 고르기',
    pages: [13],
    level: 4,
    gen(R) {
      const names = ['준우', '민서', '지호', '하은', '서준', '유나'];
      const person = R.pick(names);
      const colorSets = [
        { c: ['파랑', '노랑', '빨강'], n: ['파란색', '노란색', '빨간색'] },
        { c: ['초록', '노랑', '분홍'], n: ['초록색', '노란색', '분홍색'] },
        { c: ['빨강', '파랑', '초록'], n: ['빨간색', '파란색', '초록색'] },
        { c: ['보라', '노랑', '파랑'], n: ['보라색', '노란색', '파란색'] }
      ];
      const cs = R.pick(colorSets);
      const perm = R.shuffle([0, 1, 2]);
      const c = perm.map(i => cs.c[i]);
      const n = perm.map(i => cs.n[i]);

      const patTypes = [
        [0, 1, 2],       // 3개 주기 (18 % 3 === 0)
        [0, 0, 1, 2],    // 4개 주기 (18개)
        [0, 1, 1, 2],
        [0, 1, 2, 2]
      ];
      const pat = R.pick(patTypes);
      const fullColors = [];
      const fullNames = [];
      for (let i = 0; i < 18; i++) {
        const idx = pat[i % pat.length];
        fullColors.push(c[idx]);
        fullNames.push(n[idx]);
      }

      const blankPositions = R.pick([
        [5, 8],
        [6, 11],
        [7, 13],
        [8, 15],
        [6, 14]
      ]);

      const beads = fullColors.map((col, i) => {
        if (i === blankPositions[0]) return { label: '㉠' };
        if (i === blankPositions[1]) return { label: '㉡' };
        return col;
      });

      const figure = {
        tool: 'drawPatternGridE59H',
        input: {
          mode: 'necklace',
          beads
        }
      };

      const ansA = fullNames[blankPositions[0]];
      const ansB = fullNames[blankPositions[1]];
      const correct = `㉠ ${ansA}, ㉡ ${ansB}`;

      const wrongs = [];
      for (const a of n) {
        for (const b of n) {
          const s = `㉠ ${a}, ㉡ ${b}`;
          if (s !== correct) wrongs.push(s);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));
      const patDesc = pat.map(i => n[i]).join(', ');

      return {
        question: `${person}${H.josa(person, '이가')} 규칙을 정해 구슬을 끼워서 목걸이를 만들었습니다. ㉠, ㉡에 알맞은 색을 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `화살표 방향으로 ${patDesc} 구슬이 반복되는 규칙이므로 ㉠은 ${ansA}, ㉡은 ${ansB}이다.`
      };
    }
  });

  // 묶음 12 (번호 14): 3단계
  T.push({
    id: 'w21712',
    name: '구슬 줄에서 규칙을 찾아 빈칸 2개 색 고르기',
    pages: [14],
    level: 3,
    gen(R) {
      const colorSets = [
        { c: ['파랑', '노랑', '보라'], n: ['파란색', '노란색', '보라색'] },
        { c: ['빨강', '초록', '노랑'], n: ['빨간색', '초록색', '노란색'] },
        { c: ['분홍', '파랑', '노랑'], n: ['분홍색', '파란색', '노란색'] },
        { c: ['초록', '보라', '노랑'], n: ['초록색', '보라색', '노란색'] }
      ];
      const cs = R.pick(colorSets);
      const perm = R.shuffle([0, 1, 2]);
      const c = perm.map(i => cs.c[i]);
      const n = perm.map(i => cs.n[i]);

      // top 7개, bottom 7개(오른쪽 2개가 ㉠, ㉡). 곡선으로 이어지므로 top 0..6 -> bottom 6..0 또는 줄별 규칙
      // 원본 14번: 위줄 파-노-보-파-노-보-파, 아래줄 파-초/노/보... 가로줄마다 같은 규칙(시작점 이동)
      const shift = 7 % 3;
      const top = [];
      const bottom = [];
      for (let i = 0; i < 7; i++) {
        top.push(c[i % 3]);
        if (i === 5) bottom.push({ label: '㉠' });
        else if (i === 6) bottom.push({ label: '㉡' });
        else bottom.push(c[(7 + i) % 3]);
      }

      const figure = {
        tool: 'drawPatternGridE59H',
        input: {
          mode: 'beadString',
          top,
          bottom
        }
      };

      const ansA = n[(5 + shift) % 3];
      const ansB = n[(6 + shift) % 3];
      const correct = `㉠ ${ansA}, ㉡ ${ansB}`;

      const wrongs = [];
      for (const a of n) {
        for (const b of n) {
          const s = `㉠ ${a}, ㉡ ${b}`;
          if (s !== correct) wrongs.push(s);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));
      const botDesc = [n[shift % 3], n[(1 + shift) % 3], n[(2 + shift) % 3]].join(', ');

      return {
        question: '위 줄에 이어서 아래 줄에도 왼쪽부터 같은 규칙으로 구슬을 끼우려고 합니다. ㉠, ㉡에 알맞은 색을 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `위 줄에 이어지는 아래 줄은 왼쪽부터 ${botDesc}이 반복되므로 ㉠은 ${ansA}, ㉡은 ${ansB}이다.`
      };
    }
  });

  // 묶음 13 (번호 15, 16): 3단계
  T.push({
    id: 'w21713',
    name: '회전·이동하는 꽃잎 무늬의 규칙 찾기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const sub = R.pick(['flower7', 'petals']);
      if (sub === 'flower7') {
        const colorPairs = [
          ['노랑', '빨강'],
          ['분홍', '파랑'],
          ['초록', '노랑'],
          ['보라', '노랑'],
          ['파랑', '빨강']
        ];
        const [c1, c2] = R.pick(colorPairs);
        const startPos = R.int(0, 5);
        const dir = R.pick([1, 5]); // 1: 시계방향, 5: 반시계방향
        const items = [];
        for (let i = 0; i < 7; i++) {
          const pos = (startPos + i * dir) % 6;
          const col = i % 2 === 0 ? c1 : c2;
          items.push({ filled: [pos + 1], color: col });
        }
        items.push({ filled: [] });

        const ansPos = (startPos + 7 * dir) % 6;
        const ansCol = c2; // index 7 is odd

        const pool = [
          { pos: ansPos, color: ansCol },
          { pos: ansPos, color: c1 },
          { pos: (ansPos + 1) % 6, color: ansCol },
          { pos: (ansPos + 5) % 6, color: ansCol },
          { pos: (ansPos + 2) % 6, color: c1 }
        ];
        const order = R.shuffle([0, 1, 2, 3, 4]);
        const figChoices = order.map(i => ({ filled: [pool[i].pos + 1], color: pool[i].color }));
        const answer = order.indexOf(0) + 1;

        const figure = {
          tool: 'drawGeoPatternE59H',
          input: {
            mode: 'rosette',
            sub: 'flower7',
            items,
            choices: figChoices
          }
        };

        return {
          question: '규칙을 찾아 마지막 모양에 알맞게 색칠해 보려고 합니다. 알맞은 모양을 고르세요.',
          figure,
          choices: ['①', '②', '③', '④', '⑤'],
          answer,
          solution: `색칠된 꽃잎의 위치가 한 칸씩 돌아가고 색깔이 ${({ 노랑: '노란', 파랑: '파란', 빨강: '빨간' })[c1] || c1}색과 ${({ 노랑: '노란', 파랑: '파란', 빨강: '빨간' })[c2] || c2}색으로 번갈아 나타나므로 마지막 모양은 ${['①', '②', '③', '④', '⑤'][answer - 1]}이다.`
        };
      } else {
        const colors = ['하늘', '분홍', '파랑', '노랑', '보라'];
        const color = R.pick(colors);
        // 0: 위, 1: 오른쪽, 2: 아래, 3: 왼쪽
        const tpl = R.pick([[0, 1, 2, 3], [0, 3, 2, 1], [1, 2, 3, 0], [2, 1, 0, 3], [3, 0, 1, 2]]);
        const items = [];
        for (let i = 0; i < 5; i++) items.push({ pos: tpl[i % 4], color });
        items.push({ pos: null, color });

        const ansPos = tpl[5 % 4];
        const pool = [ansPos, (ansPos + 1) % 4, (ansPos + 2) % 4, (ansPos + 3) % 4, null].map(pos => ({ pos, color }));
        const order = R.shuffle([0, 1, 2, 3, 4]);
        const figChoices = order.map(i => pool[i]);
        const answer = order.indexOf(0) + 1;

        const figure = {
          tool: 'drawGeoPatternE59H',
          input: {
            mode: 'rosette',
            sub: 'petals',
            color,
            items,
            choices: figChoices
          }
        };

        return {
          question: '규칙을 찾아 마지막 모양에 알맞게 색칠해 보려고 합니다. 알맞은 모양을 고르세요.',
          figure,
          choices: ['①', '②', '③', '④', '⑤'],
          answer,
          solution: `색칠된 부분이 일정한 순서로 한 칸씩 옮겨지고 있으므로 마지막에 알맞은 모양은 ${['①', '②', '③', '④', '⑤'][answer - 1]}이다.`
        };
      }
    }
  });

  // 묶음 14 (번호 17, 18): 3단계
  T.push({
    id: 'w21714',
    name: '쌓기나무를 쌓은 층수의 규칙 찾기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const colors = ['주황', '초록', '파랑', '분홍', '노랑'];
      const col = R.pick(colors);

      const makeTower = (h) => {
        const cubes = [];
        for (let z = 0; z < h; z++) cubes.push({ x: 0, y: 0, z, color: col });
        return { cubes };
      };

      const mode = R.pick(['len3', 'len2']);
      let stacks, ruleLine, ansA, ansB, patStr;

      if (mode === 'len3') {
        const pat = R.shuffle([1, 2, 3]);
        stacks = [];
        for (let i = 0; i < 6; i++) stacks.push(makeTower(pat[i % 3]));
        ansA = pat[1];
        ansB = pat[2];
        ruleLine = `쌓기나무가 ${pat[0]}층, ㉠층, ㉡층으로 반복됩니다.`;
        patStr = `$${pat[0]}$층, $${pat[1]}$층, $${pat[2]}$층`;
      } else {
        const pairs = [[1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 1], [2, 4], [4, 2]];
        const pat = R.pick(pairs);
        stacks = [];
        for (let i = 0; i < 6; i++) stacks.push(makeTower(pat[i % 2]));
        ansA = pat[0];
        ansB = pat[1];
        ruleLine = '쌓기나무가 ㉠층, ㉡층으로 반복됩니다.';
        patStr = `$${pat[0]}$층, $${pat[1]}$층`;
      }

      const figure = {
        tool: 'drawCubePatternE59H',
        input: {
          stacks,
          badge: '규칙',
          ruleLines: [ruleLine]
        }
      };

      const correct = `㉠ $${ansA}$, ㉡ $${ansB}$`;
      const wrongs = [];
      for (let a = 1; a <= 4; a++) {
        for (let b = 1; b <= 4; b++) {
          const s = `㉠ $${a}$, ㉡ $${b}$`;
          if (s !== correct) wrongs.push(s);
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(wrongs));

      return {
        question: '규칙에 따라 쌓기나무를 쌓았습니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `쌓기나무가 ${patStr}으로 반복되므로 ㉠은 $${ansA}$, ㉡은 $${ansB}$이다.`
      };
    }
  });

  // 묶음 15 (번호 19, 20): 4단계
  T.push({
    id: 'w21715',
    name: '연결된 쌓기나무의 규칙을 바르게 말한 사람 찾기',
    pages: [19, 20],
    level: 4,
    gen(R) {
      const colors = ['주황', '하늘', '파랑', '분홍', '노랑'];
      const col = R.pick(colors);
      const orient = R.pick(['vertical', 'horizontal']);

      const patPool = [
        { pat: [1, 2], desc: '1개, 2개씩 반복되고 있어.' },
        { pat: [2, 1], desc: '2개, 1개씩 반복되고 있어.' },
        { pat: [1, 3], desc: '1개, 3개씩 반복되고 있어.' },
        { pat: [2, 3], desc: '2개, 3개씩 반복되고 있어.' },
        { pat: [1, 2, 1], desc: '1개, 2개, 1개씩 반복되고 있어.' },
        { pat: [2, 1, 2], desc: '2개, 1개, 2개씩 반복되고 있어.' },
        { pat: [1, 2, 3], desc: '1개, 2개, 3개씩 반복되고 있어.' }
      ];
      const chosen = R.pick(patPool);
      const pat = chosen.pat;
      const colCount = pat.length === 2 ? 6 : 6;

      const cubes = [];
      for (let x = 0; x < colCount; x++) {
        const cnt = pat[x % pat.length];
        for (let k = 0; k < cnt; k++) {
          if (orient === 'vertical') {
            cubes.push({ x, y: 0, z: k, color: col });
          } else {
            cubes.push({ x, y: k, z: 0, color: col });
          }
        }
      }

      const allNames = ['지호', '수지', '유미', '성준', '민규', '하은', '서연', '도윤'];
      const names = R.sample(allNames, 5);
      const roles = ['boy1', 'girl1', 'girl2', 'boy2', 'girl3'];

      const wrongDescs = patPool.filter(p => p.desc !== chosen.desc).map(p => p.desc);
      const pickedWrongs = R.sample(wrongDescs, 4);

      const ansIdx = R.int(0, 4);
      const kids = [];
      let wPtr = 0;
      for (let i = 0; i < 5; i++) {
        const d = i === ansIdx ? chosen.desc : pickedWrongs[wPtr++];
        kids.push({
          name: names[i],
          role: ['지호', '성준', '민규', '도윤'].includes(names[i]) ? 'boy' : 'girl',
          text: `쌓기나무가 ${d}`
        });
      }

      const figure = {
        tool: 'drawCubePatternE59H',
        input: {
          stacks: [{ cubes }],
          kids
        }
      };

      return {
        question: '규칙에 따라 쌓기나무를 쌓았습니다. 규칙을 바르게 말한 사람을 고르세요.',
        figure,
        choices: names,
        answer: ansIdx + 1,
        solution: `왼쪽부터 쌓기나무가 ${pat.map(n => `$${n}$개`).join(', ')}씩 반복되므로 바르게 말한 사람은 ${names[ansIdx]}이다.`
      };
    }
  });

  // 묶음 16 (번호 21, 22, 23): 4단계
  T.push({
    id: 'w21716',
    name: '늘어나는 쌓기나무 규칙에서 빈칸에 필요한 개수 구하기',
    pages: [21, 22, 23],
    level: 4,
    gen(R) {
      const colors = ['주황', '초록', '파랑', '분홍', '노랑'];
      const col = R.pick(colors);

      // 계단형 또는 ㄴ자형 또는 탑형 증가
      const style = R.pick(['stair1', 'Lshape', 'stair2', 'blockGrow']);
      const makeShape = (step) => {
        const cubes = [];
        if (style === 'stair1') {
          // step 1: 1, step 2: 1+2=3, step 3: 1+2+3=6, step 4: 1+2+3+4=10
          for (let x = 0; x < step; x++) {
            const h = step - x;
            for (let z = 0; z < h; z++) cubes.push({ x, y: 0, z, color: col });
          }
        } else if (style === 'Lshape') {
          // step 1: 1, step 2: 3, step 3: 5, step 4: 7, step 5: 9
          cubes.push({ x: 0, y: 0, z: 0, color: col });
          for (let i = 1; i < step; i++) {
            cubes.push({ x: 0, y: 0, z: i, color: col });
            cubes.push({ x: i, y: 0, z: 0, color: col });
          }
        } else if (style === 'stair2') {
          // 첫째: 2개, 둘째: 4개, 셋째: 6개, 넷째: 8개 (2씩 증가)
          for (let x = 0; x < step; x++) {
            for (let z = 0; z < 2; z++) cubes.push({ x, y: 0, z, color: col });
          }
        } else {
          // 첫째: 1개, 둘째: 4개(2x2), 셋째: 7개, 넷째: 10개 (3씩 증가)
          cubes.push({ x: 0, y: 0, z: 0, color: col });
          for (let i = 1; i < step; i++) {
            cubes.push({ x: i, y: 0, z: 0, color: col });
            cubes.push({ x: 0, y: 0, z: i, color: col });
            cubes.push({ x: i, y: 0, z: 1, color: col });
          }
        }
        return { cubes };
      };

      const blankStep = R.pick([4, 5]);
      const totalSteps = blankStep;
      const stacks = [];
      const counts = [];
      for (let s = 1; s <= totalSteps; s++) {
        const sh = makeShape(s);
        counts.push(sh.cubes.length);
        if (s < blankStep) stacks.push(sh);
      }

      const figure = {
        tool: 'drawCubePatternE59H',
        input: {
          stacks,
          arrow: true
        }
      };

      const answer = counts[blankStep - 1];
      const countStr = counts.map((v, i) => (i + 1 === blankStep ? `□개` : `$${v}$개`)).join(' $\\rightarrow$ ');

      return {
        question: `규칙에 따라 쌓기나무를 쌓았습니다. 다음에 이어질 ${blankStep === 4 ? '넷째' : '다섯째'} 모양을 만드는 데 필요한 쌓기나무는 모두 몇 개인지 구하세요.`,
        figure,
        answer,
        solution: `쌓기나무의 수가 ${countStr}로 늘어나므로 ${blankStep === 4 ? '넷째' : '다섯째'} 모양을 만드는 데 필요한 쌓기나무는 모두 $${answer}$개이다.`
      };
    }
  });

  // 묶음 17 (번호 24): 3단계
  T.push({
    id: 'w21717',
    name: '덧셈표에서 가로줄에 색칠된 수의 규칙 찾기',
    pages: [24],
    level: 3,
    gen(R) {
      const startH = R.int(0, 3);
      const step = R.pick([1, 2, 3]);
      const size = 7;
      const headers = [];
      for (let i = 0; i < size; i++) headers.push(startH + i * step);

      const rowIdx = R.int(3, 6);
      const colIdx = R.int(1, 3);

      const cells = [];
      for (let r = 0; r < size; r++) {
        const row = [];
        for (let c = 0; c < size; c++) {
          if (r === rowIdx || c === colIdx || r < 3 || c < 3 || (r - c === 2)) {
            row.push(headers[r] + headers[c]);
          } else {
            row.push('');
          }
        }
        cells.push(row);
      }

      const rowColor = R.pick(['분홍', '노랑']);
      const colColor = '파랑';
      const diagColor = '초록';

      const startVal = headers[rowIdx] + headers[0];
      const figure = {
        tool: 'drawOpTableE58H',
        input: {
          op: '+',
          colHeaders: headers,
          rowHeaders: headers,
          cells,
          headerColor: '초록',
          stripes: [
            { type: 'col', idx: colIdx, color: colColor },
            { type: 'diag', r0: 2, c0: 0, len: size - 2, color: diagColor },
            { type: 'row', idx: rowIdx, color: rowColor }
          ],
          box: {
            lines: [`${startVal}부터 시작하여 오른쪽으로 갈수록 □씩 커지는 규칙이 있습니다.`]
          }
        }
      };

      return {
        question: `덧셈표에서 ${({ 노랑: '노란', 파랑: '파란', 빨강: '빨간' })[rowColor] || rowColor}색으로 칠해진 수의 규칙을 찾아 □ 안에 알맞은 수를 쓰세요.`,
        figure,
        answer: step,
        solution: `${({ 노랑: '노란', 파랑: '파란', 빨강: '빨간' })[rowColor] || rowColor}색으로 칠해진 가로줄의 수는 $${startVal}$부터 시작하여 오른쪽으로 갈수록 $${step}$씩 커진다.`
      };
    }
  });

  // 묶음 18 (번호 25): 4단계
  T.push({
    id: 'w21718',
    name: '덧셈표에서 세로줄에 색칠된 수의 규칙 찾기',
    pages: [25],
    level: 4,
    gen(R) {
      const startH = R.int(1, 5);
      const step = R.pick([1, 2, 3, 4]);
      const size = 5;
      const headers = [];
      for (let i = 0; i < size; i++) headers.push(startH + i * step);

      const colIdx = R.int(2, 4);
      const rowIdx = R.int(1, 3);

      const cells = [];
      for (let r = 0; r < size; r++) {
        const row = [];
        for (let c = 0; c < size; c++) {
          if (c === colIdx || r === rowIdx || c === 0 || r === 0 || (c - r === 1)) {
            row.push(headers[r] + headers[c]);
          } else {
            row.push('');
          }
        }
        cells.push(row);
      }

      const colColor = R.pick(['파랑', '노랑']);
      const rowColor = '분홍';
      const diagColor = '초록';

      const startVal = headers[0] + headers[colIdx];
      const figure = {
        tool: 'drawOpTableE58H',
        input: {
          op: '+',
          colHeaders: headers,
          rowHeaders: headers,
          cells,
          headerColor: '초록',
          stripes: [
            { type: 'row', idx: rowIdx, color: rowColor },
            { type: 'diag', r0: 0, c0: 1, len: size - 1, color: diagColor },
            { type: 'col', idx: colIdx, color: colColor }
          ],
          box: {
            lines: [`${startVal}부터 시작하여 아래쪽으로 내려갈수록 □씩 커지는 규칙이 있습니다.`]
          }
        }
      };

      return {
        question: `덧셈표에서 ${({ 노랑: '노란', 파랑: '파란', 빨강: '빨간' })[colColor] || colColor}색으로 칠해진 수의 규칙을 찾아 □ 안에 알맞은 수를 쓰세요.`,
        figure,
        answer: step,
        solution: `${({ 노랑: '노란', 파랑: '파란', 빨강: '빨간' })[colColor] || colColor}색으로 칠해진 세로줄의 수는 $${startVal}$부터 시작하여 아래쪽으로 내려갈수록 $${step}$씩 커진다.`
      };
    }
  });

  // 묶음 19 (번호 26, 27): 3단계
  T.push({
    id: 'w21719',
    name: '덧셈표의 빈칸에 알맞은 수 찾기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const startH = R.int(1, 5);
      const step = R.pick([2, 3, 4]);
      const size = R.pick([4, 5]);
      const headers = [];
      for (let i = 0; i < size; i++) headers.push(startH + i * step);

      const blankOptions = [
        [[2, 0], [3, 0], [3, 1]],
        [[0, 2], [1, 1], [2, 2]],
        [[1, 2], [2, 1], [3, 2]],
        [[0, 3], [2, 1], [3, 0]]
      ];
      const blanks = R.pick(blankOptions);

      const cells = [];
      for (let r = 0; r < size; r++) {
        const row = [];
        for (let c = 0; c < size; c++) {
          if (r === blanks[0][0] && c === blanks[0][1]) row.push('㉠');
          else if (r === blanks[1][0] && c === blanks[1][1]) row.push('㉡');
          else if (r === blanks[2][0] && c === blanks[2][1]) row.push('㉢');
          else row.push(headers[r] + headers[c]);
        }
        cells.push(row);
      }

      const ansA = headers[blanks[0][0]] + headers[blanks[0][1]];
      const ansB = headers[blanks[1][0]] + headers[blanks[1][1]];
      const ansC = headers[blanks[2][0]] + headers[blanks[2][1]];

      const figure = {
        tool: 'drawOpTableE58H',
        input: {
          op: '+',
          colHeaders: headers,
          rowHeaders: headers,
          cells,
          headerColor: R.pick(['초록', '파랑', '분홍'])
        }
      };

      const correct = `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC}$`;
      const wrongs = [
        `㉠ $${ansA + step}$, ㉡ $${ansB}$, ㉢ $${ansC}$`,
        `㉠ $${ansA}$, ㉡ $${ansB + step}$, ㉢ $${ansC}$`,
        `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC + step}$`,
        `㉠ $${ansB}$, ㉡ $${ansA}$, ㉢ $${ansC}$`,
        `㉠ $${ansA - 1}$, ㉡ $${ansB + 1}$, ㉢ $${ansC - 1}$`,
        `㉠ $${ansA + 2}$, ㉡ $${ansB - 2}$, ㉢ $${ansC + 2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '덧셈표의 빈칸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `덧셈표에서 가로줄과 세로줄의 두 수를 더하면 ㉠은 $${headers[blanks[0][0]]}+${headers[blanks[0][1]]}=${ansA}$, ㉡은 $${headers[blanks[1][0]]}+${headers[blanks[1][1]]}=${ansB}$, ㉢은 $${headers[blanks[2][0]]}+${headers[blanks[2][1]]}=${ansC}$이다.`
      };
    }
  });

  // 묶음 20 (번호 28, 29): 4단계
  T.push({
    id: 'w21720',
    name: '덧셈표를 완성하고 규칙 찾기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const step = R.pick([1, 2, 3]);
      const startR = R.int(1, 5);
      const startC = R.int(1, 4);
      const size = 4;

      const rH = [], cH = [];
      for (let i = 0; i < size; i++) {
        rH.push(startR + i * step);
        cH.push(startC + i * step);
      }

      // ㉠: rowHeader[2], ㉡: cell, ㉢: cell, ㉣: rule step
      const ruleMode = R.pick(['right', 'down']);
      const rowHeaders = [rH[0], '', '㉠', rH[3]];
      const colHeaders = [cH[0], '', cH[2], cH[3]];

      const cells = [];
      for (let r = 0; r < size; r++) {
        const row = [];
        for (let c = 0; c < size; c++) {
          if (r === 2 && c === 3) row.push('㉡');
          else if (r === 3 && c === 1) row.push('㉢');
          else if ((r === 0 && c === 3) || (r === 1 && c === 2)) row.push('');
          else row.push(rH[r] + cH[c]);
        }
        cells.push(row);
      }

      const ansA = rH[2];
      const ansB = rH[2] + cH[3];
      const ansC = rH[3] + cH[1];
      const ansD = step;

      const ruleText = ruleMode === 'right'
        ? '같은 줄에서 오른쪽으로 갈수록 ㉣씩 커지는 규칙이 있습니다.'
        : '같은 줄에서 아래쪽으로 내려갈수록 ㉣씩 커지는 규칙이 있습니다.';

      const figure = {
        tool: 'drawOpTableE58H',
        input: {
          op: '+',
          colHeaders,
          rowHeaders,
          cells,
          headerColor: R.pick(['파랑', '초록']),
          box: { lines: [ruleText] }
        }
      };

      const correct = `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC}$, ㉣ $${ansD}$`;
      const wrongs = [
        `㉠ $${ansA + 1}$, ㉡ $${ansB}$, ㉢ $${ansC}$, ㉣ $${ansD}$`,
        `㉠ $${ansA}$, ㉡ $${ansB + step}$, ㉢ $${ansC}$, ㉣ $${ansD}$`,
        `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC - step}$, ㉣ $${ansD}$`,
        `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC}$, ㉣ $${ansD + 1}$`,
        `㉠ $${ansA - 1}$, ㉡ $${ansB - 1}$, ㉢ $${ansC + 1}$, ㉣ $${ansD + 1}$`,
        `㉠ $${ansA + step}$, ㉡ $${ansB + step}$, ㉢ $${ansC - step}$, ㉣ $${ansD}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '덧셈표를 만들고 규칙을 찾으려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `더하는 수가 $${step}$씩 커지므로 ㉠은 $${ansA}$, ㉡은 $${ansA}+${cH[3]}=${ansB}$, ㉢은 $${rH[3]}+${cH[1]}=${ansC}$이고, 같은 줄에서 $${ansD}$씩 커지는 규칙이 있다.`
      };
    }
  });

  // 묶음 21 (번호 30, 31): 3단계
  T.push({
    id: 'w21721',
    name: '곱셈표에서 색칠된 줄의 규칙 찾기',
    pages: [30, 31],
    level: 3,
    gen(R) {
      const mode = R.pick(['twoBlanks', 'oneBlank']);
      const startH = R.int(1, 6);
      const size = 4;
      const headers = [];
      for (let i = 0; i < size; i++) headers.push(startH + i);

      const cells = [];
      for (let r = 0; r < size; r++) {
        const row = [];
        for (let c = 0; c < size; c++) row.push(headers[r] * headers[c]);
        cells.push(row);
      }

      const rowIdx = R.int(1, 2);
      const dan = headers[rowIdx];
      const firstVal = dan * headers[0];
      const stripeColor = R.pick(['분홍', '파랑', '노랑']);

      if (mode === 'twoBlanks') {
        const figure = {
          tool: 'drawOpTableE58H',
          input: {
            op: '×',
            colHeaders: headers,
            rowHeaders: headers,
            cells,
            headerColor: '초록',
            stripes: [{ type: 'row', idx: rowIdx, color: stripeColor }],
            box: {
              lines: ['㉠부터 시작하여 오른쪽으로 갈수록 ㉡씩 커지는 규칙이 있습니다.']
            }
          }
        };

        const lastVal = dan * headers[size - 1];
        const correct = `㉠ $${firstVal}$, ㉡ $${dan}$`;
        const wrongs = [
          `㉠ $${lastVal}$, ㉡ $${dan}$`,
          `㉠ $${firstVal}$, ㉡ $${headers[0]}$`,
          `㉠ $${lastVal}$, ㉡ $${headers[0]}$`,
          `㉠ $${firstVal}$, ㉡ $${dan + 1}$`,
          `㉠ $${dan}$, ㉡ $${firstVal}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);

        return {
          question: `곱셈표에서 ${({ 노랑: '노란', 파랑: '파란', 빨강: '빨간' })[stripeColor] || stripeColor}색으로 칠해진 수의 규칙을 찾으려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `${({ 노랑: '노란', 파랑: '파란', 빨강: '빨간' })[stripeColor] || stripeColor}색으로 칠해진 $${dan}$단 곱셈구구의 수는 $${firstVal}$부터 시작하여 오른쪽으로 갈수록 $${dan}$씩 커지므로 ㉠은 $${firstVal}$, ㉡은 $${dan}$이다.`
        };
      } else {
        const figure = {
          tool: 'drawOpTableE58H',
          input: {
            op: '×',
            colHeaders: headers,
            rowHeaders: headers,
            cells,
            headerColor: '초록',
            stripes: [{ type: 'row', idx: rowIdx, color: stripeColor }],
            box: {
              lines: [`${({ 노랑: '노란', 파랑: '파란', 빨강: '빨간' })[stripeColor] || stripeColor}색으로 칠해진 수는 오른쪽으로 갈수록 □씩 커집니다.`]
            }
          }
        };

        return {
          question: '곱셈표에서 규칙을 찾아 □ 안에 알맞은 수를 쓰세요.',
          figure,
          answer: dan,
          solution: `${({ 노랑: '노란', 파랑: '파란', 빨강: '빨간' })[stripeColor] || stripeColor}색으로 칠해진 줄은 $${dan}$단 곱셈구구이므로 오른쪽으로 갈수록 $${dan}$씩 커진다.`
        };
      }
    }
  });

  // 묶음 22 (번호 32, 33): 4단계
  T.push({
    id: 'w21722',
    name: '곱셈표를 완성하고 곱의 홀수·짝수 규칙 찾기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const parity = R.pick(['even', 'odd']);
      const headers = parity === 'even' ? [2, 4, 6, 8] : R.pick([[1, 3, 5, 7], [3, 5, 7, 9]]);

      const colHeaders = [headers[0], '', '㉠', headers[3]];
      const rowHeaders = [headers[0], '', headers[2], '㉢'];

      const cells = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let c = 0; c < 4; c++) {
          if (r === 1 && c === 1) row.push('㉡');
          else if (r === 3 && c === 1) row.push('㉣');
          else if ((r === 0 && c === 3) || (r === 1 && c === 0) || (r === 2 && c === 1)) row.push('');
          else row.push(headers[r] * headers[c]);
        }
        cells.push(row);
      }

      const figure = {
        tool: 'drawOpTableE58H',
        input: {
          op: '×',
          colHeaders,
          rowHeaders,
          cells,
          headerColor: '초록',
          box: {
            lines: ['곱셈표에 있는 수들은 모두 ㉤(홀수, 짝수)입니다.']
          }
        }
      };

      const ansA = headers[2];
      const ansB = headers[1] * headers[1];
      const ansC = headers[3];
      const ansD = headers[3] * headers[1];
      const ansE = parity === 'even' ? '짝수' : '홀수';
      const oppE = parity === 'even' ? '홀수' : '짝수';

      const correct = `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC}$, ㉣ $${ansD}$, ㉤ ${ansE}`;
      const wrongs = [
        `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC}$, ㉣ $${ansD}$, ㉤ ${oppE}`,
        `㉠ $${ansA - 1}$, ㉡ $${ansB}$, ㉢ $${ansC - 1}$, ㉣ $${ansD}$, ㉤ ${ansE}`,
        `㉠ $${ansA}$, ㉡ $${ansB + 2}$, ㉢ $${ansC}$, ㉣ $${ansD + 2}$, ㉤ ${ansE}`,
        `㉠ $${ansA}$, ㉡ $${ansB + 2}$, ㉢ $${ansC}$, ㉣ $${ansD}$, ㉤ ${oppE}`,
        `㉠ $${ansC}$, ㉡ $${ansD}$, ㉢ $${ansA}$, ㉣ $${ansB}$, ㉤ ${ansE}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '곱셈표를 완성하고 규칙을 찾으려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `곱하는 수가 $2$씩 커지므로 ㉠은 $${ansA}$, ㉡은 $${headers[1]}\\times${headers[1]}=${ansB}$, ㉢은 $${ansC}$, ㉣은 $${headers[3]}\\times${headers[1]}=${ansD}$이고, 곱셈표의 수들은 모두 ${ansE}이다.`
      };
    }
  });

  // 묶음 23 (번호 34, 35): 4단계
  T.push({
    id: 'w21723',
    name: '곱셈표의 일부분에서 규칙 찾아 빈칸 채우기',
    pages: [34, 35],
    level: 4,
    gen(R) {
      const r0 = R.int(2, 6);
      const c0 = R.int(4, 6);

      const shapeMode = R.pick([' staircase1', 'staircase2', 'block3x3']);
      let grid, ansA, ansB, ansC;

      if (shapeMode === ' staircase1') {
        // 34번 형태
        ansA = (r0 + 1) * (c0 + 2);
        ansB = (r0 + 3) * (c0 + 1);
        ansC = (r0 + 3) * (c0 + 2);
        grid = [
          [r0 * c0, r0 * (c0 + 1), r0 * (c0 + 2)],
          [(r0 + 1) * c0, (r0 + 1) * (c0 + 1), '㉠'],
          [null, (r0 + 2) * (c0 + 1), (r0 + 2) * (c0 + 2)],
          [null, '㉡', '㉢']
        ];
      } else if (shapeMode === 'staircase2') {
        // 35번 형태
        ansA = (r0 + 1) * (c0 + 2);
        ansB = (r0 + 2) * c0;
        ansC = (r0 + 3) * (c0 + 1);
        grid = [
          [r0 * c0, r0 * (c0 + 1), r0 * (c0 + 2)],
          [null, (r0 + 1) * (c0 + 1), '㉠'],
          ['㉡', (r0 + 2) * (c0 + 1), null],
          [null, '㉢', null]
        ];
      } else {
        ansA = r0 * (c0 + 2);
        ansB = (r0 + 1) * c0;
        ansC = (r0 + 2) * (c0 + 1);
        grid = [
          [r0 * c0, r0 * (c0 + 1), '㉠'],
          ['㉡', (r0 + 1) * (c0 + 1), (r0 + 1) * (c0 + 2)],
          [(r0 + 2) * c0, '㉢', (r0 + 2) * (c0 + 2)]
        ];
      }

      const figure = {
        tool: 'drawOpTableE58H',
        input: {
          op: '×', cutout: { grid }
        }
      };

      const correct = `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC}$`;
      const wrongs = [
        `㉠ $${ansA + 1}$, ㉡ $${ansB}$, ㉢ $${ansC}$`,
        `㉠ $${ansA}$, ㉡ $${ansB + 2}$, ㉢ $${ansC}$`,
        `㉠ $${ansA}$, ㉡ $${ansB}$, ㉢ $${ansC + 3}$`,
        `㉠ $${ansB}$, ㉡ $${ansA}$, ㉢ $${ansC}$`,
        `㉠ $${ansA - 2}$, ㉡ $${ansB + 1}$, ㉢ $${ansC - 1}$`,
        `㉠ $${ansA + r0}$, ㉡ $${ansB - c0}$, ㉢ $${ansC + 2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '곱셈표의 일부분에서 규칙을 찾아 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `첫째 가로줄은 $${r0}$단 곱셈구구(${r0 * c0}, ${r0 * (c0 + 1)}, ${r0 * (c0 + 2)})이므로 아래 줄은 차례로 $${r0 + 1}$단, $${r0 + 2}$단, $${r0 + 3}$단이다. 따라서 ㉠은 $${ansA}$, ㉡은 $${ansB}$, ㉢은 $${ansC}$이다.`
      };
    }
  });

  // 묶음 24 (번호 36): 2단계
  T.push({
    id: 'w21724',
    name: '신호등의 색깔이 바뀌는 규칙 찾기',
    pages: [36],
    level: 2,
    gen(R) {
      const ADJ = { 빨강: '빨간', 노랑: '노란', 초록: '초록', 파랑: '파란' };
      const lights = R.shuffle(['빨강', '노랑', '초록', '파랑']).slice(0, 3);
      const lo = { lights, names: lights.map(c => ADJ[c]) };
      const blankIdx = R.pick([0, 1, 2]);
      const ansName = lo.names[blankIdx];

      const ruleParts = lo.names.map((n, i) => (i === blankIdx ? '㉠색' : `${n}색`));
      const ruleText = `${ruleParts.join(', ')}의 순서로 등의 색깔이 바뀌는 규칙이 있습니다.`;

      const figure = {
        tool: 'drawPatternGridE60H',
        input: {
          mode: 'trafficLight',
          lights: lo.lights,
          rules: [ruleText]
        }
      };

      const allColorNames = ['초록', '노란', '빨간', '파란', '보라', '분홍'];
      const wrongs = allColorNames.filter(x => x !== ansName);
      const { choices, answer } = H.choices(R, ansName, wrongs);

      return {
        question: '신호등에서 규칙을 찾아 ㉠에 알맞은 말을 고르세요.',
        figure,
        choices,
        answer,
        solution: `신호등의 불이 왼쪽부터 ${lo.names.map(n => n + '색').join(', ')}의 순서로 되어 있으므로 ㉠에는 ${ansName}이 알맞다.`
      };
    }
  });

  // 묶음 25 (번호 37): 3단계
  T.push({
    id: 'w21725',
    name: '숫자 자판에 있는 수의 배열 규칙 찾기',
    pages: [37],
    level: 3,
    gen(R) {
      const style = R.pick(['computer', 'phone']);
      const cols = R.pick([3, 4, 5]);
      let rows = [];
      const base = R.pick([0, 10, 20, 30]);

      if (style === 'computer') {
        // 아래 줄부터 1..cols, 위로 올라갈수록 cols씩 커짐
        for (let r = 2; r >= 0; r--) {
          const row = [];
          for (let c = 1; c <= cols; c++) row.push(base + r * cols + c);
          rows.push(row);
        }
      } else {
        // 위 줄부터 1..cols, 아래로 내려갈수록 cols씩 커짐
        for (let r = 0; r < 3; r++) {
          const row = [];
          for (let c = 1; c <= cols; c++) row.push(base + r * cols + c);
          rows.push(row);
        }
      }

      const askType = R.pick(['vertical', 'horizontal']);
      let ruleLine, ans, sol;

      if (askType === 'vertical') {
        if (style === 'computer') {
          ruleLine = '같은 줄에서 위쪽으로 올라갈수록 □씩 커지는 규칙이 있습니다.';
          ans = cols;
          sol = `같은 세로줄에서 위쪽으로 한 칸 올라갈 때마다 수가 $${cols}$씩 커진다.`;
        } else {
          ruleLine = '같은 줄에서 아래쪽으로 내려갈수록 □씩 커지는 규칙이 있습니다.';
          ans = cols;
          sol = `같은 세로줄에서 아래쪽으로 한 칸 내려갈 때마다 수가 $${cols}$씩 커진다.`;
        }
      } else {
        ruleLine = '같은 줄에서 오른쪽으로 갈수록 □씩 커지는 규칙이 있습니다.';
        ans = 1;
        sol = '같은 가로줄에서 오른쪽으로 한 칸 갈 때마다 수가 $1$씩 커진다.';
      }

      const figure = {
        tool: 'drawPatternGridE60H',
        input: {
          mode: 'keypad',
          style,
          rows,
          rules: [ruleLine]
        }
      };

      return {
        question: '자판의 수에 있는 규칙을 찾아 □ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 26 (번호 38, 39): 3단계
  T.push({
    id: 'w21726',
    name: '신발장이나 강당 의자 번호의 규칙 찾아 빈칸 채우기',
    pages: [38, 39],
    level: 3,
    gen(R) {
      const itemType = R.pick(['lockers', 'seats']);
      const cols = R.pick([5, 6]);
      const rowStep = R.pick([cols, cols + 2, cols + 3, 10]);
      const startNum = R.int(1, 12);

      const blankCoords = R.pick([
        [[0, 3], [1, 2], [2, 0], [2, 3]],
        [[0, 2], [1, 4], [2, 1], [2, 4]],
        [[0, 1], [1, 3], [2, 2], [2, 4]]
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];

      const rows = [];
      const ans = [];
      for (let r = 0; r < 3; r++) {
        const row = [];
        for (let c = 0; c < cols; c++) {
          const val = startNum + r * rowStep + c;
          let found = -1;
          for (let k = 0; k < 4; k++) {
            if (blankCoords[k][0] === r && blankCoords[k][1] === c) found = k;
          }
          if (found >= 0) {
            row.push(labels[found]);
            ans[found] = val;
          } else {
            row.push(val);
          }
        }
        rows.push(row);
      }

      const figure = {
        tool: 'drawPatternGridE60H',
        input: itemType === 'lockers' ? { mode: 'lockers', rows } : {
          mode: 'seats',
          cols,
          rows: rows.length,
          rowLabels: ['가열', '나열', '다열'],
          colLabels: [],
          numbered: Object.fromEntries(rows.flatMap((row, r) => row.map((v, c) => [`${r},${c}`, v])))
        }
      };

      const correct = `㉠ $${ans[0]}$, ㉡ $${ans[1]}$, ㉢ $${ans[2]}$, ㉣ $${ans[3]}$`;
      const wrongs = [
        `㉠ $${ans[0] + 1}$, ㉡ $${ans[1]}$, ㉢ $${ans[2]}$, ㉣ $${ans[3]}$`,
        `㉠ $${ans[0]}$, ㉡ $${ans[1] + 1}$, ㉢ $${ans[2] - 1}$, ㉣ $${ans[3]}$`,
        `㉠ $${ans[0]}$, ㉡ $${ans[1]}$, ㉢ $${ans[2] + 1}$, ㉣ $${ans[3] - 1}$`,
        `㉠ $${ans[0] - 1}$, ㉡ $${ans[1] - 1}$, ㉢ $${ans[2] + 1}$, ㉣ $${ans[3] + 1}$`,
        `㉠ $${ans[1]}$, ㉡ $${ans[0]}$, ㉢ $${ans[3]}$, ㉣ $${ans[2]}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const placeDesc = itemType === 'lockers'
        ? '학교 복도에 있는 신발장의 일부분을 나타낸 것입니다.'
        : '학교 강당의 의자에 번호를 붙였습니다.';

      return {
        question: `${placeDesc} 규칙을 찾아 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `오른쪽으로 갈수록 $1$씩 커지고 아래 줄로 내려갈수록 $${rowStep}$씩 커지므로 ㉠은 $${ans[0]}$, ㉡은 $${ans[1]}$, ㉢은 $${ans[2]}$, ㉣은 $${ans[3]}$이다.`
      };
    }
  });

  // 묶음 27 (번호 40): 3단계
  T.push({
    id: 'w21727',
    name: '강당 좌석 배치에서 의자의 번호 구하기',
    pages: [40],
    level: 3,
    gen(R) {
      const names = ['미연', '지훈', '서윤', '하준', '예린', '도현', '시은', '민준'];
      const person = R.pick(names);
      const cols = R.pick([8, 9, 10]);
      const rowLabels = ['가열', '나열', '다열', '라열'];
      const ordNames = ['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째', '열째'];

      const targetRowIdx = R.int(1, 3); // 나열, 다열, 라열
      const targetColIdx = R.int(3, cols - 1); // 넷째 ~ 끝

      const rows = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let c = 0; c < cols; c++) {
          if (r === 0 && c < 5) row.push(c + 1);
          else if (r === 1 && c < 3) row.push(cols + c + 1);
          else row.push('');
        }
        rows.push(row);
      }

      const figure = {
        tool: 'drawPatternGridE60H',
        input: {
          mode: 'seats',
          stage: '무대',
          rowLabels,
          colLabels: ['첫째', '둘째', '셋째'],
          cols,
          rows: rows.length,
          numbered: Object.fromEntries(rows.flatMap((row, r) => row.map((v, c) => [`${r},${c}`, v]).filter(e => e[1] !== '')))
        }
      };

      const answer = targetRowIdx * cols + (targetColIdx + 1);
      const rowName = rowLabels[targetRowIdx];
      const colName = ordNames[targetColIdx];

      return {
        question: `어느 강당의 자리를 나타낸 그림입니다. ${person}${H.josa(person, '은는') === '은' ? '이의' : '의'} 자리는 ${rowName} ${colName}입니다. ${person}${H.josa(person, '은는') === '은' ? '이가' : '가'} 앉을 의자의 번호는 몇 번인지 구하세요.`,
        figure,
        answer,
        solution: `한 열에 의자가 $${cols}$개씩 있으므로 뒤쪽 열로 갈수록 번호가 $${cols}$씩 커진다. 따라서 ${rowName} ${colName} 의자의 번호는 $${answer}$번이다.`
      };
    }
  });

  // 묶음 28 (번호 41): 4단계
  T.push({
    id: 'w21728',
    name: '층별 사물함 배치에서 사물함 번호 구하기',
    pages: [41],
    level: 4,
    gen(R) {
      const names = ['난주', '준서', '다은', '시우', '채원', '건우', '소율', '현우'];
      const person = R.pick(names);
      const places = ['수영장', '체육관', '도서관', '볼링장'];
      const place = R.pick(places);
      const cols = R.pick([7, 8, 9]);
      const ordNames = ['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째', '열째'];

      // 4층부터 1층까지: 4층이 1..cols, 3층이 cols+1..2*cols
      const rowLabels = ['4층', '3층', '2층', '1층'];
      const targetRowIdx = R.int(2, 3); // 2층(idx 2) 또는 1층(idx 3)
      const targetFloorName = rowLabels[targetRowIdx];
      const targetColIdx = R.int(2, cols - 1);
      const targetColName = ordNames[targetColIdx];

      const rows = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let c = 0; c < cols; c++) {
          if (r === 0 && c < 3) row.push(c + 1);
          else if (r === 1 && c < 2) row.push(cols + c + 1);
          else row.push('');
        }
        rows.push(row);
      }

      const figure = {
        tool: 'drawPatternGridE60H',
        input: {
          mode: 'schedule',
          title: '사물함',
          rows: [['', ...Array.from({ length: cols }, (_, i) => ['첫째', '둘째', '셋째'][i] || '')], ...rows.map((row, r) => [rowLabels[r], ...row])]
        }
      };

      const answer = targetRowIdx * cols + (targetColIdx + 1);

      return {
        question: `${place}에 있는 사물함을 나타낸 그림입니다. ${person}${H.josa(person, '은는') === '은' ? '이의' : '의'} 사물함은 ${targetFloorName} ${targetColName}입니다. ${person}${H.josa(person, '은는') === '은' ? '이의' : '의'} 사물함 번호는 몇 번인지 구하세요.`,
        figure,
        answer,
        solution: `한 층에 사물함이 $${cols}$개씩 있어 아래층으로 내려갈수록 번호가 $${cols}$씩 커진다. 따라서 ${targetFloorName} ${targetColName} 사물함의 번호는 $${answer}$번이다.`
      };
    }
  });

  // 묶음 29 (번호 42): 3단계
  T.push({
    id: 'w21729',
    name: '출발 시각표에서 규칙을 찾아 시각 구하기 (정시·30분 간격)',
    pages: [42],
    level: 3,
    gen(R) {
      const vehicles = [
        { v: '버스', title: '버스 출발 시각', unit: '출발 시각' },
        { v: '기차', title: '기차 출발 시각', unit: '출발 시각' },
        { v: '유람선', title: '유람선 출발 시각', unit: '출발 시각' }
      ];
      const veh = R.pick(vehicles);
      const startHour = R.int(5, 7); // 오전 5~7시
      const startMin = R.pick([0, 10, 20, 30, 40, 50]);
      const stepHour = R.pick([1, 2]); // 1시간 또는 2시간 간격 (총 6회가 오후가 되도록)
      // stepHour === 1 이면 startHour 8~9시로 조정
      const baseHour = stepHour === 1 ? R.int(8, 9) : startHour;

      const formatTime = (idx) => {
        const h24 = baseHour + idx * stepHour;
        const period = h24 < 12 ? '오전' : '오후';
        const h12 = h24 > 12 ? h24 - 12 : h24;
        const minStr = startMin === 0 ? '' : ` ${startMin}분`;
        return { str: `${period} ${h12}시${minStr}`, h12, min: startMin, period };
      };

      const times = [];
      for (let i = 0; i < 6; i++) times.push(formatTime(i));

      const figure = {
        tool: 'drawPatternGridE60H',
        input: {
          mode: 'schedule',
          title: veh.title,
          color: R.pick(['파랑', '초록']),
          rows: [['순서', veh.unit], ...times.slice(0, 6).map((x, i) => [`${i + 1}회`, i < 4 ? x.str : ''])]
        }
      };

      const targetIdx = R.pick([4, 5]); // 5회 또는 6회
      const targetRound = targetIdx + 1;
      const ans = times[targetIdx];

      const minPart = ans.min === 0 ? '정각' : `${ans.min}분`;
      const correct = `${ans.period} ${ans.h12}시${ans.min === 0 ? '' : ` ${ans.min}분`}`;

      const wrongs = [
        `${ans.period} ${ans.h12 - 1 === 0 ? 12 : ans.h12 - 1}시${ans.min === 0 ? '' : ` ${ans.min}분`}`,
        `${ans.period} ${ans.h12 % 12 + 1}시${ans.min === 0 ? '' : ` ${ans.min}분`}`,
        `${ans.period} ${(ans.h12 + 1) % 12 + 1}시${ans.min === 0 ? '' : ` ${ans.min}분`}`,
        `${ans.period} ${ans.h12}시 ${(ans.min + 20) % 60 === 0 ? '10분' : `${(ans.min + 20) % 60}분`}`,
        `${ans.period} ${ans.h12 % 12 + 1}시 ${(ans.min + 30) % 60 === 0 ? '20분' : `${(ans.min + 30) % 60}분`}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${veh.v} 출발 시간표에서 규칙을 찾아 ${targetRound}회 ${veh.v}가 출발하는 시각을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `${veh.v}가 $${stepHour}$시간 간격으로 출발하므로 ${targetRound}회 ${veh.v}가 출발하는 시각은 ${correct}이다.`
      };
    }
  });

  // 묶음 30 (번호 43): 4단계
  T.push({
    id: 'w21730',
    name: '시작 시각표에서 규칙을 찾아 시각 구하기 (1시간 몇 분 간격)',
    pages: [43],
    level: 4,
    gen(R) {
      const events = [
        { e: '음악회', title: '음악회 시작 시각', unit: '시작 시각' },
        { e: '영화', title: '영화 시작 시각', unit: '시작 시각' },
        { e: '마술 공연', title: '마술 공연 시작 시각', unit: '시작 시각' },
        { e: '인형극', title: '인형극 시작 시각', unit: '시작 시각' }
      ];
      const ev = R.pick(events);
      const startHour = R.int(1, 4); // 오후 1~4시
      const stepMin = R.pick([70, 80, 90, 100]); // 1시간 10분, 1시간 20분, 1시간 30분, 1시간 40분

      const formatTime = (idx) => {
        const totalMin = startHour * 60 + idx * stepMin;
        const h = Math.floor(totalMin / 60);
        const m = totalMin % 60;
        const minStr = m === 0 ? '' : ` ${m}분`;
        return { str: `오후 ${h}시${minStr}`, h, m };
      };

      const times = [];
      for (let i = 0; i < 5; i++) times.push(formatTime(i));

      const figure = {
        tool: 'drawPatternGridE60H',
        input: {
          mode: 'schedule',
          title: ev.title,
          color: R.pick(['파랑', '분홍', '초록']),
          rows: [['순서', ev.unit], ...times.slice(0, 5).map((x, i) => [`${i + 1}회`, i < 4 ? x.str : ''])]
        }
      };

      const ans = times[4];
      const correct = ans.str;
      const stepH = Math.floor(stepMin / 60);
      const stepM = stepMin % 60;

      const makeWrong = (dh, dm) => {
        const m = (ans.m + dm + 60) % 60;
        const h = ans.h + dh;
        return `오후 ${h}시${m === 0 ? '' : ` ${m}분`}`;
      };

      const wrongs = [
        makeWrong(0, 10),
        makeWrong(0, -10),
        makeWrong(0, 20),
        makeWrong(1, 0),
        makeWrong(-1, 0),
        makeWrong(1, -20)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${ev.e} 시작 시간표에서 규칙을 찾아 5회 ${ev.e}${H.josa(ev.e, '이가')} 시작하는 시각을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `${ev.e}${H.josa(ev.e, '은는')} $${stepH}$시간 $${stepM}$분 간격으로 시작하므로 5회 ${ev.e}${H.josa(ev.e, '이가')} 시작하는 시각은 ${correct}이다.`
      };
    }
  });

  return {
    unit: 'w217',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w217',e)}}
