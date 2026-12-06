// ---- w611
if(!CALLS['w611']){CALLS['w611']=1;try{
REGISTER((function (H) {
  const T = [];

  const ITEMS_206 = ['사과', '바나나', '딸기', '귤', '토마토', '당근', '축구공', '연필', '지우개', '가지', '야구공', '주사위', '세모', '클립'];
  const NAMES_B = ['민수', '준호', '지훈', '현우', '성진', '동호', '철희', '만성', '서준', '세호', '인준', '명수', '민준'];
  const NAMES_G = ['수빈', '민지', '지효', '선화', '영주', '희영', '경민', '민정', '연주', '수진', '유진', '서연', '하은'];
  const ALL_NAMES = [...NAMES_B, ...NAMES_G];
  const COLORS = ['초록', '파랑', '주황', '보라', '분홍', '노랑'];

  // 묶음 1 - 번호 1 (3단계)
  T.push({
    id: 'w61101',
    name: '그림을 보고 비교하는 양, 기준량, 비율 구하기',
    pages: [1],
    level: 3,
    gen(R) {
      const [k1, k2] = R.sample(ITEMS_206, 2);
      const c1 = R.int(3, 9);
      let c2 = R.int(3, 9);
      while (c2 === c1) c2 = R.int(3, 9);
      const askFirst = R.int(0, 1) === 0;
      const baseK = askFirst ? k1 : k2;
      const compK = askFirst ? k2 : k1;
      const baseC = askFirst ? c1 : c2;
      const compC = askFirst ? c2 : c1;

      const figure = {
        tool: 'drawRatioItemsE206H',
        input: {
          mode: 'twoRows',
          top: { kind: k1, count: c1 },
          bottom: { kind: k2, count: c2 }
        }
      };

      const question = `그림을 보고 ${baseK} 수에 대한 ${compK} 수의 비율을 구할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n비교하는 양은 ㉠이고, 기준량은 ㉡이므로 분수로 나타내면 ㉢입니다.`;
      const correct = `$${compC}$, $${baseC}$, $\\frac{${compC}}{${baseC}}$`;
      const wrongs = [
        `$${baseC}$, $${compC}$, $\\frac{${baseC}}{${compC}}$`,
        `$${compC}$, $${baseC}$, $\\frac{${baseC}}{${compC}}$`,
        `$${baseC}$, $${compC}$, $\\frac{${compC}}{${baseC}}$`,
        `$${compC}$, $${c1 + c2}$, $\\frac{${compC}}{${c1 + c2}}$`,
        `$${baseC}$, $${c1 + c2}$, $\\frac{${baseC}}{${c1 + c2}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${baseK} 수에 대한 ${compK} 수의 비율에서 비교하는 양(㉠)은 $${compC}$, 기준량(㉡)은 $${baseC}$이므로 비율(㉢)은 $\\frac{${compC}}{${baseC}}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 1 - 번호 2 (3단계)
  T.push({
    id: 'w61102',
    name: '비에서 기준량과 비교하는 양, 분수와 소수 비율',
    pages: [2],
    level: 3,
    gen(R) {
      const dens = [4, 5, 10, 20, 25, 50];
      const b = R.pick(dens);
      let a = R.int(1, b - 1);
      while (a % 5 === 0 && b % 5 === 0 && b > 10 && R.int(0, 1) === 0) {
        a = R.int(1, b - 1);
      }
      const dec = Number((a / b).toFixed(4));
      const question = `$${a} : ${b}$에서 기준량은 ㉠, 비교하는 양은 ㉡이고, 비율을 분수로 나타내면 ㉢, 소수로 나타내면 ㉣입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const correct = `$${b}$, $${a}$, $\\frac{${a}}{${b}}$, $${dec}$`;
      const wrongs = [
        `$${a}$, $${b}$, $\\frac{${a}}{${b}}$, $${dec}$`,
        `$${b}$, $${a}$, $\\frac{${b}}{${a}}$, $${dec}$`,
        `$${a}$, $${b}$, $\\frac{${b}}{${a}}$, $${dec}$`,
        `$${b}$, $${a}$, $\\frac{${a}}{${b}}$, $${Number((dec * 10).toFixed(3))}$`,
        `$${a}$, $${b}$, $\\frac{${a}}{${b}}$, $${Number((dec / 10).toFixed(4))}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${a} : ${b}$에서 기준량(㉠)은 $${b}$, 비교하는 양(㉡)은 $${a}$이고, 비율은 분수로 $\\frac{${a}}{${b}}$, 소수로 $${dec}$이다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 2 - 번호 3, 4 (3단계)
  T.push({
    id: 'w61103',
    name: '물감을 섞었을 때 기준량과 비교하는 양, 비율 구하기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const mixes = [
        ['흰색', '검은색', '회색'],
        ['흰색', '초록색', '연두색'],
        ['흰색', '빨간색', '분홍색'],
        ['흰색', '파란색', '하늘색'],
        ['빨간색', '노란색', '주황색'],
        ['파란색', '노란색', '초록색'],
        ['빨간색', '파란색', '보라색']
      ];
      const [c1, c2, c3] = R.pick(mixes);
      const v1 = R.int(10, 50) * 10;
      let v2 = R.int(1, 15) * 10;
      while (v2 >= v1) v2 = R.int(1, 9) * 10;

      const question = `${c1} 물감 $${v1}\\text{ mL}$에 ${c2} 물감 $${v2}\\text{ mL}$를 섞어서 ${c3}을 만들었습니다. ${c3}에서 ${c1} 물감 양에 대한 ${c2} 물감 양의 비율을 알아보려고 합니다. ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.\n(1) 기준량은 ㉠이고, 비교하는 양은 ㉡입니다.\n(2) ${c3}에서 ${c1} 물감 양에 대한 ${c2} 물감 양의 비율은 $\\frac{\\text{㉢}}{${v1}}$입니다.`;
      const correct = `$${v1}\\text{ mL}$, $${v2}\\text{ mL}$, $${v2}$`;
      const wrongs = [
        `$${v2}\\text{ mL}$, $${v1}\\text{ mL}$, $${v2}$`,
        `$${v1}\\text{ mL}$, $${v2}\\text{ mL}$, $${v1}$`,
        `$${v2}\\text{ mL}$, $${v1}\\text{ mL}$, $${v1}$`,
        `$${v1 + v2}\\text{ mL}$, $${v2}\\text{ mL}$, $${v2}$`,
        `$${v1}\\text{ mL}$, $${v1 + v2}\\text{ mL}$, $${v1 + v2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${c1} 물감 양에 대한 ${c2} 물감 양의 비율이므로 기준량(㉠)은 $${v1}\\text{ mL}$, 비교하는 양(㉡)은 $${v2}\\text{ mL}$이고, 비율은 $\\frac{${v2}}{${v1}}$이므로 ㉢은 $${v2}$이다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 3 - 번호 5, 6 (4단계)
  T.push({
    id: 'w61104',
    name: '두 비의 비율을 비교하여 더 높거나 낮은 것 찾기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const pairs = [
        [20, 25], [25, 40], [20, 50], [40, 50], [25, 50], [50, 80], [75, 80], [20, 40], [10, 25], [16, 20]
      ];
      const [b1, b2] = R.pick(pairs);
      let a1 = R.int(3, b1 - 2);
      let a2 = R.int(3, b2 - 2);
      while (a1 * b2 === a2 * b1) {
        a2 = R.int(3, b2 - 2);
      }
      const askHigher = R.int(0, 1) === 0;
      const r1 = a1 / b1;
      const r2 = a2 / b2;
      const isFirstAns = askHigher ? r1 > r2 : r1 < r2;

      const s1 = `$${a1} : ${b1}$`;
      const s2 = `$${a2} : ${b2}$`;
      const correct = isFirstAns ? s1 : s2;

      const others = [];
      for (const d of [20, 25, 40, 50, 80, 100]) {
        for (let k = 1; k < d; k++) {
          const val = k / d;
          if (askHigher ? val < Math.max(r1, r2) : val > Math.min(r1, r2)) {
            const str = `$${k} : ${d}$`;
            if (str !== s1 && str !== s2) others.push(str);
          }
        }
      }
      const pickedOthers = R.sample(others, 3);
      const wrongs = [isFirstAns ? s2 : s1, ...pickedOthers];

      const question = `다음 비 중에서 비율이 가장 ${askHigher ? '높은' : '낮은'} 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, wrongs);
      const ansA = isFirstAns ? a1 : a2;
      const ansB = isFirstAns ? b1 : b2;
      const solution = `각 비의 비율을 소수로 나타내어 비교하면 $${ansA} : ${ansB}$의 비율이 $${Number((ansA / ansB).toFixed(4))}$${H.josa(String(Number((ansA / ansB).toFixed(4))), '으로')} 가장 ${askHigher ? '높다' : '낮다'}.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 4 - 번호 7 (4단계)
  T.push({
    id: 'w61105',
    name: '야구 선수들의 타율 비교하기',
    pages: [7],
    level: 4,
    gen(R) {
      const names = R.sample(NAMES_B, 5);
      const dens = [10, 15, 20, 25, 30, 40, 50];
      const [b1, b2] = R.sample(dens, 2);
      let a1 = R.int(Math.floor(b1 * 0.3), Math.floor(b1 * 0.85));
      let a2 = R.int(Math.floor(b2 * 0.3), Math.floor(b2 * 0.85));
      while (a1 * b2 === a2 * b1) {
        a2 = R.int(Math.floor(b2 * 0.3), Math.floor(b2 * 0.85));
      }
      const r1 = a1 / b1;
      const r2 = a2 / b2;
      const winner = r1 > r2 ? names[0] : names[1];
      const loser = r1 > r2 ? names[1] : names[0];

      const figure = {
        tool: 'drawSceneGeoE160H',
        input: {
          mode: 'kidsTalk',
          kids: [
            { name: names[0], role: 'boy', text: `${b1}타수 중 안타 ${a1}개` },
            { name: names[1], role: 'boy', text: `${b2}타수 중 안타 ${a2}개` }
          ]
        }
      };

      const question = `${names[0]}${H.josa(names[0], '과와')} ${names[1]}${H.josa(names[1], '은는')} 야구 선수입니다. ${names[0]}${H.josa(names[0], '은는')} $${b1}$타수 중 안타를 $${a1}$개 쳤고, ${names[1]}${H.josa(names[1], '은는')} $${b2}$타수 중 안타를 $${a2}$개 쳤습니다. 두 선수 중 타율이 더 높은 선수를 고르세요.`;
      const wrongs = [loser, names[2], names[3], names[4]];
      const { choices, answer } = H.choices(R, winner, wrongs);
      const solution = `${names[0]}의 타율은 $\\frac{${a1}}{${b1}}$이고, ${names[1]}의 타율은 $\\frac{${a2}}{${b2}}$이므로 ${winner}의 타율이 더 높다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 5 - 번호 8, 9, 10 (3단계)
  T.push({
    id: 'w61106',
    name: '분모가 100인 분수를 이용하여 비율을 백분율로 나타내기',
    pages: [8, 9, 10],
    level: 3,
    gen(R) {
      const isFrac = R.int(0, 1) === 0;
      if (isFrac) {
        const b = R.pick([4, 5, 10, 20, 25, 50]);
        const a = R.int(1, b - 1);
        const pct = a * (100 / b);
        const figure = {
          tool: 'drawPercentDiagE212H',
          input: {
            mode: 'methodBox',
            lines: [`F(${a},${b}) = F([□],100) ⇨ [□] %`],
            boxed: true
          }
        };
        const question = `비율을 백분율로 나타내려고 합니다. 두 □ 안에 공통으로 들어갈 알맞은 수를 쓰세요.`;
        const answer = pct;
        const solution = `$\\frac{${a}}{${b}} = \\frac{${pct}}{100}$이므로 백분율로 나타내면 $${pct}\\%$이다.`;
        return { question, figure, answer, solution };
      } else {
        const pct = R.int(11, 149);
        const dec = (pct / 100).toFixed(2);
        const figure = {
          tool: 'drawPercentDiagE212H',
          input: {
            mode: 'methodBox',
            lines: [`${dec} = F([□],100) ⇨ [□] %`],
            boxed: true
          }
        };
        const question = `비율을 백분율로 나타내려고 합니다. 두 □ 안에 공통으로 들어갈 알맞은 수를 쓰세요.`;
        const answer = pct;
        const solution = `$${dec} = \\frac{${pct}}{100}$이므로 백분율로 나타내면 $${pct}\\%$이다.`;
        return { question, figure, answer, solution };
      }
    }
  });

  // 묶음 5 - 번호 11 (3단계)
  T.push({
    id: 'w61107',
    name: '분수나 소수 비율을 백분율로 나타내기',
    pages: [11],
    level: 3,
    gen(R) {
      const isFrac = R.int(0, 1) === 0;
      if (isFrac) {
        const b = R.pick([4, 5, 10, 20, 25, 50]);
        const a = R.int(1, b - 1);
        const pct = a * (100 / b);
        const question = `비율 $\\frac{${a}}{${b}}$를 백분율로 나타내면 몇 $\\%$인지 구하세요.`;
        const answer = pct;
        const solution = `$\\frac{${a}}{${b}} \\times 100 = ${pct}$이므로 $${pct}\\%$이다.`;
        return { question, answer, solution };
      } else {
        let pct = R.int(5, 195);
        while (pct % 10 === 0) pct = R.int(5, 195);
        const dec = (pct / 100).toFixed(2);
        const question = `비율 $${dec}$${H.josa(dec, '을를')} 백분율로 나타내면 몇 $\\%$인지 구하세요.`;
        const answer = pct;
        const solution = `$${dec} \\times 100 = ${pct}$이므로 $${pct}\\%$이다.`;
        return { question, answer, solution };
      }
    }
  });

  // 묶음 6 - 번호 12, 13 (3단계)
  T.push({
    id: 'w61108',
    name: '모눈에서 전체에 대한 색칠한 부분의 비율을 백분율로 구하기',
    pages: [12, 13],
    level: 3,
    gen(R) {
      const dims = [
        [2, 5], [4, 5], [5, 4], [5, 5], [4, 10], [5, 10]
      ];
      const [rows, cols] = R.pick(dims);
      const total = rows * cols;
      const shaded = R.int(2, total - 2);
      const color = R.pick(COLORS);
      const pct = shaded * (100 / total);

      const figure = {
        tool: 'drawRatioGeoE206H',
        input: {
          mode: 'grid',
          rows,
          cols,
          shaded,
          color
        }
      };

      const question = `전체에 대한 색칠한 부분의 비율은 몇 $\\%$인지 구하세요.`;
      const answer = pct;
      const solution = `전체 $${total}$칸 중에서 색칠한 부분은 $${shaded}$칸이므로 비율은 $\\frac{${shaded}}{${total}}$이고, 백분율로 나타내면 $${pct}\\%$이다.`;
      return { question, figure, answer, solution };
    }
  });

  // 묶음 7, 24 - 번호 14, 15, 47, 48 (3단계)
  T.push({
    id: 'w61109',
    name: '분수, 소수, 백분율의 관계 표 완성하기',
    pages: [14, 15, 47, 48],
    level: 3,
    gen(R) {
      const p1 = R.int(11, 99);
      let p2 = R.int(11, 149);
      while (p2 === p1 || p2 === 100) p2 = R.int(11, 149);

      const d1 = (p1 / 100).toFixed(2);
      const d2 = (p2 / 100).toFixed(2);
      const useIrreducible = R.int(0, 1) === 0;
      const g2 = useIrreducible ? H.gcd(p2, 100) : 1;
      const f2Tex = `\\frac{${p2 / g2}}{${100 / g2}}`;

      const figure = {
        tool: 'drawPercentBoxE209H',
        input: {
          mode: 'box',
          title: '분수 · 소수 · 백분율',
          lines: [
            `• 분수: F(${p1},100)  |  소수: [㉠]  |  백분율: [㉡]`,
            `• 분수: [㉢]  |  소수: [㉣]  |  백분율: ${p2}%`
          ]
        }
      };

      const condText = useIrreducible ? ' (단, 분수는 기약분수로 나타냅니다.)' : '';
      const question = `분수, 소수, 백분율의 관계를 나타낸 것입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 것을 차례로 짝 지은 것을 고르세요.${condText}`;
      const correct = `$${d1}$, $${p1}\\%$, $${f2Tex}$, $${d2}$`;
      const wrongs = [
        `$${d1}$, $${p1}\\%$, $\\frac{${100 / g2}}{${p2 / g2}}$, $${d2}$`,
        `$${(p1 / 10).toFixed(1)}$, $${p1}\\%$, $${f2Tex}$, $${d2}$`,
        `$${d1}$, $${p1 * 10}\\%$, $${f2Tex}$, $${d2}$`,
        `$${d2}$, $${p2}\\%$, $${f2Tex}$, $${d1}$`,
        `$${d1}$, $${p1}\\%$, $${f2Tex}$, $${(p2 / 10).toFixed(1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$\\frac{${p1}}{100}$은 소수로 $${d1}$, 백분율로 $${p1}\\%$이고, $${p2}\\%$는 분수로 $${f2Tex}$, 소수로 $${d2}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 8 - 번호 16, 17, 18, 19 (3단계)
  T.push({
    id: 'w61110',
    name: '백분율과 비율이 같은 분수 찾기',
    pages: [16, 17, 18, 19],
    level: 3,
    gen(R) {
      const dens = [10, 20, 25, 50, 100];
      const b = R.pick(dens);
      let a = R.int(3, Math.floor(b * 1.9));
      while (a === b || H.gcd(a, b) !== 1) {
        a = R.int(3, Math.floor(b * 1.9));
      }
      const pct = a * (100 / b);
      const correct = `$\\frac{${a}}{${b}}$`;

      const wrongs = [];
      for (const d of dens) {
        for (let k = 1; k < d * 2; k++) {
          if (H.gcd(k, d) === 1 && k * (100 / d) !== pct) {
            wrongs.push(`$\\frac{${k}}{${d}}$`);
          }
        }
      }
      const pickedWrongs = R.sample(wrongs, 5);
      const question = `$${pct}\\%$와 비율이 같은 분수를 고르세요.`;
      const { choices, answer } = H.choices(R, correct, pickedWrongs);
      const solution = `$${pct}\\% = \\frac{${pct}}{100} = \\frac{${a}}{${b}}$이다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 9, 21 - 번호 20, 43 (3단계, 4단계 -> 각각 분리!)
  // 번호 20은 3단계, 번호 43은 4단계이므로 지시문("단계가 다른 문항은 생성기를 따로 만든다")에 따라 분리
  T.push({
    id: 'w61111',
    name: '분수, 소수, 백분율의 크기 비교하여 차례로 나열하기 (3단계)',
    pages: [20],
    level: 3,
    gen(R) {
      const base = R.int(15, 85);
      const vals = [base - 1, base, base + 1];
      const perm = R.shuffle([0, 1, 2]);
      const pA = vals[perm[0]];
      const pB = vals[perm[1]];
      const pC = vals[perm[2]];

      const strA = `가. F(${pA},100)`;
      const strB = `나. ${(pB / 100).toFixed(2)}`;
      const strC = `다. ${pC}%`;

      const figure = {
        tool: 'drawPercentBoxE209H',
        input: {
          mode: 'box',
          lines: [`${strA}      ${strB}      ${strC}`],
          align: 'center'
        }
      };

      const items = [
        { label: '가', val: pA },
        { label: '나', val: pB },
        { label: '다', val: pC }
      ].sort((x, y) => y.val - x.val);

      const correct = items.map(x => x.label).join(', ');
      const allPerms = [
        '가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'
      ].filter(x => x !== correct);

      const question = `비율이 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, allPerms);
      const solution = `백분율로 나타내면 가: $${pA}\\%$, 나: $${pB}\\%$, 다: $${pC}\\%$이므로 비율이 큰 것부터 차례로 나열하면 ${correct}이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 9 - 번호 21 (3단계)
  T.push({
    id: 'w61112',
    name: '분수, 소수, 백분율 중 비율이 가장 큰 것 찾기',
    pages: [21],
    level: 3,
    gen(R) {
      const pcts = R.sample([15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80, 85, 90], 5);
      const maxPct = Math.max(...pcts);
      const types = R.shuffle(['dec', 'pct', 'frac10', 'frac20', 'frac100']);

      const formatVal = (p, t) => {
        if (t === 'dec') return `$${Number((p / 100).toFixed(2))}$`;
        if (t === 'pct') return `$${p}\\%$`;
        const g = H.gcd(p, 100);
        return `$\\frac{${p / g}}{${100 / g}}$`;
      };

      let correct = '';
      const wrongs = [];
      for (let i = 0; i < 5; i++) {
        const s = formatVal(pcts[i], types[i]);
        if (pcts[i] === maxPct) correct = s;
        else wrongs.push(s);
      }

      const question = `다음 중에서 비율이 가장 큰 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `모두 백분율로 나타내어 비교하면 ${correct}${H.josa(correct, '이가')} $${maxPct}\\%$로 가장 크다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 10 - 번호 22, 23 (4단계)
  T.push({
    id: 'w61113',
    name: '공원 넓이에 대한 시설 넓이의 백분율과 모눈 칸 수 구하기',
    pages: [22, 23],
    level: 4,
    gen(R) {
      const place = R.pick(['화단', '공연장', '분수대', '놀이터', '잔디밭', '연못']);
      const mult = R.int(2, 9);
      const totalArea = mult * 100;
      const pct = R.int(5, 45);
      const partArea = mult * pct;

      const figure = {
        tool: 'drawRatioGeoE206H',
        input: {
          mode: 'grid',
          rows: 10,
          cols: 10,
          shaded: 0
        }
      };

      const question = `넓이가 $${totalArea}\\text{ m}^2$인 공원에 넓이가 $${partArea}\\text{ m}^2$인 ${place}${H.josa(place, '을를')} 만들려고 합니다. 공원 전체를 똑같이 $100$칸으로 나눈 모눈종이에 나타낼 때, (1) 공원 넓이에 대한 ${place} 넓이의 비율($\\%$)과 (2) 색칠해야 하는 칸 수를 차례로 짝 지은 것을 고르세요.`;
      const correct = `$${pct}\\%$, $${pct}$칸`;
      const wrongs = [
        `$${pct}\\%$, $${partArea}$칸`,
        `$${partArea}\\%$, $${pct}$칸`,
        `$${partArea}\\%$, $${partArea}$칸`,
        `$${pct * 2}\\%$, $${pct * 2}$칸`,
        `$${pct + 5}\\%$, $${pct + 5}$칸`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `공원 넓이에 대한 ${place} 넓이의 비율은 $\\frac{${partArea}}{${totalArea}} \\times 100 = ${pct}(\\%)$이고, 전체가 $100$칸이므로 $${pct}$칸만큼 색칠해야 한다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 11 - 번호 24, 25 (4단계)
  T.push({
    id: 'w61114',
    name: '백분율로 나타내는 방법의 옳고 그름과 이유 찾기',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const name = R.pick(ALL_NAMES);
      const role = NAMES_B.includes(name) ? 'boy' : 'girl';
      const pairs = [
        [1, 2, '0.5', 5],
        [1, 5, '0.2', 2],
        [2, 5, '0.4', 4],
        [3, 5, '0.6', 6],
        [4, 5, '0.8', 8],
        [3, 10, '0.3', 3],
        [7, 10, '0.7', 7],
        [9, 10, '0.9', 9]
      ];
      const [a, b, dec, wrongPct] = R.pick(pairs);
      const mode = R.int(0, 1);
      const text = mode === 0
        ? `비율 ${a}/${b}를 백분율로 나타내려면 ${a}/${b}에 10을 곱해서 나온 ${wrongPct}에 기호 %를 붙이면 돼.`
        : `비율 ${a}/${b}를 소수로 나타내면 ${dec}이예요. 이것을 백분율로 나타내면 ${wrongPct}%예요.`;

      const figure = {
        tool: 'drawSceneGeoE160H',
        input: {
          mode: 'kidsTalk',
          kids: [{ name, role, text }]
        }
      };

      const question = `${name}${H.josa(name, '이가')} 백분율에 대해 이야기한 것이 맞는지 틀린지 판단하고, 그 이유를 설명하려고 합니다. ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.\n[답] ㉠\n[이유] 백분율로 나타내려면 비율에 ㉡을 곱해서 나온 값에 기호 ㉢을 붙이면 됩니다.`;
      const correct = `틀립니다, $100$, $\\%$`;
      const wrongs = [
        `맞습니다, $100$, $\\%$`,
        `틀립니다, $10$, $\\%$`,
        `맞습니다, $10$, $\\%$`,
        `틀립니다, $1000$, $\\%$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `백분율로 나타내려면 비율에 $100$을 곱해서 나온 값에 기호 $\\%$를 붙여야 하므로 ${name}의 이야기는 틀렸다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 12 - 번호 26, 27 (4단계)
  T.push({
    id: 'w61115',
    name: '소금물 양에 대한 소금 양의 비율을 백분율로 구하기',
    pages: [26, 27],
    level: 4,
    gen(R) {
      const name = R.pick(ALL_NAMES);
      const mult = R.int(2, 8);
      const waterTotal = mult * 100;
      const pct = R.int(5, 35);
      const salt = mult * pct;

      const question = `${name}${H.josa(name, '은는')} 소금 $${salt}\\text{ g}$을 녹여 소금물 $${waterTotal}\\text{ g}$을 만들었습니다. ${name}${H.josa(name, '이가')} 만든 소금물에서 소금물 양에 대한 소금 양의 비율은 몇 $\\%$인지 구하세요.`;
      const answer = pct;
      const solution = `소금물 양에 대한 소금 양의 비율은 $\\frac{${salt}}{${waterTotal}} \\times 100 = ${pct}(\\%)$이다.`;
      return { question, answer, solution };
    }
  });

  // 묶음 13 - 번호 28, 29 (3단계)
  T.push({
    id: 'w61116',
    name: '두 친구의 성공률을 각각 소수로 구하기',
    pages: [28, 29],
    level: 3,
    gen(R) {
      const [n1, n2] = R.sample(ALL_NAMES, 2);
      const games = [
        ['농구공 던져 넣기', '공을', '넣었어'],
        ['투호 놀이', '화살을', '넣었어'],
        ['축구 승부차기', '공을', '넣었어'],
        ['고리 던지기', '고리를', '걸었어']
      ];
      const [game, obj, verb] = R.pick(games);
      const dens = [10, 20, 25, 50];
      const b1 = R.pick(dens);
      const b2 = R.pick(dens);
      const a1 = R.int(2, b1 - 2);
      let a2 = R.int(2, b2 - 2);
      while (a1 / b1 === a2 / b2) a2 = R.int(2, b2 - 2);

      const d1 = Number((a1 / b1).toFixed(2));
      const d2 = Number((a2 / b2).toFixed(2));

      const figure = {
        tool: 'drawRoundBoxE179H',
        input: {
          mode: 'speakersBox',
          items: [
            { name: n1, text: `난 ${obj} ${b1}번 던져 ${a1}번을 ${verb}.` },
            { name: n2, text: `난 ${obj} ${b2}번 던져 ${a2}번을 ${verb}.` }
          ]
        }
      };

      const question = `${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '은는')} ${game}를 했습니다. ${n1}(㉠)와 ${n2}(㉡)의 성공률을 각각 소수로 바르게 구한 것을 고르세요.`;
      const correct = `㉠ $${d1}$, ㉡ $${d2}$`;
      const wrongs = [
        `㉠ $${d2}$, ㉡ $${d1}$`,
        `㉠ $${Number((d1 + 0.1).toFixed(2))}$, ㉡ $${d2}$`,
        `㉠ $${d1}$, ㉡ $${Number((d2 + 0.1).toFixed(2))}$`,
        `㉠ $${Number((a1 / 100).toFixed(2))}$, ㉡ $${Number((a2 / 100).toFixed(2))}$`,
        `㉠ $${Number((d1 - 0.05).toFixed(2))}$, ㉡ $${Number((d2 + 0.05).toFixed(2))}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${n1}의 성공률은 $\\frac{${a1}}{${b1}} = ${d1}$이고, ${n2}의 성공률은 $\\frac{${a2}}{${b2}} = ${d2}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 14 - 번호 30 (4단계)
  T.push({
    id: 'w61117',
    name: '두 사람의 성공률을 백분율로 구하고 비교하기',
    pages: [30],
    level: 4,
    gen(R) {
      const [n1, n2] = R.sample(ALL_NAMES, 2);
      const dens = [10, 20, 25, 50];
      const [b1, b2] = R.sample(dens, 2);
      const a1 = R.int(3, b1 - 2);
      let a2 = R.int(3, b2 - 2);
      while (a1 * b2 === a2 * b1) a2 = R.int(3, b2 - 2);

      const p1 = a1 * (100 / b1);
      const p2 = a2 * (100 / b2);
      const winner = p1 > p2 ? n1 : n2;
      const loser = p1 > p2 ? n2 : n1;

      const question = `농구공 던져 넣기를 했습니다. ${n1}${H.josa(n1, '은는')} $${b1}$번을 던져 $${a1}$번을 넣었고, ${n2}${H.josa(n2, '은는')} $${b2}$번을 던져 $${a2}$번을 넣었습니다. ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.\n• ${n1}: ㉠ $\\%$, ${n2}: ㉡ $\\%$\n• 성공률이 더 높은 사람: ㉢`;
      const correct = `$${p1}$, $${p2}$, ${winner}`;
      const wrongs = [
        `$${p1}$, $${p2}$, ${loser}`,
        `$${p2}$, $${p1}$, ${winner}`,
        `$${p2}$, $${p1}$, ${loser}`,
        `$${a1}$, $${a2}$, ${winner}`,
        `$${a1}$, $${a2}$, ${loser}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${n1}의 성공률은 $\\frac{${a1}}{${b1}} \\times 100 = ${p1}(\\%)$이고, ${n2}의 성공률은 $\\frac{${a2}}{${b2}} \\times 100 = ${p2}(\\%)$이므로 성공률이 더 높은 사람은 ${winner}이다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 15 - 번호 31, 32 (3단계)
  T.push({
    id: 'w61118',
    name: '두 수를 뺄셈과 나눗셈으로 비교하기 (그림)',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const [k1, k2] = R.sample(ITEMS_206, 2);
      const c1 = R.int(2, 5);
      const mult = R.int(2, 4);
      const c2 = c1 * mult;
      const diff = c2 - c1;

      const figure = {
        tool: 'drawRatioItemsE206H',
        input: {
          mode: 'twoRows',
          top: { kind: k1, count: c1 },
          bottom: { kind: k2, count: c2 }
        }
      };

      const question = `${k1}의 수와 ${k2}의 수를 비교하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) ${k2}${H.josa(k2, '은는')} ${k1}보다 ㉠개 더 많습니다.\n(2) ${k2}의 수는 ${k1}의 수의 ㉡배입니다.`;
      const correct = `$${diff}$, $${mult}$`;
      const wrongs = [
        `$${mult}$, $${diff}$`,
        `$${c2}$, $${mult}$`,
        `$${diff}$, $${c1}$`,
        `$${c1 + c2}$, $${mult}$`,
        `$${diff}$, $${mult + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${c2} - ${c1} = ${diff}$이므로 ${k2}${H.josa(k2, '은는')} ${k1}보다 $${diff}$개 더 많고, $${c2} \\div ${c1} = ${mult}$이므로 ${k2}의 수는 ${k1}의 수의 $${mult}$배이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 16 - 번호 33, 34 (3단계)
  T.push({
    id: 'w61119',
    name: '그림을 보고 두 수의 비를 쓰고 읽기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const [k1, k2] = R.sample(ITEMS_206, 2);
      const c1 = R.int(3, 9);
      let c2 = R.int(3, 9);
      while (c2 === c1) c2 = R.int(3, 9);

      const figure = {
        tool: 'drawRatioItemsE206H',
        input: {
          mode: 'oneBox',
          left: { kind: k1, count: c1 },
          right: { kind: k2, count: c2 }
        }
      };

      const question = `${k1} 수와 ${k2} 수를 비교하려고 합니다. 그림을 보고 ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.\n${k1} 수와 ${k2} 수의 비\n→ [쓰기] ㉠ : ㉡   [읽기] ㉠ ㉢ ㉡`;
      const correct = `$${c1}$, $${c2}$, 대`;
      const wrongs = [
        `$${c2}$, $${c1}$, 대`,
        `$${c1}$, $${c2}$, 의`,
        `$${c2}$, $${c1}$, 의`,
        `$${c1}$, $${c1 + c2}$, 대`,
        `$${c2}$, $${c1 + c2}$, 대`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${k1} 수는 $${c1}$개, ${k2} 수는 $${c2}$개이므로 비로 쓰면 $${c1} : ${c2}$이고, 읽을 때는 $${c1}$ 대 $${c2}$라고 읽는다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 17 - 번호 35, 36 (3단계)
  T.push({
    id: 'w61120',
    name: '두 양의 비에서 비율을 분수와 소수로 나타내기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const recipes = [
        ['미역 냉국', '식초', '물'],
        ['레몬 에이드', '레몬즙', '탄산수'],
        ['과일 주스', '과일청', '물'],
        ['초코 우유', '초코 시럽', '우유'],
        ['매실차', '매실청', '물']
      ];
      const [food, itemA, itemB] = R.pick(recipes);
      const dens = [4, 5, 8, 10, 20, 25, 40, 50];
      const b = R.pick(dens);
      let a = R.int(1, Math.min(b - 1, 15));
      while (H.gcd(a, b) !== 1) a = R.int(1, Math.min(b - 1, 15));
      const dec = Number((a / b).toFixed(4));

      const question = `${food}${H.josa(food, '을를')} 만들기 위해서 ${itemA}${H.josa(itemA, '과와')} ${itemB}${H.josa(itemB, '을를')} $${a} : ${b}$${H.josa(String(b), '으로')} 섞었습니다. ${itemA}${H.josa(itemA, '과와')} ${itemB}의 양의 비율을 분수와 소수로 바르게 나타낸 것을 고르세요.`;
      const correct = `분수: $\\frac{${a}}{${b}}$, 소수: $${dec}$`;
      const wrongs = [
        `분수: $\\frac{${b}}{${a}}$, 소수: $${dec}$`,
        `분수: $\\frac{${a}}{${b}}$, 소수: $${Number((dec * 10).toFixed(3))}$`,
        `분수: $\\frac{${a}}{${a + b}}$, 소수: $${dec}$`,
        `분수: $\\frac{${a}}{${b}}$, 소수: $${Number((a / 100).toFixed(3))}$`,
        `분수: $\\frac{${b}}{${a + b}}$, 소수: $${Number((1 - dec).toFixed(4))}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${a} : ${b}$의 비율을 분수로 나타내면 $\\frac{${a}}{${b}}$이고, 소수로 나타내면 $${a} \\div ${b} = ${dec}$이다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 18 - 번호 37, 38 (2단계)
  T.push({
    id: 'w61121',
    name: '문장을 읽고 두 수의 비 구하기',
    pages: [37, 38],
    level: 2,
    gen(R) {
      const contexts = [
        ['과일 바구니', '사과', '귤', '개'],
        ['필통', '연필', '색연필', '자루'],
        ['상자', '야구공', '축구공', '개'],
        ['꽂이', '동화책', '위인전', '권'],
        ['접시', '딸기', '토마토', '개']
      ];
      const [place, k1, k2, unit] = R.pick(contexts);
      const c1 = R.int(4, 29);
      let c2 = R.int(4, 29);
      while (c2 === c1) c2 = R.int(4, 29);

      const askFirstBase = R.int(0, 1) === 0;
      const baseK = askFirstBase ? k1 : k2;
      const compK = askFirstBase ? k2 : k1;
      const baseC = askFirstBase ? c1 : c2;
      const compC = askFirstBase ? c2 : c1;

      const question = `${place} 안에 ${k1}${H.josa(k1, '이가')} $${c1}$${unit}, ${k2}${H.josa(k2, '이가')} $${c2}$${unit} 들어 있습니다. ${baseK} 수에 대한 ${compK} 수의 비를 고르세요.`;
      const correct = `$${compC} : ${baseC}$`;
      const wrongs = [
        `$${baseC} : ${compC}$`,
        `$${compC} : ${c1 + c2}$`,
        `$${baseC} : ${c1 + c2}$`,
        `$${c1 + c2} : ${baseC}$`,
        `$${c1 + c2} : ${compC}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${baseK} 수에 대한 ${compK} 수의 비이므로 기준량은 $${baseC}$, 비교하는 양은 $${compC}$이다. 따라서 비는 $${compC} : ${baseC}$이다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 19 - 번호 39, 40 (3단계)
  T.push({
    id: 'w61122',
    name: '비율이 다른 하나 찾기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const dens = [4, 5, 10, 20, 25];
      const b = R.pick(dens);
      let a = R.int(1, b - 1);
      while (H.gcd(a, b) !== 1) a = R.int(1, b - 1);

      const mult = b < 20 ? R.pick([2, 3, 4, 5]) : 2;
      const dec = Number((a / b).toFixed(3));

      const sameList = [
        `$\\frac{${a}}{${b}}$`,
        `$${a * mult} : ${b * mult}$`,
        `$${dec}$`,
        `$\\frac{${a * mult}}{${b * mult}}$`,
        `$${a}$ 대 $${b}$`,
        `$${a * mult}$ 대 $${b * mult}$`
      ];

      const wrongType = R.int(0, 1);
      const correct = wrongType === 0
        ? `$${b * mult}$ 대 $${a * mult}$`
        : `$${Number((dec * 2).toFixed(3))}$`;

      const pickedSames = R.sample(sameList, 4);
      const question = `다음 중에서 비율이 다른 하나를 고르세요.`;
      const { choices, answer } = H.choices(R, correct, pickedSames);
      const solution = `나머지는 모두 비율이 $${dec}$이지만, ${correct}만 비율이 다르다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 20 - 번호 41, 42 (3단계)
  T.push({
    id: 'w61123',
    name: '그림과 식을 보고 뺄셈과 나눗셈으로 비교하기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const [k1, k2] = R.sample(ITEMS_206, 2);
      const c2 = R.int(2, 4);
      const mult = R.int(2, 5);
      const c1 = c2 * mult;
      const diff = c1 - c2;

      const figure = {
        tool: 'drawRatioItemsE206H',
        input: {
          mode: 'oneBox',
          left: { kind: k1, count: c1 },
          right: { kind: k2, count: c2 }
        }
      };

      const question = `${k1} 수와 ${k2} 수를 뺄셈과 나눗셈으로 비교하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• $${c1} - ${c2} =$ ㉠이므로 ${k1}${H.josa(k1, '이가')} ${k2}보다 ㉠개 더 많습니다.\n• $${c1} \\div ${c2} =$ ㉡이므로 ${k1} 수는 ${k2} 수의 ㉡배입니다.`;
      const correct = `$${diff}$, $${mult}$`;
      const wrongs = [
        `$${mult}$, $${diff}$`,
        `$${c1}$, $${mult}$`,
        `$${diff}$, $${c2}$`,
        `$${c1 + c2}$, $${mult}$`,
        `$${diff}$, $${mult + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${c1} - ${c2} = ${diff}$이므로 ㉠은 $${diff}$이고, $${c1} \\div ${c2} = ${mult}$이므로 ㉡은 $${mult}$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 21 - 번호 43 (4단계)
  T.push({
    id: 'w61124',
    name: '분수, 소수, 백분율의 크기 비교하여 차례로 나열하기 (4단계)',
    pages: [43],
    level: 4,
    gen(R) {
      const base = R.int(15, 85);
      const vals = [base - 2, base, base + 2];
      const perm = R.shuffle([0, 1, 2]);
      const pA = vals[perm[0]];
      const pB = vals[perm[1]];
      const pC = vals[perm[2]];

      const gA = H.gcd(pA, 100);
      const strA = `가. F(${pA / gA},${100 / gA})`;
      const strB = `나. ${(pB / 100).toFixed(2)}`;
      const strC = `다. ${pC}%`;

      const figure = {
        tool: 'drawPercentBoxE209H',
        input: {
          mode: 'box',
          lines: [`${strA}      ${strB}      ${strC}`],
          align: 'center'
        }
      };

      const items = [
        { label: '가', val: pA },
        { label: '나', val: pB },
        { label: '다', val: pC }
      ].sort((x, y) => y.val - x.val);

      const correct = items.map(x => x.label).join(', ');
      const allPerms = [
        '가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'
      ].filter(x => x !== correct);

      const question = `비율이 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, allPerms);
      const solution = `백분율로 나타내면 가: $${pA}\\%$, 나: $${pB}\\%$, 다: $${pC}\\%$이므로 비율이 큰 것부터 차례로 나열하면 ${correct}이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 22 - 번호 44 (3단계)
  T.push({
    id: 'w61125',
    name: '소수와 백분율의 크기 비교하기',
    pages: [44],
    level: 3,
    gen(R) {
      const p1 = R.int(12, 95);
      let p2 = p1 + R.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
      if (p2 < 10) p2 = p1 + 3;
      const dec1 = (p1 / 100).toFixed(2);

      const figure = {
        tool: 'drawPercentBoxE209H',
        input: {
          mode: 'compare',
          left: dec1,
          right: `${p2}%`
        }
      };

      const op = p1 > p2 ? '>' : '<';
      const wrongOp = p1 > p2 ? '<' : '>';
      const correct = `$${dec1} ${op} ${p2}\\%$`;
      const wrongs = [
        `$${dec1} ${wrongOp} ${p2}\\%$`,
        `$${dec1} = ${p2}\\%$`,
        `$${dec1} ${wrongOp} ${(p2 / 100).toFixed(2)}$`,
        `$${p1}\\% = ${p2}\\%$`
      ];

      const question = `두 비율의 크기를 바르게 비교한 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${dec1}$을 백분율로 나타내면 $${p1}\\%$이므로 $${dec1} ${op} ${p2}\\%$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 23 - 번호 45, 46 (4단계)
  T.push({
    id: 'w61126',
    name: '예금에 대한 이자율(백분율) 구하기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const name = R.pick(ALL_NAMES);
      const person = R.pick(['어머니', '아버지', '삼촌', '이모', '할머니']);
      const principal = R.int(2, 9) * 100;
      const rate = R.int(2, 8);
      const interest = (principal / 100) * rate;

      const question = `${name}이 ${person}는 은행에 $${principal}$만 원을 예금하여 한 달 후에 이자로 $${interest}$만 원을 받았습니다. 이 은행의 월 이자율은 몇 $\\%$인지 구하세요.`;
      const answer = rate;
      const solution = `예금한 금액에 대한 이자의 비율을 백분율로 나타내면 $\\frac{${interest}}{${principal}} \\times 100 = ${rate}(\\%)$이다.`;
      return { question, answer, solution };
    }
  });

  // 묶음 25 - 번호 49, 50 (4단계)
  T.push({
    id: 'w61127',
    name: '대회 참가자 수에 대한 해당 인원수의 비율을 백분율로 구하기',
    pages: [49, 50],
    level: 4,
    gen(R) {
      const events = [
        ['전국 사생 대회', '작품을 완성한'],
        ['수영 대회', '처음 수영 대회에 참여한'],
        ['마라톤 대회', '끝까지 완주한'],
        ['합창 대회', '본선에 진출한'],
        ['과학 발명 대회', '상을 받은']
      ];
      const [ev, desc] = R.pick(events);
      const mult = R.int(12, 65);
      const total = mult * 100;
      const pct = R.int(45, 92);
      const part = mult * pct;

      const question = `${ev}에 참가한 사람은 $${total}$명입니다. 그중에서 $${part}$명이 ${desc} 사람입니다. ${ev}에 참가한 사람 수에 대한 ${desc} 사람 수의 비율은 몇 $\\%$인지 구하세요.`;
      const answer = pct;
      const solution = `참가한 사람 수에 대한 ${desc} 사람 수의 비율은 $\\frac{${part}}{${total}} \\times 100 = ${pct}(\\%)$이다.`;
      return { question, answer, solution };
    }
  });

  // 묶음 26 - 번호 51, 52 (3단계)
  T.push({
    id: 'w61128',
    name: '선거에서 후보의 득표율을 백분율로 구하기',
    pages: [51, 52],
    level: 3,
    gen(R) {
      const mult = R.int(2, 8);
      const total = mult * 100;
      const pctB = R.int(32, 64);
      const votesB = mult * pctB;
      const invalid = mult * R.int(1, 3);
      const votesA = total - votesB - invalid;

      const figure = {
        tool: 'drawRoundTableE179H',
        input: {
          headers: ['후보', '가', '나', '무효표'],
          rows: [['득표 수(표)', votesA, votesB, invalid]],
          firstColShade: true,
          headerColor: R.pick(COLORS)
        }
      };

      const question = `회장 선거에서 $${total}$명이 투표에 참여했습니다. 나 후보의 득표율을 백분율로 나타내려고 할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$\\frac{\\text{㉠}}{${total}} \\times 100 = \\text{㉡}(\\%)$`;
      const correct = `$${votesB}$, $${pctB}$`;
      const wrongs = [
        `$${pctB}$, $${votesB}$`,
        `$${votesA}$, $${votesA / mult}$`,
        `$${votesB}$, $${votesA / mult}$`,
        `$${votesA}$, $${pctB}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `전체 $${total}$표 중에서 나 후보가 얻은 표(㉠)는 $${votesB}$표이므로 득표율(㉡)은 $\\frac{${votesB}}{${total}} \\times 100 = ${pctB}(\\%)$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 27, 28 - 번호 53, 54 (번호 53은 3단계, 번호 54는 2단계 -> 분리!)
  // 번호 53 (3단계)
  T.push({
    id: 'w61129',
    name: '두 수의 비가 다른 하나 찾기 (3단계)',
    pages: [53],
    level: 3,
    gen(R) {
      const a = R.int(2, 15);
      let b = R.int(2, 15);
      while (b === a) b = R.int(2, 15);

      const sames = [
        `$${a} : ${b}$`,
        `$${a}$ 대 $${b}$`,
        `$${a}$${H.josa(String(a), '의')} $${b}$에 대한 비`,
        `$${b}$에 대한 $${a}$${H.josa(String(a), '의')} 비`,
        `$${a}$${H.josa(String(a), '과와')} $${b}$${H.josa(String(b), '의')} 비`
      ];

      const wrongType = R.int(0, 1);
      const correct = wrongType === 0
        ? `$${b}$${H.josa(String(b), '의')} $${a}$에 대한 비`
        : `$${a}$에 대한 $${b}$${H.josa(String(b), '의')} 비`;

      const pickedSames = R.sample(sames, 4);
      const question = `다음 중에서 두 수의 비가 다른 하나를 고르세요.`;
      const { choices, answer } = H.choices(R, correct, pickedSames);
      const solution = `나머지는 모두 $${a} : ${b}$를 나타내지만, ${correct}는 $${b} : ${a}$를 나타낸다.`;
      return { question, choices, answer, solution };
    }
  });

  // 묶음 28, 29, 30 중 번호 54(2단계), 55·56(3단계), 57·58(4단계) -> 30번째 생성기!
  // 번호 54(묶음 28, 2단계)와 번호 53(묶음 27, 3단계)은 단계가 달라 합칠 수 없고, 최대 30개이므로 묶음 28(번호 54)을 30번째로 만들고 남음: 29, 30을 표기합니다.
  T.push({
    id: 'w61130',
    name: '나타내는 비가 다른 것 찾기 (2단계)',
    pages: [54],
    level: 2,
    gen(R) {
      const a = R.int(3, 19);
      let b = R.int(2, 19);
      while (b === a) b = R.int(2, 19);

      const sames = [
        `$${a}$ 대 $${b}$`,
        `$${a}$${H.josa(String(a), '과와')} $${b}$${H.josa(String(b), '의')} 비`,
        `$${a}$${H.josa(String(a), '의')} $${b}$에 대한 비`,
        `$${b}$에 대한 $${a}$${H.josa(String(a), '의')} 비`
      ];
      const correct = `$${a}$에 대한 $${b}$${H.josa(String(b), '의')} 비`;

      const question = `다음 중에서 나타내는 비가 다른 하나를 고르세요.`;
      const { choices, answer } = H.choices(R, correct, sames);
      const solution = `나머지는 모두 $${a} : ${b}$를 나타내지만, ${correct}는 기준량이 $${a}$이므로 $${b} : ${a}$를 나타낸다.`;
      return { question, choices, answer, solution };
    }
  });

  return {
    unit: 'w611',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w611',e)}}
