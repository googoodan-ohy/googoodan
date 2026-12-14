// ---- w606
if(!CALLS['w606']){CALLS['w606']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계: 밑면과 옆면 모양으로 각뿔 이름 찾기
  T.push({
    id: 'w60601',
    name: '밑면과 옆면의 모양으로 각뿔의 이름 찾기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const NAMES = { 3: '삼', 4: '사', 5: '오', 6: '육', 7: '칠', 8: '팔', 9: '구', 10: '십' };
      const ns = [3, 4, 5, 6, 7, 8, 9, 10];
      const n = R.pick(ns);
      const color = R.pick(['파랑', '초록', '보라', '주황', '분홍', '노랑']);
      const askKind = R.pick(['뿔', '기둥', '모서리', '꼭짓점', '면']);
      if (askKind === '뿔') {
        const ans = NAMES[n] + '각뿔';
        const wrongs = [];
        for (const k of ns) {
          if (k !== n) wrongs.push(NAMES[k] + '각뿔');
          wrongs.push(NAMES[k] + '각기둥');
        }
        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: '밑면과 옆면의 모양이 다음과 같은 뿔 모양인 입체도형의 이름을 고르세요.',
          figure: {
            tool: 'drawFaces2DE201H',
            input: { mode: 'facePair', n, sideType: 'tri', color, captions: ['밑면', '옆면'] }
          },
          choices,
          answer,
          solution: `밑면이 ${NAMES[n]}각형이고 옆면이 삼각형인 뿔 모양의 입체도형은 ${ans}이다.`
        };
      } else if (askKind === '기둥') {
        const ans = NAMES[n] + '각기둥';
        const wrongs = [];
        for (const k of ns) {
          if (k !== n) wrongs.push(NAMES[k] + '각기둥');
          wrongs.push(NAMES[k] + '각뿔');
        }
        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: '밑면과 옆면의 모양이 다음과 같은 기둥 모양인 입체도형의 이름을 고르세요.',
          figure: {
            tool: 'drawFaces2DE201H',
            input: { mode: 'facePair', n, sideType: 'rect', color, captions: ['밑면', '옆면'] }
          },
          choices,
          answer,
          solution: `밑면이 ${NAMES[n]}각형이고 옆면이 직사각형인 기둥 모양의 입체도형은 ${ans}이다.`
        };
      } else if (askKind === '모서리') {
        const ans = n * 2;
        return {
          question: '밑면과 옆면의 모양이 다음과 같은 각뿔의 모서리는 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawFaces2DE201H',
            input: { mode: 'facePair', n, sideType: 'tri', color, captions: ['밑면', '옆면'] }
          },
          answer: ans,
          solution: `${NAMES[n]}각뿔의 모서리 수는 $${n} \\times 2 = ${ans}$(개)이다.`
        };
      } else if (askKind === '꼭짓점') {
        const ans = n + 1;
        return {
          question: '밑면과 옆면의 모양이 다음과 같은 각뿔의 꼭짓점은 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawFaces2DE201H',
            input: { mode: 'facePair', n, sideType: 'tri', color, captions: ['밑면', '옆면'] }
          },
          answer: ans,
          solution: `${NAMES[n]}각뿔의 꼭짓점 수는 $${n} + 1 = ${ans}$(개)이다.`
        };
      } else {
        const ans = n + 1;
        return {
          question: '밑면과 옆면의 모양이 다음과 같은 각뿔의 면은 모두 몇 개인지 구하세요.',
          figure: {
            tool: 'drawFaces2DE201H',
            input: { mode: 'facePair', n, sideType: 'tri', color, captions: ['밑면', '옆면'] }
          },
          answer: ans,
          solution: `${NAMES[n]}각뿔의 면의 수는 $${n} + 1 = ${ans}$(개)이다.`
        };
      }
    }
  });

  // 묶음 2 (번호 3, 4) - 3단계: 분수의 나눗셈으로 소수 두 자리 수 나누기 (<보기> 포함)
  T.push({
    id: 'w60602',
    name: '분수의 나눗셈으로 바꿔 계산하기 (소수 두 자리 수, 몫이 1보다 큰 경우)',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const exD = R.int(3, 8);
      const exQ = R.int(121, 799);
      const exNum = exD * exQ;
      const exA = (exNum / 100).toFixed(2);
      const exRes = (exQ / 100).toFixed(2);

      let d = R.int(3, 9);
      let q = R.int(121, 899);
      while (q % 10 === 0 || (d === exD && q === exQ)) {
        q = R.int(121, 899);
      }
      const num = d * q;
      const aStr = (num / 100).toFixed(2);
      const resStr = (q / 100).toFixed(2);

      const correct = `㉠ $${num}$, ㉡ $${q}$, ㉢ $${resStr}$`;
      const wrongs = [
        `㉠ $${num}$, ㉡ $${q}$, ㉢ $${(q / 10).toFixed(1)}$`,
        `㉠ $${Math.floor(num / 10)}$, ㉡ $${q}$, ㉢ $${resStr}$`,
        `㉠ $${num}$, ㉡ $${q + 10}$, ㉢ $${((q + 10) / 100).toFixed(2)}$`,
        `㉠ $${num}$, ㉡ $${q - 10}$, ㉢ $${((q - 10) / 100).toFixed(2)}$`,
        `㉠ $${num * 10}$, ㉡ $${q * 10}$, ㉢ $${resStr}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '<보기>와 같은 방법으로 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'fracExample',
            ex: { a: exA, d: exD, den: 100, num: exNum, q: exQ, res: exRes },
            prob: { a: aStr, d, den: 100, b1: '㉠', b2: '㉡', b3: '㉢' }
          }
        },
        choices,
        answer,
        solution: `$${aStr} \\div ${d} = \\frac{${num}}{100} \\div ${d} = \\frac{${num} \\div ${d}}{100} = \\frac{${q}}{100} = ${resStr}$이므로 ㉠은 $${num}$, ㉡은 $${q}$, ㉢은 $${resStr}$이다.`
      };
    }
  });

  // 묶음 3 (번호 5, 6, 7, 8) - 3단계: 자연수의 나눗셈을 이용하여 1/10배, 1/100배 관계로 계산하기
  T.push({
    id: 'w60603',
    name: '1/10배, 1/100배 관계를 이용하여 소수의 나눗셈하기',
    pages: [5, 6, 7, 8],
    level: 3,
    gen(R) {
      const d = R.int(2, 9);
      let q = R.int(112, 489);
      while (q % 10 === 0) q = R.int(112, 489);
      const nat = d * q;
      const dec1 = (nat / 10).toFixed(1);
      const dec2 = (nat / 100).toFixed(2);
      const q1 = (q / 10).toFixed(1);
      const q2 = (q / 100).toFixed(2);

      const correct = `㉠ $${q}$, ㉡ $\\frac{1}{10}$, ㉢ $${q1}$, ㉣ $${q2}$`;
      const wrongs = [
        `㉠ $${q}$, ㉡ $\\frac{1}{100}$, ㉢ $${q1}$, ㉣ $${q2}$`,
        `㉠ $${q}$, ㉡ $\\frac{1}{10}$, ㉢ $${q2}$, ㉣ $${q1}$`,
        `㉠ $${q1}$, ㉡ $\\frac{1}{10}$, ㉢ $${q2}$, ㉣ $${(q / 1000).toFixed(3)}$`,
        `㉠ $${q}$, ㉡ $10$, ㉢ $${q1}$, ㉣ $${q2}$`,
        `㉠ $${q + 10}$, ㉡ $\\frac{1}{10}$, ㉢ $${((q + 10) / 10).toFixed(1)}$, ㉣ $${((q + 10) / 100).toFixed(2)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivFlowE199H',
          input: {
            mode: 'scaleCurved',
            rows: [
              { lhs: `${nat} ÷ ${d}`, rhs: '[㉠]' },
              { lhs: `${dec1} ÷ ${d}`, rhs: '[㉢]' },
              { lhs: `${dec2} ÷ ${d}`, rhs: '[㉣]' }
            ],
            leftScales: ['0.1배', '0.01배'],
            rightScales: ['[㉡]', '0.01배']
          }
        },
        choices,
        answer,
        solution: `나누어지는 수가 $\\frac{1}{10}$배, $\\frac{1}{100}$배가 되면 몫도 각각 $\\frac{1}{10}$배, $\\frac{1}{100}$배가 되므로 ㉠ $${q}$, ㉡ $\\frac{1}{10}$, ㉢ $${q1}$, ㉣ $${q2}$이다.`
      };
    }
  });

  // 묶음 4 (번호 9, 10) - 2단계: 자연수의 나눗셈을 이용하여 1/10배 또는 1/100배 한 소수의 나눗셈 몫 구하기
  T.push({
    id: 'w60604',
    name: '자연수의 나눗셈과 배수 화살표로 몫 구하기',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const is100 = R.int(0, 1) === 1;
      const d = R.int(2, 9);
      let q = R.int(112, 899);
      while (q % 10 === 0) q = R.int(112, 899);
      const nat = d * q;
      const scaleStr = is100 ? '1/100' : '1/10';
      const decA = is100 ? (nat / 100).toFixed(2) : (nat / 10).toFixed(1);
      const ans = is100 ? Number((q / 100).toFixed(2)) : Number((q / 10).toFixed(1));

      return {
        question: `$${nat} \\div ${d}$${H.josa(d, '을를')} 이용하여 $${decA} \\div ${d}$${H.josa(d, '을를')} 계산하려고 합니다. □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'scaleDown',
            topEq: `${nat} ÷ ${d} = ${q}`,
            botLhs: `${decA} ÷ ${d}`,
            botRhs: '□',
            scale: scaleStr
          }
        },
        answer: ans,
        solution: `나누어지는 수가 $${is100 ? '\\frac{1}{100}' : '\\frac{1}{10}'}$배가 되었으므로 몫도 $${q}$의 $${is100 ? '\\frac{1}{100}' : '\\frac{1}{10}'}$배인 $${ans}$이다.`
      };
    }
  });

  // 묶음 5 (번호 11, 12) - 4단계: 세 나눗셈의 몫의 크기 비교하여 순서 정하기
  T.push({
    id: 'w60605',
    name: '세 소수의 나눗셈의 몫의 크기 비교하기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const useVert = R.int(0, 1) === 1;
      const qs = R.sample([11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 26, 27, 28, 29, 31, 32, 33, 34], 3);
      const ds = [R.int(3, 9), R.int(3, 9), R.int(3, 12)];
      const items = qs.map((qVal, idx) => {
        const d = ds[idx];
        const a = ((qVal * d) / 10).toFixed(1);
        return { idx, d, a, q: qVal / 10 };
      });

      const sorted = items.slice().sort((x, y) => y.q - x.q);
      const ranks = [0, 0, 0];
      sorted.forEach((it, rankIdx) => {
        ranks[it.idx] = rankIdx + 1;
      });

      const labels = ['㉠', '㉡', '㉢'];
      const correct = `${labels[0]} $${ranks[0]}$, ${labels[1]} $${ranks[1]}$, ${labels[2]} $${ranks[2]}$`;
      const perms = [
        [1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]
      ];
      const wrongs = perms
        .filter(p => !(p[0] === ranks[0] && p[1] === ranks[1] && p[2] === ranks[2]))
        .map(p => `${labels[0]} $${p[0]}$, ${labels[1]} $${p[1]}$, ${labels[2]} $${p[2]}$`);

      const { choices, answer } = H.choices(R, correct, wrongs);

      const figure = useVert
        ? {
            tool: 'drawDecLongDivE202H',
            input: {
              mode: 'cards3',
              items: items.map((it, i) => ({ label: labels[i], d: it.d, dividend: it.a }))
            }
          }
        : {
            tool: 'drawDecDivBoxE202H',
            input: {
              mode: 'box',
              lines: [`(${labels[0]}) ${items[0].a} ÷ ${items[0].d}    (${labels[1]}) ${items[1].a} ÷ ${items[1].d}    (${labels[2]}) ${items[2].a} ÷ ${items[2].d}`],
              align: 'center',
              rounded: true
            }
          };

      return {
        question: '몫이 큰 것부터 차례로 ㉠, ㉡, ㉢에 $1$, $2$, $3$을 알맞게 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `각각의 몫을 구하면 $${items[0].a} \\div ${items[0].d} = ${items[0].q.toFixed(1)}$, $${items[1].a} \\div ${items[1].d} = ${items[1].q.toFixed(1)}$, $${items[2].a} \\div ${items[2].d} = ${items[2].q.toFixed(1)}$이므로 큰 것부터 차례로 번호를 매기면 ${correct}이다.`
      };
    }
  });

  // 묶음 6 (번호 13, 14) - 4단계: 소수의 나눗셈 실생활 문장제 (물, 우유 나누기)
  T.push({
    id: 'w60606',
    name: '소수의 나눗셈 실생활 문제 (똑같이 나누기)',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const type = R.pick(['water', 'milk', 'juice', 'ribbon']);
      const d = R.int(3, 9);
      let qInt = R.int(112, 899);
      while (qInt % 10 === 0) qInt = R.int(112, 899);
      const ans = Number((qInt / 100).toFixed(2));
      const total = ((qInt * d) / 100).toFixed(2);
      const color = R.pick(['초록', '파랑', '주황', '분홍', '보라']);

      let question = '';
      let unit = 'L';
      if (type === 'water') {
        question = `$${d}$분 동안 $${total}\\text{ L}$의 물이 나오는 수도가 있습니다. 이 수도에서 나오는 물의 양이 일정할 때, $1$분 동안 나오는 물은 몇 $\\text{L}$인지 구하세요.`;
      } else if (type === 'milk') {
        question = `우유 $${total}\\text{ L}$를 병 $${d}$개에 똑같이 나누어 담으려고 합니다. 한 병에 우유를 몇 $\\text{L}$씩 담아야 하는지 구하세요.`;
      } else if (type === 'juice') {
        question = `주스 $${total}\\text{ L}$를 컵 $${d}$개에 똑같이 나누어 따르려고 합니다. 한 컵에 주스를 몇 $\\text{L}$씩 따라야 하는지 구하세요.`;
      } else {
        unit = 'm';
        question = `길이가 $${total}\\text{ m}$인 리본을 $${d}$도막으로 똑같이 자르려고 합니다. 한 도막의 길이는 몇 $\\text{m}$인지 구하세요.`;
      }

      return {
        question,
        figure: {
          tool: 'drawDecDivVisualE202H',
          input: {
            mode: 'tapeDiv',
            parts: d,
            totalLabel: `${total} ${unit}`,
            color
          }
        },
        answer: ans,
        solution: `$${total} \\div ${d} = ${ans}$이므로 $${ans}\\text{ ${unit}}$이다.`
      };
    }
  });

  // 묶음 7 (번호 15, 16) - 4단계: 정다각형의 둘레가 주어졌을 때 한 변의 길이 구하기
  T.push({
    id: 'w60607',
    name: '정다각형의 둘레로 한 변의 길이 구하기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const POLY_NAMES = { 3: '정삼각형', 4: '정사각형', 5: '정오각형', 6: '정육각형', 8: '정팔각형' };
      const sides = R.pick([3, 4, 5, 6, 8]);
      const name = POLY_NAMES[sides];
      let qInt = R.int(121, 589);
      while (qInt % 10 === 0) qInt = R.int(121, 589);
      const sideLen = (qInt / 100).toFixed(2);
      const peri = ((qInt * sides) / 100).toFixed(2);
      const color = R.pick(['초록', '파랑', '분홍', '노랑', '주황', '보라']);

      const correct = `$${sideLen}\\text{ cm}$`;
      const wrongs = [
        `$${((qInt - 10) / 100).toFixed(2)}\\text{ cm}$`,
        `$${((qInt + 10) / 100).toFixed(2)}\\text{ cm}$`,
        `$${((qInt - 20) / 100).toFixed(2)}\\text{ cm}$`,
        `$${((qInt + 20) / 100).toFixed(2)}\\text{ cm}$`,
        `$${((qInt + 5) / 100).toFixed(2)}\\text{ cm}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `다음 ${name}의 둘레는 $${peri}\\text{ cm}$입니다. ${name}의 한 변의 길이는 몇 $\\text{cm}$인지 고르세요.`,
        figure: {
          tool: 'drawFaces2DE201H',
          input: { mode: 'regPoly', n: sides, color }
        },
        choices,
        answer,
        solution: `${name}은 $${sides}$개의 변의 길이가 모두 같으므로 한 변의 길이는 $${peri} \\div ${sides} = ${sideLen}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 8 (번호 17, 18) - 4단계: 나눗셈의 몫에 해당하는 글자를 찾아 단어 만들기
  T.push({
    id: 'w60608',
    name: '나눗셈의 몫에 해당하는 글자를 찾아 단어 만들기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const WORDS = [
        { word: '운동장', chars: ['운', '동', '장'], extra: '화', wrongs: ['운동화', '장운동', '화동장', '동장운', '운화장'] },
        { word: '색종이', chars: ['색', '종', '이'], extra: '컵', wrongs: ['종이컵', '색이종', '컵종이', '이종색', '색컵이'] },
        { word: '해바라기', chars: ['해', '바', '라'], extra: '달', is3: true, word3: '해바라', useAlt: true },
        { word: '도서관', chars: ['도', '서', '관'], extra: '시', wrongs: ['도시관', '서관도', '도관서', '시서관', '관서도'] },
        { word: '미술관', chars: ['미', '술', '관'], extra: '박', wrongs: ['박물관', '미술박', '관술미', '박술관', '미관술'] },
        { word: '자전거', chars: ['자', '전', '거'], extra: '차', wrongs: ['전기자', '자거전', '차전거', '거전자', '자전차'] },
        { word: '비행기', chars: ['비', '행', '기'], extra: '차', wrongs: ['기차비', '비기행', '차행기', '행기비', '비행차'] },
        { word: '냉장고', chars: ['냉', '장', '고'], extra: '창', wrongs: ['창고장', '냉고장', '장고냉', '창장고', '고장냉'] },
        { word: '신호등', chars: ['신', '호', '등'], extra: '전', wrongs: ['전등호', '신등호', '호등신', '전호등', '등호신'] },
        { word: '우체국', chars: ['우', '체', '국'], extra: '약', wrongs: ['약국체', '우국체', '체국우', '약체국', '국체우'] }
      ].filter(w => !w.useAlt);

      const item = R.pick(WORDS);
      const qInts = R.sample([124, 135, 145, 165, 215, 234, 245, 265, 315, 345, 415, 425, 455, 515, 535, 565], 4);
      const ds = [R.int(3, 8), R.int(3, 8), R.int(3, 8)];

      const eqs = [0, 1, 2].map(i => {
        const qVal = qInts[i] / 100;
        const d = ds[i];
        const aVal = Number((qVal * d).toFixed(2));
        return { expr: `${aVal} ÷ ${d}`, qStr: qVal.toFixed(2), char: item.chars[i] };
      });

      const extraQStr = (qInts[3] / 100).toFixed(2);
      const extraD = R.int(3, 8);
      const extraExpr = `${Number((Number(extraQStr) * extraD).toFixed(2))} ÷ ${extraD}`;
      const tableCols = R.shuffle([
        { expr: eqs[0].expr, q: eqs[0].qStr, ch: eqs[0].char },
        { expr: eqs[1].expr, q: eqs[1].qStr, ch: eqs[1].char },
        { expr: eqs[2].expr, q: eqs[2].qStr, ch: eqs[2].char },
        { expr: extraExpr, q: extraQStr, ch: item.extra }
      ]);

      const { choices, answer } = H.choices(R, item.word, item.wrongs);

      return {
        question: '나눗셈의 몫에 해당하는 글자를 차례로 찾아 알맞은 단어를 만든 것을 고르세요.',
        figure: {
          tool: 'drawRoundTableE179H',
          input: {
            headers: ['나눗셈식', '몫', '글자'],
            rows: tableCols.map(col => [col.expr, col.q, col.ch]),
            headerColor: R.pick(['분홍', '초록', '파랑', '노랑', '보라'])
          }
        },
        choices,
        answer,
        solution: `세 나눗셈의 몫은 차례로 $${eqs[0].qStr}$, $${eqs[1].qStr}$, $${eqs[2].qStr}$이므로 해당하는 글자를 차례로 이으면 '${item.word}'이다.`
      };
    }
  });

  // 묶음 9 (번호 19, 20) - 3단계: 분수의 나눗셈으로 소수 한 자리 수 나누기 (<보기> 포함)
  T.push({
    id: 'w60609',
    name: '분수의 나눗셈으로 바꿔 계산하기 (소수 한 자리 수)',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const exD = R.int(2, 6);
      const exQ = R.int(12, 39);
      const exNum = exD * exQ;
      const exA = (exNum / 10).toFixed(1);
      const exRes = (exQ / 10).toFixed(1);

      let d = R.int(2, 8);
      let q = R.int(12, 49);
      while (q % 10 === 0 || (d === exD && q === exQ)) {
        q = R.int(12, 49);
      }
      const num = d * q;
      const aStr = (num / 10).toFixed(1);
      const resStr = (q / 10).toFixed(1);

      const correct = `㉠ $${num}$, ㉡ $${q}$, ㉢ $${resStr}$`;
      const wrongs = [
        `㉠ $${num}$, ㉡ $${q}$, ㉢ $${(q / 100).toFixed(2)}$`,
        `㉠ $${num * 10}$, ㉡ $${q}$, ㉢ $${resStr}$`,
        `㉠ $${num}$, ㉡ $${q + 2}$, ㉢ $${((q + 2) / 10).toFixed(1)}$`,
        `㉠ $${num}$, ㉡ $${q - 2}$, ㉢ $${((q - 2) / 10).toFixed(1)}$`,
        `㉠ $${num}$, ㉡ $${num}$, ㉢ $${resStr}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '<보기>와 같은 방법으로 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'fracExample',
            ex: { a: exA, d: exD, den: 10, num: exNum, q: exQ, res: exRes },
            prob: { a: aStr, d, den: 10, b1: '㉠', b2: '㉡', b3: '㉢' }
          }
        },
        choices,
        answer,
        solution: `$${aStr} \\div ${d} = \\frac{${num}}{10} \\div ${d} = \\frac{${num} \\div ${d}}{10} = \\frac{${q}}{10} = ${resStr}$이므로 ㉠은 $${num}$, ㉡은 $${q}$, ㉢은 $${resStr}$이다.`
      };
    }
  });

  // 묶음 10 (번호 21, 22) - 2단계: 자연수의 나눗셈을 보고 화살표 뒤 소수 한 자리 수 나눗셈 계산하기
  T.push({
    id: 'w60610',
    name: '자연수의 나눗셈을 이용하여 소수 한 자리 수 나눗셈하기',
    pages: [21, 22],
    level: 2,
    gen(R) {
      const d = R.int(3, 9);
      let q = R.int(12, 89);
      while (q % 10 === 0) q = R.int(12, 89);
      const nat = d * q;
      const decA = (nat / 10).toFixed(1);
      const ans = Number((q / 10).toFixed(1));

      return {
        question: '왼쪽의 나눗셈을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'arrowPair',
            leftEq: `${nat} ÷ ${d} = ${q}`,
            rightLhs: `${decA} ÷ ${d}`,
            blank: '□'
          }
        },
        answer: ans,
        solution: `$${nat} \\div ${d} = ${q}$에서 나누어지는 수가 $\\frac{1}{10}$배인 $${decA}$이 되었으므로 몫도 $\\frac{1}{10}$배인 $${ans}$이다.`
      };
    }
  });

  // 묶음 11 (번호 23, 24) - 3단계: 나눗셈 표에서 ㉠, ㉡ 알맞은 수 구하기
  T.push({
    id: 'w60611',
    name: '나눗셈 표에서 빈칸 채우기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const d1 = R.int(6, 15);
      let d2 = R.int(6, 15);
      while (d2 === d1) d2 = R.int(6, 15);

      let q1Int = R.int(125, 789);
      while (q1Int % 10 === 0) q1Int = R.int(125, 789);
      let q2Int = R.int(125, 789);
      while (q2Int % 10 === 0 || q2Int === q1Int) q2Int = R.int(125, 789);

      const a1 = ((q1Int * d1) / 100).toFixed(2);
      const a2 = ((q2Int * d2) / 100).toFixed(2);
      const q1 = (q1Int / 100).toFixed(2);
      const q2 = (q2Int / 100).toFixed(2);

      const correct = `㉠ $${q1}$, ㉡ $${q2}$`;
      const wrongs = [
        `㉠ $${q2}$, ㉡ $${q1}$`,
        `㉠ $${((q1Int + 10) / 100).toFixed(2)}$, ㉡ $${q2}$`,
        `㉠ $${q1}$, ㉡ $${((q2Int + 10) / 100).toFixed(2)}$`,
        `㉠ $${((q1Int - 10) / 100).toFixed(2)}$, ㉡ $${((q2Int - 10) / 100).toFixed(2)}$`,
        `㉠ $${(q1Int / 10).toFixed(1)}$, ㉡ $${(q2Int / 10).toFixed(1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivVisualE202H',
          input: {
            mode: 'divTable',
            rows: [
              [a1, String(d1), '㉠'],
              [a2, String(d2), '㉡']
            ],
            color: R.pick(['초록', '파랑', '주황', '보라'])
          }
        },
        choices,
        answer,
        solution: `㉠은 $${a1} \\div ${d1} = ${q1}$이고, ㉡은 $${a2} \\div ${d2} = ${q2}$이다.`
      };
    }
  });

  // 묶음 12 (번호 25, 26) - 3단계: 두 소수의 나눗셈의 몫의 크기 비교하기
  T.push({
    id: 'w60612',
    name: '두 나눗셈의 몫의 크기 비교하기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const d1 = R.int(4, 15);
      let d2 = R.int(4, 15);
      while (d2 === d1) d2 = R.int(4, 15);

      const q1Int = R.int(21, 89);
      const diff = R.pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]);
      const q2Int = q1Int + diff;

      const a1 = ((q1Int * d1) / 10).toFixed(1);
      const a2 = ((q2Int * d2) / 10).toFixed(1);
      const q1 = (q1Int / 10).toFixed(1);
      const q2 = (q2Int / 10).toFixed(1);

      const sign = q1Int > q2Int ? '>' : q1Int < q2Int ? '<' : '=';
      const wrongSigns = ['>', '=', '<'].filter(s => s !== sign);

      const correct = `$${a1} \\div ${d1} ${sign} ${a2} \\div ${d2}$`;

      // 다른 거짓 비교식 생성
      const altA1 = (((q1Int + 5) * d1) / 10).toFixed(1);
      const altA2 = (((q2Int + 5) * d2) / 10).toFixed(1);
      const wrongs = [
        `$${a1} \\div ${d1} ${wrongSigns[0]} ${a2} \\div ${d2}$`,
        `$${a1} \\div ${d1} ${wrongSigns[1]} ${a2} \\div ${d2}$`,
        `$${altA1} \\div ${d1} < ${a1} \\div ${d1}$`,
        `$${altA2} \\div ${d2} = ${a2} \\div ${d2}$`,
        `$${a2} \\div ${d2} > ${altA2} \\div ${d2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '두 나눗셈의 몫의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE199H',
          input: {
            mode: 'compare',
            left: `${a1} ÷ ${d1}`,
            right: `${a2} ÷ ${d2}`
          }
        },
        choices,
        answer,
        solution: `$${a1} \\div ${d1} = ${q1}$이고 $${a2} \\div ${d2} = ${q2}$이므로 $${a1} \\div ${d1} ${sign} ${a2} \\div ${d2}$이다.`
      };
    }
  });

  // 묶음 13 (번호 27, 28) - 4단계: 일주일/2주일 동안 마신 생수 양으로 하루에 마신 양 구하기
  T.push({
    id: 'w60613',
    name: '며칠 동안 마신 물의 양으로 하루에 마신 양 구하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const name = R.pick(['주영', '민준', '서연', '지호', '하은', '도윤', '수아', '시우']);
      const weeks = R.pick([1, 2]);
      const days = weeks === 1 ? 7 : 14;
      const periodText = weeks === 1 ? '일주일' : '$2$주일';
      const drink = R.pick(['생수', '우유', '보리차', '주스']);

      let qInt = R.int(121, 389);
      while (qInt % 10 === 0) qInt = R.int(121, 389);
      const qStr = (qInt / 100).toFixed(2);
      const totalStr = ((qInt * days) / 100).toFixed(2);

      const correct = `$${qStr}\\text{ L}$`;
      const wrongs = [
        `$${((qInt - 3) / 100).toFixed(2)}\\text{ L}$`,
        `$${((qInt - 2) / 100).toFixed(2)}\\text{ L}$`,
        `$${((qInt - 1) / 100).toFixed(2)}\\text{ L}$`,
        `$${((qInt + 1) / 100).toFixed(2)}\\text{ L}$`,
        `$${((qInt + 2) / 100).toFixed(2)}\\text{ L}$`,
        `$${((qInt + 3) / 100).toFixed(2)}\\text{ L}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${name}${H.josa(name, '이') === '이' ? '이' : ''}네 식구가 ${periodText} 동안 마신 ${drink}${H.josa(drink, '은는')} $${totalStr}\\text{ L}$입니다. 매일 같은 양의 ${drink}${H.josa(drink, '을를')} 마셨다면 하루에 마신 ${drink}${H.josa(drink, '은는')} 몇 $\\text{L}$인지 고르세요.`,
        figure: {
          tool: 'drawDecDivVisualE202H',
          input: {
            mode: 'tapeDiv',
            parts: days,
            totalLabel: `${totalStr} L`,
            color: R.pick(['파랑', '초록', '주황', '분홍'])
          }
        },
        choices,
        answer,
        solution: `${periodText}은 $${days}$일이므로 하루에 마신 ${drink}의 양은 $${totalStr} \\div ${days} = ${qStr}(\\text{L})$이다.`
      };
    }
  });

  // 묶음 14 (번호 29, 30) - 4단계: 직사각형 또는 평행사변형의 넓이와 한 변으로 다른 변/높이 구하기
  T.push({
    id: 'w60614',
    name: '직사각형과 평행사변형의 넓이로 길이 구하기',
    pages: [29, 30],
    level: 4,
    gen(R) {
      const shape = R.pick(['rect', 'para']);
      const base = R.int(11, 24);
      let hInt = R.int(215, 945);
      while (hInt % 10 === 0) hInt = R.int(215, 945);
      const ans = Number((hInt / 100).toFixed(2));
      const area = ((hInt * base) / 100).toFixed(2);
      const color = R.pick(['초록', '노랑', '파랑', '분홍', '주황']);

      if (shape === 'rect') {
        return {
          question: `넓이가 $${area}\\text{ m}^2$인 직사각형 모양의 땅이 있습니다. 이 땅의 가로가 $${base}\\text{ m}$라면 세로는 몇 $\\text{m}$인지 구하세요.`,
          figure: {
            tool: 'drawDecGeoE188H',
            input: {
              mode: 'rect',
              wLabel: `${base} m`,
              hLabel: '□ m',
              color
            }
          },
          answer: ans,
          solution: `(직사각형의 세로) $=$ (넓이) $\\div$ (가로) $= ${area} \\div ${base} = ${ans}(\\text{m})$이다.`
        };
      } else {
        return {
          question: `넓이가 $${area}\\text{ cm}^2$인 평행사변형이 있습니다. 이 평행사변형의 밑변이 $${base}\\text{ cm}$일 때 높이는 몇 $\\text{cm}$인지 구하세요.`,
          figure: {
            tool: 'drawDecGeoE188H',
            input: {
              mode: 'parallelogram',
              baseLabel: `${base} cm`,
              heightLabel: '□ cm',
              color
            }
          },
          answer: ans,
          solution: `(평행사변형의 높이) $=$ (넓이) $\\div$ (밑변) $= ${area} \\div ${base} = ${ans}(\\text{cm})$이다.`
        };
      }
    }
  });

  // 묶음 15 (번호 31, 32) - 3단계: 몫이 1보다 작은 소수의 나눗셈을 분수의 나눗셈으로 계산하기 (<보기> 포함)
  T.push({
    id: 'w60615',
    name: '몫이 1보다 작은 소수의 나눗셈을 분수로 계산하기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const exD = R.int(4, 8);
      const exQ = R.int(31, 89);
      const exNum = exD * exQ;
      const exA = (exNum / 100).toFixed(2);
      const exRes = (exQ / 100).toFixed(2);

      let d = R.int(4, 9);
      let q = R.int(21, 94);
      while (q % 10 === 0 || (d === exD && q === exQ)) {
        q = R.int(21, 94);
      }
      const num = d * q;
      const aStr = (num / 100).toFixed(2);
      const resStr = (q / 100).toFixed(2);

      const correct = `㉠ $${num}$, ㉡ $${q}$, ㉢ $${resStr}$`;
      const wrongs = [
        `㉠ $${num}$, ㉡ $${q}$, ㉢ $${(q / 10).toFixed(1)}$`,
        `㉠ $${num}$, ㉡ $${q + 10}$, ㉢ $${((q + 10) / 100).toFixed(2)}$`,
        `㉠ $${num}$, ㉡ $${q - 10}$, ㉢ $${((q - 10) / 100).toFixed(2)}$`,
        `㉠ $${Math.floor(num / 10)}$, ㉡ $${q}$, ㉢ $${resStr}$`,
        `㉠ $${num * 10}$, ㉡ $${q * 10}$, ㉢ $${resStr}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '<보기>와 같은 방법으로 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'fracExample',
            ex: { a: exA, d: exD, den: 100, num: exNum, q: exQ, res: exRes },
            prob: { a: aStr, d, den: 100, b1: '㉠', b2: '㉡', b3: '㉢' }
          }
        },
        choices,
        answer,
        solution: `$${aStr} \\div ${d} = \\frac{${num}}{100} \\div ${d} = \\frac{${num} \\div ${d}}{100} = \\frac{${q}}{100} = ${resStr}$이므로 ㉠은 $${num}$, ㉡은 $${q}$, ㉢은 $${resStr}$이다.`
      };
    }
  });

  // 묶음 16 (번호 33, 34) - 2단계: 화살표 연산 상자에서 몫이 1보다 작은 소수의 나눗셈 계산하기
  T.push({
    id: 'w60616',
    name: '화살표 연산 상자에서 소수의 나눗셈하기',
    pages: [33, 34],
    level: 2,
    gen(R) {
      const d = R.int(4, 35);
      let qInt = R.int(18, 94);
      while (qInt % 10 === 0) qInt = R.int(18, 94);
      const ans = Number((qInt / 100).toFixed(2));
      const aStr = ((qInt * d) / 100).toFixed(2);
      const color = R.pick(['초록', '주황', '파랑', '보라', '분홍']);

      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecMulFlowE189H',
          input: {
            mode: 'flow',
            start: aStr,
            steps: [{ op: `÷ ${d}`, val: '□' }],
            color,
            rounded: true
          }
        },
        answer: ans,
        solution: `$${aStr} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 17 (번호 35, 36) - 4단계: □ × (자연수) = (소수)에서 □ 구하기
  T.push({
    id: 'w60617',
    name: '곱셈식에서 모르는 소수 구하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const d = R.int(12, 65);
      let qInt = R.int(24, 96);
      while (qInt % 10 === 0) qInt = R.int(24, 96);
      const ans = Number((qInt / 100).toFixed(2));
      const prod = ((qInt * d) / 100).toFixed(2);

      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            lines: [`[□] × ${d} = ${prod}`],
            align: 'center'
          }
        },
        answer: ans,
        solution: `$\\square \\times ${d} = ${prod}$에서 $\\square = ${prod} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 18 (번호 37, 38) - 3단계: 잘못 계산한 세로셈을 찾아 바르게 계산하기
  T.push({
    id: 'w60618',
    name: '잘못 계산한 세로셈을 바르게 계산하기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      let d, q1, q2, qInt, num;
      do {
        d = R.int(3, 9);
        q1 = R.int(3, 8);
        q2 = R.int(2, 9);
        qInt = q1 * 10 + q2;
        num = d * qInt;
      } while (num < 100);
      const realQInt = q1 * 10 + q2;
      const realNum = d * realQInt;
      const ans = Number((realQInt / 100).toFixed(2));
      const dividend = (realNum / 100).toFixed(2);
      const wrongQ = R.int(0, 1) === 0 ? (realQInt / 10).toFixed(1) : String(realQInt);

      const p1 = d * q1;
      const rem1 = Math.floor(realNum / 10) - p1;
      const bring1 = rem1 * 10 + (realNum % 10);
      const p2 = d * q2;

      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산한 몫을 구하세요.',
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'wrongFix',
            d: String(d),
            dividend,
            wrongQ,
            steps: [
              { text: String(p1), colEnd: 1, line: true },
              { text: String(bring1), colEnd: 2 },
              { text: String(p2), colEnd: 2, line: true },
              { text: '0', colEnd: 2 }
            ]
          }
        },
        answer: ans,
        solution: `$${dividend}$을 $${d}$${H.josa(d, '으로')} 나누면 일의 자리 몫이 $0$이므로 소수점을 맞추어 찍으면 바른 몫은 $${ans}$이다.`
      };
    }
  });

  // 묶음 19 (번호 39, 40, 41, 42) - 4단계: 염전/증발 실험에서 바닷물·소금물을 비커에 나누어 담기
  T.push({
    id: 'w60619',
    name: '바닷물이나 소금물을 비커에 똑같이 나누어 담기',
    pages: [39, 40, 41, 42],
    level: 4,
    gen(R) {
      const name = R.pick(['명진', '서진', '지우', '하준', '예은', '도현', '수빈', '현우']);
      const liquid = R.pick(['바닷물', '소금물']);
      const d = R.int(3, 4);
      let qInt = R.int(24, 94);
      while (qInt % 10 === 0) qInt = R.int(24, 94);
      const ans = Number((qInt / 100).toFixed(2));
      const total = ((qInt * d) / 100).toFixed(2);

      const qText = liquid === '바닷물'
        ? `바닷물을 모아서 막아 놓고 햇빛, 바람 등 자연의 힘으로 바닷물을 증발시켜 소금을 만들어 내는 시설을 염전이라고 합니다. ${name}${H.josa(name, '이') === '이' ? '이' : ''}네 모둠은 바닷물을 증발시켜 소금을 얻는 실험을 하려고 바닷물 $${total}\\text{ L}$를 비커 $${d}$개에 똑같이 나누어 담았습니다. 비커 한 개에 담은 바닷물은 몇 $\\text{L}$인지 구하세요.`
        : `물을 증발시켜 소금을 얻는 실험을 하려고 소금물 $${total}\\text{ L}$를 비커 $${d}$개에 똑같이 나누어 담았습니다. 비커 한 개에 담은 소금물은 몇 $\\text{L}$인지 구하세요.`;

      return {
        question: qText,
        figure: {
          tool: 'drawLiquidCompareE14H',
          input: {
            mode: 'beakers',
            totalLines: 6,
            items: Array.from({ length: d }, (_, i) => ({ label: String(i + 1), waterLine: 3, marbles: [] }))
          }
        },
        answer: ans,
        solution: `비커 한 개에 담은 ${liquid}의 양은 $${total} \\div ${d} = ${ans}(\\text{L})$이다.`
      };
    }
  });

  // 묶음 20 (번호 43, 44) - 3단계: 자연수의 나눗셈 몫을 보고 1/100배 한 소수의 나눗셈 몫 구하기
  T.push({
    id: 'w60620',
    name: '자연수의 나눗셈을 이용하여 1/100배 한 소수의 나눗셈하기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const d = R.int(3, 9);
      let qInt = R.int(115, 489);
      while (qInt % 10 === 0) qInt = R.int(115, 489);
      const nat = d * qInt;
      const decA = (nat / 100).toFixed(2).replace(/0$/, '');
      const ans = Number((qInt / 100).toFixed(2));

      return {
        question: '자연수의 나눗셈 몫을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'arrowPair',
            leftEq: `${nat} ÷ ${d} = ${qInt}`,
            rightLhs: `${decA} ÷ ${d}`,
            blank: '□'
          }
        },
        answer: ans,
        solution: `$${nat} \\div ${d} = ${qInt}$에서 나누어지는 수가 $\\frac{1}{100}$배가 되었으므로 몫도 $\\frac{1}{100}$배인 $${ans}$이다.`
      };
    }
  });

  // 묶음 21 (번호 45, 46) - 3단계: 끝자리에 0을 내려 계산하는 소수의 나눗셈 세로셈 빈칸 채우기
  T.push({
    id: 'w60621',
    name: '나머지가 0이 될 때까지 계산하는 세로셈 빈칸 채우기',
    pages: [45, 46],
    level: 3,
    gen(R) {
      const pairs = [
        { d: 4, qInt: 145 }, { d: 4, qInt: 135 }, { d: 4, qInt: 165 }, { d: 4, qInt: 185 }, { d: 4, qInt: 215 }, { d: 4, qInt: 235 },
        { d: 6, qInt: 125 }, { d: 6, qInt: 135 }, { d: 6, qInt: 145 }, { d: 6, qInt: 215 }, { d: 6, qInt: 235 }, { d: 6, qInt: 455 },
        { d: 8, qInt: 115 }, { d: 8, qInt: 135 }, { d: 8, qInt: 145 }, { d: 8, qInt: 165 }, { d: 8, qInt: 215 }, { d: 8, qInt: 235 }
      ];
      const { d, qInt } = R.pick(pairs);
      const num = d * qInt; // ends with 0
      const dividend = (num / 100).toFixed(1);
      const qStr = (qInt / 100).toFixed(2);

      const q0 = Math.floor(qInt / 100);
      const q1 = Math.floor((qInt % 100) / 10);
      const q2 = qInt % 10; // always 5

      const top2 = Math.floor(num / 100);
      const p0 = d * q0;
      const rem0 = top2 - p0;
      const bring1 = rem0 * 10 + Math.floor((num % 100) / 10);
      const p1 = d * q1;
      const rem1 = bring1 - p1;
      const bring2 = rem1 * 10;
      const p2 = d * q2;

      const correct = `㉠ $${qStr}$, ㉡ $${p1}$, ㉢ $${bring2}$, ㉣ $${p2}$`;
      const wrongs = [
        `㉠ $${(qInt / 10).toFixed(1)}$, ㉡ $${p1}$, ㉢ $${bring2}$, ㉣ $${p2}$`,
        `㉠ $${qStr}$, ㉡ $${p1 + d}$, ㉢ $${bring2}$, ㉣ $${p2}$`,
        `㉠ $${qStr}$, ㉡ $${p1}$, ㉢ $${rem1}$, ㉣ $${rem1}$`,
        `㉠ $${((qInt + 10) / 100).toFixed(2)}$, ㉡ $${p1}$, ㉢ $${bring2}$, ㉣ $${p2}$`,
        `㉠ $${qStr}$, ㉡ $${p1}$, ㉢ $${bring2 + 10}$, ㉣ $${p2 + 10}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '나머지가 $0$이 될 때까지 나눗셈을 하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'fillLongDiv',
            d: String(d),
            dividend,
            extraCols: 1,
            qBox: '㉠',
            rows: [
              { text: String(p0), colEnd: 0, line: true },
              { text: String(bring1), colEnd: 1 },
              { box: '㉡', colEnd: 1, line: true },
              { box: '㉢', colEnd: 2 },
              { box: '㉣', colEnd: 2, line: true },
              { text: '0', colEnd: 2 }
            ]
          }
        },
        choices,
        answer,
        solution: `$${dividend} \\div ${d} = ${qStr}$이므로 세로셈을 차례로 계산하면 ㉠은 $${qStr}$, ㉡은 $${p1}$, ㉢은 $${bring2}$, ㉣은 $${p2}$이다.`
      };
    }
  });

  // 묶음 22 (번호 47, 48, 49) - 3단계: 몫이 1보다 작은 (소수 한 자리 수)÷(자연수) 계산하여 짝 짓기
  T.push({
    id: 'w60622',
    name: '몫이 1보다 작은 소수 한 자리 수 나눗셈의 몫 짝 짓기',
    pages: [47, 48, 49],
    level: 3,
    gen(R) {
      const pool = [
        { expr: '4.2 ÷ 5', q: '0.84' },
        { expr: '2.6 ÷ 5', q: '0.52' },
        { expr: '3.4 ÷ 5', q: '0.68' },
        { expr: '1.8 ÷ 5', q: '0.36' },
        { expr: '7.6 ÷ 8', q: '0.95' },
        { expr: '5.2 ÷ 8', q: '0.65' },
        { expr: '6.8 ÷ 8', q: '0.85' },
        { expr: '3.6 ÷ 8', q: '0.45' },
        { expr: '7.8 ÷ 12', q: '0.65' },
        { expr: '5.4 ÷ 12', q: '0.45' },
        { expr: '9.6 ÷ 15', q: '0.64' },
        { expr: '8.4 ÷ 15', q: '0.56' },
        { expr: '6.3 ÷ 14', q: '0.45' },
        { expr: '9.1 ÷ 14', q: '0.65' }
      ];
      let picked = R.sample(pool, 3);
      while (new Set(picked.map(x => x.q)).size < 3) {
        picked = R.sample(pool, 3);
      }

      const p1 = picked[0];
      const p2 = picked[1];
      const rightItems = R.shuffle([picked[0].q, picked[1].q, picked[2].q]);
      const korLabels = ['가', '나', '다'];
      const ans1 = korLabels[rightItems.indexOf(p1.q)];
      const ans2 = korLabels[rightItems.indexOf(p2.q)];

      const correct = `(1) ${ans1}, (2) ${ans2}`;
      const allPairs = [
        '(1) 가, (2) 나', '(1) 가, (2) 다',
        '(1) 나, (2) 가', '(1) 나, (2) 다',
        '(1) 다, (2) 가', '(1) 다, (2) 나'
      ];
      const wrongs = allPairs.filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '(1), (2)의 나눗셈의 몫을 가, 나, 다에서 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            lines: [
              `(1) ${p1.expr}          가. ${rightItems[0]}`,
              `(2) ${p2.expr}          나. ${rightItems[1]}`,
              `                        다. ${rightItems[2]}`
            ],
            align: 'left',
            rounded: true
          }
        },
        choices,
        answer,
        solution: `(1) $${p1.expr.replace('÷', '\\div')} = ${p1.q}$이므로 ${ans1}이고, (2) $${p2.expr.replace('÷', '\\div')} = ${p2.q}$이므로 ${ans2}이다.`
      };
    }
  });

  // 묶음 23 (번호 50) - 4단계: (소수 한 자리 수)÷(두 자리 자연수) 계산하여 짝 짓기
  T.push({
    id: 'w60623',
    name: '두 자리 자연수로 나누는 소수 나눗셈의 몫 짝 짓기',
    pages: [50],
    level: 4,
    gen(R) {
      const pool = [
        { expr: '171.6 ÷ 24', q: '7.15' },
        { expr: '131.6 ÷ 35', q: '3.76' },
        { expr: '109.2 ÷ 24', q: '4.55' },
        { expr: '151.2 ÷ 35', q: '4.32' },
        { expr: '136.8 ÷ 16', q: '8.55' },
        { expr: '116.4 ÷ 15', q: '7.76' },
        { expr: '154.8 ÷ 24', q: '6.45' },
        { expr: '183.6 ÷ 24', q: '7.65' },
        { expr: '142.8 ÷ 35', q: '4.08' },
        { expr: '115.2 ÷ 18', q: '6.4' }
      ].filter(x => x.q.length === 4);

      let picked = R.sample(pool, 3);
      while (new Set(picked.map(x => x.q)).size < 3) {
        picked = R.sample(pool, 3);
      }

      const p1 = picked[0];
      const p2 = picked[1];
      const rightItems = R.shuffle([picked[0].q, picked[1].q, picked[2].q]);
      const korLabels = ['가', '나', '다'];
      const ans1 = korLabels[rightItems.indexOf(p1.q)];
      const ans2 = korLabels[rightItems.indexOf(p2.q)];

      const correct = `(1) ${ans1}, (2) ${ans2}`;
      const allPairs = [
        '(1) 가, (2) 나', '(1) 가, (2) 다',
        '(1) 나, (2) 가', '(1) 나, (2) 다',
        '(1) 다, (2) 가', '(1) 다, (2) 나'
      ];
      const wrongs = allPairs.filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '(1), (2)의 계산한 값을 가, 나, 다에서 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            lines: [
              `(1) ${p1.expr}          가. ${rightItems[0]}`,
              `(2) ${p2.expr}          나. ${rightItems[1]}`,
              `                          다. ${rightItems[2]}`
            ],
            align: 'left',
            rounded: true
          }
        },
        choices,
        answer,
        solution: `(1) $${p1.expr.replace('÷', '\\div')} = ${p1.q}$이므로 ${ans1}이고, (2) $${p2.expr.replace('÷', '\\div')} = ${p2.q}$이므로 ${ans2}이다.`
      };
    }
  });

  // 묶음 24 (번호 51, 52) - 3단계: 정다각형의 한 변과 둘레가 같은 다른 정다각형의 한 변의 길이 구하기
  T.push({
    id: 'w60624',
    name: '정다각형의 한 변과 둘레가 같은 정다각형의 한 변 구하기',
    pages: [51, 52],
    level: 3,
    gen(R) {
      const NAMES = { 3: '정삼각형', 4: '정사각형', 5: '정오각형', 6: '정육각형' };
      const pairs = [
        [4, 3], [5, 3], [6, 4], [5, 4], [4, 5], [3, 4], [6, 5]
      ];
      const [n1, n2] = R.pick(pairs);
      const name1 = NAMES[n1];
      const name2 = NAMES[n2];

      // n1 * n2 가 100의 약수와 잘 맞아 소수 두 자리로 나누어떨어지게 선택
      let q2Int = R.int(115, 445);
      while (q2Int % 10 === 0 || (q2Int * n1 * n2) % 10 !== 0) {
        q2Int = R.int(115, 445);
      }
      const ans = Number((q2Int / 100).toFixed(2));
      const side1 = Number(((q2Int * n2) / 100).toFixed(2));
      const peri1 = Number(((q2Int * n1 * n2) / 100).toFixed(1));

      return {
        question: `둘레가 $${peri1}\\text{ m}$인 ${name1}의 한 변과 둘레가 같은 ${name2}을 만들었습니다. ${name2}의 한 변은 몇 $\\text{m}$인지 구하세요.`,
        figure: {
          tool: 'drawFaces2DE201H',
          input: { mode: 'regPoly', n: n2, color: R.pick(['초록', '파랑', '주황', '분홍', '보라']) }
        },
        answer: ans,
        solution: `${name1}의 한 변의 길이는 $${peri1} \\div ${n1} = ${side1}(\\text{m})$이고, 이것이 ${name2}의 둘레와 같으므로 ${name2}의 한 변의 길이는 $${side1} \\div ${n2} = ${ans}(\\text{m})$이다.`
      };
    }
  });

  // 묶음 25, 26 (번호 53, 54) - 2단계(53) / 3단계(54): 몫의 소수 첫째 자리에 0이 있는 세로셈 빈칸 채우기
  T.push({
    id: 'w60625',
    name: '몫의 소수 첫째 자리에 0이 있는 세로셈 빈칸 채우기 (1)',
    pages: [53],
    level: 2,
    gen(R) {
      const cands = [
        { d: 5, qInt: 208 }, { d: 5, qInt: 204 }, { d: 5, qInt: 306 }, { d: 5, qInt: 408 }, { d: 5, qInt: 604 },
        { d: 4, qInt: 205 }, { d: 4, qInt: 305 }, { d: 4, qInt: 605 }, { d: 4, qInt: 705 },
        { d: 6, qInt: 205 }, { d: 6, qInt: 305 }, { d: 6, qInt: 405 },
        { d: 8, qInt: 205 }, { d: 8, qInt: 305 }, { d: 8, qInt: 405 }
      ];
      const { d, qInt } = R.pick(cands);
      const num = d * qInt; // ends with 0
      const dividend = (num / 100).toFixed(1);
      const qStr = (qInt / 100).toFixed(2);
      const q0 = Math.floor(qInt / 100);
      const p0 = d * q0;
      const rem = (num / 10) - p0 * 10;

      const correct = `㉠ $${qStr}$, ㉡ $${p0}$, ㉢ $${rem}$`;
      const wrongs = [
        `㉠ $${(q0 + (qInt % 10) / 10).toFixed(1)}$, ㉡ $${p0}$, ㉢ $${rem}$`,
        `㉠ $${qStr}$, ㉡ $${p0 * 10}$, ㉢ $${rem}$`,
        `㉠ $${qStr}$, ㉡ $${p0}$, ㉢ $${rem / 10}$`,
        `㉠ $${((qInt + 10) / 100).toFixed(2)}$, ㉡ $${p0}$, ㉢ $${rem}$`,
        `㉠ $${qStr}$, ㉡ $${p0 + d}$, ㉢ $${rem}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'fillLongDiv',
            d: String(d),
            dividend,
            extraCols: 1,
            qBox: '㉠',
            rows: [
              { box: '㉡', colEnd: 0, line: true },
              { box: '㉢', colEnd: 2 },
              { text: String(rem), colEnd: 2, line: true },
              { text: '0', colEnd: 2 }
            ]
          }
        },
        choices,
        answer,
        solution: `$${dividend} \\div ${d} = ${qStr}$이므로 ㉠은 $${qStr}$, ㉡은 $${d} \\times ${q0} = ${p0}$, ㉢은 $${rem}$이다.`
      };
    }
  });

  // 묶음 26 (번호 54) - 3단계: 몫의 소수 첫째 자리에 0이 있는 세로셈 빈칸 채우기 (2)
  T.push({
    id: 'w60626',
    name: '몫의 소수 첫째 자리에 0이 있는 세로셈 빈칸 채우기 (2)',
    pages: [54],
    level: 3,
    gen(R) {
      const cands = [
        { d: 4, qInt: 805 }, { d: 4, qInt: 705 }, { d: 4, qInt: 905 },
        { d: 6, qInt: 505 }, { d: 6, qInt: 705 }, { d: 6, qInt: 805 },
        { d: 8, qInt: 405 }, { d: 8, qInt: 605 }, { d: 8, qInt: 705 },
        { d: 12, qInt: 305 }, { d: 12, qInt: 405 }, { d: 12, qInt: 605 },
        { d: 14, qInt: 205 }, { d: 14, qInt: 305 }, { d: 16, qInt: 205 }
      ];
      const { d, qInt } = R.pick(cands);
      const num = d * qInt;
      const dividend = (num / 100).toFixed(1);
      const qStr = (qInt / 100).toFixed(2);
      const q0 = Math.floor(qInt / 100);
      const p0 = d * q0;
      const rem = (num / 10) - p0 * 10;

      const correct = `㉠ $${qStr}$, ㉡ $${p0}$, ㉢ $${rem}$`;
      const wrongs = [
        `㉠ $${(q0 + (qInt % 10) / 10).toFixed(1)}$, ㉡ $${p0}$, ㉢ $${rem}$`,
        `㉠ $${qStr}$, ㉡ $${p0 * 10}$, ㉢ $${rem}$`,
        `㉠ $${qStr}$, ㉡ $${p0}$, ㉢ $${rem / 10}$`,
        `㉠ $${((qInt + 10) / 100).toFixed(2)}$, ㉡ $${p0}$, ㉢ $${rem}$`,
        `㉠ $${qStr}$, ㉡ $${p0 - d}$, ㉢ $${rem}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '다음 나눗셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'fillLongDiv',
            d: String(d),
            dividend,
            extraCols: 1,
            qBox: '㉠',
            rows: [
              { box: '㉡', colEnd: 0, line: true },
              { box: '㉢', colEnd: 2 },
              { text: String(rem), colEnd: 2, line: true },
              { text: '0', colEnd: 2 }
            ]
          }
        },
        choices,
        answer,
        solution: `$${dividend} \\div ${d} = ${qStr}$이므로 ㉠은 $${qStr}$, ㉡은 $${d} \\times ${q0} = ${p0}$, ㉢은 $${rem}$이다.`
      };
    }
  });

  // 묶음 27 (번호 55, 56, 57, 58, 59, 60) - 2단계: 몫의 소수 첫째 자리에 0이 있는 소수의 나눗셈 세로셈
  T.push({
    id: 'w60627',
    name: '몫의 소수 첫째 자리에 0이 있는 소수의 나눗셈하기',
    pages: [55, 56, 57, 58, 59, 60],
    level: 2,
    gen(R) {
      const d = R.int(3, 16);
      const qWhole = R.int(1, 24);
      const qHund = R.int(2, 9);
      const qInt = qWhole * 100 + qHund; // x.0y
      const num = d * qInt;
      const ans = Number((qInt / 100).toFixed(2));
      const dividend = num % 10 === 0 ? (num / 100).toFixed(1) : (num / 100).toFixed(2);

      return {
        question: '다음 나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d,
            dividend
          }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  return {
    unit: 'w606',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w606',e)}}
