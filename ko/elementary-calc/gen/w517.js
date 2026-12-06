// ---- w517
if(!CALLS['w517']){CALLS['w517']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1, 2 (번호 1, 2, 3, 4, 5) · 3단계
  T.push({
    id: 'w51701',
    name: '제곱미터와 제곱센티미터의 단위 변환',
    pages: [1, 2, 3, 4, 5],
    level: 3,
    gen(R) {
      const a = R.int(2, 35);
      let b = R.int(3, 95);
      while (b === a) b = R.int(3, 95);
      const ans1 = a * 10000;
      const ans2 = b;
      const correct = `$${ans1}$, $${ans2}$`;
      const wrongs = [
        `$${a * 1000}$, $${ans2}$`,
        `$${a * 100}$, $${ans2}$`,
        `$${ans1}$, $${b * 10}$`,
        `$${a * 1000}$, $${b * 10}$`,
        `$${a * 100000}$, $${ans2}$`,
        `$${ans1}$, $${b * 100}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${a}\\text{ m}^2 =$ ㉠ $\\text{cm}^2$\n(2) $${b * 10000}\\text{ cm}^2 =$ ㉡ $\\text{m}^2$`,
        choices,
        answer,
        solution: `$1\\text{ m}^2 = 10000\\text{ cm}^2$이므로 $${a}\\text{ m}^2 = ${ans1}\\text{ cm}^2$이고, $${b * 10000}\\text{ cm}^2 = ${ans2}\\text{ m}^2$이다.`
      };
    }
  });

  // 묶음 3, 4, 5 (번호 6, 7, 8) · 4단계
  T.push({
    id: 'w51702',
    name: '제곱킬로미터와 제곱미터의 단위 변환 (4단계)',
    pages: [6, 7, 8],
    level: 4,
    gen(R) {
      const a = R.int(2, 40);
      let b = R.int(3, 90);
      while (b === a) b = R.int(3, 90);
      const ans1 = a * 1000000;
      const ans2 = b;
      const correct = `$${ans1}$, $${ans2}$`;
      const wrongs = [
        `$${a * 100000}$, $${ans2}$`,
        `$${a * 10000}$, $${ans2}$`,
        `$${ans1}$, $${b * 10}$`,
        `$${a * 100000}$, $${b * 10}$`,
        `$${a * 10000000}$, $${ans2}$`,
        `$${ans1}$, $${b * 100}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${a}\\text{ km}^2 =$ ㉠ $\\text{m}^2$\n(2) $${b * 1000000}\\text{ m}^2 =$ ㉡ $\\text{km}^2$`,
        choices,
        answer,
        solution: `$1\\text{ km}^2 = 1000000\\text{ m}^2$이므로 $${a}\\text{ km}^2 = ${ans1}\\text{ m}^2$이고, $${b * 1000000}\\text{ m}^2 = ${ans2}\\text{ km}^2$이다.`
      };
    }
  });

  // 묶음 6 (번호 9) · 4단계
  T.push({
    id: 'w51703',
    name: '넓이 단위의 여러 가지 변환',
    pages: [9],
    level: 4,
    gen(R) {
      const a = R.int(2, 15);
      const b = R.int(3, 25);
      const c = R.int(2, 15);
      const d = R.int(4, 30);
      const mode = R.int(1, 2);
      if (mode === 1) {
        const ans1 = a * 10000;
        const ans2 = c * 1000000;
        const correct = `$${ans1}$, $${ans2}$`;
        const wrongs = [
          `$${a * 1000}$, $${ans2}$`,
          `$${ans1}$, $${c * 100000}$`,
          `$${a * 1000}$, $${c * 100000}$`,
          `$${a * 100}$, $${ans2}$`,
          `$${ans1}$, $${c * 10000}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${a}\\text{ m}^2 =$ ㉠ $\\text{cm}^2$\n(2) $${c}\\text{ km}^2 =$ ㉡ $\\text{m}^2$`,
          choices,
          answer,
          solution: `$1\\text{ m}^2 = 10000\\text{ cm}^2$, $1\\text{ km}^2 = 1000000\\text{ m}^2$이므로 ㉠은 $${ans1}$, ㉡은 $${ans2}$이다.`
        };
      } else {
        const correct = `$${b}$, $${d}$`;
        const wrongs = [
          `$${b * 10}$, $${d}$`,
          `$${b}$, $${d * 10}$`,
          `$${b * 10}$, $${d * 10}$`,
          `$${b * 100}$, $${d}$`,
          `$${b}$, $${d * 100}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${b * 10000}\\text{ cm}^2 =$ ㉠ $\\text{m}^2$\n(2) $${d * 1000000}\\text{ m}^2 =$ ㉡ $\\text{km}^2$`,
          choices,
          answer,
          solution: `$10000\\text{ cm}^2 = 1\\text{ m}^2$, $1000000\\text{ m}^2 = 1\\text{ km}^2$이므로 ㉠은 $${b}$, ㉡은 $${d}$이다.`
        };
      }
    }
  });

  // 묶음 7, 8 (번호 10, 11, 12, 13) · 3단계
  T.push({
    id: 'w51704',
    name: '단위가 다른 직사각형·정사각형의 넓이 (m²)',
    pages: [10, 11, 12, 13],
    level: 3,
    gen(R) {
      const isSquare = R.int(0, 1) === 1;
      const w = R.int(2, 15);
      const h = isSquare ? w : R.int(2, 15);
      const cmSide = R.int(0, 1); // 0: top in cm, 1: side in cm
      const topLabel = cmSide === 0 ? `${w * 100} cm` : `${w} m`;
      const rightLabel = cmSide === 1 ? `${h * 100} cm` : `${h} m`;
      const color = R.pick(['초록', '노랑', '분홍', '파랑', '보라']);
      const shapeName = isSquare ? '정사각형' : '직사각형';
      const ans = w * h;
      const cmVal = cmSide === 0 ? w * 100 : h * 100;
      const mVal = cmSide === 0 ? w : h;
      return {
        question: `${shapeName}의 넓이는 몇 $\\text{m}^2$인지 구하세요.`,
        figure: {
          tool: 'drawAreaGeoE173H',
          input: {
            mode: 'rects',
            items: [{ wLabel: topLabel, hLabel: rightLabel, color, square: isSquare }]
          }
        },
        answer: ans,
        solution: `$${cmVal}\\text{ cm} = ${mVal}\\text{ m}$이므로 (${shapeName}의 넓이) $= ${w} \\times ${h} = ${ans}(\\text{m}^2)$이다.`
      };
    }
  });

  // 묶음 9, 10 (번호 14, 15) · 3단계
  T.push({
    id: 'w51705',
    name: '단위가 다른 직사각형의 넓이 (km²)',
    pages: [14, 15],
    level: 3,
    gen(R) {
      const w = R.int(2, 15);
      const h = R.int(2, 15);
      const mSide = R.int(0, 1);
      const wLabel = mSide === 0 ? `${w * 1000} m` : `${w} km`;
      const hLabel = mSide === 1 ? `${h * 1000} m` : `${h} km`;
      const color = R.pick(['분홍', '초록', '노랑', '파랑', '보라']);
      const ans = w * h;
      const mVal = mSide === 0 ? w * 1000 : h * 1000;
      const kmVal = mSide === 0 ? w : h;
      return {
        question: `직사각형의 넓이는 몇 $\\text{km}^2$인지 구하세요.`,
        figure: {
          tool: 'drawAreaGeoE173H',
          input: {
            mode: 'rects',
            items: [{ wLabel, hLabel, color, square: w === h }]
          }
        },
        answer: ans,
        solution: `$${mVal}\\text{ m} = ${kmVal}\\text{ km}$이므로 (직사각형의 넓이) $= ${w} \\times ${h} = ${ans}(\\text{km}^2)$이다.`
      };
    }
  });

  // 묶음 11 (번호 16) · 2단계
  T.push({
    id: 'w51706',
    name: '알맞은 넓이의 단위 고르기 (2단계)',
    pages: [16],
    level: 2,
    gen(R) {
      const items = [
        { place: '제주특별자치도의 면적', val: 1849, unit: 'km²', ans: '다' },
        { place: '서울특별시의 면적', val: 605, unit: 'km²', ans: '다' },
        { place: '부산광역시의 면적', val: 770, unit: 'km²', ans: '다' },
        { place: '울릉도의 면적', val: 73, unit: 'km²', ans: '다' },
        { place: '강원특별자치도의 면적', val: 16875, unit: 'km²', ans: '다' },
        { place: '교실 바닥의 넓이', val: 64, unit: 'm²', ans: '가' },
        { place: '거실 바닥의 넓이', val: 32, unit: 'm²', ans: '가' },
        { place: '체육관 바닥의 넓이', val: 450, unit: 'm²', ans: '가' },
        { place: '원룸 방의 넓이', val: 24, unit: 'm²', ans: '가' },
        { place: '아파트의 넓이', val: 84, unit: 'm²', ans: '가' },
        { place: '수학책 표지의 넓이', val: 580, unit: 'cm²', ans: '나' },
        { place: '공책 한쪽의 넓이', val: 500, unit: 'cm²', ans: '나' },
        { place: '색종이 한 장의 넓이', val: 225, unit: 'cm²', ans: '나' },
        { place: '신분증의 넓이', val: 46, unit: 'cm²', ans: '나' },
        { place: '휴대 전화 화면의 넓이', val: 105, unit: 'cm²', ans: '나' },
        { place: '우표 한 장의 넓이', val: 8, unit: 'cm²', ans: '나' }
      ];
      const item = R.pick(items);
      const delta = R.int(-2, 2);
      const v = Math.max(5, item.val + delta);
      const correct = `${item.ans}. $\\text{${item.unit === 'km²' ? 'km' : item.unit === 'm²' ? 'm' : 'cm'}}^2$`;
      const wrongs = [
        '가. $\\text{m}^2$',
        '나. $\\text{cm}^2$',
        '다. $\\text{km}^2$',
        '$\\text{m}$',
        '$\\text{cm}$',
        '$\\text{km}$'
      ].filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `문장에서 □ 안에 들어갈 알맞은 단위를 고르세요.`,
        figure: {
          tool: 'drawAreaBoxE173H',
          input: {
            mode: 'unitBox',
            text: `${item.place}${H.josa(item.place, '은는')} 약 ${v} [□] 입니다.`,
            bogi: ['가. m²', '나. cm²', '다. km²']
          }
        },
        choices,
        answer,
        solution: `${item.place}${H.josa(item.place, '은는')} 약 $${v}\\text{ ${item.unit.replace('²', '')}}^2$로 나타내는 것이 알맞다.`
      };
    }
  });

  // 묶음 12 (번호 17) · 3단계
  T.push({
    id: 'w51707',
    name: '알맞은 넓이의 단위 짝 짓기 (3단계)',
    pages: [17],
    level: 3,
    gen(R) {
      const pool = [
        { name: '공책의 넓이', val: 500, u: '나' },
        { name: '수학책의 넓이', val: 600, u: '나' },
        { name: '색종이의 넓이', val: 225, u: '나' },
        { name: '필통 윗면의 넓이', val: 160, u: '나' },
        { name: '교실의 넓이', val: 66, u: '가' },
        { name: '거실의 넓이', val: 34, u: '가' },
        { name: '안방의 넓이', val: 18, u: '가' },
        { name: '배구 경기장의 넓이', val: 162, u: '가' },
        { name: '제주도의 넓이', val: 1850, u: '다' },
        { name: '서울시의 넓이', val: 605, u: '다' },
        { name: '울산광역시의 넓이', val: 1062, u: '다' }
      ];
      const [p1, p2] = R.sample(pool, 2);
      const correct = `${p1.u}, ${p2.u}`;
      const allPairs = ['가, 나', '가, 다', '나, 가', '나, 다', '다, 가', '다, 나', '가, 가', '나, 나', '다, 다'].filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, allPairs);
      const uName = { '가': '\\text{m}^2', '나': '\\text{cm}^2', '다': '\\text{km}^2' };
      return {
        question: `<보기>에서 ㉠, ㉡에 알맞은 단위의 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawAreaBoxE173H',
          input: {
            mode: 'unitBox',
            bogi: ['가. m²', '나. cm²', '다. km²'],
            eqs: [`(1) ${p1.name}: ${p1.val} [㉠]`, `(2) ${p2.name}: ${p2.val} [㉡]`]
          }
        },
        choices,
        answer,
        solution: `(1) ${p1.name}는 $${p1.val}${uName[p1.u]}$(${p1.u}), (2) ${p2.name}는 $${p2.val}${uName[p2.u]}$(${p2.u})가 알맞다.`
      };
    }
  });

  // 묶음 13, 28 (번호 18, 19, 40, 41) · 3단계
  T.push({
    id: 'w51708',
    name: '제곱킬로미터와 제곱미터의 넓이 비교',
    pages: [18, 19, 40, 41],
    level: 3,
    gen(R) {
      const k = R.int(2, 85);
      const rel = R.pick(['>', '<', '=']);
      const swap = R.int(0, 1) === 1;
      let mVal;
      if (rel === '=') mVal = k * 1000000;
      else if (rel === '>') mVal = k * 100000;
      else mVal = k * 10000000;

      let leftStr, rightStr, leftTex, rightTex, trueSign;
      if (!swap) {
        leftStr = `${k} km²`;
        rightStr = `${mVal} m²`;
        leftTex = `${k}\\text{ km}^2`;
        rightTex = `${mVal}\\text{ m}^2`;
        trueSign = rel;
      } else {
        leftStr = `${mVal} m²`;
        rightStr = `${k} km²`;
        leftTex = `${mVal}\\text{ m}^2`;
        rightTex = `${k}\\text{ km}^2`;
        trueSign = rel === '>' ? '<' : rel === '<' ? '>' : '=';
      }

      const correct = `$${leftTex} ${trueSign} ${rightTex}$`;
      const otherSigns = ['>', '<', '='].filter(s => s !== trueSign);
      const k2 = k + R.int(1, 5);
      const wrongs = [
        `$${leftTex} ${otherSigns[0]} ${rightTex}$`,
        `$${leftTex} ${otherSigns[1]} ${rightTex}$`,
        `$${k2}\\text{ km}^2 = ${k2 * 100000}\\text{ m}^2$`,
        `$${k2}\\text{ km}^2 < ${k2 * 100000}\\text{ m}^2$`,
        `$${k2 * 1000000}\\text{ m}^2 > ${k2}\\text{ km}^2$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `두 넓이의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawAreaBoxE173H',
          input: {
            mode: 'compare',
            left: leftStr,
            right: rightStr
          }
        },
        choices,
        answer,
        solution: `$${k}\\text{ km}^2 = ${k * 1000000}\\text{ m}^2$이므로 $${leftTex} ${trueSign} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 14 (번호 20, 21) · 1단계
  T.push({
    id: 'w51709',
    name: '넓이의 단위 cm² 읽기',
    pages: [20, 21],
    level: 1,
    gen(R) {
      const n = R.int(2, 95);
      const correct = `$${n}$ 제곱센티미터`;
      const wrongs = [
        `$${n}$ 센티미터`,
        `$${n}$ 제곱미터`,
        `$${n}$ 제곱킬로미터`,
        `$${n * 10}$ 제곱센티미터`,
        `$${n}$ 미터`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `주어진 넓이를 <보기>와 같이 바르게 읽은 것을 고르세요.`,
        figure: {
          tool: 'drawUnitBoxE172H',
          input: {
            mode: 'readExample',
            exLeft: '1 cm²',
            exRight: '1 제곱센티미터',
            target: `${n} cm²`
          }
        },
        choices,
        answer,
        solution: `$\\text{cm}^2$는 제곱센티미터라고 읽으므로 $${n}\\text{ cm}^2$는 $${n}$ 제곱센티미터라고 읽는다.`
      };
    }
  });

  // 묶음 15 (번호 22, 23) · 2단계
  T.push({
    id: 'w51710',
    name: '1 cm² 모눈의 수로 직사각형의 넓이 구하기',
    pages: [22, 23],
    level: 2,
    gen(R) {
      const w = R.int(2, 7);
      const h = R.int(2, 5);
      const label = R.pick(['가', '나', '다', '라']);
      const color = R.pick(['초록', '노랑', '분홍', '파랑', '보라']);
      const ans = w * h;
      const perim = (w + h) * 2;
      const correct = `$${ans}$, $${ans}$`;
      const wrongs = [
        `$${perim}$, $${perim}$`,
        `$${w + h}$, $${w + h}$`,
        `$${ans}$, $${perim}$`,
        `$${perim}$, $${ans}$`,
        `$${ans + w}$, $${ans + w}$`,
        `$${ans - 1}$, $${ans - 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `직사각형 ${label}의 넓이를 구하려고 합니다. 그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawAreaGridE172H',
          input: {
            cols: w + 4,
            rows: h + 2,
            showUnit: true,
            shapes: [{ type: 'rect', c: 2, r: 1, w, h, label, color }],
            footerBox: {
              lines: [
                `직사각형 ${label}에 있는 1 cm²의 수 : [㉠] 개`,
                `직사각형 ${label}의 넓이 : [㉡] cm²`
              ]
            }
          }
        },
        choices,
        answer,
        solution: `직사각형 ${label}에 있는 $1\\text{ cm}^2$는 $${w} \\times ${h} = ${ans}$(개)이므로 넓이는 $${ans}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 16 (번호 24) · 3단계
  T.push({
    id: 'w51711',
    name: '모눈종이 위 직사각형 가, 나, 다의 넓이 구하기',
    pages: [24],
    level: 3,
    gen(R) {
      const w1 = R.int(2, 3), h1 = R.int(2, 5);
      const w2 = R.int(3, 5), h2 = R.int(1, 3);
      const w3 = R.int(1, 2), h3 = R.int(3, 6);
      const a1 = w1 * h1, a2 = w2 * h2, a3 = w3 * h3;
      const color = R.pick(['분홍', '초록', '노랑', '파랑', '보라']);
      const cols = w1 + w2 + w3 + 5;
      const rows = Math.max(h1, h2, h3) + 2;
      const c1 = 1, r1 = 1;
      const c2 = c1 + w1 + 1, r2 = 2;
      const c3 = c2 + w2 + 1, r3 = 1;

      const correct = `가: $${a1}\\text{ cm}^2$, 나: $${a2}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`;
      const wrongs = [
        `가: $${a1 + 1}\\text{ cm}^2$, 나: $${a2}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`,
        `가: $${a1}\\text{ cm}^2$, 나: $${a2 + 2}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`,
        `가: $${a1}\\text{ cm}^2$, 나: $${a2}\\text{ cm}^2$, 다: $${a3 + 1}\\text{ cm}^2$`,
        `가: $${(w1 + h1) * 2}\\text{ cm}^2$, 나: $${(w2 + h2) * 2}\\text{ cm}^2$, 다: $${(w3 + h3) * 2}\\text{ cm}^2$`,
        `가: $${a2}\\text{ cm}^2$, 나: $${a1}\\text{ cm}^2$, 다: $${a3}\\text{ cm}^2$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `도형 가, 나, 다의 넓이를 바르게 구한 것을 고르세요.`,
        figure: {
          tool: 'drawAreaGridE172H',
          input: {
            cols,
            rows,
            showUnit: true,
            shapes: [
              { type: 'rect', c: c1, r: r1, w: w1, h: h1, label: '가', color },
              { type: 'rect', c: c2, r: r2, w: w2, h: h2, label: '나', color },
              { type: 'rect', c: c3, r: r3, w: w3, h: h3, label: '다', color }
            ]
          }
        },
        choices,
        answer,
        solution: `$1\\text{ cm}^2$의 개수를 세어 보면 가는 $${a1}$칸이므로 $${a1}\\text{ cm}^2$, 나는 $${a2}$칸이므로 $${a2}\\text{ cm}^2$, 다는 $${a3}$칸이므로 $${a3}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 17 (번호 25) · 4단계
  T.push({
    id: 'w51712',
    name: '모눈종이 위 다각형의 넓이 구하기',
    pages: [25],
    level: 4,
    gen(R) {
      const baseW = R.int(4, 7);
      const baseH = R.int(1, 2);
      const topW = R.int(2, baseW - 1);
      const topH = R.int(1, 2);
      const offset = R.int(0, baseW - topW);
      const cells = [];
      const rStart = 1 + topH;
      for (let r = 0; r < baseH; r++) {
        for (let c = 0; c < baseW; c++) {
          cells.push([1 + c, rStart + r]);
        }
      }
      for (let r = 0; r < topH; r++) {
        for (let c = 0; c < topW; c++) {
          cells.push([1 + offset + c, 1 + r]);
        }
      }
      const ans = baseW * baseH + topW * topH;
      const color = R.pick(['분홍', '초록', '노랑', '파랑', '보라']);
      return {
        question: `모눈 한 칸의 넓이가 $1\\text{ cm}^2$일 때 도형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: {
          tool: 'drawAreaGridE172H',
          input: {
            cols: baseW + 2,
            rows: baseH + topH + 2,
            showUnit: true,
            shapes: [{ type: 'cells', cells, color }]
          }
        },
        answer: ans,
        solution: `도형 안에 $1\\text{ cm}^2$인 모눈이 모두 $${ans}$칸 있으므로 넓이는 $${ans}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 18 (번호 26, 27) · 4단계
  T.push({
    id: 'w51713',
    name: '모눈종이 위 도형의 넓이 비교하기',
    pages: [26, 27],
    level: 4,
    gen(R) {
      const dims = [
        [2, 3], [2, 4], [3, 3], [2, 5], [3, 4], [1, 5], [4, 2], [3, 5], [4, 3], [1, 7], [5, 2], [3, 2]
      ];
      let picked;
      while (true) {
        picked = R.sample(dims, 3);
        const areas = picked.map(([w, h]) => w * h);
        if (new Set(areas).size === 3) break;
      }
      const items = [
        { label: '가', w: picked[0][0], h: picked[0][1], area: picked[0][0] * picked[0][1] },
        { label: '나', w: picked[1][0], h: picked[1][1], area: picked[1][0] * picked[1][1] },
        { label: '다', w: picked[2][0], h: picked[2][1], area: picked[2][0] * picked[2][1] }
      ];
      const sorted = items.slice().sort((a, b) => b.area - a.area);
      const correct = `${sorted[0].label}, ${sorted[1].label}, ${sorted[2].label}`;
      const perms = [
        '가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'
      ].filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, perms);

      const color = R.pick(['파랑', '초록', '노랑', '분홍', '보라']);
      const cols = items[0].w + items[1].w + items[2].w + 5;
      const rows = Math.max(items[0].h, items[1].h, items[2].h) + 2;
      const c1 = 1, c2 = c1 + items[0].w + 1, c3 = c2 + items[1].w + 1;

      return {
        question: `넓이가 넓은 것부터 차례로 기호를 바르게 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawAreaGridE172H',
          input: {
            cols,
            rows,
            showUnit: true,
            shapes: [
              { type: 'rect', c: c1, r: 1, w: items[0].w, h: items[0].h, label: '가', color },
              { type: 'rect', c: c2, r: 1, w: items[1].w, h: items[1].h, label: '나', color },
              { type: 'rect', c: c3, r: 1, w: items[2].w, h: items[2].h, label: '다', color }
            ]
          }
        },
        choices,
        answer,
        solution: `가는 $${items[0].area}\\text{ cm}^2$, 나는 $${items[1].area}\\text{ cm}^2$, 다는 $${items[2].area}\\text{ cm}^2$이므로 넓이가 넓은 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 19 (번호 28, 29) · 1단계
  T.push({
    id: 'w51714',
    name: '넓이의 단위 m² 읽기',
    pages: [28, 29],
    level: 1,
    gen(R) {
      const n = R.int(2, 95);
      const correct = `$${n}$ 제곱미터`;
      const wrongs = [
        `$${n}$ 미터`,
        `$${n}$ 제곱센티미터`,
        `$${n}$ 제곱킬로미터`,
        `$${n * 10}$ 제곱미터`,
        `$${n}$ 센티미터`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `주어진 넓이를 <보기>와 같이 바르게 읽은 것을 고르세요.`,
        figure: {
          tool: 'drawUnitBoxE172H',
          input: {
            mode: 'readExample',
            exLeft: '1 m²',
            exRight: '1 제곱미터',
            target: `${n} m²`
          }
        },
        choices,
        answer,
        solution: `$\\text{m}^2$는 제곱미터라고 읽으므로 $${n}\\text{ m}^2$는 $${n}$ 제곱미터라고 읽는다.`
      };
    }
  });

  // 묶음 20, 21 (번호 30, 31) · 1단계
  T.push({
    id: 'w51715',
    name: '넓이의 단위 km² 읽기',
    pages: [30, 31],
    level: 1,
    gen(R) {
      const n = R.int(1, 95);
      const correct = `$${n}$ 제곱킬로미터`;
      const wrongs = [
        `$${n}$ 킬로미터`,
        `$${n}$ 제곱미터`,
        `$${n}$ 제곱센티미터`,
        `$${n * 10}$ 제곱킬로미터`,
        `$${n}$ 미터`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `주어진 넓이를 바르게 읽은 것을 고르세요.`,
        figure: {
          tool: 'drawUnitBoxE172H',
          input: {
            mode: 'singleBox',
            lines: [`${n} km²`]
          }
        },
        choices,
        answer,
        solution: `$\\text{km}^2$는 제곱킬로미터라고 읽으므로 $${n}\\text{ km}^2$는 $${n}$ 제곱킬로미터라고 읽는다.`
      };
    }
  });

  // 묶음 22 (번호 32) · 3단계
  T.push({
    id: 'w51716',
    name: '1 m²와 cm²의 관계 알아보기 (단답)',
    pages: [32],
    level: 3,
    gen(R) {
      const k = R.int(1, 25);
      const ans = k * 10000;
      return {
        question: `그림을 보고 $${k}\\text{ m}^2$는 몇 $\\text{cm}^2$인지 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawAreaGeoE173H',
          input: {
            mode: 'twoUnitSquares',
            leftLabel: '1 m',
            rightTop: '100 cm',
            rightSide: '100 cm',
            footer: `${k} m² = [□] cm²`
          }
        },
        answer: ans,
        solution: `한 변이 $1\\text{ m}$인 정사각형의 넓이는 $100\\text{ cm} \\times 100\\text{ cm} = 10000\\text{ cm}^2$이므로 $${k}\\text{ m}^2 = ${ans}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 23 (번호 33) · 3단계
  T.push({
    id: 'w51717',
    name: 'm²와 cm²의 관계 빈칸 채우기 (객관식)',
    pages: [33],
    level: 3,
    gen(R) {
      const k = R.int(1, 25);
      const a1 = k * k, ans2 = k * k * 10000;
      const correct = `$${a1}$, $${ans2}$`;
      const wrongs = [
        `$${k}$, $${k * 10000}$`,
        `$${a1}$, $${a1 * 1000}$`,
        `$${a1}$, $${a1 * 100}$`,
        `$${k}$, $${k * 100}$`,
        `$${a1 * 10}$, $${ans2}$`,
        `$${a1}$, $${a1 * 100000}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawAreaGeoE173H',
          input: {
            mode: 'twoUnitSquares',
            leftLabel: `${k} m`,
            rightTop: `${k * 100} cm`,
            rightSide: `${k * 100} cm`,
            footer: '[㉠] m² = [㉡] cm²'
          }
        },
        choices,
        answer,
        solution: `한 변이 $${k}\\text{ m}$인 정사각형의 넓이는 $${k} \\times ${k} = ${a1}\\text{ (m}^2\\text{)}$이고 $1\\text{ m}^2 = 10000\\text{ cm}^2$이므로 $${a1}\\text{ m}^2 = ${ans2}\\text{ cm}^2$이다.`
      };
    }
  });

  // 묶음 24 (번호 34) · 3단계
  T.push({
    id: 'w51718',
    name: '1 km²와 m²의 관계 알아보기 (단답)',
    pages: [34],
    level: 3,
    gen(R) {
      const k = R.int(1, 25);
      const ans = k * 1000000;
      return {
        question: `그림을 보고 $${k}\\text{ km}^2$는 몇 $\\text{m}^2$인지 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawAreaGeoE173H',
          input: {
            mode: 'twoUnitSquares',
            leftLabel: '1 km',
            rightTop: '1000 m',
            rightSide: '1000 m',
            footer: `${k} km² = [□] m²`
          }
        },
        answer: ans,
        solution: `한 변이 $1\\text{ km}$인 정사각형의 넓이는 $1000\\text{ m} \\times 1000\\text{ m} = 1000000\\text{ m}^2$이므로 $${k}\\text{ km}^2 = ${ans}\\text{ m}^2$이다.`
      };
    }
  });

  // 묶음 25 (번호 35) · 3단계
  T.push({
    id: 'w51719',
    name: 'km²와 m²의 관계 빈칸 채우기 (객관식)',
    pages: [35],
    level: 3,
    gen(R) {
      const k = R.int(1, 25);
      const a1 = k * k, ans2 = k * k * 1000000;
      const correct = `$${a1}$, $${ans2}$`;
      const wrongs = [
        `$${k}$, $${k * 1000000}$`,
        `$${a1}$, $${a1 * 100000}$`,
        `$${a1}$, $${a1 * 10000}$`,
        `$${k}$, $${k * 1000}$`,
        `$${a1 * 10}$, $${ans2}$`,
        `$${a1}$, $${a1 * 10000000}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawAreaGeoE173H',
          input: {
            mode: 'twoUnitSquares',
            leftLabel: `${k} km`,
            rightTop: `${k * 1000} m`,
            rightSide: `${k * 1000} m`,
            footer: '[㉠] km² = [㉡] m²'
          }
        },
        choices,
        answer,
        solution: `한 변이 $${k}\\text{ km}$인 정사각형의 넓이는 $${k} \\times ${k} = ${a1}\\text{ (km}^2\\text{)}$이고 $1\\text{ km}^2 = 1000000\\text{ m}^2$이므로 $${a1}\\text{ km}^2 = ${ans2}\\text{ m}^2$이다.`
      };
    }
  });

  // 묶음 26 (번호 36, 37, 38) · 3단계
  T.push({
    id: 'w51720',
    name: '제곱킬로미터와 제곱미터의 단위 변환 (3단계)',
    pages: [36, 37, 38],
    level: 3,
    gen(R) {
      const a = R.int(2, 35);
      let b = R.int(3, 85);
      while (b === a) b = R.int(3, 85);
      const ans1 = a * 1000000;
      const ans2 = b;
      const correct = `$${ans1}$, $${ans2}$`;
      const wrongs = [
        `$${a * 100000}$, $${ans2}$`,
        `$${a * 10000}$, $${ans2}$`,
        `$${ans1}$, $${b * 10}$`,
        `$${a * 100000}$, $${b * 10}$`,
        `$${a * 10000000}$, $${ans2}$`,
        `$${ans1}$, $${b * 100}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${a}\\text{ km}^2 =$ ㉠ $\\text{m}^2$\n(2) $${b * 1000000}\\text{ m}^2 =$ ㉡ $\\text{km}^2$`,
        choices,
        answer,
        solution: `$1\\text{ km}^2 = 1000000\\text{ m}^2$이므로 $${a}\\text{ km}^2 = ${ans1}\\text{ m}^2$이고, $${b * 1000000}\\text{ m}^2 = ${ans2}\\text{ km}^2$이다.`
      };
    }
  });

  // 묶음 27 (번호 39) · 3단계
  T.push({
    id: 'w51721',
    name: '제곱킬로미터를 제곱미터로 바꾸기',
    pages: [39],
    level: 3,
    gen(R) {
      const a = R.int(2, 60);
      const ans = a * 1000000;
      return {
        question: `□ 안에 알맞은 수를 쓰세요.\n$${a}\\text{ km}^2 =$ □ $\\text{m}^2$`,
        answer: ans,
        solution: `$1\\text{ km}^2 = 1000000\\text{ m}^2$이므로 $${a}\\text{ km}^2 = ${ans}\\text{ m}^2$이다.`
      };
    }
  });

  return {
    unit: 'w517',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w517',e)}}
