// ---- e402a
if(!CALLS['e402a']){CALLS['e402a']=1;try{
REGISTER((function (H) {
  const T = [];

  function makeSingleAngleItem(R, deg, rot, label) {
    const cx = 80, cy = 85, len = 52;
    const rad1 = (rot * Math.PI) / 180;
    const rad2 = ((rot + deg) * Math.PI) / 180;
    const p1 = [+(cx + len * Math.cos(rad1)).toFixed(1), +(cy - len * Math.sin(rad1)).toFixed(1)];
    const p2 = [+(cx + len * Math.cos(rad2)).toFixed(1), +(cy - len * Math.sin(rad2)).toFixed(1)];
    const item = {
      lines: [
        { a: [cx, cy], b: p1 },
        { a: [cx, cy], b: p2 }
      ]
    };
    if (label) item.label = label;
    if (deg === 90) {
      item.rightAngles = [{ v: [cx, cy], p1, p2, size: 13 }];
    } else {
      item.arcs = [{ v: [cx, cy], p1, p2, r: 18, label: '' }];
    }
    return item;
  }

  // 1. page 1: 두 각의 크기 비교 (더 작은 각)
  T.push({
    id: 'e402a01',
    name: '두 각의 크기를 비교하여 더 작은 각 고르기',
    pages: [1],
    level: 1,
    gen(R) {
      const pairs = [
        [R.int(25, 50), R.int(75, 105)],
        [R.int(35, 65), R.int(100, 135)],
        [R.int(50, 80), R.int(115, 145)],
        [R.int(20, 45), R.int(85, 120)]
      ];
      const [small, big] = R.pick(pairs);
      const swap = R.int(0, 1) === 1;
      const degGa = swap ? big : small;
      const degNa = swap ? small : big;
      const rotGa = R.pick([0, 15, 30, 45, 110, 135]);
      const rotNa = R.pick([0, 10, 25, 40, 100, 125]);
      const ansLabel = degGa < degNa ? '가' : '나';
      const otherLabel = ansLabel === '가' ? '나' : '가';

      const ch = H.choices(R, ansLabel, [
        otherLabel,
        '가와 나의 각의 크기가 같습니다.',
        '변의 길이가 달라서 비교할 수 없습니다.',
        '각의 방향이 달라서 알 수 없습니다.'
      ]);

      return {
        question: '두 각의 크기를 비교하여 더 작은 각의 기호를 고르세요.',
        figure: {
          tool: 'drawAngleProtractorE113H',
          input: {
            mode: 'compare',
            items: [
              { label: '가', deg: degGa, rot: rotGa },
              { label: '나', deg: degNa, rot: rotNa }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 변이 벌어진 정도가 더 작은 각은 ${ansLabel}이다.`
      };
    }
  });

  // 2. page 2: 세 각의 크기가 큰 순서대로 나열하기
  T.push({
    id: 'e402a02',
    name: '각의 크기가 큰 순서대로 기호 나열하기',
    pages: [2],
    level: 1,
    gen(R) {
      const d1 = R.int(22, 48);
      const d2 = R.int(68, 95);
      const d3 = R.int(118, 148);
      const labels = ['가', '나', '다'];
      const orderIdx = R.shuffle([0, 1, 2]);
      const degs = [d1, d2, d3];
      const assigned = [degs[orderIdx[0]], degs[orderIdx[1]], degs[orderIdx[2]]];
      const rots = R.sample([0, 15, 30, 45, 95, 120], 3);

      const items = [0, 1, 2].map((i) => makeSingleAngleItem(R, assigned[i], rots[i], labels[i]));

      const sortedLabels = [0, 1, 2]
        .slice()
        .sort((a, b) => assigned[b] - assigned[a])
        .map((i) => labels[i]);
      const correct = sortedLabels.join(' → ');

      const perms = [
        ['가', '나', '다'],
        ['가', '다', '나'],
        ['나', '가', '다'],
        ['나', '다', '가'],
        ['다', '가', '나'],
        ['다', '나', '가']
      ].map((p) => p.join(' → '));
      const wrongs = perms.filter((p) => p !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '각의 크기가 큰 순서대로 기호를 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawTriGeoE122H',
          input: {
            mode: 'group',
            cols: 3,
            cw: 150,
            ch: 135,
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 변이 벌어진 정도가 큰 것부터 차례로 나열하면 ${correct}이다.`
      };
    }
  });

  // 3. page 3: 주어진 각이 예각, 직각, 둔각 중 어느 것인지 고르기
  T.push({
    id: 'e402a03',
    name: '그림을 보고 예각, 직각, 둔각 구별하기',
    pages: [3],
    level: 1,
    gen(R) {
      const kind = R.pick(['예각', '직각', '둔각']);
      let deg;
      if (kind === '예각') deg = R.int(25, 75);
      else if (kind === '직각') deg = 90;
      else deg = R.int(105, 155);
      const rot = R.pick([0, 15, 35, 55, 110, 145, 200]);

      const cx = 130, cy = 110, len = 68;
      const rad1 = (rot * Math.PI) / 180;
      const rad2 = ((rot + deg) * Math.PI) / 180;
      const p1 = [+(cx + len * Math.cos(rad1)).toFixed(1), +(cy - len * Math.sin(rad1)).toFixed(1)];
      const p2 = [+(cx + len * Math.cos(rad2)).toFixed(1), +(cy - len * Math.sin(rad2)).toFixed(1)];

      const geoInput = {
        mode: 'single',
        w: 260,
        h: 170,
        lines: [
          { a: [cx, cy], b: p1 },
          { a: [cx, cy], b: p2 }
        ]
      };
      if (deg === 90) {
        geoInput.rightAngles = [{ v: [cx, cy], p1, p2, size: 15 }];
      } else {
        geoInput.arcs = [{ v: [cx, cy], p1, p2, r: 22, label: '' }];
      }

      const allTypes = [
        '예각',
        '직각',
        '둔각',
        '예각과 직각',
        '직각과 둔각'
      ];
      const wrongs = allTypes.filter((x) => x !== kind);
      const ch = H.choices(R, kind, wrongs);

      const desc =
        kind === '직각'
          ? '각도가 $90^\\circ$이므로 직각이다.'
          : kind === '예각'
          ? '각도가 $0^\\circ$보다 크고 직각($90^\\circ$)보다 작으므로 예각이다.'
          : '각도가 직각($90^\\circ$)보다 크고 $180^\\circ$보다 작으므로 둔각이다.';

      return {
        question: '주어진 각은 예각, 직각, 둔각 중 어느 것인지 고르세요.',
        figure: {
          tool: 'drawTriGeoE122H',
          input: geoInput
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: desc
      };
    }
  });

  // 4. page 4 (1)~(8): 정각 시각에서 시침과 분침이 이루는 작은 쪽의 각
  T.push({
    id: 'e402a04',
    name: '시계의 두 바늘이 이루는 각 (몇 시)',
    pages: [4],
    level: 2,
    gen(R) {
      const hour = R.pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
      const diff = hour <= 6 ? hour : 12 - hour;
      const deg = diff * 30;
      const kind = deg < 90 ? '예각' : deg === 90 ? '직각' : '둔각';
      const color = R.pick(['초록', '파랑', '주황', '분홍', '노랑']);

      const allChoices = [
        '예각',
        '직각',
        '둔각',
        '예각과 둔각',
        '직각보다 크고 둔각보다 작은 각'
      ];
      const ch = H.choices(R, kind, allChoices.filter((x) => x !== kind));

      return {
        question: `$${hour}$시에 시계의 짧은 바늘과 긴 바늘이 이루는 작은 쪽의 각은 예각, 직각, 둔각 중 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawClockE24H',
          input: {
            mode: 'single',
            hour,
            min: 0,
            color
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${hour}$시에 시계의 두 바늘이 이루는 작은 쪽의 각도는 $${deg}^\\circ$이므로 ${kind}이다.`
      };
    }
  });

  // 5. page 4 (9)~(12): 몇 시 30분에서 시침과 분침이 이루는 작은 쪽의 각
  T.push({
    id: 'e402a05',
    name: '시계의 두 바늘이 이루는 각 (몇 시 30분)',
    pages: [4],
    level: 2,
    gen(R) {
      const hour = R.pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
      const hourAngle = (hour % 12) * 30 + 15;
      const rawDiff = Math.abs(180 - hourAngle);
      const deg = rawDiff > 180 ? 360 - rawDiff : rawDiff;
      const kind = deg < 90 ? '예각' : deg === 90 ? '직각' : '둔각';
      const color = R.pick(['초록', '파랑', '주황', '분홍', '노랑']);

      const allChoices = [
        '예각',
        '직각',
        '둔각',
        '예각과 직각',
        '직각과 둔각'
      ];
      const ch = H.choices(R, kind, allChoices.filter((x) => x !== kind));

      return {
        question: `$${hour}$시 $30$분에 시계의 짧은 바늘과 긴 바늘이 이루는 작은 쪽의 각은 예각, 직각, 둔각 중 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawClockE24H',
          input: {
            mode: 'single',
            hour,
            min: 30,
            color,
            exactHourHand: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${hour}$시 $30$분에 시계의 두 바늘이 이루는 작은 쪽의 각은 직각($90^\\circ$)보다 ${kind === '예각' ? '작으므로 예각' : '크므로 둔각'}이다.`
      };
    }
  });

  // 6. page 5: 그림을 보고 두 각도의 합 구하기
  T.push({
    id: 'e402a06',
    name: '그림을 보고 두 각도의 합 구하기',
    pages: [5],
    level: 1,
    gen(R) {
      const a1 = R.int(2, 23) * 5;
      const maxA2 = Math.min(130, 175 - a1);
      const a2 = R.int(3, Math.floor(maxA2 / 5)) * 5;
      const ans = a1 + a2;

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAngleBasicE114H',
          input: {
            mode: 'sum',
            a1,
            a2,
            expr: `${a1}° + ${a2}° = □°`
          }
        },
        answer: ans,
        solution: `$${a1}^\\circ + ${a2}^\\circ = ${ans}^\\circ$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 7. page 6: 두 각도의 합 구하기 (계산식)
  T.push({
    id: 'e402a07',
    name: '두 각도의 합 계산하기',
    pages: [6],
    level: 1,
    gen(R) {
      const a = R.int(15, 210);
      const b = R.int(24, Math.min(176, 303 - a));
      const ans = a + b;

      return {
        question: '각도의 합을 구하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAngleBoxE114H',
          input: {
            mode: 'expr',
            lines: [`${a}° + ${b}° = □°`]
          }
        },
        answer: ans,
        solution: `$${a}^\\circ + ${b}^\\circ = ${ans}^\\circ$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 8. page 7: 그림을 보고 두 각도의 차 구하기
  T.push({
    id: 'e402a08',
    name: '그림을 보고 두 각도의 차 구하기',
    pages: [7],
    level: 1,
    gen(R) {
      const total = R.int(13, 35) * 5;
      const part = R.int(4, Math.floor((total - 25) / 5)) * 5;
      const ans = total - part;

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAngleBasicE114H',
          input: {
            mode: 'subArc',
            total,
            part,
            expr: `${total}° − ${part}° = □°`
          }
        },
        answer: ans,
        solution: `$${total}^\\circ - ${part}^\\circ = ${ans}^\\circ$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 9. page 8: 두 각도의 차 구하기 (계산식)
  T.push({
    id: 'e402a09',
    name: '두 각도의 차 계산하기',
    pages: [8],
    level: 1,
    gen(R) {
      const a = R.int(51, 270);
      const b = R.int(19, Math.min(124, a - 18));
      const ans = a - b;

      return {
        question: '각도의 차를 구하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAngleBoxE114H',
          input: {
            mode: 'expr',
            lines: [`${a}° − ${b}° = □°`]
          }
        },
        answer: ans,
        solution: `$${a}^\\circ - ${b}^\\circ = ${ans}^\\circ$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 10. page 9: 각도의 합 또는 차와 주어진 각도의 크기 비교하기
  T.push({
    id: 'e402a10',
    name: '각도의 합 또는 차를 계산하여 크기 비교하기',
    pages: [9],
    level: 2,
    gen(R) {
      const isAdd = R.int(0, 1) === 0;
      const rel = R.pick(['>', '=', '<']);
      let a, b, leftVal;
      if (isAdd) {
        a = R.int(35, 148);
        b = R.int(17, 118);
        leftVal = a + b;
      } else {
        a = R.int(71, 265);
        b = R.int(25, Math.min(179, a - 20));
        leftVal = a - b;
      }
      let rightVal;
      if (rel === '=') {
        rightVal = leftVal;
      } else if (rel === '>') {
        rightVal = Math.max(15, leftVal - R.int(3, 12));
      } else {
        rightVal = leftVal + R.int(3, 12);
      }

      const exprStr = isAdd ? `${a}° + ${b}°` : `${a}° − ${b}°`;
      const texExpr = isAdd ? `${a}^\\circ + ${b}^\\circ` : `${a}^\\circ - ${b}^\\circ`;

      const ch = H.choices(R, rel, [
        rel === '>' ? '<' : '>',
        rel === '=' ? '>' : '=',
        '≥',
        '≤', '+', '×'
      ]);

      return {
        question: '각도를 비교하여 ㉠ 안에 알맞은 기호를 고르세요.',
        figure: {
          tool: 'drawAngleBoxE114H',
          input: {
            mode: 'expr',
            lines: [`${exprStr}   ㉠   ${rightVal}°`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${texExpr} = ${leftVal}^\\circ$이므로 $${leftVal}^\\circ ${rel} ${rightVal}^\\circ$이다.`
      };
    }
  });

  // 11. page 10: 각도의 합과 차를 구한 다음 각도가 더 큰 것의 기호 고르기
  T.push({
    id: 'e402a11',
    name: '각도의 합과 차 중 더 큰 것 고르기',
    pages: [10],
    level: 2,
    gen(R) {
      let a, b, c, d, sumVal, diffVal;
      do {
        a = R.int(27, 168);
        b = R.int(14, 195);
        sumVal = a + b;
        c = R.int(103, 284);
        d = R.int(12, Math.min(247, c - 35));
        diffVal = c - d;
      } while (sumVal === diffVal || sumVal > 320);

      const ans = sumVal > diffVal ? '㉠' : '㉡';
      const other = ans === '㉠' ? '㉡' : '㉠';

      const ch = H.choices(R, ans, [
        other,
        '㉠과 ㉡의 각도가 같습니다.',
        '㉠이 ㉡보다 항상 작습니다.',
        '각도를 비교할 수 없습니다.'
      ]);

      return {
        question: '각도의 합과 차를 구한 다음 각도가 더 큰 것의 기호를 고르세요.',
        figure: {
          tool: 'drawAngleBoxE114H',
          input: {
            mode: 'expr',
            cols: 2,
            lines: [`㉠ ${a}° + ${b}°`, `㉡ ${c}° − ${d}°`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $${a}^\\circ + ${b}^\\circ = ${sumVal}^\\circ$, ㉡ $${c}^\\circ - ${d}^\\circ = ${diffVal}^\\circ$이므로 각도가 더 큰 것은 ${ans}이다.`
      };
    }
  });

  // 12. page 11: 삼각형 그림에서 나머지 한 각의 크기 구하기
  T.push({
    id: 'e402a12',
    name: '삼각형의 세 각의 크기의 합으로 빈칸 각도 구하기 (도형)',
    pages: [11],
    level: 2,
    gen(R) {
      const a = R.int(3, 18) * 5;
      const b = R.int(4, Math.min(18, Math.floor((155 - a) / 5))) * 5;
      const c = 180 - a - b;
      const askIdx = R.int(0, 2);
      const rawAngles = [a, b, c];
      const known = rawAngles.filter((_, idx) => idx !== askIdx);
      const ans = rawAngles[askIdx];

      const angles = rawAngles.map((v, idx) =>
        idx === askIdx ? { v, show: '□°' } : v === 90 ? { v: 90, show: '90°' } : v
      );

      return {
        question: '삼각형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'triangle',
            angles
          }
        },
        answer: ans,
        solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 $180^\\circ - ${known[0]}^\\circ - ${known[1]}^\\circ = ${ans}^\\circ$이다.`
      };
    }
  });

  // 13. page 12: 삼각형의 세 각 중 두 각의 크기를 보고 나머지 한 각 구하기
  T.push({
    id: 'e402a13',
    name: '삼각형의 두 각의 크기로 나머지 한 각 구하기',
    pages: [12],
    level: 2,
    gen(R) {
      const a = R.int(25, 130);
      const b = R.int(10, Math.min(110, 165 - a));
      const ans = 180 - a - b;

      return {
        question: '삼각형의 세 각 중 두 각의 크기입니다. 나머지 한 각의 크기는 몇 도인지 구하세요.',
        figure: {
          tool: 'drawAngleBoxE114H',
          input: {
            mode: 'expr',
            cols: 2,
            lines: [`${a}°`, `${b}°`]
          }
        },
        answer: ans,
        solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 나머지 한 각의 크기는 $180^\\circ - (${a}^\\circ + ${b}^\\circ) = ${ans}^\\circ$이다.`
      };
    }
  });

  // 14. page 13: 사각형 그림에서 나머지 한 각의 크기 구하기
  T.push({
    id: 'e402a14',
    name: '사각형의 네 각의 크기의 합으로 빈칸 각도 구하기 (도형)',
    pages: [13],
    level: 2,
    gen(R) {
      const presets = [
        [125, 85, 50, 100],
        [125, 55, 95, 85],
        [75, 115, 40, 130],
        [60, 100, 80, 120],
        [110, 55, 120, 75],
        [60, 90, 115, 95],
        [105, 75, 85, 95],
        [115, 65, 80, 100],
        [130, 60, 75, 95],
        [80, 110, 70, 100],
        [95, 85, 110, 70],
        [120, 70, 65, 105]
      ];
      const base = R.pick(presets);
      const rotShift = R.int(0, 3);
      const rawAngles = [0, 1, 2, 3].map((i) => base[(i + rotShift) % 4]);
      const askIdx = R.int(0, 3);
      const ans = rawAngles[askIdx];
      const known = rawAngles.filter((_, idx) => idx !== askIdx);

      const angles = rawAngles.map((v, idx) =>
        idx === askIdx ? { v, show: '□°' } : v === 90 ? { v: 90, show: '90°' } : v
      );

      return {
        question: '사각형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAngleExact',
          input: {
            kind: 'quad',
            angles
          }
        },
        answer: ans,
        solution: `사각형의 네 각의 크기의 합은 $360^\\circ$이므로 $360^\\circ - (${known[0]}^\\circ + ${known[1]}^\\circ + ${known[2]}^\\circ) = ${ans}^\\circ$이다.`
      };
    }
  });

  // 15. page 14: 사각형의 네 각 중 세 각의 크기를 보고 나머지 한 각 구하기
  T.push({
    id: 'e402a15',
    name: '사각형의 세 각의 크기로 나머지 한 각 구하기',
    pages: [14],
    level: 2,
    gen(R) {
      const a = R.int(35, 145);
      const b = R.int(40, 130);
      const c = R.int(25, Math.min(135, 325 - a - b));
      const ans = 360 - a - b - c;

      return {
        question: '사각형의 네 각 중 세 각의 크기입니다. 나머지 한 각의 크기는 몇 도인지 구하세요.',
        figure: {
          tool: 'drawAngleBoxE114H',
          input: {
            mode: 'expr',
            cols: 3,
            lines: [`${a}°`, `${b}°`, `${c}°`]
          }
        },
        answer: ans,
        solution: `사각형의 네 각의 크기의 합은 $360^\\circ$이므로 나머지 한 각의 크기는 $360^\\circ - (${a}^\\circ + ${b}^\\circ + ${c}^\\circ) = ${ans}^\\circ$이다.`
      };
    }
  });

    H.compare(T, ['e402a10'], (r) => r.figure.input.lines[0].split('㉠').map((x) => x.trim().replace(/°/g, '^\\circ').replace(/−/g, '-')));
  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e402a08'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e402a08') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawAngleBasicE114HFix2') f.tool = 'drawAngleBasicE114HFix3'; return r; }; });
  return {
    unit: 'e402a',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e402a',e)}}
