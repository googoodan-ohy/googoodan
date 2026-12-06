// ---- w308
if(!CALLS['w308']){CALLS['w308']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - (몇십)×(몇) 세로셈 [2단계]
  T.push({
    id: 'w30801',
    name: '(몇십)×(몇) 세로셈',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const aTen = R.int(1, 9);
      const b = R.int(2, 9);
      const a = aTen * 10;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: {
          tool: 'drawMulVertE72H',
          input: { mode: 'single', a: [aTen, 0], b: b }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 1 (번호 3, 4, 5, 6, 7, 8) - 받아올림이 있는 (몇십몇)×(몇) 가로셈 [2단계]
  T.push({
    id: 'w30802',
    name: '받아올림이 있는 (몇십몇)×(몇) 가로셈',
    pages: [3, 4, 5, 6, 7, 8],
    level: 2,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(2, 8);
        aOne = R.int(2, 9);
        b = R.int(2, 9);
        if (aOne * b >= 10) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: {
          tool: 'drawMulBoxE48H',
          input: { mode: 'textBox', lines: [`${a} × ${b}`], cols: 1 }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 2 (번호 9, 10, 11, 12, 13, 14) - 곱의 크기 비교 [3단계]
  T.push({
    id: 'w30803',
    name: '곱의 크기 비교하기',
    pages: [9, 10, 11, 12, 13, 14],
    level: 3,
    gen(R) {
      const mode = R.int(0, 2);
      let a1, b1, a2, b2;
      if (mode === 0) {
        a1 = R.int(2, 9) * 10;
        b1 = R.int(2, 9);
        a2 = R.int(2, 9) * 10;
        b2 = R.int(2, 9);
        if (a1 === a2 && b1 === b2) b2 = b2 < 9 ? b2 + 1 : b2 - 1;
      } else if (mode === 1) {
        a1 = R.int(2, 9) * 10 + R.int(1, 4);
        b1 = R.int(2, 9);
        a2 = R.int(2, 9) * 10 + R.int(1, 4);
        b2 = R.int(2, 9);
        if (a1 === a2 && b1 === b2) a2 += 10;
      } else {
        a1 = R.int(2, 9) * 10;
        b1 = R.int(3, 9);
        a2 = R.int(2, 8) * 10 + R.int(2, 9);
        b2 = R.int(2, 9);
      }
      const v1 = a1 * b1;
      const v2 = a2 * b2;
      const sign = v1 > v2 ? '>' : v1 < v2 ? '<' : '=';
      const L = `${a1} \\times ${b1}`;
      const Rg = `${a2} \\times ${b2}`;
      const correct = `$${L} ${sign} ${Rg}$`;

      const wSigns = ['>', '=', '<'].filter(s => s !== sign);
      const wrongs = [
        `$${L} ${wSigns[0]} ${Rg}$`,
        `$${L} ${wSigns[1]} ${Rg}$`
      ];

      const altPairs = [
        [a1 + 10, b1, a2, b2],
        [a1, b1, a2 + 10, b2],
        [a1, b1 < 9 ? b1 + 1 : b1 - 1, a2, b2],
        [a1, b1, a2, b2 < 9 ? b2 + 1 : b2 - 1],
        [a2, b1, a1, b2]
      ];
      for (const [x1, y1, x2, y2] of altPairs) {
        const p1 = x1 * y1, p2 = x2 * y2;
        const badSign = p1 >= p2 ? '<' : '>';
        wrongs.push(`$${x1} \\times ${y1} ${badSign} ${x2} \\times ${y2}$`);
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 곱의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawMathDiagramE22H',
          input: { mode: 'compareCircle', text: `${a1} × ${b1}  ○  ${a2} × ${b2}` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\times ${b1} = ${v1}$, $${a2} \\times ${b2} = ${v2}$이므로 $${L} ${sign} ${Rg}$이다.`
      };
    }
  });

  // 묶음 3 (번호 15, 16) - 계산 결과가 같은 (몇십)×(몇) 짝 짓기 [3단계]
  T.push({
    id: 'w30804',
    name: '계산 결과가 같은 (몇십)×(몇) 찾기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const pool = [
        [[10, 6], [20, 3], [30, 2]],
        [[10, 8], [20, 4], [40, 2]],
        [[20, 6], [30, 4], [40, 3], [60, 2]],
        [[20, 8], [40, 4], [80, 2]],
        [[20, 9], [30, 6], [60, 3], [90, 2]],
        [[30, 8], [40, 6], [60, 4], [80, 3]],
        [[40, 8], [80, 4]],
        [[40, 9], [60, 6], [90, 4]],
        [[50, 6], [60, 5]],
        [[50, 8], [80, 5]],
        [[60, 8], [80, 6]],
        [[70, 8], [80, 7]],
        [[70, 9], [90, 7]],
        [[80, 9], [90, 8]]
      ];
      const groups = R.sample(pool, 3);
      const leftPairs = [];
      const rightPairs = [];
      for (const g of groups) {
        const picked = R.sample(g, 2);
        leftPairs.push(picked[0]);
        rightPairs.push(picked[1]);
      }
      const perm = R.shuffle([0, 1, 2]);
      const rightLabels = ['가', '나', '다'];
      const leftItems = leftPairs.map((p, i) => ({ label: `(${i + 1})`, text: `${p[0]} × ${p[1]}` }));
      const rightItems = perm.map((idx, j) => ({ label: rightLabels[j], text: `${rightPairs[idx][0]} × ${rightPairs[idx][1]}` }));

      const ansMap = [0, 1, 2].map(i => rightLabels[perm.indexOf(i)]);
      const correct = `(1) ${ansMap[0]}, (2) ${ansMap[1]}, (3) ${ansMap[2]}`;

      const allPerms = [
        ['가', '나', '다'], ['가', '다', '나'],
        ['나', '가', '다'], ['나', '다', '가'],
        ['다', '가', '나'], ['다', '나', '가']
      ];
      const wrongs = allPerms
        .map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`)
        .filter(s => s !== correct);

      const ch = H.choices(R, correct, wrongs);
      const solParts = [0, 1, 2].map(i => `(${i + 1}) $${leftPairs[i][0]} \\times ${leftPairs[i][1]} = ${leftPairs[i][0] * leftPairs[i][1]} = ${rightPairs[i][0]} \\times ${rightPairs[i][1]}$ (${ansMap[i]})`);

      return {
        question: '계산 결과가 같은 것끼리 알맞게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulTableDiagramE46H',
          input: {
            mode: 'textBox',
            cols: 2,
            lines: [
              `(1) ${leftItems[0].text}`, `가. ${rightItems[0].text}`,
              `(2) ${leftItems[1].text}`, `나. ${rightItems[1].text}`,
              `(3) ${leftItems[2].text}`, `다. ${rightItems[2].text}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${solParts.join(', ')}이다.`
      };
    }
  });

  // 묶음 4 (번호 17, 18) - 과녁 활쏘기 놀이 점수 구하기 [4단계]
  T.push({
    id: 'w30805',
    name: '과녁 활쏘기 놀이 점수 구하기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const names = ['동현', '문주', '지호', '서윤', '민재', '유나'];
      const name = R.pick(names);
      const scoreSets = [
        [10, 20, 30],
        [20, 30, 40],
        [10, 30, 50],
        [20, 40, 60]
      ];
      const zones = R.pick(scoreSets); // [바깥, 중간, 안쪽]
      const dartCount = R.int(3, 5);
      const darts = [];
      for (let i = 0; i < dartCount; i++) {
        darts.push(R.int(0, 2));
      }
      // 적어도 한 구역에는 2개 이상 맞히도록 조정
      if (new Set(darts).size === dartCount) {
        darts[0] = darts[1];
      }
      const counts = [0, 0, 0];
      for (const d of darts) counts[d]++;
      const total = counts[0] * zones[0] + counts[1] * zones[1] + counts[2] * zones[2];

      const correct = `${total}점`;
      const wrongs = [
        `${total + 10}점`,
        `${total - 10}점`,
        `${total + 20}점`,
        `${Math.max(10, total - 20)}점`,
        `${total + 30}점`
      ];
      const ch = H.choices(R, correct, wrongs);

      const parts = [];
      for (let z = 2; z >= 0; z--) {
        if (counts[z] > 0) parts.push(`$${zones[z]} \\times ${counts[z]} = ${zones[z] * counts[z]}$(점)`);
      }

      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이가' : '가'} 과녁에 활쏘기 놀이를 한 결과입니다. ${name}${H.josa(name, '은는') === '은' ? '이의' : '의'} 활쏘기 놀이 점수는 모두 몇 점인지 고르세요.`,
        figure: {
          tool: 'drawMulDiagramE49H',
          input: { mode: 'targetDarts', zones: zones, darts: darts }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `맞힌 점수는 ${parts.join(', ')}이므로 모두 더하면 $${total}$점이다.`
      };
    }
  });

  // 묶음 5 (번호 19, 20) - 두 사람이 산 물건 수 비교하기 [3단계]
  T.push({
    id: 'w30806',
    name: '누가 더 많이 샀는지 비교하기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const items = ['젤리', '사탕', '초콜릿', '쿠키', '과자'];
      const item = R.pick(items);
      const girlNames = ['민지', '유나', '서윤', '수아', '하은'];
      const boyNames = ['재영', '선호', '민준', '지호', '도윤'];
      const gName = R.pick(girlNames);
      const bName = R.pick(boyNames);

      let aTen, aCnt, bTen, bCnt;
      while (true) {
        aTen = R.int(1, 4) * 10;
        aCnt = R.int(2, 8);
        bTen = R.int(1, 4) * 10;
        bCnt = R.int(2, 8);
        if (aTen !== bTen && aTen * aCnt !== bTen * bCnt) break;
      }
      const v1 = aTen * aCnt;
      const v2 = bTen * bCnt;
      const moreName = v1 > v2 ? gName : bName;
      const diff = Math.abs(v1 - v2);

      const askType = R.int(0, 1);
      if (askType === 0) {
        const correct = `${moreName}, $${Math.max(v1, v2)}$개`;
        const lessName = v1 > v2 ? bName : gName;
        const wrongs = [
          `${lessName}, $${Math.max(v1, v2)}$개`,
          `${moreName}, $${Math.min(v1, v2)}$개`,
          `${lessName}, $${Math.min(v1, v2)}$개`,
          `${moreName}, $${Math.max(v1, v2) + 10}$개`,
          `${lessName}, $${Math.max(v1, v2) + 10}$개`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${gName}${H.josa(gName, '과와')} ${bName} 중에서 ${item}${H.josa(item, '을를')} 더 많이 산 사람과 그 개수를 바르게 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawKidsSpeechE44H',
            input: {
              kids: [
                { name: gName, role: 'girl', text: `나는 한 봉지에\n${aTen}개씩 들어 있는 ${item}${H.josa(item, '을를')}\n${aCnt}봉지 샀어.` },
                { name: bName, role: 'boy', text: `나는 한 통에\n${bTen}개씩 들어 있는 ${item}${H.josa(item, '을를')}\n${bCnt}통 샀어.` }
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${gName}: $${aTen} \\times ${aCnt} = ${v1}$(개), ${bName}: $${bTen} \\times ${bCnt} = ${v2}$(개)이므로 더 많이 산 사람은 ${moreName}이고 $${Math.max(v1, v2)}$개이다.`
        };
      } else {
        const correct = `${moreName}, $${diff}$개`;
        const lessName = v1 > v2 ? bName : gName;
        const wrongs = [
          `${lessName}, $${diff}$개`,
          `${moreName}, $${diff + 10}$개`,
          `${lessName}, $${diff + 10}$개`,
          `${moreName}, $${Math.max(v1, v2)}$개`,
          `${lessName}, $${Math.min(v1, v2)}$개`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${gName}${H.josa(gName, '과와')} ${bName} 중에서 ${item}${H.josa(item, '을를')} 더 많이 산 사람과 몇 개 더 많이 샀는지 바르게 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawKidsSpeechE44H',
            input: {
              kids: [
                { name: gName, role: 'girl', text: `나는 한 봉지에\n${aTen}개씩 들어 있는 ${item}${H.josa(item, '을를')}\n${aCnt}봉지 샀어.` },
                { name: bName, role: 'boy', text: `나는 한 통에\n${bTen}개씩 들어 있는 ${item}${H.josa(item, '을를')}\n${bCnt}통 샀어.` }
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${gName}: $${aTen} \\times ${aCnt} = ${v1}$(개), ${bName}: $${bTen} \\times ${bCnt} = ${v2}$(개)이므로 ${moreName}${H.josa(moreName, '이가')} $${diff}$개 더 많이 샀다.`
        };
      }
    }
  });

  // 묶음 6 (번호 21, 22) - 십의 자리와 일의 자리로 나누어 곱하기 [3단계]
  T.push({
    id: 'w30807',
    name: '십의 자리와 일의 자리로 나누어 곱하기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(1, 4);
        aOne = R.int(1, 4);
        b = R.int(2, 4);
        if (aTen * b < 10 && aOne * b < 10) break;
      }
      const a = aTen * 10 + aOne;
      const p1 = aTen * 10 * b;
      const p2 = aOne * b;
      const total = p1 + p2;

      const correct = `㉠ $${b}$, ㉡ $${aOne}$, ㉢ $${p1}$, ㉣ $${p2}$, ㉤ $${total}$`;
      const wrongs = [
        `㉠ $${b}$, ㉡ $${aTen}$, ㉢ $${p1}$, ㉣ $${p2}$, ㉤ $${total}$`,
        `㉠ $${b}$, ㉡ $${aOne}$, ㉢ $${aTen * b}$, ㉣ $${p2}$, ㉤ $${aTen * b + p2}$`,
        `㉠ $${aOne}$, ㉡ $${b}$, ㉢ $${p1}$, ㉣ $${p2}$, ㉤ $${total}$`,
        `㉠ $${b}$, ㉡ $${aOne}$, ㉢ $${p1}$, ㉣ $${p2 + b}$, ㉤ $${total + b}$`,
        `㉠ $${b}$, ㉡ $${aOne}$, ㉢ $${p2}$, ㉣ $${p1}$, ㉤ $${total}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivDiagramE70H',
          input: {
            mode: 'textBox',
            cols: 1,
            lines: [
              `${a} × [㉠] = (${aTen * 10} × ${b}) + ([㉡] × ${b})`,
              `          = [㉢] + [㉣]`,
              `          = [㉤]`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = (${aTen * 10} \\times ${b}) + (${aOne} \\times ${b}) = ${p1} + ${p2} = ${total}$이다.`
      };
    }
  });

  // 묶음 7, 9 (번호 23, 25, 26, 27) - 받아올림이 없는 (몇십몇)×(몇) 세로셈 [2단계]
  T.push({
    id: 'w30808',
    name: '받아올림이 없는 (몇십몇)×(몇) 세로셈 (2단계)',
    pages: [23, 25, 26, 27],
    level: 2,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(1, 4);
        aOne = R.int(1, 4);
        b = R.int(2, 4);
        if (aTen * b < 10 && aOne * b < 10) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawMulVertE72H',
          input: { mode: 'single', a: [aTen, aOne], b: b }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 8 (번호 24) - 받아올림이 없는 (몇십몇)×(몇) 두 세로셈 [2단계]
  T.push({
    id: 'w30809',
    name: '받아올림이 없는 (몇십몇)×(몇) 두 세로셈 계산하기',
    pages: [24],
    level: 2,
    gen(R) {
      let a1Ten, a1One, b1, a2Ten, a2One, b2;
      while (true) {
        a1Ten = R.int(1, 4); a1One = R.int(1, 4); b1 = R.int(2, 4);
        a2Ten = R.int(1, 4); a2One = R.int(1, 4); b2 = R.int(2, 4);
        if (a1Ten * b1 < 10 && a1One * b1 < 10 && a2Ten * b2 < 10 && a2One * b2 < 10) {
          if (a1Ten * 10 + a1One !== a2Ten * 10 + a2One || b1 !== b2) break;
        }
      }
      const a1 = a1Ten * 10 + a1One;
      const a2 = a2Ten * 10 + a2One;
      const v1 = a1 * b1;
      const v2 = a2 * b2;

      const correct = `(1) $${v1}$, (2) $${v2}$`;
      const wrongs = [
        `(1) $${v1 + 10}$, (2) $${v2}$`,
        `(1) $${v1}$, (2) $${v2 + 10}$`,
        `(1) $${v2}$, (2) $${v1}$`,
        `(1) $${v1 - b1}$, (2) $${v2 + b2}$`,
        `(1) $${v1 + b1}$, (2) $${v2 - b2}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '(1)과 (2)의 계산 결과를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulVertE75H',
          input: {
            mode: 'pair',
            left: { a: [a1Ten, a1One], b: b1 },
            right: { a: [a2Ten, a2One], b: b2 }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${a1} \\times ${b1} = ${v1}$, (2) $${a2} \\times ${b2} = ${v2}$이다.`
      };
    }
  });

  // 묶음 10 (번호 28) - 받아올림이 없는 (몇십몇)×(몇) 세로셈 [3단계]
  T.push({
    id: 'w30810',
    name: '받아올림이 없는 (몇십몇)×(몇) 세로셈 (3단계)',
    pages: [28],
    level: 3,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(1, 4);
        aOne = R.int(1, 4);
        b = R.int(2, 4);
        if (aTen * b < 10 && aOne * b < 10) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawMulVertE73H',
          input: { mode: 'single', a: [aTen, aOne], b: [b] }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 11 (번호 29, 30, 31, 32) - 받아올림이 없는 (몇십몇)×(몇) 가로셈 [1단계]
  T.push({
    id: 'w30811',
    name: '받아올림이 없는 (몇십몇)×(몇) 가로셈',
    pages: [29, 30, 31, 32],
    level: 1,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(1, 4);
        aOne = R.int(1, 4);
        b = R.int(2, 4);
        if (aTen * b < 10 && aOne * b < 10) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      return {
        question: `계산을 하세요.\n$${a} \\times ${b} =$ □`,
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 12 (번호 33, 34) - 이어서 곱하기 화살표 도식 [3단계]
  T.push({
    id: 'w30812',
    name: '화살표를 따라 이어서 곱하기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const combos = [
        [11, 2, 2], [11, 2, 3], [11, 2, 4], [11, 3, 2], [11, 3, 3], [11, 4, 2],
        [12, 2, 2], [12, 2, 3], [12, 2, 4], [12, 3, 2], [12, 4, 2],
        [13, 2, 2], [13, 2, 3], [13, 3, 2],
        [14, 2, 2],
        [21, 2, 2], [21, 2, 3], [21, 2, 4], [21, 3, 2], [21, 4, 2],
        [22, 2, 2],
        [31, 2, 2], [31, 2, 3], [31, 3, 2],
        [32, 2, 2]
      ];
      const [start, m1, m2] = R.pick(combos);
      const v1 = start * m1;
      const v2 = v1 * m2;

      const correct = `㉠ $${v1}$, ㉡ $${v2}$`;
      const wrongs = [
        `㉠ $${v1}$, ㉡ $${start * m2}$`,
        `㉠ $${v1 + 10}$, ㉡ $${v2 + 10}$`,
        `㉠ $${v1}$, ㉡ $${v1 + m2}$`,
        `㉠ $${start + m1}$, ㉡ $${(start + m1) * m2}$`,
        `㉠ $${v2}$, ㉡ $${v1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubDiagramE36H',
          input: {
            mode: 'flow',
            start: start,
            steps: [
              { op: `× ${m1}`, val: '㉠' },
              { op: `× ${m2}`, val: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $= ${start} \\times ${m1} = ${v1}$, ㉡ $= ${v1} \\times ${m2} = ${v2}$이다.`
      };
    }
  });

  // 묶음 13 (번호 35, 36, 37, 38) - 받아올림이 없는 (몇십몇)×(몇) 문장제 [4단계]
  T.push({
    id: 'w30813',
    name: '받아올림이 없는 (몇십몇)×(몇) 문장제',
    pages: [35, 36, 37, 38],
    level: 4,
    gen(R) {
      const templates = [
        {
          q: (a, b) => `긴 의자 한 개에 $${b}$명씩 앉을 수 있습니다. 긴 의자 $${a}$개에는 모두 몇 명이 앉을 수 있는지 구하세요.`,
          sol: (a, b, ans) => `긴 의자 $${a}$개에 앉을 수 있는 사람은 $${a} \\times ${b} = ${ans}$(명)이다.`
        },
        {
          q: (a, b) => `어항마다 금붕어가 $${a}$마리씩 들어 있습니다. 어항 $${b}$개에 들어 있는 금붕어는 모두 몇 마리인지 구하세요.`,
          sol: (a, b, ans) => `어항 $${b}$개에 들어 있는 금붕어는 $${a} \\times ${b} = ${ans}$(마리)이다.`
        },
        {
          q: (a, b) => `사탕이 한 봉지에 $${a}$개씩 들어 있습니다. 이 사탕 $${b}$봉지에는 몇 개의 사탕이 들어 있는지 구하세요.`,
          sol: (a, b, ans) => `사탕 $${b}$봉지에 들어 있는 사탕은 $${a} \\times ${b} = ${ans}$(개)이다.`
        },
        {
          q: (a, b) => `색연필이 한 상자에 $${a}$자루씩 들어 있습니다. $${b}$상자에 들어 있는 색연필은 모두 몇 자루인지 구하세요.`,
          sol: (a, b, ans) => `색연필 $${b}$상자에 들어 있는 색연필은 $${a} \\times ${b} = ${ans}$(자루)이다.`
        },
        {
          q: (a, b) => `화단 한 개에 꽃을 $${a}$송이씩 심었습니다. 화단 $${b}$개에 심은 꽃은 모두 몇 송이인지 구하세요.`,
          sol: (a, b, ans) => `화단 $${b}$개에 심은 꽃은 $${a} \\times ${b} = ${ans}$(송이)이다.`
        }
      ];

      let aTen, aOne, b;
      while (true) {
        aTen = R.int(1, 4);
        aOne = R.int(1, 4);
        b = R.int(2, 8);
        if (aTen * b < 10 && aOne * b < 10) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      const tpl = R.pick(templates);

      return {
        question: tpl.q(a, b),
        answer: ans,
        solution: tpl.sol(a, b, ans)
      };
    }
  });

  // 묶음 14, 16, 17 (번호 39, 40, 49, 50, 51, 52) - 십의 자리에서 받아올림이 있는 (몇십몇)×(몇) 세로셈 [1단계]
  T.push({
    id: 'w30814',
    name: '십의 자리에서 받아올림이 있는 (몇십몇)×(몇) 세로셈',
    pages: [39, 40, 49, 50, 51, 52],
    level: 1,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(3, 9);
        aOne = R.int(1, 4);
        b = R.int(2, 9);
        if (aTen * b >= 10 && aOne * b < 10) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: {
          tool: 'drawMulVertE73H',
          input: { mode: 'single', a: [aTen, aOne], b: [b] }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 15 (번호 41, 42, 43, 44, 46, 47, 48) - 받아올림이 한 번 있는 (몇십몇)×(몇) 세로셈 [1단계]
  T.push({
    id: 'w30815',
    name: '받아올림이 한 번 있는 (몇십몇)×(몇) 세로셈',
    pages: [41, 42, 43, 44, 46, 47, 48],
    level: 1,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(1, 8);
        aOne = R.int(2, 9);
        b = R.int(2, 8);
        const c1 = Math.floor((aOne * b) / 10);
        if ((c1 > 0 && aTen * b + c1 < 10) || (c1 === 0 && aTen * b >= 10)) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: {
          tool: 'drawMulVertE72H',
          input: { mode: 'single', a: [aTen, aOne], b: b }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 15 (번호 45) - 일의 자리에서 받아올림이 있는 (몇십몇)×(몇) 상자 가로셈 [1단계]
  T.push({
    id: 'w30816',
    name: '일의 자리에서 받아올림이 있는 (몇십몇)×(몇) 가로셈 (상자)',
    pages: [45],
    level: 1,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(1, 4);
        aOne = R.int(3, 9);
        b = R.int(2, 8);
        const c1 = Math.floor((aOne * b) / 10);
        if (c1 > 0 && aTen * b + c1 < 10) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: {
          tool: 'drawMulBoxE48H',
          input: { mode: 'textBox', lines: [`${a} × ${b}`], cols: 1 }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 18 (번호 53, 54, 55, 56, 57, 58, 59, 60) - 받아올림이 한 번 있는 (몇십몇)×(몇) 가로셈 [1단계]
  T.push({
    id: 'w30817',
    name: '받아올림이 한 번 있는 (몇십몇)×(몇) 가로셈',
    pages: [53, 54, 55, 56, 57, 58, 59, 60],
    level: 1,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(1, 9);
        aOne = R.int(1, 9);
        b = R.int(2, 8);
        const c1 = Math.floor((aOne * b) / 10);
        if ((c1 > 0 && aTen * b + c1 < 10) || (c1 === 0 && aTen * b >= 10)) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      return {
        question: `곱셈을 하세요.\n$${a} \\times ${b} =$ □`,
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 19 (번호 61, 62) - 십의 자리에서 받아올림이 있는 (몇십몇)×(몇) 도식·연산 기계 [1단계]
  T.push({
    id: 'w30818',
    name: '십의 자리에서 받아올림이 있는 (몇십몇)×(몇) 도식',
    pages: [61, 62],
    level: 1,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(3, 9);
        aOne = R.int(1, 4);
        b = R.int(2, 8);
        if (aTen * b >= 10 && aOne * b < 10) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      const style = R.int(0, 1);

      if (style === 0) {
        return {
          question: '□ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawDiagramE21H',
            input: { mode: 'flowOp', start: a, steps: [{ op: `×${b}`, val: '□' }] }
          },
          answer: ans,
          solution: `$${a} \\times ${b} = ${ans}$이다.`
        };
      } else {
        return {
          question: '□ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawMulTableDiagramE46H',
            input: { mode: 'flow', start: a, steps: [{ op: `× ${b}`, val: '□' }], style: 'machine' }
          },
          answer: ans,
          solution: `$${a} \\times ${b} = ${ans}$이다.`
        };
      }
    }
  });

  // 묶음 20 (번호 63, 64) - 십의 자리에서 받아올림이 있는 (몇십몇)×(몇) 문장제 [4단계]
  T.push({
    id: 'w30819',
    name: '십의 자리에서 받아올림이 있는 (몇십몇)×(몇) 문장제',
    pages: [63, 64],
    level: 4,
    gen(R) {
      const templates = [
        {
          q: (a, b) => `배가 한 상자에 $${a}$개씩 들어 있습니다. $${b}$상자에 들어 있는 배는 모두 몇 개인지 구하세요.`,
          sol: (a, b, ans) => `$${b}$상자에 들어 있는 배는 $${a} \\times ${b} = ${ans}$(개)이다.`
        },
        {
          q: (a, b) => `혜진이는 둘레가 $${a}\\text{ m}$인 원 모양의 산책로를 $${b}$바퀴 걸었습니다. 혜진이가 걸은 거리는 모두 몇 $\\text{m}$인지 구하세요.`,
          sol: (a, b, ans) => `혜진이가 걸은 거리는 $${a} \\times ${b} = ${ans}(\\text{m})$이다.`
        },
        {
          q: (a, b) => `사과가 한 상자에 $${a}$개씩 들어 있습니다. $${b}$상자에 들어 있는 사과는 모두 몇 개인지 구하세요.`,
          sol: (a, b, ans) => `$${b}$상자에 들어 있는 사과는 $${a} \\times ${b} = ${ans}$(개)이다.`
        },
        {
          q: (a, b) => `민호는 한 바퀴가 $${a}\\text{ m}$인 운동장을 $${b}$바퀴 달렸습니다. 민호가 달린 거리는 모두 몇 $\\text{m}$인지 구하세요.`,
          sol: (a, b, ans) => `민호가 달린 거리는 $${a} \\times ${b} = ${ans}(\\text{m})$이다.`
        },
        {
          q: (a, b) => `귤이 한 바구니에 $${a}$개씩 들어 있습니다. $${b}$바구니에 들어 있는 귤은 모두 몇 개인지 구하세요.`,
          sol: (a, b, ans) => `$${b}$바구니에 들어 있는 귤은 $${a} \\times ${b} = ${ans}$(개)이다.`
        }
      ];

      let aTen, aOne, b;
      while (true) {
        aTen = R.int(3, 9);
        aOne = R.int(1, 4);
        b = R.int(2, 9);
        if (aTen * b >= 10 && aOne * b < 10) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      const tpl = R.pick(templates);

      return {
        question: tpl.q(a, b),
        answer: ans,
        solution: tpl.sol(a, b, ans)
      };
    }
  });

  // 묶음 21 (번호 65) - 세로셈 빈칸(복면산) 채우기 [4단계]
  T.push({
    id: 'w30820',
    name: '(몇십몇)×(몇) 세로셈의 빈칸 채우기',
    pages: [65],
    level: 4,
    gen(R) {
      // 일의 자리 곱이 유일하게 결정되도록 홀수 또는 5와 서로소인 b나 결과가 겹치지 않는 조합 선택
      const valid = [];
      for (let aTen = 2; aTen <= 8; aTen++) {
        for (let b = 2; b <= 9; b++) {
          for (let aOne = 1; aOne <= 9; aOne++) {
            const prod = (aTen * 10 + aOne) * b;
            if (prod < 100) continue;
            const pH = Math.floor(prod / 100);
            const pT = Math.floor((prod % 100) / 10);
            const pO = prod % 10;
            // 같은 aTen, b, pT, pO를 만드는 다른 aOne이 없는지 확인
            let unique = true;
            for (let x = 0; x <= 9; x++) {
              if (x === aOne) continue;
              const p2 = (aTen * 10 + x) * b;
              if (p2 >= 100 && Math.floor((p2 % 100) / 10) === pT && p2 % 10 === pO) {
                unique = false;
              }
            }
            if (unique) valid.push([aTen, aOne, b, pH, pT, pO]);
          }
        }
      }
      const [aTen, aOne, b, pH, pT, pO] = R.pick(valid);
      const a = aTen * 10 + aOne;
      const prod = a * b;

      const correct = `㉠ $${aOne}$, ㉡ $${pH}$`;
      const wrongs = [];
      for (const [d1, d2] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [1, 1], [-1, 1]]) {
        const w1 = aOne + d1;
        const w2 = pH + d2;
        if (w1 >= 1 && w1 <= 9 && w2 >= 1 && w2 <= 9) {
          wrongs.push(`㉠ $${w1}$, ㉡ $${w2}$`);
        }
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulVerticalE74H',
          input: {
            mode: 'single',
            boxed: true,
            a: [aTen, '㉠'],
            b: ['', b],
            res: ['㉡', pT, pO]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = ${prod}$이므로 ㉠ $= ${aOne}$, ㉡ $= ${pH}$이다.`
      };
    }
  });

  // 묶음 22 (번호 66, 67, 68, 69) - 곱셈 결과 어림하기 [4단계]
  T.push({
    id: 'w30821',
    name: '(몇십몇)×(몇)의 계산 결과 어림하기',
    pages: [66, 67, 68, 69],
    level: 4,
    gen(R) {
      const aTen = R.int(1, 4);
      const aOne = R.pick([8, 9]);
      const b = R.int(2, 5);
      const a = aTen * 10 + aOne;
      const lowTen = aTen * 10;
      const highTen = (aTen + 1) * 10;
      const lowEst = lowTen * b;
      const highEst = highTen * b;
      const exact = a * b;

      const boyNames = ['재영', '진우', '우진', '민준', '도윤'];
      const girlNames = ['정민', '지윤', '지민', '서윤', '수아'];
      const bName = R.pick(boyNames);
      const gName = R.pick(girlNames);

      const textLow = `일의 자리 숫자 ${aOne}${H.josa(aOne, '을를')}\n없다고 생각하고 ${lowTen}\n에 ${b}${H.josa(b, '을를')} 곱해서 ${lowEst}${H.josa(lowEst, '이다').slice(0, -1)}\n라고 어림했어.`;
      const textHigh = `${a}${H.josa(a, '은는')} ${lowTen}보다 ${highTen}에\n더 가까우므로 ${highTen}에\n${b}${H.josa(b, '을를')} 곱해서 ${highEst}${H.josa(highEst, '이다').slice(0, -1)}\n라고 어림했어.`;

      const swap = R.int(0, 1);
      const rightKidName = gName;
      const wrongKidName = bName;

      const kids = swap === 0
        ? [
            { name: bName, role: 'boy', text: textLow },
            { name: gName, role: 'girl', text: textHigh }
          ]
        : [
            { name: gName, role: 'girl', text: textHigh },
            { name: bName, role: 'boy', text: textLow }
          ];

      const correct = `${rightKidName}, 실제 계산 결과: $${exact}$`;
      const wrongs = [
        `${wrongKidName}, 실제 계산 결과: $${exact}$`,
        `${rightKidName}, 실제 계산 결과: $${exact - b}$`,
        `${wrongKidName}, 실제 계산 결과: $${exact - b}$`,
        `${rightKidName}, 실제 계산 결과: $${exact + 10}$`,
        `${wrongKidName}, 실제 계산 결과: $${exact + 10}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${a} \\times ${b}$${H.josa(b, '을를')} 실제로 계산한 결과에 더 가깝게 어림한 사람과 실제 계산 결과를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawKidsSpeechE44H',
          input: { kids: kids }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = ${exact}$이고, $${exact}$${H.josa(exact, '은는')} $${lowEst}$보다 $${highEst}$에 더 가깝다. 따라서 더 가깝게 어림한 사람은 ${rightKidName}이다.`
      };
    }
  });

  // 묶음 23 (번호 70) - 일의 자리에서 받아올림이 있는 (몇십몇)×(몇) 두 세로셈 [2단계]
  T.push({
    id: 'w30822',
    name: '일의 자리에서 받아올림이 있는 (몇십몇)×(몇) 두 세로셈',
    pages: [70],
    level: 2,
    gen(R) {
      function pickOne() {
        while (true) {
          const t = R.int(1, 3);
          const o = R.int(3, 9);
          const b = R.int(2, 4);
          const c = Math.floor((o * b) / 10);
          if (c > 0 && t * b + c < 10) return [t, o, b];
        }
      }
      const [t1, o1, b1] = pickOne();
      let [t2, o2, b2] = pickOne();
      while (t1 === t2 && o1 === o2 && b1 === b2) {
        [t2, o2, b2] = pickOne();
      }
      const a1 = t1 * 10 + o1;
      const a2 = t2 * 10 + o2;
      const v1 = a1 * b1;
      const v2 = a2 * b2;

      const correct = `(1) $${v1}$, (2) $${v2}$`;
      const wrongs = [
        `(1) $${v1 - 10}$, (2) $${v2}$`,
        `(1) $${v1}$, (2) $${v2 - 10}$`,
        `(1) $${v1 + 10}$, (2) $${v2 + 10}$`,
        `(1) $${v2}$, (2) $${v1}$`,
        `(1) $${v1 - 10}$, (2) $${v2 - 10}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '(1)과 (2)의 계산 결과를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulVertE75H',
          input: {
            mode: 'pair',
            left: { a: [t1, o1], b: b1 },
            right: { a: [t2, o2], b: b2 }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${a1} \\times ${b1} = ${v1}$, (2) $${a2} \\times ${b2} = ${v2}$이다.`
      };
    }
  });

  // 묶음 24 (번호 71, 72, 73) - 일의 자리에서 받아올림이 있는 (몇십몇)×(몇) 가로셈 [2단계]
  T.push({
    id: 'w30823',
    name: '일의 자리에서 받아올림이 있는 (몇십몇)×(몇) 가로셈 (2단계)',
    pages: [71, 72, 73],
    level: 2,
    gen(R) {
      let aTen, aOne, b;
      while (true) {
        aTen = R.int(1, 4);
        aOne = R.int(3, 9);
        b = R.int(2, 4);
        const c = Math.floor((aOne * b) / 10);
        if (c > 0 && aTen * b + c < 10) break;
      }
      const a = aTen * 10 + aOne;
      const ans = a * b;
      return {
        question: `계산해 보세요.\n$${a} \\times ${b} =$ □`,
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  return {
    unit: 'w308',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w308',e)}}
