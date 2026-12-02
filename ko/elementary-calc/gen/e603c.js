// ---- e603c
if(!CALLS['e603c']){CALLS['e603c']=1;try{
REGISTER((function (H) {
  const T = [];

  const NAMES = ['동희', '민수', '은주', '대희', '지민', '현우', '수빈', '준호', '소연', '태윤'];
  const COLORS = ['주황', '노랑', '파랑', '초록', '분홍'];

  function pickSolutionPair(R) {
    const denoms = [200, 300, 400, 500];
    const d1 = R.pick(denoms);
    let d2 = R.pick(denoms);
    while (d2 === d1) d2 = R.pick(denoms);

    const p1 = R.int(15, 40);
    let p2 = R.int(15, 40);
    while (p2 === p1) p2 = R.int(15, 40);

    const s1 = (d1 * p1) / 100;
    const s2 = (d2 * p2) / 100;
    return { d1, d2, p1, p2, s1, s2 };
  }

  // 유형 1: page 1 (1), (2) - 표를 보고 소금물의 진하기 구하는 식의 빈칸 채우기
  T.push({
    id: 'e603c01',
    name: '표를 보고 소금물의 진하기 구하기 (빈칸 채우기)',
    pages: [1],
    level: 1,
    gen(R) {
      const [n1, n2] = R.sample(NAMES, 2);
      const { d1, d2, p1, p2, s1, s2 } = pickSolutionPair(R);
      const askFirst = R.int(0, 1) === 0;
      const targetName = askFirst ? n1 : n2;
      const s = askFirst ? s1 : s2;
      const d = askFirst ? d1 : d2;
      const p = askFirst ? p1 : p2;
      const otherS = askFirst ? s2 : s1;
      const otherP = askFirst ? p2 : p1;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'colHeader',
          rows: [
            ['이름', n1, n2],
            ['소금(g)', s1, s2],
            ['소금물(g)', d1, d2]
          ],
          headerColor: color
        }
      };

      const question = `${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '이가')} 물에 소금을 녹여 소금물을 만들었습니다. ${targetName}${H.josa(targetName, '이가')} 만든 소금물에서 소금물에 대한 소금 양의 비율은 몇 $\\%$인지 구하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(${targetName}${H.josa(targetName, '이가')} 만든 소금물의 진하기) $= \\frac{\\text{㉠}}{${d}} \\times 100 = $ ㉡$(\\%)$`;

      const correct = `$${s}$, $${p}$`;
      const wrongs = [
        `$${s}$, $${p + 5}$`,
        `$${s}$, $${Math.max(5, p - 5)}$`,
        `$${otherS}$, $${otherP}$`,
        `$${otherS}$, $${p}$`,
        `$${d - s}$, $${100 - p}$`,
        `$${s}$, $${s}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${targetName}${H.josa(targetName, '이가')} 만든 소금물의 양은 $${d}\\text{ g}$이고 소금의 양은 $${s}\\text{ g}$이므로 진하기는 $\\frac{${s}}{${d}} \\times 100 = ${p}(\\%)$이다. 따라서 ㉠은 $${s}$, ㉡은 $${p}$이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 유형 2: page 1 (3), page 2 (7) - 두 사람의 소금물의 진하기와 더 진한 사람 비교하기
  T.push({
    id: 'e603c02',
    name: '표를 보고 두 소금물의 진하기 비교하기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const [n1, n2] = R.sample(NAMES, 2);
      const { d1, d2, p1, p2, s1, s2 } = pickSolutionPair(R);
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'colHeader',
          rows: [
            ['이름', n1, n2],
            ['소금(g)', s1, s2],
            ['소금물(g)', d1, d2]
          ],
          headerColor: color
        }
      };

      const thicker = p1 > p2 ? n1 : n2;
      const thinner = p1 > p2 ? n2 : n1;

      const question = `${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '이가')} 물에 소금을 녹여 소금물을 만들었습니다. ${n1}${H.josa(n1, '이가')} 만든 소금물의 진하기, ${n2}${H.josa(n2, '이가')} 만든 소금물의 진하기, 더 진한 소금물을 만든 사람을 차례로 바르게 짝 지은 것을 고르세요.`;

      const correct = `$${p1}\\%$, $${p2}\\%$, ${thicker}`;
      const wrongs = [
        `$${p1}\\%$, $${p2}\\%$, ${thinner}`,
        `$${p2}\\%$, $${p1}\\%$, ${thicker}`,
        `$${p2}\\%$, $${p1}\\%$, ${thinner}`,
        `$${p1 + 4}\\%$, $${p2}\\%$, ${thicker}`,
        `$${p1}\\%$, $${p2 + 4}\\%$, ${thinner}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${n1}${H.josa(n1, '이가')} 만든 소금물의 진하기는 $\\frac{${s1}}{${d1}} \\times 100 = ${p1}(\\%)$이고, ${n2}${H.josa(n2, '이가')} 만든 소금물의 진하기는 $\\frac{${s2}}{${d2}} \\times 100 = ${p2}(\\%)$이다. 따라서 소금물의 진하기가 더 진한 사람은 ${thicker}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 유형 3: page 2 (1)~(4) - 용질과 용액의 양이 주어졌을 때 진하기(%) 구하기
  T.push({
    id: 'e603c03',
    name: '소금물과 설탕물의 진하기를 백분율로 나타내기',
    pages: [2],
    level: 2,
    gen(R) {
      const isSalt = R.int(0, 1) === 0;
      const solute = isSalt ? '소금' : '설탕';
      const solutionName = isSalt ? '소금물' : '설탕물';

      const pairs = [
        [120, 15], [120, 20], [120, 25], [120, 30], [120, 35], [120, 40], [120, 45],
        [150, 16], [150, 20], [150, 24], [150, 28], [150, 30], [150, 32], [150, 36], [150, 40],
        [160, 15], [160, 20], [160, 25], [160, 30], [160, 35], [160, 40],
        [180, 15], [180, 20], [180, 25], [180, 30], [180, 35], [180, 40],
        [200, 15], [200, 18], [200, 22], [200, 24], [200, 25], [200, 28], [200, 32], [200, 35], [200, 36], [200, 40], [200, 45],
        [240, 15], [240, 20], [240, 25], [240, 30], [240, 35], [240, 40],
        [250, 16], [250, 20], [250, 24], [250, 28], [250, 32], [250, 36], [250, 40],
        [300, 15], [300, 18], [300, 20], [300, 22], [300, 24], [300, 25], [300, 28], [300, 30], [300, 32], [300, 35], [300, 40],
        [360, 15], [360, 20], [360, 25], [360, 30], [360, 35],
        [400, 15], [400, 18], [400, 20], [400, 22], [400, 24], [400, 25], [400, 28], [400, 30], [400, 32], [400, 35], [400, 40],
        [450, 16], [450, 20], [450, 24], [450, 28], [450, 30], [450, 32],
        [500, 15], [500, 18], [500, 20], [500, 22], [500, 24], [500, 25], [500, 26], [500, 28], [500, 30], [500, 32], [500, 34], [500, 35],
        [540, 15], [540, 20], [540, 25], [540, 30]
      ];

      const [totalG, pct] = R.pick(pairs);
      const soluteG = (totalG * pct) / 100;
      const liquidColor = R.pick(['파랑', '초록', '노랑', '주황', '분홍']);

      const figure = {
        tool: 'drawSceneE212H',
        input: {
          mode: 'digitalBeakers',
          items: [
            { name: `${solute} ${soluteG} g`, weightText: `${solutionName} ${totalG} g`, liquidColor }
          ]
        }
      };

      const question = `${solute} $${soluteG}\\text{ g}$을 녹여 ${solutionName} $${totalG}\\text{ g}$을 만들었습니다. 이 ${solutionName}에서 ${solutionName} 양에 대한 ${solute} 양의 비율은 몇 $\\%$인지 구하세요.`;
      const answer = pct;
      const solution = `(${solutionName} 양에 대한 ${solute} 양의 비율) $= \\frac{${soluteG}}{${totalG}} \\times 100 = ${pct}(\\%)$이다.`;

      return { question, figure, answer, solution };
    }
  });

  // 유형 4: page 2 (5), (6) - 표를 보고 한 사람이 만든 소금물의 진하기(%) 구하기
  T.push({
    id: 'e603c04',
    name: '표를 보고 한 사람의 소금물의 진하기 구하기',
    pages: [2],
    level: 2,
    gen(R) {
      const [n1, n2] = R.sample(NAMES, 2);
      const { d1, d2, p1, p2, s1, s2 } = pickSolutionPair(R);
      const askFirst = R.int(0, 1) === 0;
      const targetName = askFirst ? n1 : n2;
      const s = askFirst ? s1 : s2;
      const d = askFirst ? d1 : d2;
      const p = askFirst ? p1 : p2;
      const color = R.pick(COLORS);

      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'colHeader',
          rows: [
            ['이름', n1, n2],
            ['소금(g)', s1, s2],
            ['소금물(g)', d1, d2]
          ],
          headerColor: color
        }
      };

      const question = `${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '이가')} 물에 소금을 녹여 소금물을 만들었습니다. ${targetName}${H.josa(targetName, '이가')} 만든 소금물에서 소금물 양에 대한 소금 양의 비율은 몇 $\\%$인지 구하세요.`;
      const answer = p;
      const solution = `${targetName}${H.josa(targetName, '이가')} 만든 소금물에서 소금물 양에 대한 소금 양의 비율은 $\\frac{${s}}{${d}} \\times 100 = ${p}(\\%)$이다.`;

      return { question, figure, answer, solution };
    }
  });

  // 로컬 보정(도구 선택): 비커 두 개가 필요한 도구 대신 설명 상자
  T.forEach(t => { if (t.id !== 'e603c03') return; const g = t.gen; t.gen = R => { const r = g(R), x = r.figure.input.items[0]; r.figure = { tool: 'drawPercentBoxE209H', input: { mode: 'box', lines: [x.name, x.weightText], align: 'center' } }; return r; }; });
  return {
    unit: 'e603c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e603c',e)}}
