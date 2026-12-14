// ---- w616
if(!CALLS['w616']){CALLS['w616']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['초록', '노랑', '파랑', '분홍', '보라', '주황'];

  // 묶음 1: 번호 1, 2 (3단계) - 정육면체의 겉넓이
  T.push({
    id: 'w61601',
    name: '정육면체의 겉넓이 구하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const a = R.int(3, 25);
      const color = R.pick(COLORS);
      const ans = a * a * 6;
      const mode = R.int(0, 1);
      const dims = mode === 0
        ? { front: a + ' cm', right: a + ' cm', leftHeight: a + ' cm' }
        : { front: a + ' cm', right: a + ' cm', height: a + ' cm' };
      return {
        question: '정육면체의 겉넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{ w: a, d: a, h: a, color, dims }]
          }
        },
        answer: ans,
        solution: '정육면체의 한 면의 넓이는 $' + a + '\\times' + a + '=' + (a * a) + '(\\text{cm}^2)$이므로 겉넓이는 $' + (a * a) + '\\times 6=' + ans + '(\\text{cm}^2)$이다.'
      };
    }
  });

  // 묶음 2: 번호 3 (2단계) - m^3와 cm^3의 관계
  T.push({
    id: 'w61602',
    name: '부피의 단위 사이의 관계 (m³와 cm³)',
    pages: [3],
    level: 2,
    gen(R) {
      let a = R.int(2, 35);
      let b = R.int(2, 35);
      while (b === a) b = R.int(2, 35);
      const aCm = a * 1000000;
      const bCm = b * 1000000;
      const order = R.int(0, 1);
      let lines, correct, wrongs, sol;
      if (order === 0) {
        lines = [
          '(1)  ' + a + ' m³ = ㉠ cm³',
          '(2)  ' + bCm + ' cm³ = ㉡ m³'
        ];
        correct = '㉠ ' + aCm + ', ㉡ ' + b;
        wrongs = [
          '㉠ ' + (a * 100000) + ', ㉡ ' + b,
          '㉠ ' + aCm + ', ㉡ ' + (b * 10),
          '㉠ ' + (a * 10000) + ', ㉡ ' + (b * 100),
          '㉠ ' + (a * 10000000) + ', ㉡ ' + b,
          '㉠ ' + bCm + ', ㉡ ' + a
        ];
        sol = '$1\\text{ }\\text{m}^3=1000000\\text{ }\\text{cm}^3$이므로 $' + a + '\\text{ }\\text{m}^3=' + aCm + '\\text{ }\\text{cm}^3$이고, $' + bCm + '\\text{ }\\text{cm}^3=' + b + '\\text{ }\\text{m}^3$이다.';
      } else {
        lines = [
          '(1)  ' + aCm + ' cm³ = ㉠ m³',
          '(2)  ' + b + ' m³ = ㉡ cm³'
        ];
        correct = '㉠ ' + a + ', ㉡ ' + bCm;
        wrongs = [
          '㉠ ' + (a * 10) + ', ㉡ ' + bCm,
          '㉠ ' + a + ', ㉡ ' + (b * 100000),
          '㉠ ' + (a * 100) + ', ㉡ ' + (b * 10000),
          '㉠ ' + a + ', ㉡ ' + (b * 10000000),
          '㉠ ' + b + ', ㉡ ' + aCm
        ];
        sol = '$1000000\\text{ }\\text{cm}^3=1\\text{ }\\text{m}^3$이므로 $' + aCm + '\\text{ }\\text{cm}^3=' + a + '\\text{ }\\text{m}^3$이고, $' + b + '\\text{ }\\text{m}^3=' + bCm + '\\text{ }\\text{cm}^3$이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVolumeBoxE208H',
          input: { mode: 'listBox', lines, align: 'left' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 3: 번호 4, 5 (4단계) - 직육면체의 부피가 주어졌을 때 한 모서리의 길이 구하기
  T.push({
    id: 'w61603',
    name: '직육면체의 부피로 한 모서리의 길이 구하기',
    pages: [4, 5],
    level: 4,
    gen(R) {
      const w = R.int(4, 25);
      const d = R.int(4, 18);
      const h = R.int(4, 20);
      const vol = w * d * h;
      const color = R.pick(COLORS);
      const ask = R.int(0, 2); // 0: right(d), 1: height(h), 2: front(w)
      let dims, ans, known1, known2;
      if (ask === 0) {
        dims = { front: w + ' cm', right: '□ cm', height: h + ' cm' };
        ans = d; known1 = w; known2 = h;
      } else if (ask === 1) {
        dims = { front: w + ' cm', right: d + ' cm', height: '□ cm' };
        ans = h; known1 = w; known2 = d;
      } else {
        dims = { front: '□ cm', right: d + ' cm', height: h + ' cm' };
        ans = w; known1 = d; known2 = h;
      }
      return {
        question: '직육면체의 부피가 $' + vol + '\\text{ }\\text{cm}^3$입니다. □ 안에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{ w, d, h, color, dims }]
          }
        },
        answer: ans,
        solution: '$' + known1 + '\\times' + known2 + '\\times\\text{□}=' + vol + '$에서 $' + (known1 * known2) + '\\times\\text{□}=' + vol + '$이므로 $\\text{□}=' + ans + '$이다.'
      };
    }
  });

  // 묶음 4: 번호 6, 7 (4단계) - 직육면체를 잘라서 만들 수 있는 가장 큰 정육면체의 부피
  T.push({
    id: 'w61604',
    name: '직육면체를 잘라 만들 수 있는 가장 큰 정육면체의 부피',
    pages: [6, 7],
    level: 4,
    gen(R) {
      const minEdge = R.int(4, 15);
      const d1 = minEdge + R.int(1, 8);
      const d2 = minEdge + R.int(2, 10);
      const edges = R.shuffle([minEdge, d1, d2]);
      const [w, d, h] = edges;
      const ans = minEdge * minEdge * minEdge;
      const color = R.pick(COLORS);
      const itemName = R.pick(['직육면체', '직육면체 모양의 케이크', '직육면체 모양의 나무토막', '직육면체 모양의 치즈', '직육면체 모양의 비누']);
      return {
        question: '그림과 같은 ' + itemName + H.josa(itemName, '을를') + ' 잘라서 만들 수 있는 가장 큰 정육면체의 부피는 몇 $\\text{cm}^3$인지 구하세요.',
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{
              w, d, h, color,
              dims: { front: w + ' cm', right: d + ' cm', height: h + ' cm' }
            }]
          }
        },
        answer: ans,
        solution: '가장 큰 정육면체의 한 모서리의 길이는 직육면체의 가장 짧은 모서리의 길이인 $' + minEdge + '\\text{ }\\text{cm}$이므로 부피는 $' + minEdge + '\\times' + minEdge + '\\times' + minEdge + '=' + ans + '(\\text{cm}^3)$이다.'
      };
    }
  });

  // 묶음 5: 번호 8, 9, 10, 11 (4단계) - 높이가 2배, 3배가 될 때 직육면체의 부피 변화
  T.push({
    id: 'w61605',
    name: '높이가 2배, 3배가 될 때 직육면체의 부피 변화',
    pages: [8, 9, 10, 11],
    level: 4,
    gen(R) {
      const nx = R.int(2, 4);
      const ny = R.int(1, 3);
      const nz = R.int(1, 2);
      const k1 = R.int(2, 3);
      const k2 = k1 === 2 ? R.pick([3, 4]) : 4;
      const v1 = nx * ny * nz;
      const v2 = v1 * k1;
      const v3 = v1 * k2;
      const correct = '㉠ ' + v1 + ', ㉡ ' + v2 + ', ㉢ ' + v3 + ', ㉣ 높이';
      const wrongs = [
        '㉠ ' + v1 + ', ㉡ ' + v2 + ', ㉢ ' + v3 + ', ㉣ 가로',
        '㉠ ' + v1 + ', ㉡ ' + v2 + ', ㉢ ' + v3 + ', ㉣ 세로',
        '㉠ ' + v1 + ', ㉡ ' + (v1 + k1) + ', ㉢ ' + (v1 + k2) + ', ㉣ 높이',
        '㉠ ' + (nx + ny + nz) + ', ㉡ ' + v2 + ', ㉢ ' + v3 + ', ㉣ 높이',
        '㉠ ' + v1 + ', ㉡ ' + (v1 * 2) + ', ㉢ ' + (v1 * 2) + ', ㉣ 가로'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '한 개의 부피가 $1\\text{ }\\text{cm}^3$인 쌓기나무로 쌓은 직육면체 가, 나, 다의 부피를 각각 ㉠ $\\text{cm}^3$, ㉡ $\\text{cm}^3$, ㉢ $\\text{cm}^3$라 할 때, ㉠, ㉡, ㉢, ㉣에 알맞은 것을 차례로 짝 지은 것을 고르세요.\n[알게 된 점] 가로, 세로가 같을 때 ( ㉣ )가 $' + k1 + '$배, $' + k2 + '$배가 되면 직육면체의 부피도 $' + k1 + '$배, $' + k2 + '$배가 됩니다.',
        figure: {
          tool: 'drawCubePrismE211H',
          input: {
            items: [
              { label: '가', nx, ny, nz, color: '나무' },
              { label: '나', nx, ny, nz: nz * k1, color: '나무' },
              { label: '다', nx, ny, nz: nz * k2, color: '나무' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가, 나, 다의 부피는 각각 $' + v1 + '\\text{ }\\text{cm}^3$, $' + v2 + '\\text{ }\\text{cm}^3$, $' + v3 + '\\text{ }\\text{cm}^3$이고, 가로와 세로가 같을 때 높이가 $' + k1 + '$배, $' + k2 + '$배가 되면 부피도 $' + k1 + '$배, $' + k2 + '$배가 된다.'
      };
    }
  });

  // 묶음 6: 번호 12, 13 (2단계) - 1cm^3 쌓기나무로 만든 직육면체·정육면체의 부피
  T.push({
    id: 'w61606',
    name: '단위부피(1 cm³) 쌓기나무로 쌓은 입체도형의 부피',
    pages: [12, 13],
    level: 2,
    gen(R) {
      const isCube = R.int(0, 1) === 0;
      let nx, ny, nz;
      if (isCube) {
        nx = R.int(2, 6);
        ny = nx;
        nz = nx;
      } else {
        nx = R.int(2, 5);
        ny = R.int(2, 5);
        nz = R.int(2, 5);
        if (nx === ny && ny === nz) nz = (nz % 5) + 1;
      }
      const ans = nx * ny * nz;
      const color = R.pick(['나무', '노랑', '초록', '파랑', '주황']);
      const shapeName = (nx === ny && ny === nz) ? '정육면체' : '직육면체';
      return {
        question: '부피가 $1\\text{ }\\text{cm}^3$인 쌓기나무로 만든 ' + shapeName + '의 부피는 몇 $\\text{cm}^3$인지 구하세요.',
        figure: {
          tool: 'drawCubePrismE211H',
          input: {
            items: [{ nx, ny, nz, color }]
          }
        },
        answer: ans,
        solution: '쌓기나무가 가로로 $' + nx + '$개, 세로로 $' + ny + '$개씩 $' + nz + '$층으로 쌓여 있으므로 모두 $' + nx + '\\times' + ny + '\\times' + nz + '=' + ans + '$(개)이다. 따라서 부피는 $' + ans + '\\text{ }\\text{cm}^3$이다.'
      };
    }
  });

  // 묶음 7, 17, 18: 번호 14, 15, 16, 17, 18, 32, 33 (2단계) - 직육면체와 정육면체의 부피 (cm³)
  T.push({
    id: 'w61607',
    name: '직육면체와 정육면체의 부피 구하기 (cm³)',
    pages: [14, 15, 16, 17, 18, 32, 33],
    level: 2,
    gen(R) {
      const isCube = R.int(0, 2) === 0;
      let w, d, h;
      if (isCube) {
        w = R.int(4, 18);
        d = w;
        h = w;
      } else {
        w = R.int(3, 20);
        d = R.int(3, 18);
        h = R.int(3, 16);
        if (w === d && d === h) h += 1;
      }
      const ans = w * d * h;
      const color = R.pick(COLORS);
      const shapeName = (w === d && d === h) ? '정육면체' : '직육면체';
      const leftH = R.int(0, 1) === 0;
      const dims = leftH
        ? { front: w + ' cm', right: d + ' cm', leftHeight: h + ' cm' }
        : { front: w + ' cm', right: d + ' cm', height: h + ' cm' };
      return {
        question: shapeName + '의 부피는 몇 $\\text{cm}^3$인지 구하세요.',
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{ w, d, h, color, dims }]
          }
        },
        answer: ans,
        solution: shapeName + '의 부피는 $' + w + '\\times' + d + '\\times' + h + '=' + ans + '(\\text{cm}^3)$이다.'
      };
    }
  });

  // 묶음 8: 번호 19 (2단계) - 직육면체와 정육면체의 부피 (m³)
  T.push({
    id: 'w61608',
    name: '직육면체와 정육면체의 부피 구하기 (m³)',
    pages: [19],
    level: 2,
    gen(R) {
      const isCube = R.int(0, 1) === 0;
      let w, d, h;
      if (isCube) {
        w = R.int(2, 15);
        d = w;
        h = w;
      } else {
        w = R.int(2, 12);
        d = R.int(2, 12);
        h = R.int(2, 12);
        if (w === d && d === h) h += 1;
      }
      const ans = w * d * h;
      const color = R.pick(COLORS);
      const shapeName = (w === d && d === h) ? '정육면체' : '직육면체';
      return {
        question: shapeName + '의 부피는 몇 $\\text{m}^3$인지 구하세요.',
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{
              w, d, h, color,
              dims: { front: w + ' m', right: d + ' m', height: h + ' m' }
            }]
          }
        },
        answer: ans,
        solution: shapeName + '의 부피는 $' + w + '\\times' + d + '\\times' + h + '=' + ans + '(\\text{m}^3)$이다.'
      };
    }
  });

  // 묶음 9: 번호 20 (3단계) - 작은 상자로 큰 상자의 부피 비교하기
  T.push({
    id: 'w61609',
    name: '작은 상자의 수를 세어 부피를 비교할 수 있는 두 상자 찾기 (1)',
    pages: [20],
    level: 3,
    gen(R) {
      const dimsPool = [
        [2, 2, 2], [2, 2, 3], [2, 3, 2], [3, 2, 2],
        [1, 2, 2], [2, 1, 2], [2, 2, 1], [3, 2, 3], [2, 3, 3]
      ];
      const [d1, d2, d3] = R.sample(dimsPool, 3);
      const oddIdx = R.int(0, 2); // 다른 모양의 작은 상자를 넣은 상자
      const colors = ['파랑', '초록', '노랑', '주황'];
      const pairColor = R.pick(colors);
      const oddColor = R.pick(colors.filter(c => c !== pairColor));
      const items = [d1, d2, d3].map((dim, idx) => {
        const label = ['가', '나', '다'][idx];
        const isOdd = idx === oddIdx;
        return {
          label,
          nx: isOdd ? 1 : dim[0],
          ny: isOdd ? 1 : dim[1],
          nz: isOdd ? 2 : dim[2],
          singleBox: true,
          color: isOdd ? oddColor : pairColor
        };
      });
      const pair = ['가', '나', '다'].filter((_, idx) => idx !== oddIdx);
      const correct = pair[0] + ', ' + pair[1];
      const allPairs = ['가, 나', '가, 다', '나, 다', '가, 나, 다', '비교할 수 없다'];
      const wrongs = allPairs.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '큰 상자에 담은 작은 상자의 수를 세어 상자의 부피를 비교하려고 합니다. 세 상자 중 부피를 비교할 수 있는 두 상자를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBoxFillE213H',
          input: { items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '크기와 모양이 같은 작은 상자를 담아야 수를 세어 부피를 비교할 수 있으므로 비교할 수 있는 두 상자는 ' + correct + '이다.'
      };
    }
  });

  // 묶음 10: 번호 21 (4단계) - 큰 직육면체 상자에 작은 상자를 담아 부피 비교하기
  T.push({
    id: 'w61610',
    name: '작은 상자의 수를 세어 부피를 비교할 수 있는 두 상자 찾기 (2)',
    pages: [21],
    level: 4,
    gen(R) {
      const dimsPool = [
        [1, 3, 1], [1, 2, 1], [2, 3, 1], [2, 2, 2],
        [3, 2, 1], [1, 3, 2], [2, 3, 2], [3, 3, 2]
      ];
      const [d1, d2, d3] = R.sample(dimsPool, 3);
      const oddIdx = R.int(0, 2);
      const baseColor = R.pick(['파랑', '초록', '주황', '보라']);
      const oddColor = baseColor === '\uD30C\uB791' ? '\uC8FC\uD669' : '\uD30C\uB791';
      const items = [d1, d2, d3].map((dim, idx) => {
        const label = ['가', '나', '다'][idx];
        const isOdd = idx === oddIdx;
        return {
          label,
          nx: isOdd ? 1 : dim[0],
          ny: isOdd ? 1 : dim[1],
          nz: isOdd ? 2 : dim[2],
          singleBox: true,
          color: isOdd ? oddColor : baseColor
        };
      });
      const pair = ['가', '나', '다'].filter((_, idx) => idx !== oddIdx);
      const correct = pair[0] + '와 ' + pair[1];
      const allPairs = ['가와 나', '가와 다', '나와 다', '가, 나, 다 모두', '비교할 수 있는 상자가 없다'];
      const wrongs = allPairs.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '큰 직육면체 모양의 상자에 담을 수 있는 작은 상자의 수를 세어 부피를 비교하려고 합니다. 부피를 비교할 수 있는 두 상자를 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBoxFillE213H',
          input: { items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '크기가 같은 작은 상자로 채워야 개수를 세어 부피를 비교할 수 있으므로 부피를 비교할 수 있는 두 상자는 ' + correct + '이다.'
      };
    }
  });

  // 묶음 11: 번호 22, 23 (3단계) - 모양과 크기가 다른 블록으로 부피를 비교할 때 바르게 말한 사람
  T.push({
    id: 'w61611',
    name: '블록의 모양과 크기가 다를 때의 부피 비교',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const names = R.sample(['나라', '현석', '재현', '지영', '민준', '서연', '도윤', '하은', '지호', '수빈'], 2);
      const colorPairs = [
        ['주황', '초록'], ['노랑', '보라'], ['파랑', '주황'], ['초록', '보라'], ['노랑', '파랑']
      ];
      const [c1, c2] = R.pick(colorPairs);
      const d1 = [R.int(2, 4), R.int(2, 4), R.int(2, 4)];
      const d2 = [R.int(2, 4), R.int(2, 4), R.int(2, 4)];
      const cnt1 = d1[0] * d1[1] * d1[2];
      const cnt2 = d2[0] * d2[1] * d2[2];

      let wrongText;
      if (cnt1 === cnt2) {
        wrongText = '가와 나는 블록 ' + cnt1 + '개를 쌓을 수 있으므로 부피가 같아.';
      } else if (cnt1 > cnt2) {
        wrongText = '가는 블록 ' + cnt1 + '개, 나는 블록 ' + cnt2 + '개를 쌓을 수 있으므로 가의 부피가 더 커.';
      } else {
        wrongText = '가는 블록 ' + cnt1 + '개, 나는 블록 ' + cnt2 + '개를 쌓을 수 있으므로 나의 부피가 더 커.';
      }
      const rightText = c1 + '색 블록과 ' + c2 + '색 블록의 모양과 크기가 다르니까 블록의 수만으로는 비교할 수 없어.';

      const firstIsRight = R.int(0, 1) === 0;
      const line1 = '• ' + names[0] + ': ' + (firstIsRight ? rightText : wrongText);
      const line2 = '• ' + names[1] + ': ' + (firstIsRight ? wrongText : rightText);
      const rightName = firstIsRight ? names[0] : names[1];
      const wrongName = firstIsRight ? names[1] : names[0];

      const correct = rightName + ', 두 블록의 모양과 크기가 다르기 때문이다.';
      const wrongs = [
        wrongName + ', 블록의 개수가 ' + (cnt1 === cnt2 ? '같기' : '더 많기') + ' 때문이다.',
        rightName + ', 블록의 색깔이 서로 다르기 때문이다.',
        wrongName + ', 블록의 모양과 상관없이 개수만 비교하면 되기 때문이다.',
        rightName + ', 두 직육면체의 블록 개수가 항상 같기 때문이다.'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '서로 다른 블록을 이용하여 두 직육면체 가와 나의 부피를 비교하려고 합니다. 바르게 말한 사람과 그 이유를 짝 지은 것을 고르세요.\n' + line1 + '\n' + line2,
        figure: {
          tool: 'drawCubePrismE211H',
          input: {
            items: [
              { label: '가', nx: d1[0], ny: d1[1], nz: d1[2], color: c1 },
              { label: '나', nx: d2[0], ny: d2[1], nz: d2[2], color: c2 }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '단위 블록의 모양과 크기가 같아야 개수를 세어 부피를 비교할 수 있으므로 바르게 말한 사람은 ' + rightName + '이다.'
      };
    }
  });

  // 묶음 12: 번호 24, 25 (3단계) - 정육면체 상자를 쌓은 세 직육면체의 부피 비교
  T.push({
    id: 'w61612',
    name: '같은 크기의 상자로 쌓은 세 직육면체의 부피 비교',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const pool = [
        [2, 2, 4], [3, 3, 2], [5, 1, 3], [4, 3, 3], [2, 2, 5],
        [4, 4, 2], [3, 2, 4], [3, 3, 3], [5, 2, 2], [4, 2, 3],
        [5, 2, 3], [4, 3, 2], [2, 3, 5]
      ];
      let picked;
      while (true) {
        picked = R.sample(pool, 3);
        const v0 = picked[0][0] * picked[0][1] * picked[0][2];
        const v1 = picked[1][0] * picked[1][1] * picked[1][2];
        const v2 = picked[2][0] * picked[2][1] * picked[2][2];
        if (v0 !== v1 && v1 !== v2 && v0 !== v2) break;
      }
      const edgeLen = R.int(1, 4);
      const color = R.pick(['초록', '파랑', '노랑', '주황', '나무']);
      const items = [
        { label: '가', nx: picked[0][0], ny: picked[0][1], nz: picked[0][2], color },
        { label: '나', nx: picked[1][0], ny: picked[1][1], nz: picked[1][2], color },
        { label: '다', nx: picked[2][0], ny: picked[2][1], nz: picked[2][2], color }
      ];
      const vols = items.map(it => ({ label: it.label, v: it.nx * it.ny * it.nz }));
      const desc = R.int(0, 1) === 0; // true: 큰 것부터, false: 작은 것부터
      const sorted = vols.slice().sort((a, b) => desc ? b.v - a.v : a.v - b.v);
      const correct = sorted.map(x => x.label).join(', ');
      const allOrders = [
        '가, 나, 다', '가, 다, 나', '나, 가, 다',
        '나, 다, 가', '다, 가, 나', '다, 나, 가'
      ];
      const wrongs = allOrders.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '한 모서리의 길이가 $' + edgeLen + '\\text{ }\\text{cm}$인 정육면체 모양의 상자를 그림과 같이 직육면체 모양으로 쌓았습니다. 부피가 ' + (desc ? '큰' : '작은') + ' 것부터 차례로 나열한 것을 고르세요.',
        figure: {
          tool: 'drawCubePrismE211H',
          input: { items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '상자의 수는 가가 $' + vols[0].v + '$개, 나가 $' + vols[1].v + '$개, 다가 $' + vols[2].v + '$개이므로 부피가 ' + (desc ? '큰' : '작은') + ' 것부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 13: 번호 26, 27 (4단계) - 만든 직육면체의 부피가 다른 한 사람 찾기
  T.push({
    id: 'w61613',
    name: '쌓은 상자의 수를 세어 부피가 다른 것 찾기',
    pages: [26, 27],
    level: 4,
    gen(R) {
      const sameGroups = [
        { v: 18, a: [3, 3, 2], b: [3, 2, 3], odds: [[3, 2, 2], [4, 2, 2], [2, 2, 4], [3, 3, 3]] },
        { v: 24, a: [4, 3, 2], b: [3, 2, 4], odds: [[3, 3, 3], [4, 2, 2], [3, 3, 2], [5, 2, 2]] },
        { v: 36, a: [3, 3, 4], b: [3, 4, 3], odds: [[4, 2, 4], [3, 3, 3], [4, 3, 2], [5, 2, 3]] },
        { v: 12, a: [3, 2, 2], b: [2, 2, 3], odds: [[2, 2, 2], [3, 3, 2], [4, 2, 2], [3, 3, 1]] },
        { v: 20, a: [5, 2, 2], b: [2, 2, 5], odds: [[3, 3, 2], [4, 2, 2], [3, 2, 4], [4, 3, 2]] }
      ];
      const grp = R.pick(sameGroups);
      const oddDim = R.pick(grp.odds);
      const oddVol = oddDim[0] * oddDim[1] * oddDim[2];
      const names = R.sample(['현중', '민우', '연재', '지우', '우현', '민종', '서준', '하린', '도현', '수아'], 3);
      const oddIdx = R.int(0, 2);
      const dimsList = [];
      let sameUsed = 0;
      for (let i = 0; i < 3; i++) {
        if (i === oddIdx) {
          dimsList.push(oddDim);
        } else {
          dimsList.push(sameUsed === 0 ? grp.a : grp.b);
          sameUsed++;
        }
      }
      const color = R.pick(['노랑', '파랑', '초록', '주황', '나무']);
      const objName = R.pick(['직육면체 모양의 과자 상자', '정육면체 모양의 주사위', '정육면체 모양의 나무 블록', '직육면체 모양의 비누 상자']);
      const items = dimsList.map((d, i) => ({
        label: names[i],
        nx: d[0],
        ny: d[1],
        nz: d[2],
        color
      }));
      const oddName = names[oddIdx];
      const otherNames = names.filter((_, i) => i !== oddIdx);
      const correct = oddName + ' (' + oddVol + '개)';
      const wrongs = [
        otherNames[0] + ' (' + grp.v + '개)',
        otherNames[1] + ' (' + grp.v + '개)',
        oddName + ' (' + grp.v + '개)',
        otherNames[0] + ' (' + oddVol + '개)',
        otherNames[1] + ' (' + (oddVol + 2) + '개)'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '크기가 같은 ' + objName + H.josa(objName, '을를') + ' 쌓아서 직육면체를 만들었습니다. 만든 직육면체의 부피가 다른 한 사람과 사용한 개수를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCubePrismE211H',
          input: { items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: otherNames[0] + H.josa(otherNames[0], '과와') + ' ' + otherNames[1] + H.josa(otherNames[1], '이가') + ' 사용한 개수는 모두 $' + grp.v + '$개로 같고, ' + oddName + '만 $' + oddVol + '$개로 다르다.'
      };
    }
  });

  // 묶음 14: 번호 28, 29 (4단계) - 직접 맞대었을 때 부피를 비교할 수 있는 두 상자
  T.push({
    id: 'w61614',
    name: '직접 맞대었을 때 부피를 비교할 수 있는 두 상자 찾기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const w = R.int(4, 9);
      const d = R.int(3, 8);
      const h1 = R.int(3, 7);
      let h2 = R.int(3, 8);
      while (h2 === h1) h2 = R.int(3, 8);

      let ow = R.int(3, 9);
      while (ow === w) ow = R.int(3, 9);
      const od = d;
      let oh = R.int(4, 9);
      while (oh === h1 || oh === h2) oh = R.int(4, 9);

      const oddIdx = R.int(0, 2); // 0: 가, 1: 나, 2: 다
      const configs = [];
      let sameAdded = 0;
      for (let i = 0; i < 3; i++) {
        if (i === oddIdx) {
          configs.push({ w: ow, d: od, h: oh });
        } else {
          configs.push({ w, d, h: sameAdded === 0 ? h1 : h2 });
          sameAdded++;
        }
      }
      const color = R.pick(COLORS);
      const labels = ['가', '나', '다'];
      const items = configs.map((c, i) => ({
        label: labels[i],
        w: c.w,
        d: c.d,
        h: c.h,
        color,
        dims: { front: c.w + ' cm', right: c.d + ' cm', height: c.h + ' cm' }
      }));
      const pair = labels.filter((_, i) => i !== oddIdx);
      const correct = pair[0] + '와 ' + pair[1];
      const allChoices = [
        '가와 나',
        '가와 다',
        '나와 다',
        '가, 나, 다 모두',
        '비교할 수 있는 상자가 없다'
      ];
      const wrongs = allChoices.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '가로와 세로의 길이가 각각 같은 두 상자를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMultiCuboidE211H',
          input: { items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: correct + '는 가로가 $' + w + '\\text{ }\\text{cm}$, 세로가 $' + d + '\\text{ }\\text{cm}$로 각각 같으므로 부피를 비교할 수 있다.'
      };
    }
  });

  // 묶음 15: 번호 30 (3단계) - 쌓기나무를 사용하여 쌓은 정육면체·직육면체의 부피 (3단계)
  T.push({
    id: 'w61615',
    name: '쌓기나무의 개수로 정육면체와 직육면체의 부피 구하기 (1)',
    pages: [30],
    level: 3,
    gen(R) {
      const isCube = R.int(0, 1) === 0;
      let w, d, h;
      if (isCube) {
        w = R.int(3, 6);
        d = w;
        h = w;
      } else {
        w = R.int(2, 5);
        d = R.int(2, 5);
        h = R.int(2, 5);
        if (w === d && d === h) h = (h % 5) + 1;
      }
      const vol = w * d * h;
      const shapeName = (w === d && d === h) ? '정육면체' : '직육면체';
      const correct = '㉠ ' + w + ', ㉡ ' + d + ', ㉢ ' + h + ', ㉣ ' + vol;
      const wrongVols = [...new Set([w * d * 6, w + d + h, w * d * (h + 1), (w + 1) * d * h, w * d * 2].filter(v => v !== vol))];
      let offset = 1;
      while (wrongVols.length < 4) {
        const candidate = vol + offset;
        if (!wrongVols.includes(candidate)) wrongVols.push(candidate);
        offset++;
      }
      const wrongs = wrongVols.slice(0, 4).map(v => '㉠ ' + w + ', ㉡ ' + d + ', ㉢ ' + h + ', ㉣ ' + v);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '부피가 $1\\text{ }\\text{cm}^3$인 쌓기나무를 사용하여 그림과 같이 가로가 $' + w + '\\text{ }\\text{cm}$, 세로가 $' + d + '\\text{ }\\text{cm}$, 높이가 $' + h + '\\text{ }\\text{cm}$인 ' + shapeName + '를 쌓았습니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) 쌓기나무의 개수는 ㉠ $\\times$ ㉡ $\\times$ ㉢ $=$ ㉣(개)입니다.\n(2) ' + shapeName + '의 부피는 ㉠ $\\times$ ㉡ $\\times$ ㉢ $=$ ㉣($\\text{cm}^3$)입니다.',
        figure: {
          tool: 'drawCubePrismE211H',
          input: {
            items: [{ nx: w, ny: d, nz: h, color: '나무' }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '쌓기나무의 개수는 $' + w + '\\times' + d + '\\times' + h + '=' + vol + '$(개)이므로 ' + shapeName + '의 부피는 $' + vol + '\\text{ }\\text{cm}^3$이다.'
      };
    }
  });

  // 묶음 16: 번호 31 (2단계) - 한 모서리가 1cm인 쌓기나무로 쌓은 정육면체의 부피 (2단계)
  T.push({
    id: 'w61616',
    name: '쌓기나무의 개수로 정육면체와 직육면체의 부피 구하기 (2)',
    pages: [31],
    level: 2,
    gen(R) {
      const isCube = R.int(0, 1) === 0;
      let w, d, h;
      if (isCube) {
        w = R.int(2, 6);
        d = w;
        h = w;
      } else {
        w = R.int(2, 5);
        d = R.int(2, 5);
        h = R.int(2, 5);
        if (w === d && d === h) h = (h % 5) + 1;
      }
      const vol = w * d * h;
      const shapeName = (w === d && d === h) ? '정육면체' : '직육면체';
      const color = R.pick(['나무', '노랑', '초록', '주황']);
      const correct = '㉠ ' + w + ', ㉡ ' + d + ', ㉢ ' + h + ', ㉣ ' + vol;
      const wrongs = [
        '㉠ ' + w + ', ㉡ ' + d + ', ㉢ ' + h + ', ㉣ ' + (w * d * 6),
        '㉠ ' + w + ', ㉡ ' + d + ', ㉢ ' + h + ', ㉣ ' + (w + d + h),
        '㉠ ' + w + ', ㉡ ' + d + ', ㉢ ' + (h + 1) + ', ㉣ ' + (w * d * (h + 1)),
        '㉠ ' + (w + 1) + ', ㉡ ' + d + ', ㉢ ' + h + ', ㉣ ' + ((w + 1) * d * h),
        '㉠ ' + w + ', ㉡ ' + d + ', ㉢ ' + h + ', ㉣ ' + (w * d)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '한 모서리가 $1\\text{ }\\text{cm}$인 쌓기나무를 사용하여 그림과 같은 ' + shapeName + '를 쌓았습니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) 쌓기나무의 개수는 ㉠ $\\times$ ㉡ $\\times$ ㉢ $=$ ㉣(개)입니다.\n(2) ' + shapeName + '의 부피는 ㉠ $\\times$ ㉡ $\\times$ ㉢ $=$ ㉣($\\text{cm}^3$)입니다.',
        figure: {
          tool: 'drawCubePrismE211H',
          input: {
            items: [{ nx: w, ny: d, nz: h, color }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '쌓기나무가 가로 $' + w + '$개, 세로 $' + d + '$개, 높이 $' + h + '$층으로 쌓여 있으므로 개수는 $' + w + '\\times' + d + '\\times' + h + '=' + vol + '$(개)이고 부피는 $' + vol + '\\text{ }\\text{cm}^3$이다.'
      };
    }
  });

  // 묶음 19-1: 번호 34 (4단계) - 직육면체 가와 정육면체 나 중 어느 것이 얼마나 더 큰지 구하기
  T.push({
    id: 'w61617',
    name: '직육면체와 정육면체의 부피 비교하기',
    pages: [34],
    level: 4,
    gen(R) {
      const a = R.int(5, 16);
      let w = a + R.int(-3, 3);
      let d = a + R.int(-3, 3);
      let h = a + R.int(-3, 3);
      if (w < 2) w = 2;
      if (d < 2) d = 2;
      if (h < 2) h = 2;
      let v1 = w * d * h;
      const v2 = a * a * a;
      if (v1 === v2) {
        h += 1;
        v1 = w * d * h;
      }
      const bigger = v1 > v2 ? '가' : '나';
      const smaller = v1 > v2 ? '나' : '가';
      const diff = Math.abs(v1 - v2);
      const color = R.pick(COLORS);
      const correct = bigger + ', ' + diff + ' cm³';
      const wrongs = [
        smaller + ', ' + diff + ' cm³',
        bigger + ', ' + (diff + 10) + ' cm³',
        smaller + ', ' + (diff + 10) + ' cm³',
        bigger + ', ' + Math.abs(w + d + h - 3 * a + 5) + ' cm³',
        smaller + ', ' + Math.abs(v1 + v2) + ' cm³'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '직육면체 가와 정육면체 나의 부피 중 어느 것이 몇 $\\text{cm}^3$ 더 큰지 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMultiCuboidE211H',
          input: {
            items: [
              { label: '가', w, d, h, color, dims: { front: w + ' cm', right: d + ' cm', height: h + ' cm' } },
              { label: '나', w: a, d: a, h: a, color, dims: { front: a + ' cm', right: a + ' cm', height: a + ' cm' } }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가의 부피는 $' + w + '\\times' + d + '\\times' + h + '=' + v1 + '(\\text{cm}^3)$이고, 나의 부피는 $' + a + '\\times' + a + '\\times' + a + '=' + v2 + '(\\text{cm}^3)$이므로 ' + bigger + '의 부피가 $' + diff + '\\text{ }\\text{cm}^3$ 더 크다.'
      };
    }
  });

  // 묶음 19-2: 번호 35 (4단계) - 두 정육면체의 부피의 차 구하기
  T.push({
    id: 'w61618',
    name: '두 정육면체의 부피의 차 구하기',
    pages: [35],
    level: 4,
    gen(R) {
      const a = R.int(3, 14);
      let b = R.int(3, 14);
      while (b === a) b = R.int(3, 14);
      const v1 = a * a * a;
      const v2 = b * b * b;
      const diff = Math.abs(v1 - v2);
      const color = R.pick(COLORS);
      return {
        question: '두 정육면체 가와 나의 부피의 차는 몇 $\\text{cm}^3$인지 구하세요.',
        figure: {
          tool: 'drawMultiCuboidE211H',
          input: {
            items: [
              { label: '가', w: a, d: a, h: a, color, dims: { front: a + ' cm', right: a + ' cm', leftHeight: a + ' cm' } },
              { label: '나', w: b, d: b, h: b, color, dims: { front: b + ' cm', right: b + ' cm', leftHeight: b + ' cm' } }
            ]
          }
        },
        answer: diff,
        solution: '가의 부피는 $' + a + '\\times' + a + '\\times' + a + '=' + v1 + '(\\text{cm}^3)$이고 나의 부피는 $' + b + '\\times' + b + '\\times' + b + '=' + v2 + '(\\text{cm}^3)$이므로 부피의 차는 $' + diff + '\\text{ }\\text{cm}^3$이다.'
      };
    }
  });

  return {
    unit: 'w616',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w616',e)}}
