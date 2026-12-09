// ---- w406
if(!CALLS['w406']){CALLS['w406']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1: 번호 1, 2 (단계 3)
  T.push({
    id: 'w40601',
    name: '두 각의 합과 차 구하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const a1 = R.int(7, 14) * 10;
      const a2 = R.int(2, 6) * 5;
      const sum = a1 + a2;
      const diff = a1 - a2;
      const correct = `합: $${sum}^\\circ$, 차: $${diff}^\\circ$`;
      const wrongs = [
        `합: $${sum + 10}^\\circ$, 차: $${diff}^\\circ$`,
        `합: $${sum}^\\circ$, 차: $${diff - 10}^\\circ$`,
        `합: $${sum - 10}^\\circ$, 차: $${diff + 10}^\\circ$`,
        `합: $${sum + 5}^\\circ$, 차: $${diff - 5}^\\circ$`,
        `합: $${diff}^\\circ$, 차: $${sum}^\\circ$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 두 각도의 합과 차를 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawAngleBasicE114H', input: { mode: 'twoAngles', left: { deg: a1 }, right: { deg: a2 } } },
        choices,
        answer,
        solution: `두 각도의 합은 $${a1}^\\circ + ${a2}^\\circ = ${sum}^\\circ$이고, 차는 $${a1}^\\circ - ${a2}^\\circ = ${diff}^\\circ$이다.`
      };
    }
  });

  // 묶음 2, 14: 번호 3, 4, 26 (단계 2)
  T.push({
    id: 'w40602',
    name: '각도의 차 계산하기 (2단계)',
    pages: [3, 4, 26],
    level: 2,
    gen(R) {
      const a2 = R.int(2, 9) * 5;
      const diff = R.int(2, 16) * 5;
      const a1 = a2 + diff;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawAngleBoxE114H', input: { mode: 'expr', lines: [`${a1}° − ${a2}° = □°`] } },
        answer: diff,
        solution: `$${a1}^\\circ - ${a2}^\\circ = ${diff}^\\circ$이므로 □ 안에 알맞은 수는 $${diff}$이다.`
      };
    }
  });

  // 묶음 3: 번호 5 (단계 1)
  T.push({
    id: 'w40603',
    name: '각도의 차 계산하기 (1단계)',
    pages: [5],
    level: 1,
    gen(R) {
      const a2 = R.int(2, 8) * 5;
      const diff = R.int(3, 12) * 5;
      const a1 = a2 + diff;
      return {
        question: '각도의 차를 구하여 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawAngleBoxE114H', input: { mode: 'expr', lines: [`${a1}° − ${a2}° = □°`] } },
        answer: diff,
        solution: `$${a1}^\\circ - ${a2}^\\circ = ${diff}^\\circ$이므로 □ 안에 알맞은 수는 $${diff}$이다.`
      };
    }
  });

  // 묶음 4: 번호 6, 7 (단계 4)
  T.push({
    id: 'w40604',
    name: '세 각 중 가장 큰 각과 가장 작은 각의 합 또는 차',
    pages: [6, 7],
    level: 4,
    gen(R) {
      const small = R.int(5, 11) * 5;
      const mid = R.int(13, 19) * 5;
      const large = R.int(21, 29) * 5;
      const askSum = R.pick([true, false]);
      const arr = R.shuffle([small, mid, large]);
      const labels = ['가', '나', '다'];
      const items = arr.map((deg, idx) => ({
        label: labels[idx],
        kind: 'rays',
        base: 'open',
        start: R.pick([0, 10, 20, 35, 190]),
        angles: [{ v: deg, show: deg + '°' }]
      }));
      const ans = askSum ? large + small : large - small;
      const word = askSum ? '합' : '차';
      const op = askSum ? '+' : '-';
      return {
        question: `가장 큰 각도와 가장 작은 각도의 ${word}${H.josa(word, '을를')} 구하면 몇 도인지 수를 쓰세요.`,
        figure: { tool: 'drawAngleExact', input: { kind: 'group', cols: 3, items } },
        answer: ans,
        solution: `가장 큰 각도는 $${large}^\\circ$이고 가장 작은 각도는 $${small}^\\circ$이므로 두 각도의 ${word}${H.josa(word, '은는')} $${large}^\\circ ${op} ${small}^\\circ = ${ans}^\\circ$이다.`
      };
    }
  });

  // 묶음 5: 번호 8, 9, 10, 11 (단계 4)
  T.push({
    id: 'w40605',
    name: '생활 속 각도의 차 구하기',
    pages: [8, 9, 10, 11],
    level: 4,
    gen(R) {
      const isLamp = R.pick([true, false]);
      const name = R.pick(['재호', '연희', '소미', '민수', '지우', '하은']);
      const a1 = R.int(7, 13) * 5;
      const diff = R.int(3, 11) * 5;
      const a2 = a1 + diff;
      if (isLamp) {
        return {
          question: `${name}${H.josa(name, '은는')} 스탠드를 켜고 책을 읽은 다음 그림을 그렸습니다. 책을 읽을 때의 스탠드 각도가 $${a1}^\\circ$이고 그림을 그릴 때의 스탠드 각도가 $${a2}^\\circ$라면, 그림을 그릴 때는 책을 읽을 때보다 스탠드 각도를 몇 도 더 높였는지 수를 쓰세요.`,
          figure: { tool: 'drawAngleSceneE114H', input: { mode: 'lampPair', a1, a2 } },
          answer: diff,
          solution: `$${a2}^\\circ - ${a1}^\\circ = ${diff}^\\circ$이므로 스탠드 각도를 $${diff}^\\circ$ 더 높였다.`
        };
      } else {
        return {
          question: `${name}${H.josa(name, '은는')} 각도 조절 책상에서 책을 읽고 있습니다. 처음 책상의 각도가 $${a1}^\\circ$였고 높인 뒤의 각도가 $${a2}^\\circ$라면, 책상 각도를 몇 도 더 높였는지 수를 쓰세요.`,
                    answer: diff,
          solution: `$${a2}^\\circ - ${a1}^\\circ = ${diff}^\\circ$이므로 책상 각도를 $${diff}^\\circ$ 더 높였다.`
        };
      }
    }
  });

  // 묶음 6 (유형 A - 쪼갠 각의 차): 번호 12, 14 (단계 4)
  T.push({
    id: 'w40606',
    name: '전체 각도와 부분 각도로 나머지 각도 구하기',
    pages: [12, 14],
    level: 4,
    gen(R) {
      const part = R.int(4, 11) * 5;
      const ans = R.int(6, 15) * 5;
      const total = part + ans;
      return {
        question: `그림에서 두 각을 합한 전체 각도는 $${total}^\\circ$입니다. □ 안에 알맞은 수를 쓰세요.`,
        figure: { tool: 'drawAngleExact', input: { kind: 'rays', base: 'open', angles: [part, { v: ans, show: '□°' }] } },
        answer: ans,
        solution: `$${total}^\\circ - ${part}^\\circ = ${ans}^\\circ$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 6 (유형 B - 직선/직각 위의 각도): 번호 13, 15 (단계 4)
  T.push({
    id: 'w40607',
    name: '직선과 직각을 이용하여 각도 구하기',
    pages: [13, 15],
    level: 4,
    gen(R) {
      const isRightSplit = R.pick([true, false]);
      if (isRightSplit) {
        const a = R.int(4, 14) * 5;
        const ans = 90 - a;
        return {
          question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'rays',
              base: 'line',
              angles: [a, { v: ans, show: '□°' }, 90]
            }
          },
          answer: ans,
          solution: `직각은 $90^\\circ$이므로 $90^\\circ - ${a}^\\circ = ${ans}^\\circ$이다.`
        };
      } else {
        const left = R.int(5, 11) * 5;
        const right = R.int(5, 11) * 5;
        const ans = 180 - left - right;
        return {
          question: '그림을 보고 ㉠의 각도는 몇 도인지 수를 쓰세요.',
          figure: { tool: 'drawAngleBasicE114H', input: { mode: 'subArc', a1: left, a2: right } },
          answer: ans,
          solution: `일직선이 이루는 각도는 $180^\\circ$이므로 $180^\\circ - ${left}^\\circ - ${right}^\\circ = ${ans}^\\circ$이다.`
        };
      }
    }
  });

  // 묶음 7: 번호 16, 17 (단계 3)
  T.push({
    id: 'w40608',
    name: '기준 각을 이용하여 각도 어림하기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const isThreeCompare = R.pick([true, false]);
      if (isThreeCompare) {
        const a1 = R.pick([50, 60, 65, 70]);
        const mid = a1 + 10;
        const g1 = a1 - 5;
        const g2 = mid;
        const g3 = 100 + R.pick([0, 5, 10]);
        const { choices, answer } = H.choices(
          R,
          `나. 약 $${g2}^\\circ$`,
          [
            `가. 약 $${g1}^\\circ$`,
            `다. 약 $${g3}^\\circ$`,
            `라. 약 $${a1 - 15}^\\circ$`,
            `마. 약 $${g3 + 15}^\\circ$`
          ]
        );
        return {
          question: '양쪽에 있는 각의 크기를 보고 가운데에 있는 각의 크기를 바르게 어림한 것을 고르세요.',
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'group',
              cols: 3,
              items: [
                { label: '', kind: 'rays', base: 'open', angles: [a1] },
                { label: '', kind: 'rays', base: 'open', angles: [{ v: mid, show: '' }] },
                { label: '', kind: 'rays', base: 'open', angles: [90] }
              ]
            }
          },
          choices,
          answer,
          solution: `가운데 각은 $${a1}^\\circ$보다 크고 직각($90^\\circ$)보다 작으므로 약 $${g2}^\\circ$이다.`
        };
      } else {
        const ref = R.pick([30, 45, 60]);
        const target = ref + 15;
        const { choices, answer } = H.choices(
          R,
          `약 $${target}^\\circ$`,
          [
            `약 $${Math.max(10, ref - 25)}^\\circ$`,
            `약 $${ref - 10}^\\circ$`,
            `약 $${target + 25}^\\circ$`,
            `약 $${target + 40}^\\circ$`
          ]
        );
        return {
          question: '왼쪽 각의 크기를 이용하여 오른쪽에 표시한 각도를 바르게 어림한 것을 고르세요.',
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'group',
              cols: 2,
              items: [
                { label: '', kind: 'rays', base: 'open', angles: [ref] },
                { label: '', kind: 'rays', base: 'open', angles: [{ v: target, show: '' }] }
              ]
            }
          },
          choices,
          answer,
          solution: `오른쪽 각은 $${ref}^\\circ$보다 조금 더 크므로 약 $${target}^\\circ$이다.`
        };
      }
    }
  });

  // 묶음 8: 번호 18 (단계 2)
  T.push({
    id: 'w40609',
    name: '두 친구 중 각도를 더 잘 어림한 사람 찾기 (2단계)',
    pages: [18],
    level: 2,
    gen(R) {
      const pairs = [
        ['진주', '수호'],
        ['민준', '서연'],
        ['지호', '하은'],
        ['도윤', '수아'],
        ['시우', '지아']
      ];
      const [n1, n2] = R.pick(pairs);
      const deg = R.pick([65, 70, 75, 80, 100, 110, 115, 120]);
      const diff = R.pick([20, 25, 30]);
      const bad = deg <= 90 ? deg - diff : deg + diff;
      const firstCorrect = R.pick([true, false]);
      const deg1 = firstCorrect ? deg : bad;
      const deg2 = firstCorrect ? bad : deg;
      const correctName = firstCorrect ? n1 : n2;
      const wrongName = firstCorrect ? n2 : n1;
      const { choices, answer } = H.choices(R, `${correctName}, 약 $${deg}^\\circ$`, [
        `${wrongName}, 약 $${bad}^\\circ$`,
        `${correctName}, 약 $${bad}^\\circ$`,
        `${wrongName}, 약 $${deg}^\\circ$`,
        `${correctName}, 약 $${deg + 40}^\\circ$`
      ]);
      return {
        question: `${n1}의 어림은 약 $${deg1}^\\circ$, ${n2}의 어림은 약 $${deg2}^\\circ$입니다. 그림의 각을 보고 어림을 더 잘한 친구와 어림한 각도를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawAngleExact',
          input: { kind: 'rays', base: 'open', angles: [{ v: deg, show: '' }] }
        },
        choices,
        answer,
        solution: `주어진 각의 크기는 약 $${deg}^\\circ$이므로 $${deg}^\\circ$쯤으로 어림한 ${correctName}${H.josa(correctName, '이가')} 어림을 더 잘했다.`
      };
    }
  });

  // 묶음 9: 번호 19 (단계 3)
  T.push({
    id: 'w40610',
    name: '두 친구 중 각도를 더 잘 어림한 사람 찾기 (3단계)',
    pages: [19],
    level: 3,
    gen(R) {
      const pairs = [
        ['지영', '수진'],
        ['현우', '유나'],
        ['태민', '소율'],
        ['준서', '다은'],
        ['우진', '채원']
      ];
      const [n1, n2] = R.pick(pairs);
      const deg = R.pick([35, 40, 45, 50, 125, 130, 135, 140]);
      const diff = R.pick([20, 25, 30]);
      const bad = deg <= 90 ? deg + diff : deg - diff;
      const firstCorrect = R.pick([true, false]);
      const deg1 = firstCorrect ? deg : bad;
      const deg2 = firstCorrect ? bad : deg;
      const correctName = firstCorrect ? n1 : n2;
      const wrongName = firstCorrect ? n2 : n1;
      const { choices, answer } = H.choices(R, `${correctName}, 약 $${deg}^\\circ$`, [
        `${wrongName}, 약 $${bad}^\\circ$`,
        `${correctName}, 약 $${bad}^\\circ$`,
        `${wrongName}, 약 $${deg}^\\circ$`,
        `${correctName}, 약 $${deg + 35}^\\circ$`
      ]);
      return {
        question: `${n1}의 어림은 약 $${deg1}^\\circ$, ${n2}의 어림은 약 $${deg2}^\\circ$입니다. 그림의 각을 보고 어림을 더 잘한 친구와 어림한 각도를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawAngleExact',
          input: { kind: 'rays', base: 'open', angles: [{ v: deg, show: '' }] }
        },
        choices,
        answer,
        solution: `주어진 각의 크기는 약 $${deg}^\\circ$이므로 $${deg}^\\circ$쯤으로 어림한 ${correctName}${H.josa(correctName, '이가')} 어림을 더 잘했다.`
      };
    }
  });

  // 묶음 10: 번호 20, 21 (단계 4)
  T.push({
    id: 'w40611',
    name: '두 각을 이어 붙여 각도의 합 구하기',
    pages: [20, 21],
    level: 4,
    gen(R) {
      const a1 = R.int(6, 17) * 5;
      const a2 = R.int(6, 17) * 5;
      const sum = a1 + a2;
      return {
        question: '그림을 보고 두 각도의 합을 구하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAngleBasicE114H',
          input: { mode: 'sum', a1, a2, expr: `${a1}° + ${a2}° = □°` }
        },
        answer: sum,
        solution: `두 각도의 합은 $${a1}^\\circ + ${a2}^\\circ = ${sum}^\\circ$이므로 □ 안에 알맞은 수는 $${sum}$이다.`
      };
    }
  });

  // 묶음 11: 번호 22, 23 (단계 4)
  T.push({
    id: 'w40612',
    name: '두 각을 겹쳐 각도의 차 구하기',
    pages: [22, 23],
    level: 4,
    gen(R) {
      const a2 = R.int(5, 11) * 5;
      const diff = R.int(6, 15) * 5;
      const a1 = a2 + diff;
      const correct = `$${a1}$, $${a2}$, $${diff}$`;
      const wrongs = [
        `$${a1}$, $${a2}$, $${a1 + a2}$`,
        `$${a2}$, $${a1}$, $${diff}$`,
        `$${a1}$, $${a2}$, $${diff + 10}$`,
        `$${a1 + 10}$, $${a2}$, $${diff - 10}$`,
        `$${a1}$, $${a2 + 5}$, $${diff - 5}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `가의 각도는 $${a1}^\\circ$이고 나의 각도는 $${a2}^\\circ$입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n가 $-$ 나 $=$ ㉠$^\\circ -$ ㉡$^\\circ =$ ㉢$^\\circ$`,
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'group',
            cols: 2,
            items: [
              { label: '가', kind: 'rays', base: 'open', angles: [a1] },
              { label: '나', kind: 'rays', base: 'open', angles: [a2] }
            ]
          }
        },
        choices,
        answer,
        solution: `두 각도의 차는 $${a1}^\\circ - ${a2}^\\circ = ${diff}^\\circ$이므로 ㉠은 $${a1}$, ㉡은 $${a2}$, ㉢은 $${diff}$이다.`
      };
    }
  });

  // 묶음 12, 13: 번호 24, 25 (단계 2)
  T.push({
    id: 'w40613',
    name: '각도의 합 계산하기 (2단계)',
    pages: [24, 25],
    level: 2,
    gen(R) {
      const a1 = R.int(12, 42) * 5;
      const a2 = R.int(5, 22) * 5;
      const sum = a1 + a2;
      return {
        question: '각도의 합을 구하여 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawAngleBoxE114H', input: { mode: 'expr', lines: [`${a1}° + ${a2}° = □°`] } },
        answer: sum,
        solution: `$${a1}^\\circ + ${a2}^\\circ = ${sum}^\\circ$이므로 □ 안에 알맞은 수는 $${sum}$이다.`
      };
    }
  });

  // 묶음 15: 번호 27, 28 (단계 4)
  T.push({
    id: 'w40614',
    name: '두 각의 크기로 합과 차 함께 구하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const a1 = R.int(18, 28) * 5;
      const a2 = R.int(5, 13) * 5;
      const sum = a1 + a2;
      const diff = a1 - a2;
      const correct = `합: $${sum}^\\circ$, 차: $${diff}^\\circ$`;
      const wrongs = [
        `합: $${sum + 10}^\\circ$, 차: $${diff}^\\circ$`,
        `합: $${sum}^\\circ$, 차: $${diff + 10}^\\circ$`,
        `합: $${sum - 5}^\\circ$, 차: $${diff - 5}^\\circ$`,
        `합: $${sum + 15}^\\circ$, 차: $${diff - 15}^\\circ$`,
        `합: $${diff}^\\circ$, 차: $${sum}^\\circ$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림에 표시된 두 각도의 합과 차를 바르게 구한 것을 고르세요.',
        figure: { tool: 'drawAngleBasicE114H', input: { mode: 'twoAngles', left: { deg: a1 }, right: { deg: a2 } } },
        choices,
        answer,
        solution: `두 각도의 합은 $${a1}^\\circ + ${a2}^\\circ = ${sum}^\\circ$이고, 차는 $${a1}^\\circ - ${a2}^\\circ = ${diff}^\\circ$이다.`
      };
    }
  });

  // 묶음 16: 번호 29, 30 (단계 3)
  T.push({
    id: 'w40615',
    name: '두 직선이 만나서 이루는 각도 구하기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const topLeft = R.int(21, 29) * 5;
      const acute = 180 - topLeft;
      const correct = `㉠ $${acute}^\\circ$, ㉡ $${acute}^\\circ$`;
      const wrongs = [
        `㉠ $${acute}^\\circ$, ㉡ $${topLeft}^\\circ$`,
        `㉠ $${topLeft}^\\circ$, ㉡ $${acute}^\\circ$`,
        `㉠ $${acute + 10}^\\circ$, ㉡ $${acute + 10}^\\circ$`,
        `㉠ $${90 - acute}^\\circ$, ㉡ $${90 - acute}^\\circ$`,
        `㉠ $${acute - 5}^\\circ$, ㉡ $${acute + 5}^\\circ$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠과 ㉡의 각도를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'cross',
            angle: acute,
            show: ['㉠', topLeft, '㉡', null]
          }
        },
        choices,
        answer,
        solution: `일직선이 이루는 각도는 $180^\\circ$이므로 ㉠ $= 180^\\circ - ${topLeft}^\\circ = ${acute}^\\circ$이고, ㉡도 $180^\\circ - ${topLeft}^\\circ = ${acute}^\\circ$이다.`
      };
    }
  });

  // 묶음 17: 번호 31, 32 (단계 4)
  T.push({
    id: 'w40616',
    name: '똑같이 나눈 두 피자 조각의 각도의 차 구하기',
    pages: [31, 32],
    level: 4,
    gen(R) {
      const divPairs = [
        [8, 6],
        [9, 6],
        [10, 6],
        [12, 8],
        [12, 9],
        [10, 5],
        [8, 4],
        [9, 4],
        [12, 6],
        [10, 4]
      ];
      const [d1, d2] = R.pick(divPairs);
      const swap = R.pick([true, false]);
      const gaSlices = swap ? d2 : d1;
      const naSlices = swap ? d1 : d2;
      const gaAngle = 360 / gaSlices;
      const naAngle = 360 / naSlices;
      const diff = Math.abs(gaAngle - naAngle);
      return {
        question: `원을 가와 나처럼 똑같이 나누었을 때 각 조각의 크기를 부채꼴로 나타냈습니다. 가는 전체를 $${gaSlices}$조각으로 나눈 것 중 $1$조각이고, 나는 전체를 $${naSlices}$조각으로 나눈 것 중 $1$조각일 때, 두 조각의 각도의 차는 몇 도인지 수를 쓰세요.`,
        figure: {
          tool: 'drawAngleE102H',
          input: {
            mode: 'fanScissor',
            items: [
              { kind: '부채', label: '가', deg: gaAngle, color: '주황' },
              { kind: '부채', label: '나', deg: naAngle, color: '주황' }
            ]
          }
        },
        answer: diff,
        solution: `원 한 바퀴는 $360^\\circ$이므로 가 조각의 각도는 $360^\\circ \\div ${gaSlices} = ${gaAngle}^\\circ$, 나 조각의 각도는 $360^\\circ \\div ${naSlices} = ${naAngle}^\\circ$이다. 따라서 두 조각의 각도의 차는 $${Math.max(gaAngle, naAngle)}^\\circ - ${Math.min(gaAngle, naAngle)}^\\circ = ${diff}^\\circ$이다.`
      };
    }
  });

  // 묶음 18: 번호 33, 34, 35, 36 (단계 4)
  T.push({
    id: 'w40617',
    name: '삼각형의 세 각의 크기의 합 알아보기',
    pages: [33, 34, 35, 36],
    level: 4,
    gen(R) {
      const a = R.int(8, 22) * 5;
      const b = R.int(5, Math.min(14, 32 - a / 5)) * 5;
      const c = 180 - a - b;
      const correct = `㉢ $${c}$, ㉣ $180$`;
      const wrongs = [
        `㉢ $${c + 10}$, ㉣ $180$`,
        `㉢ $${c - 10}$, ㉣ $180$`,
        `㉢ $${c}$, ㉣ $360$`,
        `㉢ $${c + 5}$, ㉣ $175$`,
        `㉢ $${180 - a}$, ㉣ $180$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `삼각형에서 ㉠의 크기는 $${a}^\\circ$, ㉡의 크기는 $${b}^\\circ$입니다. 다음 식의 ㉢과 ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n㉠ $+$ ㉡ $+$ ㉢ $= ${a}^\\circ + ${b}^\\circ +$ ㉢$^\\circ =$ ㉣$^\\circ$`,
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'triangle',
            angles: [
              { v: a, show: '㉠' },
              { v: b, show: '㉡' },
              { v: c, show: '㉢' }
            ]
          }
        },
        choices,
        answer,
        solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 ㉣은 $180$이고, ㉢은 $180 - ${a} - ${b} = ${c}$이다.`
      };
    }
  });

  // 묶음 19: 번호 37, 38, 39, 40 (단계 3)
  T.push({
    id: 'w40618',
    name: '삼각형에서 나머지 한 각의 크기 구하기',
    pages: [37, 38, 39, 40],
    level: 3,
    gen(R) {
      const isRight = R.pick([true, false]);
      if (isRight) {
        const a = R.int(4, 14) * 5;
        const ans = 90 - a;
        return {
          question: '삼각형을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'triangle',
              angles: [a, 90, { v: ans, show: '□°' }]
            }
          },
          answer: ans,
          solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 $180^\\circ - 90^\\circ - ${a}^\\circ = ${ans}^\\circ$이다.`
        };
      } else {
        const a = R.int(6, 15) * 5;
        const b = R.int(4, 13) * 5;
        const ans = 180 - a - b;
        return {
          question: '삼각형을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawPolyAngleE115H',
            input: { mode: 'tri', a, b, ask: '□°' }
          },
          answer: ans,
          solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 $180^\\circ - ${a}^\\circ - ${b}^\\circ = ${ans}^\\circ$이다.`
        };
      }
    }
  });

  // 묶음 20: 번호 41, 42 (단계 3)
  T.push({
    id: 'w40619',
    name: '삼각형에서 한 각을 알 때 나머지 두 각의 크기의 합 구하기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const given = R.int(8, 27) * 5;
      const sum = 180 - given;
      const part1 = Math.max(15, Math.floor(sum / 2 / 5) * 5);
      const part2 = sum - part1;
      return {
        question: '삼각형에서 ㉠과 ㉡의 각도의 합은 몇 도인지 수를 쓰세요.',
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'triangle',
            angles: [
              { v: part1, show: '㉠' },
              { v: part2, show: '㉡' },
              given
            ]
          }
        },
        answer: sum,
        solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 ㉠과 ㉡의 합은 $180^\\circ - ${given}^\\circ = ${sum}^\\circ$이다.`
      };
    }
  });

  // 묶음 21: 번호 43, 44, 45, 46 (단계 4)
  T.push({
    id: 'w40620',
    name: '삼각형의 세 꼭짓점을 한 점에 모았을 때의 각도 구하기',
    pages: [43, 44, 45, 46],
    level: 4,
    gen(R) {
      const a = R.int(7, 13) * 5;
      const b = R.int(7, 15) * 5;
      const c = 180 - a - b;
      return {
        question: '삼각형을 잘라서 세 꼭짓점이 한 점에 모이도록 겹치지 않게 이어 붙였습니다. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawPolyAngleE115H',
          input: { mode: 'cutCorners', a, b, ask: '□' }
        },
        answer: c,
        solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 $180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$이다.`
      };
    }
  });

  // 묶음 22: 번호 47 (단계 3)
  T.push({
    id: 'w40621',
    name: '삼각형의 두 각의 크기가 주어졌을 때 나머지 한 각 구하기 (단답)',
    pages: [47],
    level: 3,
    gen(R) {
      const a = R.int(7, 17) * 5;
      const b = R.int(6, 14) * 5;
      const ans = 180 - a - b;
      return {
        question: `삼각형의 두 각의 크기가 각각 $${a}^\\circ$와 $${b}^\\circ$입니다. 나머지 한 각의 크기는 몇 도인지 수를 쓰세요.`,
        figure: {
          tool: 'drawAngleBoxE114H',
          input: { mode: 'expr', lines: [`두 각의 크기: ${a}°, ${b}°`] }
        },
        answer: ans,
        solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 나머지 한 각의 크기는 $180^\\circ - ${a}^\\circ - ${b}^\\circ = ${ans}^\\circ$이다.`
      };
    }
  });

  // 묶음 23: 번호 48 (단계 2)
  T.push({
    id: 'w40622',
    name: '삼각형의 두 각의 크기가 주어졌을 때 나머지 한 각 고르기 (객관식)',
    pages: [48],
    level: 2,
    gen(R) {
      const a = R.int(6, 16) * 5;
      const b = R.int(6, 15) * 5;
      const ans = 180 - a - b;
      const { choices, answer } = H.choices(
        R,
        `$${ans}^\\circ$`,
        [
          `$${ans + 10}^\\circ$`,
          `$${Math.max(10, ans - 10)}^\\circ$`,
          `$${ans + 20}^\\circ$`,
          `$${a + b}^\\circ$`,
          `$180^\\circ$`
        ]
      );
      return {
        question: `삼각형의 두 각의 크기가 각각 $${a}^\\circ$, $${b}^\\circ$일 때 나머지 한 각의 크기를 고르세요.`,
        choices,
        answer,
        solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 나머지 한 각의 크기는 $180^\\circ - ${a}^\\circ - ${b}^\\circ = ${ans}^\\circ$이다.`
      };
    }
  });

  // 묶음 24: 번호 49, 50, 51, 52 (단계 4)
  T.push({
    id: 'w40623',
    name: '사각형의 네 각의 크기의 합 알아보기',
    pages: [49, 50, 51, 52],
    level: 4,
    gen(R) {
      const a = R.int(13, 19) * 5;
      const b = R.int(14, 19) * 5;
      const c = R.int(17, 23) * 5;
      const d = 360 - a - b - c;
      const correct = `㉠ $${d}$, ㉡ $360$`;
      const wrongs = [
        `㉠ $${d + 10}$, ㉡ $360$`,
        `㉠ $${d - 10}$, ㉡ $360$`,
        `㉠ $${d}$, ㉡ $180$`,
        `㉠ $${d + 5}$, ㉡ $350$`,
        `㉠ $${360 - a - b}$, ㉡ $360$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `사각형의 네 각의 크기의 합을 구하려고 합니다. ㉠과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${a}^\\circ + ${b}^\\circ + ${c}^\\circ +$ ㉠$^\\circ =$ ㉡$^\\circ$`,
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'quad',
            angles: [a, b, c, { v: d, show: '㉠' }]
          }
        },
        choices,
        answer,
        solution: `사각형의 네 각의 크기의 합은 $360^\\circ$이므로 ㉡은 $360$이고, ㉠은 $360 - ${a} - ${b} - ${c} = ${d}$이다.`
      };
    }
  });

  // 묶음 25 (유형 A - 사각형의 내각 구하기): 번호 53, 54, 58, 59 (단계 4)
  T.push({
    id: 'w40624',
    name: '사각형에서 나머지 한 각의 크기 구하기',
    pages: [53, 54, 58, 59],
    level: 4,
    gen(R) {
      const hasRight = R.pick([true, false]);
      const a = hasRight ? 90 : R.int(15, 21) * 5;
      const b = R.int(14, 21) * 5;
      const c = R.int(14, 22) * 5;
      const ans = 360 - a - b - c;
      const angles = R.shuffle([
        hasRight ? 90 : a,
        b,
        c,
        { v: ans, show: '□°' }
      ]);
      return {
        question: '사각형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAngleExact',
          input: { kind: 'quad', angles }
        },
        answer: ans,
        solution: `사각형의 네 각의 크기의 합은 $360^\\circ$이므로 $360^\\circ - ${a}^\\circ - ${b}^\\circ - ${c}^\\circ = ${ans}^\\circ$이다.`
      };
    }
  });

  // 묶음 25 (유형 B - 삼각형의 외각과 내각): 번호 55, 56, 57 (단계 4)
  T.push({
    id: 'w40625',
    name: '삼각형의 바깥쪽 각을 이용하여 안쪽 각의 크기 구하기',
    pages: [55, 56, 57],
    level: 4,
    gen(R) {
      const ext = R.int(21, 28) * 5;
      const adj = 180 - ext;
      const top = R.int(10, Math.min(20, (165 - adj) / 5)) * 5;
      const ans = 180 - adj - top;
      return {
        question: '도형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAngleExact',
          input: { kind: 'triangle', angles: [{ v: top, show: top + '°' }, { v: ans, show: '□°' }, { v: adj, show: '' }], exterior: [{ vertex: 2, show: ext + '°' }] }
        },
        answer: ans,
        solution: `일직선이 이루는 각도는 $180^\\circ$이므로 이웃한 안쪽 각의 크기는 $180^\\circ - ${ext}^\\circ = ${adj}^\\circ$이다. 삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 $180^\\circ - ${adj}^\\circ - ${top}^\\circ = ${ans}^\\circ$이다.`
      };
    }
  });

  // 묶음 26: 번호 60, 61, 62, 63 (단계 3)
  T.push({
    id: 'w40626',
    name: '사각형에서 두 각을 알 때 나머지 두 각의 크기의 합 구하기',
    pages: [60, 61, 62, 63],
    level: 3,
    gen(R) {
      const a = R.int(11, 20) * 5;
      const b = R.int(16, 26) * 5;
      const sum = 360 - a - b;
      const p1 = Math.floor(sum / 2 / 5) * 5;
      const p2 = sum - p1;
      return {
        question: '사각형에서 ㉠과 ㉡의 각도의 합은 몇 도인지 수를 쓰세요.',
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'quad',
            angles: [
              a,
              { v: p1, show: '㉠' },
              b,
              { v: p2, show: '㉡' }
            ]
          }
        },
        answer: sum,
        solution: `사각형의 네 각의 크기의 합은 $360^\\circ$이므로 ㉠과 ㉡의 합은 $360^\\circ - ${a}^\\circ - ${b}^\\circ = ${sum}^\\circ$이다.`
      };
    }
  });

  // 묶음 27: 번호 64 (단계 4)
  T.push({
    id: 'w40627',
    name: '두 삼각형을 이어 붙여 만든 사각형에서 각도 구하기',
    pages: [64],
    level: 4,
    gen(R) {
      const a1 = R.int(11, 16) * 5;
      const a2 = R.int(18, 23) * 5;
      const b1 = R.int(13, 16) * 5;
      const b2 = R.int(14, 17) * 5;
      const ans = 360 - a1 - a2 - b1 - b2;
      return {
        question: '두 개의 삼각형을 겹치지 않게 이어 붙여서 사각형을 만들었습니다. ㉠의 각도는 몇 도인지 수를 쓰세요.',
        figure: {
          tool: 'drawPolyAngleE115H',
          input: { mode: 'twoTrisJoined', a1, a2, b1, b2, ask: '㉠' }
        },
        answer: ans,
        solution: `사각형의 네 각의 크기의 합은 $360^\\circ$이므로 ㉠의 각도는 $360^\\circ - (${a1}^\\circ + ${a2}^\\circ + ${b1}^\\circ + ${b2}^\\circ) = ${ans}^\\circ$이다.`
      };
    }
  });

  // 묶음 28: 번호 65 (단계 4)
  T.push({
    id: 'w40628',
    name: '사각형의 네 꼭짓점을 한 점에 모았을 때의 각도 구하기 (4단계)',
    pages: [65],
    level: 4,
    gen(R) {
      const a = R.int(19, 27) * 5;
      const b = R.int(10, 16) * 5;
      const c = R.int(18, 26) * 5;
      const d = 360 - a - b - c;
      return {
        question: '사각형을 잘라서 네 꼭짓점이 한 점에 모이도록 겹치지 않게 이어 붙였습니다. ㉠의 각도는 몇 도인지 수를 쓰세요.',
        figure: {
          tool: 'drawAngleExact',
          input: { kind: 'rays', base: 'round', pieces: true, angles: [a, b, c, { v: d, show: '㉠' }] }
        },
        answer: d,
        solution: `사각형의 네 각의 크기의 합은 $360^\\circ$이므로 ㉠의 각도는 $360^\\circ - ${a}^\\circ - ${b}^\\circ - ${c}^\\circ = ${d}^\\circ$이다.`
      };
    }
  });

  // 묶음 29: 번호 66 (단계 3)
  T.push({
    id: 'w40629',
    name: '사각형의 네 꼭짓점을 한 점에 모았을 때의 각도 구하기 (3단계)',
    pages: [66],
    level: 3,
    gen(R) {
      const a = R.int(20, 27) * 5;
      const b = R.int(11, 16) * 5;
      const c = R.int(14, 21) * 5;
      const d = 360 - a - b - c;
      return {
        question: '사각형을 잘라서 네 꼭짓점이 한 점에 모이도록 겹치지 않게 이어 붙였습니다. ㉠의 각도는 몇 도인지 수를 쓰세요.',
        figure: {
          tool: 'drawAngleExact',
          input: { kind: 'rays', base: 'round', pieces: true, angles: [a, b, c, { v: d, show: '㉠' }] }
        },
        answer: d,
        solution: `사각형의 네 각의 크기의 합은 $360^\\circ$이므로 ㉠의 각도는 $360^\\circ - ${a}^\\circ - ${b}^\\circ - ${c}^\\circ = ${d}^\\circ$이다.`
      };
    }
  });

  // 묶음 30: 번호 67, 68 (단계 4)
  T.push({
    id: 'w40630',
    name: '다각형의 모든 각의 크기의 합 구하기',
    pages: [67, 68],
    level: 4,
    gen(R) {
      const items = [
        { sides: 5, name: '오각형', countWord: '다섯', tris: 3, sum: 540 },
        { sides: 6, name: '육각형', countWord: '여섯', tris: 4, sum: 720 },
        { sides: 7, name: '칠각형', countWord: '일곱', tris: 5, sum: 900 },
        { sides: 8, name: '팔각형', countWord: '여덟', tris: 6, sum: 1080 }
      ];
      const item = R.pick(items);
      const splitDiag = R.pick([true, false]);
      return {
        question: `삼각형의 세 각의 크기의 합을 이용하여 ${item.name}의 ${item.countWord} 각의 크기의 합은 몇 도인지 수를 쓰세요.`,
        figure: {
          tool: 'drawPolyAngleE114H',
          input: { mode: 'polygon', sides: item.sides, splitDiag }
        },
        answer: item.sum,
        solution: `${item.name}은 삼각형 $${item.tris}$개로 나눌 수 있으므로 ${item.countWord} 각의 크기의 합은 $180^\\circ \\times ${item.tris} = ${item.sum}^\\circ$이다.`
      };
    }
  });

  return {
    unit: 'w406',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w406',e)}}
